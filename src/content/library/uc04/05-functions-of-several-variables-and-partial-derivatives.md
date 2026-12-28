## 5.1 When one number depends on two

Until now the unknowns of this course have been vectors, planes and curves in space. Calculus, though, is about *functions*, and most quantities that matter depend on more than one input. The temperature at a point on the surface of the Earth depends on longitude and on latitude. The pressure of a gas depends on its temperature and on its volume. The cost of a box depends on its length, its width and its height. Prof. Auroux opens the unit on functions of several variables (18.02, Lecture 8) with exactly this remark: so far the course has done geometry in space, and now it turns to studying functions.

The single-variable toolkit has three parts: the graph of $y = f(x)$, the derivative as the slope of the graph, and the approximation $f(x) \approx f(x_0) + f'(x_0)(x - x_0)$ near a point. This chapter builds the matching three parts for a function of two variables:

- the **graph** becomes a surface in space, and we also learn a cheaper picture on flat paper, the **contour plot**;
- the **derivative** splits into two **partial derivatives**, one for each variable;
- the **tangent line** becomes a **tangent plane**, and the approximation formula becomes $\Delta f \approx f_x\,\Delta x + f_y\,\Delta y$.

Everything later in the course (critical points in Chapter 6, the chain rule in Chapter 7, the gradient in Chapter 8) rests on the last item, so we will not rush it.

### What a function of two variables is

A **function of two variables** is a rule that takes a pair of numbers $(x, y)$ and returns one number $f(x, y)$. The names of the variables are arbitrary. The set of pairs where the rule makes sense is the **domain**, and, as with one variable, a formula often hides a restriction. Three examples from the lecture show the typical sources of trouble: $f(x, y) = \sqrt{y}$ needs $y \ge 0$; $f(x, y) = 1/(xy)$ needs $xy \ne 0$; and $f(x, y) = x^2y^2$ is defined everywhere.

> **Worked example 5.1: domain and values**
>
> Let $g(x, y) = \dfrac{\sqrt{9 - x^2 - y^2}}{x - y}$.
>
> The square root needs $9 - x^2 - y^2 \ge 0$, that is $x^2 + y^2 \le 9$: the closed disc of radius 3 centred at the origin. The denominator must not vanish, so $x \ne y$: we remove the diagonal line $y = x$ from that disc. The domain is the disc minus a chord.
>
> Values: $g(2, 1) = \sqrt{9 - 4 - 1}/(2 - 1) = \sqrt{4}/1 = 2$ and $g(1, 2) = \sqrt{4}/(1 - 2) = -2$. Swapping the inputs changed the sign, so the order of the inputs matters. The point $(3, 3)$ is outside the domain for two reasons: $9 + 9 > 9$, and $3 = 3$.

Real-world functions routinely have more inputs: temperature might depend on $(x, y, z)$ and on time $t$ as well. Lecture 8 makes the key remark that all the tools of the unit "work exactly the same way no matter how many variables you have". We draw pictures only for two variables, because a graph needs one dimension for each input plus one for the output. Section 5.10 returns to three inputs.

## 5.2 The graph of a function of two variables

**Definition.** The **graph** of $f$ is the set of points $(x, y, z)$ in space with $z = f(x, y)$. To build it, go to the point $(x, y)$ in the horizontal plane, compute $z = f(x, y)$, and go up (or down, if $z < 0$) to height $z$. Doing this for every $(x, y)$ in the domain produces a surface.

Plotting a handful of points rarely reveals the shape. Both the lecture and the notes on functions of two variables (18.02SC, Session 24) recommend a systematic alternative: cut the surface by planes and look at the curves you get. A **trace** or **cross-section** is the curve where the graph meets a plane such as $x = a$ (a vertical plane parallel to the $yz$-plane), $y = b$ (vertical, parallel to the $xz$-plane) or $z = c$ (horizontal). A few well-chosen traces usually fix the shape.

> **Worked example 5.2: the graph of $z = 6 - x^2 - 2y^2$**
>
> *Vertical slice $x = 0$* (the $yz$-plane): $z = 6 - 2y^2$, a parabola opening downward with top at height 6.
>
> *Vertical slice $y = 0$* (the $xz$-plane): $z = 6 - x^2$, again a downward parabola with top at height 6, but wider than the first one: it reaches height 0 at $x = \pm\sqrt{6} \approx \pm 2.45$, whereas the first reaches 0 at $y = \pm\sqrt{3} \approx \pm 1.73$.
>
> *Horizontal slice $z = 0$* (where the surface meets the $xy$-plane): $6 - x^2 - 2y^2 = 0$, i.e. $x^2 + 2y^2 = 6$. This is an ellipse with semi-axes $\sqrt{6}$ along $x$ and $\sqrt{3}$ along $y$.
>
> *General horizontal slice* $z = c$: $x^2 + 2y^2 = 6 - c$. For $c < 6$ this is an ellipse that shrinks as $c$ rises, and for $c = 6$ it is the single point $(0, 0)$. For $c > 6$ there is no point at all, because $x^2 + 2y^2$ cannot be negative.
>
> Together: a smooth dome whose peak $(0, 0, 6)$ is its highest point, with elliptical, not circular, horizontal slices. Sample points: $f(0, 0) = 6$, $f(1, 1) = 3$, $f(2, 0) = 2$, $f(0, 2) = -2$.

<!-- visual:f5-1 -->

Figure 5.1 draws the three families of slices together with the surface they build. Notice that the $y$-direction is steeper: for the same horizontal distance of 1 from the peak, the height drops by 1 along $x$ but by 2 along $y$. Keep this in mind; it is the first hint of what partial derivatives will measure.

For comparison, the lecture's example $f(x, y) = 1 - x^2 - y^2$ has circular horizontal slices $x^2 + y^2 = 1 - c$, because the formula only involves $x$ and $y$ through the combination $x^2 + y^2$, the squared distance from the $z$-axis. Such a graph is a **surface of revolution**: spin the parabola $z = 1 - y^2$ about the $z$-axis. Our dome $6 - x^2 - 2y^2$ treats $x$ and $y$ differently, so it is not a surface of revolution.

### A caution about graphs

A graph in 3D, drawn on flat paper, is hard to read. The lecture says it plainly: "you see immediately what the big problem with graphs will be", because features hide behind other features. Sketching by hand is for understanding shape; for detail, use a computer. This difficulty is the reason Section 5.4 introduces a second picture.

## 5.3 A gallery of standard surfaces

A small family of formulas appears again and again in this course. The course's "Gallery of graphs" lists the quadric surfaces; the ones that are graphs of functions $z = f(x, y)$ are the ones we use most. We study each through its slices.

