## 7.1 What a function does near a point

A car's speedometer reads 60 km/h at the instant you glance at it. What can that number mean? In a single instant the car covers no distance at all, so "distance divided by time" at one instant is $0/0$, which is meaningless. What *is* meaningful is the average speed over a short interval of time $h$, and the speedometer reading is the number those averages approach as $h$ shrinks. The quantity we care about is not the value of a formula *at* a point (there is none) but the behaviour of the formula *near* the point.

A simpler example shows the same thing. The function

$$
f(x) = \frac{x^2 - 1}{x - 1}
$$

is not defined at $x = 1$: plugging in gives $0/0$. Yet for every other $x$ we can cancel, $f(x) = x + 1$, and the values $f(1.1) = 2.1$, $f(1.01) = 2.01$, $f(0.999) = 1.999$ clearly crowd around 2. We would like to say "the limit of $f(x)$ as $x$ approaches 1 is 2", and we would like that sentence to have a meaning as precise as the definition of a convergent sequence in Chapter 4.

Lecture 13 of 18.100A opens the second half of the course with exactly this goal. The topic is *continuous functions*, and Rodriguez describes continuity as a statement about how a function behaves near a point in relation to how it behaves at the point. The lecture notes put the idea in one sentence: continuous functions are those for which tolerable changes in the outputs accompany sufficiently small changes in the inputs (Lecture 13, Remark 1). Before continuity can be defined, we need the notion of "behaviour near a point", which is the **limit of a function**.

The plan of the chapter follows Lectures 13, 14 and 15. We first ask *where* a limit can sensibly be taken (cluster points, Section 7.2), then give the $\varepsilon$–$\delta$ definition of the limit and practise it (Sections 7.3 and 7.4). Section 7.5 proves that function limits can be tested with sequences, which lets us import every theorem of Chapter 4 at almost no cost (Sections 7.6 and 7.7). Continuity enters in Section 7.8, together with its negation (Section 7.9) and the rules that build new continuous functions from old ones (Section 7.10). Section 7.11 proves that sine and cosine are continuous, and Section 7.12 meets a function, due to Dirichlet, that is continuous nowhere. Section 7.13 rewrites continuity in the language of open sets.

## 7.2 Cluster points: where limits make sense

### The problem

A limit of $f$ at $c$ is supposed to describe the values $f(x)$ for $x$ close to $c$ but different from $c$. That only makes sense if there *are* such $x$ in the domain of $f$. If $f$ is defined only on the integers, there is nothing to look at "near" $c = 2.5$, or even near $c = 2$ except 2 itself. So the first job is to name the points that the domain approaches in an essential way. We met them in Chapter 4 (Definition 4.7), where Assignment 4 introduced them; Lecture 13 recalls the definition with the letter $\delta$, the letter we will use for closeness in the domain from now on.

> **Definition 7.1 (cluster point; Lecture 13, Definition 2)**
>
> Let $S \subset \mathbb{R}$. A point $x \in \mathbb{R}$ is a **cluster point** of $S$ if for every $\delta > 0$,
>
> $\displaystyle (x - \delta, x + \delta) \cap \big(S \setminus \{x\}\big) \neq \emptyset .$

Read it slowly. $(x - \delta, x + \delta)$ is the open interval of radius $\delta$ around $x$. $S \setminus \{x\}$ is the set $S$ with the point $x$ removed (if $x$ was in $S$ at all). The intersection is nonempty when the interval contains at least one point of $S$ other than $x$. So $x$ is a cluster point when every interval around it, however small, catches some point of $S$ different from $x$. Rodriguez gives an equivalent form in Lecture 13: for every $\delta > 0$ there is $y \in S$ with $0 < \lvert x - y \rvert < \delta$. The inequality $0 < \lvert x - y\rvert$ is the "different from $x$" part, and $\lvert x - y \rvert < \delta$ is the "inside the interval" part.

An analogy: think of $S$ as a crowd of people standing on a long road, and of $x$ as a spot on the road. The spot is a cluster point if, no matter how small a circle you draw around it, someone *other than a person standing exactly on the spot* is inside the circle. Rodriguez's summary is that cluster points say where the set is clustering; being a cluster point "has nothing necessarily to do with the size of the set but where the set is taking up space in the real number line" (Lecture 13). The analogy breaks down because a real crowd is finite, and a finite set never has a cluster point; cluster points only appear when infinitely many points pile up.

### The five examples of Lecture 13

The lecture notes list five examples. We prove each, because the proofs are short and they train the reflexes needed for the rest of the chapter.

**Example 1: $S = \{1/n \mid n \in \mathbb{N}\}$. Its only cluster point is 0.** Let $\delta > 0$. By the Archimedean property (Corollary 3.2) there is $n \in \mathbb{N}$ with $1/n < \delta$. Then $0 < 1/n < \delta$, so $1/n$ lies in $(0 - \delta, 0 + \delta)$, belongs to $S$, and is not 0. Hence the intersection in Definition 7.1 is nonempty for every $\delta$, and 0 is a cluster point. Notice that $0 \notin S$: a cluster point need not belong to the set. In the lecture a student first guessed that 1 is a cluster point; it is not, because the interval $(1 - \tfrac14, 1 + \tfrac14)$ contains no element of $S$ other than 1 itself (the next element, $\tfrac12$, is too far away). To see that 0 is the *only* cluster point, let $y \ne 0$ (this covers every $y \in S$ too, including 1). If $y < 0$, the interval $(y - \lvert y \rvert, y + \lvert y \rvert) = (2y, 0)$ contains no element of $S$. If $y > 0$, the interval $(y/2, 3y/2)$ contains only those $1/n$ with $1/n > y/2$, that is $n < 2/y$: finitely many elements. Remove $y$ itself from that finite list; if anything is left, choose $\delta$ smaller than the smallest distance from $y$ to those remaining elements (and smaller than $y/2$). Then $(y - \delta, y + \delta)$ contains no element of $S$ other than possibly $y$, so $y$ is not a cluster point. (Every $1/m$ is therefore isolated, as Chapter 4 showed.)

**Example 2: $S = (0, 1)$. The set of cluster points is $[0, 1]$.** If $0 \le x \le 1$ and $\delta > 0$, the interval $(x - \delta, x + \delta)$ overlaps $(0, 1)$ in an interval of positive length, which contains infinitely many points and so at least one different from $x$. If $x > 1$, take $\delta = x - 1$: the interval $(1, 2x - 1)$ misses $(0, 1)$ entirely. Similarly for $x < 0$ take $\delta = -x$. The endpoints 0 and 1 are cluster points although they are not in $S$; as a student pointed out in the lecture, 1 is the supremum of $S$, and there are points of $S$ just below it.

**Example 3: $S = \mathbb{Q}$. Every real number is a cluster point.** Let $x \in \mathbb{R}$ and $\delta > 0$. By the density of the rationals (Theorem 3.3) there is a rational $r$ with $x < r < x + \delta$. Then $r \in \mathbb{Q}$, $r \ne x$, and $r \in (x - \delta, x + \delta)$. In the lecture this was first observed for $\sqrt 2$, an irrational point, and then for rational points such as 0: in both cases density supplies a rational in every interval that is different from the point. So the set of cluster points of $\mathbb{Q}$ is all of $\mathbb{R}$.

**Example 4: $S = \{0\}$. There are no cluster points.** For any $x$, the set $S \setminus \{x\}$ is either $\{0\}$ (if $x \ne 0$) or empty (if $x = 0$). If it is empty, every intersection is empty. If it is $\{0\}$, take $\delta = \lvert x \rvert > 0$; then $0 \notin (x - \delta, x + \delta)$.

**Example 5: $S = \mathbb{Z}$. There are no cluster points.** Let $x \in \mathbb{R}$. The interval $(x - \tfrac12, x + \tfrac12)$ has length 1 and is open, so it contains at most one integer. If it contains no integer other than $x$, we are done with $\delta = \tfrac12$. If it contains one integer $k \ne x$, take $\delta = \lvert x - k \rvert > 0$; the smaller interval excludes $k$, and so contains no integer other than possibly $x$. Rodriguez stresses the moral: $\mathbb{Z}$ is infinite, but it never piles up anywhere.

Examples 1 and 2 show that cluster points can lie outside $S$; Examples 4 and 5 show that points of $S$ need not be cluster points. A point of $S$ that is not a cluster point of $S$ is called an **isolated point** of $S$. Every point of $\mathbb{Z}$ is isolated, and so is every element $1/m$ of the set in Example 1. Isolated points will play a small but real role when we reach continuity in Section 7.8.

### Cluster points through sequences

Chapter 4 proved that cluster points can be detected with sequences (Theorem 4.20, from Assignment 4). Lecture 13 restates the result as its Theorem 3, and we will use it constantly.

> **Theorem 7.1 (cluster points via sequences; Lecture 13, Theorem 3)**
>
> Let $S \subset \mathbb{R}$. A point $x$ is a cluster point of $S$ if and only if there is a sequence $\{x_n\}$ of elements of $S \setminus \{x\}$ such that $x_n \to x$.

The proof is that of Theorem 4.20: for "only if", choose $x_n \in (x - \tfrac1n, x + \tfrac1n) \cap (S \setminus \{x\})$ and use the squeeze theorem; for "if", given $\delta$, a term $x_M$ with $\lvert x_M - x \rvert < \delta$ lies in the required intersection. Rodriguez remarks that the assignment proof uses "basically the squeeze theorem" and the definition.

> **Worked example 7.1: a cluster point, with numbers**
>
> Let $S = \{1/n \mid n \in \mathbb{N}\}$ and $\delta = 0.003$. Which elements of $S$ other than 0 lie in $(-0.003, 0.003)$?
>
> We need $1/n < 0.003$, that is, $n > 1/0.003 = 333.33\ldots$. The smallest such $n$ is 334, and $1/334 \approx 0.002994 < 0.003$. Every $1/n$ with $n \ge 334$ works, so the interval contains infinitely many points of $S$, not just one. This is the general fact noted after Theorem 4.20: every interval around a cluster point contains infinitely many points of the set.
>
> The sequence of Theorem 7.1 can be taken to be $x_n = 1/n$ itself: its terms lie in $S \setminus \{0\}$ and converge to 0.
>
> By contrast, 1 is not a cluster point: with $\delta = 0.25$ the interval $(0.75, 1.25)$ contains only the element 1 of $S$, because the next largest element is $0.5$.

## 7.3 The limit of a function

### From sequences to functions

For a sequence, "$x_n$ is close to $x$" was guaranteed by going far enough out: for every tolerance $\varepsilon > 0$ there is an index $M$ such that $\lvert x_n - x \rvert < \varepsilon$ for all $n \ge M$. Rodriguez explains the translation in Lecture 13: for limits of functions, "going far enough out along the sequence" is replaced by "looking close enough to the point $c$, but not at the point $c$". The index $M$ becomes a radius $\delta$.

> **Definition 7.2 (limit of a function; Lecture 13, Definition 4)**
>
> Let $S \subset \mathbb{R}$, let $c$ be a cluster point of $S$, and let $f : S \to \mathbb{R}$. We say that $f(x)$ **converges to** $L \in \mathbb{R}$ **as $x \to c$** if for every $\varepsilon > 0$ there exists $\delta > 0$ such that
>
> $\displaystyle \text{if } x \in S \text{ and } 0 < \lvert x - c \rvert < \delta, \text{ then } \lvert f(x) - L \rvert < \varepsilon .$
>
> We write $f(x) \to L$ as $x \to c$, or $\displaystyle\lim_{x \to c} f(x) = L$, and call $L$ the **limit** of $f$ at $c$. If no such $L$ exists, we say the limit does not exist.

Every symbol has a job.

- $S$ is the domain of $f$: the only inputs we may use.
- $c$ is the point we approach. It must be a cluster point of $S$ (so there are inputs near it), but it does **not** have to belong to $S$.
- $\varepsilon$ (epsilon) is the *output tolerance*: how close to $L$ we demand the values be. It is given to us, and it can be any positive number, however small.
- $\delta$ (delta) is the *input radius*: how close to $c$ the inputs must be. We get to choose it, and it may depend on $\varepsilon$ (and on $c$ and $f$).
- $0 < \lvert x - c \rvert$ says $x \neq c$. The value $f(c)$, even if it exists, plays no role.
- $\lvert x - c \rvert < \delta$ says $x$ lies in the interval $(c - \delta, c + \delta)$.

In words: *whatever tolerance $\varepsilon$ you name, I can find a radius $\delta$ such that every input of the domain within $\delta$ of $c$, other than $c$ itself, has its output within $\varepsilon$ of $L$.* It helps to think of the definition as a game between a sceptic and a prover. The sceptic picks $\varepsilon$; the prover answers with $\delta$; the prover wins the round if no input $x \in S$ with $0 < \lvert x - c \rvert < \delta$ has $\lvert f(x) - L\rvert \ge \varepsilon$. The limit is $L$ when the prover has a winning answer to *every* $\varepsilon$.

Geometrically, $\lvert f(x) - L\rvert < \varepsilon$ says that the point $(x, f(x))$ of the graph lies in the horizontal band between heights $L - \varepsilon$ and $L + \varepsilon$. The condition $0 < \lvert x - c\rvert < \delta$ describes a vertical strip of half-width $\delta$ around $c$ with the centre line removed. The definition asks that, inside the punctured strip, the graph stays inside the band. Rodriguez draws exactly this picture: "as long as I get very close to $c$, I'll be very close to $L$, 'very close' being measured within some strip" (Lecture 13).

<!-- visual:f7-1 -->

The figure shows the graph of the function equal to $x^2$ for $x \ne 2$ and to $5.5$ at $x = 2$. The band is $3 < y < 5$ (so $L = 4$ and $\varepsilon = 1$), and the strip has half-width $\delta = 0.2$. Every point of the graph above the punctured strip lies inside the band, so this $\delta$ works for this $\varepsilon$. The value $f(2) = 5.5$ sits far outside the band, and it does not matter: the definition never looks at $x = c$. As Rodriguez puts it, for a limit "the function doesn't even need to be defined there".

### Limits are unique

The notation $\lim_{x\to c} f(x) = L$ presumes there is only one such $L$. That needs proof, and the proof is where the cluster-point hypothesis earns its place.

> **Theorem 7.2 (uniqueness of limits; Lecture 13, Theorem 6)**
>
> Let $c$ be a cluster point of $S \subset \mathbb{R}$ and let $f : S \to \mathbb{R}$. If $f(x) \to L_1$ and $f(x) \to L_2$ as $x \to c$, then $L_1 = L_2$.

**Proof.** We show that $\lvert L_1 - L_2 \rvert < \varepsilon$ for every $\varepsilon > 0$; a nonnegative number smaller than every positive number is 0, so this gives $L_1 = L_2$. (Rodriguez calls this "giving ourselves a little room": instead of proving an equality directly, prove an inequality with a small parameter that the definitions can feed.)

Let $\varepsilon > 0$. Because $f(x) \to L_1$, applying the definition with tolerance $\varepsilon/2$ gives $\delta_1 > 0$ such that $x \in S$ and $0 < \lvert x - c \rvert < \delta_1$ imply $\lvert f(x) - L_1 \rvert < \varepsilon/2$. Likewise there is $\delta_2 > 0$ such that $x \in S$ and $0 < \lvert x - c \rvert < \delta_2$ imply $\lvert f(x) - L_2 \rvert < \varepsilon/2$. Let $\delta = \min\{\delta_1, \delta_2\} > 0$.

*Now we use that $c$ is a cluster point:* there exists $x_0 \in S$ with $0 < \lvert x_0 - c \rvert < \delta$. Since $\delta \le \delta_1$ and $\delta \le \delta_2$, both inequalities hold at $x_0$. Adding and subtracting $f(x_0)$ and using the triangle inequality (Theorem 3.13),

$$
\lvert L_1 - L_2 \rvert = \lvert (L_1 - f(x_0)) + (f(x_0) - L_2) \rvert \le \lvert L_1 - f(x_0) \rvert + \lvert f(x_0) - L_2 \rvert < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon . \qquad \blacksquare
$$

Where exactly was the cluster point needed? Only in the existence of $x_0$. Without it the proof collapses, and so does the theorem. Rodriguez points this out in Lecture 13: if $c$ were not required to be a cluster point, the definition "would then be vacuous", and a function could converge to whatever you want. For instance, take $S = \mathbb{Z}$, any $f : \mathbb{Z} \to \mathbb{R}$ and $c = 2.5$. With $\delta = \tfrac14$ there are *no* $x \in S$ with $0 < \lvert x - 2.5 \rvert < \tfrac14$, so the implication "if $x \in S$ and $0 < \lvert x - c \rvert < \delta$ then $\lvert f(x) - L\rvert < \varepsilon$" is true for every $L$, because its hypothesis is never satisfied. Every real number would be "the limit". Requiring $c$ to be a cluster point rules out this nonsense; Exercise 7.7 asks you to work through it.

