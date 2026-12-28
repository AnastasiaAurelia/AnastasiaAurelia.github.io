## 2.1 An equation with no formula, and three ways to know its solutions

Chapter 1 ended with equations that could be solved by a recipe: $y' = ky$, or anything of the form $y' = p(x)\,q(y)$. Now take an equation that looks no harder:

$$
y' = y^2 - x .
$$

The right-hand side is not a product of a function of $x$ and a function of $y$, so separation of variables does not apply. In fact no recipe applies. The solutions of this equation cannot be written with the standard functions of calculus (the course's Problem Set 1 says so in as many words), and yet they exist, they are perfectly good functions, and a computer can draw them in a fraction of a second. The course's own introduction to this unit makes the same point: most first-order equations cannot be solved explicitly, which is why graphical and numerical methods matter (18.03SC, Session 2 and Session 3 introductions).

So what can we know about the solutions of $y' = y^2 - x$? Quite a lot, by three routes that do not need a formula.

- **Look at it.** The equation tells us the slope of every solution at every point of the plane. Drawing those slopes gives a *direction field*, and a solution is a curve that follows it. Sections 2.2 and 2.3.
- **Reason about it.** A curve in the plane that follows the direction field cannot cross another one (Section 2.4), and curves that cannot cross a barrier are trapped by it (Section 2.5). That is enough to say where solutions go for very large $x$, far off any screen. Sections 2.4 to 2.6.
- **Compute it.** Starting from one known point, take a short step along the slope, recompute the slope, and step again. This is *Euler's method* (Section 2.7), the simplest of the numerical methods by which, in the words of the course's lecturer, most differential equations of any complexity are actually solved in practice. We then study how wrong it is (Section 2.8) and how to be less wrong (Section 2.9).

The three routes support each other. The geometric picture tells you what to expect, so you can tell whether a computer's answer is believable. The numerical method tells you the precise value that the picture only hints at. Both are used by working scientists every day, and this chapter teaches you to use both.

> **Key idea: what the equation $y' = f(x, y)$ really says**
>
> At each point $(x, y)$ of the plane the equation assigns a number, the slope $f(x, y)$. A solution is a function whose graph has, at every point it passes through, exactly that slope. Everything in this chapter follows from reading the equation that way.

## 2.2 Direction fields and integral curves

### The real problem: seeing what an equation says

Chapter 1 asked whether a given function $y(x)$ solves $y' = f(x, y)$: substitute and check. Here we ask the opposite and harder question: given only $f$, what do the solutions look like? Think of the equation as a rule posted at every point of the plane: "any solution curve passing through this point must head in *this* direction". The rule is a number, the slope $f(x, y)$. It does not depend on which solution passes through the point, only on the point.

### Definition

> **Definition: direction field**
>
> For the equation $y' = f(x, y)$, the **direction field** (also called the **slope field**) is the assignment, to each point $(x, y)$ where $f$ is defined, of a short line segment through that point with slope $f(x, y)$.

The course describes it as imagining that "through each point $(x, y)$ of the plane is drawn a little line segment whose slope is $f(x, y)$" (Session 2 notes, *Direction Fields, Isoclines, Integral Curves*). A computer draws the segments at evenly spaced points. By hand we cannot draw hundreds of segments, so Section 2.3 gives a better procedure.

**Notation.** $f(x, y)$ is the *slope function*, the right-hand side of the equation. The slope is measured against the horizontal $x$-axis; $x$ is the independent variable, and each segment points to the right (a solution is a function of $x$, so it moves from left to right). The segments only show a *direction*: their length is chosen for neatness and means nothing.

### Integral curves

> **Definition: integral curve**
>
> An **integral curve** (or **solution curve**) of $y' = f(x, y)$ is a curve that is tangent to the direction field at every point it passes through. The integral curves are exactly the graphs of the solutions $y(x)$.

The second sentence is the bridge between geometry and algebra. If $y(x)$ is a solution, then at every point $(x, y(x))$ of its graph the slope is $y'(x) = f(x, y(x))$, which is the slope the direction field prescribes. Conversely, a curve that is the graph of a function and is tangent to the field everywhere has $y'(x) = f(x, y(x))$, so the function is a solution.

An analogy helps. Imagine a small boat on a lake whose current varies from place to place; the direction field is a map of the current's direction. The boat drifts and traces a path that is always tangent to the current at the point it has reached. That path is an integral curve. The analogy breaks in one place: a boat's path can turn back on itself, but the graph of a function cannot, so integral curves here always travel left to right, and the "current" needs only a slope, not a speed.

### Two small examples

**The slope does not depend on $y$.** For $y' = 2x$, the slope at $(x, y)$ is $2x$ whatever $y$ is. Along any vertical line the segments are parallel, and the picture repeats itself if you slide it up or down. This is the equation whose solutions $y = x^2 + C$ you know from calculus: every integral curve is the parabola $y = x^2$ moved vertically. The invariance under vertical translation is visible in the field before you solve anything.

**The slope depends on both variables.** For $y' = x - y$ the slope changes as you move in either direction. The segments are horizontal where $x = y$, rising where $x > y$ and falling where $x < y$.

> **Worked example 2.1: reading slopes off the equation**
>
> For $y' = x - y$, the slope function is $f(x, y) = x - y$. Substituting the coordinates:
>
> - at $(0, 0)$: slope $0 - 0 = 0$, a horizontal segment;
> - at $(1, 0)$: slope $1 - 0 = 1$, rising at $45^\circ$;
> - at $(0, 2)$: slope $0 - 2 = -2$, falling steeply;
> - at $(2, 1)$: slope $2 - 1 = 1$;
> - at $(3, -1)$: slope $3 - (-1) = 4$, rising very steeply.
>
> Now imagine an integral curve through $(0, 2)$. It starts at slope $-2$, so it falls to the right. As it falls, $y$ decreases and $x$ increases, so $x - y$ grows: the curve flattens, and eventually turns upward. You have described the shape of the solution without solving anything.

This kind of reasoning, "the slope is this here, so the curve does that", is what the rest of the section systematises.

## 2.3 Isoclines: drawing a direction field by hand

### The idea

Computing the slope at one point after another is slow and error-prone. There is a much better way to organise the work. Instead of fixing a point and asking for the slope, fix a slope and ask for all points where it occurs.

> **Definition: isocline and nullcline**
>
> The **isocline** of slope $m$ for the equation $y' = f(x, y)$ is the set of points where $f(x, y) = m$, for a constant $m$. ("Iso-cline" means "equal slope".) The **nullcline** is the isocline with $m = 0$: the direction field is horizontal everywhere on it.

An isocline is an ordinary curve defined by an equation in $x$ and $y$, so it is usually easy to draw; and every segment of the direction field on it has the same slope $m$, so the segments can be drawn rapidly. The course recommends drawing isoclines "lightly (or in dashed lines)" and integral curves in solid lines. It is a good habit.

### The procedure

1. Write the isocline equation $f(x, y) = m$ and solve it for $y$ (or $x$) to get a curve you can draw.
2. Draw the nullcline $m = 0$ first. Then draw a handful of others, for instance $m = \pm 1, \pm 2$. The course's problems ask for about five.
3. Along each isocline draw many short segments of slope $m$.
4. Notice where the field is rising ($m > 0$), falling ($m < 0$), steep ($|m|$ large) and flat.
5. Draw integral curves by threading a smooth path through the segments, crossing each isocline with exactly the slope $m$ that labels it.

Step 5 is the heart of it. An integral curve crosses an isocline *with the slope $m$ of that isocline*, which is generally different from the slope of the isocline curve itself. That mismatch is what makes the isoclines useful as barriers later in this chapter.

> **Worked example 2.2: the isoclines of $y' = x - y$**
>
> The isocline for slope $m$ is $x - y = m$, that is, $y = x - m$: a straight line of slope $1$ and $y$-intercept $-m$. For $m = -1, 0, 1, 2$ these are $y = x + 1$, $y = x$, $y = x - 1$ and $y = x - 2$. The nullcline is $y = x$.
>
> Along $y = x$ the segments are horizontal; along $y = x - 1$ they have slope $1$, along $y = x - 2$ slope $2$, along $y = x + 1$ slope $-1$.
>
> Look at the isocline $m = 1$, the line $y = x - 1$. This line has slope $1$ and the segments along it also have slope $1$: the line is tangent to the field at each of its own points. So it is itself an integral curve! We can confirm it by direct substitution: for $y = x - 1$ we get $y' = 1$ and $x - y = x - (x - 1) = 1$. ✓
>
> By the same direct check, every function of the form $y = x - 1 + Ce^{-x}$ solves the equation. (Substituting: $y' = 1 - Ce^{-x}$ and $x - y = 1 - Ce^{-x}$ ✓. You will learn to find this formula in Chapter 3; here we only verify it.) The solution through $(0, 2)$ is the one with $C = 3$, and it crosses the nullcline $y = x$ where $3e^{-x} = 1$, that is $x = \ln 3 \approx 1.0986$, at the point $(1.0986, 1.0986)$. All the solutions with $C > 0$ lie above the line $y = x - 1$ and approach it as $x$ grows, because $Ce^{-x} \to 0$.

The figure below shows the field, the isoclines and two integral curves for this equation. Notice three things: the dashed isoclines are parallel lines, every segment on one isocline has the same tilt, and each solid curve crosses the dashed lines at a steeper or shallower angle than the line itself, never tangent to it except on the special line $y = x - 1$.

<!-- visual:f2-1 -->

> **Worked example 2.2b: the isoclines of $y' = y$**
>
> (The course's exercise *Isoclines*.) The isocline for slope $m$ is $y = m$: a horizontal line, and the segments along it all have slope $m$. Drawing $m = -2, -1, 0, 1, 2$ gives a field in which the slope depends on height only. Three kinds of integral curve appear: those above the axis, rising ever faster; the axis $y = 0$ itself, where the slope is $0$ (the nullcline is a solution); and those below, falling ever faster. These three types are the solutions $y = Ce^x$ with $C > 0$, $C = 0$ and $C < 0$. Because $f$ does not depend on $x$, sliding the picture horizontally changes nothing, so every integral curve is a horizontal translate of another; Chapter 6 on autonomous equations takes this up systematically.

### A straight line that is an integral curve lies in an isocline

The observation about $y = x - 1$ is general and worth stating, because it gives a way to find straight-line solutions quickly.

> **Theorem 2.1 (straight-line solutions)**
>
> If the line $y = mx + b$ is an integral curve of $y' = f(x, y)$, then the whole line lies in the isocline of slope $m$: $f(x, mx + b) = m$ for every $x$ where the line is in the domain of $f$.

**Proof.** If $y(x) = mx + b$ is a solution, then $y'(x) = m$ for every $x$. The equation says $y'(x) = f(x, y(x))$, so $f(x, mx + b) = m$ for every $x$. That is exactly the statement that the point $(x, mx + b)$ lies on the isocline $f = m$. ∎

The theorem can be used as a search method: write $y = mx + b$, substitute in the equation, and demand that both sides agree for all $x$.

> **Worked example 2.3: a straight-line solution of $y' = x - 2y$, and what it traps**
>
> Try $y = mx + b$. Then $y' = m$ and $x - 2y = x - 2mx - 2b = (1 - 2m)x - 2b$. For $m = (1 - 2m)x - 2b$ to hold for every $x$, the coefficients of $x$ must agree and so must the constants:
>
> - coefficient of $x$: $0 = 1 - 2m$;
> - constant term: $m = -2b$.
>
> The first equation gives $m = \tfrac12$, and then $b = -\tfrac14$. The line $y = \tfrac12 x - \tfrac14$ is an integral curve (check: $y' = \tfrac12$ and $x - 2(\tfrac12 x - \tfrac14) = \tfrac12$ ✓), and, as the theorem predicts, it is the whole isocline $m = \tfrac12$: the isocline equation $x - 2y = \tfrac12$ gives $y = \tfrac12 x - \tfrac14$.
>
> All the isoclines $x - 2y = m$ are the lines $y = \tfrac12 x - \tfrac m2$, parallel to this one, with slope $\tfrac12$. Take a point on an isocline with $m > \tfrac12$. An integral curve through that point has slope $m$, which is *bigger* than the isocline's slope $\tfrac12$, so the curve climbs faster than the isocline and crosses it from below to above, never from above to below. Likewise, on an isocline with $m < \tfrac12$ the curve has slope smaller than $\tfrac12$ and crosses from above to below. The practical consequence: once a solution lies between two such isoclines (one with $m < \tfrac12$ above the straight solution and one with $m > \tfrac12$ below it), it can never leave. And every solution eventually gets in: a solution above the isocline $m_1 < \tfrac12$ has slope less than $m_1$ there (the slope $x - 2y$ decreases as $y$ increases), while the isocline climbs with slope $\tfrac12$, so the vertical gap between them shrinks at a rate of at least $\tfrac12 - m_1 > 0$ and closes in finite time; the mirror argument works from below. Since $m_1$ and $m_2$ can be taken as close to $\tfrac12$ as we like, all solutions get trapped in thinner and thinner strips around $y = \tfrac12 x - \tfrac14$, which is why the course's practice problems observe that all solutions of this equation become asymptotic to each other.

This argument, "an integral curve must cross an isocline with slope $m$, and compare $m$ with the isocline's own slope", is the basic tool of the next three sections. We will make it precise in Section 2.5.

### The isoclines applet

The course provides an *Isoclines* applet (a Mathlet). In the demonstration video the lecturer shows these features: choose an equation from a menu (the demonstration uses $y' = y^2 - x$); click anywhere on the plane and the solution through that point is drawn; a slider $m$ draws the isocline of slope $m$ with its small segments; and a toggle hides or shows the slope field. The video also points out how to use the picture as a hand-drawing aid: switch the field off, draw a few isoclines, and thread solutions through them.

The interactive below reproduces those features. Try the equation $y' = x - 2y$ first, find the straight-line solution, and watch how solutions flatten against it. Then switch to $y' = y^2 - x$ and look for the places where solutions turn: they always turn on the nullcline.

<!-- visual:i2-1 -->

## 2.4 Existence and uniqueness: the rule that keeps integral curves apart

### The real problem: can we trust a picture?

When you sketch integral curves you are tacitly assuming two things: that a curve really does pass through each point you pick, and that it is the *only* one through that point, so that no ambiguity can arise in the picture. If either failed, direction fields would not describe solutions at all. A theorem guarantees both, under conditions.

### The theorem

> **Theorem 2.2 (Existence and Uniqueness, as stated in the course)**
>
> For any $(a, b)$ in the region where $f$ is defined, $y' = f(x, y)$ has exactly one solution $y(x)$ with $y(a) = b$.

The course adds two remarks that you must not skip. Remark 1: the solution need not be defined for all $x$; it may exist only for $x$ near $a$. Remark 2: "you actually have to put some technical conditions on $f$"; in particular the theorem can fail if $f$ is not continuous at $(a, b)$, so that there can be many solution curves through the point or none. The course does not spell the conditions out. The standard sufficient condition, which we use from now on, is this.

> **Theorem 2.2′ (precise form; standard, beyond the course's statement)**
>
> Let $f(x, y)$ and the partial derivative $\partial f/\partial y$ be continuous in an open region $R$ of the plane, and let $(a, b)$ lie in $R$. Then there is an interval around $x = a$ on which exactly one solution of $y' = f(x, y)$ with $y(a) = b$ is defined, and any two solutions whose graphs lie in $R$ and that agree at one point agree on all of the interval where both are defined.

(The proof, by successive approximation, is beyond this course. Interestingly, Euler's method, which we meet in Section 2.7, can also be used for this purpose: the lecturer remarks that Euler's own interest was theoretical and that he used the method to prove existence. The history is a little different from that remark: Euler presented the method in 1768 as a way of computing approximate solutions, and it was Cauchy, in the 1820s, who turned the Euler polygons into a proof that solutions exist. Either way, the polygons of Section 2.7 are a tool of theory as well as of computation. Our proof-free statement is consistent with the course's: wherever you see a smooth $f$, there is exactly one solution through every point.)

The word "exactly" hides two claims. **Existence**: there is at least one solution through $(a, b)$. **Uniqueness**: there is at most one. The next examples show what each failure looks like.

### What can go wrong

**Solutions that exist only briefly.** Take $y' = y^2$ with $y(0) = c > 0$. Here $f(x, y) = y^2$ is smooth everywhere, so a unique solution exists through every point, but "unique" does not mean "global". The function $y = c/(1 - cx)$ is a solution: $y' = c \cdot c/(1 - cx)^2 = y^2$ ✓. It is defined only for $x < 1/c$ and rushes to $+\infty$ as $x \to 1/c$ from the left. For $c = 2$ the solution through $(0, 2)$ lives only for $x < \tfrac12$. This is Remark 1 of the course. In Chapter 1 you met it as "the domain of a solution"; now you see that it is built into the equation, even though the equation looks harmless.

**Failure of continuity: no solution, or too many.** Consider the equation $x\,y' = y$, which for $x \ne 0$ is $y' = y/x$. The slope function $f(x, y) = y/x$ is not defined at $x = 0$, and not continuous there. Every line $y = cx$ is a solution, because $y' = c$ and $y/x = c$ for $x \ne 0$ (and $x y' = cx = y$ at $x = 0$ too). All of these lines pass through the origin, so through $(0, 0)$ there are infinitely many solutions: uniqueness fails. Through $(0, 1)$ there is none: at $x = 0$ the equation says $0 \cdot y'(0) = y(0)$, so $y(0)$ would have to be $0$, not $1$. Existence fails. This matches the course's Remark 2 exactly: at a point where $f$ is not continuous, there may be many curves or none.

**Continuity of $f$ is not enough for uniqueness.** In Chapter 1 we met $y' = x\sqrt y$ with $y(0) = 0$, which has both $y = 0$ and $y = x^4/16$ as solutions. Here $f(x, y) = x\sqrt y$ is continuous, but $\partial f/\partial y = x/(2\sqrt y)$ is not continuous at $y = 0$, so Theorem 2.2′ does not apply. This is why the precise form of the theorem needs the second hypothesis. (Beyond the course: it is a known theorem, due to Peano, that continuity of $f$ alone still guarantees that *some* solution exists, but not that it is unique.) Another classical example is $y' = 3y^{2/3}$ at $(0, 0)$, treated in Exercise 4.

### The Intersection Principle

> **Theorem 2.3 (Intersection Principle)**
>
> If $f$ satisfies the hypotheses of the existence and uniqueness theorem, integral curves of $y' = f(x, y)$ cannot intersect: every point lies on exactly one integral curve.

**Proof.** Suppose two integral curves, the graphs of solutions $y_1$ and $y_2$, meet at a point $(a, b)$. Then $y_1(a) = b = y_2(a)$, so $y_1$ and $y_2$ are both solutions of the same initial value problem $y' = f(x, y)$, $y(a) = b$. By uniqueness they are the same function (on the interval where both are defined). So the two curves are the same curve, not two different ones that cross. ∎

The consequence for sketching is strict: two integral curves may not cross, and may not even touch at a single point, since a touching point is still a common point. The course stresses this: "you should never draw two that intersect".

A second consequence is the one we will use constantly: every solution is a *barrier* that other solutions cannot cross. Horizontal or straight-line solutions are the easiest to spot, so they are the barriers we use most often.

> **Worked example 2.4: using the Intersection Principle**
>
> The course's problem-solving video studies $y' = -\dfrac{y}{x^2 + y^2}$ and asks about the solution with $y(0) = 1$.
>
> *Isoclines.* The isocline $-y/(x^2 + y^2) = m$ gives $x^2 + y^2 + y/m = 0$ for $m \ne 0$, and completing the square in $y$ gives $x^2 + \big(y + \tfrac{1}{2m}\big)^2 = \tfrac{1}{4m^2}$,
> a circle centred at $(0, -1/(2m))$ with radius $1/(2|m|)$, tangent to the $x$-axis at the origin. The nullcline $m = 0$ is $y = 0$, the circles' limit as they grow without bound. For $m = -1$: centre $(0, \tfrac12)$, radius $\tfrac12$. For $m = 2$: centre $(0, -\tfrac14)$, radius $\tfrac14$.
>
> *Why is $y > 0$ for $x > 0$?* The nullcline $y = 0$ is itself a solution (for $x \neq 0$): both $y'$ and $-y/(x^2 + y^2)$ equal $0$ along it. Solution curves cannot cross it, by the Intersection Principle, so a curve starting at $(0, 1)$ above it stays above it.
>
> *Why is it decreasing?* For $x > 0$ and $y > 0$ the numerator $-y$ is negative and the denominator positive, so $y' < 0$.
>
> *What follows?* A function that is decreasing and positive has a limit as $x \to \infty$. The lecturer's recap says that it "monotonically decays to $y = 0$". Our argument proves decreasing and positive; it does not prove that the limit is $0$, and in fact the limit is *not* $0$. Here is a short proof (our own addition, not in the course materials). For $x \ge 1$ the solution is positive, and since $x^2 + y^2 \ge x^2$ we have $\dfrac{y'}{y} = -\dfrac{1}{x^2 + y^2} \ge -\dfrac{1}{x^2}$. Integrating from $1$ to $x$ gives $\ln y(x) - \ln y(1) \ge \frac1x - 1 \ge -1$, so $y(x) \ge y(1)/e$ for every $x \ge 1$: the curve can never drop below a fixed positive height. A numerical integration gives $y(1) \approx 0.186$ (so the bound is about $0.0685$), $y(100) \approx 0.0697$ and $y(10^4) \approx 0.0690$: the curve levels off at a small positive value. The geometric argument of the recap is correct; its final phrase is not.

This example is a warning about reading pictures too generously: geometry proves what it proves, and a stronger claim needs its own proof.

The figure below shows the three situations side by side: what the Intersection Principle forbids, the $y' = y^2$ solutions that end early, and the fan of lines through the origin when uniqueness fails.

<!-- visual:f2-2 -->

## 2.5 Fences, funnels and separatrices: long-term behaviour without a formula

### The real problem: what happens far away?

A screen shows a finite window. A solution of $y' = y^2 - x$ is drawn for $x$ between $-4$ and $4$, say; what is it doing at $x = 100$, or $x = 10^6$? Euler's method would need millions of steps. The geometry gives the answer directly, by trapping solutions between curves they cannot cross. The course notes say fences and funnels are used "to find out for certain where trajectories go at scales you can't see: small scales (where the picture is too small to decide on crossings) and the largest scales (off the screen)".

### Fences

> **Definition: lower fence and upper fence**
>
> A **lower fence** for $y' = f(x, y)$ is a curve $y = L(x)$ such that $L'(x) < f(x, L(x))$: at each of its points the curve is *less steep* than the direction field. An **upper fence** is a curve $y = U(x)$ with $U'(x) > f(x, U(x))$: *steeper* than the field.

Fences need not be defined for all $x$; the useful ones are defined for all $x \geq c$ for some modest $c$ (Remark 1 in the course notes).

Why is that the right definition? Think of a lower fence as a floor. The direction field along it points *up through* the floor, since the field's slope is bigger than the floor's slope. A solution curve above the floor wants to follow the field, and cannot cross downward.

> **Theorem 2.4 (fences block crossings)**
>
> Let $y(x)$ be a solution of $y' = f(x, y)$ and let $L(x)$ be a lower fence, both defined on an interval $[a, c]$. If $y(a) > L(a)$, then $y(x) > L(x)$ for all $x$ in $[a, c]$. Likewise, if $U$ is an upper fence and $y(a) < U(a)$, then $y(x) < U(x)$ on $[a, c]$.

**Proof.** Suppose $y(a) > L(a)$ but the solution reaches the fence somewhere; let $x_1$ be the *first* point after $a$ where $y(x_1) = L(x_1)$. (A first such point exists: the points of $[a, c]$ where the continuous function $y - L$ vanishes form a closed set, so the smallest of them is one of them, and it is not $a$ because $y(a) > L(a)$.) Define $d(x) = y(x) - L(x)$. Then $d(x) > 0$ for $a \le x < x_1$ and $d(x_1) = 0$. A function that is positive just before $x_1$ and zero at $x_1$ cannot be increasing there, so $d'(x_1) \le 0$. But

$$
d'(x_1) = y'(x_1) - L'(x_1) = f(x_1, y(x_1)) - L'(x_1) = f(x_1, L(x_1)) - L'(x_1) > 0,
$$

using $y(x_1) = L(x_1)$ and the fence condition. That is a contradiction. The argument for an upper fence is the mirror image. ∎

Two remarks from the course notes follow. First, the course says that an integral curve is "both an upper and a lower fence". Under the strict definition above that is not literally true, since an integral curve has $y' = f(x, y)$ exactly, which is neither $<$ nor $>$. What is true is that an integral curve *blocks crossings in both directions*, like a fence of either kind, by the Intersection Principle (when $f$ satisfies the hypotheses of Theorem 2.2′); some books allow $\le$ and $\ge$ in the definition for this reason. Second, as a practical matter, good fences are often pieces of isoclines or straight line segments. Why isoclines? On the isocline $f = m$ the field has slope $m$, so comparing the isocline's own slope with $m$ is a single inequality.

### Funnels

> **Definition: funnel**
>
> A **funnel** for $y' = f(x, y)$ is a pair of fences, a lower fence $L(x)$ and an upper fence $U(x)$, with $L(x) < U(x)$ for large $x$, and $U(x) - L(x)$ small, tending to $0$, as $x \to \infty$.

A solution that enters a funnel is trapped by Theorem 2.4: it stays between $L$ and $U$ for all later $x$, and as the two come together, the solution is squeezed onto their common limit.

> **Worked example 2.5: the funnel of $y' = y^2 - x$**
>
> Isoclines: $y^2 - x = m$ gives $x = y^2 - m$, a parabola lying on its side with vertex at $x = -m$. For $m = 0$ it is $y = \pm\sqrt x$; for $m = -1$ it is $y = \pm\sqrt{x - 1}$. Consider only the lower halves.
>
> *The lower half of the nullcline is a lower fence.* Take $L(x) = -\sqrt x$ for $x > 0$. Then $L'(x) = -\dfrac{1}{2\sqrt x} < 0$, while $f(x, L(x)) = L(x)^2 - x = x - x = 0$. So $L' < f(x, L)$ ✓.
>
> *The lower half of $m = -1$ is an upper fence once $x$ is large enough.* Take $U(x) = -\sqrt{x - 1}$ for $x > 1$. Then $U'(x) = -\dfrac{1}{2\sqrt{x - 1}}$, and $f(x, U(x)) = (x - 1) - x = -1$. The condition $U' > f$ reads $-\dfrac{1}{2\sqrt{x-1}} > -1$, that is, $\dfrac{1}{2\sqrt{x-1}} < 1$, that is, $\sqrt{x - 1} > \tfrac12$, that is, $x > \tfrac54$. So $U$ is an upper fence for $x > \tfrac54$. (This is why the course notes warn that it becomes an upper fence "only for $x$ large enough": near $x = 1$ the isocline is almost vertical and solutions cross it.)
>
> *They come together.* $U(x) - L(x) = \sqrt x - \sqrt{x - 1} = \dfrac{1}{\sqrt x + \sqrt{x - 1}} \to 0$ as $x \to \infty$. (Multiply and divide by $\sqrt x + \sqrt{x-1}$: $(\sqrt x)^2 - (\sqrt{x-1})^2 = 1$.) So the two lower isocline halves form a funnel for $x > \tfrac54$, and a solution inside it obeys $-\sqrt x < y(x) < -\sqrt{x - 1}$.
>
> *Estimates.* A solution inside the funnel at some $x_0 > \tfrac54$ obeys these bounds for all later $x$. At $x = 100$ they say $-10 < y(100) < -\sqrt{99} \approx -9.9499$, a window of width about $0.05$, obtained with no integration at all. For $x = 400$ the window is $-20 < y < -\sqrt{399} \approx -19.975$.
>
> *Numerical check.* Integrating from $(6, -2.3)$, a point inside the funnel since $-\sqrt 6 \approx -2.449 < -2.3 < -\sqrt 5 \approx -2.236$, with a standard solver gives $y(100) \approx -9.9975$, inside the window.

### Not every close pair of fences is a funnel

The course notes give two cautions. On the same equation $y' = y^2 - x$, the upper and lower halves of the nullcline are *both* fences ($y = \sqrt x$ is an upper fence because $U' = 1/(2\sqrt x) > 0 = f$, and $y = -\sqrt x$ is a lower fence). Solutions between them stay between them, but the gap $2\sqrt x$ grows: no funnel.

For $y' = x - 2y$, the nullcline $y = x/2$ is an upper fence ($U' = \tfrac12 > 0 = f(x, U)$) and the isocline $m = 2$, $y = x/2 - 1$, is a lower fence ($L' = \tfrac12 < 2 = f(x, L)$). They are parallel at constant distance $1$, so they are fences but not a funnel. Of course we already know a tighter trap for this equation (Worked example 2.3), and it shows that the lack of a funnel is a limitation of this particular pair, not of the equation.

### Separatrices

> **Definition: separatrix**
>
> A **separatrix** is an integral curve such that integral curves above it behave entirely differently, as $x$ increases to infinity, from integral curves below it.

Look again at $y' = y^2 - x$ in the isocline applet. Solutions that start low enough fall into the funnel and follow $y = -\sqrt x$. Solutions that start high enough are carried up by the quadratically growing slopes and escape to $+\infty$ at a finite $x$ (the same blow-up as in $y' = y^2$, Section 2.4). Between these two fates there is one special solution, which does neither: it exists for all large $x$ and hugs the *upper* branch $y = \sqrt x$ of the nullcline. That curve is the separatrix. It is a genuine integral curve; by the Intersection Principle, no other curve can cross it, which is why it can separate the two populations.

Numerically one can locate it by bisection: integrating $y' = y^2 - x$ from $x = 0$ and repeatedly narrowing the interval of starting heights between "falls into the funnel" and "blows up", the separatrix passes through $(0, 0.7290\ldots)$ (author's computation). From the point of view of the starting value at $x = 0$, any $y(0) < 0.729$ falls and any $y(0) > 0.729$ blows up. The same curve passes through $(-0.98, 0.0388\ldots)$, only a hair above the initial point $(-0.98, 0)$ that the course's applet exercise uses; we return to this in Section 2.8. (The course's applet task asks you to draw solutions through $(0, y_0)$ first for $y_0 \le 0.5$ and then for $0.5 \le y_0 \le 1$. In the first range everything falls into the funnel; the second range contains the separatrix height $0.729$, so you see both fates.)

We can prove the key facts about the lower side, with the tool we have. Take a solution $y$ and a point $c > \tfrac54$ with $-\sqrt c < y(c) < -\sqrt{c - 1}$ (inside the funnel). By Theorem 2.4 applied on $[c, X]$ for every $X$, the solution stays inside the funnel for all $x \ge c$, and so

$$
0 < y(x) + \sqrt x < \sqrt x - \sqrt{x-1} \to 0 ,
$$

so $y(x) + \sqrt x \to 0$: the solution is asymptotic to $-\sqrt x$. (That it exists for all $x \ge c$ also follows: it is confined to a bounded region on each finite interval, which prevents blow-up; this is a standard fact we use without proof.)

<!-- visual:f2-3 -->

## 2.6 Answering qualitative questions from the picture

Many questions about a solution can be settled without the solution. The method is always the same: translate the question into a statement about the sign of $y'$ or $y''$, which the equation supplies.

**Where are the critical points?** At a critical point $y' = 0$, so by the equation $f(x, y) = 0$: a solution can only have a maximum or minimum on the *nullcline*.

**Is a critical point a maximum or a minimum?** Differentiate the equation with respect to $x$, using the chain rule. If $y' = f(x, y)$ then

$$
y'' = \frac{\partial f}{\partial x} + \frac{\partial f}{\partial y}\, y' .
$$

At a critical point $y' = 0$, so $y'' = \partial f/\partial x$ there; its sign gives the second-derivative test.

**Where is the solution increasing?** Where $f > 0$, i.e. between nullclines on the side where the field rises.

> **Worked example 2.6: the critical points of $y' = y^2 - x$**
>
> (Problem Set 1, Part II.) *Where?* On the nullcline $y^2 = x$: a critical point $(c, d)$ satisfies $c = d^2$. *Kind?* Here $\partial f/\partial x = -1$ and $\partial f/\partial y = 2y$, so $y'' = -1 + 2y\,y'$. At a critical point $y' = 0$ and so $y'' = -1 < 0$: every critical point is a local maximum. (The picture in the applet shows only maxima; the calculation proves it.)
>
> *How many?* For $x < 0$ we have $f = y^2 - x > 0$, so there are no critical points there. At $x = 0$ the only point of the nullcline is the origin; the solution through it has a critical point there (a local maximum, since $y'' = -1$), and immediately afterwards it lies in the region $y^2 < x$ between the two halves of the nullcline (near the origin it behaves like $y \approx -x^2/2$). For $x > 0$ both halves of the nullcline are fences, as in Worked example 2.5: $y = -\sqrt x$ is a lower fence and $y = \sqrt x$ is an upper fence. By Theorem 2.4 a solution above the lower half can never cross it downward, and a solution below the upper half can never cross it upward. So the only possible crossings of the nullcline are from below through the lower half, or from above through the upper half, and in both cases the solution then lies in the region between the two halves, where it can never leave. Hence a solution crosses the nullcline at most once, and has at most one critical point, a local maximum.

> **Worked example 2.7: the critical points of $y' = x - 2y$**
>
> Here $y'' = 1 - 2y'$, so at a critical point $y'' = 1 > 0$: every critical point is a local minimum. The nullcline is $y = x/2$. We verify by substitution that $y = \tfrac12 x - \tfrac14 + Ce^{-2x}$ solves the equation: $y' = \tfrac12 - 2Ce^{-2x}$, and $x - 2y = x - x + \tfrac12 - 2Ce^{-2x}$ ✓. A critical point needs $\tfrac12 = 2Ce^{-2x}$, i.e. $e^{-2x} = 1/(4C)$, which has a solution if and only if $C > 0$, and then exactly one: $x = \tfrac12\ln(4C)$. Now $C = y(0) + \tfrac14$, which can match any initial value, so by uniqueness *every* solution has this form, and a solution has a critical point if and only if $y(0) > -\tfrac14$, i.e. it starts above the straight solution. For $y(0) = 1$ we have $C = \tfrac54$, the minimum is at $x = \tfrac12\ln 5 \approx 0.8047$ and its value is $y = x/2 \approx 0.4024$ (on the nullcline, as promised).

The course's practice problems ask the same questions of this equation and reach the same conclusions geometrically (at most one critical point; none below the straight solution).

**Behaviour as $x \to \infty$** is read from fences and funnels (Section 2.5). **Behaviour near the start** can include blow-up (Section 2.4). A short checklist for any new equation:

- Draw the nullcline and a few isoclines.
- Find straight-line or other special solutions (Theorem 2.1).
- Mark the regions where the slope is positive and negative.
- Compute $y''$ at critical points.
- Look for fences, funnels and a separatrix.

## 2.7 Euler's method

### The real problem: numbers, not pictures

The geometry told us that for $y' = y^2 - x$ the solution through $(0, -1)$ is funnelled toward $-\sqrt x$. But what is its value at $x = 1$? The picture alone can only say "about $-0.8$". When the equation cannot be solved exactly, and the "medium range" values must be accurate, the course states that numerical methods are usually the best option. Even when a formula exists, the formula may not help you compute: for $y' = y$, $y(0) = 1$, the exact solution is $e^x$ and $e = y(1)$, but nothing in the formula tells you that $e = 2.71828\ldots$. Some numerical process is needed to produce the digits.

### The tangent line approximation

Recall from calculus: near $x = a$, a differentiable function is approximated by its tangent line,

$$
y(a + h) \approx y(a) + y'(a)\, h .
$$

Here $h$ is a small step in $x$. For a differential equation we do not know $y$, but we know $y'(a)$ without knowing $y$ anywhere else, because the equation gives it: $y'(a) = f(a, y(a))$. So from the initial condition $y(a) = c$ alone we can compute the tangent line.

For $y' = y$ with $y(0) = 1$, one step of size $h = 1$ gives $y(1) \approx 1 + 1\cdot 1 = 2$, crude compared with $e \approx 2.718$. A half step gives $\sqrt e = y(\tfrac12) \approx 1 + 1\cdot\tfrac12 = 1.5$ against the true $1.6487$, much better in relative terms. The tangent line leaves the curve as you move away from the point of tangency, so the approximation works best for small $h$. The idea of Euler's method is to take many small steps instead of one big one, re-aiming at each stop.

### The method

> **Definition: Euler's method**
>
> To approximate the solution of the initial value problem $y' = f(x, y)$, $y(x_0) = y_0$, choose a **step size** $h > 0$ and compute, for $n = 1, 2, 3, \ldots$,
>
> - $x_n = x_{n-1} + h$,
> - $y_n = y_{n-1} + h\, f(x_{n-1}, y_{n-1})$.
>
> The number $y_n$ is the approximation to $y(x_n)$, the true solution's value at $x_n = x_0 + nh$.

**Notation.** $h$ is the step in $x$; $x_n = x_0 + nh$ is the $n$-th grid point; $y_n$ is the computed approximation (never the exact value, so write $y_n \approx y(x_n)$, not $y_n = y(x_n)$); and $m_n = f(x_n, y_n)$ is the slope used for the step from $x_n$ to $x_{n+1}$. In this notation the update reads $y_{n+1} = y_n + h\,m_n$.

**Derivation.** At the point $(x_n, y_n)$ the direction field gives the slope $m_n$. The line through that point with slope $m_n$ is the tangent line of the integral curve through $(x_n, y_n)$, and following it to $x_{n+1} = x_n + h$ raises $y$ by $m_n h$. Then we restart from the new point, which uses the field there. Another way to see the same formula: replace the derivative by a difference quotient, $y' \approx (y_{n+1} - y_n)/h$, in $y' = f(x, y)$ and solve for $y_{n+1}$ (this is how the course's problem-solving video introduces it).

The line segments are called **Euler struts** in the course, and their union is the **Euler polygon**. It starts on the integral curve through $(x_0, y_0)$, but each new strut starts from the *end* of the previous one, which is generally not on that curve; it is on a neighbouring integral curve. So the polygon is a chain of tangent segments, each tangent to a *different* integral curve. Keep this picture in mind; it explains every error discussed below.

**Hand computation.** The course recommends arranging the work in a table with columns $n$, $x_n$, $y_n$, $f(x_n, y_n)$ and $h\,f(x_n, y_n)$. Each row's last two columns feed the next row's $y$. As a pseudo-code:

```
x = x0; y = y0
for n = 1, 2, ..., N:
    m = f(x, y)        # slope at the current point
    y = y + h * m      # move along the strut
    x = x + h          # advance the grid
    record (x, y)
```

> **Worked example 2.8: Euler's method by hand**
>
> Estimate $y(1)$ for $y' = x - y$, $y(0) = 1$, with $h = 0.2$ (five steps).
>
> | $n$ | $x_n$ | $y_n$ | $f(x_n, y_n) = x_n - y_n$ | $h\,f(x_n, y_n)$ |
> |---|---|---|---|---|
> | 0 | 0 | 1 | $-1$ | $-0.2$ |
> | 1 | 0.2 | 0.8 | $-0.6$ | $-0.12$ |
> | 2 | 0.4 | 0.68 | $-0.28$ | $-0.056$ |
> | 3 | 0.6 | 0.624 | $-0.024$ | $-0.0048$ |
> | 4 | 0.8 | 0.6192 | $0.1808$ | $0.03616$ |
> | 5 | 1.0 | 0.65536 | | |
>
> Euler's estimate is $y(1) \approx 0.65536$.
>
> This equation has the exact solution $y = x - 1 + 2e^{-x}$ (we verified the family in Worked example 2.2; $C = 2$ fits $y(0) = 1$), so $y(1) = 2/e \approx 0.73576$. The error is $0.73576 - 0.65536 = 0.0804$: Euler's estimate is *too low*. The polygon dips, then rises slightly, and stays below the integral curve: the curve is bending upward away from each strut.

The figure compares polygons with step sizes $0.5$ and $0.2$ against the exact curve. A smaller step follows more closely, but never exactly.

<!-- visual:f2-4 -->

### Euler's method for $y' = f(x)$ is a Riemann sum

When the slope does not depend on $y$, the initial value problem $y' = f(x)$, $y(a) = y_0$ has the solution $y(x) = y_0 + \int_a^x f(t)\,dt$ (the fundamental theorem of calculus). Euler's step is $y_{n+1} = y_n + h f(x_n)$, so after $N$ steps $y_N = y_0 + h\sum_{n=0}^{N-1} f(x_n)$: the **left-endpoint Riemann sum** for the integral, which the course notes point out.

> **Worked example 2.9: an exactly solvable case, all $n$ at once**
>
> (Problem Set 1, Part II.) Take $y' = 2x$, $y(0) = 0$. The exact solution is $y = x^2$, so $y(1) = 1$. Euler with $n$ equal steps, $h = 1/n$, has $x_k = kh$ and $y_{k+1} = y_k + 2kh\cdot h = y_k + 2kh^2$. So $y_n = 2h^2(1 + 2 + \cdots + (n-1)) = 2h^2\cdot\tfrac{n(n-1)}{2} = n(n-1)h^2 = \tfrac{n-1}{n}$.
>
> For $n = 2$: $y_2 = \tfrac12$. For $n = 3$: $y_3 = \tfrac23$ (the table: $y_1 = 0$, $y_2 = 2/9$, $y_3 = 2/9 + 4/9 = 2/3$). As $n \to \infty$, $(n-1)/n \to 1 = y(1)$: the approximations converge. The error is exactly $1 - (n-1)/n = 1/n = h$. This is a first example of the central fact of the next section: the error is proportional to $h$.

## 2.8 How wrong is Euler's method?

Euler's polygon is not the integral curve. As the course notes put it, the direction field at the polygon's vertices differs from the field along the actual solution, and where the field changes rapidly the integral curve bends away from the strut. This section makes that precise and then shows what can go wrong in practice.

### The sign of the error: concave and convex

A function is **convex** on an interval if $y'' > 0$ there (it curves up) and **concave** if $y'' < 0$ (it curves down). A tangent line to a convex curve lies below it (nearby); to a concave curve, above it. Since each Euler strut is a tangent line, we expect Euler's estimate to be *too low* where solutions are convex and *too high* where they are concave.

To see exactly why, apply Taylor's theorem with the remainder term: if $y$ has a continuous second derivative, then for some point $\xi$ between $x_n$ and $x_n + h$,

$$
y(x_n + h) = y(x_n) + h\,y'(x_n) + \frac{h^2}{2}\,y''(\xi).
$$

Euler's step uses only the first two terms, so *if the step starts exactly on the solution*, its error in one step is

$$
y(x_{n+1}) - y_{n+1} = \frac{h^2}{2}\,y''(\xi).
$$

This is positive (estimate too low) exactly when $y''$ is positive. The formula is the **local error**: the damage done by one step.

After the first step the polygon is no longer on the true curve, so why should the sign persist? Here the Intersection Principle helps. Suppose every integral curve in the region the polygon passes through is convex. The first strut is tangent to the true curve and ends below it. The second strut is tangent to the integral curve through its own starting point; that curve is convex, so the strut ends below *it*; and that curve lies below the true curve, because integral curves cannot cross. Step by step, every vertex stays below the true curve. The same argument with "concave" and "above" gives an overestimate. So the sign rule is a theorem when all the nearby integral curves have the same concavity; when concavity changes, it is only a guide.

We can compute $y''$ without knowing $y$: differentiate the equation (Section 2.6), $y'' = \partial f/\partial x + (\partial f/\partial y)\,y'$ with $y'$ replaced by $f$.

> **Worked example 2.10: is the estimate too high or too low?**
>
> (Practice Problems 3, adapted to the full run.) Estimate $y(1.5)$ for $y' = y^2 - x^2$, $y(0) = -1$, with $h = 0.5$.
>
> | $n$ | $x_n$ | $y_n$ | $f(x_n, y_n) = y_n^2 - x_n^2$ | $h\,f(x_n, y_n)$ |
> |---|---|---|---|---|
> | 0 | 0 | $-1$ | $1$ | $0.5$ |
> | 1 | 0.5 | $-0.5$ | $0$ | $0$ |
> | 2 | 1.0 | $-0.5$ | $-0.75$ | $-0.375$ |
> | 3 | 1.5 | $-0.875$ | | |
>
> Estimate: $y(1.5) \approx -0.875$.
>
> *The sign.* Differentiating $y' = y^2 - x^2$ gives $y'' = 2y\,y' - 2x$. At the start, $y'' = 2(-1)(1) - 0 = -2 < 0$: concave, so the first strut lies above the curve and the estimate is likely too high. At $(0.5, -0.5)$: $y'' = 2(-0.5)(0) - 1 = -1 < 0$. At $(1, -0.5)$: $y'' = 2(-0.5)(-0.75) - 2 = -1.25 < 0$. All three steps are concave, so we expect an overestimate. The check: a high-accuracy numerical solution gives $y(1.5) = -1.1203$, and indeed $-0.875 > -1.1203$ ✓.
>
> Notice that this prediction used only the equation and the polygon's vertices, never the solution. Notice also its limits: the sign of $y''$ at the *vertices* describes the polygon's world, and the true solution drifts away. The prediction is reliable for small steps and curves that do not change concavity. If the curve changes from convex to concave inside a step, no prediction is possible, as the lecturer points out.

### How the error depends on the step size

Taking $N = (b - a)/h$ steps to travel from $a$ to $b$, and each step contributing a local error of size about $\tfrac12 y'' h^2$, the total error is of order $N h^2 \sim h$. (This is a heuristic: the errors made early are also carried and altered by later steps, but for well-behaved equations the carry-over only changes the constant.) The course states the result: for small enough $h$, the error of Euler's method at a fixed target point is at most $C_1 h$, where $C_1$ depends on the initial value problem and is hard to know in advance. Methods whose error is proportional to the first power of $h$ are called **first-order methods**. "First order" has nothing to do with first-order equations: it refers to the power of $h$.

The practical corollary, as the lecturer states it: **halve the step size and you halve the error.**

> **Worked example 2.11: the $h$-law exactly, for $y' = y$**
>
> Take $y' = y$, $y(0) = 1$, and estimate $e = y(1)$ with $n$ steps of size $h = 1/n$. Each step multiplies $y$ by $1 + h$, so $y_n = (1 + 1/n)^n$. Then:
>
> | $n$ | $h = 1/n$ | $(1 + 1/n)^n$ | error $e - (1 + 1/n)^n$ | $n \times$ error |
> |---|---|---|---|---|
> | 1 | 1 | 2 | 0.7183 | 0.718 |
> | 2 | 0.5 | 2.25 | 0.4683 | 0.937 |
> | 4 | 0.25 | 2.4414 | 0.2769 | 1.108 |
> | 8 | 0.125 | 2.5658 | 0.1525 | 1.220 |
> | 16 | 0.0625 | 2.6379 | 0.0804 | 1.286 |
> | 1000 | 0.001 | 2.7169 | 0.001358 | 1.358 |
>
> The last column settles to about $1.36$, so the error is about $1.36\,h$: halving $h$ halves the error. This agrees with a calculation: $\ln\big((1 + h)^{1/h}\big) = \dfrac{\ln(1 + h)}{h} = 1 - \dfrac h2 + \dfrac{h^2}{3} - \cdots$, so $(1+h)^{1/h} = e\cdot e^{-h/2 + \cdots} \approx e\,(1 - h/2)$, and the error is about $\dfrac e2\,h \approx 1.359\,h$ ✓. The course's note on further numerical methods quotes the constant "$C_1 \approx 1.3$" for this very problem.

### Taking smaller steps, and when to stop

The first line of defence, in the lecturer's words, is to halve the step size repeatedly "until the curve doesn't seem to change anymore". A reasonable procedure: compute with $h$, then $h/2$, then $h/4$; stop when successive answers agree to as many digits as you need. If the answers do not settle, the method has failed. Two cautions apply.

**Round-off.** Every arithmetic operation on a calculator or computer discards digits. With very small $h$ the number of steps grows and the small losses accumulate, so there is a smallest useful step. Do the arithmetic with many significant digits, preferably on a computer.

**The direction field varies.** The error constant $C_1$ is large where the field changes rapidly. Professional solvers shrink $h$ automatically where the field is steep (Section 2.9).

### Two cautionary tales

**Divergent estimates.** Consider $y' = y^2$, $y(0) = 1$, and the target $y(1)$. By the separation of variables of Chapter 1, $y = 1/(1 - x)$, which tends to $+\infty$ as $x \to 1^-$: the solution does not exist at $x = 1$. What does Euler's method do? With $h = 0.2$ the values at $x = 0, 0.2, \ldots, 1.0$ are $1, 1.2, 1.488, 1.93, 2.68, 4.11$ (rounded to two decimals after $1.488$). Smaller steps do not converge:

| $h$ | Euler estimate for $y(1)$ |
|---|---|
| 0.2 | 4.11 |
| 0.1 | 6.13 |
| 0.05 | 9.55 |
| 0.02 | 18.13 |

The estimates keep growing as $h$ shrinks, because there is nothing to converge to. (The course note lists larger numbers in this table, $37.6$, $91.25$ and $238.21$, for the smaller steps; recomputing the method for $h = 0.1$, $0.05$ and $0.02$ gives the values above. The lesson, which is the course's, is unchanged: if the answer does not settle as $h$ decreases, do not accept it.) The lecturer's summary is the one to remember: the computer does not eliminate the need to think.

**Crossing a separatrix.** For $y' = y^2 - x$, start at $(-0.98, 0)$. The separatrix passes through $(-0.98, 0.0388\ldots)$, just above the starting point, so the true solution lies below it and runs down along $-\sqrt x$ (at $x = 8$ it is $-2.796$). But the solutions there are concave ($y'' = 2yy' - 1 = -1$ at the starting point), so Euler overestimates, and the slope it uses, $f(-0.98, 0) = 0.98$ to start with, is steep: the polygon overshoots upward. With $h = 0.5$ the very first strut ends at $(-0.48, 0.49)$, already *above* the separatrix (which passes through $(-0.48, 0.443)$, author's computation). With $h = 0.25$ the first strut, ending at $(-0.73, 0.245)$, is still just below the separatrix, but the third vertex, at $x = -0.23$, is above it. From then on each polygon behaves like an integral curve from the blow-up side: with $h = 0.5$ it exceeds $10^6$ after $10$ steps, at $x = 4.02$; with $h = 0.25$ after $18$ steps. Euler's polygon has crossed a barrier the real solution cannot cross. Smaller steps do eventually cure this: with $h = 0.125$ (and with $h = 0.05$) the polygon stays below the separatrix and falls into the funnel along $-\sqrt x$, as the true solution does. (The course note says that *all* the Euler polygons cross; that is true only for steps that are not small enough.) The danger is that nothing in a single computation tells you which side you are on, which is why the course recommends studying the equation geometrically before trusting a computation, and why the halve-and-compare test matters.

**Catastrophic overshoot.** On the same equation with $y(0) = -1$ and a large step $h = 1$, the polygon goes $-1, 0, -1, -2, -1, -4, 7$ at $x = 0, 1, \ldots, 6$. Each strut overshoots the funnel; at $x = 6$ the estimate is $7$ while the true solution is near $-2.4$.

<!-- visual:i2-2 -->

## 2.9 Better slopes: Heun's method and Runge–Kutta

### The idea

Look at the general form of every step:

$$
x_{n+1} = x_n + h, \qquad y_{n+1} = y_n + h\,m .
$$

Euler's method takes $m = f(x_n, y_n)$, the slope at the *start* of the step. If the curve bends, this slope is wrong for the whole step (too small on a convex curve, too large on a concave one). Better methods keep $h$ fixed in advance and put their effort into choosing a better $m$. The standard first improvement is to ask also for the slope at the other end of the strut, and average the two.

### Improved Euler (Heun's method, RK2)

> **Definition: Heun's method (RK2)**
>
> Given $(x_n, y_n)$ and $h$:
>
> - $k_1 = f(x_n, y_n)$, the slope at the start of the strut;
> - $(a, b) = (x_n + h,\ y_n + h k_1)$, the end point of the Euler strut;
> - $k_2 = f(a, b)$, the slope at that end point;
> - $m = \tfrac12 (k_1 + k_2)$, the average;
> - $y_{n+1} = y_n + h\,m$ and $x_{n+1} = x_n + h$.

The course calls this the Improved Euler, RK2, or Heun method. Here $k_1$ is the slope at the start of the strut, $k_2$ the slope of the field at the strut's tentative end, and $m$ their average, which is more likely to hit the curve, as the lecturer says, than the slope $k_1$, which "is sure to be too low if the curve is convex".

> **Worked example 2.12: one step of Euler versus Heun**
>
> Take $y' = 2x - y$, $y(0) = 1$, $h = 0.25$. The exact solution is $y = 2x - 2 + 3e^{-x}$ (check: $y' = 2 - 3e^{-x}$ and $2x - y = 2 - 3e^{-x}$ ✓; $y(0) = -2 + 3 = 1$ ✓), so $y(0.25) = 0.5 - 2 + 3e^{-0.25} = 0.83640$.
>
> *Euler:* $k_1 = f(0, 1) = -1$, $y_1 = 1 + 0.25(-1) = 0.75$. Error $0.0864$.
>
> *Heun:* $k_1 = -1$. The strut ends at $(a, b) = (0.25, 0.75)$. $k_2 = f(0.25, 0.75) = 0.5 - 0.75 = -0.25$. $m = (-1 - 0.25)/2 = -0.625$. $y_1 = 1 + 0.25(-0.625) = 0.84375$. Error $0.0073$ (the estimate is a little high here).
>
> One step of Heun is about twelve times more accurate than one step of Euler, for two evaluations of the field instead of one.

**Order.** Heun's method is a **second-order method**: for small $h$ its error is at most $C_2h^2$, where the constant $C_2$ depends on the initial value problem. Halving $h$ divides the error by about $4$. Experiment: for $y' = y$, $y(0) = 1$, target $y(1)$, the Heun errors with $n = 5, 10, 20, 40$ steps are $1.557 \times 10^{-2}$, $4.20 \times 10^{-3}$, $1.09 \times 10^{-3}$ and $2.78 \times 10^{-4}$: successive ratios $3.71, 3.85, 3.93$, approaching $4$. The Euler errors in the same runs are $0.2300, 0.1245, 0.0650, 0.0332$, with ratios $1.85, 1.92, 1.96$, approaching $2$.

**A fair comparison.** Each evaluation of $f$ costs time, and in applications usually money. Euler uses one evaluation per step; Heun uses two. For the same cost compare Euler with step $h$ to Heun with step $2h$: errors about $C_1 h$ against about $C_2(2h)^2 = 4C_2h^2$. For small $h$ the second is smaller whatever the constants.

### Runge–Kutta of order four (RK4)

The standard workhorse evaluates the field four times per step. The course does not write out the formulas ("easy enough to look up") but states its properties; for completeness here is the standard form (beyond the course text):

$$
\begin{aligned}
k_1 &= f(x_n, y_n), & k_2 &= f\big(x_n + \tfrac h2,\ y_n + \tfrac h2 k_1\big),\\
k_3 &= f\big(x_n + \tfrac h2,\ y_n + \tfrac h2 k_2\big), & k_4 &= f\big(x_n + h,\ y_n + h k_3\big),
\end{aligned}
$$

and then $y_{n+1} = y_n + h\,m$ with $m = \dfrac{k_1 + 2k_2 + 2k_3 + k_4}{6}$. It is a **fourth-order method**: the error is about $C_4h^4$. Euler is sometimes called RK1. For the same example as before, one RK4 step with $h = 0.25$ on $y' = 2x - y$, $y(0) = 1$, uses

$$
\begin{aligned}
k_1 &= -1, & k_2 &= f(0.125,\ 0.875) = -0.625,\\
k_3 &= f(0.125,\ 0.921875) = -0.671875, & k_4 &= f(0.25,\ 0.83203125) = -0.33203125,
\end{aligned}
$$

so $m = (-1 - 1.25 - 1.34375 - 0.33203125)/6 = -0.654296875$ and $y_1 = 0.83642578\ldots$, which differs from the exact $0.83640$ by about $2.3 \times 10^{-5}$.

### The comparison on $e$

The course compares the three methods on $y' = y$, $y(0) = 1$, $y(1) = e$, giving each method **1000 evaluations** of the field: Euler with $h = 0.001$, Heun with $h = 0.002$ (500 steps of two evaluations), RK4 with $h = 0.004$ (250 steps of four).

| Method | Step size | Evaluations | Error in $e$ |
|---|---|---|---|
| Euler (RK1) | 0.001 | 1000 | $1.36 \times 10^{-3}$ |
| Heun (RK2) | 0.002 | 1000 | $1.81 \times 10^{-6}$ |
| RK4 | 0.004 | 1000 | $5.78 \times 10^{-12}$ |

(Our recomputation agrees with the course's table, $1.3 \times 10^{-3}$, $1.8 \times 10^{-6}$ and $5.8 \times 10^{-12}$.) At equal cost, RK4 is accurate to about eleven digits, Euler to about three. The course's moral: Euler's method often offers poor precision, and RK4 is essentially always the most accurate; methods of still higher order exist, but RK4 has proved a good compromise.

<!-- visual:f2-5 -->

### Where these methods come from: integration rules

When the slope does not depend on $y$, $y' = f(x)$, the exact answer is an integral, and the three methods become familiar integration rules:

- Euler's method gives the left-endpoint Riemann sum;
- Heun's method gives the trapezoidal rule, since $k_1 = f(x_n)$, $k_2 = f(x_n + h)$ and $y_{n+1} - y_n = \tfrac h2\,(f(x_n) + f(x_n + h))$;
- RK4 gives Simpson's rule: here $k_2 = k_3 = f(x_n + h/2)$, so $m = \tfrac16\,(f(x_n) + 4f(x_n + h/2) + f(x_n + h))$.

This explains the orders: the trapezoidal rule has error of order $h^2$ per unit length and Simpson's rule of order $h^4$.

### Variable step size

No fixed $h$ is safe for every equation (Section 2.8). A **variable step size** method makes the "halve and compare" test inside the computation, at each step: it estimates whether the step was accurate enough, shrinks $h$ where the field changes quickly and enlarges it where the field is calm. The course describes them as generally the most accurate numerical methods "at an acceptable cost in additional computation"; details are beyond this chapter.

## 2.10 Why numerical methods matter, and working with the applets

Section 2.1 asked what we can know about an equation we cannot solve. Looking back over the chapter, the answer has two layers, and it is worth stating how they fit together. The lecturer's remark in the numerical lecture is blunt: in real life, most differential equations are solved by numerical methods; the solutions drawn on a computer screen are computed numerically and plotted as points. Even when a formula exists, you still need numerical work to extract digits from it (the number $e$ again). The Session 3 introduction adds that most differential equations cannot be solved exactly at all, and that the importance of geometric and numerical methods "should not be underestimated".

The geometry answers *qualitative* questions with certainty: Where are the maxima? Does the solution exist for all $x$? Where does it go for large $x$? The numerical methods answer *quantitative* ones at the scale of the picture: what is the value at $x = 1$? The two are used together. The geometry detects the separatrix before the computer crosses it (Section 2.8); the computer measures what the geometry only bounds (Worked example 2.5: the funnel confines $y(100)$ to a window of width $0.05$, and the solver locates the value inside it).

The course's **Euler's Method applet** shows these things: choose an equation and a starting point, press *Actual* to draw the true solution, and step through the Euler polygon with chosen $h$. The demonstration uses $y' = y^2 - x$ with $y(0) = -1$: the true $y(1)$ is $-0.833$; a single step of size $1$ gives $0$; with $h = \tfrac14$ the estimate is about $-0.75$; with $h = \tfrac18$, about $-0.80$ (our values: $-0.7545$ and $-0.7977$; the true value is $-0.8334$). All of these polygons lie *above* the true curve, which the demonstration explains by noting that the field decreases in the $x$-direction ($\partial f/\partial x = -1$): each strut starts with a slope that the field then undercuts, as in the concave-curve picture of Section 2.8. (Our check confirms the picture: along the true solution $y'' = 2yy' - 1$ stays below $-0.49$ on $[0, 1]$, so the curve is concave there, and every vertex of each of these polygons lies above it.) The applet exercises ask you to repeat this for $y' = 0.5y + 1$ from $(-2, -1)$ (Exercise 17 below) and for $y' = y^2 - 2y + 1$ from $(-1, -1)$ (Exercise 15), and to try $y' = y^2 - x$ from $(-0.98, 0)$ (Section 2.8). The interactive of Section 2.8 reproduces them and adds Heun and RK4 for comparison.

## 2.11 Exercises

1. **(Concept)** For $y' = 2x - y$, find the slope of the direction field at $(1, 1)$, $(-1, 2)$, $(2, 0)$ and $(0, -3)$. Which points lie on the isocline $m = 3$? Write its equation.
2. **(Computation)** (Adapted from Problem Set 1, Part I.) For $y' = 2x + y$, find the isoclines. Find a solution whose graph is itself an isocline, and verify by calculation that it is a solution.
3. **(Computation)** (Adapted from Problem Set 1, Part I.) For $y' = -y/x$, find the isoclines and describe the direction field. Show that $y = c/x$ is a solution for every constant $c$ and explain why the picture is consistent with the Intersection Principle.
4. **(Concept)** (a) Show that $y = 0$ and $y = x^3$ both solve $y' = 3y^{2/3}$ with $y(0) = 0$. (b) For every constant $c > 0$, show that the function equal to $0$ for $x \le c$ and to $(x - c)^3$ for $x > c$ is also a solution through $(0, 0)$. (c) Which hypothesis of Theorem 2.2′ fails, and where?
5. **(Proof)** Suppose $f$ and $\partial f/\partial y$ are continuous everywhere, and $y_1$, $y_2$ are solutions of $y' = f(x, y)$ on an interval $I$ with $y_1(a) < y_2(a)$ at some $a$ in $I$. Prove that $y_1(x) < y_2(x)$ for every $x$ in $I$.
6. **(Computation)** For $y' = y^2$, show that $y = c/(1 - cx)$ solves the equation with $y(0) = c$. For $c = 2$ and $c = -1$ state the largest interval containing $x = 0$ on which the solution is defined. What is the solution through $(0, 0)$?
7. **(Computation)** For $y' = x - 2y$, show that the line $y = x/2 - c$ is an upper fence when $c < \tfrac14$ and a lower fence when $c > \tfrac14$. Use $c = 0.2$ and $c = 0.3$ to describe a strip of width $0.1$ from which no solution can escape, and explain why you cannot get a funnel (width tending to $0$) from lines of this form.
8. **(Computation)** For $y' = x - 2y$ with $y(0) = 2$: find the exact solution $y = \tfrac12x - \tfrac14 + Ce^{-2x}$ (determine $C$), the location and value of its critical point, and verify that it is a minimum.
9. **(Application)** For $y' = y^2 - x$, use the funnel of Worked example 2.5 to bound $y(400)$ for the solution through $(10, -3.1)$. First check that the starting point lies inside the funnel.
10. **(Computation)** Use Euler's method with $h = 0.25$ to estimate $y(1)$ for $y' = 2x - y$, $y(0) = 1$. Make a table. Compare with the exact solution $y = 2x - 2 + 3e^{-x}$ and predict, from $y''$ at the start, whether the estimate is too high or too low.
11. **(Proof)** Euler's method on $y' = 3x^2$, $y(0) = 0$ with $n$ steps of size $h = 1/n$. Show that the estimate of $y(1)$ is $(n - 1)(2n - 1)/(2n^2)$ and that the error is $(3n - 1)/(2n^2)$. Conclude that the error is $\tfrac32 h - \tfrac12 h^2$. (Hint: $1^2 + 2^2 + \cdots + (n-1)^2 = (n - 1)n(2n - 1)/6$.)
12. **(Proof)** For $y' = y$, $y(0) = 1$, show that Euler's estimate of $y(1)$ with $n$ steps is $(1 + 1/n)^n$ and that $n\big(e - (1 + 1/n)^n\big) \to e/2$ as $n \to \infty$. (Use $\ln(1 + t) = t - t^2/2 + t^3/3 - \cdots$.)
13. **(Concept)** For $y' = y^2$, $y(0) = 1$, compute the Euler estimates of $y(1)$ with $h = 0.25$ (four steps). Explain why the exact solution makes it pointless to ask for a "converged" answer, and why every Euler estimate here is too low.
14. **(Computation)** For $y' = x - y$, $y(0) = 1$, take two steps of Heun's method with $h = 0.5$ to estimate $y(1)$. Find the error against the exact value $y(1) = 2/e$ (Worked example 2.8), and compare with the Euler estimate of Worked example 2.8, which used $h = 0.2$. Which computation used more evaluations of $f$, and which was more accurate?
15. **(Concept)** For $y' = y^2 - 2y + 1$, $y(-1) = -1$: (a) show the exact solution is $y = 1 - 1/(x + 3/2)$; (b) decide, by computing $y''$ along the solution, whether Euler's estimates are too high or too low; (c) take one Euler step with $h = 0.5$ and check your prediction.
16. **(Proof)** Show that for $y' = f(x)$ one step of RK4 gives $y_{n+1} - y_n = \tfrac h6\big(f(x_n) + 4f(x_n + \tfrac h2) + f(x_n + h)\big)$ (Simpson's rule). Apply one step to $y' = x^3$, $y(0) = 0$, $h = 1$, and compare with $y(1)$.
17. **(Application)** (Beyond the course.) A cup of coffee at $90^\circ$C in a $20^\circ$C room obeys $T' = -0.1(T - 20)$, with $t$ in minutes. (a) Use Euler with $h = 5$ to estimate $T(20)$ and compare with $20 + 70e^{-2}$. (b) Do it again with $h = 1$ (give only the final value). (c) With $h = 25$, take two steps, and explain why the result is absurd and what the condition on $h$ is. (d) In the applet exercise $y' = 0.5y + 1$, $y(-2) = -1$, say whether the Euler estimates are too high or too low.

### Solutions

> **Solution 2.1**
>
> The slope function is $f(x, y) = 2x - y$. At $(1, 1)$: $2 - 1 = 1$. At $(-1, 2)$: $-2 - 2 = -4$. At $(2, 0)$: $4 - 0 = 4$. At $(0, -3)$: $0 + 3 = 3$. The isocline $m = 3$ is $2x - y = 3$, that is $y = 2x - 3$. Only $(0, -3)$ lies on it: $2 \cdot 0 - 3 = -3$ ✓ (for $(2, 0)$: $2 \cdot 2 - 3 = 1 \ne 0$).

> **Solution 2.2**
>
> The isocline for slope $m$ is $2x + y = m$, i.e. $y = -2x + m$: parallel lines of slope $-2$. A solution whose graph is an isocline must be a line $y = -2x + m$ that has slope $m$, since on that isocline the field has slope $m$. The line has slope $-2$, so $m = -2$ and the candidate is $y = -2x - 2$. Verification: $y' = -2$ and $2x + y = 2x - 2x - 2 = -2$ ✓. (Theorem 2.1 gives the same: the straight-line solution has slope $-2$ and lies in the isocline $m = -2$.)

> **Solution 2.3**
>
> Isoclines: $-y/x = m$ gives $y = -mx$, lines through the origin, with the segments on each line having slope $m$ (the line $y = -mx$ itself has slope $-m$, so for $m \ne 0$ the field crosses it at a different slope; $m = 0$ is the $x$-axis, $y = 0$). The field is undefined on the $y$-axis $x = 0$. For $y = c/x$: $y' = -c/x^2$ and $-y/x = -(c/x)/x = -c/x^2$ ✓. These are hyperbolas, with $c = 0$ the $x$-axis; for different $c$ they do not meet, because $c/x = c'/x$ forces $c = c'$ at any $x \ne 0$. This agrees with the Intersection Principle: $f(x, y) = -y/x$ and $\partial f/\partial y = -1/x$ are continuous for $x \ne 0$, so integral curves in the half planes $x > 0$ and $x < 0$ never meet.

> **Solution 2.4**
>
> (a) $y = 0$: $y' = 0 = 3 \cdot 0$ ✓. $y = x^3$: $y' = 3x^2$ and $3y^{2/3} = 3(x^3)^{2/3} = 3x^2$ ✓ (the real cube root satisfies $(x^3)^{2/3} = x^2$ for all real $x$).
>
> (b) For $x < c$ the function is $0$ with $y' = 0 = 3 \cdot 0$ ✓. For $x > c$ it is $(x - c)^3$ with $y' = 3(x - c)^2 = 3((x - c)^3)^{2/3}$ ✓. At $x = c$ the two pieces both have value $0$ and derivative $0$ (the derivative of $(x-c)^3$ at $c$ is $3 \cdot 0 = 0$), so the function is differentiable there with $y'(c) = 0 = 3y(c)^{2/3}$ ✓. It passes through $(0, 0)$ since $0 \le c$. As $c$ ranges over $c > 0$ this gives infinitely many solutions through the origin, besides $y = 0$ and $y = x^3$ (the case $c = 0$).
>
> (c) $f(x, y) = 3y^{2/3}$ is continuous everywhere, but $\partial f/\partial y = 2y^{-1/3}$ is not defined, and unbounded, at $y = 0$. So the second hypothesis fails along $y = 0$, in particular at $(0, 0)$.

> **Solution 2.5**
>
> Suppose the conclusion fails: there is a point $x_1$ in $I$ with $y_1(x_1) \ge y_2(x_1)$. The function $d = y_2 - y_1$ is continuous, with $d(a) > 0$ and $d(x_1) \le 0$. By the intermediate value theorem $d$ vanishes at some point $x^\ast$ between $a$ and $x_1$ (if $d(x_1) = 0$ take $x^\ast = x_1$). Then $y_1(x^\ast) = y_2(x^\ast)$: two integral curves meet. By uniqueness (Theorem 2.2′, or the Intersection Principle), $y_1 = y_2$ on $I$. But this contradicts $y_1(a) < y_2(a)$. So $y_1 < y_2$ everywhere on $I$. (This is the sentence "integral curves never cross, so they keep their order".)

> **Solution 2.6**
>
> $y = c/(1 - cx)$: $y' = c \cdot c/(1 - cx)^2 = y^2$ ✓, and $y(0) = c$ ✓. For $c = 2$: $y = 2/(1 - 2x)$ is defined for $x < \tfrac12$ (the interval containing $0$ is $(-\infty, \tfrac12)$); it tends to $+\infty$ as $x \to \tfrac12^-$. For $c = -1$: $y = -1/(1 + x)$ is defined for $x > -1$, the interval is $(-1, \infty)$; it tends to $-\infty$ as $x \to -1^+$, and to $0$ as $x \to \infty$. The solution through $(0, 0)$ is $y = 0$ (check: $0' = 0 = 0^2$); by uniqueness it is the only one, which is consistent: the formula with $c = 0$ also gives $y = 0$.

