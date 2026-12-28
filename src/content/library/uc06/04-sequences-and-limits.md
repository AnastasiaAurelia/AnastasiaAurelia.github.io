## 4.1 What "gets closer and closer" fails to say

Write down the numbers $0.9,\ 0.99,\ 0.999,\ 0.9999, \ldots$ and ask what they approach. Everybody says 1. Now ask *why*. The most common answer is "because they get closer and closer to 1". That is true, but it is also true that they get closer and closer to 2, and to 17, and to every number larger than 1: each new term is nearer to 2 than the one before. "Getting closer" cannot be what singles out 1. What singles out 1 is that the terms get *as close as you like* to 1 and stay there. The distance from the $n$-th term to 1 is $10^{-n}$, which eventually drops below any positive amount you name. The distance to 2 never drops below 1.

This chapter turns that observation into a definition sharp enough to prove theorems with. Lecture 6 of 18.100A ends with a two-sentence remark, "Analysis is the study of limits", and then introduces sequences; Lectures 7 and 8 develop the theory. Almost everything later in the course, including series, continuity, derivatives and integrals, is a limit of one kind or another, and nearly every proof about those objects comes back to the definition in Section 4.2. The calculus you may have met treats limits as something you *compute*. Real analysis treats them as something you *prove*, and the proof has a fixed logical shape that you will practise many times in this chapter.

Here is the plan. Sections 4.2 to 4.4 give the definition of convergence, show how to prove a sequence converges, and show how to prove it does not. Sections 4.5 to 4.7 prove the first general facts: limits are unique, convergent sequences are bounded, bounded monotone sequences converge, and subsequences inherit limits. Sections 4.8 to 4.10 build the tools that make limits computable without going back to the definition every time: the squeeze theorem, the order properties, and the limit laws. Sections 4.11 and 4.12 apply sequences to sets, describing closed sets, suprema and cluster points in the language of sequences. That last step is the first sign of a theme of the whole course: statements about "nearness" can be phrased either with intervals or with sequences, and switching between the two is a powerful technique.

### Sequences

> **Definition 4.1 (sequence of real numbers)**
>
> A **sequence** of real numbers is a function $x : \mathbb{N} \to \mathbb{R}$. We write $x_n$ instead of $x(n)$ and call it the $n$-th **term**. The sequence itself is written $\{x_n\}_{n=1}^{\infty}$, or $\{x_n\}$, or $x_1, x_2, x_3, \ldots$.

The definition is deliberately plain. A sequence is just a rule that assigns a real number to each natural number $1, 2, 3, \ldots$ (in this course $\mathbb{N}$ starts at 1). The rule can be a formula, such as $x_n = 1/n$; a recursion, such as $x_1 = 1$ and $x_{n+1} = \sqrt{x_n + 6}$; or a description in words, such as "the $n$-th prime". The subscript $n$ is called the **index**. Nothing about the letter matters: $\{x_n\}_{n=1}^\infty$ and $\{x_k\}_{k=1}^\infty$ are the same sequence.

The course stresses one point that is easy to miss: **a sequence is not a set**. The sequence $-1, 1, -1, 1, \ldots$, which is $\{(-1)^n\}_{n=1}^\infty$, is an infinite list in which order and repetition matter. The *set of its values*, $\{(-1)^n \mid n \in \mathbb{N}\}$, is $\{-1, 1\}$, a set with two elements. The curly-bracket notation is unfortunately the same, so read carefully: $\{x_n\}$ means the sequence, while $\{x_n \mid n \in \mathbb{N}\}$ means the set of values. Two sequences can have the same set of values and behave completely differently; $1, 0, 1, 0, \ldots$ and $1, 0, 0, 0, \ldots$ both have value set $\{0, 1\}$, but only the second settles down.

> **Definition 4.2 (bounded sequence)**
>
> A sequence $\{x_n\}$ is **bounded** if there is a number $B \ge 0$ such that $\lvert x_n \rvert \le B$ for all $n \in \mathbb{N}$.

For example, $x_n = 1/n$ is bounded with $B = 1$, since $0 < 1/n \le 1$. The sequence $x_n = n$ is not bounded: by the Archimedean property (Chapter 3), for every $B \ge 0$ there is a natural number $n > B$. The sequence $(-1)^n$ is bounded with $B = 1$. Notice that boundedness is a property of the *values*, so it does not care about order.

## 4.2 The definition of convergence

### The tolerance game

Picture a machine that cuts metal rods. You ask for rods of length exactly 1 metre, and the $n$-th rod the machine produces has length $x_n$. No machine is perfect, so a customer states a **tolerance**: "I will accept rods within 1 millimetre of 1 metre". The machine is good enough for this customer if, after some warm-up period, *every* rod it produces is within tolerance. A stricter customer may demand a tolerance of 1 micrometre; then the warm-up period may be much longer, but again from some point on every rod must be acceptable. We would say the machine "converges to 1 metre" if it can satisfy *every* customer, however strict, each with a warm-up period suited to their tolerance.

That is exactly the structure of the definition. The tolerance is called $\varepsilon$ (the Greek letter epsilon, traditionally used for a small positive number). The end of the warm-up period is an index, which the course calls $M$. "Within tolerance" means $\lvert x_n - x \rvert < \varepsilon$: the distance between $x_n$ and the target $x$ is less than $\varepsilon$.

> **Definition 4.3 (convergence of a sequence)**
>
> A sequence $\{x_n\}$ **converges** to $x \in \mathbb{R}$ if for every $\varepsilon > 0$ there exists $M \in \mathbb{N}$ such that for all $n \ge M$,
>
> $\displaystyle \lvert x_n - x \rvert < \varepsilon .$
>
> The number $x$ is called the **limit** of the sequence. We write $\lim_{n \to \infty} x_n = x$ or $x_n \to x$. A sequence that converges to some real number is **convergent**; otherwise it is **divergent**.

Read the definition slowly, one quantifier at a time, because the order of the quantifiers carries the meaning.

- "for every $\varepsilon > 0$": the challenger picks a tolerance, as small as they like. You do not choose $\varepsilon$; you must cope with all of them.
- "there exists $M \in \mathbb{N}$": you respond with an index. Your $M$ is allowed to depend on $\varepsilon$, and usually it must: smaller tolerances need later starting points.
- "such that for all $n \ge M$": not just one term, and not most terms, but *every* term from index $M$ onwards.
- "$\lvert x_n - x \rvert < \varepsilon$": each of those terms lies in the open interval $(x - \varepsilon, x + \varepsilon)$, since $\lvert x_n - x \rvert < \varepsilon$ is the same as $x - \varepsilon < x_n < x + \varepsilon$ (Chapter 3).

In the lecturer's summary, the definition says that "given any little bit of tolerance, as long as I go far enough out in the sequence, the entries are getting within that tolerance to $x$" (Lecture 7, video).

The analogy with the rod machine is useful but it breaks down in one place. A real customer cannot ask for a tolerance smaller than an atom, and a real machine eventually wears out. The definition has no such limits: $\varepsilon$ ranges over *all* positive real numbers, and the condition must hold for *all* $n \ge M$, forever. Convergence is a statement about infinitely many tolerances and infinitely many terms, and that is why it cannot be checked by computing terms. Computing terms can suggest a limit; only a proof can establish one.

### What the definition looks like

Plot the terms as points $(n, x_n)$, with the index $n$ on the horizontal axis. The condition $x - \varepsilon < x_n < x + \varepsilon$ says the point lies inside a horizontal band of half-width $\varepsilon$ around the line at height $x$. Convergence says: for every band, however thin, the points eventually enter the band and never leave it. A few early points may lie outside, and that is fine; there are only finitely many of them before index $M$.

> **Worked example 4.1: a sequence that jumps from side to side**
>
> Let $x_n = 1 + \dfrac{(-1)^n}{n}$. The first terms are $x_1 = 0$, $x_2 = 1.5$, $x_3 \approx 0.6667$, $x_4 = 1.25$, $x_5 = 0.8$, $x_6 \approx 1.1667$, $x_7 \approx 0.8571$, $x_8 = 1.125$. They land alternately below and above 1, so the sequence never moves steadily towards 1, yet the claim is $x_n \to 1$.
>
> The distance to the proposed limit is $\lvert x_n - 1 \rvert = \lvert (-1)^n / n \rvert = 1/n$.
>
> Take the tolerance $\varepsilon = 0.15$. We need $1/n < 0.15$, that is $n > 1/0.15 \approx 6.67$. So $M = 7$ works: for $n \ge 7$, $\lvert x_n - 1 \rvert = 1/n \le 1/7 \approx 0.1429 < 0.15$. And $M = 6$ does not, because $\lvert x_6 - 1 \rvert = 1/6 \approx 0.1667$.
>
> Take $\varepsilon = 0.01$. We need $n > 100$, so $M = 101$ works.
>
> For a general $\varepsilon > 0$: by the Archimedean property choose $M \in \mathbb{N}$ with $M > 1/\varepsilon$. Then for every $n \ge M$, $\lvert x_n - 1 \rvert = 1/n \le 1/M < \varepsilon$. This proves $x_n \to 1$.

The figure below draws this example. The dashed lines are the band $1 \pm 0.15$. The points with $n \le 6$ include some outside the band (at $n = 1, 2, 3, 4, 5, 6$ the distances are $1, 0.5, 0.333, 0.25, 0.2, 0.167$); from $n = 7$ on, every point is inside. Notice that the points alternate sides of the line: convergence does not require monotone behaviour, only that the distances eventually stay below $\varepsilon$.

<!-- visual:f4-1 -->

The general argument in Worked example 4.1 is the template for most convergence proofs. It has three moves: *let* $\varepsilon > 0$ be arbitrary; *choose* $M$, with a stated reason why such an $M$ exists; *verify* that every $n \ge M$ satisfies the inequality. The choice of $M$ is where the thinking happens, and it is done in scratch work before the proof is written. Section 4.3 is about that scratch work.

Before that, try the definition yourself. The interactive lets you pick a sequence and a tolerance and shows the band, the first index $M$ from which every term stays in the band, and the terms that violate it.

<!-- visual:i4-1 -->

Things to try: shrink $\varepsilon$ for $x_n = 1 + (-1)^n/n$ and watch $M$ grow roughly like $1/\varepsilon$. Then choose $x_n = (-1)^n$ with proposed limit 0 and see that for $\varepsilon \le 1$ no $M$ exists: the readout says so instead of inventing a number.

### Two first examples, and two fine points

The simplest convergent sequence is constant. If $x_n = c$ for all $n$, then $\lvert x_n - c \rvert = 0 < \varepsilon$ for every $n$, so $M = 1$ works for every $\varepsilon$, and $x_n \to c$. The most important convergent sequence is $1/n \to 0$, proved exactly as in Worked example 4.1: given $\varepsilon > 0$ choose $M > 1/\varepsilon$; then $\lvert 1/n - 0 \rvert = 1/n \le 1/M < \varepsilon$ for $n \ge M$. The existence of such an $M$ is the Archimedean property of $\mathbb{R}$, which is ultimately the least upper bound property. Recitation 3 shows an ordered set of polynomials in which the Archimedean property fails, because $x$ counts as larger than every multiple of $1$. *Beyond the course:* in the ordered field of fractions of such polynomials, $1/x$ is a positive element smaller than every $1/n$, so there $1/n$ does not converge to 0. Even this simplest limit rests on the completeness axiom of Chapter 2.

Two fine points about the wording.

First, the strict inequality $< \varepsilon$ could be replaced by $\le \varepsilon$ without changing which sequences converge. If $\lvert x_n - x \rvert \le \varepsilon$ holds eventually for every $\varepsilon > 0$, apply it with $\varepsilon/2$ in place of $\varepsilon$ to get $\lvert x_n - x \rvert \le \varepsilon/2 < \varepsilon$. The same trick shows that "$< 5\varepsilon$" or "$< C\varepsilon$" for a fixed constant $C > 0$ is equivalent too. This is why proofs sometimes end with "$< 2\varepsilon$" and still count: they could have started with $\varepsilon/2$.

Second, "for all $n \ge M$" could be replaced by "for all $n > M$". Any $M$ that works for one version gives $M$ or $M + 1$ for the other. Different books use different conventions; Recitation materials of the course sometimes write $n > N$, and that is the same definition.

What *cannot* be changed is the order of "for every $\varepsilon$" and "there exists $M$". The statement "there exists $M$ such that for every $\varepsilon > 0$ and all $n \ge M$, $\lvert x_n - x \rvert < \varepsilon$" demands one $M$ that works for all tolerances at once. Then $\lvert x_n - x \rvert$ would be smaller than every positive number for $n \ge M$, so $x_n = x$ for all $n \ge M$ (by Theorem 4.2 below). That describes sequences that are *eventually constant*, a much smaller class. The sequence $1/n$ converges but is not eventually constant.

## 4.3 Proving convergence: replace by something bigger

### The idea

To prove $x_n \to x$ from the definition, you must find, for each $\varepsilon > 0$, an $M$ with $\lvert x_n - x \rvert < \varepsilon$ for all $n \ge M$. In a calculus course you might try to *solve* the inequality $\lvert x_n - x \rvert < \varepsilon$ for $n$. That works for $1/n$ but is hopeless for something like $1/(n^2 + 30n + 1)$, which leads to a quadratic inequality, or for anything with $\sin n$ in it.

Lecture 7 makes the key point: in analysis you do not have to solve the inequality. You only need *some* $M$ that works, not the best one. So you may replace the quantity $\lvert x_n - x \rvert$ by something **bigger but simpler**, and make the simpler thing smaller than $\varepsilon$. If

$$
\lvert x_n - x \rvert \le b_n \quad\text{for all } n \ge M_0,
$$

and $b_n < \varepsilon$ for all $n \ge M_1$, then $\lvert x_n - x \rvert < \varepsilon$ for all $n \ge \max\{M_0, M_1\}$. Typically $b_n$ is a constant over $n$, such as $21/n$, and then the Archimedean property supplies $M_1$.

The lecture's example is $\lim_{n\to\infty} \frac{1}{n^2 + 30n + 1} = 0$. The scratch work runs as follows. Enlarging a fraction with positive numerator means *shrinking* its denominator. Drop the $+1$: $\frac{1}{n^2 + 30n + 1} \le \frac{1}{n^2 + 30n}$. Drop the $n^2$: $\le \frac{1}{30n}$. And $\frac{1}{30n} \le \frac1n$. So it suffices to make $1/n < \varepsilon$, which happens for $n \ge M$ as soon as $1/M < \varepsilon$. In the written proof the scratch work disappears and the choice "choose $M$ with $M > 1/\varepsilon$" appears first, which, as the lecturer warns, makes it look as if $M$ was pulled out of nowhere. It was not; it came from the chain of inequalities.

### The rules for enlarging fractions

All of the bounding in this section rests on a few legal moves for positive quantities. For $a \ge 0$ and $0 < c \le d$:

$$
\frac{a}{d} \le \frac{a}{c}, \qquad\text{and if } 0 \le a \le b \text{ then } \frac{a}{c} \le \frac{b}{c} .
$$

So to bound a positive fraction from above, *increase the numerator* or *decrease the denominator* (keeping it positive). The second condition matters: if the denominator could become zero or negative, the inequality reverses or the expression is undefined. That is why denominators with negative terms need extra care (Worked example 4.3).

### Rational expressions: the general technique

Many course exercises (Assignment 3, Problem 6; Midterm, Problem 3(a)) ask for limits of rational expressions in $n$. The technique has four steps.

1. Guess the limit $x$ (for a ratio of two polynomials of the same degree, it is the ratio of the leading coefficients).
2. Compute $x_n - x$ as a single fraction and simplify. The leading terms cancel, so the numerator has lower degree than the denominator.
3. Bound the absolute value from above by $C/n$ for some constant $C$: increase the numerator by replacing every lower power of $n$ by the highest power present (using $1 \le n \le n^2 \le \ldots$), and decrease the denominator by dropping positive terms, or, if there are negative terms, by showing the denominator is at least a fixed fraction of its leading term for large $n$.
4. Write the proof: let $\varepsilon > 0$, choose $M$ larger than $C/\varepsilon$ (and larger than any threshold from step 3), verify.