## 7.4 Proving limits from the definition

A proof that $\lim_{x\to c} f(x) = L$ has a fixed shape: "Let $\varepsilon > 0$. Choose $\delta = \ldots$. Then if $x \in S$ and $0 < \lvert x - c\rvert < \delta$, we have $\lvert f(x) - L \rvert \le \cdots < \varepsilon$." The hard part is finding the $\delta$, and that is done *before* the proof, in scratch work. Rodriguez's advice in Lecture 13: start from $\lvert f(x) - L\rvert$, estimate it from above by something involving $\lvert x - c\rvert$, the one quantity you control, and read off how small $\delta$ must be. "We don't solve this inequality. We want to find how to choose delta based on estimating this thing and trying to make it less than epsilon." The final proof is then, in his words, "a rehashing of the best parts of your computation".

### Linear functions

> **Theorem 7.3 (Lecture 13, Example 7)**
>
> Let $a, b \in \mathbb{R}$ and $f(x) = ax + b$ on $S = \mathbb{R}$. For every $c \in \mathbb{R}$, $\displaystyle\lim_{x\to c} f(x) = ac + b$.

*Scratch work.* $\lvert f(x) - (ac + b)\rvert = \lvert ax - ac \rvert = \lvert a \rvert\,\lvert x - c\rvert$. If $\lvert x - c\rvert < \delta$ this is less than $\lvert a\rvert\delta$, which is at most $\varepsilon$ if $\delta = \varepsilon/\lvert a\rvert$. In the recorded lecture Rodriguez chose exactly this $\delta$. But it divides by zero when $a = 0$. The lecture notes, and Rodriguez when he returned to the example in Lecture 14, use $\delta = \varepsilon/(1 + \lvert a \rvert)$ instead, which he calls "a smidgen of sophistication": the extra 1 makes the denominator positive in every case.

**Proof.** Let $\varepsilon > 0$ and choose $\delta = \dfrac{\varepsilon}{1 + \lvert a\rvert} > 0$. If $x \in \mathbb{R}$ and $0 < \lvert x - c\rvert < \delta$, then

$$
\lvert f(x) - (ac + b) \rvert = \lvert a \rvert\, \lvert x - c \rvert \le \lvert a \rvert\,\delta = \frac{\lvert a \rvert}{1 + \lvert a \rvert}\,\varepsilon < \varepsilon ,
$$

because a nonnegative number divided by one more than itself is less than 1. (The middle step is "$\le$" rather than "$<$" so that the case $a = 0$ is covered too.) $\blacksquare$

Sanity check with $a = 3$, $b = -1$, $c = 2$, $\varepsilon = 0.04$: $\delta = 0.04/4 = 0.01$. At $x = 2.0099$, $f(x) = 5.0297$ and $\lvert f(x) - 5 \rvert = 0.0297 < 0.04$.

### Square roots

> **Theorem 7.4 (Lecture 13, Example 8)**
>
> Let $f(x) = \sqrt x$ on $S = [0, \infty)$. For every $c > 0$, $\displaystyle\lim_{x \to c} \sqrt x = \sqrt c$.

*Scratch work.* The difference $\sqrt x - \sqrt c$ does not visibly contain $x - c$, so we make it appear by multiplying and dividing by the conjugate $\sqrt x + \sqrt c$ (which is positive because $c > 0$):

$$
\lvert \sqrt x - \sqrt c \rvert = \frac{\lvert (\sqrt x - \sqrt c)(\sqrt x + \sqrt c) \rvert}{\sqrt x + \sqrt c} = \frac{\lvert x - c \rvert}{\sqrt x + \sqrt c} \le \frac{\lvert x - c \rvert}{\sqrt c} .
$$

The last step makes the denominator smaller by dropping $\sqrt x \ge 0$, which makes the fraction larger. The bound $\lvert x - c\rvert/\sqrt c$ is less than $\varepsilon$ when $\lvert x - c\rvert < \varepsilon\sqrt c$.

**Proof.** Let $\varepsilon > 0$ and choose $\delta = \varepsilon\sqrt c$. If $x \ge 0$ and $0 < \lvert x - c \rvert < \delta$, then by the computation above $\lvert \sqrt x - \sqrt c \rvert \le \lvert x - c \rvert/\sqrt c < \delta/\sqrt c = \varepsilon$. $\blacksquare$

For $c = 0$ the conjugate trick fails (we would divide by $\sqrt x + 0$, which can be tiny). A different $\delta$ works: $\lvert \sqrt x - 0\rvert < \varepsilon$ exactly when $x < \varepsilon^2$, so $\delta = \varepsilon^2$ does the job (Exercise 7.5). Notice how differently $\delta$ depends on $\varepsilon$ in the two cases: linearly for $c > 0$, quadratically for $c = 0$. The square root is very steep near 0, so inputs must be held much closer.

### Squares, and the "first restrict $\delta$" trick

For $f(x) = x^2$ the scratch work gives $\lvert x^2 - c^2\rvert = \lvert x + c\rvert\,\lvert x - c\rvert$. The factor $\lvert x - c\rvert$ is what we control; the factor $\lvert x + c\rvert$ is a nuisance, because it depends on $x$. The standard remedy, used in Lebl's Example 3.1.5, is to *first* insist that $\delta \le 1$. Then $\lvert x - c\rvert < 1$, and the reverse triangle inequality gives $\lvert x\rvert - \lvert c\rvert \le \lvert x - c \rvert < 1$, so

$$
\lvert x + c \rvert \le \lvert x \rvert + \lvert c \rvert < (\lvert c \rvert + 1) + \lvert c \rvert = 2\lvert c\rvert + 1 .
$$

Now $\lvert x^2 - c^2 \rvert < (2\lvert c\rvert + 1)\lvert x - c\rvert$, which is less than $\varepsilon$ when $\lvert x - c\rvert < \varepsilon/(2\lvert c\rvert + 1)$. Both requirements are met by

$$
\delta = \min\Big\{ 1,\ \frac{\varepsilon}{2\lvert c\rvert + 1} \Big\}.
$$

**Proof that $\lim_{x\to c} x^2 = c^2$.** Let $\varepsilon > 0$ and take $\delta$ as displayed. If $0 < \lvert x - c\rvert < \delta$, then $\lvert x - c\rvert < 1$, so $\lvert x + c\rvert < 2\lvert c \rvert + 1$ as shown, and $\lvert x^2 - c^2\rvert < (2\lvert c\rvert + 1)\,\delta \le \varepsilon$. $\blacksquare$

Section 7.5 will give a two-line proof of the same fact using sequences; Lecture 14 opens with it. The $\varepsilon$–$\delta$ proof is still worth knowing, because it produces an explicit $\delta$.

> **Worked example 7.2: an explicit $\delta$ for $x^2$ at $c = 2$**
>
> Take $\varepsilon = 0.01$. The recipe gives $\delta = \min\{1,\ 0.01/5\} = 0.002$.
>
> Test it at the edge of the strip, $x = 2.0019$: $x^2 = 4.00760361$, so $\lvert x^2 - 4\rvert = 0.00760361 < 0.01$. On the other side, $x = 1.9981$ gives $x^2 = 3.99240361$ and $\lvert x^2 - 4 \rvert = 0.00759639 < 0.01$.
>
> The proof's bound: for $\lvert x - 2\rvert < 0.002$ we have $\lvert x + 2 \rvert < 5$ (indeed $\lvert x + 2\rvert < 4.002$), so $\lvert x^2 - 4 \rvert < 5 \times 0.002 = 0.01$.
>
> What is the *largest* $\delta$ that works? We need $3.99 < x^2 < 4.01$ for $x$ near 2, i.e. $\sqrt{3.99} < x < \sqrt{4.01}$, i.e. $1.997498 < x < 2.002498$. The distances to 2 are $2 - \sqrt{3.99} \approx 0.0025016$ and $\sqrt{4.01} - 2 \approx 0.0024984$, so the best $\delta$ is about $0.0024984$. Our $0.002$ is smaller, which is fine: the definition asks for *some* $\delta$, never the best one. Wasting a little room in exchange for a clean formula is standard practice.

### When $f(c)$ is missing or wrong

> **Worked example 7.3: a limit at a point outside the domain**
>
> Let $f(x) = \dfrac{x^2 - 1}{x - 1}$ on $S = \mathbb{R} \setminus \{1\}$. The point $1 \notin S$, but it is a cluster point of $S$ (for example $1 + \frac1n \in S$ converges to 1). We claim $\lim_{x\to 1} f(x) = 2$.
>
> For $x \in S$, $x \ne 1$, so we may cancel: $f(x) = \dfrac{(x - 1)(x + 1)}{x - 1} = x + 1$. Hence $\lvert f(x) - 2\rvert = \lvert x - 1\rvert$.
>
> *Proof.* Let $\varepsilon > 0$ and choose $\delta = \varepsilon$. If $x \in S$ and $0 < \lvert x - 1\rvert < \delta$, then $\lvert f(x) - 2\rvert = \lvert x - 1 \rvert < \varepsilon$.
>
> With $\varepsilon = 0.001$: $x = 1.0009$ gives $f(x) = (1.00180081 - 1)/0.0009 = 2.0009$, within $0.001$ of 2. The cancellation is legal precisely because the limit never uses $x = 1$.

Lecture 13's Example 9 makes the opposite point: a function can be defined at $c$ and still have a limit different from its value.

> **Example 7.4 (Lecture 13, Example 9)** Let $f(x) = 1$ for $x \ne 0$ and $f(0) = 2$. Then $\lim_{x\to 0} f(x) = 1$, although $f(0) = 2$.

**Proof.** Let $\varepsilon > 0$ and choose $\delta = 1$ (any positive number works). If $0 < \lvert x - 0\rvert < 1$, then $x \ne 0$, so $\lvert f(x) - 1 \rvert = \lvert 1 - 1\rvert = 0 < \varepsilon$. $\blacksquare$

Here $\delta$ does not depend on $\varepsilon$ at all, because $f$ is constant near 0 once 0 itself is removed. The value $f(0) = 2$ is simply invisible to the limit. Section 7.8 will name what goes wrong: $f$ is not continuous at 0.

### Try it yourself

The interactive below lets you play the sceptic and the prover. Choose a function and a point, set the tolerance $\varepsilon$ with one slider and the radius $\delta$ with another, and watch whether the graph above the punctured strip stays inside the band. The readout reports the largest value of $\lvert f(x) - L\rvert$ over the punctured strip, and the $\delta$ that the proofs of this section would choose.

<!-- visual:i7-1 -->

Things to try. For $x^2$ at $c = 2$, shrink $\varepsilon$ and see that the formula $\delta = \min\{1, \varepsilon/5\}$ always works, with room to spare. For $\sqrt x$, compare $c = 4$ with $c = 0.01$: the $\delta$ needed for the same $\varepsilon$ is far smaller near 0. For $\sin(1/x)$ at 0, try every candidate $L$ between $-1$ and 1: no matter how small you make $\delta$, the graph escapes any band of half-width $\varepsilon < 1$. That failure is the subject of the next section.

## 7.5 Limits through sequences

### The question

Lecture 13 ends by asking: how do limits of functions relate to limits of sequences? (Lecture 13, Question 10.) The answer is the most useful theorem of the chapter. It says that a function limit is the same thing as a whole family of sequence limits, one for every sequence approaching $c$. Since Chapter 4 built a large toolkit for sequences (the squeeze theorem, the limit laws, limits and inequalities), the theorem lets us reuse all of it.

> **Theorem 7.5 (sequential characterisation of limits; Lecture 13, Theorem 11)**
>
> Let $S \subset \mathbb{R}$, let $c$ be a cluster point of $S$, and let $f : S \to \mathbb{R}$. The following are equivalent:
>
> 1. $\displaystyle\lim_{x\to c} f(x) = L$;
> 2. for every sequence $\{x_n\}$ of elements of $S \setminus \{c\}$ with $x_n \to c$, the sequence $\{f(x_n)\}$ converges to $L$.

(The printed notes write the conclusion of statement 2 as "$f(x_n) = L$"; the intended meaning, as in the lecture, is $f(x_n) \to L$.) Note the condition $x_n \ne c$: it mirrors the $0 < \lvert x - c \rvert$ in the definition. And note that sequences in $S \setminus \{c\}$ converging to $c$ exist, by Theorem 7.1, because $c$ is a cluster point; so statement 2 is never vacuous.

**Proof.** (1 ⟹ 2.) Suppose $\lim_{x \to c} f(x) = L$, and let $\{x_n\}$ be a sequence in $S \setminus \{c\}$ with $x_n \to c$. We must show $f(x_n) \to L$, which is an $\varepsilon$–$M$ statement. Let $\varepsilon > 0$. By the definition of the function limit there is $\delta > 0$ such that $x \in S$ and $0 < \lvert x - c\rvert < \delta$ imply $\lvert f(x) - L\rvert < \varepsilon$. Because $x_n \to c$, applying the definition of sequence convergence with tolerance $\delta$ gives $M \in \mathbb{N}$ with $\lvert x_n - c\rvert < \delta$ for all $n \ge M$. Also $x_n \ne c$, so $0 < \lvert x_n - c \rvert < \delta$ for $n \ge M$, and $x_n \in S$. Therefore $\lvert f(x_n) - L \rvert < \varepsilon$ for all $n \ge M$. So $f(x_n) \to L$.

The picture behind this direction: the definition of the limit maps the punctured strip of radius $\delta$ into the band of radius $\varepsilon$; the sequence eventually enters the strip and never leaves; so its images eventually enter the band and never leave. The $\delta$ of the function limit plays the role of the $\varepsilon$ in the sequence limit.

(2 ⟹ 1.) Suppose statement 2 holds, and suppose for contradiction that statement 1 is false. Negating the definition, as in Chapter 4 (every "for all" becomes "there exists" and vice versa): there is a "bad" tolerance $\varepsilon_0 > 0$ such that for every $\delta > 0$ there is $x \in S$ with

$$
0 < \lvert x - c \rvert < \delta \quad\text{and}\quad \lvert f(x) - L \rvert \ge \varepsilon_0 .
$$

Apply this with $\delta = 1, \tfrac12, \tfrac13, \ldots$: for every $n \in \mathbb{N}$ there is $x_n \in S$ with $0 < \lvert x_n - c \rvert < \tfrac1n$ and $\lvert f(x_n) - L\rvert \ge \varepsilon_0$. The first condition says $x_n \in S \setminus \{c\}$; and since $0 < \lvert x_n - c \rvert < \tfrac1n$ with $\tfrac1n \to 0$, the squeeze theorem (Theorem 4.9, with Theorem 4.10) gives $x_n \to c$. By statement 2, $f(x_n) \to L$, so $\lvert f(x_n) - L\rvert \to 0$. But every term $\lvert f(x_n) - L\rvert$ is at least $\varepsilon_0$, and limits preserve non-strict inequalities (Theorem 4.11), so

$$
0 = \lim_{n\to\infty} \lvert f(x_n) - L \rvert \ge \varepsilon_0 > 0,
$$

a contradiction. Hence statement 1 holds. $\blacksquare$

The construction in the second half, "use $\delta = 1/n$ to manufacture a sequence", is a technique you will meet again and again; Section 7.8 uses it word for word.

### The negated form: how to show a limit does not exist

Two statements are equivalent exactly when their negations are equivalent, and Rodriguez uses this in Lecture 14 to restate Theorem 7.5 as a test for failure:

> **Corollary 7.6 (Lecture 14)**
>
> Let $c$ be a cluster point of $S$ and $f : S \to \mathbb{R}$. Then $f(x)$ does **not** converge to $L$ as $x \to c$ if and only if there is a sequence $\{x_n\}$ in $S \setminus \{c\}$ with $x_n \to c$ such that $\{f(x_n)\}$ does not converge to $L$ (either it diverges, or it converges to something else).

Consequently, the limit fails to exist (for every $L$) if we can find **one** sequence $x_n \to c$ (with $x_n \in S \setminus \{c\}$) for which $\{f(x_n)\}$ diverges, or **two** such sequences along which $\{f(x_n)\}$ converges to different numbers. In the second case no single $L$ can be the limit of both.

### Two examples from Lecture 14

First, a short proof of a limit we did by hand.

> **Example (Lecture 14, Theorem 1).** For every $c \in \mathbb{R}$, $\lim_{x\to c} x^2 = c^2$.

**Proof.** Let $\{x_n\}$ be any sequence in $\mathbb{R} \setminus \{c\}$ with $x_n \to c$. By the limit law for products of convergent sequences (Theorem 4.12), $x_n^2 = x_n \cdot x_n \to c \cdot c = c^2$. By Theorem 7.5, $\lim_{x\to c} x^2 = c^2$. $\blacksquare$

Rodriguez's comment: we could have done this from the definition, "but now with this theorem, we can prove it a little bit quicker and easier, because we essentially did all the hard work when we proved that the product of two convergent sequences is convergent" (Lecture 14).