> **Solution 2.7**
>
> For $L(x) = x/2 - c$: $L' = \tfrac12$ and $f(x, L) = x - 2(x/2 - c) = 2c$. If $2c > \tfrac12$, i.e. $c > \tfrac14$, then $L' < f(x, L)$: lower fence. If $c < \tfrac14$, $L' > f$: upper fence. (For $c = \tfrac14$ equality holds: the integral curve found in Worked example 2.3.)
>
> With $c = 0.2$ the line $y = x/2 - 0.2$ is an upper fence and with $c = 0.3$ the line $y = x/2 - 0.3$ a lower fence. A solution that starts between them stays between them for all later $x$, a strip of vertical width $0.3 - 0.2 = 0.1$. The two lines are parallel, so the distance between them stays $0.1$ and does not tend to $0$: not a funnel. For a pair of lines $x/2 - c_1$ (upper, $c_1 < \tfrac14$) and $x/2 - c_2$ (lower, $c_2 > \tfrac14$) the width $c_2 - c_1$ is always positive and constant, though it can be made as small as we like by choosing $c_1, c_2$ close to $\tfrac14$.

> **Solution 2.8**
>
> $y(0) = -\tfrac14 + C = 2$ gives $C = \tfrac94$. A critical point needs $y' = \tfrac12 - 2Ce^{-2x} = 0$, i.e. $e^{-2x} = 1/(4C) = \tfrac19$, so $x = \tfrac12\ln 9 = \ln 3 \approx 1.0986$. On the nullcline, $y = x/2 \approx 0.5493$ (check: $\tfrac12 \cdot 1.0986 - 0.25 + \tfrac94 \cdot \tfrac19 = 0.5493 - 0.25 + 0.25 = 0.5493$ ✓). Second derivative: $y'' = 4Ce^{-2x} = 4 \cdot \tfrac94 \cdot \tfrac19 = 1 > 0$, so it is a minimum; this matches the general formula $y'' = 1 - 2y' = 1$ at a critical point.

