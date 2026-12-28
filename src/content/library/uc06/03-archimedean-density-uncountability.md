## 3.1 Is there a fraction between any two numbers?

Pick two different real numbers, $x < y$. There is certainly a real number between them: the midpoint $\tfrac{x + y}{2}$. If $x$ and $y$ are both rational, the midpoint is rational too, since sums and quotients of fractions are fractions. The integers behave very differently. There is no integer strictly between $0$ and $1$. The integers are *discrete*: they come with gaps.

Lecture 5 of 18.100A opens with a question that sounds just as innocent: if $x < y$ are real numbers, is there always a **rational** number between them? The midpoint no longer works. The lecturer's example is $x = \sqrt 2$ and $y = 2\sqrt 2$. Their midpoint is $\tfrac32 \sqrt 2$, and that is irrational: if $\tfrac32\sqrt 2 = q$ were rational, then $\sqrt 2 = \tfrac23 q$ would be rational, contradicting Theorem 2.9. So averaging cannot be the whole story.

The question matters for more than curiosity. Every measurement ever recorded, and every number ever stored in a computer, is a rational number. When an engineer writes $1.4142$ for $\sqrt 2$, or a calculator displays $3.14159265$ for $\pi$, they rely on the fact that every real number can be approached as closely as we like by fractions. If there were an interval of real numbers with no fraction in it, the real numbers in that interval could never be written down, even approximately.

The answer is yes, and it is the first substantial theorem we prove about $\mathbb{R}$. It is not a consequence of the field axioms or the order axioms alone. It depends on the **least upper bound property**, the axiom that distinguishes $\mathbb{R}$ from $\mathbb{Q}$ (Section 2.7). The route goes through a property named after Archimedes, which says that no real number is infinitely large compared with another.

From there the chapter follows Lectures 5 and 6 and Assignment 3. We will see that the irrationals are just as densely spread as the rationals; that the supremum has a convenient description using a small positive number $\varepsilon$; that the absolute value turns "how far apart" into algebra through the triangle inequality; and that *open sets*, sets in which every point has some room around it, can be described with these tools. The chapter ends with the answer to the question left open in Chapters 1 and 2: there are strictly more real numbers than natural numbers. Rodriguez calls Cantor's theorem behind that answer "shock and awe" (Lecture 6).

## 3.2 The Archimedean property

### The problem

Here is the most basic question about the size of real numbers. If $x > 0$ is tiny, say the thickness of a sheet of paper, and $y$ is huge, say the distance to the Moon, can enough copies of $x$ laid end to end exceed $y$? In other words, is there a natural number $n$ with $nx > y$?

Every experience with actual numbers says yes. A sheet of paper is about $0.1$ millimetres thick; $4 \times 10^{12}$ sheets stack to $4 \times 10^{11}$ millimetres, which is $400\,000$ kilometres, a little more than the Moon's distance. But "every experience says yes" is not a proof. Our only information about $\mathbb{R}$ is Theorem 2.4: it is an ordered field containing $\mathbb{Q}$, with the least upper bound property. We must derive the answer from that.

### Intuition, and where it breaks

Think of a ruler of length $x$ used to measure a distance $y$. Lay the ruler down once, twice, three times. The claim is that you eventually pass the far end. The analogy is good for positive $x$ and $y$, but it hides the real content. It assumes that "far end" is a reachable spot, rather than something infinitely far away measured in rulers. The last part of this section describes an ordered number system in which some elements really are infinitely larger than others, and in which the ruler never arrives. So the property is not automatic; something about $\mathbb{R}$ must forbid infinitely large elements. That something is the least upper bound property.

### The theorem

> **Theorem 3.1 (Archimedean property).** If $x, y \in \mathbb{R}$ and $x > 0$, then there exists $n \in \mathbb{N}$ such that $nx > y$.

The symbols: $x$ is the length of the ruler, $y$ the distance to be covered, $n$ the number of copies. Recall that in this book $\mathbb{N} = \{1, 2, 3, \ldots\}$. Since $x > 0$, dividing by $x$ preserves inequalities, so "$nx > y$" is the same statement as "$n > y/x$". Theorem 3.1 therefore says: **no real number is an upper bound for $\mathbb{N}$**.

**Proof.** (This follows the Lecture 5 notes and transcript.) Let $x, y \in \mathbb{R}$ with $x > 0$. We prove by contradiction that some natural number exceeds $y/x$. Note what we negate: we keep the hypothesis ($x > 0$) and negate only the conclusion, as the lecturer stresses.

Suppose, then, that $n \le y/x$ for every $n \in \mathbb{N}$. Then $\mathbb{N}$ is a subset of $\mathbb{R}$ that is nonempty ($1 \in \mathbb{N}$) and bounded above (by $y/x$). By the least upper bound property, $\mathbb{N}$ has a supremum in $\mathbb{R}$; call it $a = \sup \mathbb{N}$.

Since $a$ is the *least* upper bound, the smaller number $a - 1$ is not an upper bound of $\mathbb{N}$. "Not an upper bound" means some element of $\mathbb{N}$ lies above it: there is $m \in \mathbb{N}$ with $a - 1 < m$. Adding 1 to both sides, $a < m + 1$. But $m + 1$ is a natural number, so $a$ is not an upper bound of $\mathbb{N}$, contradicting $a = \sup \mathbb{N}$.

The assumption led to a false statement, so it is false: there is $n \in \mathbb{N}$ with $n > y/x$, that is, $nx > y$. ∎

Where was the least upper bound property used? In exactly one place: to produce the number $a$. Everything else was arithmetic and the definition of supremum. In $\mathbb{Q}$ the theorem is also true (every fraction $p/q$ with $q \ge 1$ is below the natural number $\lvert p \rvert + 1$), but there it can be checked by hand. In $\mathbb{R}$ we cannot write every number as a fraction, so we need a structural reason.

### Three forms you will use constantly

> **Corollary 3.2.** (a) $\mathbb{N}$ is not bounded above in $\mathbb{R}$.
>
> (b) For every $\varepsilon > 0$ there is $n \in \mathbb{N}$ with $\dfrac1n < \varepsilon$.
>
> (c) For every $x \in \mathbb{R}$ there is exactly one integer $m$ with $m \le x < m + 1$.

**Proof.** (a) is Theorem 3.1 with $x = 1$: for every $y$ there is $n > y$.

(b) Apply Theorem 3.1 with $x = 1$ and $y = 1/\varepsilon$: there is $n \in \mathbb{N}$ with $n > 1/\varepsilon$. Both sides are positive, and for positive numbers $a < b$ implies $1/b < 1/a$ (multiply $a < b$ by the positive number $\tfrac{1}{ab}$). So $1/n < \varepsilon$.

(c) *Existence.* By (a) there are natural numbers $N_1 > x$ and $N_2 > -x$, so $-N_2 < x < N_1$. Consider $S = \{k \in \mathbb{N} \mid k - N_2 > x\}$. It contains $N_1 + N_2$, so it is nonempty, and by the well-ordering of $\mathbb{N}$ (Axiom 1.1) it has a least element $k_0$. Put $m = k_0 - N_2 - 1$, an integer. Then $m + 1 = k_0 - N_2 > x$ because $k_0 \in S$. For $m \le x$ there are two cases. If $k_0 = 1$, then $m = -N_2 < x$. If $k_0 \ge 2$, then $k_0 - 1$ is a natural number smaller than the least element of $S$, so $k_0 - 1 \notin S$, which says $k_0 - 1 - N_2 \le x$, that is, $m \le x$.

*Uniqueness.* If two integers $m < m'$ both worked, then $m' \ge m + 1$ (integers that differ differ by at least 1), so $m + 1 \le m' \le x < m + 1$, which is impossible. ∎

The integer in (c) is the **integer part** or **floor** of $x$, written $\lfloor x \rfloor$. For example $\lfloor 7 \rfloor = 7$, $\lfloor 2.9 \rfloor = 2$ and $\lfloor -2.3 \rfloor = -3$ (not $-2$: we need $m \le -2.3$). The course uses the idea behind (c) inside its proof of density, without naming it; we isolated it because Section 3.8 needs it too.

Form (b) is the one that will appear in almost every proof of the rest of the course. The lecturer remarks that from now on, "choose $n$ with $1/n < \varepsilon$" will be written without further comment, because it follows from the Archimedean property just by taking reciprocals.

> **Worked example 3.1: how many copies, exactly?**
>
> (a) Let $x = 0.003$ and $y = 17$. We need $n > y/x = 17/0.003 = 5666.\overline{6}$. The smallest natural number that works is $n = 5667$: indeed $5667 \times 0.003 = 17.001 > 17$, while $5666 \times 0.003 = 16.998 \le 17$.
>
> (b) Let $\varepsilon = 0.0004$. Form (b) asks for $n > 1/\varepsilon = 2500$. Note the strict inequality: $n = 2500$ gives $1/n = 0.0004$, which is *not* less than $\varepsilon$. The smallest $n$ is $2501$, with $1/2501 \approx 0.00039984 < 0.0004$.
>
> (c) The paper-and-Moon question: with $x = 10^{-4}$ metres and $y = 3.844 \times 10^{8}$ metres, $y/x = 3.844 \times 10^{12}$, so the smallest $n$ is $3\,844\,000\,000\,001$.

The figure shows the property on the number line. The tick marks are the multiples $x, 2x, 3x, \ldots$ of a fixed positive $x$. They march to the right in equal steps, and the first one to pass $y$ is the $n$ of Theorem 3.1.

<!-- visual:f3-1 -->

### An ordered system without the Archimedean property

Recitation 3 shows why the theorem needs proof, by exhibiting an ordered number system in which it fails. Let $S$ be the set of all polynomials with real coefficients, $p(x) = a_0 + a_1 x + \cdots + a_n x^n$. Call a nonzero polynomial **positive**, written $p \succ 0$, if its leading coefficient (the coefficient of the highest power present) is positive, and define $p \succ q$ to mean $p - q \succ 0$. This is an ordering: for any two different polynomials exactly one of $p - q$ and $q - p$ has a positive leading coefficient.

*Intuition.* $p \succ q$ says that $p(t) > q(t)$ for all sufficiently large real $t$: far enough to the right, the highest power wins. So this order compares polynomials by their eventual growth.

Take the recitation's example $p(x) = 10x^2 + 5$ and $g(x) = x^3 - 3x$. Both are positive, and $g \succ p$ because $g - p = x^3 - 10x^2 - 3x - 5$ has leading coefficient 1. Is there $n \in \mathbb{N}$ with $np \succ g$? For every $n$,

$$
g - np = x^3 - 10n\,x^2 - 3x - 5n ,
$$

whose leading coefficient is $1 > 0$. So $g \succ np$ for *every* $n$: no number of copies of $p$ ever overtakes $g$. In the recitation's words, $x^3 - 3x$ is in some sense "infinitely larger" than $10x^2 + 5$.

You can watch this happen numerically. At $t = 1000$, $g(1000) = 999\,997\,000$ and $p(1000) = 10\,000\,005$, so $99\,p(1000) = 990\,000\,495 < g(1000)$ but $100\,p(1000) = 1\,000\,000\,500 > g(1000)$. At $t = 1000$ the hundredth copy wins. But at $t = 2000$, $g(2000) = 7\,999\,994\,000$ while $100\,p(2000) = 4\,000\,000\,500$. Every fixed multiple of $p$ is eventually overtaken by $g$; the crossing point just moves further to the right.

Where does the proof of Theorem 3.1 break in $S$? The natural numbers sit inside $S$ as the constant polynomials $1, 2, 3, \ldots$. The polynomial $x$ is an upper bound for all of them, since $x - n$ has leading coefficient 1. So $\mathbb{N}$ *is* bounded above in $S$. But it has no least upper bound. An upper bound $p$ cannot be a constant $c$ (the natural number $\lfloor c \rfloor + 1$ would exceed it), so $p$ has degree at least 1 and positive leading coefficient; then $p - 1$ has the same leading coefficient, so it is still an upper bound, and it is smaller than $p$. So $S$ fails the least upper bound property, and the step "let $a = \sup \mathbb{N}$" is exactly where the proof cannot start.

*Beyond the course:* $S$ is not a field (the polynomial $x$ has no polynomial reciprocal). Allowing quotients of polynomials, with the same "eventual sign" ordering, gives an ordered field that is not Archimedean. This shows that the field and order axioms of Section 2.10 do not imply Theorem 3.1. The least upper bound property is really needed.

## 3.3 The rationals are dense

### The theorem

> **Theorem 3.3 (density of $\mathbb{Q}$).** If $x, y \in \mathbb{R}$ and $x < y$, then there exists $r \in \mathbb{Q}$ such that $x < r < y$.

A set $D \subset \mathbb{R}$ with this property, that it meets every interval $(x, y)$ with $x < y$, is called **dense** in $\mathbb{R}$. So the theorem says $\mathbb{Q}$ is dense in $\mathbb{R}$. The integers are not dense: $(0, 1)$ contains no integer.

### Finding the idea before writing the proof

Rodriguez prefaces the proof with a "game plan", explicitly marked as not part of the proof. It is worth copying his approach, because it shows where the numbers in the proof come from.

Suppose $0 \le x < y$. We want a fraction $m/n$ in $(x, y)$. Think of the fractions with a fixed denominator $n$: they are the points $\tfrac1n, \tfrac2n, \tfrac3n, \ldots$, equally spaced with gap $\tfrac1n$. If this gap is smaller than the length $y - x$ of our interval, the points cannot jump over the interval: one of them must land inside. So two steps are needed.

1. Choose $n$ so large that the spacing $1/n$ is smaller than $y - x$. The Archimedean property gives $n$ with $n(y - x) > 1$.
2. Among the multiples of $1/n$, take the first one that is to the right of $x$. Because the spacing is smaller than $y - x$, this first one cannot have jumped past $y$.

In symbols: we want an integer $m$ with $nx < m \le nx + 1$. Then, since $nx + 1 < ny$ by step 1, we get $nx < m < ny$, and dividing by $n$, $x < m/n < y$.

### The proof

**Proof of Theorem 3.3.** (Following the Lecture 5 notes.) Let $x < y$. There are three cases: $x < 0 < y$; $0 \le x < y$; and $x < y \le 0$.

*Case 1: $x < 0 < y$.* Take $r = 0$.

*Case 2: $0 \le x < y$.* Since $y - x > 0$, the Archimedean property (with $y - x$ in the role of the ruler and $1$ as the distance) gives $n \in \mathbb{N}$ with $n(y - x) > 1$, that is,

$$
ny > nx + 1 .
$$

Applying the Archimedean property again, there is $\ell \in \mathbb{N}$ with $\ell > nx$. So the set

$$
S = \{ k \in \mathbb{N} \mid k > nx \}
$$

is a nonempty subset of $\mathbb{N}$, and by well-ordering it has a least element $m$. Because $m \in S$, we have $nx < m$. Because $m$ is the least element of $S$, the number $m - 1$ is not in $S$. We claim this gives $m - 1 \le nx$. If $m \ge 2$, then $m - 1$ is a natural number outside $S$, so by the definition of $S$, $m - 1 \le nx$. If $m = 1$, then $m - 1 = 0 \le nx$ because $x \ge 0$. Either way $m \le nx + 1$. Combining,

$$
nx < m \le nx + 1 < ny .
$$

Dividing by $n > 0$ gives $x < \dfrac mn < y$, and $r = m/n$ is rational.

*Case 3: $x < y \le 0$.* Multiply by $-1$, which reverses inequalities: $0 \le -y < -x$. By Case 2 there is $\tilde r \in \mathbb{Q}$ with $-y < \tilde r < -x$. Multiplying by $-1$ again, $x < -\tilde r < y$, and $r = -\tilde r$ is rational. ∎

