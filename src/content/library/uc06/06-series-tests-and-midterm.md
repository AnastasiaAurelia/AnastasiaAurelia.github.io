## 6.1 Terms that shrink to zero are not enough

Chapter 5 ended with a one-way street. If a series $\sum x_n$ converges, then its terms satisfy $x_n \to 0$ (Theorem 5.18, the term test). Lecture 11 of 18.100A opens by asking whether the street runs the other way: if $x_n \to 0$, must $\sum x_n$ converge? Rodriguez remarks that most students have met the answer in a calculus class. The answer is no, and the counterexample is the series built from the most familiar sequence that tends to zero.

The question matters because almost every series you will meet in analysis, physics or probability has terms that tend to zero, and almost none of them can be summed in closed form. We need tools that decide convergence *without* finding the sum. Chapter 5 supplied two such tools: the Cauchy criterion (Theorem 5.17) and, for nonnegative terms, the bounded partial sums test (Theorem 5.21). This chapter builds a whole toolbox on top of them: absolute convergence, the comparison test, the $p$-series, the limit comparison test, the ratio test, the root test and the alternating series theorem. At the end we use the toolbox to find exactly which real numbers $x$ make a power-type series such as $\sum (x+2)^n / (\sqrt n\, 3^n)$ converge, and we look at the midterm exam that closes the first half of the course.

### The harmonic series

> **Theorem 6.1 (the harmonic series diverges; Lecture 11, Theorem 3)**
>
> The series $\displaystyle\sum_{n=1}^\infty \frac1n$ diverges, although $\frac1n \to 0$.

The series $\sum \frac1n$ is called the **harmonic series**. Write its partial sums as $s_m = \sum_{n=1}^m \frac1n = 1 + \frac12 + \cdots + \frac1m$. The terms are positive, so $\{s_m\}$ is increasing, and by Theorem 5.21 the series converges exactly when $\{s_m\}$ is bounded. So we must show that the partial sums are unbounded. The trick in the lecture notes is to look only at the partial sums whose index is a power of 2, and to cut those sums into blocks.

**Proof.** Fix $\ell \in \mathbb{N}$ and look at $s_{2^\ell}$. Group the terms after the first into blocks, the $\lambda$-th block running from $n = 2^{\lambda-1} + 1$ to $n = 2^\lambda$:

$$
s_{2^\ell} = 1 + \underbrace{\tfrac12}_{\lambda = 1} + \underbrace{\left(\tfrac13 + \tfrac14\right)}_{\lambda = 2} + \underbrace{\left(\tfrac15 + \tfrac16 + \tfrac17 + \tfrac18\right)}_{\lambda = 3} + \cdots + \underbrace{\left(\tfrac{1}{2^{\ell-1}+1} + \cdots + \tfrac{1}{2^\ell}\right)}_{\lambda = \ell} = 1 + \sum_{\lambda=1}^{\ell} \sum_{n = 2^{\lambda-1}+1}^{2^\lambda} \frac1n .
$$

Each block is easy to estimate from below. In the $\lambda$-th block every index satisfies $n \le 2^\lambda$, so every term satisfies $\frac1n \ge \frac{1}{2^\lambda}$. The number of terms in the block is the last index minus the first index plus one:

$$
2^\lambda - (2^{\lambda-1} + 1) + 1 = 2^\lambda - 2^{\lambda-1} = 2^{\lambda-1}(2 - 1) = 2^{\lambda-1} .
$$

So the $\lambda$-th block is at least (number of terms) times (smallest term), that is

$$
\sum_{n = 2^{\lambda-1}+1}^{2^\lambda} \frac1n \;\ge\; 2^{\lambda-1} \cdot \frac{1}{2^\lambda} = \frac12 .
$$

Adding the $\ell$ blocks,

$$
s_{2^\ell} \;\ge\; 1 + \sum_{\lambda=1}^{\ell} \frac12 = 1 + \frac{\ell}{2} .
$$

Given any $B \ge 0$, choose $\ell \in \mathbb{N}$ with $\ell > 2B$ (Archimedean property); then $s_{2^\ell} > 1 + B > B$. So $\{s_m\}$ is unbounded, hence not convergent (Theorem 4.4), and the harmonic series diverges. $\blacksquare$

Check the estimate on real numbers. For $\ell = 2$ the bound says $s_4 \ge 2$; in fact $s_4 = 1 + \frac12 + \frac13 + \frac14 = \frac{25}{12} \approx 2.083$. For $\ell = 10$ it says $s_{1024} \ge 6$; a computer gives $s_{1024} \approx 7.509$. The bound is crude, but crude is enough: it grows without limit.

Figure f6-1 shows the blocks. Each bar is one term $\frac1n$, the bars are grouped into the blocks $\lambda = 1, 2, 3, 4$, and under each block a dashed rectangle of height $\frac{1}{2^\lambda}$ and the same width shows the lower estimate. Every dashed rectangle has area exactly $\frac12$. Notice that the blocks double in length while their terms halve, so each block contributes the same fixed amount, and infinitely many fixed amounts add up to infinity.

<!-- visual:f6-1 -->

How slowly does the harmonic series diverge? The first partial sum that exceeds 10 is $s_{12367}$, and the first one that exceeds 20 is $s_{272400600}$: more than 272 million terms. (These two indices come from direct computation; they are not in the course.) No numerical experiment of modest size could ever convince you that this series diverges. That is the first lesson of the chapter: **convergence of a series is a question about the infinite tail, and only proofs can answer it.**

> **Key idea: why the harmonic series fails**
>
> The terms $\frac1n$ shrink, but not fast enough. Doubling the number of terms you add, from $2^{\lambda-1}$ to $2^\lambda$, always adds at least $\frac12$ more. A series converges only if its terms shrink fast enough that the blocks of its tail can be made as small as we like (the Cauchy criterion); for $\sum \frac1n$ the blocks from $m+1$ to $2m$ never drop below $\frac12$.

An analogy may help: a staircase whose steps get shorter and shorter. If each step is half the height of the one before, the total height of the staircase is finite, like the geometric series $\sum 2^{-n} = 1$. If the $n$-th step has height $\frac1n$, the steps still shrink to nothing, but you climb forever. The analogy breaks in one place: real staircases have finitely many steps, and every finite staircase has a finite height. The whole question is about what happens after infinitely many steps, which no staircase can model.

## 6.2 Absolute and conditional convergence

### The problem: signs make series hard

The tests of Chapter 5 that need no $\varepsilon$ all assumed **nonnegative** terms. For such series the partial sums only increase, so there are just two possibilities: bounded (convergent) or unbounded (divergent). Series whose terms change sign can do subtler things. Their partial sums can stay bounded and still oscillate, like $\sum (-1)^n$ with partial sums $-1, 0, -1, 0, \ldots$; or they can converge only because positive and negative terms cancel each other with great precision.

The simplest way to deal with signs is to throw them away. Replace each term $x_n$ by its absolute value $\lvert x_n \rvert$ and ask whether the resulting nonnegative series converges. If it does, cancellation is not needed: the series converges by sheer smallness of its terms.

> **Definition 6.1 (absolute convergence; Lecture 11, Definition 7)**
>
> A series $\sum x_n$ **converges absolutely** if the series $\sum \lvert x_n \rvert$ converges.

The definition says nothing yet about $\sum x_n$ itself. The first theorem of this section fills that gap.

### Absolute convergence implies convergence

The proof uses the triangle inequality $\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert$ (Chapter 3) extended to any finite number of terms.

> **Lemma 6.1 (triangle inequality for finite sums)**
>
> For every $m \in \mathbb{N}$ and all real numbers $x_1, \ldots, x_m$,
>
> $\displaystyle \Big\lvert \sum_{n=1}^{m} x_n \Big\rvert \le \sum_{n=1}^{m} \lvert x_n \rvert .$

**Proof.** By induction on $m$. For $m = 1$ both sides equal $\lvert x_1 \rvert$. (The lecture notes start at $m = 2$, where the claim is the ordinary triangle inequality $\lvert x_1 + x_2 \rvert \le \lvert x_1 \rvert + \lvert x_2 \rvert$.) Suppose the claim holds for $m = \ell$. Then, using the ordinary triangle inequality for the two numbers $\sum_{n=1}^{\ell} x_n$ and $x_{\ell+1}$, followed by the induction hypothesis,

$$
\Big\lvert \sum_{n=1}^{\ell+1} x_n \Big\rvert = \Big\lvert \sum_{n=1}^{\ell} x_n + x_{\ell+1} \Big\rvert \le \Big\lvert \sum_{n=1}^{\ell} x_n \Big\rvert + \lvert x_{\ell+1} \rvert \le \sum_{n=1}^{\ell} \lvert x_n \rvert + \lvert x_{\ell+1} \rvert = \sum_{n=1}^{\ell+1} \lvert x_n \rvert .
$$

So the claim holds for $m = \ell + 1$, and by induction for all $m$. Nothing changes if the sum runs over any finite range of consecutive indices, for example $n = m+1, \ldots, \ell$, because that is just a renaming of the indices. $\blacksquare$

> **Theorem 6.2 (absolute convergence implies convergence; Lecture 11, Theorem 8)**
>
> If $\sum x_n$ converges absolutely, then $\sum x_n$ converges.

We do not know what the sum of $\sum x_n$ is, so we cannot check the definition of convergence directly. This is exactly the situation the Cauchy criterion was made for: it lets us prove convergence without a candidate for the limit.

**Proof.** Suppose $\sum \lvert x_n \rvert$ converges. Let $\varepsilon > 0$. A convergent series is Cauchy (Theorem 5.16), so by the Cauchy criterion (Theorem 5.17) applied to $\sum \lvert x_n \rvert$ there is $M_0 \in \mathbb{N}$ such that for all $\ell > m \ge M_0$,

$$
\sum_{n=m+1}^{\ell} \lvert x_n \rvert < \varepsilon .
$$

(The absolute value bars around this block are not needed, because its terms are nonnegative.) Choose $M = M_0$. For all $\ell > m \ge M$, Lemma 6.1 applied to the block of terms from $m+1$ to $\ell$ gives

$$
\Big\lvert \sum_{n=m+1}^{\ell} x_n \Big\rvert \le \sum_{n=m+1}^{\ell} \lvert x_n \rvert < \varepsilon .
$$

So $\sum x_n$ satisfies the Cauchy criterion, hence it is a Cauchy series, hence it converges (Theorem 5.16, which rests on the completeness of $\mathbb{R}$). $\blacksquare$

The proof is short, but notice where the weight lies. We proved convergence of $\sum x_n$ without ever naming its sum, and that is possible only because Cauchy sequences of real numbers converge. Inside the rational numbers the same argument would break at its last step: a series of rationals can satisfy the Cauchy criterion (for example, the partial sums $1, 1.4, 1.41, 1.414, \ldots$ of the decimal digits of $\sqrt2$) while its would-be sum, being irrational, does not exist in $\mathbb{Q}$.

Taking limits in Lemma 6.1 also bounds the sum.

> **Corollary 6.3 (triangle inequality for series; Lebl, Exercise 2.5.10)**
>
> If $\sum x_n$ converges absolutely, then $\displaystyle \Big\lvert \sum_{n=1}^{\infty} x_n \Big\rvert \le \sum_{n=1}^{\infty} \lvert x_n \rvert$.

**Proof.** Let $s_m = \sum_{n=1}^m x_n$ and $t_m = \sum_{n=1}^m \lvert x_n \rvert$. Both sequences converge (Theorem 6.2 for $\{s_m\}$), to $s$ and $t$ say. By Lemma 6.1, $\lvert s_m \rvert \le t_m$ for every $m$. Absolute values preserve limits (Theorem 4.14), so $\lvert s_m \rvert \to \lvert s \rvert$, and limits preserve order (Theorem 4.11), so $\lvert s \rvert \le t$. $\blacksquare$

> **Worked example 6.1: signs in a repeating pattern**
>
> Consider the series $\sum_{n=1}^\infty \frac{\varepsilon_n}{2^n}$ where the signs $\varepsilon_n \in \{1, -1\}$ follow the repeating pattern $+, -, -, +, +, -, -, +, \ldots$ (period 4, starting with $\varepsilon_1 = +1$). Does it converge, and what is its sum?
>
> *Absolute convergence.* $\big\lvert \frac{\varepsilon_n}{2^n} \big\rvert = \frac{1}{2^n}$, and $\sum_{n=1}^\infty \frac{1}{2^n} = \frac{1/2}{1 - 1/2} = 1$ is a convergent geometric series (Theorem 5.13). So the series converges absolutely, and by Theorem 6.2 it converges. By Corollary 6.3 its sum $s$ satisfies $\lvert s \rvert \le 1$.
>
> *The sum.* Since the series converges, its partial sums converge to $s$, and so does every subsequence of them (Theorem 4.8), in particular $s_4, s_8, s_{12}, \ldots$ One full period of four terms starting at $n = 4j + 1$ contributes
>
> $\displaystyle \frac{1}{2^{4j}}\left(\frac12 - \frac14 - \frac18 + \frac{1}{16}\right) = \frac{1}{16^j} \cdot \frac{8 - 4 - 2 + 1}{16} = \frac{3}{16} \cdot \frac{1}{16^j} .$
>
> So $s_{4k} = \frac{3}{16}\sum_{j=0}^{k-1} 16^{-j}$, a partial sum of a geometric series with ratio $\frac{1}{16}$. Letting $k \to \infty$,
>
> $\displaystyle s = \frac{3}{16} \cdot \frac{1}{1 - \frac{1}{16}} = \frac{3}{16} \cdot \frac{16}{15} = \frac15 .$
>
> Check: $s_4 = \frac12 - \frac14 - \frac18 + \frac1{16} = \frac{3}{16} = 0.1875$ and $s_8 = 0.1875 + \frac{3}{256} \approx 0.19922$, approaching $0.2$; and $\lvert \frac15 \rvert \le 1$, as Corollary 6.3 promised. The bound 1 is far from sharp because the signs cancel a lot.

### Conditional convergence

Is the converse of Theorem 6.2 true? Must a convergent series converge absolutely? No. The lecture notes (Remark 9) announce that

$$
\sum_{n=1}^\infty \frac{(-1)^n}{n} = -1 + \frac12 - \frac13 + \frac14 - \cdots
$$

converges, which we prove in Section 6.8. It does not converge absolutely, because $\big\lvert \frac{(-1)^n}{n} \big\rvert = \frac1n$ and the harmonic series diverges (Theorem 6.1).

> **Definition 6.2 (conditional convergence)**
>
> A series that converges but does not converge absolutely is said to **converge conditionally**.

Rodriguez describes absolutely convergent series as "not fickle": Section 6.9 proves that you can reorder their terms without changing the sum. Conditionally convergent series are fickle in the extreme: reordering $\sum \frac{(-1)^n}{n}$ can make it add up to any number you like. The distinction between the two kinds is therefore not a technicality; it decides which algebraic manipulations are safe.

> **Warning: what Theorem 6.2 does not say**
>
> Theorem 6.2 does not say that $\sum x_n$ and $\sum \lvert x_n \rvert$ have the same sum (in Worked example 6.1 they are $\frac15$ and 1). Nor does divergence of $\sum \lvert x_n \rvert$ imply divergence of $\sum x_n$: that is precisely conditional convergence. The only logical consequences are "absolutely convergent implies convergent" and its contrapositive "divergent implies not absolutely convergent".

## 6.3 The comparison test

### The problem: most series are not geometric

We can sum geometric series exactly, and we know the harmonic series diverges. Most series look like neither, for example $\sum \frac{1}{3^n + n}$ or $\sum \frac{1}{3n - 1}$. The idea of a comparison is the one you use when you estimate a bill: if every item costs less than a corresponding item on a list whose total you know is finite, your total is finite too. The lecture notes put it boldly (Remark 11): geometric series and the comparison test "imply everything". The later tests of this chapter are all, in the end, comparisons with a geometric series.

