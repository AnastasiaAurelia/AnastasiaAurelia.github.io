## 14.1 A closed-curve integral you would rather not compute

Here is a line integral that looks innocent and is not. Let $C$ be the circle of radius $2$ centred at $(3, 1)$, traversed once counterclockwise, and compute the work done along $C$ by the field

$$
\mathbf{F} = \Big\langle\, y\,e^{-x},\ \tfrac12 x^2 - e^{-x} \Big\rangle .
$$

Chapter 12 gave a recipe that always works in principle: parametrize the curve, here by $x = 3 + 2\cos t$, $y = 1 + 2\sin t$ for $0 \le t \le 2\pi$, substitute, and integrate in $t$. Try it and you meet $e^{-3 - 2\cos t}$ multiplied by sines and cosines. That function has no elementary antiderivative. The recipe does not fail, but it leaves you with an integral you cannot finish by hand.

Lecture 22 of 18.02 works an example of exactly this kind (Professor Auroux calls his version "a kind of sadistic example") and shows a second route. When the curve is *closed*, the work around it can be traded for a double integral over the region inside the curve. For the field above, the trade turns the hopeless line integral into the integral of the single function $x$ over a disc, and the answer, $12\pi$, follows from one sentence about centres of mass. Section 14.3 carries this out.

The exchange is called **Green's theorem**, after the English mathematician George Green. It is the first of the integral theorems that occupy the rest of the course. Each of them says the same kind of thing: an integral of a derivative over a region equals an integral of the original quantity over the boundary of that region. You have known the one-dimensional version since your first calculus course. The fundamental theorem of calculus says $\int_a^b f'(x)\,dx = f(b) - f(a)$: integrate a derivative over an interval and you get boundary values. Green's theorem is the two-dimensional version, and the derivative that appears in it is the two-dimensional curl $N_x - M_y$ of Chapter 13.

This chapter states the theorem precisely, uses it to compute work in both directions (double integral to find a line integral, and line integral to find a double integral), proves it in the way the course does, and draws two consequences that matter: a field with zero curl on the whole plane is conservative, and the area of a region can be read off from its boundary alone. That last fact is how the *planimeter*, a mechanical instrument for measuring areas on paper, works.

## 14.2 The statement of Green's theorem

### The ingredients

The course notes "Green's Theorem" list the ingredients before the theorem, and so shall we.

1. A **closed curve** $C$ in the plane: it ends where it starts.
2. The curve is **simple**: it never crosses itself. A circle, an ellipse, the boundary of a triangle are simple. A figure eight is not.
3. The curve is **piecewise smooth**: it is made of finitely many smooth pieces, so a finite number of corners is allowed. The boundary of a square has four corners and qualifies.
4. $R$ is the **region enclosed** by $C$, its *interior*.
5. The curve is **positively oriented**: it is traversed so that the region $R$ is always on your left as you walk along it. For a simple closed curve this means counterclockwise.
6. A vector field $\mathbf{F} = \langle M, N\rangle$ whose components $M(x, y)$ and $N(x, y)$ have continuous first partial derivatives at every point of $C$ **and at every point of $R$**.

The last condition is the one people forget. To *define* the line integral, $\mathbf{F}$ only has to exist on the curve. To *apply Green's theorem*, it must exist and be differentiable on the whole region inside the curve as well. Section 14.5 shows what happens when a single point inside is missing.

Item 5 deserves a second look. "Region on the left" and "counterclockwise" agree for a simple closed curve, but the left-hand rule is the one that generalises. In Chapter 15 regions with holes have several boundary curves, and the left-hand rule tells you that the outer boundary goes counterclockwise while the boundaries of the holes go clockwise.

### The theorem

