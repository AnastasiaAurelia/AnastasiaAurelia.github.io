## 5.1 Optimization without a bowl

Every method in Chapters 1 to 4 rested on convexity. The subgradient inequality $f(y) \ge f(x) + g^T(y - x)$ let us compare the current point with a minimizer $x^\star$ we had never seen, and the whole convergence proof was a statement about the distance $\|x^{(k)} - x^\star\|_2$ shrinking on average. Convexity was doing the heavy lifting: it guarantees that any point where the function cannot be decreased locally is a global minimizer.

Many of the problems people most want to solve are not convex. Training a neural network means minimizing a loss over the network's weights, and that loss has many valleys, ridges and flat regions. Fitting a mixture model, recovering a low-rank matrix from a few entries, and estimating the phase of a signal from intensity measurements are all nonconvex too. Gradient descent is used on all of them every day, and it often works. What can we honestly *prove* about it?

The lecture slides on smooth nonconvex gradient descent (Pilanci, EE364b) start from a frank observation: in nonconvex optimization, global optimality is usually out of reach, so the natural target becomes *stationarity*, a point $x^\star$ with

$$
\nabla f(x^\star) = 0 .
$$

The algorithm is the one you already know,

$$
x^{(k+1)} = x^{(k)} - \alpha_k\,\nabla f(x^{(k)}),
$$

applied now to a differentiable function $f : \mathbf{R}^n \to \mathbf{R}$ that need not be convex. Here $x^{(k)}$ is the $k$th iterate, $\alpha_k > 0$ is the step size, and $\nabla f(x^{(k)})$ is the gradient, the vector of partial derivatives. The slides ask three questions, and they organize this chapter: what does *smoothness* mean; why does smoothness make gradient descent work at all; and what can still be proved without convexity?

The answers are, in brief. Smoothness means the gradient cannot change too fast (Section 5.2). That single property gives a quadratic function lying above $f$ everywhere (Section 5.3), and gradient descent with step $1/L$ is exactly the minimization of that quadratic (Section 5.4). From it follows a guaranteed decrease at every step (Section 5.5) and a guarantee that the gradient becomes small, at rate $O(1/k)$ in squared norm (Section 5.6). What does *not* follow is that the point we approach is a minimum: it may be a saddle or even a maximum (Sections 5.7 and 5.8). The last part of the chapter drops smoothness too. For functions such as ReLU neural networks, which are neither convex nor differentiable, the right replacement for the gradient is the *Clarke subdifferential* (Sections 5.9 and 5.10), developed in the course's exercise set (EE364b Exercises, Problem 2.1).

Throughout the smooth part we will use one running example, a function of one variable with a hump in the middle:

$$
r(x) = \tfrac12 x^2 + \cos(2x) .
$$

Far from the origin the term $\tfrac12x^2$ dominates and $r$ looks like a bowl. Near the origin the wave $\cos(2x)$ wins and creates a local maximum at $x = 0$ with a valley on each side. It is simple enough to compute by hand and nonconvex enough to show every phenomenon of the smooth theory.

## 5.2 Smoothness: the gradient cannot change too fast

### The definition

The real problem smoothness solves is this. Gradient descent trusts the gradient at the current point to describe the function nearby. If the gradient could change wildly within a tiny distance, that trust would be misplaced: a step of any fixed length could land where the slope is completely different, and nothing could be proved. We need a quantitative promise that the slope does not change too fast.

> **Definition 5.1 (L-smoothness)**
>
> A differentiable function $f : \mathbf{R}^n \to \mathbf{R}$ is **$L$-smooth** if its gradient is Lipschitz continuous with constant $L \ge 0$:
>
> $\|\nabla f(x) - \nabla f(y)\|_2 \le L\,\|x - y\|_2$ for all $x, y \in \mathbf{R}^n$.

Read it as a speed limit. Moving the point by a distance $\|x - y\|_2$ can change the gradient vector by at most $L$ times that distance. The number $L$ is called the *smoothness constant* or the *Lipschitz constant of the gradient*. Any larger number is also a valid constant, so when we say "the" constant we mean the smallest one that works. Chapter 3 met the same condition in a general norm when it showed that smoothness and strong convexity are dual (Section 3.6); here we only need the Euclidean norm, and crucially we do **not** assume convexity.

### Smoothness through the Hessian

For a function of one variable, $f'$ is $L$-Lipschitz exactly when the curve's second derivative is between $-L$ and $L$: the graph can bend up or down, but never more sharply than a parabola $\pm\tfrac{L}{2}x^2$. The slides state the $n$-dimensional version: for twice differentiable $f$, $L$-smoothness is the same as $\|\nabla^2 f(x)\|_2 \le L$ for all $x$. Here $\nabla^2 f(x)$ is the Hessian, the symmetric $n$ by $n$ matrix of second partial derivatives, and $\|\cdot\|_2$ of a matrix is its *spectral norm*, the largest factor by which it can stretch a vector. For a symmetric matrix the spectral norm equals the largest absolute value of an eigenvalue. So the condition says that every eigenvalue of every Hessian lies in $[-L, L]$: $L$ controls the curvature scale, in both directions. A large $L$ means sharp bending somewhere, a small $L$ means the graph bends gently everywhere. Notice what is *not* required: eigenvalues may be negative. A convex function has all Hessian eigenvalues nonnegative; a smooth nonconvex function may curve downward, as long as it does not do so too sharply.

> **Theorem 5.1 (smoothness and the Hessian)**
>
> Let $f$ be twice continuously differentiable on $\mathbf{R}^n$. Then $f$ is $L$-smooth if and only if $\|\nabla^2 f(x)\|_2 \le L$ for every $x$.

**Proof.** *Hessian bound implies smoothness.* Fix $x, y$ and let $u = y - x$. The function $t \mapsto \nabla f(x + tu)$ is a vector of continuously differentiable functions of $t \in [0, 1]$, and by the chain rule its derivative is $\nabla^2 f(x + tu)\,u$. The fundamental theorem of calculus, applied entry by entry, gives

$$
\nabla f(y) - \nabla f(x) = \int_0^1 \nabla^2 f(x + tu)\,u\,dt .
$$

The norm of an integral of vectors is at most the integral of their norms (the integral is a limit of sums, and the triangle inequality holds for each sum). So

$$
\|\nabla f(y) - \nabla f(x)\|_2 \le \int_0^1 \|\nabla^2 f(x + tu)\|_2\,\|u\|_2\,dt \le \int_0^1 L\,\|u\|_2\,dt = L\|y - x\|_2 .
$$

*Smoothness implies the Hessian bound.* Fix $x$ and a direction $v$. By the definition of the derivative of $\nabla f$ along $v$,

$$
\nabla^2 f(x)\,v = \lim_{t \to 0^+} \frac{\nabla f(x + tv) - \nabla f(x)}{t} .
$$

The vector inside the limit has norm at most $L\|tv\|_2/t = L\|v\|_2$, and a limit of vectors of norm at most $L\|v\|_2$ also has norm at most $L\|v\|_2$. So $\|\nabla^2 f(x)v\|_2 \le L\|v\|_2$ for every $v$, which is the statement $\|\nabla^2 f(x)\|_2 \le L$. ∎

> **Worked example 5.1: smoothness constants**
>
> *A quadratic.* Let $f(x) = \tfrac12 x^TAx$ with $A = \begin{bmatrix} 3 & 0\\ 0 & -1\end{bmatrix}$. Then $\nabla f(x) = Ax$ and $\nabla^2 f(x) = A$ everywhere. The eigenvalues are $3$ and $-1$, so $\|A\|_2 = 3$ and $f$ is $3$-smooth. It is not convex (it curves downward along the second axis), and it is not bounded below either: $f(0, t) = -\tfrac12 t^2 \to -\infty$. Smoothness alone says nothing about the existence of a minimum.
>
> *The running example.* For $r(x) = \tfrac12x^2 + \cos(2x)$ we differentiate twice:
>
> $r'(x) = x - 2\sin(2x)$ and $r''(x) = 1 - 4\cos(2x)$.
>
> Since $\cos(2x)$ ranges over $[-1, 1]$, $r''(x)$ ranges over $[1 - 4, 1 + 4] = [-3, 5]$. So $|r''(x)| \le 5$, and $r$ is $5$-smooth by Theorem 5.1. The constant cannot be lowered: at $x = \pi/2$, $\cos\pi = -1$ and $r''(\pi/2) = 5$ exactly. The function is not convex because $r''(0) = -3 < 0$. It is bounded below: $\cos(2x) \ge -1$ gives $r(x) \ge \tfrac12x^2 - 1 \ge -1$.
>
> *Its stationary points.* $r'(x) = 0$ means $x = 2\sin(2x)$. The function $r'$ is odd, so it suffices to look at $x \ge 0$. For $x > 2$, $x > 2 \ge 2\sin(2x)$, so there is no root. On $(0, 2]$, $r''(x) = 0$ where $\cos(2x) = \tfrac14$, i.e. at $x_c = \tfrac12\arccos\tfrac14 \approx 0.6591$ (the next solution, $\pi - x_c \approx 2.4825$, is beyond 2). So $r'$ decreases on $(0, x_c)$, starting from $r'(0) = 0$ and becoming negative, and increases on $(x_c, 2]$ up to $r'(2) = 2 - 2\sin 4 \approx 3.5136 > 0$. It therefore crosses zero exactly once in $(0, 2]$, at a point we find numerically: $x^\star \approx 1.23729$. The stationary points of $r$ are $0$ and $\pm x^\star$. At $\pm x^\star$, $r'' \approx 4.1427 > 0$ (local minima, in fact the global minima, with value $r(\pm x^\star) \approx -0.02023$); at $0$, $r'' = -3$ (a local maximum).
>
> *A function that is not globally smooth.* The double well $f(x) = \tfrac14(x^2 - 1)^2$, which we study in Section 5.8, has $f''(x) = 3x^2 - 1$. This is unbounded, so no single $L$ works on all of $\mathbf{R}$. It is smooth on bounded sets: on $|x| \le R$, $|f''| \le \max(3R^2 - 1, 1)$.

The last item is a warning worth keeping in mind. Many nonconvex functions in practice (polynomials of degree above two, losses of deep networks) are not $L$-smooth on all of $\mathbf{R}^n$. The theory still applies on any bounded region where a curvature bound holds, provided the iterates stay inside it; Worked example 5.6 shows how to check this.

## 5.3 The quadratic upper model

The slides call the next inequality "the most useful consequence of $L$-smoothness". It turns a statement about gradients into a statement about function values, which is what an algorithm that wants to decrease $f$ needs.

Start from the first-order Taylor model of $f$ at $x$:

$$
\ell_x(y) = f(x) + \nabla f(x)^T(y - x) .
$$

This is the tangent line in one dimension, the tangent plane in general. It is exact at $y = x$ and usually wrong elsewhere. For a convex function it is always *below* $f$; for a nonconvex function it can be above or below. Smoothness bounds how wrong it can be.

> **Theorem 5.2 (quadratic bounds from smoothness)**
>
> If $f$ is $L$-smooth, then for all $x, y \in \mathbf{R}^n$,
>
> $\big|f(y) - f(x) - \nabla f(x)^T(y - x)\big| \le \tfrac{L}{2}\|y - x\|_2^2 .$
>
> In particular $f(y) \le f(x) + \nabla f(x)^T(y - x) + \tfrac{L}{2}\|y - x\|_2^2$, the **quadratic upper model**.

**Proof.** Fix $x$, $y$ and set $u = y - x$. Define the one-variable function $\varphi(t) = f(x + tu)$ for $t \in [0, 1]$. By the chain rule $\varphi'(t) = \nabla f(x + tu)^Tu$, which is continuous in $t$ because $\nabla f$ is Lipschitz. The fundamental theorem of calculus therefore gives $f(y) - f(x) = \varphi(1) - \varphi(0) = \int_0^1 \nabla f(x + tu)^Tu\,dt$. Subtract $\nabla f(x)^Tu = \int_0^1\nabla f(x)^Tu\,dt$ from both sides:

$$
f(y) - f(x) - \nabla f(x)^Tu = \int_0^1 \big(\nabla f(x + tu) - \nabla f(x)\big)^Tu\,dt .
$$

By the Cauchy–Schwarz inequality, $|a^Tu| \le \|a\|_2\|u\|_2$, and by smoothness the vector $a = \nabla f(x + tu) - \nabla f(x)$ has norm at most $L\|tu\|_2 = Lt\|u\|_2$. So the integrand is at most $Lt\|u\|_2^2$ in absolute value, and

$$
\big|f(y) - f(x) - \nabla f(x)^Tu\big| \le \int_0^1 Lt\,\|u\|_2^2\,dt = L\|u\|_2^2\Big[\tfrac{t^2}{2}\Big]_0^1 = \tfrac{L}{2}\|u\|_2^2 . \qquad ∎
$$

Compare this with Lemma 3.6 of Chapter 3. There $f$ was convex, the lower bound was $0$ (the tangent never lies above a convex function), and only the upper half was interesting. Without convexity both halves matter, and the proof did not use convexity anywhere. The slides summarize the meaning in three short statements: the first-order Taylor model is not exact, but its error is at most quadratic, and smoothness gives a *global* upper bound on how wrong the linearization can be. "Global" is the important word. The bound holds for every $y$, near or far, not just in some small neighbourhood whose size we do not know.

Geometrically, at every point $x$ the graph of $f$ is squeezed between two parabolas that touch it at $x$: an upward one $\ell_x(y) + \tfrac{L}{2}\|y - x\|_2^2$ and a downward one $\ell_x(y) - \tfrac{L}{2}\|y - x\|_2^2$. The figure shows this envelope for the running example.

<!-- visual:f5-1 -->

> **Worked example 5.2: the envelope at one point**
>
> Take $r(x) = \tfrac12x^2 + \cos(2x)$ with $L = 5$, base point $x = 0.5$, test point $y = 1.5$ (so $y - x = 1$).
>
> Values at the base point: $r(0.5) = 0.125 + \cos 1 \approx 0.125 + 0.54030 = 0.66530$ and $r'(0.5) = 0.5 - 2\sin 1 \approx 0.5 - 1.68294 = -1.18294$.
>
> Linear model at $y$: $\ell(1.5) = 0.66530 + (-1.18294)(1) = -0.51764$.
>
> Quadratic upper model: $-0.51764 + \tfrac52(1)^2 = 1.98236$. Quadratic lower model: $-0.51764 - 2.5 = -3.01764$.
>
> True value: $r(1.5) = 1.125 + \cos 3 \approx 1.125 - 0.98999 = 0.13501$.
>
> Check: $-3.01764 \le 0.13501 \le 1.98236$. The linearization error is $|0.13501 - (-0.51764)| = 0.65265$, comfortably below the allowed $2.5$. The bound is far from tight here because the curvature between $0.5$ and $1.5$ is mostly well below the worst case $5$.