> **Theorem 6.4 (comparison test; Lecture 11, Theorem 10)**
>
> Suppose $0 \le x_n \le y_n$ for all $n \in \mathbb{N}$. Then:
>
> 1. if $\sum y_n$ converges, then $\sum x_n$ converges;
> 2. if $\sum x_n$ diverges, then $\sum y_n$ diverges.

**Proof.** Both series have nonnegative terms, so by Theorem 5.21 each converges exactly when its partial sums are bounded.

*Part 1.* Suppose $\sum y_n$ converges. Then its partial sums are bounded: there is $B \ge 0$ with $\sum_{n=1}^m y_n \le B$ for every $m \in \mathbb{N}$. Adding the inequalities $x_n \le y_n$ for $n = 1, \ldots, m$ gives, for every $m$,

$$
\sum_{n=1}^m x_n \le \sum_{n=1}^m y_n \le B .
$$

The partial sums of $\sum x_n$ are nonnegative and bounded by $B$, so $\sum x_n$ converges.

*Part 2.* Suppose $\sum x_n$ diverges. Then its partial sums are unbounded. Let $B \ge 0$. There is $m$ with $\sum_{n=1}^m x_n \ge B$, and for that $m$,

$$
\sum_{n=1}^m y_n \ge \sum_{n=1}^m x_n \ge B .
$$

So the partial sums of $\sum y_n$ are unbounded, and $\sum y_n$ diverges. (Part 2 is also just the contrapositive of part 1.) $\blacksquare$

The statement is easy to misuse, and Rodriguez spends time in Lecture 12 on the mistake. A comparison gives information only in two directions: **a bigger series that converges**, or **a smaller series that diverges**. Take $\sum \frac{1}{n^2 + 500 n}$. It is true that

$$
\frac{1}{n^2 + 500n} \le \frac{1}{500 n} \le \frac1n ,
$$

and $\sum \frac1n$ diverges. But the divergent series is the *bigger* one, and a series below a divergent series can do anything. The right comparison is with $\frac{1}{n^2}$: dropping $500n$ from the denominator makes the fraction bigger, so $\frac{1}{n^2 + 500n} \le \frac{1}{n^2}$, and Section 6.4 shows that $\sum \frac{1}{n^2}$ converges. So $\sum \frac{1}{n^2 + 500n}$ converges. (Exercise 6.4 finds its exact sum.)

### Three useful variants

The hypotheses of the comparison test can be relaxed in ways that are used constantly.

> **Corollary 6.5 (variants of the comparison test)**
>
> 1. (*Only the tail matters.*) If there are $N \in \mathbb{N}$ and $C > 0$ with $0 \le x_n \le C\,y_n$ for all $n \ge N$, and $\sum y_n$ converges, then $\sum x_n$ converges.
> 2. (*Divergence version.*) If $0 \le C\,y_n \le x_n$ for all $n \ge N$, with $C > 0$, and $\sum y_n$ diverges, then $\sum x_n$ diverges.
> 3. (*Absolute comparison.*) If $\lvert x_n \rvert \le y_n$ for all $n \ge N$ and $\sum y_n$ converges, then $\sum x_n$ converges absolutely, hence converges.

**Proof.** 1. By linearity (Theorem 5.15), $\sum C y_n$ converges. Changing or deleting finitely many terms does not affect convergence (Theorem 5.14), so we may apply Theorem 6.4 to the tails $\sum_{n \ge N} x_n$ and $\sum_{n \ge N} C y_n$, and then restore the first $N - 1$ terms. 2. If $\sum x_n$ converged, part 1 with the roles exchanged ($0 \le y_n \le \frac1C x_n$) would make $\sum y_n$ converge. 3. Part 1 applied to the nonnegative terms $\lvert x_n \rvert$ shows that $\sum \lvert x_n \rvert$ converges; then use Theorem 6.2. $\blacksquare$

> **Worked example 6.2: three comparisons**
>
> (a) $\sum_{n=1}^\infty \frac{1}{3^n + n}$. Since $3^n + n > 3^n > 0$, we have $0 < \frac{1}{3^n + n} < \frac{1}{3^n} = \left(\frac13\right)^n$. The geometric series $\sum_{n=1}^\infty \left(\frac13\right)^n = \frac{1/3}{1 - 1/3} = \frac12$ converges, so the series converges, with sum less than $\frac12$. (Numerically the sum is about $0.3921$.)
>
> (b) $\sum_{n=1}^\infty \frac{1}{3n - 1}$. For $n \ge 1$, $3n - 1 < 3n$, so $\frac{1}{3n - 1} > \frac{1}{3n} = \frac13 \cdot \frac1n$. Since $\sum \frac1n$ diverges, Corollary 6.5(2) with $C = \frac13$ shows that the series diverges.
>
> (c) $\sum_{n=1}^\infty \frac{\cos(n)}{2^n}$ (with $n$ in radians). The terms change sign irregularly, so we compare absolute values: $\left\lvert \frac{\cos n}{2^n} \right\rvert \le \frac{1}{2^n}$ because $\lvert \cos n \rvert \le 1$. By Corollary 6.5(3) the series converges absolutely, and by Corollary 6.3 its sum lies in $[-1, 1]$.

Part (c) shows how absolute convergence and comparison work as a team. Nothing is known about the pattern of signs of $\cos n$; it does not matter, because the terms are small enough in absolute value.

## 6.4 The p-series

### The family that calibrates all comparisons

To compare, we need a stock of series whose behaviour we know. Geometric series are one stock. The second, which the Midterm Exam Review recitation lists next to the geometric series as the two series "to remember", is the family of $p$-series $\sum \frac{1}{n^p}$.

> **Theorem 6.6 ($p$-series; Lecture 11, Theorem 12)**
>
> For $p \in \mathbb{R}$, the series $\displaystyle\sum_{n=1}^\infty \frac{1}{n^p}$ converges if and only if $p > 1$.

For real exponents we use the familiar properties of powers, as Chapter 5 does: $n^p > 0$, $n^{p}$ increases with $p$ when $n \ge 2$, $n^p$ increases with $n$ when $p > 0$, and $(ab)^p = a^p b^p$, $a^{p+q} = a^p a^q$.

**Proof.** ($\Rightarrow$) Suppose $p \le 1$. For every $n \in \mathbb{N}$ we have $n^p \le n^1 = n$ (since $n \ge 1$), so $\frac{1}{n^p} \ge \frac1n > 0$. The harmonic series diverges, so by the comparison test (part 2) $\sum \frac{1}{n^p}$ diverges. Hence if the series converges, then $p > 1$.

($\Leftarrow$) Suppose $p > 1$. We imitate the proof of Theorem 6.1, but now we estimate each dyadic block from *above*. Let $s_m = \sum_{n=1}^m n^{-p}$.

*Claim 1: for all $k \in \mathbb{N}$, $s_{2^k} \le 1 + \dfrac{1}{1 - 2^{1-p}}$.* Split $s_{2^k}$ into the first term and the blocks $\ell = 1, \ldots, k$, the $\ell$-th block running from $n = 2^{\ell-1} + 1$ to $2^\ell$. As in Theorem 6.1 the $\ell$-th block has $2^{\ell-1}$ terms. Each of its indices satisfies $n > 2^{\ell-1}$, so each term satisfies $n^{-p} < (2^{\ell-1})^{-p} = 2^{-p(\ell-1)}$. So the block is at most (number of terms) times (largest possible term):

$$
\sum_{n=2^{\ell-1}+1}^{2^\ell} \frac{1}{n^p} \le 2^{\ell-1} \cdot 2^{-p(\ell-1)} = 2^{(1-p)(\ell-1)} = \left(2^{1-p}\right)^{\ell-1} .
$$

Put $r = 2^{1-p}$. Since $p > 1$, the exponent $1 - p$ is negative, so $0 < r < 1$. Adding the blocks and reindexing with $j = \ell - 1$,

$$
s_{2^k} \le 1 + \sum_{\ell=1}^{k} r^{\ell-1} = 1 + \sum_{j=0}^{k-1} r^{j} \le 1 + \sum_{j=0}^{\infty} r^j = 1 + \frac{1}{1 - r} .
$$

The middle inequality holds because the infinite geometric series has nonnegative terms, so it is at least each of its partial sums (Theorem 5.21).

*Claim 2: the whole sequence $\{s_m\}$ is bounded.* Let $m \in \mathbb{N}$. Since $2^m > m$ (an induction from Chapter 1) and the partial sums increase,

$$
s_m \le s_{2^m} \le 1 + \frac{1}{1 - 2^{1-p}} .
$$

So the partial sums are bounded and, the terms being positive, the series converges by Theorem 5.21. $\blacksquare$

Check the bound for $p = 2$: it says every partial sum of $\sum \frac{1}{n^2}$ is at most $1 + \frac{1}{1 - 1/2} = 3$. Chapter 5 found the better bound 2 by telescoping, and the true sum (a famous result of Euler, far beyond this course) is $\frac{\pi^2}{6} \approx 1.645$. For $p = \frac32$ the bound is $1 + \frac{1}{1 - 2^{-1/2}} \approx 4.414$, while the true sum is about $2.612$. The proof does not try to be sharp; it only needs a bound that does not depend on $m$.

The proof also explains *why* $p = 1$ is the dividing line. In the $\ell$-th dyadic block there are $2^{\ell-1}$ terms of size roughly $2^{-p(\ell-1)}$, so the block contributes roughly $\left(2^{1-p}\right)^{\ell-1}$. The blocks therefore behave like a geometric series with ratio $2^{1-p}$, which converges exactly when $2^{1-p} < 1$, that is $p > 1$. At $p = 1$ every block contributes about the same amount, and the sum grows without bound. This "condensation" idea turns a $p$-series into a geometric series; it is a first glimpse of how geometric series really do lie underneath everything.

> **Key idea: the two benchmark families**
>
> Geometric: $\sum r^n$ converges if and only if $\lvert r \rvert < 1$. $p$-series: $\sum \frac{1}{n^p}$ converges if and only if $p > 1$. To decide a series of positive terms by comparison, find which benchmark its terms resemble for large $n$, then prove an inequality in the useful direction.

## 6.5 Limit comparison (Midterm Problem 5(a))

### The problem: inequalities in the wrong direction

Try to decide $\sum \frac{n + 1}{n^2 + 5}$ by comparison. For large $n$ the term behaves like $\frac{n}{n^2} = \frac1n$, so we expect divergence. To prove it with the comparison test we need an inequality $\frac{n+1}{n^2+5} \ge C \cdot \frac1n$, which requires a little algebra. For more complicated terms the algebra gets tedious, and it feels unnecessary: what matters is only that the terms are "about the same size" for large $n$. The limit comparison test makes this precise. Problem 5(a) of the 18.100A midterm asks for its proof.

> **Theorem 6.7 (limit comparison test; Midterm, Problem 5(a); Lebl, Exercise 2.5.11)**
>
> Suppose $a_n > 0$ and $b_n > 0$ for all $n \in \mathbb{N}$, and
>
> $\displaystyle \lim_{n \to \infty} \frac{a_n}{b_n} = L > 0 .$
>
> Then $\sum a_n$ converges if and only if $\sum b_n$ converges.

The idea is that eventually the ratio $a_n / b_n$ is trapped between two positive constants, so each sequence is at most a constant multiple of the other, and Corollary 6.5 applies in both directions. To trap the ratio, use the definition of convergence with a tolerance small enough to keep it away from zero: half of $L$ works.

**Proof.** Apply the definition of $\frac{a_n}{b_n} \to L$ with $\varepsilon = \frac{L}{2} > 0$: there is $N \in \mathbb{N}$ such that for all $n \ge N$,

$$
\left\lvert \frac{a_n}{b_n} - L \right\rvert < \frac L2, \qquad\text{that is}\qquad \frac{L}{2} < \frac{a_n}{b_n} < \frac{3L}{2} .
$$

Multiply through by $b_n > 0$ (this preserves the inequalities): for all $n \ge N$,

$$
\frac{L}{2}\, b_n < a_n < \frac{3L}{2}\, b_n .
$$

($\Leftarrow$) If $\sum b_n$ converges, then $0 < a_n \le \frac{3L}{2} b_n$ for $n \ge N$, and Corollary 6.5(1) with $C = \frac{3L}{2}$ shows that $\sum a_n$ converges.

($\Rightarrow$) If $\sum a_n$ converges, the left inequality gives $0 < b_n < \frac{2}{L} a_n$ for $n \ge N$, and Corollary 6.5(1) with $C = \frac{2}{L}$ shows that $\sum b_n$ converges. $\blacksquare$

The hypothesis $L > 0$ is where the proof needs $\varepsilon = \frac L2$ to be positive; for $L = 0$ only one direction survives (Exercise 6.9). Positivity of $a_n$ and $b_n$ makes the quotient defined and lets us multiply inequalities by $b_n$.

> **Worked example 6.3: limit comparison in both directions**
>
> (a) $\sum_{n=1}^\infty \frac{n+1}{n^2 + 5}$. Compare with $b_n = \frac1n$:
>
> $\displaystyle \frac{a_n}{b_n} = \frac{n(n+1)}{n^2 + 5} = \frac{n^2 + n}{n^2 + 5} = \frac{1 + \frac1n}{1 + \frac{5}{n^2}} \longrightarrow \frac{1 + 0}{1 + 0} = 1 > 0 ,$
>
> by the limit laws (Theorem 4.12) and $\frac1n \to 0$. Since $\sum \frac1n$ diverges, so does $\sum \frac{n+1}{n^2+5}$. (Numerically, at $n = 100$ the ratio is $\frac{10100}{10005} \approx 1.0095$.)
>
> (b) $\sum_{n=1}^\infty \frac{2n + 3}{n^3 - n + 4}$. The denominator is positive for every $n \ge 1$ (at $n = 1$ it is 4, and $n^3 - n = n(n-1)(n+1) \ge 0$), so the terms are positive. For large $n$ the term is about $\frac{2n}{n^3} = \frac{2}{n^2}$, so compare with $b_n = \frac{1}{n^2}$:
>
> $\displaystyle \frac{a_n}{b_n} = \frac{2n^3 + 3n^2}{n^3 - n + 4} = \frac{2 + \frac3n}{1 - \frac{1}{n^2} + \frac{4}{n^3}} \longrightarrow 2 > 0 .$
>
> Since $\sum \frac{1}{n^2}$ converges ($p = 2 > 1$), the series converges.

Choosing $b_n$ is the whole skill: keep the dominant power in the numerator and in the denominator, and discard everything else. The limit comparison test then certifies that the discarded parts do not matter.

## 6.6 The ratio test

### The problem: factorials and powers

Comparison needs a benchmark, and sometimes no benchmark is in sight. What should $\sum \frac{5^n}{n!}$ be compared with? Its numerator grows geometrically, its denominator faster than any geometric sequence, and guessing an inequality is awkward. The ratio test replaces guessing by a computation. It looks at how each term compares with the *previous* one. For a geometric series $\sum r^n$ the ratio of consecutive terms is always $r$, and the series converges when $\lvert r \rvert < 1$. The ratio test says that a series whose consecutive ratios *eventually* settle near a number below 1 behaves like a geometric series.

> **Theorem 6.8 (ratio test; Lecture 12, Theorem 1)**
>
> Suppose $x_n \ne 0$ for all $n$ and that the limit
>
> $\displaystyle L = \lim_{n \to \infty} \frac{\lvert x_{n+1} \rvert}{\lvert x_n \rvert}$
>
> exists. Then:
>
> 1. if $L < 1$, then $\sum x_n$ converges absolutely;
> 2. if $L > 1$, then $\sum x_n$ diverges.

