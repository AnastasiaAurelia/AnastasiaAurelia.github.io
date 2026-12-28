## 10.1 What is the area under a curve?

You know how to find the area of a rectangle: base times height. From rectangles you get right triangles (half a rectangle), then every triangle, and then every polygon, because a polygon can be cut into triangles. But the region under the graph of $y = x^2$ between $x = 0$ and $x = 2$ is not a polygon. One side of it is curved. No finite cutting turns it into triangles. So what does "the area of this region" even *mean*?

In calculus you were probably told that the area is "the integral", and that the integral is computed by finding an antiderivative: $\int_0^2 x^2\,dx = \frac{2^3}{3} - 0 = \frac83$. That is a fine recipe, but it hides two questions that this chapter answers.

1. What number is the integral, before any recipe? We need a definition that does not mention antiderivatives at all.
2. Why does the recipe work? Why should a number defined by cutting a region into thin strips have anything to do with derivatives?

Lecture 20 of 18.100A makes a point about the first question that is worth taking seriously. There is no notion of "the area under the curve" sitting out in the universe, waiting for us to discover a formula for it. The Riemann integral is a *theory*: a rule that assigns a number to a function and an interval. We then *interpret* that number as an area, because it agrees with the areas we already trust (rectangles, triangles, half-discs). The course notes describe Riemann integration as the first rigorous theory of area that agrees with experience, and as the inverse of differentiation, while warning that it is not a complete theory of area; Lebesgue's integral, studied in later courses, goes further.

Here is the plan. Cut the interval into small pieces, build a rectangle on each piece, and add up the rectangle areas. That gives an *approximate* area, called a Riemann sum (Sections 10.2 and 10.3). Then make the pieces smaller and smaller. If the approximate areas settle down to a single number, no matter how we cut and where we measure the heights, that number is the integral (Section 10.4). The hard theorem of this chapter is that for every continuous function on a closed bounded interval, the approximate areas really do settle down (Sections 10.5 to 10.8). After that come the rules the integral obeys (Section 10.9), and then the Fundamental Theorem of Calculus, which answers question 2 (Section 10.10). It also yields the two most-used integration techniques, integration by parts and change of variables (Sections 10.11 and 10.12).

Everything in this chapter rests on the earlier ones. The existence proof uses Cauchy sequences and completeness of $\mathbb{R}$ (Chapter 5), uniform continuity on $[a, b]$ (Theorem 8.10), and the Min–Max and intermediate value theorems (Chapter 8). The Fundamental Theorem uses the Mean Value Theorem (Chapter 9), and the two integration techniques use the product and chain rules (Chapter 9). As in calculus we use the facts $\sin' = \cos$, $\cos' = -\sin$ and $(e^x)' = e^x$ in examples.

## 10.2 Partitions, norms and tags

### Cutting an interval into pieces

Throughout, $a < b$ are real numbers and $[a, b]$ is the closed interval from $a$ to $b$. Following the course, we give a name to the functions we will integrate.

> **Definition 10.1 (the continuous functions on $[a, b]$)**
>
> $C([a, b])$ denotes the set of all continuous functions $f : [a, b] \to \mathbb{R}$.

So "$f \in C([a, b])$" is short for "$f$ is a real-valued function, defined at every point of $[a, b]$, and continuous at every point of $[a, b]$". Why only continuous functions? Lecture 20 explains the choice honestly: a general function has no Riemann integral at all, and the exact description of which functions do have one (roughly, those that are continuous "almost everywhere") needs measure theory, which is beyond the course. Continuous functions are the clean case. Section 10.4 shows a discontinuous function where the whole idea breaks down.

The first step of the plan is to cut $[a, b]$ into finitely many consecutive pieces.

> **Definition 10.2 (partition and norm)**
>
> A **partition** of $[a, b]$ is a finite set $\underline{x} = \{x_0, x_1, \ldots, x_n\}$ of points with $a = x_0 < x_1 < x_2 < \cdots < x_n = b$. The points $x_k$ are the **partition points**, and the intervals $[x_{k-1}, x_k]$ for $k = 1, \ldots, n$ are the **subintervals** of the partition. The **norm** of $\underline{x}$ is the length of the longest subinterval: $\lVert \underline{x} \rVert = \max\{x_1 - x_0,\ x_2 - x_1,\ \ldots,\ x_n - x_{n-1}\}$.

Read the notation slowly. The underline in $\underline{x}$ (the course's notation) reminds you that $\underline{x}$ is a whole *set* of points, not a single number. The subscript $k$ counts the points from left to right; the first is always $a$ and the last is always $b$. The number $n$ is the number of subintervals, which is one less than the number of points. The double bars $\lVert \underline{x} \rVert$ are read "the norm of $x$" and measure how *coarse* the partition is: a partition with small norm has *every* subinterval short. Some books call the norm the *mesh* of the partition.

Two things are worth noticing. First, the inequalities are strict, $x_{k-1} < x_k$, so every subinterval has positive length. Second, the norm is controlled by the *worst* subinterval. A partition of $[0, 1]$ that cuts $[0, \frac12]$ into a million tiny pieces but leaves $[\frac12, 1]$ alone has norm $\frac12$. Small norm means fine *everywhere*.

The most common partition cuts $[a, b]$ into $n$ pieces of equal length $h = \frac{b - a}{n}$:

$$
\underline{x} = \Big\{ a + k\,\frac{b - a}{n} \;:\; k = 0, 1, \ldots, n \Big\}, \qquad \lVert \underline{x} \rVert = \frac{b - a}{n}.
$$

We call it the **uniform partition** with $n$ pieces. Its norm goes to 0 as $n \to \infty$.

### Choosing a sample point in each piece

On each subinterval we will build a rectangle. The width is the length of the subinterval. For the height we need the value of $f$ at *some* point of the subinterval. The course calls the chosen points a tag.

> **Definition 10.3 (tag and tagged partition)**
>
> If $\underline{x} = \{x_0, \ldots, x_n\}$ is a partition of $[a, b]$, a **tag** of $\underline{x}$ is a finite set $\underline{\xi} = \{\xi_1, \ldots, \xi_n\}$ with $a = x_0 \le \xi_1 \le x_1 \le \xi_2 \le x_2 \le \cdots \le x_{n-1} \le \xi_n \le x_n = b$. The pair $(\underline{x}, \underline{\xi})$ is a **tagged partition** of $[a, b]$.

The Greek letter $\xi$ is "xi" (pronounced "ksee" or "zai"). The chain of inequalities says exactly one thing: the $k$-th tag $\xi_k$ lies in the $k$-th subinterval, $x_{k-1} \le \xi_k \le x_k$. There is one tag per subinterval, so a partition with $n$ subintervals has $n$ tags. The inequalities are *not* strict: a tag may sit at an endpoint. Three standard choices are:

- left endpoints, $\xi_k = x_{k-1}$;
- right endpoints, $\xi_k = x_k$;
- midpoints, $\xi_k = \frac{x_{k-1} + x_k}{2}$.

But any choice is allowed, and that freedom is the heart of the definition.

> **Worked example 10.1: a tagged partition, read carefully**
>
> The course's example (Lecture 20) is the interval $[1, 3]$ with $\underline{x} = \{1, \tfrac32, 2, 3\}$ and $\underline{\xi} = \{\tfrac54, \tfrac74, \tfrac52\}$. The subintervals are $[1, \tfrac32]$, $[\tfrac32, 2]$, $[2, 3]$, with lengths $\tfrac12$, $\tfrac12$, $1$. So $n = 3$ and $\lVert \underline{x} \rVert = \max\{\tfrac12, \tfrac12, 1\} = 1$. The tags are the midpoints, and the chain $1 \le \tfrac54 \le \tfrac32 \le \tfrac74 \le 2 \le \tfrac52 \le 3$ holds.
>
> Now a second example on $[0, 2]$: $\underline{x} = \{0, 0.4, 1, 2\}$ with $\underline{\xi} = \{0.4, 0.4, 1.5\}$. Is this a tagged partition? The subintervals are $[0, 0.4]$, $[0.4, 1]$, $[1, 2]$. The chain $0 \le 0.4 \le 0.4 \le 0.4 \le 1 \le 1.5 \le 2$ holds, so yes: the first two tags are both the shared endpoint 0.4, which is allowed (as a set, $\underline{\xi}$ has only two distinct elements, but we keep track of the list $\xi_1 = \xi_2 = 0.4$, $\xi_3 = 1.5$). The norm is $\max\{0.4, 0.6, 1\} = 1$.
>
> By contrast, $\{0.2, 0.3, 1.5\}$ is *not* a tag of this partition: the second tag 0.3 does not lie in the second subinterval $[0.4, 1]$, and the first subinterval would contain two tags.

The fine print about shared endpoints is the only subtle point. When two consecutive tags coincide at a partition point, the course's set notation lists that number once, but what matters is the assignment "tag $k$ belongs to subinterval $k$". We always think of $\underline{\xi}$ as the ordered list $(\xi_1, \ldots, \xi_n)$.

## 10.3 Riemann sums: approximate areas

### The definition

> **Definition 10.4 (Riemann sum)**
>
> Let $f \in C([a, b])$ and let $(\underline{x}, \underline{\xi})$ be a tagged partition of $[a, b]$. The **Riemann sum** of $f$ corresponding to $(\underline{x}, \underline{\xi})$ is the number $\displaystyle S_f(\underline{x}, \underline{\xi}) = \sum_{k=1}^{n} f(\xi_k)\,(x_k - x_{k-1})$.

Each term $f(\xi_k)(x_k - x_{k-1})$ is "height times width" of a rectangle whose base is the $k$-th subinterval and whose height is the value of $f$ at the tag. When $f \ge 0$, the Riemann sum is the total area of $n$ rectangles that roughly follow the graph. That is the interpretation the course gives: an *approximate area*.

When $f$ takes negative values, a term $f(\xi_k)(x_k - x_{k-1})$ is negative: a rectangle hanging below the axis counts negatively. So a Riemann sum, and later the integral, measures *signed* area: area above the axis minus area below. This is not a defect. It is what makes the integral linear (Section 10.9), and it is what physics needs (a velocity that is negative for a while means you moved backwards).

The figure below shows the three standard tag choices for one function and one partition. Look at how the rectangle tops touch the graph: at the left corner, at the right corner, or in the middle. Each choice gives a different total, and none of them is exactly the curved area.

<!-- visual:f10-1 -->

> **Worked example 10.2: three Riemann sums for $x^2$ on $[0, 2]$**
>
> Take $f(x) = x^2$ and the uniform partition of $[0, 2]$ into $n = 4$ pieces: $\underline{x} = \{0, 0.5, 1, 1.5, 2\}$, every subinterval of width $0.5$, so $\lVert \underline{x} \rVert = 0.5$.
>
> Left endpoints, $\underline{\xi} = \{0, 0.5, 1, 1.5\}$: $S = 0.5\,(0^2 + 0.5^2 + 1^2 + 1.5^2) = 0.5\,(0 + 0.25 + 1 + 2.25) = 0.5 \times 3.5 = 1.75$.
>
> Right endpoints, $\underline{\xi} = \{0.5, 1, 1.5, 2\}$: $S = 0.5\,(0.25 + 1 + 2.25 + 4) = 0.5 \times 7.5 = 3.75$.
>
> Midpoints, $\underline{\xi} = \{0.25, 0.75, 1.25, 1.75\}$: $S = 0.5\,(0.0625 + 0.5625 + 1.5625 + 3.0625) = 0.5 \times 5.25 = 2.625$.
>
> Because $x^2$ is increasing on $[0, 2]$, the left sum uses the smallest value on each piece and the right sum the largest, so every Riemann sum for this partition lies between 1.75 and 3.75. The calculus answer $\tfrac83 \approx 2.6667$ is indeed in that range, and the midpoint sum is already within $0.042$ of it. The gap between left and right sums is $3.75 - 1.75 = 2 = (f(2) - f(0)) \times 0.5$: the rectangles telescope. Halving the width would halve that gap.

### Watching the sums settle down

The interactive below lets you change the function, the number of pieces and the tag rule, and watch the Riemann sum. Try $x^2$ on $[0, 2]$ with $n = 4$ and switch between the tag rules: you will reproduce the three numbers of Worked example 10.2. Then raise $n$. All three sums move towards the same number, and the spread between the smallest and largest possible Riemann sum (the readout "spread") shrinks roughly like $1/n$. Finally choose the "random tags" rule and press the re-sample button several times at a fixed large $n$: the sum barely moves. That insensitivity to where the tags are placed is exactly what the existence theorem will promise.

<!-- visual:i10-1 -->

What you see in the interactive is evidence, not proof. A computer can only try finitely many partitions. The next section says precisely what "the sums settle down" must mean, and Sections 10.5 to 10.7 prove that it happens for every continuous function.

## 10.4 What it should mean for the sums to converge

### Why one sequence of partitions is not enough

The natural idea is: take finer and finer partitions and pass to the limit. But "finer and finer" can happen in infinitely many ways, and the tags can be chosen in infinitely many ways. If two sensible procedures gave two different limits, there would be no single number to call the area. So the definition must demand that *every* procedure give the *same* limit.

The course states this with sequences, which lets us reuse everything we know about limits of sequences (Chapters 4 and 5). A *sequence of tagged partitions* is a list $(\underline{x}^{(1)}, \underline{\xi}^{(1)}), (\underline{x}^{(2)}, \underline{\xi}^{(2)}), \ldots$, one tagged partition of $[a, b]$ for each $r \in \mathbb{N}$. The superscript $(r)$ is an index, not a power. Different members may have different numbers of points; we write $n(r)$ for the number of subintervals of $\underline{x}^{(r)}$ when we need it. "The partitions get finer" means $\lVert \underline{x}^{(r)} \rVert \to 0$ as $r \to \infty$: the *longest* subinterval shrinks to nothing.

> **Theorem 10.1 (the Riemann integral of a continuous function)**
>
> Let $f \in C([a, b])$. There is a unique real number, denoted $\int_a^b f(x)\,dx$, with the following property: for every sequence of tagged partitions $(\underline{x}^{(r)}, \underline{\xi}^{(r)})$ of $[a, b]$ with $\lVert \underline{x}^{(r)} \rVert \to 0$, we have $\displaystyle \lim_{r \to \infty} S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) = \int_a^b f(x)\,dx$.

