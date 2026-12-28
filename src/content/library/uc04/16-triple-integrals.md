## 16.1 Adding up a quantity that fills a solid

A mining company wants the mass of an ore body whose density grows with depth. An engineer needs the energy stored by water pumped into a tank, with the water lifted by different heights at different levels. A physicist asks how hard a lump of planet pulls on a probe. In every case something is *spread through a solid*: mass per unit volume, or weight per unit height, or pull per unit mass. You cannot multiply one number by the volume, because the quantity changes from point to point. You have to cut the solid into small pieces, treat the quantity as constant on each piece, add, and let the pieces shrink.

That is exactly what Chapter 10 did for a flat region. Lecture 25 of 18.02 opens with the same remark: from here to the end of the course the material is "very similar stuff, but in space". If the double integral is solid in your mind, a triple integral is one more coordinate and a few new traps. If it is not, revisit Sections 10.3 to 10.6 first, and Section 11.9 for the 3 by 3 Jacobian, because this chapter leans on both.

The chapter has three jobs.

1. Define the triple integral and learn to turn a description of a solid into an iterated integral (Sections 16.2 and 16.3).
2. Introduce two coordinate systems that fit symmetric solids, cylindrical and spherical, and derive their volume elements (Sections 16.4 to 16.7).
3. Use these tools on the classical applications: mass, average value, centre of mass, moment of inertia, and gravitational attraction (Sections 16.8 and 16.9).

The skill that decides success is not integration. It is *setting the limits*. The functions you integrate are usually easy; the lecturer says as much, calling his integrands "kind of silly" because the new difficulty is describing the region. Most of the chapter is therefore about looking at a solid and writing down where each variable starts and stops.

## 16.2 The triple integral

### Definition

Let $D$ be a solid region in space (a bounded set with a reasonable boundary) and let $f(x, y, z)$ be a function defined on it. Cut $D$ into $n$ small pieces. Call the volume of piece $k$ $\Delta V_k$, and pick a point $(x_k, y_k, z_k)$ inside it. Form the sum

$$
\sum_{k=1}^{n} f(x_k, y_k, z_k)\,\Delta V_k .
$$

If this sum approaches a single number as every piece shrinks in *all* directions (the largest diameter of a piece tends to $0$; a thin slab can have tiny volume and still be wide), that number is the **triple integral** of $f$ over $D$:

$$
\iiint_D f\,dV = \lim_{\max \operatorname{diam}(k) \to 0}\ \sum_{k=1}^{n} f(x_k, y_k, z_k)\,\Delta V_k .
$$

Notation: $dV$ is the *volume element*, the symbol that stands for "a tiny piece of volume". Its concrete form depends on the coordinates: in rectangular coordinates $dV = dx\,dy\,dz$ (in any order). Three integral signs remind you that three variables are being integrated. As in Chapter 10, the limit exists for continuous $f$ on a region with a reasonable boundary, and we assume that throughout.

The meaning of $f$ decides what the integral measures.

| Choice of $f$ | What $\iiint_D f\,dV$ is |
|---|---|
| $f = 1$ | the volume of $D$ |
| $f = \delta$ (density, mass per unit volume) | the mass of $D$ |
| $f = $ any quantity per unit volume | the total of that quantity in $D$ |
| any $f$, then divide the integral by the volume of $D$ | the average value of $f$ on $D$ |

The analogy with the plane is: area $\to$ volume, $dA \to dV$. The analogy fails in one place worth stating now. In the plane the integral of $1$ gave an *area*, a quantity you can draw. In space the integral of $1$ gives a volume, and the region $D$ it is computed over is a solid you can only draw in perspective. That is why drawing a cross-section, not the whole solid, becomes the main technique below.

### Computing: iterated integrals