**A plane.** $f(x, y) = -y$ (the lecture's first example) does not involve $x$ at all, so the graph is $z = -y$. In the $yz$-plane it is a line sloping down with slope $-1$, and moving in the $x$ direction changes nothing: the surface is that line copied along the $x$-axis, a tilted plane containing the $x$-axis. More generally $z = ax + by + c$ is a plane (compare Chapter 2: it is $ax + by - z = -c$, with normal vector $(a, b, -1)$).

**The paraboloid (bowl).** $f(x, y) = x^2 + y^2$, or more generally the *elliptic paraboloid* $z = ax^2 + by^2$ with $a, b > 0$. Slices: $x = 0$ gives $z = by^2$, $y = 0$ gives $z = ax^2$ (upward parabolas), and $z = c > 0$ gives the ellipse $ax^2 + by^2 = c$. A bowl with its lowest point at the origin. The upside-down bowl is $z = c_0 - ax^2 - by^2$, like Worked example 5.2.

**The saddle.** $f(x, y) = y^2 - x^2$, the *hyperbolic paraboloid* $z = by^2 - ax^2$ of the gallery. In the $yz$-plane ($x = 0$) it is the upward parabola $z = y^2$; in the $xz$-plane ($y = 0$) it is the downward parabola $z = -x^2$. So the origin is a minimum if you walk along $y$ and a maximum if you walk along $x$, like the middle of a mountain pass. Its horizontal slice at height 0 is $y^2 = x^2$, i.e. the two crossing lines $y = x$ and $y = -x$; at height $c \ne 0$ it is a hyperbola, $y^2 - x^2 = c$.

**The cone.** $f(x, y) = \sqrt{x^2 + y^2}$: the height equals the distance from the $z$-axis. Slices $z = c$ are circles of radius $c$; the slice $y = 0$ is $z = |x|$, a "V". It has a sharp point at the origin, a fact that matters in Section 5.9.

Other quadric surfaces in the gallery (the ellipsoid $\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1$, the hyperboloids of one and two sheets, the elliptic cone) are not graphs of a single function $z = f(x, y)$ in general: over a point $(x, y)$ they can have two heights, or none. A graph must pass the "vertical line test": every vertical line meets it at most once. Such surfaces are best handled as *level surfaces* of a function of three variables (Section 5.10).

> **Worked example 5.3: recognizing a surface from its slices**
>
> What is the graph of $z = 4 + x^2 - 3y^2$?
>
> Slice $y = 0$: $z = 4 + x^2$, an upward parabola with its bottom at height 4. Slice $x = 0$: $z = 4 - 3y^2$, a downward parabola with its top at height 4. One direction curves up and the other curves down through the same point $(0, 0, 4)$: this is a saddle centred at height 4. It resembles $y^2 - x^2$ with the roles of $x$ and $y$ interchanged, raised by 4, and with a steeper $y$ direction.
>
> Check the level curve through the saddle height, $z = 4$: $x^2 - 3y^2 = 0$, i.e. $y = \pm x/\sqrt{3}$, two crossing lines. At $z = 7$ the level curve is $x^2 - 3y^2 = 3$, a hyperbola opening along the $x$-axis (it crosses the $x$-axis at $\pm\sqrt{3}$); at $z = 1$ it is $x^2 - 3y^2 = -3$, a hyperbola opening along the $y$-axis (crossing at $y = \pm 1$).

<!-- visual:f5-2 -->

In Figure 5.2 each surface is shown with its two vertical traces through the origin, drawn in a contrasting colour. Look for the one thing that distinguishes the bowl, the dome and the saddle: the *directions* in which the traces bend.

> **Warning: slices lie by omission.** A saddle's two main traces are a parabola up and a parabola down, but a trace along another line through the origin can be different from both. On the saddle $z = y^2 - x^2$ take the vertical plane over the line $y = 2x$: there $z = 4x^2 - x^2 = 3x^2$, upward. Over the line $x = 2y$: $z = y^2 - 4y^2 = -3y^2$, downward. Over $y = x$: $z = 0$, flat. Looking at only the slices $x = 0$ and $y = 0$ would not tell you about these. Chapter 6 comes back to this when it classifies critical points.

## 5.4 Level curves and contour plots

### The real problem: drawing a surface on paper

A mountain is a function of two variables: the altitude $f(x, y)$ above each point of the map. Hikers do not carry 3D models; they carry a flat map with curves labelled 500 m, 600 m and so on. Lecture 8 makes the same point: "each of these lines tells you how you could move to stay at a constant height". That map is a **contour plot**.

**Definition.** The **level curve** of $f$ at level $c$ is the set of points $(x, y)$ in the domain where $f(x, y) = c$. It lives in the $xy$-plane. A **contour plot** is a set of level curves for regularly spaced levels $c$ (say $c = 0, 1, 2, \ldots$), each labelled with its value.

Where does the level curve sit on the graph? The horizontal plane $z = c$ slices the graph in a curve at height $c$; the level curve is that slice **projected down** to the $xy$-plane. Do this for several $c$ and "squish them all up", as the lecture puts it, and you have the contour plot. In the notation of the course notes: the traces $z = $ const are "generally called level curves".

### Reading a contour plot

1. **Each point of the plane lies on exactly one level curve,** the one labelled with the value of $f$ there. Two different level curves cannot meet, because a point cannot have two values. (The apparent exception, the crossing lines of a saddle, is a single level curve that crosses itself.)
2. **Values between curves are in between.** A point halfway between the curves labelled 1 and 2 has a value roughly 1.5. This is faster than measuring a 3D graph.
3. **Direction of change.** Move in the $+x$ direction from a point. If you cross towards a higher label, $f$ is increasing in $x$ there. This sign information is the qualitative content of the partial derivative $f_x$; the same holds for $y$.
4. **Spacing measures steepness.** If the levels are chosen with equal gaps, curves that are close together mean that $f$ changes quickly over a short distance: a steep slope. Widely spaced curves mean a gentle slope. The lecture's $f(x, y) = -y$ gives evenly spaced horizontal lines, because the slope is constant.
5. **Labels matter.** The contour plots of $x^2 + y^2$ and of $1 - x^2 - y^2$ look the same: concentric circles. Only the labels tell you that the first increases outward and the second decreases outward.

> **Worked example 5.4: the contour plot of $f = 6 - x^2 - 2y^2$**
>
> The level curve at level $c$ is the ellipse $x^2 + 2y^2 = 6 - c$, which crosses the $x$-axis at $x = \pm\sqrt{6 - c}$ and the $y$-axis at $y = \pm\sqrt{(6 - c)/2}$. Using levels $c = 6, 5, 4, 3, 2, 0, -2$:
>
> | Level $c$ | $6 - c$ | $x$-intercept $\sqrt{6 - c}$ | $y$-intercept $\sqrt{(6 - c)/2}$ |
> |---|---|---|---|
> | 6 | 0 | 0 (a single point) | 0 |
> | 5 | 1 | 1.000 | 0.707 |
> | 4 | 2 | 1.414 | 1.000 |
> | 3 | 3 | 1.732 | 1.225 |
> | 2 | 4 | 2.000 | 1.414 |
> | 0 | 6 | 2.449 | 1.732 |
> | -2 | 8 | 2.828 | 2.000 |
>
> Spacing along the $x$-axis: from level 6 to 5 the gap is 1.000; from 5 to 4 it is $1.414 - 1 = 0.414$; from 4 to 3 it is $0.318$; from 3 to 2 it is $0.268$. The curves crowd together as we move outward: the dome is flat at the top and steepens as we leave it.
>
> Sanity check against calculus we already know: along the $y = 0$ slice, $z = 6 - x^2$ has slope $-2x$. Around $x = 1.57$ (the middle of the gap between levels 4 and 3) the slope has size $2 \times 1.57 = 3.15$, so a height change of 1 needs a horizontal distance of about $1/3.15 = 0.317$, matching the measured gap 0.318.

<!-- visual:f5-3 -->

Figure 5.3 shows this contour plot beside the graph. Notice how the same crowding is visible in both: the graph's side gets steeper exactly where the contour lines bunch up.

> **Worked example 5.5: the level curves of $f = xy$**
>
> The level curve at level $c$ is $xy = c$. For $c = 0$ it is the pair of coordinate axes ($x = 0$ or $y = 0$). For $c > 0$ it is a hyperbola in quadrants I and III; for $c < 0$ a hyperbola in quadrants II and IV. The curves for $c$ and $-c$ are mirror images. (This is the course's own level-curve problem for $z = xy$, Session 25.)
>
> Now take the point $P = (2, -3)$. There $f = -6$, so $P$ lies on the hyperbola $xy = -6$, i.e. $y = -6/x$, in quadrant IV. If we step right, to $(2.5, -3)$, $f = -7.5$: lower. If we step up, to $(2, -2.5)$, $f = -5$: higher. So at $P$, $f$ decreases with $x$ and increases with $y$. We can check this with the formula instead of the plot: $f = xy$ gives $f_x = y = -3 < 0$ and $f_y = x = 2 > 0$, which we will meet properly in Section 5.5.

<!-- visual:f5-4 -->

Figure 5.4 gathers the level curves of the four functions of this section so that you can compare their signatures: parallel lines for a plane, concentric ellipses for a bowl or dome, two crossing lines (the zero level) with hyperbolas on either side for a saddle, and four hyperbolic branches for $xy$.

> **Key idea: contour plots**
>
> A level curve $f(x, y) = c$ is where the graph of $f$ has height $c$, projected to the $xy$-plane. A contour plot shows the whole surface as a map. Labels tell you which way $f$ increases; closeness of the curves tells you where $f$ changes quickly; a point where a level line crosses itself is typically a saddle (a mountain pass), and Chapter 6 makes that precise.
>
> A contour plot of a physical quantity is called an *isotherm* map for temperature, an *isobar* map for pressure and so on. The coloured temperature maps of a weather forecast are contour plots whose level curves are the boundaries between colours.

## 5.5 Partial derivatives

### The real problem: which variable changed?

A contour plot tells you *qualitatively* whether $f$ rises or falls when you step east or north. Often we need *how fast*. For one variable the answer is the derivative. For two variables there is an immediate obstacle, which Lecture 8 states plainly: we can change $x$, or change $y$, or change both, and $f$ will in general respond differently to each. So instead of one derivative we get one derivative per variable.

### Definition

Recall the one-variable derivative as a limit of rates of change:

$$
f'(x) = \lim_{\Delta x \to 0} \frac{f(x + \Delta x) - f(x)}{\Delta x}.
$$

**Definition.** The **partial derivative of $f$ with respect to $x$** at the point $(x_0, y_0)$ is

$$
\frac{\partial f}{\partial x}(x_0, y_0) = f_x(x_0, y_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x,\, y_0) - f(x_0, y_0)}{\Delta x},
$$

and the partial derivative **with respect to $y$** is

$$
\frac{\partial f}{\partial y}(x_0, y_0) = f_y(x_0, y_0) = \lim_{\Delta y \to 0} \frac{f(x_0,\, y_0 + \Delta y) - f(x_0, y_0)}{\Delta y}.
$$

In the first limit $y$ is frozen at $y_0$ and only $x$ moves; in the second the roles are swapped. The curly symbol $\partial$ is read "partial" (or "del"); it is not a straight $d$ and not a $\Delta$. Lecture 8 stresses that it signals a derivative in which only one variable is allowed to vary at a time, the others being missing, hence *partial*.

**Notation.** All of the following mean the same thing: $f_x(x_0, y_0)$, $\dfrac{\partial f}{\partial x}(x_0, y_0)$, $\left.\dfrac{\partial f}{\partial x}\right|_{(x_0, y_0)}$, and, when $w = f(x, y)$ is called $w$, $\dfrac{\partial w}{\partial x}$ and $w_x$. The notes of Mattuck point out that the form $\partial w/\partial x$ is common in science and engineering, where one deals with relations between variables without naming the function. A subscript $0$ outside a bracket, as in $(\partial w/\partial x)_0$, means "evaluated at the base point".

The partial derivatives are themselves functions of $(x, y)$: at each point you get a new number.

### The geometry: slopes of slices

Fix $y = y_0$. The one-variable function $x \mapsto f(x, y_0)$ is a **partial function**. Its graph is the curve in which the vertical plane $y = y_0$ cuts the surface, exactly the traces of Section 5.2. The partial derivative $f_x(x_0, y_0)$ is the ordinary derivative of this partial function, so it is the **slope of the trace** in the $x$-direction at the point $P = (x_0, y_0, f(x_0, y_0))$. Likewise $f_y$ is the slope of the trace in the plane $x = x_0$.

Analogy: stand on a hillside. Facing east, $f_x$ is how steeply the ground rises under your feet in that direction; facing north, $f_y$. Where the analogy fails: there are infinitely many directions on a hillside, and two numbers cannot, on their face, describe the slope in all of them. Chapter 8 shows that they can, but only because of the approximation formula of Section 5.8.

### How to compute: freeze the other variable

Because $f_x$ is an ordinary derivative of a partial function, the computing rule is the lecture's: *treat $y$ as a constant and differentiate with respect to $x$*. All the one-variable rules (sum, product, quotient, chain) apply, with the frozen variable acting as a number.

> **Worked example 5.6: a partial derivative straight from the definition**
>
> Let $f(x, y) = x^2 + 3xy$ and find $f_x(1, 2)$ and $f_y(1, 2)$. First $f(1, 2) = 1 + 6 = 7$.
>
> For $f_x$, freeze $y = 2$: $f(1 + h, 2) = (1 + h)^2 + 6(1 + h) = 7 + 8h + h^2$. So $\dfrac{f(1 + h, 2) - f(1, 2)}{h} = \dfrac{8h + h^2}{h} = 8 + h \to 8$.
>
> For $f_y$, freeze $x = 1$: $f(1, 2 + k) = 1 + 3(2 + k) = 7 + 3k$, so the quotient is $3k/k = 3$ for every $k \ne 0$, with limit 3.
>
> By the freezing rule: $f_x = 2x + 3y$, which is $2 + 6 = 8$ at $(1, 2)$; $f_y = 3x$, which is $3$. Both methods agree.

> **Worked example 5.7: the rules in action**
>
> Let $f(x, y) = x^2y + 3xy^2 - y^3$.
>
> Freeze $y$ (so $y$, $y^2$, $y^3$ are constants): $f_x = 2xy + 3y^2$. Freeze $x$: $f_y = x^2 + 6xy - 3y^2$.
>
> At $(1, 2)$: $f = 2 + 12 - 8 = 6$, $f_x = 4 + 12 = 16$, $f_y = 1 + 12 - 12 = 1$.
>
> Numerical sanity check with the definition and a small step $h = 0.001$: $f(1.001, 2) = 6.016002\ldots$, so $\dfrac{f(1.001, 2) - 6}{0.001} \approx 16.002$, close to 16. Likewise $\dfrac{f(1, 2.001) - 6}{0.001} \approx 1.0$.
>
> A second function, with the product and chain rules: $g(x, y) = x\,e^{xy}$. Freezing $y$ and using the product rule, $g_x = e^{xy} + x \cdot y\,e^{xy} = (1 + xy)\,e^{xy}$. Freezing $x$ (so $x$ is a constant factor and the chain rule gives $\frac{d}{dy}e^{xy} = x\,e^{xy}$): $g_y = x \cdot x\,e^{xy} = x^2 e^{xy}$. At $(1, 0)$: $g_x = 1$ and $g_y = 1$.

### What the numbers mean

> **Worked example 5.8: slopes on the dome**
>
> For $f(x, y) = 6 - x^2 - 2y^2$ (Section 5.2): $f_x = -2x$ and $f_y = -4y$. At $(1, 1)$, $f = 3$, $f_x = -2$, $f_y = -4$.
>
> Check on the traces. The trace in the plane $y = 1$ is $z = 6 - x^2 - 2 = 4 - x^2$; its derivative at $x = 1$ is $-2$. The trace in the plane $x = 1$ is $z = 6 - 1 - 2y^2 = 5 - 2y^2$; its derivative at $y = 1$ is $-4$. Both agree with the partial derivatives.
>
> Reading: near $(1, 1)$, moving east by a small amount $\Delta x$ lowers $f$ by about $2\,\Delta x$, and moving north by $\Delta y$ lowers it by about $4\,\Delta y$. The $y$ direction is twice as steep, as the contour spacing of Figure 5.3 suggested. Also the signs match the contour plot: both are negative since we are on the far side of the peak.

<!-- visual:f5-5 -->

Figure 5.5 shows the two vertical slices through the point $(1, 1, 3)$ with the tangent line to each. Look at the two slope triangles: both have horizontal leg 1, and their vertical legs are 2 and 4 units down.

An interactive version lets you choose the function and the point and watch the two slopes and the tangent plane change.

<!-- visual:i5-1 -->

> **Beyond the course: pressure of a gas.** For one mole of an ideal gas, the pressure is $P(T, V) = 8.314\,T/V$ pascals, with $T$ in kelvin and $V$ in cubic metres. Then $\partial P/\partial T = 8.314/V$ and $\partial P/\partial V = -8.314\,T/V^2$. At $T = 300$ K and $V = 0.025$ m$^3$: $P = 99\,768$ Pa, $\partial P/\partial T = 332.56$ Pa/K (heating at constant volume raises the pressure by about 333 pascals per kelvin) and $\partial P/\partial V = -3\,990\,720$ Pa/m$^3$ (expanding at constant temperature lowers it). The two partial derivatives answer two different physical questions about the same quantity, which is why a bare "$dP$" would be ambiguous.

### Assumptions and limitations

- A partial derivative looks only along the two coordinate directions. It does not by itself say that the function behaves well in other directions. The course returns to this in its critique of the approximation formula (Section 5.9).
- A partial derivative may fail to exist. Lecture 8 says "not every function has a derivative" and adds that the course will not worry much about it. The cone of Section 5.3 is the basic example: it has no partial derivative at its vertex (Section 5.9).
- In science, "$\partial w/\partial x$" can silently depend on *which other variables are being held constant*. Here, with $w = f(x, y)$, it is $y$. Chapter 9 treats the case where the variables are tied together.
- The same recipe works for any number of variables: "hold all the other variables constant and take the ordinary derivative" (Mattuck's notes).

## 5.6 Second partial derivatives and mixed partials

Each first partial derivative is again a function of $x$ and $y$, so we can differentiate it again. Recitation 20 says it directly: second partials are computed "by taking the derivative of the derivative". There are four of them:

$$
f_{xx} = \frac{\partial^2 f}{\partial x^2}, \qquad f_{yy} = \frac{\partial^2 f}{\partial y^2}, \qquad f_{xy}, \qquad f_{yx}.
$$

The first two differentiate twice in the same variable; they measure how the slope of a slice itself changes, i.e. the *curvature of the trace* (positive: the trace curves upward). The last two are the **mixed partials**: differentiate in one variable, then in the other.

**A notation warning.** Subscripts are read left to right: $f_{xy}$ means "first $x$, then $y$", that is $(f_x)_y$. The fraction notation is read right to left: $\dfrac{\partial^2 f}{\partial y\,\partial x} = \dfrac{\partial}{\partial y}\!\left(\dfrac{\partial f}{\partial x}\right)$, the same as $f_{xy}$. The course's solution to its partial-derivatives problem (Session 26) writes $\dfrac{\partial^2 f}{\partial x\,\partial y}$ as "the partial with respect to $x$ of $\partial f/\partial y$", consistent with this convention.

> **Worked example 5.9: all four second partials**
>
> For $f = x^2y + 3xy^2 - y^3$ of Worked example 5.7, $f_x = 2xy + 3y^2$ and $f_y = x^2 + 6xy - 3y^2$.
>
> $f_{xx} = \partial_x(2xy + 3y^2) = 2y$. $\quad f_{yy} = \partial_y(x^2 + 6xy - 3y^2) = 6x - 6y$.
>
> $f_{xy} = \partial_y(f_x) = \partial_y(2xy + 3y^2) = 2x + 6y$. $\quad f_{yx} = \partial_x(f_y) = \partial_x(x^2 + 6xy - 3y^2) = 2x + 6y$.
>
> The two mixed partials are equal. At $(1, 2)$: $f_{xx} = 4$, $f_{yy} = 6 - 12 = -6$, $f_{xy} = f_{yx} = 2 + 12 = 14$.

> **Worked example 5.10: mixed partials of an exponential**
>
> For $g = x\,e^{xy}$ (Example 5.7), $g_x = (1 + xy)e^{xy}$ and $g_y = x^2 e^{xy}$.
>
> $g_{xy} = \partial_y\big[(1 + xy)e^{xy}\big] = x\,e^{xy} + (1 + xy)\,x\,e^{xy} = (2x + x^2y)\,e^{xy}$.
>
> $g_{yx} = \partial_x\big[x^2 e^{xy}\big] = 2x\,e^{xy} + x^2\cdot y\,e^{xy} = (2x + x^2y)\,e^{xy}$.
>
> Equal again, at $(1, 0)$ both are $2$.

### Do the two orders always agree?

In both examples, and in the lecture's problem (the solution in the course shows $\partial^2 f/\partial x\partial y = \partial^2 f/\partial y\partial x = 4xy\,e^{x^2 + y^2} + 1$ for $f = e^{x^2 + y^2} + x^2 + y^2 + xy + 2y + 3$), they do. The recitation says it will hold "for all polynomial functions and all differentiable functions of several variables" in this class, adding that pathological examples exist in the textbook. We can prove the polynomial case ourselves.

> **Theorem 5.1 (mixed partials of polynomials)**
>
> If $f(x, y)$ is a polynomial, then $f_{xy} = f_{yx}$.

**Proof.** A polynomial is a sum of terms $c\,x^m y^n$ with $m, n \ge 0$ whole numbers. Differentiation is linear (the derivative of a sum is the sum of the derivatives, and constants come out), so it is enough to check one term. For $f = x^m y^n$: $f_x = m\,x^{m-1} y^n$, and then $f_{xy} = \partial_y(f_x) = m n\,x^{m-1} y^{n-1}$. In the other order, $f_y = n\,x^m y^{n-1}$ and $f_{yx} = \partial_x(f_y) = n m\,x^{m-1} y^{n-1}$. Since $mn = nm$, the two agree. (If $m = 0$ or $n = 0$ both sides are $0$.) $\blacksquare$

The general statement, which we quote without proof and which goes beyond what the course states: if $f_x$, $f_y$, $f_{xy}$ and $f_{yx}$ exist and $f_{xy}$, $f_{yx}$ are **continuous** near a point, then $f_{xy} = f_{yx}$ at that point. Exponentials, sines, logarithms and quotients are fine wherever they are defined, so in practice you may swap the order for every function you meet in this course. This is a real time-saver: you can choose whichever order is easier.

> **Beyond the course: when the order matters.** Let $g(x, y) = \dfrac{xy(x^2 - y^2)}{x^2 + y^2}$ for $(x, y) \ne (0, 0)$ and $g(0, 0) = 0$. For fixed $y$, $g(h, y)/h = y(h^2 - y^2)/(h^2 + y^2) \to -y$ as $h \to 0$, so $g_x(0, y) = -y$ and therefore $g_{xy}(0, 0) = \partial_y(-y) = -1$. For fixed $x$, $g(x, k)/k = x(x^2 - k^2)/(x^2 + k^2) \to x$ as $k \to 0$, so $g_y(x, 0) = x$ and $g_{yx}(0, 0) = 1$. The mixed partials differ at the origin. (Their continuity fails there; see Exercise 12.)

### Why second partials matter

For a function of one variable the sign of $f''$ tells you whether the graph curves up or down. For two variables the second partials do the same job for the traces, and a combination of $f_{xx}$, $f_{yy}$ and $f_{xy}$ will classify critical points in Chapter 6. For the dome $6 - x^2 - 2y^2$: $f_{xx} = -2$, $f_{yy} = -4$ and $f_{xy} = 0$: both traces curve downward, and the $y$ trace curves twice as sharply, as Figure 5.1 showed.

## 5.7 The tangent plane

### The real problem: a flat piece that fits the surface

For a curve $w = f(x)$ the tangent line at $x_0$ passes through the point and has slope $f'(x_0)$. For a surface $w = f(x, y)$ the natural analogue is a **tangent plane**: a plane that touches the graph at $P = (x_0, y_0, w_0)$, where $w_0 = f(x_0, y_0)$, and hugs it nearby. We use Mattuck's two conditions. The tangent plane

1. must pass through $P$, and
2. must contain the tangent lines to the two traces through $P$, which holds if the plane has the same slopes in the $x$ and $y$ directions as the surface.

### Derivation

Any plane through $P$ has an equation $A(x - x_0) + B(y - y_0) + C(w - w_0) = 0$ (Chapter 2). If the plane is not vertical, $C \ne 0$, and dividing by $C$ and solving for $w - w_0$ gives

$$
w - w_0 = a\,(x - x_0) + b\,(y - y_0), \qquad a = -\frac{A}{C},\ b = -\frac{B}{C}.
$$

Here $a$ and $b$ are just two constants. Now find them from condition 2. Put $y = y_0$: the plane's trace in the plane $y = y_0$ is $w - w_0 = a(x - x_0)$, a line of slope $a$. The surface's trace in the same plane has slope $f_x(x_0, y_0)$ at $P$. Equal slopes force $a = f_x(x_0, y_0)$. In the same way, setting $x = x_0$ forces $b = f_y(x_0, y_0)$.

> **Theorem 5.2 (tangent plane)**
>
> If $f_x$ and $f_y$ exist at $(x_0, y_0)$, the plane through $P = (x_0, y_0, w_0)$ with the same slopes as the surface in the $x$ and $y$ directions is
>
> $w - w_0 = f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0)$.
>
> A normal vector to this plane is $\big(f_x(x_0, y_0),\ f_y(x_0, y_0),\ -1\big)$.

Section 5.9 explains when this plane really deserves the name "tangent": existence of $f_x, f_y$ alone is not enough. The normal vector is read off the equation written as $f_x(x - x_0) + f_y(y - y_0) - (w - w_0) = 0$ (compare Chapter 2).

> **Worked example 5.11: a tangent plane and its normal**
>
> Find the tangent plane to $z = \dfrac{x^2}{y}$ at $(4, 2, 8)$.
>
> Check the point: $16/2 = 8$. Partial derivatives: $f_x = 2x/y$, $f_y = -x^2/y^2$. At $(4, 2)$: $f_x = 8/2 = 4$ and $f_y = -16/4 = -4$.
>
> The tangent plane is $z - 8 = 4(x - 4) - 4(y - 2)$. Expand: $z = 8 + 4x - 16 - 4y + 8 = 4x - 4y$. A normal vector is $(4, -4, -1)$.
>
> *Cross-check with Chapter 2.* The tangent line to the $y = 2$ trace has direction $(1, 0, f_x) = (1, 0, 4)$; to the $x = 4$ trace, $(0, 1, f_y) = (0, 1, -4)$. Their cross product is $(0\cdot(-4) - 4\cdot 1,\ 4\cdot 0 - 1\cdot(-4),\ 1\cdot 1 - 0) = (-4, 4, 1)$, which is $-1$ times the normal vector found above: parallel, as it should be.
>
> It is no accident that this plane passes through the origin: $x^2/y$ scales like a first power ($f(tx, ty) = t\,f(x, y)$), and for such functions the tangent plane at any point contains the origin. We do not need this fact; we mention it as another check.

<!-- visual:f5-6 -->

> **Worked example 5.12: the linearization**
>
> The function on the right of the tangent-plane formula, $L(x, y) = f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$, is the **linearization** of $f$ at $(x_0, y_0)$. For $f(x, y) = x\,e^{y} + y$ at $(2, 0)$: $f(2, 0) = 2$, $f_x = e^y = 1$, $f_y = x\,e^y + 1 = 3$. So $L(x, y) = 2 + (x - 2) + 3y = x + 3y$.
>
> Test at $(2.1, -0.05)$: $L = 2.1 - 0.15 = 1.95$, while $f(2.1, -0.05) = 2.1\,e^{-0.05} - 0.05 \approx 1.9476$. The difference is about $0.0024$, small compared with the changes of size $0.1$ in the inputs.

This is the heart of the chapter: near $P$, the surface is almost its tangent plane. Section 5.8 makes "almost" quantitative.

## 5.8 The approximation formula

### The real problem: small changes in the inputs

Measurements are never exact. If a quantity $w = f(x, y)$ is computed from measured values of $x$ and $y$, how much can $w$ change if $x$ and $y$ are each off by a little? And near a point where $f$ is known, how do we estimate $f$ at a neighbouring point without recomputing? The tangent plane answers both. Mattuck calls the result "the basic formula in the study of functions of several variables".

### Derivation

Write $\Delta x = x - x_0$, $\Delta y = y - y_0$ and $\Delta w = f(x, y) - f(x_0, y_0)$. If the point $(x, y)$ is near $(x_0, y_0)$, the graph is near the tangent plane (Section 5.7):

$$
f(x, y) \approx f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0).
$$