Here $L$ is a limit of nonnegative numbers, so $L \ge 0$ (Theorem 4.11). As in the lecture, we prove part 2 first, because it is shorter.

**Proof of part 2.** Suppose $L > 1$. Apply the definition of convergence with $\varepsilon = L - 1 > 0$: there is $M_0 \in \mathbb{N}$ such that for all $n \ge M_0$,

$$
\frac{\lvert x_{n+1} \rvert}{\lvert x_n \rvert} > L - (L - 1) = 1, \qquad\text{so}\qquad \lvert x_{n+1} \rvert > \lvert x_n \rvert .
$$

By induction, $\lvert x_n \rvert \ge \lvert x_{M_0} \rvert$ for all $n \ge M_0$, and $\lvert x_{M_0} \rvert > 0$ because no term is zero. So no term beyond $M_0$ lies in the band $(-\varepsilon_0, \varepsilon_0)$ with $\varepsilon_0 = \lvert x_{M_0} \rvert$, and $x_n \not\to 0$. By the term test (Theorem 5.18), $\sum x_n$ diverges. $\blacksquare$

**Proof of part 1.** Suppose $L < 1$. The idea is to compare the tail with a geometric series. We cannot use ratio $L$ itself, because the ratios approach $L$ but may stay slightly above it; and we cannot use ratio 1, because $\sum 1^n$ diverges. So we leave ourselves room: fix a number $\alpha$ with $L < \alpha < 1$ (for instance $\alpha = \frac{L+1}{2}$). Rodriguez stresses this point in the lecture: trying to do everything with 1 instead of $\alpha$ leaves you with $1^n$ and "that wouldn't have finished the proof".

Apply the definition of convergence with $\varepsilon = \alpha - L > 0$: there is $M_0$ such that for all $n \ge M_0$,

$$
\frac{\lvert x_{n+1} \rvert}{\lvert x_n \rvert} < L + (\alpha - L) = \alpha, \qquad\text{so}\qquad \lvert x_{n+1} \rvert < \alpha \lvert x_n \rvert .
$$

Applying this repeatedly (an induction on $n$),

$$
\lvert x_n \rvert \le \alpha \lvert x_{n-1} \rvert \le \alpha^2 \lvert x_{n-2} \rvert \le \cdots \le \alpha^{\,n - M_0} \lvert x_{M_0} \rvert \qquad\text{for all } n \ge M_0 .
$$

Now bound the partial sums of $\sum \lvert x_n \rvert$. For $m \ge M_0$, split off the first $M_0 - 1$ terms, which are a fixed finite collection, and estimate the rest by the geometric series:

$$
\begin{aligned}
\sum_{n=1}^{m} \lvert x_n \rvert &= \sum_{n=1}^{M_0 - 1} \lvert x_n \rvert + \sum_{n=M_0}^{m} \lvert x_n \rvert
\le \sum_{n=1}^{M_0 - 1} \lvert x_n \rvert + \lvert x_{M_0} \rvert \sum_{n = M_0}^{m} \alpha^{\,n - M_0} \\
&= \sum_{n=1}^{M_0 - 1} \lvert x_n \rvert + \lvert x_{M_0} \rvert \sum_{j=0}^{m - M_0} \alpha^{j}
\le \sum_{n=1}^{M_0 - 1} \lvert x_n \rvert + \frac{\lvert x_{M_0} \rvert}{1 - \alpha} .
\end{aligned}
$$

For $m < M_0$ the partial sum is at most the first sum on the right. The right-hand side does not depend on $m$, so the partial sums of $\sum \lvert x_n \rvert$ are bounded, and by Theorem 5.21 $\sum \lvert x_n \rvert$ converges: $\sum x_n$ converges absolutely. $\blacksquare$

Rodriguez summarises the moral: when the ratio is less than 1, the series "behaves very much like a geometric series" once you go far enough out. Figure f6-2 shows this on the series of the next example. The terms are plotted on a logarithmic vertical axis, where a geometric sequence becomes a straight line. The early terms grow; from $n = 10$ on they stay under the dashed geometric envelope $\lvert x_{10} \rvert \left(\frac12\right)^{n - 10}$, which is exactly the comparison made in the proof.

<!-- visual:f6-2 -->

> **Worked example 6.4: the exponential series, and the bound from the proof**
>
> Lecture 12 (Example 3) shows that $\sum_{n=0}^\infty \frac{x^n}{n!}$ converges absolutely for every real $x$ (recall $0! = 1$). For $x \ne 0$ the ratio is
>
> $\displaystyle \frac{\lvert x \rvert^{n+1}/(n+1)!}{\lvert x \rvert^{n}/n!} = \frac{\lvert x \rvert^{n+1}}{\lvert x \rvert^{n}} \cdot \frac{n!}{(n+1)!} = \frac{\lvert x \rvert}{n+1} \longrightarrow 0 < 1 ,$
>
> because $(n+1)! = (n+1)\cdot n!$. (For $x = 0$ the series is $1 + 0 + 0 + \cdots$.)
>
> Take $x = 5$. The terms $\frac{5^n}{n!}$ first *grow*: $1, 5, 12.5, 20.83, 26.04, 26.04, 21.70, \ldots$; terms 4 and 5 are equal, because the ratio $\frac{5}{n+1}$ equals 1 at $n = 4$. The ratio test does not care: only the tail matters.
>
> Let us run the proof with numbers. Choose $\alpha = \frac12$. Then $\frac{5}{n+1} < \frac12$ exactly when $n + 1 > 10$, that is $n \ge 10$, so $M_0 = 10$ works. The proof (adapted to a series starting at $n = 0$) gives, for every $m$,
>
> $\displaystyle \sum_{n=0}^{m} \frac{5^n}{n!} \le \sum_{n=0}^{9} \frac{5^n}{n!} + \frac{5^{10}/10!}{1 - \frac12} \approx 143.689 + 2 \times 2.691 \approx 149.07 .$
>
> The true sum is $e^5 \approx 148.41$ (a fact from calculus, beyond this course), safely below the bound.

> **Worked example 6.5: ratio test or comparison? (after the Midterm Exam Review, Problem 9)**
>
> Decide $\displaystyle\sum_{n=1}^\infty \frac{n\, 2^n}{(n^2 + 1)\, 3^{n-1}}$.
>
> *Ratio test.* Write $x_n = \frac{n\,2^n}{(n^2+1)3^{n-1}}$. Then
>
> $\displaystyle \frac{x_{n+1}}{x_n} = \frac{(n+1)\,2^{n+1}}{\big((n+1)^2 + 1\big)\,3^{n}} \cdot \frac{(n^2+1)\,3^{n-1}}{n\,2^n} = \frac23 \cdot \frac{n+1}{n} \cdot \frac{n^2 + 1}{(n+1)^2 + 1} \longrightarrow \frac23 \cdot 1 \cdot 1 = \frac23 < 1 ,$
>
> using $\frac{n+1}{n} = 1 + \frac1n \to 1$ and $\frac{n^2+1}{n^2 + 2n + 2} = \frac{1 + 1/n^2}{1 + 2/n + 2/n^2} \to 1$. The series converges (absolutely; the terms are positive anyway).
>
> *Comparison.* Since $\frac{2^n}{3^{n-1}} = 3\left(\frac23\right)^n$, we have $x_n = 3\left(\frac23\right)^n \cdot \frac{n}{n^2+1}$. And $\frac{n}{n^2 + 1} \le \frac12$, because $n^2 + 1 - 2n = (n-1)^2 \ge 0$. So $0 < x_n \le \frac32\left(\frac23\right)^n$, and $\sum_{n=1}^\infty \left(\frac23\right)^n = \frac{2/3}{1/3} = 2$. The series converges, with sum at most $\frac32 \cdot 2 = 3$. (Numerically the sum is about $2.119$.)
>
> The ratio test needed only a limit; the comparison needed an inequality but also produced an explicit bound on the sum. The recitation solves its version of this problem both ways for the same reason: either tool suffices, and each teaches something.

### When the ratio test says nothing

If $L = 1$ the test gives no information, and Lecture 12 shows why with three examples:

- $x_n = 1$: every ratio is 1, so $L = 1$, and $\sum 1$ diverges (its terms do not tend to 0).
- $x_n = \frac1n$: the ratio is $\frac{n}{n+1} \to 1$, and the harmonic series diverges.
- $x_n = \frac{1}{n^2}$: the ratio is $\frac{n^2}{(n+1)^2} = \frac{1}{(1 + 1/n)^2} \to 1$, and $\sum \frac{1}{n^2}$ converges.

The recitation adds the practical consequence: for $p$-series $\sum \frac{1}{n^p}$ the ratio test is useless, since the ratio always tends to 1. The ratio test detects geometric behaviour; $p$-series are not geometric, and their fate is decided by finer comparisons. Remark 4 of the Lecture 12 notes gives the complementary advice: the ratio test is most helpful when the terms contain factorials or $n$-th powers, which cancel nicely in a quotient.

> **Warning: "every ratio is less than 1" is not enough**
>
> For $x_n = \frac1n$ every single ratio $\frac{n}{n+1}$ is less than 1, yet the series diverges. What part 1 of the ratio test really uses is a *fixed* $\alpha < 1$ with $\frac{\lvert x_{n+1} \rvert}{\lvert x_n \rvert} \le \alpha$ for all large $n$. Ratios that creep up towards 1 do not provide such an $\alpha$. On the other hand, for divergence, ratios $\ge 1$ for all large $n$ do suffice, whether or not the limit exists (Lebl, Exercise 2.5.6).

## 6.7 The root test

### Taking n-th roots

The ratio test compares $x_{n+1}$ with $x_n$. A more direct way to spot geometric behaviour is to ask what ratio $r$ would make $x_n$ look like $r^n$, that is, to compute $\lvert x_n \rvert^{1/n}$. For a geometric series $\lvert r^n \rvert^{1/n} = \lvert r \rvert$ exactly. Here $\lvert x_n \rvert^{1/n}$ is the nonnegative $n$-th root of $\lvert x_n \rvert$, which exists by the least upper bound property (Chapter 2).

> **Theorem 6.9 (root test; Lecture 12, Theorem 5)**
>
> Let $\sum x_n$ be a series and suppose that the limit
>
> $\displaystyle L = \lim_{n \to \infty} \lvert x_n \rvert^{1/n}$
>
> exists. Then:
>
> 1. if $L < 1$, then $\sum x_n$ converges absolutely;
> 2. if $L > 1$, then $\sum x_n$ diverges.

Rodriguez notes that here "it's even clearer how we're relating the series to a geometric series", and the proof is indeed a shorter copy of the ratio test proof.

**Proof.** *Part 1.* Suppose $L < 1$ and fix $r$ with $L < r < 1$. Since $\lvert x_n \rvert^{1/n} \to L < r$, the definition of convergence with $\varepsilon = r - L$ gives $M$ such that $\lvert x_n \rvert^{1/n} < r$ for all $n \ge M$. Raising both sides to the $n$-th power preserves the inequality between nonnegative numbers, so $\lvert x_n \rvert < r^n$ for all $n \ge M$. For $m \ge M$,

$$
\sum_{n=1}^{m} \lvert x_n \rvert = \sum_{n=1}^{M-1} \lvert x_n \rvert + \sum_{n=M}^{m} \lvert x_n \rvert \le \sum_{n=1}^{M-1} \lvert x_n \rvert + \sum_{n=M}^{m} r^n \le \sum_{n=1}^{M-1} \lvert x_n \rvert + \sum_{n=M}^{\infty} r^n = \sum_{n=1}^{M-1} \lvert x_n \rvert + \frac{r^M}{1 - r} ,
$$

using the geometric series $\sum_{n=M}^\infty r^n = r^M \sum_{j=0}^\infty r^j = \frac{r^M}{1-r}$. The bound does not depend on $m$, so $\sum \lvert x_n \rvert$ converges.

*Part 2.* Suppose $L > 1$. With $\varepsilon = L - 1$ there is $M$ such that $\lvert x_n \rvert^{1/n} > 1$ for all $n \ge M$, hence $\lvert x_n \rvert > 1$ for all $n \ge M$. Then $x_n \not\to 0$ (no term from $M$ on lies in $(-1, 1)$), and $\sum x_n$ diverges by the term test. $\blacksquare$

Again $L = 1$ gives no information, and the same examples show it. For $x_n = 1$ the root is 1 and the series diverges. For $x_n = \frac1n$ the root is $\frac{1}{n^{1/n}} \to \frac11 = 1$ by Theorem 5.1(3) and the limit laws, and the series diverges. For $x_n = \frac{1}{n^2}$ the root is $\frac{1}{(n^{1/n})^2} \to 1$, and the series converges. This is why Chapter 5 needed the special limit $n^{1/n} \to 1$.

> **Worked example 6.6: where the root test shines**
>
> (a) $\displaystyle\sum_{n=1}^\infty \left(\frac{n}{2n+1}\right)^n$. The root is $\frac{n}{2n+1} = \frac{1}{2 + 1/n} \to \frac12 < 1$, so the series converges absolutely. In fact $\frac{n}{2n+1} < \frac12$ for every $n$, so the terms are below $\left(\frac12\right)^n$ and the sum is less than 1 (numerically about $0.6498$). The ratio test would require simplifying $\left(\frac{n+1}{2n+3}\right)^{n+1}\left(\frac{2n+1}{n}\right)^n$, which is possible but messy.
>
> (b) $\displaystyle\sum_{n=1}^\infty 2^{(-1)^n - n}$, whose terms are $\frac14, \frac12, \frac1{16}, \frac18, \frac1{64}, \frac1{32}, \ldots$ (the exponent is $-1 - n$ for odd $n$ and $1 - n$ for even $n$). The ratio of consecutive terms is
>
> $\displaystyle \frac{x_{n+1}}{x_n} = 2^{(-1)^{n+1} - (-1)^n - 1} = 2^{-2(-1)^n - 1} = \begin{cases} 2^{1} = 2, & n \text{ odd},\\ 2^{-3} = \frac18, & n \text{ even}, \end{cases}$
>
> so the ratios alternate between 2 and $\frac18$ and have no limit: the ratio test does not apply. The root is
>
> $\displaystyle \lvert x_n \rvert^{1/n} = 2^{\frac{(-1)^n}{n} - 1} = \frac12 \cdot 2^{(-1)^n / n} .$
>
> Along even $n$, $2^{1/n} \to 1$ (Theorem 5.1(2)); along odd $n$, $2^{-1/n} = 1/2^{1/n} \to 1$. Both subsequences tend to 1, so $2^{(-1)^n/n} \to 1$ (Exercise 4.12) and the root tends to $\frac12 < 1$. The series converges absolutely. Here we can even find the sum: the odd terms $\sum_{k \ge 0} 2^{-2-2k}$ add to $\frac{1/4}{1 - 1/4} = \frac13$, the even terms $\sum_{k \ge 1} 2^{1-2k}$ add to $\frac{1/2}{1 - 1/4} = \frac23$, and the total is 1. (Splitting into odd and even terms is legitimate for an absolutely convergent series; Section 6.9 shows that even reordering is harmless.)

### The root test with limsup

Example (b) suggests that the ratio test is the more fragile of the two. In fact the root test can be strengthened further, so that it needs no limit at all. Lebl's version (Proposition 2.6.1, part of the reading for Assignment 6) replaces the limit by the limit superior of Chapter 5.

