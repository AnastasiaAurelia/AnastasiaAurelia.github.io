## 10.1 Adding up a quantity that is spread over a region

A metal plate is cut in the shape of a curved triangle, and it is not made of one uniform material: it is thicker or denser towards one edge. You want its mass, to know where to balance it, and how hard it will be to spin. For a rectangle of uniform material the answer would be "density times area", and every school student can do that. Here the density changes from point to point, and the boundary is curved. No single multiplication works.

The idea that rescues us is the one that built the single-variable integral. Cut the plate into many small pieces. On a small piece the density is almost constant, so its mass is almost "density times area of the piece". Add up all the pieces. Make the pieces smaller and the sum settles down to a number. That number is the mass, and the limit of such sums is the **double integral**.

Chapters 5 to 9 were about derivatives of functions of two or three variables. This chapter, which corresponds to Part A of Unit 3 of 18.02SC (Lectures 16 and 17 of the Fall 2007 lectures and Sessions 47 to 52 of the course), turns to the other half of calculus. It answers four questions in turn:

- What exactly is a double integral, and what does it measure (Section 10.2)?
- How do we compute one, by reducing it to two ordinary integrals, and how do we write the limits of those integrals when the region is not a rectangle (Sections 10.3 and 10.4)?
- Why can the order of integration be changed, and when is changing it the difference between a solvable and an unsolvable problem (Section 10.5)?
- When is it better to describe the region by distance and angle (polar coordinates), and what is the area element there (Section 10.6)?

Sections 10.7 and 10.8 then use the machinery for the physical quantities that motivated it: mass, centre of mass, average value and moment of inertia.

Throughout, $R$ is a region in the $xy$-plane, $f(x, y)$ is a function defined on it, and **we assume $f$ is continuous and $R$ is bounded by finitely many smooth curves**. Under those assumptions every limit we take exists. The course makes the same kind of remark: the technical requirements for the limit to exist are not examined in 18.02, and badly behaved regions are left to later study.

## 10.2 The double integral as a limit of sums

### The definition

Divide the region $R$ into $n$ small pieces, numbered $1$ to $n$. Let $\Delta A_i$ be the area of piece $i$, and choose any point $(x_i, y_i)$ inside that piece. Form the **Riemann sum**

$$
S_n = \sum_{i=1}^{n} f(x_i, y_i)\,\Delta A_i .
$$

Now let the number of pieces go to infinity in such a way that every piece shrinks in all directions: the largest diameter (the greatest distance between two points of one piece) goes to zero. Shrinking only the *area* is not enough, because a long thin sliver can have tiny area and still be long. The **double integral** of $f$ over $R$ is the limit

$$
\iint_R f(x, y)\,dA = \lim_{\text{diam} \to 0} \sum_{i=1}^{n} f(x_i, y_i)\,\Delta A_i .
$$

Notation. The double integral sign $\iint_R$ says "sum over the region $R$". The symbol $dA$ stands for "a small piece of area" and remembers the $\Delta A_i$; it is not yet $dx\,dy$, because we have not chosen a coordinate system to cut the region with. The point $(x_i, y_i)$ is called a **sample point**. The limit does not depend on how the pieces are cut or which sample points are chosen, as long as the pieces shrink (the course notes by Orloff say exactly this and put it behind the standing assumptions above).

The definition is abstract on purpose. The notes (Definition of double integration) recommend learning it first, before any technique for computing, because it is what lets you *set up* an integral for a new quantity.

### What it measures

Three interpretations come directly from the sum.

- **Area.** If $f = 1$ then each term is just $\Delta A_i$, and the sum of the areas of the pieces is the area of $R$. So $\operatorname{area}(R) = \iint_R dA$.
- **Volume.** If $f(x, y) \ge 0$, the term $f(x_i, y_i)\,\Delta A_i$ is the volume of a thin box with base piece $i$ and height $f(x_i, y_i)$. The box is a good approximation to the solid column that sits above piece $i$ and under the graph $z = f(x, y)$. So $\iint_R f\,dA$ is the volume of the solid under the graph and above $R$. Where $f$ is negative, the contribution is negative, exactly as in one variable, and the integral is a *signed* volume.
- **A weighted total.** If $f$ is a density (mass per unit area), the term $f(x_i, y_i)\,\Delta A_i$ approximates the mass of piece $i$, and the integral is the total mass. Sections 10.7 and 10.8 develop this.

The course's second example in the definition notes is the volume of the solid under $z = 2 - \tfrac12(x + y)$ and above the unit square: a small column is "almost a box", so $\Delta V_i \approx \Delta A_i \times f(x_i, y_i)$, and in the limit the volume is $\iint_R f\,dA$.

### Basic rules

Because the integral is a limit of sums, it inherits the rules of sums:

- $\iint_R (f + g)\,dA = \iint_R f\,dA + \iint_R g\,dA$ and $\iint_R c\,f\,dA = c\iint_R f\,dA$ for a constant $c$ (linearity).
- If $R$ is cut into two regions $R_1$ and $R_2$ that overlap only along curves, then $\iint_R f\,dA = \iint_{R_1} f\,dA + \iint_{R_2} f\,dA$ (additivity over regions). We shall use this in Section 10.5.
- If $f \le g$ on $R$ then $\iint_R f\,dA \le \iint_R g\,dA$ (monotonicity). In particular, if $m \le f \le M$ on $R$ then $m\cdot\operatorname{area}(R) \le \iint_R f\,dA \le M\cdot\operatorname{area}(R)$. We use this as a sanity check on answers.

### A Riemann sum you can do by hand

> **Worked example 10.1: squeezing $\iint xy\,dA$ between two sums**
>
> Let $R$ be the unit square $0 \le x \le 1$, $0 \le y \le 1$ and $f(x, y) = xy$. Cut $R$ into $N^2$ small squares of side $1/N$, so every $\Delta A_i = 1/N^2$.
>
> For $N = 2$ the squares have lower-left corners $(0, 0), (\tfrac12, 0), (0, \tfrac12), (\tfrac12, \tfrac12)$. Taking the lower-left corner as the sample point, the values of $f$ are $0, 0, 0, \tfrac14$, so $S = \tfrac14\cdot\tfrac14 = 0.0625$. Taking the upper-right corner of each square, the sample points are $(\tfrac12, \tfrac12), (1, \tfrac12), (\tfrac12, 1), (1, 1)$ with values $\tfrac14, \tfrac12, \tfrac12, 1$; the sum of values is $\tfrac94$ and $S = \tfrac94\cdot\tfrac14 = 0.5625$.
>
> For $N = 4$ the lower-left sum is $0.140625$ and the upper-right sum is $0.390625$. In general the lower-left sample points are $(i/N, j/N)$ with $i, j = 0, \dots, N - 1$, so $\sum f = \frac{1}{N^2}\big(\sum i\big)\big(\sum j\big) = \frac{1}{N^2}\big(\tfrac{N(N-1)}{2}\big)^2$ and
>
> $S_{\text{lower}} = \Big(\dfrac{N - 1}{2N}\Big)^2$, and likewise $S_{\text{upper}} = \Big(\dfrac{N + 1}{2N}\Big)^2$.
>
> Both tend to $\tfrac14$ as $N \to \infty$ and the gap between them is exactly $1/N$. So $\iint_R xy\,dA = \tfrac14$. For $N = 100$ the lower sum is $0.245025$. If you take the midpoint of each small square as sample point you get exactly $0.25$ for every $N$, because $xy$ is linear in each variable separately.

Check against the bracketing rule: $f$ increases in both $x$ and $y$, so a lower-left corner gives the smallest value of $f$ in its square and an upper-right corner the largest. The true value must lie between the two sums, and $0.0625 < 0.25 < 0.5625$. The interactive below lets you watch this squeeze for yourself.

<!-- visual:i10-1 -->

The static figure shows the same idea for volume. Each column stands on a small square of the unit square and rises to the height of the surface $z = 1 - x^2 - y^2$ at the centre of its base. Notice that the tops of the columns follow the surface closely but not exactly: each column is flat on top, while the surface tilts across its base. Near the corner $(1, 1)$ the surface dips below the $xy$-plane, so the columns there hang downwards and count as negative volume.

<!-- visual:f10-1 -->

With $4 \times 4$ columns and midpoint sample points the total volume is $0.34375$. The exact volume, computed in Section 10.3, is $\tfrac13 \approx 0.33333$, so sixteen columns are already within about 3 percent.

> **Key idea: what a double integral is**
>
> $\iint_R f\,dA$ is the limit of sums $\sum f(x_i, y_i)\,\Delta A_i$ over finer and finer partitions of $R$. Area is the case $f = 1$; volume is the case of a height function; mass is the case of a density. Everything that follows is a method for *computing* this limit without adding up infinitely many terms.

## 10.3 Computing: iterated integrals

### The problem

A limit of sums over a two-dimensional partition is not something we can evaluate directly. We need to reduce it to ordinary one-variable integrals, which we know how to compute. The reduction is to add up the pieces in an organised order: first along a strip, then strip by strip.

### Slicing a solid

Think of the solid under the graph $z = f(x, y)$ above $R$ as a loaf of bread. Slice it with a plane at a fixed value of $x$, parallel to the $yz$-plane. The slice has a cross-sectional area; call it $S(x)$. If you know $S(x)$ for every $x$, the volume is the sum of the thin slices, each of thickness $dx$:

$$
\text{volume} = \int_{x_{\min}}^{x_{\max}} S(x)\,dx .
$$

The cross-section $S(x)$ is the area under a curve: the curve $z = f(x, y)$ with $x$ fixed and $y$ varying. So $S(x) = \int f(x, y)\,dy$, where $y$ runs across the slice of $R$ at that $x$. Put together,

$$
\iint_R f\,dA = \int_{x = x_{\min}}^{x_{\max}} \left( \int_{y = y_{\text{in}}(x)}^{y_{\text{out}}(x)} f(x, y)\,dy \right) dx .
$$

This is an **iterated integral**: one integral inside another. Lecture 16 puts the central warning in one sentence that is worth memorising. The bounds of the outer integral are *numbers*. The bounds of the inner integral may depend on the outer variable, because the range of $y$ across the slice depends on which slice you are at. The inner integral is done first, treating $x$ as a constant; its result is a function of $x$ alone; the outer integral then integrates that function.

Notation. The inner integral is written next to the integrand. In $\int_a^b\!\int_c^d f\,dy\,dx$ the first differential $dy$ goes with the inner (first performed) integral and the inner limits $c, d$; $dx$ goes with the outer limits $a, b$. The parentheses are omitted by convention. The source notes sometimes write the variable in the limit, as in $\int_{x=0}^{1}\int_{y=x^2}^{x+1}$; this is redundant but prevents mistakes.

Why does the area element become $dy\,dx$? Cut $R$ into small rectangles with sides $\Delta x$ and $\Delta y$. The area of each is $\Delta x\,\Delta y$, so $\Delta A = \Delta x\,\Delta y$ exactly, and $dA$ becomes $dy\,dx$ (or $dx\,dy$; the order says which sum is organised first).

### Why the slicing is legal