Subtract $f(x_0, y_0)$ from both sides and use the $\Delta$ notation:

> **Key idea: the approximation formula**
>
> $\Delta w \approx f_x(x_0, y_0)\,\Delta x + f_y(x_0, y_0)\,\Delta y$, when $\Delta x \approx 0$ and $\Delta y \approx 0$.
>
> The change in $w$ is the sum of two contributions: the effect of changing $x$ (rate $f_x$ times $\Delta x$) and the effect of changing $y$ (rate $f_y$ times $\Delta y$).

This is the two-variable version of $\Delta f \approx f'(x_0)\,\Delta x$ (Lecture 8 recalls the one-variable formula). The sign convention is built in: if $f_x > 0$ and $\Delta x < 0$ the first contribution is negative.

> **Worked example 5.13: estimating a value**
>
> Estimate $\sqrt{3.06^2 + 3.97^2}$ without a calculator for the square root.
>
> Take $f(x, y) = \sqrt{x^2 + y^2}$ and base point $(3, 4)$, where $f = 5$. Partial derivatives: $f_x = x/\sqrt{x^2 + y^2}$ and $f_y = y/\sqrt{x^2 + y^2}$, which at $(3, 4)$ are $3/5 = 0.6$ and $4/5 = 0.8$. The changes are $\Delta x = 0.06$, $\Delta y = -0.03$. Then
>
> $\Delta f \approx 0.6\,(0.06) + 0.8\,(-0.03) = 0.036 - 0.024 = 0.012$, so $f(3.06, 3.97) \approx 5.012$.
>
> A calculator gives $\sqrt{25.1245} = 5.01243\ldots$; the estimate is wrong by about $0.0004$.

