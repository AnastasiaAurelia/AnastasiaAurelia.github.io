## 12.1 A force that changes from place to place

A sailor pushing a dinghy across a harbour with an oar does a certain amount of work. A tug pulling a barge against a current does another. In both cases the *force* is not the same everywhere on the route: the current is stronger near the channel, the wind funnels between warehouses, and the barge does not travel in a straight line. School physics gives one formula, work equals force times distance, and it needs the force to be constant and the path to be straight. Neither is true here.

Two questions follow. First, how do we even *describe* a force that depends on position? The answer is a **vector field**: a rule that attaches a vector to every point of the plane. Second, how do we add up the work done by such a force along a curved route? The answer is the **line integral** of the field along the curve. This chapter builds both ideas, and then shows the three practical ways to compute a line integral that the course (MIT 18.02, Lectures 19 and 20, and the 18.02SC sessions on vector fields, work, and the geometric approach) develops.

The plan is the course's own:

- Section 12.2 defines vector fields and how to draw them; 12.3 lists the standard fields you must be able to recognise by name.
- Section 12.4 builds work and the line integral from small straight pieces.
- Section 12.5 computes line integrals by parametrizing the curve.
- Section 12.6 proves that the value does not depend on the parametrization and that reversing direction flips the sign.
- Section 12.7 computes line integrals with geometry alone, using the tangential component of the field.
- Section 12.8 shows that, in general, the answer depends on the path between two points. Chapter 13 asks when it does not.

The only prerequisites are the dot product (Chapter 1), parametric curves, velocity and arc length (Chapter 4), and the gradient (Chapter 8).

## 12.2 Vector fields in the plane

### Definition and notation

> **Definition: vector field in the plane**
>
> A vector field on a region $D$ of the plane assigns to each point $(x, y)$ of $D$ a vector $\mathbf{F}(x, y)$. In components,
>
> $\displaystyle \mathbf{F}(x, y) = M(x, y)\,\mathbf{i} + N(x, y)\,\mathbf{j} = \langle M(x, y),\, N(x, y)\rangle ,$
>
> where $M$ and $N$ are ordinary functions of two variables.

Every symbol: $\mathbf{i} = \langle 1, 0\rangle$ and $\mathbf{j} = \langle 0, 1\rangle$ are the unit vectors along the axes; $M$ is the horizontal component of the field and $N$ the vertical component; the region $D$ is the **domain** of the field. A vector field is therefore *two* functions of two variables bundled together, with the understanding that they describe one arrow at each point. Contrast this with a function $f(x, y)$ that gives one *number* at each point (a scalar field, such as temperature).

We draw a vector field by putting a small arrow with its *tail* at the point $(x, y)$. The arrow has the direction of $\mathbf{F}(x, y)$ and a length proportional to $|\mathbf{F}(x, y)|$. The arrows are drawn at a convenient scale, so that neighbours do not overlap: only the *relative* lengths matter, and an arrow may well be drawn longer than the distance between its tail and the next point.

The notes by Mattuck that accompany the course add a regularity condition. A field is **continuously differentiable** on $D$ if the four partial derivatives $M_x, M_y, N_x, N_y$ exist and are continuous there. All the fields that appear in this chapter satisfy this except at isolated points. The exceptions matter, though: several of the most important fields are undefined at the origin, and a hole in the domain changes what can be true of the field (Chapter 13 explains exactly how).

> **Worked example 12.1: evaluating a field at points**
>
> Let $\mathbf{F}(x, y) = \langle -y,\ x\rangle$, so $M = -y$ and $N = x$. At $(1, 0)$ the field is $\langle 0, 1\rangle$, pointing straight up. At $(0, 2)$ it is $\langle -2, 0\rangle$, pointing left and twice as long. At $(-1, 0)$ it is $\langle 0, -1\rangle$, pointing down. At $(2, 2)$ it is $\langle -2, 2\rangle$.
>
> Reading these four arrows in order, as you go counterclockwise around the origin the arrow turns counterclockwise too, always at right angles to the line from the origin. The field is a *swirl*. Its length is $|\mathbf{F}| = \sqrt{y^2 + x^2} = r$, the distance from the origin, so arrows get longer far from the centre. At the origin $\mathbf{F} = \langle 0, 0\rangle$.

### Where vector fields come from

Mattuck's notes list the three standard sources, and it helps to keep all three in mind because they give the fields their meaning.

**Gradient fields.** If $w = f(x, y)$ is differentiable, then $\nabla w = \langle w_x, w_y\rangle$ is a vector field, because both partial derivatives are functions of $x$ and $y$ (Chapter 8). It points in the direction of steepest increase of $w$ and is perpendicular to the level curves. For $w = \sqrt{x^2 + y^2} = r$,

$$
\nabla w = \left\langle \frac{x}{r},\ \frac{y}{r}\right\rangle ,
$$

a field of *unit* vectors pointing radially outward, defined everywhere except the origin. That is exactly what you would expect: distance from the origin increases fastest straight away from it, at rate 1, and the level curves are circles perpendicular to the arrows.

**Force fields.** At each point, put the force that would act on a unit test object (a unit positive charge, or a unit mass) placed there. This is how electrostatic, gravitational and magnetic forces are described. Calling the field a force field is what turns the line integral of Section 12.4 into *work*.

**Velocity and flow fields.** For a steady fluid motion, $\mathbf{v}(x, y)$ records the velocity of the fluid at the point $(x, y)$. If $\delta(x, y)$ is the density, the *flow field* is $\mathbf{F} = \delta\,\mathbf{v}$: its direction is the direction of flow and its length is the rate at which mass crosses a unit-length line placed across the flow. For constant density the two fields differ only by a constant factor.

### Field lines

A **field line** (or flow line) of $\mathbf{F} = \langle M, N\rangle$ is a curve $\mathbf{r}(t) = \langle x(t), y(t)\rangle$ whose velocity is the field at every point of it:

$$
x'(t) = M(x(t), y(t)), \qquad y'(t) = N(x(t), y(t)).
$$

If the field is a fluid velocity, the field lines are the paths along which a speck of dust would travel. For the swirl $\langle -y, x\rangle$ the equations are $x' = -y$, $y' = x$. Check that $x = a\cos t$, $y = a\sin t$ solves them: $x' = -a\sin t = -y$ and $y' = a\cos t = x$. So the field lines are the circles about the origin, traversed counterclockwise at angular speed 1. For the radial field $\langle x, y\rangle$ the field lines are straight rays leaving the origin, since $x = x_0 e^{t}$, $y = y_0 e^{t}$ gives $x' = x$ and $y' = y$.

> **Warning: field lines are not the curves you integrate along.** A field line follows the field. The line integral of Section 12.4 is taken along a curve $C$ that *you choose*, which may follow the field, cross it, or run against it. The geometry of how $C$ sits relative to the arrows is what the line integral measures.

## 12.3 Standard fields to know by name

The course problem set on vector fields asks you to sketch a short list of fields and says to pay attention to their names, "because we will be encountering these fields frequently". Here they are, with the reasoning that produces each formula.

| Name | Formula | Picture | Length |
|---|---|---|---|
| Constant gravity | $\langle 0, -g\rangle$ | all arrows point down | $g$ everywhere |
| Constant field | $\langle a, b\rangle$ | all arrows identical | $\sqrt{a^2 + b^2}$ |
| Radial (outward) | $\langle x, y\rangle$ | rays pointing out from the origin | $r$ |
| Radial (inward) | $\langle -x, -y\rangle$ | every arrow ends at the origin | $r$ |
| Shrinking radial | $\langle x, y\rangle / r^2$ | outward, fading with distance | $1/r$ |
| Inverse square | $c\,\langle x, y\rangle / r^3$ | outward, fading faster | $c/r^2$ |
| Unit tangential | $\langle -y, x\rangle / r$ | counterclockwise swirl | $1$ |
| Rotation | $\omega\,\langle -y, x\rangle$ | counterclockwise swirl, faster outside | $\omega r$ |
| Gradient of $xy/3$ | $\langle y/3,\ x/3\rangle$ | saddle-shaped pattern | $r/3$ |

Here $r = \sqrt{x^2 + y^2}$ and $c, \omega, g, a, b$ are constants. The fields with $r$ in a denominator are undefined at the origin.

### Building a radial field of prescribed strength