Here is the argument, for a rectangle $a \le x \le b$, $c \le y \le d$ and continuous $f$. Cut $[a, b]$ into columns of width $\Delta x$ and $[c, d]$ into rows of height $\Delta y$. The Riemann sum over the small rectangles, with sample points $(x_i, y_j)$, can be added up column by column:

$$
\sum_i \sum_j f(x_i, y_j)\,\Delta y\,\Delta x = \sum_i \Big( \underbrace{\sum_j f(x_i, y_j)\,\Delta y}_{\text{Riemann sum for } \int_c^d f(x_i, y)\,dy} \Big) \Delta x .
$$

The bracket is a Riemann sum for the single-variable integral $S(x_i) = \int_c^d f(x_i, y)\,dy$. As $\Delta y \to 0$ it tends to $S(x_i)$. The remaining sum $\sum_i S(x_i)\,\Delta x$ is then a Riemann sum for $\int_a^b S(x)\,dx$. Taking both limits gives the iterated integral. (For a continuous $f$ on a closed rectangle the bracket is close to $S(x_i)$ by the same small amount for every $i$ once $\Delta y$ is small, which is what lets us take the limit in $\Delta y$ first and then in $\Delta x$; a full proof is analysis.) Nothing in the argument depended on adding columns before rows, so adding rows first gives the same number, which is the rectangle case of the theorem below.

> **Theorem 10.1 (iterated integrals, Fubini for a continuous function)**
>
> If $f$ is continuous on the rectangle $a \le x \le b$, $c \le y \le d$, then $\iint_R f\,dA = \int_a^b\!\int_c^d f\,dy\,dx = \int_c^d\!\int_a^b f\,dx\,dy$. More generally, if $R$ is described by $a \le x \le b$ and $g_1(x) \le y \le g_2(x)$ with $g_1 \le g_2$ both continuous, then $\iint_R f\,dA = \int_a^b\!\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\,dx$, and the same holds with the roles of $x$ and $y$ exchanged.

The proof above is the standard sketch for rectangles; the course states and uses the result without proving it, and a full proof for general regions belongs to a course in analysis. For us the hypotheses matter: the function must be continuous (or at least well behaved) on the region, and the region must be bounded. The theorem fails for some badly behaved functions on unbounded regions, and the order matters there.

### A first complete computation

> **Worked example 10.2: volume under $z = 1 - x^2 - y^2$ over the unit square**
>
> $R$ is $0 \le x \le 1$, $0 \le y \le 1$. Lecture 16 does this example. Part of the surface lies below the $xy$-plane (at the corner $(1, 1)$, $z = -1$), so the integral counts that part negatively, as a signed volume.
>
> Inner integral, $x$ held fixed: $\int_0^1 (1 - x^2 - y^2)\,dy = \big[\,y - x^2 y - \tfrac{y^3}{3}\,\big]_{y=0}^{y=1} = 1 - x^2 - \tfrac13 = \tfrac23 - x^2$. The result has no $y$ left, as it should: $y$ was the integration variable.
>
> Outer integral: $\int_0^1 (\tfrac23 - x^2)\,dx = \big[\,\tfrac23 x - \tfrac{x^3}{3}\,\big]_0^1 = \tfrac23 - \tfrac13 = \tfrac13$.
>
> Reversing the order ($dx\,dy$) gives, by the symmetry of the integrand in $x$ and $y$, the same inner result $\tfrac23 - y^2$ and the same total $\tfrac13$. Sanity check: the midpoint sum with sixteen columns in Section 10.2 was $0.34375$.

For a rectangle whose integrand factors as $f(x, y) = p(x)\,q(y)$, the inner integral is a constant multiple of $p(x)$ and the double integral is a product: $\iint p(x)q(y)\,dA = \int p\,dx\cdot\int q\,dy$. For instance $\int_0^2\!\int_0^3 x y^2\,dy\,dx = \int_0^2 x\,dx\cdot\int_0^3 y^2\,dy = 2 \cdot 9 = 18$. Use this shortcut only when the region is a rectangle (with limits that are constants) and the integrand really is a product.

## 10.4 Choosing the limits from the region

The hardest part of a double integral is not the antiderivatives. It is writing the limits. The Mattuck notes on limits in iterated integrals describe a procedure that "works in any coordinate system", and the first rule is: *always begin by sketching the region.*

### The procedure for $dy\,dx$ (vertical stripes)

1. **Hold $x$ fixed and let $y$ increase.** The point $(x, y)$ then traces a vertical line through the region.
2. **Inner limits.** Integrate from the $y$-value where the vertical line enters $R$ to the $y$-value where it leaves. These are functions of $x$ (or constants).
3. **Outer limits.** Let $x$ increase from the smallest $x$ for which the vertical line meets $R$ to the largest. These are numbers.

For $dx\,dy$ do the same with the roles exchanged: hold $y$ fixed, trace a horizontal line, find where it enters and leaves; the outer limits for $y$ are numbers.

> **Worked example 10.3: the region between a line and a circle**
>
> Let $R$ be the part of the first quadrant that lies outside the line $x + y = 1$ but inside the circle $x^2 + y^2 = 1$ (the notes of Mattuck draw this region). Find its area.
>
> Vertical stripes: a vertical line at $x$ enters $R$ where it meets the line, $y = 1 - x$, and leaves where it meets the circle, $y = \sqrt{1 - x^2}$. The line meets the region for $0 \le x \le 1$. So $\text{area} = \int_0^1\!\int_{1 - x}^{\sqrt{1 - x^2}} dy\,dx$.
>
> Inner: $\sqrt{1 - x^2} - (1 - x)$. Outer: $\int_0^1 \sqrt{1 - x^2}\,dx = \tfrac{\pi}{4}$ (a quarter of the unit disc) and $\int_0^1 (1 - x)\,dx = \tfrac12$. The area is $\tfrac{\pi}{4} - \tfrac12 \approx 0.2854$.
>
> Horizontal stripes: a horizontal line at height $y$ enters where it meets the line, $x = 1 - y$, and leaves at the circle, $x = \sqrt{1 - y^2}$; $y$ runs from 0 to 1. The notes write this as $\int_0^1\!\int_{1-y}^{\sqrt{1-y^2}} dx\,dy$, which by symmetry is the same number. Check: the region is the quarter disc (area $\pi/4 \approx 0.785$) minus the triangle under the line (area $\tfrac12$), and $0.785 - 0.5 = 0.285$.

### A region bounded by two curves

When two curves bound the region, the first job is to find where they cross, because those crossing points give the outer limits.

> **Worked example 10.4: the mass of a plate between a parabola and a line**
>
> A thin plate occupies the region $R$ between the parabola $y = x^2$ and the line $y = 2x$. Its density at height $y$ is $\delta(x, y) = y$ (heavier towards the top). Find the mass.
>
> Crossing points: $x^2 = 2x$ gives $x = 0$ and $x = 2$, so the points are $(0, 0)$ and $(2, 4)$. Between them the line is above the parabola (at $x = 1$: $y = 2$ versus $y = 1$). A vertical stripe at $x$ runs from $y = x^2$ to $y = 2x$, for $0 \le x \le 2$.
>
> The mass is $M = \iint_R \delta\,dA = \int_0^2\!\int_{x^2}^{2x} y\,dy\,dx$.
>
> Inner: $\big[\tfrac{y^2}{2}\big]_{x^2}^{2x} = 2x^2 - \tfrac{x^4}{2}$. Outer: $\int_0^2 \big(2x^2 - \tfrac{x^4}{2}\big)dx = \tfrac{16}{3} - \tfrac{16}{5} = \tfrac{32}{15}$.
>
> The area of the region is $\int_0^2 (2x - x^2)\,dx = \tfrac43$, so the average density is $\tfrac{32}{15} \div \tfrac43 = \tfrac85 = 1.6$. The density $y$ ranges from 0 to 4 over the region, and most of the area is at modest heights, so an average of 1.6 is plausible.

The next figure shows this region with both ways of slicing it.

<!-- visual:f10-2 -->

The interactive lets you drag the slice and switch the order. Watch what happens to the inner limits as the slice moves, and what the outer limits are.

<!-- visual:i10-2 -->

### Common mistakes with limits

> **Warning: four ways limits go wrong**
>
> 1. *Outer limits that contain the inner variable.* $\int_0^{x}\!\int_0^1 f\,dx\,dy$ is meaningless: after the integrals are done, no variable may be left over. The inner limits can contain the outer variable; the outer limits are numbers.
> 2. *Swapping the limits without redrawing the region.* The limits $\int_0^1\!\int_x^1 \dots dy\,dx$ do not become $\int_0^1\!\int_x^1 \dots dx\,dy$. Section 10.5 shows what they become.
> 3. *Forgetting the integrand is also part of the setup.* If the region is a disc and the integrand is $\sqrt{x^2 + y^2}$, the region and the integrand want polar coordinates; Section 10.6.
> 4. *A stripe that enters or leaves through two different curves.* If the lower boundary changes formula part-way across, the region must be split (Section 10.5).

Volume problems use the same limits. The course's Problems: Regions of Integration includes a tetrahedron bounded by the coordinate planes and the plane $x + y + z = 1$. Its height function is $z = 1 - x - y$ over the triangle $0 \le y \le 1 - x$, $0 \le x \le 1$, so the volume is $\int_0^1\!\int_0^{1-x} (1 - x - y)\,dy\,dx = \tfrac16$, which is the familiar "one third base times height" for a pyramid-like solid: $\tfrac13\cdot\tfrac12\cdot 1 = \tfrac16$. A second check in the same spirit is a plane: over the triangle with vertices $(0, 0)$, $(3, 0)$, $(0, 2)$ the plane $z = 6 - 2x - 3y$ has heights $6, 0, 0$ above the three corners, and $\int_0^3\!\int_0^{2 - 2x/3} (6 - 2x - 3y)\,dy\,dx = 6$, equal to the area $3$ times the mean of the three corner heights, $2$. A plane over a triangle always integrates to area times the average of the corner heights.

## 10.5 Exchanging the order of integration

### Why bother?

Theorem 10.1 says the two orders give the same number, so why change? Lecture 16 gives two reasons. Sometimes the region has a shape that is easier to describe one way. And sometimes the integrand has an antiderivative in one variable but not in the other. A function such as $e^{-y^2}$ or $\sin y / y$ cannot be integrated in closed form with respect to $y$. If it appears as $\int\!\int \dots dy\,dx$ you are stuck at the first step; reversed to $dx\,dy$, the $y$-factor is a constant during the inner integral, and the problem becomes easy. The lecture's own summary is that in principle it always works both ways, but in practice one of the two calculations can be far harder.

### You cannot just swap the limits

Lecture 16 warns about the temptation: if the inner limits contain $x$ and you move them to the outside, you would end up with an expression in $x$ after all the integration is done, "and you would never get a number out of that". The only safe method is to redraw the region and read the limits off the new stripes.

> **Method: exchanging the order**
>
> 1. Read the given limits and write down the region they describe: inner limits give the curves that bound each stripe, outer limits give the first and last stripe.
> 2. Sketch the region, marking the corner points where the boundary curves meet.
> 3. Re-slice in the other direction: hold the new outer variable fixed, trace a line in the new direction, and read where it enters and leaves.
> 4. Write the new outer limits as numbers: the lowest and highest values of the new outer variable on the region.
> 5. Check with a quick integral you can do both ways, such as $\iint_R dA$, the area.