> **Theorem 14.1 (Green's theorem)**
>
> Let $C$ be a positively oriented, piecewise smooth, simple closed curve in the plane, and let $R$ be the region it encloses. If $\mathbf{F} = \langle M, N\rangle$ has continuous first partial derivatives on an open set containing $R$ and $C$, then $\displaystyle \oint_C M\,dx + N\,dy = \iint_R \big(N_x - M_y\big)\,dA$. In vector notation, $\displaystyle \oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_R \operatorname{curl}\mathbf{F}\,dA$.

Every symbol has appeared before. The small circle on $\oint_C$ is the reminder, introduced in Chapter 12, that $C$ is closed. $M\,dx + N\,dy$ is the differential form of $\mathbf{F}\cdot d\mathbf{r}$: if $d\mathbf{r} = \langle dx, dy\rangle$ then $\mathbf{F}\cdot d\mathbf{r} = M\,dx + N\,dy$. The subscripts are partial derivatives, $N_x = \partial N/\partial x$ and $M_y = \partial M/\partial y$. Their difference is the two-dimensional curl of Chapter 13,

$$
\operatorname{curl}\mathbf{F} = N_x - M_y ,
$$

a function of $x$ and $y$. Finally $dA$ is the area element of Chapter 10, to be replaced by $dy\,dx$, $dx\,dy$ or $r\,dr\,d\theta$ when the double integral is set up.

Auroux stresses in the lecture how strange the statement is. The two sides are computed in completely different ways. On the left, $x$ and $y$ live on the curve and are tied to each other by a parametrization; you end with a single-variable integral in the parameter. On the right, $x$ and $y$ range independently over a two-dimensional region, subject only to bounds; you end with an iterated integral. Even the integrands differ: $M$ and $N$ on the left, a combination of their derivatives on the right. Nothing in Chapters 10 and 12 suggests that the two numbers should be equal. Section 14.4 explains why they are.

### Why counterclockwise?

How does the theorem "know" to prefer counterclockwise curves? Auroux's answer in Lecture 22 is that it is a matched pair of conventions. We *defined* the curl as $N_x - M_y$ rather than $M_y - N_x$; that choice makes counterclockwise rotation positive (the rotation field $\langle -y, x\rangle$, which turns counterclockwise, has curl $+2$). If we had made the opposite choice for the curl, Green's theorem would hold for clockwise curves instead. He jokes that a mathematician from another planet might well use the reversed pair of conventions.

What if your curve runs clockwise? Reversing a curve changes the sign of a line integral (Chapter 12), so

$$
\oint_{C\ \text{clockwise}} \mathbf{F}\cdot d\mathbf{r} = -\oint_{C\ \text{counterclockwise}} \mathbf{F}\cdot d\mathbf{r} = -\iint_R \operatorname{curl}\mathbf{F}\,dA .
$$

Compute with the positive orientation and attach a minus sign at the end.

### A first check: the rotation field

Before trusting a theorem this surprising, test it on a case where both sides are already known. Take the rotation field $\mathbf{F} = \langle -y, x\rangle$ and the circle of radius $a$ centred at the origin, counterclockwise. In Chapter 12 the work around this circle came out as $2\pi a^2$: on the circle $\mathbf{F}$ is tangent to the path with constant length $a$, so the work is $a$ times the length $2\pi a$.

The right-hand side: $M = -y$, $N = x$, so $N_x = 1$, $M_y = -1$ and $\operatorname{curl}\mathbf{F} = 1 - (-1) = 2$, a constant. The double integral of a constant is the constant times the area:

$$
\iint_R 2\,dA = 2\cdot \pi a^2 = 2\pi a^2 .
$$

The two sides agree. The same calculation explains a coincidence noticed in Chapter 12. There the work of $\langle -y, x\rangle$ around the boundary of a sector of angle $\pi/3$ in a disc of radius $2$ came out as $4\pi/3$, which "happened" to be twice the sector's area $\tfrac12\cdot 2^2\cdot\tfrac{\pi}{3} = 2\pi/3$. Green's theorem says it had to: the curl is $2$ everywhere, so for this field the work around any positively oriented simple closed curve is exactly twice the enclosed area.

<!-- visual:f14-1 -->

The figure shows the ingredients. In the left panel a region $R$ is shaded and its boundary $C$ carries arrowheads; at three points a small "left-hand" marker points from the curve into the region, showing that the region is on the left of the direction of travel. The middle panel shows the same region with the boundary reversed, and the label reminds you that the integral changes sign. The right panel shows a figure eight: it is closed but not simple, so Theorem 14.1 does not apply to it as a single curve. Notice that the theorem is about a pair, a region together with its boundary, and the orientation is fixed by the region.

### Intuition: the work around a big loop is the sum of the work around tiny loops

Why should work around the edge be related to anything inside? Here is a picture that the proof will make precise.

Lay a fine grid of small squares over the region, like floor tiles. Walk around each tile counterclockwise and record the work done by $\mathbf{F}$ on that little walk. Now add up the numbers for all the tiles. Look at an edge shared by two neighbouring tiles: one tile walks it upward, its neighbour walks it downward. The two contributions are equal and opposite, so they cancel. Every interior edge cancels in this way. What survives are the edges on the outside, all traversed with the region on the left. So the sum of the tile circulations is the work around the outer boundary.

Now estimate a single tile. Take the square with lower left corner $(x_0, y_0)$ and side $h$. On the bottom edge, walked to the right, the work is about $M(x_0, y_0)\,h$. On the top edge, walked to the left, it is about $-M(x_0, y_0 + h)\,h$. Their sum is

$$
-\big(M(x_0, y_0 + h) - M(x_0, y_0)\big)\,h \approx -M_y(x_0, y_0)\,h\cdot h = -M_y\,h^2 ,
$$

using the linear approximation $M(x_0, y_0 + h) - M(x_0, y_0) \approx M_y\,h$ from Chapter 5. In the same way the right edge (walked upward) and the left edge (walked downward) contribute about $N(x_0 + h, y_0)h - N(x_0, y_0)h \approx N_x\,h^2$. The tile's circulation is therefore

$$
\text{circulation around a tile} \approx (N_x - M_y)\,h^2 = \operatorname{curl}\mathbf{F}\cdot(\text{area of the tile}) .
$$

This is the meaning of curl from Chapter 13: circulation per unit area around a small loop. Adding over all tiles turns the right-hand side into a Riemann sum for $\iint_R \operatorname{curl}\mathbf{F}\,dA$, and the left-hand side, after the cancellations, into the work around $C$.

The analogy has limits, and it is worth saying where. Square tiles do not fit a curved boundary exactly: near the edge they stick out or fall short. And the approximations "$\approx$" have errors on every tile; for the argument to be a proof, one must show that the total error goes to zero as $h \to 0$ even though the number of tiles grows like $1/h^2$. The proof in Section 14.4 avoids both difficulties by computing exactly on simple pieces rather than approximately on tiles.

### Verifying both sides on a triangle

The rotation field had constant curl, which makes the right-hand side too easy to be a serious test. Here is one where both sides take real work.

> **Worked example 14.1: both sides of Green's theorem on a triangle**
>
> Let $\mathbf{F} = \langle xy,\ x^2\rangle$ and let $C$ be the boundary of the triangle $R$ with vertices $(0, 0)$, $(2, 0)$, $(2, 2)$, traversed counterclockwise: right along the $x$-axis, up the vertical side, then back along the diagonal $y = x$.
>
> *Right-hand side.* $N_x = 2x$ and $M_y = x$, so $\operatorname{curl}\mathbf{F} = 2x - x = x$. The triangle is described by $0 \le x \le 2$, $0 \le y \le x$, so $\displaystyle \iint_R x\,dA = \int_0^2 \int_0^x x\,dy\,dx = \int_0^2 x^2\,dx = \tfrac83$.
>
> *Left-hand side, bottom edge* $C_1$: $y = 0$, so $dy = 0$ and $M = xy = 0$. Contribution $0$.
>
> *Right edge* $C_2$: $x = 2$, $dx = 0$, $y$ runs from $0$ to $2$. Only $N\,dy = 4\,dy$ survives: $\int_0^2 4\,dy = 8$.
>
> *Diagonal* $C_3$: from $(2, 2)$ back to $(0, 0)$. Use $x = y = s$ with $s$ running from $2$ down to $0$, so $dx = dy = ds$ and $M\,dx + N\,dy = s^2\,ds + s^2\,ds = 2s^2\,ds$. Contribution $\displaystyle \int_2^0 2s^2\,ds = -\tfrac{16}{3}$.
>
> Total: $0 + 8 - \tfrac{16}{3} = \tfrac83$. The two sides agree, $\tfrac83 \approx 2.667$.

Two habits from this example are worth keeping. First, on a horizontal edge $dy = 0$ and on a vertical edge $dx = 0$, so half of $M\,dx + N\,dy$ disappears there. Second, a leg traversed "backwards" is handled by letting the parameter run backwards, from $2$ to $0$; there is no need to remember a separate sign rule.

### Only for closed curves

Lecture 22 issues a warning that is easy to state and easy to violate: Green's theorem is **only for closed curves**. If a problem asks for the work along a curve from one point to a different point, there is no region and no theorem. You either parametrize and compute, or, as Auroux suggests, you *close the path* by adding a convenient extra curve, apply Green's theorem to the closed curve, and subtract the extra piece. Worked example 14.4 does exactly that.

## 14.3 Using Green's theorem to compute work

Green's theorem can be read in two directions. Read from left to right, it replaces an awkward line integral by a double integral; read from right to left, it replaces a double integral by a line integral. The recitation on the area under a cycloid points out that by the end of the session you will have done both. This section reads it left to right.

The workflow has four steps.

1. Check the hypotheses: closed, simple, piecewise smooth curve; $\mathbf{F}$ differentiable on the whole enclosed region.
2. Fix the orientation: if the curve runs clockwise, plan to put a minus sign on the answer.
3. Identify $M$ (the coefficient of $dx$) and $N$ (the coefficient of $dy$), and compute $N_x - M_y$. This is where the simplification usually happens.
4. Evaluate the double integral, using whatever Chapters 10 and 11 offer: a good order of integration, polar coordinates, symmetry, or a known area or centre of mass.

### The opening example, finished

> **Worked example 14.2: the integral of Section 14.1**
>
> $C$ is the circle of radius $2$ centred at $(3, 1)$, counterclockwise, and $M = y\,e^{-x}$, $N = \tfrac12 x^2 - e^{-x}$. Both are differentiable everywhere, so the hypotheses hold.
>
> *The curl.* $N_x = x + e^{-x}$ (the derivative of $-e^{-x}$ is $+e^{-x}$) and $M_y = e^{-x}$. So $N_x - M_y = x$: the exponentials, which made the line integral impossible, cancel.
>
> *The double integral.* Green's theorem gives $\displaystyle \oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_R x\,dA$ over the disc $R$ of radius $2$ centred at $(3, 1)$.
>
> *Using the centre of mass.* Chapter 10 defined the $x$-coordinate of the centre of mass of a region with density $1$ as the average value of $x$: $\displaystyle \bar x = \frac{1}{\text{Area}(R)}\iint_R x\,dA$. Rearranged, $\displaystyle \iint_R x\,dA = \text{Area}(R)\cdot\bar x$. The disc is symmetric about its centre, so $\bar x = 3$; its area is $\pi\cdot 2^2 = 4\pi$.
>
> *Answer.* $\displaystyle \oint_C \mathbf{F}\cdot d\mathbf{r} = 4\pi\cdot 3 = 12\pi \approx 37.699$.
>
> *Sanity check.* A computer evaluating the original line integral numerically, by the parametrization $x = 3 + 2\cos t$, $y = 1 + 2\sin t$, returns $37.6991\ldots$, in agreement.

The lecture's version uses the unit circle centred at $(2, 0)$ and the same field, and gets $\pi\cdot 2 = 2\pi$; the recitation "An Off Center Circle" uses a disc of radius $a$ centred at $(a, 0)$ and a curl of $4x$, and gets $4\cdot\pi a^2\cdot a = 4\pi a^3$. In each case the centre of mass replaces a page of integration. Notice what made this work: the vertical position of the centre, $y = 1$, never entered, because the curl contained no $y$.

### Polar coordinates on the right-hand side

When the curve is a circle centred at the origin and the curl depends on $x^2 + y^2$, the double integral is a natural candidate for polar coordinates. The next example also computes the line integral directly, so that you can compare the effort.

> **Worked example 14.3: a circulation, two ways**
>
> Find $\displaystyle \oint_C -y^3\,dx + x^3\,dy$ where $C$ is the circle $x^2 + y^2 = 4$, counterclockwise.
>
> *By Green's theorem.* $M = -y^3$, $N = x^3$, so $N_x - M_y = 3x^2 - (-3y^2) = 3(x^2 + y^2) = 3r^2$. In polar coordinates $dA = r\,dr\,d\theta$ (Chapter 10), and $\displaystyle \iint_R 3r^2\,dA = \int_0^{2\pi}\int_0^2 3r^3\,dr\,d\theta = 2\pi\cdot\tfrac34\cdot 2^4 = 24\pi$.
>
> *Directly.* Parametrize $x = 2\cos t$, $y = 2\sin t$, $0 \le t \le 2\pi$. Then $dx = -2\sin t\,dt$ and $dy = 2\cos t\,dt$, so $-y^3\,dx = -8\sin^3 t\,(-2\sin t)\,dt = 16\sin^4 t\,dt$ and $x^3\,dy = 8\cos^3 t\cdot 2\cos t\,dt = 16\cos^4 t\,dt$. The integral is $\displaystyle 16\int_0^{2\pi}(\sin^4 t + \cos^4 t)\,dt$.
>
> To integrate $\sin^4 t$, square the half-angle formula $\sin^2 t = \tfrac12(1 - \cos 2t)$: $\sin^4 t = \tfrac14(1 - 2\cos 2t + \cos^2 2t) = \tfrac14\big(1 - 2\cos 2t + \tfrac12 + \tfrac12\cos 4t\big) = \tfrac38 - \tfrac12\cos 2t + \tfrac18\cos 4t$. Over a full period the cosines integrate to zero, so $\int_0^{2\pi}\sin^4 t\,dt = \tfrac38\cdot 2\pi = \tfrac{3\pi}{4}$, and $\cos^4 t$ gives the same. The line integral is $16\cdot\tfrac{3\pi}{2} = 24\pi$.
>
> Both routes give $24\pi \approx 75.40$. The answer is positive, as it must be: the curl $3r^2$ is positive everywhere except at the origin.

The last remark is a small theorem in disguise. Because the curl of this field is positive away from the origin, *every* positively oriented simple closed curve has positive circulation, whatever its shape. The course's problem "Using Green's Theorem" asks you to prove such a statement for another field, and Exercise 11 does the same. Without Green's theorem a claim about all closed curves at once would be very hard even to approach.

### Closing an open path

> **Worked example 14.4: work along a semicircle, by closing the path**
>
> Let $\mathbf{F} = \langle x^2 - y^3,\ x^3 + x\rangle$ and let $C_1$ be the upper half of the unit circle, from $(1, 0)$ to $(-1, 0)$. Find $\displaystyle \int_{C_1}\mathbf{F}\cdot d\mathbf{r}$.
>
> $C_1$ is not closed, so Green's theorem does not apply to it. Add the segment $C_2$ of the $x$-axis from $(-1, 0)$ back to $(1, 0)$. Then $C_1$ followed by $C_2$ is a closed curve around the upper half-disc $R$, and it is positively oriented: walking leftwards along the top arc, the half-disc lies below you, which is on your left.
>
> *Green's theorem for the closed curve.* $N_x - M_y = (3x^2 + 1) - (-3y^2) = 3(x^2 + y^2) + 1 = 3r^2 + 1$. In polar coordinates the half-disc is $0 \le r \le 1$, $0 \le \theta \le \pi$: $\displaystyle \iint_R (3r^2 + 1)\,dA = \int_0^{\pi}\int_0^1 (3r^3 + r)\,dr\,d\theta = \pi\Big(\tfrac34 + \tfrac12\Big) = \tfrac{5\pi}{4}$.
>
> *The added segment.* On $C_2$, $y = 0$ and $dy = 0$, so $\mathbf{F}\cdot d\mathbf{r} = M\,dx = x^2\,dx$, with $x$ from $-1$ to $1$: $\int_{-1}^1 x^2\,dx = \tfrac23$.
>
> *Subtract.* $\displaystyle \int_{C_1} = \oint_{C_1 + C_2} - \int_{C_2} = \tfrac{5\pi}{4} - \tfrac23 \approx 3.9270 - 0.6667 = 3.2603$.
>
> *Check.* Parametrizing the arc by $x = \cos t$, $y = \sin t$, $0 \le t \le \pi$, and integrating numerically gives $3.2603$. By hand, the direct route needs $\int\sin^4 t\,dt$, $\int\cos^4 t\,dt$ and $\int\cos^2 t\sin t\,dt$; it can be done, but Green's theorem needs only $\int r^3\,dr$.

The added piece should be one on which the line integral is easy. A segment of an axis is usually best, because one of $dx$, $dy$ vanishes and the other coordinate is constant.

### Choosing the curve: the largest possible circulation

Green's theorem also answers questions in which the *curve* is the unknown. Recitation 46 ("Application of Green's Theorem") asks for the simple closed curve that minimizes a certain circulation. Here is a version with a maximum.

> **Worked example 14.5: which loop collects the most work?**
>
> Among all positively oriented simple closed curves $C$, find the one that maximizes $\displaystyle I(C) = \oint_C \tfrac13 y^3\,dx + \big(9x - \tfrac13 x^3\big)\,dy$, and find the maximum.
>
> *Turn it into a question about regions.* $N_x - M_y = (9 - x^2) - y^2 = 9 - x^2 - y^2$, so $\displaystyle I(C) = \iint_R (9 - x^2 - y^2)\,dA$, where $R$ is the region enclosed by $C$.
>
> *Read off the best region.* The integrand is positive inside the circle $x^2 + y^2 = 9$ and negative outside it. Any region that leaves out part of the disc of radius $3$ loses some positive contribution; any region that includes points outside that disc picks up negative contributions. So the maximum is attained when $R$ is exactly the disc $x^2 + y^2 \le 9$, that is, when $C$ is the circle of radius $3$ centred at the origin, counterclockwise.
>
> *The maximum value.* $\displaystyle \iint_R (9 - r^2)\,dA = \int_0^{2\pi}\int_0^3 (9r - r^3)\,dr\,d\theta = 2\pi\Big(\tfrac{81}{2} - \tfrac{81}{4}\Big) = \tfrac{81\pi}{2} \approx 127.2$.

The recitation makes a point worth repeating. It is tempting to think the extreme value is attained by shrinking the curve to nothing, but that only gives $0$. A well-placed large curve does better: here it collects $81\pi/2$. The general principle is that you want to enclose where the curl is positive and avoid where it is negative. When the set where the curl is positive is a single region bounded by a simple closed curve, as here, the optimal boundary is exactly the curve where the curl changes sign. (If the positive set has several separate pieces, no single simple closed curve can collect all of them for free, and the problem is harder.)

<!-- visual:f14-2 -->

The figure colours the plane by the value of the curl $9 - x^2 - y^2$: warm where it is positive, cool where it is negative, with the zero level, the circle of radius $3$, drawn as a heavy curve. Two other candidate loops are drawn, one too small and one that strays outside, each labelled with its circulation. Look at how the shading tells you, before any computation, which loop wins.

### Experiment: Green's theorem on any polygon

In the interactive below you can drag the five vertices of a polygon and choose a field from a list. The readouts show the line integral around the polygon, computed edge by edge exactly as in Worked example 14.1, and the double integral of the curl over the polygon, computed independently by numerical integration over the region. Drag a vertex and watch both numbers change together. Then do two things that the theorem predicts: drag a vertex across an edge so that the polygon crosses itself (the readout reports that the curve is no longer simple), and choose the vortex field $\langle -y, x\rangle/(x^2 + y^2)$ and move the polygon until it surrounds the origin (the double integral is reported as unavailable, and the line integral jumps to $2\pi$). Section 14.5 explains that jump.

<!-- visual:i14-1 -->

## 14.4 Why Green's theorem is true: a sketch of the proof

Lecture 22 proves Green's theorem in three moves, and the course notes "Green's Theorem: Sketch of Proof" give a variant of the last move. We follow the lecture and then explain the variant. The goal is to show

$$
\oint_C M\,dx + N\,dy = \iint_R (N_x - M_y)\,dA
$$

for a positively oriented simple closed curve $C$ around a region $R$.

### Step 1: one component at a time

Both sides of the formula split into an $M$ part and an $N$ part. The left side is $\oint_C M\,dx + \oint_C N\,dy$, and the right side is $\iint_R (-M_y)\,dA + \iint_R N_x\,dA$. So it is enough to prove the two separate identities

$$
\oint_C M\,dx = -\iint_R M_y\,dA \qquad\text{and}\qquad \oint_C N\,dy = \iint_R N_x\,dA .
$$

Adding them gives Green's theorem. The first identity is Green's theorem for the field $\langle M, 0\rangle$, which has only an $x$-component; the second is Green's theorem for $\langle 0, N\rangle$. The two proofs are mirror images (exchange the roles of $x$ and $y$), so we prove the first in detail and the second in Exercise 12.

Why is this a simplification? Because, as you will see in Step 3, a field with only an $x$-component does no work along vertical segments. That kills two of the four sides of the region we are about to use.

### Step 2: cutting the region into pieces

The region inside a complicated curve may be awkward to describe with bounds. So cut it into simpler pieces. Suppose a cut divides $R$ into two regions $R_1$ and $R_2$, and let $C_1$ and $C_2$ be their positively oriented boundaries. Each of $C_1$ and $C_2$ consists of part of the original curve $C$ plus the cut.

Suppose we have already proved the identity for each piece:

$$
\oint_{C_1} M\,dx = -\iint_{R_1} M_y\,dA, \qquad \oint_{C_2} M\,dx = -\iint_{R_2} M_y\,dA .
$$

Add the two equations. On the right, the double integrals over $R_1$ and $R_2$ add up to the double integral over $R$, because the pieces do not overlap (except along the cut, which has zero area). On the left, $C_1$ and $C_2$ together cover all of $C$, *plus the cut twice*. But the cut is traversed in opposite directions: $R_1$ is on the left of $C_1$ and $R_2$ is on the left of $C_2$, and the cut has $R_1$ on one side and $R_2$ on the other. So if $C_1$ goes up the cut, $C_2$ comes down it. Reversing a path changes the sign of a line integral, so the two contributions from the cut cancel exactly. What remains is

$$
\oint_{C_1} M\,dx + \oint_{C_2} M\,dx = \oint_C M\,dx ,
$$

and hence $\oint_C M\,dx = -\iint_R M_y\,dA$. The same argument works for any number of pieces: every internal cut is traversed twice, once in each direction, and cancels. This is precisely the floor-tile cancellation of Section 14.2, now with exact equalities.

So it is enough to prove the identity for pieces of a convenient shape. The convenient shape is the one that makes the double integral easy to set up.

### Step 3: vertically simple regions

A region is **vertically simple** if it can be described as

$$
a \le x \le b, \qquad f_1(x) \le y \le f_2(x)
$$

for some numbers $a < b$ and functions $f_1 \le f_2$ that are continuous and piecewise smooth (so that the boundary is a piecewise smooth curve): a vertical line at any $x$ between $a$ and $b$ meets the region in a single segment, from the lower boundary $y = f_1(x)$ to the upper boundary $y = f_2(x)$. These are exactly the regions over which Chapter 10 set up integrals in the order $dy\,dx$. The lecture's picture is a pumpkin-shaped region cut by vertical lines into five vertically simple pieces.

<!-- visual:f14-3 -->

The figure has two panels. In the left panel a region is split by a vertical cut into $R_1$ and $R_2$; their boundaries are drawn slightly offset from each other along the cut so you can see the two opposite arrows there. In the right panel a single vertically simple region is drawn with its four boundary pieces labelled: the lower curve $C_1$ (left to right), the right side $C_2$ (upward), the upper curve $C_3$ (right to left) and the left side $C_4$ (downward). Either side may shrink to a point.

Now compute both sides of $\oint_C M\,dx = -\iint_R M_y\,dA$ for such a region, where $C$ is its boundary, counterclockwise.

**The line integral.** Go around the four pieces in order.

- On $C_1$, the lower curve, $y = f_1(x)$ and $x$ runs from $a$ to $b$. Use $x$ itself as the parameter: $\int_{C_1} M\,dx = \int_a^b M(x, f_1(x))\,dx$.
- On $C_2$, the right side, $x = b$ is constant, so $dx = 0$ and $\int_{C_2} M\,dx = 0$. (This is the payoff of Step 1: the term $N\,dy$, which would not vanish here, has been set aside.)
- On $C_3$, the upper curve, $y = f_2(x)$, but $x$ now runs backwards from $b$ to $a$: $\int_{C_3} M\,dx = \int_b^a M(x, f_2(x))\,dx = -\int_a^b M(x, f_2(x))\,dx$.
- On $C_4$, the left side, $x = a$ is constant, so again $\int_{C_4} M\,dx = 0$.

Adding up:

$$
\oint_C M\,dx = \int_a^b M(x, f_1(x))\,dx - \int_a^b M(x, f_2(x))\,dx = \int_a^b \Big[M(x, f_1(x)) - M(x, f_2(x))\Big]\,dx .
$$

We cannot evaluate this further, because $M$, $f_1$ and $f_2$ are arbitrary. But we do not need to; we only need to show that the other side gives the same expression.

**The double integral.** Set it up in the order $dy\,dx$, which is what the shape of the region invites:

$$
-\iint_R M_y\,dA = -\int_a^b\left(\int_{f_1(x)}^{f_2(x)} \frac{\partial M}{\partial y}(x, y)\,dy\right)dx .
$$

In the inner integral $x$ is held fixed, and we integrate a $y$-derivative with respect to $y$. By the fundamental theorem of calculus in one variable, the result is $M$ evaluated at the two ends:

$$
\int_{f_1(x)}^{f_2(x)} \frac{\partial M}{\partial y}(x, y)\,dy = M(x, f_2(x)) - M(x, f_1(x)) .
$$

So

$$
-\iint_R M_y\,dA = -\int_a^b \Big[M(x, f_2(x)) - M(x, f_1(x))\Big]\,dx = \int_a^b \Big[M(x, f_1(x)) - M(x, f_2(x))\Big]\,dx ,
$$

which is exactly the line integral. The identity holds on every vertically simple region.

**Putting the steps together.** Cut a general region into vertically simple pieces; the identity holds on each piece (Step 3) and therefore on the whole region (Step 2). The mirror-image argument, with *horizontally* simple pieces, proves $\oint_C N\,dy = \iint_R N_x\,dA$. Adding the two identities (Step 1) gives Green's theorem.

Look at what the proof actually used. The only calculus fact was the fundamental theorem of calculus, applied in the inner integral. That is why Green's theorem deserves to be called the two-dimensional fundamental theorem: the inner integral of a derivative produces boundary values, and the boundary values, assembled around the region, are the line integral.

> **Worked example 14.6: the identity on a rectangle, with numbers**
>
> Take $M = xy^2$ and the rectangle $0 \le x \le 2$, $0 \le y \le 1$, counterclockwise.
>
> *Line integral* $\oint_C M\,dx$. The vertical sides contribute $0$ because $dx = 0$. On the bottom, $y = 0$, so $M = 0$: contribution $0$. On the top, $y = 1$ and $x$ runs from $2$ to $0$: $\int_2^0 x\,dx = -2$. Total $-2$.
>
> *Double integral* $-\iint_R M_y\,dA$. $M_y = 2xy$, so $\displaystyle -\int_0^2\int_0^1 2xy\,dy\,dx = -\int_0^2 x\,dx = -2$.
>
> Both sides equal $-2$. In the language of the proof: $f_1 = 0$, $f_2 = 1$, and $\int_0^2 [M(x, 0) - M(x, 1)]\,dx = \int_0^2 (0 - x)\,dx = -2$.

### The rectangle version in the course notes

The notes "Green's Theorem: Sketch of Proof" take a slightly different route through Steps 2 and 3. They first prove the $M\,dx$ identity on a rectangle $a \le x \le b$, $c \le y \le d$, which is the special case $f_1(x) = c$, $f_2(x) = d$ of Step 3. They then observe that when rectangles sharing edges are added, the shared edges cancel, so Green's theorem holds on any region made of rectangles. Since any region can be approximated as closely as we like by a union of small rectangles, they conclude that Green's theorem holds in general.

The advantage of rectangles is that they are simple in both directions at once, so the same pieces serve for the $M\,dx$ part and the $N\,dy$ part. The disadvantage is the approximation step: a union of rectangles has a staircase boundary, not the curve $C$, and one has to argue that the line integral along the staircase approaches the line integral along $C$. The vertically simple regions of the lecture avoid that limit, because they can follow a curved boundary exactly.

### How rigorous is this?

The course calls this a *sketch*, and it is honest to say what has been skipped.

- The proof assumes that $R$ *can* be cut into finitely many vertically simple pieces, and also into finitely many horizontally simple pieces. That is true for the regions met in practice (polygons, discs, regions bounded by finitely many graphs), but there are strange simple closed curves, for example ones that wiggle infinitely often, for which it fails. A full proof for every piecewise smooth simple closed curve requires more work.
- In Step 2 the pieces used for the $M\,dx$ part and the $N\,dy$ part may differ. That is fine: each identity is proved separately for the whole region before they are added.
- The proof uses that $M_y$ and $N_x$ are continuous on all of $R$, so that the double integrals exist and the fundamental theorem of calculus applies on every vertical segment. That is where the hypothesis "differentiable on the whole region" enters, and Section 14.5 shows it cannot be dropped.

None of this affects the computations in this chapter, and every region you will meet in the course can be cut as required.

## 14.5 Curl zero implies conservative

### The gap Chapter 13 left open

Chapter 13 introduced the test "$N_x = M_y$", that is $\operatorname{curl}\mathbf{F} = 0$, for whether $\mathbf{F} = \langle M, N\rangle$ is a gradient field. One direction is easy: if $\mathbf{F} = \nabla f$, then $M = f_x$ and $N = f_y$, and $N_x = f_{yx} = f_{xy} = M_y$ because the mixed partial derivatives of a function with continuous second derivatives are equal ($f$ has continuous second derivatives here, since $f_x = M$ and $f_y = N$ have continuous first partials). The converse, that zero curl *guarantees* a potential, is the useful direction, because it lets a single derivative computation certify path independence. Auroux opens Lecture 22 by recalling this test and closes the gap with Green's theorem. The course notes "Green's Theorem and Conservative Fields" state the result as a theorem.

> **Theorem 14.2 (curl test on the whole plane)**
>
> Let $\mathbf{F} = \langle M, N\rangle$ be defined and have continuous first partial derivatives at every point of the plane. Then $\mathbf{F}$ is conservative if and only if $\operatorname{curl}\mathbf{F} = N_x - M_y = 0$ everywhere.

Recall from Chapter 13 that *conservative* means that the work around every closed curve is zero, and that this is equivalent to path independence and to $\mathbf{F}$ being a gradient field.

**Proof that zero curl implies conservative.** Let $C$ be a simple closed curve. If it runs clockwise, reverse it; that only changes the sign of the work, and we are about to show the work is zero. With $C$ positively oriented, let $R$ be the region inside. The field is differentiable on all of $R$, because it is differentiable on the whole plane. So Green's theorem applies:

$$
\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_R \operatorname{curl}\mathbf{F}\,dA = \iint_R 0\,dA = 0 .
$$

A student asked in the lecture about a closed curve that crosses itself, like a figure eight. Auroux admits that the argument as stated does not cover it, and gives the fix: cut the curve at the crossing into two loops, each of which is a simple closed curve. Orient each loop counterclockwise where necessary, apply the argument to each, and add. The work around each loop is zero, so the work around the figure eight is zero too. A curve with finitely many self-crossings is handled the same way, one loop at a time. This argument is a sketch for such curves, though: a closed curve that retraces part of itself or crosses itself infinitely often is not covered by it.

The following route covers every closed curve at once, because it never mentions self-crossings: it builds a potential, and a gradient field has zero work around every closed curve by Chapter 13. (Define $f(x_1, y_1)$ as the work along the broken-line path from the origin that runs first horizontally to $(x_1, 0)$ and then vertically to $(x_1, y_1)$, as in the potential construction of Chapter 13. Differentiating in $y_1$ gives $f_y = N$ at once. For $f_x = M$, compare with the path that goes first vertically and then horizontally: the two paths together bound a rectangle (if $x_1 = 0$ or $y_1 = 0$ the two paths coincide and there is nothing to check), which is a simple closed curve, so Green's theorem on that rectangle says they give the same work, and differentiating the second form in $x_1$ gives $f_x = M$. So $f$ is a potential for $\mathbf{F}$, and $\mathbf{F}$ is conservative.)

**Proof that conservative implies zero curl.** This is the argument of the course notes, and it uses Green's theorem in the other direction. Suppose $\mathbf{F}$ is conservative, and suppose, for contradiction, that the curl is not zero at some point $P_0$; say $\operatorname{curl}\mathbf{F}(P_0) = c > 0$ (the case $c < 0$ is the same with signs reversed). The curl is continuous, so it stays above $c/2$ on some small disc $D$ of radius $\delta > 0$ around $P_0$. Let $C$ be the boundary circle of $D$, counterclockwise. Then

$$
\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_D \operatorname{curl}\mathbf{F}\,dA \ \ge\ \frac{c}{2}\cdot\pi\delta^2 \ >\ 0 ,
$$

which contradicts the assumption that the work around every closed curve is zero. So the curl is zero everywhere. ∎

The notes put the key step in one line: the only way for the integral of the curl to be $0$ over *every* region is for the curl itself to be $0$. The small-disc argument is what makes "the only way" precise.

### A test that also measures

Green's theorem gives more than a yes-or-no test. When the curl is not zero, it tells you how much work a loop collects.

> **Worked example 14.7: constant curl means work proportional to area**
>
> Let $\mathbf{F} = \langle 3x^2 y + k\,y,\ x^3 + 2x\rangle$, where $k$ is a constant.
>
> *The curl.* $N_x = 3x^2 + 2$ and $M_y = 3x^2 + k$, so $\operatorname{curl}\mathbf{F} = 2 - k$, a constant.
>
> *When is the field conservative?* $\mathbf{F}$ is a polynomial field, defined and differentiable on the whole plane, so Theorem 14.2 applies: $\mathbf{F}$ is conservative exactly when $k = 2$. In that case a potential is $f = x^3 y + 2xy$; check: $f_x = 3x^2 y + 2y = M$ and $f_y = x^3 + 2x = N$.
>
> *When it is not.* For any positively oriented simple closed curve $C$ around a region $R$, $\displaystyle \oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_R (2 - k)\,dA = (2 - k)\cdot\text{Area}(R)$. Take $k = 5$ and the ellipse $\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1$, whose area is $\pi\cdot 3\cdot 2 = 6\pi$ (Worked example 14.8 derives this). The work counterclockwise is $(2 - 5)\cdot 6\pi = -18\pi \approx -56.55$; clockwise it is $+18\pi$.

### What goes wrong with a hole

Lecture 22 then returns to the field from the problem sets that had zero curl and yet was *not* conservative:

$$
\mathbf{G} = \Big\langle \frac{-y}{x^2 + y^2},\ \frac{x}{x^2 + y^2} \Big\rangle .
$$

Chapter 13 showed that $\operatorname{curl}\mathbf{G} = 0$ at every point where $\mathbf{G}$ is defined, which is every point except the origin, and yet the work around the unit circle, counterclockwise, is $2\pi$. Does that contradict Theorem 14.2 or Green's theorem?

It does not, because a hypothesis fails. Theorem 14.2 requires $\mathbf{F}$ to be defined on the *whole plane*; $\mathbf{G}$ is not defined at the origin. And Green's theorem for the unit circle requires $\mathbf{G}$ to be differentiable on the whole unit disc; the origin is inside the disc and $\mathbf{G}$ does not exist there. You cannot apply Green's theorem to $\mathbf{G}$ on any curve that encloses the origin.

Auroux offers a way to think about it, and then immediately warns that it is only a way of thinking: it is as if the curl, zero everywhere else, became "infinite" at the origin in such a way that its double integral is $2\pi$ rather than $0$. Taken literally that makes no sense, and he points out why it is worse than "we cannot compute it". If you tried to repair the curl by assigning it some value at the origin, any value at all, the double integral of a function that is zero except at a single point would still be $0$. The curl at the origin is not merely unknown; it is undefined, and no single value would rescue Green's theorem.

Contrast a circle that does *not* surround the origin, say the circle of radius $2$ centred at $(3, 0)$. The closed disc it bounds stays at distance at least $1$ from the origin, so $\mathbf{G}$ is differentiable on the whole disc and Green's theorem applies: the work is $\iint 0\,dA = 0$. A numerical evaluation of the line integral confirms it.

So the domain matters, and in a precise way: what matters is whether the curve encloses a point where the field is undefined. Chapter 15 makes this precise with the *extended* Green's theorem for regions with holes and with the notion of a *simply connected* region, a region without holes, on which "curl zero implies conservative" holds again.

## 14.6 Area from a line integral

### Reading the theorem from right to left

So far the double integral has been the easy side. Now reverse the roles. Suppose we want the double integral and the boundary is what we know. The most important double integral of all is the area, $\iint_R 1\,dA$. Green's theorem turns it into a line integral as soon as we find a field whose curl is $1$:

$$
N_x - M_y = 1 \quad\Longrightarrow\quad \oint_C M\,dx + N\,dy = \iint_R 1\,dA = \text{Area}(R) .
$$

There are many such fields. Three simple ones:

| choice of $\langle M, N\rangle$ | curl $N_x - M_y$ | area formula |
|---|---|---|
| $\langle 0,\ x\rangle$ | $1 - 0 = 1$ | $\displaystyle \text{Area} = \oint_C x\,dy$ |
| $\langle -y,\ 0\rangle$ | $0 - (-1) = 1$ | $\displaystyle \text{Area} = -\oint_C y\,dx$ |
| $\langle -\tfrac12 y,\ \tfrac12 x\rangle$ | $\tfrac12 + \tfrac12 = 1$ | $\displaystyle \text{Area} = \tfrac12\oint_C x\,dy - y\,dx$ |

In each case $C$ is positively oriented. The recitation on the cycloid mentions the first two as "two options"; the course example "Finding Area Using Line Integrals" uses the first one for the unit disc. The third is the average of the first two, and it is the one that is symmetric in $x$ and $y$.

All three must give the same number for a closed curve, which is a small surprise in itself. The first two differ by $\oint_C (x\,dy + y\,dx)$, and $x\,dy + y\,dx = d(xy)$ is an exact differential: the field $\langle y, x\rangle$ is the gradient of $xy$, so by Chapter 13 its work around any closed curve is zero. Along a curve that is *not* closed, however, the three integrals usually disagree. Hold on to that fact; it explains the behaviour of the planimeter below.

The third formula also explains the sector of Chapter 12 once more: $\oint_C -y\,dx + x\,dy$ is twice $\tfrac12\oint_C x\,dy - y\,dx$, that is, twice the area.

### The ellipse

> **Worked example 14.8: the area of an ellipse from its boundary**
>
> Find the area enclosed by the ellipse $\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1$.
>
> *Parametrize the boundary positively.* $x = 3\cos t$, $y = 2\sin t$, $0 \le t \le 2\pi$, goes counterclockwise. Then $dx = -3\sin t\,dt$ and $dy = 2\cos t\,dt$.
>
> *Use the symmetric formula.* $x\,dy - y\,dx = 3\cos t\cdot 2\cos t\,dt - 2\sin t\cdot(-3\sin t)\,dt = 6(\cos^2 t + \sin^2 t)\,dt = 6\,dt$.
>
> *Integrate.* $\displaystyle \text{Area} = \tfrac12\int_0^{2\pi} 6\,dt = 6\pi \approx 18.85$.
>
> The same computation with semi-axes $a$ and $b$ gives $x\,dy - y\,dx = ab\,dt$ and area $\tfrac12\cdot 2\pi ab = \pi ab$. Sanity check: for $a = b = 1$ this is $\pi$, the area of the unit disc found in the course example with $\oint_C x\,dy = \int_0^{2\pi}\cos^2\theta\,d\theta = \pi$.

The symmetric formula earned its place here: $\cos^2 t + \sin^2 t$ collapsed to $1$ and there was nothing left to integrate. With $\oint x\,dy$ alone you would have had to integrate $6\cos^2 t$, which needs a half-angle formula.

### Polygons: the shoelace formula

*Beyond the course:* the same idea gives a formula for the area of any polygon from the coordinates of its vertices, and it is the formula that surveying and mapping software uses to measure the area of a plot from its corner coordinates.

Take a single edge from $(x_1, y_1)$ to $(x_2, y_2)$, parametrized by $x = x_1 + s\,\Delta x$, $y = y_1 + s\,\Delta y$ for $0 \le s \le 1$, where $\Delta x = x_2 - x_1$ and $\Delta y = y_2 - y_1$. Then $dx = \Delta x\,ds$, $dy = \Delta y\,ds$, and

$$
x\,dy - y\,dx = \big[(x_1 + s\,\Delta x)\Delta y - (y_1 + s\,\Delta y)\Delta x\big]\,ds = (x_1\Delta y - y_1\Delta x)\,ds ,
$$

because the two terms containing $s$, namely $s\,\Delta x\,\Delta y$ and $-s\,\Delta y\,\Delta x$, cancel. The integrand is constant, and integrating over $0 \le s \le 1$ just multiplies by $1$. Expanding, $x_1\Delta y - y_1\Delta x = x_1 y_2 - x_1 y_1 - y_1 x_2 + y_1 x_1 = x_1 y_2 - x_2 y_1$. So the edge contributes

$$
\tfrac12\int_{\text{edge}} x\,dy - y\,dx = \tfrac12\,(x_1 y_2 - x_2 y_1) .
$$

For a polygon with vertices $(x_1, y_1), \ldots, (x_n, y_n)$ listed counterclockwise, add over all edges, with the convention $(x_{n+1}, y_{n+1}) = (x_1, y_1)$:

$$
\text{Area} = \tfrac12\sum_{i=1}^{n}\big(x_i\,y_{i+1} - x_{i+1}\,y_i\big) .
$$

The name comes from the criss-cross pattern of the products when the coordinates are written in two columns, like the lacing of a shoe.

> **Worked example 14.9: the area of a pentagon**
>
> The pentagon with vertices $(0, 0)$, $(3, 0)$, $(4, 2)$, $(2, 4)$, $(-1, 2)$, listed counterclockwise, is the default shape in the interactive of Section 14.3. The five products $x_i y_{i+1} - x_{i+1} y_i$ are:
>
> $(0)(0) - (3)(0) = 0$; $\ (3)(2) - (4)(0) = 6$; $\ (4)(4) - (2)(2) = 12$; $\ (2)(2) - (-1)(4) = 8$; $\ (-1)(0) - (0)(2) = 0$.
>
> Their sum is $26$, so the area is $13$.
>
> *Check by cutting.* Split the pentagon along the diagonals from $(0, 0)$ into three triangles. The triangle $(0, 0), (3, 0), (4, 2)$ has area $\tfrac12|3\cdot 2 - 0\cdot 4| = 3$; the triangle $(0, 0), (4, 2), (2, 4)$ has area $\tfrac12|4\cdot 4 - 2\cdot 2| = 6$; the triangle $(0, 0), (2, 4), (-1, 2)$ has area $\tfrac12|2\cdot 2 - 4\cdot(-1)| = 4$. Total $3 + 6 + 4 = 13$.

If the vertices are listed clockwise, the formula returns minus the area, exactly as Green's theorem predicts for a clockwise boundary. If the edges cross each other, the polygon is not simple and the formula returns a signed combination of the areas of the loops, not the area of anything in particular.

### The planimeter

Lecture 22 ends with an instrument. Before computers, an experimental scientist's data often came out of a recording device as a curve on graph paper, and the quantity of interest (the total amount of a product made in a reaction, say) was the area under or inside that curve. There was no formula to integrate, and counting the little squares was slow. The answer was the **planimeter**: a heavy base at one corner, an arm with dials and gauges, and a pointer at the end of the arm that you guide once around the curve.

Auroux describes what you see: as you go around, the dial shows, in his words, "complete garbage", and when you come back to the starting point it suddenly shows the area. How can a device that only ever touches the curve know the area inside? Because it does not measure the area directly. Its wheels compute a line integral along $C$, some of them $\oint_C x\,dy$, others a different line integral depending on the model, and Green's theorem says that for a closed counterclockwise curve that line integral equals the enclosed area.

The "garbage" is now explained too. Along an *open* piece of the curve, $\int x\,dy$, $-\int y\,dx$ and $\tfrac12\int (x\,dy - y\,dx)$ are different numbers, and none of them is the area of anything. They become equal, and equal to the area, only at the moment the curve closes.

*Beyond the course:* in the common polar planimeter the measuring wheel is mounted on the tracing arm with its axle parallel to the arm, so it rolls only when the arm moves sideways, perpendicular to its own length, and it slides without turning when the arm moves lengthwise. The total roll of the wheel is therefore a line integral of the sideways component of the motion, and a derivation based on Green's theorem (omitted here) shows that, when the base stays outside the traced region, the total roll multiplied by the arm length equals the enclosed area.

### Experiment: a planimeter you can drive

The interactive lets you trace a curve with a slider for "how far around" and shows the three running integrals $\int x\,dy$, $-\int y\,dx$ and $\tfrac12\int(x\,dy - y\,dx)$ side by side. Choose the ellipse with $a = 3$ and $b = 2$ and stop one eighth of the way round: the three readouts are $\tfrac{3\pi}{4} + \tfrac32 \approx 3.856$, $\tfrac{3\pi}{4} - \tfrac32 \approx 0.856$ and $\tfrac{3\pi}{4} \approx 2.356$, three different numbers. The first two differ by exactly $3$, which is the value of $xy$ at the current point $(3\cos\tfrac{\pi}{4}, 2\sin\tfrac{\pi}{4})$ (it was $0$ at the start), and the third is their average: the "garbage" is the exact differential $d(xy)$, accumulated along an unfinished path. Push the slider to the end and all three readouts become $6\pi \approx 18.850$. Reverse the direction of travel and they all become $-6\pi$.

<!-- visual:i14-2 -->

### Other quantities from the boundary

Area is not the only double integral that can be read from the boundary. Any double integral $\iint_R f\,dA$ can be written as a line integral once you find $M$ and $N$ with $N_x - M_y = f$; the simplest choice is $M = 0$ and $N$ an antiderivative of $f$ in $x$. For the first moment $\iint_R x\,dA$, which gives the centre of mass, take $N = \tfrac12 x^2$. For the polar moment of inertia $\iint_R (x^2 + y^2)\,dA$ of Chapter 10, the course problem "Green's Theorem and Area" asks for a suitable $M$ and $N$; Exercises 9 and 10 work through both. Engineers use exactly these boundary formulas to compute the area, centroid and moments of a cross-section drawn as a polygon.

## 14.7 The area under one arch of a cycloid

The cycloid of Chapter 4 is the curve traced by a point on the rim of a wheel of radius $a$ rolling along the $x$-axis:

$$
x = a(\theta - \sin\theta), \qquad y = a(1 - \cos\theta) .
$$

Here $\theta$ is the angle through which the wheel has turned. One arch corresponds to $0 \le \theta \le 2\pi$: at $\theta = 0$ the point is at the origin, at $\theta = \pi$ it is at the top, $(\pi a, 2a)$, and at $\theta = 2\pi$ it is back on the axis at $(2\pi a, 0)$. Since $1 - \cos\theta \ge 0$, the arch never dips below the axis. What is the area between one arch and the $x$-axis? The course notes "Green's Theorem" (Example 2) and Recitation 45a ("Area Under an Arch") answer this with Green's theorem, and we do the same.

<!-- visual:f14-4 -->

The figure shows the arch for $a = 1$ with the region under it shaded. The boundary has two parts: the segment $C_1$ of the $x$-axis from $0$ to $2\pi a$, traversed left to right, and the arch $C_2$. Notice the direction arrows. Increasing $\theta$ moves along the arch from left to right, but the positive orientation of the boundary, with the region on the left, runs along the axis to the right and then back over the arch *from right to left*. So the positively oriented boundary is $C_1$ followed by $-C_2$, the arch traversed backwards. The figure also shows the bounding rectangle, of width $2\pi a$ and height $2a$, for the sanity check. One technical remark: at $\theta = 0$ and $\theta = 2\pi$ the velocity of the parametrization is zero (the point of the rim is momentarily at rest on the axis), but for $0 < \theta < 2\pi$ it is nonzero, and the arch meets the axis at a corner at each end with a vertical tangent. So the closed boundary is piecewise smooth and Theorem 14.1 applies.

> **Worked example 14.10: the area under a cycloid arch**
>
> *Choose an area formula.* Each of the three formulas works. On $C_1$ we have $y = 0$ and $dy = 0$, so both $\int_{C_1} x\,dy$ and $\int_{C_1} -y\,dx$ vanish, and only the arch contributes. The recitation chooses $-\oint y\,dx$, and so do we, because $dx = a(1 - \cos\theta)\,d\theta$ has the same factor $1 - \cos\theta$ as $y$, so the integrand will be a perfect square.
>
> *Set up.* $\displaystyle \text{Area} = \oint_{C_1 - C_2} -y\,dx = \int_{C_1} -y\,dx - \int_{C_2} -y\,dx = 0 + \int_{C_2} y\,dx$, where in the last integral the arch is traversed in the direction of increasing $\theta$. The two minus signs, one from the formula and one from the reversed orientation, have cancelled.
>
> *Substitute.* On $C_2$: $y = a(1 - \cos\theta)$ and $dx = a(1 - \cos\theta)\,d\theta$, with $0 \le \theta \le 2\pi$. So $\displaystyle \text{Area} = \int_0^{2\pi} a^2(1 - \cos\theta)^2\,d\theta$.
>
> *Integrate.* Expand: $(1 - \cos\theta)^2 = 1 - 2\cos\theta + \cos^2\theta$. Over $[0, 2\pi]$: $\int 1\,d\theta = 2\pi$; $\int\cos\theta\,d\theta = 0$; $\int\cos^2\theta\,d\theta = \int\tfrac12(1 + \cos 2\theta)\,d\theta = \pi$. So $\int_0^{2\pi}(1 - \cos\theta)^2\,d\theta = 2\pi - 0 + \pi = 3\pi$.
>
> *Answer.* $\text{Area} = 3\pi a^2$.
>
> *Sanity checks.* The arch fits inside a rectangle of area $2\pi a\cdot 2a = 4\pi a^2$, and $3\pi a^2$ is three quarters of that, which is plausible for a dome-shaped curve that fills most of its box. The area is also exactly three times the area $\pi a^2$ of the rolling wheel. For $a = 1$ it is $3\pi \approx 9.425$, and a numerical integral of $y$ against $dx$ along the arch agrees.

A note on the recitation's reasoning: it explains the choice of $-y\,dx$ by observing that $y = 0$ on the axis. That is right, and $x\,dy$ would also vanish there because $dy = 0$; the real advantage of $-y\,dx$ is the perfect square. Exercise 8 asks you to redo the computation with $x\,dy$ and see how much harder it is.

Why use Green's theorem at all here? Because the region is awkward to describe for a double integral: the upper boundary is given parametrically, not as a graph $y = f(x)$ with a formula for $f$. Green's theorem needs only the parametrization of the boundary, which is exactly what we have.

## 14.8 Hypotheses, edge cases and limitations

Most mistakes with Green's theorem come from forgetting one of the hypotheses. Here they are as a checklist, each with what to do when it fails.

- **The curve is not closed.** Green's theorem says nothing. Parametrize directly, or close the path with a convenient piece, apply the theorem, and subtract the piece (Worked example 14.4).
- **The curve runs clockwise.** Apply the theorem to the reversed (counterclockwise) curve and change the sign of the answer.
- **The curve crosses itself.** Cut it at the crossings into simple loops, orient each one positively, apply the theorem to each and recombine with the correct signs. A figure eight traced continuously goes around one lobe counterclockwise and the other clockwise, so its work is the curl integral over one lobe *minus* the curl integral over the other.
- **The curve has corners.** That is allowed, provided there are finitely many; polygons are the standard example. Compute the line integral one smooth piece at a time.
- **The field is undefined somewhere inside the curve.** The theorem does not apply, and its conclusion may be false, as the vortex field shows. Chapter 15 treats this case with the extended Green's theorem for regions with holes.
- **The field is undefined somewhere outside the curve.** That is harmless. Only the closed region inside and on the curve matters, as the circle centred at $(3, 0)$ for the vortex field shows.
- **The region has holes.** Its boundary consists of several curves, and Theorem 14.1 as stated (one simple closed curve) does not cover it. Chapter 15 does.

Two further limitations are worth knowing. First, Green's theorem is a statement about the plane. Its generalisation to surfaces in space is Stokes' theorem (Chapter 19), whose proof follows the same plan: cut into small pieces, use cancellation along shared edges. Second, Green's theorem in the form of this chapter is about *work*, the tangential component of the field along the curve. Chapter 15 gives a second form of the theorem, about the *flux* of a field across the curve, the normal component. It is the same theorem applied to a rotated field, and it brings a new derivative, the divergence.

## 14.9 Exercises

1. **(Concept)** For each situation, say whether Theorem 14.1 applies as stated. If it does, use it; if it does not, say which hypothesis fails and find the work another way. (a) $\mathbf{F} = \langle -y, x\rangle$ along the upper half of the unit circle from $(1, 0)$ to $(-1, 0)$. (b) The same field around the unit circle traversed clockwise. (c) The vortex field $\mathbf{G} = \langle -y, x\rangle/(x^2 + y^2)$ around the unit circle, counterclockwise. (d) $\mathbf{G}$ around the circle of radius $1$ centred at $(3, 0)$, counterclockwise. (e) $\mathbf{F} = \langle -y, x\rangle$ around the figure eight $x = \sin 2t$, $y = \sin t$, $0 \le t \le 2\pi$.
2. **(Computation)** Verify Green's theorem for $\mathbf{F} = \langle y^2, xy\rangle$ on the unit square $0 \le x \le 1$, $0 \le y \le 1$ by computing both sides.
3. **(Computation)** (Adapted from the course examples "Using Green's Theorem", Problem 2.) Let $\mathbf{F} = \langle x + 4y,\ 2x - y\rangle$ and let $C$ be the circle of radius $3$ centred at the origin, counterclockwise. Compute $\oint_C \mathbf{F}\cdot d\mathbf{r}$ directly and by Green's theorem.
4. **(Computation)** Compute $\displaystyle \oint_C \big(y^2 + \cos(x^3)\big)\,dx + \big(3xy + e^{y^2}\big)\,dy$, where $C$ is the circle of radius $2$ centred at $(1, -3)$, counterclockwise.
5. **(Computation)** Let $\mathbf{F} = \langle x^4 - y,\ x + \sin(e^y)\rangle$. Find the work done by $\mathbf{F}$ along the parabolic arch $y = 1 - x^2$ from $(1, 0)$ to $(-1, 0)$, by closing the path.
6. **(Computation)** Find the area enclosed by the astroid $x = \cos^3 t$, $y = \sin^3 t$, $0 \le t \le 2\pi$.
7. **(Derivation and computation)** (a) Show that for the segment from $(x_1, y_1)$ to $(x_2, y_2)$, $\tfrac12\int x\,dy - y\,dx = \tfrac12(x_1 y_2 - x_2 y_1)$, and deduce the shoelace formula. (b) Use it to find the area of the pentagon with vertices $(0, 0)$, $(4, 0)$, $(5, 3)$, $(1, 5)$, $(-1, 2)$, and check the answer by cutting the pentagon into triangles.
8. **(Computation)** (Adapted from Recitation 45a and Example 2 of the notes "Green's Theorem".) Recompute the area under one arch of the cycloid $x = a(\theta - \sin\theta)$, $y = a(1 - \cos\theta)$ using the formula $\text{Area} = \oint_C x\,dy$ instead of $-\oint_C y\,dx$.
9. **(Application)** Find a field $\langle M, N\rangle$ for which $\oint_C M\,dx + N\,dy = \iint_R x\,dA$ for every positively oriented simple closed curve. Use it to find the centre of mass of the triangle with vertices $(0, 0)$, $(3, 0)$, $(0, 3)$, assuming uniform density, and compare with the average of the vertices.
10. **(Application)** (Adapted from "Problems: Green's Theorem and Area", Problem 1.) Find $M$ and $N$ such that $\oint_C M\,dx + N\,dy$ equals the polar moment of inertia $\iint_R (x^2 + y^2)\,dA$ of the region $R$ (density $1$) bounded by $C$. Use your line integral to compute the polar moment of inertia of the unit square $0 \le x, y \le 1$, and check it with a double integral.
11. **(Proof)** (Adapted from the course examples "Using Green's Theorem", Problem 1.) (a) Prove that $\oint_C -y^3\,dx + x^3\,dy > 0$ for every positively oriented simple closed curve $C$. (b) Prove that $\oint_C xy^2\,dx + (x^2 y + 2x)\,dy$ equals twice the area enclosed by $C$, for every such curve.
12. **(Proof)** Complete the proof of Section 14.4: prove that $\oint_C N\,dy = \iint_R N_x\,dA$ when $R$ is horizontally simple, $c \le y \le d$, $g_1(y) \le x \le g_2(y)$, and $C$ is its boundary, counterclockwise.
13. **(Proof and computation)** (a) Let $\operatorname{curl}\mathbf{F}$ be continuous, and let $C_\varepsilon$ be the circle of radius $\varepsilon$ centred at $P_0$, counterclockwise. Prove that $\dfrac{1}{\pi\varepsilon^2}\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r} \to \operatorname{curl}\mathbf{F}(P_0)$ as $\varepsilon \to 0$. (b) For $\mathbf{F} = \langle -y^3, x^3\rangle$ and $P_0 = (1, 0)$, compute $\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r}$ exactly and confirm the limit.
14. **(Computation and concept)** Let $\mathbf{F} = \langle 2xy + k\,y,\ x^2 + 3x\rangle$. (a) For which $k$ is $\mathbf{F}$ conservative? Find a potential for that $k$. (b) For $k = 1$, find the work around the triangle with vertices $(0, 0)$, $(2, 0)$, $(0, 3)$, counterclockwise, by Green's theorem, and check it by computing the three legs. (c) What is the work if the triangle is traversed clockwise?
15. **(Application)** (Adapted from Recitation 46, "Application of Green's Theorem".) (a) Among all positively oriented simple closed curves, find the one that maximizes $\oint_C 3y^3\,dx + \big(9x - \tfrac13 x^3\big)\,dy$, and find the maximum value. (b) Show that this integral has no minimum over such curves.
16. **(Concept and computation)** For the vortex field $\mathbf{G} = \langle -y, x\rangle/(x^2 + y^2)$, compute the work counterclockwise around (a) the circle of radius $2$ centred at $(3, 0)$; (b) the unit circle centred at the origin; (c) the ellipse $\tfrac{x^2}{4} + y^2 = 1$. In each case say whether Green's theorem can be used, and explain why (b) and (c) give the same answer even though $\operatorname{curl}\mathbf{G} = 0$ wherever it is defined.