How do you write down a field that points directly away from the origin and has magnitude $c/r^2$? (This is the electrostatic field of a point charge, as in Mattuck's Example 2.) Start with a vector that already has the right direction: $\langle x, y\rangle$ points radially outward from the origin and has length $r$. To change its length from $r$ to $c/r^2$, multiply it by the number $(c/r^2)/r = c/r^3$:

$$
\mathbf{F} = \frac{c}{r^3}\,\langle x, y\rangle = c\,\frac{\langle x, y\rangle}{(x^2 + y^2)^{3/2}} .
$$

Check with numbers: take $c = 125$ and the point $(3, 4)$, so $r = 5$ and $r^3 = 125$. Then $\mathbf{F}(3, 4) = \tfrac{125}{125}\langle 3, 4\rangle = \langle 3, 4\rangle$, whose length is $5$, and $c/r^2 = 125/25 = 5$. ✓.

The same recipe, "direction times desired length", constructs any field with prescribed direction and magnitude. The shrinking radial field $\langle x, y\rangle/r^2$ has $|\mathbf{F}| = r/r^2 = 1/r$. Mattuck interprets it as the flow field of a source of strength $2\pi$ at the origin: on a circle of radius $a$ the outward transport rate is $1/a$ everywhere, and multiplying by the circumference $2\pi a$ gives $2\pi$ no matter what $a$ is. If the fluid is incompressible, the speed must therefore fall off like $1/r$ with distance.

### Building a rotation field

To make a fluid rotate counterclockwise with constant angular velocity $\omega$ (radians per second), find first the *direction* and then the *speed* at each point. A vector perpendicular to $\langle x, y\rangle$ is $\langle -y, x\rangle$: its dot product with $\langle x, y\rangle$ is $-xy + yx = 0$, and it points counterclockwise (at $(1, 0)$ it is $\langle 0, 1\rangle$, up). Its length is $r$. A point at distance $r$ turning at $\omega$ radians per second moves at speed $\omega r$, so the velocity field is

$$
\mathbf{v}(x, y) = \omega\,\langle -y, x\rangle = \langle -\omega y,\ \omega x\rangle .
$$

Check: at $(1, 0)$ with $\omega = 2$, $\mathbf{v} = \langle 0, 2\rangle$, speed $2 = \omega r$. ✓. The *unit tangential field* $\langle -y, x\rangle / r$ is the same direction field rescaled to length 1.

### Reading a sketch

The figure below shows four of these fields on the square $-2 \le x, y \le 2$. For each panel ask three questions: Where are the arrows long and where short? Do they point toward, away from or around the origin? Is there a point where the field vanishes or is undefined?

<!-- visual:f12-1 -->

Notice that the swirl and the radial field use the *same* two ingredients $x$ and $y$, only arranged differently: radial is $\langle x, y\rangle$, swirl is $\langle -y, x\rangle$. The swirl is the radial field turned through $90^\circ$ counterclockwise at every point. That one observation will explain almost every geometric calculation in Section 12.7.

## 12.4 Work, and the line integral of a field along a curve

### The problem: adding up work along a curved route

**Constant force, straight displacement.** Suppose a constant force $\mathbf{F}$ acts on an object while it moves through the displacement $\Delta\mathbf{r}$ (a vector from the starting point to the ending point). Only the part of the force along the direction of motion does any work; a force at right angles to the motion does none. If $\theta$ is the angle between $\mathbf{F}$ and $\Delta\mathbf{r}$, the component of $\mathbf{F}$ along the motion is $|\mathbf{F}|\cos\theta$ and

$$
W = |\mathbf{F}|\cos\theta\,|\Delta\mathbf{r}| = \mathbf{F}\cdot\Delta\mathbf{r} .
$$

The right-hand side is the dot product from Chapter 1, and it is the reason the dot product appears throughout this chapter.

> **Worked example 12.2: a constant force**
>
> A constant force $\mathbf{F} = \langle 3, -1\rangle$ newtons moves an object from $(1, 2)$ to $(5, 5)$, coordinates in metres. The displacement is $\Delta\mathbf{r} = \langle 5 - 1,\ 5 - 2\rangle = \langle 4, 3\rangle$, so
>
> $\displaystyle W = \langle 3, -1\rangle\cdot\langle 4, 3\rangle = 12 - 3 = 9 \text{ joules}.$
>
> Cross-check with the geometric formula: $|\mathbf{F}| = \sqrt{10}$, $|\Delta\mathbf{r}| = 5$, and $\cos\theta = 9/(5\sqrt{10}) \approx 0.569$, so $\theta \approx 55.3^\circ$, and $|\mathbf{F}|\cos\theta\,|\Delta\mathbf{r}| = \sqrt{10}\cdot 0.569\cdot 5 \approx 9.0$. ✓. Notice that if the object travelled along some wiggly route from $(1, 2)$ to $(5, 5)$, the work would still be $9$ J: with a *constant* force only the net displacement matters. That is exactly what stops being true for a variable field.

**Variable force, curved route.** Now let the force be a field $\mathbf{F}(x, y)$ and let the object follow a curve $C$ from a point $A$ to a point $B$. Cut $C$ into $n$ small pieces by marking points $P_0 = A, P_1, \ldots, P_n = B$ along it, in order. The $i$th piece is nearly straight and nearly has a constant force on it. Its displacement is the vector $\Delta\mathbf{r}_i = \overrightarrow{P_{i-1}P_i}$, and the force is approximately $\mathbf{F}(P_{i-1})$ on that piece. So the work on the piece is approximately $\mathbf{F}(P_{i-1})\cdot\Delta\mathbf{r}_i$, and the total work is approximately the sum of these. Making the pieces shorter and shorter, the sum approaches a limit.

> **Definition: line integral of a field along a curve**
>
> $\displaystyle \int_C \mathbf{F}\cdot d\mathbf{r} = \lim_{n\to\infty}\ \sum_{i=1}^{n}\mathbf{F}(P_{i-1})\cdot\Delta\mathbf{r}_i ,$
>
> the limit being taken as the longest piece shrinks to zero. (Throughout, $\mathbf{F}$ is continuous on $C$ and $C$ is a piecewise smooth curve; under these hypotheses the limit exists and does not depend on how the points $P_i$ are chosen.) For a force field this number is the **work** done by the field on an object moving once along $C$ in the given direction.

Notation. $C$ is the curve, together with a **direction** (orientation) of travel; the direction is part of the data, because it decides which end is the start. The symbol $d\mathbf{r}$ stands for an infinitesimal displacement along $C$ and is the limit of $\Delta\mathbf{r}_i$. If $\mathbf{F} = \langle M, N\rangle$ and $d\mathbf{r} = \langle dx, dy\rangle$, the dot product expands as

$$
\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C \langle M, N\rangle\cdot\langle dx, dy\rangle = \int_C M\,dx + N\,dy .
$$

The right-hand form, a **line integral of the differential** $M\,dx + N\,dy$, is common in physics and thermodynamics, where one often works with the differential without naming a field. When $C$ is closed (it ends where it starts), one writes $\oint_C$ with a small circle on the integral sign, to flag it.

The course notes also give the same quantity a name from the other direction: line integrals are also called *path integrals*, and when $\mathbf{F}$ is a velocity field the line integral around a closed curve is called the circulation of the fluid. The calculation is identical; only the interpretation changes.

### Watching the sum converge

Take the field $\mathbf{F} = \langle y^2, x\rangle$ and the parabola $C: y = x^2$ from $(0, 0)$ to $(2, 4)$. Cut $C$ at the points with $x = 0, 0.25, 0.5, \ldots, 2$, so $n = 8$ pieces. On the piece from $x = 1.75$ to $x = 2$, for instance, the starting point is $(1.75,\ 3.0625)$, the force there is $\langle 3.0625^2,\ 1.75\rangle = \langle 9.3789,\ 1.75\rangle$ and the displacement is $\langle 0.25,\ 4 - 3.0625\rangle = \langle 0.25,\ 0.9375\rangle$. The contribution is $9.3789\times 0.25 + 1.75\times 0.9375 = 3.9854$. The eight contributions, starting from the origin, are $0$, $0.0479$, $0.1719$, $0.4072$, $0.8125$, $1.4697$, $2.4844$ and $3.9854$, and their sum is $9.3789$.

The figure shows these eight displacement vectors and the field vectors at their starting points.

<!-- visual:f12-2 -->

Eight pieces is a crude partition. Refining it, with the same left-endpoint rule:

| Pieces $n$ | 4 | 8 | 16 | 100 | 10000 |
|---|---|---|---|---|---|
| Sum | 7.3125 | 9.3789 | 10.5198 | 11.5343 | 11.7313 |

The sums climb toward $176/15 = 11.7333\ldots$, with an error that roughly halves each time $n$ doubles (4.42, 2.35, 1.21, ...), which is the typical behaviour of a left-endpoint rule. Section 12.5 shows how to obtain $176/15$ exactly without summing anything.

### From the sum to an ordinary integral

Suppose the curve is given as $\mathbf{r}(t) = \langle x(t), y(t)\rangle$ for $a \le t \le b$, with continuous derivatives. Mark the points at times $a = t_0 < t_1 < \cdots < t_n = b$, and write $\Delta t_i = t_i - t_{i-1}$. A small time step produces a displacement that is, to first order, velocity times time:

$$
\Delta\mathbf{r}_i = \mathbf{r}(t_i) - \mathbf{r}(t_{i-1}) \approx \mathbf{r}'(t_{i-1})\,\Delta t_i .
$$

Substituting into the sum gives $\sum_i \mathbf{F}\big(\mathbf{r}(t_{i-1})\big)\cdot\mathbf{r}'(t_{i-1})\,\Delta t_i$, which is a Riemann sum for an ordinary one-variable integral. (Because $\mathbf{r}'$ is continuous, the error in replacing $\Delta\mathbf{r}_i$ by $\mathbf{r}'(t_{i-1})\Delta t_i$ is small compared with $\Delta t_i$, so the total error tends to $0$ as the time steps shrink; this is the step a full proof would make precise.) Passing to the limit:

> **Key idea: the working formula**
>
> If $C$ is traced by $\mathbf{r}(t) = \langle x(t), y(t)\rangle$ as $t$ goes from $a$ to $b$, then $d\mathbf{r} = \mathbf{r}'(t)\,dt$ and
>
> $\displaystyle \int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}\big(\mathbf{r}(t)\big)\cdot\mathbf{r}'(t)\,dt = \int_a^b \Big( M\,\frac{dx}{dt} + N\,\frac{dy}{dt}\Big)\,dt .$