What the figure and the example teach is a matter of trust. Without a smoothness bound, the slides warn, a local linear model may be too optimistic, and a step can overshoot badly. With the bound we know exactly how pessimistic to be.

## 5.4 Why the step size 1/L appears

### Minimizing the upper model

Suppose we stand at $x$ and want a new point with a smaller value of $f$. We cannot minimize $f$ itself, but we can minimize the quadratic upper model, which is a simple function of $y$:

$$
m_x(y) = f(x) + \nabla f(x)^T(y - x) + \tfrac{L}{2}\|y - x\|_2^2 .
$$

Write $g = \nabla f(x)$ and $u = y - x$, so that $m_x = f(x) + g^Tu + \tfrac{L}{2}\|u\|_2^2$ (assume $L > 0$). Complete the square. Since $\tfrac{L}{2}\|u + g/L\|_2^2 = \tfrac{L}{2}\|u\|_2^2 + g^Tu + \tfrac{1}{2L}\|g\|_2^2$, we have

$$
m_x(y) = f(x) + \tfrac{L}{2}\Big\|u + \tfrac{1}{L}g\Big\|_2^2 - \tfrac{1}{2L}\|g\|_2^2 .
$$

The middle term is the only part that depends on $y$, and it is smallest, namely zero, when $u = -g/L$. So the minimizer and the minimum value are

$$
y = x - \tfrac{1}{L}\nabla f(x), \qquad \min_y m_x(y) = f(x) - \tfrac{1}{2L}\|\nabla f(x)\|_2^2 .
$$

The slides draw the conclusion: one gradient step with step size $1/L$ is exactly the minimization of the quadratic upper bound supplied by smoothness. The two terms of the model pull in opposite directions. The linear term $g^Tu$ wants to move as far as possible along $-g$; the quadratic term $\tfrac{L}{2}\|u\|_2^2$ penalizes moving far. The constant $L$ sets the exchange rate between them, and so determines how much we trust the local linear model.

Here is an analogy. You are walking downhill in fog and can only see the slope under your feet. A sign tells you that "the slope changes by at most $L$ per metre". If $L$ is small, the slope you feel stays valid for a long way and you can stride confidently. If $L$ is large, the ground may turn under you within a step, so you take short steps. The step $1/L$ is the stride the sign justifies. The analogy fails in one respect: a walker who overshoots simply sees the ground rise and stops, whereas gradient descent with too large a step has no such feedback within the step. It can land on the far side of a valley, higher than it started, and then do it again on the way back (Section 5.8 shows this happening).

Minimizing an upper bound and then moving to its minimizer is an instance of a general strategy called *majorization–minimization*: whenever $f \le m_x$ with equality at $x$, the minimizer $y$ of $m_x$ satisfies $f(y) \le m_x(y) \le m_x(x) = f(x)$. The function value cannot increase.

### Other step sizes

What if we use a step $\alpha$ other than $1/L$? Substitute $u = -\alpha g$ into the model:

$$
m_x(x - \alpha g) = f(x) - \alpha\|g\|_2^2 + \tfrac{L\alpha^2}{2}\|g\|_2^2 = f(x) - \alpha\Big(1 - \tfrac{L\alpha}{2}\Big)\|g\|_2^2 .
$$

The *guaranteed decrease* is $q(\alpha)\|g\|_2^2$ with $q(\alpha) = \alpha(1 - L\alpha/2)$. This is a downward parabola in $\alpha$ with roots $0$ and $2/L$; its vertex is at $\alpha = 1/L$ (the midpoint of the roots) with height $q(1/L) = \tfrac{1}{L}\cdot\tfrac12 = \tfrac{1}{2L}$. So every step in $(0, 2/L)$ comes with a guaranteed decrease, the step $1/L$ comes with the largest guarantee, and for $\alpha \ge 2/L$ the bound guarantees nothing. The slides use the safe range $0 < \alpha_k \le 1/L$, in which $1 - L\alpha/2 \ge \tfrac12$ and therefore $q(\alpha) \ge \alpha/2$.

> **Worked example 5.3: one step, five step sizes**
>
> For $r$ with $L = 5$ start at $x = 0.3$. Then $r(0.3) = 0.045 + \cos 0.6 \approx 0.87034$ and $g = r'(0.3) = 0.3 - 2\sin 0.6 \approx -0.82928$, so $g^2 \approx 0.68771$. The gradient is negative, so the step $x - \alpha g$ moves right, toward the minimizer $x^\star \approx 1.237$. The guaranteed decrease is $\alpha(1 - 2.5\alpha)\,g^2$; the actual decrease is $r(0.3) - r(0.3 - \alpha g)$:
>
> | $\alpha$ | new point | guaranteed decrease | actual decrease |
> |---|---|---|---|
> | 0.1 | 0.38293 | 0.05158 | 0.07623 |
> | 0.2 = 1/L | 0.46586 | 0.06877 | 0.16537 |
> | 0.3 | 0.54879 | 0.05158 | 0.26399 |
> | 0.4 = 2/L | 0.63171 | 0 | 0.36825 |
> | 0.45 | 0.67318 | $-0.03868$ (no guarantee) | 0.42119 |
>
> Two lessons. First, the guarantee is symmetric about $\alpha = 1/L$, as the parabola $q$ predicts: $\alpha = 0.1$ and $0.3$ give the same guarantee $0.05158$. Second, the actual decrease is much larger than the guarantee, and grows with $\alpha$ well beyond $2/L$. The reason is that between $0.3$ and $0.66$ the function $r$ is concave ($r'' = 1 - 4\cos(2x) < 0$ for $|x| < x_c \approx 0.659$), so it lies *below* its tangent line. In a concave region the linear model is itself an upper bound and every step along $-g$ does at least as well as the linear prediction $\alpha g^2$; for $\alpha = 0.2$ that prediction is $0.13754$ and the actual decrease $0.16537$ beats it. The bound must cover every $5$-smooth function, including those that curve upward with curvature $5$ right next to $x$, and it pays for that generality with pessimism.

The interactive below lets you move the base point and the step size. Watch the guaranteed value (the upper model evaluated at the new point) sit on the upper parabola while the actual value of $r$ at the new point sits on the curve; the gap between them is the slack of the bound. Try placing $x$ near $\pi/2 \approx 1.571$, where the curvature of $r$ is the worst case $5$, and see how much tighter the bound becomes.

<!-- visual:i5-1 -->

## 5.5 The descent lemma

We now turn the computation of Section 5.4 into the statement the slides call the *descent lemma*. Throughout, write $g^{(k)} = \nabla f(x^{(k)})$.

> **Lemma 5.3 (descent lemma)**
>
> Let $f$ be $L$-smooth and $x^{(k+1)} = x^{(k)} - \alpha_kg^{(k)}$. Then
>
> $f(x^{(k+1)}) \le f(x^{(k)}) - \alpha_k\|g^{(k)}\|_2^2 + \tfrac{L\alpha_k^2}{2}\|g^{(k)}\|_2^2 .$
>
> Hence if $0 < \alpha_k \le 1/L$, then $f(x^{(k+1)}) \le f(x^{(k)}) - \tfrac{\alpha_k}{2}\|g^{(k)}\|_2^2$.

**Proof.** Apply the quadratic upper model of Theorem 5.2 with $x = x^{(k)}$ and $y = x^{(k)} - \alpha_kg^{(k)}$, so $y - x = -\alpha_kg^{(k)}$. The linear term is $g^{(k)T}(-\alpha_kg^{(k)}) = -\alpha_k\|g^{(k)}\|_2^2$ and the quadratic term is $\tfrac{L}{2}\alpha_k^2\|g^{(k)}\|_2^2$. That is the first inequality. If $\alpha_k \le 1/L$ then $L\alpha_k^2/2 \le \alpha_k/2$, and $-\alpha_k + L\alpha_k^2/2 \le -\alpha_k/2$. ∎

The slides put the conclusion in one line: every nonstationary step decreases the objective. If $g^{(k)} \ne 0$, the decrease is strictly positive. Notice what the proof did *not* need: no convexity, no minimizer, no bounded domain. It is a purely local-to-global statement about one step.

The second "implication of smoothness" on the slides takes the lemma one step further. Put $\alpha = 1/L$ at an arbitrary point $x$:

$$
f\Big(x - \tfrac{1}{L}\nabla f(x)\Big) \le f(x) - \tfrac{1}{2L}\|\nabla f(x)\|_2^2 .
$$

This links the size of the gradient to the decrease in function value. A large gradient norm forces a significant decrease. Turned around: if the function values stop decreasing much, the gradients must be getting small. If moreover $f$ is bounded below by $f_{\inf} = \inf_x f(x) > -\infty$, the left side is at least $f_{\inf}$, and rearranging gives a bound on the gradient at *every* point.

> **Corollary 5.4 (gradient size is controlled by the optimality gap)**
>
> If $f$ is $L$-smooth and $f_{\inf} = \inf_x f(x) > -\infty$, then for every $x$,
>
> $\|\nabla f(x)\|_2^2 \le 2L\big(f(x) - f_{\inf}\big) .$

**Proof.** $f_{\inf} \le f(x - \nabla f(x)/L) \le f(x) - \|\nabla f(x)\|_2^2/(2L)$. Multiply by $2L$ and rearrange. ∎

> **Worked example 5.4: the descent lemma on the running example**
>
> At $x^{(1)} = 0.3$ with $\alpha = 1/L = 0.2$ (Worked example 5.3): the lemma promises $r(x^{(2)}) \le 0.87034 - \tfrac{0.2}{2}(0.68771) = 0.87034 - 0.06877 = 0.80156$. The actual value is $r(0.46586) = 0.70497$, so the promise holds with room to spare.
>
> Corollary 5.4 at $x = 0.3$: with $f_{\inf} = r(x^\star) \approx -0.02023$, the right side is $2 \cdot 5\,(0.87034 + 0.02023) = 8.90566$, and indeed $g^2 = 0.68771 \le 8.90566$. At $x = 2$: $r(2) = 2 + \cos 4 \approx 1.34636$ and $r'(2) \approx 3.51360$, so $r'(2)^2 \approx 12.34542 \le 2 \cdot 5\,(1.34636 + 0.02023) = 13.66586$. Here the bound is nearly tight, because between $2$ and the minimizer the curvature of $r$ is close to its maximum.

## 5.6 The global stationarity guarantee

### Adding up the decreases

One step decreases $f$ by at least $\tfrac{\alpha_k}{2}\|g^{(k)}\|_2^2$. A function that is bounded below cannot decrease by a fixed positive amount forever, so the gradients must eventually be small, at least most of the time. Making this precise takes one more line: add up the descent lemma over all steps. This is the same telescoping trick that drove the convergence proofs of Chapter 1, but now applied to function values rather than to distances to a minimizer, which we no longer have.

> **Theorem 5.5 (global stationarity guarantee)**
>
> Let $f$ be $L$-smooth with $f_{\inf} = \inf_x f(x) > -\infty$, and run gradient descent from any $x^{(1)}$ with $0 < \alpha_i \le 1/L$. Then for every $k$,
>
> $f(x^{(k+1)}) + \tfrac12\sum_{i=1}^k\alpha_i\|\nabla f(x^{(i)})\|_2^2 \le f(x^{(1)})$, and consequently $\sum_{i=1}^\infty\alpha_i\|\nabla f(x^{(i)})\|_2^2 \le 2\big(f(x^{(1)}) - f_{\inf}\big) < \infty$.
>
> Moreover: (a) if $\inf_i\alpha_i > 0$, then $\|\nabla f(x^{(k)})\|_2 \to 0$; (b) if $\sum_i\alpha_i = \infty$, then $\liminf_k\|\nabla f(x^{(k)})\|_2 = 0$, so infinitely many iterates have arbitrarily small gradient.

**Proof.** Write the descent lemma for steps $i = 1, \ldots, k$:

$$
f(x^{(i+1)}) \le f(x^{(i)}) - \tfrac{\alpha_i}{2}\|\nabla f(x^{(i)})\|_2^2, \qquad i = 1, \ldots, k .
$$

Add the $k$ inequalities. On the right, the values $f(x^{(2)}), \ldots, f(x^{(k)})$ appear once with a plus sign (as $f(x^{(i)})$) and once on the left (as $f(x^{(i+1)})$ for the previous $i$), so they cancel. What remains is

$$
f(x^{(k+1)}) \le f(x^{(1)}) - \tfrac12\sum_{i=1}^k\alpha_i\|\nabla f(x^{(i)})\|_2^2 ,
$$

which is the first claim. Since $f(x^{(k+1)}) \ge f_{\inf}$, we get $\tfrac12\sum_{i=1}^k\alpha_i\|\nabla f(x^{(i)})\|_2^2 \le f(x^{(1)}) - f_{\inf}$ for every $k$. The partial sums of a series of nonnegative terms are bounded, so the series converges, with the stated bound.

(a) If $\alpha_i \ge \underline{\alpha} > 0$ for all $i$, then $\sum_i\|\nabla f(x^{(i)})\|_2^2 \le \tfrac{1}{\underline{\alpha}}\sum_i\alpha_i\|\nabla f(x^{(i)})\|_2^2 < \infty$. The terms of a convergent series tend to zero.

(b) Suppose instead that $\liminf_k\|\nabla f(x^{(k)})\|_2 > 0$. Then there are $\varepsilon > 0$ and an index $K$ with $\|\nabla f(x^{(i)})\|_2^2 \ge \varepsilon^2$ for all $i \ge K$, and $\sum_{i \ge K}\alpha_i\|\nabla f(x^{(i)})\|_2^2 \ge \varepsilon^2\sum_{i \ge K}\alpha_i = \infty$, contradicting the finite bound. ∎

Notice the three ingredients, listed on the slides' "What have we shown?" page: lower boundedness ($f \ge f_{\inf}$), smoothness (a quadratic bound on the local model error), and a safe step size ($\alpha_k \le 1/L$). From these alone we obtain monotonic decrease of function values, summability of $\alpha_k\|\nabla f(x^{(k)})\|_2^2$, and, next, a rate.

### The best-so-far bound

Theorem 5.5(a) says the gradient tends to zero but not how fast. A rate needs one more idea, familiar from Chapter 1, where we tracked the best function value found so far. The gradient norm along the iterates need not decrease monotonically (the function value does, the gradient does not), so we track the smallest squared gradient seen so far:

$$
g_{\mathrm{best}}^{(k)} = \min_{i = 1, \ldots, k}\|\nabla f(x^{(i)})\|_2^2 .
$$

> **Theorem 5.6 (best-so-far stationarity bound)**
>
> Under the assumptions of Theorem 5.5,
>
> $g_{\mathrm{best}}^{(k)} \le \dfrac{2\big(f(x^{(1)}) - f_{\inf}\big)}{\sum_{i=1}^k\alpha_i}$, and for the constant step $\alpha_i = 1/L$: $\min_{i = 1, \ldots, k}\|\nabla f(x^{(i)})\|_2^2 \le \dfrac{2L\big(f(x^{(1)}) - f_{\inf}\big)}{k}$.

**Proof.** Each term of the sum in Theorem 5.5 is at least $\alpha_i\,g_{\mathrm{best}}^{(k)}$ for $i \le k$, because $g_{\mathrm{best}}^{(k)}$ is the smallest of the squared norms. So

$$
g_{\mathrm{best}}^{(k)}\sum_{i=1}^k\alpha_i \le \sum_{i=1}^k\alpha_i\|\nabla f(x^{(i)})\|_2^2 \le 2\big(f(x^{(1)}) - f_{\inf}\big) .
$$

Divide by $\sum_{i \le k}\alpha_i > 0$. For $\alpha_i = 1/L$, $\sum_{i \le k}\alpha_i = k/L$. ∎

The slides summarize: an $O(1/k)$ guarantee in squared gradient norm. Equivalently, the best gradient norm found so far is $O(1/\sqrt{k})$. Turned into an iteration count: to be sure that some iterate has $\|\nabla f(x^{(i)})\|_2 \le \varepsilon$, it suffices that $2L(f(x^{(1)}) - f_{\inf})/k \le \varepsilon^2$, that is,

$$
k \ge \frac{2L\big(f(x^{(1)}) - f_{\inf}\big)}{\varepsilon^2} .
$$

This is what the slides call a *complexity guarantee for reaching an approximately stationary point*. It depends only on $L$, the initial gap and $\varepsilon$; not on the dimension $n$, and not on any property of the stationary point we approach.

Beyond the course: this $1/\varepsilon^2$ dependence cannot be improved in general by any deterministic method that only queries gradients, when the dimension is allowed to be large (Carmon, Duchi, Hinder and Sidford, 2020). In that worst-case sense plain gradient descent is already optimal for finding approximately stationary points of smooth nonconvex functions.

> **Worked example 5.5: the guarantee against an actual run**
>
> Run gradient descent on $r$ with $\alpha = 1/L = 0.2$ from $x^{(1)} = 0.3$. The initial gap is $r(0.3) - f_{\inf} \approx 0.87034 + 0.02023 = 0.89057$, so the theorem guarantees $g_{\mathrm{best}}^{(k)} \le 2 \cdot 5 \cdot 0.89057/k = 8.90566/k$.
>
> | $k$ | $x^{(k)}$ | $r(x^{(k)})$ | $r'(x^{(k)})^2$ | $g_{\mathrm{best}}^{(k)}$ | bound $8.90566/k$ |
> |---|---|---|---|---|---|
> | 1 | 0.30000 | 0.87034 | 0.68771 | 0.68771 | 8.90566 |
> | 2 | 0.46586 | 0.70497 | 1.29830 | 0.68771 | 4.45283 |
> | 3 | 0.69374 | 0.42293 | 1.61989 | 0.68771 | 2.96855 |
> | 4 | 0.94829 | 0.12957 | 0.89587 | 0.68771 | 2.22641 |
> | 5 | 1.13759 | $-0.00051$ | 0.14932 | 0.14932 | 1.78113 |
> | 6 | 1.21488 | $-0.01920$ | 0.0083861 | 0.0083861 | 1.48428 |
> | 7 | 1.23319 | $-0.02020$ | 0.00028650 | 0.00028650 | 1.27224 |
> | 8 | 1.23658 | $-0.02023$ | 0.0000086593 | 0.0000086593 | 1.11321 |
>
> Read the table column by column. The function value decreases at every step, as the descent lemma promises. The squared gradient *increases* from step 1 to step 3: the iterates are climbing out of the flat top near the local maximum at $0$ into the steep side of the valley. That is exactly why the theorem is stated for the best-so-far value, which stays at $0.68771$ until step 5. Every entry of the best-so-far column is below the bound.
>
> The bound is very pessimistic. To guarantee $|r'(x)| \le 0.01$ (squared norm $10^{-4}$) it asks for $k \ge 8.90566/10^{-4} = 89056.6$, i.e. $89{,}057$ iterations. The run gets there at $k = 8$. The reason is local: near the minimizer the step multiplies the error $x - x^\star$ by roughly $1 - \alpha r''(x^\star) = 1 - 0.2 \times 4.14269 = 0.17146$, so the error shrinks geometrically, and the ratio of successive gradient magnitudes (square roots of the $r'(x^{(k)})^2$ column) approaches $0.17$: for instance $|r'(x^{(8)})|/|r'(x^{(7)})| = 0.002943/0.016926 \approx 0.174$. The worst-case theorem cannot use this, because it must also cover functions that are almost flat over long stretches.

The figure plots the same comparison on a logarithmic scale over 30 iterations: the guaranteed curve $8.90566/k$ falls slowly in a straight line of slope $-1$, while the actual best-so-far squared gradient falls off a cliff once the iterates reach the basin of $x^\star$.

<!-- visual:f5-2 -->

What about decreasing step sizes? Theorem 5.6 applies to any steps in $(0, 1/L]$, but the bound is controlled by $\sum_{i \le k}\alpha_i$, which is largest when every step is as large as allowed. For example, $\alpha_i = 1/(L\sqrt{i})$ gives $\sum_{i \le k}\alpha_i \approx 2\sqrt{k}/L$ and a bound of order $1/\sqrt{k}$, worse than $1/k$ (Exercise 8). In the smooth setting there is no reason to shrink the step: the gradient itself goes to zero at a stationary point, so the moves $\alpha\nabla f(x^{(k)})$ become small automatically. This is a real difference from the nonsmooth subgradient method of Chapter 1, where subgradients need not become small near a minimizer (think of $|x|$) and diminishing steps were essential.

## 5.7 What the guarantee does not say

The slides follow the theorem with a page titled "What this does not say". The guarantee is only about stationarity. It does not distinguish among local minima, local maxima and saddle points. A point with $\nabla f(x) = 0$ may still be undesirable.

### Kinds of stationary points

A **local minimum** is a point $x$ with $f(y) \ge f(x)$ for all $y$ in some ball around $x$; a **local maximum** has $f(y) \le f(x)$ there. A **saddle point** is a stationary point that is neither: arbitrarily close to it there are points with higher and points with lower values. In one dimension, $x^3$ at $0$ is a saddle in this sense (an inflection point with zero slope).