> **Solution 2.9**
>
> At $x = 10$: $-\sqrt{10} \approx -3.1623$ and $-\sqrt 9 = -3$. Since $-3.1623 < -3.1 < -3$, the point $(10, -3.1)$ lies between $L = -\sqrt x$ and $U = -\sqrt{x - 1}$, inside the funnel (and $10 > \tfrac54$). By Theorem 2.4 the solution stays inside, so $-\sqrt{400} < y(400) < -\sqrt{399}$, i.e. $-20 < y(400) < -19.975$ (since $\sqrt{399} \approx 19.975$). A numerical integration from $(10, -3.1)$ gives $y(400) \approx -19.9994$, inside the window.

> **Solution 2.10**
>
> | $n$ | $x_n$ | $y_n$ | $f = 2x_n - y_n$ | $h f$ |
> |---|---|---|---|---|
> | 0 | 0 | 1 | $-1$ | $-0.25$ |
> | 1 | 0.25 | 0.75 | $-0.25$ | $-0.0625$ |
> | 2 | 0.5 | 0.6875 | $0.3125$ | $0.078125$ |
> | 3 | 0.75 | 0.765625 | $0.734375$ | $0.18359375$ |
> | 4 | 1.0 | 0.94921875 | | |
>
> The estimate is $y(1) \approx 0.9492$. The exact value is $y(1) = 2 - 2 + 3/e = 1.1036$. The error is $0.1544$; the estimate is too low. The prediction: $y'' = 2 - y'$, and at $(0, 1)$ we have $y' = -1$, so $y'' = 3 > 0$: convex, so Euler is too low ✓.

