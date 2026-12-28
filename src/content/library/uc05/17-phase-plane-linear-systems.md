## 17.1 Seeing every solution at once

Two competing firms each decide how much to spend on advertising. If one raises its budget, the other feels pressure to follow; if a firm overspends, its own accountants pull it back. Write $x$ and $y$ for the two budgets, measured as departures from their normal levels, so that $(0,0)$ means "both firms spend what they normally spend". A first model is a linear system with constant coefficients,

$$
\begin{aligned}
x' &= -x + 2y\\
y' &= \phantom{-x + {}} -3y .
\end{aligned}
$$

(Lecture 27 of the 2006 18.03 series uses a model of this kind, a rivalry between two states that both advertise for tourists, to introduce the sketching of solutions.) The method of Chapter 16 solves this system completely: the eigenvalues are $-1$ and $-3$, and every solution is a combination of $e^{-t}$ and $e^{-3t}$ times fixed vectors. But a formula is not an answer to the question a manager or an engineer actually asks: *what happens to the budgets in the long run, and does the answer depend on how the competition started?*

For a fixed pair of formulas you could plot $x(t)$ and $y(t)$ for a few starting values. A better idea is to stop plotting against time. A solution is a pair $(x(t), y(t))$, and a pair of numbers is a *point in a plane*. As $t$ increases the point moves. If we draw the path of that point, and the paths for many different starting points, we get a single picture that contains every solution at once, with time recorded only as the direction of the arrows. This picture is the **phase portrait**, and the plane it lives in is the **phase plane**.

This chapter is about reading and drawing phase portraits of the system $\mathbf{x}' = A\mathbf{x}$, where $A$ is a constant 2 by 2 matrix. The central discovery, which the course packages in the **trace-determinant diagram**, is that, apart from a few borderline cases, the entire shape of the portrait (saddle, node, spiral, centre) and the question of stability are decided by just two numbers computed from $A$: its trace $T = a + d$ and its determinant $D = ad - bc$. By the end you will be able to look at a 2 by 2 matrix, compute two numbers, and say what every solution does.

This chapter follows Session 34 of 18.03SC: the notes on the phase plane, on sketching the basic and the general linear systems, and on the trace-determinant diagram, the portrait gallery appendix, the Linear Phase Portraits applets, and Problem Set 9.

## 17.2 The phase plane

### From a second-order equation to a plane

Chapter 7 studied the damped oscillator $x'' + bx' + kx = 0$. A solution $x(t)$ is a function of time, and its graph tells you the position at every moment. But the future of the motion is not determined by the position alone: a mass at $x = 0$ may be at rest or flying through the equilibrium. What determines the future is the pair (position, velocity). Writing $y = x'$ turns the one second-order equation into two first-order equations,

$$
\begin{aligned}
x' &= y\\
y' &= -kx - by ,
\end{aligned}
$$

and the pair $(x, y)$ is a point in the **position-velocity plane**. Everything that follows applies to any 2 by 2 linear system; the oscillator is one important special case, and we will return to it in Section 17.7.

### Definitions and notation

The systems we study have the form

$$
\begin{aligned}
x' &= ax + by\\
y' &= cx + dy
\end{aligned}
\qquad\Longleftrightarrow\qquad
\mathbf{x}' = A\mathbf{x}, \quad A = \begin{bmatrix} a & b\\ c & d\end{bmatrix},
\tag{17.1}
$$

where $a, b, c, d$ are constants, $\mathbf{x} = (x, y)$ is the column vector of the two unknown functions, and the prime means $d/dt$. There is no $t$ on the right-hand side: the rule for how the point moves depends only on where the point is. Such a system is called **autonomous**.

A solution is a vector function $\mathbf{x}(t) = (x(t), y(t))$. By the usual picture of a moving point, the equations $x = x(t)$, $y = y(t)$ say where the point $(x, y)$ is in the plane at time $t$.

> **Definitions (Session 34, The Phase Plane)**
>
> - The $xy$-plane, regarded as the home of the solutions of (17.1), is the **phase plane**.
> - The curve traced by the moving point $(x(t), y(t))$ is the **trajectory** of that solution. An arrow marks the direction of increasing time.
> - A **phase portrait** is a collection of enough trajectories to show the qualitative behaviour of all solutions.
> - A **critical point** (or equilibrium point) is a point $(x_0, y_0)$ where both derivatives are zero, that is $A(x_0, y_0)^T = (0, 0)^T$. Equivalently, the constant functions $x = x_0$, $y = y_0$ form a solution.

The right-hand side of (17.1) also tells us the *velocity* of the moving point when it passes through $(x, y)$: it is the vector $A\mathbf{x}$, whatever the solution. Attaching to every point $(x, y)$ the arrow $A\mathbf{x}$ gives the **velocity field** of the system. A trajectory is a curve that is tangent to the velocity field at each of its points, with the point travelling at the speed the field prescribes. This is the same picture as the direction fields of Chapter 1, except that now the field is a field of *vectors* (with lengths, hence speeds) rather than slopes.

Every linear system $\mathbf{x}' = A\mathbf{x}$ has a critical point at the origin, because $A\mathbf{0} = \mathbf{0}$. If $A$ is invertible, the equation $A\mathbf{x}_0 = \mathbf{0}$ has only the solution $\mathbf{x}_0 = \mathbf{0}$, so the origin is then the only critical point. If $\det A = 0$, the equation has non-zero solutions too: there is a whole line of critical points (Section 17.8), or, when $A$ is the zero matrix, every point of the plane is a critical point. The course organises the classification of linear systems by what trajectories do near their critical points.

### A first portrait: the circle

Take $A = \begin{bmatrix} 0 & 1\\ -1 & 0\end{bmatrix}$, that is $x' = y$, $y' = -x$. This is the oscillator $x'' = -x$ with $k = 1$, $b = 0$. One solution is $x(t) = \cos t$, $y(t) = -\sin t$: indeed $x' = -\sin t = y$ and $y' = -\cos t = -x$. At $t = 0$ the point is at $(1, 0)$; at $t = \pi/2$ it is at $(0, -1)$; at $t = \pi$ at $(-1, 0)$; at $t = 3\pi/2$ at $(0, 1)$. The trajectory is the unit circle, travelled clockwise. The velocity at $(1, 0)$ is $A(1, 0)^T = (0, -1)$: straight down, as it should be for a point moving clockwise at the right-hand end of the circle.

The figure shows the same solution in two ways: as a trajectory in the phase plane with the velocity field, and as two ordinary graphs against time. The marked points correspond one to one. Notice what the phase portrait forgets (the exact clock times) and what it keeps (the shape of the path and its direction).

<!-- visual:f17-1 -->

### The sketching principle

> **Sketching principle (Session 34, The Phase Plane)**
>
> Two different trajectories of $\mathbf{x}' = A\mathbf{x}$ never intersect.

This is why a phase portrait is readable: the plane is filled with curves that do not cross, like the streamlines of a steady flow. It is also the reason that a trajectory can approach the critical point but never reach it in finite time.

**Why it holds.** The course states the principle. Here is the reason, which uses two facts. First, *time shifts of solutions are solutions*: if $\mathbf{z}(t)$ solves (17.1) and $\tau$ is any constant, then $\mathbf{w}(t) = \mathbf{z}(t + \tau)$ also solves it, because $\mathbf{w}'(t) = \mathbf{z}'(t + \tau) = A\mathbf{z}(t + \tau) = A\mathbf{w}(t)$. This is where "autonomous" is used: the coefficients do not change with time, so shifting the clock does not matter. Second, the **existence and uniqueness theorem** for linear systems (the course notes include it for Session 35, and Chapter 18 returns to it): through a given point at a given time there passes exactly one solution.

Now suppose two solutions $\mathbf{x}(t)$ and $\mathbf{z}(t)$ have trajectories that meet at a point $P$, with $\mathbf{x}(t_1) = P$ and $\mathbf{z}(t_2) = P$. Shift $\mathbf{z}$ to $\mathbf{w}(t) = \mathbf{z}(t + t_2 - t_1)$. Then $\mathbf{w}$ is a solution and $\mathbf{w}(t_1) = \mathbf{z}(t_2) = P = \mathbf{x}(t_1)$. By uniqueness, $\mathbf{w} = \mathbf{x}$ for all $t$. So the two solutions trace *the same curve*: two trajectories that touch are the same trajectory. $\blacksquare$

The argument also shows that the same trajectory belongs to infinitely many solutions (all the time shifts). For the circle above, $(\cos t, -\sin t)$ and $(\cos(t + \pi/2), -\sin(t + \pi/2)) = (-\sin t, -\cos t)$ are different solutions with the same trajectory. Because the origin is itself a solution, no other trajectory can pass through it: it would then coincide with the origin. This is the exact meaning of "approaches the origin but never reaches it".

## 17.3 Sketching the five basic portraits

The cleanest way to learn the shapes is to look at five systems whose solutions we can write down. The five examples below are the ones used in the course's note on the basic linear systems. In each case we read off the general solution, single out a few simple solutions whose trajectories are easy, and then fill in the rest by continuity, because trajectories cannot cross.

### Example 1: the saddle

$$
x' = y,\quad y' = x, \qquad A = \begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}.
$$

The characteristic equation is $\lambda^2 - 1 = 0$, so $\lambda = \pm 1$, with eigenvectors $(1, 1)$ for $\lambda = 1$ and $(1, -1)$ for $\lambda = -1$. The general solution is

$$
\mathbf{x} = c_1\begin{bmatrix}1\\1\end{bmatrix}e^{t} + c_2\begin{bmatrix}1\\-1\end{bmatrix}e^{-t}.
$$

Set one constant to zero and the other to $\pm 1$. The solution $(1, 1)e^t$ is at $(1, 1)$ when $t = 0$; as $t$ increases the factor $e^t$ grows and the point runs *outward* along the line $y = x$; as $t$ decreases through negative values the point slides *inward* towards the origin, never reaching it. The trajectory is therefore the open ray $y = x$ in the first quadrant, with an outward arrow. In the same way $-(1,1)e^t$ gives the ray in the third quadrant (outward), while $\pm(1, -1)e^{-t}$ give the rays along $y = -x$ with *inward* arrows. These four rays and the origin itself are five trajectories, and no two of them meet.

For the other solutions write $x = c_1e^t + c_2e^{-t}$, $y = c_1e^t - c_2e^{-t}$. Then

$$
x^2 - y^2 = (c_1e^t + c_2e^{-t})^2 - (c_1e^t - c_2e^{-t})^2 = 4c_1c_2 ,
$$

a constant along each trajectory: the trajectories are hyperbolas $x^2 - y^2 = \text{const}$, with the diagonals as asymptotes. The arrows on the hyperbolas must agree with the arrows on the rays they run alongside (nearby trajectories point in similar directions), which fixes them: the picture is a flow that comes in along the line $y = -x$ and goes out along the line $y = x$. A portrait of this type is an **unstable saddle**. Unstable, because most trajectories go off to infinity as $t$ increases. The exceptions are exactly the three trajectories with $c_1 = 0$: the origin and the two inward rays on $y = -x$. Saddle, because the curves resemble the level curves of a saddle-shaped surface.

