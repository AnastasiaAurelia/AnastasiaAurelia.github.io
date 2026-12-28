## 18.1 What leaves a closed surface must come from inside

Imagine a sealed room full of air, and a vector field $\mathbf{F}$ that tells you, at every point, which way the air is moving and how much of it passes per second through a small window placed there. Chapter 17 taught you to compute the flux of $\mathbf{F}$ through any oriented surface: find $\mathbf{n}\,dS$, take the dot product, reduce to a double integral. For the walls, floor and ceiling of the whole room that means six separate surface integrals. For a spherical tank it means spherical coordinates on the surface, and for a stranger shape, such as a dented can or a doughnut, the parametrization alone can take a page.

Yet the total outward flux through a *closed* surface answers a very simple physical question: how much air is leaving the room per second, minus how much is coming in? If air cannot be squeezed, that net loss cannot appear out of nothing. It has to be produced somewhere inside: by a fan blowing in from a duct, by a leak, by a source. So the flux out of the room ought to be computable from what happens *inside* the room, without looking at the walls at all.

That is the content of the **divergence theorem**, also called **Gauss's theorem**. It says that the flux of $\mathbf{F}$ out of a closed surface $S$ equals the triple integral, over the solid region $D$ enclosed by $S$, of a single scalar function, the *divergence* of $\mathbf{F}$:

$$
\iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D \operatorname{div}\mathbf{F}\,dV .
$$

You have met this idea twice already. Chapter 15 proved Green's theorem in normal form, the flat version: the flux out of a closed curve equals the double integral of $M_x + N_y$ over the region inside. Chapter 17 ended with a preview of the space version and a numerical coincidence it explains: the flux of $\langle x, y, z\rangle$ out of a sphere of radius $a$ is $4\pi a^3$, exactly three times the volume of the ball.

Here is a problem where the theorem changes everything. Find the outward flux of $\mathbf{F} = \langle x^3, y^3, z^3\rangle$ through the sphere $x^2 + y^2 + z^2 = 4$. Done directly, you would parametrize the sphere, form $\mathbf{F}\cdot\mathbf{n} = (x^4 + y^4 + z^4)/2$, and integrate fourth powers of sines and cosines. With the divergence theorem the integrand becomes $3x^2 + 3y^2 + 3z^2 = 3\rho^2$, and the answer, $384\pi/5$, takes two lines (Worked example 18.5).

This chapter follows Sessions 84 to 87 of 18.02SC (Lectures 28 to 30 of the 2007 lectures by Denis Auroux, with Arthur Mattuck's notes V10.1 and V10.2). We define divergence in space, state the theorem, interpret it physically, introduce the del notation, learn the standard ways to compute flux with the theorem (including the tricks of *closing off* an open surface and *cutting out* a singular point), prove the theorem, and finally use it to derive one of the fundamental equations of physics, the diffusion (heat) equation, and a beautiful property of harmonic functions.

## 18.2 Divergence in space

### The definition

Throughout the chapter a vector field in space is written, as in Lecture 29,

$$
\mathbf{F}(x, y, z) = \langle P, Q, R\rangle = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k},
$$

