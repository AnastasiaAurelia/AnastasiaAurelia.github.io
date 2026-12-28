## 20.1 A rhythm that comes back after you disturb it

Sit still for a minute and notice your breathing. It has a steady rate, a little different for every person. You can override it: breathe fast on purpose for a few seconds. But the moment you stop paying attention, the chemistry of your blood (carbon dioxide levels, hormones) pulls the rhythm back to where it was. The same rate, the same depth, as if nothing had happened.

Mattuck uses exactly this example in Lecture 32 of 18.03 to introduce the last new idea of the course. A system that oscillates with its own preferred amplitude and period, and returns to that oscillation after a disturbance, is behaving in a way that nothing we have studied so far can model. Consider the candidates.

- The undamped spring $x'' + x = 0$ oscillates forever, but its amplitude is whatever the initial conditions make it. Push it, and it keeps the new amplitude; it never "comes back".
- The damped spring $x'' + cx' + x = 0$ with $c > 0$ forgets its initial conditions, but only by dying out: every solution tends to rest.
- The forced spring $x'' + cx' + x = \cos\omega t$ settles to a steady oscillation, but the rhythm is imposed from outside; remove the forcing and the oscillation dies.

A heart, a breathing centre, an electronic oscillator and a predator-prey cycle that recovers from a bad year all do something else: they generate their own rhythm, and the rhythm is *stable*. In the phase plane this behaviour is a closed curve that nearby trajectories spiral towards. The course calls such a curve a **limit cycle**, and Session 38 of 18.03SC, the final session, is devoted to it under the title "Limitations of the Linear: Limit Cycles and Chaos".

This chapter follows that session. Section 20.2 defines closed trajectories and limit cycles, proves that a closed trajectory is the same thing as a periodic solution, and builds a laboratory of systems whose limit cycles can be found exactly. It also proves that *linear* systems can never have limit cycles, which is why we had to wait for Chapter 19 to meet them. Sections 20.3 and 20.4 give the two course criteria for proving that a system has *no* closed trajectories: Bendixson's criterion, whose proof is a beautiful application of Green's theorem, and the critical-point criterion. Section 20.5 gives the Poincaré–Bendixson theorem, the classical tool for proving that a limit cycle *does* exist. Section 20.6 studies the most famous limit cycle of all, that of the Van der Pol equation. Section 20.7 shows what happens when we leave the plane: the period-doubling route to chaos in the discrete logistic equation, the forced Duffing equation and the Lorenz strange attractor. Section 20.8 closes the course with a structured review of the final exam.

## 20.2 Closed trajectories and limit cycles

### The setting

Throughout this chapter we study, as in Chapter 19, an autonomous system in the plane

$$
\begin{aligned}
x' &= f(x, y)\\
y' &= g(x, y) ,
\end{aligned}
\tag{20.1}
$$

where $f$ and $g$ have continuous first partial derivatives everywhere in the region we care about. We write $\mathbf{x}(t) = (x(t), y(t))$ for a solution and $\mathbf{F} = f\,\mathbf{i} + g\,\mathbf{j}$ for the **velocity field**: at each point $(x, y)$ of the plane, $\mathbf{F}(x, y)$ is the velocity a solution must have when it passes through that point. A solution traces a **trajectory**, a curve that is tangent to $\mathbf{F}$ at every point. A **critical point** is a point where $\mathbf{F} = \mathbf{0}$, that is, where $f = g = 0$; it is a constant solution.

The continuity hypothesis gives us the existence and uniqueness theorem used throughout Chapters 18 and 19: through every point passes exactly one trajectory. Two consequences will be used again and again. Trajectories never cross each other, and a non-constant trajectory never reaches a critical point in finite time (if it did, two different solutions, the moving one and the constant one, would pass through the same point at the same moment).

### Closed trajectories are periodic solutions

Until now, a trajectory of a nonlinear system either stayed at a critical point, approached one, or wandered off towards infinity. There is a third possibility, illustrated already by the centres of Chapter 17: the trajectory can come back to where it started.

> **Definition: closed trajectory**
>
> A **closed trajectory** of (20.1) is the trajectory of a non-constant solution that returns to its starting point: $\mathbf{x}(T) = \mathbf{x}(0)$ for some $T > 0$.

The Session 38 notes describe a closed trajectory as a curve $C$ around which the solution point "goes round and round" with some period $T$. That description quietly uses a fact worth proving, because the proof shows exactly where autonomy matters.

> **Theorem 20.1 (a closed trajectory is a periodic solution)**
>
> Suppose $f$ and $g$ have continuous partial derivatives, $\mathbf{x}(t)$ solves (20.1), and $\mathbf{x}(T) = \mathbf{x}(0)$ for some $T > 0$. Then $\mathbf{x}(t + T) = \mathbf{x}(t)$ for all $t$: both $x(t)$ and $y(t)$ are periodic with period $T$.

**Proof.** Define a new function $\mathbf{z}(t) = \mathbf{x}(t + T)$, the same motion started $T$ time units later. By the chain rule, $\mathbf{z}'(t) = \mathbf{x}'(t + T) = \mathbf{F}(\mathbf{x}(t + T)) = \mathbf{F}(\mathbf{z}(t))$. Here we used that the system is autonomous: the right-hand side depends on the position only, not on the time, so a time-shifted solution is again a solution. Now compare initial values: $\mathbf{z}(0) = \mathbf{x}(T) = \mathbf{x}(0)$. Two solutions with the same value at $t = 0$ are identical by uniqueness, so $\mathbf{z}(t) = \mathbf{x}(t)$ for every $t$, which is the claim. ∎

The proof fails for a non-autonomous system such as $x' = y$, $y' = -x + \cos 3t$: shifting time changes the equation, and a solution can return to a point with a different "clock phase" and then go somewhere new. Chaos in the forced Duffing equation of Section 20.7 lives exactly in that gap.

Two more facts follow from uniqueness.

- A closed trajectory is a **simple** closed curve: it does not cross itself. Take $T$ to be the smallest period (a non-constant continuous periodic function has one). If $\mathbf{x}(t_1) = \mathbf{x}(t_2)$ with $0 \le t_1 < t_2 < T$, then the same shifting argument as in the proof above (shift by $t_2 - t_1$ and use uniqueness) shows that $t_2 - t_1$ is also a period, contradicting minimality. So the curve passes through each of its points exactly once per period. (Mattuck asks the class the geometric version in Lecture 32: at a crossing point, which way would the vector field go?)
- No other trajectory can touch a closed trajectory. A trajectory may come arbitrarily close to it, but never join it.

The simplest closed trajectories are the ones you met in Chapter 17. For $x' = y$, $y' = -x$ (the matrix has eigenvalues $\pm i$), the solutions $x = c_1\cos t + c_2\sin t$, $y = -c_1\sin t + c_2\cos t$ satisfy $x^2 + y^2 = c_1^2 + c_2^2$: every trajectory other than the origin is a circle traced clockwise with period $2\pi$.

### Limit cycles

The circles of the centre are closed trajectories, but Mattuck calls them "commonplace" in Lecture 32. None of them stands out from the others: arbitrarily close to each circle there is another circle doing exactly the same thing. A small push moves the system from one circle to a neighbouring one, and it stays there. What we want is a closed trajectory that is alone.

> **Definition: limit cycle (Session 38 notes)**
>
> A closed trajectory $C$ is **isolated** if some band around $C$ contains no other closed trajectory. An isolated closed trajectory is a **limit cycle**. It is **stable** if the nearby trajectories spiral towards $C$ on both sides as $t \to \infty$, **unstable** if they spiral away from $C$ on both sides, and **semi-stable** if they spiral towards $C$ on one side and away from it on the other.

The words explain themselves: *cycle* because the solution cycles round and round, *limit* because $C$ is the limit of the nearby curves, which approach it ever more closely without reaching it. The notes single out the stable limit cycle as the important kind: "Periodic processes in nature can often be represented as stable limit cycles."

> **Warning: two conventions**
>
> The Session 38 notes use the definition above, with stable, unstable and semi-stable limit cycles. In Lecture 32 Mattuck is stricter: he reserves the name "limit cycle" for the *stable* case and calls an unstable one "just a closed trajectory". Both usages appear in textbooks. In this chapter we follow the notes and always say which kind we mean.

Why is the stable kind physically important? Because it is the only kind you can observe. Any real system is jostled by small disturbances. If the cycle is stable, the disturbances die away and the system returns to the cycle; if it is unstable, the smallest disturbance sends the system somewhere else, so you will never see it running.

<!-- visual:f20-1 -->

Figure f20-1 shows the three kinds side by side. Each panel shows a phase portrait together with a strip underneath showing the "radius phase line" that we now explain: the direction in which the distance from the origin changes.

### A laboratory: systems that are simple in polar coordinates

To study limit cycles we need examples where we can find them exactly. The Session 38 notes use a system of the form

$$
\begin{aligned}
x' &= -y + x\,h(r)\\
y' &= x + y\,h(r) ,
\end{aligned}
\qquad r = \sqrt{x^2 + y^2} ,
\tag{20.2}
$$

with $h(r) = 1 - r^2$. The first parts, $-y$ and $x$, make up the rotation field of the centre, now turning counterclockwise. The second parts, $h(r)$ times the position vector, push radially outwards where $h(r) > 0$ and inwards where $h(r) < 0$. We expect closed trajectories on the circles where the radial push is zero.

To confirm it, change to polar coordinates $x = r\cos\theta$, $y = r\sin\theta$. Differentiating $r^2 = x^2 + y^2$ with respect to $t$ gives $2rr' = 2xx' + 2yy'$. Differentiating $\tan\theta = y/x$ gives $\sec^2\theta\,\theta' = (xy' - yx')/x^2$, and since $\sec^2\theta = r^2/x^2$, this becomes $r^2\theta' = xy' - yx'$ (at points with $x \ne 0$; the same identity follows at points with $y \ne 0$ from $\cot\theta = x/y$, and it is the formula one gets by differentiating $x = r\cos\theta$, $y = r\sin\theta$ directly). So for any planar system,

$$
r\,r' = x\,x' + y\,y', \qquad r^2\,\theta' = x\,y' - y\,x' .
\tag{20.3}
$$

These two identities are the main computational tools of this section. For the system (20.2), substitute:

$$
\begin{aligned}
x x' + y y' &= x(-y + x h) + y(x + y h) = -xy + x^2 h + xy + y^2 h = r^2 h(r),\\
x y' - y x' &= x(x + y h) - y(-y + x h) = x^2 + xyh + y^2 - xyh = r^2 .
\end{aligned}
$$

Dividing by $r$ and $r^2$ respectively (for $r > 0$):

$$
r' = r\,h(r), \qquad \theta' = 1 .
\tag{20.4}
$$

The system has come apart into two separate first-order equations. The angle increases at the constant rate 1 (counterclockwise rotation, one turn every $2\pi$ time units). The radius obeys an autonomous first-order equation, which we know how to analyse completely with the phase line of Chapter 6.

- If $h(r_0) = 0$ for some $r_0 > 0$, then $r(t) = r_0$ is a constant solution of the radius equation, and $(r_0\cos(t + \theta_0), r_0\sin(t + \theta_0))$ is a periodic solution: the circle $r = r_0$ is a closed trajectory.
- Between two consecutive zeros of $h$, the sign of $h$ tells whether $r$ increases or decreases. Since $\theta$ keeps increasing, the trajectory spirals outwards or inwards.
- The circle $r = r_0$ is a stable limit cycle when $r_0$ is a stable critical point of $r' = rh(r)$ (arrows on both sides point towards $r_0$), unstable when it is an unstable one, and semi-stable when the arrows point the same way on both sides.

One technical remark: $r = \sqrt{x^2 + y^2}$ is not differentiable at the origin, so we should check that the system still has continuous partial derivatives there when $h$ is a polynomial in $r$. The chain rule gives $\partial(x h(r))/\partial x = h(r) + (x^2/r)h'(r)$, and since $x^2/r \le r$, the second term tends to 0 at the origin; similar computations work for the other partial derivatives. So uniqueness holds, and the Jacobian at the origin is

$$
J(0, 0) = \begin{bmatrix} h(0) & -1\\ 1 & h(0)\end{bmatrix}, \qquad \lambda = h(0) \pm i .
$$

> **Worked example 20.1: the stable limit cycle of the course's Example 1**
>
> Take $h(r) = 1 - r^2$, so that (20.2) is the system $x' = -y + x(1 - x^2 - y^2)$, $y' = x + y(1 - x^2 - y^2)$ of the notes "Showing Limit Cycles Exist". By (20.4), $r' = r(1 - r^2)$ and $\theta' = 1$.
>
> *Phase line.* The critical points of $r' = r(1 - r^2)$ with $r \ge 0$ are $r = 0$ and $r = 1$. For $0 < r < 1$, $r(1 - r^2) > 0$ (try $r = 0.5$: $0.5 \cdot 0.75 = 0.375$); for $r > 1$, $r(1 - r^2) < 0$ (try $r = 2$: $2 \cdot (-3) = -6$). The arrows point towards $r = 1$ from both sides. So the unit circle is a **stable limit cycle**, traced counterclockwise with period $2\pi$. The origin is unstable: $h(0) = 1$ and $\lambda = 1 \pm i$, an unstable spiral.
>
> *Exact solution.* The radius equation can even be solved. Put $u = 1/r^2$. Then $u' = -2r'/r^3 = -2(1 - r^2)/r^2 = -2u + 2$, a linear equation (Chapter 3) with solution $u = 1 + (u_0 - 1)e^{-2t}$. Back in terms of $r$, with $C = 1/r_0^2 - 1$:
>
> $r(t) = \dfrac{1}{\sqrt{1 + C e^{-2t}}}$.
>
> Starting inside at $r_0 = 0.5$ gives $C = 4 - 1 = 3$; starting outside at $r_0 = 2$ gives $C = 0.25 - 1 = -0.75$. Evaluating:
>
> | $t$ | 0 | 0.5 | 1 | 2 | 3 |
> |---|---|---|---|---|---|
> | $r(t)$, inside start | 0.5 | 0.6895 | 0.8433 | 0.9736 | 0.9963 |
> | $r(t)$, outside start | 2 | 1.1752 | 1.0550 | 1.0069 | 1.0009 |
>
> Both radii approach 1, the inner one from below and the outer one from above, and neither ever reaches it: $1 + Ce^{-2t}$ is never exactly 1. Check one entry: at $t = 1$ inside, $1 + 3e^{-2} = 1 + 3(0.135335) = 1.406006$, and $1/\sqrt{1.406006} = 0.8433$.

Uniqueness tells us more than the table. A closed trajectory must return to its starting value of $r$, but on any trajectory with $r_0 \ne 0, 1$ the radius is strictly monotonic, because $r'$ has one sign. So the unit circle is the *only* closed trajectory of this system, a fact the notes leave as an exercise (Exercise 9 asks you to write it up).

