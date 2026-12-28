## 6.1 Two uncertain quantities at once

Two friends agree to meet for lunch at noon. Neither is punctual: each arrives at a random time between noon and 1 p.m., and each will wait 20 minutes for the other before leaving. What is the probability that they actually meet?

A single random variable cannot answer this. The answer depends on *both* arrival times together, and in particular on how close they are to each other. In Chapter 4 we handled pairs of discrete random variables with a joint PMF, a table of probabilities $p_{X,Y}(x, y)$. In Chapter 5 we described one continuous random variable by a density $f_X$, whose integrals give probabilities. This chapter combines the two ideas. A pair of continuous random variables is described by a **joint density** $f_{X,Y}(x, y)$, a surface sitting over the plane, and probabilities are *volumes* under that surface.

Once the joint density is in hand, everything we built for discrete pairs comes back with integrals in place of sums: marginal densities, conditional densities, the multiplication rule, independence and the total probability theorem. Tsitsiklis sums up the translation in Lecture 10: replace the $p$'s by $f$'s and the sums by integrals, and the formulas look the same, but the $f$'s are densities, "probabilities per unit length" or, for joint densities, per unit area.

Then the chapter uses this machinery for two jobs that matter in every application of probability. The first is **inference**: an unknown quantity $X$ is observed through a noisy measurement $Y$, and Bayes' rule turns the model of the measurement into a probability law for $X$ given what was seen. Because $X$ and $Y$ may each be discrete or continuous, Bayes' rule comes in four variations. The second job is computing **derived distributions**: if $Y = g(X)$, or $Z = g(X, Y)$, what is the density of the new random variable? The most important special case is the sum of two independent random variables, whose density is the **convolution** of the two densities.

We start with the meeting problem. By the end of Section 6.2 you will be able to answer it in three lines.

## 6.2 Joint densities: probability as volume

### From one variable to two

Recall from Chapter 5 how a continuous random variable $X$ works. There is a nonnegative function $f_X$, its density, and the probability that $X$ lands in a set $B$ of the real line is the area under $f_X$ over $B$: $P(X \in B) = \int_B f_X(x)\,dx$. For a short interval, $P(x \le X \le x + \delta) \approx f_X(x)\,\delta$, so $f_X(x)$ is probability per unit length near $x$.

For two random variables the outcome of the experiment is a point $(X, Y)$ in the plane, and the events we care about are regions of the plane: "the two arrival times differ by at most 20 minutes" is a strip around the diagonal; "the second break of a stick lies to the right of the first" is a half-plane. We need a rule that assigns a probability to every such region.

The analogy that guides us is physical. Imagine one kilogram of sand spread over the plane, thick in some places and thin in others. The amount of sand above a region is its probability. The *thickness* of the layer at a point is the joint density there. Thickness is not itself an amount of sand; it is sand per unit area. Tsitsiklis uses the same picture in Lecture 9, with "one pound of probability" spread over the plane.

> **Definition 6.1 (jointly continuous random variables)**
>
> Random variables $X$ and $Y$ are **jointly continuous** if there is a function $f_{X,Y}(x, y) \ge 0$, the **joint probability density function** (joint PDF), such that for every (reasonable) set $S$ in the plane $P\big((X, Y) \in S\big) = \iint_S f_{X,Y}(x, y)\,dx\,dy$.

Read $f_{X,Y}(x, y)$ as "the joint density of $X$ and $Y$, evaluated at the point $(x, y)$". The subscript names the random variables (capital letters); the arguments are ordinary numbers (lower-case letters). The double integral $\iint_S$ is the volume under the surface $z = f_{X,Y}(x, y)$ and above the region $S$.

Two properties follow at once. Taking $S$ to be the whole plane gives the **normalisation** condition

$$
\int_{-\infty}^{\infty}\int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dx\,dy = 1 ,
$$

because $(X, Y)$ is certainly somewhere. And since probabilities are never negative, $f_{X,Y}$ must be nonnegative. Conversely, any nonnegative function with total volume 1 is a legitimate joint density.

### What the number $f_{X,Y}(x, y)$ means

Take a tiny square with corner $(x, y)$ and side $\delta$. Over such a small square the surface is nearly flat, so the volume above it is approximately height times base area:

$$
P\big(x \le X \le x + \delta,\ y \le Y \le y + \delta\big) \approx f_{X,Y}(x, y)\,\delta^2 .
$$

So $f_{X,Y}(x, y)$ is **probability per unit area** near $(x, y)$. This has two consequences that trip up beginners. First, $f_{X,Y}$ can exceed 1: a density of 8 at a point only says that a tiny square of area $\delta^2$ there has probability about $8\delta^2$. Second, any single point, and indeed any curve (a line, a circle), has probability zero, because it has no area. In particular $P(X = Y) = 0$ for jointly continuous $X$ and $Y$, and it makes no difference whether we write $X < Y$ or $X \le Y$.

### Uniform densities: probability is a ratio of areas

The simplest joint density is constant on a region $R$ of finite area and zero outside it. Normalisation forces the constant: if $f_{X,Y} = c$ on $R$, the volume is $c \cdot \text{area}(R) = 1$, so $c = 1/\text{area}(R)$. Then for any region $S$,

$$
P\big((X, Y) \in S\big) = \iint_{S \cap R} \frac{1}{\text{area}(R)}\,dx\,dy = \frac{\text{area}(S \cap R)}{\text{area}(R)} .
$$

This is the **uniform law** on $R$, the continuous cousin of the discrete uniform law of Chapter 3 (count favourable outcomes and divide by all outcomes). Here we measure areas instead of counting points, and probability problems become geometry problems.

> **Worked example 6.1: will they meet?**
>
> Let $X$ and $Y$ be the two arrival times, in hours after noon. "All pairs of arrival times equally likely" means $(X, Y)$ is uniform on the unit square $R = [0, 1] \times [0, 1]$, so $f_{X,Y} = 1$ there. Each waits $\frac13$ hour, so they meet exactly when $|X - Y| \le \frac13$.
>
> The complement, $|X - Y| > \frac13$, consists of two corner triangles: $Y > X + \frac13$ (top left) and $X > Y + \frac13$ (bottom right). The first has vertices $(0, \frac13)$, $(0, 1)$, $(\frac23, 1)$, so both legs have length $\frac23$ and its area is $\frac12 \cdot \frac23 \cdot \frac23 = \frac29$. The second is its mirror image. Therefore
>
> $P(\text{meet}) = 1 - 2 \cdot \frac29 = \frac59 \approx 0.556 .$
>
> *Sanity check.* With a waiting time $w$ (in hours) the same argument gives $1 - (1 - w)^2$. For $w = 0$ this is 0 (they would have to arrive at exactly the same instant, an event of probability zero), and for $w = 1$ it is 1 (whoever comes first waits long enough). Both are right.
>
> *Turning the question around.* How long must each wait for a 90% chance of meeting? Solve $1 - (1 - w)^2 = 0.9$: $(1 - w)^2 = 0.1$, so $w = 1 - \sqrt{0.1} \approx 0.684$ hours, about 41 minutes. Cutting the risk of missing each other from 44% to 10% (a factor of more than four) costs only about a doubling of the wait, from 20 to 41 minutes.

The recitation "Uniform Probabilities on a Square" does this problem first with arrival times restricted to quarter-hours (25 equally likely grid points, counted) and then with continuous time, where counting becomes measuring area. The figure shows the continuous version.

<!-- visual:f6-1 -->

In the figure, the unit square is the sample space; the shaded band of width $\frac13$ on each side of the diagonal is the event "they meet". The two unshaded triangles have legs of length $\frac23$. Because the density is flat, the probability is just the shaded fraction of the square.

### Expectations without new distributions

If $g(x, y)$ is any function, $g(X, Y)$ is a new random variable, and its mean can be computed directly from the joint density, exactly as with the discrete expected value rule of Chapter 4:

$$
E\big[g(X, Y)\big] = \int_{-\infty}^{\infty}\int_{-\infty}^{\infty} g(x, y)\,f_{X,Y}(x, y)\,dx\,dy .
$$

The meaning is the same as in the discrete case: the small square near $(x, y)$ has probability about $f_{X,Y}(x, y)\,\delta^2$, and in that square $g$ takes the value $g(x, y)$; we add up value times probability over all squares. As in the discrete case, linearity follows: taking $g(x, y) = ax + by$ and splitting the integral gives $E[aX + bY] = aE[X] + bE[Y]$, with no assumption about how $X$ and $Y$ are related. Lecture 10 stresses the practical message: if only an expectation is wanted, do *not* first work out the distribution of $g(X, Y)$.

### Regions that are not rectangles

Most of the difficulty in continuous problems is not the integrand but the *limits of integration*. The recitation on uniform probabilities on a triangle warns about this repeatedly: always write down the region where a formula is valid. The next example sets up a triangle that we will reuse.

> **Worked example 6.2: a uniform triangle**
>
> Let $(X, Y)$ be uniform on the triangle $T$ with vertices $(0, 0)$, $(2, 0)$ and $(0, 1)$. The hypotenuse joins $(2, 0)$ to $(0, 1)$, so it is the line $x + 2y = 2$, and $T = \{x \ge 0,\ y \ge 0,\ x + 2y \le 2\}$.
>
> *The density.* The area of $T$ is $\frac12 \cdot 2 \cdot 1 = 1$, so $f_{X,Y}(x, y) = 1$ on $T$ and 0 elsewhere.
>
> *A probability.* What is $P(X > Y)$? The line $y = x$ meets the hypotenuse where $x + 2x = 2$, at $(\frac23, \frac23)$. The part of $T$ above the line $y = x$ is the triangle with vertices $(0, 0)$, $(0, 1)$, $(\frac23, \frac23)$. Taking the side from $(0, 0)$ to $(0, 1)$ as base (length 1), the height is the horizontal distance $\frac23$ of the third vertex from it, so its area is $\frac12 \cdot 1 \cdot \frac23 = \frac13$. Therefore $P(X > Y) = 1 - \frac13 = \frac23$.
>
> *An expectation.* $E[X] = \iint_T x\,dx\,dy$. For fixed $x \in [0, 2]$, $y$ runs from 0 to $1 - \frac{x}{2}$, so $E[X] = \int_0^2 x\big(1 - \frac{x}{2}\big)\,dx = \Big[\frac{x^2}{2} - \frac{x^3}{6}\Big]_0^2 = 2 - \frac86 = \frac23$.

We return to this triangle in Sections 6.3 and 6.4 to find its marginal and conditional densities.

### Breaking a stick into a triangle

A classic problem from the recitations shows how far pure geometry can go.

> **Worked example 6.3: can the three pieces form a triangle?**
>
> A stick of length 1 is broken at two points $X$ and $Y$, chosen independently and uniformly on $[0, 1]$. So $(X, Y)$ is uniform on the unit square, density 1. What is the probability that the three pieces form a triangle?
>
> *The geometric condition.* Three lengths form a triangle exactly when each is shorter than the sum of the other two. Since the three pieces add up to 1, "piece $< 1 -$ piece" means every piece is shorter than $\frac12$.
>
> *Case $X < Y$.* The pieces are $X$, $Y - X$ and $1 - Y$. The three conditions are $X < \frac12$, $Y - X < \frac12$ and $1 - Y < \frac12$, that is, $x < \frac12$, $y < x + \frac12$ and $y > \frac12$. In the square these cut out the triangle with vertices $(0, \frac12)$, $(\frac12, \frac12)$, $(\frac12, 1)$, whose legs have length $\frac12$, so its area is $\frac12 \cdot \frac12 \cdot \frac12 = \frac18$. (One also checks that this triangle lies inside the region $x < y$, as it should.)
>
> *Case $X > Y$.* Swapping the names of the two breaks swaps $x$ and $y$ in every condition, and gives the mirror-image triangle with vertices $(\frac12, 0)$, $(\frac12, \frac12)$, $(1, \frac12)$, again of area $\frac18$.
>
> *Answer.* $P(\text{triangle}) = \frac18 + \frac18 = \frac14$. The event $X = Y$ has probability zero and does not matter.

<!-- visual:f6-2 -->

The figure shows the unit square of break points, the diagonal $y = x$ separating the two cases, and the two small triangles of area $\frac18$ each. Notice that the triangles touch the centre of the square: break points near $(\frac12, \frac12)$ produce a tiny middle piece and two halves, a degenerate triangle on the edge of the event.

## 6.3 Marginal densities

### The real question

The joint density contains everything there is to know about the pair. Often, though, we want the law of one of them alone. In the triangle of Worked example 6.2, how is $Y$ distributed by itself? Is it uniform on $[0, 1]$, as one might guess from the fact that the pair is uniform?

### Collapsing the surface onto an axis

For discrete pairs, Chapter 4 obtained the marginal PMF by adding the joint PMF over the other variable: $p_X(x) = \sum_y p_{X,Y}(x, y)$. The continuous version replaces the sum by an integral.

> **Theorem 6.1 (marginal densities)**
>
> If $X$ and $Y$ are jointly continuous with joint density $f_{X,Y}$, then $X$ and $Y$ are each continuous, with densities $f_X(x) = \int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dy$ and $f_Y(y) = \int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dx$.

**Proof.** Let $A$ be a set of real numbers. The event $\{X \in A\}$ is the same as the event that the point $(X, Y)$ lies in the set $A \times \mathbb{R}$, the union of all vertical lines through points of $A$. By Definition 6.1,

$$
P(X \in A) = \int_{A} \left( \int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dy \right) dx .
$$

The bracketed function of $x$ is nonnegative, and integrating it over any set $A$ gives $P(X \in A)$. That is precisely what it means to be the density of $X$. The formula for $f_Y$ is the same argument with horizontal lines. $\blacksquare$

The intuitive version, from Lecture 9, uses a thin vertical strip $\{x \le X \le x + \delta\}$. Its probability is $f_X(x)\,\delta$; it is also the volume under the surface above the strip, which is about $\delta$ times the area of the *slice* of the surface at $x$. So the height of the marginal density at $x$ equals the area of the slice of the joint density through $x$. In the recitation's phrase, finding a marginal is "collapsing" the joint density onto one axis.

> **Worked example 6.4: the marginals of the triangle**
>
> For the uniform triangle of Worked example 6.2, fix $y \in [0, 1]$. The joint density is 1 when $0 \le x \le 2 - 2y$ and 0 otherwise, so
>
> $f_Y(y) = \int_0^{2 - 2y} 1\,dx = 2(1 - y), \qquad 0 \le y \le 1,$
>
> and $f_Y(y) = 0$ for $y$ outside $[0, 1]$. Similarly, for $x \in [0, 2]$, $f_X(x) = \int_0^{1 - x/2} 1\,dy = 1 - \frac{x}{2}$.
>
> So $Y$ is *not* uniform: small values of $Y$ are more likely, because a horizontal slice near the bottom of the triangle is long (length 2 at $y = 0$) and a slice near the top is short. Check: $\int_0^1 2(1 - y)\,dy = 2 - 1 = 1$ and $\int_0^2 (1 - \frac{x}{2})\,dx = 2 - 1 = 1$.
>
> From the marginals, $E[Y] = \int_0^1 2y(1 - y)\,dy = 2\big(\frac12 - \frac13\big) = \frac13$ and $E[X] = \int_0^2 x(1 - \frac{x}{2})\,dx = \frac23$, the same value as the double integral of Worked example 6.2.

### A density that is not flat

Uniform examples hide one subtlety: the joint density itself may vary along the slice.

