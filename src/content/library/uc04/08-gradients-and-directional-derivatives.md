## 8.1 Which way is uphill?

You are standing on a hillside in fog. You cannot see the summit, only the ground at your feet, and you want to climb as fast as possible. In which direction should you step? A hiker uses the slope of the ground under the boots. A chemist asks the same question about a temperature field in a reactor ("where does the heat flow from?"), and a machine-learning engineer asks it about an error function with a million unknowns ("which way do I change the parameters to make the error smaller?").

Chapter 5 gave us a partial answer. The partial derivatives $f_x$ and $f_y$ tell us the slope when we walk due east or due north. But a hiker is free to walk in *any* compass direction, and two slopes cannot obviously describe infinitely many directions. Chapter 5 hinted that they can, because of the approximation formula $\Delta f \approx f_x\,\Delta x + f_y\,\Delta y$; Chapter 7 turned that formula into the chain rule. This chapter collects the two partial derivatives into a single vector, the **gradient**, and finds that this one vector answers three questions at once:

- **Geometry.** It is perpendicular to the level curve (or level surface) through the point, so it gives tangent lines, tangent planes and normal lines to curves and surfaces defined by equations.
- **Slope in every direction.** The rate of change of $f$ in any direction is a dot product with the gradient, so everything we know about the dot product (Chapter 1) now tells us about slopes.
- **Steepest ascent.** The gradient points in the direction of fastest increase, and its length is the rate of that increase. The slope is zero along the level curve, in the direction at right angles to the gradient.

Throughout, we follow Lecture 12 of 18.02 (Fall 2007, Denis Auroux) and the 18.02SC notes by Jeremy Orloff on the gradient, its proof of perpendicularity, and directional derivatives. The order is the course's: define the gradient, see that it is perpendicular to level sets, prove it with the chain rule, use it for tangent planes, and finally turn to directional derivatives and steepest ascent.

## 8.2 The gradient vector

### From two numbers to one vector

For a function $w = f(x, y)$, the partial derivatives $\partial w/\partial x$ and $\partial w/\partial y$ are the rates of change of $w$ in the directions of $\mathbf{i}$ and $\mathbf{j}$. We put them side by side as the components of a vector.

> **Definition (gradient).** For $w = f(x, y)$ the **gradient** of $f$ is the vector
>
> $\nabla f = \langle f_x,\; f_y\rangle = \left\langle \dfrac{\partial w}{\partial x},\; \dfrac{\partial w}{\partial y}\right\rangle .$
>
> For $w = f(x, y, z)$ it is $\nabla f = \langle f_x, f_y, f_z\rangle$, and for a function of $n$ variables it has $n$ components, one partial derivative each.

**Notation.** The symbol $\nabla$ is an upside-down capital delta, read "del" or "nabla"; $\nabla f$ is read "grad $f$" or "gradient of $f$". The notes write $\operatorname{grad} w$ and $\nabla w$ interchangeably. Because the partial derivatives depend on the point, so does the gradient. We write $\nabla f(x_0, y_0)$, or $\nabla f|_{P_0}$, for the gradient evaluated at the point $P_0 = (x_0, y_0)$. When we write the value at a point we mean a vector of numbers; when we write $\nabla f$ with no point we mean a *formula* for the vector at every point.

Two features are worth pausing on, because they are the usual points of confusion.

1. The gradient takes a **scalar** function (one number at each point) and produces a **vector** (an arrow at each point). A function $f$ and its gradient $\nabla f$ are different kinds of objects. You can add $\nabla f$ to another vector; you cannot add it to a number.
2. For $f(x, y)$ the vector $\nabla f$ lives in the $xy$-plane, **not** in three-dimensional space with the graph. It is an arrow drawn on the contour plot, not on the surface. For $f(x, y, z)$ it is a vector in the same three-dimensional space as the points $(x, y, z)$.

Lecture 12 adds that the gradient is "one vector for each point", which is the first example of what the course will later call a **vector field** (Chapter 12 and the vector calculus units that follow). Everything the gradient knows is already in the partial derivatives; the point of the new notation is that the geometry of vectors (dot products, angles, lengths) now applies.

> **Worked example 8.1: gradients as formulas and as values**
>
> Let $f(x, y) = x^2 y + 3y$. Then $f_x = 2xy$ and $f_y = x^2 + 3$, so $\nabla f = \langle 2xy,\; x^2 + 3\rangle$. At $P_0 = (2, 1)$ the formula gives the vector $\nabla f(2, 1) = \langle 4, 7\rangle$. At $(0, 5)$ it gives $\langle 0, 3\rangle$. Note that the gradient at $(0, 5)$ points straight up the $y$-axis, and the gradient at $(2, 1)$ points up and to the right: the vector changes from point to point.
>
> For three variables take $g(x, y, z) = xy^2 + z^3$. Then $\nabla g = \langle y^2,\; 2xy,\; 3z^2\rangle$ and $\nabla g(1, 2, -1) = \langle 4, 4, 3\rangle$.

### The chain rule in vector form

The chain rule of Chapter 7 says: if $w = f(x, y, z)$ and the point moves along a curve $x = x(t)$, $y = y(t)$, $z = z(t)$, then

$$
\frac{dw}{dt} = \frac{\partial w}{\partial x}\frac{dx}{dt} + \frac{\partial w}{\partial y}\frac{dy}{dt} + \frac{\partial w}{\partial z}\frac{dz}{dt}.
$$

Lecture 12 begins by observing that the right-hand side is a dot product. The first factors are the components of $\nabla w$ and the second factors are the components of the velocity vector $\mathbf{r}'(t) = \langle dx/dt, dy/dt, dz/dt\rangle$ of Chapter 4:

$$
\boxed{\;\frac{dw}{dt} = \nabla w \cdot \frac{d\mathbf{r}}{dt}\;}
$$

In words: the rate at which $w$ changes along a motion is the gradient of $w$ dotted with the velocity. The old formula had three products added up; the new one has one dot product. Nothing has been computed differently, it is only a rewriting, but it will give us geometry for free: dot products know about angles, and an angle of $90^\circ$ means a dot product of $0$.

> **Worked example 8.2: the chain rule as a dot product, with a check**
>
> Let $g(x, y, z) = xy^2 + z^3$ (Example 8.1) and let the path be $\mathbf{r}(t) = \langle t,\; 2t^2,\; -t\rangle$. At $t = 1$ the point is $(1, 2, -1)$ and the velocity is $\mathbf{r}'(t) = \langle 1, 4t, -1\rangle$, so $\mathbf{r}'(1) = \langle 1, 4, -1\rangle$.
>
> With $\nabla g(1, 2, -1) = \langle 4, 4, 3\rangle$: $\dfrac{dg}{dt} = \langle 4, 4, 3\rangle \cdot \langle 1, 4, -1\rangle = 4 + 16 - 3 = 17$.
>
> Sanity check without the chain rule: substitute the path first. $g(t) = t\,(2t^2)^2 + (-t)^3 = 4t^5 - t^3$, so $g'(t) = 20t^4 - 3t^2$ and $g'(1) = 17$. The two methods agree.

### The gradient as the linear approximation

Chapter 5's approximation formula for small steps, $\Delta f \approx f_x\,\Delta x + f_y\,\Delta y$, is also a dot product. If the displacement is $\Delta\mathbf{r} = \langle \Delta x, \Delta y\rangle$, then

$$
\Delta f \approx \nabla f \cdot \Delta\mathbf{r}.
$$

This is the same formula, one dimension up. For a function of one variable, $\Delta f \approx f'(a)\,\Delta x$ says "the change is the slope times the step". For several variables the gradient is the multi-dimensional "slope", and the step is a vector; the change is the dot product of the two. Numerical check with $f = x^2 y + 3y$ at $(2, 1)$, where $\nabla f = \langle 4, 7\rangle$: moving by $\Delta\mathbf{r} = \langle 0.01, -0.02\rangle$ the formula predicts $\Delta f \approx 0.04 - 0.14 = -0.10$. The true change is $f(2.01, 0.98) - f(2, 1) = (4.0401 \cdot 0.98 + 2.94) - 7 = 6.899298 - 7 = -0.100702$, which agrees with the prediction to the accuracy a first-order formula can promise.

## 8.3 The gradient is perpendicular to level sets

### The claim

Recall from Chapter 5 that a **level curve** of $f(x, y)$ is the set of points where $f(x, y) = c$, and that a **level surface** of $f(x, y, z)$ is the set where $f(x, y, z) = c$. Lecture 12's first geometric property of the gradient is this:

> **Theorem 8.1 (the gradient is perpendicular to level sets).** Let $f$ be differentiable and let $P$ be a point of the level curve (or level surface) $f = c$. If $\nabla f(P) \ne \mathbf{0}$, then $\nabla f(P)$ is perpendicular to the level curve (level surface) at $P$. That is, it is perpendicular to the velocity vector of every smooth curve that lies in the level set and passes through $P$.

"Perpendicular to a curve" means perpendicular to its tangent line; "perpendicular to a surface" means perpendicular to its tangent plane, that is, a **normal vector** of the surface in the sense of Chapter 2.

### Seeing it before proving it

Start with the simplest case. A linear function $w = a_1x + a_2y + a_3z$ has gradient $\langle a_1, a_2, a_3\rangle$, and its level sets $a_1x + a_2y + a_3z = c$ are parallel planes. From Chapter 2 we know that the coefficient vector $\langle a_1, a_2, a_3\rangle$ is a normal vector of such a plane. So for a linear function the theorem is exactly the statement we proved about planes. The lecture notes that this case is in a sense the only case one needs: because of linear approximation, near a point any function looks like a linear one and its level surfaces look like planes (their tangent planes).

Now a curved example. For $f = x^2 + y^2$ the gradient is $\langle 2x, 2y\rangle = 2\langle x, y\rangle$, which is twice the position vector. The level curves are circles centred at the origin, and a radius of a circle is perpendicular to the circle. Figure 8.1 shows this on the left, and on the right the same picture for the stretched function $x^2 + 2y^2$, whose level curves are ellipses. There the gradient arrows are no longer radial, but they still meet the ellipses at right angles.

<!-- visual:f8-1 -->

What to notice in Figure 8.1: (1) every arrow is at right angles to the curve it starts on; (2) the arrows are long where the level curves are crowded together and short where they are far apart (we will explain this in Section 8.7); (3) every arrow points from a level curve towards the *higher* neighbouring level curves, never towards lower ones.

### Proof by the chain rule

Lecture 12 and the notes prove the theorem in a few lines, and the proof deserves to be read slowly, because the same idea ("something that stays constant has derivative zero") is used again in Chapter 9.