Next, the most famous badly behaved limit in elementary analysis.

> **Theorem 7.7 (Lecture 14, Theorem 2)**
>
> On $S = \mathbb{R} \setminus \{0\}$:
>
> 1. $\displaystyle\lim_{x\to 0} \sin(1/x)$ does not exist;
> 2. $\displaystyle\lim_{x\to 0} x\sin(1/x) = 0$.

Neither function is defined at 0, and you cannot evaluate the second limit by "plugging in $x = 0$", as Rodriguez warns: that would mean computing $0 \cdot \sin(1/0)$.

**Proof of 2.** Let $\{x_n\}$ be a sequence with $x_n \ne 0$ and $x_n \to 0$. Since $\lvert \sin t \rvert \le 1$ for every real $t$,

$$
0 \le \lvert x_n \sin(1/x_n) - 0 \rvert = \lvert x_n \rvert\,\lvert \sin(1/x_n) \rvert \le \lvert x_n \rvert .
$$

Since $x_n \to 0$, also $\lvert x_n \rvert \to 0$ (Theorem 4.14). By the squeeze theorem $\lvert x_n \sin(1/x_n)\rvert \to 0$, so $x_n \sin(1/x_n) \to 0$ (Theorem 4.10). This holds for every such sequence, so Theorem 7.5 gives $\lim_{x\to 0} x\sin(1/x) = 0$. $\blacksquare$

**Proof of 1.** Sine equals 1 at $\tfrac{\pi}{2}, \tfrac{5\pi}{2}, \tfrac{9\pi}{2}, \ldots$ and $-1$ at $\tfrac{3\pi}{2}, \tfrac{7\pi}{2}, \ldots$, so we want inputs $1/x_n$ running through the odd multiples of $\pi/2$. Let

$$
x_n = \frac{2}{(2n - 1)\pi}, \qquad n \in \mathbb{N}.
$$

Then $x_n \ne 0$, and $0 < x_n \le \frac{2}{n\pi}$ (because $2n - 1 \ge n$), so $x_n \to 0$ by the squeeze theorem. But

$$
\sin\!\Big(\frac{1}{x_n}\Big) = \sin\!\Big(\frac{(2n - 1)\pi}{2}\Big) = (-1)^{n+1},
$$

which is $1, -1, 1, -1, \ldots$ This sequence diverges (Theorem 4.1). By Corollary 7.6, $\sin(1/x)$ does not converge to any $L$ as $x \to 0$. $\blacksquare$

> **Worked example 7.5: three sequences into $\sin(1/x)$**
>
> The sequence of the proof begins $x_1 = 2/\pi \approx 0.63662$, $x_2 = 2/(3\pi) \approx 0.21221$, $x_3 = 2/(5\pi) \approx 0.12732$, $x_4 = 2/(7\pi) \approx 0.09095$, with values $\sin(1/x_n) = 1, -1, 1, -1$.
>
> The sequence $y_n = \dfrac{1}{n\pi}$ also tends to 0, and $\sin(1/y_n) = \sin(n\pi) = 0$ for every $n$: along this sequence the values converge, to 0.
>
> The sequence $z_n = \dfrac{2}{(4n - 3)\pi}$ (that is, $\tfrac{2}{\pi}, \tfrac{2}{5\pi}, \tfrac{2}{9\pi}, \ldots$) tends to 0, and $\sin(1/z_n) = \sin\big(2(n-1)\pi + \tfrac{\pi}{2}\big) = 1$ for every $n$: the values converge, to 1.
>
> Two sequences approaching 0 along which $\sin(1/x)$ tends to different numbers (0 and 1) already prove that the limit does not exist. And the sequence $\{y_n\}$ is a warning, which Lebl also gives: one convergent sequence $\{f(x_n)\}$ proves nothing. Theorem 7.5 demands convergence along *every* sequence.

The figure shows both functions. On the left, $\sin(1/x)$ oscillates between $-1$ and $1$ infinitely often as $x \to 0$, faster and faster; the points of the three sequences are marked. On the right, $x\sin(1/x)$ oscillates just as often but is trapped between the lines $y = \lvert x \rvert$ and $y = -\lvert x \rvert$, which pinch together at the origin. The pinching is the squeeze theorem in a picture.

<!-- visual:f7-2 -->

### Bounded functions always have a convergent sequence of values