### Example 2: the sink node

$$
x' = -x,\quad y' = -2y, \qquad \mathbf{x} = c_1\begin{bmatrix}1\\0\end{bmatrix}e^{-t} + c_2\begin{bmatrix}0\\1\end{bmatrix}e^{-2t}.
$$

The system is decoupled, so the solution is immediate: $x = c_1e^{-t}$ and $y = c_2e^{-2t}$. Eliminating $t$: $e^{-t} = x/c_1$, so $y = c_2(x/c_1)^2$, that is $y = Cx^2$ with $C = c_2/c_1^2$. The trajectories are parabolas through the origin. The four special solutions $\pm(1, 0)e^{-t}$ and $\pm(0, 1)e^{-2t}$ run along the four half-axes, always inward. Putting inward arrows on the parabolas gives a picture called an **asymptotically stable node**, or **sink node**. The word *node* is used when the trajectories have a roughly parabolic shape (or, exceptionally, are rays); *sink* and *asymptotically stable* mean that every trajectory approaches the critical point as $t \to \infty$.

### Example 3: the source node

$$
x' = x,\quad y' = 2y .
$$

The equations $dy/dx = (y')/(x') = 2y/x$ are the same as for Example 2, so the trajectories are the same parabolas. The only difference is that all exponents are now positive, and every trajectory is traversed *away from* the origin. This is an **unstable node**, or **source node**.

### Example 4: the centre

$$
x' = y,\quad y' = -x, \qquad \mathbf{x} = c_1\begin{bmatrix}\sin t\\ \cos t\end{bmatrix} + c_2\begin{bmatrix}\cos t\\ -\sin t\end{bmatrix}.
$$

Here the eigenvalues are $\pm i$. A different route to the trajectories is to divide the two equations: $dy/dx = y'/x' = -x/y$, a separable equation. Cross-multiplying, $y\,dy = -x\,dx$, which integrates to $x^2 + y^2 = c$: circles about the origin. To find the direction of motion we do not need to examine the formula for the solution. A *single* vector of the velocity field settles it: at $(1, 0)$ the velocity is $A(1, 0)^T = (0, -1)$, pointing down, so the motion is clockwise everywhere (the direction cannot change between circles, since nearby trajectories must run alongside each other).

The portrait is a **stable centre**. *Stable* means that each trajectory stays inside some circle about the critical point for all time. It is not *asymptotically* stable, because no trajectory (other than the origin) approaches the origin. The word *centre* describes the geometry, and is also used when the closed curves are ellipses rather than circles.

### Example 5: the spiral

$$
x' = -x + y,\quad y' = -x - y, \qquad A = \begin{bmatrix}-1 & 1\\ -1 & -1\end{bmatrix}, \qquad \mathbf{x} = c_1e^{-t}\begin{bmatrix}\sin t\\ \cos t\end{bmatrix} + c_2e^{-t}\begin{bmatrix}\cos t\\ -\sin t\end{bmatrix}.
$$

The eigenvalues are $-1 \pm i$. The solutions are those of Example 4 multiplied by $e^{-t}$. The tip of a rotating origin vector sweeps round at a constant angular rate while its length shrinks exponentially to zero: the trajectories spiral *in* towards the origin. This pattern is an **asymptotically stable spiral**, or **sink spiral** (older books say *focus*). To get the direction of rotation use one velocity vector: at $(1, 0)$ the velocity is $A(1, 0)^T = (-1, -1)$. The point at the right-hand end of the pattern is moving down, so the rotation is clockwise. For the system $x' = x + y$, $y' = -x + y$ the eigenvalues are $1 \pm i$, the factor $e^{t}$ replaces $e^{-t}$, and the trajectories spiral outward: an **unstable spiral** or **source spiral**.

The figure collects all five portraits. Check the following in it: where the arrows point on each rays-and-curves picture, and that curves from different starting points never cross.

<!-- visual:f17-2 -->

> **Key idea: the portrait is the eigenvalues, drawn**
>
> In all five examples the picture is fixed by the eigenvalues $\lambda$. Real eigenvalues of opposite sign give a saddle; real eigenvalues of the same sign give a node; purely imaginary eigenvalues give a centre; complex eigenvalues $a \pm bi$ with $a \ne 0$ give a spiral. The sign of the real part decides inward or outward.

The next sections turn this observation into a complete procedure.
## 17.4 Sketching a general system from its eigenvectors

The five examples had special matrices. For a general real 2 by 2 matrix $A$ the geometry is the same, but the axes of the picture are the eigenvector directions rather than the coordinate axes. The course's note on more general systems goes through the cases; we follow it, with the reasoning spelled out.

### Real distinct eigenvalues: the straight-line solutions

Suppose $A$ has real eigenvalues $\lambda_1 \ne \lambda_2$ with eigenvectors $\boldsymbol\alpha_1$, $\boldsymbol\alpha_2$. The general solution is

$$
\mathbf{x}(t) = c_1\boldsymbol\alpha_1 e^{\lambda_1 t} + c_2\boldsymbol\alpha_2 e^{\lambda_2 t}.
\tag{17.2}
$$

Take $c_2 = 0$, $c_1 = \pm 1$. Then $\mathbf{x}(t) = \pm\boldsymbol\alpha_1 e^{\lambda_1 t}$ is a *scalar multiple of one fixed vector*. The scalar $e^{\lambda_1 t}$ is always positive; it increases from $0$ to $\infty$ as $t$ runs from $-\infty$ to $\infty$ if $\lambda_1 > 0$, and decreases from $\infty$ to $0$ if $\lambda_1 < 0$. So the tip of the vector moves along the ray from the origin in the direction of $\pm\boldsymbol\alpha_1$: **outward** if $\lambda_1 > 0$, **inward** if $\lambda_1 < 0$, and in either case it never reaches the origin in finite time. The same holds for $\boldsymbol\alpha_2$. Therefore:

> **Key idea: eigenvector rays**
>
> Each real eigenvector $\boldsymbol\alpha$ with eigenvalue $\lambda \ne 0$ contributes two trajectories, the two open rays along $\pm\boldsymbol\alpha$. The arrows point outward if $\lambda > 0$ and inward if $\lambda < 0$.

These four rays (two lines through the origin, the **eigenlines**) are the skeleton of the portrait. Every other trajectory is a curve (17.2) with both $c_1, c_2$ non-zero, drawn in the four sectors between the rays, and it cannot cross a ray.

**Case 1: saddle, $\lambda_1 > 0 > \lambda_2$.** One eigenline is traversed outwards and the other inwards. Nearby trajectories come in close to the incoming line, turn near the origin, and leave close to the outgoing line: they look like hyperbolas, and the eigenlines are their asymptotes. (In Example 1 they were exactly hyperbolas; in general they are not.)

**Case 2: sink node, $\lambda_1 < \lambda_2 < 0$.** All four rays point inward. The remaining trajectories are parabola-like curves entering the origin. The rays do not tell us which ray a curve is tangent to as it enters. The following principle does.

> **Node-sketching principle (Session 34)**
>
> Near the origin the trajectories follow the eigenline of the eigenvalue *nearer to zero*. Far from the origin they run roughly parallel to the eigenline of the eigenvalue *farther from zero*.

You should not memorise this, but understand the argument, which is used constantly in science and engineering. Take $\lambda_1 < \lambda_2 < 0$. Every solution approaches the origin as $t \to \infty$, so "near the origin" means $t \gg 1$ (large positive), and "far from the origin" means $t \ll -1$ (large negative). Divide the two terms of (17.2) by each other: their ratio is

$$
\frac{e^{\lambda_1 t}}{e^{\lambda_2 t}} = e^{(\lambda_1 - \lambda_2)t}, \qquad \lambda_1 - \lambda_2 < 0 .
$$

For $t \gg 1$ this ratio is close to $0$, so the $\lambda_1$ term is negligible and $\mathbf{x}(t) \approx c_2\boldsymbol\alpha_2 e^{\lambda_2 t}$: the point follows the eigenline of $\lambda_2$, the one nearer to zero. For $t \ll -1$ the ratio is huge, the $\lambda_1$ term dominates, and $\mathbf{x}(t) \approx c_1\boldsymbol\alpha_1 e^{\lambda_1 t}$: the point is far from the origin, and both its direction from the origin and its velocity $\mathbf{x}'(t) = c_1\lambda_1\boldsymbol\alpha_1e^{\lambda_1 t} + c_2\lambda_2\boldsymbol\alpha_2e^{\lambda_2 t}$ point almost along $\pm\boldsymbol\alpha_1$, the eigenline of $\lambda_1$, the one farther from zero. (The trajectory runs *parallel* to that eigenline; it need not come close to the line itself.) The dominant term wins in both regimes, and the exceptions are exactly the trajectories with $c_2 = 0$ (which sit on the fast eigenline throughout) or $c_1 = 0$.

**Case 3: source node, $\lambda_1 > \lambda_2 > 0$.** All four rays point outward and the same principle applies (now "near the origin" means $t \ll -1$ and "far" means $t \gg 1$): trajectories leave the origin tangent to the slow eigenline (nearer to zero) and bend towards the direction of the fast one.

> **Worked example 17.1: a sink node with its eigenlines**
>
> Sketch the portrait of $\mathbf{x}' = A\mathbf{x}$ with $A = \begin{bmatrix} -5 & 2\\ 2 & -2\end{bmatrix}$.
>
> The trace is $T = -7$ and the determinant is $D = 10 - 4 = 6$. The characteristic equation $\lambda^2 + 7\lambda + 6 = (\lambda + 1)(\lambda + 6) = 0$ gives $\lambda = -1$ and $\lambda = -6$.
>
> For $\lambda = -1$: $A + I = \begin{bmatrix}-4 & 2\\ 2 & -1\end{bmatrix}$, and $-4u + 2v = 0$ gives $v = 2u$, so $\boldsymbol\alpha_1 = (1, 2)$. For $\lambda = -6$: $A + 6I = \begin{bmatrix}1 & 2\\ 2 & 4\end{bmatrix}$ and $u + 2v = 0$ gives $\boldsymbol\alpha_2 = (2, -1)$. Check: $A(1, 2)^T = (-5 + 4, 2 - 4)^T = (-1, -2)^T = -1\cdot(1, 2)^T$. And $A(2, -1)^T = (-12, 6)^T = -6\cdot(2, -1)^T$.
>
> Both eigenvalues are negative, so this is a sink node: stable, and every trajectory goes to the origin. The general solution is $\mathbf{x} = c_1(1, 2)e^{-t} + c_2(2, -1)e^{-6t}$. The slow eigenvalue is $-1$, so near the origin the trajectories are tangent to the line through $(1, 2)$; far out they are parallel to the line through $(2, -1)$.
>
> Numerical check with $c_1 = c_2 = 1$. At $t = 1$ the point is $e^{-1}(1, 2) + e^{-6}(2, -1) \approx (0.3728, 0.7333)$, with slope $y/x \approx 1.967$, almost the slope $2$ of the slow eigenline. At $t = -1$ the point is $e(1, 2) + e^{6}(2, -1) \approx (809.6, -398.0)$, with slope $\approx -0.492$, almost the slope $-1/2$ of the fast eigenline.

