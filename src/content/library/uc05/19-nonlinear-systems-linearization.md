## 19.1 A pendulum that has no formula

A pendulum is a rigid rod of length $l$ with a mass at the end, swinging about a pivot. Let $\theta$ be the angle from the vertical. Newton's law along the circular path gives a damped equation of the form

$$
\theta'' + c\,\theta' + k\sin\theta = 0 ,
$$

where $c > 0$ measures friction and $k = g/l$ comes from gravity. In Lecture 31 of 18.03 the numbers are $c = 1$ and $k = 2$ (a lightly damped pendulum). Nothing in Chapters 1 to 17 solves this equation: the unknown sits inside a sine, so the equation is *nonlinear*, and no combination of exponentials, sinusoids or Laplace transforms produces a formula for $\theta(t)$. Mattuck says it plainly: nobody can solve it exactly, and the computer converts it to a first-order system before doing anything else.

Yet you know a great deal about what a pendulum does. Hanging straight down it is at rest, and if you nudge it, it swings back and forth with shrinking amplitude and settles. Balanced exactly upright it is also at rest, but the slightest push makes it fall away. Give it a big enough shove and it goes over the top, once or several times, before it finally starts swinging. A good method should *predict* all this without a formula for the solution, and should tell us exactly which of these facts we can trust.

This chapter builds that method. The plan, which is the plan of Lectures 31 to 33 and Sessions 36 and 37 of 18.03SC, has four steps.

1. Write the equation as a first-order autonomous system in the plane, and find its *critical points*, the places where the motion stops (Sections 19.2 and 19.3).
2. Near each critical point, replace the nonlinear system by the *linear* system that approximates it best, using a matrix of partial derivatives called the Jacobian (Section 19.4). Chapter 17 then tells us what the linear system does.
3. Glue the local pictures into a global portrait (Sections 19.5 and 19.6).
4. Ask when the replacement is trustworthy. The answer, *structural stability*, depends on where the linear system sits in the trace-determinant diagram of Chapter 17, and it tells us which critical points the method cannot settle (Sections 19.7 to 19.9).

Throughout we use the notation of Chapter 17: for a 2 by 2 matrix $A$, the trace is $T = \operatorname{tr}A$, the determinant is $D = \det A$, and $\Delta = T^2 - 4D$ is the discriminant of the characteristic polynomial $\lambda^2 - T\lambda + D$.

## 19.2 Autonomous systems and critical points

### The systems we study

A first-order **autonomous system** in the plane is a pair of equations

$$
\begin{aligned}
x' &= f(x, y)\\
y' &= g(x, y) ,
\end{aligned}
\tag{19.1}
$$

where $x = x(t)$ and $y = y(t)$ are the unknown functions and $f$ and $g$ are given functions of the two variables $x$ and $y$ only. The word *autonomous* means self-regulating: the rates of change depend on the state $(x, y)$ of the system, and not on the clock. You can spot an autonomous system because $t$ does not appear on the right-hand side. In Chapter 17 we studied the special case $f = ax + by$, $g = cx + dy$. Now $f$ and $g$ may be any smooth functions (we assume throughout that they have continuous partial derivatives), so squares, products, sines and exponentials are allowed. The system is **linear** only when $f$ and $g$ are of the form $ax + by$ and $cx + dy$; otherwise it is **nonlinear**.

Everything from Chapter 17 carries over word for word.

- The $xy$-plane is the **phase plane**. A solution $\mathbf{x}(t) = (x(t), y(t))$ is a point moving in the plane. The curve it traces, with an arrow for increasing time, is its **trajectory**.
- The system assigns to each point $(x_0, y_0)$ the **velocity vector** $(f(x_0, y_0), g(x_0, y_0))$ with its tail at that point. This is the velocity field. A trajectory is a curve which, at each of its points, has exactly that velocity, in direction *and* in speed.
- A **phase portrait** is a picture of enough trajectories to show what all solutions do.
- **Sketching principle.** Because $f$ and $g$ are smooth, two trajectories cannot intersect. The proof is the one of Chapter 17: if two solutions pass through the same point $P$ at times $t_1$ and $t_2$, shifting time in the second one (allowed because $t$ does not occur in the equations) gives a solution that equals the first at time $t_1$, and the uniqueness theorem then forces the two solutions to trace the same curve. Notice that autonomy is essential. For $x' = x + ty$, $y' = x - y$ the velocity at the point $(0, 1)$ is $(t, -1)$, which depends on the time, so trajectories through that point at different times leave in different directions (Exercise 1).

### Second-order equations become systems

The pendulum equation is second-order. As in Chapter 17 we introduce the velocity as a second unknown. In the lecture the angular velocity is called $\omega = \theta'$, and the equation $\theta'' = -k\sin\theta - c\theta'$ becomes

$$
\begin{aligned}
\theta' &= \omega\\
\omega' &= -k\sin\theta - c\,\omega .
\end{aligned}
$$

