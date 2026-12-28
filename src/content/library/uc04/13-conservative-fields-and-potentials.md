## 13.1 When does the route not matter?

Chapter 12 ended with two experiments that looked alike and behaved differently. For the field $\langle y, x\rangle$, four quite different routes from $(0, 0)$ to $(2, 4)$ all gave the work $8$. For the swirl $\langle -y, x\rangle$, the integral around a circle of radius $a$ came out as $2\pi a^2$, so a closed loop returned *positive* work, and two routes between the same endpoints gave different answers. The first field forgets the route; the second remembers it.

Two practical questions follow, and this chapter answers both.

1. **Can we tell, without trying routes, whether a field forgets its route?** Trying routes can only prove that a field is route-dependent (find two that disagree). Agreement on a few routes proves nothing.
2. **When a field does forget its route, can we avoid integrating altogether?** If the work depends only on the two endpoints, there should be a function of position whose change between the endpoints *is* the work, exactly as in single-variable calculus where $\int_a^b f'(x)\,dx = f(b) - f(a)$.

The answer to the second question is the **fundamental theorem for line integrals** (Lectures 20 and 21 of 18.02, and the notes "Fundamental Theorem for Line Integrals"). The answer to the first is a short computation with partial derivatives, the equation $N_x = M_y$, which the course packages as the **two-dimensional curl**. Along the way we meet four equivalent descriptions of a "well-behaved" field (gradient, path independent, zero around loops, exact differential), two systematic methods for finding the function whose change is the work, and one warning about holes in the domain that is easy to forget and essential to remember.

Notation reminders from Chapter 12: $\mathbf{F} = \langle M, N\rangle$ is a vector field in the plane, $C$ is an oriented curve, $d\mathbf{r} = \langle dx, dy\rangle$, and

$$
\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C M\,dx + N\,dy .
$$

A circle on the integral sign, $\oint_C$, flags that $C$ is closed. From Chapter 8, the **gradient** of a function $f(x, y)$ is $\nabla f = \langle f_x, f_y\rangle$, and from Chapter 5, $f_x$ means the partial derivative of $f$ with respect to $x$.

## 13.2 Gradient fields and potential functions

### The idea

A hill has a height function. Standing at any point you can ask: in which direction does the ground rise fastest, and how steeply? The answer is the gradient vector, and it is attached to every point of the map. So a single scalar function (one number per point) produces a whole vector field (two numbers per point). This is the economical way to build a field: store one function and differentiate.

Physics uses the same economy. The electric field of a charge and the gravitational field of a mass are each obtained from a single function of position, the potential energy per unit charge or unit mass, by taking a gradient. If you know the function, you know the field, and (as we are about to see) you can read off the work without integrating.

The analogy has a limit: a hill's height is something you can see, while for a general vector field there may be *no* function at all that produces it. Much of this chapter is about telling those cases apart.

### Definition

> **Definition: gradient field and potential function**
>
> A vector field $\mathbf{F}$ on a region $D$ is a **gradient field** if there is a function $f(x, y)$, differentiable on $D$, with
>
> $\displaystyle \mathbf{F} = \nabla f, \qquad\text{that is,}\qquad M = f_x \ \text{ and } \ N = f_y \ \text{ at every point of } D .$
>
> Such a function $f$ is called a **potential function** (or just a **potential**) for $\mathbf{F}$.

Two remarks on terminology, both from the lectures. First, the sign. In physics the force is the *negative* gradient of the potential energy, $\mathbf{F} = -\nabla U$. Prof. Auroux points out that this makes the physicist's potential the opposite of the mathematician's, and says to put a minus sign in if you are doing physics. We use the mathematical convention $\mathbf{F} = +\nabla f$ throughout, and Exercise 10 shows the physical sign at work. Second, the word "conservative" will be defined in Section 13.4; it will turn out to mean exactly the same as "gradient field", which is why the lecture notes use the two words almost interchangeably.

### Examples

The table lists some potentials and the fields they generate. Each row is a line of partial-derivative calculus from Chapter 5.

| Potential $f$ | $f_x$ | $f_y$ | Field $\nabla f$ |
|---|---|---|---|
| $xy$ | $y$ | $x$ | $\langle y, x\rangle$ |
| $x^2y + y^3$ | $2xy$ | $x^2 + 3y^2$ | $\langle 2xy,\ x^2 + 3y^2\rangle$ |
| $\tfrac12(x^2 + y^2)$ | $x$ | $y$ | $\langle x, y\rangle$ |
| $\ln r = \tfrac12\ln(x^2 + y^2)$ | $\dfrac{x}{x^2 + y^2}$ | $\dfrac{y}{x^2 + y^2}$ | $\dfrac{\langle x, y\rangle}{x^2 + y^2}$ |

The last row, with the origin removed because $\ln r$ is undefined there, multiplied by a negative constant $-c$, is the field that Problem Set 8 calls the gravitational field of an infinitely long uniform wire, $-c\,\langle x, y\rangle/(x^2 + y^2) = -c\,\nabla\ln r$ (it points toward the wire); Mattuck's notes use the field $\nabla\ln r$ itself. Check the first row with the geometry of Chapter 12: the field $\langle y, x\rangle$ crosses the level curves $xy = c$ at right angles. This is the general fact from Chapter 8 that **a gradient is perpendicular to the level curves of the function**. The next figure shows it for $f = xy$, together with a path that will serve as the first worked example in the next section.

<!-- visual:f13-1 -->

### Potentials are not unique, and that is harmless

If $f$ is a potential for $\mathbf{F}$ then so is $f + c$ for any constant $c$, because the gradient of a constant is $\langle 0, 0\rangle$. Lecture 21 compares this to the integration constant of one-variable calculus: an antiderivative is only defined up to adding a constant. Exercise 12 shows that, on a region in one piece, adding a constant is the *only* freedom. So "find a potential" means "find one", and "find all potentials" means "find one and add $c$".

A field that is not a gradient has no potential at all; this really happens, and the swirl $\langle -y, x\rangle$ is the example. We need a test to separate the two cases (Section 13.5) and a proof that potentials give route-independence (Section 13.3).

## 13.3 The fundamental theorem for line integrals

### The real problem

Computing $\int_C \mathbf{F}\cdot d\mathbf{r}$ by parametrizing $C$ can be laborious. In Lecture 20 Prof. Auroux computes the work of $\langle y, x\rangle$ around a closed sector of the unit disc in three separate pieces (the two straight sides and an arc) and obtains $0 + \tfrac12 - \tfrac12 = 0$, remarking that this was "a lot of calculations for nothing". If the field is a gradient, the work should be computable from the endpoints alone.

### Statement

> **Theorem 13.1 (fundamental theorem for line integrals)**
>
> Let $f$ be a function with continuous partial derivatives on a region containing the piecewise smooth curve $C$, and let $C$ run from the point $P_0$ to the point $P_1$. Then
>
> $\displaystyle \int_C \nabla f\cdot d\mathbf{r} = f(P_1) - f(P_0).$

The left-hand side requires an entire curve; the right-hand side uses only the two end points. Compare the one-variable theorem $\int_a^b f'(x)\,dx = f(b) - f(a)$: the integral of a derivative is the change of the function. In coordinates the left side is $\int_C f_x\,dx + f_y\,dy = \int_C df$, the integral of the total differential of $f$, so "integrating $df$ gives the change in $f$" is precisely the multivariable form of the same idea. Lecture 20 and the notes name it the fundamental theorem of calculus for line integrals.

### Proof

Parametrize $C$ by $\mathbf{r}(t) = \langle x(t), y(t)\rangle$ for $t_0 \le t \le t_1$, with $\mathbf{r}(t_0) = P_0$ and $\mathbf{r}(t_1) = P_1$. Then $dx = x'(t)\,dt$ and $dy = y'(t)\,dt$, so

$$
\int_C \nabla f\cdot d\mathbf{r} = \int_{t_0}^{t_1}\Big( f_x(x(t), y(t))\,x'(t) + f_y(x(t), y(t))\,y'(t)\Big)\,dt .
$$

The integrand is exactly the right-hand side of the chain rule (Chapter 7) for the function of one variable $g(t) = f(x(t), y(t))$: it is $g'(t)$. Therefore, by the ordinary fundamental theorem of calculus,

$$
\int_{t_0}^{t_1} g'(t)\,dt = g(t_1) - g(t_0) = f(x(t_1), y(t_1)) - f(x(t_0), y(t_0)) = f(P_1) - f(P_0). \qquad\blacksquare
$$

If $C$ is made of several smooth pieces the same argument applies to each piece, and the contributions telescope: the end value of one piece is the start value of the next, so everything cancels except the very first and last values.

### Worked examples

