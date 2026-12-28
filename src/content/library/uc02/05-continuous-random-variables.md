## 5.1 A number that no list can hold

A shuttle bus comes to your stop at some moment between 8:00 and 8:10, and you have no idea when. Call the arrival time $X$, measured in minutes after 8:00. The value of $X$ can be any real number between 0 and 10: 3.7 minutes, 3.7001 minutes, $\pi$ minutes. Ask a sensible question: what is the probability that the bus arrives at *exactly* 3.7 minutes, not 3.70000001 and not 3.69999999? If every instant in the window were equally likely and the window held, say, one million distinguishable instants, each would get probability one in a million. Refine the clock and the number shrinks further. In the idealised model where time is a continuum, the only consistent answer is that each single instant has probability 0. Yet the probability that the bus arrives *sometime* in the window is 1.

This looks like a paradox, and it breaks the main tool of Chapter 4. A probability mass function $p_X(x)$ lists the probability of each value. If every value has probability 0, the list says nothing, and adding up zeros can never produce 1. Lecture 8 of 6.041SC (Tsitsiklis) opens the new unit by posing the same task: keep everything we did for discrete random variables, but find the version that works when values fill the real line, in his words, "at some level, it's all the same," and at another it is harder "because when things are continuous, calculus comes in."

The resolution is an old idea from physics. A metal bar has a mass, but no single point of the bar has a mass. What a point has is a *density*: grams per centimetre. To get a mass you pick a piece of the bar and integrate the density over it. Probability of a continuous random variable works the same way. One unit of probability is spread over the real line, we describe how thickly it lies at each place, and we get the probability of an interval by integrating.

This chapter develops that idea in the following order. Section 5.2 defines the probability density function (PDF). Section 5.3 translates expectation and variance, and Section 5.4 studies the simplest density, the uniform. Section 5.5 introduces the cumulative distribution function (CDF), which handles discrete and continuous variables with one piece of notation. Sections 5.6 to 5.9 study the exponential law, how conditioning acts on a PDF, and the memorylessness that makes the exponential special. Sections 5.10 and 5.11 introduce the normal law and the technique of standardization. Section 5.12 treats *mixed* random variables, which are neither discrete nor continuous.

Throughout, $X$ is a random variable on a sample space $\Omega$ with a probability law $P$ (Chapter 1), and everything about conditioning and independence comes from Chapter 2. Chapter 4 supplies the discrete vocabulary that we now translate: PMF, expectation, variance, the expected value rule and total expectation.

## 5.2 Probability density functions

### The definition

A random variable $X$ is **continuous** if there is a function $f_X$, called its **probability density function** (PDF), such that for every interval $[a, b]$

$$
P(a \le X \le b) = \int_a^b f_X(x)\,dx .
$$

Read it as: *the probability that $X$ falls in an interval is the area under the density curve above that interval.* The subscript $X$ says which random variable the density belongs to, and $x$ is a dummy variable. This is an *implicit* definition: Tsitsiklis points out that a variable is called continuous precisely when probabilities can be computed this way.

Compare with Chapter 4. For a discrete variable, $P(a \le X \le b) = \sum_{a \le x \le b} p_X(x)$. The pattern is "sums become integrals, PMFs become PDFs". Almost every formula of Chapter 4 survives with that substitution.

A density cannot be an arbitrary function. Two requirements come from the axioms of Chapter 1:

1. **Non-negativity:** $f_X(x) \ge 0$ for all $x$, since otherwise some interval would get negative probability.
2. **Normalization:** $\displaystyle\int_{-\infty}^{\infty} f_X(x)\,dx = 1$, since $X$ takes some real value with certainty. In the mass picture, the total mass is one unit.

For a set $B$ more general than an interval (for example a union of intervals) we write $P(X \in B) = \int_B f_X(x)\,dx$. The lecture says this holds for "nice" sets and does not define nice, because that is a technical topic in measure theory. Unions of intervals are always nice, and that is all we need.

### Single points have probability zero

Take $a = b$. Then $P(X = a) = \int_a^a f_X(x)\,dx = 0$: the area above a single point is zero. So for a continuous random variable *every individual value has probability 0*, and therefore it does not matter whether endpoints are included:

$$
P(a \le X \le b) = P(a < X \le b) = P(a \le X < b) = P(a < X < b).
$$

For a discrete variable these four probabilities differ in general (Chapter 4 was careful about it); for a continuous variable they coincide.

Probability 0 does not mean impossible. After the bus arrives, $X$ has *some* value, and that value had probability 0 beforehand. This is the one place where the analogy with sums needs care. The probability of an interval is *not* obtained by adding up the probabilities of its points (that would give 0); it is obtained by integrating the density, and the integral of a density over an interval can be positive even though every single point carries probability 0.

### What the height of the density means

If not a probability, what is $f_X(x)$? Take a small width $\delta > 0$. Then

$$
P(x \le X \le x + \delta) = \int_x^{x+\delta} f_X(s)\,ds \approx f_X(x)\cdot \delta .
$$

The approximation holds at every $x$ where $f_X$ is continuous (which, for the densities in this chapter, is everywhere except at a few break points): for small $\delta$ the density hardly changes across the short interval, so the area is nearly a rectangle with base $\delta$ and height $f_X(x)$. Rearranged, $f_X(x) \approx P(x \le X \le x + \delta)/\delta$: **the density is probability per unit length**. In the units of the bus example, if $X$ is measured in minutes, $f_X$ is measured in probability per minute.

Two consequences follow, both stressed in the lecture:

- A density is *not* bounded by 1. If $X$ is measured in hours instead of minutes, all values shrink by a factor 60 and densities grow by a factor 60. Only the total *area* must equal 1.
- A larger density at $x_1$ than at $x_2$ means that short intervals near $x_1$ are more probable than equally short intervals near $x_2$. It says nothing about the probability of the points themselves, which are both 0.

> **Worked example 5.1: normalizing a density and computing probabilities**
>
> A random variable $X$ has density $f_X(x) = c\,x^2$ for $0 \le x \le 3$ and $f_X(x) = 0$ otherwise. Find $c$, then $P(1 \le X \le 2)$, then $P(X > 2.5)$.
>
> Normalization: $\int_0^3 c\,x^2\,dx = c\,\dfrac{3^3}{3} = 9c$, which must equal 1, so $c = 1/9$.
>
> Then $P(1 \le X \le 2) = \displaystyle\int_1^2 \frac{x^2}{9}\,dx = \frac{2^3 - 1^3}{27} = \frac{7}{27} \approx 0.259$.
>
> For the tail, $P(X > 2.5) = \displaystyle\int_{2.5}^{3} \frac{x^2}{9}\,dx = \frac{27 - 15.625}{27} = \frac{11.375}{27} \approx 0.421$.
>
> Sanity check on the shape: the density $x^2/9$ rises from 0 at $x = 0$ to 1 at $x = 3$, so the probability crowds toward 3. The interval $[2.5, 3]$ has length 0.5, and its probability 0.421 is more than $0.5/3 \approx 0.167$, which is what a flat density would give. Note also that the density reaches the value 1 at $x = 3$. On a narrower range it would exceed 1: the same shape $c\,x^2$ on $[0, 2]$ needs $c = 3/8$ and reaches $1.5$ at $x = 2$, which is allowed.

The figure below shows a density, the area that gives $P(a \le X \le b)$, and the thin strip of width $\delta$ whose area is about $f_X(x)\,\delta$.

<!-- visual:f5-1 -->

Look at the left panel: the shaded region is the probability of the event $\{a \le X \le b\}$, and the total area under the whole curve is 1. In the right panel the strip is magnified. Notice how little the curve changes across the strip, which is exactly why "height times width" is a good estimate of its area.

## 5.3 Expectation and variance of a continuous random variable

### Expectation

Chapter 4 defined $E[X] = \sum_x x\,p_X(x)$, the centre of gravity of the PMF. Translate: replace the sum by an integral and the PMF by the PDF,

$$
E[X] = \int_{-\infty}^{\infty} x\,f_X(x)\,dx .
$$

The interpretation is unchanged. It is the centre of gravity of the mass picture under the density curve, and it is the long-run average of many independent draws of $X$ (a statement the course proves later as a limit theorem). Whenever the density is symmetric about a point and the mean exists, the centre of gravity is that point (the warning at the end of this section shows a symmetric density whose mean does not exist).

### The expected value rule

For a function $g$ of $X$, Chapter 4's Theorem 4.1 said you can compute $E[g(X)]$ without first finding the PMF of $g(X)$. The same holds here:

$$
E[g(X)] = \int_{-\infty}^{\infty} g(x)\,f_X(x)\,dx .
$$

The reason is the same slicing argument as in the discrete case: cut the line into slices of width $\delta$; on the slice at $x$ the variable $g(X)$ is near $g(x)$ (for a continuous $g$) and the slice has probability about $f_X(x)\,\delta$; summing $g(x)\,f_X(x)\,\delta$ over slices gives a Riemann sum for the integral. (A complete proof for arbitrary $g$ needs the derived-distribution machinery that the course develops in later lectures.) In particular, with $g(x) = ax + b$ we get linearity, $E[aX + b] = a\,E[X] + b$, exactly as before.

### Variance

The **variance** is again the expected squared distance from the mean. With $\mu = E[X]$,

$$
\operatorname{var}(X) = E\big[(X - \mu)^2\big] = \int_{-\infty}^{\infty} (x - \mu)^2 f_X(x)\,dx ,
$$

and the **standard deviation** is $\sigma_X = \sqrt{\operatorname{var}(X)}$, measured in the same units as $X$. The convenient formula from Chapter 4 still holds, and the proof is a three-line computation that uses nothing about discreteness:

$$
\begin{aligned}
\operatorname{var}(X) &= \int (x - \mu)^2 f_X(x)\,dx = \int x^2 f_X(x)\,dx - 2\mu \int x f_X(x)\,dx + \mu^2 \int f_X(x)\,dx \\
&= E[X^2] - 2\mu\cdot\mu + \mu^2 \cdot 1 = E[X^2] - (E[X])^2 .
\end{aligned}
$$

The three integrals are $E[X^2]$ (expected value rule with $g(x) = x^2$), $E[X] = \mu$, and the normalization integral $1$. Similarly $\operatorname{var}(aX + b) = a^2 \operatorname{var}(X)$: adding $b$ shifts the picture without changing its spread, and multiplying by $a$ stretches distances by $|a|$, so squared distances by $a^2$.

