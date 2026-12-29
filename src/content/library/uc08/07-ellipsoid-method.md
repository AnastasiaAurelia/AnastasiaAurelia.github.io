## 7.1 A localization set that never gets more complicated

Chapter 6 built a whole family of algorithms on one idea. To minimize a convex function you may not be able to see, ask an oracle about one point $x$ at a time. The oracle returns a subgradient $g$, and the subgradient inequality turns that answer into a *cutting-plane*: every minimizer lies in the half-space $\{z \mid g^T(z - x) \le 0\}$ (Theorem 6.1). Keep a record of all the half-spaces you have learned, and the minimizers are trapped in their intersection, the *localization polyhedron*. Ask the next question at a well-chosen center of that polyhedron, and its volume shrinks by a guaranteed factor at every step.

The methods of Chapter 6 pay two prices for this. The EE364b slides on the ellipsoid method name both. First, finding the next query point is serious computation: the center of gravity is intractable, and even the analytic center needs a Newton method whose cost grows like $n^2m$ (with a constant that is not small) when the polyhedron has $m$ inequalities in $\mathbf{R}^n$. Second, the polyhedron grows more complicated as the algorithm runs: every iteration adds an inequality, so $m$ keeps growing unless we prune constraints.

The **ellipsoid method** removes both costs at once. Instead of an exact polyhedron, it keeps an *ellipsoid* that is known to contain a minimizer. After a cut it does not record the cut. It replaces the cut ellipsoid, which is half an ellipsoid, by the *smallest ellipsoid that contains it*. An ellipsoid in $\mathbf{R}^n$ is described by a center (n numbers) and a symmetric matrix ($n(n+1)/2$ numbers), forever. There is an explicit formula for the new ellipsoid, costing $O(n^2)$ arithmetic operations, and the storage is $O(n^2)$. The price is visible in the picture: the new ellipsoid contains points that the cut had already ruled out, so the method throws away information at every step.

The remarkable fact, and the reason the method is famous, is that it is still guaranteed to work, with a bound on the number of iterations that is polynomial in the dimension and in the number of digits of accuracy. The method was developed in the Soviet Union in the 1970s by Shor, Nemirovsky and Yudin. In 1979 Khachiyan used it to prove that linear programs can be solved in polynomial time, a celebrated result in complexity theory. In practice, the slides' summary is honest: "efficient in theory; slow but steady in practice".

The chapter follows the course's sequence. Sections 7.2 and 7.3 develop the geometry of ellipsoids and derive the minimum-volume ellipsoid that covers a half-ellipsoid; this is Exercise 5.4 of the course, done in full. Section 7.4 states the basic algorithm and its stopping criterion. Section 7.5 proves convergence and interprets the iteration bound. Sections 7.6 and 7.7 add deep cuts and inequality constraints, and Section 7.8 reports numerical behaviour and other problems where cuts are available. Section 7.9 turns to a different use of cutting planes, from Pilanci's EE364b lecture on *active learning*: choosing which data points to label so that the set of classifiers consistent with the labels shrinks as fast as possible.

## 7.2 Ellipsoids: center, shape and volume

### The description by a center and a matrix

Write $\mathbf{S}^n_{++}$ for the set of symmetric positive definite $n$ by $n$ matrices. For a center $x \in \mathbf{R}^n$ and a matrix $P \in \mathbf{S}^n_{++}$, the **ellipsoid** with center $x$ and shape matrix $P$ is

$$
\mathcal{E}(x, P) = \{z \in \mathbf{R}^n \mid (z - x)^T P^{-1}(z - x) \le 1\}.
$$

The matrix $P^{-1}$ exists because $P$ is positive definite. When $P = R^2I$ the condition reads $\|z - x\|_2^2 \le R^2$: a ball of radius $R$. A general $P$ stretches the ball by different amounts in different directions, and the directions and amounts are read off from the eigenvalues.

Since $P$ is symmetric, it has an orthonormal basis of eigenvectors $q_1, \ldots, q_n$ with eigenvalues $\lambda_1, \ldots, \lambda_n$, all positive because $P \succ 0$. Walk from the center along one eigenvector, $z = x + tq_i$. Then $P^{-1}q_i = q_i/\lambda_i$, so

$$
(z - x)^T P^{-1}(z - x) = t^2\, q_i^T P^{-1} q_i = \frac{t^2}{\lambda_i},
$$

and $z \in \mathcal{E}$ exactly when $|t| \le \sqrt{\lambda_i}$. The eigenvectors are the **axes** of the ellipsoid and the square roots of the eigenvalues of $P$ are the lengths of the **semi-axes** (half-axes). This is why $P$, not $P^{-1}$, is the convenient matrix: its eigenvalues are squared lengths.

### The ellipsoid as the image of a ball

Every positive definite $P$ has a unique positive definite square root $P^{1/2}$ (same eigenvectors, eigenvalues $\sqrt{\lambda_i}$). Substitute $z = x + P^{1/2}u$. Then $z - x = P^{1/2}u$, and

$$
(z - x)^T P^{-1}(z - x) = u^T P^{1/2}P^{-1}P^{1/2}u = u^Tu .
$$

So $z \in \mathcal{E}(x, P)$ exactly when $\|u\|_2 \le 1$:

$$
\mathcal{E}(x, P) = \{x + P^{1/2}u \mid \|u\|_2 \le 1\}.
$$

The ellipsoid is the image of the unit ball under the affine map $u \mapsto x + P^{1/2}u$. This one observation does most of the work in this chapter, because affine maps are easy to undo, and they change volumes by a known factor.

### Volume

A linear map $u \mapsto Au$ multiplies the volume of every set by $|\det A|$, and a translation does not change volume. Write $\beta_n$ for the volume of the unit ball in $\mathbf{R}^n$ (the notes give $\beta_n = \pi^{n/2}/\Gamma(n/2 + 1)$, so $\beta_2 = \pi$ and $\beta_3 = 4\pi/3$). Since $\det P^{1/2} = \sqrt{\det P}$,

$$
\operatorname{vol}\mathcal{E}(x, P) = \beta_n\sqrt{\det P} = \beta_n\prod_{i=1}^n\sqrt{\lambda_i}.
$$

The volume is the unit-ball volume times the product of the semi-axis lengths, which is exactly what you expect from the familiar area $\pi ab$ of an ellipse with semi-axes $a$ and $b$. The ellipsoid method never needs $\beta_n$: it only compares volumes of two ellipsoids in the same dimension, and then $\beta_n$ cancels.

### How far an ellipsoid reaches in a direction

The algorithm constantly asks one question: given a direction $g \ne 0$, how large can $g^Tz$ be on the ellipsoid?

> **Theorem 7.1 (support function of an ellipsoid)**
>
> For $P \in \mathbf{S}^n_{++}$ and $g \ne 0$,
>
> $\max_{z \in \mathcal{E}(x, P)} g^Tz = g^Tx + \sqrt{g^TPg}$, $\min_{z \in \mathcal{E}(x, P)} g^Tz = g^Tx - \sqrt{g^TPg}$,
>
> and the maximum is attained at $z = x + Pg/\sqrt{g^TPg}$, the minimum at $z = x - Pg/\sqrt{g^TPg}$.

**Proof.** Write $z = x + P^{1/2}u$ with $\|u\|_2 \le 1$. Then $g^T(z - x) = g^TP^{1/2}u = (P^{1/2}g)^Tu$, using that $P^{1/2}$ is symmetric. By the Cauchy–Schwarz inequality, $(P^{1/2}g)^Tu \le \|P^{1/2}g\|_2\|u\|_2 \le \|P^{1/2}g\|_2$, and $\|P^{1/2}g\|_2^2 = g^TP^{1/2}P^{1/2}g = g^TPg$. This number is positive because $P \succ 0$ and $g \ne 0$. Equality holds in both steps when $u = P^{1/2}g/\|P^{1/2}g\|_2$, a unit vector, which gives $z = x + P^{1/2}P^{1/2}g/\sqrt{g^TPg} = x + Pg/\sqrt{g^TPg}$. The minimum follows by applying the result to $-g$. ∎

The quantity $\sqrt{g^TPg}$ appears in every formula below, so it deserves a name in words: it is the *width of the ellipsoid as seen by $g$*, measured in units of $g$. The course normalizes the subgradient by exactly this amount,

$$
\tilde g = \frac{g}{\sqrt{g^TPg}}, \qquad\text{so that}\qquad \tilde g^TP\tilde g = 1,
$$

and Theorem 7.1 says that the vector $P\tilde g$ is the step from the center to the point of the ellipsoid where $g^Tz$ is largest. The slides put it as "$P\tilde g$ is step from $x$ to boundary of $\mathcal{E}$".

> **Worked example 7.1: reading an ellipsoid**
>
> Take $x = (1, 1)$ and $P = \begin{bmatrix} 5 & 2\\ 2 & 2\end{bmatrix}$. The trace is 7 and the determinant is $10 - 4 = 6$, so the eigenvalues solve $\lambda^2 - 7\lambda + 6 = 0$: $\lambda = 6$ and $\lambda = 1$. Eigenvectors: $P(2, 1) = (12, 6) = 6(2, 1)$ and $P(1, -2) = (1, -2)$. So the ellipse has semi-axis $\sqrt6 \approx 2.449$ along $(2, 1)/\sqrt5$ and semi-axis $1$ along $(1, -2)/\sqrt5$, and its area is $\pi\sqrt{\det P} = \pi\sqrt6 \approx 7.695$.
>
> How far does it reach to the right? With $g = (1, 0)$, $g^TPg = P_{11} = 5$, so $z_1$ ranges over $[1 - \sqrt5, 1 + \sqrt5] \approx [-1.236, 3.236]$. The rightmost point is $x + Pg/\sqrt5 = (1, 1) + (5, 2)/\sqrt5 = (1 + \sqrt5, 1 + 2/\sqrt5) \approx (3.236, 1.894)$.
>
> Sanity check that this point is on the boundary. $P^{-1} = \tfrac16\begin{bmatrix} 2 & -2\\ -2 & 5\end{bmatrix}$ and $z - x = (\sqrt5, 2/\sqrt5)$, so $(z - x)^TP^{-1}(z - x) = \tfrac16\big(2\cdot 5 - 4\cdot\sqrt5\cdot\tfrac{2}{\sqrt5} + 5\cdot\tfrac45\big) = \tfrac16(10 - 8 + 4) = 1$.

## 7.3 The smallest ellipsoid around a half-ellipsoid

### The problem

Suppose a minimizer is known to lie in $\mathcal{E} = \mathcal{E}(x, P)$, and the oracle at the center returns $g \ne 0$. A minimizer then lies in the **half-ellipsoid**

$$
\mathcal{E} \cap \{z \mid g^T(z - x) \le 0\},
$$

the part of the ellipsoid on the side of the hyperplane through the center where $g^Tz$ does not increase. The ellipsoid method replaces this half-ellipsoid by the ellipsoid of minimum volume that contains it. We need that ellipsoid explicitly. EE364b Exercise 5.4 derives it in three steps, and we follow them: solve a special case (unit ball, cut along a coordinate), reduce the general case to it by an affine change of coordinates, and compute the volume ratio.

Why minimum *volume*? Because the convergence proof in Section 7.5 measures progress by volume, so we want each new ellipsoid to be as small as possible in that measure. It is not the only reasonable choice (one could minimize the largest semi-axis), but it is the one with a clean formula and a clean guarantee.

### The special case: half of the unit ball

Take $\mathcal{E}$ to be the unit ball centered at the origin ($x = 0$, $P = I$) and $g = -e_1$, where $e_1 = (1, 0, \ldots, 0)$. The cut $g^Tz \le 0$ reads $z_1 \ge 0$, so the set to be covered is the half-ball

$$
S = \{z \mid \|z\|_2 \le 1,\ z_1 \ge 0\}.
$$

Assume $n \ge 2$; for $n = 1$ the half-ball is the interval $[0, 1]$, which is its own smallest covering interval.

