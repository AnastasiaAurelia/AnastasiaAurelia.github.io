## 16.1 Fast or certain: pick one, until now

Every method in this course so far has been judged by how fast it gets near the answer of a *convex* problem. Convexity is what makes that possible: a point where the gradient vanishes, or where no descent direction exists, is automatically the best point there is. Nonconvex problems break that guarantee. A hiker who walks downhill until the ground is flat has found *a* valley. Nothing in the local picture says whether a deeper valley lies behind the next ridge.

The slides for this lecture (EE364b, Branch and Bound Methods) state the trade-off in one line: convex methods are roughly always global and always fast, but for general nonconvex problems "we have to give up one". Two families result.

- **Local optimization** (gradient descent from Chapter 5, sequential convex programming, heuristics such as the $\ell_1$ method of Chapter 13) is fast, but it need not find the global solution. Even when it does, it cannot *certify* that it has.
- **Global optimization** finds the global solution and certifies it, but it is not always fast. Often it is slow, and in the worst case exponentially slow.

**Branch and bound** is the standard global method. Its defining feature is that it is *nonheuristic*. At every moment it holds two numbers, a lower bound $L$ and an upper bound $U$, with a proof that

$$
L \;\le\; p^\star \;\le\; U ,
$$

where $p^\star$ is the (unknown) global optimal value. It stops when $U - L \le \epsilon$, and at that moment it holds a certificate: the point that achieved $U$ is at most $\epsilon$ worse than the best point in the whole feasible set. You never again need to wonder whether a deeper valley exists, because $L$ is a proof that it does not.

The price is that the method may take exponentially many steps. The course says so openly: "often slow; exponential worst case performance", but "with luck" it can work well. This chapter shows why the idea is sound, proves that it terminates, and then studies two settings.

1. **Unconstrained nonconvex minimization** of a function over a box in $\mathbf{R}^m$ (Sections 16.2 to 16.4). The method divides the box into smaller boxes.
2. **Mixed Boolean-convex problems**, where some variables are restricted to $\{0, 1\}$ (Sections 16.5 and 16.6). The method splits on one Boolean variable at a time. The headline example is *minimum cardinality*: find the sparsest vector satisfying linear inequalities. Section 16.7 returns to the two-way partitioning problem of Chapter 15 and gives it a certificate.

Chapter 6 (cutting planes) and Chapter 7 (the ellipsoid method) also shrank a region that must contain the answer. There the region is a *localization set* for the minimizer of a convex function. Here no such cut exists, so the bookkeeping is different: we do not discard half of the space with one inequality, but we discard a piece of the space only when a *bound* proves that the piece cannot contain anything better than what we already have.

## 16.2 Bounds over a region

### The real problem: bounding a whole region with one cheap computation

Suppose someone hands you a function $f : \mathbf{R}^m \to \mathbf{R}$ and a box, and asks for its smallest value on the box to within $\epsilon = 0.01$. Evaluating $f$ at a million points proves nothing: the minimum could hide between them. To prove that no point in a region is good enough, you must say something about *all* infinitely many points of that region by doing finitely much work. Everything in branch and bound is built on cheap statements of that kind.

### Definitions and notation

A **rectangle** (or box) in $\mathbf{R}^m$ is a set

$$
Q = [l_1, u_1] \times [l_2, u_2] \times \cdots \times [l_m, u_m] ,
$$

with $l_i < u_i$. Its **edge lengths** are $u_i - l_i$, its **volume** is $\operatorname{vol}(Q) = \prod_i (u_i - l_i)$, and its **size** is the length of its longest edge, $\operatorname{size}(Q) = \max_i (u_i - l_i)$. The slides call this the diameter. Strictly, the longest edge is not the diameter in the Euclidean sense, but the two differ by at most the factor $\sqrt m$, so the distinction does not matter for anything below.

Let $Q_{\rm init}$ be the starting rectangle, which must contain all candidate points. For any rectangle $Q \subseteq Q_{\rm init}$ define the **region minimum**

$$
\Phi_{\min}(Q) \;=\; \inf_{x \in Q} f(x) .
$$

The global optimal value is $f^\star = \Phi_{\min}(Q_{\rm init})$. We cannot compute $\Phi_{\min}(Q)$; that is the whole difficulty. Instead we use two *bound functions* $\Phi_{\rm lb}$ and $\Phi_{\rm ub}$ that satisfy, for every rectangle $Q \subseteq Q_{\rm init}$,

$$
\Phi_{\rm lb}(Q) \;\le\; \Phi_{\min}(Q) \;\le\; \Phi_{\rm ub}(Q) .
$$

The sandwich alone is not enough. We also need the bounds to become *tight* when the rectangles become small:

$$
\forall \epsilon > 0\ \ \exists \delta > 0\ \ \forall Q \subseteq Q_{\rm init}:\quad \operatorname{size}(Q) \le \delta \;\Longrightarrow\; \Phi_{\rm ub}(Q) - \Phi_{\rm lb}(Q) \le \epsilon .
$$

Read it slowly: whatever accuracy $\epsilon$ you ask for, there is a size $\delta$ such that every rectangle smaller than $\delta$ has its two bounds within $\epsilon$ of each other. Finally the two functions must be *cheap*, because they are evaluated at every node of the search.

### Where the two bounds come from

Upper bounds are easy: **any point of $Q$ gives one**, because the minimum over a set cannot exceed the value at one of its points. So $\Phi_{\rm ub}(Q) = f(c)$ for the centre $c$ of $Q$ is legal. You can improve it by running a local optimization method started inside $Q$ (the slides mention exactly this). Whatever you do, the upper bound is the value of an actual point, so it also gives you a candidate solution.

Lower bounds are the hard half. The slides list several sources: a **convex relaxation** (a convex problem whose optimal value is below that of the original), **duality**, **Lipschitz bounds**, and others. Chapter 15 supplied powerful relaxations of nonconvex quadratic problems, and every one of them is a candidate $\Phi_{\rm lb}$.

> **Key idea: Lipschitz lower bound**
>
> Suppose $f$ is Lipschitz continuous with constant $K$, meaning $|f(x) - f(y)| \le K \|x - y\|_2$ for all $x, y \in Q_{\rm init}$. Let $Q$ have centre $c$. Every $x \in Q$ satisfies $\|x - c\|_2 \le \tfrac12 \sqrt{\sum_i (u_i - l_i)^2} =: r(Q)$, so
>
> $\displaystyle \Phi_{\min}(Q) \;\ge\; f(c) - K\, r(Q) .$
>
> Take $\Phi_{\rm lb}(Q) = f(c) - K r(Q)$ and $\Phi_{\rm ub}(Q) = f(c)$. The gap is $\Phi_{\rm ub} - \Phi_{\rm lb} = K r(Q)$, which is at most $\tfrac12 K \sqrt m \operatorname{size}(Q)$. It goes to $0$ as the size goes to $0$, so the tightness requirement holds with $\delta = 2\epsilon / (K\sqrt m)$.

The Lipschitz bound is the simplest valid choice, not a good one for high dimensions, and the lecture does not commit to it. It is the one we use in the one-dimensional worked example of the next section because it needs no solver, so you can follow every number. In one dimension $r(Q) = (u - l)/2$, and the gap of an interval is $K(u - l)/2$.

> **Warning: a wrong Lipschitz constant gives a wrong certificate**
>
> The bounds are only as trustworthy as $K$. If you guess a $K$ that is too small, the "lower bound" may lie above the true minimum, branch and bound will happily prune the region containing the global minimizer, and it will still print a certificate. Branch and bound's guarantees are conditional on the bound functions being *valid*. Section 16.3 shows how to get a safe $K$ for a concrete function.

## 16.3 The algorithm: split, bound, prune

### The procedure

Branch and bound for unconstrained nonconvex minimization, as presented in the slides, runs as follows.

1. Compute $L_1 = \Phi_{\rm lb}(Q_{\rm init})$ and $U_1 = \Phi_{\rm ub}(Q_{\rm init})$. Stop if $U_1 - L_1 \le \epsilon$.
2. Partition ("split") $Q_{\rm init}$ into two rectangles $Q_1 \cup Q_2$.
3. Compute $\Phi_{\rm lb}(Q_i)$ and $\Phi_{\rm ub}(Q_i)$ for $i = 1, 2$.
4. Update the global bounds: $L_2 = \min\{\Phi_{\rm lb}(Q_1), \Phi_{\rm lb}(Q_2)\}$ and $U_2 = \min\{\Phi_{\rm ub}(Q_1), \Phi_{\rm ub}(Q_2)\}$. Stop if $U_2 - L_2 \le \epsilon$.
5. Choose one of the current rectangles, split it, and repeat from step 3.

In general, at iteration $k$ there is a current partition $\mathcal{L}_k$ of $Q_{\rm init}$ into $k$ rectangles (the **leaves** of a binary tree) and

$$
L_k = \min_{Q \in \mathcal{L}_k} \Phi_{\rm lb}(Q), \qquad U_k = \min_{Q \in \mathcal{L}_k} \Phi_{\rm ub}(Q) .
$$

Why are these valid global bounds? The leaves cover $Q_{\rm init}$, and an infimum over a finite union of sets is the smallest of the infima over the pieces, so $f^\star = \min_{Q \in \mathcal{L}_k} \Phi_{\min}(Q) = \Phi_{\min}(Q^\ast)$ for *some* leaf $Q^\ast$ (no continuity of $f$ is needed for this). Then $L_k \le \Phi_{\rm lb}(Q^\ast) \le \Phi_{\min}(Q^\ast) = f^\star$. And $U_k$ is the smallest of values $\Phi_{\rm ub}(Q) \ge \Phi_{\min}(Q) \ge f^\star$, so $U_k \ge f^\star$. Hence $L_k \le f^\star \le U_k$ at every iteration, which is the certificate.

### Monotone bounds, trees and splitting rules

