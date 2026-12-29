## 13.1 Counting nonzeros is the thing we want, and the thing we cannot do

A radio engineer has a ring of 200 possible antenna elements and a list of beam-shape specifications. Every choice of element weights $x \in \mathbb{R}^{200}$ that meets the specifications is acceptable, but each element that is switched on costs hardware, power and calibration time. The honest question is not "which weights meet the specification?" but "which weights meet it while using the *fewest elements*?" The number of elements in use is the number of nonzero entries of $x$.

A statistician faces the same question in different clothes. She has $n = 1000$ candidate explanatory variables and wants a model that explains the data using only a handful of them. A signal-processing engineer measures $m = 200$ numbers from a signal with $n = 1000$ samples that he knows has only $30$ nonzero entries, and wants the signal back. A fund manager pays a flat fee for every asset she buys, however little she buys of it, and wants low risk with few positions. In every case the quantity to control is

$$
\operatorname{card}(x) = \text{the number of nonzero entries of } x \in \mathbb{R}^n ,
$$

the **cardinality** of $x$. Counting is trivial. *Optimising* with a count in the objective or in a constraint is not: the count jumps from $0$ to $1$ the instant an entry leaves zero, so it has none of the smoothness or convexity that made the problems of the earlier chapters tractable.

This chapter, which follows Stanford EE364b's two lectures on $\ell_1$-norm methods for convex-cardinality problems (Part I and Part II), tells one story in four moves.

1. Problems with $\operatorname{card}$ are *hard* in general, but they are exactly as hard as "a convex problem and a combinatorial choice of which entries are zero". We make that precise in Section 13.2 and catalogue the problems that have this shape in Section 13.3.
2. The **$\ell_1$ heuristic** replaces $\operatorname{card}(x)$ by $\gamma\|x\|_1$. The result is convex, so it is easy, and it tends to produce sparse answers. Sections 13.4 and 13.5 explain how it works and, more importantly, *why* it is the natural replacement: it is the convex relaxation of a Boolean problem and also the convex envelope of cardinality.
3. The heuristic can be sharpened: weights (Section 13.6), repeated re-weighting (Section 13.7), and difference operators that turn "few nonzeros" into "few jumps", the idea behind total-variation reconstruction (Section 13.9). Section 13.10 reports what is known about exact recovery.
4. The same idea lifts from vectors to matrices, with rank in place of cardinality, the nuclear norm or the trace in place of $\ell_1$ (Section 13.11), and from single entries to blocks of entries (Section 13.12). Sections 13.13 and 13.14 apply the methods to sparse covariance-inverse estimation and to portfolio selection with fixed costs.

Throughout, $\|x\|_1 = \sum_i |x_i|$, $\|x\|_\infty = \max_i |x_i|$, $\mathbf{1}$ is the vector of all ones, and $\preceq$ between vectors is the componentwise inequality. We write $(t)_+ = \max(t, 0)$ and $(t)_- = \max(-t, 0)$, so that $t = (t)_+ - (t)_-$ and $|t| = (t)_+ + (t)_-$.

## 13.2 Cardinality and convex-cardinality problems

### What the function card looks like

For a single number, $\operatorname{card}(t) = 0$ if $t = 0$ and $1$ otherwise. For a vector it is separable, $\operatorname{card}(x) = \sum_{i=1}^n \operatorname{card}(x_i)$. Its graph on the real line is a single point at the origin and the constant $1$ everywhere else: it is not continuous, not convex and not concave.

It does have one mild property, but only on the nonnegative orthant. A function $f$ is *quasiconcave* if $f(\theta x + (1 - \theta)y) \geq \min\{f(x), f(y)\}$ for all $\theta \in [0, 1]$. The EE364b lecture records the property of card in the form $\operatorname{card}(x + y) \geq \min\{\operatorname{card}(x), \operatorname{card}(y)\}$ for $x, y \succeq 0$; the proof below covers both the sum and the convex combination.

> **Fact 13.1 (card is quasiconcave on the nonnegative orthant, but not on $\mathbb{R}^n$)**
>
> If $x \succeq 0$ and $y \succeq 0$, then $\operatorname{card}(x + y) \geq \min\{\operatorname{card}(x), \operatorname{card}(y)\}$, and likewise $\operatorname{card}(\theta x + (1 - \theta)y) \geq \min\{\operatorname{card}(x), \operatorname{card}(y)\}$ for $0 < \theta < 1$. For vectors of arbitrary sign this can fail.

**Proof.** If $x_i \geq 0$ and $y_i \geq 0$ then $x_i + y_i \neq 0$ exactly when $x_i \neq 0$ or $y_i \neq 0$: nonnegative numbers cannot cancel. So the support of $x + y$ is the *union* of the supports of $x$ and $y$, hence $\operatorname{card}(x + y) \geq \max\{\operatorname{card}(x), \operatorname{card}(y)\} \geq \min\{\operatorname{card}(x), \operatorname{card}(y)\}$. The same argument applies to $\theta x$ and $(1 - \theta)y$, which have the supports of $x$ and $y$. For arbitrary signs, take $n = 1$, $x = 1$, $y = -1$: then $\operatorname{card}(x + y) = 0 < 1 = \min\{\operatorname{card}(x), \operatorname{card}(y)\}$. ∎

Quasiconcavity is the *wrong* kind of convexity for minimisation: minimising a quasiconcave function tends to push solutions to extreme points, which is where sparse points live. Beyond this, $\operatorname{card}$ has no convexity properties.

### Convex-cardinality problems

> **Definition 13.1 (convex-cardinality problem)**
>
> A *convex-cardinality problem* is an optimisation problem that would be convex except for the appearance of $\operatorname{card}$ in the objective or in the constraints.

With $C$ a convex set and $f$ a convex function, the two basic examples are

$$
\begin{aligned}
&\text{minimize } \operatorname{card}(x) \quad \text{subject to } x \in C \qquad &&\text{(minimum cardinality)}\\
&\text{minimize } f(x) \quad \text{subject to } x \in C,\ \operatorname{card}(x) \leq k \qquad &&\text{(cardinality constrained)}
\end{aligned}
$$

and the variations are obvious: bound $f(x)$ and minimise $\operatorname{card}$, or minimise the sum $f(x) + \lambda \operatorname{card}(x)$. Each of the applications of Section 13.3 is one of these shapes.

### Why a fixed sparsity pattern makes the problem easy

Suppose somebody tells you *which* entries of $x$ are zero, the **sparsity pattern**, as a subset $Z \subseteq \{1, \ldots, n\}$. Then the constraints $x_i = 0$ for $i \in Z$ are linear equalities, so the problem

$$
\text{minimize } f(x) \quad \text{subject to } x \in C,\ x_i = 0 \ (i \in Z)
$$

is an ordinary convex problem (and its cardinality is at most $n - |Z|$). The hard part is the choice of $Z$. There are $2^n$ patterns, so one can in principle solve $2^n$ convex problems and keep the best feasible answer. The lecture's verdict is blunt: this is possibly practical for $n \leq 10$ and not practical beyond $n \approx 15$.

> **Worked example 13.1: how fast $2^n$ grows**
>
> Suppose one convex problem takes one millisecond, which is optimistic. For $n = 10$ there are $2^{10} = 1024$ patterns, about one second. For $n = 20$ there are $2^{20} = 1\,048\,576$ patterns: $1048.6$ seconds, about $17.5$ minutes. For $n = 30$ there are $2^{30} = 1\,073\,741\,824$ patterns, which is $1.07 \times 10^6$ seconds, about $12.4$ days. Each ten extra variables multiplies the work by $1024$.
>
> If we only look at patterns with exactly $k = 5$ nonzeros among $n = 100$ entries, as in a regressor-selection problem, there are $\binom{100}{5} = 75\,287\,520$ of them: about $20.9$ hours at one millisecond each. This is why "try all subsets" is not an algorithm but a definition.

Exhaustive search is also what *branch-and-bound* reduces to in the worst case. Chapter 16 develops branch-and-bound; the lecture notes only that it can work on particular instances, "with some luck", and that in the worst case it checks all, or many, of the $2^n$ patterns.

### Hardness

Why is the general problem really hard, and not merely expensive for a naive method? Because every Boolean linear program is a convex-cardinality problem. A Boolean LP is

$$
\text{minimize } c^T x \quad \text{subject to } Ax \preceq b,\ x_i \in \{0, 1\},
$$

and it contains 3-SAT and the travelling salesman problem. Now observe that

$$
\operatorname{card}(x) + \operatorname{card}(\mathbf{1} - x) \leq n \iff x_i \in \{0, 1\} \text{ for all } i .
$$

**Why.** For each coordinate, $\operatorname{card}(x_i) + \operatorname{card}(1 - x_i)$ equals $1$ if $x_i \in \{0, 1\}$ (exactly one of $x_i$ and $1 - x_i$ is zero) and equals $2$ otherwise (neither is zero). Summing $n$ terms, the total is $\leq n$ precisely when no coordinate contributes $2$. So the Boolean LP is the convex-cardinality problem "minimise $c^T x$ subject to $Ax \preceq b$, $\operatorname{card}(x) + \operatorname{card}(\mathbf{1} - x) \leq n$", and the general convex-cardinality problem is at least as hard as every Boolean LP, hence NP-hard.

> **Key idea: where the difficulty lives**
>
> A convex-cardinality problem is a convex problem plus a *combinatorial* choice of support. Fixing the support removes the difficulty entirely; guessing the support well is the whole game. The rest of this chapter is about guessing supports with convex optimisation.

## 13.3 A catalogue of convex-cardinality problems

Before we attack the problems, here is the gallery that motivates it. Each entry is a real design or estimation question whose natural form contains $\operatorname{card}$.

**Sparse design.** Find the sparsest design vector that satisfies a set of specifications:

$$
\text{minimize } \operatorname{card}(x) \quad \text{subject to } x \in C .
$$

A zero entry simplifies the design or marks a component that is not needed. The lecture lists FIR filter design (zero coefficients reduce hardware), antenna array beamforming (zero coefficients are unneeded elements), truss design (zero coefficients are bars that can be omitted) and wire sizing (zero coefficients are wires that are not needed).

**Sparse modelling and regressor selection.** Fit a vector $b \in \mathbb{R}^m$ as a linear combination of $k$ regressors chosen from $n$ possible ones (the columns of $A \in \mathbb{R}^{m \times n}$):

$$
\text{minimize } \|Ax - b\|_2 \quad \text{subject to } \operatorname{card}(x) \leq k .
$$

This gives a $k$-term model and chooses the subset of $k$ regressors that together best explain $b$. In principle one tries all $\binom{n}{k}$ subsets. Variations: minimise $\operatorname{card}(x)$ subject to $\|Ax - b\|_2 \leq \epsilon$, or minimise $\|Ax - b\|_2 + \lambda \operatorname{card}(x)$.

**Sparse signal reconstruction.** Estimate a signal $x$ from noisy measurements $y = Ax + v$ with $v \sim \mathcal{N}(0, \sigma^2 I)$, where $A$ is known, $v$ is not, and the prior information is $\operatorname{card}(x) \leq k$. The maximum-likelihood estimate solves "minimise $\|Ax - y\|_2$ subject to $\operatorname{card}(x) \leq k$", which is regressor selection again. (With Gaussian noise, maximising the likelihood is minimising the squared residual.)

**Estimation with outliers.** Suppose the measurements are $y_i = a_i^T x + v_i + w_i$ for $i = 1, \ldots, m$, where $v_i \sim \mathcal{N}(0, \sigma^2)$ are independent noises and the *only* assumption about $w$ is that it is sparse: $\operatorname{card}(w) \leq k$. The set $B = \{i : w_i \neq 0\}$ is the set of bad measurements, the outliers. The maximum-likelihood estimate solves

$$
\text{minimize } \sum_{i \notin B} (y_i - a_i^T x)^2 \quad \text{subject to } |B| \leq k
$$

over $x$ and $B \subseteq \{1, \ldots, m\}$, which is the same as

$$
\text{minimize } \|y - Ax - w\|_2^2 \quad \text{subject to } \operatorname{card}(w) \leq k .
$$

The second form is the useful one: $w$ is an extra variable that absorbs the outlying residuals, and we pay for each one that is used.

**Minimum number of violations.** Given convex inequalities $f_1(x) \leq 0, \ldots, f_m(x) \leq 0$ and $x \in C$, choose $x$ to violate as few of them as possible:

$$
\text{minimize } \operatorname{card}(t) \quad \text{subject to } f_i(x) \leq t_i,\ i = 1, \ldots, m,\ x \in C,\ t \succeq 0 .
$$

The slack $t_i$ is positive only if inequality $i$ is violated. Deciding whether *zero* inequalities need to be violated is an easy convex feasibility problem; the difficulty is that, when they cannot all hold, we have to decide which to give up.

**Linear classifier with fewest errors.** Given data $(x_1, y_1), \ldots, (x_m, y_m) \in \mathbb{R}^n \times \{-1, 1\}$, we seek an affine classifier $y \approx \operatorname{sign}(w^T x + v)$. Point $i$ is misclassified when $y_i(w^T x_i + v) \leq 0$. To minimise the number of errors:

$$
\text{minimize } \operatorname{card}(t) \quad \text{subject to } y_i(w^T x_i + v) + t_i \geq 1,\ i = 1, \ldots, m ,
$$

with variables $w, v, t$ (the right-hand side $1$ rather than $0$ uses the homogeneity of the classifier in $(w, v)$: we can always scale $(w, v)$ up, so "positive" and "at least $1$" are the same up to scale). The count of nonzeros in $t$ is the number of points that fail to reach the margin $1$.

**Smallest set of mutually infeasible inequalities.** Given a set of convex inequalities $f_1(x) \leq 0, \ldots, f_m(x) \leq 0$ that cannot all hold, find the smallest subset that is still infeasible. A certificate of infeasibility is a vector $\lambda \succeq 0$ with

$$
g(\lambda) = \inf_x \sum_{i=1}^m \lambda_i f_i(x) \geq 1 ,
$$

and the set of inequalities with $\lambda_i \neq 0$ is infeasible (we prove this in Section 13.8). To find the smallest such subset we solve

$$
\text{minimize } \operatorname{card}(\lambda) \quad \text{subject to } g(\lambda) \geq 1,\ \lambda \succeq 0
$$

(assuming suitable constraint qualifications, so that infeasibility always has a certificate of this kind).

**Portfolio investment with linear and fixed costs.** We spend a budget $B$ on dollar amounts $x_i \geq 0$ of asset $i$. The trading fee is a *fixed cost* $\beta$ for each asset actually bought, plus a *linear cost* $\alpha^T x$. The budget constraint is $\mathbf{1}^T x + \beta \operatorname{card}(x) + \alpha^T x \leq B$. With mean returns $\mu$ and covariance $\Sigma$, minimise the risk subject to a minimum mean return:

$$
\begin{aligned}
\text{minimize } \quad & x^T \Sigma x\\
\text{subject to } \quad & \mu^T x \geq R_{\min},\ x \succeq 0,\\
& \mathbf{1}^T x + \beta \operatorname{card}(x) + \alpha^T x \leq B .
\end{aligned}
$$

Section 13.14 treats this one in detail.

**Piecewise-constant and piecewise-linear fitting.** Here the sparse object is not $x$ but its *differences*. Given a corrupted signal $x^{\text{cor}} \in \mathbb{R}^n$, fit a piecewise-constant signal $\hat x$ with at most $k$ jumps. Let $D \in \mathbb{R}^{(n-1) \times n}$ be the first-difference matrix with $1$ and $-1$ on the diagonal and superdiagonal, so that $(D\hat x)_i = \hat x_i - \hat x_{i+1}$. For $n = 5$,

$$
D = \begin{bmatrix} 1 & -1 & 0 & 0 & 0\\ 0 & 1 & -1 & 0 & 0\\ 0 & 0 & 1 & -1 & 0\\ 0 & 0 & 0 & 1 & -1\end{bmatrix} .
$$

The number of jumps of $\hat x$ is the number of nonzero entries of $D\hat x$, so the problem is

$$
\text{minimize } \|\hat x - x^{\text{cor}}\|_2 \quad \text{subject to } \operatorname{card}(D\hat x) \leq k .
$$

It becomes convex once the *locations* of the jumps are fixed. For a piecewise-linear signal with at most $k$ kinks, replace $D$ by the second-difference matrix $\nabla^2$ whose rows are $(\ldots, -1, 2, -1, \ldots)$:

$$
\text{minimize } \|\hat x - x^{\text{cor}}\|_2 \quad \text{subject to } \operatorname{card}(\nabla^2 \hat x) \leq k .
$$

A kink is a place where the slope changes, i.e. where the second difference is nonzero.

All of these problems share the structure of Section 13.2: fix the support and they are convex. The next section gives the replacement that makes the support choice automatic.

## 13.4 The $\ell_1$ heuristic

### The idea

The $\ell_1$ heuristic replaces cardinality by the $\ell_1$ norm. In the lecture's words, it is a simple heuristic that relies on the $\ell_1$-norm and "seems to work well", used for many years in many fields: sparse design, the LASSO and robust estimation in statistics, the support vector machine in machine learning, total-variation reconstruction in signal processing and geophysics, and compressed sensing.

> **Definition 13.2 ($\ell_1$ heuristic)**
>
> Replace $\operatorname{card}(z)$ by $\gamma \|z\|_1$, or add the regularisation term $\gamma\|z\|_1$ to the objective, where $\gamma > 0$ is a parameter used to achieve the desired sparsity. More sophisticated versions use weighted sums $\sum_i w_i |z_i|$, or $\sum_i w_i (z_i)_+ + \sum_i v_i (z_i)_-$, with positive weights $w, v$.

Applied to the two basic problems of Section 13.2:

$$
\begin{aligned}
\text{minimize card}(x),\ x \in C \quad &\leadsto \quad \text{minimize } \|x\|_1 \text{ subject to } x \in C ,\\
\text{minimize } f(x),\ x \in C,\ \operatorname{card}(x) \leq k \quad &\leadsto \quad \text{minimize } f(x) \text{ subject to } x \in C,\ \|x\|_1 \leq \beta ,
\end{aligned}
$$