> **Worked example 4.2: a ratio of quadratics**
>
> Claim: $\displaystyle \lim_{n\to\infty} \frac{4n^2 - 1}{n^2 + 3n + 2} = 4$.
>
> *Scratch work.* Subtract the proposed limit and combine:
>
> $\displaystyle \frac{4n^2 - 1}{n^2 + 3n + 2} - 4 = \frac{4n^2 - 1 - 4(n^2 + 3n + 2)}{n^2 + 3n + 2} = \frac{4n^2 - 1 - 4n^2 - 12n - 8}{n^2 + 3n + 2} = \frac{-(12n + 9)}{n^2 + 3n + 2} .$
>
> The $4n^2$ terms cancelled, as they should. Taking absolute values (numerator and denominator are positive for $n \ge 1$):
>
> $\displaystyle \left\lvert \frac{4n^2 - 1}{n^2 + 3n + 2} - 4 \right\rvert = \frac{12n + 9}{n^2 + 3n + 2} \le \frac{12n + 9n}{n^2} = \frac{21}{n} .$
>
> In the numerator we used $9 \le 9n$ (since $n \ge 1$); in the denominator we dropped $3n + 2 > 0$. So it suffices to make $21/n < \varepsilon$.
>
> *Proof.* Let $\varepsilon > 0$. By the Archimedean property choose $M \in \mathbb{N}$ with $M > 21/\varepsilon$. Then for all $n \ge M$,
>
> $\displaystyle \left\lvert \frac{4n^2 - 1}{n^2 + 3n + 2} - 4 \right\rvert = \frac{12n + 9}{n^2 + 3n + 2} \le \frac{21}{n} \le \frac{21}{M} < \varepsilon . \qquad \blacksquare$
>
> *Sanity check.* For $\varepsilon = 0.01$ the proof uses $M = 2101$. At $n = 2101$ the actual distance is $\frac{12 \cdot 2101 + 9}{2101^2 + 3 \cdot 2101 + 2} = \frac{25221}{4420506} \approx 0.00571$, comfortably below $0.01$. Solving the quadratic inequality exactly shows the smallest index that works is $1198$. Our $M$ is wasteful by a factor of about 2, and that costs nothing: the definition asks for *an* $M$, not the best one.

> **Worked example 4.3: a denominator with a negative term**
>
> Claim: $\displaystyle \lim_{n\to\infty} \frac{n + 1}{n^2 - 5} = 0$.
>
> The denominator is negative for $n = 1, 2$ (the terms are $-0.5$ and $-3$), so we cannot simply drop $-5$: removing a negative term makes the denominator *bigger*, which makes the fraction *smaller*, the wrong direction. Instead we show the denominator is at least half its leading term once $n$ is large:
>
> $\displaystyle n^2 - 5 \ge \frac{n^2}{2} \iff \frac{n^2}{2} \ge 5 \iff n^2 \ge 10 ,$
>
> which holds for all $n \ge 4$. For such $n$ the denominator is positive, and with $n + 1 \le 2n$,
>
> $\displaystyle \left\lvert \frac{n+1}{n^2 - 5} - 0 \right\rvert = \frac{n + 1}{n^2 - 5} \le \frac{2n}{n^2/2} = \frac{4}{n} .$
>
> *Proof.* Let $\varepsilon > 0$. Choose $M \in \mathbb{N}$ with $M \ge 4$ and $M > 4/\varepsilon$. For $n \ge M$ we have $n \ge 4$, so the estimate above applies and $\lvert x_n \rvert \le 4/n \le 4/M < \varepsilon$. $\blacksquare$
>
> *Sanity check.* For $\varepsilon = 0.05$ the proof gives $M = 81$; at $n = 81$ the term is $82/6556 \approx 0.0125$. The smallest index from which all terms are below $0.05$ in absolute value is $22$ ($x_{21} = 22/436 \approx 0.0505$, $x_{22} = 23/479 \approx 0.0480$).

The threshold "$M \ge 4$" in Worked example 4.3 is typical. Early terms of a sequence can be wild; the definition of convergence never looks at them, so a proof may ignore any finite number of terms by taking $M$ large enough. Lebl makes this precise with the notion of a **tail**: the $K$-tail of $\{x_n\}$ is the sequence $x_{K+1}, x_{K+2}, \ldots$, and a sequence converges if and only if some (equivalently, every) tail converges, with the same limit (Lebl, Proposition 2.1.15). You will prove a version in Section 4.7.

## 4.4 Disproving convergence: the negation

### Negating a definition

The lecturer's advice for any new definition: find examples, and *negate it*. To show that a sequence does **not** converge to $x$, we need the logical negation of Definition 4.3. Negation swaps quantifiers, "for every" becomes "there exists" and "there exists" becomes "for every", and the final inequality is reversed.

$$
\begin{aligned}
x_n \to x: &\quad \forall \varepsilon > 0\ \ \exists M \in \mathbb{N}\ \ \forall n \ge M: \ \lvert x_n - x \rvert < \varepsilon ,\\
x_n \not\to x: &\quad \exists \varepsilon_0 > 0\ \ \forall M \in \mathbb{N}\ \ \exists n \ge M: \ \lvert x_n - x \rvert \ge \varepsilon_0 .
\end{aligned}
$$

(Here $\forall$ means "for all" and $\exists$ means "there exists".) In words: there is a "bad" tolerance $\varepsilon_0$ such that, however far out you go, some later term is at least $\varepsilon_0$ away from $x$. Infinitely many terms escape the band of half-width $\varepsilon_0$; they never settle inside it.

A sequence is **divergent** if it converges to no real number. So proving divergence means proving $x_n \not\to x$ *for every* $x \in \mathbb{R}$:

$$
\forall x \in \mathbb{R}\ \ \exists \varepsilon_0 > 0\ \ \forall M \in \mathbb{N}\ \ \exists n \ge M: \ \lvert x_n - x \rvert \ge \varepsilon_0 .
$$

The course writes "the sequence **DNC**" for "does not converge" (Lecture 7 notes, Notation 12; the lecturer adds that it is not the Democratic National Committee).

### The model example: $(-1)^n$

> **Theorem 4.1 (the sequence $(-1)^n$ diverges)**
>
> The sequence $x_n = (-1)^n$ does not converge.

*The idea.* The terms alternate between $-1$ and $1$, which are 2 apart. No point $x$ can be within distance 1 of both $-1$ and $1$, since then $2 = \lvert 1 - (-1) \rvert$ would be less than $1 + 1$. So $\varepsilon_0 = 1$ should be a bad tolerance for every candidate $x$.

**Proof.** Let $x \in \mathbb{R}$. Take $\varepsilon_0 = 1$. Let $M \in \mathbb{N}$. The terms $x_M$ and $x_{M+1}$ are $1$ and $-1$ in some order, so by the triangle inequality (add and subtract $x$),

$$
2 = \lvert (-1)^M - (-1)^{M+1} \rvert \le \lvert (-1)^M - x \rvert + \lvert x - (-1)^{M+1} \rvert .
$$

If both terms on the right were less than 1, their sum would be less than 2, giving $2 < 2$. So at least one of them is at least 1. Take $n = M$ if $\lvert (-1)^M - x \rvert \ge 1$, and $n = M + 1$ otherwise. In either case $n \ge M$ and $\lvert x_n - x \rvert \ge 1 = \varepsilon_0$. So $(-1)^n \not\to x$. As $x$ was arbitrary, the sequence diverges. $\blacksquare$

The Lecture 7 notes use $\varepsilon_0 = \tfrac12$ and the video uses $\varepsilon_0 = 1$; both work, and so does any $\varepsilon_0 \le 1$. For $\varepsilon_0 > 1$ the argument fails: with $x = 0$, every term is at distance exactly 1, which is less than $\varepsilon_0$. A bad tolerance must be *small enough* to expose the misbehaviour.

Notice that $(-1)^n$ is bounded. So bounded sequences need not converge. Section 4.5 proves the reverse implication: convergent sequences must be bounded.

> **Worked example 4.4: divergence with shrinking perturbations**
>
> Let $x_n = (-1)^n \left(1 + \dfrac1n\right)$: the terms are $-2,\ 1.5,\ -1.3333,\ 1.25,\ -1.2,\ \ldots$. They approach $-1$ and $1$ alternately, so we expect divergence.
>
> Let $x \in \mathbb{R}$, take $\varepsilon_0 = 1$, and let $M \in \mathbb{N}$. Consecutive terms have opposite signs, and their sizes are $1 + 1/M$ and $1 + 1/(M+1)$, so
>
> $\displaystyle \lvert x_M - x_{M+1} \rvert = \left(1 + \frac1M\right) + \left(1 + \frac1{M+1}\right) > 2 .$
>
> By the triangle inequality, $2 < \lvert x_M - x \rvert + \lvert x - x_{M+1} \rvert$, so one of the two distances exceeds 1. Choose $n = M$ or $n = M + 1$ accordingly; then $n \ge M$ and $\lvert x_n - x \rvert > 1 \ge \varepsilon_0$. Hence $x_n \not\to x$ for every $x$, and $\{x_n\}$ diverges.
>
> For instance, with candidate $x = 1$ and $M = 10$: $x_{10} = 1.1$ is close to 1, but $x_{11} = -12/11 \approx -1.0909$ has $\lvert x_{11} - 1 \rvert \approx 2.0909 \ge 1$, so $n = 11$ is a witness.

The figure shows the picture behind both proofs: whatever band of half-width $\varepsilon_0 = 1$ you centre at a candidate $x$, it cannot hold the terms near $1$ and the terms near $-1$ at once, and both kinds of terms keep appearing beyond every $M$.

<!-- visual:f4-2 -->

The interactive turns the negation into a game. You play the defender: choose a candidate limit $x$ and a tolerance. The machine plays the challenger: for each $M$ it searches for a witness $n \ge M$ outside the band. For a divergent sequence and a small enough tolerance it always finds one; for a convergent sequence and the right $x$, it eventually cannot.

<!-- visual:i4-2 -->

### Unbounded sequences

The sequence $x_n = n$ diverges for a different reason: it runs off to infinity. One could prove this directly from the negation (given $x$, take $\varepsilon_0 = 1$; for any $M$, the index $n = \max\{M, \lceil \lvert x \rvert \rceil + 1\}$ satisfies $n - x \ge 1$). It is quicker to use Theorem 4.4 below: every convergent sequence is bounded, and $\{n\}$ is not.

## 4.5 Two first theorems: limits are unique, convergent sequences are bounded

### A number smaller than every tolerance is zero

The phrase "the limit" in Definition 4.3 quietly assumes that a sequence cannot converge to two different numbers. That needs proof. The proof uses a small fact that appears again and again in analysis: to show two numbers are equal, show that their distance is smaller than every positive number.

> **Theorem 4.2**
>
> Let $x, y \in \mathbb{R}$. If $\lvert x - y \rvert < \varepsilon$ for every $\varepsilon > 0$, then $x = y$.

**Proof.** Suppose instead that $x \neq y$. Then $\lvert x - y \rvert > 0$, so $\varepsilon = \lvert x - y \rvert / 2$ is a legitimate positive tolerance. The hypothesis gives $\lvert x - y \rvert < \lvert x - y \rvert / 2$. Subtracting $\lvert x - y \rvert / 2$ from both sides gives $\lvert x - y \rvert / 2 < 0$, which is impossible for an absolute value. So $x = y$. $\blacksquare$

The same proof shows a little more: if $\lvert a \rvert \le \varepsilon$ for every $\varepsilon > 0$, then $a = 0$; and if $a < b + \varepsilon$ for every $\varepsilon > 0$, then $a \le b$. In each case, assume the opposite and choose $\varepsilon$ equal to half the gap.

### Uniqueness of limits

> **Theorem 4.3 (limits are unique)**
>
> If a sequence $\{x_n\}$ converges to $x$ and also converges to $y$, then $x = y$.

*The idea.* Far out in the sequence, the terms are close to $x$ and also close to $y$. Then $x$ and $y$ are close to each other, through any such term. Since "close" can mean "within any tolerance", $x = y$ by Theorem 4.2.

**Proof.** Let $\varepsilon > 0$. Since $x_n \to x$, there is $M_1 \in \mathbb{N}$ with $\lvert x_n - x \rvert < \varepsilon/2$ for all $n \ge M_1$. Since $x_n \to y$, there is $M_2 \in \mathbb{N}$ with $\lvert x_n - y \rvert < \varepsilon/2$ for all $n \ge M_2$. Let $n = \max\{M_1, M_2\}$; then both inequalities hold for this $n$, and the triangle inequality gives

$$
\lvert x - y \rvert = \lvert (x - x_n) + (x_n - y) \rvert \le \lvert x - x_n \rvert + \lvert x_n - y \rvert < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon .
$$

As $\varepsilon > 0$ was arbitrary, Theorem 4.2 gives $x = y$. $\blacksquare$

Two habits from this proof will recur constantly. The **$\varepsilon/2$ trick**: when two estimates are added at the end, ask each for half the tolerance at the start. The **max trick**: when two conditions hold from two different indices onward, both hold from the larger index onward. Notice also *why* we needed a common $n$: a term close to $x$ and a different term close to $y$ would tell us nothing about the distance between $x$ and $y$.

This is the theorem that justifies writing $\lim_{n\to\infty} x_n = x$ with an equals sign. Without uniqueness the notation would be ambiguous.

### Convergent sequences are bounded

> **Theorem 4.4 (convergent sequences are bounded)**
>
> If $\{x_n\}$ converges, then $\{x_n\}$ is bounded.

*The idea.* Apply the definition with one fixed tolerance, $\varepsilon = 1$. From some index $M$ on, every term lies in $(x - 1, x + 1)$, so its absolute value is less than $\lvert x \rvert + 1$. Before index $M$ there are only finitely many terms, $x_1, \ldots, x_{M-1}$, and a finite list of numbers has a largest absolute value. Take the larger of the two bounds.

**Proof.** Suppose $x_n \to x$. Applying the definition with $\varepsilon = 1$, there is $M \in \mathbb{N}$ such that $\lvert x_n - x \rvert < 1$ for all $n \ge M$. Define

$$
B = \max\{\lvert x_1 \rvert, \lvert x_2 \rvert, \ldots, \lvert x_{M-1} \rvert, \lvert x \rvert + 1\} .
$$

This is the maximum of finitely many numbers, so it exists (if $M = 1$ the list is just $\lvert x \rvert + 1$). If $n < M$, then $\lvert x_n \rvert$ is in the list, so $\lvert x_n \rvert \le B$. If $n \ge M$, then by the triangle inequality

$$
\lvert x_n \rvert = \lvert (x_n - x) + x \rvert \le \lvert x_n - x \rvert + \lvert x \rvert < 1 + \lvert x \rvert \le B .
$$

So $\lvert x_n \rvert \le B$ for every $n$. $\blacksquare$

> **Worked example 4.5: computing the bound of Theorem 4.4**
>
> Let $x_n = \dfrac{10}{n} - 1$, so $x_n \to -1$ (since $\lvert x_n + 1 \rvert = 10/n$, and $10/n \to 0$ by the argument for $1/n$ with $M > 10/\varepsilon$).
>
> With $\varepsilon = 1$ we need $10/n < 1$, that is $n > 10$, so $M = 11$. The finitely many early terms are $x_1 = 9$, $x_2 = 4$, $x_3 = 7/3 \approx 2.333$, $x_4 = 1.5$, $x_5 = 1$, $x_6 = 2/3$, $x_7 = 3/7$, $x_8 = 0.25$, $x_9 = 1/9$, $x_{10} = 0$, all nonnegative, and $\lvert x \rvert + 1 = \lvert -1 \rvert + 1 = 2$. So
>
> $\displaystyle B = \max\{9, 4, 2.333, 1.5, 1, 0.667, 0.429, 0.25, 0.111, 0, 2\} = 9 .$
>
> Check: for $n \ge 11$, $x_n = 10/n - 1$ lies in $(-1, -1/11]$, so $\lvert x_n \rvert < 1 \le 9$. Here the proof's $B$ happens to be the best possible bound, because $\lvert x_1 \rvert = 9$ is attained. In general the bound from the proof is valid but need not be the smallest.