$S$ is unchanged by every rotation that fixes the $z_1$-axis. Exercise 5.4 states that the minimum-volume covering ellipsoid has the same symmetry ("it is clear (and not too hard to show)", in the exercise's words). We take that as given, as the exercise does. (Supplementary: it follows from a classical theorem of John and Löwner that the minimum-volume ellipsoid containing a compact set with nonempty interior is *unique*; a rotation fixing the axis maps it to another covering ellipsoid of the same volume, hence to itself.) A symmetric ellipsoid has its center on the axis and has the axis as one of its principal directions, with the other $n - 1$ semi-axes equal. So we look for

$$
\tilde{\mathcal{E}} = \Big\{z \ \Big|\ \frac{(z_1 - c)^2}{a} + \frac{z_2^2 + \cdots + z_n^2}{b} \le 1\Big\}, \qquad \tilde P = \operatorname{diag}(a, b, \ldots, b),\ \ \text{center } ce_1,
$$

with three unknowns $a > 0$, $b > 0$ and $c$. (Exercise 5.4 calls them $\alpha$, $\beta$, $\gamma$; we keep $\alpha$ free for the depth of a cut in Section 7.6.) Its volume is $\beta_n\sqrt{ab^{n-1}}$, so we must

$$
\text{minimize } ab^{n-1} \quad\text{subject to}\quad S \subseteq \tilde{\mathcal{E}}.
$$

### Turning containment into conditions on a, b, c

An ellipsoid is convex, and $S$ is a compact convex set, which is the convex hull of its boundary. So $S \subseteq \tilde{\mathcal{E}}$ holds exactly when the boundary of $S$ lies in $\tilde{\mathcal{E}}$. The boundary has two pieces.

- The flat face: $z_1 = 0$ and $z_2^2 + \cdots + z_n^2 \le 1$. There the quadratic form is $c^2/a + (z_2^2 + \cdots + z_n^2)/b$, largest on the rim $z_2^2 + \cdots + z_n^2 = 1$.
- The curved cap: $z_1 = t \in [0, 1]$ and $z_2^2 + \cdots + z_n^2 = 1 - t^2$. There the quadratic form is $(t - c)^2/a + (1 - t^2)/b$.

The rim is the cap at $t = 0$, so both pieces are covered by one condition:

$$
\varphi(t) = \frac{(t - c)^2}{a} + \frac{1 - t^2}{b} \le 1 \qquad\text{for all } t \in [0, 1].
$$

Two instances of this condition will drive everything: the tip $e_1$ ($t = 1$) and the rim ($t = 0$),

$$
\varphi(1) = \frac{(1 - c)^2}{a} \le 1, \qquad \varphi(0) = \frac{c^2}{a} + \frac1b \le 1 .
$$

> **Theorem 7.2 (minimum-volume ellipsoid covering a half-ball)**
>
> Let $n \ge 2$. Among the ellipsoids of the symmetric form above that contain $S = \{z \mid \|z\|_2 \le 1,\ z_1 \ge 0\}$, the volume is smallest exactly for
>
> $c = \frac{1}{n + 1}$, $a = \frac{n^2}{(n + 1)^2}$, $b = \frac{n^2}{n^2 - 1}$.

**Proof.** *Step 1: the candidate contains $S$.* For these values, $1 - c = n/(n + 1)$, so $(1 - c)^2 = a$ and $\varphi(1) = 1$. Also $c^2/a = 1/n^2$ and $1/b = (n^2 - 1)/n^2$, so $\varphi(0) = 1/n^2 + (n^2 - 1)/n^2 = 1$. Now $\varphi$ is a quadratic polynomial in $t$ with leading coefficient $1/a - 1/b$. Here $a < 1 < b$, so this coefficient is positive and $\varphi$ is a convex function of $t$. A convex function lies below its chord, so on $[0, 1]$ it is at most $\max(\varphi(0), \varphi(1)) = 1$. Hence $S \subseteq \tilde{\mathcal{E}}$: the candidate passes through the tip and through the whole rim, and bulges outward in between.

*Step 2: a lower bound for every covering ellipsoid.* Take any $(a, b, c)$ with $S \subseteq \tilde{\mathcal{E}}$. The two necessary conditions give $a \ge (1 - c)^2$ and $c^2/a + 1/b \le 1$. The second forces $c^2 < a$ (else $1/b \le 0$) and then $b \ge a/(a - c^2)$. Hence

$$
ab^{n-1} \ \ge\ h_c(a) = \frac{a^n}{(a - c^2)^{n-1}} .
$$

If $c \le 0$ then $a \ge (1 - c)^2 \ge 1$ and $b \ge a/(a - c^2) \ge 1$, so $ab^{n-1} \ge 1$. The candidate does better, since its value of $ab^{n-1}$ is $n^{2n}/\big((n + 1)^{n+1}(n - 1)^{n-1}\big)$, and this is less than 1: the function $s \mapsto s\ln s$ is strictly convex, so $\tfrac12\big((n + 1)\ln(n + 1) + (n - 1)\ln(n - 1)\big) > n\ln n$. So we may assume $c > 0$.

For fixed $c > 0$, differentiate $\ln h_c(a) = n\ln a - (n - 1)\ln(a - c^2)$:

$$
\frac{d}{da}\ln h_c(a) = \frac{n}{a} - \frac{n - 1}{a - c^2} = \frac{a - nc^2}{a(a - c^2)} .
$$

So $h_c$ decreases for $a < nc^2$ and increases for $a > nc^2$. Its smallest value over the allowed range $a \ge (1 - c)^2$ is therefore taken at $a = \max\big((1 - c)^2, nc^2\big)$. Let $c_0 = 1/(1 + \sqrt n)$, the value where $(1 - c)^2 = nc^2$.

- If $c > c_0$, then $nc^2 > (1 - c)^2$ and the bound is $h_c(nc^2) = n^nc^{2n}/((n - 1)c^2)^{n-1} = \frac{n^n}{(n - 1)^{n-1}}c^2$, which increases with $c$. So it is larger than its value at $c = c_0$.
- If $0 < c \le c_0$, the bound is $V(c) = h_c((1 - c)^2) = (1 - c)^{2n}/(1 - 2c)^{n-1}$. (Here $c \le c_0 \le \frac12$, and $c < \frac12$ unless $n = 1$, so $1 - 2c > 0$.)

The two expressions agree at $c = c_0$, so every covering ellipsoid has $ab^{n-1} \ge \min_{0 < c \le c_0} V(c)$. Finally,

$$
\frac{d}{dc}\ln V(c) = -\frac{2n}{1 - c} + \frac{2(n - 1)}{1 - 2c} = \frac{2\big((n + 1)c - 1\big)}{(1 - c)(1 - 2c)},
$$

which is negative for $c < 1/(n + 1)$ and positive after, so $V$ is smallest at $c = 1/(n + 1)$. This point satisfies $c \le c_0$ because $n + 1 \ge 1 + \sqrt n$. At $c = 1/(n + 1)$: $a = (1 - c)^2 = n^2/(n + 1)^2$, and $b = a/(a - c^2) = n^2/(n^2 - 1)$. That is the candidate, so the lower bound is attained there and nowhere else. ∎

The proof shows *why* the answer looks as it does. The optimal ellipsoid touches the half-ball at its tip and along its rim. Its center moves from $0$ a distance $\frac{1}{n + 1}$ towards the tip: in the plane, one third of the way. It is squeezed along the cut direction (semi-axis $\sqrt a = \frac{n}{n + 1} < 1$) and stretched in every perpendicular direction (semi-axis $\sqrt b = \frac{n}{\sqrt{n^2 - 1}} > 1$).

> **Worked example 7.2: the half-disk and the half-ball**
>
> For $n = 2$: $c = \tfrac13$, $a = \tfrac49$, $b = \tfrac43$. The covering ellipse is centered at $(\tfrac13, 0)$ with semi-axes $\tfrac23$ (along the cut direction) and $\tfrac{2}{\sqrt3} \approx 1.1547$. Check the tip $(1, 0)$: $(1 - \tfrac13)^2/\tfrac49 = 1$. Check the rim point $(0, 1)$: $\tfrac{1/9}{4/9} + \tfrac{1}{4/3} = \tfrac14 + \tfrac34 = 1$. Check a point in between, $(0.6, 0.8)$: $\tfrac{(0.6 - 1/3)^2}{4/9} + \tfrac{0.64}{4/3} = 0.16 + 0.48 = 0.64 \le 1$, strictly inside, as the convexity argument predicts. The area ratio is $\sqrt{ab} = \sqrt{16/27} = \tfrac{4}{3\sqrt3} \approx 0.7698$.
>
> For $n = 3$: $c = \tfrac14$, $a = \tfrac{9}{16}$, $b = \tfrac98$, and the volume ratio is $\sqrt{ab^2} = \tfrac34\cdot\tfrac98 = \tfrac{27}{32} = 0.84375$. The half-ball itself has half the volume of the ball; the covering ellipsoid has about 77% (plane) or 84% (space) of it.

### The general case by a change of coordinates

Now let $\mathcal{E} = \mathcal{E}(x, P)$ be any ellipsoid and $g \ne 0$ any cut direction. Exercise 5.4(b) asks us to reduce this to the special case with an affine map. Use two maps in turn.

*First, make the ellipsoid a ball.* Put $z = x + P^{1/2}u$. Section 7.2 showed that $z \in \mathcal{E}$ exactly when $\|u\|_2 \le 1$. The cut becomes $g^T(z - x) = (P^{1/2}g)^Tu \le 0$. Let

$$
w = \frac{P^{1/2}g}{\|P^{1/2}g\|_2} = \frac{P^{1/2}g}{\sqrt{g^TPg}},
$$

a unit vector. The half-ellipsoid in $z$ corresponds to the half-ball $\{u \mid \|u\|_2 \le 1,\ w^Tu \le 0\}$.

*Second, rotate $-w$ onto $e_1$.* Choose an orthogonal matrix $Q$ with $Qw = -e_1$ (for example a Householder reflection), and put $v = Qu$. Orthogonal maps preserve lengths, so $\|v\|_2 = \|u\|_2$. From $Qw = -e_1$ we get $w = -Q^Te_1$, and with $u = Q^Tv$ this gives $w^Tu = -e_1^TQQ^Tv = -e_1^Tv = -v_1$, using $QQ^T = I$. So the half-ball in $u$ corresponds to $S = \{\|v\|_2 \le 1,\ v_1 \ge 0\}$: exactly the special case.

*Why minimum volume is preserved.* The composite map $v \mapsto z = x + P^{1/2}Q^Tv$ is an invertible affine map. It maps ellipsoids to ellipsoids (an ellipsoid is an affine image of a ball, and a composition of affine maps is affine), and its inverse does too. It maps sets containing $S$ to sets containing the half-ellipsoid, and back. And it multiplies every volume by the same constant $|\det(P^{1/2}Q^T)| = \sqrt{\det P}$. So the covering ellipsoids of the two problems correspond one to one, with volumes in a fixed ratio, and the smallest in one corresponds to the smallest in the other.

*Mapping the answer back.* In $v$-coordinates the answer is center $ce_1$ and matrix $D = \operatorname{diag}(a, b, \ldots, b)$, which we can write as $D = bI + (a - b)e_1e_1^T$. In $u$-coordinates ($u = Q^Tv$) the center becomes $cQ^Te_1 = -cw$ and the matrix becomes $Q^TDQ = bI + (a - b)ww^T$, since $Q^Te_1 = -w$. In $z$-coordinates the center becomes

$$
x + P^{1/2}(-cw) = x - c\frac{P^{1/2}P^{1/2}g}{\sqrt{g^TPg}} = x - cP\tilde g,
$$

and the matrix becomes

$$
P^{1/2}\big(bI + (a - b)ww^T\big)P^{1/2} = bP + (a - b)\frac{Pgg^TP}{g^TPg} = b\Big(P - \big(1 - \tfrac{a}{b}\big)P\tilde g\tilde g^TP\Big).
$$

(We used that an ellipsoid $\{u \mid (u - u_c)^TM^{-1}(u - u_c) \le 1\}$ is mapped by $u \mapsto x + Au$ to the ellipsoid with center $x + Au_c$ and matrix $AMA^T$; substitute $u = A^{-1}(z - x)$ to check.) Finally insert the values of Theorem 7.2: $c = \frac{1}{n + 1}$, $b = \frac{n^2}{n^2 - 1}$, and

$$
1 - \frac ab = 1 - \frac{n^2}{(n + 1)^2}\cdot\frac{(n - 1)(n + 1)}{n^2} = 1 - \frac{n - 1}{n + 1} = \frac{2}{n + 1}.
$$

> **Theorem 7.3 (the ellipsoid update)**
>
> Let $n \ge 2$, $P \in \mathbf{S}^n_{++}$ and $g \ne 0$. The minimum-volume ellipsoid containing the half-ellipsoid $\mathcal{E}(x, P) \cap \{z \mid g^T(z - x) \le 0\}$ is $\mathcal{E}(x^+, P^+)$ with
>
> $x^+ = x - \frac{1}{n + 1}P\tilde g$, $P^+ = \frac{n^2}{n^2 - 1}\Big(P - \frac{2}{n + 1}P\tilde g\tilde g^TP\Big)$, $\tilde g = \frac{g}{\sqrt{g^TPg}}$.

These are equations (1) and (2) of the course notes. Read them as the notes suggest. The center moves in the direction $-P\tilde g$, which is the negative subgradient direction *measured in the coordinates of the ellipsoid*. Since $P\tilde g$ is the step from the center to the boundary (Theorem 7.1), the center moves a fraction $\frac{1}{n + 1}$ of the way to the boundary. The new matrix is the old one with a rank-one piece removed in the direction $P\tilde g$ (the ellipsoid gets thinner along the cut) and then scaled up by $\frac{n^2}{n^2 - 1} > 1$ (it gets slightly larger overall).

The matrix $P^+$ is again positive definite. In the normalized coordinates it is $\operatorname{diag}(a, b, \ldots, b)$ with $a, b > 0$, and congruence by the invertible matrix $P^{1/2}Q^T$ preserves positive definiteness.

<!-- visual:f7-1 -->

Figure 7.1 shows both steps of the construction. On the left is the normalized picture: the unit disk, the shaded half-disk $z_1 \ge 0$, and the covering ellipse of Worked example 7.2, which touches the half-disk at the tip $(1, 0)$ and at the rim points $(0, \pm1)$. On the right is a general ellipse, the one of Worked example 7.1, cut by the vertical line through its center with $g = (1, 0)$; the covering ellipse is the image of the left picture under $v \mapsto x + P^{1/2}Q^Tv$. Notice in both panels the slivers of the new ellipse that lie *outside* the old one. Those are points the method lets back in.

### Volume goes down, by a factor that depends only on n

The volume ratio of the update is the same for every ellipsoid and every cut, since the change of coordinates scales both volumes by the same factor. In the normalized picture it is $\sqrt{ab^{n-1}}$:

$$
r_n = \frac{\operatorname{vol}\mathcal{E}(x^+, P^+)}{\operatorname{vol}\mathcal{E}(x, P)} = \frac{n}{n + 1}\Big(\frac{n^2}{n^2 - 1}\Big)^{(n-1)/2} = \Big(\frac{n}{n + 1}\Big)^{(n+1)/2}\Big(\frac{n}{n - 1}\Big)^{(n-1)/2},
$$

the form given in the notes. (To pass between the two forms, split $\frac{n^2}{n^2 - 1} = \frac{n}{n + 1}\cdot\frac{n}{n - 1}$.)

> **Theorem 7.4 (volume reduction)**
>
> For every $n \ge 2$, $\ r_n < e^{-1/(2n)}$. Equivalently, $\ln\operatorname{vol}\mathcal{E}^+ < \ln\operatorname{vol}\mathcal{E} - \frac{1}{2n}$.

**Proof.** Write $s = 1/n \in (0, \tfrac12]$. Then $\frac{n}{n + 1} = \frac{1}{1 + s}$, $\frac{n}{n - 1} = \frac{1}{1 - s}$, $\frac{n + 1}{2} = \frac{1 + s}{2s}$ and $\frac{n - 1}{2} = \frac{1 - s}{2s}$, so

$$
\ln r_n = -\frac{1 + s}{2s}\ln(1 + s) - \frac{1 - s}{2s}\ln(1 - s) = -\frac{1}{2s}\ln(1 - s^2) - \frac12\ln\frac{1 + s}{1 - s} .
$$

(Collect the terms $\frac{1}{2s}\ln(\cdot)$ and $\frac12\ln(\cdot)$ separately to get the second form.) For $|s| < 1$ the standard power series are $-\ln(1 - s^2) = \sum_{j \ge 1} s^{2j}/j$ and $\ln\frac{1 + s}{1 - s} = 2\sum_{j \ge 1}s^{2j-1}/(2j - 1)$. Substituting,

$$
\ln r_n = \sum_{j \ge 1}\frac{s^{2j-1}}{2j} - \sum_{j \ge 1}\frac{s^{2j-1}}{2j - 1} = -\sum_{j \ge 1}\frac{s^{2j-1}}{2j(2j - 1)} = -\frac{1}{2n} - \sum_{j \ge 2}\frac{1}{2j(2j - 1)\,n^{2j-1}} .
$$

Every term of the last sum is positive, so $\ln r_n < -\frac{1}{2n}$. ∎

For $n = 2$ the series gives $\ln r_2 = -0.25 - 0.0104 - 0.0010 - \cdots \approx -0.2616$, matching $\ln 0.7698$. The proof also shows that the bound is sharp for large $n$: the correction terms are of order $n^{-3}$, so $r_n = e^{-1/(2n) + O(n^{-3})}$.

This is the heart of the method, and it has a sobering side. The slides stress that the volume reduction factor "degrades rapidly with $n$". Chapter 6's center-of-gravity method keeps at most a fraction $1 - 1/e \approx 0.632$ of the volume in every dimension. The ellipsoid method keeps about $1 - \frac{1}{2n}$: in $\mathbf{R}^{100}$, $r_{100} \approx 0.99501$, so it takes about 139 iterations just to halve the volume. That is the cost of throwing away the polyhedron.

### The new ellipsoid can be longer than the old one

In the normalized picture, $\sqrt b = n/\sqrt{n^2 - 1} > 1$, so the new ellipsoid sticks out of the unit ball in the directions perpendicular to the cut. In general coordinates this means $\lambda_{\max}(P^+) > \lambda_{\max}(P)$ is possible: the new ellipsoid can have a longer largest semi-axis, a larger diameter, than the old one. The notes put "decreasing" in quotation marks for this reason. Only the volume is guaranteed to fall. The ellipsoids are not nested either: $\mathcal{E}^{(k+1)} \not\subseteq \mathcal{E}^{(k)}$ in general, as the slivers in Figure 7.1 show. What *is* nested is the knowledge: the set of points that are still candidates for a minimizer only ever shrinks, and $\mathcal{E}^{(k)}$ always contains it.

## 7.4 The basic ellipsoid algorithm

### The method

We now have everything needed to state the algorithm. The problem is to minimize a convex function $f : \mathbf{R}^n \to \mathbf{R}$, and we can evaluate $f$ and one subgradient $g \in \partial f(x)$ at any point. (If $f$ is differentiable, $g = \nabla f(x)$.) We start from an ellipsoid known to contain a minimizer $x^\star$; a ball of radius $R$ around a guess is the usual choice.

The slides describe one iteration in four steps. At iteration $k$ we know $x^\star \in \mathcal{E}^{(k)}$. Set $x^{(k)}$ to the center of $\mathcal{E}^{(k)}$ and evaluate $g^{(k)} \in \partial f(x^{(k)})$. Then $x^\star \in \mathcal{E}^{(k)} \cap \{z \mid g^{(k)T}(z - x^{(k)}) \le 0\}$, a half-ellipsoid. Set $\mathcal{E}^{(k+1)}$ to the minimum-volume ellipsoid covering that half-ellipsoid. With the formulas of Theorem 7.3, and the stopping test that this section justifies below, the algorithm reads:

```
Basic ellipsoid method
given an ellipsoid E(x, P) containing a minimizer, accuracy eps > 0
repeat
  (1) evaluate g in the subdifferential of f at x
  (2) if sqrt(g' P g) <= eps, return x
  (3) update the ellipsoid:
     3a. gt := g / sqrt(g' P g)
     3b. x  := x - (1/(n+1)) P gt
     3c. P  := (n^2/(n^2-1)) (P - (2/(n+1)) P gt gt' P)
```

If $g = 0$ at some step, then $f(z) \ge f(x) + 0^T(z - x) = f(x)$ for every $z$, so $x$ is a minimizer; the test in step 2 catches this case, since $\sqrt{g^TPg} = 0$.

Each iteration costs one subgradient evaluation plus a matrix-vector product $Pg$, an inner product, and a rank-one update of an $n$ by $n$ matrix: $O(n^2)$ arithmetic, as the slides promise. The storage is the matrix $P$ and the vector $x$.

The ellipsoid method is **not a descent method**. The objective at the new center can be larger than at the old one, because the center is chosen for its geometry, not its function value. So, exactly as for the subgradient method of Chapter 1, we keep track of the best point found so far,

$$
f_{\mathrm{best}}^{(k)} = \min_{j = 0, \ldots, k} f(x^{(j)}) .
$$

### The case n = 1 is bisection

In one dimension an ellipsoid is an interval $[x - \sqrt P, x + \sqrt P]$, with center $x$ and half-length $\sqrt P$. The oracle reports the sign of a subgradient at the midpoint, the cut keeps the left or right half, and the smallest interval covering a half-interval is that half-interval itself. So for $n = 1$ the method is the bisection method of Section 6.5, and the length is exactly halved at every step. The general formulas of Theorem 7.3 do not apply literally at $n = 1$ (the factor $\frac{n^2}{n^2 - 1}$ has a zero denominator); Exercise 2 shows how the center formula still gives the right answer and the matrix formula must be replaced by $P^+ = P/4$. The notes summarize the analogy in one sentence: the ellipsoid method is a generalization of bisection to higher dimensions.

### Two interpretations

*A subgradient step in the right coordinates.* Change variables so that the current ellipsoid becomes the unit ball: $z = x + P^{1/2}u$. In $u$-coordinates the function $\phi(u) = f(x + P^{1/2}u)$ has subgradient $P^{1/2}g$ at $u = 0$ (chain rule for subgradients of a function composed with an affine map), and the center update $x^+ = x - \frac{1}{n + 1}P\tilde g$ becomes

$$
u^+ = -\frac{1}{n + 1}\,\frac{P^{1/2}g}{\|P^{1/2}g\|_2} .
$$

That is a normalized subgradient step of fixed length $\frac{1}{n + 1}$. In the slides' words: change coordinates so the uncertainty is isotropic (the same in all directions), then take a subgradient step of fixed length. After the step, the update of $P$ stretches space perpendicular to $g$ and compresses it along $g$. Shor called the method a "gradient method with space dilation in the direction of the gradient", a name that, as the slides remark, did not catch on.

*A quasi-Newton look.* The course also writes the update in terms of $H = P^{-1}$:

$$
x^+ = x - \frac{1}{n + 1}H^{-1}\tilde g, \qquad H^+ = \Big(1 - \frac{1}{n^2}\Big)\Big(H + \frac{2}{n - 1}\tilde g\tilde g^T\Big), \qquad \tilde g = \frac{g}{\sqrt{g^TH^{-1}g}} .
$$

(The notes print the left-hand side of the second formula as $P^+$; it is $H^+$, as on the slides and as the derivation below shows.) To derive it, write $P^+ = \kappa(P - \theta uu^T)$ with $\kappa = \frac{n^2}{n^2 - 1}$, $\theta = \frac{2}{n + 1}$ and $u = P\tilde g$. The Sherman–Morrison formula gives

$$
(P - \theta uu^T)^{-1} = H + \frac{\theta Huu^TH}{1 - \theta u^THu} = H + \frac{\theta\,\tilde g\tilde g^T}{1 - \theta\,\tilde g^TP\tilde g} = H + \frac{\theta}{1 - \theta}\tilde g\tilde g^T,
$$

because $Hu = \tilde g$ and $\tilde g^TP\tilde g = 1$. Now $\frac{\theta}{1 - \theta} = \frac{2/(n + 1)}{(n - 1)/(n + 1)} = \frac{2}{n - 1}$ and $\frac1\kappa = 1 - \frac{1}{n^2}$. In this form $H$ looks like an approximate Hessian, built up from outer products of normalized subgradients, and the center update looks like a damped Newton step $-H^{-1}g$. The notes warn against reading too much into this: $f$ need not be differentiable, let alone have a second derivative.

### A stopping criterion that comes for free

Because $x^\star \in \mathcal{E}^{(k)}$ at every iteration, the subgradient inequality and Theorem 7.1 give a lower bound on $f^\star$:

$$
f^\star = f(x^\star) \ \ge\ f(x^{(k)}) + g^{(k)T}(x^\star - x^{(k)}) \ \ge\ f(x^{(k)}) + \min_{z \in \mathcal{E}^{(k)}} g^{(k)T}(z - x^{(k)}) = f(x^{(k)}) - \sqrt{g^{(k)T}P^{(k)}g^{(k)}} .
$$

The first inequality is the definition of a subgradient. The second holds because $x^\star$ is one of the points $z$ over which the minimum is taken. So $f(x^{(k)}) - f^\star \le \sqrt{g^{(k)T}P^{(k)}g^{(k)}}$, and the **simple stopping criterion**

$$
\sqrt{g^{(k)T}P^{(k)}g^{(k)}} \le \epsilon
$$

guarantees that on exit $x^{(k)}$ is $\epsilon$-suboptimal. A sharper rule uses all the information gathered so far. Every iterate gives an upper bound $f(x^{(i)}) \ge f^\star$ and a lower bound $f(x^{(i)}) - \sqrt{g^{(i)T}P^{(i)}g^{(i)}} \le f^\star$, so

$$
u_k = \min_{i \le k} f(x^{(i)}), \qquad l_k = \max_{i \le k}\Big(f(x^{(i)}) - \sqrt{g^{(i)T}P^{(i)}g^{(i)}}\Big), \qquad l_k \le f^\star \le u_k,
$$

and we stop when $u_k - l_k \le \epsilon$, returning the best point. This combined test is never later than the simple one (if $\sqrt{g^{(k)T}P^{(k)}g^{(k)}} \le \epsilon$, then $u_k - l_k \le f(x^{(k)}) - (f(x^{(k)}) - \epsilon) = \epsilon$) and often earlier.

Two remarks from the notes and slides. The ellipsoid method also works for *quasiconvex* functions, with quasigradients in place of subgradients, because the cut only needs the sublevel-set property; but this stopping criterion does not, because it uses the subgradient *inequality*, which a quasigradient does not satisfy. And in floating point, the computed $P^{(k)}$ can lose positive definiteness through roundoff after many rank-one subtractions. The remedy suggested on the slides is to propagate a Cholesky factor of $P$ instead of $P$ itself.

> **Worked example 7.3: three iterations by hand**
>
> Minimize $f(x) = 1.5(x_1 - 1)^2 + 2(x_2 - 1)^2$, whose minimizer is $x^\star = (1, 1)$ with $f^\star = 0$. Its gradient is $\nabla f(x) = (3(x_1 - 1), 4(x_2 - 1))$. Start with the ball of radius $R = 2$ around the origin: $x^{(0)} = 0$, $P^{(0)} = 4I$. It contains $x^\star$ because $\|x^\star\|_2 = \sqrt2 < 2$. Here $n = 2$, so $\frac{1}{n + 1} = \frac13$, $\frac{n^2}{n^2 - 1} = \frac43$ and $\frac{2}{n + 1} = \frac23$.
>
> *Iteration 0.* $f(x^{(0)}) = 1.5 + 2 = 3.5$ and $g^{(0)} = (-3, -4)$. Then $g^TPg = 4(9 + 16) = 100$, so $\sqrt{g^TPg} = 10$ and the lower bound is $3.5 - 10 = -6.5$. Normalize: $\tilde g = (-0.3, -0.4)$, so $P\tilde g = (-1.2, -1.6)$. The new center is $x^{(1)} = 0 - \tfrac13(-1.2, -1.6) = (0.4, 0.5\overline{3})$. For the matrix, $P\tilde g\tilde g^TP = \begin{bmatrix} 1.44 & 1.92\\ 1.92 & 2.56\end{bmatrix}$, so
>
> $P^{(1)} = \frac43\Big(4I - \frac23\begin{bmatrix} 1.44 & 1.92\\ 1.92 & 2.56\end{bmatrix}\Big) = \frac43\begin{bmatrix} 3.04 & -1.28\\ -1.28 & 2.29\overline{3}\end{bmatrix}$, that is,
>
> $P^{(1)} = \begin{bmatrix} 304/75 & -128/75\\ -128/75 & 688/225\end{bmatrix} \approx \begin{bmatrix} 4.0533 & -1.7067\\ -1.7067 & 3.0578\end{bmatrix}$.
>
> Its eigenvalues are $\tfrac{16}{9}$ (along $(0.6, 0.8)$, the direction of $g$) and $\tfrac{16}{3}$ (perpendicular). So the new ellipse has semi-axes $\tfrac43 \approx 1.333$ and $\tfrac{4}{\sqrt3} \approx 2.309$: thinner than the old circle along $g$, longer across it. Its area ratio is $\sqrt{(16/9)(16/3)}/4 = 0.7698 = r_2$.
>
> *Iteration 1.* At $x^{(1)} = (0.4, 0.5\overline{3})$: $f = 1.5(0.36) + 2(0.4\overline{6})^2 = 0.54 + 0.4356 = 0.9756$, and $g^{(1)} = (-1.8, -1.8\overline{6})$. With $P^{(1)}$ above, $g^TP^{(1)}g = 12.3187$, so $\sqrt{g^TPg} = 3.5098$ and the lower bound is $0.9756 - 3.5098 = -2.5342$. The update gives $x^{(2)} = (0.7904, 0.7837)$.
>
> *Iteration 2.* $f(x^{(2)}) = 0.1595$, $\sqrt{g^TPg} = 1.0026$, lower bound $-0.8431$, and $x^{(3)} = (0.7859, 1.1731)$.
>
> The run continues as follows (four decimals).
>
> | $k$ | $x^{(k)}$ | $f(x^{(k)})$ | $\sqrt{g^TPg}$ | $u_k$ | $l_k$ |
> |---|---|---|---|---|---|
> | 0 | $(0, 0)$ | 3.5000 | 10.0000 | 3.5000 | $-6.5000$ |
> | 1 | $(0.4000, 0.5333)$ | 0.9756 | 3.5098 | 0.9756 | $-2.5342$ |
> | 2 | $(0.7904, 0.7837)$ | 0.1595 | 1.0026 | 0.1595 | $-0.8431$ |
> | 3 | $(0.7859, 1.1731)$ | 0.1287 | 2.7600 | 0.1287 | $-0.8431$ |
> | 4 | $(1.5584, 0.5608)$ | 0.8536 | 4.7398 | 0.1287 | $-0.8431$ |
> | 5 | $(1.0426, 0.9682)$ | 0.0047 | 0.2355 | 0.0047 | $-0.2308$ |
>
> Notice iteration 4: the objective jumps from $0.1287$ to $0.8536$, and the lower bound from that iterate is useless. The method is not a descent method, and the running bounds $u_k$, $l_k$ are what make its progress visible. With $\epsilon = 10^{-3}$, both stopping criteria are first met at $k = 27$, where $f(x^{(27)}) \approx 5.3\times 10^{-7}$ and $l_{27} \approx -1.1\times 10^{-4}$.

The interactive below runs this example (and the constrained example of Section 7.7) one iteration at a time, drawing every ellipsoid and cut.

<!-- visual:i7-2 -->

Step through the first five iterations and watch three things. The centers zigzag around $x^\star$ rather than approaching it monotonically. The ellipses quickly become long and thin, aligned with the level curves of $f$ (this is the "Hessian" interpretation at work). And every ellipse still contains $x^\star$, even when its center is far away.

## 7.5 Why the method converges

### The theorem

The convergence proof is the reason the ellipsoid method matters, and it is short. It needs two assumptions, as on the slides: a Lipschitz constant for $f$ and a starting ball.

> **Theorem 7.5 (iteration bound for the ellipsoid method)**
>
> Let $f$ be convex with a minimizer $x^\star$, and let the initial ellipsoid be the ball $\mathcal{E}^{(0)} = \{z \mid \|z - x^{(0)}\|_2 \le R\}$. Let $G$ bound the subgradients on $\mathcal{E}^{(0)}$: $\|g\|_2 \le G$ for all $g \in \partial f(z)$, $z \in \mathcal{E}^{(0)}$. Let $\epsilon > 0$ be such that the ball $B = \{z \mid \|z - x^\star\|_2 \le \epsilon/G\}$ lies in $\mathcal{E}^{(0)}$. If $n \ge 2$ and the integer $k \ge 1$ satisfies
>
> $k \ \ge\ 2n^2\ln\frac{RG}{\epsilon}$,
>
> then $\min_{i = 0, \ldots, k-1} f(x^{(i)}) \le f^\star + \epsilon$.

The condition $B \subseteq \mathcal{E}^{(0)}$ is what the notes assume "without loss of generality"; it holds for all small enough $\epsilon$ whenever $x^\star$ is in the interior of the initial ball. The bound $\|g\|_2 \le G$ makes $f$ Lipschitz on $\mathcal{E}^{(0)}$ with constant $G$: for $y, z \in \mathcal{E}^{(0)}$ and $g \in \partial f(z)$, $f(z) - f(y) \le g^T(z - y) \le G\|z - y\|_2$, and the same with $y$ and $z$ exchanged.

**Proof.** Suppose, to get a contradiction, that $f(x^{(i)}) > f^\star + \epsilon$ for $i = 0, \ldots, k - 1$. (If some $g^{(i)} = 0$, then $x^{(i)}$ is optimal and there is nothing to prove.)

*Step 1: no nearly optimal point is ever discarded.* Let $S_\epsilon = \{z \in \mathcal{E}^{(0)} \mid f(z) \le f^\star + \epsilon\}$. We show by induction that $S_\epsilon \subseteq \mathcal{E}^{(i)}$ for $i = 0, \ldots, k$. It is true for $i = 0$. If $S_\epsilon \subseteq \mathcal{E}^{(i)}$ and $i \le k - 1$, take $z \in S_\epsilon$. The subgradient inequality gives

$$
g^{(i)T}(z - x^{(i)}) \le f(z) - f(x^{(i)}) \le f^\star + \epsilon - f(x^{(i)}) < 0 .
$$

So $z$ lies in the kept half-space, hence in the half-ellipsoid $\mathcal{E}^{(i)} \cap \{g^{(i)T}(z - x^{(i)}) \le 0\}$, which is contained in $\mathcal{E}^{(i+1)}$. In words: at iteration $i$ we only discard points with $f \ge f(x^{(i)})$, and every point of $S_\epsilon$ is better than that.

*Step 2: a ball is trapped.* For $z \in B$, the Lipschitz bound gives $f(z) \le f^\star + G\|z - x^\star\|_2 \le f^\star + \epsilon$, and $B \subseteq \mathcal{E}^{(0)}$ by assumption. So $B \subseteq S_\epsilon \subseteq \mathcal{E}^{(k)}$, and therefore $\operatorname{vol}B \le \operatorname{vol}\mathcal{E}^{(k)}$.

*Step 3: compare volumes.* By Theorem 7.4, applied $k$ times, $\operatorname{vol}\mathcal{E}^{(k)} < e^{-k/(2n)}\operatorname{vol}\mathcal{E}^{(0)}$. With $\operatorname{vol}B = \beta_n(\epsilon/G)^n$ and $\operatorname{vol}\mathcal{E}^{(0)} = \beta_nR^n$,

$$
\beta_n\Big(\frac{\epsilon}{G}\Big)^n < e^{-k/(2n)}\beta_nR^n .
$$

Cancel $\beta_n$ and take logarithms: $n\ln\frac{\epsilon}{G} < -\frac{k}{2n} + n\ln R$, that is, $k < 2n^2\ln\frac{RG}{\epsilon}$. This contradicts the assumption on $k$. ∎

Figure 7.2 shows the three steps on Worked example 7.3.

<!-- visual:f7-2 -->

In the left panel, the small ellipse around $x^\star = (1, 1)$ is the set $S_\epsilon$ for $\epsilon = 0.12$. The iterates $x^{(0)}, x^{(1)}, x^{(2)}$ all have $f > 0.12$, so Step 1 guarantees $S_\epsilon \subseteq \mathcal{E}^{(3)}$, and indeed the long thin ellipse $\mathcal{E}^{(3)}$ contains it. The ball $B$ is far smaller than $S_\epsilon$: with $G \approx 12.58$ (the largest gradient norm on the initial disk) its radius is $0.12/12.58 \approx 0.0095$. The proof is deliberately pessimistic. The right panel shows why the argument must end: $\ln\operatorname{vol}\mathcal{E}^{(k)}$ falls on a straight line of slope $\ln r_2 \approx -0.2616$ per iteration, while $\ln\operatorname{vol}B$ is a fixed floor.

### Interpreting the bound

The slides interpret the bound as a statement about uncertainty in the optimal value. Before we start, the Lipschitz bound tells us $f^\star \in [f(x^{(0)}) - GR,\ f(x^{(0)})]$: our *prior uncertainty* in $f^\star$ is $GR$. After the bound is met, $f^\star \in [f_{\mathrm{best}} - \epsilon,\ f_{\mathrm{best}}]$: the *posterior uncertainty* is at most $\epsilon$. So

$$
\text{iterations required} = 2n^2\ln\frac{RG}{\epsilon} = 2n^2\ln\frac{\text{prior uncertainty}}{\text{posterior uncertainty}} .
$$

The number of iterations grows with the *logarithm* of the accuracy ratio, exactly as for bisection. Measured in bits, reducing the uncertainty from $RG$ to $\epsilon$ is $\log_2(RG/\epsilon)$ bits of information, gained in $2n^2\ln(RG/\epsilon)$ iterations, so the guaranteed rate is

$$
\frac{\log_2(RG/\epsilon)}{2n^2\ln(RG/\epsilon)} = \frac{1}{2n^2\ln 2} \approx \frac{0.72}{n^2}\ \text{bits per subgradient evaluation},
$$

the slides' "efficiency: $0.72/n^2$ bits per subgradient evaluation". Bisection, by contrast, gains exactly one bit per query.

Compare this with the subgradient method of Chapter 1, whose classical bound needs about $(RG/\epsilon)^2$ iterations. For accuracy that is high relative to $RG$, the logarithm wins by an enormous margin, and the number of iterations is *polynomial* in $n$ and in the number of digits $\log(RG/\epsilon)$. This is the property Khachiyan exploited for linear programming. For large $n$, however, the factor $n^2$ (and the $O(n^2)$ work per iteration) makes the method slow, which is the "slow but steady" of the slides.

> **Worked example 7.4: what the bound promises**
>
> For Worked example 7.3, $n = 2$, $R = 2$ and $G \approx 12.583$, the largest gradient norm on the initial disk. (The gradient norm $\|(3(x_1 - 1), 4(x_2 - 1))\|_2$ is a convex function of $x$, so its maximum over the disk is attained on the boundary circle, where we maximize numerically.) For $\epsilon = 10^{-3}$: $RG/\epsilon \approx 25166$ and $2n^2\ln(RG/\epsilon) = 8\ln 25166 \approx 81.07$. So among the first 82 iterates some must be $10^{-3}$-suboptimal. The actual run gets there at $k = 16$, where $f(x^{(16)}) \approx 2.1\times 10^{-4}$, and *certifies* $10^{-3}$-optimality at $k = 27$. The bound is a guarantee, not a prediction.
>
> For a larger problem, say $n = 10$, $R = 10$, $G = 5$ and $\epsilon = 10^{-3}$: $RG/\epsilon = 5\times 10^4$ and $2n^2\ln(RG/\epsilon) = 200\ln(5\times 10^4) \approx 2163.96$, so 2164 iterations suffice. The subgradient method's bound $(RG/\epsilon)^2 = 2.5\times 10^9$ is more than a million times larger.

## 7.6 Deep cuts

### Cutting deeper when you know an upper bound

The basic method cuts through the center of the ellipsoid: a *neutral* cut in the language of Section 6.2. Often we know more. The iterates are not monotone, so at iteration $k$ the best value so far, $f_{\mathrm{best}}^{(k)}$, is an upper bound on $f^\star$ that may be strictly smaller than $f(x^{(k)})$. The subgradient inequality at $x = x^{(k)}$ says that every minimizer satisfies

$$
g^T(x^\star - x) + f(x) \le f(x^\star) = f^\star \le f_{\mathrm{best}}^{(k)} .
$$

So we may discard the half-space $\{z \mid g^T(z - x) > f_{\mathrm{best}}^{(k)} - f(x)\}$, which is larger than the half-space $\{z \mid g^T(z - x) > 0\}$ of the basic method whenever $f(x^{(k)}) > f_{\mathrm{best}}^{(k)}$. This is Chapter 6's deep objective cut. In general a deep cut keeps a set of the form

$$
\mathcal{E}(x, P) \cap \{z \mid g^T(z - x) + h \le 0\}, \qquad h \ge 0,
$$

with $h = f(x) - f_{\mathrm{best}}$ in the case above. The **depth** of the cut is measured by

$$
\alpha = \frac{h}{\sqrt{g^TPg}} .
$$

By Theorem 7.1, the ellipsoid reaches from $g^Tz = g^Tx - \sqrt{g^TPg}$ to $g^Tx + \sqrt{g^TPg}$, and the cut keeps the points with $g^Tz \le g^Tx - h$. So $\alpha$ is the distance of the cutting hyperplane from the center, as a fraction of the half-width of the ellipsoid in the direction $g$. A neutral cut has $\alpha = 0$; at $\alpha = 1$ the cut touches the ellipsoid at a single point; for $\alpha > 1$ the kept set is empty.

### The minimum-volume ellipsoid after a deep cut

The derivation of Section 7.3 goes through with one change. In normalized coordinates (unit ball, cut direction $-e_1$) the kept set is the *cap* $S_\alpha = \{z \mid \|z\|_2 \le 1,\ z_1 \ge \alpha\}$, where $0 \le \alpha < 1$. (Under the change of variables of Section 7.3, $g^T(z - x) + h \le 0$ becomes $-\sqrt{g^TPg}\,v_1 + h \le 0$, that is, $v_1 \ge \alpha$.) The containment condition is now

$$
\varphi(t) = \frac{(t - c)^2}{a} + \frac{1 - t^2}{b} \le 1 \qquad\text{for } t \in [\alpha, 1],
$$

with the tip at $t = 1$ and the rim, a sphere of radius $\sqrt{1 - \alpha^2}$, at $t = \alpha$. As before, make the ellipsoid pass through the tip and the rim and then choose the center to minimize volume.

The tip gives $a = (1 - c)^2$. The rim gives $(\alpha - c)^2/a + (1 - \alpha^2)/b = 1$, so

$$
b = \frac{(1 - \alpha^2)a}{a - (c - \alpha)^2} = \frac{(1 - \alpha^2)(1 - c)^2}{(1 - c)^2 - (c - \alpha)^2} = \frac{(1 + \alpha)(1 - c)^2}{1 + \alpha - 2c},
$$

where the last step factors $(1 - c)^2 - (c - \alpha)^2 = (1 - \alpha)(1 + \alpha - 2c)$ as a difference of squares and cancels $1 - \alpha$. Then

$$
ab^{n-1} = \frac{(1 - c)^{2n}(1 + \alpha)^{n-1}}{(1 + \alpha - 2c)^{n-1}}, \qquad \frac{d}{dc}\ln(ab^{n-1}) = -\frac{2n}{1 - c} + \frac{2(n - 1)}{1 + \alpha - 2c} .
$$

Setting the derivative to zero: $n(1 + \alpha - 2c) = (n - 1)(1 - c)$, so $n + n\alpha - 2nc = n - 1 - (n - 1)c$, which gives $(n + 1)c = 1 + n\alpha$:

$$
c = \frac{1 + n\alpha}{n + 1}, \qquad 1 - c = \frac{n(1 - \alpha)}{n + 1}, \qquad 1 + \alpha - 2c = \frac{(n - 1)(1 - \alpha)}{n + 1} .
$$

Substituting,

$$
a = \frac{n^2(1 - \alpha)^2}{(n + 1)^2}, \qquad b = \frac{n^2(1 - \alpha^2)}{n^2 - 1}, \qquad 1 - \frac ab = \frac{2(1 + n\alpha)}{(n + 1)(1 + \alpha)} .
$$

(For the last one: $\frac ab = \frac{(n - 1)(1 - \alpha)}{(n + 1)(1 + \alpha)}$, and $(n + 1)(1 + \alpha) - (n - 1)(1 - \alpha) = 2 + 2n\alpha$.) The leading coefficient $1/a - 1/b$ of $\varphi$ is positive because $a < b$, so the convexity argument of Theorem 7.2 shows that this ellipsoid contains the cap. (As in Section 7.3, the minimum-volume covering ellipsoid of the cap is unique and therefore symmetric about the $z_1$-axis, so it suffices to compare ellipsoids of the form $\operatorname{diag}(a, b, \ldots, b)$ with center $ce_1$.)

That this ellipsoid is the *smallest* one needs the lower-bound argument of Theorem 7.2, adapted as follows. Write $d = c - \alpha$. Any covering ellipsoid satisfies the tip condition $a \ge (1 - c)^2$ and the rim condition $d^2/a + (1 - \alpha^2)/b \le 1$, so $a > d^2$ and
$$
ab^{n-1} \ \ge\ H_c(a) = (1 - \alpha^2)^{n-1}\frac{a^n}{(a - d^2)^{n-1}} .
$$
Exactly as before, $\frac{d}{da}\ln H_c = \frac{a - nd^2}{a(a - d^2)}$, so over $a \ge (1 - c)^2$ the smallest value of $H_c$ is taken at $a = \max\big((1 - c)^2, nd^2\big)$. The expression $(1 - c)^2 - n(c - \alpha)^2$ is a downward-opening quadratic in $c$ that is positive at $c = \alpha$; call its roots $c_1 < \alpha < c_0$. For $c_1 \le c \le c_0$ the maximum is $(1 - c)^2$ and the bound is $V(c) = H_c((1 - c)^2) = (1 - c)^{2n}(1 + \alpha)^{n-1}/(1 + \alpha - 2c)^{n-1}$, the function differentiated above. Outside $[c_1, c_0]$ the maximum is $nd^2$ and the bound is $\frac{n^n}{(n - 1)^{n-1}}(1 - \alpha^2)^{n-1}d^2$, which is increasing in $|d|$, hence at least its value at the nearer endpoint $c_1$ or $c_0$, where it equals $V$. On $[c_1, c_0]$ we have $1 + \alpha - 2c > 0$ (at $c_0$ it equals $(\sqrt n - 1)(1 - \alpha)/(1 + \sqrt n) \ge 0$), and
$$
\frac{d}{dc}\ln V(c) = \frac{2\big((n + 1)c - 1 - n\alpha\big)}{(1 - c)(1 + \alpha - 2c)},
$$
which is negative before $c = \frac{1 + n\alpha}{n + 1}$ and positive after. Exercise 11(c) shows that this $c$ lies in $[c_1, c_0]$, because $(1 - c)^2 \ge n(c - \alpha)^2$ there. So no covering ellipsoid has $ab^{n-1}$ smaller than the value at this $c$, which the ellipsoid above attains. (For $\alpha = 0$ the roots are $c_1 < 0 < c_0$ and the case $c \le 0$ is the one disposed of separately in Theorem 7.2.) Mapping back with the same affine change of coordinates as in Section 7.3 gives the slides' formula.

> **Theorem 7.6 (deep-cut update)**
>
> Let $n \ge 2$, $g \ne 0$, $h \ge 0$ and $\alpha = h/\sqrt{g^TPg} < 1$. The minimum-volume ellipsoid containing $\mathcal{E}(x, P) \cap \{z \mid g^T(z - x) + h \le 0\}$ is $\mathcal{E}(x^+, P^+)$ with
>
> $x^+ = x - \frac{1 + n\alpha}{n + 1}P\tilde g$, $P^+ = \frac{n^2(1 - \alpha^2)}{n^2 - 1}\Big(P - \frac{2(1 + n\alpha)}{(n + 1)(1 + \alpha)}P\tilde g\tilde g^TP\Big)$.
>
> If $\alpha > 1$ the intersection is empty.

At $\alpha = 0$ this is Theorem 7.3. The volume ratio is

$$
r_n(\alpha) = \sqrt{ab^{n-1}} = \frac{n(1 - \alpha)}{n + 1}\Big(\frac{n^2(1 - \alpha^2)}{n^2 - 1}\Big)^{(n-1)/2},
$$

and both factors decrease as $\alpha$ grows, so a deep cut never does worse than the neutral one: $r_n(\alpha) \le r_n(0) < e^{-1/(2n)}$. The convergence proof of Section 7.5 therefore goes through for the deep-cut method. Only Step 1 needs a word: if $f(x^{(j)}) > f^\star + \epsilon$ for all $j$, then also $f_{\mathrm{best}}^{(i)} > f^\star + \epsilon$, so every $z \in S_\epsilon$ satisfies $g^{(i)T}(z - x^{(i)}) \le f^\star + \epsilon - f(x^{(i)}) < f_{\mathrm{best}}^{(i)} - f(x^{(i)}) = -h$, which means $z$ is kept by the deep cut. The volume bound of Step 3 uses only $r_n(\alpha) \le r_n(0)$.

> **Worked example 7.5: a quarter-deep cut in the plane**
>
> Take the unit disk and the cut $z_1 \ge 0.25$, so $n = 2$ and $\alpha = 0.25$. Then $c = \frac{1 + 0.5}{3} = 0.5$, $a = \frac{4(0.75)^2}{9} = 0.25$ and $b = \frac{4(1 - 0.0625)}{3} = 1.25$. The new ellipse is centered at $(0.5, 0)$ with semi-axes $\sqrt{0.25} = 0.5$ and $\sqrt{1.25} \approx 1.118$.
>
> Check the tip $(1, 0)$: $(1 - 0.5)^2/0.25 = 1$. Check the rim point $(0.25, \sqrt{0.9375})$: $\frac{(0.25 - 0.5)^2}{0.25} + \frac{0.9375}{1.25} = 0.25 + 0.75 = 1$. Both on the boundary, as designed.
>
> The area ratio is $\sqrt{ab} = \sqrt{0.3125} \approx 0.5590$, against $0.7698$ for the neutral cut. The deep cut removed a strip of width $0.25$ in addition to the half-disk, and the new ellipse is about 27% smaller than the neutral one.

The interactive below lets you vary the depth and direction of a cut on a fixed ellipse and see the new ellipse and its volume ratio.

<!-- visual:i7-1 -->

Drag the depth from $0$ upwards and watch the ratio fall from $0.7698$; at $\alpha = 0.25$ it reads $0.5590$, and as $\alpha \to 1$ the new ellipse collapses onto the single point where the cut touches. Then drag $\alpha$ below zero (a *shallow* cut, where the center itself is kept). The formula still produces a valid covering ellipse down to $\alpha = -\frac1n = -0.5$, where it returns the old ellipse unchanged.

### The deep-cut algorithm

The notes state the algorithm with a sequence of upper bounds $f_{\mathrm{best}}^{(k)}$:

```
Deep-cut ellipsoid method
given an ellipsoid (x, P) containing a minimizer
repeat
  compute g in the subdifferential of f at x
  update the upper bound: fbest := min(fbest, f(x))
  alpha := (f(x) - fbest) / sqrt(g' P g)
  gt := g / sqrt(g' P g)
  x  := x - ((1 + n alpha)/(n+1)) P gt
  P  := (n^2 (1 - alpha^2)/(n^2-1)) (P - (2(1 + n alpha)/((n+1)(1 + alpha))) P gt gt' P)
```

Since $f_{\mathrm{best}}$ includes the current point, $\alpha \ge 0$ always, and $\alpha = 0$ whenever the current point is the best so far. And $\alpha < 1$ automatically: by the stopping bound of Section 7.4, $f(x) - \sqrt{g^TPg} \le f^\star \le f_{\mathrm{best}}$, so $h \le \sqrt{g^TPg}$, with equality only in the degenerate case where the minimizer sits exactly at the far boundary point.

You might guess that deep cuts speed the method up a great deal, since they remove more volume. The notes report that "in most cases it does not converge much faster", and the experiment in Section 7.8 agrees. Deep cuts matter more when the cut comes from a constraint, which is next.

> **Beyond the course: shallow cuts.** The slides require $h \ge 0$. The formulas of Theorem 7.6 remain valid for $-\frac1n < \alpha < 0$, where the cut keeps more than half the ellipsoid. The derivation above used $\alpha \ge 0$ only to know that $a < b$; in fact $a \le b$ exactly when $\alpha \ge -\frac1n$ (Exercise 11), and at $\alpha = -\frac1n$ the formulas return $c = 0$, $a = b = 1$: the unchanged ball. For $\alpha \le -\frac1n$ no smaller ellipsoid exists, and the update should simply be skipped. Section 7.9 uses shallow cuts. (Bland, Goldfarb and Todd's survey, cited in the notes, treats the full range.)

## 7.7 Inequality constraints

### Objective iterations and constraint iterations

Now consider the constrained problem

$$
\begin{aligned}
\text{minimize}\quad & f_0(x)\\
\text{subject to}\quad & f_i(x) \le 0, \quad i = 1, \ldots, m,
\end{aligned}
$$

with convex $f_0, \ldots, f_m$, and let $p^\star$ be its optimal value. Section 6.3 found the two kinds of cut this problem offers, and the ellipsoid method uses them directly. We again generate ellipsoids of decreasing volume, each containing a feasible minimizer.

- If $x^{(k)}$ is feasible, perform an **objective iteration**: update with the deep objective cut $g_0^T(z - x^{(k)}) + f_0(x^{(k)}) - f_{\mathrm{best}}^{(k)} \le 0$, where $g_0 \in \partial f_0(x^{(k)})$ and $f_{\mathrm{best}}^{(k)}$ is the best objective value among the *feasible* iterates so far.
- If $x^{(k)}$ is infeasible, with $f_j(x^{(k)}) > 0$, perform a **constraint iteration**: update with the feasibility cut $g_j^T(z - x^{(k)}) + f_j(x^{(k)}) \le 0$, where $g_j \in \partial f_j(x^{(k)})$.

Both cuts are deep cuts with $h \ge 0$, so Theorem 7.6 applies with depth $\alpha = (f_0(x^{(k)}) - f_{\mathrm{best}}^{(k)})/\sqrt{g_0^TPg_0}$ in an objective iteration and $\alpha = f_j(x^{(k)})/\sqrt{g_j^TPg_j}$ in a constraint iteration.

```
Ellipsoid method with constraints
given an ellipsoid (x, P) containing the feasible minimizers
repeat
  if f_j(x) > 0 for some j:                      (x infeasible: constraint iteration)
     g := subgradient of f_j at x;  alpha := f_j(x) / sqrt(g' P g)
  else:                                          (x feasible: objective iteration)
     g := subgradient of f_0 at x;  fbest := min(fbest, f_0(x))
     alpha := (f_0(x) - fbest) / sqrt(g' P g)
  gt := g / sqrt(g' P g)
  x  := x - ((1 + n alpha)/(n+1)) P gt
  P  := (n^2 (1 - alpha^2)/(n^2-1)) (P - (2(1 + n alpha)/((n+1)(1 + alpha))) P gt gt' P)
```

Why is no feasible minimizer ever discarded? In a constraint iteration, every discarded point $z$ has $g_j^T(z - x) + f_j(x) > 0$, and the subgradient inequality gives $f_j(z) \ge f_j(x) + g_j^T(z - x) > 0$: the point is infeasible. In an objective iteration, every discarded point has $f_0(z) \ge f_0(x) + g_0^T(z - x) > f_{\mathrm{best}}$, so it is worse than a feasible point already found. Either way, the ellipsoids keep every optimal point that was in the initial ellipsoid.

The convergence proof of Section 7.5 carries over with $S_\epsilon$ replaced by the set of feasible $\epsilon$-suboptimal points: the method works provided that set has positive volume. The notes relate this to Slater's condition (a strictly feasible point exists) when the constraint functions are Lipschitz. It fails, for instance, with equality constraints written as two inequalities.

### Stopping, and detecting infeasibility

At a feasible iterate, the lower bound of Section 7.4 holds as before: $p^\star \ge f_0(x^{(k)}) - \sqrt{g_0^TP^{(k)}g_0}$. So we stop when $x^{(k)}$ is feasible and $\sqrt{g_0^TP^{(k)}g_0} \le \epsilon$, and then $x^{(k)}$ is $\epsilon$-suboptimal.

At an infeasible iterate, the same argument applied to $f_j$ says that for every $z \in \mathcal{E}^{(k)}$,

$$
f_j(z) \ge f_j(x^{(k)}) + g_j^T(z - x^{(k)}) \ge f_j(x^{(k)}) + \min_{w \in \mathcal{E}^{(k)}} g_j^T(w - x^{(k)}) = f_j(x^{(k)}) - \sqrt{g_j^TP^{(k)}g_j} .
$$

If the right-hand side is positive, every point of the ellipsoid violates constraint $j$. Since the ellipsoid contains every feasible point of the initial ellipsoid, **the problem is infeasible** (within $\mathcal{E}^{(0)}$). The test $f_j(x^{(k)}) > \sqrt{g_j^TP^{(k)}g_j}$ is exactly $\alpha > 1$: the cut misses the ellipsoid completely, and Theorem 7.6 already told us the intersection is empty. If small constraint violations are acceptable, the notes suggest the combined criterion $\sqrt{g_0^TPg_0} \le \epsilon_{\mathrm{obj}}$ together with $f_j(x^{(k)}) \le \epsilon_{\mathrm{feas}}$ for all $j$, which also works when the nearly optimal feasible set has no volume.

> **Worked example 7.6: minimizing a linear function over a disk**
>
> Minimize $f_0(x) = x_1 + x_2$ subject to $f_1(x) = x_1^2 + x_2^2 - 1 \le 0$. The answer is $x^\star = -(1, 1)/\sqrt2$ with $p^\star = -\sqrt2 \approx -1.41421$. Start with the ball of radius 3 around $(1.5, 0)$, which contains the unit disk.
>
> *Iteration 0 (constraint).* At $x^{(0)} = (1.5, 0)$, $f_1 = 1.25 > 0$. Here $g_1 = \nabla f_1 = (3, 0)$ and $g^TPg = 9\cdot 9 = 81$, so $\sqrt{g^TPg} = 9$ and $\alpha = 1.25/9 = \tfrac{5}{36} \approx 0.1389$. The infeasibility test $1.25 - 9 < 0$ fails, so we cannot conclude anything about feasibility yet. Then $\tilde g = (\tfrac13, 0)$, $P\tilde g = (3, 0)$, and
>
> $x^{(1)} = (1.5, 0) - \frac{1 + 2\cdot\frac{5}{36}}{3}(3, 0) = \big(1.5 - \tfrac{46}{36},\ 0\big) = \big(\tfrac29,\ 0\big)$.
>
> The cut $3(z_1 - 1.5) + 1.25 \le 0$ is the half-plane $z_1 \le \tfrac{13}{12}$, where the linearization of $f_1$ at $x^{(0)}$ is nonpositive. It is deeper than the neutral cut $z_1 \le 1.5$ and, as it must, it contains the disk.
>
> *Iteration 1 (objective).* $x^{(1)} = (\tfrac29, 0)$ has $f_1 = \tfrac{4}{81} - 1 < 0$: feasible. This is the first feasible point, so $f_{\mathrm{best}} = f_0(x^{(1)}) = \tfrac29$ and $\alpha = 0$. With $g_0 = (1, 1)$, $\sqrt{g_0^TP^{(1)}g_0} = 3.8386$, so $p^\star \ge 0.2222 - 3.8386 = -3.6163$.
>
> *Iteration 2 (constraint).* $x^{(2)} = (-0.0353, -1.0220)$ violates the constraint slightly ($f_1 = 0.0456$), giving a cut of small depth, $\alpha = 0.0083$.
>
> Continuing, iterations 3 and 4 are objective iterations and $f_{\mathrm{best}}$ falls to $-0.3907$ and then $-1.1555$. The method first meets the stopping test $\sqrt{g_0^TPg_0} \le 10^{-3}$ at a feasible iterate at $k = 35$, at $x^{(35)} = (-0.7041, -0.7097)$ with $f_0 = -1.41387$, which is within $0.00034$ of $p^\star$, comfortably inside the guaranteed $10^{-3}$.

Switch the interactive of Section 7.4 to this problem to see objective and constraint iterations alternate: the boundary line of each constraint cut stays outside the open unit disk, because the cut keeps the whole disk (the linearization of $f_1$ underestimates $f_1$).

## 7.8 Numerical behaviour and other problems

### A piecewise-linear example

The course notes test the method on a piecewise-linear function,

$$
f(x) = \max_{i = 1, \ldots, m}(a_i^Tx + b_i),
$$

with $n = 20$ variables, $m = 100$ terms and data $a_i$, $b_i$ drawn from a standard normal distribution, starting from $x^{(0)} = 0$, $P^{(0)} = I$. A subgradient at $x$ is $a_j$ for any index $j$ achieving the maximum. The notes' figures show $f_{\mathrm{best}}^{(k)} - f^\star$ falling to about $10^{-3}$ or $10^{-4}$ in 2000 iterations, slowly and fairly steadily, and they add that "the slow convergence shown in this example is in fact typical for this method".

We reran this experiment with our own random data (author's reproduction, NumPy generator with seed 3; the optimal value $f^\star = 1.08734$ was computed by linear programming, and the minimizer has norm $0.822$, so it lies in the unit ball). Figure 7.3 shows the result.

<!-- visual:f7-3 -->

| method | $f_{\mathrm{best}} - f^\star \le 10^{-1}$ | $\le 10^{-2}$ | $\le 10^{-3}$ |
|---|---|---|---|
| basic (neutral cuts) | $k = 90$ | $k = 934$ | $k = 2531$ |
| deep objective cuts | $k = 90$ | $k = 641$ | $k = 2157$ |
| box-constrained, $\lvert x_i\rvert \le 0.1$ | $k = 172$ | $k = 1323$ | $k = 2800$ |

Read the plot with Theorem 7.4 in mind. With $n = 20$, each iteration shrinks the volume by a factor $r_{20} \approx 0.9753$, so it takes about 28 iterations to halve the volume of a 20-dimensional ellipsoid, and every extra digit of accuracy in $f$ costs on the order of a thousand iterations here. Theorem 7.5 is again conservative: with $R = 1$ and $G = \max_i\|a_i\|_2 = 6.164$ for our data, it promises $10^{-3}$ accuracy within $800\ln(6164) \approx 6981$ iterations, against the 2531 observed. Deep cuts help a little, as the notes report: they never make the guarantee worse, but most iterates are close to the best point found, so $\alpha$ is usually small. The box-constrained version (the notes' second example, $\min f(x)$ subject to $|x_i| \le 0.1$, with optimal value $1.33421$ for our data) spends many iterations on constraint cuts and converges more slowly per iteration.

### Other problems with cutting-planes

The ellipsoid method never uses $f$ itself, only the ability to produce a neutral or deep cutting-plane at the center. The notes give two settings where cuts arise without any objective function. Both connect to the monotone operators of Chapters 9 and 10.

**Fixed points of nonexpansive operators.** A map $F : \mathbf{R}^n \to \mathbf{R}^n$ is *nonexpansive* if $\|F(x) - F(y)\|_2 \le \|x - y\|_2$ for all $x, y$. Suppose a fixed point $x^\star = F(x^\star)$ exists. At any point $x$, nonexpansiveness with $y = x^\star$ gives $\|F(x) - x^\star\|_2^2 \le \|x - x^\star\|_2^2$. Expand both sides:

$$
\|F(x)\|_2^2 - 2F(x)^Tx^\star + \|x^\star\|_2^2 \le \|x\|_2^2 - 2x^Tx^\star + \|x^\star\|_2^2 ,
$$

cancel $\|x^\star\|_2^2$ and rearrange to $2(x - F(x))^Tx^\star \le \|x\|_2^2 - \|F(x)\|_2^2$. Subtract $2(x - F(x))^Tx$ from both sides; the right side becomes $\|x\|_2^2 - \|F(x)\|_2^2 - 2\|x\|_2^2 + 2F(x)^Tx = -\|x - F(x)\|_2^2$. Dividing by 2,

$$
(x - F(x))^T(x^\star - x) + \tfrac12\|x - F(x)\|_2^2 \le 0 .
$$

This is a deep cut $g^T(x^\star - x) + h \le 0$ with $g = x - F(x)$ and $h = \frac12\|x - F(x)\|_2^2 > 0$ whenever $x$ is not a fixed point.

**Zeros of monotone operators.** A map $T$ is *monotone* if $(T(x) - T(y))^T(x - y) \ge 0$ for all $x, y$. If $T(x^\star) = 0$, then monotonicity with $y = x^\star$ gives $0 \le (T(x^\star) - T(x))^T(x^\star - x) = -T(x)^T(x^\star - x)$, so every zero satisfies $T(x)^T(x^\star - x) \le 0$: a neutral cut with $g = T(x)$. The notes apply this to the operator $T(x, y) = (\nabla f(x) + A^Ty,\ b - Ax)$ built from the Lagrangian $L(x, y) = f(x) + y^T(Ax - b)$ of the problem "minimize $f(x)$ subject to $Ax = b$". Its zeros are exactly the primal-dual solutions, so the ellipsoid method, run in the joint $(x, y)$ space with this cut, solves the equality-constrained problem. For example, for minimizing $\frac12x^2$ subject to $x = 1$, $T(x, y) = (x + y,\ 1 - x)$; at $(0, 0)$ it gives $T = (0, 1)$ and the cut $y^\star \le 0$, consistent with the solution $(x^\star, y^\star) = (1, -1)$.

> **Worked example 7.7: one deep cut towards a fixed point**
>
> Let $F(x) = Ax + b$ with $A = \begin{bmatrix} 0 & -0.6\\ 0.6 & 0\end{bmatrix}$ (rotation by $90°$ scaled by $0.6$) and $b = (1, 0)$. Since $\|A\|_2 = 0.6 \le 1$, $F$ is nonexpansive. Its fixed point solves $(I - A)x^\star = b$: with $I - A = \begin{bmatrix} 1 & 0.6\\ -0.6 & 1\end{bmatrix}$, $\det = 1.36$, so $x^\star = \frac{1}{1.36}(1, 0.6) \approx (0.7353, 0.4412)$.
>
> Start with the ball of radius 2 at the origin, $P = 4I$. At $x = 0$: $F(0) = (1, 0)$, so $g = x - F(x) = (-1, 0)$ and $h = \frac12\|g\|_2^2 = 0.5$. The cut says $-(z_1 - 0) + 0.5 \le 0$, i.e. $z_1 \ge 0.5$, and indeed $x^\star_1 = 0.7353$. The depth is $\alpha = 0.5/\sqrt{4} = 0.25$, the same as in Worked example 7.5. With $\tilde g = (-0.5, 0)$ and $P\tilde g = (-2, 0)$:
>
> $x^+ = 0 - \frac{1.5}{3}(-2, 0) = (1, 0)$, $P^+ = \frac{4(1 - 0.0625)}{3}\Big(4I - \frac{2(1.5)}{3(1.25)}\begin{bmatrix} 4 & 0\\ 0 & 0\end{bmatrix}\Big) = 1.25\begin{bmatrix} 0.8 & 0\\ 0 & 4\end{bmatrix} = \begin{bmatrix} 1 & 0\\ 0 & 5\end{bmatrix}$.
>
> The new ellipse has center $(1, 0)$ and semi-axes $1$ and $\sqrt5$. Check that it still contains the fixed point: $(0.7353 - 1)^2/1 + 0.4412^2/5 = 0.0701 + 0.0389 = 0.1090 \le 1$. Exercise 13 takes the next step.

## 7.9 Active learning via cutting planes

### Linear classifiers and the margin

The final lecture of this part of EE364b, by Mert Pilanci, applies cutting planes to machine learning. We are given training data $x_i \in \mathbf{R}^n$ with labels $y_i \in \{-1, +1\}$, $i = 1, \ldots, m$, and want a linear classifier $f_{w,b}(x) = x^Tw + b$ whose sign predicts the label. The parameters $(w, b)$ describe a **separating hyperplane** $H = \{x \mid w^Tx + b = 0\}$, and the data are classified correctly when $y_i(w^Tx_i + b) > 0$ for all $i$.

The distance from a point $z$ to $H$ is

$$
d(z, H) = \min_{h \in H}\|z - h\|_2 = \frac{|w^Tz + b|}{\|w\|_2} .
$$

To see this, note that the closest point of $H$ is reached by moving from $z$ along the normal $w$: $h = z - tw$ with $w^T(z - tw) + b = 0$, so $t = (w^Tz + b)/\|w\|_2^2$ and $\|z - h\|_2 = |t|\,\|w\|_2 = |w^Tz + b|/\|w\|_2$. (Any other point $h' \in H$ has $h' - h \perp w$, so $\|z - h'\|_2^2 = \|z - h\|_2^2 + \|h - h'\|_2^2$ is larger.)

The **margin** of a separating hyperplane is its distance to the closest data point, $\rho(w, b) = \min_i |w^Tx_i + b|/\|w\|_2$, and the **maximum-margin hyperplane** maximizes $\rho$ subject to $y_i(w^Tx_i + b) \ge 0$. This problem has a scaling freedom: $(\lambda w, \lambda b)$ with $\lambda > 0$ is the same hyperplane. Fix the scale so that $\min_i|w^Tx_i + b| = 1$; then $\rho = 1/\|w\|_2$, and maximizing it becomes the **hard-margin support vector machine** (SVM)

$$
\begin{aligned}
\text{minimize}\quad & \|w\|_2\\
\text{subject to}\quad & y_i(w^Tx_i + b) \ge 1, \quad i = 1, \ldots, m .
\end{aligned}
$$

> **Worked example 7.8: a maximum-margin line**
>
> Data: $x_1 = (1, 2)$ with $y_1 = +1$; $x_2 = (-1, 0)$ and $x_3 = (0, -2)$ with $y_2 = y_3 = -1$. For the two points $x_1$, $x_2$ alone, the best line is the perpendicular bisector of the segment between them: normal $x_1 - x_2 = (2, 2)$, through the midpoint $(0, 1)$. So $w = (\lambda, \lambda)$ and $b = -\lambda$, and the constraint $y_1(w^Tx_1 + b) = 3\lambda - \lambda = 2\lambda \ge 1$ makes $\lambda = \frac12$ the smallest choice: $w = (\frac12, \frac12)$, $b = -\frac12$, $\|w\|_2 = \frac{1}{\sqrt2}$, margin $\sqrt2$, which is half the distance $2\sqrt2$ between the points. No line can do better for those two points, since it must pass between them.
>
> The third point satisfies $y_3(w^Tx_3 + b) = -(-1 - \frac12) = 1.5 \ge 1$ strictly, so adding it changes nothing: it is not a *support vector*. Its distance to the line is $1.5/\|w\|_2 \approx 2.1213$, larger than the margin $1.4142$.

### Active learning

Labels are often expensive: a doctor must read each scan, an expert must inspect each transaction. **Active learning** algorithms choose which new points to ask an expert to label. Starting from a labeled set, they query points $x_j$ and obtain labels $y_j$, $j = 1, \ldots, r$, aiming for a good classifier with as few queries as possible. In statistics the same question is called *optimal experimental design*. The lecture lists several strategies: balancing exploration and exploitation (related to contextual bandits and Thompson sampling), labeling points that would most change the model, labeling points that would most reduce generalization error, and **uncertainty sampling**: labeling the points about which the current model is least certain. Cutting planes make the last idea precise.

### The version space and the cutting-plane loop

For simplicity drop the offset $b$ (append a constant 1 to each $x_i$ to restore it). The set of classifiers consistent with the labels so far is

$$
W = \{w \in \mathbf{R}^n \mid y_iw^Tx_i \ge 0,\ i = 1, \ldots, m\},
$$

an intersection of half-spaces through the origin: a convex cone, often called the *version space*. The true classifier (if the data are separable) is somewhere in $W$, and each new label adds one half-space. This is a localization problem, with the expert as the oracle. The lecture's algorithm is:

1. Find $w_{\mathrm{center}}$, a "center" of $W$ (the cone is unbounded, so in practice of $W \cap \{\|w\|_2 \le 1\}$, as in the margin version below): the center of gravity, the center of the maximum-volume inscribed ellipsoid, or the analytic center (the centers of Sections 6.6–6.9).
2. For every unlabeled sample $x_i$, form the signed margin $x_i^Tw_{\mathrm{center}}$.
3. Query the label of $x_{i^\ast}$ with $i^\ast = \operatorname{argmin}_i |x_i^Tw_{\mathrm{center}}|$.
4. Add $(x_{i^\ast}, y_{i^\ast})$ to the training data, update $W$, and repeat.

Step 3 is uncertainty sampling: the current classifier $w_{\mathrm{center}}$ is least sure about the point closest to its decision boundary. In the cutting-plane picture it is something sharper. The new constraint $y\,x_{i^\ast}^Tw \ge 0$ is a half-space whose boundary hyperplane $\{w \mid x_{i^\ast}^Tw = 0\}$ passes at "distance" $|x_{i^\ast}^Tw_{\mathrm{center}}|$ from the center. If $x_{i^\ast}^Tw_{\mathrm{center}} = 0$, the hyperplane passes exactly through the center: a neutral cut, *whichever label the expert returns*. If the pool of unlabeled points is rich enough (a continuum), we can always choose such an $x$, orthogonal to $w_{\mathrm{center}}$, and every query then gets the volume guarantee of the chosen center: the lecture quotes a reduction factor $1 - 1/e$ for the center of gravity and $1 - 1/n$ for the maximum-volume ellipsoid center (see Section 6.7 for a caveat on the latter). So the set of feasible linear classifiers shrinks by at least a constant factor per query. A randomly chosen point, in contrast, typically produces a cut far from the center, and with probability about one half the label just confirms what we already believed and removes little.

The lecture also adds margin constraints: the set $W = \{w \mid y_iw^Tx_i \ge 1\}$ intersected with a ball $M = \{w \mid \|w\|_2 \le \beta\}$ (by the SVM scaling, $\|w\|_2 \le \beta$ means margin at least $1/\beta$). The cutting-plane loop applies equally to $W \cap M$, which has the advantage of being bounded.

> **Worked example 7.9: active learning is bisection on the circle**
>
> Take $n = 2$ and classifiers through the origin. A classifier is determined by the direction $\theta$ of $w = (\cos\theta, \sin\theta)$, and suppose the expert labels with the true direction $\theta_{\mathrm{true}} = 70°$: the label of $x$ is the sign of $x^Tw_{\mathrm{true}}$. A point $x$ in direction $\phi$ gets label $+1$ exactly when $\cos(\theta_{\mathrm{true}} - \phi) > 0$, that is, when $w_{\mathrm{true}}$ is within $90°$ of $x$. So each label confines $\theta$ to a half-circle.
>
> Start with one labeled point $x = (1, 0)$, label $+1$: $\theta \in (-90°, 90°)$, an arc of $180°$, with center direction $0°$. Query the point orthogonal to the center, rotated by $+90°$: $x$ in direction $90°$. Its label is $+1$ ($\cos(70° - 90°) > 0$), so $\theta \in (0°, 180°)$ also, and the arc becomes $(0°, 90°)$, center $45°$. Next query direction $135°$: $\cos(70° - 135°) = \cos(-65°) > 0$, label $+1$, which allows $\theta \in (45°, 225°)$; the arc becomes $(45°, 90°)$, center $67.5°$. Next query direction $157.5°$: $\cos(-87.5°) > 0$, label $+1$, arc $(67.5°, 90°)$, center $78.75°$. Next query $168.75°$: $\cos(-98.75°) < 0$, label $-1$, which excludes $(78.75°, 258.75°)$, so the arc becomes $(67.5°, 78.75°)$, center $73.125°$.
>
> Each query exactly halves the arc: after $k$ queries its width is $180°/2^k$. In the unit disk of $w$'s, the version space $W \cap M$ is a circular sector whose area is proportional to the arc, so the area is halved too. This is bisection: the best any method can do (Theorem 6.3), achieved because each query is a neutral cut through the center of the version space.

<!-- visual:f7-4 -->

Figure 7.4 shows the four queries of this example. In each panel the shaded sector is the version space, the dashed line is the decision boundary of the queried point (which passes through the center direction), and the arrow is the true $w$.

### An ellipsoid version

> **Beyond the course: active learning with the ellipsoid method.** The lecture uses the polyhedral centers of Chapter 6. The ellipsoid method gives an inexpensive alternative: keep an ellipsoid $\mathcal{E}(w_c, P)$ containing the version space $W \cap \{\|w\|_2 \le 1\}$, use its center as $w_{\mathrm{center}}$, and after the label $y$ of the queried $x$ update with the cut $y\,x^Tw \ge 0$, written as $g^T(w - w_c) + h \le 0$ with $g = -yx$ and $h = -y\,x^Tw_c$. If the label agrees with the prediction ($y\,x^Tw_c > 0$), then $h < 0$ and the cut is shallow; if it disagrees, the cut is deep. Querying the point with the smallest $|x^Tw_c|/\|x\|_2$ keeps $|h|$ small, so every cut is nearly neutral. (This is a cheap proxy: the true depth is $\alpha = h/\sqrt{x^TPx}$, and the two rules agree when $P = I$.)

We tried this in $n = 10$ dimensions (author's experiment, NumPy seed 0): a true unit vector $w_{\mathrm{true}}$, a pool of 2000 unlabeled points with standard normal entries, labels $\operatorname{sign}(x^Tw_{\mathrm{true}})$, and the initial ellipsoid $\mathcal{E}(0, I)$. We compared the active rule with *passive* learning, which labels pool points in random order, using the same ellipsoid update for both (skipping cuts with $\alpha \le -\frac1n$, which carry no volume information). The error is the angle between $w_c$ and $w_{\mathrm{true}}$.

| labels used | 10 | 25 | 50 | 100 |
|---|---|---|---|---|
| active (smallest margin) | $38.5°$ | $19.8°$ | $11.8°$ | $5.9°$ |
| passive (random order) | $44.8°$ | $28.0°$ | $18.2°$ | $14.9°$ |

<!-- visual:f7-5 -->

Figure 7.5 plots the whole curves. The active learner first reaches an error of $15°$ after 35 labels, the passive learner after 88, and at 100 labels its error is about $2.5$ times smaller. The reason is visible in the bookkeeping: 55 of the 100 random labels produced cuts so shallow ($\alpha \le -\frac1n$) that the ellipsoid could not shrink at all, while every one of the 100 active queries produced a useful cut. A label that merely confirms a confident prediction teaches the version space almost nothing.

The limitations are worth stating. The guarantees assume the data are linearly separable and the labels noise-free: a single wrong label can cut away the true classifier, after which the version space may become empty. And the smallest-margin rule is greedy; with a small or clustered pool, the best available cut may be far from neutral.

## 7.10 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) $f(x^{(k+1)}) \le f(x^{(k)})$ for every $k$. (b) $\mathcal{E}^{(k+1)} \subseteq \mathcal{E}^{(k)}$. (c) $\operatorname{vol}\mathcal{E}^{(k+1)} < \operatorname{vol}\mathcal{E}^{(k)}$ for a neutral-cut step. (d) The volume ratio of a neutral-cut step depends on the shape matrix $P^{(k)}$. (e) If $f$ is only quasiconvex and $g$ is a quasigradient, then $f(x) - \sqrt{g^TPg}$ is still a lower bound on $f^\star$.
2. **(Concept)** Take $n = 1$, so that $\mathcal{E}(x, P)$ is the interval $[x - \sqrt P, x + \sqrt P]$. (a) Show that the center formula $x^+ = x - \frac{1}{n + 1}P\tilde g$ gives the midpoint of the kept half-interval. (b) Show that the matrix formula of Theorem 7.3 breaks down, and find the correct $P^+$. (c) Compare the volume ratio with the bound $e^{-1/(2n)}$.
3. **(Computation)** Let $x = (0, 1)$ and $P = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$. Find the semi-axes (lengths and directions) and the area of $\mathcal{E}(x, P)$, the range of $z_1 - z_2$ over the ellipse, and the point where $z_1 - z_2$ is largest.
4. **(Computation)** For the ellipse of Exercise 3, perform one basic ellipsoid update with $g = (1, 0)$. Give $x^+$ and $P^+$ exactly, verify the area ratio $r_2$, and check that the tip $x - P\tilde g$ and the two points where the line $z_1 = 0$ meets the old ellipse all lie on the boundary of the new one.
5. **(Computation)** Redo the update of Exercise 4 in the Hessian form: compute $H = P^{-1}$, then $H^+$ from the formula of Section 7.4, and check that $H^+P^+ = I$.
6. **(Proof)** (Adapted from EE364b Exercise 5.4(b).) Let $T(w) = Aw + t$ with $A$ invertible. Suppose $\mathcal{E}(x, P)$ is the image under $T$ of $\mathcal{E}(y, Q)$, so $x = Ay + t$ and $P = AQA^T$, and suppose a cut with normal $g$ in $z$-coordinates is used. Show that it corresponds to the normal $q = A^Tg$ in $w$-coordinates, and that the basic update of $(y, Q)$ with $q$ is mapped by $T$ exactly to the basic update of $(x, P)$ with $g$. What does this say about the method?
7. **(Computation)** (Compare EE364b Exercise 5.4(c).) (a) Compute $r_n$ and $e^{-1/(2n)}$ for $n = 2, 5, 10, 100$. (b) For each $n$, how many neutral-cut iterations does it take to halve the volume? (c) Using only the bound of Theorem 7.4, how many iterations guarantee that the volume has fallen by a factor $10^{-6}$ when $n = 10$?
8. **(Proof)** Show that in the normalized picture of Theorem 7.2 the new ellipsoid has semi-axes $\frac{n}{n + 1}$ (once) and $\frac{n}{\sqrt{n^2 - 1}}$ ($n - 1$ times), that the second is larger than 1 for every $n \ge 2$, and that it tends to 1 as $n \to \infty$. Exhibit a point of $\mathcal{E}^+$ outside the unit ball and compute its norm for $n = 2$.
9. **(Computation)** (a) Evaluate the bound $2n^2\ln(RG/\epsilon)$ for $n = 50$, $R = 1$, $G = 10$, $\epsilon = 10^{-4}$, and compare with the subgradient method's $(RG/\epsilon)^2$. (b) For $n = 1000$ and the same $R$, $G$, $\epsilon$, estimate the total arithmetic if each iteration costs about $n^2$ multiply-adds.
10. **(Computation)** An ellipsoid run produces, at iterations $i = 1, 2, 3, 4$, the values $f(x^{(i)}) = 5.0,\ 3.2,\ 3.6,\ 2.9$ and $\sqrt{g^{(i)T}P^{(i)}g^{(i)}} = 6.0,\ 2.5,\ 1.4,\ 0.8$. Compute $u_k$ and $l_k$ for $k = 1, \ldots, 4$. With $\epsilon = 1$, when does the simple criterion stop, and when does the combined criterion $u_k - l_k \le \epsilon$ stop? What interval contains $f^\star$ at the end?
11. **(Proof)** For the deep-cut parameters $c = \frac{1 + n\alpha}{n + 1}$, $a = \frac{n^2(1 - \alpha)^2}{(n + 1)^2}$, $b = \frac{n^2(1 - \alpha^2)}{n^2 - 1}$ with $-1 < \alpha < 1$: (a) show that $a \le b$ exactly when $\alpha \ge -\frac1n$; (b) show that $\alpha = -\frac1n$ gives the unit ball back; (c) show that $(1 - c)^2 \ge n(c - \alpha)^2$, the inequality that lets the lower-bound argument of Theorem 7.2 carry over to deep cuts.
12. **(Computation)** Let $x = 0$, $P = 4I$ in $\mathbf{R}^2$, and consider the cut $g^T(z - x) + h \le 0$ with $g = (0, 2)$. (a) For $h = 2$, find $\alpha$, $x^+$, $P^+$ and the area ratio, and check that the new ellipse passes through the tip and the rim of the kept cap. (b) What happens for $h = 5$? (c) And for $h = 4$?
13. **(Computation)** Continue Worked example 7.7 from $x = (1, 0)$, $P = \operatorname{diag}(1, 5)$: compute the next deep cut, $\alpha$, the new center and matrix, and check that the fixed point is still inside. What is the area ratio of this step?
14. **(Computation)** Consider the constraints $f_1(x) = x_1^2 + x_2^2 - 1 \le 0$ and $f_2(x) = 2 - x_1 \le 0$. (a) Suppose the ellipsoid method has reached the ball $\mathcal{E}$ of radius $0.3$ around $(1.5, 0)$, known to contain every feasible point. Apply the infeasibility test to both constraints. (b) Repeat with radius 1. (c) Is the problem feasible?
15. **(Application)** (Adapted from EE364b Exercise 5.6.) Consider the SDP: maximize $\mathbf{1}^Tx$ subject to $x \ge 0$ and $\Sigma - \operatorname{diag}(x) \succeq 0$, with $\Sigma \in \mathbf{S}^n_{++}$. (a) Show that every feasible $x$ satisfies $0 \le x_i \le \Sigma_{ii}$, and give the smallest ball containing this box. (b) Find subgradients of the objective $-\mathbf{1}^Tx$ (to be minimized) and of the constraint functions $\max_i(-x_i)$ and $\lambda_{\max}(\operatorname{diag}(x) - \Sigma)$. (c) For $\Sigma = \begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$ and $x = (2, 2)$, compute the constraint cut. (d) Find the optimal value for this $\Sigma$. (e) Perform the first iteration from the ball of part (a) and state the bounds it gives.
16. **(Application)** (Adapted from EE364b Exercise 5.5.) Find a point in the intersection of the disks $B_1$ (center $(0, 0)$, radius 2), $B_2$ (center $(3, 0)$, radius 2) and $B_3$ (center $(1, 2)$, radius 1.5). (a) Find the smallest disk centered at the origin that contains all three, and explain the formula. (b) With $f(z) = \max_i(\|z - c_i\|_2 - R_i)$, find the deep cut at $z = 0$. (c) Perform the deep-cut update from the disk of part (a). (d) Which disk gives the next cut? Show that the intersection is nonempty.
17. **(Proof and computation)** For the data of Worked example 7.8: (a) compute the distance of each point to the line $w = (\frac12, \frac12)$, $b = -\frac12$; (b) prove that every $(w, b)$ satisfying the constraints for $x_1$ and $x_2$ has $\|w\|_2 \ge \frac{1}{\sqrt2}$, so the line is optimal.
18. **(Application)** In Worked example 7.9: (a) how many queries are needed before $\theta_{\mathrm{true}}$ is known to within $\pm1°$? (b) Perform the fifth query. (c) When the version-space arc has width $11.25°$, what is the probability that a *random* query direction (uniform on the circle) produces a label that is not already determined?

### Solutions

> **Solution 7.1**
>
> (a) False. In Worked example 7.3, $f(x^{(3)}) = 0.1287$ but $f(x^{(4)}) = 0.8536$. The center is chosen for geometric reasons; that is why we track $f_{\mathrm{best}}$.
>
> (b) False. Starting from the unit disk with the cut $z_1 \ge 0$, the new ellipse has center $(\frac13, 0)$ and vertical semi-axis $\frac{2}{\sqrt3}$, so it contains $(\frac13, \frac{2}{\sqrt3})$, whose norm is $\sqrt{\frac19 + \frac43} \approx 1.2019 > 1$.
>
> (c) True: by Theorem 7.4 the ratio is $r_n < e^{-1/(2n)} < 1$.
>
> (d) False. By the change of coordinates of Section 7.3 the ratio is $r_n$, which depends only on $n$ (and on $\alpha$ for deep cuts).
>
> (e) False. A quasigradient only guarantees that $g^T(z - x) \ge 0$ implies $f(z) \ge f(x)$, and any positive multiple of a quasigradient is again one. Example: $f(x) = \min(|x|, 1)$ on $\mathbf{R}$ is quasiconvex (its sublevel sets are intervals or all of $\mathbf{R}$) with $f^\star = 0$. At $x = 10$ with $P = 100$, $g = 0.001$ is a quasigradient, and $f(x) - \sqrt{g^TPg} = 1 - 0.01 = 0.99 > f^\star$.

> **Solution 7.2**
>
> (a) For $n = 1$, $\tilde g = g/\sqrt{Pg^2} = \operatorname{sign}(g)/\sqrt P$, so $P\tilde g = \sqrt P\operatorname{sign}(g)$ and $x^+ = x - \frac12\sqrt P\operatorname{sign}(g)$. If $g > 0$ the kept half is $[x - \sqrt P, x]$, whose midpoint is $x - \frac12\sqrt P$; if $g < 0$ it is $[x, x + \sqrt P]$ with midpoint $x + \frac12\sqrt P$. Both agree.
>
> (b) The bracket is $P - \frac{2}{2}P\tilde g^2P = P - P\cdot\frac1P\cdot P = 0$, and the factor $\frac{n^2}{n^2 - 1} = \frac10$ is undefined: the formula reads $\frac10\cdot 0$. The correct answer is the kept half-interval itself, of half-length $\frac12\sqrt P$, so $P^+ = \frac P4$. (This matches Theorem 7.2's $a = \frac{n^2}{(n + 1)^2} = \frac14$ at $n = 1$; only $b$, which describes the perpendicular directions that do not exist for $n = 1$, is undefined.)
>
> (c) The length ratio is $\frac12$, below the bound $e^{-1/2} \approx 0.6065$.

> **Solution 7.3**
>
> Trace 4 and determinant 3 give eigenvalues 3 and 1, with eigenvectors $(1, 1)$ (since $P(1, 1) = (3, 3)$) and $(1, -1)$ (since $P(1, -1) = (1, -1)$). Semi-axes: $\sqrt3 \approx 1.732$ along $(1, 1)/\sqrt2$ and $1$ along $(1, -1)/\sqrt2$. Area: $\pi\sqrt3 \approx 5.441$.
>
> With $g = (1, -1)$: $g^Tx = -1$ and $g^TPg = 2 - 1 - 1 + 2 = 2$. By Theorem 7.1, $z_1 - z_2$ ranges over $[-1 - \sqrt2, -1 + \sqrt2] \approx [-2.414, 0.414]$. Since $Pg = (1, -1)$, the maximizer is $x + Pg/\sqrt2 = (\frac{1}{\sqrt2}, 1 - \frac{1}{\sqrt2}) \approx (0.7071, 0.2929)$, and there $z_1 - z_2 = \sqrt2 - 1$, as it should be.

> **Solution 7.4**
>
> $g^TPg = P_{11} = 2$, so $\tilde g = (\frac{1}{\sqrt2}, 0)$ and $P\tilde g = \frac{1}{\sqrt2}(2, 1) = (\sqrt2, \frac{1}{\sqrt2})$. Then
>
> $x^+ = (0, 1) - \tfrac13\big(\sqrt2, \tfrac{1}{\sqrt2}\big) \approx (-0.4714, 0.7643)$, $P\tilde g\tilde g^TP = \begin{bmatrix} 2 & 1\\ 1 & \frac12\end{bmatrix}$,
>
> $P^+ = \frac43\Big(\begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix} - \frac23\begin{bmatrix} 2 & 1\\ 1 & \frac12\end{bmatrix}\Big) = \frac43\begin{bmatrix} \frac23 & \frac13\\ \frac13 & \frac53\end{bmatrix} = \begin{bmatrix} \frac89 & \frac49\\ \frac49 & \frac{20}{9}\end{bmatrix}$.
>
> $\det P^+ = \frac{160 - 16}{81} = \frac{16}{9}$ and $\det P = 3$, so the area ratio is $\sqrt{16/27} = \frac{4}{3\sqrt3} \approx 0.7698 = r_2$.
>
> Checks, with $(P^+)^{-1} = \frac{9}{16}\begin{bmatrix} \frac{20}{9} & -\frac49\\ -\frac49 & \frac89\end{bmatrix} = \begin{bmatrix} \frac54 & -\frac14\\ -\frac14 & \frac12\end{bmatrix}$. The tip is $x - P\tilde g = (-\sqrt2, 1 - \frac{1}{\sqrt2})$, and $d = $ tip $- x^+ = -\frac23(\sqrt2, \frac{1}{\sqrt2})$; then $d^T(P^+)^{-1}d = \frac49\big(\frac54\cdot 2 - 2\cdot\frac14\cdot 1 + \frac12\cdot\frac12\big) = \frac49\cdot\frac94 = 1$. The line $z_1 = 0$ meets the old ellipse where $(0, t)^TP^{-1}(0, t) = \frac23t^2 = 1$ (using $P^{-1} = \frac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$), i.e. at $(0, 1 \pm \sqrt{1.5})$. For these, $d = (\frac{\sqrt2}{3}, \frac{1}{3\sqrt2} \pm \sqrt{1.5})$, and a direct computation gives $d^T(P^+)^{-1}d = 1$ for both signs (the verification script confirms it). The new ellipse touches the half-ellipse at its tip and along its rim, as in the normalized picture.

> **Solution 7.5**
>
> $H = P^{-1} = \frac13\begin{bmatrix} 2 & -1\\ -1 & 2\end{bmatrix}$, and $\tilde g = (\frac{1}{\sqrt2}, 0)$ (since $g^TH^{-1}g = g^TPg = 2$), so $\tilde g\tilde g^T = \begin{bmatrix} \frac12 & 0\\ 0 & 0\end{bmatrix}$. With $n = 2$, $1 - \frac{1}{n^2} = \frac34$ and $\frac{2}{n - 1} = 2$:
>
> $H^+ = \frac34\Big(\begin{bmatrix} \frac23 & -\frac13\\ -\frac13 & \frac23\end{bmatrix} + \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}\Big) = \frac34\begin{bmatrix} \frac53 & -\frac13\\ -\frac13 & \frac23\end{bmatrix} = \begin{bmatrix} \frac54 & -\frac14\\ -\frac14 & \frac12\end{bmatrix}$.
>
> This is the inverse found in Solution 7.4. Directly: $H^+P^+ = \begin{bmatrix} \frac54\cdot\frac89 - \frac14\cdot\frac49 & \frac54\cdot\frac49 - \frac14\cdot\frac{20}{9}\\ -\frac14\cdot\frac89 + \frac12\cdot\frac49 & -\frac14\cdot\frac49 + \frac12\cdot\frac{20}{9}\end{bmatrix} = \begin{bmatrix} 1 & 0\\ 0 & 1\end{bmatrix}$.

> **Solution 7.6**
>
> Write $z = Aw + t$. Then $z - x = A(w - y)$, and $g^T(z - x) = (A^Tg)^T(w - y)$, so the cut has normal $q = A^Tg$ in $w$-coordinates. Next, $q^TQq = g^TAQA^Tg = g^TPg$, so $\tilde q = A^T\tilde g$ (same normalizing constant). Then $Q\tilde q = QA^T\tilde g = A^{-1}(AQA^T)\tilde g = A^{-1}P\tilde g$.
>
> Center: $y^+ = y - \frac{1}{n + 1}Q\tilde q$, so $T(y^+) = Ay + t - \frac{1}{n + 1}AA^{-1}P\tilde g = x - \frac{1}{n + 1}P\tilde g = x^+$.
>
> Matrix: the image of $\mathcal{E}(y^+, Q^+)$ has matrix $AQ^+A^T = \frac{n^2}{n^2 - 1}\big(AQA^T - \frac{2}{n + 1}(AQ\tilde q)(AQ\tilde q)^T\big) = \frac{n^2}{n^2 - 1}\big(P - \frac{2}{n + 1}P\tilde g\tilde g^TP\big) = P^+$.
>
> So the method is *affine invariant*: running it in any invertible affine coordinates produces the same sequence of ellipsoids and query points, mapped by $T$. Badly scaled variables do not slow it down (provided the initial ellipsoid is transformed along with the variables), in contrast with the subgradient method of Chapter 1, whose iterates change when the coordinates are rescaled.

> **Solution 7.7**
>
> (a) From $r_n = (\frac{n}{n + 1})^{(n+1)/2}(\frac{n}{n - 1})^{(n-1)/2}$:
>
> | $n$ | $r_n$ | $e^{-1/(2n)}$ | $\ln 2/(-\ln r_n)$ | iterations to halve |
> |---|---|---|---|---|
> | 2 | 0.769800 | 0.778801 | 2.649 | 3 |
> | 5 | 0.904225 | 0.904837 | 6.885 | 7 |
> | 10 | 0.951150 | 0.951229 | 13.840 | 14 |
> | 100 | 0.995012 | 0.995012 | 138.627 | 139 |
>
> (For $n = 5$: $(\frac56)^3(\frac54)^2 = \frac{125}{216}\cdot\frac{25}{16} = \frac{3125}{3456} \approx 0.904225$.) The bound becomes very tight as $n$ grows, as the series in the proof of Theorem 7.4 predicts.
>
> (b) After $k$ steps the volume is $r_n^k$ times the original, so we need $k \ge \ln 2/(-\ln r_n)$: the last column.
>
> (c) $e^{-k/(2n)} \le 10^{-6}$ requires $k \ge 2n\ln 10^6 = 20 \times 13.8155 = 276.31$, so $k = 277$ iterations suffice.

> **Solution 7.8**
>
> The semi-axes are the square roots of the eigenvalues of $\operatorname{diag}(a, b, \ldots, b)$: $\sqrt a = \frac{n}{n + 1}$ and $\sqrt b = \frac{n}{\sqrt{n^2 - 1}}$. Since $n^2 > n^2 - 1 > 0$, $\sqrt b > 1$; and $\sqrt b = 1/\sqrt{1 - 1/n^2} \to 1$. The point $\frac{1}{n + 1}e_1 + \frac{n}{\sqrt{n^2 - 1}}e_2$ is the center plus a full semi-axis, so it lies on $\mathcal{E}^+$, and its norm is $\sqrt{\frac{1}{(n + 1)^2} + \frac{n^2}{n^2 - 1}} > 1$. For $n = 2$: $\sqrt{\frac19 + \frac43} = \sqrt{\frac{13}{9}} \approx 1.2019$. In particular the diameter of $\mathcal{E}^+$ is $\frac{2n}{\sqrt{n^2 - 1}} > 2$, larger than that of the unit ball.

> **Solution 7.9**
>
> (a) $2n^2\ln(RG/\epsilon) = 2\cdot 2500\cdot\ln 10^5 = 5000 \times 11.5129 \approx 57565$ iterations, against $(RG/\epsilon)^2 = 10^{10}$ for the subgradient method's bound. Even counting $n^2 = 2500$ operations per ellipsoid iteration (about $1.4\times 10^8$ in total), the ellipsoid method wins by a wide margin at this accuracy.
>
> (b) $2\cdot 10^6\cdot\ln 10^5 \approx 2.30\times 10^7$ iterations, each costing about $10^6$ multiply-adds: roughly $2.3\times 10^{13}$ operations. Polynomial, but slow: this is the "slow but steady" side of the method, and why it is rarely used for large problems.

> **Solution 7.10**
>
> The lower bounds $f(x^{(i)}) - \sqrt{g^TPg}$ are $-1.0$, $0.7$, $2.2$, $2.1$. Running min and max:
>
> | $k$ | $u_k$ | $l_k$ | $u_k - l_k$ |
> |---|---|---|---|
> | 1 | 5.0 | $-1.0$ | 6.0 |
> | 2 | 3.2 | 0.7 | 2.5 |
> | 3 | 3.2 | 2.2 | 1.0 |
> | 4 | 2.9 | 2.2 | 0.7 |
>
> The simple criterion $\sqrt{g^TPg} \le 1$ first holds at $k = 4$ ($0.8$). The combined criterion holds already at $k = 3$, where it returns the best point $x^{(2)}$ with the guarantee $f(x^{(2)}) - f^\star \le 1.0$. Note that at $k = 3$ the best lower bound comes from iterate 3 while the best upper bound comes from iterate 2: the two bounds need not come from the same point. At the end, $f^\star \in [2.2, 2.9]$.

> **Solution 7.11**
>
> (a) $\frac ab = \frac{n^2(1 - \alpha)^2}{(n + 1)^2}\cdot\frac{(n - 1)(n + 1)}{n^2(1 - \alpha)(1 + \alpha)} = \frac{(n - 1)(1 - \alpha)}{(n + 1)(1 + \alpha)}$. Since $(n + 1)(1 + \alpha) > 0$, $a \le b$ iff $(n - 1)(1 - \alpha) \le (n + 1)(1 + \alpha)$, i.e. $n - 1 - n\alpha + \alpha \le n + 1 + n\alpha + \alpha$, i.e. $-2 \le 2n\alpha$, i.e. $\alpha \ge -\frac1n$.
>
> (b) At $\alpha = -\frac1n$: $c = \frac{1 - 1}{n + 1} = 0$, $a = \frac{n^2(1 + 1/n)^2}{(n + 1)^2} = \frac{(n + 1)^2}{(n + 1)^2} = 1$, $b = \frac{n^2(1 - 1/n^2)}{n^2 - 1} = 1$. The unit ball.
>
> (c) $1 - c = \frac{n(1 - \alpha)}{n + 1}$ and $c - \alpha = \frac{1 + n\alpha - (n + 1)\alpha}{n + 1} = \frac{1 - \alpha}{n + 1}$. So $(1 - c)^2 = \frac{n^2(1 - \alpha)^2}{(n + 1)^2} \ge \frac{n(1 - \alpha)^2}{(n + 1)^2} = n(c - \alpha)^2$, since $n^2 \ge n$. With $c_1 < c_0$ the roots of $(1 - c)^2 = n(c - \alpha)^2$ (Section 7.6), this says the optimal center lies in $[c_1, c_0]$, where the tip bound $a \ge (1 - c)^2$ (not the stationary point $a = n(c - \alpha)^2$ of the rim bound) is the active one; this is what the deep-cut lower-bound argument needs.

> **Solution 7.12**
>
> (a) $g^TPg = 4\cdot 4 = 16$, so $\sqrt{g^TPg} = 4$ and $\alpha = \frac24 = 0.5$. $\tilde g = (0, 0.5)$, $P\tilde g = (0, 2)$. With $n = 2$: $\frac{1 + n\alpha}{n + 1} = \frac23$, $\frac{n^2(1 - \alpha^2)}{n^2 - 1} = \frac{4(0.75)}{3} = 1$, $\frac{2(1 + n\alpha)}{(n + 1)(1 + \alpha)} = \frac{4}{4.5} = \frac89$. So $x^+ = -\frac23(0, 2) = (0, -\frac43)$ and $P^+ = 4I - \frac89\begin{bmatrix} 0 & 0\\ 0 & 4\end{bmatrix} = \operatorname{diag}(4, \frac49)$. Area ratio: $\sqrt{16/9}/\sqrt{16} = \frac13$.
>
> The kept set is the disk of radius 2 with $2z_2 + 2 \le 0$, i.e. $z_2 \le -1$. Tip $(0, -2)$: $\frac{(-2 + 4/3)^2}{4/9} = \frac{4/9}{4/9} = 1$. Rim $(\pm\sqrt3, -1)$: $\frac34 + \frac{(1/3)^2}{4/9} = \frac34 + \frac14 = 1$. Both on the boundary.
>
> (b) $\alpha = \frac54 > 1$: the cut keeps $z_2 \le -2.5$, which misses the disk of radius 2 entirely. The intersection is empty; if the ellipsoid was known to contain the target set, the target set is empty.
>
> (c) $\alpha = 1$: the kept set is the single point $(0, -2)$, and the formulas give $x^+ = (0, -2)$ and $P^+ = 0$, a degenerate ellipsoid. In practice this only happens when the answer has been found exactly.

> **Solution 7.13**
>
> $F(1, 0) = A(1, 0) + b = (0, 0.6) + (1, 0) = (1, 0.6)$, so $g = x - F(x) = (0, -0.6)$ and $h = \frac12(0.36) = 0.18$. The cut $-0.6z_2 + 0.18 \le 0$ says $z_2 \ge 0.3$; the fixed point has $x^\star_2 = 0.4412$, consistent.
>
> $g^TPg = 5(0.36) = 1.8$, $\sqrt{1.8} = 0.6\sqrt5 \approx 1.3416$, $\alpha = 0.18/1.3416 = 0.3/\sqrt5 \approx 0.1342$, so $\alpha^2 = 0.018$. Then $\tilde g = (0, -\frac{1}{\sqrt5})$ and $P\tilde g = (0, -\sqrt5)$. Center: $x^+ = (1, 0) + \frac{1 + 2\alpha}{3}(0, \sqrt5) = \big(1, \frac{\sqrt5 + 0.6}{3}\big) \approx (1, 0.9454)$, using $2\alpha\sqrt5 = 0.6$. Matrix: the scale factor is $\frac{4(1 - 0.018)}{3} = 1.30933$ and the rank-one coefficient is $\frac{2(1 + 2\alpha)}{3(1 + \alpha)} = 0.74553$, and $P\tilde g\tilde g^TP = \operatorname{diag}(0, 5)$, so $P^+ = 1.30933\operatorname{diag}(1,\ 5(1 - 0.74553)) = \operatorname{diag}(1.3093, 1.6659)$.
>
> Check: $\frac{(0.7353 - 1)^2}{1.3093} + \frac{(0.4412 - 0.9454)^2}{1.6659} = 0.0535 + 0.1526 = 0.2061 \le 1$. Area ratio: $\sqrt{1.3093\cdot 1.6659/5} \approx 0.6605$.

> **Solution 7.14**
>
> (a) At $x = (1.5, 0)$ with $P = 0.09I$: $f_1(x) = 1.25$, $g_1 = (3, 0)$, $\sqrt{g_1^TPg_1} = 0.9$, and $1.25 - 0.9 = 0.35 > 0$. So every point of $\mathcal{E}$ violates $f_1 \le 0$: the problem is infeasible. Independently, $f_2(x) = 0.5$, $g_2 = (-1, 0)$, $\sqrt{g_2^TPg_2} = 0.3$, and $0.5 - 0.3 = 0.2 > 0$: every point of $\mathcal{E}$ also violates $f_2$. Geometrically, $\mathcal{E}$ lies in $1.2 \le z_1 \le 1.8$, outside the unit disk and to the left of $z_1 = 2$.
>
> (b) With $P = I$: $1.25 - 3 < 0$ and $0.5 - 1 < 0$. No certificate yet; the method performs a constraint iteration, for instance with $f_1$ at depth $\alpha = 1.25/3 \approx 0.4167$, keeping $z_1 \le 1.5 - \frac{1.25}{3} \approx 1.0833$.
>
> (c) Infeasible: $f_2 \le 0$ needs $x_1 \ge 2$, while $f_1 \le 0$ needs $x_1 \le 1$.

> **Solution 7.15**
>
> (a) A positive semidefinite matrix has nonnegative diagonal entries ($e_i^TMe_i \ge 0$), so $\Sigma_{ii} - x_i \ge 0$. With $x \ge 0$, the feasible set lies in the box $\prod_i[0, \Sigma_{ii}]$. The smallest ball containing the box has center $d/2$ and radius $\|d\|_2/2$, where $d = (\Sigma_{11}, \ldots, \Sigma_{nn})$: every corner is at distance exactly $\|d\|_2/2$ from the center, and any ball containing the two opposite corners $0$ and $d$ has diameter at least $\|d\|_2$.
>
> (b) The objective $-\mathbf{1}^Tx$ is linear with gradient $-\mathbf{1}$. For $\max_i(-x_i)$, any $-e_j$ with $j$ achieving the maximum. For $\lambda_{\max}(M(x))$ with $M(x) = \operatorname{diag}(x) - \Sigma$: let $v$ be a unit eigenvector for the largest eigenvalue. For every $z$, $\lambda_{\max}(M(z)) \ge v^TM(z)v = v^TM(x)v + \sum_i(z_i - x_i)v_i^2 = \lambda_{\max}(M(x)) + \sum_i v_i^2(z_i - x_i)$, so $g = (v_1^2, \ldots, v_n^2)$ is a subgradient.
>
> (c) $M(2, 2) = \begin{bmatrix} 0 & -1\\ -1 & 0\end{bmatrix}$, with $\lambda_{\max} = 1 > 0$ (infeasible) and $v = (1, -1)/\sqrt2$, so $g = (\frac12, \frac12)$. The feasibility cut $\frac12(z_1 - 2) + \frac12(z_2 - 2) + 1 \le 0$ is $z_1 + z_2 \le 2$.
>
> (d) Put $u_i = 2 - x_i$. Then $\Sigma - \operatorname{diag}(x) = \begin{bmatrix} u_1 & 1\\ 1 & u_2\end{bmatrix}$, which is positive semidefinite exactly when $u_1 \ge 0$, $u_2 \ge 0$ and $u_1u_2 \ge 1$ (diagonal entries and determinant nonnegative). By AM–GM, $u_1 + u_2 \ge 2\sqrt{u_1u_2} \ge 2$, so $x_1 + x_2 = 4 - (u_1 + u_2) \le 2$, with equality at $u = (1, 1)$, $x = (1, 1)$. The optimal value is 2. The cut of part (c) passes exactly through the optimum.
>
> (e) $d = (2, 2)$: the initial ball has center $(1, 1)$ and radius $\sqrt2$, so $P = 2I$. The center $(1, 1)$ is feasible: $x \ge 0$ and $\Sigma - I = \begin{bmatrix} 1 & 1\\ 1 & 1\end{bmatrix}$ has eigenvalues 0 and 2. With $g_0 = (-1, -1)$, $\sqrt{g_0^TPg_0} = \sqrt{2\cdot 2} = 2$, so the minimum of $-\mathbf{1}^Tx$ is at least $-2 - 2 = -4$. Hence the optimal value of the SDP lies in $[2, 4]$ after one iteration. For "1% accuracy" one would stop when $u_k - l_k \le 0.01|u_k|$.

> **Solution 7.16**
>
> (a) A disk centered at 0 with radius $\rho$ contains the disk of center $c$ and radius $R$ iff its farthest point, $c + Rc/\|c\|_2$ (or any boundary point if $c = 0$), is within $\rho$: iff $\|c\|_2 + R \le \rho$, by the triangle inequality. So $\rho = \max_i(\|c_i\|_2 + R_i) = \max(2,\ 5,\ \sqrt5 + 1.5) = 5$.
>
> (b) At $z = 0$ the values $\|z - c_i\|_2 - R_i$ are $-2$, $1$ and $\sqrt5 - 1.5 \approx 0.736$, so $f(0) = 1$, from $B_2$. A subgradient is the gradient of $\|z - c_2\|_2$, $g = (z - c_2)/\|z - c_2\|_2 = (-1, 0)$. The deep cut $g^T(w - 0) + f(0) \le 0$ is $w_1 \ge 1$, and indeed $B_2$ lies in $w_1 \ge 1$.
>
> (c) $P = 25I$, $\sqrt{g^TPg} = 5$, $\alpha = 0.2$. $\tilde g = (-0.2, 0)$, $P\tilde g = (-5, 0)$. $\frac{1 + 2(0.2)}{3} = \frac{1.4}{3}$, so $x^+ = (\frac73, 0)$. Scale $\frac{4(1 - 0.04)}{3} = 1.28$, rank-one coefficient $\frac{2(1.4)}{3(1.2)} = \frac79$: $P^+ = 1.28\big(25I - \frac79\operatorname{diag}(25, 0)\big) = \operatorname{diag}(\frac{64}{9}, 32)$.
>
> (d) At $(\frac73, 0)$ the values are $\frac13$, $-\frac43$ and $\|(\frac43, -2)\|_2 - 1.5 = \frac{2\sqrt{13}}{3} - 1.5 \approx 0.904$. The largest is from $B_3$, which gives the next cut. The intersection is nonempty: $(1.5, 1)$ is at distance $\approx 1.803$ from $c_1$ and from $c_2$ (both $\le 2$) and $\approx 1.118$ from $c_3$ ($\le 1.5$).

> **Solution 7.17**
>
> (a) $\|w\|_2 = \frac{1}{\sqrt2}$. For $(1, 2)$: $|\frac12 + 1 - \frac12| = 1$, distance $\sqrt2 \approx 1.4142$. For $(-1, 0)$: $|-\frac12 - \frac12| = 1$, distance $1.4142$. For $(0, -2)$: $|-1 - \frac12| = 1.5$, distance $1.5\sqrt2 \approx 2.1213$.
>
> (b) The constraints give $w^Tx_1 + b \ge 1$ and $-(w^Tx_2 + b) \ge 1$. Adding them eliminates $b$: $w^T(x_1 - x_2) \ge 2$. By Cauchy–Schwarz, $2 \le \|w\|_2\|x_1 - x_2\|_2 = 2\sqrt2\,\|w\|_2$, so $\|w\|_2 \ge \frac{1}{\sqrt2}$. The line of Worked example 7.8 attains this and satisfies all three constraints, so it is optimal.

> **Solution 7.18**
>
> (a) After $k$ queries the arc has width $180°/2^k$, and its center is within half the width of $\theta_{\mathrm{true}}$. We need $180/2^k \le 2$, i.e. $2^k \ge 90$: $k = 7$ queries ($2^7 = 128$).
>
> (b) The arc is $(67.5°, 78.75°)$ with center $73.125°$. Query direction $163.125°$: $\cos(70° - 163.125°) = \cos(-93.125°) < 0$, label $-1$, which excludes $(73.125°, 253.125°)$. New arc $(67.5°, 73.125°)$, center $70.3125°$, now within $0.3125°$ of the truth.
>
> (c) A query in direction $\phi$ is informative only if its boundary line, the directions $\phi \pm 90°$, cuts through the arc. That happens for a set of $\phi$ of total measure $2 \times 11.25° = 22.5°$ out of $360°$: probability $\frac{1}{16} = 0.0625$. Fifteen random queries out of sixteen are wasted, while the active query is always informative.

## 7.11 Summary

The ellipsoid method is a cutting-plane method that refuses to remember its cuts. It keeps a single ellipsoid $\mathcal{E}(x, P) = \{z \mid (z - x)^TP^{-1}(z - x) \le 1\}$ known to contain a solution, queries its center, and replaces the half-ellipsoid that survives the cut by the smallest ellipsoid containing it. That minimum-volume ellipsoid has a closed form, derived by mapping the ellipsoid to the unit ball, solving a three-parameter problem whose answer touches the half-ball at its tip and along its rim, and mapping back. The update costs $O(n^2)$ operations and storage, independent of the iteration count.

Each step multiplies the volume by $r_n < e^{-1/(2n)}$, whatever the shape of the ellipsoid. Since no nearly optimal point is ever discarded and a ball of radius $\epsilon/G$ around a minimizer consists of nearly optimal points, the volume cannot fall below that ball's volume, and this yields the iteration bound $2n^2\ln(RG/\epsilon)$: logarithmic in the accuracy, quadratic in the dimension, about $0.72/n^2$ bits per subgradient. In practice the method is slow but steady. Deep cuts, using an upper bound on $f^\star$ or a violated constraint, shrink the volume further; constraint cuts also certify infeasibility when $\alpha > 1$. The method needs only cutting-planes, so it also finds fixed points of nonexpansive maps and zeros of monotone operators. In active learning, the labels of an expert are the oracle, the version space of consistent classifiers is the localization set, and querying the point nearest the current decision boundary makes every cut nearly neutral.

- Ellipsoid: semi-axes $\sqrt{\lambda_i(P)}$, volume $\beta_n\sqrt{\det P}$, $\max_{z \in \mathcal{E}}g^Tz = g^Tx + \sqrt{g^TPg}$.
- Neutral update: $x^+ = x - \frac{1}{n + 1}P\tilde g$, $P^+ = \frac{n^2}{n^2 - 1}\big(P - \frac{2}{n + 1}P\tilde g\tilde g^TP\big)$, $\tilde g = g/\sqrt{g^TPg}$; equivalently $H^+ = (1 - \frac{1}{n^2})(H + \frac{2}{n - 1}\tilde g\tilde g^T)$.
- Volume: $r_n = (\frac{n}{n + 1})^{(n+1)/2}(\frac{n}{n - 1})^{(n-1)/2} < e^{-1/(2n)}$; the diameter may grow, the ellipsoids are not nested, and $f(x^{(k)})$ is not monotone.
- Bound: $f_{\mathrm{best}} - f^\star \le \epsilon$ within $2n^2\ln(RG/\epsilon)$ iterations; $n = 1$ is bisection.
- Stopping: $f^\star \ge f(x^{(k)}) - \sqrt{g^{(k)T}P^{(k)}g^{(k)}}$; stop when $u_k - l_k \le \epsilon$.
- Deep cut with depth $\alpha = h/\sqrt{g^TPg}$: $x^+ = x - \frac{1 + n\alpha}{n + 1}P\tilde g$, $P^+ = \frac{n^2(1 - \alpha^2)}{n^2 - 1}\big(P - \frac{2(1 + n\alpha)}{(n + 1)(1 + \alpha)}P\tilde g\tilde g^TP\big)$; empty if $\alpha > 1$; valid down to $\alpha = -\frac1n$.
- Constraints: objective cut at feasible points, feasibility cut at infeasible ones; infeasible if $f_j(x^{(k)}) > \sqrt{g_j^TP^{(k)}g_j}$.
- Active learning: version space $\{w \mid y_iw^Tx_i \ge 0\}$; query $\operatorname{argmin}_i|x_i^Tw_{\mathrm{center}}|$; a query orthogonal to the center gives a neutral cut whatever the label.

## Sources

- Stanford EE364b, Convex Optimization II, course website: [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/).
- S. Boyd, *Ellipsoid Method*, notes for EE364b (April 1, 2018; taken from Boyd and Barratt, *Linear Controller Design: Limits of Performance*, edited by S. Boyd, J. Skaf and N. Moehle): Section 1 (basic algorithm, bisection for $n = 1$, update formulas (1)–(2), proof of convergence, interpretation, stopping criteria, Hessian form), Section 2 (deep-cut algorithm), Section 3 (constraints and stopping), Section 4 (numerical examples), Section 5 (fixed points of nonexpansive operators, zeros of monotone operators), Appendix A (history). Used in Sections 7.1, 7.3–7.8. The Hessian-form left-hand side printed as $P^+$ in the notes is corrected to $H^+$ following the slides.
- EE364b lecture slides, *Ellipsoid Method* (27 pages): history and properties (pages 2–3, 6), the four-step algorithm (4–5), the update and its Hessian form (8–10), simple stopping criterion (11), basic algorithm (12), interpretation as space dilation (13), PWL example (14–17), proof of convergence (18–20), interpretation of complexity and $0.72/n^2$ bits (21–22), deep cuts (23–24), inequality constraints and stopping criteria (25–27). Used in Sections 7.1, 7.3–7.7.
- M. Pilanci, *Active Learning*, EE364b lecture slides (updated April 23, 2025): linear classifiers, separating hyperplanes, margin, hard-margin SVM (pages 2–6), active learning and strategies (7–8), active learning via cutting planes, the query rule and the volume reduction (9–12), margin constraints (13), references including U. Louche and L. Ralaivola, "From cutting planes algorithms to compression schemes and active learning", IJCNN 2015. Used in Section 7.9.
- S. Boyd, J. Duchi and M. Pilanci, *Exercises for EE364b*: Exercise 5.4 (minimum-volume ellipsoid covering a half-ellipsoid; Theorem 7.2 follows part (a) with an original complete proof, Section 7.3's reduction follows part (b), Exercise 6 is adapted from part (b) and Exercise 7 relates to part (c)), Exercise 5.5 (intersection of Euclidean balls; Exercise 16 is adapted from it with small original data) and Exercise 5.6 (ellipsoid method for an SDP; Exercise 15 is adapted from it with a 2 by 2 instance).
- The proofs of Theorems 7.1, 7.2 and 7.4 (the series argument), the deep-cut derivation, all worked examples, the reproduction of the piecewise-linear experiment (Figure 7.3), the ellipsoid version of active learning and its experiment (Figure 7.5), and Exercises 1–5, 8–14, 17 and 18 are original to this book. Every number in them is recomputed by the chapter's verification script.
- Supplementary (beyond the course): R. G. Bland, D. Goldfarb and M. J. Todd, "The ellipsoid method: a survey", *Operations Research* 29(6), 1981 (deep and shallow cuts). M. Grötschel, L. Lovász and A. Schrijver, *Geometric Algorithms and Combinatorial Optimization*, Springer, 1988, Chapter 3. L. G. Khachiyan, "A polynomial algorithm in linear programming", *Soviet Mathematics Doklady* 20, 1979. F. John, "Extremum problems with inequalities as subsidiary conditions", 1948 (uniqueness of minimum-volume ellipsoids, used only in the symmetry remark of Section 7.3).
