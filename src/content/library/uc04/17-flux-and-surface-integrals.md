## 17.1 How much wind goes through the window?

A window of area 3 square metres is open in a house, tilted so that it leans away from the vertical. Outside, the wind blows steadily at 3 metres per second. How much air enters the room each second? The answer depends on two things the wind speed alone does not tell you: the *direction* of the wind relative to the window, and the *tilt* of the window. Wind blowing along the glass delivers nothing. Wind blowing straight at it delivers the most. Wind at an angle delivers a fraction of the maximum, and that fraction is the cosine of the angle between the wind and the line perpendicular to the window.

Now make the problem harder. The wind is not uniform: it is faster near the ground, it swirls around the corner of the building. The "window" is not a flat pane but a curved sail, a balloon, the whole surface of a storage tank, or an imaginary surface you draw in space only because you want to count what passes through it. In all these cases we need a way to add up, over a curved surface, how strongly a field of vectors pushes *through* the surface.

Chapter 15 solved the two-dimensional version. A curve in the plane can be crossed by a flow, and the flux $\int_C \mathbf{F}\cdot\mathbf{n}\,ds$ adds up the component of the field perpendicular to the curve. In space a curve cannot be crossed in any useful sense: air flows around a wire, not through it. To have something to flow through you need a *surface*. Lecture 27 of 18.02 makes exactly this point, and says that the line integral of the plane becomes a double integral over the surface. The conceptual job is easy: it is the same idea, one dimension up. The practical job is not. A surface sits in three-dimensional space, so $x$, $y$ and $z$ are all present at once, and you must reduce everything to two variables before you can integrate. The central difficulty of this chapter is finding, for each kind of surface, the **oriented area element** $\mathbf{n}\,dS$: a tiny vector that is perpendicular to the surface and whose length is the area of the tiny piece.

The chapter follows the order of the course. Section 17.2 describes vector fields in space and the standard examples. Section 17.3 explains orientation, the choice of one of the two sides of a surface. Section 17.4 defines the surface integral of an ordinary function and the area element $dS$. Section 17.5 defines flux. Section 17.6 computes flux through the three easy surfaces: planes parallel to the coordinate planes, cylinders and spheres. Section 17.7 derives the formula $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$ for a graph $z = f(x, y)$. Section 17.8 gives the other ways of finding $\mathbf{n}\,dS$: for a general normal vector, for a level surface, and from a parametrization. Section 17.9 closes with what these integrals are for and a preview of the divergence theorem, which is the next chapter's subject.

## 17.2 Vector fields in space

### Definition and notation

A **vector field in space** assigns to each point $(x, y, z)$ of a region a vector. It is written in components as

$$
\mathbf{F}(x, y, z) = M(x, y, z)\,\mathbf{i} + N(x, y, z)\,\mathbf{j} + P(x, y, z)\,\mathbf{k} = \langle M, N, P\rangle ,
$$

