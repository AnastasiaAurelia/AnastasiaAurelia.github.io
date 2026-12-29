## 3.1 When the Euclidean ruler is the wrong ruler

Suppose you must choose how to split one unit of money, attention or probability among $n$ options, and $n$ is large: a portfolio over 3000 assets, a mixture over 3000 candidate models, a probability distribution over 3000 outcomes. The decision variable lives on the **probability simplex**

$$
\Delta_n = \{x \in \mathbf{R}^n \mid x_i \ge 0 \text{ for all } i,\ \mathbf{1}^T x = 1\},
$$

and the objective is convex but has corners. Chapter 2 gave us a method for exactly this situation, the projected subgradient method, and a guarantee for it. The guarantee is honest, but on the simplex in high dimension it is very pessimistic, and so is the method. The EE364b lecture "Mirror descent and variable metric methods" (Boyd, Duchi and Pilanci) opens with that observation, and the cure, due to Nemirovski and Yudin (1983), is the subject of this chapter: keep the subgradient step, but measure distance with a ruler adapted to the feasible set.

### The rate we already have

Recall the setting of Theorem 2.3. We minimize a convex $f$ over a closed convex set $C$. At each iterate we pick a subgradient $g^{(k)} \in \partial f(x^{(k)})$ and update

$$
x^{(k+1)} = \Pi_C\big(x^{(k)} - \alpha_k g^{(k)}\big),
$$

where $\Pi_C$ is Euclidean projection onto $C$. If $\|g\|_2 \le G$ for every subgradient that occurs and $\|x^{(1)} - x^\star\|_2 \le R$, then

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{R^2 + G^2\sum_{i=1}^k \alpha_i^2}{2\sum_{i=1}^k \alpha_i},
$$

and with the fixed-horizon choice $\alpha_i = R/(G\sqrt{k})$ the right-hand side becomes $RG/\sqrt{k}$. The slides stress the moral in one line: this analysis, and the rate it produces, depend on the Euclidean ($\ell_2$) norm. Both $R$ and $G$ are $\ell_2$ quantities.

### Where the dimension hides

On the simplex the two constants behave very differently as $n$ grows.

The radius is harmless. Start at the centre $x^{(1)} = \mathbf{1}/n$. For any $x \in \Delta_n$,

$$
\|x - \mathbf{1}/n\|_2^2 = \sum_i x_i^2 - \frac{2}{n}\sum_i x_i + \frac{1}{n} = \sum_i x_i^2 - \frac1n \le 1 - \frac1n ,
$$

because $\sum_i x_i^2 \le (\max_i x_i)\sum_i x_i \le 1$. Equality holds at a vertex. So $R \le \sqrt{1 - 1/n} < 1$ whatever $n$ is.

The subgradient bound is the problem. In applications on the simplex, the natural bound on a subgradient is coordinate-wise: each entry of $g$ is at most some $G_\infty$ in absolute value, that is, $\|g\|_\infty \le G_\infty$. A vector with $n$ entries of size $G_\infty$ has $\|g\|_2 = \sqrt{n}\,G_\infty$, and dense subgradients of exactly this kind are typical (we will meet one in the robust regression example of Section 3.8, where every entry of $g$ is a sum of random signs). Then the best we can say is $G = \sqrt{n}\,G_\infty$ and

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{RG}{\sqrt{k}} = G_\infty\sqrt{\frac{n - 1}{k}} .
$$

For $n = 3000$ the factor $\sqrt{n - 1}$ is about 54.8. To guarantee accuracy $0.01\,G_\infty$ we would need about 30 million iterations. Mirror descent will replace $\sqrt{n - 1}$ by $\sqrt{2\log n} \approx 4.0$ (Section 3.7), with every iteration costing the same.

### The projected step as a regularized linear model

To see what to change, rewrite the projected step as a small optimization problem. The slides write it as

$$
x^{(k+1)} = \operatorname*{argmin}_{x \in C}\Big\{ g^{(k)T}x + \frac{1}{2\alpha_k}\|x - x^{(k)}\|_2^2 \Big\}.
$$

Why is this the same step? Complete the square. Writing $g = g^{(k)}$, $\alpha = \alpha_k$,

$$
\frac{1}{2\alpha}\big\|x - (x^{(k)} - \alpha g)\big\|_2^2 = \frac{1}{2\alpha}\|x - x^{(k)}\|_2^2 + g^T(x - x^{(k)}) + \frac{\alpha}{2}\|g\|_2^2 .
$$

The right side differs from the objective above only by the constant $-g^Tx^{(k)} + \tfrac{\alpha}{2}\|g\|_2^2$, which does not depend on $x$. So both problems have the same minimizer over $C$, and the minimizer of a squared distance to the point $x^{(k)} - \alpha g$ over $C$ is by definition $\Pi_C(x^{(k)} - \alpha g)$.

Read the formula as a compromise between two wishes. The linear term $g^{(k)T}x$ is the first-order model of $f$ around $x^{(k)}$ (up to a constant); minimizing it alone would send us to the far edge of $C$. The quadratic term says "do not trust that model far from $x^{(k)}$", and $\alpha_k$ sets how much we trust it. The slide's instruction is then a single line: *replace* $\|\cdot\|_2^2$ *with an alternate distance-like function*. Everything in this chapter is a choice of that function. Mirror descent replaces it with a Bregman divergence; variable metric methods replace it with a quadratic form $\|x - x^{(k)}\|_{H_k}^2$ whose matrix changes as the algorithm runs; AdaGrad chooses that matrix from the observed subgradients.

## 3.2 Bregman divergences

### Measuring distance with a convex function

Let $h$ be a convex function that is differentiable on an open convex set containing the region we work in. The **Bregman divergence** associated with $h$ is

$$
D_h(x, y) = h(x) - \big[h(y) + \nabla h(y)^T(x - y)\big].
$$

The bracket is the tangent plane of $h$ at $y$, evaluated at $x$. So $D_h(x, y)$ is the vertical gap at $x$ between the graph of $h$ and its tangent at $y$. The slides describe it as the distance between $x$ and $y$ as measured by the function $h$. Here $x$ is the point being measured and $y$ is the reference point at which the tangent is taken; the order matters.

*A note on domains.* Some functions we need are finite on a closed set but differentiable only on its open part: negative entropy is finite on the closed orthant (with $0\log 0 = 0$), yet its gradient $\log x + \mathbf{1}$ does not exist where some $x_i = 0$. So we ask only for what the formulas use. $D_h(x, y)$ is defined whenever $h(x)$ is finite and $h$ is differentiable at the reference point $y$. Every identity and inequality below uses gradients only at reference points ($y$, $z$, $p$, $x^{(k)}$), never at the point $x$ being measured, so such $x$ may sit on the boundary of the domain. This matters because the simplex $\Delta_n$ itself contains boundary points.

An analogy helps at first. Think of $h$ as a bowl and of the tangent plane at $y$ as a sheet of glass touching the bowl at $y$. How far the bowl rises above the glass at $x$ tells you how far $x$ is from $y$, *as experienced by someone standing at* $y$. A steep-walled region of the bowl makes small displacements look large. The analogy breaks in two places: the gap measured from $y$ is not the gap measured from $x$ (the glass touches at a different point), and there is no triangle inequality. A Bregman divergence is distance-*like*, not a distance.

<!-- visual:f3-1 -->

The figure shows the definition for the one-variable function $h(t) = t\log t$ on $t > 0$. In the left panel the tangent is taken at $y = 0.5$ and the gap at $x = 1.5$ is $D_h(1.5, 0.5)$; in the right panel the roles are swapped. The two gaps are visibly different, which is the asymmetry made concrete. We compute both numbers in a moment.

### Three examples

**Squared Euclidean norm.** Take $h(x) = \tfrac12\|x\|_2^2$, so $\nabla h(y) = y$. Then

$$
D_h(x, y) = \tfrac12\|x\|_2^2 - \tfrac12\|y\|_2^2 - y^T(x - y) = \tfrac12\|x\|_2^2 - y^Tx + \tfrac12\|y\|_2^2 = \tfrac12\|x - y\|_2^2 .
$$