The slides remark that one may assume without loss of generality that $U_k$ is nonincreasing and $L_k$ is nondecreasing. Here is why this costs nothing. If a child rectangle $Q' \subset Q$ has $\Phi_{\rm lb}(Q') < \Phi_{\rm lb}(Q)$, the parent's bound is also a valid lower bound for the child (the child's minimum is at least the parent's minimum, which is at least the parent's lower bound), so we may *replace* the child's bound by $\max\{\Phi_{\rm lb}(Q'), \Phi_{\rm lb}(Q)\}$. This replacement only raises lower bounds, so it also keeps the tightness property: the gap $\Phi_{\rm ub} - \Phi_{\rm lb}$ of every rectangle can only shrink. The upper bound needs a different treatment. The parent's upper bound is the value of a point that may lie *outside* the child, so it is not in general an upper bound on the child's region minimum $\Phi_{\min}(Q')$. What it is, always, is an upper bound on the *global* value $f^\star$. So we keep the best point found so far (the **incumbent**) and from now on take

$$
U_k \;=\; \text{the smallest value } \Phi_{\rm ub}(Q) \text{ computed for any rectangle up to iteration } k .
$$

This number is at least $f^\star$, because each $\Phi_{\rm ub}(Q) \ge \Phi_{\min}(Q) \ge f^\star$. It is at most the minimum over the current leaves, so it is at least as good a bound. And it is nonincreasing, because the list it minimizes over only grows. With these conventions $L_k$ is nondecreasing, $U_k$ is nonincreasing, and $L_k \le f^\star \le U_k$ still holds. (Exercise 7 asks you to write this up.)

The process builds a **binary tree**: the root is $Q_{\rm init}$, the two children of a node are the two rectangles obtained by splitting it, and the leaves are the current partition. To run the algorithm you need three rules:

- **which** leaf to split,
- **which** edge (coordinate) to split,
- **where** to split along that edge.

The slides suggest as "some good rules": split the rectangle with the smallest lower bound, along its longest edge, in half. The first is greedy for the lower bound, because $L_k$ cannot rise unless the leaf that currently determines it is split. The second and third keep the rectangles from becoming long and thin, which Section 16.4 proves matters for convergence.

### Pruning

Suppose a leaf $Q$ has $\Phi_{\rm lb}(Q) > U_k$. Every point of $Q$ has $f(x) \ge \Phi_{\rm lb}(Q) > U_k \ge f^\star$, so $Q$ cannot contain a global minimizer, and we may **prune** it: delete it from the list for good. Pruning does not change the sequences $L_k$ and $U_k$ (a pruned leaf has a lower bound above $U_k \ge f^\star \ge L_j$ for every later $j$, so it could never be the leaf that sets a lower bound; and $U_k$ is the incumbent, which pruning does not touch), and it never throws away a minimizer. What it changes is *storage* and *effort*: the list of leaves stays short. The slides suggest tracking progress by the total pruned (or unpruned) volume or by the number of pruned (or unpruned) leaves, and the numbers in Section 16.6 are exactly of that kind.

### A one-dimensional worked example

Take

$$
f(x) = \sin x + \sin\!\big(\tfrac{10}{3}x\big) \quad\text{on } Q_{\rm init} = [2.7,\, 7.5] .
$$

This function has several local minima, so gradient descent started at a random point may end in the wrong one. To use the Lipschitz bound we need a constant $K$. The derivative is $f'(x) = \cos x + \tfrac{10}{3}\cos(\tfrac{10}{3}x)$. Each cosine is at most $1$ in absolute value, so $|f'(x)| \le 1 + \tfrac{10}{3} = \tfrac{13}{3}$ everywhere, and by the mean value theorem $|f(x) - f(y)| \le \tfrac{13}{3}|x - y|$. Use $K = 13/3 \approx 4.3333$. The bounds for an interval $[a, b]$ with centre $c = (a + b)/2$ are

$$
\Phi_{\rm ub}([a, b]) = f(c), \qquad \Phi_{\rm lb}([a, b]) = f(c) - \tfrac{13}{3}\cdot\tfrac{b - a}{2} .
$$

> **Worked example 16.1: branch and bound on a wiggly curve, $\epsilon = 0.5$**
>
> **Iteration 1.** The centre of $[2.7, 7.5]$ is $c = 5.1$ and $f(5.1) = -1.8872$. Half-width is $2.4$, so $\Phi_{\rm lb} = -1.8872 - \tfrac{13}{3}(2.4) = -1.8872 - 10.4 = -12.2872$. So $L_1 = -12.2872$, $U_1 = -1.8872$ and the gap is $10.4 > 0.5$.
>
> **Iteration 2.** There is only one leaf, so split it in half at $5.1$: $[2.7, 5.1]$ (centre $3.9$) and $[5.1, 7.5]$ (centre $6.3$). The upper bounds of the two children are $f(3.9)$ and $f(6.3)$; neither is below $-1.8872$, so $U_2 = -1.8872$. The lower bounds are $f(c) - \tfrac{13}{3}(1.2)$ for each child, and the smaller of the two gives $L_2 = -5.4676$.
>
> **Continuing.** At each step the leaf with the smallest lower bound is split in half. After iteration 4 the leaves are $[2.7, 3.9]$, $[3.9, 5.1]$, $[5.1, 6.3]$, $[6.3, 7.5]$. The leaf with the smallest lower bound is $[2.7, 3.9]$ and it is split into $[2.7, 3.3]$ and $[3.3, 3.9]$. The lower bound of $[2.7, 3.3]$ exceeds the current upper bound $U = -1.8872$, so it is **pruned**, with $0.6$ of the $4.8$ units of length discarded.
>
> The table lists the state after each iteration $k$ (that is, with $k$ leaves counted before pruning), until the gap falls below $0.5$.
>
> | $k$ | $L_k$ | $U_k$ | gap $U_k - L_k$ | unpruned leaves | pruned length |
> |---|---|---|---|---|---|
> | 1 | $-12.2872$ | $-1.8872$ | 10.400 | 1 | 0 |
> | 2 | $-5.4676$ | $-1.8872$ | 3.580 | 2 | 0 |
> | 3 | $-4.3465$ | $-1.8872$ | 2.459 | 3 | 0 |
> | 4 | $-3.7577$ | $-1.8872$ | 1.871 | 4 | 0 |
> | 5 | $-3.0008$ | $-1.8872$ | 1.114 | 4 | 0.6 |
> | 6 | $-2.9272$ | $-1.8872$ | 1.040 | 4 | 1.2 |
> | 7 | $-2.8678$ | $-1.8872$ | 0.981 | 4 | 1.8 |
> | 8 | $-2.8238$ | $-1.8872$ | 0.937 | 3 | 3.0 |
> | 9 | $-2.5841$ | $-1.8872$ | 0.697 | 3 | 3.3 |
> | 10 | $-2.4846$ | $-1.8872$ | 0.597 | 3 | 3.6 |
> | 11 | $-2.3337$ | $-1.8945$ | 0.439 | 4 | 3.6 |
>
> At $k = 11$ the gap is $0.439 \le 0.5$, so the method stops with the certificate $-2.3337 \le f^\star \le -1.8945$. The upper bound $-1.8945$ is attained at the point $5.175$ (the centre of the leaf $[5.1, 5.25]$). A fine grid search finds the true minimum $f^\star = -1.8996$ near $x = 5.1457$, so the bounds are right, and the certificate is much weaker than the answer: the method's incumbent point is in fact within $0.0051$ of the true optimum, but what the run has *proved* is only that it is within $0.439$.

Two lessons. First, the **upper bound converges long before the lower bound**: after the very first iteration $U = -1.8872$ is already within $0.0124$ of the truth, yet the *certificate* of how close it is takes 11 iterations. Finding good points and proving that nothing better exists are different tasks, and branch and bound pays for the second. Second, the table makes pruning visible: by iteration 10, $3.6$ of the original $4.8$ units of length have been proved irrelevant.

Tightening the tolerance makes the work grow, but slowly in this one-dimensional problem. Running the same algorithm with the same rules gives

| $\epsilon$ | 0.5 | 0.1 | 0.01 | 0.001 |
|---|---|---|---|---|
| iterations until $U - L \le \epsilon$ | 11 | 19 | 45 | 139 |
| unpruned leaves at the end | 4 | 8 | 24 | 84 |

<!-- visual:f16-1 -->

The figure draws the function together with the bound "tents" that the Lipschitz bound places beneath it. Each leaf carries an inverted V: its apex sits on the curve at the centre of the leaf, at height $\Phi_{\rm ub} = f(c)$, and its sides fall with slope $\pm K$ to the two ends of the leaf, where the height is $\Phi_{\rm lb}$. The curve cannot dip below the tent anywhere in the leaf. Notice that the tents are far below the curve for wide intervals and nearly touch it for narrow ones, which is exactly the tightness condition of Section 16.2, and notice which parts of the interval are greyed out as pruned.

The next interactive lets you run the algorithm yourself, one iteration at a time, and also try a *wrong* Lipschitz constant to see the failure described in the warning above.

<!-- visual:i16-1 -->

## 16.4 Why it terminates: condition number and small volume

The algorithm of Section 16.3 stops only if $U_k - L_k \le \epsilon$ eventually happens. Does it? The slides outline an argument; we complete it into a proof that also gives an explicit iteration count.

### The outline, and a gap in it

The slides argue as follows. Without pruning there are $k$ rectangles in the partition $\mathcal{L}_k$, and their total volume is $\operatorname{vol}(Q_{\rm init})$, so the smallest volume among them is at most $\operatorname{vol}(Q_{\rm init})/k$. For large $k$ at least one rectangle therefore has tiny volume. If tiny volume implied tiny *size*, that rectangle would have a small gap $\Phi_{\rm ub} - \Phi_{\rm lb}$, "hence $U_k - L_k$ is small". Two ingredients are needed: a way to turn small volume into small size (the next two subsections) and a way to turn one small rectangle into a small global gap. The last step needs care: a small gap on *one* rectangle does not by itself make $U_k - L_k$ small, because $L_k$ is the smallest lower bound over *all* leaves, and the leaf that sets $L_k$ may be a large one. Our proof closes this by using the rule "split the leaf with the smallest lower bound".

### Small volume implies small size

A rectangle can have tiny volume because one edge is tiny while the others are huge. Think of a thin long plank: small volume, large size. The right quantity is the **condition number** of a rectangle,

$$
\operatorname{cond}(Q) = \frac{\max_i (u_i - l_i)}{\min_i (u_i - l_i)} \;\ge\; 1 ,
$$

the ratio of its longest edge to its shortest. A cube has $\operatorname{cond} = 1$.

> **Theorem 16.1 (small volume implies small size)**
>
> For a rectangle $Q \subset \mathbf{R}^m$ with $\operatorname{cond}(Q) \le c$,
>
> $\displaystyle \operatorname{size}(Q) \;\le\; c^{(m-1)/m}\, \operatorname{vol}(Q)^{1/m} .$

**Proof.** Write $M = \max_i(u_i - l_i) = \operatorname{size}(Q)$ and $\mu = \min_i (u_i - l_i)$, so $M = \operatorname{cond}(Q)\,\mu$. The volume is the product of $m$ edge lengths, one of which is $M$ and each of the other $m - 1$ is at least $\mu$. Hence

$$
\operatorname{vol}(Q) \;\ge\; M \mu^{\,m-1} \;=\; M \Big(\frac{M}{\operatorname{cond}(Q)}\Big)^{m-1} \;=\; \frac{M^m}{\operatorname{cond}(Q)^{m-1}} \;\ge\; \frac{M^m}{c^{m-1}} .
$$

Rearranging gives $M^m \le c^{m-1}\operatorname{vol}(Q)$, and taking $m$-th roots gives the claim. ∎

*Sanity check.* A $4 \times 1$ rectangle in the plane has $m = 2$, $\operatorname{cond} = 4$, $\operatorname{vol} = 4$, and the theorem says $\operatorname{size} \le 4^{1/2} \cdot 4^{1/2} = 4$, which is tight: the size is exactly 4. A unit square has $\operatorname{cond} = 1$ and the bound gives $\operatorname{size} \le \operatorname{vol}^{1/2} = 1$, again tight.

> **Remark on the constant**
>
> The slide states the final inequality as $\operatorname{size}(Q) \le \tfrac12 \operatorname{vol}(Q)^{1/m}\operatorname{cond}(Q)$, with an extra factor $\tfrac12$ that comes from a different normalisation of "size" (the slide's intermediate line has $2\operatorname{size}(Q)$ in it). With size defined as the longest edge length, as above, a factor of $\tfrac12$ cannot hold: the unit square has size $1$ and $\tfrac12 \cdot 1^{1/2} \cdot 1 = 0.5$. Theorem 16.1 is the version that is correct for our convention. Since $c^{(m-1)/m} \le c$, it also implies $\operatorname{size}(Q) \le c \operatorname{vol}(Q)^{1/m}$, which has the same shape as the slide's bound.

### Splitting the longest edge keeps rectangles fat

The theorem is useful only if $\operatorname{cond}$ stays bounded for *every* rectangle the algorithm creates. The slides claim that splitting along the longest edge guarantees $\operatorname{cond}(Q) \le \max\{\operatorname{cond}(Q_{\rm init}), 2\}$, and that other rules, such as cycling through the variables, also bound it. Here is the proof for the longest-edge rule.

> **Theorem 16.2 (longest-edge splitting)**
>
> If a rectangle $Q$ is split in half along a longest edge, each child $Q'$ satisfies $\operatorname{cond}(Q') \le \max\{\operatorname{cond}(Q), 2\}$. Consequently every rectangle in the tree has condition number at most $c = \max\{\operatorname{cond}(Q_{\rm init}), 2\}$.

**Proof.** Let $M$ and $\mu$ be the longest and shortest edge lengths of $Q$, so $\operatorname{cond}(Q) = M/\mu$. The child has the same edges except that one edge of length $M$ is replaced by $M/2$. So the child's longest edge $M'$ is at most $M$, and its shortest edge is $\mu' = \min\{\mu, M/2\}$.

*Case 1: $\mu \le M/2$.* Then $\mu' = \mu$ and $\operatorname{cond}(Q') = M'/\mu \le M/\mu = \operatorname{cond}(Q)$.

