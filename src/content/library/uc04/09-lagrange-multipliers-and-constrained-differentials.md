## 9.1 Optimizing when the variables are not free

A packaging engineer has to design an open crate that holds exactly 16 litres while using as little board as possible. In Chapter 6 we solved exactly this problem (Worked example 6.7): we used the volume condition $xyz = 16$ to write $z = 16/(xy)$, substituted, and minimized a function of two free variables. That worked because the condition was easy to solve for $z$.

Now change the condition. Suppose the crate must instead fit a curved shelf, so that its dimensions satisfy $x^4 + y^4 + z^4 + xy + yz + zx = 6$. Nobody wants to solve that equation for $z$. Or think of a gas in a cylinder, described by its pressure $p$, volume $v$ and temperature $T$. These three quantities are tied together by the ideal gas law $pv = nRT$ ($n$ the amount of gas, $R$ a constant). A physicist who studies the energy of the gas usually wants to keep all three variables in the formulas, because each of them is physically meaningful, rather than eliminate one of them.

Lecture 13 of 18.02 opens with exactly this situation. Denis Auroux states the goal: to minimize or maximize a function $f(x, y, z)$ whose variables are "no longer independent", because they are related by an equation of the form $g(x, y, z) = c$. If the relation is simple we can solve for one variable and fall back on Chapter 6. If it is not, we need a new method. Auroux also points out why the old method cannot simply be reused: the critical points of $f$ itself typically do not satisfy the constraint, so they are not even candidates.

This chapter has two halves that belong together.

The first half (Sections 9.2 to 9.8) is the **method of Lagrange multipliers**: a way to find the largest and smallest values of $f$ on the set where $g = c$, without solving the constraint. We will see why it works (with a proof), how to decide whether an answer is a maximum or a minimum, how to use it with three variables, and what the mysterious multiplier $\lambda$ actually measures.

The second half (Sections 9.9 to 9.12) asks a question that the first half makes unavoidable. If $x$, $y$ and $z$ are tied together, what does a partial derivative such as $\partial w/\partial x$ even mean? When $x$ changes, something else has to change too, and the answer depends on *what*. We will learn a notation that says what is held fixed, and two reliable methods, differentials and the chain rule, for computing such constrained rates without ever solving the constraint. The chapter ends with a first look at partial differential equations (Section 9.13) and a review of the methods of the whole unit on partial derivatives (Section 9.14).

## 9.2 Level curves that touch: the geometric idea

### A problem we could solve another way

Lecture 13 begins with a problem chosen because we can check the answer by other means. We use the same kind of problem with different numbers: find the point of the hyperbola $xy = 8$ that is closest to the origin.

The distance from $(x, y)$ to the origin is $\sqrt{x^2 + y^2}$. A square root is unpleasant to differentiate, and a positive quantity is smallest exactly when its square is smallest, so we minimize the squared distance instead:

$$
\text{minimize } f(x, y) = x^2 + y^2 \quad\text{subject to}\quad g(x, y) = xy = 8 .
$$

Here $f$ is called the **objective function** (the thing to optimize) and $g$ the **constraint function**; the equation $g = 8$ is the **constraint**.

### Shrinking circles

The level curves of $f$ are circles centred at the origin: $f = k$ is the circle of radius $\sqrt{k}$. Picture the hyperbola drawn on top of these circles. The circle $f = 50$ (radius about 7.07) cuts the hyperbola in four points, so the value $50$ is achieved on the constraint. So is $32$: the circle of radius $\sqrt{32} \approx 5.66$ also meets the hyperbola in four points. Now let $k$ decrease. For small $k$, say $k = 8$, the circle of radius $2.83$ misses the hyperbola completely: no point of the constraint has $f = 8$.

Somewhere between these the circles stop meeting the hyperbola. The last value of $k$ for which the circle still meets the hyperbola is the minimum of $f$ on the constraint. At that moment the circle does not cross the hyperbola; it just *touches* it. As Auroux puts it, the limiting case is "when the circle is tangent to the hyperbola".

<!-- visual:f9-1 -->

The figure shows this. The grey circles are level curves of $f$; the hyperbola $xy = 8$ is drawn in a second colour. The circle $f = 16$ (radius 4) touches each branch at one point, $(2\sqrt2, 2\sqrt2)$ and $(-2\sqrt2, -2\sqrt2)$. At a touching point two arrows are drawn: $\nabla f$ and $\nabla g$. Notice that they point along the same line.

### From tangency to parallel gradients

Recall from Chapter 8 that the gradient of a function is perpendicular to its level curves. If a level curve of $f$ and a level curve of $g$ are tangent at a point, they share a tangent line there. Their normal lines then coincide too, so $\nabla f$ and $\nabla g$ both lie along the same normal line: they are **parallel**. Parallel vectors are proportional; one is a scalar multiple of the other. The scalar is traditionally called $\lambda$ (the Greek letter lambda, "l" for Lagrange):

$$
\nabla f = \lambda\, \nabla g .
$$

Auroux stresses two points about this equation. First, the two gradients need not have the same length, which is why we need the factor $\lambda$. Second, they may point in opposite directions, which simply makes $\lambda$ negative. The sign of $\lambda$ tells us nothing about whether we have a maximum or a minimum.

The picture is convincing but it is not a proof. It suggests a principle, and Section 9.4 proves it: *at a constrained maximum or minimum, the level curve of $f$ is tangent to the constraint curve*.

> **Where the picture misleads.** The "shrinking circles" story uses the fact that $f$ measures distance, so its level curves are nested circles. For a general $f$ there is no distance and no closest point, and the level curves can have any shape. What survives in general is only the tangency, and that is all the method uses. Auroux makes the same remark to a student in Lecture 13: in the general setting "there is no closest point involved anymore".

## 9.3 The method of Lagrange multipliers

### The equations

Write the vector equation $\nabla f = \lambda\nabla g$ one component at a time. With two variables it says $f_x = \lambda g_x$ and $f_y = \lambda g_y$ (subscripts denote partial derivatives, as in Chapter 5: $f_x = \partial f/\partial x$). That is two equations in three unknowns, $x$, $y$ and $\lambda$. Something is missing, and Auroux names it: $x$ and $y$ are not independent, so we must also impose the constraint itself. That gives three equations in three unknowns.

> **The method of Lagrange multipliers**
>
> To find the maximum or minimum of $f(x, y, z)$ subject to the constraint $g(x, y, z) = c$, solve the system
>
> $f_x = \lambda g_x, \qquad f_y = \lambda g_y, \qquad f_z = \lambda g_z, \qquad g(x, y, z) = c$
>
> for the unknowns $x$, $y$, $z$ and $\lambda$. With two variables, drop the $z$-equation and the $z$'s. The solutions $(x, y, z)$ are the **constrained critical points**; the number $\lambda$ is the **Lagrange multiplier**. Then compare the values of $f$ at the constrained critical points (and, if the constraint set has edges or runs off to infinity, at those edges and in those limits; also at any constraint point where $\nabla g = \mathbf 0$, see Section 9.4).

The counting works the same way in every dimension: with $n$ variables there are $n$ gradient equations and one constraint, $n + 1$ equations for the $n + 1$ unknowns $x_1, \ldots, x_n, \lambda$.

Why "multiplier"? A student asks exactly this in Lecture 13, and the answer is plain: $\lambda$ is the number by which you must multiply $\nabla g$ to get $\nabla f$.

### Solving the equations

There is no general recipe for solving the Lagrange system. Auroux is frank about it: sometimes it is easy, sometimes it needs a computer. In practice a few tricks cover most textbook problems:

- Eliminate $\lambda$ first: solve each gradient equation for $\lambda$ and set the expressions equal (the 18.02SC notes call this "solving symmetrically").
- When an equation has the form $(\text{something})\cdot y = 0$, split into cases: $y = 0$, or the something is zero. Never divide by a quantity that might be zero.
- When the gradient equations are linear in $x$ and $y$, as below, treat them as a linear system and use the determinant.
- Use the constraint last, to pin down the remaining scale.

> **Worked example 9.1: the point of $xy = 8$ closest to the origin**
>
> **Set up.** $f = x^2 + y^2$, $g = xy$, constraint $g = 8$. The gradients are $\nabla f = \langle 2x, 2y\rangle$ and $\nabla g = \langle y, x\rangle$.
>
> **Lagrange equations.** $2x = \lambda y$, $2y = \lambda x$, $xy = 8$.
>
> **A linear system.** Following the method of Lecture 13, rewrite the first two equations as $2x - \lambda y = 0$ and $\lambda x - 2y = 0$, that is, $\begin{bmatrix} 2 & -\lambda\\ \lambda & -2\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix} = \begin{bmatrix} 0\\ 0\end{bmatrix}$. This homogeneous system always has the solution $x = y = 0$, but $(0, 0)$ violates $xy = 8$. A nonzero solution exists only if the determinant vanishes (Chapter 2): $\det = (2)(-2) - (-\lambda)(\lambda) = \lambda^2 - 4 = 0$, so $\lambda = 2$ or $\lambda = -2$.
>
> **Case $\lambda = 2$.** Both equations say $x = y$. The constraint gives $x^2 = 8$, so $x = \pm 2\sqrt2$: the points $(2\sqrt2, 2\sqrt2)$ and $(-2\sqrt2, -2\sqrt2)$.
>
> **Case $\lambda = -2$.** Both equations say $y = -x$. The constraint becomes $-x^2 = 8$: no real solution.
>
> **Values.** At both points $f = 8 + 8 = 16$, so the squared distance is 16 and the distance is 4. The two points tie for the minimum.
>
> **Reading $\lambda$ off the picture.** At $(2\sqrt2, 2\sqrt2)$, $\nabla f = \langle 4\sqrt2, 4\sqrt2\rangle$ and $\nabla g = \langle 2\sqrt2, 2\sqrt2\rangle$: the first is exactly twice the second, as $\lambda = 2$ says.
>
> **Check by substitution.** On the hyperbola $y = 8/x$, so $f = x^2 + 64/x^2$. Its derivative $2x - 128/x^3$ vanishes when $x^4 = 64$, that is $x^2 = 8$, giving $f = 8 + 8 = 16$. The same answer.

Is 16 really the *minimum*? The method only produced candidates. Here geometry settles it: on the hyperbola, $f$ grows without bound as the point runs off to infinity along either branch, so a smallest value exists and must be at a candidate. There is no maximum at all; Auroux notes that the maximum is "infinity because the point can go as far as you want from the origin". Section 9.5 discusses this question systematically.

## 9.4 Why the method works: the proof

Section 9.2 gave a picture; now we prove the statement. The course offers two arguments, one geometric and one analytic (18.02SC Notes: Proof of Lagrange Multipliers, and Lecture 13). We give both, and then add the one hypothesis that the course leaves implicit.

### The idea: only some directions are allowed

At an ordinary (unconstrained) maximum or minimum, every partial derivative is zero: moving in *any* direction does not change $f$ to first order. Auroux's key observation is that at a constrained extremum this is true "only in the allowed directions", the directions that stay on the constraint $g = c$. Moving along the constraint, $f$ can only go down (at a maximum) or only go up (at a minimum), so its first-order rate of change in those directions is zero. In the language of Chapter 8: for every unit vector $\mathbf u$ tangent to the constraint,

$$
\left(\frac{df}{ds}\right)_{\mathbf u} = \nabla f\cdot\mathbf u = 0 .
$$

So $\nabla f$ is perpendicular to every tangent direction of the constraint, that is, perpendicular to the constraint itself. But $\nabla g$ is perpendicular to the level set $g = c$ too. Two vectors that are both perpendicular to the same curve (in the plane) or the same surface (in space) are parallel. That is the whole argument. The rest of this section makes each step precise.

### Precise statement

> **Theorem 9.1 (Lagrange multipliers)**
>
> Let $f$ and $g$ be functions of $(x, y, z)$ with continuous partial derivatives, and let $P$ be a point with $g(P) = c$ and $\nabla g(P) \neq \mathbf 0$. If $f$, restricted to the surface $g = c$, has a local maximum or a local minimum at $P$, then there is a number $\lambda$ with $\nabla f(P) = \lambda\,\nabla g(P)$. The same holds with two variables (constraint curve $g(x, y) = c$).

The words "local maximum on the surface" mean: $f(P) \geq f(Q)$ for every point $Q$ of the surface $g = c$ that is close enough to $P$. Points off the surface do not count.

### Step 1: the derivative along any curve in the surface vanishes

Let $\mathbf r(t) = \langle x(t), y(t), z(t)\rangle$ be any differentiable curve that lies in the surface $g = c$ and passes through $P$ at $t = 0$. Define the one-variable function

$$
h(t) = f(\mathbf r(t)) = f(x(t), y(t), z(t)) .
$$

Because the curve stays on the surface and $P$ is a local maximum of $f$ on the surface, $h(t) \leq h(0)$ for all $t$ near 0: the one-variable function $h$ has a local maximum at $t = 0$. (For a minimum, reverse the inequality.) By one-variable calculus $h'(0) = 0$. By the chain rule in vector form (Chapter 8), $h'(t) = \nabla f(\mathbf r(t))\cdot\mathbf r'(t)$. Therefore

$$
\nabla f(P)\cdot\mathbf r'(0) = 0 .
$$

The same reasoning applied to $g$ needs no extremum at all: $g(\mathbf r(t)) = c$ for every $t$, so its derivative is zero, and $\nabla g(P)\cdot\mathbf r'(0) = 0$. (This is the proof from Chapter 8 that gradients are perpendicular to level surfaces.)

So **both** gradients are perpendicular to the velocity vector $\mathbf r'(0)$ of **every** curve in the surface through $P$.

### Step 2: enough curves exist

Step 1 is only useful if the velocity vectors $\mathbf r'(0)$ fill up the whole tangent plane. This is where the hypothesis $\nabla g(P) \neq \mathbf 0$ enters. Since $\nabla g(P) \neq \mathbf 0$, at least one partial derivative is nonzero; say $g_z(P) \neq 0$ (otherwise rename the variables). The **implicit function theorem** (a theorem of advanced calculus that 18.02 uses without proof, and which we also take on trust) guarantees that near $P$ the surface $g = c$ is the graph $z = \varphi(x, y)$ of a function with continuous partial derivatives. Write $P = (x_0, y_0, z_0)$. For any numbers $a$ and $b$, the curve

$$
\mathbf r(t) = \big\langle x_0 + at,\ y_0 + bt,\ \varphi(x_0 + at, y_0 + bt)\big\rangle
$$