> **Worked example 10.5: an integral that only works backwards**
>
> Evaluate $I = \int_0^1\!\int_{\sqrt{x}}^{1} \cos(y^3)\,dy\,dx$.
>
> The function $\cos(y^3)$ has no elementary antiderivative in $y$, so the inner integral is not available. Read the region: for each $x$ in $[0, 1]$, $y$ runs from $\sqrt{x}$ up to $1$. So $R$ is bounded below by the curve $y = \sqrt{x}$, above by the line $y = 1$, and on the left by the $y$-axis $x = 0$. The corner points are $(0, 0)$, $(0, 1)$ and $(1, 1)$.
>
> Now slice horizontally. At height $y$, the line enters $R$ at $x = 0$ and leaves where it meets the curve $y = \sqrt{x}$, that is where $x = y^2$. Heights run from $y = 0$ to $y = 1$. So
>
> $I = \int_0^1\!\int_0^{y^2} \cos(y^3)\,dx\,dy$.
>
> Inner: $\int_0^{y^2} \cos(y^3)\,dx = y^2\cos(y^3)$ (the integrand does not contain $x$). Outer: $\int_0^1 y^2\cos(y^3)\,dy = \big[\tfrac13\sin(y^3)\big]_0^1 = \tfrac13\sin 1 \approx 0.2805$.
>
> Check: the area of $R$ is $\int_0^1 y^2\,dy = \tfrac13$, and $\cos(y^3)$ lies between $\cos 1 \approx 0.540$ and $1$ on $R$, so the integral must lie between $0.18$ and $0.33$. It does. A numerical double integral gives the same value.

The course's own examples follow the same pattern. Problems: Exchanging the Order of Integration asks for $\int_0^2\!\int_x^2 e^{-y^2}\,dy\,dx$; the region is the triangle with vertices $(0, 0)$, $(0, 2)$, $(2, 2)$, and reversed it is $\int_0^2\!\int_0^y e^{-y^2}\,dx\,dy = \int_0^2 y e^{-y^2}\,dy = \tfrac12(1 - e^{-4}) \approx 0.4908$. The solution comments that this seems plausible, since the surface has height between $e^{-4} \approx 0.02$ and $1$ over a triangle of area 2. Lecture 16's example $\int_0^1\!\int_x^{\sqrt{x}} \tfrac{e^y}{y}\,dy\,dx$ reverses to $\int_0^1\!\int_{y^2}^{y} \tfrac{e^y}{y}\,dx\,dy = \int_0^1 (e^y - y e^y)\,dy = e - 2$. The course's problems on changing the order also include $\int_0^{\pi/2}\!\int_x^{\pi/2} \tfrac{\sin y}{y}\,dy\,dx$, which becomes $\int_0^{\pi/2}\!\int_0^{y} \tfrac{\sin y}{y}\,dx\,dy = \int_0^{\pi/2} \sin y\,dy = 1$.

### When the region must be split

Sometimes one of the two orders needs a single formula for the whole region and the other does not. The next example shows a region where the lower or upper boundary changes formula part-way across.

> **Worked example 10.6: splitting a triangle**
>
> Let $R$ be the triangle with vertices $(0, 0)$, $(1, 1)$ and $(2, 0)$, and let $f(x, y) = x$. Horizontal stripes need one formula: at height $y$ (from $0$ to $1$) the stripe runs from the left edge $x = y$ to the right edge $x = 2 - y$. So
>
> $\iint_R x\,dA = \int_0^1\!\int_y^{2 - y} x\,dx\,dy$. Inner: $\tfrac12\big[(2 - y)^2 - y^2\big] = \tfrac12(4 - 4y) = 2 - 2y$. Outer: $\int_0^1 (2 - 2y)\,dy = 1$.
>
> Vertical stripes need two formulas. For $0 \le x \le 1$ the stripe runs from $y = 0$ to the left edge $y = x$, but for $1 \le x \le 2$ it runs from $y = 0$ to the right edge $y = 2 - x$. By additivity (Section 10.2) split $R$ along the line $x = 1$:
>
> left part: $\int_0^1\!\int_0^{x} x\,dy\,dx = \int_0^1 x^2\,dx = \tfrac13$; right part: $\int_1^2\!\int_0^{2 - x} x\,dy\,dx = \int_1^2 x(2 - x)\,dx = \big[x^2 - \tfrac{x^3}{3}\big]_1^2 = \tfrac43 - \tfrac23 = \tfrac23$.
>
> The sum is $\tfrac13 + \tfrac23 = 1$, in agreement with the other order. Here the horizontal order was cheaper. Conversely, if a problem arrives as the sum $\int_0^1\!\int_0^x x\,dy\,dx + \int_1^2\!\int_0^{2-x} x\,dy\,dx$, exchanging the order turns the two pieces into the single integral $\int_0^1\!\int_y^{2-y} x\,dx\,dy$.

The figure shows the triangle with both families of stripes. Notice that every horizontal stripe starts on the left edge and ends on the right edge, but a vertical stripe changes its upper boundary from one edge to the other at the dashed line $x = 1$.

<!-- visual:f10-3 -->

> **Warning: sanity checks for a changed order**
>
> After exchanging the order, run two checks. First, put $f = 1$ and compare both areas: if they disagree, the region was read wrongly. Second, the outer limits of the new integral must be numbers and the inner limits must not contain the inner variable. If your answer contains a leftover variable, or if the new region is bigger or smaller than the picture, redraw it.

## 10.6 Polar coordinates

### The problem

Try to compute the volume under the paraboloid $z = 4 - x^2 - y^2$ above the disc $x^2 + y^2 \le 4$ in rectangular coordinates. The limits are $y = \pm\sqrt{4 - x^2}$, and the inner integral produces $\big(4 - x^2\big)^{3/2}$, which needs a trigonometric substitution; Lecture 16 meets exactly this difficulty with the quarter-disc and remarks that the right way to do it is in polar coordinates. When the region is a disc or sector, or the integrand depends on $x^2 + y^2$, describing points by distance and angle is far more natural.

### Polar coordinates

The polar coordinates $(r, \theta)$ of a point are its distance $r$ from the origin and the angle $\theta$ from the positive $x$-axis to the ray through the point. They are related to rectangular coordinates by

$$
x = r\cos\theta, \qquad y = r\sin\theta, \qquad r = \sqrt{x^2 + y^2}, \qquad \tan\theta = \frac{y}{x}\ \ (x \ne 0).
$$

The angle is not unique: adding any multiple of $2\pi$ to $\theta$ gives the same point, and the origin has $r = 0$ with any $\theta$. This is why, going from $(x, y)$ to $(r, \theta)$, the notes write the inverse tangent in quotation marks: $\tan^{-1}$ alone does not tell you the quadrant. Always decide the quadrant from the signs of $x$ and $y$. For example the point $(-1, 1)$ has $r = \sqrt2$ and $\theta = 3\pi/4$, not $-\pi/4$.

### The area element

In rectangular coordinates a small rectangle with sides $\Delta x$ and $\Delta y$ has area $\Delta x\,\Delta y$. In polar coordinates the natural small piece is cut by two circles of radii $r$ and $r + \Delta r$ and two rays at angles $\theta$ and $\theta + \Delta\theta$. It is a curved "rectangle". Its sides are:

- a radial side of length $\Delta r$ (on both sides), and
- arcs of length $r\,\Delta\theta$ (the inner arc; the outer arc is $(r + \Delta r)\Delta\theta$, slightly longer).

So its area is approximately $\Delta A \approx (\Delta r)(r\,\Delta\theta)$. There is a way to make this exact. The piece is the difference of two circular sectors, and a sector of radius $\rho$ and angle $\Delta\theta$ has area $\tfrac12\rho^2\Delta\theta$, so

$$
\Delta A = \tfrac12 (r + \Delta r)^2\Delta\theta - \tfrac12 r^2\Delta\theta = \tfrac12\big(2r + \Delta r\big)\Delta r\,\Delta\theta = \bar r\,\Delta r\,\Delta\theta, \qquad \bar r = r + \tfrac12\Delta r .
$$

The piece has exactly area $\bar r\,\Delta r\,\Delta\theta$, where $\bar r$ is the radius halfway between the two circles. In the limit $\Delta r \to 0$ we have $\bar r \to r$, giving the course's key formula:

$$
dA = r\,dr\,d\theta .
$$

Numerical check: take $r = 2$, $\Delta r = 0.5$, $\Delta\theta = 0.5$. The exact area is $\tfrac12(2.5^2 - 2^2)(0.5) = 0.5625$. The approximation $r\,\Delta r\,\Delta\theta = 2(0.5)(0.5) = 0.5$ is off by about 11 percent, because the piece is not that small; using the midpoint radius $2.25$ gives $2.25(0.5)(0.5) = 0.5625$ exactly.

<!-- visual:f10-4 -->

> **Key idea: the extra $r$**
>
> In polar coordinates, $\iint_R f\,dA = \iint f(r\cos\theta, r\sin\theta)\,r\,dr\,d\theta$. The factor $r$ is not optional. Far from the origin the angular pieces are wider, so a bit of area at radius $r$ is $r$ times as wide as the same $d\theta$ at radius 1. Forgetting it is the commonest error with polar integrals. Chapter 11 derives the same factor as a special case of the Jacobian.

### Limits in polar coordinates

The procedure is the one you already know, with rays in place of lines. Integrating $r$ first:

1. **Hold $\theta$ fixed and let $r$ increase.** The point traces a ray out of the origin.
2. **Inner limits.** Integrate from the $r$-value where the ray enters the region to the $r$-value where it leaves. When the origin is inside or on the boundary, the ray enters at $r = 0$.
3. **Outer limits.** Integrate from the smallest $\theta$ whose ray meets the region to the largest.

To describe the boundary you need curves in polar form. Substituting $x = r\cos\theta$, $y = r\sin\theta$:

| Curve | Polar equation |
|---|---|
| circle centred at the origin, radius $a$ | $r = a$ |
| line through the origin at angle $\alpha$ | $\theta = \alpha$ |
| vertical line $x = c$ | $r = c\sec\theta$ |
| horizontal line $y = c$ | $r = c\csc\theta$ (that is, $c/\sin\theta$) |
| line $x + y = 1$ | $r = 1/(\cos\theta + \sin\theta)$ |
| circle of radius $a$ centred at $(a, 0)$ | $r = 2a\cos\theta$, for $-\pi/2 \le \theta \le \pi/2$ |
| cardioid | $r = a(1 + \cos\theta)$ |

The circle entry comes from algebra in the notes: multiplying $r = 2a\cos\theta$ by $r$ gives $r^2 = 2ar\cos\theta$, that is $x^2 + y^2 = 2ax$, which is $(x - a)^2 + y^2 = a^2$. The range of $\theta$ follows from the picture: the circle is tangent to the $y$-axis at the origin, so only rays pointing into the right half-plane hit it.

> **Warning: negative $r$**
>
> Plotting allows negative $r$, but the course's convention is that $r$ is positive: the point behind the origin at angle $0$ is described as $r > 0$ with $\theta = \pi$. Do not use negative $r$ when setting up an integral; use symmetry and integrate only over regions where $r \ge 0$. In the same way, "$0 \le \theta \le 2\pi$" is fine, but each point must be covered exactly once.