With $c = 1$, $k = 2$ this is $\theta' = \omega$, $\omega' = -2\sin\theta - \omega$, an autonomous system with $(x, y)$ replaced by $(\theta, \omega)$. The same trick works for every equation $x'' = F(x, x')$ with $F$ not containing $t$: put $y = x'$, so that $x' = y$ and $y' = F(x, y)$. Numerical methods (Euler, Runge-Kutta) are always written for first-order systems, which is one more reason this is the standard form.

### Critical points

> **Definition: critical point**
>
> A point $(x_0, y_0)$ is a **critical point** (also called a stationary point or equilibrium) of the system (19.1) if
>
> $f(x_0, y_0) = 0 \quad\text{and}\quad g(x_0, y_0) = 0$.

Geometrically a critical point is a place where the velocity vector is zero. Equivalently, $x(t) = x_0$, $y(t) = y_0$ for all $t$ is a constant solution of (19.1): constant functions have zero derivatives, so substituting them gives $0 = f(x_0, y_0)$ and $0 = g(x_0, y_0)$, and conversely. Such a point is a trajectory all by itself. It is the simplest possible solution, so we always look for these first. The price is that finding them means solving the two *algebraic* equations $f = 0$, $g = 0$ simultaneously, and for nonlinear $f$, $g$ this can be hard (even a computer cannot always find all solutions of such a pair). In this course the algebra is always arranged to be manageable, and the usual tool is factoring: if $f = x\,(\ldots)$ and $g = y\,(\ldots)$, each equation splits into two cases.

> **Worked example 19.1: finding critical points**
>
> Find the critical points of $x' = y - x + 2$, $y' = y + x^2$.
>
> The first equation $y - x + 2 = 0$ gives $y = x - 2$. Substituting into $y + x^2 = 0$ gives $x - 2 + x^2 = 0$, that is $(x + 2)(x - 1) = 0$, so $x = 1$ or $x = -2$. The corresponding values of $y = x - 2$ are $-1$ and $-4$. The critical points are $(1, -1)$ and $(-2, -4)$.
>
> Check $(-2, -4)$ in both original right-hand sides: $-4 - (-2) + 2 = 0$ and $-4 + (-2)^2 = 0$. Check $(1, -1)$: $-1 - 1 + 2 = 0$ and $-1 + 1 = 0$.

For the pendulum, $\theta' = \omega = 0$ forces $\omega = 0$, and then $-2\sin\theta - \omega = 0$ forces $\sin\theta = 0$, so $\theta = n\pi$ for any integer $n$. There are infinitely many critical points $(n\pi, 0)$. Physically there are only two: $\theta = 0$ (hanging down) and $\theta = \pi$ (balanced upright); $\theta = 2\pi$ is the same position as $\theta = 0$. But the lecture stresses that the others are not redundant: as points of the phase plane they are different, and we shall need all of them to describe a pendulum that goes round the top several times.

> **Key idea**
>
> A system in the plane has critical points where $f = 0$ and $g = 0$ simultaneously. They are constant solutions. Find them first, then study the system near each one.

## 19.3 Eliminating time: the equation $dy/dx = g/f$

### The idea

Time is the part of a solution that is hardest to handle, and often the least interesting part. Divide the second equation of (19.1) by the first. By the chain rule, $y'/x' = (dy/dt)/(dx/dt) = dy/dx$, so, where $f \neq 0$,

$$
\frac{dy}{dx} = \frac{g(x, y)}{f(x, y)} .
\tag{19.2}
$$

This is a single first-order equation in the two variables $x$ and $y$, with no $t$ in it. Solving it, if we are lucky, gives equations $F(x, y) = C$ for the trajectories. We have exchanged a system for an equation of the kind studied in Chapters 1 to 3, and separable equations in particular can be solved by integration.

### What is lost

The exchange throws away information, and it is worth being exact about which.

- The velocity field (arrows with length and direction) becomes the **direction field** (line segments with a slope only). Each arrow is cut to standard length and its arrowhead removed.
- The solution $(x(t), y(t))$ becomes an **integral curve** $F(x, y) = C$. It shows the path, not how fast the point moves along it, and not even which way it moves. The arrows on the trajectories have to be restored separately, usually by evaluating one vector $(f, g)$.
- Where $f = 0$ the slope $g/f$ is infinite, and where $f = g = 0$ it is undefined (critical points). Such points have to be treated separately; solving (19.2) says nothing about them.

The gain is that (19.2) may be solvable when the system is not.

> **Worked example 19.2: the same circles at different speeds**
>
> Compare $x' = y,\ y' = -x$ with $x' = y(1 + x^2),\ y' = -x(1 + x^2)$.
>
> For the first system, $dy/dx = -x/y$. Separating variables, $y\,dy = -x\,dx$, so $\tfrac12 y^2 = -\tfrac12 x^2 + C$, that is $x^2 + y^2 = 2C$: circles about the origin. Chapter 17 gave the same circles, traced clockwise, from the explicit solutions $(\cos t, -\sin t)$.
>
> For the second system the factor $1 + x^2$ cancels in the quotient: $dy/dx = -x(1+x^2)/(y(1+x^2)) = -x/y$. The *same* circles. The arrows still point clockwise (at $(1, 0)$ the velocity is $(0, -2)$). What differs is the speed: on the circle through $(1, 0)$ the speed at $(1, 0)$ is $2$ instead of $1$, because of the factor $1 + x^2$, which is $2$ there and $1$ at $(0, \pm 1)$. The elimination of $t$ has forgotten this difference completely, and keeps what depends only on the path.
>
> Check directly that circles are trajectories of the second system: $\tfrac{d}{dt}(x^2 + y^2) = 2xx' + 2yy' = 2xy(1+x^2) - 2xy(1+x^2) = 0$.

Section 19.9 uses (19.2) at full strength: Volterra, studying predators and prey, found the trajectories of a nonlinear system this way when the linear method failed.

## 19.4 Linearization

### The problem it solves

Near a critical point nothing much is happening: $f$ and $g$ are small. Moreover, close to the point the linear terms of $f$ and $g$ are much larger than the quadratic and higher terms (when the linear terms are not themselves zero). So we expect that, close to a critical point, the nonlinear system behaves like a linear system whose coefficients are the linear terms of $f$ and $g$. For linear systems we know everything (Chapter 17). The question "what does the nonlinear system do near this point?" will be turned into "which type of portrait does a certain 2 by 2 matrix have?".

### Linearizing at the origin

Suppose $(0, 0)$ is a critical point, $f(0,0) = g(0,0) = 0$. If $f$ and $g$ are differentiable enough (here: have continuous partial derivatives), they can be written as

$$
\begin{aligned}
f(x, y) &= a_1 x + b_1 y + (\text{terms of order two and higher in } x, y)\\
g(x, y) &= a_2 x + b_2 y + (\text{terms of order two and higher in } x, y) ,
\end{aligned}
$$

with no constant term because $f(0,0) = g(0,0) = 0$. (With only continuous first derivatives the precise statement is that the remainder, divided by $\sqrt{x^2+y^2}$, tends to $0$ as $(x,y)\to(0,0)$; for the polynomial, sine and cosine examples of this chapter the remainder is literally a sum of terms of degree two and higher.) For $(x, y)$ near the origin, $x$ and $y$ are small, and products like $x^2$, $xy$, $y^2$ are far smaller (if $x = y = 0.01$, the terms $a_1x$ and $b_1y$ are of size $0.01$, but $x^2$ is of size $0.0001$). Dropping them leaves the **linearization** at the origin,

$$
\begin{aligned}
x' &= a_1 x + b_1 y\\
y' &= a_2 x + b_2 y .
\end{aligned}
\tag{19.3}
$$

> **Worked example 19.3: linearizing at the origin by dropping terms**
>
> Linearize $x' = y\cos x$, $y' = x(1 + y)^2$ at $(0, 0)$.
>
> Both right-hand sides vanish at the origin. Expand the pieces: $\cos x = 1 - \tfrac12x^2 + \cdots$, so $y\cos x = y - \tfrac12 x^2y + \cdots$, whose only linear term is $y$. And $x(1+y)^2 = x + 2xy + xy^2$, whose only linear term is $x$. The linearization is $x' = y$, $y' = x$.
>
> This is a saddle (matrix $\begin{bmatrix}0&1\\1&0\end{bmatrix}$, $T = 0$, $D = -1 < 0$). The pendulum, linearized at $(0, 0)$ the same way, uses $\sin\theta \approx \theta$ for small $\theta$ (the first term of its Taylor series): $\omega' = -2\sin\theta - \omega$ becomes $\omega' = -2\theta - \omega$.

### Linearizing at another point

Suppose the critical point is $(x_0, y_0) \neq (0, 0)$. Shift coordinates so that it moves to the origin:

$$
u = x - x_0, \qquad v = y - y_0 .
\tag{19.4}
$$

Since $x_0, y_0$ are constants, $u' = x'$ and $v' = y'$. So $u' = f(x_0 + u, y_0 + v)$ and $v' = g(x_0 + u, y_0 + v)$, a system for which $(u, v) = (0, 0)$ is critical. Now drop the terms of higher order in $u$ and $v$.

> **Worked example 19.4: the shift of variables**
>
> Linearize $x' = x - x^2 - 2xy$, $y' = y - y^2 - \tfrac32 xy$ at its critical points on the $x$-axis.
>
> On $y = 0$ the right-hand sides reduce to $x - x^2 = 0$ and $0$, so the critical points are $(0, 0)$ and $(1, 0)$. At the origin the linear terms are $x' = x$, $y' = y$. For $(1, 0)$ put $u = x - 1$, $v = y$, so $x = 1 + u$:
>
> First equation: $u' = (1+u) - (1+u)^2 - 2(1+u)v = 1 + u - 1 - 2u - u^2 - 2v - 2uv = -u - 2v - u^2 - 2uv$.
>
> Second equation: $v' = v - v^2 - \tfrac32(1+u)v = v - v^2 - \tfrac32 v - \tfrac32 uv = -\tfrac12 v - v^2 - \tfrac32 uv$.
>
> Dropping the quadratic terms $u^2$, $uv$, $v^2$: $u' = -u - 2v$, $v' = -\tfrac12 v$. The matrix $\begin{bmatrix}-1 & -2\\ 0 & -\tfrac12\end{bmatrix}$ is triangular, so its eigenvalues are $-1$ and $-\tfrac12$: a sink node.

This works but is tedious when the right-hand sides are not simple polynomials or when there are several critical points. A systematic formula is better.

### The Jacobian matrix

Here is the same linearization with calculus. The *main approximation theorem of multivariable calculus* says that for a smooth function $f$,

$$
f(x, y) \approx f(x_0, y_0) + \frac{\partial f}{\partial x}(x_0, y_0)\,(x - x_0) + \frac{\partial f}{\partial y}(x_0, y_0)\,(y - y_0) ,
$$

where "$\approx$" means that the error, divided by the distance $\sqrt{(x-x_0)^2 + (y-y_0)^2}$, tends to $0$ as $(x, y) \to (x_0, y_0)$. Since $f(x_0, y_0) = 0$ at a critical point, and with $u = x - x_0$, $v = y - y_0$ as in (19.4), this reads $f \approx f_x u + f_y v$ with the partial derivatives $f_x = \partial f/\partial x$ and $f_y = \partial f/\partial y$ evaluated at $(x_0, y_0)$. The same holds for $g$. So the linearization is

$$
\begin{bmatrix} u\\ v\end{bmatrix}' = A\begin{bmatrix} u\\ v\end{bmatrix},
\qquad
A = J(x_0, y_0) , \qquad J(x, y) = \begin{bmatrix} f_x & f_y\\ g_x & g_y\end{bmatrix} .
\tag{19.5}
$$

> **Definition: Jacobian matrix**
>
> The **Jacobian matrix** of the system (19.1) is the matrix of first partial derivatives
>
> $J(x, y) = \begin{bmatrix} \partial f/\partial x & \partial f/\partial y\\ \partial g/\partial x & \partial g/\partial y\end{bmatrix}$.
>
> The **linearization at a critical point** $(x_0, y_0)$ is the linear system $\mathbf{u}' = A\mathbf{u}$ with $A = J(x_0, y_0)$, where $\mathbf{u} = (x - x_0, y - y_0)$.

The recipe has three steps: (1) compute $J(x, y)$ once, as a matrix of functions; (2) substitute each critical point to get a *numerical* matrix $A$; (3) analyse $A$ with Chapter 17. If there are several critical points, step 1 is done once, which is why the lecture insists on this method.

Compare with the tedious computation of Worked example 19.4. Here $f = x - x^2 - 2xy$ and $g = y - y^2 - \tfrac32 xy$, so $f_x = 1 - 2x - 2y$, $f_y = -2x$, $g_x = -\tfrac32 y$, $g_y = 1 - 2y - \tfrac32 x$. At $(1, 0)$: $J = \begin{bmatrix}1 - 2 & -2\\ 0 & 1 - \tfrac32\end{bmatrix} = \begin{bmatrix}-1 & -2\\ 0 & -\tfrac12\end{bmatrix}$, the same matrix as before.

> **Worked example 19.5: the Jacobian of the pendulum**
>
> For $\theta' = \omega$, $\omega' = -2\sin\theta - \omega$: $f = \omega$ and $g = -2\sin\theta - \omega$, so
>
> $J(\theta, \omega) = \begin{bmatrix} 0 & 1\\ -2\cos\theta & -1\end{bmatrix}$.
>
> At $(0, 0)$, $\cos 0 = 1$ and $A = \begin{bmatrix}0 & 1\\ -2 & -1\end{bmatrix}$, the same matrix as obtained from $\sin\theta \approx \theta$. Here $T = -1$, $D = 2$, $\Delta = 1 - 8 = -7 < 0$, $\lambda = \tfrac{-1 \pm i\sqrt7}{2}$.
>
> At $(\pi, 0)$, $\cos\pi = -1$ and $A = \begin{bmatrix}0 & 1\\ 2 & -1\end{bmatrix}$ with $T = -1$, $D = -2 < 0$. The characteristic equation $\lambda^2 + \lambda - 2 = (\lambda + 2)(\lambda - 1) = 0$ gives $\lambda = 1$ and $\lambda = -2$.
>
> Numerical sanity check of the approximation: at $\theta = 0.1$ the exact right-hand side of $\omega'$ (with $\omega = 0$) is $-2\sin 0.1 = -0.19967$, and the linear one is $-2(0.1) = -0.2$; they differ by $0.0003$, about $0.17\%$. At $\theta = \pi + 0.1$ the exact value is $-2\sin(\pi + 0.1) = 2\sin 0.1 = 0.19967$ and the linear value with $A$ at $(\pi, 0)$ is $2(0.1) = 0.2$.

> **Worked example 19.6: both critical points of Worked example 19.1**
>
> For $x' = y - x + 2$, $y' = y + x^2$: $J(x, y) = \begin{bmatrix}-1 & 1\\ 2x & 1\end{bmatrix}$.
>
> At $(1, -1)$: $A = \begin{bmatrix}-1 & 1\\ 2 & 1\end{bmatrix}$, $T = 0$, $D = -1 - 2 = -3 < 0$. A saddle.
>
> At $(-2, -4)$: $A = \begin{bmatrix}-1 & 1\\ -4 & 1\end{bmatrix}$, $T = 0$, $D = -1 + 4 = 3 > 0$. The eigenvalues are $\pm i\sqrt3$: a linearized *centre*. This is exactly the kind of critical point on which linearization cannot be fully trusted (Sections 19.7 to 19.9): the nonlinear system could have a centre, a spiral sink or a spiral source there, and we do not decide which.

The next section shows how to read off the local picture. Until Section 19.7 we take on trust that the linearization describes the nonlinear system near the critical point, with the exceptions that the course calls borderline.

<!-- visual:i19-1 -->

The interactive above shows the idea of linearization at work. It draws the velocity field of a nonlinear system and, in a second panel, the field of its linearization, around a chosen critical point. Shrink the disc and watch the two fields become indistinguishable; the readout gives the relative error of the approximation at one point of the disc. The error shrinks roughly in proportion to the radius, which is what "linear approximation" means. Switch to the third preset (the borderline case of Section 19.9) to see a system for which the picture of the fields agrees but the *long-term behaviour* does not, and keep that in mind for later.

## 19.5 Reading a critical point from its linearization

### Local classification

Once the matrix $A = J(x_0, y_0)$ is in hand, Chapter 17 does the rest. Compute the trace $T$, the determinant $D$ and $\Delta = T^2 - 4D$, and read the type from the trace-determinant diagram (Theorem 17.2):

| Condition on $A$ | Type of the linearization | Stability |
|---|---|---|
| $D < 0$ | saddle | unstable |
| $D > 0$, $\Delta > 0$, $T < 0$ | nodal sink | asymptotically stable |
| $D > 0$, $\Delta > 0$, $T > 0$ | nodal source | unstable |
| $D > 0$, $\Delta < 0$, $T < 0$ | spiral sink | asymptotically stable |
| $D > 0$, $\Delta < 0$, $T > 0$ | spiral source | unstable |
| $D > 0$, $T = 0$ | centre | neutrally stable |
| $D > 0$, $\Delta = 0$ | star or defective node | stable if $T < 0$, unstable if $T > 0$ |
| $D = 0$ | line of critical points (zero eigenvalue) | not isolated |

The first five rows are the **good cases**: the eigenvalues are real, non-zero and distinct, or complex with non-zero real part. The last three rows are the **borderline cases**. The course's statement of the method is: for a good case, the nonlinear system has, near the critical point, the same geometric type and the same stability as its linearization. For a borderline case the linearization does not settle the matter. Section 19.7 explains why the dividing line is exactly here.

For the picture near the critical point we need a little more than the type, exactly as in Chapter 17.

- *Saddle or node*: the eigenvectors. Draw the eigenlines through the critical point. A node follows the slow eigenline near the point and bends toward the fast direction far away (the node-sketching principle of Chapter 17). For a saddle, trajectories come in along the eigenline with the negative eigenvalue and leave along the other.
- *Spiral*: the direction of rotation. Evaluate one velocity vector. At the point $(x_0 + 1, y_0)$ the linear velocity is the first column of $A = \begin{bmatrix}a & b\\ c & d\end{bmatrix}$, namely $(a, c)$. If $c > 0$ this points up on the right of the critical point, so the motion is counterclockwise; if $c < 0$, clockwise. (For a spiral $c \neq 0$: complex eigenvalues need $\Delta = (a-d)^2 + 4bc < 0$, which forces $bc < 0$.)

> **Worked example 19.7: predator and prey**
>
> A prey population $x$ grows logistically if alone, and a predator population $y$ dies out without prey, but gains from eating them:
>
> $x' = 2x - x^2 - xy$ and $y' = -y + xy$.
>
> Here $x, y \ge 0$ is the meaningful region. Find all critical points and classify them.
>
> *Critical points.* Factor: $x(2 - x - y) = 0$ and $y(x - 1) = 0$. If $y = 0$ the first equation gives $x = 0$ or $x = 2$. If $y \neq 0$ the second gives $x = 1$, and then the first gives $y = 2 - x = 1$. The critical points are $(0, 0)$, $(2, 0)$ and $(1, 1)$.
>
> *Jacobian.* $f = 2x - x^2 - xy$, $g = -y + xy$, so
>
> $J(x, y) = \begin{bmatrix} 2 - 2x - y & -x\\ y & x - 1\end{bmatrix}$.
>
> *At $(0, 0)$.* $A = \begin{bmatrix}2 & 0\\ 0 & -1\end{bmatrix}$, eigenvalues $2$ and $-1$ with eigenvectors $(1, 0)$ and $(0, 1)$. $D = -2 < 0$: a saddle. Ecologically: with no animals, a few prey grow away from zero along the $x$-axis, while a few predators with no prey die out along the $y$-axis.
>
> *At $(2, 0)$.* $A = \begin{bmatrix}-2 & -2\\ 0 & 1\end{bmatrix}$, triangular, eigenvalues $-2$ and $1$, $D = -2 < 0$: a saddle. The eigenvector for $\lambda = -2$ is $(1, 0)$ (the prey alone settle to the carrying capacity $2$). For $\lambda = 1$ solve $(A - I)\mathbf{v} = \mathbf{0}$: $-3a - 2b = 0$, so $\mathbf{v} = (2, -3)$. Check: $A(2, -3) = (-4 + 6, -3) = (2, -3)$.
>
> *At $(1, 1)$.* $A = \begin{bmatrix}-1 & -1\\ 1 & 0\end{bmatrix}$, $T = -1$, $D = 0 + 1 = 1$, $\Delta = 1 - 4 = -3 < 0$. Eigenvalues $\lambda = \tfrac{-1 \pm i\sqrt3}{2}$: a spiral sink. The first column is $(-1, 1)$, with positive second entry: counterclockwise rotation.
>
> *Meaning.* The two populations at $(1, 1)$ oscillate around the balance point, in a cycle (prey up, then predator up, then prey down, then predator down), with the oscillation dying out. Section 19.6 assembles the global picture (Figure f19-3).

### The asymptotic form of solutions near a spiral sink

Suppose the linearization at a critical point $P = (x_0, y_0)$ is a spiral with eigenvalues $\lambda = a \pm bi$, where $a = T/2$ and $b = \tfrac12\sqrt{-\Delta} > 0$. Every solution of the linear system $\mathbf{u}' = A\mathbf{u}$ has components of the form $e^{at}(c_1\cos bt + c_2\sin bt)$, which can be written as $Ce^{at}\cos(bt - \varphi)$, where $C \ge 0$ (we avoid the letter $A$, which is the matrix) and $\varphi$ depend on the solution (they come from $c_1, c_2$, that is, from the initial point). The numbers $a$ and $b$, in contrast, are the same for *all* solutions: they depend only on the matrix. For the nonlinear system, near a spiral sink, solutions that approach $P$ have deviations $x(t) - x_0$ that, for large $t$, are well approximated by $Ce^{at}\cos(bt - \varphi)$, with the same $a$ and $b$ (the exercises call this $b$ by the name $\omega$, the angular frequency). The course states this without proof, as part of the statement that a good linearization gives the right local picture. (The final exam asks for exactly these common constants: Exercise 18.)

A useful consequence. The spiral turns once in time $2\pi/b$, and in that time the distance to $P$ is multiplied by $e^{a \cdot 2\pi/b}$. This is the *per-turn factor* of Chapter 17.

> **Worked example 19.8: how fast does the pendulum settle?**
>
> For the pendulum at $(0, 0)$, $a = -\tfrac12$ and $b = \tfrac{\sqrt7}{2}$. One turn takes $2\pi/b = 4\pi/\sqrt7 \approx 4.75$ time units (one full swing back and forth) and multiplies the amplitude by $e^{2\pi a/b} = e^{-2\pi/\sqrt7} \approx 0.0930$. After two turns the factor is $0.0930^2 \approx 0.0087 < 0.01$, while after one turn it is $0.0930 > 0.01$. So in the small-amplitude regime the swing drops below one hundredth of its original size in two turns, about $9.5$ time units.
>
> Sanity check: $e^{-2\pi/\sqrt 7}$: $2\pi/\sqrt7 = 6.2832/2.6458 = 2.3748$ and $e^{-2.3748} = 0.0930$.

The same idea in one dimension (Chapter 6) is easier: for $x' = F(x)$ with a critical point $x_0$, $F(x_0) = 0$, the linearization is $u' = F'(x_0)u$, so solutions approach $x_0$ like $Ce^{F'(x_0)t}$ when $F'(x_0) < 0$.

