## 5.1 Bounded sequences that refuse to converge

Chapter 4 gave us one reliable way to prove that a sequence converges without knowing its limit: show it is bounded and monotone. Most sequences are not monotone. The sequence $(-1)^n$ jumps between $-1$ and $1$ forever. It is bounded, it does not converge, and yet it is not chaotic either: its odd-numbered terms form the constant sequence $-1, -1, -1, \ldots$, and its even-numbered terms form $1, 1, 1, \ldots$. Both of those subsequences converge.

At the start of Lecture 9 of 18.100A, Casey Rodriguez uses exactly this observation to pose the question that drives the first half of this chapter. The notes state it as Question 2: *does a bounded sequence have a convergent subsequence?* The word "bounded" cannot be dropped. The sequence $x_n = n$, that is $1, 2, 3, \ldots$, has no convergent subsequence at all, because every subsequence of it is unbounded, and Chapter 4 showed that convergent sequences are bounded (Theorem 4.4).

The answer, due to Bolzano and Weierstrass, is yes, and it is one of the most used theorems in analysis. The lecture proves it by introducing two numbers attached to every bounded sequence, the **limit superior** and the **limit inferior**. They measure where the sequence "ends up" in the long run even when it has no limit: for $(-1)^n$ they will be $1$ and $-1$, the two values the sequence keeps returning to.

The second half of the chapter (Lecture 10) answers a different practical problem. To prove from the definition that $x_n \to x$ you must first know $x$. For many sequences nobody knows a formula for the limit. A sequence as simple as

$$
1, \quad 1 + \frac14, \quad 1 + \frac14 + \frac19, \quad 1 + \frac14 + \frac19 + \frac1{16}, \quad \ldots
$$

has a limit that took Euler years to identify. We would like a test for convergence that looks only at the terms. The **Cauchy criterion** is that test: it asks whether the terms eventually stay close *to each other*. Proving that this criterion works in $\mathbb{R}$ (the **completeness** of the real numbers) uses Bolzano–Weierstrass, and it fails in $\mathbb{Q}$. Finally, Cauchy's criterion is exactly what makes the theory of **infinite series** work, and the chapter closes with the first facts about series: what it means to add infinitely many numbers, the geometric series, and the test that the terms of a convergent series must go to zero.

## 5.2 Three special sequences

Before the main topic, Lecture 9 adds three limits to our toolbox. They appear again and again (for example in the root test of Chapter 6), and their proofs are good practice with the squeeze theorem.

> **Theorem 5.1 (some special sequences)**
>
> 1. If $p > 0$, then $\lim_{n\to\infty} n^{-p} = 0$.
> 2. If $p > 0$, then $\lim_{n\to\infty} p^{1/n} = 1$.
> 3. $\lim_{n\to\infty} n^{1/n} = 1$.

Recall the notation. For $p > 0$ and a natural number $n$, $p^{1/n}$ is the unique positive real number whose $n$-th power is $p$; Chapter 2 showed that it exists, using the least upper bound property. For a real exponent like $n^{-p}$ with $p = \sqrt 2$ we rely on the familiar properties of powers from calculus: $n^{-p} = 1/n^p$, and $n^p$ increases with $n$. The interesting statements are 2 and 3. They say that taking an $n$-th root of a fixed positive number, or even of the growing number $n$ itself, pushes it towards 1. Intuitively, taking the $n$-th root undoes $n$ multiplications, and $n$ multiplications can turn a number only slightly bigger than 1 into something enormous. So the $n$-th root of a large number need only be slightly bigger than 1.

### Proof of part 1

Let $\varepsilon > 0$. By the Archimedean property choose $M \in \mathbb{N}$ with $M > (1/\varepsilon)^{1/p}$. Raising both sides to the positive power $p$ preserves the inequality, so $M^p > 1/\varepsilon$, that is, $1/M^p < \varepsilon$. For $n \ge M$ we have $n^p \ge M^p$, hence

$$
\left\lvert \frac{1}{n^p} - 0 \right\rvert = \frac{1}{n^p} \le \frac{1}{M^p} < \varepsilon .
$$

That is the definition of $n^{-p} \to 0$. For $p = 1$ this is the familiar $1/n \to 0$; for $p = 1/2$ it says $1/\sqrt n \to 0$, and with $\varepsilon = 0.01$ the proof asks for $M > 100^2 = 10000$. Indeed $1/\sqrt{10001} \approx 0.0099995 < 0.01$, while $1/\sqrt{10000} = 0.01$ exactly, which is not strictly less. $\blacksquare$

### Proof of part 2

*Case $p > 1$.* First, $p^{1/n} > 1$. If instead $p^{1/n} \le 1$, then multiplying the inequality $p^{1/n} \le 1$ by itself $n$ times (all quantities positive) would give $p = (p^{1/n})^n \le 1$, contradicting $p > 1$. So the number

$$
h_n = p^{1/n} - 1
$$

is positive. Now write $p = (p^{1/n})^n = (1 + h_n)^n$ and use Bernoulli's inequality, $(1 + h)^n \ge 1 + nh$ for $h \ge -1$ (Chapter 1, Worked example 1.8):

$$
p = (1 + h_n)^n \ge 1 + n h_n .
$$

Subtract 1 and divide by $n$: $h_n \le (p - 1)/n$. Altogether

$$
0 < p^{1/n} - 1 \le \frac{p - 1}{n} .
$$

The right side tends to 0 (it is a constant times $1/n$), and the left side is the constant 0. By the squeeze theorem, $p^{1/n} - 1 \to 0$, so $p^{1/n} \to 1$. Numerical check with $p = 2$ and $n = 10$: $2^{1/10} \approx 1.07177$, so $h_{10} \approx 0.07177$, comfortably below the bound $(2 - 1)/10 = 0.1$.

*Case $p = 1$.* Then $p^{1/n} = 1$ for every $n$, a constant sequence.

*Case $0 < p < 1$.* Then $1/p > 1$, so by the first case $(1/p)^{1/n} \to 1$. Since $(1/p)^{1/n} = 1/p^{1/n}$ (both are positive and their $n$-th power is $1/p$), the quotient law for limits (Theorem 4.12; the limit 1 is nonzero) gives

$$
p^{1/n} = \frac{1}{(1/p)^{1/n}} \to \frac{1}{1} = 1 .
$$

In all cases the limit is 1. $\blacksquare$

### Proof of part 3

Bernoulli's inequality is too weak here: it would give $n \ge 1 + n h_n$, that is $h_n \le (n - 1)/n$, which does not go to zero. The lecture uses the next term of the binomial theorem instead. Set

$$
x_n = n^{1/n} - 1 .
$$

For $n \ge 1$, $n^{1/n} \ge 1$ (the argument used in part 2 shows that a positive number whose $n$-th power is at least 1 is itself at least 1), so $x_n \ge 0$. By the binomial theorem,

$$
n = (1 + x_n)^n = \sum_{j=0}^{n} \binom{n}{j} x_n^{\,j} .
$$

Every term of this sum is nonnegative because $x_n \ge 0$. Throwing away all terms except the one with $j = 2$ can only make the sum smaller, so for $n \ge 2$

$$
n \ge \binom{n}{2} x_n^2 = \frac{n!}{2!\,(n-2)!} x_n^2 = \frac{n(n-1)}{2} x_n^2 .
$$

Divide by the positive number $n(n-1)/2$ (this needs $n \ge 2$): $x_n^2 \le 2/(n - 1)$, and taking square roots of nonnegative numbers,

$$
0 \le x_n \le \sqrt{\frac{2}{n - 1}} \qquad (n \ge 2) .
$$

The right side tends to 0: $2/(n-1) \to 0$ and square roots preserve limits (Theorem 4.13). By the squeeze theorem $x_n \to 0$, which means $n^{1/n} \to 1$. $\blacksquare$

Why does the $j = 2$ term succeed where Bernoulli (the $j = 1$ term) fails? The $j = 1$ term is $n x_n$, and comparing it with $n$ only says $x_n \le 1$. The $j = 2$ term grows like $n^2 x_n^2 / 2$, one power of $n$ faster than the left side $n$, and that extra power of $n$ forces $x_n$ down.

> **Worked example 5.1: how far out must we go?**
>
> Find an $M$ such that $\lvert n^{1/n} - 1 \rvert < 0.1$ for all $n \ge M$, first from the proof and then exactly.
>
> *From the proof.* It suffices that $\sqrt{2/(n-1)} < 0.1$, that is $2/(n-1) < 0.01$, that is $n - 1 > 200$. So $M = 202$ works. Check: at $n = 202$ the bound is $\sqrt{2/201} \approx 0.0998 < 0.1$.
>
> *Exactly.* A few values: $1^{1/1} = 1$, $2^{1/2} \approx 1.4142$, $3^{1/3} \approx 1.4422$, $4^{1/4} \approx 1.4142$, $5^{1/5} \approx 1.3797$. The sequence rises from $n = 1$ to $n = 3$ and then falls. It falls for every $n \ge 3$: the inequality $(n+1)^{1/(n+1)} < n^{1/n}$ is equivalent, after raising both sides to the power $n(n+1)$, to $(n+1)^n < n^{n+1}$, that is, to $(1 + \frac1n)^n < n$. The binomial theorem gives $(1 + \frac1n)^n = \sum_{j=0}^{n} \binom{n}{j} n^{-j}$, and $\binom{n}{j} n^{-j} = \frac{n(n-1)\cdots(n-j+1)}{n^j} \cdot \frac{1}{j!} \le \frac{1}{j!} \le \frac{1}{2^{j-1}}$ for $j \ge 1$, so $(1 + \frac1n)^n \le 1 + 1 + \frac12 + \frac14 + \cdots + \frac1{2^{n-1}} < 3 \le n$. Since the sequence decreases from $n = 3$ on, the first $n \ge 3$ with $n^{1/n} < 1.1$ is the exact answer. Computing: $38^{1/38} \approx 1.10046$ and $39^{1/39} \approx 1.09849$. So the smallest valid $M$ is 39.
>
> As in Chapter 4, the proof's $M = 202$ is valid but far from optimal. A proof needs *some* $M$, not the best one.

The three limits combine with the limit laws. For example $(n^2)^{1/n} = (n^{1/n})^2 \to 1^2 = 1$, and $(5n)^{1/n} = 5^{1/n} \cdot n^{1/n} \to 1 \cdot 1 = 1$. Exercise 5.3 uses the squeeze theorem to handle sums like $(2^n + 5^n)^{1/n}$.

## 5.3 Limit superior and limit inferior

### The idea: look only at what is still ahead

Here is a bounded sequence that does not converge, from Recitation 6 of the course:

$$
2,\ -1,\ 1 + \tfrac12,\ -\tfrac12,\ 1 + \tfrac13,\ -\tfrac13,\ \ldots \qquad\text{that is}\qquad x_{2m-1} = 1 + \frac1m,\quad x_{2m} = -\frac1m .
$$

Its supremum is 2 and its infimum is $-1$, but those numbers describe the first two terms, not the long-run behaviour. In the long run the odd terms crowd towards 1 from above and the even terms crowd towards 0 from below. We want numbers that ignore the beginning of a sequence and capture "the highest level it keeps reaching" and "the lowest level it keeps reaching".

The trick is to stand at position $n$ and look only at what is still ahead. Picture walking along a mountain road whose heights are $x_1, x_2, x_3, \ldots$. At step $n$ you ask: what is the highest point of the road from here on? Call it $a_n$. As you walk on, the part of the road ahead of you shrinks, so the highest point ahead can only stay the same or go down. Similarly the lowest point ahead, $b_n$, can only stay the same or go up. Two monotone, bounded sequences converge (Chapter 4), so these "ceilings" and "floors" have limits. Those limits are the limit superior and the limit inferior.

The analogy needs one correction. On a real road there is a highest point ahead. For a sequence there may not be a largest term among $x_n, x_{n+1}, \ldots$; there is only a *least upper bound*. For the sequence $1 - \frac1k$, no term from position $n$ on is the largest, but the supremum of those terms is 1. That is why the definition uses sup and inf rather than max and min, and why it needs the least upper bound property of $\mathbb{R}$.

### The definition

> **Definition 5.1 (limit superior and limit inferior)**
>
> Let $\{x_n\}$ be a bounded sequence. For each $n \in \mathbb{N}$ let
>
> $\displaystyle a_n = \sup\{x_k \mid k \ge n\}, \qquad b_n = \inf\{x_k \mid k \ge n\} .$
>
> The **limit superior** and **limit inferior** of $\{x_n\}$ are
>
> $\displaystyle \limsup_{n\to\infty} x_n = \lim_{n\to\infty} a_n, \qquad \liminf_{n\to\infty} x_n = \lim_{n\to\infty} b_n .$