A line integral over a curve has therefore been reduced to an integral of the kind from 18.01. The course lecturer made exactly this point in Recitation 39: once the curve is parametrized, the problem is just computing integrals.

## 12.5 Computing a line integral by parametrizing the curve

### The recipe

The course notes (Notes: Work and line integrals) compute line integrals "by steps", and the steps are always the same.

1. Parametrize the curve: choose $x = x(t)$, $y = y(t)$ and a range $a \le t \le b$ that traces exactly the part of the curve required, **in the required direction**.
2. Compute the differentials: $dx = x'(t)\,dt$ and $dy = y'(t)\,dt$.
3. Substitute $x$, $y$, $dx$, $dy$ into $M\,dx + N\,dy$. Everything is now in terms of $t$.
4. Integrate from $t = a$ to $t = b$.

Two details cause most errors. In step 1, the *range* of $t$ decides which piece of the curve you get and which end you start at. In step 3, $dx$ and $dy$ are not optional: forgetting that $dy = 2t\,dt$ is the most common slip.

### One field, one curve, three parametrizations

> **Worked example 12.3: the parabola, two ways, and a straight line**
>
> Evaluate $I = \int_C y^2\,dx + x\,dy$ (that is, $M = y^2$ and $N = x$, the field of Section 12.4) where $C$ is the part of the parabola $y = x^2$ from $(0, 0)$ to $(2, 4)$.
>
> *Parametrization 1.* Use $x$ itself: $x = t$, $y = t^2$, $0 \le t \le 2$. Then $dx = dt$ and $dy = 2t\,dt$. Substituting,
>
> $\displaystyle I = \int_0^2 (t^2)^2\,dt + t\cdot 2t\,dt = \int_0^2 \big(t^4 + 2t^2\big)\,dt = \Big[\frac{t^5}{5} + \frac{2t^3}{3}\Big]_0^2 = \frac{32}{5} + \frac{16}{3} = \frac{96 + 80}{15} = \frac{176}{15} .$
>
> That is $11.733\ldots$, the value the Riemann sums of Section 12.4 were approaching. ✓.
>
> *Parametrization 2.* Choose a different clock: $x = 2u^2$, $y = 4u^4$, $0 \le u \le 1$. Check that this is the same curve: $y = 4u^4 = (2u^2)^2 = x^2$ ✓, and $u = 0$ gives $(0, 0)$, $u = 1$ gives $(2, 4)$ ✓. Now $dx = 4u\,du$ and $dy = 16u^3\,du$, so
>
> $\displaystyle I = \int_0^1 (4u^4)^2\,4u\,du + 2u^2\cdot 16u^3\,du = \int_0^1 \big(64u^9 + 32u^5\big)\,du = \frac{64}{10} + \frac{32}{6} = \frac{32}{5} + \frac{16}{3} = \frac{176}{15} .$
>
> The same value, from a different parametrization (Section 12.6 proves this always happens).
>
> *A different curve with the same endpoints.* Let $C'$ be the straight segment from $(0, 0)$ to $(2, 4)$: $x = t$, $y = 2t$, $0 \le t \le 2$, so $dx = dt$, $dy = 2\,dt$:
>
> $\displaystyle I' = \int_0^2 (2t)^2\,dt + t\cdot 2\,dt = \int_0^2 \big(4t^2 + 2t\big)\,dt = \Big[\frac{4t^3}{3} + t^2\Big]_0^2 = \frac{32}{3} + 4 = \frac{44}{3} = 14.667\ldots$
>
> This is **not** $176/15$. Same field, same start, same finish, different route, different work. Section 12.8 returns to this.

### Curves in pieces

Many curves in practice are *piecewise smooth*: a chain of smooth arcs joined end to end, like the boundary of a rectangle or of a sector of a disc. The line integral over the whole is the sum of the line integrals over the pieces, taken in order. Along a straight piece parallel to an axis, you often do not need a new variable $t$: one of $x$ or $y$ is constant, so its differential is zero, and the other coordinate itself is a good parameter. The course's own example of this is a path made of a horizontal segment followed by a vertical segment.

> **Worked example 12.4: a rectangle, with a leg traversed downward**
>
> Keep $\mathbf{F} = \langle y^2, x\rangle$, so the integrand is $y^2\,dx + x\,dy$. Compute the work along two routes from $(0, 0)$ to $(2, 4)$, and then around the closed rectangle.
>
> *Route A: right along the $x$-axis, then up.* Leg $A_1$: from $(0, 0)$ to $(2, 0)$. Here $y = 0$ and $dy = 0$, so the integrand $y^2\,dx + x\,dy$ is $0$ and $\int_{A_1} = 0$. Leg $A_2$: from $(2, 0)$ to $(2, 4)$. Here $x = 2$, $dx = 0$, the integrand is $2\,dy$, and $y$ runs from $0$ to $4$: $\int_{A_2} = \int_0^4 2\,dy = 8$. Total: $8$.
>
> *Route B: up the $y$-axis, then right.* Leg $B_1$: from $(0, 0)$ to $(0, 4)$. Here $x = 0$ and $dx = 0$, so the integrand is $0$ and $\int_{B_1} = 0$. Leg $B_2$: from $(0, 4)$ to $(2, 4)$. Here $y = 4$, $dy = 0$, the integrand is $16\,dx$, and $\int_{B_2} = \int_0^2 16\,dx = 32$. Total: $32$.
>
> *The closed loop.* Go counterclockwise around the rectangle: along $A_1$, along $A_2$, then back along the top from $(2, 4)$ to $(0, 4)$, then down the left side from $(0, 4)$ to $(0, 0)$. The third leg is $B_2$ run backwards: $y = 4$, $x$ goes from $2$ down to $0$, and $\int_2^0 16\,dx = -32$. The fourth leg is $B_1$ run backwards: $x = 0$, so it contributes $0$. The total is
>
> $\displaystyle \oint = 0 + 8 + (-32) + 0 = -24 = (\text{Route A}) - (\text{Route B}).$
>
> Running a leg backwards turned its $+32$ into $-32$: that is the sign rule of Section 12.6 at work.

The four routes we have now computed from $(0, 0)$ to $(2, 4)$, all for the same field, give $176/15 \approx 11.73$ (parabola), $44/3 \approx 14.67$ (straight line), $8$ (right then up) and $32$ (up then right).

## 12.6 What the value depends on: parametrization, direction, and splitting

Worked example 12.3 gave the same number $176/15$ for two different parametrizations of the parabola. The course notes record three general properties; here they are with proofs, because the proofs show *why* the notation $\int_C \mathbf{F}\cdot d\mathbf{r}$, with no mention of $t$, is legitimate.

