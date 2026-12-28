## 8.1 Three promises about a continuous function on a closed interval

A weather station records the temperature at every instant between 6 a.m. and 6 p.m. Three questions come up naturally. Was there a hottest moment of the day, a time at which the temperature actually reached its peak, rather than creeping ever closer to some value it never touched? If it was 12 degrees at 6 a.m. and 25 degrees at 6 p.m., was there a moment when it was exactly 20 degrees? And if a computer stores the temperature only at sampled times, is there one sampling interval, the same all day long, that guarantees that between two neighbouring samples the temperature never changes by more than half a degree?

Your instinct probably answers "yes" three times, and the instinct is a good one. But it rests on a picture, a graph drawn without lifting the pencil, and that picture is not a proof. Each "yes" turns out to depend on two things together: the temperature is a *continuous* function of time, and the time interval is *closed and bounded*, the interval $[6, 18]$ including both endpoints. Remove either hypothesis and each promise can be broken. Lecture 16 of 18.100A opens with exactly this message: continuous functions are well behaved on closed intervals $[a, b]$, and the image of such an interval is again a closed interval.

This chapter proves the three promises.

- The **Min–Max theorem** (also called the extreme value theorem): a continuous function on $[a, b]$ attains an absolute maximum and an absolute minimum.
- **Bolzano's intermediate value theorem**: a continuous function on $[a, b]$ takes every value between $f(a)$ and $f(b)$; combined with the Min–Max theorem, the image $f([a, b])$ is a closed interval.
- **Uniform continuity on $[a, b]$**: for a continuous function on $[a, b]$, a single $\delta$ works for a given $\varepsilon$ at every point at once.

All three are *global* statements. Continuity, as defined in Chapter 7, is a *local* property: it talks about one point $c$ at a time and what happens to $f(x)$ for $x$ near $c$. The surprise of this chapter is that local control at every point of $[a, b]$ adds up to control over the whole interval. The tool that performs this addition is the same in every proof: take a sequence of points that misbehaves, use the Bolzano–Weierstrass theorem (Theorem 5.6) to extract a convergent subsequence, note that the limit stays inside $[a, b]$ because the interval is closed, and then use continuity at that limit point (the sequential characterisation of continuity from Chapter 7) to derive a contradiction or a conclusion. Watch for this pattern; once you see it, the three proofs become variations on one idea.

We will need these facts from earlier chapters, and we use them freely.

- Bolzano–Weierstrass (Theorem 5.6): every bounded sequence of real numbers has a convergent subsequence.
- If $a \le x_n \le b$ for all $n$ and $x_n \to x$, then $a \le x \le b$ (limits preserve non-strict inequalities, Chapter 4).
- A subsequence of a convergent sequence converges to the same limit (Chapter 4).
- If $L = \sup E$ for a nonempty set $E$ bounded above, there is a sequence of elements of $E$ converging to $L$ (Theorem 4.18).
- Sequential continuity (Chapter 7): $f : S \to \mathbb{R}$ is continuous at $c \in S$ if and only if $f(x_n) \to f(c)$ for every sequence $\{x_n\}$ in $S$ with $x_n \to c$.
- Sums, products and quotients (with nonzero denominator) of continuous functions are continuous; polynomials, $\sin$ and $\cos$ are continuous (Chapter 7).

## 8.2 Bounded functions and absolute extrema

### What it means for a function to be bounded

Before asking whether a function reaches a largest value, we should ask whether its values are confined at all. A function can fail to have a largest value simply because its values grow without limit.

> **Definition 8.1 (bounded function)**
>
> Let $S \subseteq \mathbb{R}$. A function $f : S \to \mathbb{R}$ is **bounded** if there is a number $B \ge 0$ such that $\lvert f(x) \rvert \le B$ for all $x \in S$.

The number $B$ is a *bound* for $f$. The inequality $\lvert f(x) \rvert \le B$ is the same as $-B \le f(x) \le B$, so the definition says that the whole graph of $f$ lies in a horizontal strip of height $2B$ centred on the horizontal axis. Equivalently, $f$ is bounded when its set of values $f(S) = \{f(x) : x \in S\}$ is a bounded set of real numbers in the sense of Chapter 2. A bound is not unique: if $B$ works, so does every larger number.

Some examples.

- $f(x) = \sin x$ on $\mathbb{R}$ is bounded, with $B = 1$.
- $f(x) = x^2$ on $[-2, 3]$ is bounded: $0 \le x^2 \le 9$ there, so $B = 9$ works.
- $f(x) = 1/x$ on $(0, 1]$ is not bounded: for any proposed $B \ge 0$, the point $x = 1/(B + 1)$ lies in $(0, 1]$ and $f(x) = B + 1 > B$.
- $f(x) = x$ on $\mathbb{R}$ is not bounded, for the same kind of reason.

The third example is continuous on its domain, yet unbounded. Its domain $(0, 1]$ is bounded but not closed: it is missing the point 0, and the function escapes to infinity as $x$ approaches the missing point. The fourth example is continuous on a closed but unbounded set. The first theorem of Lecture 16 says that these are the only ways out.

### Continuous functions on closed bounded intervals are bounded

> **Theorem 8.1 (continuity on $[a, b]$ implies boundedness)**
>
> If $f : [a, b] \to \mathbb{R}$ is continuous, then $f$ is bounded.

**Proof.** We argue by contradiction, following the lecture. Suppose $f$ is continuous on $[a, b]$ but not bounded. "Not bounded" is the negation of "there exists $B$ such that for all $x$, $\lvert f(x) \rvert \le B$", namely: for every $B \ge 0$ there exists $x \in [a, b]$ with $\lvert f(x) \rvert > B$. Apply this with $B = n$ for each natural number $n$: there is a point, which we call $x_n$, in $[a, b]$ with

$$
\lvert f(x_n) \rvert \ge n .
$$

(We could even write $>$; the weaker $\ge$ is all we need.) This gives a sequence $\{x_n\}$ of points in $[a, b]$.

The sequence is bounded, because $a \le x_n \le b$ for every $n$. By the Bolzano–Weierstrass theorem it has a convergent subsequence $\{x_{n_k}\}_k$; call its limit $x$. Since $a \le x_{n_k} \le b$ for all $k$ and limits preserve non-strict inequalities, $a \le x \le b$. So the limit $x$ is a point of the domain, and $f$ is continuous at $x$. By sequential continuity,

$$
f(x_{n_k}) \to f(x) \quad \text{as } k \to \infty, \qquad\text{and hence}\qquad \lvert f(x_{n_k}) \rvert \to \lvert f(x) \rvert ,
$$

because $\big\lvert \lvert u \rvert - \lvert v \rvert \big\rvert \le \lvert u - v \rvert$ (the reverse triangle inequality). A convergent sequence is bounded, so there is a number $C$ with $\lvert f(x_{n_k}) \rvert \le C$ for all $k$. But $\lvert f(x_{n_k}) \rvert \ge n_k$ by the choice of the points, so $n_k \le C$ for every $k$. On the other hand, the indices of a subsequence satisfy $n_k \ge k$ (they are strictly increasing natural numbers starting from $n_1 \ge 1$). Then $k \le n_k \le C$ for every $k \in \mathbb{N}$, which is impossible by the Archimedean property: take $k$ to be any natural number larger than $C$. This contradiction shows that $f$ must be bounded. $\blacksquare$

It is worth pausing on which hypothesis was used where, because this is the template for the whole chapter.

- *Bounded interval* was used to apply Bolzano–Weierstrass: the sequence $\{x_n\}$ had to be bounded.
- *Closed interval* was used to keep the limit $x$ inside the domain: $a \le x \le b$.
- *Continuity* was used at that limit point $x$, to say $f(x_{n_k}) \to f(x)$.

> **Worked example 8.1: watching the proof fail for $1/x$ on $(0, 1]$**
>
> Take $f(x) = 1/x$ on $(0, 1]$, which is continuous but unbounded, and run the proof. The points with $\lvert f(x_n) \rvert \ge n$ can be chosen as $x_n = 1/n$, since $f(1/n) = n$. The sequence $1, \tfrac12, \tfrac13, \ldots$ is bounded, so Bolzano–Weierstrass applies; in fact the whole sequence converges, to $0$. But $0 \notin (0, 1]$: the interval is not closed, the limit has escaped from the domain, and there is no "continuity at the limit" to use. The proof breaks exactly at the step that needed closedness.
>
> Now take $f(x) = x$ on $[0, \infty)$, continuous and unbounded. The points $x_n = n$ satisfy $f(x_n) \ge n$, but the sequence $1, 2, 3, \ldots$ is unbounded and has no convergent subsequence at all (every subsequence is unbounded). The proof breaks at the step that needed a bounded interval.

### Absolute maximum and absolute minimum

Boundedness says the values of $f$ are trapped between $-B$ and $B$. It does not say that $f$ *reaches* the edges of the smallest trap. Compare $\sup$ and $\max$ for sets (Chapter 2): the set $[0, 1)$ has supremum 1 but no maximum, because 1 is not in the set. For functions the corresponding words are these.

> **Definition 8.2 (absolute minimum and maximum)**
>
> Let $f : S \to \mathbb{R}$. We say $f$ **achieves an absolute minimum at $c \in S$** if $f(x) \ge f(c)$ for all $x \in S$. We say $f$ **achieves an absolute maximum at $d \in S$** if $f(x) \le f(d)$ for all $x \in S$.

The number $f(d)$ is then the largest value of $f$, the maximum of the set $f(S)$; the point $d$ is a place where it is achieved. The word "absolute" (some books say "global") distinguishes these from *relative* or *local* extrema, which only beat nearby points; local extrema reappear in Chapter 9 with derivatives. Three remarks prevent common misunderstandings.

- The value is unique but the point need not be. The constant function $f(x) = 5$ achieves its absolute maximum (and minimum) at every point.
- If $f$ achieves an absolute maximum at $d$, then $f$ is bounded above and $f(d) = \sup f(S)$. The converse fails: $\sup f(S)$ can exist without being a value of $f$.
- Achieving a maximum is a property of the function *together with its domain*. Changing the domain can create or destroy extrema.

For instance, $f(x) = x$ on $[0, 1)$ is bounded, with $\sup f([0, 1)) = 1$, but it never achieves 1: for every $x \in [0, 1)$ the point $(x + 1)/2$ is also in $[0, 1)$ and has a larger value. It achieves an absolute minimum at $0$ but no absolute maximum. The same formula on $[0, 1]$ achieves its maximum at 1.

> **Worked example 8.2: extrema on a domain that is not closed and bounded**
>
> Let $f(x) = \dfrac{x}{1 + x^2}$ on all of $\mathbb{R}$. We claim $f$ achieves an absolute maximum $\tfrac12$ at $x = 1$ and an absolute minimum $-\tfrac12$ at $x = -1$.
>
> First, $f(1) = \tfrac{1}{2}$ and $f(-1) = -\tfrac12$. For the maximum, subtract and put everything over the common denominator $2(1 + x^2)$: $\tfrac12 - \dfrac{x}{1 + x^2} = \dfrac{1 + x^2 - 2x}{2(1 + x^2)} = \dfrac{(x - 1)^2}{2(1 + x^2)}$. The numerator is a square and the denominator is positive, so the difference is $\ge 0$; that is, $f(x) \le \tfrac12$ for every real $x$, with equality only at $x = 1$.
>
> For the minimum: $\dfrac{x}{1 + x^2} + \tfrac12 = \dfrac{2x + 1 + x^2}{2(1 + x^2)} = \dfrac{(x + 1)^2}{2(1 + x^2)} \ge 0$, so $f(x) \ge -\tfrac12$, with equality only at $x = -1$.
>
> Sanity check with numbers: $f(2) = \tfrac25 = 0.4 < 0.5$, $f(0.9) = 0.9/1.81 \approx 0.4972 < 0.5$, $f(-3) = -0.3 > -0.5$.
>
> The domain $\mathbb{R}$ is closed but not bounded, so the Min–Max theorem below says nothing about this function. The extrema exist anyway. The hypotheses of the theorem are *sufficient* for extrema to exist, not *necessary*.

## 8.3 The Min–Max theorem

### Statement and proof

> **Theorem 8.2 (Min–Max theorem)**
>
> Let $f : [a, b] \to \mathbb{R}$ be continuous. Then $f$ achieves an absolute maximum and an absolute minimum on $[a, b]$: there are points $c, d \in [a, b]$ with $f(c) \le f(x) \le f(d)$ for every $x \in [a, b]$.

The lecture notes remark that the theorem is also called the Extreme Value Theorem (EVT); the course calls it the Min–Max theorem to match Lebl's textbook, and so do we.

**Proof.** We prove the statement about the maximum first, as in the lecture. Let

$$
E = f([a, b]) = \{ f(x) : x \in [a, b] \}
$$

be the set of values of $f$. It is nonempty (it contains $f(a)$), and by Theorem 8.1 it is bounded, in particular bounded above. By the least upper bound property of $\mathbb{R}$, the number

$$
L = \sup E
$$

exists. Two facts about $L$ do all the work.

1. $L$ is an upper bound for $E$: $f(x) \le L$ for every $x \in [a, b]$.
2. $L$ can be approached from inside $E$ (Theorem 4.18): there is a sequence of elements of $E$ converging to $L$. Each element of $E$ has the form $f(x)$ for some $x \in [a, b]$, so there are points $x_n \in [a, b]$ with $f(x_n) \to L$.

So far we know the *values* $f(x_n)$ converge; we know nothing about the *points* $x_n$, which may jump around. But they lie in $[a, b]$, so by Bolzano–Weierstrass some subsequence $\{x_{n_k}\}$ converges, to a limit $d$, and $a \le d \le b$ because the interval is closed. Since $f$ is continuous at $d$,

$$
f(d) = \lim_{k \to \infty} f(x_{n_k}) = \lim_{n \to \infty} f(x_n) = L .
$$

The first equality is sequential continuity at $d$. The second holds because $\{f(x_{n_k})\}_k$ is a subsequence of the convergent sequence $\{f(x_n)\}_n$, so it has the same limit. Therefore $f(d) = L \ge f(x)$ for all $x \in [a, b]$ by fact 1: $f$ achieves an absolute maximum at $d$.

The lecture leaves the minimum to the reader. The quickest route is to apply what we just proved to $g = -f$, which is continuous on $[a, b]$. It achieves an absolute maximum at some $c$: $-f(x) \le -f(c)$ for all $x$, which says $f(x) \ge f(c)$ for all $x$. So $f$ achieves an absolute minimum at $c$. (A direct proof with $\inf E$ in place of $\sup E$ is Exercise 8.10.) $\blacksquare$