## 19.6 Sketching the whole phase portrait

### The procedure

Combine everything into the six steps that the course recommends for sketching the trajectories of $x' = f(x, y)$, $y' = g(x, y)$.

1. Find all critical points by solving $f = 0$, $g = 0$.
2. At each critical point $(x_0, y_0)$ compute the matrix $A = J(x_0, y_0)$.
3. Find the type and stability of the linearization (Section 19.5). If an eigenvalue is zero, or the eigenvalues are repeated or pure imaginary, the case is borderline and the following steps do not apply (see Sections 19.7 to 19.9).
4. For each good critical point, find what is needed to sketch: eigenvectors for a saddle or node, the direction of rotation for a spiral.
5. Mark the critical points in the $xy$-plane and sketch, around each, the nearby trajectories with their arrows.
6. Fill in other trajectories, compatible with those near the critical points, with arrowheads.

The last step is a check. If a trajectory near one critical point has to continue into a region where its arrow points the opposite way to an arrow already drawn there, a mistake has been made earlier. Two trajectories cannot cross, and neighbouring arrows cannot point in opposite directions: the velocity field is continuous. Mattuck remarks that this is how you detect a mistake in an eigenline or a direction of rotation.

> **Beyond the course: nullclines as an aid in step 6.** The curves $f = 0$ (where trajectories are vertical, because $x' = 0$) and $g = 0$ (where trajectories are horizontal, because $y' = 0$) are called nullclines. They split the plane into regions in which the signs of $x'$ and $y'$, and hence the quadrant of motion, are fixed, and every critical point is an intersection of an $f = 0$ nullcline with a $g = 0$ nullcline. Sketching them is a quick way to place the in-between trajectories. The course's own recommendation for step 6 is to "sketch in a well-chosen vector from the vector field", which is what we do in the examples.

### The damped pendulum

Use $\theta' = \omega$, $\omega' = -2\sin\theta - \omega$, with critical points $(n\pi, 0)$ and the Jacobian from Worked example 19.5, which depends on $\theta$ only through $\cos\theta$.

- At $(0, 0)$ and at $(2\pi, 0)$, $(-2\pi, 0), \dots$ ($\theta$ an even multiple of $\pi$): $\cos\theta = 1$, so $A = \begin{bmatrix}0 & 1\\ -2 & -1\end{bmatrix}$, a spiral sink. The first column is $(0, -2)$, pointing down on the right of the point: clockwise. In terms of motion: release the pendulum at rest at a small positive angle (the point $(\theta, \omega) = (\varepsilon, 0)$); $\theta$ decreases while $\omega$ becomes negative; near the vertical position $|\omega|$ is largest (a little before it, because friction is slowing the motion); then $\theta < 0$ and $\omega$ returns to zero; each swing is smaller than the one before.
- At $(\pi, 0)$ and at all odd multiples of $\pi$: $\cos\theta = -1$, $A = \begin{bmatrix}0 & 1\\ 2 & -1\end{bmatrix}$, a saddle with $\lambda = 1$ (eigenvector $(1, 1)$: $A(1, 1) = (1, 1)$) and $\lambda = -2$ (eigenvector $(1, -2)$: $A(1, -2) = (-2, 2 + 2) = (-2, 4) = -2(1, -2)$). Placing the origin at $(\pi, 0)$: trajectories leave along the line of slope $1$ and arrive along the line of slope $-2$. Physically, nudging the upright pendulum off balance makes both $\theta - \pi$ and $\omega$ move away from zero together, and a nudge in the right (carefully chosen) combination makes it return to the top.

Figure f19-1 puts these local pictures side by side and fills in some trajectories computed numerically.

<!-- visual:f19-1 -->

What to notice. Every spiral sink at $(2k\pi, 0)$ has the same clockwise rotation, because the Jacobian is the same there, and the saddles at odd multiples of $\pi$ separate neighbouring spirals. A trajectory started at $\theta = 0$ with a large angular velocity ($\omega = 6$ in the figure) goes past $\theta = \pi$, loses energy to friction, and finally spirals into the sink at $\theta = 2\pi$, which is the same physical position as $\theta = 0$: the pendulum went once over the top. A trajectory with $\omega = 4$ does not make it over the top and returns to the sink at $\theta = 0$. This is why all the critical points matter: the sink at $2\pi$ is needed to describe a motion that begins at $\theta = 0$. The numerical values of the final angles ($0$ and $2\pi$) come from integrating the system and are checked in the verification script.

> **Worked example 19.9: the global portrait of the predator-prey system**
>
> Take the system of Worked example 19.7 in the closed quadrant $x, y \ge 0$.
>
> *Invariant axes.* On $x = 0$ we have $x' = 0$, so a point on the $y$-axis stays on it, with $y' = -y$: it decays toward the origin. On $y = 0$ we have $y' = 0$, so a point on the $x$-axis stays on it, with $x' = x(2 - x)$: it moves away from $0$ and toward $2$ (logistic growth). A trajectory cannot cross an invariant line, so no trajectory starting in the open quadrant can leave it through an axis.
>
> *Local pictures.* At $(0, 0)$ the $y$-axis is the incoming line and the $x$-axis the outgoing line. At $(2, 0)$ the incoming eigenline is the $x$-axis ($\lambda = -2$ along $(1, 0)$) and the outgoing one has direction $(2, -3)$, which points down-right, out of the quadrant, and so its opposite direction $(-2, 3)$ points up-left into the quadrant. A trajectory leaving $(2, 0)$ therefore moves up and to the left. At $(1, 1)$ trajectories spiral counterclockwise into the point.
>
> *Nullclines.* The curve $x' = 0$ is $x(2 - x - y) = 0$: the $y$-axis and the line $x + y = 2$. The curve $y' = 0$ is $y(x - 1) = 0$: the $x$-axis and the line $x = 1$. In the open quadrant the lines $x + y = 2$ and $x = 1$ cross at $(1, 1)$ and cut it into regions with fixed signs. Below the line $x + y = 2$ we have $x' > 0$ and above it $x' < 0$; to the right of $x = 1$ we have $y' > 0$ and to the left $y' < 0$ (check at $(0.5, 0.5)$: $x' = 0.5$, $y' = -0.25$). So the motion around $(1, 1)$ is: right and down in the lower left, right and up in the lower right, left and up in the upper right, left and down in the upper left. That is counterclockwise, which agrees with the rotation found from the Jacobian, and is the compatibility check of step 6.
>
> *Filling in.* The trajectory leaving $(0, 0)$ along the $x$-axis arrives at $(2, 0)$. The trajectory leaving $(2, 0)$ into the open quadrant is attracted to the spiral sink and winds into $(1, 1)$. Points near the $y$-axis first move toward the $x$-axis (the predators die), then the prey flourish, then the predators recover. In this picture every trajectory in the open quadrant spirals into $(1, 1)$. This final statement is a conjecture drawn from the picture; the integrations of the verification script, started from several points of the open quadrant, all end at $(1, 1)$, but the chapter does not prove it.
>
> Figure f19-3 shows the local pictures and several computed trajectories.

<!-- visual:f19-3 -->

The figure shows the predator-prey system with local linear pictures drawn in small boxes around the three critical points, and several trajectories computed numerically. Check three things: the two saddles have their incoming and outgoing lines along the eigenvectors computed above; the spiral at $(1, 1)$ turns counterclockwise; and no two trajectories cross.

## 19.7 Why linearization works: structural stability

### The question

