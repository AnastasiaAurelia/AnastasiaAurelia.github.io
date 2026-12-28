## 19.1 Work around a loop in space

A force field pushes a particle around a closed loop of wire that winds through space. How much work does the field do in one trip? The same question comes up for swirling air around the eye of a storm, for water circulating in an eddy, and for the electric field driving current around a generator coil. In each case we want the *circulation* of a vector field around a closed curve in three dimensions.

In the plane, Chapter 14 gave a powerful answer. Green's theorem turned the work around a closed curve into a double integral of the curl over the region inside. In space a new difficulty appears straight away: a closed curve does not enclose a region in any obvious way. The unit circle in the $xy$-plane bounds the flat unit disk, but it also bounds the upper half of the unit sphere, a pointed cone, a paraboloid cap, and infinitely many other surfaces. Lecture 31 of 18.02 draws exactly these pictures: a half sphere, "a pointy thing", and the flat disk. Which surface should carry the double integral, and what should be integrated over it?

The answer is **Stokes' theorem**. It says that the work done by a field $\mathbf{F}$ around a closed curve $C$ equals the flux of a new field, the **curl** $\nabla\times\mathbf{F}$, through *any* surface $S$ whose boundary is $C$, provided the curve and the surface are oriented compatibly:

$$
\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS .
$$

To make sense of this sentence we need three things that are new in space: line integrals along space curves, the curl of a space vector field (a vector, not a number), and a rule tying the direction of travel along $C$ to the choice of normal on $S$. Once those are in place we can prove the theorem, see why the choice of surface does not matter, and answer the question that has followed us since Chapter 13: when does zero curl guarantee that a field is a gradient? In space the answer depends on the shape of the region, and the shape enters through a single question, "does every loop bound a surface?"

## 19.2 Line integrals in space

### Curves in space

A curve in space is described, as in Chapter 4, by a position vector depending on one parameter:

$$
\mathbf{r}(t) = \langle x(t),\, y(t),\, z(t)\rangle, \qquad t_0 \le t \le t_1 .
$$

As $t$ increases, the head of $\mathbf{r}(t)$ traces the curve $C$. Its velocity vector is $\mathbf{r}'(t) = \langle x'(t), y'(t), z'(t)\rangle$, and it is tangent to the curve. Mattuck's notes (V11) restrict attention to curves that are finite, connected and *piecewise smooth*: they can be cut into finitely many pieces, on each of which $\mathbf{r}(t)$ has a continuous derivative. A broken line made of segments is piecewise smooth; so is a helix; so is the boundary of a square.

A curve is **oriented** when one direction of travel along it has been chosen as positive. A parametrization orients a curve automatically: the positive direction is the direction of increasing $t$. A curve is **closed** if a point moving along it in the positive direction returns to where it started, so $\mathbf{r}(t_1) = \mathbf{r}(t_0)$. We write $\oint_C$ for integrals over closed curves, as in Chapter 12.