> **Worked example 13.1: a closed sector, without parametrizing anything**
>
> Take $\mathbf{F} = \langle y, x\rangle = \nabla(xy)$ and let $C$ be the boundary of the sector of the unit disc between angle $0$ and angle $\pi/6$, traversed counterclockwise: along the $x$-axis from $O = (0, 0)$ to $A = (1, 0)$, then along the unit circle to $B = (\cos\tfrac\pi6, \sin\tfrac\pi6) = (\tfrac{\sqrt3}{2}, \tfrac12)$, then in a straight line back to $O$.
>
> By the theorem with $f = xy$, so that $f(O) = 0$, $f(A) = 0$ and $f(B) = \tfrac{\sqrt3}{2}\cdot\tfrac12 = \tfrac{\sqrt3}{4} \approx 0.4330$:
>
> - Along the $x$-axis: $f(A) - f(O) = 0$.
> - Along the arc: $f(B) - f(A) = \tfrac{\sqrt3}{4}$.
> - Along the return ray: $f(O) - f(B) = -\tfrac{\sqrt3}{4}$.
>
> The total is $0$, as it must be since $C$ returns to its start.
>
> Check the arc directly. With $x = \cos t$, $y = \sin t$, $0 \le t \le \pi/6$, we have $y\,dx + x\,dy = (-\sin^2 t + \cos^2 t)\,dt = \cos 2t\,dt$, so the integral is $\tfrac12\sin 2t\,\Big|_0^{\pi/6} = \tfrac12\sin\tfrac\pi3 = \tfrac{\sqrt3}{4}$. ✓. Check the return ray directly: put $\mathbf{r}(u) = u\langle\cos\tfrac\pi6, \sin\tfrac\pi6\rangle$ with $u$ running from $1$ down to $0$. Then $y\,dx + x\,dy = 2u\sin\tfrac\pi6\cos\tfrac\pi6\,du = \tfrac{\sqrt3}{2}u\,du$, and $\int_1^0 \tfrac{\sqrt3}{2}u\,du = -\tfrac{\sqrt3}{4}$. ✓

> **Worked example 13.2: three routes, one number**
>
> Let $f(x, y) = x^2y + y^3$, so $\mathbf{F} = \nabla f = \langle 2xy,\ x^2 + 3y^2\rangle$. Compute $\int_C \mathbf{F}\cdot d\mathbf{r}$ from $(0, 0)$ to $(1, 2)$ along three routes.
>
> *Theorem.* $f(1, 2) - f(0, 0) = (1\cdot 2 + 8) - 0 = 10$.
>
> *Route 1: right along the $x$-axis, then up.* On $C_1$: $y = 0$, $dy = 0$, $x$ from $0$ to $1$; the integrand $2xy\,dx$ is $0$, so $\int_{C_1} = 0$. On $C_2$: $x = 1$, $dx = 0$, $y$ from $0$ to $2$; the integrand is $(1 + 3y^2)\,dy$, giving $y + y^3\,\Big|_0^2 = 2 + 8 = 10$. Total: $10$.
>
> *Route 2: up the $y$-axis, then right.* On $C_1$: $x = 0$, $y$ from $0$ to $2$; $(0 + 3y^2)\,dy$ gives $y^3\,\Big|_0^2 = 8$. On $C_2$: $y = 2$, $x$ from $0$ to $1$; $2x\cdot 2\,dx = 4x\,dx$ gives $2x^2\,\Big|_0^1 = 2$. Total: $8 + 2 = 10$.
>
> *Route 3: the straight line.* Put $x = t$, $y = 2t$, $0 \le t \le 1$, so $dx = dt$, $dy = 2\,dt$. Then $2xy = 4t^2$ and $x^2 + 3y^2 = t^2 + 12t^2 = 13t^2$, so $\mathbf{F}\cdot d\mathbf{r} = 4t^2\,dt + 26t^2\,dt = 30t^2\,dt$ and the integral is $10t^3\,\Big|_0^1 = 10$.
>
> All three equal $10$. The pieces differ (Route 1 does all its work on the vertical leg, Route 2 splits it $8 + 2$) but the totals agree, which is the content of the theorem.

<!-- visual:f13-2 -->

The figure shows the three routes and the work contributed by each leg. What to notice: the legs carry very different amounts of work, yet every route adds up to the same $10$, the rise in the value of $f$ from the start to the end.

### Reversal, and the physical reading

Reversing the direction of $C$ swaps the end points, so it changes the sign of $f(P_1) - f(P_0)$; this agrees with Chapter 12, where reversing a curve negates the integral. In physical terms: the work done by a force field of the form $\nabla f$ on a particle moving from $P_0$ to $P_1$ is the *gain* in $f$. Lecture 20 states that the electric and gravitational forces have this form (with the sign conventions above), and that is why textbooks speak of "potential difference" rather than of the path.

> **Warning.** The theorem applies only to gradient fields. Lecture 20 puts it as "a big warning: everything today only applies if $\mathbf{F}$ is a gradient field." For $\langle -y, x\rangle$ there is no function whose change gives the work, and Section 13.4 shows what goes wrong.

## 13.4 Path independence, conservative fields, and zero work around loops

### Two properties a field can have

> **Definition: path independence and conservativeness**
>
> Let $\mathbf{F}$ be a continuous vector field on a region $D$.
>
> - $\mathbf{F}$ is **path independent** on $D$ if $\int_{C_1}\mathbf{F}\cdot d\mathbf{r} = \int_{C_2}\mathbf{F}\cdot d\mathbf{r}$ whenever $C_1$ and $C_2$ are piecewise smooth curves in $D$ with the same starting point and the same ending point.
> - $\mathbf{F}$ is **conservative** on $D$ if $\oint_C \mathbf{F}\cdot d\mathbf{r} = 0$ for **every** closed piecewise smooth curve $C$ in $D$.

The word "conservative" comes from conservation of energy. If the force is conservative, a particle that goes around a loop and returns to its starting point has gained no energy from the force; no machine powered by that force alone could keep running ("no perpetual motion", in the lecturer's words). Notice the quantifier: *every* closed curve. Finding one loop with zero work shows nothing, because a non-conservative field can do zero work on a particular loop. A path that goes out along a segment and straight back has zero work for *any* field, since the two legs cancel, so such a loop proves nothing either.

### The equivalence

> **Theorem 13.2 (equivalent descriptions of a conservative field)**
>
> Let $\mathbf{F} = \langle M, N\rangle$ be continuous on an open region $D$ that is in one piece (any two points of $D$ can be joined by a piecewise smooth curve lying in $D$). The following four statements are equivalent.
>
> 1. $\mathbf{F}$ is a gradient field on $D$: $\mathbf{F} = \nabla f$ for some $f$.
> 2. $\mathbf{F}$ is path independent on $D$.
> 3. $\mathbf{F}$ is conservative on $D$: $\oint_C\mathbf{F}\cdot d\mathbf{r} = 0$ for every closed curve $C$ in $D$.
> 4. The differential $M\,dx + N\,dy$ is exact on $D$ (Section 13.6).

(Statement 4 is statement 1 in different words; we treat it in Section 13.6.) Lecture 20 proves the pieces in the order we give below, and the notes call the argument "really an exercise to demonstrate the logical structure of a proof showing equivalence". We prove $1\Rightarrow 2\Rightarrow 3\Rightarrow 2\Rightarrow 1$.

**Proof of $1 \Rightarrow 2$.** If $\mathbf{F} = \nabla f$ and $C_1$, $C_2$ both run from $P_0$ to $P_1$, then by Theorem 13.1 both integrals equal $f(P_1) - f(P_0)$.

**Proof of $2 \Rightarrow 3$.** The lecturer's idea is that a closed curve from $P$ back to $P$ should do the same work as "staying where I am", which is zero. To make this precise with genuine curves, let $C$ be closed, starting and ending at $P$, and pick any other point $Q$ on $C$. This splits $C$ into a piece $C_a$ from $P$ to $Q$ followed by a piece $C_b$ from $Q$ back to $P$. The reversed curve $-C_b$ runs from $P$ to $Q$, just like $C_a$, so by path independence $\int_{C_a}\mathbf{F}\cdot d\mathbf{r} = \int_{-C_b}\mathbf{F}\cdot d\mathbf{r} = -\int_{C_b}\mathbf{F}\cdot d\mathbf{r}$. Therefore

$$
\oint_C\mathbf{F}\cdot d\mathbf{r} = \int_{C_a}\mathbf{F}\cdot d\mathbf{r} + \int_{C_b}\mathbf{F}\cdot d\mathbf{r} = 0 .
$$

**Proof of $3 \Rightarrow 2$.** Let $C_1$ and $C_2$ both run from $P_0$ to $P_1$. Go along $C_1$, then back along $C_2$ reversed; call this closed curve $C_1 - C_2$. Since reversal negates the integral,

$$
0 = \oint_{C_1 - C_2}\mathbf{F}\cdot d\mathbf{r} = \int_{C_1}\mathbf{F}\cdot d\mathbf{r} - \int_{C_2}\mathbf{F}\cdot d\mathbf{r},
$$

so the two integrals are equal.

**Proof of $2 \Rightarrow 1$ (this is where the potential comes from).** Fix a base point $P_0$ in $D$. For any point $P$ in $D$, define

$$
f(P) = \int_{P_0}^{P}\mathbf{F}\cdot d\mathbf{r},
$$

the integral along any curve in $D$ from $P_0$ to $P$. By path independence this does not depend on the curve, so $f$ is a well-defined function; this is the lecturer's remark that "I move my favorite particle from here to here and look at the work done". Now fix $P = (x, y)$ and let $h$ be small enough that the horizontal segment from $(x, y)$ to $(x + h, y)$ lies in $D$ (possible since $D$ is open). Reach $(x + h, y)$ by going to $(x, y)$ first, and then along that segment: by path independence this is allowed, and it gives

$$
f(x + h, y) - f(x, y) = \int_0^h M(x + s, y)\,ds ,
$$

because along the segment $y$ is constant, $dy = 0$ and $dx = ds$. Divide by $h$ and let $h \to 0$. By the fundamental theorem of calculus (the average of the continuous function $M(x + s, y)$ over $0 \le s \le h$ tends to $M(x, y)$) we get $f_x = M$. The same argument with a vertical segment gives $f_y = N$. Both partial derivatives of $f$ are therefore continuous (they are $M$ and $N$), so $f$ is differentiable, and $\mathbf{F} = \nabla f$. $\blacksquare$

The hypothesis "in one piece" was used at the very start: it guarantees that every point $P$ of $D$ can be reached from $P_0$, so that $f(P)$ is defined everywhere in $D$.

The proof also shows that a potential can always be *recomputed* from the field by a line integral. This is Method 1 of Section 13.7.

### A non-conservative field

> **Worked example 13.3: the swirl is not conservative**
>
> Let $\mathbf{F} = \langle -y, x\rangle$ and let $C$ be the unit circle, counterclockwise: $x = \cos t$, $y = \sin t$, $0 \le t \le 2\pi$. On the circle, $\mathbf{F}\cdot d\mathbf{r} = (-\sin t)(-\sin t)\,dt + (\cos t)(\cos t)\,dt = dt$, so
>
> $\displaystyle \oint_C \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi}dt = 2\pi \ne 0 .$
>
> One loop with nonzero work is enough: $\mathbf{F}$ is not conservative, so by Theorem 13.2 it is neither path independent nor a gradient field. The path dependence is visible directly. From $(1, 0)$ to $(-1, 0)$ along the *upper* semicircle ($t$ from $0$ to $\pi$) the integral is $\int_0^\pi dt = \pi$; along the *lower* semicircle (angle running from $0$ down to $-\pi$) it is $\int_0^{-\pi}dt = -\pi$. The same end points give $\pi$ and $-\pi$.
>
> Geometrically: on the unit circle the field is tangent to the curve and has length $1$, so $\mathbf{F}\cdot\mathbf{T} = 1$ and the integral is the length of the circle, $2\pi$.