> **Worked example 5.2: mean and variance for the density $x^2/9$ on $[0, 3]$**
>
> Using $f_X(x) = x^2/9$ on $[0,3]$ from Example 5.1:
>
> $E[X] = \displaystyle\int_0^3 x\cdot\frac{x^2}{9}\,dx = \frac{1}{9}\cdot\frac{3^4}{4} = \frac{9}{4} = 2.25$.
>
> $E[X^2] = \displaystyle\int_0^3 x^2\cdot\frac{x^2}{9}\,dx = \frac{1}{9}\cdot\frac{3^5}{5} = \frac{27}{5} = 5.4$.
>
> $\operatorname{var}(X) = \dfrac{27}{5} - \left(\dfrac{9}{4}\right)^2 = \dfrac{432 - 405}{80} = \dfrac{27}{80} = 0.3375$, so $\sigma_X \approx 0.581$.
>
> The expected value rule with $g(x) = 1/x$ gives $E[1/X] = \displaystyle\int_0^3 \frac{1}{x}\cdot\frac{x^2}{9}\,dx = \int_0^3 \frac{x}{9}\,dx = \frac{1}{2}$. Compare $1/E[X] = 4/9 \approx 0.444$. They differ: in general $E[g(X)] \ne g(E[X])$, and the rule tells you the right way to compute the left side.
>
> Sanity check: the mean 2.25 lies between 0 and 3, to the right of the midpoint 1.5, as the density piles up near 3.

> **Warning (beyond the course): the mean may not exist**
>
> The integral $\int x f_X(x)\,dx$ is only meaningful when $\int |x| f_X(x)\,dx$ is finite. For the density $f(x) = 1/(\pi(1 + x^2))$ the tails are so heavy that $\int |x| f(x)\,dx$ diverges, and the mean is undefined. Every density used in this chapter has finite mean and variance.

## 5.4 The continuous uniform law

### Why it is the first example

If you know only that a quantity lies somewhere in $[a, b]$ and have no reason to prefer any part of the interval, the natural model gives intervals of equal length equal probability. Tsitsiklis's wording: being uniform means that intervals of the same length have the same probability, so no interval is more likely than any other. That forces the density to be constant on $[a, b]$ and 0 outside. The constant is fixed by normalization: $\int_a^b c\,dx = c(b - a) = 1$, so

$$
f_X(x) = \begin{cases} \dfrac{1}{b - a}, & a \le x \le b,\\[2mm] 0, & \text{otherwise.}\end{cases}
$$

The lecture adds a dry remark: "if you don't want to lose one point in your exam, you have to say that it's also 0, otherwise." A density must be specified on the whole real line.

### Mean and variance

By symmetry the centre of gravity is the midpoint, $E[X] = (a + b)/2$. A direct calculation confirms it:

$$
E[X] = \int_a^b \frac{x}{b - a}\,dx = \frac{b^2 - a^2}{2(b - a)} = \frac{(b - a)(b + a)}{2(b - a)} = \frac{a + b}{2}.
$$

For the variance, let $L = b - a$ be the length and substitute $y = x - (a + b)/2$, which moves the interval to $[-L/2, L/2]$ and does not change spread:

$$
\operatorname{var}(X) = \frac{1}{L}\int_{-L/2}^{L/2} y^2\,dy = \frac{1}{L}\cdot\frac{2\,(L/2)^3}{3} = \frac{L^3/12}{L} = \frac{(b - a)^2}{12}.
$$

The standard deviation is $(b - a)/\sqrt{12}$, proportional to the width of the interval, as intuition demands. Check with the discrete cousin from Chapter 4: a uniform on $m$ consecutive integers has variance $(m^2 - 1)/12$, which approaches $m^2/12$, i.e. $(b-a)^2/12$ with $b - a \approx m$, for large $m$.

> **Worked example 5.3: a uniform waiting time**
>
> A tram is equally likely to arrive at any moment in the next 30 minutes, so $X \sim \text{Uniform}[0, 30]$ with density $1/30$.
>
> Probability you wait more than 20 minutes: $P(X > 20) = \int_{20}^{30} \frac{dx}{30} = \frac{10}{30} = \frac{1}{3}$.
>
> Mean $E[X] = 15$ minutes. Variance $\dfrac{30^2}{12} = 75$, standard deviation $5\sqrt{3} \approx 8.66$ minutes.
>
> Using the expected value rule, the expected squared wait is $E[X^2] = \operatorname{var}(X) + (E[X])^2 = 75 + 225 = 300$. Check by integration: $\int_0^{30} x^2/30\,dx = 30^3/90 = 300$.

Assumption to remember: the uniform law needs a *bounded* interval. There is no uniform law on the whole real line, because a constant density has infinite total area unless it is 0.

## 5.5 The cumulative distribution function

### One notation for every random variable

So far we have a PMF for discrete variables and a PDF for continuous ones, and any theorem about "all random variables" would need two proofs. Tsitsiklis introduces a single object that works for both. The **cumulative distribution function** (CDF) of $X$ is

$$
F_X(x) = P(X \le x), \qquad x \in \mathbb{R}.
$$

It records, for every $x$, how much probability has accumulated to the left of $x$ (including $x$ itself). Capital $F$ with subscript $X$ is the CDF; lower-case $f_X$ is the PDF. The two are computed differently but mean the same thing in both cases:

$$
F_X(x) = \sum_{k \le x} p_X(k) \quad\text{(discrete)}, \qquad F_X(x) = \int_{-\infty}^{x} f_X(t)\,dt \quad\text{(continuous)}.
$$

In the continuous formula the integration variable is renamed $t$ because $x$ is already the upper limit.

### Properties that hold for every CDF

1. $F_X$ never decreases: more room to the left can only add probability.
2. $F_X(x) \to 0$ as $x \to -\infty$ and $F_X(x) \to 1$ as $x \to +\infty$.
3. $P(a < X \le b) = F_X(b) - F_X(a)$, since $\{X \le b\}$ is the disjoint union of $\{X \le a\}$ and $\{a < X \le b\}$.
4. The size of a jump at $x$ equals $P(X = x)$, and at a jump the CDF takes the *upper* value, because $F_X(x) = P(X \le x)$ includes the event $\{X = x\}$.

Property 4 is the one students most often get wrong, so see it in an example. Let $X$ take the values 1, 2 and 4 with probabilities $1/4$, $1/2$ and $1/4$. Then $F_X(x) = 0$ for $x < 1$; $F_X(x) = 1/4$ for $1 \le x < 2$; $F_X(x) = 3/4$ for $2 \le x < 4$; and $F_X(x) = 1$ for $x \ge 4$. In particular $F_X(1) = 1/4$ and not 0, and $P(X = 2) = F_X(2) - F_X(2^-) = 3/4 - 1/4 = 1/2$ (here $F_X(2^-)$ is the value just to the left of 2). The graph is a staircase.

For a continuous variable there are no point masses, so there are no jumps: $F_X$ is a continuous curve that starts at 0, rises, and settles at 1. Where the density is large the curve is steep, and where the density is zero the curve is flat.

### From CDF to PDF, and back

Since $F_X(x) = \int_{-\infty}^x f_X(t)\,dt$, the fundamental theorem of calculus gives

$$
f_X(x) = \frac{dF_X}{dx}(x) \quad\text{at every } x \text{ where } f_X \text{ is continuous}.
$$

In practice we go the other way: differentiate $F_X$ wherever the derivative exists, and the result is a valid density for $X$. At a corner of the CDF the derivative does not exist, and the density there is ambiguous. That does not matter: changing a density at a single point changes no integral, hence no probability. You can leave the value at the corner unspecified, or choose either one-sided value.

For a uniform variable on $[0, 1]$, the CDF rises along the line $F_X(x) = x$ from 0 to 1 and then stays at 1. Its derivative is 1 on $(0, 1)$ and 0 outside, which is the uniform density, with undefined values at the two corners.

### Calculating a CDF from a PDF: keep track of the ranges

Recitation 8 (problem 1) and the recitation video "Calculating a Cumulative Distribution Function" make a practical point: the integration is rarely hard, but the bookkeeping is. If the density is zero in some ranges and non-zero in others, the CDF has one formula per range. The reliable procedure is:

1. Find the constants of the density by normalization.
2. Split the real line at every point where the density formula changes.
3. For each range, compute $F_X(x) = F_X(\text{left end}) + \int_{\text{left end}}^{x} f_X(t)\,dt$. Carrying the accumulated probability from the previous range avoids restarting at $-\infty$.
4. Check continuity at each split point, check that $F_X$ is 0 on the far left and 1 on the far right.

> **Worked example 5.4: a triangular density**
>
> A variable $X$ has density $f_X(x) = c\,x$ for $0 \le x \le 2$, $f_X(x) = c\,(4 - x)$ for $2 < x \le 4$, and 0 otherwise. Find $c$, the CDF, $P(1 \le X \le 3)$ and the median.
>
> Normalization: the graph is a triangle with base 4 and height $2c$, so the area is $\tfrac{1}{2}\cdot 4 \cdot 2c = 4c = 1$, giving $c = 1/4$. (Integrating gives the same: $\int_0^2 \tfrac{x}{4}dx = \tfrac12$ and $\int_2^4 \tfrac{4 - x}{4}dx = \tfrac12$.)
>
> Ranges: $x < 0$, $0 \le x \le 2$, $2 < x \le 4$, $x > 4$.
>
> For $x < 0$: $F_X(x) = 0$. For $0 \le x \le 2$: $F_X(x) = \displaystyle\int_0^x \frac{t}{4}\,dt = \frac{x^2}{8}$, so $F_X(2) = \tfrac12$.
>
> For $2 < x \le 4$: $F_X(x) = \dfrac12 + \displaystyle\int_2^x \frac{4 - t}{4}\,dt = \dfrac12 + \Big[t - \dfrac{t^2}{8}\Big]_2^x = \dfrac12 + \Big(x - \dfrac{x^2}{8}\Big) - \dfrac32 = x - \dfrac{x^2}{8} - 1 = 1 - \dfrac{(4 - x)^2}{8}.$
>
> For $x > 4$: $F_X(x) = 1$.
>
> Checks: both pieces give $\tfrac12$ at $x = 2$, and the second piece gives $1$ at $x = 4$. Differentiating the second piece gives $1 - x/4 = (4 - x)/4$, the original density.
>
> Then $P(1 \le X \le 3) = F_X(3) - F_X(1) = \Big(1 - \tfrac18\Big) - \tfrac18 = \tfrac34$. The median $m$ solves $F_X(m) = \tfrac12$, so $m = 2$, and by symmetry $E[X] = 2$ too.

<!-- visual:f5-2 -->

The figure shows, for the staircase variable above, the triangular variable of Example 5.4 and a mixed variable (Section 5.12), the PMF or PDF above and the matching CDF below. Notice three things. The steep parts of a CDF line up with the tall parts of the density. A jump in a CDF sits exactly under a point mass. And in every case the CDF climbs from 0 to 1 and never goes down.

## 5.6 The exponential law

### The real problem