### Solutions

> **Solution 14.1**
>
> (a) The curve is not closed, so the theorem does not apply directly. Close it with the segment from $(-1, 0)$ to $(1, 0)$. The closed curve goes around the upper half-disc counterclockwise, and $\operatorname{curl}\mathbf{F} = 2$, so its work is $2\cdot\tfrac{\pi}{2} = \pi$. On the segment $y = 0$, so $M = -y = 0$, and $dy = 0$: the segment contributes $0$. Hence the semicircle carries work $\pi$. (Check: on the unit circle $\mathbf{F}$ is the unit tangent, so the work is the length $\pi$.)
>
> (b) The theorem applies to the reversed curve: the counterclockwise work is $2\cdot\pi = 2\pi$, so the clockwise work is $-2\pi$.
>
> (c) Does not apply: $\mathbf{G}$ is undefined at the origin, which is inside the circle. Directly, with $x = \cos t$, $y = \sin t$: $\mathbf{G}\cdot d\mathbf{r} = (x\,dy - y\,dx)/(x^2 + y^2) = (\cos^2 t + \sin^2 t)\,dt = dt$, so the work is $2\pi$.
>
> (d) Applies: the closed disc of radius $1$ centred at $(3, 0)$ stays at least $2$ away from the origin, so $\mathbf{G}$ is differentiable on it, and $\operatorname{curl}\mathbf{G} = 0$ there. The work is $0$.
>
> (e) The curve passes through the origin twice ($t = 0$ and $t = \pi$) and crosses itself there, so it is not simple. Cut it into the upper loop ($0 \le t \le \pi$, where $y = \sin t \ge 0$) and the lower loop ($\pi \le t \le 2\pi$). On the upper loop the point starts at the origin moving right and up (velocity $\langle 2, 1\rangle$), passes through $(0, 1)$ and returns from the left: counterclockwise. On the lower loop it starts moving right and down (velocity $\langle 2, -1\rangle$): clockwise. Each loop encloses area $\int_0^\pi x\,dy = \int_0^\pi \sin 2t\cos t\,dt = \int_0^\pi 2\sin t\cos^2 t\,dt = \big[-\tfrac23\cos^3 t\big]_0^\pi = \tfrac43$ (and the same for the lower loop, by the symmetry $y \to -y$). With curl $2$, the work is $2\cdot\tfrac43 - 2\cdot\tfrac43 = 0$.