### Converses and contrapositives

Lecture 7 uses Theorem 4.4 to model a habit of mind. Whenever you meet a one-way theorem "if P then Q", ask whether the **converse**, "if Q then P", also holds. Here the converse would say every bounded sequence converges, and it is false: $(-1)^n$ is bounded (take $B = 1$) and divergent (Theorem 4.1).

The **contrapositive**, "if not Q then not P", is always logically equivalent to the original. For Theorem 4.4 it reads: *an unbounded sequence diverges*. This is the quickest way to see that $x_n = n$, $x_n = n^2/(n+1)$ or $x_n = 2^n$ diverge: each is unbounded. To show $\{x_n\}$ is unbounded, negate Definition 4.2: for every $B \ge 0$ there is an $n$ with $\lvert x_n \rvert > B$.

## 4.6 Monotone sequences

### Bounded is not enough, unless the sequence moves in one direction

The sequence $(-1)^n$ is bounded but keeps changing its mind. What if a sequence never changes direction?

> **Definition 4.4 (monotone sequence)**
>
> A sequence $\{x_n\}$ is **monotone increasing** if $x_n \le x_{n+1}$ for all $n \in \mathbb{N}$, and **monotone decreasing** if $x_n \ge x_{n+1}$ for all $n \in \mathbb{N}$. It is **monotone** (or monotonic) if it is one of the two.

The inequalities are non-strict, so a constant sequence is both increasing and decreasing. Examples from the Lecture 7 notes: $1/n$ is monotone decreasing, $-1/n$ is monotone increasing, and $(-1)^n$ is neither.

Imagine a climber who never goes down, below a ceiling she can never pass. She does not have to reach the ceiling, but she cannot keep making large upward steps forever, because a finite room above her is all she has. She must settle at some height, and that height is the lowest ceiling: the supremum of her positions. The analogy breaks down in one important respect: in the rational numbers the "lowest ceiling" can fail to exist (Chapter 2), and then the climber has nowhere to settle. The theorem below is true in $\mathbb{R}$ precisely because of the least upper bound property.

> **Theorem 4.5 (monotone convergence theorem, increasing case)**
>
> Let $\{x_n\}$ be monotone increasing. Then $\{x_n\}$ converges if and only if it is bounded. In that case
>
> $\displaystyle \lim_{n\to\infty} x_n = \sup\{x_n \mid n \in \mathbb{N}\} .$

**Proof.** If $\{x_n\}$ converges, it is bounded by Theorem 4.4; this direction does not need monotonicity.

Conversely, suppose $\{x_n\}$ is bounded. Then the set $\{x_n \mid n \in \mathbb{N}\}$ is nonempty and bounded above, so by the least upper bound property its supremum $x = \sup\{x_n \mid n \in \mathbb{N}\}$ exists in $\mathbb{R}$. We prove $x_n \to x$.

Let $\varepsilon > 0$. Because $x - \varepsilon < x$, the number $x - \varepsilon$ is not an upper bound of the set (the supremum is the *least* upper bound). So some term exceeds it: there is $M \in \mathbb{N}$ with $x - \varepsilon < x_M$. Now let $n \ge M$. Monotonicity gives $x_M \le x_n$ (apply $x_k \le x_{k+1}$ for $k = M, M+1, \ldots, n-1$), and $x$ is an upper bound, so $x_n \le x$. Altogether

$$
x - \varepsilon < x_M \le x_n \le x < x + \varepsilon ,
$$

which says $\lvert x_n - x \rvert < \varepsilon$. So $x_n \to x$. $\blacksquare$

> **Theorem 4.6 (monotone convergence theorem, decreasing case)**
>
> Let $\{x_n\}$ be monotone decreasing. Then $\{x_n\}$ converges if and only if it is bounded, and in that case $\lim_{n\to\infty} x_n = \inf\{x_n \mid n \in \mathbb{N}\}$.

**Proof.** Apply Theorem 4.5 to $y_n = -x_n$, which is monotone increasing, and bounded exactly when $\{x_n\}$ is. If $\{x_n\}$ is bounded, $y_n \to \sup\{-x_n\} = -\inf\{x_n\}$ (Chapter 2, Theorem 2.7 and its proof by reflection). Then $\lvert x_n - \inf\{x_n\} \rvert = \lvert y_n - \sup\{y_n\} \rvert$, so $x_n \to \inf\{x_n\}$. $\blacksquare$

The value of the monotone convergence theorem is that it proves convergence **without knowing the limit in advance**. Every proof in Sections 4.2 to 4.4 started from a guessed limit. Here the limit is produced by the least upper bound property.

> **Worked example 4.6: the sum of reciprocal squares**
>
> Let $s_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k^2} = 1 + \frac14 + \frac19 + \cdots + \frac{1}{n^2}$.
>
> *Monotone.* $s_{n+1} - s_n = \frac{1}{(n+1)^2} > 0$, so $\{s_n\}$ is increasing.
>
> *Bounded.* For $k \ge 2$, $k^2 > k(k-1)$, so
>
> $\displaystyle \frac{1}{k^2} < \frac{1}{k(k-1)} = \frac{1}{k-1} - \frac{1}{k} .$
>
> (Check the identity: $\frac{1}{k-1} - \frac1k = \frac{k - (k-1)}{k(k-1)} = \frac{1}{k(k-1)}$.) Summing from $k = 2$ to $n$, the right side telescopes: every middle term cancels, leaving $1 - \frac1n$. So for $n \ge 2$,
>
> $\displaystyle s_n = 1 + \sum_{k=2}^{n} \frac{1}{k^2} < 1 + \left(1 - \frac1n\right) = 2 - \frac1n < 2 ,$
>
> and $s_1 = 1 < 2$. Since $s_n > 0$, the sequence is bounded by $B = 2$.
>
> By Theorem 4.5, $\{s_n\}$ converges, and its limit is $\sup\{s_n\} \le 2$.
>
> *Numbers.* $s_1 = 1$, $s_2 = 1.25$, $s_3 \approx 1.3611$, $s_4 \approx 1.4236$, $s_{10} \approx 1.5498$, $s_{100} \approx 1.6350$. *Beyond the course:* the limit is $\pi^2/6 \approx 1.6449$, a famous result of Euler (the Basel problem). The monotone convergence theorem cannot tell us this value; it only guarantees that a limit exists.

The figure plots $s_n$ for $n = 1$ to 40 with the bound $2 - 1/n$ and the horizontal line at the supremum. The points climb, never decrease, and crowd up under the supremum line. The gap between them and the line shrinks but the points never touch it; the supremum is not attained, which is typical.

<!-- visual:f4-3 -->

> **Warning: check boundedness before computing a limit**
>
> A tempting shortcut for a recursive sequence is to "let $n \to \infty$ on both sides" and solve for the limit. Lebl gives a cautionary example (Example 2.2.9): $x_1 = 1$, $x_{n+1} = x_n^2 + x_n$. If the limit $L$ existed, it would satisfy $L = L^2 + L$, so $L = 0$. But $x_{n+1} - x_n = x_n^2 \ge 1$ (by induction all $x_n \ge 1$), so $x_n \ge n$: the sequence is unbounded and diverges. The equation for $L$ is only valid *after* convergence has been proved, for example by the monotone convergence theorem. Worked example 4.13 shows the right order of steps.

### Geometric sequences

Lecture 7 (video) and Lecture 8 (notes) apply the monotone convergence theorem to the most important sequence after $1/n$.

> **Theorem 4.7 (geometric sequences)**
>
> If $0 < c < 1$, then $\lim_{n\to\infty} c^n = 0$. If $c > 1$, then $\{c^n\}$ is unbounded, and hence divergent.

**Proof for $c > 1$.** We must show: for every $B \ge 0$ there is $n$ with $c^n > B$. Scratch work: by Bernoulli's inequality (Chapter 1, Worked example 1.8), $(1 + h)^n \ge 1 + nh$ for $h \ge -1$. With $h = c - 1 > 0$,

$$
c^n = (1 + (c - 1))^n \ge 1 + n(c - 1) > n(c - 1) .
$$

So it suffices that $n(c-1) > B$. Now the proof: let $B \ge 0$, and by the Archimedean property choose $n \in \mathbb{N}$ with $n > B/(c - 1)$. Then $c^n > n(c - 1) > B$. $\blacksquare$

**Proof for $0 < c < 1$.** *Step 1: monotone and bounded.* We claim $0 < c^{n+1} < c^n$ for all $n$, by induction. For $n = 1$, multiply $0 < c < 1$ by $c > 0$ to get $0 < c^2 < c$. If $0 < c^{m+1} < c^m$, multiplying by $c > 0$ (which preserves strict inequalities) gives $0 < c^{m+2} < c^{m+1}$. So $\{c^n\}$ is decreasing, and $0 < c^n \le c < 1$, so it is bounded. By Theorem 4.6 it converges; call the limit $L$.

*Step 2: $L = 0$.* We show $\lvert L \rvert < \varepsilon$ for every $\varepsilon > 0$, which gives $L = 0$ by Theorem 4.2. Let $\varepsilon > 0$. Since $c^n \to L$, there is $M$ with $\lvert c^n - L \rvert < (1 - c)\varepsilon/2$ for all $n \ge M$. The key observation is that $c^{M+1} = c \cdot c^M$: the sequence "reproduces itself" under multiplication by $c$. Add and subtract $c^{M+1}$:

$$
\begin{aligned}
(1 - c)\lvert L \rvert = \lvert L - cL \rvert &= \lvert (L - c^{M+1}) + (c^{M+1} - cL) \rvert \\
&\le \lvert L - c^{M+1} \rvert + c\,\lvert c^M - L \rvert \\
&< (1 - c)\frac{\varepsilon}{2} + c(1 - c)\frac{\varepsilon}{2} < (1 - c)\varepsilon .
\end{aligned}
$$

The last step used $c < 1$. Dividing by $1 - c > 0$ gives $\lvert L \rvert < \varepsilon$. $\blacksquare$

The lecturer explains the odd-looking tolerance $(1 - c)\varepsilon/2$: it was chosen so that the final line comes out as exactly $\lvert L \rvert < \varepsilon$. With plain $\varepsilon$ one would end with $\lvert L \rvert < \varepsilon \cdot (\text{constant})$, which also suffices by the remark in Section 4.2, but is less tidy. Section 4.10 gives a two-line proof of $L = 0$ using the limit laws.

> **Worked example 4.7: how far out is "eventually"?**
>
> For $c = 0.9$ and $\varepsilon = 0.01$, the smallest $M$ with $0.9^n < 0.01$ for all $n \ge M$ is $M = 44$: indeed $0.9^{43} \approx 0.01078$ and $0.9^{44} \approx 0.00970$, and the sequence decreases, so once below $0.01$ it stays below. (Logarithms give $\ln 0.01/\ln 0.9 \approx 43.71$.)
>
> For $c = 1.05$ and $B = 1000$, the proof's choice $n > B/(c - 1) = 20000$ certainly works, but the first $n$ with $1.05^n > 1000$ is $n = 142$ ($1.05^{141} \approx 972.1$, $1.05^{142} \approx 1020.7$). Bernoulli's inequality is a very crude lower bound for exponential growth, and that is fine: the proof needs some $n$, not the first.

## 4.7 Subsequences

### Choosing infinitely many terms, in order

From the sequence $1, 2, 3, 4, \ldots$ you can extract the odd numbers $1, 3, 5, \ldots$, the even numbers $2, 4, 6, \ldots$, or the primes $2, 3, 5, 7, 11, \ldots$. Each is a new sequence built by keeping infinitely many terms of the old one, in their original order, and discarding the rest.

> **Definition 4.5 (subsequence)**
>
> Let $\{x_n\}$ be a sequence and let $\{n_k\}_{k=1}^\infty$ be a strictly increasing sequence of natural numbers, $n_1 < n_2 < n_3 < \cdots$. The sequence $\{x_{n_k}\}_{k=1}^\infty$, whose $k$-th term is $x_{n_k}$, is called a **subsequence** of $\{x_n\}$.

The notation has two layers of subscripts. The new index is $k$. The number $n_k$ says *which* term of the old sequence becomes the $k$-th term of the new one. For $x_n = n$: the odd numbers are $x_{n_k}$ with $n_k = 2k - 1$, the even numbers have $n_k = 2k$, and the primes have $n_k = p_k$, the $k$-th prime (this answers "Question 9" of the Lecture 7 notes; there is no simple formula for $p_k$, but the definition does not need one).

The requirement that $n_k$ be *strictly* increasing rules out repeating or reordering. For $x_n = n$, the sequence $1, 1, 1, \ldots$ is not a subsequence (it would need $n_1 = n_2 = 1$), and neither is $1, 1, 3, 3, 5, 5, \ldots$. Also $3, 1, 5, 7, \ldots$ is not a subsequence: it reverses the order of the first two.

A fact used in every subsequence proof: $n_k \ge k$ for all $k$. *Proof by induction:* $n_1 \ge 1$ since $n_1 \in \mathbb{N}$; if $n_k \ge k$, then $n_{k+1} > n_k \ge k$, and since $n_{k+1}$ is an integer, $n_{k+1} \ge k + 1$. In words, the $k$-th chosen term comes from position $k$ or later, because you cannot pick $k$ distinct positions among fewer than $k$.

### Subsequences inherit limits

> **Theorem 4.8 (subsequences of convergent sequences)**
>
> If $x_n \to x$, then every subsequence $\{x_{n_k}\}$ of $\{x_n\}$ also converges to $x$.

**Proof.** Let $\varepsilon > 0$. Since $x_n \to x$, there is $M_0 \in \mathbb{N}$ with $\lvert x_n - x \rvert < \varepsilon$ for all $n \ge M_0$. Choose $M = M_0$. If $k \ge M$, then $n_k \ge k \ge M_0$, so $\lvert x_{n_k} - x \rvert < \varepsilon$. This is the definition of $x_{n_k} \to x$, with $k$ as the index. $\blacksquare$

The proof is short because the band picture makes it obvious: once *all* terms after $M_0$ are in the band, any terms you pick after position $M_0$ are in the band too.

Theorem 4.8 gives the cleanest divergence test in this chapter (Lecture 7 notes, Remark 11): **if two subsequences converge to different limits, the sequence diverges.** For if $x_n \to x$, both subsequences would converge to $x$, and limits are unique. For $(-1)^n$: the odd-indexed terms form the constant sequence $-1, -1, \ldots$ and the even-indexed terms form $1, 1, \ldots$, with limits $-1 \ne 1$. Worked example 4.4 is just as quick: $x_{2k} = 1 + \frac{1}{2k} \to 1$ and $x_{2k-1} = -(1 + \frac{1}{2k-1}) \to -1$. Likewise, **if some subsequence diverges, the sequence diverges**.

The converse of Theorem 4.8 fails in a specific way: one convergent subsequence says nothing about the whole sequence. Lebl's example (Example 2.1.18) is $0, 1, 0, 1, \ldots$, which diverges although $x_{2k} \to 1$. But if **every** subsequence converges to $x$, then so does the sequence, trivially, because the sequence is a subsequence of itself ($n_k = k$). Exercise 4.12 proves a more useful converse: if the even-indexed and the odd-indexed subsequences both converge to the same $x$, so does the whole sequence.

### Tails

Taking $n_k = k + K$ for a fixed $K \in \mathbb{N}$ gives the $K$-tail $x_{K+1}, x_{K+2}, \ldots$, so by Theorem 4.8 every tail of a convergent sequence converges to the same limit. In particular, $x_n \to x$ implies $x_{n+1} \to x$, a fact needed whenever we pass to the limit in a recursion. The reverse also holds: if the $K$-tail converges to $x$, given $\varepsilon$ take $M'$ for the tail; then $M = M' + K$ works for the original sequence, because $x_n$ with $n \ge M' + K$ is the $(n - K)$-th term of the tail and $n - K \ge M'$. Changing, inserting or deleting finitely many terms never affects convergence or the limit.

Chapter 5 develops subsequences much further: the Bolzano–Weierstrass theorem says that every bounded sequence, convergent or not, has a convergent subsequence.