### How good is the approximation?

The sign "$\approx$" is a promise, not a number. The course is open about it, and a numerical experiment shows what the promise means. Use the same function and base point, and move in the fixed direction $(\Delta x, \Delta y) = (2t, -t)$ for smaller and smaller $t$. The linearization is $L = 5 + 0.6\,\Delta x + 0.8\,\Delta y = 5 + 0.4\,t$.

| $t$ | exact $f$ | linearization $L$ | error $f - L$ |
|---|---|---|---|
| 0.40 | 5.23450 | 5.16000 | 0.07450 |
| 0.20 | 5.09902 | 5.08000 | 0.01902 |
| 0.10 | 5.04480 | 5.04000 | 0.00480 |
| 0.05 | 5.02121 | 5.02000 | 0.00121 |

Each halving of the step divides the error by about 4, not by 2. The error therefore shrinks like the *square* of the step, much faster than the step itself: the ratio error$/t^2$ is $0.466,\ 0.475,\ 0.480,\ 0.482$. (This is a numerical observation for one function, not a theorem of the course; the course only claims the approximation is good for small steps.) Compare the change itself: $f - 5$ is $0.2345$ at $t = 0.4$ and the error is only $0.0745$; at $t = 0.05$ the change is $0.0212$ and the error $0.0012$, a tiny fraction.