> **Theorem 6.10 (root test with limsup; Lebl, Proposition 2.6.1)**
>
> Let $\sum x_n$ be a series. If the sequence $\{\lvert x_n \rvert^{1/n}\}$ is unbounded, the series diverges. Otherwise let $L = \limsup_{n \to \infty} \lvert x_n \rvert^{1/n}$. If $L < 1$ the series converges absolutely, and if $L > 1$ it diverges.

**Proof.** If $\{\lvert x_n \rvert^{1/n}\}$ is unbounded, then $\lvert x_n \rvert^{1/n} > 1$, so $\lvert x_n \rvert > 1$, for infinitely many $n$; then $x_n \not\to 0$ and the series diverges. Now suppose the sequence is bounded, and let $a_n = \sup\{\lvert x_k \rvert^{1/k} : k \ge n\}$, so that $a_n \to L$ (Definition 5.1).

If $L < 1$, fix $r$ with $L < r < 1$. Since $a_n \to L < r$, some $a_M < r$; then $\lvert x_k \rvert^{1/k} \le a_M < r$ for every $k \ge M$, and the proof of Theorem 6.9, part 1, applies word for word.

If $L > 1$, Theorem 5.3 gives a subsequence with $\lvert x_{n_k} \rvert^{1/n_k} \to L > 1$. Eventually $\lvert x_{n_k} \rvert^{1/n_k} > 1$, so $\lvert x_{n_k} \rvert > 1$ for all large $k$, and again $x_n \not\to 0$. $\blacksquare$

For example, if $x_n = 2^{-n}$ for even $n$ and $x_n = 3^{-n}$ for odd $n$, the roots alternate between $\frac12$ and $\frac13$, so $\lim \lvert x_n \rvert^{1/n}$ does not exist; but the limsup is $\frac12 < 1$ and the series converges absolutely. When the limit exists, it equals the limsup (Theorem 5.7), so Theorem 6.10 contains Theorem 6.9.

How do the two tests compare? Exercise 6.17 shows that if the ratio limit $L$ exists, then the root limit exists and equals the same $L$. So whenever the ratio test gives an answer, the root test gives the same answer, while Worked example 6.6(b) shows that the converse fails. The ratio test survives because it is often much easier to compute, especially with factorials, whose $n$-th roots are hard to handle directly.

The interactive below lets you watch both tests at work. Choose a series; the left panel plots the ratios $\lvert x_{n+1}/x_n \rvert$ and the roots $\lvert x_n \rvert^{1/n}$ against $n$, with the critical line at height 1, and the right panel shows the partial sums. Try the series of Worked example 6.6(b) to see the ratios jump between 2 and $\frac18$ while the roots settle at $\frac12$, and try the $p$-series to see both sequences creep up to 1 whatever $p$ is, even though the partial sums converge for $p > 1$ and diverge for $p \le 1$.

<!-- visual:i6-1 -->

## 6.8 Alternating series

### Convergence by cancellation

Every test so far proves *absolute* convergence or divergence. None can detect a conditionally convergent series, because for such a series $\sum \lvert x_n \rvert$ diverges. Yet Section 6.2 promised that $\sum \frac{(-1)^n}{n}$ converges. Series whose terms alternate in sign, with sizes that shrink steadily to 0, converge by a mechanism of their own: each term overshoots, and the next term corrects part of the overshoot.

> **Theorem 6.11 (alternating series; Lecture 12, Theorem 7)**
>
> Let $\{x_n\}$ be a monotone decreasing sequence with $x_n \to 0$. Then $\displaystyle\sum_{n=1}^\infty (-1)^n x_n$ converges.

Notice what is *not* assumed: nothing is said about the sign of $x_n$. Rodriguez points out that it follows. A decreasing sequence that converges has its infimum as limit (Theorem 4.6), so $0 = \lim x_n = \inf\{x_n\}$ and therefore $x_n \ge 0$ for every $n$. He also says he prefers not to call the theorem a "test", because there is nothing to compute: "the test is, you look at it."

The proof follows the strategy of the $p$-series proof: first show that a subsequence of partial sums converges, then show that the whole sequence follows it.

**Proof.** Let $s_m = \sum_{n=1}^m (-1)^n x_n = -x_1 + x_2 - x_3 + \cdots + (-1)^m x_m$.

*Claim 1: the even partial sums $s_2, s_4, s_6, \ldots$ converge.* Group $s_{2k}$ in pairs:

$$
s_{2k} = (x_2 - x_1) + (x_4 - x_3) + \cdots + (x_{2k} - x_{2k-1}) .
$$

Going from $s_{2k}$ to $s_{2k+2}$ adds one more pair, $x_{2k+2} - x_{2k+1}$, which is $\le 0$ because the sequence decreases. So

$$
s_{2k+2} = s_{2k} + (x_{2k+2} - x_{2k+1}) \le s_{2k} ,
$$

and $\{s_{2k}\}$ is monotone decreasing. To bound it below, group the same terms differently:

$$
s_{2k} = -x_1 + (x_2 - x_3) + (x_4 - x_5) + \cdots + (x_{2k-2} - x_{2k-1}) + x_{2k} \ge -x_1 ,
$$

because every bracket $x_{2j} - x_{2j+1}$ is $\ge 0$ (decreasing sequence) and $x_{2k} \ge 0$. So $-x_1 \le s_{2k} \le s_2$ for all $k$. A bounded monotone sequence converges (Theorem 4.6). Let $s = \lim_{k \to \infty} s_{2k}$.

*Claim 2: $s_m \to s$.* The odd partial sums differ from the even ones by a single term, $s_{2k+1} = s_{2k} - x_{2k+1}$, and single terms tend to 0. Here is the $\varepsilon$-$M$ argument. Let $\varepsilon > 0$. Since $s_{2k} \to s$, there is $M_0$ with $\lvert s_{2k} - s \rvert < \frac\varepsilon2$ for all $k \ge M_0$. Since $x_n \to 0$, there is $M_1$ with $x_n < \frac\varepsilon2$ for all $n \ge M_1$. Choose $M = \max\{2M_0 + 1, M_1\}$ and let $m \ge M$.

If $m$ is even, write $m = 2k$. Then $2k \ge 2M_0 + 1$, so $k \ge M_0$, and $\lvert s_m - s \rvert = \lvert s_{2k} - s \rvert < \frac\varepsilon2 < \varepsilon$.

If $m$ is odd, write $m = 2k + 1$. Then $2k + 1 \ge 2M_0 + 1$ gives $k \ge M_0$, and $m \ge M_1$. By the triangle inequality,

$$
\lvert s_m - s \rvert = \lvert s_{2k} - x_{2k+1} - s \rvert \le \lvert s_{2k} - s \rvert + x_{m} < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon .
$$

In both cases $\lvert s_m - s \rvert < \varepsilon$, so $s_m \to s$ and the series converges. $\blacksquare$

Starting the signs with $+$ instead of $-$ changes nothing: $\sum (-1)^{n+1} x_n = -\sum (-1)^n x_n$ converges by linearity (Theorem 5.15).

> **Corollary 6.12 (the alternating harmonic series; Lecture 12, Corollary 8)**
>
> $\sum_{n=1}^\infty \frac{(-1)^n}{n}$ converges, but not absolutely. More generally, for every $p > 0$ the series $\sum_{n=1}^\infty \frac{(-1)^n}{n^p}$ converges; it converges absolutely exactly when $p > 1$.

**Proof.** For $p > 0$ the sequence $\frac{1}{n^p}$ is decreasing (as $n^p$ increases with $n$) and tends to 0 (Theorem 5.1(1)), so Theorem 6.11 applies. The series of absolute values is the $p$-series, which converges exactly when $p > 1$ (Theorem 6.6). $\blacksquare$

As Lebl remarks after his version of the theorem, this means conditionally convergent series exist whose terms shrink as slowly as you like: $\sum \frac{(-1)^n}{n^{0.01}}$ converges.

### How far is a partial sum from the sum?

The proof contains more than convergence. *Beyond the lecture (but read directly off its proof):* the even partial sums decrease towards $s$, and the odd ones increase towards $s$, because

$$
s_{2k+1} = s_{2k-1} + (x_{2k} - x_{2k+1}) \ge s_{2k-1} .
$$

A decreasing sequence lies above its limit and an increasing sequence lies below its limit, so

$$
s_1 \le s_3 \le s_5 \le \cdots \le s \le \cdots \le s_6 \le s_4 \le s_2 .
$$

Each pair of consecutive partial sums $s_m, s_{m+1}$ consists of one odd and one even partial sum, so $s$ lies between them, and the distance from $s_m$ to $s$ is at most the distance from $s_m$ to $s_{m+1}$, which is the next term.

> **Theorem 6.13 (error estimate for alternating series)**
>
> Under the hypotheses of Theorem 6.11, with $s = \sum_{n=1}^\infty (-1)^n x_n$, the sum lies between any two consecutive partial sums, and
>
> $\displaystyle \lvert s - s_m \rvert \le x_{m+1} \qquad\text{for every } m \in \mathbb{N}.$

Figure f6-3 shows the partial sums of the alternating harmonic series $1 - \frac12 + \frac13 - \cdots$ (the version starting with $+$, which is $-1$ times Corollary 6.12's series). They zigzag around the limit, the odd ones from above and the even ones from below for this sign convention, and the vertical gap between neighbours, which is the next term $\frac1{m+1}$, bounds the error.

<!-- visual:f6-3 -->

> **Worked example 6.7: ten terms of the alternating harmonic series**
>
> Let $t_m = \sum_{n=1}^m \frac{(-1)^{n+1}}{n}$. Adding fractions over the common denominator $2520 = \mathrm{lcm}(1, \ldots, 10)$:
>
> $\displaystyle t_{10} = 1 - \frac12 + \frac13 - \frac14 + \frac15 - \frac16 + \frac17 - \frac18 + \frac19 - \frac1{10} = \frac{1627}{2520} \approx 0.64563 .$
>
> Theorem 6.13 (applied to $-t_m$, which has the same distances) says the sum $t$ satisfies $\lvert t - t_{10} \rvert \le \frac1{11} \approx 0.0909$ and lies between $t_{10} \approx 0.64563$ and $t_{11} = t_{10} + \frac1{11} \approx 0.73654$. Calculus identifies the sum as $\ln 2 \approx 0.69315$ (beyond this course). Indeed $0.64563 < 0.69315 < 0.73654$, and the actual error $0.0475$ is about half the bound.

### Both hypotheses matter

Decreasing to zero is essential in two ways. If $x_n \not\to 0$, the terms $(-1)^n x_n$ do not tend to 0 and the series diverges by the term test. Monotonicity is needed too, even for positive terms that tend to zero: Exercise 6.10 (after Lebl, Exercise 2.6.12) builds positive $x_n \to 0$, not monotone, for which $\sum (-1)^n x_n$ diverges. Without monotonicity, the positive terms can outweigh the negative ones by a harmonic amount.

## 6.9 Rearrangements: why absolute convergence matters

### Adding in a different order

For finite sums the order of the terms does not matter: that is the commutative law. For infinite series, "the sum" is a limit of partial sums, and changing the order changes the partial sums. Does it change the limit? A **rearrangement** of $\sum x_n$ is a series $\sum x_{\sigma(n)}$ where $\sigma : \mathbb{N} \to \mathbb{N}$ is a bijection: every term appears exactly once, in a new position. The Lecture 12 notes end with a theorem that Rodriguez announced in Lecture 11 (absolutely convergent series are "not fickle") but did not have time to prove in class.

> **Theorem 6.14 (rearranging an absolutely convergent series; Lecture 12 notes, Theorem 9)**
>
> Suppose $\sum x_n$ converges absolutely, with sum $x$, and let $\sigma : \mathbb{N} \to \mathbb{N}$ be a bijection. Then $\sum x_{\sigma(n)}$ converges absolutely, and $\sum_{n=1}^\infty x_{\sigma(n)} = x$.

**Proof.** *Step 1: absolute convergence.* Let $B = \sum_{n=1}^\infty \lvert x_n \rvert$, so every partial sum of $\sum \lvert x_n \rvert$ is at most $B$ (Theorem 5.21). Fix $m$. The set $\sigma(\{1, \ldots, m\})$ is a finite set of natural numbers; let $\ell$ be its largest element, so $\sigma(\{1, \ldots, m\}) \subset \{1, \ldots, \ell\}$. Since $\sigma$ is injective, the terms $\lvert x_{\sigma(1)} \rvert, \ldots, \lvert x_{\sigma(m)} \rvert$ are distinct terms of $\sum \lvert x_n \rvert$ with indices at most $\ell$, so

$$
\sum_{n=1}^m \lvert x_{\sigma(n)} \rvert = \sum_{j \in \sigma(\{1, \ldots, m\})} \lvert x_j \rvert \le \sum_{j=1}^{\ell} \lvert x_j \rvert \le B .
$$

The partial sums of $\sum \lvert x_{\sigma(n)} \rvert$ are bounded, so this series converges.

*Step 2: the sum is $x$.* Let $\varepsilon > 0$. Since $\sum x_n \to x$ and $\sum \lvert x_n \rvert$ is Cauchy, there is $M_2$ such that

$$
\Big\lvert \sum_{n=1}^{M_2} x_n - x \Big\rvert < \frac\varepsilon2 \qquad\text{and}\qquad \sum_{n=M_2+1}^{\ell} \lvert x_n \rvert < \frac\varepsilon2 \quad\text{for all } \ell > M_2 .
$$

(Take $M_2$ to be the larger of the indices supplied by convergence and by the Cauchy criterion.) The finitely many indices $1, \ldots, M_2$ appear somewhere in the rearranged series: let $M_3 = \max\{\sigma^{-1}(1), \ldots, \sigma^{-1}(M_2)\}$, so that $\{1, \ldots, M_2\} \subset \sigma(\{1, \ldots, M_3\})$. Let $m' \ge M_3$ and let $\ell = \max \sigma(\{1, \ldots, m'\})$. The first $m'$ rearranged terms consist of $x_1, \ldots, x_{M_2}$ together with some terms $x_j$ with $M_2 < j \le \ell$, each at most once. Hence

$$
\Big\lvert \sum_{n=1}^{m'} x_{\sigma(n)} - x \Big\rvert \le \Big\lvert \sum_{n=1}^{M_2} x_n - x \Big\rvert + \sum_{\substack{j \in \sigma(\{1, \ldots, m'\})\\ j > M_2}} \lvert x_j \rvert \le \Big\lvert \sum_{n=1}^{M_2} x_n - x \Big\rvert + \sum_{j = M_2 + 1}^{\ell} \lvert x_j \rvert < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon .
$$

(If no index beyond $M_2$ has appeared yet, the middle sum is empty and the estimate is even easier.) So the rearranged partial sums converge to $x$. $\blacksquare$

The key is that absolute convergence makes the *entire tail* small, $\sum_{j > M_2} \lvert x_j \rvert < \frac\varepsilon2$, no matter which tail terms show up or in which order.

### Conditionally convergent series can be made to add up to anything

*Beyond the lectures (Lebl, Example 2.6.4 and Exercise 2.6.3, part of the reading):* the theorem fails completely without absolute convergence. Take the alternating harmonic series $1 - \frac12 + \frac13 - \frac14 + \cdots$ with sum $\ln 2 \approx 0.693$, and reorder it as two positive terms followed by one negative term:

$$
1 + \frac13 - \frac12 + \frac15 + \frac17 - \frac14 + \frac19 + \frac1{11} - \frac16 + \cdots
$$

Every term appears exactly once. The sums after the first two blocks of three terms are $1 + \frac13 - \frac12 = \frac56 \approx 0.833$ and $0.833 + \frac15 + \frac17 - \frac14 \approx 0.926$, and so on; a computer shows the sums approaching about $1.0397$, which is $\frac32 \ln 2$, not $\ln 2$. The same terms, in a different order, have a different sum.