*Case 2: $\mu > M/2$.* Then $\mu' = M/2$ and $\operatorname{cond}(Q') = M'/(M/2) \le M/(M/2) = 2$.

In both cases $\operatorname{cond}(Q') \le \max\{\operatorname{cond}(Q), 2\}$. Induction on the depth of the tree gives the second statement. ∎

*Sanity check.* Start from the rectangle $[0,4] \times [0,2]$, $\operatorname{cond} = 2$. Split the longest edge: $[0,2] \times [0,2]$, a square with $\operatorname{cond} = 1 \le 2$. Splitting a square $[0,2]^2$ along an edge (all edges are longest) gives $[0,1] \times [0,2]$ with $\operatorname{cond} = 2$. The bound $2$ is attained but never exceeded.

### The termination theorem with an explicit count

Now we assemble the proof. We assume the rules of Section 16.3: split the leaf with the smallest lower bound, along a longest edge, in half; lower bounds made monotone and $U_k$ taken as the incumbent, as described there; and a tightness constant $\delta$ for the tolerance $\epsilon$. Because the monotone replacement only raises lower bounds, $\delta$ works for the replaced bounds too.

> **Theorem 16.3 (branch and bound terminates)**
>
> Let $m$ be the dimension, $c = \max\{\operatorname{cond}(Q_{\rm init}), 2\}$, and let $\delta$ be the size below which every rectangle has $\Phi_{\rm ub} - \Phi_{\rm lb} \le \epsilon$. Put $v_0 = \delta^m / c^{m-1}$. The algorithm stops, with $U_k - L_k \le \epsilon$, after at most
>
> $\displaystyle k \;\le\; 1 + \big(2^{D+1} - 1\big), \qquad D = \text{the largest integer with } 2^D < \frac{\operatorname{vol}(Q_{\rm init})}{v_0}$
>
> iterations (if $\operatorname{vol}(Q_{\rm init}) \le v_0$ the root already satisfies the tolerance and $k = 1$). In particular $k \le 1 + 2 \operatorname{vol}(Q_{\rm init}) c^{m-1} / \delta^m$.

**Proof.** Suppose that at iteration $k$ the algorithm has not stopped, so $U_k - L_k > \epsilon$. For $j \le k$ let $Q_j$ be the leaf of $\mathcal{L}_j$ that is split to form $\mathcal{L}_{j+1}$ (for $j = k$ this split happens because the algorithm has not stopped). By our rule, $\Phi_{\rm lb}(Q_j) = L_j$, because $Q_j$ is the leaf with the smallest lower bound. Because $U_j = \min$ of all upper bounds evaluated so far and $Q_j$ is one of them, $\Phi_{\rm ub}(Q_j) \ge U_j$. Monotonicity gives $L_j \le L_k$ and $U_j \ge U_k$. Therefore

$$
\Phi_{\rm ub}(Q_j) - \Phi_{\rm lb}(Q_j) \;\ge\; U_j - L_j \;\ge\; U_k - L_k \;>\; \epsilon .
$$

By the contrapositive of the tightness property, $\operatorname{size}(Q_j) > \delta$. By Theorem 16.2, $\operatorname{cond}(Q_j) \le c$, and by Theorem 16.1,

$$
\operatorname{vol}(Q_j) \;\ge\; \frac{\operatorname{size}(Q_j)^m}{c^{m-1}} \;>\; \frac{\delta^m}{c^{m-1}} = v_0 .
$$

So every one of the rectangles $Q_1, \ldots, Q_k$ is a *distinct tree node* of volume larger than $v_0$. Each split halves the volume, so a node at depth $d$ (the root has depth 0) has volume $\operatorname{vol}(Q_{\rm init})/2^d$, and this exceeds $v_0$ only when $2^d < \operatorname{vol}(Q_{\rm init})/v_0$, that is, when $d \le D$. A binary tree with depth at most $D$ has at most $1 + 2 + \cdots + 2^D = 2^{D+1} - 1$ nodes. Hence $k \le 2^{D+1} - 1$ whenever the algorithm has *not* stopped at iteration $k$, so it must stop no later than iteration $2^{D+1}$. The last inequality in the statement follows from $2^D < \operatorname{vol}(Q_{\rm init})/v_0$. ∎

Pruning does not weaken the argument: it only removes leaves, and it removes only leaves that cannot be the one with the smallest lower bound.

> **Worked example 16.2: how many iterations does the guarantee allow?**
>
> Take the one-dimensional problem of Example 16.1, $m = 1$, $\operatorname{cond} = 1$, so $c = 2$ but $c^{m-1} = 1$. For $\epsilon = 0.1$ the gap of an interval of length $w$ is $K w/2$ with $K = 13/3$. This is at most $\epsilon$ iff $w \le 2\epsilon/K$, so $\delta = 0.2/(13/3) = 0.04615$ and $v_0 = \delta = 0.04615$. Now $\operatorname{vol}(Q_{\rm init})/v_0 = 4.8/0.04615 = 104$. The largest $D$ with $2^D < 104$ is $D = 6$ ($2^6 = 64$, $2^7 = 128$). So at most $2^7 - 1 = 127$ nodes can have volume above $v_0$, and Theorem 16.3 promises termination within $128$ iterations. The run of Section 16.3 stopped after $19$.
>
> The guarantee is a *worst-case* bound that ignores the function: it would still be $128$ if the function were nastier than ours, and it ignores pruning. In two dimensions with $Q_{\rm init} = [0,4] \times [0,2]$ ($c = 2$, volume 8) and $\delta = 0.1$: $v_0 = 0.01/2 = 0.005$, $\operatorname{vol}/v_0 = 1600$, $D = 10$ ($2^{10} = 1024 < 1600 < 2048$), so at most $2048$ iterations. With ten dimensions, the unit cube ($\operatorname{vol} = 1$, $c = 2$) and the same $\delta = 0.1$: $v_0 = 0.1^{10}/2^9 = 1.953 \times 10^{-13}$, $\operatorname{vol}/v_0 = 5.12 \times 10^{12}$, $D = 42$, and the guarantee is $2^{43} \approx 8.8 \times 10^{12}$ iterations. The bound grows like $(c/\delta)^m$.

The last sentence of the example is the honest summary of the theorem: the iteration count grows like $(1/\delta)^m$, **exponentially in the dimension**. This is not a weakness of the proof; it is the real nature of the method, and the reason the slides say "exponential worst case performance". Branch and bound is practical when the dimension is small, or when pruning removes most of the tree.

## 16.5 Mixed Boolean-convex problems

### The real problem: decisions that are on or off

Many practical problems mix two kinds of unknowns. Some are continuous (how much to produce, how much current to send), and some are yes-or-no decisions (open the factory or not, include the sensor or not, use this feature or not). Fix all the yes-or-no decisions and what remains is an ordinary convex problem. The difficulty is entirely in choosing the decisions, and there are exponentially many ways to do so.

### Definition

A **mixed Boolean-convex problem** has the form

$$
\begin{aligned}
\text{minimize}\quad & f_0(x, z)\\
\text{subject to}\quad & f_i(x, z) \le 0, \quad i = 1, \ldots, m\\
& z_j \in \{0, 1\}, \quad j = 1, \ldots, n ,
\end{aligned}
$$

with $x \in \mathbf{R}^p$ the **continuous variable**, $z \in \{0,1\}^n$ the **Boolean variable**, and all $f_i$ convex in $(x, z)$ jointly. Write $p^\star$ for the optimal value. For every *fixed* $z \in \{0,1\}^n$ the reduced problem in $x$ alone is convex.

The most direct method is brute force: solve the convex problem for each of the $2^n$ values of $z$ and keep the best. The slides put its range at $n \le 15$ or so, hopeless for $n \ge 20$. ($2^{20}$ is about a million convex problems, $2^{30}$ about a billion.) Branch and bound hopes to do much better, though in the worst case it also ends up solving all $2^n$ convex problems.

### The lower bound: relax the Booleans

Replace $z_j \in \{0,1\}$ by $0 \le z_j \le 1$:

$$
\begin{aligned}
\text{minimize}\quad & f_0(x, z)\\
\text{subject to}\quad & f_i(x, z) \le 0, \quad i = 1, \ldots, m\\
& 0 \le z_j \le 1, \quad j = 1, \ldots, n .
\end{aligned}
$$

This is a convex problem in $(x, z)$, so it can be solved efficiently, and its optimal value $L_1$ is a lower bound on $p^\star$: the relaxed problem *minimizes the same function over a larger set*, and a minimum over a larger set cannot be larger. If the relaxation is infeasible, $L_1 = +\infty$, and then the original problem is infeasible too.

### The upper bound: turn a relaxed point into a real one

Let $(x^\star, z^\star)$ solve the relaxation. Its Boolean part is typically fractional. An upper bound needs a *feasible* point of the original problem, so we manufacture one. The slides list three recipes.

- **Rounding.** Round each $z^\star_i$ to $0$ or $1$. The objective value there is an upper bound if the rounded point is feasible.
- **Round, then re-solve.** After rounding $z$, solve the convex problem in $x$ alone with $z$ fixed. This can only improve on keeping the old $x$, and it can repair feasibility.
- **Randomized rounding.** Draw each $z_i \in \{0, 1\}$ independently with $\operatorname{Prob}(z_i = 1) = z^\star_i$, optionally re-solve for $x$, and keep the best result over a number of samples.

Every one of these can fail to produce a feasible point; then the upper bound is $U_1 = +\infty$. If $U_1 - L_1 \le \epsilon$ we can stop already.

### Branching

Pick any index $k$ and form two subproblems of the original problem, identical except that the first adds the constraint $z_k = 0$ and the second adds $z_k = 1$. Each is again a mixed Boolean-convex problem, now with $n - 1$ Boolean variables. Every feasible point of the original problem is feasible for exactly one of them, so

$$
p^\star = \min\{\,p^\star_{z_k = 0},\; p^\star_{z_k = 1}\,\} .
$$

We bound each subproblem by the same recipe: solve its relaxation for a lower bound and round for an upper bound. Call the bounds $\tilde L, \tilde U$ for $z_k = 0$ and $\bar L, \bar U$ for $z_k = 1$.

### The new global bounds

> **Theorem 16.4 (bounds improve after branching)**
>
> $L_2 = \min\{\tilde L, \bar L\}$ satisfies $L_1 \le L_2 \le p^\star$, and $U_2 = \min\{\tilde U, \bar U, U_1\}$ satisfies $p^\star \le U_2 \le U_1$.

**Proof.** The relaxation of the subproblem with $z_k = 0$ is the root relaxation with one extra constraint, so its feasible set is smaller and its optimal value $\tilde L$ is at least $L_1$. The same holds for $\bar L$. Hence $\min\{\tilde L, \bar L\} \ge L_1$. Also, since $p^\star$ is the smaller of the two subproblem optima, and each subproblem optimum is at least its own relaxation value, $p^\star \ge \min\{\tilde L, \bar L\}$. For the upper bound: each of $\tilde U$, $\bar U$, $U_1$ is the value of a feasible point of the original problem (or $+\infty$), so each is at least $p^\star$, and so is their minimum. We may include $U_1$ in the minimum because we have kept the point that achieved it. (The slides say "we can assume w.l.o.g." that $\min\{\tilde U, \bar U\} \le U_1$ for exactly this reason.) ∎

### The algorithm and its termination

Continue forming a binary tree by choosing a leaf, splitting it on some Boolean variable, relaxing and bounding the two children. The convergence proof is, in the slides' words, trivial: no path from the root can have more than $n$ splits, because each split fixes one more Boolean variable. When all $n$ are fixed, the "relaxation" *is* the original convex problem, so its lower and upper bounds coincide. Therefore the tree has at most $2^{n+1} - 1$ nodes and the algorithm ends with $U = L$ after at most $2^n$ leaves have been completely resolved. That is the same count as brute force, plus the interior nodes. All the value of the method lies in **pruning**:

- **Prune** any node whose lower bound $L$ exceeds (or, if we only want strict improvements, equals) the current best upper bound $U$. The whole subtree below it, which may hold thousands of Boolean assignments, is dismissed with one convex solve.
- **Which node to split:** a common strategy picks the node with the smallest $L$, the same greedy rule as in Section 16.3. This is the only node whose splitting can raise the global lower bound.
- **Which variable to split:** the slides name two rules. The *least ambivalent* rule chooses a $k$ for which $z^\star_k$ is already $0$ or $1$ and whose Lagrange multiplier is the largest. The *most ambivalent* rule chooses the $k$ for which $|z_k^\star - 1/2|$ is smallest, the variable the relaxation is most unsure about. Neither rule is always better; the cardinality experiments below use the most ambivalent one.

> **Worked example 16.3: a coverage problem with three switches**
>
> A buyer needs at least $7$ units of a resource. Three suppliers sell a fixed package each, which must be bought whole or not at all: package $j$ costs $4, 5, 6$ and delivers $3, 4, 5$ units, respectively. Additional units can be bought on the spot market, in any quantity $x \ge 0$, at cost $2$ per unit. The problem is
>
> $\displaystyle \begin{aligned}\text{minimize}\quad & 4z_1 + 5z_2 + 6z_3 + 2x\\ \text{subject to}\quad & 3z_1 + 4z_2 + 5z_3 + x \ge 7,\quad x \ge 0,\quad z_j \in \{0, 1\}.\end{aligned}$
>
> The cost per unit of package $j$ is $4/3 = 1.33$, $5/4 = 1.25$, $6/5 = 1.20$, all below the spot price $2$. So the relaxation will use packages in the order of increasing cost per unit, and fractional packages are cheap.
>
> **Root.** Relaxation: buy package 3 fully ($5$ units, cost $6$), then $2$ more units from the next cheapest, package 2, at $4$ units per package, so $z_2 = 1/2$. Result: $z^\star = (0, \tfrac12, 1)$, $x^\star = 0$, $L_1 = 6 + 2.5 = 8.5$. Upper bound by rounding down the fractional variable: $z = (0, 0, 1)$ covers $5$ units, so the spot market must supply $x = 2$ at cost $4$: total $10$. So $U_1 = 10$, and the interval for $p^\star$ is $[8.5, 10]$.
>
> **Split on $z_2$** (it is the most ambivalent, at distance $0$ from $\tfrac12$).
>
> - $z_2 = 0$ (node A): the relaxation buys package 3 (5 units, cost 6) and then $2$ units from package 1 ($z_1 = \tfrac23$, cost $2.667$): $L = 8.667$.
> - $z_2 = 1$ (node B): package 2 gives $4$ units for $5$; $3$ more from package 3 ($z_3 = 0.6$, cost $3.6$): $L = 8.6$. Rounding $z_3$ up gives cost $11$; rounding down and buying $x = 3$ gives $5 + 6 = 11$.
>
> New global bounds: $L_2 = \min\{8.667, 8.6\} = 8.6 \ge 8.5$, and $U_2 = 10$, as Theorem 16.4 promises.
>
> **Split node B** (smallest $L$) on $z_3$ (the only fractional one, $0.6$).
>
> - $z_2 = 1, z_3 = 0$ (node C): $z_1 = 1$ and $x = 0$: covers $3 + 4 = 7$ at cost $9$. The relaxation is already Boolean, so $L = U = 9$.
> - $z_2 = 1, z_3 = 1$ (node D): covers $9 \ge 7$ at cost $5 + 6 = 11$, $L = U = 11$. Since $11 > U = 9$, **node D is pruned**.
>
> Now $U = 9$ and the leaves are A ($L = 8.667$) and C ($L = 9$); $L = 8.667$.
>
> **Split node A** (smallest $L$) on $z_1$ ($\tfrac23$).
>
> - $z_2 = 0, z_1 = 0$: needs $5$ units from package 3 and $x = 2$: cost $10 > 9$, pruned.
> - $z_2 = 0, z_1 = 1$ (node E): $3$ units from package 1, then $z_3 = 0.8$: $L = 4 + 4.8 = 8.8 < 9$, kept. Now $L = 8.8$.
>
> **Split node E** on $z_3$ ($0.8$): $z_3 = 0$ needs $x = 4$, cost $12$; $z_3 = 1$ costs $4 + 6 = 10$. Both exceed $9$ and are pruned. Only node C remains, so $L = U = 9$.
>
> **Result.** $p^\star = 9$ with $z = (1, 1, 0)$ and $x = 0$. A check by enumerating all eight assignments gives the same value. The tree developed $9$ relaxations, one more than brute force's $8$ convex problems, so at $n = 3$ branch and bound saves nothing. The point of the method is the scaling: pruned nodes in a tree with $n = 30$ or $n = 200$ dismiss astronomically many assignments at once.

<!-- visual:f16-2 -->

The figure draws the tree of Worked example 16.3. Each node shows its bounds $[L, U]$ (with the fixed Boolean values on the edge leading to it), pruned nodes are crossed out, and the global interval is listed beside each step. Watch the global interval $[L, U]$ shrink from $[8.5, 10]$ to $[9, 9]$, and notice that $U$ drops the moment a node with an *integral* relaxation solution appears (node C), and that the lower bound only moves when the node holding it has been split.

> **Warning: what "relaxation is integral" means**
>
> When the relaxation returns a Boolean $z^\star$, the node is *solved*: its $L$ and its $U$ coincide, and nothing below it needs to be explored. That is the typical way a leaf ends. The converse is not true: a fractional $z^\star$ does not by itself tell you that no good integral solution exists, only that the relaxation does not know.

## 16.6 Minimum cardinality: the sparsest solution, with a proof

### The problem

The $\ell_1$ heuristic of Chapter 13 finds *sparse* vectors, but it cannot say whether a sparser one exists. The **minimum cardinality** problem asks for the sparsest vector $x \in \mathbf{R}^n$ satisfying a set of linear inequalities,

$$
\begin{aligned}\text{minimize}\quad & \operatorname{card}(x)\\ \text{subject to}\quad & Ax \preceq b ,\end{aligned}
$$

where $\operatorname{card}(x)$ is the number of nonzero entries and $\preceq$ means componentwise $\le$. It is an exact version of questions such as "what is the smallest set of sensors that can still see every target?" or "what is the fewest assets that satisfy all portfolio constraints?". Chapter 13 explained that it is hard in general, and branch and bound is the way to solve small and medium instances *globally*.

### Rewriting it as a Boolean LP

Suppose we know finite numbers $L_i \le x_i \le U_i$ that hold for **every** feasible $x$. (This requires the feasible set to be nonempty and bounded in every coordinate, which the slides assume tacitly.) Introduce a Boolean variable $z_i$ meant to say "$x_i$ may be nonzero". The problem

$$
\begin{aligned}
\text{minimize}\quad & \mathbf{1}^T z\\
\text{subject to}\quad & L_i z_i \le x_i \le U_i z_i, \quad i = 1, \ldots, n\\
& Ax \preceq b\\
& z_i \in \{0, 1\}, \quad i = 1, \ldots, n
\end{aligned}
$$

has variables $x$ and $z$ and is a mixed Boolean-LP. It is equivalent to the original problem. If $z_i = 0$ the double inequality reads $0 \le x_i \le 0$, so $x_i = 0$. If $z_i = 1$ it reads $L_i \le x_i \le U_i$, which is true for every feasible $x$ and so costs nothing. So for a fixed feasible $x$ the admissible Boolean vectors $z$ are exactly those with $z_i = 1$ wherever $x_i \ne 0$, and the cheapest of them sets $z_i = 0$ exactly where $x_i = 0$, giving $\mathbf{1}^Tz = \operatorname{card}(x)$. Minimizing over $(x, z)$ therefore minimizes $\operatorname{card}(x)$.

### Getting the bounds $L_i$, $U_i$

Compute them rather than guess them. $L_i$ is the optimal value of the LP "minimize $x_i$ subject to $Ax \preceq b$", and $U_i$ is the optimal value of "maximize $x_i$ subject to $Ax \preceq b$". That is $2n$ LPs, done once. They have a bonus: if $L_i > 0$ or $U_i < 0$, then $x_i$ can never be zero, so we may fix $z_i = 1$ at once and remove that variable from the branching.

### The relaxation is an asymmetric $\ell_1$ norm

Relax $z_i \in \{0,1\}$ to $0 \le z_i \le 1$, and assume $L_i < 0 < U_i$. For a given $x$, the smallest $z_i$ allowed by $L_i z_i \le x_i \le U_i z_i$ is determined as follows.

- If $x_i \ge 0$, the right inequality needs $z_i \ge x_i / U_i$ (as $U_i > 0$), and the left inequality $L_i z_i \le x_i$ holds automatically because $L_i z_i \le 0 \le x_i$.
- If $x_i < 0$, the left inequality needs $z_i \ge x_i / L_i$. Dividing by the negative number $L_i$ flips the inequality, so this reads $z_i \ge (-x_i)/(-L_i)$, which is positive. The right inequality $x_i \le U_i z_i$ holds automatically because $x_i < 0 \le U_i z_i$.

Both conditions are consistent with $z_i \le 1$ because $L_i \le x_i \le U_i$. (If $L_i = 0$, then $x_i \ge 0$ for every feasible $x$ and only the first case occurs, so the $(x_i)_-$ term below is simply absent; symmetrically if $U_i = 0$. Worked example 16.4 is of this kind.) Writing $(x_i)_+ = \max\{x_i, 0\}$ and $(x_i)_- = \max\{-x_i, 0\}$, the relaxed problem eliminates $z$ and becomes

$$
\begin{aligned}\text{minimize}\quad & \sum_{i=1}^n \Big(\tfrac{1}{U_i}(x_i)_+ + \tfrac{1}{-L_i}(x_i)_-\Big)\\ \text{subject to}\quad & Ax \preceq b ,\end{aligned}
$$

an **asymmetric weighted $\ell_1$ norm**, exactly the objective of the weighted $\ell_1$ heuristics in Chapter 13, Section 13.6, with the weights set by the sizes of the feasible range. It is an LP. So the root relaxation of branch and bound for minimum cardinality *is* the standard $\ell_1$ heuristic, and in later nodes it is the same heuristic with some entries fixed to zero (those with $z_i = 0$) or forced to be allowed (those with $z_i = 1$).

### Upper bound, lower bound, rules

- **Upper bound.** Take the relaxed solution $x^\star$ and compute $\operatorname{card}(x^\star)$. It is a feasible point of the original problem, and a good one in practice because the $\ell_1$ heuristic is the well-known way to get sparse solutions.
- **Lower bound.** If the relaxed LP has optimal value $L$, then every feasible $x$ has $\operatorname{card}(x) \ge L$, and since $\operatorname{card}$ is an integer we may replace $L$ by $\lceil L \rceil$. This single rounding often closes a lot of the gap. In Exercise 14 it turns a root bound of $2.5$ into $3$, which, together with any feasible point of cardinality $3$, proves optimality without branching.
- **Pruning.** Because the objective is integral, a node with $\lceil L \rceil \ge U$ cannot contain a *strictly better* point and may be pruned.
- **Rules.** At every iteration split the node with the lowest lower bound, and split on the most ambivalent variable.

> **Worked example 16.4: covering a triangle**
>
> Let $n = 3$ and ask for the sparsest $x \in [0, 1]^3$ with $x_1 + x_2 \ge 1$, $x_2 + x_3 \ge 1$, $x_1 + x_3 \ge 1$. In the form $Ax \preceq b$ these are the three coverage inequalities (written as $-x_i - x_j \le -1$) plus $-x \preceq 0$ and $x \preceq \mathbf{1}$.
>
> **Bounds on $x$.** For each $i$, minimizing $x_i$ gives $L_i = 0$ (take $x_j = x_k = 1$), and maximizing gives $U_i = 1$. No variable is forced nonzero. Since $L_i = 0$, the negative-part term never appears, and the weights are $1/U_i = 1$.
>
> **Root.** The relaxation is: minimize $x_1 + x_2 + x_3$ subject to the three coverage inequalities. Adding the three inequalities gives $2(x_1 + x_2 + x_3) \ge 3$, so the optimal value is at least $1.5$, attained at $x^\star = (\tfrac12, \tfrac12, \tfrac12)$. So $L_1 = 1.5$ and, rounding up, the lower bound on cardinality is $\lceil 1.5 \rceil = 2$. The upper bound is $\operatorname{card}(x^\star) = 3$. Interval for $p^\star$: $[2, 3]$.
>
> **Branch on $z_1$** (all three are equally ambivalent; take the lowest index).
>
> - $z_1 = 0$ forces $x_1 = 0$, hence $x_2 \ge 1$ and $x_3 \ge 1$: $x = (0, 1, 1)$, relaxed value $2$, cardinality $2$. So this child has $L = U = 2$.
> - $z_1 = 1$: the variable $z_1$ now costs $1$ whatever $x_1$ is, and $x_1 = 1$ satisfies two of the three inequalities. What is left is to minimize $1 + z_2 + z_3$ with $z_2 \ge x_2$, $z_3 \ge x_3$, $x_2 + x_3 \ge 1$, which gives $1 + 1 = 2$. So this child has $L = 2$.
>
> Global bounds: $L = \min\{2, 2\} = 2$ and $U = 2$ (from the first child). They meet. The algorithm stops after one split, with the certificate that **no vector satisfying the three inequalities has fewer than $2$ nonzero entries**, and the point $(0, 1, 1)$ achieves it. Here the ceiling only tightens the root interval from $[1.5, 3]$ to $[2, 3]$; both child LPs have the integer value $2$, so the single split closes the gap with or without it.

### How well does it work? The course's experiments

The slides report three random instances, with the numbers below. We read the slides' "iteration" as one split, which solves two LPs (one per child) after the initial $2n$ LPs for the bounds on $x$ and the root LP; the LP count of the small instance (checked below) confirms this reading. (This differs from the convention of Section 16.3 and Worked example 16.5, where iteration $k$ is the state after $k - 1$ splits.)

| instance | variables $n$ | constraints | $2^n$ | result |
|---|---|---|---|---|
| small | 30 | 100 | $\approx 10^9$ | globally minimum cardinality $19$ found at iteration 8; proved optimal after 124 iterations; 309 LPs |
| larger | 50 | 100 | $\approx 10^{15}$ | minimum cardinality $31$; 3665 iterations, optimal point found by iteration 1300 |
| even larger | 200 | 400 | $1.6 \times 10^{60}$ | stopped after 10000 iterations (about 50 hours on one processor with 1 GB of RAM); optimal cardinality only known to lie in $[135, 179]$ |

*Arithmetic check of the 309.* Each of the $124$ iterations solves two child LPs, the root solve is one more, and the bounds on $x$ cost $2 \times 30 = 60$ LPs: $60 + 1 + 2 \times 124 = 309$. The slides' count of "309 LP solves (including 60 to calculate lower and upper bounds on each variable)" is exactly this.

Three observations from these numbers.

1. **Finding versus proving.** In the small instance the optimum $19$ appears by iteration $8$ but proving it needs $124$. In the larger one, the optimal point appears by iteration $1300$ out of $3665$. As in the one-dimensional example, good points arrive long before the proof.
2. **Heuristics are not enough.** On the $n = 50$ instance, the same one used in the lecture on $\ell_1$-norm methods, the basic $\ell_1$ heuristic (one LP) gives cardinality $44$, and the iterated weighted $\ell_1$ heuristic of Chapter 13 (four LPs) gives $36$, while the true optimum is $31$. The heuristics are cheap and they land within a few entries, but only branch and bound shows that $31$ cannot be beaten.
3. **A partial answer is still an answer.** For $n = 200$ the method did not finish, yet it proved that the optimal cardinality is at least $135$, and it removed a factor of about $10^{12}$ of the $1.6 \times 10^{60}$ possible sparsity patterns. A lower bound of $135$ with a feasible point of cardinality $179$ is a certificate about the heuristic's quality that no heuristic can give itself.

The slides track three diagnostics for each run, and they are the right things to watch in your own experiments: the global bounds $U_k$, $L_k$ and $\lceil L_k \rceil$ against the iteration number; the **portion of non-pruned sparsity patterns**, meaning the fraction of the $2^n$ Boolean assignments that still lie below some unpruned leaf (a leaf at depth $d$ stands for $2^{n-d}$ assignments, so this fraction is $\sum_{\text{leaves}} 2^{-d}$); and the **number of active leaves** in the tree.

To see all three on a reproducible instance, we ran the algorithm of this section on a random problem with $n = 16$ variables and $40$ constraints (the construction is given in the figure specification, and the verification script re-runs it).

> **Worked example 16.5: a complete run, $n = 16$**
>
> The $2n = 32$ bounding LPs show that $6$ of the $16$ entries have $L_i > 0$ or $U_i < 0$, so those $6$ variables are nonzero in every feasible point, and only $10$ Boolean variables remain to branch on: $2^{10} = 1024$ patterns.
>
> The root relaxation has $\lceil L_1 \rceil = 8$ and $U_1 = 14$. After one split the lower bound is $9$; by iteration 6 it is $10$, by iteration 12 it is $11$, and by iteration 27 it is $12$. The upper bound improves from $14$ to $13$ at iteration 13 and to $12$ at iteration 32, where it meets the lower bound: **the minimum cardinality is 12**, proved at iteration $32$, that is after $31$ splits, with $95$ LPs ($32$ bounding LPs, $1$ root LP and $2 \times 31$ child LPs: $32 + 1 + 62 = 95$).
>
> The fraction of remaining patterns falls to $0.3125$ by iteration 13, to $0.1367$ by iteration 27, and to $0.0898$ at iteration 31 with $9$ leaves left; the final iteration prunes all of them. Brute force over the $1024$ patterns would have solved $1024$ LPs.

<!-- visual:f16-3 -->

The figure plots the three quantities of Worked example 16.5 against the iteration number. Look first at the **staircase** of $\lceil L_k \rceil$: it only moves when the node that currently owns the smallest lower bound is split, so long flat stretches are normal and do not mean the method is stuck. Then look at the upper bound: it too moves rarely. Finally, the third panel shows the portion of non-pruned patterns, which decreases steadily even while the bounds stand still. That is the hidden progress the slides plot on a logarithmic axis.

## 16.7 Two-way partitioning with a certificate

### The problem and the node problems

Chapter 15 introduced the two-way partitioning problem

$$
\begin{aligned}\text{minimize}\quad & x^TWx\\ \text{subject to}\quad & x_i^2 = 1, \quad i = 1, \ldots, n,\end{aligned}
$$

where $W$ is symmetric, and its semidefinite relaxation, which gives a lower bound but no certificate of optimality. The exercise in the problem set (EE364b, exercises, section 14) asks you to put that relaxation inside branch and bound. Two simplifications come first.

- **Symmetry.** Replacing $x$ by $-x$ does not change $x^TWx$, so we may assume $x_1 = 1$ without loss of generality. This halves the search.
- **Node problems.** A node of the tree is a partial assignment: a set $F \subseteq \{1, \ldots, n\}$ of indices fixed to values $x_i = x_i^{\rm fixed} \in \{-1, +1\}$, and the node problem is the partitioning problem with those entries fixed.

### Lower bound

For a node, solve the SDP

$$
\begin{aligned}
\text{minimize}\quad & \operatorname{Tr}(WX)\\
\text{subject to}\quad & X_{ii} = 1, \quad i = 1, \ldots, n\\
& \begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} \succeq 0\\
& x_i = x_i^{\rm fixed}, \quad i \in F ,
\end{aligned}
$$