Linearization replaces the true system by an approximation. Whether the approximation says anything true about the *trajectories* is a different question from whether it says something true about the *vector field*. It was clear in the interactive of Section 19.4 that the two fields agree to first order. But a trajectory is built by following the field for a long time, and a small discrepancy of the field could, over time, change the whole picture. A centre, for instance, can be turned into a spiral by a tiny push that, in one turn, makes the point miss its starting position by one part in a million; after a million turns the distance from the centre has changed by a factor of about $e \approx 2.7$, and the closed curve has become a spiral.

The course answers with an idea that makes the question precise.

> **Definition: structural stability**
>
> A system is **structurally stable** at a critical point if small changes in the system parameters (the constants entering into the right-hand sides) do not change the geometric type or the stability of that critical point.

Remember that the *type* is one of saddle, node, spiral, centre, and so on, and that stability is asymptotic stability, instability, or neutral stability.

### The theorem for linear systems

> **Theorem 19.1 (structural stability of linear systems)**
>
> The linear system $x' = ax + by$, $y' = cx + dy$ is structurally stable at the origin if it is a saddle, a node (but not a star node or a defective node), or a spiral.

**Proof.** The characteristic equation is $\lambda^2 - (a + d)\lambda + (ad - bc) = 0$, with roots

$$
\lambda_{1,2} = \frac{(a + d) \pm \sqrt{(a + d)^2 - 4(ad - bc)}}{2} .
\tag{19.6}
$$

The quadratic formula shows that the roots depend continuously on $a, b, c, d$: if the coefficients change a little, the roots change a little.

*Real distinct roots.* The possibilities, with $\lambda_1 \neq \lambda_2$ and neither zero, are $\lambda_1, \lambda_2 > 0$ (unstable nodal source), $\lambda_1, \lambda_2 < 0$ (asymptotically stable nodal sink), and $\lambda_1 > 0 > \lambda_2$ (unstable saddle). After a small enough change the new roots $\lambda_1', \lambda_2'$ are close to the old ones. Because $\lambda_1 \ne \lambda_2$ and the roots are real, they remain real and distinct (the discriminant is positive and a small change cannot make it negative). Because neither is zero, each keeps its sign. So the type and stability are unchanged.

*Complex roots.* Write the root with positive imaginary part as $r + si$, $s > 0$, and the cases are $r > 0$ (unstable spiral) and $r < 0$ (asymptotically stable spiral). After a small change the root becomes $r' + s'i$ with $r'$ near $r$ and $s'$ near $s$. Small enough change keeps $s' > 0$ and $r'$ of the same sign as $r$. So the portrait is still a spiral of the same stability. $\blacksquare$

In terms of the trace-determinant diagram of Chapter 17, the structurally stable systems are exactly those in the *open regions*: the saddle region ($D < 0$), the two node regions between the parabola $\Delta = 0$ and the $T$-axis, and the two spiral regions above the parabola. A small change of the matrix moves the point $(T, D)$ only a little, which cannot carry it out of an open region. The remaining systems lie on the *boundary curves*: the vertical half-axis (centres), the parabola $D = T^2/4$ (repeated eigenvalue), and the $T$-axis $D = 0$ (zero eigenvalue). A small change can push such a point across the boundary into a region of a different type.

> **Worked example 19.10: how much room does a sink node have?**
>
> Show that every matrix $\begin{bmatrix}-1 + p & q\\ r & -2 + s\end{bmatrix}$ with $|p|, |q|, |r|, |s| < 0.1$ is a nodal sink.
>
> Write $a = -1 + p$, $d = -2 + s$, $b = q$, $c = r$, so $a \in (-1.1, -0.9)$ and $d \in (-2.1, -1.9)$, while $|b|, |c| < 0.1$. Then:
>
> - $T = a + d < -0.9 - 1.9 = -2.8 < 0$.
> - $D = ad - bc$. Here $ad > (0.9)(1.9) = 1.71$ (both are negative, so their product is positive and at least the product of the smaller absolute values) and $|bc| < 0.01$, so $D > 1.71 - 0.01 = 1.70 > 0$.
> - $\Delta = T^2 - 4D = (a - d)^2 + 4bc$ (because $(a + d)^2 - 4ad = (a - d)^2$). Here $a - d \in (0.8, 1.2)$, so $(a - d)^2 > 0.64$, and $4bc > -0.04$. So $\Delta > 0.60 > 0$.
>
> So $D > 0$, $\Delta > 0$, $T < 0$: a nodal sink, as claimed. The unperturbed matrix $\operatorname{diag}(-1, -2)$ is the centre of this box.

### The theorem for nonlinear systems

> **Theorem 19.2 (the course's statement of linearization)**
>
> For an autonomous non-linear system, the linearized system correctly classifies the critical point if the linear system is a spiral, a nodal source or sink, or a saddle. It may not correctly classify a centre, a defective node, a star node or a non-isolated critical point. That is, it is correct in the open regions of the trace-determinant diagram and untrustworthy on the boundary lines.

The course states this without a proof, and so do we. It is a deeper result that needs a careful estimate of the error in the linear approximation over long times; what Theorem 19.1 shows is the heart of why the dividing line falls where it does: in the open regions the picture is robust under small changes of coefficients, and the neglected quadratic terms in the nonlinear system act like such small changes near the critical point. In the borderline cases they cannot be ignored.

## 19.8 The borderline types

We now show that none of the borderline types is structurally stable, one by one. In each case the eigenvalues change a little, and each possible way of changing leads to a different portrait.

### Pure imaginary eigenvalues: the centre

Take the eigenvalue $0 + si$, $s > 0$. Changing the coefficients changes it to $r' + s'i$ with $r' \approx 0$ and $s' \approx s$. There are three possibilities:

| New real part | New type | Stability |
|---|---|---|
| $r' > 0$ | spiral source | unstable |
| $r' < 0$ | spiral sink | asymptotically stable |
| $r' = 0$ | centre | neutrally stable |

The geometric reason is that a centre is a family of closed curves, each traced again and again. If the coefficients are bent a little, after one turn the point no longer returns to where it started: it ends slightly inside (a spiral sink) or slightly outside (a spiral source).

> **Worked example 19.11: moving a centre**
>
> Start from $A_0 = \begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}$ ($T = 0$, $D = 1$, $\lambda = \pm i$) and perturb the diagonal: $A_\varepsilon = \begin{bmatrix}\varepsilon & 1\\ -1 & \varepsilon\end{bmatrix}$. Then $T = 2\varepsilon$, $D = \varepsilon^2 + 1$, $\Delta = 4\varepsilon^2 - 4\varepsilon^2 - 4 = -4$, so $\lambda = \varepsilon \pm i$. For $\varepsilon = 0.05$ the eigenvalues are $0.05 \pm i$, a spiral source whose per-turn factor is $e^{2\pi \cdot 0.05/1} = e^{0.314} \approx 1.369$: the amplitude grows by about $37\%$ per turn. For $\varepsilon = -0.05$ the factor is $e^{-0.314} \approx 0.730$ and the portrait is a spiral sink. For $\varepsilon = 0$ it is a centre. The point $(T, D) = (2\varepsilon, 1 + \varepsilon^2)$ moves along a horizontal-ish line across the vertical axis of the diagram.

### One zero eigenvalue

Take $\lambda_1 = 0$ and $\lambda_2 < 0$. The general solution is $\mathbf{x} = c_1\boldsymbol{\alpha}_1 + c_2\boldsymbol{\alpha}_2e^{\lambda_2 t}$. The constant solutions, with $c_2 = 0$, fill a whole *line of critical points* along $\boldsymbol{\alpha}_1$; all other trajectories are parallel lines running to the critical line (as $t \to \infty$ when $\lambda_2 < 0$). Now the eigenvalue $0$ can become positive, negative, or stay zero while $\lambda_2$ stays negative:

| New $\lambda_1'$ | New type |
|---|---|
| $\lambda_1' > 0$ | unstable saddle |
| $\lambda_1' = 0$ | critical line again |
| $\lambda_1' < 0$ | sink node |

(For $\lambda_2 > 0$ the roles of the last two rows swap: $\lambda_1' > 0$ gives a source node and $\lambda_1' < 0$ a saddle, while the critical line stays.)

> **Worked example 19.12: a line of critical points splits**
>
> $A_0 = \begin{bmatrix}3 & -1\\ -6 & 2\end{bmatrix}$ has $T = 5$, $D = 0$, eigenvalues $0$ and $5$. The eigenvector for $0$ is $(1, 3)$, because $A_0(1, 3) = (3 - 3, -6 + 6) = (0, 0)$: every point of the line $y = 3x$ is a critical point. Change the lower right entry to $2 + \varepsilon$. Then $T = 5 + \varepsilon$, $D = 3(2 + \varepsilon) - 6 = 3\varepsilon$.
>
> - For $\varepsilon = 0.1$: $T = 5.1$, $D = 0.3$, $\lambda = \tfrac{5.1 \pm \sqrt{26.01 - 1.2}}{2} = \tfrac{5.1 \pm 4.981}{2} \approx 5.040,\ 0.060$. Both positive: a nodal source.
> - For $\varepsilon = -0.1$: $T = 4.9$, $D = -0.3 < 0$: $\lambda = \tfrac{4.9 \pm \sqrt{24.01 + 1.2}}{2} = \tfrac{4.9 \pm 5.021}{2} \approx 4.960,\ -0.060$. Opposite signs: a saddle.
> - For $\varepsilon = 0$: the line of critical points.

### A repeated real eigenvalue

If $\lambda_1 = \lambda_2 < 0$, the matrix is either $\lambda_1 I$ (a **star node**, two independent eigenvectors, "complete") or has just one eigenvector (a **defective node**, "incomplete"). Changing the coefficients a little, the double root usually splits, either into two distinct real roots, giving a sink node, or into a complex pair $r \pm si$ with $r \approx \lambda_1$ and $s \approx 0$, giving a spiral sink. So the type changes, though (for $\lambda_1 < 0$) the stability does not. For $\lambda_1 > 0$ the same happens with a source.

> **Worked example 19.13: splitting a repeated eigenvalue**
>
> The star $A_0 = -I$ perturbed to $\begin{bmatrix}-1 & \varepsilon\\ -\varepsilon & -1\end{bmatrix}$ has $\lambda = -1 \pm i\varepsilon$: a spiral sink for every $\varepsilon \neq 0$, but with a very slow turn when $\varepsilon$ is small. Perturbed instead to $\begin{bmatrix}-1 & \varepsilon\\ \varepsilon & -1\end{bmatrix}$ it has $\lambda = -1 \pm \varepsilon$, a nodal sink.
>
> The defective $A_0 = \begin{bmatrix}-1 & 1\\ 0 & -1\end{bmatrix}$ perturbed to $\begin{bmatrix}-1 & 1\\ -\varepsilon & -1\end{bmatrix}$ has $(\lambda + 1)^2 + \varepsilon = 0$, so $\lambda = -1 \pm \sqrt{-\varepsilon}$. For $\varepsilon < 0$ the roots are real and distinct (a nodal sink); for $\varepsilon > 0$ they are complex, $-1 \pm i\sqrt{\varepsilon}$ (a spiral sink). Take $\varepsilon = 0.04$: $\lambda = -1 \pm 0.2i$, whose per-turn factor is $e^{2\pi(-1)/0.2} = e^{-10\pi}$, tiny; in the same family at $\varepsilon = -0.04$ the roots are $-0.8$ and $-1.2$.

The interactive below lets you perturb the six matrices we have used (two good cases, a saddle and a sink node, and four borderline cases) and watch what happens to the eigenvalues, the trace-determinant point and the type.

<!-- visual:i19-2 -->

Try it as an experiment: for the two good matrices (the saddle and the sink node) the type never changes for a small slider value, while for the centre, the zero eigenvalue case, the star and the defective node there are perturbation directions for which the type changes as soon as the slider leaves zero, and the outcome depends on the direction (a few special directions, such as adding a multiple of $\begin{bmatrix}0&0\\1&0\end{bmatrix}$ to the centre or a multiple of the identity to the star, leave the type unchanged; that does not make the type structurally stable, because other directions change it).

