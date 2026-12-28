## 20.1 What the last lectures are for

Nineteen chapters have built a toolbox: vectors and matrices, partial derivatives and gradients, double and triple integrals, line integrals, flux, and the three big theorems of Green, Gauss and Stokes. A reasonable student asks two questions at this point. *What is any of this for?* And: *how does it all fit together, so that I can find the right tool on an exam, or in a job, without searching through nineteen chapters?*

This last chapter answers both. The first half answers the first question, as Professor Auroux does at the end of 18.02 (Lecture 33, Sessions 97 and 98 of 18.02SC): it shows where the theorems of the course are used in physics. Two things from physics are explained in full. The first is what the curl of a *force* field tells us, with a surprising consequence for gravity: a rigid ball cannot be set spinning by gravity alone. The second is Maxwell's equations of electromagnetism, where the divergence theorem and Stokes' theorem do exactly the job we trained them for, converting a statement about derivatives at a point into a statement about integrals over curves and surfaces.

The second half answers the second question. It collects every integral of the course into one summary (Session 96), puts the four integral theorems in one table (Lecture 35), reviews the four units of the course (Sessions 99 to 102), and looks at the kinds of problems that appear on the final exam. The chapter closes with 18 exercises that mix everything.

Two warnings about what to expect. The physics here is a preview, not a physics course. The laws of Maxwell are *empirical*: physicists found by experiment that nature obeys them. What mathematics contributes is the fact that two ways of writing a law are equivalent. We will keep those two kinds of statements apart. And the chapter assumes the earlier chapters; wherever a theorem is used I give its number: Theorem 13.1 (fundamental theorem for line integrals), Theorem 14.1 (Green's theorem), Theorem 15.1 (Green's theorem in normal form), Theorem 18.1 (divergence theorem), Theorem 19.5 (Stokes' theorem) and Theorem 19.6 (curl of a gradient and divergence of a curl).

## 20.2 The curl of a force field: torque and spin

### What we already know about curl

For a *velocity* field $\mathbf{v}$, Chapter 19 showed that $\operatorname{curl}\mathbf{v}$ measures the rotation part of the motion: for a rigid rotation with angular velocity vector $\boldsymbol\omega$ the velocity is $\mathbf{v} = \boldsymbol\omega\times\mathbf{r}$, and $\operatorname{curl}\mathbf{v} = 2\boldsymbol\omega$. For example, $\mathbf{v} = \omega\langle -y, x, 0\rangle$ is rotation about the $z$-axis, and its curl is $2\omega\,\mathbf{k}$.

The new question (Lecture 33) is what the curl of a *force* field means. Force fields have no obvious rotation in them: gravity does not "turn". Yet the curl of a force field is not meaningless. The key is **torque**, the rotational effect of a force.

### Torque and angular acceleration

A force $\mathbf{f}$ acting on a piece of matter at position $\mathbf{r}$ (measured from a chosen centre) exerts the **torque** $\boldsymbol\tau = \mathbf{r}\times\mathbf{f}$. Torque measures how hard the force tries to swing the piece around the centre, and therefore how much effort it takes to hold the piece still. Newton's law for translation says (force)/(mass) is the acceleration, the derivative of velocity. The matching law for rotation says: (torque)/(moment of inertia) is the *angular acceleration*, the derivative of the angular velocity.

Now put the two ideas together, as the lecture does. If curl of a velocity field gives twice the angular velocity of its rotation part, then curl of an *acceleration* field (that is, force per unit mass) should give twice the angular acceleration: the field's curl measures how fast a small test body placed in the field is set spinning. The lecture admits "I am cheating a little bit" here, without saying where; one honest reading is that the moment of inertia of a body is not a single number in general, so "torque divided by moment of inertia" only makes sense for suitably symmetric bodies. I will first derive the statement for a flat disc, where nothing is cheated, and then say honestly where the cheat lies.

### A derivation for a small disc

Let $\mathbf{F}(x, y) = \langle F_1, F_2\rangle$ be a force per unit mass in the plane. A small disc of radius $R$ and total mass $m$, uniformly spread, sits with its centre at the origin. Near the origin a differentiable field is well approximated by its linearization

$$
\mathbf{F}(x, y) \approx \mathbf{F}_0 + \begin{bmatrix} a & b\\ c & d\end{bmatrix}\begin{bmatrix} x\\ y\end{bmatrix},
\qquad a = \frac{\partial F_1}{\partial x},\ b = \frac{\partial F_1}{\partial y},\ c = \frac{\partial F_2}{\partial x},\ d = \frac{\partial F_2}{\partial y},
$$

with all derivatives evaluated at the origin. The curl of the plane field is $\operatorname{curl}\mathbf{F} = (F_{2,x} - F_{1,y})\mathbf{k} = (c - b)\,\mathbf{k}$.

The piece of the disc at $(x, y)$ with mass $dm$ feels the force $\mathbf{F}\,dm$ and its torque about the centre has the $z$-component $(x F_2 - y F_1)\,dm$ (the $k$-component of $\mathbf{r}\times\mathbf{F}$). Total torque:

$$
\tau = \iint (x F_2 - y F_1)\,dm .
$$

Insert the linearization. The constant part $\mathbf{F}_0$ contributes $\left(\iint x\,dm\right)F_{0,2} - \left(\iint y\,dm\right)F_{0,1}$, which is zero because the centre of mass is at the origin. The linear part gives the integrand $x(cx + dy) - y(ax + by) = c\,x^2 + (d - a)\,xy - b\,y^2$. By symmetry of the disc $\iint xy\,dm = 0$ and $\iint x^2\,dm = \iint y^2\,dm = \tfrac12 I$, where $I = \iint (x^2 + y^2)\,dm = \tfrac12 mR^2$ is the moment of inertia about the centre. Hence

$$
\tau = (c - b)\,\frac{I}{2} = \frac{I}{2}\,\operatorname{curl}\mathbf{F}\cdot\mathbf{k},
\qquad
\text{angular acceleration} = \frac{\tau}{I} = \frac12\operatorname{curl}\mathbf{F}\cdot\mathbf{k}.
$$

This is exactly what the lecture claims: the curl of a force field is twice the angular acceleration it gives to a small test body. *Sanity check:* for the rotation field $\mathbf{F} = \langle -y, x\rangle$ we have $a = d = 0$, $b = -1$, $c = 1$, so $\tau = (1 + 1)I/2 = I$ directly from $x\cdot x - y\cdot(-y) = x^2 + y^2$. ✓

In space the same computation works for a uniform ball: writing $(x_1, x_2, x_3) = (x, y, z)$, symmetry gives $\iiint x_i x_j\,dm = \tfrac15 mR^2\,\delta_{ij}$ (where $\delta_{ij} = 1$ if $i = j$ and $0$ otherwise), and with $I = \tfrac25 mR^2$ the torque vector comes out as $\boldsymbol\tau = \tfrac12 I\,\operatorname{curl}\mathbf{F}$. (This is the "beyond the course" completion of the lecture's remark; the verification script for this chapter checks the algebra.)

> **Key idea: curl and spin**
>
> A force field with $\operatorname{curl}\mathbf{F} = \mathbf{0}$ gives no angular acceleration to a small round, uniform body placed in it: the body may be pushed along, but it does not start spinning, and one already spinning keeps its spin (friction aside). A force field with nonzero curl is the kind that spins things up.

### Where the cheat lies

The step "$\iint x^2\,dm = \iint y^2\,dm$" used that the body is round. For a body with unequal spread in different directions, the torque is

$$
\tau = c\,M_{xx} + (d - a)\,M_{xy} - b\,M_{yy},\qquad M_{xx} = \iint x^2\,dm,\ M_{xy} = \iint xy\,dm,\ M_{yy} = \iint y^2\,dm,
$$

and this need not vanish when $c = b$, that is when the curl is zero. Take a dumbbell (two equal point masses at the ends of a light rod) lying along the $x$-axis in the field $\mathbf{F} = \nabla(xy) = \langle y, x\rangle$, which has zero curl ($a = d = 0$, $b = c = 1$). Then $M_{xy} = 0$ and $\tau = M_{xx} - M_{yy} = M_{xx} > 0$: the field turns the dumbbell. (Physically: the right mass is pushed up and the left mass down.) So "zero curl means no rotation" is exact for round bodies and false for elongated ones. This is why the actual explanation of the Moon always showing the same face to the Earth involves the distortion of the Moon and tidal friction, as the lecture points out, and not only the curl.

The interactive below lets you see this. The field is a general linear field $\mathbf{F} = \langle a x + b y,\ c x + d y\rangle$; a disc and a dumbbell sit at the origin. Notice that the disc's angular acceleration is always $\tfrac12(c - b)$, whatever the other entries are, while the dumbbell's depends on its orientation as well: choose $b = c$ (zero curl) and turn the dumbbell, and watch the disc stay still while the dumbbell does not.

<!-- visual:i20-1 -->

## 20.3 Why gravity cannot spin a rigid ball

### The gravitational field has zero curl

A point mass $M$ at the origin attracts a unit mass at $\mathbf{r} = \langle x, y, z\rangle$ with the force of Newton's law, of magnitude $GM/\rho^2$ and directed toward the origin, where $\rho = |\mathbf{r}| = \sqrt{x^2 + y^2 + z^2}$:

$$
\mathbf{F}(x, y, z) = -\frac{GM}{\rho^3}\langle x, y, z\rangle .
$$

This field is a gradient. Since $\partial\rho/\partial x = x/\rho$, we have $\partial(1/\rho)/\partial x = -x/\rho^3$, and similarly for $y$ and $z$, so $\mathbf{F} = \nabla\!\left(\dfrac{GM}{\rho}\right)$. The function $GM/\rho$ is minus the gravitational potential energy per unit mass. By Theorem 19.6, the curl of a gradient is zero.

> **Worked example 20.1: the curl of gravity, component by component**
>
> Write $P = -GMx\rho^{-3}$, $Q = -GMy\rho^{-3}$, $R = -GMz\rho^{-3}$. Because $\partial\rho^{-3}/\partial y = -3y\rho^{-5}$, we get $R_y = 3GMyz\rho^{-5}$ and $Q_z = 3GMyz\rho^{-5}$, so the $\mathbf{i}$-component $R_y - Q_z$ of the curl is $0$. The other two components vanish in the same way by the symmetry of the formula in $x, y, z$. So $\operatorname{curl}\mathbf{F} = \mathbf{0}$ at every point except the origin, where $\mathbf{F}$ is undefined.
>
> Divergence, for later: $P_x + Q_y + R_z = -GM\left(3\rho^{-3} - 3(x^2 + y^2 + z^2)\rho^{-5}\right) = -GM(3\rho^{-3} - 3\rho^{-3}) = 0$. The field is also divergence-free away from the origin.

Now add up many point masses. The field of an extended solid is the sum (the integral) of the fields of its pieces, and curl is linear: the curl of a sum is the sum of the curls. So the gravitational field of *any* distribution of mass is curl-free at points where there is no mass. By Section 19.10 it is conservative on simply connected regions of empty space; the work it does on a moving mass depends only on the endpoints.

### The consequence for the Earth

Put these two facts together: (1) a curl-free force gives no angular acceleration to a small, round, uniform rigid body; (2) gravity is curl-free. Auroux draws the conclusion that gravitational attraction by itself cannot make a rigid Earth start spinning or change its spin. So the Earth's rotation cannot have been *caused* by gravity: the Earth spins because it was formed spinning. He then cautions that real planets and moons are deformable, and that friction and tidal effects do change rotation. The lecture states the conclusion for "perfectly rigid, solid bodies"; Section 20.2 shows that roundness is needed too, so the precise statement is a theorem about rigid, round bodies. It is a striking example of the type of reasoning the course teaches: from a purely mathematical fact (curl of a gradient is zero) to a statement about the solar system.

*Where the analogy breaks.* We called a small body "round and rigid" and replaced the true field by its linearization. A large body sees a field that varies noticeably over its size, so the linear approximation fails; and non-round bodies feel the torques of Section 20.2. The theorem is not "gravity never rotates anything", only "gravity's curl is zero, so it cannot rotate a small round rigid body".

### The pull of a solid: a worked review

Gravitational attraction of solids was Chapter 16 (Section 16.9). The formula to remember, when a solid is symmetric about the $z$-axis and the attracted unit mass sits at the origin, is

$$
F_z = G\iiint \frac{\delta\cos\phi}{\rho^2}\,dV = G\iiint \delta\cos\phi\,\sin\phi\,d\rho\,d\phi\,d\theta ,
$$

where $\delta$ is the density, $(\rho, \phi, \theta)$ are spherical coordinates, $\cos\phi/\rho^2$ is the vertical component of the pull of one unit of mass at distance $\rho$ and polar angle $\phi$, and $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ cancels the $\rho^2$.

> **Worked example 20.2: a half-ball with density $\delta = z^2$**
>
> A solid half-ball of radius 2, lying above the $xy$-plane with its flat face on it and its centre at the origin, has density $\delta = z^2 = \rho^2\cos^2\phi$. Find the force it exerts on a unit mass at the origin.
>
> The solid is $0\le\rho\le 2$, $0\le\phi\le\pi/2$, $0\le\theta\le 2\pi$. The integrand $\delta\cos\phi\sin\phi = \rho^2\cos^3\phi\sin\phi$ separates:
>
> $F_z = G\int_0^{2\pi}d\theta\int_0^{\pi/2}\cos^3\phi\,\sin\phi\,d\phi\int_0^2\rho^2\,d\rho = G\cdot 2\pi\cdot\frac14\cdot\frac83 = \frac{4\pi G}{3}.$
>
> (Here $\int_0^{\pi/2}\cos^3\phi\sin\phi\,d\phi = [-\cos^4\phi/4]_0^{\pi/2} = \tfrac14$.) The force points toward the solid, that is in the $+z$ direction. By symmetry the $x$ and $y$ components vanish.
>
> *Check:* since $\cos\phi\le 1$, the force is at most $G\iiint\delta/\rho^2\,dV = G\iiint\cos^2\phi\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = G\cdot 2\pi\cdot\tfrac13\cdot\tfrac83 = \tfrac{16\pi}{9}G\approx 5.59\,G$. Our answer $\tfrac{4\pi}{3}G\approx 4.19\,G$ is below that bound, as it must be.

This calculation is the same as the Practice Final's half-ball problem with different numbers (Practice Final, Problem 12).

## 20.4 Maxwell's equations: four laws, two languages

### The problem they solve

Electric charges push and pull on one another across empty space, and moving charges produce magnetic effects. To describe this without action at a distance, physicists introduce two vector fields, the **electric field** $\mathbf{E}(x, y, z, t)$ and the **magnetic field** $\mathbf{B}(x, y, z, t)$. A charge $q$ in the electric field feels the force $q\mathbf{E}$; this is what drives electrons when there is a voltage difference, because (classically) $\mathbf{E}$ is minus the gradient of the voltage. A moving charge in the magnetic field is deflected, which is how magnets and motors work. (Lecture 33 writes the force law for $\mathbf{B}$ on the board, joking that he is "never sure about the sign"; we do not need it.)

*Where do the fields come from?* **Maxwell's equations** say: they are caused by charges and by their motion, and they influence each other. The equations are about the divergence and the curl of the fields, which is exactly what a course on vector calculus has been teaching. In the SI system of units they read:

| Name | Differential form (at each point) | Integral form (over closed surfaces and curves) |
|---|---|---|
| Gauss–Coulomb law | $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ | $\iint_S \mathbf{E}\cdot\mathbf{n}\,dS = Q_{\text{inside}}/\varepsilon_0$ |
| Faraday's law | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ | $\oint_C \mathbf{E}\cdot d\mathbf{r} = -\dfrac{d}{dt}\iint_S\mathbf{B}\cdot\mathbf{n}\,dS$ |
| No magnetic charge | $\nabla\cdot\mathbf{B} = 0$ | $\iint_S \mathbf{B}\cdot\mathbf{n}\,dS = 0$ |
| Current law | $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$ (steady currents) | $\oint_C \mathbf{B}\cdot d\mathbf{r} = \mu_0 I_{\text{through }S}$ |

Notation: $\rho$ is the *electric charge density* (charge per unit volume; physicists use this letter for it, not the $\rho$ of spherical coordinates, and the lecture jokes that they used it first), $Q_{\text{inside}} = \iiint_D\rho\,dV$ is the total charge inside the closed surface $S = \partial D$, $\varepsilon_0$ and $\mu_0$ are physical constants whose values depend on the system of units, $\mathbf{J}$ is the *current density* (the flow of electric charge), and $I_{\text{through }S}= \iint_S\mathbf{J}\cdot\mathbf{n}\,dS$ is the current through a surface $S$ spanning $C$. Mattuck's notes use Gaussian units, in which the first law reads $\nabla\cdot\mathbf{E} = 4\pi\rho$ and Faraday's law reads $\nabla\times\mathbf{E} = -\tfrac1c\,\partial\mathbf{B}/\partial t$, with $c$ the speed of light; the structure is identical.

Two cautions. The lecture states the last law only qualitatively: "the curl of $\mathbf{B}$ is given by" the current density $\mathbf{J}$. The constant $\mu_0$, the unit conventions, and the fact that the *complete* version of this law contains one more term, $\mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$ (Maxwell's "displacement current", needed for the propagation of light), are **beyond the course**; I give the steady-current form because it is the one that fits the sources. For closed surfaces we write a double integral with $S$ closed, as in the course.

> **Key idea: each law has two equivalent forms**
>
> The *differential form* involves only partial derivatives at a point. The *integral form* involves integrals over curves and surfaces. Mattuck's V15 notes stress that neither form is mathematics: both are empirically established laws of physics. What *is* mathematics is the statement that the two forms are equivalent, and it is proved with the divergence theorem (for the divergence laws) and Stokes' theorem (for the curl laws).

The integral form is easier to *understand* (flux is a more intuitive idea than divergence). The differential form is easier to *compute with* (derivatives need little technique, flux integrals need a lot).

## 20.5 From one form to the other, with proofs

### The Gauss–Coulomb law

> **Theorem 20.1 (Gauss–Coulomb law in two forms)**
>
> Let $\mathbf{E}$ be a continuously differentiable vector field and $\rho$ a continuous function on an open region of space. The following are equivalent: (a) $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ at every point of the region; (b) for every closed surface $S$ in the region that bounds a solid $D$ also in the region, with $\mathbf{n}$ pointing outward, $\iint_S\mathbf{E}\cdot\mathbf{n}\,dS = \dfrac{1}{\varepsilon_0}\displaystyle\iiint_D\rho\,dV$.

**Proof.** (a) ⇒ (b): by the divergence theorem (Theorem 18.1), $\iint_S\mathbf{E}\cdot\mathbf{n}\,dS = \iiint_D\nabla\cdot\mathbf{E}\,dV$, and by (a) this equals $\iiint_D\rho/\varepsilon_0\,dV$.

(b) ⇒ (a), by contraposition: we show that if (a) is false then (b) is false. If (a) fails there is a point $P_0$ where $g := \nabla\cdot\mathbf{E} - \rho/\varepsilon_0\neq 0$; say $g(P_0) > 0$ (the other case is the same with reversed inequalities). The function $g$ is continuous, so $g > 0$ on a small ball $B_0$ around $P_0$, chosen small enough to lie inside the region. Then $\iiint_{B_0}g\,dV > 0$, that is, $\iiint_{B_0}\nabla\cdot\mathbf{E}\,dV > \tfrac1{\varepsilon_0}\iiint_{B_0}\rho\,dV$. The divergence theorem turns the left side into the flux of $\mathbf{E}$ out of the sphere $S_0 = \partial B_0$. So (b) is false for the surface $S_0$. ∎

The proof uses nothing about electricity. It is a general fact: *a statement that two continuous quantities have equal integrals over every small ball forces them to be equal at every point.*

> **Worked example 20.3: a point charge**
>
> A point charge $Q$ at the origin produces (Coulomb's law) the field $\mathbf{E} = \dfrac{Q}{4\pi\varepsilon_0}\dfrac{\langle x, y, z\rangle}{\rho^3} = k\,\dfrac{\mathbf{r}}{\rho^3}$ with $k = Q/(4\pi\varepsilon_0)$. This is the gravitational field of Example 20.1 with $-GM$ replaced by $k$, so $\nabla\cdot\mathbf{E} = 0$ away from the origin, which agrees with $\rho = 0$ there. What about the flux?
>
> On a sphere of radius $a$ centred at the origin, $\mathbf{n} = \mathbf{r}/\rho$ and $\mathbf{E}\cdot\mathbf{n} = k/a^2$ is constant, so the flux is $\dfrac{k}{a^2}\cdot 4\pi a^2 = 4\pi k = Q/\varepsilon_0$, whatever $a$ is. This is the integral form with $Q_{\text{inside}} = Q$.
>
> For a cube $[-1, 1]^3$ centred at the origin, or any other closed surface around the origin, the flux is again $4\pi k$ by the *extended divergence theorem* (Theorem 18.3: cut out a small ball around the singular point, where the field has zero divergence in between). For a closed surface not containing the origin the divergence theorem applies directly, the divergence is $0$ in the solid, and the flux is $0$ (the charge is outside). *Numerical sanity check:* with $Q = 3\times10^{-9}$ C, $Q/\varepsilon_0 \approx 339$ V·m for every surface around the charge.

The integral form is also how engineers study **capacitors**. The voltage between two plates is the integral of $\mathbf{E}$ from one plate to the other, and the charge on the plates is what produces $\mathbf{E}$ between them; the flux form of Gauss's law ties the two numbers together (Lecture 33).

### Faraday's law

Faraday's law is the second Maxwell equation: a *changing magnetic field produces an electric field*. The quantity $\oint_C\mathbf{E}\cdot d\mathbf{r}$ around a closed loop $C$ is the work per unit charge for a charge going once around the loop: the *electromotive force* (EMF, in volts) driving current around a wire along $C$. The right side contains the **magnetic flux** $\Phi_B(t) = \iint_S\mathbf{B}\cdot\mathbf{n}\,dS$ through a surface $S$ spanning the loop.

> **Theorem 20.2 (Faraday's law in two forms)**
>
> Let $\mathbf{E}$ and $\mathbf{B}$ be continuously differentiable vector fields of position and time on an open region of space (at all times). The following are equivalent: (a) $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ at every point of the region and every time $t$; (b) at every time $t$, for every fixed (not moving) smooth surface $S$ with boundary curve $C$, compatibly oriented, $\oint_C\mathbf{E}\cdot d\mathbf{r} = -\dfrac{d}{dt}\iint_S\mathbf{B}\cdot\mathbf{n}\,dS$.

**Proof.** (a) ⇒ (b): by Stokes' theorem (Theorem 19.5), $\oint_C\mathbf{E}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{E})\cdot\mathbf{n}\,dS = -\iint_S\dfrac{\partial\mathbf{B}}{\partial t}\cdot\mathbf{n}\,dS$ by (a), and the last integral is $-\dfrac{d}{dt}\iint_S\mathbf{B}\cdot\mathbf{n}\,dS$ because we may differentiate under the integral sign when $\mathbf{B}$ has continuous derivatives and $S$ is a fixed bounded smooth surface. (This interchange is the one subtle step; it is proved in advanced calculus, as Mattuck remarks.)

(b) ⇒ (a), by contraposition: if (a) fails there is a point $P_0$ and a time $t_0$ with $\mathbf{V} := \nabla\times\mathbf{E} + \partial\mathbf{B}/\partial t\neq\mathbf{0}$. Work at the fixed time $t_0$ from now on. Let $\mathbf{u} = \mathbf{V}(P_0)/|\mathbf{V}(P_0)|$. Then $\mathbf{V}\cdot\mathbf{u} = |\mathbf{V}(P_0)| > 0$ at $P_0$, hence, by continuity, $\mathbf{V}\cdot\mathbf{u} > 0$ on a small disc $S_0$ centred at $P_0$ with normal $\mathbf{u}$ (small enough to lie in the region). Integrating, $\iint_{S_0}\nabla\times\mathbf{E}\cdot\mathbf{u}\,dS > -\iint_{S_0}\dfrac{\partial\mathbf{B}}{\partial t}\cdot\mathbf{u}\,dS$. Stokes' theorem on the left and the interchange of derivative and integral on the right give $\oint_{C_0}\mathbf{E}\cdot d\mathbf{r} > -\dfrac{d}{dt}\iint_{S_0}\mathbf{B}\cdot\mathbf{u}\,dS$, so (b) fails at time $t_0$ for the disc $S_0$ and its boundary circle $C_0$. ∎

(This proof is Mattuck's argument; choosing the disc normal along the vector $\mathbf{V}$ itself saves treating the three components separately.)

*Why "any surface spanning $C$" is allowed.* Two surfaces $S_1$ and $S_2$ with the same boundary $C$ together enclose a solid, and the flux of $\mathbf{B}$ through the closed surface $S_1 - S_2$ is, by the divergence theorem and $\nabla\cdot\mathbf{B} = 0$, zero. So $\iint_{S_1}\mathbf{B}\cdot\mathbf{n}\,dS = \iint_{S_2}\mathbf{B}\cdot\mathbf{n}\,dS$ (the same argument as the surface independence of Section 19.9). The third Maxwell law is what makes the right side of Faraday's law well defined: Mattuck says exactly this ("this is a consequence of the physical law $\nabla\cdot\mathbf{B} = 0$"). The lecture says the same about Stokes' theorem: "otherwise you would run into trouble trying to understand surface independence".

*The laws are consistent.* Take the divergence of Faraday's law: $\nabla\cdot(\nabla\times\mathbf{E}) = 0$ by Theorem 19.6, so $\partial(\nabla\cdot\mathbf{B})/\partial t = 0$. If the magnetic field is divergence-free at one moment, Faraday's law keeps it divergence-free forever.

> **Worked example 20.4: an alternating field through a loop**
>
> A circular wire loop of radius $R = 0.1$ m lies in the $xy$-plane, with centre on the $z$-axis. The magnetic field is uniform in space and varies in time as $\mathbf{B} = B_0\cos(\omega t)\,\mathbf{k}$ with $B_0 = 0.5$ T and $\omega = 2\pi\cdot 50$ rad/s (50 Hz, as in an electric supply). Find the EMF, and the electric field that causes it.
>
> Take $S$ the flat disc inside the loop, with $\mathbf{n} = \mathbf{k}$ and the loop counterclockwise seen from above. The flux is $\Phi_B = \pi R^2B_0\cos\omega t$ and Faraday's law (b) gives
>
> $\text{EMF} = \oint_C\mathbf{E}\cdot d\mathbf{r} = -\frac{d\Phi_B}{dt} = \pi R^2B_0\,\omega\,\sin\omega t,$
>
> with amplitude $\pi\cdot 0.01\cdot 0.5\cdot 100\pi = 0.5\pi^2 \approx 4.93$ V.
>
> For the field itself, write $\dot B = dB/dt$ for the time derivative of the $z$-component. The field $\mathbf{E} = \dfrac{\dot B}{2}\langle y, -x, 0\rangle$ has $\nabla\times\mathbf{E} = \dfrac{\dot B}{2}(-1 - 1)\mathbf{k} = -\dot B\,\mathbf{k} = -\partial\mathbf{B}/\partial t$ (so it satisfies (a)), and $\nabla\cdot\mathbf{E} = 0$ (no charge). On a circle of radius $r$, counterclockwise, $\oint(y\,dx - x\,dy) = -2\pi r^2$, so $\oint\mathbf{E}\cdot d\mathbf{r} = -\pi r^2\dot B$, the same as $-d\Phi_B/dt$. The electric field circles around the axis, with magnitude $\tfrac{r}{2}|\dot B|$ at distance $r$.
>
> *Why this is remarkable.* The electric field $\mathbf{E}$ has nonzero curl, so it is **not conservative**: going around the loop, a charge gains energy. There is no battery, no charge anywhere ($\nabla\cdot\mathbf{E} = 0$), and still there is a voltage around the loop. This is Faraday's induction and it is how a transformer works: alternating current in one coil makes a varying magnetic field, which by Faraday's law makes an EMF in the neighbouring coil (Lecture 33). The naive rule "the electric field is a gradient, the curl is zero" holds only in the static case.

The static case is the case $\partial\mathbf{B}/\partial t = \mathbf{0}$, in which Faraday's law says $\nabla\times\mathbf{E} = \mathbf{0}$: the electrostatic field of fixed charges is conservative. The interactive below shows the EMF of Worked example 20.4 and what changes when the loop is tilted: only the part of $\mathbf{B}$ along the loop's normal counts, as the flux $\iint\mathbf{B}\cdot\mathbf{n}\,dS$ says.

<!-- visual:i20-2 -->

The next figure shows the geometry of Gauss's law: closed surfaces of very different shapes around a charge all have the same flux, a closed surface that does not contain the charge has none.

<!-- visual:f20-3 -->

### The two remaining laws

The third law, $\nabla\cdot\mathbf{B} = 0$ (no magnetic charges: magnetic field lines have no sources), has the integral form "the flux of $\mathbf{B}$ through every closed surface is zero". The proof of equivalence is the proof of Theorem 20.1 with $\rho$ replaced by $0$. The fourth law has the integral form "the circulation of $\mathbf{B}$ around $C$ is $\mu_0$ times the current through any surface spanning $C$"; its equivalence with the differential form is proved exactly like Theorem 20.2, with $-\partial\mathbf{B}/\partial t$ replaced by $\mu_0\mathbf{J}$. Lecture 33 gives these two laws "just for completeness" and does not explain them further; neither will we. Notice how the four laws interlock: current makes a magnetic field (fourth law), a changing magnetic field makes an electric field (Faraday), an electric field drives current. That is what the lecture means by "all somehow intertwined in a very intricate way".

## 20.6 Harmonic potentials

Chapter 18 introduced harmonic functions: $u(x, y, z)$ is harmonic if $\nabla^2u = u_{xx} + u_{yy} + u_{zz} = 0$. The physical reason they matter is the next theorem (Mattuck, V15, Section 3).

> **Theorem 20.3 (potentials in empty space are harmonic)**
>
> Let $\mathbf{E}$ be an electrostatic field on a simply connected region of space with no charge. Then $\mathbf{E} = \nabla f$ for some function $f$ (the potential is $-f$ in physics' sign convention), and $f$ is harmonic.

*Proof.* There is no charge, so $\rho = 0$ and the Gauss–Coulomb law gives $\nabla\cdot\mathbf{E} = 0$. The field comes from static charges, so there is no changing magnetic field and Faraday's law gives $\nabla\times\mathbf{E} = \mathbf{0}$. A field with zero curl on a simply connected region is a gradient (Theorem 19.8 and Chapter 19), so $\mathbf{E} = \nabla f$. Then $0 = \nabla\cdot\mathbf{E} = \nabla\cdot\nabla f = \nabla^2f$. ∎

The same argument shows that the gravitational potential is harmonic in any region free of mass: the field is $\mathbf{F} = \nabla(GM/\rho)$ for a point mass, and $GM/\rho$ has zero Laplacian away from the origin, which is exactly the zero divergence found in Example 20.1. *Beyond the course:* the analogue of the Gauss–Coulomb law for gravity reads $\nabla\cdot\mathbf{g} = -4\pi G\rho_{\text{mass}}$ for the gravitational field $\mathbf{g}$ (force per unit mass), with $\rho_{\text{mass}}$ the mass density; the minus sign is because gravity attracts.

**Two consequences, both from Chapter 18.** The mean value property (Theorem 18.4) says that a harmonic function's value at the centre of a ball equals its average over the surface of the ball. So: the electrostatic potential at a point in empty space is the average of its values over any sphere around the point whose whole solid ball lies in the empty region, which means the potential in empty space can have no strict local minimum or maximum. Second, the divergence theorem gives, for a harmonic $f$ and any closed surface $S$ that bounds a solid $D$ lying entirely in the region, $\iint_S\nabla f\cdot\mathbf{n}\,dS = \iiint_D\nabla^2f\,dV = 0$: no net electric flux leaves any empty region. The condition on $D$, not just on $S$, matters. Space with a point charge removed is simply connected and free of charge, and a sphere around the charge lies in it, yet the flux through that sphere is $Q/\varepsilon_0\neq 0$ (Example 20.3). The solid inside the sphere contains the charge, so it is not in the region.

As Mattuck points out, one usually prescribes the values of $f$ on the boundary of a region $D$ and looks for the harmonic function with those boundary values; that is the study of partial differential equations, "see you there, maybe".

> **Worked example 20.5: a harmonic function and its flux**
>
> The function $f = x^2 + y^2 - 2z^2$ has $\nabla^2f = 2 + 2 - 4 = 0$, so it is harmonic. Its gradient is $\nabla f = \langle 2x, 2y, -4z\rangle$. On the unit sphere, $\mathbf{n} = \langle x, y, z\rangle$ and $\nabla f\cdot\mathbf{n} = 2x^2 + 2y^2 - 4z^2$. The sphere's symmetry gives $\iint x^2\,dS = \iint y^2\,dS = \iint z^2\,dS = \tfrac13\cdot 4\pi$ (their sum is $\iint 1\,dS = 4\pi$), so the flux is $\tfrac{4\pi}{3}(2 + 2 - 4) = 0$, as the divergence theorem predicts.

## 20.7 A summary of multiple integration

Lecture 35 ends its review with a reminder that the second half of 18.02 is about integrals, and that the theorems of the end of the course are "completely useless if you don't know how to compute any of the integrals that are in there". So, before the theorems, here is the whole list of integrals in one place (Session 96).

### Two things in every integral

Every integral has an *integrand* (a function, or in flux integrals a vector field) and a *region of integration* (an interval, a plane region, a solid, a curve, a surface). The lecture's safety check: the two have nothing to do with each other. When a problem hands you a piece of data, ask where it belongs. Data describing the region goes into the bounds, and into the choice of coordinates. Data describing what is being measured goes into the integrand, before the $dx\,dy$. A density, a force, a velocity is an integrand. A circle, a cone, a plane is a region.

### The integrals of the course, by dimension

| Kind | Integral | Element | Chapter |
|---|---|---|---|
| Single variable | $\int_a^b f\,dx$ | $dx$ | (18.01) |
| Double, rectangular | $\iint_R f\,dA$ | $dA = dx\,dy$ | 10 |
| Double, polar | $\iint_R f\,r\,dr\,d\theta$ | $dA = r\,dr\,d\theta$ | 10 |
| Double, general change of variables | $\iint f\,\left\lvert\dfrac{\partial(x, y)}{\partial(u, v)}\right\rvert\,du\,dv$ | $dA = \lvert J\rvert\,du\,dv$ | 11 |
| Triple, rectangular and cylindrical | $\iiint f\,dV$ | $dx\,dy\,dz$, $r\,dz\,dr\,d\theta$ | 16 |
| Triple, spherical | $\iiint f\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ | $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ | 16 |
| Line (work) | $\int_C P\,dx + Q\,dy\ (+R\,dz)$ | $d\mathbf{r}$ | 12, 19 |
| Line (flux in the plane) | $\int_C\mathbf{F}\cdot\mathbf{n}\,ds = \int_C -Q\,dx + P\,dy$ | $\mathbf{n}\,ds = \langle dy, -dx\rangle$ | 15 |
| Surface (flux in space) | $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS$ | $\mathbf{n}\,dS$ | 17 |

The lecture shows two ways of using $\lvert J\rvert$: with $u, v$ given as functions of $x, y$ one writes $du\,dv = \left\lvert\dfrac{\partial(u,v)}{\partial(x,y)}\right\rvert dx\,dy$, and it is allowed to use the Jacobian the other way round, whichever is easier; the two are reciprocal. The $\rho^2\sin\phi$ of spherical coordinates is itself the Jacobian of the change from rectangular to spherical coordinates.

### Setting up bounds: one recipe

For an iterated integral $\iint f\,dy\,dx$ the recipe is the same in every dimension (Lecture 35):

- Draw the region. Unless it is obvious, always draw it.
- The inner integral has the outer variables *fixed*. In $\iint f\,dy\,dx$ with $x$ fixed we slice the region by a vertical line, and the bounds of $y$ are the heights where the line enters and leaves the region. They are functions of $x$.
- The outer bounds are *numbers*: they come from the shadow of the region on the axis of the outer variable.
- In polar coordinates, fix $\theta$ and shoot a ray from the origin; $r$ runs from where the ray enters the region to where it leaves, a function of $\theta$. For the circle of radius 1 centred at $(1, 0)$ the equation $(x - 1)^2 + y^2 = 1$ becomes $r^2 = 2r\cos\theta$, that is $r = 2\cos\theta$, and the bounds are $0\le r\le 2\cos\theta$, $-\pi/2\le\theta\le\pi/2$.
- In space, do $z$ first (rectangular or cylindrical): for fixed $(x, y)$ or $(r, \theta)$, the vertical line enters the solid at $z_{\text{bottom}}$ and leaves at $z_{\text{top}}$. What remains is a double integral over the shadow of the solid in the $xy$-plane.
- Spherical coordinates are polar coordinates both horizontally and vertically: $r = \rho\sin\phi$, $z = \rho\cos\phi$ (draw the triangle if you forget which is the sine), with $\phi$ measured down from the positive $z$-axis.

Applications of the same integrals: area $\iint 1\,dA$, volume $\iiint 1\,dV$, mass $\iint\delta\,dA$ or $\iiint\delta\,dV$, the average of $f$ equal to $\frac1{\text{volume}}\iiint f\,dV$ (or $\frac1{\text{mass}}\iiint f\delta\,dV$ for the weighted average), the centre of mass $(\bar x, \bar y, \bar z)$ (weighted averages of the coordinates), the moment of inertia about the $z$-axis $\iiint(x^2 + y^2)\delta\,dV$, and gravitational attraction (Section 20.3). None of the *set-up* depends on what is integrated.

### The same solid in three coordinate systems

> **Worked example 20.6: a cone cut by a plane**
>
> Let $G$ be the solid above the cone $z = \sqrt{x^2 + y^2}$ and below the plane $z = 1$. Find its volume in rectangular, cylindrical and spherical coordinates.
>
> *Rectangular.* Over the point $(x, y)$ of the unit disc (the shadow: the cone meets the plane $z = 1$ in the circle $x^2 + y^2 = 1$) the vertical line runs from $z = \sqrt{x^2 + y^2}$ to $z = 1$. So $V = \displaystyle\int_{-1}^{1}\int_{-\sqrt{1 - x^2}}^{\sqrt{1 - x^2}}\left(1 - \sqrt{x^2 + y^2}\right)dy\,dx$. This is correct but the inner integral is painful. The shadow is a disc, so we switch to polar coordinates.
>
> *Cylindrical.* With $r = \sqrt{x^2 + y^2}$: $V = \displaystyle\int_0^{2\pi}\int_0^1\int_r^1 r\,dz\,dr\,d\theta = 2\pi\int_0^1 r(1 - r)\,dr = 2\pi\left(\tfrac12 - \tfrac13\right) = \tfrac{\pi}{3}$.
>
> *Spherical.* The cone $z = r$ is $\rho\cos\phi = \rho\sin\phi$, that is $\phi = \pi/4$. The plane $z = 1$ is $\rho\cos\phi = 1$, that is $\rho = \sec\phi$. A ray from the origin at angle $\phi\in[0, \pi/4]$ runs from $\rho = 0$ to $\rho = \sec\phi$:
>
> $V = \int_0^{2\pi}\int_0^{\pi/4}\int_0^{\sec\phi}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\int_0^{\pi/4}\frac{\sec^3\phi}{3}\sin\phi\,d\phi = \frac{2\pi}{3}\left[\frac{1}{2\cos^2\phi}\right]_0^{\pi/4} = \frac{2\pi}{3}\left(1 - \frac12\right) = \frac{\pi}{3}.$
>
> All three agree. *Sanity check:* a cone of height 1 and base radius 1 has volume $\tfrac13\pi\cdot 1^2\cdot 1 = \tfrac{\pi}{3}$ (one third of the cylinder of the same base and height), and the solid between the cone's surface and the plane, with the vertex at the bottom, is exactly such a cone.

<!-- visual:f20-2 -->

The figure shows the three descriptions of this one solid. Look at which slicing each system uses: vertical lines over the unit disc, vertical lines over the unit disc but described by $r$ and $\theta$, and rays from the origin. Notice that in the spherical description the integrand is trivial and the whole difficulty is in the bound $\rho = \sec\phi$.

### An integral that cannot be done by antiderivatives

> **Worked example 20.7: the Gaussian integral (Practice Final, Problem 18)**
>
> The function $e^{-x^2}$ has no elementary antiderivative, yet $I = \int_0^\infty e^{-x^2}\,dx$ can be computed exactly by passing to two dimensions. Since $y$ is only a name, $I = \int_0^\infty e^{-y^2}\,dy$ also, and the product of two independent integrals is an iterated double integral:
>
> $I^2 = \int_0^\infty e^{-x^2}\,dx\int_0^\infty e^{-y^2}\,dy = \int_0^\infty\int_0^\infty e^{-x^2 - y^2}\,dy\,dx .$
>
> The region is the first quadrant, $0\le\theta\le\pi/2$, $0\le r<\infty$, and $e^{-x^2 - y^2} = e^{-r^2}$. In polar coordinates the factor $r$ from $dA = r\,dr\,d\theta$ makes the integral elementary:
>
> $I^2 = \int_0^{\pi/2}\int_0^\infty e^{-r^2}\,r\,dr\,d\theta = \frac{\pi}{2}\left[-\frac{e^{-r^2}}{2}\right]_0^\infty = \frac{\pi}{2}\cdot\frac12 = \frac{\pi}{4}.$
>
> Since $I > 0$, $I = \dfrac{\sqrt\pi}{2}$. *Numerical check:* $\sqrt\pi/2 = 0.886227$, and numerical integration of $e^{-x^2}$ over $[0, 6]$ gives the same value to 6 digits (the verification script does this).

## 20.8 The four integral theorems together

### The table

Lecture 35 organizes the theorems on the blackboard in a table: *work* against *flux*, *plane* against *space*. Add the fundamental theorem for line integrals and the one-variable fundamental theorem of calculus, and you have the complete family. Each row says that the integral of a *derivative* over a region equals the integral of the *undifferentiated* quantity over the boundary of the region.

| Theorem | Region | Integral of a derivative over the region | = | Integral over its boundary |
|---|---|---|---|---|
| Fundamental theorem of calculus (18.01) | interval $[a, b]$ | $\int_a^b f'(x)\,dx$ | = | $f(b) - f(a)$ |
| Fundamental theorem for line integrals (Theorem 13.1, 19.1) | curve $C$ from $P_0$ to $P_1$ | $\int_C\nabla f\cdot d\mathbf{r}$ | = | $f(P_1) - f(P_0)$ |
| Green's theorem, work form (Theorem 14.1) | plane region $R$ | $\iint_R(N_x - M_y)\,dA$ | = | $\oint_C M\,dx + N\,dy$ |
| Green's theorem, flux form (Theorem 15.1) | plane region $R$ | $\iint_R(P_x + Q_y)\,dA$ | = | $\oint_C\mathbf{F}\cdot\mathbf{n}\,ds$ |
| Stokes' theorem (Theorem 19.5) | surface $S$ in space | $\iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS$ | = | $\oint_C\mathbf{F}\cdot d\mathbf{r}$ |
| Divergence theorem (Theorem 18.1) | solid $D$ in space | $\iiint_D\nabla\cdot\mathbf{F}\,dV$ | = | $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS$ |

The lecture names the two *work* theorems (Green and Stokes) and the two *flux* theorems (Green's flux form and the divergence theorem). "In a way," Auroux says, "I would be tempted to say that this table of four theorems is somehow the crucial point of 18.02." Then he adds the proviso quoted at the start of Section 20.7: they are useless without the integrals.

<!-- visual:f20-1 -->

The figure draws the family: in each panel a region, its boundary, and the arrow "derivative inside = function on the boundary", with the dimension count 1, 2, 2 and 3.

### How the theorems relate

- **Stokes contains Green's work form.** For a closed curve in the $xy$-plane and $S$ the flat region inside it, $\mathbf{n} = \mathbf{k}$ and $(\nabla\times\mathbf{F})\cdot\mathbf{k} = N_x - M_y$ (Section 19.5).
- **The divergence theorem contains Green's flux form.** A plane region is a flat solid of unit thickness: apply the divergence theorem to the field $\langle P(x, y), Q(x, y), 0\rangle$, which has no $z$-component and does not depend on $z$. The flux through the two flat faces vanishes, the flux through the vertical side is $\oint_C\mathbf{F}\cdot\mathbf{n}\,ds$ times the thickness $1$, and the triple integral is $\iint_R(P_x + Q_y)\,dA$ times $1$ (Chapter 18).
- **Green's two forms are the same theorem**, rotated by 90 degrees: put $(P, Q) = (N, -M)$ in the flux form and the integrals of the work form appear. This is the content of $\mathbf{n}\,ds = \langle dy, -dx\rangle$ (Chapter 15).
- **The fundamental theorem for line integrals is the "zero-dimensional" case**: the boundary of a curve is two points, and "integrating over the boundary" means subtracting the values at the ends. Then $\nabla f$ plays the role of the derivative.
- **Why the curl is the right quantity.** The curl is "the amount by which the field fails to be conservative": if it vanishes on a simply connected region, the surface (or region) integral in Stokes' (or Green's) theorem is zero, so the work around every closed curve in the region is zero (each such curve bounds a surface in the region), which is path independence. (On Auroux's blackboard the curl integral was on the right-hand side; in our table it is the left column.) The lecture's words are that the curl "measures how much the field fails to be conservative".
- **Why the divergence is the right quantity.** For a velocity field, divergence is the rate of expansion, the amount of sources per unit volume; summed over everything inside, it gives the total amount produced, which is what must go out through the boundary.

### The two zero rules behind everything

Theorem 19.6 gave two identities: $\nabla\times(\nabla f) = \mathbf{0}$ and $\nabla\cdot(\nabla\times\mathbf{F}) = 0$. In words: *the boundary of a boundary is empty*. They are the reason that a conservative field has zero closed-curve integrals, that the flux of a curl through a closed surface is zero, and that Stokes' theorem allows any surface bounded by $C$ (two such surfaces form a closed surface). Section 20.12 shows how all the zero rules and all the theorems of the table are one statement.

### Using the theorems: which hypotheses?

- Every theorem needs the field to be **continuously differentiable on the whole region, including its boundary**. If the field has a singularity (like $\mathbf{r}/\rho^3$ at the origin), the theorem does not apply to a region containing it; use the extended versions (Theorems 15.2, 18.3, 19.7) that cut the singularity out.
- Orientation matters: boundary curves of plane regions are counterclockwise; the surface and its boundary curve satisfy the right-hand rule; the surface bounding a solid is oriented outward.
- The potential-function tests (curl equal to zero) give a gradient field only on a *simply connected* region (Theorems 14.2, 15.3, 19.8).

### One field, every theorem

> **Worked example 20.8: verifying the whole family**
>
> Let $\mathbf{F} = \langle -y, x, z\rangle$ and let $D$ be the upper unit half-ball $x^2 + y^2 + z^2\le 1$, $z\ge 0$. Its boundary consists of the hemisphere $S$ ($\mathbf{n} = \langle x, y, z\rangle$, outward) and the flat disc $B$ in the $xy$-plane ($\mathbf{n} = -\mathbf{k}$). The curve $C$ is the unit circle in the $xy$-plane, counterclockwise from above. We have $\nabla\cdot\mathbf{F} = 0 + 0 + 1 = 1$ and $\nabla\times\mathbf{F} = \langle 0, 0, 2\rangle$.
>
> *Divergence theorem.* The right side is $\iiint_D 1\,dV = \tfrac12\cdot\tfrac43\pi = \tfrac{2\pi}{3}$. On $S$: $\mathbf{F}\cdot\mathbf{n} = -yx + xy + z^2 = z^2$, and with $dS = \sin\phi\,d\phi\,d\theta$ we get $\iint_S z^2\,dS = \int_0^{2\pi}\int_0^{\pi/2}\cos^2\phi\sin\phi\,d\phi\,d\theta = \tfrac{2\pi}{3}$. On $B$: $z = 0$ and $\mathbf{F}\cdot(-\mathbf{k}) = -z = 0$. Total flux $\tfrac{2\pi}{3}$ on both sides. ✓
>
> *Stokes' theorem.* Direct: $x = \cos t$, $y = \sin t$, $z = 0$: $\oint\mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi}(\sin^2 t + \cos^2 t)\,dt = 2\pi$. Through $S$: $(\nabla\times\mathbf{F})\cdot\mathbf{n} = 2z$, so $\iint_S 2z\,dS = 2\int_0^{2\pi}\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi\,d\theta = 2\pi$. Through the flat disc ($\mathbf{n} = \mathbf{k}$): $\iint_B 2\,dA = 2\pi$. Three computations (one line integral, two surfaces), one answer. ✓
>
> *Green's theorem, both forms.* In the plane the field is $\langle -y, x\rangle$. Work form: $\oint = 2\pi$ and $\iint_{\text{disc}}(N_x - M_y)\,dA = \iint 2\,dA = 2\pi$. ✓ Flux form: on the unit circle $\mathbf{n} = \langle x, y\rangle$ and $\mathbf{F}\cdot\mathbf{n} = -yx + xy = 0$, so the flux is $0$, and $\iint(P_x + Q_y)\,dA = \iint 0\,dA = 0$. ✓
>
> *Fundamental theorem for line integrals.* It does not apply, and the example shows why: $\nabla\times\mathbf{F}\neq\mathbf{0}$, and the closed-curve integral $2\pi$ is not zero, so $\mathbf{F}$ is not a gradient. For a gradient field, for example $\nabla(x^2 + yz)$, the integral from $(0, 0, 0)$ to $(1, 2, 3)$ would be $f(1, 2, 3) - f(0, 0, 0) = 1 + 6 = 7$ along every path.

## 20.9 Choosing the right tool

The theorems are tools, and the skill is knowing which one to reach for. The following table is the course's decision procedure in compressed form. (It is an author's synthesis of the methods of Lectures 33 to 35 and the exam solutions, not a quotation.)

| You are asked for | First check | Tool |
|---|---|---|
| Work of $\mathbf{F}$ along a curve $C$ | Is $\nabla\times\mathbf{F} = \mathbf{0}$ on a simply connected region? | If yes: find a potential $f$ and compute $f(\text{end}) - f(\text{start})$. If no: parametrize $C$ and integrate $\mathbf{F}\cdot\mathbf{r}'\,dt$. |
| Work around a closed curve | Plane or space? Is the curl simple? | Plane: Green. Space: Stokes with the simplest surface bounded by $C$. |
| Flux through a closed surface | Is the divergence simple? Singular points inside? | Divergence theorem; cut out singular points. |
| Flux through an open surface | Can you close it off with a simple surface? | Direct: $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$ for a graph, or $\mathbf{N}/(\mathbf{N}\cdot\mathbf{k})\,dx\,dy$ if you know a normal $\mathbf{N}$ with $\mathbf{N}\cdot\mathbf{k}\neq 0$ (this gives the upward orientation; change the sign for downward). Or close off, then subtract the flux through the added surface. |
| Flux through a closed plane curve | Is the divergence simple? | Green's flux form; otherwise $\oint -Q\,dx + P\,dy$. |
| Area or volume, mass, moments | What is the shape of the region? | Polar or cylindrical for discs, cylinders; spherical for balls and cones; Jacobian for curvilinear regions. |
| An integral with no elementary antiderivative | Is the region symmetric? | Change the order, or go to polar coordinates (Example 20.7). |
| Largest or smallest value | Constraint or not? | No constraint: critical points, second derivative test, boundary and infinity. Constraint: Lagrange multipliers $\nabla f = \lambda\nabla g$. |

A common mistake and a useful shortcut, both from Lecture 35. The mistake: $\mathbf{n}\,dS$ for a graph $z = f(x, y)$ equals $\langle -f_x, -f_y, 1\rangle\,dx\,dy$, but $dS$ alone is *not* $dx\,dy$: $dS$ is area on the slanted surface and $dx\,dy$ is area on the map in the $xy$-plane. Separately, $\mathbf{n} = \langle -f_x, -f_y, 1\rangle/\sqrt{f_x^2 + f_y^2 + 1}$ and $dS = \sqrt{f_x^2 + f_y^2 + 1}\,dx\,dy$; the square roots cancel when multiplied. Replacing $\mathbf{n}\,dS$ by the unnormalized vector *and* keeping a separate $dS$ is "a pretty bad conceptual mistake". The shortcut: if a surface is given as a level set $g(x, y, z) = 0$, then $\nabla g$ is a normal vector and one may use $\mathbf{N} = \nabla g$.

## 20.10 Course review, unit by unit

The OCW course ends with four review sessions (Sessions 99 to 102), based on Lectures 34 and 35 of the 2007 course. Here is the review, with chapters where each item is developed.

### Unit 1: vectors, matrices, curves (Chapters 1 to 4; Session 99)

- Dot product $\mathbf{a}\cdot\mathbf{b} = \sum a_ib_i = |\mathbf{a}||\mathbf{b}|\cos\theta$: detects perpendicularity, measures angles.
- Cross product: its length is the area of the parallelogram; it gives a vector perpendicular to two given ones, hence the equation $ax + by + cz = d$ of a plane, in which $\langle a, b, c\rangle$ is a normal vector.
- Lines and curves are parametric ($x = x_0 + at$, and so on): the constants are a point and a direction (the velocity). A line meets a plane where substituting the parametrization into the plane's equation gives the value of $t$.
- To parametrize a complicated motion (the "rotating wheel" problems), decompose the position vector into a sum of simpler vectors using one parameter. An ellipse as a cylinder $x^2 + y^2 = a^2$ cut by the plane $z = c_1x + c_2y + d$ is $x = a\cos t$, $y = a\sin t$, $z = ac_1\cos t + ac_2\sin t + d$.
- Velocity $\mathbf{v} = d\mathbf{r}/dt = \mathbf{T}\,ds/dt$ is tangent to the curve; its length is the speed; the acceleration is $d\mathbf{v}/dt$; the product rule for dot and cross products is the method behind Kepler's second law.
- Matrices: multiplication; the inverse of a square matrix by minors, signs (checkerboard), transpose, division by the determinant; invertible exactly when the determinant is nonzero; $A\mathbf{x} = \mathbf{b}$ has the single solution $A^{-1}\mathbf{b}$ then; a homogeneous system $A\mathbf{x} = \mathbf{0}$ has only $\mathbf{x} = \mathbf{0}$ if $A$ is invertible, infinitely many solutions if not.

### Unit 2: functions of several variables (Chapters 5 to 9; Session 100)

- Graphs and contour plots; partial derivatives as slopes of slices; linear approximation $\Delta f\approx f_x\,\Delta x + f_y\,\Delta y$ and the tangent plane.
- The differential $df = f_x\,dx + f_y\,dy$ and the chain rules, including change of variables $x(u, v)$, $y(u, v)$.
- The gradient $\nabla f$ is perpendicular to the level curves and points uphill; the directional derivative in a unit direction $\mathbf{u}$ is $\nabla f\cdot\mathbf{u}$, zero along level curves.
- Critical points are where $\nabla f = \mathbf{0}$; the second derivative test (with $AC - B^2$) classifies them but is inconclusive when it is zero. Global extrema also need the boundary of the domain, and behaviour at infinity.
- Lagrange multipliers for non-independent variables: solve $\nabla f = \lambda\nabla g$ together with the constraint. The second-derivative test does not apply; compare values.
- Constrained partial derivatives: $\partial f/\partial x$ can mean three things (formal; $y$ held constant with $z$ dependent; $z$ held constant with $y$ dependent), computed by the chain rule or differentials.

### Unit 3: double integrals and line integrals in the plane (Chapters 10 to 15; Session 101)

- Iterated double integrals, polar coordinates, Jacobians (Section 20.7); applications (area, mass, centre of mass, moment of inertia).
- Line integrals $\int M\,dx + N\,dy$ by a single parameter; gradient fields: the test $N_x = M_y$ (a single condition in the plane), potential by integrating $f_x = M$ and matching $f_y = N$, or by a line integral along a path from the origin; the fundamental theorem for line integrals gives path independence.
- Flux in the plane with $\mathbf{n} = \mathbf{T}$ rotated 90 degrees clockwise, $\mathbf{n}\,ds = \langle dy, -dx\rangle$. Green's theorem in both forms.

### Unit 4: triple integrals and vector calculus in space (Chapters 16 to 19; Session 102)

- Triple integrals in rectangular, cylindrical and spherical coordinates; mass, centre of mass, moments, gravitational attraction.
- Vector fields in space; curl as $\nabla\times\mathbf{F}$ (three conditions for a gradient field); potentials in space (two methods, as in the plane).
- Flux through surfaces; the divergence theorem; Stokes' theorem; the zero rules; Maxwell's equations as the application (Sections 20.4 to 20.6).

## 20.11 What the final exam asks

OCW provides an exam for each unit and a final, each with solutions (Exam 4 and its practice exam on the vector calculus unit, the Practice Final and the Final). I read the practice exams and the final's problem statements to see their types.

### The Practice Final

The Practice Final (3 hours) has 18 problems. Their types, with the chapters that prepare for them:

| Problem | Type | Chapter |
|---|---|---|
| 1 | Plane through three points: cross product of two edge vectors, then substitute a point | 2 |
| 2 | Value of a parameter making a homogeneous system singular (determinant zero); one entry of an inverse by cofactors | 2, 3 |
| 3, 4 | Parametric curve from geometry (a point on a tape roll being unwound); constant speed; where a curve crosses a coordinate plane | 4 |
| 5 | Directional derivative and an approximate change of $\omega$ | 5, 8 |
| 6 | Tangent plane to a level surface and the angle between two planes via their normals | 7, 8 |
| 7, 8 | Closest point on a plane via Lagrange multipliers; constrained partials from given gradients | 9 |
| 9 | Change the order of integration to evaluate $\int\int x e^{-y^2}$-type integral | 10 |
| 10 | Moment of inertia of a region bounded by four circular arcs, polar integral set up using symmetry | 10 |
| 11 | Flux as a line integral and Green's theorem: which constants make flux equal to area | 15 |
| 12 | Gravitational attraction of a solid hemisphere with a given density | 16, 20 |
| 13 | Line integral along a segment | 12 |
| 14 | When is a field conservative; find a potential; a surface on which the potential is constant | 13, 19 |
| 15, 16 | Flux through a closed surface (paraboloid cap and flat base) by the divergence theorem, then directly | 17, 18 |
| 17 | A closed-curve integral on a cylinder, by Stokes' theorem | 19 |
| 18 | The Gaussian integral by polar coordinates | 10, 20 |

The Final itself (15 problems; the stated point values add up to 250) has the same flavour: a plane and a line, the inverse and determinant of a $3\times3$ matrix, a unit tangent vector, a tangent plane and linearization, a critical point with the second derivative test, a Lagrange set-up, a chain rule, an order-of-integration problem, a change of variables with given inverse transformation, flux in the plane (directly and by Green), the mass and centre of mass of a cone in cylindrical and spherical coordinates, a gradient test with potential and line integral, flux through a quarter-cylinder by the divergence theorem, and Stokes' theorem on a paraboloid.

### Exam 4 and its practice exam

The unit exam on vector calculus (Exam 4: five problems totalling 100 points; the practice exam has six) tests the last third of the course: set up a triple integral in cylindrical coordinates for a moment of inertia; write a ball in spherical coordinates, including the equation $\rho = 2a\cos\phi$ for a sphere tangent to the $xy$-plane at the origin, and a cap above a plane; test a field for conservativity and find a potential; compute a flux directly and by closing off the surface with a simple one and using the divergence theorem; and show that a flux of a curl through any piece of the unit sphere is zero.

### Habits that these exams reward

- Read the instruction: "set up but do not evaluate" asks for integrand and bounds only; "show work" means the method is graded.
- Sketch regions and fields first. A rough sketch of the field predicts the sign of a flux.
- Check the answer's size and sign (for example, a flux of $F = x\mathbf{i}$ out of a region in the first octant is positive).
- When a problem asks for the same quantity two ways, the two answers must agree; if not, the error is in one of them.
- State the hypotheses of a theorem before using it: where is $\mathbf{F}$ defined?

## 20.12 Beyond the course: one theorem to rule them all

*Supplementary; not examined.* Mattuck's notes on topology end by remarking that Green's, Stokes' and the divergence theorem "all relate an integral over the interior of some closed curve or surface with an integral over its boundary", and that there is a much more general result, the **generalized Stokes' theorem**, which connects an integral over an $n$-dimensional hypersurface with an integral over its $(n-1)$-dimensional boundary. The notes say that Green's and Stokes' theorems are the case $n = 2$ and that the divergence theorem is closely related to $n = 3$ in 3-space, and that this theorem is central to understanding $n$-dimensional space and more general spaces called $n$-dimensional manifolds.

In the language of *differential forms* (a subject of later courses) the theorem is a single line, $\displaystyle\int_{\partial M}\omega = \int_M d\omega$, where $M$ is a region, $\partial M$ its boundary, $\omega$ a "form" (an object that can be integrated over a region of the right dimension) and $d\omega$ its "exterior derivative". The vector-calculus operations of this course are three special cases of the same derivative $d$:

| Form $\omega$ | Dimension integrated over | $d\omega$ corresponds to |
|---|---|---|
| a function $f$ (0-form) | points | $\nabla f$ (a field that is integrated along curves) |
| a field $\mathbf{F}$ integrated along curves (1-form) | curves | $\nabla\times\mathbf{F}$ (integrated over surfaces) |
| a field $\mathbf{G}$ integrated over surfaces (2-form) | surfaces | $\nabla\cdot\mathbf{G}$ (integrated over solids) |

(This dictionary is an author's summary; the details belong in a course on differential geometry.) Reading down the column: the fundamental theorem for line integrals, Stokes' theorem and the divergence theorem are the same equation $\int_{\partial M}\omega = \int_Md\omega$ in dimensions 1, 2 and 3, and Green's theorem is Stokes' theorem in a plane. Applying $d$ twice always gives zero, which is exactly the pair of identities $\nabla\times\nabla f = \mathbf{0}$ and $\nabla\cdot(\nabla\times\mathbf{F}) = 0$: both say that the boundary of a boundary is empty. The single-variable fundamental theorem of calculus, $\int_a^bf'\,dx = f(b) - f(a)$, is the case of a curve in one dimension.

## 20.13 Exercises

1. **(Concept)** For each integral name the theorem that turns it into an integral of a derivative over the inside (or says why none applies), and write the new integral. (a) $\oint_C\mathbf{F}\cdot d\mathbf{r}$ for a closed plane curve $C$ bounding a region $R$. (b) $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS$ for a closed surface $S$ bounding a solid $D$. (c) $\int_C\nabla f\cdot d\mathbf{r}$ along a curve from $P_0$ to $P_1$. (d) $\oint_C\mathbf{F}\cdot d\mathbf{r}$ for a closed space curve $C$ bounding a surface $S$. (e) $\oint_C\mathbf{F}\cdot\mathbf{n}\,ds$ for a closed plane curve. (f) What changes in (b) if $\mathbf{F}$ is undefined at one point of $D$?
2. **(Computation)** The force per unit mass $\mathbf{F} = \langle 2x + 3y,\ 7x - y\rangle$ acts in the plane. (a) Find the curl and the angular acceleration it gives to a small uniform disc centred at the origin. (b) A dumbbell of total mass $m = 2$ and length $L = 1$ (two masses $m/2$ at the ends of a light rod) has its centre at the origin and its rod at $30^\circ$ above the $x$-axis. Using the torque formula of Section 20.2, find its torque and angular acceleration (its moment of inertia is $mL^2/4$) and compare with (a). (c) For the zero-curl field $\mathbf{F} = \langle y, x\rangle$ find the dumbbell's torque as a function of the rod angle $\alpha$ and the angles at which it vanishes.
3. **(Proof)** Show that the gravitational field $\mathbf{F} = -GM\,\mathbf{r}/\rho^3$ of a point mass has zero curl and zero divergence away from the origin. Explain why the same is then true for the field of any collection of point masses, at points where there is no mass, and what this implies for a small rigid uniform ball in that field.
4. **(Application)** A point charge $Q = 3\times10^{-9}$ C sits at the origin; $\varepsilon_0 = 8.854\times10^{-12}$ in SI units. Find the flux of its electric field out of (a) the sphere of radius 3 centred at the origin, (b) the cube $[-1, 1]^3$, (c) the cube $[1, 2]^3$. Justify each.
5. **(Application)** A circular loop of radius $R = 0.2$ m lies in the $xy$-plane. The magnetic field is $\mathbf{B} = 0.8\,e^{-2t}\,\mathbf{k}$ (in teslas, with $t$ in seconds), uniform in space. Find the EMF around the loop (counterclockwise from above) as a function of $t$, its value at $t = 0.5$ s, and the magnitude of the induced electric field at distance $0.2$ m from the axis at that time.
6. **(Proof)** Using Faraday's law $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ and Theorem 19.6, prove that $\partial(\nabla\cdot\mathbf{B})/\partial t = 0$. Then prove that if $\nabla\cdot\mathbf{B} = 0$ the flux of $\mathbf{B}$ through a surface depends only on the boundary curve of the surface.
7. **(Computation)** (a) Find $c$ so that $f = x^2 + y^2 + cz^2$ is harmonic. (b) For this $f$ compute the flux of $\nabla f$ out of the sphere of radius 2 centred at the origin, directly and with the divergence theorem. (c) Repeat both for $g = x^2 + y^2 + z^2$ and explain the difference.
8. **(Computation)** Using the value $\int_0^\infty e^{-x^2}\,dx = \sqrt\pi/2$ obtained in Section 20.7 and the change of variables $u = x$, $v = 2y$, evaluate $\iint_{\mathbb{R}^2}e^{-x^2 - 4y^2}\,dA$.
9. **(Computation)** Find the area of the region in the first quadrant bounded by the hyperbolas $xy = 1$ and $xy = 4$ and the lines $y = x$ and $y = 3x$, using $u = xy$ and $v = y/x$.
10. **(Computation)** Evaluate $\displaystyle\int_0^2\int_{y/2}^1\cos(x^2)\,dx\,dy$ by changing the order of integration.
11. **(Computation)** A solid half-ball of radius $a = 3$ lies above the $xy$-plane, with its flat face on it and its centre at the origin, and has density $\delta = \rho$ (the distance from the origin). Find the gravitational force it exerts on a unit mass at the origin.
12. **(Computation)** Show that $\mathbf{F} = \langle yz + 2x,\ xz + 3y^2,\ xy - 1\rangle$ is a gradient field, find a potential, and compute $\int_C\mathbf{F}\cdot d\mathbf{r}$ along any curve from $(1, 2, 0)$ to $(2, 1, 3)$.
13. **(Computation)** Let $S$ be the part of the paraboloid $z = 4 - x^2 - y^2$ with $z\ge 0$, oriented upward, and $\mathbf{F} = \langle x, 2y, 3 - z\rangle$. Find the flux of $\mathbf{F}$ through $S$ in two ways: directly, and by closing $S$ with the flat disc below it and using the divergence theorem.
14. **(Computation)** Let $\mathbf{F} = \langle z, x, y\rangle$ and let $C$ be the triangle with vertices $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$, traversed in this order. Compute $\oint_C\mathbf{F}\cdot d\mathbf{r}$ directly and by Stokes' theorem.
15. **(Proof)** Let $\mathbf{F} = \langle z^2, y^2, xz\rangle$. Show that $\oint_C\mathbf{F}\cdot d\mathbf{r} = 0$ for every simple closed curve $C$ that bounds a piece of the cylinder $x^2 + z^2 = 1$. (Practice Final, Problem 17.) Where exactly was the hypothesis "bounds a piece" used?
16. **(Computation)** Let $R$ be the square $[0, 2]\times[0, 2]$, positively oriented, and $\mathbf{F} = \langle xy,\ x + y\rangle$. Verify Green's theorem in both its forms by computing each side.
17. **(Computation)** (a) Find the tangent plane to $x^2 + 2y^2 + 3z^2 = 6$ at $(1, 1, 1)$ and the angle between this plane and the $xy$-plane. (b) Use Lagrange multipliers to find the point of the plane $x + 2y - 2z = 9$ closest to the origin, and its distance.
18. **(Application and synthesis)** Let $\mathbf{F} = \langle y - z,\ z - x,\ x - y\rangle$ and let $C$ be the unit circle in the $xy$-plane, counterclockwise from above. Find $\oint_C\mathbf{F}\cdot d\mathbf{r}$ directly; then by Stokes' theorem through (a) the flat disc and (b) the upper unit hemisphere. Explain why the two surface answers must agree, using the divergence theorem.

### Solutions

> **Solution 20.1**
>
> (a) Green's theorem, work form (Theorem 14.1): $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_R(N_x - M_y)\,dA$ with $\mathbf{F} = \langle M, N\rangle$.
>
> (b) The divergence theorem (Theorem 18.1): $\iint_S\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_D\nabla\cdot\mathbf{F}\,dV$, $\mathbf{n}$ outward.
>
> (c) The fundamental theorem for line integrals (Theorem 13.1): $\int_C\nabla f\cdot d\mathbf{r} = f(P_1) - f(P_0)$. No region integral is needed.
>
> (d) Stokes' theorem (Theorem 19.5): $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS$ for any surface $S$ with boundary $C$ and compatible orientation.
>
> (e) Green's theorem, flux form (Theorem 15.1): $\oint_C\mathbf{F}\cdot\mathbf{n}\,ds = \iint_R(P_x + Q_y)\,dA$ with $\mathbf{F} = \langle P, Q\rangle$ and $\mathbf{n}$ outward.
>
> (f) The divergence theorem needs $\mathbf{F}$ continuously differentiable throughout $D$, so it does not apply directly. Cut out a small ball around the singular point and apply the theorem to the rest (the extended divergence theorem, Theorem 18.3): the flux through $S$ equals the flux through the small sphere plus $\iiint\nabla\cdot\mathbf{F}\,dV$ over the remaining solid. For the field of Example 20.3 the last term is $0$.

> **Solution 20.2**
>
> (a) Here $a = 2$, $b = 3$, $c = 7$, $d = -1$, so the curl is $(c - b)\mathbf{k} = 4\mathbf{k}$. The disc's angular acceleration is half of it: $4/2 = 2$.
>
> (b) The masses $1$ and $1$ sit at $\pm\tfrac12(\cos30^\circ, \sin30^\circ)$. The second moments are $M_{xx} = 2\cdot 1\cdot\tfrac14\cos^230^\circ = \tfrac12\cdot\tfrac34 = \tfrac38$, $M_{yy} = \tfrac12\cdot\tfrac14 = \tfrac18$, $M_{xy} = \tfrac12\sin30^\circ\cos30^\circ = \tfrac12\cdot\tfrac12\cdot\tfrac{\sqrt3}2 = \tfrac{\sqrt3}{8}$. The torque is
>
> $\tau = cM_{xx} + (d - a)M_{xy} - bM_{yy} = 7\cdot\tfrac38 - 3\cdot\tfrac{\sqrt3}{8} - 3\cdot\tfrac18 = \frac{18 - 3\sqrt3}{8}\approx 1.6005.$
>
> With $I = mL^2/4 = \tfrac12$ the angular acceleration is $\tau/I = \dfrac{18 - 3\sqrt3}{4}\approx 3.201$, noticeably different from the disc's $2$. The dumbbell is not round, so the curl alone does not determine its spin.
>
> (c) For $\langle y, x\rangle$: $a = d = 0$ and $b = c = 1$, so $\tau = M_{xx} - M_{yy} = \tfrac12(\cos^2\alpha - \sin^2\alpha) = \tfrac12\cos2\alpha$. It is $\tfrac12$ at $\alpha = 0$ (acceleration $1$) and vanishes at $\alpha = 45^\circ$ and $135^\circ$, although the curl is $0$ everywhere. A curl-free field can spin a non-round body.

> **Solution 20.3**
>
> Write $\mathbf{F} = \langle P, Q, R\rangle = -GM\langle x, y, z\rangle\rho^{-3}$. Since $\partial\rho/\partial x = x/\rho$, we get $\partial\rho^{-3}/\partial x = -3x\rho^{-5}$, and similarly for $y, z$. Then
>
> $R_y = -GMz\cdot(-3y\rho^{-5}) = 3GMyz\rho^{-5}$ and $Q_z = -GMy\cdot(-3z\rho^{-5}) = 3GMyz\rho^{-5}$, so $R_y - Q_z = 0$. In the same way $P_z - R_x = 3GMxz\rho^{-5} - 3GMxz\rho^{-5} = 0$ and $Q_x - P_y = 0$. The curl is $\mathbf{0}$. (Equivalently $\mathbf{F} = \nabla(GM/\rho)$ and Theorem 19.6 applies.)
>
> Divergence: $P_x = -GM(\rho^{-3} - 3x^2\rho^{-5})$, and similarly for $Q_y$ and $R_z$. Their sum is $-GM(3\rho^{-3} - 3(x^2 + y^2 + z^2)\rho^{-5}) = -GM(3\rho^{-3} - 3\rho^{-3}) = 0$.
>
> Several masses: the field is a sum $\sum\mathbf{F}_i$ of such fields, each with its own centre; curl and divergence are linear, so each is zero at any point that is not one of the centres. For a continuous distribution the sum is an integral over mass, and at a point outside the mass differentiation passes under the integral sign.
>
> Implication: by Section 20.2 the curl (zero) is twice the angular acceleration of a small round rigid uniform body, so gravity alone gives no angular acceleration to it.

> **Solution 20.4**
>
> (a) By Example 20.3 the flux through any sphere around the charge is $Q/\varepsilon_0 = 3\times10^{-9}/8.854\times10^{-12}\approx 338.8$ V·m.
>
> (b) The cube $[-1, 1]^3$ contains the origin. Cut out the ball of radius $\tfrac12$ around the origin. In the solid between the cube and the ball, $\mathbf{E} = k\mathbf{r}/\rho^3$ is smooth with divergence $0$, so by the extended divergence theorem the flux through the cube equals the flux through the small sphere: $\approx 338.8$ V·m again.
>
> (c) The cube $[1, 2]^3$ does not contain the origin, and $\mathbf{E}$ is smooth on it, with divergence $0$. By the divergence theorem the flux is $0$, as Gauss's law says for a closed surface enclosing no charge.

> **Solution 20.5**
>
> The flux through the flat disc ($\mathbf{n} = \mathbf{k}$) is $\Phi_B = \pi R^2\cdot 0.8e^{-2t} = 0.032\pi e^{-2t}$. By Faraday's law $\text{EMF} = -d\Phi_B/dt = 0.064\pi e^{-2t}$ volts. At $t = 0.5$: $0.064\pi e^{-1}\approx 0.0740$ V, positive: the circulation is counterclockwise, because the decreasing upward flux induces a field that would sustain it.
>
> By symmetry the induced field circles the axis with the same magnitude $|\mathbf{E}|$ everywhere on the circle of radius $r = 0.2$, and $\oint\mathbf{E}\cdot d\mathbf{r} = |\mathbf{E}|\cdot 2\pi r$. Hence $|\mathbf{E}| = \text{EMF}/(2\pi r) = 0.0740/(0.4\pi)\approx 0.0589$ V/m, which agrees with the formula $\tfrac{r}{2}|\dot B| = 0.1\times1.6e^{-1}\approx 0.0589$.

> **Solution 20.6**
>
> Take $\partial/\partial t$ of $\nabla\cdot\mathbf{B}$ and exchange the order of the partial derivatives (allowed if $\mathbf{B}$ has continuous second partials): $\partial(\nabla\cdot\mathbf{B})/\partial t = \nabla\cdot(\partial\mathbf{B}/\partial t) = \nabla\cdot(-\nabla\times\mathbf{E}) = -\nabla\cdot(\nabla\times\mathbf{E}) = 0$ by Theorem 19.6. So $\nabla\cdot\mathbf{B}$ at each point does not change with time: if it is $0$ at one time, it is $0$ always.
>
> Now let $S_1$ and $S_2$ be two surfaces with the same boundary curve $C$, oriented compatibly with $C$. Then $S_1$ together with $S_2$ with reversed orientation is a closed surface bounding a solid $D$ (when the surfaces do not intersect except along $C$), with outward normal $\mathbf{n}_1$ on $S_1$ and $-\mathbf{n}_2$ on $S_2$ (or the reverse). By the divergence theorem the flux of $\mathbf{B}$ out of this closed surface is $\iiint_D\nabla\cdot\mathbf{B}\,dV = 0$. So $\iint_{S_1}\mathbf{B}\cdot\mathbf{n}\,dS - \iint_{S_2}\mathbf{B}\cdot\mathbf{n}\,dS = 0$: the fluxes are equal.

> **Solution 20.7**
>
> (a) $\nabla^2f = 2 + 2 + 2c = 0$ gives $c = -2$.
>
> (b) $\nabla f = \langle 2x, 2y, -4z\rangle$. On the sphere of radius 2, $\mathbf{n} = \langle x, y, z\rangle/2$ and $\nabla f\cdot\mathbf{n} = x^2 + y^2 - 2z^2$. By symmetry $\iint x^2\,dS = \iint y^2\,dS = \iint z^2\,dS = \tfrac13\iint\rho^2\,dS = \tfrac13\cdot 4\cdot 16\pi = \tfrac{64\pi}{3}$, so the flux is $\tfrac{64\pi}{3}(1 + 1 - 2) = 0$. By the divergence theorem the flux is $\iiint\nabla^2f\,dV = 0$. ✓
>
> (c) $\nabla g = 2\langle x, y, z\rangle$ and $\nabla g\cdot\mathbf{n} = 2\rho = 4$ on the sphere, so the flux is $4\cdot 16\pi = 64\pi$. The divergence theorem: $\nabla^2g = 6$ and $\iiint 6\,dV = 6\cdot\tfrac43\pi\cdot 8 = 64\pi$. ✓ The function $g$ is not harmonic, and the flux of its gradient measures the "total source" $\iiint\nabla^2 g\,dV$ inside; for a harmonic function there is none.

> **Solution 20.8**
>
> Over the whole plane, $\iint e^{-x^2}e^{-4y^2}\,dA$. With $u = x$, $v = 2y$ we have $\partial(u, v)/\partial(x, y) = 2$, so $dx\,dy = \tfrac12\,du\,dv$ and the integral is $\tfrac12\iint_{\mathbb{R}^2}e^{-u^2 - v^2}\,du\,dv = \tfrac12\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta = \tfrac12\cdot 2\pi\cdot\tfrac12 = \tfrac\pi2$.
>
> Check with the one-dimensional value: $\int_{-\infty}^\infty e^{-x^2}\,dx = 2\cdot\tfrac{\sqrt\pi}{2} = \sqrt\pi$ and $\int_{-\infty}^\infty e^{-4y^2}\,dy = \tfrac12\sqrt\pi$; the product is $\tfrac\pi2$. ✓

> **Solution 20.9**
>
> With $u = xy$, $v = y/x$: $\dfrac{\partial(u, v)}{\partial(x, y)} = \begin{vmatrix}y & x\\ -y/x^2 & 1/x\end{vmatrix} = \dfrac{y}{x} + \dfrac{y}{x} = 2v$. So $dA = \dfrac{du\,dv}{2v}$ (the inverse Jacobian, positive here). The region becomes the rectangle $1\le u\le 4$, $1\le v\le 3$ and
>
> $\text{Area} = \int_1^4\int_1^3\frac{dv}{2v}\,du = 3\cdot\frac{\ln3}{2}\approx 1.648.$
>
> *Check:* the region lies between $y = x$ and $y = 3x$ and between $xy = 1$ and $xy = 4$; its corners are $(1, 1)$, $(2, 2)$, $(1/\sqrt3, \sqrt3)$, $(2/\sqrt3, 2\sqrt3)$ and the area is of order $2$, which agrees.

> **Solution 20.10**
>
> The region is $0\le y\le 2$, $y/2\le x\le 1$, the triangle with vertices $(0, 0)$, $(1, 0)$, $(1, 2)$, bounded by $y = 0$, $x = 1$ and $y = 2x$. Describing it with $x$ as the outer variable: $0\le x\le 1$ and, for each such $x$, $0\le y\le 2x$. Then
>
> $\int_0^1\int_0^{2x}\cos(x^2)\,dy\,dx = \int_0^1 2x\cos(x^2)\,dx = \Big[\sin(x^2)\Big]_0^1 = \sin 1\approx 0.8415.$
>
> In the original order the inner integral $\int\cos(x^2)\,dx$ has no elementary antiderivative.

> **Solution 20.11**
>
> $F_z = G\iiint\delta\cos\phi\sin\phi\,d\rho\,d\phi\,d\theta$ with $\delta = \rho$: $G\cdot 2\pi\int_0^a\rho\,d\rho\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi = G\cdot 2\pi\cdot\tfrac{a^2}{2}\cdot\tfrac12 = \tfrac{\pi a^2}{2}G$. For $a = 3$: $\tfrac{9\pi}{2}G\approx 14.14\,G$, directed toward the solid (the $+z$ direction).

> **Solution 20.12**
>
> With $P = yz + 2x$, $Q = xz + 3y^2$, $R = xy - 1$: $P_y = z = Q_x$, $P_z = y = R_x$, $Q_z = x = R_y$. The field is smooth on all of space, so it is a gradient field (Theorem 19.4).
>
> Potential: $f_x = yz + 2x$ gives $f = xyz + x^2 + g(y, z)$. Then $f_y = xz + g_y = xz + 3y^2$, so $g_y = 3y^2$ and $g = y^3 + h(z)$. Then $f_z = xy + h'(z) = xy - 1$, so $h = -z$. So $f = xyz + x^2 + y^3 - z$ (plus any constant).
>
> By the fundamental theorem, the integral is $f(2, 1, 3) - f(1, 2, 0) = (6 + 4 + 1 - 3) - (0 + 1 + 8 - 0) = 8 - 9 = -1$.

> **Solution 20.13**
>
> *Direct.* The surface is the graph $z = 4 - x^2 - y^2$ over the disc $x^2 + y^2\le 4$, and $\mathbf{n}\,dS = \langle -z_x, -z_y, 1\rangle dx\,dy = \langle 2x, 2y, 1\rangle\,dx\,dy$ (upward). Then $\mathbf{F}\cdot\mathbf{n}\,dS = 2x^2 + 4y^2 + (3 - z)$, and $3 - z = 3 - 4 + x^2 + y^2 = x^2 + y^2 - 1$ on the surface, so the integrand is $3x^2 + 5y^2 - 1$. In polar coordinates, using $\int_0^{2\pi}\cos^2\theta\,d\theta = \int_0^{2\pi}\sin^2\theta\,d\theta = \pi$,
>
> $\int_0^2\!\!\int_0^{2\pi}(3r^2\cos^2\theta + 5r^2\sin^2\theta - 1)\,r\,d\theta\,dr = \int_0^2(8\pi r^3 - 2\pi r)\,dr = 8\pi\cdot 4 - 2\pi\cdot 2 = 28\pi.$
>
> *Divergence theorem.* $\nabla\cdot\mathbf{F} = 1 + 2 - 1 = 2$. The solid $D$ under the paraboloid has volume $\int_0^{2\pi}\int_0^2(4 - r^2)r\,dr\,d\theta = 2\pi(8 - 4) = 8\pi$, so $\iiint_D 2\,dV = 16\pi$. The closed surface is $S$ plus the base disc $B$ ($z = 0$, $x^2 + y^2\le 4$, outward normal $-\mathbf{k}$), on which $\mathbf{F}\cdot\mathbf{n} = -(3 - 0) = -3$ and the flux is $-3\cdot 4\pi = -12\pi$. So $\text{flux}(S) + (-12\pi) = 16\pi$, and $\text{flux}(S) = 28\pi$. ✓

> **Solution 20.14**
>
> *Direct.* Leg 1, from $(1, 0, 0)$ to $(0, 1, 0)$: $x = 1 - t$, $y = t$, $z = 0$, so $\mathbf{F}\cdot d\mathbf{r} = z\,dx + x\,dy + y\,dz = (1 - t)\,dt$ and the integral is $\tfrac12$. Leg 2, $(0, 1, 0)$ to $(0, 0, 1)$: $x = 0$, $y = 1 - t$, $z = t$: only $y\,dz = (1 - t)\,dt$ survives, giving $\tfrac12$. Leg 3, $(0, 0, 1)$ to $(1, 0, 0)$: $x = t$, $y = 0$, $z = 1 - t$: only $z\,dx = (1 - t)\,dt$ survives, giving $\tfrac12$. Total $\tfrac32$.
>
> *Stokes.* $\nabla\times\mathbf{F} = \langle 1, 1, 1\rangle$. The triangle spans the plane $x + y + z = 1$, a graph $z = 1 - x - y$ over the triangle $T$ with vertices $(0, 0)$, $(1, 0)$, $(0, 1)$ in the $xy$-plane. The legs project onto $(1, 0)\to(0, 1)\to(0, 0)\to(1, 0)$, counterclockwise, so the upward normal is compatible. Then $\mathbf{n}\,dS = \langle 1, 1, 1\rangle dx\,dy$ and $(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = 3\,dx\,dy$. The integral is $3\cdot\text{area}(T) = 3\cdot\tfrac12 = \tfrac32$. ✓

> **Solution 20.15**
>
> $\nabla\times\mathbf{F} = \langle\partial_y(xz) - \partial_z(y^2),\ \partial_z(z^2) - \partial_x(xz),\ \partial_x(y^2) - \partial_y(z^2)\rangle = \langle 0,\ 2z - z,\ 0\rangle = \langle 0, z, 0\rangle$.
>
> The surface $x^2 + z^2 = 1$ is a level surface of $g = x^2 + z^2$, which does not involve $y$, so a normal is $\nabla g = \langle 2x, 0, 2z\rangle$, which has no $\mathbf{j}$-component. Hence $(\nabla\times\mathbf{F})\cdot\mathbf{n} = 0$ at every point of the cylinder.
>
> Let $C$ bound a piece $S$ of the cylinder. By Stokes' theorem $\oint_C\mathbf{F}\cdot d\mathbf{r} = \iint_S(\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = 0$.
>
> The hypothesis "bounds a piece of the cylinder" was needed to have a surface $S$ lying on the cylinder with boundary $C$. A closed curve that winds around the cylinder does not bound a piece of it. Such a curve still bounds some surface, but that surface leaves the cylinder and the argument is lost. (In this example the integral also vanishes for the circle $x = \cos t$, $z = \sin t$, $y = 0$, because $\int_0^{2\pi}(-\sin^3t + \cos^2t\sin t)\,dt = 0$ by symmetry, but that is a computation, not a consequence of the argument.)

> **Solution 20.16**
>
> $M = xy$, $N = x + y$, $P = xy$, $Q = x + y$. Boundary counterclockwise: bottom $y = 0$ ($x$ from 0 to 2), right $x = 2$ ($y$ from 0 to 2), top $y = 2$ ($x$ from 2 to 0), left $x = 0$ ($y$ from 2 to 0).
>
> *Work form.* $\oint M\,dx + N\,dy$: bottom, $M = 0$, $dy = 0$: $0$. Right, $dx = 0$, $N = 2 + y$: $\int_0^2(2 + y)\,dy = 6$. Top, $dy = 0$, $M = 2x$: $\int_2^0 2x\,dx = -4$. Left, $dx = 0$, $N = y$: $\int_2^0 y\,dy = -2$. Total $0$. Double integral: $\iint(N_x - M_y)\,dA = \iint(1 - x)\,dA = 2\int_0^2(1 - x)\,dx = 2(2 - 2) = 0$. ✓
>
> *Flux form.* $\oint\mathbf{F}\cdot\mathbf{n}\,ds = \oint -Q\,dx + P\,dy$. Bottom: $-\int_0^2 x\,dx = -2$. Right: $\int_0^2 2y\,dy = 4$. Top: $-\int_2^0(x + 2)\,dx = 6$. Left: $P = 0$, so $0$. Total $8$. Double integral: $\iint(P_x + Q_y)\,dA = \iint(y + 1)\,dA = 2\int_0^2(y + 1)\,dy = 2\cdot 4 = 8$. ✓

> **Solution 20.17**
>
> (a) With $h = x^2 + 2y^2 + 3z^2$, $\nabla h = \langle 2x, 4y, 6z\rangle = \langle 2, 4, 6\rangle$ at $(1, 1, 1)$. The tangent plane is $2(x - 1) + 4(y - 1) + 6(z - 1) = 0$, i.e. $x + 2y + 3z = 6$. The angle between planes equals the angle between normals $\langle 1, 2, 3\rangle$ and $\mathbf{k}$: $\cos\theta = 3/\sqrt{14}$, so $\theta\approx 36.7^\circ$.
>
> (b) Minimize $x^2 + y^2 + z^2$ subject to $x + 2y - 2z = 9$: $2x = \lambda$, $2y = 2\lambda$, $2z = -2\lambda$, so $(x, y, z) = (\lambda/2, \lambda, -\lambda)$. The constraint gives $\lambda/2 + 2\lambda + 2\lambda = 9$, $\lambda = 2$, and the point is $(1, 2, -2)$ at distance $\sqrt{1 + 4 + 4} = 3$. (Check: the distance from the origin to the plane is $9/\sqrt{1 + 4 + 4} = 3$.) Since distances to a plane grow without bound, the single critical point is the minimum.

> **Solution 20.18**
>
> $\nabla\times\mathbf{F} = \langle\partial_y(x - y) - \partial_z(z - x),\ \partial_z(y - z) - \partial_x(x - y),\ \partial_x(z - x) - \partial_y(y - z)\rangle = \langle -1 - 1, -1 - 1, -1 - 1\rangle = \langle -2, -2, -2\rangle$.
>
> *Direct.* On $C$: $x = \cos t$, $y = \sin t$, $z = 0$, $dz = 0$, so $\mathbf{F}\cdot d\mathbf{r} = y\,dx - x\,dy = (-\sin^2t - \cos^2t)\,dt = -dt$ and $\oint = -2\pi$.
>
> (a) Flat disc, $\mathbf{n} = \mathbf{k}$: $(\nabla\times\mathbf{F})\cdot\mathbf{k} = -2$, flux $-2\cdot\pi = -2\pi$. ✓
>
> (b) Hemisphere, $\mathbf{n} = \langle x, y, z\rangle$: $(\nabla\times\mathbf{F})\cdot\mathbf{n} = -2(x + y + z)$. By the symmetry $x\to -x$, $y\to -y$, the integrals of $x$ and $y$ over the hemisphere are $0$, and $\iint z\,dS = \int_0^{2\pi}\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi\,d\theta = \pi$. So the flux is $-2\pi$. ✓
>
> *Why they agree.* The hemisphere and the disc together form a closed surface (the half-ball's boundary). With outward normals ($\mathbf{n} = \langle x, y, z\rangle$ on the hemisphere, $-\mathbf{k}$ on the disc) the divergence theorem says that the total flux of $\nabla\times\mathbf{F}$ out of the closed surface is $\iiint\nabla\cdot(\nabla\times\mathbf{F})\,dV = 0$ by Theorem 19.6. So the flux through the hemisphere plus the flux through the disc with normal $-\mathbf{k}$ is zero, that is, the flux through the hemisphere equals the flux through the disc with normal $+\mathbf{k}$. Both normals point upward at the rim, so both are compatible with $C$: $-2\pi = -2\pi$.

## 20.14 Summary

The curl of a force field measures the torque it exerts on a small body: for a round uniform body the angular acceleration is half the curl. Gravity is a gradient field, so its curl is zero and it cannot spin a small round rigid body; real planets are neither perfectly rigid nor round, and tides and friction do change their rotation. Maxwell's four equations are statements about divergence and curl; each has an equivalent integral form, and the equivalence is proved with the divergence theorem (Gauss–Coulomb law, absence of magnetic charge) and Stokes' theorem (Faraday's law, the current law). The static electric field in empty space has a harmonic potential.

The integrals of the course are one family: the set-up (draw the region, slice, fix the outer variables) is the same in rectangular, polar, cylindrical, spherical and general coordinates; the Jacobian converts area and volume elements. The four integral theorems all say that the integral of a derivative over a region equals an integral over its boundary, and the fundamental theorems of calculus and for line integrals are the lowest-dimensional cases. The identities $\nabla\times\nabla f = \mathbf{0}$ and $\nabla\cdot(\nabla\times\mathbf{F}) = 0$ underlie path independence and surface independence.

- Curl of force $=$ twice angular acceleration of a small round body; zero curl and non-round bodies can still rotate.
- $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$, $\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{B} = \mu_0\mathbf{J}$ (steady currents), with integral forms by the divergence and Stokes' theorems.
- Potentials of static fields in empty space are harmonic: $\nabla^2f = 0$.
- Integrand and region are independent; $dS\neq dx\,dy$; $\mathbf{n}\,dS = \langle -f_x, -f_y, 1\rangle\,dx\,dy$.
- Green (work, flux), Stokes, divergence: integral of derivative inside $=$ integral on the boundary.
- Always state the hypotheses (smoothness, orientation, simple connectivity) before using a theorem.

## Sources

Course: [MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/), with the 2007 lectures of Prof. Denis Auroux and the notes of Prof. Arthur Mattuck.

- 18.02 Fall 2007, Lecture 33 (video transcript): curl and force fields, torque, gravitational attraction; Maxwell's equations (Gauss–Coulomb law, Faraday's law, the other two laws); Sessions 97 and 98 of 18.02SC.
- 18.02 Fall 2007, Lecture 34 (video transcript): review of the first half of the course; Sessions 99 and 100.
- 18.02 Fall 2007, Lecture 35 (video transcript): review of the second half, the table of four theorems; Sessions 96, 101 and 102.
- 18.02SC Mattuck notes V15.2 to V15.3, "Relation to Physics": the two forms of the Gauss–Coulomb and Faraday laws with proofs, harmonic functions in space.
- 18.02SC Mattuck notes V14, "Some Topological Questions", closing paragraph: the generalized Stokes' theorem (supplementary, Section 20.12).
- 18.02SC Practice Final and its solutions, the 18.02 Final exam, Exam 4 and Practice Exam 4 with their solutions. Adapted with changed data (solutions are the author's own): Exercise 8 from Practice Final Problem 18; Exercise 9 from Final Problem 10; Exercise 10 from Practice Final Problem 9; Exercise 11 from Practice Final Problem 12; Exercise 12 from Final Problem 13 and Exam 4 Problem 3; Exercise 13 from Exam 4 Problem 4 and Practice Final Problems 15 and 16; Exercise 14 and 18 in the style of Exam 4 Problem 5 and the Final's Stokes problem; Exercise 15 from Practice Final Problem 17; Exercise 16 from Final Problem 11; Exercise 17 from Practice Final Problems 6 and 7.
- Beyond the course (marked in the text): the derivation of torque on a flat disc and the dumbbell example (Section 20.2), the full fourth Maxwell equation and SI constants (Section 20.4), the gravitational Gauss law (Section 20.6), the differential-forms dictionary (Section 20.12).
