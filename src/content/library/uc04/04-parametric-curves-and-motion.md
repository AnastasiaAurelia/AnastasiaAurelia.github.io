## 4.1 Describing a moving point

A ladybug walks along the surface of a car while the car drives down a road. A planet circles the sun. A point on the rim of a bicycle wheel rises, falls and rises again as the wheel rolls. In each case we want to answer questions that a single equation $y = f(x)$ handles badly. How fast is the point moving at this instant? In which direction? How far has it travelled? Where is it fastest and where is it slowest?

The trick that makes all of these questions tractable, and the subject of this chapter, is to stop describing the *shape* of the path and describe the *motion* instead. We introduce a number $t$, which will usually be time, and say where the point is at each value of $t$. Then calculus can be applied to the position itself. Differentiating position gives velocity; differentiating again gives acceleration; integrating speed gives distance travelled. In Lecture 6 of 18.02 the lecturer starts exactly there, with the position vector of a moving point, and in this chapter we follow the course's sequence: lines first (the simplest motion), then general curves, then the cycloid, then derivatives of vector-valued functions, then velocity, arc length, a ladybug riding on a moving car, and finally Kepler's second law of planetary motion, which turns out to be a one-line statement about a derivative of a cross product.

You will need two tools from earlier chapters: the dot product and the cross product of vectors (Chapters 1 and 2), and the equation $ax + by + cz = d$ of a plane with normal vector $\langle a, b, c\rangle$ (Chapter 2). Throughout, a vector is written in bold, $\mathbf{r}$, and its components in angle brackets, $\langle x, y, z\rangle$.

## 4.2 Parametric equations of lines

### The real problem

An equation such as $x + y + z = 1$ describes a plane in space. A line in space needs two such equations (the line where two planes meet), and two equations are awkward: you cannot read off a point on the line, and you cannot say "move along the line at a steady pace". A *parametrization* fixes both defects by describing a point that walks along the line.

### Point plus direction

A line in space is fixed by two pieces of data: one point $P_0 = (x_0, y_0, z_0)$ on it, and one nonzero vector $\mathbf{v} = \langle v_1, v_2, v_3\rangle$ parallel to it, called the **direction vector**. Think of standing at $P_0$ and walking in direction $\mathbf{v}$.

Let $P = (x, y, z)$ be any point of the line. The vector $\overrightarrow{P_0P} = \langle x - x_0, y - y_0, z - z_0\rangle$ lies along the line, so it is parallel to $\mathbf{v}$, which means it is a scalar multiple of $\mathbf{v}$. Call that scalar $t$:

$$
\langle x - x_0,\; y - y_0,\; z - z_0\rangle = t\,\langle v_1, v_2, v_3\rangle .
$$

Moving $\langle x_0, y_0, z_0\rangle$ to the right gives the **parametric equations of the line**:

$$
x = x_0 + t v_1, \qquad y = y_0 + t v_2, \qquad z = z_0 + t v_3 .
$$

The number $t$ is called the **parameter**, and each of $x(t)$, $y(t)$, $z(t)$ is a function of $t$. In vector form, writing $\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle$ for the **position vector** (the arrow from the origin to the moving point),

$$
\mathbf{r}(t) = \mathbf{r}_0 + t\,\mathbf{v}, \qquad \mathbf{r}_0 = \overrightarrow{OP_0}.
$$

When $t = 0$ the point is at $P_0$; when $t = 1$ it is at $P_0 + \mathbf{v}$; when $t = -1$ it is one step *behind* $P_0$. If we think of $t$ as time in seconds, $\mathbf{v}$ is the displacement per second. The course notes (Notes: Parametric equations of lines) make the same point: the parametrization says not only *which* points are on the line but *when* the moving point arrives at each.

> **Worked example 4.1: a line from two points**
>
> Find parametric equations of the line through $P_0 = (1, 2, 3)$ and $P_1 = (2, 5, 8)$.
>
> The course notes give this configuration; here we also check the claims we make about it. The direction can be taken as $\mathbf{v} = \overrightarrow{P_0P_1} = \langle 2 - 1,\; 5 - 2,\; 8 - 3\rangle = \langle 1, 3, 5\rangle$. Using $P_0$ as base point,
>
> $\displaystyle x = 1 + t, \qquad y = 2 + 3t, \qquad z = 3 + 5t .$
>
> Check: at $t = 0$ we are at $(1, 2, 3) = P_0$; at $t = 1$ we are at $(2, 5, 8) = P_1$. So $0 \le t \le 1$ is the *segment* from $P_0$ to $P_1$, and its midpoint is $t = \tfrac12$: $(\tfrac32, \tfrac72, \tfrac{11}{2})$.
>
> The same line has other parametrizations. With direction $2\mathbf{v} = \langle 2, 6, 10\rangle$ we get $x = 1 + 2t$, $y = 2 + 6t$, $z = 3 + 10t$: same points, but the moving point travels twice as fast and reaches $P_1$ at $t = \tfrac12$. With base point $P_1$ and direction $-\mathbf{v}$ we get $x = 2 - t$, $y = 5 - 3t$, $z = 8 - 5t$: the same line traversed backwards. A parametrization is a line *together with a schedule*.

The figure below shows two different schedules on one line. Look at the two rows of dots: each dot marks the position at a whole number of seconds. The slower schedule (direction $\langle 2, 1\rangle$) and the faster one (direction $\langle 4, 2\rangle$) pass through exactly the same points, but the faster one gets to $(9, 6)$ after 2 seconds instead of 4.

<!-- visual:f4-1 -->

### The line as an intersection of two planes

Often a line is given as the common solutions of two plane equations. Then the direction vector and a point must be extracted. A point: pick a convenient value for one coordinate and solve for the other two. A direction: the line lies in both planes, so it is perpendicular to both normal vectors $\mathbf{N}_1$ and $\mathbf{N}_2$, and the cross product $\mathbf{N}_1 \times \mathbf{N}_2$ (Chapter 2) is perpendicular to both. (This requires the normals to be non-parallel; if they are parallel, the planes are parallel or equal and there is no single line.)

> **Worked example 4.2: the line where two planes meet**
>
> Find parametric equations for the intersection of $x + y + z = 1$ and $x + 2y + 3z = 2$.
>
> The normals are $\langle 1, 1, 1\rangle$ and $\langle 1, 2, 3\rangle$. Their cross product is
>
> $\displaystyle \langle 1, 1, 1\rangle \times \langle 1, 2, 3\rangle = \langle 1\cdot 3 - 1\cdot 2,\; 1\cdot 1 - 1\cdot 3,\; 1\cdot 2 - 1\cdot 1\rangle = \langle 1, -2, 1\rangle .$
>
> For a point, set $z = 0$: then $x + y = 1$ and $x + 2y = 2$, so $y = 1$, $x = 0$, giving $P_0 = (0, 1, 0)$. The line is
>
> $\displaystyle x = t, \qquad y = 1 - 2t, \qquad z = t .$
>
> Check in both planes: $t + (1 - 2t) + t = 1$, and $t + 2(1 - 2t) + 3t = 2$. Both hold for every $t$. (This is a problem from the course notes on parametric equations of lines. Any other base point on the line, or any nonzero multiple of $\langle 1, -2, 1\rangle$, is equally correct, since the parametrization is not unique.)

## 4.3 Where a line meets a plane

### The problem

A ray of light, a laser beam or a drone's flight path is a line; a wall or the ground is a plane. Where does the line hit the plane? In 18.02 this is solved by a method that is worth remembering as a general strategy: *parametrize the line, then substitute into the equation of the plane.* The substitution turns a geometry problem into one linear equation in the single unknown $t$.

Take the line $\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{v}$ and the plane $\mathbf{N}\cdot\mathbf{x} = d$, that is $ax + by + cz = d$ with $\mathbf{N} = \langle a, b, c\rangle$. The line point at parameter $t$ lies in the plane exactly when

$$
\mathbf{N}\cdot(\mathbf{r}_0 + t\mathbf{v}) = d \quad\Longleftrightarrow\quad t\,(\mathbf{N}\cdot\mathbf{v}) = d - \mathbf{N}\cdot\mathbf{r}_0 .
$$

Here we used that the dot product distributes over sums and that scalars pull out. This is one linear equation of the form $t\cdot m = k$, and there are three cases.

- If $\mathbf{N}\cdot\mathbf{v} \ne 0$ the line is not parallel to the plane, and there is exactly one solution $t^\ast = (d - \mathbf{N}\cdot\mathbf{r}_0)/(\mathbf{N}\cdot\mathbf{v})$. The intersection is the single point $\mathbf{r}(t^\ast)$.
- If $\mathbf{N}\cdot\mathbf{v} = 0$ and $d - \mathbf{N}\cdot\mathbf{r}_0 \ne 0$ the equation reads $0 = $ nonzero, so there is no solution: the line is parallel to the plane and misses it.
- If $\mathbf{N}\cdot\mathbf{v} = 0$ and $d = \mathbf{N}\cdot\mathbf{r}_0$ the equation reads $0 = 0$: every $t$ works, and the line lies inside the plane.

The condition $\mathbf{N}\cdot\mathbf{v} = 0$ has a clear meaning: the direction of travel is perpendicular to the normal, so the line is parallel to the plane.

> **Worked example 4.3: a line hitting a plane**
>
> Find where the line $x = 2 + t$, $y = 1 - 2t$, $z = 3t$ meets the plane $2x + y - z = 7$.
>
> Substitute: $2(2 + t) + (1 - 2t) - 3t = 7$. Expand: $4 + 2t + 1 - 2t - 3t = 5 - 3t = 7$, so $t = -\tfrac23$.
>
> Then $x = 2 - \tfrac23 = \tfrac43$, $y = 1 + \tfrac43 = \tfrac73$, $z = -2$. The intersection point is $(\tfrac43, \tfrac73, -2)$.
>
> Check in the plane: $2\cdot\tfrac43 + \tfrac73 - (-2) = \tfrac83 + \tfrac73 + 2 = 5 + 2 = 7$. The check with the formula: $\mathbf{N} = \langle 2, 1, -1\rangle$, $\mathbf{v} = \langle 1, -2, 3\rangle$, $\mathbf{N}\cdot\mathbf{v} = 2 - 2 - 3 = -3$, and $d - \mathbf{N}\cdot\mathbf{r}_0 = 7 - (4 + 1 - 0) = 2$, so $t^\ast = 2/(-3) = -\tfrac23$. The negative sign says the point is *behind* the base point $(2, 1, 0)$ on the schedule.

<!-- visual:f4-2 -->

In the figure, the line is drawn as a thick arrow with tick marks for $t = -1, 0, 1$, and the plane as a translucent sheet. The marked dot is the crossing; notice that it lies at a negative parameter, between the ticks $t = -1$ and $t = 0$.

> **Warning: the parallel cases.** For the plane $x + y - 2z = 3$ and the line with direction $\mathbf{v} = \langle 1, 1, 1\rangle$ we get $\mathbf{N}\cdot\mathbf{v} = 1 + 1 - 2 = 0$. Through the base point $(1, 0, 0)$ we have $\mathbf{N}\cdot\mathbf{r}_0 = 1 \ne 3$: no intersection. Through $(1, 2, 0)$ we have $\mathbf{N}\cdot\mathbf{r}_0 = 3$: the line lies in the plane. A solver that divides by $\mathbf{N}\cdot\mathbf{v}$ without checking would produce nonsense.

## 4.4 General parametric curves

### From lines to curves

A line is the motion with constant velocity. Everything else, from a thrown ball to a planet, needs functions $x(t)$, $y(t)$ (and $z(t)$ in space) that are not just linear in $t$. The idea is unchanged: a **parametric curve** is the path traced by a point whose coordinates are given as functions of a parameter $t$,

$$
x = x(t), \qquad y = y(t), \qquad z = z(t),
$$

and the **position vector** $\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle$ is the arrow from the origin to the moving point. The parameter often means time but need not: sometimes it is an angle, sometimes it has no physical meaning at all.

> **Key idea: the path is not the parametrization.** A *curve* is a set of points in the plane or in space. A *parametrization* is a function $\mathbf{r}(t)$ that traces it. One curve has many parametrizations; they differ in speed, direction, starting point and in how many times a point is passed.

The standard examples from the course notes (Notes: Parametric Curves) are below.

### Projectile

A rocket fired from the origin with initial velocity components $v_{0,x}$ and $v_{0,y}$, under gravitational acceleration $g$ pointing downward, follows

$$
x(t) = v_{0,x}\,t, \qquad y(t) = -\tfrac12 g t^2 + v_{0,y}\,t .
$$