where $P$, $Q$, $R$ are functions of $x$, $y$, $z$. (Mattuck's notes call the components $M$, $N$, $P$; the meaning is the same.) We assume the components have continuous first partial derivatives wherever we use them.

> **Definition 18.1 (divergence)**
>
> The **divergence** of $\mathbf{F} = \langle P, Q, R\rangle$ is the scalar function
>
> $\operatorname{div}\mathbf{F} = \dfrac{\partial P}{\partial x} + \dfrac{\partial Q}{\partial y} + \dfrac{\partial R}{\partial z} = P_x + Q_y + R_z .$

Read the definition slowly, because it is easy to misremember: each component is differentiated with respect to *its own* variable, the first component by $x$, the second by $y$, the third by $z$, and the three results are *added*. The output is a number at each point, not a vector. In the plane (Chapter 15) the divergence of $\langle M, N\rangle$ was $M_x + N_y$; the space version simply adds the third term.

Why this particular combination of derivatives? Section 18.4 shows that $\operatorname{div}\mathbf{F}$ at a point measures the net outflow per unit volume from a tiny box around that point. For now, take it as a definition and get fluent in computing it.

> **Worked example 18.1: five divergences**
>
> (a) $\mathbf{F} = \langle x, y, z\rangle$. Then $P_x = 1$, $Q_y = 1$, $R_z = 1$, so $\operatorname{div}\mathbf{F} = 3$ everywhere.
>
> (b) $\mathbf{F} = \langle -y, x, 0\rangle$, a rotation about the $z$-axis. $P = -y$ does not depend on $x$, $Q = x$ does not depend on $y$, $R = 0$. So $\operatorname{div}\mathbf{F} = 0 + 0 + 0 = 0$.
>
> (c) $\mathbf{F} = \langle x^2 z, \; yz^2, \; xy\rangle$. Then $P_x = 2xz$, $Q_y = z^2$, $R_z = 0$, so $\operatorname{div}\mathbf{F} = 2xz + z^2$. At the point $(1, -2, 3)$ this is $2\cdot 1\cdot 3 + 9 = 15$.
>
> (d) $\mathbf{F} = \langle x^4 y, \; -2x^3y^2, \; z^2\rangle$ (the field of Recitation 60). Then $P_x = 4x^3y$, $Q_y = -4x^3y$, $R_z = 2z$; the first two cancel and $\operatorname{div}\mathbf{F} = 2z$. A field with complicated components can have a very simple divergence, and that is often the whole reason to use the divergence theorem.
>
> (e) $\mathbf{F} = \langle x, y, z\rangle/\rho^3$, with $\rho = \sqrt{x^2 + y^2 + z^2}$, the inverse-square field of Chapter 17, defined everywhere except the origin. Since $\partial\rho/\partial x = x/\rho$, the quotient rule gives
>
> $\dfrac{\partial}{\partial x}\Big(\dfrac{x}{\rho^3}\Big) = \dfrac{\rho^3 - x\cdot 3\rho^2\,(x/\rho)}{\rho^6} = \dfrac{\rho^2 - 3x^2}{\rho^5}.$
>
> By symmetry the other two terms are $(\rho^2 - 3y^2)/\rho^5$ and $(\rho^2 - 3z^2)/\rho^5$. Adding, the numerator is $3\rho^2 - 3(x^2 + y^2 + z^2) = 0$. So $\operatorname{div}\mathbf{F} = 0$ at every point except the origin, where $\mathbf{F}$ is not defined at all. Section 18.6 shows that this exception matters enormously.

### A family worth knowing: radial fields

Example (a) and example (e) are both of the form $\rho^n\langle x, y, z\rangle$: the position vector, scaled by a power of the distance to the origin. Their divergence follows one formula. Write $\mathbf{F} = \langle \rho^n x, \rho^n y, \rho^n z\rangle$. By the product rule and $\rho_x = x/\rho$,

$$
\frac{\partial}{\partial x}\big(\rho^n x\big) = \rho^n + x\cdot n\rho^{n-1}\cdot\frac{x}{\rho} = \rho^n + n x^2\rho^{n-2}.
$$

Adding the three similar terms,

$$
\operatorname{div}\big(\rho^n\langle x, y, z\rangle\big) = 3\rho^n + n(x^2 + y^2 + z^2)\rho^{n-2} = 3\rho^n + n\rho^n = (n + 3)\rho^n .
$$

Check: $n = 0$ gives $3$, matching (a); $n = -3$ gives $0$, matching (e). The inverse-square field is the *only* field of this family with zero divergence, which is one way to see why the inverse-square law is special in physics. (This is Problem 6C-2 of the course's supplementary problems; Exercise 12 reproves it with the product rule of Section 18.5.)

### Divergence is not the gradient

Students sometimes confuse divergence with the gradient, because both are built from first partial derivatives. They are different kinds of objects. The gradient $\nabla f = \langle f_x, f_y, f_z\rangle$ takes a *function* and returns a *vector field*. The divergence takes a *vector field* and returns a *function*. In Lecture 29 the lecturer puts it this way: the two are both first-order differential operators, but "one of them goes from functions to vectors", the other "from vectors to functions". Writing $\operatorname{div}$ of a function, or $\nabla$ of a vector field without a dot, is a type error, like adding a number to a vector.

## 18.3 The divergence theorem

### Closed surfaces and their outward normal

The theorem is about closed surfaces, so we need to be precise about what that means. Following Mattuck's notes (V10.1), a **closed surface** $S$ is a piecewise smooth surface (smooth except along finitely many edges and corners, like a cube or a cylinder) in one connected piece that does not cross itself and that completely encloses a single finite region $D$ of space, called its **interior**. The surface $S$ is the **boundary** of $D$, and we count $S$ as part of $D$.

A sphere, the surface of a cube, the surface of a solid cylinder (side, top and bottom together) and a torus (the surface of a doughnut) are closed surfaces. A plane is not (it encloses nothing finite). A hemisphere on its own is not (it has an edge, and air can go around it). A sphere with one point removed is not (it is punctured, so it is no longer the complete boundary of the ball). An infinite cylinder is not.

A closed surface always has two sides, an inside and an outside, and therefore a natural orientation: the unit normal $\mathbf{n}$ that points *away from the interior*. In the divergence theorem the surface is always oriented this way unless the problem explicitly says otherwise. On a cube, the outward normal is $\mathbf{k}$ on the top face but $-\mathbf{k}$ on the bottom face, $\mathbf{i}$ on the front face but $-\mathbf{i}$ on the back. Forgetting the minus sign on the faces whose outward normal points toward negative coordinates is the most common error in this chapter.

<!-- visual:f18-1 -->

The figure shows three closed surfaces (a sphere, a box and a solid cylinder's surface) with sample outward normals, and two surfaces that are not closed (a hemisphere and a paraboloid cap), whose edges are drawn in a contrasting colour. Notice on the box and the cylinder that the outward normal on the bottom points *down*.

### The statement

> **Theorem 18.1 (the divergence theorem, or Gauss's theorem)**
>
> Let $S$ be a closed surface with interior $D$, oriented by the outward unit normal $\mathbf{n}$. Let $\mathbf{F} = \langle P, Q, R\rangle$ be a vector field whose components have continuous first partial derivatives at every point of $D$ (including $S$). Then
>
> $\displaystyle\iint_S \mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D \operatorname{div}\mathbf{F}\,dV .$

In components,

$$
\iint_S \langle P, Q, R\rangle\cdot\mathbf{n}\,dS = \iiint_D \big(P_x + Q_y + R_z\big)\,dV .
$$

Three remarks about the notation.

- The left side is the outward flux, written $\iint_S \mathbf{F}\cdot d\mathbf{S}$ as well, with $d\mathbf{S} = \mathbf{n}\,dS$ as in Chapter 17. When the surface is closed, some books put a small circle on the double integral sign to remind you; the course does not.
- The right side is written with $dV$ rather than $dx\,dy\,dz$ because, as Mattuck's notes point out, it is very often computed in cylindrical or spherical coordinates (Chapter 16).
- The hypothesis that $\mathbf{F}$ is continuously differentiable *everywhere inside* $S$ is essential. A single bad point inside, such as the origin for the field of Example 18.1(e), breaks the theorem. Section 18.6 shows exactly how, and how to repair it.

### Two verifications

A theorem this strong deserves to be tested on examples where both sides can be computed independently.

> **Worked example 18.2: the radial field and a sphere**
>
> Let $\mathbf{F} = \langle x, y, z\rangle$ and let $S$ be the sphere of radius $a$ centred at the origin.
>
> Left side. Chapter 17 (Example 17.4) found $\mathbf{n} = \langle x, y, z\rangle/a$ on the sphere, so $\mathbf{F}\cdot\mathbf{n} = (x^2 + y^2 + z^2)/a = a$, a constant, and the flux is $a\cdot 4\pi a^2 = 4\pi a^3$.
>
> Right side. $\operatorname{div}\mathbf{F} = 3$, so $\iiint_D 3\,dV = 3\cdot\tfrac43\pi a^3 = 4\pi a^3$.
>
> The two sides agree. For $a = 2$ both equal $32\pi$.

> **Worked example 18.3: a box where every face is different**
>
> Let $\mathbf{F} = \langle x^2, y^2, z^2\rangle$ and let $S$ be the surface of the box $0 \le x \le 1$, $0 \le y \le 2$, $0 \le z \le 3$, with the outward normal.
>
> Left side, face by face. On the face $x = 1$ the outward normal is $\mathbf{i}$, so $\mathbf{F}\cdot\mathbf{n} = x^2 = 1$; this face is a 2 by 3 rectangle of area 6, so its flux is $6$. On the face $x = 0$ the outward normal is $-\mathbf{i}$, so $\mathbf{F}\cdot\mathbf{n} = -x^2 = 0$: flux $0$. On $y = 2$, $\mathbf{n} = \mathbf{j}$ and $\mathbf{F}\cdot\mathbf{n} = y^2 = 4$ on a 1 by 3 rectangle: flux $12$. On $y = 0$: flux $0$. On $z = 3$, $\mathbf{n} = \mathbf{k}$ and $\mathbf{F}\cdot\mathbf{n} = 9$ on a 1 by 2 rectangle: flux $18$. On $z = 0$: flux $0$. Total: $6 + 12 + 18 = 36$.
>
> Right side. $\operatorname{div}\mathbf{F} = 2x + 2y + 2z$. Integrate one term at a time over the box:
>
> $\iiint 2x\,dV = \Big(\int_0^1 2x\,dx\Big)\cdot 2\cdot 3 = 1\cdot 6 = 6,\quad \iiint 2y\,dV = \Big(\int_0^2 2y\,dy\Big)\cdot 1\cdot 3 = 4\cdot 3 = 12,\quad \iiint 2z\,dV = \Big(\int_0^3 2z\,dz\Big)\cdot 1\cdot 2 = 9\cdot 2 = 18.$
>
> Total: $36$. The theorem holds, and it holds term by term: the $x$-part of the divergence accounts exactly for the flux through the two faces perpendicular to the $x$-axis, and so on. That term-by-term matching is the heart of the proof in Section 18.7.

The course's own check (Problems: Del Notation; Flux) uses $\langle x, y, z\rangle$ on the unit cube, where each of the three "far" faces contributes 1 and the divergence 3 times the volume 1 gives 3. Exercise 5 asks you for a cylinder.

## 18.4 What the theorem means: flux equals source rate

### Incompressible flow and sources

Lecture 29 gives the physical meaning through an **incompressible fluid**: a fluid, like water, in which a given mass always occupies the same volume. Let $\mathbf{F}$ be its velocity field (more precisely, density times velocity, the mass flow per unit area per unit time; for a fluid of density 1 these are the same).

The left side of the divergence theorem, $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS$, is then the net rate at which fluid leaves $D$ through $S$: everything going out minus everything coming in. Now, if more water is leaving $D$ than entering, where does the extra come from? The water cannot expand, because it is incompressible. The only explanation is that something inside $D$ is producing water: a **source**, such as a pipe outlet. Likewise net inflow means a **sink** inside, something removing water. So:

$$
\text{flux out of } S = \text{source rate for } D,
$$

the net rate at which fluid is being added to the flow inside $S$. The divergence theorem says the right side is $\iiint_D\operatorname{div}\mathbf{F}\,dV$. That strongly suggests that $\operatorname{div}\mathbf{F}$ is the **source rate per unit volume** at each point. In the lecturer's words, read this way the theorem states "something completely obvious": all the matter leaving the region must come from somewhere.

### Why divergence is the source rate per unit volume

We now justify that interpretation directly, without using the theorem, by the small-box argument of Mattuck's notes V10.1. It is worth following carefully, because the same argument is the intuition behind the proof.

Fix a point $P_0 = (x_0, y_0, z_0)$ and build a small box with one corner at $P_0$ and edges $\Delta x$, $\Delta y$, $\Delta z$ parallel to the axes. Its outward normal is $\mathbf{k}$ on the top face and $-\mathbf{k}$ on the bottom face.

The flux through the top face ($z = z_0 + \Delta z$, area $\Delta x\,\Delta y$) is approximately the value of $\mathbf{F}\cdot\mathbf{k} = R$ there times the area:

$$
R(x_0, y_0, z_0 + \Delta z)\,\Delta x\,\Delta y .
$$

Through the bottom face ($z = z_0$) the outward normal is $-\mathbf{k}$, so the flux is approximately $-R(x_0, y_0, z_0)\,\Delta x\,\Delta y$. The net flux through top and bottom together is therefore

$$
\big[R(x_0, y_0, z_0 + \Delta z) - R(x_0, y_0, z_0)\big]\Delta x\,\Delta y = \frac{\Delta R}{\Delta z}\,\Delta x\,\Delta y\,\Delta z \approx \Big(\frac{\partial R}{\partial z}\Big)_0\Delta x\,\Delta y\,\Delta z ,
$$

because a difference quotient is approximately the partial derivative when $\Delta z$ is small. The subscript 0 means "evaluated at $P_0$". Only the *change* in $R$ from bottom to top matters: a vertical flow of constant strength carries in through the bottom exactly what it carries out through the top.

The same reasoning on the other two pairs of faces gives $(\partial Q/\partial y)_0\,\Delta V$ for the two side faces and $(\partial P/\partial x)_0\,\Delta V$ for front and back, where $\Delta V = \Delta x\,\Delta y\,\Delta z$ is the volume of the box. Adding all six faces,

$$
\text{net flux out of the box} \approx \big(P_x + Q_y + R_z\big)_0\,\Delta V = (\operatorname{div}\mathbf{F})_0\,\Delta V .
$$

Divide by the volume and let the box shrink to the point:

$$
(\operatorname{div}\mathbf{F})(P_0) = \lim_{\text{box}\to P_0}\frac{\text{flux out of the box}}{\text{volume of the box}} .
$$

This is the real meaning of divergence: **outward flux per unit volume, in the limit of a tiny region.** The quantity "flux out of a tiny region divided by its volume" makes no reference to coordinates; the calculation above used small axis-parallel boxes, and the formula $P_x + Q_y + R_z$ is what that calculation produces. (The same limit is obtained from tiny regions of other shapes; this follows from the divergence theorem once it is proved.) That is why the strange-looking combination is the right one.

<!-- visual:f18-2 -->

The figure shows the small box at $P_0$, the field arrows on the bottom and top faces (shorter at the bottom, longer at the top for a field whose $R$ increases with $z$), and the outward normals $-\mathbf{k}$ and $\mathbf{k}$. Notice that the arrows entering through the bottom are partly "cancelled" by those leaving through the top; only the difference survives, and that difference is $R_z\,\Delta V$.

### A numerical check of the limit

> **Worked example 18.4: flux per unit volume from a shrinking cube**
>
> Take $\mathbf{F} = \langle x^2, y^2, z^2\rangle$ again, the point $P_0 = (1, 1, 1)$, and the cube $1 \le x, y, z \le 1 + h$. The divergence at $P_0$ is $2 + 2 + 2 = 6$.
>
> Exact flux. On the face $x = 1 + h$ (normal $\mathbf{i}$) the integrand is $(1 + h)^2$; on the face $x = 1$ (normal $-\mathbf{i}$) it is $-1$. Both faces have area $h^2$, so the pair contributes $\big[(1 + h)^2 - 1\big]h^2 = (2h + h^2)h^2$. The $y$ and $z$ pairs contribute the same by symmetry, so the total is $3(2h + h^2)h^2$.
>
> Flux per unit volume: $\dfrac{3(2h + h^2)h^2}{h^3} = 6 + 3h$.
>
> For $h = 0.5$ this is $7.5$; for $h = 0.1$ it is $6.3$; for $h = 0.01$ it is $6.03$. As $h \to 0$ it tends to $6$, the divergence at $P_0$. (It is not exactly 6 for a finite cube because the box has its *corner*, not its centre, at $P_0$, and the divergence $2x + 2y + 2z$ grows across the box; the average of the divergence over this cube is exactly $6 + 3h$, as the divergence theorem predicts.)

<!-- visual:i18-1 -->

In the interactive you choose a field, a point and the size of a cube with its corner at that point. The six face fluxes, their total and the ratio flux/volume update live, next to the divergence at the point. Shrink the cube and watch the ratio converge to the divergence. Then choose the rotation field and see that each face can have nonzero flux while the total is exactly zero.

### Positive and negative divergence, and zero divergence

- $\operatorname{div}\mathbf{F} > 0$ at a point: more flows out of a tiny box than in. In a fluid this is a source; in a compressible gas it can also mean the gas is expanding there. The field $\langle x, y, z\rangle$ has divergence 3: everything is moving away from the origin and, in the words the lecturer used for its flat cousin $\langle x, y\rangle$ when divergence first appeared in the plane (Lecture 23, Chapter 15), the fluid "is occupying more and more space".
- $\operatorname{div}\mathbf{F} < 0$: a sink, or compression. The field $-\langle x, y, z\rangle$ has divergence $-3$.
- $\operatorname{div}\mathbf{F} = 0$: inflow balances outflow in every tiny box. Lecture 29 notes that a flow that just rotates about an axis, like $\langle -y, x, 0\rangle$, has divergence zero. A field with divergence zero everywhere is called **divergence-free** (or *solenoidal*); the velocity field of an incompressible fluid with no sources or sinks is divergence-free.

### Where the fluid picture breaks

The fluid picture is an analogy, and like every analogy it has limits.

- **Force fields.** Physics uses the divergence theorem for electric and gravitational fields, which are not flows of anything. Lecture 29 warns that for such fields the "matter leaving the region" interpretation "doesn't quite work". Mathematically nothing changes: the theorem is a statement about integrals of any continuously differentiable field. Physically, $\operatorname{div}\mathbf{E}$ measures the density of electric charge (Gauss's law, Section 18.6), not a production rate of anything.
- **Compressible flow.** For a gas, positive divergence may mean expansion rather than a source. Section 18.8 handles this properly: when the amount of substance in a region can change, the flux out equals the *rate of decrease* of the amount inside.
- **Sign conventions.** Flux is "out minus in" only because the normal points outward. If you orient a closed surface inward, both the physical reading and the sign of the theorem flip.

## 18.5 Del notation and a product rule

### A symbolic vector of derivatives

Lecture 29 pauses to introduce a notation that makes the divergence formula, and others to come, easy to remember. The symbol $\nabla$, pronounced **del**, stands for the *formal* vector whose components are the three partial-derivative operators:

$$
\nabla = \Big\langle \frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z}\Big\rangle .
$$

It is not a real vector: its "components" are instructions waiting for something to act on. But if we let it act by the ordinary rules of vector algebra, it produces exactly the operators we use.

- **Del times a function** (scalar multiplication): $\nabla f = \langle \partial f/\partial x, \partial f/\partial y, \partial f/\partial z\rangle$, the gradient of Chapter 8.
- **Del dot a vector field**: $\nabla\cdot\mathbf{F} = \dfrac{\partial}{\partial x}P + \dfrac{\partial}{\partial y}Q + \dfrac{\partial}{\partial z}R$, which is $\operatorname{div}\mathbf{F}$. From now on we use $\nabla\cdot\mathbf{F}$ and $\operatorname{div}\mathbf{F}$ interchangeably.
- **Del cross a vector field**: $\nabla\times\mathbf{F}$, the *curl*, which is the subject of Chapter 19. In the plane, the curl $N_x - M_y$ of $\langle M, N\rangle$ in Chapter 14 is the 2 by 2 "determinant" of $\nabla$ and $\mathbf{F}$, as the lecturer points out.

In two dimensions the same notation works with $\nabla = \langle\partial/\partial x, \partial/\partial y\rangle$, and $\nabla\cdot\langle M, N\rangle = M_x + N_y$ is the divergence of Chapter 15.

> **Warning: new notation, new responsibility**
>
> The lecturer's phrase for $\nabla$ is that "with new notations comes new responsibility". The dot in $\nabla\cdot\mathbf{F}$ is small but changes everything: $\nabla f$ is a vector field, $\nabla\cdot\mathbf{F}$ is a function. Also, $\nabla$ does not commute like a real vector: $\nabla\cdot\mathbf{F} = P_x + Q_y + R_z$ is a function, but $\mathbf{F}\cdot\nabla = P\,\partial/\partial x + Q\,\partial/\partial y + R\,\partial/\partial z$ is a new *operator* (it appears in the course's Problems: Del Notation; Flux). Always check what kind of object each side of a formula is.

### The Laplacian

Applying divergence to a gradient gives a second-order operator that dominates the rest of this chapter:

$$
\nabla\cdot\nabla u = \frac{\partial}{\partial x}\Big(\frac{\partial u}{\partial x}\Big) + \frac{\partial}{\partial y}\Big(\frac{\partial u}{\partial y}\Big) + \frac{\partial}{\partial z}\Big(\frac{\partial u}{\partial z}\Big) = u_{xx} + u_{yy} + u_{zz} .
$$

It is written $\nabla^2 u$ ("del squared $u$") and called the **Laplacian** of $u$. For example, if $u = x^2 + y^2 + z^2$ then $\nabla u = \langle 2x, 2y, 2z\rangle$ and $\nabla^2 u = 2 + 2 + 2 = 6$. If $u = x^2 - y^2$ then $\nabla^2 u = 2 - 2 + 0 = 0$.

### The product rule for del

How does divergence treat a product? Recitation 62 proves a rule that looks like the product rule of single-variable calculus. Let $u$ be a function and $\mathbf{F}$ a vector field, both with continuous first partial derivatives.

> **Theorem 18.2 (product rule for divergence)**
>
> $\nabla\cdot(u\,\mathbf{F}) = \nabla u\cdot\mathbf{F} + u\,\nabla\cdot\mathbf{F} .$

**Proof.** Write $\mathbf{F} = \langle P, Q, R\rangle$. Multiplying the field by the scalar $u$ multiplies each component: $u\mathbf{F} = \langle uP, uQ, uR\rangle$. By the definition of divergence,

$$
\nabla\cdot(u\mathbf{F}) = (uP)_x + (uQ)_y + (uR)_z .
$$

Each term is a derivative of a product of two ordinary functions, so the ordinary product rule applies to each:

$$
(uP)_x = u_xP + uP_x,\qquad (uQ)_y = u_yQ + uQ_y,\qquad (uR)_z = u_zR + uR_z .
$$

Now regroup the six terms. The three terms in which $u$ is differentiated add up to $u_xP + u_yQ + u_zR = \langle u_x, u_y, u_z\rangle\cdot\langle P, Q, R\rangle = \nabla u\cdot\mathbf{F}$. The three terms in which $\mathbf{F}$ is differentiated add up to $u(P_x + Q_y + R_z) = u\,\nabla\cdot\mathbf{F}$. ∎

A numerical check. Let $u = xyz$ and $\mathbf{F} = \langle x, y, z\rangle$. Directly: $u\mathbf{F} = \langle x^2yz, xy^2z, xyz^2\rangle$, whose divergence is $2xyz + 2xyz + 2xyz = 6xyz$. By the rule: $\nabla u = \langle yz, xz, xy\rangle$, so $\nabla u\cdot\mathbf{F} = xyz + xyz + xyz = 3xyz$, and $u\,\nabla\cdot\mathbf{F} = xyz\cdot 3 = 3xyz$. The sum is $6xyz$. At $(1, 2, 3)$ both sides equal $36$.

Two special cases are used constantly. Taking $\mathbf{F} = \nabla v$ gives $\nabla\cdot(u\nabla v) = \nabla u\cdot\nabla v + u\,\nabla^2 v$; and with $u = v$ this becomes $\nabla\cdot(u\nabla u) = |\nabla u|^2 + u\nabla^2 u$, the key step of Exercise 13.

## 18.6 Computing flux with the divergence theorem

### When the theorem helps

Recitation 60 gives two signals that the divergence theorem is the right tool: the divergence of the field is simpler than the field itself, and the solid region is easier to describe than its boundary surface, which may consist of several pieces. When both hold, a surface integral that would need several parametrizations becomes one triple integral.

> **Worked example 18.5: the sphere problem of Section 18.1**
>
> Find the outward flux of $\mathbf{F} = \langle x^3, y^3, z^3\rangle$ through the sphere $S$ of radius $2$ centred at the origin.
>
> Divergence: $3x^2 + 3y^2 + 3z^2 = 3\rho^2$. The field has polynomial components, so it is continuously differentiable everywhere and the theorem applies to the ball $D$ of radius 2:
>
> $\displaystyle\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D 3\rho^2\,dV .$
>
> In spherical coordinates $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$, so
>
> $\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^{2} 3\rho^4\sin\phi\,d\rho\,d\phi\,d\theta = 3\cdot\frac{2^5}{5}\cdot 2\cdot 2\pi = \frac{384\pi}{5} \approx 241.3 .$
>
> (The three factors are $\int_0^2\rho^4\,d\rho = 32/5$, $\int_0^\pi\sin\phi\,d\phi = 2$ and $\int_0^{2\pi}d\theta = 2\pi$.) Mattuck's notes do the same integral with "thin concentric spheres": a shell of radius $\rho$ and thickness $d\rho$ has volume $4\pi\rho^2\,d\rho$, giving $\int_0^2 3\rho^2\cdot 4\pi\rho^2\,d\rho$, the same number.
>
> Sanity check by the hard way. On the sphere $\mathbf{n} = \langle x, y, z\rangle/2$, so $\mathbf{F}\cdot\mathbf{n} = (x^4 + y^4 + z^4)/2$. On a sphere of radius $a$, with $z = a\cos\phi$ and $dS = a^2\sin\phi\,d\phi\,d\theta$, we get $\iint_S z^4\,dS = \int_0^{2\pi}\!\int_0^{\pi} a^6\cos^4\phi\sin\phi\,d\phi\,d\theta = 2\pi a^6\cdot\tfrac25 = \tfrac{4\pi a^6}{5}$, and by symmetry the same for $x^4$ and $y^4$. With $a = 2$: $\tfrac12\cdot 3\cdot\tfrac{4\pi\cdot 64}{5} = \tfrac{384\pi}{5}$. The two routes agree, but only one of them was pleasant.

> **Worked example 18.6: an ugly field through a cylinder**
>
> Let $S$ be the closed surface of the solid cylinder $D$: $x^2 + y^2 \le 4$, $0 \le z \le 3$ (side, top and bottom). Find the outward flux of
>
> $\mathbf{F} = \langle x^3y^2 + z,\; -x^2y^3,\; z^3\rangle .$
>
> Directly this needs three surface integrals with unpleasant integrands. Instead compute the divergence. $P = x^3y^2 + z$ gives $P_x = 3x^2y^2$ (the $z$ is a constant for $\partial/\partial x$); $Q = -x^2y^3$ gives $Q_y = -3x^2y^2$; $R = z^3$ gives $R_z = 3z^2$. The first two cancel, so $\operatorname{div}\mathbf{F} = 3z^2$.
>
> In cylindrical coordinates, $dV = r\,dz\,dr\,d\theta$ with $0 \le z \le 3$, $0 \le r \le 2$, $0 \le \theta \le 2\pi$:
>
> $\displaystyle\iiint_D 3z^2\,dV = \int_0^{2\pi}\!\!\int_0^2\!\!\int_0^3 3z^2\,r\,dz\,dr\,d\theta .$
>
> Inner integral: $\int_0^3 3z^2\,dz = 27$, so the integrand becomes $27r$. Middle: $\int_0^2 27r\,dr = 27\cdot 2 = 54$. Outer: $54\cdot 2\pi = 108\pi \approx 339.3$.
>
> A check on the meaning: $3z^2$ is a source density that depends only on height, so the answer is (area of the base, $4\pi$) times $\int_0^3 3z^2\,dz = 27$, which is again $108\pi$. The field of Recitation 60 has the same structure, with divergence $2z$ and answer $\pi h^2R^2$ for a cylinder of radius $R$ and height $h$.

### Closing off an open surface

The divergence theorem needs a *closed* surface. Many problems ask for the flux through an open surface, such as a hemisphere or a paraboloid cap. The trick, used in Recitation 59 and in Mattuck's notes (V10.1, Example 3), is to **add a simple surface that closes it off**, apply the theorem to the closed surface, and subtract the flux through the piece you added:

$$
\iint_{S}\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D\operatorname{div}\mathbf{F}\,dV - \iint_{S'}\mathbf{F}\cdot\mathbf{n}\,dS ,
$$

where $S'$ is the added "lid", $S$ together with $S'$ encloses $D$, and *both are oriented outward from $D$*. The method pays when the lid is flat and the field is simple on it.

> **Worked example 18.7: flux through a paraboloid cap**
>
> Let $S$ be the part of the paraboloid $z = 4 - x^2 - y^2$ above the $xy$-plane, oriented with the normal pointing upward (that is, away from the solid beneath it), and $\mathbf{F} = \langle x, y, z\rangle$. Find the flux of $\mathbf{F}$ through $S$.
>
> Close it off with the disk $S'$: $x^2 + y^2 \le 4$ in the plane $z = 0$. Together $S$ and $S'$ bound the solid $D$ under the paraboloid. The outward normal of $D$ on $S'$ points *down*: $\mathbf{n} = -\mathbf{k}$.
>
> Lid: on $S'$, $\mathbf{F}\cdot\mathbf{n} = -z = 0$ because $z = 0$ there. The flux through the lid is $0$.
>
> Solid: $\operatorname{div}\mathbf{F} = 3$, so $\iiint_D 3\,dV = 3\,\mathrm{vol}(D)$. In cylindrical coordinates the solid is $0 \le z \le 4 - r^2$ over the disk $r \le 2$:
>
> $\mathrm{vol}(D) = \displaystyle\int_0^{2\pi}\!\!\int_0^2 (4 - r^2)\,r\,dr\,d\theta = 2\pi\Big[2r^2 - \frac{r^4}{4}\Big]_0^2 = 2\pi(8 - 4) = 8\pi .$
>
> So the flux through $S$ is $3\cdot 8\pi - 0 = 24\pi \approx 75.4$.
>
> Direct check, with the formula $\mathbf{n}\,dS = \langle -z_x, -z_y, 1\rangle\,dx\,dy$ of Chapter 17 (upward normal): here $z_x = -2x$, $z_y = -2y$, so $\mathbf{n}\,dS = \langle 2x, 2y, 1\rangle\,dx\,dy$ and
>
> $\mathbf{F}\cdot\mathbf{n}\,dS = (2x^2 + 2y^2 + z)\,dx\,dy = (2r^2 + 4 - r^2)\,dx\,dy = (r^2 + 4)\,dx\,dy ,$
>
> after substituting $z = 4 - r^2$ on the surface. Then $\int_0^{2\pi}\!\int_0^2 (r^2 + 4)\,r\,dr\,d\theta = 2\pi\,(4 + 8) = 24\pi$. Same answer.

<!-- visual:f18-3 -->

Panel (a) of the figure shows this example: the cap $S$ with upward normals, the lid $S'$ with downward normals, and the solid between them shaded. The point to notice is the lid's orientation: outward from the solid means *down*, even though the problem asked for the upward flux through $S$.

Recitation 59 uses the same idea for the right half of a sphere of radius $R$ ($y \ge 0$) and the field $y\,\mathbf{j}$: the lid is a disk in the plane $y = 0$, where the field vanishes, and the divergence is 1, so the flux is the volume of the half-ball, $\tfrac23\pi R^3$.

#### Divergence-free fields: only the boundary curve matters

If $\operatorname{div}\mathbf{F} = 0$, the triple integral is zero and closing off gives a striking conclusion. Let $S_1$ and $S_2$ be two surfaces with the same boundary curve that together enclose a region $D$, both oriented "upward" (say). Then $S_1$ with its upward normal and $S_2$ with its normal *reversed* form a closed surface oriented outward, and

$$
\iint_{S_1}\mathbf{F}\cdot\mathbf{n}\,dS - \iint_{S_2}\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D 0\,dV = 0 .
$$

So the flux of a divergence-free field through a surface depends only on the surface's boundary curve, not on the shape of the surface. Physically: water that is neither created nor destroyed and that crosses one cap must cross the other, because there is nowhere else for it to go. This is how Mattuck's Example 3 computes the flux of $\langle yz, xz, xy\rangle$ through a paraboloid cap by integrating over the flat disk instead (Exercise 7 is a variation), and it is Problem 6C-8 of the course (Exercise 11). Chapter 19 uses the same fact for curls, which are always divergence-free.

### Fields with a singular point: the extended divergence theorem

Recall the inverse-square field $\mathbf{F} = \langle x, y, z\rangle/\rho^3$ of Example 18.1(e). Its divergence is $0$ wherever it is defined. Chapter 17 (Example 17.5) computed its flux out of every sphere centred at the origin: $4\pi$, not $0$. Is the divergence theorem wrong?

No. The theorem requires $\mathbf{F}$ to be continuously differentiable *at every point inside* $S$, and this field is not even defined at the origin. Recitation 61 puts it plainly: since the hypotheses are not satisfied, we cannot conclude that the flux is zero. Problem 4 of Problem Set 11 makes the same point with $\nabla(1/\rho) = -\langle x, y, z\rangle/\rho^3$, whose flux out of a sphere around the origin is $-4\pi$.

The repair is the same as for Green's theorem with a hole (Chapter 15): cut the bad point out. If the solid region $D$ has an outer boundary $S$ and inner boundaries (holes) $S_1, \ldots, S_k$, then the boundary of $D$ is all of these surfaces together, and the divergence theorem still holds for $D$ provided each boundary piece is oriented *outward from $D$*. On an inner surface "outward from $D$" means *into the hole*, toward the point we cut out.

> **Theorem 18.3 (extended divergence theorem)**
>
> Let $D$ be a solid region whose boundary consists of an outer closed surface $S$ and inner closed surfaces $S_1, \ldots, S_k$ bounding holes in $D$, and let $\mathbf{F}$ be continuously differentiable on $D$ (it may be undefined inside the holes). Orient $S$ and each $S_i$ by its own outward normal, the one pointing away from the region that surface encloses. Then
>
> $\displaystyle\iint_S\mathbf{F}\cdot\mathbf{n}\,dS - \sum_{i=1}^{k}\iint_{S_i}\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D\operatorname{div}\mathbf{F}\,dV .$

The minus signs are the orientation correction: the outward normal of $D$ on $S_i$ is the opposite of $S_i$'s own outward normal. (The proof of Section 18.7 never used that the boundary is a single piece: it cuts $D$ into simple pieces whose shared faces cancel, and it works equally for a region with cavities, as long as the pieces can be arranged to be simple. Each cavity wall appears in the boundary of $D$ with the normal pointing into the cavity, which gives the minus signs.)

> **Worked example 18.8: the inverse-square field through a cube**
>
> Let $\mathbf{F} = \langle x, y, z\rangle/\rho^3$ and let $S$ be the surface of the cube $-2 \le x, y, z \le 2$, with the outward normal. Find the flux of $\mathbf{F}$ through $S$.
>
> The origin is inside the cube, so the plain theorem does not apply. Cut out a small ball: let $S_1$ be the sphere of radius $a = 1$ about the origin (any $a < 2$ works, so that the sphere lies inside the cube), oriented outward. Let $D$ be the solid between the sphere and the cube. On $D$ the field is smooth and $\operatorname{div}\mathbf{F} = 0$. By Theorem 18.3,
>
> $\displaystyle\iint_S\mathbf{F}\cdot\mathbf{n}\,dS - \iint_{S_1}\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D 0\,dV = 0 .$
>
> So the flux through the cube equals the flux through the sphere, which is $4\pi$ by Chapter 17 (on the sphere $\mathbf{F}\cdot\mathbf{n} = 1/a^2$ and the area is $4\pi a^2$).
>
> Numerical check, face by face. On the top face $z = 2$ with $\mathbf{n} = \mathbf{k}$, $\mathbf{F}\cdot\mathbf{n} = 2/(x^2 + y^2 + 4)^{3/2}$; a numerical double integral over $-2 \le x, y \le 2$ gives $2.0944 = 2\pi/3$. The six faces are alike by symmetry, so the total is $6\cdot 2\pi/3 = 4\pi$.
>
> If instead the box does *not* contain the origin, for example $1 \le x \le 3$, $-1 \le y, z \le 1$, then $\mathbf{F}$ is smooth inside, the plain theorem applies, and the flux is $0$: what enters through the face nearer the origin leaves through the other faces.

Recitation 61 does the same calculation the other way around: it surrounds the cube by a big sphere and applies the extended theorem to the region outside the cube and inside the sphere. Either choice works; the only thing that matters is that the region on which you apply the theorem avoids the singular point. Panel (b) of the closing-off figure earlier in this section shows the cube, the small sphere and the region between them, with the outward normal of that region pointing *toward* the origin on the inner sphere.

The conclusion is general: **the flux of $\langle x, y, z\rangle/\rho^3$ out of any closed surface is $4\pi$ if the surface encloses the origin and $0$ if it does not** (the surface must not pass through the origin). Nothing about the shape matters.

Beyond the course: this is the mathematical core of Gauss's law in electrostatics. A point charge $q$ at the origin produces (in suitable units) the field $\mathbf{E} = q\langle x, y, z\rangle/\rho^3$, whose flux out of any closed surface around the charge is $4\pi q$, whatever the shape; for several charges the fluxes add. Lecture 29 mentions that students in 8.02 meet the theorem this way, and Chapter 20 returns to it.

## 18.7 Proof of the divergence theorem

The proof in Lecture 29 and in Mattuck's notes V10.2 follows the same plan as the proof of Green's theorem in Chapter 14: simplify the field, simplify the region, compute both sides, and then undo the simplifications.

### Step 1: one component at a time

Both sides of the theorem are sums of three pieces, one for each component of $\mathbf{F}$. On the right, $\operatorname{div}\mathbf{F} = P_x + Q_y + R_z$. On the left, $\mathbf{F}\cdot\mathbf{n} = P\,(\mathbf{i}\cdot\mathbf{n}) + Q\,(\mathbf{j}\cdot\mathbf{n}) + R\,(\mathbf{k}\cdot\mathbf{n})$. So it is enough to prove the three identities

$$
\iint_S P\,\mathbf{i}\cdot\mathbf{n}\,dS = \iiint_D P_x\,dV,\qquad \iint_S Q\,\mathbf{j}\cdot\mathbf{n}\,dS = \iiint_D Q_y\,dV,\qquad \iint_S R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iiint_D R_z\,dV ,
$$

and add them. Example 18.3 showed this term-by-term matching on a box. We prove the third identity; the other two are the same argument with the axes renamed.

### Step 2: a vertically simple region

Assume first that $D$ is **vertically simple**: it lies over a region $U$ of the $xy$-plane (its "shadow") between a bottom surface and a top surface,

$$
D = \{(x, y, z) : (x, y) \in U,\; z_1(x, y) \le z \le z_2(x, y)\} .
$$

Vertical sides are allowed (a cylinder is vertically simple). Mattuck phrases the condition as: each vertical line through the interior of $U$ meets $S$ exactly twice.

<!-- visual:f18-4 -->

Panel (a) of the figure shows such a region: top surface $z = z_2(x, y)$ with outward normal pointing up, bottom surface $z = z_1(x, y)$ with outward normal pointing down, vertical side wall, and the shadow $U$ in the $xy$-plane.

### Step 3: the triple integral

Integrate in the order $dz$ first, exactly as in Chapter 16: fix $(x, y)$ in $U$, go up the vertical segment from $z_1$ to $z_2$, then integrate over $U$:

$$
\iiint_D R_z\,dV = \iint_U\Big(\int_{z_1(x, y)}^{z_2(x, y)}\frac{\partial R}{\partial z}\,dz\Big)dx\,dy = \iint_U\Big[R\big(x, y, z_2(x, y)\big) - R\big(x, y, z_1(x, y)\big)\Big]dx\,dy .
$$

The inner step is the fundamental theorem of calculus in the variable $z$: integrating a $z$-derivative in $z$ gives back the function evaluated at the endpoints.

### Step 4: the flux, piece by piece

The surface $S$ consists of the top, the bottom and (possibly) the vertical sides. Take the field $R\,\mathbf{k} = \langle 0, 0, R\rangle$.

**Top.** It is the graph $z = z_2(x, y)$, and its outward normal points up. Chapter 17 gives $\mathbf{n}\,dS = \langle -z_{2,x}, -z_{2,y}, 1\rangle\,dx\,dy$ for the upward orientation of a graph. Dotting with $\langle 0, 0, R\rangle$ kills the first two components:

$$
\iint_{\text{top}} R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iint_U R\big(x, y, z_2(x, y)\big)\,dx\,dy .
$$

We substituted $z = z_2(x, y)$ because on the top surface that is what $z$ is, and the range of $(x, y)$ is the shadow $U$.

**Bottom.** It is the graph $z = z_1(x, y)$, but here the outward normal points *down*, so $\mathbf{n}\,dS$ is the opposite of the upward formula: $\langle z_{1,x}, z_{1,y}, -1\rangle\,dx\,dy$. Hence

$$
\iint_{\text{bottom}} R\,\mathbf{k}\cdot\mathbf{n}\,dS = -\iint_U R\big(x, y, z_1(x, y)\big)\,dx\,dy .
$$

**Sides.** On a vertical wall the normal is horizontal, so $\mathbf{k}\cdot\mathbf{n} = 0$: the vertical field $R\,\mathbf{k}$ is tangent to the wall and nothing passes through. The flux through the sides is $0$, with no calculation. This is the main reason for treating one component at a time.

Adding top, bottom and sides,

$$
\iint_S R\,\mathbf{k}\cdot\mathbf{n}\,dS = \iint_U\Big[R(x, y, z_2) - R(x, y, z_1)\Big]dx\,dy ,
$$

which is exactly the result of Step 3. The third identity is proved for vertically simple regions.

### Step 5: general regions, by cutting

If $D$ is not vertically simple, cut it into pieces $D_1, \ldots, D_m$ that are. Lecture 29 uses a solid doughnut (a bagel) as the example and slices it with vertical cuts, "not very convenient for eating", into four pieces, each with a well-defined top and bottom. To picture it, stand the doughnut on its edge like a wheel: a vertical line through the hole meets the surface four times, so the solid is not vertically simple. In the lecturer's cross-section drawing, two vertical cuts at the sides of the hole leave a left piece, a right piece, and an upper and a lower arch, four pieces. (The lecturer first said five pieces; a student corrected him to four, and he joked that there are "three kinds of mathematicians: those who know how to count, and those who don't".) A caution for the full three-dimensional solid: away from the middle cross-section the tube is thinner, and a vertical line that passes just inside the cut near the edge of the tube can still cross the left or right piece twice, once in its upper part and once in its lower part. The cuts of the drawing are therefore a picture of the idea, not a complete recipe. A single extra horizontal cut along the plane $z = 0$ (through the centre of the wheel) does give simple pieces: the upper half of the doughnut has, over every point $(x, y)$ of its shadow, one vertical segment, and so does the lower half. Any finite family of cuts will do, because the argument below does not care how the cuts are made.

Apply the result to each piece and add. The triple integrals add up to the triple integral over $D$. The surface integrals add up to the flux through the original surface $S$ *plus* the fluxes through the new cut surfaces. But each cut surface is a face of exactly two pieces, and the outward normals of those two pieces on the shared face are opposite. So each cut is counted twice with opposite signs, and the two contributions cancel. What remains is the flux through $S$. (For the $\mathbf{k}$-component with vertical cuts the cut contributions are even zero individually, because a vertical wall has $\mathbf{k}\cdot\mathbf{n} = 0$, as the lecturer notes; for a horizontal cut such as $z = 0$ they are not zero, but the two pieces have opposite normals there and the contributions still cancel. The cancellation argument works for any cut.)

Panel (b) of the proof figure above is the lecturer's cross-section picture: the doughnut cut by two vertical planes, with the pair of opposite normals on one cut. As explained above, it illustrates the cancellation of the cut faces; a complete cutting of the three-dimensional solid needs the additional horizontal cut.

### Step 6: the other components

The same argument with $x$ in place of $z$ (cutting into pieces that are simple in the $x$ direction, with shadows in the $yz$-plane) proves $\iint_S P\,\mathbf{i}\cdot\mathbf{n}\,dS = \iiint_D P_x\,dV$, and likewise for $Q$. Adding the three identities gives the divergence theorem. ∎

> **Key idea: the proof in one sentence**
>
> For the vertical part of the field, the triple integral of $R_z$ collapses by the fundamental theorem of calculus to "$R$ on top minus $R$ on bottom", and the flux of $R\,\mathbf{k}$ is exactly "$R$ on top (normal up) minus $R$ on bottom (normal down)", with nothing through vertical walls.

### A numerical check of Steps 3 and 4

Take the solid $D$ of Example 18.7, under $z = 4 - x^2 - y^2$ and above $z = 0$, with shadow the disk $r \le 2$, and the field $R\,\mathbf{k}$ with $R = z^2$.

Triple integral: $R_z = 2z$, and integrating in $z$ first gives $\int_0^{4 - r^2}2z\,dz = (4 - r^2)^2$, so

$$
\iiint_D 2z\,dV = \int_0^{2\pi}\!\!\int_0^2 (4 - r^2)^2\,r\,dr\,d\theta = 2\pi\Big[-\frac{(4 - r^2)^3}{6}\Big]_0^2 = 2\pi\cdot\frac{64}{6} = \frac{64\pi}{3} .
$$

Flux: on the top, $R = (4 - r^2)^2$, contributing $\iint_U (4 - r^2)^2\,dA = 64\pi/3$; on the bottom $z = 0$, so $R = 0$ and the contribution is $0$; there are no side walls. Total $64\pi/3 \approx 67.0$. The two sides agree, and you can see that the proof is not a trick: the two computations are *literally the same integral*.

### What the proof assumes

- **Continuity of the derivatives.** Step 3 uses the fundamental theorem of calculus for $R_z$ along each vertical segment, which needs $R_z$ continuous there. This is why a field with a singular point inside $D$ is excluded (Section 18.6).
- **Piecewise smooth surfaces.** Top and bottom are graphs with continuous partial derivatives; edges and corners, as on a cube or a cylinder, are allowed because they have zero area.
- **Cuttable regions.** We assumed $D$ can be cut into finitely many pieces that are simple in each direction. Mattuck's notes say this can "usually" be done; every region in this course can be. Proving the theorem for completely general regions requires more advanced tools and is beyond 18.02.

## 18.8 The diffusion equation

### The problem

Drop some ink into a glass of still water, or release smoke into a closed room with no draughts. The ink spreads out, *diffuses*, until it fills the glass evenly. How exactly does the concentration change from moment to moment? Lecture 29 ends by answering that question, and the answer shows why the divergence theorem matters far beyond computing flux integrals: it turns a conservation law, which is a statement about regions, into a **partial differential equation**, which is a statement about points.

The unknown is the **concentration** $u(x, y, z, t)$: the amount of substance per unit volume at the point $(x, y, z)$ at time $t$. A partial differential equation (PDE) is an equation relating the partial derivatives of an unknown function of several variables. The one we want relates the rate of change $\partial u/\partial t$ at a point to how $u$ varies in space near that point. We assume, as the lecturer stresses, that the medium itself is *not moving*: stirring the water would mix the ink much faster, by a different mechanism.

The derivation has two ingredients, one from physics and one from mathematics. Let $\mathbf{F}$ be the **flow** of the substance: at each point, the vector whose direction is the direction the substance is moving and whose magnitude is the amount crossing a unit area perpendicular to it per unit time.

### Ingredient 1 (physics): flow runs down the concentration gradient

Physics, and common sense, says the substance moves from high concentration toward low concentration. The direction in which $u$ decreases fastest is $-\nabla u$ (Chapter 8). The simplest assumption about the size of the flow is that it is proportional to how steep the concentration differences are. So

$$
\mathbf{F} = -k\,\nabla u ,
$$

with a constant $k > 0$, the **diffusion coefficient**, which depends on the substance and the medium. The lecturer leaves the justification to physics classes (it comes from molecules moving at random); in physics it is called Fick's law, and for heat flow Fourier's law. We accept it as the model.

### Ingredient 2 (mathematics): conservation plus the divergence theorem

Take any fixed region $D$ with boundary surface $S$. The total amount of substance inside $D$ at time $t$ is $\iiint_D u\,dV$. If nothing is created or destroyed inside $D$ (no ink is being added there), the only way this amount can change is by flow through $S$. The flux $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS$ is the amount *leaving* per unit time, so

$$
\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = -\frac{d}{dt}\iiint_D u\,dV .
$$

The minus sign is there because outflow makes the amount decrease. Now apply the divergence theorem to the left side:

$$
\iiint_D\operatorname{div}\mathbf{F}\,dV = -\frac{d}{dt}\iiint_D u\,dV .
$$

On the right we may move the time derivative inside the integral:

$$
\frac{d}{dt}\iiint_D u\,dV = \iiint_D\frac{\partial u}{\partial t}\,dV .
$$

The lecturer's justification is to think of the integral as a Riemann sum $\sum_i u(x_i, y_i, z_i, t)\,\Delta V_i$ over small boxes: the derivative of a sum is the sum of the derivatives. This works because $D$ is fixed and $t$ is not one of the variables of integration. (A rigorous version needs $\partial u/\partial t$ to be continuous, which we assume.) Therefore

$$
\iiint_D\operatorname{div}\mathbf{F}\,dV = \iiint_D\Big(-\frac{\partial u}{\partial t}\Big)dV \quad\text{for every region } D .
$$

### From every region to every point

Two continuous functions whose integrals agree over *every* region must be equal at every point. Here is the argument from the lecture, phrased with averages. Divide both sides by the volume of $D$: the average of $\operatorname{div}\mathbf{F}$ over $D$ equals the average of $-\partial u/\partial t$ over $D$. Now let $D$ be a tiny ball around a point $P_0$. The average of a continuous function over a tiny ball is close to its value at the centre, and becomes exactly that value in the limit as the ball shrinks. So

$$
\operatorname{div}\mathbf{F} = -\frac{\partial u}{\partial t} \quad\text{at every point.}
$$

This is the local form of conservation, often called the **continuity equation**. It sharpens the source-rate interpretation of Section 18.4: where the flow diverges (positive divergence), the concentration falls.

### The equation

Combine the two ingredients. With $\mathbf{F} = -k\nabla u$,

$$
\frac{\partial u}{\partial t} = -\operatorname{div}\mathbf{F} = -\nabla\cdot(-k\nabla u) = k\,\nabla\cdot\nabla u = k\,\nabla^2 u .
$$

> **The diffusion equation (heat equation)**
>
> $\dfrac{\partial u}{\partial t} = k\,\nabla^2 u = k\Big(\dfrac{\partial^2 u}{\partial x^2} + \dfrac{\partial^2 u}{\partial y^2} + \dfrac{\partial^2 u}{\partial z^2}\Big).$

Lecture 30 opens by summarising exactly this: the physics gives $\mathbf{F}$ proportional to $-\nabla u$, the divergence theorem gives $\operatorname{div}\mathbf{F} = -\partial u/\partial t$, and together they give $\partial u/\partial t = k\nabla^2 u$.

The same equation is called the **heat equation** when $u$ is temperature in a medium at rest (a still fluid or a solid): heat flows from warmer to colder parts at a rate proportional to $-\nabla u$, and conservation of energy plays the role of conservation of substance. (For a solid with uniform properties, the constant $k$ is then the conductivity divided by the density times the specific heat, because the energy stored per unit volume is that product times $u$.) The lecturer's example is a metal bar with one end kept at oven temperature: the equation tells how quickly the other end warms up. That two different phenomena obey one equation reflects, he says, that both come from molecules moving and colliding.

Mattuck's notes on partial differential equations write the one- and two-dimensional versions as $w_{xx} = \tfrac{1}{a^2}w_t$ and $w_{xx} + w_{yy} = \tfrac{1}{a^2}w_t$, which is the same equation with $k = a^2$.

> **Worked example 18.9: checking solutions of the diffusion equation**
>
> (a) Let $u = e^{-3kt}\sin x\sin y\sin z$. Then $u_t = -3k\,u$. Each second partial gives back $-u$: $u_{xx} = -u$, $u_{yy} = -u$, $u_{zz} = -u$, so $\nabla^2 u = -3u$ and $k\nabla^2 u = -3k\,u = u_t$. It is a solution. The spatial pattern stays the same while its size decays; with $k = 0.5$ the factor after time $t = 2$ is $e^{-3} \approx 0.0498$, so the pattern has faded to 5% of its initial size.
>
> (b) Let $u = (4\pi kt)^{-3/2}e^{-\rho^2/(4kt)}$ for $t > 0$, where $\rho^2 = x^2 + y^2 + z^2$: a cloud of substance spreading from the origin. Take logarithms, $\ln u = -\tfrac32\ln(4\pi kt) - \rho^2/(4kt)$, and differentiate in $t$:
>
> $u_t = u\Big(-\dfrac{3}{2t} + \dfrac{\rho^2}{4kt^2}\Big).$
>
> In space, $\nabla u = u\cdot\nabla\big(-\rho^2/(4kt)\big) = -\dfrac{u}{2kt}\langle x, y, z\rangle$. By the product rule of Section 18.5 with $\nabla\cdot\langle x, y, z\rangle = 3$:
>
> $\nabla^2 u = -\dfrac{1}{2kt}\Big(\nabla u\cdot\langle x, y, z\rangle + 3u\Big) = -\dfrac{1}{2kt}\Big(-\dfrac{u\rho^2}{2kt} + 3u\Big) = u\Big(\dfrac{\rho^2}{4k^2t^2} - \dfrac{3}{2kt}\Big).$
>
> Multiplying by $k$ gives exactly $u_t$. It is a solution. One can also check that $\iiint u\,dV$ over all of space equals $1$ for every $t > 0$: the cloud spreads, but the total amount is conserved.

### Seeing the budget: amount inside a ball versus flux out of it

For the spreading cloud of Example 18.9(b) everything can be computed in closed form, so we can watch the conservation law at work. Let $B$ be the ball of radius $r_0$ about the origin. With $s = r_0/(2\sqrt{kt})$, the amount inside is

$$
M(t) = \iiint_B u\,dV = \int_0^{r_0}u\cdot 4\pi\rho^2\,d\rho = \operatorname{erf}(s) - \frac{2s}{\sqrt{\pi}}e^{-s^2},
$$

where $\operatorname{erf}(s) = \tfrac{2}{\sqrt\pi}\int_0^s e^{-w^2}dw$ is the error function. The outward flux of $\mathbf{F} = -k\nabla u$ through the sphere $\rho = r_0$ is, since $\mathbf{F}\cdot\mathbf{n} = -k\,\partial u/\partial\rho = \tfrac{r_0}{2t}u$ is constant on the sphere,

$$
\Phi(t) = \frac{r_0}{2t}\,u(r_0, t)\cdot 4\pi r_0^2 = \frac{2\pi r_0^3}{t}\,u(r_0, t).
$$

The conservation law predicts $\Phi = -dM/dt$. With $k = 1$, $t = 1$, $r_0 = 2$ (so $s = 1$): $M = \operatorname{erf}(1) - \tfrac{2}{\sqrt\pi}e^{-1} \approx 0.8427 - 0.4151 = 0.4276$, and $\Phi = \tfrac{2}{\sqrt\pi}e^{-1} \approx 0.4151$, while differentiating $M$ gives $dM/dt = -\tfrac{2s^3}{\sqrt\pi\,t}e^{-s^2} \approx -0.4151$. They match.

<!-- visual:i18-2 -->

The interactive plots the concentration profile $u(\rho, t)$ and shades the ball of radius $r_0$. Move the time and radius sliders. The readouts show the amount inside the ball, the outward flux through its surface, and the rate of change of the amount; the last two are always equal and opposite. Notice that for a small ball the amount inside is decreasing at all times, while for a large ball early on almost nothing leaves, because the cloud has not yet reached the boundary.

### Steady states: Laplace's and Poisson's equations

If the concentration or temperature has settled down and no longer changes in time, then $\partial u/\partial t = 0$ and the diffusion equation becomes **Laplace's equation**

$$
\nabla^2 u = u_{xx} + u_{yy} + u_{zz} = 0 .
$$

Mattuck's notes on partial differential equations list where it appears: the steady-state temperature inside a solid body whose surface temperature is held fixed; the gravitational potential in any region free of mass; and the electrostatic potential in any region free of charge. "We live our lives surrounded by its solutions," the notes remark. If steady heat sources and sinks are present, the steady temperature satisfies **Poisson's equation** $\nabla^2 u = f(x, y, z)$, with $f$ determined by the sources. The same notes contrast the diffusion equation with the **wave equation** $u_{xx} + u_{yy} + u_{zz} = \tfrac{1}{c^2}u_{tt}$: the only change is a second time derivative instead of a first, but it gives "an entirely different character", oscillation instead of smoothing.

## 18.9 Harmonic functions and their averages

### Harmonic functions

A function $u(x, y, z)$ with continuous second partial derivatives is called **harmonic** if $\nabla^2 u = 0$. Steady-state temperatures with no sources are harmonic, as are potentials in empty space. Examples: every linear function $ax + by + cz + d$; $x^2 - y^2$; $xy$; $x^2 + y^2 - 2z^2$; and $1/\rho$ away from the origin (Exercise 9 shows $\nabla(1/\rho)$ has zero divergence, which is the same statement). By contrast $x^2 + y^2 + z^2$ is not harmonic: its Laplacian is $6$.

The divergence theorem gives harmonic functions a remarkable property, worked out step by step in the course's problem "Harmonic Functions and Averages" (Session 87).

> **Theorem 18.4 (mean value property)**
>
> If $u$ is harmonic in a region containing the solid ball of radius $R$ centred at a point $P_0$, then the average value of $u$ over the sphere of radius $R$ centred at $P_0$ equals $u(P_0)$.

**Proof.** Move the origin to $P_0$. Let $S_R$ be the sphere of radius $R$ and $A(R)$ the average of $u$ over it:

$$
A(R) = \frac{1}{4\pi R^2}\iint_{S_R}u\,dS .
$$

*Step 1: write it in spherical coordinates.* On $S_R$, $(x, y, z) = (R\sin\phi\cos\theta, R\sin\phi\sin\theta, R\cos\phi)$ and $dS = R^2\sin\phi\,d\phi\,d\theta$. The $R^2$ cancels the $R^2$ in front:

$$
A(R) = \frac{1}{4\pi}\int_0^{2\pi}\!\!\int_0^{\pi}u(R\sin\phi\cos\theta, R\sin\phi\sin\theta, R\cos\phi)\,\sin\phi\,d\phi\,d\theta .
$$

The point of this step is that $R$ now appears only inside $u$; the limits do not depend on $R$.

*Step 2: differentiate in $R$.* Differentiate under the integral sign (legal because $u$ has continuous derivatives and the limits are fixed). By the chain rule, $\frac{d}{dR}u(R\sin\phi\cos\theta, \ldots) = u_x\sin\phi\cos\theta + u_y\sin\phi\sin\theta + u_z\cos\phi$. So

$$
\frac{dA}{dR} = \frac{1}{4\pi}\int_0^{2\pi}\!\!\int_0^{\pi}\big(u_x\sin\phi\cos\theta + u_y\sin\phi\sin\theta + u_z\cos\phi\big)\sin\phi\,d\phi\,d\theta .
$$

*Step 3: recognise a flux.* On the sphere the outward unit normal is $\mathbf{n} = \langle\sin\phi\cos\theta, \sin\phi\sin\theta, \cos\phi\rangle$, so the integrand is $\nabla u\cdot\mathbf{n}\,\sin\phi$. Since $\sin\phi\,d\phi\,d\theta = dS/R^2$,

$$
\frac{dA}{dR} = \frac{1}{4\pi R^2}\iint_{S_R}\nabla u\cdot\mathbf{n}\,dS .
$$

*Step 4: apply the divergence theorem* to the field $\nabla u$ on the ball $B_R$:

$$
\frac{dA}{dR} = \frac{1}{4\pi R^2}\iiint_{B_R}\nabla\cdot\nabla u\,dV = \frac{1}{4\pi R^2}\iiint_{B_R}\nabla^2 u\,dV = 0 ,
$$

because $u$ is harmonic.

*Step 5: let the sphere shrink.* So $A(R)$ is constant in $R$. For a very small sphere, every point of the sphere is close to the centre, and by continuity the average is close to $u(0, 0, 0)$; as $R \to 0$, $A(R) \to u(0, 0, 0)$. A constant function with this limit must equal it, so $A(R) = u(0, 0, 0)$ for every $R$. ∎

Steps 1 to 4 did not use harmonicity until the last equality, so for *any* smooth $u$ they give the useful formula

$$
\frac{dA}{dR} = \frac{1}{4\pi R^2}\iiint_{B_R}\nabla^2 u\,dV .
$$

If $\nabla^2 u > 0$ the spherical averages grow with $R$; if $\nabla^2 u < 0$ they shrink.

> **Worked example 18.10: averages over spheres, with and without harmonicity**
>
> We need one fact about the sphere $S_R$ centred at the origin: $\iint_{S_R}x^2\,dS = \iint_{S_R}y^2\,dS = \iint_{S_R}z^2\,dS$ by symmetry, and the three add up to $\iint_{S_R}R^2\,dS = R^2\cdot 4\pi R^2$, so each equals $\tfrac43\pi R^4$.
>
> (a) Not harmonic: $u = x^2 + y^2 + z^2$. On $S_R$, $u = R^2$, so the average is $A(R) = R^2$, which is not $u(0, 0, 0) = 0$. Check the formula: $\nabla^2 u = 6$, so $\dfrac{dA}{dR} = \dfrac{6\cdot\tfrac43\pi R^3}{4\pi R^2} = 2R$, which is indeed the derivative of $R^2$.
>
> (b) Harmonic: $u = x^2 + y^2 - 2z^2 + 3$, with $\nabla^2 u = 2 + 2 - 4 = 0$. The average over $S_R$ is
>
> $\dfrac{1}{4\pi R^2}\Big(\tfrac43\pi R^4 + \tfrac43\pi R^4 - 2\cdot\tfrac43\pi R^4 + 3\cdot 4\pi R^2\Big) = \dfrac{12\pi R^2}{4\pi R^2} = 3 = u(0, 0, 0)$,
>
> for every $R$, as the theorem promises.

### A consequence: no hot spots

Beyond the course: the mean value property has an important corollary. A harmonic function cannot have a strict local maximum (or minimum) at an interior point $P_0$, because then the values on a small sphere around $P_0$ would all be less than $u(P_0)$, and so would their average, contradicting $A = u(P_0)$. Physically: a steady temperature distribution with no heat sources cannot have a hot spot in the interior of a body; the hottest and coldest points are on the boundary. A related statement, that a harmonic function is completely determined inside $S$ by its values on $S$, is Exercise 13.

<!-- visual:f18-5 -->

The figure shows the harmonic function $u = x^2 + y^2 - 2z^2 + 3$ on a sphere of radius 1 about the origin, coloured by value: warmer near the "equator" (where $x^2 + y^2$ is large) and cooler near the poles. The values range from $1$ at the poles to $4$ on the equator, yet their average over the sphere is exactly $3$, the value at the centre.

## 18.10 Exercises

1. **(Concept)** Which of these are closed surfaces in the sense of Section 18.3? (a) the sphere $x^2 + y^2 + z^2 = 9$; (b) its upper half $z \ge 0$; (c) the surface of the cube $0 \le x, y, z \le 1$; (d) the infinite cylinder $x^2 + y^2 = 1$; (e) the side of the cylinder $x^2 + y^2 = 1$, $0 \le z \le 2$, together with its top and bottom disks; (f) a torus. For the cube, give the outward unit normal at the points $(\tfrac12, \tfrac12, 0)$ and $(1, 0.3, 0.6)$.
2. **(Computation)** (Adapted from Problems 6C-1 and 6C-2 of the supplementary problems.) Compute the divergence of (a) $\langle xy^2, yz^2, zx^2\rangle$; (b) $\langle e^x\sin y, e^x\cos y, z\rangle$; (c) $\langle yz, xz, xy\rangle$; (d) $\langle x, y, z\rangle/\rho$, using the radial formula of Section 18.2.
3. **(Computation)** (Adapted from Problem 6C-3.) Verify the divergence theorem for $\mathbf{F} = \langle x, y, z\rangle$ and the closed surface formed by the upper hemisphere of radius $2$ centred at the origin together with the disk of radius $2$ in the $xy$-plane.
4. **(Computation)** (Adapted from Problem 6C-5.) Use the divergence theorem to find the outward flux of $\mathbf{F} = \langle 2x + y^2, z^3, xy\rangle$ through the surface of the tetrahedron with vertices $(0, 0, 0)$, $(2, 0, 0)$, $(0, 2, 0)$, $(0, 0, 2)$.
5. **(Computation)** (Adapted from Problem 6C-7.) Verify the divergence theorem for $\mathbf{F} = \langle x^2, xy, z\rangle$ and the closed surface of the solid cylinder $x^2 + y^2 \le 1$, $0 \le z \le 1$, computing the flux through the side, top and bottom separately.
6. **(Computation and concept)** (Adapted from Problem 6C-6.) Let $S$ be the closed surface formed by the cone $z = \sqrt{x^2 + y^2}$ below and the disk $x^2 + y^2 \le 4$ in the plane $z = 2$ above. Find the outward flux of $\mathbf{F} = \langle x, y, z\rangle$ through $S$ in two ways, and explain geometrically why the cone contributes nothing.
7. **(Computation)** (Adapted from Mattuck's notes V10.1, Example 3, and Problems: Divergence Theorem.) Let $S$ be the part of the paraboloid $z = 4 - x^2 - y^2$ with $z \ge 0$, oriented upward, and $\mathbf{F} = \langle yz, xz, x^2 + y^2\rangle$. Show that $\operatorname{div}\mathbf{F} = 0$ and use this to find the flux of $\mathbf{F}$ through $S$ by integrating over a flat disk instead.
8. **(Computation)** (Adapted from Recitation 59.) Let $S$ be the half of the sphere of radius $3$ centred at the origin with $y \ge 0$, oriented away from the origin, and $\mathbf{F} = \langle xz, y, z^2\rangle$. Use the divergence theorem to find the flux of $\mathbf{F}$ through $S$.
9. **(Proof and computation)** (Adapted from Problem Set 11, Problem 4.) Let $f = 1/\rho$. (a) Compute $\mathbf{F} = \nabla f$ and show $\operatorname{div}\mathbf{F} = 0$ away from the origin. (b) Find the outward flux of $\mathbf{F}$ through the sphere of radius $a$ centred at the origin, and explain why this does not contradict the divergence theorem. (c) Use the extended divergence theorem to show that the flux of $\mathbf{F}$ out of *any* closed surface surrounding the origin is $-4\pi$.
10. **(Computation)** Let $\mathbf{F} = \langle x, y, z\rangle/\rho^3$. Find the outward flux of $\mathbf{F}$ through (a) the ellipsoid $x^2/4 + y^2 + z^2/9 = 1$; (b) the sphere $(x - 3)^2 + y^2 + z^2 = 4$; (c) the sphere $(x - 1)^2 + y^2 + z^2 = 4$. No surface integral should be computed.
11. **(Concept)** (Adapted from Problem 6C-8.) Suppose $\operatorname{div}\mathbf{F} = 0$ everywhere, and let $S_1$ and $S_2$ be the upper and lower hemispheres of the unit sphere, both oriented with the normal pointing "up" (positive $\mathbf{k}$-component). (a) Show that the flux of $\mathbf{F}$ through $S_1$ equals the flux through $S_2$, and interpret this physically. (b) State the generalization to any two surfaces with a common boundary curve.
12. **(Proof)** (a) Use the product rule of Section 18.5 and $\nabla(\rho^n) = n\rho^{n-2}\langle x, y, z\rangle$ to reprove $\operatorname{div}\big(\rho^n\langle x, y, z\rangle\big) = (n + 3)\rho^n$. (b) More generally, show that $\operatorname{div}\big(f(\rho)\langle x, y, z\rangle\big) = 3f(\rho) + \rho f'(\rho)$ for any differentiable $f$. (c) Find all such radial fields with zero divergence away from the origin.
13. **(Proof)** (Adapted from Problem 6H-8 of the supplementary problems.) (a) Using $\nabla\cdot(\phi\nabla\phi) = |\nabla\phi|^2 + \phi\nabla^2\phi$, prove: if $\phi$ is harmonic in the interior $D$ of a closed surface $S$ and $\phi = 0$ on $S$, then $\phi = 0$ throughout $D$. (b) Deduce that a harmonic function in $D$ is completely determined by its values on $S$.
14. **(Proof and computation)** (Adapted from Problem Set 11, Problem 5.) Suppose the closed surface $S$ is a level surface $f(x, y, z) = c$ of a smooth function $f$, with interior $G$, and $\nabla f \ne \mathbf{0}$ on $S$. (a) Show that $\iint_S|\nabla f|\,dS = \pm\iiint_G\nabla^2 f\,dV$, and say when the sign is $+$. (b) Check the formula for $f = x^2 + y^2 + z^2$ and the sphere of radius $a$.
15. **(Application)** (a) Show that $u = e^{-12kt}\sin 2x\sin 2y\sin 2z$ solves the diffusion equation $u_t = k\nabla^2 u$. (b) For the spreading cloud $u = (4\pi kt)^{-3/2}e^{-\rho^2/(4kt)}$ of Example 18.9(b) with $k = 1$, compute at $t = 1$ the amount $M$ inside the unit ball, the outward flux $\Phi$ of $-\nabla u$ through the unit sphere, and $dM/dt$, and check that $\Phi = -dM/dt$.
16. **(Application)** A hollow metal sphere occupies $1 \le \rho \le 2$. Its inner surface is held at $100$ degrees and its outer surface at $20$ degrees, and the temperature inside the metal has reached a steady state of the form $T = A + B/\rho$. (a) Explain why this $T$ satisfies Laplace's equation. (b) Find $A$ and $B$, and $T$ at $\rho = 1.5$. (c) With heat flow $\mathbf{F} = -K\nabla T$ ($K$ the conductivity), compute the outward heat flux through the sphere of radius $\rho$ for $1 \le \rho \le 2$, and use the extended divergence theorem to explain why it does not depend on $\rho$.
17. **(Computation and concept)** (Adapted from Problems: Harmonic Functions and Averages.) (a) Show that $u = x^2 - y^2 + 2xz + 5$ is harmonic. (b) Without integrating, find its average over the sphere of radius $R$ centred at the origin, and over the unit sphere centred at $(1, 1, 1)$. (c) Confirm the first answer directly using the symmetry facts of Example 18.10. (d) For the non-harmonic $v = z^2$, find the average over the sphere of radius $R$ centred at the origin, and check it against the formula for $dA/dR$ of Section 18.9.

### Solutions

> **Solution 18.1**
>
> (a) Closed: it encloses the solid ball. (b) Not closed: it has an edge, the circle $x^2 + y^2 = 9$, $z = 0$, and encloses nothing on its own. (c) Closed: it encloses the solid cube; corners and edges are allowed. (d) Not closed: it is infinite and encloses no finite region. (e) Closed: side, top and bottom together enclose the solid cylinder. (f) Closed: it encloses the solid doughnut.
>
> On the cube, $(\tfrac12, \tfrac12, 0)$ lies on the bottom face $z = 0$, where the outward normal is $-\mathbf{k} = \langle 0, 0, -1\rangle$. The point $(1, 0.3, 0.6)$ lies on the face $x = 1$, where the outward normal is $\mathbf{i} = \langle 1, 0, 0\rangle$.

> **Solution 18.2**
>
> (a) $P = xy^2$, so $P_x = y^2$; $Q = yz^2$, so $Q_y = z^2$; $R = zx^2$, so $R_z = x^2$. Hence $\operatorname{div}\mathbf{F} = x^2 + y^2 + z^2 = \rho^2$.
>
> (b) $P_x = e^x\sin y$, $Q_y = -e^x\sin y$, $R_z = 1$. The first two cancel: $\operatorname{div}\mathbf{F} = 1$.
>
> (c) $P = yz$ has no $x$, $Q = xz$ has no $y$, $R = xy$ has no $z$, so all three partials are $0$ and $\operatorname{div}\mathbf{F} = 0$.
>
> (d) $\langle x, y, z\rangle/\rho = \rho^{-1}\langle x, y, z\rangle$ is the radial family with $n = -1$, so $\operatorname{div}\mathbf{F} = (n + 3)\rho^n = 2\rho^{-1} = 2/\rho$ (away from the origin). Direct check of one term: $\partial_x(x/\rho) = (\rho - x\cdot x/\rho)/\rho^2 = (\rho^2 - x^2)/\rho^3$; adding the three terms gives $(3\rho^2 - \rho^2)/\rho^3 = 2/\rho$.

> **Solution 18.3**
>
> Flux through the hemisphere $H$ (outward = away from the origin): $\mathbf{n} = \langle x, y, z\rangle/2$, so $\mathbf{F}\cdot\mathbf{n} = \rho^2/2 = 4/2 = 2$, constant. The area of the hemisphere is $\tfrac12\cdot 4\pi\cdot 2^2 = 8\pi$, so the flux is $2\cdot 8\pi = 16\pi$.
>
> Flux through the disk: the outward normal of the half-ball is $-\mathbf{k}$ there, so $\mathbf{F}\cdot\mathbf{n} = -z = 0$ on the disk. Flux $0$.
>
> Total flux: $16\pi$.
>
> Triple integral: $\operatorname{div}\mathbf{F} = 3$, and the half-ball has volume $\tfrac12\cdot\tfrac43\pi\cdot 8 = \tfrac{16\pi}{3}$, so $\iiint 3\,dV = 16\pi$. The two sides agree.

> **Solution 18.4**
>
> $P = 2x + y^2$ gives $P_x = 2$; $Q = z^3$ gives $Q_y = 0$; $R = xy$ gives $R_z = 0$. So $\operatorname{div}\mathbf{F} = 2$, constant, and the flux is $2\cdot\mathrm{vol}(D)$.
>
> The tetrahedron is $x, y, z \ge 0$, $x + y + z \le 2$. Its volume is $\tfrac13\cdot(\text{base area})\cdot(\text{height}) = \tfrac13\cdot\tfrac12\cdot 2\cdot 2\cdot 2 = \tfrac43$.
>
> Flux $= 2\cdot\tfrac43 = \tfrac83$. A direct computation would need four surface integrals, one of them over the slanted face $x + y + z = 2$.

> **Solution 18.5**
>
> Side ($x^2 + y^2 = 1$, $0 \le z \le 1$): the outward normal is $\langle x, y, 0\rangle$, so $\mathbf{F}\cdot\mathbf{n} = x^3 + xy^2 = x(x^2 + y^2) = x$. With $x = \cos\theta$ and $dS = d\theta\,dz$ (radius 1): $\int_0^1\int_0^{2\pi}\cos\theta\,d\theta\,dz = 0$.
>
> Top ($z = 1$, $\mathbf{n} = \mathbf{k}$): $\mathbf{F}\cdot\mathbf{n} = z = 1$, so the flux is the area $\pi$.
>
> Bottom ($z = 0$, $\mathbf{n} = -\mathbf{k}$): $\mathbf{F}\cdot\mathbf{n} = -z = 0$. Flux $0$.
>
> Total: $0 + \pi + 0 = \pi$.
>
> Divergence: $2x + x + 1 = 3x + 1$. The integral of $3x$ over the cylinder is $0$ by symmetry ($x \to -x$ maps the cylinder to itself and changes the sign of $3x$), and the integral of $1$ is the volume $\pi\cdot 1^2\cdot 1 = \pi$. Total $\pi$. Verified.

> **Solution 18.6**
>
> Way 1 (divergence theorem). $\operatorname{div}\mathbf{F} = 3$ and the solid cone has radius 2 and height 2, so volume $\tfrac13\pi\cdot 4\cdot 2 = \tfrac{8\pi}{3}$. Flux $= 3\cdot\tfrac{8\pi}{3} = 8\pi$.
>
> Way 2 (directly). On the top disk $z = 2$ with $\mathbf{n} = \mathbf{k}$: $\mathbf{F}\cdot\mathbf{n} = z = 2$ and the area is $4\pi$, so the flux is $8\pi$. On the cone: the cone is made of rays from the origin (if $(x, y, z)$ is on it, so is $t(x, y, z)$ for $t > 0$). The vector $\langle x, y, z\rangle$ points along such a ray, so it is tangent to the cone, and $\mathbf{F}\cdot\mathbf{n} = 0$ there. Flux through the cone: $0$. Total $8\pi$, agreeing with Way 1.
>
> (Algebraic check: the outward normal of the cone is parallel to $\langle x, y, -z\rangle$, and $\langle x, y, z\rangle\cdot\langle x, y, -z\rangle = x^2 + y^2 - z^2 = 0$ on the cone.)

> **Solution 18.7**
>
> $\operatorname{div}\mathbf{F} = (yz)_x + (xz)_y + (x^2 + y^2)_z = 0 + 0 + 0 = 0$.
>
> Let $S'$ be the disk $x^2 + y^2 \le 4$ in the plane $z = 0$ and $D$ the solid between $S$ and $S'$. The outward normal of $D$ is upward on $S$ and $-\mathbf{k}$ on $S'$. The divergence theorem gives
>
> $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS + \iint_{S'}\mathbf{F}\cdot(-\mathbf{k})\,dS = 0$, so $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iint_{S'}\mathbf{F}\cdot\mathbf{k}\,dS$.
>
> On $S'$, $\mathbf{F}\cdot\mathbf{k} = x^2 + y^2 = r^2$. So the flux is $\int_0^{2\pi}\int_0^2 r^2\cdot r\,dr\,d\theta = 2\pi\cdot\tfrac{2^4}{4} = 8\pi$.

> **Solution 18.8**
>
> Close $S$ with the disk $S'$: $x^2 + z^2 \le 9$ in the plane $y = 0$. Together they bound the half-ball $D$ ($y \ge 0$). On $S'$ the outward normal of $D$ is $-\mathbf{j}$, and $\mathbf{F}\cdot(-\mathbf{j}) = -y = 0$ there. So the lid contributes $0$ and
>
> $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D\operatorname{div}\mathbf{F}\,dV$.
>
> $\operatorname{div}\mathbf{F} = (xz)_x + (y)_y + (z^2)_z = z + 1 + 2z = 1 + 3z$. The half-ball is symmetric under $z \to -z$, so $\iiint_D 3z\,dV = 0$. The remaining integral is the volume, $\tfrac12\cdot\tfrac43\pi\cdot 27 = 18\pi$.
>
> The flux is $18\pi$.

> **Solution 18.9**
>
> (a) $\partial_x(1/\rho) = -\rho^{-2}\cdot\rho_x = -\rho^{-2}\cdot x/\rho = -x/\rho^3$, and similarly for $y$, $z$. So $\mathbf{F} = -\langle x, y, z\rangle/\rho^3$. This is $-1$ times the field of Example 18.1(e), whose divergence is $0$ away from the origin; hence $\operatorname{div}\mathbf{F} = 0$ there.
>
> (b) On the sphere $\rho = a$, $\mathbf{n} = \langle x, y, z\rangle/a$ and $\mathbf{F} = -\langle x, y, z\rangle/a^3$, so $\mathbf{F}\cdot\mathbf{n} = -a^2/a^4 = -1/a^2$. Flux $= -\tfrac{1}{a^2}\cdot 4\pi a^2 = -4\pi$. This does not contradict the divergence theorem because $\mathbf{F}$ is not defined (let alone differentiable) at the origin, which lies inside the sphere; the hypothesis fails.
>
> (c) Let $S$ be a closed surface around the origin, and choose $a$ so small that the sphere $S_1$ of radius $a$ lies inside $S$. Let $D$ be the region between them. $\mathbf{F}$ is smooth on $D$ with zero divergence, so by Theorem 18.3, $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS - \iint_{S_1}\mathbf{F}\cdot\mathbf{n}\,dS = 0$. Hence the flux through $S$ equals the flux through $S_1$, which is $-4\pi$ by (b).

> **Solution 18.10**
>
> The flux is $4\pi$ if the surface encloses the origin and $0$ if it does not (Section 18.6).
>
> (a) The origin satisfies $0 + 0 + 0 < 1$, so it is inside the ellipsoid: flux $4\pi$.
>
> (b) The sphere has centre $(3, 0, 0)$ and radius $2$; the origin is at distance $3 > 2$, outside. The field is smooth on the solid ball, so the plain theorem applies with $\operatorname{div}\mathbf{F} = 0$: flux $0$.
>
> (c) Centre $(1, 0, 0)$, radius $2$; the origin is at distance $1 < 2$, inside: flux $4\pi$.

> **Solution 18.11**
>
> (a) Let $S_2'$ be $S_2$ with its normal reversed (pointing down). On the upper hemisphere "up" is outward from the unit ball, and on the lower hemisphere "down" is outward. So $S_1 \cup S_2'$ is the unit sphere with the outward normal, and the divergence theorem gives $\iint_{S_1}\mathbf{F}\cdot\mathbf{n}\,dS - \iint_{S_2}\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_{\text{ball}}0\,dV = 0$. So the two fluxes are equal. Physically: if $\mathbf{F}$ is the velocity of an incompressible fluid with no sources or sinks, whatever flows up through the lower hemisphere into the ball must flow up and out through the upper hemisphere.
>
> (b) If $\operatorname{div}\mathbf{F} = 0$ and $S_1$, $S_2$ are two surfaces with the same boundary curve that together form a closed surface, oriented compatibly (both "upward", or both inducing the same direction on the boundary curve), then the flux of $\mathbf{F}$ through $S_1$ equals the flux through $S_2$. The flux depends only on the boundary curve.

> **Solution 18.12**
>
> (a) By the chain rule, $\nabla(\rho^n) = n\rho^{n-1}\nabla\rho = n\rho^{n-1}\langle x, y, z\rangle/\rho = n\rho^{n-2}\langle x, y, z\rangle$. The product rule with $u = \rho^n$ and $\mathbf{F} = \langle x, y, z\rangle$ gives
>
> $\nabla\cdot(\rho^n\langle x, y, z\rangle) = n\rho^{n-2}\langle x, y, z\rangle\cdot\langle x, y, z\rangle + \rho^n\cdot 3 = n\rho^{n-2}\rho^2 + 3\rho^n = (n + 3)\rho^n$.
>
> (b) In the same way $\nabla f(\rho) = f'(\rho)\langle x, y, z\rangle/\rho$, so $\nabla\cdot(f(\rho)\langle x, y, z\rangle) = f'(\rho)\rho^2/\rho + 3f(\rho) = \rho f'(\rho) + 3f(\rho)$.
>
> (c) Zero divergence means $\rho f'(\rho) + 3f(\rho) = 0$. Multiply by $\rho^2$: $\rho^3 f'(\rho) + 3\rho^2 f(\rho) = \big(\rho^3 f(\rho)\big)' = 0$, so $\rho^3 f$ is a constant $C$ on any interval of $\rho > 0$, and $f = C\rho^{-3}$ (with $C = 0$ giving the zero field). The only divergence-free radial fields of this form are the multiples $C\langle x, y, z\rangle/\rho^3$ of the inverse-square field.

> **Solution 18.13**
>
> (a) The identity is the product rule with $u = \phi$ and $\mathbf{F} = \nabla\phi$: $\nabla\cdot(\phi\nabla\phi) = \nabla\phi\cdot\nabla\phi + \phi\,\nabla\cdot\nabla\phi = |\nabla\phi|^2 + \phi\nabla^2\phi$. Apply the divergence theorem to the field $\phi\nabla\phi$ on $D$:
>
> $\iint_S\phi\,\nabla\phi\cdot\mathbf{n}\,dS = \iiint_D\big(|\nabla\phi|^2 + \phi\nabla^2\phi\big)dV$.
>
> On $S$, $\phi = 0$, so the left side is $0$. In $D$, $\nabla^2\phi = 0$. So $\iiint_D|\nabla\phi|^2\,dV = 0$. The integrand is continuous and never negative; if it were positive at some point it would be positive on a small ball around it and the integral would be positive. So $\nabla\phi = \mathbf{0}$ throughout $D$, which makes $\phi$ constant on $D$ (it is connected). Since $\phi = 0$ on $S$, which is part of $D$, the constant is $0$.
>
> (b) If $u_1$ and $u_2$ are harmonic in $D$ with the same values on $S$, then $\phi = u_1 - u_2$ is harmonic (the Laplacian is linear) and vanishes on $S$. By (a), $\phi = 0$, so $u_1 = u_2$.

> **Solution 18.14**
>
> (a) $\nabla f$ is perpendicular to the level surface $f = c$ (Chapter 8), so it is parallel to the outward normal $\mathbf{n}$: either $\nabla f = |\nabla f|\,\mathbf{n}$ (if $\nabla f$ points outward) or $\nabla f = -|\nabla f|\,\mathbf{n}$ (if it points inward). Since $\nabla f \ne \mathbf{0}$ on the connected surface $S$, the same case holds all over $S$. So $\nabla f\cdot\mathbf{n} = \pm|\nabla f|$, and by the divergence theorem
>
> $\pm\iint_S|\nabla f|\,dS = \iint_S\nabla f\cdot\mathbf{n}\,dS = \iiint_G\nabla\cdot\nabla f\,dV = \iiint_G\nabla^2 f\,dV$.
>
> The sign is $+$ when $\nabla f$ points outward, that is, when $f$ increases as you leave $G$ (for example when $f < c$ inside).
>
> (b) $f = x^2 + y^2 + z^2$, $S$: $f = a^2$. $\nabla f = 2\langle x, y, z\rangle$ points outward, with $|\nabla f| = 2a$ on $S$. Left side: $2a\cdot 4\pi a^2 = 8\pi a^3$. Right side: $\nabla^2 f = 6$, so $6\cdot\tfrac43\pi a^3 = 8\pi a^3$. They agree, with the $+$ sign.

> **Solution 18.15**
>
> (a) $u_t = -12k\,u$. Each second partial: $\partial_x^2\sin 2x = -4\sin 2x$, so $u_{xx} = -4u$, and likewise $u_{yy} = u_{zz} = -4u$. Hence $\nabla^2 u = -12u$ and $k\nabla^2 u = -12k\,u = u_t$.
>
> (b) With $k = 1$, $t = 1$, $r_0 = 1$: $s = r_0/(2\sqrt{kt}) = \tfrac12$.
>
> Amount inside: $M = \operatorname{erf}(\tfrac12) - \tfrac{2\cdot\frac12}{\sqrt\pi}e^{-1/4} \approx 0.5205 - 0.4394 = 0.0811$.
>
> Flux: $u(1, 1) = (4\pi)^{-3/2}e^{-1/4}$, so $\Phi = \dfrac{2\pi\cdot 1^3}{1}(4\pi)^{-3/2}e^{-1/4} = \dfrac{2\pi}{8\pi^{3/2}}e^{-1/4} = \dfrac{e^{-1/4}}{4\sqrt\pi} \approx 0.1098$.
>
> Rate of change: $\dfrac{dM}{dt} = -\dfrac{2s^3}{\sqrt\pi\,t}e^{-s^2} = -\dfrac{2\cdot\frac18}{\sqrt\pi}e^{-1/4} = -\dfrac{e^{-1/4}}{4\sqrt\pi} \approx -0.1098$.
>
> Indeed $\Phi = -dM/dt$: the substance leaving the unit ball per unit time is exactly the rate at which the amount inside decreases.

> **Solution 18.16**
>
> (a) Constants are harmonic, and $1/\rho$ is harmonic away from the origin (Exercise 9(a): $\nabla(1/\rho)$ has zero divergence, so $\nabla^2(1/\rho) = 0$). By linearity $A + B/\rho$ is harmonic in the shell, which does not contain the origin. A steady temperature with no sources satisfies Laplace's equation, and this one does.
>
> (b) $T(1) = A + B = 100$ and $T(2) = A + B/2 = 20$. Subtracting, $B/2 = 80$, so $B = 160$ and $A = -60$. At $\rho = 1.5$: $T = -60 + 160/1.5 = -60 + 106.67 = 46.67$ degrees (exactly $140/3$).
>
> (c) $\nabla T = B\,\nabla(1/\rho) = -B\langle x, y, z\rangle/\rho^3$, so $\mathbf{F} = -K\nabla T = KB\langle x, y, z\rangle/\rho^3$, pointing outward (heat flows from the hot inside to the cold outside). On the sphere of radius $\rho$, $\mathbf{F}\cdot\mathbf{n} = KB/\rho^2$, so the outward flux is $\dfrac{KB}{\rho^2}\cdot 4\pi\rho^2 = 4\pi KB = 640\pi K$, the same for every $\rho$. Reason: for $1 \le \rho_1 < \rho_2 \le 2$, the region between the two spheres has $\operatorname{div}\mathbf{F} = -K\nabla^2 T = 0$, so by the extended divergence theorem the flux out through the outer sphere minus the flux out through the inner sphere is $0$. In a steady state no heat accumulates between the spheres.

> **Solution 18.17**
>
> (a) $u_{xx} = 2$, $u_{yy} = -2$, $u_{zz} = 0$ (the term $2xz$ has $\partial_x^2 = 0$ and $\partial_z^2 = 0$). Sum: $0$.
>
> (b) By the mean value property the average equals the value at the centre: $u(0, 0, 0) = 5$ for every $R$, and $u(1, 1, 1) = 1 - 1 + 2 + 5 = 7$ for the unit sphere about $(1, 1, 1)$. ($u$ is a polynomial, so it is harmonic everywhere and the theorem applies to any ball.)
>
> (c) On the sphere of radius $R$ about the origin, $\iint x^2\,dS = \iint y^2\,dS = \tfrac43\pi R^4$, so they cancel. $\iint xz\,dS = 0$, because the reflection $x \to -x$ maps the sphere to itself and changes the sign of $xz$. So $\iint u\,dS = 5\cdot 4\pi R^2$ and the average is $5$.
>
> (d) $\iint z^2\,dS = \tfrac43\pi R^4$, so the average of $v = z^2$ is $\tfrac{4\pi R^4/3}{4\pi R^2} = \tfrac{R^2}{3}$, not $v(0, 0, 0) = 0$. Formula check: $\nabla^2 v = 2$, so $\dfrac{dA}{dR} = \dfrac{2\cdot\frac43\pi R^3}{4\pi R^2} = \dfrac{2R}{3}$, which is the derivative of $R^2/3$.

## 18.11 Summary

The divergence theorem converts the flux out of a closed surface into a triple integral over the solid it encloses. Its integrand, the divergence $\operatorname{div}\mathbf{F} = \nabla\cdot\mathbf{F} = P_x + Q_y + R_z$, is the outward flux per unit volume at a point, the source rate of the flow. The theorem is Green's theorem in normal form moved up one dimension, and it is proved the same way: one component at a time, on regions that are simple in one direction, using the fundamental theorem of calculus along vertical lines, then cutting general regions into simple pieces whose shared faces cancel.

For computing, the theorem helps when the divergence is simpler than the field or the solid is easier to describe than its surface. Open surfaces are handled by adding a lid; singular points are handled by cutting them out with a small sphere and using the extended theorem, which is why the inverse-square field has flux $4\pi$ out of every surface around the origin and $0$ out of every other one. Combined with a physical law for the flow, the theorem produces partial differential equations: conservation plus $\mathbf{F} = -k\nabla u$ gives the diffusion (heat) equation $u_t = k\nabla^2 u$, whose steady states satisfy Laplace's equation. Harmonic functions, the solutions of Laplace's equation, equal their own average over every sphere.

- Statement: $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D\operatorname{div}\mathbf{F}\,dV$ for a closed surface $S$ with outward normal, interior $D$, and $\mathbf{F}$ continuously differentiable on all of $D$.
- Meaning: $\operatorname{div}\mathbf{F}(P_0) = \lim(\text{flux out of a small box})/(\text{volume})$; flux out of $S$ = source rate inside.
- Del: $\nabla f$ (gradient, a vector field), $\nabla\cdot\mathbf{F}$ (divergence, a function), $\nabla^2 u = \nabla\cdot\nabla u$ (Laplacian); product rule $\nabla\cdot(u\mathbf{F}) = \nabla u\cdot\mathbf{F} + u\nabla\cdot\mathbf{F}$.
- Closing off: flux through $S$ = triple integral minus flux through the lid, all normals outward from the solid.
- Extended theorem: on a region with holes, inner boundaries count with the normal pointing into the hole; $\langle x, y, z\rangle/\rho^3$ has flux $4\pi$ around the origin, $0$ otherwise.
- Diffusion: $\operatorname{div}\mathbf{F} = -u_t$ and $\mathbf{F} = -k\nabla u$ give $u_t = k\nabla^2 u$; steady state gives $\nabla^2 u = 0$.
- Harmonic functions: the average over any sphere equals the value at the centre.

Chapter 19 turns from flux to circulation: line integrals in space, the curl $\nabla\times\mathbf{F}$, and Stokes' theorem, the space version of Green's theorem in its tangential form.

## Sources

Course: MIT OpenCourseWare, 18.02SC Multivariable Calculus, Fall 2010, Denis Auroux, [https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Unit 4, Part B, Sessions 84 to 87 and Problem Set 11.

- Session 84: Divergence Theorem; Session 85: Physical Meaning of Flux; Del Notation; Session 86: Proof of the Divergence Theorem; Session 87: Diffusion Equation (OCW session pages).
- 18.02 Fall 2007, Lecture 29 video transcript: statement recalled, del notation, gradient versus divergence, incompressible flow and source rate, proof (one component, vertically simple regions, the cut doughnut), the diffusion equation and its derivation (Sections 18.2 to 18.5, 18.7, 18.8).
- 18.02 Fall 2007, Lecture 30 video transcript: opening summary of the derivation of the diffusion equation (Section 18.8).
- 18.02 Fall 2007, Lecture 23 video transcript: the interpretation of divergence in the plane, quoted in Section 18.4.
- A. Mattuck, notes V10.1 "The Divergence Theorem" (closed surfaces, definition, statement, source-rate interpretation, the small-box argument, Examples 1 to 3) and V10.2 "The Divergence Theorem" (proof, cutting into simple pieces).
- A. Mattuck, notes "Partial Differential Equations" (Laplace, Poisson, wave and heat/diffusion equations; steady states).
- Recitation 59 (flux through a hemisphere by closing off), Recitation 60 (flux and the divergence theorem through a cylinder), Recitation 61 (extended Gauss' theorem for the inverse-square field and a cube), Recitation 62 (del and the product rule): transcripts.
- Problems and solutions: Del Notation; Flux (verification on the unit cube, the operator $\mathbf{F}\cdot\nabla$); Divergence Theorem (paraboloid closed off by a disk); Harmonic Functions and Averages (the mean value property in four steps).
- Problem Set 11, Part I (supplementary problems 6C) and Part II, Problems 4 and 5, with solutions. Exercises 2 to 6 and 11 adapt supplementary problems 6C-1, 6C-2, 6C-3, 6C-5, 6C-6, 6C-7 and 6C-8; Exercise 13 adapts supplementary problem 6H-8; Exercises 9 and 14 adapt Problem Set 11, Part II, Problems 4 and 5; Exercise 8 adapts Recitation 59; Exercise 7 adapts Mattuck's Example 3; Exercise 17 adapts Problems: Harmonic Functions and Averages. Fields, regions and numbers are changed wherever the original has free choices (Exercise 9 keeps the course's field because its answer $-4\pi$ is the point), and all solutions are the author's.
- Supplementary (beyond the course): the names Fick's law and Fourier's law, the continuity equation, the maximum principle for harmonic functions, the error-function formula for the spreading cloud, and the remark on Gauss's law in electrostatics.