lies in the surface, passes through $P$ at $t = 0$, and has velocity $\mathbf r'(0) = \langle a, b, a\varphi_x + b\varphi_y\rangle$. Taking $(a, b) = (1, 0)$ and $(0, 1)$ gives two tangent vectors

$$
\mathbf u = \langle 1, 0, \varphi_x\rangle, \qquad \mathbf v = \langle 0, 1, \varphi_y\rangle,
$$

which are not parallel (look at their first two components).

### Step 3: two vectors perpendicular to the same plane are parallel

By Steps 1 and 2, $\nabla f(P)$ is perpendicular to both $\mathbf u$ and $\mathbf v$, and so is $\nabla g(P)$. In Chapter 2 we met the one vector direction perpendicular to two non-parallel vectors: the direction of the cross product $\mathbf N = \mathbf u\times\mathbf v$. Precisely, a vector $\mathbf w$ with $\mathbf w\cdot\mathbf u = 0$ and $\mathbf w\cdot\mathbf v = 0$ is a multiple of $\mathbf N$. (Proof: $\mathbf u$, $\mathbf v$ and $\mathbf N$ are three vectors with nonzero determinant $|\mathbf N|^2$, so $\mathbf w = \alpha\mathbf u + \beta\mathbf v + \gamma\mathbf N$; dotting with $\mathbf u$ and $\mathbf v$ gives two equations whose only solution is $\alpha = \beta = 0$, because the $2\times 2$ system has determinant $|\mathbf u|^2|\mathbf v|^2 - (\mathbf u\cdot\mathbf v)^2 = |\mathbf N|^2 \neq 0$.) Hence $\nabla f(P) = \mu\mathbf N$ and $\nabla g(P) = \nu\mathbf N$ with $\nu \neq 0$ because $\nabla g(P) \neq \mathbf 0$. Then

$$
\nabla f(P) = \frac{\mu}{\nu}\,\nabla g(P),
$$

which is the theorem with $\lambda = \mu/\nu$. ∎

With two variables the argument is shorter: the constraint curve has a single tangent direction $\mathbf T$ at $P$ (again by the implicit function theorem), and in the plane the vectors perpendicular to a nonzero $\mathbf T$ form one line. Both gradients lie on that line, so they are parallel. Exercise 10 asks you to write this out.

<!-- visual:f9-2 -->

The figure illustrates Steps 1 to 3 on a sphere. Two curves on the surface pass through the point $P$; their velocity vectors $\mathbf u$ and $\mathbf v$ span the tangent plane. The gradients $\nabla f$ and $\nabla g$ both stand straight out of that plane, so they line up.

### The geometric proof in the plane

The 18.02SC notes also give a purely pictorial argument for two variables, which is worth knowing because it explains *which* level curve touches. Draw the constraint curve, a circle say, together with level curves of $f$ labelled with their values. Start at a level, say $w = 17$, that misses the circle; the maximum on the circle is less than 17. Lower the level until the level curve first touches the circle, at some point $P$ and some value, say $w = 14$. Moving away from $P$ along the circle in either direction lands on lower level curves, so $P$ is a local maximum on the circle. Since the level curve $w = 14$ and the circle are tangent at $P$, their normal vectors $\nabla f$ and $\nabla g$ are parallel. Continuing down, the last level curve to touch the circle gives a local minimum by the same argument. This version assumes the level curves are smooth curves that sweep across the circle in an orderly way; the analytic proof above needs no such assumption.

### The hypothesis $\nabla g \neq \mathbf 0$ is necessary

The course states the method without this hypothesis, and in every course example it holds automatically. *Beyond the course:* here is what goes wrong without it. Minimize $f(x, y) = x$ on the curve $y^2 = x^3$ (so $g = y^2 - x^3$, $c = 0$). Since $y^2 \geq 0$, every point of the curve has $x^3 \geq 0$, so $x \geq 0$, and $x = 0$ only at the origin. The minimum is $0$, at $(0, 0)$. But the Lagrange system $1 = \lambda(-3x^2)$, $0 = \lambda(2y)$, $y^2 = x^3$ has *no* solutions: the second equation forces $\lambda = 0$ (which contradicts the first) or $y = 0$, hence $x = 0$, and then the first equation reads $1 = 0$. The method misses the minimum because the curve has a sharp point (a *cusp*) at the origin, where $\nabla g = \langle -3x^2, 2y\rangle = \mathbf 0$. The safe procedure is: solve the Lagrange system, and separately list any points of the constraint where $\nabla g = \mathbf 0$ as extra candidates.

> **Key idea: why Lagrange works**
>
> At a constrained extremum, $f$ has zero rate of change in every direction tangent to the constraint, so $\nabla f$ is perpendicular to the constraint. So is $\nabla g$. Two vectors perpendicular to the same curve or surface are parallel: $\nabla f = \lambda\nabla g$. The argument needs $\nabla g \neq \mathbf 0$ at the point.

## 9.5 Is it a maximum or a minimum?

### No second derivative test

Students in Lecture 13 asked at once how to tell whether a solution is a maximum or a minimum. Auroux's answer comes as a warning: the method does not tell you, and the second derivative test of Chapter 6 cannot be used, because only the directions tangent to the constraint matter. (A second-order test for constrained problems does exist, but it is considerably more complicated and not part of the course.) What remains is simple and always works when the extreme values exist:

> **Deciding max or min**
>
> 1. Find all solutions of the Lagrange system (and any constraint points where $\nabla g = \mathbf 0$).
> 2. If the constraint set has edges (endpoints of an arc, edges of a piece of surface), add those points as candidates.
> 3. If the constraint set is unbounded, find what $f$ does far out.
> 4. Compare the values. Provided the extreme value exists, it is the largest (or smallest) value in the list.

The proviso in step 4 matters: the method finds candidates for extreme values that exist; it cannot create one. Closed and bounded constraint sets, such as a circle, an ellipse or a sphere, always have a maximum and a minimum for a continuous $f$ (the extreme value theorem of Chapter 6). Unbounded ones need the far-out analysis of step 3.

> **Worked example 9.2: extreme values on the unit circle**
>
> Find the largest and smallest values of $f(x, y) = x^2 - 2x + 3y^2$ on the unit circle $x^2 + y^2 = 1$.
>
> **Equations.** $g = x^2 + y^2$, $\nabla f = \langle 2x - 2, 6y\rangle$, $\nabla g = \langle 2x, 2y\rangle$:
>
> $2x - 2 = 2\lambda x, \qquad 6y = 2\lambda y, \qquad x^2 + y^2 = 1 .$
>
> **Split the second equation.** $6y - 2\lambda y = 2y(3 - \lambda) = 0$, so $y = 0$ or $\lambda = 3$.
>
> **Case $y = 0$.** The constraint gives $x = \pm 1$. At $(1, 0)$ the first equation reads $0 = 2\lambda$, so $\lambda = 0$; at $(-1, 0)$ it reads $-4 = -2\lambda$, so $\lambda = 2$.
>
> **Case $\lambda = 3$.** The first equation becomes $2x - 2 = 6x$, so $x = -\tfrac12$; the constraint gives $y^2 = \tfrac34$, $y = \pm\tfrac{\sqrt3}{2}$.
>
> **Compare values.**
>
> | point | $\lambda$ | $f = x^2 - 2x + 3y^2$ |
> |---|---|---|
> | $(1, 0)$ | 0 | $1 - 2 + 0 = -1$ |
> | $(-1, 0)$ | 2 | $1 + 2 + 0 = 3$ |
> | $(-\tfrac12, \pm\tfrac{\sqrt3}{2})$ | 3 | $\tfrac14 + 1 + \tfrac94 = \tfrac72$ |
>
> The circle is closed and bounded, so both extremes exist: the maximum is $\tfrac72$ at $(-\tfrac12, \pm\tfrac{\sqrt3}{2})$ and the minimum is $-1$ at $(1, 0)$.
>
> **The other candidate.** $(-1, 0)$ is neither the global maximum nor the global minimum. It is a local minimum on the circle: with $x = \cos t$, $y = \sin t$, the function becomes $f = 1 + 2\sin^2 t - 2\cos t$, whose second derivative $4\cos 2t + 2\cos t$ equals $4 - 2 = 2 > 0$ at $t = \pi$.
>
> **The case $\lambda = 0$.** At $(1, 0)$ the gradient of $f$ itself is zero: $(1, 0)$ is an ordinary critical point of $f$ that happens to lie on the circle. Then $\nabla f = 0\cdot\nabla g$, and the method finds it with $\lambda = 0$.

The interactive figure lets you walk around this circle.

<!-- visual:i9-1 -->

Drag the point around the unit circle (or use the angle slider). The figure draws $\nabla f$ and $\nabla g$ at the point, the level curve of $f$ through the point, and the readouts show $f$, the rate of change $df/dt$ of $f$ along the circle, and the quantity $f_xg_y - f_yg_x$, which is zero exactly when the two gradients are parallel. The default point, at angle $60^\circ$, is not a critical point: there $df/dt = 2\sqrt3 \approx 3.46$. Move the point until $df/dt$ reads zero and you will find exactly the four candidates of the table. Notice that each time $df/dt$ is zero, the level curve of $f$ through the point is tangent to the circle.

### When the constraint has ends

> **Worked example 9.3: a rectangle under a line**
>
> A rectangle in the first quadrant has one corner at the origin, two sides along the axes, and the opposite corner $(x, y)$ on the line $3x + 4y = 12$. Which corner gives the largest area?
>
> **Equations.** $f = xy$ (the area), $g = 3x + 4y = 12$. Then $\nabla f = \langle y, x\rangle$, $\nabla g = \langle 3, 4\rangle$, so $y = 3\lambda$, $x = 4\lambda$. Substituting into the constraint: $12\lambda + 12\lambda = 12$, so $\lambda = \tfrac12$, $x = 2$, $y = \tfrac32$, area $3$.
>
> **The ends.** The allowed corners form the segment of the line from $(4, 0)$ to $(0, 3)$. Its endpoints are not found by the Lagrange equations, and must be checked separately: both give a degenerate rectangle of area $0$.
>
> **Conclusion.** Comparing $3$ with $0$ and $0$: the maximum area is $3$, at the corner $(2, \tfrac32)$.

This is the "checking the boundary" example of the 18.02SC notes, with different numbers. Recitation 28 meets the same issue: maximizing the perimeter $4x + 4y$ of a rectangle inscribed in the ellipse $x^2 + 4y^2 = 4$, Joel Lewis compares the Lagrange candidate with the two endpoints $(0, 1)$ and $(2, 0)$ of the quarter-ellipse before declaring the maximum $4\sqrt5$.

When the constraint runs off to infinity, the notes' other example is to minimize the perimeter $2x + 2y$ of the same kind of rectangle with corner on the hyperbola $xy = 9$. The Lagrange equations $2 = \lambda y$, $2 = \lambda x$ give $x = y$, hence $x = y = 3$ and perimeter $12$. The "ends" of the constraint are infinitely far out along the axes, where one side of the rectangle becomes enormous and the perimeter tends to infinity. So the single candidate is the minimum, and there is no maximum.

> **Warning: the sign of $\lambda$ does not classify the point**
>
> In Worked example 9.2 the minimum has $\lambda = 0$, a local minimum has $\lambda = 2$, and the maximum has $\lambda = 3$. Whether $\nabla f$ and $\nabla g$ point the same way or opposite ways depends on how $g$ is written (replacing $g$ by $-g$ flips every $\lambda$), not on the type of the point. Problem Set 6 asks students to observe on the Lagrange multiplier Mathlet that the gradients point the same way when $\lambda > 0$ and opposite ways when $\lambda < 0$; that is all the sign says.

## 9.6 Three variables and applied problems

### The crate again, without eliminating anything

The 18.02SC notes on Lagrange multipliers return to the cardboard box of Chapter 6 and solve it as a constrained problem, explaining why: "eliminating one variable is not always easy". We do the same with the crate of Worked example 6.7, so that the two methods can be compared on one problem.

> **Worked example 9.4: the cheapest crate by Lagrange multipliers**
>
> **Problem.** The crate is $x$ wide, $y$ deep and $z$ high (decimetres, all positive). Its bottom and its left and right sides are double board, front and back single. Minimize the board used, $w = 2xy + 2xz + 4yz$, subject to $g = xyz = 16$.
>
> **Gradients.** $\nabla w = \langle 2y + 2z,\ 2x + 4z,\ 2x + 4y\rangle$ and $\nabla g = \langle yz,\ xz,\ xy\rangle$.
>
> **Lagrange equations.** $2y + 2z = \lambda yz$, $2x + 4z = \lambda xz$, $2x + 4y = \lambda xy$, $xyz = 16$.
>
> **Solve symmetrically.** All variables are positive, so we may divide each equation by the product on its right:
>
> $\lambda = \dfrac{2y + 2z}{yz} = \dfrac{2}{z} + \dfrac{2}{y}, \qquad \lambda = \dfrac{2x + 4z}{xz} = \dfrac{2}{z} + \dfrac{4}{x}, \qquad \lambda = \dfrac{2x + 4y}{xy} = \dfrac{2}{y} + \dfrac{4}{x} .$
>
> The first two expressions share the term $2/z$, so $2/y = 4/x$, that is $x = 2y$. The first and third share $2/y$, so $2/z = 4/x$, that is $x = 2z$. Hence $y = z = x/2$.
>
> **Constraint.** $xyz = x\cdot\tfrac{x}{2}\cdot\tfrac{x}{2} = \tfrac{x^3}{4} = 16$, so $x^3 = 64$ and $x = 4$, $y = z = 2$. The multiplier is $\lambda = \tfrac22 + \tfrac22 = 2$.
>
> **Check.** At $(4, 2, 2)$: $\nabla w = \langle 8, 16, 16\rangle$ and $\nabla g = \langle 4, 8, 8\rangle$; indeed $\nabla w = 2\nabla g$. The board used is $w = 16 + 16 + 16 = 48\ \text{dm}^2$, the same answer as Chapter 6.
>
> **Why it is the minimum.** The Lagrange system has this single solution. Chapter 6 showed that $w$ grows without bound near every edge of the allowed region (when any dimension tends to $0$ or to infinity), so a minimum exists and it must be this point.

Compare the two methods. Elimination produced a function of two variables with fractions; Lagrange kept a pleasant symmetry among $x$, $y$ and $z$ and turned the problem into ratios. Neither is always better. When the constraint cannot be solved, only Lagrange is available.

### A pattern worth noticing