## 19.9 When linearization is not enough

### What a borderline linearization tells you

Suppose the linearization at a critical point $P$ is borderline. Since the linearization is only an approximation, the real critical point can look like any of the types obtainable by small changes of the linearization's coefficients. The course adds that it could even be a combination of types: if the linearization has a critical line (one zero eigenvalue), the nonlinear system might have a sink node on one half of the line and a saddle on the other half, and this actually occurs.

So linearization does not fail entirely: it gives a *list of possibilities*.

| Linearization at $P$ | The nonlinear point could be |
|---|---|
| centre | a centre, a spiral source, or a spiral sink |
| zero eigenvalue (critical line) | a node, a saddle, or a combination (for example a half-node, half-saddle) |
| repeated eigenvalue (star or defective node) | a node or a spiral of the same stability |

The first row is the course's list. It is a theorem for polynomial and other analytic systems (near such a point either all trajectories close up, or all spiral in, or all spiral out), and every centre-type example in this chapter is polynomial. For merely smooth systems stranger behaviour is conceivable, which we do not pursue.

To decide which, the course recommends: (1) look at a computer plot, which often gives the answer; (2) use more powerful analytic tools. The analytic tools available in 18.03 are the elimination of time from Section 19.3, and symmetry. We add, as an author-supplied tool, a function that is monotone along solutions. The three worked examples below use these in turn.

### Volterra's sharks and food fish: a centre decided by eliminating time

The model of Lecture 33 has predators $x$ ("sharks") and prey $y$ ("food fish"), with positive constants $a, b, c, d$:

$$
x' = -ax + bxy , \qquad y' = cy - dxy .
$$

Without prey, predators die at rate $a$; without predators, prey grow exponentially at rate $c$; each meeting of the two helps the predator and hurts the prey. The critical points satisfy $x(-a + by) = 0$ and $y(c - dx) = 0$. If $x = 0$ the second equation gives $y = 0$. If $x \neq 0$ then $y = a/b$, which is not zero, so $x = c/d$. The critical points are $(0, 0)$ and $(c/d,\, a/b)$.

> **Worked example 19.14: Volterra's system with all constants equal to one**
>
> Take $a = b = c = d = 1$: $x' = -x + xy$, $y' = y - xy$, critical points $(0, 0)$ and $(1, 1)$.
>
> *The Jacobian.* $J = \begin{bmatrix} -1 + y & x\\ -y & 1 - x\end{bmatrix}$.
>
> *At $(0, 0)$:* $\begin{bmatrix}-1 & 0\\ 0 & 1\end{bmatrix}$, eigenvalues $-1$ and $1$ (the diagonal entries), a saddle, with the axes as eigenlines.
>
> *At $(1, 1)$:* $\begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}$, $T = 0$, $D = 1$, $\lambda = \pm i$: a linearized centre. A borderline case. The nonlinear point could be a centre, a spiral sink or a spiral source.
>
> *Eliminate $t$.* $\dfrac{dy}{dx} = \dfrac{y(1 - x)}{x(-1 + y)}$. Separate variables: $\dfrac{y - 1}{y}\,dy = \dfrac{1 - x}{x}\,dx$. Integrating, $y - \ln y = \ln x - x + C_1$, that is $\ln x - x + \ln y - y = -C_1$. Exponentiate:
>
> $h(x, y) = x e^{-x}\cdot y e^{-y} = C$.
>
> *Check that $h$ is constant along solutions.* $\dfrac{d}{dt}\ln h = x'\left(\dfrac1x - 1\right) + y'\left(\dfrac1y - 1\right) = (-x + xy)\dfrac{1 - x}{x} + (y - xy)\dfrac{1 - y}{y} = (y - 1)(1 - x) + (1 - x)(1 - y) = 0$.
>
> *Shape of the contours.* The one-variable function $u e^{-u}$ is $0$ at $u = 0$, rises, has its derivative $e^{-u}(1 - u)$ equal to zero only at $u = 1$ where it takes the value $1/e$, and falls back toward $0$ as $u \to \infty$. So $h$, a product of two such functions, has its unique maximum $h(1, 1) = e^{-2} \approx 0.1353$ at the critical point and falls to $0$ along the axes and at infinity. Now fix a level $0 < C < e^{-2}$ and write $p(u) = ue^{-u}$, so the contour is $p(x)\,p(y) = C$. Since $p(y) \le 1/e$, the contour needs $p(x) \ge Ce$, and the set of such $x$ is a closed interval $[x_-, x_+]$ around $1$ (because $p$ rises to $1/e$ and then falls). For each $x$ in this interval the equation $p(y) = C/p(x)$ has exactly two solutions $y_-(x) \le 1 \le y_+(x)$ (again because $p$ rises then falls), which coincide only at $x = x_\pm$. So the contour is the graph of $y_-$ joined to the graph of $y_+$ at the two end points: one closed curve around $(1, 1)$, not a spiral. For instance, on the line $y = 1$ the curve through $(2, 1)$ has $h = 2e^{-2}\cdot e^{-1} = 2e^{-3} \approx 0.0996$, and it crosses the line $y = 1$ again where $x e^{-x} = 2e^{-2}$, namely at $x \approx 0.4064$ (and at $x = 2$).
>
> *Direction.* At the point $(1, 2)$ above the critical point, $x' = -1 + 2 = 1 > 0$: the motion is to the right. A point above the centre of a closed curve moving to the right means clockwise rotation. The same holds on every contour: $x' = x(y - 1) > 0$ at every point with $y > 1$ in the open quadrant, so the upper part of every closed curve is traversed to the right, and every contour is clockwise.
>
> *Conclusion.* Every trajectory in the open quadrant other than the critical point is a closed curve traversed clockwise: the critical point $(1, 1)$ is a centre. In the biological language of the lecture: many predators and few prey, the predators eat the remaining prey and then starve; with few predators the prey recover; then the predators recover, and the cycle repeats indefinitely.

The loop of the argument is that the trajectory lies on a contour curve that is a closed curve with no critical point on it; a point that moves with non-zero velocity along such a curve never stops or turns back, and since the curve is closed and bounded and the speed is continuous and never zero, the speed has a positive lower bound on it, so the point goes all the way round in finite time and then repeats: the motion is periodic.

Figure f19-2 shows the profile of $ue^{-u}$ next to the contours of $h$.

<!-- visual:f19-2 -->

Read it left to right: the left panel explains why the product $h$ has its peak at $(1, 1)$; the right panel shows the contours as nested closed loops around the peak with arrows showing clockwise motion. The loops near the peak are nearly ellipses, matching the linearized centre, and the loops far from it are distorted, which is something no linearization can show.

### Volterra's principle: what constant harvesting does

Suppose both populations are removed at the same rate $k$ (fishing with nets, spraying a pond). The equations become $x' = -(a + k)x + bxy$, $y' = (c - k)y - dxy$, the same system with $a$ replaced by $a + k$ and $c$ by $c - k$ (for $k < c$). So the critical point moves from $(c/d,\, a/b)$ to

$$
\left(\frac{c - k}{d},\ \frac{a + k}{b}\right) .
$$

The predator value goes *down* and the prey value goes *up*. In the lecture's words this is a "not intuitive" result, named **Volterra's principle**: harvesting both species indiscriminately lowers the predator and raises the prey. The critical point is the centre of the cycles, and the lecture describes it as roughly the average population. We do not prove the "average" statement here. With $a = b = c = d = 1$ and $k = 0.25$, the point $(1, 1)$ moves to $(0.75, 1.25)$. Lecture 33 gives a real application: spraying a pond with DDT to kill mosquito larvae also kills the fish that eat them; the equilibrium moves in the direction of more larvae and fewer fish, which is what was observed in the 1950s.

### A centre decided by symmetry

> **Worked example 19.15: $x' = y - x^2$, $y' = -x + y^2$**
>
> *Critical points.* $y = x^2$ from the first, and then $-x + x^4 = x(x^3 - 1) = 0$, so $x = 0$ or $x = 1$ (the only real cube root of 1). The critical points are $(0, 0)$ and $(1, 1)$.
>
> *Jacobian.* $J = \begin{bmatrix} -2x & 1\\ -1 & 2y\end{bmatrix}$.
>
> *At $(1, 1)$:* $\begin{bmatrix}-2 & 1\\ -1 & 2\end{bmatrix}$, $T = 0$, $D = -4 + 1 = -3 < 0$: $\lambda^2 = 3$, $\lambda = \pm\sqrt3$. A saddle. A good case, so the nonlinear system has a saddle there.
>
> *At $(0, 0)$:* $\begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}$, $\lambda = \pm i$: a linearized centre, borderline.
>
> *Symmetry.* If $(x(t), y(t))$ is a solution then so is $(X(t), Y(t)) = (y(-t), x(-t))$. Indeed $X'(t) = -y'(-t) = -(-x(-t) + y(-t)^2) = x(-t) - y(-t)^2 = Y - X^2$, and $Y'(t) = -x'(-t) = -(y(-t) - x(-t)^2) = -X + Y^2$. This is the original system for $(X, Y)$.
>
> *Meaning.* The map $(x, y) \mapsto (y, x)$ reflects the plane in the line $y = x$, and the replacement $t \to -t$ reverses time. So the set of trajectories is carried to itself by *reflection in the line $x = y$ together with reversal of the arrows*. A spiral sink would be carried to a spiral source, and a spiral source to a spiral sink. But the picture near the origin has to be carried to itself, and a critical point cannot be both a sink and a source. So the origin is neither a spiral sink nor a spiral source. Of the three possibilities for a linearized centre, only the centre remains.
>
> So the origin is a centre. The numerical integration in the verification script supports it: a solution started at $(0.1, 0)$ is followed for 60 time units, about nine and a half turns, and its largest distance from the origin in successive turns stays the same to six decimals, between about $0.085$ and $0.106$.

### A centre decided by a monotone function

> **Worked example 19.16: a centre becomes a spiral**
>
> Consider (a) $x' = y$, $y' = -x - y^3$ and (b) $x' = y$, $y' = -x + y^3$. Both have the single critical point $(0, 0)$ (from $y = 0$ and then $x = 0$), and both have Jacobian $\begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}$ there, because the cubic term has no linear part. A linearized centre: borderline.
>
> The course reports, from computer pictures, that (a) is a spiral sink and (b) a spiral source. Here is an argument. Let $V = x^2 + y^2$, the squared distance to the origin. Along a solution
>
> $V' = 2xx' + 2yy' = 2xy + 2y(-x \mp y^3) = \mp 2y^4$,
>
> the upper sign for (a), the lower for (b).
>
> In (a), $V' = -2y^4 \le 0$: the distance to the origin never increases. It is strictly decreasing except at the instants where $y = 0$; and at a point $(x, 0)$ with $x \neq 0$ we have $y' = -x \neq 0$, so the trajectory leaves the $x$-axis immediately and $V$ goes on decreasing. A closed trajectory would return to its starting value of $V$, which is impossible. So the origin is not a centre. It is not a spiral source either, since $V$ decreases. From the three possibilities for a linearized centre, it must be a spiral sink.
>
> In (b), $V' = 2y^4 \ge 0$ and the same reasoning shows that the origin is a spiral source.
>
> The decay in (a) is slow, because the extra damping $y^3$ is tiny when $y$ is small. Numerically, starting from $(0.5, 0)$, $V$ takes the values $0.25$, $0.0900$, $0.0539$, $0.0376$ at $t = 0, 10, 20, 30$.

Figure f19-4 shows the three possible fates side by side: the pure centre $y' = -x$, the sink (a) and the source (b).

<!-- visual:f19-4 -->

All three share the same linearization, so on a small enough scale they are indistinguishable, which is exactly why the linearization cannot settle them.

> **Warning: limits of the method**
>
> Linearization is *local*: it describes the picture near a critical point only. It cannot detect closed trajectories that surround several critical points or do not surround any, because these are global features. Lecture 32 shows that a nonlinear system can have closed trajectories that are isolated and stable (limit cycles); their study is the subject of the next chapter. Linearization also assumes that $f$ and $g$ have continuous partial derivatives, and, when the Jacobian has a zero eigenvalue, the critical point may even be non-isolated.

