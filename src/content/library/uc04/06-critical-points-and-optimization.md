## 6.1 The lowest point of a landscape you cannot see

A packaging engineer must design an open-top crate that holds 16 litres. The bottom and the two side panels are made of double-thickness board, the front and back of single board, and board costs money. The crate has a length, a width and a height, and changing any one of them changes the amount of board used. A biologist has measured four pairs of numbers and wants the straight line that "best" describes them; the line has a slope and an intercept, and every choice of the two gives a different total error. A chemist adjusting a temperature and a pressure wants the largest yield.

All three are the same mathematical problem: a quantity depends on **several** variables, and we want the values of the variables that make it as small or as large as possible. In single-variable calculus you solved such problems by setting the derivative equal to zero and then checking the sign of the second derivative. Lecture 9 of 18.02 opens the topic with exactly this observation: in a real job the cost or profit you must optimize will depend on several variables, and the method has to cope with that.

The single-variable recipe has two steps, and this chapter rebuilds both in two dimensions.

- **Find the candidates.** For $f(x)$ these are the points where $f'(x) = 0$. For $f(x, y)$ they will be the points where *both* partial derivatives vanish, the **critical points** (Section 6.2).
- **Decide what each candidate is.** For $f(x)$, $f''(x_0) > 0$ means a local minimum and $f''(x_0) < 0$ a local maximum. For $f(x, y)$ there are three second derivatives and a new kind of critical point, the **saddle point**, that has no counterpart on a line. Sections 6.3 to 6.5 work out the **second derivative test**, first for quadratic functions by completing the square, then for general functions through the quadratic approximation.

Two further ideas complete the toolkit. A local minimum need not be the smallest value overall: the true extremes may sit on the edge of the region or appear only "at infinity", and Section 6.6 shows how to check. Section 6.7 applies everything to design problems such as the crate. Finally, Sections 6.8 and 6.9 treat the biologist's question, the method of **least squares**, which the course presents as "a nice application of min, max problems that maybe you don't think of as a min, max problem" (Lecture 9). Section 6.10 restates the second derivative test with a matrix, the form in which it generalizes to many variables.

Throughout, the notation of Chapter 5 is in force: $f_x = \partial f/\partial x$ is the partial derivative with respect to $x$ with $y$ held fixed, $f_y$ the one with respect to $y$, and $f_{xx}$, $f_{xy}$, $f_{yy}$ the second partial derivatives.

## 6.2 Critical points

### Why both partial derivatives must vanish

Suppose $f(x, y)$ has a local maximum at $(x_0, y_0)$: no nearby point gives a larger value. Freeze $y$ at $y_0$ and walk only in the $x$ direction. The values you meet are those of the one-variable function

$$
g(x) = f(x, y_0).
$$

Since $f(x_0, y_0)$ beats every nearby value of $f$, it certainly beats every nearby value of $g$, so $g$ has a local maximum at $x_0$. By single-variable calculus (Fermat's theorem), $g'(x_0) = 0$. But $g'(x_0)$ is by definition the partial derivative $f_x(x_0, y_0)$: differentiating in $x$ with $y$ held at $y_0$ is exactly what $f_x$ means. So $f_x(x_0, y_0) = 0$.

Lecture 9 makes the point that this is not yet enough. If $f_x = 0$ but $f_y \neq 0$, then moving in the $y$ direction would still raise or lower the value, so the point is a maximum only within the slice $y = y_0$, not a true maximum. Repeating the argument with $x$ frozen, $h(y) = f(x_0, y)$ has a local maximum at $y_0$, so $f_y(x_0, y_0) = 0$ as well. The same reasoning works word for word for a minimum.

> **Theorem 6.1 (extrema occur at critical points)**
>
> If $f(x, y)$ has a local maximum or a local minimum at a point $(x_0, y_0)$ inside its domain, and both partial derivatives exist there, then $f_x(x_0, y_0) = 0$ and $f_y(x_0, y_0) = 0$.

The words "inside its domain" matter. The slice argument needs room to walk a little in both directions along each axis. At a point on the edge of a region you may only be able to walk one way, and the one-variable Fermat theorem does not apply. Section 6.6 deals with edges.

### The definition

> **Definition (critical point)**
>
> A point $(x_0, y_0)$ is a **critical point** of $f(x, y)$ if $f_x(x_0, y_0) = 0$ and $f_y(x_0, y_0) = 0$. For a function of $n$ variables, a critical point is a point where all $n$ first partial derivatives are zero at the same time.

Theorem 6.1 says: interior local extrema (of a function with partial derivatives) are critical points. The converse is false, and most of this chapter is about the critical points that are not extrema.

### The tangent-plane picture

Chapter 5 found the tangent plane to the graph $z = f(x, y)$ at the point where $x = x_0$, $y = y_0$, $z = z_0 = f(x_0, y_0)$:

$$
z = z_0 + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0).
$$

A plane is horizontal exactly when its equation reads $z = \text{constant}$, that is, when the coefficients of $x - x_0$ and $y - y_0$ are both zero. So **at a critical point the tangent plane is horizontal**, and conversely. This is the picture in the course notes on critical points (Orloff): at the top of a hill and at the bottom of a bowl the tangent plane lies flat.

The approximation formula of Chapter 5 says the same thing in numbers:

$$
\Delta f \approx f_x\,\Delta x + f_y\,\Delta y .
$$

At a critical point both coefficients vanish, so to first order the function does not change at all when you step away. Any change is of second order, quadratic in $\Delta x$ and $\Delta y$, and the second-order terms are what will decide the type of the point.

### Solving the two equations

Finding critical points means solving two equations in two unknowns,

$$
f_x(x, y) = 0, \qquad f_y(x, y) = 0,
$$

simultaneously. For polynomials of degree two these are linear equations; for anything else they are usually nonlinear, and you must be systematic. Two rules prevent most errors.

- **Keep two equations.** Auroux warns in Lecture 9 that you may simplify by adding or subtracting the equations, but you must always end up with two equations again. Replacing the pair by their sum alone throws information away and produces false "solutions".
- **Never divide by something that might be zero.** If an equation factors as $x \cdot (\ldots) = 0$, split into the case $x = 0$ and the case $(\ldots) = 0$ and follow each case to the end. Dividing by $x$ silently loses the case $x = 0$.

> **Worked example 6.1: a quadratic with one critical point**
>
> Find the critical points of $f(x, y) = x^2 + 2xy + 2y^2 - 4x - 2y$.
>
> The partial derivatives are $f_x = 2x + 2y - 4$ (treat $y$ as a constant: $2xy$ differentiates to $2y$ and $2y^2 - 2y$ to $0$) and $f_y = 2x + 4y - 2$.
>
> Set both to zero: $2x + 2y = 4$ and $2x + 4y = 2$. Subtracting the first from the second gives $2y = -2$, so $y = -1$. Going back to the first equation (we keep two equations), $2x - 2 = 4$, so $x = 3$. The only critical point is $(3, -1)$, where $f(3, -1) = 9 - 6 + 2 - 12 + 2 = -5$.
>
> What kind of point is it? As Auroux does in Lecture 9 with a similar function, complete the square. Write $u = x + y$, so $x^2 + 2xy + 2y^2 = (x + y)^2 + y^2 = u^2 + y^2$ and $-4x - 2y = -4(x + y) + 2y = -4u + 2y$. Then $f = u^2 - 4u + y^2 + 2y = (u - 2)^2 + (y + 1)^2 - 5$, that is,
>
> $f(x, y) = (x + y - 2)^2 + (y + 1)^2 - 5.$
>
> Both squares are at least 0, so $f \geq -5$ everywhere, with equality exactly when $y = -1$ and $x + y = 2$, i.e. at $(3, -1)$. The critical point is the minimum, and not only a local one: no point anywhere gives a smaller value. Check: $f(0, 0) = 0$ and the formula gives $(0 - 2)^2 + 1^2 - 5 = 0$.

Completing the square worked beautifully here, but, as Auroux admits after his own example, the function was chosen so that it would. Section 6.4 turns the trick into a general method, and Section 6.5 replaces it by a test that needs only derivatives.

> **Worked example 6.2: a cubic with two critical points**
>
> Find the critical points of $f(x, y) = x^3 + y^3 - 6xy$.
>
> $f_x = 3x^2 - 6y$ and $f_y = 3y^2 - 6x$. The first equation gives $y = x^2/2$. Substituting into the second: $3x^4/4 - 6x = 0$. Multiply by $4/3$: $x^4 - 8x = 0$, so $x(x^3 - 8) = 0$. Do not divide by $x$; split into cases.
>
> Case $x = 0$: then $y = 0$. Case $x^3 = 8$: the only real cube root is $x = 2$, and then $y = 4/2 = 2$.
>
> Check both in the second equation: at $(0, 0)$, $0 - 0 = 0$; at $(2, 2)$, $12 - 12 = 0$. The critical points are $(0, 0)$, with $f = 0$, and $(2, 2)$, with $f = 8 + 8 - 24 = -8$.

We do not yet know what kind of points these are. The contour plot in Section 6.3 will suggest the answer, and the second derivative test in Section 6.5 will confirm it.

> **Warning: points where the derivatives do not exist**
>
> The definition of a critical point uses the partial derivatives, so it is silent about points where they do not exist. The cone $f(x, y) = \sqrt{x^2 + y^2}$ has its minimum at the origin, yet $f_x$ does not exist there (the slice $f(x, 0) = |x|$ has a corner). The course works with functions whose partial derivatives exist and are continuous; when that fails, such points must be added to the list of candidates by hand. This remark goes beyond the course's own presentation.

## 6.3 Minima, maxima and saddle points

### Local and global

The words need precise meanings.

> **Definition (local and global extrema)**
>
> $f$ has a **local minimum** at $(x_0, y_0)$ if $f(x, y) \geq f(x_0, y_0)$ for every point $(x, y)$ of the domain in some disc centred at $(x_0, y_0)$; a **local maximum** if $f(x, y) \leq f(x_0, y_0)$ there. It has a **global** (or absolute) minimum or maximum at $(x_0, y_0)$ if the inequality holds for *every* point of the domain, not just the nearby ones.

The Mattuck notes call local extrema "relative" maxima and minima; the meaning is the same. Every global extremum is a local one, but not conversely: a valley may have a deeper valley elsewhere.

### Three model critical points

The course notes on critical points (Orloff) study three functions whose only critical point is the origin. We use the same three shapes.

1. **A bowl.** $z = x^2 + y^2$. Here $z_x = 2x$ and $z_y = 2y$, both zero only at $(0, 0)$, where $z = 0$. Since $x^2 + y^2 \geq 0$, the origin is the minimum. The level curves $x^2 + y^2 = c$ are circles that shrink to the point as $c$ decreases to $0$.
2. **A dome.** $z = 4 - x^2 - y^2$. Here $z_x = -2x$, $z_y = -2y$; again only $(0, 0)$, where $z = 4$, and since $4 - (x^2 + y^2) \leq 4$ it is the maximum. The level curves are again circles; on a contour plot a dome and a bowl look identical, and only the labels on the curves (values decreasing or increasing towards the centre) tell them apart. Auroux makes exactly this point in Lecture 10.
3. **A saddle.** $z = x^2 - y^2$. Here $z_x = 2x$, $z_y = -2y$; again only $(0, 0)$, where $z = 0$. But along the $x$-axis $z = x^2 > 0$ for $x \neq 0$, while along the $y$-axis $z = -y^2 < 0$ for $y \neq 0$. Arbitrarily close to the origin there are points above and points below the value $0$, so the origin is neither a maximum nor a minimum.

The figure shows the three graphs above their contour plots. Look at the level curve through the critical point in each case. For the bowl and the dome it is a single point. For the saddle it is the pair of lines $y = x$ and $y = -x$ (where $x^2 - y^2 = 0$), which cross at the critical point; the other level curves are hyperbolas that turn away from the crossing.

<!-- visual:f6-1 -->

> **Definition (saddle point)**
>
> A critical point $(x_0, y_0)$ is a **saddle point** if every disc around it contains points where $f > f(x_0, y_0)$ and points where $f < f(x_0, y_0)$. Equivalently, near the point the graph lies partly above and partly below its horizontal tangent plane.

The name comes from the shape of a horse's saddle: it curves up from front to back and down from side to side. Mattuck's notes also compare it with the region around the highest point of a mountain pass. The hiker crossing the pass is at the highest point of the path but at the lowest point of the ridge.

Auroux describes the contour-plot signature in Lecture 10: near a saddle the level curve through the point "makes a figure eight. It crosses itself". Near a maximum or minimum the level curves are small closed loops shrinking down to the point.

> **Key idea: what a critical point can be**
>
> At a critical point the tangent plane is horizontal. The point can be a local minimum (the graph stays above the plane nearby), a local maximum (the graph stays below), a saddle (the graph is above in some directions and below in others), or something degenerate that needs closer study (Section 6.5).

### An analogy, and where it breaks

Imagine walking in thick fog across hilly country. You can feel only the slope under your feet. A level spot might be a summit, the bottom of a hollow, or the middle of a pass: from the slope alone (first derivatives) you cannot tell, but by feeling how the ground curves away in different directions (second derivatives) you can. That is what Sections 6.4 and 6.5 do.

The analogy breaks in two ways. Real ground is rarely exactly level, while a critical point is an exact condition. More importantly, the analogy suggests there are only three possibilities. There are more: the ground can be flat along a whole line (the floor of a perfectly flat valley), or curve in a way the second derivatives do not see at all. Those *degenerate* cases are exactly where the second derivative test fails.

### Reading the cubic of Worked example 6.2

The contour plot of $f(x, y) = x^3 + y^3 - 6xy$ shows both behaviours. The level curve $f = 0$ is the curve $x^3 + y^3 = 6xy$, which passes through the origin twice, crossing itself there: the figure-eight signature of a saddle. Around $(2, 2)$ the level curves $f = -7$, $f = -7.9$ are small closed loops around the point, where the value is $-8$: the signature of a minimum. The figure marks both critical points.