In the crate, each Lagrange equation compared a partial derivative of the cost with a partial derivative of the volume. The 18.02SC notes solve their box (board cost $4yz + 2xz + 3xy$, volume $xyz = 3$) the same way and get dimensions $2$, $1$, $\tfrac32$ with $w = 18$. Course problems such as the open-top wooden drawer (Exercise 6 below) invert the roles: maximize the volume with the cost fixed. The tangency condition does not care which function is the objective: if $\nabla f = \lambda\nabla g$ with $\lambda \neq 0$, then $\nabla g = (1/\lambda)\nabla f$. For boxes, where cost and volume simply scale when all dimensions are scaled, the optimal proportions of the two problems also agree.

### An extreme point of a surface

A different kind of three-variable problem appears on the 18.02 Exam 2 (Problem 5): find the Lagrange equations for the point of the surface $x^4 + y^4 + z^4 + xy + yz + zx = 6$ at which $x$ is largest, without solving them. Here the objective is simply $f(x, y, z) = x$, with $\nabla f = \langle 1, 0, 0\rangle$, and the equations are

$$
1 = \lambda(4x^3 + y + z), \qquad 0 = \lambda(4y^3 + x + z), \qquad 0 = \lambda(4z^3 + x + y),
$$

together with the constraint. The exam's part (b) then asks for the tangent plane at that point, and its solution gives a pleasant shortcut: the level surfaces of $f$ are the planes $x = \text{const}$, and at the extreme point the surface is tangent to one of them, so the tangent plane is $x = x_0$. The same reasoning applies to the simpler "sphere example" in the course notes: on the unit sphere, $f = y$ has $\nabla f = \langle 0, 1, 0\rangle = \lambda\langle 2x, 2y, 2z\rangle$, forcing $x = z = 0$ and $y = \pm 1$; the tangent planes at the extreme points are $y = \pm 1$.

### Applications

The method is used wherever something is optimized under a budget or a conservation law. The 18.02SC notes mention utility functions under budget constraints in economics. Problem Set 6 has a striking physical example: a current $I$ arriving at resistors in parallel splits into currents $I_1, I_2, \ldots$ with $I_1 + I_2 + \cdots = I$, and the currents that actually flow are the ones that minimize the power lost as heat, $I_1^2R_1 + I_2^2R_2 + \cdots$. Exercise 7 carries this out; the Lagrange equations reproduce the familiar law that the voltage across parallel resistors is the same.

## 9.7 An advanced example: the cheapest golden pyramid

Lecture 13 ends with an example that Auroux calls "advanced", one he did not dare to put on a problem set. It shows the method at its best: a problem whose direct formulation is hopeless becomes simple once the right variables and the right constraint are chosen.

### The problem

A pyramid is to be built on a given triangular base in the $xy$-plane, with a given volume. Its four faces are the base and three triangular side faces. The side faces are to be covered in gold, so their total area should be as small as possible. Where should the apex go?

The volume of a pyramid is one third of the base area times the height. The base area is given, so fixing the volume fixes the height $h$. Only the horizontal position of the apex is free. Let $P = (x, y, h)$ be the apex and $Q = (x, y, 0)$ the point directly below it.

### The wrong variables

One could write the three side areas as half the lengths of cross products and minimize over $x$ and $y$. Auroux reports that "the formulas are just too complicated": lengths of cross products bring square roots of messy expressions. The way out is better variables.

### The right variables

Call the side lengths of the base triangle $a_1$, $a_2$, $a_3$ (given numbers) and let $u_1$, $u_2$, $u_3$ be the distances from $Q$ to the three sides (assume $Q$ lies inside the triangle). Consider the side face over side $i$. Its area is $\tfrac12 a_i$ times its height, measured within the face from the apex $P$ to side $i$. That height is the hypotenuse of a right triangle whose legs are the vertical segment $PQ$, of length $h$, and the horizontal segment from $Q$ perpendicular to side $i$, of length $u_i$. So the face height is $\sqrt{u_i^2 + h^2}$ and the total side area is

$$
f(u_1, u_2, u_3) = \tfrac12 a_1\sqrt{u_1^2 + h^2} + \tfrac12 a_2\sqrt{u_2^2 + h^2} + \tfrac12 a_3\sqrt{u_3^2 + h^2} .
$$

The three distances are not independent. Cut the base triangle into three smaller triangles by joining $Q$ to the three vertices. The small triangle on side $i$ has base $a_i$ and height $u_i$, and the three pieces fill the base triangle, whose area $A$ is known. So

$$
g(u_1, u_2, u_3) = \tfrac12 a_1u_1 + \tfrac12 a_2u_2 + \tfrac12 a_3u_3 = A .
$$

### The Lagrange equations

The partial derivative of $f$ with respect to $u_1$ is $\tfrac12 a_1\cdot\dfrac{u_1}{\sqrt{u_1^2 + h^2}}$ (chain rule on the square root), and $\partial g/\partial u_1 = \tfrac12 a_1$. So the first Lagrange equation is

$$
\frac{1}{2}a_1\frac{u_1}{\sqrt{u_1^2 + h^2}} = \lambda\cdot\frac{1}{2}a_1 \quad\Longrightarrow\quad \frac{u_1}{\sqrt{u_1^2 + h^2}} = \lambda .
$$

The side length $a_1$ cancels, which is the simplification Auroux promised ("trust me, it will get better"). The other two equations read the same with $u_2$ and $u_3$. So

$$
\frac{u_1}{\sqrt{u_1^2 + h^2}} = \frac{u_2}{\sqrt{u_2^2 + h^2}} = \frac{u_3}{\sqrt{u_3^2 + h^2}} .
$$

Lecture 13 concludes "if you think about it" that $u_1 = u_2 = u_3$. Here is the thinking. The function $\phi(u) = u/\sqrt{u^2 + h^2}$ has derivative

$$
\phi'(u) = \frac{\sqrt{u^2 + h^2} - u\cdot\dfrac{u}{\sqrt{u^2 + h^2}}}{u^2 + h^2} = \frac{(u^2 + h^2) - u^2}{(u^2 + h^2)^{3/2}} = \frac{h^2}{(u^2 + h^2)^{3/2}} > 0,
$$

so $\phi$ is strictly increasing and takes each value at most once. Equal values of $\phi$ force equal arguments: $u_1 = u_2 = u_3$.

**The point $Q$ is equidistant from the three sides of the base: it is the *incentre* of the triangle**, the centre of its inscribed circle, and the common distance is the inradius $r$. From the constraint, $\tfrac12(a_1 + a_2 + a_3)r = A$, so $r = A/s$ where $s = \tfrac12(a_1 + a_2 + a_3)$ is the semiperimeter, and the smallest side area is

$$
f_{\min} = \tfrac12(a_1 + a_2 + a_3)\sqrt{r^2 + h^2} = s\sqrt{r^2 + h^2} .
$$

> **Worked example 9.5: a pyramid on a 3-4-5 triangle**
>
> **Data.** Base triangle with vertices $(0, 0)$, $(4, 0)$, $(0, 3)$: sides $a_1 = 4$ (on the $x$-axis), $a_2 = 3$ (on the $y$-axis), $a_3 = 5$ (the hypotenuse, on the line $3x + 4y = 12$). Area $A = \tfrac12\cdot 4\cdot 3 = 6$. Volume $8$, so $\tfrac13\cdot 6\cdot h = 8$ and $h = 4$.
>
> **Optimal apex.** Semiperimeter $s = 6$, inradius $r = A/s = 1$. The incentre is the point at distance 1 from both axes, $Q = (1, 1)$; check its distance to the hypotenuse: $|3 + 4 - 12|/5 = 1$. The apex goes at $(1, 1, 4)$, with $\lambda = \phi(1) = 1/\sqrt{17}$ and side area $6\sqrt{17} \approx 24.739$.
>
> **Comparison: apex over the centroid.** The centroid of the base is $(\tfrac43, 1)$. Its distances to the sides are $u_1 = 1$ (to $y = 0$), $u_2 = \tfrac43$ (to $x = 0$) and $u_3 = |4 + 4 - 12|/5 = \tfrac45$ (to the hypotenuse). The constraint checks: $\tfrac12(4\cdot 1 + 3\cdot\tfrac43 + 5\cdot\tfrac45) = \tfrac12(4 + 4 + 4) = 6$. The side area is $2\sqrt{17} + \tfrac32\sqrt{\tfrac{16}{9} + 16} + \tfrac52\sqrt{\tfrac{16}{25} + 16} = 2\sqrt{17} + 2\sqrt{10} + 2\sqrt{26} \approx 8.246 + 6.325 + 10.198 = 24.769$, a little more than at the incentre, as it must be.

Why is the critical point a minimum, not a maximum? *Beyond the course:* each term $\sqrt{u_i^2 + h^2}$ is a convex function (its graph is a hyperbola branch, curving upward), so $f$ is convex (its graph lies above each of its tangent planes). Write $\mathbf u^\ast$ for the Lagrange solution $u_1 = u_2 = u_3 = r$. For any other allowed $\mathbf u$, convexity gives $f(\mathbf u) \geq f(\mathbf u^\ast) + \nabla f(\mathbf u^\ast)\cdot(\mathbf u - \mathbf u^\ast) = f(\mathbf u^\ast) + \lambda\,\nabla g\cdot(\mathbf u - \mathbf u^\ast)$, and the last term is $\lambda\,(g(\mathbf u) - g(\mathbf u^\ast)) = 0$ because $g$ is linear and equals $A$ at both points. So $f(\mathbf u) \geq f(\mathbf u^\ast)$ everywhere on the constraint, boundary included: the critical point is the minimum. As a sanity check, the largest values occur at the corners of the triangle (for example $f \approx 26.49$ with $Q$ at the corner $(4, 0)$).

<!-- visual:i9-2 -->

In the interactive figure you can be the architect. Drag the foot $Q$ of the apex anywhere in the 3-4-5 base triangle. The three distances $u_1$, $u_2$, $u_3$, the constraint check $\tfrac12\sum a_iu_i = 6$ and the total side area update as you move. Start at the centroid (the default, side area $24.769$) and try to beat $24.739$: you can only tie it, at $(1, 1)$, where the three distances become equal. Watch the constraint readout stay at 6 wherever you drag: the three distances always trade off against each other.

> **Limitation of the model**
>
> The constraint $\tfrac12\sum a_iu_i = A$ uses the fact that the three small triangles fill the base exactly, which holds only when $Q$ lies inside (or on the edge of) the base triangle. If the apex were placed over a point outside the base, the pieces would overlap, and the constraint as written would be false. The interactive therefore keeps $Q$ in the closed triangle.

## 9.8 What the multiplier measures (supplementary)

Recitation 29 remarks that once the points are found, "lambda isn't important to us. It doesn't affect f." That is true for finding the optimum. But $\lambda$ carries useful information of its own, which the solution to Problem Set 6 hints at when it remarks that in the resistor problem "λ is none other than the voltage". *Beyond the course:* here is the general statement.

Suppose that for each value of the constraint constant $c$ near some $c_0$, the problem "optimize $f$ subject to $g = c$" has an optimal point $\mathbf x^\ast(c)$ that depends differentiably on $c$, with multiplier $\lambda(c)$. Write $F(c) = f(\mathbf x^\ast(c))$ for the optimal value.

> **Theorem 9.2 (the multiplier is the rate of change of the optimum)**
>
> Under these assumptions, $F'(c) = \lambda(c)$.

**Proof.** By the chain rule, $F'(c) = \nabla f(\mathbf x^\ast(c))\cdot\dfrac{d\mathbf x^\ast}{dc}$. At the optimum $\nabla f = \lambda\nabla g$, so $F'(c) = \lambda\,\nabla g(\mathbf x^\ast(c))\cdot\dfrac{d\mathbf x^\ast}{dc}$. But $g(\mathbf x^\ast(c)) = c$ for every $c$, and differentiating this identity with the chain rule gives $\nabla g(\mathbf x^\ast(c))\cdot\dfrac{d\mathbf x^\ast}{dc} = 1$. Hence $F'(c) = \lambda$. ∎

Check it on the examples of this chapter.

- Worked example 9.1 with $xy = c$: the closest points are $x = y = \sqrt c$, so $F(c) = 2c$ and $F'(c) = 2$, which is the multiplier $\lambda = 2$ we found.
- Worked example 9.3 with $3x + 4y = c$: the Lagrange equations give $x = 4\lambda$, $y = 3\lambda$, $24\lambda = c$, so $F(c) = xy = 12\lambda^2 = c^2/48$ and $F'(12) = 24/48 = \tfrac12$, which is $\lambda$.
- Worked example 9.4 with volume $V$: all lengths scale like $V^{1/3}$ and areas like $V^{2/3}$, so $F(V) = 48\,(V/16)^{2/3}$ and $F'(16) = 48\cdot\tfrac23\cdot\tfrac1{16} = 2$, again $\lambda$.

So $\lambda$ answers the question every engineer asks next: *how much does the optimum improve if the constraint is relaxed a little?* For the crate, one more litre of capacity costs about $\lambda = 2\ \text{dm}^2$ of extra board. In economics, where $g = c$ is a budget, $\lambda$ is called the *shadow price* of the budget. In the resistor problem, Exercise 7 shows that $\lambda$ is twice the common voltage: the minimum power loss $F(I) = V\cdot I$ (with $V$ itself proportional to $I$) grows at the rate $2V$ per extra ampere.

## 9.9 Non-independent variables: which partial derivative?

### A paradox from Lecture 14

So far, whenever we wrote $\partial f/\partial x$ we meant: vary $x$, hold every other variable fixed. Lecture 14 opens by showing how this innocent convention breaks down. Take

$$
f(x, y) = x + y, \qquad\text{so}\qquad \frac{\partial f}{\partial x} = 1 .
$$

Now change variables by $x = u$, $y = u + v$. In the new variables $f = u + (u + v) = 2u + v$, so $\partial f/\partial u = 2$. But $x$ and $u$ are *the same variable*. How can the rate of change of $f$ with respect to $x$ be 1 while its rate of change with respect to $u = x$ is 2?

Auroux's resolution: the two symbols differ not in what is varied but in what is *held fixed*. $\partial f/\partial x$ varies $x$ keeping $y$ constant; $\partial f/\partial u$ varies $u$ (the same thing) keeping $v$ constant. Keeping $v = y - x$ constant while $x$ increases forces $y$ to increase as well, and $f = x + y$ then grows twice as fast. The usual notation is dangerous precisely because it does not say what is kept constant.

### Two answers on a paraboloid

The Mattuck notes (Non-independent Variables, Part 1) give a geometric version of the same phenomenon. Let