> **Worked example 6.5: the density $c\,xy$ on a triangle**
>
> Let $f_{X,Y}(x, y) = c\,xy$ for $0 \le x \le y \le 1$ and 0 otherwise.
>
> *The constant.* For fixed $y$, $x$ runs over $[0, y]$: $\int_0^1 \int_0^y c\,xy\,dx\,dy = c\int_0^1 y\,\frac{y^2}{2}\,dy = \frac{c}{8}$. Normalisation gives $c = 8$.
>
> *Marginal of $Y$.* For $0 \le y \le 1$: $f_Y(y) = \int_0^y 8xy\,dx = 8y\cdot\frac{y^2}{2} = 4y^3$.
>
> *Marginal of $X$.* For fixed $x$, $y$ runs over $[x, 1]$: $f_X(x) = \int_x^1 8xy\,dy = 8x\cdot\frac{1 - x^2}{2} = 4x(1 - x^2)$, for $0 \le x \le 1$.
>
> *Checks.* $\int_0^1 4y^3\,dy = 1$ and $\int_0^1 (4x - 4x^3)\,dx = 2 - 1 = 1$. The means are $E[Y] = \int_0^1 4y^4\,dy = \frac45$ and $E[X] = \int_0^1 4x^2(1 - x^2)\,dx = 4\big(\frac13 - \frac15\big) = \frac{8}{15}$.

> **Warning: the region decides the limits**
>
> The most common error in this chapter is to integrate $8xy$ over $0 \le y \le 1$ when computing $f_X$, forgetting that $y$ must exceed $x$. Before every integral, draw the region and, for the fixed value of the outer variable, read off where the inner variable can go. Then state the range of validity of the answer ("for $0 \le x \le 1$; zero otherwise").

## 6.4 Conditional densities

### Conditioning on an event of probability zero

Suppose we learn that $Y = y$ exactly. How should this change our beliefs about $X$? The definition of conditional probability, $P(A \mid B) = P(A \cap B)/P(B)$, is useless here, because $P(Y = y) = 0$ for a continuous $Y$. Chapter 5 conditioned a density on an event of positive probability; now we need something new.

The way out is to condition on the *nearby* event $\{y \le Y \le y + \epsilon\}$, which has positive probability, and let $\epsilon$ shrink. For small $\delta$ and $\epsilon$,

$$
P\big(x \le X \le x + \delta \mid y \le Y \le y + \epsilon\big) = \frac{P(x \le X \le x + \delta,\ y \le Y \le y + \epsilon)}{P(y \le Y \le y + \epsilon)} \approx \frac{f_{X,Y}(x, y)\,\delta\,\epsilon}{f_Y(y)\,\epsilon} = \frac{f_{X,Y}(x, y)}{f_Y(y)}\,\delta .
$$

The $\epsilon$ cancels. The ratio on the right behaves like a density in $x$: it gives the probability, per unit length, that $X$ is near $x$, in the world where $Y$ is (essentially) $y$. This motivates the definition from Lecture 9.

> **Definition 6.2 (conditional density)**
>
> For any $y$ with $f_Y(y) > 0$, the **conditional density of $X$ given $Y = y$** is $f_{X \mid Y}(x \mid y) = \dfrac{f_{X,Y}(x, y)}{f_Y(y)}$. Probabilities given $Y = y$ are computed as $P(X \in A \mid Y = y) = \int_A f_{X \mid Y}(x \mid y)\,dx$.

Read $f_{X \mid Y}(x \mid y)$ as "the density of $X$ at $x$, given that $Y = y$". It is a function of two arguments, but think of $y$ as fixed: for each fixed $y$ it is an ordinary density in $x$. It is nonnegative, and it integrates to 1:

$$
\int_{-\infty}^{\infty} f_{X \mid Y}(x \mid y)\,dx = \frac{1}{f_Y(y)}\int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dx = \frac{f_Y(y)}{f_Y(y)} = 1 ,
$$

using Theorem 6.1 in the middle step. For values $y$ with $f_Y(y) = 0$ the conditional density is simply not defined, and no question about "given $Y = y$" arises.

### Conditional densities are rescaled slices

For fixed $y$, the denominator $f_Y(y)$ is a constant. So, as a function of $x$, the conditional density has *the same shape* as the joint density along the horizontal line at height $y$; it is only rescaled so that its area becomes 1. Tsitsiklis puts it in one line in Lecture 10: "conditional PDFs are just slices of joint PDFs". The area of the slice before rescaling is $f_Y(y)$, which is why dividing by it is exactly the right normalisation.

> **Worked example 6.6: slices of the uniform triangle and of $8xy$**
>
> *The triangle.* For the uniform triangle, fix $y \in [0, 1)$. Then $f_{X \mid Y}(x \mid y) = \dfrac{1}{2(1 - y)}$ for $0 \le x \le 2(1 - y)$ and 0 otherwise. The conditional density does not depend on $x$: given $Y = y$, $X$ is uniform on $[0, 2(1 - y)]$. Slicing a flat cake gives a flat slice. Consequently $E[X \mid Y = y] = 1 - y$, the midpoint of the interval.
>
> *The density $8xy$.* For fixed $y \in (0, 1]$: $f_{X \mid Y}(x \mid y) = \dfrac{8xy}{4y^3} = \dfrac{2x}{y^2}$ for $0 \le x \le y$. This slice is a ramp rising from 0 at $x = 0$ to $2/y$ at $x = y$. Its mean is
>
> $E[X \mid Y = y] = \int_0^y x \cdot \frac{2x}{y^2}\,dx = \frac{2}{y^2}\cdot\frac{y^3}{3} = \frac{2y}{3}.$
>
> For example, at $y = 0.6$ the slice is $2x/0.36 \approx 5.56\,x$ on $[0, 0.6]$, the slice area before normalising is $f_Y(0.6) = 4(0.6)^3 = 0.864$, and $E[X \mid Y = 0.6] = 0.4$.
>
> Slicing the other way: for fixed $x \in [0, 1)$, $f_{Y \mid X}(y \mid x) = \dfrac{8xy}{4x(1 - x^2)} = \dfrac{2y}{1 - x^2}$ for $x \le y \le 1$.

The interactive below lets you move the slice and watch the renormalisation happen.

<!-- visual:i6-1 -->

Drag the slice height $y_0$. The left panel shows the joint density $8xy$ over its triangle with the horizontal line $y = y_0$. The right panel shows the raw slice $x \mapsto 8xy_0$ (dashed), whose area is the readout $f_Y(y_0)$, and the conditional density $2x/y_0^2$ (solid), which has the same shape but area 1. Notice that as $y_0$ shrinks, the raw slice becomes tiny but the conditional density becomes tall and narrow: knowing that $Y$ is small pins $X$ down.

### The multiplication rule, and building joint densities in stages

Rearranging Definition 6.2 gives the **multiplication rule** for densities:

$$
f_{X,Y}(x, y) = f_Y(y)\,f_{X \mid Y}(x \mid y) = f_X(x)\,f_{Y \mid X}(y \mid x) .
$$

This is how most joint densities are actually *built*: as in the sequential tree models of Chapter 2, one first chooses $X$ according to $f_X$, then chooses $Y$ according to a conditional law that depends on the value of $X$.

> **Worked example 6.7: breaking a stick twice**
>
> (The stick-breaking example of Lecture 9.) A stick of length $\ell$ is broken at a point $X$ uniform on $[0, \ell]$. The left piece, of length $X$, is broken again at a point $Y$ uniform on $[0, X]$. Find the joint density, the marginal of $Y$ and $E[Y]$.
>
> *Joint density.* $f_X(x) = \frac{1}{\ell}$ on $[0, \ell]$ and, given $X = x$, $f_{Y \mid X}(y \mid x) = \frac{1}{x}$ on $[0, x]$. By the multiplication rule, $f_{X,Y}(x, y) = \frac{1}{\ell x}$ for $0 \le y \le x \le \ell$. This is *not* uniform: it is larger near the left edge, where $x$ is small, because short first pieces squeeze all their probability for $Y$ into a short interval.
>
> *Marginal of $Y$.* For fixed $y \in (0, \ell]$, $x$ ranges over $[y, \ell]$:
>
> $f_Y(y) = \int_y^{\ell} \frac{1}{\ell x}\,dx = \frac{1}{\ell}\ln\frac{\ell}{y}, \qquad 0 < y \le \ell .$
>
> This density is infinite at $y = 0$ yet has finite area, a reminder that densities are not probabilities.
>
> *Mean.* Directly, substituting $y = \ell u$: $E[Y] = \int_0^{\ell} \frac{y}{\ell}\ln\frac{\ell}{y}\,dy = \ell\int_0^1 u\ln\frac1u\,du = \frac{\ell}{4}$, since $\int_0^1 u\ln\frac1u\,du = \frac14$ (integrate by parts). A quicker route is in the next subsection.
>
> *Numbers.* For $\ell = 2$, the CDF is $F_Y(y) = \int_0^y \frac12\ln\frac{2}{s}\,ds = \frac{y}{2}\big(1 + \ln\frac{2}{y}\big)$, so $P(Y \le \frac12) = \frac14(1 + \ln 4) \approx 0.597$: more than half the time the second break lands in the first quarter of the stick.

### Conditional expectation and total probability

Given $Y = y$, the variable $X$ has a perfectly good density $f_{X \mid Y}(\cdot \mid y)$, so it has a mean:

$$
E[X \mid Y = y] = \int_{-\infty}^{\infty} x\,f_{X \mid Y}(x \mid y)\,dx ,
$$

and more generally $E[g(X) \mid Y = y] = \int g(x)\,f_{X \mid Y}(x \mid y)\,dx$. The total probability and total expectation theorems also carry over.

> **Theorem 6.2 (total probability and total expectation, continuous form)**
>
> If $X$ and $Y$ are jointly continuous, then $f_X(x) = \int_{-\infty}^{\infty} f_Y(y)\,f_{X \mid Y}(x \mid y)\,dy$, and $E[X] = \int_{-\infty}^{\infty} E[X \mid Y = y]\,f_Y(y)\,dy$. For an event $A$ whose conditional probability $P(A \mid Y = y)$ is specified by the model, $P(A) = \int_{-\infty}^{\infty} P(A \mid Y = y)\,f_Y(y)\,dy$.

**Proof.** The first formula is Theorem 6.1 with the multiplication rule substituted into the integrand. For the second, start from $E[X] = \int x f_X(x)\,dx$, substitute the first formula, and exchange the order of integration (legitimate when $E[|X|]$ is finite):

$$
E[X] = \int x \left(\int f_Y(y)\,f_{X \mid Y}(x \mid y)\,dy\right) dx = \int f_Y(y)\left(\int x\,f_{X \mid Y}(x \mid y)\,dx\right) dy = \int f_Y(y)\,E[X \mid Y = y]\,dy .
$$

The third formula is the continuous analogue of $P(A) = \sum_i P(B_i)P(A \mid B_i)$. When $A = \{X \in C\}$ it follows from the first formula: $P(A) = \int_C f_X(x)\,dx = \int_{-\infty}^{\infty} f_Y(y)\left(\int_C f_{X \mid Y}(x \mid y)\,dx\right) dy = \int_{-\infty}^{\infty} f_Y(y)\,P(A \mid Y = y)\,dy$. For a more general event $A$ (such as "the machine worked on 4 of 5 days" in Worked example 6.12) the numbers $P(A \mid Y = y)$ are part of the model's specification of how $A$ depends on $Y$, and the formula is used as the definition-level analogue of the discrete theorem. $\blacksquare$

The theorems say: to find an average, first average within each slice, then average the slice averages, weighting each slice by how likely it is.

> **Worked example 6.8: means by conditioning**
>
> *Stick breaking.* Given $X = x$, $Y$ is uniform on $[0, x]$, so $E[Y \mid X = x] = \frac{x}{2}$. Hence $E[Y] = \int_0^{\ell} \frac{x}{2}\cdot\frac{1}{\ell}\,dx = \frac12 E[X] = \frac{\ell}{4}$, with no logarithms in sight.
>
> *The triangle.* $E[X \mid Y = y] = 1 - y$, so $E[X] = \int_0^1 (1 - y)\,f_Y(y)\,dy = 1 - E[Y] = 1 - \frac13 = \frac23$.
>
> *The density $8xy$.* $E[X \mid Y = y] = \frac{2y}{3}$, so $E[X] = \frac23 E[Y] = \frac23\cdot\frac45 = \frac{8}{15}$, agreeing with Worked example 6.5.

The recitation on the uniform triangle shows a further trick: when the region is symmetric about the line $y = x$ (as the triangle with vertices $(0, 0)$, $(1, 0)$, $(0, 1)$ is), $E[X] = E[Y]$ by symmetry, and the relation $E[X] = \frac12 - \frac12 E[Y]$ obtained by conditioning then gives $E[X] = E[Y] = \frac13$ without evaluating a single integral of a marginal.

## 6.5 Independence

### Definition and meaning

In Chapter 4, discrete $X$ and $Y$ were independent when the joint PMF factored into the product of the marginals. The continuous definition (Lecture 9) is the same with densities.

> **Definition 6.3 (independence)**
>
> Jointly continuous $X$ and $Y$ are **independent** if $f_{X,Y}(x, y) = f_X(x)\,f_Y(y)$ for all $x$ and $y$.

Two equivalent readings are worth keeping in mind. Dividing by $f_Y(y)$ shows that independence means $f_{X \mid Y}(x \mid y) = f_X(x)$ whenever $f_Y(y) > 0$: every slice, once renormalised, is the same density, and learning $Y$ tells us nothing about $X$. And integrating the factorised density over a rectangle shows $P(X \in A, Y \in B) = P(X \in A)\,P(Y \in B)$ for all sets $A$ and $B$, which is the event-level independence of Chapter 2.

> **Warning: the support must be a rectangle**
>
> If $X$ and $Y$ are independent, the set where $f_{X,Y} > 0$ is (up to sets of zero area) a product set $\{x : f_X(x) > 0\} \times \{y : f_Y(y) > 0\}$. So a joint density that is positive on a triangle, a disc or a band can *never* be independent, whatever its formula. In the uniform triangle of Worked example 6.2, $f_X(1)\,f_Y(0.9) = \frac12 \cdot 0.2 = 0.1$, while $f_{X,Y}(1, 0.9) = 0$ because the point $(1, 0.9)$ lies outside the triangle ($1 + 1.8 > 2$). Knowing $Y = 0.9$ forces $X \le 0.2$; that is information. The density $8xy$ looks like a product of a function of $x$ and a function of $y$, but its region $x \le y$ couples them; indeed $E[XY] = \int_0^1\int_0^y 8x^2y^2\,dx\,dy = \frac49$, while $E[X]\,E[Y] = \frac{8}{15}\cdot\frac45 = \frac{32}{75} \ne \frac49$.

### Consequences

If $X$ and $Y$ are independent then, exactly as in the discrete case:

- $E[XY] = E[X]\,E[Y]$, and more generally $E[g(X)\,h(Y)] = E[g(X)]\,E[h(Y)]$, because the double integral of $g(x)h(y)f_X(x)f_Y(y)$ splits into a product of two single integrals.
- $\operatorname{var}(X + Y) = \operatorname{var}(X) + \operatorname{var}(Y)$, by the same argument as in Chapter 4.
- Functions of independent random variables are independent: $g(X)$ and $h(Y)$ are independent. Lecture 11 uses this to note that $Y$ and $1/X$ are independent when $X$ and $Y$ are.

### Independent normals

Lecture 11 looks at a pair of independent normal random variables, $X \sim N(\mu_x, \sigma_x^2)$ and $Y \sim N(\mu_y, \sigma_y^2)$. Their joint density is the product of the two bell curves, and since a product of exponentials is the exponential of the sum,

