## 11.1 An ellipse is a squished circle

How large is the region inside the ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} \le 1$? You may know the answer from geometry, but suppose you have to compute it as a double integral, or, more realistically, that you have to integrate some quantity such as a density or a temperature over that region. In $xy$-coordinates the set-up is unpleasant. For each $x$ between $-3$ and $3$ the height runs from $y = -2\sqrt{1 - x^2/9}$ to $y = 2\sqrt{1 - x^2/9}$, and the integral of a square root over that range is a trigonometric-substitution exercise you would rather avoid. Polar coordinates do not help directly either: the boundary is not a circle, so $r$ does not run between constant limits.

Lecture 18 of 18.02 starts from exactly this problem, and from the remark that an ellipse is just a circle that has been stretched by different amounts in the two directions. Undo the stretching. Put

$$
u = \frac{x}{3}, \qquad v = \frac{y}{2} .
$$

Then the condition $x^2/9 + y^2/4 \le 1$ becomes $u^2 + v^2 \le 1$: in the $uv$-plane the region is the unit disk, the nicest region there is. Two questions remain. What does the area element $dx\,dy$ become, and what does the integrand become?

Here the first question has an easy answer, because each new variable involves only one old variable. From $u = x/3$ we get $du = dx/3$, and from $v = y/2$ we get $dv = dy/2$. A tiny rectangle with sides $dx$ and $dy$ corresponds to a tiny rectangle with sides $du = dx/3$ and $dv = dy/2$, so

$$
du\,dv = \frac{1}{6}\,dx\,dy, \qquad\text{equivalently}\qquad dx\,dy = 6\,du\,dv .
$$

Areas in the $xy$-plane are six times the corresponding areas in the $uv$-plane. Therefore

$$
\text{area of the ellipse} = \iint_{x^2/9 + y^2/4 \le 1} dx\,dy = \iint_{u^2 + v^2 \le 1} 6\,du\,dv = 6 \cdot (\text{area of the unit disk}) = 6\pi .
$$

The same reasoning with semi-axes $a$ and $b$ gives $dx\,dy = ab\,du\,dv$ and area $\pi ab$, which is the lecture's version of the example.

<!-- visual:f11-1 -->

The figure shows the unit disk in the $uv$-plane, covered by a grid of small squares of side $0.25$, and its image, the ellipse, in the $xy$-plane. Each small square turns into a small rectangle of width $0.75$ and height $0.5$, and $0.75 \times 0.5 = 0.375 = 6 \times 0.0625$. Every cell is enlarged by the same factor 6, wherever it sits. Keep this picture in mind: the whole chapter is about what happens to those little cells when the change of variables is more complicated.

> **Worked example 11.1: integrating over an ellipse**
>
> Compute $\displaystyle\iint_E x^2\,dA$, where $E$ is the region $x^2/9 + y^2/4 \le 1$.
>
> *Step A, the integrand.* With $x = 3u$ and $y = 2v$, the integrand $x^2$ becomes $9u^2$.
>
> *Step B, the area element.* As computed above, $dA = dx\,dy = 6\,du\,dv$.
>
> *Step C, the region.* $E$ corresponds to the unit disk $D$: $u^2 + v^2 \le 1$.
>
> So $\displaystyle\iint_E x^2\,dA = \iint_D 9u^2 \cdot 6\,du\,dv = 54\iint_D u^2\,du\,dv$. The last integral is a polar-coordinates integral (Chapter 10): with $u = r\cos\theta$, $v = r\sin\theta$, $du\,dv = r\,dr\,d\theta$,
>
> $\displaystyle\iint_D u^2\,du\,dv = \int_0^{2\pi}\!\!\int_0^1 r^2\cos^2\theta \; r\,dr\,d\theta = \int_0^{2\pi}\cos^2\theta\,d\theta \cdot \int_0^1 r^3\,dr = \pi \cdot \frac14 = \frac{\pi}{4}$.
>
> Hence $\displaystyle\iint_E x^2\,dA = 54 \cdot \frac{\pi}{4} = \frac{27\pi}{2} \approx 42.41$.
>
> *Sanity check.* The ellipse has area $6\pi \approx 18.85$ and $x^2$ ranges from 0 to 9 on it, so the average value of $x^2$ is $\frac{27\pi/2}{6\pi} = 2.25$. That is plausible: for the unit disk the average of $u^2$ is $\frac{\pi/4}{\pi} = \frac14$, and $x^2 = 9u^2$ multiplies it by 9.

Notice the three steps, labelled A, B, C. They are the three steps that the course notes (Mattuck, *Changing Variables in Multiple Integrals*, Part 1) list for every change of variables: change the integrand, supply the new area element, and find the new limits from the region. Polar coordinates were the first instance of this recipe (Chapter 10). The rest of the chapter shows how to carry out step B when the new variables are tangled together, so that we cannot simply multiply $du$ by $dv$.

The ellipse example worked because the substitution changed $x$ and $y$ *separately*. The lecture then asks the real question: what if $u$ and $v$ each depend on both $x$ and $y$? Then $du$ alone and $dv$ alone do not describe what happens to a little rectangle, because a rectangle is not mapped to a rectangle. We need to find the "exchange rate" between $dx\,dy$ and $du\,dv$, and the lecture's phrase is apt: like the rate between two currencies, it may depend on where you exchange.

## 11.2 Linear changes of variables: the exchange rate is a determinant

### The image of the unit square

Start with the simplest tangled substitution, a linear one. Take

$$
u = x + 2y, \qquad v = x - y .
$$

Why would anybody want this? Typically because the integrand involves the combinations $x + 2y$ and $x - y$, or because the region of integration is bounded by lines on which $x + 2y$ or $x - y$ is constant. Either reason is common, and both are illustrated later in this section.

To see what the substitution does to area, follow a single square. Take the unit square $0 \le x \le 1$, $0 \le y \le 1$ in the $xy$-plane and compute where its corners go:

| corner $(x, y)$ | $u = x + 2y$ | $v = x - y$ |
|---|---|---|
| $(0, 0)$ | $0$ | $0$ |
| $(1, 0)$ | $1$ | $1$ |
| $(0, 1)$ | $2$ | $-1$ |
| $(1, 1)$ | $3$ | $0$ |

Because the formulas are linear, straight lines go to straight lines and parallel lines go to parallel lines. Moving along the bottom edge of the square means increasing $x$ with $y$ fixed; then $u$ and $v$ both increase at the constant rate 1, whichever horizontal edge we are on. Moving up a vertical edge, $u$ increases at the rate 2 and $v$ decreases at the rate 1. So the square becomes the parallelogram with corners $(0, 0)$, $(1, 1)$, $(3, 0)$, $(2, -1)$ in the $uv$-plane, spanned by the two edge vectors $\langle 1, 1\rangle$ (the image of the bottom edge) and $\langle 2, -1\rangle$ (the image of the left edge).

Chapter 2 tells us the area of that parallelogram: it is the absolute value of the $2 \times 2$ determinant of the two edge vectors,

$$
\left|\det\begin{bmatrix} 1 & 2\\ 1 & -1 \end{bmatrix}\right| = |1\cdot(-1) - 2\cdot 1| = |-3| = 3 .
$$

The square of area 1 has become a parallelogram of area 3.

### Every rectangle is scaled by the same factor

Now take any rectangle, with lower left corner $(x_0, y_0)$ and sides $\Delta x$ and $\Delta y$. Its corner $(x_0, y_0)$ goes to some point $(u_0, v_0)$. Its bottom edge is the displacement $\langle \Delta x, 0\rangle$; along it $u$ changes by $1\cdot\Delta x$ and $v$ by $1\cdot\Delta x$, so the image edge is $\langle \Delta x, \Delta x\rangle$. Its left edge is $\langle 0, \Delta y\rangle$; along it $u$ changes by $2\Delta y$ and $v$ by $-\Delta y$, so the image edge is $\langle 2\Delta y, -\Delta y\rangle$. The image is a parallelogram with area

$$
\left|\det\begin{bmatrix} \Delta x & 2\Delta y\\ \Delta x & -\Delta y \end{bmatrix}\right| = |-\Delta x\,\Delta y - 2\Delta x\,\Delta y| = 3\,\Delta x\,\Delta y .
$$

The answer does not depend on $(x_0, y_0)$ and is proportional to $\Delta x\,\Delta y$: every rectangle, large or small, anywhere in the plane, has its area multiplied by exactly 3. Since any reasonable region can be filled, as accurately as we like, by small rectangles, the area of any region is multiplied by 3 as well. In the language of area elements,

$$
du\,dv = 3\,dx\,dy, \qquad dx\,dy = \tfrac13\,du\,dv .
$$

The lecture makes the same argument for its own example, $u = 3x - 2y$, $v = x + y$, where the unit square goes to a parallelogram with edge vectors $\langle 3, 1\rangle$ and $\langle -2, 1\rangle$ and the factor is $3\cdot 1 - (-2)\cdot 1 = 5$. Auroux's advice is worth repeating: if you do not believe that the factor is independent of the rectangle, repeat the computation with a rectangle of your own choosing.

The general statement is no harder. A linear change of variables

$$
\begin{bmatrix} u\\ v \end{bmatrix} = \begin{bmatrix} a & b\\ c & d \end{bmatrix}\begin{bmatrix} x\\ y \end{bmatrix}
$$

sends the edge $\langle \Delta x, 0\rangle$ to $\langle a\,\Delta x, c\,\Delta x\rangle$ (the first column times $\Delta x$) and the edge $\langle 0, \Delta y\rangle$ to $\langle b\,\Delta y, d\,\Delta y\rangle$ (the second column times $\Delta y$), so every rectangle of area $\Delta x\,\Delta y$ goes to a parallelogram of area $|ad - bc|\,\Delta x\,\Delta y$.

> **Key idea: a linear map multiplies every area by the absolute value of its determinant**
>
> If $u = ax + by$ and $v = cx + dy$, then every region of area $A$ in the $xy$-plane corresponds to a region of area $|ad - bc|\,A$ in the $uv$-plane. In terms of area elements, $du\,dv = |ad - bc|\,dx\,dy$. As Auroux remarks in Lecture 18, this is the geometric meaning of a determinant that is easy to miss when matrices first appear: the determinant of a linear transformation measures how it scales areas.

### Why the absolute value

A determinant can be negative; an area cannot. In our example the determinant is $-3$, and the factor is 3. The sign records *orientation*. Walk around the unit square counterclockwise: $(0,0) \to (1,0) \to (1,1) \to (0,1)$. The images are $(0,0) \to (1,1) \to (3,0) \to (2,-1)$, and that walk goes around the parallelogram *clockwise*. The map has flipped the plane over, the way a mirror does. A negative determinant always means such a flip, and a positive one means the orientation is kept (Chapter 2 explains the sign through the angle from the first edge vector to the second). For integrals of area, only the size matters, so the area element always carries the absolute value. The lecture's way of saying it: if the determinant comes out as $-10$, then $du\,dv$ is still ten times $dx\,dy$.

There is one more case. If $ad - bc = 0$ the parallelogram is flat: the two columns are parallel, the whole plane is squashed onto a line (or a point), and the map cannot be undone. Such a "change of variables" is not a change of variables at all, since it loses information. A legitimate linear change of variables has $ad - bc \neq 0$.

<!-- visual:i11-1 -->

The interactive above lets you type the four entries of the matrix and watch the unit square and a grid of smaller squares go to parallelograms. The readouts show the determinant, the area of the image of the unit square, and the area of the image of a second, movable rectangle. Things to try: confirm that moving or resizing the rectangle never changes the ratio of areas; swap the two rows of the matrix and watch the determinant change sign while the area stays the same and the corner labels run the other way round; and make the second column a multiple of the first to see the parallelogram collapse.

### A complete linear example

> **Worked example 11.2: a parallelogram that becomes a rectangle**
>
> Let $R$ be the parallelogram bounded by the four lines $x + 2y = 0$, $x + 2y = 3$, $x - y = 0$ and $x - y = 1$. Compute $\displaystyle\iint_R (x + 2y)^2\,e^{x - y}\,dA$.
>
> *Choice of variables.* The boundary lines are the lines where $x + 2y$ or $x - y$ is constant, and the integrand is built from the same two combinations. So take $u = x + 2y$ and $v = x - y$, the map studied above.
>
> *Step A, integrand.* $(x + 2y)^2 e^{x - y} = u^2 e^v$.
>
> *Step B, area element.* $\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & 2\\ 1 & -1 \end{bmatrix} = -3$, so $du\,dv = 3\,dx\,dy$ and $dA = dx\,dy = \tfrac13\,du\,dv$. (The symbol on the left is the Jacobian, defined in Section 11.3; for a linear map it is just this determinant.)
>
> *Step C, region.* In the $uv$-plane the four boundary lines are $u = 0$, $u = 3$, $v = 0$, $v = 1$, so $R$ corresponds to the rectangle $0 \le u \le 3$, $0 \le v \le 1$.
>
> *Evaluate.* $\displaystyle\iint_R (x + 2y)^2 e^{x - y}\,dA = \int_0^1\!\!\int_0^3 u^2 e^v \cdot \tfrac13\,du\,dv = \tfrac13\int_0^3 u^2\,du \int_0^1 e^v\,dv = \tfrac13 \cdot 9 \cdot (e - 1) = 3(e - 1) \approx 5.155$.
>
> *Sanity checks.* Solving $u = x + 2y$, $v = x - y$ gives $y = (u - v)/3$ and $x = (u + 2v)/3$, so the corners of $R$ are $(0,0)$, $(1,1)$, $(\tfrac23, -\tfrac13)$ and $(\tfrac53, \tfrac23)$. The edge vectors from the origin are $\langle 1, 1\rangle$ and $\langle \tfrac23, -\tfrac13\rangle$, whose determinant is $-\tfrac13 - \tfrac23 = -1$; so $R$ has area 1, which is $\tfrac13$ of the area 3 of the $uv$-rectangle, as the factor $\tfrac13$ predicts. The integrand ranges from 0 to $9e \approx 24.5$ on $R$, and $3(e - 1) \approx 5.2$ is a reasonable average over a region of area 1, since $u^2$ is small on much of the region.