The number $\int_a^b f(x)\,dx$ is the **Riemann integral** of $f$ over $[a, b]$. The symbol $\int$ is a stretched S, for "sum"; $a$ and $b$ are the lower and upper limits of integration; $f(x)\,dx$ recalls the terms $f(\xi_k)(x_k - x_{k-1})$, with "$dx$" standing for the width of an infinitely thin strip. The letter $x$ is a *dummy variable*: $\int_a^b f(x)\,dx$, $\int_a^b f(t)\,dt$ and $\int_a^b f$ all mean the same number, and we will use the short form $\int_a^b f$ (the course's Notation 10 in Lecture 21) whenever no confusion is possible.

The theorem has two halves. **Uniqueness** is the easy one, as Lecture 21 points out: if two numbers $I$ and $J$ both had the property, pick *any* single sequence of tagged partitions with norms going to 0 (the uniform partitions with right-endpoint tags will do). Its Riemann sums would converge to $I$ and to $J$, and a sequence of real numbers has at most one limit, so $I = J$. **Existence** is the real content: we must produce a number that *every* admissible sequence of Riemann sums converges to. That takes the next three sections.

> **Key idea: what Theorem 10.1 buys us**
>
> Once existence is proved, we may compute $\int_a^b f$ with *any one* convenient sequence of tagged partitions whose norms go to 0: uniform partitions, right endpoints, whatever makes the algebra easiest. The theorem guarantees that every other choice would give the same answer. Section 10.8 uses this to evaluate integrals straight from the definition.

### A function for which the idea fails

To see that the theorem says something, look at a function where it is false. Let $D : [0, 1] \to \mathbb{R}$ be the Dirichlet-type function of Chapter 7: $D(x) = 1$ if $x$ is rational and $D(x) = 0$ if $x$ is irrational. It is discontinuous at every point, so it is not in $C([0, 1])$. (Definition 10.4 was stated for $f \in C([a, b])$, but the formula $\sum f(\xi_k)(x_k - x_{k-1})$ makes sense for any function, and we use it that way here.)

Take the uniform partitions $\underline{x}^{(r)} = \{0, \frac1r, \frac2r, \ldots, 1\}$, which have norm $\frac1r \to 0$. With right-endpoint tags $\xi_k = \frac kr$, every tag is rational, so every term is $1 \cdot \frac1r$ and the Riemann sum is $r \cdot \frac1r = 1$ for every $r$. Now keep the same partitions but choose each tag irrational instead. That is possible because every interval of positive length contains an irrational number (density of the irrationals, Chapter 3), for example $\xi_k = \frac{k-1}{r} + \frac{\sqrt2}{2r}$, which lies strictly inside $[\frac{k-1}{r}, \frac kr]$ since $0 < \frac{\sqrt2}{2} < 1$, and is irrational because $\sqrt2$ is. Then every term is 0 and every Riemann sum is 0.

Two admissible sequences of Riemann sums converge to two different limits, 1 and 0. So no number has the property of Theorem 10.1 for $D$: the function has no Riemann integral. The heights of the rectangles never settle down, however thin the rectangles get, because $D$ jumps between 0 and 1 inside every subinterval. Continuity is precisely what rules this out: on a short subinterval, a continuous function on $[a, b]$ cannot vary much, *and the same "short" works everywhere at once*. The next section turns that sentence into a number.

## 10.5 The modulus of continuity

### Measuring how much a function can change over short distances

To prove that Riemann sums converge, we must compare two Riemann sums and show they are close. Two sums differ because they use different heights $f(\xi_k)$ and $f(\xi'_j)$ for tags that are close together. So the question becomes: *if two points are within distance $\eta$ of each other, how different can the values of $f$ be?* Lecture 21 packages the answer into a single function of $\eta$.

> **Definition 10.5 (modulus of continuity)**
>
> For $f \in C([a, b])$ and $\eta > 0$, the **modulus of continuity** of $f$ at scale $\eta$ is $\omega_f(\eta) = \sup\{\, \lvert f(x) - f(y) \rvert \;:\; x, y \in [a, b],\ \lvert x - y \rvert \le \eta \,\}$.

The letter $\omega$ is "omega". In words: look at *all* pairs of points of $[a, b]$ that are at most $\eta$ apart, measure how far apart their function values are, and take the least upper bound of those measurements. So $\omega_f(\eta)$ is the worst-case change of $f$ over distance $\eta$, anywhere in the interval.

Is the supremum a real number? The set is nonempty (take $x = y$, which gives 0). It is bounded above: by Theorem 8.1 a continuous function on $[a, b]$ is bounded, say $\lvert f(x) \rvert \le B$ for all $x$, and then $\lvert f(x) - f(y) \rvert \le \lvert f(x) \rvert + \lvert f(y) \rvert \le 2B$. By the least upper bound property (Chapter 2) the supremum exists, and $0 \le \omega_f(\eta) \le 2B$.

Two facts follow straight from the definition, and we use them constantly.

1. **The basic inequality.** For all $x, y \in [a, b]$ with $\lvert x - y \rvert \le \eta$, $\lvert f(x) - f(y) \rvert \le \omega_f(\eta)$. (The left side is an element of the set whose supremum is $\omega_f(\eta)$.) In particular $\lvert f(x) - f(y) \rvert \le \omega_f(\lvert x - y \rvert)$ whenever $x \ne y$.
2. **Monotonicity.** If $0 < \eta_1 \le \eta_2$ then $\omega_f(\eta_1) \le \omega_f(\eta_2)$: a pair at distance at most $\eta_1$ is also at distance at most $\eta_2$, so the supremum is taken over a larger set (Exercise 10.7).

The first example in Lecture 21 is an affine function $f(x) = \alpha x + \beta$. Then $\lvert f(x) - f(y) \rvert = \lvert \alpha \rvert\,\lvert x - y \rvert \le \lvert \alpha \rvert \eta$ whenever $\lvert x - y \rvert \le \eta$, so $\lvert \alpha \rvert \eta$ is an upper bound; and it is reached by any pair with $\lvert x - y \rvert = \eta$ (such a pair exists in $[a, b]$ as long as $\eta \le b - a$). Hence $\omega_f(\eta) = \lvert \alpha \rvert \eta$ for $0 < \eta \le b - a$. For a straight line the worst-case change is the slope times the distance, the same everywhere.

> **Worked example 10.3: the modulus of continuity of $x^2$ on $[0, 2]$**
>
> Let $f(x) = x^2$ on $[0, 2]$ and $0 < \eta \le 2$. Take $x, y \in [0, 2]$ with $\lvert x - y \rvert \le \eta$, and name them so that $x \le y$. Then $\lvert f(y) - f(x) \rvert = y^2 - x^2$, and we want the largest possible value.
>
> For a fixed $y$, the difference is largest when $x$ is as small as allowed, which is $x = \max\{0, y - \eta\}$. If $y \ge \eta$ this gives $y^2 - (y - \eta)^2 = 2y\eta - \eta^2 \le 2 \cdot 2 \cdot \eta - \eta^2 = 4\eta - \eta^2$, using $y \le 2$. If $y < \eta$ it gives $y^2 < \eta^2$, and $\eta^2 \le 4\eta - \eta^2$ because $2\eta^2 \le 4\eta$ for $\eta \le 2$. So $4\eta - \eta^2$ is an upper bound, and it is attained at $y = 2$, $x = 2 - \eta$. Hence $\omega_f(\eta) = 4\eta - \eta^2$ for $0 < \eta \le 2$, and $\omega_f(\eta) = 4$ (the full range $f(2) - f(0)$) for $\eta \ge 2$.
>
> Numbers: $\omega_f(1) = 3$, $\omega_f(0.5) = 1.75$, $\omega_f(0.1) = 0.39$. The worst place is the right end, where the graph is steepest (slope 4), and indeed $\omega_f(\eta) \le 4\eta$ for every $\eta > 0$. As $\eta \to 0$, $\omega_f(\eta) \to 0$.

### Theorem I: the modulus of continuity goes to zero

The last line of the worked example is the property we need for every continuous function. The course numbers the three supporting results of Lecture 21 as Theorems I, II and III; we keep those names alongside our chapter numbering.

> **Theorem 10.2 (Theorem I)**
>
> For every $f \in C([a, b])$, $\lim_{\eta \to 0^+} \omega_f(\eta) = 0$. That is: for every $\varepsilon > 0$ there is a $\delta > 0$ such that $\omega_f(\eta) < \varepsilon$ for all $0 < \eta < \delta$.

**Proof.** Let $\varepsilon > 0$. Because $f$ is continuous on the closed bounded interval $[a, b]$, it is *uniformly* continuous there (Theorem 8.10). So there is a $\delta_0 > 0$ such that for all $x, y \in [a, b]$,

$$
\lvert x - y \rvert < \delta_0 \quad\Longrightarrow\quad \lvert f(x) - f(y) \rvert < \frac{\varepsilon}{2}.
$$

Choose $\delta = \delta_0$ and let $0 < \eta < \delta$. If $x, y \in [a, b]$ satisfy $\lvert x - y \rvert \le \eta$, then $\lvert x - y \rvert \le \eta < \delta_0$, so $\lvert f(x) - f(y) \rvert < \frac{\varepsilon}{2}$. Thus $\frac{\varepsilon}{2}$ is an upper bound for the set in Definition 10.5, and the least upper bound is no larger: $\omega_f(\eta) \le \frac{\varepsilon}{2} < \varepsilon$. $\blacksquare$

Why the detour through $\frac{\varepsilon}{2}$? Every value in the set is *strictly* less than $\frac{\varepsilon}{2}$, but a supremum of numbers that are strictly less than something can *equal* it. Aiming for $\frac{\varepsilon}{2}$ leaves room so that the strict inequality $\omega_f(\eta) < \varepsilon$ survives.

Theorem I is really a restatement of uniform continuity. Uniform continuity says: one $\delta$ makes $\lvert f(x) - f(y) \rvert$ small for *all* pairs closer than $\delta$. The modulus of continuity records the worst pair at each scale, and Theorem I says the worst case tends to 0. As the transcript of Lecture 21 puts it, the modulus of continuity is what controls how close $f(x)$ and $f(y)$ are.

The figure below makes this concrete for $f(x) = \sqrt x$ on $[0, 1]$, where $\omega_f(\eta) = \sqrt\eta$ for $0 < \eta \le 1$ (this is the inequality $\lvert \sqrt x - \sqrt c \rvert \le \sqrt{\lvert x - c \rvert}$ of Worked example 8.10, with equality at $c = 0$, $x = \eta$). In the left panel, a window of width $\eta = 0.25$ placed at the left end catches a rise of $0.5$, while the same window at $x = 0.5$ catches a rise of only about $0.159$. The modulus of continuity is the *worst* window. In the right panel, the three curves $\omega(\eta)$ all go to 0 as $\eta \to 0$; the curve for $\sqrt x$ does so most slowly, with a vertical tangent at $\eta = 0$.

<!-- visual:f10-2 -->

### When the interval is not closed and bounded

The proof used uniform continuity, which needs a closed bounded interval. Without it, Theorem I fails, and the existence proof would collapse. Two examples from Chapter 8 show how.

- On $(0, 1]$, $f(x) = \frac1x$ is continuous, but the set $\{\lvert \frac1x - \frac1y \rvert : \lvert x - y \rvert \le \eta\}$ is unbounded for every $\eta > 0$ (take $y = \eta$ and $x$ close to 0), so $\omega_f(\eta)$ is not even a real number.
- On $(0, 1]$, $f(x) = \sin\frac1x$ is continuous and bounded, but it takes the values $1$ and $-1$ at points $\frac{1}{\pi/2 + 2\pi m}$ and $\frac{1}{3\pi/2 + 2\pi m}$ that are as close as we like for large $m$, so $\omega_f(\eta) = 2$ for every $\eta > 0$. It does not go to 0.

## 10.6 Refinements: Theorems II and III

### Adding points to a partition

> **Definition 10.6 (refinement)**
>
> If $\underline{x}$ and $\underline{x}'$ are partitions of $[a, b]$ with $\underline{x} \subset \underline{x}'$, we say $\underline{x}'$ is a **refinement** of $\underline{x}$. For tagged partitions $(\underline{x}, \underline{\xi})$ and $(\underline{x}', \underline{\xi}')$ we use the same word when $\underline{x} \subset \underline{x}'$; the tags themselves need not be related.

A refinement is obtained by *adding* partition points (the course's Remark 8). Every old subinterval $[x_{k-1}, x_k]$ is cut into one or more new subintervals, and its endpoints remain partition points. A refinement never has larger norm: $\lVert \underline{x}' \rVert \le \lVert \underline{x} \rVert$, because each new subinterval sits inside an old one.

Any two partitions $\underline{x}$ and $\underline{x}'$ have a **common refinement**, namely their union $\underline{x}'' = \underline{x} \cup \underline{x}'$. It is a finite set, it contains $a$ and $b$, and listing its elements in increasing order (each distinct number once) gives a partition that contains both. This simple fact is what lets us compare *any* two Riemann sums.

### Theorem II: refining changes a Riemann sum by a controlled amount

> **Theorem 10.3 (Theorem II)**
>
> Let $f \in C([a, b])$, and let $(\underline{x}, \underline{\xi})$ and $(\underline{x}', \underline{\xi}')$ be tagged partitions of $[a, b]$ with $\underline{x} \subset \underline{x}'$. Then $\lvert S_f(\underline{x}, \underline{\xi}) - S_f(\underline{x}', \underline{\xi}') \rvert \le \omega_f(\lVert \underline{x} \rVert)\,(b - a)$.

Notice which norm appears: the norm of the *coarser* partition $\underline{x}$. The tags are arbitrary on both sides.

**Proof.** Write $\underline{x} = \{x_0, \ldots, x_n\}$ and $\underline{x}' = \{x'_0, \ldots, x'_N\}$. The idea is to compare the two sums one coarse subinterval at a time.

*Step 1: split the fine sum into blocks.* Fix $k \in \{1, \ldots, n\}$. Both endpoints $x_{k-1}$ and $x_k$ belong to $\underline{x}'$, because $\underline{x} \subset \underline{x}'$. So there are indices $\ell < m$ with $x'_\ell = x_{k-1}$ and $x'_m = x_k$, and the coarse subinterval $[x_{k-1}, x_k]$ is exactly the union of the fine subintervals $[x'_{j-1}, x'_j]$ for $j = \ell + 1, \ldots, m$. Every fine subinterval lies in exactly one coarse one, so the fine Riemann sum is the sum over $k$ of the block sums

$$
B_k = \sum_{j = \ell + 1}^{m} f(\xi'_j)\,(x'_j - x'_{j-1}).
$$

(The indices $\ell$ and $m$ depend on $k$; we suppress that in the notation.)

*Step 2: write the coarse term the same way.* The fine widths inside block $k$ add up to the coarse width, because the sum telescopes:

$$
\sum_{j = \ell + 1}^{m} (x'_j - x'_{j-1}) = (x'_{\ell+1} - x'_\ell) + (x'_{\ell+2} - x'_{\ell+1}) + \cdots + (x'_m - x'_{m-1}) = x'_m - x'_\ell = x_k - x_{k-1}.
$$

Multiplying by the constant $f(\xi_k)$:

$$
f(\xi_k)\,(x_k - x_{k-1}) = \sum_{j = \ell + 1}^{m} f(\xi_k)\,(x'_j - x'_{j-1}).
$$

*Step 3: compare term by term.* Subtracting the block sum,

$$
f(\xi_k)\,(x_k - x_{k-1}) - B_k = \sum_{j = \ell + 1}^{m} \big(f(\xi_k) - f(\xi'_j)\big)(x'_j - x'_{j-1}).
$$

For each $j$ in the block, both $\xi_k$ and $\xi'_j$ lie in the coarse subinterval $[x_{k-1}, x_k]$, so $\lvert \xi_k - \xi'_j \rvert \le x_k - x_{k-1} \le \lVert \underline{x} \rVert$. By the basic inequality, $\lvert f(\xi_k) - f(\xi'_j) \rvert \le \omega_f(\lVert \underline{x} \rVert)$. The widths $x'_j - x'_{j-1}$ are positive, so the triangle inequality gives

$$
\Big\lvert f(\xi_k)\,(x_k - x_{k-1}) - B_k \Big\rvert \le \sum_{j = \ell + 1}^{m} \omega_f(\lVert \underline{x} \rVert)\,(x'_j - x'_{j-1}) = \omega_f(\lVert \underline{x} \rVert)\,(x_k - x_{k-1}),
$$

using the telescoping sum of Step 2 once more.

*Step 4: add up the blocks.* Since $S_f(\underline{x}', \underline{\xi}') = \sum_{k=1}^n B_k$,

$$
\begin{aligned}
\big\lvert S_f(\underline{x}, \underline{\xi}) - S_f(\underline{x}', \underline{\xi}') \big\rvert
&= \Big\lvert \sum_{k=1}^{n} \big( f(\xi_k)(x_k - x_{k-1}) - B_k \big) \Big\rvert
\le \sum_{k=1}^{n} \big\lvert f(\xi_k)(x_k - x_{k-1}) - B_k \big\rvert \\
&\le \omega_f(\lVert \underline{x} \rVert) \sum_{k=1}^{n} (x_k - x_{k-1}) = \omega_f(\lVert \underline{x} \rVert)\,(b - a),
\end{aligned}
$$

where the last sum telescopes to $x_n - x_0 = b - a$. $\blacksquare$

The proof has a clear picture, shown in the figure below. One coarse rectangle is replaced by several thin ones. All their heights are values of $f$ at points of the same coarse subinterval, so each height differs from the coarse height by at most $\omega_f(\lVert \underline{x} \rVert)$. The total discrepancy is therefore at most $\omega_f(\lVert \underline{x} \rVert)$ times the total width $b - a$.

<!-- visual:f10-3 -->

> **Worked example 10.4: checking Theorem II with numbers**
>
> Let $f(x) = x^2$ on $[0, 2]$. Coarse: $\underline{x} = \{0, 1, 2\}$ with right-endpoint tags $\{1, 2\}$, so $S_f(\underline{x}, \underline{\xi}) = 1^2 \cdot 1 + 2^2 \cdot 1 = 5$ and $\lVert \underline{x} \rVert = 1$. Fine: $\underline{x}' = \{0, 0.5, 1, 1.5, 2\}$ (a refinement) with midpoint tags, so $S_f(\underline{x}', \underline{\xi}') = 2.625$ (Worked example 10.2).
>
> Block by block: on $[0, 1]$ the coarse term is $1$, the fine terms are $0.5(0.0625 + 0.5625) = 0.3125$, difference $0.6875$. On $[1, 2]$ the coarse term is $4$, the fine terms are $0.5(1.5625 + 3.0625) = 2.3125$, difference $1.6875$. Total difference $0.6875 + 1.6875 = 2.375$.
>
> Theorem II promises at most $\omega_f(1)\,(2 - 0) = 3 \times 2 = 6$ overall, and $\omega_f(1) \times 1 = 3$ per block. Both blocks respect the bound, and so does the total: $2.375 \le 6$. The bound is far from tight here because it assumes the worst variation ($\omega_f(1) = 3$, the variation on $[1, 2]$) in every block.

### Theorem III: any two Riemann sums

> **Theorem 10.4 (Theorem III)**
>
> Let $f \in C([a, b])$. For any two tagged partitions $(\underline{x}, \underline{\xi})$ and $(\underline{x}', \underline{\xi}')$ of $[a, b]$, $\lvert S_f(\underline{x}, \underline{\xi}) - S_f(\underline{x}', \underline{\xi}') \rvert \le \big(\omega_f(\lVert \underline{x} \rVert) + \omega_f(\lVert \underline{x}' \rVert)\big)(b - a)$.

**Proof.** Let $\underline{x}'' = \underline{x} \cup \underline{x}'$ be the common refinement and let $\underline{\xi}''$ be any tag of it (the midpoints, say). By the triangle inequality, then Theorem II applied twice (once with $\underline{x} \subset \underline{x}''$, once with $\underline{x}' \subset \underline{x}''$),

$$
\begin{aligned}
\lvert S_f(\underline{x}, \underline{\xi}) - S_f(\underline{x}', \underline{\xi}') \rvert
&\le \lvert S_f(\underline{x}, \underline{\xi}) - S_f(\underline{x}'', \underline{\xi}'') \rvert + \lvert S_f(\underline{x}'', \underline{\xi}'') - S_f(\underline{x}', \underline{\xi}') \rvert \\
&\le \omega_f(\lVert \underline{x} \rVert)(b - a) + \omega_f(\lVert \underline{x}' \rVert)(b - a). \qquad \blacksquare
\end{aligned}
$$

A remark on the written notes: in the first line of this proof the printed Lecture 21 notes have a minus sign between the two absolute values where the triangle inequality gives a plus. The second line (and the theorem) are correct as printed; the plus sign above is what the argument needs.

Theorem III is the whole existence proof in miniature. Its right side involves *only the norms*, not the tags and not how the points are arranged. If both norms are small, Theorem I makes both $\omega$ terms small, so the two Riemann sums are close, *whatever* the tags are. Riemann sums of fine partitions all crowd together. Completeness of $\mathbb{R}$ then supplies a number for them to crowd around.

## 10.7 Proof that the integral exists

We now prove the existence half of Theorem 10.1, following Lecture 21. Uniqueness was settled in Section 10.4.

**Proof of Theorem 10.1 (existence).** Fix one sequence of tagged partitions $(\underline{y}^{(r)}, \underline{\zeta}^{(r)})$ of $[a, b]$ with $\lVert \underline{y}^{(r)} \rVert \to 0$; for example, uniform partitions with $r$ pieces and right-endpoint tags. ($\zeta$ is "zeta".)

*Claim 1: the Riemann sums $S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)})$ form a Cauchy sequence.* Let $\varepsilon > 0$. By Theorem I there is a $\delta > 0$ with

$$
\omega_f(\eta) < \frac{\varepsilon}{2(b - a)} \qquad\text{for all } 0 < \eta < \delta.
$$

Since $\lVert \underline{y}^{(r)} \rVert \to 0$, there is an $M \in \mathbb{N}$ with $\lVert \underline{y}^{(r)} \rVert < \delta$ for all $r \ge M$. Then for $r, s \ge M$, Theorem III gives

$$
\big\lvert S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)}) - S_f(\underline{y}^{(s)}, \underline{\zeta}^{(s)}) \big\rvert \le \big(\omega_f(\lVert \underline{y}^{(r)} \rVert) + \omega_f(\lVert \underline{y}^{(s)} \rVert)\big)(b - a) < \Big(\frac{\varepsilon}{2(b - a)} + \frac{\varepsilon}{2(b - a)}\Big)(b - a) = \varepsilon .
$$

That is the definition of a Cauchy sequence. Every Cauchy sequence of real numbers converges (completeness, Chapter 5), so the limit

$$
L = \lim_{r \to \infty} S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)})
$$