> **Solution 2.11**
>
> $x_k = kh$, $y_{k+1} = y_k + h \cdot 3(kh)^2 = y_k + 3k^2h^3$, $y_0 = 0$. So $y_n = 3h^3\sum_{k=0}^{n-1} k^2 = 3h^3\cdot\dfrac{(n-1)n(2n-1)}{6} = \dfrac{h^3 n (n-1)(2n-1)}{2}$. With $h = 1/n$ this is $\dfrac{(n-1)(2n-1)}{2n^2}$. The exact value is $y(1) = 1$, and the error is $1 - \tfrac{(n-1)(2n-1)}{2n^2} = \tfrac{2n^2 - (2n^2 - 3n + 1)}{2n^2} = \tfrac{3n - 1}{2n^2} = \tfrac{3}{2n} - \tfrac{1}{2n^2} = \tfrac32 h - \tfrac12 h^2$.
>
> Check, $n = 10$: estimate $9 \cdot 19/200 = 0.855$, error $0.145 = (30 - 1)/200$ ✓. The error is proportional to $h$ (constant $\tfrac32$ for small $h$): Euler is first order.

> **Solution 2.12**
>
> Each step multiplies by $1 + h$: $y_{k+1} = y_k + h\,y_k = (1 + h)y_k$, so $y_n = (1 + h)^n = (1 + 1/n)^n$ with $h = 1/n$. Let $t = 1/n$. Then $\ln (1 + t)^{1/t} = \ln(1 + t)/t = 1 - t/2 + t^2/3 - \cdots$. So $(1 + 1/n)^n = \exp\big(1 - t/2 + O(t^2)\big) = e\cdot\big(1 - t/2 + O(t^2)\big)$, using $e^s = 1 + s + O(s^2)$. Hence $e - (1 + 1/n)^n = e\,(t/2 + O(t^2))$ and $n\big(e - (1 + 1/n)^n\big) = e/2 + O(1/n) \to e/2 \approx 1.3591$. This matches the column of Worked example 2.11 (1.358 at $n = 1000$).