Worse is true: for a conditionally convergent series, the positive terms alone add up to $+\infty$ and the negative terms alone to $-\infty$ (Exercise 6.6), while the terms themselves tend to 0. Pick any target $L$. Add positive terms until the partial sum first exceeds $L$, then negative terms until it first drops to $L$ or below, then positive terms again, and so on. Because both supplies are infinite, the process never stalls; because the terms tend to 0, the overshoots shrink to 0; so the rearranged series converges to $L$. This is the **Riemann rearrangement theorem**. The interactive below runs exactly this greedy procedure on the alternating harmonic series. Set a target, step through the terms, and watch the partial sums cross the target line again and again, with ever smaller overshoots.

<!-- visual:i6-2 -->

> **Key idea: absolute vs conditional, in one sentence**
>
> An absolutely convergent series converges because its terms are small, so it has the same sum in every order; a conditionally convergent series converges only because its positive and negative parts cancel in a particular order, so reordering can produce any sum at all.

## 6.10 Where does a power-type series converge?

### The problem: a series that depends on x

Many series contain a variable: $\sum \frac{x^n}{n!}$, $\sum n\,x^n$, $\sum \frac{(x - 10)^n}{(2n)!}$. Each choice of the real number $x$ gives a different series of numbers, which may converge or diverge. Assignment 7 (Problem 2) and the midterm (Problem 5(b)) ask the same question about several such series: *find all real numbers $x$ for which the series converges, and all $x$ for which it converges absolutely.* The answer is a set of real numbers, and finding it uses almost every tool in this chapter.

A **power series** about the point $c \in \mathbb{R}$ is a series of the form $\sum_{n=0}^\infty a_n (x - c)^n$, with fixed coefficients $a_n$ (Lebl, Section 2.6.5). The convention $0^0 = 1$ makes the $n = 0$ term equal to $a_0$ even when $x = c$. At $x = c$ every other term is 0, so a power series always converges at its centre. The midterm's $\sum n!\, x^{n!}$ is not quite a power series in this sense (most powers of $x$ are missing), but the same method applies, so we speak of **power-type series**.

### The method

1. **Interior, by the ratio or root test.** Treat $x$ as fixed, apply the ratio or root test to the terms, and compute the limit $L(x)$, which depends on $x$. The series converges absolutely where $L(x) < 1$ and diverges where $L(x) > 1$. For a power series this typically gives an open interval $\lvert x - c \rvert < \rho$ of absolute convergence and divergence for $\lvert x - c \rvert > \rho$.
2. **Endpoints, by hand.** At the points where $L(x) = 1$ the tests are silent. Substitute each such $x$ and decide the resulting numerical series with the term test, comparisons, $p$-series or the alternating series theorem.
3. **Assemble the answer.** List the set where the series converges, and separately the set where it converges absolutely. They differ exactly at points of conditional convergence.

> **Worked example 6.8: a series that converges absolutely on a closed interval**
>
> $\displaystyle\sum_{n=1}^\infty \frac{x^n}{n^2}$. For $x \ne 0$, the ratio of absolute values is
>
> $\displaystyle \frac{\lvert x \rvert^{n+1}/(n+1)^2}{\lvert x \rvert^n / n^2} = \lvert x \rvert \cdot \frac{n^2}{(n+1)^2} = \lvert x \rvert \cdot \frac{1}{(1 + 1/n)^2} \longrightarrow \lvert x \rvert .$
>
> *Interior.* If $\lvert x \rvert < 1$ the series converges absolutely; if $\lvert x \rvert > 1$ it diverges. (At $x = 0$ it is the zero series.)
>
> *Endpoints.* At $x = 1$ the series is $\sum \frac{1}{n^2}$, convergent ($p = 2$). At $x = -1$ it is $\sum \frac{(-1)^n}{n^2}$, whose absolute values form the same convergent $p$-series, so it converges absolutely.
>
> *Answer.* The series converges, and converges absolutely, exactly for $x \in [-1, 1]$.

> **Worked example 6.9: conditional convergence at one endpoint**
>
> $\displaystyle\sum_{n=1}^\infty \frac{(x + 2)^n}{\sqrt n \; 3^n}$. This is a power series about $c = -2$. For $x \ne -2$,
>
> $\displaystyle \frac{\lvert x+2 \rvert^{n+1} / (\sqrt{n+1}\,3^{n+1})}{\lvert x+2 \rvert^{n} / (\sqrt{n}\,3^{n})} = \frac{\lvert x + 2 \rvert}{3} \cdot \sqrt{\frac{n}{n+1}} \longrightarrow \frac{\lvert x + 2 \rvert}{3} ,$
>
> since $\frac{n}{n+1} \to 1$ and square roots preserve limits (Theorem 4.13).
>
> *Interior.* Absolute convergence when $\lvert x + 2 \rvert < 3$, that is $-5 < x < 1$; divergence when $\lvert x + 2 \rvert > 3$.
>
> *Endpoint $x = 1$.* Then $x + 2 = 3$ and the series is $\sum \frac{3^n}{\sqrt n\, 3^n} = \sum \frac{1}{n^{1/2}}$, a $p$-series with $p = \frac12 \le 1$: divergent.
>
> *Endpoint $x = -5$.* Then $x + 2 = -3$ and the series is $\sum \frac{(-3)^n}{\sqrt n\, 3^n} = \sum \frac{(-1)^n}{\sqrt n}$. By Corollary 6.12 with $p = \frac12$ it converges, but not absolutely.
>
> *Answer.* The series converges exactly for $x \in [-5, 1)$, and converges absolutely exactly for $x \in (-5, 1)$. At $x = -5$ it converges conditionally.

> **Worked example 6.10: the two extremes**
>
> (a) $\displaystyle\sum_{n=0}^\infty \frac{(x - 4)^n}{n!}$. For $x \ne 4$ the ratio is $\frac{\lvert x - 4 \rvert}{n+1} \to 0 < 1$, exactly as in Worked example 6.4. The series converges absolutely for **every** real $x$.
>
> (b) $\displaystyle\sum_{n=1}^\infty n^n x^n$. For $x \ne 0$ the root is $\lvert n^n x^n \rvert^{1/n} = n \lvert x \rvert$, which is unbounded. Directly: once $n \ge 2/\lvert x \rvert$ we have $n\lvert x \rvert \ge 2$, so $\lvert n^n x^n \rvert = (n\lvert x \rvert)^n \ge 2^n \ge 1$, the terms do not tend to 0, and the series diverges. It converges **only** at $x = 0$.

Figure f6-4 collects the answers of the three worked examples and of the geometric series $\sum x^n$ on number lines. Filled dots mark endpoints where the series converges, open dots endpoints where it diverges, and a half-filled dot marks conditional convergence. Notice that in every case the interior of the set is an interval centred at the centre $c$ of the series (all of $\mathbb{R}$, or just the point $c$, in the extreme cases), and that the endpoints can behave in every possible way, so the full set need not be symmetric about $c$.

<!-- visual:f6-4 -->

### The radius of convergence

The pattern in Figure f6-4 is a theorem. *From the reading (Lebl, Proposition 2.6.10); not proved in the lectures.*

> **Theorem 6.15 (radius of convergence; Lebl, Propositions 2.6.10 and 2.6.11)**
>
> Let $\sum_{n=0}^\infty a_n (x - c)^n$ be a power series. Exactly one of the following holds.
>
> 1. If $\{\lvert a_n \rvert^{1/n}\}$ is unbounded, the series converges only at $x = c$.
> 2. If $R = \limsup \lvert a_n \rvert^{1/n} = 0$, the series converges absolutely for every $x$.
> 3. If $0 < R < \infty$, then with $\rho = 1/R$ the series converges absolutely for $\lvert x - c \rvert < \rho$ and diverges for $\lvert x - c \rvert > \rho$.

**Proof.** Fix $x \ne c$ and apply Theorem 6.10 to the terms $a_n (x-c)^n$. Their roots are $\lvert a_n (x-c)^n \rvert^{1/n} = \lvert x - c \rvert \cdot \lvert a_n \rvert^{1/n}$ (for $n \ge 1$). In case 1 these are unbounded, so the series diverges. Otherwise the scaling rule for limsup (Theorem 5.8) gives $L = \lvert x - c \rvert R$. In case 2, $L = 0 < 1$ for every $x$. In case 3, $L < 1$ exactly when $\lvert x - c \rvert < 1/R$, and $L > 1$ exactly when $\lvert x - c \rvert > 1/R$. $\blacksquare$

The number $\rho$ is the **radius of convergence** ($\rho = \infty$ in case 2 and $\rho = 0$ in case 1). The theorem is silent at $x = c \pm \rho$, and the examples show it must be: the endpoints have to be checked by hand every time.

> **Warning: checking endpoints is not optional**
>
> A common error is to stop after the ratio test and report the open interval. In Worked example 6.9 that would miss the point $x = -5$, where the series converges. Another error is to apply the ratio test *at* an endpoint, where it always returns $L = 1$ and says nothing.

## 6.11 The Cauchy–Schwarz inequality for series

### The problem: products of series

If $\sum x_n$ and $\sum y_n$ converge, must $\sum x_n y_n$ converge? Not in general: with $x_n = y_n = \frac{(-1)^n}{\sqrt n}$ both series converge (Corollary 6.12) but $\sum x_n y_n = \sum \frac1n$ diverges. Assignment 7 (Problem 3) asks for a clean sufficient condition, built on an inequality you may know from vectors: the dot product of two vectors is at most the product of their lengths.

> **Lemma 6.16 (Cauchy–Schwarz inequality for finite sums)**
>
> For all real numbers $a_1, \ldots, a_m$ and $b_1, \ldots, b_m$,
>
> $\displaystyle \Big( \sum_{i=1}^m a_i b_i \Big)^2 \le \Big( \sum_{i=1}^m a_i^2 \Big) \Big( \sum_{i=1}^m b_i^2 \Big) .$