with variables $X \in \mathbf{S}^n$ and $x \in \mathbf{R}^n$. It is a valid lower bound because every feasible $x$ of the node problem gives a feasible point of the SDP: take $X = xx^T$. Then $X_{ii} = x_i^2 = 1$, the big matrix equals $vv^T$ with $v = (x, 1)$, which is positive semidefinite, and $\operatorname{Tr}(WX) = x^TWx$. So the SDP minimizes over a set that contains all the original feasible points, and its value is at most the node's optimal value. As the problem statement notes, if one adds the constraint that the $(n+1) \times (n+1)$ matrix has rank one, then $X = xx^T$ and the problem is exact; dropping the rank constraint is the relaxation.

### Upper bound

An upper bound needs a feasible sign vector. Solve the SDP, and find an eigenvector $v \in \mathbf{R}^{n+1}$ for the largest eigenvalue of the $(n+1) \times (n+1)$ matrix in the semidefinite constraint. Set

$$
\hat x_i = \operatorname{sign}(v_{n+1})\operatorname{sign}(v_i), \quad i = 1, \ldots, n .
$$

The reasoning: if the SDP solution happened to be rank one, the matrix would be $ww^T$ with $w = (x, 1)$, and its top eigenvector would be a multiple of $w$ (possibly with the opposite sign, because an eigenvector is only defined up to sign). Multiplying by $\operatorname{sign}(v_{n+1})$ makes the last entry positive, which recovers $x$ exactly. When the matrix is not rank one, the same recipe gives the nearest sign pattern to the dominant direction, and we evaluate $\hat x^TW\hat x$, the value of a genuine feasible point, as $U$. For the entries in $F$ one simply overwrites $\hat x_i$ by the fixed value.