> **Solution 14.2**
>
> *Right side.* $N_x = y$, $M_y = 2y$, so $\operatorname{curl}\mathbf{F} = -y$ and $\displaystyle \int_0^1\int_0^1 (-y)\,dy\,dx = -\tfrac12$.
>
> *Left side.* Bottom ($y = 0$, $x$ from $0$ to $1$): $M = 0$, $dy = 0$, contribution $0$. Right side ($x = 1$, $y$ from $0$ to $1$): $dx = 0$, $N = y$, contribution $\int_0^1 y\,dy = \tfrac12$. Top ($y = 1$, $x$ from $1$ to $0$): $dy = 0$, $M = 1$, contribution $\int_1^0 1\,dx = -1$. Left side ($x = 0$): $dx = 0$ and $N = 0$, contribution $0$. Total $0 + \tfrac12 - 1 + 0 = -\tfrac12$. The two sides agree.

> **Solution 14.3**
>
> *By Green's theorem.* $N_x = 2$, $M_y = 4$, so the curl is $-2$ and the work is $-2\cdot\pi\cdot 3^2 = -18\pi$.
>
> *Directly.* $x = 3\cos t$, $y = 3\sin t$, $dx = -3\sin t\,dt$, $dy = 3\cos t\,dt$. Then $M\,dx = (3\cos t + 12\sin t)(-3\sin t)\,dt = (-9\sin t\cos t - 36\sin^2 t)\,dt$ and $N\,dy = (6\cos t - 3\sin t)(3\cos t)\,dt = (18\cos^2 t - 9\sin t\cos t)\,dt$. Over $[0, 2\pi]$, $\int\sin t\cos t\,dt = 0$ and $\int\sin^2 t\,dt = \int\cos^2 t\,dt = \pi$, so the work is $-36\pi + 18\pi = -18\pi$. Both methods agree; $-18\pi \approx -56.55$.