exists. This $L$ is our candidate for $\int_a^b f$.

*Claim 2: every admissible sequence of Riemann sums converges to $L$.* Let $(\underline{x}^{(r)}, \underline{\xi}^{(r)})$ be any sequence of tagged partitions with $\lVert \underline{x}^{(r)} \rVert \to 0$. By the triangle inequality and Theorem III,

$$
\begin{aligned}
\big\lvert S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) - L \big\rvert
&\le \big\lvert S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) - S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)}) \big\rvert + \big\lvert S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)}) - L \big\rvert \\
&\le \big(\omega_f(\lVert \underline{x}^{(r)} \rVert) + \omega_f(\lVert \underline{y}^{(r)} \rVert)\big)(b - a) + \big\lvert S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)}) - L \big\rvert .
\end{aligned}
$$

Each term on the right tends to 0 as $r \to \infty$. The last one does by the definition of $L$. For the first two: given $\varepsilon > 0$, Theorem I gives a $\delta$, and once $\lVert \underline{x}^{(r)} \rVert < \delta$ (true for all large $r$) we have $\omega_f(\lVert \underline{x}^{(r)} \rVert) < \varepsilon$; so $\omega_f(\lVert \underline{x}^{(r)} \rVert) \to 0$, and likewise for $\underline{y}^{(r)}$. By the squeeze theorem, $\lvert S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) - L \rvert \to 0$. So the number $L$ has the property required in Theorem 10.1. $\blacksquare$

Look at where each hypothesis was used. Continuity on the *closed bounded* interval gave uniform continuity, hence Theorem I. Theorem III, built from refinements, turned "small norms" into "close sums". And *completeness* of $\mathbb{R}$ produced the limit. Over the rational numbers the same Cauchy sequence could fail to have a limit, and the integral of a perfectly nice function could fail to exist. Lecture 20 remarks that, in the same spirit, some treatments build Lebesgue integration as a completion of Riemann integration, much as $\mathbb{R}$ completes $\mathbb{Q}$.

### A bonus: how accurate is a single Riemann sum?

The existence proof hides a practical error estimate. It is not stated separately in the course notes, but it follows from Theorem III in two lines.

> **Corollary 10.5 (error bound for one Riemann sum)**
>
> For $f \in C([a, b])$ and every tagged partition $(\underline{x}, \underline{\xi})$ of $[a, b]$, $\displaystyle \Big\lvert S_f(\underline{x}, \underline{\xi}) - \int_a^b f \Big\rvert \le \omega_f(\lVert \underline{x} \rVert)\,(b - a)$.

**Proof.** Take any sequence $(\underline{y}^{(r)}, \underline{\zeta}^{(r)})$ with $\lVert \underline{y}^{(r)} \rVert \to 0$. By Theorem III, for every $r$,

$$
\big\lvert S_f(\underline{x}, \underline{\xi}) - S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)}) \big\rvert \le \big(\omega_f(\lVert \underline{x} \rVert) + \omega_f(\lVert \underline{y}^{(r)} \rVert)\big)(b - a).
$$

As $r \to \infty$, $S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)}) \to \int_a^b f$ (Theorem 10.1) and $\omega_f(\lVert \underline{y}^{(r)} \rVert) \to 0$ (Theorem I, as in Claim 2). The absolute value is continuous and non-strict inequalities survive limits (Chapter 4), so $\lvert S_f(\underline{x}, \underline{\xi}) - \int_a^b f \rvert \le \omega_f(\lVert \underline{x} \rVert)(b - a)$. $\blacksquare$

> **Worked example 10.5: how fine is fine enough?**
>
> How small must the norm be to guarantee that *every* Riemann sum of $x^2$ on $[0, 2]$ is within $0.01$ of $\int_0^2 x^2\,dx$, whatever the tags?
>
> By Worked example 10.3, $\omega_f(\eta) \le 4\eta$. By Corollary 10.5 the error is at most $\omega_f(\lVert \underline{x} \rVert) \cdot 2 \le 8\lVert \underline{x} \rVert$, so it suffices that $8 \lVert \underline{x} \rVert < 0.01$, that is $\lVert \underline{x} \rVert < \frac{1}{800} = 0.00125$. For uniform partitions, $\frac2n < \frac{1}{800}$ means $n > 1600$; so $n = 1601$ pieces are guaranteed to work.
>
> Sanity check: for the right-endpoint sum with $n = 1601$, the actual error is about $0.0025$ (Section 10.8 gives the exact formula $\frac{4}{n} + \frac{4}{3n^2}$). That is well within $0.01$. The guarantee is conservative, as worst-case bounds usually are, but it holds for *every* choice of tags, including the worst ones.

### Another road to the same integral

Lebl's *Basic Analysis*, the course's supplementary text, defines the integral differently (Section 5.1). For a bounded function and a partition, it takes the *lower sum* (using the infimum of $f$ on each subinterval) and the *upper sum* (using the supremum), and calls $f$ integrable when the largest lower sum and the smallest upper sum agree; these are the Darboux integrals. For a continuous $f$, the infimum and supremum on each subinterval are values of $f$ (Min–Max theorem), so lower and upper sums are themselves Riemann sums, and every Riemann sum lies between them. With Corollary 10.5 one can check that both approaches give the same number for every continuous function. The Darboux approach integrates more functions (for instance, bounded functions with finitely many jumps, Lebl's Theorem 5.2.9); the course's approach via the modulus of continuity is quicker for continuous functions and gives the error bound for free.

## 10.8 Computing integrals straight from the definition

Theorem 10.1 says we may compute $\int_a^b f$ with any single sequence of tagged partitions whose norms go to 0. Here is that idea in action, before the Fundamental Theorem makes it unnecessary.

**Constants.** If $f(x) = c$ for all $x$, then every Riemann sum is $\sum_k c\,(x_k - x_{k-1}) = c\,(b - a)$, by the telescoping sum. A constant sequence converges to its constant value, so $\int_a^b c\,dx = c\,(b - a)$. In particular

$$
\int_a^b 1\,dx = b - a ,
$$

which Lecture 22 uses as the first computed integral: the area of a rectangle of height 1 is its width. The theory agrees with experience.

> **Worked example 10.6: $\int_0^b x^2\,dx$ without antiderivatives**
>
> Let $b > 0$, $f(x) = x^2$, and use the uniform partition of $[0, b]$ into $r$ pieces with right-endpoint tags: $x_k = \xi_k = \frac{kb}{r}$, all widths $\frac br$, norm $\frac br \to 0$. Then
>
> $\displaystyle S_r = \sum_{k=1}^{r} \Big(\frac{kb}{r}\Big)^2 \frac{b}{r} = \frac{b^3}{r^3} \sum_{k=1}^{r} k^2 = \frac{b^3}{r^3} \cdot \frac{r(r+1)(2r+1)}{6} = \frac{b^3}{6}\Big(1 + \frac1r\Big)\Big(2 + \frac1r\Big)$.
>
> The sum of squares formula $\sum_{k=1}^r k^2 = \frac{r(r+1)(2r+1)}{6}$ is proved by induction (Chapter 1): it holds for $r = 1$ ($1 = \frac{1 \cdot 2 \cdot 3}{6}$), and adding $(r+1)^2$ to $\frac{r(r+1)(2r+1)}{6}$ gives $\frac{(r+1)(2r^2 + 7r + 6)}{6} = \frac{(r+1)(r+2)(2r+3)}{6}$, the formula for $r + 1$.
>
> As $r \to \infty$, $\frac1r \to 0$, so by the limit laws $S_r \to \frac{b^3}{6} \cdot 1 \cdot 2 = \frac{b^3}{3}$. By Theorem 10.1, $\int_0^b x^2\,dx = \frac{b^3}{3}$.
>
> Sanity check: for $b = 2$ and $r = 4$ the formula gives $\frac{8}{6} \cdot \frac54 \cdot \frac94 = \frac{360}{96} = 3.75$, the right-endpoint sum of Worked example 10.2. The limit is $\frac83$. In general $S_r - \frac{b^3}{3} = \frac{b^3}{6}\big(\frac{3}{r} + \frac{1}{r^2}\big)$, which for $b = 2$ is $\frac{4}{r} + \frac{4}{3r^2}$, the error quoted in Worked example 10.5.

The same method works for $x^3$ (Exercise 10.4) and for affine functions (Exercise 10.3, adapted from Assignment 11, which explicitly forbids the Fundamental Theorem). But each new function needs a new summation trick, and for $\sin x$ or $\sqrt x$ the sums are hard. The integral is defined by sums, but nobody wants to *compute* it that way. Section 10.10 shows why we rarely have to.

## 10.9 Properties of the integral

Every property in this section has the same two-line proof pattern: prove the property for Riemann sums, where it is elementary algebra about finite sums, and then pass to the limit using Theorem 10.1. Lectures 21 and 22 prove them in this order.

### Linearity

> **Theorem 10.6 (linearity)**
>
> If $f, g \in C([a, b])$ and $\alpha \in \mathbb{R}$, then $\displaystyle \int_a^b (\alpha f + g) = \alpha \int_a^b f + \int_a^b g$.

**Proof.** First, $\alpha f + g$ is continuous (sums and constant multiples of continuous functions are continuous, Chapter 7), so its integral exists. Let $(\underline{x}^{(r)}, \underline{\xi}^{(r)})$ be any sequence of tagged partitions with $\lVert \underline{x}^{(r)} \rVert \to 0$. For each $r$, a finite sum can be split and constants pulled out:

$$
S_{\alpha f + g}(\underline{x}^{(r)}, \underline{\xi}^{(r)}) = \sum_{k} \big(\alpha f(\xi_k) + g(\xi_k)\big)(x_k - x_{k-1}) = \alpha\,S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) + S_g(\underline{x}^{(r)}, \underline{\xi}^{(r)}).
$$

