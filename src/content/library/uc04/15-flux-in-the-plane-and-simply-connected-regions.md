## 15.1 How much water gets through the net?

Stretch a fishing net across a river. Water passes through the mesh, and an engineer wants to know how many cubic metres of water cross the line of the net every second. The current is not uniform: it runs fast in the middle, slowly near the banks, perhaps backwards in an eddy. The net itself may be curved. What the engineer needs is a way to add up, along the whole net, how strongly the water is moving *across* it.

Chapter 12 built a line integral that adds up how strongly a field pushes *along* a curve: the work $\int_C \mathbf{F}\cdot\mathbf{T}\,ds$. Lecture 23 of 18.02 introduces its partner. The lecturer calls flux "another kind of line integral": instead of the tangential component $\mathbf{F}\cdot\mathbf{T}$ we integrate the normal component $\mathbf{F}\cdot\mathbf{n}$. Work measures how much you move with or against the field as you travel along $C$; flux measures how much of the field passes through $C$ from one side to the other.

That one change of component has large consequences. Green's theorem from Chapter 14 has a second form, the *normal form*, which turns flux out of a closed curve into a double integral of a new quantity, the **divergence**. The divergence measures how much a flow is being fed at each point: it is the local source rate. And once we ask what happens when a field is undefined at a single point, both forms of Green's theorem lead to the same question: exactly when does zero curl guarantee that a field is conservative? The answer is a property of the *shape* of the domain, called being **simply connected**. Chapter 13 met the warning sign (the swirl field with zero curl and circulation $2\pi$); this chapter settles the question.

Throughout, $\mathbf{F} = \langle M, N\rangle = M\,\mathbf{i} + N\,\mathbf{j}$ is a vector field in the plane, and $\operatorname{curl}\mathbf{F} = N_x - M_y$ as in Chapter 13.

## 15.2 Flux of a field across a curve

### Which way is "across"?

A curve in the plane has two sides, so "across" needs a direction. At each point of a directed curve $C$ there are two unit vectors perpendicular to the unit tangent $\mathbf{T}$, one on each side. The course fixes the choice once and for all:

> **Definition: the unit normal of a directed curve**
>
> At each point of a directed curve $C$, the unit normal $\mathbf{n}$ is the unit tangent $\mathbf{T}$ rotated $90^\circ$ **clockwise**. Walking along $C$ in its direction, $\mathbf{n}$ points to your right.

Rotating a vector $\langle a, b\rangle$ clockwise by a right angle gives $\langle b, -a\rangle$. You can check this on the compass directions: east $\langle 1, 0\rangle$ goes to south $\langle 0, -1\rangle$, and north $\langle 0, 1\rangle$ goes to east $\langle 1, 0\rangle$. So

$$
\mathbf{T} = \langle a, b\rangle \quad\Longrightarrow\quad \mathbf{n} = \langle b, -a\rangle .
$$

The new vector has the same length as $\mathbf{T}$ (namely 1) and is perpendicular to it, since $\langle a, b\rangle\cdot\langle b, -a\rangle = ab - ba = 0$.

Two remarks. First, for a closed curve traversed **counterclockwise**, your right-hand side is the outside, so $\mathbf{n}$ is the *outward* normal. This is why the counterclockwise (positive) orientation is the standard one for flux out of a region. Second, Mattuck's notes warn that this choice is the opposite of the convention used in kinematics, where $\mathbf{T}$ and the normal form a right-handed pair. The choice of $\mathbf{n}$ depends on the context; the clockwise rule is the one that makes Green's theorem work for flows.

### A uniform flow across a straight segment

Start with the simplest case, which contains the whole idea. Let $\mathbf{F}$ be a constant vector field, a uniform flow with velocity $\mathbf{F}$ everywhere, and let $C$ be a straight segment of length $L$ with unit normal $\mathbf{n}$. How much fluid crosses $C$ per unit time?

Think of the fluid as a thin sheet of water of unit depth in a shallow tank, as Mattuck suggests. In a short time $\Delta t$ every particle moves by the vector $\mathbf{F}\,\Delta t$. The particles that cross $C$ during that time are exactly those that started in the parallelogram with one side along $C$ (length $L$) and the other side $\mathbf{F}\,\Delta t$, lying on the upstream side of $C$. Its area is base times height. The base is $L$. The height is the component of $\mathbf{F}\,\Delta t$ perpendicular to $C$, which is $(\mathbf{F}\cdot\mathbf{n})\,\Delta t$. So

$$
\text{fluid crossing } C \text{ in time } \Delta t = L\,(\mathbf{F}\cdot\mathbf{n})\,\Delta t, \qquad \text{rate} = (\mathbf{F}\cdot\mathbf{n})\,L .
$$

The tangential part of $\mathbf{F}$ slides fluid along the segment and carries nothing across, which is why only $\mathbf{F}\cdot\mathbf{n}$ appears. Mattuck gives a second argument: by conservation of mass, what crosses $C$ equals what crosses a segment $C'$ perpendicular to the flow, of length $L\cos\theta$, where $\theta$ is the angle between $\mathbf{F}$ and $\mathbf{n}$; across $C'$ the flow is head-on, giving $|\mathbf{F}|\,L\cos\theta = (\mathbf{F}\cdot\mathbf{n})\,L$.

The sign carries information. If $\mathbf{F}\cdot\mathbf{n} > 0$ the fluid crosses from left to right (as you face along $C$); if $\mathbf{F}\cdot\mathbf{n} < 0$ it crosses from right to left and the rate is negative. Units: with $\mathbf{F}$ in metres per second and $L$ in metres, the rate is in square metres per second, the area of water sheet crossing per second. If $\mathbf{F}$ is instead the *mass flow* $\delta\mathbf{v}$ (density times velocity), as in Mattuck's notes, the same number is the mass crossing per unit time.

<!-- visual:f15-1 -->

The figure shows the parallelogram construction. On the left, a uniform flow crosses a segment; the shaded parallelogram is the fluid that crosses in time $\Delta t$, and its height is the normal component $\mathbf{F}\cdot\mathbf{n}$ times $\Delta t$. On the right, a counterclockwise closed curve and an open curve are drawn with their normals: for the closed curve every normal points outward, and for the open curve every normal points to the right of the direction of travel.

### The definition for any curve and any field

For a curved $C$ and a field that varies from point to point, follow the same procedure that turned work into a line integral. Cut $C$ into small pieces of lengths $\Delta s_1, \ldots, \Delta s_n$. Each piece is nearly straight, and $\mathbf{F}$ is nearly constant on it, say equal to $\mathbf{F}_k$, with normal $\mathbf{n}_k$. By the segment formula the piece carries about $(\mathbf{F}_k\cdot\mathbf{n}_k)\,\Delta s_k$ per unit time. Add, and let the pieces shrink.

> **Definition: flux across a curve**
>
> The **flux** of $\mathbf{F}$ across the directed curve $C$ is
>
> $\displaystyle \int_C \mathbf{F}\cdot\mathbf{n}\,ds = \lim_{\max\Delta s_k\to 0}\ \sum_k (\mathbf{F}_k\cdot\mathbf{n}_k)\,\Delta s_k ,$
>
> where $\mathbf{n}$ is the unit normal pointing to the right of the direction of travel. If $\mathbf{F}$ is a velocity field, the flux is the net rate at which fluid crosses $C$, counting left-to-right crossings positively and right-to-left crossings negatively.

The lecturer stresses the comparison with work. Both are line integrals of a dot product with a unit vector attached to the curve; work uses $\mathbf{T}$, flux uses $\mathbf{n}$. "For a mathematician these are two line integrals that you set up and compute in pretty much the same way" (Lecture 23).

An analogy helps, and it is worth saying where it breaks. The flux is like a counter on the net that clicks once for every litre passing left to right and clicks backwards for every litre passing right to left. The analogy breaks in two places. First, the counter sees only the *net* result: in a round tank with fluid rotating, a net stretched along a diameter has water going one way on one half and the other way on the other half, and the lecture points out that the total can be zero although water crosses everywhere. Second, the word "flux" is used for fields that do not move anything at all, such as electric fields; Mattuck mentions the flux of an electromagnetic field. The mathematics is the same; the physical picture of moving fluid is only one reading of it.

### Fluxes you can see without computing

When the field is simply related to the curve, the flux can be read off from the picture. Two situations recur.

- If $\mathbf{F}$ is tangent to $C$ at every point, then $\mathbf{F}\cdot\mathbf{n} = 0$ and the flux is $0$: the fluid slides along the curve and never crosses it.
- If $\mathbf{F}$ is normal to $C$ with constant normal component $\mathbf{F}\cdot\mathbf{n} = k$, then the flux is $k$ times the length of $C$.

The lecture's examples are the two basic fields on a circle $C$ of radius $a$ about the origin, counterclockwise. For the radial field $\mathbf{F} = \langle x, y\rangle$, the outward normal at $(x, y)$ is $\langle x, y\rangle/a$, so $\mathbf{F}$ is parallel to $\mathbf{n}$ and $\mathbf{F}\cdot\mathbf{n} = |\mathbf{F}| = a$. The flux is $a\cdot 2\pi a = 2\pi a^2$, positive because the fluid flows out. For the rotation field $\langle -y, x\rangle$, the field is tangent to every circle about the origin, so the flux is $0$.

> **Worked example 15.1: four fluxes by geometry**
>
> (a) $\mathbf{F} = \langle x, y\rangle/\sqrt{x^2 + y^2}$ across the circle of radius $5$ about the origin, counterclockwise. The field is the unit vector pointing away from the origin, which on this circle is exactly the outward normal. So $\mathbf{F}\cdot\mathbf{n} = 1$ and the flux is the length of the circle, $10\pi \approx 31.42$.
>
> (b) $\mathbf{F} = (x^2 + y^2)\langle -y, x\rangle$ across the same circle. The field is a multiple of $\langle -y, x\rangle$, tangent to the circle. Flux $0$.
>
> (c) $\mathbf{F} = \langle 2, 0\rangle$ across the vertical segment from $(1, -2)$ to $(1, 2)$. Here $\mathbf{T} = \langle 0, 1\rangle$ (north), so $\mathbf{n} = \langle 1, 0\rangle$ (east). Then $\mathbf{F}\cdot\mathbf{n} = 2$ and the length is $4$: flux $8$. The flow is eastward, from the left of a northbound walker to the right, so the sign is positive.
>
> (d) The same field across the segment from $(0, 0)$ to $(3, 4)$. Now $\mathbf{T} = \langle 3, 4\rangle/5$ and $\mathbf{n} = \langle 4, -3\rangle/5$, so $\mathbf{F}\cdot\mathbf{n} = 8/5$; the length is $5$, so the flux is $8$ again.
>
> Parts (c) and (d) give the same answer for a reason. An eastward stream only "sees" how much north–south extent a segment has: both segments rise by $4$, so both intercept the same amount of the flow. Section 15.3 turns this observation into a formula.

> **Warning: orientation decides the sign**
>
> Reversing the direction of $C$ reverses $\mathbf{T}$, hence reverses $\mathbf{n}$, hence changes the sign of the flux. For a closed curve traversed clockwise, $\mathbf{n}$ points *inward* and the integral measures flux *into* the region. Always draw $\mathbf{T}$ and $\mathbf{n}$ before trusting a sign. Even the course's own posted materials show how easy this is to get wrong: for $\mathbf{F} = 3\langle -1, 1\rangle$ across the segment from $(0, 0)$ to $(1, 1)$, Recitation 47 correctly finds $\mathbf{F}\cdot\mathbf{n} = -3\sqrt2$ and flux $-6$ (the field points opposite to $\mathbf{n} = \langle 1, -1\rangle/\sqrt2$), while the posted solution sheet for the same problem prints $6$ although its text says the field points opposite to $\mathbf{n}$.

### Experiment: a uniform flow and a segment

<!-- visual:i15-1 -->

In the interactive you choose the two components of a uniform field and drag the end points $P$ and $Q$ of a segment. The display shows $\mathbf{T}$, $\mathbf{n}$, the crossing parallelogram, and the readouts $L$, $\mathbf{F}\cdot\mathbf{n}$ and the flux $(\mathbf{F}\cdot\mathbf{n})L$. Things to try: rotate the segment until the flux is zero (the segment is then parallel to $\mathbf{F}$); swap $P$ and $Q$ and watch the sign flip; and slide $Q$ horizontally while keeping its height fixed for a field with $M = 0$, so that only the $x$ extent changes. The default setting, $\mathbf{F} = \langle 1, 2\rangle$ with $P = (0, 0)$ and $Q = (3, 1)$, gives $L = \sqrt{10}$, $\mathbf{F}\cdot\mathbf{n} = -5/\sqrt{10}$ and flux $-5$: the fluid crosses from right to left.

## 15.3 Computing flux in components

### Turning $\mathbf{n}\,ds$ into differentials