$$
w = x^2 + y^2 + z^2, \qquad\text{where}\qquad z = x^2 + y^2 .
$$

The constraint says the point $(x, y, z)$ lies on a paraboloid, and $w$ is the squared distance from the origin. What is $\partial w/\partial x$ at the point $P = (1, 1, 2)$?

*If $x$ and $y$ are the independent variables*, $z$ is a function of them. Hold $y = 1$ and vary $x$. By the chain rule,

$$
\frac{\partial w}{\partial x} = 2x + 2z\,\frac{\partial z}{\partial x} = 2x + 2z\cdot 2x = 2 + 2\cdot 2\cdot 2 = 10 \quad\text{at } P.
$$

(Check by substitution: $w = x^2 + y^2 + (x^2 + y^2)^2$ has $x$-derivative $2x + 4x^3 + 4xy^2 = 2 + 4 + 4 = 10$.)

*If $x$ and $z$ are the independent variables*, eliminate $y$ instead, using $y^2 = z - x^2$:

$$
w = x^2 + (z - x^2) + z^2 = z + z^2, \qquad \frac{\partial w}{\partial x} = 0 .
$$

Both computations are correct. They answer different questions, because they move the point along different paths on the surface.

<!-- visual:f9-3 -->

The figure shows the two paths through $P$. Holding $y = 1$ moves the point along the parabola $z = x^2 + 1$ in the plane $y = 1$, climbing away from the origin: $w$ increases, at rate 10. Holding $z = 2$ moves it along the horizontal circle $x^2 + y^2 = 2$ at height 2, every point of which is at the same distance $\sqrt{2 + 4} = \sqrt6$ from the origin: $w$ does not change at all.

Mattuck draws the conclusion sharply: when the variables are not independent, "an expression like ∂w/∂x has no definite meaning" until we say which variables are independent.

### The notation

The fix, which Auroux jokingly blames on physicists and chemists, is to write the variables held fixed as subscripts:

$$
\left(\frac{\partial w}{\partial x}\right)_y \quad\text{(vary } x\text{, hold } y \text{ fixed, let } z \text{ adjust)}, \qquad \left(\frac{\partial w}{\partial x}\right)_z \quad\text{(vary } x\text{, hold } z \text{ fixed, let } y \text{ adjust)}.
$$

Read $(\partial w/\partial x)_y$ as "the partial of $w$ with respect to $x$, with $y$ held constant". In the paraboloid example, $(\partial w/\partial x)_y = 10$ and $(\partial w/\partial x)_z = 0$ at $P$. In the paradox, $(\partial f/\partial x)_y = 1$ while $(\partial f/\partial x)_v = (\partial f/\partial u)_v = 2$, and there is no contradiction left.

Notice the clash with older notation: a subscript used to mean "differentiate with respect to this", as in $f_x$; now a subscript outside the parentheses means "hold this fixed". Context tells them apart.

The lower letters always list the independent variables: the one in the denominator, which varies, and the ones in the subscript, which stay fixed. Every variable *not* mentioned is a dependent variable that changes in whatever way the constraints require. With more variables and more freedom we list more fixed variables. If $w = f(x, y, z, t)$ with one constraint $xy = zt$, three of the four variables are independent, and we write things like $(\partial w/\partial x)_{y, t}$: vary $x$, hold $y$ and $t$, and let $z$ adjust. Recitation 30 makes the same point about $(\partial w/\partial z)_{x, y}$: what matters most in the notation is the variable that is *missing*, here $t$, because that is the one that changes behind the scenes.

### Formal and actual partial derivatives

To keep the two kinds of derivative apart, the Mattuck notes (Part 3) use two names:

- **formal partial derivatives** $f_x, f_y, f_z, \ldots$: computed from the formula for $f$ as if all variables were independent;
- **actual partial derivatives** such as $(\partial f/\partial x)_y$: rates of change that take the relations between the variables into account.

For example, let $f = x^2yz$ with the constraint $z = x + 2y$. The formal derivatives are $f_x = 2xyz$, $f_y = x^2z$, $f_z = x^2y$. Some actual ones, computed with the chain rule (each time, the variable that is not mentioned is the one that adjusts):

$$
\begin{aligned}
\left(\frac{\partial f}{\partial x}\right)_y &= f_x + f_z\left(\frac{\partial z}{\partial x}\right)_y = 2xyz + x^2y\cdot 1,\\
\left(\frac{\partial f}{\partial y}\right)_x &= f_y + f_z\left(\frac{\partial z}{\partial y}\right)_x = x^2z + x^2y\cdot 2,\\
\left(\frac{\partial f}{\partial z}\right)_x &= f_y\left(\frac{\partial y}{\partial z}\right)_x + f_z = x^2z\cdot\tfrac12 + x^2y .
\end{aligned}
$$

At $(x, y, z) = (1, 1, 3)$ these are $7$, $5$ and $\tfrac52$, while the formal derivatives are $6$, $3$ and $1$. Substitution confirms the first: $f = x^2y(x + 2y) = x^3y + 2x^2y^2$ has $\partial f/\partial x = 3x^2y + 4xy^2 = 7$.

### Three meanings of one rate

Lecture 14 illustrates all of this with a triangle. We follow it with our own numbers.

> **Worked example 9.6: how fast does a right triangle's area change with its angle?**
>
> **Set up.** A triangle has sides $a$ and $b$ with angle $\theta$ between them. Its area is $A = \tfrac12 ab\sin\theta$ (base $a$, height $b\sin\theta$). Now require the triangle to be a right triangle with hypotenuse $b$ (right angle opposite $b$). Then $a$ is the side adjacent to $\theta$, and the constraint is $a = b\cos\theta$. Take $a = 2$, $\theta = \tfrac{\pi}{4}$, so $b = 2/\cos\tfrac\pi4 = 2\sqrt2$ and $A = \tfrac12\cdot 2\cdot 2\sqrt2\cdot\tfrac{\sqrt2}{2} = 2$.
>
> **Meaning 1: ignore the constraint, hold $a$ and $b$.** This is the formal partial $(\partial A/\partial\theta)_{a, b} = \tfrac12 ab\cos\theta = \tfrac12\cdot 2\cdot 2\sqrt2\cdot\tfrac{\sqrt2}{2} = 2$. Geometrically we rotate side $b$ about the vertex, and the triangle stops being a right triangle.
>
> **Meaning 2: keep the right angle, hold $a$.** Now $b$ must adjust, $b = a/\cos\theta$, and $A = \tfrac12 a\cdot\tfrac{a}{\cos\theta}\sin\theta = \tfrac12 a^2\tan\theta$. So $(\partial A/\partial\theta)_a = \tfrac12 a^2\sec^2\theta = \tfrac12\cdot 4\cdot 2 = 4$. The far vertex climbs straight up as $\theta$ grows; the triangle gets taller.
>
> **Meaning 3: keep the right angle, hold $b$.** Now $a = b\cos\theta$ adjusts, and $A = \tfrac12 b^2\sin\theta\cos\theta = \tfrac14 b^2\sin 2\theta$. So $(\partial A/\partial\theta)_b = \tfrac12 b^2\cos 2\theta = \tfrac12\cdot 8\cdot\cos\tfrac{\pi}{2} = 0$. With the hypotenuse fixed, the right-angle vertex moves on a semicircle, and at $45^\circ$ the area is at its maximum, so its rate of change is zero.
>
> **Three different answers, $2$, $4$ and $0$,** to "the" rate of change of $A$ with respect to $\theta$, each correct for its own question.

<!-- visual:f9-4 -->

The figure draws the triangle and the three ways of increasing $\theta$ by a small amount: rotating $b$ with $a$ and $b$ fixed, raising the far vertex with $a$ fixed, and sliding the right-angle vertex along the semicircle with $b$ fixed. A student in Lecture 14 asked whether we could also hold the third side fixed; Auroux agreed that this is yet another rate. Whenever two of the variables are free, any choice of what to hold fixed gives a legitimate, different derivative.

## 9.10 Constrained differentials

In Worked example 9.6 we could solve the constraint, so Auroux calls the computation "method zero": solve, substitute, differentiate. On an exam, he warns, the constraint will be chosen so that you cannot. The two real methods are differentials (this section) and the chain rule (Section 9.11). Both rest on one idea.

### Differentiate the constraint

If $g(x, y, z) = c$ for all the points we consider, then $g$ does not change, so its differential is zero:

$$
dg = g_x\,dx + g_y\,dy + g_z\,dz = 0 .
$$

This single linear relation among $dx$, $dy$, $dz$ encodes, at the level of first derivatives, how each variable depends on the others. Solve it for whichever differential belongs to the dependent variable.

> **Worked example 9.7: rates on a surface we cannot solve**
>
> The variables satisfy $x^2 + 2yz + z^3 = 9$, and we look near $(x, y, z) = (2, 2, 1)$ (check: $4 + 4 + 1 = 9$). How does $z$ change with $x$ and $y$?
>
> **Differentiate.** $dg = 2x\,dx + 2z\,dy + (2y + 3z^2)\,dz = 0$. At the point: $4\,dx + 2\,dy + 7\,dz = 0$.
>
> **Solve for the dependent differential.** $dz = -\tfrac47\,dx - \tfrac27\,dy$. Viewing $z$ as a function of $x$ and $y$, the coefficients are its partial derivatives: $(\partial z/\partial x)_y = -\tfrac47$ and $(\partial z/\partial y)_x = -\tfrac27$. Equivalently, holding $y$ fixed means setting $dy = 0$, which leaves $dz = -\tfrac47\,dx$.
>
> **Numerical sanity check.** Hold $y = 2$ and move $x$ from $2$ to $2.01$. The constraint becomes $z^3 + 4z = 9 - 2.01^2 = 4.9599$. Solving numerically, $z \approx 0.994257$, so $\Delta z/\Delta x \approx -0.5743$, close to $-\tfrac47 \approx -0.5714$. (The small difference is the second-order effect of a finite step.)
>
> **A function of the constrained variables.** Let $f = xyz$. Then $df = yz\,dx + xz\,dy + xy\,dz = 2\,dx + 2\,dy + 4\,dz$ at the point. Substituting $dz$: $df = 2\,dx + 2\,dy + 4(-\tfrac47\,dx - \tfrac27\,dy) = -\tfrac27\,dx + \tfrac67\,dy$. So $(\partial f/\partial x)_y = -\tfrac27$ and $(\partial f/\partial y)_x = \tfrac67$. Compare the formal derivative $f_x = 2$: increasing $x$ alone would raise $f$, but on the surface $z$ must drop, and the drop wins.

### The general formula and its surprising sign

In general, setting $dy = 0$ in $g_x\,dx + g_y\,dy + g_z\,dz = 0$ gives $dz = -(g_x/g_z)\,dx$, so (provided $g_z \neq 0$)

$$
\left(\frac{\partial z}{\partial x}\right)_y = -\frac{g_x}{g_z}, \qquad \left(\frac{\partial z}{\partial y}\right)_x = -\frac{g_y}{g_z} .
$$

Auroux calls this "a very counterintuitive formula" because of the minus sign, which no amount of staring at "$\partial z/\partial x$" would predict, and which appears naturally when the formula is derived. The condition $g_z \neq 0$ is the condition that guarantees the surface can be described near the point as a graph $z = z(x, y)$ (it is sufficient, not necessary: $z^3 = x$ is a graph although $g_z = 3z^2$ vanishes at the origin); it is the same implicit function theorem hypothesis we met in Section 9.4.

### The method of differentials

To compute an actual partial derivative such as $(\partial f/\partial z)_y$, where $f = f(x, y, z)$ and $g(x, y, z) = c$, Lecture 15 summarizes the procedure:

1. Write $df = f_x\,dx + f_y\,dy + f_z\,dz$.
2. Hold $y$ fixed: set $dy = 0$.
3. Get rid of the dependent variable $x$: differentiate the constraint, $g_x\,dx + g_y\,dy + g_z\,dz = 0$, set $dy = 0$, and solve: $dx = -(g_z/g_x)\,dz$.
4. Substitute into $df$: $df = \big(f_z - f_x g_z/g_x\big)\,dz$. The coefficient is the answer:

$$
\left(\frac{\partial f}{\partial z}\right)_y = f_z - f_x\,\frac{g_z}{g_x} .
$$

The Mattuck notes (Part 2) justify the bookkeeping with three rules. Differentials behave like vectors, with $dx$, $dy$, $dz$ playing the roles of $\mathbf i$, $\mathbf j$, $\mathbf k$:

- D1: differentials can be added, subtracted, and multiplied by functions;
- D2: if $x, y, \ldots$ are *independent*, two differentials $A\,dx + B\,dy + \cdots$ and $A_1\,dx + B_1\,dy + \cdots$ are equal only if $A = A_1$, $B = B_1$, and so on;
- D3: one differential can be substituted into another (a consequence of the chain rule).

Rule D2 is what lets us read off partial derivatives as coefficients, and Mattuck warns that it is "emphatically not true" when the variables are dependent: the constraint itself, $4\,dx + 2\,dy + 7\,dz = 0$, is a nonzero combination equal to zero. That is why we always eliminate the dependent differentials *before* comparing coefficients. Mattuck also warns against products and quotients of differentials: $du\,dv$ and $du/dv$ have no meaning in this calculus.

The great practical advantage of differentials, Mattuck notes, is that "one need not take into account whether the variables are dependent or not": you write down every differential, and the algebra keeps track of the dependencies. Recitation 30 makes the same point: once the total differentials are computed, "it really just becomes linear algebra".

### Several constraints

With more constraints the method is unchanged: one differential relation per constraint, then eliminate. The 18.02 Exam 2 (Problem 6) uses two surfaces that intersect in a curve.