> **Solution 2.13**
>
> $f = y^2$, $h = 0.25$: $y_1 = 1 + 0.25 \cdot 1 = 1.25$; $y_2 = 1.25 + 0.25 \cdot 1.5625 = 1.640625$; $y_3 = 1.640625 + 0.25 \cdot 2.69165\ldots = 2.313538$; $y_4 = 2.313538 + 0.25 \cdot 5.35246\ldots = 3.651652$. So $y(1) \approx 3.65$. The exact solution is $y = 1/(1 - x)$, with a blow-up at $x = 1$, so there is no true value of $y(1)$ for the estimates to approach; as $h$ decreases the estimates keep growing (Section 2.8), and the right conclusion is that the method is reporting the failure of the solution to exist. Every integral curve with $y > 0$ is convex, since $y'' = 2yy' = 2y^3 > 0$, and the polygon stays in $y > 0$. So, by the argument of Section 2.8, each strut is tangent to a convex integral curve that lies below the true one and ends below that curve: every vertex lies below the true solution $1/(1 - x)$ on $[0, 1)$, and at $x = 1$ every estimate is finite while the true solution has run off to $+\infty$.

> **Solution 2.14**
>
> $f(x, y) = x - y$, $h = 0.5$.
>
> *Step 1*, from $(0, 1)$: $k_1 = 0 - 1 = -1$; the Euler strut ends at $(0.5,\ 1 + 0.5(-1)) = (0.5, 0.5)$; $k_2 = 0.5 - 0.5 = 0$; $m = (-1 + 0)/2 = -0.5$; $y_1 = 1 + 0.5(-0.5) = 0.75$.
>
> *Step 2*, from $(0.5, 0.75)$: $k_1 = 0.5 - 0.75 = -0.25$; the strut ends at $(1,\ 0.75 + 0.5(-0.25)) = (1, 0.625)$; $k_2 = 1 - 0.625 = 0.375$; $m = (-0.25 + 0.375)/2 = 0.0625$; $y_2 = 0.75 + 0.5 \cdot 0.0625 = 0.78125$.
>
> Heun's estimate is $y(1) \approx 0.78125$; the exact value is $2/e \approx 0.73576$, so the error is $0.0455$ (too high). Euler with $h = 0.2$ gave $0.65536$, error $0.0804$ (too low). Heun used $2 \times 2 = 4$ evaluations of $f$, Euler $5$; Heun was still almost twice as accurate. With such large steps the order-two advantage is modest; it grows as $h$ shrinks.