<!-- visual:f6-2 -->

A contour plot is good evidence but not proof. We still need a test that decides the type from formulas.

## 6.4 Quadratic functions and completing the square

### Why quadratics come first

At a critical point the first-order change $f_x\,\Delta x + f_y\,\Delta y$ is zero, so what decides the type of the point is the next term of the Taylor expansion, which is quadratic in $\Delta x$ and $\Delta y$. Lecture 10 therefore begins with the simplest functions whose shape near the origin is entirely quadratic:

$$
w = a x^2 + b x y + c y^2 ,
$$

where $a$, $b$, $c$ are constants. (A function of this form, with only second-degree terms, is called a **quadratic form**.) Its partial derivatives are $w_x = 2ax + by$ and $w_y = bx + 2cy$, both zero at the origin, so the origin is a critical point with value $w = 0$. The question is simply: does $w$ stay positive, stay negative, or take both signs near the origin? And because $w(tx, ty) = t^2 w(x, y)$, what happens near the origin is what happens everywhere: the sign of $w$ depends only on the *direction* in which you move away.

### Completing the square

Suppose first that $a \neq 0$. Factor out $a$ from the terms containing $x$:

$$
w = a\left(x^2 + \frac{b}{a}\,x y\right) + c y^2 .
$$

The bracket is the beginning of a perfect square. Since $(x + k y)^2 = x^2 + 2k\,xy + k^2 y^2$, we need $2k = b/a$, i.e. $k = b/(2a)$:

$$
\left(x + \frac{b}{2a}\,y\right)^2 = x^2 + \frac{b}{a}\,x y + \frac{b^2}{4a^2}\,y^2 .
$$

The square contains an extra $\frac{b^2}{4a^2}y^2$ that the bracket did not have. Multiplied by $a$, that extra term is $\frac{b^2}{4a}y^2$, so we must subtract it again:

$$
w = a\left(x + \frac{b}{2a}\,y\right)^2 + \left(c - \frac{b^2}{4a}\right) y^2 .
$$

Check by expanding: $a\left(x^2 + \frac{b}{a}xy + \frac{b^2}{4a^2}y^2\right) = ax^2 + bxy + \frac{b^2}{4a}y^2$, and adding $cy^2 - \frac{b^2}{4a}y^2$ leaves $ax^2 + bxy + cy^2$. Auroux, who does this computation on the board in Lecture 10, says frankly that there is "no substitute" for expanding it yourself, and he is right.

To clear the fractions, put everything over $4a$:

$$
w = \frac{1}{4a}\Big[(2ax + by)^2 + (4ac - b^2)\,y^2\Big].
$$

(Expand: $\frac{1}{4a}(2ax + by)^2 = \frac{4a^2}{4a}\left(x + \frac{b}{2a}y\right)^2 = a\left(x + \frac{b}{2a}y\right)^2$, and $\frac{4ac - b^2}{4a} = c - \frac{b^2}{4a}$.) Inside the bracket we now have a square plus a number times another square. Everything depends on the sign of that number, $4ac - b^2$.

### The three cases

**Case $4ac - b^2 < 0$.** The bracket is a square minus a positive multiple of $y^2$: a *difference* of squares. Take a direction with $y = 0$, $x \neq 0$: the bracket equals $(2ax)^2 > 0$. Take the direction in which $2ax + by = 0$ with $y \neq 0$ (for instance $y = 2a$, $x = -b$): the bracket equals $(4ac - b^2)y^2 < 0$. So the bracket takes both signs, and so does $w$, whatever the sign of $a$. The origin is a **saddle point**.

**Case $4ac - b^2 > 0$.** The bracket is a *sum* of a square and a positive multiple of a square, so it is $\geq 0$, and it equals $0$ only when $y = 0$ and $2ax + by = 0$, which forces $x = 0$ too. Away from the origin the bracket is strictly positive, and $w$ has the sign of $\frac{1}{4a}$, the sign of $a$. If $a > 0$, $w > 0$ away from the origin: a **minimum**. If $a < 0$, $w < 0$ away from the origin: a **maximum**.

**Case $4ac - b^2 = 0$.** The second square disappears and $w = a\left(x + \frac{b}{2a}y\right)^2$ is a single square. It is zero along the whole line $x = -\frac{b}{2a}y$ and has the sign of $a$ elsewhere. Auroux's example is $w = x^2$, whose graph is "a valley whose bottom is completely flat": every point of the $y$-axis is a critical point. Such a critical point is called **degenerate**, because there is a direction in which nothing happens.

**The case $a = 0$.** We divided by $a$, so this case needs a separate look. If $a = 0$ but $c \neq 0$, exchange the roles of $x$ and $y$: the same computation with $c$ in place of $a$ gives $w = \frac{1}{4c}\big[(2cy + bx)^2 + (4ac - b^2)x^2\big]$, and the three cases read the same way, with the sign of $c$ deciding between minimum and maximum. If $a = c = 0$, then $w = bxy$; if $b \neq 0$ this is a saddle (along $y = x$, $w = bx^2$; along $y = -x$, $w = -bx^2$), and indeed $4ac - b^2 = -b^2 < 0$. Exercise 7 asks you to write this out.

> **Theorem 6.2 (classification of quadratic forms)**
>
> Let $w = ax^2 + bxy + cy^2$, not all coefficients zero. At the critical point $(0, 0)$:
>
> If $4ac - b^2 > 0$ and $a > 0$ (equivalently $c > 0$), the origin is a minimum: $w > 0$ at every other point.
>
> If $4ac - b^2 > 0$ and $a < 0$ (equivalently $c < 0$), the origin is a maximum: $w < 0$ at every other point.
>
> If $4ac - b^2 < 0$, the origin is a saddle point: $w$ takes both signs in every disc around it.
>
> If $4ac - b^2 = 0$, the origin is a degenerate critical point: $w$ vanishes along a whole line through the origin.

Why "$a > 0$, equivalently $c > 0$"? If $4ac - b^2 > 0$ then $4ac > b^2 \geq 0$, so $ac > 0$: $a$ and $c$ are both nonzero and have the same sign. Mattuck's notes make the same remark.

### A second derivation: the quadratic formula

The expression $4ac - b^2$ should look familiar: up to sign it is the discriminant $b^2 - 4ac$ of the quadratic formula. Lecture 10 and Mattuck's notes both explain why it appears. For $y \neq 0$, factor out $y^2$ and set $t = x/y$:

$$
w = y^2\left(a\Big(\frac{x}{y}\Big)^2 + b\,\frac{x}{y} + c\right) = y^2\,(a t^2 + b t + c).
$$

The factor $y^2$ is positive, so the sign of $w$ is the sign of the one-variable quadratic $p(t) = at^2 + bt + c$ at $t = x/y$, and $t$ records the direction in which you leave the origin. Now use what you know about parabolas (with $a \neq 0$).

- If $b^2 - 4ac > 0$, $p$ has two real roots, its graph crosses the $t$-axis twice, and $p$ takes both signs: some directions go up, others go down. Saddle.
- If $b^2 - 4ac < 0$, $p$ has no real roots, so its graph lies entirely on one side of the axis, the side given by the sign of $a$ (because $p(t) \to \pm\infty$ with the sign of $a$ as $t \to \infty$) or, equally, by the sign of $c = p(0)$. Minimum if $a > 0$, maximum if $a < 0$. (Directions with $y = 0$ give $w = ax^2$, which has the same sign.)

This derivation gives a bonus. In the saddle case the two roots $t_1$, $t_2$ of $p$ are the directions $x = t_1 y$ and $x = t_2 y$ along which $w = 0$: they are the two crossing lines of the level curve $w = 0$, the figure-eight of Section 6.3.

> **Worked example 6.3: one minimum, one saddle**
>
> (a) $w = 2x^2 + 6xy + 5y^2$. Here $a = 2$, $b = 6$, $c = 5$ and $4ac - b^2 = 40 - 36 = 4 > 0$ with $a > 0$: a minimum. Completing the square: $2\left(x^2 + 3xy\right) + 5y^2 = 2\left(x + \tfrac32 y\right)^2 - 2\cdot\tfrac94 y^2 + 5y^2 = 2\left(x + \tfrac32 y\right)^2 + \tfrac12 y^2$, a sum of two squares with positive coefficients. Check at $(1, -1)$: $w = 2 - 6 + 5 = 1$ and $2\left(-\tfrac12\right)^2 + \tfrac12 = 1$.
>
> (b) $w = x^2 + 4xy + 3y^2$. Here $4ac - b^2 = 12 - 16 = -4 < 0$: a saddle. Completing the square: $w = (x + 2y)^2 - y^2$, a difference of squares, which even factors as $w = (x + 2y - y)(x + 2y + y) = (x + y)(x + 3y)$. With $t = x/y$, $p(t) = t^2 + 4t + 3 = (t + 1)(t + 3)$ has roots $-1$ and $-3$, so $w = 0$ along the lines $x = -y$ and $x = -3y$. Between those lines $w < 0$ (try $(-2, 1)$: $w = 4 - 8 + 3 = -1$); outside them $w > 0$ (try $(1, 0)$: $w = 1$).

The interactive figure lets you explore every quadratic form. Set $a$, $b$, $c$ with the sliders and watch the contour plot and the classification. Two things to look for. First, as you move $b$ towards $\pm\sqrt{4ac}$ the elliptical level curves of a minimum stretch out and finally become pairs of parallel lines (the degenerate case) before turning into the hyperbolas of a saddle. Second, the readout of the direction graph $\theta \mapsto w(\cos\theta, \sin\theta)$ shows the sign of $w$ in each direction: it never crosses zero for a minimum or a maximum, and crosses it four times for a saddle (twice for each crossing line).

<!-- visual:i6-1 -->

## 6.5 The second derivative test

### From the coefficients to second derivatives

For a general function we are not handed the coefficients $a$, $b$, $c$; we have to extract them from derivatives. A student in Lecture 10 asks exactly this: where are the derivatives in the second derivative test? Auroux's answer is that "secretly" $a$, $b$, $c$ are second derivatives. Compute them for $w = ax^2 + bxy + cy^2$:

$$
w_x = 2ax + by, \qquad w_y = bx + 2cy,
$$

$$
w_{xx} = 2a, \qquad w_{xy} = (w_x)_y = b, \qquad w_{yx} = (w_y)_x = b, \qquad w_{yy} = 2c .
$$

The two mixed partial derivatives agree, as Chapter 5 showed they always do when the second partials are continuous. So the second derivatives are $2a$, $b$, $2c$, and if we name them

$$
A = w_{xx}, \qquad B = w_{xy}, \qquad C = w_{yy},
$$

then $A = 2a$, $B = b$, $C = 2c$ and

$$
AC - B^2 = (2a)(2c) - b^2 = 4ac - b^2 .
$$

The factor 4 that seemed to be missing has been absorbed into the second derivatives; Auroux points out on the board that he is "not forgetting the four". Theorem 6.2 can now be rewritten entirely in terms of second derivatives, and in that form it makes sense for any function.

### The test

> **Theorem 6.3 (second derivative test)**
>
> Let $(x_0, y_0)$ be a critical point of $f(x, y)$, where $f$ has continuous second partial derivatives near $(x_0, y_0)$. Let
>
> $A = f_{xx}(x_0, y_0)$, $\quad B = f_{xy}(x_0, y_0)$, $\quad C = f_{yy}(x_0, y_0)$.
>
> If $AC - B^2 > 0$ and $A > 0$, then $(x_0, y_0)$ is a local minimum.
>
> If $AC - B^2 > 0$ and $A < 0$, then $(x_0, y_0)$ is a local maximum.
>
> If $AC - B^2 < 0$, then $(x_0, y_0)$ is a saddle point.
>
> If $AC - B^2 = 0$, the test gives no information.

Three remarks on using it.

- $A$, $B$, $C$ are **numbers**: compute the second partial derivatives as functions, then evaluate them at the critical point. Joel Lewis stresses this in Recitation 23: the sign of $AC - B^2$ is studied "at the critical points".
- When $AC - B^2 > 0$ you may look at the sign of $C$ instead of $A$; they agree (Section 6.4).
- The test classifies a critical point only *locally*. It says nothing about global extremes (Section 6.6).

Lewis's recitation calls $AC - B^2$ "what sometimes people call the discriminant". It is also the determinant of a $2\times 2$ matrix of second derivatives, the Hessian of Section 6.10.

### Why the test works: the quadratic approximation

Chapter 5's linear approximation keeps first-order terms. The single-variable Taylor formula adds a second-order term $\frac12 f''(x_0)(x - x_0)^2$. For two variables the second-order terms involve both variables and the mixed derivative; Lecture 10 writes the **quadratic approximation**

$$
\Delta f \approx f_x\,\Delta x + f_y\,\Delta y + \tfrac12 f_{xx}\,(\Delta x)^2 + f_{xy}\,\Delta x\,\Delta y + \tfrac12 f_{yy}\,(\Delta y)^2 ,
$$

with all derivatives evaluated at $(x_0, y_0)$ and $\Delta x = x - x_0$, $\Delta y = y - y_0$. There is no $\frac12$ on the middle term because two equal terms, one for $f_{xy}$ and one for $f_{yx}$, have been combined.

Why these coefficients? Mattuck's notes give a quick check: for an exactly quadratic function $w = w_0 + \frac12\left(Au^2 + 2Buv + Cv^2\right)$ in $u = \Delta x$, $v = \Delta y$, differentiating twice gives $w_{uu} = A$, $w_{uv} = B$, $w_{vv} = C$. So the quadratic polynomial whose second derivatives agree with those of $f$ at the point is precisely the one in the formula. (The chain rule shows that derivatives in $u$, $v$ equal derivatives in $x$, $y$, because $u = x - x_0$ and $v = y - y_0$ only shift the variables.)

At a critical point the linear terms are zero, and what remains is

$$
f(x, y) - f(x_0, y_0) \approx \tfrac12\Big(A\,(\Delta x)^2 + 2B\,\Delta x\,\Delta y + C\,(\Delta y)^2\Big).
$$