An interactive lets you pick the function, the base point and the step, and compare the true change, the linear estimate and the error.

<!-- visual:i5-2 -->

### Sensitivity and tolerances

One of the main uses of the formula: which input matters most? Mattuck's **Sensitivity Principle** states that $w = f(x, y, \ldots)$ is most sensitive, near a given point, to small changes in the variable whose partial derivative has the largest absolute value there.

> **Worked example 5.14: a tolerance**
>
> Find a square centred at $(2, 1)$ over which $w = x^2y^3$ stays within $\pm 0.08$ of its value at $(2, 1)$.
>
> At $(2, 1)$: $w = 4$, $w_x = 2xy^3 = 4$, $w_y = 3x^2y^2 = 12$. So $\Delta w \approx 4\,\Delta x + 12\,\Delta y$ and, in the worst case,
>
> $|\Delta w| \le 4\,|\Delta x| + 12\,|\Delta y|$.
>
> If $|\Delta x| \le \delta$ and $|\Delta y| \le \delta$ then $|\Delta w| \le 16\,\delta$. We want $16\,\delta \le 0.08$, so $\delta \le 0.005$. Because the formula is only approximate, take a margin: $\delta = 0.004$, giving a predicted bound $0.064$. The square is $|x - 2| \le 0.004$, $|y - 1| \le 0.004$.
>
> Check the corners. Near $(2, 1)$ both $w_x$ and $w_y$ are positive, so $w$ increases in each variable and its extremes over the square are at the two corners $(2 \pm \delta,\, 1 \pm \delta)$ with equal signs. $w(2.004, 1.004) = 4.0644\ldots$ and $w(1.996, 0.996) = 3.9364\ldots$: changes of $+0.0644$ and $-0.0636$, within $\pm 0.08$. (At $\delta = 0.005$ the worst corner already gives $0.0806$, just outside; that is why we left a margin.)
>
> Which variable should be measured more carefully? $w_y = 12$ is three times $w_x = 4$: an error in $y$ costs three times as much as an equal error in $x$. This matches the lecture's recitation on the area $xy$ near $(2, 3)$, where the larger coefficient, 3 on $\Delta x$ against 2 on $\Delta y$, showed that equal changes of $x$ matter more.

## 5.9 When does the approximation hold? Smoothness

### A fair objection

Our justification of the approximation formula had a gap. The tangent plane was built to match the slopes of the surface in *two* directions only, the $x$ and $y$ directions. Does it then match in all the other directions? Mattuck's "critique" asks exactly this. If the surface has a fold or a sharp point, it plainly cannot.

**Definition (smoothness hypothesis).** $f(x, y)$ is **smooth** at $(x_0, y_0)$ if $f_x$ and $f_y$ exist and are **continuous** in some rectangle centred at $(x_0, y_0)$.

The course states: if $f$ is smooth at $(x_0, y_0)$, the approximation formula is valid there. Almost every function you will meet (polynomials, exponentials, trigonometric functions, quotients away from zeros of the denominator) is smooth wherever it is defined. The usual way for smoothness to fail is that a partial derivative does not exist.

> **Worked example 5.15: the cone**
>
> Where is $w = \sqrt{x^2 + y^2}$ smooth?
>
> Away from the origin the formal partial derivatives are $w_x = x/\sqrt{x^2 + y^2}$ and $w_y = y/\sqrt{x^2 + y^2}$. They are continuous wherever the denominator is not zero, so $w$ is smooth at every point except possibly $(0, 0)$.
>
> At the origin the formulas break down, and the definition confirms that the partial derivative really fails to exist: $\dfrac{w(h, 0) - w(0, 0)}{h} = \dfrac{|h|}{h}$, which is $+1$ for $h > 0$ and $-1$ for $h < 0$. The two one-sided limits differ, so $w_x(0, 0)$ does not exist; the same argument kills $w_y(0, 0)$.
>
> Geometrically, the height of the graph is the distance from the $z$-axis: a cone with a sharp vertex at the origin. A cone has no tangent plane at its vertex, and no linear function approximates it there. At any other point the cone is a smooth sheet (a straight line through the vertex lies in the surface in every direction outward).

<!-- visual:f5-7 -->

Figure 5.7 shows the cone with the slice $y = 0$, the V-shaped graph of $|x|$, and the tangent plane at a point away from the origin, which hugs the cone along an entire straight line through the vertex.

### Why the formula is true: a two-step argument

Here is the non-geometric argument in the notes, which works with any number of variables. We want the change in $w$ as we go from $P = (x_0, y_0)$ to $R = (x_0 + \Delta x,\ y_0 + \Delta y)$. Go in two legs: first horizontally to $Q = (x_0 + \Delta x,\ y_0)$, then vertically to $R$. Then $\Delta w = \Delta w_1 + \Delta w_2$, the change on each leg.

On the first leg only $x$ varies, so we have a one-variable function $f(x, y_0)$ and the one-variable formula gives $\Delta w_1 \approx f_x(x_0, y_0)\,\Delta x$. On the second leg only $y$ varies, with $x$ frozen at $x_0 + \Delta x$: $\Delta w_2 \approx f_y(x_0 + \Delta x,\ y_0)\,\Delta y$. Here is where smoothness enters: since $f_y$ is *continuous*, $f_y(x_0 + \Delta x, y_0)$ is close to $f_y(x_0, y_0)$ when $\Delta x$ is small, so we may replace it, and the replacement error is (a small number) times $\Delta y$: small even compared with the already small step $\Delta y$. Adding the two legs gives the formula.

> **Worked example 5.16: the two legs, numerically**
>
> Take $f = \sqrt{x^2 + y^2}$, $P = (3, 4)$, $\Delta x = 0.06$, $\Delta y = -0.03$ (Worked example 5.13).
>
> Leg 1: $f(3.06, 4) = \sqrt{25.3636} = 5.03623$, so $\Delta w_1 = 0.03623$; the formula gives $f_x(3, 4)\,\Delta x = 0.6 \times 0.06 = 0.036$.
>
> Leg 2: $f(3.06, 3.97) = 5.01243$, so $\Delta w_2 = 5.01243 - 5.03623 = -0.02380$. The leg-2 formula uses $f_y$ at the *new* $x$: $f_y(3.06, 4) = 4/5.03623 = 0.79424$, and $0.79424 \times (-0.03) = -0.02383$. Replacing it by $f_y(3, 4) = 0.8$ gives $-0.024$, a difference of $0.0002$.
>
> Total: $\Delta w = 0.03623 - 0.02380 = 0.01243$, against the formula's $0.012$.

The argument is not yet a proof: "$\approx$" would need to be replaced by explicit error bounds, usually with the one-variable Mean Value Theorem (the notes say this and send the reader to the textbook). It does explain *why* continuity of the partials is the right hypothesis, and why the same reasoning works for $w = f(x, y, z)$.

> **Warning.** Existence of the partial derivatives at a point is **not** enough. Exercise 17 gives a function with $f_x(0, 0) = f_y(0, 0) = 0$ that is not even continuous at the origin, so no tangent plane approximates it there. The smoothness hypothesis, continuity of the partials, is what rules this out.

## 5.10 Functions of three variables

A function of three variables $w = f(x, y, z)$, such as the temperature of a room, has no graph we can draw: it would need four dimensions. The picture that replaces the contour plot is the **level surface**: the set of points $(x, y, z)$ where $f(x, y, z) = c$. Lecture 12 of the course (Fall 2007) draws such a level surface and notes that the gradient vector is perpendicular to it, a fact we meet in Chapter 8. For now we only need the idea of a level surface.