> **Worked example 20.2: three kinds of limit cycle in one system**
>
> Let $h(r) = (r - 1)(r - 2)^2(r - 3)$ in (20.2), so that $r' = r(r - 1)(r - 2)^2(r - 3)$ and $\theta' = 1$. The closed trajectories are the circles $r = 1$, $r = 2$, $r = 3$. To classify them, find the sign of $r'$ on each interval. The factor $(r - 2)^2$ is never negative, so the sign is that of $r(r - 1)(r - 3)$ except at $r = 2$:
>
> | interval | $r$ | $r - 1$ | $(r - 2)^2$ | $r - 3$ | $r'$ | motion |
> |---|---|---|---|---|---|---|
> | $0 < r < 1$ | + | − | + | − | + | outwards |
> | $1 < r < 2$ | + | + | + | − | − | inwards |
> | $2 < r < 3$ | + | + | + | − | − | inwards |
> | $r > 3$ | + | + | + | + | + | outwards |
>
> Sample values confirm the signs: at $r = 0.5$, $r' = 0.5(-0.5)(2.25)(-2.5) = 1.40625$; at $r = 1.5$, $r' = 1.5(0.5)(0.25)(-1.5) = -0.28125$; at $r = 2.5$, $r' = 2.5(1.5)(0.25)(-0.5) = -0.46875$; at $r = 4$, $r' = 4(3)(4)(1) = 48$.
>
> - $r = 1$: arrows point towards it from both sides, a **stable** limit cycle.
> - $r = 2$: arrows point inwards on both sides, so outside trajectories approach it and inside trajectories leave it, a **semi-stable** limit cycle.
> - $r = 3$: arrows point away on both sides, an **unstable** limit cycle.
>
> At the origin $h(0) = (-1)(4)(-3) = 12$, so $\lambda = 12 \pm i$: an unstable spiral, consistent with the arrow pointing outwards on $0 < r < 1$. A trajectory starting at radius 2.5 spirals inwards, but it cannot cross the closed trajectory $r = 2$: it approaches $r = 2$ from outside and stays outside forever. A trajectory starting at radius 1.9 is inside $r = 2$; it moves away from $r = 2$ and settles onto $r = 1$.

The semi-stable cycle is fragile. Change $h$ slightly to $(r - 1)((r - 2)^2 + 0.01)(r - 3)$ and the circle $r = 2$ disappears entirely, because the factor $(r - 2)^2 + 0.01$ is never zero; change it to $(r - 1)((r - 2)^2 - 0.01)(r - 3)$ and it splits into two circles, $r = 1.9$ and $r = 2.1$. This is a limit-cycle version of the structural instability discussed in Chapter 19, and it is one reason the notes call the stable cycle the important one.

### Linear systems have no limit cycles

The polar laboratory used nonlinear functions $h(r)$. That was unavoidable.

> **Theorem 20.2 (no limit cycles in linear systems)**
>
> A linear system $\mathbf{x}' = A\mathbf{x}$ with constant 2 by 2 matrix $A$ has no limit cycles. Its closed trajectories, if any, fill the plane: they occur exactly when $A$ has purely imaginary eigenvalues, and then every trajectory except the origin is closed.

**Proof.** Suppose $\mathbf{x}(t)$ is a non-constant periodic solution. For any number $c$, the function $c\,\mathbf{x}(t)$ is also a solution, because $(c\mathbf{x})' = c\mathbf{x}' = cA\mathbf{x} = A(c\mathbf{x})$; it is periodic, so its trajectory is closed too. Its trajectory is the closed curve $C$ scaled by the factor $c$. Taking $c = 1.01$, $c = 1.001$, and so on, we get closed trajectories as close to $C$ as we like. So $C$ is not isolated and cannot be a limit cycle.

For the second statement, recall the classification of Chapter 17. Real eigenvalues give solutions built from exponentials $e^{\lambda t}$, none periodic except constants. Complex eigenvalues $\alpha \pm i\beta$ with $\alpha \ne 0$ give spirals: the solution formula contains the factor $e^{\alpha t}$ times a function of period $2\pi/\beta$, so $\mathbf{x}(t + 2\pi/\beta) = e^{2\pi\alpha/\beta}\mathbf{x}(t) \ne \mathbf{x}(t)$ for every non-zero solution. Only $\alpha = 0$ (a centre) gives closed trajectories, and then all of them are closed. ∎

So linearization, the main tool of Chapter 19, can never reveal a limit cycle: it replaces the system by a linear one near each critical point, and a linear system has none. There is a second, geometric reason. Linearization is *local*; it describes the picture in a small neighbourhood of a critical point. A limit cycle is a *global* object that surrounds a critical point at some distance. In Worked example 20.1 the linearization at the origin is an unstable spiral, which correctly predicts that trajectories leave the origin, but it cannot tell us that they stop spiralling outwards at radius 1.

### Three questions, and what is known

Mattuck frames the subject around three questions in Lecture 32.

1. **Existence.** Given $f$ and $g$, does the system have a limit cycle?
2. **Non-existence.** Can we prove it has none, at least in some region?
3. **Number and location.** How many are there, and where?

He is frank that "nobody has any idea" how to answer the existence question for a general system such as one whose right-hand sides are cubic polynomials. In practice limit cycles are searched for by computer, guided by the physical problem that suggests periodic behaviour and indicates where to look. But a computer search can only show that a cycle exists in the window you plotted; it can never prove that there is no cycle somewhere else, perhaps a huge one surrounding the whole screen. This is where mathematics earns its keep. In Mattuck's words, a couple of lines of mathematics can "dispose of the matter far more effectively than a million dollars worth of calculation". The next two sections give those lines.

The third question contains one of the most famous open problems in mathematics. Mattuck ends Lecture 32 with its story: for *quadratic* systems, where $f$ and $g$ are polynomials of degree 2 in $x$ and $y$, nobody knows the maximum possible number of limit cycles. In his account, a long Russian paper around 1950 (Petrovskii and Landis) claimed the answer three; gaps were found in it; and in the 1970s a Chinese mathematician exhibited a quadratic system with four. (Beyond the course: this is part of the sixteenth of the problems Hilbert posed in 1900, and it remains open today even for degree 2.)

## 20.3 Bendixson's criterion: when there are no closed trajectories

### Divergence and flux

Bendixson's criterion is a statement about the **divergence** of the velocity field,

$$
\operatorname{div}\mathbf{F} = \frac{\partial f}{\partial x} + \frac{\partial g}{\partial y} .
$$

Think of $\mathbf{F}$ as the velocity of a thin layer of fluid flowing over the plane. The divergence at a point measures the rate at which fluid spreads out from that point, per unit area: positive divergence means a source (fluid appears and flows away), negative divergence a sink. The precise statement of this intuition is the normal (flux) form of Green's theorem from multivariable calculus (18.02 at MIT).

> **Green's theorem, normal form**
>
> Let $C$ be a simple closed curve, traversed counterclockwise, enclosing the region $D$, and let $f$ and $g$ have continuous partial derivatives on $D$ and $C$. Let $\mathbf{n}$ be the outward unit normal vector to $C$ and $ds$ the element of arc length. Then $\oint_C (f\,\mathbf{i} + g\,\mathbf{j})\cdot\mathbf{n}\,ds = \oint_C f\,dy - g\,dx = \iint_D \left(\dfrac{\partial f}{\partial x} + \dfrac{\partial g}{\partial y}\right) dx\,dy$.

The left side is the **flux** of $\mathbf{F}$ across $C$: the net rate at which fluid crosses the curve from inside to outside. The theorem says that this net outflow equals the total amount of spreading going on inside.

Where does the middle expression come from? If the curve is traversed counterclockwise with small displacement $(dx, dy)$ along it, then the vector $(dy, -dx)$ has the same length $ds$, is perpendicular to the displacement, and points to the right of the direction of travel, which for a counterclockwise curve is outwards. So $\mathbf{n}\,ds = (dy, -dx)$ and $\mathbf{F}\cdot\mathbf{n}\,ds = f\,dy - g\,dx$. The equality with the double integral is the ordinary (tangential) Green's theorem $\oint_C P\,dx + Q\,dy = \iint_D (Q_x - P_y)\,dx\,dy$ applied with $P = -g$ and $Q = f$, which gives $Q_x - P_y = f_x + g_y$.

A sanity check with numbers: take $\mathbf{F} = x\,\mathbf{i} + y\,\mathbf{j}$, which points straight outwards, and $C$ the unit circle $x = \cos s$, $y = \sin s$. Then $f\,dy - g\,dx = \cos s\cdot\cos s\,ds - \sin s\cdot(-\sin s)\,ds = ds$, so the flux is $2\pi$. On the other side, $\operatorname{div}\mathbf{F} = 1 + 1 = 2$ and the disc has area $\pi$, giving $2\pi$ again.

### The criterion and its proof