### Branching

At each step develop the node with the smallest lower bound (the rule of Section 16.5) and split on one more variable $x_k \in \{-1, +1\}$. The exercise, with $n = 100$, asks you to develop four nodes by hand, recording both bounds in each node and the variable split along each branch, using CVX to solve the SDPs. We do not solve $100$-variable SDPs in this chapter. Instead we work out a tiny instance by hand, where every node bound can be derived exactly.

### Fixed entries pin down rows of $X$

The hand computation uses one fact.

> **Lemma 16.5 (fixing $x_i$ fixes row $i$ of $X$)**
>
> If $\begin{bmatrix} X & x\\ x^T & 1\end{bmatrix} \succeq 0$, $X_{ii} = 1$ and $x_i = \pm 1$, then $X_{ij} = x_i x_j$ for every $j$.

**Proof.** A symmetric matrix is positive semidefinite iff its Schur complement with respect to the corner entry $1$ is: $X - xx^T \succeq 0$. The $(i,i)$ entry of that matrix is $X_{ii} - x_i^2 = 1 - 1 = 0$. A positive semidefinite matrix $M$ satisfies $M_{ij}^2 \le M_{ii}M_{jj}$ for all $i, j$, so $M_{ii} = 0$ forces $M_{ij} = 0$ for all $j$. Thus $X_{ij} = x_ix_j$. ∎