The lecturer points out a detail that is easy to miss: where was $x \ge 0$ used in Case 2? Only in the claim $m - 1 \le nx$ when $m = 1$. If $x$ were negative, the least natural number above $nx$ might be 1 even though $0$ (an integer, but not a natural number) is also above $nx$; then $1/n$ need not be the *first* multiple of $1/n$ to the right of $x$, and the argument would not apply. Case 3 avoids this by reflecting.

> **Worked example 3.2: a fraction between $\sqrt 2$ and $\tfrac{10}{7}$**
>
> Take $x = \sqrt 2 \approx 1.41421356$ and $y = \tfrac{10}{7} \approx 1.42857143$. This is Case 2.
>
> Step 1. $y - x \approx 0.01435787$, so we need $n > 1/(y - x) \approx 69.65$. The smallest choice is $n = 70$. Check: $70(y - x) \approx 1.0050 > 1$.
>
> Step 2. $nx = 70\sqrt 2 \approx 98.99495$. The least natural number above it is $m = 99$.
>
> Result: $r = \tfrac{99}{70} \approx 1.41428571$. Check both inequalities exactly, without decimals. $\tfrac{99}{70} > \sqrt 2$ because both sides are positive and $\big(\tfrac{99}{70}\big)^2 = \tfrac{9801}{4900} > \tfrac{9800}{4900} = 2$. And $\tfrac{99}{70} < \tfrac{100}{70} = \tfrac{10}{7}$. So $\sqrt 2 < \tfrac{99}{70} < \tfrac{10}{7}$.
>
> The chain of the proof, in numbers: $nx \approx 98.995 < m = 99 \le nx + 1 \approx 99.995 < ny = 100$.

The fraction $\tfrac{99}{70}$ is a famous approximation of $\sqrt 2$, accurate to about $7 \times 10^{-5}$. The proof did not set out to find a good approximation; it found one because it chose the first multiple of $1/70$ beyond $\sqrt 2$.

> **Worked example 3.3: an interval of negative numbers**
>
> Take $x = -\sqrt 3 \approx -1.7320508$ and $y = -1.7$, both negative. This is Case 3. Reflect: $-y = 1.7$ and $-x = \sqrt 3$, with $0 \le 1.7 < \sqrt 3$.
>
> Case 2 on $(1.7, \sqrt 3)$: the length is $\sqrt 3 - 1.7 \approx 0.0320508$, so $n > 31.20$, giving $n = 32$. Then $32 \times 1.7 = 54.4$, and the least natural number above it is $m = 55$. So $\tilde r = \tfrac{55}{32} = 1.71875$. Check: $1.7 < 1.71875$, and $\big(\tfrac{55}{32}\big)^2 = \tfrac{3025}{1024} \approx 2.954 < 3$, so $\tfrac{55}{32} < \sqrt 3$.
>
> Reflect back: $r = -\tfrac{55}{32} = -1.71875$ satisfies $-\sqrt 3 < -\tfrac{55}{32} < -1.7$.

### Try it yourself

The interactive below runs the proof for any two numbers you choose. It shows the scale $1/n$ selected by the Archimedean property as a grid of tick marks, highlights the least multiple $m/n$ above $x$, and reports each inequality in the proof chain. Make the interval narrower and watch $n$ grow: the grid must become finer before a tick is guaranteed to fall inside. The "irrational too" toggle anticipates Section 3.5.

<!-- visual:i3-1 -->

### Infinitely many fractions, everywhere

> **Corollary 3.4.** Every interval $(x, y)$ with $x < y$ contains infinitely many rational numbers.

**Proof.** Suppose $(x, y)$ contained only finitely many rationals, say $r_1 < r_2 < \cdots < r_k$ (there is at least one by Theorem 3.3, so $k \ge 1$). Apply Theorem 3.3 to the interval $(x, r_1)$, which is nonempty since $x < r_1$: it contains a rational $r_0$ with $x < r_0 < r_1 < y$. Then $r_0$ is a rational in $(x, y)$ smaller than all of $r_1, \ldots, r_k$, a contradiction. ∎

> **Beyond the course: why computers can get away with fractions.** A computer stores numbers as *floating-point* values, which are fractions whose denominators are powers of 2. The density proof works equally well if we insist that $n$ be a power of 2: choose $k$ with $2^k(y - x) > 1$ (possible because $2^k \ge k + 1$, by induction, and the Archimedean property). So the fractions $m/2^k$ are also dense. In standard double precision the spacing of representable numbers between 1 and 2 is $2^{-52} \approx 2.22 \times 10^{-16}$; every real number in that range is within half of that of a representable number. Density guarantees that *some* fraction is close; the hardware decides how close is close enough.

## 3.4 Recognising a supremum with epsilons

### The problem

Chapter 2 proved suprema by showing two inequalities: a candidate is an upper bound, and nothing smaller is. The second half is often awkward to phrase. Lecture 5 introduces an equivalent test that is easier to use and that previews the style of every proof about limits: instead of "every smaller number fails to be an upper bound", say "for every positive $\varepsilon$, something in the set is within $\varepsilon$ of the candidate".

### The theorem

> **Theorem 3.5 (epsilon characterisation of the supremum).** Let $A \subset \mathbb{R}$ be nonempty and bounded above, and let $a_0$ be an upper bound of $A$. Then $a_0 = \sup A$ if and only if for every $\varepsilon > 0$ there exists $a \in A$ with $a_0 - \varepsilon < a$.

The Greek letter $\varepsilon$ ("epsilon") is the traditional name for a positive number that we should think of as small, though the statement must hold for every positive value. Since $a_0$ is an upper bound, any $a \in A$ automatically satisfies $a \le a_0$, so the condition says the interval $(a_0 - \varepsilon, a_0]$ always contains a point of $A$. This is the form stated in the Lecture 5 notes; Assignment 3, Problem 4 asks for a proof.

**Proof.** ($\Rightarrow$) Suppose $a_0 = \sup A$ and let $\varepsilon > 0$. Then $a_0 - \varepsilon < a_0$, and $a_0$ is the least upper bound, so $a_0 - \varepsilon$ is not an upper bound of $A$. "Not an upper bound" means precisely that some $a \in A$ satisfies $a > a_0 - \varepsilon$.

($\Leftarrow$) Suppose the $\varepsilon$ condition holds. We already know $a_0$ is an upper bound, so it remains to show $a_0 \le b$ for every upper bound $b$ of $A$. Suppose instead that some upper bound $b$ satisfies $b < a_0$. Put $\varepsilon = a_0 - b > 0$. By the condition there is $a \in A$ with $a > a_0 - \varepsilon = b$. Then $b$ is not an upper bound, a contradiction. Hence $a_0 \le b$ for every upper bound $b$, and $a_0 = \sup A$. ∎

The lecturer gives a picture proof of the forward direction: draw the set to the left of $a_0$, step a distance $\varepsilon$ to the left, and observe that the set must reach past that point, or else the point would be a smaller upper bound. The figure below draws exactly this.

<!-- visual:f3-2 -->

> **Corollary 3.6 (epsilon characterisation of the infimum).** Let $A \subset \mathbb{R}$ be nonempty and bounded below, and let $b_0$ be a lower bound of $A$. Then $b_0 = \inf A$ if and only if for every $\varepsilon > 0$ there exists $a \in A$ with $a < b_0 + \varepsilon$.

The proof is the mirror image (Exercise 3.5).

### The course's first example

> **Theorem 3.7 (Lecture 5, Theorem 3).** $\sup\big\{1 - \tfrac1n \;\big|\; n \in \mathbb{N}\big\} = 1$.

The set is $\{0, \tfrac12, \tfrac23, \tfrac34, \tfrac45, \ldots\}$, creeping up towards 1 without reaching it.

**Proof.** For each $n \in \mathbb{N}$, $\tfrac1n > 0$, so $1 - \tfrac1n < 1$: thus 1 is an upper bound. Let $\varepsilon > 0$. By Corollary 3.2(b) there is $n \in \mathbb{N}$ with $\tfrac1n < \varepsilon$. Then $-\varepsilon < -\tfrac1n$, so $1 - \varepsilon < 1 - \tfrac1n$, and $1 - \tfrac1n$ belongs to the set. By Theorem 3.5, $1$ is the supremum. ∎

The lecture notes give a slightly different proof without Theorem 3.5: if an upper bound $x$ were less than 1, the Archimedean property would give $n$ with $n(1 - x) > 1$, i.e. $x < 1 - \tfrac1n$, so $x$ would not be an upper bound after all. The two proofs are the same idea in different clothing.

Note how the proof begins: "Let $\varepsilon > 0$." The lecturer insists on this opening. To prove a statement "for every $\varepsilon > 0$", you fix an arbitrary positive $\varepsilon$ and work with it; he promises a couple of points on the exam for writing at least this first line of an epsilon proof.

> **Worked example 3.4: a supremum that is not attained, and an infimum that is**
>
> Let $A = \big\{ \tfrac{2n - 1}{3n} \;\big|\; n \in \mathbb{N} \big\} = \{\tfrac13, \tfrac12, \tfrac59, \tfrac7{12}, \ldots\}$.
>
> *Rewrite first.* $\dfrac{2n - 1}{3n} = \dfrac{2n}{3n} - \dfrac{1}{3n} = \dfrac23 - \dfrac{1}{3n}$.
>
> *Upper bound.* Since $\tfrac1{3n} > 0$, every element is less than $\tfrac23$.
>
> *Epsilon condition.* Let $\varepsilon > 0$. We need $n$ with $\tfrac23 - \tfrac1{3n} > \tfrac23 - \varepsilon$, i.e. $\tfrac1{3n} < \varepsilon$, i.e. $n > \tfrac1{3\varepsilon}$. The Archimedean property supplies such $n$. By Theorem 3.5, $\sup A = \tfrac23$. No element equals $\tfrac23$, so the supremum is not a maximum.
>
> *Numbers.* For $\varepsilon = 0.01$: $\tfrac1{3\varepsilon} = 33.\overline{3}$, so $n = 34$ works, giving the element $\tfrac{67}{102} \approx 0.656863$, which exceeds $\tfrac23 - 0.01 \approx 0.656667$. For $\varepsilon = 10^{-6}$ the smallest suitable $n$ is $333\,334$.
>
> *Infimum.* As $n$ grows, $\tfrac1{3n}$ shrinks, so the elements increase with $n$. The smallest is the first, $\tfrac13$ (at $n = 1$). It is a lower bound that belongs to $A$, so $\inf A = \min A = \tfrac13$.

### Suprema of shifted and scaled sets, the epsilon way

Proposition 2.7 showed $\sup(x + A) = x + \sup A$ and, for $x > 0$, $\sup(xA) = x \sup A$, by comparing upper bounds. Lecture 5 proves the same facts with Theorem 3.5, and the proof is worth seeing because of one small trick.

**Proof (epsilon version).** Let $A$ be nonempty and bounded above, $s = \sup A$.

*Shift.* For every $a \in A$, $a \le s$, so $x + a \le x + s$: thus $x + s$ is an upper bound of $x + A$. Let $\varepsilon > 0$. By Theorem 3.5 applied to $A$, there is $a \in A$ with $s - \varepsilon < a$. Adding $x$: $(x + s) - \varepsilon < x + a$, and $x + a \in x + A$. By Theorem 3.5 again, $\sup(x + A) = x + s$.

*Scale, $x > 0$.* For $a \in A$, $a \le s$ gives $xa \le xs$, so $xs$ is an upper bound of $xA$. Let $\varepsilon > 0$. Apply Theorem 3.5 to $A$ not with $\varepsilon$ but with the positive number $\varepsilon/x$: there is $a \in A$ with $s - \tfrac{\varepsilon}{x} < a$. Multiplying by $x > 0$: $xs - \varepsilon < xa$, and $xa \in xA$. So $\sup(xA) = xs$. ∎

The trick is choosing $\varepsilon/x$ instead of $\varepsilon$, so that after multiplying by $x$ exactly $\varepsilon$ is left. Rodriguez points out that limit proofs constantly do this, choosing something smaller than $\varepsilon/5$ or $\varepsilon$ over some number, "for everything to work out in the end".

### When the supremum is not in the set

Theorem 3.5 has a consequence that will matter for open sets and, later, for limits.

> **Proposition 3.8.** Let $A \subset \mathbb{R}$ be nonempty and bounded above, with $s = \sup A$. If $s \notin A$, then for every $\varepsilon > 0$ the interval $(s - \varepsilon, s)$ contains infinitely many elements of $A$.

**Proof.** Suppose for some $\varepsilon > 0$ only finitely many elements of $A$ lie in $(s - \varepsilon, s)$. By Theorem 3.5 there is at least one, so call them $a_1, \ldots, a_k$ with $k \ge 1$, and let $a^\ast = \max\{a_1, \ldots, a_k\} < s$. Put $\varepsilon' = s - a^\ast > 0$. By Theorem 3.5 there is $a \in A$ with $s - \varepsilon' < a$, i.e. $a > a^\ast$; also $a \le s$, and $a \ne s$ because $s \notin A$, so $a < s$. Since $\varepsilon' \le \varepsilon$, $a$ lies in $(s - \varepsilon, s)$ and is larger than every $a_i$, a contradiction. ∎

In Worked example 3.4, every interval $(\tfrac23 - \varepsilon, \tfrac23)$ contains all elements with $n > \tfrac1{3\varepsilon}$: infinitely many.

## 3.5 The irrationals are dense too

### The problem

Theorem 3.3 says fractions are everywhere. Are the irrational numbers also everywhere, or do they cluster in some places and leave gaps elsewhere? Assignment 3, Problem 1 asks for a proof that between any two real numbers there is an irrational one. Since we only know one irrational number for sure, $\sqrt 2$ (Theorem 2.9), the proof will have to manufacture many irrationals out of that one.

### Making new irrationals from old

> **Lemma 3.9.** Let $r \in \mathbb{Q}$ and let $s \in \mathbb{R} \setminus \mathbb{Q}$. Then $r + s$ is irrational, and if $r \ne 0$, $rs$ is irrational.

**Proof.** If $r + s = q$ were rational, then $s = q - r$ would be a difference of rationals, hence rational: contradiction. If $r \ne 0$ and $rs = q$ were rational, then $s = q/r$ would be rational: contradiction. ∎

The hypothesis $r \ne 0$ is needed: $0 \cdot \sqrt 2 = 0$ is rational. Also, the sum of two irrationals can be rational: $\sqrt 2 + (-\sqrt 2) = 0$.

### The theorem

> **Theorem 3.10 (density of the irrationals; Assignment 3, Problem 1).** If $x, y \in \mathbb{R}$ and $x < y$, then there exists $s \in \mathbb{R} \setminus \mathbb{Q}$ such that $x < s < y$.

**Proof.** Shift the interval to the left by $\sqrt 2$. Since $x < y$, also $x - \sqrt 2 < y - \sqrt 2$. By the density of $\mathbb{Q}$ (Theorem 3.3) there is a rational $r$ with

$$
x - \sqrt 2 < r < y - \sqrt 2 .
$$

Adding $\sqrt 2$ throughout gives $x < r + \sqrt 2 < y$. By Lemma 3.9, $s = r + \sqrt 2$ is irrational. ∎

The idea: shifting by $\sqrt 2$ moves the rationals onto irrationals and back. So the set $\mathbb{Q} + \sqrt 2 = \{ r + \sqrt 2 \mid r \in \mathbb{Q} \}$ is a dense set of irrational numbers, a translated copy of $\mathbb{Q}$.

Lebl's hint for the same exercise (his Exercise 1.2.8) suggests scaling instead of shifting: apply density of $\mathbb{Q}$ to $x/\sqrt 2 < y/\sqrt 2$ to get a rational $r$, and use $r\sqrt 2$. That version has one snag, the possibility $r = 0$, which Exercise 3.4 asks you to handle.

