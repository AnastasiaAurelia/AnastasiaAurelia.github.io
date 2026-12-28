## 2.1 Infinitely many plans, one picture

A small workshop makes two products. Each unit of the first product, call it A, brings 2 thousand dollars of profit; each unit of the second, B, brings 3 thousand. The workshop has limited machine time, limited labor, a limit on the total number of units it can ship, and a market that will absorb at most 4 units of B. Writing $x$ for the number of units of A and $y$ for the number of units of B, the plan that earns the most is the solution of

$$
\begin{aligned}
\max\ z = {} & 2x + 3y\\
\text{subject to}\quad & x + 2y \le 10 \quad &&(1)\\
& 3x + y \le 15 \quad &&(2)\\
& x + y \le 8 \quad &&(3)\\
& y \le 4 \quad &&(4)\\
& x \ge 0,\ y \ge 0 \quad &&(5), (6).
\end{aligned}
$$

We will call this linear program **(P)** and use it throughout the chapter. The numbers are ours; the shape of the question is the one that Lecture 3 of MIT 15.053 (Orlin, Spring 2013) uses to open its study of the *geometry* of linear programs.

Every point $(x, y)$ that satisfies all six conditions is a *feasible plan*, and there are infinitely many of them: $(1, 1)$, $(2.5, 3.25)$, $(4, 3)$ and so on. We cannot test them one by one. Chapter 1 showed how to turn a decision problem into a model of this kind. This chapter asks what the set of all feasible plans looks like and what that shape tells us about the best plan.

With two variables the answer is a drawing, and a drawing is something you can check by eye. The lecture states its goals for the hour plainly: understand which properties the feasible region has (convexity and corner points), which properties an optimal solution has, and how to find one by the "geometric method" and, afterwards, by the simplex method. We follow that order. Sections 2.2 to 2.4 draw feasible regions and locate optima. Sections 2.5 to 2.7 prove the two facts that make linear programming tractable: the feasible region is *convex*, and, when an optimum exists, one can be found at a *corner*.

Drawings stop working at three variables and fail completely at three thousand. The second half of the chapter (Sections 2.8 to 2.11) therefore translates the picture into algebra. Any linear program can be rewritten as a system of linear *equations* in *nonnegative* variables, called **standard form**. The simplex method of the next chapters starts from that form. The last section of the chapter shows that corner points of the picture and "basic feasible solutions" of the algebra are the same objects.

## 2.2 Half-planes and the feasible region

### One inequality is one side of a line

Consider the inequality $x + 2y \le 10$. Its boundary is the line $x + 2y = 10$, which passes through $(10, 0)$ and $(0, 5)$. The line cuts the plane into two **half-planes**. Points on one side have $x + 2y < 10$, points on the other have $x + 2y > 10$, and points on the line itself have equality. The inequality $x + 2y \le 10$ keeps the line and the side with smaller values.

To find the correct side, test a point that is not on the line. The origin is convenient: $0 + 0 = 0 \le 10$ is true, so the origin's side is the feasible side. If the line passes through the origin, test another point such as $(1, 0)$. Lecture 3 builds the feasible region of its own two-variable example exactly this way, drawing one constraint at a time and shading the side that survives.

> **Key idea: a feasible region is an intersection of half-planes**
>
> Each inequality constraint $ax + by \le c$ (with $a, b$ not both zero) keeps one closed half-plane. A point is feasible when it lies in *every* kept half-plane. The feasible region is therefore the intersection of all the half-planes, including the two given by $x \ge 0$ and $y \ge 0$.

### Drawing the region of (P)

The four boundary lines of (P) cross the axes as follows.

| Constraint | Boundary line | Meets x-axis at | Meets y-axis at |
|---|---|---|---|
| (1) | $x + 2y = 10$ | $(10, 0)$ | $(0, 5)$ |
| (2) | $3x + y = 15$ | $(5, 0)$ | $(0, 15)$ |
| (3) | $x + y = 8$ | $(8, 0)$ | $(0, 8)$ |
| (4) | $y = 4$ | none | $(0, 4)$ |

Now intersect the half-planes step by step, as in the lecture: first $x, y \ge 0$ (the first quadrant), then (1), then (2), then (3), then (4). Each step either removes part of the region or removes nothing. The first quadrant is cut by (1) along the segment from $(10, 0)$ to $(0, 5)$; but (2) is stricter on the $x$-axis, because it stops $x$ at 5, so $(10, 0)$ is removed. The two lines meet where $x + 2y = 10$ and $3x + y = 15$. From the second equation $y = 15 - 3x$, and substituting into the first gives $x + 30 - 6x = 10$, so $x = 4$ and $y = 3$. Finally (4) cuts off the top corner $(0, 5)$ of the line (1), because $5 > 4$.

The result is a five-sided polygon with corners

$$
(0, 0),\quad (5, 0),\quad (4, 3),\quad (2, 4),\quad (0, 4).
$$

The corner $(2, 4)$ is where line (1) meets $y = 4$: $x + 8 = 10$ gives $x = 2$. Check each corner against all constraints: $(4, 3)$ gives $4 + 6 = 10 \le 10$, $12 + 3 = 15 \le 15$, $7 \le 8$, $3 \le 4$, so it is feasible, and it sits exactly on lines (1) and (2).

<!-- visual:f2-1 -->

The figure builds the region one half-plane at a time. Watch the third step: constraint (3), $x + y \le 8$, is drawn but changes nothing, because the polygon was already entirely on its feasible side.

### Redundant constraints

The lecture gives a name to that observation: a constraint is **redundant** if deleting it does not enlarge the feasible region. Constraint (3) is redundant in (P). Compare the line $x + y = 8$ with the corners: the largest value of $x + y$ over the five corners is $4 + 3 = 7$, reached at $(4, 3)$, and 7 is less than 8.

A picture suggests this, but an algebraic certificate proves it. Multiply (1) by $2/5$ and (2) by $1/5$ and add. Both multipliers are nonnegative, so the inequality directions are preserved:

$$
\tfrac25(x + 2y) + \tfrac15(3x + y) = \left(\tfrac25 + \tfrac35\right)x + \left(\tfrac45 + \tfrac15\right)y = x + y,
\qquad
\tfrac25 \cdot 10 + \tfrac15 \cdot 15 = 4 + 3 = 7 .
$$

Hence every point satisfying (1) and (2) satisfies $x + y \le 7$, and therefore $x + y \le 8$. Constraint (3) can never be violated by a point that satisfies (1) and (2). The other constraints are not redundant. Constraint (4), for instance, removes the triangle with corners $(0, 4)$, $(2, 4)$ and $(0, 5)$.

Redundancy matters in practice. As Problem Set 2 of the course remarks, for large linear programs removing redundant constraints can speed up the solution. It is also a warning when reading a model: a constraint you thought was binding may never matter.

> **Worked example 2.1: reading off the structure of (P)**
>
> Find the corners of the region (P), say which constraints pass through each corner, and decide whether the region is bounded.
>
> The corners computed above are $(0, 0)$, $(5, 0)$, $(4, 3)$, $(2, 4)$, $(0, 4)$. At $(0, 0)$ the constraints $x \ge 0$ and $y \ge 0$ hold with equality. At $(5, 0)$ we have $y = 0$ and $3x + y = 15$. At $(4, 3)$ lines (1) and (2) hold with equality. At $(2, 4)$ lines (1) and (4) hold with equality. At $(0, 4)$ we have $x = 0$ and $y = 4$.
>
> So every corner of (P) lies on exactly two of the boundary lines; the lecture's rule is that in two dimensions a corner is where (at least) two boundary lines meet, and Section 2.11 shows a corner where three meet. Line (3) passes through none of them. The region is bounded: constraint (4) and $y \ge 0$ give $0 \le y \le 4$, and constraint (2) with $y \ge 0$ gives $3x \le 15 - y \le 15$, so $0 \le x \le 5$. The whole region fits inside the rectangle $[0, 5] \times [0, 4]$.

## 2.3 The geometric method: sliding the objective

### Level lines

The objective $z = 2x + 3y$ assigns a number to every point of the plane. For a fixed number $p$, the set of points with $2x + 3y = p$ is a straight line. The lecture calls such lines *isocost lines*; we will say **level lines** of the objective. Changing $p$ moves the line parallel to itself.

Level lines of $2x + 3y$ have slope $-2/3$ (solve for $y$: $y = p/3 - (2/3)x$). The line with $p = 6$ passes through $(3, 0)$ and $(0, 2)$; with $p = 12$ it passes through $(6, 0)$ and $(0, 4)$. Larger $p$ means a line further from the origin, because $z$ grows as you go right or up.

### The method

The problem "maximize $z$ over the feasible region" asks for the largest $p$ such that the level line $2x + 3y = p$ still touches the region. The **geometric method** of Lecture 3 is exactly that:

1. Draw the feasible region.
2. Draw a level line with some value of $p$ that meets the region.
3. Slide the line parallel to itself in the direction of increasing $p$, until pushing any further would leave the region.
4. The last point or points touched are optimal; read off their coordinates and the value $p$ at that moment.

For (P), start at $p = 6$ (it meets the region), slide outward through $p = 12$ and $p = 16$. The line $2x + 3y = 16$ passes through $(2, 4)$, which is feasible, but at $p = 17$ the line passes through $(4, 3)$ and $(1, 5)$. Of these only $(4, 3)$ is feasible, and any larger $p$ misses the polygon. So the optimum is the corner $(4, 3)$ with $z = 2\cdot 4 + 3 \cdot 3 = 17$.

<!-- visual:f2-2 -->

In the figure, the dashed level lines fan out parallel to each other. The solid line, $2x + 3y = 17$, is the last one that touches the polygon, and it touches it only at the corner $(4, 3)$. The arrow shows the direction $(2, 3)$ of steepest increase of $z$, which is at right angles to every level line.

### A check that does not depend on the picture

A drawing can mislead if drawn badly. Here is a proof that 17 cannot be beaten, using only the constraints. We look for nonnegative multipliers $a$ for (1) and $b$ for (2) such that $a(x + 2y) + b(3x + y)$ equals $2x + 3y$. Matching coefficients gives $a + 3b = 2$ and $2a + b = 3$. Subtracting twice the first from the second: $(2a + b) - 2(a + 3b) = 3 - 4$, so $-5b = -1$, $b = 1/5$, and then $a = 2 - 3/5 = 7/5$. Both are nonnegative, so for every feasible point

$$
2x + 3y = \tfrac75 (x + 2y) + \tfrac15 (3x + y) \le \tfrac75 \cdot 10 + \tfrac15 \cdot 15 = 14 + 3 = 17 .
$$

Since $(4, 3)$ attains 17, it is optimal. This certificate is no coincidence; later chapters develop it into the theory of duality. For now it is a useful sanity check on the picture.

### When the level line is parallel to an edge

What if the objective is $3x + y$ instead? Its level lines have slope $-3$, the same slope as the boundary line $3x + y = 15$ of constraint (2). Evaluate $3x + y$ at the corners:

| Corner | $(0,0)$ | $(5,0)$ | $(4,3)$ | $(2,4)$ | $(0,4)$ |
|---|---|---|---|---|---|
| $3x + y$ | 0 | 15 | 15 | 10 | 4 |

The maximum 15 is attained at *two* corners, and the sliding line finally lies *along* the whole edge from $(5, 0)$ to $(4, 3)$. Every point of that edge is optimal. For example, the midpoint $(4.5, 1.5)$ gives $13.5 + 1.5 = 15$. A problem with this property has **alternative optima**; the optimal *value* is unique but the optimal *solution* is not.

### Experiment

The interactive below lets you rotate the objective, switch between maximizing and minimizing, and move the right-hand side of constraint (1). Watch for three things: the optimal corner jumps from one corner to a neighboring corner when the objective's slope crosses the slope of an edge; exactly at the crossing, a whole edge is optimal; and the optimum value changes linearly with the right-hand side until the optimal corner changes its identity.

<!-- visual:i2-1 -->

### A first look at changing the right-hand side

Lecture 3 closes with a preview of *sensitivity analysis*: what happens to the optimum if the right-hand side of a constraint moves? For (P), replace the 10 in constraint (1) by $10 + \Delta$. The certificate of the previous subsection still works with $10 + \Delta$ in place of 10: every feasible point has $2x + 3y \le \tfrac75 (10 + \Delta) + \tfrac15 \cdot 15 = 17 + \tfrac75 \Delta$. So the meeting point of lines (1) and (2), which attains this bound, is optimal whenever it is feasible. Solving $x + 2y = 10 + \Delta$ and $3x + y = 15$ as before gives $x = 4 - \Delta/5$ and $y = 3 + 3\Delta/5$, and

$$
z = 2x + 3y = 8 - \tfrac{2\Delta}{5} + 9 + \tfrac{9\Delta}{5} = 17 + \tfrac75 \Delta .
$$