## 19.10 Exercises

1. **(Concept)** Which of these systems are autonomous? (a) $x' = y - x^3$, $y' = x + y$; (b) $x' = x + ty$, $y' = x - y$; (c) $x' = xy$, $y' = \cos x - y$. For the one that is not, find the velocity vector at the point $(0, 1)$ at times $t = 0$ and $t = 2$ and explain why trajectories through that point can cross.
2. **(Computation)** Find all critical points of $x' = y - x^2$, $y' = x - 2y$.
3. **(Computation)** (Reduction to a system.) The damped double-well oscillator is $x'' = x - x^3 - \tfrac12 x'$. Write it as a first-order system with $y = x'$, find the critical points, compute the Jacobian, and classify every critical point (type, stability and, for spirals, direction).
4. **(Computation)** Eliminate $t$ in $x' = y^2$, $y' = x$ to obtain a first-order equation, solve it, and describe the curves. Find the critical points and decide what the linearization says. In which direction does $x$ move along every trajectory?
5. **(Computation)** For the system of Exercise 2, find the Jacobian, the linearization at each critical point, the type and stability, and the eigenvectors.
6. **(Application)** A damped pendulum has $\theta' = \omega$, $\omega' = -4\sin\theta - \omega$. (a) Classify the critical points $(0, 0)$ and $(\pi, 0)$, with eigenvalues and eigenvectors at $(\pi, 0)$, and the direction of rotation at $(0, 0)$. (b) Find the factor by which the amplitude of the spiral near $(0, 0)$ is multiplied in each turn. (c) For $\omega' = -4\sin\theta - c\omega$ with $c > 0$, for which values of $c$ is the origin a spiral sink, a nodal sink, or a borderline case?
7. **(Application)** Two species compete for food: $x' = x(6 - 2x - y)$, $y' = y(4 - x - y)$, with $x, y \ge 0$. Find all critical points, classify them, give the eigenvectors at each good critical point, and describe a possible global portrait in the first quadrant. What does the portrait say about the two species?
8. **(Concept)** For each matrix decide the type of the portrait and whether it is structurally stable: (a) $\begin{bmatrix}-2 & 1\\ 0 & -3\end{bmatrix}$; (b) $\begin{bmatrix}0 & 2\\ -2 & 0\end{bmatrix}$; (c) $\begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}$; (d) $\begin{bmatrix}2 & 1\\ -1 & 0\end{bmatrix}$; (e) $\begin{bmatrix}1 & 2\\ 2 & 4\end{bmatrix}$; (f) $\begin{bmatrix}1 & 2\\ -3 & 1\end{bmatrix}$.
9. **(Proof)** Show that every matrix $\begin{bmatrix}1 + p & 2 + q\\ 3 + r & -1 + s\end{bmatrix}$ with $|p|, |q|, |r|, |s| < 0.5$ is a saddle. Why does this show that the saddle $\begin{bmatrix}1 & 2\\ 3 & -1\end{bmatrix}$ is structurally stable?
10. **(Proof)** For $x' = y - x^2$, $y' = -x + y^2$, show that if $(x(t), y(t))$ is a solution then so is $(y(-t), x(-t))$. Explain how this rules out a spiral at the origin.
11. **(Proof)** For $x' = y$, $y' = -x - y^3$ and $x' = y$, $y' = -x + y^3$, compute $\tfrac{d}{dt}(x^2 + y^2)$ and use it to decide the type of the origin.
12. **(Computation)** (Adapted from Problem Set 10, Part I, Problem 5.) For $x' = 2x - y + x^2$, $y' = -4x + 2y + 3xy$: (a) find all critical points; (b) classify the linearization at each; (c) which critical points are structurally stable, and what can be said about the nonlinear system near each?
13. **(Computation)** For $x' = -x + 2y + xy$, $y' = -2x - y + y^2$: (a) show that the origin is the only critical point; (b) classify the origin and give the direction of rotation; (c) give the common constants $a$ and $\omega$ in the approximation $x(t) \approx Ce^{at}\cos(\omega t - \varphi)$ for solutions approaching the origin, and the per-turn factor.
14. **(Application)** (Volterra's principle.) Take $x' = -2x + xy$, $y' = 3y - xy$ ($x$ predator, $y$ prey). (a) Find the critical points. (b) Show that $h(x, y) = x^3e^{-x}y^2e^{-y}$ is constant along solutions, and find its value at the interior critical point. (c) Now remove both species at rate $k = 1$ and find the new interior critical point. What happened to each population?
15. **(Proof)** (Adapted from Problem Set 10, Part I, Problem 6.) For $x' = y$, $y' = x(1 - x)$: (a) find the critical points and classify the linearizations; (b) show that $H(x, y) = \tfrac12 y^2 - \tfrac12 x^2 + \tfrac13 x^3$ is constant along solutions; (c) use $H$ to decide the type of the critical point whose linearization is a centre, and find where the contour $H = 0$ crosses the $x$-axis.
16. **(Concept)** (Adapted from Problem Set 10, Part I, Problem 3.) Compare $x' = f$, $y' = g$ with (a) $x' = -f$, $y' = -g$ and (b) $x' = g$, $y' = -f$. Prove what happens to the critical points and to the trajectories. Illustrate with $f = -x + 2y$, $g = -2x - y$, and say what happens to the type of the origin.
17. **(Computation)** (Adapted from Problem Set 10, Part I, Problem 9.) For $x' = x^2 - 2x - xy$, $y' = y^2 - 4y + xy$, find all critical points and classify each, with eigenvectors at the saddles and the direction at the spiral.
18. **(Application)** (Adapted from the Final Exam, Problem 10.) (a) Find the equilibria of $x' = x^2 - y^2$, $y' = x^2 + y^2 - 18$. (b) Find the Jacobian and classify each equilibrium. (c) The equilibrium in the south-west quadrant is a stable spiral. For solutions that converge to it, the deviation of $x$ from the equilibrium value is approximated for large $t$ by $Ce^{at}\cos(\omega t - \varphi)$. Which of $C, a, \omega, \varphi$ are common to all such solutions, and what are their values? (d) For the one-variable equation $x' = x^3 - 4x^2 + 3x$ find the stable equilibrium and write a formula for solutions that converge to it.

### Solutions

> **Solution 19.1**
>
> (a) Autonomous: $t$ appears nowhere. (c) Autonomous. (b) Not autonomous, because of the term $ty$.
>
> For (b), at $(0, 1)$: $x' = 0 + t\cdot 1 = t$ and $y' = 0 - 1 = -1$. The velocity is $(0, -1)$ at $t = 0$ and $(2, -1)$ at $t = 2$. A solution passing through $(0, 1)$ at $t = 0$ leaves straight down, a solution passing through it at $t = 2$ leaves toward the lower right, so two trajectories pass through the same point with different tangent directions: they cross. The sketching principle depends on the right-hand side not depending on time: in the autonomous case, the time-shifted solution is again a solution, which is what makes the uniqueness argument work.

> **Solution 19.2**
>
> $y - x^2 = 0$ gives $y = x^2$. Substituting into $x - 2y = 0$: $x - 2x^2 = x(1 - 2x) = 0$, so $x = 0$ or $x = \tfrac12$, with $y = 0$ and $y = \tfrac14$. The critical points are $(0, 0)$ and $(\tfrac12, \tfrac14)$. Check the second: $\tfrac14 - \tfrac14 = 0$ and $\tfrac12 - 2\cdot\tfrac14 = 0$.

> **Solution 19.3**
>
> With $y = x'$: $x' = y$, $y' = x - x^3 - \tfrac12 y$. Critical points: $y = 0$ and $x(1 - x^2) = 0$, so $(0, 0)$, $(1, 0)$, $(-1, 0)$. (Physically, the particle sits at the top of the hill between two wells, or at the bottom of either well.)
>
> The Jacobian is $J = \begin{bmatrix}0 & 1\\ 1 - 3x^2 & -\tfrac12\end{bmatrix}$.
>
> At $(0, 0)$: $\begin{bmatrix}0 & 1\\ 1 & -\tfrac12\end{bmatrix}$, $T = -\tfrac12$, $D = -1 < 0$: a saddle. $\lambda^2 + \tfrac12\lambda - 1 = 0$ gives $\lambda = \tfrac{-0.5 \pm \sqrt{4.25}}{2} \approx 0.781$ and $-1.281$, with eigenvectors $(1, \lambda)$.
>
> At $(\pm 1, 0)$: $1 - 3 = -2$ and $A = \begin{bmatrix}0 & 1\\ -2 & -\tfrac12\end{bmatrix}$, $T = -\tfrac12$, $D = 2$, $\Delta = \tfrac14 - 8 = -7.75 < 0$. Eigenvalues $-0.25 \pm 1.392i$: a spiral sink at each. The first column is $(0, -2)$: clockwise.
>
> Both wells are asymptotically stable spirals (the particle oscillates and settles at the bottom), and the hilltop is an unstable saddle. All three are good cases, so the nonlinear system has these types.

> **Solution 19.4**
>
> Dividing, $\dfrac{dy}{dx} = \dfrac{x}{y^2}$, valid where $y \neq 0$. Separate: $y^2\,dy = x\,dx$, so $\tfrac13y^3 = \tfrac12x^2 + C$, or $2y^3 - 3x^2 = K$. For $K = 0$: $y^3 = \tfrac32x^2$, a curve with a cusp at the origin lying in $y \ge 0$; for other $K$ the curves are smooth.
>
> Critical points: $y^2 = 0$ and $x = 0$, only $(0, 0)$. The Jacobian is $\begin{bmatrix}0 & 2y\\ 1 & 0\end{bmatrix}$, at the origin $\begin{bmatrix}0 & 0\\ 1 & 0\end{bmatrix}$, with $T = 0$, $D = 0$: both eigenvalues $0$, and the matrix is not zero. A borderline case (the zero eigenvalue, repeated), so the linearization says nothing reliable.
>
> Direction: $x' = y^2 \ge 0$, so $x$ never decreases along a trajectory: every trajectory moves from left to right. While $x < 0$ we have $y' = x < 0$ and $y$ decreases; while $x > 0$, $y$ increases. The cusp $K = 0$ consists of three trajectories: the left branch, which approaches the origin as $t \to \infty$ (it never arrives in finite time, since the origin is a critical point), the origin itself, and the right branch, which leaves the origin as $t \to -\infty$.

> **Solution 19.5**
>
> $f = y - x^2$, $g = x - 2y$, so $J = \begin{bmatrix}-2x & 1\\ 1 & -2\end{bmatrix}$.
>
> At $(0, 0)$: $A = \begin{bmatrix}0 & 1\\ 1 & -2\end{bmatrix}$, $T = -2$, $D = -1 < 0$, a saddle. $\lambda^2 + 2\lambda - 1 = 0$, $\lambda = -1 \pm \sqrt2 \approx 0.414,\ -2.414$. Eigenvectors: from the first row $-\lambda a + b = 0$, so $(1, \lambda)$: $(1, 0.414)$ and $(1, -2.414)$.
>
> At $(\tfrac12, \tfrac14)$: $A = \begin{bmatrix}-1 & 1\\ 1 & -2\end{bmatrix}$, $T = -3$, $D = 2 - 1 = 1 > 0$, $\Delta = 9 - 4 = 5 > 0$: a nodal sink. $\lambda = \tfrac{-3 \pm \sqrt5}{2} \approx -0.382,\ -2.618$. Eigenvectors from $(-1 - \lambda)a + b = 0$: $(1, 1 + \lambda)$, that is $(1, 0.618)$ for the slow $\lambda = -0.382$ and $(1, -1.618)$ for the fast $\lambda = -2.618$. Trajectories near the sink are tangent to the slow line of slope $0.618$.

> **Solution 19.6**
>
> $J = \begin{bmatrix}0 & 1\\ -4\cos\theta & -1\end{bmatrix}$.
>
> (a) At $(0, 0)$: $A = \begin{bmatrix}0 & 1\\ -4 & -1\end{bmatrix}$, $T = -1$, $D = 4$, $\Delta = 1 - 16 = -15 < 0$: $\lambda = \tfrac{-1 \pm i\sqrt{15}}{2}$, a spiral sink; first column $(0, -4)$, clockwise. At $(\pi, 0)$: $A = \begin{bmatrix}0 & 1\\ 4 & -1\end{bmatrix}$, $D = -4 < 0$, a saddle with $\lambda^2 + \lambda - 4 = 0$, $\lambda = \tfrac{-1 \pm \sqrt{17}}{2} \approx 1.562,\ -2.562$. An eigenvector is $(1, \lambda)$ because the first row gives $\lambda a = b$; check: $A(1, \lambda) = (\lambda, 4 - \lambda)$ and $\lambda^2 = 4 - \lambda$.
>
> (b) $a = -\tfrac12$, $b = \tfrac{\sqrt{15}}{2}$. The factor per turn is $e^{2\pi a/b} = e^{-2\pi/\sqrt{15}} \approx e^{-1.622} \approx 0.197$.
>
> (c) At the origin the characteristic equation is $\lambda^2 + c\lambda + 4 = 0$, $\Delta = c^2 - 16$. Spiral sink for $0 < c < 4$ ($\Delta < 0$, $T = -c < 0$, $D = 4 > 0$); nodal sink for $c > 4$; for $c = 4$, $\Delta = 0$: a repeated eigenvalue $-2$, with $A + 2I = \begin{bmatrix}2 & 1\\ -4 & -2\end{bmatrix} \neq 0$, so a defective node. This is a borderline case, and the linearization alone does not decide the nonlinear type there.

> **Solution 19.7**
>
> Critical points: $x(6 - 2x - y) = 0$ and $y(4 - x - y) = 0$. For $x = 0$: $y = 0$ or $y = 4$. For $y = 0$: $x = 0$ or $x = 3$. For both factors non-zero: $2x + y = 6$ and $x + y = 4$, so $x = 2$, $y = 2$. The critical points are $(0, 0)$, $(0, 4)$, $(3, 0)$, $(2, 2)$.
>
> $J = \begin{bmatrix}6 - 4x - y & -x\\ -y & 4 - x - 2y\end{bmatrix}$.
>
> $(0, 0)$: $\operatorname{diag}(6, 4)$, a nodal source; near the origin the trajectories leave tangent to the slow direction (the eigenvalue $4$), the $y$-axis.
>
> $(3, 0)$: $\begin{bmatrix}-6 & -3\\ 0 & 1\end{bmatrix}$, $\lambda = -6, 1$, a saddle. Eigenvector for $-6$: $(1, 0)$. For $1$: $(A - I)\mathbf{v} = 0$ gives $-7a - 3b = 0$, $\mathbf{v} = (3, -7)$; check $A(3, -7) = (-18 + 21, -7) = (3, -7)$. Trajectories leave along $(-3, 7)$ into the quadrant.
>
> $(0, 4)$: $\begin{bmatrix}2 & 0\\ -4 & -4\end{bmatrix}$, $\lambda = 2, -4$, a saddle. For $\lambda = -4$: $(0, 1)$. For $\lambda = 2$: $-4a - 6b = 0$, $\mathbf{v} = (3, -2)$; check $A(3, -2) = (6, -12 + 8) = (6, -4) = 2(3, -2)$. Trajectories leave along $(3, -2)$ into the quadrant.
>
> $(2, 2)$: $\begin{bmatrix}-4 & -2\\ -2 & -2\end{bmatrix}$, $T = -6$, $D = 8 - 4 = 4$, $\Delta = 36 - 16 = 20 > 0$: a nodal sink with $\lambda = -3 \pm \sqrt5 \approx -0.764,\ -5.236$. Slow eigenvector $(1, -1.618)$ (check: $A(1, -1.618) = (-4 + 3.236,\ -2 + 3.236) = (-0.764, 1.236) = -0.764(1, -1.618)$), fast eigenvector $(1, 0.618)$.
>
> Global picture: the two saddles on the axes have outgoing trajectories pointing into the quadrant, and the only sink is the coexistence point $(2, 2)$; the axes are invariant, with $x$-axis flow $0 \to 3$ and $y$-axis flow $0 \to 4$. So trajectories from near either axis, and from near the origin, curve toward $(2, 2)$. The two species, starting with both present, coexist at $(2, 2)$; the single-species states $(3, 0)$ and $(0, 4)$ are unstable, because a small number of the missing species can invade. The statement that *every* trajectory in the open quadrant tends to $(2, 2)$ is a conjecture from the picture.

> **Solution 19.8**
>
> (a) $T = -5$, $D = 6$, $\Delta = 25 - 24 = 1 > 0$: nodal sink. Structurally stable.
>
> (b) $T = 0$, $D = 4 > 0$: centre. Not structurally stable.
>
> (c) $T = 2$, $D = 1$, $\Delta = 0$, and $A = I$: star source. Not structurally stable.
>
> (d) $T = 2$, $D = 0 + 1 = 1$, $\Delta = 0$: repeated eigenvalue $1$. $A - I = \begin{bmatrix}1 & 1\\ -1 & -1\end{bmatrix} \neq 0$: a defective node, unstable. Not structurally stable.
>
> (e) $T = 5$, $D = 4 - 4 = 0$: eigenvalues $0$ and $5$, a line of critical points. Not structurally stable.
>
> (f) $T = 2$, $D = 1 + 6 = 7$, $\Delta = 4 - 28 = -24 < 0$: spiral source. Structurally stable.

> **Solution 19.9**
>
> Let $a = 1 + p \in (0.5, 1.5)$, $d = -1 + s \in (-1.5, -0.5)$, $b = 2 + q \in (1.5, 2.5)$, $c = 3 + r \in (2.5, 3.5)$. Then $ad = -a|d|$ with $a > 0.5$ and $|d| > 0.5$, so $ad < -0.25$. And $bc > (1.5)(2.5) = 3.75$. Hence $D = ad - bc < -0.25 - 3.75 = -4 < 0$.
>
> $D < 0$ means a saddle (real eigenvalues of opposite signs). The unperturbed matrix has $D = -1 - 6 = -7$, the centre of the box. A small enough perturbation therefore keeps the type and the stability, which is the definition of structural stability (the argument is the one of Theorem 19.1: the eigenvalues move a little, and a negative product cannot become positive).

> **Solution 19.10**
>
> Let $X(t) = y(-t)$ and $Y(t) = x(-t)$. By the chain rule $X'(t) = -y'(-t)$, and since $(x, y)$ solves the system at time $-t$, $y'(-t) = -x(-t) + y(-t)^2$. So $X' = x(-t) - y(-t)^2 = Y - X^2$. Likewise $Y'(t) = -x'(-t) = -(y(-t) - x(-t)^2) = -X + Y^2$. So $(X, Y)$ solves the same system.
>
> The map takes the trajectory of $(x, y)$ to its mirror image in the line $y = x$ with the arrow reversed. If the origin were a spiral sink, every trajectory near it would approach the origin as $t \to +\infty$ and none as $t \to -\infty$. The mirror image of such a trajectory is a trajectory near the origin that approaches it as $t \to -\infty$, a contradiction. The same argument excludes a spiral source. So the origin, whose linearization is a centre, can only be a centre.

> **Solution 19.11**
>
> $V = x^2 + y^2$, $V' = 2xy + 2y(-x \mp y^3) = \mp 2y^4$.
>
> (a) The sign is negative: $V' = -2y^4 \le 0$. $V$ decreases whenever $y \neq 0$. On the $x$-axis away from the origin $y' = -x \neq 0$, so the trajectory leaves it at once. So $V$ is strictly decreasing along each non-constant solution. No closed trajectory is possible (it would return to the same $V$), and the distance does not grow, so the origin is not a source. Among centre, spiral source, spiral sink it must be a spiral sink.
>
> (b) $V' = +2y^4 \ge 0$, strictly increasing along each non-constant solution: no closed trajectories and no sink, so it is a spiral source.

> **Solution 19.12**
>
> (a) From $x' = 0$: $y = 2x + x^2$. Substituting into $y' = 0$: $-4x + 2(2x + x^2) + 3x(2x + x^2) = 2x^2 + 6x^2 + 3x^3 = x^2(8 + 3x) = 0$, so $x = 0$ or $x = -\tfrac83$. The critical points are $(0, 0)$ and $(-\tfrac83, \tfrac{16}{9})$ (from $y = -\tfrac{16}{3} + \tfrac{64}{9} = \tfrac{16}{9}$).
>
> (b) $J = \begin{bmatrix}2 + 2x & -1\\ -4 + 3y & 2 + 3x\end{bmatrix}$. At the origin: $\begin{bmatrix}2 & -1\\ -4 & 2\end{bmatrix}$, $T = 4$, $D = 0$, eigenvalues $0$ and $4$. The eigenvector for $0$ is $(1, 2)$ ($A(1, 2) = (0, 0)$) and for $4$ is $(1, -2)$ ($A(1, -2) = (4, -8)$). So the linearization has a line of critical points $y = 2x$, all unstable. At $(-\tfrac83, \tfrac{16}{9})$: $A = \begin{bmatrix}-\tfrac{10}{3} & -1\\ \tfrac43 & -6\end{bmatrix}$, $T = -\tfrac{28}{3}$, $D = 20 + \tfrac43 = \tfrac{64}{3}$, $\Delta = \tfrac{784}{9} - \tfrac{256}{3} = \tfrac{16}{9} > 0$, eigenvalues $\tfrac{-28/3 \pm 4/3}{2} = -4$ and $-\tfrac{16}{3}$: a nodal sink.
>
> (c) The point $(-\tfrac83, \tfrac{16}{9})$ is structurally stable (a good case), so the nonlinear system has a nodal sink there. The origin is a borderline case. Since it is an isolated critical point of the nonlinear system, it cannot be a critical line; by the course's list it could look like an unstable node, a saddle, or a combination of the two, and the matter has to be decided numerically or by other methods.

> **Solution 19.13**
>
> (a) From $y' = 0$: $x = (y^2 - y)/2$. Substituting into $x' = 0$: $x(y - 1) + 2y = \tfrac12 y(y - 1)^2 + 2y = \tfrac12 y\big((y - 1)^2 + 4\big) = 0$. The bracket is at least $4$, so $y = 0$, then $x = 0$.
>
> (b) $J = \begin{bmatrix}-1 + y & 2 + x\\ -2 & -1 + 2y\end{bmatrix}$, at the origin $\begin{bmatrix}-1 & 2\\ -2 & -1\end{bmatrix}$, $T = -2$, $D = 1 + 4 = 5$, $\Delta = 4 - 20 = -16$, $\lambda = -1 \pm 2i$: a spiral sink. The first column is $(-1, -2)$ with negative second entry: clockwise.
>
> (c) $a = -1$ and $\omega = 2$ are common to all solutions; $C$ and $\varphi$ depend on the solution. The amplitude is multiplied per turn by $e^{2\pi a/\omega} = e^{-\pi} \approx 0.0432$. (The equilibrium is the origin, so $x$ itself is the deviation.)

> **Solution 19.14**
>
> (a) $x(y - 2) = 0$ and $y(3 - x) = 0$. If $x = 0$ then $y = 0$. If $x \neq 0$ then $y = 2$, then $x = 3$. The critical points are $(0, 0)$ and $(3, 2)$.
>
> (b) $\dfrac{d}{dt}\ln h = x'\Big(\dfrac3x - 1\Big) + y'\Big(\dfrac2y - 1\Big) = (y - 2)(3 - x) + (3 - x)(2 - y) = 0$. (Where did $h$ come from? $dy/dx = y(3 - x)/(x(y - 2))$ separates as $\dfrac{y - 2}{y}dy = \dfrac{3 - x}{x}dx$, integrating to $y - 2\ln y = 3\ln x - x + C$.) At $(3, 2)$: $h = 27e^{-3}\cdot 4e^{-2} = 108e^{-5} \approx 0.7277$, which is the maximum, since $x^3e^{-x}$ peaks at $x = 3$ and $y^2e^{-y}$ at $y = 2$.
>
> (c) With fishing: $x' = -3x + xy = x(y - 3)$ and $y' = 2y - xy = y(2 - x)$. Interior critical point $(2, 3)$. The predator went from $3$ to $2$ (down) and the prey from $2$ to $3$ (up), matching $\big(\tfrac{c - k}{d}, \tfrac{a + k}{b}\big) = (2, 3)$ for $a = 2$, $b = 1$, $c = 3$, $d = 1$, $k = 1$.

> **Solution 19.15**
>
> (a) $f = y$, $g = x - x^2$: $y = 0$ and $x(1 - x) = 0$, critical points $(0, 0)$ and $(1, 0)$. $J = \begin{bmatrix}0 & 1\\ 1 - 2x & 0\end{bmatrix}$. At $(0, 0)$: $\begin{bmatrix}0 & 1\\ 1 & 0\end{bmatrix}$, $\lambda = \pm1$, saddle, eigenvectors $(1, 1)$ and $(1, -1)$. At $(1, 0)$: $\begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}$, $\lambda = \pm i$, a linearized centre (borderline).
>
> (b) $\dfrac{dH}{dt} = H_xx' + H_yy' = (-x + x^2)y + y\cdot x(1 - x) = -xy(1 - x) + xy(1 - x) = 0$.
>
> (c) $H(1, 0) = -\tfrac12 + \tfrac13 = -\tfrac16$. The second derivatives are $H_{xx} = -1 + 2x = 1$ at $x = 1$, $H_{yy} = 1$, $H_{xy} = 0$: a strict local minimum. So near $(1, 0)$ the level curves of $H$ are closed curves around the point, and trajectories lie on them: it is a genuine centre (this uses a calculus fact about level curves near a minimum, beyond what the course asks, which is only to list the possibilities). The contour $H = 0$ passes through the saddle: $y^2 = x^2 - \tfrac23x^3 = x^2\big(1 - \tfrac23x\big)$, which gives $y = 0$ at $x = 0$ and at $x = \tfrac32$. For $0 \le x \le \tfrac32$ this contour is a loop from the origin to $(\tfrac32, 0)$ and back, enclosing the centre; for example at $x = 1$ it has $y^2 = \tfrac13$. (For $x < 0$ the contour $H = 0$ also has two branches running off through the origin, which are the other trajectories through the saddle.)