This is the parabola of elementary physics, but now the formulas tell us when the rocket is where. We use them as a running example below.

### Circles and ellipses

The curve $x(t) = a\cos t$, $y(t) = a\sin t$ satisfies $x^2 + y^2 = a^2\cos^2 t + a^2\sin^2 t = a^2$, so it lies on the circle of radius $a$ centred at the origin. The equation $x^2 + y^2 = a^2$ involves no parameter; the course notes call it the **symmetric form** (we will call it the *eliminated* or *Cartesian* form). It tells you the path but forgets the schedule.

The schedule really matters. The parametrization $x = a\cos 3t$, $y = a\sin 3t$ lies on the very same circle, but the point goes around three times as fast. After $t = 1$ the first has turned through 1 radian and the second through 3 radians. Neither is "the" circle; both are ways to traverse it.

Stretching the two coordinates differently gives an ellipse. With $a, b > 0$,

$$
x(t) = a\cos t, \qquad y(t) = b\sin t \quad\Longrightarrow\quad \frac{x^2}{a^2} + \frac{y^2}{b^2} = \cos^2 t + \sin^2 t = 1 .
$$

(The printed notes write $y = b\cos t$ in the ellipse line, which would give a segment, not an ellipse; the symmetric form they state, $x^2/a^2 + y^2/b^2 = 1$, requires $b\sin t$, which is what we use.)

### When the eliminated form loses information

Eliminating $t$ can *throw away* information about which part of the curve is traced. The notes' second example is $x = 3\cos^2 t$, $y = 3\sin^2 t$. Adding, $x + y = 3\cos^2 t + 3\sin^2 t = 3$: the point lies on a line. But $x$ and $y$ are never negative, so only the piece of that line in the first quadrant, from $(3, 0)$ to $(0, 3)$, can be visited, and the moving point goes back and forth: at $t = 0$ it is at $(3, 0)$, at $t = \pi/2$ at $(0, 3)$, at $t = \pi$ back at $(3, 0)$. The line $x + y = 3$ has infinite length; the actual motion covers only a segment, repeatedly.

<!-- visual:f4-3 -->

The figure has three panels. On the left and in the middle, the same circle with dots at $t = 0, 0.5, 1, 1.5, 2$ for the two parametrizations; notice that the dots are evenly spaced on the circle in both panels, but with different spacing, so the second moves faster. On the right, the segment traced by $x = 3\cos^2 t$, $y = 3\sin^2 t$, with the dots bouncing between the two ends.

### The helix

In space, $\mathbf{r}(t) = \langle \cos t, \sin t, at\rangle$ with a constant $a > 0$ winds around the $z$-axis: the first two coordinates trace a circle in the $xy$-plane, while the third rises steadily by $2\pi a$ for each turn. It is the shape of a spring or of a spiral staircase. No single function $y = f(x)$ describes it, but one vector function does.

### Worked example: parametrizing an ellipse traversed clockwise

> **Worked example 4.4: choosing the starting point and the direction**
>
> Parametrize the ellipse $x^2/4 + y^2/9 = 1$ so that the point starts at its top $(0, 3)$, moves *clockwise*, and completes one revolution in 8 seconds.
>
> Start from the standard parametrization $\langle 2\cos u,\; 3\sin u\rangle$. It starts at $(2, 0)$ and goes counterclockwise as $u$ increases. We want the top and clockwise. Swapping the roles of sine and cosine puts the start at the top: $\langle 2\sin u,\; 3\cos u\rangle$ starts at $(0, 3)$ for $u = 0$; at $u = \pi/2$ it is at $(2, 0)$, to the *right* of the top, so the motion is already clockwise. To make one revolution in 8 seconds we need $u$ to increase by $2\pi$ while $t$ increases by 8, i.e. $u = (2\pi/8)\,t = \pi t/4$. Therefore
>
> $\displaystyle x(t) = 2\sin\!\Big(\frac{\pi t}{4}\Big), \qquad y(t) = 3\cos\!\Big(\frac{\pi t}{4}\Big), \qquad 0 \le t \le 8 .$
>
> Check: $t = 0$ gives $(0, 3)$; $t = 2$ gives $(2, 0)$; $t = 4$ gives $(0, -3)$; $t = 8$ is back at $(0, 3)$; and $x^2/4 + y^2/9 = \sin^2 + \cos^2 = 1$ throughout.

## 4.5 The cycloid

### The problem

Roll a wheel along the ground and watch a speck of paint on its rim. The speck rises, falls, touches the ground, and rises again. Is there a formula for where the speck is after the wheel has turned through an angle $\theta$? The resulting curve is called the **cycloid**. It has no simple equation $y = f(x)$ (the eliminated form is awkward), and the course says to use it in parametric form only.

### Deriving the parametrization

Let the wheel have radius $a$ and roll without slipping along the $x$-axis. We follow the point $P$ that starts at the origin. The natural parameter is $\theta$, the angle through which the wheel has turned. The strategy, from the course notes, is to split the motion into two simpler ones: the **translation** of the wheel's centre $C$, and the **rotation** of $P$ about $C$. Vectors let us add the two:

$$
\overrightarrow{OP} = \overrightarrow{OC} + \overrightarrow{CP}.
$$

**The centre.** Rolling without slipping means that the arc of the rim that has touched the ground equals the distance rolled. After turning through $\theta$ radians that arc has length $a\theta$, so the wheel has moved $a\theta$ to the right. The centre stays at height $a$:

$$
\overrightarrow{OC} = \langle a\theta,\; a\rangle .
$$

**The point relative to the centre.** At $\theta = 0$ the point $P$ is directly *below* $C$, at $C + \langle 0, -a\rangle$. The wheel rotates clockwise as it rolls to the right, so after turning through $\theta$ the arrow $\overrightarrow{CP}$ has been rotated clockwise by $\theta$ from pointing straight down. Straight down is the direction $\langle 0, -1\rangle$; rotating a vector clockwise through $\theta$ sends $\langle 0, -1\rangle$ to $\langle -\sin\theta, -\cos\theta\rangle$. (Check at $\theta = \pi/2$: the point is level with the centre, on its *left*, at $\langle -1, 0\rangle$, which is right: for a wheel rolling right, the point that was at the bottom has come up on the trailing side.) Thus

$$
\overrightarrow{CP} = \langle -a\sin\theta,\; -a\cos\theta\rangle .
$$

Adding,

$$
\mathbf{r}(\theta) = \langle a\theta - a\sin\theta,\; a - a\cos\theta\rangle, \qquad x(\theta) = a(\theta - \sin\theta),\quad y(\theta) = a(1 - \cos\theta).
$$

> **Worked example 4.5: three points of a cycloid**
>
> A wheel has radius $a = 2$. Find the point $P$ at $\theta = \pi/2$, $\pi$ and $2\pi$.
>
> At $\theta = \pi/2$: $x = 2(\pi/2 - 1) = \pi - 2 \approx 1.142$ and $y = 2(1 - 0) = 2$. At $\theta = \pi$: $x = 2(\pi - 0) = 2\pi \approx 6.283$ and $y = 2(1 - (-1)) = 4$, the top of the arch, at height $2a = 4$. At $\theta = 2\pi$: $x = 2(2\pi - 0) = 4\pi \approx 12.566$ and $y = 2(1 - 1) = 0$: back on the ground after one revolution, $2\pi a = 4\pi$ to the right of the start.

The point to notice is that the arch is $2\pi a$ wide and $2a$ tall, and that its endpoints touch the ground. At those endpoints the shape is a sharp corner; we examine that in Section 4.7 once we have velocity.

<!-- visual:i4-1 -->

In the interactive, drag the angle $\theta$ and watch the wheel roll. The dot on the rim traces the cycloid; the arrow at the dot is the velocity (introduced in Section 4.7). Notice that at $\theta = 0$ and $\theta = 2\pi$ the dot is on the ground, and the arrow shrinks to nothing.

## 4.6 Differentiating vector-valued functions

### The real problem

A position vector $\mathbf{r}(t)$ changes as $t$ changes, and we want its *rate of change*: how fast and in which direction the point is moving. For a number-valued function $f(t)$ the derivative is the limit of the difference quotient $(f(t+h) - f(t))/h$. The only new ingredient is that the numerator is now a vector, the *displacement* $\mathbf{r}(t+h) - \mathbf{r}(t)$ between two nearby positions. Dividing a vector by the number $h$ is allowed, so the same definition works.

### Definition and the componentwise rule

> **Definition (derivative of a vector function).** If $\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle$, then
>
> $\displaystyle \mathbf{r}'(t) = \frac{d\mathbf{r}}{dt} = \lim_{h\to 0}\frac{\mathbf{r}(t+h) - \mathbf{r}(t)}{h},$
>
> when the limit exists.

Why can this be computed one component at a time? A vector approaches a limit exactly when each of its components does. The reason is that each component is at most the length, $|w_i|\le|\mathbf{w}|$, while the length is at most the sum of the component sizes, $|\mathbf{w}|\le|w_1| + |w_2| + |w_3|$. So the vector $\mathbf{w}$ (here, the difference between the quotient and its proposed limit) is small exactly when all its components are small. The $x$-component of the difference quotient is $(x(t+h) - x(t))/h$, whose limit is $x'(t)$, and similarly for $y$ and $z$. Therefore

$$
\mathbf{r}'(t) = \langle x'(t),\; y'(t),\; z'(t)\rangle .
$$

The lecture states this as "the basic rule": you differentiate a vector by differentiating each component (18.02, Lecture 6). The second derivative $\mathbf{r}''(t)$ is the derivative of $\mathbf{r}'(t)$, again component by component.

Numerical sanity check. Let $\mathbf{r}(t) = \langle t^2, t^3\rangle$. The rule gives $\mathbf{r}'(1) = \langle 2, 3\rangle$. With $h = 0.001$, the difference quotient is $\big\langle (1.001^2 - 1)/0.001,\; (1.001^3 - 1)/0.001\big\rangle = \langle 2.001,\; 3.003001\rangle$, close to $\langle 2, 3\rangle$ as it should be.

Geometrically, $\mathbf{r}(t+h) - \mathbf{r}(t)$ is the chord from one point of the curve to a nearby one. Dividing by $h$ rescales the chord, and as $h \to 0$ the chord swings round into the direction of the tangent line. So $\mathbf{r}'(t)$ is a vector that, when it is not zero, points along the **tangent line** to the curve.

### Sums, scalar multiples and the product rules

The usual rules carry over because they hold in every component:

$$
(\mathbf{r} + \mathbf{s})' = \mathbf{r}' + \mathbf{s}', \qquad (c\,\mathbf{r})' = c\,\mathbf{r}' \ (c \text{ constant}), \qquad (f\,\mathbf{r})' = f'\,\mathbf{r} + f\,\mathbf{r}' \ (f \text{ a number-valued function}).
$$

The two products of vectors we know, the dot product and the cross product, both obey a product rule. The statements come from Mattuck's notes on Kepler's second law (18.02SC) and from Lecture 6.

> **Theorem 4.1 (product rules)**
>
> If $\mathbf{r}(t)$ and $\mathbf{s}(t)$ are differentiable vector functions, then
>
> $\displaystyle \frac{d}{dt}(\mathbf{r}\cdot\mathbf{s}) = \mathbf{r}'\cdot\mathbf{s} + \mathbf{r}\cdot\mathbf{s}', \qquad \frac{d}{dt}(\mathbf{r}\times\mathbf{s}) = \mathbf{r}'\times\mathbf{s} + \mathbf{r}\times\mathbf{s}' .$

In the cross-product rule the *order* matters: $\mathbf{r}$ stays on the left and $\mathbf{s}$ on the right in every term, because $\mathbf{a}\times\mathbf{b} = -\mathbf{b}\times\mathbf{a}$. Writing $\mathbf{s}'\times\mathbf{r}$ instead of $\mathbf{r}\times\mathbf{s}'$ would give the wrong sign. The lecture singles out exactly this as the one thing to watch.

**Proof for the dot product (planar case; the spatial case adds a third term in the same way).** Let $\mathbf{r} = \langle x_1, y_1\rangle$ and $\mathbf{s} = \langle x_2, y_2\rangle$. Then $\mathbf{r}\cdot\mathbf{s} = x_1x_2 + y_1y_2$, and the ordinary product rule for numbers gives

$$
\begin{aligned}
(x_1x_2 + y_1y_2)' &= x_1'x_2 + x_1x_2' + y_1'y_2 + y_1y_2' \\
&= (x_1'x_2 + y_1'y_2) + (x_1x_2' + y_1y_2') \\
&= \mathbf{r}'\cdot\mathbf{s} + \mathbf{r}\cdot\mathbf{s}' .
\end{aligned}
$$