The right side is the quadratic form of Section 6.4 with $a = A/2$, $b = B$, $c = C/2$, whose type is decided by $4ac - b^2 = AC - B^2$. "The general case reduces to the quadratic case," as Auroux puts it: near the critical point the graph of $f$ is very close to the graph of this quadratic, so if the quadratic has a minimum, maximum or saddle there, so does $f$.

A numerical check makes this concrete. For $f = x^3 + y^3 - 6xy$ at the critical point $(2, 2)$ we will find below $A = 12$, $B = -6$, $C = 12$, and $f(2, 2) = -8$. Step to $(2.1, 2.2)$, so $\Delta x = 0.1$, $\Delta y = 0.2$. The quadratic approximation predicts

$$
f(2.1, 2.2) \approx -8 + \tfrac12\Big(12(0.01) + 2(-6)(0.02) + 12(0.04)\Big) = -8 + \tfrac12(0.12 - 0.24 + 0.48) = -7.82 .
$$

The true value is $9.261 + 10.648 - 6(4.62) = -7.811$. The error, $0.009$, is exactly the cubic part $(\Delta x)^3 + (\Delta y)^3 = 0.001 + 0.008$ of this particular function, and it shrinks much faster than the quadratic terms as the step gets smaller.

### How rigorous is this?

Mattuck's notes are candid that this argument for a general function "won't be rigorous, only suggestive". For the curious, here is the missing idea, which goes beyond the course. Taylor's theorem with remainder says that the error in the quadratic approximation is small compared with $r^2 = (\Delta x)^2 + (\Delta y)^2$: it is at most $\varepsilon r^2$ for any $\varepsilon > 0$ you like, once $r$ is small enough. On the other hand, if $AC - B^2 > 0$ and $A > 0$, the quadratic form $Q = \frac12(A\,\Delta x^2 + 2B\,\Delta x\,\Delta y + C\,\Delta y^2)$ is positive on the unit circle, which is a closed bounded curve, so it has a positive minimum $m$ there; by the scaling $Q(t\,\mathbf{u}) = t^2 Q(\mathbf{u})$ it follows that $Q \geq m r^2$ everywhere. Choosing $\varepsilon < m$, the difference $f - f(x_0, y_0)$ is at least $(m - \varepsilon)r^2 > 0$ near the point: a strict local minimum. The saddle case is similar: along each of two directions the quadratic term has a definite sign that the small remainder cannot overturn.

The same reasoning shows why the degenerate case cannot be decided. When $AC - B^2 = 0$ the quadratic part vanishes along a whole line, so along that line the "small" remainder is all there is, and its sign decides the outcome.

> **Worked example 6.4: classifying the critical points of the cubic**
>
> Return to $f(x, y) = x^3 + y^3 - 6xy$ with critical points $(0, 0)$ and $(2, 2)$ (Worked example 6.2).
>
> Second derivatives: $f_{xx} = (3x^2 - 6y)_x = 6x$, $f_{xy} = (3x^2 - 6y)_y = -6$, and $f_{yy} = (3y^2 - 6x)_y = 6y$. As a check, $f_{yx} = (3y^2 - 6x)_x = -6$ as well.
>
> At $(0, 0)$: $A = 0$, $B = -6$, $C = 0$, so $AC - B^2 = 0 - 36 = -36 < 0$. The origin is a saddle point.
>
> At $(2, 2)$: $A = 12$, $B = -6$, $C = 12$, so $AC - B^2 = 144 - 36 = 108 > 0$, and $A = 12 > 0$. The point $(2, 2)$ is a local minimum, with $f(2, 2) = -8$.
>
> This matches the contour plot of Section 6.3: the self-crossing level curve at the origin and the nested loops around $(2, 2)$. The local minimum is not a global one: along the $x$-axis $f(x, 0) = x^3$, which tends to $-\infty$ as $x \to -\infty$.

The worked example in the course materials (Worked Example: Second derivative test) runs the same steps on a polynomial with a sixth power and a cube; Exercises 3 to 5 give you practice of the same kind.

### When the test fails: degenerate critical points

If $AC - B^2 = 0$ the test is silent. This is not a defect of the proof; second derivatives genuinely do not contain the answer. Three functions with the same second derivatives at the origin show it. For each, the origin is a critical point and $A = 2$, $B = 0$, $C = 0$, so $AC - B^2 = 0$.

1. $f = x^2 + y^4$: both terms are $\geq 0$ and vanish only at the origin, so it is a **minimum**.
2. $g = x^2 - y^4$: along the $x$-axis $g = x^2 > 0$; along the $y$-axis $g = -y^4 < 0$. A **saddle**.
3. $h = x^2 + y^3$: along the $y$-axis $h = y^3$, which is positive for $y > 0$ and negative for $y < 0$. Again neither a maximum nor a minimum.

All three have the same flat-bottomed quadratic part $x^2$, Auroux's valley "whose bottom is completely flat". The fourth-order and third-order terms bend the floor of the valley up (case 1), down (case 2), or up on one side and down on the other (case 3). In Auroux's words, adding "something even very, very small along the $y$ axis" can bend the floor of the valley slightly up or slightly down, and so turn the degenerate point into a minimum or a saddle. The figure shows the three contour plots side by side.

<!-- visual:f6-3 -->