> **Theorem 12.1 (properties of the line integral)**
>
> Let $\mathbf{F}$ be continuous on a curve $C$ parametrized by a continuously differentiable $\mathbf{r}(t)$, $a \le t \le b$.
>
> 1. *Independence of the parametrization.* If $t = \varphi(u)$ for $c \le u \le d$, where $\varphi$ is continuously differentiable with $\varphi(c) = a$, $\varphi(d) = b$ and all its values in $[a, b]$ (so that $\mathbf{r}(\varphi(u))$ is defined), then the new parametrization $\tilde{\mathbf{r}}(u) = \mathbf{r}(\varphi(u))$ gives the same line integral. (When $\varphi$ is increasing, $\tilde{\mathbf{r}}$ traces the same curve in the same direction at a different speed. The proof below does not even need $\varphi$ to be monotone.)
> 2. *Reversal.* Let $-C$ denote the same curve traversed in the opposite direction. Then $\int_{-C}\mathbf{F}\cdot d\mathbf{r} = -\int_C\mathbf{F}\cdot d\mathbf{r}$.
> 3. *Splitting.* If $C$ consists of $C_1$ followed by $C_2$, then $\int_C = \int_{C_1} + \int_{C_2}$.

**Proof of 1.** By the chain rule, $\tilde{\mathbf{r}}'(u) = \mathbf{r}'(\varphi(u))\,\varphi'(u)$. Hence

$$
\int_c^d \mathbf{F}\big(\tilde{\mathbf{r}}(u)\big)\cdot\tilde{\mathbf{r}}'(u)\,du = \int_c^d \mathbf{F}\big(\mathbf{r}(\varphi(u))\big)\cdot\mathbf{r}'(\varphi(u))\,\varphi'(u)\,du .
$$

Now substitute $t = \varphi(u)$, so $dt = \varphi'(u)\,du$; the limits $u = c$ and $u = d$ become $t = a$ and $t = b$. The right side becomes $\int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$, the original integral. $\blacksquare$

Numerical check with Worked example 12.3: the second parametrization is the first one with $t = \varphi(u) = 2u^2$ ($c = 0$, $d = 1$, $\varphi(0) = 0$, $\varphi(1) = 2$), and both gave $176/15$.

**Proof of 2.** Reversal is itself a change of parameter, but one that runs backwards. Parametrize $-C$ by $\tilde{\mathbf{r}}(s) = \mathbf{r}(a + b - s)$ for $a \le s \le b$. At $s = a$ this is $\mathbf{r}(b)$, the old endpoint, and at $s = b$ it is $\mathbf{r}(a)$, so the curve runs backward. By the chain rule $\tilde{\mathbf{r}}'(s) = -\mathbf{r}'(a + b - s)$. Substitute $t = a + b - s$, so $ds = -dt$, and $s = a, b$ correspond to $t = b, a$:

$$
\int_a^b \mathbf{F}\big(\mathbf{r}(a+b-s)\big)\cdot\big(-\mathbf{r}'(a+b-s)\big)\,ds = \int_b^a \mathbf{F}\big(\mathbf{r}(t)\big)\cdot\big(-\mathbf{r}'(t)\big)(-dt) = \int_b^a \mathbf{F}\cdot\mathbf{r}'\,dt = -\int_a^b \mathbf{F}\cdot\mathbf{r}'\,dt . \quad\blacksquare
$$

The check from Worked example 12.4: leg $B_2$ gave $+32$ and the same leg traversed backwards gave $-32$.

**Proof of 3.** By part 1 we may use any convenient parametrizations of the two pieces, so choose them to fit together into one: let $C_1$ be traced by $\mathbf{r}(t)$ for $a \le t \le m$ and $C_2$ by $\mathbf{r}(t)$ for $m \le t \le b$, with $\mathbf{r}(m)$ the common point. The integral over $[a, b]$ is the sum of the integrals over $[a, m]$ and $[m, b]$, which are $\int_{C_1}$ and $\int_{C_2}$. $\blacksquare$

Property 1 is why the course notes feel free to use whichever clock is convenient: the angle $\theta$ on a circle, $x$ on a graph, or $y$ on a vertical segment. Property 2 is the standard trick for a leg that is awkward to run forwards: parametrize it in the easy direction and flip the sign. Property 3 is how every piecewise path is handled.

> **Warning: only the integral of $\mathbf{F}\cdot d\mathbf{r}$ changes sign.** The arc length $s$ of a curve is the same in both directions, and an integral such as $\int_C 1\,ds$ is the length of $C$ whichever way you run. The sign in Property 2 comes from the tangent vector $\mathbf{T}$, which reverses direction, as the next section makes explicit. Also, the theorem says the *value* is independent of how fast and with what clock you traverse $C$. It does not say it is independent of which curve you choose: that is Section 12.8.

## 12.7 The geometric approach: tangential component and symmetry

### The intrinsic formula

The parametrized curve has velocity $\mathbf{v} = \mathbf{r}'(t)$ and speed $|\mathbf{v}| = ds/dt$, where $s$ is arc length. Wherever $\mathbf{v} \ne \mathbf{0}$, the unit tangent vector is $\mathbf{T} = \mathbf{v}/|\mathbf{v}|$ (Chapter 4). So $\mathbf{r}'(t) = |\mathbf{v}|\,\mathbf{T} = \dfrac{ds}{dt}\,\mathbf{T}$, and multiplying by $dt$,

$$
d\mathbf{r} = \mathbf{T}\,ds .
$$

Substituting into the line integral gives the **intrinsic formula** from the course notes (Notes: Geometric approach to line integrals):

$$
\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C \mathbf{F}\cdot\mathbf{T}\,ds ,
$$

in which $\mathbf{F}\cdot\mathbf{T}$ is the **tangential component** of the field: the number telling how much of $\mathbf{F}$ points along the direction of travel (positive), against it (negative), or across it (zero). The formula says that the work is the integral, with respect to *length*, of how much the field helps you along. Nothing about $t$ appears, which is the formula's point: it is the same statement as the parametrized form with the clock removed. Reversing direction replaces $\mathbf{T}$ by $-\mathbf{T}$, which gives Property 2 at a glance.

This turns four patterns into one-line calculations.

1. **Field perpendicular to the path.** If $\mathbf{F}\cdot\mathbf{T} = 0$ at every point of $C$, the integral is $0$. Example (from the course problem set): $\mathbf{F} = e^x y\,\mathbf{i}$ along the segment from $(2, 0)$ to $(2, 4)$. Along that vertical segment $d\mathbf{r} = \langle 0, dy\rangle$, and $\mathbf{F}\cdot d\mathbf{r} = e^x y\cdot 0 = 0$.
2. **Constant tangential component.** If $\mathbf{F}\cdot\mathbf{T} = k$ is a constant along $C$, then $\int_C k\,ds = k\cdot(\text{length of } C)$.
3. **Gradient on a level curve.** A gradient is perpendicular to the level curves of its function (Chapter 8), and the tangent to a level curve is along it, so $\nabla g\cdot\mathbf{T} = 0$ on any piece of a level curve $g = \text{constant}$. For example, $\int_C \nabla g\cdot d\mathbf{r} = 0$ for any arc $C$ of the curve $x^3 y + xy^3 = 5$ (also a course problem), with no computation.
4. **Symmetry.** If the tangential component at one point is the negative of the value at its mirror image, and the two pieces of arc have the same length, contributions cancel in pairs.

### A first calculation both ways

The course compares the two methods on the counterclockwise unit circle with the swirl. We do the same for a circle of radius $a$.

> **Worked example 12.5: the swirl around a circle**
>
> $\mathbf{F} = \langle -y, x\rangle$, and $C$ is the circle of radius $a > 0$ about the origin, traversed counterclockwise once.
>
> *By parametrizing.* $x = a\cos t$, $y = a\sin t$, $0 \le t \le 2\pi$, so $dx = -a\sin t\,dt$ and $dy = a\cos t\,dt$. Then
>
> $\displaystyle -y\,dx + x\,dy = a\sin t\cdot a\sin t\,dt + a\cos t\cdot a\cos t\,dt = a^2\,dt ,$
>
> and $\oint_C = \int_0^{2\pi} a^2\,dt = 2\pi a^2$.
>
> *Geometrically.* On the circle the position vector is $\langle x, y\rangle$ and the counterclockwise unit tangent is $\mathbf{T} = \langle -y, x\rangle/a$ (perpendicular to the position vector, pointing counterclockwise, with length $\sqrt{y^2 + x^2}/a = 1$). So $\mathbf{F}\cdot\mathbf{T} = (y^2 + x^2)/a = a^2/a = a$, a constant. By pattern 2 the integral is $a\times(\text{length}) = a\cdot 2\pi a = 2\pi a^2$. ✓.
>
> For $a = 1$ this is the value $2\pi$ from the course notes; for $a = 3$ it is $18\pi$. The tangential component is constant because the field is exactly tangent to the circle and has the same length $a$ everywhere on it.