or, in regularised form, "minimise $f(x) + \gamma\|x\|_1$ subject to $x \in C$". The parameters $\beta$ and $\gamma$ are *tuned*, adjusted until the answer has the cardinality you can afford, $\operatorname{card}(x) \leq k$. Both resulting problems are convex, so each tuning step is one cheap solve. When $C$ is a polyhedron, $\ell_1$ minimisation is a linear program: write $x = x^+ - x^-$ with $x^+, x^- \succeq 0$ and minimise $\mathbf{1}^T(x^+ + x^-)$.

### Polishing

The $\ell_1$ term does two jobs at once: it picks the support, and it *shrinks* the surviving entries towards zero (we see this in Worked example 13.3). The second effect is a distortion. The standard remedy is **polishing**:

1. Use the $\ell_1$ heuristic to find $\hat x$ with the required sparsity.
2. Fix the sparsity pattern of $\hat x$, that is, force all other entries to zero.
3. Re-solve the *original* convex problem (without the $\ell_1$ term) with that pattern, to obtain the final heuristic solution.

Step 3 is the "easy" problem of Section 13.2 with a pattern supplied by the heuristic. Whatever the $\ell_1$ term did to the magnitudes, the polished point is optimal for the chosen support.

### Why $\ell_1$ produces zeros: a first look

Take the simplest minimum-cardinality problem, where $C$ is a single hyperplane $\{x : a^T x = b\}$. Any $x$ with one nonzero entry $x_j$ must have $x_j = b/a_j$, so a solution with $\operatorname{card}(x) = 1$ exists whenever some $a_j \neq 0$.

> **Worked example 13.2: $\ell_1$ against $\ell_2$ on one equation**
>
> Let $a = (2, 1, 4)$ and $b = 4$, so $C = \{x \in \mathbb{R}^3 : 2x_1 + x_2 + 4x_3 = 4\}$.
>
> The $\ell_2$-minimal point is $x = a\,b/(a^T a) = \tfrac{4}{21}(2, 1, 4) = \tfrac{1}{21}(8, 4, 16)$, since $a^T a = 4 + 1 + 16 = 21$. All three entries are nonzero, so $\operatorname{card} = 3$. Its $\ell_1$ norm is $28/21 = 4/3$ and its $\ell_2$ norm is $4/\sqrt{21} \approx 0.873$.
>
> The $\ell_1$-minimal point: for any $x \in C$,
> $4 = a^T x = \sum_i a_i x_i \leq \sum_i |a_i||x_i| \leq \big(\max_i |a_i|\big) \|x\|_1 = 4\,\|x\|_1 ,$
> so $\|x\|_1 \geq 1$, with equality exactly when all the weight sits on the coordinate with the largest $|a_i|$. That is $x = (0, 0, 1)$: $\|x\|_1 = 1$ and $\operatorname{card} = 1$. The $\ell_1$ heuristic returns the sparsest point; the minimum-$\ell_2$ point is completely dense.
>
> A linear-programming solver agrees: it returns $(0, 0, 1)$.

The figure to build is the one every sparse-recovery text draws: expand a ball $\{x : \|x\|_p \leq r\}$ until it touches the constraint set. The $\ell_2$ ball is round and touches a line at a generic point, with every coordinate nonzero. The $\ell_1$ ball (a diamond in the plane, an octahedron in $\mathbb{R}^3$) has *corners on the coordinate axes*, and a generic line first meets the diamond at a corner, where one coordinate is zero.

<!-- visual:i13-1 -->

In the interactive, drag the coefficients of the line $a_1 x_1 + a_2 x_2 = b$. Notice that the $\ell_1$ minimiser sits on an axis for almost every line, whereas the $\ell_2$ minimiser (the foot of the perpendicular from the origin) does so only when the line happens to be parallel to an axis. (The analogy to "a diamond touching a line" is only an analogy in two dimensions: in high dimension the ball has exponentially many corners and faces, and what makes recovery work is analysed in Section 13.10.)

### Regressor selection with the $\ell_1$ heuristic

The heuristic for $\operatorname{minimize}\ \|Ax - b\|_2$ subject to $\operatorname{card}(x) \leq k$ is:

1. Minimise $\|Ax - b\|_2 + \gamma\|x\|_1$.
2. Find the smallest value of $\gamma$ that gives $\operatorname{card}(x) \leq k$.
3. Fix the associated sparsity pattern, that is, the subset of selected regressors, and find the $x$ that minimises $\|Ax - b\|_2$ over that pattern (polishing).

The lecture compares this procedure, on a random instance with $A \in \mathbb{R}^{10 \times 20}$, against the exact trade-off curve of $\operatorname{card}(x)$ versus $\|Ax - b\|_2$ obtained by enumeration. That comparison, a heuristic judged against the truth on an instance small enough to enumerate, is the right way to evaluate any heuristic, and we repeat the discipline on the portfolio problem in Section 13.14.

To see all the mechanics with no distraction from linear algebra, take the special case $A = I$ (or, more generally, $A$ with orthonormal columns, so that $\|Ax - b\|_2^2 = \|x - A^T b\|_2^2 + \text{const}$; with $A = I$ this is the ordinary denoising problem). We use the squared residual with a factor $\tfrac12$, which is standard and smooth, and which traces out the same family of solutions as $\gamma$ varies.

### The scalar case: soft thresholding

The problem $\operatorname{minimize}\ \tfrac12 \|x - c\|_2^2 + \gamma\|x\|_1$ separates by coordinate, so consider one scalar problem $\operatorname{minimize}\ \tfrac12 (x - c)^2 + \gamma|x|$. The function is convex, and $x$ is optimal iff $0 \in (x - c) + \gamma\,\partial |x|$, where $\partial|x| = \{\operatorname{sign}(x)\}$ for $x \neq 0$ and $[-1, 1]$ for $x = 0$.

- If $x \neq 0$ the condition reads $x = c - \gamma\operatorname{sign}(x)$. This is consistent with $\operatorname{sign}(x) = \operatorname{sign}(c)$ exactly when $|c| > \gamma$, giving $x = c - \gamma\operatorname{sign}(c)$.
- If $x = 0$ the condition reads $c \in \gamma[-1, 1]$, i.e. $|c| \leq \gamma$.

Together: $x = \operatorname{sign}(c)\max(|c| - \gamma, 0) =: S_\gamma(c)$, the **soft-thresholding** operator. It sets small entries to zero and shrinks large ones by $\gamma$. (This is the proximal operator of $\gamma\|\cdot\|_1$ from Chapter 10; it is the inner step of every splitting method that handles an $\ell_1$ term.)

> **Worked example 13.3: a regularisation path and polishing**
>
> Let $c = (3, -1.5, 0.4, 2.2)$ and $A = I$, so $\hat x(\gamma) = S_\gamma(c)$ entrywise. How many nonzeros does the solution have as $\gamma$ grows?
>
> | $\gamma$ | $\hat x(\gamma)$ | card |
> |---|---|---|
> | 0 | $(3,\ -1.5,\ 0.4,\ 2.2)$ | 4 |
> | 0.5 | $(2.5,\ -1,\ 0,\ 1.7)$ | 3 |
> | 1.0 | $(2,\ -0.5,\ 0,\ 1.2)$ | 3 |
> | 1.5 | $(1.5,\ 0,\ 0,\ 0.7)$ | 2 |
> | 2.5 | $(0.5,\ 0,\ 0,\ 0)$ | 1 |
> | 3.0 | $(0,\ 0,\ 0,\ 0)$ | 0 |
>
> We want $\operatorname{card}(x) \leq 2$. The entries leave in order of $|c_i|$: $0.4$ first, then $1.5$, then $2.2$, then $3$. The *smallest* $\gamma$ with card at most $2$ is therefore $\gamma = 1.5$, giving $\hat x = (1.5, 0, 0, 0.7)$. The support is $\{1, 4\}$.
>
> The $\ell_1$ answer is biased: the entries $1.5$ and $0.7$ are each $1.5$ below the data $3$ and $2.2$. **Polishing:** fix the support $\{1, 4\}$ and minimise $\tfrac12\|x - c\|^2$ over vectors supported there; the minimiser is $x = (3, 0, 0, 2.2)$ with squared error $\|x - c\|^2 = 1.5^2 + 0.4^2 = 2.41$, compared with $6.91 = 1.5^2 + 1.5^2 + 0.16 + 1.5^2$ before polishing.
>
> Is $\{1, 4\}$ really the best support of size $2$? For $A = I$, the squared error of a support is the sum of squares of the omitted entries; omitting $\{2, 3\}$ gives $2.25 + 0.16 = 2.41$, the smallest of all six choices. Here the heuristic found the true optimum without enumerating anything. That is not luck: for $A = I$ (or orthonormal columns) soft thresholding always keeps the $k$ entries of largest magnitude, which is always the best support, so the $\ell_1$ heuristic plus polishing is *exact* in this special case. For a general $A$ it is only a heuristic, as the lecture's $10 \times 20$ comparison shows.

The same experiment is live in the second interactive: slide $\gamma$ and watch entries die one by one, while polishing restores the survivors to their unshrunk values.

<!-- visual:i13-2 -->

### LASSO and basis-pursuit denoising

For sparse signal reconstruction, $\operatorname{minimize}\ \|Ax - y\|_2$ subject to $\operatorname{card}(x) \leq k$, the $\ell_1$ heuristic gives "minimise $\|Ax - y\|_2$ subject to $\|x\|_1 \leq \beta$", known as the **LASSO**, or in penalised form "minimise $\|Ax - y\|_2 + \gamma\|x\|_1$", known as **basis-pursuit denoising**. The lecture's example has $n = 1000$ unknowns, $\operatorname{card}(x) = 30$ true nonzeros and only $m = 200$ random noisy measurements, with $A_{ij} \sim \mathcal{N}(0, 1)$. The $\ell_1$ reconstruction with $\gamma = 10^{-3}$ recovers the spike pattern; the $\ell_2$ reconstruction, which minimises $\|Ax - y\|_2 + \gamma\|x\|_2$ with the same $\gamma$, smears energy over all coordinates. This is the vector-sized version of the one-equation comparison of Worked example 13.2: with fewer measurements than unknowns, the $\ell_2$-type answer is dense and the $\ell_1$-type answer is sparse.

## 13.5 Why $\ell_1$? Relaxation and convex envelope

The $\ell_1$ heuristic is not an arbitrary convex penalty. Two independent derivations single it out.

### Interpretation 1: convex relaxation of a Boolean problem

Start with the minimum-cardinality problem on a bounded set:

$$
\text{minimize } \operatorname{card}(x) \quad \text{subject to } x \in C,\ \|x\|_\infty \leq R .
$$

The box constraint says every entry is at most $R$ in magnitude; if you know *any* bound of that kind, for instance from the physics of the problem, you can use it. Introduce a Boolean variable $z_i \in \{0, 1\}$ that is allowed to be $1$ when $x_i$ may be nonzero:

$$
\begin{aligned}
\text{minimize } \quad & \mathbf{1}^T z\\
\text{subject to } \quad & |x_i| \leq R z_i,\ i = 1, \ldots, n,\\
& x \in C,\ z_i \in \{0, 1\} .
\end{aligned}
$$

This is equivalent to the previous problem: if $z_i = 0$ then $|x_i| \leq 0$ forces $x_i = 0$; if $z_i = 1$ the constraint $|x_i| \leq R$ is the box bound that was already there. The best choice of $z$ for a given $x$ is $z_i = 1$ exactly when $x_i \neq 0$, so $\mathbf{1}^T z = \operatorname{card}(x)$. We now have a *mixed Boolean convex problem*, which is still hard. **Relax** $z_i \in \{0, 1\}$ to $z_i \in [0, 1]$:

$$
\begin{aligned}
\text{minimize } \quad & \mathbf{1}^T z\\
\text{subject to } \quad & |x_i| \leq R z_i,\ 0 \leq z_i \leq 1,\ i = 1, \ldots, n,\\
& x \in C .
\end{aligned}
$$

> **Theorem 13.1 (the relaxation is the $\ell_1$ heuristic)**
>
> The relaxed problem is equivalent to
> $\text{minimize } (1/R)\|x\|_1 \quad \text{subject to } x \in C,\ \|x\|_\infty \leq R ,$
> and its optimal value is a lower bound on the optimal value of the minimum-cardinality problem.

**Proof.** Fix a feasible $x$ (so $\|x\|_\infty \leq R$). The constraints on $z_i$ are $|x_i|/R \leq z_i \leq 1$. This interval is nonempty because $|x_i|/R \leq 1$, and the objective $\sum z_i$ is smallest when each $z_i$ takes its lower end $z_i = |x_i|/R$. The objective then equals $\sum_i |x_i|/R = (1/R)\|x\|_1$. Minimising over $x$ gives the equivalent problem stated. The relaxed problem has a *larger* feasible set than the Boolean one (we allow more values of $z$) and the same objective, so its minimum can only be lower: it is a lower bound. ∎

Two consequences are worth stating. First, the optimal value $p^\star$ of the cardinality problem is an integer, so $p^\star \geq \lceil (1/R)\|x^{\text{relax}}\|_1 \rceil$, where $x^{\text{relax}}$ solves the relaxation: the bound can be rounded up. Second, the bound depends on $R$: a larger $R$ makes the relaxation weaker.

> **Worked example 13.4: the relaxation bound as $R$ changes**
>
> Return to $C = \{x : 2x_1 + x_2 + 4x_3 = 4\}$ of Worked example 13.2. The true minimum cardinality is $1$ (the point $(0, 0, 1)$, which satisfies $\|x\|_\infty = 1 \leq R$ for any $R \geq 1$).
>
> For $R = 1$: the relaxed problem is $\operatorname{minimize}\ \|x\|_1$ over $C \cap \{\|x\|_\infty \leq 1\}$. The point $(0, 0, 1)$ is feasible and the earlier argument shows $\|x\|_1 \geq 1$, so the value is $1$: the bound is tight.
>
> For $R = 3/2$: the value is $\|x\|_1/R = 1/1.5 = 2/3$. For $R = 3$: the value is $1/3$. Rounding up, all three bounds say $p^\star \geq 1$, which is correct, because here any positive number rounds up to $1$. Once $R$ is large enough that the box no longer cuts into the $\ell_1$-minimal points, though, the unrounded bound $(1/R)\min\|x\|_1$ shrinks like $1/R$, and on a problem whose true cardinality is $20$ rather than $1$ such a bound can fall far below $20$ and be nearly worthless even after rounding. A good $R$ is as small as the problem allows.
>
> An LP solver reproduces the three values $1$, $2/3$, $1/3$, and also reproduces $1/3$ when we solve the relaxation in its original $(x, z)$ form with $R = 3$.

### Interpretation 2: the convex envelope

The second derivation says that $\|x\|_1/R$ is the *best possible* convex replacement of card on the box.

> **Definition 13.3 (convex envelope)**
>
> The *convex envelope* $f^{\text{env}}$ of a function $f$ on a set $C$ is the largest convex function that is an underestimator of $f$ on $C$: $g \leq f$ on $C$ and $g$ convex imply $g \leq f^{\text{env}}$.

Geometrically, its epigraph is the convex hull of the epigraph of $f$, and (under technical conditions) $f^{\text{env}} = (f^\ast)^\ast$, the conjugate of the conjugate. We do not need those descriptions; a direct argument suffices.

> **Theorem 13.2 (envelope of cardinality on a box)**
>
> On the box $\{x : \|x\|_\infty \leq R\}$, the convex envelope of $\operatorname{card}(x)$ is $(1/R)\|x\|_1$. In particular, for scalar $x$, $|x|$ is the envelope of $\operatorname{card}(x)$ on $[-1, 1]$.

**Proof.** *It is an underestimator.* If $x_i = 0$ then $|x_i|/R = 0 = \operatorname{card}(x_i)$; if $0 < |x_i| \leq R$ then $|x_i|/R \leq 1 = \operatorname{card}(x_i)$. Summing over $i$, $(1/R)\|x\|_1 \leq \operatorname{card}(x)$ on the box. It is convex because it is a norm scaled by a positive number.