**Proof of Theorem 8.1.** Let $\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle$ be a differentiable curve lying in the level surface $f = c$ with $\mathbf{r}(t_0) = P$. Define $g(t) = f(x(t), y(t), z(t))$. Because every point of the curve is on the level surface, $g(t) = c$ for all $t$: a constant. A constant has derivative zero, so $dg/dt = 0$. On the other hand, the chain rule in vector form (Section 8.2) says $dg/dt = \nabla f \cdot \mathbf{r}'(t)$. Therefore, at $t = t_0$,

$$
\nabla f(P) \cdot \mathbf{r}'(t_0) = 0.
$$

A dot product of zero means the vectors are perpendicular (when neither is the zero vector). The velocity $\mathbf{r}'(t_0)$ is a tangent vector to the curve, which is a tangent vector of the surface. So $\nabla f(P)$ is perpendicular to the tangent vector of every curve in the surface through $P$. $\blacksquare$

The same argument with $f(x, y)$ and a curve in the level curve gives the two-dimensional statement.

There is one step that Lecture 12 spells out and a quick reading skips. The proof shows that $\nabla f$ is perpendicular to the velocities of curves in the surface. To conclude that it is perpendicular to the *tangent plane*, we need *every* vector in the tangent plane to be the velocity of some curve in the surface. The lecture's answer is that this is so: given any vector $\mathbf{v}$ tangent to the level surface at $P$, one can draw a curve on the surface through $P$ that leaves $P$ with velocity $\mathbf{v}$. (That such curves exist for every tangent direction is a fact about smooth surfaces; for a level surface it holds when $f$ has continuous partial derivatives and $\nabla f(P) \ne \mathbf{0}$, which is also what guarantees that the level set has a tangent plane at $P$ in the first place. It is a consequence of the implicit function theorem, which is beyond this course; we use it as the lecture does.) Hence $\nabla f(P)$ is perpendicular to the whole tangent plane.

### Which way does the gradient point?

Perpendicular to the level curve leaves two possibilities: one side or the other. A student asks this in the lecture, and the answer is that the gradient always points towards **higher values** of $f$. We will prove this in Section 8.6; for now note the evidence of the circle example, where $\nabla f = 2\langle x, y\rangle$ points away from the origin, the way $x^2 + y^2$ increases.

> **Worked example 8.3: an ellipse and its gradient**
>
> Let $f(x, y) = x^2 + 4y^2$ and take the point $P = (2, 1)$. The value there is $f = 4 + 4 = 8$, so the level curve is the ellipse $x^2 + 4y^2 = 8$.
>
> The gradient is $\nabla f = \langle 2x, 8y\rangle$, so $\nabla f(2, 1) = \langle 4, 8\rangle$.
>
> Now find a tangent vector of the ellipse independently. Parametrize it by $x = \sqrt 8\cos\theta$, $y = \tfrac{\sqrt 8}{2}\sin\theta = \sqrt 2\sin\theta$ (check: $8\cos^2\theta + 4\cdot 2\sin^2\theta = 8$). The point $(2, 1)$ corresponds to $\cos\theta = 2/\sqrt 8 = 1/\sqrt 2$ and $\sin\theta = 1/\sqrt 2$, that is $\theta = 45^\circ$. The velocity is $\mathbf{r}'(\theta) = \langle -\sqrt 8\sin\theta,\; \sqrt 2\cos\theta\rangle$, which at $\theta = 45^\circ$ equals $\langle -2, 1\rangle$.
>
> The dot product is $\langle 4, 8\rangle \cdot \langle -2, 1\rangle = -8 + 8 = 0$. So the gradient is perpendicular to the ellipse at $P$, as Theorem 8.1 says.
>
> Slope check: the gradient has slope $8/4 = 2$ and the tangent has slope $1/(-2) = -\tfrac12$. These are negative reciprocals, as slopes of perpendicular lines must be.

### The slope version of the theorem

The notes' problem on "the gradient is perpendicular to the level curves" asks for the same fact in a different language, and it is worth doing because it uses only the two-variable chain rule. Suppose the level curve $f(x, y) = c$ defines $y$ as a function of $x$ near the point. Write $f(x, y(x)) = c$ and differentiate with respect to $x$:

$$
f_x + f_y\frac{dy}{dx} = 0 \quad\Longrightarrow\quad \frac{dy}{dx} = -\frac{f_x}{f_y}\qquad (f_y \ne 0).
$$

This is the slope of the level curve. The gradient $\langle f_x, f_y\rangle$ has slope $f_y/f_x$ (rise over run; this needs $f_x \ne 0$, otherwise the gradient is vertical and the level curve is horizontal). When both $f_x$ and $f_y$ are non-zero, the product of the two slopes is $-\dfrac{f_x}{f_y}\cdot\dfrac{f_y}{f_x} = -1$, which is exactly the condition for perpendicular lines. (Check with Worked example 8.3: $f_x = 4$, $f_y = 8$, the level curve has slope $-4/8 = -\tfrac12$.)

> **Worked example 8.4: a graph is a level curve**
>
> Find a vector perpendicular to the tangent of $y = x^3$ at $(2, 8)$. The old method: the slope is $3x^2 = 12$, so the tangent vector is $\langle 1, 12\rangle$, and a perpendicular vector is $\langle -12, 1\rangle$ (dot product $-12 + 12 = 0$). The new method: the curve is the level curve $w = 0$ of $w = y - x^3$. Then $\nabla w = \langle -3x^2, 1\rangle$, and $\nabla w(2, 8) = \langle -12, 1\rangle$, the same vector with no slope-reciprocal trick. The tangent line is therefore $-12(x - 2) + (y - 8) = 0$, that is $y = 12x - 16$. Check: at $x = 2$, $y = 8$ and the slope is $12$.

The new method has real advantages when the curve is *not* the graph of a function of $x$, such as an ellipse, where "slope as a function of $x$" is two-valued; the gradient treats $x$ and $y$ on an equal footing.

### Assumptions, edge cases, limitations

> **Warning: what the theorem needs.** First, $f$ must be differentiable at the point (it is enough that the partial derivatives are continuous near it; the chain rule needs this). Second, $\nabla f(P)$ must not be the zero vector. If $\nabla f(P) = \mathbf{0}$, the dot product $\nabla f \cdot \mathbf{r}' = 0$ is true but says nothing, because the zero vector is perpendicular to everything, and the level set need not have a tangent line or plane at all.

Two examples show what can go wrong when $\nabla f(P) = \mathbf{0}$, and both connect to Chapter 6.

- $f(x, y) = xy$ has $\nabla f = \langle y, x\rangle$, which is $\mathbf{0}$ at the origin, a saddle point. The level curve through the origin is $xy = 0$, the two coordinate axes, which cross at the origin: there is no single tangent line. Everywhere else on the axes, for instance at $(3, 0)$ where $\nabla f = \langle 0, 3\rangle$, the gradient is perpendicular to the axis as the theorem promises.
- $f(x, y, z) = x^2 + y^2 - z^2$ has $\nabla f = \langle 2x, 2y, -2z\rangle = \mathbf{0}$ at the origin. The level surface $f = 0$ is a double cone, which has a sharp point at the origin with no tangent plane.

Critical points (where $\nabla f = \mathbf{0}$, equivalent to $f_x = f_y = 0$ of Chapter 6) are exactly where the level-set picture can break.

## 8.4 Tangent planes and normal lines to level surfaces

### The problem

A surface is very often given by an *equation* rather than by a formula $z = f(x, y)$: an ellipsoid $x^2 + 2y^2 + 4z^2 = 25$, a hyperboloid, a surface in an engineering drawing defined implicitly by pressure or temperature. To solve it for $z$ is awkward, often impossible, and sometimes wrong (an ellipsoid is two graphs, an upper and a lower half). Lecture 12 says it directly: the best way to find the tangent plane is not to solve for $z$ at all. We already know that a plane is determined by a point and a normal vector (Chapter 2). The gradient delivers the normal vector.

### Derivation

Write the surface as a level surface $F(x, y, z) = c$ of some function $F$. By Theorem 8.1, at a point $P_0 = (x_0, y_0, z_0)$ of the surface with $\nabla F(P_0) \ne \mathbf{0}$, the gradient $\nabla F(P_0)$ is perpendicular to the tangent plane. So it is a normal vector, and the point-normal form of the plane of Chapter 2 gives

$$
F_x(P_0)(x - x_0) + F_y(P_0)(y - y_0) + F_z(P_0)(z - z_0) = 0 .
$$

Here $F_x(P_0)$ means the partial derivative evaluated at $P_0$, a number. This is the same thing as saying $\nabla F(P_0) \cdot \langle x - x_0, y - y_0, z - z_0\rangle = 0$: a point $(x, y, z)$ lies in the tangent plane exactly when the vector from $P_0$ to it is perpendicular to the gradient.

The **normal line** at $P_0$ is the line through $P_0$ in the direction of the gradient:

$$
\mathbf{r}(t) = P_0 + t\,\nabla F(P_0), \quad\text{i.e.}\quad x = x_0 + tF_x(P_0),\; y = y_0 + tF_y(P_0),\; z = z_0 + tF_z(P_0).
$$

Any non-zero multiple of the gradient works as the direction. Remember that the gradient is evaluated at the point of tangency: a different point gives a different normal vector and a different plane.

> **Worked example 8.5: tangent plane and normal line to an ellipsoid**
>
> Find the tangent plane to $x^2 + 2y^2 + 4z^2 = 25$ at $P_0 = (1, 2, 2)$.
>
> First check that $P_0$ is on the surface: $1 + 2\cdot 4 + 4\cdot 4 = 1 + 8 + 16 = 25$. Introduce $F(x, y, z) = x^2 + 2y^2 + 4z^2$, so the surface is the level surface $F = 25$. Then $\nabla F = \langle 2x, 4y, 8z\rangle$ and $\nabla F(1, 2, 2) = \langle 2, 8, 16\rangle$.
>
> Point-normal form: $2(x - 1) + 8(y - 2) + 16(z - 2) = 0$. Expand: $2x + 8y + 16z - 2 - 16 - 32 = 0$, so $2x + 8y + 16z = 50$, or after dividing by 2,
>
> $x + 4y + 8z = 25$.
>
> The normal line, using the shorter normal $\langle 1, 4, 8\rangle$, is $x = 1 + t$, $y = 2 + 4t$, $z = 2 + 8t$.
>
> Check by a curve on the surface. The plane $y = 2$ cuts the ellipsoid in the curve $x^2 + 4z^2 = 17$. Parametrize it by $x = \sqrt{17}\cos\theta$, $z = \tfrac{\sqrt{17}}{2}\sin\theta$, $y = 2$. The point $(1, 2, 2)$ has $\cos\theta = 1/\sqrt{17}$ and $\sin\theta = 4/\sqrt{17}$, so the velocity there is $\langle -\sqrt{17}\sin\theta,\; 0,\; \tfrac{\sqrt{17}}{2}\cos\theta\rangle = \langle -4, 0, \tfrac12\rangle$. Its dot product with the normal $\langle 1, 4, 8\rangle$ is $-4 + 0 + 4 = 0$, so the velocity lies in the plane, as it must.