## 4.8 The squeeze theorem

### Trapping a sequence

Proving every limit from the definition would be exhausting. Lecture 8 opens with the remark that the next theorems "will allow us to compute limits, or at least … prove that other non-trivial limits exist using these theorems, rather than using the definition directly". The first and most versatile is the squeeze theorem: if a sequence is trapped between two sequences that converge to the same limit, it has no choice but to converge there too.

> **Theorem 4.9 (squeeze theorem)**
>
> Let $\{a_n\}$, $\{b_n\}$, $\{x_n\}$ be sequences with
>
> $\displaystyle a_n \le x_n \le b_n \quad\text{for all } n \in \mathbb{N} .$
>
> Suppose $\{a_n\}$ and $\{b_n\}$ converge and $\lim_{n\to\infty} a_n = x = \lim_{n\to\infty} b_n$. Then $\{x_n\}$ converges and $\lim_{n\to\infty} x_n = x$.

The lecturer points out that the conclusion is really two statements in one: $\{x_n\}$ *is* convergent, and its limit *is* $x$. We were not told in advance that $\{x_n\}$ converges; the theorem proves it. The course sometimes abbreviates the squeeze theorem to ST.

*The picture.* Draw the band $(x - \varepsilon, x + \varepsilon)$. Eventually all the $b_n$ are in it, and eventually all the $a_n$ are in it. From the later of those two moments on, $x_n$ sits between a point of the band and another point of the band, so it is in the band too.

**Proof.** Let $\varepsilon > 0$. Since $a_n \to x$, there is $M_0$ such that $\lvert a_n - x \rvert < \varepsilon$ for all $n \ge M_0$; in particular $x - \varepsilon < a_n$. Since $b_n \to x$, there is $M_1$ such that $\lvert b_n - x \rvert < \varepsilon$ for all $n \ge M_1$; in particular $b_n < x + \varepsilon$. Let $M = \max\{M_0, M_1\}$. For $n \ge M$ both hold, so

$$
x - \varepsilon < a_n \le x_n \le b_n < x + \varepsilon ,
$$

which is $\lvert x_n - x \rvert < \varepsilon$. $\blacksquare$

(In the video the lecturer takes $M = M_0 + M_1$ instead of the maximum. Either works: all that matters is that $M$ is at least both $M_0$ and $M_1$.) Each hypothesis is used for only one side: the lower sequence keeps $x_n$ from falling below the band, the upper one keeps it from rising above. And as with everything about limits, the inequality $a_n \le x_n \le b_n$ only needs to hold from some index on, since finitely many terms never matter.

### Distances that tend to zero

The squeeze theorem is most often used together with an almost trivial reformulation of convergence.

> **Theorem 4.10**
>
> $\lim_{n\to\infty} x_n = x$ if and only if $\lim_{n\to\infty} \lvert x_n - x \rvert = 0$.

**Proof.** The sequence $y_n = \lvert x_n - x \rvert$ satisfies $\lvert y_n - 0 \rvert = \lvert x_n - x \rvert$. So the condition "$\lvert x_n - x \rvert < \varepsilon$ for all $n \ge M$", which is what $x_n \to x$ requires, is word for word the condition "$\lvert y_n - 0 \rvert < \varepsilon$ for all $n \ge M$", which is what $y_n \to 0$ requires. The same $M$ works for both. $\blacksquare$

Combining the two: **if $0 \le \lvert x_n - x \rvert \le b_n$ and $b_n \to 0$, then $x_n \to x$.** Apply the squeeze theorem with the constant sequence $0$ below and $b_n$ above, then Theorem 4.10. This is the "replace by something bigger" method of Section 4.3 packaged as a theorem: once you have found a simpler upper bound $b_n$ that tends to 0, you are done, with no need to write the $\varepsilon$–$M$ argument again.

The lecture's example is $\lim_{n\to\infty} \frac{n^2}{n^2 + n + 1} = 1$:

$$
\left\lvert \frac{n^2}{n^2 + n + 1} - 1 \right\rvert = \frac{n + 1}{n^2 + n + 1} \le \frac{n + 1}{n^2 + n} = \frac{n+1}{n(n+1)} = \frac1n ,
$$

and $1/n \to 0$, so the squeeze theorem finishes the proof.

> **Worked example 4.8: a sequence with an oscillating term**
>
> Claim: $\displaystyle \lim_{n\to\infty} \frac{n + \sin n}{2n + 1} = \frac12$, where $\sin n$ is the sine of $n$ radians.
>
> There is no formula telling us when $\sin n$ is large or small, so trying to solve $\lvert x_n - \frac12 \rvert < \varepsilon$ for $n$ is hopeless. But we only need a bound. Compute the distance:
>
> $\displaystyle \frac{n + \sin n}{2n + 1} - \frac12 = \frac{2(n + \sin n) - (2n + 1)}{2(2n + 1)} = \frac{2\sin n - 1}{2(2n + 1)} .$
>
> Since $-1 \le \sin n \le 1$, we have $-3 \le 2\sin n - 1 \le 1$, so $\lvert 2 \sin n - 1 \rvert \le 3$. Hence
>
> $\displaystyle 0 \le \left\lvert \frac{n + \sin n}{2n + 1} - \frac12 \right\rvert \le \frac{3}{2(2n + 1)} < \frac{3}{4n} .$
>
> The upper bound $\frac{3}{4n}$ tends to 0 (given $\varepsilon$, choose $M > 3/(4\varepsilon)$). By the squeeze theorem and Theorem 4.10, $x_n \to \frac12$.
>
> *Sanity check.* At $n = 10$: $\sin 10 \approx -0.5440$, so $x_{10} \approx 9.4560/21 \approx 0.4503$, at distance $0.0497$ from $\frac12$, below the bound $3/42 \approx 0.0714$. At $n = 100$: $\sin 100 \approx -0.5064$, $x_{100} \approx 99.4936/201 \approx 0.4950$, distance $0.0050$, below $3/402 \approx 0.0075$.

The figure plots $x_n$ for this example between the curves $\frac12 - \frac{3}{2(2n+1)}$ and $\frac12 + \frac{3}{2(2n+1)}$. The two outer sequences converge to $\frac12$ in an orderly way; the middle sequence wanders irregularly, but always inside the funnel, so it is forced to $\frac12$.

<!-- visual:f4-4 -->

> **Warning: both outer sequences must have the same limit**
>
> If $a_n \le x_n \le b_n$ with $a_n \to a$ and $b_n \to b$ where $a < b$, nothing follows about convergence: $-1 \le (-1)^n \le 1$, and $(-1)^n$ diverges. What does follow, *if* $\{x_n\}$ is known to converge, is that its limit lies in $[a, b]$; that is the next theorem.

## 4.9 Limits and inequalities

Lecture 8 asks: how do limits interact with order? The answer: limits preserve non-strict inequalities.

> **Theorem 4.11 (limits preserve order)**
>
> 1. If $\{x_n\}$ and $\{y_n\}$ converge and $x_n \le y_n$ for all $n \in \mathbb{N}$, then $\lim_{n\to\infty} x_n \le \lim_{n\to\infty} y_n$.
> 2. If $\{x_n\}$ converges and $a \le x_n \le b$ for all $n \in \mathbb{N}$, then $a \le \lim_{n\to\infty} x_n \le b$.

**Proof.** (1) Let $x = \lim x_n$ and $y = \lim y_n$, and suppose, for contradiction, that $y < x$. Then $\varepsilon = \frac{x - y}{2}$ is positive. There is $M_0$ with $\lvert y_n - y \rvert < \frac{x - y}{2}$ for $n \ge M_0$, and $M_1$ with $\lvert x_n - x \rvert < \frac{x - y}{2}$ for $n \ge M_1$. Take $n = M_0 + M_1$, which is at least both. Then

$$
y_n < y + \frac{x - y}{2} = \frac{x + y}{2} = x - \frac{x - y}{2} < x_n .
$$

So $y_n < x_n$, contradicting $x_n \le y_n$. Hence $x \le y$.

(2) Apply part 1 twice, to the constant sequence $a$ and $\{x_n\}$, and to $\{x_n\}$ and the constant sequence $b$. Constant sequences converge to their constant value. $\blacksquare$

The picture behind part 1: if $y$ were less than $x$, the midpoint $\frac{x+y}{2}$ separates them, and eventually $y_n$ lives to the left of the midpoint while $x_n$ lives to the right of it.

> **Warning: strict inequalities can become equalities**
>
> If $x_n < y_n$ for all $n$, you may only conclude $\lim x_n \le \lim y_n$, not $<$. Lebl's example: $x_n = -\frac1n < \frac1n = y_n$ for every $n$, but both limits are 0. Likewise $x_n > 0$ for all $n$ only gives $\lim x_n \ge 0$. Lebl calls this "a common source of errors".

In the other direction, a strict inequality between the *limits* does pass to the terms eventually. If $x_n \to x$ and $x > 0$, then from some index on $x_n > x/2 > 0$ (use $\varepsilon = x/2$; Exercise 4.10). The quotient law below depends on this.

## 4.10 Limits and arithmetic

### The limit laws

Lecture 8's second question: how do limits interact with algebraic operations? As nicely as one could hope.

> **Theorem 4.12 (limit laws)**
>
> Suppose $\lim_{n\to\infty} x_n = x$ and $\lim_{n\to\infty} y_n = y$. Then:
>
> 1. $\{x_n + y_n\}$ converges and $\lim_{n\to\infty} (x_n + y_n) = x + y$;
> 2. for every $c \in \mathbb{R}$, $\{c x_n\}$ converges and $\lim_{n\to\infty} c x_n = c x$;
> 3. $\{x_n y_n\}$ converges and $\lim_{n\to\infty} x_n y_n = x y$;
> 4. if $y_n \neq 0$ for all $n$ and $y \neq 0$, then $\{x_n / y_n\}$ converges and $\lim_{n\to\infty} \dfrac{x_n}{y_n} = \dfrac{x}{y}$.

Each proof has the same pattern: write the distance from the new sequence to the proposed limit in terms of the distances $\lvert x_n - x \rvert$ and $\lvert y_n - y \rvert$, which we can make small.

**Proof of 1 (sums).** Let $\varepsilon > 0$. Choose $M_0$ with $\lvert x_n - x \rvert < \varepsilon/2$ for $n \ge M_0$ and $M_1$ with $\lvert y_n - y \rvert < \varepsilon/2$ for $n \ge M_1$. For $n \ge M = \max\{M_0, M_1\}$,

$$
\lvert (x_n + y_n) - (x + y) \rvert = \lvert (x_n - x) + (y_n - y) \rvert \le \lvert x_n - x \rvert + \lvert y_n - y \rvert < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon . \qquad\blacksquare
$$

**Proof of 2 (constant multiples).** Let $\varepsilon > 0$. Choose $M$ with $\lvert x_n - x \rvert < \frac{\varepsilon}{\lvert c \rvert + 1}$ for $n \ge M$. Then for $n \ge M$,

$$
\lvert c x_n - c x \rvert = \lvert c \rvert\, \lvert x_n - x \rvert \le \lvert c \rvert \cdot \frac{\varepsilon}{\lvert c \rvert + 1} < \varepsilon ,
$$

because $\frac{\lvert c \rvert}{\lvert c \rvert + 1} < 1$. $\blacksquare$

Why $\lvert c \rvert + 1$ and not $\lvert c \rvert$? Dividing by $\lvert c \rvert$ would fail when $c = 0$ and would force a separate case. Adding 1 to the denominator is a standard device for avoiding division by zero at the cost of nothing.

With $c = -1$, part 2 gives $-y_n \to -y$, and then part 1 gives the **difference law** $x_n - y_n \to x - y$.

**Proof of 3 (products).** The trick is to add and subtract a mixed term, so that each piece contains one small factor:

$$
x_n y_n - x y = (x_n - x) y_n + x (y_n - y) .
$$

(Expand to check: $x_n y_n - x y_n + x y_n - x y$.) Since $\{y_n\}$ converges, it is bounded (Theorem 4.4): there is $B \ge 0$ with $\lvert y_n \rvert \le B$ for all $n$. By the triangle inequality,

$$
0 \le \lvert x_n y_n - x y \rvert \le \lvert x_n - x \rvert\, \lvert y_n \rvert + \lvert x \rvert\, \lvert y_n - y \rvert \le B \lvert x_n - x \rvert + \lvert x \rvert\, \lvert y_n - y \rvert .
$$

The right side tends to $B \cdot 0 + \lvert x \rvert \cdot 0 = 0$ by parts 1 and 2 and Theorem 4.10. By the squeeze theorem $\lvert x_n y_n - x y \rvert \to 0$, so $x_n y_n \to x y$ by Theorem 4.10. $\blacksquare$

Boundedness was essential. The factor $y_n$ changes with $n$, and we need it not to grow while $\lvert x_n - x \rvert$ shrinks. This is the first real use of Theorem 4.4.

**Proof of 4 (quotients).** By part 3 it suffices to show $\frac{1}{y_n} \to \frac{1}{y}$, since then $\frac{x_n}{y_n} = x_n \cdot \frac{1}{y_n} \to x \cdot \frac1y$. Now

$$
\left\lvert \frac{1}{y_n} - \frac{1}{y} \right\rvert = \frac{\lvert y - y_n \rvert}{\lvert y_n \rvert\, \lvert y \rvert} .
$$

The numerator is small, but the denominator contains $\lvert y_n \rvert$, which might be tiny and blow the fraction up. So we first show $\lvert y_n \rvert$ stays away from 0: there is $b > 0$ with $\lvert y_n \rvert \ge b$ for all $n$.

Since $y \ne 0$, $\lvert y \rvert / 2 > 0$, so there is $M_0$ with $\lvert y_n - y \rvert < \lvert y \rvert/2$ for $n \ge M_0$. For those $n$, the triangle inequality gives $\lvert y \rvert \le \lvert y - y_n \rvert + \lvert y_n \rvert < \frac{\lvert y \rvert}{2} + \lvert y_n \rvert$, so $\lvert y_n \rvert > \frac{\lvert y \rvert}{2}$. For the finitely many $n < M_0$ we use the hypothesis $y_n \ne 0$. Let

$$
b = \min\left\{ \lvert y_1 \rvert, \ldots, \lvert y_{M_0 - 1} \rvert, \frac{\lvert y \rvert}{2} \right\} > 0 .
$$

Then $\lvert y_n \rvert \ge b$ for every $n$, and

$$
0 \le \left\lvert \frac{1}{y_n} - \frac{1}{y} \right\rvert \le \frac{1}{b \lvert y \rvert}\, \lvert y_n - y \rvert .
$$

The right side tends to 0 by part 2, so by the squeeze theorem and Theorem 4.10, $\frac{1}{y_n} \to \frac1y$. $\blacksquare$

Both hypotheses in part 4 earn their place. Without $y \ne 0$ the conclusion fails: $x_n = y_n = \frac1n$ gives $x_n/y_n = 1 \to 1$, but $x_n = \frac1n$, $y_n = \frac1{n^2}$ gives $x_n / y_n = n$, which diverges, although both numerators and denominators tend to 0. The hypothesis $y_n \ne 0$ is only needed so that $x_n/y_n$ is defined for every $n$; if it failed for finitely many $n$ we could simply drop those terms.

By induction on $k$, part 3 gives $\lim_{n\to\infty} x_n^k = x^k$ for every $k \in \mathbb{N}$ (Lecture 8 notes, Remark 9; Exercise 4.9).

> **Worked example 4.9: a rational limit with the laws**
>
> Find $\displaystyle \lim_{n\to\infty} \frac{3n^2 + 5n}{n^2 - 2}$.
>
> Divide numerator and denominator by $n^2$, the highest power present:
>
> $\displaystyle \frac{3n^2 + 5n}{n^2 - 2} = \frac{3 + 5 \cdot \frac1n}{1 - 2 \cdot \frac1n \cdot \frac1n} .$
>
> Now justify each limit. $\frac1n \to 0$. By the product law $\frac1n \cdot \frac1n \to 0$. By the constant-multiple law $5 \cdot \frac1n \to 0$ and $2 \cdot \frac1{n^2} \to 0$. By the sum and difference laws (with constant sequences), the numerator tends to $3 + 0 = 3$ and the denominator to $1 - 0 = 1$. The denominator $1 - 2/n^2$ is never 0 (that would need $n^2 = 2$), and its limit $1$ is not 0, so the quotient law applies:
>
> $\displaystyle \lim_{n\to\infty} \frac{3n^2 + 5n}{n^2 - 2} = \frac{3}{1} = 3 .$
>
> *Sanity check.* At $n = 1000$: $\frac{3005000}{999998} \approx 3.00501$.