*It is the largest.* Let $g$ be any convex underestimator of $\operatorname{card}$ on the box and let $x$ be in the box. Build a random vector $X$ with *independent* coordinates: $X_i = R\operatorname{sign}(x_i)$ with probability $p_i = |x_i|/R$ and $X_i = 0$ with probability $1 - p_i$. Then $\mathbb{E}[X_i] = p_i R \operatorname{sign}(x_i) = x_i$, so $\mathbb{E}[X] = x$, and $X$ takes only finitely many values (in the box), so $\mathbb{E}[X]$ is a convex combination of points of the box. By convexity of $g$ (Jensen's inequality for finite convex combinations) and then $g \leq \operatorname{card}$,
$$
g(x) = g(\mathbb{E}[X]) \leq \mathbb{E}[g(X)] \leq \mathbb{E}[\operatorname{card}(X)] = \sum_i \Pr(X_i \neq 0) = \sum_i p_i = \frac{1}{R}\|x\|_1 .
$$
So every convex underestimator lies below $(1/R)\|x\|_1$. ∎

(For $n = 1$ this is the picture of a convex combination of the two points $(0, 0)$ and $(R, 1)$ on the graph of $\operatorname{card}$: the value at $x = tR$ of the combination is $t$, the height of the straight line from the origin.)

<!-- visual:f13-1 -->

The figure shows the graph of $\operatorname{card}(t)$ on $[-1, 1]$ together with $|t|$ and with the rescaled envelope $|t|/R$ for a larger $R$. Notice that $|t|$ touches the graph at the three points $t = -1, 0, 1$ and nowhere else, and that doubling $R$ halves the slope: a larger box allows a flatter, weaker underestimator. This is the same degradation as the lower bound in Worked example 13.4.

> **Key idea: two roads to the same place**
>
> Minimising $(1/R)\|x\|_1$ is both the convex relaxation of the Boolean formulation and the minimisation of the convex envelope of cardinality over the box. Neither derivation claims the answer is *optimal* for cardinality, only that it is the optimal *convex surrogate with a lower-bound property*. The heuristic can still return a point far from the true minimum, and Section 13.7 shows an example where it does.

## 13.6 Weighted and asymmetric $\ell_1$ heuristics

The envelope argument required symmetric bounds $|x_i| \leq R$ with the *same* $R$ for every entry. Real problems have entries in different units and with different ranges, and the symmetric bound wastes information. Suppose we know, for each $i$, bounds on $x_i$ over the feasible set:

$$
x \in C \implies l_i \leq x_i \leq u_i .
$$

The best such values can be found by solving $2n$ convex problems: minimise and maximise each $x_i$ over $C$. There are three cases.

- If $u_i < 0$ or $l_i > 0$, then $x_i \neq 0$ for every $x \in C$: the entry contributes $1$ to the cardinality no matter what, and there is nothing to choose. (If $l_i = u_i = 0$ the entry is always zero and contributes $0$.)
- If $l_i < 0 < u_i$, the same proof as in Theorem 13.2, using the three points $l_i$, $0$, $u_i$ in place of $-R, 0, R$, shows that the convex envelope of $\operatorname{card}(x_i)$ on $[l_i, u_i]$ is the piecewise-linear function that equals $x_i/u_i$ for $x_i \geq 0$ and $x_i/l_i = (-x_i)/(-l_i)$ for $x_i < 0$.
- If $l_i = 0 < u_i$ (the entry can never be negative), the same argument with the two points $0$ and $u_i$ gives the envelope $x_i/u_i$ on $[0, u_i]$; there is no negative part, so the term $(x_i)_-/(-l_i)$ is simply omitted. Symmetrically, if $l_i < 0 = u_i$ the envelope is $(x_i)_-/(-l_i)$ and the positive-part term is omitted.

In compact form, with the convention that a term whose denominator is $0$ is omitted (its numerator is identically $0$ on the box),
$$
\operatorname{card}(x) \ \geq\ \sum_{i=1}^n \left(\frac{(x_i)_+}{u_i} + \frac{(x_i)_-}{-l_i}\right) \quad \text{on } \{l \preceq x \preceq u\}
$$
for the entries with $l_i \leq 0 \leq u_i$; each entry of the first case simply adds $1$.

The right-hand side is a convex surrogate *and* a lower bound for $\operatorname{card}(x)$, with an **asymmetric weighting**: positive entries are charged at rate $1/u_i$, negative ones at rate $1/(-l_i)$. Minimising it over $C$ is a convex (in fact LP-representable) problem whose optimal value, rounded up, is a lower bound on the minimum cardinality.

Why does this matter? The plain heuristic $\|x\|_1$ is not scale invariant: change the unit in which $x_1$ is measured and the answer changes. The weights $1/u_i$ make each entry's cost relative to *its own range*, which is exactly what the fixed-cost structure of the original problem asks (using an entry at all costs one unit, whatever its size).

> **Worked example 13.5: units matter for plain $\ell_1$ and not for the weighted version**
>
> Let $C = \{x \in \mathbb{R}^2 : x_1 + 10x_2 = 10,\ x \succeq 0\}$. This set is the segment from $(10, 0)$ to $(0, 1)$, so $u = (10, 1)$ and $l = (0, 0)$. Both endpoints have cardinality $1$.
>
> The plain heuristic charges $\|x\|_1 = x_1 + x_2$: $10$ at $(10, 0)$ and $1$ at $(0, 1)$. It *prefers* $(0, 1)$ only because $x_1$ happens to be measured in small units. Measure $x_1$ instead in a unit twenty times larger (so the new coordinate is $x_1' = x_1/20$ and the set becomes $20x_1' + 10x_2 = 10$): the first endpoint is now $(0.5, 0)$ with $\ell_1$ cost $0.5 < 1$, and the preference reverses, although the two designs are physically the same as before.
>
> The weighted surrogate is $x_1/u_1 + x_2/u_2 = x_1/10 + x_2$: its value is $1$ at *both* endpoints, and along the segment it equals $x_1/10 + (10 - x_1)/10 = 1$, constant. The surrogate sees what is true, that the two sparse designs are equally good, and its optimal value $1$ equals the true minimum cardinality.

Part of the practical advice that follows is simply that the choice of the weights, from bounds or from a previous solution, is where information about the problem enters the heuristic. The next section turns this into an algorithm.
## 13.7 The iterated weighted $\ell_1$ heuristic

### The algorithm

The weighted heuristic of the last section needed weights from bounds. The *iterated* version gets its weights from the previous answer. To minimise $\operatorname{card}(x)$ over $x \in C$:

```
w := 1
repeat
    minimize || diag(w) x ||_1  over x in C
    w_i := 1 / (eps + |x_i|)
```

The first pass is the basic $\ell_1$ heuristic, since all weights equal $1$. After that, an entry that came out small gets a large weight, which makes it expensive to keep, and an entry that came out large gets a small weight, which makes it cheap to keep. The effect is to *increase the relative weight on small entries*. The lecture reports that the loop typically converges in five or fewer steps and often gives a modest improvement (a reduction in $\operatorname{card}(x)$) over the basic $\ell_1$ heuristic. Here $\epsilon > 0$ is a small constant; it keeps the weights finite when an entry is exactly zero.

### Why this particular weight update?

The update is not guesswork. It is a standard "linearise the concave part" scheme applied to a smooth stand-in for cardinality.

**Step 1: reduce to $x \succeq 0$.** Write $x = x^+ - x^-$ with $x^+, x^- \succeq 0$ and replace $\operatorname{card}(x)$ by $\operatorname{card}(x^+) + \operatorname{card}(x^-)$. This changes nothing worth worrying about: if some coordinate had both $x_i^+ > 0$ and $x_i^- > 0$, subtracting $\min(x_i^+, x_i^-)$ from both leaves $x$ unchanged and lowers the cost. So at an optimum the supports are disjoint and the two cardinalities add to $\operatorname{card}(x)$. For the rest of this derivation we may therefore assume $x \succeq 0$.

**Step 2: a smooth surrogate.** For $z \geq 0$ use the approximation
$$
\operatorname{card}(z) \approx \log(1 + z/\epsilon) , \qquad \epsilon > 0 .
$$
For $z$ on a fixed scale and tiny $\epsilon$ this function is $0$ at $z = 0$ and climbs very steeply immediately, a smooth imitation of the jump of card. (After dividing by the constant $\log(1 + 1/\epsilon)$ it equals $1$ at $z = 1$. Dividing by a constant does not change which point minimises a sum, so we omit it.) The surrogate problem
$$
\text{minimize } \sum_{i=1}^n \log(1 + x_i/\epsilon) \quad \text{subject to } x \in C,\ x \succeq 0
$$
is *not convex*: $\log$ is concave. This is the price of a better approximation, and it explains why only a local solution can be hoped for.

**Step 3: linearise at the current point.** Let $x^{(k)}$ be the current iterate. A concave differentiable function lies *below* its tangent line, which in the present case reads, for every $z \geq 0$ and every $z_k \geq 0$,
$$
\log(1 + z/\epsilon) \ \leq\ \log(1 + z_k/\epsilon) + \frac{z - z_k}{\epsilon + z_k} .
$$
(The derivative of $\log(1 + z/\epsilon)$ is $1/(\epsilon + z)$.) Summing over coordinates, the true surrogate objective $F(x)$ is bounded above by the linear function
$$
F(x^{(k)}) + \sum_{i=1}^n \frac{x_i - x_i^{(k)}}{\epsilon + x_i^{(k)}} ,
$$
which agrees with $F$ at $x = x^{(k)}$. Minimising this upper bound over $C$ is a convex problem (a linear program if $C$ is a polyhedron):
$$
\text{minimize } \sum_{i=1}^n w_i x_i \quad \text{subject to } x \in C,\ x \succeq 0, \qquad w_i = \frac{1}{\epsilon + x_i^{(k)}} .
$$
(We dropped the constants.) Its solution is the next iterate. This is exactly the weighted $\ell_1$ step with $\|\operatorname{diag}(w)x\|_1 = \sum w_i x_i$ for $x \succeq 0$.

> **Theorem 13.3 (the iteration never increases the surrogate)**
>
> Let $F(x) = \sum_i \log(1 + x_i/\epsilon)$, and let $x^{(k+1)}$ minimise the linearised bound over $C \cap \{x \succeq 0\}$. Then $F(x^{(k+1)}) \leq F(x^{(k)})$.

**Proof.** Write $U_k(x)$ for the linear upper bound above. By the tangent inequality $F(x) \leq U_k(x)$ for all feasible $x$, with $F(x^{(k)}) = U_k(x^{(k)})$. Since $x^{(k+1)}$ minimises $U_k$ over the feasible set, which contains $x^{(k)}$,
$$
F(x^{(k+1)}) \leq U_k(x^{(k+1)}) \leq U_k(x^{(k)}) = F(x^{(k)}) . \qquad ∎
$$

The same argument covers the algorithm as written, for entries of either sign, without the splitting of Step 1: apply the tangent inequality with $z = |x_i|$ and $z_k = |x_i^{(k)}|$ to get $\sum_i \log(1 + |x_i|/\epsilon) \leq \text{const} + \sum_i w_i |x_i|$ with $w_i = 1/(\epsilon + |x_i^{(k)}|)$, equality at $x^{(k)}$. Minimising the right-hand side over $C$ is exactly the weighted step $\operatorname{minimize}\ \|\operatorname{diag}(w)x\|_1$, so $\sum_i \log(1 + |x_i^{(k)}|/\epsilon)$ never increases either.

This is the *majorise-minimise* principle: at each step we minimise a convex function that sits above the objective and touches it at the current point. What Theorem 13.3 proves is descent: the values $F(x^{(k)})$ form a nonincreasing sequence bounded below by $0$, so they converge. It does not prove that the iterates themselves converge, nor that their limit is a local minimum; the lecture's statement is the practical one, that repeating until convergence gives a local solution, and in any case not necessarily a global one. Descent of the surrogate is *not* descent of the true cardinality, which can increase in principle; what the lecture reports is that in practice it usually falls.

> **Worked example 13.6: one step that finds the sparse answer**
>
> Let $C = \{x \in \mathbb{R}^2 : x_1 + 2x_2 \geq 3,\ 2x_1 + x_2 \geq 4,\ x \succeq 0\}$. Which points have a single nonzero entry? On the $x_1$-axis the constraints demand $x_1 \geq 3$ and $x_1 \geq 2$, so $(3, 0)$ is feasible; on the $x_2$-axis they demand $x_2 \geq 3/2$ and $x_2 \geq 4$, so $(0, 4)$ is feasible. The minimum cardinality is $1$.
>
> *Basic $\ell_1$ heuristic.* Minimise $x_1 + x_2$ over $C$. The three vertices of $C$ are $(3, 0)$ with cost $3$, $(0, 4)$ with cost $4$ and the intersection of the two constraint lines, which solves $x_1 + 2x_2 = 3$, $2x_1 + x_2 = 4$: subtract twice the first from the second to get $-3x_2 = -2$, so $x_2 = 2/3$ and $x_1 = 3 - 4/3 = 5/3$. The cost there is $5/3 + 2/3 = 7/3 \approx 2.33$, the smallest. So the heuristic returns $x^{(0)} = (5/3, 2/3)$ with $\operatorname{card} = 2$, although a card-$1$ point exists.
>
> *One reweighting step* with $\epsilon = 1/10$. The weights are $w_1 = 1/(1/10 + 5/3) = 30/53$ and $w_2 = 1/(1/10 + 2/3) = 30/23$. The small entry $x_2$ is now charged more than twice as much as $x_1$. The weighted cost at each vertex:
>
> | vertex | weighted cost $w_1 x_1 + w_2 x_2$ | value |
> |---|---|---|
> | $(3, 0)$ | $90/53$ | $1.698$ |
> | $(5/3, 2/3)$ | $50/53 + 20/23$ | $1.813$ |
> | $(0, 4)$ | $120/23$ | $5.217$ |
>
> The minimum is at $(3, 0)$. One more pass gives weights $1/(1/10 + 3)$ and $1/(1/10)$, and the same vertex remains optimal: a fixed point, with $\operatorname{card} = 1$, the true minimum. The surrogate agrees: $F(x^{(0)}) = \log(1 + 50/3) + \log(1 + 20/3) \approx 4.909$ and $F(3, 0) = \log 31 \approx 3.434$, a decrease, as Theorem 13.3 promises.

The iteration is a local method, and local methods have local minima. The next example is the same problem made symmetric, so that nothing breaks the tie.

> **Worked example 13.7: a fixed point that is not optimal**
>
> Let $C = \{x \succeq 0 : x_1 + 2x_2 \geq 3,\ 2x_1 + x_2 \geq 3\}$. The point $(3, 0)$ is feasible ($3 \geq 3$ and $6 \geq 3$) so the minimum cardinality is $1$. The plain $\ell_1$ minimum is at the intersection of the two lines, $(1, 1)$, with cost $2$, cheaper than $(3, 0)$ with cost $3$.
>
> Reweight: $w = (1/(\epsilon + 1), 1/(\epsilon + 1))$, equal weights, so the weighted problem is the plain $\ell_1$ problem scaled by one constant. Its solution is again $(1, 1)$. The iteration has stopped at a card-$2$ point, a fixed point, even though $F(1, 1) = 2\log 11 \approx 4.796$ is larger than $F(3, 0) = \log 31 \approx 3.434$ for $\epsilon = 1/10$. The algorithm cannot see the better point, because the linearisation at $(1, 1)$ is blind to it.

So the heuristic is exactly that. It never makes the surrogate worse, it often finds something sparser, and it offers no certificate of optimality.

### A larger experiment

The lecture reports a random instance of "minimise $\operatorname{card}(x)$ over the polyhedron $\{x : Ax \preceq b\}$" with $A \in \mathbb{R}^{100 \times 50}$: the basic $\ell_1$ heuristic finds $x \in \mathbb{R}^{50}$ with $\operatorname{card}(x) = 44$; the iterated weighted heuristic finds $\operatorname{card}(x) = 36$; the global optimum, found by branch-and-bound, is $32$. (The branch-and-bound lecture, Chapter 16, revisits this instance, which it says is "the same example as used in the $\ell_1$-norm methods lecture", reports the minimum cardinality as $31$ and says the iterated heuristic needed $4$ LPs; the two lectures disagree by one on the optimum, and we only note that.)

We cannot enumerate $2^{50}$ patterns, but we can do the same experiment on a smaller random instance where enumeration is cheap. Take $A \in \mathbb{R}^{24 \times 12}$ and $b \in \mathbb{R}^{24}$ with independent standard normal entries (NumPy `default_rng(0)`). There are $2^{12} = 4096$ sparsity patterns, so we can find the true minimum cardinality by testing, pattern by pattern, whether the restricted system is feasible. Results:

| method | cardinality |
|---|---|
| basic $\ell_1$ heuristic (one LP) | 11 |
| iterated weighted $\ell_1$, passes 1 to 6 with $\epsilon = 0.01$ | 11, 7, 7, 6, 5, 5 |
| exhaustive search over 4096 patterns | 5 |

Here the iterated heuristic, after six LPs, finds the true optimum, while the basic heuristic returns a point with more than twice as many nonzeros. (This is a single random instance, an illustration rather than a statistic; "nonzero" means magnitude above $10^{-6}$.) Observe the shape of the path: the first reweighting step does most of the work (from $11$ to $7$), and the loop settles within a handful of passes, consistent with the lecture's remark that it typically converges in five or fewer steps.

<!-- visual:f13-2 -->

The figure draws the surrogate $\log(1 + z/\epsilon)$ for $\epsilon = 0.1$ against $\operatorname{card}(z)$ on $z \in [0, 3]$, together with the tangent line at $z_k = 1$. Notice that the curve is *concave* and lies under its tangent everywhere, which is the inequality behind Theorem 13.3, and that the tangent's slope $1/(\epsilon + z_k)$ is the new weight. Move the tangent point toward zero and the slope grows: that is how small entries get pushed down.

## 13.8 The catalogue again: what the heuristic does to each problem

Now apply the recipe "replace card by an $\ell_1$-type norm" to the remaining items of Section 13.3. Each yields a familiar convex problem.

### Estimation with outliers: the Huber function

From Section 13.3 the outlier problem is $\operatorname{minimize}\ \|y - Ax - w\|_2^2$ subject to $\operatorname{card}(w) \leq k$. The heuristic, with a factor $\tfrac12$ for convenience:

$$
\text{minimize } \tfrac12 \|y - Ax - w\|_2^2 + \gamma\|w\|_1 \quad \text{over } x, w .
$$

Minimise over $w$ first, for fixed $x$. The problem separates over $i$; with $r_i = y_i - a_i^T x$ it is the scalar problem $\min_w \tfrac12 (r_i - w)^2 + \gamma|w|$ of Section 13.4, solved by $w = S_\gamma(r_i)$. Substituting back gives the value
$$
\rho_\gamma(r) = \begin{cases} \tfrac12 r^2 & |r| \leq \gamma ,\\ \gamma|r| - \tfrac12\gamma^2 & |r| > \gamma .\end{cases}
$$
(Check: for $|r| \leq \gamma$ we have $w = 0$ and the value $\tfrac12 r^2$. For $r > \gamma$, $w = r - \gamma$, so the value is $\tfrac12\gamma^2 + \gamma(r - \gamma) = \gamma r - \tfrac12\gamma^2$.) This is the **Huber penalty**: quadratic for small residuals, linear for large ones. The $\ell_1$ heuristic for outliers *is* robust regression with the Huber loss: a point whose residual exceeds $\gamma$ pays a linear price, so it can pull the fit only with bounded force.

> **Worked example 13.8: five measurements of one number, one wild**
>
> Take $x \in \mathbb{R}$, $a_i = 1$ and $y = (1.0, 1.2, 0.8, 1.0, 7.0)$. The ordinary least-squares estimate is the mean, $11/5 = 2.2$, dragged far from the four consistent values by the fifth.
>
> *The cardinality problem with $k = 1$.* Try dropping each measurement: dropping the fifth leaves four values with mean $1.0$ and the smallest residual sum of squares, so the exact answer is $\hat x = 1.0$ with $B = \{5\}$.
>
> *The $\ell_1$ heuristic with $\gamma = 1$.* The optimality condition for $x$ is $\sum_i \rho_\gamma'(r_i) = 0$ with $\rho_\gamma'(r) = \operatorname{clip}(r, -\gamma, \gamma)$. Guess that the first four residuals are inside $[-1, 1]$ and the fifth is above $1$, so it contributes $+1$. Then $(1.0 + 1.2 + 0.8 + 1.0 - 4x) + 1 = 0$, so $4x = 5$ and $x = 1.25$. Check the guess: the residuals are $-0.25, -0.05, -0.45, -0.25$ (all within $1$) and $7 - 1.25 = 5.75 > 1$. The outlier part is $w_5 = 5.75 - 1 = 4.75$ and all other $w_i = 0$.
>
> The heuristic found the correct outlier ($w$ has $\operatorname{card} = 1$) and an estimate $1.25$, much better than $2.2$ but biased upward by $0.25$ because the fifth point still pulls with force $\gamma = 1$. *Polishing:* fix the support of $w$, that is, discard the flagged point and refit the rest by least squares, giving the exact answer $1.0$.

### Fewest classification errors and minimum violations

For the minimum number of violated inequalities, "minimise $\operatorname{card}(t)$ subject to $f_i(x) \leq t_i$, $x \in C$, $t \succeq 0$", the $\ell_1$ heuristic is "minimise $\mathbf{1}^T t$" under the same constraints: minimise the *total* violation. For the classifier with fewest errors the same replacement gives

$$
\text{minimize } \mathbf{1}^T t \quad \text{subject to } y_i(w^T x_i + v) + t_i \geq 1,\ t \succeq 0 ,
$$

a linear program: each $t_i$ is the hinge loss $\max(0, 1 - y_i(w^T x_i + v))$, and this is the support vector machine (without a regulariser on $w$). The lecture lists the SVM among the successes of the $\ell_1$ heuristic; but it is a *heuristic* for counting errors, and the next example shows it can miss.

> **Worked example 13.9: the hinge heuristic against the true minimum**
>
> One-dimensional data: points $x = -3, -2, -1, 1, 2, 3$ with labels $y = -1, -1, +1, -1, +1, +1$. The label of the point at $-1$ is "wrong" for any threshold classifier that sees the left side as negative, and so is the label of the point at $+1$.
>
> *True minimum number of errors.* The classifier $\operatorname{sign}(w x + v)$ with $w = 1$, $v = 1.5$ predicts $-$ for $x \leq -2$ and $+$ for $x \geq -1$, and misclassifies only the point at $x = 1$ (label $-1$): one error. No classifier has zero errors (the labels at $-1$, $1$, $2$ read $+, -, +$ and are not separable by a threshold), so the minimum is $1$.
>
> *The LP heuristic.* Solving the linear program above gives optimal value $3$, attained for example by $w = 0.5$, $v = 0$: the margins $y_i(wx_i + v)$ are $1.5, 1, -0.5, -0.5, 1, 1.5$, so the hinge losses are $0, 0, 1.5, 1.5, 0, 0$, which sum to $3$. This classifier makes **two** errors, at $x = \pm 1$. The classifier $w = 1$, $v = 1.5$ with one error has hinge losses $0, 0.5, 0.5, 3.5, 0, 0$, which sum to $4.5 > 3$, so the LP prefers the worse classifier. A convex surrogate that charges *how badly* a point is misclassified will sometimes trade one big error for two small ones.

### Smallest set of mutually infeasible inequalities

Take convex functions $f_1, \ldots, f_m$ with no $x$ satisfying all of $f_i(x) \leq 0$. For $\lambda \succeq 0$ define the dual-type function $g(\lambda) = \inf_x \sum_i \lambda_i f_i(x)$.

> **Theorem 13.4 (certificates of infeasibility)**
>
> If $\lambda \succeq 0$ and $g(\lambda) > 0$, then the inequalities $f_i(x) \leq 0$ with $\lambda_i > 0$ cannot be satisfied simultaneously.

**Proof.** Suppose $x$ satisfied them all. Then every term $\lambda_i f_i(x)$ with $\lambda_i > 0$ is $\leq 0$ and terms with $\lambda_i = 0$ vanish, so $\sum_i \lambda_i f_i(x) \leq 0$, whereas $\sum_i \lambda_i f_i(x) \geq g(\lambda) > 0$. Contradiction. ∎

Because $g$ is positively homogeneous in $\lambda$, the requirement $g(\lambda) > 0$ can be normalised to $g(\lambda) \geq 1$. The smallest infeasible subset is then given by the smallest-support certificate, "minimise $\operatorname{card}(\lambda)$ subject to $g(\lambda) \geq 1$, $\lambda \succeq 0$", and the heuristic is "minimise $\mathbf{1}^T\lambda$" subject to the same constraints.

> **Worked example 13.10: an infeasible set of four inequalities**
>
> On the real line let $f_1(x) = 3 - x$ (that is, $x \geq 3$), $f_2(x) = x - 1$ ($x \leq 1$), $f_3(x) = x - 5$ ($x \leq 5$) and $f_4(x) = -x$ ($x \geq 0$). Together they are infeasible. Then
> $g(\lambda) = \inf_x \big[(3\lambda_1 - \lambda_2 - 5\lambda_3) + (-\lambda_1 + \lambda_2 + \lambda_3 - \lambda_4)\,x\big] ,$
> which is $-\infty$ unless the coefficient of $x$ vanishes. So $g(\lambda) \geq 1$ means: $-\lambda_1 + \lambda_2 + \lambda_3 - \lambda_4 = 0$ and $3\lambda_1 - \lambda_2 - 5\lambda_3 \geq 1$.
>
> The $\ell_1$ heuristic: minimise $\lambda_1 + \lambda_2 + \lambda_3 + \lambda_4$. The balance condition says $\lambda_2 + \lambda_3 = \lambda_1 + \lambda_4$, so the sum equals $2(\lambda_1 + \lambda_4)$. The second condition gives $3\lambda_1 - \lambda_2 - 5\lambda_3 = 3\lambda_1 - (\lambda_1 + \lambda_4 - \lambda_3) - 5\lambda_3 = 2\lambda_1 - \lambda_4 - 4\lambda_3 \geq 1$, which needs $\lambda_1 \geq 1/2 + \lambda_4/2 + 2\lambda_3 \geq 1/2$. Hence the sum is at least $2 \cdot \tfrac12 = 1$, and equality needs $\lambda_3 = \lambda_4 = 0$, $\lambda_1 = 1/2$, then $\lambda_2 = 1/2$. The optimal certificate is $\lambda = (\tfrac12, \tfrac12, 0, 0)$: $\tfrac12(3 - x) + \tfrac12(x - 1) = 1$ for every $x$.
>
> It has $\operatorname{card}(\lambda) = 2$, and "$x \geq 3$ and $x \leq 1$" is indeed the smallest infeasible subset (no single inequality is infeasible, and the only infeasible pair is $\{f_1, f_2\}$). In this example the heuristic returned the exact answer.

## 13.9 Total variation, piecewise fits and change detection

### Differences instead of entries

In Section 13.3 we turned "piecewise constant with at most $k$ jumps" into $\operatorname{card}(D\hat x) \leq k$. Applying the $\ell_1$ heuristic to $D\hat x$ rather than to $\hat x$ gives

$$
\text{minimize } \|\hat x - x^{\text{cor}}\|_2 + \gamma\|D\hat x\|_1 ,
$$

where we vary $\gamma$ to adjust the number of jumps. The quantity $\|D\hat x\|_1 = \sum_i |\hat x_i - \hat x_{i+1}|$ is the **total variation** of the signal: the total up-and-down distance travelled by the graph. The method is called **total variation reconstruction**. The lecture's claim is that, unlike an $\ell_2$-based reconstruction, TV reconstruction filters high-frequency noise out *while preserving sharp jumps*. We now see exactly why, on an example small enough to solve by hand.

### The optimality condition

For the squared version $\tfrac12\|x - x^{\text{cor}}\|_2^2 + \gamma\|Dx\|_1$ (convex, with unique minimiser because of the strictly convex first term), the condition $0 \in \partial(\ldots)$ reads

$$
x = x^{\text{cor}} - \gamma D^T s , \qquad s_i \in \begin{cases} \{\operatorname{sign}((Dx)_i)\} & (Dx)_i \neq 0 ,\\ [-1, 1] & (Dx)_i = 0 .\end{cases}
$$

(Here $s$ is a subgradient of $\|\cdot\|_1$ at $Dx$; Chapter 1 covers subgradient calculus.) The vector $D^T s$ for $n = 4$ is $(s_1,\ s_2 - s_1,\ s_3 - s_2,\ -s_3)$: its entries add to zero, so *the sum of $x$ equals the sum of $x^{\text{cor}}$ for every $\gamma$*; TV smoothing redistributes but never creates or destroys total mass.

> **Worked example 13.11: total variation on four numbers**
>
> Let $x^{\text{cor}} = (0,\ 0.4,\ 3.0,\ 2.6)$: roughly a step from level $0.2$ to level $2.8$ with a little noise. Take $\gamma = 1$.
>
> *Guess the pattern.* Suppose the solution fuses the first two entries and the last two: $x = (m_1, m_1, m_2, m_2)$ with $m_1 < m_2$. Then $(Dx)_1 = 0$ ($s_1 \in [-1, 1]$ free), $(Dx)_2 = m_1 - m_2 < 0$ ($s_2 = -1$), $(Dx)_3 = 0$ ($s_3$ free).
>
> *Solve for the levels.* Adding the first two components of $x = x^{\text{cor}} - \gamma D^T s$: $2m_1 = (0 + 0.4) - \gamma(s_1 + s_2 - s_1) = 0.4 - \gamma s_2 = 0.4 + \gamma$, so $m_1 = 0.2 + \gamma/2$. Adding the last two: $2m_2 = (3.0 + 2.6) - \gamma(s_3 - s_2 - s_3) = 5.6 + \gamma s_2 = 5.6 - \gamma$, so $m_2 = 2.8 - \gamma/2$. At $\gamma = 1$: $m_1 = 0.7$, $m_2 = 2.3$.
>
> *Verify the guess.* We need $s_1, s_3 \in [-1, 1]$. From the first component, $m_1 = 0 - \gamma s_1$, so $s_1 = -0.7$. From the last, $m_2 = 2.6 + \gamma s_3$, so $s_3 = -0.3$. Both lie in $[-1, 1]$, and $m_1 < m_2$ confirms $s_2 = -1$. Check the middle components: $x_2 = 0.4 - \gamma(s_2 - s_1) = 0.4 - (-1 + 0.7) = 0.7$ ✓ and $x_3 = 3.0 - \gamma(s_3 - s_2) = 3.0 - (-0.3 + 1) = 2.3$ ✓. So the solution is $x = (0.7, 0.7, 2.3, 2.3)$, with total variation $\|Dx\|_1 = 1.6$ (compared with $3.4$ for the data, where $|0 - 0.4| + |0.4 - 3.0| + |3.0 - 2.6| = 0.4 + 2.6 + 0.4$).
>
> *For which $\gamma$ does this pattern hold?* The conditions are: $s_1 = -m_1/\gamma = -(0.2/\gamma + 1/2) \geq -1$, which requires $\gamma \geq 0.4$; $s_3 = (m_2 - 2.6)/\gamma = 0.2/\gamma - 1/2 \leq 1$, which holds for $\gamma \geq 2/15$ and is therefore implied by the first condition (and $s_3 \geq -1$ always holds); and $m_1 < m_2$ requires $\gamma < 2.6$. So the pattern $(m_1, m_1, m_2, m_2)$ is the solution for $0.4 \leq \gamma < 2.6$. At $\gamma = 2.6$ the jump closes, and for all $\gamma \geq 2.6$ the solution is constant: $x = (1.5, 1.5, 1.5, 1.5)$, the mean. A numerical solver confirms $x = (0.7, 0.7, 2.3, 2.3)$ at $\gamma = 1$ and $(0.45, 0.45, 2.55, 2.55)$ at $\gamma = 0.5$.
>
> *Compare with $\ell_2$ smoothing.* Replace the penalty by $\tfrac12\gamma\|Dx\|_2^2$, i.e. solve $(I + \gamma D^T D)x = x^{\text{cor}}$ with $\gamma = 1$: the answer is $x = (53, 106, 223, 248)/105 \approx (0.505, 1.010, 2.124, 2.362)$. Consecutive differences are $0.505,\ 1.114,\ 0.238$. The step has been smeared across all three gaps and the plateaus are no longer flat, whereas the TV answer has differences $0, 1.6, 0$: *all the variation is concentrated in one jump.* The $\ell_1$ penalty prefers one large difference to several small ones; the $\ell_2$ penalty makes the opposite choice, since splitting a difference $d$ into $q$ equal parts costs $q(d/q)^2 = d^2/q$ instead of $d^2$ (whereas under $\ell_1$ it costs $q \cdot |d|/q = |d|$ either way, so nothing is gained by spreading).

The value $\gamma_{\max} = 2.6$ is not an accident. At the constant solution the multiplier vector is determined: $s = (DD^T)^{-1}D x^{\text{cor}}/\gamma$, and the solution is constant exactly when $\|(DD^T)^{-1}Dx^{\text{cor}}\|_\infty \leq \gamma$. For this data that infinity norm is $2.6$.

The lecture's example is the same story at scale: a signal $x \in \mathbb{R}^{2000}$ with a few jumps, corrupted by noise to $x^{\text{cor}}$, reconstructed for three values of $\gamma$ by TV (clean plateaus and sharp edges, with the number of jumps decreasing as $\gamma$ grows) and by an $\ell_2$ method, which cannot both remove the noise and keep the jumps. Our figure reproduces the comparison on a synthetic signal.

<!-- visual:f13-3 -->

### Two dimensions

For an image $x$ on an $N \times N$ pixel grid the natural prior is "few big changes in value", that is, few boundaries. The lecture's example has $N = 31$ (so $n = 961$ unknowns) and only $m = 120$ linear measurements $y = Fx$ with $F_{ij} \sim \mathcal{N}(0, 1)$, about $8$ times fewer measurements than unknowns ($961/120 \approx 8.0$). Counting pixel-to-neighbour differences,

$$
\text{minimize } \sum_{i,j} \operatorname{card}(x_{i,j} - x_{i+1,j}) + \operatorname{card}(x_{i,j} - x_{i,j+1}) \quad \text{subject to } y = Fx ,
$$

and the $\ell_1$ heuristic gives the two-dimensional total variation:

$$
\text{minimize } \sum_{i,j} |x_{i,j} - x_{i+1,j}| + |x_{i,j} - x_{i,j+1}| \quad \text{subject to } y = Fx .
$$

The lecture's pictures show that TV reconstruction recovers the image well, "not bad for $8\times$ more variables than measurements", while for the $\ell_2$ reconstruction the lecture's comment is that this is "what you'd expect with $8\times$ more variables than measurements", that is, a poor reconstruction. (There are $2 \times 31 \times 30 = 1860$ neighbour differences on the grid; the measurement count is far below even that, and the method still works because the *image* has few of those differences nonzero.)

### Piecewise-linear fits and iterated TV

The same idea applies one derivative higher. For a piecewise-linear fit with few kinks, replace $D$ by the second-difference matrix $\nabla^2$: minimise $\|\hat x - x^{\text{cor}}\|_2 + \gamma\|\nabla^2\hat x\|_1$. The $\ell_1$ norm of the second difference is large for many small slope changes and cheapest when the slope changes happen in a few places.

And just as the iterated weighted heuristic of Section 13.7 sharpens plain $\ell_1$, it sharpens TV: reweight the difference terms $|(Dx)_i|$ by $1/(\epsilon + |(Dx)_i|)$ from the previous solution. The lecture shows this on the next application, with plain TV at $\gamma = 10$ on the left and five iterations of iterated TV with $\epsilon = 0.005$ on the right.

### Detecting changes in a time-series model

A scalar AR(2) time series obeys $y(t+2) = a(t)\,y(t+1) + b(t)\,y(t) + v(t)$ with $v(t)$ independent $\mathcal{N}(0, 0.5^2)$. Suppose the coefficients $a(t)$ and $b(t)$ are **piecewise constant**: they change only occasionally. Given $y(1), \ldots, y(T)$, estimate them. The heuristic is

$$
\text{minimize } \sum_{t=1}^{T-2}\big(y(t+2) - a(t)y(t+1) - b(t)y(t)\big)^2 + \gamma\sum_{t=1}^{T-2}\big(|a(t+1) - a(t)| + |b(t+1) - b(t)|\big) ,
$$

over $a(t), b(t)$, $t = 1, \ldots, T - 1$ (the last pair appears only in the penalty term); $\gamma$ trades the quality of the fit against the number of changes. This is total variation applied to *model parameters* rather than to a signal, and it is a good example of why the difference form matters: the sparse object is the *change* in the parameters. For $T = 300$ there are $2 \times 299 = 598$ unknown coefficients and $298$ residual equations, fewer equations than unknowns, and the model is identifiable only because we penalise changes. The lecture shows the time series and the true coefficients, then compares the plain TV estimate with the five-step iterated TV estimate of the previous subsection.

## 13.10 When does $\ell_1$ recover the sparse vector exactly?

So far "the heuristic works" has been an empirical claim. For one special structure there is theory. Suppose $y = Ax$ with $A \in \mathbb{R}^{m \times n}$ and $\operatorname{card}(x) \leq k$, and we want to reconstruct $x$ from $y$ and $A$ alone, by solving the $\ell_1$ heuristic

$$
\text{minimize } \|x\|_1 \quad \text{subject to } Ax = y .
$$

Clearly $m \geq k$ is necessary (we need at least as many measurements as unknown nonzero values). If $m \geq n$ and $A$ has full rank, we can reconstruct $x$ with no sparsity assumption by solving the linear system. The interesting regime is $m < n$, where $Ax = y$ has infinitely many solutions and we hope the sparse one is the $\ell_1$-shortest. The lecture quotes the recent results of Candès, Donoho, Romberg, Tao and others: for some choices of $A$, if

$$
m \geq (C \log n)\,k ,
$$

then the $\ell_1$ heuristic reconstructs $x$ *exactly*, with overwhelming probability, where $C$ is an absolute constant. Valid $A$ include matrices with independent $\mathcal{N}(0, \sigma^2)$ entries and the matrices for which $Ax$ gives the Fourier transform of $x$ at $m$ frequencies chosen from a uniform distribution. Notice what the statement does and does not say. It guarantees recovery for random $A$ (not for every $A$), with high probability (not always), and the number of measurements needed grows only like $k \log n$, not like $n$.

We take no proof from the lecture, so we state no more than this. What we can do is *observe* the phenomenon, which is our own illustration (Beyond the course, a synthetic experiment). Set $n = 40$, $k = 3$; for each $m$ draw $40$ random problems, with $A$ having independent standard normal entries and the three nonzeros equal to a standard normal plus $\pm 1$; solve the basis-pursuit linear program; call a trial a success if $\|\hat x - x\|_2 < 10^{-6}$. The counts (NumPy `default_rng(2026)`):

| measurements $m$ | 6 | 8 | 10 | 12 | 14 | 18 | 24 |
|---|---|---|---|---|---|---|---|
| exact recoveries out of 40 | 0 | 10 | 18 | 35 | 36 | 40 | 40 |

With $m = 6$ (only twice $k$) the method never succeeds; by $m = 18$ it always does. For these values $k\ln n = 3\ln 40 \approx 11.1$, and the transition region ($m$ between $8$ and $12$) brackets that number, which is consistent with the *scaling* the theorem predicts; the sharp threshold and the constant $C$ are not something this experiment can give.

<!-- visual:f13-4 -->

> **Warning: a guarantee is not a rule of thumb**
>
> The theorems are about specific random ensembles of $A$. For an arbitrary $A$ (for instance one with strongly correlated columns) the $\ell_1$ heuristic can fail to find the sparsest solution even when $m$ is large. And the theory concerns *exact* data $y = Ax$; with noise one uses the LASSO or basis-pursuit denoising of Section 13.4, and the guarantees become error bounds, which this chapter does not state.

A rough way to use the ratio: in the lecture's example $k = 30$, $n = 1000$ and $m = 200$ measurements gave an excellent reconstruction, and $200/(30\ln 1000) \approx 0.965$. That is *one instance's* ratio, not the constant $C$ of a theorem; but if the same ratio held for $n = 10^6$ with $k = 30$, one would need $m \approx 0.965 \times 30 \times \ln 10^6 \approx 400$ measurements. Measurements grow with $\ln n$, so a thousand-fold increase in the size of the problem doubles the count.
## 13.11 From vectors to matrices: rank, the nuclear norm and the trace heuristic

### Rank is the cardinality of a matrix

Many structured-estimation problems ask for a matrix of low *rank*. The rank of a matrix counts how many independent directions it uses, and it plays the role for matrices that cardinality plays for vectors. A **convex-rank problem** is one that would be convex except for $\operatorname{Rank}$ appearing in the objective or the constraints. The connection is exact on diagonal matrices: the rank of $\operatorname{diag}(x)$ equals the number of nonzero diagonal entries,

$$
\operatorname{Rank}(\operatorname{diag}(x)) = \operatorname{card}(x) ,
$$

so every convex-cardinality problem is a convex-rank problem in disguise, and convex-rank problems are at least as hard.

The analogue of the $\ell_1$ norm is built from the singular values $\sigma_1(X) \geq \sigma_2(X) \geq \cdots$ of $X$. Recall that $\operatorname{Rank}(X)$ is the number of *nonzero* singular values, exactly as $\operatorname{card}(x)$ is the number of nonzero entries. The **nuclear norm** is the sum of the singular values,

$$
\|X\|_\ast = \sum_i \sigma_i(X) ,
$$

which is the sum-of-absolute-values analogue; it is the dual norm of the spectral norm $\|X\|_2 = \sigma_1(X)$. Three facts show it is the right analogue.

- **Diagonal case.** The singular values of $\operatorname{diag}(x)$ are $|x_1|, \ldots, |x_n|$, so $\|\operatorname{diag}(x)\|_\ast = \|x\|_1$. The nuclear-norm heuristic contains the $\ell_1$ heuristic as the diagonal special case.
- **Positive semidefinite case.** For $X \succeq 0$ the singular values are the eigenvalues, which are nonnegative, so $\|X\|_\ast = \operatorname{Tr} X$, the sum of the eigenvalues. This mirrors "for $x \succeq 0$, $\|x\|_1 = \mathbf{1}^T x$". Minimising the nuclear norm over positive semidefinite matrices is minimising the *trace*, which is a *linear* function of $X$; this is the **trace heuristic**.
- **Rank one.** For $X = uv^T$ the matrix has one nonzero singular value $\|u\|_2\|v\|_2$, so $\|uv^T\|_\ast = \|u\|_2\|v\|_2$. For $u = (1, 2, 2)$ and $v = (3, 4)$ this is $3 \times 5 = 15$.

(*Beyond the course*, and quoted from the literature rather than proved: on the set $\{X : \|X\|_2 \leq 1\}$ the function $\|X\|_\ast$ is the convex envelope of $\operatorname{Rank}(X)$, which is the matrix counterpart of Theorem 13.2.)

Problem 11.3 of the course's problem set asks you to try this on a numerical example: generate data matrices $A_0, \ldots, A_n \in \mathbb{R}^{p \times q}$ (with $n = 50$ and $p = q = 10$) and minimise the nuclear norm of $A_0 + x_1 A_1 + \cdots + x_n A_n$ over $x$, as a heuristic for minimising its rank. The nuclear-norm problem is a semidefinite program.

### Factor modelling

Here is the application the lecture develops. Given a covariance-like matrix $\Sigma \in \mathbf{S}^n_+$, find an approximation of the form

$$
\hat\Sigma = FF^T + D , \qquad F \in \mathbb{R}^{n \times r},\quad D \text{ diagonal and nonnegative} .
$$

This is the covariance of the **factor model** $x = Fz + v$ with $z \sim \mathcal{N}(0, I)$ (the $r$ hidden common factors) and $v \sim \mathcal{N}(0, D)$ (independent noise on each coordinate), $z$ and $v$ independent: indeed $\operatorname{Cov}(Fz + v) = FF^T + D$. We want the model with the fewest factors. Writing $X = FF^T$ (a positive semidefinite matrix of rank at most $r$), the fewest-factor problem is

$$
\begin{aligned}
\text{minimize } \quad & \operatorname{Rank} X\\
\text{subject to } \quad & X \succeq 0,\ D \succeq 0 \text{ diagonal},\\
& X + D \in C ,
\end{aligned}
$$

with variables $D, X \in \mathbf{S}^n$, where $C$ is a convex set of acceptable approximations of $\Sigma$. One natural choice measures closeness by Kullback–Leibler divergence,
$$
C = \{\hat\Sigma : -\log\det(\Sigma^{-1/2}\hat\Sigma\Sigma^{-1/2}) + \operatorname{Tr}(\Sigma^{-1/2}\hat\Sigma\Sigma^{-1/2}) - n \leq \epsilon\} ,
$$
and another is a norm ball $\{\hat\Sigma : \|\Sigma^{-1/2}(\hat\Sigma - \Sigma)\Sigma^{-1/2}\| \leq \beta\}$. The trace heuristic is the convex problem

$$
\begin{aligned}
\text{minimize } \quad & \operatorname{Tr} X\\
\text{subject to } \quad & X \succeq 0,\ d \succeq 0,\\
& X + \operatorname{diag}(d) \in C ,
\end{aligned}
$$

with variables $d \in \mathbb{R}^n$ and $X \in \mathbf{S}^n$: for $X \succeq 0$, $\operatorname{Tr}X$ is the nuclear norm.

The lecture's experiment: $x = Fz + v$ with $F \in \mathbb{R}^{20 \times 3}$ and diagonal $D$; $\Sigma$ is the empirical covariance of $N = 3000$ samples; and $C$ is the norm ball of radius $\beta$ just described. Sweeping $\beta$ traces a trade-off between $\operatorname{Rank}(X)$ and fit. At $\beta = 0.1357$, the knee of the trade-off curve, the range of the computed $X$ lies within an angle of $6.8^\circ$ of the range of the true $FF^T$, and the relative error in the noise variances is $\|d - \operatorname{diag}(D)\|/\|\operatorname{diag}(D)\| = 0.07$: the factor model has been recovered from the empirical covariance.

For intuition, count parameters: a generic $20 \times 20$ covariance has $20 \cdot 21/2 = 210$ free numbers, while the model $FF^T + D$ with three factors uses $60 + 20 = 80$ (and $F$ is determined only up to rotation of the factors, which lowers the effective count further).

### A worked example with a certificate

The trace heuristic is a semidefinite program, and a semidefinite program can be certified by a dual solution. We carry out a complete example where the set $C$ is the single point $\{\Sigma\}$ (an exact decomposition is required) and see precisely when the heuristic recovers the true low-rank part.

> **Worked example 13.12: recovering a rank-one factor**
>
> Let $f = (2, 3, 4)$ and $D_0 = \operatorname{diag}(1, 1.5, 2)$, so
> $\Sigma = ff^T + D_0 = \begin{bmatrix} 5 & 6 & 8\\ 6 & 10.5 & 12\\ 8 & 12 & 18\end{bmatrix} .$
> The constraint $X + \operatorname{diag}(d) = \Sigma$ gives $\operatorname{Tr}X = \operatorname{Tr}\Sigma - \mathbf{1}^T d$, so minimising the trace means *maximising* $\mathbf{1}^T d$ subject to $\Sigma - \operatorname{diag}(d) \succeq 0$. The true decomposition has $d = (1, 1.5, 2)$, $\mathbf{1}^T d = 4.5$, $X = ff^T$ of rank $1$.
>
> *Is it optimal?* Look for a matrix $Z \succeq 0$ with unit diagonal and $Zf = 0$. Let $u_1, u_2, u_3$ be unit vectors with $2u_1 + 3u_2 + 4u_3 = 0$; they exist because three line segments of lengths $2, 3, 4$ can form a triangle ($4 < 2 + 3$). Let $Z_{ij} = u_i^T u_j$, a Gram matrix, so $Z \succeq 0$, with $Z_{ii} = 1$ and $(Zf)_i = u_i^T(2u_1 + 3u_2 + 4u_3) = 0$. The law of cosines gives the off-diagonal entries. From $|4u_3|^2 = |2u_1 + 3u_2|^2$: $16 = 4 + 9 + 12\,Z_{12}$, so $Z_{12} = 1/4$. From $|3u_2|^2 = |2u_1 + 4u_3|^2$: $9 = 4 + 16 + 16\,Z_{13}$, so $Z_{13} = -11/16$. From $|2u_1|^2 = |3u_2 + 4u_3|^2$: $4 = 9 + 16 + 24\,Z_{23}$, so $Z_{23} = -7/8$:
> $Z = \begin{bmatrix} 1 & 1/4 & -11/16\\ 1/4 & 1 & -7/8\\ -11/16 & -7/8 & 1\end{bmatrix} .$
> Check: the first row of $Zf$ is $2 + 3/4 - 11/4 = 0$, the second $1/2 + 3 - 7/2 = 0$, the third $-11/8 - 21/8 + 4 = 0$. Also $\operatorname{Tr}(\Sigma Z) = 33.5 + 2(6/4 - 8 \cdot 11/16 - 12 \cdot 7/8) = 33.5 + 2(1.5 - 5.5 - 10.5) = 4.5$.
>
> *The certificate argument.* For any feasible $d$ (so $\Sigma - \operatorname{diag}(d) \succeq 0$), since $Z \succeq 0$ the trace of a product of two positive semidefinite matrices is nonnegative:
> $0 \leq \operatorname{Tr}\big(Z(\Sigma - \operatorname{diag}(d))\big) = \operatorname{Tr}(Z\Sigma) - \sum_i Z_{ii}d_i = 4.5 - \mathbf{1}^T d .$
> Hence $\mathbf{1}^T d \leq 4.5$ for every feasible $d$, and the true $d$ attains it: the true decomposition is optimal.
>
> *Is it the only optimum?* At any optimal $d$, equality holds, so $\operatorname{Tr}(ZX) = 0$ with $X = \Sigma - \operatorname{diag}(d) \succeq 0$ and $Z \succeq 0$; this forces $ZX = 0$ (write $0 = \operatorname{Tr}(ZX) = \|X^{1/2}Z^{1/2}\|_F^2$, so $X^{1/2}Z^{1/2} = 0$ and hence $ZX = Z^{1/2}(Z^{1/2}X^{1/2})X^{1/2} = 0$), so the range of $X$ lies in the null space of $Z$. The eigenvalues of $Z$ are all positive except for a single zero, so its null space is exactly the span of $f$ and $X = c\,ff^T$ for some $c \geq 0$. The off-diagonal entries of $X + \operatorname{diag}(d) = \Sigma$ give $c f_i f_j = f_i f_j$ for $i \neq j$, so $c = 1$. The trace heuristic returns exactly $X = ff^T$ with rank $1$. A numerical SDP-type solve of the same problem agrees: it returns $d \approx (1, 1.5, 2)$.

The same recipe with $f = (1, 1, 1)$ and $D_0 = \operatorname{diag}(1, 2, 3)$ is Exercise 13. Does it always work? No, and the example that fails is instructive.

> **Worked example 13.13: when the trace heuristic misses**
>
> Take $f = (1, 1, 3)$ and $D_0 = I$, so $\Sigma = ff^T + I = \begin{bmatrix} 2 & 1 & 3\\ 1 & 2 & 3\\ 3 & 3 & 10\end{bmatrix}$. The lengths $1, 1, 3$ cannot form a triangle ($3 > 1 + 1$), so no certificate $Z$ of the kind above exists. Try $d = (0, 0, 4)$: then
> $X = \Sigma - \operatorname{diag}(d) = \begin{bmatrix} 2 & 1 & 3\\ 1 & 2 & 3\\ 3 & 3 & 6\end{bmatrix} ,$
> whose third row is the sum of the first two (rank $2$), and which is positive semidefinite. Its objective is $\mathbf{1}^T d = 4$, better than the true decomposition's $\mathbf{1}^T d_0 = 3$: $\operatorname{Tr}X = 10 < 11 = \operatorname{Tr}(ff^T)$.
>
> *It is the exact optimum, and the only one.* The null vector of this $X$ is $v = (1, 1, -1)$. The matrix $Z = vv^T$ is positive semidefinite with unit diagonal, and $\operatorname{Tr}(\Sigma Z) = v^T\Sigma v = 2 + 2 + 10 + 2(1) - 2(3) - 2(3) = 4$. The certificate argument of Worked example 13.12 (which used only $Z \succeq 0$ and $Z_{ii} = 1$, not $Zf = 0$) gives $\mathbf{1}^T d \leq 4$ for every feasible $d$, so $4$ is the maximum. At any optimal $d$ the same argument forces $ZX = 0$, i.e. $(\Sigma - \operatorname{diag}(d))v = 0$; since $\Sigma v = (0, 0, -4)$ and $\operatorname{diag}(d)v = (d_1, d_2, -d_3)$, this gives $d = (0, 0, 4)$ uniquely. (A numerical solve agrees.) So the trace heuristic returns a **rank-two** $X$, not the rank-one truth. The heuristic is minimising a convex proxy for rank, and the proxy and the rank disagree on this instance.

### Beyond the course: the log-determinant heuristic

*This subsection goes beyond the EE364b materials used in this chapter and is quoted from the literature (Fazel, Hindi and Boyd, 2003); no proofs are given.* The weighted-$\ell_1$ idea of Section 13.7 has a matrix analogue. For $X \succeq 0$ replace $\operatorname{Rank}X$ by the smooth surrogate $\log\det(X + \delta I)$, with a small $\delta > 0$: the matrix version of $\sum_i\log(\epsilon + x_i)$. Because $\log\det$ is concave, it lies below its tangent plane,
$$
\log\det(X + \delta I) \leq \log\det(X_k + \delta I) + \operatorname{Tr}\big((X_k + \delta I)^{-1}(X - X_k)\big) ,
$$
which is the exact counterpart of the inequality in Section 13.7. Minimising the right-hand side over the constraint set is a convex problem: *minimise $\operatorname{Tr}\big((X_k + \delta I)^{-1}X\big)$*, a weighted trace with weight matrix $W_k = (X_k + \delta I)^{-1}$. Starting from $W_0 = I$ (the plain trace heuristic) and repeating gives an iterated trace heuristic, with the same majorise-minimise descent argument as Theorem 13.3. Directions in which $X_k$ is already small get large weights, just as small entries got large weights.

## 13.12 Block sparsity and the sum-of-norms heuristic

Sometimes the unknown vector is made of **blocks**, $x = (x^{(1)}, \ldots, x^{(k)})$ with $x^{(i)} \in \mathbb{R}^{n_i}$, and the goal is to have as many *whole blocks* equal to zero as possible, for instance a group of coefficients that belong to one regressor, one sensor or one antenna. The block-cardinality problem is "minimise the number of $i$ with $x^{(i)} \neq 0$ over $x \in C$". Like the basic sparsity problem it is hard in general. The heuristic from Problem 11.1 of the course's problem set is to minimise the **sum of norms**

$$
\sum_{i=1}^k \|x^{(i)}\| \quad \text{over } x \in C .
$$

**What if the norms are $\ell_1$ norms?** Then $\sum_i \|x^{(i)}\|_1 = \|x\|_1$ is just the basic $\ell_1$ norm of the whole vector: the grouping disappears. We expect $x$ to be *sparse*, but nothing in the objective rewards zeroing an entire block rather than scattering a few nonzeros among all of them, so we do not expect block sparsity.

**What if the norms are $\ell_2$ (or $\ell_\infty$) norms?** The Euclidean norm $\|x^{(i)}\|_2$ is differentiable everywhere except at $x^{(i)} = 0$, where it has a cone-shaped kink. That kink does for a whole block what the kink of $|t|$ at $t = 0$ does for a single entry: it lets the optimum land *exactly* on zero, and it does so for all entries of the block at once. The penalty therefore acts on blocks as units. (The $\ell_\infty$ norm is also non-differentiable at zero; it additionally has kinks wherever several entries tie for the largest magnitude, so its solutions tend to have entries of equal size within a block.)

To see the mechanism exactly, take $\min_x \tfrac12\|x - c\|_2^2 + \gamma\sum_i\|x^{(i)}\|_2$. It separates over blocks, so look at one block, $\min_x \tfrac12\|x - c\|^2 + \gamma\|x\|_2$. Optimality: $0 \in x - c + \gamma\,\partial\|x\|_2$, where $\partial\|x\|_2 = \{x/\|x\|_2\}$ for $x \neq 0$ and the unit ball for $x = 0$.

- If $x = 0$ is optimal then $c \in \gamma \cdot(\text{unit ball})$, i.e. $\|c\|_2 \leq \gamma$.
- If $x \neq 0$, then $c = x(1 + \gamma/\|x\|_2)$ is a positive multiple of $x$; write $x = tc$ with $t > 0$. Then $tc - c + \gamma tc/(t\|c\|_2) = 0$, i.e. $t = 1 - \gamma/\|c\|_2$, which is positive exactly when $\|c\|_2 > \gamma$.

The answer is **block soft thresholding**:
$$
x = \begin{cases} 0 & \|c\|_2 \leq \gamma ,\\ \big(1 - \gamma/\|c\|_2\big)\,c & \|c\|_2 > \gamma .\end{cases}
$$
The block is either removed completely or shrunk towards zero *without changing its direction*. For blocks of length one this is the scalar soft threshold of Section 13.4.

> **Worked example 13.14: two blocks, two penalties**
>
> Let $c^{(1)} = (3, 4)$ and $c^{(2)} = (2.5, 0.5)$ and $\gamma = 2$.
>
> *Sum of $\ell_2$ norms (block soft thresholding).* $\|c^{(1)}\|_2 = 5 > 2$, so $x^{(1)} = (1 - 2/5)(3, 4) = (1.8, 2.4)$. $\|c^{(2)}\|_2 = \sqrt{6.5} \approx 2.5495 > 2$, so $x^{(2)} = (1 - 2/2.5495)(2.5, 0.5) \approx (0.539, 0.108)$. Both blocks survive, each scaled by a single factor.
>
> *Plain $\ell_1$ (entrywise soft thresholding).* $x^{(1)} = (1, 2)$ and $x^{(2)} = (0.5, 0)$. Block 2 is now *partly* zero: one entry survived and one was killed, a sparse pattern *inside* an active block that does nothing for the count of active blocks.
>
> Neither method killed block 2 in this instance. That is not a flaw of the example: with $A = I$ the entrywise rule kills an entry when $|c_j| \leq \gamma$, while the group rule kills a block when $\|c\|_2 \leq \gamma$, which is *harder*, since $\|c\|_2 \geq \max_j |c_j|$. The group penalty's real advantage is structural: when the unknown enters through a matrix (as in the polyhedron of Problem 11.1) it zeroes or keeps whole blocks as a unit, and, unlike the entrywise penalty, it has no kink that rewards zeroing a single entry inside an active block. Half-active blocks can still occur, but only by coincidence (for instance, block soft thresholding keeps an entry at zero if the corresponding entry of $c$ is already zero); they are not something the penalty pushes towards.

Problem 11.1(b) of the course asks for a numerical comparison: generate a random nonempty polyhedron $\{y : Ay \preceq b\}$ with $A \in \mathbb{R}^{50 \times 100}$, split $x \in \mathbb{R}^{100}$ into $20$ subvectors of length $5$, and run the heuristic with $\ell_1$, $\ell_2$ and $\ell_\infty$ norms on the subvectors. The data in the problem set are generated randomly, and we do not reproduce its numbers; the expected qualitative outcome is the one above: the $\ell_1$ choice yields scattered zeros, while the $\ell_2$ and $\ell_\infty$ choices tend to yield (essentially) all-or-nothing blocks. This is an expectation from the mechanism, not a computed result.

## 13.13 Sparse Bayes network identification

Suppose $y_1, \ldots, y_N \in \mathbb{R}^n$ are samples from $\mathcal{N}(0, \Sigma)$ with $\Sigma \succ 0$ unknown. A **sparse inverse covariance** $S = \Sigma^{-1}$ is valuable because $S_{ij} = 0$ means that $y_i$ and $y_j$ are conditionally independent given all the other coordinates, so a sparse $S$ corresponds to a compact Bayes-network representation. How do we estimate $\Sigma$ so that the off-diagonals of $S$ are mostly zero and the likelihood is nearly maximal?

**The likelihood in terms of $S$.** The density of one sample is $(2\pi)^{-n/2}\det(S)^{1/2}\exp(-\tfrac12 y^T S y)$. For $N$ independent samples the log-likelihood is
$$
\ell(S) = \frac N2\Big(\log\det S - \operatorname{Tr}(S\hat\Sigma)\Big) + \text{const} , \qquad \hat\Sigma = \frac1N\sum_{k=1}^N y_k y_k^T ,
$$
using $\sum_k y_k^T S y_k = N\operatorname{Tr}(S\hat\Sigma)$. In the variable $S$ this is a *concave* function: $\log\det$ is concave and $\operatorname{Tr}(S\hat\Sigma)$ is linear. Maximum likelihood without sparsity gives $S = \hat\Sigma^{-1}$ (when $\hat\Sigma \succ 0$, which needs $N \geq n$; the gradient $S^{-1} - \hat\Sigma$ of $\log\det S - \operatorname{Tr}(S\hat\Sigma)$ vanishes there), which generally has no exact zeros.

**The heuristic.** The number of nonzero off-diagonals of $S$ is a cardinality, so apply the $\ell_1$ heuristic to the off-diagonal entries and trade it against the likelihood with a parameter $\lambda \geq 0$:

$$
\text{maximize } \ \log\det S - \operatorname{Tr}(S\hat\Sigma) - \lambda\sum_{i \neq j}|S_{ij}| \quad \text{over } S \succ 0 .
$$

This is a convex problem for every $\lambda$; $\lambda = 0$ is maximum likelihood; larger $\lambda$ gives a sparser $S$ at the price of a lower likelihood. The diagonal entries are not penalised, since they carry the variances. (Problem 11.2 of the course's problem set supplies a data file with a true $\Sigma^{-1}$ and the samples; we do not have that file, so we work an exactly solvable case.)

> **Worked example 13.15: two variables**
>
> Let $n = 2$ and $\hat\Sigma = \begin{bmatrix} 1 & 0.3\\ 0.3 & 1\end{bmatrix}$. The only off-diagonal entry is $S_{12}$, counted twice in the penalty: $\lambda\sum_{i\neq j}|S_{ij}| = 2\lambda|S_{12}|$. The optimality condition for the entry $S_{12}$ (which appears in two symmetric positions) is
> $(S^{-1})_{12} = \hat\Sigma_{12} + \lambda g , \qquad g \in \partial|S_{12}| .$
> *Zero off-diagonal.* If $S_{12} = 0$ then $S$ is diagonal and $S^{-1}$ has zero off-diagonal, so the condition says $0 = 0.3 + \lambda g$ for some $|g| \leq 1$, which is possible iff $\lambda \geq 0.3$. The diagonal entries satisfy $(S^{-1})_{ii} = \hat\Sigma_{ii} = 1$, so $S = I$. **For every $\lambda \geq 0.3$ the answer is $S = I$**: the heuristic declares the variables conditionally independent.
>
> *Nonzero off-diagonal.* For $\lambda < 0.3$ the off-diagonal is nonzero; for $S_{12} < 0$ the subgradient is $g = -1$, so $(S^{-1})_{12} = 0.3 - \lambda$, and the diagonal condition remains $(S^{-1})_{ii} = 1$. At $\lambda = 0.2$ that means $S^{-1} = \begin{bmatrix} 1 & 0.1\\ 0.1 & 1\end{bmatrix}$, hence
> $S = \begin{bmatrix} 1 & 0.1\\ 0.1 & 1\end{bmatrix}^{-1} = \frac{1}{0.99}\begin{bmatrix} 1 & -0.1\\ -0.1 & 1\end{bmatrix} \approx \begin{bmatrix} 1.0101 & -0.1010\\ -0.1010 & 1.0101\end{bmatrix} ,$
> whose negative off-diagonal confirms the sign assumption. A direct numerical maximisation at $\lambda = 0.4$ returns $S \approx I$ and at $\lambda = 0.2$ returns this matrix.
>
> Notice that the *unpenalised* answer ($\lambda = 0$) would be $S = \hat\Sigma^{-1}$ with $S_{12} = -0.3/0.91 \approx -0.33$: the penalty shrinks the partial correlation, and above the threshold $\lambda = 0.3$ it removes it. This is soft thresholding again, now acting on the inverse covariance.

## 13.14 Portfolio investment with linear and fixed costs

### The problem

We have a budget $B$ to spend on $n$ assets, no short selling. Buying $x_i > 0$ dollars of asset $i$ costs the amount itself, a linear fee $\alpha_i x_i$ and a fixed cost $\beta$ for every asset we touch (fees are nonnegative: $\alpha \succeq 0$, $\beta \geq 0$), so

$$
\begin{aligned}
\text{minimize } \quad & (x^T\Sigma x)^{1/2}\\
\text{subject to } \quad & \mu^T x \geq R_{\min},\ x \succeq 0,\\
& \mathbf{1}^T x + \beta\operatorname{card}(x) + \alpha^T x \leq B .
\end{aligned}\tag{P}
$$

(We minimise the standard deviation of the portfolio, as Problem 11.4 of the course does; minimising the variance is equivalent.) Once the set of assets is chosen, $\operatorname{card}(x)$ is a constant and the problem is convex. There are $2^n$ subsets, so exhaustive search is impractical for $n \geq 20$.

### The heuristic and polishing

Replace $\operatorname{card}(x)$ by $\gamma\mathbf{1}^T x$ (the same as $\gamma\|x\|_1$ because $x \succeq 0$) with $\gamma \geq 0$ to get the convex problem

$$
\begin{aligned}
\text{minimize } \quad & (x^T\Sigma x)^{1/2}\\
\text{subject to } \quad & \mu^T x \geq R_{\min},\ x \succeq 0,\\
& \mathbf{1}^T x + \beta\gamma\mathbf{1}^T x + \alpha^T x \leq B .
\end{aligned}\tag{R}
$$

For $\gamma = 0$ we simply ignore the fixed fees. Solve (R) over a grid of $\gamma$, record the support of each solution, then *polish*: fix that support (so $\operatorname{card}(x)$ is a constant) and re-solve the original problem (P). The solutions of (R) need not be feasible for (P), because the true budget constraint may be violated; polishing repairs this.

### Two lower bounds

**Bound (b).** Every $x$ feasible for (P) has $0 \leq x_i \leq B$ (each term in the budget constraint is nonnegative, because $x \succeq 0$, $\alpha \succeq 0$ and $\beta \geq 0$). So for $x_i > 0$ we have $\operatorname{card}(x_i) = 1 \geq x_i/B$, and for $x_i = 0$ both sides are $0$. Hence $\operatorname{card}(x) \geq \mathbf{1}^T x/B$, so $\beta\operatorname{card}(x) \geq \beta\gamma\mathbf{1}^T x$ for $\gamma = \tilde\gamma = 1/B$. Therefore every point feasible for (P) is feasible for (R) with $\gamma = 1/B$: (R) is a *relaxation*, and its optimal value is a lower bound on that of (P).

**Bound (c).** Suppose we know a better upper bound $x_i^\star \leq u_i$ on each coordinate of an optimal point $x^\star$ of (P). Then $\operatorname{card}(x^\star) = \sum_i \mathbf{1}[x_i^\star > 0] \geq \sum_i x_i^\star/u_i$ (the same argument per coordinate), so $x^\star$ is feasible for the problem with budget constraint $\mathbf{1}^T x + \beta v^T x + \alpha^T x \leq B$, $v_i = 1/u_i$, which is therefore a relaxation. This is the asymmetric weighting of Section 13.6 with $l_i = 0$. A simple choice is $u_i = B$ (bound (b) again). Better values come from the optimal values of the problems "maximise $x_i$ subject to $\mu^T x \geq R_{\min}$, $x \succeq 0$, $(x^T\Sigma x)^{1/2} \leq \sigma_{\min}$ and the budget constraint of (R) with $\gamma = \tilde\gamma$", where $\sigma_{\min}$ is the standard deviation of any portfolio feasible for (P), for instance the best polished one. Why is that legitimate? An optimal $x^\star$ of (P) has risk at most $\sigma_{\min}$ (its value is no larger than that of a feasible point), is feasible for the $\tilde\gamma$ budget (by bound (b)), and meets the return constraint, so it is feasible for this "maximise $x_i$" problem, whose optimal value therefore bounds $x_i^\star$ from above.

### A five-asset instance

(The problem set's data file is not available to us. The numbers below are our own, chosen so the whole trade-off can be enumerated.) Take $n = 5$, $B = 100$, $\beta = 6$, $R_{\min} = 10$, and

$$
\mu = (0.06,\ 0.09,\ 0.12,\ 0.07,\ 0.15) ,\qquad \alpha = (0.002,\ 0.004,\ 0.003,\ 0.002,\ 0.005) ,
$$

with covariance $\Sigma = \operatorname{diag}(s_1^2, \ldots, s_5^2) + 0.004\cdot\mathbf{1}\mathbf{1}^T$, $s = (0.10,\ 0.15,\ 0.20,\ 0.12,\ 0.25)$. Dollar amounts are in the same units as $B$.

*Exhaustive search.* Solving the convex problem for each of the $2^5 - 1 = 31$ nonempty supports, the best is assets $\{2, 3, 5\}$ with risk $\sigma = 11.278$, amounts $x \approx (0,\ 22.79,\ 29.45,\ 0,\ 29.43)$. Check: the amounts sum to $81.67$, the fees to $0.327$, and the fixed costs to $3 \times 6 = 18$, in total $100.0$, the budget; the mean return is $0.09(22.79) + 0.12(29.45) + 0.15(29.43) = 10.0$. Both constraints bind. The next best supports are $\{3, 4, 5\}$ with $11.892$, then $\{1, 3, 5\}$ with $12.117$ and $\{1, 2, 3, 5\}$ and $\{2, 3, 4, 5\}$ with $12.287$.

*The heuristic.* Solve (R) over a grid of $\gamma$, then polish.

| $\gamma$ | risk of (R) | support of (R) | risk after polishing |
|---|---|---|---|
| 0 | 10.205 | all five | 14.659 |
| 0.02 | 10.639 | all five | 14.659 |
| 0.03 | 10.986 | $\{2, 3, 4, 5\}$ | 12.287 |
| 0.04 | 11.429 | $\{2, 3, 5\}$ | 11.278 |
| 0.05 | 12.069 | $\{2, 3, 5\}$ | 11.278 |

For small $\gamma$ the heuristic ignores the fixed costs, buys all five assets, and once the true fixed costs of $5 \times 6 = 30$ are charged the portfolio's risk after polishing is the poor value $14.659$: the cheapest-looking diversified portfolio is not affordable. As $\gamma$ grows, the smaller positions are squeezed out, one asset at a time (asset 1 first, then asset 4), and at $\gamma = 0.04$ the heuristic's support is the exhaustive optimum $\{2, 3, 5\}$, with polished risk $11.278$, identical to the true minimum. The relaxation with $\tilde\gamma = 1/B = 0.01$ gives the lower bound $10.375$. So the best portfolio found (by the heuristic) is within $11.278/10.375 \approx 1.087$ of the lower bound, certified without enumerating anything, and enumeration shows it is in fact optimal.

Note that the "risk of (R)" column is not itself a bound for $\gamma > 0.01$ (the relaxation property holds for $\gamma \leq 1/B$) and it can, as at $\gamma = 0.04$, exceed the polished risk. It is the *support* of (R) that is the heuristic's output.

> **Key idea: the whole recipe in one place**
>
> Replace card by $\gamma\|\cdot\|_1$, sweep $\gamma$, read off the supports, polish each, keep the best, and, whenever the box bounds permit it, solve one relaxation for a lower bound so that "good" has a number attached.
## 13.15 Exercises

1. **(Concept)** (a) Show with $x = (1, 0, 2)$ and $y = (0, 0, 3)$ that $\operatorname{card}(x + y) \geq \min\{\operatorname{card}(x), \operatorname{card}(y)\}$ on the nonnegative orthant. (b) For $n = 1$ show that $\operatorname{card}$ is neither convex nor concave on $\mathbb{R}$ by exhibiting a violated inequality of each kind.
2. **(Computation)** (a) How long does it take to solve all $2^{25}$ sparsity-pattern problems if one takes half a millisecond? Give the answer in hours. (b) A regressor-selection problem has $n = 30$ candidate regressors and wants exactly $k = 6$ of them. How many patterns must be examined, and how long does that take at one millisecond each?
3. **(Computation)** Take $a = (3, 1, -1)$ and $b = 6$. Find the point of $\{x : a^T x = b\}$ with smallest $\ell_1$ norm and the point with smallest $\ell_2$ norm, and give the cardinality and $\ell_1$ norm of each.
4. **(Computation)** For $A = I$ and $c = (-5, 2, 1.2, 3.5, -0.4)$, find the smallest $\gamma$ for which the minimiser of $\tfrac12\|x - c\|_2^2 + \gamma\|x\|_1$ has at most two nonzeros, write down that minimiser, and polish it. Compare the squared errors before and after polishing.
5. **(Proof)** (a) Prove that $\operatorname{card}(x) + \operatorname{card}(\mathbf{1} - x) \leq n$ if and only if $x_i \in \{0, 1\}$ for all $i$. (b) Show that if one replaces $\operatorname{card}$ by $\|\cdot\|_1$ in this constraint, $\|x\|_1 + \|\mathbf{1} - x\|_1 \leq n$, then every $x \in [0, 1]^n$ satisfies it. What does this say about applying the $\ell_1$ heuristic naively to Boolean problems?
6. **(Proof)** Prove that the convex envelope of $\operatorname{card}(t)$ on $[-R, R]$ is $|t|/R$, directly from the definition and without Jensen's inequality for random variables (use two-point convex combinations). What is its value at $t = 0.5$ when $R = 2$?
7. **(Computation)** (Weighted heuristic.) Let $C = \{x \in \mathbb{R}^2 : x_1 + 2x_2 = 4,\ x_1 \geq -2,\ x_2 \geq 0\}$. (a) Find the bounds $l_i \leq x_i \leq u_i$ over $C$. (b) Write the asymmetric surrogate $\sum_i\big((x_i)_+/u_i + (x_i)_-/(-l_i)\big)$, taking into account that an entry with $l_i = 0$ contributes only its positive part. (c) Minimise it over $C$ and deduce a lower bound on the minimum cardinality.
8. **(Application)** Estimate a location from measurements $y = (10.0, 10.5, 9.5, 10.2, 3.0)$ with the outlier model of Section 13.8 (all $a_i = 1$), using the heuristic with $\gamma = 1.5$. Give the estimate, the outlier vector $w$, the polished estimate, and the plain mean.
9. **(Computation)** (Adapted from Problem Set 11.1.) Blocks $c^{(1)} = (3, 4)$, $c^{(2)} = (1, -1)$, $c^{(3)} = (0.5, 2)$, $\gamma = 1.5$. Compute the minimiser of $\tfrac12\|x - c\|^2 + \gamma\sum_i\|x^{(i)}\|_2$ and the minimiser with $\gamma\|x\|_1$. In which blocks do the two answers differ in their pattern of zeros?
10. **(Computation)** For $x^{\text{cor}} = (a, b)$ with $a < b$ solve $\min \tfrac12\|x - x^{\text{cor}}\|^2 + \gamma|x_1 - x_2|$ for all $\gamma \geq 0$. Evaluate for $x^{\text{cor}} = (2, 8)$ at $\gamma = 2$ and $\gamma = 5$.
11. **(Computation)** For $x^{\text{cor}} = (0, 0.4, 3, 2.6)$ of Worked example 13.11: (a) verify that at $\gamma = 0.5$ the solution is $(0.45, 0.45, 2.55, 2.55)$ by producing the dual vector $s$ and checking $|s_i| \leq 1$; (b) verify the formula $\gamma_{\max} = \|(DD^T)^{-1}Dx^{\text{cor}}\|_\infty = 2.6$.
12. **(Concept)** In Worked example 13.7 ($C = \{x \succeq 0 : x_1 + 2x_2 \geq 3,\ 2x_1 + x_2 \geq 3\}$) the iteration stops at $(1, 1)$. (a) Show that $(1, 1)$ is a fixed point for every $\epsilon > 0$. (b) For which positive weight vectors $w = (w_1, w_2)$ is $(3, 0)$ the minimiser of $w^T x$ over $C$?
13. **(Computation)** Let $f = (1, 1, 1)$ and $D_0 = \operatorname{diag}(1, 2, 3)$, $\Sigma = ff^T + D_0$. Show that the trace heuristic ($C = \{\Sigma\}$) recovers $X = ff^T$ by exhibiting a certificate $Z$, and compute its dual value.
14. **(Concept)** In Worked example 13.13 explain why no certificate $Z$ with unit diagonal, $Z \succeq 0$ and $Zf = 0$ exists for $f = (1, 1, 3)$, and verify that $d = (0, 0, 4)$ is feasible with $\mathbf{1}^T d = 4$.
15. **(Proof)** (a) Prove $\|uv^T\|_\ast = \|u\|_2\|v\|_2$ and evaluate it for $u = (2, -1, 2)$, $v = (6, 8)$. (b) Prove $\|X\|_\ast = \operatorname{Tr}X$ for $X \succeq 0$, and show by the example $X = \operatorname{diag}(3, -4)$ that this fails without $X \succeq 0$.
16. **(Computation)** (Adapted from Problem Set 11.2.) For $n = 2$ and $\hat\Sigma = \begin{bmatrix} 1 & 0.5\\ 0.5 & 1\end{bmatrix}$ find the solution of the $\ell_1$-penalised likelihood problem for $\lambda \geq 0.5$ and for $\lambda = 0.3$.
17. **(Application)** For the data of Worked example 13.9, compute the number of errors and the hinge-loss sum $\sum_i\max(0, 1 - y_i(wx_i + v))$ for $(w, v) = (0.5, 0)$, $(1, 0)$ and $(1, 1.5)$. Which does the LP heuristic prefer, and which is best for the true count?
18. **(Application)** The inequalities on the real line are $f_1 = 2 - x$, $f_2 = x - 1$, $f_3 = x - 0.5$ and $f_4 = -x - 1$ (each $\leq 0$). (a) Which pairs are infeasible? (b) Find the certificate that minimises $\mathbf{1}^T\lambda$ over $g(\lambda) \geq 1$, $\lambda \succeq 0$, and say which infeasible pair it selects. (c) What is the minimum number of violated inequalities?
19. **(Proof)** (Adapted from Problem Set 11.4(b),(c).) Prove that the optimal value of (R) with $\gamma = 1/B$ is a lower bound on that of (P), and that replacing $\gamma\mathbf{1}^T x$ by $\sum_i v_i x_i$ with $v_i = 1/u_i$, where $x_i^\star \leq u_i$, still gives a lower bound. Why is the second bound at least as good as the first when $u_i \leq B$?
20. **(Application)** The lecture's reconstruction example has $n = 1000$, $k = 30$ and $m = 200$. (a) Compute $m/(k\ln n)$. (b) If the same ratio sufficed for $n = 10^6$ and $k = 30$, how many measurements would be needed? (c) In the synthetic experiment of Section 13.10 ($n = 40$, $k = 3$), the smallest tested $m$ with at least $90\%$ success was $14$. Compute its ratio $m/(k\ln n)$ and comment on comparing the two ratios.

### Solutions

> **Solution 13.1**
>
> (a) $x + y = (1, 0, 5)$ has $\operatorname{card} = 2$; $\operatorname{card}(x) = 2$ and $\operatorname{card}(y) = 1$, so $\min = 1 \leq 2$. (The supports are $\{1, 3\}$ and $\{3\}$; the union is $\{1, 3\}$, as in the proof of Fact 13.1.)
>
> (b) *Not convex:* with the points $0$ and $1$ and weight $\tfrac12$, $\operatorname{card}(\tfrac12) = 1 > \tfrac12\operatorname{card}(0) + \tfrac12\operatorname{card}(1) = \tfrac12$. *Not concave:* with the points $1$ and $-1$ and weight $\tfrac12$, $\operatorname{card}(0) = 0 < \tfrac12\operatorname{card}(1) + \tfrac12\operatorname{card}(-1) = 1$.

> **Solution 13.2**
>
> (a) $2^{25} = 33\,554\,432$ patterns at $0.5$ ms: $16\,777.2$ seconds $= 4.66$ hours.
>
> (b) $\binom{30}{6} = 593\,775$ patterns, at one millisecond each $593.8$ seconds, about $9.9$ minutes. (With $k$ fixed the count grows only polynomially in $n$ for fixed $k$, which is why small $k$ is tractable and the full $2^n$ is not.)

> **Solution 13.3**
>
> For $x$ on the hyperplane, $6 = a^T x \leq \max_i|a_i|\,\|x\|_1 = 3\|x\|_1$, so $\|x\|_1 \geq 2$, with equality for $x = (2, 0, 0)$: cardinality $1$, $\ell_1$ norm $2$.
>
> The minimum-$\ell_2$ point is $x = a\,b/(a^T a)$ with $a^T a = 9 + 1 + 1 = 11$: $x = \tfrac{6}{11}(3, 1, -1) = (18, 6, -6)/11 \approx (1.636, 0.545, -0.545)$. Its cardinality is $3$ and its $\ell_1$ norm is $30/11 \approx 2.727 > 2$.

> **Solution 13.4**
>
> The entries of $|c|$ in decreasing order are $5, 3.5, 2, 1.2, 0.4$. An entry survives iff $|c_i| > \gamma$, so at most two survive iff $\gamma \geq 2$ (at $\gamma = 1.9$ the entry $2$ survives, giving three nonzeros). The smallest $\gamma$ is $2$ and
> $S_2(c) = (-3,\ 0,\ 0,\ 1.5,\ 0) ,$
> support $\{1, 4\}$. Squared error before polishing: $(-3 + 5)^2 + (0 - 2)^2 + 1.2^2 + (1.5 - 3.5)^2 + 0.4^2 = 4 + 4 + 1.44 + 4 + 0.16 = 13.6$. Polishing sets the support entries to the data: $(-5, 0, 0, 3.5, 0)$, with squared error $2^2 + 1.2^2 + 0.4^2 = 4 + 1.44 + 0.16 = 5.6$. This is also the best possible for a support of size two (the two largest $|c_i|$ are kept).

> **Solution 13.5**
>
> (a) The scalar identity: $\operatorname{card}(t) + \operatorname{card}(1 - t) = 1$ if $t \in \{0, 1\}$ (exactly one of $t$, $1 - t$ vanishes) and $= 2$ otherwise (neither vanishes). Summing over $n$ coordinates gives a total $n + \#\{i : x_i \notin \{0, 1\}\}$, which is $\leq n$ iff that count is zero.
>
> (b) For $x_i \in [0, 1]$: $|x_i| + |1 - x_i| = x_i + 1 - x_i = 1$, so $\|x\|_1 + \|\mathbf{1} - x\|_1 = n$ for *every* point of the box. The replaced constraint is satisfied by all of $[0, 1]^n$ and carries no information about Booleanness. Moral: the $\ell_1$ heuristic works when the count is *minimised*, with bounds on the variables; substituting $\|\cdot\|_1$ into a cardinality constraint whose purpose is to force Boolean values simply deletes the constraint. Such constraints call for the relaxations and global methods of Chapters 15 and 16.

> **Solution 13.6**
>
> *Underestimator and convex.* For $t = 0$: $|t|/R = 0 = \operatorname{card}(t)$. For $0 < |t| \leq R$: $|t|/R \leq 1 = \operatorname{card}(t)$. The function $|t|/R$ is convex.
>
> *Largest.* Let $g$ be convex with $g \leq \operatorname{card}$ on $[-R, R]$. Fix $t \in [0, R]$ and put $\theta = t/R \in [0, 1]$, so that $t = (1 - \theta)\cdot 0 + \theta\cdot R$. Convexity gives $g(t) \leq (1 - \theta)g(0) + \theta g(R) \leq (1 - \theta)\operatorname{card}(0) + \theta\operatorname{card}(R) = \theta = t/R$. For $t \in [-R, 0]$ use $t = (1 - \theta)\cdot 0 + \theta\cdot(-R)$ with $\theta = |t|/R$ in the same way. So $g(t) \leq |t|/R$ for all $t$, and $|t|/R$ is the envelope.
>
> At $t = 0.5$, $R = 2$: $0.5/2 = 0.25$.

> **Solution 13.7**
>
> (a) From $x_1 + 2x_2 = 4$ we get $x_2 = (4 - x_1)/2$. The constraints $x_1 \geq -2$ and $x_2 \geq 0$ (i.e. $x_1 \leq 4$) give $l_1 = -2$, $u_1 = 4$. Then $x_2 = (4 - x_1)/2$ ranges over $[0, 3]$ as $x_1$ goes from $4$ down to $-2$: $l_2 = 0$, $u_2 = 3$. (Check with LPs: minimising $x_1$ gives $-2$, maximising gives $4$, maximising $x_2$ gives $3$.)
>
> (b) Since $l_2 = 0$ the entry $x_2$ can never be negative and its card is $1$ whenever positive: its envelope is $x_2/3$. The surrogate is $(x_1)_+/4 + (x_1)_-/2 + x_2/3$.
>
> (c) On $C$, $x_2 = (4 - x_1)/2$, so for $x_1 \geq 0$: surrogate $= x_1/4 + (4 - x_1)/6 = 2/3 + x_1/12$, increasing in $x_1$, minimum $2/3$ at $x_1 = 0$. For $x_1 < 0$: $-x_1/2 + (4 - x_1)/6 = 2/3 - \tfrac23 x_1 > 2/3$. So the minimum is $2/3$ at $x = (0, 2)$ and $\operatorname{card}(x) \geq 2/3$ for every $x \in C$; since cardinalities are integers, the minimum cardinality is at least $\lceil 2/3\rceil = 1$. It equals $1$ (both $(0, 2)$ and $(4, 0)$ have cardinality $1$), so the bound is exact.

> **Solution 13.8**
>
> *Plain mean:* $43.2/5 = 8.64$.
>
> *Heuristic:* optimality in $x$: $\sum_i\operatorname{clip}(y_i - x, -1.5, 1.5) = 0$. Guess that the fifth residual is below $-1.5$ (contributing $-1.5$) and the others are inside: $(10.0 + 10.5 + 9.5 + 10.2 - 4x) - 1.5 = 0$, so $40.2 - 1.5 = 4x$ and $x = 9.675$. Check: residuals $0.325, 0.825, -0.175, 0.525$ all have magnitude $\leq 1.5$, and $3.0 - 9.675 = -6.675 < -1.5$. The outlier vector is $w = (0, 0, 0, 0, -6.675 + 1.5) = (0, 0, 0, 0, -5.175)$.
>
> *Polished estimate:* discard the flagged measurement: $(10.0 + 10.5 + 9.5 + 10.2)/4 = 40.2/4 = 10.05$. The heuristic estimate $9.675$ is biased downwards by the clipped pull of the outlier; the plain mean $8.64$ is biased much more.

> **Solution 13.9**
>
> *Sum of $\ell_2$ norms.* $\|c^{(1)}\| = 5 > 1.5$: $x^{(1)} = (1 - 1.5/5)(3, 4) = 0.7(3, 4) = (2.1, 2.8)$. $\|c^{(2)}\| = \sqrt2 \approx 1.414 \leq 1.5$: $x^{(2)} = (0, 0)$. $\|c^{(3)}\| = \sqrt{4.25} \approx 2.0616 > 1.5$: factor $1 - 1.5/2.0616 \approx 0.2724$, so $x^{(3)} \approx (0.1362, 0.5449)$.
>
> *$\ell_1$ (entrywise soft threshold at 1.5).* $x^{(1)} = (1.5, 2.5)$, $x^{(2)} = (0, 0)$, $x^{(3)} = (0, 0.5)$.
>
> The patterns of zeros differ in block 3: the sum-of-norms answer keeps *both* entries active (the block is treated as one unit), whereas the $\ell_1$ answer zeroes the first entry and keeps the second, leaving a half-active block. Blocks 1 and 2 have the same pattern in both answers.

> **Solution 13.10**
>
> Optimality: $x = x^{\text{cor}} - \gamma D^T s$ with $D = [1, -1]$, so $x_1 = a - \gamma s$, $x_2 = b + \gamma s$, with $s = \operatorname{sign}(x_1 - x_2)$ if $x_1 \neq x_2$ and $s \in [-1, 1]$ otherwise. If $x_1 < x_2$: $s = -1$, $x = (a + \gamma, b - \gamma)$, consistent iff $a + \gamma < b - \gamma$, i.e. $\gamma < (b - a)/2$. If $x_1 > x_2$: $s = +1$, $x = (a - \gamma, b + \gamma)$, which would need $a - \gamma > b + \gamma$, impossible since $a < b$ and $\gamma \geq 0$. The remaining case is $x_1 = x_2$: adding the two equations $2x_1 = a + b$, so $x_1 = x_2 = (a + b)/2$, and $s = (a - x_1)/\gamma = -(b - a)/(2\gamma) \in [-1, 1]$ iff $\gamma \geq (b - a)/2$. So
> $x = \begin{cases}(a + \gamma,\ b - \gamma) & \gamma < (b - a)/2 ,\\ \big(\tfrac{a + b}2,\ \tfrac{a + b}2\big) & \gamma \geq (b - a)/2 .\end{cases}$
> For $(2, 8)$: the threshold is $3$. At $\gamma = 2$: $x = (4, 6)$. At $\gamma = 5 \geq 3$: $x = (5, 5)$.

> **Solution 13.11**
>
> (a) $D x$ has entries $(0, -2.1, 0)$, so $s_2 = -1$. Use $x = x^{\text{cor}} - \gamma D^T s$ with $D^T s = (s_1, s_2 - s_1, s_3 - s_2, -s_3)$. First component: $0.45 = 0 - 0.5 s_1$ gives $s_1 = -0.9$. Last: $2.55 = 2.6 + 0.5 s_3$ gives $s_3 = -0.1$. Check the middle components: $x_2 = 0.4 - 0.5(-1 + 0.9) = 0.45$ ✓ and $x_3 = 3 - 0.5(-0.1 + 1) = 2.55$ ✓. All $|s_i| \leq 1$, and $s_2 = -1 = \operatorname{sign}(0.45 - 2.55)$. So the solution is $(0.45, 0.45, 2.55, 2.55)$.
>
> (b) At the constant solution $x = \bar x\mathbf{1}$, $Dx = 0$ so $s$ is free in $[-1, 1]^3$ and $x^{\text{cor}} - \bar x\mathbf{1} = \gamma D^T s$. Apply $D$: $Dx^{\text{cor}} = \gamma DD^T s$ (since $D\mathbf{1} = 0$), so $s = (DD^T)^{-1}Dx^{\text{cor}}/\gamma$, and feasibility $\|s\|_\infty \leq 1$ means $\gamma \geq \|(DD^T)^{-1}Dx^{\text{cor}}\|_\infty$. Here $Dx^{\text{cor}} = (-0.4, -2.6, 0.4)$ and $DD^T = \begin{bmatrix}2 & -1 & 0\\ -1 & 2 & -1\\ 0 & -1 & 2\end{bmatrix}$; solving gives $(DD^T)^{-1}Dx^{\text{cor}} = (-1.5, -2.6, -1.1)$, with infinity norm $2.6$. (Check the first row: $2(-1.5) - (-2.6) = -0.4$ ✓; second: $1.5 - 5.2 + 1.1 = -2.6$ ✓; third: $2.6 - 2.2 = 0.4$ ✓.)

> **Solution 13.12**
>
> (a) At $x = (1, 1)$ the weights are $w_1 = w_2 = 1/(\epsilon + 1)$, equal. Minimising $w_1(x_1 + x_2)$ over $C$ is the same as minimising $x_1 + x_2$, whose solution (vertex costs: $(1, 1)$: $2$; $(3, 0)$: $3$; $(0, 3)$: $3$) is $(1, 1)$. So $(1, 1)$ reproduces itself, for every $\epsilon > 0$.
>
> (b) The vertices have costs $w^T(3, 0) = 3w_1$, $w^T(0, 3) = 3w_2$ and $w^T(1, 1) = w_1 + w_2$. $(3, 0)$ is the unique minimiser iff $3w_1 < w_1 + w_2$, i.e. $w_2 > 2w_1$ (which also gives $3w_1 < 3w_2$). So the second entry must be penalised more than twice as heavily as the first; a different starting weight vector (not all ones) escapes the trap.

> **Solution 13.13**
>
> Take unit vectors with $u_1 + u_2 + u_3 = 0$: they are at $120^\circ$ to each other (an equilateral triangle of side lengths $1, 1, 1$ closes), so $u_i^T u_j = -1/2$. Then
> $Z = \begin{bmatrix} 1 & -\tfrac12 & -\tfrac12\\ -\tfrac12 & 1 & -\tfrac12\\ -\tfrac12 & -\tfrac12 & 1\end{bmatrix} = \tfrac32 I - \tfrac12\mathbf{1}\mathbf{1}^T .$
> It has unit diagonal; its eigenvalues are $0$ (eigenvector $\mathbf{1} = f$) and $3/2$ (twice), so $Z \succeq 0$ with null space $\operatorname{span}(f)$, and $Zf = 0$. $\Sigma = \begin{bmatrix} 2 & 1 & 1\\ 1 & 3 & 1\\ 1 & 1 & 4\end{bmatrix}$ and $\operatorname{Tr}(\Sigma Z) = \operatorname{Tr}\Sigma + 2(-\tfrac12)(1 + 1 + 1) = 9 - 3 = 6$. The true $\mathbf{1}^T d_0 = 1 + 2 + 3 = 6$ equals the dual value, so by the certificate argument of Worked example 13.12 the true decomposition is optimal; since the null space of $Z$ is $\operatorname{span}(f)$ the heuristic's $X$ equals $c\,ff^T$ with $c = 1$ from the off-diagonals of $\Sigma$, so the recovered $X = ff^T$ has rank $1$.

> **Solution 13.14**
>
> A certificate would be a Gram matrix of unit vectors $u_i$ with $u_1 + u_2 + 3u_3 = 0$. Then $3 = \|3u_3\| = \|u_1 + u_2\| \leq \|u_1\| + \|u_2\| = 2$, a contradiction. So no such $Z$ exists, and the optimality argument of Worked example 13.12 is unavailable.
>
> For $d = (0, 0, 4)$: $\Sigma - \operatorname{diag}(d) = \begin{bmatrix} 2 & 1 & 3\\ 1 & 2 & 3\\ 3 & 3 & 6\end{bmatrix}$. Its third row is the sum of the first two, and it is positive semidefinite: it is the Gram matrix (matrix of inner products) of the three vectors $p_1$, $p_2$, $p_1 + p_2$, where $p_1, p_2 \in \mathbb{R}^2$ have $p_1^T p_1 = p_2^T p_2 = 2$ and $p_1^T p_2 = 1$ (indeed then $p_3 = p_1 + p_2$ has $p_3^T p_3 = 2 + 2 + 2 = 6$, $p_1^T p_3 = 2 + 1 = 3$ and $p_2^T p_3 = 3$, matching $X$). A Gram matrix is always positive semidefinite, and its rank is $2$ because $p_1, p_2$ are independent. So $d = (0, 0, 4)$ is feasible with $\mathbf{1}^T d = 4 > 3$, and $\operatorname{Tr}X = 10 < 11 = \operatorname{Tr}(ff^T)$: the heuristic prefers this rank-two $X$.

> **Solution 13.15**
>
> (a) $uv^T$ has rank $1$, and $(uv^T)^T(uv^T) = \|u\|^2 vv^T$ has the single nonzero eigenvalue $\|u\|^2\|v\|^2$ (eigenvector $v$). So the single singular value is $\|u\|\|v\|$ and $\|uv^T\|_\ast = \|u\|_2\|v\|_2$. For $u = (2, -1, 2)$: $\|u\| = 3$; $v = (6, 8)$: $\|v\| = 10$; the value is $30$.
>
> (b) For $X \succeq 0$, $X = Q\Lambda Q^T$ with $\Lambda \succeq 0$ is already a singular value decomposition, so the singular values are the eigenvalues $\lambda_i \geq 0$ and $\sum\sigma_i = \sum\lambda_i = \operatorname{Tr}X$. For $X = \operatorname{diag}(3, -4)$ the singular values are $3$ and $4$, so $\|X\|_\ast = 7$, whereas $\operatorname{Tr}X = -1$.

> **Solution 13.16**
>
> As in Worked example 13.15 with $0.5$ in place of $0.3$. *$\lambda \geq 0.5$:* $S = I$ (the condition $0 = 0.5 + \lambda g$ is solvable with $|g| \leq 1$ iff $\lambda \geq 0.5$, and the diagonal conditions give $(S^{-1})_{ii} = 1$).
>
> *$\lambda = 0.3 < 0.5$:* $S_{12} < 0$, $g = -1$, $(S^{-1})_{12} = 0.5 - 0.3 = 0.2$ and $(S^{-1})_{ii} = 1$, so $S^{-1} = \begin{bmatrix} 1 & 0.2\\ 0.2 & 1\end{bmatrix}$ and
> $S = \frac{1}{0.96}\begin{bmatrix} 1 & -0.2\\ -0.2 & 1\end{bmatrix} \approx \begin{bmatrix} 1.0417 & -0.2083\\ -0.2083 & 1.0417\end{bmatrix} .$
> (The unpenalised $\hat\Sigma^{-1}$ has off-diagonal $-0.5/0.75 \approx -0.667$, so the penalty shrinks it to $-0.208$.)

> **Solution 13.17**
>
> | $(w, v)$ | margins $y_i(wx_i + v)$ | hinge sum | errors |
> |---|---|---|---|
> | $(0.5, 0)$ | $1.5, 1, -0.5, -0.5, 1, 1.5$ | $1.5 + 1.5 = 3$ | 2 |
> | $(1, 0)$ | $3, 2, -1, -1, 2, 3$ | $2 + 2 = 4$ | 2 |
> | $(1, 1.5)$ | $1.5, 0.5, 0.5, -2.5, 3.5, 4.5$ | $0.5 + 0.5 + 3.5 = 4.5$ | 1 |
>
> The hinge LP (minimum value $3$) prefers $(0.5, 0)$, which makes two errors. The best classifier for the true count is $(1, 1.5)$ with one error, although its hinge sum is the largest of the three: one point is misclassified with margin $-2.5$, which the hinge loss punishes heavily ($3.5$). The convex surrogate charges how *badly* a point is wrong, the count charges only *whether*.

> **Solution 13.18**
>
> (a) The constraints read $x \geq 2$, $x \leq 1$, $x \leq 0.5$, $x \geq -1$. The infeasible pairs are $\{1, 2\}$ and $\{1, 3\}$; $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$, $\{1, 4\}$ are feasible (e.g. $\{1, 4\}$: $x \geq 2$).
>
> (b) $\sum\lambda_i f_i(x) = (2\lambda_1 - \lambda_2 - 0.5\lambda_3 - \lambda_4) + (-\lambda_1 + \lambda_2 + \lambda_3 - \lambda_4)x$, so $g(\lambda) \geq 1$ requires $\lambda_1 + \lambda_4 = \lambda_2 + \lambda_3$ and $2\lambda_1 - \lambda_2 - 0.5\lambda_3 - \lambda_4 \geq 1$. Let $s = \lambda_1 + \lambda_4 = \lambda_2 + \lambda_3$, then $\mathbf{1}^T\lambda = 2s$ and, using $\lambda_2 + 0.5\lambda_3 \geq 0.5s$ and $\lambda_4 = s - \lambda_1$, the second condition implies $1 \leq 2\lambda_1 - 0.5s - (s - \lambda_1) = 3\lambda_1 - 1.5s \leq 1.5s$, so $s \geq 2/3$ and $\mathbf{1}^T\lambda \geq 4/3$. Equality holds for $\lambda = (2/3, 0, 2/3, 0)$: check $\tfrac23(2 - x) + \tfrac23(x - 0.5) = 1$ for all $x$. The heuristic therefore selects the pair $\{1, 3\}$ (the pair $\{1, 2\}$ would need $\lambda = (1, 1, 0, 0)$ with $\mathbf{1}^T\lambda = 2$): it prefers the pair whose inequalities are *farther apart*, which needs less multiplier weight. Both pairs have cardinality $2$, so the cardinality is correct.
>
> (c) Removing $f_1$ leaves $f_2, f_3, f_4$: $-1 \leq x \leq 0.5$, feasible. No single inequality is infeasible and removing any other one leaves an infeasible pair, so the minimum number of violations is $1$.

> **Solution 13.19**
>
> *First bound.* Let $x$ be feasible for (P). Each term of the budget constraint is nonnegative, so $0 \leq x_i \leq B$; hence $\operatorname{card}(x_i) \geq x_i/B$ for each $i$ (equal to $0$ when $x_i = 0$, and $1 \geq x_i/B$ otherwise). Summing, $\operatorname{card}(x) \geq \mathbf{1}^T x/B$, so $\mathbf{1}^T x + \beta\mathbf{1}^T x/B + \alpha^T x \leq \mathbf{1}^T x + \beta\operatorname{card}(x) + \alpha^T x \leq B$: $x$ is feasible for (R) with $\gamma = 1/B$. The other constraints and the objective are identical, so the feasible set of (R) contains that of (P) and its minimum is no larger.
>
> *Second bound.* If $x^\star$ is optimal for (P) and $x_i^\star \leq u_i$, then $\operatorname{card}(x_i^\star) \geq x_i^\star/u_i$ in the same way, so $x^\star$ satisfies $\mathbf{1}^T x + \beta\sum_i v_i x_i + \alpha^T x \leq B$ with $v_i = 1/u_i$; it is feasible for the relaxed problem built on those weights, and the relaxation's minimum is $\leq$ the value at $x^\star$, i.e. the optimal value of (P). (We use the *optimal* point only because the bound $u_i$ is justified for it.)
>
> *Which is better.* If $u_i \leq B$ then $v_i = 1/u_i \geq 1/B$, so the budget constraint of the second problem is *tighter* (its feasible set is smaller), its minimum is larger, and it is a better (higher) lower bound, while still valid.

> **Solution 13.20**
>
> (a) $\ln 1000 = 6.9078$, so $k\ln n = 207.2$ and $m/(k\ln n) = 200/207.2 \approx 0.965$.
>
> (b) $\ln 10^6 = 13.8155$, $k\ln n = 414.5$, and $0.965 \times 414.5 \approx 400$ measurements.
>
> (c) $k\ln n = 3\ln 40 = 11.07$, so the ratio for $m = 14$ is $14/11.07 \approx 1.26$. The two ratios ($0.965$ and $1.26$) are of the same order but are *not* the same constant: they come from different instances, different definitions of "success" (the lecture's is a visual reconstruction, ours is $90\%$ of exact recoveries) and different noise models. The theorem says only that *some* absolute constant $C$ works for suitable random $A$. Comparing the two numbers is a sanity check on the order of magnitude, not a determination of $C$.

## 13.16 Summary

A **convex-cardinality problem** is a convex problem with $\operatorname{card}$ in the objective or constraints. Fixing the sparsity pattern makes it convex, but there are $2^n$ patterns and the general problem is NP-hard (every Boolean LP is one). The catalogue is large: sparse design, regressor selection, sparse signal reconstruction, estimation with outliers, minimum number of violations, fewest-error classification, smallest infeasible subsets, portfolios with fixed costs, and piecewise-constant or piecewise-linear fits.

The **$\ell_1$ heuristic** replaces $\operatorname{card}(x)$ by $\gamma\|x\|_1$ (or imposes $\|x\|_1 \leq \beta$), tunes the parameter to hit the target sparsity, and then **polishes**: fix the support, re-solve the original convex problem. It is justified twice over: it is the convex relaxation of the Boolean model $|x_i| \leq Rz_i$, $z_i \in \{0, 1\}$, and $(1/R)\|x\|_1$ is the convex envelope of $\operatorname{card}$ on $\{\|x\|_\infty \leq R\}$; both views give a lower bound on the minimum cardinality. Bounds $l_i \leq x_i \leq u_i$ suggest the asymmetric weights $(x_i)_+/u_i + (x_i)_-/(-l_i)$. The **iterated weighted $\ell_1$** heuristic repeats the weighted step with $w_i = 1/(\epsilon + |x_i|)$ from the previous answer; it is majorise-minimise on $\sum_i\log(1 + |x_i|/\epsilon)$, so the surrogate never increases, but it is a local method and can stall (Worked example 13.7).

Applied to differences, the heuristic gives **total-variation reconstruction** (a few large jumps instead of many small ones; $\gamma_{\max}$ closes all jumps), the 2D version for images, piecewise-linear fits through second differences, and change detection in time-series parameters. For **matrices**, rank replaces card, the nuclear norm replaces $\ell_1$ and reduces to the trace on $X \succeq 0$; the factor-model problem is solved heuristically by minimising $\operatorname{Tr}X$, with a dual certificate that settles exactly when the true factor is recovered (and an instance where it is not). The **sum-of-norms** heuristic gives block sparsity through block soft thresholding. The $\ell_1$-penalised likelihood gives sparse inverse covariances (graphical models) with an explicit threshold in the two-variable case. For portfolios with fixed costs the heuristic plus polishing found the exhaustive optimum on a five-asset instance, and one relaxation certified a lower bound.

Remember:

- Sparsity is a combinatorial property; $\ell_1$ is its best convex surrogate, not a guarantee.
- Always polish, and always compare with a lower bound or with enumeration on a small instance.
- Reweighting helps but is a local method; the matrix analogues are the nuclear norm, the trace and (beyond the course) the log-determinant.
- Exact recovery theorems exist for random measurement matrices with $m \gtrsim k\log n$; they do not cover arbitrary $A$ or give the constant.
- The heuristics solve *convex* problems, so every step is a standard LP, QP, SOCP or SDP; Chapter 10's proximal operators, in particular soft thresholding, are the building blocks that make them scale.

## Sources

Primary course materials (Stanford EE364b, Convex Optimization II, https://web.stanford.edu/class/ee364b/):

- Lecture slides, *$\ell_1$-norm Methods for Convex-Cardinality Problems* (Part I), lecture file l1_slides: cardinality, convex-cardinality problems, hardness, the catalogue (sparse design, regressor selection, sparse signal reconstruction, outliers, minimum violations, fewest-error classifier, smallest infeasible set, portfolio with fixed costs, piecewise-constant and piecewise-linear fitting), the $\ell_1$ heuristic, polishing, relaxation and convex-envelope interpretations, weighted and asymmetric heuristics, LASSO and basis-pursuit denoising, the recovery results of Candès, Donoho, Romberg and Tao.
- Lecture slides, *$\ell_1$-norm Methods for Convex-Cardinality Problems, Part II*, lecture file l1_ext_slides: total variation reconstruction in 1D and 2D, the iterated weighted $\ell_1$ heuristic, sparse solution of linear inequalities, change detection in an AR(2) model, extension to matrices (nuclear norm, trace heuristic), factor modelling.
- Exercises, section 11 of the EE364b exercise collection: Problem 11.1 (sum-of-norms heuristic for block sparsity), 11.2 (sparse Bayes network identification), 11.3 (rank minimisation via the nuclear norm), 11.4 (portfolio investment with linear and fixed costs). Exercises 9, 16 and 19 above are adapted from Problems 11.1, 11.2 and 11.4, and Worked examples 13.14 and 13.15 and the five-asset instance are our own numerical versions (the problem set's data files were not available).
- Lecture slides on branch-and-bound (EE364b), consulted only for the remark on the random instance with $50$ variables and $100$ constraints (Section 13.7).

Author-constructed material that goes beyond the course (clearly marked in the text): the synthetic recovery experiment of Section 13.10 (NumPy `default_rng(2026)`), the Jensen-style proof of Theorem 13.2, the majorise-minimise proof of Theorem 13.3, the worked certificate examples 13.12 and 13.13, the one-dimensional classifier and infeasible-set examples, and the log-determinant paragraph at the end of Section 13.11, which is quoted from M. Fazel, H. Hindi and S. Boyd, "Log-det heuristic for matrix rank minimization with applications to Hankel and Euclidean distance matrices" (American Control Conference, 2003); this reference is supplementary and was not part of the course materials.

The slides cite Boyd and Vandenberghe, *Convex Optimization*, for two of their examples (regressor selection, numbered 6.4 on the slide, and total-variation reconstruction, Section 6.3.3); that text is supplementary reading and was not used directly.