Figure 8.2 shows the ellipsoid, the tangent plane, the normal line and this curve.

<!-- visual:f8-2 -->

In the figure, notice that the tangent plane touches the ellipsoid at one point and, near that point, lies on the outside. Every curve you can draw on the surface through $P_0$ leaves the point in a direction lying in the plane (the curve in the figure is one of them), while the normal line sticks out at a right angle.

### Surfaces of the form $z = f(x, y)$

For the graph of $z = f(x, y)$ we can use the same method, by moving $z$ to the other side. The recitation on tangent planes (Recitation 26) says: "bring $x$, $y$ and $z$ all together on the same side." Define $F(x, y, z) = f(x, y) - z$; the graph is the level surface $F = 0$. Then

$$
\nabla F = \langle f_x,\; f_y,\; -1\rangle .
$$

Notice the $-1$. Whenever a surface is written as $z = \text{something}$ and you move $z$ over, the third component of the gradient is $-1$ (because $\partial(-z)/\partial z = -1$ and the other terms do not involve $z$). The tangent plane at $(x_0, y_0, z_0)$ is $f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0) - (z - z_0) = 0$, that is,

$$
z - z_0 = f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0),
$$

exactly the formula of Chapter 5. The gradient method contains the old one as a special case, and the old normal vector $\langle f_x, f_y, -1\rangle$ now has an explanation.

> **Worked example 8.6: a graph treated as a level surface**
>
> Find the tangent plane to $z = x^2 y + y^3$ at $(1, 2, 10)$. Check: $1\cdot 2 + 8 = 10$.
>
> Let $F = x^2 y + y^3 - z$. Then $\nabla F = \langle 2xy,\; x^2 + 3y^2,\; -1\rangle$ and $\nabla F(1, 2, 10) = \langle 4, 13, -1\rangle$. The plane is $4(x - 1) + 13(y - 2) - (z - 10) = 0$, which simplifies to $z = 4x + 13y - 20$.
>
> Cross-check with Chapter 5's formula: $f_x = 2xy = 4$ and $f_y = x^2 + 3y^2 = 13$ at $(1, 2)$, so $z - 10 = 4(x - 1) + 13(y - 2)$. At $(1, 2)$ the plane gives $4 + 26 - 20 = 10$, as it should.

### Tangent lines to curves given by equations

The same idea one dimension down gives the tangent line to a plane curve $F(x, y) = c$ at $P_0 = (x_0, y_0)$: the gradient $\nabla F(P_0)$ is normal to the line, so the line is $F_x(P_0)(x - x_0) + F_y(P_0)(y - y_0) = 0$. Recitation 26 does exactly this for the curve $x^3 + 2xy + y^2 = 9$ at $(1, 2)$; we will do an original example in Exercise 3.

### Two methods, one answer

Lecture 12 gives a second derivation that is worth knowing because it explains *why* the gradient method works. Take the surface $x^2 + y^2 - z^2 = 4$ at $P_0 = (1, 2, 1)$ (check: $1 + 4 - 1 = 4$).

> **Worked example 8.7: the tangent plane to a hyperboloid, two ways**
>
> *Method 1 (gradient).* With $F = x^2 + y^2 - z^2$, $\nabla F = \langle 2x, 2y, -2z\rangle$, so $\nabla F(1, 2, 1) = \langle 2, 4, -2\rangle$. The plane is $2(x - 1) + 4(y - 2) - 2(z - 1) = 0$, i.e. $x + 2y - z = 1 + 4 - 1 = 4$.
>
> *Method 2 (differential).* The differential of $F$ is $dF = 2x\,dx + 2y\,dy - 2z\,dz$, which at $P_0$ is $2\,dx + 4\,dy - 2\,dz$. The approximation $\Delta F \approx 2\Delta x + 4\Delta y - 2\Delta z$ replaces $F$ by its linear approximation. The level surface is where $\Delta F = 0$, and its linear stand-in is $2\Delta x + 4\Delta y - 2\Delta z = 0$, with $\Delta x = x - 1$, $\Delta y = y - 2$, $\Delta z = z - 1$. That is the same equation as Method 1.
>
> *Why the plane "crosses" the surface.* Substituting $z = x + 2y - 4$ into $x^2 + y^2 - z^2 = 4$ and writing $u = x - 1$, $v = y - 2$ gives $-3v^2 - 4uv = 0$, i.e. $v(3v + 4u) = 0$. So the plane meets the hyperboloid in the two lines $y = 2$ and $4(x - 1) + 3(y - 2) = 0$, both through $P_0$. Near a saddle-shaped surface the tangent plane indeed passes through the surface, as it does in Lecture 12's picture. It is still the plane that best approximates the surface at $P_0$.

Method 2 is the explanation: the tangent plane to the level surface is the level surface of the linear approximation, and the gradient is the coefficient vector of that linear approximation. This is the "linear case" of Section 8.3 turned into a proof sketch.

### Limitations

If $\nabla F(P_0) = \mathbf{0}$ the method yields the equation $0 = 0$ and no plane; the surface may genuinely have no tangent plane (the cone tip of Section 8.3). Also, the method needs a point **on** the surface; if the point does not satisfy the equation, there is nothing to be tangent to. Always substitute the point into the equation first, as the examples did.

## 8.5 Directional derivatives

### The problem

Partial derivatives answer "how fast does $f$ change if I walk in the $x$-direction?" and "in the $y$-direction?". The hiker of Section 8.1 wants to know about any compass bearing, say north-east or $30^\circ$ south of west. The answer is the **directional derivative**.

### Definition

Fix a point $P_0$ and a **unit vector** $\mathbf{u}$. Let $s$ measure distance along the straight line from $P_0$ in the direction of $\mathbf{u}$: the point at distance $s$ is $P_0 + s\,\mathbf{u}$. (We use the letter $s$ rather than $t$ because it is the distance, or arc length, travelled along the line; the line is traversed at unit speed because $|\mathbf{u}| = 1$.)

> **Definition (directional derivative).** The directional derivative of $f$ at $P_0$ in the direction of the unit vector $\mathbf{u}$ is
>
> $\left.\dfrac{df}{ds}\right|_{P_0,\mathbf{u}} = \displaystyle\lim_{\Delta s \to 0}\dfrac{\Delta f}{\Delta s},$
>
> where $\Delta f$ is the change in $f$ caused by a step of length $\Delta s$ from $P_0$ in the direction $\mathbf{u}$. In symbols, $\left.\dfrac{df}{ds}\right|_{P_0,\mathbf{u}} = \displaystyle\lim_{s\to 0}\dfrac{f(P_0 + s\mathbf{u}) - f(P_0)}{s}$. It is also written $D_{\mathbf{u}}f(P_0)$.

Like every derivative it is a ratio: change in $f$ divided by the distance moved, measured in the plane of the variables, not along the graph. With $\mathbf{u} = \mathbf{i}$ the definition is the definition of $\partial f/\partial x$, and with $\mathbf{u} = \mathbf{j}$ it is $\partial f/\partial y$. So **the partial derivatives are directional derivatives in the two coordinate directions.**

Geometrically (Lecture 12), cut the graph of $f$ by the vertical plane through $P_0$ that contains the direction $\mathbf{u}$. The cut is a curve; its slope at the point above $P_0$ is the directional derivative. Chapter 5's partial derivatives are the slopes of the slices by the planes parallel to the two coordinate axes; the directional derivative does it for all planes. The lecture shows an applet where the slice rotates and its slope rises, falls, and becomes negative.

### The formula

> **Theorem 8.2 (directional derivative formula).** If $f$ is differentiable at $P_0$ and $\mathbf{u}$ is a unit vector, then
>
> $\left.\dfrac{df}{ds}\right|_{P_0,\mathbf{u}} = \nabla f(P_0)\cdot\mathbf{u}.$

There are two derivations in the course, and both are instructive.

**Derivation 1 (chain rule; Lecture 12).** The straight path is $\mathbf{r}(s) = P_0 + s\mathbf{u}$, so its velocity is $d\mathbf{r}/ds = \mathbf{u}$. The vector form of the chain rule gives $\dfrac{df}{ds} = \nabla f\cdot\dfrac{d\mathbf{r}}{ds} = \nabla f\cdot\mathbf{u}$ at $s = 0$. Equivalently, in components, if $\mathbf{u} = \langle a, b\rangle$ the path is $x = x_0 + as$, $y = y_0 + bs$, and $\frac{d}{ds}f(x_0 + as, y_0 + bs) = f_x a + f_y b$.