> **Worked example 9.8: a curve cut out by two surfaces**
>
> The surfaces $x^2 + y^2 + z^2 = 6$ and $x + yz = 3$ both pass through $(1, 1, 2)$ (check: $1 + 1 + 4 = 6$ and $1 + 2 = 3$). Near that point they meet in a curve along which $y$ and $z$ are functions of $x$. Find $dy/dx$ and $dz/dx$ there.
>
> **Differentiate both constraints.** $2x\,dx + 2y\,dy + 2z\,dz = 0$ and $dx + z\,dy + y\,dz = 0$. At the point: $2\,dx + 2\,dy + 4\,dz = 0$, that is $dx + dy + 2\,dz = 0$; and $dx + 2\,dy + dz = 0$.
>
> **Eliminate $dz$.** Twice the second equation minus the first: $(2 - 1)\,dx + (4 - 1)\,dy + (2 - 2)\,dz = 0$, so $dx + 3\,dy = 0$ and $dy/dx = -\tfrac13$.
>
> **Back-substitute.** From the second equation $dz = -dx - 2\,dy = -dx + \tfrac23\,dx = -\tfrac13\,dx$, so $dz/dx = -\tfrac13$. Check in the first: $1 - \tfrac13 - \tfrac23 = 0$.
>
> **Geometric check.** The curve is perpendicular to both normal vectors $\nabla g_1 = \langle 2, 2, 4\rangle$ and $\nabla g_2 = \langle 1, 2, 1\rangle$, so its tangent direction is their cross product, $\langle 2\cdot 1 - 4\cdot 2,\ 4\cdot 1 - 2\cdot 1,\ 2\cdot 2 - 2\cdot 1\rangle = \langle -6, 2, 2\rangle$, a multiple of $\langle 3, -1, -1\rangle$. Along it, $dy/dx = -\tfrac13$ and $dz/dx = -\tfrac13$, as found.

## 9.11 The chain rule with constraints

### The same computation, written as a chain rule

The second systematic method uses the chain rule with "held fixed" subscripts. To find $(\partial f/\partial z)_y$, Lecture 15 writes the chain rule "in the most mechanical and mindless way": $f$ changes because $x$, $y$ and $z$ change, so

$$
\left(\frac{\partial f}{\partial z}\right)_y = f_x\left(\frac{\partial x}{\partial z}\right)_y + f_y\left(\frac{\partial y}{\partial z}\right)_y + f_z\left(\frac{\partial z}{\partial z}\right)_y .
$$

Two of the rates are trivial: $(\partial y/\partial z)_y = 0$ because $y$ is held fixed, and $(\partial z/\partial z)_y = 1$. The only real unknown is $(\partial x/\partial z)_y$, and we find it by applying the same chain rule to the constraint. Since $g$ stays equal to $c$, its rate of change is zero:

$$
0 = \left(\frac{\partial g}{\partial z}\right)_y = g_x\left(\frac{\partial x}{\partial z}\right)_y + g_z \quad\Longrightarrow\quad \left(\frac{\partial x}{\partial z}\right)_y = -\frac{g_z}{g_x} .
$$

Substituting gives $(\partial f/\partial z)_y = f_z - f_x g_z/g_x$, the formula of Section 9.10. Auroux puts the two computations side by side and observes that they are "exactly the same", the chain rule being the differential computation divided by $dz$ with $y$ held fixed. In a class poll most of his students preferred differentials, but he insists that both are fine and that you should "give both a try". Recitation 30 reaches the same conclusion on the example $w = x^3y - z^2t$, $xy = zt$, finding $(\partial w/\partial z)_{x, y} = -zt$ both ways.

The 18.02SC problems on the chain rule with constraints add a useful observation. For $w = u^3 - uv^2$ with $u = xy$ and $v = u + x$, the derivatives $(\partial w/\partial u)_x$ and $(\partial w/\partial x)_u$ need only the relation $v = u + x$; the equation $u = xy$ is never used, because it involves the variable $y$ that does not appear in the question. Exercise 14 is a variation.

### The gradient of a function restricted by a constraint

A common form of the question hides the constraint inside a new function. Given $f(x, y, z)$ and a relation that makes $z$ a function of $x$ and $y$, define $w(x, y) = f(x, y, z(x, y))$: "$f$ with the constraint built in". What is $\nabla w$? Its components are $\partial w/\partial x = (\partial f/\partial x)_y$ and $\partial w/\partial y = (\partial f/\partial y)_x$, constrained partial derivatives. Recitation 31 ("Gradients - Composition") and the Mattuck notes (Example 4) both do this with only the *values* of the gradients at one point, no formulas at all.

> **Worked example 9.9: a gradient from two gradients**
>
> At $P = (1, 2, 1)$ a function $f$ has $\nabla f = \langle 3, -1, 2\rangle$. The variables satisfy $xy + z^2 = 3$ (check at $P$: $2 + 1 = 3$). Let $w(x, y) = f(x, y, z(x, y))$. Find $\nabla w$ at $(1, 2)$.
>
> **Differentials at $P$.** $df = 3\,dx - dy + 2\,dz$. The constraint gives $y\,dx + x\,dy + 2z\,dz = 0$, that is $2\,dx + dy + 2\,dz = 0$, so $dz = -dx - \tfrac12\,dy$.
>
> **Substitute.** $df = 3\,dx - dy + 2(-dx - \tfrac12\,dy) = dx - 2\,dy$.
>
> **Read off.** Since $w$ and $f$ agree on the constraint, $dw = df = dx - 2\,dy$ with $x$, $y$ independent, so $\nabla w(1, 2) = \langle 1, -2\rangle$.
>
> **Same thing by the formula.** $(\partial f/\partial x)_y = f_x - f_z g_x/g_z = 3 - 2\cdot\tfrac22 = 1$ and $(\partial f/\partial y)_x = f_y - f_z g_y/g_z = -1 - 2\cdot\tfrac12 = -2$.

The general formula, for $g_z \neq 0$, is

$$
\nabla w = \Big\langle f_x - f_z\frac{g_x}{g_z},\ f_y - f_z\frac{g_y}{g_z}\Big\rangle .
$$

### Lagrange's theorem revisited

This formula gives a second, purely computational proof of Lagrange's condition, worth seeing because it connects the two halves of the chapter. Suppose $f$ has a local extremum on the surface $g = c$ at $P$, and $g_z(P) \neq 0$. Near $P$ the surface is the graph of $z(x, y)$, and $w(x, y) = f(x, y, z(x, y))$ is an ordinary function of two *independent* variables with a local extremum at $(x_0, y_0)$. By Chapter 6, both of its partial derivatives vanish there:

$$
f_x - f_z\frac{g_x}{g_z} = 0, \qquad f_y - f_z\frac{g_y}{g_z} = 0 .
$$

Define $\lambda = f_z/g_z$ at $P$. The two equations say $f_x = \lambda g_x$ and $f_y = \lambda g_y$, and $f_z = \lambda g_z$ holds by the definition of $\lambda$. So $\nabla f = \lambda\nabla g$ at $P$. ∎

In words: Lagrange multipliers are what you get from "eliminate $z$ and set the partial derivatives to zero", carried out *without* actually eliminating $z$. The multiplier $\lambda = f_z/g_z$ is the price of the elimination.

### Composite functions of one quantity

Recitation 31 is titled "Gradients - Composition" because $w$ above is a composite of $f$ with the map $(x, y) \mapsto (x, y, z(x, y))$. An even simpler composite is $w = F(u(x, y, z))$, where $u$ is a function of three variables and $F$ a function of one variable. Here $w$ depends on $(x, y, z)$ only through $u$. By the chain rule, $\partial w/\partial x = F'(u)\,u_x$, and similarly for $y$ and $z$, so

$$
\nabla w = F'(u)\,\nabla u .
$$

So $\nabla w$ is parallel to $\nabla u$ wherever $F'(u) \neq 0$, which makes sense: the level surfaces of $w$ are level surfaces of $u$. For example, $w = e^{x^2 + y^2 + z^2}$ has $\nabla w = e^{x^2 + y^2 + z^2}\langle 2x, 2y, 2z\rangle$, pointing radially outward, perpendicular to the spheres on which $w$ is constant.

## 9.12 Rules relating constrained partial derivatives

The Mattuck notes (Part 3) close with three rules that thermodynamics uses constantly. Assume a collection of variables in which *any two* can be chosen as independent and every third is then a function of them; for example $p$, $v$, $T$ for a gas, or $x$, $y$, $z$ on a surface $F(x, y, z) = 0$.

> **Theorem 9.3 (reciprocal, chain and cyclic rules)**
>
> Assume every partial derivative of $F$ that appears in a denominator is nonzero (for the cyclic rule: $F_x$, $F_y$, $F_z$ all nonzero at the point). With $z$ held fixed throughout the first two,
>
> reciprocal rule: $\left(\dfrac{\partial x}{\partial y}\right)_z = \dfrac{1}{(\partial y/\partial x)_z}$; chain rule: $\left(\dfrac{\partial x}{\partial y}\right)_z = \dfrac{(\partial x/\partial t)_z}{(\partial y/\partial t)_z}$;
>
> cyclic rule: $\left(\dfrac{\partial x}{\partial y}\right)_z\left(\dfrac{\partial y}{\partial z}\right)_x\left(\dfrac{\partial z}{\partial x}\right)_y = -1$.

**Proof.** In the first two rules $z$ is constant throughout, so every variable becomes a function of a single other variable, and the rules are the one-variable chain rule ($x$ as a function of $t$ through $y$) and its special case $t = x$. The cyclic rule is different: each factor holds a *different* variable fixed. Let the relation be $F(x, y, z) = 0$. Take $y$, $z$ independent and differentiate $F = 0$ with respect to $y$, holding $z$: $F_x(\partial x/\partial y)_z + F_y = 0$, so $(\partial x/\partial y)_z = -F_y/F_x$. Permuting the letters cyclically, $(\partial y/\partial z)_x = -F_z/F_y$ and $(\partial z/\partial x)_y = -F_x/F_z$. Multiplying,

$$
\left(-\frac{F_y}{F_x}\right)\left(-\frac{F_z}{F_y}\right)\left(-\frac{F_x}{F_z}\right) = -1 . \qquad ∎
$$

The cyclic rule is a warning in disguise. If partial derivatives behaved like fractions, the product would "cancel" to $+1$. It is $-1$, because the three factors hold different things fixed.

Check it on an ideal gas, $pv = nRT$. Holding $T$ fixed, $p = nRT/v$, so $(\partial p/\partial v)_T = -nRT/v^2 = -p/v$. Holding $p$ fixed, $v = nRT/p$, so $(\partial v/\partial T)_p = nR/p = v/T$. Holding $v$ fixed, $T = pv/(nR)$, so $(\partial T/\partial p)_v = v/(nR) = T/p$. The product is $(-p/v)(v/T)(T/p) = -1$. With one mole at $T = 300\ \text{K}$ in $v = 0.025\ \text{m}^3$ ($R = 8.314\ \text{J/(mol K)}$, so $p \approx 99\,768\ \text{Pa}$), the three factors are about $-3.99\times 10^{6}\ \text{Pa/m}^3$, $8.33\times 10^{-5}\ \text{m}^3/\text{K}$ and $3.01\times 10^{-3}\ \text{K/Pa}$, and their product is $-1$ to the accuracy of the rounding.

The same rules handle abstract problems. Mattuck's Example 6 asks, for $w = w(x, r)$ with $r = r(x, \theta)$, for $(\partial w/\partial r)_\theta$. The independent variables must be $r$ and $\theta$, with $x$ dependent. The chain rule gives $(\partial w/\partial r)_\theta = w_x(\partial x/\partial r)_\theta + w_r$, and the reciprocal rule gives $(\partial x/\partial r)_\theta = 1/r_x$, so $(\partial w/\partial r)_\theta = w_x/r_x + w_r$, entirely in terms of formal partial derivatives.

## 9.13 Partial differential equations: a first look

In the review lecture before Exam 2 (Lecture 15), Auroux pauses for what he calls a cultural remark: you need partial derivatives "to understand much of the world that is around you", because so much of physics is written as **partial differential equations**. The Mattuck notes on the subject add a technical reason to meet them now: they give practice with the chain rule and with higher partial derivatives.

### Definition

A **partial differential equation** (PDE) is an equation involving an unknown function of several variables and some of its partial derivatives. A **solution** is a differentiable function that satisfies it. For example,

$$
x\,\frac{\partial w}{\partial x} - y\,\frac{\partial w}{\partial y} = 0
$$

is a PDE for an unknown $w = f(x, y)$. The Mattuck notes observe that $w = x^ny^n$ is a solution for every $n$: $x\cdot nx^{n - 1}y^n - y\cdot nx^ny^{n - 1} = nx^ny^n - nx^ny^n = 0$. In fact (a one-line chain rule computation) every function of the product, $w = F(xy)$, is a solution: $w_x = yF'(xy)$ and $w_y = xF'(xy)$, so $xw_x - yw_y = xyF' - yxF' = 0$. This illustrates a general feature: a PDE has far too many solutions to list. The real problem is always to find the one solution that satisfies extra conditions, called *boundary conditions* or *initial conditions* according to their nature.

### The equations of physics

The Mattuck notes list the most important examples. Here $w_{xx}$ means $\partial^2w/\partial x^2$.

| equation | formula | describes |
|---|---|---|
| Laplace (3D) | $w_{xx} + w_{yy} + w_{zz} = 0$ | steady-state temperature; gravitational and electrostatic potential in empty space |
| Poisson | $w_{xx} + w_{yy} + w_{zz} = f(x, y, z)$ | steady temperature with heat sources and sinks |
| wave (1D) | $w_{xx} = \dfrac{1}{c^2}w_{tt}$ | waves travelling at speed $c$ |
| heat or diffusion (1D) | $w_{xx} = \dfrac{1}{a^2}w_t$ | temperature in a rod; concentration of a diffusing substance |

The two-dimensional versions drop the $z$ terms (or, for the wave and heat equations, add a $w_{yy}$ term to the left). Lecture 15 writes the heat equation in space as $\partial f/\partial t = k\,(f_{xx} + f_{yy} + f_{zz})$, for the temperature $f(x, y, z, t)$ at a point at time $t$; the constant $k$ measures how well heat flows through the material. Auroux stresses that how to *solve* PDEs is not a topic of 18.02 (nor of 18.03, ordinary differential equations); recognizing them and checking solutions is.

Two relations between the equations are worth noticing. If a temperature distribution is in a *steady state*, unchanging in time, then $w_t = 0$ and the heat equation becomes Laplace's equation. And the gravitational or electrostatic potential $\phi$ satisfies Laplace's equation in regions free of mass or charge, with the force field recovered as $\mathbf F = -\nabla\phi$; Mattuck's comment is that "we live our lives surrounded by its solutions". All of these equations are second order. Mattuck adds, tongue in cheek, that either Nature is content with laws that need only second derivatives, or these are the only laws humans are intelligent enough to formulate.

### Checking solutions

The skill this course expects is to verify that a given function satisfies a PDE, which is pure differentiation.