**Proof for the cross product, without components.** Increase $t$ by $\Delta t$; then $\mathbf{r}$ changes by $\Delta\mathbf{r}$ and $\mathbf{s}$ by $\Delta\mathbf{s}$. The cross product is distributive over sums, so

$$
\Delta(\mathbf{r}\times\mathbf{s}) = (\mathbf{r}+\Delta\mathbf{r})\times(\mathbf{s}+\Delta\mathbf{s}) - \mathbf{r}\times\mathbf{s} = \Delta\mathbf{r}\times\mathbf{s} + \mathbf{r}\times\Delta\mathbf{s} + \Delta\mathbf{r}\times\Delta\mathbf{s}.
$$

Divide by $\Delta t$:

$$
\frac{\Delta(\mathbf{r}\times\mathbf{s})}{\Delta t} = \frac{\Delta\mathbf{r}}{\Delta t}\times\mathbf{s} + \mathbf{r}\times\frac{\Delta\mathbf{s}}{\Delta t} + \frac{\Delta\mathbf{r}}{\Delta t}\times\Delta\mathbf{s}.
$$

Let $\Delta t \to 0$. The difference quotients tend to $\mathbf{r}'$ and $\mathbf{s}'$, and $\Delta\mathbf{s} \to \mathbf{0}$ because a differentiable function is continuous, so the last term tends to $\mathbf{r}'\times\mathbf{0} = \mathbf{0}$. What remains is the claimed rule. The dot-product rule follows from the same argument with dots in place of crosses. ∎

> **Worked example 4.6: both product rules on one pair**
>
> Let $\mathbf{r}(t) = \langle t, t^2, 1\rangle$ and $\mathbf{s}(t) = \langle t^2, 1, t\rangle$. Then $\mathbf{r}' = \langle 1, 2t, 0\rangle$ and $\mathbf{s}' = \langle 2t, 0, 1\rangle$.
>
> *Dot product, directly.* $\mathbf{r}\cdot\mathbf{s} = t^3 + t^2 + t$, whose derivative is $3t^2 + 2t + 1$.
>
> *Dot product, by the rule.* $\mathbf{r}'\cdot\mathbf{s} = t^2 + 2t + 0 = t^2 + 2t$ and $\mathbf{r}\cdot\mathbf{s}' = 2t^2 + 0 + 1 = 2t^2 + 1$. The sum is $3t^2 + 2t + 1$. They agree.
>
> *Cross product, directly.* $\mathbf{r}\times\mathbf{s} = \langle t^2\cdot t - 1\cdot 1,\; 1\cdot t^2 - t\cdot t,\; t\cdot 1 - t^2\cdot t^2\rangle = \langle t^3 - 1,\; 0,\; t - t^4\rangle$, whose derivative is $\langle 3t^2,\; 0,\; 1 - 4t^3\rangle$.
>
> *Cross product, by the rule.* $\mathbf{r}'\times\mathbf{s} = \langle 1, 2t, 0\rangle\times\langle t^2, 1, t\rangle = \langle 2t^2,\; -t,\; 1 - 2t^3\rangle$ and $\mathbf{r}\times\mathbf{s}' = \langle t, t^2, 1\rangle\times\langle 2t, 0, 1\rangle = \langle t^2,\; t,\; -2t^3\rangle$. The sum is $\langle 3t^2, 0, 1 - 4t^3\rangle$. They agree.

### Two consequences used again and again

**Constant length means perpendicular.** Since $\mathbf{r}\cdot\mathbf{r} = |\mathbf{r}|^2$, the dot-product rule gives

$$
\frac{d}{dt}|\mathbf{r}|^2 = \mathbf{r}'\cdot\mathbf{r} + \mathbf{r}\cdot\mathbf{r}' = 2\,\mathbf{r}\cdot\mathbf{r}' .
$$

If a point stays at a constant distance from the origin, $|\mathbf{r}|^2$ is constant, its derivative is $0$, and so $\mathbf{r}\cdot\mathbf{r}' = 0$: the velocity is perpendicular to the position. For the circle $\mathbf{r} = \langle\cos t, \sin t\rangle$ we have $\mathbf{r}' = \langle -\sin t, \cos t\rangle$ and $\mathbf{r}\cdot\mathbf{r}' = -\cos t\sin t + \sin t\cos t = 0$, as promised. The course's Practice Exam 1 asks exactly this about a vector of constant length, and Lecture 7 works through it.

**Cross a vector with itself and you get zero.** $\mathbf{v}\times\mathbf{v} = \mathbf{0}$ for any $\mathbf{v}$, because the parallelogram spanned by two copies of the same vector is flat. This kills a term in Kepler's law in Section 4.10.

> **Warning: the derivative of the length is not the length of the derivative.** In general $\dfrac{d}{dt}|\mathbf{r}| \neq \left|\dfrac{d\mathbf{r}}{dt}\right|$. For the circle $\mathbf{r} = \langle\cos t,\sin t\rangle$ the left side is $\frac{d}{dt}(1) = 0$ while the right side is $|\langle -\sin t, \cos t\rangle| = 1$. The lecture warns that confusing the two is a serious error: the quantity $|\mathbf{r}'|$ is the *speed*, whereas $|\mathbf{r}|'$ is the rate at which the distance from the origin changes, a different and much less useful number.

## 4.7 Velocity, acceleration and speed

### Definitions

When the parameter is time, the derivatives of the position vector have physical names.

| Quantity | Symbol and formula | Components in the plane |
|---|---|---|
| Velocity | $\mathbf{v}(t) = \dfrac{d\mathbf{r}}{dt}$ | $\langle x', y'\rangle$ |
| Speed | $\lvert\mathbf{v}\rvert = \left\lvert\dfrac{d\mathbf{r}}{dt}\right\rvert$ | $\sqrt{(x')^2 + (y')^2}$ |
| Acceleration | $\mathbf{a}(t) = \dfrac{d\mathbf{v}}{dt} = \dfrac{d^2\mathbf{r}}{dt^2}$ | $\langle x'', y''\rangle$ |
| Unit tangent | $\mathbf{T} = \dfrac{\mathbf{v}}{\lvert\mathbf{v}\rvert}$ (when $\mathbf{v}\neq\mathbf{0}$) | a unit vector along $\mathbf{v}$ |

Velocity has both size and direction. Its direction is tangent to the curve; its length, the speed, is how many units of distance per unit of time the point covers. Speed is a number, velocity is a vector. A car's speedometer reports the first; a GPS that also knows your heading reports the second. In space, add $z'$ and $z''$ to the list. The course notes (Notes: Velocity, speed and arc length) call the same data the "notation summary".

Dividing the velocity by its length leaves a vector of length $1$ pointing the same way, the **unit tangent vector** $\mathbf{T}$. Equivalently,

$$
\mathbf{v} = |\mathbf{v}|\,\mathbf{T}: \quad\text{velocity = (speed) times (direction of motion).}
$$

When the parameter is not time, say the angle $\theta$ of the cycloid, the course "abuses the language" and still calls $d\mathbf{r}/d\theta$ the velocity, or more precisely the *tangent vector*.

### Acceleration is not the rate of change of speed

The lecture is explicit that acceleration in the course is the derivative of the *vector* $\mathbf{v}$. Even if the length of $\mathbf{v}$ never changes, the vector $\mathbf{v}$ can still turn, and turning is acceleration: it is the sideways push you feel in a tight bend at constant speed on the motorway. Only for motion along a straight line do the two notions agree: then $\mathbf{a}$ points along the line, and its signed length is the rate of change of the speed (as long as the point does not turn back).

> **Worked example 4.7: a point on a circle**
>
> A point moves on the circle of radius $R$ with angular rate $\omega$: $\mathbf{r}(t) = \langle R\cos\omega t,\; R\sin\omega t\rangle$. Then
>
> $\displaystyle \mathbf{v} = \langle -R\omega\sin\omega t,\; R\omega\cos\omega t\rangle, \qquad |\mathbf{v}| = R\omega\sqrt{\sin^2\omega t + \cos^2\omega t} = R\omega,$
>
> $\displaystyle \mathbf{a} = \langle -R\omega^2\cos\omega t,\; -R\omega^2\sin\omega t\rangle = -\omega^2\,\mathbf{r}.$
>
> The speed is constant, yet $\mathbf{a}\neq\mathbf{0}$: it points from the moving point towards the centre and has length $R\omega^2$. For $R = 1$ and one lap in $3$ seconds, $\omega = 2\pi/3$; the speed is $2\pi/3 \approx 2.094$, and after the whole lap the *average velocity* is the zero vector (displacement $\mathbf{0}$ divided by $3$ seconds), while the *average speed* is distance over time, $2\pi/3$. This is the example in the course notes: average velocity is a vector, average speed is a number, and they can differ completely.

### A projectile

The rocket of Section 4.4 has $\mathbf{r}(t) = \langle v_{0,x}t,\; -\tfrac12 gt^2 + v_{0,y}t\rangle$. Differentiating, $\mathbf{v} = \langle v_{0,x},\; -gt + v_{0,y}\rangle$ and $\mathbf{a} = \langle 0, -g\rangle$: constant, pointing down. That is Newton's picture of a projectile, recovered from the formulas. Take $\mathbf{r}(t) = \langle 6t,\; -5t^2 + 12t\rangle$ (so $g = 10$, $v_{0,x} = 6$, $v_{0,y} = 12$). Then $\mathbf{v}(t) = \langle 6,\; 12 - 10t\rangle$ and the launch speed is $\sqrt{36 + 144} = 6\sqrt5 \approx 13.42$. The vertical velocity vanishes at $t = 1.2$; there $\mathbf{v} = \langle 6, 0\rangle$, the top of the flight, where the speed $6$ is the *smallest* of the whole flight.

### The cycloid: velocity, speed and the cusp

Take the wheel of radius $a = 1$ and use the angle as parameter: $\mathbf{r}(\theta) = \langle\theta - \sin\theta,\; 1 - \cos\theta\rangle$. Then

$$
\mathbf{v}(\theta) = \langle 1 - \cos\theta,\; \sin\theta\rangle, \qquad \mathbf{a}(\theta) = \langle\sin\theta,\; \cos\theta\rangle.
$$

The speed is $|\mathbf{v}| = \sqrt{(1-\cos\theta)^2 + \sin^2\theta} = \sqrt{2 - 2\cos\theta}$, because $\cos^2\theta + \sin^2\theta = 1$ removes the squares. Since $1 - \cos\theta = 2\sin^2(\theta/2)$, the speed can be written as $2|\sin(\theta/2)|$. It is largest, equal to $2$, at $\theta = \pi$ (the top of the arch, where the point moves at the wheel's forward speed $1$ *plus* its rotational speed $1$) and equal to $0$ at $\theta = 0, 2\pi$, when the point is on the ground. Both facts are in Lecture 6; the explanation in terms of two speeds adding is revisited in Section 4.9.

> **Worked example 4.8: a faster cycloid in real time**
>
> A wheel of radius $a = 2$ turns half a revolution per second, so $\theta = \pi t$. The position is $\mathbf{r}(t) = \langle 2(\pi t - \sin\pi t),\; 2(1 - \cos\pi t)\rangle$. By the chain rule (each $\theta$-derivative picks up a factor $\pi$),
>
> $\displaystyle \mathbf{v}(t) = \langle 2\pi(1 - \cos\pi t),\; 2\pi\sin\pi t\rangle, \qquad \mathbf{a}(t) = \langle 2\pi^2\sin\pi t,\; 2\pi^2\cos\pi t\rangle .$
>
> The speed is $2\pi\sqrt{2 - 2\cos\pi t} = 4\pi|\sin(\pi t/2)|$. At $t = 1$ (the top of the arch) the speed is $4\pi \approx 12.57$, which is $\omega a$ for the centre plus $\omega a$ for the rotation, $2\pi + 2\pi$. At $t = 0$ it is $0$, and the acceleration is $\mathbf{a}(0) = \langle 0, 2\pi^2\rangle \approx \langle 0, 19.74\rangle$, straight up. A body that is momentarily at rest but accelerating upwards is about to move up: the point has just come down and is turning round.

### The cusp

The course devotes a short note (Notes: Cusp on the cycloid) to the points where the arch touches the ground. For $a = 1$ the slope of the curve is

$$
\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta} = \frac{\sin\theta}{1 - \cos\theta}.
$$

At $\theta = 0$ this is $0/0$. The notes use L'Hôpital's rule, which leads to $\cos\theta/\sin\theta$ with no limit. We can see the answer faster with half angles: $\sin\theta = 2\sin(\theta/2)\cos(\theta/2)$ and $1 - \cos\theta = 2\sin^2(\theta/2)$, so for $\theta$ near $0$ but not equal to it,