**Derivation 2 (tangent-plane approximation; Orloff's notes).** Let a step of length $\Delta s$ in the direction $\mathbf{u}$ change the coordinates by $\Delta x$ and $\Delta y$. Then $(\Delta s)^2 = (\Delta x)^2 + (\Delta y)^2$, so $\langle \Delta x/\Delta s,\ \Delta y/\Delta s\rangle$ is a unit vector, and since it points the same way as the step, it is $\mathbf{u}$. The approximation $\Delta f \approx f_x\Delta x + f_y\Delta y$ divided by $\Delta s$ gives

$$
\frac{\Delta f}{\Delta s} \approx f_x\frac{\Delta x}{\Delta s} + f_y\frac{\Delta y}{\Delta s} = \langle f_x, f_y\rangle\cdot\left\langle\frac{\Delta x}{\Delta s}, \frac{\Delta y}{\Delta s}\right\rangle = \nabla f\cdot\mathbf{u}.
$$

Let $\Delta s \to 0$ and the approximation becomes exact.

Lecture 12 words the result: the directional derivative is "the component of the gradient in the direction of $\mathbf{u}$". With $\mathbf{u} = \mathbf{i}$ it reads $\nabla f\cdot\mathbf{i} = f_x$, the partial derivative, as it should.

> **Warning: unit vectors only.** The formula needs $|\mathbf{u}| = 1$. If you are given a direction as a vector $\mathbf{v}$ (such as "toward the point $(4, 4)$"), first divide by its length: $\mathbf{u} = \mathbf{v}/|\mathbf{v}|$. Using $\nabla f\cdot\mathbf{v}$ instead returns a number $|\mathbf{v}|$ times too large. (It is a legitimate number, the chain-rule rate of change per unit *time* for a traveller whose velocity is $\mathbf{v}$, but it is not a rate per unit distance.)

> **Worked example 8.8: a directional derivative in the plane**
>
> Compute the rate of change of $f(x, y) = x^2 y + 3y$ at $P_0 = (2, 1)$ in the direction of $\mathbf{v} = \langle 3, -4\rangle$.
>
> (i) The gradient: $\nabla f = \langle 2xy,\; x^2 + 3\rangle$, so $\nabla f(2, 1) = \langle 4, 7\rangle$.
>
> (ii) The unit vector: $|\mathbf{v}| = \sqrt{9 + 16} = 5$, so $\mathbf{u} = \langle \tfrac35, -\tfrac45\rangle$.
>
> (iii) The dot product: $\nabla f\cdot\mathbf{u} = 4\cdot\tfrac35 + 7\cdot\left(-\tfrac45\right) = \tfrac{12 - 28}{5} = -\tfrac{16}{5} = -3.2$.
>
> So $f$ decreases at $3.2$ units per unit distance in that direction. Sanity check by the definition: along the path $x = 2 + 0.6s$, $y = 1 - 0.8s$ we have $f(s) = (2 + 0.6s)^2(1 - 0.8s) + 3(1 - 0.8s)$. Differentiating at $s = 0$: $2\cdot 2\cdot 0.6\cdot 1 + 4\cdot(-0.8) + 3(-0.8) = 2.4 - 3.2 - 2.4 = -3.2$. Numerically, a step of $s = 0.001$ lowers $f$ from $7$ by about $0.0032$, over a distance of $0.001$.

Figure 8.3 shows what this number means for a different function and direction, together with the graph of the directional derivative as the direction rotates.

<!-- visual:f8-3 -->

The left panel of Figure 8.3 is the vertical slice of the graph of $f = x^2 + 2y^2$ above the line through $P_0 = (1, 1)$ in the direction $\mathbf{u} = \langle 0.6, 0.8\rangle$: the height along the slice is $f(s) = 3 + 4.4s + 1.64s^2$ and the dashed tangent line has slope $4.4$. The right panel plots the slope as a function of the direction angle. Read it as follows: the horizontal axis is the compass direction of $\mathbf{u}$, the vertical axis is the slope in that direction, and the highlighted point is the direction used on the left. The curve is a cosine wave, the content of Section 8.6.

The method is the same in any number of variables, as in the recitation's four-variable example. Only the bookkeeping grows.

> **Worked example 8.9: three variables, the distance function**
>
> Let $g(x, y, z) = \sqrt{x^2 + y^2 + z^2}$, the distance from the origin. Compute $\nabla g$ and the directional derivative at $P_0 = (1, 2, 2)$ in the direction $\langle 0, 3, 4\rangle$.
>
> By the chain rule for $\partial/\partial x$ of a square root, $g_x = \dfrac{2x}{2\sqrt{x^2 + y^2 + z^2}} = \dfrac{x}{g}$, and likewise for $y$ and $z$, so $\nabla g = \dfrac{\langle x, y, z\rangle}{g}$: the unit vector pointing away from the origin. At $(1, 2, 2)$: $g = \sqrt{1 + 4 + 4} = 3$, so $\nabla g = \langle \tfrac13, \tfrac23, \tfrac23\rangle$.
>
> The direction $\langle 0, 3, 4\rangle$ has length $5$, so $\mathbf{u} = \langle 0, \tfrac35, \tfrac45\rangle$. Then $\nabla g\cdot\mathbf{u} = \tfrac23\cdot\tfrac35 + \tfrac23\cdot\tfrac45 = \tfrac{6 + 8}{15} = \tfrac{14}{15}\approx 0.933$.
>
> Interpretation: moving directly away from the origin changes the distance at rate exactly $1$ (the gradient has length 1), and moving in the direction $\mathbf{u}$, which is not exactly outward, changes it at the slightly smaller rate $14/15$. A sanity check: after a step of $s = 0.001$ the point is $(1,\ 2.0006,\ 2.0008)$, whose distance from the origin is $\sqrt{9.005601} \approx 3.000933$. The rise of about $0.000933$ over a distance of $0.001$ matches $0.933$.

### Estimating small moves

Because the directional derivative is a genuine derivative, $\Delta f \approx (df/ds)\,\Delta s$ for small steps. The problems on directional derivatives use this in reverse to answer "how far must I go to change $f$ by a given amount?": $\Delta s \approx \Delta f \big/ (df/ds)$. Section 8.6 has an example.

### Beyond the course: a limitation of the formula

Theorem 8.2 needs $f$ to be differentiable at $P_0$ (continuous partial derivatives suffice). It is possible for the limit defining $df/ds$ to exist for every direction and yet for the formula to fail. For example, take $f(x, y) = x^2y/(x^2 + y^2)$ with $f(0, 0) = 0$. Along $\mathbf{u} = \langle a, b\rangle$ with $a^2 + b^2 = 1$ we get $f(sa, sb)/s = a^2 b$, so the directional derivative at the origin is $a^2 b$; but $f_x(0, 0) = f_y(0, 0) = 0$, so $\nabla f\cdot\mathbf{u} = 0$, and for $\mathbf{u} = \langle 1, 1\rangle/\sqrt2$ the two disagree ($a^2b = 1/(2\sqrt2) \approx 0.354$). The functions of this course are smooth, so we do not meet this problem, but it is why the theorem states a hypothesis.

## 8.6 Steepest ascent, and the directions of zero change

### The problem

Now the hiker's question can be answered. At a given point the gradient $\nabla f(P_0)$ is a fixed vector. We are free to choose the direction $\mathbf{u}$. Which choice makes $df/ds = \nabla f\cdot\mathbf{u}$ largest?

### The cosine formula

Let $\theta$ be the angle between $\nabla f(P_0)$ and the unit vector $\mathbf{u}$. The geometric form of the dot product from Chapter 1 gives

$$
\frac{df}{ds} = \nabla f\cdot\mathbf{u} = |\nabla f|\,|\mathbf{u}|\cos\theta = |\nabla f|\cos\theta ,
$$

because $|\mathbf{u}| = 1$. The length $|\nabla f|$ is fixed once the point is fixed; only $\cos\theta$ depends on our choice of direction. The cosine runs between $-1$ and $1$, and we can read off everything.

> **Theorem 8.3 (steepest ascent).** Let $f$ be differentiable at $P_0$ and suppose $\nabla f(P_0) \ne \mathbf{0}$. Among all unit vectors $\mathbf{u}$:
>
> 1. The directional derivative is largest, with value $+|\nabla f(P_0)|$, when $\mathbf{u} = \nabla f/|\nabla f|$ (angle $\theta = 0$): $f$ increases fastest in the direction of the gradient, at a rate equal to the length of the gradient.
> 2. It is smallest, with value $-|\nabla f(P_0)|$, when $\mathbf{u} = -\nabla f/|\nabla f|$ ($\theta = 180^\circ$): $f$ decreases fastest in the opposite direction.
> 3. It is zero exactly when $\mathbf{u}$ is perpendicular to $\nabla f$ ($\theta = 90^\circ$), that is, when $\mathbf{u}$ is tangent to the level curve (surface) through $P_0$.

**Proof.** All three statements follow from $df/ds = |\nabla f|\cos\theta$ with $|\nabla f| > 0$. The angle between two vectors lies between $0^\circ$ and $180^\circ$, and on that range the cosine is largest, equal to $1$, only for $\theta = 0$; smallest, equal to $-1$, only for $\theta = 180^\circ$; and zero only for $\theta = 90^\circ$. This proves parts 1 and 2, and shows that $df/ds = 0$ exactly when $\mathbf{u}\perp\nabla f$. It remains to see that the directions perpendicular to $\nabla f(P_0)$ are exactly the tangent directions of the level set. By Theorem 8.1 every tangent direction is perpendicular to $\nabla f(P_0)$. Conversely, in the plane the tangent line of the level curve at $P_0$ and the line through $P_0$ perpendicular to $\nabla f(P_0)$ are both lines through $P_0$, and the first lies inside the second, so they are the same line. In space, the tangent plane of the level surface lies inside the plane through $P_0$ perpendicular to $\nabla f(P_0)$, and a plane lying inside another plane is that plane. $\blacksquare$

In the plane there are exactly two unit vectors perpendicular to a non-zero gradient (they point opposite ways), so a level curve has two directions. In space the unit vectors perpendicular to a non-zero gradient fill a whole circle: they are the unit directions in the tangent plane of the level surface.

This also settles the question left open in Section 8.3: the gradient points to the **higher** side of the level curve, because in the direction $\mathbf{u} = \nabla f/|\nabla f|$ the rate of change is $+|\nabla f| > 0$, so $f$ increases. Lecture 12 puts it with the mountain image: if you face the mountain, the direction of fastest increase is straight ahead and the direction of fastest decrease is straight behind you.

The slope-versus-direction graph is a cosine wave. As you turn around the full circle, the slope starts at zero (walking along the contour), rises to a maximum $|\nabla f|$ facing the gradient, falls back to zero at the other contour direction, reaches a minimum $-|\nabla f|$ facing away, and returns to zero. The right panel of Figure 8.3 draws exactly this.

> **Key idea: the gradient in one sentence**
>
> The gradient at a point is the vector whose direction is the direction of steepest ascent, whose length is the steepest rate of ascent, and which is perpendicular to the level curve. The rate in any other direction is the component of the gradient in that direction.

### A proof without angles

The statement that $|\nabla f\cdot\mathbf{u}| \le |\nabla f|$ for every unit vector $\mathbf{u}$ is the *Cauchy–Schwarz inequality* for the dot product; Exercise 10 proves it using only the Pythagorean theorem and no angles. It is worth seeing because it shows that the "steepest ascent" theorem does not depend on drawing a picture of the angle in more than three dimensions: the same proof works for a function of ten variables, where "angle" has no picture.

> **Worked example 8.10: steepest ascent for a temperature field**
>
> The temperature in a room (degrees Celsius, coordinates in metres) is $T(x, y, z) = x^2 + y^2 + 2z^2$. At $P_0 = (1, 2, 1)$ we have $T = 1 + 4 + 2 = 7$.
>
> The gradient is $\nabla T = \langle 2x, 2y, 4z\rangle$, so $\nabla T(P_0) = \langle 2, 4, 4\rangle$ and $|\nabla T| = \sqrt{4 + 16 + 16} = 6$.
>
> (a) *Fastest increase:* direction $\tfrac16\langle 2, 4, 4\rangle = \langle\tfrac13, \tfrac23, \tfrac23\rangle$, rate $+6\ {}^\circ\mathrm{C}$ per metre.
>
> (b) *Fastest decrease:* direction $-\langle\tfrac13, \tfrac23, \tfrac23\rangle$, rate $-6$ per metre. In terms of the dot product, $\nabla T\cdot\mathbf{u} = -\tfrac{2 + 8 + 8}{3} = -6$, the same.
>
> (c) *No change:* any unit vector $\mathbf{u}\perp\langle 2, 4, 4\rangle$, for instance $\mathbf{u} = \tfrac{1}{\sqrt5}\langle 2, -1, 0\rangle$: $\langle 2, 4, 4\rangle\cdot\langle 2, -1, 0\rangle = 4 - 4 + 0 = 0$.
>
> (d) *Another angle:* a direction making an angle of $60^\circ$ with the gradient gives $6\cos 60^\circ = 3$ degrees per metre.
>
> (e) *How far for a drop of $0.3^\circ$?* Moving in the fastest-decrease direction, $\Delta T \approx -6\,\Delta s$, so $-0.3 \approx -6\,\Delta s$ and $\Delta s \approx 0.05$ m. Exactly, the point at distance $s$ is $(1 - s/3,\ 2 - 2s/3,\ 1 - 2s/3)$ and $T = 7 - 6s + \tfrac{13}{9}s^2$; solving $7 - 6s + \tfrac{13}{9}s^2 = 6.7$ for the smaller root gives $s \approx 0.0506$ m. The linear estimate $0.05$ is within about $1.2\%$ of this.

Part (e) uses the estimating idea of Section 8.5; the course's practice problem on directional derivatives asks the same two questions for a different temperature function.

> **Worked example 8.11: a hill, a contour walk, and a compass**
>
> A hill has height $h(x, y) = 100 - 2x^2 - y^2$ metres, with $x$ and $y$ in kilometres. You stand at $(2, 3)$, where $h = 100 - 8 - 9 = 83$.
>
> The gradient is $\nabla h = \langle -4x, -2y\rangle$, so $\nabla h(2, 3) = \langle -8, -6\rangle$ and $|\nabla h| = \sqrt{64 + 36} = 10$ metres per kilometre.
>
> - Steepest ascent: direction $\langle -\tfrac45, -\tfrac35\rangle$ (roughly, but not exactly, towards the summit at the origin; see the note below), climbing at $10$ m per km. To gain one metre you need about $0.1$ km.
> - Level walk (no climbing): $\pm\langle\tfrac35, -\tfrac45\rangle$, since $\langle -8, -6\rangle\cdot\langle 3, -4\rangle = -24 + 24 = 0$.
> - Due east ($\mathbf{u} = \mathbf{i}$): $dh/ds = -8$ m per km, which is just $h_x$. Due north: $-6$. North-east, $\mathbf{u} = \tfrac{1}{\sqrt2}\langle 1, 1\rangle$: $\dfrac{-8 - 6}{\sqrt2} = -7\sqrt2 \approx -9.90$ m per km, a descent that is steeper than either coordinate direction alone and still not as steep as $-10$, the steepest descent.
>
> Note that the steepest direction does not point exactly at the summit. The summit is at the origin, and the direction from $(2, 3)$ to the origin is $\langle -2, -3\rangle/\sqrt{13}$, whereas the steepest direction is $\langle -4, -3\rangle/5$. The hill rises faster in the $x$-direction than in the $y$-direction ($2x^2$ against $y^2$), so the steepest direction has a larger $-x$ share than the straight line to the summit: compare the slopes $\tfrac34$ and $\tfrac32$ of the two directions. A climber who keeps following the gradient therefore loses the $x$-coordinate first and closes in on the $y$-axis ($x = 0$), reaching the summit along it rather than along the straight line.

### Experiment

<!-- visual:i8-1 -->

Use Interactive 8.1 to test the theorem. Drag the point $P$ around the contour plot and notice that the gradient arrow always stays perpendicular to the level curve through $P$, longer where the level curves crowd together. Then turn the direction slider $\varphi$ and watch the readout. The directional derivative is $|\nabla f|\cos\theta$: it reaches its maximum when the direction arrow lines up with the gradient, and it is zero when the direction arrow is tangent to the level curve. Try the saddle function and drag $P$ to the origin, where the gradient shrinks to $\mathbf{0}$ and the level curve crosses itself.

### Applications

- **Hiking and drainage.** The path of steepest ascent on a map crosses every contour line at a right angle, and water running downhill follows the opposite direction. Section 8.7 shows how to see that on a topographic map.
- **Heat and temperature.** The temperature of Worked example 8.10 increases fastest along $\nabla T$. (Beyond the course: in physics, heat flows from hot to cold, in the direction of $-\nabla T$, a statement known as Fourier's law.)
- **Beyond the course: gradient descent.** To make a function $L$ smaller, step in the direction of $-\nabla L$. For a small step $\Delta\mathbf{r} = -\eta\nabla L$ with $\eta > 0$, the approximation $\Delta L \approx \nabla L\cdot\Delta\mathbf{r} = -\eta|\nabla L|^2$ is negative: the function goes down. This is the engine of training in machine learning; Exercise 12 carries out one step. The approximation is only first order, so the step must be small enough that the first-order estimate remains valid.

## 8.7 Reading a contour plot

### Direction and spacing

A contour plot draws level curves for equally spaced levels $c, c + \Delta c, c + 2\Delta c, \ldots$. Section 8.6 gives two rules for reading the gradient off such a map.

1. **Direction.** $\nabla f$ is perpendicular to the contour line through the point and points toward the neighbouring contour with the larger label.
2. **Size.** Walk from the point along the gradient direction until you reach the next contour. You have changed $f$ by $\Delta c$ over a distance $\Delta s$, so $|\nabla f| \approx \Delta c/\Delta s$.

The reason is the cosine formula with $\theta = 0$: moving a distance $\Delta s$ along the gradient changes $f$ by about $|\nabla f|\,\Delta s$. Where the contours are close together $\Delta s$ is small and the gradient is large: the terrain is steep. This is the rule Figure 8.1 asked us to notice, and it is the same as a hiking map's "closely packed lines mean a steep slope".

Two cautions. The measured $\Delta s$ must be taken between consecutive contours and along the perpendicular direction. If you cross the contours at an angle, you measure a longer distance and underestimate the gradient. And the estimate is a first-order one: the larger the gap $\Delta c$, the more the curvature of the contours matters. The next example shows how much.

> **Worked example 8.12: reading and checking a contour plot**
>
> Let $f(x, y) = x^2 + 2y^2$ and $P = (1, 1)$, where $f = 3$. The true gradient is $\nabla f = \langle 2x, 4y\rangle = \langle 2, 4\rangle$ with $|\nabla f| = \sqrt{20} \approx 4.472$.
>
> *Reading the map.* The unit vector along the gradient is $\mathbf{g} = \langle 2, 4\rangle/\sqrt{20} \approx \langle 0.4472, 0.8944\rangle$. Moving from $P$ along $\mathbf{g}$ a distance $s$ we get $f(P + s\mathbf{g}) = 3 + \sqrt{20}\,s + 1.8s^2$.
>
> With contours spaced by $\Delta c = 1$, the next contour above ($f = 4$) is reached when $3 + 4.472s + 1.8s^2 = 4$, i.e. at $s \approx 0.2065$. The estimate is $|\nabla f| \approx 1/0.2065 \approx 4.84$: about $8\%$ too large.
>
> With contours spaced by $\Delta c = 0.2$ (the next contour is $f = 3.2$): $3 + 4.472s + 1.8s^2 = 3.2$ gives $s \approx 0.04394$, and $|\nabla f| \approx 0.2/0.04394 \approx 4.55$: about $1.8\%$ too large.
>
> The estimate improves when the spacing shrinks, because the contours become more nearly straight and parallel: exactly the idea that "the gradient is the limit of $\Delta f/\Delta s$".
>
> *The partial derivatives from the map.* Moving from $P$ in the $x$-direction to the contour $f = 3.2$ means $x^2 + 2 = 3.2$, so $x = \sqrt{1.2} \approx 1.0954$ and $\Delta x \approx 0.0954$. Then $f_x \approx 0.2/0.0954 \approx 2.10$, close to the true $2$. In the $y$-direction, $1 + 2y^2 = 3.2$ gives $y = \sqrt{1.1} \approx 1.0488$, $\Delta y \approx 0.0488$ and $f_y \approx 4.10$ (true value $4$).

<!-- visual:f8-4 -->

Figure 8.4 draws the contour map of Worked example 8.12 with $P$, the gradient direction, and the distances to the contours $f = 4$ and $f = 3.2$. In the figure, notice that the measured segment is perpendicular to the contour through $P$, and that the contour $f = 3.2$ is much closer to $P$ than a full unit of height would suggest.

The course's own example (Orloff's notes on directional derivatives) does this on a hand-drawn map with contours $w = 5, 15, 25$ spaced $10$ apart. By measuring distances on the picture the notes estimate $\partial w/\partial x \approx -20$, $\partial w/\partial y \approx 20$, and for the direction $\mathbf{u}$ of $\langle 1, -1\rangle$ a rate of about $-33.3$. The formula $\nabla w\cdot\mathbf{u}$ with the first two numbers and $\mathbf{u} = \langle 1, -1\rangle/\sqrt2$ gives $(-20 - 20)/\sqrt2 \approx -28.3$, so the two estimates, both read from the same drawing, differ by about $15\%$ of the directly measured $-33.3$. That difference is not a mistake in the theory; it is measurement error from reading a picture with wide $\Delta c$ gaps, of the kind seen above. It is also a reminder that estimates from a contour map are for orientation, not for four-figure answers.

### The saddle and the summit

At a summit, a pit, or a pass the gradient is zero and the contours look different: nested loops around a peak or pit, two crossing curves at a pass, as in Chapter 6. Near such a point $f$ changes slowly in every direction, so the step to the next contour is long and the estimate $\Delta c/\Delta s$ is small; at the point itself the true gradient is $\mathbf{0}$ (and at a summit there is no higher contour to step to at all). This is Section 8.3's warning, seen in the picture: the gradient is zero, and there is no single perpendicular direction to read.

## 8.8 Exercises

1. **(Computation)** Compute the gradient, and its value at the given point: (a) $f(x, y) = x^2 - 3xy$ at $(2, 1)$; (b) $g(x, y) = \ln(x^2 + y^2)$ at $(1, 2)$; (c) $h(x, y, z) = xyz$ at $(1, 2, 3)$.
2. **(Computation)** Let $f(x, y, z) = x^2 + yz$ and $\mathbf{r}(t) = \langle\cos t, \sin t, t\rangle$. Compute $df/dt$ at $t = \pi/2$ in two ways: with $\nabla f\cdot\mathbf{r}'$, and by substituting the path into $f$ first.
3. **(Computation)** (a) Find the tangent line to the curve $x^2 + xy + y^2 = 7$ at $(2, 1)$. (b) At which points of this curve is the tangent line horizontal?
4. **(Computation)** (Adapted from the course's tangent-plane problems.) (a) Find the tangent plane and the normal line to the surface $xyz = 6$ at $(1, 2, 3)$. (b) Find where the plane meets the three coordinate axes, and the volume of the tetrahedron it cuts off together with the coordinate planes. (c) Show that the volume is the same for the tangent plane at every point $(a, b, c)$ of the surface with $a, b, c > 0$.
5. **(Computation)** Find the tangent plane to the graph of $z = x\,e^{y}$ at $(2, 0, 2)$ by treating the graph as a level surface, and check the answer with the formula of Chapter 5.
6. **(Computation)** Let $f(x, y) = x\,e^{y} + y$ and $P = (1, 0)$. Compute the directional derivative at $P$ (a) in the direction of $\langle 1, 2\rangle$; (b) in the direction pointing from $P$ towards the point $(4, 4)$.
7. **(Computation)** (Adapted from Recitation 27, which uses a function of four variables.) Let $g(w, x, y, z) = wx + xy + yz + zw$ and $P = (1, 2, 3, 4)$. Compute $\nabla g(P)$, the directional derivative in the direction $\langle 1, -1, 1, -1\rangle$, and the largest possible directional derivative at $P$.
8. **(Concept)** True or false? Give a reason for each. (a) If $\nabla f(P) = \mathbf{0}$, then the directional derivative of $f$ at $P$ is zero in every direction. (b) The directional derivative in the direction $-\mathbf{u}$ is the negative of the one in the direction $\mathbf{u}$. (c) At a point where $\nabla f \ne \mathbf{0}$ some unit vector $\mathbf{u}$ gives a directional derivative larger than $|\nabla f|$. (d) The gradient is tangent to the level curve. (e) If $\nabla f(P) = \langle 0, 5\rangle$, the level curve through $P$ has a horizontal tangent at $P$.
9. **(Proof)** Suppose $f(x, y)$ has continuous partial derivatives and $f_y \ne 0$ at a point of the level curve $f(x, y) = c$. (a) Use the chain rule to show that the level curve has slope $-f_x/f_y$ there. (b) Show that the product of this slope and the slope of $\nabla f$ is $-1$. (c) Check for $f = x^3 + y^3$ at $(1, 2)$. (d) What does Theorem 8.1 say at a point where $f_y = 0$ but $f_x \ne 0$?
10. **(Proof)** Let $\mathbf{a}$ be a vector (in any number of dimensions) and $\mathbf{u}$ a unit vector. Put $c = \mathbf{a}\cdot\mathbf{u}$ and $\mathbf{b} = \mathbf{a} - c\mathbf{u}$. (a) Show $\mathbf{b}\cdot\mathbf{u} = 0$ and $|\mathbf{a}|^2 = |\mathbf{b}|^2 + c^2$. (b) Deduce $|\mathbf{a}\cdot\mathbf{u}| \le |\mathbf{a}|$, with equality only for $\mathbf{u} = \pm\mathbf{a}/|\mathbf{a}|$ ($\mathbf{a}\ne\mathbf{0}$). (c) Explain how this proves the steepest-ascent theorem without using an angle.
11. **(Computation)** A hill has height $h(x, y) = 200 - x^2 - 3y^2$ metres ($x$, $y$ in km). At $P = (4, 1)$: (a) in which direction is the climb steepest, and how steep is it? (b) What is the climbing rate if you walk at $60^\circ$ from the steepest direction? (c) In which directions can you walk without climbing or descending? (d) What is the rate if you walk towards the point $(7, 5)$?
12. **(Application)** (Beyond the course.) The error of a model with two parameters is $L(a, b) = (a - 3)^2 + 2(b + 1)^2$. (a) Compute $\nabla L(0, 0)$. (b) Take one gradient-descent step $(a, b) \mapsto (a, b) - \eta\nabla L$ with $\eta = 0.1$. Compare the actual decrease of $L$ with the first-order prediction $\eta|\nabla L|^2$ and explain the difference. (c) Repeat for $\eta = 0.5$ and comment.
13. **(Application)** On a topographic map the contours are $10$ m apart in height. Near point A consecutive contours are $0.25$ km apart (measured perpendicular to the contours), near point B they are $0.5$ km apart. (a) Estimate the steepness of the ground at A and at B. (b) At A, how steep is a path that makes an angle of $30^\circ$ with the steepest direction? (c) A path at A crosses from one contour to the next at $60^\circ$ to the perpendicular. How long is that stretch of path, and is the result consistent with (b)'s method?
14. **(Proof/Computation)** (Adapted from the elliptic paraboloid problem.) Let $w = 3x^2 + y^2$. (a) Parametrize the level curve $w = k$ ($k > 0$) as $x = \sqrt{k/3}\cos\theta$, $y = \sqrt{k}\sin\theta$ and show that $\nabla w\cdot\mathbf{r}'(\theta) = 0$ for every $\theta$. (b) For the level curve $w = 12$, find the points where $\nabla w$ is parallel to $\langle 1, 1\rangle$.
15. **(Proof)** The sphere is $x^2 + y^2 + z^2 = a^2$ ($a > 0$). (a) Show that the tangent plane at $(x_0, y_0, z_0)$ on the sphere is $x_0x + y_0y + z_0z = a^2$. (b) Show that the normal line passes through the centre. (c) Show that the distance from the centre to the tangent plane is $a$. Check with $a = 3$ and $(1, 2, 2)$.
16. **(Application)** (Beyond the course: uses the cross product of Chapter 2.) The sphere $x^2 + y^2 + z^2 = 9$ and the cylinder $x^2 + y^2 = 5$ meet at $P = (1, 2, 2)$. (a) Find the angle between their normal vectors at $P$. (b) Show that the cross product of the two gradients is tangent to both surfaces, and give the tangent line of their curve of intersection at $P$. (c) Identify the curve and check (b).
17. **(Concept)** Let $f(x, y) = x^2 - xy + y^2$ and $P = (1, 2)$. (a) Compute $\nabla f(P)$. (b) For $\mathbf{u} = \langle\cos\varphi, \sin\varphi\rangle$ write $df/ds$ as a function of $\varphi$. (c) For which directions is $df/ds = \tfrac32$? For which is it $0$? (d) What does the level curve through $P$ look like near $P$?

### Solutions

> **Solution 8.1**
>
> (a) $f_x = 2x - 3y$ and $f_y = -3x$, so $\nabla f = \langle 2x - 3y,\ -3x\rangle$ and $\nabla f(2, 1) = \langle 4 - 3,\ -6\rangle = \langle 1, -6\rangle$.
>
> (b) $g_x = \dfrac{2x}{x^2 + y^2}$ and $g_y = \dfrac{2y}{x^2 + y^2}$, so $\nabla g(1, 2) = \langle\tfrac25, \tfrac45\rangle$. (Because $g$ depends only on the distance from the origin, the gradient is a multiple of the position vector, here $\tfrac25\langle 1, 2\rangle$.)
>
> (c) $h_x = yz$, $h_y = xz$, $h_z = xy$, so $\nabla h(1, 2, 3) = \langle 6, 3, 2\rangle$.

> **Solution 8.2**
>
> $\nabla f = \langle 2x, z, y\rangle$. At $t = \pi/2$ the point is $(\cos\tfrac\pi2, \sin\tfrac\pi2, \tfrac\pi2) = (0, 1, \tfrac\pi2)$, so $\nabla f = \langle 0, \tfrac\pi2, 1\rangle$. The velocity is $\mathbf{r}'(t) = \langle-\sin t, \cos t, 1\rangle = \langle-1, 0, 1\rangle$ at $t = \pi/2$. Hence $df/dt = 0\cdot(-1) + \tfrac\pi2\cdot 0 + 1\cdot 1 = 1$.
>
> By substitution: $f(t) = \cos^2 t + t\sin t$, so $f'(t) = -2\cos t\sin t + \sin t + t\cos t$, and at $t = \pi/2$ this is $0 + 1 + 0 = 1$. The two answers agree.

> **Solution 8.3**
>
> (a) Check the point: $4 + 2 + 1 = 7$. With $F = x^2 + xy + y^2$, $\nabla F = \langle 2x + y,\ x + 2y\rangle$ and $\nabla F(2, 1) = \langle 5, 4\rangle$. The tangent line is $5(x - 2) + 4(y - 1) = 0$, that is $5x + 4y = 14$.
>
> (b) The tangent is horizontal when the gradient is vertical, i.e. $F_x = 2x + y = 0$ (and $F_y \ne 0$). Then $y = -2x$, and substituting into the curve: $x^2 + x(-2x) + 4x^2 = 3x^2 = 7$, so $x = \pm\sqrt{7/3} \approx \pm 1.528$. The points are $(\sqrt{7/3}, -2\sqrt{7/3}) \approx (1.528, -3.055)$ and $(-\sqrt{7/3}, 2\sqrt{7/3}) \approx (-1.528, 3.055)$. At both, $F_y = x + 2y = -3x \ne 0$, so the gradient is non-zero and vertical, and the tangent is genuinely horizontal.

> **Solution 8.4**
>
> (a) Check: $1\cdot 2\cdot 3 = 6$. With $F = xyz$, $\nabla F = \langle yz, xz, xy\rangle$ and $\nabla F(1, 2, 3) = \langle 6, 3, 2\rangle$. The plane is $6(x - 1) + 3(y - 2) + 2(z - 3) = 0$, i.e. $6x + 3y + 2z = 18$. The normal line is $x = 1 + 6t$, $y = 2 + 3t$, $z = 3 + 2t$.
>
> (b) Setting two of the variables to zero: the $x$-intercept is $18/6 = 3$, the $y$-intercept is $18/3 = 6$, the $z$-intercept is $18/2 = 9$. The tetrahedron with its right-angled corner at the origin has volume $\tfrac13\cdot(\text{base area})\cdot(\text{height}) = \tfrac13\cdot\tfrac12\cdot 3\cdot 6\cdot 9 = 27$.
>
> (c) At $(a, b, c)$ with $abc = 6$, $\nabla F = \langle bc, ac, ab\rangle$, and the plane is $bc\,x + ac\,y + ab\,z = bc\cdot a + ac\cdot b + ab\cdot c = 3abc = 18$. The intercepts are $18/(bc) = 3a$ (using $18 = 3abc$), $3b$ and $3c$. The volume is $\tfrac16(3a)(3b)(3c) = \tfrac{27}{6}abc = \tfrac{27}{6}\cdot 6 = 27$, the same for every point.

> **Solution 8.5**
>
> Let $F(x, y, z) = xe^y - z$, so the graph is $F = 0$. The point is on it: $2e^0 = 2$. $\nabla F = \langle e^y,\ xe^y,\ -1\rangle$, and at $(2, 0, 2)$ it is $\langle 1, 2, -1\rangle$. The plane: $(x - 2) + 2(y - 0) - (z - 2) = 0$, so $z = x + 2y$.
>
> Check with Chapter 5: $f = xe^y$ has $f_x = e^y = 1$ and $f_y = xe^y = 2$ at $(2, 0)$, so $z - 2 = 1(x - 2) + 2y$, i.e. $z = x + 2y$. The plane passes through $(2, 0, 2)$ as required.

> **Solution 8.6**
>
> $\nabla f = \langle e^y,\ xe^y + 1\rangle$, so $\nabla f(1, 0) = \langle 1, 2\rangle$.
>
> (a) $\mathbf{u} = \langle 1, 2\rangle/\sqrt5$, so $df/ds = \dfrac{1 + 4}{\sqrt5} = \sqrt5 \approx 2.236$. (This is also $|\nabla f|$: the direction $\langle1,2\rangle$ is the gradient itself, the steepest direction.)
>
> (b) The vector from $P$ to $(4, 4)$ is $\langle 3, 4\rangle$, of length $5$, so $\mathbf{u} = \langle\tfrac35, \tfrac45\rangle$ and $df/ds = \tfrac{3 + 8}{5} = \tfrac{11}{5} = 2.2$. This is slightly below $\sqrt5$, as it must be.

> **Solution 8.7**
>
> $g_w = x + z$, $g_x = w + y$, $g_y = x + z$, $g_z = y + w$. At $(1, 2, 3, 4)$: $\nabla g = \langle 6, 4, 6, 4\rangle$. The direction $\langle 1, -1, 1, -1\rangle$ has length $\sqrt4 = 2$, so $\mathbf{u} = \tfrac12\langle 1, -1, 1, -1\rangle$ and $\nabla g\cdot\mathbf{u} = \tfrac12(6 - 4 + 6 - 4) = 2$. The largest possible directional derivative is $|\nabla g| = \sqrt{36 + 16 + 36 + 16} = \sqrt{104} = 2\sqrt{26} \approx 10.198$, attained in the direction of $\nabla g$ itself. (Nothing in the theory changes with four variables; only the picture is lost.)

> **Solution 8.8**
>
> (a) True. $df/ds = \nabla f\cdot\mathbf{u} = \mathbf{0}\cdot\mathbf{u} = 0$ for every $\mathbf{u}$. (The differentiability hypothesis of Theorem 8.2 is assumed.)
>
> (b) True. $\nabla f\cdot(-\mathbf{u}) = -\nabla f\cdot\mathbf{u}$; going the opposite way flips the sign of the slope.
>
> (c) False. $|\nabla f\cdot\mathbf{u}| = |\nabla f|\,|\cos\theta| \le |\nabla f|$.
>
> (d) False. It is perpendicular to the level curve (Theorem 8.1). The tangent direction has zero rate of change; the gradient has the largest rate.
>
> (e) True. The gradient $\langle 0, 5\rangle$ is vertical, so the level curve, which is perpendicular to it, is horizontal. Equivalently, the slope $-f_x/f_y = 0$.

> **Solution 8.9**
>
> (a) Near the point, solve the level equation for $y$ as a function of $x$ (possible because $f_y \ne 0$, by the implicit function theorem, which the course takes for granted): $f(x, y(x)) = c$. Differentiating with the chain rule, $f_x\cdot 1 + f_y\,\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{f_x}{f_y}$.
>
> (b) The vector $\nabla f = \langle f_x, f_y\rangle$ has slope $f_y/f_x$ (when $f_x\ne0$). The product is $-\dfrac{f_x}{f_y}\cdot\dfrac{f_y}{f_x} = -1$, the condition for perpendicular lines.
>
> (c) $f_x = 3x^2 = 3$ and $f_y = 3y^2 = 12$ at $(1, 2)$. The level curve $x^3 + y^3 = 9$ has slope $-3/12 = -\tfrac14$; the gradient $\langle 3, 12\rangle$ has slope $4$; the product is $-1$.
>
> (d) If $f_y = 0$ and $f_x \ne 0$, the gradient $\langle f_x, 0\rangle$ is horizontal, and the theorem says the level curve is perpendicular to it, hence has a vertical tangent. The slope formula $-f_x/f_y$ fails (division by zero) because a vertical tangent has no slope: this is a case where the gradient description is better than the slope description.

> **Solution 8.10**
>
> (a) $\mathbf{b}\cdot\mathbf{u} = \mathbf{a}\cdot\mathbf{u} - c\,\mathbf{u}\cdot\mathbf{u} = c - c\cdot 1 = 0$. Since $\mathbf{a} = \mathbf{b} + c\mathbf{u}$ with $\mathbf{b}\perp\mathbf{u}$, $|\mathbf{a}|^2 = |\mathbf{b}|^2 + 2c\,\mathbf{b}\cdot\mathbf{u} + c^2|\mathbf{u}|^2 = |\mathbf{b}|^2 + c^2$.
>
> (b) Since $|\mathbf{b}|^2 \ge 0$, we get $c^2 \le |\mathbf{a}|^2$, i.e. $|\mathbf{a}\cdot\mathbf{u}| \le |\mathbf{a}|$. Equality holds exactly when $\mathbf{b} = \mathbf{0}$, i.e. $\mathbf{a} = c\mathbf{u}$. Then $|\mathbf{a}| = |c|$, so $c = \pm|\mathbf{a}|$ and $\mathbf{u} = \mathbf{a}/c = \pm\mathbf{a}/|\mathbf{a}|$.
>
> (c) Take $\mathbf{a} = \nabla f(P)$. The rate in any direction is $\nabla f\cdot\mathbf{u}$, which by (b) lies between $-|\nabla f|$ and $|\nabla f|$, reaching $+|\nabla f|$ only at $\mathbf{u} = \nabla f/|\nabla f|$ and $-|\nabla f|$ only at the opposite vector. No angle was used, so it holds for functions of any number of variables. Check: $\mathbf{a} = \langle 2, 4, 4\rangle$ and $\mathbf{u} = \langle 2, -1, 0\rangle/\sqrt5$ give $c = 0$, $\mathbf{b} = \mathbf{a}$ and $|\mathbf{b}|^2 = 36 = |\mathbf{a}|^2$.

> **Solution 8.11**
>
> $\nabla h = \langle -2x, -6y\rangle$, so $\nabla h(4, 1) = \langle -8, -6\rangle$ and $|\nabla h| = 10$. Here $h(4, 1) = 200 - 16 - 3 = 181$ m.
>
> (a) Steepest ascent: direction $\langle -\tfrac45, -\tfrac35\rangle$, climbing at $10$ m per km.
>
> (b) $10\cos 60^\circ = 5$ m per km.
>
> (c) Directions perpendicular to $\langle -8, -6\rangle$: $\pm\langle\tfrac35, -\tfrac45\rangle$, since $-8\cdot 3 + (-6)(-4) = 0$.
>
> (d) The vector to $(7, 5)$ is $\langle 3, 4\rangle$, length $5$, $\mathbf{u} = \langle\tfrac35, \tfrac45\rangle$; $dh/ds = \tfrac{-24 - 24}{5} = -9.6$ m per km: a steep descent.

> **Solution 8.12**
>
> (a) $\nabla L = \langle 2(a - 3),\ 4(b + 1)\rangle$, so $\nabla L(0, 0) = \langle -6, 4\rangle$ and $|\nabla L|^2 = 36 + 16 = 52$. Here $L(0, 0) = 9 + 2 = 11$.
>
> (b) With $\eta = 0.1$ the new point is $(0, 0) - 0.1\langle -6, 4\rangle = (0.6, -0.4)$ and $L = (-2.4)^2 + 2(0.6)^2 = 5.76 + 0.72 = 6.48$. The actual decrease is $11 - 6.48 = 4.52$; the first-order prediction is $\eta|\nabla L|^2 = 0.1\cdot 52 = 5.2$. The difference, $0.68$, is the second-order term: for this quadratic function, $L$ along the step changes by $-\eta|\nabla L|^2 + \tfrac12\eta^2(2\cdot 36 + 4\cdot 16) = -5.2 + 0.005\cdot 136 = -4.52$, because the second derivatives are $L_{aa} = 2$ and $L_{bb} = 4$. The gradient only knows the slope at the starting point; as we move, the slope changes.
>
> (c) With $\eta = 0.5$ the new point is $(3, -2)$ and $L = 0 + 2(1)^2 = 2$. The decrease is $9$ whereas the first-order prediction is $0.5\cdot 52 = 26$, which is impossible (it would make $L$ negative). The $a$-coordinate has jumped exactly to its minimum $3$, but $b$ went from $0$ to $-2$, past its minimum at $-1$, and landed as far on the other side as it started. A large step breaks the first-order approximation.

> **Solution 8.13**
>
> (a) Use $|\nabla h| \approx \Delta c/\Delta s$ with $\Delta c = 10$ m. At A: $10/0.25 = 40$ m per km. At B: $10/0.5 = 20$ m per km. The ground is twice as steep at A.
>
> (b) $40\cos 30^\circ = 20\sqrt3 \approx 34.6$ m per km.
>
> (c) A path crossing at $60^\circ$ to the perpendicular covers a distance $0.25/\cos 60^\circ = 0.25/0.5 = 0.5$ km between the two contours. The rate along the path is $10/0.5 = 20$ m per km, which equals $40\cos 60^\circ = 20$. The two methods agree: the cosine formula says the slope along the path is $|\nabla h|\cos\theta$ and the distance is $\Delta s_\perp/\cos\theta$.

> **Solution 8.14**
>
> (a) $\nabla w = \langle 6x, 2y\rangle = \langle 6\sqrt{k/3}\cos\theta,\ 2\sqrt k\sin\theta\rangle$. The velocity is $\mathbf{r}'(\theta) = \langle-\sqrt{k/3}\sin\theta,\ \sqrt k\cos\theta\rangle$. The dot product is $-6\cdot\tfrac k3\sin\theta\cos\theta + 2k\sin\theta\cos\theta = -2k\sin\theta\cos\theta + 2k\sin\theta\cos\theta = 0$. (The parametrization lies on the level curve because $3\cdot\tfrac k3\cos^2\theta + k\sin^2\theta = k$.)
>
> (b) Parallel to $\langle 1, 1\rangle$ means $6x = 2y$, i.e. $y = 3x$. On the level curve $3x^2 + y^2 = 12$: $3x^2 + 9x^2 = 12$, so $x^2 = 1$ and the points are $(1, 3)$ and $(-1, -3)$. At $(1, 3)$: $\nabla w = \langle 6, 6\rangle$, and $w = 3 + 9 = 12$. At $(-1, -3)$: $\nabla w = \langle -6, -6\rangle$, parallel but pointing the other way.

> **Solution 8.15**
>
> (a) With $F = x^2 + y^2 + z^2$, $\nabla F(x_0, y_0, z_0) = 2\langle x_0, y_0, z_0\rangle$. The plane is $x_0(x - x_0) + y_0(y - y_0) + z_0(z - z_0) = 0$, i.e. $x_0x + y_0y + z_0z = x_0^2 + y_0^2 + z_0^2 = a^2$.
>
> (b) The normal line is $(x_0, y_0, z_0) + t\langle x_0, y_0, z_0\rangle$, which at $t = -1$ is the origin.
>
> (c) The distance from the origin to the plane $\mathbf{n}\cdot\mathbf{x} = d$ is $|d|/|\mathbf{n}|$ (Chapter 2). Here $\mathbf{n} = \langle x_0, y_0, z_0\rangle$ with $|\mathbf{n}| = a$ and $d = a^2$, so the distance is $a^2/a = a$.
>
> Check: for $a = 3$ and $(1, 2, 2)$ the plane is $x + 2y + 2z = 9$ (and $1 + 4 + 4 = 9$ confirms the point is on the sphere); the distance from the origin is $9/\sqrt{1 + 4 + 4} = 9/3 = 3$.

> **Solution 8.16**
>
> Check that $P$ is on both: $1 + 4 + 4 = 9$ and $1 + 4 = 5$. Let $f = x^2 + y^2 + z^2$ and $g = x^2 + y^2$. Then $\nabla f(P) = \langle 2, 4, 4\rangle$ and $\nabla g(P) = \langle 2, 4, 0\rangle$.
>
> (a) $\cos\varphi = \dfrac{\nabla f\cdot\nabla g}{|\nabla f||\nabla g|} = \dfrac{4 + 16}{6\cdot\sqrt{20}} = \dfrac{20}{6\cdot 2\sqrt5} = \dfrac{5}{3\sqrt5} = \dfrac{\sqrt5}{3} \approx 0.745$, so $\varphi \approx 41.8^\circ$. (This is the angle between the surfaces at $P$.)
>
> (b) $\nabla f\times\nabla g = \langle 4\cdot 0 - 4\cdot 4,\ 4\cdot 2 - 2\cdot 0,\ 2\cdot 4 - 4\cdot 2\rangle = \langle-16, 8, 0\rangle = 8\langle-2, 1, 0\rangle$. A cross product is perpendicular to both factors, so $\langle-2, 1, 0\rangle$ is perpendicular to both gradients, hence tangent to both surfaces (Theorem 8.1). A vector tangent to both is tangent to their intersection. The tangent line is $(1, 2, 2) + t\langle-2, 1, 0\rangle$.
>
> (c) The intersection satisfies $x^2 + y^2 = 5$ and $z^2 = 9 - 5 = 4$: two circles of radius $\sqrt5$, at heights $z = \pm2$. The point $P$ is on the circle at $z = 2$. The tangent to the circle $x^2 + y^2 = 5$ at $(1, 2)$ is perpendicular to $\langle 1, 2\rangle$, i.e. along $\langle-2, 1\rangle$ (dot product $-2 + 2 = 0$), and the height is constant, so the tangent vector is $\langle-2, 1, 0\rangle$, matching (b).

> **Solution 8.17**
>
> (a) $\nabla f = \langle 2x - y,\ -x + 2y\rangle$, so $\nabla f(1, 2) = \langle 0, 3\rangle$ and $f(1, 2) = 1 - 2 + 4 = 3$.
>
> (b) $\dfrac{df}{ds} = \langle 0, 3\rangle\cdot\langle\cos\varphi, \sin\varphi\rangle = 3\sin\varphi$.
>
> (c) $3\sin\varphi = \tfrac32$ gives $\sin\varphi = \tfrac12$, so $\varphi = 30^\circ$ or $150^\circ$: $\mathbf{u} = \langle\tfrac{\sqrt3}{2}, \tfrac12\rangle$ or $\langle-\tfrac{\sqrt3}{2}, \tfrac12\rangle$. The rate is $0$ when $\sin\varphi = 0$, i.e. $\varphi = 0^\circ$ or $180^\circ$ ($\mathbf{u} = \pm\mathbf{i}$). The largest rate $3 = |\nabla f|$ occurs at $\varphi = 90^\circ$, straight up.
>
> (d) The gradient is vertical, so the level curve $x^2 - xy + y^2 = 3$ has a horizontal tangent at $(1, 2)$: the curve is at the top of its ellipse-like shape there, and $y$ is at a local maximum along it.

## 8.9 Summary

The gradient of $f$ is the vector of its partial derivatives, $\nabla f = \langle f_x, f_y\rangle$ or $\langle f_x, f_y, f_z\rangle$. It is a vector attached to each point, and it repackages the chain rule: $\dfrac{df}{dt} = \nabla f\cdot\mathbf{r}'(t)$, and $\Delta f \approx \nabla f\cdot\Delta\mathbf{r}$ for small steps.

The one geometric fact that organizes the chapter is Theorem 8.1: where $\nabla f \ne \mathbf{0}$, the gradient is perpendicular to the level curve or level surface. The proof is the chain rule applied to a curve on the level set, where $f$ is constant. That immediately gives tangent lines and planes: for $F(x, y, z) = c$ the tangent plane at $P_0$ is $\nabla F(P_0)\cdot\langle x - x_0, y - y_0, z - z_0\rangle = 0$ and the normal line is $P_0 + t\nabla F(P_0)$. A graph $z = f(x, y)$ is the level surface of $f - z$, which has gradient $\langle f_x, f_y, -1\rangle$.

The directional derivative in the direction of a unit vector $\mathbf{u}$ is the limit of $\Delta f/\Delta s$ and equals $\nabla f\cdot\mathbf{u}$ (Theorem 8.2). It equals $|\nabla f|\cos\theta$, so the gradient points in the direction of fastest increase, its length is the maximal rate, the opposite direction is the fastest decrease, and directions tangent to the level set give zero (Theorem 8.3). On a contour plot the gradient is perpendicular to the contours, points to higher labels, and is large where contours crowd together: $|\nabla f| \approx \Delta c/\Delta s$.

- Gradient: $\nabla f = \langle f_x, f_y, f_z\rangle$; $\nabla f\perp$ level set; points toward larger $f$.
- Tangent plane to $F = c$ at $P_0$: $\nabla F(P_0)\cdot(\mathbf{x} - P_0) = 0$; tangent line to a plane curve $F(x, y) = c$ likewise.
- Directional derivative: $\dfrac{df}{ds} = \nabla f\cdot\mathbf{u}$, with $|\mathbf{u}| = 1$.
- Extremes of $df/ds$: $\pm|\nabla f|$ at $\mathbf{u} = \pm\nabla f/|\nabla f|$; zero along the level set.

Common mistakes: forgetting to normalize $\mathbf{u}$; evaluating the gradient formula without substituting the point; using a point that is not on the surface; forgetting the $-1$ when a graph $z = f(x, y)$ is moved to one side; drawing $\nabla f$ on the graph rather than in the $xy$-plane; assuming the theorem still gives a tangent line where $\nabla f = \mathbf{0}$.

Chapter 9 uses the same fact in reverse. On a constrained maximum the gradient of the function and the gradient of the constraint are parallel, which is the method of Lagrange multipliers.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Materials used for this chapter:

- 18.02 Fall 2007 Lecture 12 video transcript (Denis Auroux): the definition of the gradient as the vector of partials, the chain rule in the form $dw/dt = \nabla w\cdot d\mathbf{r}/dt$, perpendicularity to level curves and surfaces with the proof by the chain rule, the tangent plane to $x^2 + y^2 - z^2 = 4$ by two methods, directional derivatives as slopes of slices, the cosine formula and the directions of steepest ascent, steepest descent and zero change.
- 18.02SC Notes: Gradient: definition and properties, and Notes: Gradient: proof that it is perpendicular to level curves and surfaces (Jeremy Orloff); 18.02SC Notes: Directional Derivatives (Orloff): definition as a limit, the tangent-plane derivation of $\nabla w\cdot\mathbf{u}$, the algebraic and the geometric (contour-map) examples, the direction of maximum change.
- 18.02SC Worked Example: Tangent Plane to a Level Surface; problems and solutions: Equation of a Tangent Plane, The gradient is perpendicular to the level curves (the slope version of the theorem), Directional Derivatives (temperature problem and estimating a distance), Elliptic Paraboloid.
- Recitation 26 (Joel Lewis, tangent planes and tangent lines via gradients) and Recitation 27 (Joel Lewis, gradient and directional derivatives in two, three and four variables): transcripts.
- 18.02SC Problem Set 5 and OCW course pages Session 35 (Gradient: Definition, Perpendicular to Level Curves), Session 36 (Proof), Session 37 (Example), Session 38 (Directional Derivatives). Used for orientation and sequence.

Exercises 4, 7, 9 and 14 are adapted from the course problems named in their statements, with different functions and numbers; all other exercises and all solutions are the author's. The following go beyond the course's presentation and are the author's: the example $x^2y/(x^2 + y^2)$ in Section 8.5, the angle-free proof in Exercise 10, the remarks on Fourier's law and gradient descent (Section 8.6 and Exercise 12), the angle between two surfaces and the use of the cross product in Exercise 16, and the error analysis of the contour-reading estimates in Worked example 8.12. The implicit function theorem is quoted without proof, as in the course.