**Two-dimensional Laplace equation.** $w = x^2 - y^2$: $w_{xx} = 2$, $w_{yy} = -2$, sum $0$. $w = \ln(x^2 + y^2)$ for $(x, y) \neq (0, 0)$: $w_x = \dfrac{2x}{x^2 + y^2}$, and by the quotient rule $w_{xx} = \dfrac{2(x^2 + y^2) - 2x\cdot 2x}{(x^2 + y^2)^2} = \dfrac{2y^2 - 2x^2}{(x^2 + y^2)^2}$. By symmetry $w_{yy} = \dfrac{2x^2 - 2y^2}{(x^2 + y^2)^2}$, and the sum is $0$.

**Three-dimensional Laplace equation.** Let $r = \sqrt{x^2 + y^2 + z^2}$ and $w = 1/r$ (the potential of a point mass, up to a constant), defined away from the origin. Since $r^2 = x^2 + y^2 + z^2$, differentiating gives $2r\,r_x = 2x$, so $r_x = x/r$. By the chain rule, $w_x = -\dfrac{1}{r^2}\cdot\dfrac{x}{r} = -\dfrac{x}{r^3}$. Differentiating again with the product rule,

$$
w_{xx} = -\frac{1}{r^3} - x\cdot\left(-\frac{3}{r^4}\right)\frac{x}{r} = -\frac{1}{r^3} + \frac{3x^2}{r^5} .
$$

Adding the three similar terms, $w_{xx} + w_{yy} + w_{zz} = -\dfrac{3}{r^3} + \dfrac{3(x^2 + y^2 + z^2)}{r^5} = -\dfrac{3}{r^3} + \dfrac{3}{r^3} = 0$.

> **Worked example 9.10: a cooling rod**
>
> A metal rod with insulated sides lies along $0 \leq x \leq \pi$, and its temperature $w(x, t)$ satisfies the heat equation $w_{xx} = \tfrac13 w_t$ (so $a^2 = 3$). Show that $w = 5e^{-12t}\sin 2x$ is a solution, and describe it.
>
> **Derivatives.** $w_x = 10e^{-12t}\cos 2x$ and $w_{xx} = -20e^{-12t}\sin 2x = -4w$. Also $w_t = -60e^{-12t}\sin 2x = -12w$, so $\tfrac13 w_t = -4w$. Both sides equal $-4w$: it is a solution.
>
> **Numbers.** At $x = \tfrac\pi4$, $t = 0.1$: $w = 5e^{-1.2} \approx 1.506$, $w_{xx} = -4w \approx -6.024$ and $\tfrac13 w_t = -4w \approx -6.024$.
>
> **Meaning.** The ends $x = 0$ and $x = \pi$ stay at temperature $0$ (since $\sin 0 = \sin 2\pi = 0$), the initial profile $5\sin 2x$ has a warm half and a cold half, and the whole profile decays by the factor $e^{-12t}$: the rod relaxes towards the steady state $w = 0$, which satisfies Laplace's equation $w_{xx} = 0$.
>
> **Why $-12$?** For $w = e^{-\kappa t}\sin kx$ the equation $w_{xx} = \tfrac{1}{a^2}w_t$ requires $-k^2 = -\kappa/a^2$, that is $\kappa = a^2k^2 = 3\cdot 4 = 12$. Wigglier profiles (larger $k$) die out faster.

## 9.14 Unit review: the methods of Exam 2

Chapters 5 to 9 form the second unit of the course, which ends with Exam 2. Lecture 15 reviews its topics, and Auroux tells the class what to expect: computing gradients, approximations and rates of change; reading a contour plot; a max/min problem; Lagrange multipliers; the chain rule; and constrained partial derivatives. The table collects the methods and where this book develops them.

| task | method | chapter |
|---|---|---|
| tangent plane to $z = f(x, y)$ at $(x_0, y_0)$ | $z - z_0 = f_x(x - x_0) + f_y(y - y_0)$ | 5, 7 |
| linear approximation | $\Delta f \approx f_x\Delta x + f_y\Delta y + f_z\Delta z = \nabla f\cdot\Delta\mathbf r$ | 7 |
| tangent plane to a level surface $g = c$ | normal vector $\nabla g$ | 8 |
| directional derivative | $(df/ds)_{\mathbf u} = \nabla f\cdot\mathbf u$, $\mathbf u$ a unit vector | 8 |
| critical points and their type | $f_x = f_y = 0$; second derivative test $AC - B^2$ | 6 |
| global max/min | compare critical points, boundary, infinity | 6 |
| chain rule, change of variables | $w_u = w_xx_u + w_yy_u + \cdots$ | 7 |
| constrained optimization | Lagrange: $\nabla f = \lambda\nabla g$, $g = c$; compare values | 9 |
| constrained partial derivatives | differentials or chain rule; eliminate the dependent differential | 9 |

Two of Auroux's exam remarks are worth repeating. First, a Lagrange problem may ask only for the equations: "before you start solving, check whether the problem asks you to solve them or not". Second, on the topic of constrained derivatives, "you can be sure that I will make sure that you cannot solve for a variable you want to remove", so method zero (solve and substitute) is not available.

> **Worked example 9.11: an exam-style warm-up**
>
> Let $f(x, y) = xy^2 - x^2$ and $P = (1, 2)$, where $f = 4 - 1 = 3$.
>
> **Gradient.** $f_x = y^2 - 2x = 2$ and $f_y = 2xy = 4$ at $P$, so $\nabla f(P) = \langle 2, 4\rangle$.
>
> **Tangent plane** to the graph at $(1, 2, 3)$: $z - 3 = 2(x - 1) + 4(y - 2)$, that is $z = 2x + 4y - 7$.
>
> **Linear approximation** of $f(1.1, 1.9)$: $\Delta x = 0.1$, $\Delta y = -0.1$, so $f \approx 3 + 2(0.1) + 4(-0.1) = 2.8$. The exact value is $1.1\cdot 1.9^2 - 1.1^2 = 3.971 - 1.21 = 2.761$.
>
> **Directional derivative** in the direction of $\langle 3, 4\rangle$: the unit vector is $\mathbf u = \langle \tfrac35, \tfrac45\rangle$, and $\nabla f\cdot\mathbf u = \tfrac65 + \tfrac{16}{5} = \tfrac{22}{5} = 4.4$.

## 9.15 Exercises

1. **(Concept)** The function $f(x, y) = x + y$ has $\nabla f = \langle 1, 1\rangle$, which is never zero, so $f$ has no critical points. Explain why $f$ nevertheless has a maximum and a minimum on the unit circle $x^2 + y^2 = 1$, and find them by Lagrange multipliers, with the values of $\lambda$.
2. **(Computation)** Find the largest and smallest values of $f(x, y) = 2x + y$ on the ellipse $x^2 + 4y^2 = 8$.
3. **(Computation)** (Adapted from Practice Exam 2A, Problem 5.) A box in the first octant has one corner at the origin, three faces in the coordinate planes, and the opposite corner $(x, y, z)$ on the paraboloid $x^2 + y^2 + z = 4$. Use Lagrange multipliers to find the box of largest volume.
4. **(Computation)** (Modelled on Recitation 29.) Find the maximum and minimum of $f(x, y, z) = x^2 + 2x + 3y^2 + 4z^2$ on the unit sphere $x^2 + y^2 + z^2 = 1$.
5. **(Computation)** (Adapted from Problems: Lagrange Multipliers, Problem 2.) Find the largest and smallest values of $f(x, y) = x^2 + 4xy + y^2$ on the quarter circle $x^2 + y^2 = 1$, $x \geq 0$, $y \geq 0$.
6. **(Application)** (Adapted from the course problem on Lagrange multipliers.) An open-top drawer has two sides and a back costing $\$3$ per square foot, a bottom costing $\$1$ per square foot and a front costing $\$5$ per square foot. Find the dimensions of the drawer of largest volume that can be made for $\$144$, and the value of $\lambda$. What does $\lambda$ tell you?
7. **(Application)** (Adapted from Problem Set 6, Problem 2.) A current of $I = 6$ amperes divides among three resistors in parallel, $R_1 = 2$, $R_2 = 3$, $R_3 = 6$ ohms, into currents $I_1 + I_2 + I_3 = 6$. Assuming the currents minimize the power loss $I_1^2R_1 + I_2^2R_2 + I_3^2R_3$, find them, the minimal loss and $\lambda$. Show that $I_kR_k$ (the voltage across resistor $k$) is the same for all three.
8. **(Concept)** True or false? Give a reason or a counterexample. (a) At a maximum of $f$ on the constraint $g = c$, $\nabla f = \mathbf 0$. (b) If $\lambda > 0$ at a solution of the Lagrange equations, the point is a maximum. (c) Every solution of the Lagrange equations is a local maximum or a local minimum of $f$ on the constraint. (d) A continuous $f$ has a maximum and a minimum on the unit sphere.
9. **(Proof)** Use Lagrange multipliers to prove that the distance from a point $P_0 = (x_0, y_0, z_0)$ to the plane $Ax + By + Cz = D$ is $\dfrac{|Ax_0 + By_0 + Cz_0 - D|}{\sqrt{A^2 + B^2 + C^2}}$, and that the closest point is $P_0 + t\langle A, B, C\rangle$ for a suitable $t$. Check with $P_0 = (1, 2, 3)$ and the plane $2x - y + 2z = 3$.
10. **(Proof)** Prove the two-variable Lagrange theorem: suppose $f(x, y)$ restricted to the curve $g(x, y) = c$ has a local extremum at $P$, $\nabla g(P) \neq \mathbf 0$, and near $P$ the curve is traced by a differentiable $\mathbf r(t)$ with $\mathbf r(0) = P$ and $\mathbf r'(0) \neq \mathbf 0$. Show that $\nabla f(P) = \lambda\nabla g(P)$ for some $\lambda$.
11. **(Concept)** (Modelled on Lecture 14.) Let $f = xy$, and change variables by $x = u$, $y = u + v$. At $(u, v) = (1, 2)$ compute $(\partial f/\partial x)_y$ and $(\partial f/\partial u)_v$. Since $x = u$, explain why they differ.
12. **(Computation)** (Adapted from Problem Set 6, Problem 3.) Let $w$ be the area of the right triangle with vertices $(0, 0)$, $(x, 0)$, $(x, y)$, and let $\theta$ be its angle at the origin, so $y = x\tan\theta$. Compute $(\partial w/\partial x)_\theta$ and $(\partial w/\partial\theta)_x$ (a) by expressing $w$ in terms of $x$ and $\theta$, (b) by the chain rule, (c) by differentials. Evaluate at $x = 2$, $\theta = \tfrac\pi3$, and (d) explain the value of $(\partial w/\partial\theta)_x$ geometrically.
13. **(Computation)** (Adapted from Practice Exam 2A, Problem 7.) Suppose $xy^2 + x^2z = 6$ and let $w = x^2y$. Express $(\partial w/\partial z)_y$ as a function of $x$, $y$, $z$ and evaluate it at $(1, 2, 2)$.
14. **(Computation)** (Adapted from Problems: The Chain Rule with Constraints.) Let $w = u^2v + v^3$, $u = xy$ and $v = u - 2x$. Find $(\partial w/\partial u)_x$ and $(\partial w/\partial x)_u$ by the chain rule and by differentials, and evaluate both at $x = 1$, $y = 3$.
15. **(Computation)** (Adapted from Exam 2, Problem 6.) The surfaces $x^3 + y^2 - z^2 = 1$ and $xy + yz + zx = 3$ intersect in a curve through $(1, 1, 1)$ along which $y$ and $z$ are functions of $x$. Find $dy/dx$ and $dz/dx$ at that point, and check your answer with a cross product.
16. **(Computation)** (Modelled on Recitation 31.) At $P = (1, 1, 2)$ a function $f(x, y, z)$ has $\nabla f = \langle 2, -1, 4\rangle$, and the variables satisfy $z = x^2 + y^2$. (a) Find the gradient at $(1, 1)$ of $w(x, y) = f(x, y, z(x, y))$. (b) Find the gradient at $(1, 2)$ of $h(x, z) = f(x, y(x, z), z)$, where $y > 0$.
17. **(Proof and computation)** (a) For the relation $xyz = 6$, compute the three factors of the cyclic rule at $(1, 2, 3)$ and check that their product is $-1$. (b) Prove the reciprocal rule $(\partial x/\partial y)_z\,(\partial y/\partial x)_z = 1$ for a relation $F(x, y, z) = 0$ using differentials, stating where you need $F_x \neq 0$ and $F_y \neq 0$.
18. **(Computation)** (a) Which of $x^3 - 3xy^2$, $x^3 + y^3$ and $e^{2x}\cos 2y$ satisfy the two-dimensional Laplace equation? (b) Find $\kappa$ so that $w = e^{-\kappa t}\sin 3x$ satisfies the heat equation $w_{xx} = \tfrac12 w_t$. (c) Show that $w = x^2 + y^2 - 2z^2$ satisfies the three-dimensional Laplace equation.
19. **(Application)** For the crate of Worked example 9.4, the required volume is raised from 16 to 16.5 litres. Use Theorem 9.2 to estimate the new minimal amount of board, and compare with the exact value.
20. **(Computation)** (Adapted from Exam 2, Problem 5.) Write the Lagrange multiplier equations for the point of the surface $x^4 + y^4 + z^4 + xy + yz + zx = 6$ at which $z$ is largest (do not solve them). Given that the highest point is $(x_0, y_0, z_0)$, find the tangent plane there. Why does a highest point exist?

### Solutions

> **Solution 9.1**
>
> Points of the circle are not free: we may only move along the circle, and $f$ only needs zero rate of change in the direction *along* the circle, not in every direction. The circle is closed and bounded and $f$ is continuous, so a maximum and a minimum exist.
>
> Lagrange: $g = x^2 + y^2$, so $1 = 2\lambda x$ and $1 = 2\lambda y$. Then $\lambda \neq 0$ and $x = y = 1/(2\lambda)$. The constraint gives $2/(4\lambda^2) = 1$, so $\lambda^2 = \tfrac12$, $\lambda = \pm\tfrac{1}{\sqrt2}$.
>
> For $\lambda = \tfrac{1}{\sqrt2}$: $x = y = \tfrac{1}{\sqrt2}$, $f = \sqrt2$ (maximum). For $\lambda = -\tfrac{1}{\sqrt2}$: $x = y = -\tfrac{1}{\sqrt2}$, $f = -\sqrt2$ (minimum). At the maximum, $\nabla f = \langle 1, 1\rangle$ and $\nabla g = \langle \sqrt2, \sqrt2\rangle$, so indeed $\nabla f = \tfrac{1}{\sqrt2}\nabla g$.