How long until a customer calls, a radioactive atom decays, a light bulb burns out or a packet is lost? These are *waiting times* for something that can happen at any instant with no schedule. A tram timetable would give a uniform on a bounded window; here there is no upper bound, and long waits are less likely than short ones: the density should decrease as the waiting time grows. The model for this situation is the **exponential random variable** with **rate** $\lambda > 0$, whose density is

$$
f_X(x) = \begin{cases} \lambda e^{-\lambda x}, & x \ge 0,\\ 0, & x < 0.\end{cases}
$$

The parameter $\lambda$ has units of "events per unit time", so $\lambda x$ is dimensionless and $\lambda e^{-\lambda x}$ is probability per unit time, as a density should be. The density starts at its highest value $\lambda$ at $x = 0$ and decays by a constant factor per unit time. The tail is the key quantity. For $x \ge 0$ the CDF is

$$
F_X(x) = \int_0^x \lambda e^{-\lambda t}\,dt = \Big[-e^{-\lambda t}\Big]_0^x = 1 - e^{-\lambda x},
$$

and so

$$
P(X > x) = e^{-\lambda x}, \qquad x \ge 0.
$$

For $x < 0$ the CDF is 0, so $F_X(x) = 0$ for $x<0$ and $F_X(x) = 1 - e^{-\lambda x}$ for $x \ge 0$. The recitation video starts with exactly this case analysis (the density is 0 for negative values, so only the range $x \ge 0$ needs an integral).

### The bridge from the geometric law

Chapter 4 studied the geometric law: the number of independent trials until the first success, with $P(\text{no success in } k \text{ trials}) = (1-p)^k$. Cut time into tiny slices of length $1/n$, so that the interval $[0, t]$ contains $nt$ slices (take $n$ large with $nt$ a whole number), and let each slice contain an event independently with probability $\lambda/n$, so that on average $\lambda$ events occur per unit time. The probability of no event in the whole interval is $(1 - \lambda/n)^{n t}$, which tends to $e^{-\lambda t}$ as $n \to \infty$. So the exponential is the continuous-time version of the geometric: "survive each tiny slice" becomes "survive for time $t$". The course makes this precise through the Poisson process; here we only use it as the explanation for why the same constant-factor decay, and later the same memorylessness, appear in both laws.

### Mean and variance by integration by parts

The mean is $E[X] = \int_0^\infty x\,\lambda e^{-\lambda x}\,dx$. Substitution does not remove the factor $x$, so we integrate by parts, $\int u\,dv = uv - \int v\,du$, with $u = x$ (it becomes simpler on differentiating) and $dv = \lambda e^{-\lambda x}dx$, so $v = -e^{-\lambda x}$:

$$
E[X] = \Big[-x e^{-\lambda x}\Big]_0^\infty + \int_0^\infty e^{-\lambda x}\,dx = 0 + \Big[-\frac{1}{\lambda}e^{-\lambda x}\Big]_0^\infty = \frac{1}{\lambda}.
$$

Why is the boundary term 0? At $x = 0$ the factor $x$ is 0. As $x \to \infty$, the product $x e^{-\lambda x} = x/e^{\lambda x}$ is a ratio of two quantities that both grow, but the exponential grows faster; by l'Hôpital's rule $\lim_{x\to\infty} x/e^{\lambda x} = \lim_{x\to\infty} 1/(\lambda e^{\lambda x}) = 0$. (The recitation says the same in words: the exponential "wins" because it decays way faster than $x$.)

For the variance we need $E[X^2]$. Integrate by parts with $u = x^2$ and the same $dv$:

$$
E[X^2] = \Big[-x^2 e^{-\lambda x}\Big]_0^\infty + \int_0^\infty 2x\,e^{-\lambda x}\,dx = 0 + \frac{2}{\lambda}\int_0^\infty x\,\lambda e^{-\lambda x}\,dx = \frac{2}{\lambda}\cdot E[X] = \frac{2}{\lambda^2}.
$$

The boundary term vanishes for the same reason (apply l'Hôpital's rule twice to $x^2/e^{\lambda x}$). The step in the middle writes $2x e^{-\lambda x} = (2/\lambda)\cdot x\,\lambda e^{-\lambda x}$, and the remaining integral is exactly the mean just computed. Therefore

$$
\operatorname{var}(X) = E[X^2] - (E[X])^2 = \frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2}.
$$

Summary: $E[X] = 1/\lambda$, $\operatorname{var}(X) = 1/\lambda^2$, $\sigma_X = 1/\lambda$. The standard deviation equals the mean. Check with units: if $\lambda = 2$ per hour, the mean wait is half an hour, which agrees with the intuition that events arriving at rate 2 per hour come about every 30 minutes.

<!-- visual:f5-3 -->

In the figure, three exponential densities with different rates are drawn together with their CDFs. A higher rate gives a taller, faster-decaying density, a CDF that climbs faster, and a smaller mean. Notice that the mean always sits to the right of the median $\ln 2/\lambda$: the long right tail pulls the mean upward.

> **Worked example 5.5: lifetime of a sensor**
>
> The lifetime $X$ of a sensor, in hours, is exponential with mean 40 hours, so $\lambda = 1/40 = 0.025$ per hour.
>
> $P(X > 60) = e^{-60/40} = e^{-1.5} \approx 0.2231$.
>
> $P(30 \le X \le 50) = F_X(50) - F_X(30) = e^{-30/40} - e^{-50/40} = e^{-0.75} - e^{-1.25} \approx 0.4724 - 0.2865 = 0.1859$.
>
> The median solves $1 - e^{-\lambda m} = 1/2$, so $m = \ln 2/\lambda = 40\ln 2 \approx 27.73$ hours.
>
> Standard deviation: $1/\lambda = 40$ hours.
>
> Sanity check: the median 27.7 is less than the mean 40, as the picture predicts. And the probability of lasting beyond the mean is $e^{-1} \approx 0.368$: only about 37% of sensors outlive their own average.

## 5.7 Conditioning a density on an event

### The problem

You learn something about the outcome: the bus has not come in the first 5 minutes, or the measurement is known to be at most 4. How does the density change? For a discrete variable, Chapter 4 renormalized the PMF to the event. The continuous version does the same thing with area.

### Definition and derivation

For an event $A$ with $P(A) > 0$ the **conditional PDF** of $X$ given $A$, written $f_{X \mid A}$, is the function satisfying $P(X \in B \mid A) = \int_B f_{X\mid A}(x)\,dx$ for all nice sets $B$. When $A$ is the event $\{X \in C\}$, the definition of conditional probability gives

$$
P(X \in B \mid A) = \frac{P(X \in B \cap C)}{P(X \in C)} = \int_{B} \frac{f_X(x)\,\mathbf{1}\{x \in C\}}{P(X \in C)}\,dx ,
$$

where the indicator $\mathbf{1}\{x \in C\}$ equals 1 when $x \in C$ and 0 otherwise. Reading off the integrand,

$$
f_{X\mid A}(x) = \begin{cases} \dfrac{f_X(x)}{P(A)}, & x \in C,\\[2mm] 0, & x \notin C.\end{cases}
$$

In words: *cut away the density outside $C$ and scale what remains by $1/P(A)$ so that the area is 1 again.* The shape inside $C$ is unchanged. The recitation on the mixed distribution makes the same observation: a uniform density conditioned on a sub-interval is simply "a scale version of the original density" on that sub-interval, with height $1/5$ when the interval has length 5.

Conditional expectation is the expectation of the conditional PDF: $E[X \mid A] = \int x f_{X\mid A}(x)\,dx$, and the expected value rule applies to it unchanged.

### The total expectation theorem

> **Theorem 5.1 (total expectation, continuous case)**
>
> If $A_1, \dots, A_n$ are disjoint events that together cover the sample space, each with positive probability, then $E[X] = \sum_{i=1}^{n} P(A_i)\,E[X \mid A_i]$.

**Proof.** Take any interval $[a, b]$. The total probability theorem (Chapter 2) and the definition of the conditional PDFs give
$$
P(a \le X \le b) = \sum_{i=1}^n P(A_i)\,P(a \le X \le b \mid A_i) = \sum_{i=1}^n P(A_i)\int_a^b f_{X\mid A_i}(x)\,dx = \int_a^b \Big(\sum_{i=1}^n P(A_i)\,f_{X\mid A_i}(x)\Big)dx .
$$
So the function $\sum_i P(A_i)\,f_{X\mid A_i}$ gives every interval the correct probability: it is a density of $X$, and we may use it in place of $f_X$. Multiply it by $x$ and integrate; a finite sum and an integral can be swapped, and $\int x\, f_{X\mid A_i}(x)\,dx = E[X \mid A_i]$, so $E[X] = \sum_i P(A_i)\,E[X \mid A_i]$. $\blacksquare$

Multiplying by $g(x)$ instead of $x$ in the last step gives, in the same way, $E[g(X)] = \sum_i P(A_i)\,E[g(X) \mid A_i]$. This is what the course calls the continuous total expectation theorem, and we will use it in Sections 5.8 and 5.12.

> **Worked example 5.6: a uniform split in two**
>
> $X$ is uniform on $[0, 12]$. Let $A_1 = \{X < 4\}$ and $A_2 = \{X \ge 4\}$, so $P(A_1) = 4/12 = 1/3$ and $P(A_2) = 2/3$.
>
> Given $A_1$: the density $\tfrac1{12}$ is cut to $[0, 4]$ and divided by $1/3$, giving $\tfrac14$. So $X \mid A_1$ is uniform on $[0, 4]$, with mean 2. Given $A_2$ the same argument gives uniform on $[4, 12]$ with density $\tfrac18$ and mean 8.
>
> Total expectation: $E[X] = \tfrac13\cdot 2 + \tfrac23\cdot 8 = \tfrac23 + \tfrac{16}{3} = 6$, the midpoint of $[0, 12]$, as it must be.

## 5.8 Memorylessness

### The statement and its proof

Suppose the lifetime $T$ of a light bulb is exponential with rate $\lambda$. Ariadne switches the bulb on, leaves, and returns after $s$ time units to find it still burning: the event $A = \{T > s\}$. How much longer will it last? Is a bulb that has survived $s$ units better, worse, or the same as a new one?

> **Theorem 5.2 (memorylessness of the exponential)**
>
> If $T$ is exponential with rate $\lambda$ and $s, t \ge 0$, then $P(T > s + t \mid T > s) = P(T > t) = e^{-\lambda t}$.

**Proof.** The event $\{T > s + t\}$ is contained in $\{T > s\}$, so $\{T > s + t\} \cap \{T > s\} = \{T > s + t\}$. Hence
$$
P(T > s + t \mid T > s) = \frac{P(T > s + t)}{P(T > s)} = \frac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t}. \qquad\blacksquare
$$