> **Worked example 16.6: the frustrated triangle, solved with a certificate**
>
> Take $n = 3$ and $W_{ij} = 1$ for $i \ne j$, $W_{ii} = 0$, the example of Chapter 15 whose true optimum is $p^\star = -2$ and whose semidefinite bound is $-3$, a gap of $1$.
>
> **Root.** With $x_1 = 1$ fixed, the SDP bound is still $-3$: the argument $\operatorname{Tr}(WX) = \mathbf{1}^TX\mathbf{1} - 3 \ge -3$ does not depend on $x$, and Chapter 15's $X^\star$ together with $x = (1, -\tfrac12, -\tfrac12)$ is feasible and attains it. (Check: $X^\star - xx^T$ has entries $0$ in row and column $1$ and the block $\tfrac34\begin{bmatrix}1 & -1\\-1 & 1\end{bmatrix}$ otherwise, which is positive semidefinite.) The sign vector $\hat x = (1, 1, -1)$ is feasible with $\hat x^TW\hat x = (1 + 1 - 1)^2 - 3 = -2$. So $L_1 = -3$, $U_1 = -2$.
>
> **Branch on $x_2$.**
>
> - $x_2 = +1$. By Lemma 16.5 applied to indices $1$ and $2$: $X_{12} = 1$, $X_{13} = x_3$, $X_{23} = x_3$. Then $\operatorname{Tr}(WX) = 2(X_{12} + X_{13} + X_{23}) = 2(1 + 2x_3)$, and since $X_{33} = 1$ forces $x_3 \in [-1, 1]$, the minimum is $2(1 - 2) = -2$ at $x_3 = -1$. So $L = -2$, and the sign vector $(1, 1, -1)$ gives $U = -2$.
> - $x_2 = -1$. Now $X_{12} = -1$, $X_{13} = x_3$ and $X_{23} = -x_3$, so $\operatorname{Tr}(WX) = 2(-1 + x_3 - x_3) = -2$ for every $x_3$. So $L = -2$, and $(1, -1, 1)$ gives $U = -2$.
>
> Global bounds after one split: $L_2 = \min\{-2, -2\} = -2$ and $U_2 = -2$. **The method terminates with a certificate that $p^\star = -2$**, and the gap of Chapter 15 has been closed with two SDPs beyond the root. Notice what closed it: once two of the three entries are fixed, the relaxation has no room left to cheat (every row of $X$ is pinned), so it is exact.

The same effect is the general mechanism. Each fixed entry removes freedom from $X$, so deep nodes have tight SDP bounds, while the root bound may be loose. At $n = 100$ it takes many levels before bounds become tight, which is why the exercise only asks for four nodes.

## 16.8 Limits, assumptions and good practice

- **Branch and bound is exponential in the worst case.** Theorem 16.3 gives a count growing like $(c/\delta)^m$, and the Boolean tree can have $2^{n+1} - 1$ nodes. Whether a given instance is easy depends on how strongly the bounds prune, and one cannot tell in advance. The three experiments of Section 16.6 range from a few hundred LPs to a run of 50 hours that did not finish.
- **The certificate is only as good as the bound functions.** A Lipschitz constant that is too small, a "relaxation" that is not actually a relaxation, or a heuristic upper bound with a bug each silently destroy the guarantee. Always test the bound functions on instances where you can compute $\Phi_{\min}$ exactly.
- **Good bounds matter more than clever branching.** The Lipschitz bound of Section 16.3 is loose in higher dimensions; relaxations from Chapter 15 and the LP relaxations of Section 16.6 are what make large Boolean problems tractable.
- **Termination is relative to $\epsilon$.** For problems with an integer-valued objective (such as cardinality) $\epsilon$ can be $0$ and the result is an exact optimum. For continuous problems the output is an $\epsilon$-suboptimal point together with a proof, not the exact minimizer.
- **Upper bounds and lower bounds are different tasks.** Strong local search finds good points early, and a strong relaxation proves that nothing better exists. Invest in whichever one is currently the bottleneck: if $U$ is stuck, improve the rounding or local search; if $L$ is stuck, tighten the relaxation or branch more.
- **Storage.** Pruning reduces storage, but the active leaf count can still be large: the course's plot of active leaves for the $n = 50$ run has a vertical axis running to $1600$, and the $n = 200$ plot one running to $1000$.

## 16.9 Exercises

1. **(Concept)** You run gradient descent from 100 random starting points on a nonconvex function and 97 of the runs end at the same value $3.2$. (a) Does this certify that $f^\star = 3.2$? (b) What would constitute a certificate? (c) State precisely what a branch and bound run that stops with $U - L \le 0.01$ has proved.
2. **(Computation)** For $f(x) = \sin x + \sin(\tfrac{10}{3}x)$ and $K = \tfrac{13}{3}$, compute $\Phi_{\rm lb}$ and $\Phi_{\rm ub}$ on the interval $[3.5, 4.5]$ and their gap. How short must an interval be to have a gap of at most $0.1$?
3. **(Proof)** (a) Prove that if $f$ is $K$-Lipschitz on $[a, b]$ with centre $c$, then $\Phi_{\min}([a,b]) \ge f(c) - K(b - a)/2$. (b) Prove that $\sin x + \sin(\tfrac{10}{3}x)$ is $\tfrac{13}{3}$-Lipschitz on $\mathbf{R}$. (c) Numerically, $\max|f'|$ on $[2.7, 7.5]$ is $4.2856$. Why is it still correct to use $K = 13/3$ in a certificate, and not $4.2856$?
4. **(Computation)** Let $f(x) = (x^2 - 1)^2 + 0.3x$ on $[-2, 2]$. (a) Show that $K = 24.3$ is a valid Lipschitz constant. (b) Run the first three iterations of branch and bound (the root and two splits) with bounds $f(c)$ and $f(c) - K(b-a)/2$, always splitting the leaf with the smallest lower bound in half, and give $L$, $U$ and the leaf list after each. (c) The true minimum is $-0.3054$ at $x = -1.0356$. How far is $U$ from it?
5. **(Proof)** Under the "cycling" rule mentioned in the lecture, a rectangle at depth $t$ of the tree (the root has depth $0$) is split in half along coordinate $(t \bmod m) + 1$, so along every root-to-leaf path the split coordinates run through $1, 2, \ldots, m, 1, 2, \ldots$ in cyclic order. Prove that every rectangle created satisfies $\operatorname{cond}(Q) \le 2\operatorname{cond}(Q_{\rm init})$.
6. **(Computation)** Let $m = 3$, $Q_{\rm init} = [0, 2]^3$ and $\delta = 0.2$. Compute $c$, $v_0$, $D$ and the iteration bound of Theorem 16.3. By what factor does the bound grow when $\delta$ is halved?
7. **(Proof)** Show that replacing each child's lower bound by $\max\{\Phi_{\rm lb}(\text{child}), \Phi_{\rm lb}(\text{parent})\}$ keeps the bound valid and makes $L_k$ nondecreasing. State and prove the analogous statement for $U_k$.
8. **(Computation)** A partition has five leaves with $(\Phi_{\rm lb}, \Phi_{\rm ub})$ equal to $A(-3.0, 1.0)$, $B(-1.0, 0.5)$, $C(0.7, 2.0)$, $D(1.4, 3.0)$, $E(0.2, 0.9)$. Find $L$ and $U$, and decide which leaves are pruned. Then leaf $A$ is split into $A_1(-0.8, 0.3)$ and $A_2(0.6, 1.0)$; update $L$, $U$ and the pruning.
9. **(Computation)** Minimize $3z_1 + 5z_2 + 7z_3 + 2x$ subject to $2z_1 + 4z_2 + 5z_3 + x \ge 6$, $x \ge 0$, $z \in \{0,1\}^3$. Give the root relaxation, an upper bound by rounding, branch on the most ambivalent variable, and finish the tree. Confirm by enumeration.
10. **(Proof)** In a Boolean branch and bound tree, prove that the relaxation value $L(\text{node})$ is nondecreasing along every path from the root to a leaf. Illustrate with the paths of Worked example 16.3. What does an infeasible relaxation $L = +\infty$ mean for the node?
11. **(Application)** In the experiments of Section 16.6 the $n = 30$ instance took $309$ LPs. (a) How many nodes can a full binary tree on $30$ Boolean variables have, at most? (b) If every LP took one millisecond, how long would the worst case take, compared with $309$ LPs?
12. **(Derivation)** Let $L = (-2, -0.5)$ and $U = (4, 1)$. (a) For $x = (2, -0.25)$ find the smallest relaxed $z$ allowed by $L_iz_i \le x_i \le U_iz_i$, $0 \le z_i \le 1$. (b) Verify that $\mathbf{1}^Tz$ equals the asymmetric weighted $\ell_1$ expression of Section 16.6. (c) What changes when some $L_i > 0$?
13. **(Computation)** Minimize $\operatorname{card}(x)$ over $x \in \mathbf{R}^2$ subject to $x_1 + x_2 \ge 1$, $x_1 \le 3$, $x_2 \le 2$, $x_1 \ge -1$, $x_2 \ge 0.5$. Find the bounds $L_i$, $U_i$ by LPs, decide which $z_i$ are forced, solve the relaxation and conclude.
14. **(Application, beyond the course)** Five facilities sit on a ring, and each pair of neighbours $(i, i+1)$ (with $5 + 1 = 1$) must have $x_i + x_{i+1} \ge 1$ with $0 \le x_i \le 1$. Find the minimum number of nonzero entries and prove it, using the relaxation of Section 16.6 without any branching.
15. **(Application)** Two-way partitioning with $n = 3$ and $W = \begin{bmatrix} 0 & 2 & -1\\ 2 & 0 & 1\\ -1 & 1 & 0\end{bmatrix}$. With $x_1 = 1$, branch on $x_2$, compute the node bounds exactly, and give the optimal value with a certificate.
16. **(Proof)** Prove Lemma 16.5 in the form used in Worked example 16.6, and deduce that when $n - 1$ entries of $x$ are fixed the node SDP is exact.
17. **(Concept)** From the lecture's largest example ($n = 200$): (a) compute how many sparsity patterns remain if the factor $10^{12}$ is removed from $2^{200}$, and compare with $2^{200}$ itself; (b) compute the average time per iteration; (c) explain in two sentences what a partial run of this kind is still good for.