> **Solution 2.15**
>
> (a) Check: $y = 1 - (x + \tfrac32)^{-1}$ gives $y' = (x + \tfrac32)^{-2}$ and $y^2 - 2y + 1 = (y - 1)^2 = (x + \tfrac32)^{-2}$ ✓; $y(-1) = 1 - 1/(0.5) = -1$ ✓.
>
> (b) $y' = (y - 1)^2$ so $y'' = 2(y - 1)y' = 2(y - 1)^3$, which is negative while $y < 1$. The solution is concave (curves down) for all $x > -\tfrac32$, so tangent lines lie above it and Euler's estimates are too high.
>
> (c) $f(-1, -1) = (-2)^2 = 4$ and $y_1 = -1 + 0.5 \cdot 4 = 1$ at $x = -0.5$. The exact value is $1 - 1/(1) = 0$. Too high ✓ (the estimate $1$ against the true $0$; the step is large because the field is steep).

> **Solution 2.16**
>
> For $y' = f(x)$ the slope does not depend on $y$, so $k_1 = f(x_n)$, $k_2 = f(x_n + h/2)$, $k_3 = f(x_n + h/2)$ (the same value, because $f$ does not depend on $y$) and $k_4 = f(x_n + h)$. Then $m = (k_1 + 2k_2 + 2k_3 + k_4)/6 = \big(f(x_n) + 4f(x_n + h/2) + f(x_n + h)\big)/6$, and $y_{n+1} - y_n = h\,m$ is Simpson's rule. For $f = x^3$, $h = 1$, $x_0 = 0$: $y_1 = \tfrac16(0 + 4 \cdot \tfrac18 + 1) = \tfrac16 \cdot \tfrac32 = \tfrac14$, and the exact $y(1) = \tfrac14$: Simpson's rule is exact for cubics.