$$
\frac{dy}{dx} = \frac{2\sin(\theta/2)\cos(\theta/2)}{2\sin^2(\theta/2)} = \cot(\theta/2).
$$

As $\theta \to 0^+$ this tends to $+\infty$, and as $\theta \to 0^-$ it tends to $-\infty$: the curve comes down to the ground *vertically* from the left (slope $-\infty$) and leaves vertically upward to the right (slope $+\infty$). The graph has a sharp point, a **cusp**.

The velocity explains why this is physically possible. At $\theta = 0$ both $dx/d\theta = 1 - \cos 0 = 0$ and $dy/d\theta = \sin 0 = 0$, so $\mathbf{v} = \mathbf{0}$. A point cannot reverse from moving down to moving up without passing through a moment of zero vertical velocity, and here the horizontal velocity is zero as well. The unit tangent shows the reversal exactly: with $\mathbf{v} = \langle 2\sin^2(\theta/2),\; 2\sin(\theta/2)\cos(\theta/2)\rangle$,

$$
\mathbf{T} = \frac{\mathbf{v}}{|\mathbf{v}|} = \frac{\sin(\theta/2)}{|\sin(\theta/2)|}\,\langle\sin(\theta/2),\; \cos(\theta/2)\rangle .
$$

For small $\theta > 0$ this is $\approx\langle 0, 1\rangle$ (moving up); for small $\theta < 0$ it is $\approx\langle 0, -1\rangle$ (moving down). Near the cusp, using $\theta - \sin\theta \approx \theta^3/6$ and $1 - \cos\theta \approx \theta^2/2$ one finds $\theta \approx (6x)^{1/3}$ and hence $y \approx \tfrac12(6|x|)^{2/3}$ on both sides of the cusp, a curve whose height grows like $|x|^{2/3}$: much steeper than a parabola and with a vertical tangent, which is the mathematical signature of a cusp.

> **Warning: zero velocity does not by itself mean a cusp.** A cusp needs the velocity to vanish *and the direction of the tangent to reverse*. The curve $\mathbf{r}(t) = \langle t^3, t^3\rangle$ has $\mathbf{v}(0) = \mathbf{0}$ too, but it just runs along the line $y = x$ at a varying pace; its unit tangent is $\langle 1,1\rangle/\sqrt2$ on both sides of $t = 0$. Exercise 17 compares the two behaviours.

## 4.8 Arc length

### The real problem

How far has the point travelled? A car's odometer adds up small distances; mathematically it integrates the speed. The distance measured *along the curve* is called the **arc length** and written $s$ (the lecture says it is "the usual notation"). It is not the straight-line distance between the endpoints: a point that runs around a circle and ends where it began has covered a positive distance with zero displacement.

### Speed is the rate of change of arc length

Pick a short time step $\Delta t$ and let $\Delta\mathbf{r} = \mathbf{r}(t+\Delta t) - \mathbf{r}(t)$ be the displacement, $\Delta s$ the length of the curve between the two positions. The segment is almost straight, so the curve length is almost the chord length: $\Delta s \approx |\Delta\mathbf{r}|$. In the plane $|\Delta\mathbf{r}| = \sqrt{(\Delta x)^2 + (\Delta y)^2}$, and dividing by $\Delta t$,

$$
\frac{\Delta s}{\Delta t} \approx \sqrt{\Big(\frac{\Delta x}{\Delta t}\Big)^2 + \Big(\frac{\Delta y}{\Delta t}\Big)^2}.
$$

As $\Delta t\to 0$ the approximation becomes an equality (the notes make exactly this argument), giving

$$
\frac{ds}{dt} = \left|\frac{d\mathbf{r}}{dt}\right| = |\mathbf{v}| = \sqrt{\Big(\frac{dx}{dt}\Big)^2 + \Big(\frac{dy}{dt}\Big)^2}\quad\Big(+\Big(\frac{dz}{dt}\Big)^2\text{ in space}\Big).
$$

A student in the lecture asked whether $\Delta\mathbf{r}$ is exactly tangent to the curve; the answer given was no, only approximately, and neither is its length exactly $\Delta s$, but zooming in makes the curve look like a straight line, so the error disappears in the limit. That is the honest status of the argument: a limit of approximations that improve as $\Delta t$ shrinks.

Integrating the rate of change gives the distance:

> **Key idea: arc length.** The distance travelled along the path of $\mathbf{r}(t)$ from $t = t_0$ to $t = t_1$ (the length of the path, when no part of it is traced twice) is
>
> $\displaystyle L = \int_{t_0}^{t_1}\frac{ds}{dt}\,dt = \int_{t_0}^{t_1}|\mathbf{v}(t)|\,dt = \int_{t_0}^{t_1}\sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2}\;dt .$

Two remarks. First, it is the *speed*, a non-negative number, that is integrated, not the velocity. A point that runs back and forth along a segment accumulates distance in both directions. (In the lecture the arc length is allowed to run backwards if you wish to count it so, but the *total distance travelled* is always the integral of the speed.) Take $\mathbf{r}(t) = \langle 3\sin t, 0\rangle$ for $0\le t\le 2\pi$: the point returns to its start, the net displacement is $\mathbf{0}$, and the distance travelled is $\int_0^{2\pi}3|\cos t|\,dt = 12$, the segment from $-3$ to $3$ covered twice. Second, the integral is the *distance travelled*; it equals the length of the curve itself when the point traces the curve exactly once, without backtracking. Under that condition the answer does not depend on the schedule. If $t = \varphi(\tau)$ with $\varphi$ increasing, the chain rule gives $\big|\tfrac{d\mathbf{r}}{d\tau}\big| = \big|\tfrac{d\mathbf{r}}{dt}\big|\,\varphi'(\tau)$, and the substitution $t = \varphi(\tau)$ turns $\int|\tfrac{d\mathbf{r}}{d\tau}|\,d\tau$ back into $\int|\tfrac{d\mathbf{r}}{dt}|\,dt$: a faster pace means a shorter time interval, and the two effects cancel. Without that condition the integral can change. The circle $\langle\cos 3t, \sin 3t\rangle$ for $0\le t\le 2\pi$ goes round three times, and its speed integral is $6\pi$, not the circumference $2\pi$.

If you define $s(t) = \int_{t_0}^{t}|\mathbf{v}|\,d\tau$ to be the arc length from a chosen reference point, and the velocity is never zero, then $s$ increases strictly with $t$, so each value of $s$ corresponds to exactly one time, and $\mathbf{r}$ can be viewed as a function of $s$. The chain rule gives $\dfrac{d\mathbf{r}}{dt} = \dfrac{d\mathbf{r}}{ds}\dfrac{ds}{dt}$, and comparing with $\mathbf{v} = |\mathbf{v}|\mathbf{T} = \dfrac{ds}{dt}\mathbf{T}$ shows

$$
\frac{d\mathbf{r}}{ds} = \mathbf{T}.
$$

In words: moving a small distance $\Delta s$ along the curve changes the position by about $\mathbf{T}\,\Delta s$, a step of length $\Delta s$ in the direction of the tangent.

### Why the integral is not always easy

The integrand contains a square root, and square roots rarely integrate to nice closed forms. Lecture 6 says so openly for one arch of the cycloid and defers the answer. The next two examples show a case that needs a standard but non-obvious antiderivative, and a case where a trigonometric identity rescues us.

> **Worked example 4.9: the length of a projectile's flight**
>
> The rocket $\mathbf{r}(t) = \langle 6t,\; -5t^2 + 12t\rangle$ of Section 4.7 flies from $t = 0$ to its peak at $t = 1.2$. Its speed is $\sqrt{36 + (12 - 10t)^2}$, so
>
> $\displaystyle L = \int_0^{1.2}\sqrt{36 + (12 - 10t)^2}\,dt .$
>
> Substitute $u = 12 - 10t$. Then $du = -10\,dt$, and $t = 0, 1.2$ correspond to $u = 12, 0$. Reversing the limits absorbs the minus sign:
>
> $\displaystyle L = \frac{1}{10}\int_0^{12}\sqrt{u^2 + 36}\,du .$
>
> An antiderivative is $F(u) = \tfrac{u}{2}\sqrt{u^2 + 36} + 18\ln\!\big(u + \sqrt{u^2 + 36}\big)$. To check it, differentiate: the first term gives $\tfrac12\sqrt{u^2+36} + \dfrac{u^2}{2\sqrt{u^2+36}}$ and the second gives $\dfrac{18}{\sqrt{u^2+36}}$. Since $18 = 36/2$, the three pieces add up to $\tfrac12\sqrt{u^2+36} + \dfrac{u^2 + 36}{2\sqrt{u^2+36}} = \sqrt{u^2+36}$, as required.
>
> Now $F(12) = 6\sqrt{180} + 18\ln(12 + \sqrt{180}) \approx 80.498 + 58.237 = 138.736$ and $F(0) = 18\ln 6 \approx 32.252$, so
>
> $\displaystyle L = \tfrac{1}{10}\big(F(12) - F(0)\big) \approx \tfrac{1}{10}(106.484) \approx 10.65 .$
>
> Sanity check: the straight-line distance from $(0, 0)$ to the peak $(7.2, 7.2)$ is $7.2\sqrt2 \approx 10.18$, a little less than $10.65$, as a curved path should be. (Here $y(1.2) = -5(1.44) + 14.4 = 7.2$.)

> **Worked example 4.10: one arch of the cycloid has length $8a$**
>
> For $\mathbf{r}(\theta) = \langle a\theta - a\sin\theta,\; a - a\cos\theta\rangle$, the velocity is $a\langle 1 - \cos\theta,\; \sin\theta\rangle$ and the speed is
>
> $\displaystyle \frac{ds}{d\theta} = a\sqrt{(1-\cos\theta)^2 + \sin^2\theta} = a\sqrt{2 - 2\cos\theta} = a\sqrt{4\sin^2(\theta/2)} = 2a\,|\sin(\theta/2)| .$
>
> On the arch $0 < \theta < 2\pi$ we have $\theta/2 \in (0, \pi)$, so $\sin(\theta/2) > 0$ and the absolute value can be dropped (this is where the absolute value earns its place: the same formula for $2\pi<\theta<4\pi$ needs it). Then
>
> $\displaystyle L = \int_0^{2\pi}2a\sin(\theta/2)\,d\theta = \Big[-4a\cos(\theta/2)\Big]_0^{2\pi} = -4a(-1) + 4a(1) = 8a .$
>
> The course names this "Wren's theorem". Check: the arch is $2\pi a \approx 6.28a$ wide and $2a$ tall. A path that goes straight up to the top at $(\pi a, 2a)$ and straight down again has length $2a\sqrt{\pi^2 + 4}\approx 7.45a$. That is less than $8a$, as it must be: a straight segment is the shortest path between its endpoints, so each half of the arch is at least as long as the segment that joins its ends. And the answer does not depend on the speed of the wheel: it is the length of a curve. For $a = 2$ one arch has length $16$.

<!-- visual:f4-4 -->

Figure f4-4 shows how a polygon inscribed in one arch of the cycloid approaches that length. With $a = 1$ the chord lengths of inscribed polygons with $2, 4, 8, 16$ equal steps in $\theta$ total $7.448, 7.820, 7.951, 7.987$, increasing towards $8$. Each refinement replaces a chord by two shorter chords that together are longer (the triangle inequality), and the total can never exceed the true length.

### A note on units and parametrizations

The length formula treats $x$, $y$ and $z$ symmetrically, so it works for the helix of Section 4.4: for $\mathbf{r}(t) = \langle\cos t, \sin t, at\rangle$ the speed is $\sqrt{\sin^2 t + \cos^2 t + a^2} = \sqrt{1 + a^2}$, a constant, so each full turn $0\le t\le 2\pi$ has length $2\pi\sqrt{1 + a^2}$. Unrolling one turn of the helix onto a flat sheet gives a right triangle with sides $2\pi$ (once around the unit circle) and $2\pi a$ (the rise), and the length is its hypotenuse. This is Pythagoras at work again.

## 4.9 Motion seen from a moving body: the ladybug on the car

### The real problem

A ladybug walks around the body of a car while the car drives along the road. The bug's motion *relative to the car* is easy to describe (a steady walk along a semicircle), and so is the car's motion relative to the road (a steady drive along a line). What we want is the bug's motion relative to the road, which is what a spectator measures. Exam 1 of the course poses exactly this problem; the same idea also explains the speed of the cycloid at its top.