Equivalently, the conditional density of $T$ given $T > s$ is, by Section 5.7, $\lambda e^{-\lambda x}/e^{-\lambda s} = \lambda e^{-\lambda(x - s)}$ for $x > s$. That is the original density shifted $s$ units to the right: the **remaining lifetime $T - s$, given $T > s$, is again exponential with rate $\lambda$**. The course's lecture on the Poisson process puts it as "a used light bulb that hasn't yet burnt out is exactly as good as a new light bulb."

Compare with the discrete case: the geometric law has the same property (Chapter 4, Theorem 4.5), and the exponential is its continuous-time limit. Where does the analogy fail? It fails for almost every *other* law. A uniform lifetime on $[0, 10]$ is the opposite: a bulb that has survived 8 units has at most 2 left, so $P(T > 8 + 3 \mid T > 8) = 0 \ne P(T > 3) = 0.7$. Memorylessness is a special property, not a general feature of waiting times; bulbs that wear out are modelled by laws that are *not* exponential.

The interactive below lets you compare, for chosen $s$, the conditional tail $P(T > s + t \mid T > s)$ with the unconditional tail $P(T > t)$ for the exponential and the uniform.

<!-- visual:i5-1 -->

With the exponential selected the two curves coincide for every $s$; switch to the uniform and the conditional curve falls to zero earlier and earlier as $s$ grows.

### The absent-minded professor

> **Worked example 5.7: two appointments at the same time**
>
> A professor books two students at the same time. Appointment durations $T_1$ and $T_2$ are independent exponential with mean $m = 20$ minutes. The first student arrives on time (time 0), the second arrives $d = 8$ minutes late. If the professor takes students in order of arrival, what is the expected time $X$ from the first arrival until the second student leaves? (Adapted from Tutorial 4, problem 3, and the tutorial video "The Absent Minded Professor"; the numbers are changed.)
>
> A naive guess is $E[T_1] + E[T_2] = 40$ minutes. The wrinkle is that the professor may sit idle between the two students. Split into two scenarios.
>
> Scenario A: $T_1 \le d$. The first student leaves before the second arrives. Then the second appointment starts at time $d$ and $X = d + T_2$. Because $T_2$ is independent of $T_1$, conditioning on $A$ does not change it, so $E[X \mid A] = d + m = 28$. Its probability is $P(A) = 1 - e^{-d/m} = 1 - e^{-0.4}$.
>
> Scenario B: $T_1 > d$. The second student is already waiting when the first finishes, so the appointments run back to back and $X = T_1 + T_2$. By memorylessness, given $T_1 > d$ the remaining time $T_1 - d$ is again exponential with mean $m$, so $E[T_1 \mid B] = d + m$. Hence $E[X \mid B] = (d + m) + m = d + 2m = 48$. Its probability is $P(B) = e^{-0.4}$.
>
> Total expectation (Theorem 5.1) with $p = e^{-d/m}$: $E[X] = (d + m)(1 - p) + (d + 2m)\,p = d + m + m\,p = 28 + 20\,e^{-0.4} \approx 41.41$ minutes.
>
> Sanity checks: if $d \to 0$, then $p \to 1$ and $E[X] \to 2m = 40$, the naive answer. If $d$ is huge, $p \to 0$ and $E[X] \to d + m$, because the professor finishes the first student long before the second one arrives. For every $d$ the answer is at least both of these: $E[X] - (d + m) = m\,p > 0$, and $E[X] - 2m = d - m(1 - e^{-d/m}) \ge 0$ because $1 - e^{-u} \le u$. Here 41.41 exceeds both $d + m = 28$ and $2m = 40$; it is slightly above 40 because the 8-minute lateness sometimes leaves the professor idle.

## 5.9 Minima and maxima of independent exponentials

Two natural questions about several independent exponential waiting times are "when does the first one finish?" and "when do they all finish?". Both are answered by working with CDFs, as Recitation 8 (problem 3, parts d and e) does. Here "independent" is used in the sense of Chapter 2: events defined through different $X_i$, such as $\{X_1 > w\}$ and $\{X_2 > w\}$, are independent. (Chapter 6 defines independence of continuous random variables formally through joint densities.)

### The minimum

Let $X_1, \dots, X_n$ be independent exponentials with rates $\lambda_1, \dots, \lambda_n$ and let $W = \min\{X_1, \dots, X_n\}$. The minimum is *greater* than $w$ exactly when every $X_i$ is greater than $w$, and by independence

$$
P(W > w) = \prod_{i=1}^{n} P(X_i > w) = \prod_{i=1}^{n} e^{-\lambda_i w} = e^{-(\lambda_1 + \dots + \lambda_n)w}, \qquad w \ge 0.
$$

This is the tail of an exponential with rate $\lambda_1 + \dots + \lambda_n$. The trick is to work with the *tail*: the event $\{W \le w\}$ is "at least one is small", which does not factor, whereas "all are large" does. In words: **the first of several competing exponential clocks is itself exponential, and the rates add.** With $n$ identical clocks of rate $\lambda$ the minimum has mean $1/(n\lambda)$, which is $n$ times shorter than the mean of one clock.

### The maximum

For $Z = \max\{X_1, X_2, X_3\}$ with identical rate $\lambda$, the event $\{Z \le z\}$ happens exactly when all three are at most $z$ (if the largest is at most $z$ so are the others, and conversely), so for $z \ge 0$

$$
F_Z(z) = \big(1 - e^{-\lambda z}\big)^3, \qquad f_Z(z) = \frac{dF_Z}{dz} = 3\lambda e^{-\lambda z}\big(1 - e^{-\lambda z}\big)^2 .
$$

(The derivative uses the chain rule: $3(1 - e^{-\lambda z})^2$ times the derivative of the inside, $\lambda e^{-\lambda z}$.) The maximum is *not* exponential.

Its mean is found by expanding $(1 - u)^2 = 1 - 2u + u^2$ with $u = e^{-\lambda z}$, so $f_Z(z) = 3\lambda\big(e^{-\lambda z} - 2e^{-2\lambda z} + e^{-3\lambda z}\big)$. For $k = 1, 2, 3$, the integral $\int_0^\infty z\,\lambda e^{-k\lambda z}\,dz = \dfrac{1}{k^2 \lambda}$, because it equals $\tfrac1k \cdot\int z\,(k\lambda) e^{-(k\lambda) z}dz = \tfrac1k\cdot\tfrac{1}{k\lambda}$ (the mean of an exponential with rate $k\lambda$). Hence

$$
E[Z] = 3\Big(\frac{1}{\lambda} - \frac{2}{4\lambda} + \frac{1}{9\lambda}\Big) = 3\cdot\frac{18 - 9 + 2}{18\lambda} = \frac{11}{6\lambda}.
$$

Sanity check: $11/6 \approx 1.83$, so the slowest of three is about 1.83 times a single mean, between the mean of one clock (1) and three times that (3), and larger than the mean of the slowest of two, which is $3/(2\lambda) = 1.5/\lambda$ (Exercise 14).

### Who finishes first?

The probability that $X$ (rate $\lambda$) finishes before an independent $Y$ (rate $\mu$) comes from slicing $X$: the slice $[x, x+\delta]$ has probability about $\lambda e^{-\lambda x}\delta$, and in that case we need $Y > x$, which has probability $e^{-\mu x}$:

$$
P(X < Y) = \int_0^\infty \lambda e^{-\lambda x}\,e^{-\mu x}\,dx = \frac{\lambda}{\lambda + \mu}.
$$

(This is the continuous total probability theorem, used the same way in Tutorial 5, problem 1.) The faster clock is more likely to win, in proportion to its rate. For three independent clocks $X, Y, Z$ with rates $\lambda, \mu, \nu$, the first beats both others when it beats the minimum of the other two, and that minimum is exponential with rate $\mu + \nu$ (the minimum result above), so $P(X < \min\{Y, Z\}) = \lambda/(\lambda + \mu + \nu)$.

The full order uses the same slicing. Given that $X$ is near $x$, the event $X < Y < Z$ requires $x < Y < Z$. Slicing $Y$ in turn, $P(x < Y < Z) = \int_x^\infty \mu e^{-\mu y}\,e^{-\nu y}\,dy = \dfrac{\mu}{\mu + \nu}\,e^{-(\mu + \nu)x}$. Then

$$
P(X < Y < Z) = \int_0^\infty \lambda e^{-\lambda x}\cdot\frac{\mu}{\mu + \nu}\,e^{-(\mu + \nu)x}\,dx = \frac{\lambda}{\lambda + \mu + \nu}\cdot\frac{\mu}{\mu + \nu}.
$$

The answer factors in a telling way: the first factor is the chance that $X$ wins, and the second is the chance that $Y$ beats $Z$ in a fresh race. That is what memorylessness predicts: when the winner finishes, the two remaining clocks behave like new exponentials. (Applying memorylessness at the *random* finishing time needs the Poisson-process machinery of later lectures; the integral above avoids it.)

Check: with all rates equal this is $\tfrac13\cdot\tfrac12 = \tfrac16$, and by symmetry each of the $3! = 6$ finishing orders must have probability $1/6$. This is the "competing exponentials" problem of Recitation 15, which the course reads through the Poisson process; here we have derived it by direct integration.

> **Worked example 5.8: a system with three components in series**
>
> A system fails as soon as any one of its three independent components fails. The component lifetimes are exponential with means 100, 200 and 300 hours, so the rates are $1/100$, $1/200$, $1/300$ per hour.
>
> The system lifetime is the minimum, exponential with rate $\dfrac{1}{100} + \dfrac{1}{200} + \dfrac{1}{300} = \dfrac{6 + 3 + 2}{600} = \dfrac{11}{600}$ per hour, so its mean is $600/11 \approx 54.5$ hours.
>
> The probability that component 1 is the one that fails first is $\dfrac{1/100}{11/600} = \dfrac{6}{11} \approx 0.545$.
>
> Sanity check: the system is shorter-lived than every component (54.5 < 100), and the three "who fails first" probabilities $6/11$, $3/11$ and $2/11$ add to 1.

## 5.10 The normal law

### Why this law matters

The normal (or Gaussian) law is, in Tsitsiklis's words, "the most important distribution there is in all of probability theory." The reason, which the course proves later as the central limit theorem, is this: if a quantity is the sum of many small independent random contributions, then, whatever the shape of the individual contributions, the sum is approximately normal. Measurement noise, the total of many small errors and the count of heads in a very long run of coin flips all behave this way. For now we take the law as given and learn its properties.

### The standard normal

Start from the simplest bell. The function $x^2/2$ is a parabola with minimum 0 at $x = 0$. Take the negative exponential, $e^{-x^2/2}$: it equals 1 at $x = 0$ and falls off quickly on both sides, symmetric about 0, because the exponential of a growing negative number collapses. To make the area equal 1 we need a constant in front. The **standard normal** density, written $N(0, 1)$, is