> **Solution 2.17**
>
> $f(t, T) = -0.1(T - 20)$. (a) $h = 5$: each step multiplies $T - 20$ by $1 - 0.1 \cdot 5 = 0.5$. $T_0 = 90$; $T_1 = 90 - 5 \cdot 7 = 55$; $T_2 = 55 - 5 \cdot 3.5 = 37.5$; $T_3 = 37.5 - 5 \cdot 1.75 = 28.75$; $T_4 = 28.75 - 5 \cdot 0.875 = 24.375$. Estimate $T(20) \approx 24.4^\circ$C. Exact: $20 + 70e^{-2} = 29.47$. Error about $5.1^\circ$.
>
> (b) With $h = 1$ the factor is $0.9$ and $T_{20} = 20 + 70 \cdot 0.9^{20} = 28.51$, error about $0.96^\circ$ (about five times smaller than (a), consistent with a first-order method: step size divided by five).
>
> (c) With $h = 25$ the factor is $1 - 2.5 = -1.5$: $T_1 = 20 + 70(-1.5) = -85$ and $T_2 = 20 + 70(2.25) = 177.5$. The estimates oscillate with growing amplitude, while the true temperature, $25.7^\circ$ at $t = 25$ and $20.5^\circ$ at $t = 50$, decays smoothly to $20^\circ$. Each step $T_{n+1} - 20 = (1 - 0.1h)(T_n - 20)$ shrinks the deviation only if $|1 - 0.1h| < 1$, i.e. $0 < h < 20$. (This stability limit, $hk < 2$ for $y' = -ky$, is an extra; it is a simple illustration of the course's warning that large steps can be catastrophic.)
>
> (d) For $y' = 0.5y + 1$: $y'' = 0.5y' = 0.5(0.5y + 1)$. At $(-2, -1)$: $y' = 0.5$ and $y'' = 0.25 > 0$, and in general $y'' > 0$ while $y > -2$, which holds for the solution through $(-2, -1)$ (the line $y = -2$ is itself a solution, so by the Intersection Principle the solution stays above it). The solution is convex, so the Euler estimates are too low, for all three step sizes $0.5$, $0.25$, $0.125$.