$$
f_{X,Y}(x, y) = \frac{1}{2\pi\sigma_x\sigma_y}\exp\left( -\frac{(x - \mu_x)^2}{2\sigma_x^2} - \frac{(y - \mu_y)^2}{2\sigma_y^2} \right) .
$$

The surface is a two-dimensional bell centred at $(\mu_x, \mu_y)$. It is constant where the exponent is constant, so its contour lines are ellipses with axes parallel to the coordinate axes, stretched in the direction of the larger standard deviation; when $\sigma_x = \sigma_y$ they are circles. Tilted elliptical contours, by contrast, would signal dependence: large $x$ going with large $y$. Chapter 7 measures that tilt with the covariance.

### Buffon's needle

Lecture 9 closes with a famous problem from 1777 that is solved with nothing more than an independent pair of uniform random variables.

> **Worked example 6.9: Buffon's needle**
>
> A floor is ruled with parallel lines a distance $d$ apart. A needle of length $\ell \le d$ is dropped at random. What is the probability that it crosses a line?
>
> *Model.* Let $X$ be the distance from the needle's midpoint to the nearest line, so $X \in [0, \frac{d}{2}]$, and let $\Theta \in [0, \frac{\pi}{2}]$ be the acute angle between the needle and the lines. "At random" is modelled by taking $X$ and $\Theta$ independent and uniform, so $f_{X,\Theta}(x, \theta) = \frac{2}{d}\cdot\frac{2}{\pi} = \frac{4}{\pi d}$ on the rectangle.
>
> *The event.* The needle's half-length $\frac{\ell}{2}$, tilted at angle $\Theta$, reaches a vertical distance $\frac{\ell}{2}\sin\Theta$ from the midpoint. The needle crosses the nearest line exactly when $X \le \frac{\ell}{2}\sin\Theta$.
>
> *The integral.* Because $\ell \le d$, the bound $\frac{\ell}{2}\sin\theta$ never exceeds $\frac{d}{2}$, so the inner limit stays inside the rectangle:
>
> $P(\text{cross}) = \int_0^{\pi/2}\int_0^{(\ell/2)\sin\theta} \frac{4}{\pi d}\,dx\,d\theta = \frac{4}{\pi d}\cdot\frac{\ell}{2}\int_0^{\pi/2}\sin\theta\,d\theta = \frac{2\ell}{\pi d}.$
>
> *Numbers.* For a needle of 3 cm on lines 5 cm apart, $P = \frac{6}{5\pi} \approx 0.382$.
>
> *Beyond the course: estimating $\pi$.* If $n$ needles are dropped and $k$ cross a line, then $k/n \approx \frac{2\ell}{\pi d}$, so $\pi \approx \frac{2\ell n}{d k}$. This is one of the oldest Monte Carlo methods: a geometric probability turned into a measurement of a constant.

## 6.6 Bayes' rule in four variations

### The inference problem

Lecture 10 frames the big picture of why probability is useful: we use it to make inferences about things we cannot see directly. There is an unknown quantity $X$, about which we have prior beliefs, a PMF $p_X$ or a density $f_X$. There is a measuring device, a noisy channel, a sensor, which produces an observable $Y$. We have a *model* of the device: for each possible value $x$ of the unknown, the law of $Y$ when $X = x$, which is $p_{Y \mid X}(\cdot \mid x)$ if $Y$ is discrete or $f_{Y \mid X}(\cdot \mid x)$ if $Y$ is continuous. Having observed $Y = y$, we want the law of $X$ given $Y = y$, the **posterior** distribution. The conditioning runs in the opposite direction to the one the model gives us, and reversing it is the job of Bayes' rule.

Every version of Bayes' rule comes from a single idea: write the probability that "$X$ is near $x$ and $Y$ is near $y$" as a product in two ways, using the multiplication rule once in each order, and divide.

### Both discrete, both continuous

When both variables are discrete, Chapter 2 and Chapter 4 already gave the answer:

$$
p_{X \mid Y}(x \mid y) = \frac{p_X(x)\,p_{Y \mid X}(y \mid x)}{p_Y(y)}, \qquad p_Y(y) = \sum_{x'} p_X(x')\,p_{Y \mid X}(y \mid x') .
$$

Lecture 10's example is the radar: $X \in \{0, 1\}$ for "airplane absent or present", $Y \in \{0, 1\}$ for "the screen stayed blank or registered something".

When both are continuous, the multiplication rule $f_X(x)\,f_{Y \mid X}(y \mid x) = f_{X,Y}(x, y) = f_Y(y)\,f_{X \mid Y}(x \mid y)$ holds just as well, and dividing by $f_Y(y)$ gives

$$
f_{X \mid Y}(x \mid y) = \frac{f_X(x)\,f_{Y \mid X}(y \mid x)}{f_Y(y)}, \qquad f_Y(y) = \int_{-\infty}^{\infty} f_X(x')\,f_{Y \mid X}(y \mid x')\,dx' .
$$

The lecture's example: $X$ is a current through a resistor, with prior density $f_X$, and $Y$ is the reading of an analog meter that adds noise, with $f_{Y \mid X}$ the noise model. Two practical remarks apply to every variation. First, the denominator does not depend on $x$; it is the number that makes the posterior integrate (or sum) to 1. So we often write the posterior as "proportional to prior times likelihood" and normalise at the end. Second, the posterior is an entire function of $x$, to be plotted and used, not a single number.

> **Worked example 6.10: inferring the first break from the second**
>
> Return to the stick of Worked example 6.7 with $\ell = 1$: $X$ uniform on $[0, 1]$ and, given $X = x$, $Y$ uniform on $[0, x]$. We are told only the second break point $Y = y$. What do we now believe about $X$?
>
> Prior: $f_X(x) = 1$ on $[0, 1]$. Likelihood: $f_{Y \mid X}(y \mid x) = \frac1x$ for $x \ge y$ (and 0 for $x < y$, since the second break cannot lie beyond the first). Denominator, from Worked example 6.7 with $\ell = 1$: $f_Y(y) = \ln\frac1y$. So
>
> $f_{X \mid Y}(x \mid y) = \dfrac{1/x}{\ln(1/y)}, \qquad y \le x \le 1 .$
>
> Observing $y$ rules out every $x < y$ and tilts the remaining range towards small $x$. For $y = 0.5$ the posterior is $\frac{1}{x\ln 2}$ on $[0.5, 1]$, and the posterior mean is $E[X \mid Y = 0.5] = \int_{0.5}^1 \frac{x}{x\ln 2}\,dx = \frac{0.5}{\ln 2} \approx 0.721$, up from the prior mean 0.5.
>
> *Check.* $\int_{0.5}^{1} \frac{dx}{x\ln 2} = \frac{\ln 2}{\ln 2} = 1$.

### A discrete unknown and a continuous measurement

Now let $X$ be discrete and $Y$ continuous. Lecture 10's example is the standard one in communication: a single bit $X \in \{0, 1\}$ is sent, and the receiver observes a voltage $Y$, the transmitted signal plus Gaussian noise. The multiplication rule mixes a PMF with a density, so we derive it with a small interval. For small $\delta$, compute $P(X = x,\ y \le Y \le y + \delta)$ in two orders:

$$
p_X(x)\,f_{Y \mid X}(y \mid x)\,\delta \;\approx\; P\big(X = x,\ y \le Y \le y + \delta\big) \;\approx\; f_Y(y)\,\delta\;p_{X \mid Y}(x \mid y) .
$$

On the left: the probability that $X = x$, times the probability that $Y$ lands in the little interval in the world where $X = x$ (a density times $\delta$, since $Y$ is still continuous there). On the right: the probability that $Y$ lands in the interval, times the probability that $X = x$ in the world where $Y$ is (essentially) $y$. The $\delta$ cancels, and dividing by $f_Y(y)$ gives the mixed Bayes rule. (Here $p_{X \mid Y}(x \mid y)$ means the limit, as $\delta \to 0$, of $P(X = x \mid y \le Y \le y + \delta)$: the same device that defined the conditional density in Section 6.4.)

> **Theorem 6.3 (Bayes' rule, discrete $X$, continuous $Y$)**
>
> If $X$ is discrete and, given each value $x$, $Y$ has conditional density $f_{Y \mid X}(\cdot \mid x)$, then for every $y$ with $f_Y(y) > 0$, $p_{X \mid Y}(x \mid y) = \dfrac{p_X(x)\,f_{Y \mid X}(y \mid x)}{f_Y(y)}$, where $f_Y(y) = \sum_{x'} p_X(x')\,f_{Y \mid X}(y \mid x')$.

The denominator formula is the total probability theorem in mixed form: the density of $Y$ is a *mixture* of the conditional densities, weighted by the prior probabilities. Notice the bookkeeping rule Tsitsiklis emphasises: a discrete variable is always described by a $p$, a continuous one by an $f$, even inside a conditional world.

When the prior is uniform over the values of $X$, the posterior is simply proportional to the likelihood $f_{Y \mid X}(y \mid x)$: the value of $x$ whose noise curve is higher at the observed $y$ is the more probable one, and the ratio of the two curve heights is the posterior odds.

> **Worked example 6.11: a bit through two-sided exponential noise**
>
> (Adapted from Recitation 11.) $X = 1$ with probability $p$ and $X = -1$ with probability $1 - p$. Independent noise $N$ has the Laplace density $f_N(n) = \frac{\lambda}{2}e^{-\lambda|n|}$, and we observe $Z = X + N$. Find $P(X = 1 \mid Z = z)$.
>
> *Likelihoods.* Given $X = 1$, $Z = 1 + N$, so $f_{Z \mid X}(z \mid 1) = f_N(z - 1) = \frac{\lambda}{2}e^{-\lambda|z - 1|}$. Likewise $f_{Z \mid X}(z \mid -1) = \frac{\lambda}{2}e^{-\lambda|z + 1|}$.
>
> *Bayes.* The factors $\frac{\lambda}{2}$ cancel:
>
> $P(X = 1 \mid Z = z) = \dfrac{p\,e^{-\lambda|z - 1|}}{p\,e^{-\lambda|z - 1|} + (1 - p)\,e^{-\lambda|z + 1|}} = \dfrac{p}{p + (1 - p)\,e^{-\lambda(|z + 1| - |z - 1|)}} ,$
>
> where the last step divides top and bottom by $e^{-\lambda|z - 1|}$.
>
> *Numbers.* Take $p = 0.4$, $\lambda = 1$. For $z = 0.5$: $|1.5| - |{-0.5}| = 1$, so $P(X = 1 \mid Z = 0.5) = \frac{0.4}{0.4 + 0.6e^{-1}} \approx \frac{0.4}{0.6207} \approx 0.644$. For $z = -0.5$ the exponent flips sign and the answer is $\frac{0.4}{0.4 + 0.6e} \approx 0.197$.
>
> *A surprise.* For $z \ge 1$, $|z + 1| - |z - 1| = 2$ whatever $z$ is, so the posterior is stuck at $\frac{0.4}{0.4 + 0.6e^{-2}} \approx 0.831$. With Laplace noise, a reading of 5 is no more convincing than a reading of 1: both noise curves fall at the same exponential rate beyond the signal levels, so their ratio stops changing. With Gaussian noise (below) the evidence keeps growing with $z$.
>
> *Limits, as the recitation asks.* As $p \to 0$ the posterior tends to 0, and as $p \to 1$ it tends to 1: when the prior is certain, data cannot move it. As $\lambda \to 0$ the noise becomes so spread out that $e^{-\lambda(\cdots)} \to 1$ and the posterior tends to the prior $p$: the measurement is worthless. As $\lambda \to \infty$ the noise vanishes and the posterior tends to 1 for $z > 0$ and to 0 for $z < 0$.

The most common noise model is Gaussian. Suppose the bit is sent as the level $+1$ (for $X = 1$, probability $p$) or $-1$ (for $X = 0$, probability $1 - p$), and $Y$ is the level plus independent noise $N \sim N(0, \sigma^2)$ (so $Y = \pm 1 + N$; note that this example labels the bit $0$ or $1$, whereas Worked example 6.11 used $\pm 1$). The ratio of the two normal densities at $y$ is

$$
\frac{f_{Y \mid X}(y \mid 1)}{f_{Y \mid X}(y \mid 0)} = \frac{e^{-(y - 1)^2/2\sigma^2}}{e^{-(y + 1)^2/2\sigma^2}} = e^{\left((y + 1)^2 - (y - 1)^2\right)/2\sigma^2} = e^{2y/\sigma^2},
$$

since $(y + 1)^2 - (y - 1)^2 = 4y$. Bayes' rule then gives

$$
P(X = 1 \mid Y = y) = \frac{p\,e^{2y/\sigma^2}}{p\,e^{2y/\sigma^2} + (1 - p)} = \frac{1}{1 + \frac{1 - p}{p}\,e^{-2y/\sigma^2}} .
$$

The posterior exceeds $\frac12$ exactly when $\frac{1 - p}{p}e^{-2y/\sigma^2} < 1$, that is when $y > y^\ast = \frac{\sigma^2}{2}\ln\frac{1 - p}{p}$. For equal priors the threshold is $y^\ast = 0$, which is the "decide 1 if $Y \ge 0$" rule of Problem Set 5; a prior favouring 0 pushes the threshold to the right. If we decide with this threshold, the probability of error is $(1 - p)\,P(N > y^\ast + 1) + p\,P(N < y^\ast - 1)$. With equal priors and $\sigma = 1$ it is $P(N > 1) = 1 - \Phi(1) \approx 0.1587$, where $\Phi$ is the standard normal CDF of Chapter 5.

<!-- visual:i6-2 -->

In the interactive, the two bell curves are the weighted likelihoods $p\,f_{Y \mid X}(y \mid 1)$ and $(1 - p)\,f_{Y \mid X}(y \mid 0)$. Their sum is the mixture density $f_Y$. At the observed $y$ (the vertical line), the posterior probability of a 1 is the height of the first curve divided by the sum of the two heights. Try three experiments: move $y$ and see the posterior sweep from near 0 to near 1; lower $p$ and watch the threshold $y^\ast$ slide right; increase $\sigma$ and see the curves merge and the posterior flatten towards the prior.

### A continuous unknown and a discrete measurement

The last variation reverses the roles. Lecture 10's example is a light source driven by an unknown, continuously variable intensity $X$; the measurement $Y$ is the number of photons counted in one second. The same small-interval argument, with the interval now around $x$, gives

$$
f_{X \mid Y}(x \mid y) = \frac{f_X(x)\,p_{Y \mid X}(y \mid x)}{p_Y(y)}, \qquad p_Y(y) = \int_{-\infty}^{\infty} f_X(x')\,p_{Y \mid X}(y \mid x')\,dx' .
$$

The denominator is the continuous total probability theorem: the probability of the observed count is the average, over the prior, of its probability under each intensity.

A clean family of examples has $X$ a probability. Tutorial 5 models a machine that works on any given day with an unknown probability $Q$; Problem Set 5 a coin with an unknown bias produced by a defective minting machine; Recitation 11 a Bernoulli variable with random success probability. In each, the prior is a density on $[0, 1]$, and the data are counts.

> **Worked example 6.12: a machine of unknown reliability**
>
> (Adapted from Tutorial 5.) A machine works on any given day with probability $Q$, where $Q$ is uniform on $[0, 1]$; given $Q = q$, the days are independent.
>
> *One day.* Let $A$ be "the machine works today". Then $P(A \mid Q = q) = q$, and by the continuous total probability theorem $P(A) = \int_0^1 q \cdot 1\,dq = \frac12$.
>
> *A record of five days.* Let $B$ be "the machine worked on exactly 4 of the last 5 days". Given $Q = q$ the number of working days is binomial, so $P(B \mid Q = q) = \binom{5}{4}q^4(1 - q) = 5q^4(1 - q)$. Then
>
> $P(B) = \int_0^1 5q^4(1 - q)\,dq = 5\Big(\frac15 - \frac16\Big) = \frac16 .$
>
> *Posterior.* By the continuous-unknown Bayes rule,
>
> $f_{Q \mid B}(q) = \dfrac{1 \cdot 5q^4(1 - q)}{1/6} = 30\,q^4(1 - q), \qquad 0 \le q \le 1 .$
>
> It peaks where $\frac{d}{dq}\big(q^4 - q^5\big) = 4q^3 - 5q^4 = 0$, at $q = \frac45$, the observed frequency.
>
> *Prediction.* Given $B$, the probability that the machine works tomorrow is, by total probability within the conditional world (and conditional independence of the days given $Q$),
>
> $\int_0^1 q\,f_{Q \mid B}(q)\,dq = 30\int_0^1 (q^5 - q^6)\,dq = 30\Big(\frac16 - \frac17\Big) = \frac{30}{42} = \frac57 \approx 0.714 .$
>
> This is less than the observed frequency $\frac45$: the uniform prior still pulls the estimate towards $\frac12$. (The general answer for $m$ working days out of $n$ is $\frac{m + 1}{n + 2}$, which the tutorial's identity $\int_0^1 q^k(1 - q)^{n - k}\,dq = \frac{k!\,(n - k)!}{(n + 1)!}$ makes easy to prove; see Exercise 10.)

<!-- visual:f6-3 -->

The figure compares the flat prior with the posterior $30q^4(1 - q)$. The posterior has its mode at the observed frequency 0.8 and its mean at $\frac57 \approx 0.714$; both are marked. The prior and posterior areas are both 1: data move probability around, they do not create it.

### The four variations side by side

| Unknown $X$ | Observation $Y$ | Posterior | Denominator |
|---|---|---|---|
| discrete | discrete | $p_{X \mid Y}(x \mid y) = p_X(x)\,p_{Y \mid X}(y \mid x)/p_Y(y)$ | $p_Y(y) = \sum_{x'} p_X(x')\,p_{Y \mid X}(y \mid x')$ |
| continuous | continuous | $f_{X \mid Y}(x \mid y) = f_X(x)\,f_{Y \mid X}(y \mid x)/f_Y(y)$ | $f_Y(y) = \int f_X(x')\,f_{Y \mid X}(y \mid x')\,dx'$ |
| discrete | continuous | $p_{X \mid Y}(x \mid y) = p_X(x)\,f_{Y \mid X}(y \mid x)/f_Y(y)$ | $f_Y(y) = \sum_{x'} p_X(x')\,f_{Y \mid X}(y \mid x')$ |
| continuous | discrete | $f_{X \mid Y}(x \mid y) = f_X(x)\,p_{Y \mid X}(y \mid x)/p_Y(y)$ | $p_Y(y) = \int f_X(x')\,p_{Y \mid X}(y \mid x')\,dx'$ |

> **Key idea: one formula, four costumes**
>
> Posterior $\propto$ prior $\times$ likelihood, normalised. The letter in front tells you the type: $p$ for discrete variables, $f$ for continuous ones; the normaliser is a sum over a discrete unknown and an integral over a continuous one. Lecture 10 notes that "that's all there is" to Bayesian inference at the conceptual level; the hard parts in practice are choosing good models and evaluating the integrals. Chapter 11 builds estimators (MAP, LMS) on top of these posteriors.

## 6.7 Derived distributions: the CDF method

### The problem

A random variable we care about is often a function of others whose laws we know. A trip's duration is distance divided by a random speed; a received power is the square of a random amplitude; an ambulance's response time is the distance between two random points divided by its speed. If $X$ has a known law and $Y = g(X)$, the law of $Y$ is called a **derived distribution**.

Two cautions from Lecture 10 first. If all you want is $E[g(X)]$, you do not need the law of $Y$: the expected value rule $E[g(X)] = \int g(x) f_X(x)\,dx$ is enough. And beware of the shortcut $E[g(X)] = g(E[X])$: it holds for linear $g$ and generally fails otherwise, as the trip-time example below shows.

### The discrete case

If $X$ is discrete, the event $\{Y = y\}$ is the union of the events $\{X = x\}$ over all $x$ with $g(x) = y$, so (as in Chapter 4)

$$
p_Y(y) = \sum_{x\,:\,g(x) = y} p_X(x) .
$$

### Why the continuous case needs a detour

If $X$ is continuous, the same idea applied to single points gives $P(Y = y) = 0 = P(X = x)$, which is true and useless. We need a statement about *sets* of $y$-values with positive probability. The convenient sets are the half-lines $(-\infty, y]$, whose probabilities form the CDF of $Y$. This gives the two-step "cookbook" procedure of Lecture 10.

> **Key idea: the two-step CDF method**
>
> To find the density of $Y = g(X)$: (1) find the CDF $F_Y(y) = P(Y \le y) = P(g(X) \le y)$ by rewriting the event $\{g(X) \le y\}$ as an event about $X$ and computing its probability from $f_X$, for *every* $y$; (2) differentiate, $f_Y(y) = \frac{dF_Y}{dy}(y)$.

The recitation "A Derived Distribution Example" splits step 1 into three: write the CDF of $Y$, substitute $Y = g(X)$, and rewrite the probability in terms of the CDF of $X$; then differentiate using the chain rule. Two details decide whether the answer is right: the inequality must be solved correctly (it reverses when dividing by a negative number or applying a decreasing function), and the range of $y$ on which each formula holds must be tracked.

> **Worked example 6.13: the square of a uniform**
>
> Let $X$ be uniform on $[0, 3]$ and $Y = X^2$. One might guess $Y$ is uniform on $[0, 9]$. Is it?
>
> *Step 1.* $Y$ takes values in $[0, 9]$, so $F_Y(y) = 0$ for $y < 0$ and $F_Y(y) = 1$ for $y \ge 9$. For $0 \le y < 9$, since $X \ge 0$, the event $X^2 \le y$ is the event $X \le \sqrt{y}$, and $\sqrt{y}$ lies in $[0, 3)$:
>
> $F_Y(y) = P(X \le \sqrt{y}) = \frac{\sqrt{y}}{3}.$
>
> *Step 2.* $f_Y(y) = \frac{d}{dy}\frac{y^{1/2}}{3} = \frac{1}{6\sqrt{y}}$ for $0 < y < 9$, and 0 outside $[0, 9]$.
>
> Not uniform: values near 0 are much more likely. The interval $X \in [0, 1]$, a third of the probability, is squeezed into $Y \in [0, 1]$, a ninth of the range, while $X \in [2, 3]$ is stretched over $Y \in [4, 9]$.
>
> *Checks.* $\int_0^9 \frac{dy}{6\sqrt y} = \frac{2\sqrt9}{6} = 1$. And $E[Y] = \int_0^9 \frac{y}{6\sqrt{y}}\,dy = \frac16\cdot\frac23\cdot 9^{3/2} = 3$, which agrees with the expected value rule, $E[X^2] = \int_0^3 \frac{x^2}{3}\,dx = 3$.

Lecture 10 does the same computation for $Y = X^3$ with $X$ uniform on $[0, 2]$ and gets $f_Y(y) = \frac{1}{6y^{2/3}}$ on $[0, 8]$; it stresses that writing the formula without its range $0 < y \le 8$ would be wrong.

> **Worked example 6.14: how long is the trip?**
>
> (In the style of Lecture 10's Boston to New York drive.) You drive 120 km at a constant speed $V$ set on the cruise control, with $V$ uniform between 40 and 80 km/h. Find the density of the duration $T = 120/V$, in hours.
>
> *Range.* $V \in [40, 80]$ gives $T \in [1.5, 3]$.
>
> *Step 1.* For $1.5 \le t \le 3$: because $120/v$ is *decreasing* in $v$, the event $T \le t$ is the event $V \ge 120/t$, and the inequality has turned around. Since $120/t \in [40, 80]$,
>
> $F_T(t) = P\Big(V \ge \frac{120}{t}\Big) = \frac{80 - 120/t}{40} = 2 - \frac{3}{t}.$
>
> Check the ends: $F_T(1.5) = 2 - 2 = 0$ and $F_T(3) = 2 - 1 = 1$.
>
> *Step 2.* $f_T(t) = \frac{3}{t^2}$ for $1.5 \le t \le 3$, and 0 otherwise.
>
> *Means.* $E[T] = \int_{1.5}^3 \frac{3}{t}\,dt = 3\ln 2 \approx 2.079$ hours. The tempting shortcut "average speed 60 km/h, so average time 2 hours" is wrong: $E[120/V] \ne 120/E[V]$, because slow speeds cost more extra time than fast speeds save.
>
> *A probability.* $P(T > 2.5) = 1 - F_T(2.5) = 1 - (2 - 1.2) = 0.2$; directly, $T > 2.5$ means $V < 48$, which has probability $\frac{8}{40} = 0.2$.

### Linear functions

The most useful derived distribution of all is that of $Y = aX + b$. Lecture 10 first argues by picture: multiplying by $a = 2$ stretches the density horizontally by a factor 2, which would double its area, so it must also be squashed vertically by 2; adding $b$ then shifts it by $b$.

> **Theorem 6.4 (density of a linear function)**
>
> If $X$ has density $f_X$ and $Y = aX + b$ with $a \ne 0$, then $f_Y(y) = \dfrac{1}{|a|}\,f_X\!\left(\dfrac{y - b}{a}\right)$ for all $y$.

**Proof.** (At every $y$ where $F_X$ is differentiable at $\frac{y-b}{a}$, which is where the density formula is meant.) Suppose first $a > 0$. Then $aX + b \le y$ exactly when $X \le \frac{y - b}{a}$, so $F_Y(y) = F_X\big(\frac{y - b}{a}\big)$. Differentiating with the chain rule, $f_Y(y) = f_X\big(\frac{y - b}{a}\big)\cdot\frac{1}{a}$. Now suppose $a < 0$. Dividing by the negative number $a$ reverses the inequality: $aX + b \le y$ exactly when $X \ge \frac{y - b}{a}$, so $F_Y(y) = 1 - F_X\big(\frac{y - b}{a}\big)$ (using $P(X = \text{point}) = 0$). Differentiating, $f_Y(y) = -f_X\big(\frac{y - b}{a}\big)\cdot\frac1a = f_X\big(\frac{y - b}{a}\big)\cdot\frac{1}{|a|}$, since $-a = |a|$ when $a$ is negative. Both cases give the stated formula. $\blacksquare$

The absolute value is not decoration: without it the density would be negative for $a < 0$, which Lecture 10 points out is impossible.

> **Worked example 6.15: a linear map, and why normals stay normal**
>
> *A ramp.* Let $f_X(x) = 2x$ on $[0, 1]$ and $Y = -3X + 2$, so $Y \in [-1, 2]$. With $a = -3$, $b = 2$: $f_Y(y) = \frac13\cdot 2\cdot\frac{y - 2}{-3} = \frac{2(2 - y)}{9}$ for $-1 \le y \le 2$. The increasing ramp has become a decreasing ramp, three times as wide and a third as tall. Check: $\int_{-1}^{2}\frac{2(2 - y)}{9}\,dy = \frac29\Big[2y - \frac{y^2}{2}\Big]_{-1}^{2} = \frac29\big(2 + 2.5\big) = 1$.
>
> *Normals.* If $X \sim N(\mu, \sigma^2)$ and $a \ne 0$, Theorem 6.4 gives
>
> $f_Y(y) = \dfrac{1}{|a|\sigma\sqrt{2\pi}}\exp\left(-\dfrac{\big(\frac{y - b}{a} - \mu\big)^2}{2\sigma^2}\right) = \dfrac{1}{|a|\sigma\sqrt{2\pi}}\exp\left(-\dfrac{(y - b - a\mu)^2}{2a^2\sigma^2}\right),$
>
> multiplying the numerator and denominator inside the exponent by $a^2$. This is the $N(a\mu + b,\ a^2\sigma^2)$ density. So a linear function of a normal random variable is normal, the fact Chapter 5 used to standardise normals, now proved, as Lecture 10 promised.

## 6.8 Strictly monotonic functions: a direct formula

### Densities through small intervals

The CDF method always works. When $g$ is strictly monotonic (strictly increasing or strictly decreasing) and differentiable, Lecture 11 shows a shortcut that goes straight from density to density and explains *why* derived densities have the shapes they do.

Take a short interval $[x, x + \delta]$ of $x$-values. Because $g$ is one-to-one, $X$ falls in this interval exactly when $Y = g(X)$ falls in the image interval between $g(x)$ and $g(x + \delta)$. The two events are the same, so they have the same probability. The first has probability about $f_X(x)\,\delta$. The second interval has length about $\delta\,|g'(x)|$, because the slope of $g$ is the factor by which $g$ stretches short intervals, so its probability is about $f_Y(y)\,\delta\,|g'(x)|$, where $y = g(x)$. Equating and cancelling $\delta$:

$$
f_X(x) = f_Y(y)\,|g'(x)| \qquad\text{whenever } y = g(x) .
$$

To express the result in terms of $y$ alone, write $x = h(y)$, where $h$ is the inverse function of $g$. Where $g'(x) \ne 0$, we have $g'(h(y))\,h'(y) = 1$ (differentiate $g(h(y)) = y$), so $\frac{1}{|g'(x)|} = |h'(y)|$. (At a point where $g'(x) = 0$ the inverse has infinite slope and the density of $Y$ blows up; the figure below shows this.)

> **Theorem 6.5 (density of a strictly monotonic function)**
>
> Let $X$ have density $f_X$ that is zero outside an interval $I$, and let $g$ be strictly monotonic and differentiable on $I$, with inverse $h$ defined on the image $g(I)$. Then $Y = g(X)$ has density $f_Y(y) = f_X\big(h(y)\big)\,\left|\dfrac{dh}{dy}(y)\right|$ for $y$ in $g(I)$ (at points where $h$ is differentiable), and $f_Y(y) = 0$ outside $g(I)$.

**Proof.** Suppose $g$ is increasing. Then for $y$ in $g(I)$, $g(X) \le y$ exactly when $X \le h(y)$, so $F_Y(y) = F_X(h(y))$, and by the chain rule $f_Y(y) = f_X(h(y))\,h'(y)$, with $h'(y) \ge 0$. If $g$ is decreasing, $g(X) \le y$ exactly when $X \ge h(y)$, so $F_Y(y) = 1 - F_X(h(y))$ and $f_Y(y) = -f_X(h(y))\,h'(y)$, with $h'(y) \le 0$. In both cases $f_Y(y) = f_X(h(y))\,|h'(y)|$. Outside $g(I)$, $Y$ never takes values, so its density is zero. $\blacksquare$

Check against Worked example 6.13: $g(x) = x^2$ is increasing on $[0, 3]$, $h(y) = \sqrt{y}$, $h'(y) = \frac{1}{2\sqrt{y}}$, $f_X = \frac13$, so $f_Y(y) = \frac13\cdot\frac{1}{2\sqrt y} = \frac{1}{6\sqrt y}$, as before. For the trip time, $g(v) = 120/v$, $h(t) = 120/t$, $|h'(t)| = 120/t^2$, $f_V = \frac{1}{40}$, so $f_T(t) = \frac{120}{40t^2} = \frac{3}{t^2}$: again the same answer, with no inequality to reverse.

### Flat stretches pile up probability

The formula $f_Y(y) = f_X(x)/|g'(x)|$ says the density of $Y$ is *inversely proportional to the slope* of $g$. Where $g$ is flat, many $x$-values are crowded into few $y$-values, and probability piles up; where $g$ is steep, $x$-values are spread thinly over many $y$-values.

<!-- visual:f6-4 -->

The figure uses $X$ uniform on $[0, 1]$ and $g(x) = x - \frac{\sin(2\pi x)}{2\pi}$, which is increasing, flat at both ends ($g'(0) = g'(1) = 0$) and steepest in the middle ($g'(\frac12) = 2$). Two input intervals of the same width 0.05 are drawn: $[0.10, 0.15]$ maps to the short interval $[0.0065, 0.0212]$, and $[0.50, 0.55]$ maps to the long interval $[0.5, 0.599]$. Both carry probability 0.05, so the density of $Y$ is high over the short interval and low over the long one. The right panel plots $f_Y(g(x)) = \frac{1}{1 - \cos 2\pi x}$ against $y = g(x)$: it equals $\frac12$ at $y = \frac12$, equals 1 at $y = g(\frac14) \approx 0.091$, and grows without bound near $y = 0$ and $y = 1$, the images of the flat ends. This is the picture Lecture 11 draws: "When the g function is flat, that gives you big densities for Y."

> **Worked example 6.16: making exponential random numbers (beyond the course)**
>
> Computers produce numbers $U$ that behave like samples of a uniform random variable on $(0, 1)$. How can they produce exponential samples? Let $X = -\frac{1}{\lambda}\ln(1 - U)$ with $\lambda > 0$. The map $u \mapsto -\frac1\lambda\ln(1 - u)$ is strictly increasing from $(0, 1)$ onto $(0, \infty)$, with inverse $h(x) = 1 - e^{-\lambda x}$ and $h'(x) = \lambda e^{-\lambda x}$. Theorem 6.5 with $f_U = 1$ gives $f_X(x) = 1\cdot\lambda e^{-\lambda x}$ for $x > 0$: exactly the exponential density. For $\lambda = 2$ the samples have mean $\frac12$; for instance $U = 0.5$ produces $X = \frac{\ln 2}{2} \approx 0.347$, the median. The same trick, applying the inverse of a CDF to a uniform, is called *inverse transform sampling* and works for any continuous distribution with an invertible CDF.

## 6.9 Functions that are not monotonic

### Back to the CDF

When $g$ is not one-to-one, several $x$-values lead to the same $y$, and Theorem 6.5 does not apply directly. The CDF method still works; we only have to be careful to collect *every* piece of the $x$-axis that maps below $y$.

The simplest case is $Y = |X|$ (Tutorial 5). For $y \ge 0$, $|X| \le y$ exactly when $-y \le X \le y$, so $F_Y(y) = F_X(y) - F_X(-y)$. Differentiating, with the chain rule on the second term:

$$
f_Y(y) = f_X(y) + f_X(-y), \qquad y \ge 0 ,
$$

and $f_Y(y) = 0$ for $y < 0$. In words: fold the density of $X$ over at the origin and add the two halves.

> **Worked example 6.17: folding a uniform**
>
> Let $X$ be uniform on $(-1, 3]$, so $f_X = \frac14$ there, and $Y = |X|$. For $0 \le y \le 1$ both $y$ and $-y$ lie in the support, so $f_Y(y) = \frac14 + \frac14 = \frac12$. For $1 < y \le 3$ only $y$ does, so $f_Y(y) = \frac14$. Otherwise $f_Y(y) = 0$. Check: $1 \cdot \frac12 + 2 \cdot \frac14 = 1$. If instead $X$ were exponential, $f_X(-y) = 0$ for every $y > 0$ and folding would change nothing: $|X| = X$.

The same reasoning handles $Y = X^2$. For $y > 0$, $X^2 \le y$ exactly when $-\sqrt{y} \le X \le \sqrt{y}$, so $F_Y(y) = F_X(\sqrt y) - F_X(-\sqrt y)$ and

$$
f_Y(y) = \frac{1}{2\sqrt{y}}\Big(f_X(\sqrt{y}) + f_X(-\sqrt{y})\Big), \qquad y > 0 .
$$

For a standard normal $X$, both terms equal $\frac{1}{\sqrt{2\pi}}e^{-y/2}$, so $f_Y(y) = \frac{1}{\sqrt{2\pi y}}e^{-y/2}$ for $y > 0$ (the chi-square density with one degree of freedom, beyond the course). As a check, $E[Y] = E[X^2] = \operatorname{var}(X) = 1$.

> **Key idea: sum over the branches**
>
> If the equation $g(x) = y$ has finitely many solutions $x_1, \dots, x_k$, with $g'(x_i) \ne 0$ at each, the CDF method gives $f_Y(y) = \sum_{i} \dfrac{f_X(x_i)}{|g'(x_i)|}$: each branch of $g$ contributes its own monotonic-formula term. For $g(x) = x^2$ the solutions are $\pm\sqrt{y}$ and $|g'(\pm\sqrt y)| = 2\sqrt{y}$, recovering the formula above. When in doubt, go back to the CDF; it never needs the branches to be listed in advance.

Recitation 11 and its video ("A Derived Distribution Example") work through a function with different formulas on the two sides of zero: $Y = -X$ for $X \le 0$ and $Y = \sqrt{X}$ for $X > 0$, with $X$ standard normal. The event $Y \le y$ (for $y > 0$) is then $-y \le X \le y^2$, giving $F_Y(y) = F_X(y^2) - F_X(-y)$ and $f_Y(y) = 2y\,f_X(y^2) + f_X(-y)$. Exercise 13 asks for the same computation with a uniform $X$.

## 6.10 Functions of two random variables

### The same cookbook, in the plane

For $Z = g(X, Y)$ the method does not change. Lecture 11 says it plainly: problems with functions of several random variables are no harder in principle; the extra work is that the event $\{g(X, Y) \le z\}$ is now a *region of the plane*, and finding its probability means integrating the joint density over that region (or, for uniform densities, measuring its area). As $z$ changes the region changes shape, and the CDF often has different formulas on different ranges of $z$.

> **Worked example 6.18: the ratio of two uniforms**
>
> (Lecture 11.) Let $X$ and $Y$ be independent and uniform on $[0, 1]$, so $(X, Y)$ is uniform on the unit square. Find the density of $Z = Y/X$.
>
> *Range.* $Z \ge 0$, and $Z$ can be arbitrarily large (when $X$ is tiny). So $F_Z(z) = 0$ for $z < 0$.
>
> *The event.* $Y/X \le z$ means $Y \le zX$: the point lies on or below the line through the origin with slope $z$.
>
> *Case $0 \le z \le 1$.* The line leaves the square through the right side, at height $z$. The region below it is the triangle with vertices $(0, 0)$, $(1, 0)$, $(1, z)$, of area $\frac{z}{2}$. So $F_Z(z) = \frac{z}{2}$.
>
> *Case $z > 1$.* The line leaves through the top side, at $x = \frac1z$. The region *above* the line is the triangle with vertices $(0, 0)$, $(0, 1)$, $(\frac1z, 1)$, of area $\frac{1}{2z}$. So $F_Z(z) = 1 - \frac{1}{2z}$.
>
> *Density.* Differentiating: $f_Z(z) = \frac12$ for $0 \le z \le 1$ and $f_Z(z) = \frac{1}{2z^2}$ for $z > 1$. At $z = 1$ both CDF formulas give $\frac12$, so the CDF is continuous, as it must be. A probability: $P(Z \le 2) = 1 - \frac14 = \frac34$.
>
> *The mean is infinite.* $E[Z] = \int_0^1 \frac{z}{2}\,dz + \int_1^\infty \frac{z}{2z^2}\,dz = \frac14 + \frac12\int_1^\infty \frac{dz}{z} = \infty$. The density's tail decays like $1/z^2$, too slowly for $z f_Z(z)$ to be integrable. Lecture 11 adds two remarks. The guess $E[Y/X] = E[Y]/E[X] = 1$ is simply wrong (expectations do not pass through nonlinear functions). The identity $E[Y/X] = E[Y]\,E[1/X]$ is right, because $Y$ and $1/X$ are independent; it is consistent, since $E[1/X] = \int_0^1 \frac{dx}{x} = \infty$ too.

### The difference of two exponentials

Recitation 12 (and its video "The Difference of Two Independent Exponential Random Variables") looks at a date where both people are late, by independent exponential amounts.

> **Worked example 6.19: who waits, and for how long?**
>
> Romeo is late by $X$ and Juliet by $Y$, independent and exponential with the same rate $\lambda$. Find the density of $Z = X - Y$, the time Juliet spends waiting (if $Z > 0$) or Romeo spends waiting (if $Z < 0$). The joint density is $\lambda e^{-\lambda x}\,\lambda e^{-\lambda y}$ for $x, y \ge 0$.
>
> *Method 1: CDF.* For $z \ge 0$, compute the complement $P(Z > z) = P(X > Y + z)$ by fixing $y$ first:
>
> $P(X > Y + z) = \int_0^\infty \lambda e^{-\lambda y}\,P(X > y + z)\,dy = \int_0^\infty \lambda e^{-\lambda y}e^{-\lambda(y + z)}\,dy = e^{-\lambda z}\cdot\frac{\lambda}{2\lambda} = \frac12 e^{-\lambda z}.$
>
> So $F_Z(z) = 1 - \frac12 e^{-\lambda z}$ for $z \ge 0$. For $z < 0$, by symmetry ($X - Y$ and $Y - X$ have the same law, because $X$ and $Y$ are independent and identically distributed), $F_Z(z) = P(Z \le z) = P(-Z \ge -z) = P(Z \ge -z) = \frac12 e^{\lambda z}$. Differentiating both pieces,
>
> $f_Z(z) = \frac{\lambda}{2}e^{-\lambda|z|}, \qquad -\infty < z < \infty .$
>
> *Method 2: total probability.* Condition on $X = x$. Given $X = x$, $Z = x - Y$, which by Theorem 6.4 (with $a = -1$, $b = x$) has density $f_Y(x - z)$. So $f_Z(z) = \int f_X(x)\,f_Y(x - z)\,dx$. The integrand is nonzero only when $x \ge 0$ and $x - z \ge 0$, so $x$ runs from $\max(0, z)$ to $\infty$. For $z \ge 0$: $\int_z^\infty \lambda e^{-\lambda x}\lambda e^{-\lambda(x - z)}\,dx = \lambda^2 e^{\lambda z}\cdot\frac{e^{-2\lambda z}}{2\lambda} = \frac{\lambda}{2}e^{-\lambda z}$. For $z < 0$: $\int_0^\infty \lambda^2 e^{-2\lambda x}e^{\lambda z}\,dx = \frac{\lambda}{2}e^{\lambda z}$. The same answer.
>
> This is the Laplace (two-sided exponential) density of Worked example 6.11. Its two halves mirror each other: Juliet waits with probability $\frac12$, Romeo with probability $\frac12$, and given that someone waits, the wait is again exponential with rate $\lambda$ (memorylessness at work).
>
> *Numbers.* With $\lambda = 0.1$ per minute (mean lateness 10 minutes), the probability that whoever arrives first waits at most 5 minutes is $P(|Z| \le 5) = 2\int_0^5 0.05e^{-0.1z}\,dz = 1 - e^{-0.5} \approx 0.393$.

### Distance between two random points: the ambulance

> **Worked example 6.20: ambulance travel time**
>
> (Adapted from Tutorial 5.) An ambulance patrols a road of length $\ell$ at speed $v$, and at a random moment its position $X$ is uniform on $[0, \ell]$. An accident happens at an independent uniform position $Y$. Making immediate U-turns, the ambulance needs time $T = |X - Y|/v$. Find the CDF and density of $T$.
>
> *The event.* For $0 \le t \le \ell/v$, $T \le t$ means $|X - Y| \le vt$, a diagonal band of half-width $vt$ in the square $[0, \ell]^2$, where the joint density is $\frac{1}{\ell^2}$. The complement consists of two corner triangles with legs $\ell - vt$. So
>
> $F_T(t) = \frac{1}{\ell^2}\Big(\ell^2 - (\ell - vt)^2\Big) = \frac{2vt}{\ell} - \frac{v^2t^2}{\ell^2}, \qquad 0 \le t \le \frac{\ell}{v},$
>
> with $F_T(t) = 0$ for $t < 0$ and $F_T(t) = 1$ for $t > \ell/v$.
>
> *Density.* $f_T(t) = \frac{2v}{\ell} - \frac{2v^2 t}{\ell^2}$ on $[0, \ell/v]$: a ramp *decreasing* to zero, because short distances can occur in many ways and the longest distance only when the two points sit at opposite ends.
>
> *Numbers.* For a 12 km road and $v = 1$ km per minute, $F_T(t) = \frac{t}{6} - \frac{t^2}{144}$ for $0 \le t \le 12$ minutes. So $P(T \le 6) = 1 - \frac{36}{144} = 0.75$, and $E[T] = \int_0^{12} t\big(\frac16 - \frac{t}{72}\big)\,dt = 12 - 8 = 4$ minutes, a third of the longest possible time.

This is the meeting problem of Worked example 6.1 in disguise: there the band was $|X - Y| \le \frac13$ in the unit square, and $1 - (1 - w)^2$ is the same formula with $\ell = 1$, $v = 1$, $t = w$. Problem Set 5 asks for related quantities: the CDF of a difference $W = Y - X$ when the joint density is piecewise constant (its Problem 3), and the density of a casino profit $Z = Y - X$ when $Y$ given $X$ is uniform on $[0, 2X]$ (its Problem 2). Exercises 4 and 14 are of these types.

## 6.11 Sums of independent random variables: convolution

### Why sums deserve their own section

Lecture 11 singles out the case $W = X + Y$ with $X$ and $Y$ independent as "the most interesting example" of a function of two random variables. Total waiting time over two stages, total noise from two sources, the sum of two measurements: sums are everywhere, and in Chapter 10 the central limit theorem will be a statement about sums of many independent terms.

### The discrete warm-up: flip and shift

If $X$ and $Y$ are independent and integer-valued, $W = w$ happens exactly when $X = x$ and $Y = w - x$ for some $x$. These events are disjoint for different $x$, and independence lets us multiply:

$$
p_W(w) = \sum_x P(X = x,\ Y = w - x) = \sum_x p_X(x)\,p_Y(w - x) .
$$

This operation, which takes two PMFs and produces a new PMF, is the **convolution** of $p_X$ and $p_Y$. Lecture 11 describes how to compute it by hand: draw the two PMFs one above the other, flip the PMF of $Y$ about the origin (this gives $p_Y(-x)$), shift the flipped PMF right by $w$ (this gives $p_Y(w - x)$), then multiply the entries that line up and add.

> **Worked example 6.21: a discrete convolution**
>
> Let $X$ be uniform on $\{1, 2, 3\}$ and $Y$ independent with $p_Y(0) = \frac12$, $p_Y(1) = \frac13$, $p_Y(2) = \frac16$. Then $W = X + Y$ ranges over $\{1, \dots, 5\}$. Since $p_X(x) = \frac13$ for each $x$, every term carries a factor $\frac13$:
>
> $p_W(1) = \frac13 p_Y(0) = \frac16$, $\quad p_W(2) = \frac13\big(p_Y(1) + p_Y(0)\big) = \frac{5}{18}$, $\quad p_W(3) = \frac13\big(p_Y(2) + p_Y(1) + p_Y(0)\big) = \frac13$,
>
> $p_W(4) = \frac13\big(p_Y(2) + p_Y(1)\big) = \frac16$, $\quad p_W(5) = \frac13 p_Y(2) = \frac{1}{18}$.
>
> In flip-and-shift terms: for $w = 3$ the flipped PMF of $Y$, shifted by 3, has its masses $\frac16, \frac13, \frac12$ at positions 1, 2, 3, exactly under the three masses of $X$, so all three products contribute. The total is $\frac{3 + 5 + 6 + 3 + 1}{18} = 1$.

### The continuous convolution

For continuous $X$ and $Y$ we expect sums to become integrals, and they do.

> **Theorem 6.6 (convolution formula)**
>
> If $X$ and $Y$ are independent with densities $f_X$ and $f_Y$, then $W = X + Y$ has density $f_W(w) = \displaystyle\int_{-\infty}^{\infty} f_X(x)\,f_Y(w - x)\,dx$.

**Proof.** We follow the conditioning argument outlined on the Lecture 11 slides. Condition on $X = x$. Because $X$ and $Y$ are independent, the conditional law of $Y$ given $X = x$ is just the law of $Y$, so given $X = x$ the variable $W = x + Y$ is $Y$ shifted by the constant $x$. By Theorem 6.4 with $a = 1$, $b = x$, its conditional density is

$$
f_{W \mid X}(w \mid x) = f_Y(w - x) .
$$

By the multiplication rule, $f_{W,X}(w, x) = f_X(x)\,f_{W \mid X}(w \mid x) = f_X(x)\,f_Y(w - x)$. Finally the marginal density of $W$ is obtained by integrating out $x$ (Theorem 6.1), which gives the formula. $\blacksquare$

The integral has the same geometric meaning as the discrete sum. The event $W \approx w$ is a thin band around the line $x + y = w$ in the plane; the integral adds up the joint density $f_X(x)f_Y(w - x)$ along that line. Mechanically: flip $f_Y$, shift it by $w$, multiply pointwise by $f_X$, and take the area under the product.

<!-- visual:i6-3 -->

In the interactive, choose the two densities and drag $w$. The top panel shows $f_X(x)$ and the flipped, shifted density $f_Y(w - x)$; the shaded area under their product is $f_W(w)$, which is plotted as a moving point on the bottom panel. As $w$ sweeps from left to right, the point traces out the whole density of the sum. Try two uniforms of the same width (a triangle appears), two uniforms of different widths (a trapezoid) and two exponentials (a hump starting at zero).

> **Worked example 6.22: two classic convolutions**
>
> *Two uniforms.* Let $X$ and $Y$ be independent and uniform on $[0, 1]$. Then $f_X(x)f_Y(w - x) = 1$ exactly when $0 \le x \le 1$ and $0 \le w - x \le 1$, that is, when $\max(0, w - 1) \le x \le \min(1, w)$. The density of $W$ is the length of this interval: for $0 \le w \le 1$ it is $w - 0 = w$; for $1 \le w \le 2$ it is $1 - (w - 1) = 2 - w$. So $f_W$ is the triangle rising from 0 at $w = 0$ to 1 at $w = 1$ and back to 0 at $w = 2$. The sum of two flat densities is no longer flat: totals near 1 can be made in many ways, totals near 0 or 2 in few.
>
> *Two exponentials.* Let $X$ and $Y$ be independent exponentials with rate $\lambda$. For $w \ge 0$ the integrand is nonzero for $0 \le x \le w$:
>
> $f_W(w) = \int_0^w \lambda e^{-\lambda x}\,\lambda e^{-\lambda(w - x)}\,dx = \lambda^2 e^{-\lambda w}\int_0^w dx = \lambda^2\,w\,e^{-\lambda w}, \qquad w \ge 0 .$
>
> The factors $e^{-\lambda x}$ and $e^{+\lambda x}$ cancel, leaving a constant integrand. Check: $\int_0^\infty \lambda^2 w e^{-\lambda w}\,dw = \lambda^2\cdot\frac{1}{\lambda^2} = 1$, and the mean is $\int_0^\infty \lambda^2 w^2 e^{-\lambda w}\,dw = \frac{2}{\lambda} = E[X] + E[Y]$. Chapter 8 meets this density again as the time of the second arrival in a Poisson process.

### Sums of independent normals are normal

> **Theorem 6.7 (sum of independent normals)**
>
> If $X \sim N(\mu_x, \sigma_x^2)$ and $Y \sim N(\mu_y, \sigma_y^2)$ are independent, then $X + Y \sim N(\mu_x + \mu_y,\ \sigma_x^2 + \sigma_y^2)$.

**Proof.** First let both means be zero. Write $s^2 = \sigma_x^2 + \sigma_y^2$. By Theorem 6.6,

$$
f_W(w) = \frac{1}{2\pi\sigma_x\sigma_y}\int_{-\infty}^{\infty} \exp\left(-\frac{x^2}{2\sigma_x^2} - \frac{(w - x)^2}{2\sigma_y^2}\right) dx .
$$

Lecture 11 leaves the remaining "exercise in integration" to the reader; here it is. Put the exponent over the common denominator $2\sigma_x^2\sigma_y^2$ and expand $(w - x)^2$:

$$
\frac{x^2}{2\sigma_x^2} + \frac{(w - x)^2}{2\sigma_y^2} = \frac{\sigma_y^2 x^2 + \sigma_x^2(w^2 - 2wx + x^2)}{2\sigma_x^2\sigma_y^2} = \frac{s^2 x^2 - 2\sigma_x^2 w x + \sigma_x^2 w^2}{2\sigma_x^2\sigma_y^2} .
$$

Complete the square in $x$. With $c = \sigma_x^2 w/s^2$,

$$
s^2x^2 - 2\sigma_x^2 w x + \sigma_x^2 w^2 = s^2(x - c)^2 - \frac{\sigma_x^4 w^2}{s^2} + \sigma_x^2 w^2 = s^2(x - c)^2 + \frac{\sigma_x^2 w^2(s^2 - \sigma_x^2)}{s^2} = s^2(x - c)^2 + \frac{\sigma_x^2\sigma_y^2 w^2}{s^2},
$$

using $s^2 - \sigma_x^2 = \sigma_y^2$. Dividing by $2\sigma_x^2\sigma_y^2$, the exponent becomes $-\frac{(x - c)^2}{2\tau^2} - \frac{w^2}{2s^2}$ with $\tau^2 = \sigma_x^2\sigma_y^2/s^2$. The second term does not involve $x$ and comes out of the integral. The remaining integral is that of an unnormalised normal density with variance $\tau^2$, which equals $\sqrt{2\pi}\,\tau = \sqrt{2\pi}\,\sigma_x\sigma_y/s$. Therefore

$$
f_W(w) = \frac{1}{2\pi\sigma_x\sigma_y}\cdot\frac{\sqrt{2\pi}\,\sigma_x\sigma_y}{s}\,e^{-w^2/2s^2} = \frac{1}{\sqrt{2\pi}\,s}\,e^{-w^2/2s^2},
$$

the $N(0, s^2)$ density. For general means, $X - \mu_x$ and $Y - \mu_y$ are independent zero-mean normals (Worked example 6.15), so their sum is $N(0, s^2)$, and adding the constant $\mu_x + \mu_y$ shifts it to $N(\mu_x + \mu_y, s^2)$ by Theorem 6.4. $\blacksquare$

*Sanity check.* The mean and variance are no surprise: means always add, and variances add for independent terms. The real content of the theorem is that the *shape* stays normal. Numerically, with $\sigma_x = 3$ and $\sigma_y = 4$, the sum has standard deviation $\sqrt{9 + 16} = 5$, not $3 + 4 = 7$.

### A discrete plus a continuous

Tutorial 6 asks for the density of $Z = X + Y$ when $X$ is discrete with PMF $p_X$, $Y$ is continuous with density $f_Y$, and they are independent. Neither convolution formula applies directly, but the CDF method does. By the total probability theorem over the values of $X$,

$$
F_Z(z) = \sum_x p_X(x)\,P(x + Y \le z \mid X = x) = \sum_x p_X(x)\,F_Y(z - x),
$$

where independence lets us drop the conditioning. Differentiating term by term,

$$
f_Z(z) = \sum_x p_X(x)\,f_Y(z - x) .
$$

The term-by-term differentiation is immediate when $X$ takes finitely many values; the tutorial video notes that for infinitely many values (a geometric $X$, say) it needs a formal justification, which we also skip. As the video observes, the result looks much like the convolution formula: a sum over the discrete variable, with the density of the continuous one inside. It says $Z$ has a *mixture* density: one copy of $f_Y$ placed at each value $x$, weighted by $p_X(x)$. It is exactly the denominator $f_Z(z)$ that appeared in Worked example 6.11.

> **Worked example 6.23: a discrete count plus a uniform jitter**
>
> Let $X \in \{0, 1, 2\}$ with probabilities $\frac14, \frac12, \frac14$ and $Y$ independent and uniform on $[0, 1)$. Then $f_Z(z) = \frac14 f_Y(z) + \frac12 f_Y(z - 1) + \frac14 f_Y(z - 2)$. The three copies of the uniform sit on $[0, 1)$, $[1, 2)$ and $[2, 3)$ and do not overlap, so $f_Z(z) = \frac14$ on $[0, 1)$, $\frac12$ on $[1, 2)$ and $\frac14$ on $[2, 3)$. A histogram of $X$ has been "smeared" into a density. Because the copies do not overlap, seeing $Z$ reveals $X$ completely: $X$ is the integer part of $Z$. If $Y$ were uniform on $[0, 2)$ instead, neighbouring copies would overlap, and on the overlaps Bayes' rule would give genuinely uncertain posteriors.

> **Warning: convolution needs independence**
>
> Every formula in this section used independence, at the step "the conditional law of $Y$ given $X = x$ is the law of $Y$". For dependent $X$ and $Y$ the density of $X + Y$ is still $\int f_{X,Y}(x, w - x)\,dx$ (integrate the joint density along the line $x + y = w$), but it does not factor into a convolution of the marginals. An extreme example: if $Y = -X$, then $X + Y = 0$ always, and $W$ has no density at all.

## 6.12 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) A joint density can take the value 5 at some points. (b) For each fixed $x$ with $f_X(x) > 0$, $\int f_{X \mid Y}(x \mid y)\,dy = 1$ (integrating over $y$, not over $x$). (c) If $(X, Y)$ is uniform on the disc $x^2 + y^2 \le 1$, then $X$ and $Y$ are independent. (d) If $X$ is uniform on $[0, 1]$, then $E[1/X] = 1/E[X] = 2$.
2. **(Computation)** Two friends arrive independently and uniformly between noon and 1 p.m. The first will wait 10 minutes for the second; the second will wait 30 minutes for the first. Find the probability that they meet.
3. **(Computation)** Let $f_{X,Y}(x, y) = a(x + y)$ for $0 \le x \le 1$, $0 \le y \le 1$, and 0 otherwise. (a) Find $a$. (b) Find $f_Y$. (c) Find $f_{X \mid Y}(x \mid y)$ and $E[X \mid Y = \frac12]$. (d) Use the total expectation theorem to find $E[X]$, and check it directly. (e) Are $X$ and $Y$ independent?
4. **(Computation)** (Adapted from Problem Set 6.) Let $f_{X,Y}(x, y) = a x$ for $0 \le y \le x \le 2$, and 0 otherwise. (a) Find $a$. (b) Find $f_Y$. (c) Find $E[1/X \mid Y = 1]$. (d) Find the density of $Z = Y - X$.
5. **(Computation)** (Adapted from Problem Set 5 and Tutorial 6.) $(X, Y)$ is uniform on the parallelogram with vertices $(0, 0)$, $(2, 0)$, $(3, 1)$, $(1, 1)$, that is, $0 \le y \le 1$ and $y \le x \le y + 2$. (a) Are $X$ and $Y$ independent? (b) Find the marginal densities. (c) Find $E[X + Y]$. (d) Find $\operatorname{var}(X + Y)$, using the fact that $X - Y$ is independent of $Y$ (justify this fact).
6. **(Application)** A needle of length 4 cm is dropped on a floor ruled with parallel lines 5 cm apart. (a) Find the probability that it crosses a line. (b) In 1000 drops, 509 crossings are observed. What estimate of $\pi$ does this give?
7. **(Proof)** Suppose $f_{X,Y}(x, y) = g(x)\,h(y)$ for all $x$ and $y$, where $g$ and $h$ are nonnegative functions. (a) Prove that $X$ and $Y$ are independent, and express $f_X$ and $f_Y$ in terms of $g$ and $h$. (b) Prove that the density $8xy$ on $0 \le x \le y \le 1$ (zero elsewhere) cannot be written in this form.
8. **(Computation)** A stick of length 1 is broken at a point $X$ uniform on $[0, 1]$; the *right* piece is then broken at a point $Y$ uniform on $[X, 1]$. (a) Find the joint density of $X$ and $Y$. (b) Find $f_Y$. (c) Find $E[Y]$ in two ways. (d) Find $f_{X \mid Y}(x \mid y)$.
9. **(Application)** (Adapted from Problem Set 5.) A binary symbol, 0 or 1 with equal probability, is transmitted as the level $-3$ or $+3$, and the receiver sees $Y = X + N$ with $N \sim N(0, 4)$ independent of $X$. (a) The receiver decides "1" when $Y \ge 0$ and "0" otherwise. Find the probability of error. (b) The symbol is sent three times with independent noise, each copy is decoded as in (a), and a majority vote decides. Find the probability of error. (c) For a single transmission, find the probability that the symbol 1 was sent, given that $Y = 1$ was received.
10. **(Proof and computation)** (Adapted from Tutorial 5 and Recitation 11.) (a) $Q$ is uniform on $[0, 1]$ and, given $Q = q$, the days on which a machine works are independent with probability $q$ each. Let $B$ be "the machine worked on $m$ of the last $n$ days". Using $\int_0^1 q^k(1 - q)^{n - k}\,dq = \frac{k!\,(n - k)!}{(n + 1)!}$, find $P(B)$ and $f_{Q \mid B}$, and prove that the conditional probability that it works on the next day is $\frac{m + 1}{n + 2}$. (b) Now let $Q$ have density $f_Q(q) = 3q^2$ on $[0, 1]$, and let $X$ be a single Bernoulli trial with success probability $Q$. Find $P(X = 1)$, $f_{Q \mid X}(q \mid 1)$ and $f_{Q \mid X}(q \mid 0)$, and check the total expectation theorem for $E[Q]$.
11. **(Computation)** (Adapted from Problem Set 5.) A minting machine makes coins whose probability of heads $P$ has density $f_P(p) = 1 + \cos(2\pi p)$ on $[0, 1]$. A coin is selected and tossed repeatedly; given $P = p$ the tosses are independent. (a) Find the probability that the first toss is heads. (b) Given heads on the first toss, find the conditional density of $P$. (c) Given heads on the first toss, find the probability of heads on the second.
12. **(Computation)** (a) $X$ is uniform on $[0, 1]$ and $Y = e^X$. Find $f_Y$ and compute $E[Y]$ from it and from the expected value rule. (b) $X$ is exponential with rate $\lambda$ and $Y = \sqrt{X}$. Find $f_Y$, and $P(Y \le 1)$ for $\lambda = 1$.
13. **(Computation)** (Adapted from Recitation 11.) $X$ is uniform on $[-1, 2]$ and $Y = g(X)$, where $g(t) = -t$ for $t \le 0$ and $g(t) = \sqrt{t}$ for $t > 0$. Find the CDF and the density of $Y$, and $P(Y \le \frac12)$.
14. **(Computation)** (Adapted from Problem Set 5.) The amount $X$ (in dollars) that a gambler takes to the casino is uniform on $[10, 30]$. The amount $Y$ he leaves with is, given $X = x$, uniform on $[0, 2x]$. (a) Find the joint density of $X$ and $Y$, with its region. (b) Find the probability that he makes a profit. (c) Find the density of the profit $Z = Y - X$, check that it integrates to 1, and find $E[Z]$.
15. **(Computation)** (a) $X$ is uniform on $[0, 1]$ and $Y$ is independent and uniform on $[0, 2]$. Find the density of $Z = X + Y$ by convolution, and $P(Z \le \frac12)$. (b) (Adapted from Tutorial 6.) Now let $X$ be Bernoulli with $P(X = 1) = \frac13$, independent of $Y$ uniform on $[0, 2)$. Find the density of $Z = X + Y$, and $P(X = 1 \mid Z = z)$ for $z = 0.5$, $1.5$ and $2.5$.
16. **(Proof)** (Generalising Recitation 12.) $X$ and $Y$ are independent exponentials with rates $\lambda$ and $\mu$. (a) Prove that $Z = X - Y$ has density $\frac{\lambda\mu}{\lambda + \mu}e^{-\lambda z}$ for $z \ge 0$ and $\frac{\lambda\mu}{\lambda + \mu}e^{\mu z}$ for $z < 0$. (b) Check that it integrates to 1 and reduces to the Laplace density when $\lambda = \mu$. (c) Find $P(Z > 0)$ and interpret it. (d) Romeo's lateness has mean 10 minutes and Juliet's mean 5 minutes. What is the probability that Juliet has to wait?
17. **(Application)** The contents of a package weigh $X \sim N(500, 9)$ grams and its packaging $Y \sim N(30, 16)$ grams, independently. (a) Find the probability that a full package weighs more than 540 grams. (b) Prove that $D = X - Y$ is normal and find its mean and variance. Find $P(D < 465)$.

### Solutions

> **Solution 6.1**
>
> (a) True. A density is probability per unit area, not probability. The uniform density on the square $[0, \frac12] \times [0, \frac15]$ (area $\frac{1}{10}$) equals 10 everywhere on it; values of 5 are just as possible.
>
> (b) False. The conditional density integrates to 1 over $x$ for fixed $y$; integrating over $y$ for fixed $x$ has no reason to give 1. For the density $8xy$ of Worked example 6.6, $f_{X \mid Y}(x \mid y) = 2x/y^2$ for $x \le y \le 1$, and $\int_x^1 \frac{2x}{y^2}\,dy = 2x\big(\frac1x - 1\big) = 2(1 - x)$, which is not 1 unless $x = \frac12$.
>
> (c) False. The support is a disc, not a rectangle. For example $f_X(0.9) > 0$ and $f_Y(0.9) > 0$, but $(0.9, 0.9)$ lies outside the disc ($0.81 + 0.81 > 1$), so $f_{X,Y}(0.9, 0.9) = 0 \ne f_X(0.9)f_Y(0.9)$.
>
> (d) False. $E[1/X] = \int_0^1 \frac{dx}{x} = \infty$. Expectations do not pass through nonlinear functions.

> **Solution 6.2**
>
> Let $X$ be the arrival time of the first friend and $Y$ that of the second, in hours; $(X, Y)$ is uniform on the unit square. If $X < Y$ the first friend is waiting, so they meet when $Y - X \le \frac16$. If $Y < X$ the second is waiting, so they meet when $X - Y \le \frac12$.
>
> They miss each other in two corner triangles: $Y - X > \frac16$, with legs $1 - \frac16 = \frac56$ and area $\frac12\big(\frac56\big)^2 = \frac{25}{72}$; and $X - Y > \frac12$, with legs $\frac12$ and area $\frac18 = \frac{9}{72}$. So
>
> $P(\text{meet}) = 1 - \frac{25}{72} - \frac{9}{72} = \frac{38}{72} = \frac{19}{36} \approx 0.528 .$

> **Solution 6.3**
>
> (a) $\int_0^1\int_0^1 (x + y)\,dx\,dy = \frac12 + \frac12 = 1$, so $a = 1$.
>
> (b) For $0 \le y \le 1$: $f_Y(y) = \int_0^1 (x + y)\,dx = \frac12 + y$. By symmetry $f_X(x) = x + \frac12$.
>
> (c) $f_{X \mid Y}(x \mid y) = \dfrac{x + y}{y + \frac12}$ for $0 \le x \le 1$. Then $E[X \mid Y = y] = \dfrac{\int_0^1 x(x + y)\,dx}{y + \frac12} = \dfrac{\frac13 + \frac{y}{2}}{y + \frac12}$, and at $y = \frac12$ this is $\frac{1/3 + 1/4}{1} = \frac{7}{12}$.
>
> (d) $E[X] = \int_0^1 E[X \mid Y = y]\,f_Y(y)\,dy = \int_0^1 \big(\frac13 + \frac{y}{2}\big)\,dy = \frac13 + \frac14 = \frac{7}{12}$. Directly: $\int_0^1 x\big(x + \frac12\big)\,dx = \frac13 + \frac14 = \frac{7}{12}$.
>
> (e) No: $f_X(0)\,f_Y(0) = \frac12\cdot\frac12 = \frac14$, but $f_{X,Y}(0, 0) = 0$. (Here the support *is* a square; dependence shows up in the formula instead.)

> **Solution 6.4**
>
> (a) For fixed $x \in [0, 2]$, $y$ runs over $[0, x]$: $\int_0^2 a x \cdot x\,dx = \frac{8a}{3} = 1$, so $a = \frac38$.
>
> (b) For fixed $y \in [0, 2]$, $x$ runs over $[y, 2]$: $f_Y(y) = \int_y^2 \frac38 x\,dx = \frac{3}{16}(4 - y^2)$. Check: $\frac{3}{16}\big(8 - \frac83\big) = \frac{3}{16}\cdot\frac{16}{3} = 1$.
>
> (c) $f_Y(1) = \frac{9}{16}$, so $f_{X \mid Y}(x \mid 1) = \frac{(3/8)x}{9/16} = \frac{2x}{3}$ for $1 \le x \le 2$. Then $E[1/X \mid Y = 1] = \int_1^2 \frac1x\cdot\frac{2x}{3}\,dx = \frac23$.
>
> (d) $Z = Y - X$ lies in $[-2, 0]$. For $-2 \le z \le 0$, $Z \le z$ means $Y \le X + z$, which requires $x \ge -z$:
>
> $F_Z(z) = \int_{-z}^{2}\int_0^{x + z} \frac38 x\,dy\,dx = \frac38\int_{-z}^{2} (x^2 + zx)\,dx = \frac38\Big[\frac{x^3}{3} + \frac{zx^2}{2}\Big]_{-z}^{2} = \frac38\Big(\frac83 + 2z - \frac{z^3}{6}\Big) = 1 + \frac{3z}{4} - \frac{z^3}{16}.$
>
> (The lower limit contributes $-\frac{z^3}{3} + \frac{z^3}{2} = \frac{z^3}{6}$, which is subtracted.) Check: $F_Z(0) = 1$ and $F_Z(-2) = 1 - \frac32 + \frac12 = 0$. Differentiating, $f_Z(z) = \frac34 - \frac{3z^2}{16}$ for $-2 \le z \le 0$, and 0 otherwise.

> **Solution 6.5**
>
> The parallelogram has base 2 and height 1, so area 2 and density $\frac12$.
>
> (a) No: the support is not a rectangle. For instance $f_X(0.1) > 0$ and $f_Y(0.9) > 0$, but $(0.1, 0.9)$ violates $y \le x$, so the joint density is 0 there.
>
> (b) For $0 \le y \le 1$: $f_Y(y) = \int_y^{y + 2}\frac12\,dx = 1$, so $Y$ is uniform on $[0, 1]$. For $X$: if $0 \le x \le 1$, $y$ runs over $[0, x]$, so $f_X(x) = \frac{x}{2}$; if $1 \le x \le 2$, $y$ runs over $[0, 1]$, so $f_X(x) = \frac12$; if $2 \le x \le 3$, $y$ runs over $[x - 2, 1]$, so $f_X(x) = \frac{3 - x}{2}$. Check: $\frac14 + \frac12 + \frac14 = 1$.
>
> (c), (d) Given $Y = y$, $X$ is uniform on $[y, y + 2]$, so $U = X - Y$ is uniform on $[0, 2]$ *whatever $y$ is*. A conditional law that does not depend on $y$ means $U$ is independent of $Y$. Then $X + Y = 2Y + U$, so $E[X + Y] = 2\cdot\frac12 + 1 = 2$ and $\operatorname{var}(X + Y) = 4\operatorname{var}(Y) + \operatorname{var}(U) = 4\cdot\frac{1}{12} + \frac{4}{12} = \frac23$.

> **Solution 6.6**
>
> (a) Since $\ell = 4 \le d = 5$, Worked example 6.9 applies: $P = \frac{2\ell}{\pi d} = \frac{8}{5\pi} \approx 0.509$.
>
> (b) Setting $\frac{509}{1000} \approx \frac{8}{5\pi}$ gives $\pi \approx \frac{8 \cdot 1000}{5 \cdot 509} = \frac{8000}{2545} \approx 3.143$.

> **Solution 6.7**
>
> (a) Let $G = \int g(x)\,dx$ and $H = \int h(y)\,dy$. Normalisation gives $\iint g(x)h(y)\,dx\,dy = GH = 1$, so both are finite and positive. By Theorem 6.1, $f_X(x) = \int g(x)h(y)\,dy = H\,g(x)$ and $f_Y(y) = G\,h(y)$. Hence $f_X(x)f_Y(y) = GH\,g(x)h(y) = f_{X,Y}(x, y)$ for all $x, y$, which is independence. Equivalently, $f_{X \mid Y}(x \mid y) = \frac{g(x)h(y)}{G\,h(y)} = \frac{g(x)}{G} = H g(x) = f_X(x)$.
>
> (b) Suppose $8xy\,\mathbf{1}\{0 \le x \le y \le 1\} = g(x)h(y)$ for all $x, y$. At $(0.6, 0.9)$ the left side is positive, so $g(0.6) > 0$. At $(0.2, 0.3)$ it is positive, so $h(0.3) > 0$. Then $g(0.6)h(0.3) > 0$; but at $(0.6, 0.3)$ the left side is 0, since $0.6 > 0.3$. Contradiction. The indicator of $\{x \le y\}$ couples the variables, however product-like the formula $8xy$ looks.

> **Solution 6.8**
>
> (a) $f_X(x) = 1$ on $[0, 1]$ and $f_{Y \mid X}(y \mid x) = \frac{1}{1 - x}$ on $[x, 1]$, so $f_{X,Y}(x, y) = \frac{1}{1 - x}$ for $0 \le x \le y \le 1$ (with $x < 1$).
>
> (b) For $0 \le y < 1$: $f_Y(y) = \int_0^y \frac{dx}{1 - x} = -\ln(1 - y)$. It increases towards $y = 1$: the second break tends to be far to the right.
>
> (c) By conditioning: $E[Y \mid X = x] = \frac{1 + x}{2}$, so $E[Y] = \frac{1 + E[X]}{2} = \frac34$. Directly, with $u = 1 - y$: $E[Y] = \int_0^1 -y\ln(1 - y)\,dy = \int_0^1 -(1 - u)\ln u\,du = \int_0^1 -\ln u\,du + \int_0^1 u\ln u\,du = 1 - \frac14 = \frac34$.
>
> (d) $f_{X \mid Y}(x \mid y) = \dfrac{1/(1 - x)}{-\ln(1 - y)}$ for $0 \le x \le y$.

> **Solution 6.9**
>
> (a) If 0 is sent (level $-3$), an error occurs when $-3 + N \ge 0$, that is $N \ge 3$. Since $N/2$ is standard normal, $P(N \ge 3) = 1 - \Phi(1.5) \approx 0.0668$. By symmetry the error probability when 1 is sent is the same, so $P(\text{error}) = e \approx 0.0668$.
>
> (b) The three decoded copies are wrong independently, each with probability $e$, and the vote is wrong when at least two are: $3e^2(1 - e) + e^3 \approx 3(0.004463)(0.9332) + 0.000298 \approx 0.0128$. Repetition cuts the error rate by a factor of about 5, at the price of three times the transmissions.
>
> (c) With levels $\pm a$, $(y + a)^2 - (y - a)^2 = 4ay$, so the likelihood ratio is $e^{4ay/2\sigma^2} = e^{2ay/\sigma^2}$. With $a = 3$, $\sigma^2 = 4$, $y = 1$ it is $e^{1.5}$, and with equal priors $P(\text{symbol 1} \mid Y = 1) = \frac{e^{1.5}}{e^{1.5} + 1} = \frac{1}{1 + e^{-1.5}} \approx 0.818$.

> **Solution 6.10**
>
> (a) $P(B \mid Q = q) = \binom{n}{m}q^m(1 - q)^{n - m}$, so by total probability and the identity, $P(B) = \binom{n}{m}\frac{m!\,(n - m)!}{(n + 1)!} = \frac{1}{n + 1}$: with a uniform prior, every count $m$ is equally likely. Bayes' rule gives
>
> $f_{Q \mid B}(q) = \dfrac{\binom{n}{m}q^m(1 - q)^{n - m}}{1/(n + 1)} = \dfrac{(n + 1)!}{m!\,(n - m)!}\,q^m(1 - q)^{n - m}, \qquad 0 \le q \le 1 .$
>
> Given $Q = q$, the next day is independent of the past with success probability $q$, so the conditional probability of success is $\int_0^1 q\,f_{Q \mid B}(q)\,dq = \frac{(n + 1)!}{m!\,(n - m)!}\int_0^1 q^{m + 1}(1 - q)^{n - m}\,dq$. Apply the identity with $n + 1$ in place of $n$ and $k = m + 1$: the integral is $\frac{(m + 1)!\,(n - m)!}{(n + 2)!}$. Therefore the probability is $\frac{(n + 1)!\,(m + 1)!}{m!\,(n + 2)!} = \frac{m + 1}{n + 2}$. For $n = 5$, $m = 4$ this is $\frac57$, as in Worked example 6.12.
>
> (b) $P(X = 1) = \int_0^1 q\cdot 3q^2\,dq = \frac34$. Then $f_{Q \mid X}(q \mid 1) = \frac{3q^2\cdot q}{3/4} = 4q^3$ and $f_{Q \mid X}(q \mid 0) = \frac{3q^2(1 - q)}{1/4} = 12q^2(1 - q)$, both on $[0, 1]$. Posterior means: $\int_0^1 4q^4\,dq = \frac45$ and $\int_0^1 12q^3(1 - q)\,dq = 12\big(\frac14 - \frac15\big) = \frac35$. Total expectation: $\frac34\cdot\frac45 + \frac14\cdot\frac35 = \frac35 + \frac{3}{20} = \frac34 = \int_0^1 q\cdot 3q^2\,dq$.

> **Solution 6.11**
>
> Two integrals are needed. By parts, $\int_0^1 p\sin(2\pi p)\,dp = \Big[-\frac{p\cos(2\pi p)}{2\pi}\Big]_0^1 + \int_0^1\frac{\cos(2\pi p)}{2\pi}\,dp = -\frac{1}{2\pi}$, and $\int_0^1 p\cos(2\pi p)\,dp = \Big[\frac{p\sin(2\pi p)}{2\pi}\Big]_0^1 - \int_0^1 \frac{\sin(2\pi p)}{2\pi}\,dp = 0$. Then $\int_0^1 p^2\cos(2\pi p)\,dp = \Big[\frac{p^2\sin(2\pi p)}{2\pi}\Big]_0^1 - \frac{1}{\pi}\int_0^1 p\sin(2\pi p)\,dp = \frac{1}{2\pi^2}$.
>
> (a) $P(H_1) = \int_0^1 p\,(1 + \cos 2\pi p)\,dp = \frac12 + 0 = \frac12$.
>
> (b) $f_{P \mid H_1}(p) = \frac{p\,(1 + \cos 2\pi p)}{1/2} = 2p\,(1 + \cos 2\pi p)$ on $[0, 1]$.
>
> (c) Given $P = p$ the second toss is heads with probability $p$, independently of the first, so $P(H_2 \mid H_1) = \int_0^1 p\cdot 2p\,(1 + \cos 2\pi p)\,dp = 2\Big(\frac13 + \frac{1}{2\pi^2}\Big) = \frac23 + \frac{1}{\pi^2} \approx 0.768$. One head raises the probability of the next head from 0.5 to about 0.77, because it is evidence of a head-prone coin.

> **Solution 6.12**
>
> (a) $g(x) = e^x$ is increasing from $[0, 1]$ onto $[1, e]$, with $h(y) = \ln y$ and $h'(y) = \frac1y$. Theorem 6.5: $f_Y(y) = 1\cdot\frac1y$ for $1 \le y \le e$. Then $E[Y] = \int_1^e y\cdot\frac1y\,dy = e - 1$, and the expected value rule gives $\int_0^1 e^x\,dx = e - 1$ as well. (Check: $\int_1^e \frac{dy}{y} = 1$.)
>
> (b) $g(x) = \sqrt{x}$ is increasing on $[0, \infty)$ with $h(y) = y^2$, $h'(y) = 2y$. So $f_Y(y) = \lambda e^{-\lambda y^2}\cdot 2y$ for $y \ge 0$. For $\lambda = 1$, $P(Y \le 1) = P(X \le 1) = 1 - e^{-1} \approx 0.632$; from the density, $\int_0^1 2ye^{-y^2}\,dy = 1 - e^{-1}$.

> **Solution 6.13**
>
> The left branch maps $[-1, 0]$ onto $[0, 1]$ and the right branch maps $(0, 2]$ onto $(0, \sqrt2]$, so $Y \in [0, \sqrt2]$. For $y$ in that range, $Y \le y$ means $-y \le X \le 0$ or $0 < X \le y^2$, that is, $-y \le X \le y^2$. With $f_X = \frac13$ on $[-1, 2]$:
>
> For $0 \le y \le 1$, both ends lie inside $[-1, 2]$: $F_Y(y) = \frac{y^2 + y}{3}$. For $1 < y \le \sqrt2$, the left end $-y$ falls below $-1$, so the interval is cut at $-1$: $F_Y(y) = \frac{y^2 + 1}{3}$. Also $F_Y(y) = 0$ for $y < 0$ and 1 for $y > \sqrt2$.
>
> Differentiating: $f_Y(y) = \frac{1 + 2y}{3}$ on $[0, 1]$ and $f_Y(y) = \frac{2y}{3}$ on $(1, \sqrt2]$. The density drops at $y = 1$ from 1 to $\frac23$ because the left branch stops contributing. This matches the recitation's formula $f_Y(y) = 2y\,f_X(y^2) + f_X(-y)$. Checks: $\int_0^1 \frac{1 + 2y}{3}\,dy = \frac23$, $\int_1^{\sqrt2} \frac{2y}{3}\,dy = \frac13$. Finally $P(Y \le \frac12) = \frac{1/4 + 1/2}{3} = \frac14$.

> **Solution 6.14**
>
> (a) $f_X(x) = \frac{1}{20}$ on $[10, 30]$ and $f_{Y \mid X}(y \mid x) = \frac{1}{2x}$ on $[0, 2x]$, so $f_{X,Y}(x, y) = \frac{1}{40x}$ on the region $\{10 \le x \le 30,\ 0 \le y \le 2x\}$.
>
> (b) Given $X = x$, $P(Y > x \mid X = x) = \frac12$ (the midpoint of $[0, 2x]$). By total probability $P(Y > X) = \int \frac12 f_X(x)\,dx = \frac12$.
>
> (c) Given $X = x$, $Z = Y - x$ is uniform on $[-x, x]$, with density $\frac{1}{2x}$. By total probability, $f_Z(z) = \int f_X(x)\,\frac{1}{2x}\,\mathbf{1}\{|z| \le x\}\,dx = \int_{\max(10, |z|)}^{30}\frac{dx}{40x} = \frac{1}{40}\ln\frac{30}{\max(10, |z|)}$ for $|z| \le 30$, and 0 otherwise. So $f_Z(z) = \frac{\ln 3}{40} \approx 0.0275$ for $|z| \le 10$, and $\frac{1}{40}\ln\frac{30}{|z|}$ for $10 < |z| \le 30$.
>
> Normalisation: $\int_{10}^{30}\ln\frac{30}{z}\,dz = \big[z\ln 30 - z\ln z + z\big]_{10}^{30} = 20 - 10\ln 3$, so the total is $\frac{2}{40}\big(10\ln 3 + 20 - 10\ln 3\big) = 1$. The density is symmetric about 0, and $E[Z] = E\big[E[Z \mid X]\big] = E[0] = 0$.

> **Solution 6.15**
>
> (a) $f_X(x)f_Y(z - x) = \frac12$ when $0 \le x \le 1$ and $0 \le z - x \le 2$, that is $\max(0, z - 2) \le x \le \min(1, z)$, and 0 otherwise. So $f_Z(z)$ is $\frac12$ times the length of that interval: $\frac{z}{2}$ on $[0, 1]$, $\frac12$ on $[1, 2]$, $\frac{3 - z}{2}$ on $[2, 3]$. A trapezoid of total area $\frac14 + \frac12 + \frac14 = 1$. Then $P(Z \le \frac12) = \int_0^{1/2}\frac{z}{2}\,dz = \frac{1}{16}$.
>
> (b) By the discrete-plus-continuous formula, $f_Z(z) = \frac23 f_Y(z) + \frac13 f_Y(z - 1)$, with $f_Y = \frac12$ on $[0, 2)$. So $f_Z = \frac13$ on $[0, 1)$, $\frac13 + \frac16 = \frac12$ on $[1, 2)$, and $\frac16$ on $[2, 3)$. By Theorem 6.3, $P(X = 1 \mid Z = z) = \frac{\frac13 f_Y(z - 1)}{f_Z(z)}$: at $z = 0.5$ the numerator is 0, so the answer is 0; at $z = 1.5$ it is $\frac{1/6}{1/2} = \frac13$; at $z = 2.5$ it is $\frac{1/6}{1/6} = 1$. In the overlap the observation is uninformative and the posterior equals the prior.

> **Solution 6.16**
>
> (a) Condition on $Y = y$: given $Y = y$, $Z = X - y$ has density $f_X(z + y)$ (Theorem 6.4 with $a = 1$, $b = -y$, and independence). So $f_Z(z) = \int_0^\infty \mu e^{-\mu y} f_X(z + y)\,dy$, where $f_X(z + y) = \lambda e^{-\lambda(z + y)}$ when $z + y \ge 0$ and 0 otherwise. For $z \ge 0$ every $y \ge 0$ counts: $f_Z(z) = \lambda\mu e^{-\lambda z}\int_0^\infty e^{-(\lambda + \mu)y}\,dy = \frac{\lambda\mu}{\lambda + \mu}e^{-\lambda z}$. For $z < 0$ only $y \ge -z$ counts: $f_Z(z) = \lambda\mu e^{-\lambda z}\int_{-z}^\infty e^{-(\lambda + \mu)y}\,dy = \lambda\mu e^{-\lambda z}\frac{e^{(\lambda + \mu)z}}{\lambda + \mu} = \frac{\lambda\mu}{\lambda + \mu}e^{\mu z}$.
>
> (b) $\int f_Z = \frac{\lambda\mu}{\lambda + \mu}\big(\frac1\lambda + \frac1\mu\big) = \frac{\lambda\mu}{\lambda + \mu}\cdot\frac{\lambda + \mu}{\lambda\mu} = 1$. For $\lambda = \mu$ both pieces become $\frac{\lambda}{2}e^{-\lambda|z|}$.
>
> (c) $P(Z > 0) = \frac{\lambda\mu}{\lambda + \mu}\cdot\frac1\lambda = \frac{\mu}{\lambda + \mu}$. This is the probability that $Y$ is smaller than $X$, the "competing exponentials" result of Chapter 5: the faster rate wins more often.
>
> (d) Rates $\lambda = \frac{1}{10}$ (Romeo) and $\mu = \frac15$ (Juliet) per minute. Juliet waits when Romeo is later, $Z = X - Y > 0$, with probability $\frac{1/5}{1/10 + 1/5} = \frac23$.

> **Solution 6.17**
>
> (a) By Theorem 6.7, $W = X + Y \sim N(530, 9 + 16) = N(530, 25)$, so its standard deviation is 5. $P(W > 540) = 1 - \Phi\big(\frac{540 - 530}{5}\big) = 1 - \Phi(2) \approx 0.0228$.
>
> (b) By Theorem 6.4 with $a = -1$, $b = 0$ (equivalently, Worked example 6.15), $-Y \sim N(-30, 16)$. As a function of $Y$ alone, $-Y$ is independent of $X$. Theorem 6.7 then gives $D = X + (-Y) \sim N(470, 25)$: the variance is $9 + 16$, not $9 - 16$; subtracting an independent quantity adds uncertainty. $P(D < 465) = \Phi\big(\frac{465 - 470}{5}\big) = \Phi(-1) \approx 0.1587$.

## 6.13 Summary

A pair of continuous random variables is described by a joint density, a nonnegative surface of total volume 1 whose volume over a region is the probability of that region. From it everything else follows by integration: marginal densities by integrating out the other variable, conditional densities by slicing and renormalising, expectations of any function by the double-integral expected value rule. When the joint density is constant, probabilities are ratios of areas, and many classic problems (meeting times, broken sticks, Buffon's needle, the ambulance) become exercises in geometry.

Conditioning on a continuous variable is defined through densities because $P(Y = y) = 0$. The multiplication rule $f_{X,Y} = f_X f_{Y \mid X}$ is the usual way joint models are built, and the continuous total probability and total expectation theorems let us average slice by slice. Independence means the joint density factors into its marginals; a support that is not a rectangle rules it out at once.

Bayes' rule has four versions, one for each combination of discrete and continuous unknown and observation, but they are one formula: posterior proportional to prior times likelihood, written with $p$ for discrete and $f$ for continuous variables, normalised by a sum or an integral.

A derived distribution is found by the two-step CDF method: compute $P(g(X) \le y)$ for every $y$, then differentiate. For strictly monotonic $g$ this collapses to $f_Y(y) = f_X(h(y))|h'(y)|$, which shows that probability piles up where $g$ is flat. For non-monotonic $g$, all the branches mapping below $y$ must be collected. For two variables the event $\{g(X, Y) \le z\}$ is a region of the plane whose shape usually depends on $z$. The density of a sum of independent random variables is the convolution of their densities (flip, shift, multiply, integrate), and sums of independent normals are normal.

- Joint density: $P((X, Y) \in S) = \iint_S f_{X,Y}$; probability per unit area; uniform means probability $=$ area ratio.
- Marginal: $f_X(x) = \int f_{X,Y}(x, y)\,dy$. Conditional: $f_{X \mid Y}(x \mid y) = f_{X,Y}(x, y)/f_Y(y)$, a renormalised slice.
- Total expectation: $E[X] = \int E[X \mid Y = y]\,f_Y(y)\,dy$. Independence: $f_{X,Y} = f_X f_Y$.
- Bayes: posterior $\propto$ prior $\times$ likelihood, with $p$ or $f$ according to type.
- Derived distributions: CDF then differentiate; $f_{aX + b}(y) = \frac{1}{|a|}f_X\big(\frac{y - b}{a}\big)$; monotonic $g$: $f_Y = f_X(h)|h'|$; $|X|$: $f_X(y) + f_X(-y)$.
- Convolution: $f_{X + Y}(w) = \int f_X(x) f_Y(w - x)\,dx$ for independent $X, Y$; discrete plus continuous: $\sum_x p_X(x) f_Y(z - x)$.

## Sources

Course: MIT OpenCourseWare, 6.041SC Probabilistic Systems Analysis and Applied Probability, Fall 2013, taught by John Tsitsiklis: [course home page](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/).

- Lecture 9 slides and video transcript, "Multiple Continuous Random Variables": joint densities as probability per unit area, marginals from joints, conditional densities as slices, independence, Buffon's needle, the stick-breaking example (Sections 6.2 to 6.5).
- Lecture 10 slides and video transcripts (Fall 2013 and the Fall 2011 alternate delivery), "Continuous Bayes' Rule; Derived Distributions": the Bayes variations and their examples (radar, noisy current, bit in Gaussian noise, photon counts), the cookbook CDF method, $Y = X^3$, the trip-duration example, linear functions of random variables (Sections 6.6 and 6.7).
- Lecture 11 slides and video transcripts (Fall 2013 and Fall 2011 alternate delivery), "Derived Distributions; Convolution; Covariance and Correlation": the ratio $Y/X$ on the unit square and its infinite mean, the formula for strictly monotonic functions, the discrete and continuous convolution, independent normals and their sum (Sections 6.8, 6.10, 6.11). Covariance and correlation from the same lecture are treated in Chapter 7.
- Problem Set 5 and solutions: Problems 1, 2, 3, 4 (signal classification), 5 and 6 (Exercises 5, 9, 11 and 14 are adapted from these).
- Problem Set 6 and solutions: Problems 1 and 2 (Exercises 4 and 15 are adapted).
- Recitation 11 problems and solutions: the bit in Laplacian noise, the posterior of a random success probability, and the derived distribution of a two-branch function (Worked example 6.11; Exercises 10 and 13 adapted).
- Recitation 12 problems and solutions, Problem 2, and the recitation video "The Difference of Two Independent Exponential Random Variables" (Worked example 6.19; Exercise 16 generalises it).
- Tutorial 5 problems and solutions, whose Problems 2 and 3 are also the subject of the tutorial videos "The Probability Distribution Function (PDF) of |X|" and "Ambulance Travel Time" (Worked examples 6.12, 6.17, 6.20; Exercise 10 adapted).
- Tutorial 6 problems and solutions, Problems 1 and 2, and the tutorial video "The Sum of Discrete and Continuous Random Variables" (Section 6.11; Exercises 5 and 15 adapted).
- Recitation videos "Uniform Probabilities on a Square", "Uniform Probabilities on a Triangle", "Probability that Three Pieces Form a Triangle" and "A Derived Distribution Example" (Worked examples 6.1 to 6.4, 6.6, 6.8 and Section 6.9).
- Readings named on the lecture slides (supplementary, not used directly here): D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability*, 2nd ed., Athena Scientific, 2008, Sections 3.4 to 3.6 and 4.1 to 4.2.

Beyond the course (author additions, marked in the text): estimating $\pi$ from Buffon's needle, inverse transform sampling for exponential random numbers, and the name "chi-square" for the density of the square of a standard normal. All numerical examples and exercises are original or adapted with changed data, and every number is recomputed in the chapter's verification script.