The single-variable analogue is $f(x) = x^5$ (Auroux's example) or $x^4$: in both $f''(0) = 0$, yet $x^4$ has a minimum and $x^5$ does not. What to do in practice? The course's advice is to inspect: check whether the function has an obvious reason to be always positive or always negative near the point, restrict it to lines $y = mx$ through the point, or plot it on a computer. Take care with what a restriction can prove. If two lines give values of opposite sign, the point is certainly a saddle. But if every line through the point gives a minimum, that does *not* prove a minimum: for $f = (y - x^2)(y - 2x^2)$ the value is $\geq 0$ along every line through the origin, yet $f < 0$ along the parabola $y = \tfrac32 x^2$, so the origin is not a minimum. Auroux adds that in real problems "you have to be extremely unlucky" for $AC - B^2$ to come out exactly zero; the course solution to the problem $w = (x^3 + 1)(y^3 + 1)$ meets such a point and settles it by studying lines through it. Exercise 5 is of the same kind.

## 6.6 Global maxima and minima: boundaries and infinity

### A local minimum is not the whole story

The second derivative test answers "what does the function do near this point?" Often we need "where is the function smallest of all?", and that is a different question. Lecture 10 opens with it: to find the largest value of a function with two local maxima, compute the function at both and compare ("if you know that it's three at one of them and four at the other. Well, four wins"). And the smallest value of the same function was not at any critical point; it was "out there on the boundary or at infinity".

> **Key idea: where global extrema can be**
>
> The global maximum and minimum of $f$ on a region can occur only at a critical point inside the region, at a point of the boundary of the region, or "at infinity" (as a limit along which some variable leaves its allowed range or grows without bound). All three must be checked. (For the functions of this chapter, whose partial derivatives exist everywhere inside the region, that is the whole list; a point where a partial derivative fails to exist would have to be added by hand, as in the warning of Section 6.2.)

The phrase "at infinity" covers two situations: the function may tend to a value it never reaches (so the maximum or minimum does not exist), or it may grow without bound (so that the extreme in that direction is $+\infty$ or $-\infty$).

A standard theorem, which the course uses without naming, guarantees that the search is not in vain on a well-behaved region. **Extreme value theorem:** a function that is continuous on a closed and bounded region (one that includes its boundary and fits in some disc) attains a global maximum and a global minimum on it. On regions that are not closed or not bounded, there may be no maximum or minimum at all, and the behaviour near the missing boundary or at infinity decides.

### The procedure

For a function $f(x, y)$ on a region $R$:

1. Find the critical points inside $R$ and evaluate $f$ there. (You do not need to classify them; just collect the values.)
2. Break the boundary of $R$ into pieces (sides of a rectangle, an arc of a circle). On each piece, parametrize by one variable, say $x = x(t)$, $y = y(t)$, and find the extremes of the one-variable function $g(t) = f(x(t), y(t))$ by ordinary calculus, including the endpoints of each piece (the corners of $R$).
3. If $R$ is unbounded or not closed, find the behaviour of $f$ as a point approaches the missing boundary or goes to infinity.
4. Compare all the values. The largest is the global maximum and the smallest the global minimum, provided step 3 has shown that no limit beats them.

The course solutions to the supplementary problems on boundary curves (section 2H) follow exactly this procedure on half-planes, squares, triangles and discs.

> **Worked example 6.5: a function that blows up at every edge**
>
> Find the global minimum and maximum of $f(x, y) = x + 4y + \dfrac{2}{xy}$ on the open first quadrant $x > 0$, $y > 0$. (Lecture 10 ends with a function of this kind.)
>
> **Critical points.** $f_x = 1 - \dfrac{2}{x^2 y}$ and $f_y = 4 - \dfrac{2}{x y^2}$. Setting them to zero: $x^2 y = 2$ and $x y^2 = \tfrac12$. Dividing the first equation by the second (legal, since neither side is zero) gives $x/y = 4$, so $x = 4y$. Then $16y^3 = 2$, $y^3 = \tfrac18$, $y = \tfrac12$ and $x = 2$. The only critical point is $(2, \tfrac12)$, with $f = 2 + 2 + \dfrac{2}{1} = 6$.
>
> **Type.** $f_{xx} = \dfrac{4}{x^3 y}$, $f_{xy} = \dfrac{2}{x^2y^2}$, $f_{yy} = \dfrac{4}{x y^3}$. At $(2, \tfrac12)$: $A = \dfrac{4}{4} = 1$, $B = \dfrac{2}{1} = 2$, $C = \dfrac{4}{1/4} = 16$, so $AC - B^2 = 16 - 4 = 12 > 0$ and $A > 0$: a local minimum.
>
> **Boundary and infinity.** All three terms are positive. If $x \to 0^+$ or $y \to 0^+$ with the other variable bounded, $2/(xy) \to \infty$; if $x \to \infty$ or $y \to \infty$, the term $x$ or $4y$ tends to $\infty$. So $f$ is large near every edge of the quadrant and far away. To make this airtight, consider the closed rectangle $S$: $\tfrac{1}{10} \leq x \leq 6$, $\tfrac{1}{40} \leq y \leq \tfrac32$, which contains $(2, \tfrac12)$. On the edge of $S$ and everywhere outside it, $f > 6$: if $x \geq 6$ then $f > x \geq 6$; if $y \geq \tfrac32$ then $f > 4y \geq 6$; if $x \leq \tfrac{1}{10}$ and $y \leq \tfrac32$ then $\frac{2}{xy} \geq \frac{2}{0.15} \approx 13.3$; and if $y \leq \tfrac{1}{40}$ and $x \leq 6$ then $\frac{2}{xy} \geq \frac{2}{0.15} \approx 13.3$ again. On the closed bounded set $S$ the continuous function $f$ has a minimum (the extreme value theorem stated above), and that minimum is at most $f(2, \tfrac12) = 6$, so it is not on the edge of $S$. It is therefore an interior point of the quadrant where $f$ is smallest nearby, hence a critical point, hence $(2, \tfrac12)$. Since $f > 6$ outside $S$ as well, the global minimum is $f(2, \tfrac12) = 6$.
>
> **Maximum.** There is none: $f \to \infty$ as $x \to \infty$. Auroux reaches the same conclusion for his example in Lecture 10: the function goes to infinity at the edges and far away, so the maximum is not at the critical point and is not attained at all.
>
> **Sanity check.** The three terms have product $x \cdot 4y \cdot \frac{2}{xy} = 8$. By the inequality between arithmetic and geometric means, their sum is at least $3\sqrt[3]{8} = 6$, with equality when the three terms are equal: $x = 4y = 2/(xy)$, which gives $x = 2$, $y = \frac12$. (This check goes beyond the course.)

> **Warning: the second derivative test does not certify a global extremum**
>
> In Recitation 24, Joel Lewis finds the cardboard box of least material without ever using the second derivative test, and explains why: "being a local minimum isn't enough to guarantee that it's a global minimum". The global conclusion came from the boundary analysis. Conversely, the boundary analysis plus the fact that there is a single critical point did all the work. Be careful, though: in two variables, a single critical point that is a local minimum need *not* be the global minimum, unlike in one variable. Exercise 1(d) gives a function with exactly one critical point, a local minimum, that takes arbitrarily negative values.

> **Worked example 6.6: a closed rectangle**
>
> Find the global maximum and minimum of $f(x, y) = x^2 - 2xy + 2y^2 - 2y$ on the rectangle $R$: $0 \leq x \leq 3$, $0 \leq y \leq 2$.
>
> **Step 1, interior critical points.** $f_x = 2x - 2y$ and $f_y = -2x + 4y - 2$. The first gives $x = y$; then the second gives $2y - 2 = 0$, so $(1, 1)$, which lies inside $R$. $f(1, 1) = 1 - 2 + 2 - 2 = -1$. (Classification, not needed but reassuring: $A = 2$, $B = -2$, $C = 4$, $AC - B^2 = 4 > 0$, $A > 0$, a local minimum.)
>
> **Step 2, the four sides.**
>
> Bottom, $y = 0$, $0 \leq x \leq 3$: $f = x^2$, increasing, from $0$ at $(0, 0)$ to $9$ at $(3, 0)$.
>
> Top, $y = 2$: $f = x^2 - 4x + 8 - 4 = (x - 2)^2$, with minimum $0$ at $(2, 2)$, and endpoint values $f(0, 2) = 4$, $f(3, 2) = 1$.
>
> Left, $x = 0$, $0 \leq y \leq 2$: $f = 2y^2 - 2y$, derivative $4y - 2 = 0$ at $y = \tfrac12$, value $f(0, \tfrac12) = \tfrac12 - 1 = -\tfrac12$; endpoints $0$ and $4$.
>
> Right, $x = 3$: $f = 9 - 6y + 2y^2 - 2y = 2y^2 - 8y + 9$, derivative $4y - 8 < 0$ on $[0, 2)$, so decreasing from $9$ at $(3, 0)$ to $1$ at $(3, 2)$.
>
> **Step 3, compare.** The candidates and values are: $(1, 1)$: $-1$; $(0, \tfrac12)$: $-\tfrac12$; $(2, 2)$: $0$; corners $(0, 0)$: $0$, $(3, 0)$: $9$, $(0, 2)$: $4$, $(3, 2)$: $1$. The global maximum is $9$ at the corner $(3, 0)$; the global minimum is $-1$ at the interior critical point $(1, 1)$.

The figure shows the contour plot of $f$ on the rectangle with the seven candidate points marked and labelled with their values. Notice that the boundary minimum on the left side, at $(0, \frac12)$, is where a level curve touches the edge tangentially; the global maximum sits in a corner, where no derivative condition holds at all. This is why corners must always be on the list.

<!-- visual:f6-4 -->

## 6.7 Applied max-min problems

### From a story to a function

Most optimization problems do not arrive as formulas. The course's notes on critical points and Recitation 24 both work through a cardboard box with walls of different thickness, and the steps they follow are worth naming, because every applied problem goes through them.

1. **Name the variables** and draw a picture. Decide their units and their allowed ranges (lengths are positive, angles lie in some interval).
2. **Write the quantity to be optimized** (cost, area, error) as a function of the variables.
3. **Use any constraint to eliminate a variable.** If the volume must be fixed, solve the volume equation for one variable and substitute. Chapter 9 shows another way, Lagrange multipliers, that keeps all the variables.
4. **Find the critical points** of the resulting function of two variables.
5. **Check the boundary and infinity** (Section 6.6) to decide which critical point, if any, gives the global optimum. The second derivative test is a useful confirmation but, by itself, only local.
6. **Interpret** the answer in the language of the story and check that it is sensible.

> **Worked example 6.7: the cheapest crate**
>
> An open-top crate must hold $16$ litres ($16\ \text{dm}^3$). Its bottom and its left and right sides are double-thickness board; its front and back are single board. Which dimensions use the least board?
>
> **Variables.** Let $x$ be the width of the front, $y$ the depth (front to back) and $z$ the height, all in decimetres, all positive. The volume condition is $xyz = 16$.
>
> **Objective.** Count single-board area. The bottom has area $xy$ and is double: $2xy$. The front and back each have area $xz$ and are single: $2xz$. The left and right sides each have area $yz$ and are double: $4yz$. So $w = 2xy + 2xz + 4yz$.
>
> **Eliminate $z$.** From $z = 16/(xy)$: $2xz = 32/y$ and $4yz = 64/x$, so $w(x, y) = 2xy + \dfrac{32}{y} + \dfrac{64}{x}$ for $x > 0$, $y > 0$.
>
> **Critical points.** $w_x = 2y - \dfrac{64}{x^2}$ and $w_y = 2x - \dfrac{32}{y^2}$. The first gives $y = 32/x^2$. Substituting into the second: $2x = 32\cdot\dfrac{x^4}{1024} = \dfrac{x^4}{32}$, so $x^4 = 64x$. Since $x > 0$ we may divide by $x$: $x^3 = 64$, $x = 4$. Then $y = 32/16 = 2$ and $z = 16/8 = 2$.
>
> **Value.** $w(4, 2) = 16 + 16 + 16 = 48\ \text{dm}^2$ of single board.
>
> **Local type.** $w_{xx} = 128/x^3 = 2$, $w_{xy} = 2$, $w_{yy} = 64/y^3 = 8$ at $(4, 2)$, so $AC - B^2 = 16 - 4 = 12 > 0$ with $A > 0$: a local minimum.
>
> **Global.** If $x \leq \tfrac43$ then $64/x \geq 48$; if $y \leq \tfrac23$ then $32/y \geq 48$; if $xy \geq 24$ then $2xy \geq 48$; and in each case the other two terms are positive, so $w > 48$. Hence the minimum over the closed bounded set where $x \geq \tfrac43$, $y \geq \tfrac23$, $xy \leq 24$ (which exists, and is at most $48$) is not on its edge, so it is at a critical point, and $w > 48$ everywhere outside that set. The crate $4 \times 2 \times 2$ dm is the global optimum.
>
> **Interpretation.** The front (the single-board panel) is twice as wide as the crate is deep: the expensive double sides are kept small. Notice that the three terms of $w$ came out equal, $16$ each, exactly as the three terms $6 + 6 + 6$ in Recitation 24 did. That is no accident: the product $2xy \cdot \frac{32}{y} \cdot \frac{64}{x} = 4096$ does not depend on $x$ and $y$, and a sum of positive terms with fixed product is smallest when the terms are equal (arithmetic and geometric means, again beyond the course): $3\sqrt[3]{4096} = 3 \cdot 16 = 48$.

Problem Set 4 of the course contains two richer applications of the same kind: the largest and smallest sum of cubes of three nonnegative numbers whose squares add to a fixed total, which needs critical points, the second derivative test and a boundary check together, and the best tacking angles for a sailboat, a trigonometric function of two angles. Exercises 13 and 14 are modelled on them.

## 6.8 Least squares: the best line through data

### The problem

An experimenter measures a quantity $y$ for several values of a quantity $x$ and obtains data points $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$. The points look roughly aligned, and theory or instinct says $y$ should depend linearly on $x$. To a mathematician the points are not on a line; to a scientist, as Auroux remarks in Lecture 9, they are evidence of a linear relation, and the paper will show "a nice little line" through them. Which line?

Mattuck's notes on least squares interpolation explain why one does not simply pass a curve through all the points. There is a polynomial of degree at most $n - 1$ through any $n$ points with different $x$-values (the Lagrange interpolation formula), but the measured values contain experimental error, so one wants a simple curve that *averages out* the errors, not a wiggly polynomial "which takes them seriously".

We look for a line

$$
y = a x + b .
$$

Auroux insists on a point that trips up many students: **the unknowns are $a$ and $b$**, not $x$ and $y$. The $x_i$ and $y_i$ are measured numbers, fixed once the experiment is done. Every choice of slope $a$ and intercept $b$ gives a candidate line, and we must choose the best pair.

### Measuring the error

For the data point $(x_i, y_i)$, the line predicts the value $a x_i + b$. The **deviation** (or residual) is the difference between what was measured and what was predicted:

$$
r_i = y_i - (a x_i + b).
$$

Geometrically, $r_i$ is the signed vertical distance from the data point to the line. The **method of least squares** chooses $a$ and $b$ to minimize the total squared deviation

$$
D(a, b) = \sum_{i=1}^{n} \big(y_i - (a x_i + b)\big)^2 .
$$

The resulting line is called the **least-squares line** or **regression line**. Christine Breiner's Recitation 22 gives a vivid picture: draw a square on each vertical deviation; $D$ is the total area of the squares, and the best line is the one that makes this total area smallest. Tilting the line shrinks some squares and grows others.

Why vertical distances, and why squares? The course gives several reasons.

- **Vertical, not perpendicular.** $x$ and $y$ are often measured in different units, so a perpendicular distance mixes incompatible quantities; and the error is usually in the measured $y$ for a chosen $x$ (Lecture 9).
- **Squares, not absolute values or the largest error.** Squaring makes every contribution positive, so deviations of opposite sign cannot cancel. Minimizing the largest error instead would let one bad measurement dominate; squaring weights large deviations more heavily, which Mattuck jokingly says keeps experimenters honest. Most importantly, squares lead to *linear* equations for $a$ and $b$, a problem that is "particularly simple, well-posed and easy to solve" (Lecture 9).
- **Statistics.** Mattuck notes that if the measurement errors follow the bell-shaped Gaussian distribution, minimizing the sum of squares can be shown to be the right choice.

### The normal equations

$D$ is a function of two variables, $a$ and $b$, and we want its minimum, so we look for its critical point. Differentiate with the chain rule; as Mattuck advises, do *not* expand the squares first, which "leads to messy algebra and highly probable error". The derivative of $(y_i - a x_i - b)^2$ with respect to $a$ is twice the bracket times the derivative of the bracket with respect to $a$, which is $-x_i$; with respect to $b$ that inner derivative is $-1$. So

$$
\frac{\partial D}{\partial a} = \sum_{i=1}^n 2\,(y_i - a x_i - b)(-x_i) = 0, \qquad
\frac{\partial D}{\partial b} = \sum_{i=1}^n 2\,(y_i - a x_i - b)(-1) = 0 .
$$

Divide by $-2$ and expand the sums term by term. In the first, $\sum (y_i - a x_i - b)x_i = \sum x_i y_i - a\sum x_i^2 - b\sum x_i$; in the second, $\sum (y_i - a x_i - b) = \sum y_i - a \sum x_i - nb$, because adding $b$ once for each of the $n$ data points gives $nb$. Moving the data terms to the right:

$$
\begin{aligned}
\Big(\sum x_i^2\Big) a + \Big(\sum x_i\Big) b &= \sum x_i y_i\\
\Big(\sum x_i\Big) a + n\, b &= \sum y_i .
\end{aligned}
$$

These are the **normal equations** for the least-squares line. The sums look intimidating, but once the data are in they are just numbers, and the system is an ordinary $2\times 2$ linear system for $a$ and $b$ (Chapter 3). Dividing the second equation by $n$ gives

$$
\bar y = a \bar x + b, \qquad \bar x = \frac{1}{n}\sum x_i, \quad \bar y = \frac{1}{n}\sum y_i ,
$$

so **the least-squares line passes through the centroid** $(\bar x, \bar y)$ of the data. The two equations also say something about the residuals: before dividing, they read $\sum r_i x_i = 0$ and $\sum r_i = 0$. The residuals add to zero, and so do the residuals weighted by $x_i$.

> **Worked example 6.8: fitting a line to four measurements**
>
> Fit a least-squares line to $(1, 2)$, $(2, 3)$, $(3, 5)$, $(4, 6)$.
>
> **The sums.** $n = 4$, $\sum x_i = 1 + 2 + 3 + 4 = 10$, $\sum y_i = 2 + 3 + 5 + 6 = 16$, $\sum x_i^2 = 1 + 4 + 9 + 16 = 30$, $\sum x_i y_i = 2 + 6 + 15 + 24 = 47$.
>
> **The system.** $30a + 10b = 47$ and $10a + 4b = 16$. Multiply the second equation by 3 and subtract it from the first: $(30 - 30)a + (10 - 12)b = 47 - 48$, so $-2b = -1$ and $b = \tfrac12$. Then $10a = 16 - 2 = 14$, $a = 1.4$. The least-squares line is $y = 1.4x + 0.5$.
>
> **Checks.** The centroid is $(\bar x, \bar y) = (2.5, 4)$, and $1.4(2.5) + 0.5 = 4$. The predictions at $x = 1, 2, 3, 4$ are $1.9, 3.3, 4.7, 6.1$, so the residuals are $0.1, -0.3, 0.3, -0.1$; they add to $0$, and $1(0.1) + 2(-0.3) + 3(0.3) + 4(-0.1) = 0$. The minimum total squared deviation is $D = 0.01 + 0.09 + 0.09 + 0.01 = 0.2$.
>
> For comparison, the line $y = x + 1$ (slope 1, intercept 1) predicts $2, 3, 4, 5$, with residuals $0, 0, 1, 1$ and $D = 2$, ten times larger, even though it passes exactly through two of the points.

The course's worked example and Recitation 22 do the same computation on three points; the course's advice, which this example followed for the sums but you should follow in full on the exercises, is to start each problem from $D$ itself, not from memorized normal equations, because the purpose is practice with max-min problems.

In the interactive figure you can be the least-squares algorithm. The four data points of Worked example 6.8 are drawn with the squares of their residuals. Move the slope and intercept sliders and watch the total area $D$; try to beat $0.2$ (you cannot). Then drag a data point, for instance raise the last point from $y = 6$ to $y = 10$, and press "best fit": the slope jumps from $1.4$ to $2.6$ and the intercept from $0.5$ to $-1.5$. One wild measurement moves the whole line, a direct consequence of squaring.

<!-- visual:i6-2 -->

### Is the critical point really the minimum?

Lecture 9 solves the normal equations and then asks the honest question: we found a critical point of $D$, but "that could actually be a maximum". It promises that the second derivative test settles it, adding that this is "quite hard to check". Here is the check, which the supplementary problems (2G-2, 2H-2) ask for. The second derivatives of $D$ are constants:

$$
A = D_{aa} = 2\sum x_i^2, \qquad B = D_{ab} = 2\sum x_i, \qquad C = D_{bb} = 2n .
$$

So $AC - B^2 = 4\Big(n\sum x_i^2 - \big(\sum x_i\big)^2\Big)$. To see its sign, expand a sum of squares about the mean $\bar x$:

$$
\sum_{i=1}^n (x_i - \bar x)^2 = \sum x_i^2 - 2\bar x \sum x_i + n \bar x^2 = \sum x_i^2 - 2n\bar x^2 + n\bar x^2 = \sum x_i^2 - n\bar x^2 ,
$$

using $\sum x_i = n\bar x$. Multiplying by $n$, and using $n^2\bar x^2 = (\sum x_i)^2$:

$$
n\sum x_i^2 - \Big(\sum x_i\Big)^2 = n\sum_{i=1}^n (x_i - \bar x)^2 .
$$

The right side is a sum of squares, so it is $\geq 0$, and it is $0$ only if every $x_i$ equals $\bar x$, that is, if all the $x_i$ are the same. **Unless all the $x_i$ are equal, $AC - B^2 > 0$ and $A > 0$**, so the critical point is a local minimum.

It is in fact the global minimum. $D$ is a polynomial of degree two in $(a, b)$, so its quadratic approximation at the critical point $(a^\ast, b^\ast)$ is not an approximation at all, but exact:

$$
D(a, b) = D(a^\ast, b^\ast) + \tfrac12\Big(A\,(a - a^\ast)^2 + 2B\,(a - a^\ast)(b - b^\ast) + C\,(b - b^\ast)^2\Big),
$$

and the bracket is positive except at $(a^\ast, b^\ast)$: it is a quadratic form $\alpha u^2 + \beta uv + \gamma v^2$ in $u = a - a^\ast$, $v = b - b^\ast$ with $\alpha = A$, $\beta = 2B$, $\gamma = C$, so $4\alpha\gamma - \beta^2 = 4(AC - B^2) > 0$ and $\alpha = A > 0$, and Theorem 6.2 applies. The same fact explains why the normal equations have exactly one solution: their coefficient determinant is $n\sum x_i^2 - (\sum x_i)^2$, which is not zero. When all $x_i$ are equal the data lie on a vertical line, which cannot be written as $y = ax + b$; Mattuck's notes give exactly this geometric explanation of the exception.

For the data of Worked example 6.8: $A = 60$, $B = 20$, $C = 8$, $AC - B^2 = 480 - 400 = 80$, and indeed $4n\sum(x_i - \bar x)^2 = 16(2.25 + 0.25 + 0.25 + 2.25) = 16 \cdot 5 = 80$.

## 6.9 Least squares beyond straight lines

### Any linear combination of known functions

Nothing in the method required a straight line. If the points seem to follow a curve, Mattuck suggests a parabola

$$
y = a_0 + a_1 x + a_2 x^2 ,
$$

or, for data that approach a line as $x$ grows but bend away from it for small $x$, something like $y = a_0 + a_1 x + a_2/x$. In general one tries

$$
y = a_0 f_0(x) + a_1 f_1(x) + \cdots + a_r f_r(x),
$$

where the $f_k$ are fixed, known functions such as $1, x, x^2, 1/x, e^{kx}$ with $k$ fixed. Such an expression is a **linear combination** of the $f_k$, and the unknowns are the coefficients $a_0, \ldots, a_r$. The total squared deviation

$$
D(a_0, \ldots, a_r) = \sum_{i=1}^n \Big(y_i - \big(a_0 f_0(x_i) + \cdots + a_r f_r(x_i)\big)\Big)^2
$$

is now a function of $r + 1$ variables. Setting each partial derivative to zero, the chain rule gives, for each $k = 0, 1, \ldots, r$,

$$
\frac{\partial D}{\partial a_k} = -2\sum_{i=1}^n f_k(x_i)\Big(y_i - \sum_{j=0}^r a_j f_j(x_i)\Big) = 0 ,
$$

that is,

$$
\sum_{j=0}^{r} \Big(\sum_{i=1}^n f_k(x_i) f_j(x_i)\Big) a_j = \sum_{i=1}^n f_k(x_i)\, y_i , \qquad k = 0, 1, \ldots, r .
$$

This is a **square system of $r + 1$ linear equations** in the $r + 1$ unknowns (it has exactly one solution when the functions $f_k$ cannot be combined to vanish at every data point, as with a line and two different $x_i$; every solution minimizes $D$), which Mattuck's notes and Breiner's recitation both point out can be solved by elimination or with the inverse matrix (Chapter 3). For the line, $f_0 = 1$ and $f_1 = x$, and the system is the pair of normal equations of Section 6.8.

> **Worked example 6.9: a parabola where a line fails**
>
> The data $(-1, 5)$, $(0, 2)$, $(1, 1)$, $(2, 4)$ dip and rise again. Fit $y = a_0 + a_1 x + a_2 x^2$ by least squares.
>
> **The sums.** With $f_0 = 1$, $f_1 = x$, $f_2 = x^2$, the coefficients are sums of powers: $\sum 1 = 4$, $\sum x_i = 2$, $\sum x_i^2 = 6$, $\sum x_i^3 = -1 + 0 + 1 + 8 = 8$, $\sum x_i^4 = 1 + 0 + 1 + 16 = 18$. The right sides: $\sum y_i = 12$, $\sum x_i y_i = -5 + 0 + 1 + 8 = 4$, $\sum x_i^2 y_i = 5 + 0 + 1 + 16 = 22$.
>
> **The system.** $4a_0 + 2a_1 + 6a_2 = 12$, $\ 2a_0 + 6a_1 + 8a_2 = 4$, $\ 6a_0 + 8a_1 + 18a_2 = 22$. Halve each: $2a_0 + a_1 + 3a_2 = 6$, $\ a_0 + 3a_1 + 4a_2 = 2$, $\ 3a_0 + 4a_1 + 9a_2 = 11$.
>
> **Elimination.** From the middle equation, $a_0 = 2 - 3a_1 - 4a_2$. Substituting in the first: $4 - 6a_1 - 8a_2 + a_1 + 3a_2 = 6$, so $-5a_1 - 5a_2 = 2$. Substituting in the third: $6 - 9a_1 - 12a_2 + 4a_1 + 9a_2 = 11$, so $-5a_1 - 3a_2 = 5$. Subtracting these two: $-2a_2 = -3$, so $a_2 = \tfrac32$. Then $a_1 = -\tfrac25 - a_2 = -\tfrac{19}{10}$ and $a_0 = 2 + \tfrac{57}{10} - 6 = \tfrac{17}{10}$.
>
> The least-squares parabola is $y = 1.7 - 1.9x + 1.5x^2$. Its values at $x = -1, 0, 1, 2$ are $5.1, 1.7, 1.3, 3.9$, the residuals are $-0.1, 0.3, -0.3, 0.1$, and $D = 0.2$.
>
> **Comparison.** The least-squares *line* for the same data (Exercise 15 shows the method) is $y = -0.4x + 3.2$, with $D = 9.2$. The parabola reduces the total squared error by a factor of 46.

The figure plots the four points with both fits and their residual segments. The line is the best line, but no line can follow a dip; the parabola can.

<!-- visual:f6-5 -->

A caution, beyond the course: adding more functions can only lower $D$, and for polynomials with as many coefficients as data points (all $x_i$ different) $D$ drops to zero: the curve goes through every point. That is the "wiggly polynomial which takes [the errors] seriously" that Mattuck warns against. Choose the form of the fit from the science, not by hunting for the smallest $D$.

### Fitting a plane

The method also fits a function of two variables. Given measured points $(x_i, y_i, z_i)$, where $x$ and $y$ are set by the experimenter and $z$ is measured, Mattuck's notes fit a plane

$$
z = a_1 + a_2 x + a_3 y
$$

by minimizing $D = \sum (z_i - a_1 - a_2 x_i - a_3 y_i)^2$. The three conditions $\partial D/\partial a_k = 0$ give a $3\times 3$ linear system:

$$
\begin{aligned}
n\,a_1 + \Big(\sum x_i\Big) a_2 + \Big(\sum y_i\Big) a_3 &= \sum z_i\\
\Big(\sum x_i\Big) a_1 + \Big(\sum x_i^2\Big) a_2 + \Big(\sum x_i y_i\Big) a_3 &= \sum x_i z_i\\
\Big(\sum y_i\Big) a_1 + \Big(\sum x_i y_i\Big) a_2 + \Big(\sum y_i^2\Big) a_3 &= \sum y_i z_i .
\end{aligned}
$$

> **Worked example 6.10: a plane through four corner measurements**
>
> An experiment is run at the four settings $(x, y) = (0, 0), (1, 0), (0, 1), (1, 1)$ and gives $z = 1, 3, 2, 5$. Fit $z = a_1 + a_2 x + a_3 y$.
>
> Sums: $n = 4$, $\sum x_i = 2$, $\sum y_i = 2$, $\sum x_i^2 = 2$, $\sum y_i^2 = 2$, $\sum x_i y_i = 1$, $\sum z_i = 11$, $\sum x_i z_i = 3 + 5 = 8$, $\sum y_i z_i = 2 + 5 = 7$.
>
> System: $4a_1 + 2a_2 + 2a_3 = 11$, $\ 2a_1 + 2a_2 + a_3 = 8$, $\ 2a_1 + a_2 + 2a_3 = 7$. Subtract the third equation from the second: $a_2 - a_3 = 1$. Twice the second minus the first: $2a_2 = 5$, so $a_2 = \tfrac52$ and $a_3 = \tfrac32$. Then from the second equation $2a_1 = 8 - 5 - \tfrac32 = \tfrac32$, so $a_1 = \tfrac34$.
>
> The fitted plane is $z = 0.75 + 2.5x + 1.5y$. Its values at the four settings are $0.75, 3.25, 2.25, 4.75$; residuals $0.25, -0.25, -0.25, 0.25$; $D = 0.25$. The slope $a_2 = 2.5$ is the average effect of switching $x$ from 0 to 1: $(3 - 1)$ at $y = 0$ and $(5 - 2)$ at $y = 1$ average to $2.5$.

### The coefficients must enter linearly

Mattuck's notes stress the essential point: the unknown coefficients must occur *linearly* in the trial function. Otherwise the equations $\partial D/\partial a_k = 0$ are not linear, and usually cannot be solved by hand. Try fitting $y = c\,e^{kx}$ directly: $D = \sum (y_i - c\,e^{k x_i})^2$, and $\partial D/\partial k = -2\sum c\,x_i e^{k x_i}(y_i - c\,e^{k x_i})$ mixes exponentials of the unknown $k$ in a way no algebra untangles. Lecture 9 confronts this with Moore's law: the number of transistors on a chip grows exponentially in time, and the data look straight only on a logarithmic plot.

The remedy is to take logarithms first:

$$
y = c\,e^{kx} \quad\Longleftrightarrow\quad \ln y = \ln c + k x .
$$

This is linear in $x$ with slope $k$ and intercept $\ln c$, so fit a least-squares line to the transformed points $(x_i, \ln y_i)$ and then recover $c = e^{\text{intercept}}$. Exercise 17 does an example.

A limitation that goes beyond the course: the logarithmic fit minimizes squared errors in $\ln y$, which are roughly *relative* errors in $y$, so it is not the same line as the direct least-squares fit of $c\,e^{kx}$. For many experiments, where the error is proportional to the size of the measurement, that is actually the better choice; but the two answers differ, and you should know which one you computed.

## 6.10 The Hessian matrix (supplementary)

This section restates the second derivative test with matrices. It goes beyond what 18.02 presents but uses only the matrix algebra of Chapter 3, and it is the form in which the test is used for functions of many variables.

### The matrix of second derivatives

At a point $(x_0, y_0)$, collect the second derivatives in a symmetric matrix, the **Hessian** of $f$:

$$
H = \begin{bmatrix} f_{xx} & f_{xy}\\ f_{yx} & f_{yy}\end{bmatrix} = \begin{bmatrix} A & B\\ B & C\end{bmatrix}.
$$

With $\mathbf{h} = \begin{bmatrix}\Delta x\\ \Delta y\end{bmatrix}$, the quadratic part of the Taylor approximation is $\tfrac12\,\mathbf{h}^{T} H \mathbf{h}$, because

$$
\begin{bmatrix}\Delta x & \Delta y\end{bmatrix}\begin{bmatrix} A & B\\ B & C\end{bmatrix}\begin{bmatrix}\Delta x\\ \Delta y\end{bmatrix} = A\,\Delta x^2 + 2B\,\Delta x\,\Delta y + C\,\Delta y^2 .
$$

The determinant of $H$ is $AC - B^2$, the quantity of the second derivative test.

### The test in terms of eigenvalues

A symmetric matrix has real eigenvalues $\lambda_1$, $\lambda_2$ with perpendicular eigenvectors. Their product is the determinant and their sum is the trace:

$$
\lambda_1 \lambda_2 = AC - B^2, \qquad \lambda_1 + \lambda_2 = A + C .
$$

If $\mathbf{u}$ is a unit eigenvector, $\mathbf{u}^{T} H \mathbf{u} = \lambda\,\mathbf{u}\cdot\mathbf{u} = \lambda$ is the second derivative of $f$ along the line through the critical point in the direction $\mathbf{u}$: the eigenvalues are the curvatures along two perpendicular "principal" directions. The test now reads naturally.

- Both eigenvalues positive: the graph curves up in every direction. Minimum. (This happens exactly when $\lambda_1\lambda_2 = AC - B^2 > 0$ and $\lambda_1 + \lambda_2 = A + C > 0$, i.e. $A > 0$.)
- Both negative: maximum.
- One positive, one negative ($AC - B^2 < 0$): up along one principal direction, down along the other. Saddle.
- An eigenvalue zero ($AC - B^2 = 0$): flat in some direction to second order. The test fails.

For $f = x^3 + y^3 - 6xy$ at $(2, 2)$, $H = \begin{bmatrix} 12 & -6\\ -6 & 12\end{bmatrix}$. Since $H\begin{bmatrix}1\\1\end{bmatrix} = \begin{bmatrix}6\\6\end{bmatrix}$ and $H\begin{bmatrix}1\\-1\end{bmatrix} = \begin{bmatrix}18\\-18\end{bmatrix}$, the eigenvalues are $6$ (along the diagonal $y = x$) and $18$ (across it). Both are positive: a minimum, curving three times as sharply across the diagonal as along it, which is why the level curves around $(2, 2)$ in Section 6.3 are ovals elongated along $y = x$. At the origin $H = \begin{bmatrix} 0 & -6\\ -6 & 0\end{bmatrix}$ has eigenvalue $-6$ along $(1, 1)$ and $+6$ along $(1, -1)$; and indeed $f(t, t) = 2t^3 - 6t^2$ goes down, while $f(t, -t) = 6t^2$ goes up.

### More variables

For $f(x_1, \ldots, x_n)$, a critical point is where all $n$ first partial derivatives vanish (in the language of Chapter 8, where the gradient is the zero vector), and $H$ is the $n\times n$ symmetric matrix of second partial derivatives. If all eigenvalues of $H$ are positive ($H$ is *positive definite*), the point is a local minimum; all negative, a local maximum; some positive and some negative, a saddle (even if another eigenvalue is zero); and if no eigenvalues have opposite signs but at least one is zero, the test is inconclusive. A practical criterion, stated here without proof (it is due to Sylvester): $H$ is positive definite exactly when the determinants of its upper-left $1\times1$, $2\times2$, ..., $n\times n$ corners are all positive. For $n = 2$ these are $A$ and $AC - B^2$, recovering Theorem 6.3. Exercise 18 applies the criterion in three variables.

## 6.11 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) Every critical point of a function is a local maximum or a local minimum. (b) If a function with partial derivatives has a local maximum at an interior point, its tangent plane there is horizontal. (c) If $AC - B^2 > 0$ at a critical point, then $A$ and $C$ have the same sign. (d) If a function on the whole plane has exactly one critical point, and that point is a local minimum, then it is the global minimum. (For (d), study $f(x, y) = x^2 + y^2(1 - x)^3$.)
2. **(Computation)** Find the critical point of $f(x, y) = x^2 + xy + y^2 - 3x$, classify it with the second derivative test, and then complete the square to show that it is the global minimum.
3. **(Computation)** Find and classify all critical points of $f(x, y) = 2x^3 - 6xy + 3y^2$. Does $f$ have a global minimum or maximum on the plane?
4. **(Computation)** Find and classify all critical points of $f(x, y) = x^4 + 2y^2 - 4xy$. Show that $f(x, y) = (x^2 - 1)^2 + 2(y - x)^2 - 1$ and deduce the global minimum.
5. **(Computation)** Find all critical points of $w = (x^3 - 8)(y^3 - 1)$ and classify them. Where the second derivative test fails, decide the type by inspecting $w$ along a line.
6. **(Concept)** For each of $f = x^2 + y^4$, $g = x^2 - y^4$ and $h = x^2 + y^3$, show that the origin is a critical point, compute $A$, $B$, $C$ there, and explain why the second derivative test is silent. Then classify each critical point directly.
7. **(Proof)** Complete the classification of Theorem 6.2 in the case $a = 0$: for $w = bxy + cy^2$, show that the origin is a saddle if $b \neq 0$ and degenerate if $b = 0$, and check that this agrees with the sign of $4ac - b^2$. Also prove that if $4ac - b^2 > 0$ then $a$ and $c$ are nonzero and have the same sign.
8. **(Derivation)** Let $f(x, y) = \cos x \cos y$. (a) Find all critical points. (b) Classify them with the second derivative test. (c) Write the quadratic approximation at $(0, 0)$ and at $(\pi/2, \pi/2)$, and compare the second with the exact value of $f(\pi/2 + 0.1, \pi/2 + 0.2)$.
9. **(Computation)** Find the global maximum and minimum of $f(x, y) = x^2 + 2y^2 - x$ on the closed unit disc $x^2 + y^2 \leq 1$.
10. **(Computation)** Find the global maximum and minimum of $f(x, y) = 3x - 4y + 2$ on the disc $x^2 + y^2 \leq 4$. Explain first why they must be on the boundary.
11. **(Computation)** (Adapted from supplementary problem 2H-3.) Find the maximum and minimum, if they exist, of $f(x, y) = x^2 + y^2 - 4x + 2y$ on the half-plane $R$: $y \geq x$.
12. **(Application)** An open-top aquarium must hold $12$ cubic decimetres. Glass for the bottom costs 3 units per square decimetre and glass for the four sides 1 unit per square decimetre. Find the dimensions of least cost, and prove that they give the global minimum.
13. **(Application)** A triangle with angles $\alpha$, $\beta$, $\gamma = \pi - \alpha - \beta$ is inscribed in a circle of radius 1. Its area is $f(\alpha, \beta) = 2\sin\alpha \sin\beta \sin(\alpha + \beta)$ (by the law of sines, the sides are $2\sin\alpha$, $2\sin\beta$, $2\sin\gamma$). Find the triangle of largest area, confirm the type of the critical point by the second derivative test, and explain why it is the global maximum.
14. **(Application)** (Adapted from Problem Set 4, Problem 4.) Three nonnegative numbers $x$, $y$, $z$ satisfy $x^2 + y^2 + z^2 = 12$. Using critical points, the second derivative test and a boundary check, find the largest and smallest possible values of $x^3 + y^3 + z^3$.
15. **(Computation)** Starting from $D(a, b)$ and differentiating with the chain rule, find the least-squares line for the points $(0, 3)$, $(1, 1)$, $(2, 2)$. Check that it passes through the centroid and compute the minimum value of $D$.
16. **(Proof)** (Adapted from supplementary problems 2G-2 and 2H-2.) (a) Use the fact that $\sum_{i=1}^n (x_i - u)^2 \geq 0$ for every number $u$ to prove that $n\sum x_i^2 - (\sum x_i)^2 \geq 0$, with equality only when all $x_i$ are equal. (b) Deduce that the normal equations have exactly one solution unless all $x_i$ are equal, and that this solution minimizes $D$. (c) If all $x_i$ equal the same number $x_0$, describe all the minimizers of $D$ and explain geometrically.
17. **(Computation)** (a) Fit $y = c\,e^{kx}$ to the points $(0, 1)$, $(1, e)$, $(2, e^3)$ by fitting a least-squares line to $(x_i, \ln y_i)$. (b) Now fit the simpler model $y = e^{kx}$ to the same points by minimizing $D(k) = \sum (y_i - e^{k x_i})^2$ directly. Show that with $u = e^k$ the condition $D'(k) = 0$ becomes the cubic $2u^3 + (1 - 2e^3)u - e = 0$, and solve it numerically. (c) Compare with the logarithmic method for the model $y = e^{kx}$, which minimizes $\sum (\ln y_i - k x_i)^2$.
18. **(Computation, beyond the course)** Show that the only critical point of $f(x, y, z) = x^2 + 2y^2 + 3z^2 + 2xy + 2yz$ is the origin, write down the Hessian matrix, and use the leading-corner determinants to classify the critical point. Confirm by writing $f$ as a sum of squares.

### Solutions

> **Solution 6.1**
>
> (a) False. For $z = x^2 - y^2$ the origin is a critical point ($z_x = 2x$, $z_y = -2y$ vanish there) but a saddle: $z > 0$ on the $x$-axis and $z < 0$ on the $y$-axis.
>
> (b) True. By Theorem 6.1, $f_x = f_y = 0$ at an interior local maximum, and the tangent plane $z = z_0 + f_x(x - x_0) + f_y(y - y_0)$ becomes $z = z_0$.
>
> (c) True. $AC - B^2 > 0$ gives $AC > B^2 \geq 0$, so $AC > 0$: neither is zero, and they have the same sign.
>
> (d) False. For $f = x^2 + y^2(1 - x)^3$: $f_x = 2x - 3y^2(1 - x)^2$ and $f_y = 2y(1 - x)^3$. $f_y = 0$ forces $y = 0$ or $x = 1$. If $x = 1$, $f_x = 2 \neq 0$, so no critical point. If $y = 0$, $f_x = 2x = 0$ gives $x = 0$. The only critical point is $(0, 0)$. There $f_{xx} = 2 + 6y^2(1 - x) = 2$, $f_{xy} = -6y(1 - x)^2 = 0$, $f_{yy} = 2(1 - x)^3 = 2$, so $AC - B^2 = 4 > 0$ and $A > 0$: a local minimum with $f = 0$. But $f(4, 1) = 16 + 1\cdot(-3)^3 = -11 < 0$, and $f(4, y) = 16 - 27y^2 \to -\infty$. In one variable a lone critical point that is a local minimum must be the global minimum (the function would otherwise have to turn around, creating another critical point); in two variables the function can "go around" the hill, and this is why the boundary-and-infinity analysis of Section 6.6 cannot be skipped.

> **Solution 6.2**
>
> $f_x = 2x + y - 3$ and $f_y = x + 2y$. The second equation gives $x = -2y$; substituting into the first, $-4y + y = 3$, so $y = -1$ and $x = 2$. The critical point is $(2, -1)$ with $f(2, -1) = 4 - 2 + 1 - 6 = -3$.
>
> $A = f_{xx} = 2$, $B = f_{xy} = 1$, $C = f_{yy} = 2$; $AC - B^2 = 3 > 0$ and $A > 0$: a local minimum.
>
> Completing the square in $x$: $x^2 + xy - 3x = \left(x + \tfrac{y}{2} - \tfrac32\right)^2 - \left(\tfrac{y}{2} - \tfrac32\right)^2$. Then $f = \left(x + \tfrac{y}{2} - \tfrac32\right)^2 - \tfrac{y^2}{4} + \tfrac{3y}{2} - \tfrac94 + y^2 = \left(x + \tfrac{y}{2} - \tfrac32\right)^2 + \tfrac34\left(y^2 + 2y\right) - \tfrac94$, and $\tfrac34(y^2 + 2y) = \tfrac34(y + 1)^2 - \tfrac34$. So
>
> $f(x, y) = \left(x + \tfrac{y}{2} - \tfrac32\right)^2 + \tfrac34 (y + 1)^2 - 3.$
>
> Both squares are $\geq 0$ and vanish together only at $y = -1$, $x = 2$. So $f \geq -3$ everywhere: $(2, -1)$ is the global minimum. Check at $(0, 0)$: $\tfrac94 + \tfrac34 - 3 = 0 = f(0, 0)$.

> **Solution 6.3**
>
> $f_x = 6x^2 - 6y$ and $f_y = -6x + 6y$. The second gives $y = x$; then $6x^2 - 6x = 0$, $x(x - 1) = 0$, so $x = 0$ or $x = 1$. Critical points: $(0, 0)$ with $f = 0$, and $(1, 1)$ with $f = 2 - 6 + 3 = -1$.
>
> $f_{xx} = 12x$, $f_{xy} = -6$, $f_{yy} = 6$. At $(0, 0)$: $AC - B^2 = 0 - 36 = -36 < 0$, a saddle. At $(1, 1)$: $AC - B^2 = 72 - 36 = 36 > 0$ with $A = 12 > 0$, a local minimum.
>
> There is no global maximum or minimum: along the $x$-axis $f(x, 0) = 2x^3$ tends to $+\infty$ as $x \to \infty$ and to $-\infty$ as $x \to -\infty$.

> **Solution 6.4**
>
> $f_x = 4x^3 - 4y$, $f_y = 4y - 4x$. The second gives $y = x$; then $4x^3 - 4x = 0$, $x(x - 1)(x + 1) = 0$. Critical points: $(0, 0)$, $(1, 1)$, $(-1, -1)$.
>
> $f_{xx} = 12x^2$, $f_{xy} = -4$, $f_{yy} = 4$. At $(0, 0)$: $AC - B^2 = 0 - 16 = -16$, a saddle. At $(\pm1, \pm1)$: $AC - B^2 = 48 - 16 = 32 > 0$ with $A = 12 > 0$, local minima, with $f = 1 + 2 - 4 = -1$.
>
> Identity: $(x^2 - 1)^2 = x^4 - 2x^2 + 1$ and $2(y - x)^2 = 2y^2 - 4xy + 2x^2$; adding and subtracting 1 gives $x^4 + 2y^2 - 4xy$. Since both squares are $\geq 0$, $f \geq -1$, with equality when $x^2 = 1$ and $y = x$. The global minimum $-1$ is attained at both $(1, 1)$ and $(-1, -1)$. There is no global maximum ($f(x, 0) = x^4 \to \infty$).

> **Solution 6.5**
>
> $w_x = 3x^2(y^3 - 1)$ and $w_y = 3y^2(x^3 - 8)$. From $w_x = 0$: $x = 0$ or $y = 1$. If $x = 0$, then $w_y = 3y^2(-8) = 0$ forces $y = 0$: the point $(0, 0)$. If $y = 1$, then $w_y = 3(x^3 - 8) = 0$ forces $x = 2$: the point $(2, 1)$.
>
> Second derivatives: $w_{xx} = 6x(y^3 - 1)$, $w_{xy} = 9x^2y^2$, $w_{yy} = 6y(x^3 - 8)$.
>
> At $(2, 1)$: $A = 12\cdot 0 = 0$, $B = 9\cdot 4\cdot 1 = 36$, $C = 6\cdot 0 = 0$, so $AC - B^2 = -1296 < 0$: a saddle (with $w = 0$).
>
> At $(0, 0)$: $A = B = C = 0$, so $AC - B^2 = 0$ and the test fails. Inspect: $w(0, 0) = (-8)(-1) = 8$. Along the $x$-axis, $w(x, 0) = -(x^3 - 8) = 8 - x^3$, which is larger than 8 for $x < 0$ and smaller than 8 for $x > 0$. Every disc around the origin contains both kinds of point, so the origin is a (degenerate) saddle.

> **Solution 6.6**
>
> In each case the first partial derivatives vanish at the origin: $f_x = 2x$, $f_y = 4y^3$; $g_x = 2x$, $g_y = -4y^3$; $h_x = 2x$, $h_y = 3y^2$.
>
> Second derivatives at the origin: for $f$, $f_{xx} = 2$, $f_{xy} = 0$, $f_{yy} = 12y^2 = 0$; for $g$, $2$, $0$, $-12y^2 = 0$; for $h$, $2$, $0$, $6y = 0$. All three have $A = 2$, $B = 0$, $C = 0$, so $AC - B^2 = 0$. The quadratic parts are all $x^2$, which vanishes along the $y$-axis, so second-order information cannot decide what happens along that axis; the higher terms decide.
>
> $f = x^2 + y^4 \geq 0 = f(0, 0)$: a minimum (strict, since $f = 0$ only at the origin). For $g$, $g(x, 0) = x^2 > 0$ and $g(0, y) = -y^4 < 0$ for nonzero $x$, $y$: a saddle. For $h$, $h(0, y) = y^3$ takes both signs near $0$: neither a maximum nor a minimum, so a degenerate saddle.

> **Solution 6.7**
>
> Let $a = 0$, so $w = bxy + cy^2$ and $4ac - b^2 = -b^2$.
>
> If $c \neq 0$, complete the square in $y$: $cy^2 + bxy = c\left(y + \tfrac{b}{2c}x\right)^2 - \tfrac{b^2}{4c}x^2 = \tfrac{1}{4c}\left[(2cy + bx)^2 - b^2x^2\right]$. If $b \neq 0$, the bracket is a difference of squares and takes both signs: at $x = 0$, $y = 1$ it equals $(2c)^2 = 4c^2 > 0$, while at $x = 1$, $y = -b/(2c)$ the first square is $(-b + b)^2 = 0$ and the bracket equals $-b^2 < 0$. Both signs occur, so $w$ takes both signs: a saddle, matching $4ac - b^2 = -b^2 < 0$. If $b = 0$, $w = cy^2$ vanishes along the whole $x$-axis: degenerate, matching $4ac - b^2 = 0$.
>
> If $c = 0$, then $w = bxy$. For $b \neq 0$, $w(t, t) = bt^2$ and $w(t, -t) = -bt^2$ have opposite signs: a saddle, matching $-b^2 < 0$. (If also $b = 0$, $w$ is identically zero, excluded in Theorem 6.2.)
>
> Finally, if $4ac - b^2 > 0$ then $4ac > b^2 \geq 0$, so $ac > 0$: neither $a$ nor $c$ is zero, and they have the same sign. In particular the case $a = 0$ can never give a maximum or minimum, as found above.

> **Solution 6.8**
>
> (a) $f_x = -\sin x \cos y$ and $f_y = -\cos x \sin y$. If $\sin x = 0$ ($x = k\pi$), then $\cos x = \pm 1 \neq 0$, so $f_y = 0$ needs $\sin y = 0$: $y = m\pi$. If instead $\cos y = 0$ ($y = \tfrac{\pi}{2} + m\pi$), then $\sin y = \pm1$, so $f_y = 0$ needs $\cos x = 0$: $x = \tfrac{\pi}{2} + k\pi$. Critical points: $(k\pi, m\pi)$ and $(\tfrac{\pi}{2} + k\pi, \tfrac{\pi}{2} + m\pi)$ for integers $k$, $m$.
>
> (b) $f_{xx} = -\cos x\cos y$, $f_{xy} = \sin x \sin y$, $f_{yy} = -\cos x \cos y$. At $(k\pi, m\pi)$: $\cos x\cos y = (-1)^{k + m}$ and $\sin x = 0$, so $A = C = -(-1)^{k+m}$, $B = 0$, $AC - B^2 = 1 > 0$. If $k + m$ is even, $A = -1 < 0$: a maximum with $f = 1$; if odd, $A = 1 > 0$: a minimum with $f = -1$. At $(\tfrac{\pi}{2} + k\pi, \tfrac{\pi}{2} + m\pi)$: $\cos x = 0$, so $A = C = 0$ and $B = \sin x \sin y = \pm 1$, giving $AC - B^2 = -1 < 0$: saddles, with $f = 0$.
>
> (c) At $(0, 0)$: $f \approx 1 + \tfrac12(-x^2 - y^2) = 1 - \tfrac{x^2 + y^2}{2}$. (Multiplying the one-variable expansions $(1 - \tfrac{x^2}{2} + \cdots)(1 - \tfrac{y^2}{2} + \cdots)$ gives the same terms up to second order; the next term, $\tfrac{x^2y^2}{4}$, is of fourth order.) At $(\tfrac{\pi}{2}, \tfrac{\pi}{2})$, with $u = x - \tfrac{\pi}{2}$, $v = y - \tfrac{\pi}{2}$: $f \approx 0 + \tfrac12(0 + 2\cdot 1\cdot uv + 0) = uv$. Exactly, $\cos(\tfrac{\pi}{2} + u) = -\sin u$, so $f = \sin u \sin v$. For $u = 0.1$, $v = 0.2$: $uv = 0.02$, while $\sin(0.1)\sin(0.2) \approx 0.09983 \times 0.19867 \approx 0.01983$. The level curve $f = 0$ near this saddle is the pair of lines $u = 0$, $v = 0$, the crossing predicted by $uv$.

> **Solution 6.9**
>
> **Interior.** $f_x = 2x - 1$, $f_y = 4y$, so $(\tfrac12, 0)$, inside the disc, with $f = \tfrac14 - \tfrac12 = -\tfrac14$.
>
> **Boundary.** Parametrize $x = \cos t$, $y = \sin t$: $g(t) = \cos^2 t + 2\sin^2 t - \cos t = 1 + \sin^2 t - \cos t = 2 - \cos^2 t - \cos t$. With $u = \cos t \in [-1, 1]$, $g = 2 - u^2 - u$, whose derivative $-2u - 1$ vanishes at $u = -\tfrac12$, with $g = 2 - \tfrac14 + \tfrac12 = \tfrac94$. At the endpoints, $u = 1$ gives $g = 0$ (the point $(1, 0)$) and $u = -1$ gives $g = 2$ (the point $(-1, 0)$). The value $u = -\tfrac12$ corresponds to $(-\tfrac12, \pm\tfrac{\sqrt3}{2})$.
>
> **Compare.** Candidates: $-\tfrac14$, $\tfrac94$, $0$, $2$. The disc is closed and bounded, so the extremes exist. Global minimum $-\tfrac14$ at $(\tfrac12, 0)$; global maximum $\tfrac94$ at $(-\tfrac12, \pm\tfrac{\sqrt3}{2})$. Check: $f(-\tfrac12, \tfrac{\sqrt3}{2}) = \tfrac14 + \tfrac32 + \tfrac12 = \tfrac94$.

> **Solution 6.10**
>
> $f_x = 3$ and $f_y = -4$ are never zero, so there are no critical points; since the disc is closed and bounded the extremes exist, so they must lie on the boundary circle. With $x = 2\cos t$, $y = 2\sin t$: $g(t) = 6\cos t - 8\sin t + 2$, $g'(t) = -6\sin t - 8\cos t = 0$ when $\tan t = -\tfrac43$, i.e. $(\cos t, \sin t) = (\tfrac35, -\tfrac45)$ or $(-\tfrac35, \tfrac45)$. Then $g = 6\cdot\tfrac35 + 8\cdot\tfrac45 + 2 = 12$ at $(\tfrac65, -\tfrac85)$, and $g = -10 + 2 = -8$ at $(-\tfrac65, \tfrac85)$. Maximum $12$, minimum $-8$. Geometric check: $3x - 4y = \langle 3, -4\rangle\cdot\langle x, y\rangle$ is largest when $\langle x, y\rangle$ points along $\langle 3, -4\rangle$ (Chapter 1), with value $|\langle 3, -4\rangle|\cdot 2 = 10$.

> **Solution 6.11**
>
> **Interior.** $f_x = 2x - 4$, $f_y = 2y + 2$, so the only critical point of $f$ is $(2, -1)$. It is not in $R$, since $-1 < 2$. So there are no critical points inside $R$.
>
> **Boundary.** The boundary is the line $y = x$; parametrize $x = y = t$. Then $g(t) = 2t^2 - 4t + 2t = 2t^2 - 2t$, $g'(t) = 4t - 2 = 0$ at $t = \tfrac12$, a minimum of $g$ with value $-\tfrac12$. $g$ has no maximum.
>
> **Infinity.** $f = (x - 2)^2 + (y + 1)^2 - 5$ tends to $+\infty$ as $(x, y)$ moves far away in any direction. So $f$ has no maximum on $R$. Its minimum exists (outside a large disc $f$ is larger than $-\tfrac12$, and inside the disc, intersected with $R$, the extreme value theorem applies), and it cannot be in the interior (no critical points there), so it is on the boundary: $-\tfrac12$ at $(\tfrac12, \tfrac12)$.
>
> Geometric check: $f + 5$ is the squared distance to $(2, -1)$. The closest point of $R$ is the foot of the perpendicular from $(2, -1)$ to $y = x$, namely $(\tfrac12, \tfrac12)$, at squared distance $(1.5)^2 + (1.5)^2 = 4.5$, giving $f = -0.5$.

> **Solution 6.12**
>
> Let the base be $x$ by $y$ and the height $z$ (decimetres, all positive), with $xyz = 12$. Cost: bottom $3xy$; front and back $2xz$; left and right $2yz$. So $w = 3xy + 2xz + 2yz$, and with $z = 12/(xy)$, $w(x, y) = 3xy + \dfrac{24}{y} + \dfrac{24}{x}$.
>
> $w_x = 3y - \dfrac{24}{x^2} = 0$ gives $y = 8/x^2$; $w_y = 3x - \dfrac{24}{y^2} = 0$ then gives $3x = 24\cdot\dfrac{x^4}{64} = \dfrac{3x^4}{8}$, so (dividing by $3x > 0$) $x^3 = 8$, $x = 2$, $y = 2$, $z = 12/4 = 3$. Cost $w(2, 2) = 12 + 12 + 12 = 36$.
>
> Second derivatives: $w_{xx} = 48/x^3 = 6$, $w_{xy} = 3$, $w_{yy} = 48/y^3 = 6$; $AC - B^2 = 36 - 9 = 27 > 0$, $A > 0$: local minimum.
>
> Global: if $x \leq \tfrac23$ then $24/x \geq 36$; if $y \leq \tfrac23$ then $24/y \geq 36$; if $xy \geq 12$ then $3xy \geq 36$; in each case the other terms are positive, so $w > 36$. On the closed bounded set $x \geq \tfrac23$, $y \geq \tfrac23$, $xy \leq 12$ the minimum exists, is at most 36, and so is not on its edge; it is the critical point. Outside the set $w > 36$. The cheapest aquarium is $2 \times 2$ at the base and $3$ high, costing 36 units. (Again the three cost terms are equal.)

> **Solution 6.13**
>
> The triangle needs $\alpha > 0$, $\beta > 0$, $\alpha + \beta < \pi$; call this open triangle $T$. Using $\frac{\partial}{\partial\alpha}\big[\sin\alpha\sin(\alpha + \beta)\big] = \cos\alpha\sin(\alpha + \beta) + \sin\alpha\cos(\alpha + \beta) = \sin(2\alpha + \beta)$ (the sine addition formula):
>
> $f_\alpha = 2\sin\beta\,\sin(2\alpha + \beta)$, and similarly $f_\beta = 2\sin\alpha\,\sin(\alpha + 2\beta)$.
>
> In $T$, $\sin\alpha > 0$ and $\sin\beta > 0$, so critical points need $\sin(2\alpha + \beta) = 0$ and $\sin(\alpha + 2\beta) = 0$. Since $0 < 2\alpha + \beta = \alpha + (\alpha + \beta) < 2\pi$, the first forces $2\alpha + \beta = \pi$; likewise $\alpha + 2\beta = \pi$. Subtracting, $\alpha = \beta$, and then $\alpha = \beta = \tfrac{\pi}{3}$: the equilateral triangle, with area $f = 2\left(\tfrac{\sqrt3}{2}\right)^3 = \tfrac{3\sqrt3}{4} \approx 1.299$.
>
> Second derivatives: $f_{\alpha\alpha} = 4\sin\beta\cos(2\alpha + \beta)$, $f_{\alpha\beta} = 2\cos\beta\sin(2\alpha + \beta) + 2\sin\beta\cos(2\alpha + \beta) = 2\sin(2\alpha + 2\beta)$, $f_{\beta\beta} = 4\sin\alpha\cos(\alpha + 2\beta)$. At $(\tfrac{\pi}{3}, \tfrac{\pi}{3})$: $A = 4\cdot\tfrac{\sqrt3}{2}\cdot(-1) = -2\sqrt3$, $B = 2\sin\tfrac{4\pi}{3} = -\sqrt3$, $C = -2\sqrt3$. $AC - B^2 = 12 - 3 = 9 > 0$, $A < 0$: a local maximum.
>
> Global: $f$ is continuous on the closed triangle $\alpha \geq 0$, $\beta \geq 0$, $\alpha + \beta \leq \pi$, so it has a maximum there. On the three edges $f = 0$ (one of $\sin\alpha$, $\sin\beta$, $\sin(\alpha + \beta)$ is zero), while $f > 0$ inside. So the maximum is inside, at a critical point, and the only one is the equilateral triangle.

> **Solution 6.14**
>
> **Reduce to two variables.** Solve for $z = \sqrt{12 - x^2 - y^2} =: s$, so $f(x, y) = x^3 + y^3 + (12 - x^2 - y^2)^{3/2}$ on the quarter disc $Q$: $x \geq 0$, $y \geq 0$, $x^2 + y^2 \leq 12$.
>
> **Critical points.** Since $\partial s/\partial x = -x/s$, $f_x = 3x^2 + \tfrac32 s\cdot(-2x) = 3x(x - s)$ and $f_y = 3y(y - s)$. So $x = 0$ or $x = s$, and $y = 0$ or $y = s$. The four combinations give $(0, 0)$ with $s = \sqrt{12}$; $(0, \sqrt6)$ (from $y^2 = 12 - y^2$); $(\sqrt6, 0)$; and $(2, 2)$ (from $x = y$, $x^2 = 12 - 2x^2$). Values: $f(0, 0) = 12^{3/2} = 24\sqrt3 \approx 41.57$; $f(0, \sqrt6) = f(\sqrt6, 0) = 6\sqrt6 + 6\sqrt6 = 12\sqrt6 \approx 29.39$; $f(2, 2) = 8 + 8 + 8 = 24$.
>
> **Second derivative test.** $f_{xx} = 6x - 3s + \dfrac{3x^2}{s}$, $f_{xy} = \dfrac{3xy}{s}$, $f_{yy} = 6y - 3s + \dfrac{3y^2}{s}$. At $(0, 0)$: $A = C = -6\sqrt3$, $B = 0$, $AC - B^2 = 108 > 0$, $A < 0$: a local maximum. At $(0, \sqrt6)$: $A = -3\sqrt6$, $B = 0$, $C = 6\sqrt6 - 3\sqrt6 + 3\sqrt6 = 6\sqrt6$, $AC - B^2 = -108 < 0$: a saddle (similarly at $(\sqrt6, 0)$). At $(2, 2)$: $s = 2$, $A = 12 - 6 + 6 = 12$, $B = 6$, $C = 12$, $AC - B^2 = 108 > 0$, $A > 0$: a local minimum. (Note that $(0, 0)$ is a corner of $Q$; the partial derivatives still vanish there, which is why the course's solution treats it as a critical point.)
>
> **Boundary.** $Q$ has three edges. On the arc $x^2 + y^2 = 12$ (where $z = 0$), put $x = \sqrt{12}\cos t$, $y = \sqrt{12}\sin t$, $0 \leq t \leq \tfrac{\pi}{2}$: $g(t) = 24\sqrt3(\cos^3 t + \sin^3 t)$, $g'(t) = 72\sqrt3\,\sin t\cos t(\sin t - \cos t)$, zero at $t = 0, \tfrac{\pi}{4}, \tfrac{\pi}{2}$, with values $24\sqrt3$, $24\sqrt3\cdot 2\left(\tfrac{\sqrt2}{2}\right)^3 = 12\sqrt6$, $24\sqrt3$. On the edge $x = 0$: $h(y) = y^3 + (12 - y^2)^{3/2}$, $h'(y) = 3y(y - \sqrt{12 - y^2})$, zero at $y = 0$ and $y = \sqrt6$, with values $24\sqrt3$ and $12\sqrt6$, and $h(\sqrt{12}) = 24\sqrt3$. The edge $y = 0$ is the same by symmetry.
>
> **Conclusion.** All candidate values are $24\sqrt3$, $12\sqrt6$ and $24$. The largest sum of cubes is $24\sqrt3$, when one number is $2\sqrt3$ and the others are 0; the smallest is $24$, when all three numbers equal 2. Check: $3\cdot 2^2 = 12$ and $(2\sqrt3)^2 = 12$.

> **Solution 6.15**
>
> $D(a, b) = (3 - b)^2 + (1 - a - b)^2 + (2 - 2a - b)^2$. By the chain rule,
>
> $\dfrac{\partial D}{\partial a} = -2(1 - a - b) - 4(2 - 2a - b) = 10a + 6b - 10$, and $\dfrac{\partial D}{\partial b} = -2(3 - b) - 2(1 - a - b) - 2(2 - 2a - b) = 6a + 6b - 12$.
>
> Setting both to zero: $5a + 3b = 5$ and $a + b = 2$. Subtracting three times the second from the first: $2a = -1$, so $a = -\tfrac12$ and $b = \tfrac52$. The line is $y = -\tfrac12 x + \tfrac52$.
>
> Centroid: $(\bar x, \bar y) = (1, 2)$, and $-\tfrac12 + \tfrac52 = 2$. Predictions $2.5, 2, 1.5$; residuals $0.5, -1, 0.5$ (sum 0); $D = 0.25 + 1 + 0.25 = 1.5$.

> **Solution 6.16**
>
> (a) Expand: $\sum (x_i - u)^2 = n u^2 - 2\big(\sum x_i\big)u + \sum x_i^2$. This quadratic in $u$ has positive leading coefficient $n$ and is never negative. A quadratic $Pu^2 + 2Qu + R$ with $P > 0$ that is never negative has at most one real root, so its discriminant satisfies $Q^2 - PR \leq 0$ (the quadratic formula). Here $P = n$, $Q = -\sum x_i$, $R = \sum x_i^2$, so $(\sum x_i)^2 - n\sum x_i^2 \leq 0$. Equality means the quadratic has a real root $u$, i.e. $\sum(x_i - u)^2 = 0$, which forces every $x_i = u$: all equal.
>
> (b) The normal equations have coefficient matrix $\begin{bmatrix}\sum x_i^2 & \sum x_i\\ \sum x_i & n\end{bmatrix}$ with determinant $n\sum x_i^2 - (\sum x_i)^2$, positive by (a) unless all $x_i$ are equal; a $2\times 2$ system with nonzero determinant has exactly one solution (Chapter 3). At that critical point, $A = 2\sum x_i^2$, $B = 2\sum x_i$, $C = 2n$, so $AC - B^2 = 4\big(n\sum x_i^2 - (\sum x_i)^2\big) > 0$ and $C = 2n > 0$ (so $A > 0$ too): a local minimum. Because $D$ is a polynomial of degree two, it equals its quadratic expansion about the critical point exactly, and that expansion is the minimum value plus a positive definite quadratic form; so the minimum is global.
>
> (c) If every $x_i = x_0$, then $D = \sum (y_i - (a x_0 + b))^2$ depends on $a$ and $b$ only through $m = ax_0 + b$, and as a function of $m$ it is smallest at $m = \bar y$. So every line with $a x_0 + b = \bar y$, that is, every non-vertical line through the point $(x_0, \bar y)$, is a minimizer: infinitely many. Geometrically, the data lie on the vertical line $x = x_0$, and no line of the form $y = ax + b$ can be singled out as following them; the "right" answer, the vertical line, cannot be written in that form.

> **Solution 6.17**
>
> (a) The transformed points are $(0, 0)$, $(1, 1)$, $(2, 3)$. For the line $Y = kx + B$ with $B = \ln c$: $\sum x_i = 3$, $\sum Y_i = 4$, $\sum x_i^2 = 5$, $\sum x_i Y_i = 0 + 1 + 6 = 7$, $n = 3$. Normal equations: $5k + 3B = 7$, $3k + 3B = 4$. Subtracting: $2k = 3$, $k = \tfrac32$; then $3B = 4 - \tfrac92 = -\tfrac12$, $B = -\tfrac16$. So $y = e^{-1/6}e^{3x/2} \approx 0.8465\,e^{1.5x}$.
>
> (b) $D(k) = (1 - 1)^2 + (e - e^k)^2 + (e^3 - e^{2k})^2$. Differentiating: $D'(k) = -2e^k(e - e^k) - 4e^{2k}(e^3 - e^{2k})$. With $u = e^k > 0$, $D'(k) = 0$ becomes $u(e - u) + 2u^2(e^3 - u^2) = 0$; dividing by $u$, $e - u + 2e^3u - 2u^3 = 0$, i.e. $2u^3 + (1 - 2e^3)u - e = 0$. Numerically $1 - 2e^3 \approx -39.171$. The cubic $p(u) = 2u^3 - 39.171u - e$ is negative at $u = 0$, decreases until $u = \sqrt{39.171/6} \approx 2.555$ and increases afterwards, so it has exactly one positive root; by bisection or Newton's method it is $u \approx 4.4599$ (check: $2(4.4599)^3 \approx 177.42$ and $39.171 \cdot 4.4599 \approx 174.70$, difference $\approx 2.72 \approx e$). So $k = \ln u \approx 1.4951$. Even in this tiny example the direct method needs a numerical solver (or Cardano's formula for cubics); with more data points or a free constant $c$ it is hopeless by hand.
>
> (c) Minimizing $\sum(\ln y_i - kx_i)^2 = (0 - 0)^2 + (1 - k)^2 + (3 - 2k)^2$: the derivative $-2(1 - k) - 4(3 - 2k) = 10k - 14$ vanishes at $k = 1.4$. The logarithmic method gives $k = 1.4$, the direct method $k \approx 1.495$. They differ because they measure error differently: the direct fit is dominated by the large value $e^3 \approx 20$, while the logarithmic fit treats relative errors at all three points alike.

> **Solution 6.18**
>
> $f_x = 2x + 2y$, $f_y = 2x + 4y + 2z$, $f_z = 2y + 6z$. Setting these to zero: $x = -y$ and $z = -y/3$; substituting in the second, $-2y + 4y - \tfrac{2y}{3} = \tfrac{4y}{3} = 0$, so $y = 0$, then $x = z = 0$. The only critical point is the origin, where $f = 0$.
>
> Hessian (constant, since $f$ is quadratic): $H = \begin{bmatrix} 2 & 2 & 0\\ 2 & 4 & 2\\ 0 & 2 & 6\end{bmatrix}$. Leading-corner determinants: $2$; $\ 2\cdot 4 - 2\cdot 2 = 4$; $\ \det H = 2(4\cdot 6 - 2\cdot 2) - 2(2\cdot 6 - 2\cdot 0) + 0 = 40 - 24 = 16$. All positive, so $H$ is positive definite and the origin is a local minimum.
>
> Sum of squares: $(x + y)^2 + (y + z)^2 + 2z^2 = x^2 + 2xy + y^2 + y^2 + 2yz + z^2 + 2z^2 = f$. So $f \geq 0 = f(0, 0, 0)$ everywhere, with equality only when $z = 0$, $y = -z = 0$, $x = -y = 0$: the origin is the global minimum.

## 6.12 Summary

To optimize a function of two variables, first find the points where its tangent plane is horizontal, the critical points, by solving $f_x = 0$ and $f_y = 0$ together. Every interior local maximum or minimum is a critical point (Theorem 6.1), but a critical point may also be a saddle, where the graph rises in some directions and falls in others, or a degenerate point that needs closer study.

To classify a critical point, look at the second-order part of the Taylor expansion, a quadratic form. Completing the square shows that a quadratic form $ax^2 + bxy + cy^2$ is a sum of squares (minimum or maximum) or a difference of squares (saddle) according to the sign of $4ac - b^2$ (Theorem 6.2). In terms of the second derivatives $A = f_{xx}$, $B = f_{xy}$, $C = f_{yy}$ at the critical point, $4ac - b^2$ becomes $AC - B^2$, which gives the second derivative test (Theorem 6.3). In matrix language $AC - B^2$ is the determinant of the Hessian, and the test asks for the signs of its eigenvalues.

Local information is not global. Global extremes are found by comparing values at interior critical points, on each piece of the boundary (with corners), and in the limits where variables leave their range or grow without bound.

Least squares is a minimization problem in the unknown coefficients. For a line $y = ax + b$, minimizing $D(a, b) = \sum (y_i - ax_i - b)^2$ gives the normal equations, a $2\times 2$ linear system whose solution is the global minimum unless all $x_i$ are equal. For any trial function that is linear in its coefficients (a parabola, a plane, $a_0 + a_1x + a_2/x$) the same method gives a square linear system; for exponentials, take logarithms first.

- Critical point: $f_x = f_y = 0$; tangent plane horizontal.
- Second derivative test at a critical point: $AC - B^2 > 0$, $A > 0$: local minimum; $AC - B^2 > 0$, $A < 0$: local maximum; $AC - B^2 < 0$: saddle; $AC - B^2 = 0$: no conclusion.
- Global extrema: critical points, boundary (parametrize each piece, include corners), infinity; compare values.
- Least-squares line: $(\sum x_i^2)a + (\sum x_i)b = \sum x_iy_i$ and $(\sum x_i)a + nb = \sum y_i$; the line passes through $(\bar x, \bar y)$.
- Linear least squares in general: one equation $\partial D/\partial a_k = 0$ per unknown coefficient, a square linear system.

Common mistakes: solving only one equation of the pair (or replacing the pair by their sum); dividing by a variable that might be zero; evaluating $A$, $B$, $C$ as functions instead of at the critical point; declaring a local minimum global without checking the boundary and infinity; forgetting the corners of a region; treating $x$ and $y$ rather than $a$ and $b$ as the unknowns in least squares; expanding the squares in $D$ before differentiating.

Chapter 7 develops the total differential and the chain rule, which Chapter 8 uses to define gradients; Chapter 9 returns to optimization when the variables are tied together by a constraint, with the method of Lagrange multipliers.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Materials used for this chapter:

- Lecture 9 video transcript, 18.02 Fall 2007 (Denis Auroux): the approximation formula, why both partial derivatives vanish at an extremum, the definition of a critical point, the warning to keep two equations, completing the square on a quadratic example, the saddle point, and least-squares interpolation (unknowns $a$ and $b$, choice of vertical squared deviations, normal equations, exponential fits and Moore's law, fitting a parabola).
- Lecture 10 video transcript, 18.02 Fall 2007 (Auroux): local and global extrema and the need to check the boundary and infinity, contour-plot signatures of critical points, completing the square for $ax^2 + bxy + cy^2$, the discriminant derivation, degenerate critical points, the second derivative test and its justification by quadratic approximation, and the example $x + y + 1/(xy)$ in the first quadrant.
- 18.02SC Notes: Critical Points (Jeremy Orloff): horizontal tangent planes, the three model quadratics, the cardboard box of minimum material.
- 18.02SC Mattuck Notes: Second Derivative Test (Arthur Mattuck): statement of the test, the quadratic-function lemma and its proof, the special-case proof and the argument for general functions; Mattuck Notes: Least Squares Interpolation: the least-squares line, normal equations and their averaged form, fitting by linear combinations of given functions, fitting a plane, and the requirement that coefficients enter linearly.
- 18.02SC Worked Examples: Second derivative test; Least squares interpolation. Problems and solutions: Critical points; Second derivative test; Least Squares Interpolation.
- Recitation 22 (Christine Breiner, least squares and the parabola challenge problem), Recitation 23 (Joel Lewis, second derivative test), Recitation 24 (Joel Lewis, the box of least cardboard and why the second derivative test does not certify a global minimum): transcripts.
- 18.02SC Problem Set 4 and its Part II solutions (Problems 4 and 5); the supplementary problems and solutions, sections 2G (Least-squares interpolation) and 2H (Max-min: second derivative criterion; boundary curves).
- OCW course pages: Session 28 (Optimization Problems), Session 29 (Least Squares), Session 30 (Second Derivative Test), Session 31 (Example).

Exercises 11, 14 and 16 are adapted from the problems named in their statements; Exercise 13 is modelled on the trigonometric two-angle optimization of Problem Set 4, Problem 5. All numbers in the worked examples and exercises, and all solutions, are the author's. The following go beyond the course's own presentation and are the author's: the warning about points where partial derivatives do not exist, the remainder argument sketched in "How rigorous is this?", the explicit compact-set arguments for global minima, the arithmetic-geometric mean checks, the example $x^2 + y^2(1 - x)^3$ in Exercise 1, the remarks on overfitting and on the logarithmic fit measuring relative error, and all of Section 6.10 (supplementary: Hessian matrix, eigenvalues and Sylvester's criterion, a standard result of linear algebra).