$$
f_Z(z) = \phi(z) = \frac{1}{\sqrt{2\pi}}\,e^{-z^2/2}.
$$

**Why the constant is $1/\sqrt{2\pi}$.** Let $I = \int_{-\infty}^\infty e^{-x^2/2}dx$. The integral has no elementary antiderivative, but its square can be computed by passing to the plane:

$$
I^2 = \int_{-\infty}^{\infty}\!\!\int_{-\infty}^{\infty} e^{-(x^2 + y^2)/2}\,dx\,dy = \int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta = 2\pi\Big[-e^{-r^2/2}\Big]_0^\infty = 2\pi .
$$

The middle step changes to polar coordinates, where $x^2 + y^2 = r^2$ and the area element is $r\,dr\,d\theta$; the extra factor $r$ is exactly what lets us integrate $e^{-r^2/2}r$ in closed form. So $I = \sqrt{2\pi}$ and the density integrates to 1. (This is the "calculus exercise" the lecture mentions; it uses double integrals from multivariable calculus, which we take for granted here.)

**Mean and variance.** The density $\phi$ is even ($\phi(-z) = \phi(z)$) and $z\phi(z)$ is odd, so the mean, which integrates an odd function over a symmetric range, is 0. For the variance use $\phi'(z) = -z\,\phi(z)$ and integrate by parts with $u = z$, $dv = z\phi(z)\,dz$, $v = -\phi(z)$:

$$
E[Z^2] = \int_{-\infty}^\infty z\cdot z\phi(z)\,dz = \Big[-z\phi(z)\Big]_{-\infty}^{\infty} + \int_{-\infty}^\infty \phi(z)\,dz = 0 + 1 = 1.
$$

The boundary term vanishes because $z e^{-z^2/2} \to 0$ in both directions. So $\operatorname{var}(Z) = 1 - 0^2 = 1$.

### The general normal $N(\mu, \sigma^2)$

To centre the bell at $\mu$ replace $z$ by $x - \mu$. To widen it by a factor $\sigma > 0$ divide by $\sigma$ inside the parabola, and divide by $\sigma$ in front to keep the area equal to 1:

$$
f_X(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x - \mu)^2/(2\sigma^2)}.
$$

A small $\sigma$ makes the parabola steep and the bell narrow and tall; a large $\sigma$ makes it wide and low. (Substituting $z = (x - \mu)/\sigma$, $dx = \sigma\,dz$, turns the integral of this density into $\int \phi(z)\,dz = 1$, so it is a valid density.) The next result shows that $\mu$ is the mean and $\sigma^2$ the variance, and more.

> **Theorem 5.3 (linear functions of a normal)**
>
> Let $X \sim N(\mu, \sigma^2)$ and $Y = aX + b$ with $a \ne 0$. Then $Y \sim N(a\mu + b,\ a^2\sigma^2)$.

**Proof.** We compute the density of $Y$ from its CDF. Suppose first $a > 0$. Then $F_Y(y) = P(aX + b \le y) = P\big(X \le (y - b)/a\big) = F_X\big((y - b)/a\big)$. Differentiate with the chain rule:

$$
f_Y(y) = \frac{1}{a}\,f_X\!\Big(\frac{y - b}{a}\Big) = \frac{1}{a\sigma\sqrt{2\pi}}\exp\!\Big(-\frac{\big((y - b)/a - \mu\big)^2}{2\sigma^2}\Big) = \frac{1}{a\sigma\sqrt{2\pi}}\exp\!\Big(-\frac{(y - (a\mu + b))^2}{2a^2\sigma^2}\Big).
$$

The last expression is exactly the $N(a\mu + b, a^2\sigma^2)$ density, since the standard deviation is $a\sigma$. If $a < 0$, the inequality flips: $F_Y(y) = 1 - F_X\big((y - b)/a\big)$ (using that $X$ has no point masses), the derivative is $-\tfrac1a f_X(\cdot) = \tfrac{1}{|a|}f_X(\cdot)$, and the same algebra gives the same density with $|a|\sigma$ in place of $a\sigma$. $\blacksquare$

The lecture explains the idea in words: multiplying by a constant rescales the axis, adding a constant moves the bell, and a bell stays a bell. Two consequences. First, apply the theorem to a standard normal $Z$ with $a = \sigma$, $b = \mu$: $\mu + \sigma Z$ has the $N(\mu, \sigma^2)$ density, so an $N(\mu, \sigma^2)$ variable has the same distribution as $\mu + \sigma Z$, and linearity with $E[Z] = 0$, $\operatorname{var}(Z) = 1$ gives mean $\mu$ and variance $\sigma^2$. This justifies the names of the two parameters. Second, the standardized variable $(X - \mu)/\sigma$ is standard normal (take $a = 1/\sigma$, $b = -\mu/\sigma$, giving mean $0$ and variance $1$).

<!-- visual:i5-2 -->

Use the interactive to see the effect of $\mu$ and $\sigma$ on the bell and to read off the probability of an interval together with the corresponding interval for the standardized variable. Try $\sigma = 2$ and move the interval by one standard deviation at a time.

## 5.11 Calculating normal probabilities

### Standardization and the table

The CDF of the standard normal is written $\Phi(x) = P(Z \le x) = \int_{-\infty}^x \phi(t)\,dt$. It has **no closed form**, so values are tabulated once and for all. The lecture notes that tabulating every mean and variance would produce an enormous table, but one table for the standard normal suffices, thanks to standardization:

$$
X \sim N(\mu, \sigma^2) \quad\Longrightarrow\quad Z = \frac{X - \mu}{\sigma} \sim N(0, 1), \qquad P(X \le x) = \Phi\!\Big(\frac{x - \mu}{\sigma}\Big).
$$

The value $(x - \mu)/\sigma$ is the number of standard deviations $x$ lies above the mean (the "normalized score"). Tables usually list only $x \ge 0$. For negative arguments use symmetry: the area to the left of $-x$ equals the area to the right of $x$, so

$$
\Phi(-x) = 1 - \Phi(x).
$$

A few values, to four decimals (the same values as the standard normal table in the Lecture 8 slides):

| $x$ | 0.25 | 0.50 | 1.00 | 1.50 | 1.645 | 1.96 | 2.00 | 2.50 | 3.00 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi(x)$ | 0.5987 | 0.6915 | 0.8413 | 0.9332 | 0.9500 | 0.9750 | 0.9772 | 0.9938 | 0.9987 |

(The entries at 1.645 and 1.96 are the familiar 95% and 97.5% points; 1.645 falls between the rows of a table printed at two decimals, so its value is computed from the exact CDF.) The probability of lying within one, two, three standard deviations of the mean is $2\Phi(k) - 1$ for $k = 1, 2, 3$, i.e. 0.6827, 0.9545, 0.9973 when $\Phi$ is computed to more digits. Doubling the rounded four-decimal entries gives 0.6826, 0.9544, 0.9974; the last digit is rounding noise.

> **Worked example 5.9: a lecture example, and a test score**
>
> (a) $X \sim N(2, 16)$, so $\mu = 2$ and $\sigma = 4$. Then $P(X \le 3) = P\big(\tfrac{X - 2}{4} \le \tfrac{3 - 2}{4}\big) = \Phi(0.25) = 0.5987$, the lecture's calculation.
>
> (b) A test score is $N(70, 100)$ ($\sigma = 10$). Then $P(X \le 85) = \Phi(1.5) = 0.9332$. For $P(60 \le X \le 80)$ the standardized limits are $-1$ and $1$: $\Phi(1) - \Phi(-1) = \Phi(1) - (1 - \Phi(1)) = 2(0.8413) - 1 = 0.6826$. (With the more precise table value $\Phi(1) = 0.84134$ the answer is 0.6827; rounding to four decimals before doubling costs 0.0001.) And $P(X > 90) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.
>
> (c) $Y \sim N(3, 16)$. $P(1 \le Y \le 7) = \Phi\big(\tfrac{7 - 3}{4}\big) - \Phi\big(\tfrac{1 - 3}{4}\big) = \Phi(1) - \Phi(-0.5) = 0.8413 - (1 - 0.6915) = 0.8413 - 0.3085 = 0.5328$.
>
> Sanity checks: part (b)'s 0.68 matches the one-standard-deviation rule; part (c)'s interval extends 1 standard deviation above the mean but only half a standard deviation below, so its probability (0.53) is less than 0.68.

Because $X$ is continuous, $P(X \le x)$ and $P(X < x)$ are the same, so you never need to worry about whether an inequality at a boundary is strict. This is what the tutorial "Normal Probability Calculation" says when it puts in the equal sign "because $x$ is continuous, it doesn't matter."

### Application: reading a noisy bit

Binary messages are transmitted over a noisy channel. A symbol 0 or 1 is sent with equal probability, encoded as a signal value $X$, and the receiver sees $Y = X + N$ where the noise $N$ is normal with mean 0 and variance $\sigma^2$, independent of $X$. The receiver decodes "1" if $Y \ge 0$ and "0" otherwise. This is the model of Problem Set 5, problem 4, with different numbers below.

> **Worked example 5.10: probability of a decoding error**
>
> Suppose symbol 0 is sent as $X = -3$ and symbol 1 as $X = +3$, with noise $N \sim N(0, 4)$ so $\sigma = 2$.
>
> Given that $X = 3$ was sent, an error occurs when $Y = 3 + N < 0$, i.e. $N < -3$. Standardize: $P(N < -3) = \Phi(-3/2) = \Phi(-1.5) = 1 - 0.9332 = 0.0668$. By symmetry the same holds when $X = -3$ is sent, so the overall error probability is $p = 0.0668$.
>
> To improve reliability, send the symbol three times, with independent noises on each copy, and decode by majority vote. The majority is wrong when at least 2 of the 3 copies are wrong: exactly two wrong has probability $3p^2(1 - p)$ and all three wrong has probability $p^3$ (a binomial count from Chapter 4). So $P(\text{error}) = 3p^2(1 - p) + p^3 \approx 3(0.0668)^2(0.9332) + (0.0668)^3 \approx 0.0125 + 0.0003 = 0.0128$.
>
> The repetition code cuts the error rate from about 6.7% to about 1.3%. A caveat: this assumes the noise on different copies is independent; if a burst of interference hit all three copies at once, the improvement would disappear.

## 5.12 Mixed distributions

### Neither discrete nor continuous

Some random variables have both a discrete and a continuous part. Tsitsiklis's example: you flip a fair coin; on heads you receive exactly half a dollar, on tails you spin a wheel that pays a uniformly distributed amount between 0 and 1 dollar. The payoff has probability $1/2$ of being exactly $0.5$ dollars. So it is not continuous (a continuous variable gives probability 0 to every point), and it is not discrete (it also takes values throughout an interval). The lecture calls such a variable a **mixed** random variable. Its picture is a point mass sitting on top of a spread-out density; in the lecture's image, an object that "weighs half a pound, but ... takes zero space" sits on one point, and another "half-pound of probability" is spread uniformly over the interval.

