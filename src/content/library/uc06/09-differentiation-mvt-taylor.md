## 9.1 Speed at an instant

Drop a stone from a bridge. Ignoring air resistance, after $t$ seconds it has fallen $s(t) = 4.9t^2$ metres. How fast is it moving at the instant $t = 2$?

The question sounds innocent, but it hides a real difficulty. Speed, as everyone first learns it, is distance divided by time, and at a single instant no time passes and no distance is covered. What we *can* compute is the average speed over a time interval. Between $t = 2$ and $t = 2 + h$ (with $h \neq 0$) the stone falls $s(2 + h) - s(2)$ metres in $h$ seconds, so its average speed is

$$
\frac{s(2 + h) - s(2)}{h} = \frac{4.9(4 + 4h + h^2) - 4.9 \cdot 4}{h} = \frac{4.9(4h + h^2)}{h} = 4.9(4 + h) = 19.6 + 4.9h .
$$

The cancellation of $h$ in the third step is legal precisely because $h \neq 0$. Here are some values:

| $h$ (seconds) | 1 | 0.1 | 0.01 | 0.001 |
|---|---|---|---|---|
| average speed on $[2, 2 + h]$ (m/s) | 24.5 | 20.09 | 19.649 | 19.6049 |

As the interval shrinks, the averages settle down to $19.6$ m/s. That number is what a speedometer would show at $t = 2$. We never divided by zero: we computed averages for $h \neq 0$ and then took a *limit* as $h \to 0$, exactly the kind of limit Chapter 7 made precise, which never looks at the excluded point itself.

This is the idea of the derivative: the instantaneous rate of change of a function is the limit of average rates of change. It measures speeds, marginal costs, reaction rates, slopes of curves, and the sensitivity of any output to its input. Lecture 17 of 18.100A turns the idea into a definition; Lectures 18 to 20 then ask what the definition does and does not give. The answers are surprising in both directions. Continuity, which looked like the natural condition for a graph to be "nice", turns out to be far too weak: Weierstrass found a continuous function that has no derivative anywhere. On the other hand, a function that does have a derivative at every point of an interval is tightly controlled by it, through the Mean Value Theorem and its higher-order version, Taylor's theorem. As Rodriguez puts it at the end of Lecture 20, "differentiation is a bit of a miracle".

## 9.2 The derivative as a limit

### Difference quotients and the definition

Throughout this chapter an *interval* means an interval containing more than one point, such as $[a, b]$ with $a < b$, $(0, 1]$, or $\mathbb{R}$. Every point $c$ of such an interval $I$ is a cluster point of $I$ (Section 7.2), and also a cluster point of $I \setminus \{c\}$: there are points of $I$ other than $c$ arbitrarily close to $c$. So the limit as $x \to c$ of a function defined on $I \setminus \{c\}$ makes sense.

Given $f : I \to \mathbb{R}$ and $c \in I$, the **difference quotient** of $f$ at $c$ is the function

$$
x \longmapsto \frac{f(x) - f(c)}{x - c}, \qquad x \in I,\ x \neq c .
$$

Geometrically it is the slope of the *secant line* through the two points $(c, f(c))$ and $(x, f(x))$ of the graph: rise $f(x) - f(c)$ over run $x - c$. Physically, if $f$ is a position, it is the average velocity between times $c$ and $x$.

> **Definition 9.1 (derivative; Lecture 17, Definition 8)**
>
> Let $I$ be an interval, $f : I \to \mathbb{R}$ and $c \in I$. We say that $f$ is **differentiable at $c$** if the limit $\displaystyle \lim_{x \to c} \frac{f(x) - f(c)}{x - c}$ exists. In that case the limit is called the **derivative of $f$ at $c$** and is written $f'(c)$. If $f$ is differentiable at every point of $I$ we say $f$ is **differentiable on $I$**, and the function $x \mapsto f'(x)$ is written $f'$ or $\frac{df}{dx}$.

Read the symbols carefully. The prime in $f'(c)$ is notation for "the derivative of $f$, evaluated at $c$"; $f'$ on its own is a new function. The Leibniz notation $\frac{df}{dx}$ is suggestive (a small change in $f$ divided by a small change in $x$) but it is a single symbol, not a fraction; the definition is the limit above, nothing else.

Two remarks make the definition easier to use.

*The $h$ form.* Put $x = c + h$. As $x$ ranges over the points of $I$ with $0 < \lvert x - c \rvert < \delta$, the number $h = x - c$ ranges over the $h$ with $c + h \in I$ and $0 < \lvert h \rvert < \delta$, and conversely. So the $\varepsilon$–$\delta$ conditions for the two limits are word-for-word the same, and

$$
f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}
$$

whenever either side exists. This is the form we used for the falling stone.

*Endpoints.* If $c$ is an endpoint of $I$, say $c = a$ for $I = [a, b]$, then $x$ only ranges over points to the right of $c$, so the limit in Definition 9.1 is automatically one-sided. Nothing special has to be said.

If we only allow $x > c$ (respectively $x < c$) we get the **right derivative** (respectively **left derivative**) of $f$ at $c$, the one-sided limits of Section 7.7. At an interior point, $f'(c)$ exists exactly when both one-sided derivatives exist and are equal (Section 7.7).

### The tangent line

If $f$ is differentiable at $c$, the line through $(c, f(c))$ with slope $f'(c)$,

$$
y = f(c) + f'(c)(x - c),
$$

is the **tangent line** to the graph at $c$. The figure below shows the passage from secants to tangent for $f(x) = x^2$ at $c = 1$. The secant through $(1, 1)$ and $(2, 4)$ has slope $\frac{4 - 1}{2 - 1} = 3$; the one through $(1.5, 2.25)$ has slope $\frac{1.25}{0.5} = 2.5$; the one through $(1.2, 1.44)$ has slope $\frac{0.44}{0.2} = 2.2$. In general the secant slope is $\frac{x^2 - 1}{x - 1} = x + 1$, and as the second point slides towards $(1, 1)$ the secants pivot onto the tangent line $y = 1 + 2(x - 1) = 2x - 1$, whose slope is $f'(1) = 2$.

<!-- visual:f9-1 -->

Look at the figure with one question in mind: what stays fixed and what moves? The point $(1, 1)$ is fixed; the second point moves along the parabola; each secant is determined by the two points; the tangent is the limiting position, which no secant actually reaches.

> **Worked example 9.1: a derivative from the definition, with an explicit $\delta$**
>
> Let $f(x) = x^2 - 3x$ on $\mathbb{R}$ and $c = 2$, so $f(2) = 4 - 6 = -2$. For $x \neq 2$,
>
> $\displaystyle \frac{f(x) - f(2)}{x - 2} = \frac{x^2 - 3x + 2}{x - 2} = \frac{(x - 1)(x - 2)}{x - 2} = x - 1 .$
>
> Check the factorisation: $(x - 1)(x - 2) = x^2 - 3x + 2$. Cancelling $x - 2$ is legal because $x \neq 2$. As $x \to 2$, $x - 1 \to 1$, so $f'(2) = 1$.
>
> To see the definition of limit at work: given $\varepsilon > 0$, take $\delta = \varepsilon$. If $0 < \lvert x - 2 \rvert < \delta$, the difference quotient minus 1 is $(x - 1) - 1 = x - 2$, whose absolute value is less than $\varepsilon$.
>
> Numerical check at $x = 2.1$: $f(2.1) = 4.41 - 6.3 = -1.89$, and $\frac{-1.89 - (-2)}{0.1} = \frac{0.11}{0.1} = 1.1$, which agrees with $x - 1 = 1.1$. The tangent line at 2 is $y = -2 + 1 \cdot (x - 2) = x - 4$.

### Linear functions and the power rule

The first examples in Lecture 17 are the two building blocks of all polynomials.

*Linear functions (Lecture 17, Example 10).* Let $f(x) = ax + b$. For $x \neq c$,

$$
\frac{f(x) - f(c)}{x - c} = \frac{ax + b - (ac + b)}{x - c} = \frac{a(x - c)}{x - c} = a ,
$$

a constant, so its limit is $a$: $f'(c) = a$ for every $c$. A straight line is its own tangent. In particular a constant function ($a = 0$) has derivative $0$ everywhere.

*Powers.* To differentiate $x^n$ we need to factor $x^n - c^n$. For every $n \in \mathbb{N}$,

$$
x^n - c^n = (x - c)\sum_{j = 0}^{n - 1} x^{n - 1 - j} c^{j} = (x - c)\left(x^{n - 1} + x^{n - 2}c + \cdots + x c^{n - 2} + c^{n - 1}\right).
$$

The course proves this by multiplying out and watching almost everything cancel. Distribute $(x - c)$ over the sum:

$$
(x - c)\sum_{j = 0}^{n - 1} x^{n - 1 - j} c^{j} = \sum_{j = 0}^{n - 1} x^{n - j} c^{j} - \sum_{j = 0}^{n - 1} x^{n - 1 - j} c^{j + 1} .
$$

In the second sum substitute $\ell = j + 1$, which runs from 1 to $n$; the general term becomes $x^{n - \ell} c^{\ell}$. So the right-hand side is

$$
\sum_{j = 0}^{n - 1} x^{n - j} c^{j} - \sum_{\ell = 1}^{n} x^{n - \ell} c^{\ell} .
$$

Both sums contain the terms with index $1, 2, \ldots, n - 1$, which cancel in pairs. What survives is the $j = 0$ term of the first sum, $x^n c^0 = x^n$, and the $\ell = n$ term of the second, $x^0 c^n = c^n$. The difference is $x^n - c^n$, as claimed. (A sum in which consecutive terms cancel like this is called *telescoping*.) For $n = 2$ the identity is $x^2 - c^2 = (x - c)(x + c)$; for $n = 3$ it is $x^3 - c^3 = (x - c)(x^2 + xc + c^2)$.

> **Theorem 9.2 (power rule; Lecture 17, Example 11)**
>
> Let $n \in \mathbb{N}$, $\alpha \in \mathbb{R}$ and $f(x) = \alpha x^n$. Then $f$ is differentiable at every $c \in \mathbb{R}$ and $f'(c) = \alpha n c^{n - 1}$.

**Proof.** By the factorisation, for $x \neq c$,

$$
\frac{\alpha x^n - \alpha c^n}{x - c} = \alpha \sum_{j = 0}^{n - 1} x^{n - 1 - j} c^{j} .
$$

The right-hand side is a polynomial in $x$, hence continuous at $c$ (Theorem 7.17), so its limit as $x \to c$ is its value at $x = c$:

$$
\lim_{x \to c} \frac{\alpha x^n - \alpha c^n}{x - c} = \alpha \sum_{j = 0}^{n - 1} c^{n - 1 - j} c^{j} = \alpha \sum_{j = 0}^{n - 1} c^{n - 1} = \alpha n c^{n - 1},
$$

because each of the $n$ terms equals $c^{n - 1}$. $\blacksquare$

> **Worked example 9.2: the power rule at work for $n = 3$**
>
> Take $f(x) = 5x^3$ and $c = 2$. The identity gives $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$, so for $x \neq 2$ the difference quotient is $5(x^2 + 2x + 4)$. Its value at $x = 2$ is $5(4 + 4 + 4) = 60$, which agrees with $\alpha n c^{n - 1} = 5 \cdot 3 \cdot 2^2 = 60$.
>
> Numerical check at $x = 2.01$: $2.01^3 = 8.120601$, so the difference quotient is $\frac{5(8.120601 - 8)}{0.01} = \frac{0.603005}{0.01} = 60.3005$. The formula gives $5(2.01^2 + 2 \cdot 2.01 + 4) = 5(4.0401 + 4.02 + 4) = 5 \cdot 12.0601 = 60.3005$. The two agree exactly, and both are close to 60.

### Differentiability as the best linear approximation

The definition can be rewritten in a way that is both more geometric and more useful in proofs. The course uses it, without giving it a name, to prove the chain rule in Lecture 19; it is often credited to Carathéodory.

> **Theorem 9.3 (differentiability through a continuous slope function)**
>
> Let $f : I \to \mathbb{R}$ and $c \in I$. Then $f$ is differentiable at $c$ if and only if there is a function $\varphi : I \to \mathbb{R}$ that is continuous at $c$ and satisfies $f(x) - f(c) = \varphi(x)(x - c)$ for all $x \in I$. In that case $\varphi(c) = f'(c)$.

**Proof.** Suppose $f$ is differentiable at $c$. Define $\varphi(x) = \frac{f(x) - f(c)}{x - c}$ for $x \neq c$ and $\varphi(c) = f'(c)$. For $x \neq c$ the identity $f(x) - f(c) = \varphi(x)(x - c)$ is just the definition of $\varphi$ multiplied by $x - c$; for $x = c$ both sides are $0$. And $\lim_{x \to c} \varphi(x) = f'(c) = \varphi(c)$, which is continuity of $\varphi$ at $c$ (Section 7.8).

Conversely, suppose such a $\varphi$ exists. For $x \neq c$ we may divide by $x - c$: the difference quotient equals $\varphi(x)$. Since $\varphi$ is continuous at $c$, $\lim_{x \to c}\varphi(x) = \varphi(c)$. So the limit of the difference quotient exists and equals $\varphi(c)$. $\blacksquare$

Here is why this matters. Write the error made by replacing $f$ with its tangent line as