The figure shows exactly this system: the two eigenlines, a few trajectories, and the way each trajectory bends from one eigenline to the other.

<!-- visual:f17-3 -->

### Centres and spirals: complex eigenvalues

If the eigenvalues are $a \pm bi$ with $b > 0$, the general real solution has the form

$$
\mathbf{x}(t) = e^{at}\big(\mathbf{c}_1\cos bt + \mathbf{c}_2\sin bt\big), \qquad \mathbf{c}_1, \mathbf{c}_2 \text{ constant vectors}.
\tag{17.3}
$$

**Case 4: centre, $a = 0$.** There is no exponential factor, so every solution is periodic with period $2\pi/b$, and the moving point retraces its path every $2\pi/b$ units of time. The trajectories are closed curves; in fact they are ellipses (a centre always has $T = 0$, since the eigenvalues $\pm bi$ add to zero, and Exercise 11 proves the ellipse property for every such matrix). The ellipses do not have the vectors $\mathbf{c}_i$ as axes, so we do not try to draw them accurately. What we need is the direction (clockwise or counterclockwise) and the shape (a closed loop around the origin). The centre is *stable*: each trajectory stays in a circle about the origin for all time. It is not asymptotically stable.

**Case 5: spiral, $a \neq 0$.** The solutions (17.3) are the periodic solutions multiplied by $e^{at}$. The point goes round and round, but the distance from the origin shrinks steadily if $a < 0$ (asymptotically stable or sink spiral) and grows steadily if $a > 0$ (unstable or source spiral). There is a precise statement: because $\cos$ and $\sin$ have period $2\pi/b$, formula (17.3) gives

$$
\mathbf{x}\!\left(t + \tfrac{2\pi}{b}\right) = e^{2\pi a/b}\,\mathbf{x}(t).
\tag{17.4}
$$

After one full turn, the point is on the same ray from the origin as before, with its distance multiplied by the constant factor $e^{2\pi a/b}$. This factor measures how tightly the spiral winds.

> **Worked example 17.2: an unstable spiral**
>
> Sketch $\mathbf{x}' = A\mathbf{x}$ for $A = \begin{bmatrix}1 & -4\\ 2 & 1\end{bmatrix}$.
>
> $T = 2$, $D = 1 + 8 = 9$, and the characteristic equation $\lambda^2 - 2\lambda + 9 = 0$ gives $\lambda = 1 \pm \sqrt{1 - 9} = 1 \pm 2\sqrt{2}\,i$. So $a = 1 > 0$ and $b = 2\sqrt2$: an unstable spiral.
>
> Direction: the velocity at $(1, 0)$ is $A(1, 0)^T = (1, 2)$, so the point heads up and to the right. At $(0, 1)$ it is $A(0, 1)^T = (-4, 1)$, heading left. A point moving up at the right-hand end and left at the top is turning counterclockwise.
>
> Winding: one turn takes $2\pi/b = 2\pi/(2\sqrt2) = \pi/\sqrt2 \approx 2.221$ time units, and by (17.4) multiplies the distance from the origin by $e^{\pi/\sqrt2} \approx 9.22$. So the spiral opens out quickly: a turn that starts at distance $1$ from the origin ends at distance about $9.2$.

### The direction of rotation can be read off from one entry

In both examples above we determined the direction from a single velocity vector. For a general matrix $A = \begin{bmatrix}a & b\\ c & d\end{bmatrix}$ there is a rule that needs only one entry. (A warning about letters: in this subsection, and whenever the rule names "the entry $c$", the letters $a, b, c, d$ are the *entries of $A$*. They are not the real part $a$ and imaginary part $b$ of the eigenvalues $a \pm bi$ used in (17.3) and (17.4); the two uses are unrelated.) Let the point be at distance $r$ from the origin at polar angle $\theta$, so $x = r\cos\theta$, $y = r\sin\theta$. Differentiating $\tan\theta = y/x$ gives the angular speed

$$
\theta' = \frac{x y' - y x'}{x^2 + y^2}.
$$

Substituting $x' = ax + by$ and $y' = cx + dy$, the numerator is

$$
xy' - yx' = x(cx + dy) - y(ax + by) = cx^2 + (d - a)xy - by^2 =: Q(x, y).
\tag{17.5}
$$

The quadratic form $Q$ has discriminant $(d - a)^2 + 4bc = (a + d)^2 - 4(ad - bc) = T^2 - 4D$. When the eigenvalues are complex, $T^2 - 4D < 0$, so $Q$ never vanishes except at the origin; it has the same sign everywhere. Its value at $(1, 0)$ is $c$. Hence, for a **centre or a spiral**:

> **Rotation rule.** If $c > 0$ the rotation is counterclockwise; if $c < 0$ it is clockwise. (The entry $c$ is non-zero automatically, since $c = 0$ would make the eigenvalues real.)

This is the rule the problem-solving video states in words: the sign of the lower-left entry fixes the direction of rotation. In Example 5 above, $c = -1 < 0$ gives clockwise, in agreement with the direct computation; in Worked example 17.2, $c = 2 > 0$ gives counterclockwise.

### Repeated eigenvalues: stars and defective nodes

If the eigenvalue $\lambda \ne 0$ is repeated, two things can happen, depending on how many independent eigenvectors there are.

- **Complete, two independent eigenvectors.** Then $A$ must be $\lambda I$ (every non-zero vector is an eigenvector), and $\mathbf{x} = e^{\lambda t}\mathbf{x}_0$ moves along the ray through the starting point. The portrait is a **star node**: straight rays out of (or into) the origin in every direction. It is asymptotically stable if $\lambda < 0$ and unstable if $\lambda > 0$. (The course note misprints the sign in the stable case: the stable case is $\lambda < 0$.)
- **Defective, one independent eigenvector $\mathbf{v}$.** Chapter 16 showed that there is then a second solution built from a vector $\mathbf{w}$ with $(A - \lambda I)\mathbf{w} = \mathbf{v}$, and the general solution is

$$
\mathbf{x} = c_1 e^{\lambda t}\mathbf{v} + c_2 e^{\lambda t}\big(t\mathbf{v} + \mathbf{w}\big).
\tag{17.6}
$$

For $t$ large (positive or negative) the $t\mathbf{v}$ term dominates the $\mathbf{w}$ term, so *both* ends of every trajectory run parallel to the single eigenline. The result is a **defective node**: all the trajectories are tangent to one line at the origin and swing around to the other side as time passes. It is asymptotically stable if $\lambda < 0$ and unstable if $\lambda > 0$. The sense in which the trajectories twist is fixed by the same quadratic form $Q$ of (17.5): its discriminant is $T^2 - 4D = 0$, so $Q$ is of one sign (and zero only along the eigenline), the sign of $c$ if $c \ne 0$ and of $-b$ if $c = 0$.

<!-- visual:f17-4 -->

> **Worked example 17.3: a defective sink**
>
> $A = \begin{bmatrix}-1 & 1\\ -1 & -3\end{bmatrix}$ has $T = -4$, $D = 3 + 1 = 4$, so $\lambda^2 + 4\lambda + 4 = (\lambda + 2)^2$: the repeated eigenvalue is $\lambda = -2$. Then $A + 2I = \begin{bmatrix}1 & 1\\ -1 & -1\end{bmatrix}$ is not the zero matrix, so $A \ne -2I$ and there is only one eigenvector direction: $u + v = 0$ gives $\mathbf{v} = (1, -1)$. A vector $\mathbf{w}$ with $(A + 2I)\mathbf{w} = \mathbf{v}$ needs $w_1 + w_2 = 1$; take $\mathbf{w} = (1, 0)$.
>
> The solution $e^{-2t}(t\mathbf{v} + \mathbf{w}) = e^{-2t}(t + 1, -t)$ can be checked directly: its derivative is $e^{-2t}\big((1 - 2(t+1)),\ (-1 + 2t)\big) = e^{-2t}(-2t - 1,\ 2t - 1)$, and $A(t + 1, -t)^T = (-(t+1) - t,\ -(t+1) + 3t)^T = (-2t - 1,\ 2t - 1)^T$. They agree. The node is asymptotically stable. With $c = -1 < 0$ the trajectories turn clockwise.

## 17.5 Stability

### The three words

We need exact definitions of the words the course uses informally. For a critical point at the origin of $\mathbf{x}' = A\mathbf{x}$:

> **Definitions.** The system is
>
> - **asymptotically stable** (a sink) if every solution tends to $\mathbf{0}$ as $t \to \infty$;
> - **stable** if every solution remains bounded as $t \to \infty$ (equivalently, stays inside some circle centred at the origin); a stable system that is not asymptotically stable is called **neutrally stable**;
> - **unstable** if some solution is unbounded as $t \to \infty$.

The course states stability for the centre as "each trajectory stays for all time within some circle about the critical point". Asymptotic stability is the stronger property, as the course notes.

### Stability from eigenvalues