> **Solution 19.16**
>
> (a) Zeros of $f, g$ for the original: $f = 0$, $g = 0$. For $-f$, $-g$ the equations $-f = 0$, $-g = 0$ are equivalent, so the critical points are the same. At every point the velocity vector is $-(f, g)$: the same direction line, opposite sense and the same length. So the trajectories are the same curves traversed in the opposite direction (time runs backwards). The Jacobian becomes $-J$, so the trace changes sign and the determinant is unchanged ($\det(-J) = \det J$ for a 2 by 2 matrix). A sink becomes a source and vice versa; saddles stay saddles.
>
> (b) The critical points are those with $g = 0$ and $-f = 0$: the same. The velocity $(g, -f)$ has dot product with $(f, g)$ equal to $gf - fg = 0$: perpendicular, with the same length. So the trajectories of (b) are the orthogonal trajectories of the original system.
>
> Example. $f = -x + 2y$, $g = -2x - y$: the original matrix $\begin{bmatrix}-1 & 2\\ -2 & -1\end{bmatrix}$ has $T = -2$, $D = 5$, $\lambda = -1 \pm 2i$, a spiral sink, clockwise (first column $(-1, -2)$). (a) The matrix is $\begin{bmatrix}1 & -2\\ 2 & 1\end{bmatrix}$, $\lambda = 1 \pm 2i$: a spiral source, counterclockwise at the same curves. (b) The system $x' = -2x - y$, $y' = x - 2y$ has matrix $\begin{bmatrix}-2 & -1\\ 1 & -2\end{bmatrix}$, $T = -4$, $D = 4 + 1 = 5$, $\Delta = 16 - 20 = -4$, $\lambda = -2 \pm i$: a spiral sink again, counterclockwise (first column $(-2, 1)$).