Observe how little work the second method takes, and also what it sees that the first hides: the integral is *positive* because the swirl runs in the same sense as our travel. Going clockwise would give $-2\pi a^2$.

### Pieces and symmetry

> **Worked example 12.6: a sector, with no integral until the end**
>
> Keep $\mathbf{F} = \langle -y, x\rangle$. Let $C$ be the boundary of the sector of the disc of radius $2$ between angle $0$ and angle $\alpha = \pi/3$, traversed counterclockwise: out along the $x$-axis from $(0, 0)$ to $(2, 0)$, along the arc to the point at angle $\alpha$, then back along the ray to the origin.
>
> *Leg 1, along the $x$-axis.* $\mathbf{F} = \langle 0, x\rangle$ is vertical while the path is horizontal: $\mathbf{F}\cdot\mathbf{T} = 0$, so the leg contributes $0$.
>
> *Leg 2, the arc.* As in Worked example 12.5 with $a = 2$: $\mathbf{F}\cdot\mathbf{T} = 2$ on the arc. Its length is $2\alpha = 2\pi/3$. Contribution: $2\cdot 2\pi/3 = 4\pi/3$.
>
> *Leg 3, back along the ray at angle $\alpha$.* Points on the ray are $s\langle\cos\alpha, \sin\alpha\rangle$, and there $\mathbf{F} = s\langle -\sin\alpha, \cos\alpha\rangle$, which is perpendicular to the ray direction $\langle\cos\alpha, \sin\alpha\rangle$. So $\mathbf{F}\cdot\mathbf{T} = 0$ again: contribution $0$.
>
> Total: $4\pi/3 \approx 4.189$. Check the arc by parametrizing: $x = 2\cos\theta$, $y = 2\sin\theta$, $0 \le \theta \le \pi/3$ gives $-y\,dx + x\,dy = 4\,d\theta$, and $\int_0^{\pi/3} 4\,d\theta = 4\pi/3$ ✓.