This shows how contrapositive reasoning gives a clean test for *non*-conservativeness: exhibit a single closed curve with nonzero work, or two routes with different work. The test for *conservativeness* needs a theorem, which comes next.

## 13.5 A test for gradient fields: $N_x = M_y$

### The real problem

Theorem 13.2 gives four equivalent properties, but none of them is a *test*. To check path independence you would need every pair of routes; to check conservativeness, every closed curve; to check that $\mathbf{F} = \nabla f$, you would need to find $f$. Mattuck's notes say it plainly: "these equivalent formulations don't give us any effective way of deciding if a given field is conservative". What we want is a finite computation on $M$ and $N$.

### The necessary condition

The idea is a fact about $f$ alone. If $M = f_x$ and $N = f_y$, then $M_y$ is "differentiate $f$ with respect to $x$, then $y$", while $N_x$ is "differentiate $f$ with respect to $y$, then $x$". By the equality of mixed partial derivatives (Chapter 5) the order does not matter.

> **Theorem 13.3 (necessary condition for a gradient field)**
>
> Let $\mathbf{F} = \langle M, N\rangle$ be a field on an open region $D$ whose four partial derivatives $M_x$, $M_y$, $N_x$, $N_y$ exist and are continuous on $D$ ("continuously differentiable"). If $\mathbf{F} = \nabla f$ on $D$, then
>
> $\displaystyle M_y = N_x \quad\text{at every point of } D .$

**Proof.** From $M = f_x$ and $N = f_y$ we get $M_y = f_{xy}$ and $N_x = f_{yx}$, where $f_{xy}$ means "differentiate in $x$, then in $y$". Because $M_y$ and $N_x$ are continuous, these two mixed partial derivatives are continuous, and a continuous pair of mixed partials is equal (Chapter 5). Hence $M_y = N_x$. $\blacksquare$

This is the "continuity" hypothesis that Chapter 5 flagged: the example there in which the two mixed partials disagree at the origin is exactly a function whose second derivatives are discontinuous.

The test is usually quoted in a form that suppresses the subscripts. The **two-dimensional curl** is the function

$$
\operatorname{curl}\mathbf{F} = N_x - M_y ,
$$

so Theorem 13.3 says: $\mathbf{F} = \nabla f$ implies $\operatorname{curl}\mathbf{F} = 0$. Section 13.8 explains why this quantity deserves a name and what it measures.

> **Worked example 13.4: the test in action**
>
> (a) For which constants $a$ and $b$ could $\mathbf{F} = \langle a x y^2 + y,\ x^2 y + b x\rangle$ be a gradient field?
>
> Here $M = axy^2 + y$ and $N = x^2y + bx$, both polynomial, so all derivatives are continuous. Then $M_y = 2axy + 1$ and $N_x = 2xy + b$. The two expressions must agree *as functions of $x$ and $y$*, not just at some points (Prof. Auroux stresses this: you are not asked to solve for $x$). Matching the coefficient of $xy$ gives $2a = 2$, so $a = 1$; matching the constant terms gives $1 = b$. So $a = b = 1$ is the only possibility, and then $M_y = 2xy + 1 = N_x$.
>
> (b) The swirl $\langle -y, x\rangle$ has $M_y = -1$ and $N_x = 1$. They differ, so the swirl is not a gradient field, consistent with Worked example 13.3 and with $\operatorname{curl} = 1 - (-1) = 2$.

### The converse, and why it needs a condition

Theorem 13.3 only goes one way. It proves non-conservativeness: if $M_y \ne N_x$ anywhere, give up. Does $M_y = N_x$ prove that a potential exists? On the whole plane, yes.

> **Theorem 13.4 (converse on the whole plane)**
>
> Let $\mathbf{F} = \langle M, N\rangle$ be continuously differentiable on the whole $xy$-plane. If $M_y = N_x$ everywhere, then $\mathbf{F} = \nabla f$ for some function $f$ defined on the whole plane.

Lecture 21 states this and says it will be refined. The notes of Mattuck write that the proof "will be postponed until we have more technique". For the whole plane there is a short proof, which also shows where the hypothesis enters. (It goes beyond what the notes prove; it uses only the tools of this chapter.)

**Proof.** Define

$$
f(x, y) = \int_0^x M(s, 0)\,ds + \int_0^y N(x, t)\,dt .
$$

This is the line integral of $\mathbf{F}$ along the path that goes from the origin along the $x$-axis to $(x, 0)$ and then straight up to $(x, y)$. The second term has $x$ held fixed, so differentiating $f$ with respect to $y$ gives $f_y = N(x, y)$ at once, by the fundamental theorem of calculus. For $f_x$, differentiate the first term to get $M(x, 0)$, and differentiate the second term under the integral sign (allowed because $N_x$ is continuous):

$$
f_x = M(x, 0) + \int_0^y N_x(x, t)\,dt = M(x, 0) + \int_0^y M_y(x, t)\,dt = M(x, 0) + \big(M(x, y) - M(x, 0)\big) = M(x, y).
$$

The second equality is the hypothesis $N_x = M_y$; the third is the fundamental theorem of calculus in the variable $t$. So $\nabla f = \langle M, N\rangle$. $\blacksquare$

The same proof works on any open disc centred at the base point, or any open rectangle with sides parallel to the axes, with the base point $(x_0, y_0)$ in place of the origin: the broken-line path (horizontal to $(x, y_0)$, then vertical to $(x, y)$) stays inside such a region. What it cannot handle is a region with a hole, and that is not a technicality.

### The warning: holes in the domain

Lecture 21 says that if $M_y = N_x$ only on part of the plane, "the answer for now is, in general, no", and he points to a problem on that week's problem set where the criterion holds wherever the field is defined and still fails. Here is the standard example, treated in Mattuck's notes and in Recitation 43.

> **Worked example 13.5: curl zero, yet not conservative**
>
> Let $G = \dfrac{\langle -y, x\rangle}{x^2 + y^2}$ and $F = \dfrac{\langle x, y\rangle}{x^2 + y^2}$. Both are defined and continuously differentiable except at the origin.
>
> *The test.* For $G$: $M = -y/(x^2 + y^2)$ and $N = x/(x^2 + y^2)$, so
>
> $\displaystyle M_y = -\frac{(x^2 + y^2) - y\cdot 2y}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2}, \qquad N_x = \frac{(x^2 + y^2) - x\cdot 2x}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2}.$
>
> They are equal: $\operatorname{curl}G = 0$ at every point where $G$ is defined. For $F$, the same computation (interchange the roles of $x$ and $y$) gives $M_y = N_x = -2xy/(x^2 + y^2)^2$, so $\operatorname{curl}F = 0$ too.
>
> *Yet they behave differently.* $F = \nabla\ln r$ is a gradient field on the punctured plane (Section 13.2). But on the unit circle $x = \cos t$, $y = \sin t$,
>
> $\displaystyle \oint G\cdot d\mathbf{r} = \int_0^{2\pi}\frac{(-\sin t)(-\sin t) + (\cos t)(\cos t)}{1}\,dt = \int_0^{2\pi}dt = 2\pi \ne 0 ,$
>
> so $G$ is *not* conservative on the punctured plane, even though its curl is zero everywhere on it.

Why does the proof of Theorem 13.4 fail? Its construction starts at the origin, where $G$ does not exist. Moving the base point does not rescue it: for some endpoints the broken line still runs through the origin, and in any case no construction can succeed, since by Theorem 13.2 a potential would force the circulation $2\pi$ to be $0$. More conceptually, here is what is going on. On the right half-plane $x > 0$ we do have $G = \nabla\theta$ with $\theta = \arctan(y/x)$, the polar angle: indeed $\dfrac{\partial}{\partial x}\arctan\dfrac yx = \dfrac{-y/x^2}{1 + y^2/x^2} = \dfrac{-y}{x^2 + y^2}$ and $\dfrac{\partial}{\partial y}\arctan\dfrac yx = \dfrac{1/x}{1 + y^2/x^2} = \dfrac{x}{x^2 + y^2}$. So $G\cdot d\mathbf{r} = d\theta$ locally, and the integral of $G$ around a curve measures how much polar angle the curve sweeps. A curve that goes once around the origin sweeps $2\pi$. The "potential" $\theta$ cannot be a single-valued function on the whole punctured plane: it comes back to the start $2\pi$ larger. Recitation 43 makes the same point: the integral over the unit circle "is finding out what $d\theta$ is".