> **Worked example 10.7: the paraboloid, in polar coordinates**
>
> Find the volume under $z = 4 - x^2 - y^2$ and above the disc $x^2 + y^2 \le 4$. In polar form $z = 4 - r^2$. Rays from the origin enter at $r = 0$ and leave at $r = 2$ for every direction, and $\theta$ runs from $0$ to $2\pi$. So
>
> $V = \int_0^{2\pi}\!\int_0^2 (4 - r^2)\,r\,dr\,d\theta$. Inner: $\big[2r^2 - \tfrac{r^4}{4}\big]_0^2 = 8 - 4 = 4$. Outer: $\int_0^{2\pi} 4\,d\theta = 8\pi \approx 25.13$.
>
> Check: the solid is a dome of height 4 over a disc of area $4\pi \approx 12.57$; a dome whose height falls from $4$ at the centre to $0$ at the rim should hold less than a cylinder of height 4, namely $16\pi \approx 50.3$, and more than a cone of the same height, namely $\tfrac13\cdot 4\cdot 4\pi = \tfrac{16\pi}{3}\approx 16.8$. Our $8\pi$, exactly half the cylinder, is in between. The course's version of this example uses $z = 1 - x^2 - y^2$ and gets $\pi/2$; the same ratio, since the cylinder there has volume $\pi$.

> **Worked example 10.8: a disc whose rim passes through the origin**
>
> A thin disc occupies $(x - 1)^2 + y^2 \le 1$, that is the circle of radius 1 centred at $(1, 0)$, with density $\delta = x$. Find its mass.
>
> The circle passes through the origin; in polar form $r = 2\cos\theta$ (take $a = 1$). Rays at angles $-\pi/2 \le \theta \le \pi/2$ enter at $r = 0$ and leave at $r = 2\cos\theta$. The density is $x = r\cos\theta$, and
>
> $M = \int_{-\pi/2}^{\pi/2}\!\int_0^{2\cos\theta} (r\cos\theta)\,r\,dr\,d\theta$. Inner: $\cos\theta\cdot\tfrac{(2\cos\theta)^3}{3} = \tfrac83\cos^4\theta$. Outer: $\tfrac83\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta = \tfrac83\cdot\tfrac{3\pi}{8} = \pi$.
>
> Check: the disc has area $\pi$ and its density $x$ has average $1$ (the centre is at $x = 1$ and the density is linear), so $\pi$ is the expected mass. The integral $\int\cos^4\theta\,d\theta$ uses the double-angle formula twice: $\cos^4\theta = \tfrac38 + \tfrac12\cos 2\theta + \tfrac18\cos 4\theta$, and the cosine terms integrate to zero over $[-\pi/2, \pi/2]$, leaving $\tfrac38\cdot\pi$.

A boundary that is a straight line not through the origin turns up in the next example. Rectangular coordinates are also fine here; doing it both ways is a good check.

> **Worked example 10.9: a rectangular integral in polar clothes**
>
> Compute $J = \int_1^2\!\int_0^x \dfrac{dy\,dx}{x^2 + y^2}$.
>
> The region is the four-sided figure $1 \le x \le 2$, $0 \le y \le x$ with vertices $(1, 0)$, $(2, 0)$, $(2, 2)$, $(1, 1)$: it lies between the vertical lines $x = 1$ and $x = 2$, above the $x$-axis and below the line $y = x$. In polar terms, rays from the origin with $0 \le \theta \le \pi/4$ enter the region at the line $x = 1$, which is $r = \sec\theta$, and leave at the line $x = 2$, which is $r = 2\sec\theta$. The integrand is $1/r^2$, so
>
> $J = \int_0^{\pi/4}\!\int_{\sec\theta}^{2\sec\theta} \dfrac{1}{r^2}\,r\,dr\,d\theta$. Inner: $\ln(2\sec\theta) - \ln(\sec\theta) = \ln 2$. Outer: $\tfrac{\pi}{4}\ln 2 \approx 0.5444$.
>
> In rectangular coordinates, the inner integral is $\int_0^x \tfrac{dy}{x^2 + y^2} = \tfrac1x\arctan\tfrac{y}{x}\big|_0^x = \tfrac{\pi}{4x}$, and the outer integral is $\tfrac{\pi}{4}\int_1^2\tfrac{dx}{x} = \tfrac{\pi}{4}\ln 2$. Same answer. The polar inner integral did not depend on $\theta$: the factor $r$ from the area element cancelled the $1/r^2$ down to $1/r$, whose integral over the radial range $[\sec\theta, 2\sec\theta]$ is the logarithm of the ratio $2$.

### Areas in polar coordinates

With $f = 1$ the double integral is an area. Two examples from the course's polar problem set: the area inside the cardioid $r = 1 + \cos\theta$ is $\int_0^{2\pi}\!\int_0^{1+\cos\theta} r\,dr\,d\theta = \int_0^{2\pi}\tfrac12(1 + \cos\theta)^2\,d\theta = \tfrac12\big(2\pi + 0 + \pi\big) = \tfrac{3\pi}{2}$, using $\int_0^{2\pi}\cos^2\theta\,d\theta = \pi$. And the circle $r = 2a\cos\theta$ has area $\int_{-\pi/2}^{\pi/2}\!\int_0^{2a\cos\theta} r\,dr\,d\theta = \int_{-\pi/2}^{\pi/2} 2a^2\cos^2\theta\,d\theta = 2a^2\cdot\tfrac{\pi}{2} = \pi a^2$, as it must be for a circle of radius $a$. Exercise 8 asks for a cardioid and a petal of a rose.

The same iterated-integral idea works in any coordinate system, a point Mattuck's notes make explicit; Chapter 11 turns it into a general rule.

## 10.7 Mass, centre of mass and average value

### Mass

A plate has density $\delta(x, y)$, measured in mass per unit area. A small piece of area $dA$ at the point $(x, y)$ has mass $dm = \delta(x, y)\,dA$, because on a tiny piece the density is nearly constant. Adding the pieces,

$$
M = \iint_R \delta(x, y)\,dA .
$$

Worked example 10.4 was exactly this computation.

### Centre of mass in one dimension

Before two dimensions, recall the one-dimensional case from the notes on Mass and average value. Two equal masses at positions $x_1$ and $x_2$ balance at the midpoint, $x_{\text{cm}} = \tfrac12(x_1 + x_2)$. If the masses are $m_1 = 2$ and $m_2 = 1$ the balance point moves towards the heavier one: $x_{\text{cm}} = \tfrac{2x_1 + x_2}{3}$. For instance for $x_1 = 0$, $x_2 = 3$ it is at $x = 1$, one third of the way along from the heavier mass. In general

$$
x_{\text{cm}} = \frac{\sum m_i x_i}{\sum m_i} = \text{weighted average of position, weighted by mass.}
$$

Analogy: a see-saw. Where the analogy breaks: a plate has to balance on a point in two directions at once, and the weighting is by an integral, not a finite sum. A continuous density $\delta(x)$ on a segment $[a, b]$ replaces the sums by integrals, $M = \int_a^b\delta\,dx$ and $x_{\text{cm}} = \tfrac1M\int_a^b x\,\delta\,dx$.

### Centre of mass in two dimensions

> **Definition: mass and centre of mass of a plate**
>
> For a region $R$ with density $\delta(x, y) \ge 0$ and total mass $M > 0$:
> $M = \iint_R \delta\,dA$, $\ x_{\text{cm}} = \dfrac{1}{M}\iint_R x\,\delta\,dA$, $\ y_{\text{cm}} = \dfrac{1}{M}\iint_R y\,\delta\,dA$.

The justification is the usual one. A piece at $(x, y)$ has mass $\delta\,dA$ and $x$-coordinate $x$. The centre of mass is the average of position weighted by mass, so the numerator is the sum of "position times mass of the piece", which is $\iint x\,\delta\,dA$, and the denominator is the total mass. If $\delta = 1$ (a uniform plate) the formulas give the **centroid**, the geometric centre of the shape: the notes remark that the geometric centre is the average of $x$ and $y$ with respect to *area*, while the centre of mass averages with respect to *mass*.

> **Worked example 10.10: a triangular plate that is heavier on the right**
>
> The plate is the triangle $0 \le y \le x \le 1$ (vertices $(0, 0)$, $(1, 0)$, $(1, 1)$) with density $\delta = x$. A vertical stripe at $x$ runs from $y = 0$ to $y = x$.
>
> Mass: $M = \int_0^1\!\int_0^x x\,dy\,dx = \int_0^1 x^2\,dx = \tfrac13$.
>
> First moments: $\iint x\delta\,dA = \int_0^1\!\int_0^x x^2\,dy\,dx = \int_0^1 x^3\,dx = \tfrac14$ and $\iint y\delta\,dA = \int_0^1\!\int_0^x xy\,dy\,dx = \int_0^1 \tfrac{x^3}{2}\,dx = \tfrac18$.
>
> Centre of mass: $x_{\text{cm}} = \tfrac14\div\tfrac13 = \tfrac34$ and $y_{\text{cm}} = \tfrac18\div\tfrac13 = \tfrac38$.
>
> Checks. The uniform triangle has centroid $(\tfrac23, \tfrac13)$ (the average of the three vertices). Since the plate is heavier on the right, the centre of mass should have moved right and, because the right edge is the tall one, up: $(\tfrac34, \tfrac38)$ is to the right of and above the centroid. It also lies inside the triangle, as $\tfrac38 < \tfrac34$.

<!-- visual:f10-5 -->

The figure compares the two points. The shaded triangle is the plate, darker where it is denser; the cross is the centroid of the shape and the dot is the centre of mass. Notice that adding weight on the right edge drags the balance point towards that edge without moving it out of the triangle.

### Symmetry shortcuts

Many integrals need not be computed at all. If the region is symmetric about the $y$-axis (a point $(x, y)$ is in $R$ exactly when $(-x, y)$ is) and the density is also unchanged under $x \to -x$, then the integrand $x\,\delta$ is *odd* in $x$: its values at $x$ and $-x$ cancel, so $\iint x\,\delta\,dA = 0$ and $x_{\text{cm}} = 0$. The same holds for every axis of symmetry. The notes use symmetry in the unit-square example ($\delta = xy$, $M = \tfrac14$, $x_{\text{cm}} = \tfrac23$): swapping $x$ and $y$ changes neither region nor density, so $y_{\text{cm}} = x_{\text{cm}} = \tfrac23$ without a second computation.

Symmetry also works inside an integral: the integral of an odd function over a symmetric region is zero, and the integral of an even function is twice the integral over one half. For example $\int_{-2}^{2}\!\int_{-1}^{1} x y^2\,dx\,dy = 0$, since $x y^2$ is odd in $x$ and the $x$-limits are symmetric. And the uniform half-disc $0 \le r \le a$, $0 \le \theta \le \pi$ has $x_{\text{cm}} = 0$ by symmetry, so only $y_{\text{cm}}$ has to be computed: $\iint y\,dA = \int_0^\pi\!\int_0^a (r\sin\theta)\,r\,dr\,d\theta = \tfrac{a^3}{3}\cdot 2 = \tfrac{2a^3}{3}$, while the area is $\tfrac{\pi a^2}{2}$, so $y_{\text{cm}} = \tfrac{4a}{3\pi} \approx 0.424a$.