### Position adds, so velocity adds

Let $\mathbf{c}(t)$ be the position of a reference point on the car (say its centre) and $\mathbf{q}(t)$ the position of the bug *relative to that reference point*. The position of the bug in the road frame is

$$
\mathbf{r}(t) = \mathbf{c}(t) + \mathbf{q}(t).
$$

Differentiating a sum is allowed, so

$$
\mathbf{v}(t) = \mathbf{c}'(t) + \mathbf{q}'(t):
$$

the velocity of the bug is the velocity of the car plus the bug's velocity relative to the car. This is a sum of *vectors*. It does not say that the *speeds* add. The speeds add only when the two velocity vectors point in the same direction, which happens at one moment of the motion below.

> **Worked example 4.11: a ladybug on a car**
>
> The road is the $x$-axis. At time $t = 0$ the car's body is the upper unit semicircle $x^2 + y^2 = 1$, $y\ge 0$, and the car moves to the right with speed $3$. The bug starts at the front bumper $(1, 0)$ and walks counterclockwise along the semicircle with speed $2$ relative to the car. (This is the exam's situation with different numbers: there the car's speed is $10$ and the relative speed is $1$.)
>
> *Position.* The car contributes $\mathbf{c}(t) = \langle 3t, 0\rangle$. On a unit circle, speed $2$ means the angle grows at $2$ radians per second, so relative to the car the bug is at $\mathbf{q}(t) = \langle\cos 2t, \sin 2t\rangle$. Hence
>
> $\displaystyle \mathbf{r}(t) = \langle 3t + \cos 2t,\; \sin 2t\rangle .$
>
> The bug reaches the rear bumper when it has turned through $\pi$, i.e. $2t = \pi$, $t = \pi/2$. There $\mathbf{r}(\pi/2) = \langle 3\pi/2 - 1,\; 0\rangle \approx \langle 3.712, 0\rangle$. Check: the rear bumper started at $(-1, 0)$ and the car has moved $3\cdot\pi/2$ to the right, so the bumper is at $-1 + 3\pi/2$ ✓.
>
> *Velocity and speed.* $\mathbf{v}(t) = \langle 3 - 2\sin 2t,\; 2\cos 2t\rangle$. The first part $\langle 3, 0\rangle$ is the car's velocity and the rest, $\langle -2\sin 2t, 2\cos 2t\rangle$, is the bug's velocity relative to the car, as predicted. The *square* of the speed is easier to handle than the speed, because it has no square root:
>
> $\displaystyle |\mathbf{v}|^2 = (3 - 2\sin 2t)^2 + 4\cos^2 2t = 9 - 12\sin 2t + 4\sin^2 2t + 4\cos^2 2t = 13 - 12\sin 2t .$
>
> *Extremes.* A positive quantity and its square are largest and smallest at the same places, so we may look at $13 - 12\sin 2t$ on $0\le t\le\pi/2$. The sine is largest, equal to $1$, at $2t = \pi/2$, i.e. $t = \pi/4$, giving the **smallest** speed $\sqrt{13 - 12} = 1$. The bug is then at $\mathbf{r}(\pi/4) = \langle 3\pi/4, 1\rangle\approx\langle 2.356, 1\rangle$, on the roof, where its walking velocity $\langle -2, 0\rangle$ points backwards against the car's $\langle 3, 0\rangle$ and the net velocity is $\langle 1, 0\rangle$. The sine is smallest on the interval, equal to $0$, at the two ends $t = 0$ and $t = \pi/2$, giving the **largest** speed $\sqrt{13}\approx 3.606$. Those are the front bumper $\langle 1, 0\rangle$ and the rear bumper $\langle 3\pi/2 - 1, 0\rangle$, where the bug's walking velocity is vertical and adds at a right angle to the car's: $\sqrt{3^2 + 2^2} = \sqrt{13}$ ✓.
>
> In the exam version (car speed $10$, relative speed $1$) the same method gives $\mathbf{r} = \langle 10t + \cos t, \sin t\rangle$, the rear bumper at $t = \pi$, and $|\mathbf{v}|^2 = 101 - 20\sin t$.

Three comments on the method.

- The maximum and minimum are not both critical points. The derivative of $13 - 12\sin 2t$ is $-24\cos 2t$, which vanishes at $t = \pi/4$ (the minimum) but equals $\mp24$ at the ends. The ends of the interval are extremes because the walk *stops* there; always compare the values at the endpoints with those at the critical points.
- Squaring first is a general tool. $|\mathbf{v}|^2 = \mathbf{v}\cdot\mathbf{v}$ is a polynomial in the components, so the whole optimization is a single-variable calculus problem with no square root.
- The cycloid is an instance of the same decomposition: the wheel's centre plays the role of the car and the rotation about it the role of the walk. A point on the rim of a wheel of radius $1$ rolling at unit speed has velocity $\langle 1, 0\rangle$ from the translation plus the velocity $\langle 1 - \cos\theta - 1, \sin\theta\rangle = \langle -\cos\theta, \sin\theta\rangle$ from the rotation, the sum being $\langle 1 - \cos\theta, \sin\theta\rangle$. At the top $\theta = \pi$ the two are $\langle 1, 0\rangle$ and $\langle 1, 0\rangle$, so the speeds add to $2$. At the bottom $\theta = 0$ they are $\langle 1, 0\rangle$ and $\langle -1, 0\rangle$ and cancel: the point of the wheel touching the ground is momentarily at rest, which is exactly what rolling without slipping means.

<!-- visual:i4-2 -->

In the interactive, the car's speed $c$ can be changed. With the bug still walking at unit speed relative to the car, the speed is $\sqrt{c^2 + 1 - 2c\sin t}$ (Exercise 12 asks you to derive it). Watch what happens when $c = 1$: at the top of the roof the speed falls to exactly $0$, just like the cycloid's cusp. For $c < 1$ the bug moves *backwards* (to the left) relative to the road while it is on the upper part of its walk, where $\sin t > c$, because its backward walking speed there beats the car's forward speed.

## 4.10 Kepler's second law

### The real problem

In the early 1600s Kepler summarised the motion of the planets in laws, found by fitting Tycho Brahe's observations. The second law says that the line from the sun to a planet sweeps out equal areas in equal times. In particular a planet must move faster when it is close to the sun and slower when it is far, a precise prediction. Newton later explained the law with gravity. Vector calculus lets us see, in one short computation, *what the law means for the force*: it holds exactly when the force on the planet always points along the line through the sun. This section follows Lecture 6 and the notes of Professor Mattuck (18.02SC).

### Translating the law into vectors

Put the sun at the origin and let $\mathbf{r}(t)$ be the position of the planet. In a short time $\Delta t$ the planet moves by $\Delta\mathbf{r}\approx\mathbf{v}\,\Delta t$, and the region swept out by the line from the sun is nearly a triangle with sides $\mathbf{r}$ and $\Delta\mathbf{r}$. The area of a triangle is half the area of the parallelogram built on its two sides, and the area of that parallelogram is the length of the cross product (Chapter 2). So

$$
\Delta A\approx\tfrac12|\mathbf{r}\times\Delta\mathbf{r}|\approx\tfrac12|\mathbf{r}\times\mathbf{v}|\,\Delta t, \qquad\text{hence}\qquad \frac{dA}{dt} = \tfrac12|\mathbf{r}\times\mathbf{v}| .
$$

("Equal areas in equal times" means $dA/dt$ is constant.) The law also contains a second statement: the planet moves *in a plane*, a plane through the sun. Both $\mathbf{r}$ and $\mathbf{v}$ then lie in that plane, so $\mathbf{r}\times\mathbf{v}$ is perpendicular to it. It can therefore only point along one of the two normal directions to the plane. It cannot jump from one to the other, because it changes continuously and (when the area rate is nonzero) its length never reaches zero. So it points in a fixed direction.

> **Key idea: Kepler's second law in one equation.** "Constant rate of area" says $|\mathbf{r}\times\mathbf{v}|$ is constant. "The motion stays in a plane through the origin" says the direction of $\mathbf{r}\times\mathbf{v}$ is constant. Together, the law says
>
> $\displaystyle \mathbf{r}\times\mathbf{v} = \mathbf{K}\quad\text{(a constant vector).}$

### The theorem