### Solutions

> **Solution 16.1**
>
> (a) No. Ninety-seven agreeing runs are evidence, not proof: a narrow, deep valley with a small basin of attraction can be missed by every start. (b) A **lower bound** $L$ with a proof that $f(x) \ge L$ for *all* $x$ in the domain, and $L$ close to $3.2$. (c) That $f^\star \ge L$ and that the best point found has value $U \le L + 0.01$, so it is at most $0.01$ worse than the global minimum.

> **Solution 16.2**
>
> The centre is $c = 4$ and $f(4) = \sin 4 + \sin(40/3) = -0.75680 + 0.69395 = -0.0629$, so $\Phi_{\rm ub} = -0.0629$. The half-width is $0.5$, so $\Phi_{\rm lb} = -0.0629 - \tfrac{13}{3}(0.5) = -0.0629 - 2.1667 = -2.2295$. The gap is $K(b - a)/2 = 2.1667$. A grid search finds the true minimum on the interval to be $-1.1339$, between the bounds as required.
>
> For gap $\le 0.1$ we need $\tfrac{13}{3}\cdot\tfrac{w}{2} \le 0.1$, so $w \le 0.2 \cdot 3/13 = 0.04615$.

> **Solution 16.3**
>
> (a) For $x \in [a, b]$, $|f(x) - f(c)| \le K|x - c| \le K(b - a)/2$ since the farthest point from the centre is an endpoint at distance $(b-a)/2$. Hence $f(x) \ge f(c) - K(b-a)/2$ for all $x$, and so is the infimum.
>
> (b) $f'(x) = \cos x + \tfrac{10}{3}\cos(\tfrac{10}{3}x)$ and $|\cos| \le 1$, so $|f'(x)| \le 1 + \tfrac{10}{3} = \tfrac{13}{3}$. By the mean value theorem, $|f(x) - f(y)| = |f'(\xi)||x - y| \le \tfrac{13}{3}|x - y|$.
>
> (c) The $4.2856$ comes from evaluating $f'$ on a finite grid. A grid maximum is a *lower* estimate of the true maximum, so it might be too small, and a constant that is too small can make a bound invalid and a certificate wrong. $13/3$ is proved for all $x$. The price of the safe constant is a small amount of looseness ($4.3333$ versus $4.2856$).

> **Solution 16.4**
>
> (a) $f'(x) = 4x^3 - 4x + 0.3$. Its absolute value is largest at the endpoints: $f'(2) = 24.3$, $f'(-2) = -23.7$, and at the interior critical points $x = \pm 1/\sqrt 3$ it is $0.3 \mp 1.5396$ in absolute value at most $1.84$. So $\sup|f'| = 24.3$ and $K = 24.3$ is valid.
>
> (b) *Iteration 1.* $c = 0$, $f(0) = 1$, half-width $2$: $\Phi_{\rm lb} = 1 - 24.3 \cdot 2 = -47.6$, $\Phi_{\rm ub} = 1$. So $L_1 = -47.6$, $U_1 = 1$.
>
> *Iteration 2.* Split at $0$. Leaf $[-2, 0]$: $c = -1$, $f(-1) = 0 - 0.3 = -0.3$, $\Phi_{\rm lb} = -0.3 - 24.3 = -24.6$. Leaf $[0, 2]$: $c = 1$, $f(1) = 0.3$, $\Phi_{\rm lb} = 0.3 - 24.3 = -24.0$. So $L_2 = -24.6$, $U_2 = -0.3$.
>
> *Iteration 3.* Split the leaf with the smallest lower bound, $[-2, 0]$, into $[-2, -1]$ (centre $-1.5$, $f = 1.1125$, $\Phi_{\rm lb} = 1.1125 - 12.15 = -11.0375$) and $[-1, 0]$ (centre $-0.5$, $f = 0.4125$, $\Phi_{\rm lb} = 0.4125 - 12.15 = -11.7375$). The leaves are $[-2,-1]$, $[-1, 0]$, $[0, 2]$ with lower bounds $-11.0375$, $-11.7375$, $-24.0$, so $L_3 = -24.0$, $U_3 = -0.3$ (the incumbent from $x = -1$), and no leaf is pruned.
>
> (c) $U = -0.3$ and the true minimum is $-0.3054$, so $U$ is only $0.0054$ above it, while the lower bound is still far away at $-24.0$. Again the point is found long before the proof.

> **Solution 16.5**
>
> Let the edge lengths of $Q_{\rm init}$ be $e_1, \ldots, e_m$. A rectangle at depth $t = qm + r$ ($0 \le r < m$) has been produced by $t$ splits in cyclic order along its path from the root, so coordinates $1, \ldots, r$ have been halved $q + 1$ times and coordinates $r + 1, \ldots, m$ have been halved $q$ times. The edge lengths are $e_i 2^{-q-1}$ for $i \le r$ and $e_i 2^{-q}$ for $i > r$. The longest edge is at most $2^{-q}\max_i e_i$ and the shortest is at least $2^{-q-1}\min_i e_i$. Therefore $\operatorname{cond}(Q) \le \dfrac{2^{-q}\max e_i}{2^{-q-1}\min e_i} = 2\operatorname{cond}(Q_{\rm init})$.

> **Solution 16.6**
>
> $\operatorname{cond}(Q_{\rm init}) = 1$, so $c = \max\{1, 2\} = 2$. $\operatorname{vol} = 8$, $v_0 = \delta^m/c^{m-1} = 0.008/4 = 0.002$. Then $\operatorname{vol}/v_0 = 4000$, the largest $D$ with $2^D < 4000$ is $D = 11$ ($2^{11} = 2048$, $2^{12} = 4096$), and the bound is $k \le 2^{D+1} = 4096$.
>
> With $\delta = 0.1$: $v_0 = 0.001/4 = 0.00025$, $\operatorname{vol}/v_0 = 32000$, $D = 14$ ($2^{14} = 16384 < 32000 < 32768$), and $k \le 2^{15} = 32768$. The bound grew by $32768/4096 = 8 = 2^m$: halving $\delta$ multiplies the volume ratio by $2^m$ and adds $m = 3$ levels to the tree.