> **Warning: the centre of mass need not lie in the region**
>
> A ring $b \le r \le a$ has its centre of mass at the origin, which is not part of the ring. The centre of mass is the balance point, not necessarily a point of the object.

### Average value

The same idea gives averages. The **average value of $f$ over $R$** (with respect to area) is

$$
\bar f = \frac{1}{\operatorname{area}(R)}\iint_R f\,dA .
$$

Why: if you sample $f$ at $n$ points chosen uniformly over $R$, each sample represents $\operatorname{area}(R)/n$ of area, so the average is $\tfrac1n\sum f(x_i, y_i) = \tfrac{1}{\operatorname{area}(R)}\sum f(x_i, y_i)\Delta A_i$. The notes add that "the average value of a function" means with respect to area unless stated otherwise (and, later, volume for triple integrals). Two direct consequences: the integral equals average times area, $\iint_R f\,dA = \bar f\cdot\operatorname{area}(R)$, and the centre of mass is the average of $x$ and $y$ weighted by $\delta$.

A quick example. The average of $f = x^2 + y^2$ over the unit square $0 \le x, y \le 1$ is $\tfrac23$, because $\iint (x^2 + y^2)\,dA = \tfrac13 + \tfrac13$ and the area is $1$. The average height of the paraboloid $z = 4 - r^2$ over the disc of radius $2$ is $8\pi/(4\pi) = 2$, using Worked example 10.7: half the maximum height.