Read the notation carefully. The set $\{x_k \mid k \ge n\}$ is the set of values taken by the $n$-tail of the sequence, the terms from position $n$ on. It is nonempty and bounded (because the whole sequence is bounded), so by the least upper bound property its supremum $a_n$ and its infimum $b_n$ exist. The letter $k$ is a dummy index; the set depends only on $n$. We often write $\limsup x_n$ and $\liminf x_n$ without the "$n \to \infty$" underneath (the course's Notation 10), and some books write $\overline{\lim}\, x_n$ and $\underline{\lim}\, x_n$.

The definition as written has a gap: a limit need not exist. The lecture defines the two numbers "if the limits exist" and immediately proves that they always do.

> **Theorem 5.2 (limsup and liminf exist)**
>
> Let $\{x_n\}$ be bounded, and let $a_n$, $b_n$ be as in Definition 5.1. Then
>
> 1. $\{a_n\}$ is monotone decreasing and bounded, and $\{b_n\}$ is monotone increasing and bounded; hence both converge, so $\limsup x_n$ and $\liminf x_n$ exist;
> 2. $\liminf x_n \le \limsup x_n$.

**Proof.** (1) For every $n$, the tail starting at $n + 1$ is part of the tail starting at $n$:

$$
\{x_k \mid k \ge n + 1\} \subseteq \{x_k \mid k \ge n\} .
$$

Any upper bound of the larger set is an upper bound of the smaller set. In particular $a_n$ is an upper bound of the smaller set, so the *least* upper bound of the smaller set is at most $a_n$:

$$
a_{n+1} = \sup\{x_k \mid k \ge n + 1\} \le \sup\{x_k \mid k \ge n\} = a_n .
$$

In the same way (a lower bound of the larger set is a lower bound of the smaller one) $b_{n+1} \ge b_n$. Since $\{x_n\}$ is bounded, there is $B \ge 0$ with $-B \le x_n \le B$ for all $n$. Then $B$ is an upper bound and $-B$ a lower bound of every tail set, and the infimum of a nonempty set is at most its supremum, so

$$
-B \le b_n \le a_n \le B \qquad\text{for all } n .
$$

Thus $\{a_n\}$ is decreasing and bounded, and $\{b_n\}$ is increasing and bounded. By the monotone convergence theorem (Theorems 4.5 and 4.6) both converge.

(2) From $b_n \le a_n$ for all $n$ and the fact that limits preserve non-strict inequalities (Theorem 4.11), $\liminf x_n = \lim b_n \le \lim a_n = \limsup x_n$. $\blacksquare$

The proof also tells us *what* the limits are: by the monotone convergence theorem, $\limsup x_n = \inf_n a_n$ and $\liminf x_n = \sup_n b_n$. In words, the limit superior is the smallest of the tail suprema, the lowest ceiling.

### First examples

The lecture computes two examples.

For $x_n = (-1)^n$, every tail contains both values: $\{(-1)^k \mid k \ge n\} = \{-1, 1\}$ for every $n$. So $a_n = 1$ and $b_n = -1$ for all $n$, and

$$
\limsup (-1)^n = 1, \qquad \liminf (-1)^n = -1 .
$$

For $x_n = 1/n$, the tail set is $\{\frac1n, \frac1{n+1}, \frac1{n+2}, \ldots\}$. Its largest element is its first, so $a_n = 1/n$ (a set that contains one of its upper bounds has that element as its supremum). Its infimum is 0: 0 is a lower bound, and any $c > 0$ is not, because by the Archimedean property some $1/k$ with $k \ge n$ is smaller than $c$. So $b_n = 0$ for every $n$, and

$$
\limsup \frac1n = \lim \frac1n = 0, \qquad \liminf \frac1n = \lim 0 = 0 .
$$

Rodriguez points out the difference between the two examples: the second sequence converges and its limsup equals its liminf; the first does not converge and its limsup and liminf differ. Section 5.6 proves that this is always the case.

For the Recitation 6 sequence above, the tail from position $2m - 1$ contains the odd terms $1 + \frac1j$ for $j \ge m$ (largest: $1 + \frac1m$) and the even terms $-\frac1j$ for $j \ge m$ (smallest: $-\frac1m$). So $a_{2m-1} = 1 + \frac1m$ and $b_{2m-1} = -\frac1m$. Both subsequences of $a_n$ and $b_n$ along odd indices converge, to 1 and 0; since $\{a_n\}$ and $\{b_n\}$ are monotone and a monotone sequence with a convergent subsequence converges to the same limit (the subsequence is bounded, hence so is the monotone sequence, hence it converges, and its limit must agree with the subsequence's by Theorem 4.8), we get

$$
\limsup x_n = 1, \qquad \liminf x_n = 0 .
$$

As the recitation says, these two numbers tell us much more about the sequence than its supremum 2 and infimum $-1$ do.

> **Worked example 5.2: a ceiling that is reached, a floor that is not**
>
> Let $x_n = (-1)^n + \frac1n$. The first terms are $x_1 = 0$, $x_2 = 1.5$, $x_3 = -\frac23$, $x_4 = 1.25$, $x_5 = -0.8$, $x_6 = \frac76$.
>
> *Tail suprema.* Even-indexed terms are $1 + \frac1k$, odd-indexed terms are $-1 + \frac1k \le 0$ (with equality only for $k = 1$, where $x_1 = 0$), so every odd-indexed term is smaller than every even-indexed term. The largest term in the tail from $n$ on is the even term with the smallest even index $k \ge n$, because $1 + \frac1k$ decreases in $k$. So $a_n = 1 + \frac{1}{e(n)}$, where $e(n)$ is $n$ if $n$ is even and $n + 1$ if $n$ is odd. Values: $a_1 = a_2 = 1.5$, $a_3 = a_4 = 1.25$, $a_5 = a_6 = \frac76$, $a_7 = a_8 = 1.125$. Since $e(n) \ge n$, we have $1 \le a_n \le 1 + \frac1n$, so $a_n \to 1$ by the squeeze theorem.
>
> *Tail infima.* The odd terms $-1 + \frac1k$ in the tail decrease towards $-1$ without reaching it, and the even terms are positive. The infimum of the tail is therefore $-1$: it is a lower bound (every term is greater than $-1$), and for any $c > -1$ some odd term $-1 + \frac1k$ with $k \ge n$ is below $c$ (choose odd $k > \max(n, \frac{1}{c+1})$). So $b_n = -1$ for every $n$, and no term ever equals $b_n$.
>
> *Conclusion.* $\limsup x_n = 1$ and $\liminf x_n = -1$. Compare with the whole sequence: $\sup\{x_n \mid n \in \mathbb{N}\} = a_1 = 1.5$, which differs from the limsup, while $\inf\{x_n \mid n \in \mathbb{N}\} = b_1 = -1$ happens to equal the liminf. The ceiling level 1 is approached by terms that actually reach each $a_n$; the floor level $-1$ is approached but never reached.

The figure below shows a closely related sequence, $x_n = (-1)^n\left(1 + \frac1n\right)$, together with its tail suprema and tail infima. Look at the two step curves: the upper one (the $a_n$) only ever steps down, the lower one (the $b_n$) only ever steps up, and they flatten out towards the two levels $1$ and $-1$. The terms themselves never settle; it is the ceilings and floors that converge.

<!-- visual:f5-1 -->

The interactive below lets you slide the starting position $n$ along several sequences. The highlighted dots are the tail $\{x_k \mid k \ge n\}$; the two horizontal lines are its supremum and infimum. Watch how dragging $n$ to the right can only lower the top line and raise the bottom line, and notice in the sequence $1 - \frac1n$ that the top line never touches a dot.

<!-- visual:i5-1 -->

### Warnings

> **Warning: limsup is not sup, and need not be a term**
>
> $\limsup x_n$ is the limit of the tail suprema, not the supremum of the sequence. For $x_n = (-1)^n + \frac1n$ the supremum is 1.5 but the limsup is 1. The limsup also need not be a value of the sequence: the Midterm Exam Review recitation gives $x_n = 1 - \frac1n$, whose limsup is 1 although no term equals 1. Finally, the course defines limsup and liminf only for **bounded** sequences, because for an unbounded sequence some tail suprema or infima do not exist as real numbers.

*Beyond the course:* Lebl's textbook (Section 2.3.4) extends the definitions to unbounded sequences by allowing the values $\pm\infty$; for example the sequence that is 0 at odd $n$ and $n$ at even $n$ has $\limsup = \infty$ and $\liminf = 0$. We will not need this extension.

## 5.4 Limsup and liminf are limits of subsequences

### The key theorem

Why should the limit superior have anything to do with subsequences? Because $a_n$ is a supremum, and Chapter 2 taught us that a supremum can be approached from inside the set: for each $n$ there are terms of the tail as close to $a_n$ as we like. Picking such terms one after another, always moving to the right, builds a subsequence that tracks the $a_n$, and the $a_n$ converge to the limsup.

> **Theorem 5.3 (limsup and liminf are subsequential limits)**
>
> Let $\{x_n\}$ be a bounded sequence. There exist subsequences $\{x_{n_k}\}$ and $\{x_{m_k}\}$ such that
>
> $\displaystyle \lim_{k\to\infty} x_{n_k} = \limsup_{n\to\infty} x_n, \qquad \lim_{k\to\infty} x_{m_k} = \liminf_{n\to\infty} x_n .$

(The printed Lecture 9 notes state the second limit as limsup again; the proof and the video make clear that the liminf is meant.)

**Proof.** Let $a_n = \sup\{x_k \mid k \ge n\}$ as before. We choose indices $n_1 < n_2 < n_3 < \cdots$ one at a time.

*Step 1.* Since $a_1 - 1 < a_1$ and $a_1$ is the *least* upper bound of $\{x_k \mid k \ge 1\}$, the number $a_1 - 1$ is not an upper bound of that set. So there is an index $n_1 \ge 1$ with

$$
a_1 - 1 < x_{n_1} \le a_1 .
$$

(The right inequality holds because $a_1$ is an upper bound.)

*Step 2.* Now look only at the tail after $n_1$. Its supremum is $a_{n_1 + 1} = \sup\{x_k \mid k \ge n_1 + 1\}$. As before, $a_{n_1+1} - \frac12$ is not an upper bound of this tail, so there is an index $n_2 \ge n_1 + 1$, in particular $n_2 > n_1$, with

$$
a_{n_1+1} - \tfrac12 < x_{n_2} \le a_{n_1+1} .
$$

*Step $k + 1$.* Having chosen $n_1 < \cdots < n_k$, use the tail after $n_k$, whose supremum is $a_{n_k+1}$, and the tolerance $\frac{1}{k+1}$: there is $n_{k+1} > n_k$ with

$$
a_{n_k+1} - \frac{1}{k+1} < x_{n_{k+1}} \le a_{n_k+1} .
$$

This defines (by induction) a strictly increasing sequence of indices, hence a subsequence $\{x_{n_k}\}$. It remains to show that it converges to $L = \limsup x_n = \lim a_n$.

The sequence $c_k = a_{n_{k-1}+1}$ (with the convention $c_1 = a_1$) is a subsequence of $\{a_n\}$, because the indices $1 < n_1 + 1 < n_2 + 1 < \cdots$ strictly increase. By Theorem 4.8 it converges to $L$. The inequalities from the construction read

$$
c_k - \frac1k < x_{n_k} \le c_k \qquad\text{for all } k .
$$

Both outer sequences converge to $L$ (the left one by the limit laws, since $\frac1k \to 0$). By the squeeze theorem $x_{n_k} \to L$.

For the liminf, apply the same construction with $b_n = \inf\{x_k \mid k \ge n\}$ and the inequalities $b_{m_k+1} \le x_{m_{k+1}} < b_{m_k+1} + \frac{1}{k+1}$; or apply the limsup case to the sequence $\{-x_n\}$, using the reflection rule $\limsup(-x_n) = -\liminf x_n$ proved in Section 5.6. $\blacksquare$

Two features of the proof deserve attention. First, the tolerance shrinks ($1, \frac12, \frac13, \ldots$); a fixed tolerance would only trap the subsequence near $L$, not force it to converge. Second, each new index is chosen from the tail *after* the previous one. That is what makes the chosen terms a subsequence. Simply taking, for each $n$, a term close to $a_n$ could pick the same position twice or go backwards.

> **Worked example 5.3: running the construction**
>
> Take again $x_n = (-1)^n + \frac1n$, with $a_n = 1 + \frac{1}{e(n)}$ from Worked example 5.2 and $\limsup x_n = 1$. We always pick the smallest admissible index.
>
> *Step 1.* $a_1 = 1.5$, and we need $0.5 < x_{n_1} \le 1.5$. $x_1 = 0$ fails, $x_2 = 1.5$ works: $n_1 = 2$.
>
> *Step 2.* $a_{n_1+1} = a_3 = 1.25$, and we need $1.25 - 0.5 = 0.75 < x_{n_2} \le 1.25$ with $n_2 \ge 3$. $x_3 = -\frac23$ fails, $x_4 = 1.25$ works: $n_2 = 4$.
>
> *Step 3.* $a_5 = \frac76$, and we need $\frac76 - \frac13 = \frac56 < x_{n_3} \le \frac76$ with $n_3 \ge 5$. $x_5 = -0.8$ fails, $x_6 = \frac76$ works: $n_3 = 6$.
>
> The pattern continues: $n_k = 2k$ and $x_{n_k} = 1 + \frac{1}{2k} \to 1$. For the liminf the construction needs $b_{m_k + 1} = -1 \le x_{m_{k+1}} < -1 + \frac{1}{k+1}$; the odd terms $-1 + \frac1j$ qualify once $j > k + 1$, so the construction picks odd indices that grow at least as fast as $k$, and $x_{m_k} \to -1$.

### Every subsequential limit lies between them

A number $L$ is called a **subsequential limit** of $\{x_n\}$ if some subsequence of $\{x_n\}$ converges to $L$. Theorem 5.3 says that $\limsup x_n$ and $\liminf x_n$ are subsequential limits. The next result, from Lebl's Section 2.3 (Proposition 2.3.6), says that no subsequential limit lies outside them. Together: **the limit superior is the largest subsequential limit and the limit inferior is the smallest.**

> **Theorem 5.4 (subsequences are squeezed between liminf and limsup)**
>
> Let $\{x_n\}$ be bounded and let $\{x_{n_k}\}$ be any subsequence. Then
>
> $\displaystyle \liminf_{n\to\infty} x_n \le \liminf_{k\to\infty} x_{n_k} \le \limsup_{k\to\infty} x_{n_k} \le \limsup_{n\to\infty} x_n .$
>
> In particular, if $x_{n_k} \to L$, then $\liminf x_n \le L \le \limsup x_n$.

**Proof.** The middle inequality is Theorem 5.2 applied to the bounded sequence $\{x_{n_k}\}$. For the right inequality, let $a_j = \sup\{x_k \mid k \ge j\}$ and $c_j = \sup\{x_{n_k} \mid k \ge j\}$. Since $n_k \ge k$, every term $x_{n_k}$ with $k \ge j$ is a term $x_i$ with $i = n_k \ge j$. So

$$
\{x_{n_k} \mid k \ge j\} \subseteq \{x_i \mid i \ge j\}, \qquad\text{hence}\qquad c_j \le a_j ,
$$

because the supremum of a subset is at most the supremum of the set. Taking limits (Theorem 4.11), $\limsup_k x_{n_k} = \lim c_j \le \lim a_j = \limsup_n x_n$. The left inequality is proved the same way with infima (Exercise 5.5 asks for the analogous order argument). For the last sentence: if $x_{n_k} \to L$, then by Theorem 5.7 below (or directly, since its tail suprema and infima are squeezed towards $L$) its liminf and limsup both equal $L$. $\blacksquare$

Beware that $\{c_j\}$ is not in general a subsequence of $\{a_j\}$; the proof compares them term by term instead, which is all we need.

Figure f5-2 shows a sequence with three subsequential limits. The sequence $x_n = \sin(n\pi/2) + \frac1n$ cycles through the pattern $1, 0, -1, 0$ (plus a small perturbation $\frac1n$), so its terms split into three subsequences converging to $1$, $0$ and $-1$. The largest of these, 1, is the limsup; the smallest, $-1$, is the liminf; and 0 lies between, as Theorem 5.4 demands.

<!-- visual:f5-2 -->

### A closed bounded set contains its supremum

The Midterm Exam Review recitation of the course (Problem 6) asks for a proof that a closed and bounded set $X$ contains its supremum. Chapter 4 proved this with sequences (Corollary 4.19). Here is the recitation's direct argument, which uses only the definitions, written out in full.

> **Theorem 5.5 (closed bounded sets contain their supremum)**
>
> Let $X \subset \mathbb{R}$ be nonempty, closed and bounded. Then $\sup X \in X$.

**Proof.** Since $X$ is nonempty and bounded above, $p = \sup X$ exists. Suppose, for contradiction, that $p \notin X$, so $p \in X^c$. Because $X$ is closed, $X^c$ is open, so there is $\varepsilon > 0$ with $(p - \varepsilon, p + \varepsilon) \subset X^c$. Thus no element of $X$ lies in $(p - \varepsilon, p]$: elements in $(p - \varepsilon, p)$ are excluded by the interval, and $p$ itself is not in $X$. Every element of $X$ is at most $p$ (upper bound), and none lies in $(p - \varepsilon, p]$, so every element of $X$ is at most $p - \varepsilon$. Hence $p - \varepsilon$ is an upper bound of $X$ that is smaller than $p$, contradicting that $p$ is the *least* upper bound. So $p \in X$. $\blacksquare$

The recitation's advice is worth repeating: writing out what "closed" and "bounded" mean is half of the solution. The theorem fails for $(0, 1)$, which is bounded but not closed; its supremum 1 is not an element.

How does this connect to limsup? Let $\mathcal{L}$ be the set of subsequential limits of a bounded sequence $\{x_n\}$. If $\lvert x_n \rvert \le B$ for all $n$, then every subsequential limit satisfies $\lvert L \rvert \le B$ (Theorem 4.11), so $\mathcal{L}$ is bounded, and it is nonempty by Theorem 5.3. Exercise 5.17 shows that $\mathcal{L}$ is also closed. Theorem 5.5 then says that $\mathcal{L}$ contains its supremum, so $\mathcal{L}$ has a largest element. Theorems 5.3 and 5.4 identify that element: it is $\limsup x_n$. So the two points of view agree: the limit superior, defined through tail suprema, is the maximum of the closed bounded set of subsequential limits.

## 5.5 The Bolzano–Weierstrass theorem

### The theorem

We can now answer Question 2 of Lecture 9.

> **Theorem 5.6 (Bolzano–Weierstrass)**
>
> Every bounded sequence of real numbers has a convergent subsequence.

**Proof.** If $\{x_n\}$ is bounded, Theorem 5.3 provides a subsequence converging to $\limsup x_n$. $\blacksquare$

The lecture notes remark that the theorem "follows immediately from the previous theorem, but is so important that it itself is a theorem", and abbreviate it as B-W. The one-line proof hides how much work has gone into it. Trace the chain backwards: Theorem 5.3 needs the tail suprema $a_n$ to exist and to converge; their existence is the least upper bound property; their convergence is the monotone convergence theorem, whose proof is again the least upper bound property. Bolzano–Weierstrass is the least upper bound property in disguise. Section 5.8 shows that it fails in $\mathbb{Q}$.

Notice also what the theorem does *not* say. It does not say which subsequence converges, nor that the limit is unique: $(-1)^n$ has subsequences converging to $1$ and to $-1$. It is an existence theorem. Its power comes from this: in many proofs later in the course (the extreme value theorem for continuous functions, for example) we have a sequence about which we know almost nothing except that it is bounded, and B-W hands us a limit to work with.

### Why "bounded" is needed, and what it does not exclude

The sequence $x_n = n$ shows that the hypothesis cannot simply be dropped. But the theorem does not say that an unbounded sequence has *no* convergent subsequence. Part (b)(ii) of Problem 3 on the course's midterm asks for an unbounded sequence that does have a convergent subsequence.

> **Worked example 5.4: unbounded, yet with a convergent subsequence**
>
> Let $x_n = n$ for even $n$ and $x_n = \frac1n$ for odd $n$: the sequence $1, 2, \frac13, 4, \frac15, 6, \ldots$
>
> *Unbounded.* Given any $B$, the Archimedean property gives an even $n > B$, and $x_n = n > B$.
>
> *A convergent subsequence.* With $n_k = 2k - 1$ we get $x_{n_k} = \frac{1}{2k - 1}$. Given $\varepsilon > 0$ choose $M > 1/\varepsilon$; for $k \ge M$, $\frac{1}{2k-1} \le \frac1k \le \frac1M < \varepsilon$. So $x_{2k-1} \to 0$.
>
> *What B-W adds.* The odd-indexed part of the sequence is bounded (by 1), and B-W applied to it would have guaranteed a convergent subsequence even without the explicit formula. In general (Exercise 5.9), an unbounded sequence has a convergent subsequence exactly when it has a bounded subsequence.

### Beyond the course: a second proof by repeated halving

Lebl comments that the limsup proof only works on the real line, while the Bolzano–Weierstrass theorem holds in $\mathbb{R}^n$ with nearly the same statement. A proof that generalises, and that many people find more intuitive, traps the subsequence in shrinking intervals. It is not the proof given in the course, so read it as supplementary.

Suppose $\lvert x_n \rvert \le B$ for all $n$, so all terms lie in $I_0 = [-B, B]$, an interval of length $2B$. Cut $I_0$ into two closed halves. Infinitely many indices $n$ have $x_n \in I_0$; if only finitely many indices put $x_n$ in the left half and only finitely many in the right half, then only finitely many indices would be accounted for in total. So at least one half contains $x_n$ for infinitely many indices $n$. Call it $I_1$ (choose the left one if both qualify). Repeat: halve $I_1$, keep a half $I_2$ containing $x_n$ for infinitely many $n$, and so on. The interval $I_j = [\alpha_j, \beta_j]$ has length $2B/2^j$, the left endpoints $\alpha_j$ increase, the right endpoints $\beta_j$ decrease.

Now pick indices: $n_1$ with $x_{n_1} \in I_1$; then $n_2 > n_1$ with $x_{n_2} \in I_2$ (possible, because infinitely many indices qualify and only finitely many are at most $n_1$); and in general $n_j > n_{j-1}$ with $x_{n_j} \in I_j$. The increasing sequence $\{\alpha_j\}$ is bounded above by $B$, so it converges to some $L$ (monotone convergence: the least upper bound property again). Since $\alpha_j \le x_{n_j} \le \beta_j = \alpha_j + 2B/2^j$ and $2B/2^j \to 0$, the squeeze theorem gives $x_{n_j} \to L$. In $\mathbb{R}^2$ one halves a square into four quarters instead, and the argument goes through unchanged.

Note the phrase "for infinitely many *indices* $n$", not "infinitely many values": the constant sequence $5, 5, 5, \ldots$ has one value but infinitely many indices, and the argument must keep it.

Figure f5-3 runs this procedure on $x_n = (-1)^n\left(1 + \frac1n\right)$ starting from $[-2, 2]$. The left half $[-2, 0]$ contains every odd-indexed term, so $I_1 = [-2, 0]$; then $I_2 = [-2, -1]$. The left half of $I_2$, $[-2, -1.5]$, contains $x_n$ only for $n = 1$ (we need $1 + \frac1n \ge 1.5$ with $n$ odd), so $I_3 = [-1.5, -1]$; similarly $[-1.5, -1.25]$ contains only $x_3 = -\frac43$, so $I_4 = [-1.25, -1]$. The intervals close in on $-1$, the liminf, and the chosen indices $n_1 = 1$, $n_2 = 3$, $n_3 = 5$, $n_4 = 7$, $n_5 = 9$ give terms $-2, -1.333, -1.2, -1.143, -1.111$ approaching $-1$.

<!-- visual:f5-3 -->

## 5.6 Convergence through limsup and liminf

### The convergence criterion

The examples of Section 5.3 suggested that a bounded sequence converges exactly when its limit superior and limit inferior agree. Lecture 9 ends with the proof.

> **Theorem 5.7 (convergence criterion)**
>
> Let $\{x_n\}$ be a bounded sequence. Then $\{x_n\}$ converges if and only if $\liminf x_n = \limsup x_n$. Moreover, in that case $\lim x_n = \liminf x_n = \limsup x_n$.

**Proof.** ($\Leftarrow$) Suppose $\liminf x_n = \limsup x_n = L$. Every $x_n$ belongs to its own tail $\{x_k \mid k \ge n\}$, so it lies between the infimum and the supremum of that tail:

$$
b_n = \inf\{x_k \mid k \ge n\} \le x_n \le \sup\{x_k \mid k \ge n\} = a_n .
$$

The outer sequences both converge to $L$ by assumption, so by the squeeze theorem $x_n \to L$.

($\Rightarrow$) Suppose $x_n \to x$. By Theorem 5.3 some subsequence converges to $\limsup x_n$. But every subsequence of a convergent sequence converges to the same limit $x$ (Theorem 4.8), and limits are unique (Theorem 4.3), so $\limsup x_n = x$. The same argument with the subsequence converging to $\liminf x_n$ gives $\liminf x_n = x$. $\blacksquare$

The recitation before the midterm lists this among the ways to prove convergence, with a useful twist: its contrapositive proves *divergence*. If you can show $\liminf x_n < \limsup x_n$, the sequence diverges. For $x_n = (-1)^n + \frac1n$, Worked example 5.2 gave $-1 < 1$, so it diverges. This is the two-subsequence test of Chapter 4 in a sharper form: the limsup and liminf are the two most widely separated subsequential limits.

### Rules for computing

Limit superior and limit inferior do not obey the limit laws as equalities, but they obey useful inequalities. Here are the ones the course uses.

> **Theorem 5.8 (reflection and scaling)**
>
> Let $\{x_n\}$ be bounded. Then $\limsup(-x_n) = -\liminf x_n$ and $\liminf(-x_n) = -\limsup x_n$. If $c \ge 0$, then $\limsup(c x_n) = c \limsup x_n$ and $\liminf(c x_n) = c \liminf x_n$.

**Proof.** For a nonempty bounded set $S$, write $-S = \{-s \mid s \in S\}$. Multiplying by $-1$ reverses inequalities, so $u$ is an upper bound of $-S$ exactly when $-u$ is a lower bound of $S$. The least upper bound of $-S$ therefore corresponds to the greatest lower bound of $S$: $\sup(-S) = -\inf S$. Apply this to the tail sets: $\sup\{-x_k \mid k \ge n\} = -\inf\{x_k \mid k \ge n\} = -b_n$, and let $n \to \infty$ using the constant-multiple law: $\limsup(-x_n) = \lim(-b_n) = -\liminf x_n$. The second identity follows by applying the first to $\{-x_n\}$. For $c \ge 0$, multiplying by $c$ preserves upper bounds, so $\sup(cS) = c \sup S$ (Assignment 2 and the midterm review recitation list this property); apply it to tails and take limits. $\blacksquare$

The restriction $c \ge 0$ matters: $\limsup(-1 \cdot (-1)^n) = 1$, not $-1 \cdot \limsup (-1)^n = -1$. Negative multipliers swap limsup and liminf, as the reflection rule says.

> **Theorem 5.9 (limsup is subadditive; Midterm Problem 4(a))**
>
> Let $\{x_n\}$ and $\{y_n\}$ be bounded. Then $\{x_n + y_n\}$ is bounded and
>
> $\displaystyle \limsup_{n\to\infty}(x_n + y_n) \le \limsup_{n\to\infty} x_n + \limsup_{n\to\infty} y_n .$

**Proof.** If $\lvert x_n \rvert \le B_1$ and $\lvert y_n \rvert \le B_2$ for all $n$, the triangle inequality gives $\lvert x_n + y_n \rvert \le \lvert x_n \rvert + \lvert y_n \rvert \le B_1 + B_2$, so the sum is bounded and its limsup is defined.

Let $a_n = \sup\{x_k \mid k \ge n\}$, $a'_n = \sup\{y_k \mid k \ge n\}$ and $s_n = \sup\{x_k + y_k \mid k \ge n\}$. For every $k \ge n$, $x_k \le a_n$ and $y_k \le a'_n$, so $x_k + y_k \le a_n + a'_n$. Thus $a_n + a'_n$ is an upper bound of $\{x_k + y_k \mid k \ge n\}$, and the least upper bound is no larger:

$$
s_n \le a_n + a'_n \qquad\text{for all } n .
$$

Taking limits, with the sum law on the right and Theorem 4.11 to preserve the inequality, $\limsup(x_n + y_n) = \lim s_n \le \lim a_n + \lim a'_n$. $\blacksquare$

Why only an inequality? Because the largest values of $x_k$ and of $y_k$ in a tail may occur at different positions $k$, and then the sum never achieves both at once. The extreme example: $x_n = (-1)^n$ and $y_n = (-1)^{n+1}$. Each has limsup 1, but $x_n + y_n = 0$ for every $n$, so

$$
\limsup(x_n + y_n) = 0 < 2 = \limsup x_n + \limsup y_n .
$$

The inequality reverses for liminf (Exercise 5.7, adapted from Lebl's Exercise 2.3.7, which is Problem 4 of Assignment 5). When one of the sequences converges, equality holds:

> **Worked example 5.5: limsup of a convergent perturbation**
>
> *Claim.* If $\{x_n\}$ is bounded and $y_n \to y$, then $\limsup(x_n + y_n) = \limsup x_n + y$.
>
> *Proof.* Convergent sequences are bounded, so Theorem 5.9 applies and gives $\limsup(x_n + y_n) \le \limsup x_n + \limsup y_n = \limsup x_n + y$, using Theorem 5.7 for the convergent $\{y_n\}$. For the reverse inequality write $x_n = (x_n + y_n) + (-y_n)$ and apply Theorem 5.9 again: $\limsup x_n \le \limsup(x_n + y_n) + \limsup(-y_n) = \limsup(x_n + y_n) - y$. Rearranging gives $\limsup(x_n + y_n) \ge \limsup x_n + y$.
>
> *Use.* For $x_n = (-1)^n + \frac1n$: $\limsup (-1)^n = 1$ and $\frac1n \to 0$, so $\limsup x_n = 1 + 0 = 1$, agreeing with the direct computation in Worked example 5.2. By the reflection rule, $\liminf x_n = -\limsup\left((-1)^{n+1} - \frac1n\right) = -(1 + 0) = -1$, applying the claim again with the bounded sequence $(-1)^{n+1}$ and the convergent sequence $-\frac1n$.

### Prescribing limsup, liminf and limit

Problem 6 of Assignment 5 asks whether there is a sequence with $\liminf x_n = -1$, $\lim x_n = 0$ and $\limsup x_n = 1$. Questions of this type ("construct an example or prove none exists") test whether the definitions have been understood rather than memorised.

> **Worked example 5.6: which combinations are possible?**
>
> (a) *$\liminf x_n = -1$, $\lim x_n = 0$, $\limsup x_n = 1$: impossible.* If $\lim x_n = 0$ exists, the sequence converges, so it is bounded (Theorem 4.4) and Theorem 5.7 forces $\liminf x_n = \limsup x_n = \lim x_n = 0$. That contradicts $\liminf x_n = -1$. The point is that a limit, when it exists, pins both the limsup and the liminf.
>
> (b) *$\liminf x_n = -1$, $\limsup x_n = 1$, and some subsequence converging to 0: possible.* Take $x_n = \sin(n\pi/2)$, which runs through $1, 0, -1, 0, 1, 0, -1, 0, \ldots$ Every tail contains all three values, so $a_n = 1$ and $b_n = -1$ for all $n$, and the even-indexed subsequence is constantly 0. By Theorem 5.4, any subsequential limit must lie in $[-1, 1]$, so these are the only constraints.
>
> (c) *$\liminf x_n = -1$, $\limsup x_n = 1$, and every $c \in [-1, 1]$ a subsequential limit: possible.* Write the sequence in blocks. Block $m$ (for $m = 1, 2, 3, \ldots$) lists the $2m + 1$ numbers $-1, -1 + \frac1m, -1 + \frac2m, \ldots, 1$, equally spaced with gap $\frac1m$. So the sequence begins $-1, 0, 1, -1, -\frac12, 0, \frac12, 1, -1, -\frac23, \ldots$ Every block contains $-1$ and $1$, so every tail does, giving $a_n = 1$ and $b_n = -1$. Given $c \in [-1, 1]$, block $m$ contains a point within $\frac{1}{2m}$ of $c$ (the nearest grid point). Choosing that point from blocks $m = 1, 2, 3, \ldots$ gives terms at strictly increasing positions, hence a subsequence, and it converges to $c$ by the squeeze theorem, since its distance to $c$ is at most $\frac{1}{2m}$ in block $m$ and the $m$-th chosen term comes from block $m$.

Part (c) shows that the set of subsequential limits can be a whole interval. Theorem 5.4 says it is always contained in $[\liminf x_n, \limsup x_n]$, and Theorem 5.3 says it always contains both endpoints; what lies between can vary from nothing to everything.

## 5.7 Cauchy sequences

### The problem: convergence without a candidate

Every convergence proof so far began with a candidate limit $x$, and every estimate was an estimate of $\lvert x_n - x \rvert$. In Lecture 10 Rodriguez gives the motivation for the next definition plainly: to show that a sequence converges you must somehow come up with a limit, and that is often hard; for series, only a handful can be summed explicitly, yet we know that many more converge. We want a criterion that involves only the terms of the sequence.

Here is the natural idea. If the terms are eventually all close to some number $x$, then they are eventually all close to each other: two terms each within $\frac\varepsilon2$ of $x$ are within $\varepsilon$ of each other. Can we turn this around? If the terms eventually huddle together, must there be a point they huddle around?

An analogy: you are measuring an unknown length with ever better instruments. After a while all further readings agree with each other to six decimal places. You then know six decimals of the length without anyone telling you the true value. The analogy fails in two instructive ways. First, "all further readings agree" must mean *every pair* of readings, not just consecutive ones: a drift of tiny steps can still add up to a large change. Second, the decimals you have pinned down describe a number, but only if your number system has a number there. In $\mathbb{Q}$ the readings $1, 1.4, 1.41, 1.414, \ldots$ agree with each other more and more, yet there is no rational number they approach. The real numbers are exactly the system in which this never happens, and that is the content of Section 5.8.

### The definition

> **Definition 5.2 (Cauchy sequence)**
>
> A sequence $\{x_n\}$ is **Cauchy** if for every $\varepsilon > 0$ there exists $M \in \mathbb{N}$ such that for all $n \ge M$ and all $k \ge M$,
>
> $\displaystyle \lvert x_n - x_k \rvert < \varepsilon .$

(The name is pronounced "koh-SHEE", after the French mathematician Augustin-Louis Cauchy; the lecture opens with a short pronunciation lesson.) Compare the two definitions side by side:

| | Convergent to $x$ | Cauchy |
|---|---|---|
| Quantifiers | for all $\varepsilon > 0$, exists $M$, for all $n \ge M$ | for all $\varepsilon > 0$, exists $M$, for all $n, k \ge M$ |
| Condition | $\lvert x_n - x \rvert < \varepsilon$ | $\lvert x_n - x_k \rvert < \varepsilon$ |
| Needs a candidate limit? | yes, $x$ | no |
| Picture | eventually inside a band of radius $\varepsilon$ around a fixed level $x$ | eventually inside some band of width $\varepsilon$, whose position need not be known |

The two indices $n$ and $k$ are independent: neither has to be $n + 1$, and either may be the larger. Equivalently (by symmetry of $\lvert x_n - x_k \rvert$) we may require $k > n \ge M$ only.

Following the lecture's advice for any new definition, we look at an example and at the negation.

The lecture's example is $x_n = \frac1n$. Let $\varepsilon > 0$ and choose $M \in \mathbb{N}$ with $\frac1M < \frac\varepsilon2$. If $n, k \ge M$, then by the triangle inequality

$$
\left\lvert \frac1n - \frac1k \right\rvert \le \frac1n + \frac1k \le \frac1M + \frac1M < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon .
$$

So $\frac1n$ is Cauchy. Numerical check with $\varepsilon = 0.1$: $M = 21$ satisfies $\frac1{21} < 0.05$, and indeed $\lvert \frac1{21} - \frac1{1000} \rvert \approx 0.0466 < 0.1$.

Negating Definition 5.2 (every "for all" becomes "there exists" and vice versa, as Recitation 6 reminds us): $\{x_n\}$ is **not Cauchy** if there exists $\varepsilon_0 > 0$ such that for every $M \in \mathbb{N}$ there are $n, k \ge M$ with $\lvert x_n - x_k \rvert \ge \varepsilon_0$. In words, beyond every point there are two terms at least $\varepsilon_0$ apart.

The sequence $(-1)^n$ is not Cauchy: take $\varepsilon_0 = 1$; given any $M$, choose $n = M$ and $k = M + 1$. One of these is even and the other odd, so $\lvert (-1)^n - (-1)^k \rvert = 2 \ge 1$.

> **Worked example 5.7: a Cauchy proof from scratch**
>
> Show that $x_n = \frac{2n + 1}{n + 3}$ is Cauchy directly from the definition.
>
> *Scratch work.* Put the difference over a common denominator:
>
> $\displaystyle x_n - x_k = \frac{(2n+1)(k+3) - (2k+1)(n+3)}{(n+3)(k+3)} = \frac{2nk + 6n + k + 3 - 2nk - 6k - n - 3}{(n+3)(k+3)} = \frac{5(n - k)}{(n+3)(k+3)} .$
>
> Suppose $k \ge n$ (otherwise swap the names). Then $\lvert n - k \rvert = k - n < k + 3$, so
>
> $\displaystyle \lvert x_n - x_k \rvert = \frac{5(k - n)}{(n+3)(k+3)} < \frac{5}{n + 3} < \frac{5}{n} \le \frac{5}{M} \quad\text{when } k \ge n \ge M .$
>
> *Proof.* Let $\varepsilon > 0$ and choose $M \in \mathbb{N}$ with $M > 5/\varepsilon$. If $n, k \ge M$, the scratch work gives $\lvert x_n - x_k \rvert < 5/\min(n, k) \le 5/M < \varepsilon$.
>
> *Numbers.* For $\varepsilon = 0.01$ the proof asks for $M > 500$, so $M = 501$. Spot check at $n = 10$, $k = 20$: $x_{10} = \frac{21}{13} \approx 1.61538$, $x_{20} = \frac{41}{23} \approx 1.78261$, and the difference $\frac{41}{23} - \frac{21}{13} = \frac{50}{299} \approx 0.16722$ agrees with the formula $\frac{5 \cdot 10}{13 \cdot 23} = \frac{50}{299}$ and is below the bound $\frac{5}{13} \approx 0.385$.
>
> Of course this sequence also converges (to 2, by the limit laws). The point of the example is the technique: nothing in the proof used the value 2.

> **Warning: consecutive terms getting close is not enough**
>
> The Cauchy condition compares *all* pairs of late terms. It is not enough that consecutive terms get close. For $x_n = \sqrt n$, the gap $\sqrt{n+1} - \sqrt n = \frac{1}{\sqrt{n+1} + \sqrt n}$ tends to 0, yet the sequence is unbounded and not Cauchy: with $\varepsilon_0 = 1$ and any $M$, take $n = 4M$ and $k = M$, so $\lvert x_n - x_k \rvert = 2\sqrt M - \sqrt M = \sqrt M \ge 1$. Tiny steps can carry you arbitrarily far. Exercises 5.11 and 5.12 explore this.

### Two properties of Cauchy sequences

> **Theorem 5.10 (Cauchy sequences are bounded)**
>
> If $\{x_n\}$ is Cauchy, then $\{x_n\}$ is bounded.

**Proof.** Apply the definition with $\varepsilon = 1$: there is $M \in \mathbb{N}$ such that $\lvert x_n - x_k \rvert < 1$ for all $n, k \ge M$. In particular, taking $k = M$, for all $n \ge M$

$$
\lvert x_n \rvert = \lvert (x_n - x_M) + x_M \rvert \le \lvert x_n - x_M \rvert + \lvert x_M \rvert < \lvert x_M \rvert + 1 .
$$

Let $B = \lvert x_1 \rvert + \lvert x_2 \rvert + \cdots + \lvert x_M \rvert + 1$. For $n < M$, $\lvert x_n \rvert$ is one of the summands, so $\lvert x_n \rvert \le B$; for $n \ge M$, $\lvert x_n \rvert < \lvert x_M \rvert + 1 \le B$. So $\lvert x_n \rvert \le B$ for every $n$. $\blacksquare$

The bound is crude (a maximum would do instead of a sum), but crude is fine. For Worked example 5.7, $\varepsilon = 1$ allows $M = 6$, and the proof's $B = \frac34 + 1 + \frac76 + \frac97 + \frac{11}8 + \frac{13}9 + 1 \approx 8.02$, whereas every term is actually below 2.

The proof is the same as the proof that convergent sequences are bounded (Theorem 4.4), with the late term $x_M$ playing the role of the limit. This is the general pattern: a Cauchy sequence behaves as if $x_M$ were an approximate limit.

> **Theorem 5.11 (a Cauchy sequence with a convergent subsequence converges)**
>
> If $\{x_n\}$ is Cauchy and some subsequence $\{x_{n_k}\}$ converges to $x$, then $\{x_n\}$ converges to $x$.

**Proof.** Let $\varepsilon > 0$. Since $x_{n_k} \to x$, there is $M_0$ such that $\lvert x_{n_k} - x \rvert < \frac\varepsilon2$ for all $k \ge M_0$. Since $\{x_n\}$ is Cauchy, there is $M_1$ such that $\lvert x_n - x_m \rvert < \frac\varepsilon2$ for all $n, m \ge M_1$. Choose $M = M_0 + M_1$, and let $n \ge M$. The term $x_{n_M}$ of the subsequence is our bridge: its index in the subsequence is $M \ge M_0$, and its position in the original sequence is $n_M \ge M \ge M_1$ (recall $n_k \ge k$). Therefore

$$
\lvert x_n - x \rvert \le \lvert x_n - x_{n_M} \rvert + \lvert x_{n_M} - x \rvert < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon ,
$$

the first estimate by the Cauchy property (both $n$ and $n_M$ are at least $M_1$) and the second by the convergence of the subsequence. $\blacksquare$

Compare this with $(-1)^n$, which has convergent subsequences but does not converge. Theorem 5.11 explains why: $(-1)^n$ is not Cauchy. The Cauchy property is what forces the whole sequence to follow the subsequence.

## 5.8 The completeness of the real numbers

### Cauchy is the same as convergent

> **Theorem 5.12 (completeness of $\mathbb{R}$)**
>
> A sequence of real numbers is Cauchy if and only if it is convergent.

**Proof.** ($\Rightarrow$) Let $\{x_n\}$ be Cauchy. By Theorem 5.10 it is bounded. By the Bolzano–Weierstrass theorem it has a convergent subsequence. By Theorem 5.11 the whole sequence converges.

($\Leftarrow$) Let $x_n \to x$ and $\varepsilon > 0$. There is $M_0$ such that $\lvert x_n - x \rvert < \frac\varepsilon2$ for all $n \ge M_0$. Choose $M = M_0$. For $n, k \ge M$,

$$
\lvert x_n - x_k \rvert = \lvert (x_n - x) + (x - x_k) \rvert \le \lvert x_n - x \rvert + \lvert x - x_k \rvert < \frac\varepsilon2 + \frac\varepsilon2 = \varepsilon .
$$

So $\{x_n\}$ is Cauchy. $\blacksquare$

The first direction is a chain of three results, and it is worth seeing the whole chain at once. Figure f5-4 draws it: the least upper bound property gives the monotone convergence theorem and the existence of every tail supremum; together these make the limsup exist; Theorem 5.3 turns the limsup into a convergent subsequence (Bolzano–Weierstrass); and Theorems 5.10 and 5.11 turn a convergent subsequence of a Cauchy sequence into convergence of the whole sequence. The figure also marks where the chain breaks if we work in $\mathbb{Q}$.

<!-- visual:f5-4 -->

### Where the rationals fail

Rodriguez closes the proof with a remark that ties the course together. The rationals first failed us because they do not contain $\sqrt 2$: the equation $x^2 = 2$ has no rational solution, and the set $\{q \in \mathbb{Q} \mid q^2 < 2\}$ has no rational supremum. The same gap shows up as a failure of Theorem 5.12 if we work only with rational numbers (rational terms, rational limits, rational $\varepsilon$). The direction "convergent implies Cauchy" survives, since its proof only used the triangle inequality. The direction "Cauchy implies convergent" fails.

> **Worked example 5.8: a Cauchy sequence of rationals with no rational limit**
>
> The Babylonian method for $\sqrt 2$ starts with $x_1 = 1$ and sets $x_{n+1} = \frac12\left(x_n + \frac{2}{x_n}\right)$.
>
> *Every term is rational.* By induction: $x_1 = 1$ is rational and positive, and if $x_n$ is rational and positive, so is $\frac12(x_n + 2/x_n)$. The first terms are $x_2 = \frac32$, $x_3 = \frac{17}{12}$, $x_4 = \frac{577}{408}$, $x_5 = \frac{665857}{470832}$. Their squares miss 2 by $x_2^2 - 2 = \frac14$, $x_3^2 - 2 = \frac1{144}$, $x_4^2 - 2 = \frac1{166464}$: the error is squared at each step.
>
> *In $\mathbb{R}$ the sequence converges to $\sqrt 2$.* A short computation gives
>
> $\displaystyle x_{n+1} - \sqrt 2 = \frac{x_n^2 + 2 - 2\sqrt 2\, x_n}{2x_n} = \frac{(x_n - \sqrt 2)^2}{2 x_n} \ge 0 ,$
>
> so $x_n \ge \sqrt 2$ for $n \ge 2$. For such $n$, $0 \le x_n - \sqrt 2 < x_n$, so $\frac{(x_n - \sqrt 2)^2}{2x_n} \le \frac{x_n - \sqrt 2}{2}$. By induction $0 \le x_n - \sqrt 2 \le \frac{x_2 - \sqrt 2}{2^{n-2}}$ for $n \ge 2$, and the squeeze theorem gives $x_n \to \sqrt 2$.
>
> *So it is Cauchy.* By the ($\Leftarrow$) half of Theorem 5.12, $\{x_n\}$ is Cauchy. Being Cauchy is a statement about the differences $\lvert x_n - x_k \rvert$ of rational terms only; for instance $\lvert x_4 - x_3 \rvert = \frac{17}{12} - \frac{577}{408} = \frac{1}{408}$.
>
> *No rational limit.* If $x_n \to q$ with $q \in \mathbb{Q}$, then, since limits in $\mathbb{R}$ are unique, $q = \sqrt 2$, which is irrational (Chapter 2). So inside $\mathbb{Q}$ this Cauchy sequence does not converge.

The same sequence shows that Bolzano–Weierstrass fails in $\mathbb{Q}$: it is a bounded sequence of rationals, and by Theorem 4.8 every subsequence converges (in $\mathbb{R}$) to $\sqrt 2$, which is not rational, so no subsequence converges to a rational number.

What broke? Look at the chain in Figure f5-4. In $\mathbb{Q}$ the tail suprema and infima may not exist (for $n \ge 2$ the tail set $\{x_k \mid k \ge n\}$ of the Babylonian sequence is bounded below with infimum $\sqrt 2$, not a rational number, so inside $\mathbb{Q}$ it has no greatest lower bound), and a bounded monotone sequence of rationals need not have a rational limit. As the lecture puts it, it is the least upper bound property that makes "Cauchy" and "convergent" equivalent in $\mathbb{R}$.

Lebl names the property: a set in which every Cauchy sequence converges is called **Cauchy-complete**, or simply complete. We have proved that $\mathbb{R}$ is complete. *Beyond the course:* the converse also holds, in the sense that an ordered field with the Archimedean property in which every Cauchy sequence converges must have the least upper bound property; so completeness could have served as the axiom distinguishing $\mathbb{R}$ from $\mathbb{Q}$. Chapter 2 mentioned that one standard construction of $\mathbb{R}$ defines real numbers as classes of Cauchy sequences of rationals. Rodriguez also mentions that whole fields of mathematics study spaces in which Cauchy sequences converge, the complete metric spaces and Banach spaces, which underpin much of mathematical physics.

### Why bother, if Cauchy equals convergent?

If the two notions coincide in $\mathbb{R}$, why introduce a new word? The lecture's answer: the Cauchy condition can be checked using only the terms. To use the definition of convergence you need a candidate limit, and finding one may be the hardest part. Section 5.9 shows the first big payoff: for infinite series, whose sums usually have no closed form, the Cauchy condition is the main tool for proving convergence.

*Beyond the course:* numerical algorithms (square roots, Newton's method, iterative solvers for large linear systems) usually stop when successive iterates agree to within a tolerance. This is a practical stand-in for the Cauchy condition, and the warning above applies: agreement of *consecutive* iterates does not by itself guarantee convergence, so reliable algorithms combine it with an estimate, such as the error-squaring identity of Worked example 5.8, that controls all later iterates.

## 5.9 Infinite series

### What could an infinite sum mean?

The Lecture 10 notes contain a one-line remark: series were the original motivation for analysis. In the video Rodriguez explains why. Mathematicians had been manipulating infinite sums formally, and such manipulations can produce nonsense, such as adding infinitely many positive numbers and getting a negative answer. Here is a calculation of that kind (our own illustration). Let $S = 1 + 2 + 4 + 8 + \cdots$. Then

$$
2S = 2 + 4 + 8 + 16 + \cdots = S - 1 ,
$$

so $S = -1$. Every step looks like ordinary algebra, yet a sum of positive numbers cannot be negative. Another classic: $1 - 1 + 1 - 1 + \cdots$ equals $(1 - 1) + (1 - 1) + \cdots = 0$ if grouped one way and $1 + (-1 + 1) + (-1 + 1) + \cdots = 1$ if grouped another.

The flaw in both is the assumption that the infinite sum is a number to begin with. Algebra is legal for numbers. So we need a definition that says when an infinite sum *is* a number, and the natural one uses what we have built: add finitely many terms, then take a limit.

### The definition

> **Definition 5.3 (series, partial sums, convergence)**
>
> Given a sequence $\{x_n\}$, the symbol $\sum_{n=1}^{\infty} x_n$, or simply $\sum x_n$, is called the **series** associated to $\{x_n\}$. The numbers
>
> $\displaystyle s_m = \sum_{n=1}^{m} x_n = x_1 + x_2 + \cdots + x_m \qquad (m = 1, 2, 3, \ldots)$
>
> are its **partial sums**. The series **converges** if the sequence of partial sums $\{s_m\}$ converges. If $\lim_{m\to\infty} s_m = s$, we write $\sum_{n=1}^{\infty} x_n = s$ and call $s$ the **sum** of the series. A series that does not converge **diverges**.

As the lecture stresses, until we know that the series converges, $\sum x_n$ is just a symbol. Only once the partial sums are known to converge may we treat it as a number and do algebra with it. In the calculation $2S = S - 1$ above, the partial sums $1, 3, 7, 15, \ldots$ are unbounded, so $S$ is not a number and the algebra was illegal.

Every series involves *two* sequences, and confusing them is the most common error in this subject: the sequence of **terms** $x_n$, and the sequence of **partial sums** $s_m$. For $\sum_{n=1}^\infty \frac{1}{2^n}$:

| $m$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| term $x_m = 1/2^m$ | 0.5 | 0.25 | 0.125 | 0.0625 | 0.03125 |
| partial sum $s_m$ | 0.5 | 0.75 | 0.875 | 0.9375 | 0.96875 |

The terms tend to 0; the partial sums $s_m = 1 - \frac{1}{2^m}$ tend to 1, so $\sum_{n=1}^\infty \frac1{2^n} = 1$.

A series need not start at $n = 1$ (Remark 10 of the notes). The geometric series below starts at $n = 0$, and $\sum_{n=M}^\infty x_n$ means the limit of the partial sums $\sum_{n=M}^m x_n$ as $m \to \infty$.

### Telescoping series

The lecture's first example is $\sum_{n=1}^{\infty} \frac{1}{n(n+1)}$. The trick is the partial fraction identity

$$
\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1} ,
$$

which you can verify by putting the right side over the common denominator: $\frac{(n+1) - n}{n(n+1)}$. The partial sum then collapses, every negative part cancelling the positive part of the next term:

$$
s_m = \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \cdots + \left(\frac1m - \frac{1}{m+1}\right) = 1 - \frac{1}{m+1} .
$$

Since $\frac1{m+1} \to 0$, $s_m \to 1$, and $\sum_{n=1}^\infty \frac{1}{n(n+1)} = 1$. Check: $s_3 = \frac12 + \frac16 + \frac1{12} = \frac{6 + 2 + 1}{12} = \frac34 = 1 - \frac14$. Such series are called **telescoping**, after the collapsing telescope.

> **Worked example 5.9: a telescoping series with a gap**
>
> Find $\sum_{n=1}^{\infty} \frac{1}{n(n+2)}$.
>
> *Partial fractions.* $\frac{1}{n(n+2)} = \frac12\left(\frac1n - \frac{1}{n+2}\right)$, since $\frac1n - \frac1{n+2} = \frac{2}{n(n+2)}$.
>
> *Partial sums.* Now the cancellation skips one term: the $-\frac13$ from $n = 1$ cancels the $+\frac13$ from $n = 3$, and so on. Writing out the sum for $m \ge 2$,
>
> $s_m = \frac12\bigl[\bigl(1 - \frac13\bigr) + \bigl(\frac12 - \frac14\bigr) + \bigl(\frac13 - \frac15\bigr) + \cdots + \bigl(\frac1m - \frac{1}{m+2}\bigr)\bigr]$
>
> $\phantom{s_m} = \frac12\bigl(1 + \frac12 - \frac{1}{m+1} - \frac{1}{m+2}\bigr) .$
>
> The positive parts that survive are $1$ and $\frac12$ (nothing cancels them); the negative parts that survive are the last two, $-\frac1{m+1}$ and $-\frac1{m+2}$.
>
> *Limit.* $s_m \to \frac12 \cdot \frac32 = \frac34$. So $\sum_{n=1}^\infty \frac{1}{n(n+2)} = \frac34$.
>
> *Check.* Directly, $s_2 = \frac13 + \frac18 = \frac{11}{24}$, and the formula gives $\frac12\left(\frac32 - \frac13 - \frac14\right) = \frac12 \cdot \frac{11}{12} = \frac{11}{24}$. For $m = 10$ the formula gives $s_{10} = \frac{175}{264} \approx 0.66288$, still noticeably below $0.75$: the missing part is $\frac12\left(\frac1{11} + \frac1{12}\right) \approx 0.0871$, which shrinks only like $\frac1m$.

### The geometric series

> **Theorem 5.13 (geometric series)**
>
> If $\lvert r \rvert < 1$, then $\sum_{n=0}^{\infty} r^n$ converges and
>
> $\displaystyle \sum_{n=0}^{\infty} r^n = \frac{1}{1 - r} .$

**Proof.** First the finite sum. For $r \ne 1$ and every $m \ge 0$,

$$
s_m = \sum_{n=0}^{m} r^n = \frac{1 - r^{m+1}}{1 - r} .
$$

(The notes prove this by induction, as in Chapter 1. Directly: $s_m - r s_m = (1 + r + \cdots + r^m) - (r + r^2 + \cdots + r^{m+1}) = 1 - r^{m+1}$, and dividing by $1 - r \ne 0$ gives the formula.) Since $\lvert r \rvert < 1$, $\lvert r \rvert^{m+1} \to 0$ (Theorem 4.7 if $0 < \lvert r \rvert < 1$; trivially if $r = 0$), so $r^{m+1} \to 0$ by Theorem 4.10, because $\lvert r^{m+1} - 0 \rvert = \lvert r \rvert^{m+1}$. By the limit laws,

$$
\lim_{m\to\infty} s_m = \frac{1 - 0}{1 - r} = \frac{1}{1 - r} . \qquad\blacksquare
$$

Series of the form $\sum_{n=0}^\infty \alpha r^n$, with constants $\alpha$ and $r$, are called **geometric series** (Remark 13 of the notes). Each term is the previous one times the **ratio** $r$. Two variants follow at once from Theorem 5.13 and the linearity law proved below (Lebl, Section 2.5): for $\lvert r \rvert < 1$,

$$
\sum_{n=0}^\infty \alpha r^n = \frac{\alpha}{1 - r}, \qquad \sum_{n=j}^\infty r^n = \frac{r^j}{1 - r} .
$$

The second holds because the partial sums are $\sum_{n=j}^{m} r^n = r^j \sum_{i=0}^{m-j} r^i$ (substitute $n = i + j$), and $r^j$ is a constant.

> **Worked example 5.10: geometric series at work**
>
> (a) *Alternating ratio.* For $r = -\frac12$ the partial sums $s_0, s_1, \ldots, s_7$ are $1$, $0.5$, $0.75$, $0.625$, $0.6875$, $0.65625$, $0.671875$, $0.6640625$. They hop above and below the sum $\frac{1}{1 - (-1/2)} = \frac23 \approx 0.6667$, and the size of each hop halves. Here $\lvert s_m - \frac23 \rvert = \frac{\lvert r \rvert^{m+1}}{1 - r} = \frac{(1/2)^{m+1}}{3/2}$; for $m = 7$ that is $\frac{1}{384} \approx 0.0026$, matching $\lvert 0.6640625 - 0.6667 \rvert$.
>
> (b) *Repeating decimals.* $0.999\ldots$ means $\sum_{n=1}^\infty \frac{9}{10^n} = 9 \cdot \frac{1/10}{1 - 1/10} = 9 \cdot \frac19 = 1$. So $0.999\ldots = 1$ exactly; the two decimal expressions name the same real number. Similarly $0.272727\ldots = \sum_{n=1}^\infty \frac{27}{100^n} = 27 \cdot \frac{1/100}{1 - 1/100} = \frac{27}{99} = \frac{3}{11}$. Check: $3 \div 11 = 0.2727\ldots$
>
> (c) *Beyond the course: a perpetuity.* A financial perpetuity pays a fixed amount $C$ at the end of every year forever. With annual interest rate $i > 0$, a payment of $C$ due in $n$ years is worth $C/(1 + i)^n$ today, so the present value of the whole stream is the geometric series $\sum_{n=1}^\infty \frac{C}{(1 + i)^n} = C \cdot \frac{1/(1+i)}{1 - 1/(1+i)} = \frac{C}{i}$. With $C = 100$ and $i = 0.05$ this is $2000$: an infinite stream of payments has a finite present value because the ratio $\frac{1}{1.05}$ is less than 1.

The interactive below plots the partial sums of several series and lets you test the Cauchy criterion of the next section on them. Start with the geometric series and move $r$ towards $1$ and towards $-1$: the partial sums converge more and more slowly, and at $\lvert r \rvert \ge 1$ they stop converging altogether. Then switch to the harmonic series $\sum \frac1n$ and watch the partial sums creep upwards without levelling off, even though its terms go to 0.

<!-- visual:i5-2 -->

## 5.10 First properties of series

### Changing finitely many terms

> **Theorem 5.14 (only the tail matters)**
>
> Let $\{x_n\}$ be a sequence and $M \in \mathbb{N}$. Then $\sum_{n=1}^\infty x_n$ converges if and only if $\sum_{n=M}^\infty x_n$ converges. In that case $\sum_{n=1}^\infty x_n = \sum_{n=1}^{M-1} x_n + \sum_{n=M}^\infty x_n$.

**Proof.** For every $m \ge M$,

$$
\sum_{n=1}^{m} x_n = \sum_{n=1}^{M-1} x_n + \sum_{n=M}^{m} x_n .
$$

The first sum on the right is a fixed number $c$ (it does not depend on $m$; it is 0 if $M = 1$). So the partial sums of the two series differ by the constant $c$ for all $m \ge M$. A sequence converges if and only if the sequence obtained by subtracting a constant converges (limit laws), and convergence does not depend on finitely many terms (Chapter 4, tails). Taking limits gives the formula. $\blacksquare$

So whether a series converges is decided by its tail; the first million terms affect the *value* of the sum, but never *whether* it exists.

### Linearity

Convergent series can be added and multiplied by constants term by term (Lebl, Proposition 2.5.12).

> **Theorem 5.15 (linearity of series)**
>
> Let $\alpha \in \mathbb{R}$ and let $\sum x_n$ and $\sum y_n$ be convergent. Then $\sum \alpha x_n$ and $\sum (x_n + y_n)$ converge, and
>
> $\displaystyle \sum_{n=1}^\infty \alpha x_n = \alpha \sum_{n=1}^\infty x_n, \qquad \sum_{n=1}^\infty (x_n + y_n) = \sum_{n=1}^\infty x_n + \sum_{n=1}^\infty y_n .$

**Proof.** The partial sums satisfy, by the ordinary rules for finite sums,

$$
\sum_{n=1}^{m} \alpha x_n = \alpha \sum_{n=1}^{m} x_n, \qquad \sum_{n=1}^{m} (x_n + y_n) = \sum_{n=1}^{m} x_n + \sum_{n=1}^{m} y_n .
$$

The right sides converge by the constant-multiple and sum laws for sequences (Theorem 4.12), to $\alpha \sum x_n$ and $\sum x_n + \sum y_n$. Hence so do the left sides. $\blacksquare$

The theorem has a direction. It says that if both series converge, so does their sum; it does not say that if $\sum (x_n + y_n)$ converges, the pieces do. With $x_n = 1$ and $y_n = -1$, $\sum (x_n + y_n) = \sum 0 = 0$ converges, while $\sum 1$ and $\sum (-1)$ diverge (their partial sums are $m$ and $-m$). There is no linearity law for products: in general $\sum x_n y_n \ne \left(\sum x_n\right)\left(\sum y_n\right)$, as already $x_1 = y_1 = 1$, $x_2 = y_2 = 1$ (and all other terms 0) shows: $2 \ne 4$.

### The Cauchy criterion for series

Since a series is a sequence of partial sums, the completeness theorem applies to it directly.

> **Definition 5.4 (Cauchy series)**
>
> The series $\sum x_n$ is **Cauchy** if its sequence of partial sums $\{s_m\}$ is a Cauchy sequence.

> **Theorem 5.16**
>
> A series $\sum x_n$ is Cauchy if and only if it converges.

**Proof.** By definition, both statements are statements about the sequence $\{s_m\}$, and Theorem 5.12 says that a real sequence is Cauchy exactly when it converges. $\blacksquare$

For partial sums, the difference of two of them is a block of consecutive terms: if $\ell > m$, then

$$
s_\ell - s_m = \sum_{n=1}^{\ell} x_n - \sum_{n=1}^{m} x_n = \sum_{n=m+1}^{\ell} x_n .
$$

That turns the Cauchy condition into a statement about blocks of terms far out in the series.

> **Theorem 5.17 (Cauchy criterion for series)**
>
> The series $\sum x_n$ is Cauchy if and only if for every $\varepsilon > 0$ there exists $M \in \mathbb{N}$ such that for all $m \ge M$ and all $\ell > m$,
>
> $\displaystyle \left\lvert \sum_{n=m+1}^{\ell} x_n \right\rvert < \varepsilon .$

**Proof.** ($\Rightarrow$) Let $\varepsilon > 0$. Since $\{s_m\}$ is Cauchy, there is $M_0$ with $\lvert s_m - s_\ell \rvert < \varepsilon$ for all $m, \ell \ge M_0$. Choose $M = M_0$. If $m \ge M$ and $\ell > m$, then both indices are at least $M_0$, so $\left\lvert \sum_{n=m+1}^{\ell} x_n \right\rvert = \lvert s_\ell - s_m \rvert < \varepsilon$.

($\Leftarrow$; the notes leave this direction as an exercise.) Let $\varepsilon > 0$ and take $M$ from the condition. Let $m, \ell \ge M$. If $m = \ell$, then $\lvert s_m - s_\ell \rvert = 0 < \varepsilon$. Otherwise, by symmetry suppose $\ell > m$; then $m \ge M$ and $\ell > m$, so $\lvert s_\ell - s_m \rvert = \left\lvert \sum_{n=m+1}^{\ell} x_n \right\rvert < \varepsilon$. Thus $\{s_m\}$ is Cauchy. $\blacksquare$

As the lecture puts it, to check that a series converges we do not need to find its sum; it is enough to show that blocks of terms far enough out are arbitrarily small. Here is the example promised in Section 5.1.

> **Worked example 5.11: proving convergence without knowing the sum**
>
> Show that $\sum_{k=1}^{\infty} \frac{1}{k^2}$ converges, and estimate its sum to within $0.0001$.
>
> *A block estimate.* For $k \ge 2$, $k^2 > k(k-1)$, so $\frac{1}{k^2} < \frac{1}{k(k-1)} = \frac{1}{k-1} - \frac1k$. For $\ell > m \ge 1$ the block from $m + 1$ to $\ell$ therefore telescopes:
>
> $\displaystyle 0 < \sum_{k=m+1}^{\ell} \frac{1}{k^2} < \sum_{k=m+1}^{\ell} \left(\frac{1}{k-1} - \frac1k\right) = \frac1m - \frac1\ell < \frac1m .$
>
> *Cauchy.* Given $\varepsilon > 0$, choose $M > 1/\varepsilon$. For $m \ge M$ and $\ell > m$ the block is less than $\frac1m \le \frac1M < \varepsilon$. By Theorem 5.17 the series is Cauchy, and by Theorem 5.16 it converges. We never needed to know the sum.
>
> *Estimating the sum.* Let $S$ be the sum. Letting $\ell \to \infty$ in the block estimate (limits preserve $\le$) gives $0 \le S - s_m \le \frac1m$. The same telescoping trick with $\frac{1}{k^2} > \frac{1}{k(k+1)} = \frac1k - \frac1{k+1}$ gives the lower bound $\sum_{k=m+1}^{\ell} \frac{1}{k^2} > \frac{1}{m+1} - \frac1{\ell+1}$, hence $S - s_m \ge \frac{1}{m+1}$. With $m = 100$, $s_{100} \approx 1.6349839$ and
>
> $\displaystyle 1.6349839 + \tfrac{1}{101} \le S \le 1.6349839 + \tfrac{1}{100}, \quad\text{that is}\quad 1.644885 \le S \le 1.644984 .$
>
> The interval has width $\frac1{100} - \frac1{101} \approx 0.000099 < 0.0001$, so its midpoint $1.644934$ is within $0.00005$ of $S$.
>
> *Beyond the course:* Euler proved in 1734 that $S = \frac{\pi^2}{6} \approx 1.6449341$, inside our interval. The Cauchy criterion told us the sum exists, and the block estimates located it, long before anyone could name it.

### The terms of a convergent series tend to zero

> **Theorem 5.18 (term test)**
>
> If $\sum x_n$ converges, then $\lim_{n\to\infty} x_n = 0$.

**Proof.** If $\sum x_n$ converges, it is Cauchy (Theorem 5.16). Let $\varepsilon > 0$. By Theorem 5.17 there is $M_0$ such that $\left\lvert \sum_{n=m+1}^{\ell} x_n \right\rvert < \varepsilon$ whenever $\ell > m \ge M_0$. Choose $M = M_0 + 1$. If $m \ge M$, then $m - 1 \ge M_0$, and the block from $(m - 1) + 1 = m$ to $\ell = m$ consists of the single term $x_m$:

$$
\lvert x_m \rvert = \left\lvert \sum_{n=m}^{m} x_n \right\rvert < \varepsilon .
$$

So $x_m \to 0$. $\blacksquare$

The shift from $M_0$ to $M_0 + 1$ is only bookkeeping: a block of length one starting at $m$ corresponds to the pair of partial sums $s_m - s_{m-1}$, and we need $m - 1 \ge M_0$. There is also a two-line proof: $x_m = s_m - s_{m-1}$, and both $s_m$ and $s_{m-1}$ converge to the same sum $s$, so $x_m \to s - s = 0$.

In practice the theorem is used in its contrapositive form, as the lecture emphasises: **if the terms $x_n$ do not converge to 0 (either because they converge to something else or because they do not converge at all), then $\sum x_n$ diverges.** This is often called the $n$-th term test for divergence.

- $\sum (-1)^n$ diverges, because $(-1)^n$ does not converge.
- $\sum \frac{n}{n+1}$ diverges, because $\frac{n}{n+1} \to 1 \ne 0$.

> **Theorem 5.19 (geometric series with $\lvert r \rvert \ge 1$ diverge)**
>
> If $\lvert r \rvert \ge 1$, then $\sum_{n=0}^\infty r^n$ diverges.

**Proof.** Since $\lvert r^n \rvert = \lvert r \rvert^n \ge 1$ for all $n$, the terms cannot converge to 0 (they never enter the band $(-1, 1)$). By the contrapositive of Theorem 5.18, the series diverges. $\blacksquare$

> **Corollary 5.20**
>
> Let $\alpha \ne 0$. The geometric series $\sum_{n=0}^\infty \alpha r^n$ converges if and only if $\lvert r \rvert < 1$, and then its sum is $\frac{\alpha}{1 - r}$.

**Proof.** If $\lvert r \rvert < 1$, use Theorem 5.13 and linearity. If $\lvert r \rvert \ge 1$, then $\lvert \alpha r^n \rvert \ge \lvert \alpha \rvert > 0$, so the terms do not tend to 0, and the series diverges. $\blacksquare$

(The lecture notes state the corollary without the condition $\alpha \ne 0$; for $\alpha = 0$ every term is 0 and the series converges whatever $r$ is.)

> **Warning: the term test only detects divergence**
>
> Theorem 5.18 is a one-way street. Terms tending to 0 do **not** make a series converge. The standard counterexample, which Lecture 10 previews and Chapter 6 studies in detail, is the **harmonic series** $\sum \frac1n$. Its terms go to 0, but it fails the Cauchy criterion: for every $m$, the block from $m + 1$ to $2m$ has $m$ terms, each at least $\frac{1}{2m}$, so
>
> $\displaystyle \sum_{n=m+1}^{2m} \frac1n \ge m \cdot \frac{1}{2m} = \frac12 .$
>
> With $\varepsilon_0 = \frac12$, beyond every $M$ there is such a block (take $m = M$ and $\ell = 2M$), so the series is not Cauchy and diverges. Numerically, $\sum_{n=11}^{20} \frac1n \approx 0.6688 \ge 0.5$. This is the sequence version of the warning in Section 5.7: the partial sums take steps $\frac1n$ that shrink to 0 but still add up to arbitrarily large totals.

### Series with nonnegative terms

When every term is nonnegative, the partial sums can only grow, and the monotone convergence theorem gives a test that needs no $\varepsilon$ at all. Lebl states it as Proposition 2.5.13, and it appears early in Lecture 11 of the course, right after the harmonic series (Chapter 6 builds the comparison tests on it).

> **Theorem 5.21 (bounded partial sums)**
>
> If $x_n \ge 0$ for all $n$, then $\sum x_n$ converges if and only if its sequence of partial sums is bounded. In that case $s_m \le \sum_{n=1}^\infty x_n$ for every $m$, and the sum equals $\sup_m s_m$.

**Proof.** Since $s_{m+1} = s_m + x_{m+1} \ge s_m$, the partial sums form an increasing sequence. If they are bounded, the monotone convergence theorem (Theorem 4.5) says they converge, to $\sup_m s_m$. Conversely, if the series converges, its partial sums form a convergent sequence, which is bounded (Theorem 4.4). The inequality $s_m \le \sup_k s_k$ holds by definition of a supremum. $\blacksquare$

For $\sum \frac{1}{k^2}$ this gives a second proof of convergence: the block estimate of Worked example 5.11 with $m = 1$ says $s_\ell < 1 + 1 = 2$ for all $\ell$, so the partial sums are bounded by 2. For a nonnegative series, "bounded partial sums" and "convergent" are the same thing, and "unbounded partial sums" is the only way to diverge. The harmonic series diverges in exactly this way: its partial sums are unbounded. For series with terms of both signs there is a third possibility, partial sums that stay bounded but oscillate, as for $\sum (-1)^n$, whose partial sums are $-1, 0, -1, 0, \ldots$

## 5.11 Exercises

1. **(Computation)** (Adapted from Lebl Exercise 2.3.5, Assignment 5.) For each sequence find $a_n = \sup\{x_k \mid k \ge n\}$ and $b_n = \inf\{x_k \mid k \ge n\}$ for every $n$, and then $\limsup x_n$ and $\liminf x_n$: (a) $x_n = \frac{(-1)^n}{n}$; (b) $x_n = \frac{(n-1)(-1)^n}{n}$.
2. **(Computation)** Let $x_n = \cos\left(\frac{2\pi n}{3}\right)\left(1 + \frac1n\right)$. (a) Compute $x_1, \ldots, x_6$. (b) Find formulas for $a_n$ and $b_n$ and list $a_1, \ldots, a_6$ and $b_1, \ldots, b_6$. (c) Find $\limsup x_n$, $\liminf x_n$, and the set of all subsequential limits.
3. **(Computation)** Use Theorem 5.1, the limit laws and the squeeze theorem to find (a) $\lim_{n\to\infty} (3n^2 + 5)^{1/n}$ and (b) $\lim_{n\to\infty} (2^n + 5^n)^{1/n}$. Check each numerically at $n = 10$.
4. **(Proof)** (Adapted from Lebl Exercise 2.2.9, Assignment 5.) Let $x \in \mathbb{R}$ and let $\{x_n\}$ satisfy $x_n \ne x$ for all $n$. Suppose $L = \lim_{n\to\infty} \frac{\lvert x_{n+1} - x \rvert}{\lvert x_n - x \rvert}$ exists and $L < 1$. Prove that $x_n \to x$. Apply this to $x_n = 3 + \frac{n}{2^n}$.
5. **(Proof)** (Lebl Exercise 2.3.6, Assignment 5.) Let $\{x_n\}$ and $\{y_n\}$ be bounded with $x_n \le y_n$ for all $n$. Prove that $\limsup x_n \le \limsup y_n$ and $\liminf x_n \le \liminf y_n$. Explain why the conclusion still holds if $x_n \le y_n$ only for all $n \ge N$.
6. **(Proof)** (Assignment 5, Problem 5.) Let $\{x_n\}$ be bounded. Prove that $\lim x_n = 0$ if and only if $\limsup \lvert x_n \rvert = 0$. Show by an example that $\limsup x_n = 0$ alone does not imply $x_n \to 0$.
7. **(Proof)** (Adapted from Lebl Exercise 2.3.7, Assignment 5.) Let $\{x_n\}$ and $\{y_n\}$ be bounded. (a) Prove that $\liminf x_n + \liminf y_n \le \liminf(x_n + y_n)$, directly from the tail infima. (b) Give explicit sequences for which the inequality is strict. (c) Deduce (a) a second way from Theorems 5.8 and 5.9.
8. **(Concept)** (Extending Assignment 5, Problem 6.) For each item, give an example or prove that none exists. (a) A bounded divergent sequence with $\liminf x_n = \limsup x_n = 2$. (b) A sequence with $\liminf x_n = 0$ and $\limsup x_n = 3$ for which 1 and 2 are also subsequential limits. (c) A bounded sequence with $\limsup x_n = 1$ that has a subsequence converging to 2. (d) A sequence with $\liminf x_n = -1$ and $\limsup x_n = 1$ none of whose terms equals $-1$ or $1$.
9. **(Concept and proof)** (Extending Midterm Problem 3(b)(ii).) (a) Give an unbounded sequence that has a subsequence converging to 5. (b) Prove that a sequence with a bounded subsequence has a convergent subsequence. (c) Prove that if $\{x_n\}$ has no convergent subsequence, then $\lvert x_n \rvert \to \infty$, meaning: for every $K$ there is $M$ such that $\lvert x_n \rvert > K$ for all $n \ge M$.
10. **(Proof)** (Lebl Proposition 2.3.7.) Let $\{x_n\}$ be bounded, and suppose every convergent subsequence of $\{x_n\}$ converges to the same number $x$. Prove that $x_n \to x$. Then show that the hypothesis "bounded" cannot be removed.
11. **(Computation and concept)** (a) Prove directly from Definition 5.2 that $x_n = \frac{n}{n+1}$ is Cauchy, give the $M$ your proof produces for $\varepsilon = 0.01$, and check the pair $n = 101$, $k = 10^6$. (b) Prove that $x_n = (-1)^n + \frac1n$ is not Cauchy by exhibiting $\varepsilon_0$ and, for each $M$, a bad pair $n, k \ge M$.
12. **(Concept)** (Lebl Exercise 2.4.8, Assignment 5.) True or false: if $\{x_n\}$ is Cauchy, then there is $M$ such that $\lvert x_{n+1} - x_n \rvert \le \lvert x_n - x_{n-1} \rvert$ for all $n \ge M$. Prove it or give a counterexample. Then decide whether the converse holds: if $\lvert x_{n+1} - x_n \rvert$ decreases to 0, must $\{x_n\}$ be Cauchy?
13. **(Proof)** (Lebl Exercise 2.4.7.) Suppose $\{x_n\}$ is Cauchy and $x_n = c$ for infinitely many $n$. Using only the definition of a Cauchy sequence, prove that $x_n \to c$.
14. **(Computation)** (a) Find $\sum_{n=1}^{\infty} \frac{1}{(n+1)(n+2)}$. (b) Find $\sum_{n=2}^{\infty} 3\left(-\frac25\right)^n$. (c) Write $0.1363636\ldots$ (the block 36 repeating) as a fraction in lowest terms. (d) Does $\sum_{n=1}^{\infty} \frac{n^2 + 1}{2n^2 + 3}$ converge?
15. **(Proof)** (a) Suppose $\sum_{n=1}^\infty x_n = s$. Show that each tail $t_m = \sum_{n=m+1}^{\infty} x_n$ converges, that $t_m = s - s_m$, and that $t_m \to 0$. (b) Use the negation of Theorem 5.17 to show directly that $\sum (-1)^n$ is not Cauchy. (c) Prove that if $\sum x_n$ converges and $\sum y_n$ diverges, then $\sum (x_n + y_n)$ diverges.
16. **(Application)** *Beyond the course.* A ball is dropped from a height of 2 m. Each time it hits the floor it rebounds to 0.6 of the height from which it last fell. (a) Find the total distance travelled. (b) A fall from height $h$ takes $\sqrt{2h/g}$ seconds, and the rise to height $h$ takes the same time. With $g = 9.8$ m/s², find the total time until the ball comes to rest. (c) Comment on what the answers say about infinitely many bounces, and on the limits of the model.
17. **(Proof, harder)** Let $\{x_n\}$ be bounded and let $\mathcal{L}$ be its set of subsequential limits. (a) Prove that $c \in \mathcal{L}$ if and only if for every $\varepsilon > 0$ and every $N \in \mathbb{N}$ there is $n \ge N$ with $\lvert x_n - c \rvert < \varepsilon$. (b) Prove that $\mathcal{L}$ is closed. (c) Use Theorem 5.5 and Theorems 5.3 and 5.4 to conclude that $\mathcal{L}$ has a largest element and that it equals $\limsup x_n$.

### Solutions

> **Solution 5.1**
>
> (a) Even-indexed terms are $\frac1k > 0$, odd-indexed terms are $-\frac1k < 0$. In the tail from $n$, the largest term is $\frac1k$ for the smallest even $k \ge n$, and the smallest term is $-\frac1k$ for the smallest odd $k \ge n$. So $a_n = \frac1n$ if $n$ is even and $\frac{1}{n+1}$ if $n$ is odd; $b_n = -\frac1n$ if $n$ is odd and $-\frac{1}{n+1}$ if $n$ is even. For example $a_1 = \frac12$, $b_1 = -1$, $a_2 = \frac12$, $b_2 = -\frac13$. Since $\lvert a_n \rvert, \lvert b_n \rvert \le \frac1n$, both tend to 0: $\limsup x_n = \liminf x_n = 0$. By Theorem 5.7 the sequence converges to 0, as we also know directly.
>
> (b) Here $x_n = (-1)^n\left(1 - \frac1n\right)$: $x_1 = 0$, $x_2 = \frac12$, $x_3 = -\frac23$, $x_4 = \frac34$. Even terms $1 - \frac1k$ increase towards 1, so the even terms in any tail have supremum 1 (an upper bound, and for every $c < 1$ some even $k \ge n$ has $1 - \frac1k > c$); odd terms are $\le 0$. Hence $a_n = 1$ for all $n$. Symmetrically the odd terms $-1 + \frac1k$ decrease towards $-1$, and $b_n = -1$ for all $n$. So $\limsup x_n = 1$ and $\liminf x_n = -1$, and the sequence diverges by Theorem 5.7. No term equals 1 or $-1$.

> **Solution 5.2**
>
> (a) $\cos(2\pi n/3)$ equals 1 when $3 \mid n$ and $-\frac12$ otherwise. So $x_1 = -\frac12 \cdot 2 = -1$, $x_2 = -\frac12 \cdot \frac32 = -0.75$, $x_3 = \frac43$, $x_4 = -\frac12 \cdot \frac54 = -0.625$, $x_5 = -0.6$, $x_6 = \frac76$.
>
> (b) Positive terms are $1 + \frac1k$ for $k$ a multiple of 3, decreasing in $k$; the largest in the tail from $n$ is at the first multiple of 3 that is at least $n$, namely $3\lceil n/3 \rceil$. So $a_n = 1 + \frac{1}{3\lceil n/3 \rceil}$: $a_1 = a_2 = a_3 = \frac43$, $a_4 = a_5 = a_6 = \frac76$. Negative terms are $-\frac12\left(1 + \frac1k\right)$ for $3 \nmid k$, most negative for the smallest such $k \ge n$, which is $k = n$ if $3 \nmid n$ and $k = n + 1$ if $3 \mid n$. So $b_1 = -1$, $b_2 = -0.75$, $b_3 = b_4 = -0.625$, $b_5 = -0.6$, $b_6 = -\frac12 \cdot \frac87 = -\frac47 \approx -0.5714$.
>
> (c) $a_n \to 1$ and $b_n \to -\frac12$ (squeeze: $1 \le a_n \le 1 + \frac1n$ and $-\frac12 - \frac1{2n} \le b_n \le -\frac12$). So $\limsup x_n = 1$ and $\liminf x_n = -\frac12$. Subsequential limits: $x_{3j} \to 1$ and $x_{3j+1} \to -\frac12$, so both are in the set. Conversely, let $x_{n_k} \to L$. Either infinitely many $n_k$ are multiples of 3 or infinitely many are not. In the first case those terms form a subsequence of $\{x_{3j}\}$ (which tends to 1) and also a subsequence of $\{x_{n_k}\}$ (which tends to $L$), so $L = 1$. In the second case the same argument gives $L = -\frac12$. The set of subsequential limits is $\{-\frac12, 1\}$.

> **Solution 5.3**
>
> We use: if $0 < s \le t$ then $s^{1/n} \le t^{1/n}$ (if $s^{1/n} > t^{1/n}$, raising to the $n$-th power would give $s > t$).
>
> (a) For $n \ge 1$, $1 \le 3n^2 + 5 \le 3n^2 + 5n^2 = 8n^2$. Taking $n$-th roots: $1 \le (3n^2 + 5)^{1/n} \le 8^{1/n}\,(n^{1/n})^2$. By Theorem 5.1, $8^{1/n} \to 1$ and $n^{1/n} \to 1$, so the right side tends to $1 \cdot 1^2 = 1$. By the squeeze theorem the limit is 1. At $n = 10$: $305^{1/10} \approx 1.7719$, between the bounds $1$ and $8^{0.1} \cdot 10^{0.2} \approx 1.9512$. The convergence is slow, but the squeeze is valid.
>
> (b) $5^n \le 2^n + 5^n \le 5^n + 5^n = 2 \cdot 5^n$, so $5 \le (2^n + 5^n)^{1/n} \le 2^{1/n} \cdot 5 \to 5$. The limit is 5. At $n = 10$: $(2^{10} + 5^{10})^{1/10} = 9766649^{1/10} \approx 5.00005$. The largest base wins.

> **Solution 5.4**
>
> All ratios are nonnegative, so $L \ge 0$. Let $r = \frac{L + 1}{2}$; then $0 \le L < r < 1$. Apply the definition of the limit $L$ with $\varepsilon = r - L > 0$: there is $N$ such that for $n \ge N$ the ratio is less than $L + \varepsilon = r$, that is,
>
> $\displaystyle \lvert x_{n+1} - x \rvert < r \lvert x_n - x \rvert \qquad (n \ge N) .$
>
> By induction, $\lvert x_n - x \rvert \le r^{n-N} \lvert x_N - x \rvert$ for $n \ge N$: true for $n = N$, and if true for $n$, then $\lvert x_{n+1} - x \rvert < r \cdot r^{n-N}\lvert x_N - x \rvert = r^{n+1-N}\lvert x_N - x \rvert$. Since $0 < r < 1$, $r^{n-N} = r^{-N} r^n \to 0$ (Theorem 4.7 and the constant-multiple law). By the squeeze theorem, $\lvert x_n - x \rvert \to 0$, so $x_n \to x$ by Theorem 4.10.
>
> Application: with $x = 3$, $\lvert x_n - 3 \rvert = \frac{n}{2^n} \ne 0$, and the ratio is $\frac{(n+1)/2^{n+1}}{n/2^n} = \frac{n+1}{2n} = \frac12 + \frac{1}{2n} \to \frac12 < 1$. So $x_n \to 3$; equivalently $\frac{n}{2^n} \to 0$. At $n = 10$, $x_{10} - 3 = \frac{10}{1024} \approx 0.0098$.

> **Solution 5.5**
>
> Let $a_n, b_n$ be the tail supremum and infimum of $\{x_n\}$ and $a'_n, b'_n$ those of $\{y_n\}$. For every $k \ge n$, $x_k \le y_k \le a'_n$. So $a'_n$ is an upper bound of $\{x_k \mid k \ge n\}$, and therefore $a_n \le a'_n$. Letting $n \to \infty$ (Theorem 4.11), $\limsup x_n \le \limsup y_n$. Similarly, for every $k \ge n$, $b_n \le x_k \le y_k$, so $b_n$ is a lower bound of $\{y_k \mid k \ge n\}$ and $b_n \le b'_n$; let $n \to \infty$.
>
> If $x_n \le y_n$ only for $n \ge N$, the argument gives $a_n \le a'_n$ and $b_n \le b'_n$ for all $n \ge N$ (the tails from such $n$ only contain indices $k \ge N$). Theorem 4.11 still applies, since limits do not depend on finitely many terms.

> **Solution 5.6**
>
> ($\Rightarrow$) If $x_n \to 0$, then $\lvert x_n \rvert = \lvert x_n - 0 \rvert \to 0$ by Theorem 4.10. The sequence $\{\lvert x_n \rvert\}$ is bounded and convergent, so by Theorem 5.7 its limsup equals its limit: $\limsup \lvert x_n \rvert = 0$.
>
> ($\Leftarrow$) Let $c_n = \sup\{\lvert x_k \rvert \mid k \ge n\}$, so $c_n \to 0$ by assumption. Since $\lvert x_n \rvert$ belongs to its own tail, $0 \le \lvert x_n \rvert \le c_n$ for all $n$. By the squeeze theorem $\lvert x_n \rvert \to 0$, so $x_n \to 0$ by Theorem 4.10.
>
> The absolute value is essential: let $x_n = 0$ for even $n$ and $x_n = -1$ for odd $n$. Every tail contains both values, so $\limsup x_n = 0$ (and $\liminf x_n = -1$), but the sequence diverges. Here $\limsup \lvert x_n \rvert = 1 \ne 0$, as the theorem requires.

> **Solution 5.7**
>
> (a) Let $b_n = \inf\{x_k \mid k \ge n\}$, $b'_n = \inf\{y_k \mid k \ge n\}$, $\beta_n = \inf\{x_k + y_k \mid k \ge n\}$ (the sum is bounded by Theorem 5.9). For $k \ge n$, $x_k + y_k \ge b_n + b'_n$, so $b_n + b'_n$ is a lower bound of the tail of the sum, hence $\beta_n \ge b_n + b'_n$. Let $n \to \infty$: $\liminf(x_n + y_n) \ge \liminf x_n + \liminf y_n$.
>
> (b) $x_n = (-1)^n$, $y_n = (-1)^{n+1}$: $\liminf x_n + \liminf y_n = -1 + (-1) = -2$, while $x_n + y_n = 0$ for all $n$, so $\liminf(x_n + y_n) = 0 > -2$.
>
> (c) By Theorem 5.8, $\liminf(x_n + y_n) = -\limsup(-x_n - y_n)$. By Theorem 5.9, $\limsup((-x_n) + (-y_n)) \le \limsup(-x_n) + \limsup(-y_n) = -\liminf x_n - \liminf y_n$. Multiplying by $-1$ reverses the inequality: $\liminf(x_n + y_n) \ge \liminf x_n + \liminf y_n$.

> **Solution 5.8**
>
> (a) None exists. A bounded sequence with $\liminf x_n = \limsup x_n$ converges by Theorem 5.7.
>
> (b) $x_n$ = the remainder of $n$ on division by 4: $1, 2, 3, 0, 1, 2, 3, 0, \ldots$ Every tail contains all four values, so $a_n = 3$ and $b_n = 0$, giving $\limsup x_n = 3$ and $\liminf x_n = 0$. The constant subsequences $x_{4j+1} = 1$ and $x_{4j+2} = 2$ show that 1 and 2 are subsequential limits.
>
> (c) None exists. By Theorem 5.4 every subsequential limit $L$ satisfies $L \le \limsup x_n = 1 < 2$.
>
> (d) $x_n = (-1)^n \frac{n}{n+1}$, that is $-\frac12, \frac23, -\frac34, \frac45, \ldots$ No term has absolute value 1, since $\frac{n}{n+1} < 1$. As in Solution 5.1(b), the even terms increase to 1 and the odd terms decrease to $-1$, so $a_n = 1$, $b_n = -1$ for all $n$.

> **Solution 5.9**
>
> (a) $x_n = 5$ for odd $n$ and $x_n = n$ for even $n$. It is unbounded (even terms exceed any $B$ by the Archimedean property), and $x_{2k-1} = 5$ is a constant, hence convergent, subsequence.
>
> (b) If $\{x_{n_k}\}$ is bounded, B-W gives a convergent subsequence $\{x_{n_{k_i}}\}$ of it. Since $k_1 < k_2 < \cdots$ and $n_1 < n_2 < \cdots$, the indices $n_{k_1} < n_{k_2} < \cdots$ are strictly increasing, so $\{x_{n_{k_i}}\}$ is a subsequence of $\{x_n\}$.
>
> (c) We prove the contrapositive. Suppose $\lvert x_n \rvert \to \infty$ fails: there is $K$ such that for every $M$ some $n \ge M$ has $\lvert x_n \rvert \le K$. Choose $n_1$ with $\lvert x_{n_1} \rvert \le K$; then, using $M = n_1 + 1$, choose $n_2 > n_1$ with $\lvert x_{n_2} \rvert \le K$; and so on. This gives a subsequence bounded by $K$, and by (b) $\{x_n\}$ has a convergent subsequence.

> **Solution 5.10**
>
> By Theorem 5.3 there are subsequences converging to $\limsup x_n$ and to $\liminf x_n$. By hypothesis both limits equal $x$. So $\liminf x_n = \limsup x_n = x$, and Theorem 5.7 gives $x_n \to x$.
>
> Boundedness is needed: let $x_n = 0$ for odd $n$ and $x_n = n$ for even $n$. A convergent subsequence is bounded, so it can contain only finitely many even-indexed terms (those exceed every bound); from some point on all its terms are 0, so it converges to 0. Thus every convergent subsequence converges to 0, yet the sequence is unbounded and diverges.

> **Solution 5.11**
>
> (a) $x_n - x_k = \frac{n(k+1) - k(n+1)}{(n+1)(k+1)} = \frac{n - k}{(n+1)(k+1)}$. For $k \ge n$, $0 \le k - n < k + 1$, so $\lvert x_n - x_k \rvert < \frac{1}{n+1} < \frac1n$. Given $\varepsilon > 0$, choose $M > 1/\varepsilon$; for $n, k \ge M$, $\lvert x_n - x_k \rvert < \frac{1}{\min(n,k)} \le \frac1M < \varepsilon$. For $\varepsilon = 0.01$ the proof gives $M = 101$. Check: $\lvert x_{101} - x_{10^6} \rvert = \frac{10^6 - 101}{102\,(10^6 + 1)} \approx 0.0098029 < 0.01$.
>
> (b) Take $\varepsilon_0 = 1$. Given $M$, let $n = M$ and $k = M + 1$. One of $(-1)^n, (-1)^k$ is $1$ and the other $-1$, so by the reverse triangle inequality $\lvert x_n - x_k \rvert \ge 2 - \left\lvert \frac1n - \frac1k \right\rvert \ge 2 - \frac1M \ge 1$.

> **Solution 5.12**
>
> False. Let $x_n = 1/\lceil n/2 \rceil$: the sequence $1, 1, \frac12, \frac12, \frac13, \frac13, \ldots$ Since $\lceil n/2 \rceil \ge n/2$, $0 < x_n \le \frac2n$, so $x_n \to 0$, and convergent sequences are Cauchy (Theorem 5.12). Let $d_n = \lvert x_{n+1} - x_n \rvert$. For odd $n = 2j - 1$, $x_n = x_{n+1} = \frac1j$, so $d_n = 0$. For even $n = 2j$, $d_n = \frac1j - \frac{1}{j+1} = \frac{1}{j(j+1)} > 0$. The required inequality at an even $n$ reads $d_n \le d_{n-1} = 0$, which is false. Since there are even $n$ beyond every $M$, no $M$ works.
>
> The converse also fails: the harmonic partial sums $s_n = \sum_{j=1}^n \frac1j$ have $\lvert s_{n+1} - s_n \rvert = \frac{1}{n+1}$, which decreases to 0, but $\{s_n\}$ is not Cauchy (Section 5.10, warning).

> **Solution 5.13**
>
> Let $\varepsilon > 0$. Since $\{x_n\}$ is Cauchy, there is $M$ with $\lvert x_n - x_k \rvert < \varepsilon$ for all $n, k \ge M$. Because $x_k = c$ for infinitely many $k$, some such $k$ satisfies $k \ge M$. Then for every $n \ge M$, $\lvert x_n - c \rvert = \lvert x_n - x_k \rvert < \varepsilon$. This is the definition of $x_n \to c$.

> **Solution 5.14**
>
> (a) $\frac{1}{(n+1)(n+2)} = \frac{1}{n+1} - \frac{1}{n+2}$, so $s_m = \frac12 - \frac{1}{m+2} \to \frac12$. (Alternatively: this is the lecture's series $\sum \frac{1}{n(n+1)}$ with its first term $\frac12$ removed, so by Theorem 5.14 its sum is $1 - \frac12$.)
>
> (b) With $r = -\frac25$, $\lvert r \rvert < 1$, so $\sum_{n=2}^\infty 3r^n = 3 \cdot \frac{r^2}{1 - r} = 3 \cdot \frac{4/25}{7/5} = \frac{12}{25} \cdot \frac57 = \frac{12}{35}$.
>
> (c) $0.1363636\ldots = \frac{1}{10} + \sum_{n=1}^{\infty} \frac{36}{10 \cdot 100^n} = \frac{1}{10} + \frac{36}{10} \cdot \frac{1/100}{1 - 1/100} = \frac{1}{10} + \frac{36}{990} = \frac{1}{10} + \frac{2}{55} = \frac{11 + 4}{110} = \frac{3}{22}$. Check: $3 \div 22 = 0.13636\ldots$
>
> (d) No. $\frac{n^2 + 1}{2n^2 + 3} = \frac{1 + 1/n^2}{2 + 3/n^2} \to \frac12 \ne 0$, so the series diverges by the term test.

> **Solution 5.15**
>
> (a) By Theorem 5.14 with $M = m + 1$, the tail series converges and $s = \sum_{n=1}^{m} x_n + \sum_{n=m+1}^\infty x_n = s_m + t_m$. So $t_m = s - s_m \to s - s = 0$.
>
> (b) The negation of Theorem 5.17's condition: there is $\varepsilon_0 > 0$ such that for every $M$ there are $m \ge M$ and $\ell > m$ with $\left\lvert \sum_{n=m+1}^{\ell} x_n \right\rvert \ge \varepsilon_0$. For $x_n = (-1)^n$ take $\varepsilon_0 = 1$, $m = M$, $\ell = M + 1$: the block is the single term $(-1)^{M+1}$, of absolute value $1 \ge 1$.
>
> (c) Suppose $\sum (x_n + y_n)$ converged. By linearity, $\sum \big((x_n + y_n) + (-1)x_n\big) = \sum y_n$ would converge, a contradiction.

> **Solution 5.16**
>
> (a) The ball falls 2 m, then for each bounce $k = 1, 2, \ldots$ rises and falls $2 \cdot 0.6^k$ m. Total distance $= 2 + 2\sum_{k=1}^\infty 2(0.6)^k = 2 + 4 \cdot \frac{0.6}{1 - 0.6} = 2 + 6 = 8$ m.
>
> (b) The first fall takes $t_0 = \sqrt{2 \cdot 2/9.8} \approx 0.63888$ s. The $k$-th bounce reaches height $2 \cdot 0.6^k$, so its rise and fall take $2\sqrt{2 \cdot 2 \cdot 0.6^k/9.8} = 2 t_0 q^k$ with $q = \sqrt{0.6} \approx 0.774597$. Total time $= t_0\left(1 + 2\sum_{k=1}^\infty q^k\right) = t_0\left(1 + \frac{2q}{1 - q}\right) \approx 0.63888 \times 7.87298 \approx 5.030$ s. The geometric series converges because $q < 1$.
>
> (c) The model predicts infinitely many bounces completed in about 5 seconds, a real version of Zeno's paradox: infinitely many time intervals can have a finite total, exactly when the series of their lengths converges. The model fails at the end, since real bounces stop after finitely many impacts (energy loss is not exactly proportional, and the ball deforms), but the total distance and time it predicts are close to what is observed for a lively ball.

> **Solution 5.17**
>
> (a) ($\Rightarrow$) If $x_{n_k} \to c$, then given $\varepsilon$ and $N$ there is $K$ with $\lvert x_{n_k} - c \rvert < \varepsilon$ for $k \ge K$; take $k = \max(K, N)$ and $n = n_k \ge k \ge N$. ($\Leftarrow$) Use the condition with $\varepsilon = 1$, $N = 1$ to get $n_1$ with $\lvert x_{n_1} - c \rvert < 1$; then with $\varepsilon = \frac12$, $N = n_1 + 1$ to get $n_2 > n_1$ with $\lvert x_{n_2} - c \rvert < \frac12$; in general $n_{k+1} > n_k$ with $\lvert x_{n_{k+1}} - c \rvert < \frac{1}{k+1}$. By the squeeze theorem $x_{n_k} \to c$.
>
> (b) By Theorem 4.16 it suffices to show: if $c_j \in \mathcal{L}$ and $c_j \to c$, then $c \in \mathcal{L}$. We check the condition of (a) for $c$. Let $\varepsilon > 0$ and $N \in \mathbb{N}$. Choose $j$ with $\lvert c_j - c \rvert < \frac\varepsilon2$. Since $c_j \in \mathcal{L}$, part (a) gives $n \ge N$ with $\lvert x_n - c_j \rvert < \frac\varepsilon2$. Then $\lvert x_n - c \rvert \le \lvert x_n - c_j \rvert + \lvert c_j - c \rvert < \varepsilon$. So $c \in \mathcal{L}$.
>
> (c) If $\lvert x_n \rvert \le B$ for all $n$, every subsequential limit lies in $[-B, B]$ (Theorem 4.11), so $\mathcal{L}$ is bounded; it is nonempty by Theorem 5.3, and closed by (b). By Theorem 5.5, $\sup \mathcal{L} \in \mathcal{L}$, so $\mathcal{L}$ has a largest element. By Theorem 5.3, $\limsup x_n \in \mathcal{L}$, and by Theorem 5.4 every element of $\mathcal{L}$ is at most $\limsup x_n$. So $\max \mathcal{L} = \limsup x_n$. (Similarly $\min \mathcal{L} = \liminf x_n$.)

## 5.12 Summary

A bounded sequence need not converge, but it always has a long-run ceiling and floor. Looking only at the tail from position $n$, the supremum $a_n$ and infimum $b_n$ form a decreasing and an increasing bounded sequence, so they converge; their limits are the limit superior and limit inferior. These are the largest and smallest subsequential limits, and the construction that proves this also proves the Bolzano–Weierstrass theorem: every bounded sequence has a convergent subsequence. A bounded sequence converges exactly when its limsup and liminf agree. Limsup is subadditive, liminf superadditive, and both respect order; negative factors exchange them.

A Cauchy sequence is one whose late terms are all close to each other. Cauchy sequences are bounded, and if a Cauchy sequence has a convergent subsequence, it converges. Combined with Bolzano–Weierstrass this proves the completeness of $\mathbb{R}$: Cauchy and convergent are the same. The proof rests on the least upper bound property, and in $\mathbb{Q}$ it fails. The Cauchy criterion lets us prove convergence without knowing the limit, which is exactly what series need. A series converges when its partial sums do; the geometric series $\sum r^n$ converges to $\frac{1}{1-r}$ exactly when $\lvert r \rvert < 1$; convergence depends only on the tail; convergent series can be added and scaled term by term; the terms of a convergent series tend to 0, but not conversely; and a series of nonnegative terms converges exactly when its partial sums are bounded.

- Special limits: $n^{-p} \to 0$, $p^{1/n} \to 1$ ($p > 0$), $n^{1/n} \to 1$.
- $\limsup x_n = \lim_n \sup_{k \ge n} x_k$, $\liminf x_n = \lim_n \inf_{k \ge n} x_k$, defined for bounded sequences; $\liminf \le \limsup$.
- Both are subsequential limits, and every subsequential limit lies between them (Theorems 5.3, 5.4).
- Bolzano–Weierstrass: bounded implies a convergent subsequence. Unbounded sequences may or may not have one.
- Bounded $x_n$ converges iff $\liminf = \limsup$; $x_n \to 0$ iff $\limsup \lvert x_n \rvert = 0$.
- $\limsup(x_n + y_n) \le \limsup x_n + \limsup y_n$; $\limsup(-x_n) = -\liminf x_n$.
- Cauchy: $\forall \varepsilon > 0\ \exists M\ \forall n, k \ge M:\ \lvert x_n - x_k \rvert < \varepsilon$. In $\mathbb{R}$, Cauchy $\iff$ convergent; not in $\mathbb{Q}$.
- Consecutive differences tending to 0 do not make a sequence Cauchy.
- $\sum x_n = \lim_m s_m$. $\sum_{n=0}^\infty r^n = \frac{1}{1-r}$ for $\lvert r \rvert < 1$. Cauchy criterion: blocks $\sum_{n=m+1}^{\ell} x_n$ eventually small.
- Term test: $\sum x_n$ converges $\Rightarrow x_n \to 0$; use it to prove divergence. $\sum \frac1n$ diverges although $\frac1n \to 0$.
- Nonnegative terms: convergent iff partial sums bounded.

## Sources

Course materials (MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/):

- Lecture 9, "Limsup, Liminf, and the Bolzano-Weierstrass Theorem" (lecture notes and video transcript): Theorem 1 on special sequences with its proofs (Theorem 5.1 here), Question 2 and the motivating examples $(-1)^n$ and $x_n = n$, Definition 3 and Theorem 4 (Definition 5.1, Theorem 5.2), Examples 5 and 6, Theorem 7 and its proof (Theorem 5.3), Theorem 8 and Remark 9 (Bolzano–Weierstrass, Theorem 5.6), Notation 10, Theorem 11 (Theorem 5.7).
- Lecture 10, "The Completeness of the Real Numbers and Basic Properties of Infinite Series" (lecture notes and video transcript): Definition 1, Example 2, Negation 3, Example 4 (Section 5.7), Theorems 5, 6, 7 (Theorems 5.10 to 5.12), the remarks on $\mathbb{Q}$, complete metric spaces and why Cauchy sequences are useful, Remark 8, Definition 9, Remark 10, Example 11, Theorem 12, Remark 13, Theorem 14 (Section 5.9 and Theorems 5.13, 5.14), Definition 15, Theorems 16 to 19 and Corollary 20 (Definition 5.4, Theorems 5.16 to 5.19, Corollary 5.20), and the contrapositive use of the term test and the preview of the harmonic series.
- Lecture 11, "Absolute Convergence and the Comparison Test for Series" (lecture notes, opening): the harmonic series and the bounded-partial-sums criterion (Theorem 5.21 and the warning in Section 5.10, previewed here and developed in Chapter 6).
- Assignment 5: Problem 1 (Lebl Exercise 2.2.9; Exercise 5.4), Problem 2 (Lebl Exercise 2.3.5; Exercise 5.1), Problem 3 (Lebl Exercise 2.3.6; Exercise 5.5), Problem 4 (Lebl Exercise 2.3.7; Exercise 5.7), Problem 5 (Exercise 5.6), Problem 6 (Worked example 5.6 and Exercise 5.8), Problem 7 (Lebl Exercise 2.4.8; Exercise 5.12).
- Midterm Exam: Problem 3(b)(ii) (Worked example 5.4 and Exercise 5.9) and Problem 4(a) (Theorem 5.9).
- Recitation 6: the limsup/liminf example $2, -1, 1 + \frac12, -\frac12, \ldots$ (Section 5.3) and the remark on negating quantifiers.
- Recitation: Midterm Exam Review: Problem 6 (Theorem 5.5), the remark that $\limsup (1 - \frac1n) = 1$ is not a term, and the list of ways to prove convergence (limsup = liminf, Cauchy).

Supplementary (assigned reading in Assignment 5): Jiří Lebl, *Basic Analysis: Introduction to Real Analysis*, Volume I, Section 2.3 "Limit superior, limit inferior, and Bolzano–Weierstrass" (Definition 2.3.1, Proposition 2.3.2, Example 2.3.3, Theorem 2.3.4, Propositions 2.3.5 to 2.3.7 (Theorem 5.4, Exercise 5.10), Theorem 2.3.8 and the remark on $\mathbb{R}^n$, Section 2.3.4 on infinite limits), Section 2.4 "Cauchy sequences" (Proposition 2.4.4, Cauchy-completeness, Exercises 2.4.7 and 2.4.8; Exercises 5.13 and 5.12), Section 2.5 "Series" (Definition 2.5.1, Propositions 2.5.5, 2.5.6, 2.5.8, 2.5.9, 2.5.12 (Theorem 5.15), 2.5.13 (Theorem 5.21), Examples 2.5.10 and 2.5.11 with Oresme's argument, the formula $\sum_{n=j}^\infty r^n = r^j/(1-r)$).

Author-supplied (beyond the course): the mountain-road and measurement analogies; Worked examples 5.1 to 5.5 and 5.7 to 5.11 (their sequences and numbers), Worked example 5.6(b) and (c); the monotonicity argument for $n^{1/n}$; the bisection proof of Bolzano–Weierstrass and Figure f5-3; the connection between Theorem 5.5 and the set of subsequential limits (Exercise 5.17); the explicit proof of the reverse direction of Theorem 5.17; the remark on Corollary 5.20 with $\alpha = 0$; the $2S = S - 1$ and Grandi examples; Euler's value $\pi^2/6$, the perpetuity and bouncing-ball applications, and the remark on numerical stopping criteria; Exercises 5.2, 5.3, 5.8(b) to (d), 5.9(a), (c), 5.11, 5.14 to 5.17.