> **Worked example 5.17: three families of level surfaces**
>
> $w = x + 2y + 3z$: the level surface $w = c$ is the plane $x + 2y + 3z = c$. These planes are parallel, with common normal vector $(1, 2, 3)$, the vector of coefficients.
>
> $w = x^2 + y^2 + z^2$: the level surface $w = c$ is the sphere of radius $\sqrt{c}$ about the origin (empty for $c < 0$, a single point for $c = 0$).
>
> $w = x^2 + y^2 - z^2$: for $c = 1$, $x^2 + y^2 - z^2 = 1$ is a hyperboloid of one sheet (a cooling tower); for $c = -1$ it is a hyperboloid of two sheets (two bowls facing each other); for $c = 0$ it is the cone $x^2 + y^2 = z^2$. Compare the gallery in Section 5.3.

Partial derivatives are defined by the same recipe: "hold all the other variables constant and take the ordinary derivative" (Mattuck's partial-derivatives notes). The approximation formula has one more term:

$$
\Delta w \approx w_x\,\Delta x + w_y\,\Delta y + w_z\,\Delta z, \qquad \text{if } \Delta x,\ \Delta y,\ \Delta z \approx 0.
$$

The geometric argument (a tangent plane to a graph) is unavailable in three variables, which is why Mattuck insists on the two-leg argument of Section 5.9: it extends leg by leg to three variables, with smoothness meaning that all three partials are continuous near the point.

> **Worked example 5.18: a rectangular box**
>
> The sides of a box are measured as $a = 2$, $b = 3$, $c = 5$ (in cm). The volume is $V = abc = 30$ cm$^3$. To which measurement is $V$ most sensitive?
>
> $V_a = bc = 15$, $V_b = ac = 10$, $V_c = ab = 6$, so $\Delta V \approx 15\,\Delta a + 10\,\Delta b + 6\,\Delta c$. The largest coefficient belongs to the *shortest* side, $a$: if each measurement is off by $0.01$ the volume can be off by up to $(15 + 10 + 6)(0.01) = 0.31$ cm$^3$, of which $0.15$ comes from the side of length 2. This is intuitive once you picture a box: adding a thin slab to its largest face adds more than adding the same thickness to a small face, and the largest face is the one perpendicular to the shortest side.
>
> A specific change: $a = 2.02$, $b = 2.97$, $c = 5.01$ gives $\Delta V \approx 15(0.02) + 10(-0.03) + 6(0.01) = 0.3 - 0.3 + 0.06 = 0.06$, so $V \approx 30.06$; the exact product is $2.02 \times 2.97 \times 5.01 = 30.056994$.

Note how the first two contributions cancel exactly; a quantity can be insensitive to a *combined* change in its inputs even when it is sensitive to each individually.

## 5.11 Exercises

1. **(Concept)** Let $g(x, y) = \dfrac{\ln(4 - x^2 - y^2)}{\sqrt{x - y}}$. Describe the domain of $g$ as a region of the plane. Evaluate $g(1, 0)$ and explain why $g(0, 1)$ and $g(2, 0)$ are undefined.
2. **(Concept)** Let $f(x, y) = x^2$. Describe the level curves $f = c$ for $c > 0$, $c = 0$ and $c < 0$, and describe the graph of $f$ in words. What are $f_x$ and $f_y$, and how does each show up in the picture?
3. **(Computation)** Sketch $z = x^2 + 4y^2 - 4$ using the traces $x = 0$, $y = 0$ and the horizontal slices $z = -4$, $z = 0$, $z = 5$. Give the semi-axes of the slices and name the surface.
4. **(Computation)** For $f(x, y) = y - x^2$: describe the level curves, find the level curve through $(2, 1)$, and decide from the contour picture whether $f$ increases or decreases in the $x$ and $y$ directions at $(2, 1)$. Confirm with $f_x$ and $f_y$.
5. **(Concept)** A contour plot of $f$ consists of concentric circles about the origin. The circles of radii 1, 2, 4 and 8 carry the labels 3, 2, 1 and 0. (a) Is $f$ increasing or decreasing as you move away from the origin? (b) Where is the surface steepest? (c) What are the signs of $f_x$ and $f_y$ at $(3, 0)$, and what is a rough estimate of $f_x(3, 0)$?
6. **(Computation)** Using only the limit definition, find $f_x(2, 1)$ and $f_y(2, 1)$ for $f(x, y) = x^2 - xy$. Check with the freezing rule.
7. **(Computation)** Compute $f_x$ and $f_y$ for $f(x, y) = x^2e^{3y} + \sin(xy)$ and evaluate both at $(1, 0)$.
8. **(Computation)** For $f(x, y) = \arctan(y/x)$ (with $x \ne 0$) find $f_x$, $f_y$ and the second partials. Verify that $f_{xy} = f_{yx}$ and that $f_{xx} + f_{yy} = 0$.
9. **(Application)** A metal plate has temperature $T(x, y) = 50 - x^2 - 3y^2$ degrees Celsius at the point $(x, y)$ (coordinates in metres). (a) Describe the isotherm through $(1, 1)$. (b) Find $T_x$ and $T_y$ at $(1, 1)$ with units and interpret their signs. (c) A sensor moves from $(1, 1)$ to $(1.1, 0.95)$. Estimate the temperature change and compare with the exact value.
10. **(Computation)** For $f(x, y) = \ln(1 + x^2y)$ compute $f_{xy}$ and $f_{yx}$ and check that they agree. Evaluate at $(1, 1)$.
11. **(Proof)** Let $f(x, y) = u(x)\,v(y)$ be a product of a differentiable function of $x$ alone and a differentiable function of $y$ alone. Prove that $f_{xy} = f_{yx} = u'(x)\,v'(y)$ and apply this to $f = x^3e^{2y}$.
12. **(Proof)** Let $g(x, y) = \dfrac{xy(x^2 - y^2)}{x^2 + y^2}$ for $(x, y) \ne (0, 0)$ and $g(0, 0) = 0$. (a) Compute $g_x(0, y)$ and $g_y(x, 0)$ from the definition and deduce $g_{xy}(0, 0)$ and $g_{yx}(0, 0)$. (b) For $(x, y) \ne (0, 0)$ one finds $g_{xy} = \dfrac{x^6 + 9x^4y^2 - 9x^2y^4 - y^6}{(x^2 + y^2)^3}$. Show that this has no limit at $(0, 0)$, so $g_{xy}$ is not continuous there.
13. **(Computation)** Find the equation of the tangent plane to $z = \sqrt{x^2 + 3y^2}$ at $(1, 1, 2)$ and a normal vector.
14. **(Computation)** Use the linearization from Exercise 13 to estimate $\sqrt{1.04^2 + 3(0.97)^2}$ and compare with the true value.
15. **(Application)** Two resistors in parallel give $R = \dfrac{R_1R_2}{R_1 + R_2}$. With $R_1 = 100\ \Omega$ and $R_2 = 200\ \Omega$, find the partial derivatives of $R$, say which resistor's tolerance matters more, and bound the error in $R$ if each resistor is off by at most $2\ \Omega$.
16. **(Computation)** For $w = x^2 + 2y^2 + 3z^2$: describe the level surface through $(1, 1, 1)$, compute $w_x, w_y, w_z$ there, and estimate $w(1.01, 0.98, 1.02)$.
17. **(Concept)** Let $f(x, y) = \dfrac{xy}{x^2 + y^2}$ for $(x, y) \ne (0, 0)$ and $f(0, 0) = 0$. Show that $f_x(0, 0)$ and $f_y(0, 0)$ both exist, but that $f$ is not continuous at the origin and so the approximation formula cannot hold there.
18. **(Concept)** True or false? Give a reason or a counterexample. (a) Two different level curves of the same function can intersect. (b) If $f_x(a, b) = 0$ and $f_y(a, b) = 0$ and $f$ is smooth at $(a, b)$, the tangent plane at $(a, b)$ is horizontal. (c) For $f(x, y) = 3x - 2y + 5$, the approximation formula $\Delta f \approx f_x\Delta x + f_y\Delta y$ is exact. (d) $f_x(a, b)$ is the slope of the graph of $f$ at $(a, b, f(a, b))$ in every direction.

### Solutions

> **Solution 5.1**
>
> The logarithm needs $4 - x^2 - y^2 > 0$, so $x^2 + y^2 < 4$: the open disc of radius 2 about the origin. The square root in the denominator needs $x - y \ge 0$, and the denominator must not be $0$, so $x - y > 0$, i.e. $y < x$. The domain is the part of the open disc lying strictly below the line $y = x$.
>
> $g(1, 0) = \ln(4 - 1)/\sqrt{1 - 0} = \ln 3 \approx 1.0986$.
>
> $g(0, 1)$: here $x - y = -1 < 0$, so the square root of a negative number is undefined. $g(2, 0)$: $4 - 4 - 0 = 0$, so $\ln 0$ is undefined (and the point is on the boundary circle, not inside the disc).

> **Solution 5.2**
>
> $x^2 = c$. For $c > 0$ this is the two vertical lines $x = \pm\sqrt{c}$ (parallel to the $y$-axis); for $c = 0$ the single line $x = 0$ (the $y$-axis); for $c < 0$ there is no solution, so the level set is empty. The lines crowd together as $c$ grows, because $\sqrt{c}$ grows more slowly than $c$: for levels $1, 2, 3, 4$ the lines are at $x = 1, 1.414, 1.732, 2$.
>
> The graph $z = x^2$ does not depend on $y$: it is the parabola $z = x^2$ of the $xz$-plane copied along the whole $y$-axis, a parabolic cylinder (trough).
>
> $f_x = 2x$: the slope of the trough's cross-section, visible as the steepening of the parabola, and as the crowding of the contour lines away from $x = 0$. $f_y = 0$: moving along the trough in the $y$ direction does not change the height; in the contour plot, the level lines are parallel to the $y$-axis.

> **Solution 5.3**
>
> Trace $x = 0$: $z = 4y^2 - 4$, an upward parabola with bottom $(0, 0, -4)$, crossing $z = 0$ at $y = \pm 1$. Trace $y = 0$: $z = x^2 - 4$, an upward parabola with bottom at the same point, crossing $z = 0$ at $x = \pm 2$.
>
> Slice $z = -4$: $x^2 + 4y^2 = 0$, only the origin. Slice $z = 0$: $x^2 + 4y^2 = 4$, an ellipse with semi-axes 2 (along $x$) and 1 (along $y$). Slice $z = 5$: $x^2 + 4y^2 = 9$, semi-axes 3 and 1.5.
>
> Everything opens upward from the vertex $(0, 0, -4)$ and the horizontal slices are ellipses, so the surface is an elliptic paraboloid (a bowl), steeper in the $y$ direction.

> **Solution 5.4**
>
> $f = c$ gives $y = x^2 + c$: parabolas, all copies of $y = x^2$ shifted up by $c$. They never meet.
>
> Through $(2, 1)$: $f(2, 1) = 1 - 4 = -3$, so the level curve is $y = x^2 - 3$.
>
> Contour reading: the curves with larger $c$ lie higher in the plane. At $(2, 1)$ moving up (increasing $y$) goes to a curve with a larger $c$, so $f$ increases with $y$. Moving right (increasing $x$), the point goes below the parabola $y = x^2 - 3$ (the parabola climbs away), i.e. to a lower $c$, so $f$ decreases with $x$.
>
> Formulas: $f_x = -2x = -4 < 0$ and $f_y = 1 > 0$. Agreement.

> **Solution 5.5**
>
> (a) Moving outward you cross labels $3, 2, 1, 0$ in turn, so $f$ decreases outward (a hill centred at the origin).
>
> (b) Spacing between consecutive circles: the radius goes 1 to 2 (gap 1), 2 to 4 (gap 2), 4 to 8 (gap 4) for the same label change of 1. The curves are closest near the centre, so the surface is steepest there and flattens out far away.
>
> (c) The point $(3, 0)$ lies between the circles of radius 2 (label 2) and radius 4 (label 1), so $f \approx 1.5$ there. Moving right increases the radius, so $f$ falls: $f_x(3, 0) < 0$. A rough estimate is the change of label per change of radius, $(1 - 2)/(4 - 2) = -0.5$. By symmetry the circle through $(3, 0)$ runs vertically there, so a small step in $y$ stays on essentially the same level: $f_y(3, 0) = 0$.

> **Solution 5.6**
>
> $f(2, 1) = 4 - 2 = 2$.
>
> $f(2 + h, 1) = (2 + h)^2 - (2 + h) = 4 + 4h + h^2 - 2 - h = 2 + 3h + h^2$. The quotient $\dfrac{3h + h^2}{h} = 3 + h \to 3$. So $f_x(2, 1) = 3$.
>
> $f(2, 1 + k) = 4 - 2(1 + k) = 2 - 2k$. The quotient $\dfrac{-2k}{k} = -2$. So $f_y(2, 1) = -2$.
>
> Freezing rule: $f_x = 2x - y = 4 - 1 = 3$ and $f_y = -x = -2$.

> **Solution 5.7**
>
> Freeze $y$: $f_x = 2x\,e^{3y} + y\cos(xy)$ (the derivative of $\sin(xy)$ in $x$ is $\cos(xy)\cdot y$). Freeze $x$: $f_y = 3x^2e^{3y} + x\cos(xy)$.
>
> At $(1, 0)$: $f_x = 2\cdot 1\cdot 1 + 0 = 2$ and $f_y = 3\cdot 1\cdot 1 + 1\cdot 1 = 4$.

> **Solution 5.8**
>
> $\dfrac{d}{du}\arctan u = \dfrac{1}{1 + u^2}$, and with $u = y/x$: $\partial u/\partial x = -y/x^2$, $\partial u/\partial y = 1/x$. So
>
> $f_x = \dfrac{1}{1 + y^2/x^2}\cdot\dfrac{-y}{x^2} = \dfrac{-y}{x^2 + y^2}$ and $f_y = \dfrac{1}{1 + y^2/x^2}\cdot\dfrac{1}{x} = \dfrac{x}{x^2 + y^2}$.
>
> Second partials: $f_{xx} = \partial_x\big[-y(x^2 + y^2)^{-1}\big] = \dfrac{2xy}{(x^2 + y^2)^2}$ and $f_{yy} = \partial_y\big[x(x^2 + y^2)^{-1}\big] = \dfrac{-2xy}{(x^2 + y^2)^2}$. Their sum is $0$.
>
> Mixed: $f_{xy} = \partial_y\left[\dfrac{-y}{x^2 + y^2}\right] = \dfrac{-(x^2 + y^2) + 2y^2}{(x^2 + y^2)^2} = \dfrac{y^2 - x^2}{(x^2 + y^2)^2}$ and $f_{yx} = \partial_x\left[\dfrac{x}{x^2 + y^2}\right] = \dfrac{(x^2 + y^2) - 2x^2}{(x^2 + y^2)^2} = \dfrac{y^2 - x^2}{(x^2 + y^2)^2}$. Equal.
>
> Numerical check at $(1, 1)$: $f_x = -1/2$, $f_y = 1/2$, $f_{xy} = f_{yx} = 0$.

> **Solution 5.9**
>
> (a) $T(1, 1) = 50 - 1 - 3 = 46$. The isotherm is $50 - x^2 - 3y^2 = 46$, i.e. $x^2 + 3y^2 = 4$, an ellipse with semi-axes 2 (along $x$) and $2/\sqrt{3} \approx 1.155$ (along $y$).
>
> (b) $T_x = -2x$ and $T_y = -6y$, so $T_x(1, 1) = -2$ and $T_y(1, 1) = -6$, both in $^\circ$C per metre. The temperature falls as you move east and also as you move north; it falls three times as fast northward, so the isotherms are closer together in the $y$ direction.
>
> (c) $\Delta x = 0.1$, $\Delta y = -0.05$: $\Delta T \approx (-2)(0.1) + (-6)(-0.05) = -0.2 + 0.3 = +0.1$, so $T \approx 46.1$ $^\circ$C. Exact: $50 - 1.21 - 3(0.9025) = 46.0825$, so the true change is $+0.0825$. The estimate is off by $0.0175$.

> **Solution 5.10**
>
> $f_x = \dfrac{2xy}{1 + x^2y}$ and $f_y = \dfrac{x^2}{1 + x^2y}$.
>
> $f_{xy} = \partial_y\left[\dfrac{2xy}{1 + x^2y}\right] = \dfrac{2x(1 + x^2y) - 2xy\cdot x^2}{(1 + x^2y)^2} = \dfrac{2x}{(1 + x^2y)^2}$.
>
> $f_{yx} = \partial_x\left[\dfrac{x^2}{1 + x^2y}\right] = \dfrac{2x(1 + x^2y) - x^2\cdot 2xy}{(1 + x^2y)^2} = \dfrac{2x}{(1 + x^2y)^2}$.
>
> Equal. At $(1, 1)$: $2/(1 + 1)^2 = 1/2$.

> **Solution 5.11**
>
> Freeze $y$: $v(y)$ is a constant factor, so $f_x = u'(x)\,v(y)$. Now differentiate this in $y$, with $u'(x)$ a constant factor: $f_{xy} = u'(x)\,v'(y)$.
>
> Freeze $x$: $f_y = u(x)\,v'(y)$. Differentiate in $x$ with $v'(y)$ constant: $f_{yx} = u'(x)\,v'(y)$. The two agree. $\blacksquare$
>
> For $f = x^3e^{2y}$: $u = x^3$, $v = e^{2y}$, so $f_{xy} = f_{yx} = 3x^2\cdot 2e^{2y} = 6x^2e^{2y}$. Check by the long route: $f_x = 3x^2e^{2y}$ and $\partial_y f_x = 6x^2e^{2y}$.

> **Solution 5.12**
>
> (a) For $y$ fixed and $h \ne 0$: $g(h, y) = \dfrac{hy(h^2 - y^2)}{h^2 + y^2}$, so $\dfrac{g(h, y) - g(0, y)}{h} = \dfrac{y(h^2 - y^2)}{h^2 + y^2}$ (note $g(0, y) = 0$). As $h \to 0$ this tends to $y(-y^2)/y^2 = -y$ (for $y \ne 0$; for $y = 0$ it is $0 = -y$ too). So $g_x(0, y) = -y$ for every $y$, and $g_{xy}(0, 0) = \dfrac{d}{dy}(-y) = -1$.
>
> For $x$ fixed: $\dfrac{g(x, k) - g(x, 0)}{k} = \dfrac{x(x^2 - k^2)}{x^2 + k^2} \to x$ as $k \to 0$. So $g_y(x, 0) = x$ and $g_{yx}(0, 0) = 1$.
>
> Hence $g_{xy}(0, 0) = -1 \ne 1 = g_{yx}(0, 0)$.
>
> (b) Along the $x$-axis ($y = 0$, $x \ne 0$): the expression is $x^6/x^6 = 1$. Along the $y$-axis ($x = 0$, $y \ne 0$): it is $-y^6/y^6 = -1$. Two paths to the origin give two different limits, so there is no limit, and $g_{xy}$ is not continuous at $(0, 0)$. The extra hypothesis of the general theorem (continuity of the mixed partials) is violated, which is consistent with the result of (a).

> **Solution 5.13**
>
> Check the point: $\sqrt{1 + 3} = 2$. With $z = \sqrt{x^2 + 3y^2}$: $z_x = \dfrac{x}{z}$ and $z_y = \dfrac{3y}{z}$. At $(1, 1)$: $z_x = 1/2$ and $z_y = 3/2$.
>
> Tangent plane: $z - 2 = \tfrac12(x - 1) + \tfrac32(y - 1)$, i.e. $z = \tfrac12 x + \tfrac32 y$ (since $2 - \tfrac12 - \tfrac32 = 0$).
>
> A normal vector is $(z_x, z_y, -1) = (\tfrac12, \tfrac32, -1)$, or any multiple, e.g. $(1, 3, -2)$. Check that the plane contains the point: $\tfrac12 + \tfrac32 = 2$.

> **Solution 5.14**
>
> $L(x, y) = 2 + \tfrac12(x - 1) + \tfrac32(y - 1)$. At $(1.04, 0.97)$: $\Delta x = 0.04$, $\Delta y = -0.03$, so $L = 2 + 0.02 - 0.045 = 1.975$.
>
> True value: $1.04^2 = 1.0816$, $3(0.97)^2 = 3(0.9409) = 2.8227$, total $3.9043$, and $\sqrt{3.9043} \approx 1.97593$. The estimate $1.975$ is within $0.001$ of the true value.

> **Solution 5.15**
>
> $R_{R_1} = \dfrac{R_2(R_1 + R_2) - R_1R_2}{(R_1 + R_2)^2} = \dfrac{R_2^2}{(R_1 + R_2)^2}$ and by symmetry $R_{R_2} = \dfrac{R_1^2}{(R_1 + R_2)^2}$.
>
> At $(100, 200)$: $R = 20000/300 = 66.67\ \Omega$, $R_{R_1} = 40000/90000 = 4/9$ and $R_{R_2} = 10000/90000 = 1/9$.
>
> The smaller resistor $R_1$ matters four times as much, since $4/9$ is four times $1/9$ (sensitivity principle).
>
> With $|\Delta R_1| \le 2$ and $|\Delta R_2| \le 2$: $|\Delta R| \lesssim \tfrac49(2) + \tfrac19(2) = \tfrac{10}{9} \approx 1.11\ \Omega$.
>
> Check with exact values at the two extreme corners: $R(102, 202) - R(100, 200) \approx +1.1096$ and $R(98, 198) - R(100, 200) \approx -1.1126$. The linear bound $1.111$ is accurate to about $0.2\%$, though one extreme exceeds it very slightly: $\approx$ means the bound is not a guarantee.

> **Solution 5.16**
>
> At $(1, 1, 1)$, $w = 1 + 2 + 3 = 6$. The level surface $x^2 + 2y^2 + 3z^2 = 6$ is an ellipsoid with semi-axes $\sqrt{6}$, $\sqrt{3}$ and $\sqrt{2}$ along the three coordinate axes.
>
> $w_x = 2x = 2$, $w_y = 4y = 4$, $w_z = 6z = 6$.
>
> $\Delta w \approx 2(0.01) + 4(-0.02) + 6(0.02) = 0.02 - 0.08 + 0.12 = 0.06$, so $w \approx 6.06$. Exact: $1.0201 + 2(0.9604) + 3(1.0404) = 1.0201 + 1.9208 + 3.1212 = 6.0621$.

> **Solution 5.17**
>
> Along the $x$-axis, $f(h, 0) = 0$ for $h \ne 0$ and $f(0, 0) = 0$, so $\dfrac{f(h, 0) - f(0, 0)}{h} = 0$ and $f_x(0, 0) = 0$. Likewise $f(0, k) = 0$ gives $f_y(0, 0) = 0$. Both partial derivatives exist.
>
> But along the line $y = x$, $f(t, t) = t^2/(2t^2) = 1/2$ for every $t \ne 0$, while $f(0, 0) = 0$. As $(x, y) \to (0, 0)$ along this line, $f$ stays at $1/2$, so $f$ is not continuous at the origin. The would-be linearization is $L(x, y) = 0 + 0\cdot x + 0\cdot y = 0$, yet $f(t, t) - L(t, t) = 1/2$ for arbitrarily small $t$: the approximation formula fails. The partial derivatives are not continuous near the origin either, so the smoothness hypothesis is not met.

> **Solution 5.18**
>
> (a) False. If $P$ were on the levels $c_1 \ne c_2$ then $f(P) = c_1$ and $f(P) = c_2$, which is impossible for a function. (A single level curve may cross itself, as the zero level of a saddle does.)
>
> (b) True. The tangent plane is $w - w_0 = f_x(x - a) + f_y(y - b) = 0$, i.e. $w = w_0$, a horizontal plane. This is the situation at critical points in Chapter 6.
>
> (c) True. For $f = 3x - 2y + 5$: $f_x = 3$ and $f_y = -2$, and $\Delta f = 3\,\Delta x - 2\,\Delta y$ exactly, since the graph is its own tangent plane.
>
> (d) False. $f_x$ is the slope only along the $x$-direction (and $f_y$ along $y$). The slope in a direction such as $y = x$ is a different number in general. For $f = xy$ at $(1, 1)$, $f_x = f_y = 1$, but along $y = x$ the height is $t^2$, whose slope in terms of distance along the diagonal is $2t/\sqrt2 = \sqrt{2}$ at $t = 1$. Chapter 8 shows how the two partial derivatives determine all of these slopes.

## 5.12 Summary

A function of two variables turns a pair $(x, y)$ into a number. Its **graph** is a surface; you can understand it by slicing with vertical planes (traces) and horizontal planes (level curves). The **contour plot** shows the level curves $f(x, y) = c$ for regularly spaced $c$ as a map. Read it by the labels (which way is up), by the spacing (close curves mean steep), and by crossings (a level curve crossing itself typically marks a saddle).

The **partial derivative** $f_x$ is the ordinary derivative in $x$ with $y$ frozen, and it is the slope of the trace in a plane $y = $ const; $f_y$ is its counterpart. They are computed by the usual rules, treating the other variable as a constant. Second partials include the mixed partials $f_{xy}$ and $f_{yx}$, which agree for polynomials and for the smooth functions of this course.

The **tangent plane** to $z = f(x, y)$ at $(x_0, y_0)$ is $z - z_0 = f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$ and the **approximation formula** is
$\Delta f \approx f_x\,\Delta x + f_y\,\Delta y$ for small changes. It is valid where the partial derivatives are continuous (smooth); the cone's vertex is a point where it fails.

What to remember:

- Level curves are slices at constant height; their spacing measures steepness.
- $f_x$ and $f_y$ are slopes of traces in the coordinate directions only.
- Mixed partials are equal for the functions of this course; the equality needs a hypothesis in general.
- The tangent plane has normal vector $(f_x, f_y, -1)$.
- $\Delta f \approx f_x\Delta x + f_y\Delta y$; the largest $|f_x|, |f_y|$ identifies the most sensitive input.
- The same ideas carry over to three or more variables, with level surfaces replacing level curves.

## Sources

All course materials are from MIT OpenCourseWare, 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/), licensed CC BY-NC-SA. Lecture-transcript items marked "Fall 2007" come from the full-length 18.02 lectures of Fall 2007, which supply the connected lecture narrative.