There is no PDF for such a variable, nor a PMF; the course does not use impulse functions to unify them. But the CDF $F_X(x) = P(X \le x)$ is perfectly well defined for every random variable. For a mixed variable it has **increasing continuous stretches** where the density part accumulates probability, and **jumps** where there is a point mass, of height equal to the mass. In the coin and wheel example the CDF rises linearly from 0 at slope $1/2$ (half of the probability is spread uniformly), jumps by $1/2$ at $x = 0.5$, and then continues to rise at slope $1/2$ until it reaches 1 at $x = 1$.

### The method: condition on the cases

Recitation 8, problem 2, and the video "A Mixed Distribution Example" compute the CDF and the mean by splitting into a partition of events, each simple on its own, and applying the total probability theorem and the total expectation theorem. The same method works for any mixed variable. One remark on hypotheses: Theorem 5.1 was proved for a continuous $X$, but the formula $E[X] = \sum_i P(A_i)\,E[X \mid A_i]$ holds equally when some of the conditional laws are discrete (for instance a single point mass, where $E[X \mid A_i]$ is just that point) and the others have conditional densities. It follows by the same bookkeeping as Theorem 4.4 (for the discrete pieces) and Theorem 5.1 (for the continuous ones), and the recitation uses it in exactly this form.

> **Worked example 5.11: waiting for a shuttle, then giving up**
>
> You arrive at a stop. With probability $1/2$ a shuttle is already waiting, and you board with no wait. Otherwise the next shuttle arrives after a time $U$ uniformly distributed on $[0, 12]$ minutes, but you will not wait more than 4 minutes: if no shuttle has come by then, you take a scooter. Let $X$ be your waiting time. (Adapted from Recitation 8, problem 2, with the numbers changed.)
>
> Partition: $B_1$, a shuttle is waiting (probability $1/2$, and $X = 0$); $B_2$, no shuttle waiting and $U < 4$ (probability $\tfrac12\cdot\tfrac{4}{12} = \tfrac16$, and $X = U$); $B_3$, no shuttle waiting and $U \ge 4$ (probability $\tfrac12\cdot\tfrac{8}{12} = \tfrac13$, and $X = 4$ exactly). The three probabilities add to $\tfrac12 + \tfrac16 + \tfrac13 = 1$.
>
> Given $B_2$, $X = U$ conditioned on $U < 4$, so (Section 5.7) $X \mid B_2$ is uniform on $[0, 4]$ with density $1/4$.
>
> **CDF.** For $x < 0$: $F_X(x) = 0$. For $x \ge 4$: $F_X(x) = 1$. For $0 \le x < 4$, total probability gives $F_X(x) = P(B_1)\cdot 1 + P(B_2)\cdot\tfrac{x}{4} + P(B_3)\cdot 0 = \tfrac12 + \tfrac{1}{6}\cdot\tfrac{x}{4} = \tfrac12 + \tfrac{x}{24}$. (Given $B_3$, $X = 4$, which is not at most $x$ when $x < 4$.) Look at the shape: a jump of $1/2$ at $x = 0$ (the point mass of $B_1$), a straight rise from $1/2$ to $\tfrac12 + \tfrac4{24} = \tfrac23$ on $[0, 4)$, and a second jump of $\tfrac13$ at $x = 4$ up to 1 (the point mass of $B_3$).
>
> **Mean and variance.** Total expectation: $E[X] = \tfrac12\cdot 0 + \tfrac16\cdot 2 + \tfrac13\cdot 4 = \tfrac13 + \tfrac43 = \tfrac53$ minutes, using $E[X \mid B_2] = 2$, the midpoint of $[0, 4]$. For the second moment, $E[X^2 \mid B_2] = \int_0^4 x^2\cdot\tfrac14\,dx = \tfrac{16}{3}$, so $E[X^2] = \tfrac16\cdot\tfrac{16}{3} + \tfrac13\cdot 16 = \tfrac{8}{9} + \tfrac{16}{3} = \tfrac{56}{9}$ and $\operatorname{var}(X) = \tfrac{56}{9} - \tfrac{25}{9} = \tfrac{31}{9} \approx 3.44$.
>
> Probabilities from the CDF: $P(X \le 2) = \tfrac12 + \tfrac{2}{24} = \tfrac{7}{12}$; $P(0 < X < 4) = F_X(4^-) - F_X(0) = \tfrac23 - \tfrac12 = \tfrac16$, which is $P(B_2)$, as it should be.

<!-- visual:f5-4 -->

In the figure the left panel shows the "mass picture": two point masses (arrows, with their weights) and the flat piece of density $1/24$ over $(0, 4)$. The right panel shows the CDF. Notice that the jumps sit at the point masses, that the CDF is not continuous, yet it still climbs from 0 to 1, and that the area of the flat piece, $4 \cdot \tfrac1{24} = \tfrac16$, is exactly the total height gained by the sloping part.

For a mixed variable the mean combines both parts: $E[X] = \sum_{\text{point masses}} x\,P(X = x) + \int x\,f_{\text{cont}}(x)\,dx$, where $f_{\text{cont}}$ is the density of the continuous part, whose total area is less than 1. That is what Example 5.11 computed: $0\cdot\tfrac12 + 4\cdot\tfrac13 + \int_0^4 x\cdot\tfrac{1}{24}dx = \tfrac43 + \tfrac13 = \tfrac53$.

## 5.13 The constellation of concepts

Tsitsiklis closes Lecture 8 by laying the discrete and continuous vocabularies side by side. The dictionary below summarises how the objects correspond; only the symbols of probability change ($p$ for masses and $f$ for densities), and sums turn into integrals.

| Concept | Discrete | Continuous |
|---|---|---|
| Probability law | PMF $p_X(x) = P(X = x)$ | PDF $f_X(x)$, with $P(a \le X \le b) = \int_a^b f_X$ |
| Interpretation | probability of a value | probability per unit length |
| Normalization | $\sum_x p_X(x) = 1$ | $\int f_X(x)\,dx = 1$ |
| Expectation | $\sum_x x\,p_X(x)$ | $\int x\,f_X(x)\,dx$ |
| Expected value rule | $\sum_x g(x)\,p_X(x)$ | $\int g(x)\,f_X(x)\,dx$ |
| Variance | $E[X^2] - (E[X])^2$ | $E[X^2] - (E[X])^2$ |
| CDF | $\sum_{k \le x} p_X(k)$, a staircase | $\int_{-\infty}^x f_X$, continuous |
| Conditioning on an event | $p_{X \mid A}$ | $f_{X \mid A}$ |

What remains is the column of *several* random variables: joint PMFs and conditional PMFs have continuous counterparts, joint and conditional densities. These are the subject of the next chapter.

## 5.14 Exercises

1. **(Concept)** True or false, with a reason or counterexample. (a) A PDF $f_X$ satisfies $f_X(x) \le 1$ for every $x$. (b) If $P(X = 3) = 0$ for a continuous random variable $X$, then $X$ can never take the value 3. (c) If $f_X(x_1) > f_X(x_2)$, then $P(X = x_1) > P(X = x_2)$. (d) For a continuous $X$, $P(a < X < b) = P(a \le X \le b)$.
2. **(Computation)** The density of $X$ is $f_X(x) = c\,x^3$ for $0 \le x \le 2$ and 0 otherwise. Find $c$, $P(X > 1)$, $E[X]$ and $\operatorname{var}(X)$.
3. **(Computation)** $X$ is uniform on $[-3, 5]$. Find $P(X > 2)$, $P(|X| < 1)$, $E[X]$, $\operatorname{var}(X)$ and $E[X^2]$.
4. **(Concept)** A discrete random variable has $P(X = 0) = 0.2$, $P(X = 1) = 0.5$, $P(X = 3) = 0.3$. Write its CDF, then use the CDF to find $P(X < 1)$, $P(0 < X \le 1)$ and $P(X \le 2)$. Explain why $F_X(1) \ne F_X(1^-)$.
5. **(Computation)** The density of $X$ is $f_X(x) = \gamma(1 + x^2)$ for $-1 < x < 2$ and 0 otherwise. Find $\gamma$ and the CDF of $X$ (all ranges), then $P(0 \le X \le 1)$. (Adapted from Recitation 8, problem 1.)
6. **(Computation)** A random variable has CDF $F_X(x) = 0$ for $x < 0$, $F_X(x) = x^2/4$ for $0 \le x \le 2$ and $F_X(x) = 1$ for $x > 2$. Find its PDF, $P(1 < X \le 1.5)$, the median, $E[X]$ and $\operatorname{var}(X)$.
7. **(Application)** The response time of a server, in milliseconds, is exponential with mean 250 ms. Find $P(X > 400)$, $P(100 < X < 300)$ and the 90th percentile (the value $x_{0.9}$ with $F_X(x_{0.9}) = 0.9$).
8. **(Computation)** $X \sim N(10, 9)$. Find $P(X \le 13)$, $P(X > 16)$, $P(7 \le X \le 13)$ and the number $c$ for which $P(X \le c) = 0.95$ (use $\Phi(1.645) = 0.95$).
9. **(Computation)** (a) $Y \sim N(-1, 4)$. What is the distribution of $(Y + 1)/2$? Find $P(-3 \le Y \le 1)$. (b) $X \sim N(20, 25)$ and $W = -2X + 5$. Give the distribution of $W$ and compute $P(W > -15)$. (Part (a) is adapted from Tutorial 4, problem 1.)
10. **(Proof)** For $X$ uniform on $[a, b]$, compute $E[X^2]$ directly and deduce $\operatorname{var}(X) = (b - a)^2/12$.
11. **(Proof)** Let $T$ be exponential with rate $\lambda$ and $s > 0$. Show that, given $T > s$, the CDF of $T - s$ is $1 - e^{-\lambda t}$ for $t \ge 0$. Deduce $E[T \mid T > s] = s + 1/\lambda$. Evaluate $E[T \mid T > 5]$ and $P(T > 12 \mid T > 5)$ for $\lambda = 0.1$.
12. **(Proof)** Prove that for a continuous random variable $X$ that takes only non-negative values, $E[X] = \int_0^\infty P(X > x)\,dx$. Use it to recover $E[X]$ for the exponential with rate $\lambda$ and for the uniform on $[0, b]$.
13. **(Computation, mixed)** A timer is set to stop after 3 hours, but the monitored process stops earlier if it fails first. The failure time $T$ is exponential with rate $1/2$ per hour, and the observed duration is $X = \min\{T, 3\}$. Find $P(X = 3)$, the CDF of $X$, and $E[X]$.
14. **(Derivation)** $X_1$ and $X_2$ are independent exponentials with rate $\lambda$. Find the CDF and PDF of $Z = \max\{X_1, X_2\}$ and show $E[Z] = 3/(2\lambda)$. Explain the answer using the minimum and memorylessness.
15. **(Application)** Three independent downloads finish after exponential times with rates 1, 2 and 3 per minute (for downloads $X$, $Y$, $Z$). Find the expected time until the first download finishes, the probability that $X$ finishes first, and $P(X < Y < Z)$.
16. **(Application)** Two students are booked at the same time with a professor. The appointment durations are independent exponentials with mean 15 minutes. The second student arrives 10 minutes after the first. Find the expected time from the first arrival to the second departure, and the probability that the second student has to wait. (Adapted from Tutorial 4, problem 3.)
17. **(Derivation)** $X$ is exponential with rate $\lambda$. Show that the probability that $X$ lies in one of the intervals $[n, n+1]$ with $n$ odd equals $e^{-\lambda}/(1 + e^{-\lambda})$, and evaluate it for $\lambda = \ln 3$. (Adapted from Recitation 9, problem 1.)
18. **(Application)** The length of a machined bolt, in millimetres, is normal with mean 50 and standard deviation 0.4. A bolt is accepted if its length lies in $[49.2, 50.8]$. (a) What fraction is accepted, and how many of 1000 bolts are rejected on average? (b) If the process could be improved to a new standard deviation $\sigma$, what $\sigma$ would accept 99% of bolts? (Use $\Phi(2.576) = 0.995$.)