For this particular field the answer equals twice the area of the sector, which is $2\cdot\tfrac12\cdot 2^2\cdot\tfrac{\pi}{3} = 4\pi/3$. That is no accident, and Chapter 14 (Green's theorem) explains it. Here it serves as a numerical sanity check.

The figure collects the three situations: field along the path, field across the path, and the sector.

<!-- visual:f12-4 -->

> **Worked example 12.7: cancellation by symmetry**
>
> Let $\mathbf{F} = \langle x, 0\rangle$ and let $C$ be the unit circle, counterclockwise. At the point $(x, y)$ the unit tangent is $\langle -y, x\rangle$, so $\mathbf{F}\cdot\mathbf{T} = -xy$. The mirror image of $(x, y)$ in the $y$-axis is $(-x, y)$, where $\mathbf{F}\cdot\mathbf{T} = -(-x)y = +xy$, the opposite value, and the two small arcs have equal length. So contributions cancel in pairs and $\oint_C \mathbf{F}\cdot d\mathbf{r} = 0$. Direct check: $x = \cos t$, $y = \sin t$ gives $\int_0^{2\pi} (-\cos t\,\sin t)\,dt = \big[\tfrac12\cos^2 t\big]_0^{2\pi} = 0$ ✓.

## 12.8 Path dependence

### The same endpoints, different answers

Worked example 12.3 showed that $\int y^2\,dx + x\,dy$ from $(0, 0)$ to $(2, 4)$ equals $176/15$ along the parabola and $44/3$ along the straight line; Worked example 12.4 added $8$ and $32$ for the two axis-parallel routes. The figure shows all four routes together with the field.

<!-- visual:f12-3 -->

This is the course's "very important fact": *in general, the line integral depends on the path*, not just on the endpoints. For a force field it says that the energy you spend (or gain) moving from $A$ to $B$ can depend on the route, as when a wind funnels strongly through one street and weakly through another. Contrast the constant force of Worked example 12.2, where only the net displacement mattered.

### A field for which the path does not matter

Take instead $\mathbf{F} = \langle y, x\rangle$, which is the field of Lecture 20, and the same four routes from $(0, 0)$ to $(2, 4)$.

| Route | Parametrization used | $y\,dx + x\,dy$ becomes | Value |
|---|---|---|---|
| Straight line | $x = t,\ y = 2t,\ 0 \le t \le 2$ | $2t\,dt + 2t\,dt = 4t\,dt$ | $8$ |
| Parabola | $x = t,\ y = t^2,\ 0 \le t \le 2$ | $t^2\,dt + 2t^2\,dt = 3t^2\,dt$ | $8$ |
| Right, then up | $y = 0$; then $x = 2$ | $0$; then $2\,dy$ with $0 \le y \le 4$ | $8$ |
| Up, then right | $x = 0$; then $y = 4$ | $0$; then $4\,dx$ with $0 \le x \le 2$ | $8$ |

All four give $8$, which is the value of the product $xy$ at the endpoint $(2, 4)$ minus its value $0$ at the origin. This is not a coincidence: $\langle y, x\rangle = \nabla(xy)$ is a gradient field, and the lecturer in Lecture 20 uses precisely this field to introduce the fundamental theorem of calculus for line integrals. Chapter 13 proves the theorem and explains how to recognise such fields. For now the contrast is the lesson: a field can be path-independent or not, and you cannot tell by looking at one path.

The course's problem set on line integrals of vector fields makes the same point with the non-conservative swirl $\mathbf{F} = \langle -y, x\rangle$ from $(0, 0)$ to $(1, 1)$. Going along the $x$-axis to $(1, 0)$ and then up gives $0 + 1 = 1$; going up the $y$-axis first and then along $y = 1$ gives $0 + (-1) = -1$; the unit circle traversed counterclockwise from $(1, 0)$ back to $(1, 0)$ gives $2\pi$ rather than $0$. Different routes, different numbers, and a closed curve that does not give zero.

> **Key idea: what a single computation can and cannot tell you**
>
> Finding two routes with different values proves a field is path-dependent. Finding two routes with the same value proves nothing: for the field $\langle y, x^2\rangle$ the routes "right then up" and "up then right" from $(0, 0)$ to $(1, 1)$ both give $1$, yet the diagonal gives $5/6$ (Exercise 13). You need a theorem (Chapter 13) to certify path independence.

### Explore: work as the route bends

The interactive below lets you fix the endpoints $(0, 0)$ and $(2, 4)$ and bend the route between them through the family $y = 4\,(x/2)^p$. With $p = 1$ the route is the straight line, with $p = 2$ it is the parabola $y = x^2$, with $p$ large it hugs the $x$-axis and then climbs near $x = 2$, and with $p$ small it climbs first and then runs along the top. Choose a field and drag $p$, and watch the readout. For $\langle y^2, x\rangle$ the value moves continuously between the limits $32$ and $8$ seen above. For $\langle y, x\rangle$ it does not move at all. For the swirl $\langle -y, x\rangle$ it is $0$ at $p = 1$ and positive or negative on either side.

<!-- visual:i12-1 -->

## 12.9 Practical notes, pitfalls and where line integrals are used

**Check the direction.** Before integrating, say in words where you start and where you finish. "Counterclockwise" is the default for a closed curve if nothing else is stated, but state it. If your $t$-range runs the wrong way the answer has the wrong sign.

**Check that $t$ covers exactly the curve.** The circle $x = \cos t$, $y = \sin t$ with $0 \le t \le 4\pi$ goes around twice, and the integral doubles. The curve $x = \sin t$, $y = \sin^2 t$ with $0 \le t \le \pi$ goes up the parabola from $(0, 0)$ to $(1, 1)$ and back down, tracing the arc twice in opposite directions: the two trips cancel and a line integral of any field gives $0$. To trace the arc once, stop at $t = \pi/2$.

**Fields undefined on the path.** The shrinking radial field $\langle x, y\rangle / r^2$ is undefined at the origin. A curve that passes through the origin does not have a line integral in the sense defined here, and a curve that circles it must be treated with care. The hole in the domain is also what will make Chapter 13's story subtle.

**The intrinsic formula needs $\mathbf{T}$.** At a point where the velocity is zero, $\mathbf{T}$ is not defined. The parametrized formula still works (the zero velocity just makes that moment contribute nothing), so use it.

**Applications.** The same integral measures: work done by a force (the course's interpretation); circulation of a fluid velocity field around a closed curve, a measure of how much the fluid turns along the loop; and, in thermodynamics, quantities such as the heat or work exchanged along a path in a pressure-volume diagram, where one writes the integral directly as $\int M\,dx + N\,dy$ without naming a field (Mattuck). The path dependence of Section 12.8 is the mathematical form of the statement that heat and work depend on the process, not only on the initial and final states.

*Beyond the course:* a cyclist riding around a circular track in a wind that swirls about its centre faces exactly the situation of Worked example 12.5. Exercise 14 puts numbers on it.

## 12.10 Exercises

1. **(Concept)** Sketch the field $\mathbf{F} = \langle -x, -y\rangle$ by computing it at $(2, 0)$, $(0, -3)$, $(1, 1)$ and $(-2, 1)$. Describe it in words: where do the arrows start and end, and how does their length depend on position?
2. **(Computation)** A point attractor pulls with an inward force of magnitude $250/r^2$ newtons at distance $r$ metres. Write the force field in the form $\langle M, N\rangle$, and evaluate it at $(3, 4)$ and at $(6, 8)$. By what factor does the magnitude change when the distance doubles?
3. **(Computation)** A shallow tank of fluid rotates *clockwise* at a constant angular velocity of $2$ radians per second about the origin. Find its velocity field, evaluate it at $(3, 4)$, and show that the velocity is perpendicular to the position vector everywhere.
4. **(Computation)** A constant force $\mathbf{F} = \langle 2, 5\rangle$ N moves an object from $(-1, 3)$ to $(4, 1)$ (metres). Find the work. Why is the answer unchanged if the object takes a wandering route between the same two points, and why does it not matter that the force is nonzero?
5. **(Computation)** Evaluate $\int_C (x + y)\,dx + xy\,dy$ where $C$ is the part of $y = x^2$ from $(0, 0)$ to $(1, 1)$.
6. **(Computation)** For $\mathbf{F} = \langle y, -x\rangle$, find the work around the triangle with vertices $(0, 0)$, $(1, 0)$, $(1, 2)$, traversed in that order and back to the start. Give the integral over each side.
7. **(Concept)** Let $\mathbf{F} = \langle -y, x\rangle$ and let $C$ be the quarter of the unit circle from $(1, 0)$ to $(0, 1)$. (a) Compute $\int_C \mathbf{F}\cdot d\mathbf{r}$ with $x = \cos\theta$, $y = \sin\theta$. (b) Compute it again with $x = (1 - u^2)/(1 + u^2)$, $y = 2u/(1 + u^2)$, $0 \le u \le 1$, after checking that this traces the same arc. (c) What is the value for the arc traversed from $(0, 1)$ to $(1, 0)$?
8. **(Computation)** Let $\mathbf{F} = \langle x, y\rangle$. Find $\int\mathbf{F}\cdot d\mathbf{r}$ (a) around any circle centred at the origin, using geometry only, (b) along the segment from $(1, 0)$ to $(3, 0)$, (c) along the segment from $(3, 0)$ to $(1, 0)$.
9. **(Computation)** For $\mathbf{F} = \langle -y, x\rangle$ and the circle of radius $3$ about the origin, use the intrinsic formula to find the work (a) around the full circle counterclockwise, (b) along the upper semicircle from $(3, 0)$ to $(-3, 0)$, and (c) around the boundary of the upper half disc, that is, the semicircle followed by the diameter from $(-3, 0)$ back to $(3, 0)$.
10. **(Computation)** (Adapted from the geometric-approach problems.) Let $g(x, y) = x^2 y$ and $\mathbf{F} = \nabla g$. (a) Compute $\mathbf{F}$. (b) Without integrating, find $\int\mathbf{F}\cdot d\mathbf{r}$ along an arc of the curve $x^2 y = 4$. (c) Compute $\int\mathbf{F}\cdot d\mathbf{r}$ directly along the straight segment from $(1, 4)$ to $(2, 1)$. (d) Compute it along the segment from $(1, 4)$ to $(2, 2)$ and compare with $g(2, 2) - g(1, 4)$.
11. **(Proof)** Prove that $\int_{-C}\mathbf{F}\cdot d\mathbf{r} = -\int_C\mathbf{F}\cdot d\mathbf{r}$ using the intrinsic formula, then deduce that for any closed curve $C$ traversed once, $\oint_{-C} = -\oint_C$.
12. **(Proof)** (a) Let $\tilde{\mathbf{r}}(u) = \mathbf{r}(\varphi(u))$ where $\varphi$ is continuously differentiable with $\varphi(c) = a$, $\varphi(d) = b$ and values in $[a, b]$. Prove that $\int_c^d \mathbf{F}(\tilde{\mathbf{r}})\cdot\tilde{\mathbf{r}}'\,du = \int_a^b\mathbf{F}(\mathbf{r})\cdot\mathbf{r}'\,dt$. (b) For $\mathbf{F} = \langle y^2, x\rangle$ and the segment $x = t$, $y = 2t$, $0 \le t \le 2$, verify the result with $t = \varphi(u) = 2\sin u$, $0 \le u \le \pi/2$.
13. **(Concept)** For $\mathbf{F} = \langle y, x^2\rangle$ compute the work from $(0, 0)$ to $(1, 1)$ along (a) the diagonal, (b) the route right along the $x$-axis then up, (c) the route up the $y$-axis then right. Is the field path-independent? What does the closed loop (b) followed by the reverse of (a) give?
14. **(Application)** A cyclist rides around a circular track of radius $20$ m centred at the origin, counterclockwise, in a wind field $\mathbf{F} = \langle -0.5y,\ 0.5x\rangle$ newtons that swirls around the centre. (a) How much work does the wind do on one full lap? (b) How much on a ride that goes half a lap, from $(20, 0)$ through $(0, 20)$ to $(-20, 0)$, and then straight back along the diameter to $(20, 0)$?
15. **(Challenge)** Let $\mathbf{F} = \dfrac{\langle -y, x\rangle}{x^2 + y^2}$ (the unit tangential field divided by $r$). (a) Compute $\int\mathbf{F}\cdot d\mathbf{r}$ along the spiral $\mathbf{r}(t) = t\langle\cos t, \sin t\rangle$ for $\pi/6 \le t \le \pi/2$. (b) Compute it around the unit circle once counterclockwise, and around the circle of radius $5$. (c) Describe in words what the integral measures.

### Solutions

> **Solution 12.1**
>
> $\mathbf{F}(2, 0) = \langle -2, 0\rangle$; $\mathbf{F}(0, -3) = \langle 0, 3\rangle$; $\mathbf{F}(1, 1) = \langle -1, -1\rangle$ with length $\sqrt2$; $\mathbf{F}(-2, 1) = \langle 2, -1\rangle$.
>
> In each case the arrow with tail at $(x, y)$ is the vector $-\langle x, y\rangle$ and so it ends at $(x, y) - \langle x, y\rangle = (0, 0)$, the origin. Every arrow points straight at the origin, and its length is $|\mathbf{F}| = \sqrt{x^2 + y^2} = r$: the farther from the origin, the longer the arrow, and at the origin the field is $\mathbf{0}$. It is the negative of the outward radial field.

> **Solution 12.2**
>
> The direction is inward, $-\langle x, y\rangle/r$, and the magnitude is $250/r^2$, so the field is $250/r^2\cdot(-\langle x, y\rangle/r)$, that is,
>
> $\displaystyle \mathbf{F} = -250\,\frac{\langle x, y\rangle}{(x^2 + y^2)^{3/2}} .$
>
> At $(3, 4)$, $r = 5$, $r^3 = 125$: $\mathbf{F} = -2\langle 3, 4\rangle = \langle -6, -8\rangle$, with magnitude $10 = 250/25$ ✓.
>
> At $(6, 8)$, $r = 10$, $r^3 = 1000$: $\mathbf{F} = -\tfrac14\langle 6, 8\rangle = \langle -1.5, -2\rangle$, with magnitude $2.5 = 250/100$ ✓.
>
> Doubling the distance from $5$ to $10$ changed the magnitude from $10$ to $2.5$: it falls by a factor of $4$, as $1/r^2$ requires.

> **Solution 12.3**
>
> Counterclockwise rotation at $\omega$ has velocity $\omega\langle -y, x\rangle$ (Section 12.3). Clockwise is the opposite sense, so $\omega = -2$ and $\mathbf{v} = \langle 2y, -2x\rangle$. Check the sense: at $(1, 0)$, $\mathbf{v} = \langle 0, -2\rangle$ points down, which is clockwise on the positive $x$-axis. ✓.
>
> At $(3, 4)$: $\mathbf{v} = \langle 8, -6\rangle$, with speed $\sqrt{64 + 36} = 10 = 2\cdot 5 = \omega r$ ✓.
>
> Perpendicularity: $\mathbf{v}\cdot\langle x, y\rangle = 2yx - 2xy = 0$ at every point, so the velocity is perpendicular to the position vector. (At $(3, 4)$: $8\cdot 3 - 6\cdot 4 = 0$.)

> **Solution 12.4**
>
> $\Delta\mathbf{r} = \langle 4 - (-1),\ 1 - 3\rangle = \langle 5, -2\rangle$, so $W = \langle 2, 5\rangle\cdot\langle 5, -2\rangle = 10 - 10 = 0$ joules.
>
> The work is zero because $\mathbf{F}$ and the net displacement are perpendicular: $\cos\theta = 0$. For a constant force the sum of $\mathbf{F}\cdot\Delta\mathbf{r}_i$ over the small displacements is $\mathbf{F}\cdot\sum\Delta\mathbf{r}_i = \mathbf{F}\cdot\Delta\mathbf{r}$, because the small displacements add up to the net displacement however they wander. A zero result does not need a zero force, only a force perpendicular to the net motion.

> **Solution 12.5**
>
> Parametrize $x = t$, $y = t^2$, $0 \le t \le 1$, so $dx = dt$, $dy = 2t\,dt$. Then $(x + y)\,dx + xy\,dy = (t + t^2)\,dt + t\cdot t^2\cdot 2t\,dt = (t + t^2 + 2t^4)\,dt$ and
>
> $\displaystyle I = \int_0^1 (t + t^2 + 2t^4)\,dt = \frac12 + \frac13 + \frac25 = \frac{15 + 10 + 12}{30} = \frac{37}{30}.$

> **Solution 12.6**
>
> Here $M = y$, $N = -x$, so the integrand is $y\,dx - x\,dy$.
>
> Side 1, $(0, 0)\to(1, 0)$: $y = 0$, $dy = 0$, integrand $0$. Integral $0$.
>
> Side 2, $(1, 0)\to(1, 2)$: $x = 1$, $dx = 0$, integrand $-1\,dy$, $y$ from $0$ to $2$: $-2$.
>
> Side 3, $(1, 2)\to(0, 0)$: $x = t$, $y = 2t$, $t$ from $1$ down to $0$; $dx = dt$, $dy = 2\,dt$; integrand $2t\,dt - t\cdot 2\,dt = 0$. Integral $0$.
>
> Total: $0 - 2 + 0 = -2$. Check: this field is the negative of the swirl, and the triangle is traversed counterclockwise with area $\tfrac12\cdot 1\cdot 2 = 1$; the swirl would give twice the area, $+2$, so $-2$ is consistent (the same pattern as in Worked example 12.6).

> **Solution 12.7**
>
> (a) $-y\,dx + x\,dy = \sin^2\theta\,d\theta + \cos^2\theta\,d\theta = d\theta$, $0 \le \theta \le \pi/2$: the integral is $\pi/2$.
>
> (b) At $u = 0$ the point is $(1, 0)$ and at $u = 1$ it is $(0, 1)$. Also $x^2 + y^2 = \big((1-u^2)^2 + 4u^2\big)/(1+u^2)^2 = (1+u^2)^2/(1+u^2)^2 = 1$, so the points are on the unit circle, and $y \ge 0$, $x \ge 0$ throughout, so it is the quarter arc. Compute $dx = \dfrac{-2u(1+u^2) - (1-u^2)2u}{(1+u^2)^2}du = \dfrac{-4u}{(1+u^2)^2}du$ and $dy = \dfrac{2(1+u^2) - 2u\cdot 2u}{(1+u^2)^2}du = \dfrac{2(1-u^2)}{(1+u^2)^2}du$. Then
>
> $\displaystyle x\,dy - y\,dx = \frac{(1-u^2)\cdot 2(1-u^2) + 2u\cdot 4u}{(1+u^2)^3}\,du = \frac{2(1+u^2)^2}{(1+u^2)^3}\,du = \frac{2}{1+u^2}\,du ,$
>
> and $\int_0^1 \frac{2}{1+u^2}\,du = 2\arctan 1 = \pi/2$. The same value ✓.
>
> (c) The reverse arc gives $-\pi/2$ by the reversal property.

> **Solution 12.8**
>
> (a) On a circle centred at the origin the position vector $\langle x, y\rangle = \mathbf{F}$ is radial, while $\mathbf{T}$ is tangent, hence perpendicular to the radius. So $\mathbf{F}\cdot\mathbf{T} = 0$ everywhere and the integral is $0$ (for any arc, or the whole circle).
>
> (b) On the segment, $y = 0$, $dy = 0$, and $x\,dx + y\,dy = x\,dx$, so $\int_1^3 x\,dx = \tfrac{9-1}{2} = 4$.
>
> (c) Reverse direction: $\int_3^1 x\,dx = -4$, consistent with Property 2.

> **Solution 12.9**
>
> On a circle of radius $a = 3$ the field $\langle -y, x\rangle$ is tangent and has constant length $a = 3$, so $\mathbf{F}\cdot\mathbf{T} = 3$ for the counterclockwise direction (Worked example 12.5).
>
> (a) Full circle: $3\cdot 2\pi\cdot 3 = 18\pi \approx 56.55$.
>
> (b) The upper semicircle is half the length, $3\pi$: $3\cdot 3\pi = 9\pi \approx 28.27$.
>
> (c) On the diameter along the $x$-axis, $\mathbf{F} = \langle 0, x\rangle$ is perpendicular to the direction of travel, so that leg contributes $0$. The total around the half-disc is $9\pi$. (This is twice the area of the half-disc, $2\cdot\tfrac12\pi 3^2 = 9\pi$.)

> **Solution 12.10**
>
> (a) $\mathbf{F} = \nabla g = \langle 2xy,\ x^2\rangle$.
>
> (b) The gradient is perpendicular to level curves and $x^2 y = 4$ is a level curve of $g$, so $\mathbf{F}\cdot\mathbf{T} = 0$ along it and the integral is $0$.
>
> (c) The points $(1, 4)$ and $(2, 1)$ both lie on $x^2 y = 4$ ($1\cdot 4 = 4$ and $4\cdot 1 = 4$) but the straight segment between them is *not* the level curve. Parametrize $x = 1 + t$, $y = 4 - 3t$, $0 \le t \le 1$, so $d\mathbf{r} = \langle 1, -3\rangle\,dt$. Then $\mathbf{F}\cdot d\mathbf{r} = \big(2xy - 3x^2\big)\,dt$ with $2xy = 2(1+t)(4-3t) = 8 + 2t - 6t^2$ and $3x^2 = 3 + 6t + 3t^2$, so the integrand is $5 - 4t - 9t^2$ and
>
> $\displaystyle \int_0^1 (5 - 4t - 9t^2)\,dt = 5 - 2 - 3 = 0 .$
>
> (d) Parametrize $x = 1 + t$, $y = 4 - 2t$, so $d\mathbf{r} = \langle 1, -2\rangle\,dt$ and $\mathbf{F}\cdot d\mathbf{r} = (2xy - 2x^2)\,dt$ where $2xy = 2(1+t)(4-2t) = 8 + 4t - 4t^2$ and $2x^2 = 2 + 4t + 2t^2$. The integrand is $6 - 6t^2$ and the integral is $6 - 2 = 4$. Meanwhile $g(2, 2) - g(1, 4) = 8 - 4 = 4$. The agreement in (c) and (d) between the integral of the gradient and the *change* of $g$ is not a coincidence; it is the fundamental theorem for line integrals of Chapter 13.

> **Solution 12.11**
>
> By the intrinsic formula, $\int_C\mathbf{F}\cdot d\mathbf{r} = \int_C \mathbf{F}\cdot\mathbf{T}\,ds$. The curve $-C$ is the same set of points, so the same arc length element $ds$ (length is positive in either direction), but at each point its unit tangent is the opposite, $-\mathbf{T}$. Therefore
>
> $\displaystyle \int_{-C}\mathbf{F}\cdot d\mathbf{r} = \int_C \mathbf{F}\cdot(-\mathbf{T})\,ds = -\int_C\mathbf{F}\cdot\mathbf{T}\,ds = -\int_C\mathbf{F}\cdot d\mathbf{r} .$
>
> For a closed curve, $-C$ is the same loop traversed the other way round (clockwise in place of counterclockwise), so $\oint_{-C} = -\oint_C$. Example: the swirl round the unit circle gives $+2\pi$ counterclockwise and $-2\pi$ clockwise.

> **Solution 12.12**
>
> (a) This is the proof of Theorem 12.1, part 1: the chain rule gives $\tilde{\mathbf{r}}'(u) = \mathbf{r}'(\varphi(u))\varphi'(u)$, the substitution $t = \varphi(u)$, $dt = \varphi'(u)\,du$, with limits $c\to a$, $d\to b$, turns the left side into the right side. (The substitution rule needs only that $\varphi$ is continuously differentiable, with the stated end values and with $\mathbf{r}(\varphi(u))$ defined.)
>
> (b) With $x = 2\sin u$, $y = 4\sin u$: this is the segment ($y = 2x$), starting at $u = 0$ at $(0, 0)$ and ending at $u = \pi/2$ at $(2, 4)$. $dx = 2\cos u\,du$, $dy = 4\cos u\,du$. Then
>
> $\displaystyle y^2\,dx + x\,dy = 16\sin^2 u\cdot 2\cos u\,du + 2\sin u\cdot 4\cos u\,du = \big(32\sin^2 u\cos u + 8\sin u\cos u\big)\,du ,$
>
> and $\int_0^{\pi/2}$ gives $32\cdot\tfrac13 + 8\cdot\tfrac12 = \tfrac{32}{3} + 4 = \tfrac{44}{3}$, equal to the value $44/3$ from the $t$-parametrization in Worked example 12.3 ✓.

> **Solution 12.13**
>
> The integrand is $y\,dx + x^2\,dy$.
>
> (a) Diagonal: $x = y = t$, $0 \le t \le 1$: $t\,dt + t^2\,dt$, integral $\tfrac12 + \tfrac13 = \tfrac56$.
>
> (b) Right then up: on $y = 0$, integrand $0$; on $x = 1$, $dx = 0$ and the integrand is $1\cdot dy$, $y$ from $0$ to $1$: $1$. Total $1$.
>
> (c) Up then right: on $x = 0$, $dx = 0$ and the integrand is $0\cdot dy = 0$; on $y = 1$, $dy = 0$ and the integrand is $1\,dx$: $1$. Total $1$.
>
> Since $\tfrac56 \ne 1$, the field is *not* path-independent. The closed loop "right, up, then back along the diagonal reversed" gives $1 - \tfrac56 = \tfrac16 \ne 0$. Note that (b) and (c) agree, which illustrates that agreement of some routes proves nothing.

> **Solution 12.14**
>
> On the circle of radius $20$ the field $0.5\langle -y, x\rangle$ is tangent to the circle and has length $0.5\cdot 20 = 10$ N, so $\mathbf{F}\cdot\mathbf{T} = 10$ N.
>
> (a) Length of the lap: $2\pi\cdot 20 = 40\pi$ m. Work: $10\cdot 40\pi = 400\pi \approx 1256.6$ J. Check by parametrizing, $x = 20\cos t$, $y = 20\sin t$: $0.5(x\,dy - y\,dx) = 0.5\cdot 400\,dt = 200\,dt$, and $\int_0^{2\pi} 200\,dt = 400\pi$ ✓.
>
> (b) Half a lap is $20\pi$ m, giving $10\cdot 20\pi = 200\pi$ J. On the diameter along the $x$-axis the wind is $\langle 0, 0.5x\rangle$, perpendicular to the ride, so no work is done. The total is $200\pi \approx 628.3$ J, exactly half of (a).

> **Solution 12.15**
>
> (a) With $x = t\cos t$, $y = t\sin t$: $dx = (\cos t - t\sin t)\,dt$, $dy = (\sin t + t\cos t)\,dt$. Then
>
> $\displaystyle x\,dy - y\,dx = t\cos t(\sin t + t\cos t) - t\sin t(\cos t - t\sin t) = t^2(\cos^2 t + \sin^2 t) = t^2\,dt ,$
>
> and $x^2 + y^2 = t^2$. So $\mathbf{F}\cdot d\mathbf{r} = \dfrac{x\,dy - y\,dx}{x^2 + y^2} = \dfrac{t^2}{t^2}\,dt = dt$, and
>
> $\displaystyle \int_{\pi/6}^{\pi/2} dt = \frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3} .$
>
> (b) Around the circle of radius $R$: $x = R\cos t$, $y = R\sin t$ gives $x\,dy - y\,dx = R^2\,dt$ and $x^2 + y^2 = R^2$, so $\mathbf{F}\cdot d\mathbf{r} = dt$ and the integral is $2\pi$, for $R = 1$ and for $R = 5$ alike.
>
> (c) In every case the integrand equals $d\theta$, the change in the polar angle. The integral measures the total angle swept around the origin by the point as it moves along $C$ (positive counterclockwise): $\pi/3$ for the spiral, $2\pi$ for a full lap. It does not depend on the radius or the shape of the path. This field is undefined at the origin, and curves that circle the origin once give $2\pi$ rather than $0$; Chapter 13 returns to this.

## 12.11 Summary

A **vector field** $\mathbf{F} = \langle M, N\rangle$ attaches a vector to every point of a region of the plane. It is drawn as arrows, and it arises as a gradient, as a force per unit test object, or as a velocity or flow. A **field line** is a curve whose velocity is the field. The fields to recognise on sight are the constant, radial $\langle x, y\rangle$, shrinking radial $\langle x, y\rangle/r^2$, inverse square $c\langle x, y\rangle/r^3$, unit tangential $\langle -y, x\rangle/r$, and rotation $\omega\langle -y, x\rangle$ fields.

The **line integral** of $\mathbf{F}$ along an oriented curve $C$ is the limit of sums $\sum\mathbf{F}\cdot\Delta\mathbf{r}_i$, and for a force field it is the **work**. Its main forms are

$$
\int_C\mathbf{F}\cdot d\mathbf{r} = \int_C M\,dx + N\,dy = \int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt = \int_C\mathbf{F}\cdot\mathbf{T}\,ds .
$$

To compute: parametrize (with the correct range and direction), take differentials, substitute, integrate; split piecewise curves and add. Or reason geometrically: zero when the field is perpendicular to the path (including a gradient on a level curve), $k\times$length when $\mathbf{F}\cdot\mathbf{T} = k$ is constant, and cancellation by symmetry.

What to remember:

- The value does not depend on the parametrization (Theorem 12.1, part 1), and reversing the direction changes the sign (part 2).
- In general the value *does* depend on the path between two points: $176/15$, $44/3$, $8$ and $32$ for the field $\langle y^2, x\rangle$ from $(0, 0)$ to $(2, 4)$.
- A closed-curve integral need not vanish (the swirl gives $2\pi a^2$ around a circle of radius $a$), while for $\langle y, x\rangle$ every route from $(0, 0)$ to $(2, 4)$ gives $8$. Chapter 13 explains which fields behave this way.
- Check direction and $t$-range every time.

## Sources

Official course page: [MIT OpenCourseWare, 18.02SC Multivariable Calculus, Fall 2010](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Notes and problems by Jeremy Orloff, Heidi Burgiel and Arthur Mattuck, as credited in the course files; the 18.02SC solutions refer to Professor Auroux's lectures.

- 18.02 Fall 2007, Lecture 19 (vector fields and line integrals) and Lecture 20 (line integrals for work; the example of a sector; first look at the gradient field and the fundamental theorem), video transcripts.
- 18.02SC Mattuck Notes: Plane vector fields (definition, gradient, force fields, flow and velocity fields; the electrostatic, source and rotation examples).
- 18.02SC Notes: Work and line integrals (Orloff): the working formula, examples on the parabola and the straight line, parametrization independence, reversal.
- 18.02SC Notes: Geometric approach to line integrals (Orloff): the intrinsic formula, the unit circle with the swirl.
- 18.02SC Problems and Solutions: Vector fields; Work and line integrals; Geometric approach to line integrals; Line integrals of vector fields. Exercises 1 and 10 are adapted from these problem sets (field sketching and the level-curve problem), Exercise 6 and Exercise 13 follow the pattern of the line-integrals-of-vector-fields problems, and Worked example 12.4 follows the course's piecewise-path example with new numbers.
- 18.02SC Recitations 39, 40 and 41 (transcripts and videos), and OCW Sessions 56 to 59 (vector fields; work and line integrals; geometric approach; line integrals for work), used for the order of topics and typical problem types.

All numbers in the worked examples and exercises are original unless marked "adapted". Statements marked "Beyond the course" (the cyclist) are author-created.