So each extra unit on the right-hand side of (1) is worth $7/5$ in objective value; the lecture calls such a rate the *shadow price*. This holds while the meeting point stays feasible. It lies on lines (1) and (2) by construction, so only the other four constraints need checking: (4) $y \le 4$ requires $3 + 3\Delta/5 \le 4$, that is $\Delta \le 5/3$; $y \ge 0$ requires $3 + 3\Delta/5 \ge 0$, that is $\Delta \ge -5$; (3) requires $7 + 2\Delta/5 \le 8$, that is $\Delta \le 5/2$; and $x \ge 0$ requires $\Delta \le 20$. The binding limits are therefore $-5 \le \Delta \le 5/3$. At $\Delta = -5$ the optimum is $(5, 0)$ with $z = 10 = 17 - 7$, and at $\Delta = 5/3$ it is $(11/3, 4)$ with $z = 58/3 = 17 + 7/3$. Beyond those limits the formula changes. A full treatment of shadow prices is beyond this chapter; the point here is that the *geometry* explains the formula: a corner moves along a line when a constraint moves.

## 2.4 Four possible outcomes

Problem (P) had a unique optimum, and the edge example had many optimal points. Two other things can happen, and they are all there is. The lecture asks the class to build an LP in two variables with each of three properties (no solution, an optimal solution, unbounded) and shows examples. Here they are in our notation.

**Infeasible.** The constraints contradict each other and no point satisfies all of them. Add the condition $x + y \ge 9$ to (P). We showed in Section 2.2 that (1) and (2) force $x + y \le 7$, so $x + y \ge 9$ cannot hold simultaneously. The feasible region is empty. The lecture's own small example is $x + y \le -1$ together with $x, y \ge 0$, which fails because a sum of nonnegative numbers cannot be negative.

**Unbounded.** The feasible region allows the objective to improve forever. Take

$$
\max\ x + y \quad\text{subject to}\quad x - y \le 2,\ x \ge 0,\ y \ge 0 .
$$

The points $(2 + t, t)$ with $t \ge 0$ are feasible, since $x - y = 2$, and give $x + y = 2 + 2t$, which grows without limit as $t$ increases. There is no maximum.

**Optimal, unique.** Exactly one feasible point attains the best objective value, as in (P): only $(4, 3)$.

**Optimal, alternative optima.** Several feasible points, and then infinitely many, attain the best value, as with $3x + y$ above. If two different points are optimal, then so is every point on the segment between them. We prove this in Section 2.7 when we have the language.

So a linear program is **infeasible**, **unbounded**, or has an **optimal solution**, and the last case splits into unique and alternative optima. That there is no fifth case is a genuine theorem, not an observation: one must rule out a feasible LP whose objective is bounded but never reaches its best value (the example with strict inequalities later in this section shows that such a thing can happen outside linear programming). Theorem 2.1 below settles the case of a bounded region; the general case is proved in the simplex chapters, where the simplex method is shown to end, for every LP, with one of the three answers.

<!-- visual:f2-3 -->

> **Warning: two different uses of "unbounded"**
>
> The *feasible region* can be unbounded while the LP has an optimal solution. For example, minimize $x + y$ subject to $x - y \le 2$, $x, y \ge 0$: the region is unbounded, yet the minimum is 0 at the origin. The *LP* is called unbounded only when the objective can be improved without limit. An unbounded region is necessary for an unbounded LP, but it is not sufficient. A bounded region can never give an unbounded LP: if every feasible point has $|x_j| \le M$ for all $j$, then $|c_1 x_1 + \dots + c_n x_n| \le (|c_1| + \dots + |c_n|)M$. For (P), for instance, $2x + 3y \le 2 \cdot 5 + 3 \cdot 4 = 22$ on the rectangle $[0, 5] \times [0, 4]$ that contains the region.

### When is an optimum guaranteed?

Lecture 3 states the following.

> **Theorem 2.1 (existence of an optimum)**
>
> If the feasible region of a linear program is non-empty and bounded, then there is an optimal solution. This holds when every inequality is of the form "$\le$" or "$\ge$", not strict "$<$" or "$>$".

The reason is the extreme value theorem from calculus: a continuous function, such as a linear objective, attains its maximum and minimum on a closed and bounded set. A feasible region defined by non-strict inequalities is closed because it contains its own boundary. We use the extreme value theorem here without proving it. Section 2.7 proves, without calculus, a different statement: *where* an optimum can be found once one exists. It does not replace Theorem 2.1, which is about whether one exists.

Strict inequalities break the theorem. The lecture's example is

$$
\max\ x \quad\text{subject to}\quad 0 < x < 1 .
$$

The feasible region is non-empty and bounded, but there is no largest $x$ below 1: for each feasible $x$, the number $(x + 1)/2$ is also feasible and larger. This is why linear programs never use strict inequalities.

> **Worked example 2.2: classify four small programs**
>
> Decide the outcome of each LP, with $x, y \ge 0$ throughout.
>
> (a) $\max\ x + y$ subject to $x - 2y \le 4$. Take $(2t, t)$: then $x - 2y = 0 \le 4$ and $x + y = 3t \to \infty$. Unbounded.
>
> (b) $\min\ x + y$ subject to $x + y \ge 3$, $x \le 1$, $y \le 1$. Then $x + y \le 2$, which contradicts $x + y \ge 3$. Infeasible.
>
> (c) $\min\ x + y$ subject to $x + y \ge 2$. Every point of the segment from $(2, 0)$ to $(0, 2)$ has $x + y = 2$, and no feasible point has less. Alternative optima, optimal value 2.
>
> (d) $\min\ 2x + y$ subject to $x + y \ge 2$. The corners are $(2, 0)$ and $(0, 2)$ with values 4 and 2; the region is unbounded, but $2x + y \ge x + y \ge 2$ for $x \ge 0$, with equality only when $x = 0$ and $y = 2$. Unique optimum $(0, 2)$, value 2.

## 2.5 Convex sets

### Why we need a new idea

The geometric method worked by sliding a line until it left the region. That works smoothly because of the *shape* of linear-programming regions: they have no dents, holes or separate pieces. If a region could have a dent, a local improvement might trap you in a spot that is not globally best. The word for "no dents" is *convex*.

### Definition and notation

A point in the plane is a pair $p = (p_x, p_y)$, and we add points and multiply them by numbers coordinate by coordinate. For two points $p_1, p_2$ and a number $\lambda$ between 0 and 1, the point

$$
(1 - \lambda)\,p_1 + \lambda\, p_2
$$

is a weighted average of the two. At $\lambda = 0$ it is $p_1$, at $\lambda = 1$ it is $p_2$, at $\lambda = 1/2$ it is the midpoint, and as $\lambda$ runs from 0 to 1 it sweeps out the **line segment** joining $p_1$ and $p_2$.

> **Definition (convex set)**
>
> A set $S$ is **convex** if for every two points $p_1, p_2 \in S$ and every $\lambda \in [0, 1]$, the point $(1 - \lambda)p_1 + \lambda p_2$ is also in $S$. In words: the segment between any two points of $S$ stays inside $S$.

Here $\in$ means "belongs to". The definition is about *every* pair, so to show a set is not convex you need one counterexample pair, and to show it is convex you need an argument that works for all pairs.

The picture to hold is a rubber band stretched between two nails: for a convex set, the band never leaves the set. The analogy fails in one respect worth stating: a set may be convex and still have curved sides (a disc is convex); linear-programming regions are special because their sides are straight.

> **Worked example 2.3: a segment inside (P)**
>
> The points $p_1 = (1, 3)$ and $p_2 = (4, 1)$ are both feasible for (P): for $p_1$, $1 + 6 = 7 \le 10$, $3 + 3 = 6 \le 15$, $4 \le 8$, $3 \le 4$; for $p_2$, $4 + 2 = 6 \le 10$, $12 + 1 = 13 \le 15$, $5 \le 8$, $1 \le 4$.
>
> Take $\lambda = 1/4$: the point $\tfrac34 (1, 3) + \tfrac14 (4, 1) = (\tfrac34 + 1,\ \tfrac94 + \tfrac14) = (1.75, 2.5)$. Check feasibility: $1.75 + 5 = 6.75 \le 10$, $5.25 + 2.5 = 7.75 \le 15$, $4.25 \le 8$, $2.5 \le 4$. All hold, so the point is feasible, as convexity predicts.

### The feasible region of an LP is convex

> **Theorem 2.2 (feasible regions are convex)**
>
> The feasible region of a linear program is a convex set.

**Proof.** Take any one constraint, written as $a_1 x_1 + \dots + a_n x_n \le b$, or in vector shorthand $a \cdot x \le b$, where $a\cdot x$ means the sum $a_1 x_1 + \dots + a_n x_n$. Suppose $p_1$ and $p_2$ satisfy it, so $a\cdot p_1 \le b$ and $a \cdot p_2 \le b$, and let $\lambda \in [0, 1]$. The quantity $a \cdot x$ is linear in $x$, so

$$
a \cdot \big((1 - \lambda)p_1 + \lambda p_2\big) = (1 - \lambda)\, a\cdot p_1 + \lambda\, a\cdot p_2 \le (1 - \lambda)\, b + \lambda\, b = b .
$$

The inequality in the middle uses that $1 - \lambda \ge 0$ and $\lambda \ge 0$: multiplying an inequality by a nonnegative number does not reverse it. So the weighted average satisfies the constraint. The same computation works for "$\ge$" and, replacing the inequality by an equality throughout, for "$=$". A point of the feasible region satisfies all the constraints at once, and the weighted average satisfies each of them, so it belongs to the region. $\blacksquare$

A concrete sanity check: the average computed in Worked example 2.3 satisfied all four constraints, with values 6.75, 7.75, 4.25 and 2.5. These are the same weighted averages of the values at $p_1$ (7, 6, 4, 3) and $p_2$ (6, 13, 5, 1): for instance $\tfrac34 \cdot 7 + \tfrac14 \cdot 6 = 5.25 + 1.5 = 6.75$. The proof says exactly that the left-hand side of each constraint is averaged.

### Regions that are not convex

An "or" breaks convexity. Lecture 3 does not discuss this, but Tutorial 4 of the course does, with the requirement that the number of radio ads and TV ads differ by at least 2, written $|x_1 - x_2| \ge 2$. Take the box $0 \le x_1 \le 4$, $0 \le x_2 \le 4$ and keep only points with $|x_1 - x_2| \ge 2$. The region has two triangular pieces: one where $x_1 - x_2 \ge 2$ and one where $x_2 - x_1 \ge 2$. The points $(3, 0)$ and $(0, 3)$ are in the region ($|3 - 0| = 3$ and $|0 - 3| = 3$), but their midpoint $(1.5, 1.5)$ has $|x_1 - x_2| = 0 < 2$. The segment leaves the region, so the region is not convex, and by Theorem 2.2 **no** linear program can have it as a feasible region.

<!-- visual:f2-4 -->

On the left of the figure is the polygon of (P) with the segment of Worked example 2.3 inside it. On the right are the two triangles, with the segment from $(3, 0)$ to $(0, 3)$ crossing the gap. The tutorial's conclusion is the same one the theorem gives: the feasible region of a linear program is always connected and always convex, so a constraint of the form "this OR that" cannot be modeled linearly.

> **Key idea**
>
> Feasible region of an LP = intersection of half-planes (and lines) = convex. Local improvement can therefore never get trapped away from the global optimum, a fact proved at the end of Section 2.7 and relied on by the simplex method.

## 2.6 Corner points, edges and rays

### Definition

The lecture defines a **corner point** (also called an **extreme point**) of a feasible region as a point that is not the midpoint of two other points of the region. Corner points are defined for convex sets, which is what feasible regions are.

> **Definition (extreme point)**
>
> A point $q$ of a convex set $S$ is an **extreme point** (corner point) if there are no two *different* points $p_1, p_2 \in S$ with $q = \tfrac12 p_1 + \tfrac12 p_2$.

A related and more common definition says that $q$ is extreme if it does not lie strictly inside any segment of $S$, that is, there are no $p_1 \ne p_2$ in $S$ and $0 < \lambda < 1$ with $q = (1 - \lambda)p_1 + \lambda p_2$. The two definitions agree. If $q = (1 - \lambda)p_1 + \lambda p_2$ with $0 < \lambda < 1$, put $t = \min(\lambda, 1 - \lambda) > 0$ and $d = p_2 - p_1 \ne 0$. Then $q + td$ and $q - td$ are points on the segment, because $q = p_1 + \lambda d$ and so $q \pm td = p_1 + (\lambda \pm t)d$ with $0 \le \lambda \pm t \le 1$. These two points are different from each other, and $q$ is their midpoint. So a point that fails the second definition also fails the first. Conversely, a point that fails the first definition fails the second with $\lambda = 1/2$.

### Testing the definition

Is $(5, 0)$ an extreme point of (P)? Suppose $(5, 0) = \tfrac12 p + \tfrac12 q$ for feasible points $p = (p_x, p_y)$ and $q = (q_x, q_y)$. The second coordinates give $0 = \tfrac12 (p_y + q_y)$ with $p_y, q_y \ge 0$, so $p_y = q_y = 0$. Constraint (2) with $y = 0$ gives $p_x \le 5$ and $q_x \le 5$, and the first coordinates give $5 = \tfrac12 (p_x + q_x)$. Two numbers that are at most 5 and average 5 must both equal 5. So $p = q = (5, 0)$, and the point is extreme.

Is $(2.5, 0)$ extreme? No: it is the midpoint of $(0, 0)$ and $(5, 0)$, both feasible. Is $(5, 1)$ feasible? Constraint (2) gives $15 + 1 = 16 > 15$, so it is not in the region at all. The point $(4.5, 1.5)$ lies on line (2), because $13.5 + 1.5 = 15$, and it is the midpoint of the corners $(5, 0)$ and $(4, 3)$, so it is not extreme: points in the middle of an edge are never corners.