> **Solution 9.2**
>
> $\nabla f = \langle 2, 1\rangle$, $\nabla g = \langle 2x, 8y\rangle$: $2 = 2\lambda x$, $1 = 8\lambda y$. So $\lambda \neq 0$, $x = 1/\lambda$, $y = 1/(8\lambda)$.
>
> Constraint: $\dfrac{1}{\lambda^2} + \dfrac{4}{64\lambda^2} = \dfrac{17}{16\lambda^2} = 8$, so $\lambda^2 = \tfrac{17}{128}$ and $\lambda = \pm\tfrac{\sqrt{34}}{16}$.
>
> Then $f = 2x + y = \dfrac{2}{\lambda} + \dfrac{1}{8\lambda} = \dfrac{17}{8\lambda}$. For $\lambda = \tfrac{\sqrt{34}}{16}$: $f = \dfrac{17\cdot 16}{8\sqrt{34}} = \dfrac{34}{\sqrt{34}} = \sqrt{34} \approx 5.831$, at $x = \tfrac{16}{\sqrt{34}} = \tfrac{8\sqrt{34}}{17} \approx 2.744$, $y = \tfrac{2}{\sqrt{34}} = \tfrac{\sqrt{34}}{17} \approx 0.343$. Check: $x^2 + 4y^2 = \tfrac{128}{17} + \tfrac{8}{17} = 8$.
>
> The other sign gives the minimum $-\sqrt{34}$ at the opposite point. The ellipse is closed and bounded, so these are the extreme values.

> **Solution 9.3**
>
> Maximize $V = xyz$ with $g = x^2 + y^2 + z = 4$. Lagrange: $yz = 2\lambda x$, $xz = 2\lambda y$, $xy = \lambda$.
>
> All variables are positive for a genuine box, so we may divide the first equation by the second: $y/x = x/y$, so $x^2 = y^2$ and $y = x$. The second equation becomes $xz = 2\lambda x$, so $z = 2\lambda$, and the third gives $\lambda = x^2$. Hence $z = 2x^2$.
>
> Constraint: $x^2 + x^2 + 2x^2 = 4$, so $x = 1$, $y = 1$, $z = 2$, $\lambda = 1$, and $V = 2$.
>
> It is the maximum: the allowed corners have $x^2 + y^2 \leq 4$ and $0 \leq z \leq 4$, a bounded set, and on its edges (any coordinate $0$) the volume is $0$. Check by substitution: $V = xy(4 - x^2 - y^2)$ has $V_x = y(4 - 3x^2 - y^2) = 0$ at $(1, 1)$.

> **Solution 9.4**
>
> Equations: $2x + 2 = 2\lambda x$, $6y = 2\lambda y$, $8z = 2\lambda z$, $x^2 + y^2 + z^2 = 1$. The second gives $y = 0$ or $\lambda = 3$; the third gives $z = 0$ or $\lambda = 4$. Since $\lambda$ cannot be both 3 and 4, there are three cases.
>
> **$y = z = 0$:** $x = \pm 1$. $f(1, 0, 0) = 3$ (with $\lambda = 2$); $f(-1, 0, 0) = 1 - 2 = -1$ (with $\lambda = 0$).
>
> **$y = 0$, $\lambda = 4$:** $2x + 2 = 8x$, $x = \tfrac13$, $z^2 = 1 - \tfrac19 = \tfrac89$, $z = \pm\tfrac{2\sqrt2}{3}$. $f = \tfrac19 + \tfrac23 + 4\cdot\tfrac89 = \tfrac{1 + 6 + 32}{9} = \tfrac{13}{3}$.
>
> **$\lambda = 3$, $z = 0$:** $2x + 2 = 6x$, $x = \tfrac12$, $y^2 = \tfrac34$. $f = \tfrac14 + 1 + \tfrac94 = \tfrac72$.
>
> The sphere has no boundary, so comparing $3$, $-1$, $\tfrac{13}{3}$, $\tfrac72$: the maximum is $\tfrac{13}{3}$ at $(\tfrac13, 0, \pm\tfrac{2\sqrt2}{3})$, the minimum $-1$ at $(-1, 0, 0)$.

> **Solution 9.5**
>
> Equations: $2x + 4y = 2\lambda x$, $4x + 2y = 2\lambda y$, $x^2 + y^2 = 1$.
>
> **Interior of the arc** ($x, y > 0$): divide to get $\lambda = \dfrac{x + 2y}{x} = \dfrac{2x + y}{y}$. Cross-multiplying: $xy + 2y^2 = 2x^2 + xy$, so $x^2 = y^2$, and with $x, y > 0$: $x = y = \tfrac{1}{\sqrt2}$. Then $f = \tfrac12 + 2 + \tfrac12 = 3$ (and $\lambda = 3$).
>
> **Endpoints** $(1, 0)$ and $(0, 1)$: $f = 1$ at both. (If $x = 0$ the first equation would give $y = 0$, which is not on the circle, so the endpoints are not Lagrange points; they must be checked separately.)
>
> Maximum $3$ at $(\tfrac{1}{\sqrt2}, \tfrac{1}{\sqrt2})$; minimum $1$ at the two endpoints. Check: on the circle $f = 1 + 4xy$, and $xy$ ranges from 0 to $\tfrac12$ on the quarter circle.

> **Solution 9.6**
>
> Let $x$ be the width (front), $y$ the depth and $z$ the height. Sides: $2yz$ at $\$3$; back: $xz$ at $\$3$; bottom: $xy$ at $\$1$; front: $xz$ at $\$5$. Cost $C = 6yz + 3xz + xy + 5xz = 6yz + 8xz + xy = 144$. Maximize $V = xyz$.
>
> Lagrange: $yz = \lambda(8z + y)$, $xz = \lambda(6z + x)$, $xy = \lambda(6y + 8x)$. Isolate $1/\lambda$: $\dfrac1\lambda = \dfrac8y + \dfrac1z = \dfrac6x + \dfrac1z = \dfrac6x + \dfrac8y$.
>
> The first two give $8/y = 6/x$, so $y = \tfrac43x$; the first and third give $1/z = 6/x$, so $x = 6z$, and then $y = 8z$.
>
> Constraint: $6(8z)z + 8(6z)z + (6z)(8z) = 144z^2 = 144$, so $z = 1$, $x = 6$, $y = 8$ (feet), and $V = 48$ cubic feet. From $1/\lambda = 8/8 + 1/1 = 2$, $\lambda = \tfrac12$.
>
> By Theorem 9.2, $\lambda = dV_{\max}/dC$: each extra dollar buys about half a cubic foot. Check: all lengths scale like $\sqrt C$, so $V_{\max} = 48(C/144)^{3/2}$ and $dV_{\max}/dC = 48\cdot\tfrac32\cdot\tfrac{1}{144} = \tfrac12$.

> **Solution 9.7**
>
> Lagrange with $f = \sum I_k^2R_k$ and $g = I_1 + I_2 + I_3$: $2I_kR_k = \lambda$ for each $k$. So $I_kR_k = \lambda/2$ is the same for all three resistors: this is the common voltage $V$, and $I_k = V/R_k$.
>
> Constraint: $V(\tfrac12 + \tfrac13 + \tfrac16) = V = 6$. So $V = 6$ volts, $I_1 = 3$, $I_2 = 2$, $I_3 = 1$ amperes, $\lambda = 2V = 12$.
>
> Loss: $9\cdot 2 + 4\cdot 3 + 1\cdot 6 = 36$ watts, which equals $V\cdot I = 6\cdot 6$. It is the minimum because $f \to \infty$ as any current grows without bound along the plane $I_1 + I_2 + I_3 = 6$, and there is a single candidate. In general $I_k = \dfrac{1/R_k}{\sum_j 1/R_j}\,I$: the current divides in proportion to the conductances $1/R_k$.

> **Solution 9.8**
>
> (a) False. For $f = x + y$ on the unit circle (Exercise 1), $\nabla f = \langle 1, 1\rangle \neq \mathbf 0$ at the maximum. Only the component of $\nabla f$ along the constraint must vanish.
>
> (b) False. In Worked example 9.2 the maximum has $\lambda = 3 > 0$, but the point $(-1, 0)$, a local minimum, has $\lambda = 2 > 0$ as well. Replacing $g$ by $-g$ and $c$ by $-c$ flips every sign without changing the problem.
>
> (c) False. Take $f = x^3$ with the constraint $g = y = 0$ (the $x$-axis). At the origin $\nabla f = \langle 0, 0\rangle = 0\cdot\nabla g$, so the origin solves the Lagrange equations with $\lambda = 0$, but along the axis $f = x^3$ is neither a local maximum nor a local minimum at $0$.
>
> (d) True. The sphere is closed and bounded, so the extreme value theorem applies.