### Solutions

> **Solution 5.1**
>
> (a) False. A uniform density on $[0, 1/4]$ equals 4 on its interval, and its area is $4 \cdot \tfrac14 = 1$. Only the area must be 1.
>
> (b) False. A single value has probability 0 for every continuous variable, yet the variable takes *some* value every time it is observed; "probability 0" is not "impossible".
>
> (c) False. Both probabilities are 0 for a continuous variable. The larger density means that short intervals near $x_1$ are more probable than equally short intervals near $x_2$.
>
> (d) True. The two integrals are the same integral, because the endpoints have zero width and zero probability.

> **Solution 5.2**
>
> Normalization: $\int_0^2 c\,x^3\,dx = c\cdot\tfrac{2^4}{4} = 4c = 1$, so $c = 1/4$.
>
> $P(X > 1) = \int_1^2 \tfrac{x^3}{4}dx = \tfrac{16 - 1}{16} = \tfrac{15}{16}$.
>
> $E[X] = \int_0^2 \tfrac{x^4}{4}dx = \tfrac{32}{20} = \tfrac85$. $E[X^2] = \int_0^2 \tfrac{x^5}{4}dx = \tfrac{64}{24} = \tfrac83$.
>
> $\operatorname{var}(X) = \tfrac83 - \tfrac{64}{25} = \tfrac{200 - 192}{75} = \tfrac{8}{75} \approx 0.1067$.
>
> Check: the density rises with $x$, so the mean $1.6$ is between the midpoint 1 and the right end 2.

> **Solution 5.3**
>
> The density is $1/8$ on $[-3, 5]$. $P(X > 2) = 3/8$. $P(|X| < 1) = P(-1 < X < 1) = 2/8 = 1/4$.
>
> $E[X] = (-3 + 5)/2 = 1$. $\operatorname{var}(X) = 8^2/12 = 16/3$. $E[X^2] = \operatorname{var}(X) + (E[X])^2 = 16/3 + 1 = 19/3$.
>
> Check by integration: $\int_{-3}^{5} x^2/8\,dx = (125 + 27)/24 = 152/24 = 19/3$.

> **Solution 5.4**
>
> $F_X(x) = 0$ for $x < 0$; $0.2$ for $0 \le x < 1$; $0.7$ for $1 \le x < 3$; $1$ for $x \ge 3$.
>
> $P(X < 1) = F_X(1^-) = 0.2$. $P(0 < X \le 1) = F_X(1) - F_X(0) = 0.7 - 0.2 = 0.5$. $P(X \le 2) = F_X(2) = 0.7$.
>
> $F_X(1) = P(X \le 1)$ includes the mass 0.5 at the value 1, whereas $F_X(1^-) = P(X < 1)$ does not. The difference, $0.7 - 0.2 = 0.5$, is the size of the jump, $P(X = 1)$.

> **Solution 5.5**
>
> $\int_{-1}^{2}(1 + x^2)\,dx = \big[x + \tfrac{x^3}{3}\big]_{-1}^{2} = \big(2 + \tfrac83\big) - \big(-1 - \tfrac13\big) = \tfrac{14}{3} + \tfrac43 = 6$, so $\gamma = 1/6$.
>
> Ranges: for $x < -1$, $F_X(x) = 0$. For $-1 \le x \le 2$: $F_X(x) = \tfrac16\big[t + \tfrac{t^3}{3}\big]_{-1}^{x} = \tfrac16\big(x + \tfrac{x^3}{3} + \tfrac43\big) = \tfrac{x^3 + 3x + 4}{18}$. For $x > 2$, $F_X(x) = 1$.
>
> Checks: $F_X(-1) = (-1 - 3 + 4)/18 = 0$ and $F_X(2) = (8 + 6 + 4)/18 = 1$, so the pieces join continuously.
>
> $P(0 \le X \le 1) = F_X(1) - F_X(0) = \tfrac{8}{18} - \tfrac{4}{18} = \tfrac{2}{9}$.

> **Solution 5.6**
>
> Differentiate: $f_X(x) = x/2$ for $0 < x < 2$, and 0 elsewhere (the corners at 0 and 2 are the places where the CDF is not differentiable).
>
> $P(1 < X \le 1.5) = F_X(1.5) - F_X(1) = \tfrac{2.25}{4} - \tfrac14 = 0.5625 - 0.25 = 0.3125$.
>
> Median: $m^2/4 = 1/2$, so $m = \sqrt2 \approx 1.414$.
>
> $E[X] = \int_0^2 x\cdot\tfrac x2\,dx = \tfrac{8}{6} = \tfrac43$. $E[X^2] = \int_0^2 \tfrac{x^3}{2}dx = \tfrac{16}{8} = 2$. $\operatorname{var}(X) = 2 - \tfrac{16}{9} = \tfrac29$.

> **Solution 5.7**
>
> $\lambda = 1/250 = 0.004$ per ms. $P(X > 400) = e^{-400/250} = e^{-1.6} \approx 0.2019$.
>
> $P(100 < X < 300) = e^{-100/250} - e^{-300/250} = e^{-0.4} - e^{-1.2} \approx 0.6703 - 0.3012 = 0.3691$.
>
> The 90th percentile: $1 - e^{-x/250} = 0.9$, so $e^{-x/250} = 0.1$ and $x_{0.9} = 250\ln 10 \approx 575.6$ ms.
>
> Check: the 90th percentile (576 ms) is far above the mean (250 ms), as expected for the long right tail.

> **Solution 5.8**
>
> $\sigma = 3$. $P(X \le 13) = \Phi\big(\tfrac{13 - 10}{3}\big) = \Phi(1) = 0.8413$.
>
> $P(X > 16) = 1 - \Phi\big(\tfrac{16 - 10}{3}\big) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.
>
> $P(7 \le X \le 13) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 \approx 0.6827$ (0.6826 if you double the rounded 0.8413).
>
> $P(X \le c) = \Phi\big(\tfrac{c - 10}{3}\big) = 0.95$ requires $\tfrac{c - 10}{3} = 1.645$, so $c = 10 + 4.935 = 14.935$.

> **Solution 5.9**
>
> (a) $(Y + 1)/2$ is a linear function of a normal, hence normal, with mean $(-1 + 1)/2 = 0$ and variance $\tfrac14\cdot 4 = 1$: it is $N(0, 1)$. Then $P(-3 \le Y \le 1) = P\big(\tfrac{-3 + 1}{2} \le \tfrac{Y + 1}{2} \le \tfrac{1 + 1}{2}\big) = \Phi(1) - \Phi(-1) \approx 0.6827$.
>
> (b) By Theorem 5.3 with $a = -2$, $b = 5$: $W \sim N(-2\cdot 20 + 5,\ 4\cdot 25) = N(-35, 100)$, so the standard deviation is 10. $P(W > -15) = 1 - \Phi\big(\tfrac{-15 + 35}{10}\big) = 1 - \Phi(2) = 0.0228$.
>
> Check: a negative $a$ flips the bell but the variance still gets multiplied by $a^2 = 4$.

> **Solution 5.10**
>
> $E[X^2] = \int_a^b \tfrac{x^2}{b - a}dx = \tfrac{b^3 - a^3}{3(b - a)} = \tfrac{a^2 + ab + b^2}{3}$, using $b^3 - a^3 = (b - a)(a^2 + ab + b^2)$.
>
> With $E[X] = (a + b)/2$: $\operatorname{var}(X) = \tfrac{a^2 + ab + b^2}{3} - \tfrac{(a + b)^2}{4} = \tfrac{4a^2 + 4ab + 4b^2 - 3a^2 - 6ab - 3b^2}{12} = \tfrac{a^2 - 2ab + b^2}{12} = \tfrac{(b - a)^2}{12}$.
>
> Check with $[0, 1]$: $E[X^2] = 1/3$, $\operatorname{var}(X) = 1/3 - 1/4 = 1/12$.

> **Solution 5.11**
>
> $P(T - s > t \mid T > s) = P(T > s + t \mid T > s) = e^{-\lambda(s + t)}/e^{-\lambda s} = e^{-\lambda t}$. So the conditional CDF of $T - s$ is $1 - e^{-\lambda t}$ for $t \ge 0$: it is exponential with rate $\lambda$.
>
> Therefore $E[T - s \mid T > s] = 1/\lambda$, and $E[T \mid T > s] = s + 1/\lambda$.
>
> For $\lambda = 0.1$: $E[T \mid T > 5] = 5 + 10 = 15$. $P(T > 12 \mid T > 5) = P(T > 7) = e^{-0.7} \approx 0.4966$.

> **Solution 5.12**
>
> Write $t = \int_0^t dx$ and swap the order of integration (allowed because the integrand is non-negative):
> $E[X] = \int_0^\infty t\,f_X(t)\,dt = \int_0^\infty\Big(\int_0^t dx\Big)f_X(t)\,dt = \int_0^\infty\Big(\int_x^\infty f_X(t)\,dt\Big)dx = \int_0^\infty P(X > x)\,dx$.
> The region of integration is $\{0 \le x \le t\}$ in both versions, a triangle in the $(x, t)$ plane.
>
> Exponential: $\int_0^\infty e^{-\lambda x}dx = 1/\lambda$. Uniform on $[0, b]$: $P(X > x) = 1 - x/b$ on $[0, b]$ and 0 beyond, so $\int_0^b (1 - x/b)\,dx = b - b/2 = b/2$.