Theorem 7.5 also lets us bring the Bolzano–Weierstrass theorem (Theorem 5.6) to bear on functions. Even a wild function like $\sin(1/x)$ has *some* sequence $x_n \to 0$ along which the values converge; Worked example 7.5 found three. Assignment 7 (Problem 5, Lebl's Exercise 3.1.13) shows this is no accident: if $f$ is bounded and $c$ is a cluster point of its domain, there is always a sequence $x_n \in S \setminus \{c\}$, $x_n \to c$, with $\{f(x_n)\}$ convergent. Exercise 7.11 asks for the proof; the idea is to take any sequence approaching $c$ and apply Bolzano–Weierstrass to the bounded sequence of values.

## 7.6 Limit laws for functions

### Inequalities and the squeeze theorem

Lecture 14 announces the payoff: "We can use the 'sequential limit' characterization to prove analogs of previous theorems for limits of sequences." The first is about inequalities.

> **Theorem 7.8 (limits preserve order; Lecture 14, Theorem 3)**
>
> Let $c$ be a cluster point of $S \subset \mathbb{R}$ and $f, g : S \to \mathbb{R}$. Suppose $f(x) \le g(x)$ for all $x \in S$, and both $\lim_{x\to c} f(x)$ and $\lim_{x\to c} g(x)$ exist. Then $\displaystyle\lim_{x\to c} f(x) \le \lim_{x\to c} g(x)$.

**Proof.** Let $L_1$ and $L_2$ be the two limits. By Theorem 7.1 there is a sequence $\{x_n\}$ in $S \setminus \{c\}$ with $x_n \to c$. By Theorem 7.5, $f(x_n) \to L_1$ and $g(x_n) \to L_2$. For every $n$, $f(x_n) \le g(x_n)$, and limits of sequences preserve $\le$ (Theorem 4.11), so $L_1 \le L_2$. $\blacksquare$

Notice the step "there is a sequence": the proof needs at least one sequence to compare along, and the cluster-point hypothesis provides it. Taking $f$ or $g$ constant gives the useful special case (Lebl's Corollary 3.1.10): if $a \le f(x) \le b$ for all $x \in S$ and the limit exists, then $a \le \lim_{x\to c} f(x) \le b$.

A warning carried over from sequences: strict inequalities are *not* preserved. On $S = \mathbb{R}\setminus\{0\}$, $0 < x^2$ for every $x$, but $\lim_{x\to 0} x^2 = 0$, not something positive.

> **Theorem 7.9 (squeeze theorem for functions; Lebl, Corollary 3.1.11)**
>
> Let $c$ be a cluster point of $S$ and $f, g, h : S \to \mathbb{R}$ with $f(x) \le g(x) \le h(x)$ for all $x \in S$. If $\lim_{x\to c} f(x)$ and $\lim_{x\to c} h(x)$ both exist and are equal to $L$, then $\lim_{x\to c} g(x)$ exists and equals $L$.

The difference from Theorem 7.8 is that we are *not* told the middle limit exists; the theorem proves it. Proving Theorem 7.9 was Problem 1 of Assignment 8 (Lebl's Exercise 3.1.3); it is Exercise 7.9, and the proof is two lines once Theorem 7.5 is in hand.

### Arithmetic

> **Theorem 7.10 (algebraic limit laws; Lebl, Corollaries 3.1.12 and 3.1.13)**
>
> Let $c$ be a cluster point of $S$ and $f, g : S \to \mathbb{R}$, with $\lim_{x\to c} f(x) = A$ and $\lim_{x\to c} g(x) = B$. Then
>
> 1. $\lim_{x\to c} \big(f(x) + g(x)\big) = A + B$ and $\lim_{x\to c} \big(f(x) - g(x)\big) = A - B$;
> 2. $\lim_{x\to c} f(x)g(x) = AB$;
> 3. if $B \ne 0$ and $g(x) \ne 0$ for all $x \in S \setminus \{c\}$, then $\lim_{x\to c} \dfrac{f(x)}{g(x)} = \dfrac{A}{B}$;
> 4. $\lim_{x\to c} \lvert f(x) \rvert = \lvert A \rvert$.

**Proof.** All four parts have the same proof, so we write out part 3, the one with an extra hypothesis. Let $\{x_n\}$ be a sequence in $S \setminus \{c\}$ with $x_n \to c$. By Theorem 7.5, $f(x_n) \to A$ and $g(x_n) \to B$. Each $g(x_n) \ne 0$ (because $x_n \in S \setminus \{c\}$) and $B \ne 0$, so the quotient law for sequences (Theorem 4.12) gives $f(x_n)/g(x_n) \to A/B$. This holds for every such sequence, so Theorem 7.5 gives the claim. For parts 1, 2 and 4 replace the quotient law by the sum, difference and product laws and by Theorem 4.14. $\blacksquare$

The hypothesis "$g(x) \ne 0$ on $S\setminus\{c\}$" is only there so that $f/g$ is a function on $S$ minus possibly $c$. If $g$ vanishes somewhere, restrict to the set where it does not. When $B \ne 0$ this costs nothing near $c$: a function with nonzero limit is nonzero near $c$, by Theorem 7.11 below.

> **Worked example 7.6: limits by the laws**
>
> (a) $\displaystyle\lim_{x\to 2} \frac{x^3 - 3x}{x^2 + 1}$. By the product law, $x^3 = x \cdot x \cdot x \to 8$; by the sum and difference laws and Theorem 7.3, $x^3 - 3x \to 8 - 6 = 2$ and $x^2 + 1 \to 5$. The denominator is never 0, and $5 \ne 0$, so the quotient law gives the limit $\dfrac{2}{5}$.
>
> (b) $\displaystyle\lim_{x\to 0} \frac{\sqrt{1 + x} - 1}{x}$ on $S = [-1, \infty) \setminus \{0\}$. The quotient law does not apply directly: the denominator tends to 0. Multiply top and bottom by $\sqrt{1 + x} + 1$ (positive on $S$): for $x \in S$,
>
> $\displaystyle \frac{\sqrt{1+x} - 1}{x} = \frac{(1 + x) - 1}{x\,(\sqrt{1+x} + 1)} = \frac{1}{\sqrt{1 + x} + 1}.$
>
> If $x_n \to 0$ in $S$, then $1 + x_n \to 1$, so $\sqrt{1 + x_n} \to 1$ by the square-root law for sequences (Theorem 4.13), and the quotient law gives $\dfrac{1}{\sqrt{1+x_n} + 1} \to \dfrac{1}{2}$. So the limit is $\tfrac12$. Numerically, at $x = 0.01$ the original expression is $(\sqrt{1.01} - 1)/0.01 \approx 0.498756$, close to $0.5$.

### Local boundedness and sign preservation

A limit controls a function near $c$, not only at the limiting value. Assignment 7, Problem 6, makes two such statements precise.

> **Theorem 7.11 (Assignment 7, Problem 6)**
>
> Let $c$ be a cluster point of $S \subset \mathbb{R}$ and $f : S \to \mathbb{R}$.
>
> 1. (*Local boundedness.*) If $\lim_{x\to c} f(x)$ exists, there are $B \ge 0$ and $\delta > 0$ such that $\lvert f(x) \rvert \le B$ for all $x \in S$ with $0 < \lvert x - c \rvert < \delta$.
> 2. (*Sign preservation.*) If $\lim_{x\to c} f(x) = L > 0$, there is $\delta > 0$ such that $f(x) > 0$ for all $x \in S$ with $0 < \lvert x - c \rvert < \delta$.

**Proof of 2.** The trick is to choose the tolerance cleverly: $\varepsilon = L/2$, which is positive because $L > 0$. The definition gives $\delta > 0$ such that $x \in S$ and $0 < \lvert x - c \rvert < \delta$ imply $\lvert f(x) - L \rvert < L/2$. Unpacking the absolute value, $-L/2 < f(x) - L$, so $f(x) > L - L/2 = L/2 > 0$. $\blacksquare$

The proof gives more than was asked: near $c$, $f$ stays above $L/2$, a positive constant. Choosing $\varepsilon = L/2$ is a picture-driven choice: a band of half-width $L/2$ around the height $L$ lies entirely above the $x$-axis. Part 1 is proved the same way with $\varepsilon = 1$ (Exercise 7.10). Sign preservation is the reason why, in the quotient law, a denominator with nonzero limit is automatically nonzero near $c$ (apply part 2 to $g$ or to $-g$).

## 7.7 One-sided limits

### Approaching from one side

Some functions behave differently on the two sides of a point. The step function in Lecture 14, Example 8, is the simplest: $f(x) = 1$ for $x > 0$ and $f(x) = 0$ for $x < 0$, with $f(0)$ undefined. Near 0 from the right the values are all 1; from the left, all 0. The two-sided limit cannot exist (the sequences $\tfrac1n$ and $-\tfrac1n$ give 1 and 0), but each side has its own limit.

> **Definition 7.3 (one-sided limits; Lecture 14, Definitions 4 and 6)**
>
> Let $S \subset \mathbb{R}$ and $f : S \to \mathbb{R}$.
>
> If $c$ is a cluster point of $S \cap (-\infty, c)$, we say $f(x)$ converges to $L$ **as $x \to c^-$** (from the left) if for every $\varepsilon > 0$ there is $\delta > 0$ such that $x \in S$ and $c - \delta < x < c$ imply $\lvert f(x) - L \rvert < \varepsilon$. We write $L = \lim_{x \to c^-} f(x)$.
>
> If $c$ is a cluster point of $S \cap (c, \infty)$, we say $f(x)$ converges to $L$ **as $x \to c^+$** (from the right) if for every $\varepsilon > 0$ there is $\delta > 0$ such that $x \in S$ and $c < x < c + \delta$ imply $\lvert f(x) - L \rvert < \varepsilon$. We write $L = \lim_{x\to c^+} f(x)$.

The only change from Definition 7.2 is that the punctured strip $0 < \lvert x - c\rvert < \delta$, which is the union of $(c - \delta, c)$ and $(c, c + \delta)$, is replaced by one of its two halves. The cluster-point hypotheses ensure that the relevant half actually contains points of $S$. For the step function, $\lim_{x\to 0^-} f(x) = 0$ and $\lim_{x\to 0^+} f(x) = 1$, with $\delta = 1$ working for every $\varepsilon$, "even though $f(0)$ is undefined", as the notes remark.

> **Theorem 7.12 (Lecture 14, Theorem 9; Lebl, Proposition 3.1.17)**
>
> Let $c$ be a cluster point of both $S \cap (-\infty, c)$ and $S \cap (c, \infty)$, and let $f : S \to \mathbb{R}$. Then $c$ is a cluster point of $S$, and
>
> $\displaystyle \lim_{x\to c} f(x) = L \iff \lim_{x\to c^-} f(x) = \lim_{x\to c^+} f(x) = L .$

**Proof.** *Cluster point.* For $\delta > 0$, the interval $(c - \delta, c + \delta)$ contains a point of $S \cap (-\infty, c)$, which is in $S$ and different from $c$. So $c$ is a cluster point of $S$.

($\Rightarrow$) Let $\varepsilon > 0$ and take the $\delta$ of the two-sided limit. If $x \in S$ and $c - \delta < x < c$, then $0 < \lvert x - c \rvert < \delta$, so $\lvert f(x) - L\rvert < \varepsilon$. That is the left-hand limit; the right-hand one is the same.

($\Leftarrow$) Let $\varepsilon > 0$. The left-hand limit gives $\delta_1 > 0$ with $\lvert f(x) - L \rvert < \varepsilon$ whenever $x \in S$ and $c - \delta_1 < x < c$; the right-hand limit gives $\delta_2 > 0$ with the same conclusion whenever $x \in S$ and $c < x < c + \delta_2$. Let $\delta = \min\{\delta_1, \delta_2\}$. If $x \in S$ and $0 < \lvert x - c \rvert < \delta$, then either $c - \delta < x < c$, so $c - \delta_1 < x < c$; or $c < x < c + \delta$, so $c < x < c + \delta_2$. In both cases $\lvert f(x) - L \rvert < \varepsilon$. $\blacksquare$

This is the proof Rodriguez draws at the end of Lecture 14: a point within $\delta$ of $c$ is on one side or the other, and on each side the smaller radius sits inside the radius that works for that side.

> **Worked example 7.7: the floor function at an integer**
>
> Let $f(x) = \lfloor x \rfloor$, the greatest integer not exceeding $x$, and $c = 2$. For $1 \le x < 2$, $f(x) = 1$; for $2 \le x < 3$, $f(x) = 2$.
>
> *Left limit.* Let $\varepsilon > 0$ and $\delta = 1$. If $1 < x < 2$, then $\lvert f(x) - 1 \rvert = 0 < \varepsilon$. So $\lim_{x\to 2^-} \lfloor x \rfloor = 1$.
>
> *Right limit.* With $\delta = 1$ again, $2 < x < 3$ gives $\lvert f(x) - 2\rvert = 0 < \varepsilon$. So $\lim_{x\to 2^+} \lfloor x \rfloor = 2$.
>
> The one-sided limits differ, so by Theorem 7.12 the two-sided limit $\lim_{x\to 2}\lfloor x\rfloor$ does not exist. At a non-integer such as $c = 2.5$, both one-sided limits equal 2 (use $\delta = 0.5$), so $\lim_{x\to 2.5} \lfloor x \rfloor = 2 = \lfloor 2.5 \rfloor$.

The figure collects the three ways a function can misbehave at a point that this chapter has met so far: a limit that exists but differs from the value (Example 7.4), a jump between two different one-sided limits (the step and floor functions), and an oscillation with no one-sided limits at all ($\sin(1/x)$, shown in Figure f7-2).

<!-- visual:f7-3 -->

## 7.8 Continuity

### Near versus at

"Limits of functions don't care about what the function is doing at the point. It cares about what the function is doing near the point", Rodriguez repeats in Lecture 14. Continuity is the condition that connects the two: a function is continuous at $c$ when its behaviour near $c$ agrees with its value at $c$.

> **Definition 7.4 (continuity; Lecture 14, Definition 10)**
>
> Let $S \subset \mathbb{R}$, $c \in S$ and $f : S \to \mathbb{R}$. We say $f$ is **continuous at $c$** if for every $\varepsilon > 0$ there exists $\delta > 0$ such that
>
> $\displaystyle \text{if } x \in S \text{ and } \lvert x - c \rvert < \delta, \text{ then } \lvert f(x) - f(c) \rvert < \varepsilon .$
>
> For $U \subset S$, $f$ is **continuous on $U$** if it is continuous at every point of $U$. If $f$ is continuous at every point of its domain, we say simply that $f$ is **continuous**.

Compare with Definition 7.2. Three things changed. First, $c$ must now belong to $S$, since we use $f(c)$. Second, $L$ has been replaced by $f(c)$. Third, the condition $0 < \lvert x - c\rvert$ has disappeared, so $x = c$ is allowed, but that costs nothing because $\lvert f(c) - f(c) \rvert = 0 < \varepsilon$. On the other hand, $c$ is **not** required to be a cluster point. That small difference has a curious consequence, which is part 1 of the next theorem.

The schoolbook intuition, "a function is continuous if you can draw its graph without lifting the pencil", is useful for simple functions on intervals, and Rodriguez uses it for orientation in Lecture 14, with a warning that he had "better not see" it on an exam answer about continuity. Lebl adds that the precise definition took Bolzano, Cauchy and finally Weierstrass to get right, and reached its final form only in the late 1800s. The pencil picture fails badly for functions on sets like $\mathbb{Z}$ (Theorem 7.13 makes every function on $\mathbb{Z}$ continuous, though no graph on $\mathbb{Z}$ can be drawn without lifting the pencil) and for functions like Dirichlet's in Section 7.12.

Note also, with Lebl, that $\delta$ may depend on $c$ as well as on $\varepsilon$: continuity on a set is a separate promise at each point, with its own $\delta$. (Chapter 8's *uniform* continuity will demand one $\delta$ for all points at once.)

### Three faces of continuity

> **Theorem 7.13 (Lecture 15, Theorem 1; Lebl, Proposition 3.2.2)**
>
> Let $S \subset \mathbb{R}$, $c \in S$ and $f : S \to \mathbb{R}$.
>
> 1. If $c$ is not a cluster point of $S$ (that is, $c$ is an isolated point of $S$), then $f$ is continuous at $c$.
> 2. If $c$ is a cluster point of $S$, then $f$ is continuous at $c$ if and only if $\lim_{x\to c} f(x)$ exists and equals $f(c)$.
> 3. $f$ is continuous at $c$ if and only if for every sequence $\{x_n\}$ of elements of $S$ with $x_n \to c$, the sequence $\{f(x_n)\}$ converges to $f(c)$.

Rodriguez's description of part 1 is that it is a "silly" or "really degenerate" case: "if the only points near $c$ is $c$, then $f(x)$ equals $f(c)$ for $x$ near $c$ because $x$ can only be $c$" (Lecture 15). The interesting points for continuity are the cluster points of the domain, and there continuity is exactly "limit equals value". Part 3 is the analogue of Theorem 7.5 and the workhorse of the rest of the chapter. Note one difference: in part 3 the sequence may hit $c$ (we need not exclude $x_n = c$), matching the absence of "$0 <$" in the definition.

**Proof of 1.** Let $\varepsilon > 0$. Since $c$ is not a cluster point, there is $\delta_0 > 0$ with $(c - \delta_0, c + \delta_0) \cap (S \setminus \{c\}) = \emptyset$; since $c \in S$, this means $(c - \delta_0, c + \delta_0) \cap S = \{c\}$. Choose $\delta = \delta_0$. If $x \in S$ and $\lvert x - c\rvert < \delta$, then $x = c$, so $\lvert f(x) - f(c)\rvert = 0 < \varepsilon$. $\blacksquare$

**Proof of 2.** ($\Leftarrow$) Suppose $\lim_{x\to c} f(x) = f(c)$. Let $\varepsilon > 0$, and let $\delta$ be given by the limit definition with $L = f(c)$. Let $x \in S$ with $\lvert x - c\rvert < \delta$. If $x = c$, then $\lvert f(x) - f(c) \rvert = 0 < \varepsilon$. If $x \ne c$, then $0 < \lvert x - c \rvert < \delta$ and the limit definition gives $\lvert f(x) - f(c)\rvert < \varepsilon$. So $f$ is continuous at $c$.

($\Rightarrow$) Suppose $f$ is continuous at $c$. Let $\varepsilon > 0$ and take the $\delta$ of continuity. If $x \in S$ and $0 < \lvert x - c\rvert < \delta$, then in particular $\lvert x - c \rvert < \delta$, so $\lvert f(x) - f(c) \rvert < \varepsilon$. That is the definition of $\lim_{x\to c} f(x) = f(c)$; it makes sense because $c$ is a cluster point. $\blacksquare$

Rodriguez calls this argument "kind of silly because the definitions are just so close"; the lecture notes leave it as an exercise. Its content is that the only difference between the two definitions, whether $x = c$ is allowed, is harmless.

**Proof of 3.** ($\Rightarrow$) Suppose $f$ is continuous at $c$, and let $x_n \in S$ with $x_n \to c$. Let $\varepsilon > 0$. Continuity gives $\delta > 0$ such that $x \in S$ and $\lvert x - c\rvert < \delta$ imply $\lvert f(x) - f(c)\rvert < \varepsilon$. Convergence of $\{x_n\}$ gives $M$ with $\lvert x_n - c \rvert < \delta$ for $n \ge M$. Then $\lvert f(x_n) - f(c) \rvert < \varepsilon$ for $n \ge M$, so $f(x_n) \to f(c)$.

($\Leftarrow$) Suppose every sequence in $S$ converging to $c$ has $f(x_n) \to f(c)$, and suppose for contradiction that $f$ is not continuous at $c$. Then there is $\varepsilon_0 > 0$ such that for every $\delta > 0$ some $x \in S$ has $\lvert x - c \rvert < \delta$ and $\lvert f(x) - f(c) \rvert \ge \varepsilon_0$. Taking $\delta = \tfrac1n$ yields $x_n \in S$ with $\lvert x_n - c \rvert < \tfrac1n$ and $\lvert f(x_n) - f(c) \rvert \ge \varepsilon_0$ for every $n$. By the squeeze theorem $x_n \to c$, so by hypothesis $f(x_n) \to f(c)$, and then $0 = \lim \lvert f(x_n) - f(c) \rvert \ge \varepsilon_0$, a contradiction. $\blacksquare$

### First examples

> **Example (Lecture 14, Example 11).** Every affine function $f(x) = ax + b$ is continuous on $\mathbb{R}$.

At each $c$, the proof of Theorem 7.3 works verbatim with "$0 < \lvert x - c \rvert < \delta$" replaced by "$\lvert x - c \rvert < \delta$": with $\delta = \varepsilon/(1 + \lvert a \rvert)$, $\lvert f(x) - f(c) \rvert = \lvert a \rvert\,\lvert x - c \rvert \le \lvert a\rvert\delta < \varepsilon$. Equivalently, by Theorem 7.13(2), $f$ is continuous at $c$ because its limit there, $ac + b$, equals $f(c)$.

More generally, every limit computed in Sections 7.4 to 7.6 at a point $c$ of the domain, with value equal to $f(c)$, is a continuity statement: $x^2$ is continuous on $\mathbb{R}$, and $\sqrt x$ is continuous on $[0, \infty)$ (at $c > 0$ by Theorem 7.4, at 0 by Exercise 7.5).

> **Example (Lebl, Example 3.2.3).** $f(x) = 1/x$ is continuous on $(0, \infty)$.

Fix $c > 0$ and let $x_n \in (0, \infty)$ with $x_n \to c$. By the quotient law for sequences ($x_n \ne 0$ and $c \ne 0$), $1/x_n \to 1/c$. By Theorem 7.13(3), $f$ is continuous at $c$.

> **Example (isolated points).** Every function $f : \mathbb{Z} \to \mathbb{R}$ is continuous (Lebl, Exercise 3.2.12).

Every point of $\mathbb{Z}$ is isolated (Section 7.2, Example 5), so Theorem 7.13(1) applies at every point. For instance, the factorial $n \mapsto n!$, restricted to positive integers, is a continuous function on $\mathbb{N}$, a statement that sounds strange until you remember that continuity on a set is only about inputs *in the set*.

## 7.9 Proving that a function is not continuous

### Negating the definition

"Remember, whenever you get a definition, you should look for examples and then potentially negate it", Rodriguez advises in Lecture 14. The negation follows the usual rule: each "for all" becomes "there exists", each "there exists" becomes "for all", and the final inequality is reversed.

> **Negation (Lecture 14, Negation 13)**
>
> $f : S \to \mathbb{R}$ is **not continuous at $c \in S$** if there exists $\varepsilon_0 > 0$ such that for every $\delta > 0$ there exists $x \in S$ with $\lvert x - c \rvert < \delta$ and $\lvert f(x) - f(c) \rvert \ge \varepsilon_0$.

Rodriguez calls $\varepsilon_0$ a "bad epsilon": a tolerance that no radius can meet. A proof of discontinuity names the bad $\varepsilon_0$, then lets $\delta > 0$ be arbitrary and exhibits a point $x$ within $\delta$ of $c$ whose value misses $f(c)$ by at least $\varepsilon_0$. When $f$ is not continuous at $c$ we also say $f$ is **discontinuous** at $c$, or has a **discontinuity** there.

> **Example (Lecture 14, Example 12).** Let $f(x) = 1$ for $x \ne 0$ and $f(0) = 2$, as in Example 7.4. Then $f$ is not continuous at 0.

**Proof.** The values near 0 are all 1, and $f(0) = 2$ is at distance 1 from them, so choose $\varepsilon_0 = 1$. Let $\delta > 0$, and take $x = \delta/2$. Then $\lvert x - 0 \rvert = \delta/2 < \delta$, and since $x \ne 0$,

$$
\lvert f(x) - f(0) \rvert = \lvert 1 - 2 \rvert = 1 \ge \varepsilon_0 . \qquad\blacksquare
$$

(The printed notes choose $x = 2\delta$, which is not within $\delta$ of 0; the lecture video uses $\delta/2$, which is correct. Any $x$ with $0 < \lvert x \rvert < \delta$ works.)

This is consistent with Theorem 7.13(2): the limit at 0 exists, it is 1 (Example 7.4), and it differs from $f(0) = 2$. Such a discontinuity is called **removable**, because redefining $f(0)$ to be 1 would make the function continuous. The step function of Section 7.7, by contrast, has a **jump** at 0: it is not defined there, and no choice of a value at 0 can make the extended function continuous, since the two one-sided limits differ. (Worked example 7.8 below gives a jump at a point where the function *is* defined.)

### Negating the sequential criterion

Rodriguez notes in Lecture 15 that "the two statements are equivalent if and only if their negations are equivalent", so Theorem 7.13(3) gives a second test.

> **Corollary 7.14 (sequential test for discontinuity; Lebl, Proposition 3.2.9)**
>
> $f : S \to \mathbb{R}$ is discontinuous at $c \in S$ if and only if there is a sequence $\{x_n\}$ in $S$ with $x_n \to c$ such that $\{f(x_n)\}$ does not converge to $f(c)$: either it diverges, or it converges to a different number.

Usually this is the faster route. For the function of Example 12 the single sequence $x_n = 1/n$ does it: $f(x_n) = 1 \to 1 \ne 2 = f(0)$.

> **Worked example 7.8: a jump, both ways**
>
> Let $f(x) = -1$ for $x < 0$ and $f(x) = 1$ for $x \ge 0$ (Lebl, Example 3.2.10). Show that $f$ is discontinuous at 0.
>
> *With sequences.* $x_n = -\frac1n \to 0$ and $f(x_n) = -1$ for all $n$, so $f(x_n) \to -1 \ne 1 = f(0)$.
>
> *With the negation.* Choose $\varepsilon_0 = 1$. Given $\delta > 0$, take $x = -\delta/2$. Then $\lvert x \rvert < \delta$ and $\lvert f(x) - f(0) \rvert = \lvert -1 - 1\rvert = 2 \ge 1$. (Any $\varepsilon_0 \le 2$ would do.)
>
> *A sequence that does not detect the jump.* $x_n = \frac1n \to 0$ gives $f(x_n) = 1 \to 1 = f(0)$. One good sequence proves nothing about continuity; one bad sequence proves discontinuity. And $x_n = \frac{(-1)^n}{n}$ gives $f(x_n) = (-1)^n$, which diverges, another witness of discontinuity.
>
> At every $c \ne 0$, $f$ is continuous: with $\delta = \lvert c \rvert$, the interval $(c - \delta, c + \delta)$ lies on one side of 0, where $f$ is constant, so $\lvert f(x) - f(c) \rvert = 0 < \varepsilon$.

## 7.10 Building continuous functions

### Sums, products, quotients

Proving continuity from the definition each time would be tiring. Lecture 15 proves that the class of continuous functions is closed under the natural operations, so that continuity of complicated functions follows from continuity of a few simple ones. "If you like, that's where we did all the hard work", Rodriguez says of the sequence theorems of Chapter 4; "and now getting some payoff".

> **Theorem 7.15 (algebra of continuous functions; Lecture 15, Theorem 4)**
>
> Let $f, g : S \to \mathbb{R}$ be continuous at $c \in S$. Then
>
> 1. $f + g$ (and $f - g$) is continuous at $c$;
> 2. $fg$ is continuous at $c$;
> 3. if $g(x) \ne 0$ for all $x \in S$, then $f/g$ is continuous at $c$.

**Proof.** (The notes leave these to the reader; Rodriguez proves part 1 in the lecture.) Let $\{x_n\}$ be a sequence in $S$ with $x_n \to c$. By Theorem 7.13(3), $f(x_n) \to f(c)$ and $g(x_n) \to g(c)$. By the sum law for sequences, $(f + g)(x_n) = f(x_n) + g(x_n) \to f(c) + g(c) = (f+g)(c)$; since the sequence was arbitrary, Theorem 7.13(3) shows that $f + g$ is continuous at $c$. Parts 2 and 3 are identical with the product and quotient laws; in part 3 the quotient law applies because every $g(x_n) \ne 0$ and $g(c) \ne 0$. $\blacksquare$

### Composition

There is one operation for functions that has no counterpart for sequences: composition. Rodriguez: "the natural question is, is the composition of two continuous functions continuous? And the answer to that is yes. We have to state this carefully."

> **Theorem 7.16 (composition; Lecture 15, Theorem 5)**
>
> Let $A, B \subset \mathbb{R}$, $g : A \to B$ and $f : B \to \mathbb{R}$. If $g$ is continuous at $c \in A$ and $f$ is continuous at $g(c)$, then $f \circ g : A \to \mathbb{R}$, $(f\circ g)(x) = f(g(x))$, is continuous at $c$.

**Proof.** Let $x_n \in A$ with $x_n \to c$. Since $g$ is continuous at $c$, $g(x_n) \to g(c)$. Now $\{g(x_n)\}$ is a sequence in $B$ converging to the point $g(c) \in B$, and $f$ is continuous there, so $f(g(x_n)) \to f(g(c))$. By Theorem 7.13(3), $f \circ g$ is continuous at $c$. $\blacksquare$

The careful statement matters in two places: $g$ must take values in the domain of $f$, and $f$ must be continuous at the specific point $g(c)$, not merely somewhere. The analogous statement for *limits* (if $g(x) \to d$ as $x \to c$ and $f(y) \to L$ as $y \to d$, then $f(g(x)) \to L$) is false without an extra hypothesis such as $f(d) = L$; Lebl's Exercise 3.1.14 asks for a counterexample, and Exercise 7.1(f) gives one.

### Polynomials and rational functions

> **Theorem 7.17 (polynomials are continuous; Lecture 15, Theorem 3)**
>
> Every polynomial $f(x) = a_d x^d + \cdots + a_1 x + a_0$ is continuous on $\mathbb{R}$.

**First proof (sequences, as in the notes).** Let $c \in \mathbb{R}$ and $x_n \to c$. By the limit laws for sequences applied term by term (Theorem 4.15),

$$
\lim_{n\to\infty} f(x_n) = a_d \Big(\lim_{n\to\infty} x_n\Big)^d + \cdots + a_1 \Big(\lim_{n\to\infty} x_n\Big) + a_0 = a_d c^d + \cdots + a_1 c + a_0 = f(c). \qquad\blacksquare
$$

**Second proof (induction, as in the lecture).** The function $x \mapsto x$ is continuous (affine with $a = 1$, $b = 0$). If $x \mapsto x^m$ is continuous, then $x^{m+1} = x \cdot x^m$ is a product of continuous functions, hence continuous by Theorem 7.15. So every power $x^k$ is continuous, every term $a_k x^k$ is a product of a constant (continuous) and a power, and a polynomial is a finite sum of such terms, continuous by Theorem 7.15 again (one more induction on the number of terms). $\blacksquare$

Combining with the quotient rule: a **rational function** $p(x)/q(x)$, with $p$, $q$ polynomials, is continuous on the set $\{x \mid q(x) \ne 0\}$. For instance, $\dfrac{x^3 - 3x}{x^2 + 1}$ is continuous on all of $\mathbb{R}$, so the limit in Worked example 7.6(a) could have been evaluated simply as the value at 2, namely $\tfrac25$. Once a function is known to be continuous at $c$, its limit at $c$ is just its value. That is the practical meaning of continuity.

> **Worked example 7.9: continuity without an epsilon (Lecture 15, Example 6, and the closing example of the lecture)**
>
> (a) $h(x) = 1/x^2$ is continuous on $(0, \infty)$: $g(x) = x^2$ is continuous and nonzero there, so $1/g$ is continuous by Theorem 7.15(3).
>
> (b) $k(x) = \big(\cos(1/x^2)\big)^2$ is continuous on $(0, \infty)$: $1/x^2$ is continuous by (a), cosine is continuous on $\mathbb{R}$ (Section 7.11), so $\cos(1/x^2)$ is continuous by Theorem 7.16, and squaring is continuous, so the composition is continuous by Theorem 7.16 again.
>
> (c) $m(x) = \dfrac{1}{3 + \sin^4 x}$ is continuous on $\mathbb{R}$. Sine is continuous (Section 7.11) and $t \mapsto t^4$ is a polynomial, so $\sin^4 x$ is continuous by composition; $3 + \sin^4 x$ is continuous by the sum rule; and it is never 0, because $\sin^4 x \ge 0$ makes it at least 3. The quotient rule finishes the argument. In fact $3 \le 3 + \sin^4 x \le 4$, so $\tfrac14 \le m(x) \le \tfrac13$, with $m(0) = \tfrac13$ and $m(\pi/2) = \tfrac14$.
>
> In each case the hypothesis that a denominator is nonzero on the whole domain had to be checked. Dropping it is the most common error in such arguments: $1/(x^2 - 1)$ is continuous on $\mathbb{R}\setminus\{-1, 1\}$, not on $\mathbb{R}$, where it is not even defined.

## 7.11 The continuity of sine and cosine

### What we may use

The lecture notes of Lecture 15 prove that sine and cosine are continuous "from their definitions in terms of the unit circle". Rodriguez recalls the definition: travel a signed distance $x$ along the unit circle, starting at $(1, 0)$ and moving counterclockwise for $x > 0$; you arrive at a point whose first coordinate is called $\cos x$ and whose second is called $\sin x$. He deliberately does not prove the trigonometric facts ("this is trig, not analysis"), and we follow him in taking the following four facts as known.

1. $\sin^2 x + \cos^2 x = 1$, so $\lvert \sin x \rvert \le 1$ and $\lvert \cos x \rvert \le 1$ for all $x$.
2. $\lvert \sin x \rvert \le \lvert x \rvert$ for all $x$.
3. The angle formula $\sin(a + b) = \sin a \cos b + \cos a \sin b$, and the same with $b$ replaced by $-b$: $\sin(a - b) = \sin a \cos b - \cos a \sin b$ (using $\cos(-b) = \cos b$ and $\sin(-b) = -\sin b$).
4. $\cos x = \sin(x + \pi/2)$ for all $x$ (from the angle formula with $b = \pi/2$, $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$).

Fact 2 is the geometric heart, and it deserves a sentence. For $0 < x < \pi/2$, the point $P = (\cos x, \sin x)$ is at height $\sin x$ above the horizontal axis; the straight segment from $P$ down to the axis is shorter than the chord from $P$ to $(1, 0)$, which is shorter than the arc of length $x$ joining them. So $\sin x < x$. For $x \ge \pi/2 > 1$ we have $\lvert \sin x \rvert \le 1 < \lvert x \rvert$, the case $x = 0$ is an equality, and negative $x$ follow from $\sin(-x) = -\sin x$. As Rodriguez remarks, the estimate is only useful for $x$ close to 0, but that is exactly where we will use it.

### The difference formula

From fact 3, subtract the two angle formulas:

$$
\sin(u + v) - \sin(u - v) = 2\cos u \sin v .
$$

Now given any $a, b$, put $u = \frac{a + b}{2}$ and $v = \frac{a - b}{2}$, so that $u + v = a$ and $u - v = b$. This gives the identity used in Lecture 15:

$$
\sin a - \sin b = 2 \sin\!\Big(\frac{a - b}{2}\Big) \cos\!\Big(\frac{a + b}{2}\Big).
$$

Numerical check with $a = 1$, $b = 0.9$: the left side is $\sin 1 - \sin 0.9 \approx 0.841471 - 0.783327 = 0.058144$; the right side is $2 \sin(0.05)\cos(0.95) \approx 2 \times 0.049979 \times 0.581683 \approx 0.058144$.

### The theorem

> **Theorem 7.18 (Lecture 15, Theorem 2)**
>
> The functions $\sin x$ and $\cos x$ are continuous on $\mathbb{R}$. Moreover, for all $x, y \in \mathbb{R}$,
>
> $\displaystyle \lvert \sin x - \sin y \rvert \le \lvert x - y \rvert \quad\text{and}\quad \lvert \cos x - \cos y \rvert \le \lvert x - y \rvert .$

**Proof for sine.** For any $x$ and $c$, the difference formula, then fact 1 for the cosine factor, then fact 2 for the sine factor give

$$
\lvert \sin x - \sin c \rvert = 2\,\Big\lvert \sin\frac{x - c}{2} \Big\rvert\,\Big\lvert \cos \frac{x + c}{2} \Big\rvert \le 2\,\Big\lvert \sin\frac{x - c}{2}\Big\rvert \le 2\,\frac{\lvert x - c\rvert}{2} = \lvert x - c \rvert .
$$

This is the inequality claimed. Continuity now follows at once: let $c \in \mathbb{R}$ and $\varepsilon > 0$, and choose $\delta = \varepsilon$. If $\lvert x - c \rvert < \delta$, then $\lvert \sin x - \sin c \rvert \le \lvert x - c \rvert < \delta = \varepsilon$. $\blacksquare$

Rodriguez emphasises that this is a proof "directly from the epsilon delta definition, which is always good", and the $\delta$ is as simple as it could be: $\delta = \varepsilon$, the same at every point $c$. An inequality of the form $\lvert f(x) - f(y) \rvert \le K \lvert x - y\rvert$ is called a **Lipschitz** condition; sine satisfies it with $K = 1$. Chapter 8 returns to this property, which gives more than continuity.

**Proof for cosine (sequences, as in the lecture).** Let $c \in \mathbb{R}$ and let $x_n \to c$. Then $x_n + \frac{\pi}{2} \to c + \frac{\pi}{2}$ (sum law), and sine is continuous at $c + \frac{\pi}{2}$, so by Theorem 7.13(3) and fact 4,

$$
\cos x_n = \sin\!\Big(x_n + \frac{\pi}{2}\Big) \longrightarrow \sin\!\Big(c + \frac{\pi}{2}\Big) = \cos c .
$$

By Theorem 7.13(3), cosine is continuous at $c$. The inequality for cosine follows from fact 4 and the one for sine: $\lvert \cos x - \cos y \rvert = \lvert \sin(x + \frac{\pi}{2}) - \sin(y + \frac{\pi}{2}) \rvert \le \lvert x - y\rvert$, an argument the course itself uses in Lecture 18. (Exercise 7.15 derives it directly from a cosine difference formula, as Lebl does.) $\blacksquare$

> **Worked example 7.10: the sine inequality with numbers**
>
> Take $c = 1$ and $\varepsilon = 0.5$, so $\delta = 0.5$. At the ends of the interval $(0.5, 1.5)$: $\sin 0.5 \approx 0.479426$ and $\sin 1.5 \approx 0.997495$, while $\sin 1 \approx 0.841471$. The differences are $0.362045$ and $0.156024$, both less than $0.5$, and both less than the bound $\lvert x - c \rvert = 0.5$.
>
> With $x = 1$, $y = 0.9$ (the numerical check above), $\lvert \sin x - \sin y \rvert \approx 0.058144 \le 0.1$. The ratio $0.058144/0.1 \approx 0.58$ is close to $\cos(0.95) \approx 0.58$: the bound $K = 1$ is the worst case, attained in the limit near points where $\lvert \cos \rvert = 1$, such as $x = y = 0$.
>
> A composite: $\sin(1/x)$ is continuous on $(0, \infty)$ by Theorem 7.16 (Lebl, Example 3.2.8), since $1/x$ is continuous there and sine is continuous everywhere. So the bad behaviour of Theorem 7.7 is entirely *at* 0, a point outside the domain; at every point of $(0, \infty)$ the function is perfectly continuous.

The figure makes the inequality visible. Around any point $(c, \sin c)$ of the graph of sine, draw the two lines of slopes $+1$ and $-1$. They form a double cone, and the inequality says that the entire graph lies inside it. A band of half-width $\varepsilon$ around $\sin c$ meets the cone above the interval $(c - \varepsilon, c + \varepsilon)$, which is why $\delta = \varepsilon$ works.

<!-- visual:f7-4 -->

## 7.12 Dirichlet's function: discontinuous everywhere

### The question

The step function of Lecture 14 is continuous everywhere except at 0. At the end of that lecture Rodriguez poses the natural question: if $f : \mathbb{R} \to \mathbb{R}$ is an arbitrary function, must it be continuous at *some* point? (Lecture 15, Question 7.) The answer is no, and the counterexample is attributed to Dirichlet; Rodriguez notes, with a smile, that "naming doesn't necessarily mean anything in math" (Lecture 14).

> **Theorem 7.19 (the Dirichlet function; Lecture 15, Theorem 8; Lebl, Example 3.2.11)**
>
> The function
>
> $\displaystyle D(x) = \begin{cases} 1 & x \in \mathbb{Q}, \\ 0 & x \notin \mathbb{Q} \end{cases}$
>
> is discontinuous at every $c \in \mathbb{R}$.

A remark on conventions: the lecture notes state the theorem with $D = 1$ on $\mathbb{Q}$, while in the recorded lecture Rodriguez writes the function with the values exchanged (1 on the irrationals, 0 on the rationals), and the proof printed in the notes follows the recorded version. The two functions are $D$ and $1 - D$, and $1 - D$ is continuous exactly where $D$ is (Theorem 7.15), so the conclusion is the same. We use the standard convention of Lebl's book, 1 on the rationals.

**Proof.** Let $c \in \mathbb{R}$. We find a sequence $x_n \to c$ with $D(x_n) \not\to D(c)$ and apply Corollary 7.14. There are two cases.

*Case 1: $c \in \mathbb{Q}$, so $D(c) = 1$.* For each $n \in \mathbb{N}$, the density of the irrationals (Theorem 3.10, Assignment 3) gives an irrational $x_n$ with $c < x_n < c + \frac1n$. By the squeeze theorem $x_n \to c$. But $D(x_n) = 0$ for every $n$, so $\lim D(x_n) = 0 \ne 1 = D(c)$.

*Case 2: $c \notin \mathbb{Q}$, so $D(c) = 0$.* For each $n$, the density of the rationals (Theorem 3.3) gives a rational $x_n$ with $c < x_n < c + \frac1n$. Again $x_n \to c$, but $D(x_n) = 1$ for all $n$, so $\lim D(x_n) = 1 \ne 0 = D(c)$.

In both cases $D$ is discontinuous at $c$. $\blacksquare$

The proof uses both density theorems of Chapter 3, one for each case: every interval contains both kinds of number, so near every point $D$ takes both values 0 and 1. In $\varepsilon$–$\delta$ language, $\varepsilon_0 = 1$ is a bad epsilon at every point, because every interval $(c - \delta, c + \delta)$ contains a point where $D$ differs from $D(c)$ by exactly 1.

Rodriguez adds a practical warning: "don't try to plot this using Matlab or Mathematica", because computers cannot represent irrational numbers. Every floating-point number is a fraction with a power of 2 in the denominator, hence rational, so a computer would report the value of $D$ on rationals at every input. A picture of $D$ can only be schematic: two "dusty" horizontal lines at heights 0 and 1, each dense, neither containing an interval.

### A function continuous at exactly one point

Assignment 8, Problem 2, modifies $D$ to get a function that is continuous at one point and nowhere else.

> **Theorem 7.20 (Assignment 8, Problem 2)**
>
> Let $f(x) = 0$ for $x \in \mathbb{Q}$ and $f(x) = 2x$ for $x \notin \mathbb{Q}$. Then $f$ is continuous at $x = 0$ and discontinuous at $x = 1$. More generally, $f$ is discontinuous at every $c \ne 0$.

The idea: the graph lives on two "dusty" lines, $y = 0$ (over the rationals) and $y = 2x$ (over the irrationals). The lines cross only at the origin. Near 0 both lines are close to height 0, so the function is squeezed; anywhere else the two lines are at different heights, and the function jumps between them in every interval.

**Proof of continuity at 0.** Here $f(0) = 0$ because $0 \in \mathbb{Q}$. For every $x$, either $f(x) = 0$ or $f(x) = 2x$, so in both cases

$$
\lvert f(x) - f(0) \rvert = \lvert f(x) \rvert \le 2\lvert x \rvert .
$$

Let $\varepsilon > 0$ and choose $\delta = \varepsilon/2$. If $\lvert x - 0 \rvert < \delta$, then $\lvert f(x) - f(0)\rvert \le 2\lvert x \rvert < 2\delta = \varepsilon$. $\blacksquare$

**Proof of discontinuity at $c \ne 0$.** *If $c$ is rational*, $f(c) = 0$. Choose irrationals $x_n$ with $c < x_n < c + \frac1n$ (Theorem 3.10). Then $x_n \to c$ and $f(x_n) = 2x_n \to 2c \ne 0 = f(c)$, because $c \ne 0$. *If $c$ is irrational*, $f(c) = 2c$. Choose rationals $x_n$ with $c < x_n < c + \frac1n$. Then $x_n \to c$ and $f(x_n) = 0 \to 0 \ne 2c = f(c)$. By Corollary 7.14, $f$ is discontinuous at $c$. $\blacksquare$

At $c = 1$ (rational, $f(1) = 0$), a concrete witness is $x_n = 1 + \frac{\sqrt 2}{n}$, irrational by Lemma 3.9 (a rational plus a nonzero rational multiple of $\sqrt 2$ is irrational). Then $f(x_n) = 2 + \frac{2\sqrt 2}{n} \to 2 \ne 0$. With $n = 100$: $x_{100} \approx 1.0141421$ and $f(x_{100}) \approx 2.0282843$, nowhere near $f(1) = 0$, although $x_{100}$ is within $0.015$ of 1.

The figure draws $D$ and the function of Theorem 7.20 schematically, with the sequences used in the proofs.

<!-- visual:f7-5 -->

The interactive lets you probe these functions with sequences. Choose a function and a point $c$, then a kind of sequence approaching $c$ (through rationals or through irrationals), and watch the values $f(x_n)$ against $f(c)$. Because computers cannot tell rationals from irrationals, the interactive tracks the *type* of each term symbolically rather than inspecting a floating-point number, which is the honest way to follow Rodriguez's warning.

<!-- visual:i7-2 -->

Try $D$ at $c = \tfrac12$ with irrational terms, then at $c = \tfrac{\sqrt 2}{2}$ with rational terms: one bad sequence each time. Then try the function of Theorem 7.20 at $c = 0$: both kinds of sequence give values tending to $0 = f(0)$. Finally, at $c = 1$, the rational sequence happens to give $f(x_n) = 0 = f(1)$, but the irrational one exposes the discontinuity.

*Beyond the course (supplementary, Lebl, Example 3.2.12).* Going further, there is a function on $(0, 1)$ that is continuous at every irrational number and discontinuous at every rational number: Thomae's "popcorn" function, which sends $m/k$ in lowest terms to $1/k$ and irrationals to 0. The reverse is impossible (no function on $\mathbb{R}$ is continuous exactly at the rationals), but proving that needs tools beyond this course.

## 7.13 Continuity and open sets

### A definition without points

So far continuity has been a statement about one point at a time. Assignment 8, Problem 5, rewrites "continuous everywhere" in terms of open sets alone, with no $\varepsilon$, $\delta$ or sequences in sight. Recall from Chapter 3 that $U \subset \mathbb{R}$ is **open** if every $y \in U$ has some $\varepsilon > 0$ with $(y - \varepsilon, y + \varepsilon) \subset U$ (Definition 3.16), and from Chapter 1 that the **preimage** of $U$ under $f$ is $f^{-1}(U) = \{x \in \mathbb{R} \mid f(x) \in U\}$, defined for every function whether or not it has an inverse.

The connection is the "safe operating region" picture of Chapter 3. An open set $U$ is a set of acceptable output values with a margin of safety around each one. Continuity says that small changes of input cause small changes of output. Together: if an input $x$ produces an acceptable output, every input close enough to $x$ also produces an acceptable output. That is exactly the statement that the set of inputs with acceptable outputs, $f^{-1}(U)$, is open.

> **Theorem 7.21 (Assignment 8, Problem 5)**
>
> A function $f : \mathbb{R} \to \mathbb{R}$ is continuous if and only if $f^{-1}(U)$ is open for every open set $U \subset \mathbb{R}$.

**Proof.** ($\Rightarrow$) Suppose $f$ is continuous and $U$ is open. Let $x \in f^{-1}(U)$; we must find an interval around $x$ inside $f^{-1}(U)$. Since $f(x) \in U$ and $U$ is open, there is $\varepsilon > 0$ with $(f(x) - \varepsilon, f(x) + \varepsilon) \subset U$. By continuity at $x$, there is $\delta > 0$ such that $\lvert t - x \rvert < \delta$ implies $\lvert f(t) - f(x) \rvert < \varepsilon$. So if $t \in (x - \delta, x + \delta)$, then $f(t) \in (f(x) - \varepsilon, f(x) + \varepsilon) \subset U$, which means $t \in f^{-1}(U)$. Thus $(x - \delta, x + \delta) \subset f^{-1}(U)$, and $f^{-1}(U)$ is open.

($\Leftarrow$) Suppose every open set has an open preimage. Let $c \in \mathbb{R}$ and $\varepsilon > 0$. The interval $U = (f(c) - \varepsilon, f(c) + \varepsilon)$ is open (Theorem 3.17), so $f^{-1}(U)$ is open. It contains $c$, since $f(c) \in U$. By openness there is $\delta > 0$ with $(c - \delta, c + \delta) \subset f^{-1}(U)$. That is: if $\lvert x - c \rvert < \delta$, then $f(x) \in U$, i.e. $\lvert f(x) - f(c) \rvert < \varepsilon$. So $f$ is continuous at $c$, and $c$ was arbitrary. $\blacksquare$

Notice how the two proofs match the two definitions: the $\varepsilon$ of continuity is the margin of safety of $U$ around $f(x)$, and the $\delta$ of continuity is the margin of safety of $f^{-1}(U)$ around $x$.

> **Worked example 7.11: preimages under $x^2$**
>
> Let $f(x) = x^2$, which is continuous (Theorem 7.17).
>
> (a) $U = (1, 4)$: $f^{-1}(U) = \{x \mid 1 < x^2 < 4\} = (-2, -1) \cup (1, 2)$, a union of two open intervals, hence open, as Theorem 7.21 predicts.
>
> (b) $U = (-1, 4)$: since $x^2 \ge 0 > -1$ always, the condition is just $x^2 < 4$, so $f^{-1}(U) = (-2, 2)$. Open.
>
> (c) $U = (-3, -1)$: no square is negative, so $f^{-1}(U) = \emptyset$, which is open (vacuously).
>
> (d) *Images are a different story.* The open set $(-1, 1)$ has image $f\big((-1, 1)\big) = [0, 1)$, which is not open: no interval around 0 lies inside $[0, 1)$. Theorem 7.21 is about preimages only; continuous functions need not send open sets to open sets.
>
> (e) *A discontinuous function fails the test.* For the step function $s(x) = -1$ ($x < 0$), $s(x) = 1$ ($x \ge 0$) of Worked example 7.8, take the open set $U = (0, 2)$: $s^{-1}(U) = [0, \infty)$, which is not open at 0. The point 0 is exactly where $s$ is discontinuous.

Taking complements gives the closed-set version: $f$ is continuous if and only if the preimage of every closed set is closed (Exercise 7.17), because $f^{-1}(\mathbb{R}\setminus F) = \mathbb{R} \setminus f^{-1}(F)$. Consequences come for free. For example, for continuous $f$ the solution set $\{x \mid f(x) > 0\} = f^{-1}\big((0, \infty)\big)$ is open, which recovers sign preservation (Exercise 7.13), and the zero set $\{x \mid f(x) = 0\} = f^{-1}(\{0\})$ is closed. In later courses the open-set formulation becomes the *definition* of continuity, because it makes sense in any setting where "open set" does, even without distances.

*Beyond the course.* Engineers use this every day. If the reading $T$ of a sensor depends continuously on a physical input $x$, and the safe operating region for $T$ is described by strict inequalities such as $20 < T < 80$, then the set of inputs giving safe readings is open: an input that is safe has a whole margin of nearby inputs that are safe too. That margin is what makes a continuous system tolerant of small disturbances, and Exercise 7.18 computes one.

## 7.14 Exercises

1. **(Concept)** True or false? Give a proof or a counterexample. (a) If $c$ is a cluster point of $S$, then $c \in S$. (b) If $c \in S$ is a cluster point of $S$ and $\lim_{x\to c} f(x)$ exists, then it equals $f(c)$. (c) Every function $f : \mathbb{Z} \to \mathbb{R}$ is continuous. (d) If $\lvert f \rvert$ is continuous at $c$, then $f$ is continuous at $c$. (e) If $f : \mathbb{R}\setminus\{0\} \to \mathbb{R}$ and $f(1/n) \to L$, then $\lim_{x\to 0} f(x) = L$. (f) If $\lim_{x\to c} g(x) = d$ and $\lim_{y\to d} f(y) = L$, then $\lim_{x\to c} f(g(x)) = L$.
2. **(Computation)** Find the set of cluster points of each set, with proof: (a) $A = (0, 1] \cup \{2\}$; (b) $B = \{\frac{n}{n+1} \mid n \in \mathbb{N}\}$; (c) $C = \mathbb{Q} \cap [0, 1]$; (d) $\mathbb{N}$. Which points of $A$ and $B$ are isolated?
3. **(Proof)** (Adapted from Assignment 7, Problem 4.) Prove that every real number is a cluster point of the set $\mathbb{R} \setminus \mathbb{Q}$ of irrational numbers. For $x = 0$ and $\delta = 0.01$, exhibit an explicit irrational number in $(x - \delta, x + \delta)$ other than $x$.
4. **(Computation)** Prove from the definition: (a) $\lim_{x\to -1} (4x + 7) = 3$; (b) $\lim_{x\to 2} (x^2 + x) = 6$, using the "first restrict $\delta \le 1$" trick. For (b) with $\varepsilon = 0.03$, state your $\delta$, test it at $x = 2.0049$, and find the largest $\delta$ that works.
5. **(Computation)** (a) For $\lim_{x\to 4}\sqrt x = 2$, give the $\delta$ of Theorem 7.4 for $\varepsilon = 0.001$ and test it at $x = 4.0019$. (b) Prove $\lim_{x \to 0} \sqrt x = 0$ on $[0, \infty)$ with $\delta = \varepsilon^2$. (c) Show that $\delta = \varepsilon$ does *not* work in (b) when $\varepsilon = 0.01$.
6. **(Computation)** Prove that $\lim_{x\to 2} \frac1x = \frac12$ on $S = (0, \infty)$ with $\delta = \min\{1, 2\varepsilon\}$. Compute $\delta$ for $\varepsilon = 0.01$ and test it at $x = 1.981$.
7. **(Concept and proof)** Let $S = \{0\} \cup [1, 2]$ and $f(x) = x$ on $S$. (a) Show that 0 is not a cluster point of $S$. (b) Show that if we ignored the cluster-point requirement in Definition 7.2, every real number $L$ would satisfy the limit condition at $c = 0$. Which line of the proof of Theorem 7.2 breaks? (c) Show that 1 is a cluster point and that $\lim_{x\to 1} f(x) = 1$. (d) Is $f$ continuous at 0?
8. **(Computation)** (Adapted from Lebl, Exercise 3.1.1.) (a) Prove that $\lim_{x\to 0}\cos(1/x)$ does not exist. (b) Prove that $\lim_{x\to 0} x^2\cos(1/x) = 0$. (c) Prove that $\lim_{x\to 0} \sin(x)\cos(1/x) = 0$.
9. **(Proof)** (Assignment 8, Problem 1; Lebl, Exercise 3.1.3.) Prove the squeeze theorem for functions, Theorem 7.9. Then use it to show $\lim_{x\to 0} x^2 D(x) = 0$, where $D$ is the Dirichlet function, and decide whether $x^2 D(x)$ is continuous at 0 and at 1.
10. **(Proof)** (Assignment 7, Problem 6(a).) Prove part 1 of Theorem 7.11 (local boundedness). Illustrate your proof with $f(x) = 1/x$ on $(0, \infty)$ and $c = \frac12$: find the $\delta$ and $B$ that your proof produces. Is the converse true: does local boundedness near $c$ imply that the limit exists?
11. **(Proof)** (Assignment 7, Problem 5; Lebl, Exercise 3.1.13.) Let $c$ be a cluster point of $S$ and let $f : S \to \mathbb{R}$ be bounded. Prove that there is a sequence $\{x_n\}$ in $S \setminus \{c\}$ with $x_n \to c$ such that $\{f(x_n)\}$ converges.
12. **(Computation)** Let $f(x) = \dfrac{x^2 - 4}{\lvert x - 2 \rvert}$ on $\mathbb{R}\setminus\{2\}$. Find $\lim_{x\to 2^-} f(x)$ and $\lim_{x\to 2^+} f(x)$ from the definition, and decide whether $\lim_{x\to 2} f(x)$ exists.
13. **(Proof)** (Assignment 8, Problem 3; Lebl, Exercise 3.2.11.) Let $f : \mathbb{R} \to \mathbb{R}$ be continuous with $f(c) > 0$. Prove that there is $\alpha > 0$ such that $f(x) > 0$ for all $x \in (c - \alpha, c + \alpha)$: (a) directly from the definition; (b) using Theorem 7.21. (c) For $f = \cos$ and $c = 0$, use Theorem 7.18 to find an explicit $\alpha$.
14. **(Proof)** (Assignment 8, Problem 4; Lebl, Exercise 3.2.14.) Let $f : [-1, 0] \to \mathbb{R}$ and $g : [0, 1] \to \mathbb{R}$ be continuous with $f(0) = g(0)$. Define $h : [-1, 1] \to \mathbb{R}$ by $h(x) = f(x)$ for $x \le 0$ and $h(x) = g(x)$ for $x > 0$. Prove that $h$ is continuous. Show by an example that the conclusion fails if $f(0) \ne g(0)$.
15. **(Proof)** (a) From $\cos(u \pm v) = \cos u\cos v \mp \sin u \sin v$, derive $\cos a - \cos b = -2\sin\frac{a+b}{2}\sin\frac{a-b}{2}$. (b) Deduce $\lvert \cos x - \cos y\rvert \le \lvert x - y \rvert$ and check it for $x = 1$, $y = 1.2$. (c) Prove that $\tan x = \sin x/\cos x$ is continuous on $(-\frac{\pi}{2}, \frac{\pi}{2})$.
16. **(Proof)** Let $g(x) = x$ for $x \in \mathbb{Q}$ and $g(x) = 1 - x$ for $x \notin \mathbb{Q}$. Prove that $g$ is continuous at $\frac12$ and discontinuous at every other point.
17. **(Proof and computation)** (a) Prove that $f : \mathbb{R}\to\mathbb{R}$ is continuous if and only if $f^{-1}(F)$ is closed for every closed set $F$. (b) For $f(x) = x^2 - 2x$, compute $f^{-1}\big((-1, 3)\big)$ and $f^{-1}\big([0, \infty)\big)$ and check that they are open and closed respectively. (c) Show that a continuous function can map a closed set onto a set that is not closed, using $f(x) = \frac{1}{1 + x^2}$ and $F = [0, \infty)$.
18. **(Application)** *Beyond the course.* A machine cuts square tiles of side $s$ cm with target area $100$ cm$^2$, and a tile is acceptable if its area is within $0.5$ cm$^2$ of the target. (a) Using the method of Section 7.4 with $\delta \le 1$, find a tolerance $\delta$ on the side such that $\lvert s - 10 \rvert < \delta$ guarantees an acceptable tile. (b) Find the largest such $\delta$ exactly and numerically. (c) Explain the answer in the language of Theorem 7.21.

### Solutions

> **Solution 7.1**
>
> (a) False. $0$ is a cluster point of $S = \{1/n \mid n \in \mathbb{N}\}$ (Section 7.2, Example 1), but $0 \notin S$.
>
> (b) False. In Example 7.4, $0 \in S = \mathbb{R}$ is a cluster point, $\lim_{x\to 0} f(x) = 1$, but $f(0) = 2$. By Theorem 7.13(2), equality holds exactly when $f$ is continuous at $c$.
>
> (c) True. Every point of $\mathbb{Z}$ is isolated (Section 7.2, Example 5), so Theorem 7.13(1) gives continuity at every point.
>
> (d) False. Let $f = 2D - 1$, where $D$ is the Dirichlet function: $f = 1$ on $\mathbb{Q}$ and $f = -1$ off $\mathbb{Q}$. Then $\lvert f \rvert = 1$ is constant, hence continuous everywhere. But if $f$ were continuous at some $c$, so would be $D = (f + 1)/2$ by Theorem 7.15, contradicting Theorem 7.19. (The converse direction is true: if $f$ is continuous, so is $\lvert f \rvert$, by composition with the continuous function $\lvert \cdot \rvert$, which satisfies $\lvert\, \lvert x\rvert - \lvert c \rvert\, \rvert \le \lvert x - c \rvert$.)
>
> (e) False. Let $f(x) = \sin(\pi/x)$. Then $f(1/n) = \sin(n\pi) = 0 \to 0$. But with $x_n = \frac{2}{4n+1} \to 0$, $f(x_n) = \sin\big(\frac{(4n+1)\pi}{2}\big) = \sin\big(2n\pi + \frac{\pi}{2}\big) = 1 \to 1$. Two sequences give different limits, so the limit does not exist (Corollary 7.6).
>
> (f) False. Let $g(x) = 0$ for all $x$ (so $\lim_{x\to c} g(x) = 0 = d$ for any $c$), and $f(y) = 0$ for $y \ne 0$, $f(0) = 1$, so $\lim_{y\to 0} f(y) = 0 = L$ (as in Example 7.4). But $f(g(x)) = f(0) = 1$ for all $x$, so $\lim_{x\to c} f(g(x)) = 1 \ne 0$. The trouble is that $g(x)$ *equals* $d$, where $f$ has the wrong value. Theorem 7.16 avoids this by assuming $f$ continuous at $d$.

> **Solution 7.2**
>
> (a) The cluster points of $A$ are $[0, 1]$. For $x \in [0, 1]$ and $\delta > 0$, the set $(x - \delta, x + \delta) \cap (0, 1]$ is an interval of positive length, so it contains a point other than $x$. For $x \notin [0, 1]$: if $x > 1$ and $x \ne 2$, let $\delta = \min\{x - 1, \lvert x - 2\rvert\} > 0$; the interval $(x - \delta, x + \delta)$ misses $(0, 1]$ and does not contain 2. If $x = 2$, take $\delta = \frac12$: $(1.5, 2.5)$ contains no point of $A$ other than 2. If $x < 0$, take $\delta = -x$. The point 2 is an isolated point of $A$; no point of $(0, 1]$ is isolated.
>
> (b) The only cluster point of $B$ is 1. The elements $\frac{n}{n+1} = 1 - \frac{1}{n+1}$ are in $B$, differ from 1 and converge to 1, so 1 is a cluster point (Theorem 7.1). If $y \ne 1$, let $\delta = \frac12\lvert y - 1 \rvert$. Only finitely many elements of $B$ are outside $(1 - \delta, 1 + \delta)$, namely those with $\frac{1}{n+1} \ge \delta$, and the elements inside this interval are at distance more than $\delta$ from $y$. Shrinking the radius below the distances from $y$ to the finitely many remaining elements other than $y$ leaves an interval around $y$ with no point of $B$ other than $y$. Every element of $B$ is isolated: around $\frac{n}{n+1}$, the nearest other elements are $\frac{n-1}{n}$ and $\frac{n+1}{n+2}$, at positive distance.
>
> (c) The cluster points of $C$ are $[0, 1]$. If $x \in [0, 1]$ and $\delta > 0$, the set $(x - \delta, x + \delta) \cap [0, 1]$ contains an open interval $(p, q)$ with $p < q$ (for example $(\max\{0, x - \delta\}, \min\{1, x + \delta\})$), and by Corollary 3.4 it contains infinitely many rationals, hence one different from $x$. If $x > 1$, take $\delta = x - 1$; if $x < 0$, take $\delta = -x$. In both cases the interval misses $[0, 1] \supset C$.
>
> (d) $\mathbb{N} \subset \mathbb{Z}$ has no cluster points: an interval that contains no point of $\mathbb{Z}$ other than $x$ contains no point of $\mathbb{N}$ other than $x$ either, so the argument of Section 7.2, Example 5, applies verbatim.

> **Solution 7.3**
>
> Let $x \in \mathbb{R}$ and $\delta > 0$. By the density of the irrationals (Theorem 3.10), applied to the numbers $x < x + \delta$, there is an irrational $y$ with $x < y < x + \delta$. Then $y \in \mathbb{R}\setminus\mathbb{Q}$, $y \ne x$ (since $y > x$) and $y \in (x - \delta, x + \delta)$. So $(x - \delta, x + \delta) \cap \big((\mathbb{R}\setminus\mathbb{Q}) \setminus \{x\}\big) \ne \emptyset$ for every $\delta > 0$, and $x$ is a cluster point. Since $x$ was arbitrary, the set of cluster points of the irrationals is all of $\mathbb{R}$, rational and irrational points alike.
>
> For $x = 0$ and $\delta = 0.01$: $y = \frac{\sqrt 2}{200} \approx 0.0070711$ is irrational (a nonzero rational multiple of $\sqrt 2$, Lemma 3.9), it is not 0, and $0 < y < 0.01$.

> **Solution 7.4**
>
> (a) $\lvert (4x + 7) - 3 \rvert = \lvert 4x + 4 \rvert = 4\lvert x + 1 \rvert$. Let $\varepsilon > 0$ and $\delta = \varepsilon/4$. If $0 < \lvert x + 1 \rvert < \delta$, then $\lvert (4x + 7) - 3\rvert < 4\delta = \varepsilon$. (This is Theorem 7.3 with $a = 4$; the formula $\varepsilon/(1 + \lvert a \rvert) = \varepsilon/5$ also works.)
>
> (b) Scratch work: $x^2 + x - 6 = (x - 2)(x + 3)$, so $\lvert x^2 + x - 6\rvert = \lvert x - 2 \rvert\,\lvert x + 3 \rvert$. If $\lvert x - 2 \rvert < 1$, then $1 < x < 3$, so $4 < x + 3 < 6$ and $\lvert x + 3 \rvert < 6$.
>
> *Proof.* Let $\varepsilon > 0$ and $\delta = \min\{1, \varepsilon/6\}$. If $0 < \lvert x - 2 \rvert < \delta$, then $\lvert x - 2\rvert < 1$, so $\lvert x + 3 \rvert < 6$, and $\lvert x^2 + x - 6 \rvert < 6\delta \le \varepsilon$.
>
> With $\varepsilon = 0.03$: $\delta = \min\{1, 0.005\} = 0.005$. At $x = 2.0049$: $x^2 + x = 4.01962401 + 2.0049 = 6.02452401$, and $\lvert 6.02452401 - 6 \rvert = 0.02452401 < 0.03$.
>
> Largest $\delta$: we need $5.97 < x^2 + x < 6.03$ near 2. Since $x^2 + x$ is increasing for $x > -\frac12$, solve $x^2 + x = 6.03$: $x = \frac{-1 + \sqrt{25.12}}{2} \approx 2.0059928$; and $x^2 + x = 5.97$: $x = \frac{-1 + \sqrt{24.88}}{2} \approx 1.9939928$. The distances to 2 are about $0.0059928$ and $0.0060072$, so the largest $\delta$ is $\frac{-5 + \sqrt{25.12}}{2} \approx 0.0059928$. Our $0.005$ is safely below it.

> **Solution 7.5**
>
> (a) Theorem 7.4 uses $\delta = \varepsilon\sqrt c = 0.001 \times 2 = 0.002$. At $x = 4.0019$: $\sqrt{4.0019} \approx 2.0004749$, so $\lvert \sqrt x - 2 \rvert \approx 0.000475 < 0.001$. The proof's bound gives $\lvert \sqrt x - 2\rvert \le \lvert x - 4\rvert/2 = 0.00095$, consistent.
>
> (b) Let $\varepsilon > 0$ and $\delta = \varepsilon^2$. If $x \ge 0$ and $0 < \lvert x - 0 \rvert < \delta$, then $0 < x < \varepsilon^2$, so, since the square root is increasing on $[0, \infty)$, $0 < \sqrt x < \sqrt{\varepsilon^2} = \varepsilon$, i.e. $\lvert \sqrt x - 0 \rvert < \varepsilon$. (Increasing: if $0 \le u < v$ then $\sqrt u < \sqrt v$, because $\sqrt u \ge \sqrt v$ would give $u \ge v$ on squaring.)
>
> (c) With $\varepsilon = 0.01$ and $\delta = 0.01$, take $x = 0.005$: $0 < x < \delta$, but $\sqrt{0.005} \approx 0.0707 > 0.01$. So $\delta = \varepsilon$ fails; the correct choice is $\delta = \varepsilon^2 = 0.0001$.

> **Solution 7.6**
>
> For $x > 0$: $\big\lvert \frac1x - \frac12 \big\rvert = \frac{\lvert 2 - x \rvert}{2x}$. If $\lvert x - 2 \rvert < 1$ then $x > 1$, so $\frac{1}{2x} < \frac12$ and $\big\lvert \frac1x - \frac12 \big\rvert < \frac{\lvert x - 2\rvert}{2}$.
>
> *Proof.* Let $\varepsilon > 0$ and $\delta = \min\{1, 2\varepsilon\}$. If $x > 0$ and $0 < \lvert x - 2 \rvert < \delta$, then $x > 1$ and $\big\lvert \frac1x - \frac12\big\rvert < \frac{\delta}{2} \le \varepsilon$.
>
> With $\varepsilon = 0.01$: $\delta = \min\{1, 0.02\} = 0.02$. At $x = 1.981$: $\frac{1}{1.981} \approx 0.5047956$ and $\lvert 0.5047956 - 0.5 \rvert \approx 0.0047956 < 0.01$. The bound gives $\lvert x - 2\rvert/2 = 0.0095$, consistent.

> **Solution 7.7**
>
> (a) With $\delta = \frac12$, the interval $(-\frac12, \frac12)$ contains no point of $S$ other than 0 (the rest of $S$ is $[1, 2]$). So 0 is not a cluster point.
>
> (b) Fix any $L$ and any $\varepsilon > 0$, and take $\delta = \frac12$. There is no $x \in S$ with $0 < \lvert x - 0 \rvert < \frac12$, so the implication "if $x \in S$ and $0 < \lvert x \rvert < \delta$ then $\lvert f(x) - L \rvert < \varepsilon$" has a false hypothesis for every $x$ and is therefore true. So every $L$ would qualify. In the proof of Theorem 7.2, the line "since $c$ is a cluster point of $S$, there exists $x_0 \in S$ with $0 < \lvert x_0 - c\rvert < \delta$" fails: there is no $x_0$ through which to compare $L_1$ and $L_2$.
>
> (c) $1 + \frac1n \in (1, 2] \subset S$ for $n \ge 1$, these points differ from 1 and converge to 1, so 1 is a cluster point by Theorem 7.1. For the limit, given $\varepsilon$, $\delta = \varepsilon$ works: $\lvert f(x) - 1 \rvert = \lvert x - 1\rvert < \varepsilon$.
>
> (d) Yes: 0 is an isolated point of $S$, so $f$ is continuous there by Theorem 7.13(1). Continuity at isolated points is automatic, while limits there are not even defined.

> **Solution 7.8**
>
> (a) Let $x_n = \frac{1}{n\pi}$. Then $x_n \ne 0$, $x_n \to 0$, and $\cos(1/x_n) = \cos(n\pi) = (-1)^n$, which diverges (Theorem 4.1). By Corollary 7.6, the limit does not exist.
>
> (b) If $x_n \ne 0$ and $x_n \to 0$, then $0 \le \lvert x_n^2 \cos(1/x_n) \rvert \le x_n^2$ because $\lvert \cos t \rvert \le 1$. Since $x_n^2 \to 0$ (product law), the squeeze theorem gives $x_n^2\cos(1/x_n) \to 0$, and Theorem 7.5 gives the limit 0.
>
> (c) If $x_n \ne 0$ and $x_n \to 0$, then $\lvert \sin(x_n)\cos(1/x_n) \rvert \le \lvert \sin x_n \rvert \le \lvert x_n \rvert$, by $\lvert \cos t\rvert \le 1$ and fact 2 of Section 7.11. Since $\lvert x_n \rvert \to 0$, the squeeze theorem and Theorem 7.5 give the limit 0. (Alternatively: $\sin x_n \to \sin 0 = 0$ by continuity of sine, and a sequence tending to 0 times a bounded sequence tends to 0.)

> **Solution 7.9**
>
> *Proof of Theorem 7.9.* Let $L = \lim_{x\to c} f(x) = \lim_{x\to c} h(x)$, and let $\{x_n\}$ be a sequence in $S \setminus \{c\}$ with $x_n \to c$. By Theorem 7.5, $f(x_n) \to L$ and $h(x_n) \to L$. For every $n$, $f(x_n) \le g(x_n) \le h(x_n)$. By the squeeze theorem for sequences (Theorem 4.9), $\{g(x_n)\}$ converges and $g(x_n) \to L$. Since this holds for every such sequence, Theorem 7.5 (direction 2 ⟹ 1) gives $\lim_{x\to c} g(x) = L$. $\blacksquare$
>
> *Application.* For all $x$, $D(x) \in \{0, 1\}$, so $0 \le x^2 D(x) \le x^2$. Both outer functions tend to 0 as $x \to 0$ (the constant 0, and $x^2$ by Section 7.4). By Theorem 7.9, $\lim_{x\to 0} x^2 D(x) = 0$. Since $0^2 D(0) = 0$, the function $x^2 D(x)$ is continuous at 0 (Theorem 7.13(2)). At 1 it is discontinuous: irrationals $x_n \to 1$ give $x_n^2 D(x_n) = 0 \to 0$, but the value at 1 is $1^2 \cdot D(1) = 1$.

> **Solution 7.10**
>
> *Proof.* Let $L = \lim_{x\to c} f(x)$. Apply the definition with $\varepsilon = 1$: there is $\delta > 0$ such that $x \in S$ and $0 < \lvert x - c \rvert < \delta$ imply $\lvert f(x) - L \rvert < 1$. For such $x$, the triangle inequality gives $\lvert f(x) \rvert = \lvert (f(x) - L) + L \rvert \le \lvert f(x) - L\rvert + \lvert L \rvert < 1 + \lvert L \rvert$. So $B = \lvert L \rvert + 1$ works. $\blacksquare$
>
> *Illustration.* For $f(x) = 1/x$ at $c = \frac12$, $L = 2$. We need $\lvert \frac1x - 2 \rvert < 1$, i.e. $1 < \frac1x < 3$, i.e. $\frac13 < x < 1$. The interval $(\frac13, 1)$ extends $\frac16$ to the left of $\frac12$ and $\frac12$ to the right, so $\delta = \frac16$ works (and is the largest that does). The proof's bound is $B = 2 + 1 = 3$. Check: if $\lvert x - \frac12 \rvert < \frac16$ then $\frac13 < x < \frac23$, so $\frac32 < \frac1x < 3$, and indeed $\lvert f(x) \rvert < 3$.
>
> *Converse.* False. $\sin(1/x)$ satisfies $\lvert \sin(1/x) \rvert \le 1$ on all of $\mathbb{R}\setminus\{0\}$, so it is bounded near 0, but its limit at 0 does not exist (Theorem 7.7).

> **Solution 7.11**
>
> Since $c$ is a cluster point, Theorem 7.1 gives a sequence $\{y_n\}$ in $S \setminus \{c\}$ with $y_n \to c$. Since $f$ is bounded, there is $B$ with $\lvert f(x) \rvert \le B$ for all $x \in S$, so $\{f(y_n)\}$ is a bounded sequence. By the Bolzano–Weierstrass theorem (Theorem 5.6), it has a convergent subsequence $\{f(y_{n_k})\}_{k=1}^{\infty}$. Put $x_k = y_{n_k}$. Then each $x_k \in S\setminus\{c\}$; $x_k \to c$, because a subsequence of a convergent sequence converges to the same limit (Theorem 4.8); and $\{f(x_k)\}$ converges. $\blacksquare$
>
> Example: for $f(x) = \sin(1/x)$ and $c = 0$, starting from $y_n = \frac{2}{(2n-1)\pi}$, where $f(y_n) = (-1)^{n+1}$, the subsequence of odd indices gives $f = 1$ constantly.

> **Solution 7.12**
>
> For $x > 2$, $\lvert x - 2 \rvert = x - 2$ and $f(x) = \frac{(x - 2)(x + 2)}{x - 2} = x + 2$. For $x < 2$, $\lvert x - 2 \rvert = -(x - 2)$ and $f(x) = -(x + 2)$.
>
> *Right limit is 4.* Let $\varepsilon > 0$ and $\delta = \varepsilon$. If $2 < x < 2 + \delta$, then $\lvert f(x) - 4 \rvert = \lvert x + 2 - 4 \rvert = x - 2 < \varepsilon$.
>
> *Left limit is $-4$.* With $\delta = \varepsilon$: if $2 - \delta < x < 2$, then $\lvert f(x) - (-4) \rvert = \lvert -(x + 2) + 4\rvert = \lvert 2 - x \rvert < \varepsilon$.
>
> Since $-4 \ne 4$, Theorem 7.12 shows that $\lim_{x\to 2} f(x)$ does not exist. (2 is a cluster point of both $S \cap (-\infty, 2)$ and $S \cap (2, \infty)$, so the theorem applies.)

> **Solution 7.13**
>
> (a) Let $\varepsilon = f(c)/2 > 0$. Continuity at $c$ gives $\alpha > 0$ such that $\lvert x - c \rvert < \alpha$ implies $\lvert f(x) - f(c)\rvert < f(c)/2$, hence $f(x) > f(c) - f(c)/2 = f(c)/2 > 0$. This is Theorem 7.11(2) with $L = f(c)$, now including the point $c$ itself.
>
> (b) The set $U = (0, \infty)$ is open, so $f^{-1}(U) = \{x \mid f(x) > 0\}$ is open by Theorem 7.21. It contains $c$. By the definition of an open set there is $\alpha > 0$ with $(c - \alpha, c + \alpha) \subset f^{-1}(U)$, which is the claim.
>
> (c) $\cos 0 = 1$, and Theorem 7.18 gives $\lvert \cos x - 1 \rvert \le \lvert x \rvert$. With $\alpha = \frac12$ (the $\delta$ for $\varepsilon = \frac12$), $\lvert x \rvert < \frac12$ implies $\cos x > 1 - \frac12 = \frac12 > 0$. Check: $\cos(0.5) \approx 0.877583 > 0.5$. (The largest valid $\alpha$ is $\frac{\pi}{2} \approx 1.5708$, where cosine first vanishes.)

> **Solution 7.14**
>
> Let $c \in [-1, 1]$. We use Theorem 7.13(3): let $x_n \in [-1, 1]$ with $x_n \to c$; we show $h(x_n) \to h(c)$.
>
> *Case $c < 0$.* Let $\delta = -c > 0$. For $n$ large, $\lvert x_n - c \rvert < \delta$, so $x_n < 0$ and $h(x_n) = f(x_n)$. Since $f$ is continuous at $c$ and $h(c) = f(c)$, $h(x_n) \to h(c)$ (changing finitely many terms does not affect convergence).
>
> *Case $c > 0$.* Symmetrically, for large $n$, $x_n > 0$ and $h(x_n) = g(x_n) \to g(c) = h(c)$.
>
> *Case $c = 0$.* Here $h(0) = f(0) = g(0)$. Let $\varepsilon > 0$. Continuity of $f$ at 0 gives $\delta_1$ with $\lvert f(x) - f(0) \rvert < \varepsilon$ for $x \in [-1, 0]$, $\lvert x \rvert < \delta_1$; continuity of $g$ at 0 gives $\delta_2$ with $\lvert g(x) - g(0)\rvert < \varepsilon$ for $x \in [0, 1]$, $\lvert x \rvert < \delta_2$. Let $\delta = \min\{\delta_1, \delta_2\}$. If $x \in [-1, 1]$ and $\lvert x \rvert < \delta$, then either $x \le 0$ and $\lvert h(x) - h(0) \rvert = \lvert f(x) - f(0)\rvert < \varepsilon$, or $x > 0$ and $\lvert h(x) - h(0)\rvert = \lvert g(x) - g(0)\rvert < \varepsilon$. So $h$ is continuous at 0. This is the same "minimum of two deltas" argument as in Theorem 7.12.
>
> *Counterexample.* $f(x) = 0$ on $[-1, 0]$ and $g(x) = 1$ on $[0, 1]$ are continuous but $f(0) = 0 \ne 1 = g(0)$. Then $h(1/n) = 1 \to 1 \ne 0 = h(0)$, so $h$ is discontinuous at 0.

> **Solution 7.15**
>
> (a) Subtracting $\cos(u - v) = \cos u \cos v + \sin u \sin v$ from $\cos(u + v) = \cos u\cos v - \sin u\sin v$ gives $\cos(u + v) - \cos(u - v) = -2\sin u \sin v$. With $u = \frac{a+b}{2}$, $v = \frac{a-b}{2}$ (so $u + v = a$, $u - v = b$), $\cos a - \cos b = -2\sin\frac{a+b}{2}\sin\frac{a-b}{2}$.
>
> (b) $\lvert \cos x - \cos y \rvert = 2\,\big\lvert \sin\frac{x+y}{2}\big\rvert\,\big\lvert \sin\frac{x-y}{2} \big\rvert \le 2 \cdot 1 \cdot \frac{\lvert x - y \rvert}{2} = \lvert x - y\rvert$, using $\lvert \sin \rvert \le 1$ for the first factor and $\lvert \sin t \rvert \le \lvert t \rvert$ for the second. Check: $\cos 1 \approx 0.540302$, $\cos 1.2 \approx 0.362358$, difference $\approx 0.177945 \le 0.2$.
>
> (c) Sine and cosine are continuous on $(-\frac{\pi}{2}, \frac{\pi}{2})$ (Theorem 7.18, restricted). On this interval $\cos x > 0$: the point $(\cos x, \sin x)$ of the unit circle lies to the right of the vertical axis when the arc length satisfies $\lvert x \rvert < \frac{\pi}{2}$. So $\cos x \ne 0$ on the whole domain, and Theorem 7.15(3) shows that $\tan = \sin/\cos$ is continuous there.

> **Solution 7.16**
>
> *Continuity at $\frac12$.* $g(\frac12) = \frac12$, since $\frac12 \in \mathbb{Q}$. If $x \in \mathbb{Q}$, $\lvert g(x) - \frac12 \rvert = \lvert x - \frac12\rvert$. If $x \notin \mathbb{Q}$, $\lvert g(x) - \frac12\rvert = \lvert 1 - x - \frac12 \rvert = \lvert \frac12 - x\rvert$. So in all cases $\lvert g(x) - g(\frac12) \rvert = \lvert x - \frac12 \rvert$, and $\delta = \varepsilon$ works.
>
> *Discontinuity at $c \ne \frac12$.* Note $c \ne 1 - c$. Choose rationals $q_n$ and irrationals $r_n$ in $(c, c + \frac1n)$ (Theorems 3.3 and 3.10). Both sequences converge to $c$, and $g(q_n) = q_n \to c$ while $g(r_n) = 1 - r_n \to 1 - c$. The two limits differ, so at least one of them differs from $g(c)$, and Corollary 7.14 gives discontinuity at $c$. (Concretely: if $c$ is rational, $g(c) = c$ and the irrational sequence is the bad one; if $c$ is irrational, $g(c) = 1 - c$ and the rational sequence is bad.)

> **Solution 7.17**
>
> (a) For any $A \subset \mathbb{R}$, $f^{-1}(\mathbb{R}\setminus A) = \mathbb{R} \setminus f^{-1}(A)$: $x$ lands outside $A$ exactly when it does not land in $A$. ($\Rightarrow$) If $f$ is continuous and $F$ is closed, then $\mathbb{R}\setminus F$ is open, so $f^{-1}(\mathbb{R}\setminus F) = \mathbb{R} \setminus f^{-1}(F)$ is open by Theorem 7.21, so $f^{-1}(F)$ is closed. ($\Leftarrow$) If preimages of closed sets are closed and $U$ is open, then $\mathbb{R}\setminus U$ is closed, so $f^{-1}(\mathbb{R}\setminus U) = \mathbb{R}\setminus f^{-1}(U)$ is closed, so $f^{-1}(U)$ is open; by Theorem 7.21, $f$ is continuous.
>
> (b) $-1 < x^2 - 2x$ means $(x - 1)^2 > 0$, i.e. $x \ne 1$; and $x^2 - 2x < 3$ means $(x - 3)(x + 1) < 0$, i.e. $-1 < x < 3$. So $f^{-1}\big((-1, 3)\big) = (-1, 1) \cup (1, 3)$, a union of open intervals, open. And $x^2 - 2x \ge 0$ means $x(x - 2) \ge 0$, i.e. $x \le 0$ or $x \ge 2$: $f^{-1}\big([0, \infty)\big) = (-\infty, 0] \cup [2, \infty)$, whose complement $(0, 2)$ is open, so it is closed.
>
> (c) $f$ is continuous (a quotient of polynomials with nonvanishing denominator) and $F = [0, \infty)$ is closed (its complement $(-\infty, 0)$ is open). For $x \ge 0$, $f(x) = \frac{1}{1 + x^2} \in (0, 1]$; every $y \in (0, 1]$ is attained at $x = \sqrt{1/y - 1} \ge 0$. So $f(F) = (0, 1]$, which is not closed: $\frac1n \in (0, 1]$ converges to $0 \notin (0, 1]$ (Theorem 4.16).

> **Solution 7.18**
>
> (a) $\lvert s^2 - 100 \rvert = \lvert s - 10 \rvert\,\lvert s + 10 \rvert$. If $\lvert s - 10 \rvert < 1$ then $9 < s < 11$, so $\lvert s + 10 \rvert < 21$, and $\lvert s^2 - 100\rvert < 21\lvert s - 10 \rvert$. This is less than $0.5$ when $\lvert s - 10 \rvert < \frac{0.5}{21} = \frac{1}{42}$. So $\delta = \min\{1, \frac{1}{42}\} = \frac{1}{42} \approx 0.0238$ cm works.
>
> (b) We need $99.5 < s^2 < 100.5$ with $s > 0$, i.e. $\sqrt{99.5} < s < \sqrt{100.5}$, i.e. $9.9749687 < s < 10.0249688$. The distances to 10 are $10 - \sqrt{99.5} \approx 0.0250313$ and $\sqrt{100.5} - 10 \approx 0.0249688$. The largest $\delta$ is the smaller one, $\sqrt{100.5} - 10 \approx 0.0249688$ cm (about a quarter of a millimetre). The estimate $\frac{1}{42}$ from (a) is about 95% of it.
>
> (c) The set of acceptable areas, $U = (99.5, 100.5)$, is open; the area $A(s) = s^2$ is continuous; so the set of acceptable sides, $A^{-1}(U) \cap (0, \infty) = (\sqrt{99.5}, \sqrt{100.5})$, is open. The margin of safety of this open set around $s = 10$ is the largest tolerance $\delta$ of part (b).

## 7.15 Summary

The limit of a function describes its behaviour *near* a point, ignoring the point itself. It can only be taken at a **cluster point** $c$ of the domain $S$, a point that every interval around it meets in some point of $S$ other than $c$; without that hypothesis limits would not be unique. The definition, $\lim_{x\to c} f(x) = L$, says that for every tolerance $\varepsilon > 0$ there is a radius $\delta > 0$ such that $x \in S$ and $0 < \lvert x - c \rvert < \delta$ force $\lvert f(x) - L \rvert < \varepsilon$. Proofs find $\delta$ in scratch work by bounding $\lvert f(x) - L\rvert$ in terms of $\lvert x - c \rvert$.

The **sequential characterisation** says that $\lim_{x\to c} f(x) = L$ exactly when $f(x_n) \to L$ for *every* sequence $x_n \to c$ with $x_n \in S\setminus\{c\}$. It transfers the squeeze theorem, the order properties and the algebraic laws from sequences to functions, and it gives the standard way to show that a limit does not exist: one sequence along which the values diverge, or two along which they converge to different numbers, as for $\sin(1/x)$ at 0.

A function is **continuous** at $c \in S$ when for every $\varepsilon$ there is $\delta$ with $\lvert x - c\rvert < \delta$ implying $\lvert f(x) - f(c) \rvert < \varepsilon$. At an isolated point every function is continuous; at a cluster point continuity means "limit equals value"; and in all cases it means that $f(x_n) \to f(c)$ for every sequence $x_n \to c$ in $S$. Sums, products, quotients (with nonvanishing denominators) and compositions of continuous functions are continuous, so polynomials, rational functions, sine and cosine, and everything built from them are continuous where defined. Sine and cosine even satisfy $\lvert \sin x - \sin y \rvert \le \lvert x - y\rvert$, so $\delta = \varepsilon$ works everywhere. At the other extreme, Dirichlet's function is discontinuous at every point, because rationals and irrationals are both dense, and small modifications of it are continuous at exactly one point. Finally, continuity on $\mathbb{R}$ is equivalent to a statement with no points in it: preimages of open sets are open.

- Cluster points: $\{1/n\}$ has 0; $(0, 1)$ has $[0, 1]$; $\mathbb{Q}$ and $\mathbb{R}\setminus\mathbb{Q}$ have $\mathbb{R}$; $\{0\}$ and $\mathbb{Z}$ have none.
- $\lim_{x\to c} f(x) = L$: for all $\varepsilon > 0$ there is $\delta > 0$ with $x \in S$, $0 < \lvert x - c\rvert < \delta \Rightarrow \lvert f(x) - L \rvert < \varepsilon$; the value $f(c)$ is irrelevant.
- Limits are unique (this needs $c$ to be a cluster point), preserve $\le$, obey the squeeze theorem and the algebraic laws, and force local boundedness and sign preservation.
- $\lim_{x\to c} f(x) = L$ if and only if $f(x_n) \to L$ along every sequence $x_n \to c$, $x_n \ne c$; two sequences with different limits disprove a limit.
- The two-sided limit exists if and only if both one-sided limits exist and are equal.
- Continuity at $c$: limit condition with $f(c)$ in place of $L$ and $x = c$ allowed; automatic at isolated points; equivalent to $f(x_n) \to f(c)$ along every $x_n \to c$.
- Disprove continuity with a bad $\varepsilon_0$, or with one sequence $x_n \to c$ for which $f(x_n) \not\to f(c)$.
- Continuous functions are closed under $+$, $-$, $\times$, $\div$ (nonzero denominators) and composition; polynomials, sine and cosine are continuous.
- Dirichlet's function is continuous nowhere; $0$ on $\mathbb{Q}$, $2x$ off $\mathbb{Q}$ is continuous only at 0.
- $f : \mathbb{R}\to\mathbb{R}$ is continuous if and only if $f^{-1}(U)$ is open for every open $U$.

Chapter 8 uses continuity on closed bounded intervals to prove the extreme value theorem and the intermediate value theorem, the two results Rodriguez previews at the end of Lecture 15, and then strengthens continuity to uniform continuity.

## Sources

Course: MIT OpenCourseWare, 18.100A Real Analysis, Fall 2020, Casey Rodriguez, [https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/](https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/).

- Lecture 13, "Limits of Functions" (lecture notes and video transcript): Remark 1 (Section 7.1), Definition 2 and the five cluster-point examples with the in-class discussion of $\{1/n\}$, $(0, 1)$ and $\mathbb{Q}$ (Section 7.2), Theorem 3 (Theorem 7.1), Definition 4 and Notation 5 (Definition 7.2), the comparison with sequence limits and the remark that cluster points are needed for uniqueness (Section 7.3), Theorem 6 with proof (Theorem 7.2), Example 7 with the scratch work for choosing $\delta$ (Theorem 7.3), Example 8 (Theorem 7.4), Example 9 (Example 7.4), Question 10 and Theorem 11 (Theorem 7.5).
- Lecture 14, "Limits of Functions in Terms of Sequences and Continuity" (lecture notes and video transcript): Theorem 1 ($\lim x^2$ via sequences), the negated form of the sequential characterisation (Corollary 7.6), Theorem 2 (Theorem 7.7), Theorem 3 (Theorem 7.8), the pointer to Lebl Section 3.1.3 for the remaining limit laws (Section 7.6), Definitions 4 and 6 and Example 8 (Definition 7.3), Theorem 9 and its proof (Theorem 7.12), Definition 10 (Definition 7.4), Example 11 with the "smidgen of sophistication" remark on $\varepsilon/(1 + \lvert a \rvert)$, Negation 13 and Example 12 (Section 7.9), the pencil-and-paper intuition and the closing question that leads to Dirichlet's function.
- Lecture 15, "The Continuity of Sine and Cosine and the Many Discontinuities of Dirichlet's Function" (lecture notes and video transcript): Theorem 1 with proofs of parts 1 to 3 (Theorem 7.13), the negated sequential criterion (Corollary 7.14), Theorem 2 with the unit-circle facts and the difference formula (Theorem 7.18), Theorem 3 and the inductive proof of continuity of powers and polynomials from the lecture (Theorem 7.17), Theorem 4 (Theorem 7.15), Theorem 5 (Theorem 7.16), Example 6 and the closing example $1/(3 + \sin^4 x)$ (Worked example 7.9), Question 7 and Theorem 8 with the remark about plotting on a computer (Theorem 7.19), the preview of the min/max and intermediate value theorems (Section 7.15).
- Lecture 18 lecture notes: the deduction $\lvert \cos x - \cos y \rvert = \lvert \sin(x + \frac{\pi}{2}) - \sin(y + \frac{\pi}{2}) \rvert \le \lvert x - y \rvert$ (Theorem 7.18).
- Assignment 7: Problem 4 (Exercise 7.3), Problem 5, Lebl Exercise 3.1.13 (Exercise 7.11), Problem 6 (Theorem 7.11 and Exercise 7.10). Problems 1 to 3 belong to Chapter 6.
- Assignment 8: Problem 1, Lebl Exercise 3.1.3 (Theorem 7.9, Exercise 7.9), Problem 2 (Theorem 7.20), Problem 3, Lebl Exercise 3.2.11 (Exercise 7.13), Problem 4, Lebl Exercise 3.2.14 (Exercise 7.14), Problem 5 (Theorem 7.21, Exercise 7.17(a)).
- Earlier chapters of this book used here: Corollary 3.2 (Archimedean property), Theorems 3.3 and 3.10 (density of the rationals and irrationals), Lemma 3.9, Theorem 3.13 (triangle inequality), Definition 3.16 and Theorem 3.17 (open sets), Theorems 4.1, 4.8 to 4.16 and 4.20 (sequences), Theorem 5.6 (Bolzano–Weierstrass), and preimages from Chapter 1.

Supplementary (assigned reading): J. Lebl, *Basic Analysis I: Introduction to Real Analysis*, Section 3.1 "Limits of functions": Definition 3.1.3, Proposition 3.1.4, Example 3.1.5 (the "restrict $\delta \le 1$" method for $x^2$), Lemma 3.1.7, Example 3.1.8 and the remark on the sequence $1/(\pi n)$ (Worked example 7.5), Corollaries 3.1.9 to 3.1.13 (Section 7.6), Proposition 3.1.17, Exercises 3.1.1 (adapted as Exercise 7.8) and 3.1.14 (Exercise 7.1(f)); Section 3.2 "Continuous functions": the historical remark on Bolzano, Cauchy and Weierstrass, Proposition 3.2.2, Example 3.2.3, Propositions 3.2.4 to 3.2.7, Examples 3.2.6 and 3.2.8, Proposition 3.2.9, Example 3.2.10 (Worked example 7.8), Example 3.2.11 (Theorem 7.19), Example 3.2.12 (Thomae's function, mentioned beyond the course), Exercise 3.2.12 (Section 7.8).

Author-supplied (beyond the course): the speedometer and $\frac{x^2-1}{x-1}$ openings, the crowd analogy for cluster points, the sceptic-and-prover reading of the definition, all numerical values and worked examples not marked as from the course, Worked example 7.6(b), the floor-function example, the remarks on removable and jump discontinuities, the geometric derivation of $\lvert \sin x \rvert \le \lvert x \rvert$ and of the difference formula, the convention remark on the Dirichlet function, the safe-operating-region and tile-cutting applications, and Exercises 7.1, 7.2, 7.4 to 7.7, 7.12, 7.15, 7.16 and 7.18.