Let $r \to \infty$. The left side tends to $\int_a^b (\alpha f + g)$; by the limit laws the right side tends to $\alpha \int_a^b f + \int_a^b g$. Limits are unique, so the two numbers are equal. $\blacksquare$

Linearity is the reason signed area is the right notion: with "unsigned" area, $\int (f + g)$ would not equal $\int f + \int g$ when $f$ and $g$ have opposite signs. Combined with Worked example 10.6 and the constant case, linearity already integrates every combination of $x^2$ and constants on $[0, b]$ (and, with the affine case of Exercise 10.3, every quadratic); for example $\int_0^2 (3x^2 - 2)\,dx = 3 \cdot \frac83 - 2 \cdot 2 = 4$.

### Additivity over adjacent intervals

> **Theorem 10.7 (additivity)**
>
> If $f \in C([a, b])$ and $a < c < b$, then $\displaystyle \int_a^b f = \int_a^c f + \int_c^b f$.

The integrals on the right make sense because $f$ restricted to $[a, c]$ or $[c, b]$ is still continuous on a closed bounded interval.

**Proof.** Let $(\underline{y}^{(r)}, \underline{\zeta}^{(r)})$ be tagged partitions of $[a, c]$ and $(\underline{z}^{(r)}, \underline{\eta}^{(r)})$ tagged partitions of $[c, b]$, with $\lVert \underline{y}^{(r)} \rVert \to 0$ and $\lVert \underline{z}^{(r)} \rVert \to 0$. Put them side by side: $\underline{x}^{(r)} = \underline{y}^{(r)} \cup \underline{z}^{(r)}$ is a partition of $[a, b]$ (its points run from $a$ through $c$ to $b$), and listing the tags $\underline{\zeta}^{(r)}$ followed by $\underline{\eta}^{(r)}$ gives one tag per subinterval, so $(\underline{x}^{(r)}, \underline{\xi}^{(r)})$ is a tagged partition of $[a, b]$. Its subintervals are those of $\underline{y}^{(r)}$ together with those of $\underline{z}^{(r)}$, so

$$
\lVert \underline{x}^{(r)} \rVert = \max\{\lVert \underline{y}^{(r)} \rVert, \lVert \underline{z}^{(r)} \rVert\} \le \lVert \underline{y}^{(r)} \rVert + \lVert \underline{z}^{(r)} \rVert \to 0,
$$

and the Riemann sum splits into the part over $[a, c]$ and the part over $[c, b]$:

$$
S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) = S_f(\underline{y}^{(r)}, \underline{\zeta}^{(r)}) + S_f(\underline{z}^{(r)}, \underline{\eta}^{(r)}).
$$

Letting $r \to \infty$ and applying Theorem 10.1 on each of the three intervals gives $\int_a^b f = \int_a^c f + \int_c^b f$. $\blacksquare$

(The course writes the tag as the set union $\underline{\zeta}^{(r)} \cup \underline{\eta}^{(r)}$; if the last tag of the left part and the first tag of the right part are both $c$, the union lists $c$ once, but as discussed in Section 10.2 we keep both entries in the list.)

### Bounds, monotonicity and the triangle inequality

> **Theorem 10.8 (bounds for the integral)**
>
> Let $f \in C([a, b])$ and let $m_f = \min\{f(x) : x \in [a, b]\}$ and $M_f = \max\{f(x) : x \in [a, b]\}$, which exist by the Min–Max theorem (Theorem 8.2). Then $\displaystyle m_f\,(b - a) \le \int_a^b f \le M_f\,(b - a)$.

**Proof.** For any tagged partition, $m_f \le f(\xi_k) \le M_f$ for every $k$; multiplying by the positive width and adding,

$$
m_f\,(b - a) = \sum_k m_f\,(x_k - x_{k-1}) \le S_f(\underline{x}, \underline{\xi}) \le \sum_k M_f\,(x_k - x_{k-1}) = M_f\,(b - a).
$$

Apply this to every member of a sequence of tagged partitions with norms going to 0 and let $r \to \infty$; non-strict inequalities are preserved by limits. $\blacksquare$

The picture is the one the lecturer draws in Lecture 22: the region under the graph contains the rectangle of height $m_f$ and is contained in the rectangle of height $M_f$. For example, on $[0, 1]$ the function $\frac{1}{1 + x^2}$ decreases from 1 to $\frac12$, so $\frac12 \le \int_0^1 \frac{dx}{1 + x^2} \le 1$. (The exact value turns out to be $\frac\pi4 \approx 0.785$.)

> **Theorem 10.9 (monotonicity and the triangle inequality for integrals)**
>
> Let $f, g \in C([a, b])$. (1) If $f(x) \le g(x)$ for all $x \in [a, b]$, then $\int_a^b f \le \int_a^b g$. (2) $\displaystyle \Big\lvert \int_a^b f \Big\rvert \le \int_a^b \lvert f \rvert$.

**Proof.** (1) For any tagged partition, $f(\xi_k) \le g(\xi_k)$ and the widths are positive, so $S_f(\underline{x}, \underline{\xi}) \le S_g(\underline{x}, \underline{\xi})$. Pass to the limit along a sequence with norms going to 0.

(2) The function $\lvert f \rvert$ is continuous (a composition of continuous functions), so its integral exists. For every $x$, $-\lvert f(x) \rvert \le f(x) \le \lvert f(x) \rvert$. By part (1) and linearity,

$$
-\int_a^b \lvert f \rvert \le \int_a^b f \le \int_a^b \lvert f \rvert ,
$$

which says exactly that $\lvert \int_a^b f \rvert \le \int_a^b \lvert f \rvert$. $\blacksquare$

The triangle inequality for integrals is the continuous version of $\lvert \sum_k c_k \rvert \le \sum_k \lvert c_k \rvert$: cancellation between positive and negative parts can only make the total smaller. On $[0, 2\pi]$ the sine function gives $\int_0^{2\pi} \sin x\,dx = 0$ but $\int_0^{2\pi} \lvert \sin x \rvert\,dx = 4$ (both computed in Section 10.10), and indeed $0 \le 4$.

### Conventions for the limits of integration

So far $\int_a^b f$ requires $a < b$. Lecture 22 adopts two conventions, which are notation rather than theorems:

$$
\int_a^a f = 0, \qquad \int_b^a f = -\int_a^b f \quad (a < b).
$$

Why these? The first is consistent with Theorem 10.8: $\lvert \int_a^b f \rvert \le \max\lvert f \rvert\,(b - a) \to 0$ as $b \to a$. The second is then forced if additivity is to survive with $c = a$: we would want $0 = \int_a^a f = \int_a^b f + \int_b^a f$. With both conventions, the additivity formula $\int_p^q f = \int_p^s f + \int_s^q f$ holds for *any* three points $p, q, s$ of an interval on which $f$ is continuous, in any order. For instance, if $p < q < s$, Theorem 10.7 gives $\int_p^s f = \int_p^q f + \int_q^s f$, and moving the last term across gives $\int_p^q f = \int_p^s f - \int_q^s f = \int_p^s f + \int_s^q f$. The other orders are checked the same way.

### A positive continuous function has positive integral

The next result is Problem 1(a) of Assignment 12. It is the first place where continuity is used in a way that goes beyond "the integral exists", and it will matter in the Fundamental Theorem's applications.

> **Theorem 10.10 (zero integral forces a zero function)**
>
> If $f \in C([a, b])$, $f(x) \ge 0$ for all $x \in [a, b]$, and $\int_a^b f = 0$, then $f(x) = 0$ for all $x \in [a, b]$.

**Proof.** Suppose not: there is an $x_0 \in [a, b]$ with $f(x_0) > 0$. Apply continuity at $x_0$ with $\varepsilon = \frac{f(x_0)}{2}$: there is a $\delta > 0$ such that $\lvert f(x) - f(x_0) \rvert < \frac{f(x_0)}{2}$, and hence $f(x) > \frac{f(x_0)}{2}$, for all $x \in [a, b]$ with $\lvert x - x_0 \rvert < \delta$. Let

$$
p = \max\Big\{a,\ x_0 - \frac{\delta}{2}\Big\}, \qquad q = \min\Big\{b,\ x_0 + \frac{\delta}{2}\Big\}.
$$

Then $a \le p < q \le b$ (because $a < b$ and $\delta > 0$, at least one side of $x_0$ has room), and every $x \in [p, q]$ satisfies $\lvert x - x_0 \rvert \le \frac\delta2 < \delta$, so $f(x) > \frac{f(x_0)}{2}$ on $[p, q]$. Now split the integral using additivity (with the conventions, if $p = a$ or $q = b$ the corresponding piece is zero):

$$
\int_a^b f = \int_a^p f + \int_p^q f + \int_q^b f \ \ge\ 0 + \frac{f(x_0)}{2}\,(q - p) + 0 \ >\ 0 .
$$

The outer pieces are $\ge 0$ by Theorem 10.8 (as $f \ge 0$), and the middle piece is at least $\frac{f(x_0)}{2}(q - p)$ by the same theorem. This contradicts $\int_a^b f = 0$. $\blacksquare$

Continuity is essential: the function on $[0, 1]$ that is 0 everywhere except $f(\frac12) = 1$ is nonnegative, not identically zero, and has (in the Darboux theory of Lebl, which can integrate it) integral 0. A single point carries no area. Continuity spreads positivity at one point to a whole interval, and an interval does carry area.

Two immediate consequences: if $f, g \in C([a, b])$, $f \le g$ and $\int_a^b f = \int_a^b g$, then $f = g$ (apply the theorem to $g - f$); and if $\int_a^b f^2 = 0$ for a continuous $f$, then $f = 0$.

### The mean value theorem for integrals

Theorem 10.8 and the intermediate value theorem combine into a statement the course does not state separately but which explains the Fundamental Theorem nicely.

> **Theorem 10.11 (mean value theorem for integrals)**
>
> If $f \in C([a, b])$, there is a $c \in [a, b]$ with $\displaystyle \int_a^b f = f(c)\,(b - a)$.

**Proof.** Divide the inequality of Theorem 10.8 by $b - a > 0$: the *average value* $A = \frac{1}{b - a}\int_a^b f$ satisfies $m_f \le A \le M_f$. The minimum and maximum are values $f(s) = m_f$ and $f(t) = M_f$. By the intermediate value theorem applied on the closed interval between $s$ and $t$ (Theorem 8.4), $f$ takes the value $A$ at some point $c$ between them. Then $f(c)(b - a) = \int_a^b f$. $\blacksquare$

Geometrically: there is a rectangle on $[a, b]$, with height equal to a value of $f$, having exactly the same signed area as the region under the graph. For $x^2$ on $[0, 2]$, the average value is $\frac{8/3}{2} = \frac43$ and $c = \frac{2}{\sqrt3} \approx 1.1547$.

## 10.10 The Fundamental Theorem of Calculus

### Two problems that turn out to be one

Section 10.8 left us with a computational problem: summing $\sum f(\xi_k)(x_k - x_{k-1})$ in closed form is hard. Meanwhile Chapter 9 developed differentiation, with its own rules. The Fundamental Theorem of Calculus says that integration and differentiation undo each other. It comes in two parts, and the lecturer of 18.100A describes them as answering two different questions: the first is about *computing integrals*, the second about *solving the differential equation* $G' = f$.

Here is the intuition. Let $G(x)$ be the signed area under $f$ from $a$ to $x$. If $x$ moves a little to the right, to $x + h$, the area grows by a thin strip of width $h$ and height roughly $f(x)$. So $G(x + h) - G(x) \approx f(x)\,h$, that is $\frac{G(x + h) - G(x)}{h} \approx f(x)$. Letting $h \to 0$ suggests $G'(x) = f(x)$: *the rate at which area accumulates is the height of the graph.* Reading the same fact backwards, if $F' = f$, then adding up the thin strips from $a$ to $b$ adds up the small changes of $F$, and the total change is $F(b) - F(a)$.

The analogy that drives this (strips as small changes) is only approximately right for any fixed $h$, because $f$ is not constant across the strip. The proof below makes "approximately" precise, using continuity of $f$ for part 2 and the Mean Value Theorem for part 1.

> **Theorem 10.12 (Fundamental Theorem of Calculus)**
>
> Suppose $f \in C([a, b])$. (1) If $F : [a, b] \to \mathbb{R}$ is differentiable on $[a, b]$ and $F' = f$, then $\displaystyle \int_a^b f = F(b) - F(a)$. (2) The function $\displaystyle G(x) = \int_a^x f$, for $x \in [a, b]$, is differentiable on $[a, b]$, with $G' = f$ and $G(a) = 0$.

At the endpoints $a$ and $b$ the derivatives are one-sided, as always for a function defined on a closed interval (Chapter 9). A function $F$ with $F' = f$ is called an **antiderivative** (or primitive) of $f$. We abbreviate the Fundamental Theorem of Calculus as FTC, as the course does, and write $[F(x)]_a^b$ for $F(b) - F(a)$.

### Proof of part 1: the Mean Value Theorem chooses the tags

The lecturer calls the Fundamental Theorem the hero of calculus and the Mean Value Theorem its indispensable helper; here is why.

**Proof of (1).** Let $\underline{x}^{(r)} = \{x_0, \ldots, x_{n}\}$ (we suppress the $r$ on the points and on $n = n(r)$) be any sequence of partitions of $[a, b]$ with $\lVert \underline{x}^{(r)} \rVert \to 0$. No tags yet: we are going to choose them cleverly.

On each subinterval $[x_{j-1}, x_j]$ the function $F$ is continuous (differentiable functions are continuous) and differentiable, so by the Mean Value Theorem (Chapter 9) there is a point $\xi_j \in (x_{j-1}, x_j)$ with

$$
F(x_j) - F(x_{j-1}) = F'(\xi_j)\,(x_j - x_{j-1}) = f(\xi_j)\,(x_j - x_{j-1}).
$$

Use these points as the tags. Then the Riemann sum telescopes:

$$
S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) = \sum_{j=1}^{n} f(\xi_j)(x_j - x_{j-1}) = \sum_{j=1}^{n} \big(F(x_j) - F(x_{j-1})\big) = F(x_n) - F(x_0) = F(b) - F(a).
$$

Every Riemann sum in this sequence equals $F(b) - F(a)$, so the sequence converges to $F(b) - F(a)$. By Theorem 10.1 it also converges to $\int_a^b f$. Limits are unique, so $\int_a^b f = F(b) - F(a)$. $\blacksquare$

The key move deserves a second look. We were allowed to choose special tags only because Theorem 10.1 guarantees the *same* limit for *every* choice of tags. Without the existence theorem, this proof would show only that one particular sequence of sums converges to $F(b) - F(a)$.

### Proof of part 2: continuity makes the strip nearly a rectangle