> **Solution 16.7**
>
> *Validity.* Let $Q'$ be a child of $Q$. Every $x \in Q'$ lies in $Q$, so $f(x) \ge \Phi_{\min}(Q) \ge \Phi_{\rm lb}(Q)$, hence $\Phi_{\min}(Q') \ge \Phi_{\rm lb}(Q)$. Also $\Phi_{\min}(Q') \ge \Phi_{\rm lb}(Q')$. So the larger of the two is a valid lower bound, and $\tilde\Phi_{\rm lb}(Q') = \max\{\Phi_{\rm lb}(Q'), \Phi_{\rm lb}(Q)\}$ is valid.
>
> *Monotonicity.* After the replacement, every leaf replacing a parent has a lower bound at least the parent's. $L_k$ is the minimum over the leaves of $\mathcal{L}_k$; $\mathcal{L}_{k+1}$ is obtained by deleting one leaf $Q$ and adding its two children, whose bounds are at least $\tilde\Phi_{\rm lb}(Q)$. So every leaf of $\mathcal{L}_{k+1}$ has a bound at least $L_k$ (the old leaves because they were in $\mathcal{L}_k$, the children because of the replacement). Hence $L_{k+1} \ge L_k$. Pruned leaves only make the minimum larger.
>
> *Upper bounds.* Every value $\Phi_{\rm ub}$ ever computed is at least $f^\star$, because it is at least $\Phi_{\min}$ of its own region, which is at least $f^\star$. So define $U_k$ as the minimum of all upper bounds computed up to iteration $k$. This is a valid upper bound on $f^\star$, and it is nonincreasing because the minimum is taken over a growing list. (A parent's bound need not be copied to a child as a bound on the *child's* region minimum, since the parent's best point may lie outside the child; it only has to be a bound on the *global* value.)

> **Solution 16.8**
>
> Initially $L = \min\{-3.0, -1.0, 0.7, 1.4, 0.2\} = -3.0$ and $U = \min\{1.0, 0.5, 2.0, 3.0, 0.9\} = 0.5$. A leaf is pruned when its lower bound exceeds $U = 0.5$: $C$ ($0.7$) and $D$ ($1.4$) are pruned. $E$ has $\Phi_{\rm lb} = 0.2 \le 0.5$, so it survives, as do $A$ and $B$.
>
> After splitting $A$: $U = \min\{0.5, 0.3, 1.0\} = 0.3$. The leaves are $A_1(-0.8, 0.3)$, $A_2(0.6, 1.0)$, $B(-1.0, 0.5)$, $E(0.2, 0.9)$. Prune the leaves with $\Phi_{\rm lb} > 0.3$: $A_2$. The remaining leaves $A_1$, $B$, $E$ have lower bounds $-0.8$, $-1.0$, $0.2$, so $L = -1.0$ and the gap is $0.3 - (-1.0) = 1.3$. Note that $L$ rose from $-3.0$ to $-1.0$ only because the leaf that owned the old minimum was split.

> **Solution 16.9**
>
> *Root relaxation.* Costs per unit: package 1 $3/2 = 1.5$, package 2 $5/4 = 1.25$, package 3 $7/5 = 1.4$, spot $2$. Fill in order of cost per unit: package 2 fully (4 units, cost 5), then $2$ more units from package 3, $z_3 = 0.4$ (cost $2.8$): $z^\star = (0, 1, 0.4)$, $x = 0$, $L_1 = 7.8$.
>
> *Upper bound.* Round $z_3$ down to $0$: coverage $4$, buy $x = 2$ on the spot market: $5 + 4 = 9$. (Rounding up gives $z = (0,1,1)$ at cost $12$.) $U_1 = 9$.
>
> *Branch on $z_3$* (distance $0.1$ from $\tfrac12$, versus $0.5$ for $z_1$; $z_2 = 1$ is integral).
>
> - $z_3 = 0$: relaxation: package 2 (4 units, 5), then $2$ more units from package 1 ($z_1 = 1$): cost $5 + 3 = 8$, $z = (1, 1, 0)$, $x = 0$. Integral, so $L = U = 8$.
> - $z_3 = 1$: package 3 gives $5$ units for $7$; one more unit from package 2, $z_2 = 0.25$ (cost $1.25$): $L = 8.25$.
>
> Now $U = 8$, and node $z_3 = 1$ has $L = 8.25 > 8$, so it is pruned. $L = U = 8$: the optimum is $8$ at $z = (1, 1, 0)$.
>
> *Enumeration.* Costs of all eight $z$ (with the cheapest spot purchase to cover demand $6$): the minimum over them is $8$ at $(1,1,0)$.

> **Solution 16.10**
>
> A child's relaxation is its parent's relaxation plus the constraint $z_k = 0$ or $z_k = 1$. Adding a constraint to a minimization cannot lower its optimal value. Hence $L(\text{child}) \ge L(\text{parent})$, and by induction $L$ is nondecreasing along any path. For the example: path $\text{root} \to B \to C$ has $L$ values $8.5, 8.6, 9$; path $\text{root} \to A \to E$ has $8.5, 8.667, 8.8$; path $\text{root} \to B \to D$ has $8.5, 8.6, 11$.
>
> If the relaxation of a node is infeasible, $L = +\infty$, and the node itself (not just its relaxation) is infeasible, because every feasible point of the node problem is feasible for its relaxation. Such a node is pruned immediately, since $+\infty > U$ for every finite $U$.

> **Solution 16.11**
>
> (a) A full binary tree with $30$ levels of splits has $2^{31} - 1 = 2{,}147{,}483{,}647$ nodes. (b) At one millisecond per LP, that is $2{,}147{,}483.6$ seconds, about $24.9$ days, against $0.309$ seconds for the $309$ LPs actually used. Pruning removed all but a vanishing fraction of the tree.

> **Solution 16.12**
>
> (a) $x_1 = 2 \ge 0$: need $z_1 \ge x_1/U_1 = 2/4 = 0.5$. $x_2 = -0.25 < 0$: need $z_2 \ge x_2/L_2 = -0.25/(-0.5) = 0.5$. Both are at most $1$, so $z = (0.5, 0.5)$.
>
> (b) $\mathbf{1}^Tz = 1.0$. The weighted expression is $\tfrac{1}{U_1}(x_1)_+ + \tfrac{1}{-L_1}(x_1)_- + \tfrac1{U_2}(x_2)_+ + \tfrac{1}{-L_2}(x_2)_- = \tfrac14 \cdot 2 + 0 + 0 + \tfrac{1}{0.5}\cdot 0.25 = 0.5 + 0.5 = 1.0$. They agree.
>
> (c) If $L_i > 0$ the variable can never be zero, so $z_i = 1$ is forced and variable $i$ is removed from the branching; the weighted-norm derivation (which assumed $L_i < 0 < U_i$) is not used for it. If $U_i < 0$ the same holds.

> **Solution 16.13**
>
> *Bounds.* Minimizing $x_1$ gives $L_1 = -1$ (the constraint $x_1 \ge -1$ is active and $x_2 = 2$ keeps $x_1 + x_2 = 1$ feasible); maximizing gives $U_1 = 3$. For $x_2$: $L_2 = 0.5$, $U_2 = 2$. Since $L_2 = 0.5 > 0$, $z_2 = 1$ is forced.
>
> *Relaxation.* With $z_2 = 1$, the relaxed problem is to minimize $z_1 + 1$ with $L_1z_1 \le x_1 \le U_1z_1$, that is $-z_1 \le x_1 \le 3z_1$, and the constraints. The choice $x = (0, 1)$ is feasible ($0 + 1 \ge 1$, $x_2 = 1 \in [0.5, 2]$) with $z_1 = 0$, value $1$. Every feasible point has $x_2 \ne 0$ so $\operatorname{card} \ge 1$. So $L = 1$ and the point $(0, 1)$ has cardinality $1$: $U = 1$. The minimum cardinality is $1$, certified at the root, with no branching.

> **Solution 16.14**
>
> *Bounds.* $L_i = 0$ (set $x_i = 0$ and its two neighbours to $1$, then fill the rest with ones) and $U_i = 1$.
>
> *Relaxation.* With $L_i = 0$, $U_i = 1$ the relaxation is: minimize $\sum_i x_i$ subject to $x_i + x_{i+1} \ge 1$ (cyclic). Adding the five inequalities gives $2\sum x_i \ge 5$, so the value is at least $2.5$. The point $x = (\tfrac12, \ldots, \tfrac12)$ attains it. So $L = 2.5$ and, because cardinality is an integer, $\lceil L \rceil = 3$ is a lower bound on the minimum number of nonzeros.
>
> *Upper bound.* The vector $(1, 0, 1, 0, 1)$ satisfies every neighbour pair ($1 + 0$, $0 + 1$, $1 + 0$, $0 + 1$, $1 + 1$), and has cardinality $3$. So $3 \le p^\star \le 3$. An enumeration of all $2^5$ zero/nonzero patterns agrees. Two things work together here. The ceiling raises the lower bound from $2.5$ to $3$. The upper bound comes from the hand-picked feasible point: the branch and bound upper bound $\operatorname{card}(x^\star)$ of the relaxed point is $5$ (the relaxed optimum $(\tfrac12, \ldots, \tfrac12)$ is unique, since equality in the sum forces every pair sum to be $1$ around an odd cycle), so the algorithm's own root interval is $[3, 5]$, and without the ceiling it would be $[2.5, 5]$.

> **Solution 16.15**
>
> With $x_1 = 1$ fixed, $\operatorname{Tr}(WX) = 2(2X_{12} - X_{13} + X_{23})$. Branch on $x_2$.
>
> - $x_2 = +1$: by Lemma 16.5, $X_{12} = 1$, $X_{13} = x_3$, $X_{23} = x_3$. Then $\operatorname{Tr}(WX) = 2(2 - x_3 + x_3) = 4$ for every $x_3$, so $L = 4$.
> - $x_2 = -1$: $X_{12} = -1$, $X_{13} = x_3$, $X_{23} = -x_3$, so $\operatorname{Tr}(WX) = 2(-2 - x_3 - x_3) = -4 - 4x_3$. Since $x_3 \in [-1, 1]$, the minimum is $-8$ at $x_3 = 1$: $L = -8$.
>
> The sign vector $x = (1, -1, 1)$ has $x^TWx = 2(2\cdot(-1) + (-1)(1) + (1)(-1)) = -8$, so $U = -8$. Global bounds: $L = \min\{4, -8\} = -8 = U$. The optimal value is $-8$, attained at $(1, -1, 1)$ (and by symmetry at $(-1, 1, -1)$), with the certificate that the other branch cannot go below $4$.

> **Solution 16.16**
>
> The proof is that of Lemma 16.5 in the text. For the consequence, fix $n - 1$ entries, say all except $x_k$. By the lemma, every entry $X_{ij}$ with $i$ or $j$ fixed equals $x_ix_j$. The only free quantities are $x_k \in [-1, 1]$ (since $X_{kk} = 1$ and the Schur complement is positive semidefinite) and $X_{kk} = 1$, a constant. Hence $\operatorname{Tr}(WX) = \sum_{i,j \ne k}W_{ij}x_ix_j + 2x_k\sum_{i \ne k}W_{ik}x_i + W_{kk}$, which is an affine function of $x_k$. Conversely, every $x_k \in [-1, 1]$ is feasible: with these entries $X - xx^T$ has a single nonzero entry, $1 - x_k^2 \ge 0$ in position $(k, k)$, so it is positive semidefinite. An affine function on $[-1, 1]$ is minimized at an endpoint $x_k = \pm 1$. At an endpoint every entry of $x$ is a sign and $X = xx^T$, so the SDP value equals the objective $x^TWx$ of a feasible point of the node problem and is therefore at least the node optimum. Since the SDP value is also at most the node optimum, the node bound is exact.

> **Solution 16.17**
>
> (a) $2^{200} \approx 1.6 \times 10^{60}$. Removing a factor $10^{12}$ leaves $1.6 \times 10^{60}/10^{12} = 1.6 \times 10^{48}$ patterns: an enormous reduction on paper, yet still $1.6 \times 10^{48}$ patterns. (b) $50$ hours $= 180{,}000$ seconds over $10{,}000$ iterations is $18$ seconds per iteration. (c) The run is not a proof of optimality, but it still ends with a feasible point of cardinality $179$ and a proof that nothing has fewer than $135$ nonzeros, so it certifies how far from optimal that point can be (at most $44$ entries) and shows what the pruning bought.

## 16.10 Summary

Branch and bound is a **global optimization** method for nonconvex problems whose distinguishing feature is a **certificate**: at every iteration it holds a proven lower bound $L$ and a proven upper bound $U$ on the optimal value, and it stops when $U - L \le \epsilon$.

- It needs two cheap functions on each region: an upper bound (the value at any point, or a local optimization) and a lower bound (convex relaxation, duality, Lipschitz or other bounds), with $\Phi_{\rm lb} \le \Phi_{\min} \le \Phi_{\rm ub}$, becoming tight as regions shrink.
- The algorithm builds a binary tree by splitting one region at a time (smallest lower bound first, longest edge, in half), updates $L_k = \min \Phi_{\rm lb}$ over the leaves and $U_k$ = the best (incumbent) $\Phi_{\rm ub}$ found so far, and prunes leaves with $\Phi_{\rm lb} > U_k$.
- Splitting the longest edge keeps $\operatorname{cond}(Q) \le \max\{\operatorname{cond}(Q_{\rm init}), 2\}$, small volume then means small size, and with the smallest-lower-bound rule the method terminates after at most about $2\operatorname{vol}(Q_{\rm init})c^{m-1}/\delta^m$ iterations, exponential in the dimension $m$.
- For **mixed Boolean-convex problems** the lower bound is the convex relaxation $0 \le z \le 1$, upper bounds come from rounding (optionally re-solving for $x$, or randomized rounding), branching sets one $z_k$ to $0$ or $1$, and the tree has depth at most $n$, so termination is trivial.
- **Minimum cardinality** becomes a Boolean LP once $L_i \le x_i \le U_i$ are computed by $2n$ LPs; its relaxation is an asymmetric weighted $\ell_1$ problem, the cardinality of the relaxed solution is an upper bound, and $\lceil L \rceil$ is a lower bound. On the course's examples, proving optimality can take far longer than finding the optimum, and in the largest example only an interval $[135, 179]$ was obtained after 10000 iterations.
- For **two-way partitioning** the SDP relaxation of Chapter 15, solved with some entries fixed, is the lower bound, and the sign of an eigenvector gives the upper bound.

What to remember: the certificate is conditional on the bounds being valid; the method is exponential in the worst case and pays off when pruning is effective; finding a good point and proving there is no better one are different tasks.

## Sources

Course materials used (Stanford EE364B, Convex Optimization II, https://web.stanford.edu/class/ee364b/):

- Lecture slides "Branch and Bound Methods": basic ideas and attributes; unconstrained nonconvex minimization with lower and upper bound functions, the algorithm, pruning, convergence analysis (bounding the condition number, small volume implies small size); mixed Boolean-convex problems (relaxation, upper bounds, branching, new bounds from subproblems, the Boolean algorithm and branching rules); the minimum cardinality example with the three reported experiments (30, 50 and 200 variables).
- Exercises, section 14 (Branch and bound for partitioning), used in Section 16.7: the node SDP, the eigenvector upper bound and the instruction to develop four nodes for $n = 100$. Exercise 15 is adapted from it, with $n = 3$ so that every bound can be derived by hand.
- Cross-references within this book: Chapter 13 ($\ell_1$ heuristic, weighted $\ell_1$ and convex-cardinality problems) and Chapter 15 (SDP relaxation of two-way partitioning, the frustrated triangle).

Author-created material (not from the course): the wiggly-curve example and its Lipschitz constant, the explicit termination count of Theorem 16.3 and its proof (the slides give only the outline, and the version of Theorem 16.1 with constant $c^{(m-1)/m}$), the three-supplier coverage example, the triangle and ring cardinality examples, the $n = 16$ seeded experiment, Exercises 3 to 12 and 14 to 17, and the $n = 3$ partitioning tree. The remark on the factor $\tfrac12$ in the slide's size bound is the author's own check.