> **Solution 14.4**
>
> $M = y^2 + \cos(x^3)$ and $N = 3xy + e^{y^2}$ are differentiable everywhere. $N_x = 3y$ (the term $e^{y^2}$ does not depend on $x$) and $M_y = 2y$ (the term $\cos(x^3)$ does not depend on $y$). So the curl is $y$, and the work is $\iint_R y\,dA$ over the disc of radius $2$ centred at $(1, -3)$. By the centre of mass, $\iint_R y\,dA = \text{Area}\cdot\bar y = 4\pi\cdot(-3) = -12\pi \approx -37.70$. The awkward functions $\cos(x^3)$ and $e^{y^2}$ never had to be integrated.

> **Solution 14.5**
>
> Close the arch with the segment $C_2$ from $(-1, 0)$ to $(1, 0)$. The arch, followed by $C_2$, goes around the region $R$ under the parabola counterclockwise (walking leftwards over the top, the region is below, on the left).
>
> *Curl.* $N_x = 1$ and $M_y = -1$, so the curl is $2$. The area of $R$ is $\int_{-1}^1 (1 - x^2)\,dx = 2 - \tfrac23 = \tfrac43$, so the closed curve carries work $\tfrac83$.
>
> *Segment.* $y = 0$, $dy = 0$, $M = x^4$: $\int_{-1}^1 x^4\,dx = \tfrac25$.
>
> *Arch.* $\tfrac83 - \tfrac25 = \tfrac{40 - 6}{15} = \tfrac{34}{15} \approx 2.267$.
>
> *Check.* The term $\sin(e^y)\,dy$ is the differential of an antiderivative $S(y)$ of $\sin(e^y)$, so along the arch it contributes $S(0) - S(0) = 0$, since $y$ starts and ends at $0$. For the rest, use $x$ as the parameter, from $1$ to $-1$, with $y = 1 - x^2$ and $dy = -2x\,dx$: $(x^4 - 1 + x^2)\,dx + x(-2x)\,dx = (x^4 - x^2 - 1)\,dx$, and $\int_1^{-1}(x^4 - x^2 - 1)\,dx = -\big(\tfrac25 - \tfrac23 - 2\big) = \tfrac{34}{15}$.