> **Worked example 3.5: an irrational number between $0.333$ and $\tfrac13$**
>
> Let $x = 0.333$ and $y = \tfrac13 = 0.3333\ldots$, a very short interval of length $\tfrac13 - \tfrac{333}{1000} = \tfrac{1}{3000}$.
>
> Shift: $x - \sqrt 2 \approx -1.08121356$ and $y - \sqrt 2 \approx -1.08088023$. A rational between them is $r = -1.081 = -\tfrac{1081}{1000}$: indeed $-1.08121356 < -1.081 < -1.08088023$.
>
> So $s = \sqrt 2 - 1.081 \approx 0.33321356$. Check: $0.333 < 0.33321356 < 0.33333333$. And $s$ is irrational by Lemma 3.9.
>
> To verify the two inequalities without decimals: $s > 0.333$ means $\sqrt 2 > 1.414$, true because $1.414^2 = 1.999396 < 2$. And $s < \tfrac13$ means $\sqrt 2 < \tfrac13 + 1.081 = \tfrac{4243}{3000}$, true because $4243^2 = 18\,003\,049 > 18\,000\,000 = 2 \cdot 3000^2$.

So both $\mathbb{Q}$ and $\mathbb{R} \setminus \mathbb{Q}$ are dense, and each interval contains infinitely many of each (the proof of Corollary 3.4 works word for word for irrationals). The two kinds of number are thoroughly interleaved: in no interval, however short, do you find only one kind. Rodriguez returns to this fact much later, in Lecture 15, where it is the key to the strange behaviour of Dirichlet's function, which is 1 on rationals and 0 on irrationals (Chapter 7). Yet in Section 3.9 we will see that the two sets have very different sizes.

## 3.6 Absolute value and the triangle inequality

### The problem: measuring distance

Analysis is about closeness: "$x_n$ gets close to $L$", "$f(x)$ is close to $f(a)$ when $x$ is close to $a$". To make "close" precise we need the distance between two numbers, and the distance between $x$ and $y$ should be $y - x$ if $y$ is to the right, and $x - y$ if $x$ is to the right. The absolute value packages that case distinction into a single symbol, so that we can compute with distances instead of drawing pictures.

### Definition

> **Definition 3.11.** For $x \in \mathbb{R}$, the **absolute value** of $x$ is
>
> $\lvert x \rvert = x$ if $x \ge 0$, and $\lvert x \rvert = -x$ if $x \le 0$.

The two cases overlap at $x = 0$, where both give 0, so the definition is consistent (the lecturer points this out explicitly). For example $\lvert 3 \rvert = 3$, $\lvert -3 \rvert = -(-3) = 3$ and $\lvert 0 \rvert = 0$. Think of $\lvert x \rvert$ as the distance from $x$ to $0$, and of $\lvert x - y \rvert$ as the distance from $x$ to $y$. The lecturer is careful to say "represents" rather than "is", since distance has not yet been defined; in effect, this is the definition of distance on $\mathbb{R}$.

### The basic properties

The Lecture 5 notes call these properties "that we usually take for granted", and prove them all to practise case analysis.

> **Theorem 3.12 (properties of the absolute value).** For all $x, y \in \mathbb{R}$:
>
> 1. $\lvert x \rvert \ge 0$, and $\lvert x \rvert = 0$ if and only if $x = 0$.
> 2. $\lvert -x \rvert = \lvert x \rvert$.
> 3. $\lvert xy \rvert = \lvert x \rvert \, \lvert y \rvert$.
> 4. $\lvert x^2 \rvert = x^2 = \lvert x \rvert^2$.
> 5. $\lvert x \rvert \le y$ if and only if $-y \le x \le y$.
> 6. $-\lvert x \rvert \le x \le \lvert x \rvert$.

**Proof.** Every part splits into the cases $x \ge 0$ and $x \le 0$.

1. If $x \ge 0$, $\lvert x \rvert = x \ge 0$. If $x \le 0$, then $-x \ge 0$ and $\lvert x \rvert = -x \ge 0$. If $x = 0$, then $\lvert x \rvert = 0$. Conversely, suppose $\lvert x \rvert = 0$: if $x \ge 0$, then $x = \lvert x \rvert = 0$; if $x \le 0$, then $-x = \lvert x \rvert = 0$, so $x = 0$.
2. If $x \ge 0$, then $-x \le 0$, so $\lvert -x \rvert = -(-x) = x = \lvert x \rvert$. If $x \le 0$, then $-x \ge 0$, so $\lvert -x \rvert = -x = \lvert x \rvert$.
3. If $x \ge 0$ and $y \ge 0$, then $xy \ge 0$ and $\lvert xy \rvert = xy = \lvert x \rvert \lvert y \rvert$. If $x \le 0$ and $y \le 0$, then $xy = (-x)(-y) \ge 0$, so $\lvert xy \rvert = xy = (-x)(-y) = \lvert x \rvert \lvert y \rvert$. If $x \ge 0 \ge y$, then $xy \le 0$, so $\lvert xy \rvert = -xy = x(-y) = \lvert x \rvert \lvert y \rvert$. The case $x \le 0 \le y$ is the same with the roles of $x$ and $y$ exchanged.
4. Take $y = x$ in part 3: $\lvert x^2 \rvert = \lvert x \rvert^2$. Since $x^2 \ge 0$ (Section 2.10), $\lvert x^2 \rvert = x^2$.
5. ($\Rightarrow$) Suppose $\lvert x \rvert \le y$. Then $y \ge \lvert x \rvert \ge 0$, so $-y \le 0$. If $x \ge 0$: $-y \le 0 \le x = \lvert x \rvert \le y$. If $x \le 0$: $-x = \lvert x \rvert \le y$ gives $x \ge -y$, and $x \le 0 \le y$. Either way $-y \le x \le y$. ($\Leftarrow$) Suppose $-y \le x \le y$. If $x \ge 0$, then $\lvert x \rvert = x \le y$. If $x \le 0$, then $-y \le x$ gives $\lvert x \rvert = -x \le y$.
6. Apply part 5 with $y = \lvert x \rvert$: the left side $\lvert x \rvert \le \lvert x \rvert$ is true, so $-\lvert x \rvert \le x \le \lvert x \rvert$. ∎

(The notes write the mixed-sign case of part 3 implicitly; we wrote it out.)

Part 5 is the workhorse. It turns one inequality with an absolute value into two inequalities without one. Applied to $x - a$ with $y = \delta$, it says

$$
\lvert x - a \rvert \le \delta \iff a - \delta \le x \le a + \delta ,
$$

and the same reasoning with strict inequalities gives $\lvert x - a \rvert < \delta \iff a - \delta < x < a + \delta$ (Lebl, Exercise 1.3.1; see Exercise 3.8). In words: the numbers within distance $\delta$ of $a$ form the interval centred at $a$ with radius $\delta$. For example $\lvert x - 4 \rvert < 0.5$ describes the interval $(3.5, 4.5)$.

### The triangle inequality

> **Theorem 3.13 (triangle inequality).** For all $x, y \in \mathbb{R}$, $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$.

**Proof.** (Lecture 6.) By property 6, $x \le \lvert x \rvert$ and $y \le \lvert y \rvert$, so $x + y \le \lvert x \rvert + \lvert y \rvert$. Applying the same reasoning to $-x$ and $-y$, and using property 2,

$$
-(x + y) = (-x) + (-y) \le \lvert -x \rvert + \lvert -y \rvert = \lvert x \rvert + \lvert y \rvert .
$$

Multiplying the last inequality by $-1$ gives $-(\lvert x \rvert + \lvert y \rvert) \le x + y$. So

$$
-(\lvert x \rvert + \lvert y \rvert) \le x + y \le \lvert x \rvert + \lvert y \rvert ,
$$

and property 5 (with $x + y$ in place of $x$ and $\lvert x \rvert + \lvert y \rvert$ in place of $y$) gives $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$. ∎

*Why "triangle"?* The lecturer explains the name by thinking of $x$ and $y$ as vectors in the plane: $x$, $y$ and $x + y$ form a triangle, and the inequality says one side is never longer than the other two combined. On the real line the "triangle" is flat. If $x$ and $y$ have the same sign they point the same way and the lengths add exactly; if they have opposite signs, they partly cancel and $\lvert x + y \rvert$ is strictly smaller. For instance, $\lvert 2 + 5 \rvert = 7 = \lvert 2 \rvert + \lvert 5 \rvert$, while $\lvert -2 + 3 \rvert = 1 < 5 = \lvert -2 \rvert + \lvert 3 \rvert$. Exercise 3.10 proves that equality holds exactly when $xy \ge 0$. The vector picture is where the analogy stops being literal: in the plane the triangle can be genuinely two-dimensional, while on the line all the action is in the signs.

Rodriguez calls this inequality one of the three most useful things in his own field of partial differential equations (with integration by parts and change of variables). You will use it in almost every proof from Chapter 4 on.

The most common way to use it is to insert a well-chosen intermediate point. The distance from $x$ to $z$ is at most the distance from $x$ to $y$ plus the distance from $y$ to $z$:

$$
\lvert x - z \rvert = \lvert (x - y) + (y - z) \rvert \le \lvert x - y \rvert + \lvert y - z \rvert .
$$

### Consequences

> **Corollary 3.14.** For all $x, y, x_1, \ldots, x_n \in \mathbb{R}$:
>
> (a) (reverse triangle inequality) $\big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x - y \rvert$;
>
> (b) $\lvert x - y \rvert \le \lvert x \rvert + \lvert y \rvert$;
>
> (c) $\lvert x_1 + x_2 + \cdots + x_n \rvert \le \lvert x_1 \rvert + \lvert x_2 \rvert + \cdots + \lvert x_n \rvert$.

**Proof.** (a) Write $x = (x - y) + y$ and apply the triangle inequality: $\lvert x \rvert \le \lvert x - y \rvert + \lvert y \rvert$, so $\lvert x \rvert - \lvert y \rvert \le \lvert x - y \rvert$. Exchanging the roles of $x$ and $y$: $\lvert y \rvert - \lvert x \rvert \le \lvert y - x \rvert = \lvert x - y \rvert$ (property 2). So $-\lvert x - y \rvert \le \lvert x \rvert - \lvert y \rvert \le \lvert x - y \rvert$, and property 5 gives (a).

(b) Apply the triangle inequality to $x$ and $-y$: $\lvert x - y \rvert \le \lvert x \rvert + \lvert -y \rvert = \lvert x \rvert + \lvert y \rvert$.

(c) Induction on $n$. For $n = 1$ there is nothing to prove. If the inequality holds for $n$ numbers, then for $n + 1$ numbers the triangle inequality and the induction hypothesis give $\lvert (x_1 + \cdots + x_n) + x_{n+1} \rvert \le \lvert x_1 + \cdots + x_n \rvert + \lvert x_{n+1} \rvert \le \lvert x_1 \rvert + \cdots + \lvert x_n \rvert + \lvert x_{n+1} \rvert$. ∎

The reverse triangle inequality is called "reverse" because it turns Theorem 3.13 around: the triangle inequality bounds the size of a sum *above* by the sizes of the parts, while this one bounds $\lvert x - y \rvert$ *below* by the difference of the sizes, $\lvert x - y \rvert \ge \big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert$. The lecturer flags it as appearing on the assignments and used throughout the course. It says that the absolute value never moves two numbers further apart than they were: if $x$ and $y$ are close, so are $\lvert x \rvert$ and $\lvert y \rvert$.

The figure shows all three inequalities on the number line for the pair $x = -2$, $y = 3$, and the equality case for a same-sign pair.

<!-- visual:f3-3 -->

> **Worked example 3.6: a bound from the triangle inequality, and how good it is**
>
> Find a number $M$ with $\lvert x^3 - 4x + 2 \rvert \le M$ for all $x \in [-2, 3]$.
>
> By Corollary 3.14(c) and property 3, $\lvert x^3 - 4x + 2 \rvert \le \lvert x \rvert^3 + 4\lvert x \rvert + 2$. On $[-2, 3]$ we have $\lvert x \rvert \le 3$ (by property 5, since $-3 \le x \le 3$), and the right side increases with $\lvert x \rvert$, so it is at most $27 + 12 + 2 = 41$. So $M = 41$ works.
>
> How wasteful is that? Calculus (used here only as a check, not part of the argument) finds the true maximum of $\lvert x^3 - 4x + 2 \rvert$ on $[-2, 3]$: the critical points are $x = \pm 2/\sqrt 3$, where the values are $2 \pm \tfrac{16}{3\sqrt 3} \approx 5.079$ and $-1.079$, and the endpoints give $2$ and $17$. The best $M$ is $17$. The triangle inequality gave a bound about 2.4 times too large, because it treats the three terms as if they always pushed in the same direction. In analysis that is usually fine: we need *some* bound, not the best one.

> **Beyond the course: error propagation.** A carpenter measures two boards as $a = 12.3$ cm and $b = 7.85$ cm, with measurement errors at most $0.05$ cm and $0.02$ cm. If the true lengths are $A$ and $B$, then $\lvert A - a \rvert \le 0.05$ and $\lvert B - b \rvert \le 0.02$, and the triangle inequality gives $\lvert (A + B) - (a + b) \rvert \le \lvert A - a \rvert + \lvert B - b \rvert \le 0.07$. So the combined length is $20.15$ cm with error at most $0.07$ cm. The same bound holds for the difference $A - B$, by Corollary 3.14(b). Error estimates in physics and numerical computing are built from exactly this inequality.

### Bounded sets in one line

The absolute value also simplifies the language of bounds. A set $A \subset \mathbb{R}$ is called **bounded** if it is bounded above and below. By property 5 this is the same as: there is $B \ge 0$ with $\lvert a \rvert \le B$ for every $a \in A$. (If $m \le a \le M$ for all $a$, take $B = \max\{\lvert m \rvert, \lvert M \rvert\}$; conversely $\lvert a \rvert \le B$ means $-B \le a \le B$.) Lebl calls a function $f$ bounded when its set of values is bounded in this sense; Lecture 6 uses the same form for sequences, which Chapter 4 takes up.

### The epsilon principle

The following simple fact will be used again and again. It turns "arbitrarily small" into "zero".

> **Lemma 3.15.** Let $x, y \in \mathbb{R}$.
>
> (a) If $x \le y + \varepsilon$ for every $\varepsilon > 0$, then $x \le y$.
>
> (b) If $\lvert x - y \rvert < \varepsilon$ for every $\varepsilon > 0$, then $x = y$.

**Proof.** (a) Suppose $x > y$. Take $\varepsilon = \tfrac{x - y}{2} > 0$. Then $y + \varepsilon = \tfrac{x + y}{2} < x$, because $\tfrac{x + y}{2} < x$ is equivalent to $y < x$. This contradicts the hypothesis.

(b) (Lecture 6, Theorem 16.) Suppose $x \ne y$. Then $\lvert x - y \rvert > 0$ by property 1. Take $\varepsilon = \tfrac{\lvert x - y \rvert}{2}$. The hypothesis gives $\lvert x - y \rvert < \tfrac{\lvert x - y \rvert}{2}$, so $\tfrac{\lvert x - y \rvert}{2} < 0$, contradicting property 1. ∎

Chapter 4 uses part (b) to prove that a sequence cannot converge to two different limits.

## 3.7 Open sets

### The problem

Some inequalities survive small changes and others do not. If $x < 5$, then every number close enough to $x$ is also less than 5: for $x = 4.9$, anything within $0.1$ of $x$ works. But if $x \le 5$ and in fact $x = 5$, then numbers slightly larger than $x$ fail. Sets defined by strict inequalities have a "margin of safety" around each point; sets with included endpoints do not. Assignment 3, Problem 5 and Recitation 3 turn this into a definition. Open sets will reappear when we study continuity, and in later courses they are the foundation of topology.