> **Solution 9.9**
>
> Minimize the squared distance $f = (x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2$ subject to $g = Ax + By + Cz = D$, with $\mathbf N = \langle A, B, C\rangle \neq \mathbf 0$. Lagrange: $2(x - x_0) = \lambda A$, $2(y - y_0) = \lambda B$, $2(z - z_0) = \lambda C$, so the point is $X = P_0 + t\mathbf N$ with $t = \lambda/2$.
>
> Constraint: $\mathbf N\cdot(P_0 + t\mathbf N) = D$, so $t = \dfrac{D - \mathbf N\cdot P_0}{|\mathbf N|^2}$. Then $f = |t\mathbf N|^2 = t^2|\mathbf N|^2 = \dfrac{(D - \mathbf N\cdot P_0)^2}{|\mathbf N|^2}$, and the distance is $\sqrt f = \dfrac{|Ax_0 + By_0 + Cz_0 - D|}{\sqrt{A^2 + B^2 + C^2}}$.
>
> It is the minimum: $f$ tends to infinity as the point moves far out on the plane, so a minimum exists, and the Lagrange system has exactly one solution.
>
> Check: $\mathbf N = \langle 2, -1, 2\rangle$, $\mathbf N\cdot P_0 = 2 - 2 + 6 = 6$, $|\mathbf N|^2 = 9$, so $t = (3 - 6)/9 = -\tfrac13$ and the distance is $|6 - 3|/3 = 1$. The closest point is $(1, 2, 3) - \tfrac13\langle 2, -1, 2\rangle = (\tfrac13, \tfrac73, \tfrac73)$; indeed $\tfrac23 - \tfrac73 + \tfrac{14}{3} = 3$ and its distance from $P_0$ is $\tfrac13|\mathbf N| = 1$.

> **Solution 9.10**
>
> Let $h(t) = f(\mathbf r(t))$. Since $\mathbf r(t)$ stays on the curve and $P$ is a local extremum of $f$ on the curve, $h$ has a local extremum at $t = 0$, so $h'(0) = 0$. By the chain rule $h'(0) = \nabla f(P)\cdot\mathbf r'(0)$, so $\nabla f(P) \perp \mathbf r'(0)$. Also $g(\mathbf r(t)) = c$ for all $t$; differentiating, $\nabla g(P)\cdot\mathbf r'(0) = 0$.
>
> Write $\mathbf r'(0) = \langle p, q\rangle \neq \mathbf 0$. The vectors in the plane perpendicular to it are exactly the multiples of $\langle -q, p\rangle$: if $\langle a, b\rangle\cdot\langle p, q\rangle = 0$ then $ap = -bq$, and one checks $\langle a, b\rangle = s\langle -q, p\rangle$ with $s = b/p$ if $p \neq 0$, or $s = -a/q$ if $q \neq 0$. So $\nabla f(P) = \alpha\langle -q, p\rangle$ and $\nabla g(P) = \beta\langle -q, p\rangle$, with $\beta \neq 0$ because $\nabla g(P) \neq \mathbf 0$. Hence $\nabla f(P) = \dfrac\alpha\beta\nabla g(P)$. ∎

> **Solution 9.11**
>
> At $(u, v) = (1, 2)$: $x = 1$, $y = 3$. Holding $y$ fixed, $f = xy$ has $(\partial f/\partial x)_y = y = 3$. In the new variables $f = u(u + v) = u^2 + uv$, so $(\partial f/\partial u)_v = 2u + v = 4$.
>
> The difference is in what is held fixed. Holding $v = y - x$ fixed while $x$ (that is $u$) increases by $\Delta x$ makes $y$ increase by $\Delta x$ too; $f$ then gains $y\,\Delta x$ from the change in $x$ and $x\,\Delta x$ from the change in $y$, rate $y + x = 4$. In the correct notation, $(\partial f/\partial x)_y = 3$ and $(\partial f/\partial x)_v = (\partial f/\partial u)_v = 4$.

> **Solution 9.12**
>
> (a) $w = \tfrac12xy = \tfrac12x^2\tan\theta$. So $(\partial w/\partial x)_\theta = x\tan\theta = y$ and $(\partial w/\partial\theta)_x = \tfrac12x^2\sec^2\theta$.
>
> (b) Formal derivatives $w_x = \tfrac12y$, $w_y = \tfrac12x$. Chain rule: $(\partial w/\partial x)_\theta = w_x + w_y(\partial y/\partial x)_\theta = \tfrac12y + \tfrac12x\tan\theta = \tfrac12y + \tfrac12y = y$, and $(\partial w/\partial\theta)_x = w_x\cdot 0 + w_y(\partial y/\partial\theta)_x = \tfrac12x\cdot x\sec^2\theta$.
>
> (c) $dw = \tfrac12y\,dx + \tfrac12x\,dy$ and $dy = \tan\theta\,dx + x\sec^2\theta\,d\theta$. Substituting: $dw = (\tfrac12y + \tfrac12x\tan\theta)\,dx + \tfrac12x^2\sec^2\theta\,d\theta = y\,dx + \tfrac12x^2\sec^2\theta\,d\theta$, and the coefficients are the two derivatives.
>
> At $x = 2$, $\theta = \tfrac\pi3$: $y = 2\sqrt3 \approx 3.464$, so $(\partial w/\partial x)_\theta = 2\sqrt3$; $\sec^2\tfrac\pi3 = 4$, so $(\partial w/\partial\theta)_x = \tfrac12\cdot 4\cdot 4 = 8$.
>
> (d) With $x$ fixed, increasing $\theta$ by $\Delta\theta$ adds a thin wedge with vertex at the origin, angle $\Delta\theta$ and radius about $r = x\sec\theta = 4$ (the hypotenuse). Its area is about $\tfrac12r^2\Delta\theta = 8\,\Delta\theta$, so the rate is $8$. (With $\theta$ fixed, increasing $x$ adds a strip of width $\Delta x$ and height about $y$, rate $y$.)

> **Solution 9.13**
>
> $y$ is held fixed and $z$ varies, so $x$ is the dependent variable. Chain rule: $(\partial w/\partial z)_y = w_x(\partial x/\partial z)_y = 2xy\,(\partial x/\partial z)_y$.
>
> Differentiate the constraint with respect to $z$, holding $y$: $y^2(\partial x/\partial z)_y + 2xz(\partial x/\partial z)_y + x^2 = 0$, so $(\partial x/\partial z)_y = -\dfrac{x^2}{y^2 + 2xz}$.
>
> Therefore $(\partial w/\partial z)_y = -\dfrac{2x^3y}{y^2 + 2xz}$. At $(1, 2, 2)$ (check: $4 + 2 = 6$): $-\dfrac{4}{4 + 4} = -\tfrac12$.

> **Solution 9.14**
>
> **Chain rule.** In $(\partial w/\partial u)_x$, $x$ is fixed and $v = u - 2x$ depends on $u$ with $(\partial v/\partial u)_x = 1$: $(\partial w/\partial u)_x = w_u + w_v\cdot 1 = 2uv + u^2 + 3v^2$. In $(\partial w/\partial x)_u$: $(\partial w/\partial x)_u = w_v(\partial v/\partial x)_u = -2(u^2 + 3v^2)$.
>
> **Differentials.** $dw = 2uv\,du + (u^2 + 3v^2)\,dv$ and $dv = du - 2\,dx$, so $dw = (2uv + u^2 + 3v^2)\,du - 2(u^2 + 3v^2)\,dx$. With $u$ and $x$ independent, the coefficients are the two derivatives.
>
> At $x = 1$, $y = 3$: $u = 3$, $v = 1$, so $(\partial w/\partial u)_x = 6 + 9 + 3 = 18$ and $(\partial w/\partial x)_u = -2(9 + 3) = -24$. As in the course problem, the relation $u = xy$ is needed only to locate the point.

> **Solution 9.15**
>
> Differentials: $3x^2\,dx + 2y\,dy - 2z\,dz = 0$ and $(y + z)\,dx + (x + z)\,dy + (x + y)\,dz = 0$. At $(1, 1, 1)$ (check: $1 + 1 - 1 = 1$, $1 + 1 + 1 = 3$): $3\,dx + 2\,dy - 2\,dz = 0$ and $2\,dx + 2\,dy + 2\,dz = 0$.
>
> The second gives $dz = -dx - dy$. Substituting into the first: $3\,dx + 2\,dy + 2\,dx + 2\,dy = 5\,dx + 4\,dy = 0$, so $dy/dx = -\tfrac54$. Then $dz = -dx + \tfrac54\,dx = \tfrac14\,dx$: $dz/dx = \tfrac14$.
>
> Cross product: $\langle 3, 2, -2\rangle\times\langle 2, 2, 2\rangle = \langle 2\cdot 2 - (-2)\cdot 2,\ (-2)\cdot 2 - 3\cdot 2,\ 3\cdot 2 - 2\cdot 2\rangle = \langle 8, -10, 2\rangle = 2\langle 4, -5, 1\rangle$, giving $dy/dx = -\tfrac54$ and $dz/dx = \tfrac14$.

> **Solution 9.16**
>
> At $P$: $df = 2\,dx - dy + 4\,dz$, and the constraint gives $dz = 2x\,dx + 2y\,dy = 2\,dx + 2\,dy$.
>
> (a) Eliminate $dz$: $df = 2\,dx - dy + 8\,dx + 8\,dy = 10\,dx + 7\,dy$. So $\nabla w(1, 1) = \langle 10, 7\rangle$.
>
> (b) Now $x$ and $z$ are independent; eliminate $dy = \tfrac12(dz - 2\,dx) = \tfrac12dz - dx$: $df = 2\,dx - \tfrac12dz + dx + 4\,dz = 3\,dx + \tfrac72dz$. So $\nabla h(1, 2) = \langle 3, \tfrac72\rangle$. The two gradients describe the same $f$ on the same surface, but with different independent variables, so they are different vectors.

> **Solution 9.17**
>
> (a) $F = xyz - 6$, $F_x = yz = 6$, $F_y = xz = 3$, $F_z = xy = 2$ at $(1, 2, 3)$. Then $(\partial x/\partial y)_z = -F_y/F_x = -\tfrac12$, $(\partial y/\partial z)_x = -F_z/F_y = -\tfrac23$, $(\partial z/\partial x)_y = -F_x/F_z = -3$. Product: $(-\tfrac12)(-\tfrac23)(-3) = -1$.
>
> (b) $dF = F_x\,dx + F_y\,dy + F_z\,dz = 0$. Holding $z$ fixed ($dz = 0$): $F_x\,dx + F_y\,dy = 0$. If $F_x \neq 0$, $x$ is a function of $y$ and $z$ and $dx = -(F_y/F_x)\,dy$, so $(\partial x/\partial y)_z = -F_y/F_x$. If $F_y \neq 0$, likewise $(\partial y/\partial x)_z = -F_x/F_y$. The product is $\dfrac{F_yF_x}{F_xF_y} = 1$. Both conditions are needed, for both derivatives to exist (and be nonzero).

> **Solution 9.18**
>
> (a) $x^3 - 3xy^2$: $w_{xx} = 6x$, $w_{yy} = -6x$, sum $0$: yes. $x^3 + y^3$: $w_{xx} + w_{yy} = 6x + 6y$, not identically zero: no. $e^{2x}\cos 2y$: $w_{xx} = 4w$, $w_{yy} = -4w$, sum $0$: yes.
>
> (b) $w_{xx} = -9w$ and $w_t = -\kappa w$, so we need $-9w = \tfrac12(-\kappa w)$, that is $\kappa = 18$.
>
> (c) $w_{xx} = 2$, $w_{yy} = 2$, $w_{zz} = -4$; the sum is $0$.

> **Solution 9.19**
>
> In Worked example 9.4, $\lambda = 2$. Theorem 9.2 gives $\Delta F \approx \lambda\,\Delta V = 2\cdot 0.5 = 1$, so the new minimum is about $49\ \text{dm}^2$.
>
> Exact: all lengths scale like $V^{1/3}$, so $F(V) = 48(V/16)^{2/3}$ and $F(16.5) = 48\cdot(1.03125)^{2/3} \approx 48\cdot 1.020727 \approx 48.995\ \text{dm}^2$. The estimate is off by about $0.005$, a second-order effect.

> **Solution 9.20**
>
> Objective $f = z$, $\nabla f = \langle 0, 0, 1\rangle$; constraint $g = x^4 + y^4 + z^4 + xy + yz + zx = 6$, $\nabla g = \langle 4x^3 + y + z,\ 4y^3 + x + z,\ 4z^3 + x + y\rangle$. The equations are
>
> $0 = \lambda(4x^3 + y + z), \quad 0 = \lambda(4y^3 + x + z), \quad 1 = \lambda(4z^3 + x + y), \quad g = 6 .$
>
> Since the third forces $\lambda \neq 0$, the first two say $g_x = g_y = 0$ at the highest point: $\nabla g = \langle 0, 0, g_z\rangle$ is vertical. So the tangent plane there is horizontal, $z = z_0$ (equivalently: the surface is tangent to the level plane $z = z_0$ of $f$).
>
> The method applies at the highest point because $\nabla g \neq \mathbf 0$ everywhere on the surface: $\mathbf r\cdot\nabla g = 4(x^4 + y^4 + z^4) + 2(xy + yz + zx)$, and if $\nabla g = \mathbf 0$ with $g = 6$ this would give $4Q_4 + 2(6 - Q_4) = 0$, that is $Q_4 = -6$, where $Q_4 = x^4 + y^4 + z^4 \geq 0$. Impossible.
>
> Existence: with $s = x^2 + y^2 + z^2$, $(x + y + z)^2 \geq 0$ gives $xy + yz + zx \geq -\tfrac{s}{2}$, and $x^4 + y^4 + z^4 \geq \tfrac{s^2}{3}$ (Cauchy–Schwarz). On the surface, then, $\tfrac{s^2}{3} - \tfrac{s}{2} \leq 6$, which bounds $s$; the surface is closed and bounded, and the continuous function $z$ attains a maximum on it.

## 9.16 Summary

When the variables of a problem are tied together by a constraint $g = c$, two things change. Optimization can no longer look for points where $\nabla f = \mathbf 0$; and partial derivatives no longer have a meaning until we say what is held fixed.

For optimization, the method of Lagrange multipliers replaces "$\nabla f = \mathbf 0$" by "$\nabla f$ is parallel to $\nabla g$": at a constrained extremum, $f$ has zero rate of change in every direction allowed by the constraint, so $\nabla f$ is perpendicular to the constraint, as $\nabla g$ is. Geometrically, the level set of $f$ through the point is tangent to the constraint. The method gives candidates only. Decide by comparing values, after adding the ends of the constraint set and the behaviour at infinity, and remember the hypothesis $\nabla g \neq \mathbf 0$. The multiplier is the rate at which the optimal value changes with $c$.

For rates of change, the notation $(\partial w/\partial x)_y$ names the variables held fixed, and different choices give genuinely different answers. Differentiating the constraint, $dg = 0$, gives a linear relation among the differentials, which lets us eliminate the dependent ones and read off actual partial derivatives as coefficients. The chain rule with "held fixed" subscripts is the same computation written differently. Combining the two halves, Lagrange's condition is exactly what you get by eliminating a variable and setting the remaining partial derivatives to zero, without doing the elimination.

- Lagrange system: $\nabla f = \lambda\nabla g$ and $g = c$; $n + 1$ equations for $n$ variables and $\lambda$.
- Proof idea: $\nabla f\cdot\mathbf r'(0) = 0$ for every curve in the constraint; tangent vectors span the tangent plane when $\nabla g \neq \mathbf 0$.
- Max or min: compare values at all candidates, ends of the constraint, infinity; no second derivative test; the sign of $\lambda$ does not decide.
- Multiplier: $\lambda = dF/dc$, the sensitivity of the optimum to the constraint.
- Constrained partials: $(\partial z/\partial x)_y = -g_x/g_z$; $(\partial f/\partial x)_y = f_x - f_zg_x/g_z$.
- Differentials: write all of them, set held variables' differentials to $0$, eliminate dependent ones, compare coefficients only for independent variables.
- Cyclic rule: $(\partial x/\partial y)_z(\partial y/\partial z)_x(\partial z/\partial x)_y = -1$, not $+1$.
- PDEs: Laplace $w_{xx} + w_{yy} + w_{zz} = 0$; heat $w_{xx} = a^{-2}w_t$; wave $w_{xx} = c^{-2}w_{tt}$; checking a solution is differentiation.

Common mistakes: forgetting the constraint equation in the Lagrange system; dividing by a variable that might be zero; ignoring the endpoints of a constraint arc; concluding "maximum" from the sign of $\lambda$; reading partial derivatives off a differential that still contains a dependent differential; writing $\partial w/\partial x$ without saying what is held fixed; "cancelling" in the cyclic rule.

Chapter 10 begins the third unit of the course, double integrals; the gradient, the chain rule and the tangency picture of this chapter return in Chapters 12 and 13, where gradient fields and potential functions meet line integrals.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Materials used for this chapter:

- Lecture 13 video transcript, 18.02 Fall 2007 (Denis Auroux): Lagrange multipliers; the closest point on a hyperbola, tangency of level curves and parallel gradients, the equations and the counting of unknowns, solving with a determinant, the meaning of "multiplier", the justification through directional derivatives in allowed directions, the warning that the method does not distinguish maxima from minima and that the second derivative test cannot be used, and the minimal-surface pyramid with its incentre solution.
- Lecture 14 video transcript (Auroux): non-independent variables; differentiating the constraint $x^2 + yz + z^3 = 8$, the formula $-g_x/g_z$, the paradox $f = x + y$ with $x = u$, $y = u + v$, the "held constant" notation, the right-triangle area and its three rates of change, method zero, differentials and the chain rule.
- Lecture 15 video transcript (Auroux): review of Unit 2, the cultural remark on partial differential equations and the heat equation, the two methods for constrained partial derivatives compared side by side, remarks on Exam 2.
- 18.02SC Notes: Lagrange Multipliers and Proof of Lagrange Multipliers (Jeremy Orloff): statement, the cardboard box, the sphere example, the boundary and boundary-at-infinity rectangle examples; the geometric (level-curve) and analytic (curves on the surface) proofs.
- 18.02SC Mattuck Notes: Non-independent Variables, Parts 1 to 2 and Part 3 (Arthur Mattuck): the paraboloid example, notation, differentials versus the chain rule, rules D1 to D3, gradients of functions with constraints, formal and actual partial derivatives, the reciprocal, chain and cyclic rules and their proofs. Mattuck Notes: Partial Differential Equations: definitions, Laplace, Poisson, wave and heat equations.
- 18.02SC Worked Example: Non-independent Variables. Problems and solutions: Lagrange Multipliers (the drawer); Problems: Lagrange Multipliers (unit circle, quarter circle); Chain Rule with Constraints (two problem sets with solutions); Non-independent Variables.
- Recitation 28 (Joel Lewis, rectangle in an ellipse), Recitation 29 (Joel Lewis, three variables on a sphere), Recitation 30 (David Jordan, the chain rule with constraints), Recitation 31 (David Jordan, gradients and composition): transcripts.
- 18.02SC Problem Set 6 and its Part II solutions (Problems 1 to 3); Exam 2 and its solutions; Practice Exam 2A and its solutions.
- OCW course pages: Sessions 39 (Statement of Lagrange Multipliers and Example), 40 (Proof of Lagrange Multipliers), 41 (Advanced Example), 42 (Constrained Differentials), 43 (Clearer Notation), 44 (Example), 45 (Review of Topics), 46 (Review of Problems), Problem Set 6, and the Exam 2 pages.

Exercises 3, 5, 6, 7, 12, 13, 14, 15 and 20 are adapted from the problems named in their statements; Exercises 4, 11 and 16 are modelled on the recitation or lecture named. All numbers in the worked examples and exercises, and all solutions, are the author's. The following go beyond the course's own presentation and are the author's: the explicit hypothesis $\nabla g \neq \mathbf 0$ with the implicit function theorem (stated without proof) and the cusp counterexample; the cross-product step of the proof; the second proof of Lagrange's condition through constrained partial derivatives; the convexity argument for the pyramid; Section 9.8 (supplementary: the multiplier as the rate of change of the optimum, and shadow prices); the gradient of a composite $F(u)$; the general solution $F(xy)$ of the first-order PDE, the verification that $1/r$ is harmonic, and the cooling-rod example; and the existence argument in Solution 9.20.