**Proof of (2).** First, $G(a) = \int_a^a f = 0$ by convention. Fix $c \in [a, b]$. We must show

$$
\lim_{x \to c} \frac{G(x) - G(c)}{x - c} = f(c),
$$

with the limit one-sided if $c = a$ or $c = b$. Let $\varepsilon > 0$. Since $f$ is continuous at $c$, there is a $\delta > 0$ such that for $t \in [a, b]$,

$$
\lvert t - c \rvert < \delta \quad\Longrightarrow\quad \lvert f(t) - f(c) \rvert < \frac{\varepsilon}{2}.
$$

*Case $c < x$.* Suppose $x \in [a, b]$ and $0 < x - c < \delta$. By additivity (with the conventions), $G(x) - G(c) = \int_a^x f - \int_a^c f = \int_c^x f$. Also $f(c) = \frac{1}{x - c}\int_c^x f(c)\,dt$, since the integral of the constant $f(c)$ over $[c, x]$ is $f(c)(x - c)$. So, using linearity, then the triangle inequality and monotonicity for integrals:

$$
\begin{aligned}
\Big\lvert \frac{G(x) - G(c)}{x - c} - f(c) \Big\rvert
&= \Big\lvert \frac{1}{x - c} \int_c^x \big(f(t) - f(c)\big)\,dt \Big\rvert
\le \frac{1}{x - c} \int_c^x \lvert f(t) - f(c) \rvert\,dt \\
&\le \frac{1}{x - c} \int_c^x \frac{\varepsilon}{2}\,dt = \frac{1}{x - c} \cdot \frac{\varepsilon}{2}\,(x - c) = \frac{\varepsilon}{2}.
\end{aligned}
$$

The monotonicity step is legal because every $t \in [c, x]$ satisfies $\lvert t - c \rvert \le x - c < \delta$, so $\lvert f(t) - f(c) \rvert < \frac\varepsilon2$ there.

*Case $x < c$.* Suppose $0 < c - x < \delta$. Now $G(x) - G(c) = -\int_x^c f$ and $x - c = -(c - x)$, so $\frac{G(x) - G(c)}{x - c} = \frac{1}{c - x}\int_x^c f$, and exactly the same estimate over $[x, c]$ gives a bound of $\frac{\varepsilon}{2}$.

So $0 < \lvert x - c \rvert < \delta$ implies $\big\lvert \frac{G(x) - G(c)}{x - c} - f(c) \big\rvert \le \frac{\varepsilon}{2} < \varepsilon$, which is the definition of the limit. Hence $G'(c) = f(c)$. $\blacksquare$

The proof actually shows a little more. Replacing $\frac\varepsilon2$ by the modulus of continuity: for $x \ne c$ in $[a, b]$,

$$
\Big\lvert \frac{G(x) - G(c)}{x - c} - f(c) \Big\rvert \le \omega_f(\lvert x - c \rvert),
$$

because every $t$ between $c$ and $x$ is within $\lvert x - c \rvert$ of $c$. The difference quotient of $G$ over a strip of width $h$ is off from $f(c)$ by at most the worst variation of $f$ over distance $h$. The interactive below displays this inequality live.

The figure shows the two parts of the theorem in one picture for $f(t) = 2 - t$ on $[0, 4]$. In the top panel the shaded signed area from 0 to $x$ is $G(x) = 2x - \frac{x^2}{2}$: it grows while $f > 0$, peaks at $x = 2$ where $f$ crosses zero, and then shrinks as negative area is added, returning to $G(4) = 0$. In the bottom panel the slope of the graph of $G$ at each $x$ equals the height $f(x)$ in the top panel; at $x = 3$, for instance, $G(3) = 1.5$ and the tangent has slope $f(3) = -1$.

<!-- visual:f10-4 -->