where $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ are the unit vectors along the three axes, and $M$, $N$, $P$ are ordinary functions of three variables. (Lecture 27 uses the letters $P$, $Q$, $R$ for the same three components; Mattuck's notes use $M$, $N$, $P$, which continue the plane notation of Chapter 15, and so do we.) The vector $\mathbf{F}(x_0, y_0, z_0)$ is drawn with its tail at the point $(x_0, y_0, z_0)$. Mattuck compares the picture of such a field to the interior of a haystack.

The field is **continuous** on a domain $D$ (a region of space; the course says "domain" for three-dimensional regions) when $M$, $N$, $P$ are continuous there. It is **continuously differentiable** on $D$ when all nine first partial derivatives

$$
M_x, M_y, M_z;\quad N_x, N_y, N_z;\quad P_x, P_y, P_z
$$

exist and are continuous. The divergence theorem of the next chapter needs this condition. The word "nine" is a small shock after the four partial derivatives of a plane field, but nothing else changes in kind.

A space field is much harder to draw than a plane field. Lecture 27 advises not to try to draw it carefully. What is worth doing is forming a general picture: are the vectors all parallel? all horizontal? pointing away from the origin or toward it? The examples below give names to the pictures that matter.

### Two physical meanings

As in the plane, a field has two standard meanings.

- **A force field.** At each point you place the force that the field would exert on a unit test particle sitting there. Gravitational, electrostatic and electromagnetic fields are of this type.
- **A flow field.** If a fluid moves steadily (its motion at a point does not change with time), $\mathbf{v}(x, y, z)$ is the velocity at the point. If $\delta(x, y, z)$ is the density, then $\mathbf{F} = \delta\,\mathbf{v}$ is the *mass flow field*. Its direction is the direction of the flow, and $|\mathbf{F}|$ is the mass transported per unit time across a small flat area, per unit of that area, when the area is held perpendicular to the flow.

The second meaning is the one that gives flux its picture, so we will use it constantly. The analogy is water in a pipe or air in a room. It breaks in one place: a force field has nothing flowing, so "flux of a force field" is a name for a calculation, not for any real quantity crossing a surface. Mattuck says exactly this: for a force field, "flux" is only the name of the surface integral.

Just as in the plane, a flow may have **sources** and **sinks**, places where fluid is added or removed. In space one imagines thin pipes inserted into the domain.

### The standard examples

> **Worked example 17.1: four fields in space**
>
> Write down each field and check one value.
>
> (a) *The field of a point source (or of a point charge).* The vector $\langle x, y, z\rangle$ with its tail at $(x, y, z)$ points radially away from the origin and has length $\rho = \sqrt{x^2 + y^2 + z^2}$. A field that points radially outward with magnitude $c/\rho^2$ is therefore
>
> $\mathbf{F} = \frac{c\,\langle x, y, z\rangle}{\rho^3}.$
>
> Check at $(0, 0, 2)$ with $c = 1$: $\rho = 2$ and $\mathbf{F} = \langle 0, 0, 2\rangle/8 = \langle 0, 0, 1/4\rangle$, which has magnitude $1/4 = 1/\rho^2$ and points up, away from the origin.
>
> (b) *Rotation about the $z$-axis.* The flow does not depend on $z$, so it is the plane rotation of Chapter 12: $\mathbf{F} = \omega\langle -y, x, 0\rangle$. At $(1, 0, 5)$ it is $\omega\langle 0, 1, 0\rangle$, in the $+y$ direction, which is counterclockwise as seen from above. Its speed is $\omega\sqrt{x^2 + y^2}$, the angular velocity times the distance from the axis.
>
> (c) *Rotation about the $y$-axis.* There is no $\mathbf{j}$-component and no dependence on $y$. Draw the $xz$-plane the usual way, with $x$ to the right and $z$ up. Since $\mathbf{k}\times\mathbf{i} = \mathbf{j}$, the positive $y$-axis then points *into* the page, away from you, so you are looking at the plane from the negative $y$ side. The right-hand rule (thumb along $+y$, into the page) then gives *clockwise* rotation in your drawing: at $(1, 0)$ the velocity points toward $-z$, and at $(0, 1)$ toward $+x$. So $\mathbf{F} = \omega\langle z, 0, -x\rangle$. Check at $(x, y, z) = (1, 0, 0)$: $\omega\langle 0, 0, -1\rangle$, down. Check at $(0, 0, 1)$: $\omega\langle 1, 0, 0\rangle$, in the $+x$ direction. Both agree with the picture.
>
> (d) *A gradient field.* If $u(x, y, z)$ is a function of three variables, $\nabla u = \langle u_x, u_y, u_z\rangle$ is a vector field. The gravitational and electric fields of the examples above are gradient fields of potentials (the choice of potential is the subject of Chapter 13 in the plane; the same idea works in space). For $u = x^2 + yz$ we get $\nabla u = \langle 2x, z, y\rangle$.

The case (a) deserves a second look, because it says something that the plane cannot. A gas streaming outward at constant speed from a point source must thin out as it spreads, because the sphere it passes through grows in area like $\rho^2$. To keep the mass passing through each sphere constant, the density must fall like $1/\rho^2$. So the mass flow field is $c\langle x, y, z\rangle/\rho^3$, *exactly the same* shape as the electrostatic field of a point charge. In the plane the analogue is different: a point source of fluid gives a field falling like $1/r$, and the electrostatic analogue of that is not a point charge but a uniform charge along a long wire. This is Mattuck's remark on Example 3, and it is the first hint of why $1/\rho^2$ and flux through a sphere belong together. Example 17.5 shows that the flux of this field through every sphere centred at the origin is the same number.

<!-- visual:f17-1 -->

The figure shows these three fields sampled on a lattice of points: the radial field, the rotation about the $z$-axis, and the rotation about the $y$-axis. In the radial panel notice that the arrows shrink as you move away from the origin. In the two rotation panels notice that the arrows do not change as you move parallel to the axis of rotation, and that there is no flow at all on the axis itself.

## 17.3 Orientation: choosing a side

### The real problem

To say that a quantity has crossed a surface you must say *in which direction*. Fluid going out of a tank through its wall is counted differently from fluid going in. For a curve in the plane, Chapter 15 chose the normal by rotating the tangent $90^\circ$ clockwise, a rule that depends on the direction in which the curve is traced. A surface has no direction of travel; it has two *sides*. We must choose one.

### Definition

At every point of a smooth surface $S$ there are exactly two unit vectors perpendicular to the surface, and they point in opposite directions. **Choosing an orientation** of $S$ means choosing one of them *consistently* at every point, that is, choosing a unit normal field $\mathbf{n}$ that varies continuously over the surface. The side that $\mathbf{n}$ points toward is called the *positive side*, and flow in the direction of $\mathbf{n}$ is counted as positive flow, flow in the opposite direction as negative.

Lecture 27 states it bluntly: there is no universal convention that works forever. The usual ones are these.

- For a **closed surface** (one with no boundary, enclosing a region of space, such as a sphere or the surface of a cube), $\mathbf{n}$ points **outward**, away from the enclosed region. Then flux is the net amount leaving the region.
- For a **graph** $z = f(x, y)$, "upward" is a standard choice: $\mathbf{n}$ has a positive $\mathbf{k}$-component.
- Otherwise, the problem says which normal to use, or lets you choose; if you choose the other one, the sign of the answer reverses.

Reversing the orientation replaces $\mathbf{n}$ by $-\mathbf{n}$, so every integral $\iint_S \mathbf{F}\cdot\mathbf{n}\,dS$ changes sign. The size of the flux does not depend on the choice; only its sign does. Problem set solutions on general surfaces make the same point: "upward and downward flux are about the choice of $\mathbf{n}$, not $\mathbf{F}$."

### A limit of the idea

A surface has to have two sides for this definition to work. An ordinary sheet of paper, a sphere, a plane, a cylinder all have two. A strip of paper given a half twist and glued into a loop (a Möbius band) has only one side: if you carry a normal vector once around the loop it comes back pointing the opposite way, so no consistent choice exists. Such a surface cannot carry a flux integral. (Beyond the course: the standard name is *non-orientable*. All surfaces in this chapter are orientable.)

### Shortcuts that need no calculation

Two geometric observations appear in the lecture and save a great deal of work.

1. If $\mathbf{F}$ is *tangent* to the surface everywhere, then $\mathbf{F}\cdot\mathbf{n} = 0$ and the flux is zero: nothing crosses.
2. If $\mathbf{F} = c\,\mathbf{n}$ at every point of the surface for one constant $c$ (that is, $\mathbf{F}$ is perpendicular to the surface, always on the same side of it, with constant length $|c|$), then $\mathbf{F}\cdot\mathbf{n} = c$ and the flux is $c$ times the area of the surface: positive if $\mathbf{F}$ points along $\mathbf{n}$, negative if it points along $-\mathbf{n}$. Being perpendicular with constant length is not enough on its own: a field that points along $\mathbf{n}$ on part of the surface and along $-\mathbf{n}$ on another part has $\mathbf{F}\cdot\mathbf{n} = +|c|$ on the first part and $-|c|$ on the second, and the two contributions partly cancel.

We use both below.

## 17.4 Surface integrals and the area element $dS$

### Integrating a function over a surface

Before flux, we need to be able to integrate an ordinary scalar function $f(x, y, z)$ over a surface $S$. The definition copies the definition of every integral in this course.

1. Cut $S$ into small pieces of area $\Delta S_i$.
2. Pick a point $(x_i, y_i, z_i)$ in the $i$-th piece.
3. Form the Riemann sum $\sum_i f(x_i, y_i, z_i)\,\Delta S_i$.
4. Let the pieces shrink. The sums approach a limit, which does not depend on the choice of points or on how the surface was cut (provided $f$ is continuous, the surface is smooth and bounded, and the subdivisions are reasonable). That limit is the **surface integral**

$$
\iint_S f(x, y, z)\,dS .
$$

Here $dS$ is the "area of an infinitesimal piece of the surface". Notice that we use $dS$, not $dA$. Lecture 27 keeps $dA$ for areas in a coordinate plane (as in double integrals) and $dS$ for area *on the surface*, which is a different thing when the surface is tilted.

The integral does exactly the jobs the double integral did in the plane and the triple integral in space:

| Choice of $f$ | Meaning of $\iint_S f\,dS$ |
|---|---|
| $f = 1$ | the area of $S$ |
| $f = \delta$, a mass per unit area | the mass of a thin shell of that shape |
| $f = \delta$, a charge per unit area | the total charge on $S$ |
| $f$ any function, divided by the area | the average value of $f$ on $S$ |
| $x\,\delta$, divided by the mass | the $x$-coordinate of the centre of mass |

> **Worked example 17.2: area, mass and average on a hemisphere**
>
> Let $S$ be the upper hemisphere $x^2 + y^2 + z^2 = a^2$, $z \ge 0$. Section 17.6 will show that on a sphere $dS = a^2\sin\phi\,d\phi\,d\theta$ with $0 \le \phi \le \pi/2$ and $0 \le \theta \le 2\pi$, and that $z = a\cos\phi$. Using these:
>
> Area: $\iint_S dS = \int_0^{2\pi}\!\!\int_0^{\pi/2} a^2\sin\phi\,d\phi\,d\theta = 2\pi a^2\,[-\cos\phi]_0^{\pi/2} = 2\pi a^2$, half of the full sphere's $4\pi a^2$.
>
> Integral of the height: $\iint_S z\,dS = \int_0^{2\pi}\!\!\int_0^{\pi/2} a\cos\phi\cdot a^2\sin\phi\,d\phi\,d\theta = 2\pi a^3\left[\tfrac12\sin^2\phi\right]_0^{\pi/2} = \pi a^3$.
>
> Average height: $\dfrac{\pi a^3}{2\pi a^2} = \dfrac{a}{2}$. For $a = 2$ the hemisphere has area $8\pi$ and its average height is $1$.
>
> Mass: if the shell has surface density $\delta = z$ (in grams per square unit), its mass is the integral above, $\pi a^3 = 8\pi$ for $a = 2$.
>
> Sanity check: every point of the shell has height between $0$ and $a$, and $a/2$ lies between them. That it is *exactly* the middle comes from a striking fact (known since Archimedes): the area of a band of the sphere between two horizontal planes depends only on the *distance between the planes*, not on where the band sits. To see it, let the band run from $\phi_1$ to $\phi_2$, at heights $z_1 = a\cos\phi_1$ and $z_2 = a\cos\phi_2$. Its area is $\int_0^{2\pi}\!\int_{\phi_1}^{\phi_2} a^2\sin\phi\,d\phi\,d\theta = 2\pi a^2(\cos\phi_1 - \cos\phi_2) = 2\pi a\,(z_1 - z_2)$, which is $2\pi a$ times the thickness. So the area of the hemisphere is spread evenly over the heights from $0$ to $a$, and the average height of an evenly spread quantity is the midpoint.

Mattuck's Example 5 uses the same machinery to show that the average distance from the North Pole, along the surface, to the points of the northern hemisphere is exactly the radius $a$.

### What $dS$ is, and where this chapter is going

To compute $\iint_S f\,dS$ we must know $dS$ in terms of two variables on the surface. For a flat region in the $xy$-plane, $dS = dx\,dy$. For a sphere and a cylinder, the next two sections find $dS$ by looking at a small curved rectangle. For a general surface we shall find it as the *length* of the vector $\mathbf{n}\,dS$, which is easier to compute than $dS$ alone. Mattuck's formulas (16a) and (16b) give

$$
dS = \sqrt{z_x^2 + z_y^2 + 1}\,dx\,dy \quad\text{for } z = z(x, y), \qquad dS = \frac{|\nabla g|}{|g_z|}\,dx\,dy \quad\text{for } g(x, y, z) = c .
$$

(Mattuck writes the level-surface function as $F$; we call it $g$ so that it cannot be confused with the vector field $\mathbf{F}$.) We prove the first in Section 17.7 and the second in Section 17.8, and apply the first at once.

> **Worked example 17.3: the area of a paraboloid bowl**
>
> Find the area of the piece of $z = x^2 + y^2$ with $x^2 + y^2 \le 1$.
>
> Here $z_x = 2x$, $z_y = 2y$, so $dS = \sqrt{4x^2 + 4y^2 + 1}\,dx\,dy = \sqrt{4r^2 + 1}\,dx\,dy$. The shadow is the unit disc, so in polar coordinates
>
> $\text{area} = \int_0^{2\pi}\!\!\int_0^1 \sqrt{4r^2 + 1}\;r\,dr\,d\theta = 2\pi\cdot\frac{1}{12}\Big[(4r^2 + 1)^{3/2}\Big]_0^1 = \frac{\pi}{6}\big(5\sqrt5 - 1\big)\approx 5.33$.
>
> The inner integral used the substitution $w = 4r^2 + 1$, $dw = 8r\,dr$: $\int \sqrt w\,\frac{dw}{8} = \frac{1}{12}w^{3/2}$. Sanity check: the flat unit disc has area $\pi \approx 3.14$. The bowl is tilted at every point except the bottom $(0, 0, 0)$; wherever $r > 0$ we have $\sqrt{4r^2 + 1} > 1$, so each piece of the bowl is larger than its shadow, and the area must be larger than $\pi$. It is $5.33$, which is plausible.

## 17.5 Flux: the integral of $\mathbf{F}\cdot\mathbf{n}\,dS$

### The definition

Let $S$ be an oriented surface with unit normal $\mathbf{n}$ and let $\mathbf{F}$ be a continuous vector field. The **flux of $\mathbf{F}$ through $S$** is

$$
\iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iint_S \mathbf{F}\cdot d\mathbf{S}, \qquad d\mathbf{S} = \mathbf{n}\,dS .
$$

The two integrals are the same integral. The second uses the vector abbreviation $d\mathbf{S} = \mathbf{n}\,dS$: a vector perpendicular to the surface whose length is the area of the tiny piece. This is the space version of $\mathbf{n}\,ds = \langle dy, -dx\rangle$ from Chapter 15, and it is a real convenience, not mere laziness: for most surfaces $\mathbf{n}\,dS$ is *easier to find* than $\mathbf{n}$ and $dS$ separately. A good part of the work of this chapter is finding $d\mathbf{S}$.

In words: cut $S$ into small pieces of area $\Delta S$, at each piece take the component $\mathbf{F}\cdot\mathbf{n}$ of the field through the piece, multiply by the area, add. Where $\mathbf{F}$ is pointing to the positive side the contribution is positive; where it points to the negative side, negative.

### Why this measures flow

Suppose $\mathbf{F} = \mathbf{v}$ is the velocity of an incompressible fluid of density 1 and the piece $\Delta S$ is so small that it is flat and $\mathbf{v}$ is constant on it. In a short time $\Delta t$ the fluid that crosses the piece fills a slanted box, a prism, whose base is the piece, with area $\Delta S$, and whose slanted edge is the vector $\mathbf{v}\,\Delta t$. The *height* of the box, measured perpendicular to the base, is the component of $\mathbf{v}\,\Delta t$ in the direction $\mathbf{n}$, namely $(\mathbf{v}\cdot\mathbf{n})\,\Delta t$. Volume equals base times height:

$$
\text{volume crossing in time } \Delta t = (\mathbf{v}\cdot\mathbf{n})\,\Delta S\,\Delta t, \qquad \text{so the rate is } (\mathbf{v}\cdot\mathbf{n})\,\Delta S .
$$

Adding over all pieces gives the flux integral. So

$$
\text{flux of } \mathbf{v} \text{ through } S = \text{net rate of flow across } S ,
$$

counting flow in the direction of $\mathbf{n}$ positively and flow against it negatively. If the density varies and $\mathbf{F} = \delta\mathbf{v}$, the same argument gives the net *mass* transport rate. This is the proof sketched at the end of Lecture 27, and it is identical to the plane argument of Chapter 15 with a slanted prism in place of a slanted parallelogram.

<!-- visual:f17-2 -->

The figure shows one small piece of surface, its unit normal $\mathbf{n}$, the field vector $\mathbf{F}$ attached to it, and the slanted prism of fluid that crosses it in one unit of time. Notice that the height of the prism is only the part of $\mathbf{F}$ along $\mathbf{n}$. Tilting $\mathbf{F}$ until it lies along the surface flattens the prism to nothing.

### The first calculations: no integral needed

> **Worked example 17.4: flux of the radial field through a sphere**
>
> Let $S$ be the sphere $x^2 + y^2 + z^2 = a^2$, with the outward normal, and $\mathbf{F} = \langle x, y, z\rangle$.
>
> The outward normal at $(x, y, z)$ is parallel to the position vector, and has length 1 if we divide by $a$ (because $\sqrt{x^2 + y^2 + z^2} = a$ *on the sphere*):
>
> $\mathbf{n} = \frac{\langle x, y, z\rangle}{a}.$
>
> Then $\mathbf{F}\cdot\mathbf{n} = \dfrac{x^2 + y^2 + z^2}{a} = \dfrac{a^2}{a} = a$. This is a constant on the sphere, so
>
> $\iint_S \mathbf{F}\cdot\mathbf{n}\,dS = a\iint_S dS = a\cdot(\text{area of the sphere}) = a\cdot 4\pi a^2 = 4\pi a^3$.
>
> For $a = 3$ this is $108\pi$. With the inward normal the answer is $-108\pi$.
>
> The slogan of Lecture 27 is *"everything happens on the surface where we are doing the integral."* We replaced $x^2 + y^2 + z^2$ by $a^2$ because we are on the sphere. In a triple integral $x$, $y$, $z$ are independent; on a surface they are linked by the surface's equation, and we use that link freely.

> **Worked example 17.5: the inverse-square field and a sphere**
>
> Take the point-source field of Example 17.1(a), $\mathbf{F} = \langle x, y, z\rangle/\rho^3$ (so $c = 1$), and the sphere of radius $a$ centred at the origin, with the outward normal. On the sphere $\rho = a$, so $\mathbf{F} = \langle x, y, z\rangle/a^3$, and
>
> $\mathbf{F}\cdot\mathbf{n} = \frac{x^2 + y^2 + z^2}{a^4} = \frac{1}{a^2}, \qquad \iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \frac{1}{a^2}\cdot 4\pi a^2 = 4\pi$.
>
> The flux is $4\pi$ for *every* radius. The field weakens like $1/a^2$, the area grows like $a^2$, and the two cancel exactly. That is the quantitative meaning of "all the mass that leaves the source goes through every sphere around it": the source has a fixed strength. It is also the reason the inverse-square law and the number $4\pi$ are bound together in electrostatics. If the denominator $\rho^3$ is replaced by any other power $\rho^p$, so that the field has magnitude $\rho^{1-p}$ instead of $1/\rho^2$, the flux becomes $4\pi a^{3-p}$, which depends on the radius (Exercise 16).

> **Warning: flux through a surface is not the flux through its edge**
>
> A flux integral lives on a *surface* and uses the area element $dS$ (a two-dimensional measure). It is not the flux across a curve of Chapter 15. Do not mix $ds$ with $dS$, and do not forget that the normal $\mathbf{n}$ is a unit vector: if you use a normal that is not of length one, as we do in Section 17.8, it must come with its own matching area element.

## 17.6 Flux through planes, cylinders and spheres

For three families of surfaces both $\mathbf{n}$ and $dS$ are easy to find by looking at the picture. The method is always the same four steps.

1. Find the unit normal $\mathbf{n}$ (outward, up, ... as the problem says).
2. Choose two coordinates on the surface and find $dS$ in terms of them.
3. Form $\mathbf{F}\cdot\mathbf{n}$ and rewrite it in the same two coordinates, using the equation of the surface to eliminate the third variable.
4. Integrate over the two coordinates, with limits that describe the piece of surface asked for.

### Planes parallel to a coordinate plane

On the horizontal plane $z = c$ (or any piece of it: a square, a disc, an ellipse), the normal is vertical, $\mathbf{n} = \pm\mathbf{k}$, and a point is located by $x$ and $y$, so $dS = dx\,dy$. The product $\mathbf{F}\cdot\mathbf{n}\,dS$ is $\pm P(x, y, c)\,dx\,dy$, an ordinary double integral. For $x = c$ the normal is $\pm\mathbf{i}$ and $dS = dy\,dz$; for $y = c$ it is $\pm\mathbf{j}$ and $dS = dx\,dz$.

> **Worked example 17.6: flux through horizontal and vertical squares**
>
> Let $\mathbf{F} = \langle x, y, z\rangle$.
>
> (a) The square $0 \le x \le 1$, $0 \le y \le 1$ in the plane $z = 0$, normal upward. $\mathbf{F}\cdot\mathbf{n} = z = 0$, so the flux is $0$: the field lies in the plane there.
>
> (b) The same square lifted to the plane $z = 1$. Now $\mathbf{F}\cdot\mathbf{n} = z = 1$, so the flux is $\int_0^1\!\int_0^1 1\,dx\,dy = 1$.
>
> (c) The square $0 \le y \le 1$, $0 \le z \le 1$ in the plane $x = 2$, normal toward $+x$. Then $\mathbf{F}\cdot\mathbf{n} = x = 2$ and $dS = dy\,dz$, so the flux is $2\cdot 1 = 2$.
>
> Notice that in (a) the answer did not need an integral and in (b) the integrand is a constant: the flux of a field through a flat piece with constant $\mathbf{F}\cdot\mathbf{n}$ is $\mathbf{F}\cdot\mathbf{n}$ times the area.

### The cylinder

Take the cylinder $x^2 + y^2 = a^2$ (or a piece of it) with the outward normal.

**The normal.** The sides of a cylinder are vertical, so a normal is horizontal and has no $\mathbf{k}$-component. Seen from above, the cylinder is the circle $x^2 + y^2 = a^2$ and the normal is the outward normal of that circle, $\langle x, y\rangle/a$. So

$$
\mathbf{n} = \frac{\langle x, y, 0\rangle}{a}.
$$

**The area element.** Locate a point on the cylinder by the angle $\theta$ around the axis and the height $z$: $x = a\cos\theta$, $y = a\sin\theta$, $z = z$. A small change $\Delta\theta$ moves the point along a circle of radius $a$, a distance $a\,\Delta\theta$; a small change $\Delta z$ moves it straight up a distance $\Delta z$. The two moves are perpendicular, so the little piece is a rectangle of sides $a\,\Delta\theta$ and $\Delta z$:

$$
dS = a\,d\theta\,dz .
$$

(Unrolled onto a flat sheet, the cylinder is a rectangle $2\pi a$ wide, and $a\,d\theta$ is the width element. The whole side of a cylinder of height $h$ has area $2\pi a h$, as it should.)

> **Worked example 17.7: a piece of cylinder**
>
> Find the flux of $\mathbf{F} = \langle xz, y, 1\rangle$ outward through the part of the cylinder $x^2 + y^2 = 4$ in the first octant ($x, y \ge 0$) with $0 \le z \le 3$.
>
> Here $a = 2$, $\mathbf{n} = \langle x, y, 0\rangle/2$, $dS = 2\,d\theta\,dz$, and the piece is $0 \le \theta \le \pi/2$, $0 \le z \le 3$.
>
> The dot product: $\mathbf{F}\cdot\mathbf{n} = \dfrac{x\cdot xz + y\cdot y}{2} = \dfrac{x^2 z + y^2}{2}$. Multiply by $dS$ and then, as the lecture stresses, rewrite $x$ and $y$ in the *same* variables as $d\theta\,dz$, here $x = 2\cos\theta$, $y = 2\sin\theta$:
>
> $\mathbf{F}\cdot\mathbf{n}\,dS = (x^2 z + y^2)\,d\theta\,dz = (4z\cos^2\theta + 4\sin^2\theta)\,d\theta\,dz$.
>
> The inner integral over $z$ from $0$ to $3$ gives $18\cos^2\theta + 12\sin^2\theta$. Over $\theta$ from $0$ to $\pi/2$, each of $\cos^2\theta$ and $\sin^2\theta$ has integral $\pi/4$, so
>
> $\text{flux} = 18\cdot\frac{\pi}{4} + 12\cdot\frac{\pi}{4} = \frac{15\pi}{2}\approx 23.56$.
>
> Sanity check, one component at a time: the $\mathbf{k}$-component of $\mathbf{F}$ is tangent to the cylinder and contributes nothing, which is why the constant $1$ in $\mathbf{F}$ does not appear in the answer.

<!-- visual:f17-3 -->

### The sphere

Take the sphere $x^2 + y^2 + z^2 = a^2$ with the outward normal.

**The normal.** It is radial: $\mathbf{n} = \langle x, y, z\rangle/a$, exactly as in Example 17.4.

**The area element.** The natural coordinates are the two spherical angles, $\phi$ (measured down from the positive $z$-axis, "colatitude") and $\theta$ (around the axis, "longitude"). On the sphere $\rho = a$ is fixed, so only $\phi$ and $\theta$ vary, and

$$
x = a\sin\phi\cos\theta, \qquad y = a\sin\phi\sin\theta, \qquad z = a\cos\phi .
$$

Lecture 27 insists on a point of view here: do not think of $\phi$, $\theta$ as coordinates of space, but as a *parametrization of the sphere* by two variables. There is no $\rho$ to integrate.

A small change $\Delta\phi$ moves along a meridian, a circle of radius $a$, by arc length $a\,\Delta\phi$. A small change $\Delta\theta$ moves along a circle of latitude, whose radius is $a\sin\phi$, by arc length $a\sin\phi\,\Delta\theta$. These two moves are perpendicular, so the little piece is a rectangle of area

$$
dS = a^2\sin\phi\,d\phi\,d\theta .
$$

There is a second way to see it, used in Mattuck's notes. The volume element in spherical coordinates is $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$, which is (area) times (thickness $d\rho$). Dividing by the thickness and setting $\rho = a$ leaves the area. As a check, the whole sphere has area $\int_0^{2\pi}\!\int_0^\pi a^2\sin\phi\,d\phi\,d\theta = 4\pi a^2$.

> **Advice from the lecture:** when the integrand has several $x$'s, $y$'s and $z$'s, do the dot product $\mathbf{F}\cdot\mathbf{n}$ first, simplify using $x^2 + y^2 + z^2 = a^2$ wherever symmetry offers it, and only then substitute the angles.

> **Worked example 17.8: an octant of a sphere**
>
> Find the flux of $\mathbf{F} = \langle yz, zx, xy\rangle$ outward through the part of the sphere $x^2 + y^2 + z^2 = 4$ in the first octant.
>
> With $a = 2$: $\mathbf{n} = \langle x, y, z\rangle/2$ and $dS = 4\sin\phi\,d\phi\,d\theta$. The dot product is
>
> $\mathbf{F}\cdot\mathbf{n} = \frac{xyz + xyz + xyz}{2} = \frac{3xyz}{2}.$
>
> On the sphere $xyz = 8\sin^2\phi\cos\phi\sin\theta\cos\theta$. So
>
> $\mathbf{F}\cdot\mathbf{n}\,dS = \frac{3}{2}\cdot 8\sin^2\phi\cos\phi\sin\theta\cos\theta\cdot 4\sin\phi\,d\phi\,d\theta = 48\sin^3\phi\cos\phi\,\sin\theta\cos\theta\,d\phi\,d\theta$.
>
> The first octant means $0 \le \phi \le \pi/2$ and $0 \le \theta \le \pi/2$. The integral separates:
>
> $48\int_0^{\pi/2}\sin^3\phi\cos\phi\,d\phi\int_0^{\pi/2}\sin\theta\cos\theta\,d\theta = 48\cdot\frac14\cdot\frac12 = 6$.
>
> (Here $\int \sin^3\phi\cos\phi\,d\phi = \tfrac14\sin^4\phi$, and $\int\sin\theta\cos\theta\,d\theta = \tfrac12\sin^2\theta$.) In general the answer is $3a^4/8$, which gives $6$ for $a = 2$.

The next experiment uses a simpler field, $\mathbf{F} = \langle 0, 0, z\rangle$, on a *cap* of a sphere of radius $a = 2$ that reaches from the north pole down to the angle $\phi = \Phi$. Over the cap, $\mathbf{F}\cdot\mathbf{n}\,dS = z^2/a\cdot a^2\sin\phi\,d\phi\,d\theta = a^3\cos^2\phi\sin\phi\,d\phi\,d\theta$, so the flux is $\dfrac{2\pi a^3}{3}\big(1 - \cos^3\Phi\big)$. Drag the cap size and watch the flux, and notice what happens when the cap passes the equator.

<!-- visual:i17-1 -->

Notice three things. The flux never decreases, because $\mathbf{F}\cdot\mathbf{n} = z^2/a \ge 0$ everywhere: in the southern hemisphere both $\mathbf{F}$ and the outward normal point downward in the relevant sense (the field $z\,\mathbf{k}$ points down there, since $z < 0$). The curve flattens at the equator $\Phi = \pi/2$: there $z = 0$, so the field $z\,\mathbf{k}$ is the zero vector (and the normal is horizontal besides), and the flux per unit of $\Phi$, $2\pi a^3\cos^2\Phi\sin\Phi$, is zero. And at $\Phi = \pi/2$ the flux is exactly half of the final value $4\pi a^3/3$ (for $a = 2$, $16\pi/3$ out of $32\pi/3$), by the symmetry $z\to -z$.

## 17.7 The graph $z = f(x, y)$: $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$

Planes, cylinders and spheres do not cover every surface. A very large family is the **graph** of a function, $z = f(x, y)$ over a region $R$ of the $xy$-plane (the "shadow" of the surface). Lecture 28 reports that, with this formula, "90% of the problems that we will be looking at" can be done. We derive it now.

### The derivation

We want $\mathbf{n}\,dS$ for a tiny piece of the graph. Take a small rectangle in the plane with corner $(x, y)$ and sides $\Delta x$ and $\Delta y$. Above it lies a small piece of the surface. If the rectangle is small enough, the piece is almost a parallelogram, and we know that the cross product of two adjacent sides of a parallelogram has the area as its length and a perpendicular direction. So the cross product gives us $\mathbf{n}\,dS$ at once: *direction* and *size* in one step. That is why $\mathbf{n}\,dS$ is easier than $\mathbf{n}$ and $dS$ separately.

The corner of the surface piece above $(x, y)$ is $(x, y, f(x, y))$. Moving $\Delta x$ in the $x$-direction with $y$ fixed, the height changes by about $f_x\,\Delta x$ (this is the linear approximation of Chapter 7), so the first side is

$$
\mathbf{A} = \langle \Delta x,\ 0,\ f_x\,\Delta x\rangle .
$$

Moving $\Delta y$ in the $y$-direction, the second side is

$$
\mathbf{B} = \langle 0,\ \Delta y,\ f_y\,\Delta y\rangle .
$$

The cross product, written out with the determinant rule of Chapter 2:

$$
\mathbf{A}\times\mathbf{B} = \begin{vmatrix}\mathbf{i} & \mathbf{j} & \mathbf{k}\\ \Delta x & 0 & f_x\Delta x\\ 0 & \Delta y & f_y\Delta y\end{vmatrix}
= \big(0\cdot f_y\Delta y - f_x\Delta x\,\Delta y\big)\mathbf{i} - \big(f_y\Delta x\,\Delta y - 0\big)\mathbf{j} + \big(\Delta x\,\Delta y - 0\big)\mathbf{k} .
$$

Every term carries the factor $\Delta x\,\Delta y$. Factor it out and let the rectangle shrink:

$$
\boxed{\ \mathbf{n}\,dS = \langle -f_x,\ -f_y,\ 1\rangle\,dx\,dy\quad(\mathbf{n}\text{ pointing up}).\ }
$$

The $\mathbf{k}$-component is $+1$, so this vector points *up*: the normal makes an acute angle with $\mathbf{k}$. (If you take $\mathbf{B}\times\mathbf{A}$ instead, you get the negative, which is the downward normal: $\langle f_x, f_y, -1\rangle\,dx\,dy$.) Its length is the area element:

$$
dS = \sqrt{f_x^2 + f_y^2 + 1}\;dx\,dy .
$$

Neither $\mathbf{n}$ nor $dS$ taken alone is nice, since they contain the square root, but their product is polynomial in the derivatives.

<!-- visual:f17-4 -->

### Sanity checks

- **Horizontal plane.** $z = c$ has $f_x = f_y = 0$, so $\mathbf{n}\,dS = \langle 0, 0, 1\rangle\,dx\,dy$: $\mathbf{n} = \mathbf{k}$ and $dS = dx\,dy$, as in Section 17.6.
- **A slope of one.** For $z = x$ the surface is a plane tilted at $45^\circ$. Then $\mathbf{n}\,dS = \langle -1, 0, 1\rangle\,dx\,dy$ with length $\sqrt2\,dx\,dy$: the tilted plane has $\sqrt 2$ times the area of its shadow, which is $1/\cos 45^\circ$.
- **The sphere.** For the upper hemisphere $z = \sqrt{a^2 - x^2 - y^2}$, $f_x = -x/z$, $f_y = -y/z$, so $\mathbf{n}\,dS = \langle x/z, y/z, 1\rangle\,dx\,dy$ and $dS = (a/z)\,dx\,dy$. This blows up at the equator $z = 0$, where the hemisphere is vertical and the shadow description fails (a limitation discussed below).

### The procedure for flux through a graph

Lecture 28 and the problem-set solutions give the same recipe. For $\iint_S \mathbf{F}\cdot\mathbf{n}\,dS$ over a graph:

1. Write $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$ (or its negative, if the problem asks for the downward normal).
2. Compute $\mathbf{F}\cdot\mathbf{n}\,dS$.
3. **Eliminate $z$** using $z = f(x, y)$. The integrand must be a function of $x$ and $y$ only, because the surface integral has become a double integral in $x$ and $y$.
4. Find the shadow $R$ of the surface in the $xy$-plane and integrate over it, switching to polar coordinates if $R$ is a disc.

The order matters. Lecture 28 warns that this is "one of the most sticky and tricky points": determine the limits for $x$ and $y$ *after* you have removed $z$, and note that the part of the story that comes from the *field* is only the vector $\mathbf{F}$; everything else (the formula for $\mathbf{n}\,dS$ and the limits) comes from the *surface*. So if you want the flux of another field through the same surface, only $\mathbf{F}$ changes.

> **Worked example 17.9: a tilted plane**
>
> Find the flux of $\mathbf{F} = \langle x, y, z\rangle$ upward through the part of the plane $3x + y + z = 3$ in the first octant.
>
> Solve for $z$: $z = 3 - 3x - y$, so $f_x = -3$, $f_y = -1$ and, for the upward normal,
>
> $\mathbf{n}\,dS = \langle 3, 1, 1\rangle\,dx\,dy$.
>
> Then $\mathbf{F}\cdot\mathbf{n}\,dS = (3x + y + z)\,dx\,dy$. Now eliminate $z$: $3x + y + (3 - 3x - y) = 3$. The integrand is the constant $3$, as it must be (the dot product of the field with the normal is the same as the equation of the plane's left side, evaluated on the plane).
>
> The shadow $R$ is the triangle in the $xy$-plane cut out by $x \ge 0$, $y \ge 0$, $z \ge 0$, i.e. $3x + y \le 3$: vertices $(0, 0)$, $(1, 0)$, $(0, 3)$, area $\tfrac12\cdot 1\cdot 3 = \tfrac32$. So
>
> $\text{flux} = \iint_R 3\,dx\,dy = 3\cdot\frac32 = \frac92$.
>
> *Cross-check without calculus.* The plane is at distance $d = 3/\sqrt{11}$ from the origin, and $\mathbf{F}\cdot\mathbf{n}$ is the constant $3/\sqrt{11}$ because $\mathbf{n} = \langle 3, 1, 1\rangle/\sqrt{11}$. The area of the triangle with vertices $(1, 0, 0)$, $(0, 3, 0)$, $(0, 0, 3)$ is $\tfrac12|\langle -1, 3, 0\rangle\times\langle -1, 0, 3\rangle| = \tfrac12|\langle 9, 3, 3\rangle| = \tfrac{3\sqrt{11}}{2}$. The product is $\frac{3}{\sqrt{11}}\cdot\frac{3\sqrt{11}}{2} = \frac92$. The two methods agree.

> **Worked example 17.10: a downward-pointing outward normal**
>
> Let $S$ be the part of the paraboloid $z = x^2 + y^2$ below the plane $z = 4$, and $\mathbf{F} = \langle x, y, 3 - z\rangle$. Find the flux through $S$ with the **outward** normal, the one pointing away from the $z$-axis.
>
> Draw the bowl. On the outside of a bowl that opens upward, the normal points outward *and downward*, so its $\mathbf{k}$-component is negative. We therefore use the downward version of the formula, with $f_x = 2x$, $f_y = 2y$:
>
> $\mathbf{n}\,dS = \langle f_x, f_y, -1\rangle\,dx\,dy = \langle 2x, 2y, -1\rangle\,dx\,dy$.
>
> Then $\mathbf{F}\cdot\mathbf{n}\,dS = \big(2x^2 + 2y^2 - (3 - z)\big)dx\,dy$. Eliminating $z = x^2 + y^2 = r^2$:
>
> $2r^2 - 3 + r^2 = 3r^2 - 3$.
>
> The shadow is the disc $r \le 2$ (the paraboloid meets $z = 4$ where $x^2 + y^2 = 4$). In polar coordinates:
>
> $\text{flux} = \int_0^{2\pi}\!\!\int_0^2 (3r^2 - 3)\,r\,dr\,d\theta = 2\pi\Big[\tfrac34 r^4 - \tfrac32 r^2\Big]_0^2 = 2\pi(12 - 6) = 12\pi$.
>
> Check the sign: near the rim the field has a large outward component $x, y$ and the normal points outward, so a positive contribution is right; near the vertex $z$ is small, $\mathbf{F}\approx\langle 0, 0, 3\rangle$ points up while the outward normal points down, giving the negative integrand $3r^2 - 3 < 0$ for $r < 1$. The positive rim wins, so $12\pi$ is plausible. With the inward normal the flux would be $-12\pi$.

### When the graph description fails

The formula needs $z = f(x, y)$ to be a *function*: every point of the shadow must lie under exactly one point of the surface, and $f$ must be differentiable. A full sphere is not a graph; a vertical wall (a cylinder) is not a graph over the $xy$-plane at all. For a closed surface you split into two graphs (the top and bottom hemispheres, with $\mathbf{n}$ outward on each) or, better, use a parametrization suited to the shape, as in Section 17.6. Where the surface is steep, $f_x$ and $f_y$ become large and the integrals become awkward; where it is vertical, the formula fails outright. Section 17.8 gives the fix: project onto a different coordinate plane.

## 17.8 Other ways to find $\mathbf{n}\,dS$

### A general normal vector

Suppose you do not have $z$ as a function of $x$ and $y$, but you do know *some* normal vector $\mathbf{N}$ to the surface, not necessarily of length one. (The bold vector $\mathbf{N}$ is a normal vector; it has nothing to do with the second component $N$ of a field $\mathbf{F} = \langle M, N, P\rangle$.) This is common. For a plane $ax + by + cz = d$ the vector $\langle a, b, c\rangle$ is normal. For a surface $g(x, y, z) = 0$ the gradient $\nabla g$ is normal (it is perpendicular to level surfaces, Chapter 8).

We relate the area of a piece of surface, $\Delta S$, to the area of its shadow, $\Delta A = \Delta x\,\Delta y$. Let $\alpha$ be the angle between the surface and the horizontal, between $0$ and $90^\circ$. It equals the angle between the line of $\mathbf{N}$ and the vertical, because the angle between two planes (here the tangent plane and the $xy$-plane) is the angle between their normal lines. If $\mathbf{N}$ happens to point downward, the angle between $\mathbf{N}$ and $\mathbf{k}$ is $180^\circ - \alpha$ instead, which is why an absolute value appears below. Take a small rectangle on the surface with one horizontal side and the other side running straight up the slope (perpendicular to the first). Projecting vertically onto the $xy$-plane leaves the horizontal side unchanged and shortens the slanted side by the factor $\cos\alpha$. The two projected sides are still perpendicular, so the shadow is a rectangle and

$$
\Delta A = \Delta S\cos\alpha , \qquad \cos\alpha = \frac{|\mathbf{N}\cdot\mathbf{k}|}{|\mathbf{N}|} .
$$

(The picture: a plot of land on a cliff side has more area than the same plot drawn on a map.) Solve for $\Delta S$:

$$
\Delta S = \frac{|\mathbf{N}|}{|\mathbf{N}\cdot\mathbf{k}|}\,\Delta A .
$$

This is Mattuck's formula (16b): for a level surface $g(x, y, z) = c$, take $\mathbf{N} = \nabla g$, so $\mathbf{N}\cdot\mathbf{k} = g_z$ and $dS = |\nabla g|/|g_z|\,dx\,dy$.

Multiply by the unit normal $\mathbf{n}$. Since $|\mathbf{N}|\,\mathbf{n} = \pm\mathbf{N}$ (same length, same line, maybe opposite direction), we get $\mathbf{n}\,\Delta S = \pm\mathbf{N}/|\mathbf{N}\cdot\mathbf{k}|\,\Delta A$. Finally $|\mathbf{N}\cdot\mathbf{k}|$ is either $\mathbf{N}\cdot\mathbf{k}$ or $-(\mathbf{N}\cdot\mathbf{k})$, and that extra sign can be absorbed into the $\pm$:

$$
\boxed{\ \mathbf{n}\,dS = \pm\frac{\mathbf{N}}{\mathbf{N}\cdot\mathbf{k}}\,dx\,dy\ }
$$

with the sign chosen to make $\mathbf{n}$ the normal you want. The vector $\mathbf{N}/(\mathbf{N}\cdot\mathbf{k})$ always has $\mathbf{k}$-component exactly $1$, whatever the sign of $\mathbf{N}\cdot\mathbf{k}$ and whatever the length of $\mathbf{N}$, so with the plus sign it is the *upward* choice and with the minus sign the downward choice. The identical argument projecting onto the $yz$-plane gives $\pm\mathbf{N}/(\mathbf{N}\cdot\mathbf{i})\,dy\,dz$, and onto the $xz$-plane $\pm\mathbf{N}/(\mathbf{N}\cdot\mathbf{j})\,dx\,dz$. The formula fails when the denominator is zero: the surface is perpendicular to the plane you project onto, and its shadow is only a curve.

Before the consistency check, try the formula on a plane. The surface is $z = c - ax - by$ over the unit square $0 \le x, y \le 1$, so that $\mathbf{N} = \langle a, b, 1\rangle$ and $\mathbf{n}\,dS = \langle a, b, 1\rangle\,dx\,dy$. For a constant field $\mathbf{F}$ the flux is $\mathbf{F}\cdot\langle a, b, 1\rangle$ times the shadow area $1$, while the true area of the tilted patch is $\sqrt{1 + a^2 + b^2}$. Change the slopes and the field and compare.

<!-- visual:i17-2 -->

**Consistency with the graph formula.** If the surface is $z - f(x, y) = 0$, then $g = z - f$ has gradient $\mathbf{N} = \langle -f_x, -f_y, 1\rangle$ and $\mathbf{N}\cdot\mathbf{k} = 1$. The boxed formula returns $\langle -f_x, -f_y, 1\rangle\,dx\,dy$, as before. The new formula is more general because you never have to solve for $z$.

<!-- visual:f17-5 -->

> **Worked example 17.11: the sphere again, three ways**
>
> Find the flux of $\mathbf{F} = \langle 0, 0, z\rangle$ outward through the upper hemisphere $x^2 + y^2 + z^2 = 9$, $z \ge 0$.
>
> *Way 1 (angles).* $\mathbf{n} = \langle x, y, z\rangle/3$ and $dS = 9\sin\phi\,d\phi\,d\theta$, so $\mathbf{F}\cdot\mathbf{n} = z^2/3 = 3\cos^2\phi$. Then
>
> $\int_0^{2\pi}\!\!\int_0^{\pi/2} 3\cos^2\phi\cdot 9\sin\phi\,d\phi\,d\theta = 27\cdot 2\pi\Big[-\tfrac13\cos^3\phi\Big]_0^{\pi/2} = 27\cdot 2\pi\cdot\frac13 = 18\pi$.
>
> *Way 2 (general normal).* The surface is $g = x^2 + y^2 + z^2 - 9 = 0$, and we may take $\mathbf{N} = \langle x, y, z\rangle$ (half of the gradient; any multiple will do). Then $\mathbf{N}\cdot\mathbf{k} = z > 0$ on the open hemisphere, so
>
> $\mathbf{n}\,dS = \frac{\langle x, y, z\rangle}{z}\,dx\,dy = \Big\langle\frac xz, \frac yz, 1\Big\rangle dx\,dy ,$
>
> upward and so outward on the upper hemisphere. Then $\mathbf{F}\cdot\mathbf{n}\,dS = z\,dx\,dy$ and $z = \sqrt{9 - r^2}$ on the shadow disc $r \le 3$:
>
> $\int_0^{2\pi}\!\!\int_0^3\sqrt{9 - r^2}\;r\,dr\,d\theta = 2\pi\Big[-\tfrac13(9 - r^2)^{3/2}\Big]_0^3 = 2\pi\cdot\frac{27}{3} = 18\pi$.
>
> *Way 3 (a preview of Chapter 18, used only as a check).* Close the hemisphere with the flat disc $z = 0$, $r \le 3$, whose outward normal is $-\mathbf{k}$. On that disc $\mathbf{F}\cdot\mathbf{n} = -z = 0$, so the disc carries no flux. The divergence theorem then says the flux through the hemisphere equals $\iiint \operatorname{div}\mathbf{F}\,dV$ over the half-ball, and $\operatorname{div}\langle 0, 0, z\rangle = 1$, so the flux is the half-ball's volume $\tfrac23\pi\cdot 27 = 18\pi$. All three ways give $18\pi$.

### Using a parametrization

Sometimes neither $z = f(x, y)$ nor a convenient normal is available. A completely general description of a surface is a **parametrization**

$$
\mathbf{r}(u, v) = \langle x(u, v),\ y(u, v),\ z(u, v)\rangle , \qquad (u, v)\text{ in a region } D \text{ of the } uv\text{-plane}.
$$

A small rectangle $\Delta u\times\Delta v$ in $D$ maps to a small curvy parallelogram on the surface, with sides

$$
\frac{\partial\mathbf{r}}{\partial u}\,\Delta u \qquad\text{and}\qquad \frac{\partial\mathbf{r}}{\partial v}\,\Delta v ,
$$

since $\partial\mathbf{r}/\partial u$ is how the position changes when only $u$ changes (the same way a velocity vector $d\mathbf{r}/dt$ describes motion along a curve). The cross product of the two sides gives both the normal direction and the area:

$$
\boxed{\ \mathbf{n}\,dS = \pm\,\frac{\partial\mathbf{r}}{\partial u}\times\frac{\partial\mathbf{r}}{\partial v}\;du\,dv .\ }
$$

The sign selects the orientation. Two tests show that this one formula contains everything before it.

*The graph.* Take $u = x$, $v = y$, $\mathbf{r} = \langle x, y, f(x, y)\rangle$. Then $\mathbf{r}_x = \langle 1, 0, f_x\rangle$, $\mathbf{r}_y = \langle 0, 1, f_y\rangle$, and $\mathbf{r}_x\times\mathbf{r}_y = \langle -f_x, -f_y, 1\rangle$. This is the formula of Section 17.7.

*The cylinder.* Take $u = \theta$, $v = z$, $\mathbf{r} = \langle a\cos\theta, a\sin\theta, z\rangle$. Then $\mathbf{r}_\theta = \langle -a\sin\theta, a\cos\theta, 0\rangle$, $\mathbf{r}_z = \langle 0, 0, 1\rangle$, and

$$
\mathbf{r}_\theta\times\mathbf{r}_z = \langle a\cos\theta\cdot 1 - 0,\ -(-a\sin\theta\cdot 1 - 0),\ 0\rangle = \langle a\cos\theta, a\sin\theta, 0\rangle = a\,\mathbf{n}_{\text{out}} ,
$$

with length $a$. So $\mathbf{n}\,dS = \langle\cos\theta, \sin\theta, 0\rangle\,a\,d\theta\,dz$: the outward normal and $dS = a\,d\theta\,dz$, exactly as found by drawing the picture.

The sphere works the same way with a lot more algebra; the lecturer recommends it as an exercise to see the formulas fit together, but advises that the special formulas of Section 17.6 are the useful ones. The parametric formula pays off for surfaces with no simple special form. Exercises 10 and 11 practise it on two surfaces you can also treat as graphs (a cone and a paraboloid), so that you can compare the two methods.

### Summary of the ways of finding $\mathbf{n}\,dS$

| Surface | Variables | $\mathbf{n}\,dS$ |
|---|---|---|
| Horizontal plane $z = c$ | $x, y$ | $\pm\mathbf{k}\,dx\,dy$ |
| Cylinder $x^2 + y^2 = a^2$ | $\theta, z$ | $\pm\langle\cos\theta, \sin\theta, 0\rangle\,a\,d\theta\,dz$ |
| Sphere of radius $a$ | $\phi, \theta$ | $\pm\dfrac{\langle x, y, z\rangle}{a}\,a^2\sin\phi\,d\phi\,d\theta$ |
| Graph $z = f(x, y)$ | $x, y$ | $\pm\langle -f_x, -f_y, 1\rangle\,dx\,dy$ |
| Any normal $\mathbf{N}$, $\mathbf{N}\cdot\mathbf{k}\ne0$ | $x, y$ | $\pm\dfrac{\mathbf{N}}{\mathbf{N}\cdot\mathbf{k}}\,dx\,dy$ |
| Parametrization $\mathbf{r}(u, v)$ | $u, v$ | $\pm\mathbf{r}_u\times\mathbf{r}_v\,du\,dv$ |

## 17.9 Where flux goes next, and what to remember

### Applications

Flux is the bookkeeping device for anything that moves through a boundary: mass or volume of fluid through a membrane or a pipe cross-section, heat through a wall (the field is the heat flow vector), electric field lines through a closed surface (the flux of the point-charge field is $4\pi$ times the charge in the convenient units of Example 17.5), and the mass-transport rates of weather and ocean models. The surface integral of a function does the geometry of shells: area, mass, charge and centre of mass. Both are the same Riemann-sum idea.

### A preview of the divergence theorem

Chapter 15 introduced Green's theorem in normal form, turning flux out of a closed curve into a double integral of the divergence. Lecture 28 closes by stating the space version, called the divergence theorem (or Gauss's theorem): if $S$ is a closed surface with outward normal $\mathbf{n}$ enclosing a region $D$, and $\mathbf{F}$ is continuously differentiable on $D$ and its boundary, then

$$
\iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D \operatorname{div}\mathbf{F}\,dV , \qquad \operatorname{div}\mathbf{F} = M_x + N_y + P_z .
$$

The next chapter proves it and uses it. Here is a numerical check that it is believable. For $\mathbf{F} = \langle x, y, z\rangle$ the divergence is $1 + 1 + 1 = 3$ and the ball of radius $a$ has volume $\tfrac43\pi a^3$, so the right side is $3\cdot\tfrac43\pi a^3 = 4\pi a^3$, the value found in Example 17.4 by a completely different route.

This also explains the lecturer's remark that the answer $\tfrac43\pi a^3$ for the field $z\,\mathbf{k}$ through a sphere "looks a lot like" the volume of a ball: $\operatorname{div}(z\,\mathbf{k}) = 1$, and the integral of $1$ over the ball is its volume.

### Limitations

- **Orientation is part of the data.** A flux has no sign until $\mathbf{n}$ is chosen. State the choice in every answer.
- **Smoothness.** The formulas need a surface with a continuous normal. A cube is piecewise smooth: compute the flux through each face and add, using the outward normal on each.
- **Uniqueness of the shadow.** The graph formula fails where the surface is vertical or folds back over itself; use another projection or a parametrization.
- **Always eliminate the third variable.** A surface integral becomes a double integral, so an integrand containing $x$, $y$ and $z$ must be rewritten with the two surface variables.

> **Key idea: flux through a surface**
>
> The flux of $\mathbf{F}$ through an oriented surface $S$ is $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iint_S\mathbf{F}\cdot d\mathbf{S}$, the net rate at which the field crosses $S$ in the direction of $\mathbf{n}$. To compute it, find the oriented area element $d\mathbf{S} = \mathbf{n}\,dS$ in two surface variables, take the dot product with $\mathbf{F}$, eliminate the third variable using the equation of the surface, and integrate over the range of the two variables.

## 17.10 Exercises

1. **(Concept)** (a) Write the velocity field of a fluid rotating with constant angular velocity $\omega$ about the $x$-axis, in the direction given by the right-hand rule with the thumb along $+x$. (b) Find its speed at $(5, 3, 4)$. (c) Verify that the field of Example 17.1(c), rotation about the $y$-axis, is perpendicular to the position vector $\langle x, y, z\rangle$ at the point $(1, 2, 3)$, and say why that is expected.
2. **(Concept)** Without evaluating any integral, find the flux through the sphere $x^2 + y^2 + z^2 = 4$ with outward normal of (a) $\mathbf{F} = \langle x, y, z\rangle$; (b) $\mathbf{F} = \langle -y, x, 0\rangle$; and, through the flat disc $x^2 + y^2 \le 4$ in the plane $z = 7$ with the *downward* normal, of (c) $\mathbf{F} = \langle 0, 0, 5\rangle$. Give the reason for each.
3. **(Computation)** Let $\mathbf{F} = \langle x, y, z\rangle$ and let $C$ be the cube $0 \le x, y, z \le 2$. Find the outward flux through each of the six faces and the total.
4. **(Computation)** Find the flux of $\mathbf{F} = \langle x^2, xy, z\rangle$ outward through the part of the cylinder $x^2 + y^2 = 9$ with $x \ge 0$, $y \ge 0$ and $0 \le z \le 2$.
5. **(Computation and concept)** On the unit sphere $x^2 + y^2 + z^2 = 1$, outward normal: (a) show, with a symmetry argument and without integrating, that the flux of $\langle x^2, y^2, z^2\rangle$ is $0$; (b) compute the flux of $\langle 0, 0, z^2\rangle$ through the upper hemisphere $z \ge 0$.
6. **(Computation)** Find the upward flux of $\mathbf{F} = \langle x, y, z\rangle$ through the part of the paraboloid $z = 4 - x^2 - y^2$ that lies above the $xy$-plane.
7. **(Computation)** Find the upward flux of $\mathbf{F} = \langle x, 0, z\rangle$ through the part of the plane $x + 2y + 2z = 2$ in the first octant.
8. **(Computation)** Use the graph formula $dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$ to find (a) the area of the upper hemisphere of radius $a$, using $z = \sqrt{a^2 - x^2 - y^2}$; (b) the area of the cone $z = \sqrt{x^2 + y^2}$ for $0 \le z \le 2$.
9. **(Derivation)** Project onto the $yz$-plane instead: derive $\mathbf{n}\,dS = \pm\mathbf{N}/(\mathbf{N}\cdot\mathbf{i})\,dy\,dz$ from the area-ratio argument, then use it with $\mathbf{N} = \langle x, y, z\rangle$ to find the flux of $\mathbf{F} = \langle x, 0, 0\rangle$ outward through the half-sphere $x^2 + y^2 + z^2 = 9$, $x \ge 0$.
10. **(Parametrization)** The cone is parametrized by $\mathbf{r}(u, v) = \langle u\cos v, u\sin v, u\rangle$, $0 \le u \le 2$, $0 \le v \le 2\pi$. (a) Compute $\mathbf{r}_u\times\mathbf{r}_v$. (b) Find the flux of $\mathbf{k}$ through the cone with the normal whose $\mathbf{k}$-component is positive. (c) Find the flux of $\langle x, y, z\rangle$ with the same normal, and explain the answer geometrically.
11. **(Proof)** Parametrize the paraboloid $z = x^2 + y^2$ by $\mathbf{r}(u, v) = \langle u\cos v, u\sin v, u^2\rangle$. Show that $\mathbf{r}_u\times\mathbf{r}_v\,du\,dv$ equals $\langle -z_x, -z_y, 1\rangle\,dx\,dy$ after the substitution $x = u\cos v$, $y = u\sin v$, and explain where the extra factor $u$ goes.
12. **(Application)** The wind outside a window has velocity $\mathbf{v} = \langle 2, 1, 3\rangle$ metres per second and air density $1.2\ \text{kg/m}^3$. The window is a flat rectangle of $1.5\ \text{m}$ by $2\ \text{m}$ whose unit normal pointing into the room is $\mathbf{n} = \langle 0, 0.6, 0.8\rangle$. Find the volume of air and the mass of air entering the room per second.
13. **(Concept)** True or false, with a reason. (a) The flux of the constant field $\mathbf{k}$ through the whole unit sphere is $0$. (b) Its flux through the upper unit hemisphere with the outward normal is $\pi$. (c) If $\mathbf{F}\cdot\mathbf{n} > 0$ at every point of a closed surface with the outward normal, then the flux is positive. (d) The vector $\langle -f_x, -f_y, 1\rangle$ is a unit normal to the graph of $f$.
14. **(Computation)** Find the upward flux of $\mathbf{F} = \langle -y, x, z\rangle$ through the part of $z = 1 - x^2 - y^2$ above the $xy$-plane.
15. **(Computation)** (Adapted from Mattuck, Example 4, which only sets the integral up.) Find the flux of $\mathbf{F} = \langle x, y, z\rangle$ through the part of the ellipsoid $4x^2 + y^2 + 4z^2 = 4$ in the first octant, with the normal pointing up. Use $\mathbf{N} = \nabla(4x^2 + y^2 + 4z^2)$.
16. **(Proof)** Show that the flux of $\mathbf{F} = \langle x, y, z\rangle/\rho^p$ outward through the sphere of radius $a$ about the origin equals $4\pi a^{3-p}$. For which $p$ is it independent of $a$? What are the values for $p = 2$, $a = 2$ and for $p = 4$, $a = 2$?
17. **(Application)** A thin shell has the shape of the upper hemisphere $x^2 + y^2 + z^2 = 4$, $z \ge 0$, and surface density $\delta = z$ (grams per square centimetre, lengths in centimetres). Find its mass and the height of its centre of mass.

### Solutions

> **Solution 17.1**
>
> (a) By the same reasoning as in Example 17.1(b), (c): the flow in the $yz$-plane is a planar rotation, counterclockwise as seen from $+x$ (right-hand rule), so the velocity at $(y, z)$ is $\omega\langle -z, y\rangle$ in the components $(y, z)$ and has no $x$-component: $\mathbf{F} = \omega\langle 0, -z, y\rangle$. Check at $(0, 1, 0)$: velocity $\omega\langle 0, 0, 1\rangle$, pointing up, in the sense of rotation from $+y$ toward $+z$.
>
> (b) At $(5, 3, 4)$ the velocity is $\omega\langle 0, -4, 3\rangle$ with speed $\omega\sqrt{16 + 9} = 5\omega$, the distance $\sqrt{3^2 + 4^2} = 5$ from the $x$-axis times $\omega$.
>
> (c) At $(1, 2, 3)$ the field $\omega\langle z, 0, -x\rangle$ is $\omega\langle 3, 0, -1\rangle$. Its dot product with $\langle 1, 2, 3\rangle$ is $3 + 0 - 3 = 0$. This is expected: the motion goes around the axis, so it is perpendicular to the part of the position vector that points away from the axis, namely $\langle 1, 0, 3\rangle$, and the field has no $y$-component, so the $y$-part of the position does not enter the dot product.

> **Solution 17.2**
>
> (a) $\mathbf{n} = \langle x, y, z\rangle/2$, so $\mathbf{F}\cdot\mathbf{n} = (x^2 + y^2 + z^2)/2 = 4/2 = 2$ everywhere on the sphere. The flux is $2\times$ area $= 2\cdot 4\pi\cdot 4 = 32\pi$.
>
> (b) $\mathbf{F}\cdot\mathbf{n} = (-xy + yx + 0)/2 = 0$ at every point: the field is tangent to the sphere (it is the rotation about the $z$-axis, whose paths are circles of latitude). Flux $0$.
>
> (c) The downward normal is $-\mathbf{k}$, so $\mathbf{F}\cdot\mathbf{n} = -5$, constant. The disc has area $4\pi$. Flux $= -5\cdot 4\pi = -20\pi$. The field crosses the disc upward, against the chosen normal.

> **Solution 17.3**
>
> On each face $\mathbf{F}\cdot\mathbf{n}$ is constant, so the flux is $\mathbf{F}\cdot\mathbf{n}$ times the area, $2\cdot 2 = 4$.
>
> - Face $x = 2$, $\mathbf{n} = \mathbf{i}$: $\mathbf{F}\cdot\mathbf{n} = x = 2$; flux $8$.
> - Face $x = 0$, $\mathbf{n} = -\mathbf{i}$: $\mathbf{F}\cdot\mathbf{n} = -x = 0$; flux $0$.
> - Face $y = 2$ and $y = 0$: $8$ and $0$.
> - Face $z = 2$ and $z = 0$: $8$ and $0$.
>
> The total is $3\cdot 8 = 24$. This is $3\times$ the volume $2^3 = 8$ of the cube. The factor $3$ is $\operatorname{div}\mathbf{F} = 1 + 1 + 1$, as the divergence theorem of Chapter 18 will explain.

> **Solution 17.4**
>
> With $a = 3$: $\mathbf{n} = \langle x, y, 0\rangle/3$, $dS = 3\,d\theta\,dz$, $0 \le \theta \le \pi/2$, $0 \le z \le 2$. Then
>
> $\mathbf{F}\cdot\mathbf{n} = \frac{x\cdot x^2 + y\cdot xy}{3} = \frac{x(x^2 + y^2)}{3} = \frac{x\cdot 9}{3} = 3x = 9\cos\theta$.
>
> So $\mathbf{F}\cdot\mathbf{n}\,dS = 27\cos\theta\,d\theta\,dz$ and the flux is $27\int_0^{\pi/2}\cos\theta\,d\theta\int_0^2 dz = 27\cdot 1\cdot 2 = 54$.

> **Solution 17.5**
>
> (a) On the unit sphere $\mathbf{n} = \langle x, y, z\rangle$, so $\mathbf{F}\cdot\mathbf{n} = x^3 + y^3 + z^3$. The map $(x, y, z)\mapsto(-x, -y, -z)$ takes the sphere onto itself and preserves area, but changes the sign of the integrand. So the integral $I$ satisfies $I = -I$, hence $I = 0$.
>
> (b) $\mathbf{F}\cdot\mathbf{n} = z^3 = \cos^3\phi$ and $dS = \sin\phi\,d\phi\,d\theta$, so the flux is $\int_0^{2\pi}\!\int_0^{\pi/2}\cos^3\phi\sin\phi\,d\phi\,d\theta = 2\pi\big[-\tfrac14\cos^4\phi\big]_0^{\pi/2} = 2\pi\cdot\tfrac14 = \dfrac{\pi}{2}$.

> **Solution 17.6**
>
> $z = 4 - x^2 - y^2$ gives $z_x = -2x$, $z_y = -2y$, so the upward $\mathbf{n}\,dS = \langle 2x, 2y, 1\rangle\,dx\,dy$. Then $\mathbf{F}\cdot\mathbf{n}\,dS = (2x^2 + 2y^2 + z)\,dx\,dy$ and with $z = 4 - r^2$ this is $(2r^2 + 4 - r^2) = r^2 + 4$. The surface meets $z = 0$ where $r = 2$, so the shadow is the disc $r \le 2$:
>
> $\text{flux} = \int_0^{2\pi}\!\!\int_0^2 (r^2 + 4)\,r\,dr\,d\theta = 2\pi\Big[\tfrac{r^4}{4} + 2r^2\Big]_0^2 = 2\pi(4 + 8) = 24\pi$.

> **Solution 17.7**
>
> Solve for $z$: $z = 1 - \tfrac12 x - y$, so $z_x = -\tfrac12$, $z_y = -1$ and $\mathbf{n}\,dS = \langle \tfrac12, 1, 1\rangle\,dx\,dy$ (upward). $\mathbf{F}\cdot\mathbf{n}\,dS = \big(\tfrac12 x + z\big)\,dx\,dy = \big(\tfrac12 x + 1 - \tfrac12 x - y\big)\,dx\,dy = (1 - y)\,dx\,dy$.
>
> The plane meets the axes at $x = 2$, $y = 1$, $z = 1$, so the shadow is the triangle $0 \le x \le 2$, $0 \le y \le 1 - x/2$:
>
> $\int_0^2\!\!\int_0^{1 - x/2}(1 - y)\,dy\,dx = \int_0^2\Big[(1 - \tfrac x2) - \tfrac12(1 - \tfrac x2)^2\Big]dx$.
>
> Substituting $t = 1 - x/2$ ($dx = -2\,dt$, $t$ from $1$ to $0$): $2\int_0^1\big(t - \tfrac12 t^2\big)dt = 2\big(\tfrac12 - \tfrac16\big) = \tfrac23$.

> **Solution 17.8**
>
> (a) $z_x = -x/z$, $z_y = -y/z$, so $dS = \sqrt{1 + (x^2 + y^2)/z^2}\,dx\,dy = \sqrt{(z^2 + x^2 + y^2)/z^2}\,dx\,dy = (a/z)\,dx\,dy$. The shadow is the disc $r \le a$ and $z = \sqrt{a^2 - r^2}$:
>
> $\text{area} = \int_0^{2\pi}\!\!\int_0^a\frac{a\,r}{\sqrt{a^2 - r^2}}\,dr\,d\theta = 2\pi a\Big[-\sqrt{a^2 - r^2}\Big]_0^a = 2\pi a^2$.
>
> The integral is improper at $r = a$ (the vertical equator) but converges.
>
> (b) $z = \sqrt{x^2 + y^2}$, $z_x = x/z$, $z_y = y/z$ and $z_x^2 + z_y^2 = 1$ (away from the apex), so $dS = \sqrt2\,dx\,dy$. The shadow is the disc $r \le 2$ of area $4\pi$, so the area is $4\sqrt2\,\pi \approx 17.77$. (Check: a cone with slant height $2\sqrt2$ and base radius $2$ has lateral area $\pi r\ell = \pi\cdot 2\cdot 2\sqrt2 = 4\sqrt2\pi$.)

> **Solution 17.9**
>
> *Derivation.* Let $\beta$ be the angle between the surface piece and the $yz$-plane, which equals the angle between $\mathbf{N}$ and $\mathbf{i}$ (the normal to the $yz$-plane). Projecting onto the $yz$-plane keeps one side and shortens the other by $\cos\beta$, so $\Delta A_{yz} = \Delta S\cos\beta$ with $\cos\beta = |\mathbf{N}\cdot\mathbf{i}|/|\mathbf{N}|$. Hence $\Delta S = |\mathbf{N}|\,\Delta A_{yz}/|\mathbf{N}\cdot\mathbf{i}|$, and multiplying by $\mathbf{n} = \pm\mathbf{N}/|\mathbf{N}|$ gives $\mathbf{n}\,dS = \pm\mathbf{N}/(\mathbf{N}\cdot\mathbf{i})\,dy\,dz$, where the plus sign gives the normal with positive $\mathbf{i}$-component.
>
> *Flux.* On the half-sphere $x \ge 0$ the outward normal has positive $\mathbf{i}$-component, so $\mathbf{n}\,dS = \langle x, y, z\rangle/x\,dy\,dz$ and $\mathbf{F}\cdot\mathbf{n}\,dS = x\,dy\,dz$. On the sphere $x = \sqrt{9 - y^2 - z^2}$, and the shadow in the $yz$-plane is the disc $y^2 + z^2 \le 9$. In polar coordinates $(r, \theta)$ in that plane,
>
> $\int_0^{2\pi}\!\!\int_0^3\sqrt{9 - r^2}\,r\,dr\,d\theta = 2\pi\Big[-\tfrac13(9 - r^2)^{3/2}\Big]_0^3 = 2\pi\cdot 9 = 18\pi$.
>
> Check by the spherical-angle method with the axis along $x$: it is the same integral as Example 17.11 for $\langle 0, 0, z\rangle$ through the upper hemisphere of the same radius, with the roles of $x$ and $z$ exchanged, and that gave $18\pi$.

> **Solution 17.10**
>
> (a) $\mathbf{r}_u = \langle\cos v, \sin v, 1\rangle$, $\mathbf{r}_v = \langle -u\sin v, u\cos v, 0\rangle$.
>
> $\mathbf{r}_u\times\mathbf{r}_v = \langle \sin v\cdot 0 - 1\cdot u\cos v,\ -(\cos v\cdot 0 - 1\cdot(-u\sin v)),\ \cos v\cdot u\cos v - \sin v\cdot(-u\sin v)\rangle = \langle -u\cos v, -u\sin v, u\rangle$.
>
> Its $\mathbf{k}$-component $u$ is positive, so this is the required orientation. Its length is $u\sqrt2$, so $dS = \sqrt2\,u\,du\,dv$ (area check: $\int_0^{2\pi}\!\int_0^2\sqrt2\,u\,du\,dv = 4\sqrt2\pi$, as in Exercise 8(b)).
>
> (b) $\mathbf{k}\cdot(\mathbf{r}_u\times\mathbf{r}_v) = u$, so the flux is $\int_0^{2\pi}\!\int_0^2 u\,du\,dv = 2\pi\cdot 2 = 4\pi$. This is the area of the flat disc $r \le 2$ in the plane $z = 2$: all the vertical flow crossing the cone must also cross that lid.
>
> (c) On the cone $\langle x, y, z\rangle = \langle u\cos v, u\sin v, u\rangle$, so $\mathbf{F}\cdot(\mathbf{r}_u\times\mathbf{r}_v) = -u^2\cos^2 v - u^2\sin^2 v + u^2 = 0$. The flux is $0$ because the radial field is tangent to the cone: each point of a cone lies on a ray through the apex, and the field points along that ray.

> **Solution 17.11**
>
> $\mathbf{r}_u = \langle\cos v, \sin v, 2u\rangle$, $\mathbf{r}_v = \langle -u\sin v, u\cos v, 0\rangle$.
>
> $\mathbf{r}_u\times\mathbf{r}_v = \langle -2u^2\cos v,\ -2u^2\sin v,\ u\cos^2 v + u\sin^2 v\rangle = u\,\langle -2u\cos v, -2u\sin v, 1\rangle$.
>
> With $x = u\cos v$, $y = u\sin v$ and $z = u^2$ we have $z_x = 2x = 2u\cos v$ and $z_y = 2u\sin v$, so the bracket is exactly $\langle -z_x, -z_y, 1\rangle$. The extra factor $u$ is the polar-coordinate Jacobian: $dx\,dy = u\,du\,dv$. So $\mathbf{r}_u\times\mathbf{r}_v\,du\,dv = \langle -z_x, -z_y, 1\rangle\,u\,du\,dv = \langle -z_x, -z_y, 1\rangle\,dx\,dy$. The two formulas describe the same oriented area element in different variables.

> **Solution 17.12**
>
> $\mathbf{v}\cdot\mathbf{n} = 2\cdot 0 + 1\cdot 0.6 + 3\cdot 0.8 = 0.6 + 2.4 = 3.0$ m/s, the part of the wind perpendicular to the window. The window has area $1.5\cdot 2 = 3\ \text{m}^2$, so the volume rate is $3.0\cdot 3 = 9\ \text{m}^3/\text{s}$ and the mass rate is $1.2\cdot 9 = 10.8\ \text{kg/s}$. The wind has an $x$-component that does not matter: it moves parallel to the window.

> **Solution 17.13**
>
> (a) True. $\mathbf{F}\cdot\mathbf{n} = z = \cos\phi$ (outward normal $\langle x, y, z\rangle$ on the unit sphere), and $\int_0^{2\pi}\!\int_0^\pi\cos\phi\sin\phi\,d\phi\,d\theta = 2\pi\big[\tfrac12\sin^2\phi\big]_0^\pi = 0$. Physically, whatever enters through the southern half leaves through the northern half.
>
> (b) True. $\int_0^{2\pi}\!\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi\,d\theta = 2\pi\cdot\tfrac12 = \pi$. This is the area of the shadow disc, as for any constant vertical field.
>
> (c) True. The flux is the integral of a continuous, strictly positive function over a surface of positive area, which is positive.
>
> (d) False. Its length is $\sqrt{1 + f_x^2 + f_y^2}$, which is $1$ only where the surface is horizontal. The unit normal is that vector divided by its length, and the area element is $dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$.

> **Solution 17.14**
>
> $z_x = -2x$, $z_y = -2y$ and the upward $\mathbf{n}\,dS = \langle 2x, 2y, 1\rangle\,dx\,dy$. $\mathbf{F}\cdot\mathbf{n}\,dS = (-2xy + 2xy + z)\,dx\,dy = z\,dx\,dy = (1 - r^2)\,dx\,dy$. The shadow is $r \le 1$:
>
> $\int_0^{2\pi}\!\!\int_0^1(1 - r^2)\,r\,dr\,d\theta = 2\pi\Big[\tfrac{r^2}{2} - \tfrac{r^4}{4}\Big]_0^1 = 2\pi\cdot\tfrac14 = \frac{\pi}{2}.$
>
> The rotational part $\langle -y, x, 0\rangle$ contributed $-2xy + 2xy = 0$: that part of the field is tangent to the surface, so nothing crosses.

> **Solution 17.15**
>
> $\mathbf{N} = \langle 8x, 2y, 8z\rangle$ and $\mathbf{N}\cdot\mathbf{k} = 8z > 0$ in the open first octant, so $\mathbf{n}\,dS = \langle x/z,\ y/(4z),\ 1\rangle\,dx\,dy$ (upward). Then
>
> $\mathbf{F}\cdot\mathbf{n}\,dS = \Big(\frac{x^2}{z} + \frac{y^2}{4z} + z\Big)dx\,dy = \frac{x^2 + y^2/4 + z^2}{z}\,dx\,dy = \frac{1}{z}\,dx\,dy ,$
>
> because $4x^2 + y^2 + 4z^2 = 4$ gives $x^2 + y^2/4 + z^2 = 1$. On the surface $z = \sqrt{1 - x^2 - y^2/4}$. The shadow is the quarter of the ellipse $4x^2 + y^2 \le 4$ with $x, y \ge 0$. Substitute $u = y/2$ ($dy = 2\,du$): the region becomes the quarter disc $x^2 + u^2 \le 1$ in the $xu$-plane, and
>
> $\text{flux} = 2\iint_{\text{quarter disc}}\frac{dx\,du}{\sqrt{1 - x^2 - u^2}} = 2\int_0^{\pi/2}\!\!\int_0^1\frac{r\,dr}{\sqrt{1 - r^2}}\,d\theta = 2\cdot\frac{\pi}{2}\cdot 1 = \pi$.
>
> The inner integral is $\big[-\sqrt{1 - r^2}\big]_0^1 = 1$.

> **Solution 17.16**
>
> On the sphere $\rho = a$, so $\mathbf{F} = \langle x, y, z\rangle/a^p$ and with $\mathbf{n} = \langle x, y, z\rangle/a$,
>
> $\mathbf{F}\cdot\mathbf{n} = \frac{x^2 + y^2 + z^2}{a^{p+1}} = \frac{a^2}{a^{p+1}} = a^{1-p}$.
>
> This is constant, so the flux is $a^{1-p}\cdot 4\pi a^2 = 4\pi a^{3-p}$. It is independent of $a$ exactly when $p = 3$ (the inverse-square law, since $|\mathbf{F}| = \rho^{1-p}$ is $1/\rho^2$ for $p = 3$). For $p = 2$ and $a = 2$: $4\pi\cdot 2 = 8\pi$. For $p = 4$ and $a = 2$: $4\pi\cdot 2^{-1} = 2\pi$.

> **Solution 17.17**
>
> With $a = 2$, $z = 2\cos\phi$ and $dS = 4\sin\phi\,d\phi\,d\theta$, $0 \le \phi \le \pi/2$:
>
> Mass $= \iint z\,dS = \int_0^{2\pi}\!\int_0^{\pi/2}2\cos\phi\cdot 4\sin\phi\,d\phi\,d\theta = 8\cdot 2\pi\cdot\tfrac12 = 8\pi\approx 25.1$ grams.
>
> By symmetry the centre of mass lies on the $z$-axis. The moment is $\iint z\cdot\delta\,dS = \iint z^2\,dS = \int_0^{2\pi}\!\int_0^{\pi/2}4\cos^2\phi\cdot 4\sin\phi\,d\phi\,d\theta = 16\cdot 2\pi\cdot\tfrac13 = \tfrac{32\pi}{3}$. So $\bar z = \dfrac{32\pi/3}{8\pi} = \dfrac43\approx 1.33$ cm, which is $2a/3$ for $a = 2$. It is higher than the average height $a/2 = 1$ of the bare shell because the density $\delta = z$ puts more mass near the top.

## 17.11 Summary

A vector field in space is a vector $\langle M, N, P\rangle$ at every point, with the same two interpretations as in the plane: a force field, or the mass-flow field $\delta\mathbf{v}$ of a steady flow. Flux needs a *surface* and an *orientation*, a consistent choice of one of its two unit normals. The flux of $\mathbf{F}$ through an oriented surface $S$ is the double integral $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iint_S\mathbf{F}\cdot d\mathbf{S}$, the net rate of flow in the direction of $\mathbf{n}$. The whole difficulty is turning it into an ordinary double integral, which needs the oriented area element $d\mathbf{S} = \mathbf{n}\,dS$ in two variables, then elimination of the third variable with the equation of the surface.

- Horizontal plane: $\mathbf{n}\,dS = \pm\mathbf{k}\,dx\,dy$.
- Cylinder of radius $a$: $\mathbf{n} = \langle x, y, 0\rangle/a$, $dS = a\,d\theta\,dz$.
- Sphere of radius $a$: $\mathbf{n} = \langle x, y, z\rangle/a$, $dS = a^2\sin\phi\,d\phi\,d\theta$.
- Graph $z = f(x, y)$: $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$ (up), $dS = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$.
- Any normal $\mathbf{N}$: $\mathbf{n}\,dS = \pm\mathbf{N}/(\mathbf{N}\cdot\mathbf{k})\,dx\,dy$; for a parametrization, $\pm\mathbf{r}_u\times\mathbf{r}_v\,du\,dv$.
- Shortcuts: $\mathbf{F}$ tangent gives flux $0$; $\mathbf{F} = c\,\mathbf{n}$ with $c$ constant gives $c\times$ area; reversing $\mathbf{n}$ flips the sign.

The surface integral of a plain function $\iint_S f\,dS$ gives area, mass, charge, average value and centre of mass. Chapter 18 shows that for a closed surface the flux can be computed as a triple integral of the divergence.

## Sources

Official course page: [MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Mattuck is the author of the course notes; the lecture transcripts in the 18.02 Fall 2007 series are the lecturer's.

- 18.02 Fall 2007, Lecture 27 (vector fields in space, orientation, definition of flux, flux through spheres, planes, cylinders, graphs); Lecture 28 (derivation of $\mathbf{n}\,dS$ for a graph, parametrized surfaces, general normal vector, statement of the divergence theorem).
- 18.02SC Notes V8, Vector Fields in Space (Examples 1 to 3); V9.1 to V9.4, Surface Integrals (definition, flux, cylinder and sphere examples, general surfaces, area, mass, average value).
- 18.02SC Session pages 79 to 83: Vector Fields in Space; Flux Through a Surface; Calculating Flux and Finding ndS; ndS for a Surface z = f(x, y); Other Ways to Find ndS.
- 18.02SC Problems and Solutions: Calculating Flux; Flux Through Surfaces; Flux Through General Surfaces; Flux Through a Paraboloid; General Formula for ndS. Exercises 2 and 3 are adapted from "Flux Through Surfaces" and "Calculating Flux"; Example 17.10 and Exercise 6 are adapted from "Flux Through a Paraboloid"; Exercise 14 is adapted from "Flux Through General Surfaces"; Exercise 15 is adapted from Mattuck's Example 4, which only sets the integral up; Exercises 9 and 11 develop "General Formula for ndS" and Lecture 28's parametrization.
- Original material, with all numerical values changed from the sources: the examples and exercises not listed above, the window problem (Exercise 12) and Exercise 16. The remark on non-orientable surfaces and the interpretation of the window problem go beyond the course (author-created).