**Proof.** We prove an identity (Lagrange's identity) that makes the inequality obvious. Expand both products as double sums over all pairs $(i, j)$:

$$
\Big( \sum_{i} a_i^2 \Big)\Big( \sum_{j} b_j^2 \Big) = \sum_{i,j} a_i^2 b_j^2, \qquad \Big( \sum_i a_i b_i \Big)^2 = \Big( \sum_i a_i b_i \Big)\Big( \sum_j a_j b_j \Big) = \sum_{i,j} a_i b_i a_j b_j .
$$

Now expand a sum of squares over all pairs:

$$
\sum_{i,j} (a_i b_j - a_j b_i)^2 = \sum_{i,j} a_i^2 b_j^2 + \sum_{i,j} a_j^2 b_i^2 - 2 \sum_{i,j} a_i b_j a_j b_i = 2 \sum_{i,j} a_i^2 b_j^2 - 2 \sum_{i,j} a_i b_i a_j b_j ,
$$

because the second double sum is the first with the names $i$ and $j$ exchanged. Dividing by 2,

$$
\Big( \sum_{i} a_i^2 \Big)\Big( \sum_{j} b_j^2 \Big) - \Big( \sum_i a_i b_i \Big)^2 = \frac12 \sum_{i,j} (a_i b_j - a_j b_i)^2 \ge 0 . \qquad \blacksquare
$$

Check with $a = (1, 2, 3)$ and $b = (4, -1, 2)$: $\sum a_i b_i = 4 - 2 + 6 = 8$, $\sum a_i^2 = 14$, $\sum b_i^2 = 21$, and $64 \le 14 \cdot 21 = 294$. The gap $294 - 64 = 230$ should equal the sum of $(a_i b_j - a_j b_i)^2$ over the pairs $i < j$ (each unordered pair appears twice in the double sum, and the pairs $i = j$ contribute 0): $(1\cdot(-1) - 2 \cdot 4)^2 + (1 \cdot 2 - 3 \cdot 4)^2 + (2 \cdot 2 - 3 \cdot (-1))^2 = 81 + 100 + 49 = 230$. It does.

> **Theorem 6.17 (Cauchy–Schwarz inequality for series; Assignment 7, Problem 3)**
>
> If $\sum x_n^2$ and $\sum y_n^2$ converge, then $\sum x_n y_n$ converges absolutely, and
>
> $\displaystyle \Big\lvert \sum_{n=1}^\infty x_n y_n \Big\rvert \le \Big( \sum_{n=1}^\infty x_n^2 \Big)^{1/2} \Big( \sum_{n=1}^\infty y_n^2 \Big)^{1/2} .$

**Proof.** Let $X = \sum_{n=1}^\infty x_n^2$ and $Y = \sum_{n=1}^\infty y_n^2$. Fix $m$. Apply Lemma 6.16 to $a_n = \lvert x_n \rvert$ and $b_n = \lvert y_n \rvert$, and then use that partial sums of a nonnegative series are at most its sum:

$$
\Big( \sum_{n=1}^m \lvert x_n y_n \rvert \Big)^2 \le \Big( \sum_{n=1}^m x_n^2 \Big)\Big( \sum_{n=1}^m y_n^2 \Big) \le X\,Y .
$$

Taking nonnegative square roots (which preserves order), $\sum_{n=1}^m \lvert x_n y_n \rvert \le \sqrt{X Y} = \sqrt X \sqrt Y$ for every $m$. So the partial sums of $\sum \lvert x_n y_n \rvert$ are bounded, and the series converges absolutely (Theorem 5.21), with $\sum_{n=1}^\infty \lvert x_n y_n \rvert \le \sqrt X \sqrt Y$ (limits preserve order). Finally Corollary 6.3 gives $\big\lvert \sum x_n y_n \big\rvert \le \sum \lvert x_n y_n \rvert \le \sqrt X \sqrt Y$. $\blacksquare$

> **Worked example 6.11: Cauchy–Schwarz with geometric series**
>
> Let $x_n = 2^{-n}$ and $y_n = 3^{-n}$. Then all three series are geometric:
>
> $\displaystyle \sum_{n=1}^\infty x_n y_n = \sum_{n=1}^\infty 6^{-n} = \frac{1/6}{1 - 1/6} = \frac15, \qquad \sum_{n=1}^\infty x_n^2 = \sum 4^{-n} = \frac13, \qquad \sum_{n=1}^\infty y_n^2 = \sum 9^{-n} = \frac18 .$
>
> The inequality says $\frac15 \le \sqrt{\frac13 \cdot \frac18} = \frac{1}{\sqrt{24}} \approx 0.20412$. Indeed $0.2 \le 0.20412$: the two sides are within about 2%. The inequality is an equality only when one sequence is a multiple of the other (the right side of Lagrange's identity must vanish), and here both sequences are dominated by their first terms (which carry $75\%$ and about $89\%$ of $\sum x_n^2$ and $\sum y_n^2$), so the two sequences are close to being proportional in the sense that matters for the inequality, though not exactly proportional.

*Beyond the course:* the sequences with $\sum x_n^2 < \infty$ form an infinite-dimensional analogue of $\mathbb{R}^m$, called $\ell^2$, with "dot product" $\sum x_n y_n$; Theorem 6.17 says this dot product is always defined. (Lebl proves the finite-dimensional inequality, our Lemma 6.16, as Lemma 7.1.4 in his chapter on metric spaces.) Exercise 6.15 uses the theorem to prove that $\sum \frac{a_n}{n}$ converges absolutely whenever $\sum a_n^2$ converges.

## 6.12 The midterm: closing the first half of the course

### What the exam covered

The 18.100A midterm, dated October 16, 2020, consists of five problems worth 15 points each. It was open book and open notes, with collaboration and internet use prohibited, and solutions were to be written in complete sentences. On the course calendar it falls right after Lecture 12, which ends this chapter; Lecture 13 begins the second half with limits of functions. The exam samples every chapter of this book so far, and the table shows where each tool was developed.

| Problem | What it asks | Main tools | Where in this book |
|---|---|---|---|
| 1(a) | $f^{-1}(C \cap D) = f^{-1}(C) \cap f^{-1}(D)$ | set equality by double inclusion | Chapter 1, Theorem 1.2 |
| 1(b), 1(c) | complements of countable and uncountable subsets of $\mathbb{R}$ | uncountability of $\mathbb{R}$, unions of countable sets | Chapter 3, Theorem 3.27 |
| 2(a)–(c) | not-open sets; closed sets contain limits of their sequences | negating definitions, choosing $\varepsilon = \frac1n$ | Chapter 4, Theorem 4.16 |
| 3(a) | $\lim \frac{10n^2}{n^2 + 16n + 1} = 10$ from the definition | $\varepsilon$-$M$ proofs | Chapter 4, Exercise 4.4 |
| 3(b) | a non-monotone null sequence; an unbounded sequence with a convergent subsequence | examples | below |
| 4(a) | $\limsup (x_n + y_n) \le \limsup x_n + \limsup y_n$ | tail suprema | Chapter 5, Theorem 5.9 |
| 4(b) | $0.111\ldots$ is a cluster point of the 1-and-2 decimals | cluster points | below |
| 5(a) | limit comparison test | comparison test | Theorem 6.7 |
| 5(b) | where $\sum \frac{(-1)^n (x-10)^n}{2020^n}$ and $\sum n!\,x^{n!}$ converge | geometric series, ratio test, term test | below |

The midterm review recitation organises the same material by theme: suprema and infima, limits, liminf/limsup and Cauchy sequences, and series with their tests. Its first piece of advice is to look back at every definition, interpret it intuitively, draw a picture, and recall how it was used in the homework. Two of its lists are worth keeping as a checklist.

To show that a sequence converges, the recitation lists: the definition of the limit (when you know the limit), the squeeze theorem, showing $\limsup x_n = \liminf x_n$, and showing that the sequence is Cauchy (when you do not know the limit).

To show that a series converges, it lists: the Cauchy criterion, algebraic operations on known convergent series (linearity), bounded partial sums for nonnegative terms, and the series tests, among which it singles out the comparison test and the ratio test.

### Solutions to the problems not solved elsewhere

The solutions below are written as they could be submitted, in complete sentences, as the exam instructions require.

**Problem 1(b).** *If $E \subset \mathbb{R}$ is countable, is $\mathbb{R} \setminus E$ always uncountable?* Yes. Suppose $\mathbb{R} \setminus E$ were countable. Then $\mathbb{R} = E \cup (\mathbb{R} \setminus E)$ would be a union of two disjoint countable sets, hence countable (Theorem 3.27 handles two countably infinite sets; if one of them is finite, list its elements first and then the other set). This contradicts the uncountability of $\mathbb{R}$ (Corollary 3.26).

**Problem 1(c).** *If $E$ is uncountable, is $\mathbb{R} \setminus E$ always countable?* No. Take $E = (0, \infty)$. It is uncountable (it is an interval, so it has the cardinality of $\mathbb{R}$ by Theorem 3.29), and its complement $(-\infty, 0]$ is also an uncountable interval.

**Problem 2(a).** *State what it means that $U$ is not open.* Negate "for all $x \in U$ there exists $\varepsilon > 0$ with $(x - \varepsilon, x + \varepsilon) \subset U$": there exists $x \in U$ such that for every $\varepsilon > 0$, the interval $(x - \varepsilon, x + \varepsilon)$ is not contained in $U$, that is, it contains a point of $U^c$. (Parts (b) and (c) are Theorem 4.16 and its proof.)

**Problem 3(b).** (i) $x_n = \frac{(-1)^n}{n}$ converges to 0 (since $\lvert x_n \rvert = \frac1n \to 0$) and is not monotone: $x_1 = -1 < x_2 = \frac12 > x_3 = -\frac13$. (ii) Let $x_n = n$ for odd $n$ and $x_n = 0$ for even $n$. It is unbounded, because the odd terms exceed every bound, and the subsequence $x_2, x_4, x_6, \ldots$ is constantly 0, hence convergent.

**Problem 4(b).** Let $E$ be the set of $x \in (0, 1)$ with a decimal expansion using only the digits 1 and 2, and let $c = 0.111\ldots = \sum_{j=1}^\infty 10^{-j} = \frac{1/10}{1 - 1/10} = \frac19$. For $k \in \mathbb{N}$ let $x_k = 0.\underbrace{11\ldots1}_{k}222\ldots$, with $k$ ones followed by twos forever. Then $x_k \in E$, and

$$
x_k - c = \sum_{j = k+1}^\infty (2 - 1) \cdot 10^{-j} = 10^{-k} \sum_{i=1}^\infty 10^{-i} = \frac{10^{-k}}{9} .
$$

So $x_k \ne c$ and $\lvert x_k - c \rvert = \frac{1}{9 \cdot 10^k} \to 0$. Given $\varepsilon > 0$, choose $k$ with $\frac{1}{9 \cdot 10^{k}} < \varepsilon$; then $x_k \in (c - \varepsilon, c + \varepsilon) \cap (E \setminus \{c\})$. Hence $c$ is a cluster point of $E$ (Definition 4.7; equivalently Theorem 4.20). For example, $x_2 = 0.11222\ldots = \frac19 + \frac{1}{900}$.

> **Worked example 6.12: Midterm Problem 5(b)**
>
> *(i)* $\displaystyle\sum_{n=0}^\infty \frac{(-1)^n}{2020^n}(x - 10)^n$. All factors combine into one $n$-th power:
>
> $\displaystyle \frac{(-1)^n (x-10)^n}{2020^n} = \left( \frac{10 - x}{2020} \right)^n .$
>
> So this is a geometric series with ratio $r = \frac{10 - x}{2020}$. It converges if and only if $\lvert r \rvert < 1$, that is $\lvert x - 10 \rvert < 2020$, that is $-2010 < x < 2030$; for $\lvert r \rvert \ge 1$ the terms do not tend to 0 and it diverges (Theorem 5.19). Since $\sum \lvert r \rvert^n$ is also geometric with ratio $\lvert r \rvert$, the series converges absolutely on exactly the same set. There the sum is $\frac{1}{1 - r} = \frac{2020}{2010 + x}$. (Check at $x = 10$: $r = 0$ and the sum is $\frac{2020}{2020} = 1$, the single term $n = 0$.) No endpoint is special here: at $x = -2010$ and $x = 2030$, $\lvert r \rvert = 1$ and the series diverges.
>
> *(ii)* $\displaystyle\sum_{n=0}^\infty n!\, x^{n!}$. The first terms are $0!\,x^{0!} = x$, $1!\,x^{1!} = x$, $2!\,x^{2} = 2x^2$, $3!\,x^{6} = 6x^6$, $4!\,x^{24} = 24 x^{24}, \ldots$
>
> If $\lvert x \rvert \ge 1$, then $\lvert n!\, x^{n!} \rvert \ge n! \ge 1$ for every $n$, so the terms do not tend to 0 and the series diverges.
>
> If $x = 0$, every term is 0. If $0 < \lvert x \rvert < 1$, use the ratio test. Since $(n+1)! - n! = n!\,(n + 1 - 1) = n \cdot n!$,
>
> $\displaystyle \frac{(n+1)!\, \lvert x \rvert^{(n+1)!}}{n!\, \lvert x \rvert^{n!}} = (n+1)\, \lvert x \rvert^{\,n \cdot n!} \le (n+1)\, \lvert x \rvert^{n} ,$
>
> where the inequality uses $n \cdot n! \ge n$ and $0 < \lvert x \rvert < 1$ (higher powers of a number in $(0,1)$ are smaller). The right side tends to 0: the series $\sum (n+1) \lvert x \rvert^n$ converges by the ratio test, its ratio $\frac{n+2}{n+1}\lvert x \rvert$ tending to $\lvert x \rvert < 1$, so its terms tend to 0 (term test). By the squeeze theorem the ratios tend to $L = 0 < 1$, and the series converges absolutely.
>
> *Answer to (ii).* The series converges if and only if $-1 < x < 1$, and on that set it converges absolutely.

### A decision procedure for series

The recitation's lists, together with this chapter, suggest an order in which to try the tools. Figure f6-5 draws it as a flowchart. It is a habit, not a theorem: some series need a clever comparison or a direct Cauchy estimate that no flowchart anticipates.

1. **Term test.** If $x_n \not\to 0$, stop: the series diverges.
2. **Recognise a benchmark.** Geometric, $p$-series, telescoping: decide directly.
3. **Factorials or $n$-th powers?** Try the ratio test (factorials) or the root test ($n$-th powers). If $L < 1$ or $L > 1$, stop.
4. **Positive terms resembling a benchmark?** Use comparison or limit comparison with a geometric or $p$-series.
5. **Signs?** First test $\sum \lvert x_n \rvert$ with steps 2 to 4. If it converges, the series converges absolutely.
6. **Alternating with decreasing sizes?** Use the alternating series theorem; if $\sum \lvert x_n \rvert$ diverged in step 5, the convergence is conditional.
7. **Otherwise** go back to first principles: bounded partial sums, or the Cauchy criterion.

<!-- visual:f6-5 -->

## 6.13 Exercises

1. **(Computation)** (Adapted from Assignment 6, Lebl Exercise 2.5.3.) Decide whether each series converges or diverges: (a) $\sum_{n=1}^\infty \frac{5}{7n + 2}$; (b) $\sum_{n=1}^\infty \frac{1}{n(n+2)}$, and find its sum; (c) $\sum_{n=1}^\infty \frac{(-1)^n}{n^3}$; (d) $\sum_{n=1}^\infty n^2 e^{-n}$; (e) $\sum_{n=1}^\infty \frac{1}{4n - 3}$.
2. **(Computation)** (Adapted from Assignment 6, Lebl Exercise 2.6.1.) Decide whether each series converges absolutely, converges conditionally, or diverges: (a) $\sum_{n=1}^\infty \frac{1}{3^{2n+1}}$, and find its sum; (b) $\sum_{n=1}^\infty \frac{(-1)^n (2n+1)}{n+1}$; (c) $\sum_{n=1}^\infty \frac{(-1)^n}{n^{1/3}}$; (d) $\sum_{n=1}^\infty \frac{n^n}{(n+3)^{2n}}$.
3. **(Concept)** True or false? Give a proof or a counterexample. (a) If $x_n \to 0$, then $\sum x_n$ converges. (b) If $\sum x_n$ converges absolutely, then $\sum x_n^2$ converges. (c) If $\sum x_n$ converges, then $\sum x_n^2$ converges (compare Assignment 6, Lebl Exercise 2.6.13). (d) If $x_n \ne 0$ and $\lvert x_{n+1} / x_n \rvert < 1$ for every $n$, then $\sum x_n$ converges. (e) If $\sum x_n$ and $\sum y_n$ both converge, then $\sum x_n y_n$ converges.
4. **(Computation)** Consider $\sum_{n=1}^\infty \frac{1}{n^2 + 500n}$ from Section 6.3. (a) Explain precisely why the inequality $\frac{1}{n^2 + 500n} \le \frac1n$ proves nothing. (b) Prove that the series converges. (c) Use $\frac{1}{n(n + 500)} = \frac{1}{500}\left(\frac1n - \frac{1}{n + 500}\right)$ to show that the sum equals $\frac{1}{500}\sum_{n=1}^{500} \frac1n$, and evaluate it to four significant figures.
5. **(Proof)** (Adapted from Assignment 6, Lebl Exercise 2.5.4.) (a) Prove that if $\sum_{n=1}^\infty x_n$ converges with sum $s$, then $\sum_{n=1}^\infty (x_{2n} + x_{2n+1})$ converges, and find its sum in terms of $s$ and $x_1$. (b) Give an explicit example showing that the converse fails.
6. **(Proof)** For a series $\sum x_n$ define the positive and negative parts $x_n^+ = \max\{x_n, 0\}$ and $x_n^- = \max\{-x_n, 0\}$. (a) Show that $x_n = x_n^+ - x_n^-$ and $\lvert x_n \rvert = x_n^+ + x_n^-$. (b) Prove that $\sum x_n$ converges absolutely if and only if both $\sum x_n^+$ and $\sum x_n^-$ converge. (c) Prove that if $\sum x_n$ converges conditionally, then both $\sum x_n^+$ and $\sum x_n^-$ diverge. (d) Run the greedy rearrangement of Section 6.9 on $1 - \frac12 + \frac13 - \cdots$ with target $L = \frac12$ (start with the term 1; add the next unused positive term when the current partial sum is $\le L$, otherwise the next unused negative term) and list the first six terms and partial sums.
7. **(Computation)** Use the ratio test, or the idea behind its proof, on: (a) $\sum_{n=1}^\infty \frac{n!}{n^n}$ (hint: show $\left(1 + \frac1n\right)^n \ge 2$); (b) $\sum_{n=1}^\infty \binom{2n}{n} 5^{-n}$; (c) $\sum_{n=1}^\infty \frac{n!}{10^n}$.
8. **(Computation)** (a) Use the root test on $\sum_{n=1}^\infty \left(\frac{2n + 1}{5n - 2}\right)^n$ and on $\sum_{n=1}^\infty \frac{2^n}{n^5}$. (b) Let $x_n = 3^{(-1)^n - n}$. Show that the ratio test does not apply, that the root test does, and find $\sum_{n=1}^\infty x_n$.
9. **(Proof)** (a) Suppose $a_n > 0$, $b_n > 0$, $\frac{a_n}{b_n} \to 0$, and $\sum b_n$ converges. Prove that $\sum a_n$ converges. (b) Show by example that $\sum a_n$ can converge while $\sum b_n$ diverges in this situation, so Theorem 6.7 genuinely needs $L > 0$. (c) Decide $\sum_{n=1}^\infty \frac{\sqrt n + 1}{n^2 - n + 1}$.
10. **(Proof)** (After Lebl, Exercise 2.6.12.) Let $x_{2k-1} = \frac{1}{k^2}$ and $x_{2k} = \frac1k$ for $k \in \mathbb{N}$. Show that $x_n > 0$ and $x_n \to 0$, that $\{x_n\}$ is not monotone, and that $\sum_{n=1}^\infty (-1)^n x_n$ diverges. Which hypothesis of Theorem 6.11 fails?
11. **(Computation)** For $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n^3}$, use Theorem 6.13 to find the smallest $m$ for which the error bound guarantees $\lvert t - t_m \rvert \le 10^{-3}$, where $t_m$ is the $m$-th partial sum and $t$ the sum. Compute $t_m$ for that $m$, and say on which side of $t$ it lies.
12. **(Computation)** (Adapted from Assignment 7, Problem 2.) Find all real $x$ for which each series converges, and all $x$ for which it converges absolutely: (a) $\sum_{n=0}^\infty (-3)^n x^n$; (b) $\sum_{n=1}^\infty \frac{x^n}{n\, 2^n}$; (c) $\sum_{n=0}^\infty \frac{(x+1)^n}{(3n)!}$; (d) $\sum_{n=0}^\infty (n!)^2 x^n$.
13. **(Computation)** (Adapted from Midterm, Problem 5(b).) Find all real $x$ for which each series converges, and all $x$ for which it converges absolutely: (a) $\sum_{n=0}^\infty \frac{(-1)^n (x + 5)^n}{7^n}$, together with its sum; (b) $\sum_{n=1}^\infty n\, x^{n^2}$.
14. **(Proof)** (Assignment 7, Problem 1; Lebl Exercise 2.6.2.) Suppose $\sum_{n=0}^\infty a_n$ and $\sum_{n=0}^\infty b_n$ converge absolutely, and let $c_n = a_0 b_n + a_1 b_{n-1} + \cdots + a_n b_0$. Prove that $\sum_{n=0}^\infty c_n$ converges absolutely. Compute $c_n$ and $\sum c_n$ for $a_n = b_n = 2^{-n}$.
15. **(Proof)** (Using Assignment 7, Problem 3.) (a) Prove that if $\sum a_n^2$ converges, then $\sum \frac{a_n}{n}$ converges absolutely and $\sum_{n=1}^\infty \frac{\lvert a_n \rvert}{n} \le \sqrt2 \left(\sum_{n=1}^\infty a_n^2\right)^{1/2}$. (b) Prove that if $\sum x_n^2$ and $\sum y_n^2$ converge, then so does $\sum (x_n + y_n)^2$, and $\left(\sum (x_n + y_n)^2\right)^{1/2} \le \left(\sum x_n^2\right)^{1/2} + \left(\sum y_n^2\right)^{1/2}$.
16. **(Application)** *Beyond the course.* Identical blocks of length 1 are stacked on a table edge, one on top of another. A standard result of statics says that with $n$ blocks the largest possible overhang of the top block beyond the table edge is $\frac12\left(1 + \frac12 + \cdots + \frac1n\right) = \frac{H_n}{2}$. (a) Show that the overhang can be made as large as desired. (b) Find the smallest $n$ giving an overhang of at least 2 block lengths. (c) What $n$ does the dyadic estimate of Theorem 6.1 guarantee for an overhang of at least 2? (d) How many blocks are needed for an overhang of 10 block lengths?
17. **(Proof)** Suppose $x_n \ne 0$ for all $n$ and $\lim \frac{\lvert x_{n+1} \rvert}{\lvert x_n \rvert} = L$. (a) Prove that $\lim \lvert x_n \rvert^{1/n} = L$. (b) Conclude that whenever the ratio test decides a series, the root test decides it the same way, and explain why the converse fails.

### Solutions

> **Solution 6.1**
>
> (a) For $n \ge 1$, $7n + 2 \le 7n + 2n = 9n$, so $\frac{5}{7n+2} \ge \frac{5}{9n} = \frac59 \cdot \frac1n$. The harmonic series diverges, so by Corollary 6.5(2) the series diverges.
>
> (b) $0 < \frac{1}{n(n+2)} < \frac{1}{n^2}$ and $\sum \frac1{n^2}$ converges, so the series converges. For the sum, $\frac{1}{n(n+2)} = \frac12\left(\frac1n - \frac{1}{n+2}\right)$ (check: $\frac12 \cdot \frac{(n+2) - n}{n(n+2)} = \frac{1}{n(n+2)}$). The partial sum telescopes: every $\frac1k$ with $3 \le k \le m$ appears once with $+$ and once with $-$, leaving
>
> $\displaystyle s_m = \frac12\left(1 + \frac12 - \frac{1}{m+1} - \frac{1}{m+2}\right) \longrightarrow \frac12 \cdot \frac32 = \frac34 .$
>
> (c) $\left\lvert \frac{(-1)^n}{n^3} \right\rvert = \frac{1}{n^3}$, a $p$-series with $p = 3 > 1$. The series converges absolutely.
>
> (d) The ratio is $\frac{(n+1)^2 e^{-(n+1)}}{n^2 e^{-n}} = \left(1 + \frac1n\right)^2 \frac1e \to \frac1e < 1$, since $e \approx 2.718 > 1$. The series converges.
>
> (e) $4n - 3 \le 4n$, so $\frac{1}{4n-3} \ge \frac14 \cdot \frac1n > 0$, and the series diverges by comparison with the harmonic series.

> **Solution 6.2**
>
> (a) $\frac{1}{3^{2n+1}} = \frac13 \left(\frac19\right)^n$, so the series is geometric with ratio $\frac19$ and converges absolutely, with sum $\frac13 \cdot \frac{1/9}{1 - 1/9} = \frac13 \cdot \frac18 = \frac{1}{24}$.
>
> (b) $\left\lvert \frac{(-1)^n(2n+1)}{n+1} \right\rvert = \frac{2n+1}{n+1} = \frac{2 + 1/n}{1 + 1/n} \to 2 \ne 0$. The terms do not tend to 0 (if they did, their absolute values would too), so the series diverges.
>
> (c) $\frac{1}{n^{1/3}}$ decreases to 0, so the series converges by Theorem 6.11 (Corollary 6.12 with $p = \frac13$). The absolute values form a $p$-series with $p = \frac13 \le 1$, which diverges. The series converges conditionally.
>
> (d) The root is $\left(\frac{n^n}{(n+3)^{2n}}\right)^{1/n} = \frac{n}{(n+3)^2} = \frac1n \cdot \left(\frac{n}{n+3}\right)^2 \to 0 \cdot 1 = 0 < 1$. The series converges absolutely.

> **Solution 6.3**
>
> (a) False. $\frac1n \to 0$ but $\sum \frac1n$ diverges (Theorem 6.1).
>
> (b) True. If $\sum \lvert x_n \rvert$ converges, then $\lvert x_n \rvert \to 0$ by the term test, so there is $N$ with $\lvert x_n \rvert \le 1$ for $n \ge N$. For such $n$, $0 \le x_n^2 = \lvert x_n \rvert \cdot \lvert x_n \rvert \le \lvert x_n \rvert$, and Corollary 6.5(1) gives convergence of $\sum x_n^2$.
>
> (c) False. $x_n = \frac{(-1)^n}{\sqrt n}$ gives a convergent series (Corollary 6.12, $p = \frac12$), but $x_n^2 = \frac1n$ gives the harmonic series.
>
> (d) False. $x_n = \frac1n$ has $\frac{x_{n+1}}{x_n} = \frac{n}{n+1} < 1$ for every $n$, but the series diverges. The ratio test needs the ratios to stay below a fixed $\alpha < 1$ eventually.
>
> (e) False. Take $x_n = y_n = \frac{(-1)^n}{\sqrt n}$, as in (c): both series converge and $\sum x_n y_n = \sum \frac1n$ diverges. (Contrast Theorem 6.17, which assumes convergence of $\sum x_n^2$ and $\sum y_n^2$.)

> **Solution 6.4**
>
> (a) The comparison test only draws conclusions from a *larger convergent* series or a *smaller divergent* series. Here $\sum \frac1n$ is larger and divergent; a series below a divergent one may converge or diverge, so nothing follows.
>
> (b) $0 < \frac{1}{n^2 + 500n} \le \frac{1}{n^2}$ and $\sum \frac{1}{n^2}$ converges ($p = 2$), so the series converges.
>
> (c) The identity holds since $\frac{1}{500}\cdot\frac{(n + 500) - n}{n(n+500)} = \frac{1}{n(n+500)}$. For $m \ge 500$,
>
> $\displaystyle s_m = \frac{1}{500}\left( \sum_{n=1}^{m} \frac1n - \sum_{n=501}^{m+500} \frac1n \right) = \frac{1}{500}\left( \sum_{n=1}^{500} \frac1n - \sum_{n=m+1}^{m+500} \frac1n \right) ,$
>
> because the terms $\frac1n$ with $501 \le n \le m$ cancel. The subtracted block has 500 terms, each at most $\frac{1}{m+1}$, so it lies between 0 and $\frac{500}{m+1} \to 0$. By the squeeze theorem $s_m \to \frac{1}{500} H_{500}$, where $H_{500} = \sum_{n=1}^{500} \frac1n \approx 6.7928$. The sum is about $0.01359$.

> **Solution 6.5**
>
> (a) Let $s_m = \sum_{n=1}^m x_n \to s$ and $u_m = \sum_{n=1}^m (x_{2n} + x_{2n+1})$. Then $u_m = x_2 + x_3 + \cdots + x_{2m+1} = s_{2m+1} - x_1$. The sequence $\{s_{2m+1}\}_m$ is a subsequence of $\{s_m\}$, so it converges to $s$ (Theorem 4.8), and $u_m \to s - x_1$.
>
> (b) Let $x_n = (-1)^n$. Then $x_{2n} + x_{2n+1} = 1 - 1 = 0$, so $\sum (x_{2n} + x_{2n+1})$ converges to 0, but $\sum (-1)^n$ diverges because its terms do not tend to 0. Grouping terms can create convergence; it cannot destroy it.

> **Solution 6.6**
>
> (a) If $x_n \ge 0$, then $x_n^+ = x_n$ and $x_n^- = 0$; if $x_n < 0$, then $x_n^+ = 0$ and $x_n^- = -x_n$. In both cases $x_n^+ - x_n^- = x_n$ and $x_n^+ + x_n^- = \lvert x_n \rvert$.
>
> (b) ($\Rightarrow$) $0 \le x_n^\pm \le \lvert x_n \rvert$, so both series converge by comparison. ($\Leftarrow$) $\sum \lvert x_n \rvert = \sum (x_n^+ + x_n^-)$ converges by linearity (Theorem 5.15).
>
> (c) Suppose $\sum x_n$ converges but not absolutely. If $\sum x_n^+$ converged, then $\sum x_n^- = \sum (x_n^+ - x_n)$ would converge by linearity, and by (b) $\sum x_n$ would converge absolutely, a contradiction. Similarly, if $\sum x_n^-$ converged, then $\sum x_n^+ = \sum (x_n + x_n^-)$ would converge, the same contradiction. So both diverge; being series of nonnegative terms, their partial sums tend to $+\infty$.
>
> (d) Start: $+1$, sum $1 > \frac12$. Add $-\frac12$: sum $\frac12 \le \frac12$. Add $+\frac13$: sum $\frac56 \approx 0.8333$. Add $-\frac14$: sum $\frac{7}{12} \approx 0.5833$. Still above, add $-\frac16$: sum $\frac{5}{12} \approx 0.4167$. Below, add $+\frac15$: sum $\frac{37}{60} \approx 0.6167$. The first six terms are $1, -\frac12, \frac13, -\frac14, -\frac16, \frac15$.

> **Solution 6.7**
>
> (a) With $x_n = \frac{n!}{n^n}$,
>
> $\displaystyle \frac{x_{n+1}}{x_n} = \frac{(n+1)!}{(n+1)^{n+1}} \cdot \frac{n^n}{n!} = \frac{(n+1)\, n^n}{(n+1)^{n+1}} = \left(\frac{n}{n+1}\right)^n = \frac{1}{\left(1 + \frac1n\right)^n} .$
>
> By the binomial theorem, $\left(1 + \frac1n\right)^n = 1 + n \cdot \frac1n + (\text{nonnegative terms}) \ge 2$. So every ratio is at most $\frac12$, and $x_n \le \left(\frac12\right)^{n-1} x_1 = 2^{1-n}$; the series converges by comparison with a geometric series. This is the proof of the ratio test with $\alpha = \frac12$ and $M_0 = 1$, and it needs no limit. (The limit of the ratio is in fact $\frac1e$, by a calculus fact about $\left(1 + \frac1n\right)^n$.)
>
> (b) With $x_n = \binom{2n}{n}5^{-n} = \frac{(2n)!}{(n!)^2 5^n}$,
>
> $\displaystyle \frac{x_{n+1}}{x_n} = \frac{(2n+2)(2n+1)}{(n+1)^2} \cdot \frac15 = \frac{2(2n+1)}{5(n+1)} = \frac{2}{5} \cdot \frac{2 + 1/n}{1 + 1/n} \longrightarrow \frac45 < 1 .$
>
> The series converges. (Its sum is $\sqrt5 - 1 \approx 1.2361$, from the binomial series of calculus; not needed here.)
>
> (c) The ratio is $\frac{(n+1)!}{10^{n+1}} \cdot \frac{10^n}{n!} = \frac{n+1}{10} \to \infty$. In particular it exceeds 1 for all $n \ge 10$, so from $n = 10$ on the terms increase and cannot tend to 0; the series diverges. The early terms $0.1, 0.02, 0.006, \ldots$ are tiny and decrease until $n = 9$, which shows again that only the tail matters.

> **Solution 6.8**
>
> (a) The root of the first series is $\frac{2n+1}{5n-2} = \frac{2 + 1/n}{5 - 2/n} \to \frac25 < 1$: it converges absolutely. For the second, $\left(\frac{2^n}{n^5}\right)^{1/n} = \frac{2}{(n^{1/n})^5} \to \frac{2}{1} = 2 > 1$ by Theorem 5.1(3): it diverges. (Directly, $\frac{2^n}{n^5} \to \infty$.)
>
> (b) The exponent is $-1 - n$ for odd $n$ and $1 - n$ for even $n$. The ratio is $\frac{x_{n+1}}{x_n} = 3^{(-1)^{n+1} - (-1)^n - 1} = 3^{-2(-1)^n - 1}$, which equals $3$ for odd $n$ and $3^{-3} = \frac{1}{27}$ for even $n$. It has no limit, so the ratio test does not apply. The root is $3^{(-1)^n/n - 1} = \frac13 \cdot 3^{(-1)^n/n}$; as in Worked example 6.6(b), $3^{\pm 1/n} \to 1$ along both parities, so the root tends to $\frac13 < 1$ and the series converges absolutely. Sum: odd terms $\sum_{k \ge 0} 3^{-2-2k} = \frac{1/9}{1 - 1/9} = \frac18$; even terms $\sum_{k \ge 1} 3^{1 - 2k} = 3 \cdot \frac{1/9}{1 - 1/9} = \frac38$. Total $\frac12$.

> **Solution 6.9**
>
> (a) With $\varepsilon = 1$ there is $N$ such that $\frac{a_n}{b_n} < 1$, that is $0 < a_n < b_n$, for $n \ge N$. Corollary 6.5(1) with $C = 1$ shows that $\sum a_n$ converges.
>
> (b) $a_n = \frac{1}{n^2}$, $b_n = \frac1n$: $\frac{a_n}{b_n} = \frac1n \to 0$, $\sum a_n$ converges, $\sum b_n$ diverges. In the proof of Theorem 6.7 the lower bound $\frac{L}{2} b_n < a_n$ is exactly what fails when $L = 0$.
>
> (c) The denominator $n^2 - n + 1 = n(n-1) + 1 \ge 1$ is positive. Compare with $b_n = n^{-3/2}$:
>
> $\displaystyle \frac{a_n}{b_n} = \frac{(\sqrt n + 1)\, n^{3/2}}{n^2 - n + 1} = \frac{n^2 + n^{3/2}}{n^2 - n + 1} = \frac{1 + n^{-1/2}}{1 - n^{-1} + n^{-2}} \longrightarrow 1 .$
>
> Since $\sum n^{-3/2}$ converges ($p = \frac32$), the series converges by Theorem 6.7.

> **Solution 6.10**
>
> All terms are positive. Both subsequences tend to 0 ($\frac{1}{k^2} \to 0$ and $\frac1k \to 0$), so $x_n \to 0$ (Exercise 4.12). It is not monotone: $x_3 = \frac14 < x_4 = \frac12$. With the signs $(-1)^n$, odd terms are subtracted and even terms added, so
>
> $\displaystyle s_{2k} = \sum_{j=1}^{k} \left( -\frac{1}{j^2} + \frac{1}{j} \right) = \sum_{j=1}^k \frac1j - \sum_{j=1}^k \frac{1}{j^2} \ge \sum_{j=1}^k \frac1j - 2 ,$
>
> using the bound $\sum_{j=1}^k \frac{1}{j^2} < 2$ from Chapter 5. The harmonic partial sums are unbounded, so $\{s_{2k}\}$ is unbounded, hence so is $\{s_m\}$, and the series diverges. The failing hypothesis is monotonicity.

> **Solution 6.11**
>
> The terms $\frac{1}{n^3}$ decrease to 0, so Theorem 6.13 (applied to $-t_m$) gives $\lvert t - t_m \rvert \le \frac{1}{(m+1)^3}$. We need $(m+1)^3 \ge 1000$, that is $m + 1 \ge 10$. The smallest such $m$ is 9 (for $m = 8$ the bound is $\frac1{729} > 10^{-3}$). Then
>
> $\displaystyle t_9 = 1 - \frac18 + \frac1{27} - \frac1{64} + \frac1{125} - \frac1{216} + \frac1{343} - \frac1{512} + \frac1{729} \approx 0.902116 .$
>
> Since $t_m$ for this series is $-1$ times a partial sum of $\sum (-1)^n \frac{1}{n^3}$, the odd partial sums $t_1, t_3, \ldots$ lie *above* $t$; so $t_9$ overestimates, and $t \in [t_9 - 0.001, t_9]$. (The sum is $\frac34 \zeta(3) \approx 0.901543$, beyond the course; the actual error is about $0.00057$.)

> **Solution 6.12**
>
> (a) Geometric with ratio $-3x$: converges if and only if $\lvert 3x \rvert < 1$, that is $-\frac13 < x < \frac13$; absolutely on the same set (the absolute series is geometric with ratio $3\lvert x \rvert$). For $\lvert x \rvert \ge \frac13$ the terms do not tend to 0.
>
> (b) Ratio: $\frac{\lvert x \rvert^{n+1}/((n+1)2^{n+1})}{\lvert x \rvert^n/(n 2^n)} = \frac{\lvert x \rvert}{2} \cdot \frac{n}{n+1} \to \frac{\lvert x \rvert}{2}$. Absolute convergence for $\lvert x \rvert < 2$, divergence for $\lvert x \rvert > 2$. At $x = 2$: $\sum \frac1n$, divergent. At $x = -2$: $\sum \frac{(-1)^n}{n}$, conditionally convergent. Converges on $[-2, 2)$; absolutely on $(-2, 2)$.
>
> (c) Ratio: $\frac{\lvert x+1 \rvert\, (3n)!}{(3n+3)!} = \frac{\lvert x + 1 \rvert}{(3n+1)(3n+2)(3n+3)} \to 0$. Converges absolutely for every real $x$.
>
> (d) For $x \ne 0$ the ratio is $\frac{((n+1)!)^2}{(n!)^2}\lvert x \rvert = (n+1)^2 \lvert x \rvert \to \infty$, so it exceeds 1 eventually and the series diverges. It converges (absolutely) only at $x = 0$.

> **Solution 6.13**
>
> (a) The term is $\left(-\frac{x+5}{7}\right)^n$: geometric with ratio $r = -\frac{x+5}{7}$. It converges if and only if $\lvert x + 5 \rvert < 7$, that is $-12 < x < 2$, absolutely on the same set, with sum $\frac{1}{1 - r} = \frac{1}{1 + \frac{x+5}{7}} = \frac{7}{x + 12}$. (Check $x = -5$: sum 1.)
>
> (b) If $\lvert x \rvert \ge 1$, then $\lvert n x^{n^2} \rvert \ge n \ge 1$, the terms do not tend to 0, and the series diverges. If $\lvert x \rvert < 1$, the root is $\lvert n x^{n^2} \rvert^{1/n} = n^{1/n} \lvert x \rvert^{n} \to 1 \cdot 0 = 0$, using Theorem 5.1(3) and $\lvert x \rvert^n \to 0$ (Theorem 4.7). The series converges absolutely. Answer: converges exactly on $(-1, 1)$, absolutely there.

> **Solution 6.14**
>
> Let $A = \sum_{j=0}^\infty \lvert a_j \rvert$ and $B = \sum_{k=0}^\infty \lvert b_k \rvert$. For each $n$, $\lvert c_n \rvert \le \sum_{j=0}^{n} \lvert a_j \rvert \lvert b_{n-j} \rvert$ (Lemma 6.1). Summing for $n = 0, \ldots, m$, the right side is a sum of products $\lvert a_j \rvert \lvert b_k \rvert$ over pairs with $j + k \le m$, each pair once. Every such pair has $j \le m$ and $k \le m$, so these products all appear in the expansion of $\left(\sum_{j=0}^m \lvert a_j \rvert\right)\left(\sum_{k=0}^m \lvert b_k \rvert\right)$, whose other terms are nonnegative. Hence
>
> $\displaystyle \sum_{n=0}^m \lvert c_n \rvert \le \Big(\sum_{j=0}^m \lvert a_j \rvert\Big)\Big(\sum_{k=0}^m \lvert b_k \rvert\Big) \le A B .$
>
> The partial sums of $\sum \lvert c_n \rvert$ are bounded, so $\sum c_n$ converges absolutely.
>
> For $a_n = b_n = 2^{-n}$: $c_n = \sum_{j=0}^{n} 2^{-j} 2^{-(n-j)} = (n+1)2^{-n}$. Its sum is $\sum_{n=0}^\infty (n+1) 2^{-n} = 4$: indeed, with $S = \sum (n+1)2^{-n}$, $S - \frac12 S = \sum_{n \ge 0} 2^{-n} = 2$ (subtract the shifted series term by term, legitimate by linearity), so $S = 4 = 2 \cdot 2 = \left(\sum a_n\right)\left(\sum b_n\right)$, as Mertens' theorem (Lebl, Theorem 2.6.5) predicts.

> **Solution 6.15**
>
> (a) Apply Theorem 6.17 with $x_n = a_n$ and $y_n = \frac1n$: $\sum y_n^2 = \sum \frac{1}{n^2}$ converges, with sum at most 2 (Chapter 5). So $\sum \frac{a_n}{n}$ converges absolutely and
>
> $\displaystyle \sum_{n=1}^\infty \frac{\lvert a_n \rvert}{n} \le \Big(\sum a_n^2\Big)^{1/2} \Big(\sum \frac{1}{n^2}\Big)^{1/2} \le \sqrt2\, \Big(\sum a_n^2\Big)^{1/2} .$
>
> Check with $a_n = \frac1n$: the left side is $\sum \frac{1}{n^2} \approx 1.6449$ and the right side is $\sqrt{2 \times 1.6449} \approx 1.8138$.
>
> (b) Let $X = \sum x_n^2$ and $Y = \sum y_n^2$. By Theorem 6.17, $\sum x_n y_n$ converges (absolutely) with $\left\lvert \sum x_n y_n \right\rvert \le \sqrt X \sqrt Y$. Since $(x_n + y_n)^2 = x_n^2 + 2x_n y_n + y_n^2$, linearity shows that $\sum (x_n + y_n)^2$ converges, with sum $X + 2\sum x_n y_n + Y \le X + 2\sqrt X \sqrt Y + Y = (\sqrt X + \sqrt Y)^2$. Taking square roots gives the inequality.

> **Solution 6.16**
>
> (a) The overhang is $\frac{H_n}{2}$, and $H_n$ is unbounded by Theorem 6.1, so for every target $T$ some $n$ gives $\frac{H_n}{2} > T$.
>
> (b) We need $H_n \ge 4$. Direct computation gives $H_{30} \approx 3.9950 < 4$ and $H_{31} \approx 4.0272 \ge 4$, so 31 blocks.
>
> (c) Theorem 6.1 gives $H_{2^\ell} \ge 1 + \frac{\ell}{2}$, which is $\ge 4$ for $\ell = 6$: it guarantees success with $2^6 = 64$ blocks, about twice the true minimum.
>
> (d) We need $H_n \ge 20$. By Section 6.1 the first such $n$ is $272\,400\,600$: over 272 million blocks for ten block lengths of overhang.

> **Solution 6.17**
>
> (a) Write $r_n = \frac{\lvert x_{n+1} \rvert}{\lvert x_n \rvert}$, so $r_n \to L \ge 0$. Let $\varepsilon > 0$, and in case $L > 0$ also require $\varepsilon < L$. There is $M$ with $L - \varepsilon < r_n < L + \varepsilon$ for $n \ge M$. Multiplying the inequalities $\lvert x_{k+1} \rvert < (L + \varepsilon)\lvert x_k \rvert$ for $k = M, \ldots, n - 1$ gives $\lvert x_n \rvert \le \lvert x_M \rvert (L+\varepsilon)^{n - M} = C_2 (L + \varepsilon)^n$, with the constant $C_2 = \lvert x_M \rvert (L + \varepsilon)^{-M} > 0$. Taking $n$-th roots,
>
> $\displaystyle \lvert x_n \rvert^{1/n} \le C_2^{1/n} (L + \varepsilon) \longrightarrow L + \varepsilon ,$
>
> because $C_2^{1/n} \to 1$ (Theorem 5.1(2)). So for all large $n$, $\lvert x_n \rvert^{1/n} < L + 2\varepsilon$. If $L > 0$, the same argument with $\lvert x_{k+1} \rvert > (L - \varepsilon)\lvert x_k \rvert$ gives $\lvert x_n \rvert^{1/n} \ge C_1^{1/n}(L - \varepsilon) \to L - \varepsilon$, with $C_1 = \lvert x_M \rvert (L - \varepsilon)^{-M} > 0$, so $\lvert x_n \rvert^{1/n} > L - 2\varepsilon$ for all large $n$. If $L = 0$, the lower bound $\lvert x_n \rvert^{1/n} \ge 0 > L - 2\varepsilon$ is automatic. Since $\varepsilon$ was arbitrary (small), $\lvert x_n \rvert^{1/n} \to L$.
>
> (b) If the ratio test decides the series, its $L$ exists and is not 1; by (a) the root limit exists and equals the same $L$, so the root test gives the same verdict. The converse fails: in Worked example 6.6(b) and Exercise 6.8(b) the root limit exists while the ratios oscillate without a limit.

## 6.14 Summary

The harmonic series shows that terms tending to zero do not make a series converge; convergence is decided by how fast the terms shrink, and only proofs can settle it. For nonnegative terms everything reduces to bounded partial sums, and the comparison test turns this into a practical method: bound your series above by a convergent benchmark, or below by a divergent one. The two benchmark families are geometric series ($\sum r^n$ converges iff $\lvert r \rvert < 1$) and $p$-series ($\sum n^{-p}$ converges iff $p > 1$), and the dyadic block argument shows that the second family is secretly governed by the first.

For series with signs, absolute convergence is the robust notion. It implies convergence (through the Cauchy criterion and the completeness of $\mathbb{R}$), it survives every rearrangement, and every computational test proves it: the ratio and root tests are comparisons with a geometric series, carried out far enough into the tail, with a safety margin $\alpha < 1$. Conditional convergence is the fragile alternative, detected by the alternating series theorem and destroyed by reordering. Finally, the tests combine into a method for power-type series: ratio or root test for the open interval, hand checks at the endpoints. The midterm that closes the first half of 18.100A tests exactly this method, together with the set theory, limits and limsup of the earlier chapters.

- Term test: if $x_n \not\to 0$ the series diverges; the converse is false ($\sum \frac1n$).
- Absolute convergence ($\sum \lvert x_n \rvert < \infty$) implies convergence, and $\lvert \sum x_n \rvert \le \sum \lvert x_n \rvert$.
- Comparison: $0 \le x_n \le y_n$; bigger convergent gives convergent, smaller divergent gives divergent; only the tail matters.
- Limit comparison: $a_n, b_n > 0$ and $a_n / b_n \to L > 0$ give the same behaviour (Midterm 5(a)).
- Ratio and root tests: $L < 1$ absolute convergence, $L > 1$ divergence, $L = 1$ no information; the root test (with limsup) is the stronger, the ratio test often the easier.
- Alternating series: $x_n$ decreasing to 0 makes $\sum (-1)^n x_n$ converge, with error at most the next term.
- Absolutely convergent series can be rearranged freely; conditionally convergent ones can be rearranged to any sum.
- Power-type series: ratio or root test gives the interior; always check the endpoints separately.
- Cauchy–Schwarz: $\sum x_n^2, \sum y_n^2 < \infty$ imply $\sum \lvert x_n y_n \rvert \le (\sum x_n^2)^{1/2}(\sum y_n^2)^{1/2}$.

## Sources

Course: MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, [https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/](https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/).

- Lecture 11, "Absolute Convergence and the Comparison Test for Series" (lecture notes and video transcript): Recall 1 and Question 2 (Section 6.1), Theorem 3 and Remark 4 (Theorem 6.1), Theorem 6 (used as Theorem 5.21), Definition 7 (Definition 6.1), Theorem 8 with its inductive claim (Lemma 6.1, Theorem 6.2), Remark 9 (Section 6.2), Theorem 10 (Theorem 6.4), Remark 11 (Section 6.3), Theorem 12 (Theorem 6.6); the transcript's remarks on "not fickle" absolutely convergent series and on geometric series underlying all tests.
- Lecture 12, "The Ratio, Root, and Alternating Series Tests" (lecture notes and video transcript): the comparison example and the warning about wrong-way inequalities (Section 6.3, with new numbers), Theorem 1 (Theorem 6.8), Examples 2 and 3 (Worked example 6.4), Remark 4 and the $L = 1$ examples (Section 6.6), Theorem 5 and Remark 6 (Theorem 6.9), Theorem 7 (Theorem 6.11) and the remark that it is not really a "test", Corollary 8 (Corollary 6.12), Theorem 9 of the notes (Theorem 6.14; not reached in the recorded lecture).
- Assignment 6: Lebl Exercises 2.5.3 (adapted as Exercise 6.1), 2.5.4 (adapted as Exercise 6.5), 2.5.10 (Corollary 6.3), 2.6.1 (adapted as Exercise 6.2) and 2.6.13 (Exercise 6.3(c)).
- Assignment 7: Problem 1, Lebl Exercise 2.6.2 (Exercise 6.14); Problem 2 (Section 6.10, adapted as Exercise 6.12); Problem 3 (Theorem 6.17, used in Exercise 6.15). Problems 4 to 6 concern cluster points and limits of functions and belong to Chapter 7.
- Midterm Exam, October 16, 2020: Problem 5(a) (Theorem 6.7), Problem 5(b) (Worked example 6.12, adapted as Exercise 6.13), and the remaining problems mapped and solved in Section 6.12; the course calendar for its position after Lecture 12.
- Recitation, "Midterm Exam Review": the review themes and the two checklists (Section 6.12), the two series to remember (Section 6.4), Problem 9 (adapted as Worked example 6.5), and the remark that the ratio test is unhelpful for $\sum n^{-\alpha}$ (Section 6.6).

Supplementary (assigned reading): J. Lebl, *Basic Analysis I: Introduction to Real Analysis*, Section 2.5 (Exercises 2.5.6 and 2.5.11) and Section 2.6 "More on series": Proposition 2.6.1 (Theorem 6.10), Proposition 2.6.2 and the remark on $\sum (-1)^n n^{-p}$ (Corollary 6.12), Proposition 2.6.3 and Example 2.6.4 (Section 6.9), Exercise 2.6.3, Theorem 2.6.5 (mentioned in Solution 6.14), Examples 2.6.7 to 2.6.9 and Propositions 2.6.10 and 2.6.11 (Section 6.10, Theorem 6.15), Exercise 2.6.12 (Exercise 6.10).

Author-supplied (beyond the course): the indices 12367 and 272400600 for the harmonic series, Theorem 6.13 (read off the proof of Theorem 6.11), the numerical values $\ln 2$, $\frac32 \ln 2$, $e^5$, $\frac34\zeta(3)$ and $\sqrt5 - 1$ quoted for comparison, the Lagrange-identity proof of Lemma 6.16, the $\ell^2$ remark, the decision procedure of Section 6.12, the block-stacking application, Exercise 6.17, and all worked examples and exercises not marked as adapted.