## 2.12 Summary

**Seeing without formulas.** The equation $y' = f(x, y)$ assigns a slope to every point; the direction field is the picture of these slopes and the integral curves are the graphs of solutions. Isoclines $f(x, y) = m$ make it possible to draw the field by hand; the nullcline $m = 0$ marks where solutions can have maxima and minima, and the sign of $y''$ at such a point (computed from the equation) tells which. A straight-line solution lies in the isocline of its own slope.

**What the theory guarantees.** If $f$ and $\partial f/\partial y$ are continuous, there is exactly one solution through each point, possibly on a short interval only. Hence integral curves never meet (the Intersection Principle). Failure of the hypotheses can mean no solution or many ($x y' = y$ at the origin; $y' = x\sqrt y$ or $y' = 3y^{2/3}$ at $y = 0$).

**Long-term behaviour.** A lower fence has slope less than the field, an upper fence greater; curves cannot cross them in the wrong direction. Two fences that approach each other form a funnel and trap solutions; a separatrix divides solutions of different fate.

**Numerics.** Euler's method follows tangent lines: $y_{n+1} = y_n + h f(x_n, y_n)$. Its error is of order $h$: halve $h$, halve the error. The sign of the error follows the concavity of the solution. Heun's method (order two) and RK4 (order four) improve the slope used in each step; at equal cost RK4 is vastly more accurate. No step size is safe on its own: always shrink $h$ until the answer settles, and check the geometry to avoid crossing a separatrix or running past a blow-up.

- Direction field, isoclines, nullcline, integral curve: Sections 2.2 and 2.3.
- Existence, uniqueness, Intersection Principle: Section 2.4.
- Fences, funnels, separatrix, qualitative questions: Sections 2.5 and 2.6.
- Euler's method, errors, better methods: Sections 2.7 to 2.9.

## Sources

Official course page: [MIT OpenCourseWare 18.03SC Differential Equations, Fall 2011](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/).

- Session 2 (Geometric methods): introduction; course notes *Direction Fields, Isoclines, Integral Curves*; *Existence and Uniqueness Theorem for ODE's*; *Long-term Behavior: Fences, Funnels and Separatrices*; exercise *Isoclines*; the Isoclines applet instructions and demonstration video; problem-solving video on direction fields and isoclines (the equation $y' = -y/(x^2 + y^2)$); Practice Problems 2 and solutions; Problem Set 1 Part I (problems 1 to 3, adapted into Exercises 2 and 3) and Part II (problem 1 on $y' = y^2 - x$, adapted into Worked example 2.6).
- Session 3 (Numerical methods): introduction; course notes *Motivation and Implementation of Euler's Method*, *Errors in Euler's Method*, *Further Numerical Methods*; exercise *An Example of Euler's Method*; Euler's Method applet instructions, exercises and demonstration video; problem-solving video on Euler's method; Practice Problems 3 and solutions (Worked example 2.10); Problem Set 1 Part I (problem on $y' = x + y^2$) and Part II (problem 1 on $y' = 2x$, Worked example 2.9).
- 18.03 lecture 2 transcript (labelled 2006 in the corpus): numerical methods, convexity and the sign of the error, halving the step size, the improved Euler method.
- Unit 1 Exam Q3(a) and its solution (Euler's method on $y' = x + y$, used as a model for the table format).

Written for this book, and not in the course: the precise form of the existence and uniqueness theorem (Theorem 2.2′) and the examples $x y' = y$ and $y' = 3y^{2/3}$ (Exercise 4); the proof of Theorem 2.4; the proof that the solution of Worked example 2.4 has a positive limit; the Taylor-remainder explanation of the sign and size of the local error, and the Intersection-Principle argument that the sign persists over many steps; the proof that Euler's error for $y' = y$ is about $(e/2)h$; the RK4 formulas; the coffee-cooling application and the stability remark in Exercise 17; the Worked examples 2.8, 2.12 and Exercises 10 to 16 (own numbers). Numerical values quoted as "our check" were computed for this book with a standard ODE solver.

Limitations. The course's printed table of Euler estimates for $y' = y^2$ at smaller steps ($37.6$, $91.25$, $238.21$) does not match recomputation; we use our values and say so in Section 2.8. The recap in the problem-solving video claims decay to $y = 0$ for $y' = -y/(x^2 + y^2)$, $y(0) = 1$; the limit is in fact positive (we prove it is at least $y(1)/e \approx 0.0685$; numerically it is about $0.069$; Worked example 2.4). The course's errors note says that all the Euler polygons from $(-0.98, 0)$ cross the separatrix of $y' = y^2 - x$; recomputation shows this for $h = 0.5$ and $0.25$ but not for $h = 0.125$ or smaller (Section 2.8). The course's fences note calls an integral curve "both an upper and a lower fence" while defining fences by strict inequalities; Section 2.5 explains the sense in which this holds.