> **Worked example 10.11: the average distance from the centre of a square**
>
> Place a square of side $1$ with its centre at the origin (the course's example uses side $2a$; we set $a = \tfrac12$). Find the average distance of a point of the square from its centre. This is $\bar f$ for $f = \sqrt{x^2 + y^2} = r$.
>
> The square has area $1$. By symmetry in the eight congruent triangles cut off by the axes and the diagonals, the integral is $8$ times the integral over one triangle, say $0 \le \theta \le \pi/4$, $0 \le x \le \tfrac12$. In that triangle a ray at angle $\theta$ leaves the square through the side $x = \tfrac12$, that is $r = \tfrac12\sec\theta$. So
>
> $\bar f = 8\int_0^{\pi/4}\!\int_0^{(1/2)\sec\theta} r\cdot r\,dr\,d\theta = 8\int_0^{\pi/4}\tfrac13\cdot\tfrac18\sec^3\theta\,d\theta = \tfrac13\int_0^{\pi/4}\sec^3\theta\,d\theta$.
>
> Using $\int\sec^3\theta\,d\theta = \tfrac12\big(\sec\theta\tan\theta + \ln|\sec\theta + \tan\theta|\big)$ (integration by parts), $\int_0^{\pi/4}\sec^3\theta\,d\theta = \tfrac12\big(\sqrt2 + \ln(1 + \sqrt2)\big) \approx 1.1478$. Therefore
>
> $\bar f = \dfrac{\sqrt2 + \ln(1 + \sqrt2)}{6} \approx 0.3826$.
>
> Sanity check: the farthest points of the square are the corners, at distance $\tfrac{\sqrt2}{2} \approx 0.707$, and the centre is at distance $0$, so any average lies between $0$ and $0.707$. A numerical double integral confirms $0.3826$. For comparison, a disc of the same area $1$ has radius $1/\sqrt\pi \approx 0.564$, and the average distance from the centre of a disc of radius $a$ is $\tfrac{2a}{3}$ (compute $\tfrac{1}{\pi a^2}\int_0^{2\pi}\!\int_0^a r\cdot r\,dr\,d\theta$), here $0.376$, close to the square's $0.383$. The square is slightly more spread out because its corners stick out.

Notice how polar coordinates rescued a computation whose region, a square, is not a disc: the integrand $r$ is natural in polar form, and each triangle is bounded by a ray condition and one line, $r = \tfrac12\sec\theta$, taken from the table in Section 10.6.

## 10.8 Moment of inertia

### What it measures

Mass measures resistance to a change of straight-line motion. The **moment of inertia** measures resistance to a change of *rotation* about a chosen axis, and it depends on where the mass is: material far from the axis counts more. The notes (Moment of Inertia) leave the physics to a physics course but give the working definition. A point mass $m$ at distance $d$ from the axis has

$$
I = m\,d^2 .
$$

Where this comes from: a point mass $m$ moving on a circle of radius $d$ at angular speed $\omega$ has speed $v = d\omega$, so its kinetic energy is $\tfrac12 m v^2 = \tfrac12 (m d^2)\omega^2$. Lecture 17 makes the same comparison: kinetic energy of translation is $\tfrac12 m v^2$, so $m$ plays the role of mass, and kinetic energy of rotation is $\tfrac12 I\omega^2$, so $I$ plays the role of mass for rotation.

A distributed mass is a sum of such pieces. A small piece with mass $dm = \delta\,dA$ at distance $d$ from the axis contributes $dI = d^2\,dm$, and

$$
I = \iint_R (\text{distance to axis})^2\,\delta\,dA .
$$

For the three most common axes in the plane:

| Axis | Distance squared | Name and formula |
|---|---|---|
| the $y$-axis | $x^2$ | $I_y = \iint x^2\,\delta\,dA$ |
| the $x$-axis | $y^2$ | $I_x = \iint y^2\,\delta\,dA$ |
| the origin ($z$-axis) | $r^2 = x^2 + y^2$ | polar moment $I_0 = \iint (x^2 + y^2)\,\delta\,dA$ |

Notice the apparent crossing: $I_y$ has $x^2$ in it, because the distance to the $y$-axis is $|x|$. Lecture 17 comments on the same oddity for $I_x$.

The table gives a free result. Since $x^2 + y^2 = r^2$ is just the sum, $I_0 = I_x + I_y$: the polar moment about the origin is the sum of the moments about two perpendicular axes through it. This holds for any plane region and any density; it is the perpendicular axis theorem. The check on the notes' square: with $\delta = xy$ on the unit square, $I_y = \int_0^1\!\int_0^1 x^3y\,dy\,dx = \tfrac18$ and $I_x = \tfrac18$ by symmetry, so $I_0 = \tfrac14$, matching the notes' direct computation.

> **Worked example 10.12: a rectangular plate**
>
> The plate occupies $0 \le x \le 2$, $0 \le y \le 1$ with density $\delta = x$. Find $M$, $I_y$, $I_x$ and $I_0$.
>
> $M = \int_0^2\!\int_0^1 x\,dy\,dx = \int_0^2 x\,dx = 2$.
>
> $I_y = \int_0^2\!\int_0^1 x^2\cdot x\,dy\,dx = \int_0^2 x^3\,dx = 4$.
>
> $I_x = \int_0^2\!\int_0^1 y^2\cdot x\,dy\,dx = \int_0^2 x\,dx\cdot\int_0^1 y^2\,dy = 2\cdot\tfrac13 = \tfrac23$.
>
> $I_0 = I_x + I_y = 4 + \tfrac23 = \tfrac{14}{3}$, and direct integration of $(x^2 + y^2)x$ over the rectangle gives the same.
>
> Checks. Most of the mass is near $x = 2$ (density grows with $x$), so $I_y$, the resistance to spinning about the $y$-axis, should be much bigger than $I_x$, and it is. In "radius of gyration" terms, $\sqrt{I_y/M} = \sqrt2 \approx 1.41$ is the distance from the $y$-axis at which the whole mass would have to be concentrated to give the same $I_y$; it lies between $0$ and $2$, and nearer the heavy end than the middle.

### A disc, about its centre and about its rim

The most important example in Lecture 17 is the uniform disc. Take radius $a$ and density $\delta = 1$.

About its centre: $I_0 = \int_0^{2\pi}\!\int_0^a r^2\cdot r\,dr\,d\theta = 2\pi\cdot\tfrac{a^4}{4} = \tfrac{\pi a^4}{2}$. The mass is $M = \pi a^2$, so $I_0 = \tfrac12 M a^2$. The lecture stresses a pitfall: do not plug in $r = a$ in the integrand. The disc has mass at every radius from $0$ to $a$, and only the mass at the rim is at distance $a$. If all the mass were on the rim (a hoop), then $I = Ma^2$, twice the disc's value. The disc is easier to spin because much of its mass is near the axis.

About a point on its rim: move the origin to the rim so that the disc is the circle $r = 2a\cos\theta$, $-\pi/2 \le \theta \le \pi/2$ of Section 10.6. Then

$$
I = \int_{-\pi/2}^{\pi/2}\!\int_0^{2a\cos\theta} r^2\cdot r\,dr\,d\theta = \int_{-\pi/2}^{\pi/2}\frac{(2a\cos\theta)^4}{4}\,d\theta = 4a^4\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta = 4a^4\cdot\frac{3\pi}{8} = \frac{3\pi a^4}{2}.
$$

That is $\tfrac32 Ma^2$, exactly three times the value about the centre. Lecture 17 comments in these terms: it is three times harder to spin a Frisbee about a point on its rim than about its centre.

The factor 3 is not a coincidence. The extra amount is $\tfrac32Ma^2 - \tfrac12Ma^2 = Ma^2$, which is mass times the square of the distance $a$ between the two axes. This is the **parallel axis theorem**: $I_{\text{about } P} = I_{\text{cm}} + M d^2$, where both axes are perpendicular to the plane of the plate and $d$ is the distance between the one through the centre of mass and the parallel one through $P$. Exercise 17 proves it. The interactive lets you slide the axis away from the centre and watch $I$ grow like a parabola in $d$.

<!-- visual:i10-3 -->

> **Worked example 10.13: a triangular plate in polar coordinates (adapted from the Moment of inertia problems)**
>
> Let $R$ be the triangle with vertices $(0, 0)$, $(1, 0)$, $(1, \sqrt3)$ and density $\delta = 1$; find its polar moment of inertia. Rays at angle $\theta$ leave the triangle through the line $x = 1$, that is $r = \sec\theta$, and the top edge has slope $\sqrt3$, so $0 \le \theta \le \pi/3$.
>
> $I_0 = \int_0^{\pi/3}\!\int_0^{\sec\theta} r^2\cdot r\,dr\,d\theta = \int_0^{\pi/3}\tfrac{\sec^4\theta}{4}\,d\theta$. With $\sec^4\theta = (1 + \tan^2\theta)\sec^2\theta$ and $u = \tan\theta$ the integral is $\tfrac14\big[\tan\theta + \tfrac13\tan^3\theta\big]_0^{\pi/3} = \tfrac14\big(\sqrt3 + \sqrt3\big) = \tfrac{\sqrt3}{2}$.
>
> Check: the triangle has area $\tfrac{\sqrt3}{2}$, and its farthest corner is at distance $2$ from the origin while the nearest part is at the origin. $I_0 = \tfrac{\sqrt3}{2}\approx 0.866$ is area times $1$, i.e. mean square distance of $1$, which is between $0$ and $4$ and plausible for points whose distances range up to 2.

### Beyond the course: why moment of inertia matters

Engineers pick the shape of a flywheel, a turbine disc or a bridge cross-section by the moment of inertia of the shape. A flywheel stores rotational energy $\tfrac12 I\omega^2$, so for a given mass and given outer radius, putting the mass towards the rim gives a larger $I$ and stores more energy at the same speed. Exercise 16 puts numbers on this. Beam bending in civil engineering uses a closely related "second moment of area" $\iint y^2\,dA$ of the cross-section about its neutral axis; it has the same integral as $I_x$ with $\delta = 1$.

### Limitations

Everything in Sections 10.7 and 10.8 treats the plate as a *flat* region with a density per unit area. A real flywheel has thickness; Chapter 16 (triple integrals) takes that step. The moment of inertia here is about an axis perpendicular to the plane (the polar moment) or about an axis lying in the plane; moments about oblique axes need extra work not covered by the course.

## 10.9 Exercises

1. **(Computation)** Let $f(x, y) = x + 2y$ on the square $0 \le x \le 2$, $0 \le y \le 2$. Cut the square into four unit squares. Compute the Riemann sums with the lower-left corner, the upper-right corner and the centre of each small square as sample points, and compare them with the exact integral.
2. **(Computation)** Evaluate $\int_0^1\!\int_0^2 (3x^2y + y)\,dy\,dx$, and then evaluate it again in the order $dx\,dy$.
3. **(Computation)** Sketch the region $R$ between the curves $y = \sqrt{x}$ and $y = x^2$. Write its area as an iterated integral in each of the two orders and evaluate both.
4. **(Computation)** For the region of Exercise 3, evaluate $\iint_R (x + y)\,dA$ in both orders.
5. **(Computation)** Evaluate $\int_0^2\!\int_{x^2}^{4} x\cos(y^2)\,dy\,dx$ by exchanging the order.
6. **(Computation)** Let $R$ be the triangle with vertices $(0, 0)$, $(2, 2)$ and $(2, 4)$. Evaluate $\iint_R y\,dA$ in the order $dy\,dx$, and then in the order $dx\,dy$, which requires splitting the region.
7. **(Computation)** Use polar coordinates to evaluate $\iint_R \sqrt{x^2 + y^2}\,dA$ over the upper half of the disc $x^2 + y^2 \le 4$.
8. **(Computation)** Find the area inside the cardioid $r = 2(1 + \cos\theta)$, and the area of one petal of the rose $r = \sin 2\theta$ (the petal in the first quadrant).
9. **(Proof)** (Beyond the course.) Show that $\iint_{\text{disc of radius }\rho} e^{-(x^2 + y^2)}\,dA = \pi\big(1 - e^{-\rho^2}\big)$, and use it to prove $\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt\pi$.
10. **(Proof)** Show that the area enclosed by the polar curve $r = g(\theta)$, $\alpha \le \theta \le \beta$, where $g \ge 0$ and $\beta - \alpha \le 2\pi$ (the region swept out by the segments from the origin to the curve), equals $\tfrac12\int_\alpha^\beta g(\theta)^2\,d\theta$. Use it to recompute the area of the circle $r = 2a\cos\theta$.
11. **(Computation)** A triangular plate occupies $x \ge 0$, $y \ge 0$, $x + y \le 2$, with density $\delta = x + y$. Find its mass and its centre of mass.
12. **(Computation)** (Adapted from Problem Set: Mass and Average Value.) Let $R$ be the quarter of the unit disc in the first quadrant, with density $\delta = y$. Find (a) the mass, (b) the centre of mass, (c) the average distance from a point of $R$ to the $x$-axis.
13. **(Concept)** True or false? Give a reason or counterexample. (a) The centre of mass of a plate always lies inside the plate. (b) The average of $xy$ over a region is always the average of $x$ times the average of $y$. (c) Doubling the density everywhere doubles the mass and leaves the centre of mass unchanged. (d) For any plate $I_0 = I_x + I_y$.
14. **(Computation)** Find $I_x$, $I_y$ and $I_0$ of the uniform rectangle $0 \le x \le a$, $0 \le y \le b$ with density $1$, and evaluate them for $a = 2$, $b = 1$.
15. **(Computation)** Find the polar moment of inertia about the origin of the uniform triangle with vertices $(0, 0)$, $(2, 0)$ and $(2, 2)$, once in rectangular and once in polar coordinates.
16. **(Application)** (Beyond the course.) A solid flywheel is a uniform disc of mass $8\ \text{kg}$ and radius $0.5\ \text{m}$. (a) Find $I$ about its centre and its kinetic energy at $\omega = 20\ \text{rad/s}$. (b) A second flywheel has the same mass and outer radius but is a ring with inner radius $0.3\ \text{m}$. Find $I$ and the energy at the same $\omega$.
17. **(Proof)** Prove the parallel axis theorem for a plate with mass $M$ and centre of mass at the origin: the moment of inertia about the axis perpendicular to the plane through $P = (p, q)$ is $I_{\text{cm}} + M(p^2 + q^2)$. Verify it for the uniform $2 \times 1$ rectangle.
18. **(Concept)** Find the error in each computation and give the right answer. (a) The region is the triangle $0 \le x \le y \le 1$. The integral $\int_0^1\!\int_x^1 y\,dy\,dx$ is rewritten as $\int_0^1\!\int_y^1 y\,dx\,dy$. (b) The integral $\iint (x^2 + y^2)\,dA$ over the unit disc is computed as $\int_0^{2\pi}\!\int_0^1 r^2\,dr\,d\theta$.

### Solutions

> **Solution 10.1**
>
> The unit squares have lower-left corners $(0, 0), (1, 0), (0, 1), (1, 1)$ and each has $\Delta A = 1$. Lower-left sample values: $f = 0, 1, 2, 3$, sum $6$, so the sum is $6$. Upper-right corners $(1, 1), (2, 1), (1, 2), (2, 2)$: $f = 3, 4, 5, 6$, sum $18$. Centres $(0.5, 0.5), (1.5, 0.5), (0.5, 1.5), (1.5, 1.5)$: $f = 1.5, 2.5, 3.5, 4.5$, sum $12$.
>
> Exact: $\int_0^2\!\int_0^2 (x + 2y)\,dy\,dx = \int_0^2 (2x + 4)\,dx = 4 + 8 = 12$. Indeed $6 < 12 < 18$, as the increasing function requires. The centre sum is exact because $f$ is linear: on each square the average of $f$ equals its value at the centre.

> **Solution 10.2**
>
> Order $dy\,dx$: inner $\int_0^2 (3x^2y + y)\,dy = \big[\tfrac32x^2y^2 + \tfrac{y^2}{2}\big]_0^2 = 6x^2 + 2$. Outer: $\int_0^1 (6x^2 + 2)\,dx = 2 + 2 = 4$.
>
> Order $dx\,dy$: inner $\int_0^1 (3x^2y + y)\,dx = y + y = 2y$. Outer: $\int_0^2 2y\,dy = 4$. The same number, as Theorem 10.1 promises.

> **Solution 10.3**
>
> The curves meet where $\sqrt{x} = x^2$, that is $x = 0$ and $x = 1$. Between them $\sqrt{x} \ge x^2$ (at $x = \tfrac14$: $0.5$ versus $0.0625$). Vertical stripes: $x^2 \le y \le \sqrt{x}$, $0 \le x \le 1$. Area $= \int_0^1(\sqrt{x} - x^2)\,dx = \tfrac23 - \tfrac13 = \tfrac13$.
>
> Horizontal stripes: solve each curve for $x$: $y = \sqrt{x}$ gives $x = y^2$ and $y = x^2$ gives $x = \sqrt{y}$. For $0 \le y \le 1$ the stripe runs from $x = y^2$ (on the left) to $x = \sqrt{y}$ (on the right). Area $= \int_0^1(\sqrt{y} - y^2)\,dy = \tfrac23 - \tfrac13 = \tfrac13$. The areas agree.

> **Solution 10.4**
>
> Order $dy\,dx$: inner $\int_{x^2}^{\sqrt{x}}(x + y)\,dy = x(\sqrt{x} - x^2) + \tfrac12(x - x^4) = x^{3/2} - x^3 + \tfrac{x}{2} - \tfrac{x^4}{2}$. Outer: $\tfrac25 - \tfrac14 + \tfrac14 - \tfrac1{10} = \tfrac{3}{10}$.
>
> The four pieces integrate separately: $\int_0^1 x^{3/2}dx = \tfrac25$, $\int_0^1 x^3dx = \tfrac14$, $\int_0^1\tfrac x2dx = \tfrac14$, $\int_0^1\tfrac{x^4}{2}dx = \tfrac1{10}$.
>
> Order $dx\,dy$: the stripe runs from $x = y^2$ to $x = \sqrt{y}$, so the inner integral is $\int_{y^2}^{\sqrt{y}}(x + y)\,dx = \tfrac12(y - y^4) + y(\sqrt{y} - y^2)$. This is the previous expression with the letters $x$ and $y$ exchanged (the region and the integrand are both symmetric under $x \leftrightarrow y$), so the outer integral is again $\tfrac{3}{10}$.
>
> Check: the area is $\tfrac13$, so the average of $x + y$ over $R$ is $\tfrac{3}{10}\div\tfrac13 = 0.9$. By the symmetry the centroid has $x = y$, and $\iint x\,dA = \tfrac{3}{20}$ gives $\bar x = \tfrac{3}{20}\div\tfrac13 = 0.45$, so the average of $x + y$ is $2(0.45) = 0.9$.

> **Solution 10.5**
>
> The inner integral $\int\cos(y^2)\,dy$ has no elementary antiderivative, so exchange. The region: $0 \le x \le 2$ and $x^2 \le y \le 4$ is bounded on the left by the $y$-axis, below by the parabola $y = x^2$ and above by $y = 4$. Corner points $(0, 0)$, $(0, 4)$, $(2, 4)$. A horizontal stripe at height $y$, $0 \le y \le 4$, runs from $x = 0$ to the parabola, where $x = \sqrt{y}$.
>
> $\int_0^4\!\int_0^{\sqrt y} x\cos(y^2)\,dx\,dy$. Inner: $\tfrac12 y\cos(y^2)$ (the integral of $x$ is $\tfrac{x^2}{2}$, evaluated at $\sqrt y$). Outer: $\int_0^4 \tfrac12 y\cos(y^2)\,dy = \big[\tfrac14\sin(y^2)\big]_0^4 = \tfrac14\sin 16 \approx -0.0720$.
>
> The negative sign is not a mistake: $\cos(y^2)$ oscillates quickly for $y$ near $4$ and is negative on parts of the region. Because of the cancellation the area test (the region has area $\int_0^4\sqrt y\,dy = \tfrac{16}{3}$ and $|x\cos(y^2)| \le 2$) only says $|I| \le 10.7$; the real check is a numerical double integral, which gives the same $-0.0720$.

> **Solution 10.6**
>
> The edges are $y = x$ (from $(0, 0)$ to $(2, 2)$), $y = 2x$ (from $(0, 0)$ to $(2, 4)$) and the vertical line $x = 2$.
>
> Order $dy\,dx$: for $0 \le x \le 2$ the stripe runs from $y = x$ to $y = 2x$. Inner: $\int_x^{2x} y\,dy = \tfrac12(4x^2 - x^2) = \tfrac32x^2$. Outer: $\int_0^2\tfrac32x^2\,dx = \tfrac12 x^3\big|_0^2 = 4$.
>
> Order $dx\,dy$: horizontal stripes change their right end. For $0 \le y \le 2$ the stripe runs from the line $y = 2x$, that is $x = y/2$, to the line $y = x$, that is $x = y$. For $2 \le y \le 4$ it runs from $x = y/2$ to the vertical line $x = 2$.
>
> Lower part: $\int_0^2\!\int_{y/2}^{y} y\,dx\,dy = \int_0^2 y\cdot\tfrac y2\,dy = \tfrac{y^3}{6}\big|_0^2 = \tfrac43$.
>
> Upper part: $\int_2^4\!\int_{y/2}^{2} y\,dx\,dy = \int_2^4 y\big(2 - \tfrac y2\big)dy = \big[y^2 - \tfrac{y^3}{6}\big]_2^4 = \big(16 - \tfrac{32}{3}\big) - \big(4 - \tfrac43\big) = \tfrac{16}{3} - \tfrac83 = \tfrac83$.
>
> Total $\tfrac43 + \tfrac83 = 4$, the same as before. The area of the triangle is $\int_0^2 x\,dx = 2$, so the average of $y$ over the triangle is $4 \div 2 = 2$. This matches the fact that the average of a linear function over a triangle is the mean of its values at the three vertices: here $y = 0, 2, 4$ at the vertices, with mean $2$.

> **Solution 10.7**
>
> In polar coordinates the half disc is $0 \le r \le 2$, $0 \le \theta \le \pi$, and the integrand is $r$. Do not forget the area element: $\int_0^\pi\!\int_0^2 r\cdot r\,dr\,d\theta$. Inner: $\tfrac{r^3}{3}\big|_0^2 = \tfrac83$. Outer: $\pi\cdot\tfrac83 = \tfrac{8\pi}{3} \approx 8.38$.
>
> Check: the half disc has area $2\pi \approx 6.28$ and $r$ ranges from $0$ to $2$; the average value is $\tfrac{8\pi/3}{2\pi} = \tfrac43$, which is two thirds of the radius, the known average of $r$ over a disc.

> **Solution 10.8**
>
> Cardioid $r = 2(1 + \cos\theta)$, $0 \le \theta \le 2\pi$ (the origin is on the boundary, rays enter at $r = 0$): $\int_0^{2\pi}\!\int_0^{2(1 + \cos\theta)} r\,dr\,d\theta = \int_0^{2\pi}2(1 + \cos\theta)^2\,d\theta = 2\int_0^{2\pi}\big(1 + 2\cos\theta + \cos^2\theta\big)d\theta = 2(2\pi + 0 + \pi) = 6\pi$. This is four times the area $\tfrac{3\pi}{2}$ of $r = 1 + \cos\theta$, as it must be when the curve is scaled by $2$.
>
> Rose petal: in the first quadrant $\sin 2\theta \ge 0$ for $0 \le \theta \le \tfrac\pi2$, and $r$ runs from $0$ to $\sin 2\theta$. Area $= \int_0^{\pi/2}\tfrac12\sin^2 2\theta\,d\theta = \tfrac12\int_0^{\pi/2}\tfrac{1 - \cos 4\theta}{2}\,d\theta = \tfrac12\cdot\tfrac\pi4 = \tfrac\pi8 \approx 0.393$.
>
> Check: the petal lies inside the unit square $[0, 1]^2$ (area $1$) and inside the unit quarter disc (area $\tfrac\pi4 \approx 0.785$), and fills about half of that quarter disc: $0.393$ is reasonable.

> **Solution 10.9**
>
> In polar coordinates the disc is $0 \le r \le \rho$, $0 \le \theta \le 2\pi$, and $e^{-(x^2 + y^2)} = e^{-r^2}$. So $\iint = \int_0^{2\pi}\!\int_0^\rho e^{-r^2}\,r\,dr\,d\theta$. The factor $r$ makes the integral elementary (this is the whole point): $\int_0^\rho re^{-r^2}\,dr = \tfrac12\big(1 - e^{-\rho^2}\big)$, so the result is $2\pi\cdot\tfrac12(1 - e^{-\rho^2}) = \pi(1 - e^{-\rho^2})$.
>
> Now let $Q_L$ be the square $-L \le x, y \le L$. Because the integrand is positive and the disc of radius $L$ lies inside $Q_L$, which lies inside the disc of radius $L\sqrt2$,
>
> $\pi(1 - e^{-L^2}) \le \iint_{Q_L}e^{-(x^2 + y^2)}\,dA \le \pi(1 - e^{-2L^2})$.
>
> The middle integral is an integral over a rectangle of a product $e^{-x^2}e^{-y^2}$, so it equals $\big(\int_{-L}^{L}e^{-x^2}\,dx\big)^2$ (the product rule of Section 10.3). Let $L \to \infty$: both bounds tend to $\pi$, so $\big(\int_{-\infty}^{\infty}e^{-x^2}dx\big)^2 = \pi$. The integral is positive, so it equals $\sqrt\pi$.
>
> Numerical check for $L = 1$: the bounds are $\pi(1 - e^{-1}) \approx 1.986$ and $\pi(1 - e^{-2}) \approx 2.716$, and $\big(\int_{-1}^1 e^{-x^2}dx\big)^2 \approx (1.4936)^2 \approx 2.231$ lies between them. For $L = 3$ the squared integral is $3.1415$ (to four decimals), already within $2 \times 10^{-4}$ of $\pi = 3.1416$.

> **Solution 10.10**
>
> The region is a union of thin sectors. Cut it by rays at angles $\theta$ and $\theta + d\theta$: the thin piece between them is, to first order, a circular sector of radius $g(\theta)$ and angle $d\theta$, with area $\tfrac12 g(\theta)^2\,d\theta$. Precisely: for each $\theta$ a ray from the origin meets the region in $0 \le r \le g(\theta)$ (this needs $g \ge 0$), and the angular range $\beta - \alpha \le 2\pi$ ensures no ray is counted twice. Then
>
> $\text{area} = \iint_R dA = \int_\alpha^\beta\!\int_0^{g(\theta)} r\,dr\,d\theta = \int_\alpha^\beta\tfrac12 g(\theta)^2\,d\theta$,
>
> since the inner integral of $r$ is $\tfrac12 r^2$. For $g = 2a\cos\theta$ on $[-\tfrac\pi2, \tfrac\pi2]$ (where $g \ge 0$): $\tfrac12\int 4a^2\cos^2\theta\,d\theta = 2a^2\cdot\tfrac\pi2 = \pi a^2$, using $\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta = \tfrac\pi2$. This is the area of a circle of radius $a$, as expected.

> **Solution 10.11**
>
> Vertical stripes: $0 \le y \le 2 - x$, $0 \le x \le 2$. Mass: the inner integral is $\int_0^{2-x}(x + y)\,dy = x(2 - x) + \tfrac12(2 - x)^2 = 2 - \tfrac{x^2}{2}$, and $M = \int_0^2\big(2 - \tfrac{x^2}{2}\big)dx = 4 - \tfrac43 = \tfrac83$.
>
> First moment about the $y$-axis: $\iint x\,\delta\,dA = \int_0^2\!\int_0^{2-x}(x^2 + xy)\,dy\,dx$. Inner: $x^2(2 - x) + \tfrac{x}{2}(2 - x)^2 = 2x^2 - x^3 + 2x - 2x^2 + \tfrac{x^3}{2} = 2x - \tfrac{x^3}{2}$. Outer: $\int_0^2\big(2x - \tfrac{x^3}{2}\big)dx = 4 - 2 = 2$. So $x_{\text{cm}} = 2\div\tfrac83 = \tfrac34$.
>
> The region and the density are unchanged when $x$ and $y$ are exchanged, so $y_{\text{cm}} = x_{\text{cm}} = \tfrac34$. The centre of mass is $(\tfrac34, \tfrac34)$.
>
> Check: the centroid of the uniform triangle is $(\tfrac23, \tfrac23)$. The density $x + y$ is larger away from the origin, so the centre of mass has moved outwards, to $\tfrac34 > \tfrac23$. It lies inside the triangle because $\tfrac34 + \tfrac34 = 1.5 < 2$.

> **Solution 10.12**
>
> (a) In polar coordinates $\delta = r\sin\theta$ and $R$ is $0 \le r \le 1$, $0 \le \theta \le \tfrac\pi2$. $M = \int_0^{\pi/2}\!\int_0^1 (r\sin\theta)\,r\,dr\,d\theta = \tfrac13\int_0^{\pi/2}\sin\theta\,d\theta = \tfrac13$. (Check: the area is $\tfrac\pi4 \approx 0.785$ and the average density is about $0.42$, plausible because $\delta = y$ ranges from $0$ to $1$ and the region is mostly at heights below $0.6$.)
>
> (b) $x_{\text{cm}} = 3\int_0^{\pi/2}\!\int_0^1 (r\cos\theta)(r\sin\theta)\,r\,dr\,d\theta = 3\cdot\tfrac14\int_0^{\pi/2}\sin\theta\cos\theta\,d\theta = \tfrac34\cdot\tfrac12 = \tfrac38$. $y_{\text{cm}} = 3\int_0^{\pi/2}\!\int_0^1 r^3\sin^2\theta\,dr\,d\theta = \tfrac34\int_0^{\pi/2}\sin^2\theta\,d\theta = \tfrac34\cdot\tfrac\pi4 = \tfrac{3\pi}{16} \approx 0.589$. So the centre of mass is $(0.375, 0.589)$. As expected from the density, it lies higher than it is to the right: $y_{\text{cm}} > x_{\text{cm}}$, and inside the quarter disc, since $0.375^2 + 0.589^2 \approx 0.49 < 1$.
>
> (c) The average of $f = y$ over $R$ is $\tfrac{1}{\text{area}}\iint y\,dA = \tfrac{4}{\pi}\int_0^{\pi/2}\!\int_0^1 (r\sin\theta)\,r\,dr\,d\theta = \tfrac4\pi\cdot\tfrac13 = \tfrac{4}{3\pi} \approx 0.424$. The integral here is the same as in (a), because $\delta = y$ is the very function being averaged; only the division by the area is new. This number $\tfrac{4}{3\pi}$ is also the height of the centroid of the uniform quarter disc, and the mass-weighted value $0.589$ from (b) is larger because the density favours greater heights.

> **Solution 10.13**
>
> (a) False. A ring $b \le r \le a$ has its centre of mass at the origin, which is not in the ring: by symmetry $\iint x\,dA = \iint y\,dA = 0$ (the integrand is odd under $x \to -x$ and $y \to -y$ and the ring is symmetric under both). A crescent or a "C" shaped plate also has its balance point outside it.
>
> (b) False. For the uniform triangle $0 \le y \le x \le 1$ (area $\tfrac12$): $\iint xy\,dA = \int_0^1\tfrac{x^3}{2}\,dx = \tfrac18$, so the average of $xy$ is $\tfrac14$. The average of $x$ is $\tfrac23$ and of $y$ is $\tfrac13$, whose product is $\tfrac29 \approx 0.222 \ne 0.25$. The averages multiply only when $x$ and $y$ vary independently over a rectangle.
>
> (c) True. If $\delta$ is replaced by $2\delta$, $M$ and both numerators $\iint x\delta\,dA$, $\iint y\delta\,dA$ are doubled, and the ratios are unchanged.
>
> (d) True. $x^2 + y^2 = r^2$ at every point, so $\iint (x^2 + y^2)\delta\,dA = \iint x^2\delta\,dA + \iint y^2\delta\,dA$, that is $I_0 = I_y + I_x$. It holds for every plane region and every density.

> **Solution 10.14**
>
> $I_y = \int_0^a\!\int_0^b x^2\,dy\,dx = \tfrac{a^3b}{3}$. $I_x = \int_0^a\!\int_0^b y^2\,dy\,dx = \tfrac{ab^3}{3}$. $I_0 = I_x + I_y = \tfrac{ab(a^2 + b^2)}{3}$.
>
> For $a = 2$, $b = 1$: $I_y = \tfrac83$, $I_x = \tfrac23$, $I_0 = \tfrac{10}{3}$. Check: $I_y > I_x$ since the rectangle is long in $x$, so more of its mass is far from the $y$-axis. The mass is $2$, so $I_y/M = \tfrac43$, the mean square distance from the $y$-axis, which agrees with $\overline{x^2}$ for $x$ uniform on $[0, 2]$: $\tfrac13\cdot 4 = \tfrac43$.

> **Solution 10.15**
>
> Rectangular: the triangle is $0 \le x \le 2$, $0 \le y \le x$. $I_0 = \int_0^2\!\int_0^x (x^2 + y^2)\,dy\,dx$. Inner: $x^3 + \tfrac{x^3}{3} = \tfrac43x^3$. Outer: $\tfrac43\cdot\tfrac{2^4}{4} = \tfrac{16}{3}$.
>
> Polar: the line $x = 2$ is $r = 2\sec\theta$ and $0 \le \theta \le \tfrac\pi4$. $I_0 = \int_0^{\pi/4}\!\int_0^{2\sec\theta}r^2\cdot r\,dr\,d\theta$. Inner: $\tfrac{(2\sec\theta)^4}{4} = 4\sec^4\theta$. Outer: $4\int_0^{\pi/4}\sec^4\theta\,d\theta = 4\big[\tan\theta + \tfrac13\tan^3\theta\big]_0^{\pi/4} = 4\big(1 + \tfrac13\big) = \tfrac{16}{3}$.
>
> Same answer both ways. Plausibility: the area is $2$, so the mean square distance from the origin is $\tfrac{16/3}{2} = \tfrac83$, an rms distance of about $1.63$, between $0$ and the farthest vertex's $2\sqrt2 \approx 2.83$.

> **Solution 10.16**
>
> (a) Solid disc: $I = \tfrac12Ma^2 = \tfrac12(8)(0.5)^2 = 1.0\ \text{kg m}^2$. Energy $\tfrac12I\omega^2 = \tfrac12(1.0)(20)^2 = 200\ \text{J}$.
>
> (b) For a uniform ring $b \le r \le a$ with surface density $\sigma = M/\big(\pi(a^2 - b^2)\big)$, $I = \sigma\int_0^{2\pi}\!\int_b^a r^3\,dr\,d\theta = \sigma\cdot\tfrac{\pi(a^4 - b^4)}{2} = \tfrac12M(a^2 + b^2)$, using $a^4 - b^4 = (a^2 - b^2)(a^2 + b^2)$. With $M = 8$, $a = 0.5$, $b = 0.3$: $I = \tfrac12(8)(0.25 + 0.09) = 1.36\ \text{kg m}^2$, and the energy is $\tfrac12(1.36)(400) = 272\ \text{J}$.
>
> The ring stores $36\%$ more energy at the same speed, with the same mass and outer radius, because its mass is on average farther from the axis. Setting $b = 0$ recovers the disc, and $b \to a$ gives the hoop value $Ma^2$.

> **Solution 10.17**
>
> Put the centre of mass at the origin, so that $\iint x\,\delta\,dA = 0$, $\iint y\,\delta\,dA = 0$ (these are $Mx_{\text{cm}}$ and $My_{\text{cm}}$) and $I_{\text{cm}} = \iint (x^2 + y^2)\,\delta\,dA$. The squared distance from $(x, y)$ to $P = (p, q)$ is $(x - p)^2 + (y - q)^2 = (x^2 + y^2) - 2px - 2qy + (p^2 + q^2)$. Therefore
>
> $I_P = \iint (x^2 + y^2)\delta\,dA - 2p\iint x\,\delta\,dA - 2q\iint y\,\delta\,dA + (p^2 + q^2)\iint\delta\,dA = I_{\text{cm}} - 0 - 0 + M(p^2 + q^2)$.
>
> The cross terms vanish exactly because the origin is the centre of mass: this is where the hypothesis is used, and why the theorem holds only relative to the centre-of-mass axis.
>
> Rectangle $0 \le x \le 2$, $0 \le y \le 1$, uniform, $M = 2$, centre of mass $(1, \tfrac12)$. Direct computation of the moment about the centre: $\int_0^2\!\int_0^1\big[(x - 1)^2 + (y - \tfrac12)^2\big]dy\,dx = \tfrac23 + \tfrac16 = \tfrac56$, where $\int_0^2(x - 1)^2dx = \tfrac23$ (times the $y$-length $1$) and $\int_0^1(y - \tfrac12)^2dy = \tfrac1{12}$ (times the $x$-length $2$). This agrees with the general formula $\tfrac{M(a^2 + b^2)}{12} = \tfrac{2\cdot5}{12}$. The corner (origin) is at distance squared $1 + \tfrac14 = \tfrac54$ from the centre, so the theorem predicts $I_0 = \tfrac56 + 2\cdot\tfrac54 = \tfrac56 + \tfrac52 = \tfrac{10}{3}$, which is the value found in Solution 10.14.

> **Solution 10.18**
>
> (a) The region $0 \le x \le y \le 1$ is the triangle under the line $y = 1$ and above $y = x$; the original integral $\int_0^1\!\int_x^1 y\,dy\,dx = \int_0^1\tfrac{1 - x^2}{2}\,dx = \tfrac12 - \tfrac16 = \tfrac13$ is correct. The "rewritten" integral $\int_0^1\!\int_y^1 y\,dx\,dy$ merely exchanges the letters in the limits and describes a different triangle ($x \ge y$): it equals $\int_0^1 y(1 - y)\,dy = \tfrac16$. The correct exchange reads the horizontal stripes: at height $y$, $x$ runs from $0$ to $y$, so $\int_0^1\!\int_0^y y\,dx\,dy = \int_0^1 y^2\,dy = \tfrac13$, which agrees with the original.
>
> (b) The area element $r\,dr\,d\theta$ lost its factor $r$. The correct integral is $\int_0^{2\pi}\!\int_0^1 r^2\cdot r\,dr\,d\theta = 2\pi\cdot\tfrac14 = \tfrac\pi2$, while the wrong one gives $2\pi\cdot\tfrac13 = \tfrac{2\pi}{3}$. A quick check: $I_0$ of a uniform disc of radius $1$ is $\tfrac{\pi a^4}{2} = \tfrac\pi2$ (Section 10.8).

## 10.10 Summary

A double integral $\iint_R f\,dA$ is the limit of Riemann sums $\sum f(x_i, y_i)\,\Delta A_i$; it measures area when $f = 1$, volume when $f$ is a height, and mass when $f$ is a density. To compute it, slice the region and integrate twice: the inner limits may depend on the outer variable, and the outer limits are numbers. Always sketch the region. The order of integration may be exchanged by redrawing the stripes (sometimes splitting the region), which can turn an impossible integral into an easy one. For discs, sectors and integrands in $x^2 + y^2$, use polar coordinates with $dA = r\,dr\,d\theta$, setting the limits from rays leaving the region. The same machinery gives mass, centre of mass, average value and moments of inertia.

Remember:

- Definition: $\iint_R f\,dA = \lim\sum f(x_i, y_i)\,\Delta A_i$; area is $\iint_R dA$.
- Iterated form: $\int_a^b\!\int_{g_1(x)}^{g_2(x)} f\,dy\,dx$, inner first, outer limits constant.
- Exchanging the order: sketch, re-slice, read new limits; check that the area matches.
- Polar: $x = r\cos\theta$, $y = r\sin\theta$, $dA = r\,dr\,d\theta$; the circle $r = 2a\cos\theta$, the line $x = c$ as $r = c\sec\theta$.
- Mass $M = \iint\delta\,dA$; $x_{\text{cm}} = \tfrac1M\iint x\delta\,dA$; average value $\bar f = \tfrac{1}{\text{area}}\iint f\,dA$.
- Moment of inertia $I = \iint(\text{distance to axis})^2\delta\,dA$, with $I_0 = I_x + I_y$, and parallel axis theorem $I_P = I_{\text{cm}} + Md^2$.

Common errors to avoid: missing factor $r$ in polar integrals, outer limits containing the inner variable, swapping limits without redrawing the region, and using negative $r$ in integration.

Chapter 11 generalises the factor $r$ to any change of variables, with the Jacobian determinant.

## Sources

Official course page: [MIT OpenCourseWare 18.02SC Multivariable Calculus, Fall 2010](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/).

- 18.02 Fall 2007, Lecture 16 (double integrals, iterated integrals, exchanging the order; video transcript). Examples used: the paraboloid over the unit square, the order-exchange example $\int_0^1\!\int_x^{\sqrt{x}} e^y/y$.
- 18.02 Fall 2007, Lecture 17 (average value, centre of mass, moment of inertia; video transcript). Examples used: the disc about its centre and about a point on its rim.
- 18.02SC Notes: Definition of double integration (Orloff). Riemann-sum definition, area and volume.
- 18.02SC Notes (Mattuck): Limits in Iterated Integrals, Part 1. The procedure for limits, the line-and-circle region.
- 18.02SC Notes: Integration in polar coordinates (Orloff). The area element $dA = r\,dr\,d\theta$, limit-finding with rays, curve gallery.
- 18.02SC Notes: Mass and average value (Orloff). Centre of mass, average value, average distance from the centre of a square.
- 18.02SC Notes: Moment of Inertia (Orloff). Moment about the $y$-axis and the polar moment of the unit square.
- 18.02SC Problems and Solutions: Regions of Integration (tetrahedron volume); Exchanging the Order of Integration ($e^{-y^2}$); Changing the order of integration ($\sin y / y$); Double integration in polar coordinates (cardioid area, circle $r = 2\cos\theta$); Mass and Average Value (quarter disc, density $y$; Exercise 12 is adapted from it); Moment of inertia (the $30$-$60$-$90$ triangle; Worked example 10.13 is adapted from it).
- OCW course pages for Sessions 47 to 52 (definition of double integration, examples, exchanging the order, polar coordinates, mass and average value, moment of inertia), used for the sequence of topics.

All worked examples other than those named above, and all remaining exercises and solutions, are original to this book. The Gaussian integral (Exercise 9), the flywheel comparison (Exercise 16) and the parallel axis theorem proof (Exercise 17) go beyond the course and are marked as such.