> **Solution 14.6**
>
> $dx = -3\cos^2 t\sin t\,dt$ and $dy = 3\sin^2 t\cos t\,dt$. Then $x\,dy - y\,dx = (3\cos^4 t\sin^2 t + 3\sin^4 t\cos^2 t)\,dt = 3\sin^2 t\cos^2 t(\cos^2 t + \sin^2 t)\,dt = 3\sin^2 t\cos^2 t\,dt = \tfrac34\sin^2 2t\,dt$, using $\sin 2t = 2\sin t\cos t$. As $t$ increases the point moves counterclockwise (from $(1, 0)$ to $(0, 1)$ in the first quarter). So $\displaystyle \text{Area} = \tfrac12\int_0^{2\pi}\tfrac34\sin^2 2t\,dt = \tfrac38\cdot\pi = \tfrac{3\pi}{8} \approx 1.178$, since $\sin^2 2t$ averages $\tfrac12$ over $[0, 2\pi]$. Plausibility: the astroid lies inside the square $|x| + |y| \le 1$ of area $2$, and is pinched towards the centre.

> **Solution 14.7**
>
> (a) The computation is the one in Section 14.6: with $x = x_1 + s\Delta x$, $y = y_1 + s\Delta y$, the integrand $x\,dy - y\,dx$ equals $(x_1\Delta y - y_1\Delta x)\,ds$ because the terms in $s$ cancel, and $x_1\Delta y - y_1\Delta x = x_1 y_2 - x_2 y_1$. Integrating over $0 \le s \le 1$ and adding over the edges of a counterclockwise polygon gives Green's area formula as $\tfrac12\sum(x_i y_{i+1} - x_{i+1}y_i)$.
>
> (b) Products: $(0)(0) - (4)(0) = 0$; $(4)(3) - (5)(0) = 12$; $(5)(5) - (1)(3) = 22$; $(1)(2) - (-1)(5) = 7$; $(-1)(0) - (0)(2) = 0$. Sum $41$, area $\tfrac{41}{2} = 20.5$.
>
> *Check.* Triangles from the origin: $(0,0), (4,0), (5,3)$ has area $\tfrac12(4\cdot 3 - 0\cdot 5) = 6$; $(0,0), (5,3), (1,5)$ has area $\tfrac12(25 - 3) = 11$; $(0,0), (1,5), (-1,2)$ has area $\tfrac12(2 + 5) = 3.5$. Total $20.5$.