- Lecture 8 (Fall 2007), video transcript: functions of several variables, graphs, contour plots, level curves, definition of partial derivatives.
- Lecture 12 (Fall 2007), video transcript: level surfaces of functions of three variables (used only for the idea of a level surface).
- Session 24, Functions of Two Variables: Graphs; Session 25, Level Curves and Contour Plots; Session 26, Partial Derivatives; Session 27, Approximation Formula (OCW pages), with notes "Functions of two variables", "Gallery of graphs" and "Level Curves and Contour Plots".
- Arthur Mattuck's notes "Partial Derivatives" and "The Tangent Approximation" (including the critique of the approximation formula and the non-geometrical argument).
- Recitations 17 to 21 (tangent plane approximation, partial derivatives, level curves, graphing surfaces); recitation 20 on second and mixed partials; recitation 21 on the area function $xy$ near $(2, 3)$.
- Problem-set sessions 24 to 27 and their solutions (Graphing a function, Level curves, Partial derivatives, Tangent approximation): the level curves of $xy$ (Example 5.5), the mixed-partial check (Section 5.6) and the linearization notions (Section 5.7) follow these problems. The exercises are original, with numbers of my own choosing; Exercises 6 to 8 and 10 follow the problem types of the partial-derivatives problems (adapted from Problem Set session 26), Exercises 13 and 14 those of the tangent-approximation problems (adapted from session 27), and Exercises 3 to 5 those of the graphing and level-curve problems (adapted from sessions 24 and 25).

Author-created, beyond the course: the pressure example, Exercises 9, 12, 15 and 17 (applications and counter-examples), and the statement of the general mixed-partials theorem with its continuity hypothesis (a standard result not proved in the course).