> **Worked example 10.7: integrals by antiderivatives**
>
> (a) $\int_0^\pi \sin x\,dx$. An antiderivative of $\sin$ is $F(x) = -\cos x$, since $(-\cos)' = \sin$. By FTC part 1, $\int_0^\pi \sin x\,dx = -\cos\pi - (-\cos 0) = 1 + 1 = 2$. Over $[0, 2\pi]$: $-\cos 2\pi + \cos 0 = 0$, the positive and negative lobes cancel. And $\int_0^{2\pi} \lvert \sin x \rvert\,dx = \int_0^\pi \sin x\,dx + \int_\pi^{2\pi} (-\sin x)\,dx = 2 + [\cos x]_\pi^{2\pi} = 2 + (1 - (-1)) = 4$, by additivity.
>
> (b) $\int_0^2 x^2\,dx$. With $F(x) = \frac{x^3}{3}$, FTC gives $\frac83 - 0 = \frac83$, exactly what the Riemann sums of Worked example 10.6 produced, now in one line.
>
> (c) $\int_1^4 \sqrt x\,dx$. With $F(x) = \frac23 x^{3/2}$ (check: $F'(x) = \frac23 \cdot \frac32 x^{1/2} = \sqrt x$), the integral is $\frac23(8 - 1) = \frac{14}{3} \approx 4.667$. Sanity check by Theorem 10.8: $\sqrt x$ runs from 1 to 2 on $[1, 4]$, so the integral lies between $1 \cdot 3$ and $2 \cdot 3$, and $4.667$ does.

> **Worked example 10.8: a function with no formula, but a known derivative**
>
> Let $G(x) = \int_0^x \cos(t^2)\,dt$ for $x \in [0, 3]$. No combination of elementary functions has derivative $\cos(t^2)$, so FTC part 1 cannot evaluate $G$. But $\cos(t^2)$ is continuous, so FTC part 2 says $G$ is differentiable with $G'(x) = \cos(x^2)$. At $x = 1$: $G'(1) = \cos 1 \approx 0.5403$.
>
> Numerical sanity check: computing the integrals by fine Riemann sums gives $G(1) \approx 0.904524$ and $G(1.01) \approx 0.909842$, so the difference quotient with $h = 0.01$ is about $0.5318$. It differs from $\cos 1$ by about $0.0085$. The proof of part 2 above bounds this gap by the largest value of $\lvert f(t) - f(1) \rvert$ for $t \in [1, 1.01]$, which by the Mean Value Theorem is at most $0.01 \times \max_{[1, 1.01]} \lvert 2t\sin(t^2) \rvert \approx 0.0172$; the actual gap is comfortably inside. Shrinking $h$ shrinks the gap.

### Explore the theorem yourself

In the interactive, choose a function and drag the point $x$. The top panel shades $\int_a^x f$ and the thin strip from $x$ to $x + h$; the bottom panel plots $G$ and the secant line over $[x, x + h]$. The readouts show the difference quotient $\frac{G(x+h) - G(x)}{h}$, the value $f(x)$, their gap, and (where it has a closed form) the bound $\omega_f(h)$ from the inequality above. With the default $f(t) = 2 - t$, $x = 1$ and $h = 0.5$, the quotient is $0.75$, $f(1) = 1$, the gap is $0.25$, and $\omega_f(0.5) = 0.5$. Now shrink $h$: the gap shrinks in proportion, exactly as the proof of part 2 predicts. Move $x$ past 2 and watch $G$ start to decrease as the shaded region dips below the axis.

<!-- visual:i10-2 -->

### What the theorem gives, and where it stops

**Every continuous function has an antiderivative.** Part 2 constructs one, $G(x) = \int_a^x f$, even when no formula exists (Worked example 10.8). In the language of the lecture, it solves the differential equation $G' = f$, $G(a) = 0$. Since two functions with the same derivative on an interval differ by a constant (a consequence of the Mean Value Theorem, Chapter 9), *every* antiderivative of $f$ has the form $G + C$. This gives a second proof of part 1: if $F' = f$ then $F = G + C$, so $F(b) - F(a) = G(b) - G(a) = \int_a^b f$.

**The hypotheses matter.** Part 1 needs $F' = f$ at *every* point of $[a, b]$, with $f$ continuous there. Ignoring this gives nonsense: "$\int_{-1}^{1} \frac{dx}{x^2} = \big[-\frac1x\big]_{-1}^{1} = -1 - 1 = -2$" claims that a positive function has negative integral. The error is that $\frac{1}{x^2}$ is not defined, let alone continuous, at 0, so it is not in $C([-1, 1])$ and neither Theorem 10.1 nor the FTC applies. (In fact, however the value at 0 is assigned, its Riemann sums are unbounded, by the same argument as in Exercise 10.5.)

**Beyond the course: displacement and distance.** If an object moves along a line with position $s(t)$, its velocity is $v(t) = s'(t)$. When $v$ is continuous, FTC part 1 says the displacement over $[t_0, t_1]$ is $s(t_1) - s(t_0) = \int_{t_0}^{t_1} v$. For $v(t) = 3t^2 - 12$ on $[0, 3]$ the displacement is $[t^3 - 12t]_0^3 = 27 - 36 = -9$. The total distance travelled is $\int_0^3 \lvert v \rvert$: since $v < 0$ on $[0, 2)$ and $v > 0$ on $(2, 3]$, it equals $\int_0^2 (12 - 3t^2)\,dt + \int_2^3 (3t^2 - 12)\,dt = 16 + 7 = 23$. The triangle inequality $\lvert -9 \rvert \le 23$ is the statement that you cannot end up farther from the start than the distance you travelled.

## 10.11 Integration by parts

### Moving a derivative from one factor to the other

The product rule $(fg)' = f'g + fg'$ (Chapter 9) has an integral twin. We say a function is **continuously differentiable** on $[a, b]$ if it is differentiable there and its derivative is continuous on $[a, b]$.

> **Theorem 10.13 (integration by parts)**
>
> Suppose $f, g \in C([a, b])$ are continuously differentiable on $[a, b]$. Then $\displaystyle \int_a^b f'g = \big(f(b)g(b) - f(a)g(a)\big) - \int_a^b f g'$.

**Proof.** The product $fg$ is differentiable with $(fg)' = f'g + fg'$, and this derivative is continuous (products and sums of continuous functions are continuous). By FTC part 1 applied to $F = fg$, then linearity,

$$
f(b)g(b) - f(a)g(a) = \int_a^b (fg)' = \int_a^b f'g + \int_a^b fg' .
$$

Rearranging gives the formula. $\blacksquare$

The lecturer describes the effect vividly: the derivative is a burden carried by one factor, and integration by parts shifts that burden onto the other factor, at the cost of a boundary term $[fg]_a^b$ and a minus sign. He ranks it as the second most useful tool in analysis, after the triangle inequality. Its power is that the new integral can be simpler than the old one, or easier to estimate.

> **Worked example 10.9: $\int_0^\pi x \sin x\,dx$**
>
> We want to remove the factor $x$ by differentiating it. Write the integrand as $f'g$ with $g(x) = x$ and $f'(x) = \sin x$, so $f(x) = -\cos x$. Both are continuously differentiable. Integration by parts gives
>
> $\displaystyle \int_0^\pi x\sin x\,dx = \big[-x\cos x\big]_0^\pi - \int_0^\pi (-\cos x)\cdot 1\,dx = (-\pi\cos\pi + 0) + \int_0^\pi \cos x\,dx = \pi + [\sin x]_0^\pi = \pi + 0 = \pi$.
>
> Sanity check: on $[0, \pi]$ we have $0 \le x\sin x \le \pi$, so by Theorem 10.8 the answer must lie in $[0, \pi^2] \approx [0, 9.87]$; and the midpoint Riemann sum with 100 pieces gives $3.14172$, within $0.00013$ of $\pi \approx 3.14159$.

### An application: the Riemann–Lebesgue lemma

The course closes the integration unit with an application of integration by parts to Fourier coefficients. If a function oscillates fast, positive and negative parts of the integral nearly cancel. The lemma makes that precise. We follow the course's labelling, which attaches $a_n$ to sine and $b_n$ to cosine; many books use the opposite letters.

> **Lemma 10.14 (Riemann–Lebesgue)**
>
> Suppose $f \in C([-\pi, \pi])$ is continuously differentiable on $[-\pi, \pi]$ and $f(-\pi) = f(\pi)$. For $n \in \mathbb{N} \cup \{0\}$ let $\displaystyle a_n = \frac1\pi \int_{-\pi}^{\pi} f(x)\sin(nx)\,dx$ and $\displaystyle b_n = \frac1\pi \int_{-\pi}^{\pi} f(x)\cos(nx)\,dx$. Then $\lim_{n \to \infty} a_n = \lim_{n \to \infty} b_n = 0$.

The numbers $a_n$ and $b_n$ are the **Fourier coefficients** of $f$ (course Definition 10). They measure how much of the pure oscillations $\sin(nx)$ and $\cos(nx)$ the function contains; Chapter 12 returns to series built from them. The condition $f(-\pi) = f(\pi)$ says that $f$ extends to a continuous $2\pi$-periodic function.

**Proof.** Let $n \ge 1$ and put $K = \int_{-\pi}^{\pi} \lvert f' \rvert$, a fixed number (the integral of a continuous function).

*The cosine coefficients.* Since $\big(\frac{\sin(nx)}{n}\big)' = \cos(nx)$, integration by parts with the derivative moved off $\frac{\sin(nx)}{n}$ and onto $f$ gives

$$
b_n = \frac1\pi \int_{-\pi}^{\pi} \Big(\frac{\sin(nx)}{n}\Big)' f(x)\,dx = \frac{1}{n\pi}\Big(f(\pi)\sin(n\pi) - f(-\pi)\sin(-n\pi)\Big) - \frac{1}{n\pi}\int_{-\pi}^{\pi} \sin(nx)\,f'(x)\,dx .
$$

The boundary term vanishes because $\sin(n\pi) = \sin(-n\pi) = 0$ for every integer $n$. By the triangle inequality for integrals, $\lvert \sin(nx) \rvert \le 1$, and monotonicity,

$$
\lvert b_n \rvert \le \frac{1}{n\pi}\int_{-\pi}^{\pi} \lvert \sin(nx) \rvert\,\lvert f'(x) \rvert\,dx \le \frac{K}{n\pi} .
$$

*The sine coefficients.* Now $\big(-\frac{\cos(nx)}{n}\big)' = \sin(nx)$, so

$$
a_n = \frac{1}{n\pi}\Big(-f(\pi)\cos(n\pi) + f(-\pi)\cos(-n\pi)\Big) + \frac{1}{n\pi}\int_{-\pi}^{\pi} \cos(nx)\,f'(x)\,dx .
$$

Since $\cos(-n\pi) = \cos(n\pi)$, the boundary term is $-\frac{\cos(n\pi)}{n\pi}\big(f(\pi) - f(-\pi)\big)$, which is zero *because* $f(\pi) = f(-\pi)$. Then $\lvert a_n \rvert \le \frac{K}{n\pi}$ in the same way.

Both bounds $\frac{K}{n\pi}$ tend to 0, so $a_n \to 0$ and $b_n \to 0$ by the squeeze theorem. $\blacksquare$

Two remarks on the source. The printed notes prove the cosine case and say the sine case is similar; the computation above shows that the hypothesis $f(-\pi) = f(\pi)$ is used precisely in the sine case. Also, the notes' displayed calculation drops a factor $\frac1\pi$ in front of the boundary term; this does not affect the conclusion.

The figure shows why the lemma is true. For $f(x) = x^2$ the product $f(x)\cos(nx)$ has positive and negative lobes; when $n$ is large, neighbouring lobes have almost the same size and nearly cancel, and the net signed area is small.

<!-- visual:f10-5 -->

> **Worked example 10.10: the Fourier coefficients of $x^2$**
>
> Let $f(x) = x^2$ on $[-\pi, \pi]$; then $f(-\pi) = f(\pi) = \pi^2$ and $f'(x) = 2x$. For $n \ge 1$, the proof's first computation gives $b_n = -\frac{1}{n\pi}\int_{-\pi}^{\pi} 2x\sin(nx)\,dx$. Integrate by parts once more with $g(x) = x$ and $\big(-\frac{\cos(nx)}{n}\big)' = \sin(nx)$:
>
> $\displaystyle \int_{-\pi}^{\pi} x\sin(nx)\,dx = \Big[-\frac{x\cos(nx)}{n}\Big]_{-\pi}^{\pi} + \frac1n\int_{-\pi}^{\pi}\cos(nx)\,dx = -\frac{\pi\cos(n\pi) + \pi\cos(n\pi)}{n} + 0 = -\frac{2\pi(-1)^n}{n}$,
>
> using $\cos(n\pi) = (-1)^n$ and $\int_{-\pi}^{\pi}\cos(nx)\,dx = \big[\frac{\sin(nx)}{n}\big]_{-\pi}^{\pi} = 0$. Hence $b_n = -\frac{2}{n\pi}\cdot\big(-\frac{2\pi(-1)^n}{n}\big) = \frac{4(-1)^n}{n^2}$.
>
> For the sine coefficients, $a_n = \frac{1}{n\pi}\int_{-\pi}^{\pi} 2x\cos(nx)\,dx$, and $\int_{-\pi}^{\pi} x\cos(nx)\,dx = \big[\frac{x\sin(nx)}{n}\big]_{-\pi}^{\pi} - \frac1n\int_{-\pi}^{\pi}\sin(nx)\,dx = 0 - \frac1n\big[-\frac{\cos(nx)}{n}\big]_{-\pi}^{\pi} = 0$. So $a_n = 0$ for all $n \ge 1$.
>
> Check against the lemma: $K = \int_{-\pi}^{\pi}\lvert 2x \rvert\,dx = 2\pi^2$, so the lemma promises $\lvert b_n \rvert \le \frac{2\pi^2}{n\pi} = \frac{2\pi}{n}$. For $n = 1$: $\lvert b_1 \rvert = 4 \le 2\pi \approx 6.283$. For $n = 2$ and $n = 12$: $b_2 = 1$ and $b_{12} = \frac{4}{144} \approx 0.0278$. The actual decay, like $\frac{1}{n^2}$, is faster than the lemma's $\frac1n$; the lemma gives a guarantee for every continuously differentiable $f$, not the best rate for each one.

## 10.12 Change of variables

### The chain rule, integrated

Just as the product rule produced integration by parts, the chain rule produces the change of variables formula, better known from calculus as "$u$-substitution".

> **Theorem 10.15 (change of variables)**
>
> Let $\varphi : [a, b] \to [c, d]$ be continuously differentiable with $\varphi' > 0$ on $[a, b]$, $\varphi(a) = c$ and $\varphi(b) = d$. Then for every $f \in C([c, d])$, $\displaystyle \int_c^d f(u)\,du = \int_a^b f(\varphi(x))\,\varphi'(x)\,dx$.

The calculus mnemonic is: substitute $u = \varphi(x)$, so $du = \varphi'(x)\,dx$, and when $x$ runs from $a$ to $b$, $u$ runs from $c$ to $d$. The theorem says the mnemonic produces correct answers under its hypotheses. The integrand on the right, $f(\varphi(x))\varphi'(x)$, is continuous on $[a, b]$ (composition and product of continuous functions), so both integrals exist.

**Proof.** By FTC part 2, $F(u) = \int_c^u f$ is differentiable on $[c, d]$ with $F' = f$. By the chain rule, $F \circ \varphi$ is differentiable on $[a, b]$ with

$$
(F \circ \varphi)'(x) = F'(\varphi(x))\,\varphi'(x) = f(\varphi(x))\,\varphi'(x),
$$

which is continuous. FTC part 1 applied to $F \circ \varphi$ on $[a, b]$, and then to $F$ on $[c, d]$, gives

$$
\int_a^b f(\varphi(x))\,\varphi'(x)\,dx = F(\varphi(b)) - F(\varphi(a)) = F(d) - F(c) = \int_c^d f(u)\,du . \qquad \blacksquare
$$

As the lecturer notes, the Fundamental Theorem is used three times: once to produce an antiderivative, and twice to evaluate integrals of derivatives.

Look at the proof again: the condition $\varphi' > 0$ is never used. It only ensures that $\varphi$ is increasing and maps $[a, b]$ onto $[c, d]$ in order, so the picture "$u$ runs from $c$ to $d$" is literally true. Lebl's Theorem 5.3.5 removes it, at the price of using the convention $\int_q^p = -\int_p^q$:

> **Theorem 10.16 (change of variables, general form)**
>
> Let $g : [a, b] \to \mathbb{R}$ be continuously differentiable, and let $f$ be continuous on a closed bounded interval $J$ containing $g([a, b])$. Then $\displaystyle \int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(s)\,ds$.

The proof is the same with $F(y) = \int_{g(a)}^y f$, defined for $y \in J$ (FTC part 2 on $J$, plus the conventions, shows $F' = f$ on $J$). Now $g$ may decrease, or turn around, or have $g' = 0$ at some points; the limits $g(a)$ and $g(b)$ may come in either order.

> **Worked example 10.11: two substitutions**
>
> (a) $\int_1^2 x(x^2 + 1)^2\,dx$. Take $\varphi(x) = x^2 + 1$ on $[1, 2]$: it is continuously differentiable with $\varphi'(x) = 2x \ge 2 > 0$, $\varphi(1) = 2$, $\varphi(2) = 5$. Write the integrand as $\frac12 (\varphi(x))^2\varphi'(x)$, so $f(u) = \frac{u^2}{2}$. Theorem 10.15 gives $\int_1^2 x(x^2+1)^2\,dx = \int_2^5 \frac{u^2}{2}\,du = \big[\frac{u^3}{6}\big]_2^5 = \frac{125 - 8}{6} = \frac{117}{6} = 19.5$.
>
> Check without substitution: $x(x^2 + 1)^2 = x^5 + 2x^3 + x$, so the integral is $\big[\frac{x^6}{6} + \frac{x^4}{2} + \frac{x^2}{2}\big]_1^2 = \frac{63}{6} + \frac{15}{2} + \frac32 = 10.5 + 7.5 + 1.5 = 19.5$.
>
> (b) The area of a quarter disc. The quarter of the unit disc in the first quadrant lies under $y = \sqrt{1 - u^2}$, $0 \le u \le 1$. Substitute $u = \sin x$ for $x \in [0, \frac\pi2]$: $g = \sin$ is continuously differentiable, $g(0) = 0$, $g(\frac\pi2) = 1$, but $g'(\frac\pi2) = \cos\frac\pi2 = 0$, so Theorem 10.15 does not apply as stated; Theorem 10.16 does. On $[0, \frac\pi2]$, $\cos x \ge 0$, so $\sqrt{1 - \sin^2 x} = \cos x$, and
>
> $\displaystyle \int_0^1 \sqrt{1 - u^2}\,du = \int_0^{\pi/2} \cos x \cdot \cos x\,dx = \int_0^{\pi/2} \frac{1 + \cos 2x}{2}\,dx = \Big[\frac x2 + \frac{\sin 2x}{4}\Big]_0^{\pi/2} = \frac\pi4$.
>
> So the area of the whole unit disc is $4 \cdot \frac\pi4 = \pi$. This is the kind of agreement Lecture 20 has in mind: the Riemann integral, defined with no reference to circles, reproduces the area of a disc that geometry gives.

> **Warning: check the hypotheses before substituting**
>
> Lebl gives a cautionary example (his Example 5.3.7). For $\int_{-1}^{1} \frac{\ln\lvert x\rvert}{x}\,dx$ it is tempting to put $s = \ln\lvert x \rvert$, $ds = \frac{dx}{x}$, and get $\int_0^0 s\,ds = 0$. This is meaningless: the integrand is not defined at 0 and cannot be made continuous there (it is unbounded), and $\ln\lvert x \rvert$ is not continuous on $[-1, 1]$, let alone continuously differentiable. Symbols do not prove anything unless the theorem's hypotheses hold.

## 10.13 Exercises

1. **(Concept)** Which of the following are tagged partitions of $[0, 2]$? For those that are, give $n$ and the norm. (a) $\underline{x} = \{0, 0.5, 1.5, 2\}$, $\underline{\xi} = \{0.5, 1, 2\}$. (b) $\underline{x} = \{0, 1, 2\}$, $\underline{\xi} = \{0.2, 0.7\}$. (c) $\underline{x} = \{0, \frac23, \frac43, 2\}$, $\underline{\xi} = \{0, \frac23, \frac43\}$. (d) $\underline{x} = \{0.5, 1, 2\}$, $\underline{\xi} = \{0.7, 1.5\}$.
2. **(Computation)** Let $f(x) = 3x - x^2$ on $[0, 3]$ and $\underline{x} = \{0, 1, 1.5, 3\}$. Compute the Riemann sums with left-endpoint, right-endpoint and midpoint tags, and compare them with $\int_0^3 f$ computed by the FTC. What does Corollary 10.5 guarantee for this partition, using $\omega_f(\eta) \le 3\eta$?
3. **(Proof and computation)** (Adapted from Assignment 11, Problem 5.) Let $a < b$, $h = \frac{b - a}{r}$, $\underline{x}^{(r)} = \{a + kh : k = 0, \ldots, r\}$ and $\underline{\xi}^{(r)} = \{a + kh : k = 1, \ldots, r\}$. (a) Compute $\lVert \underline{x}^{(r)} \rVert$. (b) For $f(x) = \alpha x + \beta$, prove, without the FTC, that $\lim_{r \to \infty} S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) = \alpha\frac{b^2 - a^2}{2} + \beta(b - a)$. (c) Evaluate $S_f$ for $a = 1$, $b = 3$, $\alpha = 2$, $\beta = -1$, $r = 4$, and the limit. (d) Why does (b) determine $\int_a^b f$?
4. **(Computation)** Using uniform partitions of $[0, 1]$ with right-endpoint tags and the identity $\sum_{k=1}^r k^3 = \big(\frac{r(r+1)}{2}\big)^2$, show that $\int_0^1 x^3\,dx = \frac14$. Compute the Riemann sum for $r = 10$.
5. **(Concept)** Define $g$ on $[0, 1]$ by $g(0) = 0$ and $g(x) = \frac1x$ for $0 < x \le 1$. Show that for the uniform partitions with $r$ pieces there are tags making the Riemann sums tend to $+\infty$. Conclude that $g$ has no Riemann integral in the sense of Theorem 10.1, and say which hypothesis of the theorem fails.
6. **(Computation)** Find the modulus of continuity $\omega_f(\eta)$ for all $\eta > 0$: (a) $f(x) = x^2$ on $[-1, 2]$; (b) $f(x) = \sin x$ on $[0, \pi]$; (c) $f(x) = \frac1x$ on $[\frac{1}{10}, 1]$. In each case confirm that $\omega_f(\eta) \to 0$ as $\eta \to 0$.
7. **(Proof)** Let $f \in C([a, b])$. (a) Prove that $\omega_f$ is nondecreasing. (b) Prove that if $\lvert f(x) - f(y) \rvert \le L\lvert x - y \rvert$ for all $x, y$ (Lipschitz, Chapter 8), then $\omega_f(\eta) \le L\eta$, and deduce $\lvert S_f(\underline{x}, \underline{\xi}) - \int_a^b f \rvert \le L\lVert \underline{x} \rVert (b - a)$. (c) Show that a continuously differentiable $f$ is Lipschitz with $L = \max_{[a, b]}\lvert f' \rvert$.
8. **(Application)** You want to approximate $\int_0^1 \sqrt x\,dx$ by a Riemann sum on a uniform partition, with a guaranteed error below $0.01$ for every choice of tags. (a) Using $\omega_f(\eta) = \sqrt\eta$ and Corollary 10.5, find the smallest number of pieces $n$ that the corollary certifies. (b) The right-endpoint sum with $n = 100$ is $0.671463$ (to six decimals). Compute its actual error using the FTC, and explain why the guarantee in (a) is so pessimistic.
9. **(Proof)** (Lebl Exercise 5.3.9, from Assignment 12.) Suppose $f \in C([a, b])$ and $\int_a^x f = 0$ for every rational $x \in [a, b]$. Prove that $f(x) = 0$ for all $x \in [a, b]$.
10. **(Computation)** (a) (Lebl Exercise 5.3.1, from Assignment 12.) Compute $\frac{d}{dx}\int_{-x}^{x} e^{s^2}\,ds$. (b) Let $H(x) = \int_1^{x^3} \frac{ds}{1 + s^2}$. Find $H'(x)$ and $H'(1)$.
11. **(Computation)** Find all points $c$ promised by the mean value theorem for integrals (Theorem 10.11) for (a) $f(x) = x^2$ on $[0, 3]$; (b) $f(x) = \sin x$ on $[0, \pi]$. What does (b) show about uniqueness?
12. **(Proof)** (Assignment 12, Problem 1(b).) Let $u$ be twice continuously differentiable on $[a, b]$, $V \in C([a, b])$ with $V(x) \ge 0$, and suppose $-u''(x) + V(x)u(x) = 0$ for $x \in [a, b]$ and $u(a) = u(b) = 0$. Prove that $u(x) = 0$ for all $x$. Then show by an example on $[0, 1]$ that the conclusion fails if $V$ is allowed to be negative.
13. **(Computation)** Use integration by parts to compute (a) $\int_0^{\pi/2} x^2\cos x\,dx$ and (b) $\int_0^1 x e^x\,dx$.
14. **(Computation)** Let $f(x) = x^3 - \pi^2 x$ on $[-\pi, \pi]$. Check the hypotheses of Lemma 10.14, compute the Fourier coefficients $a_n$ and $b_n$ for $n \ge 1$ (you may use the results of Worked example 10.10), and compare $\lvert a_1 \rvert$ with the bound $\frac{K}{\pi}$ from the proof, given $K = \int_{-\pi}^{\pi}\lvert 3x^2 - \pi^2 \rvert\,dx = \frac{8\sqrt3\,\pi^3}{9}$.
15. **(Computation)** (a) Compute $\int_1^2 \frac{2x}{(1 + x^2)^2}\,dx$ with Theorem 10.15. (b) Compute $\int_0^{\pi/3} \sin x\cos^2 x\,dx$ with the decreasing substitution $u = \cos x$ and Theorem 10.16, and check the answer with an antiderivative.
16. **(Concept)** True or false, for continuous functions on $[a, b]$? Give a proof or a counterexample. (a) If $\int_a^b f = 0$ then $f = 0$. (b) If $f \le g$ and $\int_a^b f = \int_a^b g$ then $f = g$. (c) Every continuous function on $[a, b]$ is the derivative of some function. (d) If $\lvert \int_a^b f \rvert = \int_a^b \lvert f \rvert$ then $f \ge 0$ on $[a, b]$.
17. **(Proof)** Let $f$ be continuously differentiable on $[a, b]$ with $\lvert f' \rvert \le M$, and let $L_n$ be the left-endpoint sum for the uniform partition with $n$ pieces. Prove $\lvert L_n - \int_a^b f \rvert \le \frac{M(b - a)^2}{2n}$, and compare with what Corollary 10.5 and Exercise 10.7 give. Test the bound on $f(x) = x^2$, $[0, 2]$, $n = 4$.

### Solutions

> **Solution 10.1**
>
> (a) Yes. The subintervals are $[0, 0.5]$, $[0.5, 1.5]$, $[1.5, 2]$ and the chain $0 \le 0.5 \le 0.5 \le 1 \le 1.5 \le 2 \le 2$ holds (right-endpoint tags on the first and last pieces, the midpoint on the middle one). $n = 3$, norm $\max\{0.5, 1, 0.5\} = 1$.
>
> (b) No. There are two subintervals but both tags $0.2$ and $0.7$ lie in the first one, $[0, 1]$; no tag lies in $[1, 2]$.
>
> (c) Yes: these are the left endpoints of the three subintervals, each of length $\frac23$. $n = 3$, norm $\frac23$.
>
> (d) No: a partition of $[0, 2]$ must start at $x_0 = 0$. This is a partition of $[0.5, 2]$, not of $[0, 2]$.

> **Solution 10.2**
>
> The widths are $1$, $0.5$, $1.5$. Values: $f(0) = 0$, $f(1) = 2$, $f(1.5) = 2.25$, $f(3) = 0$, and at the midpoints $f(0.5) = 1.25$, $f(1.25) = 3.75 - 1.5625 = 2.1875$, $f(2.25) = 6.75 - 5.0625 = 1.6875$.
>
> Left: $0 \cdot 1 + 2 \cdot 0.5 + 2.25 \cdot 1.5 = 0 + 1 + 3.375 = 4.375$. Right: $2 \cdot 1 + 2.25 \cdot 0.5 + 0 \cdot 1.5 = 2 + 1.125 + 0 = 3.125$. Midpoint: $1.25 \cdot 1 + 2.1875 \cdot 0.5 + 1.6875 \cdot 1.5 = 1.25 + 1.09375 + 2.53125 = 4.875$.
>
> FTC with $F(x) = \frac{3x^2}{2} - \frac{x^3}{3}$: $\int_0^3 f = \frac{27}{2} - 9 = 4.5$. The errors are $-0.125$, $-1.375$, $+0.375$.
>
> Corollary 10.5 with $\lVert \underline{x} \rVert = 1.5$ guarantees an error of at most $\omega_f(1.5)(3 - 0) \le 3 \cdot 1.5 \cdot 3 = 13.5$. True, but useless for so coarse a partition; the corollary is designed for small norms.

> **Solution 10.3**
>
> (a) All subintervals have length $h$, so $\lVert \underline{x}^{(r)} \rVert = \frac{b - a}{r}$.
>
> (b) The tags are $\xi_k = a + kh$, so $f(\xi_k) = \alpha a + \beta + \alpha k h$ and
>
> $\displaystyle S_f = \sum_{k=1}^r (\alpha a + \beta + \alpha k h)\,h = (\alpha a + \beta)\,rh + \alpha h^2 \sum_{k=1}^r k = (\alpha a + \beta)(b - a) + \alpha h^2\frac{r(r+1)}{2}$.
>
> Since $h^2 \frac{r(r+1)}{2} = \frac{(b - a)^2}{r^2}\cdot\frac{r(r+1)}{2} = \frac{(b - a)^2}{2}\big(1 + \frac1r\big)$, the limit laws give $\lim_{r\to\infty} S_f = (\alpha a + \beta)(b - a) + \frac{\alpha(b - a)^2}{2}$. Simplify: $\alpha(b - a)\big(a + \frac{b - a}{2}\big) + \beta(b - a) = \alpha(b - a)\frac{a + b}{2} + \beta(b - a) = \alpha\frac{b^2 - a^2}{2} + \beta(b - a)$.
>
> (c) $h = \frac12$, $\alpha a + \beta = 1$: $S_f = 1 \cdot 2 + \frac{2 \cdot 4}{2}\cdot\frac54 = 2 + 5 = 7$. Directly: tags $1.5, 2, 2.5, 3$ give $f$-values $2, 3, 4, 5$, and $\frac12(2 + 3 + 4 + 5) = 7$. The limit is $2 \cdot \frac{9 - 1}{2} - 2 = 8 - 2 = 6$; the error at $r = 4$ is $\frac{\alpha(b - a)^2}{2r} = 1$.
>
> (d) $f$ is continuous and the norms $\frac{b - a}{r}$ tend to 0, so by Theorem 10.1 this particular sequence of Riemann sums converges to $\int_a^b f$. Hence $\int_a^b f = \alpha\frac{b^2 - a^2}{2} + \beta(b - a)$.

> **Solution 10.4**
>
> With $x_k = \xi_k = \frac kr$ and widths $\frac1r$: $S_r = \sum_{k=1}^r \frac{k^3}{r^3}\cdot\frac1r = \frac{1}{r^4}\Big(\frac{r(r+1)}{2}\Big)^2 = \frac{(r+1)^2}{4r^2} = \frac14\Big(1 + \frac1r\Big)^2$.
>
> As $r \to \infty$, $S_r \to \frac14$, and since the norms $\frac1r \to 0$, Theorem 10.1 gives $\int_0^1 x^3\,dx = \frac14$. For $r = 10$: $S_{10} = \frac{121}{400} = 0.3025$. (The identity for $\sum k^3$ follows by induction: adding $(r+1)^3$ to $\frac{r^2(r+1)^2}{4}$ gives $\frac{(r+1)^2(r^2 + 4r + 4)}{4} = \frac{(r+1)^2(r+2)^2}{4}$.)

> **Solution 10.5**
>
> Use $\underline{x}^{(r)} = \{0, \frac1r, \ldots, 1\}$. On the first subinterval $[0, \frac1r]$ choose the tag $\xi_1 = \frac{1}{r^2}$, which lies in $(0, \frac1r]$ for $r \ge 1$; choose the other tags arbitrarily. The first term is $g(\xi_1)\cdot\frac1r = r^2 \cdot \frac1r = r$, and every other term is positive because $g > 0$ on $(0, 1]$. So $S_g \ge r \to \infty$.
>
> If $g$ had an integral $I$ in the sense of Theorem 10.1, this sequence of Riemann sums (norms $\frac1r \to 0$) would converge to the real number $I$; but it is unbounded, and convergent sequences are bounded (Chapter 4). So no such $I$ exists. The failing hypothesis is continuity on $[0, 1]$: $g$ is not continuous at 0 (it is not even bounded near 0).

> **Solution 10.6**
>
> (a) On $[-1, 2]$, $\lvert x^2 - y^2 \rvert = \lvert x - y\rvert\,\lvert x + y \rvert$. The pair $x = 2 - \eta$, $y = 2$ (allowed when $\eta \le 3$) gives $4 - (2 - \eta)^2 = 4\eta - \eta^2$. For an upper bound, name the points so that $\lvert x \rvert \le \lvert y \rvert$; then the difference is $y^2 - x^2$ with $\lvert y \rvert \le 2$ and $\lvert y \rvert - \lvert x \rvert \le \lvert x - y \rvert \le \eta$. Writing $Y = \lvert y \rvert$, $X = \lvert x \rvert \ge \max\{0, Y - \eta\}$, the computation of Worked example 10.3 bounds $Y^2 - X^2$ by $4\eta - \eta^2$ for $\eta \le 2$. So $\omega_f(\eta) = 4\eta - \eta^2$ for $0 < \eta \le 2$. Since $f$ takes values in $[0, 4]$, $\omega_f \le 4$, and $\omega_f(2) = 4$ already; by monotonicity $\omega_f(\eta) = 4$ for $\eta \ge 2$. (The answer coincides with that on $[0, 2]$: the worst place is the right end in both cases.)
>
> (b) For $0 \le x < y \le \pi$ with $t = y - x$: $\sin y - \sin x = 2\cos\frac{x + y}{2}\sin\frac t2$. Here $\frac{x + y}{2} = x + \frac t2 \in [\frac t2, \pi - \frac t2]$, so $\lvert\cos\frac{x+y}{2}\rvert \le \cos\frac t2$, and $\lvert \sin y - \sin x \rvert \le 2\sin\frac t2\cos\frac t2 = \sin t$, with equality at $x = 0$. Taking the supremum over $0 < t \le \eta$: $\omega_f(\eta) = \sin\eta$ for $0 < \eta \le \frac\pi2$ and $\omega_f(\eta) = 1$ for $\eta \ge \frac\pi2$. Note that $\sin\eta$ decreases after $\frac\pi2$, but $\omega_f$ cannot, because the supremum is over *all* distances up to $\eta$.
>
> (c) For $\frac1{10} \le x < y \le 1$, $\frac1x - \frac1y$ is largest, for a given gap $y - x \le \eta$, when $x$ is as small as possible and the gap as large as possible: $x = \frac1{10}$, $y = \frac1{10} + \eta$ (allowed for $\eta \le \frac9{10}$), giving $10 - \frac{1}{0.1 + \eta} = \frac{100\eta}{1 + 10\eta}$. (Indeed $\frac1x - \frac1y = \frac{y - x}{xy}$ increases as $x$ decreases with $y - x$ fixed, and increases with the gap.) For $\eta \ge \frac9{10}$, $\omega_f(\eta) = 10 - 1 = 9$. Example values: $\omega_f(0.1) = 5$, $\omega_f(0.01) = \frac{1}{1.1} \approx 0.909$.
>
> All three tend to 0 as $\eta \to 0$, as Theorem I requires. In (c) the initial slope is $100$, the steepness of $\frac1x$ at $x = \frac1{10}$; on $(0, 1]$ the modulus would be infinite.

> **Solution 10.7**
>
> (a) If $0 < \eta_1 \le \eta_2$, every pair with $\lvert x - y \rvert \le \eta_1$ also has $\lvert x - y \rvert \le \eta_2$, so the set defining $\omega_f(\eta_1)$ is contained in the set defining $\omega_f(\eta_2)$. The supremum of a subset is at most the supremum of the larger set (Chapter 2), so $\omega_f(\eta_1) \le \omega_f(\eta_2)$.
>
> (b) If $\lvert x - y \rvert \le \eta$ then $\lvert f(x) - f(y) \rvert \le L\lvert x - y \rvert \le L\eta$; so $L\eta$ is an upper bound and $\omega_f(\eta) \le L\eta$. By Corollary 10.5, $\lvert S_f(\underline{x}, \underline{\xi}) - \int_a^b f \rvert \le \omega_f(\lVert \underline{x} \rVert)(b - a) \le L\lVert \underline{x} \rVert(b - a)$.
>
> (c) $f'$ is continuous on $[a, b]$, so $L = \max\lvert f' \rvert$ exists (Min–Max theorem). For $x < y$ the Mean Value Theorem gives a $c \in (x, y)$ with $f(y) - f(x) = f'(c)(y - x)$, so $\lvert f(y) - f(x) \rvert \le L\lvert y - x \rvert$. For $x^2$ on $[0, 2]$, $L = 4$, matching $\omega_f(\eta) \le 4\eta$ from Worked example 10.3.

> **Solution 10.8**
>
> (a) For the uniform partition, $\lVert \underline{x} \rVert = \frac1n$, and Corollary 10.5 bounds the error by $\sqrt{1/n}\cdot 1$. We need $\frac{1}{\sqrt n} < 0.01$, i.e. $\sqrt n > 100$, i.e. $n > 10\,000$. The smallest certified $n$ is $10\,001$.
>
> (b) By FTC with $F(x) = \frac23 x^{3/2}$, $\int_0^1\sqrt x\,dx = \frac23 \approx 0.666667$. The error of the right-endpoint sum is $0.671463 - 0.666667 = 0.004796$, already below $0.01$ with only 100 pieces (it is positive because $\sqrt x$ is increasing, so right endpoints overestimate). The guarantee is pessimistic because $\omega_f$ is a worst case over the whole interval: the bound $\sqrt\eta$ comes from the steep stretch at $x = 0$, but only one subinterval sits there. On the other 99 subintervals $\sqrt x$ varies by much less than $\sqrt{1/n}$. Corollary 10.5 charges every subinterval the worst rate.

> **Solution 10.9**
>
> Let $G(x) = \int_a^x f$ for $x \in [a, b]$. By the Min–Max theorem $\lvert f \rvert \le B$ for some $B$. For $a \le y < x \le b$, additivity gives $G(x) - G(y) = \int_y^x f$, so by Theorem 10.8, $\lvert G(x) - G(y) \rvert \le B(x - y)$. Thus $G$ is Lipschitz, hence continuous. (Alternatively, $G$ is differentiable by FTC part 2, hence continuous.)
>
> Let $x \in [a, b]$. By density of the rationals (Chapter 3) there are rationals $q_m \in [a, b]$ with $q_m \to x$ (for example, a rational in $(x - \frac1m, x) \cap [a, b]$ or $(x, x + \frac1m) \cap [a, b]$, whichever is nonempty). By hypothesis $G(q_m) = 0$, and by continuity $G(x) = \lim G(q_m) = 0$. So $G = 0$ on $[a, b]$. By FTC part 2, $f = G' = 0$ everywhere on $[a, b]$.

> **Solution 10.10**
>
> (a) Let $E(y) = \int_0^y e^{s^2}\,ds$ for $y \in \mathbb{R}$ (with the conventions when $y < 0$). On any interval $[-R, R]$, $E(y) = \int_{-R}^y e^{s^2}\,ds - \int_{-R}^0 e^{s^2}\,ds$, so by FTC part 2, $E'(y) = e^{y^2}$. By additivity, $\int_{-x}^x e^{s^2}\,ds = E(x) - E(-x)$. By the chain rule,
>
> $\displaystyle \frac{d}{dx}\int_{-x}^x e^{s^2}\,ds = E'(x) - E'(-x)\cdot(-1) = e^{x^2} + e^{(-x)^2} = 2e^{x^2}$.
>
> (b) Let $A(y) = \int_1^y \frac{ds}{1 + s^2}$; by FTC part 2 (on any interval containing 1 and $y$), $A'(y) = \frac{1}{1 + y^2}$. Then $H(x) = A(x^3)$ and the chain rule gives $H'(x) = \frac{1}{1 + x^6}\cdot 3x^2 = \frac{3x^2}{1 + x^6}$, so $H'(1) = \frac32$.

> **Solution 10.11**
>
> (a) $\int_0^3 x^2\,dx = 9$, so we need $c^2 \cdot 3 = 9$, $c^2 = 3$, and $c = \sqrt3 \approx 1.732$ (the root $-\sqrt3$ is outside $[0, 3]$).
>
> (b) $\int_0^\pi \sin x\,dx = 2$, so $\sin c = \frac2\pi \approx 0.6366$. On $[0, \pi]$ this has two solutions, $c = \arcsin\frac2\pi \approx 0.6901$ and $c = \pi - \arcsin\frac2\pi \approx 2.4515$. The theorem asserts existence of *some* $c$; the point need not be unique.

> **Solution 10.12**
>
> Multiply the equation by $u$: $u''(x)u(x) = V(x)u(x)^2$. Both sides are continuous, so integrate over $[a, b]$. On the left, integrate by parts with $f = u'$ (so $f' = u''$) and $g = u$, both continuously differentiable because $u$ is twice continuously differentiable:
>
> $\displaystyle \int_a^b u''u = \big[u'u\big]_a^b - \int_a^b u'u' = \big(u'(b)\cdot 0 - u'(a)\cdot 0\big) - \int_a^b (u')^2 = -\int_a^b (u')^2$.
>
> So $-\int_a^b (u')^2 = \int_a^b Vu^2$, that is, $\int_a^b (u')^2 + \int_a^b Vu^2 = 0$. Both integrands are continuous and nonnegative ($V \ge 0$), so both integrals are $\ge 0$ (Theorem 10.8); as they add to 0, both are 0. By Theorem 10.10, $(u')^2 = 0$ on $[a, b]$, so $u' = 0$, so $u$ is constant (Mean Value Theorem), and $u(a) = 0$ gives $u = 0$.
>
> Counterexample with $V < 0$: on $[0, 1]$ take $V(x) = -\pi^2$ and $u(x) = \sin(\pi x)$. Then $u'' = -\pi^2\sin(\pi x)$, so $-u'' + Vu = \pi^2\sin(\pi x) - \pi^2\sin(\pi x) = 0$, and $u(0) = u(1) = 0$, yet $u(\frac12) = 1 \ne 0$. The step "$\int Vu^2 \ge 0$" is exactly what fails.

> **Solution 10.13**
>
> (a) First with $g = x^2$, $f' = \cos x$, $f = \sin x$: $\int_0^{\pi/2} x^2\cos x\,dx = \big[x^2\sin x\big]_0^{\pi/2} - \int_0^{\pi/2} 2x\sin x\,dx = \frac{\pi^2}{4} - 2\int_0^{\pi/2} x\sin x\,dx$.
>
> Then with $g = x$, $f' = \sin x$, $f = -\cos x$: $\int_0^{\pi/2} x\sin x\,dx = \big[-x\cos x\big]_0^{\pi/2} + \int_0^{\pi/2}\cos x\,dx = 0 + [\sin x]_0^{\pi/2} = 1$.
>
> So $\int_0^{\pi/2} x^2\cos x\,dx = \frac{\pi^2}{4} - 2 \approx 0.4674$. Sanity check: the integrand is between 0 and $\frac{\pi^2}{4}\cdot 1$ on an interval of length $\frac\pi2$, and $0.4674$ is in $[0, 3.88]$.
>
> (b) With $g = x$, $f' = e^x$, $f = e^x$: $\int_0^1 xe^x\,dx = \big[xe^x\big]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1$.

> **Solution 10.14**
>
> Hypotheses: $f$ is a polynomial, so it and $f'(x) = 3x^2 - \pi^2$ are continuous; $f(\pi) = \pi^3 - \pi^3 = 0 = f(-\pi)$.
>
> Sine coefficients. Integrate by parts as in the proof; the boundary term vanishes since $f(\pm\pi) = 0$: $a_n = \frac{1}{n\pi}\int_{-\pi}^{\pi}(3x^2 - \pi^2)\cos(nx)\,dx$. From Worked example 10.10, $\int_{-\pi}^{\pi}x^2\cos(nx)\,dx = \pi b_n(x^2) = \frac{4\pi(-1)^n}{n^2}$, and $\int_{-\pi}^{\pi}\cos(nx)\,dx = 0$. So $a_n = \frac{1}{n\pi}\cdot\frac{12\pi(-1)^n}{n^2} = \frac{12(-1)^n}{n^3}$.
>
> Cosine coefficients. $b_n = -\frac{1}{n\pi}\int_{-\pi}^{\pi}(3x^2 - \pi^2)\sin(nx)\,dx$. From Worked example 10.10, $\int_{-\pi}^{\pi}x^2\sin(nx)\,dx = \pi a_n(x^2) = 0$, and $\int_{-\pi}^{\pi}\sin(nx)\,dx = \big[-\frac{\cos(nx)}{n}\big]_{-\pi}^{\pi} = 0$. So $b_n = 0$.
>
> Bound: $\lvert a_1 \rvert = 12$, while $\frac{K}{\pi} = \frac{8\sqrt3\,\pi^2}{9} \approx 15.195$. Indeed $12 \le 15.195$. The coefficients decay like $\frac{1}{n^3}$: the smoother the periodic extension, the faster the decay (here the extension even has matching derivatives $f'(\pm\pi) = 2\pi^2$).

> **Solution 10.15**
>
> (a) $\varphi(x) = 1 + x^2$ on $[1, 2]$ has $\varphi' = 2x > 0$, $\varphi(1) = 2$, $\varphi(2) = 5$, and the integrand is $f(\varphi(x))\varphi'(x)$ with $f(u) = u^{-2}$, continuous on $[2, 5]$. So the integral is $\int_2^5 u^{-2}\,du = \big[-\frac1u\big]_2^5 = -\frac15 + \frac12 = \frac{3}{10}$.
>
> (b) Take $g(x) = \cos x$ on $[0, \frac\pi3]$, continuously differentiable with $g' = -\sin x$, $g(0) = 1$, $g(\frac\pi3) = \frac12$, and $f(s) = s^2$. The integrand is $\sin x\cos^2 x = -f(g(x))g'(x)$. By Theorem 10.16,
>
> $\displaystyle \int_0^{\pi/3}\sin x\cos^2x\,dx = -\int_1^{1/2} s^2\,ds = \int_{1/2}^1 s^2\,ds = \frac{1 - 1/8}{3} = \frac{7}{24}$.
>
> Check: $\big(-\frac{\cos^3x}{3}\big)' = \cos^2x\sin x$, so the integral is $-\frac{(1/2)^3}{3} + \frac13 = -\frac{1}{24} + \frac{8}{24} = \frac{7}{24} \approx 0.2917$.

> **Solution 10.16**
>
> (a) False: $f(x) = x$ on $[-1, 1]$ has $\int_{-1}^1 x\,dx = \frac12 - \frac12 = 0$ but $f \ne 0$. Theorem 10.10 needs $f \ge 0$.
>
> (b) True: $g - f$ is continuous, nonnegative, and has integral $\int g - \int f = 0$ (linearity), so $g - f = 0$ by Theorem 10.10.
>
> (c) True: by FTC part 2, $G(x) = \int_a^x f$ satisfies $G' = f$ on $[a, b]$.
>
> (d) False: $f = -1$ has $\lvert\int_a^b f\rvert = b - a = \int_a^b\lvert f\rvert$. The correct statement is that $f$ does not change sign: if $\int f \ge 0$, then $\int(\lvert f\rvert - f) = 0$ with $\lvert f\rvert - f \ge 0$ continuous, so $f = \lvert f\rvert \ge 0$ by Theorem 10.10; if $\int f < 0$, the same argument with $\lvert f\rvert + f$ gives $f \le 0$.

> **Solution 10.17**
>
> Let $h = \frac{b - a}{n}$ and $x_k = a + kh$. By additivity and the constant case, $\int_a^b f - L_n = \sum_{k=1}^n\Big(\int_{x_{k-1}}^{x_k} f(t)\,dt - f(x_{k-1})h\Big) = \sum_{k=1}^n \int_{x_{k-1}}^{x_k}\big(f(t) - f(x_{k-1})\big)\,dt$.
>
> For $t \in [x_{k-1}, x_k]$ the Mean Value Theorem gives $\lvert f(t) - f(x_{k-1})\rvert \le M(t - x_{k-1})$. By the triangle inequality and monotonicity for integrals, each term is at most $\int_{x_{k-1}}^{x_k} M(t - x_{k-1})\,dt = M\big[\frac{(t - x_{k-1})^2}{2}\big]_{x_{k-1}}^{x_k} = \frac{Mh^2}{2}$ in absolute value (FTC). Summing $n$ terms: $\lvert L_n - \int_a^b f\rvert \le \frac{nMh^2}{2} = \frac{M(b - a)^2}{2n}$.
>
> Comparison: Exercise 10.7 gives $\omega_f(\eta) \le M\eta$, so Corollary 10.5 yields $M\cdot\frac{b - a}{n}\cdot(b - a) = \frac{M(b - a)^2}{n}$, twice as large. The improvement comes from using that $f(t)$ is close to $f(x_{k-1})$ when $t$ is near the left end, instead of charging the worst variation across the whole subinterval.
>
> Test: $f = x^2$ on $[0, 2]$, $M = 4$, $n = 4$: the bound is $\frac{4\cdot 4}{8} = 2$. The left sum is $1.75$ (Worked example 10.2) and $\int_0^2 x^2 = \frac83$, so the actual error is $\frac83 - 1.75 = \frac{11}{12} \approx 0.917 \le 2$.

## 10.14 Summary

The Riemann integral is a *definition* of signed area, built from the only areas we trust, those of rectangles. Cut $[a, b]$ by a partition, choose a tag in each piece, and add up the rectangles to get a Riemann sum $S_f(\underline{x}, \underline{\xi}) = \sum f(\xi_k)(x_k - x_{k-1})$. The integral is the number that *every* sequence of Riemann sums approaches when the norm of the partitions tends to zero, whatever the tags. For a general function there is no such number; for a continuous function on a closed bounded interval there always is.

The existence proof is a chain of three ideas. Uniform continuity says the modulus of continuity $\omega_f(\eta)$ tends to zero (Theorem I). Refinements show that two Riemann sums can differ by at most $\big(\omega_f(\lVert\underline{x}\rVert) + \omega_f(\lVert\underline{x}'\rVert)\big)(b - a)$, regardless of tags (Theorems II and III). So Riemann sums of fine partitions form a Cauchy sequence, and completeness of $\mathbb{R}$ supplies the limit. As a bonus, every single Riemann sum is within $\omega_f(\lVert\underline{x}\rVert)(b - a)$ of the integral.

The integral inherits the algebra of finite sums: it is linear, additive over adjacent intervals, monotone, satisfies $m_f(b - a) \le \int_a^b f \le M_f(b - a)$ and $\lvert\int f\rvert \le \int\lvert f\rvert$, and a nonnegative continuous function with zero integral is identically zero. The Fundamental Theorem of Calculus links the integral to the derivative in both directions, and its corollaries, integration by parts and change of variables, are the integral forms of the product rule and the chain rule.

- Partition, norm, tag: $a = x_0 < \cdots < x_n = b$, $\lVert\underline{x}\rVert = \max(x_k - x_{k-1})$, $x_{k-1} \le \xi_k \le x_k$.
- Existence (Theorem 10.1): for $f \in C([a, b])$, $S_f(\underline{x}^{(r)}, \underline{\xi}^{(r)}) \to \int_a^b f$ whenever $\lVert\underline{x}^{(r)}\rVert \to 0$; one convenient sequence suffices to compute it.
- Modulus of continuity: $\omega_f(\eta) = \sup\{\lvert f(x) - f(y)\rvert : \lvert x - y\rvert \le \eta\}$, which tends to 0 on $[a, b]$; error bound $\lvert S_f - \int f\rvert \le \omega_f(\lVert\underline{x}\rVert)(b - a)$.
- Properties: linearity, additivity, $m_f(b - a) \le \int f \le M_f(b - a)$, monotonicity, $\lvert\int f\rvert \le \int\lvert f\rvert$; conventions $\int_a^a f = 0$, $\int_b^a f = -\int_a^b f$.
- FTC: $\int_a^b F' = F(b) - F(a)$ when $F' = f$ is continuous; $G(x) = \int_a^x f$ has $G' = f$.
- Integration by parts: $\int_a^b f'g = [fg]_a^b - \int_a^b fg'$; it proves the Riemann–Lebesgue lemma $a_n, b_n \to 0$.
- Change of variables: $\int_{\varphi(a)}^{\varphi(b)} f(u)\,du = \int_a^b f(\varphi(x))\varphi'(x)\,dx$ for continuously differentiable $\varphi$ and continuous $f$.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 20, "Definition of Riemann Sums" (lecture notes, Riemann part, and the Riemann part of the video transcript; the Taylor part belongs to Chapter 9): Remark 7 (Riemann integration as the first rigorous theory of area, inverse of differentiation, incomplete; Section 10.1); Definitions 8 to 12 (Definitions 10.1 to 10.4) and Example 11 (Worked example 10.1); Question 13. From the transcript: the insistence that the integral is a theory we interpret as area rather than a pre-existing notion; the remark that a general function has no Riemann integral and that the exact characterisation needs measure theory; the remark on Lebesgue integration as a completion.
- Lecture 21, "The Riemann Integral of a Continuous Function" (lecture notes and video transcript): Theorem 1 and Remark 2 (Theorem 10.1 and uniqueness); Definition 3 (Definition 10.5); Theorems 5, 6, 9 = Theorems I, II, III with proofs (Theorems 10.2 to 10.4; the sign slip in the proof of Theorem III is corrected); Definition 7 and Remark 8 (Definition 10.6); the existence proof via Claims 1 and 2 (Section 10.7); Notation 10 and Theorem 11 (Theorem 10.6). From the transcript: the modulus of continuity of $\alpha x + \beta$ and the inequality $\lvert f(x) - f(y)\rvert \le \omega_f(\lvert x - y\rvert)$.
- Lecture 22, "The Fundamental Theorem of Calculus, Integration by Parts, and Change of Variable Formula" (lecture notes and video transcript): Theorem 1 (Theorem 10.7), Theorem 2 (Theorem 10.8), Theorem 3 (Theorem 10.9), Remark 4 (conventions), Theorem 5 and its proof (Theorem 10.12), Theorem 7 (Theorem 10.13), Lemma 9 and Definition 10 (Lemma 10.14; the missing factor $\frac1\pi$ restored and the sine case written out), Theorem 11 (Theorem 10.15). From the transcript: $\int_a^b 1 = b - a$ as the first computed integral, the two readings of the FTC (computing integrals, solving $G' = f$), the Mean Value Theorem's role in part 1, the ranking of integration by parts after the triangle inequality, the "burden" description, and the threefold use of the FTC in change of variables.
- Assignment 11, Problem 5 (Exercise 10.3, adapted).
- Assignment 12, Problem 1(a) (Theorem 10.10), Problem 1(b) (Exercise 10.12), Problem 2 = Lebl Exercise 5.3.1 (Exercise 10.10(a)), Problem 3 = Lebl Exercise 5.3.9 (Exercise 10.9). Problems 4 and 5 (Lebl Exercises 6.1.2 and 6.1.5) concern pointwise and uniform convergence and belong with Chapter 11.

Supplementary (assigned reading): Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 5.1 "The Riemann integral" (the Darboux approach via lower and upper sums, Section 10.7), Section 5.2 "Properties of the integral" (linearity, monotonicity, Theorem 5.2.9 on functions with finitely many discontinuities), Section 5.3 "Fundamental theorem of calculus" (Theorem 5.3.5, the general change of variables used as Theorem 10.16; Example 5.3.7, the warning in Section 10.12; Exercises 5.3.1 and 5.3.9).

Author-supplied (beyond the course): the numbers in all worked examples except Worked example 10.1's first part; the Dirichlet-function illustration in Section 10.4 (the function itself is from Lecture 15); the moduli of continuity of $x^2$, $\sqrt x$, $\sin x$ and $\frac1x$; the remark on the failure of Theorem I on $(0, 1]$; Corollary 10.5 and Worked example 10.5; the sum-of-squares computation of $\int_0^b x^2$; Theorem 10.11 (mean value theorem for integrals) as a stated result; the modulus-of-continuity form of the FTC part 2 estimate; the second proof of FTC part 1 via antiderivatives; the displacement and distance application; the quarter-disc computation; Worked examples 10.10 and 10.11; Exercises 10.1, 10.2, 10.4 to 10.8, 10.10(b), 10.11, 10.13 to 10.17, the counterexample in Exercise 10.12, and all solutions; the figures and interactives.