### How to find the corners

The tests above can be turned into a rule. A constraint is **tight** (or *active* or *binding*) at a point when it holds with equality there. At every corner of (P) exactly two of the six boundary lines (including $x = 0$ and $y = 0$) are tight, and those two lines are not parallel. The lecture states the two-dimensional version: *a corner point is at the intersection of two equality constraints.* Conversely, an intersection of two lines is a corner of the region only if it is *feasible*. The intersection of (2) with $y = 4$, for example, is $(11/3, 4)$, which satisfies (2) with equality but violates (1): $11/3 + 8 = 11.67 > 10$. It is a corner of the picture, not of the region.

Lemma 2.3 below proves a general version of this rule in any number of dimensions. First, three more pieces of vocabulary from the lecture.

**Edges.** In two dimensions an *edge* of the feasible region is one of the line segments making up its boundary; its endpoints are corner points. In (P) there are five edges, for instance the segment from $(5, 0)$ to $(4, 3)$ lying on line (2). In three dimensions the feasible region is a solid (a polyhedron); its *faces* are flat pieces and its edges are where two faces meet. In three dimensions, as the lecture puts it, an edge is where two constraints are tight and a corner is where three are tight (at least that many; more can meet at a degenerate corner, Section 2.11).

**Extreme rays.** If the region is unbounded, an edge may run off to infinity. The lecture calls an *extreme ray* an edge that starts at a corner point and goes on forever. The region $x - y \le 2$, $x, y \ge 0$ from Section 2.4 has two corners, $(0, 0)$ and $(2, 0)$, and two extreme rays: the ray from $(0, 0)$ going straight up along the $y$-axis, and the ray from $(2, 0)$ in the direction $(1, 1)$ along the line $x - y = 2$.

**Regions with no corner at all.** The lecture's example is a region containing a whole line. A simple instance is the strip $0 \le y \le 1$: through any point of it one can slide along the horizontal line and stay inside, so every point is the midpoint of two others. The lecture's fact is that a non-empty feasible region has a corner point *so long as it does not contain a line*; Section 2.7 proves it. In particular, if every variable is nonnegative and the region is non-empty, there is a corner point, since a line contains points with arbitrarily negative coordinates.

### A general rule: tight constraints of full rank

To prove the next theorem in any number of variables we need a precise form of "a corner is where enough constraints are tight". Write the constraints of an LP in the form $a_i \cdot x \le b_i$ for $i = 1, \dots, m$; a nonnegativity condition $x_j \ge 0$ is the same as $-x_j \le 0$, and an equation $a\cdot x = b$ counts as the two inequalities $a \cdot x \le b$ and $-a\cdot x \le -b$. Let $P = \{x \in \mathbb{R}^n : a_i\cdot x \le b_i \text{ for all } i\}$ and call a constraint tight at $x$ when $a_i \cdot x = b_i$. The **rank** of a set of vectors is the largest number of linearly independent vectors among them.

> **Lemma 2.3 (corners = tight constraints of full rank)**
>
> A point $x \in P$ is an extreme point of $P$ if and only if the vectors $a_i$ of the constraints tight at $x$ have rank $n$.

**Proof.** ($\Leftarrow$) Suppose the tight vectors have rank $n$ and $x = \tfrac12 p + \tfrac12 q$ with $p, q \in P$. For each tight $i$, $a_i\cdot p \le b_i$ and $a_i \cdot q \le b_i$, while their average equals $b_i$. Two numbers at most $b_i$ with average $b_i$ both equal $b_i$. So $a_i \cdot (p - q) = 0$ for every tight $i$. A vector orthogonal to $n$ linearly independent vectors in $\mathbb{R}^n$ is zero, so $p = q$, and $x$ is extreme.

($\Rightarrow$) Suppose the tight vectors have rank less than $n$. Then there is a vector $d \ne 0$ with $a_i \cdot d = 0$ for all tight $i$ (the system of equations $a_i \cdot d = 0$ has fewer independent equations than unknowns). For a constraint that is not tight, $a_i \cdot x < b_i$, so $a_i\cdot (x \pm \varepsilon d) = a_i \cdot x \pm \varepsilon\, a_i \cdot d \le b_i$ once $\varepsilon\, |a_i \cdot d| \le b_i - a_i \cdot x$; there are finitely many constraints, so one $\varepsilon > 0$ small enough works for all of them. For tight constraints, $a_i \cdot (x \pm \varepsilon d) = b_i$. So $x + \varepsilon d$ and $x - \varepsilon d$ are in $P$, are different, and have midpoint $x$. Then $x$ is not extreme. $\blacksquare$

In two dimensions "rank 2" means two tight constraints whose lines are not parallel, which is exactly the lecture's rule. For (P) at $(4, 3)$, the tight vectors are $(1, 2)$ and $(3, 1)$ (from (1) and (2)); they are independent because neither is a multiple of the other. At $(4.5, 1.5)$ only $(3, 1)$ is tight, rank 1 < 2, so the point is not extreme, matching the direct argument above.

## 2.7 An optimum can be found at a corner

### The statement

All the facts of Sections 2.5 and 2.6 come together in the lecture's central statement:

> **Theorem 2.4 (optimality at a corner point)**
>
> If a feasible region has a corner point, and the LP has an optimal solution, then there is an optimal solution that is a corner point.

The lecture illustrates it with three small pictures (minimize $x + y$, and maximize $y$ in two different regions). The case of alternative optima shows why the theorem says "there is" and not "every": in the edge example of Section 2.3 two corners are optimal, but so are the non-corner points in between.

### Proof

We prove the theorem in $n$ variables for a maximization problem $\max\ c \cdot x$ over $P = \{x : a_i \cdot x \le b_i,\ i = 1, \dots, m\}$, assuming the vectors $a_i$ have rank $n$. This assumption follows from the hypothesis of the theorem: if the region has a corner point, Lemma 2.3 gives $n$ independent vectors among the tight $a_i$ there. It also holds whenever the problem has nonnegativity constraints on all variables, because $-x_j \le 0$ for $j = 1, \dots, n$ already gives $n$ independent vectors. A minimization problem is a maximization of $-c \cdot x$.

For a non-empty $P$, the rank assumption says exactly that $P$ contains no line. If $P$ contains the whole line $\{p + s d : s \in \mathbb{R}\}$ with $d \ne 0$, then $a_i \cdot p + s\, a_i \cdot d \le b_i$ for every real $s$, which is only possible if $a_i \cdot d = 0$ (otherwise a large positive or negative $s$ breaks it); a nonzero $d$ orthogonal to every $a_i$ means the rank is less than $n$. Conversely, if the rank is less than $n$ there is $d \ne 0$ with $a_i \cdot d = 0$ for all $i$, and then for any $p \in P$ the whole line $p + sd$ satisfies every constraint.

Let $x^\ast$ be an optimal solution, and among all optimal solutions choose one for which the tight vectors have the *largest rank*; call that rank $r$. If $r = n$, Lemma 2.3 says $x^\ast$ is extreme and we are done. Suppose $r < n$. We will find an optimal solution with larger rank, a contradiction.

*Step 1: a direction we can move along.* Since $r < n$, as in Lemma 2.3 there is $d \ne 0$ with $a_i \cdot d = 0$ for all tight $i$. Then $x^\ast + \varepsilon d$ and $x^\ast - \varepsilon d$ are feasible for small $\varepsilon > 0$, and

$$
c\cdot(x^\ast + \varepsilon d) \le c \cdot x^\ast \quad\text{and}\quad c\cdot (x^\ast - \varepsilon d) \le c\cdot x^\ast ,
$$

because $x^\ast$ is optimal. These say $\varepsilon\, c\cdot d \le 0$ and $-\varepsilon\, c \cdot d \le 0$, so $c \cdot d = 0$. Moving in the direction $d$ does not change the objective.

*Step 2: move until something new becomes tight.* Because the $a_i$ have rank $n$ and $d \ne 0$, some $a_i \cdot d \ne 0$; replacing $d$ by $-d$ if necessary, we may assume that some $a_i \cdot d > 0$. Let $J$ be the set of constraints with $a_j \cdot d > 0$; none of them is tight at $x^\ast$ (tight ones have $a_i \cdot d = 0$), so $b_j - a_j \cdot x^\ast > 0$ for $j \in J$. Define

$$
t = \min_{j \in J} \frac{b_j - a_j\cdot x^\ast}{a_j \cdot d} > 0 .
$$

The point $x' = x^\ast + t d$ is feasible: for $j \in J$ we have $a_j \cdot x' \le b_j$ by the choice of $t$; for $i \notin J$ we have $a_i \cdot d \le 0$, so $a_i \cdot x' \le a_i \cdot x^\ast \le b_i$. And $c \cdot x' = c \cdot x^\ast + t\, c\cdot d = c\cdot x^\ast$, so $x'$ is optimal.

*Step 3: the rank went up.* All constraints tight at $x^\ast$ are still tight at $x'$ (because $a_i \cdot d = 0$), and by the choice of $t$ at least one new constraint $a_k$, with $k \in J$, has become tight. Every old tight vector satisfies $a_i \cdot d = 0$, so any combination of them also gives 0 when multiplied by $d$; but $a_k \cdot d > 0$. So $a_k$ is not a combination of the old tight vectors, and the rank of the tight vectors at $x'$ is at least $r + 1$. This contradicts the choice of $x^\ast$. Hence $r = n$ and the optimal solution $x^\ast$ is a corner point. $\blacksquare$

Notice what this proof gives for free. Its procedure (walk in a direction along which the objective does not change until a new constraint stops you) is a small preview of how the simplex method moves. And it proves the lecture's fact from Section 2.6: run it with the objective $c = 0$, for which every feasible point is optimal. If $P$ is non-empty and contains no line (so the $a_i$ have rank $n$), the proof produces an optimal solution that is a corner point, so $P$ has a corner.

The promise made in Section 2.4 can also be kept now. If $p_1$ and $p_2$ are both optimal with value $v$, so $c \cdot p_1 = c \cdot p_2 = v$, then for $\lambda \in [0, 1]$ the point $(1 - \lambda)p_1 + \lambda p_2$ is feasible by Theorem 2.2, and its objective value is $(1 - \lambda)v + \lambda v = v$. So every point of the segment is optimal, and an LP that has an optimal solution has either exactly one or infinitely many.

### What the theorem buys

For (P) it replaces the search over infinitely many points by a table with five rows:

| Corner | $(0,0)$ | $(5,0)$ | $(4,3)$ | $(2,4)$ | $(0,4)$ |
|---|---|---|---|---|---|
| $z = 2x + 3y$ | 0 | 10 | 17 | 16 | 12 |

The largest value is 17 at $(4, 3)$, in agreement with the geometric method. For a *minimization*, take the smallest value: if we minimize $x - 2y$ instead, the five values are $0, 5, -2, -6, -8$, so the minimum is $-8$ at $(0, 4)$.

Two cautions. First, the hypotheses matter: the strip $0 \le y \le 1$ with objective $\max y$ has optimal solutions (every point with $y = 1$) but no corner points at all, so no optimal corner. Second, a table of corners does not scale. The unit cube $0 \le x_i \le 1$ in $n$ variables has only $2n$ constraints but $2^n$ corners; a problem with 50 variables has more than $10^{15}$ corners, so checking all of them is out of the question.

### The simplex idea

That is where the lecture ends the geometry and begins the simplex method. Start at any feasible corner. Look at the corners joined to it by an edge (or an extreme ray). If an adjacent corner has a better objective value, move there; otherwise stop. For (P): from $(0, 0)$ with $z = 0$ move along the bottom edge to $(5, 0)$ with $z = 10$, then up the edge on line (2) to $(4, 3)$ with $z = 17$. The neighbors of $(4, 3)$ are $(5, 0)$ with 10 and $(2, 4)$ with 16, neither better, so the walk stops. A different start gives a different path: $(0,0) \to (0,4) \to (2,4) \to (4,3)$ passes through values $0, 12, 16, 17$. If a move along an extreme ray keeps improving forever, the LP is unbounded.

Why can we trust a stopping rule that looks only at neighbors? The lecture comments that this is one of "the nice (but rare) cases in optimization in which you can find the global optimum by making local improvements". Convexity is the reason. Here is the basic fact. Suppose a feasible point $x$ is *not* optimal for $\max c \cdot x$, so some feasible $y$ has $c \cdot y > c \cdot x$. By Theorem 2.2 every point $(1 - \lambda)x + \lambda y$ with $0 < \lambda \le 1$ is feasible, and its value $c \cdot x + \lambda (c \cdot y - c \cdot x)$ is larger than $c \cdot x$. Taking $\lambda$ small gives better feasible points as close to $x$ as we like. So a feasible point that no nearby feasible point beats is optimal: there are no local traps. That the simplex method's narrower test, comparing only with *adjacent corners*, is also enough is proved in the simplex chapters. The algebra needed to carry out such a walk in many variables is what the second half of this chapter prepares.