> **Solution 14.8**
>
> The positively oriented boundary is $C_1 - C_2$, as in Worked example 14.10. On $C_1$, $dy = 0$, so $\int_{C_1} x\,dy = 0$. Hence $\displaystyle \text{Area} = -\int_{C_2} x\,dy$, with $x = a(\theta - \sin\theta)$, $dy = a\sin\theta\,d\theta$, $0 \le \theta \le 2\pi$:
>
> $\displaystyle \text{Area} = -a^2\int_0^{2\pi}(\theta - \sin\theta)\sin\theta\,d\theta = -a^2\Big(\int_0^{2\pi}\theta\sin\theta\,d\theta - \int_0^{2\pi}\sin^2\theta\,d\theta\Big)$.
>
> By parts, $\int_0^{2\pi}\theta\sin\theta\,d\theta = \big[-\theta\cos\theta\big]_0^{2\pi} + \int_0^{2\pi}\cos\theta\,d\theta = -2\pi + 0 = -2\pi$. And $\int_0^{2\pi}\sin^2\theta\,d\theta = \pi$. So $\text{Area} = -a^2(-2\pi - \pi) = 3\pi a^2$, as before. This route needed integration by parts; the $-y\,dx$ route needed only $\cos^2\theta$.

> **Solution 14.9**
>
> We need $N_x - M_y = x$. Take $M = 0$ and $N = \tfrac12 x^2$. (Any $\langle M, N\rangle$ with $N_x - M_y = x$ works, for instance $\langle -xy, 0\rangle$.)
>
> For the triangle, counterclockwise: on the bottom, $dy = 0$, contribution $0$. On the hypotenuse from $(3, 0)$ to $(0, 3)$, $x = 3 - 3s$, $y = 3s$, $dy = 3\,ds$: $\int_0^1 \tfrac12(3 - 3s)^2\cdot 3\,ds = \tfrac{27}{2}\int_0^1 (1 - s)^2\,ds = \tfrac{27}{2}\cdot\tfrac13 = \tfrac92$. On the left side $x = 0$, contribution $0$. So $\iint_R x\,dA = \tfrac92$.
>
> The area is $\tfrac12\cdot 3\cdot 3 = \tfrac92$, so $\bar x = \tfrac92\div\tfrac92 = 1$. The triangle is symmetric under $x \leftrightarrow y$, so $\bar y = 1$. The centre of mass $(1, 1)$ is the average of the vertices, $\tfrac13(0 + 3 + 0, 0 + 0 + 3) = (1, 1)$.

> **Solution 14.10**
>
> We need $N_x - M_y = x^2 + y^2$. Split the target between the two terms: $N_x = y^2$ and $-M_y = x^2$. Integrating, $N = xy^2$ and $M = -x^2 y$ work. (So does $M = 0$, $N = \tfrac13 x^3 + xy^2$.)
>
> Unit square, counterclockwise, with $M = -x^2 y$, $N = xy^2$: bottom ($y = 0$): $M = 0$ and $dy = 0$, contribution $0$. Right ($x = 1$, $y$ from $0$ to $1$): $dx = 0$, $N = y^2$, contribution $\tfrac13$. Top ($y = 1$, $x$ from $1$ to $0$): $dy = 0$, $M = -x^2$, contribution $\int_1^0 -x^2\,dx = \tfrac13$. Left ($x = 0$): $dx = 0$ and $N = 0$, contribution $0$. Total $\tfrac23$.
>
> *Check.* $\int_0^1\int_0^1 (x^2 + y^2)\,dy\,dx = \tfrac13 + \tfrac13 = \tfrac23$.

> **Solution 14.11**
>
> (a) $M = -y^3$, $N = x^3$, so $N_x - M_y = 3x^2 + 3y^2$, which is continuous, $\ge 0$ everywhere and $> 0$ except at the origin. The region $R$ enclosed by $C$ contains some small disc $D$ that avoids the origin, and on a slightly smaller closed disc inside $D$ the curl has a positive minimum $m$. So $\oint_C = \iint_R 3(x^2 + y^2)\,dA \ge m\cdot(\text{area of that disc}) > 0$.
>
> (b) $M = xy^2$, $N = x^2 y + 2x$, so $N_x - M_y = (2xy + 2) - 2xy = 2$. By Green's theorem the integral is $\iint_R 2\,dA = 2\,\text{Area}(R)$.

> **Solution 14.12**
>
> The boundary of $R$, counterclockwise, consists of: the bottom, a horizontal segment at $y = c$ (possibly a single point); the right curve $x = g_2(y)$ traversed upward, $y$ from $c$ to $d$ (going up, the region is to the west, on the left); the top, a horizontal segment at $y = d$; and the left curve $x = g_1(y)$ traversed downward, $y$ from $d$ to $c$.
>
> On the two horizontal segments $dy = 0$, so they contribute nothing to $\oint N\,dy$. On the right curve use $y$ as the parameter: $\int_c^d N(g_2(y), y)\,dy$. On the left curve: $\int_d^c N(g_1(y), y)\,dy = -\int_c^d N(g_1(y), y)\,dy$. So $\displaystyle \oint_C N\,dy = \int_c^d\big[N(g_2(y), y) - N(g_1(y), y)\big]\,dy$.
>
> Now set up the double integral in the order $dx\,dy$: $\displaystyle \iint_R N_x\,dA = \int_c^d\int_{g_1(y)}^{g_2(y)}\frac{\partial N}{\partial x}\,dx\,dy = \int_c^d\big[N(g_2(y), y) - N(g_1(y), y)\big]\,dy$, by the fundamental theorem of calculus in the inner integral. The two expressions are equal. With Step 2 of Section 14.4 (cutting into horizontally simple pieces) this proves $\oint_C N\,dy = \iint_R N_x\,dA$ in general.