As for double integrals, you never evaluate the limit of sums. You reduce the triple integral to three single integrals, one inside the next (an *iterated integral*). Over a box $a \le x \le b$, $c \le y \le d$, $e \le z \le g$ the order does not matter, and the integrals can be done in any order (Fubini's theorem, in its three-variable form, which holds for continuous $f$). The same reduction to iterated integrals is valid for the curved solids below, provided the limits are read off correctly (inner limits are continuous functions of the outer variables); but then the *order is not free*, because the limits themselves depend on it.

> **Worked example 16.1: a box**
>
> Evaluate $\iiint_D (xy^2 + z)\,dV$ over the box $D$: $0 \le x \le 2$, $-1 \le y \le 1$, $0 \le z \le 3$.
>
> The integrand is a sum, so integrate each term over the whole box. For $xy^2$ the variables separate: $\int_0^2 x\,dx \cdot \int_{-1}^{1} y^2\,dy \cdot \int_0^3 dz = 2 \cdot \tfrac23 \cdot 3 = 4$. For $z$: $\int_0^2 dx \cdot \int_{-1}^{1} dy \cdot \int_0^3 z\,dz = 2 \cdot 2 \cdot \tfrac92 = 18$.
>
> The integral is $4 + 18 = 22$. Sanity check: the box has volume $2 \cdot 2 \cdot 3 = 12$, so the average value of $f$ is $22/12 \approx 1.83$. Over the box $z$ averages $1.5$ and $xy^2$ averages $1 \cdot \tfrac13 = \tfrac13$, and $1.5 + 0.33 \approx 1.83$. It agrees.

Boxes are the easy case. The real work starts when the region is curved.

## 16.3 Setting up limits in rectangular coordinates

### The procedure: a vertical line, then a shadow

For double integrals you fixed $x$ and asked how far $y$ runs. In three dimensions the procedure has the same shape, repeated. We describe the order $dz\,dy\,dx$; any other order works the same way with the letters renamed. Lecture 25 recommends starting with $z$ whenever you know the top and bottom of the solid, "because very often you'll know what the top and bottom of your solid look like".

1. **Inner integral, $z$.** Fix a point $(x, y)$ in the $xy$-plane and imagine the vertical line above it. Find the $z$-value where the line enters the solid (the bottom surface) and the $z$-value where it leaves (the top surface). These two expressions, usually functions of $x$ and $y$, are the limits of the inner integral.
2. **Shadow.** The pairs $(x, y)$ that have a line meeting the solid form the *shadow* (projection) of the solid on the $xy$-plane. Find it: usually the shadow is bounded by the curve where the bottom and top surfaces meet, i.e. where "bottom $\le$ top" turns into equality.
3. **Middle and outer integrals.** Setting up $\iint$ over the shadow is exactly the double-integral procedure of Section 10.4: fix $x$, find the range of $y$, then the range of $x$.

The inner limits may depend on both outer variables; the middle limits may depend on the outer variable only; the outer limits are constants. If you find a variable in a limit that has already been integrated away, the setup is wrong.

> **Key idea: limits in rectangular coordinates**
>
> $\displaystyle \iiint_D f\,dV = \iint_{\text{shadow}} \left( \int_{z_{\text{bottom}}(x,y)}^{z_{\text{top}}(x,y)} f\,dz \right) dA .$
>
> Inner limits: where the vertical line enters and leaves $D$. Shadow: where bottom meets top. Then do an ordinary double integral.

### Worked example: the region between two paraboloids

Lecture 25 sets up the volume of the region between $z = x^2 + y^2$ (an upward bowl) and $z = 4 - x^2 - y^2$ (a downward bowl). Here is the full set-up, then the evaluation.

> **Worked example 16.2: volume between two paraboloids**
>
> *Inner limits.* Above a point $(x, y)$ the vertical line enters through the upward bowl, $z = x^2 + y^2$, and leaves through the downward bowl, $z = 4 - x^2 - y^2$.
>
> *Shadow.* The solid exists only where bottom $\le$ top: $x^2 + y^2 \le 4 - x^2 - y^2$, that is $2x^2 + 2y^2 \le 4$, that is $x^2 + y^2 \le 2$. The shadow is a disc of radius $\sqrt2$. (Check: at $x^2+y^2 = 2$ both bowls have height $2$, so they meet there.)
>
> *Rectangular set-up.* For fixed $x$, $y$ runs from $-\sqrt{2 - x^2}$ to $\sqrt{2 - x^2}$, and $x$ from $-\sqrt2$ to $\sqrt2$:
>
> $\displaystyle V = \int_{-\sqrt2}^{\sqrt2}\int_{-\sqrt{2-x^2}}^{\sqrt{2-x^2}} \int_{x^2+y^2}^{4-x^2-y^2} dz\,dy\,dx .$
>
> *Inner integral.* $\int_{x^2+y^2}^{4-x^2-y^2} dz = 4 - 2x^2 - 2y^2$. The remaining double integral over the disc is awkward in $x$ and $y$ but easy in polar coordinates, because $x^2 + y^2 = r^2$ and $dA = r\,dr\,d\theta$ (Section 10.6):
>
> $\displaystyle V = \int_0^{2\pi}\int_0^{\sqrt2} (4 - 2r^2)\,r\,dr\,d\theta = 2\pi\Big[2r^2 - \tfrac12 r^4\Big]_0^{\sqrt2} = 2\pi(4 - 2) = 4\pi .$
>
> *Check.* The bowls are mirror images across the plane $z = 2$, and at the axis the solid is $4$ units tall, so the volume must be below (height $4$) $\times$ (shadow area $2\pi$) $= 8\pi$. The height $4 - 2r^2$ falls to zero at the rim; since the average of $r^2$ over the disc of radius $\sqrt2$ is $1$, the average height is $4 - 2 = 2$, and the volume is $2 \times 2\pi = 4\pi$.

The switch to polar coordinates in the last step is the idea of the next section. It is natural, because the solid is unchanged by rotating about the $z$-axis.

<!-- visual:f16-1 -->

The figure shows the two bowls, the circle where they meet, and the shadow disc on the $xy$-plane. Notice that the shadow is *not* where the bowls are drawn but where the solid's vertical lines land, and that its radius $\sqrt2$ comes from the intersection, not from either bowl's own equation.

### Choosing the order of integration

Any of the six orders $dx\,dy\,dz$, $dz\,dy\,dx$, and so on is legal, but they are not equally easy. The lecturer's reason for $z$ first in the example is the question to ask every time: *if I fix the other two variables, can I easily say where the line starts and stops?* For the paraboloid solid, fixing $x$ and $y$ gives a vertical line whose ends are simple formulas. Fixing $y$ and $z$ and asking for the ends in the $x$ direction means solving a quadratic for $x$ on both sides, which is possible but messier.

When the order seems forced to be unpleasant, there are two escapes: change the order, or change the coordinates. We take the first now, and the second in Section 16.4.

> **Worked example 16.3: three orders for one solid** (adapted from Problem Set 10)
>
> Let $G$ be the solid with $0 \le x \le 3$, $0 \le y \le 2x$, $0 \le z \le \sqrt{9 - x^2}$. Written in the given order,
>
> $\displaystyle \int_0^3\int_0^{2x}\int_0^{\sqrt{9-x^2}} dz\,dy\,dx = \int_0^3 2x\sqrt{9 - x^2}\,dx = \Big[-\tfrac23 (9 - x^2)^{3/2}\Big]_0^3 = 18 .$
>
> *What is the solid?* The inequality $z \le \sqrt{9 - x^2}$ with $z \ge 0$ says that $(x, z)$ lies in a quarter-disc of radius $3$; for each such $(x, z)$ the $y$-values run from $0$ to $2x$ (a wedge between the plane $y = 0$ and the plane $y = 2x$). So $G$ is a wedge standing on a quarter-cylinder.
>
> *Order $dy\,dx\,dz$.* Fix $z$ between $0$ and $3$. Then $x$ runs from $0$ to $\sqrt{9 - z^2}$ (the circle $x^2 + z^2 = 9$, solved for $x$), and for each $x$, $y$ runs from $0$ to $2x$:
>
> $\displaystyle \int_0^3\int_0^{\sqrt{9-z^2}}\int_0^{2x} dy\,dx\,dz = \int_0^3\int_0^{\sqrt{9-z^2}} 2x\,dx\,dz = \int_0^3 (9 - z^2)\,dz = 27 - 9 = 18 .$
>
> *Order $dx\,dz\,dy$.* Now $y$ is outermost, $0 \le y \le 6$ (the largest $y$ is $2x = 6$ at $x = 3$). Fix $y$ and $z$. The line parallel to the $x$-axis enters $G$ at the plane $y = 2x$, i.e. $x = y/2$, and leaves at the cylinder, $x = \sqrt{9 - z^2}$. This is a legitimate segment only if $y/2 \le \sqrt{9 - z^2}$, i.e. $z \le \sqrt{9 - y^2/4}$. So
>
> $\displaystyle \int_0^6\int_0^{\sqrt{9 - y^2/4}}\int_{y/2}^{\sqrt{9-z^2}} dx\,dz\,dy = 18 .$
>
> All three orders give $18$, which is the check. The third has square roots inside square roots and is not one you would choose, a point Problem Set 10 invites you to notice.

The lesson of this example is a procedure for changing order: *draw the solid, decide the new innermost variable, read its entry and exit surfaces, then project and repeat*. Section 10.5 applied the same recipe to a planar region.

### A region where rectangular coordinates are a bad fit

Lecture 25 ends with a solid that makes the point. Take the part of the unit ball $x^2 + y^2 + z^2 \le 1$ lying above the plane $z = 1 - y$. With $z$ innermost, a line enters at the plane, $z = 1 - y$, and leaves at the sphere, $z = \sqrt{1 - x^2 - y^2}$. The shadow requires $1 - y \le \sqrt{1 - x^2 - y^2}$. Squaring (legitimate when $1 - y \ge 0$, which holds because every point of the unit ball has $y \le 1$) gives $1 - 2y + y^2 \le 1 - x^2 - y^2$, i.e. $x^2 \le 2y - 2y^2$. So $0 \le y \le 1$ and $|x| \le \sqrt{2y - 2y^2}$: the shadow is an *ellipse*, and the integral is

$$
\int_0^1\int_{-\sqrt{2y-2y^2}}^{\sqrt{2y-2y^2}}\int_{1-y}^{\sqrt{1-x^2-y^2}} f\,dz\,dx\,dy .
$$

The ellipse comes from projecting a tilted circle (a plane always cuts a sphere in a circle). Nothing here is wrong, but nothing is pleasant either. If you are asked only for the volume you would rotate the ball so the plane becomes horizontal; Section 16.7 does exactly that and gets the volume $\tfrac{2\pi}{3} - \tfrac{5\pi}{6\sqrt2}$ in a few lines. Coordinates that match the symmetry are not a luxury.

## 16.4 Cylindrical coordinates

### The idea

The paraboloid solid was unchanged by rotating about the $z$-axis, so its shadow was a disc and the double integral over it wanted polar coordinates. Keep $z$ as it is and use polar coordinates for the rest. Lecture 25 puts it this way: you already knew about cylindrical coordinates without the name.

**Definition.** The cylindrical coordinates $(r, \theta, z)$ of a point $P$ are

- $r \ge 0$, the distance from $P$ to the $z$-axis;
- $\theta$, the angle from the positive $x$-axis to the projection of $P$ on the $xy$-plane, measured counterclockwise as seen from above;
- $z$, the height above the $xy$-plane (the same $z$ as before).

The conversion formulas are those of polar coordinates, with $z$ unchanged:

$$
x = r\cos\theta,\qquad y = r\sin\theta,\qquad z = z,\qquad\text{and}\qquad r^2 = x^2 + y^2,\quad \tan\theta = \frac{y}{x}.
$$

The reasoning behind $r \ge 0$: the lecturer stresses the convention. A point behind the $z$-axis is described by $\theta = \pi$ and positive $r$, not by $\theta = 0$ and negative $r$. "Sticking with this convention really will help you to set up the integrals properly."

Note that the picture of the $xy$-plane changes when it is drawn in space: the $x$-axis points toward the viewer, so $\theta = 0$ points to the front, not to the right.

### What the coordinate surfaces are

Each equation that fixes one coordinate describes a surface:

| Equation | Surface |
|---|---|
| $r = a$ | a cylinder of radius $a$ around the $z$-axis (the name of the system) |
| $\theta = \theta_0$ | a vertical half-plane leaving the $z$-axis |
| $z = z_0$ | a horizontal plane |
| $z = ar$ | a cone with tip at the origin, slope $a$ |
| $z = r^2$ | the paraboloid $z = x^2 + y^2$ |

Why a half-plane and not a plane for $\theta = \theta_0$? Because $r$ is never negative. A full vertical plane through the axis needs two values of $\theta$, differing by $\pi$. A vertical plane *not* through the axis has an equation in $r$ and $\theta$ alone, with no $z$, and takes the same form as a line not through the origin in polar coordinates, $r = a\sec(\theta - \theta_0)$.

### The volume element

A small piece of solid with base area $\Delta A$ and height $\Delta z$ has volume $\Delta V = \Delta A\,\Delta z$. In polar coordinates $\Delta A \approx r\,\Delta r\,\Delta\theta$ (Section 10.6). Hence

$$
dV = r\,dr\,d\theta\,dz .
$$

The factor $r$ is the same $r$ as in the plane; $z$ adds nothing new. A reader who has done Chapter 11 can confirm it with the Jacobian of $(r, \theta, z) \mapsto (x, y, z)$, a 3 by 3 determinant whose last row is $(0, 0, 1)$, so it equals the 2 by 2 polar determinant $r$.

### Worked example: a spinning cone

Lecture 25 asks how hard it is to spin a solid cone, which is a question about moment of inertia. The moment of inertia of a solid about an axis is the integral of $(\text{distance to the axis})^2 \times \text{density}\ dV$ (Chapter 10 did the planar case); it measures resistance to being spun. About the $z$-axis the distance is $r$, so $I_z = \iiint r^2\,\delta\,dV$.

> **Worked example 16.4: moment of inertia of a cone about its axis**
>
> The solid cone $D$ lies between the cone surface $z = ar$ and the flat top $z = b$ (with $a, b > 0$), and has constant density $\delta = 1$. The tip is at the origin.
>
> *Slice horizontally.* This time integrate $z$ last, so that the inner two integrals cover a horizontal slice. At height $z$ the cone surface $z = ar$ says $r = z/a$, so the slice is a disc of radius $z/a$. The heights present run from $0$ (the tip) to $b$. Therefore
>
> $\displaystyle I_z = \int_0^{b}\int_0^{2\pi}\int_0^{z/a} r^2\cdot r\,dr\,d\theta\,dz .$
>
> *Inner integral.* $\int_0^{z/a} r^3\,dr = \dfrac{z^4}{4a^4}$.
>
> *Middle.* $\int_0^{2\pi} d\theta$ gives a factor $2\pi$, leaving $\dfrac{\pi z^4}{2a^4}$.
>
> *Outer.* $\displaystyle\int_0^b \frac{\pi z^4}{2a^4}\,dz = \frac{\pi b^5}{10a^4}$.
>
> For $a = 1$ and $b = 2$ this is $\dfrac{32\pi}{10} = \dfrac{16\pi}{5} \approx 10.05$. Sanity check by the other order, $z$ first: for each $r$ between $0$ and $b/a$, $z$ runs from $ar$ up to $b$, giving $\int_0^{2\pi}\int_0^{b/a} r^3(b - ar)\,dr\,d\theta = 2\pi\big(\tfrac{b}{4}\tfrac{b^4}{a^4} - \tfrac{a}{5}\tfrac{b^5}{a^5}\big) = 2\pi\tfrac{b^5}{a^4}\tfrac{1}{20} = \dfrac{\pi b^5}{10a^4}$, the same.

Both orders gave the same result, which also illustrates the choice the lecturer compares to *disks versus shells* in single-variable calculus: integrating $z$ last slices the solid into discs; integrating $z$ first builds it from cylindrical shells.

### Worked example: a solid hemisphere

> **Worked example 16.5: centre of mass of a solid hemisphere**
>
> Take the solid hemisphere $x^2 + y^2 + z^2 \le R^2$, $z \ge 0$, with constant density $\delta = 1$. By symmetry $\bar x = \bar y = 0$, so only $\bar z$ is needed. The *centre of mass* is the average position weighted by mass, $\bar z = \dfrac{1}{M}\iiint z\,\delta\,dV$ (Section 16.8 gives the general statement).
>
> In cylindrical coordinates the hemisphere is bounded below by $z = 0$ and above by $z = \sqrt{R^2 - r^2}$. Its shadow is the disc $r \le R$.
>
> *Mass.* $M = \int_0^{2\pi}\int_0^R\int_0^{\sqrt{R^2-r^2}} r\,dz\,dr\,d\theta = 2\pi\int_0^R r\sqrt{R^2 - r^2}\,dr = 2\pi\cdot\tfrac13 R^3 = \tfrac{2\pi R^3}{3}$, half the volume of a ball, as it should be.
>
> *First moment.* $\iiint z\,dV = 2\pi\int_0^R r\cdot\tfrac12(R^2 - r^2)\,dr = \pi\Big[\tfrac{R^2r^2}{2} - \tfrac{r^4}{4}\Big]_0^R = \dfrac{\pi R^4}{4}$.
>
> *Result.* $\bar z = \dfrac{\pi R^4/4}{2\pi R^3/3} = \dfrac{3R}{8}$. For $R = 2$ (the radius used in the course's own solution to this problem) $\bar z = \tfrac34$, which lies between $0$ and $R$ as a centre of mass must, and below the middle $R/2$, as expected, since the hemisphere is wider at the bottom.

<!-- visual:f16-2 -->

The next section replaces cylinders by something better suited to balls.

## 16.5 Spherical coordinates

### The real problem

Cylindrical coordinates are perfect when a solid is symmetric about an axis *and* its boundary is described by distance from that axis. A ball is symmetric about every axis, but its equation $x^2 + y^2 + z^2 = a^2$ in cylindrical coordinates becomes $r^2 + z^2 = a^2$, which still mixes two variables. The natural variable for a ball is the distance from the centre. Lecture 26 builds the coordinate system whose first coordinate *is* that distance, and it is the one used for planets, for point sources, for anything where "distance from a point" matters.

### Definition and conversion

**Definition.** The spherical coordinates $(\rho, \phi, \theta)$ of a point $P$ in space are:

- $\rho \ge 0$ (Greek letter rho), the distance from $P$ to the origin;
- $\phi$ (phi), the angle between the positive $z$-axis and the segment $OP$, with $0 \le \phi \le \pi$;
- $\theta$ (theta), the same angle as in cylindrical coordinates: the angle from the positive $x$-axis to the projection of $P$ on the $xy$-plane, $0 \le \theta \le 2\pi$.

A geography picture helps: $\theta$ is longitude. The angle $\phi$ is *colatitude*: it is measured down from the North Pole ($\phi = 0$), not up from the equator ($\phi = \pi/2$). The analogy fails in one respect, which causes real trouble: textbooks in physics often swap the names of $\phi$ and $\theta$. This chapter follows the 18.02 convention above, in which $\phi$ is always the angle to the $z$-axis.

**Why the formulas look the way they do.** Drop a perpendicular from $P$ to the $z$-axis. In the right triangle formed by $O$, $P$ and the foot of the perpendicular, the hypotenuse is $\rho$ and the angle at $O$ is $\phi$. So the height is $z = \rho\cos\phi$ and the distance from the axis is $r = \rho\sin\phi$, where $r$ is the cylindrical coordinate. The cylindrical formulas then give $x = r\cos\theta$ and $y = r\sin\theta$:

$$
x = \rho\sin\phi\cos\theta,\qquad y = \rho\sin\phi\sin\theta,\qquad z = \rho\cos\phi .
$$

Going the other way,

$$
\rho = \sqrt{x^2 + y^2 + z^2},\qquad \phi = \cos^{-1}\frac{z}{\rho},\qquad \theta \text{ as in polar coordinates.}
$$

Because $0 \le \phi \le \pi$ and $\cos^{-1}$ returns exactly that range, $\phi$ is determined without ambiguity. As in polar coordinates, $\theta$ is undefined on the $z$-axis, and so is $\phi$ at the origin.

> **Worked example 16.6: converting points**
>
> *(a)* $(x, y, z) = (1, 1, \sqrt2)$. Then $\rho = \sqrt{1 + 1 + 2} = 2$, $\cos\phi = \sqrt2/2$ so $\phi = \pi/4$, and $\tan\theta = 1$ with $x, y > 0$ so $\theta = \pi/4$. Check: $x = 2\sin\frac\pi4\cos\frac\pi4 = 2\cdot\frac{\sqrt2}{2}\cdot\frac{\sqrt2}{2} = 1$. $y$ is the same, and $z = 2\cos\frac\pi4 = \sqrt2$.
>
> *(b)* $(-1, 0, -1)$. $\rho = \sqrt2$, $\cos\phi = -1/\sqrt2$ so $\phi = 3\pi/4$ (below the equator, as $z < 0$), and the projection $(-1, 0)$ lies along the negative $x$-axis, so $\theta = \pi$.
>
> *(c)* The reverse: $(\rho, \phi, \theta) = (4, 2\pi/3, \pi/6)$. $z = 4\cos\frac{2\pi}{3} = -2$; $r = 4\sin\frac{2\pi}{3} = 2\sqrt3$; $x = 2\sqrt3\cos\frac\pi6 = 3$ and $y = 2\sqrt3\sin\frac\pi6 = \sqrt3$. Check: $x^2 + y^2 + z^2 = 9 + 3 + 4 = 16 = \rho^2$.
>
> Three further points that the course notes use: $(1, 0, 0)$ has $(\rho, \phi, \theta) = (1, \pi/2, 0)$, $(0, 1, 0)$ has $(1, \pi/2, \pi/2)$, and $(0, 0, 1)$ has $\phi = 0$ with any $\theta$.

### What the coordinate surfaces are

| Equation | Surface |
|---|---|
| $\rho = a$ | the sphere of radius $a$ about the origin |
| $\phi = \alpha$ | a cone about the $z$-axis with half-angle $\alpha$ (a plane when $\alpha = \pi/2$; opening downward when $\alpha > \pi/2$) |
| $\theta = \theta_0$ | a vertical half-plane, as in cylindrical coordinates |
| $z = c$ | the plane $\rho\cos\phi = c$, i.e. $\rho = c\sec\phi$ |
| $r = a$ (cylinder) | $\rho\sin\phi = a$, i.e. $\rho = a\csc\phi$ |
| $x^2 + y^2 + z^2 = 2az$ | $\rho^2 = 2a\rho\cos\phi$, i.e. $\rho = 2a\cos\phi$: a sphere of radius $a$ through the origin and centred on $(0, 0, a)$ |
| $z^2 = x^2 + y^2$ | $\cos^2\phi = \sin^2\phi$: the two cones $\phi = \pi/4$ and $\phi = 3\pi/4$ |

The rows for $z = c$, for the cylinder and for the off-centre sphere hint at what happens in practice. A plane that is not through the origin, or a sphere that is not centred at it, has an *awkward* spherical equation. The lecturer compares this to polar coordinates in the plane, where a line not through the origin becomes $r = a\sec\theta$ and a circle through the origin becomes $r = 2a\cos\theta$. In spherical coordinates the roles are played by $\rho$ and $\phi$ in an $rz$ half-plane, which is just a plane drawn in polar coordinates. We use that analogy repeatedly.

The next figure shows spherical coordinates for the point of Example 16.6(a) together with the coordinate surfaces through it.

<!-- visual:f16-3 -->

## 16.6 The volume element $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$

### Why it is not just $d\rho\,d\phi\,d\theta$

If $\rho$, $\phi$ and $\theta$ were lengths, a small box would have volume $\Delta\rho\,\Delta\phi\,\Delta\theta$. But $\phi$ and $\theta$ are angles; an angle of $0.01$ radians covers a short arc near the origin and a long arc far away, and the arc for a given $\Delta\theta$ is long near the equator and shrinks to zero at the poles. The volume element must record how much *length* each small angle produces at each place. Lecture 26 computes it from a picture of a "curved box".

### Derivation from the geometry

Fix a point with coordinates $(\rho, \phi, \theta)$ and increase each coordinate a little: by $\Delta\rho$, $\Delta\phi$, $\Delta\theta$. The result is a small curved box with three kinds of edge. For a small increment it looks like an ordinary box, so we multiply its three edge lengths.

1. **The $\rho$ edge.** Moving outward along a ray from distance $\rho$ to $\rho + \Delta\rho$ covers a length $\Delta\rho$.
2. **The $\phi$ edge.** Increasing $\phi$ moves the point along a *meridian* (a great circle through the poles) of radius $\rho$. An arc of angle $\Delta\phi$ on a circle of radius $\rho$ has length $\rho\,\Delta\phi$.
3. **The $\theta$ edge.** Increasing $\theta$ moves the point along a *parallel* (a circle of latitude, around the $z$-axis). Its radius is the distance from the axis, $r = \rho\sin\phi$, so an arc of angle $\Delta\theta$ has length $\rho\sin\phi\,\Delta\theta$.

The three edges are perpendicular to each other (outward, southward, eastward), so

$$
\Delta V \approx \Delta\rho\cdot\rho\,\Delta\phi\cdot\rho\sin\phi\,\Delta\theta = \rho^2\sin\phi\,\Delta\rho\,\Delta\phi\,\Delta\theta .
$$

Letting the increments shrink,

$$
dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta .
$$

The lecture phrases it as "a formula that you should remember", and notes that the surface element on a sphere of radius $a$ is the part without $d\rho$: $dS = a^2\sin\phi\,d\phi\,d\theta$. Keep it in mind for later work with integrals over surfaces.

<!-- visual:i16-1 -->

The interactive lets you choose a curved box and compares its *exact* volume with the estimate $\rho^2\sin\phi\,\Delta\rho\,\Delta\phi\,\Delta\theta$. Look at two things. The ratio estimate/exact tends to $1$ as the increments shrink. And when the box sits near $\phi = 0$ the estimate shrinks with $\sin\phi$: the same $\Delta\theta$ sweeps almost no volume near the pole.

### Derivation from the Jacobian

Chapter 11 gives a second, purely algebraic derivation. The volume factor of a change of variables is the absolute value of the Jacobian determinant. Differentiate $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$ with respect to $(\rho, \phi, \theta)$ (columns), and place the three components in rows:

$$
\frac{\partial(x, y, z)}{\partial(\rho, \phi, \theta)} =
\begin{vmatrix}
\sin\phi\cos\theta & \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta\\
\sin\phi\sin\theta & \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta\\
\cos\phi & -\rho\sin\phi & 0
\end{vmatrix}.
$$

Expand along the bottom row. The entry $\cos\phi$ is in position $(3, 1)$, which has sign $+$; the entry $-\rho\sin\phi$ is in position $(3, 2)$, which has sign $-$, so it contributes $+\rho\sin\phi$ times its minor:

$$
\begin{aligned}
&= \cos\phi\begin{vmatrix}\rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta\\ \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta\end{vmatrix}
+ \rho\sin\phi\begin{vmatrix}\sin\phi\cos\theta & -\rho\sin\phi\sin\theta\\ \sin\phi\sin\theta & \rho\sin\phi\cos\theta\end{vmatrix}\\[2mm]
&= \cos\phi\cdot\rho^2\sin\phi\cos\phi\,(\cos^2\theta + \sin^2\theta) + \rho\sin\phi\cdot\rho\sin^2\phi\,(\cos^2\theta + \sin^2\theta)\\[2mm]
&= \rho^2\sin\phi\,(\cos^2\phi + \sin^2\phi) = \rho^2\sin\phi .
\end{aligned}
$$

For $0 \le \phi \le \pi$ we have $\sin\phi \ge 0$, so the determinant is already positive and its absolute value is itself. The two derivations agree. A numerical spot check at $(\rho, \phi, \theta) = (2, \pi/2, 0)$: the columns of the matrix are $(1, 0, 0)$, $(0, 0, -2)$ and $(0, 2, 0)$, so the matrix has rows $(1, 0, 0)$, $(0, 0, 2)$, $(0, -2, 0)$ and determinant $1\cdot(0\cdot 0 - 2\cdot(-2)) = 4$, and $\rho^2\sin\phi = 4$.

### A first use: the volume of a ball, and of an ice-cream cone

A ball of radius $a$ is $\rho$ from $0$ to $a$, $\phi$ from $0$ to $\pi$ and $\theta$ from $0$ to $2\pi$:

$$
V = \int_0^{2\pi}\int_0^{\pi}\int_0^{a}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta
= 2\pi\cdot\Big[-\cos\phi\Big]_0^{\pi}\cdot\frac{a^3}{3} = 2\pi\cdot 2\cdot\frac{a^3}{3} = \frac{4}{3}\pi a^3 .
$$

The formula the course already knew comes out, which is the sanity check. Restricting $\phi$ to $0 \le \phi \le \alpha$ gives the solid cut from the ball by a cone (an *ice-cream cone*, with the cone as the cone and the sphere as the scoop):

$$
V = 2\pi\,(1 - \cos\alpha)\,\frac{a^3}{3} .
$$

For $\alpha = \pi$ this is $\frac43\pi a^3$ again; for $\alpha = \pi/2$ it is the half ball $\frac23\pi a^3$. For $a = 2$ and $\alpha = \pi/3$ it is $2\pi\cdot\frac12\cdot\frac83 = \frac{8\pi}{3}$.

## 16.7 Setting limits in spherical coordinates

### The ray-and-fan procedure

The order $d\rho\,d\phi\,d\theta$ is the usual one, and Lecture 26 and the course notes give the procedure for the limits, which is the vertical-line-then-shadow procedure of Section 16.3 in new clothes.

1. **Inner limits, $\rho$.** Fix $\phi$ and $\theta$: this fixes a direction. Shoot a ray from the origin in that direction and increase $\rho$. Find the value of $\rho$ where the ray *enters* the solid and where it *leaves*. These may depend on $\phi$ and $\theta$.
2. **Middle limits, $\phi$.** Fix $\theta$ and let $\phi$ vary. This sweeps a *fan* of rays in a half-plane. Include exactly those $\phi$ for which the ray meets the solid.
3. **Outer limits, $\theta$.** Include all the fans (half-planes) that meet the solid.

**Practical advice.** Draw the cross-section in the half-plane $\theta = \theta_0$ (a constant), with the $z$-axis vertical and the distance $r$ from the axis horizontal. Use it to read the angles. To get the equation of a surface in $\rho$ and $\phi$ substitute $x^2 + y^2 = \rho^2\sin^2\phi$ and $z = \rho\cos\phi$ into the rectangular equation and solve for $\rho$. And be suspicious of limits for $\phi$ outside $[0, \pi]$ or for negative $\rho$.

> **Worked example 16.7: four easy solids** (Problems: Limits in Spherical Coordinates)
>
> *The ball of radius $a$.* Rays from the origin leave at $\rho = a$ in every direction: $\rho$ from $0$ to $a$; every angle from the north pole to the south pole is used: $\phi$ from $0$ to $\pi$; $\theta$ from $0$ to $2\pi$.
>
> *The ice-cream cone, between the cone $\phi = \alpha$ and the sphere $\rho = a$.* $0 \le \rho \le a$, $0 \le \phi \le \alpha$, $0 \le \theta \le 2\pi$.
>
> *A cone with a flat top.* For the solid inside the cone $\phi = \pi/4$ below the plane $z = 3$: the plane is $\rho = 3\sec\phi$, so $0 \le \rho \le 3\sec\phi$, $0 \le \phi \le \pi/4$, $0 \le \theta \le 2\pi$. Its volume is $2\pi\int_0^{\pi/4}\tfrac{27\sec^3\phi}{3}\sin\phi\,d\phi = 18\pi\big[\tfrac{1}{2\cos^2\phi}\big]_0^{\pi/4} = 18\pi\big(1 - \tfrac12\big) = 9\pi$, matching $\frac13\pi r^2h = \frac13\pi\cdot 9\cdot 3 = 9\pi$.
>
> *The first octant of a rotated circle (the solid inside the surface).* A circle of radius $1$ in the $yz$-plane centred at $y = 1$ passes through the origin. Rotate it about the $z$-axis to a surface. Let $A = (0, 2, 0)$ be the point of the circle opposite the origin, so $OA$ is a diameter of length $2$ along the $y$-axis. For a point $P$ on the circle, the angle at $P$ in triangle $OPA$ is a right angle (an angle inscribed in a semicircle), and the angle at $A$ equals $\phi$ because the angles $\phi = \angle(z\text{-axis}, OP)$ and $\angle AOP$ are complementary. So $\rho = OP = OA\sin\phi = 2\sin\phi$. Rotating about the $z$-axis does not change $\rho$ or $\phi$, so the whole surface is $\rho = 2\sin\phi$. For the part in the first octant, a ray enters at the origin and leaves on the surface: $0 \le \rho \le 2\sin\phi$, $0 \le \phi \le \pi/2$, $0 \le \theta \le \pi/2$ (the notes' own example). Its volume is
>
> $\displaystyle \int_0^{\pi/2}\int_0^{\pi/2}\int_0^{2\sin\phi}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \frac{\pi}{2}\cdot\frac83\int_0^{\pi/2}\sin^4\phi\,d\phi = \frac{\pi}{2}\cdot\frac83\cdot\frac{3\pi}{16} = \frac{\pi^2}{4}.$

### The spherical cap, in full

Lecture 26 returns to the cap of Section 16.3 and evaluates it with the plane made horizontal. Take the part of the unit ball above the plane $z = 1/\sqrt2$.

> **Worked example 16.8: the cap above $z = 1/\sqrt2$**
>
> *$\rho$.* Fix a direction $(\phi, \theta)$. The ray enters the solid when it crosses the plane. On the plane, $z = \rho\cos\phi = 1/\sqrt2$, so $\rho = \dfrac{1}{\sqrt2\cos\phi}$. It leaves on the sphere $\rho = 1$. The inner limits are $\dfrac{1}{\sqrt2\cos\phi} \le \rho \le 1$.
>
> *$\phi$.* The rays reach the solid from the north pole, $\phi = 0$, to the rim where the plane meets the sphere. At the rim $\rho = 1$ and $\rho\cos\phi = 1/\sqrt2$, so $\cos\phi = 1/\sqrt2$ and $\phi = \pi/4$. (Equivalently, in the $rz$ cross-section the rim is the point $(r, z) = (1/\sqrt2, 1/\sqrt2)$, at $45°$.)
>
> *$\theta$.* All the way round: $0 \le \theta \le 2\pi$.
>
> *Integral.* Using $\int\rho^2\,d\rho = \rho^3/3$:
>
> $\displaystyle V = \int_0^{2\pi}\int_0^{\pi/4}\int_{1/(\sqrt2\cos\phi)}^{1}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \frac{2\pi}{3}\int_0^{\pi/4}\Big(\sin\phi - \frac{1}{2\sqrt2}\,\frac{\sin\phi}{\cos^3\phi}\Big)d\phi .$
>
> Here $\int_0^{\pi/4}\sin\phi\,d\phi = 1 - \frac{\sqrt2}{2}$ and $\int_0^{\pi/4}\frac{\sin\phi}{\cos^3\phi}\,d\phi = \Big[\frac{1}{2\cos^2\phi}\Big]_0^{\pi/4} = 1 - \frac12 = \frac12$. So
>
> $\displaystyle V = \frac{2\pi}{3}\Big(1 - \frac{\sqrt2}{2} - \frac{1}{4\sqrt2}\Big) = \frac{2\pi}{3}\Big(1 - \frac{5\sqrt2}{8}\Big) = \frac{2\pi}{3} - \frac{5\pi}{6\sqrt2}\approx 0.2432 .$
>
> The lecturer quotes this value. *Independent check:* the volume of a spherical cap of height $h$ on a ball of radius $1$ is $\frac{\pi h^2(3 - h)}{3}$ (a formula from single-variable calculus), and here $h = 1 - \frac{1}{\sqrt2}\approx 0.2929$, giving $\frac{\pi(0.08579)(2.7071)}{3}\approx 0.2432$. Both agree to the digits shown.

<!-- visual:i16-2 -->

In the interactive, slide the plane up and down and the ray direction left and right. Notice that the entry point moves along $\rho = c\sec\phi$ while the exit point stays at $\rho = 1$, and that the range of $\phi$ shrinks to zero as the plane reaches the top of the ball.

### A sphere that is not centred at the origin

Recitation 54 asks for the limits of the part $D$ of the solid ball of radius $1$ centred at $(0, 0, 1)$ that lies above the plane $z = 1$, and then for the average distance from the origin to a point of $D$. Here the sphere is not centred at the origin, so we must convert its equation.

> **Worked example 16.9: a sphere centred above the origin**
>
> *The sphere.* $x^2 + y^2 + (z - 1)^2 = 1$ expands to $x^2 + y^2 + z^2 = 2z$, i.e. $\rho^2 = 2\rho\cos\phi$, i.e. $\rho = 2\cos\phi$ (dividing by $\rho > 0$).
>
> *The plane.* $z = 1$ becomes $\rho = \sec\phi$.
>
> *Limits.* A ray in direction $(\phi, \theta)$ enters $D$ at the plane and leaves at the sphere: $\sec\phi \le \rho \le 2\cos\phi$. The rim, where plane and sphere meet, has $\sec\phi = 2\cos\phi$, i.e. $\cos^2\phi = \tfrac12$, i.e. $\phi = \pi/4$. So $0 \le \phi \le \pi/4$, and $0 \le \theta \le 2\pi$.
>
> *Volume.* $D$ is half of a unit ball, so $V = \frac23\pi$. Check by integration: $2\pi\int_0^{\pi/4}\frac{(2\cos\phi)^3 - \sec^3\phi}{3}\sin\phi\,d\phi = \frac{2\pi}{3}\Big[-2\cos^4\phi\Big|_0^{\pi/4} - \frac{1}{2\cos^2\phi}\Big|_0^{\pi/4}\Big] = \frac{2\pi}{3}\Big[2\big(1 - \tfrac14\big) - \big(1 - \tfrac12\big)\Big] = \frac{2\pi}{3}$.
>
> *Average distance from the origin.* The distance is $\rho$ itself, which is why spherical coordinates are natural. The average is $\dfrac{1}{V}\iiint_D\rho\,dV$ with $\rho\cdot\rho^2\sin\phi = \rho^3\sin\phi$:
>
> $\displaystyle \bar\rho = \frac{3}{2\pi}\int_0^{2\pi}\int_0^{\pi/4}\int_{\sec\phi}^{2\cos\phi}\rho^3\sin\phi\,d\rho\,d\phi\,d\theta .$
>
> The inner integral is $\frac14\big(16\cos^4\phi - \sec^4\phi\big)\sin\phi$. Then $\int_0^{\pi/4}16\cos^4\phi\sin\phi\,d\phi = \frac{16}{5}\big(1 - \frac{\sqrt2}{8}\big)$ and $\int_0^{\pi/4}\sec^4\phi\sin\phi\,d\phi = \frac{2\sqrt2 - 1}{3}$, so the triple integral is
>
> $\displaystyle 2\pi\cdot\frac14\Big[\frac{16}{5} - \frac{2\sqrt2}{5} - \frac{2\sqrt2 - 1}{3}\Big] = \frac{\pi\,(53 - 16\sqrt2)}{30},\qquad \bar\rho = \frac{53 - 16\sqrt2}{20}\approx 1.519 .$
>
> Sanity check: every point of $D$ is between distance $1$ (the centre of the flat face is at $\rho = 1$) and $2$ (the top of the ball), so an average of $1.52$ is plausible.

The recitation only asks you to *set up* the integral; completing it, as above, is a good test of the algebra. The remark in the recitation is worth keeping: $\rho = 2\cos\phi$ is the spherical analogue of the planar circle $r = 2\cos\theta$ that does not pass through the centre of the coordinate system.

<!-- visual:f16-4 -->

## 16.8 Mass, average value, centre of mass and moment of inertia

### The formulas

All the applications of Chapter 10 carry over by adding a $z$. Let $D$ be a solid with density $\delta(x, y, z)$ (mass per unit volume), so that a small piece of volume $dV$ has mass $dm = \delta\,dV$.

$$
\begin{aligned}
\text{volume} &= \iiint_D dV, \qquad \text{mass } M = \iiint_D \delta\,dV,\\
\text{average of } f &= \bar f = \frac{1}{V}\iiint_D f\,dV \quad\text{(or, weighted by density, } \frac{1}{M}\iiint_D f\,\delta\,dV\text{)},\\
\text{centre of mass } (\bar x, \bar y, \bar z):\quad & \bar x = \frac1M\iiint_D x\,\delta\,dV,\ \ \bar y = \frac1M\iiint_D y\,\delta\,dV,\ \ \bar z = \frac1M\iiint_D z\,\delta\,dV .
\end{aligned}
$$

The centre of mass is the point where a single point mass $M$ would respond to a *uniform* push or uniform gravity the same way as the whole solid (as far as translation goes, not rotation). For a force that varies from place to place, such as the pull of a nearby attractor in Section 16.9, the replacement fails. When $\delta$ is constant it is called the *centroid*. It is the average position of the points of the solid.

The **moment of inertia** about an axis measures resistance to rotation about it: it is the integral of $(\text{distance to the axis})^2\,\delta\,dV$. Lecture 25 remarks that this is in a way easier than in two dimensions, because the three flavours fit together:

$$
I_z = \iiint (x^2 + y^2)\,\delta\,dV,\qquad
I_x = \iiint (y^2 + z^2)\,\delta\,dV,\qquad
I_y = \iiint (x^2 + z^2)\,\delta\,dV .
$$

The old planar moment of inertia about the origin was secretly $I_z$ for a flat plate in the $xy$-plane, because the distance to the $z$-axis is the distance to the origin when $z = 0$.

**Symmetry shortcut.** If the solid *and its density* are unchanged by a reflection, the centre of mass lies on the mirror plane. A solid of revolution with a density depending on $r$ and $z$ only has $\bar x = \bar y = 0$. The lecturer adds the warning that this works only when the density is symmetric too: a body heavier at the front than the back has $\bar x \ne 0$.

### In each coordinate system

| Quantity | Rectangular | Cylindrical | Spherical |
|---|---|---|---|
| $dV$ | $dx\,dy\,dz$ | $r\,dr\,d\theta\,dz$ | $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ |
| distance$^2$ to $z$-axis | $x^2 + y^2$ | $r^2$ | $\rho^2\sin^2\phi$ |
| distance to origin | $\sqrt{x^2 + y^2 + z^2}$ | $\sqrt{r^2 + z^2}$ | $\rho$ |
| height $z$ | $z$ | $z$ | $\rho\cos\phi$ |
| $x$ | $x$ | $r\cos\theta$ | $\rho\sin\phi\cos\theta$ |

This table drives the choice of coordinates. Use **cylindrical** when the solid has an axis of symmetry and is described by $r$ and $z$ (cones, paraboloids, cylinders, ball-and-cylinder intersections). Use **spherical** when the boundary involves a sphere or a cone about the $z$-axis and the integrand involves the distance from the origin. Moments about the $z$-axis are pleasant in either system; the lecturer advises against $I_x$ and $I_y$ in spherical coordinates because they pull in "that awful $\rho\sin\phi\sin\theta$". Use **rectangular** coordinates for boxes, wedges and anything bounded by planes.

### Worked examples

> **Worked example 16.10: mass with a density that falls off with distance**
>
> A ball of radius $2$ has density $\delta = 5 - \rho$ (heavier near the centre). Since $\delta$ depends only on $\rho$ and the ball is bounded by $\rho = 2$, use spherical coordinates:
>
> $\displaystyle M = \int_0^{2\pi}\int_0^{\pi}\int_0^{2}(5 - \rho)\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\cdot 2\cdot\Big[\tfrac{5\rho^3}{3} - \tfrac{\rho^4}{4}\Big]_0^2 = 4\pi\Big(\tfrac{40}{3} - 4\Big) = \frac{112\pi}{3}.$
>
> The ball has volume $\frac{32\pi}{3}$, so the average density is $\frac{112\pi/3}{32\pi/3} = 3.5$, which lies between the smallest density $3$ (at the surface) and the largest $5$ (at the centre), and nearer the surface because most of the volume is near the surface. Good.

> **Worked example 16.11: moment of inertia of a uniform ball**
>
> For a ball of radius $a$ and constant density $\delta$, rotate about the $z$-axis (any diameter by symmetry). The squared distance is $\rho^2\sin^2\phi$:
>
> $\displaystyle I_z = \delta\int_0^{2\pi}\int_0^{\pi}\int_0^{a}\rho^2\sin^2\phi\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \delta\cdot 2\pi\cdot\frac{a^5}{5}\int_0^{\pi}\sin^3\phi\,d\phi .$
>
> With $\int_0^\pi\sin^3\phi\,d\phi = \int_0^\pi (1 - \cos^2\phi)\sin\phi\,d\phi = \big[-\cos\phi + \tfrac13\cos^3\phi\big]_0^\pi = \tfrac43$, we get $I_z = \dfrac{8\pi\delta a^5}{15}$. The mass is $M = \frac43\pi a^3\delta$, so
>
> $\displaystyle I_z = \frac25 M a^2 .$
>
> This is a famous result for a solid sphere. It is smaller than $Ma^2$, the value for all the mass at the rim distance $a$ from the axis, and larger than zero. A sphere is easier to spin than a hoop of the same mass and radius, since much of its mass sits close to the axis.

> **Worked example 16.12: centroid of an ice-cream cone**
>
> Take the solid inside the sphere $\rho = a$ and above the cone $\phi = \alpha$ (so $0 \le \alpha \le \pi$), with density $1$. By symmetry $\bar x = \bar y = 0$. The volume is $V = \frac{2\pi a^3}{3}(1 - \cos\alpha)$ from Section 16.6. The first moment, using $z = \rho\cos\phi$:
>
> $\displaystyle \iiint z\,dV = \int_0^{2\pi}\int_0^{\alpha}\int_0^{a}\rho\cos\phi\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\cdot\frac{a^4}{4}\cdot\frac{\sin^2\alpha}{2} = \frac{\pi a^4\sin^2\alpha}{4}.$
>
> Hence, using $\sin^2\alpha = (1 - \cos\alpha)(1 + \cos\alpha)$,
>
> $\displaystyle \bar z = \frac{\pi a^4\sin^2\alpha/4}{2\pi a^3(1 - \cos\alpha)/3} = \frac{3a}{8}\,(1 + \cos\alpha).$
>
> Checks: for $\alpha = \pi/2$ it gives $\frac{3a}{8}$, the hemisphere's centroid of Example 16.5. For $\alpha = \pi$ (the whole ball) it gives $0$, the centre. For $\alpha \to 0$ (a thin needle along the axis from $0$ to $a$) it tends to $\frac{3a}{4}$, which is $\frac34$ of the way along, exactly the centroid of a thin cone with tip at the origin (volume $\propto z^2$ grows like a square, which pushes the centroid toward the base).

### Average distance in a solid sphere

How far, on average, is a random point of a solid ball of radius $a$ from the centre? From a fixed diameter? From a fixed plane through the centre? Problems: Applications of Spherical Coordinates asks all three. The average is $\frac{1}{V}\iiint(\text{distance})\,dV$ with $V = \frac43\pi a^3$.

> **Worked example 16.13: average distance in a solid ball**
>
> *From the centre.* The distance is $\rho$, so
>
> $\displaystyle \bar d = \frac{3}{4\pi a^3}\int_0^{2\pi}\int_0^{\pi}\int_0^{a}\rho^3\sin\phi\,d\rho\,d\phi\,d\theta = \frac{3}{4\pi a^3}\cdot\frac{a^4}{4}\cdot 2\cdot 2\pi = \frac{3a}{4}.$
>
> *From the $z$-axis (a diameter).* The distance is $r = \rho\sin\phi$:
>
> $\displaystyle \bar d = \frac{3}{4\pi a^3}\cdot\frac{a^4}{4}\cdot 2\pi\int_0^\pi\sin^2\phi\,d\phi = \frac{3a}{16\pi}\cdot 2\pi\cdot\frac\pi2 = \frac{3\pi a}{16}\approx 0.589a .$
>
> *From the plane $z = 0$.* The distance is $|z| = \rho|\cos\phi|$. By symmetry use the upper half ($V = \frac23\pi a^3$): $\bar d = \frac{3}{2\pi a^3}\cdot\frac{a^4}{4}\cdot 2\pi\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi = \frac{3a}{4}\cdot\frac12 = \frac{3a}{8}$.
>
> The ordering is what you would expect: a typical point is $0.75a$ from the centre, but closer to a line through the centre ($0.59a$) and closer still to a plane ($0.375a$). The reason is that each distance is one part of the distance to the centre: $r = \rho\sin\phi$ and $|z| = \rho|\cos\phi|$ are each at most $\rho$, and a plane through the centre has the whole equatorial disc of points on it, at distance zero.

## 16.9 Gravitational attraction of a solid

### The problem

Newton's law says that two *point* masses $M$ and $m$ a distance $\rho$ apart attract with a force of magnitude $GMm/\rho^2$ ($G$ is the gravitational constant) directed along the line joining them. A planet, a mountain or a lens-shaped lump of rock is not a point. The only honest way to find its pull is to treat every small piece as a point mass and add. That is an integral, and Lecture 26 and Mattuck's notes show that spherical coordinates make it unexpectedly easy.

### The set-up

Put the test mass $m$ at the origin and let the solid $D$ be wherever it is. A piece of volume $dV$ at the point $(x, y, z)$ has mass $dM = \delta\,dV$. It lies at distance $\rho = \sqrt{x^2 + y^2 + z^2}$ from the origin, in the direction of the unit vector $(x, y, z)/\rho$. Its force on $m$ has magnitude $G\,dM\,m/\rho^2$ in that direction, i.e.

$$
d\mathbf F = \frac{G\,m\,\delta\,dV}{\rho^2}\cdot\frac{(x, y, z)}{\rho} = G\,m\,\delta\,\frac{(x, y, z)}{\rho^3}\,dV .
$$

Add all the pieces, component by component:

$$
\mathbf F = G\,m\iiint_D \delta\,\frac{(x, y, z)}{\rho^3}\,dV .
$$

A *vector-valued integral* is just three ordinary integrals, one per component. In rectangular coordinates the factor $\rho^3 = (x^2 + y^2 + z^2)^{3/2}$ makes each of them painful.

### Why spherical coordinates, and symmetry

Place the solid so that the $z$-axis is its axis of symmetry (with symmetric density). For every piece at angle $\theta$ there is a matching piece at $\theta + \pi$, and the horizontal parts of their pulls cancel. So the force points along $z$, and one component remains:

$$
F_z = G\,m\iiint_D \frac{z}{\rho^3}\,\delta\,dV .
$$

Now substitute $z = \rho\cos\phi$ and $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$. The powers of $\rho$ are $\rho^1\cdot\rho^2/\rho^3 = \rho^0$: they cancel completely.

$$
F_z = G\,m\iiint_D \delta\,\cos\phi\,\sin\phi\;d\rho\,d\phi\,d\theta .
$$

(With $m = 1$ this is equation (4) in Mattuck's notes.) The symbol $F_z$ is the $z$-component of the force; it is not a partial derivative. The $d\rho\,d\phi\,d\theta$ is not itself a volume element, because most of $dV$ cancelled against the integrand. The cancellation reflects physics: moving a piece twice as far away divides its pull by $4$, but the shell of pieces at that distance has four times the volume.

Two warnings. The method needs an axis of symmetry through the test mass; for a pyramid, the lecturer says, you must go back to rectangular coordinates. And the test mass must be outside the solid, or at least on its boundary as in the first two examples; the integrand $\delta\cos\phi\sin\phi$ is bounded, so the integral exists, but the picture of "a piece of mass pulling" fails if the piece sits exactly on top of the point.

### Worked examples

> **Worked example 16.14: a half ball with density equal to the distance from the axis**
>
> The solid is the upper half of the ball $\rho \le a$ ($z \ge 0$), with density $\delta = \sqrt{x^2 + y^2} = r = \rho\sin\phi$. The test mass is a unit mass at the centre (the origin). Here $0 \le \rho \le a$, $0 \le \phi \le \pi/2$, $0 \le \theta \le 2\pi$:
>
> $\displaystyle F_z = G\int_0^{2\pi}\int_0^{\pi/2}\int_0^{a}\rho\sin\phi\cdot\cos\phi\sin\phi\,d\rho\,d\phi\,d\theta = G\cdot 2\pi\cdot\frac{a^2}{2}\cdot\int_0^{\pi/2}\sin^2\phi\cos\phi\,d\phi = G\cdot 2\pi\cdot\frac{a^2}{2}\cdot\frac13 = \frac{\pi G a^2}{3}.$
>
> The sign: positive means the pull is toward $+z$, toward the solid, as it should be.

> **Worked example 16.15: a spherical cap**
>
> Slice a ball of radius $a\sqrt2$ by the plane $z = a$ and keep the cap above it (density $1$). Find the pull on a unit mass at the centre of the ball. The ray in direction $(\phi, \theta)$ enters at the plane, $\rho\cos\phi = a$, i.e. $\rho = a/\cos\phi$, and leaves at the sphere, $\rho = a\sqrt2$. The rim has $a\sqrt2\cos\phi = a$, so $\phi = \pi/4$ (the same geometry as Section 16.7 scaled by $a\sqrt2$). Then
>
> $\displaystyle F_z = G\int_0^{2\pi}\int_0^{\pi/4}\int_{a/\cos\phi}^{a\sqrt2}\cos\phi\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi G\int_0^{\pi/4}\Big(a\sqrt2\cos\phi\sin\phi - a\sin\phi\Big)d\phi .$
>
> The two pieces integrate to $a\sqrt2\cdot\frac14$ and $a\big(1 - \frac{\sqrt2}{2}\big)$, so
>
> $\displaystyle F_z = 2\pi G a\Big(\frac{\sqrt2}{4} - 1 + \frac{\sqrt2}{2}\Big) = 2\pi G a\Big(\frac{3\sqrt2}{4} - 1\Big)\approx 0.0607\cdot 2\pi G a .$
>
> Since $\frac{3\sqrt2}{4}\approx 1.0607$, the result is positive and small, as expected for a thin cap whose pieces are far from the origin and mostly off-axis.

### Newton's theorem for a ball touching the origin

Newton proved that a ball of uniform density attracts an external point as if all its mass sat at its centre. Lecture 26 states it and says the case that is easy to do is a test mass *on the surface* of the ball. Take a ball of radius $a$ and constant density $\delta$, tangent to the $xy$-plane at the origin, so its centre is at $(0, 0, a)$. As in Worked example 16.9, the sphere is $\rho = 2a\cos\phi$, and a ray from the origin travels from $\rho = 0$ to that value for $0 \le \phi \le \pi/2$:

$$
F_z = G\delta\int_0^{2\pi}\int_0^{\pi/2}\int_0^{2a\cos\phi}\cos\phi\sin\phi\,d\rho\,d\phi\,d\theta
= 2\pi G\delta\int_0^{\pi/2}2a\cos^2\phi\sin\phi\,d\phi = 2\pi G\delta\cdot\frac{2a}{3} = \frac{4\pi G\delta a}{3}.
$$

The ball's mass is $M = \frac43\pi a^3\delta$, so $\dfrac{GM}{a^2} = \dfrac{4\pi G\delta a}{3}$: precisely the pull of a point mass $M$ at the centre, a distance $a$ away. This is why a person standing on the Earth feels the same weight as if the planet collapsed to a point at its centre (for a spherical, radially symmetric Earth). Exercise 18 extends the check to a test mass at any distance $d > a$ from the centre.

The remark in Mattuck's notes is a useful warning against over-generalising: the theorem is special to spheres. For other uniform solids the pull is *not* that of a point mass at the centre of mass. A test mass on the axis between two equal point masses is pulled toward the closer one, not toward the midpoint where the centre of mass sits.

<!-- visual:f16-5 -->

## 16.10 Exercises

1. **(Concept)** Write each surface in spherical coordinates, solving for $\rho$ or $\phi$, and say what it is: (a) $x^2 + y^2 + z^2 = 9$; (b) $z = \sqrt{x^2 + y^2}$; (c) $x^2 + y^2 = 4$; (d) $z = 3$; (e) $x^2 + y^2 + z^2 = 4z$.
2. **(Computation)** (a) Convert the cylindrical point $(r, \theta, z) = (2, \pi/3, -1)$ to rectangular coordinates. (b) Convert $(x, y, z) = (0, -2, 2)$ to spherical coordinates. (c) Convert the spherical point $(\rho, \phi, \theta) = (6, \pi/3, \pi/2)$ to rectangular coordinates.
3. **(Computation)** Evaluate $\iiint_D (x + y + z)\,dV$ over the box $0 \le x \le 1$, $0 \le y \le 2$, $0 \le z \le 3$.
4. **(Computation)** Let $T$ be the tetrahedron $x, y, z \ge 0$, $x + y + z \le 2$. Find its volume and the integral $\iiint_T z\,dV$ by slicing at height $z$, and deduce the height $\bar z$ of its centroid.
5. **(Computation)** (Adapted from Problems: Triple Integrals.) Find the volume of the region below the plane $z = y$ and above the paraboloid $z = x^2 + y^2$. Give the rectangular set-up first, then evaluate in polar coordinates.
6. **(Computation)** Rewrite $\int_0^2\int_0^{x^2}\int_0^{y} dz\,dy\,dx$ in the order $dx\,dz\,dy$, and check that both orders give the same value.
7. **(Computation)** Find the volume of the part of the solid ball $x^2 + y^2 + z^2 \le 4$ that lies inside the cylinder $x^2 + y^2 \le 1$, using cylindrical coordinates.
8. **(Computation)** (Adapted from Problems: Practice with Triple Integrals.) Find the moment of inertia about the $z$-axis of the solid bounded by the paraboloid $z = x^2 + y^2$ and the plane $z = 4$, with density $1$. Also find its mass and the ratio $I_z/M$.
9. **(Proof)** Show that the Jacobian determinant $\dfrac{\partial(x, y, z)}{\partial(r, \theta, z)}$ for cylindrical coordinates equals $r$. Explain why this confirms $dV = r\,dr\,d\theta\,dz$.
10. **(Computation)** The ice-cream cone is the part of the ball $\rho \le 2$ with $\phi \le \pi/3$. Find its volume and the height $\bar z$ of its centroid.
11. **(Computation)** The solid ball $\rho \le 2\cos\phi$ is cut by the cone $\phi = \pi/3$. Find the volume of the part inside the cone ($\phi \le \pi/3$) and the part outside it ($\phi \ge \pi/3$), and check that they add up to the volume of the ball.
12. **(Computation)** A spherical shell $1 \le \rho \le 2$ has density $\delta = 3/\rho$. Find its mass and its average density.
13. **(Concept)** A solid cylinder of radius $R$, height $h$ and constant density $\delta$ spins about its axis. Compute $I_z$ in cylindrical coordinates and express it in terms of the mass $M$. Compare with $\frac25MR^2$ for a ball of the same radius, and explain the difference in words.
14. **(Computation)** For the solid cone of Worked example 16.4 (between $z = ar$ and $z = b$, density $1$), let $R = b/a$ be the radius of the flat top. Show that $I_z = \frac{3}{10}MR^2$.
15. **(Concept)** For each solid, say which coordinate system you would choose and give the limits of the integral for its volume (do not evaluate): (a) the part of the shell $1 \le \rho \le 2$ above the $xy$-plane; (b) the solid inside the cylinder $r = 1$ between $z = 0$ and $z = 3$; (c) the solid inside the cone $z = \sqrt{x^2 + y^2}$ below the plane $z = 2$; (d) the box $0 \le x \le 2$, $0 \le y \le 3$, $0 \le z \le 1$. In (c), check that the volume equals that of a cone.
16. **(Application)** A solid half-ball of radius $a$ and constant density $\delta_0$ lies above the $xy$-plane, with its flat face on the plane and its centre at the origin. Find the gravitational force on a unit mass at the origin, in terms of $G$, $\delta_0$, $a$ and then in terms of its mass $M$. Compare with the pull of a point mass $M$ placed at the half-ball's centre of mass.
17. **(Application)** (Adapted from Problem Set 10.) A storage trough has parabolic cross-section $z = x^2/4$ for $0 \le z \le 16$ (so $|x| \le 2\sqrt z$) and length $50$ m in the $y$-direction. Water of density $1000$ kg/m$^3$ is pumped from height $z = 0$ to fill it. Using $g = 9.8$ m/s$^2$, find the energy stored, i.e. the potential energy $\iiint g\,z\,\delta\,dV$ of the water.
18. **(Proof)** (Newton's theorem, extending Section 16.9.) A ball of radius $a$ and constant density $\delta$ is centred at $(0, 0, d)$ with $d > a$. Show that the pull on a unit mass at the origin equals $GM/d^2$, where $M$ is the mass of the ball. (Hint: for fixed $\phi$ the ray enters the ball at $\rho = d\cos\phi - \sqrt{a^2 - d^2\sin^2\phi}$ and leaves at the other root, for $0 \le \phi \le \arcsin(a/d)$; then substitute $u = \sin^2\phi$.)

### Solutions

> **Solution 16.1**
>
> (a) $\rho^2 = 9$, so $\rho = 3$: the sphere of radius $3$ about the origin.
>
> (b) $\rho\cos\phi = \rho\sin\phi$ gives $\tan\phi = 1$, so $\phi = \pi/4$: the upper half of the cone of half-angle $45°$ ($z \ge 0$ rules out $\phi = 3\pi/4$).
>
> (c) $r = \rho\sin\phi = 2$, so $\rho = 2\csc\phi$: a cylinder of radius $2$ about the $z$-axis.
>
> (d) $\rho\cos\phi = 3$, so $\rho = 3\sec\phi$: a horizontal plane, never reached by rays with $\phi \ge \pi/2$.
>
> (e) $\rho^2 = 4\rho\cos\phi$, so $\rho = 4\cos\phi$: the sphere of radius $2$ centred at $(0, 0, 2)$, passing through the origin. Check: completing the square gives $x^2 + y^2 + (z - 2)^2 = 4$.

> **Solution 16.2**
>
> (a) $x = 2\cos\frac\pi3 = 1$, $y = 2\sin\frac\pi3 = \sqrt3$, $z = -1$: $(1, \sqrt3, -1)$. Check: $r^2 = 1 + 3 = 4$.
>
> (b) $\rho = \sqrt{0 + 4 + 4} = 2\sqrt2$. $\cos\phi = 2/(2\sqrt2) = \sqrt2/2$, so $\phi = \pi/4$. The projection $(0, -2)$ lies on the negative $y$-axis, so $\theta = 3\pi/2$. Check: $y = 2\sqrt2\sin\frac\pi4\sin\frac{3\pi}2 = 2\sqrt2\cdot\frac{\sqrt2}{2}\cdot(-1) = -2$ and $z = 2\sqrt2\cos\frac\pi4 = 2$.
>
> (c) $z = 6\cos\frac\pi3 = 3$; $r = 6\sin\frac\pi3 = 3\sqrt3$; $x = 3\sqrt3\cos\frac\pi2 = 0$; $y = 3\sqrt3\sin\frac\pi2 = 3\sqrt3$. The point is $(0, 3\sqrt3, 3)$. Check: $0 + 27 + 9 = 36 = \rho^2$.

> **Solution 16.3**
>
> The integrand splits. $\int_0^1 x\,dx\cdot\int_0^2dy\cdot\int_0^3dz = \frac12\cdot 2\cdot 3 = 3$. $\int_0^1dx\cdot\int_0^2y\,dy\cdot\int_0^3dz = 1\cdot 2\cdot 3 = 6$. $\int_0^1dx\cdot\int_0^2dy\cdot\int_0^3z\,dz = 1\cdot 2\cdot\frac92 = 9$. The total is $18$. Check: the box has volume $6$, so the average of $x + y + z$ is $3$; the averages are $\frac12 + 1 + \frac32 = 3$.

> **Solution 16.4**
>
> At height $z$ ($0 \le z \le 2$) the cross-section is the right triangle $x, y \ge 0$, $x + y \le 2 - z$, with area $\frac12(2 - z)^2$. Volume: $\int_0^2\frac12(2 - z)^2\,dz = \frac12\cdot\frac83 = \frac43$ (a tetrahedron with three perpendicular edges of length $2$ has volume $\frac16\cdot 8 = \frac43$).
>
> First moment: $\iiint z\,dV = \int_0^2 z\cdot\frac12(2 - z)^2\,dz = \frac12\int_0^2(4z - 4z^2 + z^3)\,dz = \frac12\Big(8 - \frac{32}{3} + 4\Big) = \frac23$.
>
> So $\bar z = \dfrac{2/3}{4/3} = \dfrac12$. Check: the centroid of a tetrahedron is the average of its four vertices, here $(0, 0, 0)$, $(2, 0, 0)$, $(0, 2, 0)$, $(0, 0, 2)$, whose heights average to $\frac{0 + 0 + 0 + 2}{4} = \frac12$.

> **Solution 16.5**
>
> *Intersection.* $y = x^2 + y^2$ gives $x^2 + (y - \frac12)^2 = \frac14$, a circle of radius $\frac12$ about $(0, \frac12)$. This is the shadow. Above each point of it, $z$ runs from the paraboloid $x^2 + y^2$ up to the plane $y$.
>
> *Rectangular set-up.* $V = \int_0^1\int_{-\sqrt{y - y^2}}^{\sqrt{y - y^2}}\int_{x^2 + y^2}^{y}dz\,dx\,dy$, since $x^2 = y - y^2$ on the circle.
>
> *Polar evaluation.* The circle $x^2 + y^2 = y$ is $r = \sin\theta$, $0 \le \theta \le \pi$. The height is $y - (x^2 + y^2) = r\sin\theta - r^2$:
>
> $\displaystyle V = \int_0^\pi\int_0^{\sin\theta}(r\sin\theta - r^2)\,r\,dr\,d\theta = \int_0^\pi\Big(\frac{\sin^4\theta}{3} - \frac{\sin^4\theta}{4}\Big)d\theta = \frac1{12}\int_0^\pi\sin^4\theta\,d\theta = \frac1{12}\cdot\frac{3\pi}{8} = \frac{\pi}{32}.$
>
> Check: the shadow has area $\pi/4$ and the height $y - r^2$ is at most $\frac14$ (at $(0, \frac12)$), so the volume is below $\frac{\pi}{16}$; $\frac\pi{32}$, half of that bound, is plausible for a bump that falls to $0$ at the rim.

> **Solution 16.6**
>
> *The solid.* $0 \le z \le y \le x^2$ and $0 \le x \le 2$. Original order: $\int_0^2\int_0^{x^2}y\,dy\,dx = \int_0^2\frac{x^4}2\,dx = \frac{16}5$.
>
> *New order.* The outer variable $y$ ranges over $0 \le y \le 4$ (the largest value of $x^2$). For fixed $y$ and $z$: from $z \le y$ we get $0 \le z \le y$; and $y \le x^2 \le 4$ gives $\sqrt y \le x \le 2$:
>
> $\displaystyle \int_0^4\int_0^{y}\int_{\sqrt y}^{2}dx\,dz\,dy = \int_0^4 y\,(2 - \sqrt y)\,dy = \Big[y^2 - \frac25y^{5/2}\Big]_0^4 = 16 - \frac{64}{5} = \frac{16}5 .$

> **Solution 16.7**
>
> In cylindrical coordinates the ball is $-\sqrt{4 - r^2} \le z \le \sqrt{4 - r^2}$, and the cylinder says $r \le 1$:
>
> $\displaystyle V = \int_0^{2\pi}\int_0^1\int_{-\sqrt{4 - r^2}}^{\sqrt{4 - r^2}}r\,dz\,dr\,d\theta = 2\pi\int_0^12r\sqrt{4 - r^2}\,dr = 2\pi\Big[-\frac23(4 - r^2)^{3/2}\Big]_0^1 = \frac{4\pi}{3}\big(8 - 3\sqrt3\big)\approx 11.74 .$
>
> Check: the solid is a cylinder of radius $1$ whose height is $4$ on the axis and $2\sqrt3 \approx 3.46$ at the rim; with average height about $3.7$ the volume is about $\pi\cdot 3.7\approx 11.6$.

> **Solution 16.8**
>
> The paraboloid is $z = r^2$, so at height $z$ the slice is a disc of radius $\sqrt z$, with $0 \le z \le 4$.
>
> $\displaystyle I_z = \int_0^4\int_0^{2\pi}\int_0^{\sqrt z}r^2\cdot r\,dr\,d\theta\,dz = 2\pi\int_0^4\frac{z^2}{4}\,dz = 2\pi\cdot\frac{16}{3} = \frac{32\pi}{3},$
>
> $\displaystyle M = \int_0^4\int_0^{2\pi}\int_0^{\sqrt z}r\,dr\,d\theta\,dz = 2\pi\int_0^4\frac z2\,dz = 8\pi .$
>
> So $I_z/M = \frac43$. Meaning: the average squared distance from the axis is $\frac43$; the largest possible is $4$ (at the rim of the top), and most of the mass lies near the axis, so $\frac43$ is plausible. (For a general top $z = h$ the same integral gives $I_z = 2\pi\int_0^h\frac{z^2}{4}\,dz = \frac{\pi h^3}{6}$. The course's own problem has $h = 1$ and the value $\frac\pi6$; here $h = 4$ gives $\frac{64\pi}{6} = \frac{32\pi}{3}$, in agreement.)

> **Solution 16.9**
>
> With $x = r\cos\theta$, $y = r\sin\theta$, $z = z$ and variables in the order $(r, \theta, z)$:
>
> $\displaystyle \frac{\partial(x, y, z)}{\partial(r, \theta, z)} = \begin{vmatrix}\cos\theta & -r\sin\theta & 0\\ \sin\theta & r\cos\theta & 0\\ 0 & 0 & 1\end{vmatrix} = 1\cdot\big(r\cos^2\theta + r\sin^2\theta\big) = r .$
>
> Expanding along the third column leaves only the entry $1$ with sign $+$ and the $2$ by $2$ polar determinant. Since $r \ge 0$ the absolute value is $r$, and by Chapter 11 the volume element is $|J|\,dr\,d\theta\,dz = r\,dr\,d\theta\,dz$. This agrees with the geometric argument: the base $\Delta A = r\,\Delta r\,\Delta\theta$ times the height $\Delta z$.

> **Solution 16.10**
>
> Volume: $\dfrac{2\pi a^3}{3}(1 - \cos\alpha)$ with $a = 2$, $\alpha = \frac\pi3$ is $\dfrac{16\pi}{3}\cdot\dfrac12 = \dfrac{8\pi}{3}$. Directly: $\int_0^{2\pi}\int_0^{\pi/3}\int_0^2\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\cdot\frac83\cdot\big(1 - \tfrac12\big) = \frac{8\pi}3$.
>
> First moment: $\iiint z\,dV = 2\pi\cdot\frac{2^4}{4}\cdot\frac{\sin^2(\pi/3)}{2} = 2\pi\cdot 4\cdot\frac38 = 3\pi$. Hence $\bar z = \dfrac{3\pi}{8\pi/3} = \dfrac98$. This matches $\frac{3a}{8}(1 + \cos\alpha) = \frac{6}{8}\cdot\frac32 = \frac98$. Check: it lies between $0$ and $2$.

> **Solution 16.11**
>
> $\rho \le 2\cos\phi$ is the ball of radius $1$ centred at $(0, 0, 1)$ (Worked example 16.9), of volume $\frac{4\pi}{3}$. A ray at angle $\phi$ runs from $0$ to $2\cos\phi$ for $0 \le \phi \le \pi/2$:
>
> $\displaystyle V(\phi_1, \phi_2) = 2\pi\int_{\phi_1}^{\phi_2}\frac{(2\cos\phi)^3}{3}\sin\phi\,d\phi = \frac{16\pi}{3}\Big[-\frac{\cos^4\phi}{4}\Big]_{\phi_1}^{\phi_2} = \frac{4\pi}{3}\big(\cos^4\phi_1 - \cos^4\phi_2\big).$
>
> Inside the cone ($\phi_1 = 0$, $\phi_2 = \frac\pi3$, $\cos^4\frac\pi3 = \frac1{16}$): $\frac{4\pi}{3}\cdot\frac{15}{16} = \frac{5\pi}{4}$. Outside ($\phi_1 = \frac\pi3$, $\phi_2 = \frac\pi2$): $\frac{4\pi}{3}\cdot\frac1{16} = \frac{\pi}{12}$. Sum: $\frac{5\pi}{4} + \frac\pi{12} = \frac{16\pi}{12} = \frac{4\pi}3$ ✓.

> **Solution 16.12**
>
> $\displaystyle M = \int_0^{2\pi}\int_0^\pi\int_1^2\frac3\rho\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 4\pi\cdot 3\int_1^2\rho\,d\rho = 4\pi\cdot 3\cdot\frac32 = 18\pi .$
>
> The shell has volume $\frac{4\pi}{3}(8 - 1) = \frac{28\pi}{3}$, so the average density is $\dfrac{18\pi}{28\pi/3} = \dfrac{27}{14}\approx 1.93$. Check: $\delta$ runs from $3$ (inner surface) to $1.5$ (outer surface), and since most of the volume is in the outer layers the average should be nearer $1.5$ than $3$. It is.

> **Solution 16.13**
>
> $\displaystyle I_z = \delta\int_0^h\int_0^{2\pi}\int_0^R r^2\cdot r\,dr\,d\theta\,dz = \delta\cdot h\cdot 2\pi\cdot\frac{R^4}{4} = \frac{\pi\delta hR^4}{2} .$
>
> The mass is $M = \delta\pi R^2h$, so $I_z = \frac12MR^2$. For a ball, $\frac25MR^2 = 0.4MR^2 < 0.5MR^2$. In a cylinder the mass is spread evenly in $r$-area, so a lot of it is at the full radius $R$ at every height. In a ball much of the mass lies near the poles, where the distance to the axis is small, so the ball is easier to spin.

> **Solution 16.14**
>
> The flat top has radius $R = b/a$ (from $z = ar$ at $z = b$), and the cone has height $b$. Its volume is $M = \frac13\pi R^2b$ (density $1$); integrating confirms it: $\int_0^b\pi(z/a)^2dz = \frac{\pi b^3}{3a^2} = \frac{\pi R^2b}{3}$ since $b/a = R$. From Worked example 16.4, $I_z = \dfrac{\pi b^5}{10a^4} = \dfrac{\pi b\,(b/a)^4}{10} = \dfrac{\pi bR^4}{10}$. Therefore $\dfrac{I_z}{MR^2} = \dfrac{\pi bR^4/10}{\pi R^4b/3} = \dfrac{3}{10}$, i.e. $I_z = \frac3{10}MR^2$. Check with $a = 1$, $b = 2$: $M = \frac{8\pi}3$, $R = 2$, $\frac3{10}\cdot\frac{8\pi}{3}\cdot 4 = \frac{16\pi}{5}$, which is the value found in the example. The cone is easier to spin than the cylinder ($\frac12$) and the ball ($\frac25$) of the same radius and mass: most of its mass is near the axis.

> **Solution 16.15**
>
> (a) Spherical: $1 \le \rho \le 2$, $0 \le \phi \le \frac\pi2$, $0 \le \theta \le 2\pi$, with $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$. Volume $= \frac{2\pi}{3}(8 - 1) = \frac{14\pi}{3}$.
>
> (b) Cylindrical: $0 \le r \le 1$, $0 \le \theta \le 2\pi$, $0 \le z \le 3$, $dV = r\,dr\,d\theta\,dz$. Volume $3\pi$.
>
> (c) Cylindrical is easiest: for fixed $(r, \theta)$, $z$ runs from the cone, $z = r$, to the plane, $z = 2$, over the shadow $0 \le r \le 2$:
>
> $\displaystyle V = \int_0^{2\pi}\int_0^2\int_r^2 r\,dz\,dr\,d\theta = 2\pi\int_0^2r(2 - r)\,dr = 2\pi\Big(4 - \frac83\Big) = \frac{8\pi}{3} .$
>
> This equals the cone volume $\frac13\pi\cdot 2^2\cdot 2 = \frac{8\pi}3$ ✓. Spherical also works, with $0 \le \phi \le \frac\pi4$ and $0 \le \rho \le 2\sec\phi$.
>
> (d) Rectangular: $0 \le x \le 2$, $0 \le y \le 3$, $0 \le z \le 1$, $dV = dx\,dy\,dz$. Volume $6$.

> **Solution 16.16**
>
> The half-ball has $0 \le \rho \le a$, $0 \le \phi \le \frac\pi2$, $0 \le \theta \le 2\pi$, and the ray from the origin leaves the solid at $\rho = a$:
>
> $\displaystyle F_z = G\delta_0\int_0^{2\pi}\int_0^{\pi/2}\int_0^a\cos\phi\sin\phi\,d\rho\,d\phi\,d\theta = G\delta_0\cdot a\cdot 2\pi\cdot\frac12 = \pi G\delta_0a .$
>
> With $M = \frac23\pi a^3\delta_0$, $\delta_0 = \dfrac{3M}{2\pi a^3}$, so $F_z = \dfrac{3GM}{2a^2}$.
>
> The centroid is $\frac{3a}{8}$ above the origin (Example 16.5), and a point mass $M$ there would pull with $\dfrac{GM}{(3a/8)^2} = \dfrac{64GM}{9a^2}\approx 7.1\dfrac{GM}{a^2}$, nearly five times the true value $1.5\dfrac{GM}{a^2}$. The pull falls off like $1/\rho^2$ and the angle factor $\cos\phi$ discounts pieces that are off to the side, so the force is not the force at the average distance. The replace-by-a-point rule fails for a half ball seen from its flat face, unlike the full ball of Newton's theorem.

> **Solution 16.17**
>
> Slice by $z$. At height $z$ the cross-section is a rectangle of width $4\sqrt z$ (in $x$) and length $50$ (in $y$), so $dV = 4\sqrt z\cdot 50\,dz = 200\sqrt z\,dz$. Equivalently, the triple integral with the order $dy\,dx\,dz$ and limits $0 \le y \le 50$, $-2\sqrt z \le x \le 2\sqrt z$, $0 \le z \le 16$.
>
> $\displaystyle E = \iiint g\,z\,\delta\,dV = 1000\cdot 9.8\cdot 200\int_0^{16}z^{3/2}\,dz = 1.96\times 10^{6}\cdot\frac25\cdot 16^{5/2} = 1.96\times 10^6\cdot\frac25\cdot 1024 = 8.02816\times 10^{8}\ \text{J}.$
>
> That is $802\,816\,000$ J, about $223$ kWh. Check by average height: the volume is $200\cdot\frac23\cdot 16^{3/2} = 200\cdot\frac{128}{3}\approx 8533\ \text{m}^3$, the water's mean height is $\frac{\int z\sqrt z}{\int\sqrt z} = \frac{(2/5)\cdot 1024}{(2/3)\cdot 64} = 9.6$ m, and $1000\cdot 8533\cdot 9.8\cdot 9.6\approx 8.03\times 10^8$ J ✓.

> **Solution 16.18**
>
> Fix $\phi$ and $\theta$. The ball has equation $x^2 + y^2 + (z - d)^2 = a^2$, i.e. $\rho^2 - 2d\rho\cos\phi + d^2 - a^2 = 0$, with roots $\rho_\pm = d\cos\phi \pm\sqrt{a^2 - d^2\sin^2\phi}$. A real root exists exactly when $d\sin\phi \le a$, i.e. $0 \le \phi \le \arcsin(a/d) < \frac\pi2$ since $d > a$. Both roots are positive, because their product is $d^2 - a^2 > 0$ and their sum is $2d\cos\phi > 0$ (so the ball lies entirely in front of the origin along the ray). The ray enters at $\rho_-$ and leaves at $\rho_+$, so the length inside is $\rho_+ - \rho_- = 2\sqrt{a^2 - d^2\sin^2\phi}$. Then
>
> $\displaystyle F_z = G\delta\int_0^{2\pi}\int_0^{\arcsin(a/d)}(\rho_+ - \rho_-)\cos\phi\sin\phi\,d\phi\,d\theta = 2\pi G\delta\int_0^{\arcsin(a/d)}2\sin\phi\cos\phi\sqrt{a^2 - d^2\sin^2\phi}\,d\phi .$
>
> Substitute $u = \sin^2\phi$, $du = 2\sin\phi\cos\phi\,d\phi$, with $u$ from $0$ to $a^2/d^2$:
>
> $\displaystyle F_z = 2\pi G\delta\int_0^{a^2/d^2}\sqrt{a^2 - d^2u}\,du = 2\pi G\delta\Big[-\frac{2}{3d^2}(a^2 - d^2u)^{3/2}\Big]_0^{a^2/d^2} = 2\pi G\delta\cdot\frac{2a^3}{3d^2} = \frac{4\pi G\delta a^3}{3d^2}.$
>
> Since $M = \frac43\pi a^3\delta$, this is $\dfrac{GM}{d^2}$: the ball pulls exactly like a point mass at its centre. As $d \to a$ the answer tends to the surface value $\frac{4\pi G\delta a}{3}$ of Section 16.9. (Numerical check with $a = 1$, $d = 2$, $\delta = 1$, $G = 1$: $F_z = \frac{4\pi}{12} = 1.0472$, and $GM/d^2 = \frac{4\pi/3}{4} = 1.0472$.)

## 16.11 Summary

A triple integral adds a quantity that is spread through a solid, by cutting the solid into small pieces of volume $dV$. It is computed as an iterated integral, and the difficulty is always in the limits: shoot a line or ray through the solid, read where it enters and leaves, project, and repeat as a double-integral problem. The coordinate system should match the symmetry of the solid; the volume element is what turns a change of coordinates into a correct integral.

What to remember:

- In rectangular coordinates $dV = dx\,dy\,dz$ in any order. For limits: inner variable between the entry and exit surfaces of a line, then the shadow, then a double integral.
- Cylindrical coordinates $(r, \theta, z)$: $x = r\cos\theta$, $y = r\sin\theta$, $z = z$, $dV = r\,dr\,d\theta\,dz$. Use them for solids with an axis of symmetry; the squared distance to the axis is $r^2$.
- Spherical coordinates $(\rho, \phi, \theta)$: $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, $0 \le \phi \le \pi$, $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$. The Jacobian determinant is $\rho^2\sin\phi$.
- Spherical limits: ray ($\rho$ from entry to exit), fan ($\phi$), sweep ($\theta$). A plane $z = c$ is $\rho = c\sec\phi$, and the sphere $x^2 + y^2 + z^2 = 2cz$ is $\rho = 2c\cos\phi$.
- Mass $=\iiint\delta\,dV$; average of $f$ is $\frac1V\iiint f\,dV$; centre of mass coordinates are mass-weighted averages; $I_z = \iiint(x^2 + y^2)\delta\,dV$ and similarly for the other axes.
- Gravitational attraction of a solid on a unit mass at the origin, with axis of symmetry along $z$: $F_z = G\iiint\delta\cos\phi\sin\phi\,d\rho\,d\phi\,d\theta$. A uniform ball pulls an outside point as if its mass were at its centre; other solids do not.

Useful results: ball $\frac43\pi a^3$; ice-cream cone $\frac{2\pi a^3}{3}(1 - \cos\alpha)$; uniform ball $I = \frac25Ma^2$; solid hemisphere centroid at $\frac38R$; average distance from the centre of a solid ball $\frac34a$.

## Sources

Official course page: [MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Unit 4 (Triple Integrals and Surface Integrals in 3-Space), Sessions 74 to 78.

- 18.02 Fall 2007 (Auroux), Lecture 25: triple integrals, cylindrical coordinates, volume between paraboloids, moment of inertia of a cone, the ball sliced by $z = 1 - y$.
- 18.02 Fall 2007 (Auroux), Lecture 26: spherical coordinates, volume element, limits for the spherical cap, average distance, gravitational attraction and Newton's theorem.
- 18.02SC Notes: Limits in Spherical Coordinates (definition, volume element, ray-and-fan procedure, the example $\rho = 2\sin\phi$).
- 18.02SC Mattuck Notes: Gravitational Attraction (formulas (1) to (4), the half-ball with density $r$, the cap, the remark on Newton's theorem).
- 18.02SC Recitation 54: Average Distance on a Sphere (limits $\sec\phi \le \rho \le 2\cos\phi$ for the half ball centred at $(0, 0, 1)$).
- 18.02SC Problems and Solutions: Triple Integrals (volume between plane and paraboloid; centre of mass of a hemisphere); Practice with Triple Integrals (paraboloid moment of inertia); Limits in Spherical Coordinates; Jacobian for Spherical Coordinates; Integrals in Spherical Coordinates (centroid of the ice-cream cone); Applications of Spherical Coordinates (average distances in a solid ball).
- 18.02SC Problem Set 10 (Unit 4) and its solutions: Part II Problem 2 (changing the order of integration) and Problem 3 (energy stored in a trough). Exercises 5, 8, 17 and Worked example 16.3 are adapted from these.

Author-created, going beyond the course: the explicit evaluation of Worked examples 16.9 and 16.8 in closed form; Worked examples 16.10 to 16.13; Exercises 1 to 4, 6, 7, 9 to 16; the extension of Newton's theorem to a test mass at distance $d$ (Exercise 18), which the lecture states without proof; and the comparison with a point mass at the centroid in Exercise 16.