> **Theorem 4.2 (Kepler's second law and central forces)**
>
> Let $\mathbf{r}(t)$ be the position of a moving point, twice differentiable, with acceleration $\mathbf{a} = \mathbf{r}''$.
>
> (a) If $\mathbf{r}\times\mathbf{v}$ is constant, then $\mathbf{r}\times\mathbf{a} = \mathbf{0}$ for all $t$: the acceleration is parallel to the position vector (when both are nonzero), that is, *central*.
>
> (b) Conversely, if $\mathbf{r}\times\mathbf{a} = \mathbf{0}$ for all $t$, then $\mathbf{r}\times\mathbf{v}$ is constant; consequently, if that constant vector $\mathbf{K}$ is nonzero, the motion stays in the plane through the origin perpendicular to $\mathbf{K}$ and sweeps area at the constant rate $|\mathbf{K}|/2$.

**Proof of (a).** If $\mathbf{r}\times\mathbf{v} = \mathbf{K}$ is constant, its derivative is $\mathbf{0}$. By the product rule of Theorem 4.1, with $\mathbf{r}' = \mathbf{v}$ and $\mathbf{v}' = \mathbf{a}$,

$$
\mathbf{0} = \frac{d}{dt}(\mathbf{r}\times\mathbf{v}) = \mathbf{v}\times\mathbf{v} + \mathbf{r}\times\mathbf{a} = \mathbf{0} + \mathbf{r}\times\mathbf{a},
$$

because $\mathbf{v}\times\mathbf{v} = \mathbf{0}$. So $\mathbf{r}\times\mathbf{a} = \mathbf{0}$. A cross product vanishes exactly when the parallelogram has no area, i.e. when the two vectors are parallel (or one of them is zero). ∎

**Proof of (b).** The same equation read backwards: $\frac{d}{dt}(\mathbf{r}\times\mathbf{v}) = \mathbf{v}\times\mathbf{v} + \mathbf{r}\times\mathbf{a} = \mathbf{0}$, so every component of $\mathbf{r}\times\mathbf{v}$ has zero derivative on an interval and is therefore constant: $\mathbf{r}\times\mathbf{v} = \mathbf{K}$. If $\mathbf{K}\ne\mathbf{0}$, the vector $\mathbf{r}\times\mathbf{v}$ is perpendicular to $\mathbf{r}$ at all times, so $\mathbf{K}\cdot\mathbf{r}(t) = 0$: the point lies in the plane $\mathbf{K}\cdot\mathbf{x} = 0$ (a plane through the origin with normal $\mathbf{K}$; see Chapter 2). Finally $dA/dt = \tfrac12|\mathbf{r}\times\mathbf{v}| = \tfrac12|\mathbf{K}|$. ∎

The lecture observes that the law does not say whether the force points toward the sun or away from it. Only the *line* matters. The law would also hold for a charged particle moving in the field of a point charge, whether attracted or repelled, since the electric force is also central. And because the converse (b) is true, *every* central force, whatever its dependence on distance, gives planar motion with equal areas in equal times. Kepler's first law (the orbit is an ellipse with the sun at a focus) and Newton's inverse-square law are subtler: Mattuck's notes say they need polar coordinates and nonlinear differential equations, and we do not prove them here. What the second law tells us is that the force on a planet lies along the line through the sun. That it points *towards* the sun is extra information, which comes from the first law or from Newton's theory of gravity.

> **Worked example 4.12: a central motion with equal areas, checked by hand**
>
> Take $\mathbf{r}(t) = \langle 3\cos 2t,\; 2\sin 2t\rangle$, an ellipse traversed once every $\pi$ seconds. (This is not a planetary orbit, since the centre of the ellipse, not a focus, is at the origin, but it is a genuine central motion, and the computation is the same.)
>
> Velocity and acceleration: $\mathbf{v} = \langle -6\sin 2t,\; 4\cos 2t\rangle$ and $\mathbf{a} = \langle -12\cos 2t,\; -8\sin 2t\rangle = -4\,\mathbf{r}$, which is parallel to $\mathbf{r}$, as part (a) requires.
>
> The cross product of two planar vectors points along $z$, and its $z$-component is $x\,v_y - y\,v_x$:
>
> $\displaystyle (\mathbf{r}\times\mathbf{v})_z = 3\cos 2t\cdot 4\cos 2t - 2\sin 2t\cdot(-6\sin 2t) = 12\cos^2 2t + 12\sin^2 2t = 12 .$
>
> So $\mathbf{r}\times\mathbf{v} = \langle 0, 0, 12\rangle$ is constant, and the area is swept at the rate $\tfrac12\cdot 12 = 6$. Check against geometry: the ellipse with semi-axes $3$ and $2$ has area $\pi\cdot 3\cdot 2 = 6\pi$, swept in one period $\pi$, an average rate $6\pi/\pi = 6$ ✓.

### Faster when closer

Because $|\mathbf{r}\times\mathbf{v}| = |\mathbf{r}||\mathbf{v}|\sin\varphi$, where $\varphi$ is the angle between $\mathbf{r}$ and $\mathbf{v}$, the law says $|\mathbf{r}||\mathbf{v}|\sin\varphi$ is constant. At a moment when the distance $|\mathbf{r}|$ is largest or smallest, the derivative of $|\mathbf{r}|^2$ is $2\,\mathbf{r}\cdot\mathbf{v} = 0$ (Section 4.6), so $\mathbf{v}\perp\mathbf{r}$, $\sin\varphi = 1$, and $|\mathbf{r}||\mathbf{v}| = |\mathbf{K}|$. At the nearest and farthest points, then, the speed is $|\mathbf{K}|/|\mathbf{r}|$, inversely proportional to the distance. At other points the factor $\sin\varphi < 1$ also enters, so this simple rule holds only at those extreme points. In the example above, at $t = 0$ the point is at $(3, 0)$ with speed $|\langle 0, 4\rangle| = 4$, and at $t = \pi/4$ it is at $(0, 2)$ with speed $|\langle -6, 0\rangle| = 6$. Then $3\cdot 4 = 12 = 2\cdot 6$ ✓. The point is faster where it is nearer to the origin, as Kepler's law demands. For a real planet with a farthest distance four times the nearest, the speed at the nearest point is four times the speed at the farthest.

<!-- visual:f4-5 -->

The figure shows four equal-time wedges on the ellipse of Worked example 4.12. Notice that their shapes differ: the two that start at the ends of the long axis are long and thin, and the two that start at the ends of the short axis are short and fat. Their areas are nevertheless all equal.

## 4.11 Exercises

1. **(Computation)** Find parametric equations of the line through $P = (3, -1, 2)$ and $Q = (5, 2, -4)$ with $P$ at $t = 0$ and $Q$ at $t = 1$. Compute $|\overrightarrow{PQ}|$, then give a parametrization in which the point moves at speed exactly $1$, and use it to find the point $14$ units from $P$ along the line in the direction of $Q$.
2. **(Computation)** Find where the line $x = 1 + 2t$, $y = -t$, $z = 3 + t$ meets the plane $3x - 2y + z = 10$, and check your answer in the plane equation.
3. **(Concept)** The plane is $2x - y + 2z = 5$ and the line has direction $\mathbf{v} = \langle 1, 2, 0\rangle$. (a) Show that the line is parallel to the plane. (b) Decide whether the line through $(0, 0, 1)$ with this direction meets the plane. (c) Decide the same for the line through $(2, -1, 0)$. (d) For which $k$ does the line through $(0, 0, k)$ lie in the plane?
4. **(Computation)** Find parametric equations for the line where the planes $x - y + z = 2$ and $2x + y - z = 1$ meet, and check that your line lies in both planes.
5. **(Computation)** (Adapted from Problem Set 3.) (a) Parametrize the ellipse $x^2/16 + y^2/9 = 1$ so that the point starts at $(4, 0)$, moves counterclockwise and makes one revolution every $5$ seconds. Where is it at $t = 5/4$? (b) Parametrize the same ellipse starting at $(0, -3)$ and moving clockwise, with the same period. (c) Let $\mathbf{u} = \langle 1, 0, -1\rangle/\sqrt2$ and $\mathbf{w} = \langle -1, 1, -1\rangle/\sqrt3$. Show that $\mathbf{u}$ and $\mathbf{w}$ are perpendicular unit vectors in the plane $x + 2y + z = 0$, and that $\mathbf{r}(t) = \mathbf{u}\cos t + \mathbf{w}\sin t$ traces the unit circle in that plane.
6. **(Computation)** For the spiral $\mathbf{r}(t) = \langle e^t\cos t,\; e^t\sin t\rangle$ find $\mathbf{v}$, $\mathbf{a}$, the speed, the angle between $\mathbf{r}$ and $\mathbf{v}$, and the length of the path from $t = 0$ to $t = 1$.
7. **(Computation)** For the helix $\mathbf{r}(t) = \langle 2\cos t,\; 2\sin t,\; \sqrt5\,t\rangle$ find the speed, the unit tangent vector at $t = \pi/2$, the length of one full turn $0\le t\le 2\pi$, and a parametrization $\mathbf{r}(s)$ by arc length.
8. **(Concept)** True or false? Give a reason or a counterexample. (a) If the speed is constant then $\mathbf{a} = \mathbf{0}$. (b) If $\mathbf{a} = \mathbf{0}$ for all $t$ then the speed is constant. (c) If the speed is constant then $\mathbf{a}\perp\mathbf{v}$ at every time. (d) $\dfrac{d}{dt}|\mathbf{r}| = |\mathbf{v}|$ for every motion. (e) If $\mathbf{v}(t_0) = \mathbf{0}$ then the path has a cusp at $t_0$. (f) The speed can be zero at an instant when the acceleration is not.
9. **(Proof)** Let $\mathbf{r} = \langle x_1, y_1\rangle$ and $\mathbf{s} = \langle x_2, y_2\rangle$ be planar differentiable vector functions. (a) Show from components that the $z$-component of $(\mathbf{r}\times\mathbf{s})'$ equals the $z$-component of $\mathbf{r}'\times\mathbf{s} + \mathbf{r}\times\mathbf{s}'$. (b) Verify it for $\mathbf{r} = \langle t, t^2\rangle$ and $\mathbf{s} = \langle 1, t^3\rangle$.
10. **(Computation)** A wheel of radius $3$ turns through $\theta = 2t$ radians after $t$ seconds. Write the cycloid traced by a point on its rim as a function of $t$, and find the velocity, the speed, the time and place where the speed is largest, and the length of one arch.
11. **(Computation)** (Adapted from Problem Set 3, Part II, Problem 1.) A disk of radius $2$ rolls to the right along the $x$-axis at unit speed of its centre; its centre starts at $(0, 2)$. The point $P$ is half-way between the centre and the rim and starts at $(0, 1)$. (a) Find $\overrightarrow{OP}$ as a function of $t$. (b) Find the velocity and the speed of $P$, and its smallest and largest speed. (c) Does the curve have cusps?
12. **(Computation)** A ladybug walks counterclockwise around the unit semicircle on top of a car that moves to the right with speed $c$, starting at the front bumper $(1, 0)$ and walking at unit speed relative to the car. (a) Show that the bug's speed is $\sqrt{c^2 + 1 - 2c\sin t}$. (b) For $c = 2$ find the smallest and largest speeds and where the bug is at those moments. (c) For which value of $c$ does the bug come to a complete stop at some moment, and when?
13. **(Proof)** (a) Prove Theorem 4.2(b): if $\mathbf{r}\times\mathbf{a} = \mathbf{0}$ for all $t$ then $\mathbf{r}\times\mathbf{v}$ is constant. (b) Let $\mathbf{r}(t) = \mathbf{u}\cos\omega t + \mathbf{w}\sin\omega t$ with constant vectors $\mathbf{u}$, $\mathbf{w}$ and constant $\omega\ne 0$. Show that $\mathbf{a} = -\omega^2\mathbf{r}$ and that $\mathbf{r}\times\mathbf{v} = \omega\,\mathbf{u}\times\mathbf{w}$. (c) For $\mathbf{u} = \langle 2, 0, 0\rangle$, $\mathbf{w} = \langle 0, 1, 1\rangle$ and $\omega = 3$, find the constant vector $\mathbf{K}$, the plane of the motion, and the rate at which area is swept out.
14. **(Application)** A planet-like body moves as $\mathbf{r}(t) = \langle 5\cos t,\; 3\sin t\rangle$ (units of millions of km, $t$ in months). (a) Show that the acceleration is central. (b) Find $\mathbf{r}\times\mathbf{v}$ and the rate at which area is swept out, and check it against the area of the ellipse and the period. (c) Find the speeds at the nearest and farthest points of the orbit and confirm that speed times distance is the same at both. (d) A spacecraft moves under a central force with nearest distance $1$ and farthest distance $4$ (any units). By what factor is it faster at the nearest point than at the farthest?
15. **(Computation)** Let $\mathbf{r}(t) = \langle\cos t,\; \sin t,\; t\rangle$ and $\mathbf{s}(t) = \langle t,\; 1,\; t^2\rangle$. Compute $\dfrac{d}{dt}(\mathbf{r}\cdot\mathbf{s})$ both directly and by the product rule, and compute $\dfrac{d}{dt}(\mathbf{r}\times\mathbf{s})$ at $t = 0$ by the product rule.
16. **(Application)** A projectile has position $\mathbf{r}(t) = \langle 30t,\; 40t - 5t^2\rangle$ (metres, seconds). Find the flight time until it returns to the ground, its range, its greatest height, its speed at launch, at the top and at landing, and the exact length of the path travelled in flight.
17. **(Concept)** Compare $\mathbf{r}_1(t) = \langle t^2, t^3\rangle$ and $\mathbf{r}_2(t) = \langle t^3, t^3\rangle$. For each, find $\mathbf{v}(0)$, the unit tangent just before and just after $t = 0$, and decide whether the path has a cusp at the origin. Compare with the cycloid at $\theta = 0$.

### Solutions

> **Solution 4.1**
>
> $\overrightarrow{PQ} = \langle 5 - 3,\; 2 - (-1),\; -4 - 2\rangle = \langle 2, 3, -6\rangle$, so $x = 3 + 2t$, $y = -1 + 3t$, $z = 2 - 6t$. At $t = 1$ this is $(5, 2, -4) = Q$ ✓.
>
> $|\overrightarrow{PQ}| = \sqrt{4 + 9 + 36} = 7$. Dividing the direction by its length gives a unit vector, $\langle 2, 3, -6\rangle/7$; with it, $\mathbf{r}(s) = \langle 3, -1, 2\rangle + s\,\langle 2, 3, -6\rangle/7$ moves at speed $1$, so $s$ is the distance from $P$.
>
> For $s = 14$: $\mathbf{r}(14) = \langle 3, -1, 2\rangle + 2\langle 2, 3, -6\rangle = (7, 5, -10)$. Check: the distance from $P$ is $|\langle 4, 6, -12\rangle| = \sqrt{16 + 36 + 144} = 14$ ✓.

> **Solution 4.2**
>
> Substitute: $3(1 + 2t) - 2(-t) + (3 + t) = 3 + 6t + 2t + 3 + t = 6 + 9t = 10$, so $t = 4/9$.
>
> The point is $x = 1 + 8/9 = 17/9$, $y = -4/9$, $z = 3 + 4/9 = 31/9$.
>
> Check: $3\cdot\tfrac{17}{9} - 2\cdot(-\tfrac49) + \tfrac{31}{9} = \tfrac{51 + 8 + 31}{9} = \tfrac{90}{9} = 10$ ✓. Also $\mathbf{N}\cdot\mathbf{v} = 6 + 2 + 1 = 9 \neq 0$, so a single crossing was to be expected.

> **Solution 4.3**
>
> (a) $\mathbf{N} = \langle 2, -1, 2\rangle$ and $\mathbf{N}\cdot\mathbf{v} = 2 - 2 + 0 = 0$, so the direction is perpendicular to the normal: the line is parallel to the plane.
>
> (b) For the line through $(0, 0, 1)$: $\mathbf{N}\cdot\mathbf{r}_0 = 2 \neq 5$. The equation $t\,(\mathbf{N}\cdot\mathbf{v}) = 5 - \mathbf{N}\cdot\mathbf{r}_0$ reads $0 = 3$: no solution, the line misses the plane.
>
> (c) For $(2, -1, 0)$: $\mathbf{N}\cdot\mathbf{r}_0 = 4 + 1 + 0 = 5$, so the equation reads $0 = 0$: the whole line lies in the plane.
>
> (d) $\mathbf{N}\cdot(0, 0, k) = 2k$, which equals $5$ exactly when $k = 5/2$.

> **Solution 4.4**
>
> The normals are $\mathbf{N}_1 = \langle 1, -1, 1\rangle$ and $\mathbf{N}_2 = \langle 2, 1, -1\rangle$. Their cross product is $\langle(-1)(-1) - 1\cdot 1,\; 1\cdot 2 - 1\cdot(-1),\; 1\cdot 1 - (-1)\cdot 2\rangle = \langle 0, 3, 3\rangle$, so the line direction can be taken as $\langle 0, 1, 1\rangle$.
>
> For a point, add the two equations: $3x = 3$, so $x = 1$. The first equation then gives $-y + z = 1$; choose $y = 0$, $z = 1$. A point is $(1, 0, 1)$.
>
> The line is $x = 1$, $y = t$, $z = 1 + t$. Check: first plane, $1 - t + 1 + t = 2$ ✓; second plane, $2 + t - 1 - t = 1$ ✓.

> **Solution 4.5**
>
> (a) Start from $\langle 4\cos u, 3\sin u\rangle$, which starts at $(4, 0)$ and is counterclockwise. One revolution in $5$ s needs $u = 2\pi t/5$: $\mathbf{r}(t) = \langle 4\cos(2\pi t/5),\; 3\sin(2\pi t/5)\rangle$. At $t = 5/4$, $u = \pi/2$: the point is at $(0, 3)$, a quarter of the way round ✓.
>
> (b) At the bottom the clockwise direction is to the *left*, so $\mathbf{r}(t) = \langle -4\sin(2\pi t/5),\; -3\cos(2\pi t/5)\rangle$. Check: $t = 0$ gives $(0, -3)$; $t = 5/4$ gives $(-4, 0)$, to the left ✓; $x^2/16 + y^2/9 = \sin^2 + \cos^2 = 1$ ✓.
>
> (c) $\mathbf{u}\cdot\langle 1, 2, 1\rangle = (1 + 0 - 1)/\sqrt2 = 0$ and $\mathbf{w}\cdot\langle 1, 2, 1\rangle = (-1 + 2 - 1)/\sqrt3 = 0$, so both lie in the plane (they are perpendicular to its normal). $|\mathbf{u}|^2 = 2/2 = 1$ and $|\mathbf{w}|^2 = 3/3 = 1$. $\mathbf{u}\cdot\mathbf{w} = (-1 + 0 + 1)/\sqrt6 = 0$. Then $\mathbf{r}\cdot\mathbf{r} = \cos^2 t\,(\mathbf{u}\cdot\mathbf{u}) + 2\sin t\cos t\,(\mathbf{u}\cdot\mathbf{w}) + \sin^2 t\,(\mathbf{w}\cdot\mathbf{w}) = \cos^2 t + \sin^2 t = 1$. The point stays on the unit sphere and in the plane, hence on the unit circle in the plane; as $t$ runs through $[0, 2\pi]$ it reaches every point, since in the orthonormal coordinates $(\cos t, \sin t)$ of the plane every point of the unit circle has this form.

> **Solution 4.6**
>
> $\mathbf{v} = e^t\langle\cos t - \sin t,\; \sin t + \cos t\rangle$, by the product rule on each component. $\mathbf{a} = \mathbf{v}' = e^t\langle(\cos t - \sin t) + (-\sin t - \cos t),\; (\sin t + \cos t) + (\cos t - \sin t)\rangle = e^t\langle -2\sin t,\; 2\cos t\rangle$.
>
> Speed: $|\mathbf{v}|^2 = e^{2t}\big[(\cos t - \sin t)^2 + (\sin t + \cos t)^2\big] = e^{2t}\cdot 2$, so $|\mathbf{v}| = \sqrt2\,e^t$. Also $|\mathbf{a}| = 2e^t$.
>
> Angle: $\mathbf{r}\cdot\mathbf{v} = e^{2t}[\cos^2 t - \cos t\sin t + \sin^2 t + \sin t\cos t] = e^{2t}$, and $|\mathbf{r}||\mathbf{v}| = e^t\cdot\sqrt2 e^t$. So $\cos\varphi = 1/\sqrt2$ and $\varphi = 45^\circ$ at every time.
>
> Length: $L = \int_0^1\sqrt2\,e^t\,dt = \sqrt2(e - 1)\approx 2.430$. Sanity check: the straight chord from $(1, 0)$ to $(e\cos 1, e\sin 1)\approx(1.469, 2.287)$ has length $\approx 2.335$, slightly less than $2.430$ ✓.

> **Solution 4.7**
>
> $\mathbf{v} = \langle -2\sin t,\; 2\cos t,\; \sqrt5\rangle$, so $|\mathbf{v}|^2 = 4\sin^2 t + 4\cos^2 t + 5 = 9$ and the speed is $3$, constant.
>
> At $t = \pi/2$: $\mathbf{v} = \langle -2, 0, \sqrt5\rangle$ and $\mathbf{T} = \mathbf{v}/3 = \langle -2/3,\; 0,\; \sqrt5/3\rangle$. Check that $|\mathbf{T}|^2 = 4/9 + 5/9 = 1$ ✓.
>
> One turn: $L = \int_0^{2\pi}3\,dt = 6\pi\approx 18.85$. Check with the unrolled triangle: the circle has length $2\pi\cdot2 = 4\pi$ and the rise is $2\pi\sqrt5$; the hypotenuse is $\sqrt{16\pi^2 + 20\pi^2} = 6\pi$ ✓.
>
> Since $s = 3t$, replace $t$ by $s/3$: $\mathbf{r}(s) = \langle 2\cos(s/3),\; 2\sin(s/3),\; \sqrt5\,s/3\rangle$.

> **Solution 4.8**
>
> (a) False. Uniform motion on a circle has constant speed and $\mathbf{a} = -\omega^2\mathbf{r}\neq\mathbf{0}$ (Worked example 4.7).
>
> (b) True. $\mathbf{a} = \mathbf{0}$ means every component of $\mathbf{v}$ has zero derivative, so $\mathbf{v}$ is constant and so is its length.
>
> (c) True. If $|\mathbf{v}|^2$ is constant, then $0 = \frac{d}{dt}(\mathbf{v}\cdot\mathbf{v}) = 2\,\mathbf{v}\cdot\mathbf{a}$ by the dot-product rule.
>
> (d) False. For $\mathbf{r} = \langle\cos t, \sin t\rangle$, $|\mathbf{r}| = 1$ so $\frac{d}{dt}|\mathbf{r}| = 0$, but $|\mathbf{v}| = 1$.
>
> (e) False. $\mathbf{r} = \langle t^3, t^3\rangle$ has $\mathbf{v}(0) = \mathbf{0}$ but runs straight along $y = x$. A cusp needs the tangent direction to reverse.
>
> (f) True. The cycloid at $\theta = 0$ has $\mathbf{v} = \mathbf{0}$ and $\mathbf{a} = \langle 0, 1\rangle$. (Also the top of a vertical throw.)

> **Solution 4.9**
>
> (a) The $z$-component of $\mathbf{r}\times\mathbf{s}$ is $x_1y_2 - y_1x_2$. Differentiating with the ordinary product rule: $x_1'y_2 + x_1y_2' - y_1'x_2 - y_1x_2' = (x_1'y_2 - y_1'x_2) + (x_1y_2' - y_1x_2')$. The first bracket is the $z$-component of $\mathbf{r}'\times\mathbf{s}$ and the second the $z$-component of $\mathbf{r}\times\mathbf{s}'$.
>
> (b) $x_1y_2 - y_1x_2 = t\cdot t^3 - t^2\cdot 1 = t^4 - t^2$, with derivative $4t^3 - 2t$. By the rule, $\mathbf{r}' = \langle 1, 2t\rangle$ and $\mathbf{s}' = \langle 0, 3t^2\rangle$, so $(\mathbf{r}'\times\mathbf{s})_z = 1\cdot t^3 - 2t\cdot 1 = t^3 - 2t$ and $(\mathbf{r}\times\mathbf{s}')_z = t\cdot 3t^2 - t^2\cdot 0 = 3t^3$. The sum is $4t^3 - 2t$ ✓.

> **Solution 4.10**
>
> With $a = 3$ and $\theta = 2t$: $\mathbf{r}(t) = \langle 3(2t - \sin 2t),\; 3(1 - \cos 2t)\rangle$. By the chain rule $\mathbf{v}(t) = \langle 6(1 - \cos 2t),\; 6\sin 2t\rangle$.
>
> Speed: $6\sqrt{(1 - \cos 2t)^2 + \sin^2 2t} = 6\sqrt{2 - 2\cos 2t} = 6\sqrt{4\sin^2 t} = 12|\sin t|$.
>
> The largest speed is $12$, at $\sin t = \pm1$; the first time is $t = \pi/2$, i.e. $\theta = \pi$, the top of the arch, at $\mathbf{r} = \langle 3(\pi - 0),\; 3(1 + 1)\rangle = (3\pi, 6)\approx(9.425, 6)$. (Check: translation $6$ plus rotation $\omega a = 2\cdot 3 = 6$.)
>
> One arch is $0\le\theta\le 2\pi$, i.e. $0\le t\le\pi$, where $\sin t\ge 0$: $L = \int_0^\pi12\sin t\,dt = 12[-\cos t]_0^\pi = 24 = 8a$ ✓.

> **Solution 4.11**
>
> (a) The centre moves at unit speed: $\overrightarrow{OC} = \langle t, 2\rangle$. The disk has radius $2$ and turns at angular rate $1/2$ (rolling without slipping: distance rolled equals radius times angle), so after time $t$ it has turned through $\theta = t/2$. The point is $1$ unit from the centre and starts directly below it, so $\overrightarrow{CP} = \langle -\sin(t/2),\; -\cos(t/2)\rangle$ (as in Section 4.5 with radius $1$). Therefore $\overrightarrow{OP} = \langle t - \sin(t/2),\; 2 - \cos(t/2)\rangle$. Check: $t = 0$ gives $(0, 1)$ ✓.
>
> (b) $\mathbf{v} = \langle 1 - \tfrac12\cos(t/2),\; \tfrac12\sin(t/2)\rangle$ and
>
> $\displaystyle |\mathbf{v}|^2 = 1 - \cos(t/2) + \tfrac14\cos^2(t/2) + \tfrac14\sin^2(t/2) = \tfrac54 - \cos(t/2).$
>
> The smallest value is $\tfrac14$ (when $\cos(t/2) = 1$, i.e. $t = 0, 4\pi, \ldots$), a speed of $\tfrac12$, at $(0, 1)$, the lowest point. The largest value is $\tfrac94$ (when $\cos(t/2) = -1$, i.e. $t = 2\pi, 6\pi, \ldots$), a speed of $\tfrac32$, at $(2\pi, 3)$, the highest point. Check: at the top the centre's speed $1$ and the rotation speed $\tfrac12\cdot 1$ add, at the bottom they subtract.
>
> (c) The speed never falls below $\tfrac12$, so $\mathbf{v}\neq\mathbf{0}$ everywhere: no cusps. The curve is a smooth wave with loops absent. (A point *on* the rim, at distance $2$, would have a cusp.)

> **Solution 4.12**
>
> (a) The car contributes $\langle ct, 0\rangle$; the bug walks at unit speed on a unit circle, so its angle is $t$ and relative to the car it is at $\langle\cos t, \sin t\rangle$. Thus $\mathbf{r} = \langle ct + \cos t,\; \sin t\rangle$ and $\mathbf{v} = \langle c - \sin t,\; \cos t\rangle$. Then $|\mathbf{v}|^2 = c^2 - 2c\sin t + \sin^2 t + \cos^2 t = c^2 + 1 - 2c\sin t$.
>
> (b) For $c = 2$: $|\mathbf{v}|^2 = 5 - 4\sin t$ for $0\le t\le\pi$. The smallest value is $1$ at $t = \pi/2$ (speed $1$), at $\mathbf{r} = (\pi, 1)\approx(3.142, 1)$. The largest value is $5$ at $t = 0$ and $t = \pi$ (speed $\sqrt5\approx 2.236$), at $(1, 0)$ and $(2\pi - 1, 0)\approx(5.283, 0)$.
>
> (c) $\mathbf{v} = \mathbf{0}$ needs $\cos t = 0$, so $t = \pi/2$ on the walk, and then $c - \sin t = c - 1 = 0$. So $c = 1$, at $t = \pi/2$: the bug at the top of the roof is carried backwards exactly as fast as it walks forwards.

> **Solution 4.13**
>
> (a) By the product rule, $\frac{d}{dt}(\mathbf{r}\times\mathbf{v}) = \mathbf{v}\times\mathbf{v} + \mathbf{r}\times\mathbf{a} = \mathbf{0} + \mathbf{0}$. A function whose derivative is the zero vector on an interval has constant components (mean value theorem in each component), so $\mathbf{r}\times\mathbf{v}$ is constant.
>
> (b) $\mathbf{v} = \omega(-\mathbf{u}\sin\omega t + \mathbf{w}\cos\omega t)$ and $\mathbf{a} = \omega^2(-\mathbf{u}\cos\omega t - \mathbf{w}\sin\omega t) = -\omega^2\mathbf{r}$. Then
>
> $\displaystyle \mathbf{r}\times\mathbf{v} = \omega\big[-\cos\sin\;\mathbf{u}\times\mathbf{u} + \cos^2\,\mathbf{u}\times\mathbf{w} - \sin^2\,\mathbf{w}\times\mathbf{u} + \sin\cos\;\mathbf{w}\times\mathbf{w}\big],$
>
> where the arguments of the trigonometric functions are $\omega t$. The terms with $\mathbf{u}\times\mathbf{u}$ and $\mathbf{w}\times\mathbf{w}$ vanish, and $-\mathbf{w}\times\mathbf{u} = \mathbf{u}\times\mathbf{w}$, so $\mathbf{r}\times\mathbf{v} = \omega(\cos^2 + \sin^2)\,\mathbf{u}\times\mathbf{w} = \omega\,\mathbf{u}\times\mathbf{w}$.
>
> (c) $\mathbf{u}\times\mathbf{w} = \langle 2, 0, 0\rangle\times\langle 0, 1, 1\rangle = \langle 0\cdot 1 - 0\cdot 1,\; 0\cdot 0 - 2\cdot 1,\; 2\cdot 1 - 0\cdot 0\rangle = \langle 0, -2, 2\rangle$, so $\mathbf{K} = 3\langle 0, -2, 2\rangle = \langle 0, -6, 6\rangle$. The plane of motion is $\mathbf{K}\cdot\mathbf{x} = 0$, i.e. $-6y + 6z = 0$, or $y = z$ (indeed $\mathbf{u}$ and $\mathbf{w}$ both satisfy it). The area rate is $\tfrac12|\mathbf{K}| = \tfrac12\cdot 6\sqrt2 = 3\sqrt2\approx 4.243$.

> **Solution 4.14**
>
> (a) $\mathbf{v} = \langle -5\sin t,\; 3\cos t\rangle$ and $\mathbf{a} = \langle -5\cos t,\; -3\sin t\rangle = -\mathbf{r}$, parallel to $\mathbf{r}$.
>
> (b) $(\mathbf{r}\times\mathbf{v})_z = 5\cos t\cdot 3\cos t - 3\sin t\cdot(-5\sin t) = 15$, so $\mathbf{r}\times\mathbf{v} = \langle 0, 0, 15\rangle$ and the area rate is $7.5$. The ellipse has area $\pi\cdot5\cdot3 = 15\pi$ and period $2\pi$, so the average rate is $15\pi/2\pi = 7.5$ ✓.
>
> (c) The nearest points of the ellipse to the origin are the ends of the short axis, $(0, \pm3)$ at distance $3$, where $t = \pi/2$ and $|\mathbf{v}| = |\langle -5, 0\rangle| = 5$. The farthest points are $(\pm5, 0)$ at distance $5$, where $t = 0$ and $|\mathbf{v}| = |\langle 0, 3\rangle| = 3$. Speed times distance: $3\cdot5 = 15 = 5\cdot 3$ ✓, and both equal $|\mathbf{K}| = 15$.
>
> (d) At the nearest and farthest points $\mathbf{v}\perp\mathbf{r}$ (the argument of Section 4.10), so $|\mathbf{r}||\mathbf{v}| = |\mathbf{K}|$ at both. Hence $v_{\text{near}}\cdot 1 = v_{\text{far}}\cdot 4$ and $v_{\text{near}}/v_{\text{far}} = 4$.

> **Solution 4.15**
>
> $\mathbf{r}' = \langle -\sin t, \cos t, 1\rangle$ and $\mathbf{s}' = \langle 1, 0, 2t\rangle$.
>
> Directly, $\mathbf{r}\cdot\mathbf{s} = t\cos t + \sin t + t^3$, whose derivative is $\cos t - t\sin t + \cos t + 3t^2 = 2\cos t - t\sin t + 3t^2$. By the rule, $\mathbf{r}'\cdot\mathbf{s} = -t\sin t + \cos t + t^2$ and $\mathbf{r}\cdot\mathbf{s}' = \cos t + 0 + 2t^2$; the sum is $2\cos t - t\sin t + 3t^2$ ✓. At $t = 0$ it equals $2$.
>
> At $t = 0$: $\mathbf{r} = \langle 1, 0, 0\rangle$, $\mathbf{s} = \langle 0, 1, 0\rangle$, $\mathbf{r}' = \langle 0, 1, 1\rangle$, $\mathbf{s}' = \langle 1, 0, 0\rangle$. Then $\mathbf{r}'\times\mathbf{s} = \langle 1\cdot 0 - 1\cdot 1,\; 1\cdot 0 - 0\cdot 0,\; 0\cdot 1 - 1\cdot 0\rangle = \langle -1, 0, 0\rangle$ and $\mathbf{r}\times\mathbf{s}' = \langle 1, 0, 0\rangle\times\langle 1, 0, 0\rangle = \mathbf{0}$. So the derivative of $\mathbf{r}\times\mathbf{s}$ at $t = 0$ is $\langle -1, 0, 0\rangle$. (Directly: $\mathbf{r}\times\mathbf{s} = \langle t^2\sin t - t,\; t^2 - t^2\cos t,\; \cos t - t\sin t\rangle$, with derivative at $0$ equal to $\langle -1, 0, 0\rangle$ ✓.)

> **Solution 4.16**
>
> The height is $40t - 5t^2 = 5t(8 - t)$, which is $0$ at $t = 0$ and $t = 8$: flight time $8$ s. Range: $30\cdot 8 = 240$ m. The top is at $t = 4$ (the vertex of the parabola), where the height is $160 - 80 = 80$ m.
>
> $\mathbf{v} = \langle 30,\; 40 - 10t\rangle$. Speeds: at launch $\sqrt{900 + 1600} = 50$ m/s, at the top ($\mathbf{v} = \langle 30, 0\rangle$) $30$ m/s, at landing ($\mathbf{v} = \langle 30, -40\rangle$) $50$ m/s.
>
> Length: $L = \int_0^8\sqrt{900 + (40 - 10t)^2}\,dt$. Let $u = 40 - 10t$, so $dt = -du/10$ and $t = 0, 8$ correspond to $u = 40, -40$: $L = \tfrac1{10}\int_{-40}^{40}\sqrt{u^2 + 900}\,du = \tfrac15\int_0^{40}\sqrt{u^2 + 900}\,du$ (even integrand). With the antiderivative $F(u) = \tfrac u2\sqrt{u^2 + 900} + 450\ln(u + \sqrt{u^2 + 900})$ (the formula of Worked example 4.9 with $36$ replaced by $900$): $F(40) = 20\cdot 50 + 450\ln 90$ and $F(0) = 450\ln 30$. So $L = \tfrac15(1000 + 450\ln 3) = 200 + 90\ln 3\approx 298.88$ m. Sanity check: the straight-line distance from launch to landing is $240$, and the path is longer ✓.

> **Solution 4.17**
>
> $\mathbf{r}_1$: $\mathbf{v} = \langle 2t, 3t^2\rangle$, so $\mathbf{v}(0) = \mathbf{0}$. For $t\neq 0$, $|\mathbf{v}| = |t|\sqrt{4 + 9t^2}$ and $\mathbf{T} = \langle 2t, 3t^2\rangle/(|t|\sqrt{4 + 9t^2})$. For $t > 0$, $\mathbf{T} = \langle 2, 3t\rangle/\sqrt{4 + 9t^2}\to\langle 1, 0\rangle$; for $t < 0$, $\mathbf{T} = -\langle 2, 3t\rangle/\sqrt{4 + 9t^2}\to\langle -1, 0\rangle$. The tangent direction reverses: the point arrives at the origin moving left (since $x = t^2$ decreases) and leaves moving right. This is a **cusp**.
>
> $\mathbf{r}_2$: $\mathbf{v} = \langle 3t^2, 3t^2\rangle$ vanishes at $t = 0$, but for $t\neq 0$, $\mathbf{T} = \langle 1, 1\rangle/\sqrt2$ on both sides. The path is the straight line $y = x$ traversed in one direction: no cusp.
>
> Cycloid at $\theta = 0$: $\mathbf{v} = \mathbf{0}$ and $\mathbf{T}$ jumps from $\langle 0, -1\rangle$ to $\langle 0, 1\rangle$, reversing like $\mathbf{r}_1$, so it is a cusp. Zero velocity is necessary for a cusp (a nonzero velocity gives a well-defined tangent direction) but not sufficient.

## 4.12 Summary

A parametrization describes *where a point is at each time*. A line is $\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{v}$; a plane equation turns into one linear equation in $t$ when the line is substituted into it, with three outcomes (one crossing point, none, or the whole line). General curves are given by functions $x(t), y(t), z(t)$, and the same path has many parametrizations. The cycloid is obtained by adding the translation of a rolling wheel's centre to the rotation about it.

Differentiate a vector function component by component. The product rules for the dot and cross product look like the ordinary product rule, with the order kept in the cross product. Velocity $\mathbf{v} = \mathbf{r}'$ is tangent to the path; its length is the speed $|\mathbf{v}| = ds/dt$; acceleration $\mathbf{a} = \mathbf{v}'$ measures the change of the vector $\mathbf{v}$, not only of its length. The arc length is the integral of speed. At a cusp the velocity is zero and the direction of the tangent reverses. Motion relative to a moving body is handled by adding position vectors and hence velocity vectors, and extremes of speed are easiest to find by squaring. Kepler's second law, equal areas in equal times, is the statement $\mathbf{r}\times\mathbf{v} = \text{constant}$, which is equivalent to $\mathbf{r}\times\mathbf{a} = \mathbf{0}$: a central force.

- Line: $\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{v}$; meets $\mathbf{N}\cdot\mathbf{x} = d$ where $t\,\mathbf{N}\cdot\mathbf{v} = d - \mathbf{N}\cdot\mathbf{r}_0$.
- Cycloid: $\mathbf{r}(\theta) = \langle a\theta - a\sin\theta,\; a - a\cos\theta\rangle$, $ds/d\theta = 2a|\sin(\theta/2)|$, one arch has length $8a$.
- $\mathbf{v} = \mathbf{r}'$, $\mathbf{a} = \mathbf{r}''$, $\mathbf{T} = \mathbf{v}/|\mathbf{v}|$, $ds/dt = |\mathbf{v}|$, $L = \int|\mathbf{v}|\,dt$.
- $(\mathbf{r}\cdot\mathbf{s})' = \mathbf{r}'\cdot\mathbf{s} + \mathbf{r}\cdot\mathbf{s}'$ and $(\mathbf{r}\times\mathbf{s})' = \mathbf{r}'\times\mathbf{s} + \mathbf{r}\times\mathbf{s}'$.
- $|\mathbf{r}|$ constant implies $\mathbf{r}\perp\mathbf{v}$; $|\mathbf{v}|$ constant implies $\mathbf{a}\perp\mathbf{v}$.
- Kepler: $dA/dt = \tfrac12|\mathbf{r}\times\mathbf{v}|$; constant area rate with planar motion iff $\mathbf{r}\times\mathbf{a} = \mathbf{0}$.

## Sources

All materials are from MIT OpenCourseWare, 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/), and are used under its Creative Commons licence. Examples and exercises are original unless marked adapted.

- Lecture 6 of 18.02 (Fall 2007 video transcript, velocity, acceleration, arc length, product rules and Kepler's second law); Lecture 7 transcript (exam review: constant-length vector problem).
- Notes: Parametric equations of lines; Parametric curves; Cusp on the cycloid; Velocity and acceleration; Velocity, speed and arc length. Sessions 15 to 21 of Part C (Parametric Equations for Curves).
- Mattuck, Notes: Kepler's second law (product rules and the central force theorem).
- Worked examples and problems with solutions: Intersection of a line and a plane; Parametric equations of lines; Product rule for vector derivatives; Vector derivatives and arc length; Speed and arc length (rocket and cycloid, Wren's theorem).
- Recitation videos and transcripts 13 to 16 (consulted for the shape of the line-plane and velocity problems).
- Problem Set 3 (Exercises 5 and 11 are adapted from it); Exam 1 and Practice Exam 1 with solutions (Worked example 4.11 and Exercise 12 are modelled on the ladybug problem of Exam 1, with new numbers).

Beyond the course: the unit-speed parametrization remark in Exercise 1, the half-angle derivation of the cycloid slope in Section 4.7, the antiderivative check in Worked example 4.9, and the harmonic-ellipse example of Section 4.10 are author-created illustrations.