> **Theorem 17.1 (stability of $\mathbf{x}' = A\mathbf{x}$, 2 by 2 real $A$).** Let $\lambda_1, \lambda_2$ be the eigenvalues of $A$.
>
> - If $\operatorname{Re}\lambda_1 < 0$ and $\operatorname{Re}\lambda_2 < 0$, the system is asymptotically stable.
> - If at least one eigenvalue has $\operatorname{Re}\lambda > 0$, the system is unstable.
> - If the larger real part is $0$, the system is neutrally stable when the eigenvalues are $\pm bi$ ($b > 0$), or are $0$ and a negative number, or $A = 0$; and unstable in the remaining case of a double eigenvalue $0$ with $A \ne 0$.

**Proof.** Every solution is a combination of the three kinds of terms we have met. For real distinct or complex eigenvalues the solution is (17.2) or (17.3); for a repeated eigenvalue it is $e^{\lambda t}\mathbf{c}$ (star) or (17.6) (defective).

Real part negative: in (17.2) each term $e^{\lambda_i t}\boldsymbol\alpha_i \to \mathbf{0}$. In (17.3) the vector $\mathbf{c}_1\cos bt + \mathbf{c}_2\sin bt$ is bounded (by $|\mathbf{c}_1| + |\mathbf{c}_2|$), and $e^{at} \to 0$. In (17.6) the new ingredient is the term $te^{\lambda t}$, which tends to $0$ when $\lambda < 0$ because an exponential decay beats any power of $t$. So all solutions tend to $\mathbf{0}$.

A real part positive: pick the eigenvalue $\lambda_1$ with $\operatorname{Re}\lambda_1 > 0$. If it is real, the solution $\boldsymbol\alpha_1 e^{\lambda_1 t}$ is unbounded. If it is complex, $a > 0$; take any non-zero real solution (17.3). Its periodic factor $\mathbf{p}(t) = \mathbf{c}_1\cos bt + \mathbf{c}_2\sin bt$ is not identically zero, so $\mathbf{p}(t_0) \ne \mathbf{0}$ for some $t_0$, and $\mathbf{p}$ returns to that same value at the times $t_k = t_0 + 2\pi k/b$. Hence $|\mathbf{x}(t_k)| = e^{at_k}|\mathbf{p}(t_0)| \to \infty$ as $k \to \infty$: the solution is unbounded.

Largest real part $0$: eigenvalues $\pm bi$ give the periodic solutions of a centre, bounded but not tending to $0$. Eigenvalues $0$ and $\lambda_2 < 0$ give $\mathbf{x} = c_1\mathbf{v}_1 + c_2e^{\lambda_2 t}\mathbf{v}_2$, bounded, tending to the constant $c_1\mathbf{v}_1$ which is not $\mathbf{0}$ in general. If $\lambda_1 = 0 = \lambda_2$ and $A \ne 0$, the matrix is defective, and (17.6) with $\lambda = 0$ reads $c_1\mathbf{v} + c_2(t\mathbf{v} + \mathbf{w})$: unbounded in $t$. If $A = 0$, every solution is constant. $\blacksquare$

The pattern to remember: **the real parts of the eigenvalues decide the long-time behaviour; the imaginary parts decide whether the point rotates.** Unstable includes the saddle. Notice that stability is a property of *all* solutions at once: a saddle is unstable even though solutions on the inward line do head for the origin.

Chapter 15 reached the same criterion for forced constant-coefficient equations in the language of poles: a system is stable when its poles lie in the left half-plane. The poles there are the characteristic roots, which are the eigenvalues here.

## 17.6 The trace-determinant diagram

### Two numbers instead of four

Constructing the eigenvalues and eigenvectors of $A$ is a computation. Is there a faster way to find the *type* of the portrait? There is, and it uses the fact that the eigenvalues are the roots of the characteristic polynomial. For $A = \begin{bmatrix}a & b\\ c & d\end{bmatrix}$,

$$
p(\lambda) = \det(A - \lambda I) = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc) = \lambda^2 - T\lambda + D,
\tag{17.7}
$$

where $T = \operatorname{tr}A = a + d$ is the **trace** (sum of the diagonal entries) and $D = \det A = ad - bc$. If the roots are $\lambda_1, \lambda_2$, then $p(\lambda) = (\lambda - \lambda_1)(\lambda - \lambda_2) = \lambda^2 - (\lambda_1 + \lambda_2)\lambda + \lambda_1\lambda_2$, so comparing coefficients

$$
\lambda_1 + \lambda_2 = T, \qquad \lambda_1\lambda_2 = D.
\tag{17.8}
$$

The trace is the sum of the eigenvalues and the determinant is their product. The quadratic formula gives

$$
\lambda = \frac{T \pm \sqrt{T^2 - 4D}}{2},
\tag{17.9}
$$

(the video transcript writes the same formula). The sign of the discriminant $\Delta = T^2 - 4D$ decides everything about reality: the eigenvalues are real and distinct if $\Delta > 0$, equal if $\Delta = 0$, and complex conjugates if $\Delta < 0$. Plot the point $(T, D)$ in a plane with $T$ horizontal and $D$ vertical: the curve $\Delta = 0$, that is $D = T^2/4$, is a parabola which separates the plane into a part (below it) with real eigenvalues and a part (above) with complex ones.

### The classification

> **Theorem 17.2 (trace-determinant classification).** Let $A$ be a real 2 by 2 matrix with trace $T$, determinant $D$ and $\Delta = T^2 - 4D$. The portrait of $\mathbf{x}' = A\mathbf{x}$ is as follows.
>
> | Region of the $(T, D)$ plane | Eigenvalues | Portrait | Stability |
> |---|---|---|---|
> | $D < 0$ | real, opposite signs | saddle | unstable |
> | $D > 0$, $\Delta > 0$, $T < 0$ | real, distinct, both negative | node (sink) | asymptotically stable |
> | $D > 0$, $\Delta > 0$, $T > 0$ | real, distinct, both positive | node (source) | unstable |
> | $D > 0$, $\Delta < 0$, $T < 0$ | complex, real part $T/2 < 0$ | spiral (sink) | asymptotically stable |
> | $D > 0$, $\Delta < 0$, $T > 0$ | complex, real part $T/2 > 0$ | spiral (source) | unstable |
> | $D > 0$, $T = 0$ | $\pm i\sqrt D$ | centre | neutrally stable |
> | $D > 0$, $\Delta = 0$ | $T/2$ repeated, non-zero | star or defective node | asymptotically stable if $T < 0$, unstable if $T > 0$ |
> | $D = 0$, $T \ne 0$ | $0$ and $T$ | line of critical points | neutrally stable if $T < 0$, unstable if $T > 0$ |
> | $D = 0$, $T = 0$ | $0, 0$ | zero matrix, or a "shear" | neutrally stable if $A = 0$, unstable otherwise |

**Proof.** Everything follows from (17.8) and (17.9).

If $D < 0$: then $\Delta = T^2 - 4D > 0$, so the eigenvalues are real, and their product $D$ is negative, so they have opposite signs: a saddle. If $D > 0$ and $\Delta > 0$: the roots are real with positive product, so they have the *same* sign, and their sum $T$ tells which: negative if $T < 0$, positive if $T > 0$. (If $D > 0$ and $\Delta \ge 0$ then $T^2 \ge 4D > 0$ so $T \ne 0$.) If $D > 0$ and $\Delta < 0$: by (17.9) the roots are $T/2 \pm i\sqrt{-\Delta}/2$, with real part $T/2$; the spiral is a sink if $T < 0$ and a source if $T > 0$; when $T = 0$ the real part vanishes and we have the centre with $\lambda = \pm i\sqrt D$. If $\Delta = 0$ (and $D > 0$) the double root is $T/2 \ne 0$; whether the portrait is a star or a defective node depends on whether $A = (T/2)I$ or not, which the trace and determinant alone cannot tell. If $D = 0$ then $\lambda = 0$ is a root and the other root is $T$ by (17.8); for $T \ne 0$ the solution is $\mathbf{x} = c_1\mathbf{v}_1 + c_2e^{Tt}\mathbf{v}_2$, with $\mathbf{v}_1$ spanning the null space of $A$, hence a line of critical points; for $T = 0$ both roots are zero and the last statement of Theorem 17.1 applies. The stability column is Theorem 17.1. $\blacksquare$

The picture of the table is the **trace-determinant diagram**. Study it before reading on: the parabola $D = T^2/4$ is the border between nodes (in the region between the parabola and the horizontal axis, sinks on the left of the vertical axis and sources on the right) and spirals (above the parabola); the horizontal axis $D = 0$ separates saddles (below) from everything else; the vertical axis, for $D > 0$, is the line of centres. The shaded region of asymptotic stability is the open second quadrant $T < 0$, $D > 0$.

<!-- visual:f17-5 -->

### Where is stability decided?

The practice problem for Session 34 asks exactly this, and the answer follows from the diagram.

- **Asymptotically stable:** if and only if $T < 0$ and $D > 0$ (the open second quadrant). The proof: both real parts are negative iff the sum $T$ is negative and the product $D$ is positive, if the eigenvalues are real; and iff $T/2 < 0$ if they are complex (when $D > 0$ automatically).
- **Unstable:** $D < 0$ (saddles) or $T > 0$ (the lower half-plane and the whole right half-plane), and in addition the point $(T, D) = (0, 0)$ for every non-zero matrix there, see below.
- **Neutrally stable:** the positive $D$ axis ($T = 0$, $D > 0$: centres), the negative $T$ axis ($D = 0$, $T < 0$: lines of critical points), and the origin when $A = 0$.
- **At the origin $T = D = 0$ different matrices behave differently:** $A = 0$ is neutrally stable (everything is constant), while $A = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}$ is unstable, with solution $(x, y) = (c_1 + c_2t, c_2)$. Also, on the parabola $D = T^2/4$, the star $A = \lambda I$ and the defective node $\begin{bmatrix}\lambda & 1\\ 0 & \lambda\end{bmatrix}$ have the same $(T, D)$.

So the pair $(T, D)$ determines the portrait everywhere except on the parabola $D = T^2/4$ (star versus defective node) and at the origin.

### Explore the diagram

The course's applet *Linear Phase Portraits: Cursor Entry* shows the trace-determinant plane with the portrait beside it, and asks you to predict, for each region, whether the eigenvalues are real or complex, what the sign of the real part is, and what the portrait looks like, before checking by clicking. It also asks you to drag across a boundary and notice that a small move in $(T, D)$ gives a small change in the eigenvalues, so that the portrait on a boundary lies "between" the types on either side. The interactive below reproduces that exploration.

<!-- visual:i17-1 -->
## 17.7 Moving through the diagram: families of systems

Real systems have parameters: a damping coefficient, a stiffness, a reaction strength. As a parameter changes, the pair $(T, D)$ traces a path in the trace-determinant plane, and each time the path crosses a boundary the portrait changes type. Reading the path replaces solving the system again for every parameter value.

### The damped oscillator

Chapter 7 classified the damped oscillator $x'' + bx' + 4x = 0$ (mass $1$, spring constant $4$) as underdamped, critically damped or overdamped. In the phase plane we get the same classification from the diagram. With $y = x'$ the system is

$$
\begin{bmatrix}x\\y\end{bmatrix}' = \begin{bmatrix}0 & 1\\ -4 & -b\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}, \qquad T = -b, \quad D = 4, \quad \Delta = b^2 - 16.
$$

As the damping $b$ varies, the point $(T, D) = (-b, 4)$ moves along the *horizontal line* $D = 4$. Since $D = 4 > 0$ the system is never a saddle, and:

| $b$ | $T$ | $\Delta$ | Eigenvalues | Type |
|---|---|---|---|---|
| $5$ | $-5$ | $9$ | $-1, -4$ | sink node (overdamped) |
| $4$ | $-4$ | $0$ | $-2, -2$ | defective sink node (critical damping) |
| $2$ | $-2$ | $-12$ | $-1 \pm i\sqrt3$ | sink spiral (underdamped), clockwise |
| $0$ | $0$ | $-16$ | $\pm 2i$ | centre (no damping), clockwise |
| $-1$ | $1$ | $-15$ | $\tfrac12 \pm \tfrac{i\sqrt{15}}{2}$ | source spiral (negative damping) |