> **Solution 19.17**
>
> $f = x^2 - 2x - xy = x(x - 2 - y)$ and $g = y(y - 4 + x)$. Cases: $x = 0$: $y = 0$ or $y = 4$. $y = 0$: $x = 0$ or $x = 2$. Both brackets zero: $y = x - 2$ and $y = 4 - x$, so $x = 3$, $y = 1$. Critical points: $(0, 0)$, $(0, 4)$, $(2, 0)$, $(3, 1)$.
>
> $J = \begin{bmatrix}2x - 2 - y & -x\\ y & 2y - 4 + x\end{bmatrix}$.
>
> $(0, 0)$: $\operatorname{diag}(-2, -4)$: nodal sink.
>
> $(0, 4)$: $\begin{bmatrix}-6 & 0\\ 4 & 4\end{bmatrix}$, $\lambda = -6, 4$, saddle. For $\lambda = 4$: $-10a = 0$, $\mathbf{v} = (0, 1)$. For $\lambda = -6$: $4a + 10b = 0$, $\mathbf{v} = (5, -2)$; check $A(5, -2) = (-30, 20 - 8) = (-30, 12) = -6(5, -2)$.
>
> $(2, 0)$: $\begin{bmatrix}2 & -2\\ 0 & -2\end{bmatrix}$, $\lambda = 2, -2$, saddle. For $\lambda = 2$: $(1, 0)$. For $\lambda = -2$: $4a - 2b = 0$, $\mathbf{v} = (1, 2)$; check $A(1, 2) = (2 - 4, -4) = (-2, -4) = -2(1, 2)$.
>
> $(3, 1)$: $\begin{bmatrix}3 & -3\\ 1 & 1\end{bmatrix}$, $T = 4$, $D = 3 + 3 = 6$, $\Delta = 16 - 24 = -8 < 0$: spiral source, $\lambda = 2 \pm i\sqrt2$. First column $(3, 1)$ with positive second entry: counterclockwise.
>
> All four are good cases, so the nonlinear system has these types. The system has one sink (the origin) and one source (the spiral at $(3, 1)$); between them the two saddles organise the flow.

> **Solution 19.18**
>
> (a) $x^2 = y^2$ and $x^2 + y^2 = 18$ give $2x^2 = 18$, $x = \pm3$, and then $y = \pm3$: the four equilibria $(3, 3)$, $(3, -3)$, $(-3, 3)$, $(-3, -3)$.
>
> (b) $J = \begin{bmatrix}2x & -2y\\ 2x & 2y\end{bmatrix}$. At $(-3, -3)$: $\begin{bmatrix}-6 & 6\\ -6 & -6\end{bmatrix}$, $T = -12$, $D = 36 + 36 = 72$, $\lambda = -6 \pm 6i$: spiral sink (the south-west one). At $(3, 3)$: $\begin{bmatrix}6 & -6\\ 6 & 6\end{bmatrix}$, $T = 12$, $D = 72$, $\lambda = 6 \pm 6i$: spiral source. At $(3, -3)$: $\begin{bmatrix}6 & 6\\ 6 & -6\end{bmatrix}$, $D = -36 - 36 = -72 < 0$: saddle. At $(-3, 3)$: $\begin{bmatrix}-6 & -6\\ -6 & 6\end{bmatrix}$, $D = -72 < 0$: saddle.
>
> (c) The constants $a = -6$ and $\omega = 6$ are common; $C$ and $\varphi$ depend on the particular solution. The deviation is $x(t) - (-3) \approx Ce^{-6t}\cos(6t - \varphi)$.
>
> (d) $F(x) = x^3 - 4x^2 + 3x = x(x - 1)(x - 3)$ has equilibria $0, 1, 3$, with $F'(x) = 3x^2 - 8x + 3$: $F'(0) = 3 > 0$, $F'(1) = -2 < 0$, $F'(3) = 6 > 0$. The stable equilibrium is $x = 1$, and solutions that converge to it satisfy $x(t) \approx 1 + Ce^{-2t}$ for large $t$.

## 19.11 Summary

A nonlinear autonomous system $x' = f(x, y)$, $y' = g(x, y)$ has no general formula for its solutions, but near each critical point it can be understood through its linearization. The method has six steps, and it works exactly when the linearization is in an open region of the trace-determinant diagram.

- **Critical points** are the solutions of $f = 0$, $g = 0$: constant solutions, places where the velocity field vanishes.
- **Eliminating time** gives $dy/dx = g/f$. It keeps the shape of the trajectories and loses their speed and direction. It can settle cases that linearization cannot (Volterra's system).
- **Linearization** at $(x_0, y_0)$ is $\mathbf{u}' = J(x_0, y_0)\mathbf{u}$, where $J = \begin{bmatrix}f_x & f_y\\ g_x & g_y\end{bmatrix}$ is the Jacobian and $\mathbf{u} = (x - x_0, y - y_0)$.
- **Classification** uses $T$, $D$ and $\Delta = T^2 - 4D$ of $J(x_0, y_0)$. For a saddle, node or spiral, the nonlinear system has the same type and stability near the critical point. For a spiral sink, deviations decay like $Ce^{at}\cos(bt - \varphi)$ with $a = T/2$ and $b = \tfrac12\sqrt{-\Delta}$.
- **Sketching**: mark critical points, draw local pictures with eigenvectors and directions of rotation, and fill in compatible trajectories. A mistake shows up as an impossible picture.
- **Structural stability**: a type is structurally stable if small changes of the coefficients do not change it. Saddles, proper nodes and spirals are (the roots of the characteristic equation depend continuously on the coefficients); centres, star and defective nodes and zero-eigenvalue cases are not.
- **Borderline cases** give only a list of possibilities for the nonlinear system. To decide, use a computer plot, eliminate time, find a symmetry, or find a function that is constant or monotone along solutions.

The method is local. It says nothing about global features such as closed trajectories that surround several critical points; those are the subject of the next chapter.

## Sources

Primary source: MIT OpenCourseWare, 18.03SC Differential Equations, Fall 2011, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/ (instructors Arthur Mattuck, Haynes Miller and the 18.03SC team).

- Lecture 31 (nonlinear autonomous systems, the pendulum, critical points, linearization by the Jacobian), Lecture 32 (the velocity field and closed trajectories, recalled in the warning in Section 19.9), Lecture 33 (conversion to a first-order equation, Volterra's predator-prey system, the borderline centre, Volterra's principle). The transcripts in the course corpus are labelled as the 2006 series.
- Session 36 (Nonlinear Systems): Introduction; the notes The Phase Plane and First Order Autonomous ODE Systems and First Order ODE's.
- Session 37 (Linearization near Critical Points): Introduction; the notes Sketching Non-linear Systems, Structural Stability, The Borderline Geometric Types, Structural Stability for Non-linear Systems.
- Problem-solving video, Linearization (a predator-prey system with logistic terms); used as a template for Worked example 19.7 and Exercise 7, whose numbers are our own.
- Problem Set 10, Part I (Sessions 36 and 37) and Part II (Session 37), with solutions: Exercises 12, 15, 16 and 17 are adapted from Problems 5, 6, 3 and 9 of Part I; Worked example 19.1 uses changed numbers from Problem 1.
- Final Exam, Problem 10(a to c) and the one-variable part (d) of Problem 10: Exercise 18 is adapted with changed numbers.
- Beyond the course (author-created): the nullcline remark in Section 19.6, the symmetry and monotone-function arguments written out in Worked examples 19.15 and 19.16 and Exercises 10, 11 and 15 (the course states the facts and shows computer plots), Worked example 19.10, Exercise 9, and the competing-species Exercise 7.

Related earlier chapters of this book: Chapter 6 (autonomous equations and the phase line), Chapter 16 (first-order linear systems and eigenvalues), Chapter 17 (phase plane and the trace-determinant diagram).