The unit tangent vector is $\mathbf{T} = \mathbf{r}'(t)/|\mathbf{r}'(t)|$ (defined where $\mathbf{r}'(t) \ne \mathbf{0}$), and the arclength element is $ds = |\mathbf{r}'(t)|\,dt$. Then $d\mathbf{r} = \mathbf{r}'(t)\,dt = \mathbf{T}\,ds$: a tiny displacement along the curve has length $ds$ and direction $\mathbf{T}$.

### Work as a line integral

Let $\mathbf{F} = \langle P, Q, R\rangle$ be a continuous vector field in space. The letters follow Lecture 30: $P$, $Q$, $R$ are the $x$-, $y$- and $z$-components, each a function of $(x, y, z)$. (Mattuck's notes call them $M$, $N$, $P$, which is worth knowing when you read them; the mathematics is the same.)

Chop the curve into many short pieces by points $A_0, A_1, \ldots, A_n$ along it (we avoid the letter $P$ for points, since $P$ is the first component of $\mathbf{F}$), and let $\Delta\mathbf{r}_k = \overrightarrow{A_{k-1}A_k}$ be the small displacement vectors. On a short piece the force is nearly constant, so the work done along it is approximately $\mathbf{F}(A_k)\cdot\Delta\mathbf{r}_k$, force times displacement in the sense of the dot product. The **line integral** of $\mathbf{F}$ along $C$ is the limit of the total:

$$
\int_C \mathbf{F}\cdot d\mathbf{r} = \lim_{n\to\infty} \sum_{k=1}^{n} \mathbf{F}(A_k)\cdot\Delta\mathbf{r}_k ,
$$

taken as the pieces shrink to zero length. Exactly as in the plane, it represents the work done by the force field $\mathbf{F}$ on a unit mass or unit charge carried along $C$.

To compute it we never use the limit. Instead we parametrize. Over the parameter interval $[t, t + \Delta t]$ the displacement is $\Delta\mathbf{r} \approx \mathbf{r}'(t)\,\Delta t$, so the sum becomes a Riemann sum for an ordinary integral in $t$:

$$
\int_C \mathbf{F}\cdot d\mathbf{r} = \int_{t_0}^{t_1} \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt .
$$

Writing $d\mathbf{r} = \langle dx, dy, dz\rangle$, the dot product $\mathbf{F}\cdot d\mathbf{r}$ is $P\,dx + Q\,dy + R\,dz$, and we use the equivalent component form

$$
\int_C P\,dx + Q\,dy + R\,dz = \int_{t_0}^{t_1} \Big( P\,\frac{dx}{dt} + Q\,\frac{dy}{dt} + R\,\frac{dz}{dt} \Big)\,dt .
$$

The recipe from the lecture is: *parametrize $C$, express $x$, $y$, $z$, $dx$, $dy$, $dz$ in terms of the parameter, and evaluate a single-variable integral.* Nothing is conceptually new compared with the plane; there is just one more term, $R\,dz$.

Since $d\mathbf{r} = \mathbf{T}\,ds$, we can also write

$$
\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C (\mathbf{F}\cdot\mathbf{T})\,ds .
$$

This is the geometric meaning: the line integral adds up the **tangential component** $\mathbf{F}\cdot\mathbf{T}$ of the field along the curve, weighted by arclength. A force perpendicular to the path does no work; a force along the path does work equal to its strength times distance.

> **Worked example 19.1: the same endpoints, two different answers**
>
> Let $\mathbf{F} = \langle z, x, y\rangle$. Find the work done by $\mathbf{F}$ moving a particle from $(0, 0, 0)$ to $(1, 1, 1)$ (a) along the straight segment, (b) along the twisted cubic $\mathbf{r}(t) = \langle t, t^2, t^3\rangle$, $0 \le t \le 1$.
>
> (a) The segment is $x = y = z = t$ for $0 \le t \le 1$, so $dx = dy = dz = dt$. Then $z\,dx + x\,dy + y\,dz = t\,dt + t\,dt + t\,dt = 3t\,dt$, and the work is $\int_0^1 3t\,dt = \tfrac32$.
>
> (b) Here $x = t$, $y = t^2$, $z = t^3$, so $dx = dt$, $dy = 2t\,dt$, $dz = 3t^2\,dt$. Substituting,
>
> $z\,dx + x\,dy + y\,dz = t^3\,dt + t\cdot 2t\,dt + t^2\cdot 3t^2\,dt = (t^3 + 2t^2 + 3t^4)\,dt .$
>
> The work is $\int_0^1 (t^3 + 2t^2 + 3t^4)\,dt = \tfrac14 + \tfrac23 + \tfrac35 = \tfrac{15 + 40 + 36}{60} = \tfrac{91}{60}$.
>
> Since $\tfrac{91}{60} \approx 1.517$ differs from $1.5$, the work depends on the path. This field is *not* conservative. Section 19.3 gives a test that predicts this without computing any line integral.

The example mirrors Mattuck's Example 1 in V11, which uses $\langle y, z, x\rangle$ from $(1, 1, 1)$ to $(2, 4, 8)$ and also finds two different values. Lecture 30 does the opposite experiment with $\langle yz, xz, xy\rangle$ and finds the *same* value, $1$, along two paths; we will see why in a moment.

> **Worked example 19.2: work along a helix**
>
> Let $\mathbf{F} = \langle -y, x, 1\rangle$ and let $C$ be one turn of the helix $\mathbf{r}(t) = \langle 2\cos t, 2\sin t, 3t\rangle$, $0 \le t \le 2\pi$. Find $\int_C\mathbf{F}\cdot d\mathbf{r}$.
>
> Differentiate: $dx = -2\sin t\,dt$, $dy = 2\cos t\,dt$, $dz = 3\,dt$. On the curve $P = -y = -2\sin t$, $Q = x = 2\cos t$, $R = 1$. So
>
> $P\,dx + Q\,dy + R\,dz = (-2\sin t)(-2\sin t\,dt) + (2\cos t)(2\cos t\,dt) + 3\,dt = (4\sin^2 t + 4\cos^2 t + 3)\,dt = 7\,dt .$
>
> The work is $\int_0^{2\pi} 7\,dt = 14\pi \approx 43.98$.
>
> Sanity check with the tangential component. The speed is $|\mathbf{r}'(t)| = \sqrt{4\sin^2 t + 4\cos^2 t + 9} = \sqrt{13}$, so the length of one turn is $2\pi\sqrt{13}$. The integrand $7\,dt$ means $\mathbf{F}\cdot\mathbf{r}' = 7$, so $\mathbf{F}\cdot\mathbf{T} = 7/\sqrt{13}$ is constant along the helix. Constant tangential component times length: $(7/\sqrt{13})(2\pi\sqrt{13}) = 14\pi$. The two computations agree.

### Orientation and parametrization

Two facts from the plane carry over unchanged, with the same proofs.

First, the value does not depend on *how* the curve is parametrized, only on the oriented curve. If $t = g(u)$ with $g$ increasing, the chain rule gives $\frac{d}{du}\mathbf{r}(g(u)) = \mathbf{r}'(g(u))\,g'(u)$, and the substitution $t = g(u)$, $dt = g'(u)\,du$ turns one integral into the other.

Second, reversing the orientation changes the sign. If $-C$ denotes $C$ traversed backwards, then $\int_{-C}\mathbf{F}\cdot d\mathbf{r} = -\int_C\mathbf{F}\cdot d\mathbf{r}$, because every displacement $\Delta\mathbf{r}_k$ in the defining sum is replaced by $-\Delta\mathbf{r}_k$. This sign rule will do a great deal of work in the proofs of Sections 19.7 and 19.9.

## 19.3 Gradient fields and potentials in space

### The fundamental theorem for line integrals

A field of the form $\mathbf{F} = \nabla f = \langle f_x, f_y, f_z\rangle$ is a **gradient field**, and $f$ is a **potential** for it. (Mattuck's notes add that physicists call $-f$ the potential energy; we use the mathematician's sign.) As in Chapter 13, line integrals of gradient fields are easy.

> **Theorem 19.1 (fundamental theorem of calculus for line integrals)**
>
> Let $f(x, y, z)$ have continuous first partial derivatives in a region $D$ of space, and let $C$ be a piecewise smooth curve in $D$ running from $A$ to $B$. Then $\displaystyle\int_C \nabla f\cdot d\mathbf{r} = f(B) - f(A)$.

**Proof.** Parametrize $C$ by $\mathbf{r}(t)$, $t_0 \le t \le t_1$, and let $g(t) = f(x(t), y(t), z(t))$, the value of $f$ seen by a particle moving along $C$. By the chain rule of Chapter 7,

$$
g'(t) = f_x\,\frac{dx}{dt} + f_y\,\frac{dy}{dt} + f_z\,\frac{dz}{dt} = \nabla f(\mathbf{r}(t))\cdot\mathbf{r}'(t) .
$$

So the line integral is $\int_{t_0}^{t_1} g'(t)\,dt$, and by the ordinary fundamental theorem of calculus this equals $g(t_1) - g(t_0) = f(B) - f(A)$. For a piecewise smooth curve, apply this to each piece and add; the intermediate values cancel in pairs. ∎

The theorem explains Lecture 30's observation. The field $\langle yz, xz, xy\rangle$ is the gradient of $f = xyz$, so along *any* path from the origin to $(1, 1, 1)$ the work is $f(1, 1, 1) - f(0, 0, 0) = 1$.

A quick example with a curve that would be tedious to integrate directly. Let $f = x^2y + yz$, so $\nabla f = \langle 2xy,\ x^2 + z,\ y\rangle$, and let $C$ be the helix $\langle\cos t, \sin t, t\rangle$ for $0 \le t \le \pi/2$. It runs from $(1, 0, 0)$ to $(0, 1, \pi/2)$, so the work is $f(0, 1, \pi/2) - f(1, 0, 0) = (0 + \pi/2) - 0 = \pi/2$. No parametrized integral was needed. (Checking it the long way, the integrand $\nabla f\cdot\mathbf{r}'$ is $-2\cos t\sin^2 t + \cos^3 t + t\cos t + \sin t$; it integrates to $\pi/2$ as well.)

### Conservative fields

Definitions from Chapter 13, now in space. A field $\mathbf{F}$ on a region $D$ is **path independent** if $\int_C\mathbf{F}\cdot d\mathbf{r}$ is the same for all curves $C$ in $D$ with the same starting and ending points. It is **conservative** if $\oint_C\mathbf{F}\cdot d\mathbf{r} = 0$ for every closed curve $C$ in $D$: a particle that returns to its starting point has gained or lost no energy.

> **Theorem 19.2 (three equivalent conditions)**
>
> Let $\mathbf{F}$ be continuous on a connected open region $D$ of space. The following are equivalent: (a) $\mathbf{F} = \nabla f$ for some $f$ on $D$; (b) $\int_C\mathbf{F}\cdot d\mathbf{r}$ is path independent in $D$; (c) $\oint_C\mathbf{F}\cdot d\mathbf{r} = 0$ for every closed curve $C$ in $D$.

**Proof.** (a) ⇒ (b) is Theorem 19.1: the integral equals $f(B) - f(A)$, which depends only on the endpoints.

(b) ⇔ (c). If $C$ is closed, pick two points on it to split it into $C_1$ from $A$ to $B$ and $C_2$ from $B$ back to $A$. Then $\oint_C = \int_{C_1} + \int_{C_2} = \int_{C_1} - \int_{-C_2}$, and $C_1$ and $-C_2$ both run from $A$ to $B$. So "every closed integral is zero" says exactly "any two paths with the same endpoints give the same value".

(b) ⇒ (a). Fix a base point $O$ in $D$ and *define* $f(X) = \int_{O}^{X}\mathbf{F}\cdot d\mathbf{r}$ along any path in $D$; path independence makes this a well-defined function. Mattuck calls this the second fundamental theorem for line integrals. To see that $f_x = P$, compare $f$ at $(x, y, z)$ and $(x + h, y, z)$. Reach the second point by going to the first and then along the short segment parallel to the $x$-axis (for small $h$ the segment stays in the open set $D$). On that segment $y$ and $z$ are constant, so $dy = dz = 0$, and

$$
f(x + h, y, z) - f(x, y, z) = \int_x^{x + h} P(s, y, z)\,ds .
$$

Dividing by $h$ and letting $h \to 0$ gives $f_x(x, y, z) = P(x, y, z)$, by the fundamental theorem of calculus in one variable (the integrand is continuous). The same argument with segments parallel to the $y$- and $z$-axes gives $f_y = Q$ and $f_z = R$. So $\nabla f = \mathbf{F}$. ∎

Following the course, we use "conservative field" and "gradient field" interchangeably from now on, always on a stated region.

### A test: the curl must vanish

Theorem 19.2 is not a test: checking (b) or (c) would require infinitely many curves, and (a) requires already knowing $f$. We need a finite computation on $P$, $Q$, $R$. As in the plane, it comes from the equality of mixed partial derivatives.

> **Theorem 19.3 (necessary condition for a gradient field)**
>
> Suppose $\mathbf{F} = \langle P, Q, R\rangle$ has continuous first partial derivatives and $\mathbf{F} = \nabla f$. Then $P_y = Q_x$, $P_z = R_x$ and $Q_z = R_y$.

**Proof.** $\mathbf{F} = \nabla f$ says $P = f_x$, $Q = f_y$, $R = f_z$. Then $P_y = f_{xy}$ and $Q_x = f_{yx}$. Since $P_y$ and $Q_x$ are continuous, $f$ has continuous second partial derivatives, and by the theorem on mixed partials (Chapter 5) $f_{xy} = f_{yx}$. So $P_y = Q_x$. The other two equations come from $f_{xz} = f_{zx}$ and $f_{yz} = f_{zy}$ in the same way. ∎

Lecture 30 gives a memorable rule for the three equations: *for every pair of variables, the partial of one component with respect to the other variable must equal the partial of the other component with respect to the first.* The pair $(x, y)$ gives $P_y = Q_x$, which is the plane test of Chapter 13; the pairs $(x, z)$ and $(y, z)$ are new. Three conditions instead of one means more work, but no new idea.

Theorem 19.3 goes only one way. If any of the three equations fails, even at a single point, $\mathbf{F}$ is not a gradient field. For the field of Worked example 19.1, $P = z$ and $R = y$, so $P_z = 1$ while $R_x = 0$: the test fails, which is why the two paths gave different answers.

What about the converse? If all three equations hold, is $\mathbf{F}$ a gradient? Chapter 13 showed that in the plane the answer depends on the domain; the field $\langle -y, x\rangle/(x^2 + y^2)$ passes the test but has circulation $2\pi$ around the origin. The same issue arises in space, and Section 19.10 settles it. For now we state the case the course uses most.

> **Theorem 19.4 (converse on all of space)**
>
> If $\mathbf{F} = \langle P, Q, R\rangle$ has continuous first partial derivatives at every point of space and $P_y = Q_x$, $P_z = R_x$, $Q_z = R_y$ everywhere, then $\mathbf{F} = \nabla f$ for some function $f$ defined on all of space.

Mattuck's notes (V12) state this theorem and postpone the proof until after Stokes' theorem; we do the same. The proof is in Section 19.10, and it is a two-line application of Stokes' theorem once we know that every closed curve in space bounds a surface.

### Finding a potential

When the test passes on all of space, there are two systematic ways to find $f$, both from Chapter 13 with one more step.

**Method 1: integrate along a staircase path.** Since the integral is path independent, $f(x_1, y_1, z_1) = \int\mathbf{F}\cdot d\mathbf{r}$ along any path from the origin to $(x_1, y_1, z_1)$, plus a constant. The convenient path goes along the $x$-axis to $(x_1, 0, 0)$, then parallel to the $y$-axis to $(x_1, y_1, 0)$, then parallel to the $z$-axis to $(x_1, y_1, z_1)$. On each leg two of $dx$, $dy$, $dz$ vanish, so three easy one-variable integrals remain:

$$
f(x_1, y_1, z_1) = \int_0^{x_1} P(x, 0, 0)\,dx + \int_0^{y_1} Q(x_1, y, 0)\,dy + \int_0^{z_1} R(x_1, y_1, z)\,dz .
$$

**Method 2: antidifferentiate one variable at a time.** Integrate $f_x = P$ with respect to $x$; the "constant" of integration is a function $g(y, z)$. Differentiate the result with respect to $y$, compare with $Q$ to find $g_y$, and integrate to get $g$ up to a function $h(z)$. Finally differentiate with respect to $z$, compare with $R$, and find $h$ up to a true constant. Lecture 30 stresses that this must be done *systematically*, one variable at a time, or you will get lost.

> **Worked example 19.3: when is it conservative, and what is the potential?**
>
> For which constants $a$ and $b$ is $\mathbf{F} = \langle 2xy + az,\ x^2 + bz,\ 3x + 2y\rangle$ a gradient field? For those values find a potential, and compute the work from $(1, 0, 2)$ to $(2, -1, 1)$.
>
> **The test.** $P = 2xy + az$, $Q = x^2 + bz$, $R = 3x + 2y$. Pair $(x, y)$: $P_y = 2x$ and $Q_x = 2x$, equal for all $a$, $b$. Pair $(x, z)$: $P_z = a$ and $R_x = 3$, so $a = 3$. Pair $(y, z)$: $Q_z = b$ and $R_y = 2$, so $b = 2$. The field is defined and smooth everywhere, so by Theorem 19.4 it is a gradient field exactly when $a = 3$ **and** $b = 2$.
>
> **Method 1.** With $a = 3$, $b = 2$: on the first leg $P(x, 0, 0) = 0$; on the second $Q(x_1, y, 0) = x_1^2$; on the third $R(x_1, y_1, z) = 3x_1 + 2y_1$. So
>
> $f(x_1, y_1, z_1) = 0 + x_1^2y_1 + (3x_1 + 2y_1)z_1$, that is, $f = x^2y + 3xz + 2yz$ (plus any constant).
>
> **Method 2.** From $f_x = 2xy + 3z$: $f = x^2y + 3xz + g(y, z)$. Then $f_y = x^2 + g_y$ must equal $x^2 + 2z$, so $g_y = 2z$ and $g = 2yz + h(z)$. Then $f_z = 3x + 2y + h'(z)$ must equal $3x + 2y$, so $h' = 0$ and $h$ is a constant. Again $f = x^2y + 3xz + 2yz + c$.
>
> **Check.** $\nabla f = \langle 2xy + 3z,\ x^2 + 2z,\ 3x + 2y\rangle$. Correct.
>
> **Work.** $f(2, -1, 1) = 4(-1) + 6 + (-2) = 0$ and $f(1, 0, 2) = 0 + 6 + 0 = 6$, so the work along any path is $0 - 6 = -6$.

### Exact differentials

The same ideas are often phrased in the language of differentials. The expression $P\,dx + Q\,dy + R\,dz$ is called a **differential**, and it is **exact** in a region if it equals $df = f_x\,dx + f_y\,dy + f_z\,dz$ for some function $f$ there. "Exact" is to differentials what "gradient field" is to vector fields: $P\,dx + Q\,dy + R\,dz$ is exact precisely when $\langle P, Q, R\rangle = \nabla f$. Mattuck's criterion (V12) reads: if $P$, $Q$, $R$ are continuously differentiable, exactness implies $R_y = Q_z$, $P_z = R_x$, $Q_x = P_y$, and on all of space the converse holds.

For instance, $y^2z\,dx + 2xyz\,dy + xy^2\,dz$ (from the course's problems on potential functions) passes all three tests: $R_y = 2xy = Q_z$, $P_z = y^2 = R_x$, $Q_x = 2yz = P_y$. It equals $d(xy^2z)$.

## 19.4 The curl of a vector field in space

### Definition

The three equations of Theorem 19.3 can be packaged into a single vector. Lecture 30 introduces it by saying that the curl "measures how much your vector field fails to be conservative" and, for a velocity field, the rotation part of the motion.

> **Definition (curl in space)**
>
> For a vector field $\mathbf{F} = \langle P, Q, R\rangle$ with first partial derivatives, the **curl** of $\mathbf{F}$ is the vector field
>
> $\operatorname{curl}\mathbf{F} = \big\langle R_y - Q_z,\ \ P_z - R_x,\ \ Q_x - P_y\big\rangle .$

Look at the structure. Each component is the difference of one of the three pairs from the gradient test: the $\mathbf{i}$-component pairs $y$ with $z$, the $\mathbf{j}$-component pairs $z$ with $x$, and the $\mathbf{k}$-component pairs $x$ with $y$. Theorem 19.3 can now be stated in one line:

$$
\mathbf{F} = \nabla f \quad\Longrightarrow\quad \operatorname{curl}\mathbf{F} = \mathbf{0} .
$$

An important difference from the plane: in Chapter 13 the curl $N_x - M_y$ of a plane field was a *number* at each point. In space the curl is a *vector* at each point, so $\operatorname{curl}\mathbf{F}$ is itself a new vector field. Stokes' theorem will integrate its flux.

### Del cross F

Nobody remembers the formula by staring at it. Lecture 30 calls it "this evil formula" and gives the way to reconstruct it: think of $\operatorname{curl}\mathbf{F}$ as the cross product of the symbolic vector $\nabla = \langle \partial/\partial x, \partial/\partial y, \partial/\partial z\rangle$ (Chapter 18) with $\mathbf{F}$, and expand the usual determinant (Chapter 2) along its first row:

$$
\nabla\times\mathbf{F} =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k}\\
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z}\\
P & Q & R
\end{vmatrix}
= \mathbf{i}\Big(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\Big) - \mathbf{j}\Big(\frac{\partial R}{\partial x} - \frac{\partial P}{\partial z}\Big) + \mathbf{k}\Big(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\Big).
$$

The middle term carries the usual minus sign of a cross product, and $-(R_x - P_z) = P_z - R_x$, which is the $\mathbf{j}$-component of the definition. The "product" of $\partial/\partial y$ and $R$ means the derivative $R_y$, as Mattuck's notes explain.

> **Warning: a determinant that is only a mnemonic**
>
> The second row of this determinant contains operators, not numbers, and the first row contains vectors. As the lecturer puts it, a calculator would refuse it. The notation works only if every "product" of an operator with a function is read as "apply the operator to the function", always with the operator on the left. So $\frac{\partial}{\partial y}R$ is $R_y$; writing $R\frac{\partial}{\partial y}$ instead would be meaningless. In practice: set up the determinant with your actual components and expand it; do not memorise the general formula.

### Plane fields as space fields

A plane field $\langle M(x, y), N(x, y)\rangle$ can be viewed as the space field $\mathbf{F} = \langle M, N, 0\rangle$, with no $z$-component and no dependence on $z$. Then $R = 0$, $M_z = N_z = 0$, and

$$
\operatorname{curl}\mathbf{F} = \langle 0 - 0,\ 0 - 0,\ N_x - M_y\rangle = (N_x - M_y)\,\mathbf{k} .
$$

So the curl of a plane field points straight up or down, and its $\mathbf{k}$-component is the scalar curl of Chapter 13. Mattuck notes that this is why it was natural to give the name "curl" to the number $N_x - M_y$ in the plane; some books call it the scalar curl.

### First examples

Lecture 31 runs through a small zoo of velocity fields. Each is worth checking yourself with the determinant.

- **Translation**, $\mathbf{F} = \langle 2, -1, 5\rangle$ (any constant field). Every partial derivative is $0$, so $\operatorname{curl}\mathbf{F} = \mathbf{0}$. Moving everything rigidly in one direction involves no rotation.
- **Stretching**, $\mathbf{F} = \langle x, 0, 0\rangle$. The only nonzero partial is $P_x = 1$, which appears in no component of the curl, so $\operatorname{curl}\mathbf{F} = \mathbf{0}$. Stretching is measured by the divergence instead: $\operatorname{div}\mathbf{F} = 1$.
- **Rotation about the $z$-axis** with angular velocity $\omega$, $\mathbf{F} = \langle -\omega y, \omega x, 0\rangle$. Here $Q_x - P_y = \omega - (-\omega) = 2\omega$ and the other components vanish, so $\operatorname{curl}\mathbf{F} = 2\omega\,\mathbf{k}$. The direction $\mathbf{k}$ is the axis of rotation; the length $2\omega$ is twice the angular velocity.
- **Shear**, $\mathbf{F} = \langle y, 0, 0\rangle$, the course's Problem 2 on curl in 3D: layers of fluid slide in the $x$-direction at speed equal to their $y$-coordinate. $Q_x - P_y = 0 - 1 = -1$, so $\operatorname{curl}\mathbf{F} = -\mathbf{k}$. There is rotation even though no particle moves in a circle; Section 19.8 explains this with a paddle wheel.
- **Radial expansion**, $\mathbf{F} = \langle x, y, z\rangle$. Each component depends only on its own variable, so all cross derivatives vanish and $\operatorname{curl}\mathbf{F} = \mathbf{0}$, while $\operatorname{div}\mathbf{F} = 3$.

The rotation example generalises to any axis. A rigid body spinning with angular velocity vector $\boldsymbol{\omega} = \langle a, b, c\rangle$ (axis along $\boldsymbol{\omega}$, angular speed $|\boldsymbol{\omega}|$) has velocity field $\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r}$, where $\mathbf{r} = \langle x, y, z\rangle$. Expanding the cross product, $\mathbf{v} = \langle bz - cy,\ cx - az,\ ay - bx\rangle$. Its curl is

$$
\operatorname{curl}\mathbf{v} = \big\langle a - (-a),\ \ b - (-b),\ \ c - (-c)\big\rangle = 2\boldsymbol{\omega} .
$$

For a rigid rotation, the curl is exactly twice the angular velocity vector. For a general flow, Lecture 31 summarises, curl measures "the rotation part of a velocity field": its direction is the axis of rotation and its magnitude is twice the angular velocity. Section 19.8 makes this precise with Stokes' theorem.

> **Worked example 19.4: computing curls, and the gradient test as a curl**
>
> (a) Find the curl of $\mathbf{F} = \langle xz^2,\ x^2y,\ y^2z\rangle$ and evaluate it at $(1, 2, 3)$. Is $\mathbf{F}$ a gradient field?
>
> Here $P = xz^2$, $Q = x^2y$, $R = y^2z$. Component by component:
>
> $\mathbf{i}$: $R_y - Q_z = 2yz - 0 = 2yz$. $\quad\mathbf{j}$: $P_z - R_x = 2xz - 0 = 2xz$. $\quad\mathbf{k}$: $Q_x - P_y = 2xy - 0 = 2xy$.
>
> So $\operatorname{curl}\mathbf{F} = \langle 2yz, 2xz, 2xy\rangle$, and at $(1, 2, 3)$ it is $\langle 12, 6, 4\rangle$. The curl is not zero, so $\mathbf{F}$ is not a gradient field (Theorem 19.3). Curiously, the curl itself is a gradient: $\langle 2yz, 2xz, 2xy\rangle = \nabla(2xyz)$.
>
> (b) For the field $\langle 2xy + az,\ x^2 + bz,\ 3x + 2y\rangle$ of Worked example 19.3, compute the curl for general $a$, $b$.
>
> $\mathbf{i}$: $R_y - Q_z = 2 - b$. $\quad\mathbf{j}$: $P_z - R_x = a - 3$. $\quad\mathbf{k}$: $Q_x - P_y = 2x - 2x = 0$.
>
> So $\operatorname{curl}\mathbf{F} = \langle 2 - b,\ a - 3,\ 0\rangle$, which is zero exactly when $a = 3$ and $b = 2$, the values found before. The three-equation test is literally the statement $\operatorname{curl}\mathbf{F} = \mathbf{0}$.

## 19.5 Stokes' theorem

### What the space version of Green's theorem should look like

Mattuck's notes (V13) motivate the theorem by asking what the generalisation of Green's theorem in tangential form, $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_R\operatorname{curl}\mathbf{F}\,dA$, should be. The left side generalises at once: work around a closed space curve. On the right, a closed space curve can only be the *boundary of a surface* $S$, which will usually not be flat. So we want

$$
\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S (\text{something built from } \mathbf{F})\,dS ,
$$

with two properties. If $\operatorname{curl}\mathbf{F} = \mathbf{0}$ on all of space, the right side should be $0$, because $\mathbf{F}$ is then a gradient (Theorem 19.4) and its circulation is zero. And if $C$ lies in the $xy$-plane with $S$ the flat region inside, the theorem should reduce to Green's theorem, whose integrand is the $\mathbf{k}$-component of the curl, that is $\operatorname{curl}\mathbf{F}\cdot\mathbf{k}$, and $\mathbf{k}$ is the normal to the flat region. Both properties suggest the integrand $\operatorname{curl}\mathbf{F}\cdot\mathbf{n}$: the flux of the curl.

### Orientation: matching the curve to the surface

Both sides of the formula depend on a choice of direction. Reversing the direction of travel along $C$ changes the sign of the work. Reversing the normal $\mathbf{n}$ on $S$ changes the sign of the flux. So the theorem can be true only if the two choices are tied together. Recall from Chapter 17 that a surface is **oriented** when it is two-sided and one side has been chosen as positive; $\mathbf{n}$ is the unit normal on the positive side. A surface with a boundary curve has no standard choice (unlike a closed surface, which has "outward").

> **Definition (compatible orientations)**
>
> An oriented curve $C$ that is the boundary of an oriented surface $S$ is **compatibly oriented** with $S$ if, when you walk along $C$ in its positive direction, upright with your head in the direction of $\mathbf{n}$, the surface $S$ is on your left.

Lecture 31 states the rule as: "if I walk along $C$ with $S$ to my left then the normal vector is pointing up for me". There is an equivalent **right-hand rule**: put your right thumb along $C$ in the positive direction, point your index finger from the curve into the surface (tangent to $S$, toward the rest of $S$), and your middle finger then points along $\mathbf{n}$. A compact vector form, useful for checking: at each point of $C$, with $\mathbf{T}$ the unit tangent,

$$
\mathbf{n}\times\mathbf{T} \ \text{ points from the curve into the surface.}
$$

This is just "left of $\mathbf{T}$, seen from the head $\mathbf{n}$" written as a cross product.

The figure collects the course's examples. Read each panel by imagining yourself walking along the thick boundary curve in the direction of its arrows.

<!-- visual:f19-1 -->

- **A flat disk in the $xy$-plane.** With $C$ counterclockwise seen from above, the disk is on your left when your head points up, so $\mathbf{n} = \mathbf{k}$. Check with the vector form at $(1, 0, 0)$: $\mathbf{T} = \mathbf{j}$, and $\mathbf{k}\times\mathbf{j} = -\mathbf{i}$, which points from $(1, 0, 0)$ into the disk.
- **The upper hemisphere with outward normal.** Its boundary is the same circle, again counterclockwise seen from above. Recitation 65 uses exactly this pairing.
- **A cone opening upward, $z = \sqrt{x^2 + y^2}$, $0 \le z \le 1$, with its rim counterclockwise seen from above.** The class in Lecture 31 mostly voted "up"; the correct answer is that $\mathbf{n}$ points "up and into the cone", toward the axis. Walk on the *inside* of the rim and the cone is on your left. Check at $(1, 0, 1)$: $\mathbf{T} = \mathbf{j}$, the direction into the surface is down the cone, $\langle -1, 0, -1\rangle/\sqrt2$, and indeed $\langle -1, 0, 1\rangle\times\langle 0, 1, 0\rangle = \langle -1, 0, -1\rangle$. The lecturer offers a third argument: deforming the surface continuously never changes the convention, so flatten the cone into a disk, where the answer is $\mathbf{n} = \mathbf{k}$, then push it back; the painted upper side of the disk becomes the inside of the cone.
- **A cylinder $x^2 + y^2 = 1$, $0 \le z \le 1$, with outward normal.** Now there are two boundary curves. The bottom circle must run counterclockwise seen from above and the top circle clockwise. Walking along the outside of the bottom circle with your head pointing away from the axis, the cylinder (above you) is on your left only if you go counterclockwise.

If a problem gives you neither orientation, choose one and make the other compatible. As Lecture 31 says, you cannot choose them both at random.

### The theorem

> **Theorem 19.5 (Stokes' theorem)**
>
> Let $S$ be a piecewise smooth, oriented surface of finite area whose boundary is a piecewise smooth closed curve $C$, oriented compatibly with $S$. Let $\mathbf{F} = \langle P, Q, R\rangle$ have continuous first partial derivatives on an open set containing $S$ and $C$. Then
>
> $\displaystyle\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS .$

The right side is an ordinary flux integral (Chapter 17) of the vector field $\nabla\times\mathbf{F}$. Lecture 32 makes a point worth repeating: once you have computed the curl, the surface integral "does not remember that it was a curl". You evaluate it with whatever formula for $\mathbf{n}\,dS$ suits the surface. Mattuck writes the right side as $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$, with $d\mathbf{S} = \mathbf{n}\,dS$.

If we flip both orientations, both sides change sign and the theorem survives; flipping only one would break it. Lecture 31 adds that the compatibility rule is exactly as arbitrary as the sign convention for the curl, which in turn comes from the convention for the cross product. Both come from our preference for right-handed coordinate systems. In a left-handed world all three conventions would flip together.

### Green's theorem is a special case

Take $C$ a counterclockwise closed curve in the $xy$-plane and $S$ the flat region $R$ inside it. The compatible normal is $\mathbf{n} = \mathbf{k}$, and on a horizontal flat region $dS = dA = dx\,dy$. On $C$ we have $z = 0$ and $dz = 0$, so the left side of Stokes' theorem is $\oint_C P\,dx + Q\,dy$. On the right, $\operatorname{curl}\mathbf{F}\cdot\mathbf{k}$ is the $\mathbf{k}$-component $Q_x - P_y$. Stokes' theorem becomes

$$
\oint_C P\,dx + Q\,dy = \iint_R (Q_x - P_y)\,dA ,
$$

which is Green's theorem (Theorem 14.1), with $P$, $Q$ in place of $M$, $N$. As Lecture 31 puts it, Green's theorem "is just a special case of Stokes' in the $x, y$ plane". Exercise 14 does the same for the $xz$-plane, where the orientation needs more care.

### The hypotheses matter

Stokes' theorem needs $\mathbf{F}$ to be continuously differentiable *at every point of the surface* (and near it), because the curl must exist and be integrable there. It does not care what $\mathbf{F}$ does away from $S$. Lecture 31 gives the practical consequence. Suppose $\mathbf{F}$ is undefined at the origin and $C$ is the unit circle in the $xy$-plane. The flat disk passes through the origin, so Stokes' theorem cannot be applied to it. The upper hemisphere avoids the origin, so Stokes' theorem *can* be applied with that surface. But if $\mathbf{F}$ is undefined on the whole $z$-axis, every surface bounded by the circle crosses the $z$-axis somewhere, and Stokes' theorem cannot be applied at all, at least not directly. Section 19.10 turns this observation into topology.

The surface in Stokes' theorem is usually not closed: its boundary has to be $C$. A closed surface, such as a sphere or the surface of a cube, has no boundary at all; Section 19.9 shows that the flux of a curl through a closed surface is always zero.

## 19.6 Using Stokes' theorem

Stokes' theorem can be used in either direction: to replace a line integral by a flux integral (when the curl is simpler than the field, or the curve is awkward), or to replace a flux integral of a curl by a line integral. It can also be checked, which is the best way to learn the orientation rules.

> **Worked example 19.5: one line integral, four surfaces**
>
> Let $\mathbf{F} = \langle z - y,\ x,\ y\rangle$ and let $C$ be the circle $x^2 + y^2 = 4$ in the $xy$-plane, counterclockwise seen from above. Compute $\oint_C\mathbf{F}\cdot d\mathbf{r}$ directly, then by Stokes' theorem with three different surfaces.
>
> **Directly.** Parametrize $x = 2\cos t$, $y = 2\sin t$, $z = 0$, $0 \le t \le 2\pi$. Then $dx = -2\sin t\,dt$, $dy = 2\cos t\,dt$, $dz = 0$, and
>
> $(z - y)\,dx + x\,dy + y\,dz = (-2\sin t)(-2\sin t\,dt) + (2\cos t)(2\cos t\,dt) + 0 = 4\,dt$, so $\oint_C\mathbf{F}\cdot d\mathbf{r} = 8\pi$.
>
> **The curl.** $P = z - y$, $Q = x$, $R = y$: $\mathbf{i}$: $R_y - Q_z = 1 - 0 = 1$; $\mathbf{j}$: $P_z - R_x = 1 - 0 = 1$; $\mathbf{k}$: $Q_x - P_y = 1 - (-1) = 2$. So $\nabla\times\mathbf{F} = \langle 1, 1, 2\rangle$, a constant field.
>
> **Surface 1: the flat disk** $x^2 + y^2 \le 4$, $z = 0$, with $\mathbf{n} = \mathbf{k}$ (compatible with counterclockwise $C$). Then $(\nabla\times\mathbf{F})\cdot\mathbf{n} = 2$ and the flux is $2\cdot\text{area} = 2\cdot 4\pi = 8\pi$.
>
> **Surface 2: the upper hemisphere** of radius 2, outward normal $\mathbf{n} = \langle x, y, z\rangle/2$. Then $(\nabla\times\mathbf{F})\cdot\mathbf{n} = (x + y + 2z)/2$. By symmetry the integrals of $x$ and $y$ over the hemisphere vanish (each takes opposite values at mirror-image points). For the $z$ term use spherical coordinates with $\rho = 2$: $z = 2\cos\phi$, $dS = 4\sin\phi\,d\phi\,d\theta$ (Chapter 17), so
>
> $\displaystyle\iint_S z\,dS = \int_0^{2\pi}\!\!\int_0^{\pi/2} 2\cos\phi\cdot 4\sin\phi\,d\phi\,d\theta = 8\cdot 2\pi\cdot\tfrac12 = 8\pi .$
>
> **Surface 3: the paraboloid cap** $z = 4 - x^2 - y^2$, $z \ge 0$, normal pointing up. For a graph $z = f(x, y)$ with upward normal, $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy = \langle 2x, 2y, 1\rangle\,dx\,dy$ (Chapter 17). So $(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = (2x + 2y + 2)\,dx\,dy$ over the shadow, the disk of radius 2. The $x$ and $y$ terms integrate to zero by symmetry, leaving $2\cdot 4\pi = 8\pi$.
>
> All four computations give $8\pi$. The surfaces are very different, yet the flux of the curl is the same through each of them, as Stokes' theorem promises. Section 19.9 explains *why* this had to happen.

Lecture 31 does the same experiment with $\mathbf{F} = \langle z, x, y\rangle$ around the unit circle: directly the work is $\int_0^{2\pi}\cos^2 t\,dt = \pi$; the curl is $\langle 1, 1, 1\rangle$; and through the paraboloid $z = 1 - x^2 - y^2$ the flux is $\iint (2x + 2y + 1)\,dx\,dy = \pi$ over the unit disk. The lecturer chose the paraboloid deliberately "to convince you that, yes, I can choose really any surface I want", while admitting that the flat disk would be the sensible choice.

The next example shows Stokes' theorem doing something a direct computation could not do easily.

> **Worked example 19.6: a curve you never have to parametrize**
>
> Let $\mathbf{F} = \langle \sin x - y,\ x + y^2,\ e^z\rangle$. Let $S$ be the graph of $z = 5 + xy^2 - x^3$ over the disk $x^2 + y^2 \le 9$, with upward normal, and let $C$ be its boundary, oriented compatibly. Find $\oint_C\mathbf{F}\cdot d\mathbf{r}$.
>
> The curve $C$ is a wavy loop lying above the circle of radius 3, rising and falling as $z = 5 + xy^2 - x^3$ varies around it. Parametrizing it and integrating $e^z\,dz$ along it would be unpleasant. Instead compute the curl: $P = \sin x - y$, $Q = x + y^2$, $R = e^z$.
>
> $\mathbf{i}$: $R_y - Q_z = 0 - 0 = 0$. $\quad\mathbf{j}$: $P_z - R_x = 0 - 0 = 0$. $\quad\mathbf{k}$: $Q_x - P_y = 1 - (-1) = 2$.
>
> So $\nabla\times\mathbf{F} = 2\mathbf{k}$. For the graph, $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$, and the dot product with $\langle 0, 0, 2\rangle$ is simply $2\,dx\,dy$. By Stokes' theorem,
>
> $\displaystyle\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_{x^2 + y^2 \le 9} 2\,dx\,dy = 2\cdot 9\pi = 18\pi \approx 56.55 .$
>
> The shape of the graph never entered: any surface $z = f(x, y)$ over the same disk gives $18\pi$. This is the course's Problem 1 on Stokes' theorem and Mattuck's Example 2 in V13, with different numbers. (The verification script for this chapter parametrizes $C$ and integrates numerically; it also gets $18\pi$.)

## 19.7 Why Stokes' theorem is true

The course gives two arguments. Lecture 31 sketches a geometric one that explains the idea in a few pictures. Mattuck's notes (V13.3) give a calculation that proves the theorem for surfaces that are graphs, reducing it to Green's theorem. We present both, the sketch first.

### The idea: flat pieces and cancelling edges

We already know one case of Stokes' theorem: a flat region in the $xy$-plane, where it is Green's theorem. A flat region in the $yz$-plane or $xz$-plane is no different; only the letters change (Exercise 14 does the $xz$-plane). The lecture then claims the theorem for a flat region in *any* plane. The reason given is that work, flux and curl do not depend on how the axes are set up, so we can rotate to a new right-handed coordinate system in which our plane is the new "$xy$-plane", and there the formula is Green's theorem. For the curl this independence is a fact that we should check rather than assume, and the check is short.

> **Lemma (Stokes' theorem for a flat region in any plane)**
>
> Let $D$ be a region in a plane with unit normal $\mathbf{u}$, bounded by a closed curve $C$ that runs counterclockwise seen from the tip of $\mathbf{u}$ (so $C$ is compatible with $\mathbf{u}$), and let $\mathbf{F}$ have continuous first partial derivatives near $D$. Then $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_D(\nabla\times\mathbf{F})\cdot\mathbf{u}\,dA$.

*Proof.* Choose unit vectors $\mathbf{e}_1$, $\mathbf{e}_2$ in the plane with $\mathbf{e}_1\times\mathbf{e}_2 = \mathbf{u}$, and measure position in the plane by coordinates $\xi_1$, $\xi_2$ along them, from some fixed point of the plane. These are ordinary rectangular coordinates, with $dA = d\xi_1\,d\xi_2$, and because $\mathbf{e}_1\times\mathbf{e}_2 = \mathbf{u}$, "counterclockwise in the $(\xi_1,\xi_2)$ plane" is the same as "counterclockwise seen from the tip of $\mathbf{u}$". Along the plane, $d\mathbf{r} = \mathbf{e}_1\,d\xi_1 + \mathbf{e}_2\,d\xi_2$, so with $F_1 = \mathbf{F}\cdot\mathbf{e}_1$ and $F_2 = \mathbf{F}\cdot\mathbf{e}_2$ we have $\oint_C\mathbf{F}\cdot d\mathbf{r} = \oint_C F_1\,d\xi_1 + F_2\,d\xi_2$. Green's theorem in the $(\xi_1,\xi_2)$ plane turns this into $\iint_D\big(\partial F_2/\partial\xi_1 - \partial F_1/\partial\xi_2\big)\,dA$. A derivative with respect to $\xi_i$ is a derivative in the direction $\mathbf{e}_i$, that is $\partial/\partial\xi_i = \mathbf{e}_i\cdot\nabla$, and $\mathbf{e}_1,\mathbf{e}_2$ are constant vectors. Writing $e_{1,i}$, $e_{2,j}$ for the components of $\mathbf{e}_1$ and $\mathbf{e}_2$ and $\partial_i$ for the partial derivatives in $x,y,z$,
$$
\frac{\partial F_2}{\partial\xi_1} - \frac{\partial F_1}{\partial\xi_2} = \sum_{i,j} e_{1,i}\,e_{2,j}\,\big(\partial_iF_j - \partial_jF_i\big) = (\mathbf{e}_1\times\mathbf{e}_2)\cdot(\nabla\times\mathbf{F}) = \mathbf{u}\cdot(\nabla\times\mathbf{F}) .
$$
The middle equality is the expansion of the cross products: for example the terms with $(i,j) = (y,z)$ and $(z,y)$ contribute $(e_{1,y}e_{2,z} - e_{1,z}e_{2,y})(\partial_yF_z - \partial_zF_y)$, which is the $\mathbf{i}$-component of $\mathbf{e}_1\times\mathbf{e}_2$ times the $\mathbf{i}$-component of the curl, and likewise for the other two pairs. $\blacksquare$

So the curl really is the vector that makes the flat case work in every plane, and this lemma uses nothing but Green's theorem and the chain rule.

A curved surface is not flat, but it can be cut into tiny pieces that are almost flat, like the panels of a football. Apply the flat version to each small piece $S_k$ with its boundary $C_k$, each oriented compatibly with the normal of $S$:

$$
\oint_{C_k}\mathbf{F}\cdot d\mathbf{r} \approx \iint_{S_k}(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS .
$$

Now add over all pieces. On the right, the fluxes through the pieces add up to the flux through $S$. On the left, look at an edge shared by two neighbouring pieces. It is traversed once as part of each piece's boundary, *in opposite directions*, because each piece keeps itself on its own left. By the sign rule of Section 19.2, the two contributions cancel. Every interior edge cancels in this way, and only the edges on the outer boundary survive, each traversed once in the direction of $C$. So the sum of all the little works is the work around $C$.

<!-- visual:f19-2 -->

The figure shows a surface cut into a grid of curved tiles. The arrows on two neighbouring tiles run in opposite directions along their shared edge, and the surviving arrows line up along the outer boundary. As the lecturer admits, this is "cheating a little bit": one must check that the error made by flattening each piece disappears in the limit. It does, but the bookkeeping is beyond the course. The argument is still the right picture to keep in mind, and the same cancellation appears in the proofs of Green's theorem (Chapter 14) and of the extended theorems below.

### A proof for graphs (Mattuck, V13.3)

We now prove the theorem honestly for a surface $S$ that is the graph $z = f(x, y)$ over a region $D$ of the $xy$-plane, with $f$ having continuous second partial derivatives, and with the upward normal. Let $C$ be the boundary of $S$, compatibly oriented, and let $C'$ be the boundary of $D$, the "shadow" of $C$. Because the normal points up, walking along $C$ with $S$ on your left projects to walking along $C'$ with $D$ on your left, so $C'$ is counterclockwise: exactly the orientation Green's theorem wants.

Stokes' theorem is linear in $\mathbf{F}$: both sides of the formula for $\mathbf{F} + \mathbf{G}$ are sums of the formulas for $\mathbf{F}$ and for $\mathbf{G}$. Since $\langle P, Q, R\rangle = P\,\mathbf{i} + Q\,\mathbf{j} + R\,\mathbf{k}$, it is enough to prove it for each of the three pieces separately. We do the field $\mathbf{F} = R(x, y, z)\,\mathbf{k}$, which has only a $z$-component. The claim is

$$
\oint_C R(x, y, z)\,dz = \iint_S \nabla\times(R\,\mathbf{k})\cdot\mathbf{n}\,dS .
$$

**Notation for derivatives.** On the surface we substitute $z = f(x, y)$ into $R$, and two different things could be called "the $x$-derivative of $R$". To keep them apart, write $R_1$, $R_2$, $R_3$ for the partial derivatives of $R$ with respect to its first, second and third variables, computed with $x$, $y$, $z$ treated as independent, and evaluated afterwards at $z = f(x, y)$. The derivative of the composite function is then given by the chain rule:

$$
\frac{\partial}{\partial x}\Big[R(x, y, f(x, y))\Big] = R_1 + R_3\,f_x, \qquad \frac{\partial}{\partial y}\Big[R(x, y, f(x, y))\Big] = R_2 + R_3\,f_y .
$$

**Step 1: the line integral becomes an integral around $C'$.** Parametrize $C'$ by $x = x(t)$, $y = y(t)$, $t_0 \le t \le t_1$. Since $C$ lies on the surface directly above $C'$, it is parametrized by $x = x(t)$, $y = y(t)$, $z = f(x(t), y(t))$. By the chain rule, $\frac{dz}{dt} = f_x\frac{dx}{dt} + f_y\frac{dy}{dt}$. Therefore

$$
\oint_C R\,dz = \int_{t_0}^{t_1} R\big(x, y, f(x, y)\big)\Big(f_x\frac{dx}{dt} + f_y\frac{dy}{dt}\Big)dt = \oint_{C'} R(x, y, f)\,f_x\,dx + R(x, y, f)\,f_y\,dy .
$$

Formally this is just the substitution $z = f(x, y)$, $dz = f_x\,dx + f_y\,dy$.

**Step 2: the flux becomes a double integral over $D$.** Expand the curl of $R\,\mathbf{k} = \langle 0, 0, R\rangle$ with the determinant: $\mathbf{i}(R_2 - 0) - \mathbf{j}(R_1 - 0) + \mathbf{k}(0 - 0)$, so $\nabla\times(R\,\mathbf{k}) = \langle R_2, -R_1, 0\rangle$. For the graph with upward normal, $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$. The dot product gives

$$
\iint_S \nabla\times(R\,\mathbf{k})\cdot\mathbf{n}\,dS = \iint_D \Big( -R_2(x, y, f)\,f_x + R_1(x, y, f)\,f_y \Big)\,dx\,dy .
$$

**Step 3: Green's theorem matches them.** Apply Green's theorem $\oint_{C'} U\,dx + V\,dy = \iint_D (V_x - U_y)\,dx\,dy$ to the line integral of Step 1, with

$$
U = R(x, y, f)\,f_x, \qquad V = R(x, y, f)\,f_y .
$$

(Mattuck uses the letters $U$, $V$ because $M$, $N$, $P$, $Q$ are already taken.) By the product rule and the chain rule,

$$
\begin{aligned}
V_x &= (R_1 + R_3 f_x)\,f_y + R\,f_{yx},\\
U_y &= (R_2 + R_3 f_y)\,f_x + R\,f_{xy}.
\end{aligned}
$$

Subtract. The terms $R_3 f_x f_y$ cancel, and $R\,f_{yx}$ cancels $R\,f_{xy}$ because the mixed partials of $f$ are equal (here we use that $f$ has continuous second derivatives). What remains is

$$
V_x - U_y = R_1\,f_y - R_2\,f_x ,
$$

which is exactly the integrand of Step 2. So the line integral of Step 1 equals the flux of Step 2, and Stokes' theorem is proved for $\mathbf{F} = R\,\mathbf{k}$.

**Step 4: the other components and general surfaces.** In the same way, if $\mathbf{F} = P\,\mathbf{i}$ and the surface can be written $x = g(y, z)$, the theorem reduces to Green's theorem in the $yz$-plane; if $\mathbf{F} = Q\,\mathbf{j}$ and the surface is $y = h(x, z)$, to Green's theorem in the $xz$-plane. A surface that can be written in all three forms (for instance a small piece of a tilted plane or a small cap of a sphere) therefore satisfies Stokes' theorem for all three components, hence for any $\mathbf{F}$ by addition. A surface that cannot be projected one-to-one onto all three coordinate planes is cut into smaller pieces that can; the theorem holds on each piece, and when the equations are added the line integrals along the cuts cancel, since each cut is traversed twice in opposite directions. Mattuck ends the argument with the Latin "manus undulans", hand-waving: pieces parallel to a coordinate plane need small modifications. ∎

> **Worked example 19.7: checking Step 3 on an example**
>
> Take $R = x + yz$ and the surface $z = f(x, y) = 1 + xy$ over the unit square $D = [0, 1]\times[0, 1]$. We compute both sides of $\oint_C R\,dz = \iint_S\nabla\times(R\,\mathbf{k})\cdot\mathbf{n}\,dS$.
>
> **Flux side.** $R_1 = 1$, $R_2 = z$, so on the surface $R_2 = 1 + xy$; also $f_x = y$ and $f_y = x$. The integrand of Step 2 is $R_1 f_y - R_2 f_x = x - (1 + xy)y = x - y - xy^2$. Integrating over the square: $\int_0^1\!\int_0^1 x\,dx\,dy = \tfrac12$, $\int_0^1\!\int_0^1 y\,dx\,dy = \tfrac12$, $\int_0^1\!\int_0^1 xy^2\,dx\,dy = \tfrac12\cdot\tfrac13 = \tfrac16$. The flux is $\tfrac12 - \tfrac12 - \tfrac16 = -\tfrac16$.
>
> **Line side.** $C$ lies above the boundary of the square, traversed counterclockwise. On each edge, $dz = y\,dx + x\,dy$.
>
> Bottom edge, $y = 0$, $x$ from 0 to 1: $dz = 0$, contribution $0$.
>
> Right edge, $x = 1$, $y$ from 0 to 1: $z = 1 + y$, $dz = dy$, and $R = 1 + y(1 + y)$. Contribution $\int_0^1 (1 + y + y^2)\,dy = 1 + \tfrac12 + \tfrac13 = \tfrac{11}{6}$.
>
> Top edge, $y = 1$, $x$ from 1 to 0: $z = 1 + x$, $dz = dx$, and $R = x + (1 + x) = 1 + 2x$. Contribution $\int_1^0 (1 + 2x)\,dx = -2$.
>
> Left edge, $x = 0$, $y$ from 1 to 0: $z = 1$, $dz = 0$, contribution $0$.
>
> Total: $\tfrac{11}{6} - 2 = -\tfrac16$. Both sides agree.

## 19.8 What the curl measures

Section 19.4 claimed, from examples, that the curl of a velocity field measures rotation, with magnitude twice the angular velocity. Stokes' theorem lets us prove this for any smooth flow, following Mattuck's notes (V13).

Let $\mathbf{F}$ be the velocity field of a fluid. Put a tiny paddle wheel of radius $a$ in the flow, with its centre at a point $P_0$ and its axle along a unit vector $\mathbf{u}$. The paddles sit on the circle $C_a$ of radius $a$ about $P_0$ in the plane perpendicular to $\mathbf{u}$, oriented counterclockwise when seen from the tip of $\mathbf{u}$ (the right-hand rule with thumb along $\mathbf{u}$). The fluid pushes each paddle with its tangential velocity component $\mathbf{F}\cdot\mathbf{T}$. The wheel settles at the rim speed equal to the average of this component around the circle, and angular velocity is rim speed divided by radius:

$$
\text{angular velocity} \approx \frac{1}{a}\cdot\frac{1}{2\pi a}\oint_{C_a}\mathbf{F}\cdot\mathbf{T}\,ds = \frac{1}{2\pi a^2}\oint_{C_a}\mathbf{F}\cdot d\mathbf{r} .
$$

(This is the same model as for the two-dimensional curl in Chapter 13.) Now apply Stokes' theorem with $S$ the flat disk bounded by $C_a$, whose compatible normal is $\mathbf{u}$:

$$
\frac{1}{2\pi a^2}\oint_{C_a}\mathbf{F}\cdot d\mathbf{r} = \frac{1}{2\pi a^2}\iint_{\text{disk}}(\nabla\times\mathbf{F})\cdot\mathbf{u}\,dS \approx \frac{1}{2\pi a^2}\,\big(\nabla\times\mathbf{F}\big)(P_0)\cdot\mathbf{u}\;\pi a^2 = \frac12\,\big(\nabla\times\mathbf{F}\big)(P_0)\cdot\mathbf{u} .
$$

The approximation replaced the integrand by its value at the centre; since the curl is continuous, the error goes to zero as $a \to 0$. In the limit,

> **Key idea: the paddle-wheel interpretation of curl**
>
> A small paddle wheel at $P_0$ with axle along the unit vector $\mathbf{u}$ spins with angular velocity $\tfrac12(\nabla\times\mathbf{F})(P_0)\cdot\mathbf{u}$. This is largest when $\mathbf{u}$ points along $\nabla\times\mathbf{F}$. So the **direction** of the curl is the axle direction in which the wheel spins fastest, and the **magnitude** of the curl is twice that maximum angular velocity.

Equivalently, $(\nabla\times\mathbf{F})(P_0)\cdot\mathbf{u}$ is the limit of circulation per unit area, $\lim_{a\to 0}\frac{1}{\pi a^2}\oint_{C_a}\mathbf{F}\cdot d\mathbf{r}$. Nothing in this description mentions coordinates. There is no circular reasoning in using Stokes' theorem here: the only case used is the flat disk in a plane with normal $\mathbf{u}$, and the Lemma of Section 19.7 proves that case directly from Green's theorem, for every direction $\mathbf{u}$, without any appeal to the rotation interpretation.

The interpretation explains the shear $\mathbf{F} = \langle y, 0, 0\rangle$, whose curl is $-\mathbf{k}$. The course's solution (Problems: Curl in 3D) describes three wheels. With the axle along $\mathbf{k}$, the paddle above the centre is pushed to the right harder than the paddle below, so the wheel turns clockwise seen from above: negative rotation about $\mathbf{k}$, angular velocity $-\tfrac12$. With the axle along $\mathbf{i}$, the flow is parallel to the axle and does not turn the wheel. With the axle along $\mathbf{j}$, the whole wheel lies in a plane $y = \text{const}$, where the flow is a uniform stream; the push on the paddle above the centre is cancelled in its turning effect by the equal push on the paddle below, so the wheel stays still. Both agree with $\tfrac12(-\mathbf{k})\cdot\mathbf{i} = 0$ and $\tfrac12(-\mathbf{k})\cdot\mathbf{j} = 0$. For the radial field $\langle x, y, z\rangle$ the curl is zero, and the course explains why: every push on a paddle is cancelled by the push on the symmetric paddle on the other side.

> **Worked example 19.8: a paddle wheel in a nonuniform swirl**
>
> Let $\mathbf{F} = \langle -y^3, x^3, 0\rangle$. Find the angular velocity of a small paddle wheel at $P_0 = (1, 0, 0)$ with vertical axle, and compare it with the "measured" value $\frac{1}{2\pi a^2}\oint_{C_a}\mathbf{F}\cdot d\mathbf{r}$ for a wheel of radius $a = 0.5$.
>
> **Curl.** $P = -y^3$, $Q = x^3$, $R = 0$: the $\mathbf{i}$- and $\mathbf{j}$-components are $0$, and $Q_x - P_y = 3x^2 + 3y^2$. So $\nabla\times\mathbf{F} = \langle 0, 0, 3(x^2 + y^2)\rangle$, which is $\langle 0, 0, 3\rangle$ at $P_0$. With $\mathbf{u} = \mathbf{k}$ the predicted angular velocity is $\tfrac12\cdot 3 = 1.5$. Since the curl at $P_0$ points along $\mathbf{k}$, this is also the fastest possible spin there.
>
> **Finite wheel.** By Stokes' theorem on the disk of radius $a$ about $(1, 0, 0)$, the circulation is $\iint 3(x^2 + y^2)\,dA$. In polar coordinates centred at $P_0$, $x = 1 + \rho\cos\theta$, $y = \rho\sin\theta$, so $x^2 + y^2 = 1 + 2\rho\cos\theta + \rho^2$. The middle term averages to zero over the disk and the average of $\rho^2$ over a disk of radius $a$ is $a^2/2$, so the average of $x^2 + y^2$ is $1 + a^2/2$. Hence
>
> $\displaystyle\frac{1}{2\pi a^2}\oint_{C_a}\mathbf{F}\cdot d\mathbf{r} = \frac{1}{2\pi a^2}\cdot 3\pi a^2\Big(1 + \frac{a^2}{2}\Big) = 1.5\Big(1 + \frac{a^2}{2}\Big).$
>
> For $a = 0.5$ this is $1.5 \times 1.125 = 1.6875$. As $a \to 0$ it approaches $1.5$, the curl prediction. The finite wheel spins slightly faster because the swirl is stronger farther from the $z$-axis, and a big wheel feels that.

The interactive figure lets you place the wheel anywhere, tilt its axle and change its radius, for four different flows.

<!-- visual:i19-1 -->

Try three things. First, with the rigid rotation, tilt the axle away from $\mathbf{k}$ and watch the angular velocity fall like the cosine of the tilt angle: only the component of the curl along the axle counts. Second, with the shear, confirm that the wheel spins only when its axle has a $\mathbf{k}$-component. Third, with the cubic swirl, shrink the radius and watch the measured value converge to $\tfrac12(\nabla\times\mathbf{F})\cdot\mathbf{u}$; for the two linear flows the two numbers agree at every radius, because their curls are constant.

The analogy has limits. A real paddle wheel has mass and friction and disturbs the flow; the interpretation describes an idealised, massless wheel that is carried along with the fluid. And "rotation" here means local spinning, not motion in a circle: the shear has curl but no particle moves in a circle, while the vortex field $\langle -y, x, 0\rangle/(x^2 + y^2)$ of Section 19.10 moves every particle in a circle but has zero curl away from the axis. Lecture 31 mentions eddies in the Charles River as the places where the flow has curl, even though the water as a whole is flowing toward the ocean. *Beyond the course:* meteorologists call the curl of the wind field *vorticity*, and the strong vertical vorticity near the eye of a storm is this same quantity.

## 19.9 Surface independence, the del identities, and several boundary curves

### Why the choice of surface does not matter

Worked example 19.5 found the same flux of the curl through a disk, a hemisphere and a paraboloid. Stokes' theorem says it must be so, since all three equal the same line integral. Lecture 32 asks for a deeper reason: why should the flux of a curl through a surface depend only on the boundary of the surface?

Let $S_1$ and $S_2$ be two surfaces with the same boundary curve $C$, both oriented compatibly with $C$. In the lecture's picture $S_1$ is an upper half-sphere and $S_2$ hangs below $C$, and in both cases the compatible normal points "up", which on $S_2$ means into the region between them. Consider $S = S_1 - S_2$: the surface $S_1$ with its normal together with $S_2$ with its normal *reversed*. Together they form a closed surface enclosing a solid region $D$, and the normal now points outward everywhere. By the divergence theorem (Theorem 18.1),

$$
\iint_{S_1}(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS - \iint_{S_2}(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = \iint_{S}(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = \iiint_D \nabla\cdot(\nabla\times\mathbf{F})\,dV .
$$

The right side is always zero, because of an identity.

<!-- visual:f19-3 -->

The figure shows the two caps with their compatible normals, and the closed surface they form once the lower cap's normal is reversed.

### Two identities for del

> **Theorem 19.6 (curl of a gradient, divergence of a curl)**
>
> If $f$ has continuous second partial derivatives, then $\nabla\times(\nabla f) = \mathbf{0}$. If $\mathbf{F} = \langle P, Q, R\rangle$ has continuous second partial derivatives, then $\nabla\cdot(\nabla\times\mathbf{F}) = 0$.

**Proof.** The first identity is Theorem 19.3 in curl language: the components of $\nabla\times\nabla f$ are $f_{zy} - f_{yz}$, $f_{xz} - f_{zx}$, $f_{yx} - f_{xy}$, each zero by equality of mixed partials.

For the second, take the divergence of $\nabla\times\mathbf{F} = \langle R_y - Q_z,\ P_z - R_x,\ Q_x - P_y\rangle$, differentiating the first component in $x$, the second in $y$ and the third in $z$:

$$
\nabla\cdot(\nabla\times\mathbf{F}) = (R_{yx} - Q_{zx}) + (P_{zy} - R_{xy}) + (Q_{xz} - P_{yz}) .
$$

The six terms cancel in pairs, $R_{yx}$ with $R_{xy}$, $Q_{zx}$ with $Q_{xz}$, $P_{zy}$ with $P_{yz}$, again by equality of mixed partials. ∎

The del notation predicts both identities. For ordinary vectors, $\mathbf{A}\times\mathbf{A} = \mathbf{0}$ and $\mathbf{A}\cdot(\mathbf{A}\times\mathbf{B}) = 0$; the second holds because $\mathbf{A}\times\mathbf{B}$ is perpendicular to $\mathbf{A}$, or, as Lecture 32 says, because the box spanned by $\mathbf{A}$, $\mathbf{A}$, $\mathbf{B}$ is flat. Mattuck's notes (V15.1) remark that the identities say the same is true for the symbolic vector $\nabla$, which "reinforces our intuition" (the lecture's words) that del can often be manipulated like a vector. The analogy is only a guide: del is an operator, and for example $\nabla\times(f\,\mathbf{F})$ is not $f\,\nabla\times\mathbf{F}$ (Exercise 12 explores the product rule).

### The flux of a curl through a closed surface is zero

The same identity gives a statement worth isolating: if $S$ is any closed surface bounding a solid $D$, and $\mathbf{F}$ has continuous second partials on $D$, then

$$
\iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = \iiint_D 0\,dV = 0 .
$$

The course's problem on surface independence proves this without the divergence theorem, using Stokes' theorem twice. Draw a closed curve $C$ on $S$ dividing it into two pieces $S_1$ and $S_2$, with the outward normal on both. If $C$ is oriented compatibly with $S_1$, then $-C$ is compatible with $S_2$ (on $S_2$ the surface lies on the other side of the curve). So the flux through $S$ is $\oint_C\mathbf{F}\cdot d\mathbf{r} + \oint_{-C}\mathbf{F}\cdot d\mathbf{r} = 0$.

This puts a restriction on which fields can be curls: a curl must have zero divergence and zero flux through every closed surface. Recitation 69 turns it into a proof that the radial field $\langle x, y, z\rangle$ is not the curl of anything; Exercise 13 asks you to give that proof.

> **Worked example 19.9: replacing a surface you would rather not use**
>
> Let $\mathbf{G} = \langle -y,\ x,\ z\,e^{xy}\rangle$, and let $S$ be the open-bottomed can made of the cylinder wall $x^2 + y^2 = 1$, $0 \le z \le 2$, and the top disk at $z = 2$, oriented with the normal pointing outward on the wall and up on the top. Find the flux of $\nabla\times\mathbf{G}$ through $S$.
>
> **The curl.** $P = -y$, $Q = x$, $R = z e^{xy}$. $\mathbf{i}$: $R_y - Q_z = xz e^{xy}$. $\mathbf{j}$: $P_z - R_x = -yz e^{xy}$. $\mathbf{k}$: $Q_x - P_y = 2$. Integrating $\langle xz e^{xy}, -yz e^{xy}, 2\rangle\cdot\mathbf{n}$ over the wall directly is unpleasant.
>
> **The boundary.** The can's only edge is the bottom circle $x^2 + y^2 = 1$, $z = 0$. With the outward normal on the wall, the compatible direction is counterclockwise seen from above (the cylinder example of Section 19.5).
>
> **Stokes, then a simpler surface.** The flux equals $\oint_C\mathbf{G}\cdot d\mathbf{r}$. On $C$, $z = 0$ and $dz = 0$, so the line integral is $\oint_C -y\,dx + x\,dy = \int_0^{2\pi}(\sin^2 t + \cos^2 t)\,dt = 2\pi$. Equivalently, the flat unit disk at $z = 0$ with normal $\mathbf{k}$ has the same boundary with the same orientation, and the flux of the curl through it is $\iint 2\,dA = 2\pi$.
>
> So the flux through the can is $2\pi$, with no integral over the wall. The calculation was legitimate because $\mathbf{G}$ is smooth everywhere, in particular on both surfaces.

### Surfaces with several boundary curves

Green's theorem (Theorem 15.2) and the divergence theorem (Theorem 18.3) have extended versions for regions with holes. So does Stokes' theorem. Recitation 66 states it as: Stokes' theorem "works perfectly well when you have a piece of a surface with more than one boundary curve, provided you orient everything correctly."

> **Theorem 19.7 (extended Stokes' theorem)**
>
> Let $S$ be an oriented, piecewise smooth surface whose boundary consists of closed curves $C_1, \ldots, C_m$, each oriented compatibly with $S$. If $\mathbf{F}$ has continuous first partial derivatives on an open set containing $S$, then
>
> $\displaystyle\oint_{C_1}\mathbf{F}\cdot d\mathbf{r} + \cdots + \oint_{C_m}\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS .$

**Why it holds (sketch).** Cut $S$ along curves joining the boundary pieces until it becomes a surface with a single boundary curve. That boundary consists of $C_1, \ldots, C_m$ together with both sides of each cut, traversed in opposite directions. Apply Theorem 19.5; the cut contributions cancel, leaving the sum over the $C_i$. As with the proof of Theorem 19.5 for general surfaces, we do not check the technical details of the cutting.

The orientation of each $C_i$ is found by the usual walking rule. For a cylinder band with outward normal (Section 19.5), the bottom curve runs counterclockwise seen from above and the top curve clockwise.

> **Worked example 19.10: a wavy curve on a cylinder**
>
> Let $\mathbf{F} = \langle 2xz - 3y,\ 2yz + 3x,\ x^2 + y^2 + z^2\rangle$, and let $C$ be the closed curve $x = 2\cos\theta$, $y = 2\sin\theta$, $z = 3 + \sin 2\theta$, $0 \le \theta \le 2\pi$: it lies on the cylinder of radius 2 and goes once around it counterclockwise (seen from above) while bobbing up and down. Find $\oint_C\mathbf{F}\cdot d\mathbf{r}$.
>
> **The curl.** $\mathbf{i}$: $R_y - Q_z = 2y - 2y = 0$. $\mathbf{j}$: $P_z - R_x = 2x - 2x = 0$. $\mathbf{k}$: $Q_x - P_y = 3 - (-3) = 6$. So $\nabla\times\mathbf{F} = 6\,\mathbf{k}$.
>
> **The surface.** Let $C_1$ be the circle of radius 2 in the plane $z = 0$, counterclockwise seen from above, and let $S$ be the band of the cylinder between $C_1$ and $C$, with outward normal. The compatible orientations are: bottom curve counterclockwise, which is $C_1$; top curve clockwise, which is $-C$.
>
> **Extended Stokes.** On the cylinder wall the normal is horizontal, $\mathbf{n} = \langle x, y, 0\rangle/2$, so $(\nabla\times\mathbf{F})\cdot\mathbf{n} = 6\mathbf{k}\cdot\mathbf{n} = 0$. Theorem 19.7 gives $\oint_{C_1}\mathbf{F}\cdot d\mathbf{r} + \oint_{-C}\mathbf{F}\cdot d\mathbf{r} = 0$, so $\oint_C\mathbf{F}\cdot d\mathbf{r} = \oint_{C_1}\mathbf{F}\cdot d\mathbf{r}$.
>
> **The easy circle.** On $C_1$, $z = 0$, $dz = 0$, $x = 2\cos t$, $y = 2\sin t$: $P\,dx + Q\,dy = (-6\sin t)(-2\sin t\,dt) + (6\cos t)(2\cos t\,dt) = 12\,dt$, so $\oint_{C_1}\mathbf{F}\cdot d\mathbf{r} = 24\pi$. (Or use Stokes once more on the flat disk: $6\cdot 4\pi = 24\pi$.)
>
> Hence $\oint_C\mathbf{F}\cdot d\mathbf{r} = 24\pi \approx 75.40$. The exact shape of the wave never mattered; any curve on the cylinder going once around counterclockwise gives the same value. (The verification script integrates along $C$ directly and agrees.)

<!-- visual:f19-4 -->

The figure shows the band between the base circle and the wavy curve, with the outward normals and the two compatible boundary orientations. This is the course's example on the extended Stokes theorem (Recitation 66 and the problem of the same name), with different numbers.

## 19.10 Topology: when is zero curl enough?

### The question

We know that $\mathbf{F} = \nabla f$ implies $\nabla\times\mathbf{F} = \mathbf{0}$. Mattuck's notes (V14) try to prove the converse with Stokes' theorem: if the curl is zero, then for any closed curve $C$,

$$
\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = 0 ,
$$

and by Theorem 19.2 the field is conservative, hence a gradient. "The difficulty", Mattuck writes, "is that we are given $C$, but not $S$." To use Stokes' theorem we need a surface $S$ with boundary $C$ that is two-sided, so that it can be oriented, and that lies entirely in the region $D$ where $\mathbf{F}$ is continuously differentiable. So the question becomes topological: *does every closed curve in $D$ bound a two-sided surface in $D$?*

### One-sided surfaces

Some surfaces cannot be oriented at all. The **Möbius strip** is made by giving a strip of paper a half-twist before gluing its ends. Start with a normal vector at one point and move it continuously around the strip: when you come back, it points the opposite way. There is no consistent choice of $\mathbf{n}$, so the surface has only one side, and, as Lecture 32 says, flux through it cannot be defined: there is no side toward which flow counts as positive. Stokes' theorem does not apply to such surfaces.

This can cause practical trouble even on all of space. Lecture 32 shows a curve that winds twice around the $z$-axis, spiralling up and down, which bounds a Möbius strip; Mattuck's notes show a strip with three half-twists whose boundary is a knotted curve, the **trefoil knot**. Each of these curves also bounds some two-sided surface (the lecturer exhibits one for his curve, a hemisphere with a small twisted slit; for the trefoil, Mattuck leaves finding one as a challenge "for a brown-belt topologist"). But for a complicated knotted curve it is not obvious that a two-sided surface exists.

### Every closed curve in space bounds a two-sided surface

Mattuck gives two ways out.

1. Allow the surface to cross itself and to have creases. Pick a point $Q$ not on $C$, and join it by a straight segment to a point $P$ moving around $C$. The segments sweep out a cone-like surface with boundary $C$. It has a corner at $Q$ and may cross itself along some lines, but it is two-sided, and Stokes' theorem still applies: cut it into thin triangles with a vertex at $Q$, including the crossing lines among the edges, apply Theorem 19.5 to each triangle and add.
2. A much deeper fact: every closed curve in space bounds a smooth two-sided surface that does not cross itself. Mattuck attributes the first proof to van Kampen, around 1930.

Either way, for $D$ = all of space, every closed curve bounds a two-sided surface in $D$. That finishes a proof postponed since Section 19.3.

**Proof of Theorem 19.4.** Suppose $\mathbf{F}$ is continuously differentiable on all of space with $\nabla\times\mathbf{F} = \mathbf{0}$. Let $C$ be any closed curve. By way out 1, $C$ bounds a two-sided surface $S$; orient it compatibly with $C$. By Stokes' theorem, $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S \mathbf{0}\cdot\mathbf{n}\,dS = 0$. So $\mathbf{F}$ is conservative, and by Theorem 19.2 it is a gradient field. ∎

### Simply connected regions

The proof used only one property of all of space: every closed curve in it bounds a two-sided surface lying in it. Lecture 32 makes this the definition.

> **Definition (simply connected region in space)**
>
> A region $D$ of space (a connected open set) is **simply connected** if every closed curve in $D$ bounds some *two-sided* surface (possibly self-crossing) that also lies in $D$.

The words "two-sided" matter: a one-sided surface such as a Möbius strip cannot be oriented, so Stokes' theorem cannot be used on it. Mattuck's notes define simple connectivity in the way that is often easier to picture: every closed curve in $D$ can be shrunk to a point without leaving $D$ during the shrinking. He then states, without proof, that in such a region every closed curve is the boundary of a two-sided surface (possibly self-crossing) inside $D$, and this is exactly the property used above. The course does not prove that fact, and neither do we; in the table below, use whichever formulation is easier to picture.

Here are the course's examples (Lecture 32, Recitation 67, supplementary problem 6G-1).

| Region | Simply connected? | Reason |
|---|---|---|
| All of space | yes | every curve bounds a surface; shrink it to a point |
| Space minus the origin | yes | if a surface hits the origin, push it slightly off |
| Space minus the $z$-axis | no | a circle around the axis cannot be spanned without crossing it |
| Space minus a circle | no | a small loop linking the circle is stuck |
| Solid torus (a solid doughnut) | no | a loop going around the hole leaves the torus when shrunk |
| Region between two concentric spheres | yes | loops can slide around the inner ball |
| Space minus a segment or a ray | yes | loops slide off the end |
| Plane minus a segment (two dimensions) | no | in the plane a loop cannot be lifted over the segment |

<!-- visual:f19-5 -->

The figure contrasts the first three regions. In space minus the origin, the disk spanning a horizontal circle around the origin can be pushed up into a bowl that misses the origin; in space minus the $z$-axis, every spanning surface is pierced by the axis. The last row of the table is the reason the plane and space behave so differently, a point Recitation 67 stresses: removing a point or a segment destroys simple connectivity in the plane but not in space, because in space there is an extra direction to move into. Removing a whole line or a closed curve destroys it in both.

> **Theorem 19.8 (zero curl on a simply connected region)**
>
> Let $D$ be a simply connected region in space (connected and open), and let $\mathbf{F}$ have continuous first partial derivatives on $D$ with $\nabla\times\mathbf{F} = \mathbf{0}$ throughout $D$. Then $\mathbf{F}$ is a gradient field on $D$, and $\int_C\mathbf{F}\cdot d\mathbf{r}$ is path independent in $D$.

**Proof (Lecture 32).** Let $C_1$ and $C_2$ be two curves in $D$ from $A$ to $B$. We show $\int_{C_1}\mathbf{F}\cdot d\mathbf{r} = \int_{C_2}\mathbf{F}\cdot d\mathbf{r}$. The curve $C = C_1 - C_2$ ($C_1$ followed by $C_2$ backwards) is closed and lies in $D$. Because $D$ is simply connected, $C$ bounds a two-sided surface $S$ in $D$, which we orient compatibly. (As in the proof of Theorem 19.4, if $S$ crosses itself we apply Stokes' theorem to the smooth pieces and add.) The field is continuously differentiable on $S$, so Stokes' theorem applies:

$$
\int_{C_1}\mathbf{F}\cdot d\mathbf{r} - \int_{C_2}\mathbf{F}\cdot d\mathbf{r} = \oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = \iint_S 0\,dS = 0 .
$$

So $\mathbf{F}$ is path independent, and by Theorem 19.2 it is a gradient field. ∎

The lecture marks the exact spot where simple connectivity was used: finding $S$. For a field defined only off the $z$-axis, two paths passing on opposite sides of the axis can give different values.

Combining Theorems 19.2, 19.3 and 19.8 (Mattuck's summary): on a simply connected region, for continuously differentiable $\mathbf{F}$,

$$
\mathbf{F} = \nabla f \quad\Longleftrightarrow\quad \nabla\times\mathbf{F} = \mathbf{0} \quad\Longleftrightarrow\quad \int_C\mathbf{F}\cdot d\mathbf{r}\ \text{is path independent} .
$$

> **Worked example 19.11: a field with a singular point**
>
> Let $\mathbf{G} = \dfrac{\langle x, y, z\rangle}{x^2 + y^2 + z^2}$, defined for $(x, y, z) \ne (0, 0, 0)$ (Problem Set 12, Problem 2). Is $\mathbf{G}$ a gradient field on its domain? If so, find a potential.
>
> **The curl.** Write $\rho^2 = x^2 + y^2 + z^2$, so $P = x/\rho^2$, $Q = y/\rho^2$, $R = z/\rho^2$. Since $\partial(\rho^2)/\partial y = 2y$, we get $R_y = -2yz/\rho^4$, and similarly $Q_z = -2zy/\rho^4$. So $R_y - Q_z = 0$. The other two components vanish in the same way by symmetry. So $\nabla\times\mathbf{G} = \mathbf{0}$ wherever $\mathbf{G}$ is defined.
>
> **The domain.** Space minus a point is simply connected. By Theorem 19.8, $\mathbf{G}$ is a gradient field there. (For a curve in the $xy$-plane around the origin, the disk it bounds contains the origin, but Stokes' theorem can be applied to a bowl-shaped surface that avoids it.)
>
> **A potential.** Guess from the shape: $f = \tfrac12\ln(x^2 + y^2 + z^2) = \ln\rho$. Then $f_x = \tfrac12\cdot\dfrac{2x}{x^2 + y^2 + z^2} = x/\rho^2$, and similarly for $y$ and $z$. So $\nabla f = \mathbf{G}$. For example, the work done by $\mathbf{G}$ from $(1, 0, 0)$ to $(0, 3, 4)$ along any path avoiding the origin is $\ln 5 - \ln 1 = \ln 5$.

### When the hole goes all the way through

Now take the space version of the field from Chapter 13,

$$
\mathbf{F} = \frac{\langle -y,\ x,\ 0\rangle}{x^2 + y^2} ,
$$

defined everywhere except on the $z$-axis. Its curl is zero: the $\mathbf{i}$- and $\mathbf{j}$-components involve only $R = 0$ and $z$-derivatives of $P$ and $Q$, which are zero, and the $\mathbf{k}$-component $Q_x - P_y$ is the plane curl computed in Chapter 13, also zero (both $Q_x$ and $P_y$ equal $(y^2 - x^2)/(x^2 + y^2)^2$). Yet around the circle $x = \cos t$, $y = \sin t$, $z = z_0$ the integrand is $(\sin^2 t + \cos^2 t)\,dt$, so the circulation is $2\pi$. The field is not conservative on its domain, and there is no contradiction: space minus the $z$-axis is not simply connected, and every surface bounded by the circle is pierced by the axis, where $\mathbf{F}$ is undefined.

> **Worked example 19.12: circulation around the $z$-axis**
>
> For the field above, find $\oint_C\mathbf{F}\cdot d\mathbf{r}$ for an arbitrary closed curve $C$ that avoids the $z$-axis.
>
> **A direct computation.** Write $x = r\cos\theta$, $y = r\sin\theta$ for the projection of the moving point onto the $xy$-plane; off the $z$-axis $r > 0$, and the angle $\theta$ can be followed continuously along the curve. Chapter 13 showed that $\dfrac{x\,dy - y\,dx}{x^2 + y^2} = d\theta$. The $z$-component of $\mathbf{F}$ is zero, so $\mathbf{F}\cdot d\mathbf{r} = d\theta$: the integral adds up the change in the angle of the projection. Over a closed curve the angle returns to its starting value plus $2\pi$ times the number of times the curve winds around the $z$-axis, counted positively when it turns counterclockwise seen from above. So
>
> $\oint_C\mathbf{F}\cdot d\mathbf{r} = 2\pi n$, where $n$ is the number of turns of $C$ around the $z$-axis.
>
> **With extended Stokes (Mattuck's exercise).** If $C$ goes once around the axis counterclockwise, deform it, without crossing the axis, into a horizontal circle $C_0$ centred on the axis. The deformation sweeps out a surface $S$ in the domain whose boundary is $C$ together with $-C_0$ (suitably oriented). Since $\nabla\times\mathbf{F} = \mathbf{0}$ on $S$, Theorem 19.7 gives $\oint_C\mathbf{F}\cdot d\mathbf{r} - \oint_{C_0}\mathbf{F}\cdot d\mathbf{r} = 0$, so the circulation is $2\pi$. A curve that goes around $n$ times gives $2\pi n$; a curve that does not go around the axis bounds a surface avoiding it, and gives $0$.
>
> For instance, the tilted circle with centre $(0.5, 0, 0)$, radius $1$, tilted $30^\circ$ about the $x$-axis, traversed once, has projection an ellipse around the origin, so its circulation is $2\pi \approx 6.2832$. Moved to centre $(1.5, 0, 0)$, the same circle no longer links the axis and its circulation is $0$.

The interactive lets you move and tilt such a circle and traverse it several times.

<!-- visual:i19-2 -->

Notice what stays constant and what changes. Sliding the circle, changing its radius or tilting it changes nothing as long as it keeps encircling the axis; the readout jumps only when the circle is moved across the axis, at which moment the integral is undefined because the curve passes through the axis itself. Lecture 32 uses this field to show that space minus the $z$-axis is not simply connected, and Problem Set 12 asks for the same phenomenon around the $y$-axis (Exercise 16).

Mattuck's notes take the idea further. If a wire loop carries an electric current, the region outside the wire is not simply connected, and the magnetic field there has zero curl but nonzero circulation around closed paths that link the wire. *Beyond the course:* this is Ampère's law, $\oint_C\mathbf{B}\cdot d\mathbf{r} = \mu_0 I$ times the number of times $C$ links the current $I$; our field $\mathbf{F}$ is, up to the constant $\mu_0 I/(2\pi)$, the magnetic field of a long straight wire along the $z$-axis. Chapter 20 returns to Maxwell's equations. If the wire is knotted, deciding which loops give equal circulations becomes a problem about *homologous* curves (curves which, with one reversed, together bound a surface in the region), and Mattuck remarks that general questions of this kind lead into unsolved problems of topology.

Lecture 32 closes the topic with a remark from the classification of surfaces: the surface of a sphere is simply connected, but the surface of a doughnut (a torus) is not, and it has two independent loops that bound nothing on the torus, one around the tube and one around the hole. Counting such loops is the beginning of the classification of surfaces, "not really an 18.02 topic", as the lecturer says.

## 19.11 Three bridges between integrals

Lecture 32 ends the unit by putting the three kinds of integrals side by side and stressing that they are evaluated in completely different ways: a triple integral of a function over a solid (set up bounds, integrate), a flux integral of a vector field over a surface (find $\mathbf{n}\,dS$, dot, integrate over two parameters), and a line integral of a vector field along a curve (parametrize, integrate over one parameter). A useful check from the lecture: a surface integral must have two integral signs and two differentials; a $dx\,dy\,dz$ in a surface integral means something is seriously wrong.

The three theorems are bridges between these kinds of integrals, each relating an integral over a set to an integral over its boundary.

| Theorem | Statement | Connects |
|---|---|---|
| Fundamental theorem for line integrals | $\int_C\nabla f\cdot d\mathbf{r} = f(B) - f(A)$ | a curve and its two endpoints |
| Stokes' theorem | $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS$ | a surface and its boundary curve |
| Divergence theorem | $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D\nabla\cdot\mathbf{F}\,dV$ | a solid and its boundary surface |

In the lecturer's words, each theorem relates a quantity with a certain number of integral signs to a quantity with one more integral sign. The operators line up too: gradient, curl and divergence, and Theorem 19.6 says that applying two consecutive ones gives zero ($\nabla\times\nabla f = \mathbf{0}$, $\nabla\cdot\nabla\times\mathbf{F} = 0$). Mattuck's notes (V14) mention the general result behind all of this, the generalized Stokes' theorem, which relates an integral over an $n$-dimensional surface in higher-dimensional space to an integral over its $(n - 1)$-dimensional boundary; Green's and Stokes' theorems are its case $n = 2$.

The lecturer's advice still applies: conceptually there are three kinds of integrals evaluated in three different ways, and the theorems connecting them do not change how any one of them is computed.

## 19.12 Exercises

1. **(Computation)** (Adapted from Problems: Work Along a Space Curve.) Let $\mathbf{F} = \langle y, -x, 2z\rangle$. Find the work done by $\mathbf{F}$ from $(0, 0, 0)$ to $(1, 2, 4)$ (a) along the straight segment, (b) along $\mathbf{r}(t) = \langle t, 2t^2, 4t^3\rangle$, $0 \le t \le 1$. (c) What is the work around the closed loop that goes out along (a) and back along (b)? Compute $\nabla\times\mathbf{F}$ and explain why the answers are consistent.
2. **(Computation)** (Adapted from supplementary problem 6D-4.) Let $f = x^2 + y^2 + z^2$ and $\mathbf{F} = \nabla f$. Find the work done by $\mathbf{F}$ along the helix $\langle\cos t, \sin t, t\rangle$, $0 \le t \le 4\pi$, in three ways: (i) directly, (ii) by replacing the helix with the straight segment between its endpoints, (iii) by Theorem 19.1.
3. **(Concept)** True or false? Give a reason or a counterexample. (a) Every constant field has zero curl. (b) $\langle x^2, y^2, z^2\rangle$ is a gradient field on all of space. (c) If $\nabla\times\mathbf{F} = \mathbf{0}$ at every point of space minus the $z$-axis, then $\mathbf{F}$ is conservative there. (d) If $\mathbf{F}$ is continuously differentiable on space minus the origin with $\nabla\times\mathbf{F} = \mathbf{0}$ there, then $\mathbf{F}$ is a gradient field there. (e) If $\mathbf{F} = \nabla\times\mathbf{G}$ for a field $\mathbf{G}$ with continuous second partials on all of space, the flux of $\mathbf{F}$ out of the unit sphere is $0$. (f) Stokes' theorem can be applied to a Möbius strip.
4. **(Computation)** Let $\mathbf{F} = \langle xy^2,\ yz^2,\ zx^2\rangle$. (a) Compute $\nabla\times\mathbf{F}$ and its value at $(1, -1, 2)$. (b) Verify that $\nabla\cdot(\nabla\times\mathbf{F}) = 0$. (c) If $\mathbf{F}$ is a velocity field, in which axle direction does a tiny paddle wheel at $(1, -1, 2)$ spin fastest, and with what angular velocity? How fast does it spin with its axle along $\mathbf{k}$?
5. **(Computation)** (Adapted from supplementary problem 6E-5 and Recitation 64.) For which $a$ and $b$ is $\mathbf{F} = \langle axz + y^2,\ 2xy + 3z,\ 3x^2 + by\rangle$ conservative? For those values, find a potential by both methods of Section 19.3, and the work from $(0, 0, 0)$ to $(1, 2, -1)$.
6. **(Computation)** (Adapted from supplementary problem 6E-1.) Decide whether each differential is exact; if it is, write it as $df$. (a) $(y^2z + 2x)\,dx + 2xyz\,dy + (xy^2 + \cos z)\,dz$. (b) $xz\,dx + y\,dy + xy\,dz$.
7. **(Computation)** (Adapted from supplementary problem 6F-1.) Verify Stokes' theorem for $\mathbf{F} = \langle y, z, x\rangle$ and the upper hemisphere of radius 2 centred at the origin, with outward normal: compute both sides.
8. **(Computation)** (Adapted from supplementary problem 6F-2.) Verify Stokes' theorem for $\mathbf{F} = \langle y, z, x\rangle$ and the part $S$ of the plane $x + y + z = 1$ inside the cylinder $x^2 + y^2 = 4$, with upward normal. The boundary is an ellipse.
9. **(Concept)** (Adapted from Problems: Stokes' Theorem, Problem 2, and Lecture 31.) For each oriented surface, give the compatible direction of each boundary curve, and check your answer with the test "$\mathbf{n}\times\mathbf{T}$ points into the surface". (a) The upper unit hemisphere with the normal pointing toward the origin. (b) The cone $z = \sqrt{x^2 + y^2}$, $0 \le z \le 1$, with the normal pointing down and away from the axis. (c) The half of the unit sphere with $y \ge 0$, with the normal pointing away from the origin (Mattuck's Example 1). (d) The cylinder wall $x^2 + y^2 = 1$, $0 \le z \le 1$, with the normal pointing toward the axis.
10. **(Computation)** (Adapted from Problems: Extended Stokes' Theorem.) Let $\mathbf{F} = \langle xz - y,\ yz + 2x,\ \tfrac12(x^2 + y^2) + z\rangle$ and let $C$ be the curve $x = 3\cos\theta$, $y = 3\sin\theta$, $z = 4 + \cos 3\theta$, $0 \le \theta \le 2\pi$. Use the extended Stokes theorem to find $\oint_C\mathbf{F}\cdot d\mathbf{r}$.
11. **(Computation)** (Adapted from supplementary problem 6F-5.) Let $S$ be the cylinder wall $x^2 + y^2 = 4$, $0 \le z \le 3$, together with its top disk, oriented outward (up on the top). Let $\mathbf{F} = \langle -2y,\ 2x,\ xz\rangle$. Find the flux of $\nabla\times\mathbf{F}$ through $S$ (a) directly, as two surface integrals, (b) by Stokes' theorem.
12. **(Proof)** (Adapted from supplementary problem 6H-3.) (a) Prove the product rule $\nabla\times(\varphi\mathbf{F}) = \varphi\,\nabla\times\mathbf{F} + \nabla\varphi\times\mathbf{F}$ for a function $\varphi$ and a field $\mathbf{F}$ with continuous first partials. (b) Use it with $\varphi = 1/(x^2 + y^2)$ and $\mathbf{F} = \langle -y, x, 0\rangle$ to show again that the vortex field of Section 19.10 has zero curl.
13. **(Proof)** (Adapted from Recitation 69.) Show that the radial field $\mathbf{F} = \langle x, y, z\rangle$ is not the curl of any field $\mathbf{G}$ with continuous second partial derivatives on all of space, (a) using Theorem 19.6, (b) using Stokes' theorem on a sphere of radius $b$ cut by a closed curve $C$ into two caps, without the divergence theorem.
14. **(Proof)** Let $\mathbf{F} = \langle P(x, z),\ 0,\ R(x, z)\rangle$ and let $D$ be a region in the $xz$-plane bounded by a closed curve $C$ that runs counterclockwise when the plane is drawn with the $x$-axis to the right and the $z$-axis up. Show that Stokes' theorem applied to $D$ gives Green's theorem $\oint_C P\,dx + R\,dz = \iint_D (R_x - P_z)\,dx\,dz$. Which unit normal must you use, and why is it not $\mathbf{j}$?
15. **(Concept)** (Adapted from supplementary problem 6G-1 and Recitation 67.) Which regions are simply connected? Give a reason in each case. (a) The open first octant $x, y, z > 0$. (b) The exterior of a solid torus. (c) The region $1 < \rho < 2$ between two concentric spheres. (d) Space with one of the following removed: (i) a line, (ii) a point, (iii) a circle, (iv) a solid letter H, (v) a solid letter R, (vi) a ray. (e) A solid torus.
16. **(Computation and proof)** (Adapted from Problem Set 12, Problem 1.) Let $\mathbf{F} = \Big\langle \dfrac{-z}{x^2 + z^2},\ y,\ \dfrac{x}{x^2 + z^2}\Big\rangle$, defined off the $y$-axis. (a) Show that $\nabla\times\mathbf{F} = \mathbf{0}$. (b) Compute $\oint_{C_1}\mathbf{F}\cdot d\mathbf{r}$ for the circle $C_1$: $x^2 + y^2 = 1$, $z = 2$, traversed as $\langle\cos t, \sin t, 2\rangle$. (c) Compute $\oint_{C_2}\mathbf{F}\cdot d\mathbf{r}$ for the circle $C_2$: $x^2 + z^2 = 4$, $y = 3$, traversed as $\langle 2\cos t, 3, 2\sin t\rangle$. (d) Explain why Stokes' theorem gives (b) at once but says nothing about (c).
17. **(Computation)** (Adapted from Recitation 68 and supplementary problem 6G-2.) Let $\mathbf{F}_n = \rho^n\langle x, y, z\rangle$ with $\rho = \sqrt{x^2 + y^2 + z^2}$. (a) Show that $\nabla\times\mathbf{F}_n = \mathbf{0}$ and explain why $\mathbf{F}_n$ is a gradient field on its domain for every real $n$. (b) Find a potential (treat $n = -2$ separately). (c) Find the work done from $(1, 0, 0)$ to $(0, 3, 4)$ for $n = 1$, $n = -2$ and $n = -3$.
18. **(Application)** (Adapted from Problem Set 12, Problems 3 and 4.) At a fixed time $t$, a fluid has velocity field $\mathbf{v} = \omega\langle z\sin t,\ -z\cos t,\ -x\sin t + y\cos t\rangle$ with constant $\omega > 0$. (a) Show that $\nabla\cdot\mathbf{v} = 0$; what is the net flux out of any closed surface? (b) Compute $\nabla\times\mathbf{v}$. In which axle direction does a paddle wheel spin fastest, and how fast? Does it depend on the position? (c) Show that $\mathbf{v}$ is perpendicular to $\mathbf{n}_t = \langle\cos t, \sin t, 0\rangle$ and to $\mathbf{r} = \langle x, y, z\rangle$, and that $\mathbf{v} = \omega\,\mathbf{n}_t\times\mathbf{r}$. Describe the motion. (d) Take $\omega = 3$ and $t = \pi/4$: give the curl and the angular velocity of a wheel with axle along $\mathbf{i}$.

### Solutions

> **Solution 19.1**
>
> (a) The segment is $x = t$, $y = 2t$, $z = 4t$, $0 \le t \le 1$, with $dx = dt$, $dy = 2\,dt$, $dz = 4\,dt$. Then $y\,dx - x\,dy + 2z\,dz = 2t\,dt - 2t\,dt + 8t\cdot 4\,dt = 32t\,dt$, and the work is $\int_0^1 32t\,dt = 16$.
>
> (b) Now $x = t$, $y = 2t^2$, $z = 4t^3$, $dx = dt$, $dy = 4t\,dt$, $dz = 12t^2\,dt$. Then $y\,dx = 2t^2\,dt$, $-x\,dy = -4t^2\,dt$, $2z\,dz = 8t^3\cdot 12t^2\,dt = 96t^5\,dt$. The work is $\int_0^1(-2t^2 + 96t^5)\,dt = -\tfrac23 + 16 = \tfrac{46}{3}$.
>
> (c) Out along (a) and back along (b) reversed: $16 - \tfrac{46}{3} = \tfrac23$. The curl is $\langle R_y - Q_z, P_z - R_x, Q_x - P_y\rangle = \langle 0 - 0, 0 - 0, -1 - 1\rangle = \langle 0, 0, -2\rangle \ne \mathbf{0}$. The field is not a gradient (Theorem 19.3), so a nonzero closed-loop integral and two different path values are exactly what we should expect.

> **Solution 19.2**
>
> $\mathbf{F} = \langle 2x, 2y, 2z\rangle$. (i) On the helix $dx = -\sin t\,dt$, $dy = \cos t\,dt$, $dz = dt$, so $\mathbf{F}\cdot d\mathbf{r} = (-2\cos t\sin t + 2\sin t\cos t + 2t)\,dt = 2t\,dt$. The work is $\int_0^{4\pi}2t\,dt = (4\pi)^2 = 16\pi^2$.
>
> (ii) The helix runs from $(1, 0, 0)$ to $(1, 0, 4\pi)$. Since $\mathbf{F}$ is a gradient, the integral is path independent, so use the segment $x = 1$, $y = 0$, $z = s$, $0 \le s \le 4\pi$: only $2z\,dz$ survives, and $\int_0^{4\pi}2s\,ds = 16\pi^2$.
>
> (iii) $f(1, 0, 4\pi) - f(1, 0, 0) = (1 + 16\pi^2) - 1 = 16\pi^2 \approx 157.9$. All three agree.

> **Solution 19.3**
>
> (a) True: all partial derivatives of the components vanish.
>
> (b) True: each component depends only on its own variable, so all cross partials are $0$ and the curl is $\mathbf{0}$; explicitly $\langle x^2, y^2, z^2\rangle = \nabla\tfrac13(x^3 + y^3 + z^3)$.
>
> (c) False: the vortex field $\langle -y, x, 0\rangle/(x^2 + y^2)$ has zero curl there but circulation $2\pi$ around the unit circle (Section 19.10). Space minus the $z$-axis is not simply connected.
>
> (d) True: space minus a point is simply connected, so Theorem 19.8 applies.
>
> (e) True: $\nabla\cdot\mathbf{F} = \nabla\cdot(\nabla\times\mathbf{G}) = 0$ by Theorem 19.6, so by the divergence theorem the flux out of the sphere is $\iiint 0\,dV = 0$.
>
> (f) False: the Möbius strip has only one side, so no normal can be chosen continuously, flux through it is undefined, and Stokes' theorem does not apply.

> **Solution 19.4**
>
> (a) $P = xy^2$, $Q = yz^2$, $R = zx^2$. $\mathbf{i}$: $R_y - Q_z = 0 - 2yz$. $\mathbf{j}$: $P_z - R_x = 0 - 2xz$. $\mathbf{k}$: $Q_x - P_y = 0 - 2xy$. So $\nabla\times\mathbf{F} = -2\langle yz, xz, xy\rangle$. At $(1, -1, 2)$: $-2\langle -2, 2, -1\rangle = \langle 4, -4, 2\rangle$.
>
> (b) $\partial_x(-2yz) + \partial_y(-2xz) + \partial_z(-2xy) = 0 + 0 + 0 = 0$.
>
> (c) The fastest spin is about the direction of the curl, $\langle 4, -4, 2\rangle/6 = \langle 2, -2, 1\rangle/3$, since $|\langle 4, -4, 2\rangle| = \sqrt{16 + 16 + 4} = 6$. The maximum angular velocity is half the magnitude, $3$. With axle along $\mathbf{k}$ the angular velocity is $\tfrac12\langle 4, -4, 2\rangle\cdot\mathbf{k} = 1$.

> **Solution 19.5**
>
> $P = axz + y^2$, $Q = 2xy + 3z$, $R = 3x^2 + by$. Pair $(x, y)$: $P_y = 2y = Q_x$. Pair $(x, z)$: $P_z = ax$ and $R_x = 6x$, so $a = 6$. Pair $(y, z)$: $Q_z = 3$ and $R_y = b$, so $b = 3$. The field is smooth everywhere, so it is conservative exactly when $a = 6$ and $b = 3$.
>
> Method 1 (staircase path): $P(x, 0, 0) = 0$; $Q(x_1, y, 0) = 2x_1y$, integrating to $x_1y_1^2$; $R(x_1, y_1, z) = 3x_1^2 + 3y_1$, integrating to $(3x_1^2 + 3y_1)z_1$. So $f = xy^2 + 3x^2z + 3yz$.
>
> Method 2: $f_x = 6xz + y^2$ gives $f = 3x^2z + xy^2 + g(y, z)$. Then $f_y = 2xy + g_y = 2xy + 3z$, so $g_y = 3z$ and $g = 3yz + h(z)$. Then $f_z = 3x^2 + 3y + h'(z) = 3x^2 + 3y$, so $h$ is constant. Again $f = 3x^2z + xy^2 + 3yz + c$.
>
> Work: $f(1, 2, -1) - f(0, 0, 0) = 3(1)(-1) + 1\cdot 4 + 3\cdot 2\cdot(-1) - 0 = -3 + 4 - 6 = -5$.

> **Solution 19.6**
>
> (a) $P = y^2z + 2x$, $Q = 2xyz$, $R = xy^2 + \cos z$, all smooth on space. $R_y = 2xy = Q_z$; $P_z = y^2 = R_x$; $Q_x = 2yz = P_y$. Exact. From $f_x = y^2z + 2x$: $f = xy^2z + x^2 + g(y, z)$; $f_y = 2xyz + g_y = 2xyz$, so $g = h(z)$; $f_z = xy^2 + h'(z) = xy^2 + \cos z$, so $h = \sin z$. Hence the differential is $d(xy^2z + x^2 + \sin z)$.
>
> (b) $P = xz$, $Q = y$, $R = xy$: $P_z = x$ but $R_x = y$. These differ (for example at $(1, 0, 0)$), so the differential is not exact. (Also $Q_z = 0 \ne x = R_y$.)

> **Solution 19.7**
>
> Curl: $P = y$, $Q = z$, $R = x$, so $\nabla\times\mathbf{F} = \langle 0 - 1, 0 - 1, 0 - 1\rangle = \langle -1, -1, -1\rangle$.
>
> Line integral: the outward normal is compatible with the boundary circle counterclockwise seen from above. With $x = 2\cos t$, $y = 2\sin t$, $z = 0$: $y\,dx = -4\sin^2 t\,dt$, $z\,dy = 0$, $x\,dz = 0$. The integral is $-4\pi$.
>
> Flux: $\mathbf{n} = \langle x, y, z\rangle/2$, so $(\nabla\times\mathbf{F})\cdot\mathbf{n} = -(x + y + z)/2$. The $x$ and $y$ terms integrate to zero by symmetry. With $z = 2\cos\phi$, $dS = 4\sin\phi\,d\phi\,d\theta$: $\iint z\,dS = \int_0^{2\pi}\!\int_0^{\pi/2} 8\cos\phi\sin\phi\,d\phi\,d\theta = 8\pi$. So the flux is $-\tfrac12\cdot 8\pi = -4\pi$. Both sides equal $-4\pi$.

> **Solution 19.8**
>
> Curl: $\langle -1, -1, -1\rangle$ as in Solution 19.7. The surface is the graph of $z = 1 - x - y$ over the disk $x^2 + y^2 \le 4$, so with upward normal $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy = \langle 1, 1, 1\rangle\,dx\,dy$. Then $(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = -3\,dx\,dy$, and the flux is $-3\cdot 4\pi = -12\pi$.
>
> Line integral: the compatible boundary runs counterclockwise seen from above: $x = 2\cos t$, $y = 2\sin t$, $z = 1 - 2\cos t - 2\sin t$. Then $dx = -2\sin t\,dt$, $dy = 2\cos t\,dt$, $dz = (2\sin t - 2\cos t)\,dt$, and
>
> $y\,dx = -4\sin^2 t\,dt$, $\quad z\,dy = (2\cos t - 4\cos^2 t - 4\sin t\cos t)\,dt$, $\quad x\,dz = (4\sin t\cos t - 4\cos^2 t)\,dt$.
>
> The sum is $(-4\sin^2 t + 2\cos t - 8\cos^2 t)\,dt$, which integrates over $[0, 2\pi]$ to $-4\pi + 0 - 8\pi = -12\pi$. Both sides agree.

> **Solution 19.9**
>
> (a) Clockwise seen from above. Check at $(1, 0, 0)$: $\mathbf{n} = -\mathbf{i}$, $\mathbf{T} = -\mathbf{j}$, and $(-\mathbf{i})\times(-\mathbf{j}) = \mathbf{k}$, which points up into the hemisphere.
>
> (b) Clockwise seen from above. At $(1, 0, 1)$: $\mathbf{n} = \langle 1, 0, -1\rangle/\sqrt2$, $\mathbf{T} = -\mathbf{j}$, and $\langle 1, 0, -1\rangle\times\langle 0, -1, 0\rangle = \langle -1, 0, -1\rangle$, which points down the cone, into the surface. (This is the opposite of the "up and into the cone" normal of Section 19.5, as it should be.)
>
> (c) At $(1, 0, 0)$, $\mathbf{n} = \mathbf{i}$ and the surface lies in the direction $+\mathbf{j}$. We need $\mathbf{i}\times\mathbf{T} = \mathbf{j}$, so $\mathbf{T} = -\mathbf{k}$. The boundary circle in the $xz$-plane is traversed as $\langle\cos t, 0, -\sin t\rangle$, the parametrization in Mattuck's Example 1 (clockwise when drawn with $x$ to the right and $z$ up).
>
> (d) Bottom circle clockwise and top circle counterclockwise, seen from above. At $(1, 0, 0)$: $\mathbf{n} = -\mathbf{i}$, $\mathbf{T} = -\mathbf{j}$ gives $\mathbf{n}\times\mathbf{T} = \mathbf{k}$, up into the wall. At $(1, 0, 1)$: $\mathbf{T} = \mathbf{j}$ gives $(-\mathbf{i})\times\mathbf{j} = -\mathbf{k}$, down into the wall. Both are reversed from the outward case, as expected.

> **Solution 19.10**
>
> Curl: $P = xz - y$, $Q = yz + 2x$, $R = \tfrac12(x^2 + y^2) + z$. $\mathbf{i}$: $R_y - Q_z = y - y = 0$. $\mathbf{j}$: $P_z - R_x = x - x = 0$. $\mathbf{k}$: $Q_x - P_y = 2 - (-1) = 3$. So $\nabla\times\mathbf{F} = 3\mathbf{k}$.
>
> The curve lies on the cylinder $x^2 + y^2 = 9$ and goes once around counterclockwise (seen from above). Let $C_1$ be the circle of radius 3 in the plane $z = 0$, counterclockwise, and $S$ the band of the cylinder between $C_1$ and $C$ with outward normal. Its compatible boundary is $C_1$ (bottom, counterclockwise) and $-C$ (top, clockwise). On the wall $\mathbf{n}$ is horizontal, so $3\mathbf{k}\cdot\mathbf{n} = 0$. Theorem 19.7 gives $\oint_{C_1} - \oint_C = 0$.
>
> On $C_1$: $z = 0$, so $\mathbf{F}\cdot d\mathbf{r} = -y\,dx + 2x\,dy = (9\sin^2 t + 18\cos^2 t)\,dt$, integrating to $9\pi + 18\pi = 27\pi$. (Check by Stokes on the disk: $3\cdot 9\pi = 27\pi$.) So $\oint_C\mathbf{F}\cdot d\mathbf{r} = 27\pi \approx 84.82$.

> **Solution 19.11**
>
> Curl: $P = -2y$, $Q = 2x$, $R = xz$. $\mathbf{i}$: $R_y - Q_z = 0$. $\mathbf{j}$: $P_z - R_x = 0 - z = -z$. $\mathbf{k}$: $Q_x - P_y = 2 + 2 = 4$. So $\nabla\times\mathbf{F} = \langle 0, -z, 4\rangle$.
>
> (a) Top disk, $z = 3$, $\mathbf{n} = \mathbf{k}$: $(\nabla\times\mathbf{F})\cdot\mathbf{k} = 4$, flux $4\cdot 4\pi = 16\pi$. Wall: $\mathbf{n} = \langle x, y, 0\rangle/2$, $dS = 2\,d\theta\,dz$, $y = 2\sin\theta$, so $(\nabla\times\mathbf{F})\cdot\mathbf{n} = -zy/2 = -z\sin\theta$, and the flux is $\int_0^3\!\int_0^{2\pi}(-z\sin\theta)\,2\,d\theta\,dz = 0$ because $\int_0^{2\pi}\sin\theta\,d\theta = 0$. Total: $16\pi$.
>
> (b) The boundary of $S$ is the bottom circle $x^2 + y^2 = 4$, $z = 0$, counterclockwise seen from above (outward normal on the wall). There $\mathbf{F}\cdot d\mathbf{r} = -2y\,dx + 2x\,dy = (8\sin^2 t + 8\cos^2 t)\,dt$, so the integral is $16\pi$. The two answers agree.

> **Solution 19.12**
>
> (a) The $\mathbf{i}$-component of $\nabla\times(\varphi\mathbf{F})$ is $(\varphi R)_y - (\varphi Q)_z = \varphi_yR + \varphi R_y - \varphi_zQ - \varphi Q_z = \varphi(R_y - Q_z) + (\varphi_yR - \varphi_zQ)$. The first bracket is the $\mathbf{i}$-component of $\varphi\,\nabla\times\mathbf{F}$, and $\varphi_yR - \varphi_zQ$ is the $\mathbf{i}$-component of $\nabla\varphi\times\mathbf{F} = \langle\varphi_x, \varphi_y, \varphi_z\rangle\times\langle P, Q, R\rangle$. The $\mathbf{j}$- and $\mathbf{k}$-components follow by the same computation with the letters permuted cyclically ($x \to y \to z \to x$, $P \to Q \to R \to P$).
>
> (b) Let $r^2 = x^2 + y^2$. Then $\nabla\times\langle -y, x, 0\rangle = 2\mathbf{k}$, and $\nabla\varphi = \langle -2x, -2y, 0\rangle/r^4$. The cross product $\langle -2x, -2y, 0\rangle\times\langle -y, x, 0\rangle$ has zero $\mathbf{i}$- and $\mathbf{j}$-components and $\mathbf{k}$-component $(-2x)(x) - (-2y)(-y) = -2(x^2 + y^2)$. So $\nabla\varphi\times\mathbf{F} = -2r^2\mathbf{k}/r^4 = -2\mathbf{k}/r^2$, while $\varphi\,\nabla\times\mathbf{F} = 2\mathbf{k}/r^2$. The sum is $\mathbf{0}$, off the $z$-axis.

> **Solution 19.13**
>
> (a) If $\mathbf{F} = \nabla\times\mathbf{G}$, Theorem 19.6 gives $\nabla\cdot\mathbf{F} = 0$. But $\nabla\cdot\langle x, y, z\rangle = 3$. Contradiction.
>
> (b) Suppose $\mathbf{F} = \nabla\times\mathbf{G}$. Let $C$ divide the sphere of radius $b$ into caps $S_1$ and $S_2$, both with the outward normal, and orient $C$ compatibly with $S_1$; then $-C$ is compatible with $S_2$. On the sphere $\mathbf{F} = b\,\mathbf{n}$, so $\mathbf{F}\cdot\mathbf{n} = b$. By Stokes on $S_1$: $\oint_C\mathbf{G}\cdot d\mathbf{r} = \iint_{S_1}\mathbf{F}\cdot\mathbf{n}\,dS = b\cdot\text{area}(S_1) > 0$. By Stokes on $S_2$: $-\oint_C\mathbf{G}\cdot d\mathbf{r} = b\cdot\text{area}(S_2) > 0$. So the same number $\oint_C\mathbf{G}\cdot d\mathbf{r}$ is both positive and negative, which is impossible. Hence no such $\mathbf{G}$ exists. (Adding the two equations shows the flux through the whole sphere, $b\cdot 4\pi b^2 = 4\pi b^3$, would have to be $0$.)

> **Solution 19.14**
>
> With the $x$-axis to the right and the $z$-axis up, the $y$-axis points *into* the page, because $\mathbf{k}\times\mathbf{i} = \mathbf{j}$ and the right-hand rule then forces $\mathbf{j}$ away from the viewer. A curve counterclockwise in this picture, walked with $D$ on the left, needs the head pointing toward the viewer, which is $-\mathbf{j}$. So the compatible normal is $\mathbf{n} = -\mathbf{j}$, not $\mathbf{j}$. (Check with the vector test: at the rightmost point of a circle centred at the origin, $\mathbf{T} = \mathbf{k}$ and $(-\mathbf{j})\times\mathbf{k} = -\mathbf{i}$ points into the disk.)
>
> On $C$, $y$ is constant, so $dy = 0$ and $\oint_C\mathbf{F}\cdot d\mathbf{r} = \oint_C P\,dx + R\,dz$. The $\mathbf{j}$-component of the curl is $P_z - R_x$, so $(\nabla\times\mathbf{F})\cdot(-\mathbf{j}) = R_x - P_z$, and $dS = dx\,dz$ on the flat region. Stokes' theorem gives $\oint_C P\,dx + R\,dz = \iint_D (R_x - P_z)\,dx\,dz$, which is Green's theorem with $x$ in the role of the first coordinate and $z$ in the role of the second. Using $\mathbf{j}$ would have produced the wrong sign.

> **Solution 19.15**
>
> (a) Yes: the octant is convex, so any loop can be shrunk to a point along straight segments toward a point inside, staying in the octant.
>
> (b) No: a small loop going once around the tube of the torus (around its circular core) cannot be shrunk without crossing the solid torus.
>
> (c) Yes: any loop can be moved off a point of the inner sphere and shrunk around it; the region is like space minus a ball.
>
> (d) (i) No: like space minus the $z$-axis. (ii) Yes (Section 19.10). (iii) No: a loop linking the circle is stuck. (iv) Yes: the letter H contains no closed loop, so any loop around one of its strokes can be slid off an end. (v) No: the letter R contains a closed bowl, and a loop through it is stuck, as for a circle. (vi) Yes: a loop around the ray slides off its free end.
>
> (e) No: a loop running once around the hole of the doughnut cannot be shrunk to a point inside the solid torus.

> **Solution 19.16**
>
> Write $s = x^2 + z^2$. (a) $\mathbf{i}$: $R_y - Q_z = 0 - 0 = 0$. $\mathbf{k}$: $Q_x - P_y = 0 - 0 = 0$. $\mathbf{j}$: $P_z - R_x = \dfrac{-s + 2z^2}{s^2} - \dfrac{s - 2x^2}{s^2} = \dfrac{-2s + 2z^2 + 2x^2}{s^2} = 0$.
>
> (b) On $C_1$: $x = \cos t$, $y = \sin t$, $z = 2$, $dz = 0$. Then $P\,dx = \dfrac{-2}{\cos^2 t + 4}(-\sin t)\,dt$ and $Q\,dy = \sin t\cos t\,dt$. Since $\dfrac{d}{dt}\arctan\dfrac{\cos t}{2} = \dfrac{-2\sin t}{4 + \cos^2 t}$, the first term integrates to $-\arctan\tfrac{\cos t}{2}\Big|_0^{2\pi} = 0$, and $\int_0^{2\pi}\sin t\cos t\,dt = 0$. So $\oint_{C_1}\mathbf{F}\cdot d\mathbf{r} = 0$.
>
> (c) On $C_2$: $x = 2\cos t$, $z = 2\sin t$, $y = 3$, $dy = 0$, $s = 4$. Then $P\,dx = \dfrac{-2\sin t}{4}(-2\sin t)\,dt = \sin^2 t\,dt$ and $R\,dz = \dfrac{2\cos t}{4}(2\cos t)\,dt = \cos^2 t\,dt$. So $\oint_{C_2}\mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi}dt = 2\pi$.
>
> (d) $C_1$ bounds the flat disk $x^2 + y^2 \le 1$, $z = 2$, which does not meet the $y$-axis (there $z = 0$). $\mathbf{F}$ is smooth on it with zero curl, so Stokes gives $0$ immediately. Every surface bounded by $C_2$ must cross the $y$-axis (at some point $(0, b, 0)$), where $\mathbf{F}$ is undefined, so Stokes' theorem cannot be applied. The domain, space minus the $y$-axis, is not simply connected, and the nonzero value $2\pi$ shows $\mathbf{F}$ is not conservative even though its curl is zero.

> **Solution 19.17**
>
> (a) Use $\rho_x = x/\rho$, $\rho_y = y/\rho$, $\rho_z = z/\rho$. With $P = \rho^nx$, $Q = \rho^ny$, $R = \rho^nz$: $R_y = n\rho^{n-1}(y/\rho)z = nyz\rho^{n-2}$ and $Q_z = n\rho^{n-1}(z/\rho)y = nyz\rho^{n-2}$, so $R_y - Q_z = 0$, and the other components vanish by the same computation with letters exchanged. The domain is all of space if $n \ge 0$ and space minus the origin if $n < 0$; both are simply connected, so by Theorem 19.8 $\mathbf{F}_n$ is a gradient field.
>
> (b) For $n \ne -2$: $f = \dfrac{\rho^{n+2}}{n + 2}$, since $f_x = \rho^{n+1}\cdot\dfrac{x}{\rho} = \rho^nx$, and similarly for $y$, $z$. For $n = -2$: $f = \ln\rho$, as in Worked example 19.11.
>
> (c) The endpoints have $\rho = 1$ and $\rho = 5$. For $n = 1$: $\tfrac13(5^3 - 1^3) = \tfrac{124}{3}$. For $n = -2$: $\ln 5 - \ln 1 = \ln 5 \approx 1.609$. For $n = -3$: $f = -1/\rho$, so the work is $-\tfrac15 + 1 = \tfrac45$.

> **Solution 19.18**
>
> Write $s = \sin t$, $c = \cos t$ (constants, since $t$ is fixed). $P = \omega zs$, $Q = -\omega zc$, $R = \omega(-xs + yc)$.
>
> (a) $P_x + Q_y + R_z = 0 + 0 + 0 = 0$. By the divergence theorem the net flux out of any closed surface is $0$.
>
> (b) $\mathbf{i}$: $R_y - Q_z = \omega c - (-\omega c) = 2\omega c$. $\mathbf{j}$: $P_z - R_x = \omega s - (-\omega s) = 2\omega s$. $\mathbf{k}$: $Q_x - P_y = 0$. So $\nabla\times\mathbf{v} = 2\omega\langle\cos t, \sin t, 0\rangle = 2\omega\,\mathbf{n}_t$. The fastest spin is with the axle along $\mathbf{n}_t$, at angular velocity $\tfrac12|\nabla\times\mathbf{v}| = \omega$. It is the same at every point of space.
>
> (c) $\mathbf{n}_t\cdot\mathbf{v} = \omega(zsc - zcs) = 0$, and $\mathbf{r}\cdot\mathbf{v} = \omega(xzs - yzc - xzs + yzc) = 0$. Also $\mathbf{n}_t\times\mathbf{r} = \langle s z - 0,\ 0 - cz,\ cy - sx\rangle$, which is $\mathbf{v}/\omega$. So at each instant the fluid rotates rigidly about the axis $\mathbf{n}_t$ with angular speed $\omega$, consistent with $\nabla\times(\boldsymbol{\omega}\times\mathbf{r}) = 2\boldsymbol{\omega}$ from Section 19.4; and the axis $\mathbf{n}_t$ itself turns around the $z$-axis as time passes. The course's solution describes the result as a swirling motion that anyone riding the flow "will probably regret".
>
> (d) With $\omega = 3$, $t = \pi/4$: $\nabla\times\mathbf{v} = 6\langle\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}, 0\rangle = \langle 3\sqrt2, 3\sqrt2, 0\rangle$. A wheel with axle along $\mathbf{i}$ spins at $\tfrac12\cdot 3\sqrt2 = \tfrac{3\sqrt2}{2} \approx 2.121$.

## 19.13 Summary

Line integrals in space work exactly as in the plane, with one more term: parametrize the curve and integrate $P\,dx + Q\,dy + R\,dz$. Gradient fields are path independent and conservative, by the fundamental theorem for line integrals, and the test for being a gradient now has three equations, one for each pair of variables. Those three equations are the components of the curl $\nabla\times\mathbf{F} = \langle R_y - Q_z, P_z - R_x, Q_x - P_y\rangle$, a new vector field that measures rotation: a small paddle wheel with axle $\mathbf{u}$ spins at $\tfrac12(\nabla\times\mathbf{F})\cdot\mathbf{u}$.

Stokes' theorem converts the work around a closed curve into the flux of the curl through any surface bounded by the curve, provided the two are compatibly oriented (walk along $C$ with your head along $\mathbf{n}$ and $S$ on your left). Green's theorem is its flat special case; the proof reduces graphs to Green's theorem one component at a time and glues pieces along cancelling edges. Because $\nabla\cdot(\nabla\times\mathbf{F}) = 0$, the flux of a curl through a closed surface is zero, which is why the choice of surface never matters. Surfaces with several boundary curves are handled by the extended theorem. Finally, zero curl implies a gradient field on simply connected regions, those in which every loop bounds a surface; space minus a point qualifies, space minus a line or a circle does not, and fields like $\langle -y, x, 0\rangle/(x^2 + y^2)$ show what goes wrong.

- Work: $\int_C\mathbf{F}\cdot d\mathbf{r} = \int_{t_0}^{t_1}\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt = \int_C P\,dx + Q\,dy + R\,dz = \int_C\mathbf{F}\cdot\mathbf{T}\,ds$.
- Gradient fields: $\int_C\nabla f\cdot d\mathbf{r} = f(B) - f(A)$; find $f$ by a staircase path or by antidifferentiating one variable at a time.
- Curl: $\nabla\times\mathbf{F}$ by the symbolic determinant; rigid rotation $\boldsymbol{\omega}\times\mathbf{r}$ has curl $2\boldsymbol{\omega}$.
- Stokes: $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS$, compatible orientations, $\mathbf{F}$ smooth on $S$.
- Identities: $\nabla\times\nabla f = \mathbf{0}$ and $\nabla\cdot\nabla\times\mathbf{F} = 0$; the flux of a curl depends only on the boundary curve.
- Extended Stokes: sum the line integrals over all boundary curves, each compatibly oriented.
- Topology: on a simply connected region, $\mathbf{F} = \nabla f \Leftrightarrow \nabla\times\mathbf{F} = \mathbf{0} \Leftrightarrow$ path independence; around the $z$-axis the vortex field has circulation $2\pi$ per turn.

This completes the integral theorems of the course. Chapter 20 applies them to physics.

## Sources

Course: MIT OpenCourseWare, 18.02SC Multivariable Calculus, Fall 2010, Denis Auroux, [https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Unit 4, Part C, Sessions 88 to 95 and Problem Set 12.

- Session 88: Line Integrals in Space; Session 89: Gradient Fields and Potential Functions; Session 90: Curl in 3D; Session 91: Stokes' Theorem; Session 92: Proof of Stokes' Theorem; Session 93: Example; Session 94: Simply Connected Regions; Topology; Session 95: Stokes' Theorem and Surface Independence (OCW session pages).
- 18.02 Fall 2007, Lecture 30 video transcript: line integrals in space, the example $\langle yz, xz, xy\rangle$ on two paths, the three-equation gradient test, both methods for potentials, the definition of curl and del cross F, rotation about the $z$-axis (Sections 19.2 to 19.4).
- 18.02 Fall 2007, Lecture 31 video transcript: curl examples (translation, stretching, rotation), statement of Stokes' theorem, orientation rules (walking, right hand, the cone, the cylinder), Green's theorem as a special case, hypotheses, the tiling sketch of the proof, the example $\langle z, x, y\rangle$ on a paraboloid (Sections 19.4 to 19.7).
- 18.02 Fall 2007, Lecture 32 video transcript: simply connected regions, the proof that zero curl implies conservative, the Möbius strip, surface independence and $\nabla\cdot\nabla\times\mathbf{F} = 0$, the torus remark, the review of the three integrals and the three theorems (Sections 19.9 to 19.11).
- A. Mattuck, notes V11 "Line Integrals in Space", V12 "Gradient Fields in Space", V13.1-2 "Stokes' Theorem" (motivation, compatible orientation, Examples 1 and 2, relation to Green, the paddle-wheel interpretation), V13.3 "Stokes' Theorem" (proof for graphs), V14 "Some Topological Questions" (one-sided surfaces, the cone construction, simply connected regions, the vortex field, homologous curves, the generalized Stokes theorem), V15.1 "Del Operator".
- Recitations 63 (line integral on a helix), 64 (conservative fields and exact differentials), 65 (Stokes' theorem on a hemisphere), 66 (extended Stokes' theorem), 67 (simply connected regions), 68 (more Stokes' theorem: $\rho^n\langle x, y, z\rangle$), 69 (consequences of Stokes' theorem: the radial field is not a curl): transcripts.
- Problems and solutions: Work Along a Space Curve; Gradient Fields and Potential Functions; Curl in 3D; Stokes' Theorem; Extended Stokes' Theorem; Surface Independence.
- Problem Set 12, Part I (supplementary problems 6D to 6H) and Part II, Problems 1 to 4, with solutions. Exercises 1, 5 to 8, 10 to 13, 15 to 18 adapt the course problems named in each exercise; Worked examples 19.6, 19.10 and 19.11 adapt Problems: Stokes' Theorem, Problems: Extended Stokes' Theorem and Problem Set 12, Problem 2. Fields, regions and numbers are changed wherever the original has free choices, and all solutions are the author's.
- Supplementary (beyond the course): the vector test "$\mathbf{n}\times\mathbf{T}$ points into the surface", the name vorticity, the remark on storms, and Ampère's law for the field of a straight wire.