Checking a row: for $b = 5$, $\lambda^2 + 5\lambda + 4 = (\lambda + 1)(\lambda + 4)$; for $b = 4$ the matrix $\begin{bmatrix}0 & 1\\ -4 & -4\end{bmatrix}$ is not a multiple of $I$ so it is defective, with eigenvector $(1, -2)$. The lower-left entry is $c = -4 < 0$ throughout, so wherever the portrait rotates it does so clockwise. There is also a direct reason, valid for every oscillator in the position-velocity plane: above the horizontal axis the velocity $y = x'$ is positive, so $x$ increases and the point moves to the right; below the axis it moves to the left. Moving right along the top and left along the bottom is clockwise motion.

The three physical cases of Chapter 7 are three stretches of one path: underdamped is the spiral region above the parabola, critical damping is the point $(-4, 4)$ where the line crosses the parabola (it crosses again at $(4, 4)$, which corresponds to the negative damping $b = -4$), overdamped is the node region below it. This is the reading the Session 34 problem-solving video asks for: determine the path of the system in the diagram as a parameter varies and draw the portrait for each region and each boundary.

### A parameter that moves the path through five portrait types

The video's example uses a matrix with a parameter $c$ in the lower-left entry; here is a variant with numbers of our own.

> **Worked example 17.4: the path of $A(c) = \begin{bmatrix}-2 & -1\\ c & -2\end{bmatrix}$**
>
> $T = -4$ for every $c$, and $D = 4 + c$, so the path is the vertical line $T = -4$ and $c$ moves the point up or down. The discriminant is $\Delta = 16 - 4(4 + c) = -4c$.
>
> - $c > 0$: $\Delta < 0$ and $D > 4$: a spiral. $T < 0$, so a sink spiral. The lower-left entry is $c > 0$, so counterclockwise. Example: $c = 1$, $\lambda = -2 \pm i$.
> - $c = 0$: $\Delta = 0$, the point is on the parabola, $\lambda = -2$ repeated. The matrix $\begin{bmatrix}-2 & -1\\ 0 & -2\end{bmatrix}$ is not $-2I$, so it is a defective sink node with eigenvector $(1, 0)$. Its twist is given by $-b = 1 > 0$: counterclockwise, consistent with the spiral on the side $c > 0$.
> - $-4 < c < 0$: $0 < D < 4$ and $\Delta > 0$: a sink node. Example $c = -1$: $\lambda = -2 \pm 1 = -1, -3$. The eigenvector for $-1$ solves $\begin{bmatrix}-1 & -1\\ -1 & -1\end{bmatrix}\mathbf{v} = 0$, so $(1, -1)$; for $-3$ it is $(1, 1)$.
> - $c = -4$: $D = 0$. The eigenvalues are $0$ and $-4$: a line of critical points through the origin along $(1, -2)$, with all other trajectories parallel to the second eigenvector $(1, 2)$ and moving towards the critical line.
> - $c < -4$: $D < 0$: a saddle. Example $c = -5$: $\lambda = -2 \pm \sqrt5$, that is $0.236$ and $-4.236$.
>
> In summary: as $c$ decreases from positive values, the portrait goes spiral sink, defective sink, node sink, line of critical points, saddle. Sink to saddle: the system loses its asymptotic stability at $c = -4$, where one eigenvalue reaches zero (there it is only neutrally stable), and it is unstable for every $c < -4$, once that eigenvalue has crossed zero.

<!-- visual:f17-6 -->

### Two diagrams, one story

Both families above are lines in the $(T, D)$ plane, and in both a *stable system becomes unstable only by crossing the horizontal axis (an eigenvalue passes through $0$) or the vertical axis (a complex pair crosses the imaginary axis)*. A stable spiral crossing the vertical axis ($T$ from negative to positive, at $D > 0$) becomes a source spiral, passing through a centre on the way. In the second case the real part of the complex pair changes sign, which explains why a lightly damped oscillator is so close to trouble: reduce the damping slightly below zero and the oscillation grows.

## 17.8 Borderline cases and the gallery

### Lines of critical points

If $D = 0$ one eigenvalue is $\lambda_1 = 0$, with eigenvector $\mathbf{v}_1$, and the other is $\lambda_2 = T \ne 0$, with eigenvector $\mathbf{v}_2$. The general solution is

$$
\mathbf{x}(t) = c_1\mathbf{v}_1 + c_2e^{\lambda_2 t}\mathbf{v}_2.
\tag{17.10}
$$

Every point $c_1\mathbf{v}_1$ of the line through the origin along $\mathbf{v}_1$ is a critical point (take $c_2 = 0$). The other trajectories are the rays $c_1\mathbf{v}_1 + s\mathbf{v}_2$ with $s$ running over positive or negative reals: *straight lines parallel to $\mathbf{v}_2$*, each of them going towards its own point $c_1\mathbf{v}_1$ of the critical line as $t \to \infty$ if $\lambda_2 < 0$, and away from it if $\lambda_2 > 0$. The course gallery calls this a line of critical points, and Problem Set 9 calls the picture a "comb" (stable when $\lambda_2 < 0$, unstable when $\lambda_2 > 0$). It is the picture of a node with one eigenvalue sliding to zero: the parabolas flatten out into straight lines.

### The complete gallery

We have now met every type that a real 2 by 2 matrix can produce. The appendix of Session 34 is a computer-drawn gallery of the same cases. The table lists them with the eigenvalue condition, the diagnosis and the asymptotic behaviour of the general solution; the figure of Section 17.4 and the diagram figure of Section 17.6 show how they look.

| Eigenvalues | Name | Stability | Notes |
|---|---|---|---|
| $\lambda_1 > \lambda_2 > 0$ | nodal source | unstable | leave tangent to the slow eigenline |
| $\lambda_1 < \lambda_2 < 0$ | nodal sink | asymptotically stable | enter tangent to the slow eigenline |
| $\lambda_1 > 0 > \lambda_2$ | saddle | unstable | eigenlines are asymptotes |
| $\lambda_1 = 0 > \lambda_2$ | line of critical points | neutrally stable | parallel lines move towards the critical line |
| $\lambda_1 = 0 < \lambda_2$ | line of critical points | unstable | parallel lines move away from the critical line |
| $\lambda_1 = \lambda_2 > 0$ (complete) | star source | unstable | rays out |
| $\lambda_1 = \lambda_2 < 0$ (complete) | star sink | asymptotically stable | rays in |
| $\lambda_1 = \lambda_2 \ne 0$ (defective) | defective node | as the sign of $\lambda$ | one eigenline; trajectories twist |
| $a \pm bi$, $a < 0$ | spiral sink | asymptotically stable | rotation by the sign of $c$ |
| $a \pm bi$, $a > 0$ | spiral source | unstable | rotation by the sign of $c$ |
| $\pm bi$ | centre | neutrally stable | closed ellipses |

### How robust is each type?

Matrix entries in a model are never exact. Suppose the entries are changed by a tiny amount. The pair $(T, D)$ moves a tiny distance, so a point in the *interior* of one of the regions stays in that region and the type does not change. The types on the boundaries are not robust. A centre has $T = 0$ exactly: the matrix $\begin{bmatrix}\epsilon & 1\\ -1 & \epsilon\end{bmatrix}$ has eigenvalues $\epsilon \pm i$ and is a spiral for every $\epsilon \ne 0$ however small, a source if $\epsilon > 0$, which turns a neutrally stable system into an unstable one. A star is the same: $\begin{bmatrix}\lambda & \delta\\ 0 & \lambda\end{bmatrix}$ is defective for every $\delta \ne 0$. For this reason the course calls these the "borderline cases" and says it will return to them in a later session. In applications, stability conclusions drawn from borderline types need extra care.

### Explore it yourself

In the course's *Linear Phase Portraits: Matrix Entry* applet one sets the four entries (between $-4$ and $4$), watches the eigenvalues appear in the complex plane, the mark move in the trace-determinant plane, and the portrait change. The interactive below does the same, with the extra feature of showing the eigenlines.

<!-- visual:i17-2 -->

## 17.9 Exercises