For work we never computed $\mathbf{F}\cdot\mathbf{T}$ directly. We wrote $\mathbf{T}\,ds = d\mathbf{r} = \langle dx, dy\rangle$ and integrated $M\,dx + N\,dy$ (Chapter 12). The same trick works for flux. Since $\mathbf{n}$ is $\mathbf{T}$ rotated clockwise by $90^\circ$, the vector $\mathbf{n}\,ds$ is $\mathbf{T}\,ds = \langle dx, dy\rangle$ rotated the same way, and the rotation rule $\langle a, b\rangle \mapsto \langle b, -a\rangle$ gives

$$
\mathbf{n}\,ds = \langle dy,\ -dx\rangle, \qquad \mathbf{F}\cdot\mathbf{n}\,ds = M\,dy - N\,dx .
$$

The differentials here are shorthand, so let us check the claim honestly with a parametrization. Let $C$ be traced by $\mathbf{r}(t) = \langle x(t), y(t)\rangle$ for $t_0 \le t \le t_1$ with $\mathbf{r}'(t) \ne \mathbf{0}$, in the direction of $C$. Then

$$
\mathbf{T} = \frac{\langle x'(t), y'(t)\rangle}{|\mathbf{r}'(t)|}, \qquad ds = |\mathbf{r}'(t)|\,dt, \qquad \mathbf{n} = \frac{\langle y'(t), -x'(t)\rangle}{|\mathbf{r}'(t)|} .
$$

Multiplying, the speed $|\mathbf{r}'(t)|$ cancels:

$$
\mathbf{F}\cdot\mathbf{n}\,ds = \frac{M\,y'(t) - N\,x'(t)}{|\mathbf{r}'(t)|}\,|\mathbf{r}'(t)|\,dt = \big(M\,y'(t) - N\,x'(t)\big)\,dt .
$$

So the flux is an ordinary single integral once the curve is parametrized:

$$
\int_C \mathbf{F}\cdot\mathbf{n}\,ds = \int_C M\,dy - N\,dx = \int_{t_0}^{t_1}\Big(M\big(x(t), y(t)\big)\,\frac{dy}{dt} - N\big(x(t), y(t)\big)\,\frac{dx}{dt}\Big)\,dt .
$$

This is exactly how work integrals were evaluated, with $M\,dx + N\,dy$ replaced by $-N\,dx + M\,dy$. As with work, the value does not depend on which parametrization is used, provided it runs in the direction of $C$; running backwards changes the sign. The lecturer admits he has no good mnemonic for which term gets the minus sign; his advice in the exam review (Lecture 24) is to draw the little picture: $\mathbf{T}\,ds = \langle dx, dy\rangle$ along the curve, and $\mathbf{n}\,ds$ is that vector turned clockwise, $\langle dy, -dx\rangle$.

### Uniform fields: only the end points matter

If $M$ and $N$ are constants, the integral can be done for any curve at once:

$$
\int_C M\,dy - N\,dx = M\,(y_Q - y_P) - N\,(x_Q - x_P) = M\,\Delta y - N\,\Delta x ,
$$

where $C$ runs from $P$ to $Q$. This explains Worked example 15.1 (c) and (d): with $M = 2$, $N = 0$ both segments have $\Delta y = 4$ and flux $2\cdot 4 = 8$. It also checks the interactive's default: $1\cdot 1 - 2\cdot 3 = -5$.

> **Worked example 15.2: flux across a parabola**
>
> Find the flux of $\mathbf{F} = \langle xy,\ y^2\rangle$ across the arc of $y = x^2$ from $(0, 0)$ to $(1, 1)$.
>
> Use $x$ as the parameter: $x = x$, $y = x^2$, $0 \le x \le 1$, so $dy = 2x\,dx$. Then $M = x\cdot x^2 = x^3$ and $N = (x^2)^2 = x^4$, and
>
> $\displaystyle M\,dy - N\,dx = x^3\cdot 2x\,dx - x^4\,dx = (2x^4 - x^4)\,dx = x^4\,dx .$
>
> The flux is $\int_0^1 x^4\,dx = \tfrac15$.
>
> Sanity check on the sign. At $(\tfrac12, \tfrac14)$ the slope is $2x = 1$, so $\mathbf{T}$ points along $\langle 1, 1\rangle$ and $\mathbf{n}$ along $\langle 1, -1\rangle$ (down and to the right). The field there is $\langle \tfrac18, \tfrac1{16}\rangle$, and $\langle \tfrac18, \tfrac1{16}\rangle\cdot\langle 1, -1\rangle = \tfrac1{16} > 0$. The field crosses from the upper-left side to the lower-right side, matching the positive answer.

> **Worked example 15.3: a point source**
>
> Mattuck's notes compute the flux of the field $\mathbf{S} = \dfrac{\langle x, y\rangle}{x^2 + y^2}$ across a circle about the origin in two ways. Here is the computation for the circle of radius $3$, counterclockwise.
>
> *Geometrically.* $\mathbf{S}$ points straight away from the origin with length $\sqrt{x^2 + y^2}/(x^2 + y^2) = 1/r$. On the circle $r = 3$, $\mathbf{S}$ is parallel to the outward normal, so $\mathbf{S}\cdot\mathbf{n} = \tfrac13$. The circle has length $6\pi$. Flux $= \tfrac13\cdot 6\pi = 2\pi$.
>
> *In components.* With $x = 3\cos t$, $y = 3\sin t$: $dx = -3\sin t\,dt$, $dy = 3\cos t\,dt$ and $x^2 + y^2 = 9$. So
>
> $\displaystyle M\,dy - N\,dx = \frac{x\,dy - y\,dx}{x^2 + y^2} = \frac{9\cos^2 t + 9\sin^2 t}{9}\,dt = dt ,$
>
> and the flux is $\int_0^{2\pi}dt = 2\pi$.
>
> The radius $3$ dropped out. On a circle of radius $a$ the field has strength $1/a$ and the circle has length $2\pi a$; the product is always $2\pi$. Mattuck's reading: $\mathbf{S}$ is the flow of a single source of strength $2\pi$ placed at the origin. Whatever is pumped in at the origin must cross every circle around it. (Across the upper half of the circle alone the flux is $\int_0^{\pi}dt = \pi$, half the output, as symmetry demands.)

## 15.4 Green's theorem in normal form

### From a closed curve to the region inside

When $C$ is a closed curve, Chapter 14 showed that a work integral around it can be traded for a double integral over the region it encloses. Flux is also a line integral of the form $\int (\ldots)\,dx + (\ldots)\,dy$, so the same trade must be available. The lecturer announces it as "a version of Green's theorem for flux", and promises it is "not scarier than the other one".

Recall the setting of Green's theorem (Chapter 14). $C$ is a simple closed curve (it does not cross itself), traversed counterclockwise, which the course calls *positively oriented*. $R$ is the region inside $C$. The field $\mathbf{F} = \langle M, N\rangle$ has continuous first partial derivatives on a region containing $R$ and $C$. Then the *tangential form* says

$$
\oint_C M\,dx + N\,dy = \iint_R \big(N_x - M_y\big)\,dA .
$$

For a positively oriented closed curve the normal $\mathbf{n}$ points **out** of $R$. So $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds$ is the flux *out of* $R$: flow leaving $R$ counts positively and flow entering $R$ counts negatively.

> **Definition: divergence of a plane field**
>
> For $\mathbf{F} = \langle M, N\rangle$ with first partial derivatives, the **divergence** of $\mathbf{F}$ is the function
>
> $\displaystyle \operatorname{div}\mathbf{F} = \frac{\partial M}{\partial x} + \frac{\partial N}{\partial y} = M_x + N_y .$

The lecture points out that this is easier to remember than the curl: the first component differentiated by the first variable plus the second component differentiated by the second variable. No minus sign and no crossing over. Like the curl, it is a scalar function of $(x, y)$, not a vector.

> **Theorem 15.1 (Green's theorem in normal form)**
>
> Let $C$ be a positively oriented, piecewise smooth, simple closed curve with interior $R$, and let $\mathbf{F} = \langle M, N\rangle$ have continuous first partial derivatives on a region containing $C$ and $R$. Then
>
> $\displaystyle \oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \oint_C M\,dy - N\,dx = \iint_R \operatorname{div}\mathbf{F}\,dA = \iint_R \big(M_x + N_y\big)\,dA .$
>
> In words: the flux of $\mathbf{F}$ out of $R$ equals the double integral of the divergence over $R$.

**Proof.** Section 15.3 showed that $\oint_C\mathbf{F}\cdot\mathbf{n}\,ds = \oint_C -N\,dx + M\,dy$. This is a line integral of the form $\oint_C P\,dx + Q\,dy$ with new names $P = -N$ and $Q = M$. These are continuously differentiable wherever $M$ and $N$ are, so the tangential form of Green's theorem applies to the field $\langle P, Q\rangle$:

$$
\oint_C P\,dx + Q\,dy = \iint_R \big(Q_x - P_y\big)\,dA .
$$

Now translate back. $Q_x = M_x$, and $P_y = (-N)_y = -N_y$, so $Q_x - P_y = M_x + N_y = \operatorname{div}\mathbf{F}$. ∎

The proof is a renaming, nothing more, and the lecturer says so: "Just by renaming the components, I go from one form to the other one. So it is really the same theorem." What changes is the meaning. The tangential form computes the work a force does around a loop; the normal form computes how much fluid leaves a region. The new field $\langle -N, M\rangle$ is $\mathbf{F}$ rotated $90^\circ$ counterclockwise, and rotating the field counterclockwise has the same effect on the dot product as rotating the curve's direction clockwise: $\langle -N, M\rangle\cdot\mathbf{T} = \mathbf{F}\cdot\mathbf{n}$. Flux of $\mathbf{F}$ is work of the rotated field.

Here are the two forms side by side, as Mattuck's notes display them:

| | Tangential form | Normal form |
|---|---|---|
| Vector form | $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_R \operatorname{curl}\mathbf{F}\,dA$ | $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_R \operatorname{div}\mathbf{F}\,dA$ |
| In components | $\oint_C M\,dx + N\,dy = \iint_R (N_x - M_y)\,dA$ | $\oint_C M\,dy - N\,dx = \iint_R (M_x + N_y)\,dA$ |
| Left side means | work done by $\mathbf{F}$ around $C$ | flux of $\mathbf{F}$ out of $R$ |
| Integrand means | circulation per unit area | source rate per unit area |

### Examples

The lecture's first example checks the theorem against a computation already done. For $\mathbf{F} = \langle x, y\rangle$, $\operatorname{div}\mathbf{F} = 1 + 1 = 2$. Across the circle of radius $a$ about the origin the theorem gives $\iint_R 2\,dA = 2\pi a^2$, the same as the geometric computation of Section 15.2.

The lecture then makes a point that is easy to miss. Nothing in that computation used the position of the circle. *Any* positively oriented simple closed curve has flux of $\langle x, y\rangle$ equal to twice the area it encloses. If the circle is moved away from the origin, the field enters on the near side (negative contribution) and leaves faster on the far side (positive contribution), and the balance is still exactly $2\pi a^2$. The lecturer's "trick question", where to place the circle to make the flux largest, has the answer: it does not matter.

> **Worked example 15.4: an off-centre circle, both ways**
>
> Let $\mathbf{F} = \langle x, y\rangle$ and let $C$ be the circle of radius $2$ centred at $(5, -1)$, counterclockwise.
>
> *By the normal form.* $\operatorname{div}\mathbf{F} = 2$ and the disc has area $4\pi$, so the flux is $8\pi \approx 25.13$.
>
> *Directly.* Parametrize $x = 5 + 2\cos t$, $y = -1 + 2\sin t$, $0 \le t \le 2\pi$, so $dx = -2\sin t\,dt$ and $dy = 2\cos t\,dt$. Then
>
> $\displaystyle x\,dy - y\,dx = (5 + 2\cos t)(2\cos t)\,dt - (-1 + 2\sin t)(-2\sin t)\,dt .$
>
> Expand each product: the first is $10\cos t + 4\cos^2 t$; the second is $2\sin t - 4\sin^2 t$, and we subtract it. The integrand is $10\cos t - 2\sin t + 4(\cos^2 t + \sin^2 t) = 10\cos t - 2\sin t + 4$. Over a full period $\cos t$ and $\sin t$ integrate to zero, leaving $\int_0^{2\pi}4\,dt = 8\pi$. ✓
>
> The direct computation shows *how* the position washes out: the centre $(5, -1)$ only produces the terms $10\cos t - 2\sin t$, which cancel over the loop.

> **Worked example 15.5: verifying the theorem on a triangle**
>
> Let $\mathbf{F} = \langle x^2,\ xy\rangle$ and let $C$ be the boundary of the triangle with vertices $(0, 0)$, $(2, 0)$, $(0, 2)$, counterclockwise.
>
> *Double integral.* $\operatorname{div}\mathbf{F} = 2x + x = 3x$. The triangle is $0 \le x \le 2$, $0 \le y \le 2 - x$, so
>
> $\displaystyle \iint_R 3x\,dA = \int_0^2 3x(2 - x)\,dx = \Big[3x^2 - x^3\Big]_0^2 = 12 - 8 = 4 .$
>
> *Line integral* $\oint_C x^2\,dy - xy\,dx$, one side at a time.
>
> Bottom, $(0, 0)$ to $(2, 0)$: $y = 0$ and $dy = 0$, so the integrand is $0$.
>
> Hypotenuse, $(2, 0)$ to $(0, 2)$: $x = 2 - t$, $y = t$, $0 \le t \le 2$, so $dx = -dt$, $dy = dt$. The integrand is $x^2\,dt + xy\,dt = x(x + y)\,dt = 2(2 - t)\,dt$, and $\int_0^2 2(2 - t)\,dt = 4$.
>
> Left side, $(0, 2)$ to $(0, 0)$: $x = 0$, so both terms vanish.
>
> Total $0 + 4 + 0 = 4$. ✓ Both sides agree. Notice that the outward normal on the hypotenuse is $\langle 1, 1\rangle/\sqrt2$, and the field there, $\langle x^2, xy\rangle = x\langle x, y\rangle$, points away from the origin: all the outflow happens through the slanted side.

Recitation 48 verifies the theorem the same way for $\langle x, y\rangle$ on the upper half disc: the double integral is $2\cdot\tfrac{\pi}{2} = \pi$; on the diameter $y = 0$ and $dy = 0$, so it contributes nothing, and the semicircle contributes $\int_0^\pi(\cos^2 t + \sin^2 t)\,dt = \pi$.

## 15.5 Divergence: the source rate of a flow

### Flux out of a small rectangle

Green's theorem says flux out equals the integral of divergence. To learn what divergence *means*, shrink the region. Mattuck's notes give a derivation that does not use Green's theorem at all, and the reasoning is a model for how physical laws are turned into equations.

Take a small rectangle with lower-left corner $(x, y)$, width $\Delta x$ and height $\Delta y$, and estimate the flux across each side.

- Top side: the outward normal is $\mathbf{j}$, so $\mathbf{F}\cdot\mathbf{n} = N$, and the flux is about $N(x, y + \Delta y)\,\Delta x$.
- Bottom side: the outward normal is $-\mathbf{j}$, so the flux is about $-N(x, y)\,\Delta x$.
- Right side: normal $\mathbf{i}$, flux about $M(x + \Delta x, y)\,\Delta y$.
- Left side: normal $-\mathbf{i}$, flux about $-M(x, y)\,\Delta y$.

Pair the opposite sides. Top and bottom together give $\big(N(x, y + \Delta y) - N(x, y)\big)\Delta x$. The bracket is the change of $N$ over a step $\Delta y$, which is approximately $N_y\,\Delta y$ (the linear approximation of Chapter 7). Likewise the left and right sides give about $M_x\,\Delta x\,\Delta y$. Adding,

$$
\text{flux out of the small rectangle} \approx \big(M_x + N_y\big)\,\Delta x\,\Delta y = \operatorname{div}\mathbf{F}\;\Delta A .
$$

So **divergence is flux out per unit area**, in the limit of small regions:

$$
\operatorname{div}\mathbf{F}(x_0, y_0) = \lim_{R \to (x_0, y_0)} \frac{1}{\text{area}(R)}\oint_{\partial R}\mathbf{F}\cdot\mathbf{n}\,ds ,
$$

where $\partial R$ denotes the boundary of $R$, traversed positively, and $R$ shrinks down to the point $(x_0, y_0)$. Green's theorem then follows in spirit by adding up many small rectangles: the fluxes across shared inner sides cancel (each inner side is crossed once outward from each of its two neighbours, with opposite normals), leaving only the flux across the outer boundary.

A numerical sanity check. Take $\mathbf{F} = \langle x^2,\ \tfrac13 y^3 + x\rangle$, whose divergence is $2x + y^2$, and the square of side $h = \tfrac12$ centred at $(1, 1)$, that is $[\tfrac34, \tfrac54]\times[\tfrac34, \tfrac54]$. The four side fluxes, computed exactly, are: right $(\tfrac54)^2\cdot\tfrac12 = 0.78125$; left $-(\tfrac34)^2\cdot\tfrac12 = -0.28125$; top $\int_{3/4}^{5/4}\big(\tfrac13(\tfrac54)^3 + x\big)\,dx \approx 0.82552$; bottom $-\int_{3/4}^{5/4}\big(\tfrac13(\tfrac34)^3 + x\big)\,dx \approx -0.57031$. The total is $\approx 0.75521$, and dividing by the area $\tfrac14$ gives $\approx 3.0208$, close to $\operatorname{div}\mathbf{F}(1, 1) = 2 + 1 = 3$. The exact ratio is $3 + h^2/12$, which tends to $3$ as $h \to 0$.

<!-- visual:i15-2 -->

The interactive does this experiment for you. Choose the centre and the side $h$ of the square; the four side fluxes, their total, the ratio flux/area and the divergence at the centre are displayed. Shrink $h$ and watch the ratio converge to the divergence. Move the square to a point where the divergence is negative (try a centre with $x_0 < 0$ and $y_0 = 0$) and see that more flux enters than leaves.

### Sources, sinks and conservation of mass

Why should flux out of a region be anything but zero? Think again of a fluid of fixed density in a shallow tank. If more fluid leaves the small rectangle than enters it, and the amount inside is not changing, the extra must be coming from somewhere: someone is pouring fluid in from above. Mattuck calls this a *source*; a negative source, fluid being withdrawn, is a *sink*. Conservation of matter then says

$$
\text{flux out of the rectangle} = \text{source rate for the rectangle} ,
$$

and combining this with the computation above, $\operatorname{div}\mathbf{F}$ is the **source rate per unit area** at $(x, y)$. Adding over a region, the source rate for $R$ is $\iint_R\operatorname{div}\mathbf{F}\,dA$, and Green's theorem in normal form reads

$$
\text{total flux out of } R \text{ across } C = \text{total source rate inside } R .
$$

Mattuck adds a warning worth repeating: this does not *prove* conservation of matter from a mathematical theorem. Conservation of matter was an assumption used to interpret $\operatorname{div}\mathbf{F}$ as a source rate.

The lecture offers a second reading: divergence measures how much a flow *expands areas*. For a gas, a positive divergence means the gas spreads out to occupy more space. For water, which does not compress, the extra space can only be filled by extra water, which brings us back to sources. The lecturer then points out something striking about $\langle x, y\rangle$: its divergence is $2$ *everywhere*, not just at the origin. To produce this flow you need pumps adding water uniformly over the whole plane. A single spring at the origin would not do it: water from one spring slows down as it spreads, whereas $\langle x, y\rangle$ speeds up as it goes outward.

The field that *does* come from a single spring is the point source $\mathbf{S} = \langle x, y\rangle/(x^2 + y^2)$ of Worked example 15.3. Away from the origin, write $r^2 = x^2 + y^2$. By the quotient rule

$$
\frac{\partial}{\partial x}\,\frac{x}{x^2 + y^2} = \frac{(x^2 + y^2) - x\cdot 2x}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{r^4}, \qquad \frac{\partial}{\partial y}\,\frac{y}{x^2 + y^2} = \frac{x^2 - y^2}{r^4} ,
$$

so $\operatorname{div}\mathbf{S} = 0$ at every point except the origin, where $\mathbf{S}$ is not defined. Yet the flux out of every circle around the origin is $2\pi$. There is no contradiction with Green's theorem, because the theorem requires $\mathbf{F}$ to be continuously differentiable on *all* of $R$, and the disc contains the origin. All the source is concentrated at that one missing point. Section 15.7 makes this precise.

### A gallery of divergences

| Field $\mathbf{F}$ | $M_x$ | $N_y$ | $\operatorname{div}\mathbf{F}$ | Reading |
|---|---|---|---|---|
| $\langle a, b\rangle$ (constant) | $0$ | $0$ | $0$ | uniform translation: no sources |
| $\langle -y, x\rangle$ | $0$ | $0$ | $0$ | rigid rotation: no sources |
| $\langle x, y\rangle$ | $1$ | $1$ | $2$ | uniform expansion |
| $\langle x, 0\rangle$ | $1$ | $0$ | $1$ | stretching in the $x$ direction only |
| $\langle x, -y\rangle$ | $1$ | $-1$ | $0$ | stretches one way, squeezes the other |
| $\langle x, y\rangle/(x^2 + y^2)$ | $(y^2 - x^2)/r^4$ | $(x^2 - y^2)/r^4$ | $0$ for $r \ne 0$ | point source at the hole |

The lecturer's summary is that divergence is not sensitive to translation or rotation, but to expansion. Compare the curl of Chapter 13, which is sensitive to rotation and blind to expansion: $\operatorname{curl}\langle x, y\rangle = 0$ and $\operatorname{curl}\langle -y, x\rangle = 2$, the reverse of the divergence values. Mattuck's notes give the curl its matching physical meaning: twice the angular velocity of a tiny paddle wheel placed in the flow. For a linear field $\langle \alpha x + \beta y,\ \gamma x + \delta y\rangle$ the two numbers split the four coefficients between them: $\operatorname{div} = \alpha + \delta$ uses the diagonal coefficients and $\operatorname{curl} = \gamma - \beta$ uses the off-diagonal ones.

### Application: the equation of continuity

Problem Set 9 of the course carries the source-rate interpretation to flows that change in time, and the step is a good example of the normal form at work. Let $\rho(x, y, t)$ be the density of a fluid (mass per unit area of our thin sheet) and $\mathbf{v}(x, y, t)$ its velocity, and let $\mathbf{F} = \rho\,\mathbf{v}$ be the mass flow. Take any fixed region $R$ with boundary $C$. If no fluid is created or destroyed, the mass inside $R$ can change only through flow across $C$:

$$
\frac{d}{dt}\iint_R \rho\,dA = -\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = -\iint_R \operatorname{div}\mathbf{F}\,dA ,
$$

the minus sign because outward flux *reduces* the mass inside. (The divergence here is taken with respect to $x$ and $y$ only, with $t$ held fixed.) Moving the derivative inside the integral (legitimate for smooth $\rho$ and a fixed region) and collecting terms,

$$
\iint_R\Big(\frac{\partial\rho}{\partial t} + \operatorname{div}(\rho\,\mathbf{v})\Big)\,dA = 0 \quad\text{for every region } R .
$$

If a continuous function had a positive value somewhere, it would be positive on a small disc there and its integral over that disc would be positive; the same goes for negative values. So the integrand must vanish everywhere:

$$
\frac{\partial\rho}{\partial t} + \operatorname{div}(\rho\,\mathbf{v}) = 0 .
$$

This is the **equation of continuity**, one of the basic laws of fluid dynamics. For a steady flow ($\rho$ and $\mathbf{v}$ independent of $t$) it says $\operatorname{div}(\rho\mathbf{v}) = 0$: no sources and no sinks. Exercise 11 checks it on an expanding flow.

## 15.6 Using the normal form

The theorem is a computing tool in three ways.

**Replace a hard line integral by an easy double integral.** If the boundary is awkward to parametrize but the divergence is simple, integrate the divergence.

**Find the flux across part of a boundary.** If $C$ is made of pieces $C_1, \ldots, C_k$ and the fluxes across all but one piece are easy, the remaining one is the total (from the double integral) minus the others. Exam 3 of the course used this: the flux across three sides of a rectangle equals the total because the field happens to be tangent to the fourth side.

**Optimize over regions.** Among all positively oriented simple closed curves, which has the largest outward flux? Since the flux is $\iint_R\operatorname{div}\mathbf{F}\,dA$, the best $R$ contains every point where $\operatorname{div}\mathbf{F} > 0$ and none where it is negative (provided that set is bounded by a simple closed curve, as it is in Exercise 7).

> **Worked example 15.6: one side of a rectangle from the other three**
>
> Let $\mathbf{F} = \langle x^2 + y,\ e^x - xy\rangle$ and let $R$ be the rectangle $0 \le x \le 2$, $0 \le y \le 3$. Find the flux out of $R$ across its whole boundary, and across the three sides other than the left side $x = 0$.
>
> *Total.* $\operatorname{div}\mathbf{F} = 2x + (-x) = x$. So the flux out of $R$ is $\iint_R x\,dA = \int_0^3\int_0^2 x\,dx\,dy = 3\cdot 2 = 6$.
>
> *Left side.* On $x = 0$ the outward normal is $-\mathbf{i}$, so $\mathbf{F}\cdot\mathbf{n} = -M = -(0 + y) = -y$. With $ds = dy$, the flux is $\int_0^3 (-y)\,dy = -\tfrac92$: fluid enters through the left side.
>
> *The other three sides.* $6 - (-\tfrac92) = \tfrac{21}{2}$.
>
> The direct route would require integrals of $e^x$ and products along three sides; the theorem replaces all of that by one subtraction. Sanity check of the left-side sign: at $(0, 1)$ the field is $\langle 1, 1\rangle$, pointing into the rectangle (to the right), so the outward flux there is negative. ✓

> **Warning: the hypotheses**
>
> The theorem needs a *closed* curve, positively oriented, and a field that is continuously differentiable on the whole region inside. For a clockwise curve the left side is the flux *into* $R$, so the sign flips. For a field with a singular point inside $C$, such as $\mathbf{S}$ around the origin, the theorem does not apply directly: computing $\iint_R 0\,dA = 0$ would give the wrong answer $0$ instead of $2\pi$. And the lecture's exam review adds a caution in the other direction: the shortcut "line integral $=$ change of potential" (Chapter 13) is a statement about *work*; there is no such statement for flux, even for a gradient field (Exercise 17 (d) shows why).

## 15.7 Regions with holes: the extended Green's theorem

### The problem

Both forms of Green's theorem need the field to be continuously differentiable on the *whole* region inside $C$. Lecture 24 opens with the example that keeps breaking this hypothesis, the swirl field of Chapter 13,

$$
\mathbf{G} = \frac{\langle -y,\ x\rangle}{x^2 + y^2}, \qquad \operatorname{curl}\mathbf{G} = 0 \text{ wherever } (x, y) \ne (0, 0) .
$$

If a closed curve does not enclose the origin, Green's theorem applies and the circulation is $\iint_R 0\,dA = 0$. If it does enclose the origin, the theorem does not apply, and indeed the circulation around the unit circle is $2\pi$, not $0$. Its flux twin is the point source $\mathbf{S}$: zero divergence away from the origin, yet flux $2\pi$ out of every circle around it.

What *can* we say about a curve around the origin, say an ellipse or a square, without parametrizing it? The answer is to apply Green's theorem not to the region inside the curve, but to the region *between* the curve and a small circle around the trouble spot. That region has a hole, so first we need Green's theorem for regions with holes.

### Statement

Let $R$ be a bounded region whose boundary consists of several simple closed curves $C_1, \ldots, C_m$: one outer curve and one inner curve around each hole. **Orient each boundary curve so that the normal $\mathbf{n}$ points away from $R$.** Equivalently, walking along each boundary curve, the region $R$ is on your *left*. In practice: the outer curve runs counterclockwise and every inner curve runs clockwise.

> **Theorem 15.2 (extended Green's theorem)**
>
> Let $R$ be a region bounded by piecewise smooth simple closed curves $C_1, \ldots, C_m$, each oriented with $R$ on its left (outward normal pointing away from $R$), and let $\mathbf{F} = \langle M, N\rangle$ be continuously differentiable on a region containing $R$ and all the $C_i$. Then
>
> $\displaystyle \oint_{C_1}\mathbf{F}\cdot d\mathbf{r} + \cdots + \oint_{C_m}\mathbf{F}\cdot d\mathbf{r} = \iint_R \operatorname{curl}\mathbf{F}\,dA ,$
>
> $\displaystyle \oint_{C_1}\mathbf{F}\cdot\mathbf{n}\,ds + \cdots + \oint_{C_m}\mathbf{F}\cdot\mathbf{n}\,ds = \iint_R \operatorname{div}\mathbf{F}\,dA .$

The field only needs to be good on $R$ itself. It may be undefined, or wild, inside the holes.

The most common case is an annulus-like region between an outer curve $C$ and an inner curve $C'$. If both are described counterclockwise, as the lecture prefers, then the inner one enters the theorem with a minus sign:

$$
\oint_C \mathbf{F}\cdot d\mathbf{r} - \oint_{C'} \mathbf{F}\cdot d\mathbf{r} = \iint_R \operatorname{curl}\mathbf{F}\,dA \qquad (C, C' \text{ both counterclockwise}).
$$

The lecturer's summary: "the outer boundary must go counterclockwise. The inner boundary either goes clockwise, or you put a minus sign."

### Proof by cutting

**Proof.** The idea is to cut $R$ into pieces without holes and apply the ordinary theorem to each piece. Mattuck's notes illustrate it for a region with two holes. Draw straight cuts joining the outer boundary to each hole and the holes to each other, so that $R$ falls apart into regions $R_1$ and $R_2$, each bounded by a single simple closed curve $B_1$, $B_2$ (made of arcs of the $C_i$ and of the cuts). Apply Green's theorem to each piece, with $B_1$, $B_2$ positively oriented:

$$
\oint_{B_1}\mathbf{F}\cdot d\mathbf{r} = \iint_{R_1}\operatorname{curl}\mathbf{F}\,dA, \qquad \oint_{B_2}\mathbf{F}\cdot d\mathbf{r} = \iint_{R_2}\operatorname{curl}\mathbf{F}\,dA .
$$

Add the two equations. On the right, $\iint_{R_1} + \iint_{R_2} = \iint_R$, because $R_1$ and $R_2$ fill $R$ and overlap only along the cuts, which have zero area. On the left, every cut is traversed twice, once as part of $B_1$ and once as part of $B_2$, in opposite directions (each piece keeps itself on the left), so the two integrals along each cut cancel. What remains is the integral over the original boundary curves, and each arc of them is traversed with the orientation it had in $B_1$ or $B_2$: with $R$ on the left. That is the left side of the theorem. The normal form follows by the renaming of Section 15.4. ∎

The lecture describes the one-hole version as a single "slit". Join the inner curve $C'$ to the outer curve $C$ by a thin slit. Then the curve that goes counterclockwise around $C$, in along the slit, clockwise around $C'$, and back out along the slit is a single closed curve with the region on its left, and it encloses no bad point. The two trips along the slit cancel.

<!-- visual:f15-2 -->

The figure shows both pictures. On the left is a region with two holes, its three boundary curves oriented (outer counterclockwise, inner clockwise, normals pointing out of the shaded region), and the cuts that split it into two hole-free pieces. On the right is the one-hole case with the slit: the shaded annulus, the path around it, and the slit traversed in both directions.

### Every loop around the origin gives the same answer

Now apply the theorem to $\mathbf{G}$. Let $C$ be *any* positively oriented simple closed curve enclosing the origin, and choose a circle $C_a$ of radius $a$ about the origin small enough to lie inside $C$. In the region $R$ between them, $\mathbf{G}$ is continuously differentiable with zero curl. With both curves counterclockwise,

$$
\oint_C\mathbf{G}\cdot d\mathbf{r} - \oint_{C_a}\mathbf{G}\cdot d\mathbf{r} = \iint_R 0\,dA = 0, \qquad\text{so}\qquad \oint_C\mathbf{G}\cdot d\mathbf{r} = \oint_{C_a}\mathbf{G}\cdot d\mathbf{r} = 2\pi .
$$

The circle integral is easy: on $C_a$ the field is tangent with $\mathbf{G}\cdot\mathbf{T} = a/a^2 = 1/a$, and the length is $2\pi a$. The extended theorem tells us nothing about either integral alone; what it says is that they are *equal*, and that is enough because one of them is easy.

> **Worked example 15.7: the swirl around a square**
>
> Find $\oint_C\mathbf{G}\cdot d\mathbf{r}$ for the boundary of the square with vertices $(\pm1, \pm1)$, counterclockwise.
>
> *By the extended theorem.* The square encloses the origin, so the answer is $2\pi$.
>
> *Directly, as a check.* On the right side $x = 1$, $y$ runs from $-1$ to $1$ and $dx = 0$, so $\mathbf{G}\cdot d\mathbf{r} = N\,dy = \dfrac{dy}{1 + y^2}$ and the integral is $\arctan 1 - \arctan(-1) = \tfrac{\pi}{2}$. The field and the square are both unchanged by a quarter turn about the origin, so each of the four sides gives $\tfrac{\pi}{2}$. Total $2\pi$. ✓

The same argument with the normal form shows that the point source $\mathbf{S}$ has flux $2\pi$ out of *every* positively oriented simple closed curve around the origin (Exercise 12): the zero divergence between the curves means that whatever leaves the small circle must also leave the big curve.

> **Worked example 15.8: a field with a hole and a nonzero curl**
>
> Let $\mathbf{F} = \mathbf{G} + \langle 0, x\rangle = \Big\langle \dfrac{-y}{x^2 + y^2},\ \dfrac{x}{x^2 + y^2} + x\Big\rangle$, and let $C$ be the circle of radius $2$ about the origin, counterclockwise.
>
> $\operatorname{curl}\mathbf{F} = \operatorname{curl}\mathbf{G} + \operatorname{curl}\langle 0, x\rangle = 0 + 1 = 1$ away from the origin. Choose a small circle $C_\varepsilon$ of radius $\varepsilon < 2$. On the annulus $R$ between them,
>
> $\displaystyle \oint_C\mathbf{F}\cdot d\mathbf{r} - \oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r} = \iint_R 1\,dA = \pi(4 - \varepsilon^2) .$
>
> On $C_\varepsilon$: $\oint\mathbf{G}\cdot d\mathbf{r} = 2\pi$, and $\oint x\,dy$ is the area $\pi\varepsilon^2$ enclosed (with $x = \varepsilon\cos t$, $dy = \varepsilon\cos t\,dt$, the integral is $\varepsilon^2\int_0^{2\pi}\cos^2 t\,dt = \pi\varepsilon^2$). So $\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r} = 2\pi + \pi\varepsilon^2$, and
>
> $\displaystyle \oint_C\mathbf{F}\cdot d\mathbf{r} = \pi(4 - \varepsilon^2) + 2\pi + \pi\varepsilon^2 = 6\pi .$
>
> The arbitrary radius $\varepsilon$ cancels, as it must. Check: directly on $C$, the $\mathbf{G}$ part gives $2\pi$ and the $\langle 0, x\rangle$ part gives the enclosed area $4\pi$, total $6\pi \approx 18.85$. ✓ The answer has a clean reading: $2\pi$ from the "hole" plus $1\times$ area from the curl in the region.

### Curves that wind more than once

The course's worked example on the extended theorem asks: what values can $\oint_C\mathbf{G}\cdot d\mathbf{r}$ take if $C$ is *any* closed curve in the punctured plane? We now know $0$ for simple closed curves that miss the origin and $2\pi$ for positively oriented ones around it ($-2\pi$ clockwise). A curve that crosses itself can be broken at a crossing point into two closed loops, each of which can be broken further, until every piece is a simple loop. Adding up, the integral is $2\pi n$, where the integer $n$ is the number of times $C$ goes counterclockwise around the origin (clockwise turns counting negatively). This $n$ is called the **winding number** of $C$ about the origin. The course notes add that it also equals the number of times $C$ crosses the positive $x$-axis, counting $+1$ for crossings from below and $-1$ for crossings from above.

This gives a way to *see* the integral: $\frac{1}{2\pi}\oint_C\mathbf{G}\cdot d\mathbf{r}$ counts how many times the curve wraps around the hole. On any piece of the plane where a continuous polar angle $\theta$ can be chosen, $\mathbf{G} = \nabla\theta$ (Chapter 13), so the integral along a path is the total change in the angle; a closed loop can only change it by a whole number of full turns.

<!-- visual:f15-3 -->

The figure shows $\mathbf{G}$ with four closed curves and their integrals: a circle off to the side not enclosing the origin ($0$), the square of Worked example 15.7 ($2\pi$), an ellipse around the origin ($2\pi$), and a curve that goes around the origin twice ($4\pi$).

## 15.8 Simply connected regions and the domain of a field

### When is "no hole" guaranteed?

The trouble in every example so far was a closed curve whose inside contained a point where the field was bad. We want a property of a region that rules this out once and for all.

> **Definition: simply connected**
>
> A region $D$ of the plane that consists of one connected piece is **simply connected** if whenever a simple closed curve lies entirely in $D$, its interior also lies entirely in $D$.

Informally: $D$ has no holes. Regions with holes are called *multiply connected*, or not simply connected. The definition has two parts, and both matter. "One connected piece" (the lecture's word is *connected*) means any two points of $D$ can be joined by a path inside $D$; two disjoint discs together are not connected. The hole-free condition then says that a loop in $D$ never surrounds a point outside $D$.

Examples, from Mattuck's notes and the lecture:

- The whole plane, a half-plane such as $x > 0$, a disc, the inside of a rectangle, and the open first quadrant $x > 0$, $y > 0$ are simply connected.
- The punctured plane (the plane with the origin removed) is not: a circle around the origin lies in it, but its interior contains the origin.
- An annulus $1 < x^2 + y^2 < 4$ is not, and neither is the outside of a circle, $x^2 + y^2 > 1$: a circle of radius $2$ lies in it but surrounds the missing disc.
- A region need not be "nice" to be simply connected. A disc with a slit cut from its centre out to the edge is simply connected (no loop in it can go around the centre without crossing the slit), and so is a long winding spiral strip. The course's problem sheet on simply connected regions shows such regions with the remark that simply connected regions "aren't always simple".

The lecture closes the discussion with a cultural note: this is "the starting point of topology", the branch of mathematics that studies shapes of regions, and the lecturer's own field. For surfaces in space the same idea is expressed as "every closed curve can be shrunk to a point without leaving the surface". The course's problems use it to decide that a paraboloid $z = x^2 + y^2$ is simply connected while a Möbius strip is not: the loop running around the strip cannot be shrunk without leaving it.

<!-- visual:f15-4 -->

The figure is a gallery of six regions with a verdict on each, and, for each region that is not simply connected, a red loop that lies in the region but surrounds a missing point.

### The domain of a vector field

Before applying any theorem to a field, find where it is defined and continuously differentiable. Recitation 50 and the course's problem sheet make this a routine first step. The rules are those of one-variable calculus: a denominator must be nonzero; $\sqrt{u}$ is defined for $u \ge 0$ but differentiable only for $u > 0$; $\ln u$ needs $u > 0$; $|u|$ is not differentiable where $u = 0$.

> **Worked example 15.9: four domains**
>
> For each field, find the set $D$ where it is defined and continuously differentiable, and decide whether $D$ is simply connected.
>
> (a) $\langle \ln x,\ \ln y\rangle$. Both logarithms need positive inputs, and they are differentiable wherever defined, so $D$ is the open first quadrant $x > 0$, $y > 0$. Any loop in it has its inside in it: simply connected.
>
> (b) $\dfrac{\langle 1, 1\rangle}{\sqrt{4 - x^2 - y^2}}$. The square root is in a denominator, so we need $4 - x^2 - y^2 > 0$: the open disc of radius $2$. Simply connected.
>
> (c) $\dfrac{\langle 1, 1\rangle}{\sqrt{x^2 + y^2 - 4}}$. Now we need $x^2 + y^2 > 4$, the outside of the circle of radius $2$. The circle of radius $3$ lies in $D$, but its interior contains the excluded disc: not simply connected.
>
> (d) $\ln(x^2 + y^2)\,\langle x, y\rangle$. Defined and differentiable wherever $x^2 + y^2 > 0$, that is, everywhere except the origin. Removing a single point is enough to destroy simple connectivity: not simply connected.
>
> Part (d) is the subtle one, as the recitation stresses: most loops in the punctured plane are harmless, but *one* loop around the origin is enough to fail the definition.

## 15.9 When zero curl means conservative

### The theorem

Chapter 13 proved that a gradient field has zero curl, and that on the whole plane zero curl is enough to produce a potential. Chapter 14 reproved the second fact with Green's theorem. The swirl $\mathbf{G}$ shows that zero curl is *not* enough on the punctured plane. Simple connectivity is exactly what the Green's theorem argument needs, and Lecture 24 calls the resulting statement the "correct" one, "closer to what exactly is needed".

> **Theorem 15.3 (zero curl on a simply connected region)**
>
> Let $\mathbf{F} = \langle M, N\rangle$ be continuously differentiable on a simply connected region $D$. If $\operatorname{curl}\mathbf{F} = N_x - M_y = 0$ throughout $D$, then $\mathbf{F}$ is conservative in $D$: $\mathbf{F} = \nabla f$ for some function $f$ on $D$.

**Proof.** By Theorem 13.2 a field is a gradient field as soon as its line integral around every closed curve in $D$ is zero. So it is enough to show $\oint_C\mathbf{F}\cdot d\mathbf{r} = 0$ for every closed curve $C$ in $D$. Mattuck's notes do it in two steps.

*Step 1: simple closed curves.* Let $C$ be a simple closed curve in $D$ and $R$ its interior. Because $D$ is simply connected, $R$ lies entirely in $D$, so $\mathbf{F}$ is continuously differentiable on $R$ and Green's theorem applies:

$$
\oint_C\mathbf{F}\cdot d\mathbf{r} = \pm\iint_R \operatorname{curl}\mathbf{F}\,dA = \pm\iint_R 0\,dA = 0 ,
$$

with the sign $+$ if $C$ runs counterclockwise and $-$ if it runs clockwise. Either way the result is $0$.

*Step 2: curves that cross themselves.* If $C$ crosses itself finitely many times, break it at a crossing point into closed sub-loops. For example, if $C$ starts and ends at $P$ and consists of arcs $C_1$, $C_2$, $C_3$ in order, where $C_2$ is a loop starting and ending at a crossing point, then $C_2$ is a simple closed curve and $C_1$ followed by $C_3$ is a simple closed curve. Both lie in $D$, so by Step 1 both integrals are zero, and

$$
\oint_C\mathbf{F}\cdot d\mathbf{r} = \Big(\int_{C_1} + \int_{C_3}\Big)\mathbf{F}\cdot d\mathbf{r} + \oint_{C_2}\mathbf{F}\cdot d\mathbf{r} = 0 + 0 = 0 .
$$

Repeating the splitting handles any finite number of crossings. (Curves crossing themselves infinitely often need an approximation argument, which the notes skip, and so do we.) ∎

Where exactly would the proof break for $\mathbf{G}$ on the punctured plane? In Step 1: the interior of a circle around the origin is *not* contained in the domain, so Green's theorem cannot be applied to it. The hypothesis "simply connected" is used at exactly one point, and that is the point where the counterexample lives.

### The curl theorem: four equivalent statements

Mattuck's notes collect the whole story of Chapters 13 to 15 in one statement, in the language of fields and of differentials.

> **Theorem 15.4 (curl theorem)**
>
> Let $\mathbf{F} = \langle M, N\rangle$ be continuously differentiable in a simply connected region $D$. The following are equivalent: if one holds, all four do.
>
> (1) $\int_P^Q\mathbf{F}\cdot d\mathbf{r}$ (that is, $\int_P^Q M\,dx + N\,dy$) is path independent for any two points $P$, $Q$ in $D$.
>
> (2) $\oint_C\mathbf{F}\cdot d\mathbf{r} = 0$ for every simple closed curve $C$ in $D$. (Simple curves are enough: a closed curve that crosses itself finitely often splits into simple closed loops in $D$, exactly as in Step 2 of the proof of Theorem 15.3, so this is the same as "every closed curve in $D$" in Theorem 13.2.)
>
> (3) $\mathbf{F} = \nabla f$ for some $f$ in $D$; equivalently $M\,dx + N\,dy = df$ is an exact differential.
>
> (4) $\operatorname{curl}\mathbf{F} = 0$, that is $M_y = N_x$, throughout $D$.

The notes then record precisely what survives when the hypotheses are weakened, and this is the clearest way to remember the chapter:

- Statements 1, 2 and 3 are equivalent to each other even if $\mathbf{F}$ is only continuous and $D$ is not simply connected (Theorem 13.2).
- Each of 1, 2, 3 implies 4 whenever $\mathbf{F}$ is continuously differentiable, on any region (Theorem 13.3).
- Statement 4 implies 1, 2, 3 **only** when $D$ is simply connected (Theorem 15.3). On a region with holes, $\operatorname{curl}\mathbf{F} = 0$ is necessary but not sufficient.

### Using the theorem

> **Worked example 15.10: a test that fails, and a test that passes twice**
>
> (a) Is $\mathbf{F} = \langle 2xy,\ 3x^2\rangle$ a gradient field? $M_y = 2x$ and $N_x = 6x$, so $\operatorname{curl}\mathbf{F} = 4x$, which is not identically zero. By statement 4, no: there is no potential on any region (for instance, around a small square in $x > 0$ the circulation is positive).
>
> (b) Is $\dfrac{2xy\,dx - x^2\,dy}{y^2}$ exact? Here $M = 2x/y$ and $N = -x^2/y^2$, continuously differentiable wherever $y \ne 0$. That set is two half-planes, $y > 0$ and $y < 0$; it is not connected, but each half-plane separately is simply connected. In each, $M_y = -2x/y^2$ and $N_x = -2x/y^2$ agree, so by Theorem 15.3 the differential is exact in each half-plane. Integrating $f_x = 2x/y$ gives $f = x^2/y + g(y)$; then $f_y = -x^2/y^2 + g'(y)$ must equal $N = -x^2/y^2$, so $g' = 0$. Hence
>
> $\displaystyle f(x, y) = \frac{x^2}{y} + c \ \ (y > 0), \qquad f(x, y) = \frac{x^2}{y} + c' \ \ (y < 0),$
>
> where the constants $c$ and $c'$ need not be equal, because the two half-planes do not touch (Mattuck's notes make the same point for $(y\,dx - x\,dy)/y^2$). For example, the integral from $(1, 1)$ to $(3, 2)$ along any path in the upper half-plane is $f(3, 2) - f(1, 1) = \tfrac92 - 1 = \tfrac72$.

The theorem has a limitation that is easy to overstate in the other direction. On a region that is *not* simply connected, zero curl does not force a field to be conservative, but it does not forbid it either. Some fields with a hole in their domain are conservative anyway.

> **Worked example 15.11: radial fields are always conservative**
>
> Let $\mathbf{F} = r^n\langle x, y\rangle$, where $r = \sqrt{x^2 + y^2}$ and $n$ is an integer. Is $\mathbf{F}$ conservative?
>
> *Curl.* $M = r^n x$, $N = r^n y$. Using $r_x = x/r$ and $r_y = y/r$, the chain rule gives $M_y = n r^{n-1}\,\dfrac{y}{r}\,x = n r^{n-2}xy$ and likewise $N_x = n r^{n-2}xy$. So $\operatorname{curl}\mathbf{F} = 0$ wherever $\mathbf{F}$ is differentiable.
>
> *If $n \ge 0$:* $\mathbf{F}$ is continuously differentiable on the whole plane (for $n = 1$, for example, $r\langle x, y\rangle$ has continuous partial derivatives even at the origin, where they are $0$), which is simply connected, so Theorem 15.3 applies.
>
> *If $n < 0$:* the domain is the punctured plane, and Theorem 15.3 does not apply. Use the extended theorem instead, as in Recitation 49. A simple closed curve not around the origin has circulation $0$ by Green's theorem. For a circle $C_a$ about the origin, $\mathbf{F}$ is radial, hence perpendicular to $\mathbf{T}$, so $\oint_{C_a}\mathbf{F}\cdot d\mathbf{r} = 0$. Any positively oriented simple closed curve around the origin has the same circulation as a small circle inside it (zero curl in between), which is $0$. So every closed curve gives $0$ and $\mathbf{F}$ is conservative after all.
>
> *Potential.* Integrate along the ray from a base point outward (Chapter 13's radial path): for $n \ne -2$, $f = \dfrac{r^{n+2}}{n+2}$, and for $n = -2$, $f = \ln r$. Check for $n = -2$: $\nabla\ln r = \dfrac{1}{r}\Big\langle \dfrac{x}{r}, \dfrac{y}{r}\Big\rangle = \dfrac{\langle x, y\rangle}{r^2}$ ✓. Mattuck's notes point out two physical cases: $n = -3$ gives (up to a constant) the field of a point charge, $\langle x, y\rangle/r^3 = \nabla(-1/r)$, and $n = -2$ the field of a uniformly charged wire along the $z$-axis, $\langle x, y\rangle/r^2 = \nabla\ln r$.

The $n = -2$ case is our point source $\mathbf{S}$. It is conservative ($\mathbf{S} = \nabla\ln r$, so its *work* around any loop is $0$), yet its *flux* out of any loop around the origin is $2\pi$. Work and flux are different questions about the same field.

### Exactly when: a domain with one hole

Worked example 15.11 shows that the hole does not decide the question on its own. What does? For the punctured plane (and, by the same argument, for an annulus or any region with exactly one hole), one number decides it.

> **Theorem 15.5 (zero curl around one hole)**
>
> Let $\mathbf{F}$ be continuously differentiable with $\operatorname{curl}\mathbf{F} = 0$ on the punctured plane, and let $k = \oint_{C_1}\mathbf{F}\cdot d\mathbf{r}$ for the unit circle $C_1$, counterclockwise. Then:
>
> (a) every positively oriented simple closed curve around the origin has circulation $k$;
>
> (b) $\mathbf{F}$ is conservative if and only if $k = 0$;
>
> (c) in all cases, $\mathbf{F} - \dfrac{k}{2\pi}\,\mathbf{G}$ is conservative.

**Proof.** (a) If $C$ encloses the origin, pick a circle $C_a$ about the origin inside both $C$ and $C_1$. The extended theorem on the region between $C$ and $C_a$ gives $\oint_C = \oint_{C_a}$, and on the region between $C_1$ and $C_a$ gives $\oint_{C_1} = \oint_{C_a}$. So $\oint_C = k$. (If $C$ and $C_1$ are not nested, the small circle still lies inside both, which is all that was used.)

(b) If $\mathbf{F}$ is conservative, its circulation around $C_1$ is $0$, so $k = 0$. Conversely, if $k = 0$: simple closed curves not around the origin have circulation $0$ by Green's theorem; positively oriented ones around the origin have circulation $k = 0$ by (a), and clockwise ones $-k = 0$; curves that cross themselves split into simple loops as in Theorem 15.3. So every closed curve gives $0$, and $\mathbf{F}$ is conservative by Theorem 13.2.

(c) The field $\mathbf{H} = \mathbf{F} - \frac{k}{2\pi}\mathbf{G}$ is continuously differentiable on the punctured plane with $\operatorname{curl}\mathbf{H} = 0 - 0 = 0$, and its circulation around $C_1$ is $k - \frac{k}{2\pi}\cdot 2\pi = 0$. By (b), $\mathbf{H}$ is conservative. ∎

So on the punctured plane, a field with zero curl is "a gradient plus a multiple of the swirl", and the multiple is measured by one circle. *Beyond the course:* for a region with several holes the same argument needs one circle per hole, and a zero-curl field is conservative exactly when all those circulations vanish.

## 15.10 Unit 3 in one place: methods for the exam

This chapter ends the course's Unit 3 (double integrals and line integrals in the plane), and Lecture 24 spends most of its time reviewing for the unit exam. The lecturer's main message is that there are two kinds of objects and two sets of skills: double integrals $\iint_R (\ldots)\,dA$, set up by drawing $R$ and slicing it; and line integrals $\int_C \mathbf{F}\cdot d\mathbf{r}$ or $\int_C\mathbf{F}\cdot\mathbf{n}\,ds$, evaluated by reducing everything to a single parameter. Green's theorem connects them, and the potential shortcut evaluates some work integrals without integrating. A double integral has two variables of integration; a line integral, once parametrized, has one. For a line integral around a circle the lecturer puts it bluntly: "I want to see a theta. I don't want to see an R." On the curve, $r$ is a constant, not a variable.

Practical advice from the review: if a problem says "set up but do not evaluate", don't; partial credit goes to correct bounds, so set them up even if you are stuck; and the curl or divergence, once computed, is just an ordinary function to integrate. The following set mirrors the types of problem on the course's Exam 3 and practice exams, with new numbers.

> **Worked example 15.12: a Unit 3 review set**
>
> (1) *Exchanging the order.* $\int_0^1\int_x^{3x} f\,dy\,dx$ is over the triangle between $y = x$ and $y = 3x$ for $0 \le x \le 1$, with corners $(0, 0)$, $(1, 1)$, $(1, 3)$. Slicing horizontally, $x$ always starts on $y = 3x$, i.e. $x = y/3$, but it stops on $y = x$ when $y \le 1$ and on $x = 1$ when $y \ge 1$. So the integral is $\int_0^1\int_{y/3}^{y} f\,dx\,dy + \int_1^3\int_{y/3}^{1} f\,dx\,dy$. Check with $f = 1$: the original gives $\int_0^1 2x\,dx = 1$, and the pieces give $\int_0^1 \tfrac{2y}{3}\,dy + \int_1^3(1 - \tfrac{y}{3})\,dy = \tfrac13 + \tfrac23 = 1$. ✓
>
> (2) *Polar coordinates.* The upper half of the annulus $2 < r < 3$ with density $\delta = y/r$ has $\delta\,dA = \sin\theta\cdot r\,dr\,d\theta$, so its mass is $\int_0^\pi\sin\theta\,d\theta\int_2^3 r\,dr = 2\cdot\tfrac52 = 5$. The region and density are symmetric under $x \mapsto -x$, so $\bar x = 0$ without computation.
>
> (3) *Potential and work.* $\mathbf{F} = \langle 2xy - 3y^2,\ x^2 - 6xy + 2y\rangle$ has $M_y = 2x - 6y = N_x$ on the whole plane, so it is conservative. From $f_x = 2xy - 3y^2$, $f = x^2y - 3xy^2 + g(y)$; then $f_y = x^2 - 6xy + g'(y) = N$ gives $g' = 2y$, so $f = x^2y - 3xy^2 + y^2$. For the curve $x = 1 + y^2(1 - y)^2$, $0 \le y \le 1$, from $(1, 0)$ to $(1, 1)$, the work is $f(1, 1) - f(1, 0) = (1 - 3 + 1) - 0 = -1$.
>
> (4) *Green's theorem for work.* For $\mathbf{F} = \langle 3x - 2y,\ e^y + x\rangle$ counterclockwise around the circle of radius $2$ about the origin, $N_x - M_y = 1 - (-2) = 3$, so the work is $3\cdot 4\pi = 12\pi$.
>
> (5) *Green's theorem for flux.* For $\mathbf{F} = \langle x^3,\ y^3\rangle$ out of the unit disc, $\operatorname{div}\mathbf{F} = 3x^2 + 3y^2 = 3r^2$, so the flux is $\int_0^{2\pi}\int_0^1 3r^2\cdot r\,dr\,d\theta = 2\pi\cdot\tfrac34 = \tfrac{3\pi}{2}$.
>
> (6) *Change of variables.* The volume between the plane $z = 9$ and the surface $z = (x + 2y)^2 + (x - y)^2$: put $u = x + 2y$, $v = x - y$. The Jacobian $\partial(u, v)/\partial(x, y) = 1\cdot(-1) - 2\cdot 1 = -3$, so $du\,dv = 3\,dx\,dy$. The solid lies over $u^2 + v^2 < 9$, and
>
> $\displaystyle V = \iint (9 - u^2 - v^2)\,\frac{du\,dv}{3} = \frac13\int_0^{2\pi}\int_0^3 (9 - \rho^2)\,\rho\,d\rho\,d\theta = \frac{2\pi}{3}\Big(\frac{81}{2} - \frac{81}{4}\Big) = \frac{27\pi}{2} .$

## 15.11 Exercises

1. **(Concept)** Let $\mathbf{F} = \langle 0, 1\rangle$, a uniform flow due north. Without integrating, find the flux of $\mathbf{F}$ across: (a) the segment from $(0, 0)$ to $(2, 0)$; (b) the segment from $(2, 0)$ to $(0, 0)$; (c) the unit circle, counterclockwise; (d) the segment from $(0, 0)$ to $(0, 5)$. Explain each sign in terms of "left to right". Then confirm (a) with the formula $\int_C M\,dy - N\,dx$.
2. **(Computation)** (Adapted from the course's problems on the normal form.) Use geometry, not parametrization. Let $C$ be the circle of radius $2$ about the origin. Find the flux across $C$ of $\mathbf{F} = r\langle x, y\rangle$ and of $\mathbf{H} = r\langle -y, x\rangle$, where $r = \sqrt{x^2 + y^2}$, first with $C$ counterclockwise and then clockwise. What is the general answer for $g(r)\langle x, y\rangle$ across a counterclockwise circle of radius $a$?
3. **(Computation)** (Adapted from the course's problem on flux across curves.) Compute the flux of $\mathbf{F} = \langle x^2,\ y\rangle$ across the segment from $(0, 0)$ to $(2, 1)$, and across the same segment traversed from $(2, 1)$ to $(0, 0)$.
4. **(Computation)** Compute directly the flux of $\mathbf{F} = \langle 0,\ y^2\rangle$ across the upper half of the unit circle from $(1, 0)$ to $(-1, 0)$. Then obtain the same number from the normal form of Green's theorem applied to the upper half disc.
5. **(Computation)** Verify Green's theorem in normal form for $\mathbf{F} = \langle xy,\ y^2\rangle$ and the boundary of the unit square $[0, 1]\times[0, 1]$, computing both sides.
6. **(Computation)** Compute the divergence and the curl of (a) $\langle x^2,\ -2xy\rangle$; (b) $\langle e^x\cos y,\ e^x\sin y\rangle$; (c) $\langle y,\ x\rangle$; (d) $\langle x - y,\ x + y\rangle$. For which of these fields is the flux out of every simple closed curve zero? For which is the work around every closed curve zero?
7. **(Application)** (Adapted from Problem Set 9, Part II, Problem 1, which asks the same question for work.) For $\mathbf{F} = \langle 4x - x^3,\ -y^3\rangle$, find the positively oriented simple closed curve $C$ for which the flux of $\mathbf{F}$ out of $C$ is as large as possible, and compute that largest value.
8. **(Computation)** (Adapted from Practice Exam 3A, Problem 7.) Let $R$ be the region bounded by the $x$-axis, the line $x = 1$ and the parabola $y = x^2$, and let $\mathbf{F} = \langle x,\ y^3\rangle$. (a) Use the normal form to find the flux of $\mathbf{F}$ out of $R$. (b) Find the flux out of $R$ through the bottom side $C_1$ and the vertical side $C_2$. (c) Deduce the flux out through the curved side $C_3$, and check it directly.
9. **(Proof)** (a) Derive the normal form of Green's theorem from the tangential form, stating clearly which field the tangential form is applied to. (b) Show that $\langle -N, M\rangle\cdot\mathbf{T} = \mathbf{F}\cdot\mathbf{n}$ at every point of a curve, and explain in one sentence why this makes "flux of $\mathbf{F}$" the same as "work of $\mathbf{F}$ rotated by $90^\circ$".
10. **(Proof)** (Part (a) is adapted from Problem Set 9, Part II, Problem 2(b).) (a) Prove the product rule $\operatorname{div}(g\,\mathbf{H}) = g\operatorname{div}\mathbf{H} + \mathbf{H}\cdot\nabla g$ for a function $g$ and a field $\mathbf{H}$. (b) Use it to show $\operatorname{div}\big(r^n\langle x, y\rangle\big) = (n + 2)\,r^n$ away from the origin. (c) Compute the flux of $r^n\langle x, y\rangle$ out of the circle of radius $a$, and explain using the extended theorem why it is independent of $a$ exactly when $n = -2$.
11. **(Application)** (Adapted from Problem Set 9, Part II, Problems 2 and 3.) A thin film of fluid spreads out with velocity $\mathbf{v} = \dfrac{\langle x, y\rangle}{1 + t}$ and density $\rho = \dfrac{1}{(1 + t)^2}$. (a) Verify the equation of continuity $\rho_t + \operatorname{div}(\rho\mathbf{v}) = 0$. (b) For the fixed disc of radius $a$ about the origin, compute the mass inside at time $t$, its rate of change, and the outward mass flux across the boundary, and check that they balance. (c) Is the flow incompressible, in the sense $\operatorname{div}\mathbf{v} = 0$?
12. **(Computation)** Let $\mathbf{S} = \langle x, y\rangle/(x^2 + y^2)$. Find the flux of $\mathbf{S}$ (a) out of the square with vertices $(\pm2, \pm2)$, counterclockwise; (b) across the circle of radius $1$ centred at $(3, 0)$, counterclockwise; (c) across the square of part (a) traversed clockwise. Justify each answer with the appropriate form of Green's theorem.
13. **(Computation)** Let $\mathbf{F} = \Big\langle \dfrac{-y}{x^2 + y^2} - y,\ \dfrac{x}{x^2 + y^2}\Big\rangle$. Find $\operatorname{curl}\mathbf{F}$ and use the extended Green's theorem to compute $\oint_C\mathbf{F}\cdot d\mathbf{r}$ around the ellipse $x^2/9 + y^2/4 = 1$, counterclockwise.
14. **(Concept)** (Adapted from the course's problems on simply connected regions and Recitation 50.) For each field find the set where it is defined and continuously differentiable, and decide whether that set is simply connected: (a) $\langle \ln(xy),\ 0\rangle$; (b) $\big\langle \sqrt{9 - x^2 - y^2},\ xy\big\rangle$; (c) $\langle y, x\rangle/(x^2 + y^2 - 4)$; (d) $\langle |y|,\ x\rangle$; (e) $\big\langle\sqrt{x^2 - 1},\ \sqrt{y^2 - 1}\big\rangle$.
15. **(Computation)** (Adapted from the course's problem on the extended Green's theorem.) Is $\dfrac{y\,dx - x\,dy}{x^2}$ exact? Find all functions $f$ with $df$ equal to it, and evaluate the integral from $(1, 1)$ to $(2, 3)$ along any path in the right half-plane. Can it be integrated from $(1, 1)$ to $(-1, 1)$?
16. **(Proof)** Let $\mathbf{F} = \langle M, N\rangle$ be continuously differentiable on the whole plane with $\operatorname{div}\mathbf{F} = 0$. (a) Prove that the flux of $\mathbf{F}$ across a curve from $P$ to $Q$ depends only on $P$ and $Q$: there is a function $\psi$ with $\int_C\mathbf{F}\cdot\mathbf{n}\,ds = \psi(Q) - \psi(P)$. (Hint: consider $\langle -N, M\rangle$.) (b) Find $\psi$ for $\mathbf{F} = \langle x, -y\rangle$ and use it to compute the flux across any curve from $(0, 0)$ to $(2, 3)$; check with two different paths.
17. **(Concept)** True or false? Give a reason or a counterexample. (a) If $\mathbf{F}$ is continuously differentiable with $\operatorname{curl}\mathbf{F} = 0$ on the annulus $1 < r < 3$, then $\mathbf{F}$ is conservative there. (b) If $\mathbf{F}$ is continuously differentiable on the whole plane and $\operatorname{div}\mathbf{F} = 0$, then the flux out of every simple closed curve is $0$. (c) If $D$ is simply connected, $\mathbf{F}$ is continuously differentiable on $D$ and $\operatorname{curl}\mathbf{F} = 0$ on $D$, then $\int_C\mathbf{F}\cdot d\mathbf{r}$ is the same for all paths in $D$ from $P$ to $Q$. (d) If $\mathbf{F} = \nabla f$, then the flux of $\mathbf{F}$ across a curve from $P$ to $Q$ depends only on $P$ and $Q$. (e) If $\mathbf{F}$ is continuously differentiable with zero curl on the punctured plane and its circulation around the unit circle is $0$, then $\mathbf{F}$ is conservative on the punctured plane.

### Solutions

> **Solution 15.1**
>
> (a) Walking east, $\mathbf{T} = \langle 1, 0\rangle$ and $\mathbf{n} = \langle 0, -1\rangle$ (south, on your right). $\mathbf{F}\cdot\mathbf{n} = -1$ and the length is $2$, so the flux is $-2$. The water moves north, from your right to your left: negative. Formula: $M = 0$, $N = 1$, $y = 0$, so $\int_C M\,dy - N\,dx = -\int_0^2 dx = -2$. ✓
>
> (b) Reversing the direction reverses $\mathbf{n}$ (now north), so the flux is $+2$.
>
> (c) $\operatorname{div}\mathbf{F} = 0$, so by the normal form the flux out of the disc is $0$: whatever enters through the bottom half leaves through the top half. (Or: for a constant field the flux is $M\,\Delta y - N\,\Delta x$, which is $0$ for a closed curve.)
>
> (d) The segment points north, along the flow, so $\mathbf{F}$ is tangent and $\mathbf{F}\cdot\mathbf{n} = 0$. Flux $0$.

> **Solution 15.2**
>
> Counterclockwise, the outward normal at $(x, y)$ on the circle is $\langle x, y\rangle/2$. $\mathbf{F} = r\langle x, y\rangle$ is parallel to it, and $\mathbf{F}\cdot\mathbf{n} = r\cdot(x^2 + y^2)/2 = 2\cdot 4/2 = 4$. The circle has length $4\pi$, so the flux is $16\pi$. Clockwise, $\mathbf{n}$ points inward and the flux is $-16\pi$.
>
> $\mathbf{H} = r\langle -y, x\rangle$ is tangent to the circle, so $\mathbf{H}\cdot\mathbf{n} = 0$ and the flux is $0$ for either orientation.
>
> In general $g(r)\langle x, y\rangle\cdot\mathbf{n} = g(a)\cdot a$ on the counterclockwise circle of radius $a$, so the flux is $g(a)\,a\cdot 2\pi a = 2\pi a^2 g(a)$; here $g(r) = r$, $a = 2$ gives $2\pi\cdot 4\cdot 2 = 16\pi$. ✓ (The course's problem specifies a clockwise circle, while its posted answer $2\pi a^2 g(a)$ is the counterclockwise value; with $\mathbf{n}$ to the right of the direction of travel, clockwise gives $-2\pi a^2 g(a)$.)

> **Solution 15.3**
>
> Parametrize $x = 2t$, $y = t$, $0 \le t \le 1$: $dx = 2\,dt$, $dy = dt$. Then $M\,dy - N\,dx = (2t)^2\,dt - t\cdot 2\,dt = (4t^2 - 2t)\,dt$, and $\int_0^1(4t^2 - 2t)\,dt = \tfrac43 - 1 = \tfrac13$. Reversed, the flux is $-\tfrac13$.
>
> Sanity check: $\mathbf{n} = \langle 1, -2\rangle/\sqrt5$. At $(\tfrac12, \tfrac14)$, $\mathbf{F}\cdot\langle 1, -2\rangle = \tfrac14 - \tfrac12 < 0$; at $(2, 1)$, $4 - 2 > 0$. The field crosses backwards near the start and forwards, more strongly, near the end, so a small positive total is plausible.

> **Solution 15.4**
>
> *Directly.* $x = \cos t$, $y = \sin t$, $0 \le t \le \pi$; $dx = -\sin t\,dt$. With $M = 0$, $N = y^2$: $M\,dy - N\,dx = -\sin^2 t\,(-\sin t)\,dt = \sin^3 t\,dt$. Write $\sin^3 t = (1 - \cos^2 t)\sin t$ and substitute $u = \cos t$: $\int_0^\pi\sin^3 t\,dt = \int_{-1}^{1}(1 - u^2)\,du = 2 - \tfrac23 = \tfrac43$.
>
> *By the normal form.* The half disc $R$ is bounded by the semicircle and the diameter from $(-1, 0)$ to $(1, 0)$, together positively oriented. $\operatorname{div}\mathbf{F} = 2y$, and $\iint_R 2y\,dA = 2\int_0^\pi\int_0^1 r\sin\theta\cdot r\,dr\,d\theta = 2\cdot\tfrac13\cdot 2 = \tfrac43$. On the diameter $y = 0$, so $N = 0$ and $M = 0$: no flux. Hence the semicircle carries all of it, $\tfrac43$. ✓

> **Solution 15.5**
>
> Right side: $\operatorname{div}\mathbf{F} = y + 2y = 3y$ and $\int_0^1\int_0^1 3y\,dy\,dx = \tfrac32$.
>
> Left side, $\oint xy\,dy - y^2\,dx$ counterclockwise. Bottom ($y = 0$): $0$. Right ($x = 1$, $y$ from $0$ to $1$, $dx = 0$): $\int_0^1 y\,dy = \tfrac12$. Top ($y = 1$, $x$ from $1$ to $0$, $dy = 0$): $\int_1^0(-1)\,dx = 1$. Left ($x = 0$, $dx = 0$): $xy\,dy = 0$. Total $\tfrac12 + 1 = \tfrac32$. ✓

> **Solution 15.6**
>
> (a) $\operatorname{div} = 2x - 2x = 0$; $\operatorname{curl} = N_x - M_y = -2y - 0 = -2y$.
>
> (b) $\operatorname{div} = e^x\cos y + e^x\cos y = 2e^x\cos y$; $\operatorname{curl} = e^x\sin y - (-e^x\sin y) = 2e^x\sin y$.
>
> (c) $\operatorname{div} = 0 + 0 = 0$; $\operatorname{curl} = 1 - 1 = 0$.
>
> (d) $\operatorname{div} = 1 + 1 = 2$; $\operatorname{curl} = 1 - (-1) = 2$: it both spreads out and turns, a spiral source.
>
> All four fields are continuously differentiable on the whole plane, so the normal form applies to every simple closed curve: the flux out is zero for every such curve exactly when the divergence is identically zero, which is (a) and (c). (If the divergence is positive at some point, it is positive on a small disc there, whose boundary has positive flux.) Similarly, by Theorem 15.3 on the plane, the work around every closed curve is zero exactly for (c), the only one with zero curl; indeed $\langle y, x\rangle = \nabla(xy)$.

> **Solution 15.7**
>
> $\operatorname{div}\mathbf{F} = (4 - 3x^2) + (-3y^2) = 4 - 3(x^2 + y^2)$. It is positive inside the circle $x^2 + y^2 = \tfrac43$ and negative outside. For any region $R$, the flux $\iint_R\operatorname{div}\mathbf{F}\,dA$ can only grow if we add points where the divergence is positive and remove points where it is negative, so the maximum is attained by the disc $D$ of radius $2/\sqrt3$, with $C$ its boundary circle, counterclockwise. The maximum is
>
> $\displaystyle \int_0^{2\pi}\int_0^{2/\sqrt3}(4 - 3r^2)\,r\,dr\,d\theta = 2\pi\Big[2r^2 - \tfrac34 r^4\Big]_0^{2/\sqrt3} = 2\pi\Big(\tfrac83 - \tfrac43\Big) = \tfrac{8\pi}{3} \approx 8.378 .$

> **Solution 15.8**
>
> (a) $\operatorname{div}\mathbf{F} = 1 + 3y^2$, and $\iint_R(1 + 3y^2)\,dA = \int_0^1\Big[y + y^3\Big]_0^{x^2}dx = \int_0^1(x^2 + x^6)\,dx = \tfrac13 + \tfrac17 = \tfrac{10}{21}$.
>
> (b) On $C_1$ ($y = 0$, $0 \le x \le 1$), $\mathbf{n} = -\mathbf{j}$ and $\mathbf{F}\cdot\mathbf{n} = -y^3 = 0$: flux $0$. On $C_2$ ($x = 1$, $0 \le y \le 1$), $\mathbf{n} = \mathbf{i}$ and $\mathbf{F}\cdot\mathbf{n} = x = 1$, length $1$: flux $1$.
>
> (c) Flux through $C_3$ $= \tfrac{10}{21} - 0 - 1 = -\tfrac{11}{21}$. Directly: $C_3$ runs from $(1, 1)$ to $(0, 0)$ along $y = x^2$; with $x$ from $1$ to $0$ and $dy = 2x\,dx$, $M\,dy - N\,dx = (2x^2 - x^6)\,dx$, and $\int_1^0(2x^2 - x^6)\,dx = -\big(\tfrac23 - \tfrac17\big) = -\tfrac{11}{21}$. ✓

> **Solution 15.9**
>
> (a) This is the proof of Theorem 15.1: the flux integral is $\oint_C P\,dx + Q\,dy$ with $P = -N$, $Q = M$, i.e. the work integral of the field $\langle P, Q\rangle = \langle -N, M\rangle$, which is continuously differentiable on $R$ whenever $\mathbf{F}$ is. The tangential form for $\langle P, Q\rangle$ gives $\iint_R(Q_x - P_y)\,dA = \iint_R(M_x + N_y)\,dA$.
>
> (b) Write $\mathbf{T} = \langle T_1, T_2\rangle$, so $\mathbf{n} = \langle T_2, -T_1\rangle$. Then $\langle -N, M\rangle\cdot\mathbf{T} = -N T_1 + M T_2$, and $\mathbf{F}\cdot\mathbf{n} = M T_2 - N T_1$: the same. Turning the field a quarter turn counterclockwise has the same effect on the dot product as turning the tangent a quarter turn clockwise, so the normal component of $\mathbf{F}$ is the tangential component of the rotated field.

> **Solution 15.10**
>
> (a) $\operatorname{div}(g\mathbf{H}) = (gH_1)_x + (gH_2)_y = g_xH_1 + gH_{1,x} + g_yH_2 + gH_{2,y} = g(H_{1,x} + H_{2,y}) + (H_1g_x + H_2g_y) = g\operatorname{div}\mathbf{H} + \mathbf{H}\cdot\nabla g$, using the product rule for each partial derivative.
>
> (b) Take $g = r^n$, $\mathbf{H} = \langle x, y\rangle$. Then $\operatorname{div}\mathbf{H} = 2$ and $\nabla g = n r^{n-1}\langle x/r, y/r\rangle = n r^{n-2}\langle x, y\rangle$, so $\mathbf{H}\cdot\nabla g = n r^{n-2}(x^2 + y^2) = n r^n$. Total $2r^n + n r^n = (n + 2) r^n$.
>
> (c) On the circle of radius $a$, the field is radial with $\mathbf{F}\cdot\mathbf{n} = a^n\cdot a = a^{n+1}$, so the flux is $2\pi a^{n+2}$. For two radii $a < b$, the extended theorem on the annulus between them (both circles counterclockwise) gives
>
> $\displaystyle 2\pi b^{n+2} - 2\pi a^{n+2} = \iint_{a<r<b}(n + 2)r^n\,dA = 2\pi(n + 2)\int_a^b r^{n+1}\,dr = 2\pi\big(b^{n+2} - a^{n+2}\big),$
>
> consistent (for $n \ne -2$; for $n = -2$ both sides are $0$). The flux is the same for all radii exactly when the divergence vanishes between the circles, that is $n = -2$, the point source $\mathbf{S}$.

> **Solution 15.11**
>
> (a) $\rho_t = -2(1 + t)^{-3}$. By the product rule of Exercise 10, $\operatorname{div}(\rho\mathbf{v}) = \rho\operatorname{div}\mathbf{v} + \mathbf{v}\cdot\nabla\rho$. Here $\nabla\rho = \mathbf{0}$ ($\rho$ does not depend on $x$, $y$) and $\operatorname{div}\mathbf{v} = 2/(1 + t)$, so $\operatorname{div}(\rho\mathbf{v}) = 2(1 + t)^{-3}$. The sum is $0$. ✓
>
> (b) The mass in the disc is $m(t) = \pi a^2(1 + t)^{-2}$, so $m'(t) = -2\pi a^2(1 + t)^{-3}$. On the circle, $\rho\mathbf{v}\cdot\mathbf{n} = (1 + t)^{-2}\cdot a(1 + t)^{-1} = a(1 + t)^{-3}$, and the outward flux is $2\pi a\cdot a(1 + t)^{-3} = 2\pi a^2(1 + t)^{-3}$. So $m'(t) = -(\text{outward flux})$: the mass lost is exactly the mass carried out. ✓
>
> (c) No: $\operatorname{div}\mathbf{v} = 2/(1 + t) \ne 0$. The film thins as it spreads, which is why the density drops.

> **Solution 15.12**
>
> (a) The square encloses the origin. Let $C_a$ be a small circle about the origin inside it. On the region between them $\mathbf{S}$ is continuously differentiable with $\operatorname{div}\mathbf{S} = 0$, so by the extended theorem (normal form, both curves counterclockwise) the flux out of the square equals the flux out of $C_a$, which is $2\pi$ (Worked example 15.3).
>
> (b) The disc of radius $1$ about $(3, 0)$ lies in $2 \le x \le 4$ and does not contain the origin, so the ordinary normal form applies: the flux is $\iint 0\,dA = 0$.
>
> (c) Reversing the orientation reverses $\mathbf{n}$: $-2\pi$ (the flux *into* the square).

> **Solution 15.13**
>
> $\mathbf{F} = \mathbf{G} + \langle -y, 0\rangle$. $\operatorname{curl}\mathbf{G} = 0$ and $\operatorname{curl}\langle -y, 0\rangle = 0 - (-1) = 1$, so $\operatorname{curl}\mathbf{F} = 1$ away from the origin. Let $C_\varepsilon$ be a small circle about the origin inside the ellipse. The ellipse has area $\pi\cdot 3\cdot 2 = 6\pi$, so the extended theorem gives $\oint_C\mathbf{F}\cdot d\mathbf{r} - \oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r} = 6\pi - \pi\varepsilon^2$. On $C_\varepsilon$: $\oint\mathbf{G}\cdot d\mathbf{r} = 2\pi$ and $\oint -y\,dx = \varepsilon^2\int_0^{2\pi}\sin^2 t\,dt = \pi\varepsilon^2$. So $\oint_C\mathbf{F}\cdot d\mathbf{r} = 6\pi - \pi\varepsilon^2 + 2\pi + \pi\varepsilon^2 = 8\pi \approx 25.13$.

> **Solution 15.14**
>
> (a) $\ln(xy)$ needs $xy > 0$: the open first quadrant together with the open third quadrant. This set is not connected (no path inside it joins the two quadrants), so it is not simply connected in the sense of the definition, although each quadrant separately is simply connected.
>
> (b) $\sqrt{9 - x^2 - y^2}$ is defined for $x^2 + y^2 \le 9$, but its partial derivatives $-x/\sqrt{9 - x^2 - y^2}$ and $-y/\sqrt{9 - x^2 - y^2}$ require $x^2 + y^2 < 9$; $xy$ is fine everywhere. So the set is the open disc of radius $3$: simply connected.
>
> (c) The denominator vanishes on the circle $r = 2$, so the set is the open disc $r < 2$ together with the outside $r > 2$. It is not connected; moreover the outer piece is not simply connected (the circle $r = 3$ surrounds the excluded disc).
>
> (d) $|y|$ is not differentiable where $y = 0$, so the set is the two open half-planes $y > 0$ and $y < 0$: not connected, hence not simply connected, although each half-plane is.
>
> (e) $\sqrt{x^2 - 1}$ is continuously differentiable only for $|x| > 1$, and $\sqrt{y^2 - 1}$ only for $|y| > 1$. Both conditions are needed, so the set is the four corner regions $|x| > 1$ *and* $|y| > 1$, each a quarter-plane-like region. They do not touch, so the set is not connected, hence not simply connected; each corner on its own is simply connected. (The course's posted answer describes this set as the plane minus a square; that description corresponds to $|x| > 1$ *or* $|y| > 1$, which is not where both components are differentiable.)

> **Solution 15.15**
>
> $M = y/x^2$ and $N = -1/x$, continuously differentiable for $x \ne 0$: the half-planes $x > 0$ and $x < 0$, each simply connected. $M_y = 1/x^2$ and $N_x = 1/x^2$ agree, so the form is exact in each half-plane. From $f_x = y/x^2$, $f = -y/x + g(y)$; then $f_y = -1/x + g'(y) = N = -1/x$ gives $g' = 0$. So $f = -y/x + c$ for $x > 0$ and $f = -y/x + c'$ for $x < 0$, with independent constants.
>
> From $(1, 1)$ to $(2, 3)$ in $x > 0$: $f(2, 3) - f(1, 1) = -\tfrac32 + 1 = -\tfrac12$.
>
> From $(1, 1)$ to $(-1, 1)$: every path between the two points crosses the line $x = 0$, where the form is undefined, so the integral does not make sense. The arbitrary constants $c$, $c'$ are a reminder that $f$ on one half-plane says nothing about $f$ on the other.

> **Solution 15.16**
>
> (a) Let $\mathbf{H} = \langle -N, M\rangle$. By Section 15.3, $\int_C\mathbf{F}\cdot\mathbf{n}\,ds = \int_C -N\,dx + M\,dy = \int_C\mathbf{H}\cdot d\mathbf{r}$. $\mathbf{H}$ is continuously differentiable on the plane and $\operatorname{curl}\mathbf{H} = M_x - (-N)_y = M_x + N_y = \operatorname{div}\mathbf{F} = 0$. The plane is simply connected, so by Theorem 15.3, $\mathbf{H} = \nabla\psi$ for some $\psi$, and by the fundamental theorem for line integrals (Theorem 13.1) $\int_C\mathbf{H}\cdot d\mathbf{r} = \psi(Q) - \psi(P)$. (Such a $\psi$ is called a *stream function*; its level curves are the streamlines of the flow. This name is beyond the course.)
>
> (b) $\mathbf{F} = \langle x, -y\rangle$ has divergence $1 - 1 = 0$, and $\mathbf{H} = \langle y, x\rangle = \nabla(xy)$, so $\psi = xy$ and the flux from $(0, 0)$ to $(2, 3)$ is $6 - 0 = 6$. Check along the segment $x = 2t$, $y = 3t$: $M\,dy - N\,dx = 2t\cdot 3\,dt + 3t\cdot 2\,dt = 12t\,dt$, integral $6$. ✓ Along $(0, 0) \to (2, 0) \to (2, 3)$: on the first leg $y = 0$ and $dy = 0$, so $M\,dy - N\,dx = y\,dx = 0$; on the second $x = 2$, $dx = 0$, so $\int_0^3 2\,dy = 6$. ✓

> **Solution 15.17**
>
> (a) False. $\mathbf{G}$ is continuously differentiable with zero curl on the annulus, and its circulation around the circle $r = 2$ (which lies in the annulus) is $2\pi \ne 0$. The annulus is not simply connected.
>
> (b) True. The field is continuously differentiable on the interior of every simple closed curve, so Theorem 15.1 gives flux $\iint_R 0\,dA = 0$.
>
> (c) True. By Theorem 15.3, $\mathbf{F} = \nabla f$ on $D$, and the integral is $f(Q) - f(P)$ for every path.
>
> (d) False. $\langle x, y\rangle = \nabla\big(\tfrac12(x^2 + y^2)\big)$. From $(1, 0)$ to $(-1, 0)$ along the upper unit semicircle ($t$ from $0$ to $\pi$), $x\,dy - y\,dx = dt$ gives flux $\pi$; along the lower semicircle ($t$ from $0$ to $-\pi$) it gives $-\pi$. Same end points, different fluxes. (The flux is path independent when $\operatorname{div}\mathbf{F} = 0$ on a simply connected region, by Exercise 16; being a gradient is irrelevant.)
>
> (e) True. This is Theorem 15.5 (b) with $k = 0$.

## 15.12 Summary

Flux is the line integral of the *normal* component of a field, $\int_C\mathbf{F}\cdot\mathbf{n}\,ds$, with $\mathbf{n}$ the unit normal pointing to the right of the direction of travel. For a velocity field it is the net rate at which fluid crosses $C$ from left to right. In components it is $\int_C M\,dy - N\,dx$, evaluated, like work, by reducing to one parameter. For a counterclockwise closed curve $\mathbf{n}$ points out, and Green's theorem in normal form turns the flux out of $R$ into $\iint_R\operatorname{div}\mathbf{F}\,dA$, where $\operatorname{div}\mathbf{F} = M_x + N_y$ is the flux out per unit area, the source rate of the flow. The normal form is the tangential form applied to the rotated field $\langle -N, M\rangle$.

When a field fails to be differentiable inside a curve, Green's theorem can still be applied to the region between the curve and a small loop around the bad point, with the inner boundary oriented clockwise (or subtracted). This extended theorem shows that every positively oriented loop around the origin has the same circulation of the swirl $\mathbf{G}$ ($2\pi$) and the same flux of the source $\mathbf{S}$ ($2\pi$). Simply connected regions are those where no such hole can exist: every simple closed curve in the region has its interior in the region. On them, and only with that guarantee, zero curl implies conservative. On a region with one hole, a zero-curl field is conservative exactly when its circulation around one loop surrounding the hole is zero.

- Flux: $\int_C\mathbf{F}\cdot\mathbf{n}\,ds = \int_C M\,dy - N\,dx$, with $\mathbf{n}\,ds = \langle dy, -dx\rangle$; reversing $C$ changes the sign.
- Normal form: $\oint_C M\,dy - N\,dx = \iint_R(M_x + N_y)\,dA$ for $C$ counterclockwise and $\mathbf{F}$ continuously differentiable on all of $R$.
- Divergence: source rate per unit area, $\lim \frac{1}{\text{area}}\oint\mathbf{F}\cdot\mathbf{n}\,ds$; insensitive to translation and rotation, sensitive to expansion.
- Extended Green's theorem: orient every boundary curve with $R$ on the left; the outer curve counterclockwise, inner curves clockwise.
- Simply connected: one piece, and the inside of every simple closed curve in $D$ is in $D$. Find the domain of a field before applying any theorem.
- Curl theorem: on a simply connected region, path independence, zero loop integrals, being a gradient, and zero curl are equivalent; without simple connectivity, zero curl is necessary but not sufficient.
- Counterexamples: $\mathbf{G} = \langle -y, x\rangle/r^2$ (zero curl, circulation $2\pi$) and $\mathbf{S} = \langle x, y\rangle/r^2$ (zero divergence, flux $2\pi$, yet conservative with potential $\ln r$).

## Sources

All course materials are from MIT OpenCourseWare, 18.02SC Multivariable Calculus, Fall 2010 (instructor Prof. Denis Auroux): [https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/).

- 18.02 Fall 2007, Lecture 23 video transcript: flux of a plane field across a curve, its interpretation for velocity fields, $\mathbf{n}\,ds = \langle dy, -dx\rangle$, Green's theorem in normal form and its proof by renaming, the radial-field examples, interpretation of divergence.
- 18.02 Fall 2007, Lecture 24 video transcript: validity of Green's theorem, the extended theorem and the slit argument, simply connected regions, the corrected curl criterion, and the Exam 3 review (quoted in Sections 15.7, 15.9 and 15.10).
- Mattuck's notes, V3 "Two-dimensional Flux" (definition, mass-transport interpretation, the point-source example); V4.1-2 "Green's Theorem in Normal Form" (the small-rectangle derivation, source rate, the side-by-side table); V4.3 "Physical meaning of curl" (paddle wheel, used for the comparison in Section 15.5); V5 "Simply-Connected Regions" (extended theorem with proof by cuts, the definition, Theorem 15.3 with its two-step proof, the curl theorem and remarks, the examples $(y\,dx - x\,dy)/y^2$ and $r^n\langle x, y\rangle$).
- Recitations 47 (flux across a curve by geometry), 48 (verifying the normal form on a half disc), 49 (extended Green's theorem for $r^n\langle x, y\rangle$) and 50 (domains of vector fields), video transcripts.
- Problems and solutions: Flux Across Curves; Normal Form of Green's Theorem; Verify Green's Theorem in Normal Form; Extended Green's Theorem (including the winding-number discussion); Simply Connected Regions (two sheets). Exercises 2, 3, 14 and 15 are adapted from these; the sign remarks in Section 15.2 and Solutions 15.2 and 15.14 compare the posted answers with the course's own conventions.
- Problem Set 9 and its solutions: Part II Problem 1 (Exercise 7 adapts it from work to flux) and Problems 2 and 3 (the equation of continuity; Exercises 10 (a) and 11).
- Exam 3 and its solutions, Practice Exam 3A and its solutions: the problem types of Section 15.10 and Worked example 15.6; Exercise 8 is adapted from Practice Exam 3A, Problem 7.
- OCW session pages 69 to 73 (Flux in 2D; Normal Form of Green's Theorem; Extended Green's Theorem; Simply Connected Regions and Conservative Fields; Exam Review) for the sequence of topics.
- Supplementary, beyond the course: the name "stream function" (Solution 15.16), the several-holes remark after Theorem 15.5, and the general limit formula for divergence are standard material presented by the author.