> **Worked example 2.4: the theorem applied to a new region**
>
> Consider $\max\ 4x + 3y$ subject to $2x + y \le 12$, $x + 2y \le 12$, $x \le 7$, $x, y \ge 0$. The lines $2x + y = 12$ and $x + 2y = 12$ meet where subtracting gives $x - y = 0$, so $x = y$ and $3x = 12$, $x = y = 4$. The corners are $(0, 0)$, $(6, 0)$, $(4, 4)$ and $(0, 6)$.
>
> The constraint $x \le 7$ is redundant: $2x + y \le 12$ and $y \ge 0$ already give $2x \le 12$, so $x \le 6$ (the largest $x$ among the corners). The objective $4x + 3y$ takes the values $0, 24, 28, 18$ at the corners. The region is bounded and non-empty, so by Theorem 2.1 an optimum exists; the region has corners, so by Theorem 2.4 some corner is optimal. The maximum is therefore the largest corner value: $28$ at $(4, 4)$. Theorem 2.1 says an optimum exists, and Theorem 2.4 tells us where to look.

## 2.8 Standard form: equations and nonnegative variables

### Why change the form at all

The geometric method needs a drawing, so it needs two variables. Algebraic methods need a *uniform shape* for the problem, so that one procedure applies to every LP. Tutorial 6 of the course says it directly: the main reason to care about standard form is that it is the starting point for the simplex method, the primary method for solving linear programs, and converting is also good practice in *transformations*, "one of the key techniques used in mathematical modeling".

### Definition

The tutorial states that a linear program is in **standard form** when three things hold:

1. All variables have nonnegativity constraints.
2. All remaining constraints are equality constraints.
3. The right-hand side vector $b$ is nonnegative.

Quiz 2's study guide adds that the course assumes every LP is a *maximization* problem. With $n$ variables and $m$ equality constraints, the conventional matrix form is

$$
\max\ c^{\mathsf T} x \quad\text{subject to}\quad Ax = b,\quad x \ge 0,\quad b \ge 0,
$$

where $x \in \mathbb{R}^n$ is the vector of variables, $c \in \mathbb{R}^n$ the vector of objective coefficients (so $c^{\mathsf T}x = c_1 x_1 + \dots + c_n x_n$), $A$ is an $m \times n$ matrix of constraint coefficients, and $b \in \mathbb{R}^m$ is the right-hand side. The symbol $x \ge 0$ means every component of $x$ is at least 0, and likewise for $b \ge 0$. (The tutorial writes $z = 3x_1 + 2x_2 - \dots$ in expanded form; the matrix form is the same thing.)

The tutorial's own example of an LP that is *not* in standard form has four faults at once: an inequality constraint; an inequality with a negative right-hand side; a variable required to be nonpositive; and variables that may be positive or negative. Each fault has its own remedy, and the remedies can be applied one at a time.

### Slack variables for "at most" constraints

Take constraint (1) of (P), $x + 2y \le 10$. It says that the quantity $x + 2y$ is allowed to be *less* than 10. Give the difference a name:

$$
s_1 = 10 - x - 2y .
$$

Then $x + 2y \le 10$ is exactly the statement $s_1 \ge 0$, and the same definition rewrites the constraint as the equation $x + 2y + s_1 = 10$. The new variable $s_1$ is a **slack variable**; in the tutorial's words it "measures the amount of unused resource". It must be nonnegative, and it is zero exactly when the constraint is tight.

> **Proposition 2.5 (slack variables are an exact translation)**
>
> The inequality $a \cdot x \le b$ holds for a point $x$ if and only if there is a number $s \ge 0$ with $a \cdot x + s = b$, and this $s$ is unique, namely $s = b - a \cdot x$.

*Proof.* If $a\cdot x \le b$ then $s = b - a\cdot x \ge 0$ solves the equation, and any $s$ solving it equals $b - a \cdot x$. Conversely, if $a\cdot x + s = b$ with $s \ge 0$, then $a \cdot x = b - s \le b$. $\blacksquare$

So each feasible plan $(x, y)$ of (P) corresponds to one and only one point $(x, y, s_1, s_2, s_3, s_4)$ of the standard-form problem, and vice versa. Adding a slack variable to every "$\le$" constraint of (P) gives its standard form:

$$
\begin{aligned}
\max\ z = {} & 2x + 3y\\
\text{s.t.}\quad & x + 2y + s_1 = 10\\
& 3x + y + s_2 = 15\\
& x + y + s_3 = 8\\
& y + s_4 = 4\\
& x, y, s_1, s_2, s_3, s_4 \ge 0 .
\end{aligned}
$$

Here $n = 6$ variables and $m = 4$ equations, and the right-hand side $(10, 15, 8, 4)$ is nonnegative. At the optimum $(4, 3)$ the slacks are $s_1 = 10 - 4 - 6 = 0$, $s_2 = 15 - 12 - 3 = 0$, $s_3 = 8 - 7 = 1$, $s_4 = 4 - 3 = 1$. The two zeros mark the two tight constraints; the 1 for $s_3$ says one unit of the redundant capacity in (3) is unused.

### Surplus variables for "at least" constraints

Consider $4x + y \ge 6$. Now the left side is allowed to *exceed* the right side, and the excess is

$$
s = 4x + y - 6 \ge 0 .
$$

The equation is $4x + y - s = 6$ with $s \ge 0$. This $s$ is a **surplus variable**; it measures the amount by which the left-hand side exceeds the right-hand side. The sign is the opposite of a slack variable. At $(2, 1)$, for example, $4 \cdot 2 + 1 = 9$ and the surplus is $9 - 6 = 3$.

The tutorial's rule of thumb is: to convert "$\le$" to equality, *add* a slack variable; to convert "$\ge$", *subtract* a surplus variable. Both are subject to the nonnegativity requirement.

### Negative right-hand sides

The third condition, $b \ge 0$, matters in practice. The tutorial's warning is about a constraint such as

$$
-2x_1 - 4x_2 + x_3 + x_4 \le -1 .
$$

Adding a slack variable to this gives $-2x_1 - 4x_2 + x_3 + x_4 + s = -1$, which is a correct equation but has a negative right-hand side, violating condition 3. The remedy is to multiply the inequality by $-1$ *first*. Multiplying by a negative number reverses the inequality: $2x_1 + 4x_2 - x_3 - x_4 \ge 1$. This is now a "$\ge$" constraint with positive right-hand side, so we subtract a surplus variable: $2x_1 + 4x_2 - x_3 - x_4 - s = 1$. (Multiplying the slack equation by $-1$ gives the same result, so the order of the two steps does not matter.) An *equality* with a negative right-hand side is simpler: multiply both sides by $-1$ and nothing else changes, since an equation has no direction to reverse.

Why does the course insist on $b \ge 0$? When every constraint is "$\le$" with a slack variable and $b \ge 0$, setting all original variables to 0 gives slacks equal to $b$, which are nonnegative, so the origin gives a feasible starting point. In (P), setting $x = y = 0$ gives $(s_1, s_2, s_3, s_4) = (10, 15, 8, 4)$. A negative entry in $b$ would spoil that: the next chapters use exactly this starting point. (This works only for "$\le$" rows. In a "$\ge$" row with $b_i > 0$, setting the original variables to 0 forces the surplus to be $-b_i < 0$; the simplex chapters handle such rows with an extra device.)

> **Worked example 2.5: three kinds of constraint**
>
> Convert $x_1 + 3x_2 \le 12$, $2x_1 - x_2 \ge 3$ and $-x_1 + x_2 \le -2$ (all variables nonnegative) into equations with nonnegative right-hand sides.
>
> The first is "$\le$" with $12 \ge 0$: add a slack, $x_1 + 3x_2 + s_1 = 12$.
>
> The second is "$\ge$" with $3 \ge 0$: subtract a surplus, $2x_1 - x_2 - s_2 = 3$.
>
> The third has right-hand side $-2 < 0$. Multiply by $-1$: $x_1 - x_2 \ge 2$. Subtract a surplus: $x_1 - x_2 - s_3 = 2$.
>
> Check with the point $(x_1, x_2) = (3, 1)$: $3 + 3 = 6 \le 12$, so $s_1 = 6$; $6 - 1 = 5 \ge 3$, so $s_2 = 2$; $-3 + 1 = -2 \le -2$ holds with equality, so $s_3 = 3 - 1 - 2 = 0$. All slacks and surpluses are nonnegative, and all three equations hold.

## 2.9 Nonpositive variables, free variables, and minimization

### A nonpositive variable: substitute

Suppose the problem requires $x_2 \le 0$. The tutorial's student Tom suggests adding a slack variable: $x_2 + s_3 = 0$ with $s_3 \ge 0$. The tutorial answers that this is correct but does not help: after the change, $x_2 \le 0$ is still true, and standard form needs all variables nonnegative. The remedy is a *substitution of variables*. Define $y_2 = -x_2$. Then $y_2 \ge 0$, and wherever $x_2$ appeared in the problem we write $-y_2$ instead. A term $5x_2$ becomes $-5y_2$, and a constraint coefficient changes sign likewise.

### A free variable: two methods

A variable that may be positive or negative is called **free** (or *unrestricted in sign*). Think of a profit that can be a loss or an account balance that can be overdrawn. Tutorial 6 shows two ways to remove such a variable.

*Method 1: eliminate by substitution.* If some equation contains the free variable $x_3$, solve that equation for $x_3$ and substitute the resulting expression everywhere else. The tutorial warns that this works only for variables with *no* sign restriction. If you eliminate a variable such as $x_1 \ge 0$ the same way, the sign condition $x_1 \ge 0$ is lost, and the new problem may allow solutions that violate it.

*Method 2: difference of two nonnegative variables.* Replace $x_3$ by $y_3 - w_3$ with $y_3 \ge 0$ and $w_3 \ge 0$. Every real number is a difference of two nonnegative numbers, so nothing is lost: for $x_3 = -4$ choose $y_3 = 0$ and $w_3 = 4$; for $x_3 = 7$ choose $y_3 = 7$ and $w_3 = 0$. Method 2 is the one we will use, because it never needs an equation to solve for.

The tutorial's student Tom objects that one variable has become two. The answer is that the two problems are equivalent in the sense that matters:

> **Proposition 2.6 (splitting a free variable)**
>
> Let (Q) be an LP with a free variable $x_3$, and (Q') the LP obtained by replacing $x_3$ by $y_3 - w_3$ with $y_3, w_3 \ge 0$. (a) For every feasible solution of (Q) there is a feasible solution of (Q') with the same objective value. (b) For every feasible solution of (Q') there is a feasible solution of (Q) with the same objective value. Hence the two LPs are both infeasible, both unbounded, or both have the same optimal value, and an optimal solution of one yields an optimal solution of the other.

*Proof.* (a) Given a feasible solution of (Q) with value $t$ for $x_3$, set $y_3 = \max(t, 0)$ and $w_3 = \max(-t, 0)$. Both are nonnegative and $y_3 - w_3 = t$. Substituting into (Q') gives the same left-hand sides and the same objective as (Q) had at $x_3 = t$. (b) Given a feasible solution of (Q'), set $x_3 = y_3 - w_3$. Then every constraint and the objective of (Q) are the same expressions as in (Q'), so the point is feasible for (Q) with the same value. The consequences follow because the feasible solutions of the two problems can be matched with equal objective values in both directions. $\blacksquare$

Note what is *not* claimed: the correspondence is not one-to-one. If $x_3 = -4$, the pairs $(y_3, w_3) = (0, 4)$, $(2, 6)$, $(10, 14)$ all work; adding the same number to both $y_3$ and $w_3$ leaves $y_3 - w_3$ unchanged. Section 2.11 shows that corner solutions never use both.

### Maximize or minimize

Every LP above is a maximization. If a problem asks to *minimize* $z$, that is the same as maximizing $-z$, because making $z$ smaller makes $-z$ larger. The tutorial's hint is: if we maximize $z$ we are minimizing $-z$, and vice versa. The optimal value changes sign: $\min z = -\max(-z)$. For instance, if $z = x + 2y$ takes values between 3 and 9 on a region, then $\min z = 3$, while $-z$ takes values between $-9$ and $-3$, so $\max(-z) = -3 = -\min z$. The optimal *solution* is the same.

> **Key idea: the conversion recipe**
>
> Minimization: multiply the objective by $-1$ and maximize.
>
> Variable with $x \le 0$: substitute $x = -y$ with $y \ge 0$.
>
> Free variable: substitute $x = y - w$ with $y, w \ge 0$.
>
> Constraint with a negative right-hand side: multiply by $-1$ (an inequality reverses direction).
>
> "$\le$" constraint: add a slack variable. "$\ge$" constraint: subtract a surplus variable. Every new variable is nonnegative.

### A full conversion

> **Worked example 2.6: converting a whole LP**
>
> Convert to standard form (maximization), then check the result against the original at a specific point:
>
> $\min\ z = 2x_1 - 3x_2 + x_3$ subject to $x_1 + x_2 + x_3 \le 6$, $-x_1 + x_2 - 2x_3 \le -3$, $-2x_1 + x_3 = -1$, with $x_1 \ge 0$, $x_2 \le 0$ and $x_3$ free.
>
> *Variables.* Put $x_2 = -y_2$ with $y_2 \ge 0$, and $x_3 = u_3 - v_3$ with $u_3, v_3 \ge 0$.
>
> *Constraint 1.* $x_1 - y_2 + u_3 - v_3 \le 6$. Add a slack: $x_1 - y_2 + u_3 - v_3 + s_1 = 6$.
>
> *Constraint 2.* $-x_1 - y_2 - 2u_3 + 2v_3 \le -3$. The right-hand side is negative, so multiply by $-1$: $x_1 + y_2 + 2u_3 - 2v_3 \ge 3$. Subtract a surplus: $x_1 + y_2 + 2u_3 - 2v_3 - s_2 = 3$.
>
> *Constraint 3.* $-2x_1 + u_3 - v_3 = -1$. Multiply by $-1$: $2x_1 - u_3 + v_3 = 1$.
>
> *Objective.* $z = 2x_1 + 3y_2 + u_3 - v_3$, since $-3x_2 = 3y_2$. Minimizing $z$ is maximizing $w = -z = -2x_1 - 3y_2 - u_3 + v_3$.
>
> The result, with variables ordered $(x_1, y_2, u_3, v_3, s_1, s_2)$, is
>
> $\max\ w = -2x_1 - 3y_2 - u_3 + v_3$ subject to
>
> $x_1 - y_2 + u_3 - v_3 + s_1 = 6$,
>
> $x_1 + y_2 + 2u_3 - 2v_3 - s_2 = 3$,
>
> $2x_1 - u_3 + v_3 = 1$,
>
> all six variables $\ge 0$. So $n = 6$ and $m = 3$, and the right-hand side $(6, 3, 1)$ is nonnegative.
>
> *Check.* The original LP has optimum $x = (1, 0, 1)$ with $z = 2 - 0 + 1 = 3$ (this can be confirmed by the methods of this chapter or by software). Map it: $x_1 = 1$, $y_2 = 0$, $x_3 = 1$ so $u_3 = 1$, $v_3 = 0$. The slack is $s_1 = 6 - (1 - 0 + 1 - 0) = 4$, and the surplus is $s_2 = (1 + 0 + 2 - 0) - 3 = 0$. The third equation: $2 - 1 + 0 = 1$. The objective is $w = -2 - 0 - 1 + 0 = -3 = -z$. The constraint 2 of the original is tight at this point, and so $s_2 = 0$, as expected.

## 2.10 Transformations that look nonlinear

Standard form handles *linear* problems, but modellers often meet conditions that look nonlinear and are not. Tutorial 4 of the course collects three such techniques, together with a warning about where they stop working.

### Absolute values in a constraint

The condition $|t| \le c$, with $c \ge 0$, says that $t$ lies between $-c$ and $c$. That is *two* linear conditions at once: $t \le c$ and $-t \le c$. The tutorial's example requires the number of electronic ads (TV plus radio) to be within 5 of the number of paper-based ads (mail plus newspaper), which is $|x_1 + x_2 - x_3 - x_4| \le 5$. It is replaced by the pair $x_1 + x_2 - x_3 - x_4 \le 5$ and $-x_1 - x_2 + x_3 + x_4 \le 5$, and the new problem has exactly the same feasible region.

For our own example, the condition $|x - 2y| \le 3$ becomes $x - 2y \le 3$ and $-x + 2y \le 3$. The point $(4, 1)$ has $x - 2y = 2$, within range; the point $(7, 1)$ has $x - 2y = 5 > 3$ and violates the first of the two.

The opposite inequality, $|t| \ge c$ with $c > 0$, means $t \ge c$ **or** $t \le -c$. An "or" cannot be written as a set of linear constraints, and Section 2.5 shows why: with $|x_1 - x_2| \ge 2$ the feasible region is two separate pieces, but the feasible region of any LP is convex and connected. This is a proof that *no* clever transformation exists, which is stronger than "we could not find one". It even covers transformations that add new variables $w$: if $(x, w)$ and $(x', w')$ are feasible for such an LP, so is their average, and it has $x$-part $\tfrac12 x + \tfrac12 x'$. So the set of $x$-values that can be extended to a feasible point is still convex, and it cannot be the two-piece region.

### Maximizing a minimum, minimizing a maximum

Suppose we want $\max\ \min\{f_1(x), f_2(x)\}$ where $f_1, f_2$ are linear. The tutorial first looks at one variable: $\max\ \min\{3x - 2,\ -2x + 2\}$ subject to $0 \le x \le 4$. The two lines cross where $3x - 2 = -2x + 2$, that is $x = 4/5$, and there the minimum of the two is $2/5$. To the left of $4/5$ the smaller function is $3x - 2$ (rising); to the right it is $-2x + 2$ (falling); so the minimum function is a "tent" whose peak is at $x = 4/5$, and the peak value $2/5$ is the answer.

With many variables we cannot draw the tent, so we introduce a new variable $z$ and maximize it subject to $z \le f_1(x)$ and $z \le f_2(x)$. The tutorial uses this on the advertising example: to maximize the smallest audience reached by any of four media, maximize $z$ subject to $z \le 50x_1$, $z \le 25x_2$, $z \le 20x_3$, $z \le 15x_4$ in addition to the old constraints.

> **Proposition 2.7 (maximin as an LP)**
>
> For linear $f_1, \dots, f_k$, the problems $\max_x \min_i f_i(x)$ and $\max_{x, z} z$ subject to $z \le f_i(x)$ for all $i$ (with the same constraints on $x$) have the same optimal value, and $x$ is optimal in the first exactly when $(x, z)$ with $z = \min_i f_i(x)$ is optimal in the second.

*Proof.* If $(x, z)$ is feasible in the second problem then $z \le f_i(x)$ for every $i$, so $z \le \min_i f_i(x)$. Hence the second problem's value for $x$ is at most $\min_i f_i(x)$, and $z = \min_i f_i(x)$ is feasible, so for each fixed $x$ the best $z$ is exactly $\min_i f_i(x)$. Maximizing over $x$ as well gives the same value in both problems. $\blacksquare$

A similar trick handles *minimizing a maximum*: minimize $z$ subject to $z \ge f_i(x)$ for all $i$. The tutorial's exercise is to minimize $\max\{3x + 1, 4y - 2\}$ subject to linear constraints; the answer is "minimize $z$ with $z \ge 3x + 1$ and $z \ge 4y - 2$". The two directions matter. *Minimizing* a maximum or *maximizing* a minimum are linear-programming friendly because the new constraints "squeeze" $z$ from the correct side. *Maximizing* a maximum is not covered by this trick, because $z \le \max(f_1, f_2)$ is an "or" and leads back to a nonconvex feasible region. (Beyond the course: in that case one can solve one LP for each $f_i$ and keep the best, which is a valid but different procedure.)

Beyond the course: one more use follows from the same idea. Since $|t| = \max\{t, -t\}$, minimizing an absolute value is a special case. To minimize $|x - 2| + |y - 3|$ one writes $u \ge x - 2$, $u \ge 2 - x$, $v \ge y - 3$, $v \ge 3 - y$, and minimizes $u + v$.

> **Worked example 2.7: a maximin problem**
>
> Maximize $\min\{3x + y,\ x + 2y\}$ subject to $x + y \le 4$ and $x, y \ge 0$.
>
> *Linear form.* Maximize $z$ subject to $z \le 3x + y$, $z \le x + 2y$, $x + y \le 4$, $x, y \ge 0$. (In standard form, $z \ge 0$ can be assumed here because both functions are nonnegative on the region, and the inequalities are rewritten as $z - 3x - y + s_1 = 0$ and $z - x - 2y + s_2 = 0$, with $s_3$ added to $x + y \le 4$. The right-hand sides $0, 0, 4$ are nonnegative.)
>
> *Solution.* A guess first. The two functions are equal when $3x + y = x + 2y$, that is $2x = y$. Combine with $x + y = 4$ (use all the budget): $3x = 4$, $x = 4/3$, $y = 8/3$. There $3x + y = 4 + 8/3 = 20/3$ and $x + 2y = 4/3 + 16/3 = 20/3$, so $z = 20/3$ is attained. For comparison, at $(4, 0)$ the minimum is $\min\{12, 4\} = 4$ and at $(0, 4)$ it is $\min\{4, 8\} = 4$, both smaller than $20/3 \approx 6.67$; but comparing with a few points proves nothing.
>
> *Proof of optimality.* Take weights $\tfrac13$ and $\tfrac23$, which are nonnegative and sum to 1. Every feasible $(x, y, z)$ has $z \le 3x + y$ and $z \le x + 2y$, so $z \le \tfrac13 (3x + y) + \tfrac23 (x + 2y) = \tfrac53 x + \tfrac53 y = \tfrac53 (x + y) \le \tfrac53 \cdot 4 = \tfrac{20}{3}$. The bound is attained, so the optimum is $20/3$ at $(4/3, 8/3)$. (The weights were found by asking for equal coefficients of $x$ and $y$: $3w + (1 - w) = w + 2(1 - w)$ gives $w = 1/3$.)
>
> *Remark.* The point $(4/3, 8/3)$ is *not* a corner of the triangle $x + y \le 4$, $x, y \ge 0$. The objective $\min\{3x + y, x + 2y\}$ is not linear in $(x, y)$, so Theorem 2.4 does not apply to the triangle. It applies to the three-variable LP in $(x, y, z)$, whose corner $(4/3, 8/3, 20/3)$ lies at the intersection of three tight constraints.

### Ratio constraints

The third technique is for conditions on proportions. The tutorial's example asks that at least 20 percent of all ads be of one kind: $x_1/(x_1 + x_2 + x_3 + x_4) \ge 0.2$. The fraction is not linear, but multiplying both sides by the denominator $D = x_1 + x_2 + x_3 + x_4$ gives $x_1 \ge 0.2D$, equivalent to $0.8x_1 - 0.2x_2 - 0.2x_3 - 0.2x_4 \ge 0$, which is linear.

Multiplying by $D$ keeps the direction of the inequality only where $D > 0$. Multiplying an inequality by a negative number reverses it, and by zero destroys it. In the tutorial's example $D$ is the total number of ads, so with nonnegative variables the only other possibility is $D = 0$, that is, no ads at all. There the ratio is undefined, while the linear form reads $0 \ge 0$ and holds; the tutorial remarks that the linear constraint is still valid at $x = 0$, so this special case needs no extra worry. If $D$ could be negative, the transformation would be wrong. In general, check the sign of the denominator before multiplying.

> **Worked example 2.8: a ratio and an absolute value together**
>
> A blend uses amounts $x_1, x_2, x_3$ of three ingredients. At least 30 percent of the blend, by weight, must be ingredient 1, and the weights of ingredients 2 and 3 must differ by at most 2.
>
> The ratio condition is $x_1/(x_1 + x_2 + x_3) \ge 0.3$. With $D = x_1 + x_2 + x_3 > 0$ this is $x_1 \ge 0.3(x_1 + x_2 + x_3)$, that is $0.7x_1 - 0.3x_2 - 0.3x_3 \ge 0$.
>
> The difference condition is $|x_2 - x_3| \le 2$, which becomes $x_2 - x_3 \le 2$ and $-x_2 + x_3 \le 2$.
>
> Test the blend $(3, 3, 4)$: the share of ingredient 1 is $3/10 = 0.3$, and $0.7 \cdot 3 - 0.3\cdot 3 - 0.3\cdot 4 = 2.1 - 0.9 - 1.2 = 0$, so the linear form is satisfied with equality, as the share is exactly 30 percent. Also $|3 - 4| = 1 \le 2$. In standard form the three conditions get a surplus $s_1$ and two slacks $s_2, s_3$.

> **Warning: limits of transformation**
>
> The tutorial's closing remark is blunt: most of the time a constraint or objective that is not linear *cannot* be transformed into a linear one. The techniques above cover absolute values bounded above, maximin and minimax objectives, and ratios with positive denominators. Anything that needs an "or", a product of two variables, or a nonconvex region falls outside linear programming.

## 2.11 Basic feasible solutions: corners in algebra

### The problem: corners in many dimensions

Sections 2.6 and 2.7 identified the best solution with a corner of the feasible region. In standard form the region lives in as many dimensions as there are variables, and no one can draw it. We need an algebraic description of a corner. This is where Lecture 4's vocabulary enters the course: basic variables, nonbasic variables and basic feasible solutions.

### Definitions

Let $Ax = b$ be a standard-form system with $A$ an $m \times n$ matrix of rank $m$ (the equations are independent; otherwise we delete the redundant equations) and $m < n$. Write $A_j$ for the $j$th column of $A$.

> **Definition (basic solution)**
>
> Choose $m$ columns of $A$ that are linearly independent; call the set of their indices the **basis** $\mathcal B$, and the corresponding variables **basic variables**. The other $n - m$ variables are **nonbasic**. The **basic solution** for this basis sets every nonbasic variable to 0 and solves the $m$ equations for the $m$ basic variables. If all basic variables turn out nonnegative, it is a **basic feasible solution** (bfs).

The matrix $B$ made of the chosen columns is invertible, so the basic variables are $x_{\mathcal B} = B^{-1} b$ and the solution is unique. The lecture's description is that a bfs is "the unique solution obtained by setting the non-basic variables to 0".

Why call these *basic*? Setting $n - m$ variables to zero uses up $n - m$ degrees of freedom and leaves exactly as many equations as unknowns. In geometry, setting two variables to zero in the plane is the same as intersecting two lines.

### Basic solutions of (P)

The matrix of the standard form of (P) has $m = 4$ rows and $n = 6$ columns, in order $x, y, s_1, s_2, s_3, s_4$:

$$
A = \begin{bmatrix} 1 & 2 & 1 & 0 & 0 & 0\\ 3 & 1 & 0 & 1 & 0 & 0\\ 1 & 1 & 0 & 0 & 1 & 0\\ 0 & 1 & 0 & 0 & 0 & 1 \end{bmatrix},
\qquad b = \begin{bmatrix} 10\\ 15\\ 8\\ 4\end{bmatrix}.
$$

Choosing 4 basic columns is the same as choosing the 2 *nonbasic* variables. There are $\binom{6}{2} = 15$ ways to choose them. Setting a slack variable to zero means its constraint is tight, so each pair of nonbasic variables means "two of the six boundary lines hold with equality": the corner of the picture. The fifteen cases:

| Nonbasic pair | Point $(x, y)$ | Feasible? |
|---|---|---|
| $x, y$ | $(0, 0)$ | yes |
| $x, s_1$ | $(0, 5)$ | no ($s_4 = -1$) |
| $x, s_2$ | $(0, 15)$ | no |
| $x, s_3$ | $(0, 8)$ | no |
| $x, s_4$ | $(0, 4)$ | yes |
| $y, s_1$ | $(10, 0)$ | no |
| $y, s_2$ | $(5, 0)$ | yes |
| $y, s_3$ | $(8, 0)$ | no |
| $y, s_4$ | none: the lines $y = 0$ and $y = 4$ are parallel | not a basis |
| $s_1, s_2$ | $(4, 3)$ | yes |
| $s_1, s_3$ | $(6, 2)$ | no |
| $s_1, s_4$ | $(2, 4)$ | yes |
| $s_2, s_3$ | $(3.5, 4.5)$ | no |
| $s_2, s_4$ | $(11/3, 4)$ | no |
| $s_3, s_4$ | $(4, 4)$ | no |

Fourteen of the fifteen choices give a basic solution, and exactly **five** of those are feasible. They are the five corners of the polygon found in Section 2.2. The infeasible ones are intersections of boundary lines that fall outside the region; each has at least one negative slack. For the pair $\{y, s_4\}$ the four remaining columns are linearly dependent (all four have a zero in row 4), which is why no basis arises.

For the basis $\{x, y, s_3, s_4\}$ (nonbasic $s_1, s_2$) the basic variables are $(x, y, s_3, s_4) = (4, 3, 1, 1)$, matching the slack values computed in Section 2.8.

### The theorem

> **Theorem 2.8 (basic feasible solutions are the corner points)**
>
> Let $P = \{x \in \mathbb{R}^n : Ax = b,\ x \ge 0\}$ with $A$ of rank $m$. A point of $P$ is a basic feasible solution if and only if it is an extreme point of $P$.

The lecture shows this on a picture ("a basic feasible solution is a corner point solution"). We prove it. The core is a description of extreme points by columns.

**Claim.** A point $x \in P$ is extreme if and only if the columns $A_j$ with $x_j > 0$ are linearly independent.

*Proof of the claim.* Let $S = \{j : x_j > 0\}$ be the support of $x$.

($\Rightarrow$, by contrapositive) Suppose the columns in $S$ are linearly dependent: there are numbers $d_j$, $j \in S$, not all zero, with $\sum_{j \in S} d_j A_j = 0$. Extend $d$ by zeros outside $S$, so $Ad = 0$ and $d \ne 0$. For $\varepsilon > 0$ small enough, $x \pm \varepsilon d \ge 0$ (the positive entries of $x$ stay positive, the zeros stay zero), and $A(x \pm \varepsilon d) = b$. So $x \pm\varepsilon d \in P$, they are different, and $x$ is their midpoint: $x$ is not extreme.

($\Leftarrow$) Suppose the columns in $S$ are independent and $x = \tfrac12 p + \tfrac12 q$ with $p, q \in P$. For $j \notin S$, $0 = x_j = \tfrac12 (p_j + q_j)$ with $p_j, q_j \ge 0$, so $p_j = q_j = 0$. Therefore $p - q$ is zero outside $S$, and $A(p - q) = b - b = 0$ gives $\sum_{j \in S}(p_j - q_j) A_j = 0$. By independence all $p_j - q_j = 0$. So $p = q$ and $x$ is extreme. $\square$

*Proof of the theorem.* If $x$ is a bfs, its nonzero entries are among the basic variables, so $S \subseteq \mathcal B$; the columns in $S$ are part of the independent set of basic columns, hence independent. By the claim, $x$ is extreme. Conversely, if $x$ is extreme, the columns in $S$ are independent by the claim; since $A$ has rank $m$ they can be extended by further columns to an independent set of exactly $m$ columns (a standard fact: independent sets can always be extended to a basis of the column space). Take that set as the basis. Every nonbasic variable lies outside $S$ and is zero, so $x$ is the basic solution of this basis, and it is feasible: $x$ is a bfs. $\blacksquare$

The same fact links the inequality picture with the equation picture. The map $(x, y) \mapsto (x, y, 10 - x - 2y, \dots)$ that adds the slacks is one-to-one from the feasible region of (P) *onto* the feasible set of its standard form (Proposition 2.5), and both it and its inverse (forget the slacks) send midpoints to midpoints, because every slack is an affine function of $(x, y)$. So a point is the midpoint of two different feasible points in one form exactly when its image is in the other. Corners of the inequality form therefore correspond exactly to extreme points, hence to basic feasible solutions, of the standard form.

### Degeneracy

Several bases may give the *same* point. If we replace $y \le 4$ in (P) by $y \le 3$, the point $(4, 3)$ lies on three boundary lines at once: (1), (2) and the new line $y = 3$. Then any two of the three slacks $s_1, s_2, s_4$ can be the nonbasic pair, and each choice gives the same point $(4, 3)$, but with a different basis. In each case the third slack is also zero, so one *basic* variable equals 0. A basic feasible solution in which a basic variable is zero is called **degenerate**. It is a corner where more than two lines meet. The effect on the simplex method is the subject of a later chapter; for now notice that the geometry (a point on too many lines) and the algebra (a zero basic variable) describe the same thing.

> **Worked example 2.9: bases of a small system**
>
> Take the system $x + 2y + s_1 = 10$, $3x + y + s_2 = 15$ with all four variables $\ge 0$ ($m = 2$, $n = 4$, constraints (1), (2) only). There are $\binom{4}{2} = 6$ ways to choose the basis.
>
> Basis $\{x, y\}$ (nonbasic $s_1 = s_2 = 0$): solving gives $(x, y) = (4, 3)$. Feasible.
>
> Basis $\{x, s_1\}$ (nonbasic $y = s_2 = 0$): $x = 5$, $s_1 = 10 - 5 = 5$. Feasible, the corner $(5, 0)$.
>
> Basis $\{x, s_2\}$ (nonbasic $y = s_1 = 0$): $x = 10$, $s_2 = 15 - 30 = -15$. Infeasible.
>
> Basis $\{y, s_1\}$ (nonbasic $x = s_2 = 0$): $y = 15$, $s_1 = 10 - 30 = -20$. Infeasible.
>
> Basis $\{y, s_2\}$ (nonbasic $x = s_1 = 0$): $y = 5$, $s_2 = 15 - 5 = 10$. Feasible, the corner $(0, 5)$.
>
> Basis $\{s_1, s_2\}$ (nonbasic $x = y = 0$): $s_1 = 10$, $s_2 = 15$. Feasible, the corner $(0, 0)$.
>
> Four of the six bases are feasible, matching the four corners $(0, 0)$, $(5, 0)$, $(4, 3)$, $(0, 5)$ of the region bounded by (1), (2) and the axes. This is Theorem 2.8 at work.

### What happens to a split free variable

Now we can finish the remark made after Proposition 2.6. In the standard form obtained by splitting $x_3 = u_3 - v_3$, the columns of $u_3$ and $v_3$ in $A$ are negatives of each other (every coefficient of $v_3$ is minus that of $u_3$), so they are linearly dependent. By the Claim, an extreme point cannot have both $u_3 > 0$ and $v_3 > 0$. At every corner, at most one of the two is positive: the corner solution is the "natural" one, $u_3 = \max(x_3, 0)$ and $v_3 = \max(-x_3, 0)$. This is why Method 2 does no harm to the simplex method.

## 2.12 Exercises

Exercises 1 to 6 are about drawing regions and reading outcomes from them, 7 to 9 about convexity and corners, 10 to 12 and 16 to 18 about standard form and basic solutions, and 13 to 15 about the transformation techniques.

1. **(Computation)** For (P), decide for each of the points $(3, 3)$, $(4, 3)$, $(5, 1)$, $(2, 5)$, $(1, 1)$ and $(0, 4)$ whether it is feasible. For each feasible point list the four slack values $s_1, s_2, s_3, s_4$ and say which constraints are tight.
2. **(Computation)** Graph the region $x + y \ge 4$, $x + 3y \ge 6$, $x \le 5$, $x, y \ge 0$. Find all its corner points and extreme rays, and minimize $3x + 2y$ over it. The region is unbounded: prove directly that the minimum exists.
3. **(Computation, adapted from Problem Set 2)** For the region of Worked example 2.4 ($2x + y \le 12$, $x + 2y \le 12$, $x \le 7$, $x, y \ge 0$), replace the objective $4x + 3y$ by $x + \beta y$. For which values of $\beta \ge 0$ is $(4, 4)$ optimal for the maximization? Which value of $\beta$ gives alternative optima on each side?
4. **(Concept)** Classify each LP as infeasible, unbounded, or optimal (and, if optimal, unique or alternative optima), with $x, y \ge 0$. (a) $\max\ x + 2y$ subject to $x + y \ge 1$. (b) $\max\ x + y$ subject to $x + y \le 2$ and $x + y \ge 3$. (c) $\max\ 2x + 2y$ subject to $x + y \le 5$ and $x \le 4$. (d) $\min\ x + 2y$ subject to $x + y \ge 3$ and $x \le 2$.
5. **(Computation, adapted from Problem Set 2)** Add the constraint $3x + y \ge \alpha$ to the LP $\max\ 4x + 3y$ over the region of Worked example 2.4. For which values of $\alpha$ is the new constraint redundant? For which is $(4, 4)$ no longer optimal? For which is the problem infeasible? Find the new optimum when $\alpha = 17$.
6. **(Concept)** In the region of Worked example 2.4 take the points $A = (6, 0)$, $B = (4, 4)$ and $C = (0, 6)$. (a) Is there a linear objective, to be maximized, for which $A$ and $B$ are optimal but $C$ is not? (b) Is there one for which $A$ and $C$ are optimal but $B$ is not?
7. **(Proof)** (a) Prove that the intersection of two convex sets is convex, and show by an example that the union need not be. (b) Prove that $\{(x, y) : y \ge x^2\}$ is convex. (c) Show that the ring $1 \le x^2 + y^2 \le 4$ and the L-shaped set $\{0 \le x \le 2,\ 0 \le y \le 1\} \cup \{0 \le x \le 1,\ 0 \le y \le 2\}$ are not convex.
8. **(Computation)** Use Lemma 2.3 to decide which of the points $(5, 0)$, $(2.5, 0)$, $(3, 3.5)$, $(0, 4)$, $(1, 4)$, $(1, 1)$ are extreme points of the region of (P). For each that is not extreme, give two feasible points of which it is the midpoint.
9. **(Computation)** In the region of Worked example 2.4, find the maximum and the minimum of $3x - 2y$ using Theorem 2.4. At each optimal corner, say which constraints are tight.
10. **(Proof)** State and prove the surplus-variable analogue of Proposition 2.5, and check it on the constraint $4x + y \ge 6$ at the points $(2, 1)$ and $(1, 1)$.
11. **(Computation)** Convert to standard form: $\max\ 4x_1 - x_2 + 2x_3$ subject to $x_1 - x_2 + x_3 \le 12$, $-x_1 + x_3 \le -1$, $2x_1 + x_2 = 6$, with $x_1 \ge 0$, $x_2 \le 0$, $x_3$ free. Give $A$, $b$ and $c$, and map the point $(x_1, x_2, x_3) = (19/4, -7/2, 15/4)$ to the new variables.
12. **(Concept)** Consider $\max\ x_2$ subject to $x_1 + x_2 = 5$, $x_1 \ge 0$, $x_2 \ge 0$. Solve it. Then eliminate $x_1$ by substitution, forgetting the condition $x_1 \ge 0$, and explain what goes wrong. How can the elimination be repaired?
13. **(Computation)** Write the problem $\max\ \min\{x + 2y,\ 3x + y\}$ subject to $x + y \le 5$, $x \le 4$, $x, y \ge 0$ as a linear program in $(x, y, z)$, and solve it. Prove optimality with a certificate.
14. **(Computation)** Minimize $|x - 2| + |y - 3|$ subject to $x + y \le 4$, $x, y \ge 0$. Write it as an LP, find the optimal value, and describe the set of optimal points.
15. **(Computation and proof)** Minimize $\max\{3x + 1,\ 4y - 2\}$ subject to $x + y \ge 3$, $x, y \ge 0$. Write the LP and solve it. Prove that the optimal value cannot be smaller.
16. **(Computation)** For the system $x + y - s_1 = 4$, $x + 3y - s_2 = 6$ with $x, y, s_1, s_2 \ge 0$, list all six choices of basis, compute the basic solutions, say which are feasible, and match the feasible ones with the corners of the region $x + y \ge 4$, $x + 3y \ge 6$, $x, y \ge 0$.
17. **(Application)** A workshop earns \$30 per table and \$20 per chair. A table uses 2 units of wood and 1 hour of labor; a chair uses 1 unit of wood and 2 hours. Each week 16 units of wood and 14 hours of labor are available, and at least 2 tables must be made for a standing order. (a) Formulate the LP and solve it by the geometric method. (b) Convert it to standard form and give the optimal basic feasible solution with the meaning of each slack or surplus variable.
18. **(Proof)** In an LP in which a free variable has been replaced by $u - v$ with $u, v \ge 0$, show that if the LP has an optimal solution, it has one in which $u \cdot v = 0$ (at most one of $u$, $v$ is positive). Illustrate with $(u, v) = (5, 2)$.

### Solutions

> **Solution 2.1**
>
> The slack values are $s_1 = 10 - x - 2y$, $s_2 = 15 - 3x - y$, $s_3 = 8 - x - y$, $s_4 = 4 - y$. A point is feasible when all are at least 0 and $x, y \ge 0$.
>
> $(3, 3)$: $s = (1, 3, 2, 1)$, feasible, nothing tight.
>
> $(4, 3)$: $s = (0, 0, 1, 1)$, feasible, tight constraints (1) and (2).
>
> $(5, 1)$: $s_2 = 15 - 15 - 1 = -1 < 0$, infeasible.
>
> $(2, 5)$: $s_4 = 4 - 5 = -1 < 0$ (and $s_1 = 10 - 12 = -2$), infeasible.
>
> $(1, 1)$: $s = (7, 11, 6, 3)$, feasible, nothing tight.
>
> $(0, 4)$: $s = (2, 11, 4, 0)$, feasible, tight constraints $x \ge 0$ and (4).

> **Solution 2.2**
>
> Boundary lines: $x + y = 4$, $x + 3y = 6$, $x = 5$, $x = 0$, $y = 0$. On $y = 0$ the conditions give $x \ge 4$ and $x \ge 6$, which contradicts $x \le 5$, so the region does not touch the $x$-axis. On $x = 0$ they give $y \ge 4$ and $y \ge 2$: the lowest point is $(0, 4)$ with tight constraints $x \ge 0$ and $x + y \ge 4$. The lines $x + y = 4$ and $x + 3y = 6$ meet where subtracting gives $2y = 2$, $y = 1$, $x = 3$; the point $(3, 1)$ is feasible ($3 \le 5$). On $x = 5$ the conditions give $y \ge -1$ and $y \ge 1/3$, so the lowest point is $(5, 1/3)$, with tight constraints $x \le 5$ and $x + 3y \ge 6$.
>
> The corners are $(0, 4)$, $(3, 1)$, $(5, 1/3)$. The region is unbounded upward. The extreme rays are the vertical rays going up from $(0, 4)$ and from $(5, 1/3)$ (direction $(0, 1)$).
>
> The values of $3x + 2y$ are $8$, $11$ and $15 + 2/3 = 47/3 \approx 15.67$. The smallest is $8$ at $(0, 4)$.
>
> *The minimum exists.* For every feasible point $3x + 2y = 2(x + y) + x \ge 2 \cdot 4 + 0 = 8$, using $x + y \ge 4$ and $x \ge 0$. The value 8 is attained at $(0, 4)$, so it is the minimum, with no appeal to boundedness.

> **Solution 2.3**
>
> The corners are $(0, 0)$, $(6, 0)$, $(4, 4)$, $(0, 6)$ with objective $x + \beta y$ equal to $0$, $6$, $4 + 4\beta$, $6\beta$. For $(4, 4)$ to be optimal we need $4 + 4\beta \ge 6$, that is $\beta \ge 1/2$, and $4 + 4\beta \ge 6\beta$, that is $\beta \le 2$. The origin never competes since $4 + 4\beta \ge 0$. So $(4, 4)$ is optimal for $1/2 \le \beta \le 2$.
>
> At $\beta = 1/2$ the objective $x + y/2$ is parallel to $2x + y = 12$ (the vector $(1, 1/2)$ is half of $(2, 1)$), and both $(6, 0)$ and $(4, 4)$ give 6 and 6, so the whole edge between them is optimal. At $\beta = 2$ the objective $x + 2y$ is parallel to $x + 2y = 12$, and $(4, 4)$ and $(0, 6)$ both give 12, so the edge between them is optimal.

> **Solution 2.4**
>
> (a) Unbounded: the points $(0, t)$ with $t \ge 1$ are feasible and give $2t \to \infty$.
>
> (b) Infeasible: $x + y \le 2$ and $x + y \ge 3$ cannot both hold.
>
> (c) The objective is $2(x + y) \le 10$ on the region, and $10$ is attained by every point with $x + y = 5$ and $0 \le x \le 4$, for instance $(0, 5)$ and $(4, 1)$. Optimal with alternative optima, value 10.
>
> (d) We have $x + 2y = (x + y) + y \ge 3 + y$ and $y \ge 3 - x \ge 1$ since $x \le 2$, so $x + 2y \ge 4$. Equality needs $x + y = 3$ and $y = 1$, so $x = 2$. Unique optimum $(2, 1)$ with value 4.

> **Solution 2.5**
>
> The values of $3x + y$ at the corners are $0$, $18$, $16$, $6$ for $(0,0)$, $(6,0)$, $(4,4)$, $(0,6)$. Its maximum over the region is 18.
>
> *Redundant:* if $\alpha \le 0$, since $3x + y \ge 0 \ge \alpha$ holds everywhere in the region. For $\alpha > 0$ the origin is cut off, so the constraint is not redundant.
>
> *Optimum unchanged:* $(4, 4)$ satisfies the new constraint exactly when $16 \ge \alpha$. So $(4, 4)$ is no longer feasible, hence no longer optimal, for $\alpha > 16$.
>
> *Infeasible:* if $\alpha > 18$, since no point of the region has $3x + y > 18$.
>
> *Optimum for $16 < \alpha \le 18$:* the new region is the part of the old one with $3x + y \ge \alpha$. On the edge from $(4, 4)$ to $(0, 6)$ and the edge from $(0, 6)$ to $(0, 0)$ the value of $3x + y$ is at most 16 (a linear function on a segment lies between its values at the endpoints, which here are 16, 6 and 0). So for $\alpha > 16$ the line $3x + y = \alpha$ cuts only the two edges that meet at $(6, 0)$: the bottom edge and the edge from $(6, 0)$ to $(4, 4)$. The new region is the triangle with corners $(6, 0)$, the point $(\alpha/3, 0)$ where the line meets $y = 0$, and the point where the line meets the edge $2x + y = 12$. Solving $3x + y = \alpha$, $2x + y = 12$ gives $x = \alpha - 12$ and $y = 12 - 2(\alpha - 12) = 36 - 2\alpha$, with objective $4(\alpha - 12) + 3(36 - 2\alpha) = 60 - 2\alpha$. The corner $(6, 0)$ gives 24 and $(\alpha/3, 0)$ gives $4\alpha/3 \le 24$; and $60 - 2\alpha \ge 24$ exactly when $\alpha \le 18$. So the optimum is $(\alpha - 12,\ 36 - 2\alpha)$ with value $60 - 2\alpha$.
>
> For $\alpha = 17$: $(5, 2)$ with value $26$. Check: $3 \cdot 5 + 2 = 17$, $2 \cdot 5 + 2 = 12$, $5 + 4 = 9 \le 12$, and $4 \cdot 5 + 3 \cdot 2 = 26$.

> **Solution 2.6**
>
> (a) Yes. The objective $2x + y$ has values $12$, $12$ and $6$ at $A$, $B$, $C$, and its maximum over the region is 12 (the corner values are $0, 12, 12, 6$). So $A$ and $B$ are optimal and $C$ is not.
>
> (b) No. If $A$ and $C$ both give the same value for $c = (c_1, c_2)$ then $6c_1 = 6c_2$, so $c = (t, t)$. For $t > 0$, $B$ gives $8t > 6t$, so $B$ is better and $A$, $C$ are not optimal. For $t < 0$ the origin gives $0 > 6t$, so $A$ is not optimal. For $t = 0$ every point is optimal, including $B$. In no case are $A$ and $C$ optimal with $B$ not.

> **Solution 2.7**
>
> (a) Let $S, T$ be convex and $p_1, p_2 \in S \cap T$. Since $S$ is convex and $p_1, p_2 \in S$, the point $(1 - \lambda)p_1 + \lambda p_2$ lies in $S$; the same holds for $T$. So it lies in $S \cap T$. The union can fail: $S = \{(0, 0)\}$ and $T = \{(1, 0)\}$ are convex, but the union has midpoint $(0.5, 0)$ outside it.
>
> (b) Let $y_1 \ge x_1^2$ and $y_2 \ge x_2^2$ and $\lambda \in [0, 1]$. We need $(1 - \lambda)y_1 + \lambda y_2 \ge ((1 - \lambda)x_1 + \lambda x_2)^2$. Expand: $(1 - \lambda)x_1^2 + \lambda x_2^2 - ((1 - \lambda)x_1 + \lambda x_2)^2 = \lambda(1 - \lambda)(x_1 - x_2)^2 \ge 0$. Hence $((1 - \lambda)x_1 + \lambda x_2)^2 \le (1 - \lambda)x_1^2 + \lambda x_2^2 \le (1 - \lambda)y_1 + \lambda y_2$. This set is convex though it is not a polygon, so convex sets are more general than LP regions.
>
> (c) Ring: $(1.5, 0)$ and $(-1.5, 0)$ have $x^2 + y^2 = 2.25 \in [1, 4]$, but their midpoint is $(0, 0)$ with $0 < 1$. L-shape: $(2, 1)$ and $(1, 2)$ are in the set, but the midpoint $(1.5, 1.5)$ has $y > 1$ (not in the first rectangle) and $x > 1$ (not in the second).

> **Solution 2.8**
>
> The constraint vectors are $(1, 2)$ for (1), $(3, 1)$ for (2), $(1, 1)$ for (3), $(0, 1)$ for (4), $(-1, 0)$ for $x \ge 0$ and $(0, -1)$ for $y \ge 0$. A point is extreme exactly when its tight vectors have rank 2.
>
> $(5, 0)$: tight are (2) since $15 + 0 = 15$, and $y \ge 0$. Vectors $(3, 1)$ and $(0, -1)$ are independent: rank 2, extreme.
>
> $(2.5, 0)$: only $y \ge 0$ is tight (since $7.5 < 15$): rank 1, not extreme. Midpoint of $(0, 0)$ and $(5, 0)$.
>
> $(3, 3.5)$: $3 + 7 = 10$, so (1) is tight; (2) gives $12.5$, (3) gives $6.5$, (4) gives $3.5$, none tight. Rank 1, not extreme. It is the midpoint of $(4, 3)$ and $(2, 4)$.
>
> $(0, 4)$: tight are $x \ge 0$ and (4), vectors $(-1, 0)$ and $(0, 1)$: rank 2, extreme. (Constraint (1) gives $8 < 10$.)
>
> $(1, 4)$: only (4) is tight ($1 + 8 = 9 < 10$). Rank 1, not extreme; the midpoint of $(0, 4)$ and $(2, 4)$.
>
> $(1, 1)$: nothing is tight, rank 0, not extreme. It is the midpoint of $(0, 1)$ and $(2, 1)$, both feasible: $(2, 1)$ gives $4 \le 10$, $7 \le 15$, $3 \le 8$, $1 \le 4$.

> **Solution 2.9**
>
> Corner values of $3x - 2y$: $(0, 0) \to 0$; $(6, 0) \to 18$; $(4, 4) \to 12 - 8 = 4$; $(0, 6) \to -12$. The region is bounded and non-empty, so optima exist and, by Theorem 2.4, are found among the corners. Maximum: $18$ at $(6, 0)$, where $2x + y = 12$ and $y \ge 0$ are tight. Minimum: $-12$ at $(0, 6)$, where $x + 2y = 12$ and $x \ge 0$ are tight.

> **Solution 2.10**
>
> *Statement.* The inequality $a\cdot x \ge b$ holds for $x$ if and only if there is a number $s \ge 0$ with $a \cdot x - s = b$, and this $s$ is unique, $s = a \cdot x - b$.
>
> *Proof.* If $a \cdot x \ge b$, then $s = a \cdot x - b \ge 0$ satisfies the equation, and any $s$ satisfying it equals $a\cdot x - b$. Conversely, if $a \cdot x - s = b$ with $s \ge 0$ then $a \cdot x = b + s \ge b$. $\blacksquare$
>
> *Check.* At $(2, 1)$: $4 \cdot 2 + 1 = 9 \ge 6$ and $s = 9 - 6 = 3 \ge 0$. At $(1, 1)$: $4 + 1 = 5 < 6$ and the only candidate $s = 5 - 6 = -1$ is negative, consistent with the point being infeasible.

> **Solution 2.11**
>
> Put $x_2 = -y_2$ with $y_2 \ge 0$ and $x_3 = u - v$ with $u, v \ge 0$.
>
> Constraint 1: $x_1 + y_2 + u - v \le 12$; add a slack: $x_1 + y_2 + u - v + s_1 = 12$.
>
> Constraint 2: $-x_1 + u - v \le -1$ has a negative right-hand side; multiply by $-1$: $x_1 - u + v \ge 1$; subtract a surplus: $x_1 - u + v - s_2 = 1$.
>
> Constraint 3: $2x_1 - y_2 = 6$, right-hand side already positive.
>
> Objective: $4x_1 - x_2 + 2x_3 = 4x_1 + y_2 + 2u - 2v$, already a maximization.
>
> With variables ordered $(x_1, y_2, u, v, s_1, s_2)$:
>
> $A = \begin{bmatrix} 1 & 1 & 1 & -1 & 1 & 0\\ 1 & 0 & -1 & 1 & 0 & -1\\ 2 & -1 & 0 & 0 & 0 & 0\end{bmatrix}$, $b = (12, 1, 6)$, $c = (4, 1, 2, -2, 0, 0)$, all variables $\ge 0$.
>
> For the point $(19/4, -7/2, 15/4)$: $x_1 = 19/4$, $y_2 = 7/2$, $u = 15/4$, $v = 0$. Then $s_1 = 12 - (19/4 + 7/2 + 15/4) = 12 - 12 = 0$ and $s_2 = 19/4 - 15/4 - 1 = 0$. Equation 3: $2 \cdot 19/4 - 7/2 = 6$. Objective: $19 + 7/2 + 15/2 = 30$, the same as $4 \cdot 19/4 - (-7/2) + 2 \cdot 15/4 = 19 + 3.5 + 7.5 = 30$. This point is the optimum of both forms.

> **Solution 2.12**
>
> From $x_1 + x_2 = 5$ and $x_1 \ge 0$ we get $x_2 \le 5$, and $x_2 = 5$ gives the maximum with $x_1 = 0$: optimal value 5 at $(0, 5)$.
>
> Eliminating $x_1 = 5 - x_2$ gives $\max\ x_2$ with $x_2 \ge 0$ and no other constraint. This is unbounded: $x_2 = 100$ gives $x_1 = -95$, which the original forbids. The substitution threw away the condition $x_1 \ge 0$. A variable that is nonnegative can be eliminated only if its nonnegativity is kept as a new constraint: here $5 - x_2 \ge 0$, that is $x_2 \le 5$. With that constraint the optimum is again 5. Free variables have no sign condition to lose, which is why the tutorial limits elimination to them.

> **Solution 2.13**
>
> The LP is $\max\ z$ subject to $z \le x + 2y$, $z \le 3x + y$, $x + y \le 5$, $x \le 4$, $x, y \ge 0$.
>
> The two functions are equal where $x + 2y = 3x + y$, that is $y = 2x$. With the budget line $x + y = 5$ this gives $3x = 5$, $x = 5/3$, $y = 10/3$ (and $x \le 4$ holds). There $x + 2y = 5/3 + 20/3 = 25/3$ and $3x + y = 5 + 10/3 = 25/3$. So $z = 25/3$.
>
> *Certificate.* For any feasible $(x, y, z)$, take the weights $2/3$ and $1/3$ (nonnegative, with sum 1, so a number below both $x + 2y$ and $3x + y$ is below their weighted average): $z \le \tfrac23 (x + 2y) + \tfrac13 (3x + y) = \tfrac53 x + \tfrac53 y = \tfrac53 (x + y) \le \tfrac53 \cdot 5 = \tfrac{25}{3}$. Check: $\tfrac23 + 1 = \tfrac53$ for $x$ and $\tfrac43 + \tfrac13 = \tfrac53$ for $y$. The bound is attained, so the optimum is $25/3$ at $(5/3, 10/3)$.

> **Solution 2.14**
>
> Introduce $u \ge x - 2$, $u \ge 2 - x$, $v \ge y - 3$, $v \ge 3 - y$ and minimize $u + v$ subject to $x + y \le 4$, $x, y \ge 0$. For any fixed $(x, y)$ the smallest allowed $u$ is $\max(x - 2, 2 - x) = |x - 2|$, and likewise for $v$, so the LP has the same optimal value as the original problem.
>
> *Lower bound.* $u + v \ge (2 - x) + (3 - y) = 5 - (x + y) \ge 5 - 4 = 1$.
>
> *Attained.* At $(1, 3)$: $|1 - 2| + |3 - 3| = 1$. At $(2, 2)$: $0 + 1 = 1$. In general, for a point $(x, 4 - x)$ with $1 \le x \le 2$: $|x - 2| = 2 - x$ and $|4 - x - 3| = |1 - x| = x - 1$, with sum 1. The optimal value is 1.
>
> *All optimal points.* A feasible $(x, y)$ has value 1 exactly when every inequality in the lower bound is an equality: $|x - 2| = 2 - x$ (so $x \le 2$), $|y - 3| = 3 - y$ (so $y \le 3$) and $x + y = 4$. With $y = 4 - x$, the condition $y \le 3$ is $x \ge 1$. So the set of optimal points is exactly the segment $\{(x, 4 - x) : 1 \le x \le 2\}$ from $(1, 3)$ to $(2, 2)$ (alternative optima).

> **Solution 2.15**
>
> LP: minimize $z$ subject to $z \ge 3x + 1$, $z \ge 4y - 2$, $x + y \ge 3$, $x, y \ge 0$.
>
> Setting $3x + 1 = 4y - 2$ gives $4y = 3x + 3$. With $x + y = 3$: $x + (3x + 3)/4 = 3$, so $7x/4 = 9/4$, $x = 9/7$, $y = 12/7$, and $z = 27/7 + 1 = 34/7$. Check: $4 \cdot 12/7 - 2 = 48/7 - 14/7 = 34/7$.
>
> *Certificate.* With weights $4/7$ and $3/7$: $z \ge \tfrac47 (3x + 1) + \tfrac37 (4y - 2) = \tfrac{12}{7}x + \tfrac{12}{7} y + \tfrac47 - \tfrac67 = \tfrac{12}{7}(x + y) - \tfrac27 \ge \tfrac{36}{7} - \tfrac27 = \tfrac{34}{7}$. The weights are nonnegative and sum to 1, so a number above both $3x + 1$ and $4y - 2$ is above their weighted average, and the bound is attained at $(9/7, 12/7)$. For comparison, the corners of the region give $\max\{10, -2\} = 10$ at $(3, 0)$ and $\max\{1, 10\} = 10$ at $(0, 3)$.

> **Solution 2.16**
>
> Setting two variables to zero and solving for the other two:
>
> Nonbasic $s_1, s_2$ (basis $x, y$): $x + y = 4$, $x + 3y = 6$ give $y = 1$, $x = 3$. Feasible: the corner $(3, 1)$.
>
> Nonbasic $x, y$ (basis $s_1, s_2$): $-s_1 = 4$, so $s_1 = -4$. Infeasible.
>
> Nonbasic $x, s_1$ (basis $y, s_2$): $y = 4$, $s_2 = 12 - 6 = 6$. Feasible: the corner $(0, 4)$.
>
> Nonbasic $x, s_2$ (basis $y, s_1$): $3y = 6$, $y = 2$, $s_1 = 2 - 4 = -2$. Infeasible.
>
> Nonbasic $y, s_1$ (basis $x, s_2$): $x = 4$, $s_2 = 4 - 6 = -2$. Infeasible.
>
> Nonbasic $y, s_2$ (basis $x, s_1$): $x = 6$, $s_1 = 6 - 4 = 2$. Feasible: the corner $(6, 0)$.
>
> Three of the six are feasible and they are exactly the three corners $(3, 1)$, $(0, 4)$, $(6, 0)$ of the region.

> **Solution 2.17**
>
> (a) Let $x$ be tables and $y$ chairs per week. $\max\ 30x + 20y$ subject to wood $2x + y \le 16$, labor $x + 2y \le 14$, standing order $x \ge 2$, $y \ge 0$. The lines $2x + y = 16$ and $x + 2y = 14$ meet at $x = 6$, $y = 4$ (check: $12 + 4 = 16$ and $6 + 8 = 14$). The corners are $(2, 0)$, $(8, 0)$, $(6, 4)$ and $(2, 6)$, where the last comes from $x = 2$ and $x + 2y = 14$. The profits are $60$, $240$, $260$ and $180$. Geometrically: the level lines $30x + 20y = p$ have slope $-3/2$, which lies between the slope $-2$ of the wood line and the slope $-1/2$ of the labor line, so as $p$ increases the last point of the region touched is the corner $(6, 4)$ where those two lines meet. The optimum is $(6, 4)$ with profit \$260. (Certificate: $30x + 20y = \tfrac{40}{3}(2x + y) + \tfrac{10}{3}(x + 2y) \le \tfrac{640}{3} + \tfrac{140}{3} = 260$.)
>
> (b) Add slack variables to the two resource constraints and a surplus variable to the standing order: $2x + y + s_1 = 16$, $x + 2y + s_2 = 14$, $x - s_3 = 2$, with all variables nonnegative; the right-hand side $(16, 14, 2)$ is nonnegative. At the optimum $s_1 = 16 - 16 = 0$ (all wood is used), $s_2 = 14 - 14 = 0$ (all labor is used) and $s_3 = 6 - 2 = 4$ (four tables more than the standing order). So the optimal bfs is $x = 6$, $y = 4$, $s_3 = 4$ (basic) and $s_1 = s_2 = 0$ (nonbasic), which is the corner where wood and labor are the binding constraints.

> **Solution 2.18**
>
> Let $(x, u, v)$ be an optimal solution, where $x$ stands for all other variables, and let $\mu = \min(u, v) \ge 0$. Define $u' = u - \mu$ and $v' = v - \mu$. Both are nonnegative and at least one of them is zero. The combination $u' - v' = u - v$, so every constraint and the objective, which depend on $u$ and $v$ only through $u - v$, have the same values at $(x, u', v')$ as at $(x, u, v)$. So $(x, u', v')$ is feasible and optimal, with $u' v' = 0$. For $(u, v) = (5, 2)$: $\mu = 2$ and $(u', v') = (3, 0)$, with $3 - 0 = 5 - 2 = 3$. $\blacksquare$

## 2.13 Summary

A linear program in two variables is a picture: the feasible region is the intersection of half-planes, a convex polygon (possibly unbounded or empty), and the objective is a family of parallel level lines. The geometric method slides a level line until it last touches the region. Every LP is infeasible, unbounded, or has an optimal solution, and in the last case the optimum is unique or there is a whole segment (or more) of them.

Convexity (every segment between two feasible points stays feasible) is the property that makes all of this work, and it is why "either/or" constraints cannot be linear. A corner point is a feasible point that is not the midpoint of two others; algebraically it is a point where constraints of full rank are tight. Provided the region has a corner and an optimum exists, an optimum can be found at a corner.

For algebra, every LP is rewritten in standard form: maximize, with equality constraints, nonnegative variables and nonnegative right-hand sides. The tools are slack and surplus variables, sign changes for negative right-hand sides, substitution for nonpositive variables, and splitting of free variables. Absolute values bounded above, maximin and minimax objectives, and ratio constraints with positive denominators can also be made linear. Finally, corner points of the feasible region correspond exactly to basic feasible solutions of the standard form, which is the doorway to the simplex method.

- Feasible region of an LP: intersection of half-planes, hence convex.
- Outcomes: infeasible, unbounded, unique optimum, alternative optima.
- Optimum (when it exists and the region has a corner) is attained at a corner point.
- Standard form: $\max c^{\mathsf T}x$, $Ax = b$, $x \ge 0$, $b \ge 0$.
- Slack for "$\le$", surplus for "$\ge$", multiply by $-1$ for a negative right-hand side.
- Nonpositive: $x = -y$. Free: $x = y - w$. Minimize: maximize $-z$.
- Basic feasible solution = extreme point.

## Sources

Course materials used (MIT OpenCourseWare, 15.053 Optimization Methods in Management Science, Spring 2013, J. Orlin; course page https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/):

- Lecture 3, "Geometry and visualizations of linear programs": half-planes, graphing the feasible region, redundancy, the geometric method, infeasible and unbounded LPs, convex sets, corner and extreme points, edges and extreme rays, the idea of the simplex method, and the sensitivity preview.
- Tutorial 6, "Converting a linear program to standard form": definition of standard form, slack and surplus variables, negative right-hand sides, nonpositive and free variables, maximization versus minimization.
- Tutorial 4, "LP transformation techniques": absolute values, maximin and minimax, ratio constraints and the non-convexity argument.
- Quiz 2 study guide: the list of problem types for graphical LPs, convexity, corner points and conversion to equality form.
- Problem Set 2 (both groups) and its solutions: the graphical-method problem with redundancy, an added constraint with a parameter, and a changed objective. Exercises 3 and 5 are adapted from it.
- The lecture "The simplex method 1" and Tutorial 2, "Algebraic formulations": only the vocabulary of canonical form, basic variables, basic feasible solutions and the $n$-variable, $m$-equation convention.

All examples, numbers and proofs not attributed above (the running LP (P), Lemma 2.3, Theorem 2.4's proof, Theorem 2.8's proof, Worked examples, and Exercises) are original to this book. The passages on minimizing absolute values in the objective and on maximizing a maximum are marked as going beyond the course.

Supplementary: the extreme value theorem used in Section 2.4 is a standard result of calculus (any calculus text).