1. **(Concept)** Let $\mathbf{x}' = A\mathbf{x}$ with $A = \begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}$. (a) Show that $\mathbf{x}_1(t) = (\cos t, -\sin t)$ and $\mathbf{x}_2(t) = (-\sin t, -\cos t)$ are both solutions, and that they have the same trajectory. (b) Explain why $(2\cos t, -2\sin t)$ has a different trajectory. (c) A student draws a trajectory that crosses itself in a figure eight. Explain why this cannot be a trajectory of a linear system.
2. **(Computation)** (Adapted from Problem Set 9, Part I, Problem 2.) For each system find the eigenvalues, the type of the critical point at the origin and its stability, and for real eigenvalues the eigenvectors, and for complex eigenvalues the direction of rotation. (a) $x' = 2x - 3y$, $y' = x - 2y$. (b) $x' = 2x$, $y' = 3x + y$. (c) $x' = -2x - 2y$, $y' = -x - 3y$. (d) $x' = x - 2y$, $y' = x + y$. (e) $x' = x + y$, $y' = -2x - y$.
3. **(Computation)** For $A = \begin{bmatrix}4 & -2\\ 1 & 1\end{bmatrix}$ find the eigenvalues and eigenvectors, say which eigenline the trajectories are tangent to near the origin and which they follow far from the origin, and compute the slope $y/x$ of the solution with $c_1 = c_2 = 1$ at $t = -4$ and at $t = 4$ to confirm.
4. **(Computation)** For $A = \begin{bmatrix}-1 & 3\\ -2 & -1\end{bmatrix}$ find the eigenvalues, the direction of rotation (by one velocity vector and by the rotation rule), and the factor by which the distance from the origin changes after one full turn.
5. **(Computation)** Using only the trace and determinant, give the type and stability for the pairs $(T, D)$: (a) $(-3, 2)$; (b) $(-3, 5)$; (c) $(0, 4)$; (d) $(2, -1)$; (e) $(4, 4)$; (f) $(-2, 0)$; (g) $(1, 3)$. For (e), say what extra information would settle the type.
6. **(Application)** (Adapted from Problem Set 9, Part II, Problem 3.) Let $c$ be a real constant and consider $x' = y$, $y' = cx - 2y$ (the oscillator $x'' + 2x' - cx = 0$). (a) Find the characteristic polynomial and the eigenvalues, with eigenvectors, and say for which $c$ the eigenvalues are real, equal or complex. (b) Write the general real solution in each case. (c) Classify the portrait for every $c$ using the trace-determinant diagram. (d) For $c = -3$ give the solution explicitly and say how the portrait rotates.
7. **(Computation)** (Adapted from Problem Set 9, Part II, Problem 2.) Let $A = \begin{bmatrix}a & -3\\ 1 & -1\end{bmatrix}$. (a) Find $T$ and $D$ as functions of $a$ and the line they trace in the $(T, D)$ plane. (b) Find the values of $a$ where the path crosses $D = 0$, $\Delta = 0$ (twice), and $T = 0$. (c) Give the type of the portrait for each of the five intervals and four special values of $a$.
8. **(Computation)** (Adapted from the Final Exam, Question 9(b).) Let $A = \begin{bmatrix}a & -2\\ 2 & 1\end{bmatrix}$. For each of the following determine all values of $a$, if any, for which the system is: (i) a saddle; (ii) a star; (iii) a stable node; (iv) a stable spiral (with the direction of rotation); (v) an unstable spiral; (vi) an unstable defective node.
9. **(Proof)** Prove that the system $\mathbf{x}' = A\mathbf{x}$ is asymptotically stable if and only if $T < 0$ and $D > 0$, using only (17.8) and (17.9) (do not use the table). Then prove that if $T = 0$ and $D > 0$ the system is neutrally stable.
10. **(Proof and computation)** (a) Verify the angular-speed formula $\theta' = (xy' - yx')/(x^2 + y^2)$ (the formula just before (17.5)) by differentiating $\theta = \arctan(y/x)$ where $x \ne 0$. (b) For $A = \begin{bmatrix}-2 & 3\\ 0 & -2\end{bmatrix}$ show that the quadratic form is $Q = -3y^2$ and decide the sense of rotation of the defective node. (c) Find the sense of rotation of the defective node of Worked example 17.3 and check it with a velocity vector.
11. **(Proof)** Let $A = \begin{bmatrix}a & b\\ c & -a\end{bmatrix}$ with $a^2 + bc < 0$. (a) Show that $T = 0$, $D > 0$ and that $F(x, y) = -cx^2 + 2axy + by^2$ is constant along every solution. (b) Show that the level curves of $F$ are ellipses (so the origin is a centre). (c) Apply this to $A = \begin{bmatrix}1 & 1\\ -2 & -1\end{bmatrix}$, and give the direction of motion.
12. **(Computation)** Describe the portrait of $A = \begin{bmatrix}-1 & -2\\ 1 & 2\end{bmatrix}$: find the critical points, the eigenlines, the general solution, and the direction of motion. Sketch it in words.
13. **(Application)** Two firms with advertising budgets (relative to normal) $x$ and $y$ obey $x' = -x + by$, $y' = cx - 3y$, where $b, c$ measure how strongly each reacts to the other (the model of Lecture 27 with the diagonal coefficients $-1$ and $-3$). (a) Compute $T$, $D$ and $\Delta$ in terms of $b$ and $c$. (b) For which $bc$ is the equilibrium asymptotically stable, neutrally stable, unstable? What does it mean if $bc > 3$? (c) For which $bc$ do the budgets oscillate? (d) Check the lecture's first case $b = 2$, $c = 0$.
14. **(Concept)** (Beyond the course.) The matrix $A_\epsilon = \begin{bmatrix}-1 & \epsilon\\ 0 & -1\end{bmatrix}$ has eigenvalue $-1$ repeated. (a) For $\epsilon = 0$ and for $\epsilon \ne 0$ say what type it is. (b) Now perturb it to $B = \begin{bmatrix}-1 & \epsilon\\ -\delta & -1\end{bmatrix}$ with $\delta > 0$ small, and find the eigenvalues. What type is $B$ if $\epsilon > 0$? If $\epsilon < 0$? What does this say about how safe it is to rely on the defective-node type?
15. **(Proof)** Take $A = \begin{bmatrix}0 & 1\\ -2 & -3\end{bmatrix}$. (a) Find the eigenvalues and eigenvectors. (b) For the solution $\mathbf{x}(t) = e^{-2t}(1, -2) + e^{-t}(1, -1)$ compute the slope $y/x$ at $t = 10$ and $t = -10$. (c) Prove in general that for $\lambda_1 < \lambda_2 < 0$ and $c_1c_2 \ne 0$ the direction of $\mathbf{x}(t)$ tends to $\pm\boldsymbol\alpha_2$ as $t \to \infty$ and to $\pm\boldsymbol\alpha_1$ as $t \to -\infty$.
16. **(Concept)** (Adapted from Practice Problems 34.) (a) Find two matrices with the same $(T, D) = (-4, 4)$ and different portrait types. (b) Do the same for $(T, D) = (0, 0)$. (c) Explain why this cannot happen for $(T, D) = (-3, 2)$.

### Solutions

> **Solution 17.1**
>
> (a) $\mathbf{x}_1' = (-\sin t, -\cos t)$ and $A\mathbf{x}_1 = (y, -x) = (-\sin t, -\cos t)$: equal. For $\mathbf{x}_2 = (-\sin t, -\cos t)$: $\mathbf{x}_2' = (-\cos t, \sin t)$ and $A\mathbf{x}_2 = (y, -x) = (-\cos t, \sin t)$: equal. Also $\mathbf{x}_2(t) = \mathbf{x}_1(t + \pi/2)$, because $\cos(t + \pi/2) = -\sin t$ and $-\sin(t + \pi/2) = -\cos t$. Both have $x^2 + y^2 = 1$ and move clockwise, so both trace the unit circle.
>
> (b) $x^2 + y^2 = 4$ for $(2\cos t, -2\sin t)$, a circle of radius $2$, which is a different curve. It is a different trajectory, not a time shift.
>
> (c) Suppose the trajectory passes through a point $P$ at time $t_1$ and again at time $t_2 \ne t_1$, arriving along different directions, as at the crossing of a figure eight. The velocity at $P$ is $AP$, a single vector, whichever time we are at $P$. So both passes have the same tangent direction at $P$, contradicting the two different directions of the figure eight. (More strongly, the time-shift argument of Section 17.2 shows that the solution then repeats itself with period $t_2 - t_1$, so the trajectory is a closed loop traversed over and over, and it cannot cross itself.)

> **Solution 17.2**
>
> (a) $A = \begin{bmatrix}2 & -3\\ 1 & -2\end{bmatrix}$: $T = 0$, $D = -4 + 3 = -1$, $\lambda^2 - 1 = 0$, $\lambda = \pm1$. Eigenvectors: for $\lambda = 1$, $\begin{bmatrix}1 & -3\\ 1 & -3\end{bmatrix}$ gives $(3, 1)$; for $\lambda = -1$, $\begin{bmatrix}3 & -3\\ 1 & -1\end{bmatrix}$ gives $(1, 1)$. Opposite signs: unstable saddle, outward along $(3, 1)$ and inward along $(1, 1)$.
>
> (b) $A = \begin{bmatrix}2 & 0\\ 3 & 1\end{bmatrix}$: triangular, so $\lambda = 2, 1$. For $2$: $\begin{bmatrix}0 & 0\\ 3 & -1\end{bmatrix}$ gives $(1, 3)$; for $1$: $\begin{bmatrix}1 & 0\\ 3 & 0\end{bmatrix}$ gives $(0, 1)$. Both positive: source node, unstable. The slow eigenvalue is $1$, so trajectories leave the origin tangent to the $y$-axis and, far out, run parallel to $(1, 3)$.
>
> (c) $A = \begin{bmatrix}-2 & -2\\ -1 & -3\end{bmatrix}$: $T = -5$, $D = 6 - 2 = 4$, $\lambda^2 + 5\lambda + 4 = 0$, $\lambda = -1, -4$. For $-4$: $\begin{bmatrix}2 & -2\\ -1 & 1\end{bmatrix}$ gives $(1, 1)$; for $-1$: $\begin{bmatrix}-1 & -2\\ -1 & -2\end{bmatrix}$ gives $(2, -1)$. A sink node, asymptotically stable. Trajectories enter the origin tangent to $(2, -1)$ (the slow direction) and, far out, are parallel to $(1, 1)$.
>
> (d) $A = \begin{bmatrix}1 & -2\\ 1 & 1\end{bmatrix}$: $T = 2$, $D = 1 + 2 = 3$, $\lambda = 1 \pm i\sqrt2$. Source spiral, unstable. $c = 1 > 0$: counterclockwise (at $(1, 0)$ the velocity is $(1, 1)$).
>
> (e) $A = \begin{bmatrix}1 & 1\\ -2 & -1\end{bmatrix}$: $T = 0$, $D = -1 + 2 = 1$, $\lambda = \pm i$. A stable centre. $c = -2 < 0$: clockwise (at $(1, 0)$ the velocity is $(1, -2)$).

> **Solution 17.3**
>
> $T = 5$, $D = 4 + 2 = 6$, $\lambda^2 - 5\lambda + 6 = (\lambda - 2)(\lambda - 3)$, so $\lambda = 2, 3$. For $2$: $\begin{bmatrix}2 & -2\\ 1 & -1\end{bmatrix}$ gives $(1, 1)$. For $3$: $\begin{bmatrix}1 & -2\\ 1 & -2\end{bmatrix}$ gives $(2, 1)$. Source node. Near the origin ($t \ll 0$) the slow term $e^{2t}(1, 1)$ dominates: tangent to the line $y = x$. Far out the fast term $e^{3t}(2, 1)$ dominates: parallel to the line of slope $1/2$.
>
> With $c_1 = c_2 = 1$: $\mathbf{x} = e^{2t}(1, 1) + e^{3t}(2, 1)$, slope $= (e^{2t} + e^{3t})/(e^{2t} + 2e^{3t}) = (1 + e^{t})/(1 + 2e^{t})$. At $t = -4$: $e^{-4} = 0.018316$, so slope $= 1.018316/1.036631 = 0.98233$, close to $1$. At $t = 4$: $e^{4} = 54.598$, slope $= 55.598/110.196 = 0.50454$, close to $1/2$.

> **Solution 17.4**
>
> $T = -2$, $D = 1 + 6 = 7$, $\lambda^2 + 2\lambda + 7 = 0$, $\lambda = -1 \pm i\sqrt6$. So $a = -1$, $b = \sqrt6$: sink spiral. At $(1, 0)$ the velocity is $A(1, 0)^T = (-1, -2)$: down, so clockwise; the rule agrees, as $c = -2 < 0$. One turn takes $2\pi/\sqrt6 \approx 2.565$ and the distance is multiplied by $e^{2\pi a/b} = e^{-2\pi/\sqrt6} \approx 0.0769$. After each turn the point is about $13$ times closer to the origin.

> **Solution 17.5**
>
> (a) $D = 2 > 0$, $\Delta = 9 - 8 = 1 > 0$, $T < 0$: sink node, asymptotically stable (the eigenvalues solve $\lambda^2 + 3\lambda + 2 = 0$: $-1, -2$).
>
> (b) $D = 5$, $\Delta = 9 - 20 = -11 < 0$, $T < 0$: sink spiral, asymptotically stable.
>
> (c) $T = 0$, $D = 4 > 0$: centre, $\lambda = \pm 2i$, neutrally stable.
>
> (d) $D = -1 < 0$: saddle, unstable.
>
> (e) $\Delta = 16 - 16 = 0$, $T > 0$: repeated eigenvalue $2$, unstable. Star ($A = 2I$) or defective node ($A \ne 2I$): the trace and determinant do not decide it; one needs to know whether $A - 2I = 0$.
>
> (f) $D = 0$, $T = -2$: eigenvalues $0, -2$, a line of critical points, neutrally stable.
>
> (g) $\Delta = 1 - 12 = -11 < 0$, $T > 0$, $D > 0$: source spiral, unstable.

> **Solution 17.6**
>
> (a) $A = \begin{bmatrix}0 & 1\\ c & -2\end{bmatrix}$, $T = -2$, $D = -c$, so $p(\lambda) = \lambda^2 + 2\lambda - c$, $\lambda = -1 \pm \sqrt{1 + c}$. Eigenvector $(1, \lambda)$, because the first row of $A - \lambda I$ is $(-\lambda, 1)$. Real and distinct if $c > -1$; equal ($\lambda = -1$) if $c = -1$; complex if $c < -1$. If $c = 0$ the eigenvalues are $0$ and $-2$.
>
> (b) $c > -1$: $\mathbf{x} = c_1e^{\lambda_1t}(1, \lambda_1) + c_2e^{\lambda_2t}(1, \lambda_2)$ with $\lambda_{1,2} = -1 \pm \sqrt{1 + c}$. $c = -1$: $A + I = \begin{bmatrix}1 & 1\\ -1 & -1\end{bmatrix}$, eigenvector $(1, -1)$ and $(A + I)\mathbf{w} = (1, -1)$ is solved by $\mathbf{w} = (1, 0)$; so $\mathbf{x} = c_1e^{-t}(1, -1) + c_2e^{-t}\big(t(1, -1) + (1, 0)\big)$. $c < -1$: with $\omega = \sqrt{-1 - c}$ and $\lambda = -1 + i\omega$, the eigenvector $(1, -1 + i\omega)$ gives $e^{\lambda t}(1, -1 + i\omega) = e^{-t}\big(\cos\omega t + i\sin\omega t\big)(1, -1 + i\omega)$, with real and imaginary parts $e^{-t}(\cos\omega t,\ -\cos\omega t - \omega\sin\omega t)$ and $e^{-t}(\sin\omega t,\ -\sin\omega t + \omega\cos\omega t)$, and $\mathbf{x}$ is any combination of these.
>
> (c) $T = -2$ is constant, $D = -c$: the path is the vertical line $T = -2$. $c > 0$: $D < 0$, saddle. $c = 0$: $D = 0$, line of critical points, neutrally stable (eigenvalues $0, -2$). $-1 < c < 0$: $0 < D < 1 = T^2/4$, sink node. $c = -1$: $D = 1$, on the parabola; $A \ne -I$, defective sink node. $c < -1$: $D > 1$, sink spiral. All $c < 0$ are asymptotically stable.
>
> (d) For $c = -3$: $\omega = \sqrt2$, $\lambda = -1 \pm i\sqrt2$, and the real solutions are combinations of $e^{-t}(\cos\sqrt2t,\ -\cos\sqrt2t - \sqrt2\sin\sqrt2t)$ and $e^{-t}(\sin\sqrt2t,\ -\sin\sqrt2t + \sqrt2\cos\sqrt2t)$. Lower-left entry $c = -3 < 0$: clockwise sink spiral, as for any damped oscillator in the position-velocity plane.

> **Solution 17.7**
>
> (a) $T = a - 1$, $D = -a + 3 = 3 - a$. Eliminating $a$: $a = T + 1$, so $D = 2 - T$: the path is the straight line $T + D = 2$.
>
> (b) $D = 0$ at $a = 3$. $T = 0$ at $a = 1$. $\Delta = (a - 1)^2 - 4(3 - a) = a^2 + 2a - 11 = 0$ at $a = -1 \pm 2\sqrt3$, that is $a \approx -4.464$ and $a \approx 2.464$.
>
> (c) Order the special values: $-1 - 2\sqrt3 \approx -4.464 < 1 < -1 + 2\sqrt3 \approx 2.464 < 3$.
>
> - $a < -1 - 2\sqrt3$: $\Delta > 0$, $T < 0$, $D > 0$: sink node (e.g. $a = -5$: $\lambda = -2, -4$).
> - $a = -1 - 2\sqrt3$: defective sink node (repeated $\lambda = T/2 = -(2 + 2\sqrt3)/2 \approx -2.732$).
> - $-1 - 2\sqrt3 < a < 1$: $\Delta < 0$, $T < 0$: sink spiral; lower-left entry $1 > 0$: counterclockwise.
> - $a = 1$: $T = 0$, $D = 2$: centre, $\lambda = \pm i\sqrt2$, counterclockwise.
> - $1 < a < -1 + 2\sqrt3$: source spiral, counterclockwise.
> - $a = -1 + 2\sqrt3$: defective source node ($\lambda \approx 0.732$).
> - $-1 + 2\sqrt3 < a < 3$: source node (e.g. $a = 2.75$: $\lambda \approx 1.593, 0.157$).
> - $a = 3$: $D = 0$, $T = 2$: eigenvalues $0, 2$, unstable line of critical points.
> - $a > 3$: $D < 0$, saddle.
>
> The four special values divide the whole $a$-line into five open intervals (Problem Set 9 draws it on the interval from $-5$ to $4$, which contains all four special values). Five intervals plus four special values give the nine portraits asked for in the problem statement.

> **Solution 17.8**
>
> $T = a + 1$, $D = a + 4$ (since $D = a\cdot1 - (-2)(2) = a + 4$), $\Delta = (a + 1)^2 - 4(a + 4) = a^2 - 2a - 15 = (a - 5)(a + 3)$.
>
> (i) Saddle: $D < 0$, that is $a < -4$.
>
> (ii) Star: requires $A$ to be a multiple of $I$, but the off-diagonal entries are $-2$ and $2$: never.
>
> (iii) Stable node: $D > 0$ ($a > -4$), $T < 0$ ($a < -1$), $\Delta > 0$ ($a < -3$ or $a > 5$). Together: $-4 < a < -3$.
>
> (iv) Stable spiral: $\Delta < 0$ ($-3 < a < 5$) and $T < 0$ ($a < -1$): $-3 < a < -1$. Lower-left entry $2 > 0$: counterclockwise.
>
> (v) Unstable spiral: $\Delta < 0$ and $T > 0$: $-1 < a < 5$ (at $a = -1$ it is a centre).
>
> (vi) Unstable defective node: $\Delta = 0$ gives $a = 5$ (unstable, $T = 6$) or $a = -3$ (stable, $T = -2$). So $a = 5$; it is not a star, so it is defective.
>
> Check $a = 5$: $A = \begin{bmatrix}5 & -2\\ 2 & 1\end{bmatrix}$ has $T = 6$, $D = 9$, repeated eigenvalue $3$, and $A - 3I = \begin{bmatrix}2 & -2\\ 2 & -2\end{bmatrix} \ne 0$.

> **Solution 17.9**
>
> By (17.8) and (17.9). Suppose the eigenvalues are real. Then both are negative iff their sum $T$ is negative and their product $D$ is positive (if the product is positive they have the same sign, and the sum fixes which). Suppose the eigenvalues are complex, $\lambda = T/2 \pm i\beta$. Then $D = |\lambda|^2 > 0$ automatically, and the real part is $T/2$, which is negative iff $T < 0$. In both cases asymptotic stability, which by Theorem 17.1 is equivalent to both real parts being negative, is equivalent to $T < 0$ and $D > 0$. (If $\Delta = 0$ the double root $T/2$ is real and the real case applies.)
>
> If $T = 0$ and $D > 0$, then $\Delta = -4D < 0$ and $\lambda = \pm i\sqrt D$, purely imaginary. Every solution has the form (17.3) with $a = 0$, which is periodic and bounded, but does not tend to $0$ unless the solution is zero. So the system is stable, but not asymptotically stable: neutrally stable.

> **Solution 17.10**
>
> (a) $\theta = \arctan(y/x)$, so $\theta' = \dfrac{1}{1 + y^2/x^2}\cdot\dfrac{x y' - y x'}{x^2} = \dfrac{x y' - y x'}{x^2 + y^2}$.
>
> (b) Here $a = d = -2$, $b = 3$, $c = 0$, so $Q = cx^2 + (d - a)xy - by^2 = -3y^2 \le 0$: the angular speed is $\le 0$, zero only on the $x$-axis (the eigenline $(1, 0)$). The rotation is clockwise. Check at $(0, 1)$: velocity $A(0, 1)^T = (3, -2)$, to the right at the top: clockwise.
>
> (c) $A = \begin{bmatrix}-1 & 1\\ -1 & -3\end{bmatrix}$: $c = -1 < 0$ so $Q(1, 0) = -1 < 0$ and the motion is clockwise. Velocity at $(1, 0)$ is $(-1, -1)$: down and left, so the point is passing the right-hand side of the origin heading down: clockwise.

> **Solution 17.11**
>
> (a) $T = a + (-a) = 0$, $D = -a^2 - bc = -(a^2 + bc) > 0$. With $x' = ax + by$, $y' = cx - ay$:
>
> By the product rule, $F' = -2cxx' + 2a(x'y + xy') + 2byy'$. Substituting $x'$ and $y'$ gives $F' = -2cx(ax + by) + 2a\big[(ax + by)y + x(cx - ay)\big] + 2by(cx - ay)$.
>
> The middle bracket is $axy + by^2 + cx^2 - axy = cx^2 + by^2$. Expanding the three pieces: $F' = (-2acx^2 - 2bcxy) + 2a(cx^2 + by^2) + (2bcxy - 2aby^2)$.
>
> The terms in $x^2$ are $-2ac + 2ac = 0$, the terms in $xy$ are $-2bc + 2bc = 0$ and the terms in $y^2$ are $2ab - 2ab = 0$. So $F' = 0$.
>
> (b) $F = (x, y)\begin{bmatrix}-c & a\\ a & b\end{bmatrix}(x, y)^T$. The symmetric matrix $S = \begin{bmatrix}-c & a\\ a & b\end{bmatrix}$ has determinant $-bc - a^2 = D > 0$. A real symmetric matrix has real eigenvalues $\mu_1, \mu_2$ and perpendicular unit eigenvectors; their product is $\mu_1\mu_2 = \det S > 0$, so $\mu_1$ and $\mu_2$ are non-zero and have the same sign. Rotate the axes so that the new coordinates $(u, v)$ are measured along the two eigenvectors; then $F = \mu_1u^2 + \mu_2v^2$. Hence $F$ is a definite form: either positive or negative at every point other than the origin. A level curve $F = k$ through a point other than the origin has $k \ne 0$ of the same sign as $\mu_1, \mu_2$, and it reads $u^2/(k/\mu_1) + v^2/(k/\mu_2) = 1$ with both denominators positive: an ellipse. Each trajectory stays on one of these ellipses, and since the solutions are periodic it goes all the way round it, so the origin is a centre.
>
> (c) $a = 1$, $b = 1$, $c = -2$: $a^2 + bc = 1 - 2 = -1 < 0$ and $F = 2x^2 + 2xy + y^2$, which is the curve in Problem Set 9. At $(1, 0)$ the velocity is $(1, -2)$: clockwise.

> **Solution 17.12**
>
> $T = 1$, $D = -2 + 2 = 0$, so $\lambda = 0$ and $\lambda = 1$. For $\lambda = 0$: $-x - 2y = 0$, $\mathbf{v}_1 = (2, -1)$; for $\lambda = 1$: $A - I = \begin{bmatrix}-2 & -2\\ 1 & 1\end{bmatrix}$, $\mathbf{v}_2 = (1, -1)$. Check: $A(1, -1)^T = (-1 + 2, 1 - 2)^T = (1, -1)^T$. General solution $\mathbf{x} = c_1(2, -1) + c_2e^t(1, -1)$. The critical points fill the line through the origin along $(2, -1)$ (the line $x + 2y = 0$). Every other trajectory is a ray parallel to $(1, -1)$, moving away from the critical line because $\lambda_2 = 1 > 0$: unstable. The origin itself is just one of the critical points.

> **Solution 17.13**
>
> (a) $A = \begin{bmatrix}-1 & b\\ c & -3\end{bmatrix}$, $T = -4$, $D = 3 - bc$, $\Delta = 16 - 4(3 - bc) = 4 + 4bc$.
>
> (b) Asymptotically stable iff $T < 0$ and $D > 0$: since $T = -4 < 0$, iff $bc < 3$. If $bc = 3$ then $D = 0$ and $T = -4$: eigenvalues $0$ and $-4$, a line of critical points, neutrally stable (a disturbance neither dies out completely nor grows). If $bc > 3$ then $D < 0$ and the origin is a saddle: almost every disturbance of the normal budgets grows, a runaway escalation of the rivalry, with each firm's reaction ($bc$ = the product of the two reaction strengths) overpowering the pull back to normal ($1 \times 3$).
>
> (c) The budgets oscillate iff the eigenvalues are complex: $\Delta < 0$, that is $bc < -1$. Then $D = 3 - bc > 4 > 0$ and $T < 0$: a sink spiral. This needs $b$ and $c$ of opposite sign: one firm copies the other while the other runs away, as in a pursuit.
>
> (d) $b = 2$, $c = 0$: $bc = 0 \in (-1, 3)$ with $\Delta = 4 > 0$: a sink node. The eigenvalues are $-1$ and $-3$. Eigenvectors: for $-3$: $\begin{bmatrix}2 & 2\\ 0 & 0\end{bmatrix}$ gives $(1, -1)$; for $-1$: $\begin{bmatrix}0 & 2\\ 0 & -2\end{bmatrix}$ gives $(1, 0)$. Whatever the starting budgets, they return to normal. The general solution is $c_1(1, 0)e^{-t} + c_2(1, -1)e^{-3t}$, so $y = -c_2e^{-3t}$ (the second firm returns quickly) while $x = c_1e^{-t} + c_2e^{-3t}$ (the first firm returns slowly). Trajectories enter the origin along the slow eigenline $(1, 0)$, the $x$-axis: eventually $y$ is far smaller than $x$.

> **Solution 17.14**
>
> (a) For $\epsilon = 0$, $A_0 = -I$, a star sink. For $\epsilon \ne 0$, $A_\epsilon + I = \begin{bmatrix}0 & \epsilon\\ 0 & 0\end{bmatrix} \ne 0$, so it is defective: a defective sink node. The tiny change turns a star into a defective node: both have $(T, D) = (-2, 1)$.
>
> (b) For $B$: $T = -2$, $D = 1 + \epsilon\delta$, $\Delta = 4 - 4(1 + \epsilon\delta) = -4\epsilon\delta$. If $\epsilon > 0$: $\Delta < 0$, a sink spiral with $\lambda = -1 \pm i\sqrt{\epsilon\delta}$. If $\epsilon < 0$: $\Delta > 0$ and $D = 1 - |\epsilon|\delta$, $0 < D < 1$: a sink node with $\lambda = -1 \pm \sqrt{|\epsilon|\delta}$, both negative for small $\delta$. So an arbitrarily small perturbation moves a defective node to a spiral or to an ordinary node. All of them are asymptotically stable: stability survives, the geometric type does not. The conclusion: borderline types (defective node, star, centre) are fragile, so one should look at the stability of the nearby types before relying on the picture.

> **Solution 17.15**
>
> (a) $T = -3$, $D = 2$, $\lambda^2 + 3\lambda + 2 = 0$: $\lambda = -1, -2$. Eigenvectors: $(1, \lambda)$, since the first row of $A - \lambda I$ is $(-\lambda, 1)$: $(1, -1)$ for $-1$ and $(1, -2)$ for $-2$.
>
> (b) $\mathbf{x} = (e^{-2t} + e^{-t},\ -2e^{-2t} - e^{-t})$. At $t = 10$: $x = 4.5402\times10^{-5}$, $y = -4.5404\times10^{-5}$, slope $\approx -1.00005$, the slope of the slow eigenline $(1, -1)$. At $t = -10$: $x \approx 4.852\times10^{8}$, $y \approx -9.704\times10^{8}$, slope $\approx -1.99995$, the slope of the fast eigenline $(1, -2)$.
>
> (c) Write $\mathbf{x}(t) = e^{\lambda_2t}\big(c_2\boldsymbol\alpha_2 + c_1e^{(\lambda_1 - \lambda_2)t}\boldsymbol\alpha_1\big)$. The bracket tends to $c_2\boldsymbol\alpha_2$ as $t \to \infty$, since $\lambda_1 - \lambda_2 < 0$, and the scalar $e^{\lambda_2t}$ is positive, so $\mathbf{x}(t)/|\mathbf{x}(t)| \to \operatorname{sign}(c_2)\boldsymbol\alpha_2/|\boldsymbol\alpha_2|$ (given $c_2 \ne 0$). Similarly, write $\mathbf{x}(t) = e^{\lambda_1t}\big(c_1\boldsymbol\alpha_1 + c_2e^{(\lambda_2 - \lambda_1)t}\boldsymbol\alpha_2\big)$, and as $t \to -\infty$, $e^{(\lambda_2 - \lambda_1)t} \to 0$ because $\lambda_2 - \lambda_1 > 0$ and $t \to -\infty$ together make the exponent negative and large. So the direction tends to $\pm\boldsymbol\alpha_1$. (If $c_2 = 0$ or $c_1 = 0$ the trajectory is on an eigenline.) This is the node-sketching principle.

> **Solution 17.16**
>
> (a) $A = -2I$ (a star sink) and $B = \begin{bmatrix}-2 & 1\\ 0 & -2\end{bmatrix}$ (a defective sink node): both have $T = -4$, $D = 4$.
>
> (b) $A = 0$ (everything constant: neutrally stable) and $B = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}$ (solutions $(c_1 + c_2t, c_2)$, unstable). Both have $T = D = 0$.
>
> (c) $(T, D) = (-3, 2)$ has $\Delta = 9 - 8 = 1 > 0$, in the interior of the node region: the eigenvalues $-1$ and $-2$ are distinct and real, so $A$ is diagonalizable with two distinct eigenvalues and the portrait is always a sink node. A matrix with distinct eigenvalues can only differ from another in the directions of its eigenlines, not in type. The diagram determines the type except on the parabola $\Delta = 0$ and at the origin.