<!-- visual:f13-3 -->

The figure shows the field $G$ (arrows) with three closed curves. The two circles around the origin (radii $1$ and $2$) both have circulation $2\pi$: the value does not depend on the radius. A circle of the same size placed off to the right, not enclosing the origin, has circulation $0$, because inside the half-plane $x > 0$ the angle function $\theta$ is a legitimate potential and Theorem 13.1 applies. Whether a loop encloses the hole is what matters.

> **Key idea: what to claim**
>
> - If $M_y \ne N_x$ somewhere: $\mathbf{F}$ is **not** a gradient field. (Always valid.)
> - If $M_y = N_x$ and $\mathbf{F}$ is defined and continuously differentiable on the **whole plane** (or on any disc or rectangle): $\mathbf{F}$ **is** a gradient field.
> - If $M_y = N_x$ but the domain has a hole (a point or region removed): **no conclusion** from the test alone. Look for a potential, or look for a closed curve around the hole.
>
> Lecture 21 adds that the converse holds in a "simply connected" region, informally a region without holes, and promises a more careful discussion later in the course. We use only the informal reading: no holes.

Even when the test is inconclusive, the lecturer's advice is to go ahead and look for a potential, being prepared that "something might go wrong later", for instance a potential that is not well defined.

## 13.6 Exact differentials

Some subjects, thermodynamics being the main example in the notes, work directly with an expression $M(x, y)\,dx + N(x, y)\,dy$ and its line integral, without ever naming a vector field. Everything in this chapter can be restated in that language, and the translation is only vocabulary.

> **Definition: total differential and exact differential**
>
> If $f(x, y)$ has continuous partial derivatives, its **total differential** is
>
> $\displaystyle df = f_x\,dx + f_y\,dy .$
>
> The expression $M\,dx + N\,dy$ is **exact** on a region $D$ if it equals $df$ for some function $f$ on $D$, that is, if $M = f_x$ and $N = f_y$ on $D$.

For example $d(x^2y^3) = 2xy^3\,dx + 3x^2y^2\,dy$. Comparing with the definition of a gradient field,

$$
M\,dx + N\,dy \text{ is exact} \iff \langle M, N\rangle \text{ is a gradient field},
\qquad
M\,dx + N\,dy = df \iff \langle M, N\rangle = \nabla f .
$$

The criterion becomes the **exactness criterion**: if $M\,dx + N\,dy$ is exact then $M_y = N_x$; conversely if $M_y = N_x$ on the whole plane, the differential is exact. If it is exact, the line integral is the change of $f$:

$$
\int_C M\,dx + N\,dy = \int_C df = f(P_1) - f(P_0).
$$

> **Worked example 13.6: is it exact, and what is its integral?**
>
> Consider $(y e^{xy} + 2x)\,dx + (x e^{xy} + 1)\,dy$. Here $M = ye^{xy} + 2x$ and $N = xe^{xy} + 1$. By the product rule and the chain rule,
>
> $\displaystyle M_y = e^{xy} + y\cdot xe^{xy} = e^{xy}(1 + xy), \qquad N_x = e^{xy} + x\cdot ye^{xy} = e^{xy}(1 + xy).$
>
> They agree on the whole plane, so the differential is exact. A potential is $f = e^{xy} + x^2 + y$: indeed $f_x = ye^{xy} + 2x$ and $f_y = xe^{xy} + 1$. Hence along *any* curve from $(0, 0)$ to $(1, 2)$,
>
> $\displaystyle \int_C (ye^{xy} + 2x)\,dx + (xe^{xy} + 1)\,dy = f(1, 2) - f(0, 0) = (e^2 + 1 + 2) - (1 + 0 + 0) = e^2 + 2 \approx 9.3891 .$
>
> By contrast $y\,dx$ alone is not exact: $M = y$ and $N = 0$ give $M_y = 1 \ne 0 = N_x$. There is no function $f$ with $df = y\,dx$.

## 13.7 Finding a potential function

Suppose the test has been passed. Lecture 21 gives two systematic methods, and insists that guessing, though it often works, "is not a valid method". (A reminder from the lecturer: do the test first; if the field cannot be a gradient there is nothing to find.)

### Method 1: integrate $\mathbf{F}$ along a convenient path

Read Theorem 13.1 from right to left. If $\mathbf{F} = \nabla f$ and $C$ runs from a base point $P_0 = (x_0, y_0)$ to $P = (x_1, y_1)$, then $\int_C \mathbf{F}\cdot d\mathbf{r} = f(P) - f(P_0)$, so

$$
f(x_1, y_1) = \int_{(x_0, y_0)}^{(x_1, y_1)}\mathbf{F}\cdot d\mathbf{r} + c, \qquad c = f(x_0, y_0).
$$

Since $\mathbf{F}$ is path independent we may use any route. The easiest is the broken line from the origin (or another convenient base point) along the $x$-axis to $(x_1, 0)$, then parallel to the $y$-axis to $(x_1, y_1)$. On the first leg $y = 0$ and $dy = 0$; on the second $x = x_1$ and $dx = 0$; so each leg has only one term left. Writing $x_1$, $y_1$ for the endpoint avoids confusing it with the integration variables.

> **Worked example 13.7: Method 1**
>
> Find a potential for $\mathbf{F} = \langle 2xy + \cos x,\ x^2 + 3y^2\rangle$.
>
> *Test.* $M_y = 2x$ and $N_x = 2x$; defined on the whole plane, so a potential exists.
>
> *Leg $C_1$:* from $(0, 0)$ to $(x_1, 0)$, $y = 0$ and $dy = 0$, so $M\,dx + N\,dy = \cos x\,dx$, and $\int_0^{x_1}\cos s\,ds = \sin x_1$.
>
> *Leg $C_2$:* from $(x_1, 0)$ to $(x_1, y_1)$, $x = x_1$ and $dx = 0$, so $M\,dx + N\,dy = (x_1^2 + 3t^2)\,dt$ with $t$ from $0$ to $y_1$, giving $x_1^2y_1 + y_1^3$.
>
> Adding, and dropping the subscripts: $f(x, y) = \sin x + x^2y + y^3 + c$.
>
> *Check.* $f_x = \cos x + 2xy = M$ and $f_y = x^2 + 3y^2 = N$. ✓
>
> Taking the other broken line (up the $y$-axis first) gives $\int_0^{y_1}3t^2\,dt = y_1^3$ and then $\int_0^{x_1}(2s y_1 + \cos s)\,ds = x_1^2y_1 + \sin x_1$: the same function.

Two remarks. First, **the base point must lie in the domain**, and the path must too. For $\mathbf{F} = \langle x, y\rangle/(x^2 + y^2)$ the origin is forbidden, so start at $(1, 0)$ instead: for an endpoint with $x_1 > 0$, go horizontally to $(x_1, 0)$ and then up. The first leg gives $\int_1^{x_1}ds/s = \ln x_1$ and the second gives $\int_0^{y_1}t/(x_1^2 + t^2)\,dt = \tfrac12\ln(x_1^2 + y_1^2) - \ln x_1$, so $f = \tfrac12\ln(x^2 + y^2) = \ln r$, as expected. Second, if polar coordinates are natural for the field, a straight radial path can be easier than the broken line (Lecture 21).

### Method 2: solve $f_x = M$ and $f_y = N$ by antiderivatives

This method uses no line integrals. The two requirements are $f_x = M$ and $f_y = N$.

1. Integrate $f_x = M$ with respect to $x$, treating $y$ as a constant. The "constant of integration" may depend on $y$: $f = \int M\,dx + g(y)$.
2. Differentiate this expression with respect to $y$ and set it equal to $N$. Everything involving $x$ should cancel, leaving an equation for $g'(y)$.
3. Integrate $g'(y)$ to get $g(y)$, with one true constant $c$, and substitute.
4. Check $\nabla f = \mathbf{F}$.

> **Worked example 13.8: Method 2 on the same field**
>
> $f_x = 2xy + \cos x$. Integrating in $x$: $f = x^2y + \sin x + g(y)$. Differentiating in $y$: $f_y = x^2 + g'(y)$. This must equal $N = x^2 + 3y^2$, so $g'(y) = 3y^2$ and $g(y) = y^3 + c$. Therefore $f = x^2y + \sin x + y^3 + c$, the same potential as Method 1.

Three cautions, from Lecture 21 and Mattuck's notes.