Notice the structure once more: a supremum gives a sequence of values; Bolzano–Weierstrass turns a sequence of *points* into a convergent subsequence; closedness keeps the limit in the interval; continuity transfers the limit of the points to the limit of the values. Each hypothesis is used exactly once.

The figure below illustrates the proof on the function $f(x) = x^3 - 3x$ restricted to $[-2, 1.5]$. Its supremum is $L = 2$. The marked points $x_n$ are chosen so that the values $f(x_n)$ climb towards $L$; the points themselves alternate from one side of $-1$ to the other, and a subsequence (those on the right) converges to $d = -1$, where the maximum is achieved. (In this picture the whole sequence happens to converge to $-1$; in general the points need not converge at all, and the proof only promises a convergent subsequence.) Notice also that the minimum value $-2$ is achieved at two different points, $x = -2$ and $x = 1$: the theorem promises existence, not uniqueness.

<!-- visual:f8-1 -->

> **Worked example 8.3: locating the extrema of a cubic without calculus**
>
> Let $f(x) = x^3 - 3x$ on $[-2, 3]$. The Min–Max theorem guarantees an absolute maximum and minimum. Evaluate at a few natural points: $f(-2) = -8 + 6 = -2$, $f(-1) = -1 + 3 = 2$, $f(1) = 1 - 3 = -2$, $f(3) = 27 - 9 = 18$. We claim the maximum is $18$ (at $x = 3$) and the minimum is $-2$ (at $x = -2$ and at $x = 1$). Derivatives are not available yet (they arrive in Chapter 9), so we prove these claims by factoring.
>
> Minimum: we need $x^3 - 3x \ge -2$, that is $x^3 - 3x + 2 \ge 0$, on $[-2, 3]$. Since $x = 1$ is a root, divide by $x - 1$: $x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = (x - 1)(x - 1)(x + 2) = (x - 1)^2 (x + 2)$. Expand to check: $(x^2 - 2x + 1)(x + 2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2$. For $x \ge -2$, both factors $(x - 1)^2$ and $x + 2$ are $\ge 0$, so the product is $\ge 0$, with equality exactly at $x = 1$ and $x = -2$.
>
> Maximum: we need $18 - (x^3 - 3x) \ge 0$, that is $x^3 - 3x - 18 \le 0$. Since $x = 3$ is a root, $x^3 - 3x - 18 = (x - 3)(x^2 + 3x + 6)$; check: $x^3 + 3x^2 + 6x - 3x^2 - 9x - 18 = x^3 - 3x - 18$. The quadratic $x^2 + 3x + 6 = (x + \tfrac32)^2 + \tfrac{15}{4}$ is always positive, and $x - 3 \le 0$ on the interval, so the product is $\le 0$, with equality only at $x = 3$.
>
> So $f([-2, 3]) \subseteq [-2, 18]$, the minimum $-2$ is achieved twice and the maximum $18$ once, at an endpoint. Section 8.4 will show that the image is the *whole* interval $[-2, 18]$.

### Both hypotheses are needed

Lecture 16 stresses that a mathematician should always ask whether each hypothesis of a theorem is really needed. The Min–Max theorem has two hypotheses: $f$ is continuous, and its domain is a closed and bounded interval. Dropping either one destroys the conclusion.

**Continuity cannot be dropped.** The lecture's example is the function on $[0, 1]$ given by

$$
f(x) = \begin{cases} \tfrac12, & x = 0 \text{ or } x = 1,\\ x, & 0 < x < 1. \end{cases}
$$

Its values on $(0, 1)$ fill the open interval $(0, 1)$, and the two endpoint values are $\tfrac12$, which is already in that interval. So $f([0, 1]) = (0, 1)$, a set with supremum 1 and infimum 0 but no largest or smallest element. Concretely, no point is a maximum: if $f(d)$ were the maximum, then $f(d) < 1$, and the point $x = (1 + f(d))/2$ lies in $(0, 1)$ with $f(x) = x > f(d)$. A symmetric argument rules out a minimum. The domain is a closed bounded interval; what fails is continuity at the endpoints, where the graph jumps from near 0 (or near 1) to $\tfrac12$.

**The closed bounded interval cannot be dropped.** The lecture's example on an open interval is

$$
f(x) = \frac{1}{x} - \frac{1}{1 - x}, \qquad 0 < x < 1 .
$$

It is continuous on $(0, 1)$, as a difference of quotients with nonzero denominators. As $x$ approaches 0 the first term grows without bound while the second stays near $-1$; as $x$ approaches 1 the second term dominates and the values plunge. To make this precise: for $n \ge 2$, $f(1/n) = n - \frac{n}{n - 1} \ge n - 2$, and $f(1 - 1/n) = \frac{n}{n - 1} - n \le 2 - n$. So $f$ is unbounded above and below, and it achieves neither an absolute maximum nor an absolute minimum.

A function can also fail because the domain is unbounded, even if the function itself stays bounded. Lebl's Exercise 3.3.11 (Problem 1 of Assignment 9) asks for a continuous bounded $f : \mathbb{R} \to \mathbb{R}$ with no absolute maximum or minimum; Exercise 8.2 constructs one. The table collects the examples.

| Function | Domain | Continuous? | Closed and bounded? | Max achieved? | Min achieved? |
|---|---|---|---|---|---|
| $x^3 - 3x$ | $[-2, 3]$ | yes | yes | yes, 18 at 3 | yes, $-2$ at $-2$ and 1 |
| $x$ on $(0, 1)$, $\tfrac12$ at 0 and 1 | $[0, 1]$ | no | yes | no | no |
| $\frac1x - \frac{1}{1 - x}$ | $(0, 1)$ | yes | no | no (unbounded) | no (unbounded) |
| $x$ | $[0, 1)$ | yes | no | no (sup 1) | yes, 0 at 0 |
| $\frac{x}{1 + x^2}$ | $\mathbb{R}$ | yes | no | yes, $\frac12$ at 1 | yes, $-\frac12$ at $-1$ |

The last row repeats the lesson of Worked example 8.2: when the hypotheses fail, the conclusion *may* fail; it does not have to. The figure below shows the counterexamples side by side, together with one example from the next section.

<!-- visual:f8-2 -->

> **Warning: the theorem gives existence, not location**
>
> The Min–Max theorem does not tell you *where* the extrema are or how to find them. Its proof is not constructive: Bolzano–Weierstrass hands us a convergent subsequence without saying which one. Locating extrema is the business of derivatives (Chapter 9). But existence comes first. A search for "the point where $f$ is largest" only makes sense once we know such a point exists, and on an open interval or a discontinuous function it may not.

### What we know so far about the image

Let $c$ be a point where $f$ achieves its absolute minimum and $d$ a point where it achieves its absolute maximum. Then every value of $f$ lies between $f(c)$ and $f(d)$:

$$
f([a, b]) \subseteq [f(c), f(d)] ,
$$

and the endpoints $f(c)$ and $f(d)$ of this interval are themselves values of $f$. The lecture now asks the obvious next question: does $f$ achieve *every* value between $f(c)$ and $f(d)$, so that the inclusion is an equality? The answer is yes, and it is the content of Bolzano's theorem.

*Beyond the course: why existence matters in applications.* Engineers and economists routinely minimise cost functions. If the quantity being optimised depends continuously on a design parameter that ranges over a closed bounded interval, the Min–Max theorem guarantees an optimal design exists before any computation starts. If the parameter range is open (say "any thickness strictly greater than 0"), the cost may only approach an infimum that is never reached, and a numerical search will drift towards the excluded endpoint instead of converging to an answer.

## 8.4 Bolzano's intermediate value theorem

### The question, and why it needs proof

Suppose $f$ is continuous on $[a, b]$, negative at $a$ and positive at $b$. Must the graph cross the horizontal axis somewhere in between? In the lecture, Casey Rodriguez admits the picture everyone carries around: a continuous function is one whose graph you can draw without lifting the chalk, so of course it must cross. He adds, with some reluctance, that this is not the official definition. The official definition is the $\varepsilon$-$\delta$ condition at each point, and nothing in it mentions "crossing". The crossing has to be proved.

The proof has to use the completeness of the real numbers, because the statement is false without it. Consider $g(x) = x^2 - 2$ on the rational numbers in $[0, 2]$. It is continuous (a polynomial), $g(0) = -2 < 0$ and $g(2) = 2 > 0$, yet no rational number $c$ has $g(c) = 0$, because $\sqrt2$ is irrational (Chapter 2). The graph "crosses" the axis through a hole in $\mathbb{Q}$. Any correct proof must therefore lean on a property that $\mathbb{R}$ has and $\mathbb{Q}$ lacks: the least upper bound property, or one of its consequences such as the monotone convergence theorem.

### The bisection theorem

The lecture first proves a special case, with target value 0, and calls it the bisection method, because the proof is the root-finding algorithm of that name.

> **Theorem 8.3 (bisection: a sign change forces a zero)**
>
> Let $f : [a, b] \to \mathbb{R}$ be continuous. If $f(a) < 0$ and $f(b) > 0$, then there is a $c \in (a, b)$ with $f(c) = 0$.

(The printed lecture notes state this theorem without the word "continuous"; in the video the hypothesis is added aloud, and it is essential: the interactive below includes a discontinuous function for which the conclusion fails.)

**Proof.** The idea is to trap a zero in smaller and smaller intervals by repeatedly cutting the current interval in half and keeping the half on which the sign change survives.

*Construction.* Set $a_1 = a$ and $b_1 = b$. Suppose $a_n$ and $b_n$ have been defined, and let $m_n = \frac{a_n + b_n}{2}$ be the midpoint. Define

$$
(a_{n+1}, b_{n+1}) = \begin{cases} (a_n,\ m_n), & \text{if } f(m_n) \ge 0,\\ (m_n,\ b_n), & \text{if } f(m_n) < 0. \end{cases}
$$

In words: if the midpoint value is nonnegative, it becomes the new right end; if negative, it becomes the new left end. This defines two sequences $\{a_n\}$ and $\{b_n\}$ by induction.

*Three properties*, each proved by induction on $n$.

1. $a \le a_n \le a_{n+1} < b_{n+1} \le b_n \le b$ for all $n$. Indeed, if $a_n < b_n$ then $a_n < m_n < b_n$, and in either case of the construction one endpoint is kept and the other moves to $m_n$; so the left ends never decrease, the right ends never increase, and the new interval still has $a_{n+1} < b_{n+1}$.
2. $b_{n+1} - a_{n+1} = \frac{b_n - a_n}{2}$, because the new interval is one half of the old one, either $[a_n, m_n]$ or $[m_n, b_n]$, and both have length $m_n - a_n = b_n - m_n = \frac{b_n - a_n}{2}$.
3. $f(a_n) < 0$ and $f(b_n) \ge 0$. This holds for $n = 1$ by hypothesis ($f(b) > 0$). If it holds for $n$: in the first case $a_{n+1} = a_n$ keeps $f(a_{n+1}) < 0$ and $b_{n+1} = m_n$ has $f(m_n) \ge 0$; in the second case $a_{n+1} = m_n$ has $f(m_n) < 0$ and $b_{n+1} = b_n$ keeps $f(b_{n+1}) \ge 0$.

*Convergence.* By property 1, $\{a_n\}$ is increasing and bounded above by $b$, and $\{b_n\}$ is decreasing and bounded below by $a$. By the monotone convergence theorem (Theorems 4.5 and 4.6) both converge: $a_n \to c$ and $b_n \to d$ for some $c, d \in [a, b]$. This is the step where completeness enters. Applying property 2 repeatedly,

$$
b_n - a_n = \frac{b_{n-1} - a_{n-1}}{2} = \frac{b_{n-2} - a_{n-2}}{4} = \cdots = \frac{b_1 - a_1}{2^{n-1}} = \frac{b - a}{2^{n-1}} ,
$$

so, using the limit laws and $\frac{1}{2^{n-1}} \to 0$,

$$
d - c = \lim_{n \to \infty} (b_n - a_n) = \lim_{n \to \infty} \frac{b - a}{2^{n-1}} = 0 .
$$

Hence $c = d$: both sequences converge to the same point $c \in [a, b]$.

*Conclusion.* Now use continuity at $c$. Since $a_n \to c$ and $f(a_n) < 0$ for all $n$, sequential continuity and the preservation of non-strict inequalities under limits give $f(c) = \lim f(a_n) \le 0$. Since $b_n \to c$ and $f(b_n) \ge 0$, likewise $f(c) = \lim f(b_n) \ge 0$. Therefore $f(c) = 0$. Finally, $c \neq a$ because $f(a) < 0 = f(c)$, and $c \ne b$ because $f(b) > 0$; so $c \in (a, b)$. $\blacksquare$

Look at where each ingredient was used. Completeness (through monotone convergence) produced the point $c$. Closedness of $[a, b]$ was used implicitly: $c$ lies in $[a, b]$, where $f$ is defined and continuous. Continuity at $c$ converted "$f$ is negative at points approaching $c$ from the left and nonnegative at points approaching from the right" into "$f(c) = 0$". The strict inequality $f(a_n) < 0$ becomes the non-strict $f(c) \le 0$ in the limit; that is why we cannot conclude anything stronger, and why the zero sits exactly where the two signs meet.

> **Worked example 8.4: five steps of bisection**
>
> Let $f(x) = x^3 - x - 1$ on $[1, 2]$. It is a polynomial, hence continuous, and $f(1) = 1 - 1 - 1 = -1 < 0$, $f(2) = 8 - 2 - 1 = 5 > 0$. Theorem 8.3 promises a zero in $(1, 2)$. Run the construction.
>
> Step 1: $m_1 = 1.5$, $f(1.5) = 3.375 - 1.5 - 1 = 0.875 \ge 0$, so $[a_2, b_2] = [1, 1.5]$.
>
> Step 2: $m_2 = 1.25$, $f(1.25) = 1.953125 - 1.25 - 1 = -0.296875 < 0$, so $[a_3, b_3] = [1.25, 1.5]$.
>
> Step 3: $m_3 = 1.375$, $f(1.375) = 2.599609375 - 1.375 - 1 = 0.224609375 \ge 0$, so $[a_4, b_4] = [1.25, 1.375]$.
>
> Step 4: $m_4 = 1.3125$, $f(1.3125) = 2.260986328125 - 1.3125 - 1 = -0.051513671875 < 0$, so $[a_5, b_5] = [1.3125, 1.375]$.
>
> Step 5: $m_5 = 1.34375$, $f(1.34375) = 2.426361083984375 - 1.34375 - 1 = 0.082611083984375 \ge 0$, so $[a_6, b_6] = [1.3125, 1.34375]$.
>
> The width is $b_6 - a_6 = 0.03125 = \frac{1}{32} = \frac{2 - 1}{2^{5}}$, as the formula $b_n - a_n = (b - a)/2^{n-1}$ with $n = 6$ predicts. The zero is trapped in $[1.3125, 1.34375]$; its true value is $c \approx 1.324718$. The formula also tells us in advance how much work any accuracy costs: the width of $[a_n, b_n]$ is below $10^{-6}$ as soon as $2^{n-1} > 10^6$. Since $2^{19} = 524288$ and $2^{20} = 1048576$, that first happens at $n - 1 = 20$: twenty halvings, whatever the function.

The figure shows the nested intervals of this example, and the interactive lets you run the procedure yourself.

<!-- visual:f8-3 -->

Use the stepper below. Choose a function, press "Step" and watch the bracket $[a_n, b_n]$ halve while the sign pattern ($f(a_n) < 0 \le f(b_n)$) is preserved. Try the function labelled "discontinuous step" and notice what goes wrong: the brackets still shrink to a point, but the function's value at that point is not 0. The construction never used continuity; only the final step did.

<!-- visual:i8-1 -->

### Bolzano's theorem in general

Any target value can be reduced to the target 0 by a vertical shift.

> **Theorem 8.4 (Bolzano's intermediate value theorem)**
>
> Let $f : [a, b] \to \mathbb{R}$ be continuous. If $f(a) < y < f(b)$, or if $f(b) < y < f(a)$, then there is a $c \in (a, b)$ with $f(c) = y$.

The theorem is usually abbreviated IVT. Its content: a continuous function on a closed interval takes every value between its values at the two endpoints.

**Proof.** Suppose first $f(a) < y < f(b)$. The number $y$ is fixed. Define $g : [a, b] \to \mathbb{R}$ by $g(x) = f(x) - y$. It is continuous, being the difference of the continuous function $f$ and a constant. Its endpoint values are $g(a) = f(a) - y < 0$ and $g(b) = f(b) - y > 0$. By Theorem 8.3 there is a $c \in (a, b)$ with $g(c) = 0$, which says $f(c) = y$.

If instead $f(b) < y < f(a)$, use $g(x) = y - f(x)$. Again $g$ is continuous, $g(a) = y - f(a) < 0$ and $g(b) = y - f(b) > 0$, so Theorem 8.3 gives $c \in (a, b)$ with $g(c) = 0$, that is, $f(c) = y$. $\blacksquare$

Note what the theorem does *not* say. It does not say $c$ is unique: $\sin x$ on $\big[-\frac{\pi}{2}, \frac{9\pi}{2}\big]$ goes from $-1$ to $1$, so the hypothesis $f(a) < \frac12 < f(b)$ holds, and it takes the value $\frac12$ five times (at $\frac{\pi}{6}, \frac{5\pi}{6}, \frac{13\pi}{6}, \frac{17\pi}{6}, \frac{25\pi}{6}$). And it does not apply when $y$ is outside the interval between $f(a)$ and $f(b)$, although $f$ may well take such values too: $\sin$ on $[0, 2\pi]$ has equal endpoint values and the IVT says nothing, yet $\sin$ takes every value in $[-1, 1]$ there.

### The image of a closed interval is a closed interval

Now combine the two theorems of the lecture. The Min–Max theorem gave points $c$ and $d$ with $f([a, b]) \subseteq [f(c), f(d)]$. The IVT, applied on the smaller interval between $c$ and $d$, fills in everything between.

> **Theorem 8.5 (continuous image of $[a, b]$)**
>
> Let $f : [a, b] \to \mathbb{R}$ be continuous, let $c \in [a, b]$ be a point where $f$ achieves its absolute minimum, and let $d \in [a, b]$ be a point where it achieves its absolute maximum. Then $f([a, b]) = [f(c), f(d)]$. In words: every value between the minimum value and the maximum value is achieved.

**Proof.** The inclusion $f([a, b]) \subseteq [f(c), f(d)]$ is the definition of absolute minimum and maximum. For the reverse inclusion, take $y \in [f(c), f(d)]$. If $y = f(c)$ or $y = f(d)$, it is a value of $f$ already. Otherwise $f(c) < y < f(d)$; in particular $c \ne d$. If $c < d$, restrict $f$ to $[c, d]$. The restriction of a continuous function is continuous, its value at the left end is $f(c) < y$ and at the right end is $f(d) > y$, so the IVT gives a point $x \in (c, d)$ with $f(x) = y$. If $d < c$, restrict to $[d, c]$; now the left-end value $f(d)$ is larger than $y$ and the right-end value $f(c)$ smaller, which is the second case of the IVT, and again some $x \in (d, c)$ has $f(x) = y$. Either way $y \in f([c, d]) \subseteq f([a, b])$ (with $[c, d]$ read as $[d, c]$ when $d < c$). So $[f(c), f(d)] \subseteq f([a, b])$, and the two sets are equal. $\blacksquare$

So a continuous function maps a closed bounded interval onto a closed bounded interval $[m, M]$, where $m$ is the minimum value and $M$ the maximum value; if $f$ is constant, the "interval" is the single point $[m, m]$. For the cubic of Worked example 8.3, $f([-2, 3]) = [-2, 18]$: every number from $-2$ to 18 is a value of $x^3 - 3x$ on $[-2, 3]$, and no other number is.

### Continuity is needed, but not in the way you might expect

The IVT fails for discontinuous functions. On $[0, 1]$ let $f(x) = x$ for $0 \le x < \frac12$ and $f(x) = x + 1$ for $\frac12 \le x \le 1$. Then $f(0) = 0$ is the minimum value, $f(1) = 2$ is the maximum value, yet the values in $[\frac12, \frac32)$ are skipped: the graph jumps over them at $x = \frac12$. Problem 2(a)(ii) of the course's Final Assignment asks for an example of this kind (Exercise 8.2).

The converse of the IVT is false, however: a function can have the "intermediate value property" without being continuous. Lebl's Example 3.3.11 is $f(x) = \sin(1/x)$ for $x \ne 0$, with $f(0) = 0$. It is discontinuous at 0 (it oscillates between $-1$ and $1$ in every neighbourhood of 0), but on any interval containing 0 it takes every value between $-1$ and $1$, so it never skips a value. Continuity is a sufficient condition for "no skipped values", not a characterisation of it.

### Applications: roots of equations

> **Worked example 8.5: roots guaranteed by a sign change**
>
> (a) Lecture 16 ends with the polynomial $f(x) = x^{2021} + x^{2020} + 9.03x + 1$. It is continuous, $f(0) = 1 > 0$, and $f(-1) = (-1)^{2021} + (-1)^{2020} + 9.03(-1) + 1 = -1 + 1 - 9.03 + 1 = -8.03 < 0$. On $[-1, 0]$ the value at the left end is negative and at the right end positive, so Theorem 8.3 gives a root $c \in (-1, 0)$. Nobody could find this root by algebra; its existence costs two evaluations.
>
> (b) Square roots exist. Chapter 2 constructed $\sqrt2$ as a supremum. The IVT gives a second construction. The function $g(x) = x^2 - 2$ is continuous on $[1, 2]$ with $g(1) = -1 < 0$ and $g(2) = 2 > 0$, so some $c \in (1, 2)$ has $c^2 = 2$. More generally, for any $y > 0$ and any $n \in \mathbb{N}$, the function $h(x) = x^n - y$ on $[0, 1 + y]$ has $h(0) = -y < 0$ and $h(1 + y) = (1 + y)^n - y \ge (1 + y) - y = 1 > 0$ (since $1 + y \ge 1$, its powers are at least $1 + y$). So $y$ has a positive $n$th root. Compare this with the remark about $\mathbb{Q}$ at the start of this section: the IVT is the statement that the real line has no holes, in a form that functions can use.

The lecture's polynomial has odd degree, and that is no accident: every polynomial of odd degree has a real root. Lebl proves this as Proposition 3.3.10; here is a streamlined version.

> **Theorem 8.6 (odd-degree polynomials have real roots)**
>
> Let $p(x) = a_d x^d + a_{d-1} x^{d-1} + \cdots + a_1 x + a_0$ with $a_d \ne 0$ and $d$ odd. Then $p(c) = 0$ for some real $c$.

**Proof.** Dividing by $a_d$ does not change the roots, so we may study the *monic* polynomial $g(x) = x^d + b_{d-1} x^{d-1} + \cdots + b_0$ with $b_k = a_k / a_d$. Write $r(x) = b_{d-1} x^{d-1} + \cdots + b_1 x + b_0$ for the lower-order part and let

$$
M = 1 + \lvert b_{d-1} \rvert + \cdots + \lvert b_1 \rvert + \lvert b_0 \rvert .
$$

If $\lvert x \rvert \ge M$, then $\lvert x \rvert \ge 1$, so $\lvert x \rvert^k \le \lvert x \rvert^{d-1}$ for $0 \le k \le d - 1$, and by the triangle inequality

$$
\lvert r(x) \rvert \le \sum_{k=0}^{d-1} \lvert b_k \rvert\, \lvert x \rvert^{k} \le \Big(\sum_{k=0}^{d-1} \lvert b_k \rvert\Big) \lvert x \rvert^{d-1} < M \lvert x \rvert^{d-1} \le \lvert x \rvert^{d} .
$$

At $x = M$: $g(M) = M^d + r(M) \ge M^d - \lvert r(M) \rvert > 0$. At $x = -M$, because $d$ is odd, $(-M)^d = -M^d$, so $g(-M) = -M^d + r(-M) \le -M^d + \lvert r(-M) \rvert < 0$. Now $g$ is continuous on $[-M, M]$, negative at the left end and positive at the right, so Theorem 8.3 gives $c \in (-M, M)$ with $g(c) = 0$, hence $p(c) = 0$. $\blacksquare$

For even degree the argument breaks at $(-M)^d = +M^d$, and indeed $x^2 + 1$ has no real root.

> **Worked example 8.6: counting roots by sign changes**
>
> Let $g(x) = x^3 - 6x^2 + 2x + 5$. The proof of Theorem 8.6 uses $M = 1 + 6 + 2 + 5 = 14$: $g(14) = 2744 - 1176 + 28 + 5 = 1601 > 0$ and $g(-14) = -2744 - 1176 - 28 + 5 = -3943 < 0$, so there is a root in $(-14, 14)$.
>
> Smarter evaluation finds more. $g(-1) = -1 - 6 - 2 + 5 = -4$, $g(0) = 5$, $g(2) = 8 - 24 + 4 + 5 = -7$, $g(6) = 216 - 216 + 12 + 5 = 17$. The signs go $-, +, -, +$, so the IVT, applied on each of $[-1, 0]$, $[0, 2]$ and $[2, 6]$, gives three roots, one in each of the disjoint open intervals $(-1, 0)$, $(0, 2)$, $(2, 6)$. (Beyond this chapter: a cubic has at most three real roots, by the factor theorem of algebra, so these are all of them.) Each further evaluation at a midpoint would halve one of the brackets, exactly as in Worked example 8.4.

*Beyond the course: two classical consequences.* (1) Bisection is a workhorse of numerical software precisely because Theorem 8.3 guarantees it: once a sign change has been found, the method cannot fail, and the number of steps needed for a given accuracy is known in advance. Faster methods, such as Newton's method, carry no such guarantee. (2) At any moment, there are two diametrically opposite points on the equator with exactly the same temperature (assuming temperature varies continuously). Parametrise the equator by the angle $\theta$ and let $T(\theta)$ be the temperature; set $g(\theta) = T(\theta) - T(\theta + \pi)$ on $[0, \pi]$. Then $g(\pi) = T(\pi) - T(2\pi) = T(\pi) - T(0) = -g(0)$. If $g(0) = 0$ we are done; otherwise $g(0)$ and $g(\pi)$ have opposite signs and the IVT gives $\theta$ with $g(\theta) = 0$.

## 8.5 Uniform continuity

### The $\delta$ in the definition of continuity depends on the point

Lecture 17 opens by recalling the definition of continuity: $f : S \to \mathbb{R}$ is continuous on $S$ if

$$
\forall c \in S\ \ \forall \varepsilon > 0\ \ \exists \delta = \delta(\varepsilon, c) > 0\ \ \forall x \in S: \quad \lvert x - c \rvert < \delta \implies \lvert f(x) - f(c) \rvert < \varepsilon .
$$

The notation $\delta(\varepsilon, c)$ records that $\delta$ is chosen *after* both $\varepsilon$ and $c$ are known, and so may depend on both. For many functions it really does depend on $c$, and the dependence can be fatal for applications. The lecture's example makes this concrete.

> **Worked example 8.7: for $1/x$ on $(0, 1)$, $\delta$ must shrink as $c$ approaches 0**
>
> Let $f(x) = 1/x$ on $(0, 1)$. Fix $c \in (0, 1)$ and $\varepsilon > 0$. The lecture chooses $\delta = \min\{\frac{c}{2}, \frac{c^2 \varepsilon}{2}\}$ and checks it. If $\lvert x - c \rvert < \delta$, then $\lvert x - c \rvert < \frac c2$, so $x > c - \frac c2 = \frac c2$ and therefore $\frac1x < \frac2c$. Then
>
> $\lvert \frac1x - \frac1c \rvert = \dfrac{\lvert c - x \rvert}{xc} < \dfrac{\delta}{xc} < \dfrac{2\delta}{c^2} \le \dfrac{2}{c^2} \cdot \dfrac{c^2 \varepsilon}{2} = \varepsilon .$
>
> The first piece of $\delta$, namely $\frac c2$, keeps $x$ away from 0 so that $\frac1x$ is under control; the second piece makes the final bound equal $\varepsilon$.
>
> With $\varepsilon = 0.1$: at $c = 0.5$ the recipe gives $\delta = \min\{0.25, 0.0125\} = 0.0125$; at $c = 0.1$ it gives $\min\{0.05, 0.0005\} = 0.0005$; at $c = 0.01$ it gives $\min\{0.005, 0.000005\} = 0.000005$.
>
> Is this just a wasteful recipe? No. Let us find the *largest* $\delta$ that works at $c$. The bad points $x$ are those with $\lvert \frac1x - \frac1c \rvert \ge \varepsilon$. Those to the left of $c$ satisfy $\frac1x \ge \frac1c + \varepsilon = \frac{1 + \varepsilon c}{c}$, that is, $x \le \frac{c}{1 + \varepsilon c}$; the nearest of them is at distance $c - \frac{c}{1 + \varepsilon c} = \frac{\varepsilon c^2}{1 + \varepsilon c}$. Bad points to the right of $c$ (if any) satisfy $\frac1x \le \frac1c - \varepsilon$, i.e. $x \ge \frac{c}{1 - \varepsilon c}$ when $\varepsilon c < 1$, which is farther away, at distance $\frac{\varepsilon c^2}{1 - \varepsilon c}$. So the largest working $\delta$ is
>
> $\delta_{\max}(c) = \dfrac{\varepsilon c^2}{1 + \varepsilon c}$:
>
> any $\delta \le \delta_{\max}(c)$ works, and any larger $\delta$ lets in the bad point $x = \frac{c}{1 + \varepsilon c}$. With $\varepsilon = 0.1$: $\delta_{\max}(0.5) = \frac{0.025}{1.05} \approx 0.023810$, $\delta_{\max}(0.1) = \frac{0.001}{1.01} \approx 0.00099010$, $\delta_{\max}(0.01) = \frac{0.00001}{1.001} \approx 0.0000099900$. The lecture's $\delta$ is about half the best one, but the best one also tends to 0 as $c \to 0$. No single $\delta > 0$ works for all $c \in (0, 1)$ at once.

The reason is visible in the graph: near 0 the graph of $1/x$ is nearly vertical, so even a tiny horizontal step produces a large vertical change. Continuity only promises that at each fixed $c$ *some* $\delta$ works; it says nothing about a $\delta$ that serves every point together.

Why would anyone want a single $\delta$? Go back to the weather station of Section 8.1. If the temperature is sampled every $\delta$ minutes, the guarantee "no change of more than $\varepsilon$ degrees between neighbouring samples" requires one $\delta$ valid at every time of day. Similar demands appear whenever a continuous object is approximated by finitely many samples: plotting a graph on a screen, approximating an area by rectangles, or replacing a function by a table of values. In each case a single resolution must work everywhere.

### An analogy from the lecture, and where it breaks

Casey Rodriguez offers an analogy he worries might be a bad one: a party. Everyone hears equally well, and you want to follow each guest's conversation. How close you must stand depends on the guest: one speaks loudly and can be understood from a foot away; another is a low talker and you need to be much closer; a whisperer requires you to be almost nose to nose. The threshold of understanding is $\varepsilon$, and the distance you must stand is $\delta$. That is continuity: for each guest (each point $c$) there is a distance that works, but it varies from guest to guest. Uniform continuity is the party where everyone speaks at about the same volume, so that standing within one fixed distance of anybody is enough.

The analogy captures the order of choices: in continuity the guest is chosen first and the distance second; in uniform continuity the distance is chosen first and must then serve every guest. Where it breaks: at a party there are finitely many guests, and the smallest of finitely many distances would always serve everyone. A function has infinitely many points, and the infimum of infinitely many positive $\delta$'s can be 0, as Worked example 8.7 showed. The whole difficulty of uniform continuity lives in that infinity.

### The definition

> **Definition 8.3 (uniform continuity)**
>
> Let $S \subseteq \mathbb{R}$ and $f : S \to \mathbb{R}$. Then $f$ is **uniformly continuous on $S$** if for every $\varepsilon > 0$ there is a $\delta = \delta(\varepsilon) > 0$ such that for all $x, c \in S$, $\lvert x - c \rvert < \delta$ implies $\lvert f(x) - f(c) \rvert < \varepsilon$.

As the lecture notes stress, $\delta$ now depends only on $\varepsilon$. Side by side, the two definitions differ only in the position of "for all $c$":

$$
\begin{aligned}
\text{continuous on } S: &\quad \forall \varepsilon > 0\ \ \forall c \in S\ \ \exists \delta > 0\ \ \forall x \in S: \ \lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon,\\
\text{uniformly continuous on } S: &\quad \forall \varepsilon > 0\ \ \exists \delta > 0\ \ \forall c \in S\ \ \forall x \in S: \ \lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon .
\end{aligned}
$$

(Two adjacent "for all" quantifiers can be swapped, so writing $\forall \varepsilon\ \forall c$ instead of $\forall c\ \forall \varepsilon$ in the first line changes nothing.) Moving "$\exists \delta$" in front of "$\forall c$" is a real change: in the second line one $\delta$ must be produced before anybody names a point.

The lecture also rephrases the difference without quantifiers. Continuity says: fix a point; points close to *it* have values close to its value. Uniform continuity says: take *any two* points of the domain; if they are close to each other, their values are close to each other, with "close" controlled in the same way everywhere.

Uniform continuity is a stronger property. The lecture remarks that this "follows essentially straight from the definition"; here is the short proof.

> **Theorem 8.7 (uniformly continuous implies continuous)**
>
> If $f : S \to \mathbb{R}$ is uniformly continuous on $S$, then $f$ is continuous at every point of $S$.

**Proof.** Let $c \in S$ and $\varepsilon > 0$. Uniform continuity gives a $\delta > 0$ such that $\lvert f(x) - f(y) \rvert < \varepsilon$ whenever $x, y \in S$ and $\lvert x - y \rvert < \delta$. In particular, taking $y = c$: for all $x \in S$ with $\lvert x - c \rvert < \delta$ we get $\lvert f(x) - f(c) \rvert < \varepsilon$. That is the definition of continuity at $c$, with the same $\delta$ for every $c$. $\blacksquare$

### Finding a uniform $\delta$

> **Worked example 8.8: $x^2$ on bounded intervals**
>
> (a) The lecture shows that $f(x) = x^2$ is uniformly continuous on $[0, 1]$. Scratch work first: for $x, c \in [0, 1]$, factor $\lvert x^2 - c^2 \rvert = \lvert x + c \rvert\, \lvert x - c \rvert$. The factor $\lvert x + c \rvert$ is at most $\lvert x \rvert + \lvert c \rvert \le 1 + 1 = 2$ because both points lie in $[0, 1]$. So $\lvert x^2 - c^2 \rvert \le 2 \lvert x - c \rvert$, and to make this less than $\varepsilon$ it suffices that $\lvert x - c \rvert < \varepsilon / 2$.
>
> Proof: let $\varepsilon > 0$ and choose $\delta = \varepsilon/2$, which depends only on $\varepsilon$. If $x, c \in [0, 1]$ with $\lvert x - c \rvert < \delta$, then $\lvert x^2 - c^2 \rvert = \lvert x + c \rvert \lvert x - c \rvert \le 2 \lvert x - c \rvert < 2\delta = \varepsilon$.
>
> (b) The same idea on $[-3, 2]$. For $x, c \in [-3, 2]$ we have $\lvert x \rvert \le 3$ and $\lvert c \rvert \le 3$, so $\lvert x + c \rvert \le 6$ and $\lvert x^2 - c^2 \rvert \le 6 \lvert x - c \rvert$. Choose $\delta = \varepsilon / 6$. With $\varepsilon = 0.3$ this is $\delta = 0.05$. Check near the steepest part of the graph, at the left end: $x = -3$ and $c = -2.951$ are $0.049 < 0.05$ apart, and $\lvert 9 - 2.951^2 \rvert = \lvert 9 - 8.708401 \rvert = 0.291599 < 0.3$. The bound is nearly sharp there, because $\lvert x + c \rvert$ is close to 6.
>
> Notice where the boundedness of the interval entered: it bounded the factor $\lvert x + c \rvert$. On all of $\mathbb{R}$ that factor is unbounded, and Section 8.6 shows that $x^2$ is then not uniformly continuous.

The scratch work above is the general method, and the lecture emphasises it: start from $\lvert f(x) - f(c) \rvert$, manipulate it into the form (something) $\times\ \lvert x - c \rvert$ or another expression that is small when $\lvert x - c \rvert$ is small, bound the "something" by a constant that does *not* depend on $c$ or $x$, and solve for $\delta$. If the best available bound on the "something" depends on $c$, you have probably found a function that is continuous but not uniformly continuous.

The interactive below makes the dependence of $\delta$ on $c$ visible. For a chosen function, $\varepsilon$ and point $c$, it shades the horizontal band $f(c) \pm \varepsilon$ and computes the largest $\delta$ that works at $c$, exactly as in Worked example 8.7. Drag $c$ along the domain and watch $\delta_{\max}(c)$; the readout "inf over the domain" is the best uniform $\delta$, and the function is uniformly continuous exactly when this infimum is positive for every $\varepsilon$. For $1/x$ it is 0. For $x^2$ on $[0, 1]$ with $\varepsilon = 0.1$ it is $1 - \sqrt{0.9} \approx 0.0513$, slightly better than the lecture's $\varepsilon/2 = 0.05$.

<!-- visual:i8-2 -->

## 8.6 Proving that a function is not uniformly continuous

### The negation

To show a function is *not* uniformly continuous we need the negation of Definition 8.3. Negate one quantifier at a time, as in Chapter 1: "for all" becomes "there exists" and vice versa, and the final implication "$P \Rightarrow Q$" becomes "$P$ and not $Q$".

$$
\begin{aligned}
&\forall \varepsilon > 0\ \ \exists \delta > 0\ \ \forall x, c \in S: \ \lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon\\
\text{negated:}\quad &\exists \varepsilon_0 > 0\ \ \forall \delta > 0\ \ \exists x, c \in S: \ \lvert x - c \rvert < \delta \ \text{ and } \ \lvert f(x) - f(c) \rvert \ge \varepsilon_0 .
\end{aligned}
$$

> **Negation 8.1 (not uniformly continuous)**
>
> $f : S \to \mathbb{R}$ is **not uniformly continuous on $S$** if there exists $\varepsilon_0 > 0$ such that for every $\delta > 0$ there are points $x, c \in S$ with $\lvert x - c \rvert < \delta$ and $\lvert f(x) - f(c) \rvert \ge \varepsilon_0$.

In the lecture's words: there is a bad $\varepsilon_0$ such that, whatever $\delta$ you choose, there are bad points $x$ and $c$ that are within $\delta$ of each other while their values are at least $\varepsilon_0$ apart. A proof of non-uniform continuity is therefore a recipe: name $\varepsilon_0$; then, for an arbitrary $\delta > 0$, produce $x$ and $c$ (which may depend on $\delta$) and verify the two inequalities. (Problem 1(ii) of the course's Final Assignment asks precisely for this negation.)

> **Theorem 8.8 ($1/x$ is not uniformly continuous on $(0, 1)$)**
>
> The function $f(x) = 1/x$ is continuous but not uniformly continuous on $(0, 1)$.

**Proof.** Continuity was Worked example 8.7. For the negation, choose $\varepsilon_0 = 2$ (the lecture notes that any $\varepsilon_0 > 0$ would do). Let $\delta > 0$ be arbitrary. Set

$$
c = \min\Big\{\delta, \frac12\Big\}, \qquad x = \frac{c}{2} .
$$

Both points lie in $(0, 1)$: $0 < x < c \le \frac12$. They are close: $\lvert x - c \rvert = \frac c2 \le \frac{\delta}{2} < \delta$. Their values are far apart: $\frac1x = \frac2c$, so

$$
\Big\lvert \frac1x - \frac1c \Big\rvert = \frac2c - \frac1c = \frac1c \ge \frac{1}{1/2} = 2 = \varepsilon_0 ,
$$

using $c \le \frac12$. Since $\delta$ was arbitrary, $f$ is not uniformly continuous on $(0, 1)$. $\blacksquare$

Why the $\min$ with $\frac12$? Ignoring it, $c = \delta$ and $x = \frac\delta2$ give a difference $\frac1\delta$, which is at least 2 only when $\delta \le \frac12$. Since $\delta$ is arbitrary, it might be large, and capping $c$ at $\frac12$ handles that case (and also keeps $c$ inside $(0, 1)$). The idea behind the choice: as the pair $(x, c)$ slides towards 0, keeping $x = c/2$, the distance between the points shrinks to 0 while the gap between their values, $\frac1c$, grows without bound.

### A sequential test

The lecture's proof hints at a convenient reformulation in terms of sequences.

> **Theorem 8.9 (sequential test for non-uniform continuity)**
>
> $f : S \to \mathbb{R}$ is not uniformly continuous on $S$ if and only if there are an $\varepsilon_0 > 0$ and two sequences $\{x_n\}$, $\{c_n\}$ in $S$ with $\lvert x_n - c_n \rvert \to 0$ and $\lvert f(x_n) - f(c_n) \rvert \ge \varepsilon_0$ for all $n$.

**Proof.** Suppose such sequences exist, and let $\delta > 0$. Since $\lvert x_n - c_n \rvert \to 0$, there is an $n$ with $\lvert x_n - c_n \rvert < \delta$; for that $n$ the pair $x = x_n$, $c = c_n$ satisfies both inequalities in Negation 8.1. So $f$ is not uniformly continuous.

Conversely, suppose $f$ is not uniformly continuous, with bad $\varepsilon_0$. Apply Negation 8.1 with $\delta = \frac1n$ for each $n \in \mathbb{N}$: there are $x_n, c_n \in S$ with $\lvert x_n - c_n \rvert < \frac1n$ and $\lvert f(x_n) - f(c_n) \rvert \ge \varepsilon_0$. Then $0 \le \lvert x_n - c_n \rvert < \frac1n$ forces $\lvert x_n - c_n \rvert \to 0$ by the squeeze theorem. $\blacksquare$

For $1/x$ on $(0, 1)$, the sequences $c_n = \frac{1}{n + 1}$ and $x_n = \frac{1}{2(n + 1)}$ work: $\lvert x_n - c_n \rvert = \frac{1}{2(n + 1)} \to 0$ while $\frac{1}{x_n} - \frac{1}{c_n} = 2(n + 1) - (n + 1) = n + 1 \ge 2$.

> **Worked example 8.9: $x^2$ is not uniformly continuous on $\mathbb{R}$**
>
> The lecture works this out "by the seat of our pants", doing the scratch work in public. Take $\varepsilon_0 = 1$ and let $\delta > 0$. Try $c > 0$ (to be chosen) and $x = c + \frac\delta2$. Then $\lvert x - c \rvert = \frac\delta2 < \delta$ automatically, and
>
> $x^2 - c^2 = (x + c)(x - c) = \big(2c + \tfrac\delta2\big)\tfrac\delta2 = c\delta + \tfrac{\delta^2}{4} \ge c\delta .$
>
> To make this at least 1 it suffices that $c\delta \ge 1$, so choose $c = \frac1\delta$. Then $x^2 - c^2 = 1 + \frac{\delta^2}{4} \ge 1 = \varepsilon_0$. The points are $\frac\delta2$ apart and their squares at least 1 apart, for every $\delta$: $x^2$ is not uniformly continuous on $\mathbb{R}$.
>
> Numbers: with $\delta = 0.01$, $c = 100$ and $x = 100.005$; $x^2 - c^2 = 10001.000025 - 10000 = 1.000025$.
>
> Sequential version: $c_n = n$ and $x_n = n + \frac1n$ have $\lvert x_n - c_n \rvert = \frac1n \to 0$ and $x_n^2 - c_n^2 = 2 + \frac{1}{n^2} \ge 2$.
>
> Together with Worked example 8.8, this shows that $x^2$ is uniformly continuous on every bounded interval but not on $\mathbb{R}$. As the lecture puts it, uniform continuity is a relationship between a function *and the domain on which it is defined*.

## 8.7 On a closed bounded interval, continuity is uniform

We have now seen two ways for a continuous function to fail to be uniformly continuous: blowing up near a missing endpoint ($1/x$ on $(0, 1)$), and getting steeper and steeper on an unbounded domain ($x^2$ on $\mathbb{R}$). Lecture 17 shows that on a closed bounded interval neither can happen.

> **Theorem 8.10 (continuous on $[a, b]$ if and only if uniformly continuous)**
>
> Let $f : [a, b] \to \mathbb{R}$. Then $f$ is continuous on $[a, b]$ if and only if $f$ is uniformly continuous on $[a, b]$.

**Proof.** ($\Leftarrow$) This is Theorem 8.7, valid on any domain.

($\Rightarrow$) Suppose $f$ is continuous on $[a, b]$, and assume for contradiction that it is not uniformly continuous. By the sequential test (Theorem 8.9, whose proof used $\delta = \frac1n$, as the lecture does directly) there are $\varepsilon_0 > 0$ and points $x_n, c_n \in [a, b]$ with

$$
\lvert x_n - c_n \rvert < \frac1n \qquad\text{and}\qquad \lvert f(x_n) - f(c_n) \rvert \ge \varepsilon_0 \qquad \text{for all } n \in \mathbb{N}.
$$

The sequence $\{x_n\}$ lies in $[a, b]$, so it is bounded, and by Bolzano–Weierstrass it has a convergent subsequence $x_{n_k} \to x$. Because $a \le x_{n_k} \le b$, the limit satisfies $a \le x \le b$. The partner points $c_{n_k}$ converge to the same limit: by the triangle inequality,

$$
\lvert c_{n_k} - x \rvert \le \lvert c_{n_k} - x_{n_k} \rvert + \lvert x_{n_k} - x \rvert < \frac{1}{n_k} + \lvert x_{n_k} - x \rvert ,
$$

and both terms on the right tend to 0 as $k \to \infty$ (recall $n_k \ge k$), so $c_{n_k} \to x$ by the squeeze theorem. Now $f$ is continuous at $x \in [a, b]$, so by sequential continuity $f(x_{n_k}) \to f(x)$ and $f(c_{n_k}) \to f(x)$. By the limit laws, $f(x_{n_k}) - f(c_{n_k}) \to f(x) - f(x) = 0$, and hence $\lvert f(x_{n_k}) - f(c_{n_k}) \rvert \to 0$. But every term of this sequence is at least $\varepsilon_0 > 0$, so its limit is at least $\varepsilon_0$. Then $0 \ge \varepsilon_0 > 0$, a contradiction. Therefore $f$ is uniformly continuous. $\blacksquare$

A remark on the written notes: there, Bolzano–Weierstrass is applied separately to $\{x_{n_k}\}$ and to the partner sequence, which requires passing to a sub-subsequence so that both converge along the same indices; the limits are then shown to coincide. The triangle-inequality step above (the route taken in Lebl's Theorem 3.4.4) avoids the second extraction because the partners are forced to follow the first sequence. Both arguments are correct.

The hypotheses play their now familiar roles. Boundedness of $[a, b]$ made Bolzano–Weierstrass available; for $x^2$ on $\mathbb{R}$, the bad pairs $(n, n + \frac1n)$ run off to infinity and have no convergent subsequence. Closedness kept the limit $x$ in the domain; for $1/x$ on $(0, 1)$, the bad pairs crowd towards 0, which is not in the domain, so there is no continuity at the limit to contradict. The lecture adds that "closed and bounded interval" can be replaced by the more general notion of a *compact set*, which is the sharpest form of the theorem; compactness is beyond this course.

> **Worked example 8.10: $\sqrt{x}$, steep but uniformly continuous**
>
> The graph of $f(x) = \sqrt{x}$ on $[0, 1]$ is vertical at 0, which might suggest trouble like $1/x$. But $\sqrt x$ is continuous on the closed bounded interval $[0, 1]$ (Chapter 7), so Theorem 8.10 says it is uniformly continuous. The theorem gives no formula for $\delta$; here is one.
>
> Claim: $\lvert \sqrt x - \sqrt c \rvert \le \sqrt{\lvert x - c \rvert}$ for all $x, c \ge 0$. By symmetry assume $x \ge c$, so $\sqrt x \ge \sqrt c$. Then $(\sqrt x - \sqrt c)^2 = (\sqrt x - \sqrt c)(\sqrt x - \sqrt c) \le (\sqrt x - \sqrt c)(\sqrt x + \sqrt c) = x - c$, because $\sqrt x - \sqrt c \ge 0$ and $\sqrt x - \sqrt c \le \sqrt x + \sqrt c$. Taking square roots gives the claim.
>
> Given $\varepsilon > 0$, choose $\delta = \varepsilon^2$. If $\lvert x - c \rvert < \varepsilon^2$, then $\lvert \sqrt x - \sqrt c \rvert \le \sqrt{\lvert x - c \rvert} < \varepsilon$. With $\varepsilon = 0.1$, $\delta = 0.01$; at the worst place, $c = 0$ and $x = 0.0099$, $\sqrt{0.0099} \approx 0.0995 < 0.1$. The same $\delta$ works on all of $[0, \infty)$, since the claim holds for all $x, c \ge 0$. And it is the best possible: the interactive i8-2 reports $\inf_c \delta_{\max}(c) = \varepsilon^2$ for $\sqrt x$ on $[0, 1]$, attained at $c = 0$.
>
> So a vertical tangent does not prevent uniform continuity. What $1/x$ has and $\sqrt x$ lacks is *unboundedly large changes over short distances*: $\sqrt x$ changes by at most $\sqrt h$ over a distance $h$, which still goes to 0 with $h$, uniformly in position.

*Beyond the lecture: two consequences you will meet later.* (1) Lebl's Proposition 3.4.6 shows that a function on an open interval $(a, b)$ is uniformly continuous exactly when it extends to a continuous function on $[a, b]$; the key lemma is that uniformly continuous functions map Cauchy sequences to Cauchy sequences. This explains the failure of $1/x$ once more: it has no finite limit at 0 to extend by. (2) In the usual proofs that continuous functions on $[a, b]$ are Riemann integrable, uniform continuity is exactly what is needed to make every small rectangle of a fine enough partition accurate at once.

## 8.8 Lipschitz continuity

### A quantitative form of uniform continuity

In all our explicit uniform continuity proofs for $x^2$ on bounded intervals, the key estimate was $\lvert f(x) - f(c) \rvert \le L \lvert x - c \rvert$ for a constant $L$. Assignment 9 gives functions with this property a name.

> **Definition 8.4 (Lipschitz continuity)**
>
> Let $S \subseteq \mathbb{R}$. A function $f : S \to \mathbb{R}$ is **Lipschitz continuous on $S$** if there is a constant $L \ge 0$ such that $\lvert f(x) - f(y) \rvert \le L \lvert x - y \rvert$ for all $x, y \in S$.

The name honours Rudolf Lipschitz (1832–1903), as Lebl notes. Any such $L$ is called a *Lipschitz constant*. For $x \ne y$ the condition reads

$$
\left\lvert \frac{f(x) - f(y)}{x - y} \right\rvert \le L ,
$$

and the fraction is the slope of the secant line through $(x, f(x))$ and $(y, f(y))$. So $f$ is Lipschitz exactly when every secant line of its graph has slope between $-L$ and $L$. Geometrically, at every point of the graph, the whole graph lies inside the double cone (a bow-tie) formed by the lines of slopes $L$ and $-L$ through that point.

> **Theorem 8.11 (Lipschitz implies uniformly continuous)**
>
> If $f : S \to \mathbb{R}$ is Lipschitz continuous on $S$, then $f$ is uniformly continuous on $S$.

This is Problem 4 of Assignment 9 and Lebl's Proposition 3.4.8.

**Proof.** Let $L \ge 0$ be a Lipschitz constant and let $\varepsilon > 0$. Choose $\delta = \frac{\varepsilon}{L + 1}$, which depends only on $\varepsilon$ (and on the fixed constant $L$). If $x, y \in S$ and $\lvert x - y \rvert < \delta$, then

$$
\lvert f(x) - f(y) \rvert \le L \lvert x - y \rvert \le L\delta = \frac{L}{L + 1}\,\varepsilon < \varepsilon .
$$

$\blacksquare$

Why $L + 1$ rather than the more obvious $\delta = \varepsilon / L$, which is what Lebl writes? Because Definition 8.4 allows $L = 0$ (constant functions), and $\varepsilon / 0$ is meaningless. With $L > 0$, $\delta = \varepsilon / L$ works too: $\lvert f(x) - f(y) \rvert \le L \lvert x - y \rvert < L \cdot \frac{\varepsilon}{L} = \varepsilon$, where now the strict inequality comes from $\lvert x - y \rvert < \delta$ and $L > 0$.

> **Worked example 8.11: cosine is Lipschitz with constant 1**
>
> Problem 5(a) of Assignment 9 asks for a proof that $\cos$ is Lipschitz on $\mathbb{R}$. We use two facts from Chapter 7: the angle formulae for $\sin$ and $\cos$, and the inequality $\lvert \sin t \rvert \le \lvert t \rvert$ for all real $t$ (the case $y = 0$ of $\lvert \sin x - \sin y \rvert \le \lvert x - y \rvert$).
>
> Step 1, a difference-to-product formula. For any $u, v$: $\cos(u + v) = \cos u \cos v - \sin u \sin v$ and $\cos(u - v) = \cos u \cos v + \sin u \sin v$. Subtracting, $\cos(u + v) - \cos(u - v) = -2 \sin u \sin v$. Given $x, y$, put $u = \frac{x + y}{2}$ and $v = \frac{x - y}{2}$, so that $u + v = x$ and $u - v = y$:
>
> $\cos x - \cos y = -2 \sin\big(\tfrac{x + y}{2}\big) \sin\big(\tfrac{x - y}{2}\big) .$
>
> Step 2, estimate each factor. $\lvert \sin(\frac{x + y}{2}) \rvert \le 1$, and $\lvert \sin(\frac{x - y}{2}) \rvert \le \frac{\lvert x - y \rvert}{2}$. Therefore
>
> $\lvert \cos x - \cos y \rvert \le 2 \cdot 1 \cdot \tfrac{\lvert x - y \rvert}{2} = \lvert x - y \rvert .$
>
> So $\cos$ is Lipschitz on $\mathbb{R}$ with $L = 1$, and by Theorem 8.11 it is uniformly continuous on the whole real line, with $\delta = \varepsilon$ (using the $L > 0$ version). Numerical check: $x = 1$, $y = 1.2$: $\lvert \cos 1 - \cos 1.2 \rvert \approx \lvert 0.540302 - 0.362358 \rvert = 0.177944 \le 0.2$.
>
> The domain is unbounded, so Theorem 8.10 could not have given this; the Lipschitz estimate does.

### Uniformly continuous but not Lipschitz

The converse of Theorem 8.11 is false, and Problem 5(b) of Assignment 9 is the standard example.

> **Worked example 8.12: $x^{1/3}$ on $[0, 1]$**
>
> Let $f(x) = x^{1/3}$ (the real cube root) on $[0, 1]$.
>
> *Uniformly continuous.* We prove $\lvert x^{1/3} - c^{1/3} \rvert \le \lvert x - c \rvert^{1/3}$ for $x, c \ge 0$. Assume $x \ge c$ and write $u = x^{1/3} \ge v = c^{1/3} \ge 0$. Expanding, $u^3 - v^3 - (u - v)^3 = u^3 - v^3 - u^3 + 3u^2 v - 3u v^2 + v^3 = 3uv(u - v) \ge 0$. So $(u - v)^3 \le u^3 - v^3 = x - c$, and taking cube roots (which preserve order) gives $u - v \le (x - c)^{1/3}$. Given $\varepsilon > 0$, choose $\delta = \varepsilon^3$: if $\lvert x - c \rvert < \varepsilon^3$ then $\lvert x^{1/3} - c^{1/3} \rvert < \varepsilon$. With $\varepsilon = 0.1$, $\delta = 0.001$; for example $x = 0.0009$, $c = 0$: $0.0009^{1/3} \approx 0.0965 < 0.1$. (Alternatively: the inequality shows $f$ is continuous on $[0, 1]$, and Theorem 8.10 then gives uniform continuity without a formula.)
>
> *Not Lipschitz.* Suppose $\lvert x^{1/3} - y^{1/3} \rvert \le L \lvert x - y \rvert$ for all $x, y \in [0, 1]$. Take $y = 0$ and $x > 0$: $x^{1/3} \le Lx$, i.e. $x^{-2/3} \le L$. But $x^{-2/3}$ is unbounded near 0. Explicitly, $x = \frac{1}{(L + 1)^3}$ lies in $(0, 1]$ and $x^{-2/3} = (L + 1)^2 \ge L + 1 > L$ (as $L + 1 \ge 1$). This contradiction shows that no Lipschitz constant exists.
>
> The secant slopes from the origin show the mechanism: from $(0, 0)$ to $(h, h^{1/3})$ the slope is $h^{-2/3}$, which equals 1 at $h = 1$, 4 at $h = \frac18$, and 16 at $h = \frac{1}{64}$. The slopes are unbounded, yet the *changes* $h^{1/3}$ still go to 0 with $h$, uniformly. Uniform continuity bounds changes; Lipschitz continuity bounds slopes.

The figure shows both phenomena: the Lipschitz cone for $\cos$, which contains the graph wherever it is placed, and the ever-steeper secants of the cube root at the origin.

<!-- visual:f8-4 -->

### The hierarchy

For functions on a set $S$, we have the chain of implications

$$
\text{Lipschitz} \implies \text{uniformly continuous} \implies \text{continuous},
$$

and neither arrow can be reversed. On a closed bounded interval the second arrow becomes an equivalence (Theorem 8.10), but the first does not.

| Function and domain | Lipschitz? | Uniformly continuous? | Continuous? |
|---|---|---|---|
| $\cos x$ on $\mathbb{R}$ | yes, $L = 1$ | yes | yes |
| $x^2$ on $[-3, 2]$ | yes, $L = 6$ | yes | yes |
| $x^{1/3}$ or $\sqrt x$ on $[0, 1]$ | no | yes | yes |
| $x^2$ on $\mathbb{R}$ | no | no | yes |
| $1/x$ on $(0, 1)$ | no | no | yes |

*Looking ahead.* Chapter 9 proves the mean value theorem, which implies that a differentiable function on an interval with $\lvert f'(x) \rvert \le L$ everywhere is Lipschitz with constant $L$. That is why "most" smooth functions on bounded intervals are Lipschitz, and why the failures above happen exactly where a derivative blows up ($x^{1/3}$ at 0) or grows without bound ($x^2$ on $\mathbb{R}$).

## 8.9 Limits at infinity

### The definition

So far "limit" has meant behaviour as $x$ approaches a point. The last topic of this chapter, from Lebl's Section 3.5 and Problem 6 of Assignment 9, is behaviour as $x$ grows without bound: does $f(x)$ settle down to a single value in the long run? The definition mirrors the definition of a limit of a sequence (Chapter 4), with a real threshold $M$ in place of an index.

> **Definition 8.5 (limit at infinity)**
>
> Let $R \in \mathbb{R}$ and $f : [R, \infty) \to \mathbb{R}$. We say $f(x)$ **converges to $L$ as $x \to \infty$** if for every $\varepsilon > 0$ there is an $M \ge R$ such that $\lvert f(x) - L \rvert < \varepsilon$ for all $x \ge M$. We then write $\lim_{x \to \infty} f(x) = L$, or $f(x) \to L$ as $x \to \infty$.

Compare with sequences: $x_n \to L$ means that for every $\varepsilon > 0$ there is an index $N$ beyond which all terms are within $\varepsilon$ of $L$. Here, beyond the threshold $M$ *every real* $x$, not only integers, must give a value within $\varepsilon$ of $L$. (Lebl allows more general domains $S$, requiring only that $S$ contains arbitrarily large numbers; the assignment's half-line is enough for us.)

> **Worked example 8.13: a rational function**
>
> Let $f(x) = \dfrac{2x^2 - 1}{x^2 + 3}$ on $[0, \infty)$. We claim $f(x) \to 2$. Scratch work: $f(x) - 2 = \dfrac{2x^2 - 1 - 2x^2 - 6}{x^2 + 3} = \dfrac{-7}{x^2 + 3}$, so $\lvert f(x) - 2 \rvert = \dfrac{7}{x^2 + 3} < \dfrac{7}{x^2}$ for $x > 0$. This is below $\varepsilon$ once $x^2 \ge 7/\varepsilon$.
>
> Proof: let $\varepsilon > 0$ and $M = \sqrt{7/\varepsilon}$ (which is $\ge 0 = R$). For $x \ge M$ we have $x > 0$ and $x^2 \ge 7/\varepsilon$, so $\lvert f(x) - 2 \rvert < \frac{7}{x^2} \le \varepsilon$.
>
> Numbers: for $\varepsilon = 0.01$, $M = \sqrt{700} \approx 26.458$. At $x = 30$: $\lvert f(30) - 2 \rvert = \frac{7}{903} \approx 0.00775 < 0.01$. (A smaller $M$ also works: $\frac{7}{x^2 + 3} = \varepsilon$ exactly when $x^2 = 697$, i.e. $x \approx 26.401$, and the definition needs a *strict* inequality, so any $M > \sqrt{697}$, for example $M = 26.5$, works while $M = \sqrt{697}$ itself would give equality at $x = M$. The definition asks only for some $M$.)

As for sequences, a limit at infinity is unique when it exists (Lebl's Proposition 3.5.2): if $f(x) \to L$ and $f(x) \to L'$ with $L \ne L'$, take $\varepsilon = \frac{\lvert L - L' \rvert}{2}$, find thresholds $M$ and $M'$ for the two limits, and evaluate at $x = \max\{M, M'\}$: then $\lvert L - L' \rvert \le \lvert L - f(x) \rvert + \lvert f(x) - L' \rvert < 2\varepsilon = \lvert L - L' \rvert$, which is absurd. So the notation $\lim_{x \to \infty} f(x)$ is justified.

### Sequences going to infinity

Just as limits at a point can be tested with sequences (Chapter 7), so can limits at infinity. We say a sequence $x_n \to \infty$ if for every $K$ there is an $N$ with $x_n \ge K$ for all $n \ge N$.

> **Theorem 8.12 (sequential criterion at infinity)**
>
> Let $f : [R, \infty) \to \mathbb{R}$ and $L \in \mathbb{R}$. Then $\lim_{x \to \infty} f(x) = L$ if and only if $f(x_n) \to L$ for every sequence $\{x_n\}$ in $[R, \infty)$ with $x_n \to \infty$.

**Proof.** ($\Rightarrow$) Let $\varepsilon > 0$, and let $M$ be a threshold from the definition. If $x_n \to \infty$, there is an $N$ with $x_n \ge M$ for all $n \ge N$, and then $\lvert f(x_n) - L \rvert < \varepsilon$ for all $n \ge N$. So $f(x_n) \to L$.

($\Leftarrow$) By contrapositive, following Lebl's Lemma 3.5.5. Suppose $f(x)$ does not converge to $L$. Negating the definition: there is an $\varepsilon > 0$ such that for every $M \ge R$ some $x \ge M$ has $\lvert f(x) - L \rvert \ge \varepsilon$. Apply this with $M = \max\{R, n\}$ for each $n \in \mathbb{N}$ to get $x_n \ge \max\{R, n\}$ with $\lvert f(x_n) - L \rvert \ge \varepsilon$. Then $x_n \ge n$, so $x_n \to \infty$, but $f(x_n) \not\to L$. $\blacksquare$

The criterion is most useful for proving that a limit does *not* exist: find two sequences going to infinity along which $f$ has different limits.

> **Worked example 8.14: $\sin x$ has no limit as $x \to \infty$**
>
> This is Problem 6(b) of Assignment 9. Let $x_n = \frac{\pi}{2} + 2\pi n$ and $y_n = \frac{3\pi}{2} + 2\pi n$. Both go to infinity (each is at least $2\pi n \ge n$). By periodicity, $\sin x_n = \sin\frac\pi2 = 1$ and $\sin y_n = \sin\frac{3\pi}{2} = -1$ for every $n$. If $\sin x \to L$, Theorem 8.12 would give both $L = \lim \sin x_n = 1$ and $L = \lim \sin y_n = -1$, which is impossible. So $\lim_{x \to \infty} \sin x$ does not exist.
>
> A direct proof from the definition, without the criterion: suppose $\sin x \to L$. With $\varepsilon = 1$ there would be an $M$ with $\lvert \sin x - L \rvert < 1$ for all $x \ge M$. Pick $n$ with $2\pi n \ge M$; then both $x_n$ and $y_n$ exceed $M$, and $2 = \lvert \sin x_n - \sin y_n \rvert \le \lvert \sin x_n - L \rvert + \lvert L - \sin y_n \rvert < 1 + 1 = 2$, a contradiction.
>
> Do not confuse continuous limits with sequential ones. Lebl's example: $\sin(\pi n) = 0$ for every natural number $n$, so the *sequence* $\sin(\pi n)$ converges to 0, while the *function* $\sin(\pi x)$ has no limit as $x \to \infty$, by the argument above with $x_n = 2n + \frac12$ and $y_n = 2n + \frac32$. A limit at infinity must hold along every route to infinity, not only along the integers.

Limits at infinity connect back to uniform continuity: a continuous function on $[0, \infty)$ that has a finite limit at infinity is uniformly continuous there (Exercise 8.18). Roughly, the limit tames the function far out, and Theorem 8.10 tames it on the remaining closed bounded piece. Contrast $\sin x$: it is uniformly continuous on $[0, \infty)$ (it is Lipschitz, like $\cos$) but has no limit, so the converse fails.

## 8.10 Exercises

1. **(Concept)** For each function, say whether the Min–Max theorem applies, and decide (with proof) whether the function achieves an absolute maximum and an absolute minimum. (a) $f(x) = x^2$ on $(-1, 2]$. (b) $f(x) = \frac{1}{1 + x^2}$ on $\mathbb{R}$. (c) $f(x) = \lfloor x \rfloor$ (the greatest integer $\le x$) on $[0, 2]$. (d) $f(x) = x - \lfloor x \rfloor$ on $[0, 2]$.
2. **(Examples)** (Adapted from Final Assignment Problem 2(a) and Assignment 9 Problem 1.) Give explicit examples, with explanations: (i) a continuous function on $(0, 1)$ with neither an absolute maximum nor an absolute minimum; (ii) a function on $[0, 1]$ with an absolute minimum at 0, an absolute maximum at 1, and a value $y \in (f(0), f(1))$ that is not in the range of $f$; (iii) a continuous *bounded* function $f : \mathbb{R} \to \mathbb{R}$ that achieves neither an absolute maximum nor an absolute minimum (Lebl Exercise 3.3.11).
3. **(Computation)** Find the absolute maximum and minimum values of $f(x) = x^3 - 12x$ on $[-3, 5]$, and all points where they are achieved, proving your answer by factoring (no derivatives). What is $f([-3, 5])$?
4. **(Computation)** Use the bisection construction of Theorem 8.3 on $g(x) = x^2 - 3$ over $[1, 2]$ for four steps, listing each midpoint, the sign of $g$ there and the new interval. Which number is being approximated? How many halvings guarantee an interval of width less than $10^{-6}$?
5. **(Computation)** Prove that $x^5 - 3x + 1 = 0$ has at least three real solutions, and give three disjoint intervals each containing one.
6. **(Application)** *Beyond the course.* A hiker starts up a mountain trail at 6 a.m. and reaches the summit at 6 p.m. The next day she starts down the same trail at 6 a.m. and reaches the bottom at 6 p.m., walking at varying speeds and stopping whenever she likes. Prove that there is a time of day at which she is at exactly the same point of the trail on both days. State what you assume.
7. **(Proof and computation)** (Lebl Exercise 3.3.10.) (a) Let $f : [0, 1] \to [0, 1]$ be continuous. Prove that $f$ has a fixed point: some $x \in [0, 1]$ with $f(x) = x$. (b) Prove that $\cos x = x$ has a solution in $(0, 1)$, and trap it in an interval of length $\frac18$ by three bisection steps.
8. **(Concept)** True or false? Give a proof or a counterexample. (a) A bounded continuous function on $(0, 1)$ achieves an absolute maximum. (b) If $f$ is continuous on $[0, 1]$ and $f(0) f(1) < 0$, then $f$ has a zero in $(0, 1)$. (c) If $f$ is continuous on $[a, b]$ and has no zero there, then either $f > 0$ on all of $[a, b]$ or $f < 0$ on all of $[a, b]$. (d) The image of the open interval $(0, 1)$ under a continuous function is always an open interval. (e) A function on $[-1, 1]$ that takes every value between any two of its values must be continuous.
9. **(Proof)** Let $f : [a, b] \to \mathbb{R}$ be continuous and suppose $f(x)$ is a rational number for every $x$. Prove that $f$ is constant.
10. **(Proof)** Prove the minimum half of the Min–Max theorem directly, using $\inf f([a, b])$, without passing to $-f$.
11. **(Computation)** Prove directly from Definition 8.3 that $f(x) = x^2 + 3x$ is uniformly continuous on $[-2, 1]$, with an explicit $\delta(\varepsilon)$. What is $\delta$ for $\varepsilon = 0.01$? Is $f$ Lipschitz on $[-2, 1]$?
12. **(Proof)** (a) (Lebl Exercise 3.4.1.) If $f : S \to \mathbb{R}$ is uniformly continuous and $A \subseteq S$, prove that the restriction of $f$ to $A$ is uniformly continuous. (b) Prove that the sum of two uniformly continuous functions on $S$ is uniformly continuous. (c) Show that the product of two uniformly continuous functions need not be uniformly continuous.
13. **(Proof)** (Assignment 9, Problems 4 and 5(a), continued.) (a) Prove that $\sin$ is Lipschitz on $\mathbb{R}$ with constant 1, using $\lvert \sin t \rvert \le \lvert t \rvert$ and a difference-to-product formula. (b) Prove that $f(x) = \lvert x \rvert$ is Lipschitz on $\mathbb{R}$. (c) Prove that the sum of two Lipschitz functions is Lipschitz.
14. **(Proof)** (Lebl Exercises 3.4.3 and 3.4.4.) (a) Let $c > 0$. Prove that $f(x) = 1/x$ is Lipschitz on $(c, \infty)$. (b) Prove that $1/x$ is not Lipschitz on $(0, \infty)$. (c) Explain why (a) does not contradict Theorem 8.8.
15. **(Proof)** (a) Prove that $\sqrt x$ is Lipschitz on $[1, \infty)$ with constant $\frac12$ but is not Lipschitz on $[0, 1]$. (b) Prove that if $f : [0, \infty) \to \mathbb{R}$ is uniformly continuous on $[0, 1]$ and on $[1, \infty)$, then it is uniformly continuous on $[0, \infty)$.
16. **(Proof)** (Lebl Exercise 3.4.8, Assignment 9 Problem 3.) Prove that $f(x) = \sin(1/x)$ is not uniformly continuous on $(0, \infty)$.
17. **(Computation and proof)** (Adapted from Assignment 9 Problem 6(a).) (a) Prove that $\lim_{x \to \infty} \frac{x^2}{x^2 + 1} = 1$ (on $[0, \infty)$), and give a threshold $M$ that works for $\varepsilon = 10^{-4}$. (b) Prove that $\lim_{x \to \infty} \frac{\sin x}{x} = 0$ (on $[1, \infty)$), with an explicit $M(\varepsilon)$.
18. **(Proof)** Let $f : [0, \infty) \to \mathbb{R}$ be continuous, and suppose $\lim_{x \to \infty} f(x) = L$ exists. Prove that $f$ is uniformly continuous on $[0, \infty)$. Deduce that $\frac{1}{1 + x^2}$ is uniformly continuous on $[0, \infty)$.

### Solutions

> **Solution 8.1**
>
> (a) The interval $(-1, 2]$ is not closed, so the theorem does not apply. Nevertheless, for $x \in (-1, 2]$ we have $\lvert x \rvert \le 2$, so $0 \le x^2 \le 4$; the value 4 is achieved at $x = 2$ and the value 0 at $x = 0$. Both extrema exist: max 4 at 2, min 0 at 0.
>
> (b) $\mathbb{R}$ is not bounded, so the theorem does not apply. Since $1 + x^2 \ge 1$, $0 < f(x) \le 1$, with $f(0) = 1$: the absolute maximum is 1 at 0. There is no minimum: every value is positive, and $f(n) = \frac{1}{1 + n^2} \to 0$, so for any $x$ some $n$ has $f(n) < f(x)$. The infimum 0 is not achieved.
>
> (c) $\lfloor x \rfloor$ is discontinuous at 1 and 2, so the theorem does not apply. But on $[0, 2]$ its values are 0 (for $0 \le x < 1$), 1 (for $1 \le x < 2$) and 2 (at $x = 2$): min 0, achieved at every point of $[0, 1)$, and max 2, achieved only at 2.
>
> (d) $x - \lfloor x \rfloor$ is discontinuous at 1 and 2, so the theorem does not apply. Its values lie in $[0, 1)$; the value 0 is achieved at 0, 1 and 2, so the minimum exists. There is no maximum: every value is less than 1, while $f(2 - \frac1n) = 1 - \frac1n \to 1$ for $n \ge 2$, so the supremum 1 is not achieved.

> **Solution 8.2**
>
> (i) $f(x) = x$ on $(0, 1)$. It is continuous, and its values form the open interval $(0, 1)$. No value is largest: given $x \in (0, 1)$, the point $\frac{x + 1}{2} \in (0, 1)$ has a larger value; no value is smallest: $\frac x2$ has a smaller one. (The lecture's $\frac1x - \frac{1}{1 - x}$ is another answer, failing through unboundedness instead.)
>
> (ii) $f(x) = 0$ for $0 \le x < \frac12$ and $f(x) = 1$ for $\frac12 \le x \le 1$. All values are 0 or 1, so $f(0) = 0$ is an absolute minimum and $f(1) = 1$ an absolute maximum, while $y = \frac12 \in (0, 1)$ is never a value. The IVT is not contradicted because $f$ is discontinuous at $\frac12$.
>
> (iii) $f(x) = \frac{x}{1 + \lvert x \rvert}$. It is continuous as a quotient of continuous functions with denominator $1 + \lvert x \rvert \ge 1 > 0$. It is bounded: $\lvert f(x) \rvert = \frac{\lvert x \rvert}{1 + \lvert x \rvert} < 1$. Its supremum is 1: $f(n) = \frac{n}{n + 1} = 1 - \frac{1}{n + 1} \to 1$. But $f(x) < 1$ for every $x$, so the supremum is not achieved and there is no absolute maximum. Since $f(-x) = -f(x)$, the infimum is $-1$, likewise not achieved. The Min–Max theorem fails because $\mathbb{R}$ is not bounded.

> **Solution 8.3**
>
> Evaluate at the endpoints and at the natural candidates $\pm 2$: $f(-3) = -27 + 36 = 9$, $f(-2) = -8 + 24 = 16$, $f(2) = 8 - 24 = -16$, $f(5) = 125 - 60 = 65$. Claim: min $-16$ at $x = 2$ only, max 65 at $x = 5$ only.
>
> Minimum: $x^3 - 12x + 16$ has the root 2; dividing, $x^3 - 12x + 16 = (x - 2)(x^2 + 2x - 8) = (x - 2)^2(x + 4)$. Check: $(x^2 - 4x + 4)(x + 4) = x^3 + 4x^2 - 4x^2 - 16x + 4x + 16 = x^3 - 12x + 16$. On $[-3, 5]$, $x + 4 \ge 1 > 0$, so the product is $\ge 0$ with equality only at $x = 2$. Hence $f(x) \ge -16$, equality only at 2.
>
> Maximum: $x^3 - 12x - 65 = (x - 5)(x^2 + 5x + 13)$. Check: $x^3 + 5x^2 + 13x - 5x^2 - 25x - 65 = x^3 - 12x - 65$. The quadratic has discriminant $25 - 52 = -27 < 0$ and positive leading coefficient, so it is always positive; $x - 5 \le 0$ on the interval. So $x^3 - 12x - 65 \le 0$, i.e. $f(x) \le 65$, with equality only at 5.
>
> By Theorem 8.5, $f([-3, 5]) = [-16, 65]$. Note that the value $16 = f(-2)$, a local peak, is not the maximum; and the endpoint value $f(-3) = 9$ is neither extreme.

> **Solution 8.4**
>
> $g(1) = -2 < 0$ and $g(2) = 1 > 0$.
>
> Step 1: $m = 1.5$, $g(1.5) = 2.25 - 3 = -0.75 < 0$, new interval $[1.5, 2]$.
>
> Step 2: $m = 1.75$, $g(1.75) = 3.0625 - 3 = 0.0625 \ge 0$, new interval $[1.5, 1.75]$.
>
> Step 3: $m = 1.625$, $g(1.625) = 2.640625 - 3 = -0.359375 < 0$, new interval $[1.625, 1.75]$.
>
> Step 4: $m = 1.6875$, $g(1.6875) = 2.84765625 - 3 = -0.15234375 < 0$, new interval $[1.6875, 1.75]$.
>
> The interval has width $\frac{1}{16} = 0.0625$ and contains the zero of $x^2 - 3$ in $(1, 2)$, namely $\sqrt3 \approx 1.7320508$. After $k$ halvings the width is $\frac{2 - 1}{2^k}$, which is below $10^{-6}$ exactly when $2^k > 10^6$. Since $2^{19} = 524288 < 10^6 < 1048576 = 2^{20}$, twenty halvings are needed.

> **Solution 8.5**
>
> Let $p(x) = x^5 - 3x + 1$, a continuous polynomial. $p(-2) = -32 + 6 + 1 = -25$, $p(0) = 1$, $p(1) = 1 - 3 + 1 = -1$, $p(2) = 32 - 6 + 1 = 27$. On $[-2, 0]$ the endpoint values have signs $-, +$; on $[0, 1]$ they are $+, -$; on $[1, 2]$ they are $-, +$. Applying the IVT with $y = 0$ on each interval gives zeros $c_1 \in (-2, 0)$, $c_2 \in (0, 1)$, $c_3 \in (1, 2)$. These open intervals are disjoint, so the three zeros are distinct.

> **Solution 8.6**
>
> Measure position along the trail by distance from the bottom, from 0 to the summit distance $H > 0$, and time in hours on $[6, 18]$. Let $u(t)$ be the position on the way up and $d(t)$ the position on the way down. Assume (this is the modelling assumption) that both are continuous functions of time: she cannot teleport. Let $g(t) = u(t) - d(t)$, continuous on $[6, 18]$. Then $g(6) = 0 - H = -H < 0$ and $g(18) = H - 0 = H > 0$. By Theorem 8.3 there is $t \in (6, 18)$ with $g(t) = 0$, i.e. $u(t) = d(t)$: at time $t$ she is at the same point on both days. Picture both days happening at once, with two hikers; they must meet.

> **Solution 8.7**
>
> (a) Let $g(x) = f(x) - x$, continuous on $[0, 1]$. Since $f$ takes values in $[0, 1]$, $g(0) = f(0) \ge 0$ and $g(1) = f(1) - 1 \le 0$. If $g(0) = 0$ then $x = 0$ is a fixed point; if $g(1) = 0$ then $x = 1$ is. Otherwise $g(0) > 0 > g(1)$, and the IVT (second case, $y = 0$) gives $x \in (0, 1)$ with $g(x) = 0$, i.e. $f(x) = x$.
>
> (b) Let $h(x) = \cos x - x$, continuous. $h(0) = 1 > 0$ and $h(1) = \cos 1 - 1 \approx -0.4597 < 0$, so some $x \in (0, 1)$ has $\cos x = x$. Bisection, keeping the half on which the sign changes from $+$ to $-$: $h(0.5) = \cos 0.5 - 0.5 \approx 0.877583 - 0.5 = 0.377583 > 0$, so the root is in $[0.5, 1]$; $h(0.75) \approx 0.731689 - 0.75 = -0.018311 < 0$, so it is in $[0.5, 0.75]$; $h(0.625) \approx 0.810963 - 0.625 = 0.185963 > 0$, so it is in $[0.625, 0.75]$, an interval of length $\frac18$. (The solution is $x \approx 0.739085$.)

> **Solution 8.8**
>
> (a) False. $f(x) = x$ on $(0, 1)$ is bounded and continuous with no maximum (Solution 8.2(i)).
>
> (b) True. $f(0) f(1) < 0$ means $f(0)$ and $f(1)$ are nonzero with opposite signs; the IVT with $y = 0$ (whichever case applies) gives a zero in $(0, 1)$.
>
> (c) True. If $f(p) > 0$ and $f(q) < 0$ for some $p, q \in [a, b]$, apply the IVT to $f$ on the closed interval between $p$ and $q$ to get a zero, contradicting the hypothesis. So the values cannot have both signs.
>
> (d) False. $f(x) = x(1 - x)$ on $(0, 1)$ has image $(0, \frac14]$, which is not open. Indeed $\frac14 - x(1 - x) = (x - \frac12)^2 \ge 0$, so $f \le \frac14$ with equality at $\frac12$; all values are positive; and any $y \in (0, \frac14)$ is achieved: choose $n$ with $f(\frac1n) = \frac1n - \frac{1}{n^2} < y$ (possible since this tends to 0), then apply the IVT on $[\frac1n, \frac12]$.
>
> (e) False. Lebl's Example 3.3.11, $\sin(1/x)$ for $x \ne 0$ with value 0 at 0, has the intermediate value property but is discontinuous at 0.

> **Solution 8.9**
>
> Suppose $f$ is not constant: $f(p) \ne f(q)$ for some $p < q$ in $[a, b]$. Write $r = \min\{f(p), f(q)\}$ and $s = \max\{f(p), f(q)\}$, rational numbers with $r < s$. The number $t = r + \frac{s - r}{\sqrt2}$ is irrational (if it were rational, $\sqrt2 = \frac{s - r}{t - r}$ would be rational) and satisfies $r < t < s$, since $0 < \frac{1}{\sqrt2} < 1$. By the IVT applied to $f$ on $[p, q]$ (in whichever case applies), some $x \in (p, q)$ has $f(x) = t$, an irrational value. This contradicts the hypothesis. Hence $f$ is constant.

> **Solution 8.10**
>
> Let $E = f([a, b])$. By Theorem 8.1, $E$ is bounded below, and it is nonempty, so $\ell = \inf E$ exists. For each $n \in \mathbb{N}$, $\ell + \frac1n$ is not a lower bound of $E$ (it exceeds the greatest lower bound), so there is $x_n \in [a, b]$ with $\ell \le f(x_n) < \ell + \frac1n$. By the squeeze theorem $f(x_n) \to \ell$. By Bolzano–Weierstrass, a subsequence $x_{n_k}$ converges to some $c$, and $a \le c \le b$. By continuity at $c$, $f(c) = \lim_k f(x_{n_k}) = \lim_n f(x_n) = \ell$, the middle equality because a subsequence of a convergent sequence has the same limit. Since $\ell$ is a lower bound for $E$, $f(x) \ge \ell = f(c)$ for all $x \in [a, b]$: an absolute minimum at $c$.

> **Solution 8.11**
>
> For $x, c \in [-2, 1]$: $f(x) - f(c) = x^2 - c^2 + 3(x - c) = (x - c)(x + c + 3)$. Since $-4 \le x + c \le 2$, we get $-1 \le x + c + 3 \le 5$, so $\lvert x + c + 3 \rvert \le 5$ and $\lvert f(x) - f(c) \rvert \le 5 \lvert x - c \rvert$. Given $\varepsilon > 0$, choose $\delta = \varepsilon/5$: if $\lvert x - c \rvert < \delta$, then $\lvert f(x) - f(c) \rvert < 5\delta = \varepsilon$. For $\varepsilon = 0.01$, $\delta = 0.002$. Check near the steepest point: $x = 1$, $c = 0.9981$ are $0.0019$ apart, $f(1) = 4$, $f(0.9981) = 0.99620361 + 2.9943 = 3.99050361$, difference $0.00949639 < 0.01$. The inequality $\lvert f(x) - f(c) \rvert \le 5 \lvert x - c \rvert$ says exactly that $f$ is Lipschitz on $[-2, 1]$ with $L = 5$.

> **Solution 8.12**
>
> (a) Let $g$ be the restriction of $f$ to $A$, and $\varepsilon > 0$. Take the $\delta$ that works for $f$ on $S$. If $x, y \in A$ with $\lvert x - y \rvert < \delta$, then $x, y \in S$, so $\lvert g(x) - g(y) \rvert = \lvert f(x) - f(y) \rvert < \varepsilon$. The same $\delta$ works.
>
> (b) Let $f, g$ be uniformly continuous on $S$ and $\varepsilon > 0$. Choose $\delta_1$ for $f$ and $\delta_2$ for $g$, both with $\frac\varepsilon2$ in place of $\varepsilon$, and set $\delta = \min\{\delta_1, \delta_2\}$. If $\lvert x - y \rvert < \delta$, then $\lvert (f + g)(x) - (f + g)(y) \rvert \le \lvert f(x) - f(y) \rvert + \lvert g(x) - g(y) \rvert < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon$.
>
> (c) $f(x) = g(x) = x$ on $\mathbb{R}$ are uniformly continuous (Lipschitz with $L = 1$; take $\delta = \varepsilon$), but their product $x^2$ is not uniformly continuous on $\mathbb{R}$ (Worked example 8.9).

> **Solution 8.13**
>
> (a) From the angle formulae, $\sin(u + v) - \sin(u - v) = (\sin u \cos v + \cos u \sin v) - (\sin u \cos v - \cos u \sin v) = 2 \cos u \sin v$. With $u = \frac{x + y}{2}$ and $v = \frac{x - y}{2}$: $\sin x - \sin y = 2 \cos(\frac{x + y}{2}) \sin(\frac{x - y}{2})$. Hence $\lvert \sin x - \sin y \rvert \le 2 \cdot 1 \cdot \frac{\lvert x - y \rvert}{2} = \lvert x - y \rvert$, using $\lvert \cos \rvert \le 1$ and $\lvert \sin t \rvert \le \lvert t \rvert$. So $L = 1$ works.
>
> (b) By the reverse triangle inequality, $\big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x - y \rvert$, so $L = 1$.
>
> (c) If $\lvert f(x) - f(y) \rvert \le L_1 \lvert x - y \rvert$ and $\lvert g(x) - g(y) \rvert \le L_2 \lvert x - y \rvert$, then by the triangle inequality $\lvert (f + g)(x) - (f + g)(y) \rvert \le (L_1 + L_2) \lvert x - y \rvert$.

> **Solution 8.14**
>
> (a) For $x, y > c$: $\lvert \frac1x - \frac1y \rvert = \frac{\lvert y - x \rvert}{xy} \le \frac{\lvert x - y \rvert}{c^2}$, since $xy > c^2$. So $L = \frac{1}{c^2}$ works.
>
> (b) Suppose $\lvert \frac1x - \frac1y \rvert \le L \lvert x - y \rvert$ for all $x, y > 0$. Take $y = 2x$: $\frac{1}{2x} \le Lx$, i.e. $\frac{1}{2x^2} \le L$ for all $x > 0$. At $x = \frac{1}{L + 1}$ this reads $\frac{(L + 1)^2}{2} \le L$, i.e. $L^2 + 2L + 1 \le 2L$, i.e. $L^2 + 1 \le 0$, which is false. So $1/x$ is not Lipschitz on $(0, \infty)$.
>
> (c) Theorem 8.8 concerns the domain $(0, 1)$, whose points come arbitrarily close to 0. On $(c, \infty)$ the domain stays a fixed distance $c$ away from 0, where the trouble lives; there $1/x$ is Lipschitz and hence uniformly continuous. Domain matters, as Worked example 8.9 stressed. Consistently with this, the largest working $\delta$ of Worked example 8.7, $\frac{\varepsilon c^2}{1 + \varepsilon c}$, stays bounded away from 0 as long as the point stays above a fixed positive number.

> **Solution 8.15**
>
> (a) For $x, y \ge 1$: $\lvert \sqrt x - \sqrt y \rvert = \frac{\lvert x - y \rvert}{\sqrt x + \sqrt y} \le \frac{\lvert x - y \rvert}{2}$, since $\sqrt x + \sqrt y \ge 2$. On $[0, 1]$: if $\lvert \sqrt x - \sqrt y \rvert \le L \lvert x - y \rvert$, then with $y = 0$ and $x > 0$, $\sqrt x \le Lx$, i.e. $\frac{1}{\sqrt x} \le L$. But $x = \frac{1}{(L + 1)^2} \in (0, 1]$ gives $\frac{1}{\sqrt x} = L + 1 > L$. No Lipschitz constant exists.
>
> (b) Let $\varepsilon > 0$. Choose $\delta_1$ for $f$ on $[0, 1]$ and $\delta_2$ for $f$ on $[1, \infty)$, both for $\frac\varepsilon2$, and let $\delta = \min\{\delta_1, \delta_2\}$. Let $x, y \ge 0$ with $\lvert x - y \rvert < \delta$. If both lie in $[0, 1]$ or both in $[1, \infty)$, then $\lvert f(x) - f(y) \rvert < \frac\varepsilon2 < \varepsilon$. Otherwise, say $x < 1 < y$. Then $\lvert x - 1 \rvert < \lvert x - y \rvert < \delta_1$ and $\lvert 1 - y \rvert < \lvert x - y \rvert < \delta_2$, so $\lvert f(x) - f(y) \rvert \le \lvert f(x) - f(1) \rvert + \lvert f(1) - f(y) \rvert < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon$. (By (a), Theorem 8.10 and Theorem 8.11, $\sqrt x$ satisfies the hypotheses, recovering its uniform continuity on $[0, \infty)$, as Lebl remarks.)

> **Solution 8.16**
>
> Use Theorem 8.9 with $\varepsilon_0 = 1$. Let $x_n = \frac{1}{\pi/2 + 2\pi n}$ and $c_n = \frac{1}{3\pi/2 + 2\pi n}$, both in $(0, \infty)$. Then $f(x_n) = \sin(\frac\pi2 + 2\pi n) = 1$ and $f(c_n) = \sin(\frac{3\pi}{2} + 2\pi n) = -1$, so $\lvert f(x_n) - f(c_n) \rvert = 2 \ge 1$. And
>
> $\lvert x_n - c_n \rvert = \dfrac{(3\pi/2 + 2\pi n) - (\pi/2 + 2\pi n)}{(\pi/2 + 2\pi n)(3\pi/2 + 2\pi n)} = \dfrac{\pi}{(\pi/2 + 2\pi n)(3\pi/2 + 2\pi n)} < \dfrac{\pi}{(2\pi n)^2} = \dfrac{1}{4\pi n^2} ,$
>
> which tends to 0. So $\sin(1/x)$ is not uniformly continuous on $(0, \infty)$. For $n = 1$: $x_1 = \frac{2}{5\pi} \approx 0.12732$, $c_1 = \frac{2}{7\pi} \approx 0.09095$, distance $\approx 0.03638 < \frac{1}{4\pi} \approx 0.07958$. The pairs crowd towards 0, where the function oscillates infinitely often, so this is the $1/x$ phenomenon in a bounded disguise.

> **Solution 8.17**
>
> (a) For $x \ge 0$, $\lvert \frac{x^2}{x^2 + 1} - 1 \rvert = \frac{1}{x^2 + 1}$. Given $\varepsilon > 0$, let $M = \frac{1}{\sqrt\varepsilon}$. For $x \ge M$, $x^2 + 1 > x^2 \ge \frac1\varepsilon$, so $\frac{1}{x^2 + 1} < \varepsilon$. For $\varepsilon = 10^{-4}$, $M = 100$; check: $\frac{1}{100^2 + 1} = \frac{1}{10001} \approx 0.000099990 < 0.0001$.
>
> (b) For $x \ge 1$, $\lvert \frac{\sin x}{x} - 0 \rvert \le \frac1x$. Given $\varepsilon > 0$ let $M = 1 + \frac1\varepsilon$. For $x \ge M$, $\frac1x \le \frac1M < \varepsilon$ (because $M > \frac1\varepsilon$). For instance, $\varepsilon = 0.01$ gives $M = 101$.

> **Solution 8.18**
>
> Let $\varepsilon > 0$. Since $f(x) \to L$, there is $M \ge 0$ with $\lvert f(x) - L \rvert < \frac\varepsilon2$ for all $x \ge M$. On the closed bounded interval $[0, M + 1]$, $f$ is continuous, hence uniformly continuous by Theorem 8.10: there is $\delta_1 > 0$ such that $\lvert f(x) - f(y) \rvert < \varepsilon$ for $x, y \in [0, M + 1]$ with $\lvert x - y \rvert < \delta_1$. Let $\delta = \min\{\delta_1, 1\}$ and take $x, y \ge 0$ with $\lvert x - y \rvert < \delta$, say $x \le y$. If $y \le M + 1$, both points lie in $[0, M + 1]$ and $\lvert f(x) - f(y) \rvert < \varepsilon$. If $y > M + 1$, then $x > y - 1 > M$, so both $x, y \ge M$ and $\lvert f(x) - f(y) \rvert \le \lvert f(x) - L \rvert + \lvert L - f(y) \rvert < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon$. So $f$ is uniformly continuous.
>
> For $f(x) = \frac{1}{1 + x^2}$: it is continuous, and $\lvert f(x) - 0 \rvert < \frac{1}{x^2} \le \varepsilon$ for $x \ge \frac{1}{\sqrt\varepsilon}$, so $f(x) \to 0$; the result applies.

## 8.11 Summary

A continuous function on a closed bounded interval $[a, b]$ keeps three global promises. It is bounded, and it achieves an absolute maximum and an absolute minimum (the Min–Max theorem). It takes every value between any two of its values, so its image is exactly the closed interval from its minimum value to its maximum value (Bolzano's intermediate value theorem and Theorem 8.5). And it is uniformly continuous: for each $\varepsilon$ there is one $\delta$ that works at every point. Each proof uses the same engine: a sequence in $[a, b]$, a convergent subsequence from Bolzano–Weierstrass, a limit that stays in the interval because the interval is closed, and sequential continuity at that limit. The intermediate value theorem instead uses bisection and the monotone convergence theorem, and fails over $\mathbb{Q}$. Every hypothesis is needed: the examples $x$ on $(0, 1)$, $\frac1x - \frac{1}{1 - x}$ on $(0, 1)$, $\frac{x}{1 + \lvert x \rvert}$ on $\mathbb{R}$, and jump functions on $[0, 1]$ break the conclusions, while $\frac1x$ on $(0, 1)$ and $x^2$ on $\mathbb{R}$ are continuous but not uniformly continuous. Lipschitz continuity, a bound on secant slopes, is a convenient sufficient condition for uniform continuity, but not a necessary one, as $x^{1/3}$ and $\sqrt x$ on $[0, 1]$ show. Finally, limits at infinity extend the idea of a limit to long-run behaviour, can be tested with sequences going to infinity, and fail to exist for $\sin x$.

- Bounded: $\exists B\ \forall x \in S:\ \lvert f(x) \rvert \le B$. Continuous on $[a, b]$ implies bounded.
- Min–Max: $f$ continuous on $[a, b]$ implies $f(c) \le f(x) \le f(d)$ for some $c, d$ and all $x$. Existence only; points need not be unique.
- Bisection: $f(a) < 0 < f(b)$ forces a zero; $[a_n, b_n]$ has width $(b - a)/2^{n-1}$.
- IVT: every $y$ strictly between $f(a)$ and $f(b)$ equals $f(c)$ for some $c \in (a, b)$. Image: $f([a, b]) = [\min f, \max f]$.
- Uniformly continuous: $\forall \varepsilon\ \exists \delta\ \forall x, c:\ \lvert x - c \rvert < \delta \Rightarrow \lvert f(x) - f(c) \rvert < \varepsilon$. Negation: $\exists \varepsilon_0\ \forall \delta\ \exists x, c$ close with values at least $\varepsilon_0$ apart; equivalently, sequences with $\lvert x_n - c_n \rvert \to 0$ and $\lvert f(x_n) - f(c_n) \rvert \ge \varepsilon_0$.
- On $[a, b]$: continuous $\iff$ uniformly continuous. Off closed bounded intervals, not in general ($1/x$ on $(0, 1)$, $x^2$ on $\mathbb{R}$).
- Lipschitz: $\lvert f(x) - f(y) \rvert \le L \lvert x - y \rvert$. Lipschitz $\Rightarrow$ uniformly continuous ($\delta = \varepsilon / (L + 1)$) $\Rightarrow$ continuous; $\cos$, $\sin$ have $L = 1$; $x^{1/3}$ on $[0, 1]$ is uniformly continuous but not Lipschitz.
- $\lim_{x \to \infty} f(x) = L$: $\forall \varepsilon\ \exists M\ \forall x \ge M:\ \lvert f(x) - L \rvert < \varepsilon$; equivalent to $f(x_n) \to L$ for all $x_n \to \infty$. $\lim_{x \to \infty} \sin x$ does not exist.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 16, "The Min/Max Theorem and Bolzano's Intermediate Value Theorem" (lecture notes and video transcript): the opening remark that $f([a, b])$ is a closed interval; Definition 1 and Theorem 2 with its proof (Definition 8.1, Theorem 8.1); Definition 3 (Definition 8.2); Theorem 4 and Remark 5 with the proof of the maximum case (Theorem 8.2); Remark 6 with the two counterexamples (Section 8.3); Question 7; Theorem 8 and its bisection proof (Theorem 8.3; the written statement omits "continuous", which the lecturer adds in the video); Theorem 9, Remark 10 and the proof via $g = f - y$ and $g = y - f$ (Theorem 8.4); Theorem 11 (Theorem 8.5); the remark that the IVT fails without continuity; Theorem 12 (Worked example 8.5(a)). From the transcript: the "never lift the chalk" picture, the emphasis on necessity of hypotheses, the compact-set remark.
- Lecture 17, "Uniform Continuity and the Definition of the Derivative" (lecture notes, uniform continuity part, and video transcript): Recall 1, Example 2 (Worked example 8.7), Definition 3 and Remark 4 (Definition 8.3), Example 5 (Worked example 8.8(a)), Negation 6 and the proof that $1/x$ is not uniformly continuous (Negation 8.1, Theorem 8.8), Theorem 7 and its proof (Theorem 8.10). From the transcript: the party analogy, the scratch-work method for choosing $\delta$, the proof that $x^2$ is not uniformly continuous on $\mathbb{R}$ (Worked example 8.9), the remarks that uniform continuity implies continuity and is a relation between a function and its domain, and the compact-set remark.
- Assignment 9: Problem 1 (Lebl Exercise 3.3.11; Exercise 8.2(iii)), Problem 2 (Lebl Exercise 3.4.3; Exercise 8.14(a)), Problem 3 (Lebl Exercise 3.4.8; Exercise 8.16), Problem 4 (Definition 8.4, Theorem 8.11), Problem 5 (Worked examples 8.11 and 8.12), Problem 6 (Definition 8.5; 6(a) adapted as Exercise 8.17(a); 6(b) as Worked example 8.14).
- Final Assignment: Problem 1(ii) (the negation of uniform continuity, Negation 8.1) and Problem 2(a) (Exercise 8.2(i), (ii)).

Supplementary (assigned reading in Assignment 9): Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 3.3 "Min-max and intermediate value theorems" (Lemma 3.3.7 and Theorem 3.3.8, Example 3.3.9 on the bisection method, Proposition 3.3.10 on odd-degree polynomials (Theorem 8.6), Example 3.3.11 on $\sin(1/x)$, Exercises 3.3.10 and 3.3.11 (Exercises 8.7, 8.2)); Section 3.4 "Uniform continuity" (Theorem 3.4.4 and its triangle-inequality proof, Lemma 3.4.5 and Proposition 3.4.6 on continuous extension, Definition 3.4.7, Proposition 3.4.8, Examples 3.4.9 and 3.4.10, Exercises 3.4.1, 3.4.3, 3.4.4, 3.4.8 (Exercises 8.12, 8.14, 8.16)); Section 3.5 "Limits at infinity" (Definition 3.5.1, Proposition 3.5.2, Example 3.5.4 on $\sin(\pi x)$ versus $\sin(\pi n)$, Lemma 3.5.5 (Theorem 8.12)).

Author-supplied (beyond the course): the weather-station framing; Worked examples 8.1 to 8.4, 8.5(b), 8.6, 8.8(b), 8.10, 8.13 and the numbers in all worked examples; the factoring method for extrema without derivatives; the exact largest $\delta$ for $1/x$ and the interactive i8-2; the sequential test Theorem 8.9 as a stated theorem; the choice $\delta = \varepsilon/(L + 1)$ in Theorem 8.11 and the remark about $L = 0$; the inequalities $\lvert \sqrt x - \sqrt c \rvert \le \sqrt{\lvert x - c \rvert}$ and $\lvert x^{1/3} - c^{1/3} \rvert \le \lvert x - c \rvert^{1/3}$; the streamlined bound in Theorem 8.6; the antipodal-temperature, optimisation and Riemann-integral remarks; Exercises 8.1, 8.3 to 8.6, 8.7(b), 8.8, 8.9 to 8.11, 8.12(b), (c), 8.13(b), (c), 8.15, 8.17(b), 8.18; all solutions.