> **Theorem 20.3 (Bendixson's criterion)**
>
> Let $R$ be a simply-connected region of the plane (a region without holes). Suppose $f_x$ and $g_y$ are continuous in $R$ and $\dfrac{\partial f}{\partial x} + \dfrac{\partial g}{\partial y} \ne 0$ at every point of $R$. Then the system (20.1) has no closed trajectories inside $R$.

The proof is indirect: we assume the conclusion is false and derive a contradiction. Mattuck points out in Lecture 32 that it is the first indirect argument of the course.

**Proof.** Suppose, to the contrary, that $C$ is a closed trajectory lying inside $R$, and let $D$ be the region enclosed by $C$. By Theorem 20.1 and the remarks after it, $C$ is a simple closed curve, so Green's theorem applies to it. Because $R$ has no holes, the whole region $D$ lies in $R$ as well. We compute the flux of $\mathbf{F}$ across $C$ in two ways.

*First way: directly.* $C$ is a trajectory, so at every point of $C$ the field $\mathbf{F}$ is tangent to $C$ (it is the velocity of a solution moving along $C$). The outward normal $\mathbf{n}$ is perpendicular to $C$, hence perpendicular to $\mathbf{F}$, so $\mathbf{F}\cdot\mathbf{n} = 0$ at every point of $C$. The flux is $\oint_C 0\,ds = 0$. In the fluid picture: no fluid crosses $C$, because the fluid moves along $C$.

*Second way: by Green's theorem.* The flux equals $\iint_D \operatorname{div}\mathbf{F}\,dx\,dy$. By hypothesis $\operatorname{div}\mathbf{F}$ is continuous and never zero on $R$, hence on $D$. A continuous function that is never zero cannot take both signs on $D$: if it were positive at a point $P$ and negative at a point $Q$ of $D$, then along a path from $P$ to $Q$ inside $D$ it would have to pass through zero (intermediate value theorem). So either $\operatorname{div}\mathbf{F} > 0$ throughout $D$, and the double integral is positive, or $\operatorname{div}\mathbf{F} < 0$ throughout $D$, and the double integral is negative. Either way the flux is not zero.

The two computations contradict each other. The only assumption we made was that a closed trajectory $C$ exists in $R$, so that assumption is false. ∎

<!-- visual:f20-2 -->

Figure f20-2 shows the two computations. In the left panel the velocity vectors run along a closed curve $C$ while the normal vectors stick straight out of it, so every product $\mathbf{F}\cdot\mathbf{n}$ is zero; the uniform shading inside stands for a divergence of one sign everywhere, which would force a non-zero net outflow. That situation is impossible, which is the theorem. The right panel shows what really happens around an actual closed trajectory, the limit cycle of Worked example 20.7 below: the divergence of that system, $2 - 4x^2 - 8y^2$, is positive on a central oval and negative on the rest of the region inside the cycle, and the two contributions cancel exactly, so the integral of the divergence over the inside is 0.

Each hypothesis is doing work.

- **Simply connected.** We needed the inside $D$ of $C$ to lie in $R$, because the hypothesis on the divergence holds only in $R$. If $R$ had a hole, a closed trajectory could go around the hole, and the divergence inside the hole could be anything. Worked example 20.5 below shows this really happens.
- **Continuity of the divergence.** It is what rules out a sign change without passing through zero.
- **The direction of travel does not matter.** Green's theorem is applied with $C$ traversed counterclockwise, whatever direction the solution actually moves in. Only the fact that $\mathbf{F}$ is tangent to $C$ is used.

Turned around, the criterion also gives partial information when the divergence *does* vanish somewhere. If the divergence is zero only along a curve $L$ and has one sign on each side of $L$, then no closed trajectory can have its inside entirely on one side: the inside of every closed trajectory must contain points of both sides of $L$. When $L$ is a line, this means every closed trajectory must cross $L$. (When $L$ is itself a closed curve, a closed trajectory may instead enclose $L$ without crossing it; Worked example 20.5 shows this.) Mattuck makes the line case in Lecture 32 with a system whose divergence is $2x - 2y$, which vanishes on the line $y = x$.

### Using the criterion

The criterion is easy to apply: compute one divergence and decide whether it can be zero. Mattuck's example in Lecture 32 is the system $x' = x^3 + y^3$, $y' = 3x + y^3 + 2y$, for which "even to calculate its critical points would be a little task". Its divergence is $3x^2 + 3y^2 + 2$, a sum of two squares plus 2, which is at least 2 everywhere. With $R$ the whole plane, there are no closed trajectories anywhere, settled in two lines.

> **Worked example 20.3: a pendulum with friction never oscillates periodically**
>
> The damped pendulum of Chapter 19, $\theta'' + c\,\theta' + k\sin\theta = 0$ with $c = 0.5$ and $k = 2$, becomes the system $x' = y$, $y' = -2\sin x - 0.5y$ with $x = \theta$, $y = \theta'$.
>
> *Divergence.* $f = y$ gives $f_x = 0$; $g = -2\sin x - 0.5y$ gives $g_y = -0.5$. So $\operatorname{div}\mathbf{F} = -0.5$, never zero, and continuous on the whole plane, which is simply connected.
>
> *Conclusion.* By Bendixson's criterion the damped pendulum has no closed trajectories in the $(x, y)$ plane: no periodic swinging of any amplitude about a rest position.
>
> *Physical check.* The energy $E = \tfrac12 y^2 + 2(1 - \cos x)$ has $E' = yy' + 2\sin x\,x' = y(-2\sin x - 0.5y) + 2y\sin x = -0.5y^2 \le 0$. Friction removes energy whenever the pendulum moves, so it cannot return to a state it has already visited, which agrees with Bendixson. The energy argument is slightly stronger. A "whirling" motion that goes over the top again and again is not a closed trajectory in the plane (the angle $x = \theta$ keeps increasing), so Bendixson in the plane says nothing about it directly; but such a motion would return to the same physical state after $\theta$ increases by $2\pi$, with the same $E$ (because $E$ depends on $x$ only through $\cos x$), and $E' \le 0$ with $E' < 0$ whenever $y \ne 0$ rules that out as well.
>
> *Generalization.* The same computation works for any equation $x'' + u(x)x' + v(x) = 0$ written as $x' = y$, $y' = -v(x) - u(x)y$: the divergence is $0 + (-u(x)) = -u(x)$. If the damping coefficient $u(x)$ is positive everywhere (or negative everywhere), there are no periodic solutions. A self-sustained oscillation needs damping that changes sign. Keep this in mind for the Van der Pol equation.

The Session 38 notes give a second example that connects Bendixson with Chapter 17.

> **Worked example 20.4: which linear systems have closed trajectories? (notes, Example 2)**
>
> For $x' = ax + by$, $y' = cx + dy$, the divergence is $a + d$, the trace of the matrix $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$.
>
> *If $a + d \ne 0$*: the divergence is a non-zero constant, and Bendixson's criterion (with $R$ the plane) says there are no closed trajectories.
>
> *If $a + d = 0$*: the criterion says nothing, so we go back to the eigenvalues. The characteristic equation is $\lambda^2 - (a + d)\lambda + (ad - bc) = \lambda^2 + (ad - bc) = 0$. If $ad - bc < 0$ the roots $\pm\sqrt{bc - ad}$ are real with opposite signs: a saddle, no closed trajectories. If $ad - bc > 0$ the roots $\pm i\sqrt{ad - bc}$ are purely imaginary: a centre, and every trajectory is closed. If $ad - bc = 0$ the trace and determinant are both zero, and there are no non-constant periodic solutions (the solutions are polynomials in $t$ times vectors).
>
> *Answer.* The system has closed trajectories exactly when $a + d = 0$ and $ad - bc > 0$, the positive determinant axis of the trace-determinant diagram.
>
> *Numerical instance.* $A = \begin{bmatrix} 1 & 2\\ -3 & -1\end{bmatrix}$ has trace 0 and determinant $-1 + 6 = 5 > 0$, so it is a centre with eigenvalues $\pm i\sqrt5$ and period $2\pi/\sqrt5 \approx 2.810$. Changing the corner entry to $-0.9$ gives trace $0.1 \ne 0$, and the closed trajectories disappear: the centre becomes an unstable spiral.

### Regions with holes

The most instructive example is one where the criterion seems to fail and does not.

> **Worked example 20.5: the divergence around the course's limit cycle**
>
> Return to the system of Worked example 20.1, $f = -y + x - x^3 - xy^2$ and $g = x + y - x^2y - y^3$.
>
> *Divergence.* $f_x = 1 - 3x^2 - y^2$ and $g_y = 1 - x^2 - 3y^2$, so $\operatorname{div}\mathbf{F} = 2 - 4x^2 - 4y^2 = 2 - 4r^2$. It is positive for $r < 1/\sqrt2 \approx 0.7071$ and negative for $r > 1/\sqrt2$.
>
> *Inside.* The disc $r < 1/\sqrt2$ is simply connected and the divergence is positive there, so no closed trajectory lies entirely inside it. Consistent: the only closed trajectory is the unit circle.
>
> *Outside.* The region $r > 1/\sqrt2$ has negative divergence everywhere, yet it contains the closed trajectory $r = 1$. No contradiction: that region has a hole (the disc $r \le 1/\sqrt2$), so it is not simply connected, and Bendixson's criterion does not apply to it. The region $D$ enclosed by the unit circle contains the hole, where the divergence is positive.
>
> *Green's theorem as a check.* Since the unit circle is a trajectory, its flux is zero, so the integral of the divergence over the unit disc must be zero. In polar coordinates, $dx\,dy = r\,dr\,d\theta$:
>
> $\displaystyle\iint_{r \le 1} (2 - 4r^2)\,dx\,dy = \int_0^{2\pi}\!\!\int_0^1 (2r - 4r^3)\,dr\,d\theta = 2\pi\big[r^2 - r^4\big]_0^1 = 2\pi(1 - 1) = 0$.
>
> The positive spreading inside $r = 1/\sqrt2$ exactly cancels the negative spreading in the outer ring. Every closed trajectory has this balance: the integral of the divergence over its inside is zero, so the divergence cannot have one strict sign throughout the inside.

That final remark is Bendixson's criterion restated positively: *inside every closed trajectory the divergence must either take both signs or vanish at some point* (for a linear centre it vanishes identically, since the trace is 0). With a continuous divergence, "takes both signs" already forces a zero by the intermediate value theorem, so the cleanest form is: *the divergence has a zero inside every closed trajectory.*

## 20.4 The critical-point criterion

Bendixson's criterion is powerless when the divergence takes both signs in every region you care about. The Session 38 notes give a second, completely different test.

> **Theorem 20.4 (critical-point criterion)**
>
> A closed trajectory of (20.1) has a critical point in its interior.

Stated this way, the theorem sounds like a tool for *finding* closed trajectories, but Mattuck warns in Lecture 32 that "nobody ever uses it this way". Knowing that a cycle, if it exists, must surround some critical point tells you little about where the cycle is: it may circle one critical point tightly, or circle several of them far away, outside your computer window. The theorem is used through its **contrapositive**. The statement "A implies B" is logically equivalent to "not B implies not A": if every closed trajectory has a critical point inside, then a region that has no critical points inside it cannot contain a closed trajectory, provided the inside of every curve in the region is still in the region. That proviso is again "simply connected".

> **Corollary 20.5 (non-existence form)**
>
> If $R$ is a simply-connected region containing no critical points of (20.1), then (20.1) has no closed trajectories (in particular no limit cycles) inside $R$.

**Proof.** Suppose $C$ were a closed trajectory in $R$. By Theorem 20.4 there is a critical point inside $C$. Because $R$ has no holes, the inside of $C$ lies in $R$, so that critical point lies in $R$, contradicting the hypothesis. ∎

> **Worked example 20.6: when Bendixson fails, count critical points**
>
> Consider $x' = 1 + x^2y^2$, $y' = xy$.
>
> *Bendixson first.* $f_x = 2xy^2$ and $g_y = x$, so $\operatorname{div}\mathbf{F} = x(2y^2 + 1)$. This is zero on the whole $y$-axis, positive for $x > 0$ and negative for $x < 0$. Bendixson tells us only that no closed trajectory lies entirely in the right half-plane or entirely in the left half-plane; a cycle crossing the $y$-axis is not excluded.
>
> *Critical points.* A critical point needs $1 + x^2y^2 = 0$, but $x^2y^2 \ge 0$, so $1 + x^2y^2 \ge 1$. There are no critical points anywhere. Taking $R$ to be the whole plane (simply connected), Corollary 20.5 says there are no closed trajectories.
>
> *A direct check.* Since $x' \ge 1$, the coordinate $x(t)$ increases by at least 1 per unit time along every solution, so no solution can ever return to its starting point. Here the conclusion is visible directly; in Exercise 6 the same reasoning is less obvious.

The critical-point criterion also explains a remark in the notes that might otherwise seem puzzling. The Poincaré–Bendixson theorem of the next section looks for cycles in regions that contain *no* critical points, while the critical-point criterion says cycles *enclose* critical points. There is no conflict: the regions used in Poincaré–Bendixson always have a hole, and the critical points sit in the hole. Worked example 20.1 shows this: the unit circle lies in a critical-point-free ring and surrounds the origin.

A closed trajectory may surround several critical points. For the undamped equation $x'' - x + x^3 = 0$ (the Duffing oscillator of Section 20.7 without friction or forcing) the energy $E = \tfrac12 y^2 - \tfrac12 x^2 + \tfrac14 x^4$ is constant along trajectories (check: $E' = yy' - xx' + x^3x' = y(x - x^3) - xy + x^3y = 0$). The critical points are a saddle at $(0, 0)$ and centres at $(\pm1, 0)$, where $E = -\tfrac14$. Each level curve with $-\tfrac14 < E < 0$ consists of two closed loops, one around each centre, and each level curve with $E > 0$ is a single closed curve around all three critical points. Every closed trajectory surrounds at least one critical point, as Theorem 20.4 requires.

### Why the theorem is true (beyond the course)

The course states the critical-point criterion without proof; Mattuck says the proof "requires a little time". Here is a sketch of the standard argument, using one fact from differential geometry that we do not prove.

For a closed curve $\gamma$ on which $\mathbf{F}$ never vanishes, follow the direction of the vector $\mathbf{F}$ as you go once around $\gamma$. The vector returns to its starting direction, so the total angle it turns through is $2\pi w$ for some integer $w$, the **winding number** of $\mathbf{F}$ around $\gamma$.

1. Suppose $C$ is a closed trajectory with no critical point inside. Then $\mathbf{F} \ne \mathbf{0}$ on $C$ and everywhere inside it.
2. Shrink $C$ continuously to a tiny loop around a point $p$ inside. During the shrinking, the winding number changes continuously (the field never vanishes on the loops) and is an integer, so it cannot change at all.
3. On a tiny loop around $p$, $\mathbf{F}$ is nearly equal to the non-zero vector $\mathbf{F}(p)$, so its direction barely changes: the winding number is 0. Hence the winding number around $C$ is 0.
4. But on $C$ the field is tangent to $C$. The tangent direction of a simple closed curve turns through exactly one full turn, $\pm 2\pi$, as you go around it once (Hopf's theorem on turning tangents, the fact we assume). So the winding number around $C$ is $\pm1$.

Steps 3 and 4 contradict each other, so a critical point must lie inside $C$. The integer $w$ is called the *index*; the full theory shows, for example, that a closed trajectory cannot surround only a single saddle point.

## 20.5 Showing limit cycles exist: the Poincaré–Bendixson theorem

### The theorem

So far all our general tools prove that cycles do *not* exist. Proving that one *does* exist is harder. Mattuck notes in Lecture 32 that for 60 or 70 years one theorem was "about the only result known which enabled people to find limit cycles".

> **Theorem 20.6 (Poincaré–Bendixson theorem, course form)**
>
> Let $R$ be the finite region of the plane lying between two simple closed curves $D_1$ and $D_2$ (with $D_1$ inside $D_2$; $R$ includes the two curves themselves), and let $\mathbf{F}$ be the velocity field of the system (20.1). If (i) at each point of $D_1$ and $D_2$ the field $\mathbf{F}$ points towards the interior of $R$, and (ii) $R$ contains no critical points, then the system has a closed trajectory lying inside $R$.

The notes do not prove the theorem, because the proof needs real analysis (the study of limits and compactness), and we do not either. But the reason it is true is intuitive, and worth following step by step.

1. **Trapping.** Start a solution on one of the boundary curves. The velocity points into $R$, so the solution enters $R$.
2. **No escape.** To leave $R$ the solution would have to cross $D_1$ or $D_2$ outwards. But on those curves the velocity points inwards, so whenever the solution comes up against the boundary it is pushed back in. A region with this property is called a **trapping region**.
3. **Nowhere to settle.** The solution stays in the bounded region $R$ forever. As $t \to \infty$ it must do something: it cannot run off to infinity, and it cannot approach a critical point, since there are none in $R$.
4. **So it approaches a cycle.** The theorem's content is that, in the plane, the only remaining possibility is to approach a closed trajectory, spiralling towards it (or to be one already).

The notes add that the cycle obtained this way cannot be an unstable limit cycle: trajectories in $R$ approach it, so at least on one side it attracts. It must be stable, semi-stable, or a member of a family of closed trajectories.

Step 4 is where the *plane* is essential. A curve in the plane that keeps returning near itself without crossing itself is forced into an orderly spiral; in three dimensions a curve can wind around forever in a complicated way without ever repeating or settling. That freedom is exactly what makes chaos possible in Section 20.7.

> **Warning: what the theorem does and does not say**
>
> The theorem guarantees *at least one* closed trajectory in $R$. It does not say there is only one, and it does not say the cycle is isolated. The ring must contain no critical points, but the region inside the inner curve $D_1$ (the hole) must contain at least one, by the critical-point criterion. Both boundary conditions must hold at *every* point of $D_1$ and $D_2$: a single point where the field is tangent to the boundary, or points outwards, breaks the argument.

<!-- visual:f20-3 -->

### The course example

To use the theorem you must find two closed curves along which the field points towards the ring between them. The notes' Example 1 is the system of Worked example 20.1, $x' = -y + x(1 - x^2 - y^2)$, $y' = x + y(1 - x^2 - y^2)$, with circles of radius 2 and $\tfrac12$ about the origin, as in Figure f20-3.

On a circle of radius $r$ the velocity splits as

$$
\mathbf{F} = (-y\,\mathbf{i} + x\,\mathbf{j}) + (1 - r^2)(x\,\mathbf{i} + y\,\mathbf{j}) .
$$

The first vector is tangent to the circle, since its dot product with the radius vector $x\,\mathbf{i} + y\,\mathbf{j}$ is $-xy + xy = 0$. The second is a multiple of the radius vector: on $r = 2$ the multiple is $1 - 4 = -3$, pointing radially inwards; on $r = \tfrac12$ it is $1 - \tfrac14 = \tfrac34$, pointing radially outwards. So on the big circle the field points into the ring, and on the small circle it points out of the small disc, which again is into the ring. Condition (i) holds.

Condition (ii): by (20.3), at a critical point both $xx' + yy' = r^2(1 - r^2)$ and $xy' - yx' = r^2$ vanish, and the second forces $r = 0$. The only critical point is the origin, which lies in the hole. So the ring $\tfrac12 \le r \le 2$ contains a closed trajectory. We know which one: the unit circle, $x = \cos t$, $y = \sin t$, as you can verify directly ($x' = -\sin t = -y + x\cdot 0$, $y' = \cos t = x + y\cdot 0$).

The practical recipe hidden in this example is worth stating. On a circle of radius $r$ about a point (here the origin), the field points inwards exactly when the radial component is negative, that is, when $xf + yg = rr' < 0$ at every point of the circle, and outwards when $xf + yg > 0$ everywhere on it. So the boundary conditions of the theorem reduce to checking the sign of the single function $xf + yg$ on two circles.

### A cycle that is not a circle

In the course example we could have found the cycle by inspection. The theorem is valuable when we cannot.

> **Worked example 20.7: trapping a non-circular limit cycle, and then finding it exactly**
>
> Consider $x' = -y + x(1 - x^2 - 2y^2)$, $y' = x + y(1 - x^2 - 2y^2)$. The factor $1 - x^2 - 2y^2$ is no longer a function of $r$ alone, so the unit circle is not a trajectory any more.
>
> *Step 1: polar form.* By (20.3), $xx' + yy' = (x^2 + y^2)(1 - x^2 - 2y^2)$ and $xy' - yx' = x^2 + y^2$ (the terms with the factor cancel exactly as in Section 20.2). With $x^2 + 2y^2 = r^2(\cos^2\theta + 2\sin^2\theta) = r^2(1 + \sin^2\theta)$:
>
> $r' = r\big(1 - r^2(1 + \sin^2\theta)\big)$, $\theta' = 1$.
>
> *Step 2: the boundary curves.* Since $0 \le \sin^2\theta \le 1$, the quantity $r^2(1 + \sin^2\theta)$ lies between $r^2$ and $2r^2$. On the circle $r = 0.7$ it is at most $2(0.49) = 0.98 < 1$, so $r' > 0$ at every point: the field points outwards. On the circle $r = 1.1$ it is at least $1.21 > 1$, so $r' < 0$ at every point: the field points inwards. (The circle $r = 1$ would not do: there $r' = 0$ at the two points where $\sin\theta = 0$, where the field is tangent to the circle.)
>
> *Step 3: no critical points in the ring.* $\theta' = 1 \ne 0$ means the field is never zero for $r > 0$; the only critical point is the origin.
>
> *Step 4: conclusion.* By the Poincaré–Bendixson theorem, the ring $0.7 \le r \le 1.1$ contains a closed trajectory.
>
> *Step 5: finding it.* Because $\theta = t + \theta_0$, the radius equation is a first-order equation with a periodic coefficient. The substitution $u = 1/r^2$ of Worked example 20.1 makes it linear: $u' = -2r'/r^3 = -2u + 2(1 + \sin^2\theta)$. Using $2\sin^2\theta = 1 - \cos 2\theta$, this is
>
> $u' + 2u = 3 - \cos 2\theta$, with $\theta = t + \theta_0$,
>
> a first-order linear equation with constant coefficient and sinusoidal input, exactly the kind solved in Chapter 5. The constant input 3 gives the constant response $\tfrac32$. For the input $-\cos 2\theta$, complexify: the response to $e^{2i\theta}$ is $e^{2i\theta}/(2i + 2)$, and $\dfrac{1}{2 + 2i} = \dfrac{2 - 2i}{8} = \dfrac{1 - i}{4}$. Taking real parts, $\operatorname{Re}\big((1 - i)(\cos 2\theta + i\sin 2\theta)\big)/4 = (\cos 2\theta + \sin 2\theta)/4$. So the periodic solution is
>
> $u_p = \tfrac32 - \tfrac14(\cos 2\theta + \sin 2\theta)$,
>
> and the general solution is $u = u_p + Ce^{-2t}$. Every solution approaches $u_p$.
>
> *Step 6: reading the answer.* The closed trajectory is the curve $r = 1/\sqrt{u_p(\theta)}$, and it is the *only* closed trajectory (any other solution has $C \ne 0$ and is not periodic), and it is a stable limit cycle (every other trajectory approaches it). Since $\cos 2\theta + \sin 2\theta = \sqrt2\cos(2\theta - \pi/4)$ ranges over $[-\sqrt2, \sqrt2]$, the radius on the cycle ranges from $r_{\min} = (\tfrac32 + \tfrac{\sqrt2}{4})^{-1/2} = 0.7345$ at $\theta = 5\pi/8$ to $r_{\max} = (\tfrac32 - \tfrac{\sqrt2}{4})^{-1/2} = 0.9339$ at $\theta = \pi/8$, comfortably inside the ring $[0.7, 1.1]$. Its period is exactly $2\pi$, because $\theta' = 1$.
>
> *Numerical check.* Integrating the system numerically from $(0.3, 0)$ and recording $r$ for $30 \le t \le 40$ gives a minimum of 0.73451 and a maximum of 0.93395, agreeing with the formula to five decimals.

The shape is an oval tilted so that its longest radius points at angle $\pi/8$ (22.5°), not along an axis, even though the system is symmetric about both axes in its nonlinear term. The tilt comes from the phase lag of a first-order system driven sinusoidally (Chapter 5): the radius responds to the pull of $\sin^2\theta$ with a delay of 45° in $2\theta$, so 22.5° in $\theta$. This example also shows the general strategy of the theorem: Steps 1 to 4 needed only inequalities, and they would have worked even if Step 5 had been impossible.

## 20.6 The Van der Pol equation

### The Liénard equation

The Session 38 notes on the Van der Pol equation start from a general second-order nonlinear autonomous equation, the **Liénard equation**

$$
x'' + u(x)\,x' + v(x) = 0 .
\tag{20.5}
$$

Think of it as a spring-mass system with mass 1 in which the damping coefficient $u(x)$ depends on position (the mass might move through a medium of varying density) and the restoring force $v(x)$ is a nonlinear function of the stretch (true of every real spring to some extent). The notes explicitly allow $u(x) < 0$, **negative damping**: a force that pushes in the direction of motion and feeds energy into the system. The equivalent first-order system is

$$
\begin{aligned}
x' &= y\\
y' &= -v(x) - u(x)\,y .
\end{aligned}
\tag{20.6}
$$

We already know one thing about it from Worked example 20.3: its divergence is $-u(x)$, so if the damping never changes sign there are no periodic solutions. A self-sustained oscillation requires damping that is negative somewhere and positive somewhere else. The precise conditions that guarantee one, and only one, stable cycle are due to Liénard and were generalized as follows.

> **Theorem 20.7 (Levinson–Smith theorem, as stated in the notes)**
>
> Write $U(x) = \int_0^x u(t)\,dt$ and $V(x) = \int_0^x v(t)\,dt$. Suppose (a) $u(x)$ is even and continuous; (b) $v(x)$ is odd, continuous for all $x$, and $v(x) > 0$ for $x > 0$; (c) $V(x) \to \infty$ as $x \to \infty$; (d) for some $k > 0$, $U(x) < 0$ for $0 < x < k$, while $U(x) > 0$ and increasing for $x > k$, and $U(x) \to \infty$ as $x \to \infty$. Then the system (20.6) has (i) a unique critical point, at the origin; (ii) a unique non-zero closed trajectory $C$, which is a stable limit cycle around the origin; (iii) all other non-zero trajectories spiral towards $C$ as $t \to \infty$.

The notes omit the proof "as too difficult", and so do we. But each hypothesis has a meaning you can see.

- (b) says that $v$ is a genuine restoring force: it pulls the mass back towards $x = 0$ from either side, symmetrically.
- (c) says the spring's potential energy $V(x)$ grows without bound, so the spring can hold any amount of energy at a large enough stretch.
- (d) is the heart of the matter. $U(x)$ is the accumulated damping between 0 and $x$. Negative $U$ near 0 means the damping is negative on average for small oscillations, which pumps energy in and makes the origin unstable. $U$ becoming positive and growing to infinity means large oscillations are damped more and more strongly, so they cannot grow forever. Somewhere in between the gain and the loss balance on a single closed orbit.

### The Van der Pol oscillator

The classic application, in the notes' words, is the **Van der Pol equation**

$$
x'' - a(1 - x^2)\,x' + x = 0, \qquad a > 0 ,
\tag{20.7}
$$

which describes the current $x(t)$ in a certain type of vacuum tube circuit; the positive constant $a$ depends on the tube. In the form (20.5) it has $u(x) = -a(1 - x^2) = a(x^2 - 1)$ and $v(x) = x$. The damping is negative for $|x| < 1$ and positive for $|x| > 1$.

The notes give the intuition: when $|x|$ is large, the restoring and damping forces are large, so $|x|$ should decrease; when $|x|$ is small, the damping becomes negative, so $|x|$ should increase. "Thus it is plausible that the solutions should oscillate; that it has exactly one periodic solution is a more subtle fact." The Levinson–Smith theorem supplies the subtle fact. Let us check its hypotheses for (20.7) carefully.

- (a) $u(x) = a(x^2 - 1)$ is a polynomial, so continuous, and $u(-x) = a(x^2 - 1) = u(x)$: even.
- (b) $v(x) = x$ is continuous and odd, and positive for $x > 0$.
- (c) $V(x) = \int_0^x t\,dt = x^2/2 \to \infty$.
- (d) $U(x) = \int_0^x a(t^2 - 1)\,dt = a\left(\dfrac{x^3}{3} - x\right) = \dfrac{a\,x(x^2 - 3)}{3}$. For $0 < x < \sqrt3$ the factor $x^2 - 3$ is negative, so $U(x) < 0$. For $x > \sqrt3$, $U(x) > 0$, and $U'(x) = u(x) = a(x^2 - 1) > 0$ (because $x > \sqrt3 > 1$), so $U$ is increasing; and $U(x) \to \infty$. So (d) holds with $k = \sqrt3 \approx 1.732$.

Hence, for every $a > 0$, the Van der Pol equation has exactly one non-constant periodic solution, its trajectory is a stable limit cycle around the origin, and every other non-zero solution approaches it.

### What we can say with the tools of this chapter

The theorem is a black box, but the other tools of the chapter tell us a good deal about the cycle by themselves.

*The origin.* The Jacobian of (20.6) for Van der Pol at the origin is $\begin{bmatrix} 0 & 1\\ -1 & a\end{bmatrix}$, with trace $a > 0$ and determinant 1. By Chapter 17 the origin is an unstable spiral for $0 < a < 2$ (discriminant $a^2 - 4 < 0$), an unstable defective node for $a = 2$, and an unstable node for $a > 2$. Either way, trajectories near the origin are pushed out.

*Bendixson.* The divergence of the system is $-u(x) = a(1 - x^2)$, positive in the strip $|x| < 1$. The strip is simply connected, so no closed trajectory lies inside it: the cycle must reach $|x| \ge 1$.

*Critical points.* The only critical point is the origin ($y = 0$ and then $-x = 0$), so by the critical-point criterion the cycle surrounds the origin.

*Energy.* Let $E = \tfrac12 x^2 + \tfrac12 y^2$, the energy of the undamped spring. Along solutions,

$$
E' = x x' + y y' = xy + y\big(-x + a(1 - x^2)y\big) = a(1 - x^2)\,y^2 .
$$

Energy is pumped in while the solution is in the strip $|x| < 1$ and removed while $|x| > 1$. Going once around a closed trajectory, $E$ returns to its starting value, so $\oint a(1 - x^2)y^2\,dt = 0$: the cycle is the orbit on which the gain inside the strip exactly balances the loss outside it.

### Small a: the amplitude is 2 (beyond the course)

The energy balance gives a surprisingly accurate prediction when $a$ is small. For $a = 0$ the equation is $x'' + x = 0$, whose solutions are $x = A\cos t$, $y = -A\sin t$. For small $a$ the solutions should still be nearly sinusoidal with period close to $2\pi$, and the cycle should be the one on which the energy gained over one period is zero. Substituting the approximate solution into the energy balance:

$$
\int_0^{2\pi} a\,(1 - A^2\cos^2 t)\,A^2\sin^2 t\,dt = aA^2\left(\int_0^{2\pi}\sin^2 t\,dt - A^2\int_0^{2\pi}\sin^2 t\cos^2 t\,dt\right) = aA^2\left(\pi - \frac{\pi A^2}{4}\right) .
$$

Here $\int_0^{2\pi}\sin^2 t\,dt = \pi$, and $\sin^2 t\cos^2 t = \tfrac14\sin^2 2t$ integrates to $\tfrac14\pi$. The balance requires $\pi - \pi A^2/4 = 0$, that is, $A = 2$, independent of $a$. The method (called averaging) is an approximation that we do not justify rigorously, so we check it numerically.

### Numerical portraits

Integrating (20.7) numerically from $(x, y) = (0.5, 0)$, discarding the transient, and measuring the cycle gives the following values. (Author's computation; the course states only that the cycle exists and is unique.)

| $a$ | period $T$ | amplitude $\max x$ | $\max\lvert y\rvert$ on the cycle |
|---|---|---|---|
| 0.1 | 6.287 | 2.000 | 2.012 |
| 1 | 6.663 | 2.009 | 2.678 |
| 3 | 8.859 | 2.023 | 5.065 |
| 10 | 19.08 | 2.014 | 14.18 |

For $a = 0.1$ the period is almost $2\pi \approx 6.283$ and the amplitude is 2.000, just as the averaging argument predicted. As $a$ grows, the amplitude in $x$ stays close to 2 but the shape changes completely: for large $a$ the solution creeps slowly along part of the cycle and then jumps rapidly across, producing a **relaxation oscillation**. (Beyond the course: for large $a$ the period is approximately $(3 - 2\ln 2)a$, which is $16.14$ for $a = 10$; the agreement with 19.08 improves slowly as $a$ increases.)

<!-- visual:i20-1 -->

The interactive figure i20-1 lets you see all of this at once. Drag the starting point anywhere (inside the cycle near the origin, or far outside) and watch the trajectory spiral onto the same closed curve; the time plot beside it shows $x(t)$ settling into the same periodic waveform whatever the start. Then move the slider for $a$: near 0 the cycle is a circle of radius 2 and the waveform a sinusoid; for $a$ around 5 or more the cycle becomes a distorted loop with two fast vertical jumps and the waveform looks like a square-ish wave. Notice that the readout of the amplitude barely moves while the period grows. The readout of $E'$ along the trajectory changes sign exactly when $x$ crosses $\pm1$.

> **Worked example 20.8: checking the Levinson–Smith conditions for another oscillator**
>
> Does $x'' + (x^2 - 4)x' + 2x + x^3 = 0$ have a unique stable limit cycle?
>
> Here $u(x) = x^2 - 4$ and $v(x) = 2x + x^3$.
>
> - (a) $u$ is a polynomial in $x^2$: continuous and even.
> - (b) $v(-x) = -2x - x^3 = -v(x)$, so $v$ is odd; it is continuous; and for $x > 0$, $v(x) = x(2 + x^2) > 0$.
> - (c) $V(x) = x^2 + x^4/4 \to \infty$.
> - (d) $U(x) = x^3/3 - 4x = x(x^2 - 12)/3$. It is negative for $0 < x < \sqrt{12} = 2\sqrt3 \approx 3.464$ and positive for $x > 2\sqrt3$. On $x > 2\sqrt3$, $U'(x) = x^2 - 4 > 12 - 4 = 8 > 0$, so $U$ is increasing, and $U \to \infty$. So $k = 2\sqrt3$.
>
> All four hypotheses hold: there is exactly one non-zero closed trajectory, a stable limit cycle around the origin, and every other non-zero trajectory spirals towards it.
>
> *Consistency checks.* The Jacobian at the origin is $\begin{bmatrix} 0 & 1\\ -v'(0) & -u(0)\end{bmatrix} = \begin{bmatrix} 0 & 1\\ -2 & 4\end{bmatrix}$, with trace 4 and determinant 2; the discriminant is $16 - 8 = 8 > 0$, so the origin is an unstable node with eigenvalues $2 \pm \sqrt2$. The divergence $-u(x) = 4 - x^2$ is positive in the strip $|x| < 2$, so the cycle must leave that strip.

### Applications

The notes close with the remark that limit cycles attract interest "because of their appearance in systems which model processes exhibiting periodicity", while "not a great deal is known about them". Van der Pol's vacuum-tube circuit was the first engineering example: a circuit that, once switched on, settles into an oscillation of a definite amplitude whatever its initial state, which is exactly what a radio transmitter or a clock needs. (Beyond the course: in 1928 Van der Pol and Van der Mark proposed relaxation oscillations of this type as a model of the heartbeat, and Van der Pol-type equations are still used for neurons, as in the FitzHugh–Nagumo model, and for some chemical oscillators.)

## 20.7 Chaos

### Why the plane is too small

Look back at what a bounded trajectory of a planar autonomous system can do. By the reasoning behind the Poincaré–Bendixson theorem, it either approaches a critical point, or approaches a closed trajectory, or is one (in the full version of the theorem, which is beyond the course, it can also approach a loop made of critical points and trajectories joining them). Every long-term behaviour is either rest or periodic repetition. The long-run future of a planar autonomous system is, in this sense, simple.

The Session 38 notes on chaos give "a very brief introduction" to what happens when this restriction is removed, using differential equations as the starting point. There are three ways out of the plane, and the notes visit all three.

1. Replace the continuous flow by a *discrete* step, as Euler's method does. A sequence of points can jump around; it is not confined to a curve that cannot cross itself.
2. Add *periodic forcing*. A forced planar equation such as $x'' + x' - x + x^3 = F_0\cos t$ is not autonomous. Writing $z = t$ as a third variable with $z' = 1$ turns it into an autonomous system in three dimensions, where trajectories can wind around without crossing.
3. Use *three* (or more) *dependent variables*, as in the Lorenz system.

### The discrete logistic equation

The notes start from the logistic model of population growth from Chapter 6,

$$
\frac{dP}{dt} = aP - bP^2 ,
$$

and approximate it by Euler's method (Chapter 2) with step size $h$:

$$
P_{n+1} = P_n + (aP_n - bP_n^2)\,h = (1 + ah)P_n - bh\,P_n^2 .
$$

Write $r = 1 + ah$ and $s = bh$, so $P_{n+1} = rP_n - sP_n^2$, and rescale by setting $x_n = (s/r)P_n$. Multiplying the recursion by $s/r$:

$$
x_{n+1} = \frac{s}{r}\left(rP_n - sP_n^2\right) = sP_n - \frac{s^2}{r}P_n^2 = r\cdot\frac{s}{r}P_n - r\left(\frac{s}{r}P_n\right)^2 = r\,x_n - r\,x_n^2 .
$$

This is the **discrete logistic equation**

$$
x_{n+1} = r\,x_n(1 - x_n) .
\tag{20.8}
$$

Since $a > 0$ and $h > 0$, $r = 1 + ah > 1$, and the notes consider only $r > 1$. (We also keep $r \le 4$; then $0 \le x_n \le 1$ implies $0 \le x_{n+1} \le 1$, because $x(1 - x) \le \tfrac14$.) Given $r$ and a starting value $x_0$, the recursion produces a sequence $x_0, x_1, x_2, \ldots$, and the question is what the sequence does in the long run.

A good analogy: (20.8) is a discrete-time "autonomous equation" like those of Chapter 6, with fixed points in place of critical points. The analogy works for fixed points and their stability, and it breaks down in an important way: a continuous one-dimensional flow can only move monotonically along the line, whereas a map can jump past a fixed point and overshoot, which is the source of everything new below.

### Fixed points and their stability

A **fixed point** of the map $F(x) = rx(1 - x)$ is a value with $F(x^\ast) = x^\ast$: if $x_n = x^\ast$ then every later term equals $x^\ast$. Solving $rx(1 - x) = x$ gives $x = 0$ or $r(1 - x) = 1$, that is,

$$
x^\ast = 0 \quad\text{or}\quad x^\ast = 1 - \frac1r .
$$

In terms of the population, $x^\ast = 1 - 1/r$ corresponds to $P = (r/s)(1 - 1/r) = (r - 1)/s = ah/(bh) = a/b$, the carrying capacity of the logistic model. Good: Euler's method has the same equilibrium as the differential equation.

Is the fixed point stable? Write $x_n = x^\ast + e_n$ with a small error $e_n$. By the tangent-line approximation, $x_{n+1} = F(x^\ast + e_n) \approx F(x^\ast) + F'(x^\ast)e_n = x^\ast + F'(x^\ast)e_n$, so

$$
e_{n+1} \approx F'(x^\ast)\,e_n .
$$

The error is multiplied by the number $\mu = F'(x^\ast)$, the **multiplier**, at each step. It shrinks to zero if $|\mu| < 1$ (stable fixed point) and grows if $|\mu| > 1$ (unstable). This is the discrete analogue of the derivative test for critical points in Chapter 6, with the threshold $|\mu| = 1$ in place of the sign of $f'$. A negative multiplier makes the error alternate in sign: the sequence approaches by overshooting back and forth.

For the logistic map, $F'(x) = r(1 - 2x)$. At $x^\ast = 0$, $\mu = r > 1$: unstable. At $x^\ast = 1 - 1/r$,

$$
\mu = r\left(1 - 2 + \frac2r\right) = 2 - r .
$$

So the non-zero fixed point is stable for $1 < r < 3$ (where $|2 - r| < 1$), with monotone approach for $1 < r < 2$ and oscillating approach for $2 < r < 3$. At $r = 3$ the multiplier reaches $-1$ and the fixed point loses its stability.

The notes' observation matches: at $r = 1.5$ the only value seen in the long run is $x = 0.333$, and indeed $1 - 1/1.5 = 1/3$, with multiplier $2 - 1.5 = 0.5$. The values $r = 2$ and $r = 2.5$ behave similarly (multipliers 0 and $-0.5$).

### Period doubling

What happens just past $r = 3$? The notes report that the long-run sequence alternates between two values, a **period 2 cycle**, and give for $r = 3.1$ the values $x_{1001} = 0.5580$, $x_{1002} = 0.7646$, $x_{1003} = 0.5580$. We can compute the 2-cycle exactly.

> **Worked example 20.9: the 2-cycle of the logistic map**
>
> A 2-cycle is a pair $p \ne q$ with $F(p) = q$ and $F(q) = p$. Both points satisfy $F(F(x)) = x$, a degree-4 equation. Two of its roots are the fixed points 0 and $1 - 1/r$ (a fixed point trivially satisfies $F(F(x)) = x$), so the polynomial $F(F(x)) - x$ is divisible by $x\big(x - (1 - 1/r)\big)$. Carrying out the division leaves the quadratic
>
> $r^2x^2 - r(r + 1)x + (r + 1) = 0$.
>
> (Check by adding the two equations $q = rp(1 - p)$ and $p = rq(1 - q)$ and subtracting them; Exercise 14 asks you to do this.) The quadratic formula gives
>
> $p, q = \dfrac{(r + 1) \pm \sqrt{(r + 1)(r - 3)}}{2r}$.
>
> These are real and distinct exactly when $r > 3$: the 2-cycle is born at $r = 3$, at the moment the fixed point loses stability.
>
> *The course's numbers.* For $r = 3.1$: $(r + 1)(r - 3) = 4.1 \times 0.1 = 0.41$ and $\sqrt{0.41} = 0.64031$, so $p = (4.1 + 0.64031)/6.2 = 0.76457$ and $q = (4.1 - 0.64031)/6.2 = 0.55801$. Rounded to four places, 0.7646 and 0.5580, exactly the values in the notes. Check: $3.1 \times 0.55801 \times 0.44199 = 0.76457$.
>
> *Stability.* Over two steps an error is multiplied by $(F\circ F)'(p) = F'(q)F'(p) = r^2(1 - 2p)(1 - 2q)$. By the quadratic, $p + q = (r + 1)/r$ and $pq = (r + 1)/r^2$, so
>
> $r^2(1 - 2(p + q) + 4pq) = r^2 - 2r(r + 1) + 4(r + 1) = -r^2 + 2r + 4$.
>
> For $r = 3.1$ this is $-9.61 + 6.2 + 4 = 0.59$, between $-1$ and 1: the 2-cycle is stable, which is why the computer sees it. It stays stable while $-1 < -r^2 + 2r + 4 < 1$. The right inequality is $r^2 - 2r - 3 > 0$, i.e. $(r - 3)(r + 1) > 0$, true for $r > 3$. The left is $r^2 - 2r - 5 < 0$, true for $r < 1 + \sqrt6 \approx 3.4495$. At $r = 1 + \sqrt6$ the multiplier reaches $-1$ and the 2-cycle in turn loses stability.

Here is the pattern that the notes describe. At $r_1 = 3$ the fixed point gives way to a 2-cycle. At $r_2 = 1 + \sqrt6 \approx 3.4495$ (the notes say "around $r = 3.5$") each point of the 2-cycle splits and a 4-cycle appears. Then an 8-cycle, a 16-cycle, a 32-cycle: **period doubling**. The doublings come faster and faster. Let $r_k$ be the parameter value at which the $2^k$-cycle is born, which is the value at which the multiplier of the previous $2^{k-1}$-cycle reaches $-1$ (so $r_1 = 3$ is where the multiplier of the fixed point reaches $-1$). Solving for these values (author's computation, by Newton's method on the pair of equations "cycle point" and "multiplier $= -1$"):

| $k$ | $r_k$ (birth of the $2^k$-cycle) | gap $r_k - r_{k-1}$ | ratio of successive gaps |
|---|---|---|---|
| 1 | 3 | | |
| 2 | 3.449490 | 0.449490 | |
| 3 | 3.544090 | 0.094601 | 4.7514 |
| 4 | 3.564407 | 0.020317 | 4.6563 |
| 5 | 3.568759 | 0.004352 | 4.6682 |

The gaps shrink roughly by a factor of 4.67 each time, so the $r_k$ pile up at a limit $r_\infty \approx 3.5699$. The notes state the limit of the ratio:

$$
\lim_{k\to\infty} \frac{r_k - r_{k-1}}{r_{k+1} - r_k} = 4.6692\ldots ,
$$

the **Feigenbaum constant**, and they add the remarkable fact that "the same value occurs in many 'period doubling' systems", not just this one map.

<!-- visual:i20-2 -->

The interactive figure i20-2 is a laboratory for the map. The left panel is a **cobweb diagram**: the parabola $y = rx(1 - x)$, the diagonal $y = x$, and a staircase path that goes up to the parabola (apply the map), across to the diagonal (make the output the next input), up again, and so on. Fixed points are where the parabola meets the diagonal; a path spiralling inwards to that point is a stable fixed point, a path that settles onto a rectangle is a 2-cycle. The right panel plots $x_n$ against $n$. Start at the default $r = 3.2$ and see the rectangle of the 2-cycle with corners at 0.5130 and 0.7995. Slide $r$ down below 3 and the rectangle collapses onto the fixed point; slide it past 3.4495 and the rectangle splits into a 4-cycle; past 3.57 the staircase never closes up. Watch the readout of the multiplier: each change in behaviour happens exactly when it passes through $-1$.

### Chaos, windows and the pitchfork

Around $r = 3.57$, the notes continue, "the periodic behavior disappears and seemingly random behavior occurs. This is called chaos." Then, at around $r = 3.83$, periodic behaviour returns with cycles of period 3, which in turn double (6, 12, 24, ...) back into chaos; later there are windows of period 5, period 7, and so on, each followed by its own period-doubling cascade. (Beyond the course: the period-3 window opens exactly at $r = 1 + \sqrt8 \approx 3.8284$.)

The notes also mention a theorem: "if there is a point of period 3 then there are points of all orders". (Beyond the course: this is the 1975 theorem of Li and Yorke, titled "Period three implies chaos", a special case of an earlier theorem of Sharkovskii.) The computer does not show these other periodic points because they are unstable: a sequence never settles onto them.

<!-- visual:f20-4 -->

Figure f20-4 is the picture the notes call the "pitchfork", made with the notes' own recipe: for each value of $r$ start at $x_0 = 0.5$, iterate to $x_{500}$ to let transients die out, then plot the 1000 points $(r, x_n)$ for $n = 501$ to 1500. Read it from left to right: a single branch (the stable fixed point), the split into two at $r = 3$, four at 3.449, the cascade that piles up at 3.5699, the cloud of chaos, and the narrow period-3 window near 3.83, where the cloud thins out to three thin branches.

### What "chaos" means: sensitive dependence

"Seemingly random" does not mean the sequence is random: (20.8) is a completely deterministic rule. What it means in practice is **sensitive dependence on initial conditions**. Take $r = 3.9$ and two starting values that differ by one ten-millionth, $x_0 = 0.2$ and $x_0 = 0.2000001$. Computing both sequences (author's computation in double-precision arithmetic):

| $n$ | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| $\lvert x_n - \tilde x_n\rvert$ | 0.0000057 | 0.0038 | 0.234 | 0.552 |

By $n = 30$ the two sequences are unrelated: an error of $10^{-7}$ in the input has grown to an error as large as the values themselves. Since any measurement of a real starting value has some error, long-range prediction is impossible in practice, even though every step is exactly determined.

The extreme case $r = 4$ can be solved exactly, which shows the mechanism with complete clarity (beyond the course). Write $x_n = \sin^2\phi_n$. Then $4x_n(1 - x_n) = 4\sin^2\phi_n\cos^2\phi_n = \sin^2 2\phi_n$, so the map simply doubles the angle: $\phi_{n+1} = 2\phi_n$ and

$$
x_n = \sin^2(2^n\phi_0) .
$$

Check with $x_0 = 0.3$: the recursion gives $x_1 = 4(0.3)(0.7) = 0.84$, $x_2 = 4(0.84)(0.16) = 0.5376$, $x_3 = 0.99434496$, and the formula with $\phi_0 = \arcsin\sqrt{0.3}$ gives the same numbers. An error $\delta$ in $\phi_0$ becomes an error $2^n\delta$ in $\phi_n$; after 30 steps it has been multiplied by more than a billion.

> **Warning: Euler's method can manufacture chaos**
>
> The logistic differential equation has perfectly tame solutions: every positive solution increases or decreases monotonically to the carrying capacity $a/b$ (Chapter 6). The chaos above belongs to the *difference* equation, and appears only when the step size is large: $r = 1 + ah > 3$ means $h > 2/a$. A numerical solution that oscillates or behaves erratically may be telling you about your step size, not your model. Exercise 15 makes this quantitative.

### The forced Duffing equation

Period doubling also happens in mechanical systems. The notes add a cubic term to the spring and drive it periodically:

$$
mx'' + cx' + kx + \beta x^3 = F_0\cos\omega t .
$$

With $k < 0$ it models a mass sitting on top of a thin metal wire, which has two bent rest positions. The notes study

$$
x'' + x' - x + x^3 = F_0\cos t, \qquad\text{that is,}\qquad x' = y, \quad y' = x - x^3 - y + F_0\cos t .
$$

For $F_0 = 0$ the system is autonomous, and the methods of Chapter 19 apply. The critical points satisfy $y = 0$ and $x - x^3 = x(1 - x)(1 + x) = 0$: the points $(0, 0)$ and $(\pm1, 0)$. The Jacobian is $\begin{bmatrix} 0 & 1\\ 1 - 3x^2 & -1\end{bmatrix}$.

- At $(0, 0)$: $\begin{bmatrix} 0 & 1\\ 1 & -1\end{bmatrix}$ has determinant $-1 < 0$: an unstable saddle.
- At $(\pm1, 0)$: $\begin{bmatrix} 0 & 1\\ -2 & -1\end{bmatrix}$ has trace $-1$, determinant 2, discriminant $1 - 8 = -7 < 0$: stable spiral sinks, with eigenvalues $(-1 \pm i\sqrt7)/2$.

This matches the notes' "(0, 0) unstable (saddle); $(\pm1, 0)$ stable (spiral sinks)". The divergence is $-1$, so by Bendixson there are no closed trajectories: every unforced motion settles into one of the two buckled positions.

The notes contrast the forced system with a linear spring. For a linear spring the response to $F_0\cos t$ is a sinusoid of the same frequency, and doubling $F_0$ doubles the response (Chapters 8 and 10). The Duffing oscillator does something very different. The notes integrate from $x(0) = 1$, $x'(0) = 0$ over $0 \le t \le 200$, discard $0 \le t < 100$ as transient, and plot the rest for increasing values of $F_0$; the plots (not reproduced here) show "period doubling to chaos", just like the discrete logistic equation: responses that repeat every $2\pi$, then every $4\pi$, then every $8\pi$, then not at all. In the language of the start of this section, the forcing makes the system three-dimensional ($x$, $y$ and the phase of the forcing), and the planar restrictions no longer apply.

### The Lorenz strange attractor

The last example in the notes is the **Lorenz system**, a genuinely three-dimensional autonomous system

$$
\begin{aligned}
x' &= -sx + sy\\
y' &= -xz + rx - y\\
z' &= xy - bz ,
\end{aligned}
\tag{20.9}
$$

where $s$, $r$, $b$ are positive constants. (Beyond the course: Edward Lorenz derived it in 1963 as a drastically simplified model of convection in the atmosphere, and the classical parameter values, which we use below, are $s = 10$, $r = 28$, $b = 8/3$.)

The critical points can be found exactly. The first equation forces $y = x$. Then the third gives $x^2 = bz$, and the second gives $x(r - 1 - z) = 0$. So either $x = 0$ (and then $y = z = 0$) or $z = r - 1$ and $x = \pm\sqrt{b(r - 1)}$. With the classical values, $b(r - 1) = \tfrac83 \times 27 = 72$, so the critical points are

$$
(0, 0, 0) \quad\text{and}\quad \big(\pm 6\sqrt2,\ \pm 6\sqrt2,\ 27\big) \approx (\pm 8.485,\ \pm 8.485,\ 27) .
$$

Linearizing, the Jacobian at the origin has eigenvalues $-22.83$, $11.83$ and $-2.67$: a saddle in three dimensions. At each of the other two points the eigenvalues are $-13.85$ and $0.094 \pm 10.19i$: the trajectories spiral slowly *away* from them. So every critical point is unstable. Yet the trajectories stay bounded. They cannot settle anywhere, and in three dimensions they are not forced onto a cycle either.

<!-- visual:f20-5 -->

Figure f20-5 is the famous "butterfly", plotted (as in the notes) as $z$ against $x$. The trajectory circles one of the two unstable spirals a few times, then switches unpredictably to the other, back and forth forever, never repeating. Like a limit cycle, the trajectory has a limiting set, a set of points that the trajectory comes arbitrarily close to for arbitrarily large $t$. Because that set is so complicated, the notes say, it is called a **strange attractor**.

There is a lovely connection with Bendixson's criterion (beyond the course). The divergence of the Lorenz field is $\partial x'/\partial x + \partial y'/\partial y + \partial z'/\partial z = -s - 1 - b = -\tfrac{41}{3} \approx -13.67$, a negative constant. Just as in Green's theorem, negative divergence means the flow shrinks volumes: any blob of initial conditions loses volume at the rate $e^{-13.67t}$. The attractor therefore has zero volume, while still being stretched in some directions (the source of sensitive dependence) and folded back. In the plane, Bendixson's criterion turns negative divergence into "no cycles"; in three dimensions, negative divergence and stretching together produce a strange attractor.

## 20.8 Cumulative review: the final exam

### The shape of the final

Session 38 is the last new material of 18.03SC. The course then closes with a final exam, provided on the course site with a practice final and full solutions for both. The final exam covers the whole course, and the formula sheet that comes with it lists exactly what you are *not* expected to memorize: the Exponential Response Formula and the Resonant Response Formula, the formula for solving a defective 2 by 2 system, the properties and a short table of the Laplace transform, the Fourier coefficient formulas and orthogonality integrals, and the Fourier series of the square wave $\operatorname{sq}(t)$. Everything else (methods, classifications, the meaning of each object) you are expected to carry yourself.

The table maps each problem of the course's Final Exam and Practice Final to the chapter of this book where the method is developed.

| Topic | Chapters | Final Exam | Practice Final |
|---|---|---|---|
| Direction fields, isoclines, Euler's method | 2 | 1 | 1 |
| Separable and linear first-order equations, models | 1, 3 | 2(d), 2(e) | 1(e), 6(a) |
| Autonomous equations, phase lines, stability | 6 | 2(a)–(c) | 2 |
| Complex numbers and exponentials | 4 | 3 | 7 |
| Second-order equations, ERF, undetermined coefficients | 7, 8, 9 | 4 | 3, 4 |
| Resonance and frequency response | 10 | 4(c) | 3(c) |
| Fourier series and periodic input | 11 | 5 | 5 |
| Step, delta, generalized derivatives, convolution | 12 | 6 | 6(b), 10 |
| Laplace transform, transfer function, impulse response | 13, 14, 15 | 7 | 7, 8, 9, 10 |
| Eigenvalues, matrix exponential | 16, 18 | 8 | 11 |
| Linear phase portraits and their classification | 17 | 9 | 12 |
| Nonlinear systems and linearization | 19 | 10 | 13, 14 |

Notice what is *not* there: no exam problem asks you to find a limit cycle. Session 38 extends the qualitative ideas of the unit, and its main tools (polar coordinates, divergence, critical points, linearization) are the same ones the final exam tests in Problem 10.

### Problem 10, the capstone

Final Exam Problem 10 is the best single summary of the last third of the course: it combines critical points, the Jacobian, the classification of Chapter 17, the real form of complex exponentials from Chapter 4, and, in part (d), the one-dimensional phase line from the first unit. Here is a problem of the same design, with different numbers.

> **Worked example 20.10: a capstone problem in the style of Final Exam Problem 10**
>
> Consider the nonlinear autonomous system $x' = y - x$, $y' = 8 - x^2 - y^2$.
>
> *(a) Equilibria.* $y - x = 0$ gives $y = x$; then $8 - 2x^2 = 0$ gives $x = \pm2$. The equilibria are $(2, 2)$ and $(-2, -2)$.
>
> *(b) Jacobians.* $J(x, y) = \begin{bmatrix} -1 & 1\\ -2x & -2y\end{bmatrix}$. So $J(2, 2) = \begin{bmatrix} -1 & 1\\ -4 & -4\end{bmatrix}$ and $J(-2, -2) = \begin{bmatrix} -1 & 1\\ 4 & 4\end{bmatrix}$.
>
> *(c) Types.* $J(-2, -2)$ has determinant $-4 - 4 = -8 < 0$: a saddle. $J(2, 2)$ has trace $-5$, determinant $4 + 4 = 8$ and discriminant $25 - 32 = -7 < 0$: a stable spiral, with eigenvalues $\lambda = (-5 \pm i\sqrt7)/2 = -2.5 \pm 1.3229i$. Both are structurally stable types, so the nonlinear system has the same types (Chapter 19). Direction of rotation: at the point $(2, 2) + (\epsilon, 0)$ just to the right of the equilibrium, the linearized velocity is $J(2, 2)\begin{bmatrix}\epsilon\\0\end{bmatrix} = (-1, -4)\,\epsilon$, pointing downwards, so trajectories turn **clockwise**.
>
> *(d) Long-term formula.* Solutions converging to $(2, 2)$ have $x(t) \approx 2 + Ae^{-2.5t}\cos\!\big(\tfrac{\sqrt7}{2}t - \phi\big)$ for large $t$. The constants common to all such solutions are the decay rate $-\tfrac52$ and the frequency $\tfrac{\sqrt7}{2} \approx 1.3229$ (and the limit 2); the amplitude $A$ and phase $\phi$ depend on the particular solution.
>
> *(e) A one-dimensional companion, as in part (d) of the exam.* For $x' = x^3 - 4x^2 + 3x = x(x - 1)(x - 3)$ the equilibria are 0, 1, 3, and $f'(x) = 3x^2 - 8x + 3$ gives $f'(0) = 3$, $f'(1) = -2$, $f'(3) = 6$. Only $x = 1$ is stable, and the linearization $u' = -2u$ gives $x(t) \approx 1 + Ae^{-2t}$ for solutions converging to it.

### Classification by a parameter

Final Exam Problem 9(b) and Practice Final Problem 12 both ask for the values of a parameter that produce each type of phase portrait. The method is always the same: compute trace $T$, determinant $\Delta$ and discriminant $T^2 - 4\Delta$ as functions of the parameter, and read off the regions of the trace-determinant diagram of Chapter 17.

> **Worked example 20.11: one parameter, every portrait**
>
> For $A = \begin{bmatrix} a & 3\\ -3 & 1\end{bmatrix}$: $T = a + 1$, $\Delta = a + 9$, and $T^2 - 4\Delta = a^2 + 2a + 1 - 4a - 36 = a^2 - 2a - 35 = (a - 7)(a + 5)$.
>
> - Saddle: $\Delta < 0$, i.e. $a < -9$.
> - Degenerate: $a = -9$ gives $\Delta = 0$, $T = -8$, eigenvalues $0$ and $-8$: a whole line of non-isolated equilibria, on the boundary between the saddle and the stable node.
> - Stable node: $\Delta > 0$, $T < 0$, $T^2 - 4\Delta > 0$, i.e. $-9 < a < -5$.
> - Stable defective node: $T^2 - 4\Delta = 0$ with $T < 0$, i.e. $a = -5$ (then $A + 2I = \begin{bmatrix} -3 & 3\\ -3 & 3\end{bmatrix} \ne 0$, so $A$ is not a multiple of $I$ and is defective).
> - Stable spiral: $T^2 - 4\Delta < 0$, $T < 0$, i.e. $-5 < a < -1$.
> - Centre: $T = 0$, $\Delta > 0$, i.e. $a = -1$ (then $\Delta = 8$, eigenvalues $\pm 2\sqrt2\,i$).
> - Unstable spiral: $-1 < a < 7$.
> - Unstable defective node: $a = 7$ ($A - 4I = \begin{bmatrix} 3 & 3\\ -3 & -3\end{bmatrix} \ne 0$).
> - Unstable node: $a > 7$.
> - Star: never, since a star needs $A$ to be a multiple of $I$, and the off-diagonal entries are $\pm3$.
>
> Spirals rotate clockwise: $A(1, 0) = (a, -3)$ always has negative second component. Linking back to this chapter: by Theorem 20.2 none of these portraits has a limit cycle; the only closed trajectories occur at $a = -1$, where they fill the plane.

### How to prepare

The practice final and the final have the same structure, so the best preparation is the one the course itself suggests: work the practice final under exam conditions, then compare with the posted solutions line by line. Three habits pay off on every problem of this course.

- **Check a solution by substituting it.** Every answer to a differential equation can be checked by differentiating; it takes a minute and catches most sign errors.
- **Name the tool before computing.** Constant-coefficient linear with exponential input means ERF; periodic input means Fourier series; discontinuous or impulsive input means step and delta functions, convolution or Laplace transform; nonlinear autonomous means critical points and linearization.
- **Draw the picture.** A phase line, a pole diagram, an amplitude response curve, a phase portrait: the course's qualitative pictures let you predict an answer before you compute it, and catch the answer when it is wrong.

The two cumulative exercises at the end of Section 20.9 follow the pattern of Final Exam Problems 4, 7 and 10.

## 20.9 Exercises

1. **(Concept)** For each system, decide whether it has closed trajectories, and if so whether they are limit cycles (stable, unstable or semi-stable): (a) $x' = y$, $y' = -4x$; (b) in polar form, $r' = r(1 - r)^2$, $\theta' = 1$; (c) in polar form, $r' = r(r^2 - 4)$, $\theta' = 2$; (d) $x' = -x + y$, $y' = -x - y$. For (a), explain in one sentence why the closed trajectories are not limit cycles.
2. **(Computation)** A system has polar form $r' = r(4 - r^2)$, $\theta' = -1$. (a) Write it in terms of $x$ and $y$. (b) Find its limit cycle, its stability and its direction of rotation. (c) Solve the radius equation with $r(0) = 1$ using $u = 1/r^2$. Find $r(0.25)$ and the time at which $r = 1.9$.
3. **(Computation)** For the polar system $r' = r\sin(\pi r)$, $\theta' = 1$: (a) find all closed trajectories and classify them; (b) find the Jacobian at the origin and explain why linearization does not decide the type of the origin, then decide it from the radius equation; (c) where does the trajectory starting at radius 2.5 end up? At radius 0.1?
4. **(Computation)** For $x' = y$, $y' = -x - y + x^2 + y^2$: (a) compute the divergence and show that no closed trajectory lies entirely in the half-plane $y < \tfrac12$, or entirely in $y > \tfrac12$; (b) find and classify the critical points; (c) state everything the criteria of this chapter tell you about where a closed trajectory could be.
5. **(Computation)** (Adapted from Example 2 of the notes "Non-Existence of Limit Cycles".) For which values of $a$ does $x' = ax + 2y$, $y' = -5x + y$ have closed trajectories? For that value, find the period and show that the trajectories are the ellipses $5x^2 - 2xy + 2y^2 = c$.
6. **(Computation)** Show that $x' = 2 + \sin(x + y)$, $y' = x^2 - y^2 + xy$ has no closed trajectories. Show first that Bendixson's criterion cannot be applied with $R$ the whole plane.
7. **(Proof)** Let $u$ and $v$ be continuous with continuous derivatives, and suppose $u(x) > 0$ for all $x$. Prove in two ways that $x'' + u(x)x' + v(x) = 0$ has no non-constant periodic solutions: (a) with Bendixson's criterion; (b) with the energy $E = \tfrac12 y^2 + V(x)$, $V(x) = \int_0^x v(t)\,dt$, without Green's theorem.
8. **(Proof)** For the autonomous system (20.1) with continuously differentiable $f$, $g$: (a) prove that if a solution satisfies $\mathbf{x}(t_0 + T) = \mathbf{x}(t_0)$ for some $t_0$ and some $T > 0$, then $\mathbf{x}(t + T) = \mathbf{x}(t)$ for all $t$; (b) prove that two different trajectories cannot cross; (c) explain why (a) fails for $x' = y$, $y' = -x + \cos 3t$.
9. **(Proof)** (Completing the exercises left in the notes "Showing Limit Cycles Exist".) For $x' = -y + x(1 - x^2 - y^2)$, $y' = x + y(1 - x^2 - y^2)$, prove: (a) $(0, 0)$ is the only critical point; (b) the unit circle is the only closed trajectory; (c) it is a stable limit cycle.
10. **(Proof and computation)** Consider $x' = x - y - x^3$, $y' = x + y - y^3$. (a) Show that $xx' + yy' = r^2 - (x^4 + y^4)$ and $xy' - yx' = r^2 + xy(x^2 - y^2)$. (b) Using $x^4 + y^4 = r^4\big(1 - \tfrac12\sin^2 2\theta\big)$ and $xy(x^2 - y^2) = \tfrac14 r^4\sin 4\theta$, show that the field points out of the disc $r < \tfrac12$ on the circle $r = \tfrac12$ and into the disc $r < \tfrac32$ on the circle $r = \tfrac32$. (c) Show there are no critical points with $\tfrac12 \le r \le \tfrac32$. (d) Conclude.
11. **(Application)** Take $a = 3$ in the Van der Pol equation. (a) Classify the origin. (b) Show that the cycle must reach $|x| \ge 1$. (c) Compute the energy rate $E' = a(1 - x^2)y^2$ at the points $(0.5, 2)$ and $(2, 2)$ and interpret the signs. (d) Using the table in Section 20.6, sketch $x(t)$ on the cycle for two periods.
12. **(Computation)** (a) Verify the Levinson–Smith hypotheses for $x'' + (x^2 - 1)x' + x + x^3 = 0$, and find $k$. (b) Which hypothesis fails for $x'' + (1 + x^2)x' + x = 0$? Prove that this equation has no non-constant periodic solutions.
13. **(Derivation; beyond the course)** Consider $x'' - a(1 - x^2/9)x' + x = 0$ with $a > 0$. (a) Use the energy-balance (averaging) argument of Section 20.6 to predict the amplitude of the limit cycle for small $a$. (b) Show that the substitution $x = 3z$ turns the equation into the Van der Pol equation, and deduce the exact amplitude and period for $a = 1$ from the table in Section 20.6. (c) Find $k$ in the Levinson–Smith theorem.
14. **(Computation)** For the logistic map $x_{n+1} = rx_n(1 - x_n)$: (a) for $r = 2.8$, find the non-zero fixed point and its multiplier, and describe how sequences approach it; (b) derive the relations $p + q = (r + 1)/r$ and $pq = (r + 1)/r^2$ for a 2-cycle by adding and subtracting the equations $q = rp(1 - p)$, $p = rq(1 - q)$; (c) for $r = 3.3$ find the 2-cycle and its multiplier, and decide its stability.
15. **(Application)** Euler's method with step $h$ is applied to the logistic equation $dP/dt = 2P - 0.5P^2$. (a) Show that the Euler sequence corresponds to the logistic map with $r = 1 + 2h$, and that its non-zero fixed point is $P = 4$ for every $h$. (b) For which $h$ does the Euler sequence converge to 4? For which $h$ does it converge without overshooting? (c) For $h = 1.25$ the computer shows the Euler values cycling among four numbers. Which numbers (in terms of $P$), given that the long-run values of the logistic map at $r = 3.5$ are 0.8750, 0.3828, 0.8269, 0.5009? (d) What would you expect for $h = 1.4$, and what does this teach about numerical methods?
16. **(Concept)** (a) Explain why a bounded trajectory of a planar autonomous system cannot be chaotic, and why the forced Duffing equation $x'' + x' - x + x^3 = F_0\cos t$ can be. Write the forced equation as an autonomous system in three variables. (b) For the Lorenz system with $s = 10$, $r = 28$, $b = 8/3$, find the critical points and the divergence, and explain what the sign of the divergence says about volumes.
17. **(Cumulative)** (Adapted from Final Exam Problem 10.) For $x' = y - x^2$, $y' = x - 2y$: (a) find the equilibria; (b) find the Jacobian at each and classify; (c) write an approximate formula for solutions near the stable equilibrium, and for large $t$; (d) for the one-dimensional equation $x' = x^3 - x$, write a formula approximating solutions converging to the stable equilibrium.
18. **(Cumulative)** (Adapted from Final Exam Problems 4 and 7.) Let $p(D) = D^2 + 4D + 13$. (a) Find the transfer function and the unit impulse response. (b) Find the sinusoidal solution of $p(D)x = \cos t$, its amplitude and its phase lag. (c) Find one solution of $p(D)x = 13t^2 + 8t + 2$ and the general solution. (d) Find the Laplace transform of the solution of $p(D)x = \sin t$ with rest initial conditions.

### Solutions

> **Solution 20.1**
>
> (a) The function $4x^2 + y^2$ is constant along solutions: its derivative is $8xx' + 2yy' = 8xy + 2y(-4x) = 0$. So the trajectories are the ellipses $4x^2 + y^2 = c$, all closed (the matrix has eigenvalues $\pm 2i$, a centre). None is a limit cycle, because each has other closed trajectories arbitrarily close to it (Theorem 20.2): they are not isolated.
>
> (b) $r' = r(1 - r)^2 \ge 0$, and it is zero only at $r = 0$ and $r = 1$. The circle $r = 1$ is a closed trajectory. Inside ($0 < r < 1$), $r$ increases towards 1; outside ($r > 1$), $r$ increases away from 1. Approached from one side, repelled on the other: a **semi-stable** limit cycle.
>
> (c) $r = 2$ is a closed trajectory. For $0 < r < 2$, $r^2 - 4 < 0$ so $r' < 0$ (moving away from 2 towards 0); for $r > 2$, $r' > 0$ (moving away). An **unstable** limit cycle, traversed counterclockwise at angular speed 2.
>
> (d) The divergence is $-1 - 1 = -2 \ne 0$, so by Bendixson there are no closed trajectories (the matrix has trace $-2$ and determinant 2, a stable spiral).

> **Solution 20.2**
>
> (a) From $x = r\cos\theta$, $y = r\sin\theta$: $x' = r'\cos\theta - r\theta'\sin\theta = (r'/r)x - \theta' y$ and $y' = r'\sin\theta + r\theta'\cos\theta = (r'/r)y + \theta' x$. With $r'/r = 4 - r^2$ and $\theta' = -1$: $x' = y + x(4 - x^2 - y^2)$, $y' = -x + y(4 - x^2 - y^2)$.
>
> (b) $r' = r(4 - r^2) = r(2 - r)(2 + r)$ is positive for $0 < r < 2$ and negative for $r > 2$: the circle $r = 2$ is a **stable** limit cycle. Since $\theta' = -1$, it is traversed **clockwise** with period $2\pi$.
>
> (c) $u = 1/r^2$ gives $u' = -2r'/r^3 = -2(4 - r^2)/r^2 = -8u + 2$. The solution is $u = \tfrac14 + (u_0 - \tfrac14)e^{-8t}$, and $u_0 = 1$, so $u = \tfrac14 + \tfrac34 e^{-8t}$ and $r(t) = \big(\tfrac14 + \tfrac34 e^{-8t}\big)^{-1/2}$. At $t = 0.25$: $e^{-2} = 0.135335$, $u = 0.25 + 0.101501 = 0.351501$, $r = 1.6867$. For $r = 1.9$: $u = 1/3.61 = 0.277008$, so $\tfrac34 e^{-8t} = 0.027008$, $e^{-8t} = 0.036011$, $t = \ln(27.770)/8 = 0.4155$.

> **Solution 20.3**
>
> (a) Closed trajectories are the circles $r = n$, $n = 1, 2, 3, \ldots$, where $\sin(\pi r) = 0$. On $(2k, 2k + 1)$ the sine is positive; on $(2k + 1, 2k + 2)$ it is negative. At an odd $n$, $r$ increases just below $n$ and decreases just above it: **stable**. At an even $n$, $r$ decreases just below and increases just above: **unstable**. So $r = 1, 3, 5, \ldots$ are stable and $r = 2, 4, 6, \ldots$ unstable limit cycles.
>
> (b) Here $h(r) = \sin(\pi r)$, so $h(0) = 0$ and $J(0, 0) = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$, with eigenvalues $\pm i$: a centre, the borderline case in which linearization does not decide the type (Chapter 19). The radius equation decides it: for $0 < r < 1$, $r' = r\sin(\pi r) > 0$, so trajectories spiral outwards. The origin is an unstable spiral (a weak one, since $r' \approx \pi r^2$ near 0).
>
> (c) From $r = 2.5$, $\sin(2.5\pi) = 1 > 0$, so $r$ increases to the stable cycle $r = 3$. From $r = 0.1$, $r$ increases to the stable cycle $r = 1$.

> **Solution 20.4**
>
> (a) $f_x = 0$ and $g_y = -1 + 2y$, so $\operatorname{div}\mathbf{F} = 2y - 1$. In the half-plane $y < \tfrac12$ it is negative, in $y > \tfrac12$ positive. Each half-plane is simply connected, so by Bendixson neither contains a closed trajectory entirely.
>
> (b) $y = 0$ and then $-x + x^2 = 0$: critical points $(0, 0)$ and $(1, 0)$. $J = \begin{bmatrix} 0 & 1\\ -1 + 2x & -1 + 2y\end{bmatrix}$. $J(0, 0) = \begin{bmatrix} 0 & 1\\ -1 & -1\end{bmatrix}$: trace $-1$, determinant 1, discriminant $-3$, a stable spiral. $J(1, 0) = \begin{bmatrix} 0 & 1\\ 1 & -1\end{bmatrix}$: determinant $-1$, a saddle.
>
> (c) Any closed trajectory must cross the line $y = \tfrac12$ (Bendixson) and must enclose at least one critical point (Theorem 20.4), so it must surround $(0, 0)$ or $(1, 0)$ or both while reaching above $y = \tfrac12$. The two criteria do not decide whether such a trajectory exists.

> **Solution 20.5**
>
> The divergence is $a + 1$. If $a \ne -1$, Bendixson rules out closed trajectories. If $a = -1$, the matrix $\begin{bmatrix} -1 & 2\\ -5 & 1\end{bmatrix}$ has trace 0 and determinant $-1 + 10 = 9 > 0$: a centre with eigenvalues $\pm 3i$. So closed trajectories exist exactly for $a = -1$, with period $2\pi/3 \approx 2.094$.
>
> With $Q = 5x^2 - 2xy + 2y^2$, $x' = -x + 2y$, $y' = -5x + y$: $Q' = 10xx' - 2(x'y + xy') + 4yy' = (-10x^2 + 20xy) - 2(2y^2 - 5x^2) + (-20xy + 4y^2) = 0$. So $Q$ is constant along trajectories; since $5 \cdot 2 - 1^2 = 9 > 0$, the curves $Q = c > 0$ are ellipses.

> **Solution 20.6**
>
> $f_x = \cos(x + y)$ and $g_y = x - 2y$, so $\operatorname{div}\mathbf{F} = \cos(x + y) + x - 2y$. At $(0, 0)$ it equals 1; at $(-3, 0)$ it equals $\cos 3 - 3 \approx -3.99$. It takes both signs, so Bendixson does not apply to the whole plane.
>
> But $x' = 2 + \sin(x + y) \ge 2 - 1 = 1$, so $x' \ne 0$ anywhere: no critical points. By Corollary 20.5 with $R$ the whole plane, there are no closed trajectories. (Directly: $x(t)$ increases at rate at least 1, so it never returns to its starting value.)

> **Solution 20.7**
>
> As a system, $x' = y$, $y' = -v(x) - u(x)y$.
>
> (a) $\operatorname{div}\mathbf{F} = 0 + (-u(x)) = -u(x) < 0$ everywhere, continuous on the simply-connected plane. By Bendixson there are no closed trajectories, so no non-constant periodic solutions (Theorem 20.1).
>
> (b) $E' = yy' + v(x)x' = y(-v(x) - u(x)y) + v(x)y = -u(x)y^2 \le 0$. Suppose $\mathbf{x}(t)$ were non-constant with period $T$. Then $E(T) = E(0)$, so $\int_0^T u(x(t))y(t)^2\,dt = 0$. The integrand is continuous and non-negative, so it is identically zero; since $u > 0$, $y(t) = 0$ for all $t$. Then $x' = y = 0$ makes $x$ constant, and $\mathbf{x}$ is constant, a contradiction.

> **Solution 20.8**
>
> (a) Let $\mathbf{z}(t) = \mathbf{x}(t + T)$. By the chain rule and autonomy, $\mathbf{z}' = \mathbf{F}(\mathbf{z})$, so $\mathbf{z}$ is a solution, and $\mathbf{z}(t_0) = \mathbf{x}(t_0 + T) = \mathbf{x}(t_0)$. By uniqueness (applied at time $t_0$), $\mathbf{z} = \mathbf{x}$ for all $t$.
>
> (b) If trajectories of solutions $\mathbf{x}_1$ and $\mathbf{x}_2$ pass through the same point $P$, say $\mathbf{x}_1(t_1) = \mathbf{x}_2(t_2) = P$, then $\mathbf{w}(t) = \mathbf{x}_2(t + t_2 - t_1)$ is a solution (autonomy) with $\mathbf{w}(t_1) = P = \mathbf{x}_1(t_1)$, so $\mathbf{w} = \mathbf{x}_1$ by uniqueness. The two solutions are time shifts of each other and trace the same trajectory. So two different trajectories never meet, let alone cross.
>
> (c) For $y' = -x + \cos 3t$ the shifted function $\mathbf{z}(t) = \mathbf{x}(t + T)$ satisfies $y_z' = -x_z + \cos(3t + 3T)$, a different equation unless $3T$ is a multiple of $2\pi$. So $\mathbf{z}$ need not be a solution of the original system, and uniqueness cannot be applied.

> **Solution 20.9**
>
> (a) By (20.3), $xx' + yy' = r^2(1 - r^2)$ and $xy' - yx' = r^2$. At a critical point $x' = y' = 0$, so the second identity gives $r^2 = 0$: the only critical point is the origin.
>
> (b) In polar form $r' = r(1 - r^2)$, $\theta' = 1$. On a trajectory with $r_0 = 1$, $r$ stays equal to 1 (constant solution, uniqueness): this is the unit circle. On any other non-constant trajectory, $0 < r_0 \ne 1$, $r$ stays in the interval $(0, 1)$ or $(1, \infty)$ where $r'$ has a fixed sign, so $r(t)$ is strictly monotonic. A closed trajectory must return to its starting point, in particular to its starting radius, which is impossible. So the unit circle is the only closed trajectory.
>
> (c) The solution of Worked example 20.1, $r(t) = (1 + Ce^{-2t})^{-1/2}$ with $C = r_0^{-2} - 1$, tends to 1 as $t \to \infty$ for every $r_0 > 0$. So all non-zero trajectories spiral towards the unit circle from both sides: it is a stable limit cycle.

> **Solution 20.10**
>
> (a) $xx' + yy' = x^2 - xy - x^4 + xy + y^2 - y^4 = r^2 - (x^4 + y^4)$. And $xy' - yx' = x^2 + xy - xy^3 - xy + y^2 + x^3y = r^2 + xy(x^2 - y^2)$.
>
> (b) With $x = r\cos\theta$, $y = r\sin\theta$: $x^4 + y^4 = r^4(\cos^4\theta + \sin^4\theta) = r^4\big((\cos^2\theta + \sin^2\theta)^2 - 2\sin^2\theta\cos^2\theta\big) = r^4(1 - \tfrac12\sin^2 2\theta)$, which lies between $\tfrac12 r^4$ and $r^4$. On $r = \tfrac12$: $rr' \ge r^2 - r^4 = \tfrac14 - \tfrac1{16} = \tfrac3{16} > 0$, so the field points outwards. On $r = \tfrac32$: $rr' \le r^2 - \tfrac12 r^4 = \tfrac94 - \tfrac{81}{32} = -\tfrac{9}{32} < 0$, so the field points inwards. Both point into the ring $\tfrac12 \le r \le \tfrac32$.
>
> (c) $xy(x^2 - y^2) = r^4\cos\theta\sin\theta(\cos^2\theta - \sin^2\theta) = r^4\cdot\tfrac12\sin 2\theta\cdot\cos 2\theta = \tfrac14 r^4\sin 4\theta$. So $r^2\theta' \ge r^2 - \tfrac14 r^4 = r^2(1 - \tfrac14 r^2)$. For $r \le \tfrac32$, $1 - \tfrac14 r^2 \ge 1 - \tfrac9{16} = \tfrac7{16} > 0$, so $\theta' > 0$: the field is never zero in the ring.
>
> (d) By the Poincaré–Bendixson theorem, the ring contains a closed trajectory. (Numerically, from $(0.6, 0)$ the solution settles onto a cycle with $1.0695 \le r \le 1.2483$ and period about 6.851; author's computation.)

> **Solution 20.11**
>
> (a) $J(0, 0) = \begin{bmatrix} 0 & 1\\ -1 & 3\end{bmatrix}$, trace 3, determinant 1, discriminant $9 - 4 = 5 > 0$: eigenvalues $(3 \pm \sqrt5)/2 \approx 2.618, 0.382$, both positive, an unstable node.
>
> (b) The divergence is $3(1 - x^2) > 0$ in the simply-connected strip $|x| < 1$; by Bendixson no closed trajectory lies in it, so the cycle must reach $|x| \ge 1$.
>
> (c) At $(0.5, 2)$: $E' = 3(1 - 0.25)(4) = 9 > 0$, energy is being fed in (negative damping). At $(2, 2)$: $E' = 3(1 - 4)(4) = -36 < 0$, energy is being removed (strong positive damping).
>
> (d) From the table: period about 8.859 and amplitude about 2.023. The graph of $x(t)$ is periodic, oscillating between about $-2.02$ and $2.02$, with steep passages (the speed $|y|$ reaches about 5.06) and flatter, rounded tops: already visibly non-sinusoidal.

> **Solution 20.12**
>
> (a) $u(x) = x^2 - 1$ is continuous and even. $v(x) = x + x^3$ is continuous, odd, and $x(1 + x^2) > 0$ for $x > 0$. $V(x) = x^2/2 + x^4/4 \to \infty$. $U(x) = x^3/3 - x = x(x^2 - 3)/3$ is negative on $(0, \sqrt3)$, positive for $x > \sqrt3$, increasing there since $U' = x^2 - 1 > 2$, and tends to infinity. So $k = \sqrt3$: a unique stable limit cycle.
>
> (b) $U(x) = x + x^3/3 > 0$ for all $x > 0$, so hypothesis (d) fails (there is no interval near 0 where $U < 0$). The divergence is $-(1 + x^2) < 0$ everywhere, so by Bendixson (or Exercise 7) there are no non-constant periodic solutions.

> **Solution 20.13**
>
> (a) Energy balance with $x \approx A\cos t$, $y \approx -A\sin t$: $E' = a(1 - x^2/9)y^2$, so we need $\int_0^{2\pi}(1 - \tfrac{A^2}{9}\cos^2 t)A^2\sin^2 t\,dt = A^2(\pi - \tfrac{A^2}{9}\cdot\tfrac{\pi}{4}) = 0$, giving $A^2 = 36$, $A = 6$.
>
> (b) With $x = 3z$: $x' = 3z'$, $x'' = 3z''$, and $1 - x^2/9 = 1 - z^2$. The equation becomes $3z'' - a(1 - z^2)3z' + 3z = 0$; dividing by 3 gives the Van der Pol equation for $z$. So the cycle in $x$ is exactly 3 times the Van der Pol cycle, with the same period. For $a = 1$: amplitude $3 \times 2.009 = 6.026$ (to three decimals, using $2.0086$), period 6.663. The averaging prediction 6 is the small-$a$ limit.
>
> (c) $u(x) = -a(1 - x^2/9)$, $U(x) = -a(x - x^3/27) = a\,x(x^2 - 27)/27$: negative on $(0, \sqrt{27})$ and positive and increasing beyond, so $k = \sqrt{27} = 3\sqrt3 \approx 5.196$, three times the Van der Pol value $\sqrt3$.

> **Solution 20.14**
>
> (a) $x^\ast = 1 - 1/2.8 = 9/14 \approx 0.642857$, with multiplier $2 - 2.8 = -0.8$. Since $|-0.8| < 1$ it is stable; since the multiplier is negative the errors alternate in sign, so the sequence approaches $x^\ast$ by overshooting back and forth, each error about 0.8 times the previous one.
>
> (b) Subtracting $p = rq(1 - q)$ from $q = rp(1 - p)$: $q - p = r(p - q) - r(p^2 - q^2) = r(p - q)\big(1 - (p + q)\big)$. Divide by $p - q \ne 0$: $-1 = r(1 - (p + q))$, so $p + q = 1 + 1/r = (r + 1)/r$. Adding: $p + q = r(p + q) - r(p^2 + q^2)$, so $r(p^2 + q^2) = (r - 1)(p + q)$. With $p^2 + q^2 = (p + q)^2 - 2pq$: $2pq = (p + q)^2 - \tfrac{r - 1}{r}(p + q) = \tfrac{r + 1}{r}\cdot\tfrac{(r + 1) - (r - 1)}{r} = \tfrac{2(r + 1)}{r^2}$, so $pq = (r + 1)/r^2$. Thus $p$, $q$ are the roots of $r^2z^2 - r(r + 1)z + (r + 1) = 0$.
>
> (c) For $r = 3.3$: $\sqrt{(4.3)(0.3)} = \sqrt{1.29} = 1.135782$, so $p = (4.3 + 1.135782)/6.6 = 0.823603$ and $q = (4.3 - 1.135782)/6.6 = 0.479427$. Check: $3.3 \times 0.479427 \times 0.520573 = 0.82360$. Multiplier $-r^2 + 2r + 4 = -10.89 + 6.6 + 4 = -0.29$: stable, since $3 < 3.3 < 1 + \sqrt6$.

> **Solution 20.15**
>
> (a) Here $a = 2$, $b = 0.5$. Euler gives $P_{n+1} = (1 + 2h)P_n - 0.5h P_n^2$, so $r = 1 + 2h$, $s = 0.5h$, and $x_n = (s/r)P_n$ satisfies $x_{n+1} = rx_n(1 - x_n)$ (Section 20.7). The fixed point $x^\ast = 1 - 1/r$ corresponds to $P = (r/s)(1 - 1/r) = (r - 1)/s = 2h/(0.5h) = 4$, for every $h$. For example $h = 0.1$: $r = 1.2$, $x^\ast = 1/6$, $P = (1.2/0.05)(1/6) = 4$.
>
> (b) Stable iff $1 < r < 3$, i.e. $0 < h < 1$. The multiplier is $2 - r = 1 - 2h$; the approach is monotone when it is non-negative, $h \le \tfrac12$, and oscillating for $\tfrac12 < h < 1$.
>
> (c) $h = 1.25$ gives $r = 3.5$ and $s = 0.625$, so $P = (r/s)x = 5.6x$: the Euler values cycle through $5.6 \times (0.8750, 0.3828, 0.8269, 0.5009) = (4.900, 2.144, 4.631, 2.805)$, a 4-cycle (consistent with $r_2 = 3.4495 < 3.5 < r_3 = 3.5441$), while the true solution simply tends to 4.
>
> (d) $h = 1.4$ gives $r = 3.8$, in the chaotic range beyond 3.5699 and below the period-3 window at 3.8284: the Euler values jump around erratically (beyond the course: the average of $\ln|F'(x_n)|$, the Lyapunov exponent, is about 0.43 > 0, confirming exponential separation of nearby sequences). The lesson: a numerical method with too large a step can produce oscillation or chaos that the differential equation does not have.

> **Solution 20.16**
>
> (a) By the Poincaré–Bendixson reasoning (Section 20.5), a bounded trajectory of a planar autonomous system approaches a critical point or a closed trajectory (or a loop of them): its long-run behaviour is rest or periodic repetition, never chaos. The forced Duffing equation is not autonomous. With $z = t$ it becomes $x' = y$, $y' = x - x^3 - y + F_0\cos z$, $z' = 1$, an autonomous system in three variables (or, since $\cos z$ has period $2\pi$, on a solid torus), where the planar argument no longer applies.
>
> (b) Critical points: $y = x$, $x^2 = bz$, $x(r - 1 - z) = 0$, giving $(0, 0, 0)$ and $(\pm\sqrt{72}, \pm\sqrt{72}, 27) = (\pm 6\sqrt2, \pm 6\sqrt2, 27) \approx (\pm 8.485, \pm 8.485, 27)$. Divergence $-10 - 1 - \tfrac83 = -\tfrac{41}{3} \approx -13.67$. Negative divergence means the flow contracts volume: a region of initial conditions has volume multiplied by $e^{-41t/3}$ after time $t$, so the attractor has zero volume.

> **Solution 20.17**
>
> (a) $x = 2y$ from the second equation; then $y - 4y^2 = 0$, so $y = 0$ or $y = \tfrac14$: equilibria $(0, 0)$ and $(\tfrac12, \tfrac14)$.
>
> (b) $J = \begin{bmatrix} -2x & 1\\ 1 & -2\end{bmatrix}$. $J(0, 0) = \begin{bmatrix} 0 & 1\\ 1 & -2\end{bmatrix}$, determinant $-1$: a saddle (eigenvalues $-1 \pm \sqrt2$). $J(\tfrac12, \tfrac14) = \begin{bmatrix} -1 & 1\\ 1 & -2\end{bmatrix}$: trace $-3$, determinant 1, discriminant $9 - 4 = 5 > 0$: a stable node, eigenvalues $\lambda_{1,2} = (-3 \pm \sqrt5)/2 \approx -0.382, -2.618$.
>
> (c) Eigenvectors from the first row $(-1 - \lambda)v_1 + v_2 = 0$: $\mathbf{v} = (1, 1 + \lambda)$, i.e. $\mathbf{v}_1 = (1, 0.618)$ and $\mathbf{v}_2 = (1, -1.618)$. Near the node, $(x, y) \approx (\tfrac12, \tfrac14) + c_1e^{-0.382t}(1, 0.618) + c_2e^{-2.618t}(1, -1.618)$. For large $t$ the slow term dominates: $x(t) \approx \tfrac12 + c_1e^{-0.382t}$ (when $c_1 \ne 0$), with trajectories entering tangent to $\mathbf{v}_1$.
>
> (d) $f(x) = x^3 - x$ has equilibria $-1, 0, 1$ and $f'(x) = 3x^2 - 1$: $f'(0) = -1$ (stable), $f'(\pm1) = 2$ (unstable). Near 0, $u' = -u$, so $x(t) \approx Ae^{-t}$.

> **Solution 20.18**
>
> (a) $W(s) = 1/p(s) = 1/(s^2 + 4s + 13) = 1/((s + 2)^2 + 9)$. Since $\mathcal{L}[e^{-2t}\sin 3t] = 3/((s + 2)^2 + 9)$, the unit impulse response is $w(t) = \tfrac13 e^{-2t}\sin 3t$ for $t > 0$ (and 0 for $t < 0$).
>
> (b) $p(i) = -1 + 4i + 13 = 12 + 4i$. By the ERF, $x_p = \operatorname{Re}\big(e^{it}/(12 + 4i)\big) = \operatorname{Re}\big(e^{it}(12 - 4i)\big)/160 = (12\cos t + 4\sin t)/160 = (3\cos t + \sin t)/40$. Amplitude $1/|12 + 4i| = 1/\sqrt{160} \approx 0.0791$; phase lag $\phi = \arg(12 + 4i) = \arctan(1/3) \approx 0.3218$, so $x_p = \tfrac{1}{\sqrt{160}}\cos(t - 0.3218)$.
>
> (c) Try $x = t^2$: $x'' + 4x' + 13x = 2 + 8t + 13t^2$. So $x_p = t^2$, and the general solution is $x = t^2 + e^{-2t}(c_1\cos 3t + c_2\sin 3t)$ (characteristic roots $-2 \pm 3i$).
>
> (d) With rest initial conditions $\mathcal{L}[x''+4x'+13x] = (s^2 + 4s + 13)X$, and $\mathcal{L}[\sin t] = 1/(s^2 + 1)$, so $X(s) = \dfrac{1}{(s^2 + 1)(s^2 + 4s + 13)}$.

## 20.10 Summary

Linear systems can oscillate, but only in families: a centre has closed trajectories of every size, and none of them is special. Real self-sustained oscillators (a breathing rhythm, a vacuum-tube circuit, a heartbeat) have one preferred oscillation that the system returns to after a disturbance. In the phase plane that is a stable limit cycle, an isolated closed trajectory that nearby trajectories spiral towards, and it can only occur in nonlinear systems.

Because closed trajectories are global objects, linearization cannot see them. The course gives three global tools instead. Two of them prove non-existence in simply-connected regions: Bendixson's criterion (a closed trajectory has zero flux, so by Green's theorem the divergence cannot have one strict sign inside it) and the critical-point criterion (a closed trajectory must surround a critical point). The third, the Poincaré–Bendixson theorem, proves existence: a ring between two closed curves on which the field points inwards, with no critical points inside the ring, traps a closed trajectory. The Levinson–Smith theorem packages this reasoning for Liénard equations, and shows that the Van der Pol equation has exactly one, stable, limit cycle for every $a > 0$.

The planar picture is simple because trajectories in the plane cannot cross. Leaving the plane (by discrete steps, periodic forcing or a third variable) opens the door to chaos: period-doubling cascades governed by the Feigenbaum constant, sensitive dependence on initial conditions, and strange attractors such as Lorenz's butterfly.

- A closed trajectory is the same as a non-constant periodic solution (autonomy plus uniqueness); it is a simple curve.
- Limit cycle: an isolated closed trajectory; stable, unstable or semi-stable. Linear systems never have them.
- For $x' = -y + xh(r)$, $y' = x + yh(r)$: $r' = rh(r)$, $\theta' = 1$; cycles at the positive zeros of $h$, classified by the phase line. In general, $rr' = xx' + yy'$ and $r^2\theta' = xy' - yx'$.
- Bendixson: $f_x + g_y \ne 0$ on a simply-connected $R$ implies no closed trajectory in $R$. Proof: flux along a trajectory is zero, Green's theorem makes it non-zero.
- Critical-point criterion: a closed trajectory encloses a critical point; so a simply-connected region with no critical points contains no closed trajectory.
- Poincaré–Bendixson: field pointing into a critical-point-free ring on both boundaries implies a closed trajectory in the ring. Check the sign of $xf + yg$ on circles.
- Van der Pol $x'' - a(1 - x^2)x' + x = 0$: energy is gained for $|x| < 1$ and lost for $|x| > 1$; unique stable limit cycle; amplitude near 2.
- Logistic map $x_{n+1} = rx_n(1 - x_n)$: fixed point $1 - 1/r$ stable for $1 < r < 3$; period doubling at $3$, $1 + \sqrt6$, $3.5441, \ldots$, ratios tending to $4.6692$; chaos beyond about $3.57$.
- Chaos needs at least three dimensions in continuous time (or forcing, or discrete steps).

## Sources

All course materials are from MIT OpenCourseWare, 18.03SC Differential Equations, Fall 2011, Arthur Mattuck, Haynes Miller, Jeremy Orloff and John Lewis: [course home page](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/).

- Unit IV, Session 38, "Limitations of the Linear: Limit Cycles and Chaos": the course page and the session Introduction.
- Session 38 notes "Limit Cycles" (closed trajectories, periodic solutions, the definition and classification of limit cycles): Section 20.2.
- Session 38 notes "Non-Existence of Limit Cycles" (Bendixson's criterion with its Green's-theorem proof, the critical-point criterion, Example 2 on linear systems): Sections 20.3 and 20.4, Worked example 20.4, Exercise 5.
- Session 38 notes "Showing Limit Cycles Exist" (the Poincaré–Bendixson theorem, its intuitive justification, Example 1 with circles of radius 2 and 1/2): Sections 20.2 and 20.5, Worked example 20.1, Figure f20-3, Exercise 9.
- Session 38 notes "The Van der Pol Equation" (Liénard equation, Levinson–Smith theorem, Van der Pol equation and its interpretation): Section 20.6.
- Session 38 notes "Chaos" (discrete logistic equation from Euler's method, the bifurcation diagram recipe and its values at $r = 1.5$, $3.1$, period doubling, period-3 windows, the Feigenbaum constant, the forced Duffing equation, the Lorenz system and strange attractor): Section 20.7, Worked example 20.9, Figures f20-4 and f20-5. The notes' Duffing plots are image-only in the course corpus and are described, not reproduced.
- Lecture 32 of 18.03 (Mattuck; the transcript in the course corpus is labelled as the 2006 series): closed trajectories and limit cycles, the breathing example, the existence and non-existence problems, the proof of Bendixson's criterion, the critical-point criterion used by contraposition, and the history of the problem of limit cycles of quadratic systems.
- Final Exam, Final Exam Solutions, Practice Final Exam and Practice Final Exam Solutions (course page "Final Exam"): the topic map and formula sheet in Section 20.8; Worked examples 20.10 and 20.11 and Exercises 17 and 18 are adapted from Final Exam Problems 10, 9(b), 4 and 7, with new numbers.

Supplementary material beyond the course, marked "beyond the course" in the text: the winding-number sketch of the critical-point criterion (relying on Hopf's theorem on turning tangents); the averaging estimate of the Van der Pol amplitude and the relaxation-oscillation period $(3 - 2\ln 2)a$; the exact solution of the logistic map at $r = 4$; the period-3 window at $1 + \sqrt8$; T.-Y. Li and J. A. Yorke, "Period three implies chaos", American Mathematical Monthly 82 (1975); E. N. Lorenz, "Deterministic nonperiodic flow", Journal of the Atmospheric Sciences 20 (1963), for the classical parameter values $s = 10$, $r = 28$, $b = 8/3$; B. van der Pol and J. van der Mark, "The heartbeat considered as a relaxation oscillation" (1928); Hilbert's sixteenth problem (1900). All numerical tables (Van der Pol periods and amplitudes, logistic bifurcation values, sensitivity data, the cycle of Exercise 10) are the author's computations and are recomputed by the chapter's verification script.