$$
E(x) = f(x) - \big[f(c) + f'(c)(x - c)\big] = \big(\varphi(x) - \varphi(c)\big)(x - c).
$$

Then $\frac{E(x)}{x - c} = \varphi(x) - \varphi(c) \to 0$ as $x \to c$. The error is not merely small; it is small *compared with the distance* $\lvert x - c \rvert$. No other line through $(c, f(c))$ does this: for a line of slope $m$ the error divided by $x - c$ is $\varphi(x) - m$, which tends to $f'(c) - m$, and this is $0$ only if $m = f'(c)$. So the tangent line is the unique best linear approximation to $f$ near $c$.

Numerical check with $f(x) = x^2$, $c = 1$: here $\varphi(x) = x + 1$ and $E(x) = x^2 - (2x - 1) = (x - 1)^2$. At $x = 1.1$, $E = 0.01$ and $E/(x - c) = 0.1$; at $x = 1.01$, $E = 0.0001$ and $E/(x - c) = 0.01$. The error shrinks like the square of the distance.

## 9.3 Differentiable implies continuous, but not conversely

### Differentiability is stronger than continuity

> **Theorem 9.4 (Lecture 18, Theorem 1)**
>
> If $f : I \to \mathbb{R}$ is differentiable at $c \in I$, then $f$ is continuous at $c$.

**Proof.** Since $c$ is a cluster point of $I$, continuity at $c$ means $\lim_{x \to c} f(x) = f(c)$ (Section 7.8). For $x \neq c$ write

$$
f(x) = (x - c)\cdot\frac{f(x) - f(c)}{x - c} + f(c).
$$

As $x \to c$, the first factor tends to $0$ and the difference quotient tends to $f'(c)$, so by the product and sum laws for limits (Theorem 7.10),

$$
\lim_{x \to c} f(x) = 0 \cdot f'(c) + f(c) = f(c). \qquad \blacksquare
$$

The proof shows where the strength comes from: the difference quotient has a finite limit, so $f(x) - f(c)$, which equals (difference quotient) times $(x - c)$, is forced to $0$. If the difference quotient were allowed to blow up, this argument would collapse, and in fact the conclusion can fail: $f(x) = \operatorname{sign}(x)$ (equal to $1$, $0$, $-1$ for $x > 0$, $x = 0$, $x < 0$) has difference quotient $1/\lvert x \rvert \to \infty$ at $0$ and is not continuous there.

### Continuous does not imply differentiable: the absolute value

Lecture 18 immediately asks for the converse: does continuity at $c$ imply differentiability at $c$? No.

> **Theorem 9.5 (Lecture 18, Example 3)**
>
> The function $f(x) = \lvert x \rvert$ is continuous on $\mathbb{R}$ but not differentiable at $0$.

**Proof.** Continuity was shown in Chapter 7. For differentiability, recall the sequential characterisation of limits (Theorem 7.5): if $\lim_{x \to 0} q(x)$ existed, then $q(x_n)$ would converge (to that limit) for *every* sequence $x_n \to 0$ with $x_n \neq 0$. So it is enough to find one sequence along which the difference quotient $q(x) = \frac{\lvert x \rvert - 0}{x - 0}$ diverges. Take $x_n = \frac{(-1)^n}{n}$. Then $x_n \to 0$, $x_n \neq 0$, and

$$
q(x_n) = \frac{\lvert (-1)^n / n \rvert}{(-1)^n / n} = \frac{1/n}{(-1)^n / n} = \frac{1}{(-1)^n} = (-1)^n .
$$

The sequence $\{(-1)^n\}$ diverges (Chapter 4). So $f'(0)$ does not exist. $\blacksquare$

Looking at one-sided limits gives the same conclusion more visibly: for $x > 0$, $q(x) = x/x = 1$, and for $x < 0$, $q(x) = -x/x = -1$. The right derivative at 0 is $1$ and the left derivative is $-1$. The graph has a corner, with two different "half-tangents". Away from $0$ there is no problem: if $c > 0$ then $\lvert x \rvert = x$ for all $x$ within distance $c$ of $c$, so the difference quotient equals $1$ there and $f'(c) = 1$; similarly $f'(c) = -1$ for $c < 0$.

A corner is the simplest way to fail. A function can also fail to be differentiable by oscillating.

### Oscillation at a point: $x\sin(1/x)$ and $x^2\sin(1/x)$

In this subsection, as in Assignment 11 and the Final Assignment, we use the calculus facts that $\sin$ and $\cos$ are differentiable with $\sin' = \cos$ and $\cos' = -\sin$, together with the bounds $\lvert \sin t \rvert \le 1$ and $\lvert \cos t \rvert \le 1$. (The course has proved continuity of sine and cosine (Section 7.11) but defines them rigorously only later; Lebl's Section 5.4 does so.) Every use of these facts is flagged.

Define

$$
g(x) = \begin{cases} x \sin(1/x) & x \neq 0,\\ 0 & x = 0,\end{cases} \qquad
f(x) = \begin{cases} x^2 \sin(1/x) & x \neq 0,\\ 0 & x = 0.\end{cases}
$$

Both are continuous at $0$, because $\lvert g(x) \rvert \le \lvert x \rvert$ and $\lvert f(x) \rvert \le x^2$, and both bounds tend to $0$ (squeeze theorem, Theorem 7.9).

*$g$ is not differentiable at 0.* Its difference quotient is $\frac{x\sin(1/x) - 0}{x} = \sin(1/x)$, which has no limit at $0$ (Theorem 7.7). Concretely, along $x_n = \frac{2}{(4n + 1)\pi}$ we have $\frac{1}{x_n} = 2n\pi + \frac{\pi}{2}$ and $\sin(1/x_n) = 1$, while along $y_n = \frac{2}{(4n + 3)\pi}$ we have $\sin(1/y_n) = -1$. Both sequences tend to $0$, the quotient tends to different values, so Theorem 7.5 rules out a limit. The secant lines from the origin swing forever between slopes $1$ and $-1$.

*$f$ is differentiable at 0.* This is Problem 4(b) of the Final Assignment.

> **Theorem 9.6 (Final Assignment, Problem 4(b))**
>
> The function $f$ above is differentiable at $0$, and $f'(0) = 0$.

**Proof.** For $x \neq 0$ the difference quotient is

$$
\frac{f(x) - f(0)}{x - 0} = \frac{x^2 \sin(1/x)}{x} = x\sin(1/x).
$$

Since $\lvert \sin(1/x) \rvert \le 1$, we get $\left\lvert x\sin(1/x) - 0 \right\rvert \le \lvert x \rvert$. Given $\varepsilon > 0$, take $\delta = \varepsilon$: if $0 < \lvert x \rvert < \delta$ then the difference quotient is within $\varepsilon$ of $0$. So the limit is $0$. $\blacksquare$

The extra factor of $x$ makes the difference: the oscillation of $\sin(1/x)$ is squeezed between the lines $y = \pm x$ in the difference quotient, so the secants from the origin flatten out.

For $x \neq 0$ the rules of Section 9.5 (product and chain rules, with $\sin' = \cos$) give

$$
f'(x) = 2x\sin(1/x) + x^2\cos(1/x)\cdot\left(-\frac{1}{x^2}\right) = 2x\sin(1/x) - \cos(1/x).
$$

As $x \to 0$ the first term tends to $0$ but $\cos(1/x)$ has no limit (along $x_n = \frac{1}{2n\pi}$ it equals $1$, along $y_n = \frac{1}{(2n + 1)\pi}$ it equals $-1$). So $\lim_{x \to 0} f'(x)$ does not exist, even though $f'(0) = 0$ exists. **The function $f$ is differentiable on all of $\mathbb{R}$, but its derivative $f'$ is not continuous at $0$.** A function whose derivative exists and is continuous on $I$ is called **continuously differentiable** on $I$; this example shows the word "continuously" is a genuine extra condition.

The figure shows the three functions $\lvert x \rvert$, $x\sin(1/x)$ and $x^2\sin(1/x)$ near $0$, each with its envelope, and below each a magnification by a factor of 10. Notice what magnification does: the corner of $\lvert x \rvert$ looks the same at every scale; $x\sin(1/x)$ keeps oscillating between the lines $y = \pm x$ at every scale; $x^2\sin(1/x)$, trapped between $y = \pm x^2$, looks flatter and flatter, ever closer to its tangent line $y = 0$.

<!-- visual:f9-2 -->

> **Key idea: what differentiability means at a point**
>
> Under magnification, the graph of a function differentiable at $c$ looks more and more like a straight line through $(c, f(c))$, the tangent line. A corner (the two one-sided derivatives differ) or endless oscillation of the secant slopes (the difference quotient has no limit) prevents this. Differentiable implies continuous; continuous does not imply differentiable; and even a function differentiable everywhere may have a discontinuous derivative.

## 9.4 Weierstrass's continuous, nowhere differentiable function

### Why one might expect a tangent somewhere

The absolute value fails to be differentiable at one point; it is differentiable everywhere else. One can stack infinitely many corners, but it seems the graph must still be smooth somewhere. Rodriguez describes the intuition in Lecture 18: if you try to draw a very jagged curve with a pencil, there will still be little stretches of it that have a tangent. For a long time mathematicians believed that every continuous function on $\mathbb{R}$ is differentiable at some point.

Weierstrass, whom the lecture notes call "the Godfather", showed this is false. His idea is to add up infinitely many cosine waves, each much faster and much smaller than the last. The amplitudes shrink fast enough for the sum to converge to a continuous function; the frequencies grow so much faster that the slopes of the waves blow up, and every secant at every point is eventually spoiled by some wave.

### The function

Lecture 18 studies

$$
W(x) = \sum_{k = 0}^{\infty} \frac{\cos(160^k x)}{4^k} = \cos x + \frac{\cos(160x)}{4} + \frac{\cos(25600x)}{16} + \cdots .
$$

Call the $k$th term $f_k(x) = 4^{-k}\cos(160^k x)$. Three numbers describe it: its amplitude is $4^{-k}$; its period is $2\pi/160^k$ (for $k = 1$ about $0.0393$, for $k = 2$ about $0.000245$); and its steepest slope is $4^{-k}\cdot 160^k = 40^k$ (the derivative of $\cos(160^k x)$ is $-160^k\sin(160^k x)$). The amplitudes are summable, the slopes are not: that is the whole design. The specific numbers 4 and 160 are chosen to make the final inequality in the proof work with room to spare.

<!-- visual:f9-3 -->

The figure shows the first partial sums. The top panel is $\cos x + \frac14\cos(160x)$ on $[0, 2\pi]$: a slow wave decorated by 160 small fast waves. The bottom panel magnifies the short interval $[0, 0.04]$ (about one period of the second term) and adds the third term, $\frac{1}{16}\cos(25600x)$, which appears as a dense fringe of about 163 tiny oscillations. Every further magnification reveals a new layer; no layer is ever the last.

The proof uses three preliminary facts, which the lecture numbers Theorems I, II and III.

### Theorem I: two facts about cosine

> **Theorem 9.7 (Theorem I; Lecture 18, Theorem 6)**
>
> 1. For all $x, y \in \mathbb{R}$, $\lvert \cos x - \cos y \rvert \le \lvert x - y \rvert$.
> 2. Let $c \in \mathbb{R}$ and $K > 0$. There is a $y$ with $c + \frac{\pi}{K} < y < c + \frac{3\pi}{K}$ such that $\lvert \cos(Kc) - \cos(Ky) \rvert \ge 1$.

**Proof of 1.** This is the Lipschitz estimate for cosine (Worked example 8.11). Alternatively, as in the lecture: $\cos t = \sin(t + \frac{\pi}{2})$, and Chapter 7 proved $\lvert \sin u - \sin v \rvert \le \lvert u - v \rvert$, so $\lvert \cos x - \cos y \rvert = \lvert \sin(x + \frac{\pi}{2}) - \sin(y + \frac{\pi}{2}) \rvert \le \lvert x - y \rvert$.

**Proof of 2.** Write $\theta = Kc$ and substitute $t = Ky$. Because $K > 0$, the condition $c + \frac{\pi}{K} < y < c + \frac{3\pi}{K}$ is the same as $\theta + \pi < t < \theta + 3\pi$. So we need a $t$ in the open interval $J = (\theta + \pi, \theta + 3\pi)$, of length exactly $2\pi$, with $\lvert \cos\theta - \cos t \rvert \ge 1$; then $y = t/K$ works.

An open interval of length $2\pi$ contains exactly one number from each class of numbers that differ by multiples of $2\pi$, *except* the class of its left endpoint (whose members inside the closed interval are the two endpoints). We use this for two classes: the odd multiples of $\pi$, where $\cos = -1$, and the even multiples of $\pi$, where $\cos = 1$.

- Case $\cos\theta \ge 0$ and $\theta$ not an even multiple of $\pi$. The left endpoint $\theta + \pi$ is then not an odd multiple of $\pi$, so $J$ contains an odd multiple $t$ of $\pi$, and $\lvert \cos\theta - \cos t \rvert = \cos\theta + 1 \ge 1$.
- Case $\theta$ an even multiple of $\pi$. Then $\cos\theta = 1$. Take $t = \theta + \frac{3\pi}{2} \in J$; then $\cos t = 0$ and $\lvert 1 - 0 \rvert = 1$.
- Case $\cos\theta < 0$ and $\theta$ not an odd multiple of $\pi$. The left endpoint is not an even multiple of $\pi$, so $J$ contains an even multiple $t$ of $\pi$, and $\lvert \cos\theta - 1 \rvert = 1 - \cos\theta > 1$.
- Case $\theta$ an odd multiple of $\pi$. Then $\cos\theta = -1$. Take $t = \theta + \frac{3\pi}{2} \in J$; then $\cos t = 0$ and the difference is $1$.

The four cases cover everything. $\blacksquare$

A word on the source. The lecture notes argue: if $\cos(Kc) \ge 0$ choose $y$ with $\cos(Ky) = -1$, otherwise choose $\cos(Ky) = 1$. That works except in the two boundary cases above. For instance, for $c = 0$ the interval for $t$ is $(\pi, 3\pi)$, and the only points where $\cos t = -1$ nearby are $\pi$ and $3\pi$ themselves, the excluded endpoints. The conclusion is still true, as the case analysis shows; boundary cases like this are exactly what a careful proof must not skip.

Numerical check: $c = 0.3$, $K = 160$, so $\theta = 48$ and $J = (48 + \pi, 48 + 3\pi) \approx (51.142, 57.425)$. Here $\cos 48 \approx -0.640$, so we look for an even multiple of $\pi$ in $J$: $18\pi \approx 56.549$ works. Then $y = 18\pi/160 \approx 0.35343$, which lies in $(0.3 + \frac{\pi}{160}, 0.3 + \frac{3\pi}{160}) \approx (0.31963, 0.35890)$, and $\lvert \cos 48 - \cos(18\pi) \rvert \approx 1.640 \ge 1$.

### Theorem II: a reverse triangle inequality

> **Theorem 9.8 (Theorem II; Lecture 18, Theorem 7)**
>
> For all $a, b, c \in \mathbb{R}$, $\lvert a + b + c \rvert \ge \lvert a \rvert - \lvert b \rvert - \lvert c \rvert$.

**Proof.** Write $a = (a + b + c) + (-b) + (-c)$ and apply the triangle inequality twice: $\lvert a \rvert \le \lvert a + b + c \rvert + \lvert b \rvert + \lvert c \rvert$. Subtract $\lvert b \rvert + \lvert c \rvert$ from both sides. $\blacksquare$

The use of Theorem II: if one term of a sum is large and the other two are known to be small, the sum is large.

### Theorem III: $W$ is a bounded continuous function

> **Theorem 9.9 (Theorem III; Lecture 18, Theorem 8)**
>
> 1. For every $x \in \mathbb{R}$ the series $\sum_{k = 0}^{\infty} 4^{-k}\cos(160^k x)$ converges absolutely.
> 2. The function $W$ it defines is bounded, with $\lvert W(x) \rvert \le \frac43$, and continuous on $\mathbb{R}$.

**Proof.** (1) Each term satisfies $\lvert 4^{-k}\cos(160^k x) \rvert \le 4^{-k}$, and the geometric series $\sum 4^{-k} = \frac{1}{1 - 1/4} = \frac43$ converges. By the comparison test (Section 6.3) the series converges absolutely.

(2) Boundedness: $\lvert W(x) \rvert \le \sum_{k} \lvert f_k(x) \rvert \le \sum_k 4^{-k} = \frac43$.

Continuity: fix $c$ and a sequence $x_n \to c$. We show $\lvert W(x_n) - W(c) \rvert \to 0$. The sequence $\{\lvert W(x_n) - W(c) \rvert\}$ is bounded (by $\frac83$) and nonnegative, so it tends to $0$ exactly when its limit superior is $0$ (Section 5.6). Let $\varepsilon > 0$. Choose $M$ so large that $\sum_{k = M + 1}^{\infty} 4^{-k} = \frac{4^{-M}}{3} < \frac{\varepsilon}{2}$. Split the series at $M$ and use the triangle inequality:

$$
\lvert W(x_n) - W(c) \rvert \le \sum_{k = 0}^{M} 4^{-k}\lvert \cos(160^k x_n) - \cos(160^k c) \rvert + \sum_{k = M + 1}^{\infty} 4^{-k}\big(\lvert \cos(160^k x_n) \rvert + \lvert \cos(160^k c) \rvert\big).
$$

By Theorem I(1), $\lvert \cos(160^k x_n) - \cos(160^k c) \rvert \le 160^k\lvert x_n - c \rvert$, so the first sum is at most $\big(\sum_{k = 0}^{M} 40^k\big)\lvert x_n - c \rvert$. The second sum is at most $2\sum_{k > M}4^{-k} < \varepsilon$. Hence

$$
\limsup_{n \to \infty}\, \lvert W(x_n) - W(c) \rvert \le \Big(\sum_{k = 0}^{M} 40^k\Big)\cdot\lim_{n \to \infty}\lvert x_n - c \rvert + \varepsilon = 0 + \varepsilon = \varepsilon .
$$

The finite number $\sum_{k \le M} 40^k$ is a constant once $M$ is fixed, which is why its product with $\lvert x_n - c \rvert \to 0$ vanishes. Since $\varepsilon > 0$ was arbitrary, the limit superior is $0$. By the sequential characterisation of continuity, $W$ is continuous at $c$. $\blacksquare$

The structure of this argument, "finitely many terms are controlled by continuity, the tail is controlled by a convergent geometric series", returns in Chapter 11 as the Weierstrass M-test for uniform convergence.

### Theorem 9.10: nowhere differentiable

> **Theorem 9.10 (Weierstrass; Lecture 18, Theorem 9)**
>
> The function $W(x) = \sum_{k = 0}^{\infty} 4^{-k}\cos(160^k x)$ is continuous on $\mathbb{R}$ and differentiable at no point of $\mathbb{R}$.

**Proof.** Continuity is Theorem 9.9. Fix $c \in \mathbb{R}$. We construct a sequence $x_n \to c$ with $x_n \neq c$ along which the difference quotients are *unbounded*. That suffices: if $W'(c)$ existed, then by Theorem 7.5 the sequence $\frac{W(x_n) - W(c)}{x_n - c}$ would converge, and convergent sequences are bounded (Chapter 4).

*Choosing the points.* Apply Theorem I(2) with $K = 160^n$: for each $n \in \mathbb{N}$ there is $x_n$ with

$$
\text{(a)}\ \ \frac{\pi}{160^n} < x_n - c < \frac{3\pi}{160^n}, \qquad \text{(b)}\ \ \lvert \cos(160^n c) - \cos(160^n x_n) \rvert \ge 1 .
$$

By (a), $x_n \neq c$ and $\lvert x_n - c \rvert < 3\pi/160^n \to 0$, so $x_n \to c$.

*Splitting the difference.* Fix $n$ and split the series for $W(c) - W(x_n)$ into the $n$th term, the terms before it and the terms after it:

$$
W(c) - W(x_n) = \underbrace{f_n(c) - f_n(x_n)}_{A_n} + \underbrace{\sum_{k = 0}^{n - 1}\big(f_k(c) - f_k(x_n)\big)}_{B_n} + \underbrace{\sum_{k = n + 1}^{\infty}\big(f_k(c) - f_k(x_n)\big)}_{C_n}.
$$

By Theorem II, $\lvert W(c) - W(x_n) \rvert \ge \lvert A_n \rvert - \lvert B_n \rvert - \lvert C_n \rvert$. (We use capital letters so as not to clash with the point $c$.) The term $A_n$ is large, and $B_n$, $C_n$ are small:

- *The $n$th term.* By (b), $\lvert A_n \rvert = 4^{-n}\lvert \cos(160^n c) - \cos(160^n x_n) \rvert \ge 4^{-n}$.
- *The earlier, slower terms.* By Theorem I(1), $\lvert f_k(c) - f_k(x_n) \rvert \le 4^{-k}\cdot 160^k\lvert c - x_n \rvert = 40^k\lvert c - x_n \rvert$. Summing the geometric series $\sum_{k = 0}^{n - 1}40^k = \frac{40^n - 1}{39}$ and using (a) and $3\pi < 12$: $\lvert B_n \rvert \le \frac{3\pi}{160^n}\cdot\frac{40^n - 1}{39} < \frac{3\pi}{39}\cdot\frac{40^n}{160^n} = \frac{3\pi}{39}\,4^{-n} < \frac{12}{39}\,4^{-n} = \frac{4}{13}\,4^{-n}$.
- *The later, faster terms.* Each is at most $4^{-k}\cdot 2$ in absolute value, so $\displaystyle \lvert C_n \rvert \le 2\sum_{k = n + 1}^{\infty}4^{-k} = 2\cdot\frac{4^{-(n + 1)}}{1 - \frac14} = \frac{2}{3}\,4^{-n}.$

Putting the three bounds together,

$$
\lvert W(c) - W(x_n) \rvert \ge 4^{-n}\Big(1 - \frac{4}{13} - \frac{2}{3}\Big) = 4^{-n}\cdot\frac{39 - 12 - 26}{39} = \frac{4^{-n}}{39} .
$$

*The quotient.* Dividing by $\lvert x_n - c \rvert < 3\pi/160^n$,

$$
\left\lvert \frac{W(x_n) - W(c)}{x_n - c} \right\rvert > \frac{4^{-n}}{39}\cdot\frac{160^n}{3\pi} = \frac{40^n}{117\pi} .
$$

The right-hand side tends to infinity, so the difference quotients along $\{x_n\}$ are unbounded. Hence $W$ is not differentiable at $c$, and $c$ was arbitrary. $\blacksquare$

Look back at where the numbers mattered. The lower bound needed $1 - \frac{4}{13} - \frac23 > 0$; the $\frac23$ comes from the amplitude ratio 4, and the $\frac{4}{13}$ from $3\pi$ times the frequency-to-amplitude ratio. The growth factor $40 = 160/4$ is the ratio by which the slopes of successive terms grow. Numerically, the guaranteed slope bound $\frac{40^n}{117\pi}$ is about $0.109$ for $n = 1$, $4.35$ for $n = 2$ and about $2.79 \times 10^5$ for $n = 5$.

> **Beyond the course: where nowhere-differentiable functions live**
>
> Weierstrass presented his example in 1872, for sums $\sum a^k\cos(b^k\pi x)$ with $0 < a < 1$, $b$ an odd integer and $ab > 1 + \frac{3\pi}{2}$; G. H. Hardy proved in 1916 that $ab \ge 1$ suffices. Such functions are not curiosities. In probability theory the path of a Brownian particle, the standard model for diffusion and for the noise in many financial models, is with probability one continuous and nowhere differentiable. The lesson for modelling is direct: a quantity can vary continuously without having a well-defined instantaneous rate of change at any moment.

The lesson for analysis is Rodriguez's "miracle". Continuity alone gives no differentiability at all. So when a function *is* differentiable on a whole interval, the derivative carries real information, and the rest of the chapter extracts it.

## 9.5 Differentiation rules

### Why rules are needed

Computing every derivative from the definition would be like computing every product by repeated addition. Lecture 19 proves the rules that let us differentiate any function built from simpler ones by sums, products, quotients and compositions. Each rule is a statement about limits of difference quotients, and each proof is a short piece of algebra followed by the limit laws of Chapter 7.

> **Theorem 9.11 (algebra of derivatives; Lecture 19, Theorem 1)**
>
> Let $f, g : I \to \mathbb{R}$ be differentiable at $c \in I$, and let $\alpha \in \mathbb{R}$. Then:
>
> 1. (*Linearity*) $\alpha f + g$ is differentiable at $c$ and $(\alpha f + g)'(c) = \alpha f'(c) + g'(c)$.
> 2. (*Product rule*) $fg$ is differentiable at $c$ and $(fg)'(c) = f'(c)g(c) + f(c)g'(c)$.
> 3. (*Quotient rule*) If $g(x) \neq 0$ for all $x \in I$, then $f/g$ is differentiable at $c$ and $\displaystyle \Big(\frac{f}{g}\Big)'(c) = \frac{f'(c)g(c) - f(c)g'(c)}{g(c)^2}$.

**Proof of 1.** For $x \neq c$,

$$
\frac{(\alpha f + g)(x) - (\alpha f + g)(c)}{x - c} = \alpha\,\frac{f(x) - f(c)}{x - c} + \frac{g(x) - g(c)}{x - c} .
$$

The two quotients on the right tend to $f'(c)$ and $g'(c)$, so by the limit laws (Theorem 7.10) the left side tends to $\alpha f'(c) + g'(c)$.

**Proof of 2.** The trick is to add and subtract $f(c)g(x)$ in the numerator, so that each piece changes only one factor at a time:

$$
\frac{f(x)g(x) - f(c)g(c)}{x - c} = \frac{f(x)g(x) - f(c)g(x) + f(c)g(x) - f(c)g(c)}{x - c} = \frac{f(x) - f(c)}{x - c}\cdot g(x) + f(c)\cdot\frac{g(x) - g(c)}{x - c} .
$$

As $x \to c$: the first quotient tends to $f'(c)$; $g(x) \to g(c)$ because $g$ is differentiable, hence continuous, at $c$ (Theorem 9.4); the second quotient tends to $g'(c)$. By the limit laws the whole expression tends to $f'(c)g(c) + f(c)g'(c)$. $\blacksquare$

The lecture leaves the quotient rule as an exercise; it is Exercise 9.5, with a full solution. The hypothesis "$g(x) \neq 0$ for all $x \in I$" guarantees that $f/g$ is defined on all of $I$. (If only $g(c) \neq 0$ is known, continuity of $g$ at $c$ gives an interval around $c$ on which $g \neq 0$, and the rule holds for $f/g$ restricted to that interval.)

Notice what the product rule is *not*: $(fg)' \neq f'g'$. For $f(x) = g(x) = x$ we have $fg = x^2$ with derivative $2x$, while $f'g' = 1$.

Combining linearity with the power rule (Theorem 9.2), every polynomial is differentiable everywhere, and it is differentiated term by term: if $p(x) = a_0 + a_1x + \cdots + a_nx^n$ then $p'(x) = a_1 + 2a_2x + \cdots + na_nx^{n - 1}$. The quotient rule extends the power rule to negative exponents: for $n \in \mathbb{N}$ and $x \neq 0$, applying it to $1/x^n$ (numerator $1$ with derivative $0$, denominator $x^n$ with derivative $nx^{n - 1}$) on an interval not containing $0$ gives

$$
\Big(\frac{1}{x^n}\Big)' = \frac{0\cdot x^n - 1\cdot nx^{n - 1}}{x^{2n}} = -\frac{n}{x^{n + 1}} = -n\,x^{-n - 1},
$$

which is again "bring down the exponent and lower it by one".

> **Worked example 9.3: the quotient rule, with a numerical check**
>
> Let $f(x) = \dfrac{x^2 + 1}{x - 3}$ on the interval $(-\infty, 3)$, where the denominator never vanishes. With numerator $u(x) = x^2 + 1$, $u'(x) = 2x$, and denominator $v(x) = x - 3$, $v'(x) = 1$:
>
> $\displaystyle f'(x) = \frac{2x(x - 3) - (x^2 + 1)\cdot 1}{(x - 3)^2} = \frac{2x^2 - 6x - x^2 - 1}{(x - 3)^2} = \frac{x^2 - 6x - 1}{(x - 3)^2}.$
>
> At $x = 1$: $f'(1) = \frac{1 - 6 - 1}{4} = -\frac{3}{2}$.
>
> Check with a difference quotient: $f(1) = \frac{2}{-2} = -1$ and $f(1.001) = \frac{2.002001}{-1.999} \approx -1.0015013$, so $\frac{f(1.001) - f(1)}{0.001} \approx -1.50125$, close to $-1.5$ as it should be.

### The chain rule

Most functions met in practice are compositions: $(x^2 + 1)^5$ is "square, add one, then take the fifth power". The chain rule says that rates of change multiply: if $y = g(x)$ changes $g'(c)$ times as fast as $x$, and $z = f(y)$ changes $f'(g(c))$ times as fast as $y$, then $z$ changes $f'(g(c))\,g'(c)$ times as fast as $x$.

> **Theorem 9.12 (chain rule; Lecture 19, Theorem 2)**
>
> Let $I_1$, $I_2$ be intervals, let $g : I_1 \to I_2$ be differentiable at $c \in I_1$, and let $f : I_2 \to \mathbb{R}$ be differentiable at $g(c)$. Then $f \circ g : I_1 \to \mathbb{R}$ is differentiable at $c$ and $(f \circ g)'(c) = f'(g(c))\,g'(c)$.

*The tempting proof, and why it fails.* One would like to write

$$
\frac{f(g(x)) - f(g(c))}{x - c} = \frac{f(g(x)) - f(g(c))}{g(x) - g(c)}\cdot\frac{g(x) - g(c)}{x - c}
$$

and let $x \to c$. But the first fraction is meaningless whenever $g(x) = g(c)$, and this can happen for $x$ arbitrarily close to $c$. For $g(x) = x^2\sin(1/x)$ (with $g(0) = 0$) and $c = 0$, we have $g(x) = 0 = g(c)$ at every point $x = \frac{1}{n\pi}$. The course's proof avoids division altogether by using Theorem 9.3.

**Proof.** Write $d = g(c)$ and $h = f \circ g$. By Theorem 9.3 there are functions $u : I_2 \to \mathbb{R}$, continuous at $d$ with $u(d) = f'(d)$, and $v : I_1 \to \mathbb{R}$, continuous at $c$ with $v(c) = g'(c)$, such that

$$
f(y) - f(d) = u(y)(y - d)\ \ \text{for all } y \in I_2, \qquad g(x) - g(c) = v(x)(x - c)\ \ \text{for all } x \in I_1 .
$$

(Explicitly, $u(y)$ is the difference quotient of $f$ at $d$ for $y \neq d$ and $u(d) = f'(d)$; similarly for $v$.) Substitute $y = g(x)$, which lies in $I_2$, into the first identity and then use the second:

$$
h(x) - h(c) = f(g(x)) - f(d) = u(g(x))\big(g(x) - g(c)\big) = u(g(x))\,v(x)\,(x - c).
$$

No division occurred, so this holds for every $x \in I_1$, including those with $g(x) = g(c)$. Now the function $x \mapsto u(g(x))\,v(x)$ is continuous at $c$: $g$ is continuous at $c$ (Theorem 9.4) and $u$ is continuous at $g(c)$, so $u \circ g$ is continuous at $c$ (Theorem 7.16), and the product of functions continuous at $c$ is continuous at $c$ (Theorem 7.15). By Theorem 9.3 again, $h$ is differentiable at $c$ with

$$
h'(c) = u(g(c))\,v(c) = f'(d)\,g'(c) = f'(g(c))\,g'(c). \qquad \blacksquare
$$

> **Worked example 9.4: the chain rule twice**
>
> (a) Let $h(x) = (x^2 + 1)^5$. Here $g(x) = x^2 + 1$ with $g'(x) = 2x$, and $f(y) = y^5$ with $f'(y) = 5y^4$. So $h'(x) = 5(x^2 + 1)^4\cdot 2x = 10x(x^2 + 1)^4$, and $h'(1) = 10\cdot 1\cdot 2^4 = 160$. Check: $h(1) = 32$ and $h(1.001) = 2.002001^5 \approx 32.16040$, so the difference quotient with step $0.001$ is about $160.40$.
>
> (b) Let $k(x) = \sqrt{x^2 + 1}$, a function that appears in the course's Final Exam Review. Exercise 9.2 shows from the definition that $\sqrt{y}$ is differentiable at every $y > 0$ with derivative $\frac{1}{2\sqrt{y}}$. Since $x^2 + 1 \ge 1 > 0$, the chain rule gives $k'(x) = \frac{1}{2\sqrt{x^2 + 1}}\cdot 2x = \frac{x}{\sqrt{x^2 + 1}}$. At $x = 0$ the derivative is $0$ (the graph has a horizontal tangent at its lowest point $(0, 1)$); at $x = 1$ it is $\frac{1}{\sqrt 2} \approx 0.7071$.

The rules handle everything built by finitely many operations from functions whose derivatives we know. They say nothing about infinite constructions such as Weierstrass's series: a sum of infinitely many differentiable functions need not be differentiable anywhere. When termwise differentiation of a series is legal is a question for Chapter 12.

## 9.6 Relative extrema and the interior extremum theorem

### Peaks of individual mountains

Chapter 8 proved that a continuous function on $[a, b]$ has an absolute maximum and minimum, but its proof gave no way of finding them. Derivatives do. Lebl's picture is a mountain range: the absolute maximum is the highest peak of the whole range, but each individual mountain has its own peak, which beats only nearby points.

> **Definition 9.2 (relative extrema; Lecture 19, Definition 3)**
>
> Let $S \subseteq \mathbb{R}$, $f : S \to \mathbb{R}$ and $c \in S$. Then $f$ has a **relative maximum** at $c$ if there is $\delta > 0$ such that $f(x) \le f(c)$ for all $x \in S$ with $\lvert x - c \rvert < \delta$. It has a **relative minimum** at $c$ if instead $f(x) \ge f(c)$ for all such $x$. The relative extremum is **strict** if the inequality is strict for all such $x \neq c$.

An absolute maximum is in particular a relative maximum (any $\delta$ works). The converse fails: $f(x) = x^3 - 3x$ has a relative maximum at $-1$ with value $2$, but $f(3) = 18$ is larger.

> **Theorem 9.13 (interior extremum theorem; Lecture 19, Theorem 4)**
>
> Suppose $f : [a, b] \to \mathbb{R}$ has a relative maximum or a relative minimum at a point $c \in (a, b)$, and $f$ is differentiable at $c$. Then $f'(c) = 0$.

**Proof.** Suppose $f$ has a relative maximum at $c$. Since $c$ is an interior point, we can shrink the $\delta$ of the definition so that $(c - \delta, c + \delta) \subseteq (a, b)$ and $f(x) \le f(c)$ for all $x$ in this interval.

*Approach from the left.* Let $x_n = c - \frac{\delta}{2n}$. Then $x_n \in (c - \delta, c)$, $x_n \to c$, and

$$
\frac{f(x_n) - f(c)}{x_n - c} \ge 0,
$$

because the numerator is $\le 0$ (relative maximum) and the denominator is $< 0$ ($x_n < c$). By Theorem 7.5 the left side converges to $f'(c)$, and limits of nonnegative sequences are nonnegative, so $f'(c) \ge 0$.

*Approach from the right.* Let $y_n = c + \frac{\delta}{2n} \in (c, c + \delta)$. Now the numerator $f(y_n) - f(c)$ is still $\le 0$ but the denominator is $> 0$, so the quotients are $\le 0$ and their limit $f'(c)$ is $\le 0$.

Hence $f'(c) = 0$. For a relative minimum, apply this to $-f$, which has a relative maximum at $c$ and derivative $-f'(c)$. $\blacksquare$

The geometry: at the top of a smooth hill, secants to the left slope up and secants to the right slope down; the tangent, squeezed between, is horizontal.

Each hypothesis matters:

- *Interior point.* $f(x) = x$ on $[0, 1]$ has its maximum at the endpoint $1$, where the (one-sided) derivative is $1$. The proof needed room on both sides.
- *Differentiability.* $f(x) = \lvert x \rvert$ on $[-1, 1]$ has its minimum at $0$, where there is no derivative.
- *The converse is false.* $f(x) = x^3$ has $f'(0) = 0$, but $0$ is not a relative extremum: $f(x) < 0$ for $x < 0$ and $f(x) > 0$ for $x > 0$.

A point where $f'(c) = 0$ is called a **critical point** (some books also include points where $f'$ fails to exist). Theorem 9.13 yields the familiar method for absolute extrema.

> **Key idea: where to look for absolute extrema**
>
> If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, its absolute maximum and minimum (which exist by the Min–Max theorem) are achieved at the endpoints $a$, $b$ or at critical points in $(a, b)$. An absolute extremum at an interior point is a relative one, so Theorem 9.13 forces $f' = 0$ there. Evaluate $f$ at these candidates and compare.

> **Worked example 9.5: Worked example 8.3 revisited, with derivatives**
>
> In Chapter 8 we proved by factoring that $f(x) = x^3 - 3x$ on $[-2, 3]$ has maximum $18$ and minimum $-2$. Now: $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$ vanishes at $x = \pm 1$, both in $(-2, 3)$. The candidates and their values are $f(-2) = -2$, $f(-1) = 2$, $f(1) = -2$, $f(3) = 18$. So the maximum is $18$, at $x = 3$, and the minimum is $-2$, at $x = -2$ and $x = 1$, in agreement with Chapter 8. Derivatives *located* the candidates; the Min–Max theorem *guaranteed* that comparing them gives the answer.

> **Worked example 9.6 (beyond the course): the largest open box**
>
> From a $30\,\text{cm} \times 30\,\text{cm}$ square of card, cut a square of side $x$ from each corner and fold up the sides. The box has volume $V(x) = x(30 - 2x)^2$ for $0 \le x \le 15$. By the product and chain rules,
>
> $V'(x) = (30 - 2x)^2 + x\cdot 2(30 - 2x)(-2) = (30 - 2x)\big[(30 - 2x) - 4x\big] = (30 - 2x)(30 - 6x).$
>
> In $(0, 15)$ this vanishes only at $x = 5$. The candidates are $V(0) = 0$, $V(5) = 5\cdot 20^2 = 2000$ and $V(15) = 0$. The largest box has volume $2000\,\text{cm}^3$, with $5\,\text{cm}$ corners cut. (A quick check that nothing nearby is better: $V(4.9) = 4.9\cdot 20.2^2 = 1999.396$ and $V(5.1) = 5.1\cdot 19.8^2 = 1999.404$.)

## 9.7 Rolle's theorem and the Mean Value Theorem

### Rolle's theorem

If a differentiable function starts and ends at the same height, somewhere in between it must turn around, and at the turning point the tangent is horizontal.

> **Theorem 9.14 (Rolle's theorem; Lecture 19, Theorem 5)**
>
> Let $f : [a, b] \to \mathbb{R}$ be continuous on $[a, b]$ and differentiable on $(a, b)$. If $f(a) = f(b)$, then there is $c \in (a, b)$ with $f'(c) = 0$.

**Proof.** Let $K = f(a) = f(b)$. Since $f$ is continuous on the closed bounded interval $[a, b]$, the Min–Max theorem (Theorem 8.2) gives points $c_1, c_2 \in [a, b]$ where $f$ achieves its absolute maximum and absolute minimum. Three cases:

- If $f(c_1) > K$, then $c_1$ is neither $a$ nor $b$ (where the value is $K$), so $c_1 \in (a, b)$. An absolute maximum is a relative maximum, and $f$ is differentiable at $c_1$, so $f'(c_1) = 0$ by Theorem 9.13.
- If $f(c_2) < K$, the same argument gives $c_2 \in (a, b)$ and $f'(c_2) = 0$.
- Otherwise $f(c_1) \le K$ and $f(c_2) \ge K$. Then for every $x \in [a, b]$, $K \le f(c_2) \le f(x) \le f(c_1) \le K$, so $f(x) = K$: $f$ is constant, and $f'(c) = 0$ for every $c \in (a, b)$ (Section 9.2, linear functions with slope $0$). $\blacksquare$

The proof is not constructive: it tells us *that* a point with horizontal tangent exists, not where. It also shows the debt to Chapter 8: without the Min–Max theorem (and so without the least upper bound property behind it) Rolle's theorem has no proof.

The lecture notes ask whether all the hypotheses are necessary, and Rodriguez answers in the Lecture 19 video with two examples, both on $[-1, 1]$:

- *Differentiability on the open interval is needed.* $f(x) = 1 - \lvert x \rvert$ is continuous on $[-1, 1]$ with $f(-1) = f(1) = 0$, but $f'(x) = -1$ for $x > 0$, $f'(x) = 1$ for $x < 0$, and $f'(0)$ does not exist. No horizontal tangent.
- *Continuity on the closed interval is needed.* Let $f(x) = x - 1$ for $-1 < x \le 1$ and $f(-1) = 0$. Then $f(-1) = f(1) = 0$ and $f$ is differentiable on $(-1, 1)$ with $f' = 1$ there, but $f$ jumps at $x = -1$ ($f(x) \to -2$ as $x \to -1^+$). No horizontal tangent.

And of course the equal endpoint values are needed: $f(x) = x$ on $[0, 1]$ has $f' = 1$ everywhere.

### The Mean Value Theorem

Tilt the picture of Rolle's theorem. If the endpoint values differ, there is still a point where the tangent is parallel to the chord joining the endpoints of the graph.

> **Theorem 9.15 (Mean Value Theorem; Lecture 19, Theorem 7)**
>
> Let $f : [a, b] \to \mathbb{R}$ be continuous on $[a, b]$ and differentiable on $(a, b)$. Then there is $c \in (a, b)$ such that $f(b) - f(a) = f'(c)(b - a)$, that is, $\displaystyle f'(c) = \frac{f(b) - f(a)}{b - a}$.

The quotient $\frac{f(b) - f(a)}{b - a}$ is the slope of the secant (chord) through $(a, f(a))$ and $(b, f(b))$: the *average* rate of change of $f$ over $[a, b]$. The theorem says the *instantaneous* rate of change equals the average at some interior point. The theorem is often abbreviated MVT, as in the lecture notes.

**Proof.** Subtract from $f$ a linear function that removes the tilt, so that Rolle's theorem applies. Following the lecture, define $g : [a, b] \to \mathbb{R}$ by

$$
g(x) = f(x) - f(b) + \frac{f(b) - f(a)}{b - a}\,(b - x).
$$

Then $g$ is continuous on $[a, b]$ and differentiable on $(a, b)$, because $f$ is and the remaining terms form a linear function of $x$ (Theorem 9.11). At the endpoints,

$$
g(a) = f(a) - f(b) + \frac{f(b) - f(a)}{b - a}(b - a) = f(a) - f(b) + f(b) - f(a) = 0, \qquad g(b) = f(b) - f(b) + 0 = 0 .
$$

By Rolle's theorem there is $c \in (a, b)$ with $g'(c) = 0$. Differentiating term by term (the derivative of $b - x$ is $-1$ and constants have derivative $0$),

$$
0 = g'(c) = f'(c) - \frac{f(b) - f(a)}{b - a},
$$

which is the claim. $\blacksquare$

What does $g$ measure? The chord through the endpoints is the line $y = f(b) - \frac{f(b) - f(a)}{b - a}(b - x)$, so $g(x)$ is the vertical distance from this chord to the graph. It vanishes at both ends, and where it is largest (or most negative) the graph runs parallel to the chord. Rolle's theorem is the special case $f(a) = f(b)$ of the MVT, and the MVT is Rolle's theorem applied to $g$.

> **Worked example 9.7: Rolle and the MVT on the same cubic**
>
> Take $f(x) = x^3$ on $[0, 2]$. The chord joins $(0, 0)$ to $(2, 8)$ and has slope $\frac{8 - 0}{2 - 0} = 4$. The MVT promises $c \in (0, 2)$ with $f'(c) = 3c^2 = 4$, so $c = \frac{2}{\sqrt 3} \approx 1.1547$ (the other root $-\frac{2}{\sqrt 3}$ is outside the interval).
>
> The auxiliary function of the proof is $g(x) = x^3 - 8 + 4(2 - x) = x^3 - 4x$. Indeed $g(0) = 0$ and $g(2) = 8 - 8 = 0$, and Rolle's theorem applies to $g$: $g'(c) = 3c^2 - 4 = 0$ at the same point $c = \frac{2}{\sqrt3}$. There $g(c) = c(c^2 - 4) = \frac{2}{\sqrt3}\big(\frac43 - 4\big) = -\frac{16}{3\sqrt3} \approx -3.0792$, the lowest point of $g$ on $[0, 2]$ and the place where the graph of $x^3$ is farthest below its chord.
>
> The tangent to $y = x^3$ at $c$ is $y = c^3 + 4(x - c) = 4x - \frac{16}{3\sqrt3}$, using $c^3 = \frac{8}{3\sqrt3} \approx 1.5396$. It is parallel to the chord $y = 4x$ and lies $\frac{16}{3\sqrt3} \approx 3.0792$ below it, matching $g(c)$.

The figure shows both views of this example: on the left, Rolle's theorem for $g(x) = x^3 - 4x$, with its horizontal tangent at $c$; on the right, the MVT for $x^3$, with the chord and the parallel tangent at the same $c$. The vertical segment drawn at $c$ in the right panel has length $\lvert g(c) \rvert$: subtracting the chord turns one picture into the other.

<!-- visual:f9-4 -->

The point $c$ need not be unique. For $f(x) = x^3 - x$ on $[-2, 2]$ the chord slope is $\frac{6 - (-6)}{4} = 3$ and $3c^2 - 1 = 3$ has two solutions $c = \pm\frac{2}{\sqrt3}$, both in $(-2, 2)$. The interactive below lets you explore this: choose a function and an interval, and it draws the chord and every tangent parallel to it.

<!-- visual:i9-1 -->

Try in particular the absolute value on an interval containing $0$, say $[-1, 2]$. The chord has slope $\frac{2 - 1}{3} = \frac13$, but the derivative only takes the values $\pm 1$: no $c$ exists, because the hypothesis "differentiable on $(a, b)$" fails at $0$.

> **Beyond the course: average-speed cameras**
>
> Some motorways measure speed by "section control": cameras photograph each car at two points and divide the distance by the time taken. Suppose a car covers $12\,\text{km}$ in $6$ minutes ($0.1$ hours), an average of $120\,\text{km/h}$, on a road limited to $100\,\text{km/h}$. If its position $s(t)$ is a differentiable function of time, the MVT guarantees an instant at which its speed $s'(t)$ was exactly $120\,\text{km/h}$. The driver cannot argue that they were never speeding; the theorem does not say when, only that it happened.

The MVT is the bridge from information about $f'$ at individual points to information about $f$ over intervals. Section 9.8 crosses it repeatedly.

## 9.8 What the Mean Value Theorem buys

### Zero derivative means constant

Everyone "knows" that a function with zero derivative is constant. Without the MVT this is surprisingly hard to prove: knowing that every tangent is horizontal says nothing, on its face, about the values at two distant points.

> **Theorem 9.16 (Lecture 19, Theorem 9)**
>
> If $f : I \to \mathbb{R}$ is differentiable on the interval $I$ and $f'(x) = 0$ for all $x \in I$, then $f$ is constant on $I$.

**Proof.** Let $a, b \in I$ with $a < b$. Since $I$ is an interval, $[a, b] \subseteq I$, so $f$ is differentiable (hence continuous, Theorem 9.4) on $[a, b]$. The MVT gives $c \in (a, b)$ with $f(b) - f(a) = f'(c)(b - a) = 0$. So $f(a) = f(b)$ for any two points of $I$. $\blacksquare$

> **Warning: the domain must be an interval**
>
> On $S = (0, 1) \cup (2, 3)$ let $f = 1$ on $(0, 1)$ and $f = 2$ on $(2, 3)$. Then $f' = 0$ at every point of $S$, but $f$ is not constant. The proof breaks because $[a, b] \not\subseteq S$ for $a = \frac12$, $b = \frac52$: the MVT cannot be applied across the gap.

> **Corollary 9.17 (functions with the same derivative)**
>
> If $f, g : I \to \mathbb{R}$ are differentiable on the interval $I$ and $f' = g'$ on $I$, then there is a constant $C$ with $f(x) = g(x) + C$ for all $x \in I$.

**Proof.** Apply Theorem 9.16 to $f - g$, whose derivative is $f' - g' = 0$ by linearity. $\blacksquare$

For example, the only differentiable $f : \mathbb{R} \to \mathbb{R}$ with $f'(x) = 2x$ for all $x$ and $f(0) = 3$ is $f(x) = x^2 + 3$: the function $x^2 + 3$ has these properties, and any other $f$ differs from it by a constant, which must be $0$ because both take the value $3$ at $0$. This uniqueness is the reason antiderivatives in Chapter 10 are determined "up to a constant".

### The sign of the derivative and monotonicity

A function $f : I \to \mathbb{R}$ is **increasing** if $x < y$ implies $f(x) \le f(y)$, and **strictly increasing** if $x < y$ implies $f(x) < f(y)$; decreasing and strictly decreasing are defined with the inequalities reversed. (This follows the course, where "increasing" allows equality.)

> **Theorem 9.18 (Lecture 19, Theorem 10)**
>
> Let $f : I \to \mathbb{R}$ be differentiable on the interval $I$. Then
>
> 1. $f$ is increasing if and only if $f'(x) \ge 0$ for all $x \in I$;
> 2. $f$ is decreasing if and only if $f'(x) \le 0$ for all $x \in I$.

**Proof of 1.** ($\Leftarrow$) Suppose $f' \ge 0$ on $I$ and let $a < b$ in $I$. By the MVT there is $c \in (a, b)$ with $f(b) - f(a) = (b - a)f'(c) \ge 0$, a product of two nonnegative numbers. So $f(a) \le f(b)$.

($\Rightarrow$) Suppose $f$ is increasing and let $c \in I$. If there are points of $I$ to the left of $c$, take a sequence $x_n \to c$ in $I$ with $x_n < c$. Then $f(x_n) - f(c) \le 0$ and $x_n - c < 0$, so each difference quotient $\frac{f(x_n) - f(c)}{x_n - c}$ is $\ge 0$, and so is their limit $f'(c)$. (If $c$ is the left endpoint of $I$, use a sequence $x_n > c$ instead: then the numerator $f(x_n) - f(c)$ is $\ge 0$ because $f$ is increasing and the denominator $x_n - c$ is $> 0$, so the quotients are again $\ge 0$.) Either way $f'(c) \ge 0$.

**Proof of 2.** $f$ is decreasing if and only if $-f$ is increasing; apply part 1 to $-f$, whose derivative is $-f'$. $\blacksquare$

The same MVT argument gives a strict version in one direction: **if $f'(x) > 0$ for all $x \in I$, then $f$ is strictly increasing**, since $f(b) - f(a) = (b - a)f'(c)$ is then a product of two positive numbers. The converse fails: $f(x) = x^3$ is strictly increasing on $\mathbb{R}$, yet $f'(0) = 0$.

### Counting roots

Combining the intermediate value theorem (Chapter 8) with monotonicity pins down the number of solutions of an equation: the IVT shows that a root exists, the MVT shows that there is at most one. Problem 1 of Assignment 11 is of this type (it is Exercise 9.9). Here is a smaller example of the method.

> **Worked example 9.8: exactly one real root**
>
> Show that $p(x) = x^5 + 2x - 1$ has exactly one real root, and locate it.
>
> *Existence.* $p$ is continuous, $p(0) = -1 < 0$ and $p(1) = 1 + 2 - 1 = 2 > 0$. By the intermediate value theorem (Theorem 8.4) there is a root in $(0, 1)$.
>
> *Uniqueness.* $p'(x) = 5x^4 + 2 \ge 2 > 0$ for all $x$, so $p$ is strictly increasing on $\mathbb{R}$ and takes the value $0$ at most once.
>
> An equivalent argument through Rolle's theorem: if $p(r_1) = p(r_2) = 0$ with $r_1 < r_2$, Rolle gives $c \in (r_1, r_2)$ with $p'(c) = 0$, impossible since $p' \ge 2$.
>
> *Location.* $p(0.4) = 0.01024 + 0.8 - 1 = -0.18976 < 0$ and $p(0.5) = 0.03125 + 1 - 1 = 0.03125 > 0$, so the root lies in $(0.4, 0.5)$; further bisection gives $r \approx 0.48639$.

### Bounded derivatives and Lipschitz functions

Chapter 8 promised a quick test for Lipschitz continuity. Here it is.

> **Theorem 9.19 (bounded derivative implies Lipschitz)**
>
> Let $f : I \to \mathbb{R}$ be differentiable on the interval $I$, and suppose $\lvert f'(x) \rvert \le L$ for all $x \in I$. Then $\lvert f(x) - f(y) \rvert \le L\lvert x - y \rvert$ for all $x, y \in I$. In particular $f$ is Lipschitz continuous, hence uniformly continuous (Theorem 8.11).

**Proof.** For $x = y$ there is nothing to prove. If $x \neq y$, apply the MVT on the closed interval between them (contained in $I$): $f(x) - f(y) = f'(c)(x - y)$ for some $c$ between $x$ and $y$. Take absolute values: $\lvert f(x) - f(y) \rvert = \lvert f'(c) \rvert\,\lvert x - y \rvert \le L\lvert x - y \rvert$. $\blacksquare$

Problem 3 of Assignment 10 asks for the converse, for differentiable $f : \mathbb{R} \to \mathbb{R}$: a Lipschitz function has a bounded derivative. That is Exercise 9.11. Together: **a differentiable function on an interval is Lipschitz exactly when its derivative is bounded**, and the best Lipschitz constant is $\sup \lvert f' \rvert$. Geometrically: every secant slope is a tangent slope (MVT), and every tangent slope is a limit of secant slopes (definition), so bounding one bounds the other.

Two quick consequences. Using the calculus fact $\sin' = \cos$ and $\lvert \cos \rvert \le 1$, Theorem 9.19 recovers $\lvert \sin x - \sin y \rvert \le \lvert x - y \rvert$ from Chapter 7 in one line. And $\sqrt{x}$ on $[1, \infty)$ has derivative $\frac{1}{2\sqrt x} \le \frac12$, so $\lvert \sqrt x - \sqrt y \rvert \le \frac12\lvert x - y \rvert$ there (check with $x = 4$, $y = 1$: $1 \le 1.5$). On $[0, 1]$, by contrast, the derivative of $\sqrt x$ is unbounded near $0$, which is exactly why Chapter 8 found $\sqrt x$ uniformly continuous but not Lipschitz there.

> **Beyond the course: derivatives cannot jump**
>
> Section 9.3 showed that a derivative need not be continuous. Yet derivatives cannot be completely arbitrary: by a theorem of Darboux (Lebl, Section 4.2.5), if $f$ is differentiable on $[a, b]$, then $f'$ takes every value between $f'(a)$ and $f'(b)$, just like a continuous function. So a function with a jump, such as the sign function, is never the derivative of anything. The discontinuity of $f'$ for $x^2\sin(1/x)$ is of the oscillating kind, never a jump.

## 9.9 L'Hôpital's rule

### A generalisation of the MVT

In the Lecture 20 video Rodriguez says that he has put "the most useful version of L'Hôpital's rule" in the assignment (Assignment 10, Problem 4, which is Lebl's Exercise 4.2.9), calling it the only other main thing missing from the theory of differentiation. The Final Assignment then uses another version without proof. The tool behind both is a two-function form of the MVT, from the course's assigned reading.

> **Theorem 9.20 (Cauchy's mean value theorem; Lebl, Theorem 4.2.5)**
>
> Let $f, \varphi : [a, b] \to \mathbb{R}$ be continuous on $[a, b]$ and differentiable on $(a, b)$. Then there is $c \in (a, b)$ with $\big(f(b) - f(a)\big)\varphi'(c) = f'(c)\big(\varphi(b) - \varphi(a)\big)$.

**Proof.** Let $h(x) = f(x)\big(\varphi(b) - \varphi(a)\big) - \varphi(x)\big(f(b) - f(a)\big)$, which is continuous on $[a, b]$ and differentiable on $(a, b)$. Multiply out:

$$
h(a) = f(a)\varphi(b) - f(a)\varphi(a) - \varphi(a)f(b) + \varphi(a)f(a) = f(a)\varphi(b) - \varphi(a)f(b),
$$

$$
h(b) = f(b)\varphi(b) - f(b)\varphi(a) - \varphi(b)f(b) + \varphi(b)f(a) = f(a)\varphi(b) - \varphi(a)f(b).
$$

So $h(a) = h(b)$, and Rolle's theorem gives $c \in (a, b)$ with $0 = h'(c) = f'(c)\big(\varphi(b) - \varphi(a)\big) - \varphi'(c)\big(f(b) - f(a)\big)$. $\blacksquare$

With $\varphi(x) = x$ this is the ordinary MVT. Geometrically, the curve $t \mapsto (\varphi(t), f(t))$ has, at some parameter $c$, a tangent direction $(\varphi'(c), f'(c))$ parallel to the chord from $(\varphi(a), f(a))$ to $(\varphi(b), f(b))$.

### The rule

> **Theorem 9.21 (L'Hôpital's rule; Assignment 10, Problem 4; Lebl, Exercise 4.2.9)**
>
> Let $f, g : (a, b) \to \mathbb{R}$ be differentiable and $c \in (a, b)$. Suppose $f(c) = g(c) = 0$, $g'(x) \neq 0$ for $x \neq c$, and $\displaystyle \lim_{x \to c}\frac{f'(x)}{g'(x)} = L$ exists. Then $\displaystyle \lim_{x \to c}\frac{f(x)}{g(x)} = L$.

**Proof.** First, $g(x) \neq 0$ for $x \neq c$, so $f/g$ is defined on $(a, b) \setminus \{c\}$: if $g(x) = 0 = g(c)$ with $x \neq c$, Rolle's theorem on the interval between $c$ and $x$ would give a point $\eta \neq c$ with $g'(\eta) = 0$, contrary to hypothesis.

Now fix $x \neq c$ and apply Cauchy's MVT to $f$ and $g$ on the closed interval with endpoints $c$ and $x$ (both functions are differentiable, hence continuous, there). There is $\xi_x$ strictly between $c$ and $x$ with $\big(f(x) - f(c)\big)g'(\xi_x) = f'(\xi_x)\big(g(x) - g(c)\big)$, that is, $f(x)\,g'(\xi_x) = f'(\xi_x)\,g(x)$. Dividing by the nonzero numbers $g(x)$ and $g'(\xi_x)$,

$$
\frac{f(x)}{g(x)} = \frac{f'(\xi_x)}{g'(\xi_x)} .
$$

Let $\varepsilon > 0$, and choose $\delta > 0$ such that $0 < \lvert t - c \rvert < \delta$ implies $\big\lvert \frac{f'(t)}{g'(t)} - L \big\rvert < \varepsilon$. If $0 < \lvert x - c \rvert < \delta$, then $\xi_x$ lies strictly between $c$ and $x$, so $0 < \lvert \xi_x - c \rvert < \lvert x - c \rvert < \delta$ and

$$
\left\lvert \frac{f(x)}{g(x)} - L \right\rvert = \left\lvert \frac{f'(\xi_x)}{g'(\xi_x)} - L \right\rvert < \varepsilon . \qquad \blacksquare
$$

> **Worked example 9.9: a $\tfrac00$ limit**
>
> Find $\displaystyle \lim_{x \to 0}\frac{\sin x - x\cos x}{x^3}$, using the calculus facts $\sin' = \cos$, $\cos' = -\sin$.
>
> Let $f(x) = \sin x - x\cos x$ and $g(x) = x^3$; both vanish at $0$. By the product rule, $f'(x) = \cos x - (\cos x - x\sin x) = x\sin x$, and $g'(x) = 3x^2 \neq 0$ for $x \neq 0$. The ratio is $\frac{f'(x)}{g'(x)} = \frac{x\sin x}{3x^2} = \frac13\cdot\frac{\sin x}{x}$.
>
> Now $\frac{\sin x}{x} = \frac{\sin x - \sin 0}{x - 0}$ is the difference quotient of $\sin$ at $0$, so it tends to $\sin'(0) = \cos 0 = 1$. Hence $\frac{f'}{g'} \to \frac13$, and by Theorem 9.21 the original limit is $\frac13$.
>
> Numerical check at $x = 0.1$: $\sin 0.1 \approx 0.0998334$, $0.1\cos 0.1 \approx 0.0995004$, so the quotient is about $\frac{0.000333}{0.001} = 0.333$.

The Final Assignment (Problem 6(a)) allows without proof a version for $\tfrac{\infty}{\infty}$ limits at an endpoint: if $f, g : (0, 1) \to \mathbb{R}$ are differentiable, $g(x) \neq 0$ and $g'(x) \neq 0$, $f(x) \to -\infty$ and $g(x) \to \infty$ as $x \to 0^+$, and $\lim_{x \to 0^+} f'(x)/g'(x) = L$ exists, then $\lim_{x \to 0^+} f(x)/g(x) = L$. We use it the same way.

> **Worked example 9.10: an $\tfrac{\infty}{\infty}$ limit**
>
> Find $\lim_{x \to 0^+} x\log x$, using $(\log x)' = \frac1x$ on $(0, \infty)$ and $\log x \to -\infty$ as $x \to 0^+$.
>
> Write $x\log x = \frac{\log x}{1/x}$ with $f(x) = \log x \to -\infty$ and $g(x) = \frac1x \to \infty$. Then $\frac{f'(x)}{g'(x)} = \frac{1/x}{-1/x^2} = -x \to 0$. So $\lim_{x \to 0^+}x\log x = 0$: the factor $x$ wins against the logarithm. Numerically, at $x = 0.001$, $x\log x \approx 0.001\cdot(-6.9078) = -0.0069078$.
>
> This is the limit needed in Problem 6(a) of the Final Assignment, where the improper integral $\int_0^1 x\log x\,dx$ is computed as a limit.

> **Warning: L'Hôpital's rule works in one direction only**
>
> The rule needs the limit of $f'/g'$ to *exist*. Take $f(x) = x^2\sin(1/x)$ (with $f(0) = 0$) and $g(x) = x$. Then $\frac{f(x)}{g(x)} = x\sin(1/x) \to 0$, but $\frac{f'(x)}{g'(x)} = 2x\sin(1/x) - \cos(1/x)$ has no limit at $0$ (Section 9.3). If $f'/g'$ has no limit, the rule says nothing; the limit of $f/g$ may still exist. Also, the hypothesis $f(c) = g(c) = 0$ cannot be dropped: $\lim_{x \to 0}\frac{x + 1}{x + 2} = \frac12$, while the ratio of derivatives is $\frac11 = 1$.

## 9.10 Taylor's theorem

### Beyond the tangent line

The MVT can be read as an approximation statement: $f(x) = f(x_0) + f'(c)(x - x_0)$, so replacing $f(x)$ by the constant $f(x_0)$ costs at most $\sup\lvert f' \rvert\cdot\lvert x - x_0 \rvert$. Lecture 20 opens with the remark that Taylor's theorem is essentially the MVT for higher derivatives: it replaces $f$ by a polynomial of degree $n$ and gives an exact formula for the error in terms of the $(n + 1)$st derivative. This is how calculators and computer libraries evaluate functions such as $\sin$ and $\sqrt{\ }$ with guaranteed accuracy, and how physicists justify approximations like $\sin\theta \approx \theta$ for a pendulum.

> **Definition 9.3 ($n$ times differentiable; Lecture 20, Definition 2 and Notation 3)**
>
> A function $f : I \to \mathbb{R}$ is **$n$ times differentiable** on $J \subseteq I$ if the derivatives $f', f'' = (f')', \ldots, f^{(n)} = (f^{(n - 1)})'$ all exist at every point of $J$. The $n$th derivative is written $f^{(n)}$, with $f^{(0)} = f$. We say $f$ has **$n$ continuous derivatives** on $J$ if moreover $f, f', \ldots, f^{(n)}$ are continuous on $J$.

### The Taylor polynomial

Which polynomial of degree at most $n$ best imitates $f$ near $x_0$? The natural requirement is that it agrees with $f$ at $x_0$ to as many derivatives as possible: same value, same slope, same second derivative, and so on up to order $n$. Writing the polynomial in powers of $x - x_0$ makes the answer transparent, because of the following computation.

> **Lemma 9.22 (derivatives of $(x - x_0)^j$ at $x_0$)**
>
> Let $j, k \ge 0$ be integers. The $k$th derivative of $(x - x_0)^j$, evaluated at $x = x_0$, is $j!$ if $k = j$ and $0$ if $k \neq j$.

**Proof.** By the chain rule with the inner function $x - x_0$ (derivative 1) and the power rule, the derivative of $(x - x_0)^m$ is $m(x - x_0)^{m - 1}$ for $m \ge 1$, and $0$ for $m = 0$. Repeating, for $k \le j$ the $k$th derivative is $j(j - 1)\cdots(j - k + 1)\,(x - x_0)^{j - k}$, and for $k > j$ it is $0$ (after $j$ steps we reach the constant $j!$, whose derivative is $0$). At $x = x_0$ the factor $(x - x_0)^{j - k}$ is $0$ unless $j - k = 0$, in which case the value is $j(j - 1)\cdots 1 = j!$. $\blacksquare$

So if $P(x) = \sum_{j = 0}^{n} a_j(x - x_0)^j$, then $P^{(k)}(x_0) = k!\,a_k$ for $k \le n$: each derivative at $x_0$ picks out exactly one coefficient. Requiring $P^{(k)}(x_0) = f^{(k)}(x_0)$ forces $a_k = \frac{f^{(k)}(x_0)}{k!}$.

> **Definition 9.4 (Taylor polynomial and remainder; Lecture 20, Definition 5)**
>
> If $f^{(n)}(x_0)$ exists (so $f$ is $(n - 1)$ times differentiable on a neighbourhood of $x_0$ in its domain), the **$n$th order Taylor polynomial at $x_0$** is
>
> $\displaystyle P_n(x) = \sum_{k = 0}^{n}\frac{f^{(k)}(x_0)}{k!}(x - x_0)^k = f(x_0) + f'(x_0)(x - x_0) + \frac{f''(x_0)}{2}(x - x_0)^2 + \cdots + \frac{f^{(n)}(x_0)}{n!}(x - x_0)^n,$
>
> and $R_n(x) = f(x) - P_n(x)$ is the **$n$th order remainder**.

By Lemma 9.22, $P_n^{(k)}(x_0) = f^{(k)}(x_0)$ for $k = 0, 1, \ldots, n$, and $P_n^{(n + 1)}$ is identically $0$ because $P_n$ has degree at most $n$. The first-order Taylor polynomial $P_1(x) = f(x_0) + f'(x_0)(x - x_0)$ is the tangent line.

For $\sin$ at $x_0 = 0$ (using $\sin' = \cos$, $\cos' = -\sin$), the derivatives cycle through $\sin, \cos, -\sin, -\cos$, whose values at $0$ are $0, 1, 0, -1$. So

$$
P_1(x) = P_2(x) = x, \qquad P_3(x) = P_4(x) = x - \frac{x^3}{6}, \qquad P_5(x) = P_6(x) = x - \frac{x^3}{6} + \frac{x^5}{120}.
$$

The even-order terms vanish because $\sin$ is odd.

### The theorem and its proof

> **Theorem 9.23 (Taylor's theorem with Lagrange remainder; Lecture 20, Theorem 4)**
>
> Suppose $f : [a, b] \to \mathbb{R}$ has $n$ continuous derivatives on $[a, b]$ and that $f^{(n + 1)}$ exists on $(a, b)$. Given $x_0, x \in [a, b]$ with $x \neq x_0$, there is a point $c$ strictly between $x_0$ and $x$ such that
>
> $\displaystyle f(x) = \sum_{k = 0}^{n}\frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + \frac{f^{(n + 1)}(c)}{(n + 1)!}(x - x_0)^{n + 1} .$

(If $x = x_0$ both sides equal $f(x_0)$ for any $c$.) The last term, the remainder in **Lagrange form**, looks exactly like the next term of the Taylor polynomial, except that the derivative is evaluated at an unknown point $c$ instead of at $x_0$. For $n = 0$ the theorem reads $f(x) = f(x_0) + f'(c)(x - x_0)$: the Mean Value Theorem.

**Proof.** The lecture says it will "essentially apply the Mean Value Theorem $n + 1$ times"; more precisely we apply Rolle's theorem $n + 1$ times, to $g$ and its derivatives. Fix $x \neq x_0$ and define the number

$$
M = \frac{f(x) - P_n(x)}{(x - x_0)^{n + 1}}, \qquad\text{so that}\qquad f(x) = P_n(x) + M(x - x_0)^{n + 1}.
$$

We must show $M = \frac{f^{(n + 1)}(c)}{(n + 1)!}$ for some $c$ strictly between $x_0$ and $x$. Define, for $s \in [a, b]$,

$$
g(s) = f(s) - P_n(s) - M(s - x_0)^{n + 1}.
$$

*Regularity of $g$.* $P_n$ and $M(s - x_0)^{n + 1}$ are polynomials in $s$, differentiable as often as we like. So for $k = 0, 1, \ldots, n$ the function $g^{(k)}$ exists and is continuous on $[a, b]$, and $g^{(n + 1)}$ exists on $(a, b)$, just like $f$.

*Zeros of $g$ and its derivatives at $x_0$.* For $k = 0, 1, \ldots, n$, Lemma 9.22 gives $P_n^{(k)}(x_0) = f^{(k)}(x_0)$, and the $k$th derivative of $(s - x_0)^{n + 1}$ at $x_0$ is $0$ because $k \neq n + 1$. Hence

$$
g(x_0) = g'(x_0) = \cdots = g^{(n)}(x_0) = 0 .
$$

*A zero at $x$.* By the choice of $M$, $g(x) = f(x) - P_n(x) - M(x - x_0)^{n + 1} = 0$.

*Rolle, $n + 1$ times.* Since $g(x_0) = g(x) = 0$, and $g$ is continuous on the closed interval between $x_0$ and $x$ and differentiable inside it, Rolle's theorem gives $x_1$ strictly between $x_0$ and $x$ with $g'(x_1) = 0$. Now $g'(x_0) = g'(x_1) = 0$; if $n \ge 1$, $g'$ is continuous on the closed interval between $x_0$ and $x_1$ and differentiable inside it, so Rolle gives $x_2$ strictly between $x_0$ and $x_1$ with $g''(x_2) = 0$. Continuing, we obtain points $x_1, x_2, \ldots, x_{n + 1}$, each strictly between $x_0$ and the previous one, with $g^{(k)}(x_k) = 0$. At the last step Rolle's theorem is applied to $g^{(n)}$, which is continuous on the closed interval and has a derivative $g^{(n + 1)}$ inside it. Let $c = x_{n + 1}$; it lies strictly between $x_0$ and $x$, and $g^{(n + 1)}(c) = 0$.

*Reading off $M$.* Differentiate $g$ $n + 1$ times: $P_n^{(n + 1)} = 0$ (degree at most $n$), and the $(n + 1)$st derivative of $M(s - x_0)^{n + 1}$ is the constant $M\,(n + 1)!$. Therefore

$$
0 = g^{(n + 1)}(c) = f^{(n + 1)}(c) - M\,(n + 1)!, \qquad\text{so}\qquad M = \frac{f^{(n + 1)}(c)}{(n + 1)!} . \qquad \blacksquare
$$

> **Key idea: Taylor's theorem as an error bound**
>
> If $\lvert f^{(n + 1)}(t) \rvert \le K$ for all $t$ between $x_0$ and $x$, then $\displaystyle \lvert f(x) - P_n(x) \rvert \le \frac{K\,\lvert x - x_0 \rvert^{n + 1}}{(n + 1)!}.$ The error shrinks like the $(n + 1)$st power of the distance, and the factorial helps enormously when $K$ stays moderate.

> **Worked example 9.11: a square root with a guaranteed error**
>
> Estimate $\sqrt{4.2}$ using $f(x) = \sqrt{x} = x^{1/2}$ at $x_0 = 4$ with $n = 2$. The derivatives (Exercise 9.2 for the first; the others by the quotient rule, writing $x^{-1/2} = 1/\sqrt{x}$ and $x^{-3/2} = 1/(x\sqrt{x})$) are
>
> $f'(x) = \frac12 x^{-1/2}$, $f''(x) = -\frac14 x^{-3/2}$, $f'''(x) = \frac38 x^{-5/2}$.
>
> At $4$: $f(4) = 2$, $f'(4) = \frac14$, $f''(4) = -\frac14\cdot\frac18 = -\frac{1}{32}$. So
>
> $\displaystyle P_2(x) = 2 + \frac{x - 4}{4} - \frac{(x - 4)^2}{64}, \qquad P_2(4.2) = 2 + 0.05 - \frac{0.04}{64} = 2.049375 .$
>
> The remainder is $R_2(4.2) = \frac{f'''(c)}{3!}(0.2)^3 = \frac{3}{8\cdot 6}c^{-5/2}\cdot 0.008 = \frac{0.008}{16\,c^{5/2}}$ for some $c \in (4, 4.2)$. Since $c^{5/2}$ lies between $4^{5/2} = 32$ and $4.2^{5/2} \approx 36.15$, we get $1.38\times 10^{-5} < R_2(4.2) < \frac{0.008}{512} = 1.5625\times 10^{-5}$.
>
> So $\sqrt{4.2}$ lies between $2.049375 + 0.0000138 = 2.0493888$ and $2.049375 + 0.0000156 = 2.0493906$. The true value is $\sqrt{4.2} = 2.0493902\ldots$, with actual error $1.52\times 10^{-5}$, inside the bracket. The sign of the remainder also tells us $P_2$ *underestimates*: the theorem gives not just a size but a direction.

> **Worked example 9.12: how good is $x - \frac{x^3}{6}$?**
>
> Approximate $\sin(0.5)$ by the Taylor polynomial at $0$. Because $P_3 = P_4 = x - \frac{x^3}{6}$, we may use the remainder for $n = 4$, which involves the fifth derivative $\cos$: $R_4(x) = \frac{\cos c}{120}x^5$, so $\lvert R_4(0.5) \rvert \le \frac{0.5^5}{120} = \frac{0.03125}{120} \approx 2.604\times 10^{-4}$.
>
> Now $P_4(0.5) = 0.5 - \frac{0.125}{6} = 0.4791667$ and $\sin(0.5) = 0.4794255\ldots$, so the actual error is $2.589\times 10^{-4}$: the bound is almost sharp, because $\cos c$ is close to $1$ for $c \in (0, 0.5)$. Using the $n = 3$ form instead would give the weaker bound $\frac{0.5^4}{24} \approx 2.604\times 10^{-3}$.

The interactive below lets you vary the function, the degree $n$ and the point $x$, and compares the actual error $\lvert f(x) - P_n(x) \rvert$ with the Lagrange bound. Watch three things: for fixed $x$ the error drops rapidly as $n$ grows (for $\sin$); for fixed $n$ the error grows like $\lvert x - x_0 \rvert^{n + 1}$; and for $\frac{1}{1 - x}$ at $x_0 = 0$ the approximation improves with $n$ only while $\lvert x \rvert < 1$.

<!-- visual:i9-2 -->

### What Taylor's theorem does not say

Rodriguez stresses a limitation in Lecture 20. He discusses a function that can be differentiated as many times as you like, with every derivative at $0$ equal to $0$. Its Taylor polynomials at $0$ are all identically zero, so the function is *equal to its remainder* near $0$: "the remainder term carries all of $f$". Throwing away the remainder would claim that the function is zero, which it is not. The standard example (beyond the retained course text, which does not record the formula) is $f(x) = e^{-1/x^2}$ for $x \neq 0$, $f(0) = 0$. Taylor's theorem is always *true*; what can fail is the hope that $R_n(x) \to 0$ as $n \to \infty$. Whether it does depends on how fast the derivatives grow, which is why the error bound, not the polynomial alone, is the real content of the theorem.

At the other extreme are polynomials. If $p$ has degree $d$, then $p^{(d + 1)} = 0$, so $R_d = 0$ and $P_d = p$ exactly: the Taylor polynomial of degree $d$ at $x_0$ is $p$ itself, rewritten in powers of $x - x_0$. For instance, for $p(x) = x^3$ at $x_0 = 1$: $p(1) = 1$, $p'(1) = 3$, $p''(1) = 6$, $p'''(1) = 6$, so $x^3 = 1 + 3(x - 1) + 3(x - 1)^2 + (x - 1)^3$, which is the binomial expansion of $(1 + (x - 1))^3$.

## 9.11 Using Taylor's theorem: extrema and limits

### The second derivative test

At a critical point the first-order term of the Taylor polynomial vanishes, so the second-order term decides what the function does nearby. Lecture 20 makes this precise.

> **Theorem 9.24 (second derivative test; Lecture 20, Theorem 6)**
>
> Suppose $f : (a, b) \to \mathbb{R}$ has two continuous derivatives, $x_0 \in (a, b)$, $f'(x_0) = 0$ and $f''(x_0) > 0$. Then $f$ has a strict relative minimum at $x_0$.

**Proof.** Since $f''$ is continuous at $x_0$, $\lim_{t \to x_0} f''(t) = f''(x_0) > 0$. By sign preservation (Theorem 7.11, an Assignment 7 exercise, as Rodriguez recalls) there is $\delta > 0$ with $(x_0 - \delta, x_0 + \delta) \subseteq (a, b)$ and $f''(t) > 0$ for all $t$ in this interval (at $t = x_0$ by hypothesis). Let $x$ be in the interval with $x \neq x_0$. Apply Taylor's theorem with $n = 1$ on the closed interval with endpoints $x_0$ and $x$, on which $f$ and $f'$ are continuous and $f''$ exists: for some $c$ strictly between $x_0$ and $x$,

$$
f(x) = f(x_0) + f'(x_0)(x - x_0) + \frac{f''(c)}{2}(x - x_0)^2 = f(x_0) + \frac{f''(c)}{2}(x - x_0)^2 .
$$

Here $c$ lies in the interval, so $f''(c) > 0$, and $(x - x_0)^2 > 0$. Hence $f(x) > f(x_0)$ for all $x \neq x_0$ within $\delta$ of $x_0$. $\blacksquare$

Applied to $-f$: if $f'(x_0) = 0$ and $f''(x_0) < 0$, then $f$ has a strict relative maximum at $x_0$.

> **Worked example 9.13: classifying critical points**
>
> Let $f(x) = x^4 - 2x^2$. Then $f'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1)$, with critical points $-1, 0, 1$, and $f''(x) = 12x^2 - 4$.
>
> - $f''(0) = -4 < 0$: strict relative maximum at $0$, value $f(0) = 0$.
> - $f''(\pm 1) = 12 - 4 = 8 > 0$: strict relative minima at $\pm 1$, value $f(\pm 1) = 1 - 2 = -1$.
>
> Check: $f(\pm 0.1) = 0.0001 - 0.02 = -0.0199 < 0 = f(0)$, and $f(1.1) = 1.4641 - 2.42 = -0.9559 > -1$, $f(0.9) = 0.6561 - 1.62 = -0.9639 > -1$.

When $f''(x_0) = 0$ the test says nothing. The three functions $x^4$, $-x^4$ and $x^3$ all have $f'(0) = f''(0) = 0$; the first has a strict minimum at $0$, the second a strict maximum, the third neither. Taylor's theorem with more terms decides such cases: Problem 4 of Assignment 11, the *three-derivative test*, shows that $f'(x_0) = f''(x_0) = 0 \neq f'''(x_0)$ forces neither a maximum nor a minimum (Exercise 9.15).

### Limits from Taylor polynomials

Taylor's theorem also computes limits, often more transparently than L'Hôpital's rule, because it shows the size of every term.

> **Worked example 9.14: $\lim_{x \to 0}\frac{1 - \cos x}{x^2}$**
>
> Apply Taylor's theorem to $\cos$ at $x_0 = 0$ with $n = 3$. The derivatives $\cos, -\sin, -\cos, \sin, \cos$ have values $1, 0, -1, 0$ at $0$ (the first four), so $P_3(x) = 1 - \frac{x^2}{2}$, and the remainder involves the fourth derivative, $\cos$: for $x \neq 0$ there is $c_x$ between $0$ and $x$ with
>
> $\displaystyle \cos x = 1 - \frac{x^2}{2} + \frac{\cos c_x}{24}x^4, \qquad\text{so}\qquad \frac{1 - \cos x}{x^2} = \frac12 - \frac{\cos c_x}{24}x^2 .$
>
> Since $\lvert \cos c_x \rvert \le 1$, the last term is at most $\frac{x^2}{24}$ in absolute value, which tends to $0$. So the limit is $\frac12$, and the formula even says how fast: the quotient is within $\frac{x^2}{24}$ of $\frac12$. Check at $x = 0.1$: $\cos 0.1 = 0.99500417$, so the quotient is $0.4995835$, and indeed $\lvert 0.4995835 - 0.5 \rvert = 0.0004165$, just inside the bound $\frac{0.01}{24} \approx 0.0004167$.

Problem 3 of Assignment 11 asks for two more limits of this type; they are Exercise 9.13.

## 9.12 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) If $f$ is differentiable at $c$, then $f$ is continuous at $c$. (b) Every continuous $f : \mathbb{R} \to \mathbb{R}$ is differentiable at some point. (c) If $f'(c) = 0$, then $f$ has a relative extremum at $c$. (d) If $f$ is differentiable on $(a, b)$ and has a relative maximum at $c \in (a, b)$, then $f'(c) = 0$. (e) If $f$ is differentiable on $\mathbb{R}$, then $f'$ is continuous on $\mathbb{R}$. (f) If $f'(x) > 0$ for every $x$ in $S = (0, 1) \cup (1, 2)$, then $f$ is increasing on $S$.
2. **(Computation)** Using only the definition of the derivative: (a) show that $f(x) = \frac1x$ is differentiable at every $c \neq 0$ with $f'(c) = -\frac{1}{c^2}$; (b) show that $f(x) = \sqrt{x}$ on $[0, \infty)$ is differentiable at every $c > 0$ with $f'(c) = \frac{1}{2\sqrt c}$; (c) show that $\sqrt{x}$ is not differentiable at $0$. Check (a) and (b) numerically with $c = 2$, $x = 2.1$ and $c = 4$, $x = 4.41$.
3. **(Computation)** Verify the identity $x^4 - c^4 = (x - c)(x^3 + x^2c + xc^2 + c^3)$ by expanding, and use it to compute the derivative of $f(x) = 5x^4$ at $c = -1$ directly from the definition. Evaluate the difference quotient at $x = -0.9$.
4. **(Computation)** Let $h(x) = \dfrac{(2x + 1)^3}{x^2 + 1}$. Compute $h'(0)$ and $h'(1)$ using the quotient and chain rules, and find the tangent line at $x = 1$.
5. **(Proof)** (The quotient rule, left as an exercise in Lecture 19.) Let $g : I \to \mathbb{R}$ be differentiable at $c$ with $g(x) \neq 0$ for all $x \in I$. (a) Prove from the definition that $1/g$ is differentiable at $c$ with $(1/g)'(c) = -\frac{g'(c)}{g(c)^2}$. (b) Deduce part 3 of Theorem 9.11 from (a) and the product rule.
6. **(Proof)** (Assignment 10, Problem 2; Lebl, Exercise 4.1.11.) Suppose $f : I \to \mathbb{R}$ is bounded, $g : I \to \mathbb{R}$ is differentiable at $c \in I$, and $g(c) = g'(c) = 0$. (a) Prove that $h = fg$ is differentiable at $c$ with $h'(c) = 0$. Why can the product rule not be used? (b) Deduce Theorem 9.6. (c) Let $D$ be the Dirichlet function ($D(x) = 1$ for rational $x$, $0$ otherwise). Show that $x^2D(x)$ is differentiable at $0$ and at no other point.
7. **(Computation and concept)** Let $f(x) = x\lvert x \rvert$. Show that $f$ is differentiable on $\mathbb{R}$ with $f'(x) = 2\lvert x \rvert$, that $f'$ is continuous, and that $f''(0)$ does not exist.
8. **(Computation)** (a) Find every $c$ promised by the Mean Value Theorem for $f(x) = x^3 - x$ on $[-1, 2]$. (b) Do the same for $f(x) = \sqrt{x}$ on $[1, 4]$, after checking the hypotheses.
9. **(Proof)** (Assignment 11, Problem 1.) Prove that the equation $x^{1121} + x^{2021} + x + 1 = 0$ has exactly one real root, and show that it lies in $(-1, 0)$.
10. **(Proof)** (Assignment 10, Problem 1.) A function $f : I \to \mathbb{R}$ satisfies a *Hölder condition with exponent $\alpha > 0$* if there is $C > 0$ with $\lvert f(x) - f(y) \rvert \le C\lvert x - y \rvert^{\alpha}$ for all $x, y \in I$. (a) Prove that such an $f$ is uniformly continuous on $I$. (b) Prove that if $\alpha > 1$, then $f$ is constant. (c) Show that $\sqrt{x}$ satisfies a Hölder condition with exponent $\frac12$ on $[0, 1]$.
11. **(Proof)** (Assignment 10, Problem 3.) Let $f : \mathbb{R} \to \mathbb{R}$ be differentiable. (a) Prove that $f$ is Lipschitz continuous if and only if $f'$ is bounded. (b) Using $\sin' = \cos$, decide whether $f(x) = \sin(x^2)$ is Lipschitz on $\mathbb{R}$, and whether it is Lipschitz on $[-1, 1]$.
12. **(Proof)** (Assignment 10, Problem 5; Lebl, Exercise 4.2.13(b).) (a) Suppose $f : (a, b) \to \mathbb{R}$ is continuous, differentiable at every point except possibly $c \in (a, b)$, and $\lim_{x \to c} f'(x) = L$. Prove that $f$ is differentiable at $c$ and $f'(c) = L$. (b) Apply (a) to $f(x) = 1 + \sin x$ for $x \ge 0$ and $f(x) = 1 + x + x^2$ for $x < 0$. (c) Show by an example that the converse of (a) is false.
13. **(Computation)** (Assignment 11, Problem 3.) Compute (a) $\displaystyle \lim_{x \to 0}\frac{x - \sin x}{x^3}$ and (b) $\displaystyle \lim_{x \to \pi/2}\frac{1 - \sin x}{(x - \pi/2)^2}$, each in two ways: with Taylor's theorem and with L'Hôpital's rule (or a substitution).
14. **(Computation)** (Assignment 11, Problem 2.) Compute the fourth Taylor polynomial of (a) $\sin x$ at $x_0 = 0$ and (b) $f(x) = \frac{1}{1 - x}$ at $x_0 = -1$. For (b), compare the actual error $f(0) - P_4(0)$ with what the Lagrange remainder predicts, and find the point $c$ of Taylor's theorem exactly.
15. **(Proof)** (Assignment 11, Problem 4: the three-derivative test.) Suppose $f : (a, b) \to \mathbb{R}$ has three continuous derivatives, $c \in (a, b)$, $f'(c) = f''(c) = 0$ and $f'''(c) > 0$. Prove that $f$ has neither a relative maximum nor a relative minimum at $c$. Illustrate with $f(x) = x^3 + x^4$ at $0$.
16. **(Application)** A calculator evaluates $\sin 1$ by a Taylor polynomial at $0$. What is the smallest $n$ for which the Lagrange bound guarantees $\lvert \sin 1 - P_n(1) \rvert < 10^{-6}$? Is $P_7$ good enough? Compute $P_9(1)$ and its actual error.
17. **(Proof)** (a) Suppose $f$ is differentiable on $\mathbb{R}$ and has $n \ge 2$ distinct real roots. Prove that $f'$ has at least $n - 1$ distinct real roots. (b) Deduce by induction that a polynomial of degree $n \ge 1$ has at most $n$ real roots. (c) Prove that $x^3 - 3x + 1$ has exactly three real roots.

### Solutions

> **Solution 9.1**
>
> (a) True: Theorem 9.4.
>
> (b) False: Weierstrass's function $W$ (Theorem 9.10) is continuous on $\mathbb{R}$ and differentiable nowhere.
>
> (c) False: $f(x) = x^3$ has $f'(0) = 0$ but takes negative values to the left of $0$ and positive values to the right, so $0$ is not a relative extremum.
>
> (d) True. The proof of Theorem 9.13 used only an open interval $(c - \delta, c + \delta)$ around $c$ on which $f(x) \le f(c)$ and differentiability at $c$; both are available here.
>
> (e) False: $f(x) = x^2\sin(1/x)$, $f(0) = 0$, is differentiable everywhere (Theorem 9.6 and the rules), but $f'(x) = 2x\sin(1/x) - \cos(1/x)$ for $x \neq 0$ has no limit at $0$, so $f'$ is not continuous at $0$.
>
> (f) False: let $f(x) = x$ on $(0, 1)$ and $f(x) = x - 5$ on $(1, 2)$. Then $f' = 1 > 0$ on $S$, but $\frac12 < \frac32$ while $f(\frac12) = 0.5 > f(\frac32) = -3.5$. Theorem 9.18 needs an interval; the MVT cannot be applied across the gap at $1$.

> **Solution 9.2**
>
> (a) Fix $c \neq 0$. For $x \neq c$ with $x \neq 0$, $\displaystyle \frac{\frac1x - \frac1c}{x - c} = \frac{\frac{c - x}{xc}}{x - c} = -\frac{1}{xc}$. As $x \to c$, $xc \to c^2 \neq 0$, so by the limit laws the quotient tends to $-\frac{1}{c^2}$. (The domain of $\frac1x$ near $c$ is an interval around $c$ not containing $0$, on which this computation is valid.) Check: $c = 2$, $x = 2.1$: $\frac{1/2.1 - 0.5}{0.1} = \frac{0.4761905 - 0.5}{0.1} = -0.238095 = -\frac{1}{4.2}$, close to $-\frac14$.
>
> (b) Fix $c > 0$. For $x \ge 0$, $x \neq c$, multiply numerator and denominator by $\sqrt x + \sqrt c > 0$: since $(\sqrt x - \sqrt c)(\sqrt x + \sqrt c) = x - c$, $\displaystyle \frac{\sqrt x - \sqrt c}{x - c} = \frac{1}{\sqrt x + \sqrt c}$. The square root is continuous at $c$ (Chapter 8 proved $\lvert \sqrt x - \sqrt c \rvert \le \sqrt{\lvert x - c \rvert}$), so the denominator tends to $2\sqrt c \neq 0$ and the quotient to $\frac{1}{2\sqrt c}$. Check: $c = 4$, $x = 4.41$: $\frac{2.1 - 2}{0.41} = 0.243902 = \frac{1}{4.1}$, close to $\frac14$.
>
> (c) At $c = 0$ only $x > 0$ is allowed, and $\frac{\sqrt x - 0}{x - 0} = \frac{1}{\sqrt x}$. Along $x_n = \frac{1}{n^2} \to 0$ this equals $n$, which is unbounded, so the quotient has no (finite) limit. The graph has a vertical tangent at the origin.

> **Solution 9.3**
>
> Expanding, $(x - c)(x^3 + x^2c + xc^2 + c^3) = x^4 + x^3c + x^2c^2 + xc^3 - x^3c - x^2c^2 - xc^3 - c^4 = x^4 - c^4$: the middle terms cancel in pairs (the telescoping of Section 9.2 with $n = 4$).
>
> So for $x \neq c$, $\frac{5x^4 - 5c^4}{x - c} = 5(x^3 + x^2c + xc^2 + c^3)$, a polynomial in $x$, whose limit as $x \to c$ is its value $5\cdot 4c^3 = 20c^3$. At $c = -1$: $f'(-1) = -20$.
>
> At $x = -0.9$: directly, $\frac{5(0.6561 - 1)}{-0.9 + 1} = \frac{5(-0.3439)}{0.1} = -17.195$; from the factorisation, $5(-0.729 - 0.81 - 0.9 - 1) = 5(-3.439) = -17.195$. The two agree, and the value is on its way to $-20$.

> **Solution 9.4**
>
> Write $h = u/v$ with $u(x) = (2x + 1)^3$ and $v(x) = x^2 + 1$, which never vanishes. By the chain rule $u'(x) = 3(2x + 1)^2\cdot 2 = 6(2x + 1)^2$, and $v'(x) = 2x$. By the quotient rule $h' = \frac{u'v - uv'}{v^2}$.
>
> At $x = 0$: $u = 1$, $u' = 6$, $v = 1$, $v' = 0$, so $h'(0) = \frac{6\cdot 1 - 1\cdot 0}{1} = 6$.
>
> At $x = 1$: $u = 27$, $u' = 6\cdot 9 = 54$, $v = 2$, $v' = 2$, so $h'(1) = \frac{54\cdot 2 - 27\cdot 2}{4} = \frac{108 - 54}{4} = 13.5$.
>
> Since $h(1) = \frac{27}{2} = 13.5$, the tangent line at $1$ is $y = 13.5 + 13.5(x - 1) = 13.5x$, which happens to pass through the origin.

> **Solution 9.5**
>
> (a) For $x \neq c$,
>
> $\displaystyle \frac{\frac{1}{g(x)} - \frac{1}{g(c)}}{x - c} = \frac{g(c) - g(x)}{g(x)g(c)(x - c)} = -\frac{g(x) - g(c)}{x - c}\cdot\frac{1}{g(x)g(c)} .$
>
> As $x \to c$, the first factor tends to $g'(c)$, and $g(x) \to g(c)$ because $g$ is continuous at $c$ (Theorem 9.4). Since $g(c)^2 \neq 0$, the limit laws give the limit $-\frac{g'(c)}{g(c)^2}$.
>
> (b) Write $\frac{f}{g} = f\cdot\frac1g$ and apply the product rule and (a):
>
> $\displaystyle \Big(\frac fg\Big)'(c) = f'(c)\frac{1}{g(c)} + f(c)\Big(-\frac{g'(c)}{g(c)^2}\Big) = \frac{f'(c)g(c) - f(c)g'(c)}{g(c)^2} .$

> **Solution 9.6**
>
> (a) Let $\lvert f(x) \rvert \le B$ for all $x \in I$. Then $h(c) = f(c)g(c) = 0$, and for $x \neq c$,
>
> $\displaystyle \left\lvert \frac{h(x) - h(c)}{x - c} \right\rvert = \lvert f(x) \rvert\cdot\left\lvert \frac{g(x) - g(c)}{x - c} \right\rvert \le B\left\lvert \frac{g(x) - g(c)}{x - c} \right\rvert ,$
>
> using $g(c) = 0$. The right side tends to $B\lvert g'(c) \rvert = 0$, so by the squeeze theorem (Theorem 7.9) the difference quotient of $h$ tends to $0$: $h'(c) = 0$. The product rule cannot be used because $f$ need not be differentiable at $c$, or even continuous there.
>
> (b) Take $f(x) = \sin(1/x)$ for $x \neq 0$ and $f(0) = 0$, bounded by $1$, and $g(x) = x^2$, with $g(0) = 0$ and $g'(0) = 0$. Then $fg$ is the function of Theorem 9.6, so it is differentiable at $0$ with derivative $0$.
>
> (c) $D$ is bounded by $1$ and $g(x) = x^2$ satisfies $g(0) = g'(0) = 0$, so $x^2D(x)$ is differentiable at $0$ with derivative $0$ by (a). At $c \neq 0$ it is not even continuous: by density (Chapter 3) there are rationals $r_n \to c$ and irrationals $s_n \to c$; then $r_n^2D(r_n) = r_n^2 \to c^2$ and $s_n^2D(s_n) = 0 \to 0$. Since $c^2 \neq 0$, the function has no limit at $c$, so it is not continuous at $c$, and by Theorem 9.4 not differentiable there.

> **Solution 9.7**
>
> On the open interval $(0, \infty)$, $f(x) = x^2$, so $f'(x) = 2x = 2\lvert x \rvert$; the derivative at a point depends only on the values of $f$ near that point. On $(-\infty, 0)$, $f(x) = -x^2$, so $f'(x) = -2x = 2\lvert x \rvert$. At $0$: $\frac{f(x) - f(0)}{x - 0} = \frac{x\lvert x \rvert}{x} = \lvert x \rvert \to 0$, so $f'(0) = 0 = 2\lvert 0 \rvert$.
>
> Thus $f' = 2\lvert x \rvert$ on all of $\mathbb{R}$, which is continuous. But $f'$ is twice the absolute value, which is not differentiable at $0$ (Theorem 9.5: its difference quotient at $0$ is $\pm 2$ on the two sides). So $f$ is continuously differentiable on $\mathbb{R}$ but $f''(0)$ does not exist. Each extra derivative is a genuinely stronger condition.

> **Solution 9.8**
>
> (a) $f$ is a polynomial, so the hypotheses hold. $f(-1) = -1 + 1 = 0$ and $f(2) = 8 - 2 = 6$, so the chord slope is $\frac{6 - 0}{2 - (-1)} = 2$. Solve $f'(c) = 3c^2 - 1 = 2$: $c^2 = 1$, $c = \pm 1$. But $c$ must lie in the *open* interval $(-1, 2)$, which excludes $-1$. So the only point is $c = 1$. Check: $f'(1) = 3 - 1 = 2$.
>
> (b) $\sqrt x$ is continuous on $[1, 4]$ and differentiable on $(1, 4)$ (Exercise 9.2). The chord slope is $\frac{2 - 1}{4 - 1} = \frac13$. Solve $\frac{1}{2\sqrt c} = \frac13$: $\sqrt c = \frac32$, $c = \frac94 = 2.25 \in (1, 4)$.

> **Solution 9.9**
>
> Let $p(x) = x^{1121} + x^{2021} + x + 1$, a polynomial, hence continuous and differentiable on $\mathbb{R}$.
>
> *Existence.* Both exponents $1121$ and $2021$ are odd, so $p(-1) = -1 - 1 - 1 + 1 = -2 < 0$, while $p(0) = 1 > 0$. By the intermediate value theorem there is a root in $(-1, 0)$.
>
> *Uniqueness.* $p'(x) = 1121x^{1120} + 2021x^{2020} + 1$. The exponents $1120$ and $2020$ are even, so the first two terms are $\ge 0$ and $p'(x) \ge 1 > 0$ for all $x$. Hence $p$ is strictly increasing (Section 9.8) and has at most one root.
>
> So there is exactly one real root, and it lies in $(-1, 0)$. (Numerically it is about $-0.99523$, very close to $-1$: the two huge powers are negligible unless $\lvert x \rvert$ is close to $1$.)

> **Solution 9.10**
>
> (a) Let $\varepsilon > 0$ and put $\delta = (\varepsilon/C)^{1/\alpha} > 0$, which depends only on $\varepsilon$. If $x, y \in I$ and $\lvert x - y \rvert < \delta$, then, since $t \mapsto t^{\alpha}$ is strictly increasing on $[0, \infty)$, $\lvert f(x) - f(y) \rvert \le C\lvert x - y \rvert^{\alpha} < C\delta^{\alpha} = \varepsilon$. So $f$ is uniformly continuous.
>
> (b) Let $\alpha > 1$ and $c \in I$. For $x \neq c$,
>
> $\displaystyle \left\lvert \frac{f(x) - f(c)}{x - c} \right\rvert \le C\lvert x - c \rvert^{\alpha - 1} .$
>
> Since $\alpha - 1 > 0$, the right side tends to $0$ as $x \to c$, so the difference quotient tends to $0$ by the squeeze theorem: $f'(c) = 0$. This holds at every $c \in I$, and $I$ is an interval, so $f$ is constant by Theorem 9.16.
>
> (c) For $0 \le y \le x \le 1$: $\sqrt{xy} \ge \sqrt{y\cdot y} = y$, so $(\sqrt x - \sqrt y)^2 = x - 2\sqrt{xy} + y \le x - 2y + y = x - y$. Taking square roots, $\lvert \sqrt x - \sqrt y \rvert \le \lvert x - y \rvert^{1/2}$; by symmetry this holds for all $x, y \in [0, 1]$, so $C = 1$, $\alpha = \frac12$ works. Since $\sqrt x$ is not Lipschitz on $[0, 1]$ (Chapter 8), Hölder conditions with $\alpha < 1$ are genuinely weaker than Lipschitz ($\alpha = 1$), and by (b) those with $\alpha > 1$ are satisfied only by constants.

> **Solution 9.11**
>
> (a) ($\Leftarrow$) If $\lvert f' \rvert \le L$ on $\mathbb{R}$, Theorem 9.19 gives $\lvert f(x) - f(y) \rvert \le L\lvert x - y \rvert$.
>
> ($\Rightarrow$) Suppose $\lvert f(x) - f(y) \rvert \le L\lvert x - y \rvert$ for all $x, y$. For each $c$ and $x \neq c$, $\left\lvert \frac{f(x) - f(c)}{x - c} \right\rvert \le L$. Limits preserve non-strict inequalities (Theorem 7.8), so $\lvert f'(c) \rvert = \lim_{x \to c}\left\lvert \frac{f(x) - f(c)}{x - c} \right\rvert \le L$. So $f'$ is bounded by $L$.
>
> (b) By the chain rule $f'(x) = 2x\cos(x^2)$. At $x_n = \sqrt{2\pi n}$ we have $\cos(x_n^2) = \cos(2\pi n) = 1$, so $f'(x_n) = 2\sqrt{2\pi n} \to \infty$. Thus $f'$ is unbounded and $f$ is not Lipschitz on $\mathbb{R}$, by (a). On $[-1, 1]$, $\lvert f'(x) \rvert \le 2\cdot 1\cdot 1 = 2$, so $f$ is Lipschitz there with constant $2$ (Theorem 9.19 on the interval $[-1, 1]$). The secants of $\sin(x^2)$ get steeper and steeper far out, because the oscillations get faster while keeping height $1$.

> **Solution 9.12**
>
> (a) Choose $\delta_0 > 0$ with $(c - \delta_0, c + \delta_0) \subseteq (a, b)$. Let $x \in (c, c + \delta_0)$. Then $f$ is continuous on $[c, x]$ and differentiable on $(c, x)$ (only $c$ itself might be a bad point), so the MVT gives $\xi_x \in (c, x)$ with $\frac{f(x) - f(c)}{x - c} = f'(\xi_x)$. The same holds for $x \in (c - \delta_0, c)$, with $\xi_x \in (x, c)$.
>
> Let $\varepsilon > 0$. Since $f'(t) \to L$ as $t \to c$, there is $\delta \in (0, \delta_0]$ with $\lvert f'(t) - L \rvert < \varepsilon$ whenever $0 < \lvert t - c \rvert < \delta$. If $0 < \lvert x - c \rvert < \delta$, then $0 < \lvert \xi_x - c \rvert < \lvert x - c \rvert < \delta$, so $\left\lvert \frac{f(x) - f(c)}{x - c} - L \right\rvert = \lvert f'(\xi_x) - L \rvert < \varepsilon$. Hence $f'(c) = L$.
>
> (b) Both pieces tend to $1 = f(0)$ at $0$ ($1 + \sin 0 = 1$ and $1 + 0 + 0 = 1$), so $f$ is continuous at $0$, and it is clearly continuous and differentiable elsewhere. For $x > 0$, $f'(x) = \cos x \to 1$; for $x < 0$, $f'(x) = 1 + 2x \to 1$. So $\lim_{x \to 0} f'(x) = 1$, and by (a) $f'(0) = 1$, without computing a single difference quotient at $0$.
>
> (c) $f(x) = x^2\sin(1/x)$, $f(0) = 0$, is differentiable at $0$ with $f'(0) = 0$, but $\lim_{x \to 0} f'(x)$ does not exist (Section 9.3). So differentiability at $c$ does not imply that $f'$ has a limit at $c$.

> **Solution 9.13**
>
> (a) *Taylor.* For $\sin$ at $0$ with $n = 4$: $\sin x = x - \frac{x^3}{6} + \frac{\cos c_x}{120}x^5$ for some $c_x$ between $0$ and $x$ (the fifth derivative of $\sin$ is $\cos$). So $\displaystyle \frac{x - \sin x}{x^3} = \frac16 - \frac{\cos c_x}{120}x^2$, and the last term is at most $\frac{x^2}{120} \to 0$. The limit is $\frac16$.
>
> *L'Hôpital.* $f(x) = x - \sin x$, $g(x) = x^3$ vanish at $0$; $f'(x) = 1 - \cos x$, $g'(x) = 3x^2 \neq 0$ for $x \neq 0$. By Worked example 9.14, $\frac{f'(x)}{g'(x)} = \frac13\cdot\frac{1 - \cos x}{x^2} \to \frac13\cdot\frac12 = \frac16$, so the limit is $\frac16$. Check at $x = 0.1$: $\frac{0.1 - 0.0998334}{0.001} \approx 0.16658$.
>
> (b) *Taylor at $x_0 = \frac{\pi}{2}$ with $n = 2$.* Write $t = x - \frac{\pi}{2}$. The derivatives of $\sin$ at $\frac{\pi}{2}$ are $\sin\frac{\pi}{2} = 1$, $\cos\frac{\pi}{2} = 0$, $-\sin\frac{\pi}{2} = -1$, and the third derivative is $-\cos$. So $\sin x = 1 - \frac{t^2}{2} - \frac{\cos c}{6}t^3$ for some $c$ between $\frac{\pi}{2}$ and $x$, and $\displaystyle \frac{1 - \sin x}{t^2} = \frac12 + \frac{\cos c}{6}t \to \frac12$, since $\lvert \cos c \rvert \le 1$ and $t \to 0$.
>
> *Substitution.* $\sin(\frac{\pi}{2} + t) = \cos t$, so the quotient is $\frac{1 - \cos t}{t^2} \to \frac12$ by Worked example 9.14. Check at $t = 0.1$: $0.4995835$.

> **Solution 9.14**
>
> (a) The derivatives of $\sin$ at $0$ of orders $0$ to $4$ are $0, 1, 0, -1, 0$. So $P_4(x) = 0 + x + 0 - \frac{x^3}{3!} + 0 = x - \frac{x^3}{6}$.
>
> (b) On $(-\infty, 1)$, $f(x) = (1 - x)^{-1}$. We claim $f^{(k)}(x) = k!\,(1 - x)^{-(k + 1)}$. This holds for $k = 0$, and if it holds for $k$, then by the chain rule (inner function $1 - x$, derivative $-1$) and the power rule for negative exponents (Section 9.5), $f^{(k + 1)}(x) = k!\cdot\big(-(k + 1)\big)(1 - x)^{-(k + 2)}\cdot(-1) = (k + 1)!\,(1 - x)^{-(k + 2)}$. At $x_0 = -1$: $f^{(k)}(-1) = \frac{k!}{2^{k + 1}}$, so the $k$th coefficient is $\frac{f^{(k)}(-1)}{k!} = \frac{1}{2^{k + 1}}$ and
>
> $\displaystyle P_4(x) = \frac12 + \frac{x + 1}{4} + \frac{(x + 1)^2}{8} + \frac{(x + 1)^3}{16} + \frac{(x + 1)^4}{32}.$
>
> At $x = 0$: $P_4(0) = \frac12 + \frac14 + \frac18 + \frac1{16} + \frac1{32} = \frac{31}{32}$, while $f(0) = 1$, so the actual error is $\frac{1}{32} = 0.03125$.
>
> Lagrange: $R_4(0) = \frac{f^{(5)}(c)}{5!}(0 + 1)^5 = (1 - c)^{-6}$ for some $c \in (-1, 0)$. As $1 - c \in (1, 2)$, this lies in $(\frac{1}{64}, 1)$, consistent with $\frac{1}{32}$. Solving $(1 - c)^{-6} = \frac1{32}$: $(1 - c)^6 = 2^5$, $1 - c = 2^{5/6} \approx 1.78180$, so $c = 1 - 2^{5/6} \approx -0.78180$, which does lie in $(-1, 0)$.

> **Solution 9.15**
>
> Since $f'''$ is continuous at $c$ with $f'''(c) > 0$, sign preservation (Theorem 7.11) gives $\delta > 0$ with $(c - \delta, c + \delta) \subseteq (a, b)$ and $f''' > 0$ on this interval. Let $x \neq c$ be in it. Taylor's theorem with $n = 2$ on the closed interval between $c$ and $x$ (where $f, f', f''$ are continuous and $f'''$ exists) gives $\xi$ strictly between $c$ and $x$ with
>
> $\displaystyle f(x) = f(c) + f'(c)(x - c) + \frac{f''(c)}{2}(x - c)^2 + \frac{f'''(\xi)}{6}(x - c)^3 = f(c) + \frac{f'''(\xi)}{6}(x - c)^3 .$
>
> Here $f'''(\xi) > 0$. If $x > c$ then $(x - c)^3 > 0$ and $f(x) > f(c)$; if $x < c$ then $(x - c)^3 < 0$ and $f(x) < f(c)$. So every interval around $c$ contains points where $f$ is larger than $f(c)$ and points where it is smaller: $c$ is neither a relative maximum nor a relative minimum.
>
> Example: $f(x) = x^3 + x^4$ has $f'(x) = 3x^2 + 4x^3$, $f''(x) = 6x + 12x^2$, $f'''(x) = 6 + 24x$, so $f'(0) = f''(0) = 0$ and $f'''(0) = 6 > 0$. Indeed $f(0.1) = 0.001 + 0.0001 = 0.0011 > 0$ and $f(-0.1) = -0.001 + 0.0001 = -0.0009 < 0$.

> **Solution 9.16**
>
> Every derivative of $\sin$ is $\pm\sin$ or $\pm\cos$, bounded by $1$, so Taylor's theorem at $0$ gives $\lvert \sin 1 - P_n(1) \rvert \le \frac{1}{(n + 1)!}$. We need $(n + 1)! > 10^6$. Since $9! = 362880 < 10^6 < 10! = 3628800$, the smallest $n$ the bound certifies is $n = 9$.
>
> $P_7$ is not good enough: $P_7(1) = 1 - \frac16 + \frac{1}{120} - \frac{1}{5040} \approx 0.8414683$, and $\sin 1 = 0.8414710\ldots$, so the actual error is about $2.73\times 10^{-6} > 10^{-6}$. (Since $P_7 = P_8$, its best Lagrange bound is $\frac{1}{9!} \approx 2.76\times 10^{-6}$, nearly sharp.)
>
> $P_9(1) = 1 - \frac16 + \frac1{120} - \frac1{5040} + \frac1{362880} \approx 0.8414710097$, and $\sin 1 \approx 0.8414709848$, so the actual error is about $2.49\times 10^{-8}$. Because $P_9 = P_{10}$, the bound $\frac{1}{11!} \approx 2.51\times 10^{-8}$ also applies, and it is nearly sharp.
>
> Beyond the course: real libraries first use periodicity and symmetry to reduce the argument to a small interval such as $\lvert x \rvert \le \frac{\pi}{4}$, where $\lvert x \rvert^{n + 1}$ makes the remainder tiny with few terms, and then use carefully optimised polynomials.

> **Solution 9.17**
>
> (a) Let the roots be $r_1 < r_2 < \cdots < r_n$. On each $[r_i, r_{i + 1}]$, $f$ is continuous and differentiable with $f(r_i) = f(r_{i + 1}) = 0$, so Rolle's theorem gives $s_i \in (r_i, r_{i + 1})$ with $f'(s_i) = 0$. The open intervals $(r_i, r_{i + 1})$ are disjoint, so $s_1, \ldots, s_{n - 1}$ are distinct roots of $f'$.
>
> (b) Induction on the degree $n$. A polynomial $a_1x + a_0$ of degree 1 ($a_1 \neq 0$) has exactly one root, $-a_0/a_1$. Let $n \ge 2$ and assume polynomials of degree $n - 1$ have at most $n - 1$ real roots. If $p$ of degree $n$ (leading coefficient $a_n \neq 0$) had at least $n + 1$ distinct real roots, then by (a) $p'$ would have at least $n$ distinct real roots. But $p'$ has degree exactly $n - 1$ (its leading coefficient is $na_n \neq 0$), contradicting the induction hypothesis.
>
> (c) Let $p(x) = x^3 - 3x + 1$. Then $p(-2) = -8 + 6 + 1 = -1$, $p(0) = 1$, $p(1) = -1$, $p(2) = 8 - 6 + 1 = 3$. The IVT gives a root in each of $(-2, 0)$, $(0, 1)$ and $(1, 2)$: three distinct roots. By (b) there are at most three. (Numerically they are about $-1.8794$, $0.3473$ and $1.5321$.)

## 9.13 Summary

The derivative $f'(c)$ is the limit of the difference quotients $\frac{f(x) - f(c)}{x - c}$, the slopes of secant lines through $(c, f(c))$; equivalently, $f(x) - f(c) = \varphi(x)(x - c)$ with $\varphi$ continuous at $c$ and $\varphi(c) = f'(c)$, which says that the tangent line is the unique linear approximation with error small compared with $\lvert x - c \rvert$. Differentiability at a point implies continuity there, but not conversely: $\lvert x \rvert$ has a corner, $x\sin(1/x)$ has oscillating secants, and Weierstrass's $\sum 4^{-k}\cos(160^kx)$ is continuous everywhere and differentiable nowhere, because the slopes $40^k$ of its terms grow while their amplitudes are summable. Even a function differentiable everywhere, such as $x^2\sin(1/x)$, can have a discontinuous derivative.

The rules (linearity, product, quotient, chain) differentiate everything built by finitely many operations; the chain rule is proved without dividing by $g(x) - g(c)$. Relative extrema at interior points of differentiability have $f'(c) = 0$. Combined with the Min–Max theorem this gives Rolle's theorem, and tilting Rolle's theorem gives the Mean Value Theorem: an average rate of change over $[a, b]$ is an instantaneous rate at some interior point. The MVT turns pointwise information about $f'$ into global information about $f$: zero derivative means constant on an interval, the sign of $f'$ controls monotonicity, root counting, bounded derivative equals Lipschitz, Hölder exponent above 1 forces constancy. Cauchy's version yields L'Hôpital's rule. Taylor's theorem is the MVT for higher derivatives: $f$ equals its Taylor polynomial plus a remainder $\frac{f^{(n + 1)}(c)}{(n + 1)!}(x - x_0)^{n + 1}$, which gives error bounds, the second (and third) derivative tests, and limits; but the remainder need not tend to $0$.

- Definition: $f'(c) = \lim_{x \to c}\frac{f(x) - f(c)}{x - c} = \lim_{h \to 0}\frac{f(c + h) - f(c)}{h}$; power rule $(\alpha x^n)' = \alpha nx^{n - 1}$ via $x^n - c^n = (x - c)\sum_{j = 0}^{n - 1} x^{n - 1 - j}c^j$.
- Differentiable at $c$ $\Rightarrow$ continuous at $c$; the converse fails ($\lvert x \rvert$, $x\sin(1/x)$, Weierstrass).
- $(fg)' = f'g + fg'$; $(f/g)' = (f'g - fg')/g^2$; $(f \circ g)'(c) = f'(g(c))\,g'(c)$.
- Interior relative extremum and differentiable $\Rightarrow f'(c) = 0$; not conversely ($x^3$).
- Rolle: $f(a) = f(b)$ $\Rightarrow$ $f'(c) = 0$ for some $c \in (a, b)$. MVT: $f(b) - f(a) = f'(c)(b - a)$. Both need continuity on $[a, b]$ and differentiability on $(a, b)$.
- On an interval: $f' = 0 \Rightarrow$ constant; $f' \ge 0 \iff$ increasing; $f' > 0 \Rightarrow$ strictly increasing; $\lvert f' \rvert \le L \iff$ Lipschitz with constant $L$.
- L'Hôpital: $f(c) = g(c) = 0$, $g' \neq 0$ near $c$, $f'/g' \to L$ $\Rightarrow$ $f/g \to L$.
- Taylor: $f(x) = \sum_{k = 0}^{n}\frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + \frac{f^{(n + 1)}(c)}{(n + 1)!}(x - x_0)^{n + 1}$, $c$ strictly between $x_0$ and $x$; $n = 0$ is the MVT.
- Second derivative test: $f'(x_0) = 0$, $f''(x_0) > 0$ (with $f''$ continuous) $\Rightarrow$ strict relative minimum.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 17, "Uniform Continuity and the Definition of the Derivative" (lecture notes, derivative part, and video transcript): Definition 8 (Definition 9.1), Notation 9, Example 10 (linear functions, Section 9.2) and Example 11 with its telescoping proof (Theorem 9.2).
- Lecture 18, "Weierstrass's Example of a Continuous and Nowhere Differentiable Function" (lecture notes and video transcript): Theorem 1 and proof (Theorem 9.4); Question 2 and Example 3 with the sequence $(-1)^n/n$ (Theorem 9.5); Question 4 and the idea of a sum of highly oscillating functions; Theorems 6 to 9 (Theorems I, II, III and Weierstrass's theorem; Theorems 9.7 to 9.10, with the proof of Theorem I(2) rewritten to handle the boundary cases); Remark 10. From the transcript: the pencil-drawing intuition and "the godfather of analysis".
- Lecture 19, "Differentiation Rules, Rolle's Theorem, and the Mean Value Theorem" (lecture notes and video transcript): Theorem 1 (Theorem 9.11; the quotient rule is left to the reader there, Exercise 9.5 here); Theorem 2 and its proof via the auxiliary functions $u$, $v$ (Theorem 9.12, organised through Theorem 9.3); Definition 3 (Definition 9.2); Theorem 4 (Theorem 9.13); Theorem 5 and Remark 6 (Theorem 9.14); Theorem 7 and its proof (Theorem 9.15); Theorems 9 and 10 (Theorems 9.16 and 9.18). From the transcript: the counterexamples $1 - \lvert x \rvert$ and the function $x - 1$ redefined at $-1$ showing that Rolle's hypotheses are necessary, and the description of the MVT as a rotated Rolle's theorem.
- Lecture 20, "Taylor's Theorem and the Definition of Riemann Sums" (lecture notes, Taylor part, and video transcript): Remark 1, Definition 2 and Notation 3 (Definition 9.3), Theorem 4 and Definition 5 with the proof by repeated application of Rolle's theorem (Definition 9.4, Theorem 9.23), Theorem 6 (Theorem 9.24). From the transcript: the function with all derivatives zero at $0$ and the warning that the remainder may carry all of $f$; the remark that L'Hôpital's rule was placed in the assignment; "differentiation is a bit of a miracle".
- Assignment 10: Problem 1 (Exercise 9.10), Problem 2 (Lebl Exercise 4.1.11; Exercise 9.6), Problem 3 (Theorem 9.19 and Exercise 9.11), Problem 4 (Lebl Exercise 4.2.9; Theorem 9.21), Problem 5 (Lebl Exercise 4.2.13; Exercise 9.12).
- Assignment 11: Problem 1 (Exercise 9.9), Problem 2 (Exercise 9.14), Problem 3 (Exercise 9.13), Problem 4 (Exercise 9.15).
- Final Assignment: Problem 4(b) (Theorem 9.6) and Problem 6(a) (the $\frac{\infty}{\infty}$ form of L'Hôpital's rule and Worked example 9.10).
- Recitation, Final Exam Review: the function $\sqrt{x^2 + 1}$ and the computation of a derivative from one-sided limits (Worked example 9.4(b)).

Supplementary (assigned reading in Assignments 10 and 11): Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 4.1 "The derivative" (difference quotients, secant and tangent lines, Proposition 4.1.8 on the product rule, Section 4.1.2 on the chain rule, Exercises 4.1.11 and the quotient-rule exercise); Section 4.2 "Mean value theorem" (the mountain-range picture of relative extrema, Theorem 4.2.3 (Rolle), Theorem 4.2.4 (MVT), Theorem 4.2.5 (Cauchy's mean value theorem; Theorem 9.20), Propositions 4.2.9 and 4.2.10, Section 4.2.5 on Darboux's theorem, Exercises 4.2.9 and 4.2.13); Section 4.3 "Taylor's theorem" (Theorem 4.3.2, the Lagrange form of the remainder, Figure 4.8 on the Taylor polynomials of sine, Proposition 4.3.3 (second derivative test)).

Author-supplied (beyond the course): the falling-stone opening; Theorem 9.3 as a named theorem and the best-linear-approximation discussion; Worked examples 9.1 to 9.14 and all their numbers; the corrected case analysis in the proof of Theorem 9.7(2) and its numerical check; the explicit constants in the proof of Theorem 9.10 ($3\pi < 12$, the value $\frac{40^n}{117\pi}$ at $n = 1, 2, 5$); the historical remarks on Weierstrass's 1872 condition, Hardy's 1916 improvement and Brownian motion; the open-box, average-speed-camera and calculator applications; the warnings on non-interval domains and on misuse of L'Hôpital's rule; the remark on Darboux's theorem; the example $e^{-1/x^2}$ (the course transcript does not preserve the formula); Exercises 9.1 to 9.4, 9.7, 9.8, 9.16, 9.17 and the extensions in Exercises 9.6(c), 9.10(c), 9.11(b), 9.12(b), (c), 9.14 (error comparison), 9.15 (example); all solutions; the figures and interactives.