- **$g'$ must depend on $y$ only.** If after step 2 an $x$ remains in the equation for $g'(y)$, the field is not a gradient field: go back and check the test. (For a field that passes the test the $x$-terms always cancel; this is the test $M_y = N_x$ in disguise. Step 2 gives $g'(y) = N - \partial_y\!\int M\,dx$, and the $x$-derivative of the right side is $N_x - M_y$, because differentiating $\int M\,dx$ in $x$ gives back $M$. So the right side is free of $x$ exactly when $N_x = M_y$.)
- **Do not integrate both equations separately and try to merge the answers.** Lecture 21 warns against it: you must recognise two expressions that look different but are equal (for example $1 + \tan^2 y$ and $\sec^2 y$), and it is easy to miscount terms. Integrate one equation, differentiate the result, compare with the other.
- **One constant only.** If a problem asks for "a" potential, you may drop $c$; any other answer differing by a constant is equally right ("if your neighbour got your answer plus 18, both are correct").

Mattuck's comparison: Method 1 reminds you what $f$ means and is faster once you are comfortable doing the integrals mentally, and in three dimensions its bookkeeping stays simple. Method 2 needs no line integrals but is an algorithm whose steps must be done in the right order. Lecture 21 says that both methods also work in three variables, to be seen later in the course.

> **Worked example 13.9: what failure looks like**
>
> Let $\mathbf{F} = \langle y,\ x^2\rangle$. The test fails: $M_y = 1$ but $N_x = 2x$. Suppose we ignore this and try the methods anyway (Problem Set 8, Problem 5, does this with a different field).
>
> *Method 1.* Leg $C_1$ along the $x$-axis: $M(s, 0) = 0$, contribution $0$. Leg $C_2$ at $x = x_1$: $N = x_1^2$, contribution $x_1^2y_1$. So the construction produces $f = x^2y$. But $\nabla f = \langle 2xy, x^2\rangle \ne \langle y, x^2\rangle$: the second component matches, the first does not.
>
> *Method 2.* $f_x = y$ gives $f = xy + g(y)$; then $f_y = x + g'(y)$ must equal $x^2$, so $g'(y) = x^2 - x$. A function of $y$ alone cannot depend on $x$: no $g$ exists.
>
> The two methods fail in different ways, but in both cases the failure is the signal that $\mathbf{F}$ has no potential. At the point $(2, 1)$ Method 1 along the $x$-axis then up gives $\int = 4$, while the other broken line (up the $y$-axis, then right) gives $\int_{y=0}^{1}N(0,t)\,dt + \int_0^2 M(s, 1)\,ds = 0 + 2 = 2$: two paths, two answers.

<!-- visual:i13-2 -->

The interactive lets you build the potential from the broken-line construction, endpoint by endpoint. For the conservative field the two broken lines always agree, and the candidate $f$ passes the gradient check; for $\langle y, x^2\rangle$ you can see the two routes disagree and the check fail.

## 13.8 The two-dimensional curl: what it measures, and why a nonzero value blocks a potential

### Definition and first examples

> **Definition: two-dimensional curl**
>
> For a continuously differentiable field $\mathbf{F} = \langle M, N\rangle$ in the plane, the **curl** of $\mathbf{F}$ is the function
>
> $\displaystyle \operatorname{curl}\mathbf{F} = N_x - M_y .$

It is a single number at each point, built from the two cross-derivatives. The order matters: it is $N_x$ (the second component differentiated with respect to $x$) *minus* $M_y$ (the first component differentiated with respect to $y$). The test of Section 13.5 now reads: $\operatorname{curl}\mathbf{F} = 0$ is *necessary* for a gradient field, and sufficient on the whole plane. The lecturer describes the curl as "a quantity that measures the failure of a vector field to be conservative". (In three dimensions the curl is a vector, and the course returns to it later; the notes call this plane quantity "the $\mathbf{k}$-component" of that vector. We treat only the plane case here.)

| Field $\mathbf{F} = \langle M, N\rangle$ | $M_y$ | $N_x$ | $\operatorname{curl}\mathbf{F}$ |
|---|---|---|---|
| constant $\langle 3, -2\rangle$ | $0$ | $0$ | $0$ |
| radial $\langle x, y\rangle$ | $0$ | $0$ | $0$ |
| rotation $\langle -y, x\rangle$ | $-1$ | $1$ | $2$ |
| shear $\langle y, 0\rangle$ | $1$ | $0$ | $-1$ |
| $\langle x^3y^2,\ x\rangle$ | $2x^3y$ | $1$ | $1 - 2x^3y$ |

The last row is the example in the course notes on two-dimensional curl. Note that it changes from point to point: the curl is a function of position, positive where $2x^3y < 1$ and negative where $2x^3y > 1$.

### Intuition: a paddle wheel

Think of $\mathbf{F}$ as the velocity of a fluid and imagine a tiny paddle wheel (an idealised, infinitely small one) placed at a point. The fluid pushes on the blades; if the push on one side of the wheel is stronger than on the other, the wheel turns. The curl measures that tendency to turn: Lecture 21 says it measures "the rotation component of a motion", its sign tells you counterclockwise (positive) or clockwise (negative), and it is "twice the angular velocity" of the rotation.

The cleanest case is the one in the course problems: all particles move counterclockwise in circles about the origin with constant angular speed $\omega$. At the point $(x, y)$ the speed is $\omega r$ and the velocity direction is the unit tangent $\langle -y, x\rangle/r$, so

$$
\mathbf{F} = \omega\langle -y, x\rangle, \qquad \operatorname{curl}\mathbf{F} = \omega\cdot 1 - \omega\cdot(-1) = 2\omega .
$$

This explains the factor of two: curl equals $2\omega$, "twice the angular speed", for a rigid rotation.

The three non-examples of rotation in the table are instructive.

- **Constant** and **radial** flows have curl $0$: they translate or expand, and the paddle wheel does not turn.
- **Shear** $\langle y, 0\rangle$: every streamline is a straight horizontal line, yet the curl is $-1$. The fluid moves faster higher up, so the upper blades are pushed to the right harder than the lower ones, and the wheel turns clockwise. Straight motion does not mean zero curl.
- **The field $G = \langle -y, x\rangle/(x^2 + y^2)$** of Worked example 13.5 has circular streamlines, yet zero curl. The speed $1/r$ falls off with distance at exactly the rate that cancels the turning effect of going round. Circular motion does not mean nonzero curl.

The paddle-wheel picture is an analogy for a *fluid*. For a *force field* the lecture's reading is: the curl measures the torque the force exerts on a small test object at that point (per unit moment of inertia), so it says how quickly the angular velocity would change. Where the analogy fails: it describes the field at a point; it says nothing about loops that surround a hole, which is why curl $0$ did not guarantee a gradient in Worked example 13.5.

<!-- visual:f13-4 -->

The figure shows the four flows of the table (constant, radial, shear, rotation) with a tiny paddle wheel in each. What to notice: the wheel turns only for the shear and the rotation, and in opposite senses, matching the signs $-1$ and $+2$.

### Curl equals circulation per unit area: a computation on a rectangle

The paddle-wheel language suggests the following link, which also explains why a nonzero curl really does prevent $\mathbf{F}$ from being conservative. Let $R = [a, b]\times[c, d]$ be a rectangle, with boundary $\partial R$ traversed counterclockwise: along the bottom from $(a, c)$ to $(b, c)$, up the right side, back along the top from $(b, d)$ to $(a, d)$, and down the left side.

> **Theorem 13.5 (circulation around a rectangle)**
>
> If $\mathbf{F} = \langle M, N\rangle$ is continuously differentiable on a region containing $R$, then
>
> $\displaystyle \oint_{\partial R}\mathbf{F}\cdot d\mathbf{r} = \iint_R \operatorname{curl}\mathbf{F}\,dA = \iint_R (N_x - M_y)\,dA .$

**Proof.** Add the four sides. On the bottom $y = c$, $dy = 0$; on the right $x = b$, $dx = 0$; on the top $y = d$ and we move from $x = b$ to $x = a$; on the left $x = a$ and we move from $y = d$ to $y = c$. So

$$
\oint_{\partial R}\mathbf{F}\cdot d\mathbf{r}
= \int_a^b M(x, c)\,dx + \int_c^d N(b, y)\,dy - \int_a^b M(x, d)\,dx - \int_c^d N(a, y)\,dy .
$$

Group the vertical pieces and the horizontal pieces:

$$
= \int_c^d\big[N(b, y) - N(a, y)\big]\,dy - \int_a^b\big[M(x, d) - M(x, c)\big]\,dx .
$$

By the fundamental theorem of calculus, $N(b, y) - N(a, y) = \int_a^b N_x(x, y)\,dx$ and $M(x, d) - M(x, c) = \int_c^d M_y(x, y)\,dy$. Substituting these gives $\iint_R N_x\,dA - \iint_R M_y\,dA$. $\blacksquare$

This is a special case of Green's theorem, which Chapter 14 proves for general regions. We use it here only to understand the curl.

> **Worked example 13.10: a rectangle and a rotation**
>
> (a) Let $\mathbf{F} = \langle y^2,\ 3x\rangle$, so $\operatorname{curl}\mathbf{F} = 3 - 2y$, and let $R = [0, 2]\times[0, 1]$. The right side of the theorem: $\iint_R(3 - 2y)\,dA = \int_0^2\int_0^1(3 - 2y)\,dy\,dx = 2\cdot(3 - 1) = 4$. The left side, side by side: bottom ($y = 0$): $M = 0$, so $0$. Right ($x = 2$, $y$ from $0$ to $1$): $N = 3x = 6$, so $6$. Top ($y = 1$, $x$ from $2$ to $0$): $M = 1$, so $\int_2^0 1\,dx = -2$. Left ($x = 0$): $N = 0$, so $0$. Total: $0 + 6 - 2 + 0 = 4$. ✓
>
> (b) For the rigid rotation $\mathbf{F} = \omega\langle -y, x\rangle$ and the circle of radius $a$ about the origin, $\mathbf{F}\cdot d\mathbf{r} = \omega(\sin^2 t + \cos^2 t)a^2\,dt = \omega a^2\,dt$, so the circulation is $2\pi\omega a^2$. The curl times the area is $2\omega\cdot\pi a^2$, the same number. Theorem 13.5 was proved only for rectangles, so for a disc this agreement is an observation here; Green's theorem in Chapter 14 shows it is no coincidence. For $\omega = 1$, $a = 1$ this is the $2\pi$ of Worked example 13.3.

### Why nonzero curl blocks a potential

Suppose $\operatorname{curl}\mathbf{F}(P) \ne 0$ at a point $P$, say it is positive. Because the curl is continuous, it stays positive on some small rectangle $R$ around $P$. Then $\iint_R\operatorname{curl}\mathbf{F}\,dA > 0$, so by Theorem 13.5 the circulation around the boundary of $R$ is positive, not zero. A closed curve with nonzero work means $\mathbf{F}$ is not conservative, hence (Theorem 13.2) not a gradient field. This reproves Theorem 13.3, from a different direction: **a gradient field cannot rotate**. It also gives the physical content of the test: nonzero curl means energy can be extracted by running a tiny loop around the point, over and over.

The converse fails exactly where the lecture said it would. If $\operatorname{curl}\mathbf{F} = 0$ everywhere, Theorem 13.5 shows every *rectangle* has zero circulation, but a loop that goes around a hole is not the boundary of a region in the domain, so nothing forces its circulation to vanish. That is the field $G$ again.

<!-- visual:i13-1 -->

The interactive uses a linear field $\mathbf{F} = \langle\alpha x + \beta y,\ \gamma x + \delta y\rangle$ with a circle of adjustable radius and centre. For such a field $\operatorname{curl}\mathbf{F} = \gamma - \beta$ is constant, and the circulation around any circle is exactly $(\gamma - \beta)\pi a^2$. Try this: change $\alpha$ and $\delta$ (they affect the picture but not the circulation), then change $\beta$ and $\gamma$ together while keeping $\gamma - \beta$ fixed (nothing happens to the circulation), then set $\beta = \gamma$ and see the potential appear.

## 13.9 Practical notes, checks and applications

**A working procedure.** Given a field $\mathbf{F} = \langle M, N\rangle$ and a line integral to evaluate:

1. Compute $M_y$ and $N_x$. If they differ, the field is not conservative: parametrize and integrate, as in Chapter 12.
2. If they agree, check the domain. On the whole plane (or a disc or rectangle) there is a potential. If there is a hole, look for a potential explicitly (Section 13.7), or test a loop around the hole.
3. Find a potential $f$ by Method 1 or Method 2 and check $\nabla f = \mathbf{F}$ by differentiating.
4. Evaluate $\int_C\mathbf{F}\cdot d\mathbf{r} = f(P_1) - f(P_0)$.

**Common errors.**

- *Applying Theorem 13.1 to a field that is not a gradient.* The unit-circle integral of the swirl is $2\pi$, not $0$.
- *Concluding that a field is conservative because the integral over one or two paths agrees.* Agreement on a few paths proves nothing.
- *Concluding "conservative" from $\operatorname{curl} = 0$ on a domain with a hole.*
- *Sign slips in the curl:* it is $N_x - M_y$, not $M_y - N_x$. Check with $\langle -y, x\rangle$, whose curl must be $+2$.
- *A potential with a stray $x$ in $g(y)$:* in Method 2 this means the field failed the test.

**Applications.** The potential makes work easy whenever the force is conservative: gravitational and electric forces are of this type (the notes list both as examples), and for them the work between two positions is the change in potential energy with the sign convention of Section 13.2. In the plane, $\mathbf{F} = -\nabla U$ for a potential energy $U$, and the work is $U(P_0) - U(P_1)$. Conservation of energy is the statement that going around a closed loop returns the same $U$. The lecturer contrasts this with magnetic-type fields, which are cited as not being gradient fields, so that a loop can extract energy (a transformer extracts energy, he remarks, though a power supply keeps the field going). Exercises 9 and 10 give numerical versions.

**Limitations.** Everything above assumes that $\mathbf{F}$ is continuous (for path independence) or continuously differentiable (for the test), and that the curves are piecewise smooth. Friction and other dissipative forces depend on velocity or direction of motion rather than only on position, so they are not vector fields in the sense of Chapter 12 and the theory does not apply to them.

## 13.10 Exercises

1. **(Computation)** Which of these fields on the whole plane are gradient fields? For each one that is, find a potential. (a) $\langle 3x^2y,\ x^3\rangle$. (b) $\langle y^2,\ x^2\rangle$. (c) $\langle e^x\cos y,\ -e^x\sin y\rangle$. (d) $\langle x^2 + y,\ x - y^2\rangle$.
2. **(Computation)** For which constant $a$ is $\mathbf{F} = \langle e^x\sin y + ay,\ e^x\cos y + x\rangle$ a gradient field? For that $a$, find a potential and compute $\int_C\mathbf{F}\cdot d\mathbf{r}$ from $(0, 0)$ to $(1, \pi)$ along any path.
3. **(Computation)** Let $f = xe^y + y^2$ and $\mathbf{F} = \nabla f$. Evaluate $\int_C\mathbf{F}\cdot d\mathbf{r}$ from $(0, 0)$ to $(2, 1)$ (a) by the fundamental theorem and (b) directly along the straight line $x = 2t$, $y = t$.
4. **(Computation)** Let $\mathbf{F} = \langle 3x^2y^2 + 2x,\ 2x^3y + 6y^2\rangle$. (a) Verify the test. (b) Find a potential by Method 1 (broken line, $x$ first). (c) Find it by Method 2. (d) Use it to compute the work from $(1, 1)$ to $(2, 0)$.
5. **(Computation)** Show that $(2xy + \sin y)\,dx + (x^2 + x\cos y + 1)\,dy$ is exact, find $f$ with $df$ equal to it, and evaluate the integral from $(0, 0)$ to $\big(1, \tfrac\pi2\big)$.
6. **(Concept)** Let $\mathbf{F} = \langle xy,\ x^2\rangle$. (a) Show $\mathbf{F}$ is not conservative by finding two routes from $(0, 0)$ to $(1, 1)$ with different work. (b) Show how Method 1 and Method 2 each break down. (Adapted from Problem Set 8, Problem 5.)
7. **(Computation)** Compute $\operatorname{curl}\mathbf{F}$ for $\mathbf{F} = \langle x^2y,\ xy^2\rangle$. Evaluate it at $(1, 2)$, $(2, 1)$ and $(1, 1)$, and describe the set where it is zero.
8. **(Concept)** (a) Compute the curl of the shear $\langle y, 0\rangle$, and use Theorem 13.5 on the rectangle $[0, 2]\times[0, 1]$ to find the circulation around it. (b) Explain why the field $G = \langle -y, x\rangle/(x^2 + y^2)$ has circular streamlines but zero curl.
9. **(Application)** A turntable rotates counterclockwise at $3$ radians per second, so the velocity field of the surface is $\mathbf{F} = 3\langle -y, x\rangle$ (metres per second, with $x, y$ in metres). Find $\operatorname{curl}\mathbf{F}$ and the circulation around the circle of radius $0.5$ m about the centre, both from the curl and by direct integration. (Adapted from the notes' problem on two-dimensional curl.)
10. **(Application)** (a) A gravitational force $\mathbf{F} = \langle 0, -mg\rangle$ acts on a mass $m = 2$ kg near the Earth's surface, with $g = 9.8$ m/s$^2$ and $y$ the height in metres. Show that $\mathbf{F} = -\nabla U$ with $U = mgy$ and find the work done by gravity as the mass moves from $(0, 0)$ to $(3, 5)$. (b) A spring-like force $\mathbf{F} = \langle -kx, -ky\rangle$ with $k = 10$ N/m: find $U$ with $\mathbf{F} = -\nabla U$ and the work done from $(1, 0)$ to $(0, 2)$.
11. **(Proof)** Suppose $M$ depends only on $x$ and $N$ depends only on $y$, and both are continuous. (a) Show $\langle M(x), N(y)\rangle$ is a gradient field and give a potential. (b) Apply this to $\langle 3x^2 - 1,\ \cos y\rangle$ and compute its line integral around the unit circle.
12. **(Proof)** Let $D$ be a region in one piece (any two points can be joined by a piecewise smooth curve inside $D$). Prove that two potentials $f$ and $g$ for the same field on $D$ differ by a constant. Explain why "in one piece" is needed.
13. **(Application)** The field $\mathbf{F} = \langle x, y\rangle/(x^2 + y^2)$ is the gradient of $\ln r$ on the punctured plane. Compute the work done from $(1, 0)$ to $(3, 4)$ (a) by the theorem and (b) along the route "straight along the $x$-axis to $(5, 0)$, then along the circle of radius $5$". Then find the work from $(2, 0)$ to $(0, 6)$, and explain why it depends only on the ratio of the distances from the origin. (Adapted from Problem Set 8, Problem 3.)
14. **(Concept and proof)** Let $G = \langle -y, x\rangle/(x^2 + y^2)$. (a) What is $\oint G\cdot d\mathbf{r}$ around the circle of radius $a$ centred at the origin? (b) Show $G = \nabla\theta$ on the half-plane $x > 0$ with $\theta = \arctan(y/x)$, and use this to find $\oint G\cdot d\mathbf{r}$ around the circle of radius $1$ centred at $(3, 0)$. (c) Explain why no potential for $G$ exists on the whole punctured plane.
15. **(Concept)** True or false? Give a reason or a counterexample. (a) If $\operatorname{curl}\mathbf{F} = 0$ everywhere on the punctured plane, then $\mathbf{F}$ is conservative there. (b) If $\oint_C\mathbf{F}\cdot d\mathbf{r} = 0$ for the unit circle, then $\mathbf{F}$ is conservative. (c) If $\mathbf{F} = \nabla f$ then $\int_C\mathbf{F}\cdot d\mathbf{r}$ depends only on $f(P_1) - f(P_0)$. (d) If $\mathbf{F}$ is continuously differentiable on the plane and its curl is $0$, then every closed-curve integral is zero.
16. **(Computation)** Verify Theorem 13.5 for $\mathbf{F} = \langle x^2y,\ xy^2\rangle$ on $R = [0, 2]\times[0, 1]$: compute the four side integrals, and compute $\iint_R\operatorname{curl}\mathbf{F}\,dA$.
17. **(Computation)** Show that if $\mathbf{F} = \nabla f$ with $f(0, 0) = 0$, then $f(x_1, y_1) = \int_0^1\mathbf{F}(tx_1, ty_1)\cdot\langle x_1, y_1\rangle\,dt$ (the radial path from the origin), and use this formula to find a potential for $\mathbf{F} = \langle 2x + y,\ x + 4y^3\rangle$.

### Solutions

> **Solution 13.1**
>
> (a) $M_y = 3x^2$, $N_x = 3x^2$: equal, whole plane, so a gradient field. $f_x = 3x^2y$ gives $f = x^3y + g(y)$, $f_y = x^3 + g'$ must be $x^3$, so $g' = 0$: $f = x^3y$.
>
> (b) $M_y = 2y$, $N_x = 2x$. They differ (for example at $(1, 0)$), so not a gradient field.
>
> (c) $M_y = -e^x\sin y$ and $N_x = -e^x\sin y$: equal, so a gradient field. $f = e^x\cos y$ works: $f_x = e^x\cos y$ and $f_y = -e^x\sin y$.
>
> (d) $M_y = 1$ and $N_x = 1$: equal. $f_x = x^2 + y$ gives $f = \tfrac{x^3}{3} + xy + g(y)$; $f_y = x + g'$ must equal $x - y^2$, so $g' = -y^2$ and $g = -\tfrac{y^3}{3}$. So $f = \tfrac{x^3}{3} + xy - \tfrac{y^3}{3}$.

> **Solution 13.2**
>
> $M_y = e^x\cos y + a$ and $N_x = e^x\cos y + 1$. They are equal for all $x, y$ exactly when $a = 1$.
>
> With $a = 1$: $f_x = e^x\sin y + y$ gives $f = e^x\sin y + xy + g(y)$. Then $f_y = e^x\cos y + x + g'$ must equal $e^x\cos y + x$, so $g' = 0$. A potential is $f = e^x\sin y + xy$.
>
> The integral is $f(1, \pi) - f(0, 0) = (e\sin\pi + \pi) - 0 = \pi$.

> **Solution 13.3**
>
> $\mathbf{F} = \langle f_x, f_y\rangle = \langle e^y,\ xe^y + 2y\rangle$.
>
> (a) $f(2, 1) - f(0, 0) = (2e + 1) - 0 = 2e + 1 \approx 6.4366$.
>
> (b) On $x = 2t$, $y = t$: $dx = 2\,dt$, $dy = dt$ and $\mathbf{F}\cdot d\mathbf{r} = e^t\cdot 2\,dt + (2te^t + 2t)\,dt$. Then $\int_0^1 2e^t\,dt = 2(e - 1)$, $\int_0^1 2te^t\,dt = 2\big[(t - 1)e^t\big]_0^1 = 2(0 + 1) = 2$ (integration by parts), and $\int_0^1 2t\,dt = 1$. The total is $2e - 2 + 2 + 1 = 2e + 1$. ✓

> **Solution 13.4**
>
> (a) $M_y = 6x^2y$ and $N_x = 6x^2y$. ✓
>
> (b) Leg 1 ($y = 0$, $dy = 0$): $M(s, 0) = 2s$, so $\int_0^{x_1}2s\,ds = x_1^2$. Leg 2 ($x = x_1$, $dx = 0$): $N(x_1, t) = 2x_1^3t + 6t^2$, so $\int_0^{y_1}(2x_1^3t + 6t^2)\,dt = x_1^3y_1^2 + 2y_1^3$. Sum: $f = x^2 + x^3y^2 + 2y^3$.
>
> (c) $f_x = 3x^2y^2 + 2x$ gives $f = x^3y^2 + x^2 + g(y)$. Then $f_y = 2x^3y + g'$ must be $2x^3y + 6y^2$, so $g' = 6y^2$, $g = 2y^3$. Same $f$.
>
> (d) $f(2, 0) - f(1, 1) = 4 - (1 + 1 + 2) = 0$. (The points lie on the same level curve $f = 4$.)

> **Solution 13.5**
>
> $M = 2xy + \sin y$ and $N = x^2 + x\cos y + 1$. Then $M_y = 2x + \cos y$ and $N_x = 2x + \cos y$: equal on the whole plane, so the differential is exact. Integrating $f_x = M$: $f = x^2y + x\sin y + g(y)$. Then $f_y = x^2 + x\cos y + g'$ must equal $N$, so $g' = 1$ and $g = y$. So $f = x^2y + x\sin y + y$.
>
> The integral is $f\big(1, \tfrac\pi2\big) - f(0, 0) = \big(\tfrac\pi2 + 1 + \tfrac\pi2\big) - 0 = 1 + \pi \approx 4.1416$.

> **Solution 13.6**
>
> (a) Route 1: along the $x$-axis to $(1, 0)$ and then up. On the first leg $y = 0$, so $xy\,dx = 0$. On the second $x = 1$, $dx = 0$ and $N = 1$, so $\int_0^1 1\,dt = 1$. Total $1$. Route 2: up the $y$-axis ($x = 0$, $N = 0$, contribution $0$) and then right along $y = 1$: $M = x\cdot 1 = x$, so $\int_0^1 s\,ds = \tfrac12$. Total $\tfrac12$. Different, so not path independent, hence not conservative. (Also $\operatorname{curl} = 2x - x = x \ne 0$.)
>
> (b) Method 1: leg 1 gives $0$ ($M(s, 0) = 0$), leg 2 gives $x_1^2y_1$; the candidate is $f = x^2y$, but $\nabla f = \langle 2xy, x^2\rangle$ and the first component is $2xy \ne xy$. Method 2: $f_x = xy$ gives $f = \tfrac{x^2y}{2} + g(y)$, so $f_y = \tfrac{x^2}{2} + g'$ must equal $x^2$, which forces $g' = \tfrac{x^2}{2}$, impossible for a function of $y$ alone.

> **Solution 13.7**
>
> $M = x^2y$, so $M_y = x^2$; $N = xy^2$, so $N_x = y^2$. $\operatorname{curl}\mathbf{F} = y^2 - x^2$. At $(1, 2)$: $4 - 1 = 3$. At $(2, 1)$: $1 - 4 = -3$. At $(1, 1)$: $0$. The curl is zero exactly where $y^2 = x^2$, the two lines $y = x$ and $y = -x$. It is positive where $|y| > |x|$ (counterclockwise tendency) and negative where $|y| < |x|$. Every open region contains points off those two lines, where the curl is nonzero, so by Theorem 13.3 this field is not a gradient field on any open region at all.

> **Solution 13.8**
>
> (a) $M = y$, $N = 0$: $\operatorname{curl} = 0 - 1 = -1$. Circulation around $[0, 2]\times[0, 1]$: by Theorem 13.5, $\iint_R(-1)\,dA = -2$. Directly: bottom ($y = 0$) $M = 0$: $0$; right and left sides have $N = 0$: $0$; top ($y = 1$, from $x = 2$ to $x = 0$): $\int_2^0 1\,dx = -2$. Total $-2$. ✓ The shear has straight streamlines but net clockwise circulation.
>
> (b) For $G$, $M_y = N_x$ at every point of the punctured plane (Worked example 13.5), so the curl is zero. The streamlines are circles because $G$ is tangent to circles about the origin. The speed $|G| = 1/r$ decreases with $r$: the outer side of a tiny paddle wheel is pushed more slowly than the inner side, and that difference exactly offsets the turning due to circular motion. The curl, $N_x - M_y$, measures net local turning, and it is zero.

> **Solution 13.9**
>
> $\mathbf{F} = \langle -3y, 3x\rangle$: $M_y = -3$, $N_x = 3$, so $\operatorname{curl} = 3 - (-3) = 6 = 2\omega$. Circulation by curl times area: $6\cdot\pi(0.5)^2 = 1.5\pi \approx 4.712$ m$^2$/s. Directly: on the circle the speed is $\omega r = 1.5$ m/s and the field is tangent, so $\mathbf{F}\cdot\mathbf{T} = 1.5$, and the integral is $1.5\cdot 2\pi(0.5) = 1.5\pi$. ✓

> **Solution 13.10**
>
> (a) $U = mgy$ has $\nabla U = \langle 0, mg\rangle$, so $-\nabla U = \langle 0, -mg\rangle = \mathbf{F}$. The work is $-(U(3, 5) - U(0, 0)) = -(2\cdot 9.8\cdot 5 - 0) = -98$ J. Directly: along any route, $\mathbf{F}\cdot d\mathbf{r} = -mg\,dy$ and $y$ rises by $5$, so $-19.6\cdot 5 = -98$ J. ✓ (Gravity does negative work on a rising mass.)
>
> (b) $U = \tfrac k2(x^2 + y^2) = 5(x^2 + y^2)$ has $-\nabla U = \langle -10x, -10y\rangle = \mathbf{F}$. The work is $-(U(0, 2) - U(1, 0)) = -(20 - 5) = -15$ J. (The spring force pulls toward the origin; the mass moves from distance $1$ to distance $2$, away from it, so the spring does negative work.)

> **Solution 13.11**
>
> (a) Let $A(x) = \int_0^x M(s)\,ds$ and $B(y) = \int_0^y N(t)\,dt$. These are antiderivatives (continuous $M$, $N$), so $A' = M$ and $B' = N$. Put $f(x, y) = A(x) + B(y)$. Then $f_x = A'(x) + 0 = M(x)$ and $f_y = 0 + B'(y) = N(y)$.
>
> (b) $A(x) = x^3 - x$, $B(y) = \sin y$, so $f = x^3 - x + \sin y$. The unit circle is closed, so by Theorem 13.1 (or Theorem 13.2) the integral is $f(P) - f(P) = 0$.

> **Solution 13.12**
>
> Let $h = f - g$. Then $\nabla h = \nabla f - \nabla g = \mathbf{F} - \mathbf{F} = \mathbf{0}$ on $D$. Fix a point $P_0 \in D$ and let $P \in D$. Choose a piecewise smooth curve $C$ in $D$ from $P_0$ to $P$ (possible since $D$ is in one piece). By Theorem 13.1, $h(P) - h(P_0) = \int_C\nabla h\cdot d\mathbf{r} = \int_C\mathbf{0}\cdot d\mathbf{r} = 0$. So $h(P) = h(P_0)$ for every $P$: $h$ is constant, and $f = g + c$.
>
> If $D$ has two separate pieces, $f$ and $g$ can differ by $c_1$ on one piece and $c_2 \ne c_1$ on the other, since each constant still has zero gradient. The argument breaks down because there is no curve from $P_0$ to a point in the other piece.

> **Solution 13.13**
>
> (a) $\ln r$ at $(3, 4)$ is $\ln 5$ and at $(1, 0)$ is $\ln 1 = 0$: the work is $\ln 5 \approx 1.6094$.
>
> (b) Along the $x$-axis from $(1, 0)$ to $(5, 0)$: $\mathbf{F}\cdot d\mathbf{r} = x\,dx/x^2 = dx/x$, so $\int_1^5 dx/x = \ln 5$. Along the circle of radius $5$ the field $\langle x, y\rangle/25$ points radially, perpendicular to the tangent, so $\mathbf{F}\cdot d\mathbf{r} = 0$. Total $\ln 5$. ✓
>
> From $(2, 0)$ to $(0, 6)$: $\ln 6 - \ln 2 = \ln 3 \approx 1.0986$. In general the work between points at distances $r_1$ and $r_2$ is $\ln r_2 - \ln r_1 = \ln(r_2/r_1)$: it depends only on the ratio. (Here $(2, 0)\to(0, 6)$ and $(1, 0)\to(3, 0)$ both have ratio $3$ and the same work.)

> **Solution 13.14**
>
> (a) On the circle $x = a\cos t$, $y = a\sin t$: $G\cdot d\mathbf{r} = \dfrac{(-a\sin t)(-a\sin t) + (a\cos t)(a\cos t)}{a^2}\,dt = dt$, so the integral is $2\pi$, whatever $a$ is.
>
> (b) By the calculation in Section 13.5, $\theta_x = -y/(x^2 + y^2)$ and $\theta_y = x/(x^2 + y^2)$ on $x > 0$. The circle of radius $1$ centred at $(3, 0)$ lies in $2 \le x \le 4$, inside the half-plane, and is closed, so $\oint G\cdot d\mathbf{r} = \theta(P) - \theta(P) = 0$ by Theorem 13.1.
>
> (c) If $G = \nabla f$ on the whole punctured plane, then by Theorem 13.2 every closed curve in it would give zero. But the circle around the origin gives $2\pi$. So there is no such $f$, although $\operatorname{curl}G = 0$ everywhere on the punctured plane.

> **Solution 13.15**
>
> (a) False: $G = \langle -y, x\rangle/(x^2 + y^2)$ (Exercise 14).
>
> (b) False. Take $\mathbf{F} = \langle y^2, 0\rangle$. On the unit circle $\mathbf{F}\cdot d\mathbf{r} = \sin^2t\,(-\sin t)\,dt$ and $\int_0^{2\pi}-\sin^3t\,dt = 0$ (the integrand is odd about $t = \pi$). Yet $\operatorname{curl}\mathbf{F} = 0 - 2y = -2y \ne 0$, so $\mathbf{F}$ is not conservative: around the square $[0, 1]\times[0, 1]$ Theorem 13.5 gives $\iint -2y\,dA = -1 \ne 0$. Conservativeness needs *every* closed curve.
>
> (c) True: Theorem 13.1.
>
> (d) True: on the whole plane Theorem 13.4 gives a potential, so Theorem 13.2 gives zero around every closed curve.

> **Solution 13.16**
>
> $M = x^2y$, $N = xy^2$, $\operatorname{curl} = y^2 - x^2$. Double integral: $\int_0^2\int_0^1(y^2 - x^2)\,dy\,dx = \int_0^2\big(\tfrac13 - x^2\big)\,dx = \tfrac23 - \tfrac83 = -2$.
>
> Sides: bottom ($y = 0$): $M = 0$, so $0$. Right ($x = 2$, $y$ from $0$ to $1$): $N = 2y^2$, $\int_0^1 2y^2\,dy = \tfrac23$. Top ($y = 1$, $x$ from $2$ to $0$): $M = x^2$, $\int_2^0 x^2\,dx = -\tfrac83$. Left ($x = 0$): $N = 0$, so $0$. Total $\tfrac23 - \tfrac83 = -2$. ✓

> **Solution 13.17**
>
> Let $\mathbf{F} = \nabla f$ (assume a potential exists with $f(0, 0) = 0$). The radial path $\mathbf{r}(t) = t\langle x_1, y_1\rangle$, $0 \le t \le 1$, has $d\mathbf{r} = \langle x_1, y_1\rangle\,dt$, so by Theorem 13.1, $f(x_1, y_1) = \int_0^1\mathbf{F}(tx_1, ty_1)\cdot\langle x_1, y_1\rangle\,dt$. (This is Method 1 along a straight line; the formula gives a potential whenever one exists, and by Theorem 13.4 one does for a field with $M_y = N_x$ on the plane.)
>
> For $\mathbf{F} = \langle 2x + y,\ x + 4y^3\rangle$: $M_y = 1 = N_x$. Then $\mathbf{F}(tx_1, ty_1)\cdot\langle x_1, y_1\rangle = (2tx_1 + ty_1)x_1 + (tx_1 + 4t^3y_1^3)y_1 = t(2x_1^2 + 2x_1y_1) + 4t^3y_1^4$. Integrating from $0$ to $1$: $(x_1^2 + x_1y_1) + y_1^4$. So $f = x^2 + xy + y^4$. Check: $f_x = 2x + y$ and $f_y = x + 4y^3$. ✓

## 13.11 Summary

A line integral of a vector field is usually sensitive to the route. A field $\mathbf{F} = \nabla f$ is special: the work between two points is the change in $f$ (Theorem 13.1), so it depends only on the endpoints, vanishes around closed curves, and is computed without parametrizing. These properties, together with "the differential $M\,dx + N\,dy$ is exact", are four descriptions of the same thing (Theorem 13.2). Conversely, a path-independent field gets its potential from the work integral itself.

To test a field, check $M_y = N_x$, equivalently $\operatorname{curl}\mathbf{F} = N_x - M_y = 0$. If it fails, there is no potential. If it holds on the whole plane (or a disc or rectangle) there is one. If the domain has a hole, the test is inconclusive: the field $\langle -y, x\rangle/(x^2 + y^2)$ has zero curl, yet circulation $2\pi$ around the origin.

- Gradient field, path independent, conservative, exact: four views of one property.
- $\int_C\nabla f\cdot d\mathbf{r} = f(P_1) - f(P_0)$.
- Test: $M_y = N_x$ (necessary); sufficient on the whole plane; holes spoil it.
- Potentials by Method 1 (broken-line integral) or Method 2 (integrate and match, with $g'$ a function of $y$ only); always check $\nabla f = \mathbf{F}$.
- Curl $= N_x - M_y$ measures local rotation (twice the angular speed for a rigid turn), and circulation around a rectangle equals the double integral of the curl.

Chapter 14 turns the rectangle computation into Green's theorem for general regions, which finally explains the $2\pi$ around the hole.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010, https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/ (Unit 3, Sessions 60 to 64 and Problem Set 8).

- 18.02 Fall 2007, Lecture 20 (video transcript): gradient fields, the fundamental theorem for line integrals and its proof, path independence, conservative fields, equivalence of the properties.
- 18.02 Fall 2007, Lecture 21 (video transcript): the test $M_y = N_x$, the two methods for finding a potential, curl and its interpretation.
- Notes: Fundamental Theorem for Line Integrals; Two Dimensional Curl; Mattuck, Gradient Fields and Exact Differentials (V2.1 and V2.2-3).
- Recitation 43 (non-conservative vector fields), Recitation 44 (potentials of gradient fields) and Recitation 42 (supplementary, used only for consistency).
- Problems and solutions: Fundamental Theorem for Line Integrals; Identifying Potential Functions; Testing for a Conservative Field; Two Dimensional Curl; Problem Set 8 and its solutions (Exercise 6 adapted from Problem 5, Exercise 13 adapted from Problem 3, Exercise 9 adapted from the two-dimensional curl problem).
- Beyond the course (author-created): the whole-plane proof of Theorem 13.4, the rectangle computation of Theorem 13.5 as a preview of Green's theorem, the radial-path formula of Exercise 17, and the numerical examples throughout.