## 17.10 Summary

The phase plane turns a linear system $\mathbf{x}' = A\mathbf{x}$ into geometry. A solution is a moving point, its path is a trajectory, and the velocity of the point at $\mathbf{x}$ is $A\mathbf{x}$. Trajectories never cross (a consequence of uniqueness and time-shift invariance), the origin is always a critical point, and a trajectory can approach it but cannot reach it in finite time.

The shape of the portrait is fixed by the eigenvalues. Real eigenvalues of opposite sign give a saddle; of the same sign a node (trajectories tangent to the slow eigenline near the origin and parallel to the fast one far away); complex eigenvalues give spirals or, if the real part is zero, closed curves (centres). The direction of rotation is the sign of the lower-left entry $c$. Repeated eigenvalues give a star (complete) or a defective node (one eigenline). A single zero eigenvalue gives a line of critical points.

Stability depends on the real parts of the eigenvalues. Apart from the borderline cases named below, the type is encoded by the trace $T$ and the determinant $D$ of $A$, via $\lambda = (T \pm \sqrt{T^2 - 4D})/2$.

- Asymptotically stable if and only if $T < 0$ and $D > 0$; unstable if $D < 0$ or $T > 0$, and also at $T = D = 0$ unless $A$ is the zero matrix.
- $D < 0$: saddle. $D > 0$: node if $T^2 > 4D$, spiral if $T^2 < 4D$ and $T \ne 0$, centre if $T = 0$.
- The parabola $D = T^2/4$ holds the stars and defective nodes; the axis $D = 0$ holds the lines of critical points.
- A parameter moving through a model traces a path in the diagram, and crossing a boundary changes the type.