So the Euclidean case is the familiar half squared distance, symmetric in $x$ and $y$. (The slides' first example is $h(x) = \|x\|_2^2$ without the factor $\tfrac12$, which gives $D_h(x, y) = \|x - y\|_2^2$; the factor only rescales the divergence. We keep $\tfrac12$ throughout so that mirror descent with this $h$ is *exactly* projected subgradient with the same $\alpha_k$.)

**Weighted quadratic.** Take $h(x) = \tfrac12 x^THx$ with $H$ symmetric positive definite, so $\nabla h(y) = Hy$. The same algebra gives

$$
D_h(x, y) = \tfrac12 (x - y)^TH(x - y) = \tfrac12\|x - y\|_H^2, \qquad \|z\|_H = \sqrt{z^THz}.
$$

This is the divergence behind the variable metric methods of Section 3.9.

**Negative entropy.** Take $h(x) = \sum_{i=1}^n x_i\log x_i$ on the positive orthant $x > 0$. Its partial derivatives are $\partial h/\partial x_i = \log x_i + 1$. Substituting,

$$
\begin{aligned}
D_h(x, y) &= \sum_i x_i\log x_i - \sum_i y_i\log y_i - \sum_i(\log y_i + 1)(x_i - y_i)\\
&= \sum_i x_i\log x_i - \sum_i x_i\log y_i - \sum_i (x_i - y_i)\\
&= \sum_{i=1}^n x_i\log\frac{x_i}{y_i} - \sum_{i=1}^n (x_i - y_i).
\end{aligned}
$$

In the second line the terms $-y_i\log y_i$ and $+y_i\log y_i$ cancelled. This is the **generalized Kullback–Leibler divergence**. When $x$ and $y$ both lie on the simplex the last sum is $1 - 1 = 0$, and $D_h(x, y) = \sum_i x_i\log(x_i/y_i)$ is the ordinary Kullback–Leibler (KL) divergence between probability vectors. We use the convention $0\log 0 = 0$, which makes $h$ continuous on the closed orthant.

For the one-variable function of the figure, $D_h(x, y) = x\log(x/y) - (x - y)$, so $D_h(1.5, 0.5) = 1.5\log 3 - 1 \approx 0.6479$ while $D_h(0.5, 1.5) = 0.5\log(1/3) + 1 \approx 0.4507$.

> **Worked example 3.1: KL divergence between two distributions**
>
> Let $p = (0.6, 0.3, 0.1)$ and $q = (0.2, 0.4, 0.4)$, both on $\Delta_3$, and let $h$ be negative entropy.
>
> From $q$ to $p$: $D_h(p, q) = 0.6\log 3 + 0.3\log 0.75 + 0.1\log 0.25 = 0.65917 - 0.08630 - 0.13863 = 0.43423$.
>
> From $p$ to $q$: $D_h(q, p) = 0.2\log(1/3) + 0.4\log(4/3) + 0.4\log 4 = -0.21972 + 0.11507 + 0.55452 = 0.44987$.
>
> The two directions differ, as promised. Compare with norms of $p - q = (0.4, -0.1, -0.3)$: $\tfrac12\|p - q\|_1^2 = \tfrac12(0.8)^2 = 0.32$ and $\tfrac12\|p - q\|_2^2 = \tfrac12(0.16 + 0.01 + 0.09) = 0.13$. Both KL values exceed $0.32$, which is Pinsker's inequality (Theorem 3.2 below) at work.

### Basic properties

> **Theorem 3.1 (elementary properties of Bregman divergences)**
>
> Let $h$ be convex and differentiable on an open convex set $U$, and $x, y \in U$. (a) $D_h(x, y) \ge 0$, and $D_h(y, y) = 0$. (b) $D_h(\cdot, y)$ is convex. (c) $D_{h_1 + h_2} = D_{h_1} + D_{h_2}$ and $D_{ch} = cD_h$ for $c \ge 0$. (d) Adding an affine function to $h$ does not change $D_h$. (e) If $h$ is strictly convex, $D_h(x, y) = 0$ only when $x = y$.

**Proof.** (a) The first-order condition for convexity of a differentiable function says $h(x) \ge h(y) + \nabla h(y)^T(x - y)$, which is $D_h(x, y) \ge 0$; at $x = y$ the gap is clearly zero. (b) As a function of $x$, $D_h(x, y)$ is $h(x)$ minus an affine function of $x$, and a convex function minus an affine function is convex. (c) The definition is linear in $h$. (d) If $a(x) = c^Tx + d$, then $D_a(x, y) = c^Tx + d - c^Ty - d - c^T(x - y) = 0$, so by (c) $D_{h + a} = D_h$. (e) For strictly convex $h$ the first-order inequality is strict whenever $x \ne y$. ∎

Property (d) explains why it never matters whether we write negative entropy as $\sum x_i\log x_i$ or $\sum(x_i\log x_i - x_i)$: they differ by an affine function. Note what is *not* on the list: symmetry and the triangle inequality, which both fail in general.

### Strong convexity with respect to a norm

To turn a divergence into a useful ruler we need it to dominate a norm. The slides use the following definition. A convex function $h$ is **$\lambda$-strongly convex with respect to the norm** $\|\cdot\|$ (over a convex set) if for all $x$ in the set and all $y$ in the set at which $h$ is differentiable

$$
h(x) \ge h(y) + \nabla h(y)^T(x - y) + \frac{\lambda}{2}\|x - y\|^2 .
$$

The norm can be any norm, not only $\ell_2$. Rearranged, this says precisely

$$
D_h(x, y) \ge \frac{\lambda}{2}\|x - y\|^2 \ge 0 ,
$$

the property the slides list for Bregman divergences of strongly convex functions. A function $h$ used this way is called a **distance-generating function**. The norm that matters is the one in which $h$ is strongly convex; its **dual norm** $\|z\|_\ast = \sup\{z^Tx \mid \|x\| \le 1\}$ (Chapter 1) will measure the subgradients. For $\ell_2$ the dual norm is $\ell_2$; for $\ell_1$ it is $\ell_\infty$; for the trace norm on symmetric matrices it is the spectral norm (largest absolute eigenvalue).

For $h = \tfrac12\|x\|_2^2$ we have $D_h = \tfrac12\|x - y\|_2^2$ exactly, so $h$ is 1-strongly convex with respect to $\ell_2$. For $h = \tfrac12 x^THx$, $D_h = \tfrac12\|x - y\|_H^2 \ge \tfrac12\lambda_{\min}(H)\|x - y\|_2^2$, so $h$ is $\lambda_{\min}(H)$-strongly convex in $\ell_2$, and 1-strongly convex in the norm $\|\cdot\|_H$.

### Negative entropy is strongly convex in the ℓ1 norm

The fact that makes mirror descent shine on the simplex is that negative entropy is strongly convex with respect to the $\ell_1$ norm, whose dual is the small $\ell_\infty$ norm. On the simplex this is a classical inequality.

> **Theorem 3.2 (Pinsker's inequality)**
>
> Let $h(x) = \sum_i x_i\log x_i$. For $x \in \Delta_n$ and $y$ in the relative interior of $\Delta_n$ (all $y_i > 0$), $D_h(x, y) = \sum_i x_i\log(x_i/y_i) \ge \tfrac12\|x - y\|_1^2$. In other words, negative entropy is 1-strongly convex with respect to $\|\cdot\|_1$ on the simplex.

The slides state this fact (citing Pinsker); here is a complete proof using only calculus and the Cauchy–Schwarz inequality.

**Proof.** Put $d = x - y$ and $z(t) = y + td$ for $t \in [0, 1]$. Every $z(t)$ with $t < 1$ has strictly positive entries, because $z(t) = (1 - t)y + tx$ with $y > 0$ and $x \ge 0$; and $\mathbf{1}^Tz(t) = 1$. Taylor's theorem with integral remainder, applied to the smooth function $\phi(t) = h(z(t))$ on $[0, s]$ for any $s < 1$, gives

$$
D_h(y + sd,\, y) = \phi(s) - \phi(0) - s\phi'(0) = \int_0^s (s - t)\,\phi''(t)\,dt, \qquad \phi''(t) = d^T\nabla^2 h(z(t))\,d = \sum_i \frac{d_i^2}{z_i(t)} .
$$

(For $s = 1$ this would be $D_h(x, y)$ itself; we reach it at the end by letting $s \to 1$, which is allowed because $h$ is continuous on the closed simplex.)

(The Hessian of negative entropy is diagonal with entries $1/z_i$.) Now apply Cauchy–Schwarz to the vectors with entries $|d_i|/\sqrt{z_i}$ and $\sqrt{z_i}$:

$$
\|d\|_1 = \sum_i \frac{|d_i|}{\sqrt{z_i}}\sqrt{z_i} \le \Big(\sum_i \frac{d_i^2}{z_i}\Big)^{1/2}\Big(\sum_i z_i\Big)^{1/2} = \Big(\sum_i \frac{d_i^2}{z_i}\Big)^{1/2},
$$

using $\sum_i z_i = 1$. So $\phi''(t) \ge \|d\|_1^2$ for every $t$, and $D_h(y + sd, y) \ge \|d\|_1^2\int_0^s(s - t)\,dt = \tfrac12 s^2\|d\|_1^2$. Letting $s \to 1$ gives $D_h(x, y) \ge \tfrac12\|x - y\|_1^2$. ∎

Numerical sanity check: in Worked example 3.1, $\tfrac12\|p - q\|_1^2 = 0.32$, below both $0.434$ and $0.450$.

Why is this a big deal? For a vector with $n$ equal entries, $\|v\|_1 = \sqrt{n}\|v\|_2$, so a bound of the form $D_h \ge \tfrac12\|\cdot\|_1^2$ is much stronger than $D_h \ge \tfrac12\|\cdot\|_2^2$ in high dimension. In return, the subgradients get measured in $\|\cdot\|_\infty$, which is up to $\sqrt{n}$ times smaller than $\|\cdot\|_2$. That exchange is exactly what removes the $\sqrt{n}$ of Section 3.1.

## 3.3 Bregman projections and the Pythagorean theorem

### Projecting with a divergence

If we measure distance with $D_h$, the natural "nearest point of $C$ to $y$" is the **Bregman projection**

$$
P_C^h(y) = \operatorname*{argmin}_{x \in C} D_h(x, y).
$$

The divergence is taken *from* the candidate $x$ *to* the given point $y$: the tangent is at $y$, and we look for the point of $C$ where the bowl rises least above that tangent. Since $D_h(x, y) = h(x) - \nabla h(y)^Tx + (\text{terms without } x)$, an equivalent description, also on the slides, is

$$
P_C^h(y) = \operatorname*{argmin}_{x \in C}\big\{ h(x) - \nabla h(y)^T x \big\}.
$$

When $h$ is strictly convex and $C$ is closed and convex, and the minimum is attained (for instance if $C$ is bounded), the projection is unique. For $h = \tfrac12\|x\|_2^2$ it is the Euclidean projection $\Pi_C$.

The key tool for analysing projections is an identity that holds for *every* $h$.

### The three-point identity

> **Theorem 3.3 (three-point identity)**
>
> Let $h$ be any function, $x$ a point where $h$ is finite, and $y, z$ points where $h$ is differentiable. Then $D_h(x, z) = D_h(x, y) + D_h(y, z) + \big(\nabla h(y) - \nabla h(z)\big)^T(x - y)$.

**Proof.** Expand the three divergences and subtract:

$$
\begin{aligned}
D_h(x, z) - D_h(x, y) - D_h(y, z)
&= \big[h(x) - h(z) - \nabla h(z)^T(x - z)\big] - \big[h(x) - h(y) - \nabla h(y)^T(x - y)\big]\\
&\quad - \big[h(y) - h(z) - \nabla h(z)^T(y - z)\big]\\
&= -\nabla h(z)^T(x - z) + \nabla h(y)^T(x - y) + \nabla h(z)^T(y - z)\\
&= -\nabla h(z)^T(x - y) + \nabla h(y)^T(x - y).
\end{aligned}
$$

All values of $h$ cancel in the second line; in the third line we combined $-(x - z) + (y - z) = -(x - y)$. ∎

For $h = \tfrac12\|x\|_2^2$ the identity reads $\tfrac12\|x - z\|^2 = \tfrac12\|x - y\|^2 + \tfrac12\|y - z\|^2 + (y - z)^T(x - y)$, which is the law of cosines. The inner-product term plays the role of $-2ab\cos\gamma$.

### The generalized Pythagorean theorem

In Chapter 2 we proved that Euclidean projection never moves a point farther from anything in the set (Theorem 2.2), and in fact $\|z - x\|^2 \ge \|z - \Pi(z)\|^2 + \|\Pi(z) - x\|^2$. The slides state the Bregman version.

> **Theorem 3.4 (Pythagorean theorem for Bregman projections)**
>
> Let $C$ be closed and convex, $h$ convex and finite on $C$, $h$ differentiable at $y$, and suppose $p = P_C^h(y)$ exists and $h$ is differentiable at $p$. Then for every $x \in C$, $D_h(x, y) \ge D_h(x, p) + D_h(p, y)$.

**Proof.** The function $\psi(x) = D_h(x, y)$ is convex, finite on $C$, and differentiable at $p$ with gradient $\nabla h(p) - \nabla h(y)$, and $p$ minimizes it over the convex set $C$. The first-order optimality condition is $\nabla\psi(p)^T(x - p) \ge 0$ for all $x \in C$: if some $x$ violated it, moving from $p$ a little toward $x$ (the segment stays in $C$) would decrease $\psi$, using only differentiability of $\psi$ at $p$. So

$$
\big(\nabla h(p) - \nabla h(y)\big)^T(x - p) \ge 0 \quad\text{for all } x \in C .
$$

Now apply the three-point identity with the points $(x, p, y)$ in the roles of $(x, y, z)$:

$$
D_h(x, y) = D_h(x, p) + D_h(p, y) + \big(\nabla h(p) - \nabla h(y)\big)^T(x - p) \ge D_h(x, p) + D_h(p, y). \qquad ∎
$$

Two consequences are worth remembering. First, $D_h(x, p) \le D_h(x, y)$: projecting $y$ onto $C$ brings it closer, in divergence, to every point of $C$, exactly as in the Euclidean case. That is the property the convergence proof of mirror descent needs. Second, when $C$ is affine and $p$ is a point where $h$ is differentiable, the optimality condition holds with equality (both $x - p$ and $p - x$ are feasible directions), so the Pythagorean *inequality* becomes an *identity*. Exercise 4 asks you to prove this, and Exercise 5 checks it numerically.

### Projection onto the simplex in KL is renormalization

For negative entropy and $C = \Delta_n$ the projection has a closed form, stated on the slides: $P_C^h(y) = y/\|y\|_1$ for $y > 0$.

To derive it, minimize $D_h(x, y) = \sum_i\big(x_i\log(x_i/y_i) - x_i + y_i\big)$ subject to $\mathbf{1}^Tx = 1$, $x \ge 0$. Ignore the sign constraints for a moment and attach a multiplier $\mu$ to the equality. Setting the derivative of the Lagrangian $D_h(x, y) + \mu(\mathbf{1}^Tx - 1)$ with respect to $x_i$ to zero gives

$$
\log\frac{x_i}{y_i} + 1 - 1 + \mu = 0 \quad\Longrightarrow\quad x_i = y_i e^{-\mu}.
$$

These $x_i$ are positive, so the ignored sign constraints are satisfied automatically. The constraint $\sum_i x_i = 1$ forces $e^{-\mu} = 1/\sum_j y_j$, hence $x = y/\|y\|_1$. Because the objective is convex and the constraints are linear, this stationary point is the global minimizer. So the "projection" is nothing but rescaling to total mass one, a much cheaper operation than Euclidean projection onto the simplex, which needs a sort (Section 3.5).

### Exploring the geometry

The interactive below draws the simplex $\Delta_3$ as a triangle. Pick the divergence (Euclidean or KL) and drag the reference point $y$: the curves are level sets $\{x : D_h(x, y) = c\}$. For the Euclidean divergence they are circles. For KL they are egg-shaped, squeezed against the edges: near a face where some $x_i \to 0$, the divergence from a point with $y_i > 0$ stays finite, but the divergence *to* a point with $y_i \to 0$ blows up. The shaded region is the convex set $C = \{x \in \Delta_3 \mid x_1 \le c\}$. The readouts compare $D_h(x, y)$ with $D_h(x, p) + D_h(p, y)$ for the projection $p = P_C^h(y)$ and a draggable point $x \in C$, so you can watch the Pythagorean inequality hold, and become an equality when $x$ sits on the line $x_1 = c$.

<!-- visual:i3-1 -->

For the record, here are the two projections the interactive uses. If $y \in \Delta_3$ has $y_1 > c$, the KL projection keeps the proportions of the other coordinates: $p = \big(c,\ (1 - c)y_2/(1 - y_1),\ (1 - c)y_3/(1 - y_1)\big)$. The Euclidean projection instead shifts them equally: $p = \big(c,\ y_2 + (y_1 - c)/2,\ y_3 + (y_1 - c)/2\big)$. Both follow from the Lagrange condition on the face $x_1 = c$; with the defaults $y = (0.7, 0.2, 0.1)$ and $c = 0.5$ the KL projection is $(0.5, \tfrac13, \tfrac16)$ and the Euclidean one is $(0.5, 0.3, 0.2)$.

## 3.4 The mirror descent method

### The update

Mirror descent makes the substitution announced in Section 3.1. Choose a distance-generating function $h$, strongly convex with respect to some norm $\|\cdot\|$ on $C$. At step $k$:

1. Get a subgradient $g^{(k)} \in \partial f(x^{(k)})$.
2. Update by minimizing the linear model plus a Bregman penalty:

$$
x^{(k+1)} = \operatorname*{argmin}_{x \in C}\Big\{ f(x^{(k)}) + g^{(k)T}(x - x^{(k)}) + \frac{1}{\alpha_k}D_h(x, x^{(k)}) \Big\} = \operatorname*{argmin}_{x \in C}\Big\{ \alpha_k g^{(k)T}x + D_h(x, x^{(k)}) \Big\}.
$$

The second form, the one on the slides' "simplified" update, comes from multiplying the objective by $\alpha_k > 0$ and dropping the terms $f(x^{(k)}) - g^{(k)T}x^{(k)}$ that do not depend on $x$; neither operation moves the minimizer. Problem 3.12 of the course exercises writes the same iteration with an inner product, $\langle g^{(k)}, x\rangle + \tfrac{1}{\alpha_k}D_h(x, x^{(k)})$.

With $h = \tfrac12\|x\|_2^2$ the penalty is $\tfrac{1}{2\alpha_k}\|x - x^{(k)}\|_2^2$ and we recover the projected subgradient method of Section 3.1 exactly.

### Step, then project

The slides also write the update in two stages: an unconstrained step, then a Bregman projection,

$$
x^{(k+1)} = P_C^h\Big(\operatorname*{argmin}_{x}\Big\{ g^{(k)T}x + \frac{1}{\alpha_k}D_h(x, x^{(k)})\Big\}\Big).
$$

This is the form in which mirror descent is usually implemented, and it deserves a careful statement.

> **Theorem 3.5 (mirror descent is a mirrored step followed by a Bregman projection)**
>
> Let $h$ be strictly convex and finite on a convex set containing $C$, and differentiable on an open convex set $U$ containing $x^{(k)}$ ($U$ need not contain all of $C$: for negative entropy $U$ is the open orthant and $C = \Delta_n$ has boundary points). Suppose the equation $\nabla h(y) = \nabla h(x^{(k)}) - \alpha_k g^{(k)}$ has a solution $y \in U$. Then $y$ minimizes $g^{(k)T}x + \tfrac{1}{\alpha_k}D_h(x, x^{(k)})$ over $U$, and $\operatorname*{argmin}_{x \in C}\{\alpha_k g^{(k)T}x + D_h(x, x^{(k)})\} = P_C^h(y)$.

**Proof.** The unconstrained objective $\psi(x) = g^{(k)T}x + \tfrac{1}{\alpha_k}\big(h(x) - \nabla h(x^{(k)})^Tx\big) + \text{const}$ is convex and differentiable, so $y$ minimizes it if and only if its gradient vanishes there: $g^{(k)} + \tfrac{1}{\alpha_k}\nabla h(y) - \tfrac{1}{\alpha_k}\nabla h(x^{(k)}) = 0$. This is the slides' optimality condition, and it is the equation defining $y$. For the second claim, use the form of the Bregman projection from Section 3.3 and substitute $\nabla h(y)$:

$$
P_C^h(y) = \operatorname*{argmin}_{x \in C}\big\{h(x) - \nabla h(y)^Tx\big\} = \operatorname*{argmin}_{x \in C}\big\{h(x) - \nabla h(x^{(k)})^Tx + \alpha_k g^{(k)T}x\big\} = \operatorname*{argmin}_{x \in C}\big\{D_h(x, x^{(k)}) + \alpha_k g^{(k)T}x\big\}.
$$

The last step adds the constant $-h(x^{(k)}) + \nabla h(x^{(k)})^Tx^{(k)}$, which turns $h(x) - \nabla h(x^{(k)})^Tx$ into $D_h(x, x^{(k)})$. ∎

The hypothesis "the equation has a solution" is not decoration. For negative entropy, $\nabla h(y) = \log y + \mathbf{1}$ maps the open orthant onto all of $\mathbf{R}^n$, so a solution always exists. For a function such as $h(x) = \sum_i x_i^4$ on $\mathbf{R}^n$ it also exists. When it fails one simply uses the one-stage form, which is always well defined if the minimum over $C$ is attained.

### Through the mirror

The two-stage form has a striking interpretation, which is where the name comes from. Introduce the **mirror map** $\theta = \nabla h(x)$. It sends a point $x$ of the primal space to a point $\theta$ of a second copy of $\mathbf{R}^n$, the dual or mirror space. Subgradients naturally live in this dual space: they are the objects measured by $\|\cdot\|_\ast$, and they act on points by inner products. The step of Theorem 3.5 then reads

$$
\theta^{(k)} = \nabla h(x^{(k)}), \qquad \theta^{(k+1)} = \theta^{(k)} - \alpha_k g^{(k)}, \qquad x^{(k+1)} = P_C^h\big((\nabla h)^{-1}(\theta^{(k+1)})\big).
$$

Go through the mirror, take an ordinary subgradient step there, come back, and project. The slides phrase the way back with the **Fenchel conjugate**, $h^\ast(\theta) = \sup_{x \in C}\{\theta^Tx - h(x)\}$, and note that $\nabla h^\ast(\theta) = \operatorname*{argmax}_{x \in C}\{\theta^Tx - h(x)\}$: "$\nabla h$, $\nabla h^\ast$ take us through the mirror and back". If $C = \mathbf{R}^n$ (or more generally if the projection is not needed), the whole iteration is

$$
x^{(k+1)} = \nabla h^\ast\big(\nabla h(x^{(k)}) - \alpha_k g^{(k)}\big).
$$

Why is $\nabla h^\ast$ the inverse of $\nabla h$? By the Fenchel–Young equality case from Chapter 1 (Section 1.4, Problem 1.9), $\theta = \nabla h(x)$ holds exactly when $x$ attains the supremum defining $h^\ast(\theta)$, that is, when $x = \nabla h^\ast(\theta)$ (Theorem 3.7 below shows that this maximizer is unique and that $h^\ast$ is differentiable, when $h$ is strongly convex). With the conjugate taken over $C$ itself, the maximization already enforces the constraint, so $\nabla h^\ast(\theta^{(k+1)})$ is the projected point and no separate projection is needed.

An analogy: think of a flat map of the globe. To walk "straight" according to a compass bearing you draw a straight segment on the map and read off where it lands on the globe. The map is the mirror space, the straight segment is $-\alpha_kg^{(k)}$, and reading off the position is $\nabla h^\ast$. The analogy fails in one important respect: there is no single correct map. Each $h$ gives a different one, and choosing the map that suits the feasible set is the entire art of mirror descent.

<!-- visual:f3-2 -->

The figure makes this concrete for negative entropy in two dimensions. Start at $x^{(k)} = (0.5, 0.5)$ with $g = (1, -1)$ and $\alpha = 1$. Through the mirror, $\theta^{(k)} = \log x^{(k)} + \mathbf{1} = (0.3069, 0.3069)$. The dual step gives $\theta' = (-0.6931, 1.3069)$. Coming back with $(\nabla h)^{-1}(\theta) = e^{\theta - \mathbf{1}}$ gives $y = (0.5e^{-1}, 0.5e) = (0.1839, 1.3591)$, which is not on the simplex; the KL projection rescales it to $(0.1192, 0.8808)$. Notice the shape of the move: in the primal space the step multiplied each coordinate by $e^{\mp 1}$, so a small coordinate moves by a small absolute amount and can never cross zero.

## 3.5 The standard setups

The slides list three standard choices of $(h, C, \|\cdot\|)$. Each comes with a divergence, a projection, and a closed-form update.

### Euclidean: projected subgradient

With $h(x) = \tfrac12\|x\|_2^2$ on any closed convex $C$: $\nabla h$ is the identity, $D_h(x, y) = \tfrac12\|x - y\|_2^2$, $h$ is 1-strongly convex with respect to $\|\cdot\|_2$, the dual norm is $\|\cdot\|_2$, and the Bregman projection is the Euclidean projection. Mirror descent is the projected subgradient method, and the slides record this as "Mirror Descent = Projected Subgradient Descent". Everything Chapter 2 proved is a special case of what follows.

### Negative entropy on the simplex: exponentiated gradient

With $h(x) = \sum_i x_i\log x_i$ and $C = \Delta_n$: the mirror map is $\theta_i = \log x_i + 1$, the divergence is KL, the projection is renormalization, and Theorem 3.2 makes $h$ 1-strongly convex with respect to $\|\cdot\|_1$, so subgradients are measured in $\|\cdot\|_\infty$.

The mirrored step solves $\log y_i + 1 = \log x_i^{(k)} + 1 - \alpha_kg_i^{(k)}$, so

$$
y_i = x_i^{(k)}\exp\big(-\alpha_k g_i^{(k)}\big),
$$

and renormalizing gives the slides' update

$$
x_i^{(k+1)} = \frac{x_i^{(k)}\exp\big(-\alpha_k g_i^{(k)}\big)}{\sum_{j=1}^n x_j^{(k)}\exp\big(-\alpha_k g_j^{(k)}\big)}, \qquad i = 1, \ldots, n.
$$

Each weight is multiplied by a factor that is less than one if its subgradient entry is positive (increasing $x_i$ would increase $f$) and greater than one if it is negative, and then the weights are rescaled to sum to one. In online learning this rule is known as *exponentiated gradient* or *multiplicative weights*. Three practical remarks follow directly from the formula.

- The iterates stay strictly positive if $x^{(1)}$ is: mirror descent never touches the boundary of the simplex, though it can approach it fast.
- One iteration costs $O(n)$ operations beyond computing $g^{(k)}$: no sorting, no projection algorithm.
- In floating point, compute the exponent $-\alpha_kg_i^{(k)}$, subtract its maximum over $i$ before exponentiating (this cancels in the ratio), and only then multiply and normalize; otherwise large steps overflow.

The slides list the facts that drive the analysis of this setup: $h$ is 1-strongly convex with respect to $\ell_1$; with $x^{(1)} = \mathbf{1}/n$, $D_h(x^\star, x^{(1)}) \le \log n$ for every $x^\star \in \Delta_n$ (Exercise 6); and if $\|g\|_\infty \le G_\infty$ for every subgradient on $C$, then with constant step $\alpha$

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{\log n}{\alpha k} + \frac{\alpha}{2}G_\infty^2 .
$$

Section 3.7 proves this bound.

> **Worked example 3.2: exponentiated gradient by hand**
>
> Minimize $f(x) = \|x - t\|_1$ over $\Delta_3$, with target $t = (0.7, 0.2, 0.1) \in \Delta_3$, so $x^\star = t$ and $f^\star = 0$. A subgradient is $g = \operatorname{sign}(x - t)$ (with $\operatorname{sign}(0) = 0$), and $\|g\|_\infty \le 1$. Start at $x^{(1)} = (\tfrac13, \tfrac13, \tfrac13)$ with constant $\alpha = 0.5$.
>
> *Step 1.* $f(x^{(1)}) = 0.3667 + 0.1333 + 0.2333 = 0.7333$, and $g^{(1)} = (-1, 1, 1)$. The factors are $(e^{0.5}, e^{-0.5}, e^{-0.5})$; after renormalizing (multiply all three by $e^{0.5}$ first, which does not change the ratios) $x^{(2)} = (e, 1, 1)/(e + 2) = (0.5761, 0.2119, 0.2119)$, with $f(x^{(2)}) = 0.1239 + 0.0119 + 0.1119 = 0.2478$.
>
> *Step 2.* $g^{(2)} = (-1, 1, 1)$ again, so $x^{(3)} = (e^2, 1, 1)/(e^2 + 2) = (0.7870, 0.1065, 0.1065)$, and $f(x^{(3)}) = 0.1870$.
>
> *Step 3.* Now the first coordinate overshoots: $g^{(3)} = (1, -1, 1)$. The factors $(e^{-0.5}, e^{0.5}, e^{-0.5})$ give $x^{(4)} \propto (e^2, 1, 1)\odot(e^{-0.5}, e^{0.5}, e^{-0.5}) \propto (e^2, e, 1)$ (with $\odot$ the entry-wise product), so $x^{(4)} = (e^2, e, 1)/(e^2 + e + 1) = (0.6652, 0.2447, 0.0900)$ and $f(x^{(4)}) = 0.0348 + 0.0447 + 0.0100 = 0.0895$.
>
> *Step 4.* $g^{(4)} = (-1, 1, -1)$, whose factors exactly undo step 3: $x^{(5)} = x^{(3)}$. With a constant step the method now cycles between $x^{(3)}$ and $x^{(4)}$, and $f_{\text{best}} = 0.0895$. This is the constant-step behaviour of every subgradient method: convergence to within a band whose width is proportional to $\alpha$.
>
> For contrast, projected subgradient with the same $\alpha = 0.5$ maps $x^{(1)} - 0.5g^{(1)} = (0.8333, -0.1667, -0.1667)$ to the vertex $(1, 0, 0)$, where $f = 0.6$, and from there $(1, 0, 0) - 0.5(1, -1, -1) = (0.5, 0.5, 0.5)$ projects straight back to the centre. It cycles between the centre and the vertex with $f_{\text{best}} = 0.6$. The same step length is not equally appropriate for the two geometries (Section 3.7 gives each its own best step), but the example shows the qualitative difference: the Euclidean method slams into the boundary, the entropic method moves multiplicatively and stays inside.

### The spectrahedron: matrix exponentiated gradient

The third setup is the matrix version of the second. The **spectrahedron** is

$$
\mathcal{S}_n = \{X \in \mathbf{S}^n_+ \mid \operatorname{tr}(X) = 1\},
$$

the set of symmetric positive semidefinite $n \times n$ matrices with unit trace. Its eigenvalues form a probability vector, and its diagonal members are exactly the diagonal matrices $\operatorname{diag}(x)$ with $x \in \Delta_n$, so it is the matrix analogue of the simplex. Problems over $\mathcal{S}_n$ arise in semidefinite relaxations (Chapter 15) and in computing extreme eigenvalues: for instance, $\min_{X \in \mathcal{S}_n}\operatorname{tr}(GX) = \lambda_{\min}(G)$.

The slides' distance-generating function is the **von Neumann entropy** $h(X) = \sum_i\lambda_i(X)\log\lambda_i(X) = \operatorname{tr}(X\log X)$, where $\lambda_i(X)$ are the eigenvalues and $\log X$ is the matrix logarithm (same eigenvectors, logarithms of the eigenvalues). The slides state that $h$ is $\tfrac12$-strongly convex with respect to the **trace norm** $\|X\|_{\text{tr}} = \sum_i|\lambda_i(X)|$ (for positive semidefinite $X$ this is $\sum_i\lambda_i(X)$), whose dual norm is the spectral norm $\max_i|\lambda_i|$. The gradient is $\nabla h(X) = \log X + I$, the matrix analogue of $\log x + \mathbf{1}$, and the same Lagrange argument as for the simplex shows that the Bregman projection onto $\mathcal{S}_n$ is division by the trace. The update on the slides is therefore

$$
Y_{t+1} = \exp\big(\log X_t - \alpha_t\nabla f(X_t)\big), \qquad X_{t+1} = \frac{Y_{t+1}}{\operatorname{tr}(Y_{t+1})},
$$

with $\exp$ the matrix exponential; the slides write the projection as $Y_{t+1}/\|Y_{t+1}\|_{\text{tr}}$, which is the same thing for positive definite $Y_{t+1}$. When everything is diagonal this is exactly the vector update.

> **Worked example 3.3: one matrix mirror step**
>
> Minimize the linear function $f(X) = \operatorname{tr}(GX)$ over $\mathcal{S}_2$, with $G = \begin{bmatrix} 1 & 0.5\\ 0.5 & -1\end{bmatrix}$, starting from $X_1 = \tfrac12 I$ with $\alpha = 0.5$. Here $\nabla f(X) = G$ and $f^\star = \lambda_{\min}(G) = -\sqrt{1.25} \approx -1.1180$.
>
> Since $\log X_1 = -(\log 2)I$ commutes with everything, $Y_2 = \exp(-(\log 2)I - 0.5G) = \tfrac12\exp(-0.5G)$. The key observation is $G^2 = \begin{bmatrix} 1.25 & 0\\ 0 & 1.25\end{bmatrix} = s^2 I$ with $s = \sqrt{1.25}$. So the even powers of $G$ are multiples of $I$ and the odd powers are multiples of $G$, and the exponential series splits into a cosh and a sinh: $\exp(-\alpha G) = \cosh(\alpha s)I - \tfrac{\sinh(\alpha s)}{s}G$.
>
> Because $\operatorname{tr}G = 0$, $\operatorname{tr}\exp(-\alpha G) = 2\cosh(\alpha s)$, and the factor $\tfrac12$ cancels in the normalization: $X_2 = \tfrac12 I - \tfrac{\tanh(\alpha s)}{2s}G$.
>
> Numbers: $\alpha s = 0.5590$, $\tanh(0.5590) = 0.5072$, so the coefficient is $0.5072/2.2361 = 0.2268$ and $X_2 = \begin{bmatrix} 0.2732 & -0.1134\\ -0.1134 & 0.7268\end{bmatrix}$. Check: the trace is 1, and the eigenvalues are $\tfrac12 \mp 0.2268s = 0.2464$ and $0.7536$, both positive. The objective fell from $f(X_1) = \tfrac12\operatorname{tr}G = 0$ to $f(X_2) = -0.2268\operatorname{tr}(G^2) = -0.2268 \times 2.5 = -0.5671$, about halfway to $f^\star = -1.1180$. The step tilted $X$ toward the eigenvector of $G$ with the smaller eigenvalue, exactly as the minimizer requires.

### For comparison: Euclidean projection onto the simplex

The Euclidean competitor on the simplex needs $\Pi_{\Delta_n}$, and Problem 3.13 of the course warns that you must compute it efficiently for projected subgradient to be a reasonable method at all. Here is the standard way. The projection minimizes $\tfrac12\|x - y\|_2^2$ subject to $\mathbf{1}^Tx = 1$ and $x \ge 0$. The KKT conditions (with multiplier $\tau$ for the equality) give $x_i = \max(y_i - \tau, 0)$: shift every coordinate down by the same amount and clip at zero, with $\tau$ chosen so that the result sums to one. The function $\tau \mapsto \sum_i\max(y_i - \tau, 0)$ is continuous and decreasing, so $\tau$ is unique, and sorting finds it:

```
sort y into u_1 >= u_2 >= ... >= u_n
rho = largest j such that u_j - (u_1 + ... + u_j - 1)/j > 0
tau = (u_1 + ... + u_rho - 1)/rho
return x with x_i = max(y_i - tau, 0)
```

The cost is $O(n\log n)$ for the sort, against $O(n)$ for renormalization. For example $y = (0.5, 1.5, 2)$ gives $\rho = 2$, $\tau = (2 + 1.5 - 1)/2 = 1.25$ and $\Pi_{\Delta_3}(y) = (0, 0.25, 0.75)$: the smallest coordinate is clipped to zero, whereas the KL projection $y/\|y\|_1 = (0.125, 0.375, 0.5)$ keeps every coordinate positive.

## 3.6 Strong convexity and smoothness are dual

The slides' convergence proof (Section 3.7) runs through the mirror and uses one fact about conjugates: if $h$ is 1-strongly convex with respect to $\|\cdot\|$, then $h^\ast$ is 1-smooth with respect to $\|\cdot\|_\ast$. Problems 3.10 and 3.11 of the course exercises develop this duality, first for $\ell_2$, then for a general norm. We prove the half we need, and leave the converse half to Exercise 10.

### Smoothness in a general norm

A differentiable function $\phi$ has an **$L$-Lipschitz gradient** with respect to $\|\cdot\|$ (we also say $\phi$ is $L$-smooth) if $\|\nabla\phi(x) - \nabla\phi(y)\|_\ast \le L\|x - y\|$ for all $x, y$. Gradients are measured in the dual norm, because gradients are dual objects. For $\ell_2$ this is the ordinary Lipschitz condition of Problem 3.10.

> **Lemma 3.6 (quadratic upper bound)**
>
> If $\phi$ is convex with an $L$-Lipschitz gradient with respect to $\|\cdot\|$, then for all $x, y$: $0 \le D_\phi(y, x) = \phi(y) - \phi(x) - \nabla\phi(x)^T(y - x) \le \tfrac{L}{2}\|y - x\|^2$.

**Proof.** Let $d = y - x$. By the fundamental theorem of calculus along the segment,

$$
\phi(y) - \phi(x) - \nabla\phi(x)^Td = \int_0^1\big(\nabla\phi(x + td) - \nabla\phi(x)\big)^Td\,dt \le \int_0^1\|\nabla\phi(x + td) - \nabla\phi(x)\|_\ast\,\|d\|\,dt \le \int_0^1 Lt\|d\|^2\,dt = \frac{L}{2}\|d\|^2 .
$$

The first inequality is the definition of the dual norm ($u^Td \le \|u\|_\ast\|d\|$); the second is the Lipschitz condition applied to points at distance $t\|d\|$. Nonnegativity is convexity. ∎

So smoothness bounds a Bregman divergence from above, and strong convexity bounds it from below; the two are mirror images of each other. The next theorem makes that literal.

### The conjugate of a strongly convex function is smooth

> **Theorem 3.7 (strong convexity of f gives a smooth conjugate; Problems 3.10(a)-(b), 3.11(a))**
>
> Let $C$ be a nonempty closed convex set and $f$ convex and finite on an open set containing $C$, and $\lambda$-strongly convex on $C$ with respect to $\|\cdot\|$ (for a possibly nondifferentiable $f$ this means $f(x) \ge f(y) + g^T(x - y) + \tfrac\lambda2\|x - y\|^2$ for all $x, y \in C$ and all $g \in \partial f(y)$). Let $I_C$ be the indicator of $C$ (0 on $C$, $+\infty$ off it) and $\phi = (f + I_C)^\ast$, that is, $\phi(s) = \sup_{x \in C}\{s^Tx - f(x)\}$. Then $\phi$ is finite and differentiable everywhere, $\nabla\phi(s) = \operatorname*{argmin}_{x \in C}\{f(x) - s^Tx\}$, and $\|\nabla\phi(s) - \nabla\phi(s')\| \le \tfrac{1}{\lambda}\|s - s'\|_\ast$ for all $s, s'$.

**Proof.** *Step 1: the minimizer exists and is unique.* Fix $x_0 \in C$ and a subgradient $g_0 \in \partial f(x_0)$. Strong convexity gives $f(x) - s^Tx \ge f(x_0) + g_0^T(x - x_0) + \tfrac{\lambda}{2}\|x - x_0\|^2 - s^Tx$, a quadratic in $\|x - x_0\|$ that tends to $+\infty$ as $\|x\| \to \infty$ (the quadratic beats the linear terms). So the sublevel sets of the continuous function $f(x) - s^Tx$ on the closed set $C$ are bounded, and a minimizer $x(s)$ exists. If $x_1 \ne x_2$ were two minimizers with common value $v$, strong convexity in the form derived in Step 2 would give a value below $v$ at their midpoint; so the minimizer is unique. In particular $\phi(s) = s^Tx(s) - f(x(s))$ is finite.

*Step 2: a strong-convexity inequality at the minimizer.* First, strong convexity in the subgradient form implies a "chord" form: for $x, y \in C$ and $t \in [0, 1]$, with $z = (1 - t)x + ty$ and $g \in \partial f(z)$, adding $(1 - t)$ times $f(x) \ge f(z) + g^T(x - z) + \tfrac{\lambda}{2}\|x - z\|^2$ to $t$ times the same inequality for $y$ gives (the linear terms cancel because $(1 - t)(x - z) + t(y - z) = 0$, and $\|x - z\| = t\|x - y\|$, $\|y - z\| = (1 - t)\|x - y\|$)

$$
(1 - t)f(x) + tf(y) \ge f(z) + \frac{\lambda}{2}t(1 - t)\|x - y\|^2 .
$$

Now let $x_s = x(s)$ and take any $x \in C$. For $t \in (0, 1]$ the point $x_s + t(x - x_s)$ lies in $C$, so by optimality of $x_s$ and the chord inequality,

$$
f(x_s) - s^Tx_s \le f\big(x_s + t(x - x_s)\big) - s^T\big(x_s + t(x - x_s)\big) \le (1 - t)f(x_s) + tf(x) - \frac{\lambda}{2}t(1 - t)\|x - x_s\|^2 - s^Tx_s - ts^T(x - x_s).
$$

Cancel $f(x_s) - s^Tx_s$ against $(1 - t)f(x_s) - s^Tx_s$, divide by $t > 0$ and let $t \to 0$:

$$
f(x) \ge f(x_s) + s^T(x - x_s) + \frac{\lambda}{2}\|x - x_s\|^2 \quad\text{for all } x \in C .
$$

*Step 3: Lipschitz continuity.* Write $x_1 = x(s)$, $x_2 = x(s')$. Step 2 at $x_1$ evaluated at $x = x_2$, and at $x_2$ evaluated at $x = x_1$, give

$$
f(x_2) \ge f(x_1) + s^T(x_2 - x_1) + \frac{\lambda}{2}\|x_2 - x_1\|^2, \qquad f(x_1) \ge f(x_2) + s'^T(x_1 - x_2) + \frac{\lambda}{2}\|x_1 - x_2\|^2 .
$$

Adding, the $f$ values cancel and $\lambda\|x_1 - x_2\|^2 \le (s - s')^T(x_1 - x_2) \le \|s - s'\|_\ast\|x_1 - x_2\|$. Dividing by $\lambda\|x_1 - x_2\|$ (if it is zero there is nothing to prove) gives $\|x_1 - x_2\| \le \|s - s'\|_\ast/\lambda$.

*Step 4: differentiability.* The function $f + I_C$ is closed and convex, so by the Fenchel–Young equality case (Chapter 1, Problem 1.9) $x \in \partial\phi(s)$ if and only if $s^Tx = (f + I_C)(x) + \phi(s)$, that is, if and only if $x$ attains the supremum defining $\phi(s)$. By Step 1 that set is the single point $x(s)$. A finite convex function whose subdifferential at a point is a single vector is differentiable there with that gradient (the question of Problem 1.10, answered in the affirmative for convex functions). So $\nabla\phi(s) = x(s)$, and Step 3 is the claimed Lipschitz bound. ∎

The course remarks after Problem 3.10 that part (b) has a meaning of its own: the solution of a strongly convex problem moves Lipschitz-continuously when the linear term of the objective is perturbed. Step 3 is exactly that statement, with constant $1/\lambda$.

Sanity check with a quadratic. For $f(x) = \tfrac12 x^TQx$ on $C = \mathbf{R}^n$ with $Q = \operatorname{diag}(2, 8)$, $f$ is 2-strongly convex in $\ell_2$ (the smallest eigenvalue). Its conjugate is $\phi(s) = \tfrac12 s^TQ^{-1}s$, with Hessian $\operatorname{diag}(0.5, 0.125)$, so $\nabla\phi$ is Lipschitz with constant $0.5 = 1/2$, as the theorem predicts.

### Bregman divergences through the mirror

Two consequences translate the theorem into the language of divergences. Let $h$ be $\lambda$-strongly convex on $C$ with respect to $\|\cdot\|$, and write $h^\ast$ for $(h + I_C)^\ast$, as the slides do.

First, $\nabla h^\ast$ is $(1/\lambda)$-Lipschitz from $\|\cdot\|_\ast$ to $\|\cdot\|$. This is the Lipschitz condition of Lemma 3.6 for the norm $\|\cdot\|_\ast$ (whose dual norm is $\|\cdot\|$ again), so

$$
D_{h^\ast}(\theta', \theta) \le \frac{1}{2\lambda}\|\theta' - \theta\|_\ast^2 \quad\text{for all } \theta, \theta'.
$$

This is the slides' "Fact" with $\lambda = 1$: strong convexity of $h$ in $\|\cdot\|$ makes $h^\ast$ smooth in $\|\cdot\|_\ast$. (The converse holds too, but we do not need it.)

Second, divergences of $h^\ast$ equal divergences of $h$ with the arguments swapped: if $\theta = \nabla h(x)$ and $\theta' = \nabla h(x')$ for points $x, x'$ at which $\nabla h^\ast$ inverts $\nabla h$ (for example points of the open set where $h$ is differentiable, when $C = \mathbf{R}^n$), then

$$
D_{h^\ast}(\theta', \theta) = D_h(x, x').
$$

To see this, use the Fenchel–Young equalities $h^\ast(\theta) = \theta^Tx - h(x)$, $h^\ast(\theta') = \theta'^Tx' - h(x')$ and $\nabla h^\ast(\theta) = x$:

$$
D_{h^\ast}(\theta', \theta) = \theta'^Tx' - h(x') - \theta^Tx + h(x) - x^T(\theta' - \theta) = h(x) - h(x') - \theta'^T(x - x') = D_h(x, x').
$$

The slides use this in the form $D_{h^\ast}(\theta^{(1)}, \theta^\star) = D_h(x^\star, x^{(1)})$.

## 3.7 Convergence of mirror descent

### The general guarantee

The slides state one inequality from which every rate in this chapter follows.

> **Theorem 3.8 (mirror descent: the general guarantee)**
>
> Let $f$ be convex on the closed convex set $C$ with a minimizer $x^\star \in C$. Let $h$ be $\lambda$-strongly convex and finite on $C$ with respect to $\|\cdot\|$, and assume every iterate $x^{(i)}$ lies where $h$ is differentiable (the minimizer $x^\star$ need not). Run mirror descent from $x^{(1)} \in C$ with any steps $\alpha_i > 0$ and subgradients $g^{(i)} \in \partial f(x^{(i)})$. Then for every $k$, $\sum_{i=1}^k\alpha_i\big[f(x^{(i)}) - f^\star\big] \le D_h(x^\star, x^{(1)}) + \frac{1}{2\lambda}\sum_{i=1}^k\alpha_i^2\|g^{(i)}\|_\ast^2$.

On the slides $h$ is normalized to $\lambda = 1$, which gives the form $D_h(x^\star, x^{(1)}) + \tfrac12\sum_i\alpha_i^2\|g^{(i)}\|_\ast^2$. Compare with Theorem 2.3: the squared Euclidean distance $\tfrac12\|x^{(1)} - x^\star\|_2^2$ has become the Bregman divergence, and $\|g\|_2$ has become the dual norm $\|g\|_\ast$. That pair of substitutions is all that changes.

We give two proofs. The first works with constraints directly and uses the three-point identity. The second is the slides' proof, which goes through the mirror; it is shorter and explains *why* the dual norm appears, but as written it assumes $C = \mathbf{R}^n$.

**Proof 1 (primal).** Fix a step $k$ and write $\alpha = \alpha_k$, $g = g^{(k)}$, $x = x^{(k)}$, $x^+ = x^{(k+1)}$.

*The optimality condition.* $x^+$ minimizes the convex differentiable function $\alpha g^Tz + D_h(z, x)$ over $z \in C$, whose gradient is $\alpha g + \nabla h(z) - \nabla h(x)$. By the first-order condition for constrained minimization (as in the proof of Theorem 3.4),

$$
\big(\alpha g + \nabla h(x^+) - \nabla h(x)\big)^T(x^\star - x^+) \ge 0, \quad\text{so}\quad \alpha g^T(x^+ - x^\star) \le \big(\nabla h(x^+) - \nabla h(x)\big)^T(x^\star - x^+).
$$

*The three-point identity.* Apply Theorem 3.3 with the points $(x^\star, x^+, x)$:

$$
D_h(x^\star, x) = D_h(x^\star, x^+) + D_h(x^+, x) + \big(\nabla h(x^+) - \nabla h(x)\big)^T(x^\star - x^+).
$$

So the right side of the optimality inequality equals $D_h(x^\star, x) - D_h(x^\star, x^+) - D_h(x^+, x)$, and

$$
\alpha g^T(x^+ - x^\star) \le D_h(x^\star, x) - D_h(x^\star, x^+) - D_h(x^+, x).
$$

*From $x^+$ back to $x$.* We want $g^T(x - x^\star)$, not $g^T(x^+ - x^\star)$. Add $\alpha g^T(x - x^+)$ to both sides, bound it by the dual-norm inequality $g^Tv \le \|g\|_\ast\|v\|$, and use strong convexity $D_h(x^+, x) \ge \tfrac{\lambda}{2}\|x^+ - x\|^2$:

$$
\alpha g^T(x - x^\star) \le D_h(x^\star, x) - D_h(x^\star, x^+) + \alpha\|g\|_\ast\|x - x^+\| - \frac{\lambda}{2}\|x - x^+\|^2 .
$$

The last two terms form a concave quadratic in $r = \|x - x^+\|$, whose maximum over $r$ is at $r = \alpha\|g\|_\ast/\lambda$ with value $\alpha^2\|g\|_\ast^2/(2\lambda)$. (Equivalently: $ab \le \tfrac{\lambda}{2}b^2 + \tfrac{1}{2\lambda}a^2$.) Therefore

$$
\alpha_k g^{(k)T}(x^{(k)} - x^\star) \le D_h(x^\star, x^{(k)}) - D_h(x^\star, x^{(k+1)}) + \frac{\alpha_k^2}{2\lambda}\|g^{(k)}\|_\ast^2 .
$$

*Convexity and telescoping.* The subgradient inequality $f(x^\star) \ge f(x^{(k)}) + g^{(k)T}(x^\star - x^{(k)})$ says $f(x^{(k)}) - f^\star \le g^{(k)T}(x^{(k)} - x^\star)$. Multiply by $\alpha_k > 0$, combine, and sum over $k = 1, \ldots, K$. The divergence terms telescope to $D_h(x^\star, x^{(1)}) - D_h(x^\star, x^{(K+1)}) \le D_h(x^\star, x^{(1)})$, because divergences are nonnegative. ∎

**Proof 2 (through the mirror, $C = \mathbf{R}^n$).** Now the iteration is $\theta^{(k)} = \nabla h(x^{(k)})$, $\theta^{(k+1)} = \theta^{(k)} - \alpha_kg^{(k)}$, $x^{(k+1)} = \nabla h^\ast(\theta^{(k+1)})$. Put $\theta^\star = \nabla h(x^\star)$. The three-point identity for $h^\ast$ with the points $(\theta^{(k+1)}, \theta^{(k)}, \theta^\star)$ reads

$$
D_{h^\ast}(\theta^{(k+1)}, \theta^\star) = D_{h^\ast}(\theta^{(k)}, \theta^\star) + \big(\theta^{(k+1)} - \theta^{(k)}\big)^T\big(\nabla h^\ast(\theta^{(k)}) - \nabla h^\ast(\theta^\star)\big) + D_{h^\ast}(\theta^{(k+1)}, \theta^{(k)}),
$$

which is the expansion on the slides. The middle term is $(-\alpha_kg^{(k)})^T(x^{(k)} - x^\star)$, because $\nabla h^\ast$ inverts $\nabla h$. Combining with $f(x^{(k)}) - f^\star \le g^{(k)T}(x^{(k)} - x^\star)$:

$$
\alpha_k\big[f(x^{(k)}) - f^\star\big] \le D_{h^\ast}(\theta^{(k)}, \theta^\star) - D_{h^\ast}(\theta^{(k+1)}, \theta^\star) + D_{h^\ast}(\theta^{(k+1)}, \theta^{(k)}).
$$

Smoothness of $h^\ast$ (Section 3.6) bounds the last term by $\tfrac{1}{2\lambda}\|\theta^{(k+1)} - \theta^{(k)}\|_\ast^2 = \tfrac{\alpha_k^2}{2\lambda}\|g^{(k)}\|_\ast^2$. Telescoping, and the identity $D_{h^\ast}(\theta^{(1)}, \theta^\star) = D_h(x^\star, x^{(1)})$ from Section 3.6, finish the proof. ∎

The second proof shows where the dual norm comes from: the step happens in the mirror space, where the subgradient is a vector of the dual space and its length is measured by $\|\cdot\|_\ast$, and strong convexity of $h$ is exactly smoothness of $h^\ast$ in that norm. (With constraints, the iteration $\theta^{(k+1)} = \theta^{(k)} - \alpha_kg^{(k)}$, $x^{(k+1)} = \nabla h^\ast(\theta^{(k+1)})$ with $h^\ast = (h + I_C)^\ast$ is a slightly different method, which keeps accumulating subgradients in the mirror space instead of restarting from $\nabla h(x^{(k)})$. For negative entropy on the simplex the two coincide, because $\nabla h(x^{(k+1)})$ and $\theta^{(k+1)}$ differ by a multiple of $\mathbf{1}$, which renormalization ignores.)

### Step sizes and rates

Since $f(x^{(i)}) - f^\star \ge f_{\text{best}}^{(k)} - f^\star$ for every $i \le k$, Theorem 3.8 gives

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{D_h(x^\star, x^{(1)}) + \frac{1}{2\lambda}\sum_{i=1}^k\alpha_i^2\|g^{(i)}\|_\ast^2}{\sum_{i=1}^k\alpha_i}.
$$

Assume $\|g\|_\ast \le G$ for every subgradient on $C$ and $D_h(x^\star, x^{(1)}) \le D$. Three consequences, all on the slides:

- **Constant step $\alpha$.** Dividing Theorem 3.8 by $\alpha k$: $\frac1k\sum_{i=1}^k f(x^{(i)}) - f^\star \le \frac{D}{\alpha k} + \frac{\alpha G^2}{2\lambda}$. The same bound holds for $f_{\text{best}}^{(k)}$ and, by Jensen's inequality, for the average iterate $\bar x^{(k)} = \frac1k\sum_i x^{(i)}$.
- **Best constant step for a known horizon $k$.** Minimizing $\frac{D}{\alpha k} + \frac{\alpha G^2}{2\lambda}$ over $\alpha$ (derivative $-\frac{D}{\alpha^2k} + \frac{G^2}{2\lambda} = 0$) gives $\alpha = \frac{\sqrt{2\lambda D}}{G\sqrt{k}}$ and the value $G\sqrt{\frac{2D}{\lambda k}}$.
- **Convergence.** If $D_h(x^\star, x^{(1)}) < \infty$, $\alpha_k \to 0$, $\sum_k\alpha_k = \infty$ and $\|g\|_\ast \le G$ on $C$, then $f_{\text{best}}^{(k)} \to f^\star$, because $\sum_i\alpha_i^2/\sum_i\alpha_i \to 0$ (the lemma of Chapter 2, Exercise 7). The slides add "Stochastic gradients are fine!", which Chapter 4 makes precise.

The slides package the second bullet with a radius. Let $x_h = \operatorname*{argmin}_{x \in C}h(x)$ and $R_h = \big(2\max_{y \in C}D_h(y, x_h)/\lambda\big)^{1/2}$. Strong convexity gives $\|y - x_h\| \le R_h$ for all $y \in C$, so $R_h$ really is a radius of $C$ in the norm $\|\cdot\|$. Starting at $x^{(1)} = x_h$ we have $D \le \lambda R_h^2/2$, the best step becomes $\alpha = \frac{\lambda R_h}{G\sqrt{k}}$, and

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{R_h G}{\sqrt{k}} ,
$$

which is the Euclidean rate $RG/\sqrt{k}$ with both constants measured in the geometry of $h$. One more useful remark: since $x_h$ minimizes $h$ over $C$, its optimality condition is $\nabla h(x_h)^T(y - x_h) \ge 0$ for $y \in C$, so $D_h(y, x_h) \le h(y) - h(x_h)$. A simple upper bound on $\lambda R_h^2/2$ is therefore $\max_C h - \min_C h$.

### The entropic setup on the simplex

For negative entropy on $\Delta_n$: $\lambda = 1$ with respect to $\ell_1$, the dual norm is $\ell_\infty$, $x_h = \mathbf{1}/n$, and $\max_C h - \min_C h = 0 - (-\log n) = \log n$ (the maximum $0$ is attained at the vertices, the minimum $-\log n$ at the centre). So $D \le \log n$, which is the slides' fact (2), and with $\|g\|_\infty \le G_\infty$:

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{\log n}{\alpha k} + \frac{\alpha}{2}G_\infty^2, \qquad \alpha = \frac{\sqrt{2\log n}}{G_\infty\sqrt{k}} \ \Longrightarrow\ f_{\text{best}}^{(k)} - f^\star \le G_\infty\sqrt{\frac{2\log n}{k}} .
$$

Sanity check with Worked example 3.2: there $n = 3$ and $G_\infty = 1$, so the best step for $k = 4$ would be $\sqrt{2\log 3}/2 \approx 0.741$, and the guarantee $\sqrt{2\log 3/4} \approx 0.741$ is comfortably above the observed $f_{\text{best}}^{(4)} = 0.0895$. Bounds of this kind are worst-case guarantees, usually far from tight on any particular problem.

## 3.8 Mirror descent versus projected subgradient in high dimensions

### Comparing the guarantees

Put the two simplex guarantees side by side, both started at the centre, both with the best step for horizon $k$, and both expressed through the same constant $G_\infty \ge \|g\|_\infty$:

$$
\text{Euclidean: } G_\infty\sqrt{\frac{n - 1}{k}}, \qquad \text{entropic: } G_\infty\sqrt{\frac{2\log n}{k}} .
$$

(The Euclidean constant uses $R = \sqrt{1 - 1/n}$ and the worst case $G = \sqrt{n}\,G_\infty$ from Section 3.1.) The ratio is $\sqrt{(n - 1)/(2\log n)}$, which grows almost like $\sqrt{n}$.

> **Worked example 3.4: what the logarithm buys at n = 3000**
>
> The slides' robust regression instance has $n = 3000$. Then $\sqrt{n - 1} = \sqrt{2999} = 54.763$ and $\sqrt{2\log 3000} = \sqrt{16.013} = 4.0016$, a ratio of $13.69$.
>
> Iteration counts make the gap vivid. To *guarantee* $f_{\text{best}}^{(k)} - f^\star \le \varepsilon G_\infty$ we need $\sqrt{(n - 1)/k} \le \varepsilon$, i.e. $k \ge (n - 1)/\varepsilon^2$, for the Euclidean method, and $k \ge 2\log n/\varepsilon^2$ for the entropic method. With $\varepsilon = 0.01$: $2999/10^{-4} = 29{,}990{,}000$ iterations against $16.0127/10^{-4} \approx 160{,}128$ iterations. The per-iteration costs are comparable (the entropic step is even cheaper, with no sort), so the guaranteed work differs by a factor of $(n - 1)/(2\log n) \approx 187$.

<!-- visual:f3-3 -->

Panel (a) of the figure plots the two constants $\sqrt{n - 1}$ and $\sqrt{2\log n}$ against $n$ on a logarithmic axis. They cross between $n = 3$ and $n = 4$ (at $n = 3$ the values are $1.41$ and $1.48$; at $n = 10$ they are $3$ and $2.15$, so the entropic constant is already clearly smaller), and from then on the gap widens without bound. Panel (b) shows what happens on an actual problem, described next.

### An experiment

The slides test both methods on a robust regression problem, a linear program in disguise:

$$
\text{minimize } f(x) = \|Ax - b\|_1 = \sum_{i=1}^m|a_i^Tx - b_i| \quad\text{subject to } x \in \Delta_n ,
$$

with subgradient $g = \sum_i\operatorname{sign}(a_i^Tx - b_i)\,a_i$. Their data have $a_i \sim \mathcal{N}(0, I)$, $b_i = (a_{i,1} + a_{i,2})/2 + \varepsilon_i$ with small noise $\varepsilon_i \sim \mathcal{N}(0, 10^{-2})$, $m = 20$ and $n = 3000$, and they plot $f_{\text{best}}^{(k)} - f^\star$ on a log scale over 60 iterations, with step sizes chosen according to the best bounds, adding that the methods remain sensitive to the step choice. (The curves themselves did not survive text extraction of our copy of the slides, so we do not quote values from them.) The projected subgradient update for this problem is left as homework on the slides, which is Problem 3.13 of the course exercises in a slightly different form: there the objective is the piecewise-linear $\max_i(a_i^Tx + b_i)$ with $n = 500$, $m = 50$, constant steps $\alpha \in \{2^{-12}, \ldots, 2^7\}$, 100 iterations, and 25 random repetitions.

We ran the same comparison on a deterministic instance that you can reproduce exactly (and that the interactive below re-creates): $m = 20$, entries $a_{ij} \in \{-1, +1\}$ produced by a fixed integer hash of $(i, j)$, and $b_i = (a_{i1} + a_{i2})/2$ without noise. Then $x^\star = (\tfrac12, \tfrac12, 0, \ldots, 0)$ is feasible with $f(x^\star) = 0$, so $f^\star = 0$ is known exactly. Every subgradient entry is a sum of $m$ signs, so $\|g\|_\infty \le G_\infty = 20$ and $\|g\|_2 \le 20\sqrt{n}$. Both methods start at the centre and run $K = 200$ iterations with the best constant step their bound prescribes: $\alpha = \sqrt{2\log n}/(G_\infty\sqrt{K})$ for entropy and $\alpha = \sqrt{1 - 1/n}/(20\sqrt{n}\sqrt{K})$ for the Euclidean method. The table lists $f_{\text{best}}^{(k)}$.

| $n$ | $f(x^{(1)})$ | entropic, $k = 10$ | entropic, $k = 50$ | entropic, $k = 200$ | Euclidean, $k = 10$ | Euclidean, $k = 50$ | Euclidean, $k = 200$ |
|---|---|---|---|---|---|---|---|
| 10 | 10.600 | 7.437 | 0.759 | 0.046 | 6.655 | 0.742 | 0.025 |
| 100 | 13.720 | 11.523 | 1.473 | 0.00004 | 9.333 | 5.164 | 0.286 |
| 300 | 13.760 | 11.894 | 2.164 | 0.143 | 9.084 | 6.063 | 2.492 |
| 1000 | 13.738 | 11.988 | 3.160 | 0.168 | 8.592 | 5.706 | 3.045 |
| 3000 | 13.938 | 12.069 | 4.003 | 0.179 | 7.744 | 5.014 | 3.217 |

Three things are worth noticing. First, for $n = 10$ the Euclidean method is slightly ahead, consistent with the constants $3$ and $2.15$ being close. Second, as $n$ grows the entropic method's final value barely changes (it rises from $0.143$ to $0.179$ as $n$ goes from 300 to 3000) while the Euclidean method stalls above 2.4: its prescribed step shrinks like $1/\sqrt{n}$, which is exactly the $\sqrt{n}$ of its bound showing up in practice. Third, at $k = 10$ the Euclidean method is ahead in every row; the guarantees are about the whole horizon, not the first few steps. Panel (b) of Figure f3-3 plots the $n = 3000$ curves. If instead each method gets its best constant step from the grid $\alpha \in \{2^{-12}, \ldots, 2^7\}$ (the tuning protocol of Problem 3.13), the entropic method drives $f_{\text{best}}^{(200)}$ to zero within rounding error at $n = 3000$, while the best Euclidean run ends at $0.0748$.

The interactive lets you repeat the experiment. Choose $n$, the horizon and a multiplier on each method's theoretical step, and watch both $f_{\text{best}}$ curves.

<!-- visual:i3-2 -->

Things to try: with the default multipliers, raise $n$ from 10 to 3000 and watch the Euclidean curve flatten; then increase the Euclidean multiplier by a factor of 10 or 100. At $n = 1000$ the multiplier 10 brings the Euclidean $f_{\text{best}}^{(200)}$ from $3.045$ down to $0.0204$ (below the $0.168$ the entropic method reaches with its own prescribed step), while 100 overshoots and gives $0.428$. So the prescribed Euclidean step is very conservative on this instance; the table compares *guaranteed* steps, and hand-tuning changes the picture, though the entropic method with its best grid step is still far ahead at $n = 3000$ (above).

### When the Euclidean geometry wins

Mirror descent with entropy is not always better. The comparison is between $R_2G_2$ for the Euclidean method and $\sqrt{2\log n}\,G_\infty$ for the entropic one, where $G_2$ bounds $\|g\|_2$. If the subgradients are *sparse*, say each $g$ has a single nonzero entry of size at most 1, then $G_2 = G_\infty = 1$ and the Euclidean constant $\sqrt{1 - 1/n} < 1$ beats $\sqrt{2\log n}$ for every $n \ge 2$ (Exercise 9). The slides' wording is careful: entropic mirror descent "can be much better" than ordinary subgradient descent. Dense subgradients on a simplex in high dimension are the situation where it is.

## 3.9 Variable metric subgradient methods

### Matrices instead of step lengths

Mirror descent fixes one geometry in advance. The second half of the lecture lets the geometry change as the algorithm runs, using the simplest possible distance-generating functions, quadratics. A **variable metric subgradient method** uses a symmetric positive definite matrix $H_k \succ 0$ at step $k$:

1. Get a subgradient $g^{(k)} \in \partial f(x^{(k)})$.
2. Update the (usually diagonal) metric $H_k$.
3. Update $x^{(k+1)} = x^{(k)} - H_k^{-1}g^{(k)}$.

The slides' comment is that the matrix $H_k$ generalizes the step length $\alpha_k$: with $H_k = \tfrac{1}{\alpha_k}I$ we are back to the ordinary subgradient method. They also note that there are many such methods, among them the ellipsoid method (Chapter 7) and AdaGrad (Section 3.10). With a nondiagonal $H_k$ the step direction $-H_k^{-1}g^{(k)}$ is not even parallel to the subgradient; with a diagonal one, every coordinate gets its own step length.

With a constraint $x \in X$ (closed and convex), the projection is carried out in the $H_k$ metric:

$$
x^{(k+1)} = \Pi_X^{H_k}\big(x^{(k)} - H_k^{-1}g^{(k)}\big), \qquad \Pi_X^{H}(y) = \operatorname*{argmin}_{x \in X}\|x - y\|_H^2, \qquad \|z\|_H = \sqrt{z^THz} .
$$

This is mirror descent with the time-varying function $h_k(x) = \tfrac12x^TH_kx$ and unit step: completing the square in the $H_k$ norm,

$$
g^{(k)T}x + \tfrac12\|x - x^{(k)}\|_{H_k}^2 = \tfrac12\big\|x - (x^{(k)} - H_k^{-1}g^{(k)})\big\|_{H_k}^2 + \text{const},
$$

so minimizing the left side over $X$ is exactly the projected update.

Why project in the $H_k$ metric rather than the Euclidean one? Because the analysis below needs the projection to be non-expansive in the same norm in which we measure progress.

> **Lemma 3.9 (projection in the H metric is non-expansive)**
>
> Let $X$ be closed and convex and $H \succ 0$. For every $y$ and every $x \in X$, $\|\Pi_X^H(y) - x\|_H \le \|y - x\|_H$.

**Proof.** Let $H^{1/2}$ be the symmetric positive definite square root, and change variables $u = H^{1/2}x$. Then $\|x - y\|_H = \|H^{1/2}x - H^{1/2}y\|_2$, and $X$ becomes the closed convex set $H^{1/2}X$. So $\Pi_X^H(y) = H^{-1/2}\,\Pi_{H^{1/2}X}(H^{1/2}y)$ with an ordinary Euclidean projection. By Theorem 2.2, Euclidean projection does not increase the distance to points of the set: $\|\Pi_{H^{1/2}X}(H^{1/2}y) - H^{1/2}x\|_2 \le \|H^{1/2}y - H^{1/2}x\|_2$, which is the claim. ∎

### Convergence analysis

> **Theorem 3.10 (variable metric projected subgradient method)**
>
> Let $f$ be convex with minimizer $x^\star \in X$, and run the projected variable metric method with $H_k \succ 0$. Then
> $f_{\text{best}}^{(k)} - f^\star \le \dfrac{\|x^{(1)} - x^\star\|_{H_1}^2 + \sum_{i=1}^k\|g^{(i)}\|_{H_i^{-1}}^2}{2k} + \dfrac{\sum_{i=2}^k\big(\|x^{(i)} - x^\star\|_{H_i}^2 - \|x^{(i)} - x^\star\|_{H_{i-1}}^2\big)}{2k}$.

**Proof.** Since $x^\star \in X$, $x^\star = \Pi_X^{H_k}(x^\star)$, so Lemma 3.9 lets us drop the projection:

$$
\begin{aligned}
\|x^{(k+1)} - x^\star\|_{H_k}^2 &\le \|x^{(k)} - H_k^{-1}g^{(k)} - x^\star\|_{H_k}^2\\
&= \|x^{(k)} - x^\star\|_{H_k}^2 - 2g^{(k)T}(x^{(k)} - x^\star) + \|g^{(k)}\|_{H_k^{-1}}^2\\
&\le \|x^{(k)} - x^\star\|_{H_k}^2 - 2\big(f(x^{(k)}) - f^\star\big) + \|g^{(k)}\|_{H_k^{-1}}^2 .
\end{aligned}
$$

The middle line expands the quadratic form: the cross term is $-2(x^{(k)} - x^\star)^TH_kH_k^{-1}g^{(k)}$ and the last term is $g^{(k)T}H_k^{-1}H_kH_k^{-1}g^{(k)} = g^{(k)T}H_k^{-1}g^{(k)}$. The last line uses the subgradient inequality $f^\star \ge f(x^{(k)}) + g^{(k)T}(x^\star - x^{(k)})$. Rearranged:

$$
2\big(f(x^{(i)}) - f^\star\big) \le \|x^{(i)} - x^\star\|_{H_i}^2 - \|x^{(i+1)} - x^\star\|_{H_i}^2 + \|g^{(i)}\|_{H_i^{-1}}^2 .
$$

Sum over $i = 1, \ldots, k$. The distance terms almost telescope; the only obstruction is that the norm changes from $H_{i-1}$ to $H_i$. Regrouping by the point $x^{(i)}$,

$$
\sum_{i=1}^k\Big(\|x^{(i)} - x^\star\|_{H_i}^2 - \|x^{(i+1)} - x^\star\|_{H_i}^2\Big) = \|x^{(1)} - x^\star\|_{H_1}^2 + \sum_{i=2}^k\Big(\|x^{(i)} - x^\star\|_{H_i}^2 - \|x^{(i)} - x^\star\|_{H_{i-1}}^2\Big) - \|x^{(k+1)} - x^\star\|_{H_k}^2 .
$$

Drop the last (nonpositive) term. Finally $\sum_{i=1}^k\big(f(x^{(i)}) - f^\star\big) \ge k\big(f_{\text{best}}^{(k)} - f^\star\big)$; dividing by $2k$ gives the theorem. ∎

The first fraction is the familiar "initial distance plus accumulated squared subgradients", now in matched norms: the distance in $H$, the subgradients in $H^{-1}$ (the dual norm of $\|\cdot\|_H$). The second fraction is the price of changing the metric.

### Diagonal metrics

For diagonal $H_k = \operatorname{diag}(h_k)$ the price is easy to bound. Suppose $\|x^{(i)} - x^\star\|_\infty \le R_\infty$ for $i \le k$ (for example, $X$ is compact with $\ell_\infty$-diameter $R_\infty$). Then $\|x^{(1)} - x^\star\|_{H_1}^2 = \sum_j h_{1,j}(x_j^{(1)} - x_j^\star)^2 \le R_\infty^2\|h_1\|_1$ and each change-of-metric term is $\sum_j(h_{i,j} - h_{i-1,j})(x_j^{(i)} - x_j^\star)^2 \le R_\infty^2\|h_i - h_{i-1}\|_1$. This gives the slides' two estimates:

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{R_\infty^2\|h_1\|_1 + \sum_{i=1}^k\|g^{(i)}\|_{H_i^{-1}}^2}{2k} + \frac{R_\infty^2\sum_{i=2}^k\|h_i - h_{i-1}\|_1}{2k}
$$

in general, and, if the metric only grows ($h_i \ge h_{i-1}$ entrywise), the differences telescope to $R_\infty^2(\|h_k\|_1 - \|h_1\|_1)$ and

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{\sum_{i=1}^k\|g^{(i)}\|_{H_i^{-1}}^2}{2k} + \frac{R_\infty^2\|h_k\|_1}{2k} .
$$

So the method converges if $R_\infty < \infty$, $\sum_{i \le k}\|g^{(i)}\|_{H_i^{-1}}^2$ grows slower than $k$, and either $\sum_{i \le k}\|h_i - h_{i-1}\|_1$ grows slower than $k$ or the metric is nondecreasing with $\|h_k\|_1$ growing slower than $k$. These are the conditions listed on the slides.

> **Worked example 3.5: what a diagonal metric buys**
>
> Take a fixed diagonal metric $H = \operatorname{diag}(h)$ (so the change-of-metric term vanishes) on a problem where coordinate $j$ of every subgradient satisfies $|g_j| \le G_j$ and $|x_j^{(1)} - x_j^\star| \le R_j$. Theorem 3.10 gives $f_{\text{best}}^{(k)} - f^\star \le \frac{1}{2k}\sum_j\big(h_jR_j^2 + kG_j^2/h_j\big)$.
>
> Each coordinate can be optimized separately: $h_jR_j^2 + kG_j^2/h_j$ is minimized at $h_j = \sqrt{k}\,G_j/R_j$ with value $2\sqrt{k}\,R_jG_j$. So the best diagonal metric guarantees $\sum_jR_jG_j/\sqrt{k}$. The best *scalar* metric $hI$ gives $\frac{1}{2k}\big(h\sum_jR_j^2 + k\sum_jG_j^2/h\big)$, minimized at value $\|R\|_2\|G\|_2/\sqrt{k}$. By Cauchy–Schwarz $\sum_jR_jG_j \le \|R\|_2\|G\|_2$, so the diagonal metric never loses, and it wins when the vectors $R$ and $G$ point in different directions.
>
> For $f(x) = |x_1 - 1| + 5|x_2 + 1|$ started at the origin: $R = (1, 1)$, $G = (1, 5)$, so diagonal gives $6/\sqrt{k}$ and scalar gives $\sqrt2\sqrt{26}/\sqrt{k} = 7.211/\sqrt{k}$, a modest gain. For a lopsided problem with $R = (10, 0.1)$ and $G = (0.1, 10)$ (a coordinate that must travel far but has small subgradients, and one that need not move but has large ones), diagonal gives $2/\sqrt{k}$ and scalar gives $\sqrt{100.01}\sqrt{100.01}/\sqrt{k} = 100.01/\sqrt{k}$: fifty times better.

The trouble is that $R_j$ and $G_j$ are not known in advance. AdaGrad estimates the right metric from the subgradients as they arrive.

## 3.10 AdaGrad

### Choosing the metric in hindsight

For a fixed metric $H_k = H$, Theorem 3.10 reads (the slides' starting point)

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{1}{2k}(x^{(1)} - x^\star)^TH(x^{(1)} - x^\star) + \frac{1}{2k}\sum_{i=1}^k\|g^{(i)}\|_{H^{-1}}^2 .
$$

The idea of AdaGrad is to choose the diagonal $H \succ 0$ that would minimize this estimate *in hindsight*, after the subgradients $g^{(1)}, \ldots, g^{(k)}$ have been seen, and with the unknown first term replaced by its worst case over the feasible set:

$$
H_k = \operatorname*{argmin}_{h > 0}\Big\{\max_{x, y \in C}(x - y)^T\operatorname{diag}(h)(x - y) + \sum_{i=1}^k\|g^{(i)}\|_{\operatorname{diag}(h)^{-1}}^2\Big\}.
$$

Take $C$ to be a cube of side $R_\infty$ (so the maximum is $R_\infty^2\sum_jh_j$) and write $s_{k,j} = \sum_{i=1}^k(g_j^{(i)})^2$ for the accumulated squared subgradient in coordinate $j$. The objective becomes $\sum_j\big(R_\infty^2h_j + s_{k,j}/h_j\big)$, again separable, and each term is minimized at $h_j = \sqrt{s_{k,j}}/R_\infty$:

$$
H_k = \frac{1}{R_\infty}\operatorname{diag}\Big(\sqrt{\textstyle\sum_{i=1}^k(g_1^{(i)})^2},\ \ldots,\ \sqrt{\textstyle\sum_{i=1}^k(g_n^{(i)})^2}\Big),
$$

the slides' "optimal $H_k$", with minimum value $2R_\infty\sum_j\sqrt{s_{k,j}}$. The intuition, in the slides' words, is to adapt the step length based on historical step lengths: a coordinate whose subgradients have been large gets a large $h_j$, hence a small step, and a coordinate that has seen little action gets a large step.

### The algorithm

AdaGrad, the **adaptive subgradient method** (Duchi, Hazan and Singer, 2011), uses this hindsight-optimal metric at every step, with the unknown $R_\infty$ replaced by a step-size parameter $\alpha > 0$:

1. Get a subgradient $g^{(k)} \in \partial f(x^{(k)})$.
2. Set $S_k = \sum_{i=1}^k\operatorname{diag}(g^{(i)})^2$ and $H_k = \frac1\alpha S_k^{1/2}$.
3. Update $x^{(k+1)} = \Pi_X^{H_k}\big(x^{(k)} - H_k^{-1}g^{(k)}\big)$.

Without constraints, coordinate by coordinate, step 3 is

$$
x_j^{(k+1)} = x_j^{(k)} - \frac{\alpha\,g_j^{(k)}}{\sqrt{s_{k,j}}}, \qquad s_{k,j} = \sum_{i=1}^k\big(g_j^{(i)}\big)^2 ,
$$

the form in which AdaGrad appears on the course's neural-network slides, where the diagonal entries are written $\big(\sum_{i \le t}g_j^2\big)^{1/2} + \delta$ with a small $\delta > 0$, such as $10^{-7}$, to avoid dividing by zero. As those slides put it, AdaGrad effectively uses a different learning rate for each coordinate. (If a coordinate has had only zero subgradients so far, $s_{k,j} = 0$ and $g_j^{(k)} = 0$; the natural convention, which $\delta$ implements, is not to move it.) If $X$ is a box, the $H_k$-projection of a diagonal metric is coordinate-wise clipping (Exercise 13), so constraints cost nothing extra.

A first property worth seeing: AdaGrad's steps do not depend on the scale of each coordinate of the subgradients. Suppose the subgradients that the method sees have coordinate $j$ multiplied by a constant $c_j > 0$ at every iteration (for example, $f(x) = |x_1 - 1| + 5|x_2 + 1|$ replaced by $|x_1 - 1| + 50|x_2 + 1|$, which multiplies $g_2$ by 10 and leaves $g_1$ alone). Then $\sqrt{s_{k,j}}$ is multiplied by $c_j$ too, and the step $\alpha g_j^{(k)}/\sqrt{s_{k,j}}$ does not change at all. So the iterates are identical, for any $c_j$. The plain subgradient method has no such invariance. (This is *not* invariance to rescaling the variable $x_j$ itself: replacing $x_j$ by $c\,x_j$ changes the units in which the step is measured.)

> **Worked example 3.6: AdaGrad by hand**
>
> Minimize $f(x) = |x_1 - 1| + 5|x_2 + 1|$ over $\mathbf{R}^2$ (so $x^\star = (1, -1)$, $f^\star = 0$) by AdaGrad with $\alpha = 0.6$ from $x^{(1)} = (0, 0)$, using $g = (\operatorname{sign}(x_1 - 1),\ 5\operatorname{sign}(x_2 + 1))$.
>
> *Step 1.* $f(x^{(1)}) = 1 + 5 = 6$, $g^{(1)} = (-1, 5)$, $s_1 = (1, 25)$, $\sqrt{s_1} = (1, 5)$. Update: $x^{(2)} = (0 + 0.6\cdot\tfrac11,\ 0 - 0.6\cdot\tfrac55) = (0.6, -0.6)$, $f = 0.4 + 5(0.4) = 2.4$.
>
> *Step 2.* $g^{(2)} = (-1, 5)$, $s_2 = (2, 50)$, $\sqrt{s_2} = (1.4142, 7.0711)$. The steps are $0.6/1.4142 = 0.4243$ and $0.6\cdot 5/7.0711 = 0.4243$: $x^{(3)} = (1.0243, -1.0243)$, $f = 0.0243 + 5(0.0243) = 0.1456$.
>
> *Step 3.* Both coordinates overshot: $g^{(3)} = (1, -5)$, $s_3 = (3, 75)$, $\sqrt{s_3} = (1.7321, 8.6603)$, steps $0.3464$ each, $x^{(4)} = (0.6779, -0.6779)$, $f = 1.9329$.
>
> *Steps 4 and 5.* $g^{(4)} = (-1, 5)$, $s_4 = (4, 100)$, steps $0.3$: $x^{(5)} = (0.9779, -0.9779)$, $f = 0.1329$. Then $g^{(5)} = (-1, 5)$, $s_5 = (5, 125)$, steps $0.2683$: $x^{(6)} = (1.2462, -1.2462)$, $f = 1.4771$.
>
> In every step the two coordinates moved by *exactly* the same amount, even though the second coordinate's subgradients are five times larger: $x^{(k)} = (a_k, -a_k)$ throughout. That is the invariance to subgradient scale at work: the steps would be the same for $f(x) = |x_1 - 1| + c|x_2 + 1|$ with any $c > 0$. A plain subgradient method with a single step $\alpha$ moves $x_2$ five times as far as $x_1$; any $\alpha$ small enough to stop $x_2$ from oscillating wildly makes $x_1$ crawl. The steps $\alpha/\sqrt{k}$ shrink like a diminishing step rule, so the oscillation around $x^\star$ dies out ($f_{\text{best}}^{(5)} = 0.1329$ here).

<!-- visual:f3-4 -->

The figure draws both trajectories on the contour lines of $f$ for 40 iterations: AdaGrad with $\alpha = 0.6$, and the plain subgradient method with $\alpha_k = 0.3/\sqrt{k}$. Look at the shape of the oscillations. The plain method zigzags across the steep valley $x_2 = -1$ while creeping along $x_1$; AdaGrad moves diagonally, both coordinates in lockstep, and its oscillation shrinks evenly. After 40 iterations $f_{\text{best}}$ is $0.0002$ for AdaGrad and $0.1335$ for the plain method.

### Convergence

The analysis needs one elementary inequality, the same one that appears in Problem 3.12 of the course exercises (Exercise 12).

> **Lemma 3.11 (a sum of normalized increments)**
>
> Let $a_1, \ldots, a_k \ge 0$ and $S_i = a_1 + \cdots + a_i$, with the convention $a_i/\sqrt{S_i} = 0$ when $S_i = 0$. Then $\sum_{i=1}^k a_i/\sqrt{S_i} \le 2\sqrt{S_k}$.

**Proof.** If $S_i > 0$, then $a_i = S_i - S_{i-1} = (\sqrt{S_i} - \sqrt{S_{i-1}})(\sqrt{S_i} + \sqrt{S_{i-1}})$ and $\sqrt{S_i} + \sqrt{S_{i-1}} \le 2\sqrt{S_i}$, so $a_i/\sqrt{S_i} \le 2(\sqrt{S_i} - \sqrt{S_{i-1}})$. If $S_i = 0$ both sides are zero. Summing, the right side telescopes to $2\sqrt{S_k}$ (with $S_0 = 0$). ∎

> **Theorem 3.12 (AdaGrad convergence)**
>
> Run AdaGrad on a convex $f$ with minimizer $x^\star \in X$, and suppose $\|x^{(i)} - x^\star\|_\infty \le R_\infty$ for $i \le k$. Let $h_k = \big(\sqrt{s_{k,1}}, \ldots, \sqrt{s_{k,n}}\big)$. Then $f_{\text{best}}^{(k)} - f^\star \le \dfrac{\alpha}{k}\|h_k\|_1 + \dfrac{R_\infty^2}{2k\alpha}\|h_k\|_1$. With $\alpha = R_\infty/\sqrt2$ the bound is $\sqrt2\,R_\infty\|h_k\|_1/k$.

**Proof.** By construction $H_i = \frac1\alpha\operatorname{diag}(h_i)$ and $h_i \ge h_{i-1}$ entrywise, since sums of squares only grow. (Section 3.9 needs $H_i \succ 0$, so assume every coordinate of $g^{(1)}$ is nonzero; a coordinate whose subgradient entries are all zero never moves and contributes nothing to any term, so it can simply be dropped, which is what the $\delta$ convention does in practice.) The nondecreasing-metric bound of Section 3.9 gives

$$
f_{\text{best}}^{(k)} - f^\star \le \frac{1}{2k}\sum_{i=1}^k\|g^{(i)}\|_{H_i^{-1}}^2 + \frac{R_\infty^2}{2k\alpha}\|h_k\|_1 ,
$$

which is the first line on the slides. For the first term, $\|g^{(i)}\|_{H_i^{-1}}^2 = \alpha\sum_j(g_j^{(i)})^2/\sqrt{s_{i,j}}$. For each coordinate $j$, Lemma 3.11 with $a_i = (g_j^{(i)})^2$ (so $S_i = s_{i,j}$) gives $\sum_i(g_j^{(i)})^2/\sqrt{s_{i,j}} \le 2\sqrt{s_{k,j}}$. Summing over $j$: $\sum_i\|g^{(i)}\|_{H_i^{-1}}^2 \le 2\alpha\|h_k\|_1$, so the first term is at most $\frac{\alpha}{k}\|h_k\|_1$. This is the slides' second line, which they flag as a theorem. Minimizing $\frac{\alpha}{k} + \frac{R_\infty^2}{2k\alpha}$ over $\alpha$ gives $\alpha = R_\infty/\sqrt2$ and the value $\sqrt2R_\infty/k$. ∎

How good is this? Compare with the hindsight-optimal fixed diagonal metric for the cube, whose estimate was $\frac{1}{2k}\cdot 2R_\infty\sum_j\sqrt{s_{k,j}} = R_\infty\|h_k\|_1/k$. AdaGrad, which did not know the subgradients in advance, is within a factor $\sqrt2$ of it. The slides summarize this comparison as a bound of the form "a constant times $\frac1k\inf_{h \ge 0}\{\sup_{x, y \in C}(x - y)^T\operatorname{diag}(h)(x - y) + \sum_i\|g^{(i)}\|_{\operatorname{diag}(h)^{-1}}^2\}$". Note also the worst case: if $|g_j^{(i)}| \le G_j$ then $\sqrt{s_{k,j}} \le G_j\sqrt{k}$ and the bound is at most $\sqrt2R_\infty\sum_jG_j/\sqrt{k}$, the $1/\sqrt{k}$ rate of every subgradient method. AdaGrad's advantage comes when many coordinates have rarely-large subgradients, as with sparse features in machine learning: then $\sqrt{s_{k,j}}$ is much smaller than $G_j\sqrt{k}$.

### What the course's experiment shows

The slides close with a classification experiment: 50,000 examples $(a_i, b_i)$ with $a_i \in \mathbf{R}^{1000}$ and labels $b_i \in \{-1, 1\}$, created with 5% misclassifications relative to the classifier $w = \mathbf{1}$, $v = 0$. The objective is the hinge loss $\sum_i\max\big(0, 1 - b_i(a_i^Tw + v)\big)$, and each iteration picks one example uniformly at random and takes a subgradient step with respect to that example only (a stochastic method, the subject of Chapter 4). The plots compare the best-tuned subgradient method with the best-tuned AdaGrad over 5000 iterations, with the conclusion that best AdaGrad often performs better than the best subgradient method; a second plot of AdaGrad with four step sizes $\alpha$ makes the counterpoint that AdaGrad is sensitive to the choice of $\alpha$, like the standard subgradient method. Adaptivity removes the need to choose one step per coordinate, but not the need to choose the overall scale.

## 3.11 From AdaGrad to Adam

The course's lecture list follows "Mirror descent and variable metric methods" with a session titled "From Adagrad to Adam". Its retained material is a few slides inside the lecture on convex optimization for neural networks (Pilanci), which place AdaGrad in a family of methods used to train networks. These methods are no longer analysed as subgradient methods for convex problems; they are heuristics for large nonconvex problems, and Chapter 5 and Chapter 20 return to that setting.

### Momentum

The first ingredient is **momentum**. The slides write stochastic gradient descent with momentum as

$$
d_{t+1} = \rho\,d_t + \nabla f(x_t), \qquad x_{t+1} = x_t - \alpha\,d_{t+1},
$$

with step size (learning rate) $\alpha$, for example $0.1$, and momentum parameter $\rho$, for example $0.9$; $\nabla f(x_t)$ may be replaced by a subgradient for nondifferentiable $f$. Unrolling the recursion from $d_0 = 0$ gives $d_{t+1} = \sum_{j=0}^{t}\rho^{t-j}\nabla f(x_j)$: the direction is an exponentially weighted sum of all past gradients. If the gradient stays constant at $g$, then $d_t \to g/(1 - \rho)$, so the effective step is $\alpha/(1 - \rho)$, ten times $\alpha$ for $\rho = 0.9$. If the gradient alternates in sign, the terms cancel and the oscillation is damped. Substituting $\alpha d_t = x_{t-1} - x_t$ into $x_{t+1} = x_t - \alpha\rho d_t - \alpha\nabla f(x_t)$ gives the equivalent **heavy-ball** form $x_{t+1} = x_t - \alpha\nabla f(x_t) + \rho(x_t - x_{t-1})$, analysed for strongly convex functions in Chapter 11. The slide's caveat is that momentum alone still makes slow progress when the condition number is high: it averages directions, but it does not rescale coordinates.

### Diagonal Hessian approximations

Rescaling coordinates is what a Newton step does, and the slides frame AdaGrad as one way of doing it cheaply: take steps

$$
x_{t+1} = x_t - \alpha H_t^{-1}\nabla f(x_t), \qquad H_t \text{ a diagonal approximation of the Hessian } \nabla^2 f(x),
$$

with $H_{t+1}$ updated from previous gradients. AdaGrad is $[H_t]_{jj} = \big(\sum_{i \le t}g_j^2\big)^{1/2} + \delta$. Its weakness for long nonconvex training runs is visible in the formula: $s_{t,j}$ only grows, so every coordinate's effective learning rate $\alpha/\sqrt{s_{t,j}}$ never increases, and it decays like $1/\sqrt{t}$ whenever the gradient entries stay of roughly constant size (then $s_{t,j} \approx t\,g_j^2$). For a convex problem that is exactly what the theory wants. For a network whose loss landscape changes character as training proceeds, a rate fixed by gradients seen long ago can be far too small.

**RMSProp** (Tieleman and Hinton, 2012) replaces the running sum by an exponentially weighted average:

$$
s_{t+1} = \gamma s_t + (1 - \gamma)g_t^2, \qquad H_{t+1} = \operatorname{diag}\big((s_{t+1} + \delta)^{1/2}\big),
$$

with $g_t = \nabla f(x_t)$ and the square taken entrywise. The weight on the gradient from $j$ steps ago is $(1 - \gamma)\gamma^j$, so RMSProp remembers roughly the last $1/(1 - \gamma)$ steps (ten steps for $\gamma = 0.9$) and its effective learning rate tracks the *current* gradient scale instead of the cumulative one.

**Adam** (Kingma and Ba, 2015), in the slides' description, includes momentum and keeps weighted sums of both $[\nabla f(x_t)]_j$ and $[\nabla f(x_t)]_j^2$. The slides stop there. *Beyond the course*, the standard published form is: with $m_0 = v_0 = 0$,

$$
\begin{aligned}
m_t &= \beta_1m_{t-1} + (1 - \beta_1)g_t, & v_t &= \beta_2v_{t-1} + (1 - \beta_2)g_t^2,\\
\hat m_t &= \frac{m_t}{1 - \beta_1^t}, & \hat v_t &= \frac{v_t}{1 - \beta_2^t},\\
x_t &= x_{t-1} - \alpha\frac{\hat m_t}{\sqrt{\hat v_t} + \epsilon}, & &
\end{aligned}
$$

with the operations entrywise and the usual defaults $\alpha = 0.001$, $\beta_1 = 0.9$, $\beta_2 = 0.999$, $\epsilon = 10^{-8}$. The numerator $m_t$ is the momentum direction (as an average rather than a sum), and the denominator is RMSProp's scaling. The hats are **bias corrections**. Because the averages start at zero, $m_t = (1 - \beta_1)\sum_{j=1}^t\beta_1^{t-j}g_j$; if all $g_j$ equal $g$, the geometric sum gives $m_t = (1 - \beta_1^t)g$, which underestimates $g$ badly for small $t$. Dividing by $1 - \beta_1^t$ removes exactly this factor, and likewise for $v_t$. One consequence (Exercise 16): Adam's first step has length almost exactly $\alpha$ in every coordinate with a nonzero gradient, whatever the size of that gradient.

<!-- visual:f3-5 -->

The figure compares the effective step $\alpha g_t/\sqrt{s_t}$ of AdaGrad and RMSProp (with $\alpha = 1$, $\delta = 0$, $\gamma = 0.9$) on a scalar gradient sequence that changes regime: $g_t = 1$ for $t = 1, \ldots, 50$, then $g_t = 0.1$ for $t = 51, \ldots, 100$. During the first regime both steps settle (AdaGrad's decays like $1/\sqrt{t}$, to $0.1414$ at $t = 50$; RMSProp's approaches $1$). After the switch, AdaGrad's step drops tenfold and keeps decaying, to $0.0141$ at $t = 100$, because the large early gradients stay in its sum forever. RMSProp's step dips to $0.106$ at $t = 51$ and then recovers to $0.8144$ by $t = 100$, as the old gradients are forgotten. Which behaviour you want depends on whether the early gradients still carry information.

### Second-order ideas for nonconvex training

The same slides list heavier tools for nonlinear least squares problems $\min_x\sum_i(f_x(a_i) - y_i)^2$, where $f_x$ is a network with parameters $x$. The **Gauss–Newton method** linearizes the network around $x_t$, $f_x(A) \approx f_{x_t}(A) + J_t(x - x_t)$ with Jacobian $(J_t)_{ij} = \partial f_x(a_i)/\partial x_j$, and solves the resulting linear least squares problem with the pseudoinverse $J_t^\dagger$. Since $J_t$ is huge, practical versions approximate it: block-diagonal approximations, Kronecker-factored approximate curvature (KFAC, Martens and Grosse, 2015), uniform or weighted sampling of the rows, or conjugate gradients to approximate the Gauss–Newton step (Chapter 12). All of these sit on the same axis as this chapter: how much curvature information to buy per step.

### Cautions

The guarantees of Sections 3.7 to 3.10 are for convex problems and the algorithms exactly as stated. RMSProp and Adam replace the nondecreasing metric of Theorem 3.12 by one that can shrink, which breaks the telescoping in the nondecreasing-metric bound: the change-of-metric terms $\|h_i - h_{i-1}\|_1$ need not stay small. *Beyond the course*: Reddi, Kale and Kumar (2018) constructed simple convex online problems on which Adam with its usual parameters fails to converge, and proposed a variant (AMSGrad) that restores a nondecreasing denominator. In deep learning practice these methods are popular because they work well on the nonconvex problems at hand, with little tuning; that is an empirical statement, not a theorem from this chapter.

## 3.12 Exercises

1. **(Concept)** Let $h(t) = e^t$ on $\mathbf{R}$. Compute $D_h(1, 0)$ and $D_h(0, 1)$ and explain, in terms of tangent lines, why they differ. Show that $h$ is 1-strongly convex with respect to $|\cdot|$ on $[0, 1]$ and check the resulting lower bound on both numbers.
2. **(Computation)** Let $h(x) = \tfrac12x^TQx$ with $Q = \operatorname{diag}(2, 8)$. Verify directly from the definition that $D_h(x, y) = \tfrac12\|x - y\|_Q^2$, compute $D_h\big((1, 1), (0, 2)\big)$, and check it against the bound $\tfrac{\lambda}{2}\|x - y\|_2^2$ with the best strong convexity constant $\lambda$ in $\ell_2$.
3. **(Computation)** The Burg entropy $h(x) = -\sum_i\log x_i$ on $x > 0$ generates the *Itakura–Saito divergence*. Derive $D_h(x, y) = \sum_i\big(x_i/y_i - \log(x_i/y_i) - 1\big)$, and compute $D_h(x, y)$ and $D_h(y, x)$ for $x = (1, 3)$, $y = (2, 1)$.
4. **(Proof)** (a) Show that $D_h(x, y) + D_h(y, x) = \big(\nabla h(x) - \nabla h(y)\big)^T(x - y)$. (b) Let $C = \{x \mid Ax = b\}$ be affine, and suppose $p = P_C^h(y)$ is a point where $h$ is differentiable. Prove that the Pythagorean inequality of Theorem 3.4 holds with equality: $D_h(x, y) = D_h(x, p) + D_h(p, y)$ for all $x \in C$.
5. **(Computation)** Let $y = (0.5, 1.5, 2)$. (a) Compute the KL projection $p_K$ and the Euclidean projection $p_E$ of $y$ onto $\Delta_3$. (b) With $x = (\tfrac13, \tfrac13, \tfrac13)$, compute both sides of the Pythagorean inequality for the generalized KL divergence and for $D(u, v) = \tfrac12\|u - v\|_2^2$. Which one is an equality, and why does that agree with Exercise 4?
6. **(Proof)** For negative entropy and $x \in \Delta_n$, prove $D_h(x, \mathbf{1}/n) = \log n - H(x)$, where $H(x) = -\sum_ix_i\log x_i$ is the Shannon entropy. Deduce $D_h(x, \mathbf{1}/n) \le \log n$ and find when equality holds.
7. **(Computation)** Run entropic mirror descent on the linear objective $f(x) = c^Tx$, $c = (1, 2, 3)$, over $\Delta_3$, from the centre with constant $\alpha = 1$. (a) Show that $x^{(k+1)}$ is proportional to $e^{-kc}$ (entrywise). (b) Compute $f(x^{(2)})$ and $f(x^{(3)})$ and a closed form for $f(x^{(k+1)}) - f^\star$. (c) What do Section 3.7's best step and guarantee give for horizon $k = 100$? Compare with what actually happens.
8. **(Computation)** For $n = 10^4$, compute how many iterations the entropic and the Euclidean guarantees need to certify $f_{\text{best}}^{(k)} - f^\star \le 0.01\,G_\infty$ on the simplex (best constant steps, start at the centre, $\|g\|_\infty \le G_\infty$, worst case $\|g\|_2 = \sqrt{n}G_\infty$). Taking the per-iteration cost of the entropic step as $n$ and of the Euclidean step as $n\log_2 n$, compare the total work.
9. **(Concept)** Consider $f(x) = \max_ix_i$ on $\Delta_n$. Show that every subgradient of $f$ can be taken to be a standard basis vector $e_j$, and compare the Euclidean and entropic guarantees for $n = 1000$. Which geometry wins, and what feature of the subgradients decides it?
10. **(Proof)** (Adapted from Problems 3.10(c) and 3.11(b).) Let $f$ be convex and differentiable on $\mathbf{R}^n$ with an $L$-Lipschitz gradient with respect to $\|\cdot\|$. Prove that if $s = \nabla f(x)$, then $f^\ast(s') \ge f^\ast(s) + x^T(s' - s) + \frac{1}{2L}\|s' - s\|_\ast^2$ for all $s'$, i.e. $f^\ast$ is $(1/L)$-strongly convex with respect to the dual norm.
11. **(Computation and proof)** Let $h(x) = \sum_ix_i\log x_i$ restricted to $\Delta_n$. (a) Show $(h + I_{\Delta_n})^\ast(\theta) = \log\sum_ie^{\theta_i}$ and that its gradient is the softmax $\sigma(\theta)_i = e^{\theta_i}/\sum_je^{\theta_j}$. Evaluate both at $\theta = (0, 1, 2)$. (b) Show that the Hessian satisfies $v^T\nabla^2(\log\textstyle\sum e^{\theta_i})v \le \|v\|_\infty^2$, which is the smoothness that Theorem 3.7 predicts. (c) Conclude that entropic mirror descent from the centre with constant step $\alpha$ satisfies $x^{(k+1)} = \sigma\big(-\alpha\sum_{i=1}^kg^{(i)}\big)$.
12. **(Proof)** (Adapted from Problem 3.12.) Mirror descent with nonincreasing steps $\alpha_1 \ge \cdots \ge \alpha_k$ satisfies $\sum_{i=1}^k\big[f(x^{(i)}) - f^\star\big] \le \frac{R^2}{2\alpha_k} + \sum_{i=1}^k\frac{\alpha_i}{2}\|g^{(i)}\|_\ast^2$ when $D_h(x^\star, x) \le \tfrac12R^2$ on $C$. (a) Show that for a fixed step, $\inf_{\alpha > 0}\big\{\frac{R^2}{2\alpha} + \frac{\alpha}{2}\sum_{i=1}^k\|g^{(i)}\|_\ast^2\big\} = R\big(\sum_{i=1}^k\|g^{(i)}\|_\ast^2\big)^{1/2}$. (b) Show that the greedy choice $\alpha_k = R/\big(\sum_{i=1}^k\|g^{(i)}\|_\ast^2\big)^{1/2}$ gives $\sum_{i=1}^k\big[f(x^{(i)}) - f^\star\big] \le \frac32R\big(\sum_{i=1}^k\|g^{(i)}\|_\ast^2\big)^{1/2}$. (c) If $\|g^{(i)}\|_\ast \le G$, what rate does this give for the average $\bar x^{(k)} = \frac1k\sum_ix^{(i)}$?
13. **(Proof and computation)** (a) Show that if $H = \operatorname{diag}(h)$ with $h > 0$ and $X = \{x \mid l \le x \le u\}$ is a box, then $\Pi_X^H(y)$ is obtained by clipping each coordinate of $y$ to $[l_j, u_j]$. (b) Show that this fails for nondiagonal $H$: with $H = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$, $X = [0, 1]^2$ and $y = (-1, 0.5)$, compare clipping with the point $(0, 0)$, and prove that $(0, 0)$ is the $H$-projection.
14. **(Computation)** Run two steps of AdaGrad with $\alpha = 1$ on $f(x) = 2|x_1 - 0.5| + |x_2 + 2|$ over the box $X = [-1, 1]^2$, from $x^{(1)} = (0, 0)$, using Exercise 13 for the projection. Report $x^{(2)}$, $x^{(3)}$ and the objective values, and identify $x^\star$ and $f^\star$.
15. **(Proof)** (a) Under the hypotheses of Theorem 3.12 with $\alpha = R_\infty/\sqrt2$, suppose $|g_j^{(i)}| \le G_j$ for all $i$, and that coordinate $j$ of the subgradient is nonzero in at most $m_j$ of the $k$ steps. Show $f_{\text{best}}^{(k)} - f^\star \le \frac{\sqrt2R_\infty}{k}\sum_jG_j\sqrt{m_j}$. (b) With $n = 1000$, $k = 10^4$, $G_j = 1$ and $m_j = 100$ for every $j$, compare this with the bound obtained by assuming every coordinate is active at every step. (c) For the cube of side $R_\infty$, prove that $\inf_{h > 0}\big\{R_\infty^2\sum_jh_j + \sum_js_{k,j}/h_j\big\} = 2R_\infty\|h_k\|_1$.
16. **(Computation)** Apply Adam (Section 3.11, with $\alpha = 0.1$, $\beta_1 = 0.9$, $\beta_2 = 0.999$, $\epsilon = 10^{-8}$) to $f(x) = 50x^2$ from $x_0 = 1$ for two steps. Then take one step of RMSProp in the slides' form ($\gamma = 0.9$, $\delta = 0$, $s_0 = 0$, step $x_1 = x_0 - \alpha g_0/\sqrt{s_1}$) from the same point. Explain the difference in the first step, and what happens to Adam's first step if $f$ is replaced by $f(x) = \tfrac12x^2$.
17. **(Application)** (Adapted from the robust regression example on the slides and Problem 3.13.) Minimize $f(x) = |a_1^Tx - b_1| + |a_2^Tx - b_2|$ over $\Delta_3$ with $a_1 = (1, 2, 0)$, $a_2 = (0, 1, 3)$, $b = (0.5, 2)$. (a) From $x^{(1)} = (\tfrac13, \tfrac13, \tfrac13)$ compute $f(x^{(1)})$ and the subgradient $g^{(1)} = \sum_i\operatorname{sign}(a_i^Tx^{(1)} - b_i)a_i$. (b) Take one entropic mirror descent step and one projected subgradient step, both with $\alpha = 0.5$, and evaluate $f$ at each. (c) Find $x^\star$ and $f^\star$.

### Solutions

> **Solution 3.1**
>
> Since $h' = h = e^t$: $D_h(1, 0) = e^1 - e^0 - e^0(1 - 0) = e - 2 \approx 0.7183$, and $D_h(0, 1) = e^0 - e^1 - e^1(0 - 1) = 1 - e + e = 1$.
>
> $D_h(1, 0)$ is the gap at $t = 1$ above the tangent at $0$, a line of slope 1; $D_h(0, 1)$ is the gap at $t = 0$ above the tangent at $1$, a line of slope $e$. The function curves more steeply near $t = 1$, so the tangent at 1 falls away faster as we move left, and the second gap is larger.
>
> On $[0, 1]$, $h''(t) = e^t \ge 1$. By Taylor's theorem with integral remainder, $D_h(x, y) = \int_0^1(1 - s)h''(y + s(x - y))(x - y)^2ds \ge (x - y)^2\int_0^1(1 - s)\,ds = \tfrac12(x - y)^2$, which is 1-strong convexity. For $|x - y| = 1$ the bound is $\tfrac12$, and indeed $0.7183 \ge 0.5$ and $1 \ge 0.5$.

> **Solution 3.2**
>
> $\nabla h(y) = Qy$, so $D_h(x, y) = \tfrac12x^TQx - \tfrac12y^TQy - y^TQ(x - y) = \tfrac12x^TQx - y^TQx + \tfrac12y^TQy = \tfrac12(x - y)^TQ(x - y)$, using symmetry of $Q$ to write $x^TQy = y^TQx$.
>
> With $x - y = (1, -1)$: $D_h = \tfrac12(2\cdot 1 + 8\cdot 1) = 5$. The best $\ell_2$ strong convexity constant is $\lambda_{\min}(Q) = 2$, giving the bound $\tfrac22\|(1, -1)\|_2^2 = 2 \le 5$. The bound is not tight here because $x - y$ is not an eigenvector for the smallest eigenvalue; for $x - y = (1, 0)$ it would be.

> **Solution 3.3**
>
> $\nabla h(y)_i = -1/y_i$. Then $D_h(x, y) = -\sum_i\log x_i + \sum_i\log y_i + \sum_i\frac{1}{y_i}(x_i - y_i) = \sum_i\big(\frac{x_i}{y_i} - \log\frac{x_i}{y_i} - 1\big)$.
>
> For $x = (1, 3)$, $y = (2, 1)$: the terms are $0.5 - \log 0.5 - 1 = 0.1931$ and $3 - \log 3 - 1 = 0.9014$, so $D_h(x, y) = 1.0945$.
>
> Reversed: $2 - \log 2 - 1 = 0.3069$ and $\tfrac13 - \log\tfrac13 - 1 = 0.4319$, so $D_h(y, x) = 0.7388$. Each term $u - \log u - 1$ is nonnegative (zero only at $u = 1$), so $D_h \ge 0$; it depends only on the ratios $x_i/y_i$, which is why this divergence is popular for comparing power spectra.

> **Solution 3.4**
>
> (a) Add the definitions: $D_h(x, y) + D_h(y, x) = [h(x) - h(y) - \nabla h(y)^T(x - y)] + [h(y) - h(x) - \nabla h(x)^T(y - x)] = (\nabla h(x) - \nabla h(y))^T(x - y)$. (Equivalently, the three-point identity with $z = x$, since $D_h(x, x) = 0$.)
>
> (b) Let $\psi(z) = D_h(z, y)$, minimized over the affine set $C$ at $p$. For any $x \in C$, both $p + t(x - p)$ and $p - t(x - p)$ lie in $C$ for every $t$ (and $h$ is finite there for small $|t|$, because $h$ is differentiable at $p$), because $A(p \pm t(x - p)) = b \pm t(b - b) = b$. So the one-sided condition $\nabla\psi(p)^T(x - p) \ge 0$ holds for both $x - p$ and $-(x - p)$, forcing $\nabla\psi(p)^T(x - p) = (\nabla h(p) - \nabla h(y))^T(x - p) = 0$. The three-point identity with $(x, p, y)$ then gives $D_h(x, y) = D_h(x, p) + D_h(p, y) + 0$.

> **Solution 3.5**
>
> (a) $\|y\|_1 = 4$, so $p_K = (0.125, 0.375, 0.5)$. For the Euclidean projection, sort: $u = (2, 1.5, 0.5)$. Test $j = 1$: $2 - (2 - 1)/1 = 1 > 0$. $j = 2$: $1.5 - (3.5 - 1)/2 = 0.25 > 0$. $j = 3$: $0.5 - (4 - 1)/3 = -0.5 < 0$. So $\rho = 2$, $\tau = 1.25$, and $p_E = (\max(-0.75, 0), 0.25, 0.75) = (0, 0.25, 0.75)$.
>
> (b) KL, with $D(u, v) = \sum_iu_i\log(u_i/v_i) - \sum_iu_i + \sum_iv_i$: $D(x, y) = \tfrac13\big(\log\tfrac23 + \log\tfrac29 + \log\tfrac16\big) - 1 + 4 = -1.2338 + 3 = 1.7662$. $D(x, p_K) = \tfrac13\big(\log\tfrac83 + \log\tfrac89 + \log\tfrac23\big) = 0.1525$. $D(p_K, y) = \sum_i p_{K,i}\log\tfrac14 - 1 + 4 = -1.3863 + 3 = 1.6137$. The sum $0.1525 + 1.6137 = 1.7662$ equals $D(x, y)$: equality.
>
> Euclidean: $x - y = (-\tfrac16, -\tfrac76, -\tfrac53)$, so $\tfrac12\|x - y\|^2 = \tfrac12\cdot\tfrac{150}{36} = 2.0833$. $x - p_E = (\tfrac13, \tfrac1{12}, -\tfrac5{12})$ gives $\tfrac12\cdot\tfrac{42}{144} = 0.1458$, and $p_E - y = (-0.5, -1.25, -1.25)$ gives $\tfrac12\cdot 3.375 = 1.6875$. The sum $1.8333 < 2.0833$: strict inequality.
>
> Why: the KL projection $p_K$ has all entries positive, so the sign constraints are inactive, and locally the constraint set is just the affine plane $\mathbf{1}^Tx = 1$; Exercise 4(b) applies and gives equality. The Euclidean projection sits on the face $x_1 = 0$, where the constraint $x_1 \ge 0$ is active, and the optimality condition is a strict inequality for points such as $x$ with $x_1 > 0$.

> **Solution 3.6**
>
> With $y = \mathbf{1}/n$ on the simplex, $D_h(x, y) = \sum_ix_i\log(x_i/(1/n)) = \sum_ix_i\log x_i + \log n\sum_ix_i = \log n - H(x)$. Each term $-x_i\log x_i$ is nonnegative for $x_i \in [0, 1]$ (with $0\log 0 = 0$), so $H(x) \ge 0$ and $D_h(x, \mathbf{1}/n) \le \log n$. Equality needs $H(x) = 0$, i.e. every $x_i \in \{0, 1\}$: $x$ is a vertex $e_j$. So the worst-case initial divergence $\log n$ is attained exactly when the solution is a vertex.

> **Solution 3.7**
>
> (a) Here $g^{(k)} = c$ at every step, so each step multiplies $x$ entrywise by $e^{-c}$ and renormalizes. Starting from the uniform vector, after $k$ steps $x^{(k+1)} \propto e^{-kc}$.
>
> (b) $x^{(2)} \propto (e^{-1}, e^{-2}, e^{-3}) = (0.3679, 0.1353, 0.0498)$, sum $0.5530$, so $x^{(2)} = (0.6652, 0.2447, 0.0900)$ and $f(x^{(2)}) = 0.6652 + 2(0.2447) + 3(0.0900) = 1.4248$. Next $x^{(3)} \propto (e^{-2}, e^{-4}, e^{-6})$, giving $(0.8668, 0.1173, 0.0159)$ and $f(x^{(3)}) = 1.1491$. Here $f^\star = 1$ at $e_1$, and $f(x^{(k+1)}) - 1 = \sum_i(c_i - 1)x_i = \frac{e^{-2k} + 2e^{-3k}}{e^{-k} + e^{-2k} + e^{-3k}} = \frac{e^{-k} + 2e^{-2k}}{1 + e^{-k} + e^{-2k}}$, which is $0.4248$ for $k = 1$ and $0.1491$ for $k = 2$, and decays like $e^{-k}$.
>
> (c) $G_\infty = 3$, so the best step is $\alpha = \sqrt{2\log 3}/(3\sqrt{100}) = 0.0494$ and the guarantee is $3\sqrt{2\log 3/100} = 0.4447$. With that small step, $x^{(k)} \propto e^{-(k - 1)\alpha c}$, so $f_{\text{best}}^{(100)} - f^\star = f(x^{(100)}) - 1 = (e^{-u} + 2e^{-2u})/(1 + e^{-u} + e^{-2u})$ with $u = 99\alpha = 4.892$, which is about $0.0076$, far below $0.4447$. The worst-case guarantee must cover nonsmooth problems with oscillating subgradients; a linear objective with a constant subgradient is the easiest case there is.

> **Solution 3.8**
>
> $\log 10^4 = 9.2103$, so the entropic method needs $k \ge 2\log n/\varepsilon^2 = 18.4207/10^{-4}$, i.e. $184{,}207$ iterations. The Euclidean method needs $k \ge (n - 1)/\varepsilon^2 = 9999/10^{-4} = 99{,}990{,}000$ iterations, about 543 times more.
>
> With the stated costs, entropic work is $184{,}207 \times 10^4 \approx 1.84\times 10^9$ and Euclidean work is $99{,}990{,}000 \times 10^4 \times \log_2 10^4 \approx 99{,}990{,}000 \times 10^4 \times 13.29 \approx 1.33\times 10^{13}$, a factor of about 7200.

> **Solution 3.9**
>
> $f$ is a maximum of the linear functions $x_j$, so the gradient $e_j$ of any active one ($x_j = \max_ix_i$) is a subgradient (Chapter 1, the rule for pointwise maxima). Then $\|g\|_2 = \|g\|_\infty = 1$: $G_2 = G_\infty = 1$.
>
> Euclidean guarantee: $R G_2/\sqrt{k} = \sqrt{1 - 1/n}/\sqrt{k} = 0.9995/\sqrt{k}$. Entropic: $\sqrt{2\log n}\,G_\infty/\sqrt{k} = \sqrt{2\log 1000}/\sqrt{k} = 3.7169/\sqrt{k}$. The Euclidean method has the better guarantee, by a factor 3.7. What decides it is the ratio $\|g\|_2/\|g\|_\infty$: it is $\sqrt{n}$ for dense subgradients (entropy wins) and 1 for one-hot subgradients (Euclidean wins). The entropic method always pays $\sqrt{2\log n}$ for its radius; it profits only if the subgradients would otherwise cost a factor larger than that.

> **Solution 3.10**
>
> Since $s = \nabla f(x)$, the Fenchel–Young equality gives $f^\ast(s) = s^Tx - f(x)$. For any $s'$ and any $y$, the definition of $f^\ast$ and Lemma 3.6 (applied to $f$) give
>
> $f^\ast(s') \ge s'^Ty - f(y) \ge s'^Ty - f(x) - s^T(y - x) - \tfrac{L}{2}\|y - x\|^2$.
>
> Write $y = x + d$. The right side is $s'^Tx - f(x) + (s' - s)^Td - \tfrac{L}{2}\|d\|^2 = f^\ast(s) + x^T(s' - s) + (s' - s)^Td - \tfrac{L}{2}\|d\|^2$.
>
> Now maximize over $d$. Pick a unit vector $u$ ($\|u\| = 1$) with $(s' - s)^Tu = \|s' - s\|_\ast$, which exists by the definition of the dual norm (the supremum over the compact unit sphere is attained), and set $d = tu$ with $t \ge 0$: the $d$-terms become $t\|s' - s\|_\ast - \tfrac{L}{2}t^2$, maximized at $t = \|s' - s\|_\ast/L$ with value $\frac{1}{2L}\|s' - s\|_\ast^2$. Hence $f^\ast(s') \ge f^\ast(s) + x^T(s' - s) + \frac{1}{2L}\|s' - s\|_\ast^2$, and since $x \in \partial f^\ast(s)$ this is $(1/L)$-strong convexity in $\|\cdot\|_\ast$.

> **Solution 3.11**
>
> (a) Maximize $\theta^Tx - \sum_ix_i\log x_i$ subject to $\mathbf{1}^Tx = 1$. Stationarity with multiplier $\mu$: $\theta_i - \log x_i - 1 - \mu = 0$, so $x_i \propto e^{\theta_i}$, i.e. $x = \sigma(\theta)$ (positive, so the sign constraints are inactive; the objective is concave, so this is the maximum). Then $\log x_i = \theta_i - \log Z$ with $Z = \sum_je^{\theta_j}$, and the value is $\sum_ix_i(\theta_i - \log x_i) = \sum_ix_i\log Z = \log Z$. By Theorem 3.7 the gradient is the maximizer, $\sigma(\theta)$. At $\theta = (0, 1, 2)$: $Z = 1 + e + e^2 = 11.1073$, $\log Z = 2.4076$, $\sigma(\theta) = (0.0900, 0.2447, 0.6652)$.
>
> (b) Differentiating $\sigma_i$ gives $\nabla^2 = \operatorname{diag}(p) - pp^T$ with $p = \sigma(\theta)$. So $v^T\nabla^2v = \sum_ip_iv_i^2 - (p^Tv)^2 \le \sum_ip_iv_i^2 \le \|v\|_\infty^2\sum_ip_i = \|v\|_\infty^2$. A Hessian bounded this way gives, by the integral argument of Lemma 3.6, $D \le \tfrac12\|\cdot\|_\infty^2$: 1-smoothness in $\ell_\infty$, the dual of $\ell_1$, matching Theorem 3.7 with $\lambda = 1$ (Pinsker).
>
> (c) From the update, $\log x^{(k+1)} = \log x^{(k)} - \alpha g^{(k)} - c_k\mathbf{1}$ for normalizing constants $c_k$. Summing from the centre, $\log x^{(k+1)} = -\alpha\sum_{i \le k}g^{(i)} + (\text{multiple of } \mathbf{1})$, and exponentiating and normalizing gives the softmax. (This is the coincidence of the two proofs noted in Section 3.7.)

> **Solution 3.12**
>
> (a) Let $S = \sum_i\|g^{(i)}\|_\ast^2$. If $S = 0$ the infimum is $0$ (let $\alpha \to \infty$), matching $R\sqrt S = 0$. Otherwise the function $\frac{R^2}{2\alpha} + \frac{\alpha S}{2}$ has derivative $-\frac{R^2}{2\alpha^2} + \frac S2$, zero at $\alpha = R/\sqrt S$, where its value is $\frac{R\sqrt S}{2} + \frac{R\sqrt S}{2} = R\sqrt S$. It is convex in $\alpha > 0$, so this is the minimum.
>
> (b) Write $S_i = \sum_{j \le i}\|g^{(j)}\|_\ast^2$, so $\alpha_i = R/\sqrt{S_i}$, which is nonincreasing because $S_i$ is nondecreasing; the bound applies. Its first term is $\frac{R^2}{2\alpha_k} = \frac R2\sqrt{S_k}$. The second is $\frac R2\sum_i\|g^{(i)}\|_\ast^2/\sqrt{S_i} \le \frac R2\cdot 2\sqrt{S_k} = R\sqrt{S_k}$ by Lemma 3.11 with $a_i = \|g^{(i)}\|_\ast^2$ (if the first few $g^{(i)}$ vanish, those steps contribute nothing and $\alpha_i$ may be set arbitrarily). Total: $\frac32R\sqrt{S_k}$. The greedy rule loses only a factor $\tfrac32$ against the best fixed step chosen in hindsight in (a).
>
> (c) $S_k \le kG^2$, so $\sum_i[f(x^{(i)}) - f^\star] \le \frac32RG\sqrt k$. By convexity $f(\bar x^{(k)}) \le \frac1k\sum_if(x^{(i)})$, so $f(\bar x^{(k)}) - f^\star \le \frac{3RG}{2\sqrt k}$: the $O(1/\sqrt k)$ rate, without knowing $G$ or $k$ in advance.

> **Solution 3.13**
>
> (a) $\|x - y\|_H^2 = \sum_jh_j(x_j - y_j)^2$ is a sum of terms each depending on one coordinate, and the box constraint is a product of intervals. So the problem splits into $n$ one-dimensional problems $\min_{l_j \le x_j \le u_j}h_j(x_j - y_j)^2$, each solved by the point of $[l_j, u_j]$ nearest $y_j$, i.e. clipping (the positive factor $h_j$ does not move the minimizer).
>
> (b) Clipping gives $(0, 0.5)$, with $d = (0, 0.5) - y = (1, 0)$ and $\|d\|_H^2 = 2$. The point $(0, 0)$ has $d = (1, -0.5)$ and $\|d\|_H^2 = 2(1) + 2(1)(-0.5) + 2(0.25) = 1.5 < 2$, so clipping is not the $H$-projection. To see that $(0, 0)$ is optimal, the gradient of $q(x) = (x - y)^TH(x - y)$ there is $2H(1, -0.5) = 2(1.5, 0) = (3, 0)$. Both coordinates sit at their lower bound 0, and the KKT condition for a lower bound is a nonnegative partial derivative: $3 \ge 0$ and $0 \ge 0$. Since $q$ is convex, KKT is sufficient, and $(0, 0)$ is the projection. The coupling term $2x_1x_2$ in $H$ makes the best $x_2$ depend on $x_1$, which coordinate-wise clipping ignores.

> **Solution 3.14**
>
> Subgradient: $g = (2\operatorname{sign}(x_1 - 0.5),\ \operatorname{sign}(x_2 + 2))$. On the box, $x_2 + 2 \ge 1 > 0$, so the second entry is always 1 and the best feasible $x_2$ is $-1$; the first term is minimized at $x_1 = 0.5$. So $x^\star = (0.5, -1)$ and $f^\star = 0 + 1 = 1$.
>
> *Step 1.* $f(0, 0) = 1 + 2 = 3$. $g^{(1)} = (-2, 1)$, $s_1 = (4, 1)$, $\sqrt{s_1} = (2, 1)$. Unprojected point $(0 + 1\cdot\tfrac22,\ 0 - 1\cdot\tfrac11) = (1, -1)$, inside the box, so $x^{(2)} = (1, -1)$ and $f = 2(0.5) + 1 = 2$.
>
> *Step 2.* $g^{(2)} = (2, 1)$, $s_2 = (8, 2)$, $\sqrt{s_2} = (2.8284, 1.4142)$. Unprojected point $(1 - \tfrac{2}{2.8284},\ -1 - \tfrac{1}{1.4142}) = (0.2929, -1.7071)$. Clipping (Exercise 13) gives $x^{(3)} = (0.2929, -1)$, with $f = 2(0.2071) + 1 = 1.4142$. Note that each coordinate's first step has length exactly $\alpha = 1$, the sign-like first step of AdaGrad, and the clipping keeps $x_2$ at its optimal value from then on.

> **Solution 3.15**
>
> (a) If coordinate $j$ is nonzero in at most $m_j$ steps, each of size at most $G_j$, then $s_{k,j} \le m_jG_j^2$, so $\|h_k\|_1 = \sum_j\sqrt{s_{k,j}} \le \sum_jG_j\sqrt{m_j}$. Substitute into $\sqrt2R_\infty\|h_k\|_1/k$.
>
> (b) Sparse bound: $\sum_j G_j\sqrt{m_j} = 1000\times 10 = 10^4$. Dense assumption ($m_j = k$): $1000\times 100 = 10^5$. The guarantee is ten times better; in general the improvement is $\sqrt{k/m_j}$ per coordinate.
>
> (c) The objective $\sum_j\big(R_\infty^2h_j + s_{k,j}/h_j\big)$ is separable. For $s_{k,j} > 0$, the term is minimized at $h_j = \sqrt{s_{k,j}}/R_\infty$ (derivative $R_\infty^2 - s_{k,j}/h_j^2 = 0$), with value $2R_\infty\sqrt{s_{k,j}}$. For $s_{k,j} = 0$ the infimum over $h_j > 0$ is $0 = 2R_\infty\sqrt{s_{k,j}}$. Summing gives $2R_\infty\|h_k\|_1$.

> **Solution 3.16**
>
> $f'(x) = 100x$. *Adam, step 1:* $g_1 = 100$, $m_1 = 0.1\times 100 = 10$, $v_1 = 0.001\times 10^4 = 10$, $\hat m_1 = 10/0.1 = 100$, $\hat v_1 = 10/0.001 = 10^4$, step $0.1\times 100/(100 + 10^{-8}) \approx 0.1$, so $x_1 \approx 0.9$.
>
> *Step 2:* $g_2 \approx 90$, $m_2 = 0.9\times 10 + 0.1\times 90 = 18$, $v_2 = 0.999\times 10 + 0.001\times 8100 = 18.09$, $\hat m_2 = 18/(1 - 0.81) = 94.737$, $\hat v_2 = 18.09/(1 - 0.998001) = 9049.5$, $\sqrt{\hat v_2} = 95.129$, step $0.1\times 94.737/95.129 = 0.09959$, so $x_2 \approx 0.8004$.
>
> *RMSProp:* $s_1 = 0.1\times 10^4 = 1000$, step $0.1\times 100/\sqrt{1000} = 0.3162$, so $x_1 = 0.6838$. Without bias correction the denominator $\sqrt{s_1} = \sqrt{1 - \gamma}\,|g_0|$ is too small by the factor $\sqrt{0.1}$, and the first step is $1/\sqrt{0.1} = 3.16$ times larger than $\alpha$. Adam's correction makes $\hat v_1 = g_1^2$ and $\hat m_1 = g_1$ exactly.
>
> For $f(x) = \tfrac12x^2$, $g_1 = 1$ and Adam's first step is $0.1\times 1/(1 + 10^{-8}) \approx 0.1$ again: the first step of Adam is $\alpha\operatorname{sign}(g_1)$ up to $\epsilon$, independent of the gradient's scale.

> **Solution 3.17**
>
> (a) $a_1^Tx^{(1)} = 1$ and $a_2^Tx^{(1)} = \tfrac43$, so $f(x^{(1)}) = |1 - 0.5| + |\tfrac43 - 2| = 0.5 + 0.6667 = 1.1667$. The signs are $+1$ and $-1$, so $g^{(1)} = a_1 - a_2 = (1, 1, -3)$.
>
> (b) *Entropic:* the factors $e^{-0.5g} = (e^{-0.5}, e^{-0.5}, e^{1.5}) \propto (1, 1, e^2)$, so $x^{(2)} = (1, 1, e^2)/(2 + e^2) = (0.1065, 0.1065, 0.7870)$. Then $a_1^Tx^{(2)} = 0.3195$ and $a_2^Tx^{(2)} = 2.4675$, so $f = 0.1805 + 0.4675 = 0.6479$. *Euclidean:* $x^{(1)} - 0.5g^{(1)} = (-\tfrac16, -\tfrac16, \tfrac{11}6)$; projecting (sort: $\tfrac{11}{6} - (\tfrac{11}{6} - 1) = 1 > 0$, then $-\tfrac16 - (\tfrac{10}{6} - 1)/2 < 0$, so $\rho = 1$, $\tau = \tfrac56$) gives $(0, 0, 1)$, with $f = |0 - 0.5| + |3 - 2| = 1.5$, worse than the start. The entropic step moved weight toward $x_3$ in proportion; the Euclidean step jumped to the vertex.
>
> (c) Try to make both residuals zero on the simplex: $x_1 + 2x_2 = 0.5$, $x_2 + 3x_3 = 2$, $x_1 + x_2 + x_3 = 1$. Subtracting the third from the first gives $x_2 - x_3 = -0.5$; substituting $x_2 = x_3 - 0.5$ into the second gives $4x_3 = 2.5$, so $x_3 = 0.625$, $x_2 = 0.125$, $x_1 = 0.25$. All are nonnegative, so $x^\star = (0.25, 0.125, 0.625)$ with $f^\star = 0$ (and $f \ge 0$ everywhere).

## 3.13 Summary

The projected subgradient method is a linear model plus a Euclidean proximity penalty, and its guarantee is written in Euclidean quantities. On sets such as the simplex in high dimension, the Euclidean subgradient bound $G_2$ can be $\sqrt n$ times larger than the coordinate-wise bound $G_\infty$, and the method pays for it. Mirror descent replaces the penalty by a Bregman divergence $D_h$ of a distance-generating function $h$, strongly convex with respect to a norm chosen to fit the set. The analysis then goes through verbatim, with the initial divergence in place of the initial distance and the dual norm of the subgradients in place of their Euclidean length. The two proofs (primal, via the three-point identity; dual, via the conjugate $h^\ast$) rest on the same fact: strong convexity of $h$ is smoothness of $h^\ast$.

Variable metric methods make the geometry adaptive. A positive definite matrix $H_k$ replaces the step length; the price of changing it shows up as an extra term in the bound, which vanishes if the metric only grows. AdaGrad picks the diagonal metric that would have been best in hindsight for the subgradients seen so far, and its guarantee is within a constant factor of that hindsight optimum. RMSProp and Adam replace AdaGrad's cumulative sums by exponential averages and add momentum; they track the current gradient scale, which helps on nonconvex training problems, but they lose the convex guarantees.

- Bregman divergence: $D_h(x, y) = h(x) - h(y) - \nabla h(y)^T(x - y)$; nonnegative, not symmetric; $\tfrac12\|x - y\|_2^2$ for $h = \tfrac12\|x\|_2^2$, KL for negative entropy.
- Three-point identity and Pythagorean theorem: $D_h(x, y) \ge D_h(x, P_C^h(y)) + D_h(P_C^h(y), y)$ for $x \in C$; equality for affine $C$.
- Mirror descent: $x^{(k+1)} = \operatorname{argmin}_{x \in C}\{\alpha_kg^{(k)T}x + D_h(x, x^{(k)})\}$, equivalently a step in the mirror space $\nabla h(x)$ followed by a Bregman projection.
- Guarantee: $\sum_i\alpha_i[f(x^{(i)}) - f^\star] \le D_h(x^\star, x^{(1)}) + \frac{1}{2\lambda}\sum_i\alpha_i^2\|g^{(i)}\|_\ast^2$, giving $R_hG/\sqrt k$ with the best fixed-horizon step.
- Entropy on the simplex: multiplicative update with renormalization, rate $G_\infty\sqrt{2\log n/k}$ versus $G_\infty\sqrt{(n - 1)/k}$ for the Euclidean method with dense subgradients.
- Spectrahedron: $X_{t+1} \propto \exp(\log X_t - \alpha_t\nabla f(X_t))$.
- Strongly convex $f$ on $C$ makes $(f + I_C)^\ast$ smooth with constant $1/\lambda$ in the dual norm, and smoothness of $f$ makes $f^\ast$ strongly convex.
- Variable metric: $x^{(k+1)} = \Pi_X^{H_k}(x^{(k)} - H_k^{-1}g^{(k)})$, with the bound of Theorem 3.10.
- AdaGrad: $H_k = \frac1\alpha\operatorname{diag}(\sum_i g^{(i)2})^{1/2}$; bound $\big(\frac\alpha k + \frac{R_\infty^2}{2k\alpha}\big)\|h_k\|_1$; invariant to per-coordinate rescaling of the subgradients; still sensitive to $\alpha$.
- Momentum, RMSProp and Adam: exponential averages of gradients and squared gradients, with Adam's bias correction $1/(1 - \beta^t)$.

## Sources

- Stanford EE364b, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/). The lecture list places "Mirror descent and variable metric methods" and "From Adagrad to Adam" after the stochastic subgradient method.
- S. Boyd, J. Duchi and M. Pilanci, *Mirror Descent and Variable Metric Methods*, EE364b lecture slides (dated April 24, 2019): projected subgradient rate and motivation (slides 2–3), Bregman divergence, strong convexity, Pythagorean theorem (4–7), mirror descent update and its simplified forms (8–11), guarantees (12, 23), standard setups, negative entropy, robust regression example and spectrahedron (13–19), the analysis through the mirror (20–22), variable metric methods and their analysis (24–29), AdaGrad, its motivation, convergence and the classification experiment (30–35). Used throughout Sections 3.1–3.10.
- M. Pilanci, *Convex Optimization for Neural Networks*, EE364b lecture slides, pages on other optimization methods: SGD with momentum, diagonal Hessian approximations, AdaGrad with $\delta$, RMSProp, Adam, Gauss–Newton and Jacobian approximations. Used in Sections 3.10–3.11.
- EE364b exercises: Problems 3.10 and 3.11 (strong convexity and smoothness duality) for Section 3.6 and Exercise 10 (adapted); Problem 3.12 (mirror descent and adaptive step sizes) for Exercise 12 (adapted) and Lemma 3.11; Problem 3.13 (high-dimensional problems, mirror descent versus gradient descent) for Section 3.8 and Exercise 17 (adapted); Problems 1.9 and 1.10 (conjugacy and subgradients; unique subgradients) used in the proof of Theorem 3.7.
- All other worked examples, exercises, the hashed robust-regression instance of Section 3.8 and its numbers are original to this book and are recomputed by the chapter's verification script.
- Supplementary (beyond the course): A. Nemirovski and D. Yudin, *Problem Complexity and Method Efficiency in Optimization*, Wiley, 1983 (the origin of mirror descent, cited on the slides). A. Beck and M. Teboulle, "Mirror descent and nonlinear projected subgradient methods for convex optimization", *Operations Research Letters* 31 (2003), for the primal proof style of Section 3.7. J. Duchi, E. Hazan and Y. Singer, "Adaptive subgradient methods for online learning and stochastic optimization", *Journal of Machine Learning Research* 12 (2011). T. Tieleman and G. Hinton, RMSProp, Lecture 6.5 of *Neural Networks for Machine Learning* (Coursera, 2012). D. Kingma and J. Ba, "Adam: a method for stochastic optimization", ICLR 2015 (source of the Adam equations in Section 3.11). S. Reddi, S. Kale and S. Kumar, "On the convergence of Adam and beyond", ICLR 2018. J. Martens and R. Grosse, "Optimizing neural networks with Kronecker-factored approximate curvature", ICML 2015.