### Definition

> **Definition 3.16.** A set $U \subset \mathbb{R}$ is **open** if for every $x \in U$ there exists $\varepsilon > 0$ such that $(x - \varepsilon, x + \varepsilon) \subset U$.

By Section 3.6, $(x - \varepsilon, x + \varepsilon)$ is the set of points at distance less than $\varepsilon$ from $x$. So $U$ is open when every point of $U$ has a whole neighbourhood in $U$. The amount of room, $\varepsilon$, may depend on the point: Recitation 3 stresses that $\varepsilon$ is generally not the same for every $x$.

Two extreme cases. The empty set is open, because there is no $x \in \varnothing$ for which anything needs checking (Assignment 3 calls the definition "vacuous" here). And $\mathbb{R}$ is open, because any $\varepsilon$, say $\varepsilon = 1$, works at every point.

*Intuition.* Think of $U$ as a country and each point as a person standing in it. $U$ is open if nobody stands exactly on the border: everyone can take at least a small step in every direction without leaving the country. The analogy breaks if you imagine the border as a thin strip; on the real line the border points are single numbers such as an endpoint, and the question is only whether they belong to $U$.

### Open intervals are open

> **Theorem 3.17 (Assignment 3, Problem 5(a)).** For $a < b$, the sets $(a, b)$, $(-\infty, a)$ and $(b, \infty)$ are open.

**Proof.** *$(a, b)$.* Let $x \in (a, b)$, so $a < x < b$. Put $\varepsilon = \min\{x - a,\, b - x\}$, which is positive since both numbers are. If $z \in (x - \varepsilon, x + \varepsilon)$, then

$$
z > x - \varepsilon \ge x - (x - a) = a \qquad\text{and}\qquad z < x + \varepsilon \le x + (b - x) = b ,
$$

so $z \in (a, b)$. Hence $(x - \varepsilon, x + \varepsilon) \subset (a, b)$.

*$(-\infty, a)$.* For $x < a$, put $\varepsilon = a - x > 0$. If $z < x + \varepsilon = a$, then $z \in (-\infty, a)$.

*$(b, \infty)$.* For $x > b$, put $\varepsilon = x - b > 0$. If $z > x - \varepsilon = b$, then $z \in (b, \infty)$. ∎

The $\varepsilon$ chosen for $(a, b)$ is the distance from $x$ to the nearer endpoint. Points near an endpoint get very little room, but every point gets some.

### A closed interval is not open

$[0, 1]$ is not open. The trouble is at the endpoint $1$ (and also at $0$). For any $\varepsilon > 0$, the number $1 + \tfrac{\varepsilon}{2}$ lies in $(1 - \varepsilon, 1 + \varepsilon)$ but not in $[0, 1]$. So no $\varepsilon$ works at $x = 1$, and the definition fails. One bad point is enough. A similar argument shows that $(0, 1]$ and $[0, 1)$ are not open: the first fails at $1$ in the same way, and the second fails at $0$, where $-\tfrac{\varepsilon}{2}$ lies in $(-\varepsilon, \varepsilon)$ but not in $[0, 1)$.

> **Worked example 3.7: how much room does each point get?**
>
> Let $U = (-\infty, -1) \cup (2, 5)$.
>
> At $x = 4.7$: $x$ lies in $(2, 5)$, with distances $2.7$ to the left endpoint and $0.3$ to the right. So $\varepsilon = 0.3$ works: $(4.4, 5.0) \subset (2, 5)$. Any larger $\varepsilon$ fails; for instance $\varepsilon = 0.31$ would include $5.005$, which is not in $U$.
>
> At $x = 2.001$: $\varepsilon = \min\{0.001, 2.999\} = 0.001$, giving $(2.000, 2.002) \subset U$.
>
> At $x = -3$: $x \in (-\infty, -1)$, and $\varepsilon = -1 - (-3) = 2$ works: $(-5, -1) \subset U$.
>
> As $x$ approaches 5 from the left, the allowed $\varepsilon = 5 - x$ shrinks towards 0, but it is positive at each individual point of $U$. That is all the definition asks.

The figure shows the same idea for $(0, 1)$: several points, each with its own interval of room, and the failure at the endpoint of $[0, 1]$.

<!-- visual:f3-4 -->

### Unions and intersections

> **Theorem 3.18 (Assignment 3, Problem 5(b), (c)).** (a) If $U_\lambda$ is open for every $\lambda$ in an index set $\Lambda$ (of any size), then $\bigcup_{\lambda \in \Lambda} U_\lambda$ is open.
>
> (b) If $U_1, \ldots, U_n$ are finitely many open sets, then $U_1 \cap U_2 \cap \cdots \cap U_n$ is open.

Here $\Lambda$ is any set used to label the sets; it need not be a subset of $\mathbb{R}$, and it may be uncountable. The union $\bigcup_{\lambda \in \Lambda} U_\lambda$ is the set of $x$ that lie in at least one $U_\lambda$.

**Proof.** (a) Let $x \in \bigcup_\lambda U_\lambda$. Then $x \in U_{\mu}$ for some $\mu \in \Lambda$. Since $U_{\mu}$ is open, there is $\varepsilon > 0$ with $(x - \varepsilon, x + \varepsilon) \subset U_{\mu} \subset \bigcup_\lambda U_\lambda$.

(b) Let $x \in U_1 \cap \cdots \cap U_n$. For each $m = 1, \ldots, n$, $x \in U_m$ and $U_m$ is open, so there is $\varepsilon_m > 0$ with $(x - \varepsilon_m, x + \varepsilon_m) \subset U_m$. Put $\varepsilon = \min\{\varepsilon_1, \ldots, \varepsilon_n\}$. A minimum of *finitely many* positive numbers is one of them, hence positive. Since $\varepsilon \le \varepsilon_m$, $(x - \varepsilon, x + \varepsilon) \subset (x - \varepsilon_m, x + \varepsilon_m) \subset U_m$ for every $m$, so $(x - \varepsilon, x + \varepsilon)$ lies in the intersection. ∎

For example, $U = (-\infty, -1) \cup (2, 5)$ in Worked example 3.7 is open by Theorems 3.17 and 3.18(a), without any point-by-point work. And $\{x \mid \lvert x - 3 \rvert > 2\} = (-\infty, 1) \cup (5, \infty)$ is open for the same reason.

### Why "finitely many" matters

The proof of (b) breaks for infinitely many sets: the numbers $\varepsilon_1, \varepsilon_2, \ldots$ might have no positive minimum. Recitation 3 gives the standard counterexample.

Let $U_n = \big(0, 1 + \tfrac1n\big)$ for $n \in \mathbb{N}$, so $U_1 = (0, 2)$, $U_2 = (0, 1.5)$, $U_3 = (0, 1.\overline{3})$, and so on. Each $U_n$ is open. Their intersection is

$$
\bigcap_{n \in \mathbb{N}} U_n = (0, 1] ,
$$

which is not open. The recitation calls the equality clear; it is worth checking, because it uses the Archimedean property.

- If $0 < x \le 1$, then $x \le 1 < 1 + \tfrac1n$ for every $n$, so $x$ is in every $U_n$.
- If $x \le 0$, then $x \notin U_1$.
- If $x > 1$, then $x - 1 > 0$, and Corollary 3.2(b) gives $n$ with $\tfrac1n < x - 1$, i.e. $x > 1 + \tfrac1n$, so $x \notin U_n$.

At the point $x = 1$, the room available in $U_n$ is $\varepsilon_n = \tfrac1n$, and these have no positive lower bound. That is exactly where the proof of Theorem 3.18(b) fails.

### The rationals are not open

> **Theorem 3.19 (Assignment 3, Problem 5(d)).** Neither $\mathbb{Q}$ nor $\mathbb{R} \setminus \mathbb{Q}$ is open.

**Proof.** Take any $q \in \mathbb{Q}$ and any $\varepsilon > 0$. By the density of the irrationals (Theorem 3.10) there is an irrational $s$ with $q - \varepsilon < s < q + \varepsilon$. So $(q - \varepsilon, q + \varepsilon) \not\subset \mathbb{Q}$. No $\varepsilon$ works at $q$, so $\mathbb{Q}$ is not open. (In fact no point of $\mathbb{Q}$ has room; one would have been enough.) Similarly, for an irrational $s$ and any $\varepsilon > 0$, Theorem 3.3 puts a rational in $(s - \varepsilon, s + \varepsilon)$, so $\mathbb{R} \setminus \mathbb{Q}$ is not open. ∎

This is how Recitation 5 discusses the problem: it is a direct application of Problem 1 of the same assignment. Density says that $\mathbb{Q}$ and its complement are each spread everywhere; that is precisely what stops either of them from containing an interval.

> **Beyond the course: why open sets are worth naming.** Engineers speak of a "safe operating region": temperatures and pressures at which a machine works with some margin. If the region is described by strict inequalities, such as $20 < T < 80$, it is open, and any operating point inside it can tolerate a small disturbance without leaving it. That is the content of Definition 3.16. In Chapter 7 the same idea reappears as continuity, and in later courses, open sets become the basic objects of topology.

## 3.8 Decimal representations

### The problem

Since primary school you have worked with decimals such as $0.25$ and $0.333\ldots$, and you were told that $0.999\ldots = 1$. What do these infinite strings of digits actually *mean*? A finite decimal is a finite sum of fractions, but an infinite string cannot be added up term by term. Lecture 6 gives the precise meaning using suprema, and then uses it for the main theorem of this chapter. Rodriguez explains the motivation as reconnecting $\mathbb{R}$ with "what you know and love from calculus, namely decimals".

### Definition

We restrict to numbers in $(0, 1]$. Every real number $x$ differs from such a number by an integer: applying Corollary 3.2(c) to $-x$ gives an integer $k$ with $k \le -x < k + 1$, so $m = -k - 1$ satisfies $m < x \le m + 1$, and $x - m \in (0, 1]$. Given digits $d_1, d_2, d_3, \ldots$, each in $\{0, 1, \ldots, 9\}$, the **truncation** to $n$ digits is the finite decimal

$$
D_n = \frac{d_1}{10} + \frac{d_2}{10^2} + \cdots + \frac{d_n}{10^n} .
$$

> **Definition 3.20 (Lecture 6, Definition 5).** The digit sequence $0.d_1 d_2 d_3 \ldots$ **represents** the real number $x$, and we write $x = 0.d_1 d_2 d_3 \ldots$, if
>
> $x = \sup\{ D_n \mid n \in \mathbb{N} \}$.

(The course writes the digits as $d_{-1}, d_{-2}, \ldots$, so that $d_{-j}$ multiplies $10^{-j}$; we follow Lebl and write $d_j$.)

For example, the course checks that $0.25000\ldots$ represents $\tfrac14$: the truncations are $D_1 = \tfrac{2}{10} = \tfrac15$ and $D_n = \tfrac{25}{100} = \tfrac14$ for all $n \ge 2$, so the *set* of truncations is just $\{\tfrac15, \tfrac14\}$, whose supremum is $\tfrac14$.

A more interesting example is $0.333\ldots$. Here every digit is 3, and we will see in a moment that $D_n = \tfrac13(1 - 10^{-n})$. Every $D_n$ is less than $\tfrac13$, and the difference $\tfrac13 - D_n = \tfrac13 10^{-n}$ can be made as small as we like. By Theorem 3.5, $\sup D_n = \tfrac13$, so $0.333\ldots = \tfrac13$. To make "as small as we like" precise we need two small facts.

> **Lemma 3.21.** (a) For every $n \in \mathbb{N}$: $\dfrac{9}{10} + \dfrac{9}{10^2} + \cdots + \dfrac{9}{10^n} = 1 - \dfrac{1}{10^n}$.
>
> (b) For every $\varepsilon > 0$ there is $n \in \mathbb{N}$ with $10^{-n} < \varepsilon$.

**Proof.** (a) Each term telescopes: $\tfrac{9}{10^j} = \tfrac{10 - 1}{10^j} = \tfrac{1}{10^{j-1}} - \tfrac1{10^j}$. Adding these for $j = 1, \ldots, n$, all intermediate terms cancel and what remains is $\tfrac{1}{10^0} - \tfrac{1}{10^n} = 1 - 10^{-n}$.

(b) First, $10^n > n$ for all $n \in \mathbb{N}$, by induction: $10^1 = 10 > 1$, and if $10^n > n$, then $10^{n+1} = 10 \cdot 10^n > 10n \ge n + 1$. Now by Corollary 3.2(b) choose $n$ with $\tfrac1n < \varepsilon$. Then $10^{-n} = \tfrac{1}{10^n} < \tfrac1n < \varepsilon$. ∎

Multiplying (a) by $\tfrac13$ gives the formula for $0.333\ldots$: $D_n = \sum_{j=1}^n \tfrac{3}{10^j} = \tfrac13(1 - 10^{-n})$.

### The theorem: every number has digits, and digits make a number

> **Theorem 3.22 (decimal representation; Lecture 6, Theorem 6; Lebl, Proposition 1.5.1).**
>
> (i) Every digit sequence $0.d_1 d_2 d_3\ldots$ represents exactly one real number $x \in [0, 1]$, and $D_n \le x \le D_n + 10^{-n}$ for every $n$.
>
> (ii) Every $x \in (0, 1]$ is represented by exactly one digit sequence satisfying the *strict* condition $D_n < x \le D_n + 10^{-n}$ for every $n$.

The lecturer states this theorem without proof, saying it is not difficult, it just uses the least upper bound property, but is "a little clunky to write down", and refers to the textbook. Here is a complete proof, organised as in Lebl.

**Proof.** (i) Fix digits $d_j$. Since every digit is between 0 and 9, Lemma 3.21(a) gives

$$
0 \le D_n \le \frac{9}{10} + \cdots + \frac{9}{10^n} = 1 - 10^{-n} < 1 .
$$

So $\{D_n\}$ is nonempty and bounded above by 1, and $x = \sup D_n$ exists by the least upper bound property; it is unique because a set has only one supremum. Since $0 \le D_1 \le x \le 1$, $x \in [0, 1]$, and $D_n \le x$ for each $n$ because $x$ is an upper bound.

For the other inequality, fix $n$ and compare every truncation $D_m$ with $D_n + 10^{-n}$. If $m \le n$, then $D_m \le D_n < D_n + 10^{-n}$, because adding digits never decreases the truncation. If $m > n$, then

$$
D_m - D_n = \frac{d_{n+1}}{10^{n+1}} + \cdots + \frac{d_m}{10^m} \le \frac{1}{10^n}\Big(\frac{9}{10} + \cdots + \frac{9}{10^{m-n}}\Big) = \frac{1}{10^n}\big(1 - 10^{-(m-n)}\big) < 10^{-n} ,
$$

using Lemma 3.21(a) with $m - n$ terms. So $D_n + 10^{-n}$ is an upper bound of all truncations, and therefore $x = \sup D_m \le D_n + 10^{-n}$.

(ii) *Existence.* Let $x \in (0, 1]$. We choose digits one at a time, keeping the condition

$$
D_k < x \le D_k + 10^{-k} \qquad (\star)
$$

true at each stage. Start with $D_0 = 0$: then $(\star)$ for $k = 0$ reads $0 < x \le 1$, which holds. Suppose $d_1, \ldots, d_n$ have been chosen with $(\star)$ true for $k = n$. Let $t = 10^{n+1}(x - D_n)$. By $(\star)$, $0 < t \le 10$. By the Archimedean property some natural number is at least $t$, so by well-ordering there is a *least* natural number $j$ with $j \ge t$. Then $j - 1 < t \le j$ (if $j \ge 2$, then $j - 1$ is a natural number below the least one with that property; if $j = 1$, then $j - 1 = 0 < t$). Since $t \le 10$, the least such $j$ is at most 10, and since $t > 0$, $j \ge 1$. Put $d_{n+1} = j - 1$, a digit between 0 and 9. Dividing $j - 1 < t \le j$ by $10^{n+1}$ and adding $D_n$:

$$
D_n + \frac{j - 1}{10^{n+1}} < x \le D_n + \frac{j - 1}{10^{n+1}} + \frac{1}{10^{n+1}}, \quad\text{that is,}\quad D_{n+1} < x \le D_{n+1} + 10^{-(n+1)} .
$$

So $(\star)$ holds for $k = n + 1$, and by induction we obtain a full digit sequence satisfying $(\star)$ for all $k$. It represents $x$: each $D_n < x$, so $x$ is an upper bound of the truncations; and for $\varepsilon > 0$, Lemma 3.21(b) gives $n$ with $10^{-n} < \varepsilon$, so $D_n \ge x - 10^{-n} > x - \varepsilon$. By Theorem 3.5, $x = \sup D_n$.

*Uniqueness.* Suppose two digit sequences $(d_j)$ and $(e_j)$ both represent $x$ and both satisfy the strict condition, with truncations $D_n$ and $E_n$. If they differ, let $K$ be the first index with $d_K \ne e_K$; then $D_{K-1} = E_{K-1}$, call it $P$. The strict condition at $n = K$ reads $P + d_K 10^{-K} < x \le P + d_K 10^{-K} + 10^{-K}$. Multiplying by $10^K$ after subtracting $P$:

$$
d_K < 10^K (x - P) \le d_K + 1, \qquad\text{and likewise}\qquad e_K < 10^K(x - P) \le e_K + 1 .
$$

But an integer $k$ with $k < t \le k + 1$ is unique for a given $t$: if $k < k'$ both worked, then $k + 1 \le k' < t \le k + 1$, which is impossible. So $d_K = e_K$, a contradiction. ∎

Look at what the existence proof does: at each step it picks the largest digit that keeps the truncation *strictly* below $x$. That is the long-division algorithm you learned at school, with one twist at the end of terminating decimals, which the next example shows.

> **Worked example 3.8: digits of $\tfrac38$ and of $\tfrac27$, by the algorithm**
>
> *$x = \tfrac38 = 0.375$.* Step 1: $t = 10 \cdot \tfrac38 = 3.75$; the least natural $j \ge 3.75$ is 4, so $d_1 = 3$ and $D_1 = 0.3$. Step 2: $t = 100(0.375 - 0.3) = 7.5$, so $j = 8$, $d_2 = 7$, $D_2 = 0.37$. Step 3: $t = 1000(0.375 - 0.37) = 5$; now $t$ is an integer and the least $j \ge 5$ is $5$ itself, so $d_3 = 4$ (not 5!) and $D_3 = 0.374$. Step 4: $t = 10^4(0.375 - 0.374) = 10$, so $j = 10$ and $d_4 = 9$, $D_4 = 0.3749$. From here on $t = 10$ at every step, giving 9 forever. So the strict representation is $0.374999\ldots$.
>
> Why not $0.375000\ldots$? That sequence also represents $\tfrac38$ (its truncations are $0.3$, $0.37$, $0.375$, $0.375$, ...), but at $n = 3$ it has $D_3 = 0.375 = x$, violating the strict condition $D_3 < x$.
>
> *$x = \tfrac27$.* Step 1: $t = \tfrac{20}{7} \approx 2.857$, so $d_1 = 2$. Step 2: $t = 100(\tfrac27 - \tfrac2{10}) = \tfrac{60}{7} \approx 8.571$, so $d_2 = 8$. Step 3: $t = 1000(\tfrac27 - \tfrac{28}{100}) = \tfrac{40}{7} \approx 5.714$, so $d_3 = 5$. Continuing gives $1, 4, 2$, and then the remainder repeats: $\tfrac27 = 0.285714\,285714\ldots$. Here $t$ is never an integer, there are no trailing zeros, and the decimal you know is the only representation.

### Two representations of one number

Part (i) says digits determine a number. Part (ii) says a number determines digits *if we insist on the strict condition*. Without it, uniqueness fails, as the lecturer stresses with $\tfrac12$. Its truncations under $0.5000\ldots$ are all $\tfrac12$. Under $0.4999\ldots$, Lemma 3.21(a) gives

$$
D_n = \frac{4}{10} + \Big(\frac{9}{10^2} + \cdots + \frac{9}{10^n}\Big) = \frac{4}{10} + \frac{1}{10}\big(1 - 10^{-(n-1)}\big) = \frac12 - \frac{1}{10^n},
$$

so $D_n < \tfrac12 = D_n + 10^{-n}$: the strict condition holds, the supremum is $\tfrac12$, and $0.4999\ldots$ is the representation singled out by Theorem 3.22(ii). In the same way, the strict representation of $1$ is $0.999\ldots$, with $D_n = 1 - 10^{-n}$ by Lemma 3.21(a). This is the precise sense in which $0.999\ldots = 1$: the supremum of $0.9, 0.99, 0.999, \ldots$ is 1.

A number in $(0, 1)$ with a terminating decimal has exactly two digit strings (one ending in 0s, the strict one ending in 9s), and every other number in $(0, 1)$ has exactly one (Lebl, Exercise 1.5.3). The number $1$ has only $0.999\ldots$, since a string of all zeros represents $0$. A useful sufficient test for strictness:

> **Lemma 3.23.** If a digit sequence has infinitely many nonzero digits, then the number $x$ it represents satisfies $D_n < x \le D_n + 10^{-n}$ for every $n$, so this sequence is the strict representation of $x$. In particular this holds when no digit is 0.

**Proof.** Theorem 3.22(i) gives $x \le D_n + 10^{-n}$. Given $n$, choose $m > n$ with $d_m \ge 1$. Then $D_n < D_n + d_m 10^{-m} \le D_m \le x$. Uniqueness in part (ii) identifies the sequence as the strict one (and $x > 0$ since $x \ge D_m > 0$). ∎

*Beyond the lectures (Lebl, Proposition 1.5.3):* the digits of a rational number eventually repeat, because long division by $q$ has at most $q$ possible remainders, and the converse is true as well. So a decimal that never settles into a repeating block is irrational. For instance, $0.2\,02\,002\,0002\ldots$ (a 2, then one 0 and a 2, then two 0s and a 2, and so on) is irrational: arbitrarily long runs of zeros, each followed by a 2, rule out any repeating block.

### Decimals with only two digits

Assignment 3, Problem 2 connects decimals to the power set of Chapter 2.

> **Theorem 3.24 (Assignment 3, Problem 2).** Let $E$ be the set of $x \in (0, 1)$ that have a decimal representation using only the digits 1 and 2. Then $\lvert E \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$.

**Proof.** *Each $x \in E$ has only one such representation.* A sequence of 1s and 2s has no zero digits, so by Lemma 3.23 it is the strict representation of $x$, and the strict representation is unique. So we may speak of *the* digits $d_1, d_2, \ldots$ of $x \in E$, and the course's hint suggests

$$
f : E \to \mathcal{P}(\mathbb{N}), \qquad f(x) = \{ j \in \mathbb{N} \mid d_j = 2 \} .
$$