Compare the effort with Worked example 4.2. The limit laws are proved once, with $\varepsilon$ and $M$, and then reused without them. The direct method is still needed when an exercise says "use the definition", and it produces an explicit $M$, which the laws do not.

> **Worked example 4.10: an explicit $M$ for a reciprocal**
>
> The quotient-law proof can be run with numbers. (This follows the method of Problem 7 in the course's midterm review recitation, with different numbers.) Suppose $x_n \to 4$ and $x_n \ne 0$. We want $M$ such that $\lvert \frac{1}{x_n} - \frac14 \rvert < \varepsilon$ for $n \ge M$.
>
> Write $\left\lvert \frac{1}{x_n} - \frac14 \right\rvert = \frac{\lvert x_n - 4 \rvert}{4 \lvert x_n \rvert}$. First keep $x_n$ away from 0: take $M_1$ with $\lvert x_n - 4 \rvert < 2$ for $n \ge M_1$; then $2 < x_n < 6$, so $\frac{1}{4\lvert x_n \rvert} < \frac18$ and $\left\lvert \frac1{x_n} - \frac14 \right\rvert < \frac{\lvert x_n - 4 \rvert}{8}$. Then take $M_2$ with $\lvert x_n - 4 \rvert < 8\varepsilon$ for $n \ge M_2$. For $n \ge \max\{M_1, M_2\}$ the distance is less than $8\varepsilon/8 = \varepsilon$.
>
> Numbers: for $x_n = 4 + \frac3n$ and $\varepsilon = 0.001$, $3/n < 2$ needs $n \ge 2$, and $3/n < 0.008$ needs $n > 375$, so the method gives $M = 376$. The exact distance is $\left\lvert \frac{1}{4 + 3/n} - \frac14 \right\rvert = \frac{3}{4(4n + 3)}$, which is below $0.001$ from $n = 187$ on. Again the method's $M$ is valid, and larger than necessary.

### Square roots and absolute values

> **Theorem 4.13 (square roots)**
>
> If $\{x_n\}$ converges and $x_n \ge 0$ for all $n$, then $\{\sqrt{x_n}\}$ converges and $\lim_{n\to\infty} \sqrt{x_n} = \sqrt{\lim_{n\to\infty} x_n}$.

**Proof.** Let $x = \lim x_n$. By Theorem 4.11, $x \ge 0$, so $\sqrt x$ makes sense.

*Case 1: $x = 0$.* Let $\varepsilon > 0$. Choose $M$ with $x_n = \lvert x_n - 0 \rvert < \varepsilon^2$ for $n \ge M$. Then $\lvert \sqrt{x_n} - 0 \rvert = \sqrt{x_n} < \sqrt{\varepsilon^2} = \varepsilon$, using that the square root is increasing on $[0, \infty)$.

*Case 2: $x > 0$.* Multiply and divide by the "conjugate" $\sqrt{x_n} + \sqrt x$, which is at least $\sqrt x > 0$:

$$
\lvert \sqrt{x_n} - \sqrt x \rvert = \frac{\lvert (\sqrt{x_n} - \sqrt x)(\sqrt{x_n} + \sqrt x) \rvert}{\sqrt{x_n} + \sqrt x} = \frac{\lvert x_n - x \rvert}{\sqrt{x_n} + \sqrt x} \le \frac{1}{\sqrt x}\, \lvert x_n - x \rvert .
$$

The right side tends to 0, so by the squeeze theorem and Theorem 4.10, $\sqrt{x_n} \to \sqrt x$. $\blacksquare$

The Lecture 8 notes ask (Remark 11) why the proof needs two cases. The answer is in the last step of Case 2: it divides by $\sqrt x$, which is impossible when $x = 0$. In Case 1 the conjugate $\sqrt{x_n} + \sqrt{x} = \sqrt{x_n}$ can be arbitrarily small, so the conjugate trick gives no useful bound and a different argument is needed.

> **Theorem 4.14 (absolute values)**
>
> If $x_n \to x$, then $\lvert x_n \rvert \to \lvert x \rvert$.

**Proof.** For every real $t$, $\sqrt{t^2} = \lvert t \rvert$. By the product law $x_n^2 \to x^2$, and $x_n^2 \ge 0$, so by Theorem 4.13 $\lvert x_n \rvert = \sqrt{x_n^2} \to \sqrt{x^2} = \lvert x \rvert$. $\blacksquare$

(A direct alternative uses the reverse triangle inequality $\big\lvert \lvert x_n \rvert - \lvert x \rvert \big\rvert \le \lvert x_n - x \rvert$, so any $M$ that works for $x_n \to x$ works for $\lvert x_n \rvert \to \lvert x \rvert$.) The converse is false: $\lvert (-1)^n \rvert = 1 \to 1$ while $(-1)^n$ diverges. The one exception is the limit 0: $\lvert x_n \rvert \to 0$ if and only if $x_n \to 0$, by Theorem 4.10 with $x = 0$.

> **Worked example 4.11: a difference of large numbers**
>
> Find $\lim_{n\to\infty} \left(\sqrt{n^2 + n} - n\right)$. Both terms grow without bound, so no limit law applies directly. Multiply and divide by the conjugate:
>
> $\displaystyle \sqrt{n^2 + n} - n = \frac{(n^2 + n) - n^2}{\sqrt{n^2 + n} + n} = \frac{n}{\sqrt{n^2 + n} + n} = \frac{1}{\sqrt{1 + \frac1n} + 1} ,$
>
> where in the last step we divided top and bottom by $n = \sqrt{n^2}$. Now $1 + \frac1n \to 1$ (sum law), so $\sqrt{1 + \frac1n} \to 1$ (Theorem 4.13), the denominator tends to $2 \ne 0$ and is never 0, and the quotient law gives the limit $\frac12$.
>
> *Sanity check.* At $n = 100$: $\sqrt{10100} - 100 \approx 100.498756 - 100 = 0.498756$.

### Geometric sequences again

The limit laws give a second proof that $c^n \to 0$ for $0 < c < 1$. The monotone convergence theorem gives a limit $L$ (Step 1 of Theorem 4.7). The tail $c^{n+1}$ converges to $L$ too (Section 4.7), and $c^{n+1} = c \cdot c^n \to cL$ by the constant-multiple law. By uniqueness, $L = cL$, so $(1 - c)L = 0$, and since $c \ne 1$, $L = 0$. This is exactly the content of the course's estimate, with the bookkeeping done once and for all by the theorems.

### Polynomials, and a first look at $\varepsilon$–$\delta$

Recitation 4 proves that limits pass through polynomials. Let $P(t) = \sum_{i=0}^{d} c_i t^i$ with real coefficients $c_i$.

> **Theorem 4.15 (polynomials preserve limits)**
>
> If $a_n \to a$, then $P(a_n) \to P(a)$.

The quick proof: $a_n^i \to a^i$ by the power law, then $c_i a_n^i \to c_i a^i$ by the constant-multiple law, and the sum law (applied $d$ times) gives $\sum_i c_i a_n^i \to \sum_i c_i a^i$.

The recitation also proves $a_n^i \to a^i$ directly, and the estimate is worth seeing because it is the prototype of every continuity proof in Chapter 7. Factor the difference of $i$-th powers:

$$
a_n^i - a^i = (a_n - a)\left(a_n^{i-1} + a_n^{i-2} a + \cdots + a_n a^{i-2} + a^{i-1}\right) .
$$

(Multiply out: the products telescope, leaving $a_n^i - a^i$.) A convergent sequence is bounded, so $\lvert a_n \rvert \le B$ for all $n$, and by Theorems 4.14 and 4.11 also $\lvert a \rvert = \lim \lvert a_n \rvert \le B$. Each of the $i$ terms in the bracket is a product of $i - 1$ factors of size at most $B$, so the bracket has absolute value at most $i B^{i-1}$, and

$$
\lvert a_n^i - a^i \rvert \le i B^{i-1}\, \lvert a_n - a \rvert .
$$

Given $\varepsilon > 0$, use the convergence $a_n \to a$ with the tolerance $\varepsilon' = \varepsilon / (i B^{i-1})$ (assume $B > 0$; if $B = 0$ every term is 0 and there is nothing to prove): there is $N'$ with $\lvert a_n - a \rvert < \varepsilon'$ for $n \ge N'$, and then $\lvert a_n^i - a^i \rvert < \varepsilon$.

Recitation 5 makes an observation about this argument: rename the auxiliary tolerance $\varepsilon'$ as $\delta$, and it becomes an "$\varepsilon$–$\delta$" proof. The structure is: to make the *output* $a_n^i$ within $\varepsilon$ of $a^i$, it suffices to make the *input* $a_n$ within $\delta = \varepsilon/(iB^{i-1})$ of $a$. That is precisely what continuity of $t \mapsto t^i$ will mean in Chapter 7. Recitation 5 gives a second example of the same kind.

> **Worked example 4.12: cube roots (Recitation 5)**
>
> Suppose $x_n > 0$ for all $n$ and $x_n \to x > 0$. Show $x_n^{1/3} \to x^{1/3}$.
>
> Use $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ with $a = x_n^{1/3}$ and $b = x^{1/3}$. Since $a, b > 0$, the second factor is positive and at least $b^2 = x^{2/3}$, so
>
> $\displaystyle \lvert x_n^{1/3} - x^{1/3} \rvert = \frac{\lvert x_n - x \rvert}{x_n^{2/3} + x_n^{1/3} x^{1/3} + x^{2/3}} \le \frac{\lvert x_n - x \rvert}{x^{2/3}} .$
>
> Let $\varepsilon > 0$ and put $\delta = \varepsilon x^{2/3} > 0$. There is $N$ with $\lvert x_n - x \rvert < \delta$ for $n \ge N$, and then $\lvert x_n^{1/3} - x^{1/3} \rvert < \delta / x^{2/3} = \varepsilon$.
>
> Numbers: for $x = 8$ (so $x^{1/3} = 2$, $x^{2/3} = 4$) and $\varepsilon = 0.01$, we get $\delta = 0.04$. Check with $x_n = 8.039$: $8.039^{1/3} \approx 2.003245$, which is within $0.01$ of 2 (in fact well within it: the actual distance $0.003245$ is close to $0.039/12 = 0.00325$, since the denominator is close to $3 \cdot 4 = 12$).

### Putting it together: a recursive sequence

> **Worked example 4.13: $x_{n+1} = \sqrt{x_n + 6}$**
>
> Let $x_1 = 1$ and $x_{n+1} = \sqrt{x_n + 6}$. The first terms are $x_2 = \sqrt 7 \approx 2.645751$, $x_3 = \sqrt{8.645751} \approx 2.940366$, $x_4 \approx 2.990044$, $x_5 \approx 2.998340$. They seem to increase to 3. We prove it in the right order: convergence first, then the value.
>
> *Bounded: $0 < x_n < 3$ for all $n$.* True for $n = 1$. If $0 < x_n < 3$, then $6 < x_n + 6 < 9$, so $0 < x_{n+1} = \sqrt{x_n + 6} < 3$. By induction, the claim holds for all $n$.
>
> *Increasing.* For $0 < x_n < 3$,
>
> $\displaystyle x_{n+1}^2 - x_n^2 = x_n + 6 - x_n^2 = (3 - x_n)(x_n + 2) > 0 ,$
>
> so $x_{n+1}^2 > x_n^2$, and since both are positive, $x_{n+1} > x_n$.
>
> *Convergent.* By the monotone convergence theorem, $x_n \to L$ for some $L$, and $1 \le L \le 3$ by Theorem 4.11 (all terms lie in $[1, 3]$).
>
> *The value.* The tail $x_{n+1}$ also converges to $L$ (Section 4.7). On the other hand $x_n + 6 \to L + 6$ (sum law) and $x_n + 6 \ge 0$, so $x_{n+1} = \sqrt{x_n + 6} \to \sqrt{L + 6}$ (Theorem 4.13). By uniqueness of limits, $L = \sqrt{L + 6}$. Squaring, $L^2 - L - 6 = 0$, that is $(L - 3)(L + 2) = 0$. Since $L \ge 1$, $L = 3$.
>
> *Speed.* From $9 - x_{n+1}^2 = 3 - x_n$ we get $3 - x_{n+1} = \frac{3 - x_n}{3 + x_{n+1}}$, so each step divides the error by a number close to 6: the errors are $2$, $0.354$, $0.0596$, $0.00996$, $0.00166$.

## 4.11 Closed sets and sequences

### Closed sets

Chapter 3 introduced open sets: $U \subset \mathbb{R}$ is **open** if for every $x \in U$ there is $\varepsilon > 0$ with $(x - \varepsilon, x + \varepsilon) \subset U$. Every point of an open set has some room around it inside the set. Assignment 4 defines the complementary notion.

> **Definition 4.6 (closed set)**
>
> A set $F \subset \mathbb{R}$ is **closed** if its complement $F^c = \mathbb{R} \setminus F$ is open.

Since $\emptyset$ and $\mathbb{R}$ are open, their complements $\mathbb{R}$ and $\emptyset$ are closed: these two sets are both open and closed. A single point $\{p\}$ is closed, since its complement $(-\infty, p) \cup (p, \infty)$ is open (for $x \neq p$ take $\varepsilon = \lvert x - p \rvert$). The interval $(0, 1]$ is neither open (no interval around 1 fits inside it) nor closed (its complement contains 0, and no interval around 0 fits inside the complement). So, as Recitation 6 warns, **"not open" does not mean "closed"**. The words are not opposites, unlike for doors.

The definition through complements is correct but indirect: to check that $F$ is closed, you must look at points *outside* $F$. Sequences give a description from the inside.

### The sequential characterisation

Here is the intuition. A point outside a closed set has a protective interval around it that contains no point of $F$. A sequence of points of $F$ can never enter that interval, so it can never converge to that outside point. In other words, a closed set "contains all the points it can reach by sequences".

> **Theorem 4.16 (closed sets contain their limits)**
>
> A set $F \subset \mathbb{R}$ is closed if and only if it has the following property: whenever $\{x_n\}$ is a sequence of elements of $F$ that converges to some $x \in \mathbb{R}$, the limit $x$ belongs to $F$.

**Proof.** ($\Rightarrow$, Assignment 4, Problem 3.) Let $F$ be closed and let $x_n \in F$ with $x_n \to x$. Suppose, as the assignment's hint suggests, that $x \in F^c$. Since $F^c$ is open, there is $\varepsilon > 0$ with $(x - \varepsilon, x + \varepsilon) \subset F^c$. Since $x_n \to x$, there is $M$ with $\lvert x_n - x \rvert < \varepsilon$ for $n \ge M$; in particular $x_M \in (x - \varepsilon, x + \varepsilon) \subset F^c$. But $x_M \in F$. This contradiction shows $x \in F$.

($\Leftarrow$, Midterm, Problem 2.) Suppose $F$ has the property, and suppose for contradiction that $F$ is not closed, that is, $F^c$ is not open. Negating the definition of open: there is a point $x \in F^c$ such that for every $\varepsilon > 0$, the interval $(x - \varepsilon, x + \varepsilon)$ is *not* contained in $F^c$, so it contains a point of $F$. Apply this with $\varepsilon = 1/n$ for each $n \in \mathbb{N}$: choose $x_n \in F$ with $\lvert x_n - x \rvert < 1/n$. Then $0 \le \lvert x_n - x \rvert < 1/n$, and $1/n \to 0$, so by the squeeze theorem and Theorem 4.10, $x_n \to x$. By the property, $x \in F$, contradicting $x \in F^c$. So $F$ is closed. $\blacksquare$

The second half contains a construction used constantly in analysis: **turn a "for every $\varepsilon$" statement into a sequence by taking $\varepsilon = 1/n$.** We will see it twice more in this section.

### Using the characterisation

Theorem 4.16 makes many closedness questions short.

- $[a, b]$ is closed: if $x_n \in [a, b]$ and $x_n \to x$, then $a \le x_n \le b$ for all $n$, so $a \le x \le b$ by Theorem 4.11.
- $(0, 1]$ is not closed: $x_n = 1/n$ lies in $(0, 1]$ and converges to $0 \notin (0, 1]$.
- $\mathbb{Q}$ is not closed: the decimal truncations $1,\ 1.4,\ 1.41,\ 1.414, \ldots$ of $\sqrt 2$ are rational and converge to $\sqrt 2 \notin \mathbb{Q}$ (the $n$-th truncation is within $10^{-(n-1)}$ of $\sqrt 2$).

The theorem also handles intersections and unions (Assignment 4, Problem 2), and the proofs show why "finite" matters for unions.

> **Theorem 4.17 (intersections and finite unions of closed sets)**
>
> 1. If $F_\lambda$ is closed for every $\lambda$ in an index set $\Lambda$ (which may be infinite), then $\bigcap_{\lambda \in \Lambda} F_\lambda$ is closed.
> 2. If $F_1, \ldots, F_k$ are closed, then $F_1 \cup \cdots \cup F_k$ is closed.

**Proof.** (1) Let $x_n \in \bigcap_\lambda F_\lambda$ with $x_n \to x$. Fix any $\lambda$. Every $x_n$ lies in $F_\lambda$, which is closed, so $x \in F_\lambda$ by Theorem 4.16. As $\lambda$ was arbitrary, $x \in \bigcap_\lambda F_\lambda$.

(2) Let $x_n \in F_1 \cup \cdots \cup F_k$ with $x_n \to x$. Each of the infinitely many indices $n$ is assigned to at least one of finitely many sets, so some $F_j$ contains $x_n$ for infinitely many $n$, say $n_1 < n_2 < \cdots$. Then $\{x_{n_i}\}$ is a subsequence in $F_j$, it converges to $x$ by Theorem 4.8, and $F_j$ is closed, so $x \in F_j \subset F_1 \cup \cdots \cup F_k$. $\blacksquare$

Exercise 4.16 asks for the complement-based proof using De Morgan's laws, which is the one Assignment 4 has in mind. For infinite unions part 2 fails: each $[1/n, 1]$ is closed, but $\bigcup_{n=1}^{\infty} [1/n, 1] = (0, 1]$ is not. In the proof, the pigeonhole step "some $F_j$ gets infinitely many terms" is exactly what breaks when there are infinitely many sets: the sequence $x_n = 1/n$ visits each $[1/m, 1]$ but escapes every one of them.

> **Worked example 4.14: closed or not?**
>
> (a) $S = \{1/n \mid n \in \mathbb{N}\}$ is not closed: the sequence $x_n = 1/n$ lies in $S$ and converges to $0 \notin S$.
>
> (b) $T = S \cup \{0\}$ is closed. Using the definition: the complement is
>
> $\displaystyle T^c = (-\infty, 0) \cup \bigcup_{n=1}^{\infty} \left(\frac{1}{n+1}, \frac{1}{n}\right) \cup (1, \infty) ,$
>
> a union of open intervals, hence open (Chapter 3: unions of open sets are open). To confirm the description of $T^c$: a positive number $t \le 1$ not of the form $1/n$ lies strictly between two consecutive reciprocals, $\frac{1}{m+1} < t < \frac1m$ with $m = \lfloor 1/t \rfloor$. For example $t = 0.3$ gives $m = 3$ and $0.25 < 0.3 < 0.333$.
>
> (c) Sanity check with sequences: the sequence $1, \frac12, 1, \frac13, 1, \frac14, \ldots$ in $T$ diverges, so Theorem 4.16 says nothing about it; its subsequences converge to 1 and to 0, both in $T$, as they must.

### The supremum as a limit

Chapter 2 showed that a supremum can be approached from inside the set: if $a_0 = \sup A$, then for every $\varepsilon > 0$ some element of $A$ lies in $(a_0 - \varepsilon, a_0]$. Taking $\varepsilon = 1/n$ turns this into a sequence (Assignment 4, Problem 6).

> **Theorem 4.18 (the supremum is a limit of elements)**
>
> Let $A \subset \mathbb{R}$ be nonempty and bounded above, and let $a_0$ be an upper bound of $A$. Then $a_0 = \sup A$ if and only if there is a sequence $\{a_n\}$ of elements of $A$ with $\lim_{n\to\infty} a_n = a_0$.

**Proof.** ($\Rightarrow$) Let $a_0 = \sup A$ and $n \in \mathbb{N}$. Since $a_0 - \frac1n < a_0$, the number $a_0 - \frac1n$ is not an upper bound of $A$, so there is $a_n \in A$ with $a_0 - \frac1n < a_n$; and $a_n \le a_0$ because $a_0$ is an upper bound. So $a_0 - \frac1n < a_n \le a_0$ for every $n$. Both outer sequences converge to $a_0$, so by the squeeze theorem $a_n \to a_0$.

($\Leftarrow$) Let $a_n \in A$ with $a_n \to a_0$. We know $a_0$ is an upper bound; we must show it is the least one. Let $b$ be any upper bound of $A$. Then $a_n \le b$ for all $n$, so by Theorem 4.11, $a_0 = \lim a_n \le b$. Hence $a_0 = \sup A$. $\blacksquare$

Both directions matter. The forward direction converts a supremum into a sequence. The backward direction is a test: to show an upper bound is the supremum, exhibit elements converging to it. For instance $A = \{1 - \frac{1}{n^2} \mid n \in \mathbb{N}\}$ has upper bound 1, and its elements $1 - \frac{1}{n^2} \to 1$, so $\sup A = 1$, with no $\varepsilon$ in sight.

> **Corollary 4.19 (closed sets contain their suprema)**
>
> If $F \subset \mathbb{R}$ is nonempty, closed and bounded above, then $\sup F \in F$; that is, $F$ has a maximum.

**Proof.** By Theorem 4.18 there is a sequence of elements of $F$ converging to $\sup F$. Since $F$ is closed, Theorem 4.16 puts the limit in $F$. $\blacksquare$

The course's midterm review recitation (Problem 6) proves this statement directly from the complement definition: if $p = \sup F$ were outside $F$, an interval $(p - \varepsilon, p + \varepsilon)$ would miss $F$, making $p - \varepsilon$ a smaller upper bound. The sequential proof is shorter because Theorem 4.16 has already done that work. The corollary fails without closedness: $\sup (0, 1) = 1 \notin (0, 1)$. It is the seed of the extreme value theorem later in the course, where a continuous function on a closed bounded interval attains its maximum.

## 4.12 Cluster points

### Points that a set crowds around

Some points are approached by a set in an essential way: there are points of the set, *other than the point itself*, arbitrarily close to it. Assignment 4 calls them cluster points.

> **Definition 4.7 (cluster point)**
>
> Let $E \subset \mathbb{R}$ be nonempty. A point $x \in \mathbb{R}$ is a **cluster point** of $E$ if for every $\varepsilon > 0$,
>
> $\displaystyle (x - \varepsilon, x + \varepsilon) \cap (E \setminus \{x\}) \neq \emptyset .$

In the assignment's informal phrasing, every interval containing $x$ contains at least one element of $E$ other than $x$. The removal of $x$ is the whole point. Without it, every element of $E$ would qualify trivially. With it, an element of $E$ that stands alone, with a gap around it, is *not* a cluster point; and a point not in $E$ at all can be one.

Examples:

- $E = \{1/n \mid n \in \mathbb{N}\}$ has exactly one cluster point, $0$, which is not in $E$. Each $1/m$ is isolated: the interval around $1/m$ of radius $\frac1m - \frac1{m+1}$ contains no other element of $E$.
- The cluster points of $(0, 1)$ are all points of $[0, 1]$ (Lebl gives this example).
- $\mathbb{Z}$ has no cluster points: around any real $x$, an interval of radius $\frac12$ contains at most one integer other than $x$, and a smaller radius then excludes it. A finite set has no cluster points for the same reason.
- Every real number is a cluster point of $\mathbb{Q}$, by the density of the rationals (Chapter 3): every interval contains infinitely many rationals, so at least one different from $x$.

### The sequential description

> **Theorem 4.20 (cluster points via sequences; Assignment 4, Problem 7(a))**
>
> Let $E \subset \mathbb{R}$ be nonempty. A point $x$ is a cluster point of $E$ if and only if there is a sequence $\{x_n\}$ of elements of $E \setminus \{x\}$ with $\lim_{n\to\infty} x_n = x$.

**Proof.** ($\Rightarrow$) Let $x$ be a cluster point. For each $n \in \mathbb{N}$, apply the definition with $\varepsilon = 1/n$: there is $x_n \in E$ with $x_n \neq x$ and $x - \frac1n < x_n < x + \frac1n$. By the squeeze theorem, $x_n \to x$.

($\Leftarrow$) Let $x_n \in E \setminus \{x\}$ with $x_n \to x$, and let $\varepsilon > 0$. There is $M$ with $\lvert x_M - x \rvert < \varepsilon$, so $x_M \in (x - \varepsilon, x + \varepsilon) \cap (E \setminus \{x\})$, which is therefore nonempty. $\blacksquare$

A consequence worth knowing: if $x$ is a cluster point, every interval around $x$ contains **infinitely many** points of $E$. (If an interval contained only finitely many points of $E$ other than $x$, a smaller radius, less than their smallest distance to $x$, would contain none.) Compare the definition of convergence: there, all but finitely many *terms* lie in each interval; here, infinitely many *points* do.

Cluster points connect back to closed sets.

> **Theorem 4.21 (closed sets contain their cluster points)**
>
> A set $F \subset \mathbb{R}$ is closed if and only if it contains all of its cluster points.

**Proof.** ($\Rightarrow$) If $F$ is closed and $x$ is a cluster point, Theorem 4.20 gives a sequence in $F \setminus \{x\} \subset F$ converging to $x$, so $x \in F$ by Theorem 4.16.

($\Leftarrow$) Suppose $F$ contains its cluster points, and let $x_n \in F$ with $x_n \to x$. If $x_n = x$ for some $n$, then $x \in F$. Otherwise every $x_n$ lies in $F \setminus \{x\}$, so $x$ is a cluster point by Theorem 4.20, and $x \in F$ by assumption. Either way $x \in F$, so $F$ is closed by Theorem 4.16. $\blacksquare$

> **Worked example 4.15: the cluster points of a set built from a sequence**
>
> Let $E = \left\{ (-1)^n + \frac1n \;\middle|\; n \in \mathbb{N} \right\}$. Its elements are $0,\ 1.5,\ -0.6667,\ 1.25,\ -0.8,\ 1.1667,\ -0.8571, \ldots$: the even-indexed ones $1 + \frac{1}{2k}$ decrease to 1, and the odd-indexed ones $-1 + \frac{1}{2k-1}$ decrease to $-1$.
>
> *1 is a cluster point:* the elements $1 + \frac{1}{2k}$ are in $E$, differ from 1, and converge to 1; apply Theorem 4.20. *$-1$ is a cluster point:* the elements $-1 + \frac{1}{2k-1}$ are in $E$, are never equal to $-1$, and converge to $-1$.
>
> *No other point is.* Let $y \ne \pm 1$ and $\delta = \frac12 \min\{\lvert y - 1 \rvert, \lvert y + 1 \rvert\} > 0$. The even-indexed elements are within $\delta$ of 1 once $\frac{1}{2k} < \delta$, and the odd-indexed ones are within $\delta$ of $-1$ once $\frac{1}{2k-1} < \delta$. Such elements are at distance more than $\delta$ from $y$ (since $y$ is at distance at least $2\delta$ from $\pm 1$). So only finitely many elements of $E$ lie within $\delta$ of $y$. Choose $\varepsilon \le \delta$ smaller than the distance from $y$ to each of those finitely many elements that differ from $y$. Then $(y - \varepsilon, y + \varepsilon)$ contains no element of $E$ other than possibly $y$, and $y$ is not a cluster point.
>
> For instance $y = 0.5$: $\delta = 0.25$; the elements within $0.25$ of $0.5$ would have to lie in $(0.25, 0.75)$, and there are none (the even ones are above 1, the odd ones are at most 0). So already $\varepsilon = 0.25$ works.
>
> *Is $E$ closed?* No: $1 \notin E$ (an even index gives $1 + \frac1n > 1$, an odd index gives $-1 + \frac1n \le 0$), yet 1 is a cluster point, so Theorem 4.21 fails for $E$. Adding the two cluster points gives the closed set $E \cup \{-1, 1\}$: adding finitely many points to a set creates no new cluster points (a small enough interval around any other point avoids them), so the cluster points of $E \cup \{-1, 1\}$ are still just $-1$ and $1$, which it now contains, and Theorem 4.21 applies.

The figure shows this set on a number line. Around the cluster point 1 every interval, however small, contains infinitely many marked points; around the non-cluster point $0.5$ there is an interval with none. The two kinds of point look different at every magnification.

<!-- visual:f4-5 -->

The set of all cluster points of $E$ is itself always closed, whatever $E$ is (Assignment 4, Problem 7(b); Exercise 4.18). In Worked example 4.15 the set of cluster points is $\{-1, 1\}$, which is closed as a finite set, consistent with that fact. Chapter 7 will use cluster points as the places where limits of functions make sense: $\lim_{t \to c} f(t)$ is defined when $c$ is a cluster point of the domain of $f$, and the sequential description of Theorem 4.20 becomes the sequential description of function limits.

*Beyond the course:* the same sequence ideas are the backbone of numerical computing. An iterative algorithm, such as Newton's method or the recursion of Worked example 4.13, produces a sequence; "the algorithm converges" means exactly Definition 4.3; and a stopping rule "stop when the error is below $10^{-8}$" is a choice of $\varepsilon$, whose $M$ the analysis of the algorithm must bound.

## 4.13 Exercises

1. **(Concept)** Which of the following statements are equivalent to $x_n \to x$? Justify each answer. (a) For every $\varepsilon > 0$ there is $M$ with $\lvert x_n - x \rvert \le \varepsilon$ for all $n \ge M$. (b) There is $M$ such that for every $\varepsilon > 0$, $\lvert x_n - x \rvert < \varepsilon$ for all $n \ge M$. (c) For every $\varepsilon > 0$ there is $M$ with $\lvert x_n - x \rvert < 2\varepsilon$ for all $n > M$. (d) For every $k \in \mathbb{N}$ there is $M$ with $\lvert x_n - x \rvert < 1/k$ for all $n \ge M$. (e) For every $\varepsilon > 0$, $\lvert x_n - x \rvert < \varepsilon$ for infinitely many $n$.
2. **(Computation)** Let $x_n = \dfrac{2n + 1}{n + 3}$. Find the smallest $M$ such that $\lvert x_n - 2 \rvert < \varepsilon$ for all $n \ge M$, for $\varepsilon = 0.1$ and for $\varepsilon = 0.01$. Then prove from the definition that $x_n \to 2$.
3. **(Proof)** (Adapted from Assignment 3, Problem 6.) Prove from the definition that $\displaystyle \lim_{n\to\infty} \frac{1}{20n^2 + 20n + 2020} = 0$.
4. **(Proof)** (Midterm, Problem 3(a).) Use the definition of convergence to prove $\displaystyle \lim_{n\to\infty} \frac{10n^2}{n^2 + 16n + 1} = 10$.
5. **(Proof)** Prove from the definition that $\displaystyle \lim_{n\to\infty} \frac{n^2 - 3}{2n^2 - 7n} = \frac12$. (The denominator is negative for $n \le 3$; first find a threshold beyond which you can bound it below.) What $M$ does your proof give for $\varepsilon = 0.01$?
6. **(Proof)** Let $x_n = (-1)^n \dfrac{n}{n+1}$. (a) Prove that $\{x_n\}$ diverges using subsequences. (b) Prove it again directly from the negation of convergence, with $\varepsilon_0 = \frac12$.
7. **(Concept and proof)** (a) Write the negation of "$\{x_n\}$ is bounded". (b) Prove that $x_n = \dfrac{n^2}{n + 1}$ is unbounded, and conclude that it diverges. (c) Give an example of an unbounded sequence that has a convergent subsequence.
8. **(Computation)** (Lebl, Exercise 2.2.5, assigned in Assignment 4.) Let $x_n = \dfrac{n - \cos n}{n}$. Use the squeeze theorem to show that $\{x_n\}$ converges, and find the limit. Compute $x_{10}$ as a sanity check.
9. **(Proof)** (Lebl, Exercise 2.2.3, assigned in Assignment 4.) Prove that if $\{x_n\}$ converges and $k \in \mathbb{N}$, then $\lim_{n\to\infty} x_n^k = \left(\lim_{n\to\infty} x_n\right)^k$. Then show by example that $\{x_n^2\}$ can converge while $\{x_n\}$ diverges.
10. **(Proof)** Suppose $x_n \to x$ and $x > 0$. Prove there is $M$ such that $x_n > x/2$ for all $n \ge M$. Give an example where $x_n > 0$ for all $n$ but $\lim x_n = 0$, and explain why this does not contradict the first part.
11. **(Proof)** Suppose $x_n \to 3$. Without using the product law, prove from the definition that $x_n^2 \to 9$: show that $\lvert x_n - 3 \rvert < 1$ implies $\lvert x_n + 3 \rvert < 7$ and choose $M$ accordingly. For $x_n = 3 + \frac2n$ and $\varepsilon = 0.01$, what $M$ does your method give, and what is the smallest $M$ that actually works?
12. **(Proof)** Let $\{x_n\}$ be a sequence such that $x_{2k} \to L$ and $x_{2k-1} \to L$ as $k \to \infty$. Prove that $x_n \to L$. Use this to show that the sequence with $x_n = 1/n$ for even $n$ and $x_n = 1/n^2$ for odd $n$ converges to 0.
13. **(Computation and proof)** Let $x_1 = 0$ and $x_{n+1} = \dfrac{x_n^2 + 2}{3}$. (a) Compute $x_2, x_3, x_4$ exactly. (b) Prove that $0 \le x_n < 1$ and that $\{x_n\}$ is increasing. (c) Prove that $\{x_n\}$ converges and find its limit. (d) What happens if instead $x_1 = 3$? Explain why the equation $L = (L^2 + 2)/3$ does not by itself determine the behaviour.
14. **(Application)** *Beyond the course.* A patient takes 10 mg of a drug each morning, and overnight the body eliminates half of the drug present. The amount right after the $n$-th dose satisfies $c_1 = 10$ and $c_{n+1} = \frac12 c_n + 10$. (a) Show that $c_n - 20 = \left(\frac12\right)^{n-1}(c_1 - 20)$ and conclude that $c_n \to 20$. (b) Show that the same limit is reached for any starting amount $c_1 \ge 0$. (c) From which dose on is the amount within 0.1 mg of 20 mg?
15. **(Proof)** (Assignment 4, Problem 1.) Using the definition of closed sets (complement open): (a) prove that $[a, b]$ is closed for $a < b$; (b) decide whether $\mathbb{Z}$ is closed; (c) decide whether $\mathbb{Q}$ is closed. Prove your claims.
16. **(Proof)** (Assignment 4, Problem 2.) Using complements and De Morgan's laws (Chapter 1), prove that an arbitrary intersection of closed sets is closed and a finite union of closed sets is closed. Show that the union of the closed sets $F_n = [\frac1n, 1]$, $n \in \mathbb{N}$, is not closed.
17. **(Proof)** (a) Let $A \subset \mathbb{R}$ be nonempty and bounded below, and let $b_0$ be a lower bound of $A$. Prove that $b_0 = \inf A$ if and only if there is a sequence of elements of $A$ converging to $b_0$. (b) Use (a) to find $\inf\{\frac1n + \frac1m \mid n, m \in \mathbb{N}\}$.
18. **(Proof)** (Assignment 4, Problem 7(b).) Let $E \subset \mathbb{R}$ be nonempty and let $C$ be the set of cluster points of $E$. Prove that $C$ is closed.

### Solutions

> **Solution 4.1**
>
> (a) Equivalent. If $x_n \to x$ then "$< \varepsilon$" implies "$\le \varepsilon$". Conversely, given $\varepsilon > 0$, apply (a) with $\varepsilon/2$: from some $M$ on, $\lvert x_n - x \rvert \le \varepsilon/2 < \varepsilon$.
>
> (b) Not equivalent. It forces $\lvert x_n - x \rvert < \varepsilon$ for all $\varepsilon > 0$ and all $n \ge M$, so $x_n = x$ for $n \ge M$ by Theorem 4.2: the sequence is eventually constant. The sequence $1/n$ converges to 0 but does not satisfy (b).
>
> (c) Equivalent. Convergence gives, for the tolerance $2\varepsilon$, an $M$ with $\lvert x_n - x \rvert < 2\varepsilon$ for $n \ge M$, hence for $n > M$. Conversely, given $\varepsilon$, apply (c) to $\varepsilon/2$: there is $M$ with $\lvert x_n - x \rvert < \varepsilon$ for all $n > M$, i.e. for all $n \ge M + 1$.
>
> (d) Equivalent. Convergence implies (d) by taking $\varepsilon = 1/k$. Conversely, given $\varepsilon > 0$, the Archimedean property gives $k$ with $1/k < \varepsilon$; the $M$ from (d) for this $k$ gives $\lvert x_n - x \rvert < 1/k < \varepsilon$ for $n \ge M$.
>
> (e) Not equivalent. For $x_n = (-1)^n$ and $x = 1$, $\lvert x_n - 1 \rvert = 0$ for every even $n$, so (e) holds, but $(-1)^n$ diverges. Statement (e) describes something weaker: $x$ is the limit of some subsequence.

> **Solution 4.2**
>
> $x_n - 2 = \dfrac{2n + 1 - 2n - 6}{n + 3} = \dfrac{-5}{n + 3}$, so $\lvert x_n - 2 \rvert = \dfrac{5}{n + 3}$, which decreases in $n$.
>
> $\varepsilon = 0.1$: $\frac{5}{n+3} < 0.1 \iff n + 3 > 50 \iff n > 47$. The smallest $M$ is $48$ (at $n = 47$ the distance is exactly $0.1$, which is not $< 0.1$).
>
> $\varepsilon = 0.01$: $n + 3 > 500 \iff n > 497$, so $M = 498$.
>
> *Proof.* Let $\varepsilon > 0$ and choose $M \in \mathbb{N}$ with $M > 5/\varepsilon$. For $n \ge M$: $\lvert x_n - 2 \rvert = \frac{5}{n+3} < \frac5n \le \frac5M < \varepsilon$. $\blacksquare$

> **Solution 4.3**
>
> For $n \ge 1$, dropping the positive terms $20n^2$ and $2020$ from the denominator gives $20n^2 + 20n + 2020 \ge 20n > 0$. So $0 < \frac{1}{20n^2 + 20n + 2020} \le \frac{1}{20n}$.
>
> Let $\varepsilon > 0$ and choose $M \in \mathbb{N}$ with $M > \frac{1}{20\varepsilon}$. For $n \ge M$,
>
> $\displaystyle \left\lvert \frac{1}{20n^2 + 20n + 2020} - 0 \right\rvert \le \frac{1}{20n} \le \frac{1}{20M} < \varepsilon . \qquad\blacksquare$
>
> For instance, $\varepsilon = 10^{-4}$ gives $M = 501$; at $n = 501$ the term is $1/(5020020 + 10020 + 2020) = 1/5032060 \approx 1.99 \times 10^{-7}$.

> **Solution 4.4**
>
> Scratch work: $\dfrac{10n^2}{n^2 + 16n + 1} - 10 = \dfrac{10n^2 - 10n^2 - 160n - 10}{n^2 + 16n + 1} = \dfrac{-(160n + 10)}{n^2 + 16n + 1}$, so
>
> $\displaystyle \left\lvert \frac{10n^2}{n^2 + 16n + 1} - 10 \right\rvert = \frac{160n + 10}{n^2 + 16n + 1} \le \frac{160n + 10n}{n^2} = \frac{170}{n} .$
>
> *Proof.* Let $\varepsilon > 0$ and choose $M \in \mathbb{N}$ with $M > 170/\varepsilon$. For $n \ge M$ the displayed estimate gives a distance at most $170/n \le 170/M < \varepsilon$. $\blacksquare$
>
> Sanity check: $\varepsilon = 1$ gives $M = 171$; the distance at $n = 171$ is $27370/31978 \approx 0.856 < 1$.

> **Solution 4.5**
>
> Combine: $\dfrac{n^2 - 3}{2n^2 - 7n} - \dfrac12 = \dfrac{2(n^2 - 3) - (2n^2 - 7n)}{2(2n^2 - 7n)} = \dfrac{7n - 6}{2n(2n - 7)}$. (The denominator $2n^2 - 7n = n(2n - 7)$ is never 0 for $n \in \mathbb{N}$, since $2n = 7$ has no integer solution.)
>
> For $n \ge 7$ we have $2n - 7 \ge n$, so $2n(2n - 7) \ge 2n^2 > 0$; also $0 < 7n - 6 < 7n$. Hence for $n \ge 7$,
>
> $\displaystyle \left\lvert \frac{n^2 - 3}{2n^2 - 7n} - \frac12 \right\rvert = \frac{7n - 6}{2n(2n - 7)} \le \frac{7n}{2n^2} = \frac{7}{2n} .$
>
> *Proof.* Let $\varepsilon > 0$. Choose $M \in \mathbb{N}$ with $M \ge 7$ and $M > \frac{7}{2\varepsilon}$. For $n \ge M$ the estimate applies and gives distance at most $\frac{7}{2n} \le \frac{7}{2M} < \varepsilon$. $\blacksquare$
>
> For $\varepsilon = 0.01$: $\frac{7}{2 \cdot 0.01} = 350$, so $M = 351$. At $n = 351$ the distance is $\frac{2451}{2 \cdot 351 \cdot 695} = \frac{2451}{487890} \approx 0.00502$.

> **Solution 4.6**
>
> (a) First, $\frac{n}{n+1} = \frac{1}{1 + 1/n} \to \frac{1}{1 + 0} = 1$ by the limit laws. The even-indexed subsequence is $x_{2k} = \frac{2k}{2k+1}$, a subsequence of $\frac{n}{n+1}$ (take $n_k = 2k$), so it converges to 1 by Theorem 4.8. The odd-indexed subsequence is $x_{2k-1} = -\frac{2k-1}{2k}$, which converges to $-1$ by the same reasoning and the constant-multiple law. Two subsequences with different limits force divergence (Theorem 4.8 and uniqueness of limits).
>
> (b) Let $x \in \mathbb{R}$, $\varepsilon_0 = \frac12$, and $M \in \mathbb{N}$. The terms $x_M$ and $x_{M+1}$ have opposite signs, so
>
> $\displaystyle \lvert x_M - x_{M+1} \rvert = \frac{M}{M+1} + \frac{M+1}{M+2} \ge \frac12 + \frac23 > 1 ,$
>
> since $\frac{n}{n+1}$ increases in $n$ (from $\frac{n}{n+1} = 1 - \frac{1}{n+1}$). By the triangle inequality, $1 < \lvert x_M - x \rvert + \lvert x - x_{M+1} \rvert$, so one of the two distances exceeds $\frac12$. Take $n = M$ or $n = M + 1$ accordingly: then $n \ge M$ and $\lvert x_n - x \rvert > \frac12 = \varepsilon_0$. So $x_n \not\to x$ for every $x$.

> **Solution 4.7**
>
> (a) $\{x_n\}$ is unbounded if for every $B \ge 0$ there is $n \in \mathbb{N}$ with $\lvert x_n \rvert > B$.
>
> (b) Since $n + 1 \le 2n$, $\frac{n^2}{n+1} \ge \frac{n^2}{2n} = \frac n2$. Given $B \ge 0$, choose $n \in \mathbb{N}$ with $n > 2B$ (Archimedean property). Then $\lvert x_n \rvert \ge \frac n2 > B$. So $\{x_n\}$ is unbounded, and by the contrapositive of Theorem 4.4 it diverges.
>
> (c) Let $x_n = n$ for even $n$ and $x_n = 0$ for odd $n$. It is unbounded (the even terms exceed any $B$), and the odd-indexed subsequence $0, 0, 0, \ldots$ converges to 0.

> **Solution 4.8**
>
> $x_n - 1 = \frac{n - \cos n - n}{n} = -\frac{\cos n}{n}$, so $0 \le \lvert x_n - 1 \rvert = \frac{\lvert \cos n \rvert}{n} \le \frac1n$. Since $\frac1n \to 0$, the squeeze theorem gives $\lvert x_n - 1 \rvert \to 0$, and Theorem 4.10 gives $x_n \to 1$.
>
> Equivalently, $1 - \frac1n \le x_n \le 1 + \frac1n$, and both outer sequences tend to 1.
>
> Sanity check: $\cos 10 \approx -0.83907$, so $x_{10} = (10 + 0.83907)/10 \approx 1.0839$, within $\frac1{10}$ of 1.

> **Solution 4.9**
>
> Let $x = \lim x_n$. We prove "$x_n^k \to x^k$" by induction on $k$. For $k = 1$ it is the hypothesis. Suppose $x_n^k \to x^k$. Then $x_n^{k+1} = x_n^k \cdot x_n$, a product of two convergent sequences, so by the product law (Theorem 4.12, part 3) $x_n^{k+1} \to x^k \cdot x = x^{k+1}$. By induction the claim holds for all $k \in \mathbb{N}$.
>
> Example: $x_n = (-1)^n$ diverges (Theorem 4.1), but $x_n^2 = 1$ for all $n$, which converges to 1.

> **Solution 4.10**
>
> Apply the definition with $\varepsilon = x/2 > 0$: there is $M$ with $\lvert x_n - x \rvert < x/2$ for $n \ge M$. Then $x_n > x - x/2 = x/2$ for those $n$.
>
> Example: $x_n = 1/n > 0$ for all $n$, but $\lim x_n = 0$. There is no contradiction: the first part assumes the *limit* is positive and concludes the *terms* are eventually positive. Positive terms only give a nonnegative limit (Theorem 4.11), because strict inequalities may become equalities in the limit.

> **Solution 4.11**
>
> Write $\lvert x_n^2 - 9 \rvert = \lvert x_n - 3 \rvert\, \lvert x_n + 3 \rvert$. If $\lvert x_n - 3 \rvert < 1$ then $2 < x_n < 4$, so $5 < x_n + 3 < 7$ and $\lvert x_n + 3 \rvert < 7$.
>
> *Proof.* Let $\varepsilon > 0$. Choose $M_1$ with $\lvert x_n - 3 \rvert < 1$ for $n \ge M_1$, and $M_2$ with $\lvert x_n - 3 \rvert < \varepsilon/7$ for $n \ge M_2$. For $n \ge M = \max\{M_1, M_2\}$: $\lvert x_n^2 - 9 \rvert < \frac{\varepsilon}{7} \cdot 7 = \varepsilon$. $\blacksquare$
>
> Numbers: $x_n = 3 + \frac2n$. $M_1$: $\frac2n < 1 \iff n \ge 3$. $M_2$: $\frac2n < \frac{0.01}{7} \iff n > 1400$, so $M_2 = 1401$. The method gives $M = 1401$. Exactly, $x_n^2 - 9 = \frac{12}{n} + \frac{4}{n^2}$, which decreases in $n$; at $n = 1200$ it is $0.01 + 0.0000028 > 0.01$, and at $n = 1201$ it is about $0.0099944 < 0.01$. So the smallest valid $M$ is $1201$.

> **Solution 4.12**
>
> Let $\varepsilon > 0$. There is $K_1$ with $\lvert x_{2k} - L \rvert < \varepsilon$ for $k \ge K_1$, and $K_2$ with $\lvert x_{2k-1} - L \rvert < \varepsilon$ for $k \ge K_2$. Let $M = \max\{2K_1, 2K_2 - 1\}$ and $n \ge M$. If $n$ is even, $n = 2k$ with $k = n/2 \ge K_1$, so $\lvert x_n - L \rvert < \varepsilon$. If $n$ is odd, $n = 2k - 1$ with $k = (n+1)/2 \ge (2K_2 - 1 + 1)/2 = K_2$, so again $\lvert x_n - L \rvert < \varepsilon$. Hence $x_n \to L$. $\blacksquare$
>
> For the example: $x_{2k} = \frac{1}{2k} \to 0$ and $x_{2k-1} = \frac{1}{(2k-1)^2} \to 0$ (both are subsequences of sequences tending to 0: $\frac1n$ and $\frac1{n^2}$). So $x_n \to 0$.

> **Solution 4.13**
>
> (a) $x_2 = \frac{0 + 2}{3} = \frac23$, $x_3 = \frac{4/9 + 2}{3} = \frac{22}{27} \approx 0.8148$, $x_4 = \frac{(22/27)^2 + 2}{3} = \frac{484/729 + 1458/729}{3} = \frac{1942}{2187} \approx 0.8880$.
>
> (b) Induction: $x_1 = 0 \in [0, 1)$. If $0 \le x_n < 1$, then $0 \le x_n^2 < 1$, so $\frac23 \le x_{n+1} < 1$; in particular $0 \le x_{n+1} < 1$. Increasing: $x_{n+1} - x_n = \frac{x_n^2 - 3x_n + 2}{3} = \frac{(x_n - 1)(x_n - 2)}{3}$, and for $x_n < 1$ both factors are negative, so the difference is positive.
>
> (c) Increasing and bounded above by 1, so $x_n \to L$ with $0 \le L \le 1$ (monotone convergence theorem, Theorem 4.5; the bounds $0 \le L \le 1$ come from Theorem 4.11). The tail $x_{n+1} \to L$, while $\frac{x_n^2 + 2}{3} \to \frac{L^2 + 2}{3}$ by the limit laws. So $L = \frac{L^2 + 2}{3}$, i.e. $L^2 - 3L + 2 = (L - 1)(L - 2) = 0$. Since $L \le 1$, $L = 1$.
>
> (d) If $x_1 = 3$: by induction $x_n \ge 3$ (if $x_n \ge 3$ then $x_{n+1} \ge 11/3 > 3$), and then $x_{n+1} - x_n = \frac{(x_n - 1)(x_n - 2)}{3} \ge \frac{2 \cdot 1}{3} = \frac23$. So $x_n \ge 3 + \frac23 (n - 1)$, which is unbounded; the sequence diverges. The equation $L = \frac{L^2 + 2}{3}$ only says what a limit would have to be *if one exists*; it has two solutions, and whether either is reached depends on the starting value. Convergence must be proved first.

> **Solution 4.14**
>
> (a) Let $d_n = c_n - 20$. Then $d_{n+1} = \frac12 c_n + 10 - 20 = \frac12 (c_n - 20) = \frac12 d_n$, so by induction $d_n = \left(\frac12\right)^{n-1} d_1$. With $c_1 = 10$, $d_1 = -10$. By Theorem 4.7, $\left(\frac12\right)^{n} \to 0$; its tail-shifted version $\left(\frac12\right)^{n-1} = 2 \cdot \left(\frac12\right)^{n}$ also tends to 0 (constant-multiple law). So $d_n \to 0$ and $c_n = 20 + d_n \to 20$.
>
> (b) The formula $d_n = \left(\frac12\right)^{n-1} (c_1 - 20)$ holds for any $c_1$, and the constant-multiple law gives $d_n \to 0$ whatever the constant $c_1 - 20$ is. So $c_n \to 20$ for every starting amount.
>
> (c) $\lvert c_n - 20 \rvert = 10 \cdot \left(\frac12\right)^{n-1} < 0.1 \iff \left(\frac12\right)^{n-1} < 0.01$. Since $\left(\frac12\right)^6 = 0.015625$ and $\left(\frac12\right)^7 = 0.0078125$, this holds exactly when $n - 1 \ge 7$, i.e. from the 8th dose on ($c_8 = 19.921875$ mg, while $c_7 = 19.84375$ mg).

> **Solution 4.15**
>
> (a) $[a, b]^c = (-\infty, a) \cup (b, \infty)$. If $x < a$, let $\varepsilon = a - x > 0$; then $(x - \varepsilon, x + \varepsilon) = (2x - a, a) \subset (-\infty, a)$. If $x > b$, let $\varepsilon = x - b$; then $(x - \varepsilon, x + \varepsilon) = (b, 2x - b) \subset (b, \infty)$. So the complement is open and $[a, b]$ is closed.
>
> (b) $\mathbb{Z}$ is closed. Let $x \notin \mathbb{Z}$, and let $m = \lfloor x \rfloor$, the integer with $m < x < m + 1$. Take $\varepsilon = \min\{x - m, m + 1 - x\} > 0$. Then $(x - \varepsilon, x + \varepsilon) \subset (m, m+1)$, which contains no integer. So $\mathbb{Z}^c$ is open.
>
> (c) $\mathbb{Q}$ is not closed. Its complement $\mathbb{R} \setminus \mathbb{Q}$ contains $\sqrt 2$, and every interval $(\sqrt 2 - \varepsilon, \sqrt 2 + \varepsilon)$ contains a rational number by density of $\mathbb{Q}$ (Chapter 3). So no interval around $\sqrt 2$ lies in $\mathbb{Q}^c$; the complement is not open. (Section 4.11 gave the sequential version of this argument.)

> **Solution 4.16**
>
> *Intersections.* By De Morgan's law, $\left(\bigcap_\lambda F_\lambda\right)^c = \bigcup_\lambda F_\lambda^c$. Each $F_\lambda^c$ is open, and any union of open sets is open (if $x$ is in the union, it is in some $F_\mu^c$, which contains an interval around $x$, and that interval lies in the union). So the complement of the intersection is open, and the intersection is closed.
>
> *Finite unions.* By De Morgan, $\left(\bigcup_{m=1}^{k} F_m\right)^c = \bigcap_{m=1}^{k} F_m^c$. Let $x$ be in this intersection. For each $m$ there is $\varepsilon_m > 0$ with $(x - \varepsilon_m, x + \varepsilon_m) \subset F_m^c$. Let $\varepsilon = \min\{\varepsilon_1, \ldots, \varepsilon_k\}$, which is positive because it is the minimum of finitely many positive numbers. Then $(x - \varepsilon, x + \varepsilon)$ lies in every $F_m^c$, hence in the intersection. So the complement is open and the union is closed.
>
> *Counterexample.* $\bigcup_n [\frac1n, 1] = (0, 1]$: every $t \in (0, 1]$ lies in $[\frac1n, 1]$ once $\frac1n \le t$, and 0 lies in none. $(0, 1]$ is not closed, since $\frac1n \to 0 \notin (0, 1]$. The finite-union proof breaks because the minimum of infinitely many positive radii can be 0.

> **Solution 4.17**
>
> (a) ($\Rightarrow$) If $b_0 = \inf A$, then for each $n$, $b_0 + \frac1n$ is not a lower bound, so there is $a_n \in A$ with $b_0 \le a_n < b_0 + \frac1n$. By the squeeze theorem $a_n \to b_0$. ($\Leftarrow$) If $a_n \in A$ and $a_n \to b_0$, let $c$ be any lower bound of $A$. Then $c \le a_n$ for all $n$, so $c \le b_0$ by Theorem 4.11. So $b_0$ is the greatest lower bound. (Alternatively, apply Theorem 4.18 to $-A$.)
>
> (b) Let $A = \{\frac1n + \frac1m \mid n, m \in \mathbb{N}\}$. Every element is positive, so 0 is a lower bound. Taking $n = m$ gives the elements $\frac2n \in A$, and $\frac2n \to 0$. By (a), $\inf A = 0$. (Note $0 \notin A$: the infimum is not attained.)

> **Solution 4.18**
>
> We show $C^c$ is open. Let $x \notin C$. By the negation of Definition 4.7, there is $\varepsilon > 0$ such that $(x - \varepsilon, x + \varepsilon) \cap (E \setminus \{x\}) = \emptyset$: the interval $I = (x - \varepsilon, x + \varepsilon)$ contains no point of $E$ except possibly $x$ itself.
>
> We claim $I \subset C^c$. The point $x$ is not in $C$ by assumption. Let $y \in I$ with $y \ne x$, and put $\delta = \min\{\lvert y - x \rvert,\ \varepsilon - \lvert y - x \rvert\} > 0$. The interval $(y - \delta, y + \delta)$ lies inside $I$ (because $\delta \le \varepsilon - \lvert y - x \rvert$) and does not contain $x$ (because $\delta \le \lvert y - x \rvert$). So it contains no point of $E$ at all, and in particular no point of $E \setminus \{y\}$. Hence $y$ is not a cluster point.
>
> So every $x \in C^c$ has an interval around it inside $C^c$; $C^c$ is open and $C$ is closed. $\blacksquare$
>
> (A sequential proof is also possible: if $c_n \in C$ and $c_n \to c$, pick for each $n$ a point $e_n \in E$ with $0 < \lvert e_n - c_n \rvert < \frac1n$ and $e_n \neq c$, which is possible because each $c_n$ is a cluster point and every interval around it holds infinitely many points of $E$. Then $e_n \to c$ and Theorem 4.20 shows $c \in C$.)

## 4.14 Summary

A sequence converges to $x$ when, for every tolerance $\varepsilon > 0$, all terms from some index $M$ on lie within $\varepsilon$ of $x$. The order of the quantifiers is the content of the definition: $M$ may depend on $\varepsilon$, and must work for every later term. To prove convergence, bound $\lvert x_n - x \rvert$ above by something simpler, typically $C/n$, and choose $M$ by the Archimedean property; the $M$ need not be optimal. To disprove it, negate: find one bad $\varepsilon_0$ such that terms at distance at least $\varepsilon_0$ appear beyond every $M$, for every candidate $x$, or find two subsequences with different limits, or show the sequence is unbounded.

Limits are unique and convergent sequences are bounded. Bounded monotone sequences converge to their supremum or infimum, which proves convergence without knowing the limit and makes recursions tractable. Subsequences and tails inherit limits. The squeeze theorem, the order properties and the limit laws for sums, multiples, products, quotients, powers, square roots and absolute values let us compute limits without returning to $\varepsilon$ each time. Finally, sequences describe sets: a set is closed exactly when it contains the limits of its convergent sequences, a supremum is a limit of elements, and a cluster point is a limit of elements different from itself.

- Definition: $x_n \to x \iff \forall \varepsilon > 0\ \exists M\ \forall n \ge M:\ \lvert x_n - x \rvert < \varepsilon$. Negation: $\exists \varepsilon_0 > 0\ \forall M\ \exists n \ge M:\ \lvert x_n - x \rvert \ge \varepsilon_0$.
- Proof recipe: let $\varepsilon > 0$; choose $M$ (from scratch work bounding $\lvert x_n - x \rvert \le C/n$); verify for all $n \ge M$.
- $\lvert x - y \rvert < \varepsilon$ for all $\varepsilon > 0$ implies $x = y$; limits are unique; convergent implies bounded, not conversely.
- Monotone and bounded implies convergent, with limit $\sup$ (increasing) or $\inf$ (decreasing). $c^n \to 0$ for $0 < c < 1$; $c^n$ is unbounded for $c > 1$.
- Subsequences of a convergent sequence converge to the same limit; two subsequential limits that differ prove divergence.
- Squeeze: $a_n \le x_n \le b_n$, $a_n, b_n \to x$ implies $x_n \to x$. $x_n \to x \iff \lvert x_n - x \rvert \to 0$.
- Limits preserve $\le$, but turn $<$ into $\le$. Limit laws: sums, multiples, products, quotients (nonzero limit), powers, polynomials, $\sqrt{\ }$, $\lvert \cdot \rvert$.
- $F$ closed $\iff$ $F$ contains every limit of a convergent sequence in $F$ $\iff$ $F$ contains its cluster points. $\sup A$ is a limit of elements of $A$; closed sets bounded above contain their supremum.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 6, "The Uncountability of the Real Numbers" (lecture notes, final part): the remark that analysis is the study of limits, Definitions 10, 11 and 13 (sequence, bounded sequence, convergence), the remark that a sequence is not a set, Negation 14, Theorems 15 and 16 (uniqueness of limits and the "smaller than every $\varepsilon$" lemma; Theorems 4.2 and 4.3 here).
- Lecture 7, "Convergent Sequences of Real Numbers" (lecture notes and video transcript): the negation of convergence and its picture, the example $1/(n^2 + 30n + 1)$ and the "replace by something bigger" scratch work, the divergence of $(-1)^n$, boundedness of convergent sequences and the converse question, monotone sequences and Theorems 6 and 7, geometric sequences (video), subsequences, Question 9 on the primes, Theorem 10, Remark 11 and Notation 12 (DNC).
- Lecture 8, "The Squeeze Theorem and Operations Involving Convergent Sequences" (lecture notes and video transcript): Theorems 1 and 3 (squeeze theorem, $\lvert x_n - x \rvert \to 0$), Example 4 ($n^2/(n^2+n+1)$), Theorem 6 (order), Theorem 8 (limit laws) with proofs, Remark 9 (powers), Theorem 10 and Remark 11 (square roots and the casework), Theorem 12 (absolute values), Theorem 13 (geometric sequences).
- Assignment 3, Problem 6 (Exercise 4.3).
- Assignment 4: Problem 1 (Exercise 4.15 and Section 4.11), Problem 2 (Theorem 4.17 and Exercise 4.16), Problem 3 (Theorem 4.16, forward direction), Problems 4 and 5 (Lebl Exercises 2.2.3 and 2.2.5; Exercises 4.9 and 4.8), Problem 6 (Theorem 4.18), Problem 7 (Definition 4.7, Theorem 4.20 and Exercise 4.18).
- Midterm Exam: Problem 2 (sequential characterisation of closed sets, Theorem 4.16 reverse direction) and Problem 3(a) (Exercise 4.4).
- Recitation 4: limits of polynomials and the estimate $\lvert a_n^i - a^i \rvert \le iB^{i-1}\lvert a_n - a \rvert$ (Theorem 4.15).
- Recitation 5: the renaming of $\varepsilon'$ as $\delta$ and Example 3 on cube roots (Worked example 4.12).
- Recitation 3: the ordered set of polynomials without the Archimedean property (Section 4.2).
- Recitation 6: Problem 4 on the closedness of the set of cluster points (Exercise 4.18), and the remarks that sets can be both or neither open and closed, and that closedness can be tested with sequences.
- Recitation: Midterm Exam Review: Problem 6 (closed bounded sets contain their supremum; Corollary 4.19) and Problem 7 (explicit reciprocal limit; the method of Worked example 4.10), and the list of ways to prove convergence.

Supplementary (assigned reading in Assignment 4): Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 2.1 "Sequences and limits" (Definitions 2.1.1, 2.1.2, 2.1.9, 2.1.14, 2.1.16; Examples 2.1.5, 2.1.18; Propositions 2.1.6, 2.1.7, 2.1.10, 2.1.13, 2.1.15, 2.1.17) and Section 2.2 "Facts about limits of sequences" (Lemma 2.2.1, Lemma 2.2.3 and Corollary 2.2.4 with the warning about strict inequalities, Propositions 2.2.5 to 2.2.7, Example 2.2.9, Exercises 2.2.3 and 2.2.5). Lebl also lists the cluster points of $(0,1)$ and $\mathbb{Q}$ used in Section 4.12 (Section 3.1).

Author-supplied (beyond the course): the rod-machine and climber analogies; Worked examples 4.1 to 4.9, 4.11, 4.13 to 4.15 and the numbers in 4.10 and 4.12; the sequential proofs of Theorem 4.17 and Corollary 4.19; Theorem 4.21; the reverse-triangle-inequality remark; the limit-law proof that $c^n \to 0$; Exercises 4.1, 4.2, 4.5 to 4.7, 4.10 to 4.14, 4.17; the drug-dosing application (Exercise 4.14), the Basel-problem value $\pi^2/6$, the field-of-fractions remark, and the remark on numerical algorithms.