A word about which way the factor goes, because this is where most errors happen. The determinant we computed, $-3$, compares $du\,dv$ with $dx\,dy$: $du\,dv = 3\,dx\,dy$. The integral, however, is written with $dx\,dy$, and we need to *replace* $dx\,dy$; so we divide, $dx\,dy = \frac13\,du\,dv$. A quick check that you have not inverted the factor: compare the areas of the two regions, as we did in the sanity check.

Recitation 36 of 18.02SC (Christine Breiner) makes exactly this check on a triangle: under $u = 2x - y$, $v = 2x + y$ the triangle cut out by the $y$-axis and the lines $2x - y = 0$ and $2x + y = 2$ has area $\frac12$, its image has area 2, and the Jacobian $\det\begin{bmatrix} 2 & -1\\ 2 & 1\end{bmatrix} = 4$ agrees with the ratio of the areas. The recitation also makes the point that the change of variables simplified the region more than the integrand: in $xy$-coordinates the triangle would have to be split into two pieces.

## 11.3 Curved coordinates: the Jacobian

### Zooming in

Most useful changes of variables are not linear. Polar coordinates are not; neither are $u = xy$, $v = y/x$, which turn regions bounded by hyperbolas and lines through the origin into rectangles. For such maps the image of a little rectangle is not a parallelogram but a curvy quadrilateral, and the scaling factor varies from place to place: some parts of the plane are stretched and others are shrunk. The lecture's currency analogy fits: the exchange rate between $dx\,dy$ and $du\,dv$ depends on where you make the exchange.

The way out is the idea behind all of differential calculus: zoom in. Near a fixed point, any differentiable function looks like a linear function. In Chapter 7 this was the approximation formula

$$
\Delta u \approx u_x\,\Delta x + u_y\,\Delta y, \qquad \Delta v \approx v_x\,\Delta x + v_y\,\Delta y ,
$$

where $u_x = \partial u/\partial x$ and so on, all evaluated at the fixed point. In matrix form,

$$
\begin{bmatrix} \Delta u\\ \Delta v \end{bmatrix} \approx \begin{bmatrix} u_x & u_y\\ v_x & v_y \end{bmatrix}\begin{bmatrix} \Delta x\\ \Delta y \end{bmatrix} .
$$

So, near the point, the change of variables behaves like the linear map whose matrix holds the four partial derivatives. A small rectangle with sides $\Delta x$, $\Delta y$ at the point goes to something very close to the parallelogram spanned by $\langle u_x\,\Delta x, v_x\,\Delta x\rangle$ and $\langle u_y\,\Delta y, v_y\,\Delta y\rangle$, whose area, by Section 11.2, is $|u_x v_y - u_y v_x|\,\Delta x\,\Delta y$. The scaling factor at that point is the absolute value of the determinant of the matrix of partial derivatives.

Here is where the analogy with currency breaks down, and it is worth saying so: an exchange rate is a single number, but the local behaviour of a change of variables is a whole matrix, which also rotates, shears and possibly flips the little cells. For the purpose of integration only one number extracted from that matrix matters, its determinant.

### The definition

> **Definition (Jacobian)**
>
> Let $u = u(x, y)$ and $v = v(x, y)$ have continuous partial derivatives. The **Jacobian** of the change of variables from $(x, y)$ to $(u, v)$ is the determinant
>
> $J = \dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} u_x & u_y\\ v_x & v_y \end{bmatrix} = u_x v_y - u_y v_x$.
>
> In the other direction, if $x = x(u, v)$ and $y = y(u, v)$, the Jacobian is $\dfrac{\partial(x, y)}{\partial(u, v)} = \det\begin{bmatrix} x_u & x_v\\ y_u & y_v \end{bmatrix} = x_u y_v - x_v y_u$.

The Jacobian is named after the nineteenth-century mathematician Carl Gustav Jacob Jacobi. Several remarks on the notation, all of which the course makes:

- The symbol $\dfrac{\partial(u, v)}{\partial(x, y)}$ is *one* symbol, not a fraction of two things. Nothing called $\partial(u, v)$ exists on its own. The notation is designed to remind you of what the number does: it is the ratio of $du\,dv$ to $dx\,dy$, up to sign.
- The order of the rows is fixed by the order in the numerator: row 1 holds the derivatives of $u$, row 2 those of $v$. The order of the columns is fixed by the denominator: column 1 holds derivatives with respect to $x$, column 2 with respect to $y$. Writing the matrix the other way round (derivatives of $u$ in the first column) gives the transpose, which has the same determinant, so in practice you cannot go wrong as long as the matrix is "sensible", as Auroux puts it.
- Swapping $u$ and $v$ swaps two rows and changes the sign of $J$, but not its absolute value. The sign never matters for areas.
- The Jacobian is in general a *function*, not a constant. It depends on the point at which the partial derivatives are evaluated.

With the Jacobian, the zoom-in argument says

$$
du\,dv = \left|\frac{\partial(u, v)}{\partial(x, y)}\right| dx\,dy, \qquad dx\,dy = \left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv .
$$

The vertical bars on the outside are absolute-value bars; a determinant is also often written with vertical bars. The lecture deliberately avoids writing the two kinds of bars together, and so will we: inside the absolute value we always write the Jacobian as a quotient-like symbol or as "det".

### The change-of-variables formula

Putting steps A, B and C together gives the formula on which the rest of the chapter rests.

> **Theorem 11.1 (change of variables in a double integral)**
>
> Suppose the equations $x = x(u, v)$, $y = y(u, v)$ have continuous partial derivatives and set up a one-to-one correspondence between a region $G$ of the $uv$-plane and a region $R$ of the $xy$-plane (one-to-one at least away from the boundary), and suppose the Jacobian $\partial(x, y)/\partial(u, v)$ is nonzero inside $G$. Then for every continuous function $f$ on $R$,
>
> $\displaystyle\iint_R f(x, y)\,dx\,dy = \iint_G f\big(x(u, v), y(u, v)\big)\left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$.

The course writes the right-hand integrand as $g(u, v)$, the function obtained from $f(x, y)$ by substitution, and the formula as $\iint_R f\,dx\,dy = \iint_R g\,|\partial(x,y)/\partial(u,v)|\,du\,dv$, using the same letter $R$ for the region in both pictures. We use $G$ for the $uv$-region to keep the two pictures apart, and we do the same in examples whenever confusion is possible.

The hypotheses matter, and they are the ones a careful course states for you:

- *One-to-one.* Each point of $R$ must come from exactly one point of $G$; otherwise parts of $R$ are counted twice. (Exercise 1 gives an example.) The condition may fail on the boundary: in polar coordinates the whole edge $r = 0$ of the rectangle $0 \le r \le 1$, $0 \le \theta \le 2\pi$ goes to the single point at the origin, and the edges $\theta = 0$ and $\theta = 2\pi$ go to the same segment. Edges have zero area, so this does no harm.
- *Nonzero Jacobian.* Where the Jacobian is zero, the map squashes cells flat and cannot be undone locally. Again, zeros on the boundary (like $r = 0$ for polar coordinates) are harmless.
- *Smoothness.* Continuous partial derivatives are needed for the zoom-in argument.
- *Tame regions.* The statement is meant for bounded regions with piecewise smooth boundary, on which $f$ and the Jacobian are continuous up to the boundary. We also use the formula for infinite regions or for integrands that blow up at the boundary (Section 11.7, Exercises 8 and 13). For a positive integrand this is legitimate, because the formula holds on every bounded piece and the improper integral on each side is the limit over such pieces; the two sides are then either both finite and equal or both infinite. The text does not prove this extension, and in each such example we check the answer independently.