## Sources

Course: MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011 (Arthur Mattuck, Haynes Miller and the 18.03SC team), https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/.

- Session 34 (Qualitative behaviour of linear systems; phase portraits): the notes The Phase Plane; Sketching the Basic Linear Systems; Sketching More General Linear Systems; Trace-Determinant Diagram; Appendix: A Computer-Generated Portrait Gallery; the applets Linear Phase Portraits: Cursor Entry and Matrix Entry (instructions); Practice Problems 34 with solutions; the problem-solving videos on the trace-determinant diagram and on the phase portrait as a parameter varies (transcripts).
- Problem Set 9, Part I (Problem 2) and Part II (Problems 2 and 3) with solutions: adapted in Exercises 2, 6 and 7 and used for Example 17.4's design. The Final Exam, Question 9: adapted in Exercise 8. Practice Problems 34: adapted in Exercise 16 and in Section 17.6.
- 18.03 lecture 27 (2006 series transcript, a model of two states advertising for tourists): the model in Section 17.1 and Exercise 13.
- Earlier chapters of this book are cited for eigenvalues and eigenvectors, repeated eigenvalues (Chapter 16), the oscillator (Chapter 7) and poles and stability (Chapter 15); Chapter 18 returns to the existence and uniqueness theorem.
- Author-created material (all numbers in worked examples and exercises except where stated as adapted): the rotation-rule derivation (17.5) and the defective-node twist rule, Theorem 17.2's proof, Worked examples 17.1 to 17.4, the damped-oscillator path of Section 17.7, the robustness remarks in Section 17.8 and Exercises 3, 4, 5, 9 to 15 (Exercise 14 is marked "Beyond the course"). The classification in Exercise 13 beyond the lecture's first case is the author's own analysis.