*$f$ is injective.* If $f(x) = f(x')$, then $x$ and $x'$ have a 2 in exactly the same places and a 1 everywhere else, so they have the same digit sequence, and by Theorem 3.22(i) they are the same number.

*$f$ is surjective.* Let $S \subset \mathbb{N}$ be any subset. Define $d_j = 2$ if $j \in S$ and $d_j = 1$ if $j \notin S$, and let $x$ be the number this sequence represents (Theorem 3.22(i)). Then $x \ge D_1 \ge \tfrac1{10} > 0$, and every $D_n \le \tfrac{2}{10} + \cdots + \tfrac{2}{10^n} = \tfrac29(1 - 10^{-n}) < \tfrac29$, so $x \le \tfrac29 < 1$. Thus $x \in E$, and $f(x) = S$.

So $f$ is a bijection and $\lvert E \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$. ∎

For example, the set of even numbers $\{2, 4, 6, \ldots\}$ corresponds to $0.121212\ldots = \tfrac{12}{99} = \tfrac{4}{33}$, the empty set corresponds to $0.111\ldots = \tfrac19$, and $\mathbb{N}$ itself to $0.222\ldots = \tfrac29$.

Since $\mathcal{P}(\mathbb{N})$ is uncountable (Theorem 2.2), so is $E$. And $E \subset \mathbb{R}$. We are one short step from the uncountability of $\mathbb{R}$; the next section takes that step in the way the lecture does, by Cantor's diagonal argument.

## 3.9 The real numbers are uncountable

### The question

Chapter 1 showed that $\mathbb{N}$, $\mathbb{Z}$ and $\mathbb{Q}$ all have the same size. In particular the rationals, dense as they are, can be listed $r_1, r_2, r_3, \ldots$. Lecture 6 asks the natural next question: is $\mathbb{R}$ countable? The lecturer answers immediately ("I'm not going to leave you in suspense"): no.

### Cantor's theorem

> **Theorem 3.25 (Cantor; Lecture 6, Theorem 7).** The interval $(0, 1]$ is uncountable.

**Proof.** We argue by contradiction. The set $(0, 1]$ is infinite, since it contains the distinct numbers $1, \tfrac12, \tfrac13, \ldots$. So if it were countable, it would be countably infinite, and there would be a bijection $x : \mathbb{N} \to (0, 1]$. We will construct $y \in (0, 1]$ that is not $x(n)$ for any $n$, contradicting surjectivity.

For each $n$, write $x(n)$ in its strict decimal representation from Theorem 3.22(ii):

$$
x(n) = 0.d^{(n)}_1 d^{(n)}_2 d^{(n)}_3 \ldots
$$

The superscript $(n)$ is a label, not an exponent: $d^{(n)}_j$ is the $j$-th digit of the $n$-th number in the list. Now define new digits by looking down the diagonal $d^{(1)}_1, d^{(2)}_2, d^{(3)}_3, \ldots$:

$$
e_j = \begin{cases} 1 & \text{if } d^{(j)}_j \ne 1, \\ 2 & \text{if } d^{(j)}_j = 1. \end{cases}
$$

Let $y = 0.e_1 e_2 e_3 \ldots$, the number this sequence represents (Theorem 3.22(i)). Every $e_j$ is 1 or 2, so no digit is zero. By Lemma 3.23, $y > 0$ (also $y \le 1$ by Theorem 3.22(i), so $y \in (0, 1]$), and $0.e_1 e_2 \ldots$ is the strict representation of $y$.

Since $x$ is surjective, $y = x(m)$ for some $m \in \mathbb{N}$. Then $y$ and $x(m)$ are the same number, and both digit sequences are strict representations of it, so by uniqueness they agree in every place: $e_j = d^{(m)}_j$ for all $j$. In particular, at $j = m$, $e_m = d^{(m)}_m$. But $e_m$ was chosen to be different from $d^{(m)}_m$: if $d^{(m)}_m = 1$ then $e_m = 2$, and otherwise $e_m = 1$. This contradiction shows that no bijection $x$ exists, so $(0, 1]$ is uncountable. ∎

The lecturer offers the binary version of the idea first: if the diagonal digits were $0, 0, 1, 1$, flip them to get $1, 1, 0, 0$; then the new number cannot appear in the list, say in fourth place, because its fourth digit was built to disagree with the fourth digit of the fourth number. The proof above is that picture with the precautions needed for decimals.

### Why the digits 1 and 2?

The careful choice of replacement digits matters. Different digit strings can name the same number, $0.5000\ldots$ and $0.4999\ldots$ for instance. If $y$ were allowed to end in a string of 0s or 9s, $y$ could differ from $x(m)$ digit by digit and still be *equal* to $x(m)$ as a number. Using only the digits 1 and 2 guarantees that $y$'s digits are its unique strict representation, so "different digits" really means "different number". Chapter 2 used 4 and 5 for the same reason; any two digits other than 0 and 9 would do. Exercise 3.16 shows that a careless rule really can fail.

> **Worked example 3.9: the diagonal on a concrete list**
>
> Suppose a list begins with these six numbers, each in its strict representation:
>
> $x(1) = \tfrac13 = 0.\mathbf{3}33333\ldots$; $x(2) = \tfrac12 = 0.4\mathbf{9}9999\ldots$; $x(3) = \pi - 3 = 0.14\mathbf{1}592\ldots$; $x(4) = \tfrac17 = 0.142\mathbf{8}57\ldots$; $x(5) = \sqrt 2 - 1 = 0.4142\mathbf{1}3\ldots$; $x(6) = \tfrac19 = 0.11111\mathbf{1}\ldots$.
>
> The diagonal digits (in bold) are $3, 9, 1, 8, 1, 1$. The rule gives $e = 1, 1, 2, 1, 2, 2$: a 2 exactly where the diagonal digit is 1. So $y = 0.112122\ldots$, whatever the later digits of the list.
>
> Check against each row: $y$ differs from $x(1)$ in the first digit ($1 \ne 3$), from $x(2)$ in the second ($1 \ne 9$), from $x(3)$ in the third ($2 \ne 1$), from $x(4)$ in the fourth ($1 \ne 8$), from $x(5)$ in the fifth ($2 \ne 1$) and from $x(6)$ in the sixth ($2 \ne 1$). Because all of $y$'s digits are 1 or 2, these digit differences are differences of numbers.
>
> Note that $x(2)$ is written $0.4999\ldots$, not $0.5$: the proof needs every number in its strict representation, otherwise the comparison of digits would not be a comparison of numbers.

The interactive lets you edit the list and watch $y$ respond. Whatever you type, $y$ disagrees with row $n$ in column $n$. Try to "catch" $y$ by copying its digits into a row: the diagonal digit of that row changes, and so does $y$.

<!-- visual:i3-2 -->

### From the interval to the whole line

> **Corollary 3.26 (Lecture 6, Corollary 8).** $\mathbb{R}$ is uncountable.

**Proof.** Suppose $\mathbb{R}$ were countable. It is infinite, so there would be a bijection $g : \mathbb{R} \to \mathbb{N}$. Restricting $g$ to $(0, 1]$ gives an injection $(0, 1] \to \mathbb{N}$, so $\lvert (0, 1] \rvert \le \lvert \mathbb{N} \rvert$. In the other direction, $n \mapsto \tfrac1n$ is an injection $\mathbb{N} \to (0, 1]$, so $\lvert \mathbb{N} \rvert \le \lvert (0, 1] \rvert$. By the Cantor–Schröder–Bernstein theorem (Theorem 1.6), $\lvert (0, 1] \rvert = \lvert \mathbb{N} \rvert$, contradicting Theorem 3.25. ∎

The lecturer gives this step as a "fake proof" in symbols, $\lvert (0, 1] \rvert \le \lvert \mathbb{R} \rvert$ with $(0, 1]$ bigger than $\mathbb{N}$, and remarks that it can be made completely rigorous; the argument above is one way to do so.

There is also a second route. Theorem 3.24 shows $E \subset (0, 1)$ has the size of $\mathcal{P}(\mathbb{N})$, which is uncountable, so the same restriction argument shows $\mathbb{R}$ is uncountable. The two proofs are close relatives: Chapter 2's proof that $\mathcal{P}(\mathbb{N})$ is uncountable is itself a diagonal argument on 0–1 strings, and $E$ just writes those strings with the digits 1 and 2.

Why does the diagonal argument not show that $\mathbb{Q}$ is uncountable? Run it on a list of all rationals in $(0, 1]$. It produces a number $y$ that is not on the list. There is no contradiction: $y$ is simply irrational. The argument proves that the list misses something; for $\mathbb{R}$ that is impossible, for $\mathbb{Q}$ it is not.

### The irrationals are uncountable

Lecture 6 notes in passing that, since $\mathbb{R}$ is uncountable and $\mathbb{Q}$ is countable, the irrationals must be uncountable; Assignment 3, Problem 3 asks for the details.

> **Theorem 3.27 (Assignment 3, Problem 3(a)).** If $A$ and $B$ are disjoint countably infinite sets, then $A \cup B$ is countably infinite.

**Proof.** Let $f : \mathbb{N} \to A$ and $g : \mathbb{N} \to B$ be bijections. List $A$ in the odd positions and $B$ in the even positions:

$$
h : \mathbb{N} \to A \cup B, \qquad h(2k - 1) = f(k), \quad h(2k) = g(k) \qquad (k \in \mathbb{N}).
$$

Every natural number is exactly one of $2k - 1$ or $2k$ for exactly one $k$, so $h$ is well defined. *Surjective:* an element of $A$ is $f(k)$ for some $k$, which is $h(2k - 1)$; an element of $B$ is $g(k) = h(2k)$. *Injective:* suppose $h(p) = h(q)$. If $p$ and $q$ are both odd, $p = 2k - 1$, $q = 2l - 1$, then $f(k) = f(l)$, so $k = l$ and $p = q$. If both are even, the same argument with $g$ works. If one is odd and the other even, then $h(p)$ lies in $A$ and $h(q)$ in $B$, and since $A \cap B = \varnothing$ they cannot be equal. So $h$ is a bijection. ∎

> **Corollary 3.28 (Assignment 3, Problem 3(b)).** $\mathbb{R} \setminus \mathbb{Q}$ is uncountable.

**Proof.** The irrationals form an infinite set: the numbers $\sqrt 2 + n$, $n \in \mathbb{N}$, are distinct and irrational by Lemma 3.9. Suppose $\mathbb{R} \setminus \mathbb{Q}$ were countable; being infinite, it would be countably infinite. $\mathbb{Q}$ is countably infinite (Section 1.11), and the two sets are disjoint. By Theorem 3.27, $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$ would be countably infinite, contradicting Corollary 3.26. ∎

So in the sense of cardinality, almost all real numbers are irrational, even though, by density, rationals and irrationals alternate in every interval. Density is about *where* the points of a set are; cardinality is about *how many* there are. A set can be everywhere and still be small.

> **Beyond the course: most numbers cannot be named.** The Beyond-the-course box in Section 1.11 observed that there are only countably many finite strings over any finite alphabet, hence only countably many computer programs and only countably many finite descriptions in English. Each description names at most one real number, so choosing one description for each describable number gives an injection from the set $D$ of describable numbers into a countable set; and $D$ contains $\mathbb{N}$. By Cantor–Schröder–Bernstein, $D$ is countably infinite, and Exercise 3.13 then shows that the real numbers that *cannot* be described by any finite text, or computed by any program, form an uncountable set. The numbers we can ever write down, $\sqrt 2$, $\pi$, $e$ and their relatives, are a countable sliver of the line.

> **Beyond the course: the rationals take up no room.** List the rationals in $[0, 1]$ as $q_1, q_2, q_3, \ldots$ and fix $\varepsilon > 0$. Cover $q_k$ by an interval of length $\varepsilon / 2^k$. By the geometric sum, the total length of all the covering intervals is at most $\varepsilon(\tfrac12 + \tfrac14 + \cdots) \le \varepsilon$. So the dense set $\mathbb{Q} \cap [0, 1]$ fits inside intervals of total length as small as we like. Making the notion of "total length" precise is the subject of measure theory, beyond this course.

## 3.10 How big is the real line?

### All intervals have the same size

First, the notation we have been using, as Lebl defines it in Section 1.4. For real $a < b$:

$$
[a, b] = \{x \mid a \le x \le b\}, \quad (a, b) = \{x \mid a < x < b\}, \quad (a, b] = \{x \mid a < x \le b\}, \quad [a, b) = \{x \mid a \le x < b\},
$$

called closed, open and half-open intervals; and the unbounded intervals $[a, \infty) = \{x \mid x \ge a\}$, $(a, \infty) = \{x \mid x > a\}$, $(-\infty, b] = \{x \mid x \le b\}$, $(-\infty, b) = \{x \mid x < b\}$, and $(-\infty, \infty) = \mathbb{R}$. The symbol $\infty$ is only notation here; it is not a real number. In Lebl's convention an interval has at least two points, and he states (Proposition 1.4.1, proof left as an exercise) that the intervals are exactly the subsets $I \subset \mathbb{R}$ with at least two points such that whenever $a, c \in I$ and $a < b < c$, also $b \in I$: an interval is a set with no gaps. Every open interval $(a, b)$ is nonempty, since it contains $\tfrac{a + b}{2}$, and by Corollary 3.4 it even contains infinitely many rationals.

Lebl then adds a surprise: as sets, all intervals have the same cardinality, however short they are. Lengths differ, but the number of points does not. (Lebl also gives a different proof that $\mathbb{R}$ is uncountable, a version of Cantor's original 1874 argument by nested intervals, which uses Proposition 2.8 instead of decimals; we do not reproduce it.)

> **Theorem 3.29.** Every interval (bounded or not, with or without endpoints, but containing at least two points) has the same cardinality as $\mathbb{R}$.

**Proof.** *Step 1: $(0, 1)$, $(-1, 1)$ and $\mathbb{R}$ have the same size.* The map $t \mapsto 2t - 1$ is a bijection $(0, 1) \to (-1, 1)$ (its inverse is $s \mapsto \tfrac{s + 1}{2}$). Next define

$$
\varphi : (-1, 1) \to \mathbb{R}, \quad \varphi(t) = \frac{t}{1 - \lvert t \rvert}, \qquad \psi : \mathbb{R} \to (-1, 1), \quad \psi(y) = \frac{y}{1 + \lvert y \rvert} .
$$

Both are well defined: $1 - \lvert t \rvert > 0$ for $t \in (-1, 1)$, and $\lvert \psi(y) \rvert = \tfrac{\lvert y \rvert}{1 + \lvert y \rvert} < 1$ by property 3. They are inverse to each other. For $y \in \mathbb{R}$: $1 - \lvert \psi(y) \rvert = 1 - \tfrac{\lvert y \rvert}{1 + \lvert y \rvert} = \tfrac{1}{1 + \lvert y \rvert}$, so $\varphi(\psi(y)) = \tfrac{y}{1 + \lvert y \rvert} \cdot (1 + \lvert y \rvert) = y$. For $t \in (-1, 1)$: $\lvert \varphi(t) \rvert = \tfrac{\lvert t \rvert}{1 - \lvert t \rvert}$, so $1 + \lvert \varphi(t) \rvert = \tfrac{1}{1 - \lvert t \rvert}$ and $\psi(\varphi(t)) = \tfrac{t}{1 - \lvert t \rvert}(1 - \lvert t \rvert) = t$. So $\varphi$ is a bijection, and composing, $\lvert (0, 1) \rvert = \lvert (-1, 1) \rvert = \lvert \mathbb{R} \rvert$. Lebl uses $\tan$ on $(-\pi/2, \pi/2)$ for the same purpose; $\varphi$ avoids trigonometry, which this course has not yet defined.

*Step 2: every open interval $(a, b)$.* The map $t \mapsto a + (b - a)t$ is a bijection $(0, 1) \to (a, b)$ with inverse $s \mapsto \tfrac{s - a}{b - a}$.

*Step 3: any interval $I$.* $I$ contains two points $a < c$, and by definition of an interval it contains everything between them, so $(a, c) \subset I \subset \mathbb{R}$. The inclusion $I \to \mathbb{R}$ is an injection, so $\lvert I \rvert \le \lvert \mathbb{R} \rvert$. A bijection $\mathbb{R} \to (a, c)$ (from Steps 1 and 2) followed by the inclusion $(a, c) \to I$ is an injection, so $\lvert \mathbb{R} \rvert \le \lvert I \rvert$. By Cantor–Schröder–Bernstein, $\lvert I \rvert = \lvert \mathbb{R} \rvert$. ∎

For instance, $\varphi(\tfrac12) = \tfrac{1/2}{1/2} = 1$, $\varphi(-0.9) = \tfrac{-0.9}{0.1} = -9$ and $\psi(9) = \tfrac{9}{10} = 0.9$: as $t$ approaches $\pm 1$, $\varphi(t)$ runs off to $\pm\infty$, stretching the short interval over the whole line. The lecturer mentions the special case $\lvert (0, 1] \rvert = \lvert \mathbb{R} \rvert$ in Lecture 6 as something one can prove.

### The real line has the size of the power set of $\mathbb{N}$

Lebl states without proof that $\lvert \mathbb{R} \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$. With Theorems 3.22, 3.24 and 3.29 we can prove it. (This proof is ours, assembled from the course's tools.)

> **Theorem 3.30.** $\lvert \mathbb{R} \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$.

**Proof.** *$\lvert \mathcal{P}(\mathbb{N}) \rvert \le \lvert \mathbb{R} \rvert$.* The inverse of the bijection $f$ of Theorem 3.24 is a bijection $\mathcal{P}(\mathbb{N}) \to E$; following it with the inclusion $E \to \mathbb{R}$ gives an injection.

*$\lvert \mathbb{R} \rvert \le \lvert \mathcal{P}(\mathbb{N}) \rvert$.* By Theorem 3.29 it suffices to inject $(0, 1]$ into $\mathcal{P}(\mathbb{N})$. For $x \in (0, 1]$ with strict representation $0.d_1 d_2 d_3 \ldots$, define

$$
G(x) = \{ 10(j - 1) + d_j + 1 \mid j \in \mathbb{N} \} \subset \mathbb{N} .
$$

Split $\mathbb{N}$ into blocks of ten: block $j$ is $\{10(j - 1) + 1, \ldots, 10j\}$. Since $0 \le d_j \le 9$, the number $10(j - 1) + d_j + 1$ lies in block $j$, and it is the only element of $G(x)$ in that block. So from $G(x)$ we can read off every digit: $d_j$ is the position of the unique element in block $j$, minus 1. If $G(x) = G(x')$, then $x$ and $x'$ have the same strict digits, hence are equal by Theorem 3.22(i). So $G$ is injective.

The Cantor–Schröder–Bernstein theorem gives $\lvert \mathbb{R} \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$. ∎

For example, $x = \tfrac27 = 0.285714\ldots$ gives $G(x) = \{3, 19, 26, 38, 42, 55, \ldots\}$: $2 + 1 = 3$ in block 1, $10 + 8 + 1 = 19$ in block 2, $20 + 5 + 1 = 26$ in block 3, $30 + 7 + 1 = 38$ in block 4, and so on.

> **Beyond the course: is there anything in between?** We now know $\lvert \mathbb{N} \rvert < \lvert \mathbb{R} \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$. Is there a set of real numbers that is uncountable but smaller than $\mathbb{R}$? Cantor conjectured that there is not (the *continuum hypothesis*). Work of Kurt Gödel (1940) and Paul Cohen (1963) showed that the standard axioms of set theory can neither prove nor disprove it.

## 3.11 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) $\mathbb{Z}$ is dense in $\mathbb{R}$. (b) Between any two distinct rational numbers there is an irrational number. (c) The set $\{\tfrac1n \mid n \in \mathbb{N}\}$ has a minimum. (d) If $x \ge 0$ and $x < \varepsilon$ for every $\varepsilon > 0$, then $x = 0$. (e) The intersection of two open sets is open. (f) Every nonempty open set contains both rational and irrational numbers.
2. **(Computation)** (a) For $x = 0.0125$ and $y = 40$, find the smallest $n \in \mathbb{N}$ with $nx > y$. (b) Find the smallest $n \in \mathbb{N}$ with $\tfrac1n < 0.0035$. (c) Find $\lfloor -7.5 \rfloor$ and $\lfloor \sqrt{50} \rfloor$, justifying each with the defining inequality of Corollary 3.2(c).
3. **(Computation)** Run the proof of Theorem 3.3 on $x = 3.14$ and $y = \pi$: find the smallest $n$ with $n(y - x) > 1$, then $m$, then $r = m/n$ in lowest terms. Verify every inequality in the chain $nx < m \le nx + 1 < ny$, and verify $r < \pi$ using $\pi \approx 3.14159265$.
4. **(Proof and computation)** (a) Following Lebl's hint, prove Theorem 3.10 by scaling: show that for $x < y$ there is a *nonzero* rational $r$ with $\tfrac{x}{\sqrt 2} < r < \tfrac{y}{\sqrt 2}$, and conclude that $r\sqrt 2$ is an irrational number in $(x, y)$. Take care of the case in which the first rational you find is 0. (b) For $x = \tfrac57$ and $y = 0.715$, find an irrational number in $(x, y)$ by the shifting method of Theorem 3.10 and another by the scaling method of (a).
5. **(Proof)** Prove Corollary 3.6. Then use it to show that $\inf\{\tfrac1n + \tfrac1m \mid n, m \in \mathbb{N}\} = 0$, and find the supremum of the same set.
6. **(Computation)** Let $A = \{\tfrac{n}{2n + 1} \mid n \in \mathbb{N}\}$. Use Theorem 3.5 to prove $\sup A = \tfrac12$. For $\varepsilon = 0.001$, find the smallest $n$ whose element exceeds $\tfrac12 - \varepsilon$. What is $\inf A$?
7. **(Proof)** Let $A \subset \mathbb{R}$ be nonempty and bounded above, and let $B = \{a - \tfrac1n \mid a \in A,\ n \in \mathbb{N}\}$. Prove that $\sup B = \sup A$.
8. **(Proof)** (Adapted from Lebl, Exercises 1.3.1 and 1.3.2.) (a) Prove that $\lvert x - y \rvert < \varepsilon$ if and only if $x - \varepsilon < y < x + \varepsilon$. (b) Prove $\max\{x, y\} = \tfrac{x + y + \lvert x - y \rvert}{2}$ and $\min\{x, y\} = \tfrac{x + y - \lvert x - y \rvert}{2}$, and check both for $x = -3$, $y = 5$.
9. **(Computation)** Use the triangle inequality to find a number $M$ with $\lvert x^3 - 2x^2 + 7x - 5 \rvert \le M$ for all $x \in [-1, 2]$. Then find the smallest such $M$ (you may use that a function with positive derivative is increasing) and compare.
10. **(Proof)** (a) Prove that $\lvert x + y \rvert = \lvert x \rvert + \lvert y \rvert$ if and only if $xy \ge 0$. (b) Prove that $\big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x + y \rvert$ for all $x, y$.
11. **(Proof)** (a) For $U = (-2, 2) \cup (3, 7)$, find the largest $\varepsilon$ with $(x - \varepsilon, x + \varepsilon) \subset U$ at each of $x = 1.9$, $x = 3.25$ and $x = 6.5$, and explain why no larger $\varepsilon$ works. (b) Prove that $[0, 1)$ and $\{\tfrac1n \mid n \in \mathbb{N}\}$ are not open. (c) Prove that no nonempty finite set is open. (d) Prove that $\mathbb{R} \setminus \{0\}$ is open.
12. **(Proof)** (a) Prove that $\bigcap_{n \in \mathbb{N}} (-\tfrac1n, \tfrac1n) = \{0\}$, and conclude that an intersection of infinitely many open sets need not be open. (b) Prove that $\bigcup_{n \ge 2} [\tfrac1n, 1 - \tfrac1n] = (0, 1)$: a union of sets that are not open can be open.
13. **(Proof)** (Extends Assignment 3, Problem 3.) (a) Let $B$ be uncountable and let $A \subset B$ be countably infinite. Prove that $B \setminus A$ is uncountable. (b) Deduce that the set of irrational numbers in $(0, 1)$ is uncountable.
14. **(Computation)** Use the digit algorithm in the proof of Theorem 3.22(ii) to find the strict decimal representations of $\tfrac{7}{25}$ and $\tfrac{5}{11}$. For each, verify the strict condition $D_3 < x \le D_3 + 10^{-3}$.
15. **(Proof)** (Adapted from Assignment 3, Problem 2.) Let $F$ be the set of $x \in (0, 1)$ with a decimal representation using only the digits 4 and 7. Prove $\lvert F \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$. Which elements of $F$ correspond to $\varnothing$, to $\mathbb{N}$, and to the set of odd numbers? Write each as a fraction.
16. **(Concept)** A student proposes a simpler diagonal rule: let $e_n = d^{(n)}_n + 1$, with 9 replaced by 0. (a) Show the rule can fail by exhibiting $x(1) = \tfrac1{10}$ and numbers $x(n)$ for $n \ge 2$ (all written in strict representation) for which the resulting $y = 0.e_1 e_2 \ldots$ equals $x(1)$. (b) Explain which step of the proof of Theorem 3.25 breaks, and why the digits 1 and 2 avoid the problem.
17. **(Application)** *Beyond the course.* A real number is **algebraic** if it is a root of a nonzero polynomial with integer coefficients, and **transcendental** otherwise. (a) For $N \in \mathbb{N}$ let $H_N$ be the set of nonzero polynomials of degree at most $N$ whose coefficients are integers between $-N$ and $N$. Show $H_N$ is finite with $(2N + 1)^{N+1} - 1$ elements, and list the real roots of the members of $H_1$. (b) Using that a nonzero polynomial of degree at most $N$ has at most $N$ real roots, prove that the set of algebraic numbers is countably infinite. (c) Conclude that the transcendental numbers form an uncountable set; in particular, they exist.

### Solutions

> **Solution 3.1**
>
> (a) False. The interval $(0, 1)$ contains no integer: a positive integer is at least 1. So $\mathbb{Z}$ does not meet every interval.
>
> (b) True. Theorem 3.10 applies to any $x < y$, rational or not.
>
> (c) False. Since $\tfrac1{n+1} < \tfrac1n$, every element has a smaller element after it, so none is least. The infimum is 0: 0 is a lower bound, and for every $\varepsilon > 0$ Corollary 3.2(b) gives $\tfrac1n < 0 + \varepsilon$, so Corollary 3.6 applies. But $0$ is not in the set.
>
> (d) True. Here $\lvert x - 0 \rvert = x < \varepsilon$ for every $\varepsilon > 0$, so Lemma 3.15(b) gives $x = 0$.
>
> (e) True. Theorem 3.18(b) with $n = 2$.
>
> (f) True. If $U$ is open and $x \in U$, then $(x - \varepsilon, x + \varepsilon) \subset U$ for some $\varepsilon > 0$, and this interval contains a rational (Theorem 3.3) and an irrational (Theorem 3.10).

> **Solution 3.2**
>
> (a) We need $n > y/x = 40/0.0125 = 3200$. Strictly greater, so $n = 3201$. Check: $3201 \times 0.0125 = 40.0125 > 40$, while $3200 \times 0.0125 = 40$ is not greater than 40.
>
> (b) We need $n > 1/0.0035 = 285.71\ldots$, so $n = 286$. Check: $\tfrac1{286} \approx 0.0034965 < 0.0035$, while $\tfrac1{285} \approx 0.0035088 > 0.0035$.
>
> (c) $\lfloor -7.5 \rfloor = -8$, because $-8 \le -7.5 < -7$. $\lfloor \sqrt{50} \rfloor = 7$, because $7 \le \sqrt{50} < 8$; squaring (all positive) this is $49 \le 50 < 64$, which is true.

> **Solution 3.3**
>
> The gap is $\pi - 3.14 \approx 0.00159265$, and $1/0.00159265 \approx 627.88$. So $n = 628$: indeed $628(\pi - 3.14) \approx 1.000186 > 1$, while $627(\pi - 3.14) \approx 0.998594 < 1$.
>
> Next, $nx = 628 \times 3.14 = 1971.92$, so the least natural number above it is $m = 1972$; and $m - 1 = 1971 \le 1971.92$.
>
> Chain: $nx = 1971.92 < m = 1972 \le nx + 1 = 1972.92 < ny = 628\pi \approx 1972.920186$. The last inequality holds by a margin of only about $0.000186$, the same margin by which $n(y - x)$ exceeds 1; with $n = 627$ it would fail.
>
> So $r = \tfrac{1972}{628} = \tfrac{493}{157} \approx 3.1401274$, in lowest terms because $157$ is prime and does not divide $493 = 17 \times 29$. Check: $3.14 < 3.1401274$, and $r < \pi$ because $157\pi \approx 493.2300 > 493$.

> **Solution 3.4**
>
> (a) Since $\sqrt 2 > 0$, $x < y$ gives $\tfrac{x}{\sqrt 2} < \tfrac{y}{\sqrt 2}$. By Theorem 3.3 there is a rational $r$ in between. If $r \ne 0$, then $r\sqrt 2$ is irrational by Lemma 3.9, and multiplying $\tfrac{x}{\sqrt 2} < r < \tfrac{y}{\sqrt 2}$ by $\sqrt 2 > 0$ gives $x < r\sqrt 2 < y$.
>
> If $r = 0$, then $\tfrac{x}{\sqrt 2} < 0 < \tfrac{y}{\sqrt 2}$. Apply Theorem 3.3 again to $(0, \tfrac{y}{\sqrt 2})$: there is a rational $r'$ with $0 < r' < \tfrac{y}{\sqrt 2}$. Then $\tfrac{x}{\sqrt 2} < 0 < r' < \tfrac{y}{\sqrt 2}$ and $r' \ne 0$, so $r'\sqrt 2$ works.
>
> (b) Here $x = \tfrac57 \approx 0.7142857$ and $y = 0.715$.
>
> *Shifting.* $x - \sqrt 2 \approx -0.6999279$ and $y - \sqrt 2 \approx -0.6992136$. The rational $r = -0.6995$ lies between them, so $s = \sqrt 2 - 0.6995 \approx 0.7147136$ is irrational and lies in $(0.7142857, 0.715)$.
>
> *Scaling.* $\tfrac{x}{\sqrt 2} \approx 0.5050763$ and $\tfrac{y}{\sqrt 2} \approx 0.5055813$. The rational $r = 0.5053$ lies between them and is nonzero, so $0.5053\sqrt 2 \approx 0.7146021$ is irrational and lies in $(x, y)$.

> **Solution 3.5**
>
> *Corollary 3.6.* ($\Rightarrow$) Let $b_0 = \inf A$ and $\varepsilon > 0$. Then $b_0 + \varepsilon > b_0$, so $b_0 + \varepsilon$ is not a lower bound (since $b_0$ is the greatest lower bound): some $a \in A$ has $a < b_0 + \varepsilon$. ($\Leftarrow$) Suppose the condition holds, and let $c$ be any lower bound of $A$. If $c > b_0$, put $\varepsilon = c - b_0 > 0$; the condition gives $a \in A$ with $a < b_0 + \varepsilon = c$, so $c$ is not a lower bound, a contradiction. So every lower bound satisfies $c \le b_0$, and $b_0$, itself a lower bound, is the greatest: $b_0 = \inf A$.
>
> *The set.* Let $S = \{\tfrac1n + \tfrac1m\}$. Every element is positive, so 0 is a lower bound. Let $\varepsilon > 0$. By Corollary 3.2(b) applied to $\varepsilon/2$, choose $n$ with $\tfrac1n < \tfrac{\varepsilon}{2}$; then the element with $m = n$ is $\tfrac2n < \varepsilon = 0 + \varepsilon$. By Corollary 3.6, $\inf S = 0$ (not attained, as every element is positive).
>
> Since $\tfrac1n \le 1$ and $\tfrac1m \le 1$, every element is at most 2, and $n = m = 1$ gives 2. So $\sup S = \max S = 2$.

> **Solution 3.6**
>
> Rewrite: $\tfrac{n}{2n + 1} = \tfrac12 \cdot \tfrac{2n}{2n + 1} = \tfrac12\big(1 - \tfrac{1}{2n + 1}\big) = \tfrac12 - \tfrac{1}{2(2n + 1)}$. So every element is less than $\tfrac12$: an upper bound.
>
> Let $\varepsilon > 0$. The element exceeds $\tfrac12 - \varepsilon$ exactly when $\tfrac{1}{2(2n+1)} < \varepsilon$, i.e. $2n + 1 > \tfrac{1}{2\varepsilon}$. By the Archimedean property there is such an $n$. By Theorem 3.5, $\sup A = \tfrac12$.
>
> For $\varepsilon = 0.001$: $2n + 1 > 500$, i.e. $n > 249.5$, so $n = 250$. Check: $\tfrac{250}{501} \approx 0.4990020 > 0.499$, while $\tfrac{249}{499} \approx 0.4989980 < 0.499$.
>
> As $n$ increases, $\tfrac{1}{2(2n+1)}$ decreases, so the elements increase; the smallest is at $n = 1$, giving $\inf A = \min A = \tfrac13$.

> **Solution 3.7**
>
> Let $s = \sup A$. *Upper bound:* for $a \in A$ and $n \in \mathbb{N}$, $a - \tfrac1n < a \le s$. So $B$ is bounded above by $s$ (and nonempty).
>
> *Epsilon condition:* let $\varepsilon > 0$. By Theorem 3.5 applied to $A$ with $\tfrac{\varepsilon}{2}$, there is $a \in A$ with $a > s - \tfrac{\varepsilon}{2}$. By Corollary 3.2(b) there is $n$ with $\tfrac1n < \tfrac{\varepsilon}{2}$. Then $a - \tfrac1n > s - \tfrac{\varepsilon}{2} - \tfrac{\varepsilon}{2} = s - \varepsilon$, and $a - \tfrac1n \in B$. By Theorem 3.5, $\sup B = s$. (This is the "$\varepsilon/2$" trick: split the allowance between two sources of error.)

> **Solution 3.8**
>
> (a) First a strict version of property 5: for $\varepsilon > 0$, $\lvert z \rvert < \varepsilon \iff -\varepsilon < z < \varepsilon$. ($\Rightarrow$) If $z \ge 0$: $-\varepsilon < 0 \le z = \lvert z \rvert < \varepsilon$. If $z < 0$: $-z = \lvert z \rvert < \varepsilon$ gives $z > -\varepsilon$, and $z < 0 < \varepsilon$. ($\Leftarrow$) If $z \ge 0$, $\lvert z \rvert = z < \varepsilon$; if $z < 0$, $\lvert z \rvert = -z < \varepsilon$ because $z > -\varepsilon$.
>
> Now $\lvert x - y \rvert = \lvert y - x \rvert$ (property 2), and with $z = y - x$: $\lvert y - x \rvert < \varepsilon \iff -\varepsilon < y - x < \varepsilon \iff x - \varepsilon < y < x + \varepsilon$.
>
> (b) If $x \ge y$, then $\lvert x - y \rvert = x - y$, so $\tfrac{x + y + (x - y)}{2} = x = \max\{x, y\}$ and $\tfrac{x + y - (x - y)}{2} = y = \min\{x, y\}$. If $x < y$, then $\lvert x - y \rvert = y - x$, so the formulas give $\tfrac{x + y + y - x}{2} = y = \max$ and $\tfrac{x + y - y + x}{2} = x = \min$.
>
> Check with $x = -3$, $y = 5$: $x + y = 2$ and $\lvert x - y \rvert = 8$, so $\tfrac{2 + 8}{2} = 5 = \max$ and $\tfrac{2 - 8}{2} = -3 = \min$.

> **Solution 3.9**
>
> By Corollary 3.14(c) and property 3, $\lvert x^3 - 2x^2 + 7x - 5 \rvert \le \lvert x \rvert^3 + 2\lvert x \rvert^2 + 7\lvert x \rvert + 5$. On $[-1, 2]$, $\lvert x \rvert \le 2$, so the bound is at most $8 + 8 + 14 + 5 = 35$. So $M = 35$ works.
>
> For the best $M$: $f(x) = x^3 - 2x^2 + 7x - 5$ has $f'(x) = 3x^2 - 4x + 7 = 3\big(x - \tfrac23\big)^2 + \tfrac{17}{3} > 0$, so $f$ is increasing on $[-1, 2]$ and its values run from $f(-1) = -1 - 2 - 7 - 5 = -15$ to $f(2) = 8 - 8 + 14 - 5 = 9$. Hence $\lvert f(x) \rvert \le 15$ on $[-1, 2]$, with equality at $x = -1$: the smallest $M$ is 15. The triangle-inequality bound is about 2.3 times larger.

> **Solution 3.10**
>
> (a) Both sides are nonnegative. For $a, b \ge 0$, $a = b$ if and only if $a^2 = b^2$ (if $a^2 = b^2$ then $(a - b)(a + b) = 0$; either $a = b$, or $a + b = 0$, which forces $a = b = 0$). Now by property 4, $\lvert x + y \rvert^2 = (x + y)^2 = x^2 + 2xy + y^2$, and $(\lvert x \rvert + \lvert y \rvert)^2 = x^2 + 2\lvert x \rvert \lvert y \rvert + y^2 = x^2 + 2\lvert xy \rvert + y^2$ (properties 3, 4). These are equal if and only if $xy = \lvert xy \rvert$, i.e. if and only if $xy \ge 0$. For instance $\lvert 2 + 5 \rvert = 7 = 2 + 5$ ($xy = 10 \ge 0$) but $\lvert -2 + 3 \rvert = 1 < 5$ ($xy = -6 < 0$).
>
> (b) Apply the reverse triangle inequality, Corollary 3.14(a), to $x$ and $-y$: $\big\lvert \lvert x \rvert - \lvert -y \rvert \big\rvert \le \lvert x - (-y) \rvert$. Since $\lvert -y \rvert = \lvert y \rvert$, this is $\big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x + y \rvert$.

> **Solution 3.11**
>
> (a) At $x = 1.9 \in (-2, 2)$: the distances to the endpoints are $3.9$ and $0.1$, so the largest $\varepsilon$ is $0.1$. Any $\varepsilon > 0.1$ gives an interval containing $2$, which is not in $U$. At $x = 3.25 \in (3, 7)$: distances $0.25$ and $3.75$, so $\varepsilon = 0.25$; a larger $\varepsilon$ would include $3 \notin U$. At $x = 6.5$: distances $3.5$ and $0.5$, so $\varepsilon = 0.5$; a larger one would include $7 \notin U$.
>
> (b) $[0, 1)$: at the point $0$, for any $\varepsilon > 0$ the number $-\tfrac{\varepsilon}{2}$ lies in $(-\varepsilon, \varepsilon)$ but not in $[0, 1)$. $\{\tfrac1n\}$: at the point $1$, for any $\varepsilon > 0$ the number $1 + \tfrac{\varepsilon}{2}$ lies in $(1 - \varepsilon, 1 + \varepsilon)$, but every element of the set is at most 1.
>
> (c) Let $F$ be finite and nonempty, $x \in F$, and $\varepsilon > 0$. By Corollary 3.4, $(x - \varepsilon, x + \varepsilon)$ contains infinitely many rationals, so it is not contained in the finite set $F$. So no $\varepsilon$ works at $x$.
>
> (d) $\mathbb{R} \setminus \{0\} = (-\infty, 0) \cup (0, \infty)$, a union of open sets (Theorem 3.17), hence open by Theorem 3.18(a).

> **Solution 3.12**
>
> (a) $0 \in (-\tfrac1n, \tfrac1n)$ for every $n$. If $x \ne 0$, then $\lvert x \rvert > 0$; choose $n$ with $\tfrac1n < \lvert x \rvert$ (Corollary 3.2(b)). By Exercise 3.8(a) with $y = 0$, membership $x \in (-\tfrac1n, \tfrac1n)$ means $\lvert x \rvert < \tfrac1n$, which fails. So the intersection is $\{0\}$. It is not open: by Exercise 3.11(c), or directly, $(-\varepsilon, \varepsilon)$ contains $\tfrac{\varepsilon}{2} \ne 0$. Each $(-\tfrac1n, \tfrac1n)$ is open, so infinitely many open sets can intersect in a non-open set.
>
> (b) For $n \ge 2$, $\tfrac1n > 0$ and $1 - \tfrac1n < 1$, so $[\tfrac1n, 1 - \tfrac1n] \subset (0, 1)$ (for $n = 2$ it is the single point $\{\tfrac12\}$). Conversely, let $x \in (0, 1)$. Then $\min\{x, 1 - x\} > 0$, and Corollary 3.2(b) gives $n$ with $\tfrac1n < \min\{x, 1 - x\}$; this forces $n \ge 2$ since $\min\{x, 1 - x\} \le \tfrac12$. Then $\tfrac1n < x$ and $x < 1 - \tfrac1n$, so $x \in [\tfrac1n, 1 - \tfrac1n]$. So the union is $(0, 1)$, which is open, while each $[\tfrac1n, 1 - \tfrac1n]$ is not open (its left endpoint has no room).

> **Solution 3.13**
>
> (a) *$B \setminus A$ is infinite.* Suppose $B \setminus A = \{c_1, \ldots, c_k\}$ were finite, and let $f : \mathbb{N} \to A$ be a bijection. Define $h : \mathbb{N} \to B$ by $h(n) = c_n$ for $n \le k$ and $h(n) = f(n - k)$ for $n > k$. Every element of $B$ is either some $c_n$ or some $f(j) = h(j + k)$, so $h$ is surjective; it is injective because the $c_n$ are distinct, $f$ is injective, and no $c_n$ lies in $A$. Then $B$ would be countably infinite, a contradiction. (If $k = 0$, $h = f$.)
>
> *$B \setminus A$ is uncountable.* If it were countable, being infinite it would be countably infinite. It is disjoint from $A$, so by Theorem 3.27, $B = A \cup (B \setminus A)$ would be countably infinite, a contradiction.
>
> (b) Let $B = (0, 1)$, uncountable because $\lvert (0, 1) \rvert = \lvert \mathbb{R} \rvert$ (Theorem 3.29) and $\mathbb{R}$ is uncountable. Let $A = \mathbb{Q} \cap (0, 1)$. Then $A$ is countably infinite: the inclusion into $\mathbb{Q}$ followed by a bijection $\mathbb{Q} \to \mathbb{N}$ gives $\lvert A \rvert \le \lvert \mathbb{N} \rvert$; the injection $n \mapsto \tfrac{1}{n + 1}$ gives $\lvert \mathbb{N} \rvert \le \lvert A \rvert$; apply Cantor–Schröder–Bernstein. By (a), $(0, 1) \setminus \mathbb{Q}$ is uncountable.

> **Solution 3.14**
>
> *$x = \tfrac{7}{25} = 0.28$.* Step 1: $t = 2.8$, least $j \ge t$ is 3, $d_1 = 2$, $D_1 = 0.2$. Step 2: $t = 100(0.28 - 0.2) = 8$, an integer, so $j = 8$ and $d_2 = 7$, $D_2 = 0.27$. Step 3: $t = 1000(0.28 - 0.27) = 10$, so $d_3 = 9$, $D_3 = 0.279$. From then on $t = 10$ and every digit is 9. Strict representation: $0.27999\ldots$. Check: $D_3 = 0.279 < 0.28 \le 0.279 + 0.001 = 0.280$ (with equality on the right).
>
> *$x = \tfrac{5}{11}$.* Step 1: $t = \tfrac{50}{11} \approx 4.545$, so $d_1 = 4$. Step 2: $t = 100(\tfrac5{11} - \tfrac4{10}) = \tfrac{60}{11} \approx 5.455$, so $d_2 = 5$. Step 3: $t = 1000(\tfrac5{11} - \tfrac{45}{100}) = \tfrac{50}{11}$, so $d_3 = 4$, and from here the pattern repeats: $\tfrac5{11} = 0.454545\ldots$. Check: $D_3 = 0.454 < 0.4545\ldots \le 0.455$.

> **Solution 3.15**
>
> A digit sequence of 4s and 7s has no zero digits, so by Lemma 3.23 it is the strict representation of the number it represents; by uniqueness, each $x \in F$ has exactly one such sequence. Define $g : F \to \mathcal{P}(\mathbb{N})$ by $g(x) = \{j \mid d_j = 7\}$.
>
> *Injective:* $g(x) = g(x')$ means the 7s (and hence the 4s) are in the same places, so the digit sequences agree and $x = x'$ by Theorem 3.22(i).
>
> *Surjective:* for $S \subset \mathbb{N}$ put $d_j = 7$ if $j \in S$, $d_j = 4$ otherwise, and let $x$ be the represented number. Then $x \ge D_1 \ge 0.4 > 0$, and $D_n \le \tfrac{7}{10} + \cdots + \tfrac{7}{10^n} = \tfrac79(1 - 10^{-n}) < \tfrac79$, so $x \le \tfrac79 < 1$. Hence $x \in F$ and $g(x) = S$.
>
> So $\lvert F \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$. The empty set corresponds to $0.444\ldots = \tfrac49$ (truncations $\tfrac49(1 - 10^{-n})$), and $\mathbb{N}$ to $0.777\ldots = \tfrac79$. The odd numbers correspond to $0.747474\ldots$, whose even truncations are $D_{2k} = \tfrac{74}{99}(1 - 10^{-2k})$, so the number is $\tfrac{74}{99}$.

> **Solution 3.16**
>
> (a) Take $x(1) = \tfrac1{10}$, whose strict representation is $0.0999\ldots$ (the same calculation as for $\tfrac12$: truncations $\tfrac1{10} - 10^{-n}$), and for $n \ge 2$ take $x(n) = 1 - 2 \cdot 10^{-(n+1)}$. For example $x(2) = 0.998$, whose strict representation is $0.997999\ldots$. In general $x(n)$ is $n$ nines followed by an 8, and its strict representation is $n$ nines, then a 7, then 9s forever; its $n$-th digit is 9. The student's rule gives $e_1 = 0 + 1 = 1$ and $e_n = 0$ (from 9) for every $n \ge 2$. So $y = 0.1000\ldots = \tfrac1{10} = x(1)$, although $y$'s first digit differs from $x(1)$'s first strict digit.
>
> (b) The proof needs "$0.e_1 e_2 \ldots$ is the strict representation of $y$", so that the uniqueness in Theorem 3.22(ii) turns $y = x(m)$ into $e_m = d^{(m)}_m$. The student's $y = 0.1000\ldots$ is not a strict representation ($D_1 = 0.1 = y$), so uniqueness does not apply and different digits do not imply different numbers. With digits 1 and 2, no digit of $y$ is 0, Lemma 3.23 makes the representation strict, and the step is valid.

> **Solution 3.17**
>
> (a) A polynomial in $H_N$ is determined by its $N + 1$ coefficients $a_0, \ldots, a_N$, each one of the $2N + 1$ integers from $-N$ to $N$. That gives $(2N + 1)^{N+1}$ coefficient lists, of which one (all zeros) is excluded: $\lvert H_N \rvert = (2N + 1)^{N+1} - 1$. For $N = 1$: $3^2 - 1 = 8$ polynomials $a_0 + a_1 x$. The two with $a_1 = 0$ are the nonzero constants $\pm 1$, with no roots. The other six have $a_1 = \pm 1$ and root $-a_0/a_1 \in \{-1, 0, 1\}$. So the roots of members of $H_1$ are $-1, 0, 1$.
>
> (b) Every nonzero integer polynomial lies in some $H_N$ (take $N$ at least its degree and at least every $\lvert a_i \rvert$), and $H_1 \subset H_2 \subset \cdots$. Let $R_N$ be the set of real roots of members of $H_N$: a finite set, with at most $N \lvert H_N \rvert$ elements, and $R_1 \subset R_2 \subset \cdots$. The algebraic numbers form $\mathcal{A} = \bigcup_N R_N$. List the elements of $R_1$ in increasing order, then the elements of $R_2 \setminus R_1$ in increasing order, then those of $R_3 \setminus R_2$, and so on. Every algebraic number appears exactly once, at a finite position. $\mathcal{A}$ is infinite because each $n \in \mathbb{N}$ is a root of $x - n$, so the list never ends, and it defines a bijection $\mathbb{N} \to \mathcal{A}$.
>
> (c) $\mathcal{A} \subset \mathbb{R}$ is countably infinite and $\mathbb{R}$ is uncountable, so by Exercise 3.13(a), $\mathbb{R} \setminus \mathcal{A}$, the set of transcendental numbers, is uncountable, and in particular nonempty. This is essentially Cantor's own 1874 application (Lebl, Exercise 1.4.9). It proves that transcendental numbers exist without exhibiting a single one; showing that a particular number such as $\pi$ is transcendental is much harder.

## 3.12 Summary

The least upper bound property, which looked like a technical axiom in Chapter 2, has concrete consequences. The first is the **Archimedean property**: for $x > 0$ and any $y$, some multiple $nx$ exceeds $y$; equivalently $\mathbb{N}$ has no upper bound, and $\tfrac1n < \varepsilon$ for some $n$. The proof assumes $\mathbb{N}$ is bounded, takes its supremum $a$, and finds a natural number above $a$. Ordered systems without the least upper bound property, such as the polynomials of Recitation 3, can fail it.

The Archimedean property gives **density**: between any two reals there is a rational, found by choosing a grid $\tfrac1n$ finer than the gap and taking the first grid point to the right. Shifting by $\sqrt 2$ gives an irrational in every interval as well. The **epsilon characterisation** says an upper bound $a_0$ is the supremum exactly when every interval $(a_0 - \varepsilon, a_0]$ meets the set; it is the first of many "for every $\varepsilon > 0$" statements.

The **absolute value** measures distance, and the **triangle inequality** $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$, with its reverse form, is the main tool for estimating it. **Open sets** are those in which every point has an interval of room; open intervals are open, unions and finite intersections of open sets are open, infinite intersections need not be, and neither $\mathbb{Q}$ nor its complement is open.

Infinite **decimals** are defined as suprema of their truncations. Every digit string names one number in $[0, 1]$, and every number in $(0, 1]$ has exactly one strict representation. Cantor's **diagonal argument**, using the digits 1 and 2 to avoid double representations, shows $(0, 1]$, and hence $\mathbb{R}$, is uncountable. So the irrationals are uncountable, all intervals have the size of $\mathbb{R}$, and $\lvert \mathbb{R} \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$.

- Archimedean property: $x > 0 \Rightarrow nx > y$ for some $n \in \mathbb{N}$; the proof uses the least upper bound property.
- $\mathbb{Q}$ and $\mathbb{R} \setminus \mathbb{Q}$ are both dense in $\mathbb{R}$.
- $a_0 = \sup A$ if and only if $a_0$ is an upper bound and $\forall \varepsilon > 0\ \exists a \in A$ with $a > a_0 - \varepsilon$.
- $\lvert x + y \rvert \le \lvert x \rvert + \lvert y \rvert$ and $\big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x - y \rvert$.
- $U$ is open if every $x \in U$ has $(x - \varepsilon, x + \varepsilon) \subset U$; arbitrary unions and finite intersections preserve openness.
- Each $x \in (0, 1]$ has a unique decimal expansion with $D_n < x \le D_n + 10^{-n}$.
- $(0, 1]$, $\mathbb{R}$ and $\mathbb{R} \setminus \mathbb{Q}$ are uncountable; density and size are different things.

## Sources

Course: MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, taught by Casey Rodriguez, [https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/](https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/).

- Lecture 5, "The Archimedian Property, Density of the Rationals, and Absolute Value" (lecture notes and video transcript): Theorem 2 (Archimedean property and density of $\mathbb{Q}$, our Theorems 3.1 and 3.3, including the game plan and the remark on where $x \ge 0$ is used), Theorem 3 ($\sup\{1 - \tfrac1n\} = 1$, our Theorem 3.7), Theorem 4 (epsilon characterisation, our Theorem 3.5, with the picture proof), Theorem 6 (the epsilon proofs of $\sup(x + A)$ and $\sup(xA)$), Theorem 7 (Proposition 2.8 of Chapter 2), Definition 8 and Theorem 9 (absolute value, our Definition 3.11 and Theorem 3.12), and the lecturer's remarks on "let $\varepsilon$ be positive" and on choosing $\varepsilon/x$.
- Lecture 6, "The Uncountability of the Real Numbers" (lecture notes and video transcript): Theorem 1 (triangle inequality, Theorem 3.13), the remark on the reverse triangle inequality, Definition 5 and Theorem 6 (decimal representation, Definition 3.20 and Theorem 3.22), Theorem 7 and Corollary 8 (Cantor, Theorem 3.25 and Corollary 3.26), the remark that $\mathbb{R} \setminus \mathbb{Q}$ is uncountable, and Theorem 16 (Lemma 3.15(b)). The sequence material of Lecture 6 belongs to Chapter 4.
- Assignment 3: Problem 1 (Theorem 3.10 and Exercise 3.4), Problem 2 (Theorem 3.24, adapted as Exercise 3.15), Problem 3 (Theorem 3.27, Corollary 3.28, extended in Exercise 3.13), Problem 4 (Theorem 3.5), Problem 5 (Definition 3.16, Theorems 3.17 to 3.19, Exercises 3.11 and 3.12). Problem 6, a limit of a sequence, belongs to Chapter 4.
- Recitation 3: the non-Archimedean ordering of polynomials (Section 3.2), the intuition for open sets, $[0, 1]$ not open, and the counterexample $\bigcap (0, 1 + \tfrac1n) = (0, 1]$ (Section 3.7).
- Recitation 5: the discussion of Assignment 3, Problem 5(d) ($\mathbb{Q}$ is not open, via density of the irrationals).
- Lecture 15 notes, Theorem 8 (Dirichlet's function), cited only as a forward reference in Section 3.5.

Supplementary (assigned reading in Assignment 3): Jiří Lebl, *Basic Analysis I: Introduction to Real Analysis*, Volume I, Section 1.3 "Absolute value and bounded functions" (Proposition 1.3.1, Proposition 1.3.2, Corollaries 1.3.3 and 1.3.4, Definition 1.3.6, Exercises 1.3.1 and 1.3.2 adapted in Exercise 3.8), Section 1.4 "Intervals and the size of $\mathbb{R}$" (intervals, the remark that all intervals have the same cardinality, the statement $\lvert \mathbb{R} \rvert = \lvert \mathcal{P}(\mathbb{N}) \rvert$, Exercise 1.4.9 behind Exercise 3.17), and Section 1.5 "Decimal representation of the reals" (Proposition 1.5.1, whose proof structure Theorem 3.22 follows; Theorem 1.5.2; Proposition 1.5.3; Exercise 1.5.3).

Author-supplied (beyond the course): Corollary 3.2(c) on the integer part as a separate statement, the numerical illustration of the polynomial ordering and the remark on non-Archimedean ordered fields, Corollary 3.4, Proposition 3.8, the floating-point, error-propagation, safe-operating-region, nameable-numbers and measure-zero boxes, Lemma 3.23, the bijection $\varphi(t) = t/(1 - \lvert t \rvert)$ in Theorem 3.29, the proof of Theorem 3.30, the continuum-hypothesis remark, all worked examples, and Exercises 3.1 to 3.3, 3.5 to 3.7, 3.9 to 3.12, 3.14, 3.16 and 3.17.