> **Solution 14.13**
>
> (a) Let $D_\varepsilon$ be the disc bounded by $C_\varepsilon$. By Green's theorem, $\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r} = \iint_{D_\varepsilon}\operatorname{curl}\mathbf{F}\,dA$, so $\displaystyle \frac{1}{\pi\varepsilon^2}\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r} - \operatorname{curl}\mathbf{F}(P_0) = \frac{1}{\pi\varepsilon^2}\iint_{D_\varepsilon}\big(\operatorname{curl}\mathbf{F}(P) - \operatorname{curl}\mathbf{F}(P_0)\big)\,dA$. Given $\eta > 0$, continuity gives a $\delta$ such that the bracket has absolute value less than $\eta$ whenever $P$ is within $\delta$ of $P_0$. For $\varepsilon < \delta$ the right side is therefore at most $\frac{1}{\pi\varepsilon^2}\cdot\eta\cdot\pi\varepsilon^2 = \eta$ in absolute value. Since $\eta$ was arbitrary, the limit is $\operatorname{curl}\mathbf{F}(P_0)$.
>
> (b) The curl is $3(x^2 + y^2)$, which is $3$ at $(1, 0)$. Write $x = 1 + u$, $y = v$, so the disc is $u^2 + v^2 \le \varepsilon^2$. Then $x^2 + y^2 = 1 + 2u + u^2 + v^2$, and over the disc $\iint 1 = \pi\varepsilon^2$, $\iint 2u = 0$ by symmetry, and $\iint (u^2 + v^2) = \int_0^{2\pi}\int_0^\varepsilon \rho^3\,d\rho\,d\phi = \tfrac{\pi\varepsilon^4}{2}$. So $\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r} = 3\pi\varepsilon^2 + \tfrac32\pi\varepsilon^4$, and dividing by $\pi\varepsilon^2$ gives $3 + \tfrac32\varepsilon^2 \to 3$. For $\varepsilon = 0.1$ the ratio is $3.015$.

> **Solution 14.14**
>
> (a) $N_x = 2x + 3$ and $M_y = 2x + k$, so the curl is $3 - k$. The field is a polynomial, defined on the whole plane, so by Theorem 14.2 it is conservative exactly when $k = 3$. A potential is $f = x^2 y + 3xy$: $f_x = 2xy + 3y = M$ and $f_y = x^2 + 3x = N$.
>
> (b) For $k = 1$ the curl is $2$. The triangle has area $\tfrac12\cdot 2\cdot 3 = 3$, so the work is $6$.
>
> *Check by legs.* Bottom ($y = 0$, $dy = 0$): $M = 2xy + y = 0$, contribution $0$. Hypotenuse from $(2, 0)$ to $(0, 3)$: $x = 2 - 2s$, $y = 3s$, $dx = -2\,ds$, $dy = 3\,ds$. $M = y(2x + 1) = 3s(5 - 4s)$ and $N = x(x + 3) = (2 - 2s)(5 - 2s)$. So $M\,dx + N\,dy = \big[-6s(5 - 4s) + 3(2 - 2s)(5 - 2s)\big]\,ds = \big[-30s + 24s^2 + 30 - 42s + 12s^2\big]\,ds = (36s^2 - 72s + 30)\,ds$, and $\int_0^1 = 12 - 36 + 30 = 6$. Left side ($x = 0$, $dx = 0$): $N = 0$, contribution $0$. Total $6$.
>
> (c) Clockwise, the work is $-6$.

> **Solution 14.15**
>
> (a) $M = 3y^3$, $N = 9x - \tfrac13 x^3$, so $N_x - M_y = 9 - x^2 - 9y^2$, and the integral equals $\iint_R (9 - x^2 - 9y^2)\,dA$. As in Worked example 14.5, it is largest when $R$ is exactly the set where the integrand is positive, the elliptical region $x^2 + 9y^2 \le 9$, that is $\tfrac{x^2}{9} + y^2 \le 1$. So $C$ is the ellipse $\tfrac{x^2}{9} + y^2 = 1$, counterclockwise. To evaluate, use $x = 3r\cos\theta$, $y = r\sin\theta$ (Chapter 11), with Jacobian $3r$; the region becomes $0 \le r \le 1$ and the integrand becomes $9 - 9r^2\cos^2\theta - 9r^2\sin^2\theta = 9 - 9r^2$. The maximum is $\displaystyle \int_0^{2\pi}\int_0^1 (9 - 9r^2)\,3r\,dr\,d\theta = 2\pi\cdot 27\Big(\tfrac12 - \tfrac14\Big) = \tfrac{27\pi}{2} \approx 42.41$.
>
> (b) Take $C$ to be the circle of radius $\rho$ about the origin. Over that disc $\iint x^2\,dA = \iint y^2\,dA = \tfrac{\pi\rho^4}{4}$, so the integral is $9\pi\rho^2 - \tfrac{\pi\rho^4}{4} - \tfrac{9\pi\rho^4}{4} = 9\pi\rho^2 - \tfrac52\pi\rho^4$. As $\rho \to \infty$ this tends to $-\infty$, so there is no minimum. (For $\rho = 3$ it is already $81\pi - 202.5\pi = -121.5\pi$.)

> **Solution 14.16**
>
> (a) The closed disc of radius $2$ centred at $(3, 0)$ stays at least $1$ away from the origin, so Green's theorem applies with curl $0$: the work is $0$.
>
> (b) Green's theorem cannot be used (the origin is inside). Directly, as in Solution 14.1(c), the work is $2\pi$.
>
> (c) Again the origin is inside, so Green's theorem cannot be used. Directly, $x = 2\cos t$, $y = \sin t$: $x\,dy - y\,dx = (2\cos^2 t + 2\sin^2 t)\,dt = 2\,dt$, and $x^2 + y^2 = 4\cos^2 t + \sin^2 t$. So the work is $\displaystyle \int_0^{2\pi}\frac{2\,dt}{4\cos^2 t + \sin^2 t}$. On $(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$ divide top and bottom by $\cos^2 t$ and put $u = \tan t$, $du = \sec^2 t\,dt$: $\displaystyle \int_{-\pi/2}^{\pi/2}\frac{dt}{4\cos^2 t + \sin^2 t} = \int_{-\infty}^{\infty}\frac{du}{4 + u^2} = \tfrac12\big[\arctan\tfrac{u}{2}\big]_{-\infty}^{\infty} = \tfrac{\pi}{2}$. The integrand has period $\pi$, so the full integral is $2\cdot\tfrac{\pi}{2} = \pi$, and the work is $2\pi$.
>
> *Why the same.* Neither (b) nor (c) can be computed by Green's theorem, but their *difference* can be thought of as a Green's theorem for the ring-shaped region between the circle and the ellipse, where $\mathbf{G}$ is differentiable and has zero curl; that is the extended Green's theorem of Chapter 15, and it says the two works are equal. Another way to see it, from Chapter 13: $\mathbf{G}\cdot d\mathbf{r} = d\theta$, the change in polar angle, and each curve goes once around the origin, sweeping $2\pi$.

## 14.10 Summary

Green's theorem connects the two kinds of integral of the last few chapters. For a positively oriented, piecewise smooth, simple closed curve $C$ enclosing a region $R$, and a field $\mathbf{F} = \langle M, N\rangle$ that is continuously differentiable on all of $R$ and $C$, the work around the curve equals the integral of the curl over the region. The curl is circulation per unit area, and the theorem says that the circulations of tiny loops inside the region add up to the circulation around its edge, because every interior edge is traversed twice in opposite directions.

The theorem is used in both directions. Left to right, it replaces a line integral that is awkward to parametrize, or impossible to integrate, by a double integral that often collapses to an area, a centre of mass or an integral in polar coordinates. Right to left, it computes double integrals from boundary data alone: area from $\oint x\,dy$, $-\oint y\,dx$ or $\tfrac12\oint(x\,dy - y\,dx)$, which is the principle of the planimeter and of the shoelace formula, and moments from similar boundary integrals. The proof reduces to one component at a time, cuts the region into vertically (or horizontally) simple pieces whose internal boundaries cancel, and on each piece uses nothing more than the one-variable fundamental theorem of calculus.

The hypotheses matter. Green's theorem is for closed curves only; orientation changes the sign; and the field must be differentiable everywhere inside. On the whole plane, it proves that zero curl means conservative. With a single bad point inside, as for the vortex field, the conclusion fails, which is the subject of Chapter 15.

- $\displaystyle \oint_C M\,dx + N\,dy = \iint_R (N_x - M_y)\,dA$, with $C$ counterclockwise (region on the left) and $\mathbf{F}$ differentiable on all of $R$.
- Clockwise curve: the same formula with a minus sign.
- Not closed: close the path with an easy segment, then subtract it.
- Constant curl $c$: work $= c\cdot\text{Area}$; curl of one sign: the sign of every circulation is known.
- Area $= \oint_C x\,dy = -\oint_C y\,dx = \tfrac12\oint_C(x\,dy - y\,dx)$; polygon area $= \tfrac12\sum(x_i y_{i+1} - x_{i+1}y_i)$.
- On the whole plane, $\operatorname{curl}\mathbf{F} = 0$ if and only if $\mathbf{F}$ is conservative; a hole inside the curve breaks this.
- The area under one arch of the cycloid of radius $a$ is $3\pi a^2$.

## Sources

Course: MIT OpenCourseWare, *18.02SC Multivariable Calculus*, Fall 2010, Prof. Denis Auroux, [https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/). This chapter follows Sessions 65 to 68 of the course ("Green's Theorem", "Curl(F) = 0 Implies Conservative", "Proof of Green's Theorem", "Planimeter: Green's Theorem and Area").

- 18.02 Fall 2007, Lecture 22 (video transcript, Prof. Denis Auroux): statement of Green's theorem, the matched orientation and curl conventions, the warning that the theorem is only for closed curves, the example with the shifted unit circle and the centre of mass, curl zero implies conservative, the vortex field and the figure eight, the proof by components, decomposition and vertically simple regions, and the planimeter. Used in Sections 14.1 to 14.6.
- Course notes "Green's Theorem": the ingredients (simple, positively oriented, piecewise smooth), Example 1 (off-centre circle via centre of mass) and Example 2 (area under one arch of the cycloid). Used in Sections 14.2, 14.3 and 14.7.
- Course notes "Green's Theorem: Sketch of Proof": the rectangle proof and approximation by rectangles. Used in Section 14.4.
- Course notes "Green's Theorem and Conservative Fields": the theorem that a field defined and differentiable on the whole plane is conservative exactly when its curl is zero, with both directions of the proof. Used in Section 14.5.
- Course examples "Using Green's Theorem" (Problems 1 and 2 with solutions) and "Finding Area Using Line Integrals" (area of the unit disc). Exercises 3 and 11 are adapted from the former; Section 14.6 uses the latter.
- Problems and Solutions "Green's Theorem" (a circulation evaluated in polar coordinates, the model for Worked example 14.3) and "Green's Theorem and Area" (polar moment of inertia; Exercise 10 is adapted from it).
- Recitation 45, "Green's Theorem: An Off Center Circle" (Christine Breiner); Recitation 45a, "Green's Theorem: Area Under an Arch"; Recitation 46, "Application of Green's Theorem" (the curve that optimizes a circulation). Worked examples 14.2, 14.5 and 14.10 and Exercises 4, 8 and 15 follow these problem types with original numbers.

Supplementary (beyond the course, marked as such in the text): the shoelace formula for polygon areas and the description of how the polar planimeter's measuring wheel records a line integral are standard consequences of Green's theorem, included as author-built applications. All worked examples and exercises use original numbers, and every number in them is recomputed in the chapter's verification script.