> **Worked example 11.3: a Jacobian that changes from point to point**
>
> Consider $x = u^2 - v^2$, $y = 2uv$, on the region $u > 0$ of the $uv$-plane. Compute the Jacobian, the scaling factor at $(u, v) = (1, \tfrac12)$, and check it against the actual area of the image of a small square.
>
> *The Jacobian.* $x_u = 2u$, $x_v = -2v$, $y_u = 2v$, $y_v = 2u$, so $\dfrac{\partial(x, y)}{\partial(u, v)} = (2u)(2u) - (-2v)(2v) = 4u^2 + 4v^2 = 4(u^2 + v^2)$. It is positive everywhere except at the origin, and it grows with the distance from the origin: this map stretches far-away cells much more than nearby ones.
>
> *At the point.* At $(1, \tfrac12)$ the Jacobian is $4(1 + \tfrac14) = 5$. The point itself goes to $(x, y) = (1 - \tfrac14, 1) = (\tfrac34, 1)$. So a tiny square of area $h^2$ centred at $(1, \tfrac12)$ should go to a region of area about $5h^2$ centred near $(\tfrac34, 1)$.
>
> *Check with $h = 0.1$.* The square $0.95 \le u \le 1.05$, $0.45 \le v \le 0.55$ goes to a curvy quadrilateral. Its exact area can be found by tracing its boundary numerically (the surveyor's formula of Chapter 2, applied to a polygon with many boundary points); the result is $0.0500667$. The prediction $5h^2 = 0.05$ is off by $0.13\%$. With $h = 0.05$ the exact area is $0.0125042$ against the prediction $0.0125$, an error of $0.03\%$: halving $h$ divides the relative error by four.

The last line is typical. The zoom-in approximation of a single cell gets better as the cell gets smaller, and in this example the relative error is proportional to $h^2$. Section 11.4 shows why the approximation is good enough to give exact integrals, and the interactive at the end of that section lets you run this experiment for several maps.

## 11.4 Why the formula is true: the area of a grid cell

The zoom-in argument of Section 11.3 went from $(x, y)$ to $(u, v)$. The course notes (Mattuck, Part 2) derive the formula in the direction in which it is used in Theorem 11.1, starting from the equations $x = x(u, v)$, $y = y(u, v)$, and with a picture drawn entirely in the $xy$-plane. That derivation is the one to know, because it explains where every symbol in $\left|\partial(x, y)/\partial(u, v)\right| du\,dv$ comes from.

### The grid of the new coordinates

For polar coordinates (Chapter 10) we found $dA = r\,dr\,d\theta$ by drawing the curves $r = \text{constant}$ (circles) and $\theta = \text{constant}$ (rays) and measuring one small cell of the resulting grid. We do the same for general coordinates $u$, $v$. In the $xy$-plane draw the **grid curves** (the contour curves of the coordinate functions)

$$
u(x, y) = u_0, \quad u(x, y) = u_0 + \Delta u, \quad v(x, y) = v_0, \quad v(x, y) = v_0 + \Delta v .
$$

Four such curves enclose a small curvilinear quadrilateral. Call its area $\Delta A$, and call its corners $P$, $Q$, $R$, $S$ (following the course notes; this corner $R$ has nothing to do with the region $R$ of Theorem 11.1), where in $uv$-coordinates

$$
P : (u_0, v_0), \qquad Q : (u_0 + \Delta u, v_0), \qquad R : (u_0, v_0 + \Delta v), \qquad S : (u_0 + \Delta u, v_0 + \Delta v) .
$$

When the grid curves are close together, the pieces of them that bound the cell are nearly straight and nearly parallel in pairs, so the cell is nearly a parallelogram with sides $PQ$ and $PR$. Using the cross product of Chapter 2 for the area of a parallelogram,

$$
\Delta A \approx \text{area of the parallelogram with sides } \overrightarrow{PQ},\ \overrightarrow{PR} = \left|\overrightarrow{PQ} \times \overrightarrow{PR}\right| .
$$

<!-- visual:f11-2 -->

The figure shows such a cell for the map $x = u^2 - v^2$, $y = 2uv$ of Worked example 11.3, with $u$ between $1$ and $1.2$ and $v$ between $0.5$ and $0.7$. The curved cell is shaded; the two arrows from $P$ are the approximations of $\overrightarrow{PQ}$ and $\overrightarrow{PR}$ computed below, and the dashed parallelogram they span is the approximation of the cell. Notice that the cell is noticeably larger than the parallelogram at this size; the point of the argument is that the mismatch becomes negligible, relative to the cell's area, as $\Delta u$ and $\Delta v$ shrink.

### The edges of the cell

To use the cross product we need the vectors $\overrightarrow{PQ}$ and $\overrightarrow{PR}$ in $\mathbf{i}$, $\mathbf{j}$ components, that is, in terms of changes in $x$ and $y$. Going from $P$ to $Q$ we hold $v = v_0$ fixed and increase $u$ from $u_0$ to $u_0 + \Delta u$. So

$$
\overrightarrow{PQ} = \Delta x\,\mathbf{i} + \Delta y\,\mathbf{j}, \qquad\text{where } \Delta x \approx \left(\frac{\partial x}{\partial u}\right)_0 \Delta u, \quad \Delta y \approx \left(\frac{\partial y}{\partial u}\right)_0 \Delta u ,
$$

by the definition of the partial derivative (the subscript 0 means "evaluated at $P$"). Going from $P$ to $R$ we hold $u$ fixed and increase $v$ by $\Delta v$, so in the same way

$$
\overrightarrow{PQ} \approx x_u\,\Delta u\,\mathbf{i} + y_u\,\Delta u\,\mathbf{j}, \qquad \overrightarrow{PR} \approx x_v\,\Delta v\,\mathbf{i} + y_v\,\Delta v\,\mathbf{j} ,
$$

with all partial derivatives evaluated at $P$.

### From the cross product to the Jacobian

Both vectors lie in the $xy$-plane, so their cross product points along $\mathbf{k}$, and its $\mathbf{k}$-component is the $2\times2$ determinant of their components (Chapter 2):

$$
\begin{aligned}
\mathbf{k}\text{-component of } \overrightarrow{PQ} \times \overrightarrow{PR}
&\approx \det\begin{bmatrix} x_u\,\Delta u & y_u\,\Delta u\\ x_v\,\Delta v & y_v\,\Delta v \end{bmatrix}\\
&= \det\begin{bmatrix} x_u\,\Delta u & x_v\,\Delta v\\ y_u\,\Delta u & y_v\,\Delta v \end{bmatrix}\\
&= \det\begin{bmatrix} x_u & x_v\\ y_u & y_v \end{bmatrix} \Delta u\,\Delta v
= \frac{\partial(x, y)}{\partial(u, v)}\,\Delta u\,\Delta v .
\end{aligned}
$$

Each step is legal for a reason worth naming. The second line is the transpose of the first, and transposing does not change a determinant: both equal $x_u y_v\,\Delta u\,\Delta v - y_u x_v\,\Delta u\,\Delta v$. The third line factors $\Delta u$ out of the first column and $\Delta v$ out of the second, which is allowed because multiplying one column of a determinant by a number multiplies the determinant by that number. Taking absolute values,

$$
\Delta A \approx \left|\frac{\partial(x, y)}{\partial(u, v)}\right|_0 \Delta u\,\Delta v .
$$

Passing to the limit as $\Delta u, \Delta v \to 0$ and dropping the subscript 0 (so that $P$ may be any point) gives the area element of the $uv$-system,

$$
dA = \left|\frac{\partial(x, y)}{\partial(u, v)}\right| du\,dv .
$$

> **Worked example 11.4: the derivation on a cell you can measure exactly**
>
> Check the cell approximation for polar coordinates, $x = r\cos\theta$, $y = r\sin\theta$ (so $u = r$, $v = \theta$), on the cell $2 \le r \le 2.1$, $0 \le \theta \le 0.1$.
>
> *Exact area.* The cell is a piece of an annulus: a sector of radius $2.1$ minus a sector of radius $2$, both of angle $0.1$. A sector of radius $\rho$ and angle $\alpha$ has area $\tfrac12\rho^2\alpha$, so $\Delta A = \tfrac12(2.1^2 - 2^2)(0.1) = \tfrac12(0.41)(0.1) = 0.0205$.
>
> *The Jacobian.* $x_r = \cos\theta$, $x_\theta = -r\sin\theta$, $y_r = \sin\theta$, $y_\theta = r\cos\theta$, so $\dfrac{\partial(x, y)}{\partial(r, \theta)} = r\cos^2\theta + r\sin^2\theta = r$.
>
> *The approximation at the corner $P = (2, 0)$.* $|J|_P\,\Delta r\,\Delta\theta = 2 \times 0.1 \times 0.1 = 0.02$. The relative error is $0.0005/0.0205 \approx 2.4\%$. With the cell $2 \le r \le 2.01$, $0 \le \theta \le 0.01$ the exact area is $\tfrac12(2.01^2 - 4)(0.01) = 0.00020050$ and the approximation is $0.0002$, a relative error of $0.25\%$: ten times smaller cell side, ten times smaller relative error.
>
> *A bonus.* If $J$ is evaluated at the midpoint $r = 2.05$ instead of at the corner, the approximation is $2.05 \times 0.01 = 0.0205$, which is exact. That is special to polar coordinates, where $J = r$ is linear in $r$, but it shows that the choice of the evaluation point inside a cell does not matter in the limit.

### From cells to integrals (supplementary)

Why do approximations of cells, each slightly wrong, add up to an *exact* integral? The course states the formula after passing to the limit; here is the reason in outline. Divide the $uv$-region $G$ into small rectangles of sides $\Delta u$, $\Delta v$. Their images divide $R$ into small curvilinear cells of areas $\Delta A_{ij}$. The double integral of $f$ over $R$ is the limit of sums

$$
\sum_{i, j} f(P_{ij})\,\Delta A_{ij} ,
$$

where $P_{ij}$ is a corner of the cell (Chapter 10 explains why such a sum, over any fine subdivision, approximates the integral). Replace each $\Delta A_{ij}$ by $|J(u_i, v_j)|\,\Delta u\,\Delta v$. The sum becomes

$$
\sum_{i, j} f\big(x(u_i, v_j), y(u_i, v_j)\big)\,|J(u_i, v_j)|\,\Delta u\,\Delta v ,
$$

which is a Riemann sum for $\iint_G f\,|J|\,du\,dv$. What is the total cost of the replacement? A careful analysis (beyond this course) shows that, because the partial derivatives are continuous on a closed bounded region, the error in each cell is at most $\varepsilon\,\Delta u\,\Delta v$, with one number $\varepsilon$ that works for all cells and tends to 0 as the grid is refined. The total error is then at most $\varepsilon$ times the sum of all the $\Delta u\,\Delta v$, which is $\varepsilon$ times the area of $G$, and that tends to 0. The individual errors are small *relative to the cells*, and there are only as many cells as it takes to cover $G$; that is why they cannot accumulate. Worked examples 11.3 and 11.4 showed this relative error shrinking numerically.

### The Jacobian microscope

<!-- visual:i11-2 -->

The interactive puts a small square of side $h$, centred at a point $(u_0, v_0)$ that you drag, under one of three maps: the map $x = u^2 - v^2$, $y = 2uv$; polar coordinates; and $x = ue^v$, $y = ue^{-v}$. It draws the exact image of the square (a curved quadrilateral) and the parallelogram predicted by the partial derivatives at the centre, and it reports the exact area, the predicted area $|J|h^2$ and their ratio. The default state is the map $x = u^2 - v^2$, $y = 2uv$ at $(1, 0.5)$ with $h = 0.2$: exact area $0.20107$, predicted area $0.2$, ratio $1.0053$. Shrink $h$ and watch the ratio approach 1; move the point and watch $|J|$ change. For the third map the Jacobian is $-2u$, negative for $u > 0$: the readout shows the sign, and the picture shows that the image square is traversed the "wrong" way round, while the area uses $|J|$.

## 11.5 Two Jacobians, each the reciprocal of the other

### The theorem

A change of variables can be described in two directions:

$$
u = u(x, y),\quad v = v(x, y) \qquad\text{and}\qquad x = x(u, v),\quad y = y(u, v),
$$

and each direction has its own Jacobian. Theorem 11.1 uses $\partial(x, y)/\partial(u, v)$, which needs the *inverse* equations $x = x(u, v)$, $y = y(u, v)$. Unfortunately, the equations a problem gives you, or the ones suggested by the shape of the region, are usually the direct ones $u = u(x, y)$, $v = v(x, y)$. Solving them for $x$ and $y$ can be awkward or impossible in closed form. The way out is that the two Jacobians are reciprocals.

> **Theorem 11.2 (the Jacobian of the inverse)**
>
> If the equations $u = u(x, y)$, $v = v(x, y)$ and $x = x(u, v)$, $y = y(u, v)$ describe the same one-to-one change of variables (each pair solves the other), with continuous partial derivatives, then at corresponding points
>
> $\dfrac{\partial(x, y)}{\partial(u, v)} \cdot \dfrac{\partial(u, v)}{\partial(x, y)} = 1$.

**Proof.** The course leaves this proof as an exercise (Supplementary Problem 3D-9), with the hint to use the chain rule and the product rule for determinants. Here it is. Substituting the direct equations into the inverse ones gives back the starting point:

$$
x = x\big(u(x, y), v(x, y)\big), \qquad y = y\big(u(x, y), v(x, y)\big)
$$

for every $(x, y)$. Differentiate the first identity with respect to $x$ and with respect to $y$, using the chain rule of Chapter 7 (the left side is $x$, whose partial derivatives are 1 and 0):

$$
1 = x_u\,u_x + x_v\,v_x, \qquad 0 = x_u\,u_y + x_v\,v_y .
$$

Do the same with the second identity:

$$
0 = y_u\,u_x + y_v\,v_x, \qquad 1 = y_u\,u_y + y_v\,v_y .
$$

These four equations say precisely that the product of the two matrices of partial derivatives is the identity matrix:

$$
\begin{bmatrix} x_u & x_v\\ y_u & y_v \end{bmatrix}\begin{bmatrix} u_x & u_y\\ v_x & v_y \end{bmatrix} = \begin{bmatrix} x_u u_x + x_v v_x & x_u u_y + x_v v_y\\ y_u u_x + y_v v_x & y_u u_y + y_v v_y \end{bmatrix} = \begin{bmatrix} 1 & 0\\ 0 & 1 \end{bmatrix} .
$$

Now use the product rule for determinants, $\det(AB) = \det A\,\det B$. For $2\times2$ matrices it can be checked by expanding: with $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$ and $B = \begin{bmatrix} p & q\\ r & s\end{bmatrix}$,

$$
\begin{aligned}
\det(AB) &= (ap + br)(cq + ds) - (aq + bs)(cp + dr)\\
&= apcq + apds + brcq + brds - aqcp - aqdr - bscp - bsdr\\
&= ad(ps - qr) - bc(ps - qr) = (ad - bc)(ps - qr) = \det A\,\det B ,
\end{aligned}
$$

because $apcq - aqcp = 0$ and $brds - bsdr = 0$. Taking determinants of both sides of the matrix identity gives $\dfrac{\partial(x, y)}{\partial(u, v)}\cdot\dfrac{\partial(u, v)}{\partial(x, y)} = \det I = 1$. ∎

The lecture explains the same fact without symbols: one matrix of partial derivatives tells you how $(\Delta u, \Delta v)$ responds to $(\Delta x, \Delta y)$, the other tells you the reverse, so they are inverse matrices, and the determinant of an inverse matrix is the reciprocal of the determinant. Geometrically: if the map from $(x, y)$ to $(u, v)$ multiplies small areas near a point by 5, the inverse map must divide them by 5 near the image point.

> **Key idea: compute whichever Jacobian is easier**
>
> $\left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| = \dfrac{1}{\left|\partial(u, v)/\partial(x, y)\right|}$. If you know $u$ and $v$ as functions of $x$ and $y$, compute $\partial(u, v)/\partial(x, y)$ and take its reciprocal. The catch: the reciprocal comes out in terms of $x$ and $y$, and the integral needs it in terms of $u$ and $v$. Sometimes it can be rewritten in $u$, $v$ without solving for $x$ and $y$ ("sometimes one gets lucky", in Mattuck's words); sometimes it cannot.

### A first check: polar coordinates both ways

In polar coordinates we know $\partial(x, y)/\partial(r, \theta) = r$. The theorem predicts $\partial(r, \theta)/\partial(x, y) = 1/r$. Let us confirm it directly, as the course's problems for Session 54 ask. With $r = \sqrt{x^2 + y^2}$ and $\theta = \tan^{-1}(y/x)$ (valid for $x > 0$; other quadrants differ by a constant, which does not affect derivatives):

$$
r_x = \frac{x}{\sqrt{x^2 + y^2}} = \frac{x}{r}, \qquad r_y = \frac{y}{r}, \qquad
\theta_x = \frac{-y/x^2}{1 + y^2/x^2} = \frac{-y}{x^2 + y^2} = -\frac{y}{r^2}, \qquad \theta_y = \frac{1/x}{1 + y^2/x^2} = \frac{x}{r^2} .
$$

So

$$
\frac{\partial(r, \theta)}{\partial(x, y)} = \det\begin{bmatrix} x/r & y/r\\ -y/r^2 & x/r^2 \end{bmatrix} = \frac{x^2}{r^3} + \frac{y^2}{r^3} = \frac{r^2}{r^3} = \frac{1}{r} ,
$$

as predicted. Numerically, at $(x, y) = (3, 4)$, where $r = 5$: the matrix is $\begin{bmatrix} 0.6 & 0.8\\ -0.16 & 0.12 \end{bmatrix}$, with determinant $0.072 + 0.128 = 0.2 = 1/5$. In area-element form: $dr\,d\theta = \frac1r\,dx\,dy$, the reverse of $dx\,dy = r\,dr\,d\theta$. The lecture's comment is that the conversion ratio "works both ways".

> **Worked example 11.5: hyperbolas and rays, without solving for x and y**
>
> Let $R$ be the region in the first quadrant bounded by the hyperbolas $x^2 - y^2 = 1$ and $x^2 - y^2 = 9$ and the lines $y = 0$ and $y = x/3$. Evaluate $\displaystyle\iint_R \frac{y}{x}\,dA$.
>
> *Choice of variables.* The boundaries are contour curves of $x^2 - y^2$ and of $y/x$, and the integrand is $y/x$. So take $u = x^2 - y^2$ and $v = y/x$. The region becomes the rectangle $G$: $1 \le u \le 9$, $0 \le v \le \tfrac13$.
>
> *Step B through the reciprocal.* Solving for $x$ and $y$ is possible but unpleasant. Instead compute $\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 2x & -2y\\ -y/x^2 & 1/x \end{bmatrix} = \dfrac{2x}{x} - \dfrac{2y^2}{x^2} = 2 - 2v^2$. Here we are lucky: the result is already a function of $v$. By Theorem 11.2, $\dfrac{\partial(x, y)}{\partial(u, v)} = \dfrac{1}{2(1 - v^2)}$, which is positive on $G$ (since $v \le \tfrac13$), so no absolute value is needed.
>
> *Step A.* The integrand $y/x$ is simply $v$.
>
> *Evaluate.* $\displaystyle\iint_R \frac{y}{x}\,dA = \int_0^{1/3}\!\!\int_1^9 \frac{v}{2(1 - v^2)}\,du\,dv = 8\int_0^{1/3}\frac{v}{2(1 - v^2)}\,dv = 4\Big[-\tfrac12\ln(1 - v^2)\Big]_0^{1/3} = -2\ln\tfrac89 = 2\ln\tfrac98 \approx 0.2356$.
>
> (The antiderivative: with $w = 1 - v^2$, $dw = -2v\,dv$, so $\int \frac{v}{1 - v^2}\,dv = -\tfrac12\ln(1 - v^2)$.)
>
> *Sanity check.* The answer is positive, as it must be for a positive integrand. The area of $R$ is $\displaystyle\int_0^{1/3}\!\!\int_1^9 \frac{du\,dv}{2(1 - v^2)} = 4\int_0^{1/3}\frac{dv}{1 - v^2} = 2\ln\frac{1 + 1/3}{1 - 1/3} = 2\ln 2 \approx 1.386$, using $\int_0^c \frac{dv}{1 - v^2} = \tfrac12\ln\frac{1 + c}{1 - c}$. So the average of $y/x$ over $R$ is $0.2356/1.386 \approx 0.17$, comfortably between the extreme values 0 and $\tfrac13$.

This example is modelled on Mattuck's Example 3 (which uses the hyperbolas $x^2 - y^2 = 1, 4$ and the line $y = x/2$, with answer $-\tfrac34\ln\tfrac34$). It shows the whole point of Theorem 11.2: we never solved for $x$ and $y$.

## 11.6 Polar coordinates as a change of variables

Polar coordinates were the first change of variables of the course, and Chapter 10 found the area element $r\,dr\,d\theta$ from a picture of a small piece of an annulus. Theorem 11.1 gives a second derivation, the one the lecture calls "another way to justify" polar integration. With $x = r\cos\theta$, $y = r\sin\theta$ we computed in Worked example 11.4 that

$$
\frac{\partial(x, y)}{\partial(r, \theta)} = \det\begin{bmatrix} \cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta \end{bmatrix} = r\cos^2\theta + r\sin^2\theta = r ,
$$

so $dx\,dy = |r|\,dr\,d\theta = r\,dr\,d\theta$. The absolute value can be dropped because, by convention, $r \ge 0$ in integration problems; the equation $r = \sqrt{x^2 + y^2}$ already implies it.

<!-- visual:f11-3 -->

The figure takes the lecture's suggestion seriously and draws $r$ and $\theta$ as if they were Cartesian coordinates. On the left is the $r\theta$-plane, with the rectangle $0 \le r \le 2$, $0 \le \theta \le \pi/2$ divided into eight cells of size $0.5 \times \pi/4$. On the right is its image, the quarter disk of radius 2, divided into the corresponding annular pieces. All eight cells on the left have the same area, $0.5 \times \pi/4 \approx 0.393$; on the right their areas are $\tfrac12(r_2^2 - r_1^2)\tfrac{\pi}{4}$, namely $0.098$, $0.295$, $0.491$ and $0.687$ for the four rings (each appearing twice), growing in proportion to the distance from the origin, as $|J| = r$ predicts. The left edge $r = 0$ of the rectangle, a segment of length $\pi/2$, collapses to the single point at the origin. The lecture points out the same phenomenon for a different map: "It's not always one point is one point." Such a collapse on an edge is harmless, because edges have no area; the Jacobian $r$ is zero exactly there.

In the reverse direction, $dr\,d\theta = \frac1r\,dx\,dy$ (Section 11.5). Auroux mentions that this direction is rarely used, since we usually start in $xy$-coordinates and switch to polar, but that the relation holds either way, with $r$ replaced by $\sqrt{x^2 + y^2}$ when needed.

## 11.7 The integral of e to the minus x squared

Some changes of variables are worth learning for a single spectacular result. Recitation 37 of 18.02SC uses polar coordinates to evaluate

$$
I = \int_{-\infty}^{\infty} e^{-x^2}\,dx ,
$$

an integral that Breiner points out you will see a great deal of in probability. The function $e^{-x^2}$ has no antiderivative that can be written with elementary functions (this is a theorem of nineteenth-century analysis, beyond this course), so the usual one-variable method fails. The trick is to make the problem harder, two-dimensional, in a way that makes it easier.

### Squaring the integral

Write $I$ twice, once with the letter $x$ and once with $y$ (the name of an integration variable does not matter):

$$
I^2 = \left(\int_{-\infty}^{\infty} e^{-x^2}\,dx\right)\left(\int_{-\infty}^{\infty} e^{-y^2}\,dy\right) .
$$

Now read the double integral of $e^{-x^2 - y^2} = e^{-x^2}e^{-y^2}$ over the whole plane as an iterated integral:

$$
\int_{-\infty}^{\infty}\!\int_{-\infty}^{\infty} e^{-x^2}e^{-y^2}\,dx\,dy = \int_{-\infty}^{\infty} e^{-y^2}\left(\int_{-\infty}^{\infty} e^{-x^2}\,dx\right) dy = \int_{-\infty}^{\infty} e^{-y^2}\,I\,dy = I\cdot I = I^2 .
$$

The first equality moves $e^{-y^2}$ out of the inner integral, which is legal because it is a constant as far as the $x$-integration is concerned. The second recognises the inner integral as $I$, which is then a constant for the $y$-integration. So

$$
I^2 = \iint_{\mathbb{R}^2} e^{-(x^2 + y^2)}\,dA .
$$

### Switching to polar coordinates

The whole plane is described in polar coordinates by $0 \le r < \infty$, $0 \le \theta \le 2\pi$; the integrand is $e^{-r^2}$; and $dA = r\,dr\,d\theta$. Integrating first in $\theta$ (nothing depends on $\theta$, so this gives a factor $2\pi$):

$$
I^2 = \int_0^{\infty}\!\!\int_0^{2\pi} e^{-r^2}\,r\,d\theta\,dr = 2\pi\int_0^{\infty} e^{-r^2}\,r\,dr = 2\pi\Big[-\tfrac12 e^{-r^2}\Big]_0^{\infty} = 2\pi\left(0 + \tfrac12\right) = \pi .
$$

The antiderivative is checked by differentiating: $\frac{d}{dr}\left(-\tfrac12 e^{-r^2}\right) = -\tfrac12 \cdot (-2r)e^{-r^2} = re^{-r^2}$. As Breiner emphasises, the extra factor $r$ supplied by the Jacobian is exactly what makes the integral elementary; without it we would be back to $\int e^{-r^2}\,dr$. Since $I > 0$,

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi} \approx 1.7725 .
$$

> **Warning: improper integrals need a limit argument**
>
> Both $I$ and $I^2$ are improper integrals over infinite regions, and the computation above treats them as if they were ordinary integrals. *Beyond the course*, here is how to make it watertight. Let $S_a$ be the square $[-a, a] \times [-a, a]$, $D_a$ the disk of radius $a$, and $I_a = \int_{-a}^{a} e^{-x^2}\,dx$. The argument above, on the square, gives $I_a^2 = \iint_{S_a} e^{-(x^2 + y^2)}\,dA$. Since $D_a \subset S_a \subset D_{a\sqrt2}$ and the integrand is positive, $\iint_{D_a} \le I_a^2 \le \iint_{D_{a\sqrt2}}$, and the polar computation on a disk of radius $\rho$ gives $\pi(1 - e^{-\rho^2})$. So $\pi(1 - e^{-a^2}) \le I_a^2 \le \pi(1 - e^{-2a^2})$, and both bounds tend to $\pi$ as $a \to \infty$. For $a = 2$: $3.0841 \le I_2^2 \le 3.1405$, and indeed $I_2^2 \approx 3.1123$.

### The normal distribution

*Beyond the course:* the bell curve of statistics, the standard normal density, is $\varphi(t) = \frac{1}{\sqrt{2\pi}}e^{-t^2/2}$. The factor $\frac{1}{\sqrt{2\pi}}$ is there to make the total probability 1, and the computation above is why it is the right factor: substituting $t = \sqrt2\,x$, $dt = \sqrt2\,dx$,

$$
\int_{-\infty}^{\infty} e^{-t^2/2}\,dt = \sqrt2\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt2\,\sqrt\pi = \sqrt{2\pi} .
$$

Exercise 16 uses the same idea in two dimensions, combining a scaling with polar coordinates.

## 11.8 Putting in the limits

Of the three steps A, B, C, the Jacobian takes care of B, and step A (rewriting the integrand) is substitution. Step C, finding the limits of integration in the new variables, is usually the hardest, and the lecture says so frankly: in its main example "that's the hardest part".

### Choose coordinates whose grid fits the region

The easiest case is the one we have met so far: the boundary of $R$ consists of contour curves of $u$ and of $v$. Then every boundary piece has an equation $u = \text{constant}$ or $v = \text{constant}$, the region in the $uv$-plane is a rectangle, and all limits are constants. Worked examples 11.2 and 11.5 were of this kind, and so is Mattuck's Example 2 (the square $|x + y| \le 1$, $|x - y| \le 1$ under $u = x + y$, $v = x - y$). This suggests the main strategy for *choosing* a change of variables: look at the equations of the boundary curves, rewrite them so that each says "some expression = constant", and take those expressions as $u$ and $v$.

For example, the region bounded by $y = x^2$, $y = 2x^2$, $y = 1/x$ and $y = 2/x$, from the course's problems for Session 55, looks hopeless at first. Rewritten as $y/x^2 = 1$, $y/x^2 = 2$, $xy = 1$, $xy = 2$, it suggests $u = xy$ and $v = y/x^2$, which turn it into the square $1 \le u \le 2$, $1 \le v \le 2$. Exercise 11 asks you to carry this out for a similar region.

### When a boundary is not a contour curve: two methods

If some boundary curve is not a contour curve, perhaps a different change of variables would serve better. If not, you must find the $uv$-equation of that boundary curve. The course notes give two methods.

- **Method 1.** Eliminate $x$ and $y$ from the three simultaneous equations $u = u(x, y)$, $v = v(x, y)$ and the $xy$-equation of the boundary curve. What remains is a relation between $u$ and $v$: the $uv$-equation of the curve.
- **Method 2.** Solve for $x$ and $y$ in terms of $u$ and $v$, and substitute $x = x(u, v)$, $y = y(u, v)$ into the $xy$-equation of the curve.

Method 1 works even when you cannot solve for $x$ and $y$, but needs a separate small calculation for each curve; Method 2 needs the inverse equations once and then works mechanically.

> **Worked example 11.6: a triangle that is not a rectangle in either picture**
>
> Let $T$ be the triangle with corners $(0, 0)$, $(1, 0)$ and $(0, 2)$. Compute $\displaystyle\iint_T (x + y)\,dA$ with the change of variables $u = x + y$, $v = x - y$, in both orders of integration.
>
> *Steps A and B.* The integrand is $u$. The Jacobian is $\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & 1\\ 1 & -1 \end{bmatrix} = -2$, so $dA = \tfrac12\,du\,dv$.
>
> *Step C, the boundary curves.* The three sides of $T$ lie on $y = 0$, $x = 0$ and $2x + y = 2$.
>
> - On $y = 0$: $u = x$ and $v = x$, so $v = u$ (Method 1, by elimination).
> - On $x = 0$: $u = y$ and $v = -y$, so $v = -u$.
> - On $2x + y = 2$, by Method 2: solving gives $x = \tfrac12(u + v)$, $y = \tfrac12(u - v)$, so $2x + y = (u + v) + \tfrac12(u - v) = \tfrac12(3u + v)$, and the side is $3u + v = 4$.
>
> The corners go to $(0, 0)$, $(1, 1)$ and $(2, -2)$, so the $uv$-region $G$ is the triangle with those corners. Its area is $\tfrac12|1\cdot(-2) - 1\cdot 2| = 2$, twice the area 1 of $T$, consistent with $dA = \tfrac12\,du\,dv$.
>
> *Order $dv\,du$.* Hold $u$ fixed and let $v$ increase. The vertical line enters $G$ through the side $v = -u$ and leaves through $v = u$ if $0 \le u \le 1$, but through $3u + v = 4$, that is $v = 4 - 3u$, if $1 \le u \le 2$. So the integral splits:
>
> $\displaystyle\int_0^1\!\!\int_{-u}^{u} \frac{u}{2}\,dv\,du + \int_1^2\!\!\int_{-u}^{4 - 3u} \frac{u}{2}\,dv\,du = \int_0^1 u^2\,du + \int_1^2 (2u - u^2)\,du = \frac13 + \left(3 - \frac73\right) = \frac13 + \frac23 = 1$.
>
> *Order $du\,dv$.* Hold $v$ fixed and let $u$ increase. The line enters through $u = v$ if $0 \le v \le 1$ and through $u = -v$ if $-2 \le v \le 0$, and always leaves through $u = (4 - v)/3$. Again two pieces; their sum is
>
> $\displaystyle\frac14\int_{-2}^{1}\frac{(4 - v)^2}{9}\,dv - \frac14\left(\int_0^1 v^2\,dv + \int_{-2}^0 v^2\,dv\right) = \frac14\cdot\frac{216 - 27}{27} - \frac14\cdot 3 = \frac74 - \frac34 = 1$.
>
> *Direct check in $xy$.* $\displaystyle\int_0^1\!\!\int_0^{2 - 2x} (x + y)\,dy\,dx = \int_0^1 \left[x(2 - 2x) + \tfrac12(2 - 2x)^2\right] dx = \int_0^1 (2 - 2x)\,dx = 1$.

This example is honest about something the textbook examples tend to hide: a change of variables is only worth it if it simplifies something. Here it simplified nothing (the direct computation is the shortest), but it shows every mechanism of step C in a small space. In real problems the same mechanisms are applied to regions that are bad in $xy$-coordinates and good in $uv$-coordinates.

### Two ways to see the limits: slicing in the old picture, or drawing the new one

For the order $du\,dv$ the recipe in the notes is: (1) hold $v$ fixed and let $u$ increase; this traces a curve (in the $uv$-picture a horizontal line; in the $xy$-picture the contour curve $v = \text{constant}$); (2) integrate in $u$ from where that curve enters the region to where it leaves; (3) integrate in $v$ from the lowest to the highest value of $v$ for which the curve meets the region. The lecture shows that this can be done in either picture, and that both are worth having.

> **Worked example 11.7: a deliberately strange substitution**
>
> Compute $\displaystyle\int_0^2\!\!\int_0^1 x^3 y\,dx\,dy$ by the change of variables $u = x$, $v = xy$.
>
> (This imitates the lecture's "very silly example", $\int_0^1\int_0^1 x^2 y\,dx\,dy$ with the same substitution. The direct computation is trivial: $\int_0^1 x^3\,dx \cdot \int_0^2 y\,dy = \tfrac14 \cdot 2 = \tfrac12$. The point is to practise every step on a case where we know the answer.)
>
> *Step B.* $\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & 0\\ y & x \end{bmatrix} = x$, so $du\,dv = |x|\,dx\,dy = x\,dx\,dy$ (since $x \ge 0$ on the region) and $dx\,dy = \dfrac{du\,dv}{x} = \dfrac{du\,dv}{u}$.
>
> *Step A.* $x^3 y = x^2\cdot xy = u^2 v$. Together with step B the integrand becomes $u^2 v \cdot \dfrac1u = uv$.
>
> *Step C, slicing in the $xy$-picture.* Integrate first in $u$, holding $v$ fixed. In the $xy$-plane, $v = xy = \text{constant}$ is the hyperbola $y = v/x$, and moving along it with $u = x$ increasing, we enter the rectangle $0 \le x \le 1$, $0 \le y \le 2$ through its top edge $y = 2$ and leave through its right edge $x = 1$. On the top edge $y = v/u = 2$, so $u = v/2$; on the right edge $u = 1$. The hyperbolas that meet the rectangle run from $v = 0$ (the axes) to $v = 2$ (the one through the corner $(1, 2)$). So
>
> $\displaystyle\int_0^2\!\!\int_{v/2}^{1} uv\,du\,dv = \int_0^2 v\cdot\frac{1 - v^2/4}{2}\,dv = \frac12\left[\frac{v^2}{2} - \frac{v^4}{16}\right]_0^2 = \frac12(2 - 1) = \frac12$.
>
> *Step C, drawing the $uv$-picture.* The right edge $x = 1$ becomes $u = 1$; the top edge $y = 2$ becomes $v = 2u$; the bottom edge $y = 0$ becomes $v = 0$; and the left edge $x = 0$ becomes the single point $u = v = 0$. So the rectangle becomes the triangle with corners $(0, 0)$, $(1, 0)$, $(1, 2)$, and for each $v$ between 0 and 2, $u$ runs from the slanted side $u = v/2$ to $u = 1$: the same limits.

<!-- visual:f11-4 -->

The figure shows both pictures side by side. On the left, the rectangle $0 \le x \le 1$, $0 \le y \le 2$ with several hyperbolas $xy = v$ for $v = 0.25, 0.5, \ldots$, each entering through the top edge and leaving through the right edge. On the right, the triangle in the $uv$-plane, with the same slices as horizontal segments. The thick left edge of the rectangle and the corner it collapses to are marked: the whole segment $x = 0$, $0 \le y \le 2$ goes to the single point $(0, 0)$, because the Jacobian $x$ vanishes there. The lecture's verdict on the two methods is that it depends on the problem; try the slicing in the original picture first, and if that is confusing, draw the new picture.

### Infinite regions and a corner found by algebra

Recitation 38 and Mattuck's Example 5 push the method to an infinite region: the part of the first quadrant under $y = 1/x$ and to the right of the hyperbola $x^2 - y^2 = 1$, with the integral $\iint_R dx\,dy/x^2$ and the coordinates $u = x^2 - y^2$, $v = y/x$ of Worked example 11.5. Three features are worth extracting.

- *Rewriting the integrand together with the Jacobian.* The reciprocal Jacobian is $\frac{1}{2(1 - v^2)}$, and $1/x^2$ is not obviously a function of $u$ and $v$. But dividing $u = x^2 - y^2$ by $x^2$ gives $1 - v^2 = u/x^2$, so $\dfrac{dx\,dy}{x^2} = \dfrac{du\,dv}{2x^2(1 - v^2)} = \dfrac{du\,dv}{2u}$. Breiner admits on camera that she briefly forgot this step; it is the kind of step that needs an idea, not a formula.
- *A boundary curve by Method 1.* On $y = 1/x$ we have $v = 1/x^2$, so $x^2 = 1/v$ and $y^2 = 1/x^2 = v$, giving $u = 1/v - v$. The form of this curve, $u$ as a function of $v$, suggests integrating first in $u$, from $u = 1$ to $u = 1/v - v$.
- *The last corner.* The outer limits are $v = 0$ (the $x$-axis) and $v = a$, the value of $v$ at the corner $P$ where $y = 1/x$ meets $x^2 - y^2 = 1$. Mattuck's elegant route: $a$ is the slope of the line $OP$, so add $y = ax$ to the two curve equations. Then $ax^2 = 1$ and $x^2(1 - a^2) = 1$, so $a = 1 - a^2$ and $a = \frac{-1 + \sqrt5}{2}$.

The result is $\displaystyle\int_0^{a}\!\!\int_1^{1/v - v} \frac{du\,dv}{2u}$. The region is infinite, but in the $uv$-picture it is bounded except near $v = 0$, where the upper limit $1/v - v$ runs off to infinity; Exercise 13 (with $y = 2/x$ in place of $y = 1/x$) carries the evaluation through and shows that the integral is finite.

## 11.9 Three variables: the 3 by 3 Jacobian

Everything in this chapter extends to triple integrals (Chapter 16), as Part 4 of the course notes explains. A change of coordinates in space involves three functions, $u = u(x, y, z)$, $v = v(x, y, z)$, $w = w(x, y, z)$, and the contour surfaces of these three functions form a three-dimensional grid. A small grid cell, bounded by two contour surfaces of each function, is approximately a parallelepiped. Its three edges at a corner are, by the same reasoning as in Section 11.4, approximately $\langle x_u, y_u, z_u\rangle\Delta u$, $\langle x_v, y_v, z_v\rangle\Delta v$ and $\langle x_w, y_w, z_w\rangle\Delta w$, and Chapter 2 showed that the volume of a parallelepiped is the absolute value of the $3\times3$ determinant of its edge vectors. Passing to the limit:

$$
dV = \left|\frac{\partial(x, y, z)}{\partial(u, v, w)}\right| du\,dv\,dw, \qquad
\frac{\partial(x, y, z)}{\partial(u, v, w)} = \det\begin{bmatrix} x_u & x_v & x_w\\ y_u & y_v & y_w\\ z_u & z_v & z_w \end{bmatrix} .
$$

Limits are put in by the same reasoning as for double integrals, and the reciprocal rule of Theorem 11.2 holds with the same proof (the chain rule now gives a product of two $3\times3$ matrices equal to the identity).

> **Worked example 11.8: the volume element of spherical coordinates**
>
> Spherical coordinates are $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, with $\rho \ge 0$ the distance from the origin, $\phi$ the angle down from the positive $z$-axis ($0 \le \phi \le \pi$) and $\theta$ the polar angle in the $xy$-plane. Mattuck remarks that verifying the volume element with the Jacobian "is a good exercise" which will also show why most people prefer the geometric derivation. Here it is.
>
> The matrix of partial derivatives (columns: $\partial/\partial\rho$, $\partial/\partial\phi$, $\partial/\partial\theta$) is $\begin{bmatrix} \sin\phi\cos\theta & \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta\\ \sin\phi\sin\theta & \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta\\ \cos\phi & -\rho\sin\phi & 0 \end{bmatrix}$.
>
> Expand along the third row, whose checkerboard signs are $+, -, +$. The minor of the entry $\cos\phi$ is $\det\begin{bmatrix} \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta\\ \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta \end{bmatrix} = \rho^2\sin\phi\cos\phi(\cos^2\theta + \sin^2\theta) = \rho^2\sin\phi\cos\phi$.
>
> The minor of the entry $-\rho\sin\phi$ is $\det\begin{bmatrix} \sin\phi\cos\theta & -\rho\sin\phi\sin\theta\\ \sin\phi\sin\theta & \rho\sin\phi\cos\theta \end{bmatrix} = \rho\sin^2\phi(\cos^2\theta + \sin^2\theta) = \rho\sin^2\phi$.
>
> So the determinant is $\cos\phi\cdot\rho^2\sin\phi\cos\phi - (-\rho\sin\phi)\cdot\rho\sin^2\phi + 0 = \rho^2\sin\phi(\cos^2\phi + \sin^2\phi) = \rho^2\sin\phi$.
>
> Since $\rho \ge 0$ and $\sin\phi \ge 0$ for $0 \le \phi \le \pi$, no absolute value is needed: $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$. *Check:* the ball of radius 2 has volume $\int_0^{2\pi}\!\int_0^{\pi}\!\int_0^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \frac83 \cdot 2 \cdot 2\pi = \frac{32\pi}{3}$, which is $\frac43\pi\cdot 2^3$.

## 11.10 Applications, and what can go wrong

### Area-preserving flows

Problem Set 7 of the course applies the Jacobian to fluid flow. Suppose a fluid moves in the plane, and let $(X, Y) = \varphi(x, y, t)$ be the position at time $t$ of the fluid particle that was at $(x, y)$ at time 0. For each fixed $t$ this is a change of variables, with Jacobian $J(x, y, t) = \partial(X, Y)/\partial(x, y)$. If $R$ is a patch of fluid at time 0 and $R_t$ is the same particles at time $t$, Theorem 11.1 (applied to the function 1) gives

$$
\text{area}(R_t) = \iint_R |J(x, y, t)|\,dA .
$$

The problem set calls a flow *incompressible*, in its own ad hoc sense, when every patch keeps its area; by the formula this happens exactly when $|J(x, y, t)| = 1$ everywhere. (The problem set adds that, after Green's theorem, this will turn out to be equivalent to the usual notion of incompressibility.) Two examples with our own numbers:

- The *shear* $X = x + ty$, $Y = y$ slides each horizontal line sideways by an amount proportional to its height. Its Jacobian is $\det\begin{bmatrix} 1 & t\\ 0 & 1 \end{bmatrix} = 1$: squares become ever thinner parallelograms, but no area is created or destroyed.
- The *uniform expansion* $X = e^t x$, $Y = e^t y$ has Jacobian $e^{2t}$: every patch has its area multiplied by $e^{2t}$, so this flow is not incompressible.

The squeeze $X = e^t x$, $Y = e^{-t}y$ is a third kind, with Jacobian $e^t e^{-t} = 1$: patches are stretched horizontally and squashed vertically, by exactly compensating factors. Exercise 15 has you analyse flows of all three types.

### Beyond the course: densities in probability

If a random point $(X, Y)$ has probability density $f(x, y)$, the probability that it lands in a region $R$ is $\iint_R f\,dA$. Changing variables to $(U, V)$ in this integral shows that the density of $(U, V)$ is $f\big(x(u, v), y(u, v)\big)\left|\partial(x, y)/\partial(u, v)\right|$. This is how statisticians derive the distribution of, for instance, the distance and direction of a random point from the origin: the factor $r$ in polar coordinates is the reason that a point drawn from the two-dimensional bell curve $\frac{1}{\pi}e^{-(x^2 + y^2)}$ has a distance $r$ with density $2re^{-r^2}$ rather than a density proportional to $e^{-r^2}$.

### What can go wrong

> **Warning: the four classic errors**
>
> 1. *Using the wrong Jacobian.* The factor that replaces $dx\,dy$ is $\left|\partial(x, y)/\partial(u, v)\right|$. If you computed $\partial(u, v)/\partial(x, y)$, take the reciprocal. A check that catches this: compare the areas of the two regions, or test a tiny square.
> 2. *Forgetting the absolute value.* A negative Jacobian means orientation reversal, not negative area. With a negative factor a positive integrand would give a negative integral, which is an immediate sign of trouble.
> 3. *Leaving $x$ and $y$ in the new integral.* Every $x$ and $y$, including those inside a Jacobian obtained by the reciprocal rule, must be rewritten in $u$ and $v$ before integrating.
> 4. *A map that is not one-to-one.* If two points of $G$ go to the same point of $R$, the formula counts that part of $R$ twice. For example $u = x^2$ on $-1 \le x \le 1$ folds the interval in half; the Jacobian $2x$ changes sign at the fold.

When the Jacobian vanishes only on a set of zero area, such as an edge (polar coordinates at the origin, or $u = x$, $v = xy$ along $x = 0$), the formula still holds, provided the map is one-to-one away from that set. Vanishing alone is not the danger; failure of one-to-one is. For example $x = u^2 - v^2$, $y = 2uv$ has Jacobian zero only at the origin, but on a region containing the origin in its interior it covers every point twice (the points $(u, v)$ and $(-u, -v)$ have the same image), so the formula fails there; this is why Worked example 11.3 restricts to $u > 0$. When the Jacobian vanishes along a curve inside the region, the map often folds there, and the region must be split into pieces on which the map is one-to-one.

## 11.11 Exercises

1. **(Concept)** (a) The swap $u = y$, $v = x$ clearly does not change any area. Compute its Jacobian and explain why the area element is $|J|\,dx\,dy$ rather than $J\,dx\,dy$. (b) Let $S$ be the rectangle $-1 \le x \le 1$, $0 \le y \le 1$ and consider $u = x^2$, $v = y$. Compute $\iint_S |\partial(u, v)/\partial(x, y)|\,dx\,dy$ and the area of the image of $S$ in the $uv$-plane. Why do they disagree? (c) True or false: if the Jacobian of a change of variables is the same constant at every point, the change of variables is linear.
2. **(Computation)** For $u = 4x + y$, $v = x - 2y$: compute $\partial(u, v)/\partial(x, y)$, find the images of the corners of the unit square, find the area of the image, and express $dx\,dy$ in terms of $du\,dv$. Does the map preserve or reverse orientation?
3. **(Computation)** (Adapted from Supplementary Problem 3D-3.) Find the volume of the solid under the surface $z = 25 - x^2 - 9y^2$ and above the $xy$-plane, using the change of variables $u = x$, $v = 3y$ followed by polar coordinates.
4. **(Computation)** (Adapted from Supplementary Problem 3D-1.) Let $R$ be the parallelogram bounded by the lines $3x + y = 1$, $3x + y = 3$, $x - 2y = 0$ and $x - 2y = 2$. Evaluate $\displaystyle\iint_R \frac{x - 2y}{3x + y}\,dA$.
5. **(Computation)** (Adapted from Supplementary Problem 3D-2.) Let $T$ be the triangle with corners $(0, 0)$, $(4, 0)$ and $(2, 2)$. Evaluate $\displaystyle\iint_T e^{(x - y)/(x + y)}\,dA$ using $u = x + y$, $v = x - y$.
6. **(Proof)** (a) Suppose $(x, y) \mapsto (u, v)$ and $(u, v) \mapsto (s, t)$ are changes of variables with continuous partial derivatives. Use the chain rule and $\det(AB) = \det A\,\det B$ to prove $\dfrac{\partial(s, t)}{\partial(x, y)} = \dfrac{\partial(s, t)}{\partial(u, v)}\cdot\dfrac{\partial(u, v)}{\partial(x, y)}$. (b) Deduce Theorem 11.2. (c) Check part (a) for $u = 2x$, $v = 3y$, $s = u + v$, $t = u - v$.
7. **(Computation)** Let $u = xy$ and $v = y/x$ on the quadrant $x > 0$, $y > 0$. (a) Compute $\partial(u, v)/\partial(x, y)$ and write it in terms of $u$ and $v$. (b) Solve for $x$ and $y$ in terms of $u$ and $v$ and compute $\partial(x, y)/\partial(u, v)$ directly. (c) Confirm Theorem 11.2.
8. **(Computation)** (Adapted from the problems for Session 54.) Consider the coordinates $x = u$, $y = \sqrt{r^2 - u^2}$, for $r > 0$ and $0 \le u < r$. (a) Show that $dx\,dy = \dfrac{r}{\sqrt{r^2 - u^2}}\,du\,dr$. (b) Describe $u$ and $r$ geometrically: which points of the plane do these coordinates cover? (c) Use them to compute the area of the quarter disk $x \ge 0$, $y \ge 0$, $x^2 + y^2 \le 1$.
9. **(Computation)** (Adapted from Supplementary Problem 3D-10 and Mattuck's Example 4.) With $u = x + y$ and $v = x - y$, rewrite $\displaystyle\int_0^2\!\!\int_0^x dy\,dx$ as an iterated integral in the order $du\,dv$, and then in the order $dv\,du$ (two pieces). Evaluate both and check that the answer is the area of the region.
10. **(Computation)** Evaluate $\displaystyle\int_1^2\!\!\int_0^1 x^2 y\,dy\,dx$ by the change of variables $u = x$, $v = xy$, in both orders of integration. Which order needs two pieces, and why does no edge of the region collapse to a point this time, unlike in Worked example 11.7?
11. **(Computation)** (Adapted from the problems for Session 55.) Find the area of the region in the first quadrant bounded by the curves $y = x^2$, $y = 3x^2$, $xy = 1$ and $xy = 2$.
12. **(Computation)** (Adapted from Supplementary Problem 3D-5.) Let $R$ be the finite region in the first quadrant bounded by the lines $y = x$ and $y = 3x$ and the hyperbola $xy = 2$. Use coordinates in which the boundary curves are grid curves to compute the polar moment of inertia $\iint_R (x^2 + y^2)\,dA$.
13. **(Computation)** (Adapted from Recitation 38 and Mattuck's Example 5.) Let $R$ be the infinite region in the first quadrant that lies under $y = 2/x$ and to the right of $x^2 - y^2 = 1$. Using $u = x^2 - y^2$ and $v = y/x$, supply the limits and integrand for $\displaystyle\iint_R \frac{dx\,dy}{x^2}$, and evaluate it.
14. **(Computation)** (Adapted from the course notes, Part 4.) (a) Show that cylindrical coordinates $x = r\cos\theta$, $y = r\sin\theta$, $z = z$ have Jacobian $r$. (b) Use the change of variables $x = au$, $y = bv$, $z = cw$ to show that the ellipsoid $x^2/a^2 + y^2/b^2 + z^2/c^2 \le 1$ has volume $\frac43\pi abc$, and evaluate it for $a = 1$, $b = 2$, $c = 3$.
15. **(Application)** (Adapted from Problem Set 7, Problems 4 and 5.) For each flow compute the Jacobian $J(x, y, t)$, the area of $R_t$ at $t = 1$, and decide whether the flow preserves area. Check the area by finding the corners of $R_1$. (A) $X = (1 + 2t)x$, $Y = (1 + 2t)y$, with $R$ the triangle with corners $(0, 0)$, $(2, 0)$, $(0, 1)$. (B) $X = x + ty$, $Y = y$, with $R$ the unit square. (C) $X = (1 + t)^2 x$, $Y = y/(1 + t)^2$, with $R$ the rectangle $1 \le x \le 3$, $1 \le y \le 2$; also show that each particle of flow (C) moves along a hyperbola.
16. **(Application)** (Building on Recitation 37.) Using $\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt\pi$: (a) evaluate $\int_{-\infty}^{\infty} e^{-3x^2}\,dx$; (b) evaluate $\iint_{\mathbb{R}^2} e^{-(x^2 + 4y^2)}\,dA$ by a scaling followed by polar coordinates; (c) compute $\iint_{\mathbb{R}^2}(x^2 + y^2)e^{-(x^2 + y^2)}\,dA$ in polar coordinates, and use the result to find $\int_{-\infty}^{\infty} x^2 e^{-x^2}\,dx$.
17. **(Challenge)** The region $E$: $5x^2 + 6xy + 5y^2 \le 8$ is a tilted ellipse. Using $u = x + y$, $v = x - y$, find its area and the value of $\iint_E (x + y)^2\,dA$.

### Solutions

> **Solution 11.1**
>
> (a) $\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 0 & 1\\ 1 & 0 \end{bmatrix} = -1$. The swap reflects the plane in the line $y = x$, which reverses orientation (counterclockwise becomes clockwise) but keeps every area. Areas are positive, so the area element must be $|J|\,dx\,dy = dx\,dy$; using $J$ itself would assign every region a negative area.
>
> (b) $\partial(u, v)/\partial(x, y) = \det\begin{bmatrix} 2x & 0\\ 0 & 1 \end{bmatrix} = 2x$, so $\displaystyle\iint_S |2x|\,dx\,dy = \int_0^1\!\!\int_{-1}^{1} 2|x|\,dx\,dy = 2$. The image of $S$ is the square $0 \le u \le 1$, $0 \le v \le 1$, of area 1. The integral counts the image twice, because the map is not one-to-one: $(x, y)$ and $(-x, y)$ go to the same point. The Jacobian $2x$ changes sign along the fold $x = 0$. Splitting $S$ into the halves $x \ge 0$ and $x \le 0$, each half maps one-to-one onto the image, with area $\int_0^1\int_0^1 2x\,dx\,dy = 1$.
>
> (c) False. For $u = x + y^2$, $v = y$, the Jacobian is $\det\begin{bmatrix} 1 & 2y\\ 0 & 1 \end{bmatrix} = 1$ everywhere, but the map is not linear: it sends the line $x = 0$ to the parabola $u = v^2$. A constant Jacobian says only that all areas are scaled by the same factor, not that shapes are transformed linearly.

> **Solution 11.2**
>
> $\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 4 & 1\\ 1 & -2 \end{bmatrix} = -8 - 1 = -9$. The corners $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$ go to $(0, 0)$, $(4, 1)$, $(5, -1)$, $(1, -2)$. The image is the parallelogram spanned by $\langle 4, 1\rangle$ and $\langle 1, -2\rangle$, with area $|4\cdot(-2) - 1\cdot 1| = 9$. So $du\,dv = 9\,dx\,dy$ and $dx\,dy = \tfrac19\,du\,dv$. The determinant is negative, so orientation is reversed: going around the square counterclockwise, the image corners $(0,0) \to (4,1) \to (5,-1) \to (1,-2)$ are visited clockwise (the signed area of that loop by the surveyor's formula is $\tfrac12[(0 - 0) + (-4 - 5) + (-10 + 1) + (0 - 0)] = -9$).

> **Solution 11.3**
>
> The solid lies over the region where $25 - x^2 - 9y^2 \ge 0$, the ellipse $x^2 + 9y^2 \le 25$. With $u = x$, $v = 3y$: $\partial(u, v)/\partial(x, y) = \det\begin{bmatrix} 1 & 0\\ 0 & 3 \end{bmatrix} = 3$, so $dx\,dy = \tfrac13\,du\,dv$. The region becomes the disk $u^2 + v^2 \le 25$ and the height becomes $25 - u^2 - v^2$. In polar coordinates in the $uv$-plane,
>
> $V = \tfrac13\displaystyle\int_0^{2\pi}\!\!\int_0^5 (25 - r^2)\,r\,dr\,d\theta = \tfrac13 \cdot 2\pi\left[\frac{25r^2}{2} - \frac{r^4}{4}\right]_0^5 = \tfrac13\cdot 2\pi\left(\frac{625}{2} - \frac{625}{4}\right) = \tfrac13\cdot 2\pi\cdot\frac{625}{4} = \frac{625\pi}{6} \approx 327.2$.
>
> Check: the paraboloid over a disk of radius 5 has volume half that of the cylinder of the same base and height 25, namely $\tfrac12\pi\cdot 25\cdot 25 = \frac{625\pi}{2}$; squashing the base by the factor 3 in the $y$-direction divides it by 3.

> **Solution 11.4**
>
> Let $u = x - 2y$, $v = 3x + y$. The boundaries are $v = 1$, $v = 3$, $u = 0$, $u = 2$, so $R$ corresponds to the rectangle $0 \le u \le 2$, $1 \le v \le 3$. $\partial(u, v)/\partial(x, y) = \det\begin{bmatrix} 1 & -2\\ 3 & 1 \end{bmatrix} = 1 + 6 = 7$, so $dA = \tfrac17\,du\,dv$. The integrand is $u/v$. Hence
>
> $\displaystyle\iint_R \frac{x - 2y}{3x + y}\,dA = \frac17\int_0^2 u\,du\int_1^3\frac{dv}{v} = \frac17\cdot 2\cdot\ln 3 = \frac{2\ln 3}{7} \approx 0.3139$.

> **Solution 11.5**
>
> $\partial(u, v)/\partial(x, y) = \det\begin{bmatrix} 1 & 1\\ 1 & -1 \end{bmatrix} = -2$, so $dA = \tfrac12\,du\,dv$, and the integrand is $e^{v/u}$. The sides of $T$: on $y = 0$, $u = v$ (since $u = x = v$); on $y = x$, $v = 0$; on $x + y = 4$, $u = 4$. The region in between is $0 \le v \le u \le 4$ (check with the corners: $(0, 0) \to (0, 0)$, $(4, 0) \to (4, 4)$, $(2, 2) \to (4, 0)$). Integrating first in $v$:
>
> $\displaystyle\frac12\int_0^4\!\!\int_0^u e^{v/u}\,dv\,du = \frac12\int_0^4 \Big[u\,e^{v/u}\Big]_{v=0}^{v=u} du = \frac12\int_0^4 u(e - 1)\,du = \frac12(e - 1)\cdot 8 = 4(e - 1) \approx 6.873$.
>
> The integrand is undefined at the origin, but it stays between $e^0 = 1$ and $e^1$ on $T$, so the integral is an ordinary one. Check: $T$ has area 4 and the integrand lies between 1 and $e$, so the answer must lie between 4 and $4e \approx 10.9$.

> **Solution 11.6**
>
> (a) By the chain rule, $s_x = s_u u_x + s_v v_x$, $s_y = s_u u_y + s_v v_y$, and similarly for $t$. These four equations say $\begin{bmatrix} s_x & s_y\\ t_x & t_y \end{bmatrix} = \begin{bmatrix} s_u & s_v\\ t_u & t_v \end{bmatrix}\begin{bmatrix} u_x & u_y\\ v_x & v_y \end{bmatrix}$, as one checks entry by entry (for example the $(1,1)$ entry of the product is $s_u u_x + s_v v_x = s_x$). Taking determinants and using $\det(AB) = \det A\,\det B$ (proved for $2\times 2$ matrices in Section 11.5) gives the formula.
>
> (b) Take $(s, t) = (x, y)$, that is, let the second change of variables be the inverse of the first. The composite map is the identity $(x, y) \mapsto (x, y)$, whose Jacobian is $\det I = 1$. Part (a) then reads $1 = \dfrac{\partial(x, y)}{\partial(u, v)}\cdot\dfrac{\partial(u, v)}{\partial(x, y)}$.
>
> (c) $\partial(u, v)/\partial(x, y) = \det\begin{bmatrix} 2 & 0\\ 0 & 3 \end{bmatrix} = 6$ and $\partial(s, t)/\partial(u, v) = \det\begin{bmatrix} 1 & 1\\ 1 & -1 \end{bmatrix} = -2$; the product is $-12$. Directly, $s = 2x + 3y$, $t = 2x - 3y$, so $\partial(s, t)/\partial(x, y) = \det\begin{bmatrix} 2 & 3\\ 2 & -3 \end{bmatrix} = -6 - 6 = -12$. They agree.

> **Solution 11.7**
>
> (a) $u_x = y$, $u_y = x$, $v_x = -y/x^2$, $v_y = 1/x$. So $\dfrac{\partial(u, v)}{\partial(x, y)} = y\cdot\dfrac1x - x\cdot\left(-\dfrac{y}{x^2}\right) = \dfrac{y}{x} + \dfrac{y}{x} = \dfrac{2y}{x} = 2v$.
>
> (b) $uv = y^2$ and $u/v = x^2$, so $y = \sqrt{uv}$ and $x = \sqrt{u/v}$ (positive roots, since $x, y > 0$). Writing $x = u^{1/2}v^{-1/2}$ and $y = u^{1/2}v^{1/2}$: $x_u = \tfrac12 u^{-1/2}v^{-1/2}$, $x_v = -\tfrac12 u^{1/2}v^{-3/2}$, $y_u = \tfrac12 u^{-1/2}v^{1/2}$, $y_v = \tfrac12 u^{1/2}v^{-1/2}$. Then
>
> $\dfrac{\partial(x, y)}{\partial(u, v)} = x_u y_v - x_v y_u = \tfrac14 u^0 v^{-1} + \tfrac14 u^0 v^{-1} = \dfrac{1}{2v}$.
>
> (c) The product is $2v\cdot\frac{1}{2v} = 1$, as Theorem 11.2 says. Numerical check at $(x, y) = (1, 2)$: $u = 2$, $v = 2$, the first Jacobian is $2\cdot 2/1 = 4$ and the second is $\frac{1}{4}$.

> **Solution 11.8**
>
> (a) $x_u = 1$, $x_r = 0$, $y_u = \dfrac{-u}{\sqrt{r^2 - u^2}}$, $y_r = \dfrac{r}{\sqrt{r^2 - u^2}}$. So $\dfrac{\partial(x, y)}{\partial(u, r)} = 1\cdot\dfrac{r}{\sqrt{r^2 - u^2}} - 0 = \dfrac{r}{\sqrt{r^2 - u^2}}$, which is positive, and $dx\,dy = \dfrac{r}{\sqrt{r^2 - u^2}}\,du\,dr$.
>
> (b) $u = x$ and $x^2 + y^2 = u^2 + (r^2 - u^2) = r^2$, so $r$ is the distance from the origin. A point is located by its distance $r$ from the origin and its $x$-coordinate $u$. Since $y = \sqrt{r^2 - u^2} > 0$ and the exercise restricts $0 \le u < r$, these coordinates cover the open first quadrant together with the positive $y$-axis (where $u = 0$). (Allowing $-r < u < r$ would cover the whole open upper half-plane; the formula in (a) is unchanged, since $r/\sqrt{r^2 - u^2}$ is positive there too.)
>
> (c) The quarter disk is $0 \le r \le 1$, $0 \le u \le r$. Its area is
>
> $\displaystyle\int_0^1\!\!\int_0^r \frac{r}{\sqrt{r^2 - u^2}}\,du\,dr = \int_0^1 r\Big[\sin^{-1}\frac{u}{r}\Big]_0^r dr = \int_0^1 r\cdot\frac{\pi}{2}\,dr = \frac{\pi}{4}$,
>
> the correct value. (The inner integrand is infinite at $u = r$, where the Jacobian blows up because the grid curves $u = \text{constant}$ and $r = \text{constant}$ become tangent; the improper integral converges.)

> **Solution 11.9**
>
> The region is the triangle $0 \le y \le x \le 2$, with corners $(0,0)$, $(2,0)$, $(2,2)$ and area 2. As in Worked example 11.6, $dA = \tfrac12\,du\,dv$. Boundaries: $y = 0$ gives $u = v$; $y = x$ gives $v = 0$; $x = 2$ gives, by Method 2 with $x = \frac12(u + v)$, $u + v = 4$. The corners go to $(0, 0)$, $(2, 2)$, $(4, 0)$.
>
> *Order $du\,dv$.* For fixed $v$ (between 0 and 2), $u$ runs from $u = v$ to $u = 4 - v$: $\displaystyle\int_0^2\!\!\int_v^{4 - v}\frac12\,du\,dv = \int_0^2 \frac{4 - 2v}{2}\,dv = \int_0^2 (2 - v)\,dv = 4 - 2 = 2$.
>
> *Order $dv\,du$.* For fixed $u$, $v$ runs from 0 up to $v = u$ if $0 \le u \le 2$, and up to $v = 4 - u$ if $2 \le u \le 4$: $\displaystyle\int_0^2\!\!\int_0^u \frac12\,dv\,du + \int_2^4\!\!\int_0^{4 - u}\frac12\,dv\,du = \int_0^2\frac u2\,du + \int_2^4\frac{4 - u}{2}\,du = 1 + 1 = 2$.
>
> Both equal the area 2 of the triangle.

> **Solution 11.10**
>
> $\partial(u, v)/\partial(x, y) = \det\begin{bmatrix} 1 & 0\\ y & x \end{bmatrix} = x > 0$, so $dx\,dy = du\,dv/u$, and $x^2 y\,dx\,dy = \dfrac{x\cdot xy}{u}\,du\,dv = \dfrac{u v}{u}\,du\,dv = v\,du\,dv$.
>
> Region: $1 \le x \le 2$ gives $1 \le u \le 2$; for fixed $u = x$, $y$ from 0 to 1 gives $v = xy$ from 0 to $u$.
>
> *Order $dv\,du$:* $\displaystyle\int_1^2\!\!\int_0^u v\,dv\,du = \int_1^2\frac{u^2}{2}\,du = \frac{8 - 1}{6} = \frac76$.
>
> *Order $du\,dv$:* for fixed $v$, the hyperbola $xy = v$ lies inside the rectangle when $y = v/x \le 1$, that is $x \ge v$, and $1 \le x \le 2$. So $u$ runs from $\max(1, v)$ to 2, and $v$ from 0 to 2: for $0 \le v \le 1$ from $u = 1$, for $1 \le v \le 2$ from $u = v$. This is the order needing two pieces:
>
> $\displaystyle\int_0^1\!\!\int_1^2 v\,du\,dv + \int_1^2\!\!\int_v^2 v\,du\,dv = \frac12 + \int_1^2 (2v - v^2)\,dv = \frac12 + \left(3 - \frac73\right) = \frac12 + \frac23 = \frac76$.
>
> Direct check: $\int_1^2 x^2\,dx\int_0^1 y\,dy = \frac73\cdot\frac12 = \frac76$. No edge collapses, because the region stays away from $x = 0$, where the Jacobian $x$ vanishes; the map is one-to-one with nonzero Jacobian on the whole closed region.

> **Solution 11.11**
>
> Rewrite the boundaries as $y/x^2 = 1$, $y/x^2 = 3$, $xy = 1$, $xy = 2$, and set $u = xy$, $v = y/x^2$. Then $u_x = y$, $u_y = x$, $v_x = -2y/x^3$, $v_y = 1/x^2$, so
>
> $\dfrac{\partial(u, v)}{\partial(x, y)} = y\cdot\dfrac{1}{x^2} - x\cdot\left(-\dfrac{2y}{x^3}\right) = \dfrac{3y}{x^2} = 3v$.
>
> It is positive on the region, so $dx\,dy = \dfrac{du\,dv}{3v}$, and the region becomes $1 \le u \le 2$, $1 \le v \le 3$:
>
> $\text{Area} = \displaystyle\int_1^2\!\!\int_1^3\frac{dv}{3v}\,du = 1\cdot\frac{\ln 3}{3} \approx 0.366$.
>
> Check: the region lies between $x \approx 0.69$ and $x \approx 1.26$ (the corners have $x^3 = u/v$ with $u/v$ ranging from $\tfrac13$ to 2), and its height is well under 1, so an area of about 0.37 is plausible; the verification script confirms it by a direct numerical integration in $x$ and $y$.

> **Solution 11.12**
>
> Take $u = xy$, $v = y/x$: the boundaries are $v = 1$, $v = 3$ and $u = 2$, and the region is $0 \le u \le 2$, $1 \le v \le 3$ (the corner at the origin corresponds to $u = 0$). From Solution 11.7, $dx\,dy = \dfrac{du\,dv}{2v}$, and $x^2 = u/v$, $y^2 = uv$, so $x^2 + y^2 = \dfrac uv + uv$. Then
>
> $\displaystyle\iint_R (x^2 + y^2)\,dA = \int_0^2\!\!\int_1^3\left(\frac uv + uv\right)\frac{1}{2v}\,dv\,du = \int_0^2 \frac u2\int_1^3\left(\frac{1}{v^2} + 1\right)dv\,du$.
>
> The inner integral is $\left[-\frac1v + v\right]_1^3 = \left(-\frac13 + 3\right) - (-1 + 1) = \frac83$. So the answer is $\displaystyle\int_0^2 \frac u2\cdot\frac83\,du = \frac43\cdot\frac{2^2}{2} = \frac83 \approx 2.667$.

> **Solution 11.13**
>
> *Integrand and Jacobian.* As in Section 11.8, $\partial(u, v)/\partial(x, y) = 2(1 - v^2)$ and $1 - v^2 = u/x^2$, so $\dfrac{dx\,dy}{x^2} = \dfrac{du\,dv}{2x^2(1 - v^2)} = \dfrac{du\,dv}{2u}$. On the region $0 \le v < 1$, so no absolute value is needed.
>
> *Boundaries.* The $x$-axis is $v = 0$; the hyperbola is $u = 1$. On $y = 2/x$ (Method 1): $v = y/x = 2/x^2$, so $x^2 = 2/v$ and $y^2 = 4/x^2 = 2v$, giving $u = \dfrac2v - 2v$.
>
> *The corner.* With $y = ax$: $ax^2 = 2$ and $x^2(1 - a^2) = 1$, so $\frac2a(1 - a^2) = 1$, i.e. $2a^2 + a - 2 = 0$ and $a = \frac{-1 + \sqrt{17}}{4} \approx 0.7808$.
>
> *Limits.* Holding $v$ fixed ($0 < v \le a$), the ray $y = vx$ enters $R$ at $u = 1$ and leaves at $u = 2/v - 2v$:
>
> $\displaystyle\iint_R\frac{dx\,dy}{x^2} = \int_0^a\!\!\int_1^{2/v - 2v}\frac{du}{2u}\,dv = \frac12\int_0^a \ln\left(\frac2v - 2v\right)dv = \frac12\int_0^a\left[\ln 2 + \ln(1 - v) + \ln(1 + v) - \ln v\right]dv$.
>
> *Evaluation.* With $\int \ln w\,dw = w\ln w - w$: $\int_0^a \ln v\,dv = a\ln a - a$ (convergent, since $v\ln v \to 0$), $\int_0^a\ln(1 - v)\,dv = -(1 - a)\ln(1 - a) - a$ and $\int_0^a\ln(1 + v)\,dv = (1 + a)\ln(1 + a) - a$. The bracket integrates to
>
> $a\ln2 + (1 + a)\ln(1 + a) - (1 - a)\ln(1 - a) - a\ln a - a$.
>
> Now $(1 + a)\ln(1 + a) - (1 - a)\ln(1 - a) = \ln\frac{1 + a}{1 - a} + a\ln(1 - a^2)$, and the corner equation gives $1 - a^2 = a/2$. So $a\ln(1 - a^2) = a\ln a - a\ln 2$, and everything except $\ln\frac{1 + a}{1 - a} - a$ cancels. Finally $\frac{1 + a}{1 - a} = \frac{3 + \sqrt{17}}{5 - \sqrt{17}} = 4 + \sqrt{17}$ (multiply top and bottom by $5 + \sqrt{17}$). Therefore
>
> $\displaystyle\iint_R\frac{dx\,dy}{x^2} = \frac12\left[\ln\big(4 + \sqrt{17}\big) - \frac{\sqrt{17} - 1}{4}\right] \approx \frac12(2.0947 - 0.7808) \approx 0.6570$.
>
> The verification script confirms this by integrating $1/x^2$ directly over $R$.

> **Solution 11.14**
>
> (a) $\dfrac{\partial(x, y, z)}{\partial(r, \theta, z)} = \det\begin{bmatrix} \cos\theta & -r\sin\theta & 0\\ \sin\theta & r\cos\theta & 0\\ 0 & 0 & 1 \end{bmatrix}$. Expanding along the last row: $1\cdot(r\cos^2\theta + r\sin^2\theta) = r$. So $dV = r\,dr\,d\theta\,dz$.
>
> (b) The Jacobian of $x = au$, $y = bv$, $z = cw$ is $\det\begin{bmatrix} a & 0 & 0\\ 0 & b & 0\\ 0 & 0 & c\end{bmatrix} = abc$, and the ellipsoid becomes the unit ball $u^2 + v^2 + w^2 \le 1$. So its volume is $abc$ times the volume $\frac43\pi$ of the unit ball: $\frac43\pi abc$. For $a = 1$, $b = 2$, $c = 3$: $\frac43\pi\cdot 6 = 8\pi \approx 25.13$.

> **Solution 11.15**
>
> (A) $J = \det\begin{bmatrix} 1 + 2t & 0\\ 0 & 1 + 2t\end{bmatrix} = (1 + 2t)^2$. The area of $R$ is $\tfrac12\cdot 2\cdot 1 = 1$, so area$(R_t) = (1 + 2t)^2$ and area$(R_1) = 9$. At $t = 1$ the corners are $(0, 0)$, $(6, 0)$, $(0, 3)$: area $\tfrac12\cdot 6\cdot 3 = 9$. Not area-preserving: the flow expands away from the origin.
>
> (B) $J = \det\begin{bmatrix} 1 & t\\ 0 & 1\end{bmatrix} = 1$, so area$(R_t) = 1$ for all $t$. At $t = 1$ the corners $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$ go to $(0, 0)$, $(1, 0)$, $(2, 1)$, $(1, 1)$: a parallelogram with base 1 and height 1, area 1. Area-preserving.
>
> (C) $J = \det\begin{bmatrix} (1 + t)^2 & 0\\ 0 & (1 + t)^{-2}\end{bmatrix} = 1$, so $\text{area}(R_t) = \text{area}(R) = 2\cdot 1 = 2$. At $t = 1$, $X = 4x$ and $Y = y/4$, so $R_1$ is the rectangle $4 \le X \le 12$, $\tfrac14 \le Y \le \tfrac12$, of area $8\cdot\tfrac14 = 2$. Area-preserving. Each particle satisfies $XY = (1 + t)^2x\cdot y/(1 + t)^2 = xy$, a constant, so it moves along the hyperbola $XY = xy$.

> **Solution 11.16**
>
> (a) Substitute $x = s/\sqrt3$, $dx = ds/\sqrt3$: $\int_{-\infty}^{\infty} e^{-3x^2}\,dx = \frac{1}{\sqrt3}\int_{-\infty}^{\infty} e^{-s^2}\,ds = \sqrt{\pi/3} \approx 1.0233$.
>
> (b) With $u = x$, $v = 2y$: $\partial(u, v)/\partial(x, y) = 2$, so $dA = \tfrac12\,du\,dv$, and the whole plane goes to the whole plane. So the integral is $\tfrac12\iint e^{-(u^2 + v^2)}\,du\,dv = \tfrac12\cdot\pi = \frac{\pi}{2}$ (the double integral equals $\pi$ by Section 11.7). Alternatively, it factors as $\sqrt\pi\cdot\sqrt{\pi/4} = \pi/2$.
>
> (c) In polar coordinates, $\displaystyle\iint (x^2 + y^2)e^{-(x^2 + y^2)}\,dA = \int_0^{2\pi}\!\!\int_0^\infty r^2 e^{-r^2} r\,dr\,d\theta = 2\pi\int_0^\infty r^3 e^{-r^2}\,dr$. Substituting $s = r^2$, $ds = 2r\,dr$: $\int_0^\infty r^3e^{-r^2}\,dr = \tfrac12\int_0^\infty s e^{-s}\,ds = \tfrac12$. So the double integral is $\pi$. On the other hand, splitting $x^2 + y^2$ and factoring each piece as in Section 11.7, the double integral equals $2\left(\int x^2e^{-x^2}dx\right)\left(\int e^{-y^2}dy\right) = 2K\sqrt\pi$, where $K = \int_{-\infty}^{\infty}x^2e^{-x^2}\,dx$. Hence $K = \frac{\pi}{2\sqrt\pi} = \frac{\sqrt\pi}{2} \approx 0.8862$.

> **Solution 11.17**
>
> From $u = x + y$, $v = x - y$: $x = \frac{u + v}{2}$, $y = \frac{u - v}{2}$, so $x^2 + y^2 = \frac{u^2 + v^2}{2}$ and $xy = \frac{u^2 - v^2}{4}$. Then
>
> $5x^2 + 6xy + 5y^2 = 5\cdot\frac{u^2 + v^2}{2} + 6\cdot\frac{u^2 - v^2}{4} = \left(\frac52 + \frac32\right)u^2 + \left(\frac52 - \frac32\right)v^2 = 4u^2 + v^2$.
>
> So $E$ corresponds to $4u^2 + v^2 \le 8$, that is $\frac{u^2}{2} + \frac{v^2}{8} \le 1$: an untilted ellipse with semi-axes $\sqrt2$ and $2\sqrt2$, of area $\pi\cdot\sqrt2\cdot2\sqrt2 = 4\pi$. Since $dA = \tfrac12\,du\,dv$ (Jacobian $-2$, as before), the area of $E$ is $2\pi$.
>
> For the integral, $(x + y)^2 = u^2$, and $\iint_E (x + y)^2\,dA = \frac12\iint_{4u^2 + v^2 \le 8} u^2\,du\,dv$. Scale once more, $u = \sqrt2\,s$, $v = 2\sqrt2\,t$, with Jacobian $\sqrt2\cdot2\sqrt2 = 4$, onto the unit disk: $\iint u^2\,du\,dv = \iint_{s^2 + t^2 \le 1} 2s^2\cdot 4\,ds\,dt = 8\cdot\frac{\pi}{4} = 2\pi$ (using $\iint_{\text{disk}} s^2 = \pi/4$ from Worked example 11.1). So $\iint_E (x + y)^2\,dA = \frac12\cdot 2\pi = \pi$.

## 11.12 Summary

A change of variables in a double integral replaces a region that is awkward in $x, y$ by one that is simple in new coordinates $u, v$, at the price of an exchange rate between areas. For a linear change the exchange rate is constant, and it is the absolute value of the determinant of the matrix of the change: the determinant measures how a linear map scales area. For a curved change the rate varies from point to point; near each point the change is approximately linear, and the rate is the absolute value of the determinant of the matrix of partial derivatives, the Jacobian. The derivation of the course notes makes this precise by approximating each cell of the new coordinate grid by the parallelogram spanned by $x_u\,\Delta u\,\mathbf i + y_u\,\Delta u\,\mathbf j$ and $x_v\,\Delta v\,\mathbf i + y_v\,\Delta v\,\mathbf j$.

- **Jacobian.** $\dfrac{\partial(x, y)}{\partial(u, v)} = \det\begin{bmatrix} x_u & x_v\\ y_u & y_v\end{bmatrix}$, and $dx\,dy = \left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$. The absolute value is there because a negative determinant means reversed orientation, not negative area.
- **Change-of-variables formula.** $\iint_R f\,dx\,dy = \iint_G f\big(x(u,v), y(u,v)\big)\left|\partial(x, y)/\partial(u, v)\right| du\,dv$, for a one-to-one smooth change with nonzero Jacobian (except possibly on the boundary).
- **Three steps.** A: rewrite the integrand; B: supply the area element; C: find the limits from the region, by slicing in the $xy$-picture or by drawing the $uv$-picture, using Method 1 (eliminate $x$, $y$) or Method 2 (substitute the inverse equations) for boundary curves that are not grid curves.
- **Reciprocal rule.** $\dfrac{\partial(x, y)}{\partial(u, v)}\cdot\dfrac{\partial(u, v)}{\partial(x, y)} = 1$ (chain rule plus $\det(AB) = \det A\det B$). Compute whichever is easier, then express the result in $u$ and $v$.
- **Polar coordinates.** $\partial(x, y)/\partial(r, \theta) = r$, so $dA = r\,dr\,d\theta$; and $\partial(r, \theta)/\partial(x, y) = 1/r$.
- **The Gaussian integral.** $\int_{-\infty}^{\infty}e^{-x^2}\,dx = \sqrt\pi$, by squaring, converting to polar coordinates, and using the factor $r$.
- **Three dimensions.** $dV = \left|\partial(x, y, z)/\partial(u, v, w)\right| du\,dv\,dw$ with a $3\times3$ determinant; for spherical coordinates this gives $\rho^2\sin\phi$.

Common mistakes: using $\partial(u, v)/\partial(x, y)$ where its reciprocal is needed; dropping the absolute value; leaving $x$ and $y$ inside the new integral; forgetting that the limits must describe the new region, not the old one; and using a map that folds the region onto itself.

Chapter 12 turns from integrating over regions to integrating along curves, with vector fields, work and line integrals.

## Sources

Course: MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010 (https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). Materials used for this chapter:

- Lecture 18 video transcript, 18.02 Fall 2007 (Denis Auroux): the ellipse example and the scaling $dx\,dy = ab\,du\,dv$; the linear change $u = 3x - 2y$, $v = x + y$ and the factor 5; linear approximation and the Jacobian as the local scaling factor; the absolute value and orientation; polar coordinates as a check; the reciprocal relation between the two Jacobians; the example $\int_0^1\int_0^1 x^2y\,dx\,dy$ with $u = x$, $v = xy$, with limits found both by slicing in the $xy$-picture and by drawing the $uv$-picture.
- 18.02SC Mattuck Notes, *Changing Variables in Multiple Integrals*: Part 1 (the three steps A, B, C, the definition of the Jacobian, Examples 1 and 2); Part 2 (the derivation of the area element through the grid cell $PQRS$ and the cross product); Part 3 (the reciprocal relation, Example 3 with hyperbolas and rays, Methods 1 and 2 for putting in limits, Examples 4 and 5); Part 4 (triple integrals and the $3\times3$ Jacobian, spherical coordinates).
- Recitation 36 (Christine Breiner), Change of Variables: the triangle under $u = 2x - y$, $v = 2x + y$ and the check of the Jacobian against the ratio of areas. Recitation 37, Integral of $\exp(-x^2)$: squaring the integral and polar coordinates. Recitation 38, Change of Variables: the infinite region under $y = 1/x$ with $u = x^2 - y^2$, $v = y/x$.
- Problems and solutions: Polar Coordinates and the Jacobian (Session 54); Change of Variables (Session 53); Change of Variables Example (Session 55).
- Supplementary Problems 3D (Changing Variables in Multiple Integrals) and their solutions; Problem Set 7 (Part I's assignment of Section 3D, and Part II Problems 4 and 5 on area-preserving flows) and its solutions.
- OCW course pages: Session 53 (Change of Variables), Session 54 (Example: Polar Coordinates), Session 55 (Example), Problem Set 7 (Unit 3).

Exercises 3, 4, 5, 6, 9 and 12 are adapted from Supplementary Problems 3D-3, 3D-1, 3D-2, 3D-9, 3D-10 and 3D-5; Exercise 8 from the problems for Session 54; Exercise 11 from the problems for Session 55; Exercise 13 from Recitation 38 and Mattuck's Example 5; Exercise 14 from Part 4 of the notes; Exercise 15 from Problem Set 7, Problems 4 and 5; Exercise 16 builds on Recitation 37. The numbers in all exercises and worked examples are the author's (except where a course example is quoted and attributed), and all solutions are the author's. The proof of $\det(AB) = \det A\det B$ for $2\times2$ matrices, the outline of why cell errors do not accumulate (Section 11.4), the squeeze argument for the improper Gaussian integral, the normal distribution and the probability-density application, and the shear, expansion and squeeze flows of Section 11.10 go beyond the course's own presentation and are the author's.