> **Solution 5.13**
>
> $P(X = 3) = P(T \ge 3) = e^{-3/2} \approx 0.2231$.
>
> CDF: $F_X(x) = 0$ for $x < 0$; $F_X(x) = P(T \le x) = 1 - e^{-x/2}$ for $0 \le x < 3$; $F_X(x) = 1$ for $x \ge 3$. It jumps at 3 from $1 - e^{-1.5} \approx 0.7769$ to 1, a jump of $0.2231$.
>
> Mean: the continuous part contributes $\int_0^3 x\cdot\tfrac12 e^{-x/2}dx$. By parts, $= \big[-x e^{-x/2}\big]_0^3 + \int_0^3 e^{-x/2}dx = -3e^{-1.5} + 2(1 - e^{-1.5})$. The point mass contributes $3e^{-1.5}$. So $E[X] = 2 - 2e^{-1.5} \approx 1.5537$ hours.
>
> Check: it is less than 2, the mean of the uncapped $T$, as capping can only shorten it.

> **Solution 5.14**
>
> $Z \le z$ exactly when both are at most $z$, so for $z \ge 0$, $F_Z(z) = (1 - e^{-\lambda z})^2$ and $f_Z(z) = 2\lambda e^{-\lambda z}(1 - e^{-\lambda z}) = 2\lambda\big(e^{-\lambda z} - e^{-2\lambda z}\big)$.
>
> $E[Z] = 2\Big(\int_0^\infty z\,\lambda e^{-\lambda z}dz - \int_0^\infty z\,\lambda e^{-2\lambda z}dz\Big) = 2\Big(\tfrac1\lambda - \tfrac{1}{4\lambda}\Big) = \tfrac{3}{2\lambda}$, using $\int_0^\infty z\,\lambda e^{-k\lambda z}dz = \tfrac{1}{k^2\lambda}$.
>
> Explanation: the minimum is exponential with rate $2\lambda$ and mean $1/(2\lambda)$. At that moment one clock has finished, and by memorylessness (applied at the random finishing time, as discussed in Section 5.9) the other restarts, needing an extra exponential time with mean $1/\lambda$. Total: $\tfrac{1}{2\lambda} + \tfrac1\lambda = \tfrac{3}{2\lambda}$, in agreement with the integral above.

> **Solution 5.15**
>
> The first finish is the minimum, exponential with rate $1 + 2 + 3 = 6$, so the mean is $1/6$ minute (10 seconds).
>
> $P(X \text{ first}) = \tfrac{1}{1 + 2 + 3} = \tfrac16$.
>
> $P(X < Y < Z) = \tfrac{1}{6}\cdot\tfrac{2}{2 + 3} = \tfrac{1}{6}\cdot\tfrac25 = \tfrac{1}{15}$.
>
> Check: the six orders must have probabilities summing to 1. They are $X<Y<Z$: $\tfrac1{15}$; $X<Z<Y$: $\tfrac16\cdot\tfrac35 = \tfrac1{10}$; $Y<X<Z$: $\tfrac26\cdot\tfrac14 = \tfrac1{12}$; $Y<Z<X$: $\tfrac26\cdot\tfrac34 = \tfrac14$; $Z<X<Y$: $\tfrac36\cdot\tfrac13 = \tfrac16$; $Z<Y<X$: $\tfrac36\cdot\tfrac23 = \tfrac13$. Their sum is $\tfrac{4 + 6 + 5 + 15 + 10 + 20}{60} = 1$, and $Z < Y < X$ is the most likely, as the fastest clocks should finish first.

> **Solution 5.16**
>
> With $m = 15$ and $d = 10$, apply the result of Example 5.7: $E[X \mid T_1 \le 10] = d + m = 25$, an event of probability $1 - e^{-2/3}$, and $E[X \mid T_1 > 10] = d + 2m = 40$, an event of probability $e^{-2/3}$.
>
> $E[X] = 25 + 15\,e^{-2/3} \approx 25 + 15(0.5134) = 32.70$ minutes.
>
> The second student waits exactly when the first is still talking at time 10: $P(T_1 > 10) = e^{-10/15} = e^{-2/3} \approx 0.5134$.
>
> Check: it is more than the 30 minutes of two back-to-back appointments, and less than $d + 2m = 40$.

> **Solution 5.17**
>
> $P(n \le X \le n + 1) = F_X(n + 1) - F_X(n) = e^{-\lambda n} - e^{-\lambda(n + 1)} = e^{-\lambda n}(1 - e^{-\lambda})$. The odd-indexed intervals are disjoint, so sum over odd $n = 2k + 1$, $k = 0, 1, 2, \dots$:
> $(1 - e^{-\lambda})\sum_{k \ge 0} e^{-\lambda(2k + 1)} = (1 - e^{-\lambda})\,e^{-\lambda}\sum_{k \ge 0}\big(e^{-2\lambda}\big)^k = \dfrac{(1 - e^{-\lambda})\,e^{-\lambda}}{1 - e^{-2\lambda}}$.
> Since $1 - e^{-2\lambda} = (1 - e^{-\lambda})(1 + e^{-\lambda})$, this equals $\dfrac{e^{-\lambda}}{1 + e^{-\lambda}}$.
>
> For $\lambda = \ln 3$, $e^{-\lambda} = 1/3$ and the probability is $\tfrac{1/3}{4/3} = \tfrac14$.
>
> Check: the even intervals have probability $1 - \tfrac14 = \tfrac34$ (including $[0, 1]$), more than the odd ones, as they come first.

> **Solution 5.18**
>
> (a) The limits are $\pm 0.8 = \pm 2\sigma$, so $P(49.2 \le X \le 50.8) = \Phi(2) - \Phi(-2) = 2(0.9772) - 1 = 0.9544$, more precisely $0.9545$. The rejected fraction is about $0.0455$, so on average 45 to 46 of 1000 bolts are rejected.
>
> (b) We need $2\Phi(0.8/\sigma) - 1 = 0.99$, so $\Phi(0.8/\sigma) = 0.995$. Then $0.8/\sigma = 2.576$ and $\sigma = 0.8/2.576 \approx 0.311$ mm.
>
> Check: the required standard deviation (0.31) is smaller than the current one (0.4), as improving the acceptance rate demands.

## 5.15 Summary

A continuous random variable spreads one unit of probability over the real line; its PDF $f_X$ says how thickly, and probabilities are areas under it. Every individual point has probability 0, so density values are not probabilities, can exceed 1, and only the total area is constrained. Expectation, the expected value rule and variance are the discrete formulas with sums turned into integrals, and $\operatorname{var}(X) = E[X^2] - (E[X])^2$ still holds. The CDF $F_X(x) = P(X \le x)$ is defined for every random variable (discrete, continuous or mixed); its derivative is the density, and its jumps are point masses.

Three laws recur. The uniform on $[a, b]$ has density $1/(b - a)$, mean $(a + b)/2$ and variance $(b - a)^2/12$. The exponential with rate $\lambda$ has $P(X > x) = e^{-\lambda x}$, mean $1/\lambda$, variance $1/\lambda^2$, is memoryless, and has the minimum of independent exponentials again exponential with rates added. The normal $N(\mu, \sigma^2)$ is a bell shape whose linear functions are again normal; probabilities are obtained by standardizing, $Z = (X - \mu)/\sigma$, and reading the table of $\Phi$.

What to remember:

- $P(a \le X \le b) = \int_a^b f_X(x)\,dx$, and $\int_{-\infty}^\infty f_X = 1$; the density is probability per unit length.
- $F_X(x) = \int_{-\infty}^x f_X(t)\,dt$, $f_X = F_X'$ where the derivative exists; compute CDFs range by range.
- Uniform: mean $(a + b)/2$, variance $(b - a)^2/12$. Exponential: mean $1/\lambda$, variance $1/\lambda^2$, tail $e^{-\lambda x}$, memoryless.
- Min of independent exponentials: rates add. $P(X < Y) = \lambda/(\lambda + \mu)$.
- Conditioning a density on an event: restrict to the event and divide by its probability; total expectation holds.
- Normal: $\Phi(-x) = 1 - \Phi(x)$; $P(X \le x) = \Phi((x - \mu)/\sigma)$; $aX + b \sim N(a\mu + b, a^2\sigma^2)$.
- Mixed variables: CDF with jumps and sloped pieces; compute by conditioning on cases.

The next chapter extends the whole dictionary to several random variables at once: joint densities, marginals and conditional densities.

## Sources

Official course: [MIT OpenCourseWare, 6.041SC Probabilistic Systems Analysis and Applied Probability, Fall 2013](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/) (John Tsitsiklis and colleagues). The course materials are provided under a Creative Commons license (see the OCW terms of use). All prose, examples and solutions in this chapter are original, and the numbers have been changed unless stated.

- Lecture 8 (Continuous random variables and PDFs): slides and video transcript (Fall 2013), used for the PDF definition, the density as probability per unit length, expectation and variance, the uniform law, the CDF for discrete, continuous and mixed variables, and the normal law with standardization and the standard normal table. The Fall 2011 captioned delivery of the same lecture was used as an alternate reference.
- Lecture 9 (slides and transcripts), used for the summary of concepts relating PMFs and PDFs; its material on joint and conditional densities is left to the next chapter.
- Recitation 8 problems and solutions (CDF of a PDF with a quadratic piece; the taxi and bus mixed example; exponential CDF, mean, variance, maximum and minimum); Exercise 5, Exercise 14 and Example 5.11 adapt these.
- Recitation 9 problems and solutions (exponential probabilities over odd intervals; memorylessness of the light bulb); Exercises 11 and 17 adapt these.
- Tutorial 4 problems and solutions (normal probabilities; the absent-minded professor); Exercises 9 and 16 and Example 5.7 adapt these.
- Problem Set 5, problem 4 (signal classification with normal noise), adapted in Example 5.10. The other problems of Problem Set 5 concern joint densities and belong to the next chapter.
- Recitation videos: "Calculating a Cumulative Distribution Function (CDF)", "A Mixed Distribution Example", "Mean and Variance of the Exponential", "Normal Probability Calculation" and "The Absent Minded Professor". The video "Competing Exponentials" (Recitation 15) and the Poisson-process lecture are cited only for the minimum-of-exponentials discussion and the phrase on memorylessness.
- Tutorial 5 solutions, problem 1, for the continuous form of the total probability theorem.
- Bertsekas, D. and Tsitsiklis, J., *Introduction to Probability*, Sections 3.1 to 3.3 (the textbook readings for Lecture 8), supplementary.
- Not covered here: the dart-throwing example (Tutorial 4, problem 2), which needs joint densities, and the derived-distribution proof for general functions $g(X)$; both appear later in the course.