The Hessian usually tells them apart. Expand $f$ to second order around a stationary point $\bar x$ (so $\nabla f(\bar x) = 0$): for twice continuously differentiable $f$ (Taylor's theorem with Peano remainder),

$$
f(\bar x + h) = f(\bar x) + \tfrac12 h^T\nabla^2 f(\bar x)\,h + o(\|h\|_2^2), \qquad h \to 0,
$$

where $o(\|h\|_2^2)$ denotes a remainder that is small compared with $\|h\|_2^2$, uniformly in the direction of $h$. Write $H = \nabla^2 f(\bar x)$ and let $\lambda_{\min}$ be its smallest eigenvalue. Then $h^THh \ge \lambda_{\min}\|h\|_2^2$ for every $h$, and if $\lambda_{\min} > 0$ the quadratic term $\tfrac12\lambda_{\min}\|h\|_2^2$ eventually beats the remainder, so $f(\bar x + h) > f(\bar x)$ for all small $h \ne 0$. If instead $v$ is a unit eigenvector with eigenvalue $\lambda < 0$, then $f(\bar x + tv) = f(\bar x) + \tfrac{t^2}{2}\lambda + o(t^2) < f(\bar x)$ for small $t \ne 0$. This gives the standard second-order classification (background from calculus, not from the slides):

- If every eigenvalue of $\nabla^2f(\bar x)$ is positive, $\bar x$ is a strict local minimum.
- If some eigenvalue is negative, moving along its eigenvector decreases $f$, so $\bar x$ is not a local minimum. Such a point is called a **strict saddle** (if all eigenvalues are negative it is a local maximum, which the slides also count under this name in one dimension).
- If the eigenvalues are nonnegative and at least one is zero, the second-order test is inconclusive: $x^4$, $-x^4$ and $x^3$ all have $f'(0) = f''(0) = 0$ and are a minimum, a maximum and a saddle at $0$. Such points are **degenerate**.

For the running example, $r''(0) = -3$: the origin is a strict saddle in the one-dimensional sense, a local maximum. And it is a fixed point of gradient descent: if $x^{(1)} = 0$ then $r'(0) = 0$ and every iterate equals $0$. Theorem 5.6 is then perfectly true (the gradient is zero from the start) and perfectly useless.

### Linearized dynamics near a stationary point

The slides draw the moral that, after proving stationarity, the next question is *dynamical*: which stationary points does gradient descent actually approach? A first answer comes from linearizing the iteration. Near a stationary point $\bar x$ we have $\nabla f(x) \approx \nabla^2f(\bar x)(x - \bar x)$, so with $e^{(k)} = x^{(k)} - \bar x$ and $H = \nabla^2f(\bar x)$,

$$
e^{(k+1)} = e^{(k)} - \alpha\nabla f(x^{(k)}) \approx (I - \alpha H)\,e^{(k)} .
$$

In the eigenvector basis of $H$, the component of the error along an eigenvector with eigenvalue $\lambda$ is multiplied by $1 - \alpha\lambda$ at each step. Three cases:

- $\lambda > 0$ and $0 < \alpha < 2/\lambda$: $|1 - \alpha\lambda| < 1$, the component shrinks; the point attracts along this direction.
- $\lambda < 0$: $1 - \alpha\lambda = 1 + \alpha|\lambda| > 1$, the component grows; the point repels along this direction. Any tiny perturbation in this direction is amplified.
- $\lambda = 0$: the factor is exactly $1$, the linearization is silent, and higher-order terms decide.

Strict saddles are therefore unstable for gradient descent, but only in the directions of negative curvature, and a starting point with *exactly zero* component in those directions is never pushed away. Degenerate saddles can behave in more complicated ways. The three examples of the next section show all of this concretely. The slides close the topic with an honest list of what the analysis does not deliver: global optimality, avoidance of saddles, and rates to a specific local minimum.

Beyond the course: research after these slides made the linearized picture rigorous. With a constant step $\alpha < 1/L$ and a random starting point, gradient descent converges to a strict saddle with probability zero (Lee, Simchowitz, Jordan and Recht, 2016), because the set of starting points attracted to a strict saddle has measure zero. Probability zero is not the same as fast, though: there are smooth functions on which gradient descent needs a number of iterations exponential in the dimension to get past a chain of saddles (Du, Jin, Lee, Jordan, Singh and Póczos, 2017). Adding small random perturbations fixes this in theory.

## 5.8 Three nonconvex landscapes

### Example 1: a smooth double well

The slides' first example is

$$
f(x) = \tfrac14(x^2 - 1)^2, \qquad f'(x) = x(x^2 - 1), \qquad f''(x) = 3x^2 - 1 .
$$

Check the derivative with the chain rule: $\tfrac14 \cdot 2(x^2 - 1)\cdot 2x = x(x^2 - 1)$. The stationary points solve $x(x^2 - 1) = 0$, so $x \in \{-1, 0, 1\}$. At $\pm1$, $f'' = 2 > 0$: local minima, and in fact global minima with $f = 0$. At $0$, $f'' = -1 < 0$: a local maximum with $f(0) = \tfrac14$, which the slides call a strict saddle (in one dimension it is a local maximum). Gradient descent reads

$$
x^{(k+1)} = x^{(k)} - \alpha x^{(k)}\big((x^{(k)})^2 - 1\big) = x^{(k)}\big(1 + \alpha - \alpha(x^{(k)})^2\big) .
$$

The slides describe the behaviour: if $x^{(1)} > 0$ the iterates move toward $+1$, if $x^{(1)} < 0$ toward $-1$, and $x = 0$ is unstable: starting exactly there keeps you there, any perturbation escapes. This is the simplest picture of *basins of attraction* in a smooth nonconvex problem. For small steps the basin of $+1$ is the half-line $x > 0$. (It is not exactly that for a fixed step: from far out, $x^{(k+1)} - 1 = (x^{(k)} - 1)(1 - \alpha x^{(k)}(1 + x^{(k)}))$ has a negative factor once $\alpha x(1 + x) > 1$, and the iterate can jump across the hump. Exercise 9 shows this happening from $x^{(1)} = 2$ with $\alpha = 0.5$.)

We can verify the claim for $0 < x < 1$ when $\alpha \le \tfrac12$. The update multiplies $x$ by $1 + \alpha(1 - x^2) > 1$, so the iterate increases. It does not jump past $1$, because

$$
x^{(k+1)} - 1 = (x^{(k)} - 1) + \alpha x^{(k)}\big(1 - (x^{(k)})^2\big) = (x^{(k)} - 1)\big(1 - \alpha x^{(k)}(1 + x^{(k)})\big),
$$

and $\alpha x(1 + x) < \tfrac12 \cdot 1 \cdot 2 = 1$ for $0 < x < 1$, so both factors keep their signs and $x^{(k+1)} < 1$. An increasing sequence bounded by $1$ converges, and its limit is a fixed point of the update in $(0, 1]$, which can only be $1$. The same argument with signs reversed handles $-1 < x < 0$.

The linearization of Section 5.7 explains the speeds. At $0$ the factor is $1 - \alpha f''(0) = 1 + \alpha$: escape is geometric with ratio $1 + \alpha$, slow if the start is very close to $0$. At $\pm1$ the factor is $1 - 2\alpha$. With $\alpha = \tfrac12$ this factor is exactly $0$, and convergence is faster than geometric. Starting from $x^{(1)} = 0.05$ with $\alpha = 0.5$ the iterates are

$$
0.05,\ 0.0749,\ 0.1122,\ 0.1676,\ 0.2490,\ 0.3658,\ 0.5243,\ 0.7143,\ 0.8892,\ 0.9823,\ 0.9995,\ 1.0000 .
$$

The first steps grow by a factor close to $1.5$; the last steps close the remaining gap almost instantly. Starting from $-0.05$ gives exactly the negatives, by symmetry.

The step size must respect the curvature at the minimum. With $\alpha = 1.1$ the factor at $1$ is $1 - 2.2 = -1.2$: the error flips sign and grows by about $20\%$ per step. From $x^{(1)} = 1.01$ the errors $x^{(k)} - 1$ are $0.01, -0.01233, 0.01430, -0.01783, 0.02036, -0.02581, 0.02879, -0.03731$. The iterates oscillate away from the minimizer even though they started next to it. This is the overshoot the slides warn about: the local curvature at $1$ is $2$, so $2/2 = 1$ is the largest step for which the minimum is stable, and $1.1$ exceeds it.

<!-- visual:f5-3 -->

> **Worked example 5.6: making the theorem apply to the double well**
>
> The double well is not $L$-smooth on $\mathbf{R}$, so Theorem 5.5 does not apply as stated. Here is how to rescue it from the starting point $x^{(1)} = 2$.
>
> *A region and its constant.* On $[-2, 2]$, $|f''(x)| = |3x^2 - 1| \le 3 \cdot 4 - 1 = 11$. So $f'$ is $11$-Lipschitz on $[-2, 2]$, and the proofs of Theorem 5.2 and Lemma 5.3 go through for any step whose segment from $x^{(k)}$ to $x^{(k+1)}$ stays in $[-2, 2]$, because they only used the gradient along that segment.
>
> *The iterates stay in the region.* With $\alpha = 1/11$ the update is $x^{(k+1)} = h(x^{(k)})$ with $h(x) = x(1 + \tfrac{1}{11} - \tfrac{x^2}{11}) = \tfrac{x(12 - x^2)}{11}$. On $[0, 2]$, $h'(x) = (12 - 3x^2)/11 \ge 0$, so $h$ is increasing there, from $h(0) = 0$ to $h(2) = 2 \cdot 8/11 = 16/11 \approx 1.4545$. Hence $h$ maps $[0, 2]$ into $[0, 16/11]$, and since $h$ is odd it maps $[-2, 2]$ into itself. In one dimension the segment between two points of $[-2, 2]$ lies in $[-2, 2]$.
>
> *The conclusion.* The descent lemma holds at every step with $L = 11$, and the summation argument gives $\min_{i \le k}f'(x^{(i)})^2 \le 2 \cdot 11\,(f(2) - 0)/k = 22 \cdot 2.25/k = 49.5/k$. The first iterates are $2,\ 1.45455,\ 1.30701,\ 1.22286,\ 1.16779,\ 1.12917$; the first step is $2 - \tfrac{1}{11}\cdot 2 \cdot 3 = 2 - \tfrac{6}{11} = \tfrac{16}{11}$.
>
> The lesson generalizes: smoothness is needed only where the algorithm actually goes. Showing that the iterates stay in a bounded region is part of the work.

### Example 2: the monkey saddle

The second example is two-dimensional:

$$
f(x, y) = x^3 - 3xy^2, \qquad \nabla f(x, y) = \begin{bmatrix} 3x^2 - 3y^2\\ -6xy\end{bmatrix}, \qquad \nabla^2f(x, y) = \begin{bmatrix} 6x & -6y\\ -6y & -6x\end{bmatrix} .
$$

At the origin $\nabla f(0, 0) = 0$, but, as the slides stress, the origin is not a minimum; it is a highly degenerate saddle. The Hessian there is the zero matrix, so the second-order test says nothing at all.

Polar coordinates reveal the shape. Put $x = \rho\cos\theta$, $y = \rho\sin\theta$. Then $x^3 - 3xy^2 = \rho^3(\cos^3\theta - 3\cos\theta\sin^2\theta)$, and since $\sin^2\theta = 1 - \cos^2\theta$ the bracket is $4\cos^3\theta - 3\cos\theta = \cos 3\theta$ (the triple-angle formula). So

$$
f = \rho^3\cos 3\theta .
$$

Going around the origin, $f$ alternates sign three times: three "ridges" where $\cos 3\theta = 1$ (directions $\theta = 0°, 120°, 240°$) and three "valleys" where $\cos 3\theta = -1$ ($\theta = 60°, 180°, 300°$). An ordinary saddle such as $x^2 - y^2$ has two of each; the third valley is the monkey's tail, which gives the surface its name. In the slides' words: near the origin some directions go downhill, some go uphill, and some are almost flat. The gradient norm is $\|\nabla f\|_2 = \sqrt{9(x^2 - y^2)^2 + 36x^2y^2} = 3(x^2 + y^2) = 3\rho^2$, which is tiny near the origin in every direction. So small gradients do not imply a good point.

Note also that $f$ is unbounded below (along $\theta = 180°$ it equals $-\rho^3$) and not globally smooth ($\|\nabla^2 f\|_2 = 6\rho$ grows without bound). Theorem 5.5 does not apply; the example is about the local dynamics. Gradient descent with step $\alpha$ is

$$
x^{(k+1)} = x^{(k)} - 3\alpha\big((x^{(k)})^2 - (y^{(k)})^2\big), \qquad y^{(k+1)} = y^{(k)} + 6\alpha x^{(k)}y^{(k)} = y^{(k)}\big(1 + 6\alpha x^{(k)}\big) .
$$

> **Worked example 5.7: three starts near the monkey saddle**
>
> Use $\alpha = 0.5$, so the updates are $x^+ = x - 1.5(x^2 - y^2)$ and $y^+ = y(1 + 3x)$.
>
> *Start on the ridge, $(0.1, 0)$.* Then $y$ stays exactly $0$ and $x^+ = x - 1.5x^2$: $x$ goes $0.1,\ 0.085,\ 0.07416, \ldots$, reaching $0.03767$ after 10 steps and $0.01368$ after 40. The iterates creep *into* the saddle along the ridge, roughly like $1/(10 + 1.5k)$. A degenerate saddle can attract a whole curve of starting points.
>
> *Start just off the ridge, $(0.1, 0.001)$.* While $x > 0$ the factor $1 + 3x$ exceeds $1$ and $y$ grows; meanwhile $x$ shrinks. After 10 steps the point is $(0.03777, 0.00541)$, at angle $8.2°$; after 20 steps $(0.02462, 0.01303)$, angle $27.9°$, with gradient norm only $0.0023$; after 40 steps $(0.03153, 0.05135)$, angle $58.4°$, and $f$ has turned negative. The trajectory has swung into the valley at $60°$ and then accelerates down it, leaving the disk of radius $2$ at step 54 at $(1.5558, 2.6947)$, where $f \approx -30.1$.
>
> *Start on the other side, $(-0.1, 0)$.* Now $x^+ = x - 1.5x^2$ makes $x$ more negative at every step: the iterate runs down the valley at $180°$ and reaches $x \approx -13.58$ after 10 steps, with $f \approx -2506.5$. There is no minimum to find.
>
> At step 20 of the second run the gradient norm is about $0.0023$, smaller than at many points of a successful minimization, yet the point is within $0.03$ of a saddle. The slides' moral: stationary points can be unstable saddles, and this is why the theorem only guarantees stationarity.

The interactive lets you launch gradient descent from any point on the monkey saddle or on the two-dimensional version of the next example, and watch which stationary point, if any, the iterates approach. Drag the start across the ridge $y = 0$ and see the outcome flip.

<!-- visual:i5-2 -->

### Example 3: many saddles

The third example shows how many stationary points a smooth nonconvex function can have:

$$
f(x) = \tfrac14\sum_{i=1}^n(x_i^2 - 1)^2, \qquad \nabla f(x)_i = x_i(x_i^2 - 1) .
$$

The function is *separable*: it is a sum of double wells, one per coordinate, and gradient descent updates each coordinate independently by the double-well rule, $x_i^{(k+1)} = x_i^{(k)} - \alpha x_i^{(k)}((x_i^{(k)})^2 - 1)$. A point is stationary when every coordinate is stationary for its own double well, so the stationary points are all vectors with coordinates in $\{-1, 0, 1\}$: there are $3^n$ of them.

The Hessian is diagonal, $\nabla^2 f(x) = \operatorname{diag}(3x_1^2 - 1, \ldots, 3x_n^2 - 1)$. At a stationary point each diagonal entry is $2$ (coordinate $\pm1$) or $-1$ (coordinate $0$). So a stationary point with $j$ zero coordinates has exactly $j$ negative eigenvalues; $j$ is called its *index*. The only minima are the points with $j = 0$, the $2^n$ sign vectors in $\{-1, 1\}^n$. The origin ($j = n$) is the unique local maximum. Everything else is a strict saddle. The number with exactly $j$ zeros is $\binom{n}{j}2^{n - j}$ (choose the zero positions, then a sign for each remaining coordinate), and indeed $\sum_j\binom{n}{j}2^{n - j}1^j = (2 + 1)^n = 3^n$ by the binomial theorem.

For $n = 10$: $3^{10} = 59{,}049$ stationary points, of which $2^{10} = 1024$ are minima, $1$ is a maximum and $59{,}049 - 1024 - 1 = 58{,}024$ are saddles. The slides call this the exponential multiplicity of stationary points in a smooth nonconvex problem. Here every minimum has the same value $0$, so it does not matter which one we reach; in general it does.

The dynamics are those of the double well in each coordinate. A coordinate that starts at exactly $0$ stays at $0$ forever, so starting from $(0, 1.5)$ with $\alpha = 0.5$ the iterates converge to the saddle $(0, 1)$, with $f = \tfrac14$. Starting from $(0.05, 1.5)$ they converge to the minimum $(1, 1)$, and from $(-0.02, 0.01)$, very close to the maximum, to the minimum $(-1, 1)$. The starting points that end at a saddle are those for which some coordinate reaches exactly $0$ at some step: the coordinate hyperplanes $x_i = 0$ and their preimages under the update map (for $\alpha = \tfrac12$, for instance, $x_i = \pm\sqrt3$ is mapped to $0$ in one step). This is a countable union of hypersurfaces, so it has measure zero, but it is present.

## 5.9 Nonsmooth and nonconvex: the Clarke subdifferential

### Where both of our tools fail

Everything so far needed a gradient. Chapters 1 to 4 replaced the gradient by a subgradient, but that needed convexity. A modern neural network with ReLU activations has neither: its loss is nonconvex, and it has kinks wherever some neuron's input crosses zero. The course's exercise set opens its section on generalized subgradients (EE364b Exercises, Problem 2.1) with exactly this situation: $f : \mathbf{R}^n \to \mathbf{R}$ is neither convex nor differentiable, "e.g., a deep neural network with ReLU activation functions", and the ordinary subdifferential

$$
\partial f(x) = \{g \in \mathbf{R}^n \mid f(y) \ge f(x) + g^T(y - x) \text{ for all } y\}
$$

may be empty.

Here is the simplest case. Let $f(x) = -|x|$ on $\mathbf{R}$ and suppose $g \in \partial f(0)$. Then $-|y| \ge gy$ for every $y$. With $y = 1$ this says $-1 \ge g$; with $y = -1$ it says $-1 \ge -g$, i.e. $g \ge 1$. Both cannot hold, so $\partial f(0) = \emptyset$. The convex subdifferential asks for a global affine minorant touching the graph at the point, and a concave kink has none. Yet $0$ is clearly a special point of $-|x|$, its maximum, and a good theory of "first-order points" should notice it.

The same difficulty appears elsewhere in the course. The EE364b slides on diffusion models differentiate the logarithm of a density built from 0/1 indicators of two disjoint regions, and a footnote warns that at the region boundaries ordinary derivatives do not exist, while Clarke subdifferentials do.

### Locally Lipschitz functions are differentiable almost everywhere

The exercise works with a broad and natural class. A function $f$ is **locally Lipschitz** if for every $x$ there are a radius $\eta > 0$ and a constant $L_x > 0$ with

$$
|f(y) - f(z)| \le L_x\|y - z\|_2 \quad\text{whenever } \|y - x\|_2 \le \eta \text{ and } \|z - x\|_2 \le \eta .
$$

Near each point, $f$ cannot change faster than a fixed rate; the rate may differ from region to region. Every convex function on $\mathbf{R}^n$ is locally Lipschitz, every continuously differentiable function is, and so are $|x|$, $\max(x, 0)$, and anything built from these by sums, products, compositions and finite maxima. In particular the training loss of a ReLU network, a composition of linear maps, ReLUs and a squared norm, is locally Lipschitz in the weights. It is usually not globally Lipschitz (products of weights grow quadratically) and not smooth (the kinks).

Let $D$ be the set of points where $f$ is differentiable. The key fact, which the exercise quotes and which we use without proof, is **Rademacher's theorem**: a locally Lipschitz function on $\mathbf{R}^n$ is differentiable almost everywhere. "Almost everywhere" means the complement of $D$ has (Lebesgue) measure zero: for every $\epsilon > 0$ it can be covered by countably many boxes of total volume less than $\epsilon$. For $|x|$ the bad set is the single point $0$; for a ReLU network it is a finite union of hypersurfaces where some neuron's input is exactly zero. Two consequences we will use: $D$ meets every ball, however small (a ball has positive volume, so it cannot be covered by boxes of total volume less than its own), and the bad set is invisible to integrals.

### The definition

Since gradients exist almost everywhere, a natural idea at a bad point $x$ is to collect the gradients we see when we approach $x$ through good points, and then allow all averages of them.

> **Definition 5.2 (Clarke subdifferential)**
>
> Let $f$ be locally Lipschitz and $D$ the set where it is differentiable. The **Clarke subdifferential** (or generalized subdifferential) of $f$ at $x$ is
>
> $\partial_C f(x) = \operatorname{Co}\big\{\lim_{k \to \infty}\nabla f(x_k) \;\big|\; x_k \to x,\ x_k \in D,\ \text{and the limit exists}\big\}$.
>
> Here $\operatorname{Co}$ is the convex hull: the set of all convex combinations $\theta_1v_1 + \cdots + \theta_mv_m$ with $\theta_j \ge 0$, $\sum_j\theta_j = 1$. A point is **Clarke stationary** if $0 \in \partial_C f(x)$.

Think of it as a survey of slopes. You stand at $x$ and send out scouts along every sequence of good points converging to you; each scout reports the gradient it sees as it arrives. The Clarke subdifferential is every report plus every weighted average of reports. Where the analogy breaks: the scouts can only stand on good points, and the definition throws away whatever happens on the measure-zero bad set, including at $x$ itself. Even if $f$ happens to be differentiable at $x$, the value $\nabla f(x)$ only enters through limits of nearby gradients.

> **Worked example 5.8: one-dimensional Clarke subdifferentials**
>
> *$f(x) = |x|$.* Away from $0$ the gradient is $\operatorname{sign}(x)$. Sequences from the right report $1$, from the left $-1$; a sequence that alternates sides has no limit and reports nothing. So the limit set is $\{-1, 1\}$ and $\partial_C f(0) = [-1, 1]$, the same as the convex subdifferential of Chapter 1.
>
> *$f(x) = -|x|$.* The gradients are $-\operatorname{sign}(x)$, the limit set at $0$ is again $\{-1, 1\}$, and $\partial_C f(0) = [-1, 1]$. The convex subdifferential was empty; the Clarke subdifferential is not, and $0 \in \partial_C f(0)$: the maximum is Clarke stationary. Note that the Clarke subdifferential cannot tell $|x|$ from $-|x|$ at $0$. It records which slopes occur nearby, not whether the kink points up or down.
>
> *$\sigma(x) = \max(x, 0)$, the ReLU.* Gradients are $0$ for $x < 0$ and $1$ for $x > 0$, so $\partial_C\sigma(0) = [0, 1]$. Here $0 \in \partial_C\sigma(0)$, although $0$ is neither a strict minimum nor a maximum: $\sigma$ is constant to the left.
>
> *A two-dimensional saddle: $f(x_1, x_2) = |x_1| - |x_2|$.* It is differentiable wherever $x_1 \ne 0$ and $x_2 \ne 0$, with $\nabla f = (\operatorname{sign}x_1, -\operatorname{sign}x_2)$. Approaching the origin from the four open quadrants gives the four limits $(\pm1, \pm1)$, so $\partial_C f(0) = [-1, 1] \times [-1, 1]$, a square containing $0$. The origin is Clarke stationary, but it is neither a minimum (along the $x_2$-axis $f = -|x_2| < 0$) nor a maximum (along the $x_1$-axis $f = |x_1| > 0$). At the point $(0, 1)$, by contrast, only the limits $(1, -1)$ and $(-1, -1)$ occur (we approach from $x_2 > 0$), so $\partial_C f(0, 1) = \{(t, -1) \mid -1 \le t \le 1\}$, a segment that misses $0$.

The figure shows the first three examples side by side, with the Clarke subdifferential drawn as a fan of lines through the kink, one for each slope in the set.

<!-- visual:f5-4 -->

### Basic properties

Before proving what the course asks, we record the properties that make the definition workable.

> **Lemma 5.7 (the Clarke subdifferential is a nonempty compact convex set)**
>
> Let $f$ be locally Lipschitz, with constant $L_x$ on the ball of radius $\eta$ around $x$. Then: (i) $\|\nabla f(z)\|_2 \le L_x$ for every $z \in D$ with $\|z - x\|_2 < \eta$; (ii) $\partial_C f(x)$ is nonempty, convex, compact, and contained in the ball of radius $L_x$; (iii) for every $\epsilon > 0$ there is $\rho > 0$ such that every $z \in D$ with $\|z - x\|_2 < \rho$ has $\nabla f(z)$ within distance $\epsilon$ of $\partial_C f(x)$.

**Proof.** (i) Let $z \in D$ be inside the ball and $v$ a unit vector. For small $t > 0$ both $z$ and $z + tv$ are in the ball, so $|f(z + tv) - f(z)| \le L_xt$. Dividing by $t$ and letting $t \to 0^+$ gives $|\nabla f(z)^Tv| \le L_x$. If $\nabla f(z) \ne 0$, choose $v = \nabla f(z)/\|\nabla f(z)\|_2$; then $\nabla f(z)^Tv = \|\nabla f(z)\|_2 \le L_x$.

(ii) Let $S$ be the set of limits in the definition. *Nonempty:* $D$ meets every ball, so we can pick $x_k \in D$ with $\|x_k - x\|_2 < 1/k$. By (i) the gradients $\nabla f(x_k)$ are bounded (for $k > 1/\eta$), and by the Bolzano–Weierstrass theorem a subsequence converges; its limit is in $S$. *Bounded:* every element of $S$ is a limit of vectors of norm at most $L_x$, so it has norm at most $L_x$. *Closed:* if $v_j \in S$ and $v_j \to v$, pick for each $j$ a point $z_j \in D$ with $\|z_j - x\|_2 < 1/j$ and $\|\nabla f(z_j) - v_j\|_2 < 1/j$ (possible because $v_j$ is a limit of such gradients). Then $z_j \to x$ and $\nabla f(z_j) \to v$, so $v \in S$. Thus $S$ is compact. The convex hull of a compact set in $\mathbf{R}^n$ is compact (by Carathéodory's theorem every point of the hull is a convex combination of $n + 1$ points of $S$, so the hull is a continuous image of a compact set), it is convex by construction, and it stays in the ball of radius $L_x$ because balls are convex.

(iii) If not, there are $\epsilon > 0$ and points $z_k \in D$ with $z_k \to x$ and every $\nabla f(z_k)$ at distance at least $\epsilon$ from $\partial_C f(x)$. The gradients are bounded by (i), so a subsequence converges to some $v$, which by definition lies in $S \subseteq \partial_C f(x)$. But the gradients of that subsequence come within any distance of $v$, contradicting the $\epsilon$ gap. ∎

The next lemma is the workhorse. It says that if $0$ is *not* in the Clarke subdifferential, there is a direction that decreases $f$ and the opposite direction increases it, just as a nonzero gradient would. The proof follows the hint of Problem 2.1: separate $0$ from the compact convex set $\partial_C f(x)$ by a hyperplane.

> **Lemma 5.8 (a descent direction away from Clarke stationarity)**
>
> Let $f$ be locally Lipschitz and suppose $0 \notin \partial_C f(x)$. Then there are a vector $d$ and numbers $\delta > 0$, $t_0 > 0$ such that for all $0 < t < t_0$,
>
> $f(x + td) \le f(x) - \tfrac{\delta}{2}t$ and $f(x - td) \ge f(x) + \tfrac{\delta}{2}t$.

**Proof.** *Step 1: separation.* Let $p$ be the point of the compact convex set $K = \partial_C f(x)$ closest to $0$; it exists because $K$ is compact and nonempty, and $p \ne 0$ because $0 \notin K$. For any $v \in K$ and $s \in (0, 1]$, the point $p + s(v - p)$ lies in $K$ (convexity), so it is no closer to $0$ than $p$:

$$
\|p + s(v - p)\|_2^2 \ge \|p\|_2^2 \quad\Longrightarrow\quad 2s\,p^T(v - p) + s^2\|v - p\|_2^2 \ge 0 .
$$

Divide by $s$ and let $s \to 0^+$: $p^T(v - p) \ge 0$, i.e. $p^Tv \ge \|p\|_2^2$. Set $d = -p$ and $\delta = \|p\|_2^2 > 0$. Then $v^Td \le -\delta$ for every $v \in K$: the hyperplane $\{v : v^Td = -\delta/2\}$ separates $K$ from $0$.

*Step 2: nearby gradients point the same way.* By Lemma 5.7(iii) with $\epsilon = \delta/(2\|d\|_2)$, there is $\rho > 0$ such that every $z \in D$ with $\|z - x\|_2 < \rho$ has a point $v \in K$ with $\|\nabla f(z) - v\|_2 \le \epsilon$, and so $\nabla f(z)^Td \le v^Td + \epsilon\|d\|_2 \le -\delta + \delta/2 = -\delta/2$.

*Step 3: integrate along lines.* Choose $t_0$ with $t_0\|d\|_2 < \rho/2$, and fix $0 < t < t_0$. For a point $z$ with $\|z - x\|_2 < \rho/2$, the segment $z + sd$, $0 \le s \le t$, stays within distance $\rho$ of $x$. The function $\varphi(s) = f(z + sd)$ is Lipschitz on $[0, t]$, and a Lipschitz function of one variable is the integral of its derivative, which exists for almost every $s$: $\varphi(t) - \varphi(0) = \int_0^t\varphi'(s)\,ds$. Now a measure-theoretic fact (Fubini's theorem applied to the indicator of the bad set): because the complement of $D$ has measure zero in $\mathbf{R}^n$, for almost every $z$ the line $\{z + sd\}$ meets it in a set of $s$ of length zero. For such $z$, at almost every $s$ the point $z + sd$ lies in $D$ and $\varphi'(s) = \nabla f(z + sd)^Td \le -\delta/2$ by Step 2. Hence

$$
f(z + td) - f(z) = \int_0^t\varphi'(s)\,ds \le -\tfrac{\delta}{2}t .
$$

Such good $z$ exist arbitrarily close to $x$ (they form a set of full measure), and $f$ is continuous, so letting $z \to x$ gives $f(x + td) - f(x) \le -\tfrac{\delta}{2}t$. The same argument with $\varphi(s) = f(z - sd)$, whose derivative is $-\nabla f(z - sd)^Td \ge \delta/2$, gives $f(x - td) - f(x) \ge \tfrac{\delta}{2}t$. ∎

### What Clarke stationarity means

Problem 2.1 asks for four properties. Together they say that the Clarke subdifferential is the right generalization, and that Clarke stationarity is a weak condition.

> **Theorem 5.9 (properties of the Clarke subdifferential)**
>
> Let $f : \mathbf{R}^n \to \mathbf{R}$ be locally Lipschitz.
>
> (a) If $f$ is continuously differentiable, then $\partial_C f(x) = \{\nabla f(x)\}$.
>
> (b) If $f$ is convex, then $\partial_C f(x) = \partial f(x)$.
>
> (c) If $x$ is a local minimum or a local maximum of $f$, then $x$ is Clarke stationary.
>
> (d) If $\inf_x f(x) > -\infty$ is attained and $\bar x$ is the unique Clarke stationary point of $f$, then $\bar x$ is the unique global minimizer of $f$.

**Proof.** (a) Here $D = \mathbf{R}^n$. If $x_k \to x$ then $\nabla f(x_k) \to \nabla f(x)$ by continuity of $\nabla f$, so the only possible limit is $\nabla f(x)$ and the limit set is $\{\nabla f(x)\}$. The convex hull of one point is that point.

(b) *First, $\partial_C f(x) \subseteq \partial f(x)$.* Let $x_k \in D$, $x_k \to x$ and $\nabla f(x_k) \to v$. At a point where a convex function is differentiable, its gradient is a subgradient (Chapter 1), so $f(y) \ge f(x_k) + \nabla f(x_k)^T(y - x_k)$ for every $y$. Let $k \to \infty$; $f$ is continuous, so $f(y) \ge f(x) + v^T(y - x)$, i.e. $v \in \partial f(x)$. Thus every limit is in $\partial f(x)$, and since $\partial f(x)$ is convex, so is every convex combination of limits.

*Second, $\partial f(x) \subseteq \partial_C f(x)$*, by the contradiction suggested in the exercise. Suppose $g \in \partial f(x)$ but $g \notin \partial_C f(x)$. Let $h(y) = f(y) - g^Ty$. It is convex, and $h(y) - h(x) = f(y) - f(x) - g^T(y - x) \ge 0$ for all $y$, so $x$ minimizes $h$ (equivalently $0 \in \partial h(x)$). On the other hand $h$ is differentiable exactly where $f$ is, with $\nabla h = \nabla f - g$, so $\partial_C h(x) = \partial_C f(x) - g$, which does not contain $0$. Lemma 5.8 then gives $h(x + td) < h(x)$ for small $t > 0$, contradicting the minimality of $x$.

(c) If $0 \notin \partial_C f(x)$, Lemma 5.8 gives points $x + td$ arbitrarily close to $x$ with $f(x + td) < f(x)$, so $x$ is not a local minimum, and points $x - td$ with $f(x - td) > f(x)$, so it is not a local maximum. This is the contrapositive of (c).

(d) Let $x^\star$ be a point where the infimum is attained. It is a global, hence local, minimum, so by (c) it is Clarke stationary. Since $\bar x$ is the only Clarke stationary point, $x^\star = \bar x$. The same argument applies to any global minimizer, so $\bar x$ is the only one. ∎

Read the four parts together. Parts (a) and (b) say the new object agrees with the old ones whenever the old ones make sense, so nothing learned in Chapters 1 to 4 is contradicted. For convex $f$, (b) and the optimality condition of Chapter 1 (Theorem 1.2) give: Clarke stationary if and only if globally optimal. Part (c) is the first-order necessary condition for nonsmooth nonconvex problems, and it covers maxima as well as minima, exactly like $\nabla f(x) = 0$ in the smooth case. Part (d) is a rare situation in which stationarity *does* certify global optimality without convexity: if a lower-bounded function attains its minimum and has only one Clarke stationary point, that point must be the minimizer. Exercise 16 applies it to a nonsmooth relative of Rosenbrock's function that the exercise set uses.

Clarke stationarity is weaker than it looks, though. The examples above show local maxima ($-|x|$), flat shoulders (the ReLU) and genuine saddles ($|x_1| - |x_2|$) that are all Clarke stationary. And the calculus is weaker than for gradients: for $f(x) = |x|$ and $g(x) = -|x|$ the sum $f + g = 0$ has $\partial_C(f + g)(0) = \{0\}$, while $\partial_C f(0) + \partial_C g(0) = [-1, 1] + [-1, 1] = [-2, 2]$. The sum rule can fail as an equality; in general only an inclusion holds (Clarke, 1983).

The course's lecture list includes a lecture on non-convex subgradient methods, which run $x^{(k+1)} = x^{(k)} - \alpha_kg^{(k)}$ with $g^{(k)} \in \partial_C f(x^{(k)})$. Its slides are not among the materials this chapter is built on, so we make only one remark. Beyond the course: unlike the smooth case, there is no descent lemma here (a Clarke subgradient at a kink need not be a descent direction, as $\partial_C\sigma(0) = [0, 1]$ shows), and the convergence guarantees for the stochastic subgradient method to Clarke stationary points use diminishing steps and additional structural assumptions on $f$ that ReLU networks satisfy (Davis, Drusvyatskiy, Kakade and Lee, 2020).

## 5.10 Clarke subdifferentials of neural networks

### The training loss of a two-layer ReLU network

Problem 2.1(f) studies the following model. The data are a matrix $X \in \mathbf{R}^{n \times d}$, whose $n$ rows $x_1^T, \ldots, x_n^T$ are training examples with $d$ features, and a vector of targets $y \in \mathbf{R}^n$. A network with $m$ hidden neurons has first-layer weights $u_1, \ldots, u_m \in \mathbf{R}^d$ and output weights $\alpha_1, \ldots, \alpha_m \in \mathbf{R}$ (the letter $\alpha$ follows the exercise; these are weights, not step sizes). Neuron $i$ computes $\sigma(Xu_i) \in \mathbf{R}^n$, its activation on every example at once, where $\sigma$ applies $\max(\cdot, 0)$ to each entry. The network predicts $\sum_i\sigma(Xu_i)\alpha_i$, and the squared-error loss is

$$
f(u_1, \ldots, u_m, \alpha_1, \ldots, \alpha_m) = \Big\|y - \sum_{i=1}^m\sigma(Xu_i)\,\alpha_i\Big\|_2^2 .
$$

This function of $m(d + 1)$ variables is locally Lipschitz (it is built from linear maps, the $1$-Lipschitz function $\sigma$, products and a squared norm), nonconvex, and nondifferentiable wherever some entry of some $Xu_i$ is zero.

> **Proposition 5.10 (the origin is Clarke stationary)**
>
> For every $X$ and $y$, the point where all weights are zero is Clarke stationary: $0 \in \partial_C f(0, \ldots, 0)$.

**Proof.** We exhibit points of differentiability converging to the origin whose gradients converge to $0$. Then $0$ is one of the limits in the definition, hence in the convex hull.

*Choosing a direction.* For each row $x_j \ne 0$ the set $\{v : x_j^Tv = 0\}$ is a hyperplane, a set of measure zero in $\mathbf{R}^d$. A finite union of such sets is not all of $\mathbf{R}^d$, so we can pick $v$ with $x_j^Tv \ne 0$ for every nonzero row. Let $s_j = 1$ if $x_j^Tv > 0$ and $s_j = 0$ otherwise, and $S = \operatorname{diag}(s_1, \ldots, s_n)$.

*The points.* Let $P_k$ be the point with $u_i = v/k$ and $\alpha_i = 0$ for every $i$. As $k \to \infty$, $P_k \to 0$.

*Differentiability near $P_k$.* For weights near $P_k$, each $u_i$ is close to $v/k$, so the sign of each entry $x_j^Tu_i$ equals the sign of $x_j^Tv$ for nonzero rows (a strict inequality survives small perturbations), and $x_j^Tu_i = 0$ for zero rows. Therefore $\sigma(Xu_i) = SXu_i$ throughout a neighbourhood of $P_k$: positive entries pass through, the rest are zero. On that neighbourhood $f = \|y - \sum_iSXu_i\alpha_i\|_2^2$, a polynomial in the weights, so $f$ is differentiable at $P_k$.

*The gradient.* Let $\rho = y - \sum_iSXu_i\alpha_i$ be the residual. Differentiating the squared norm,

$$
\frac{\partial f}{\partial u_i} = -2\alpha_i\,X^TS\rho, \qquad \frac{\partial f}{\partial\alpha_i} = -2\,(SXu_i)^T\rho .
$$

At $P_k$ all $\alpha_i = 0$, so $\rho = y$, the first expression is $0$, and the second is $-2(SXv)^Ty/k$, which tends to $0$ as $k \to \infty$. So $\nabla f(P_k) \to 0$. ∎

The exercise calls the origin a *spurious* Clarke stationary point, and the proof shows why it is stationary without being good. At the origin the network outputs zero and the loss is $\|y\|_2^2$. Moving only the output weights changes nothing, because every neuron outputs $\sigma(0) = 0$; moving only the first-layer weights changes nothing, because every output weight is $0$. Only *simultaneous* changes, which are second order (products $u_i\alpha_i$), reduce the loss, exactly as for the smooth saddle $f(a, b) = -ab$ at the origin. This is one reason networks are never initialized with all weights zero.

> **Worked example 5.9: a network with one neuron**
>
> Take $n = 2$ examples, $d = 1$ feature, $m = 1$ neuron, $X = \begin{bmatrix}1\\ 2\end{bmatrix}$ and $y = \begin{bmatrix}1\\ 2\end{bmatrix}$. Write $u$ and $a$ for the two weights. Then $\sigma(Xu) = (\sigma(u), \sigma(2u))$ and
>
> $f(u, a) = (1 - \sigma(u)a)^2 + (2 - \sigma(2u)a)^2$.
>
> *Two regions.* For $u > 0$, $\sigma(u) = u$ and $\sigma(2u) = 2u$, so $f = (1 - ua)^2 + (2 - 2ua)^2 = (1 - ua)^2 + 4(1 - ua)^2 = 5(1 - ua)^2$. For $u \le 0$ both activations vanish and $f = 1 + 4 = 5$. The global minimum is $0$, reached on the curve $ua = 1$, $u > 0$; for instance $f(1, 1) = 0$ and $f(0.5, 2) = 0$.
>
> *Gradients.* For $u > 0$: $\nabla f = \big(-10a(1 - ua),\ -10u(1 - ua)\big)$ by the chain rule. For $u < 0$: $\nabla f = (0, 0)$. The whole half-plane $u < 0$ is a plateau of stationary points: the neuron is "dead" (it outputs zero on both examples), its gradient is zero, and gradient descent started there never moves.
>
> *The Clarke subdifferential on the line $u = 0$.* Fix $a$. Approaching $(0, a)$ from $u > 0$, the gradient tends to $(-10a, 0)$; from $u < 0$ it is $(0, 0)$. So
>
> $\partial_C f(0, a) = \{(-10as, 0) \mid 0 \le s \le 1\}$,
>
> a segment from $(0, 0)$ to $(-10a, 0)$, which always contains $0$. Every point of the line is Clarke stationary.
>
> *Three of them, three different natures.* At $(0, 0)$: $\partial_C f = \{(0, 0)\}$, and $f$ is in fact differentiable there with zero gradient (for $u > 0$, $|f - 5| = |{-10ua} + 5u^2a^2| \le 10|ua| + 5u^2a^2$, and $|ua| \le \tfrac12(u^2 + a^2)$, so the change is of second order). It is a saddle: $f(0.1, 0.1) = 0.99^2 \cdot 5 = 4.9005 < 5$ and $f(0.1, -0.1) = 1.01^2 \cdot 5 = 5.1005 > 5$. At $(0, 0.5)$: $\partial_C f = \{(-5s, 0) \mid 0 \le s \le 1\}$; moving right decreases $f$ at rate $5$ ($f(0.01, 0.5) = 5(0.995)^2 = 4.950125$), moving left leaves $f = 5$, so this point is a non-strict local maximum and a descent direction exists. At $(0, -1)$: for $u > 0$, $f = 5(1 + u)^2 > 5$, and for $u \le 0$, $f = 5$, so it is a non-strict local minimum with value $5$, far above the global minimum $0$: a genuinely spurious local minimum.
>
> *The convex subdifferential at $(0, 0.5)$ is empty.* A subgradient $g$ would need $f(u, a) \ge 5 + g_1u + g_2(a - 0.5)$ for all $(u, a)$. Along $a = 0.5$, $u = -t < 0$: $5 \ge 5 - g_1t$, so $g_1 \ge 0$. Along $a = 0.5$, $u = t > 0$: $5(1 - 0.5t)^2 = 5 - 5t + 1.25t^2 \ge 5 + g_1t$, so $g_1 \le -5 + 1.25t$ for every $t > 0$, hence $g_1 \le -5$. Contradiction. Only the Clarke subdifferential gives a meaningful answer.

The figure draws this loss over the $(u, a)$ plane: the dead plateau on the left, the valley of zero loss along $ua = 1$, and the line $u = 0$ of Clarke stationary points separating them.

<!-- visual:f5-5 -->

### What software computes

Beyond the course: deep-learning frameworks differentiate ReLU networks by automatic differentiation, which applies the chain rule with some fixed value, typically $\sigma'(0) = 0$, at the kink. Away from kinks this gives the true gradient, and kinks are hit with probability zero under random initialization and continuous data, so in practice the issue rarely bites. But the chain rule is not valid for Clarke subdifferentials, and the output at a kink need not belong to $\partial_C f$. The standard example: $f(x) = \sigma(x) - \sigma(-x)$ equals $x$, so $\partial_C f(0) = \{1\}$; automatic differentiation with $\sigma'(0) = 0$ returns $\sigma'(0) + \sigma'(0) = 0$, which is not in $\{1\}$ (Kakade and Lee, 2018). The Clarke subdifferential is the mathematically correct object, and the theory of Theorem 5.9 is about it; the vectors a framework returns are a convenient approximation that is correct almost everywhere.

## 5.11 Exercises

1. **(Concept)** Let $f(x) = \tfrac12x^TAx$ with $A = \begin{bmatrix} 1 & 2\\ 2 & -2\end{bmatrix}$. (a) Find the smallest smoothness constant $L$. (b) Find all stationary points and classify them. Is $f$ bounded below? (c) Run two steps of gradient descent with $\alpha = 1/L$ from $x^{(1)} = (1, 0)$ and explain the outcome in terms of Theorem 5.5.
2. **(Computation)** Find the smallest smoothness constant, or show that none exists: (a) the softplus function $f(x) = \log(1 + e^x)$; (b) $f(x_1, x_2) = x_1^2 + x_1x_2 - x_2^2$; (c) $f(x) = x^4$ on $\mathbf{R}$, and on the interval $[-1, 1]$.
3. **(Computation)** For the running example $r(x) = \tfrac12x^2 + \cos(2x)$ with $L = 5$, take one gradient step from $x = 2$ with $\alpha = 1/5$ and with $\alpha = 0.3$. For each, give the new point, the new value, and the upper bound on the new value promised by the quadratic upper model.
4. **(Proof)** Let $f$ be $L$-smooth and $x^+ = x - \alpha\nabla f(x)$. (a) Prove $f(x^+) \le f(x) - \alpha(1 - \tfrac{L\alpha}{2})\|\nabla f(x)\|_2^2$. (b) Show that the guaranteed decrease is positive exactly for $0 < \alpha < 2/L$ and largest at $\alpha = 1/L$. (c) Show with $f(x) = \tfrac{L}{2}x^2$ that for $\alpha = 2/L$ gradient descent need not decrease $f$ at all.
5. **(Proof)** Let $f$ be $L$-smooth with $f_{\inf} > -\infty$. (a) Prove that $f(x) - f_{\inf} \le \varepsilon^2/(2L)$ implies $\|\nabla f(x)\|_2 \le \varepsilon$. (b) Show that Corollary 5.4 holds with equality for $f(x) = \tfrac{L}{2}\|x\|_2^2$. (c) Show that the converse of (a) fails: a small gradient does not imply a small optimality gap.
6. **(Proof)** Extend Theorems 5.5 and 5.6 to any constant step $\alpha \in (0, 2/L)$: prove $\min_{i \le k}\|\nabla f(x^{(i)})\|_2^2 \le \dfrac{f(x^{(1)}) - f_{\inf}}{k\,\alpha(1 - L\alpha/2)}$ and check that it reduces to Theorem 5.6 at $\alpha = 1/L$.
7. **(Computation)** For the run of Worked example 5.5 ($L = 5$, $f(x^{(1)}) - f_{\inf} \approx 0.89057$), how many iterations does Theorem 5.6 require to guarantee a point with $|r'(x)| \le 0.1$? With $|r'(x)| \le 0.01$? Using Exercise 6, how many are required for the constant step $\alpha = 0.1$ and the tolerance $0.1$?
8. **(Computation)** Use the diminishing steps $\alpha_i = 1/(L\sqrt{i})$. (a) Prove $\sum_{i=1}^k 1/\sqrt{i} \ge 2(\sqrt{k + 1} - 1)$ and deduce a bound of order $1/\sqrt{k}$ on $g_{\mathrm{best}}^{(k)}$. (b) For the running example from $x^{(1)} = 0.3$, evaluate the bound of Theorem 5.6 at $k = 100$ and compare it with the constant-step bound.
9. **(Computation)** For the double well $f(x) = \tfrac14(x^2 - 1)^2$ start at $x^{(1)} = 2$. (a) Compute one step with $\alpha = 0.5$, with $\alpha = 0.3$ and with $\alpha = 1/11$. (b) The slides say that iterates starting at $x > 0$ move toward $+1$. What happened with $\alpha = 0.5$, and why does it not contradict the slides' small-step picture? (c) Find the largest $\alpha$ for which one step from $x = 2$ stays positive.
10. **(Concept)** For the double well, use the linearization $e^{(k+1)} \approx (1 - \alpha f''(\bar x))e^{(k)}$. (a) For which $\alpha > 0$ is the minimum $\bar x = 1$ locally attracting? (b) Show that the maximum $\bar x = 0$ is repelling for every $\alpha > 0$. (c) Compare the linear prediction for the first error after $x^{(1)} = 1.01$ with $\alpha = 1.1$ with the exact value $-0.01233$ from Section 5.8.
11. **(Computation)** For the monkey saddle $f(x, y) = x^3 - 3xy^2$: (a) at $(0.2, 0.1)$ compute $f$, $\nabla f$, and check $\|\nabla f\|_2 = 3\rho^2$ and $f = \rho^3\cos 3\theta$; (b) take one gradient step with $\alpha = 0.5$ and compute the new value; (c) in which of the three valleys is the new point heading, judging by its angle?
12. **(Computation)** For the many-saddles function $f(x) = \tfrac14\sum_{i=1}^n(x_i^2 - 1)^2$: (a) for $n = 2$ list the nine stationary points with their type and value; (b) for $n = 3$ count minima, maxima and saddles of each index; (c) give the Hessian eigenvalues at $(1, 0, -1)$.
13. **(Computation)** Let $f(x) = 2|x| - |x - 1|$. (a) Write $f$ as a piecewise linear function. (b) Compute $\partial_C f(0)$ and $\partial_C f(1)$. (c) Compute the convex subdifferentials $\partial f(0)$ and $\partial f(1)$ (defined by the global inequality even though $f$ is not convex). (d) Which points are Clarke stationary, and what is the global minimum?
14. **(Proof)** Let $f(x) = x^2\sin(1/x)$ for $x \ne 0$ and $f(0) = 0$. (a) Show that $f$ is differentiable everywhere with $f'(0) = 0$ and locally Lipschitz. (b) Show that $\partial_C f(0) = [-1, 1]$. (c) Which hypothesis of Theorem 5.9(a) fails?
15. **(Proof)** Let $f$ be locally Lipschitz and $h$ continuously differentiable. Prove the exact sum rule $\partial_C(f + h)(x) = \partial_C f(x) + \nabla h(x)$. Explain why this does not contradict the failure of the sum rule for $|x| + (-|x|)$.
16. **(Proof)** (Adapted from Exercise 2.1(e).) Let $f(x_1, x_2) = 4|x_2 - x_1^2| + (1 - x_1)^2$. (a) Show that $f$ has no Clarke stationary point off the parabola $x_2 = x_1^2$. (b) Compute $\partial_C f$ at a point $(s, s^2)$ of the parabola, and in particular at $(0, 0)$. (c) Show that $(1, 1)$ is the unique Clarke stationary point and the unique global minimizer.
17. **(Application)** For the one-neuron network of Worked example 5.9, $f(u, a) = (1 - \sigma(u)a)^2 + (2 - \sigma(2u)a)^2$: (a) compute $\partial_C f(0, -1)$ and $\partial_C f(0, 2)$ and classify the two points; (b) take one gradient step with step size $0.05$ from $(0.1, 0.5)$ and report the loss before and after; (c) what does gradient descent do from $(-0.5, 1)$, and what does that mean for a network in practice? (d) Show that automatic differentiation of $\sigma(x) - \sigma(-x)$ with the convention $\sigma'(0) = 0$ returns a number outside the Clarke subdifferential at $0$.

### Solutions

> **Solution 5.1**
>
> (a) $\nabla f(x) = Ax$ and $\nabla^2 f = A$. The eigenvalues solve $\lambda^2 + \lambda - 6 = 0$ (trace $-1$, determinant $-2 - 4 = -6$), so $\lambda = 2$ and $\lambda = -3$. The smallest constant is $L = \|A\|_2 = \max(|2|, |-3|) = 3$.
>
> (b) $Ax = 0$ has only the solution $x = 0$ because $\det A = -6 \ne 0$. The Hessian has one positive and one negative eigenvalue, so $0$ is a strict saddle. Along the eigenvector $v = (1, -2)$ for $\lambda = -3$ (check: $Av = (1 - 4, 2 + 4) = (-3, 6) = -3v$), $f(tv) = \tfrac12t^2v^TAv = -\tfrac32t^2\|v\|_2^2 \to -\infty$, so $f$ is not bounded below.
>
> (c) With $\alpha = \tfrac13$: $x^{(2)} = x^{(1)} - \tfrac13Ax^{(1)} = (1, 0) - \tfrac13(1, 2) = (\tfrac23, -\tfrac23)$, and $x^{(3)} = x^{(2)} - \tfrac13(\tfrac23 - \tfrac43, \tfrac43 + \tfrac43) = (\tfrac23 + \tfrac29, -\tfrac23 - \tfrac89) = (\tfrac89, -\tfrac{14}{9})$. The values are $f = \tfrac12$, $-\tfrac{10}{9}$, $-\tfrac{388}{81} \approx -4.790$. The descent lemma holds (values decrease), but the iteration matrix $I - A/3$ has eigenvalue $1 - (-3)/3 = 2$ along $v$, and $x^{(1)}$ has a nonzero component along $v$, so the iterates double in that direction at every step and $f \to -\infty$. Theorem 5.5 needs $f_{\inf} > -\infty$, which fails; without it, "the gradient must become small" is false (here $\|\nabla f\|_2$ grows without bound).

> **Solution 5.2**
>
> (a) $f'(x) = e^x/(1 + e^x) = s(x)$, the logistic function, and $f''(x) = s(x)(1 - s(x))$. A product $p(1 - p)$ with $p \in (0, 1)$ is at most $\tfrac14$ (it equals $\tfrac14 - (p - \tfrac12)^2$), with equality at $p = \tfrac12$, i.e. $x = 0$. So $|f''| \le \tfrac14$ and $L = \tfrac14$ is the smallest constant; softplus is convex and smooth.
>
> (b) The Hessian is constant, $\begin{bmatrix} 2 & 1\\ 1 & -2\end{bmatrix}$, with trace $0$ and determinant $-5$, so the eigenvalues are $\pm\sqrt5$ and $L = \sqrt5 \approx 2.236$.
>
> (c) $f''(x) = 12x^2$ is unbounded on $\mathbf{R}$, so by Theorem 5.1 no constant works globally (directly: $|f'(x) - f'(0)|/|x| = 4x^2 \to \infty$). On $[-1, 1]$, $|f''| \le 12$ with equality at $\pm1$, so $L = 12$ there.

> **Solution 5.3**
>
> At $x = 2$: $r(2) = 2 + \cos 4 \approx 2 - 0.65364 = 1.34636$ and $g = r'(2) = 2 - 2\sin 4 \approx 2 + 1.51360 = 3.51360$, so $g^2 \approx 12.34542$.
>
> $\alpha = 0.2$: $x^+ = 2 - 0.2 \times 3.51360 = 1.29728$ and $r(1.29728) \approx -0.01260$. The upper model promises $r(x^+) \le r(2) - \alpha(1 - 2.5\alpha)g^2 = 1.34636 - 0.1 \times 12.34542 = 0.11181$. True.
>
> $\alpha = 0.3$: $x^+ = 2 - 1.05408 = 0.94592$ and $r(0.94592) \approx 0.13183$. The promise is $1.34636 - 0.3(0.25)(12.34542) = 1.34636 - 0.92591 = 0.42045$. True, but the step $1/L$ did better: the larger step overshot the minimizer $1.237$ and landed on the far side.

> **Solution 5.4**
>
> (a) Theorem 5.2 with $y = x - \alpha g$, $g = \nabla f(x)$: $f(x^+) \le f(x) + g^T(-\alpha g) + \tfrac{L}{2}\alpha^2\|g\|_2^2 = f(x) - \alpha(1 - \tfrac{L\alpha}{2})\|g\|_2^2$.
>
> (b) $q(\alpha) = \alpha - \tfrac{L}{2}\alpha^2$ has roots $0$ and $2/L$ and negative leading coefficient, so it is positive exactly between them. Its derivative $1 - L\alpha$ vanishes at $\alpha = 1/L$, the maximum, with $q(1/L) = 1/(2L)$.
>
> (c) $f'(x) = Lx$, so $x^+ = x - \tfrac{2}{L}Lx = -x$ and $f(x^+) = \tfrac{L}{2}x^2 = f(x)$. Every iterate bounces between $x$ and $-x$; the bound with $\alpha = 2/L$ guarantees zero decrease and this function achieves exactly that. For $\alpha > 2/L$, $|x^+| = |1 - \alpha L||x| > |x|$ and $f$ increases.

> **Solution 5.5**
>
> (a) Corollary 5.4 gives $\|\nabla f(x)\|_2^2 \le 2L(f(x) - f_{\inf}) \le 2L\varepsilon^2/(2L) = \varepsilon^2$.
>
> (b) $\nabla f(x) = Lx$, $f_{\inf} = 0$: $\|\nabla f(x)\|_2^2 = L^2\|x\|_2^2$ and $2L(f(x) - 0) = 2L\cdot\tfrac{L}{2}\|x\|_2^2 = L^2\|x\|_2^2$. Equal.
>
> (c) The double well has $f'(0) = 0$ but $f(0) - f_{\inf} = \tfrac14 - 0 = \tfrac14$. More dramatically, the running example at $x = 0$ has zero gradient and gap $1 + 0.02023 = 1.02023$. A small gradient certifies near-optimality only for convex functions (and not even always then); in the nonconvex case it certifies approximate stationarity and nothing more.

> **Solution 5.6**
>
> By Exercise 4(a), $f(x^{(i+1)}) \le f(x^{(i)}) - q\|\nabla f(x^{(i)})\|_2^2$ with $q = \alpha(1 - L\alpha/2) > 0$. Summing for $i = 1, \ldots, k$, the intermediate values telescope: $f(x^{(k+1)}) \le f(x^{(1)}) - q\sum_{i \le k}\|\nabla f(x^{(i)})\|_2^2$. Using $f(x^{(k+1)}) \ge f_{\inf}$ and bounding each squared norm below by the minimum,
>
> $q\,k\min_{i \le k}\|\nabla f(x^{(i)})\|_2^2 \le q\sum_{i \le k}\|\nabla f(x^{(i)})\|_2^2 \le f(x^{(1)}) - f_{\inf}$.
>
> Divide by $qk$. At $\alpha = 1/L$, $q = 1/(2L)$ and the bound is $2L(f(x^{(1)}) - f_{\inf})/k$, which is Theorem 5.6.

> **Solution 5.7**
>
> Theorem 5.6: $\min_{i \le k}r'(x^{(i)})^2 \le 8.90566/k$. For $|r'| \le 0.1$ we need $8.90566/k \le 0.01$, i.e. $k \ge 890.57$, so $k = 891$. For $|r'| \le 0.01$: $k \ge 8.90566/10^{-4} = 89{,}056.6$, so $k = 89{,}057$.
>
> With $\alpha = 0.1$: $q = 0.1(1 - 0.25) = 0.075$ and the bound is $0.89057/(0.075k) = 11.8742/k$. For tolerance $0.1$: $k \ge 11.8742/0.01 = 1187.4$, so $k = 1188$. The smaller step needs about $33\%$ more guaranteed iterations, as the ratio $q(1/L)/q(0.1) = 0.1/0.075 = 4/3$ predicts. (The actual run of Worked example 5.5 needs only 6 iterations to reach $r'^2 \le 10^{-2}$.)

> **Solution 5.8**
>
> (a) The function $t^{-1/2}$ is decreasing, so on $[i, i + 1]$ it is at most $i^{-1/2}$, and $1/\sqrt{i} \ge \int_i^{i + 1}t^{-1/2}\,dt$. Summing for $i = 1, \ldots, k$: $\sum_{i \le k}1/\sqrt{i} \ge \int_1^{k + 1}t^{-1/2}\,dt = 2\sqrt{k + 1} - 2$. Theorem 5.6 with $\sum\alpha_i = \tfrac{1}{L}\sum 1/\sqrt{i}$ gives
>
> $g_{\mathrm{best}}^{(k)} \le \dfrac{2L(f(x^{(1)}) - f_{\inf})}{\sum_{i \le k}1/\sqrt{i}} \le \dfrac{L(f(x^{(1)}) - f_{\inf})}{\sqrt{k + 1} - 1}$, of order $1/\sqrt{k}$.
>
> (b) $\sum_{i=1}^{100}1/\sqrt{i} \approx 18.5896$ (the integral bound gives $2(\sqrt{101} - 1) \approx 18.0998$). The bound is $2 \times 5 \times 0.89057/18.5896 \approx 0.47907$. The constant step $1/L$ gives $8.90566/100 = 0.08906$, more than five times smaller. Shrinking the step only hurts the guarantee in the smooth setting.

> **Solution 5.9**
>
> (a) $f'(2) = 2(4 - 1) = 6$. With $\alpha = 0.5$: $x^+ = 2 - 3 = -1$. With $\alpha = 0.3$: $x^+ = 2 - 1.8 = 0.2$. With $\alpha = 1/11$: $x^+ = 2 - 6/11 = 16/11 \approx 1.45455$.
>
> (b) With $\alpha = 0.5$ the iterate jumped over the hump at $0$ and landed exactly on the other minimum $-1$, where it stays. The slides' picture assumes steps small enough to respect the curvature along the path; near $x = 2$ the curvature is $f''(2) = 11$, and $0.5 > 2/11$, so this step is far outside the safe range of Worked example 5.6. Basins of attraction of gradient descent depend on the step size, not only on the function.
>
> (c) $x^+ = 2(1 + \alpha - 4\alpha) = 2(1 - 3\alpha)$, which is positive iff $\alpha < \tfrac13$. (The value $\alpha = 0.3$ in (a) is just inside: $x^+ = 0.2$.)

> **Solution 5.10**
>
> (a) $f''(1) = 2$, factor $1 - 2\alpha$. Local attraction needs $|1 - 2\alpha| < 1$, i.e. $0 < \alpha < 1$. At $\alpha = \tfrac12$ the factor is $0$ and convergence is faster than geometric.
>
> (b) $f''(0) = -1$, factor $1 + \alpha > 1$ for every $\alpha > 0$: any nonzero error grows (while it is small enough for the linearization to hold).
>
> (c) With $\alpha = 1.1$ the factor is $1 - 2.2 = -1.2$, predicting $e^{(2)} \approx -1.2 \times 0.01 = -0.012$. The exact error is $-0.01233$; the difference comes from the cubic term. Exactly: $x^+ - 1 = (x - 1) - 1.1x(x^2 - 1)$, and with $x = 1.01$, $x(x^2 - 1) = 1.01 \times 0.0201 = 0.020301$, so $x^+ - 1 = 0.01 - 0.0223311 = -0.0123311$.

> **Solution 5.11**
>
> (a) $f(0.2, 0.1) = 0.008 - 3(0.2)(0.01) = 0.002$. $\nabla f = (3(0.04 - 0.01), -6(0.02)) = (0.09, -0.12)$, of norm $\sqrt{0.0081 + 0.0144} = 0.15$, and $3\rho^2 = 3(0.04 + 0.01) = 0.15$. With $\theta = \arctan(0.5) \approx 26.565°$, $3\theta \approx 79.695°$ and $\cos 3\theta \approx 0.17889$; $\rho^3 = 0.05^{3/2} \approx 0.0111803$, and $\rho^3\cos 3\theta \approx 0.002$.
>
> (b) $(0.2, 0.1) - 0.5(0.09, -0.12) = (0.155, 0.16)$. Then $f = 0.155^3 - 3(0.155)(0.16)^2 = 0.003723875 - 0.011904 = -0.008180125$.
>
> (c) The angle moved from $26.6°$ to $\arctan(0.16/0.155) \approx 45.9°$, toward the valley at $60°$ where $\cos 3\theta = -1$.

> **Solution 5.12**
>
> (a) For $n = 2$, a stationary point with $j$ zero coordinates has value $j/4$ (each zero coordinate contributes $\tfrac14(0 - 1)^2$). Minima, value $0$: $(1, 1), (1, -1), (-1, 1), (-1, -1)$. Saddles (index 1), value $\tfrac14$: $(0, 1), (0, -1), (1, 0), (-1, 0)$. Maximum (index 2), value $\tfrac12$: $(0, 0)$.
>
> (b) For $n = 3$: $3^3 = 27$ points. Index $0$ (minima): $\binom30 2^3 = 8$. Index $1$: $\binom31 2^2 = 12$. Index $2$: $\binom32 2 = 6$. Index $3$ (the maximum): $1$. Saddles: $12 + 6 = 18$, and $8 + 18 + 1 = 27$.
>
> (c) $\nabla^2 f = \operatorname{diag}(3x_i^2 - 1) = \operatorname{diag}(2, -1, 2)$: eigenvalues $2, -1, 2$, a strict saddle of index $1$.

> **Solution 5.13**
>
> (a) For $x < 0$: $-2x - (1 - x) = -x - 1$. For $0 \le x \le 1$: $2x - (1 - x) = 3x - 1$. For $x > 1$: $2x - (x - 1) = x + 1$. Slopes $-1$, $3$, $1$.
>
> (b) At $0$ the nearby slopes are $-1$ and $3$, so $\partial_C f(0) = [-1, 3]$. At $1$ they are $3$ and $1$, so $\partial_C f(1) = [1, 3]$.
>
> (c) At $0$, $f(0) = -1$ and $g \in \partial f(0)$ needs $f(y) \ge -1 + gy$ for all $y$. For $y < 0$: $-y \ge gy$, i.e. $g \ge -1$. For $0 < y \le 1$: $3y \ge gy$, i.e. $g \le 3$. For $y > 1$: $y + 2 \ge gy$, i.e. $(g - 1)y \le 2$ for all $y > 1$, which holds for all large $y$ only if $g \le 1$ (and if $g \le 1$ the left side is at most $0$). So $\partial f(0) = [-1, 1]$, strictly smaller than $\partial_C f(0)$: the global inequality sees the gentler slope far to the right. At $1$, $f(1) = 2$; for $y$ slightly below $1$ we need $3(y - 1) \ge g(y - 1)$, i.e. $g \ge 3$, and for $y > 1$ we need $y - 1 \ge g(y - 1)$, i.e. $g \le 1$. So $\partial f(1) = \emptyset$ (a concave kink).
>
> (d) Away from $0$ and $1$ the slope is nonzero, and $0 \notin [1, 3]$, so $0$ is the only Clarke stationary point ($0 \in [-1, 3]$). $f \ge -1$ everywhere ($-x - 1 > -1$ for $x < 0$, $3x - 1 \ge -1$ on $[0, 1]$, $x + 1 > 2$ for $x > 1$), so the global minimum is $-1$ at $x = 0$, consistent with Theorem 5.9(d).

> **Solution 5.14**
>
> (a) For $x \ne 0$, $f'(x) = 2x\sin(1/x) - \cos(1/x)$ by the product and chain rules. At $0$, $(f(h) - f(0))/h = h\sin(1/h)$, which tends to $0$ because $|h\sin(1/h)| \le |h|$. So $f'(0) = 0$. Near $0$, $|f'(x)| \le 2|x| + 1$, so on $[-1, 1]$ the derivative is bounded by $3$ and, by the mean value theorem, $f$ is $3$-Lipschitz there; elsewhere $f$ is smooth. Hence $f$ is locally Lipschitz and $D = \mathbf{R}$.
>
> (b) Take $x_k = 1/(\theta + 2\pi k)$ for a fixed $\theta \in [0, 2\pi)$. Then $x_k \to 0$, $2x_k\sin(1/x_k) \to 0$, and $\cos(1/x_k) = \cos\theta$, so $f'(x_k) \to -\cos\theta$. As $\theta$ varies, $-\cos\theta$ takes every value in $[-1, 1]$. Conversely every limit is in $[-1, 1]$ because $|f'(x_k)| \le 2|x_k| + 1 \to 1$. So the limit set is $[-1, 1]$, already convex: $\partial_C f(0) = [-1, 1] \ne \{f'(0)\} = \{0\}$.
>
> (c) $f$ is differentiable but not *continuously* differentiable at $0$: $f'$ oscillates. Theorem 5.9(a) used continuity of $\nabla f$, and the Clarke subdifferential only sees limits of nearby gradients.

> **Solution 5.15**
>
> Since $h$ is differentiable everywhere, $f + h$ is differentiable exactly where $f$ is, so both use the same set $D$, with $\nabla(f + h) = \nabla f + \nabla h$ there. If $x_k \to x$ in $D$, then $\nabla h(x_k) \to \nabla h(x)$ by continuity, so $\nabla(f + h)(x_k)$ converges if and only if $\nabla f(x_k)$ does, and the limits differ by $\nabla h(x)$. The limit sets satisfy $S_{f + h} = S_f + \nabla h(x)$. Translating a set by a fixed vector commutes with taking convex hulls ($\sum\theta_j(v_j + c) = \sum\theta_jv_j + c$ when $\sum\theta_j = 1$), so $\partial_C(f + h)(x) = \partial_C f(x) + \nabla h(x)$.
>
> For $|x| + (-|x|)$, neither summand is differentiable at $0$, and the kinks cancel: the sum is differentiable everywhere, so it has no "bad points" at all. The rule above needs one summand continuously differentiable, which is exactly what fails.

> **Solution 5.16**
>
> Write $q(x) = x_2 - x_1^2$, so $\nabla q = (-2x_1, 1)$, never zero.
>
> (a) Off the parabola, $q \ne 0$ and $f = 4\operatorname{sign}(q)\,q + (1 - x_1)^2$ is smooth near the point, with $\nabla f = 4\operatorname{sign}(q)(-2x_1, 1) + (-2(1 - x_1), 0)$. Its second component is $\pm4 \ne 0$, so $\nabla f \ne 0$, and by Theorem 5.9(a) $\partial_C f = \{\nabla f\}$ does not contain $0$.
>
> (b) Apply Exercise 15 with $h = (1 - x_1)^2$, $\nabla h = (-2(1 - x_1), 0)$. For $4|q|$ at a point with $q = 0$: approaching from $q > 0$ the gradient tends to $4\nabla q$, from $q < 0$ to $-4\nabla q$ (and $\nabla q$ is continuous), so $\partial_C(4|q|) = \{4t\nabla q : -1 \le t \le 1\}$. At $(s, s^2)$:
>
> $\partial_C f(s, s^2) = \{(-8ts - 2(1 - s),\ 4t) : -1 \le t \le 1\}$.
>
> At $(0, 0)$ this is $\{(-2, 4t) : -1 \le t \le 1\}$, a vertical segment at first coordinate $-2$; it misses $0$.
>
> (c) $0$ is in the set of (b) iff $4t = 0$ and $-2(1 - s) = 0$, i.e. $t = 0$ and $s = 1$. So $(1, 1)$ is the unique Clarke stationary point. Moreover $f \ge 0$ and $f(1, 1) = 0$, so the infimum is attained, and Theorem 5.9(d) says $(1, 1)$ is the unique global minimizer. (Directly: $f = 0$ forces $x_1 = 1$ and $x_2 = x_1^2 = 1$.)

> **Solution 5.17**
>
> (a) From $u > 0$ the gradient tends to $(-10a, 0)$, from $u < 0$ it is $0$. At $a = -1$: $\partial_C f(0, -1) = \{(10s, 0) : 0 \le s \le 1\}$; at $a = 2$: $\partial_C f(0, 2) = \{(-20s, 0) : 0 \le s \le 1\}$. Both contain $0$. At $(0, -1)$, $f = 5(1 + ua)^2$ with $u > 0$ small and $a$ near $-1$ makes $ua < 0$, so $f > 5$, while $f = 5$ for $u \le 0$: a non-strict local minimum, spurious since the global minimum is $0$. At $(0, 2)$, $u > 0$ small gives $0 < ua < 2$ and $f = 5(1 - ua)^2 < 5$: a non-strict local maximum.
>
> (b) At $(0.1, 0.5)$, $ua = 0.05$, $f = 5(0.95)^2 = 4.5125$ and $\nabla f = (-10(0.5)(0.95), -10(0.1)(0.95)) = (-4.75, -0.95)$. The step gives $(0.1 + 0.2375, 0.5 + 0.0475) = (0.3375, 0.5475)$, with $ua = 0.18478125$ and $f = 5(0.81521875)^2 \approx 3.32291$.
>
> (c) At $(-0.5, 1)$ the neuron is dead: $f = 5$ on the whole half-plane $u < 0$ and the gradient is exactly $0$. Gradient descent never moves, and no step size helps. In a real network a neuron whose input is negative on every training example receives zero gradient and stops learning: the "dying ReLU" problem. Remedies used in practice include careful initialization and activations with a small slope for negative inputs.
>
> (d) $\sigma(x) - \sigma(-x) = x$ for every $x$ (for $x \ge 0$ it is $x - 0$, for $x < 0$ it is $0 - (-x)$), so $\partial_C = \{1\}$ by Theorem 5.9(a). The chain rule with $\sigma'(0) = 0$ gives $\sigma'(0)\cdot 1 - \sigma'(0)\cdot(-1) = 0 + 0 = 0 \notin \{1\}$.

## 5.12 Summary

Without convexity, gradient descent cannot be expected to find a global minimum, but smoothness still buys a great deal. An $L$-smooth function, one whose gradient changes by at most $L$ per unit distance (equivalently, for twice differentiable $f$, whose Hessian eigenvalues lie in $[-L, L]$), lies below the quadratic upper model $f(x) + \nabla f(x)^T(y - x) + \tfrac{L}{2}\|y - x\|_2^2$ at every point. Minimizing that model is exactly a gradient step of size $1/L$, and the descent lemma guarantees a decrease of at least $\tfrac{\alpha}{2}\|\nabla f\|_2^2$ for every step $\alpha \le 1/L$. Summing these decreases against a lower bound $f_{\inf}$ shows that the gradients are square-summable and that the best squared gradient after $k$ steps is at most $2L(f(x^{(1)}) - f_{\inf})/k$.

That guarantee is about stationarity only. Local maxima and saddles are stationary, gradient descent stays at them if started there, and degenerate saddles can even attract curves of starting points. The double well, the monkey saddle and the separable many-saddles function show basins of attraction, unstable and degenerate saddles, and the exponential number of stationary points a smooth function can have.

For functions that are neither convex nor differentiable, such as ReLU networks, the Clarke subdifferential collects limits of nearby gradients and takes their convex hull. It reduces to the gradient for $C^1$ functions and to the subdifferential for convex ones, and $0 \in \partial_C f(x)$ is necessary for any local extremum. It is a weak condition, satisfied for instance by the all-zero weights of every two-layer ReLU network.

- $L$-smooth: $\|\nabla f(x) - \nabla f(y)\|_2 \le L\|x - y\|_2$; for $C^2$ functions, $\|\nabla^2 f(x)\|_2 \le L$.
- Quadratic bounds: $|f(y) - f(x) - \nabla f(x)^T(y - x)| \le \tfrac{L}{2}\|y - x\|_2^2$, no convexity needed.
- Step $1/L$ minimizes the upper model; guaranteed decrease $\alpha(1 - L\alpha/2)\|\nabla f\|_2^2$, positive for $\alpha < 2/L$.
- Descent lemma: $f(x^{(k+1)}) \le f(x^{(k)}) - \tfrac{\alpha_k}{2}\|\nabla f(x^{(k)})\|_2^2$ for $\alpha_k \le 1/L$; also $\|\nabla f(x)\|_2^2 \le 2L(f(x) - f_{\inf})$.
- Stationarity: $\sum_i\alpha_i\|\nabla f(x^{(i)})\|_2^2 \le 2(f(x^{(1)}) - f_{\inf})$ and $\min_{i \le k}\|\nabla f(x^{(i)})\|_2^2 \le 2L(f(x^{(1)}) - f_{\inf})/k$; iteration count $2L(f(x^{(1)}) - f_{\inf})/\varepsilon^2$.
- Not guaranteed: global optimality, avoidance of saddles, rates to a specific local minimum.
- Linearized dynamics: error components multiply by $1 - \alpha\lambda$ for Hessian eigenvalues $\lambda$; negative curvature repels, positive curvature attracts if $\alpha < 2/\lambda$.
- Clarke subdifferential: $\partial_C f(x) = \operatorname{Co}\{\lim\nabla f(x_k) : x_k \to x, x_k \in D\}$ for locally Lipschitz $f$; equals $\{\nabla f(x)\}$ for $C^1$, $\partial f(x)$ for convex; local extrema are Clarke stationary.
- Two-layer ReLU networks: the origin is always Clarke stationary; dead neurons create flat regions of stationary points.

## Sources

- Stanford EE364b, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/). The course lecture list includes "Non-convex subgradient methods" and "Smooth non-convex gradient descent", the two lectures this chapter corresponds to; the slides of the first were not among the retained materials, and Sections 5.9–5.10 are built on the exercise set instead.
- M. Pilanci, *Gradient descent on nonconvex smooth functions*, EE364b lecture slides (17 pages): goal and the stationarity target (page 2), smoothness and the Hessian bound (3), the quadratic upper model (4), why the step size $1/L$ appears (5), descent lemma (6), other implications of smoothness (7), global stationarity guarantee (8), best-so-far bound (9), what this does not say (10), the double well and its dynamics (11–12), the monkey saddle and its dynamics (13–14), many saddles (15), what have we shown and takeaways (16–17). Used throughout Sections 5.1–5.8; the proofs of Theorems 5.1 and 5.2, the second-order classification and the linearized dynamics of Section 5.7 are standard calculus written out for this book.
- S. Boyd, J. Duchi and M. Pilanci, *Exercises for EE364b* (May 16, 2022), Problem 2.1, "Non-convex non-differentiable functions, Clarke subdifferentials and Neural Networks", parts (a)–(f): the setting, definition and Rademacher's theorem of Section 5.9, Theorem 5.9 (parts (a)–(d)), Proposition 5.10 (part (f)), and Exercise 16 (adapted from part (e), with the constant 10 replaced by 4). The proofs, including Lemmas 5.7 and 5.8, are original to this book and follow the separating-hyperplane hints of the problem.
- EE364b lecture slides on diffusion models (page 13): the remark that ordinary derivatives of densities built from 0/1 indicators do not exist at region boundaries while Clarke subdifferentials do, cited in Section 5.9.
- All worked examples (the running example $r(x) = \tfrac12x^2 + \cos(2x)$, the numerical runs, the one-neuron network) and all exercises other than Exercise 16 are original to this book, and every number in them is recomputed by the chapter's verification script.
- Supplementary (beyond the course): F. H. Clarke, *Optimization and Nonsmooth Analysis*, Wiley, 1983 (the generalized gradient, its calculus and its independence of the excluded null set). Y. Nesterov, *Lectures on Convex Optimization*, Springer, 2018, Section 1.2 (smoothness and gradient descent for nonconvex functions). Y. Carmon, J. Duchi, O. Hinder and A. Sidford, "Lower bounds for finding stationary points I", *Mathematical Programming* 184 (2020). J. D. Lee, M. Simchowitz, M. I. Jordan and B. Recht, "Gradient descent only converges to minimizers", COLT 2016. S. S. Du, C. Jin, J. D. Lee, M. I. Jordan, A. Singh and B. Póczos, "Gradient descent can take exponential time to escape saddle points", NeurIPS 2017. D. Davis, D. Drusvyatskiy, S. Kakade and J. D. Lee, "Stochastic subgradient method converges on tame functions", *Foundations of Computational Mathematics* 20 (2020). S. Kakade and J. D. Lee, "Provably correct automatic subdifferentiation for qualified programs", NeurIPS 2018.
