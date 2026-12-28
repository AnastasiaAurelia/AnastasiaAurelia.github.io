## 7.1 Why not simply try everything?

A small video studio has 13 weeks of editing time left this year and four projects competing for it. Each project is all or nothing: half a documentary earns nothing. The studio's estimates are below, with profit in thousands of dollars.

| Project | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Profit $c_j$ | 21 | 9 | 40 | 24 |
| Editing weeks $a_j$ | 7 | 4 | 8 | 6 |

Writing $x_j = 1$ if project $j$ is accepted and $x_j = 0$ otherwise, the decision is the integer program

$$
\begin{aligned}
\text{maximize}\quad & 21x_1 + 9x_2 + 40x_3 + 24x_4\\
\text{subject to}\quad & 7x_1 + 4x_2 + 8x_3 + 6x_4 \le 13\\
& x_j \in \{0, 1\} \quad (j = 1, \ldots, 4).
\end{aligned}
$$

Chapter 6 taught you to write models like this one: it is a **knapsack problem**, one budget constraint and a yes/no variable per item. This chapter is about the other half of the job, *solving* them. With four projects there are only $2^4 = 16$ ways to choose, and you could list them all before your coffee cools. The trouble begins when the list grows.

Lecture 12 of 15.053 makes the point with a table. Suppose a computer evaluates one billion candidate solutions per second. With $n$ binary variables there are $2^n$ candidates, so complete enumeration takes $2^n / 10^9$ seconds:

| $n$ | candidates $2^n$ | time at $10^9$ per second |
|---|---|---|
| 30 | $1.07 \times 10^{9}$ | about 1 second |
| 40 | $1.10 \times 10^{12}$ | about 18 minutes |
| 50 | $1.13 \times 10^{15}$ | about 13 days |
| 60 | $1.15 \times 10^{18}$ | about 37 years |
| 70 | $1.18 \times 10^{21}$ | about 37,000 years |

(The lecture's slide quotes 17 minutes, 11.6 days, 31 years and 31,000 years; it uses the convenient approximation $2^{10} \approx 10^3$. The exact powers of 2 give the slightly larger values in the table. Either way the message is the same.) Every ten extra variables multiply the time by $2^{10} = 1024$. A computer a thousand times faster buys you exactly ten more variables. The lecture pushes the thought experiment further: even a machine that evaluates a trillion solutions per second *and* instantly discards 99.9999999% of them as not worth considering is stuck at around 100 variables. Real scheduling, routing and investment models have thousands.

So any method that works must avoid looking at almost all of the solutions, and it must do so *without evaluating them*. The lecture puts it as a slogan: eliminate far more than 99.99999999999999999999% of the solutions unseen. Two ideas make that possible, and they are the two halves of this chapter.

- **Branch and bound** organizes the candidates into a tree and uses linear programs to prove that whole branches of the tree cannot contain anything better than what we already have.
- **Cutting planes** add new linear constraints that every integer solution satisfies but that slice off fractional points, so that the linear programs give sharper information.

Both rest on one fact you already know from Chapter 6: the LP relaxation of a maximization problem gives an upper bound on what the integer program can achieve. Lecture 12 calls branch and bound "the starting point for all solution techniques for integer programming", and Lecture 13 presents cutting planes as the most powerful way to make it fast. We follow the same order.

## 7.2 The enumeration tree

### Splitting a problem in two

Complete enumeration can be organized as repeated splitting. Every feasible solution of the studio problem has either $x_1 = 0$ or $x_1 = 1$. So the problem splits into two smaller problems: the original one with the extra constraint $x_1 = 0$, and the original one with the extra constraint $x_1 = 1$. Each of those splits again on $x_2$, and so on.

Following the lecture, we draw this as a tree. The top node, node 1, stands for the original integer program, which we call IP(1). Its two **children**, nodes 2 and 3, stand for IP(2) and IP(3), obtained from IP(1) by adding $x_1 = 0$ and $x_1 = 1$ respectively; node 1 is their **parent**. In general:

> **Definition (enumeration tree)**
>
> Each node $j$ of the tree represents an integer program IP($j$): the original problem plus the constraints on the path from the root down to $j$. A node's children are obtained by adding one more constraint to it, chosen so that every feasible solution of the parent satisfies the constraint of exactly one child. The nodes at the bottom, with every variable fixed, are the **leaves**.

For binary variables the children of a node fix one more variable at 0 and at 1. With $n$ binary variables the full tree has $2^n$ leaves (one per candidate solution) and $1 + 2 + 4 + \cdots + 2^n = 2^{n+1} - 1$ nodes. For the studio problem that is 16 leaves and 31 nodes.

Two properties of the splitting matter for everything that follows. Lecture 12 tests them with a multiple-choice question, and they deserve a careful statement.

> **Key idea: splitting loses nothing and duplicates nothing**
>
> (1) Every feasible solution of a parent is feasible for exactly one of its children, so the parent's feasible set is the disjoint union of its children's feasible sets. (2) Consequently the best solution of the parent is the better of the best solutions of its children: $z_{IP}(\text{parent}) = \max\{z_{IP}(\text{child 1}), z_{IP}(\text{child 2})\}$, where $z_{IP}(j)$ denotes the optimal value of IP($j$), taken to be $-\infty$ if IP($j$) is infeasible.

A solution with $x_1 = 0$ cannot also have $x_1 = 1$, which is why no solution is feasible for both children; the lecture's quiz flags the opposite claim as the false one.

### Eliminating whole subtrees

The **subtree** of a node consists of the node and all of its descendants. The subtree of node 2 contains every candidate with $x_1 = 0$: half of all candidates. If we could decide, in one step, that the subtree of node 2 contains nothing worth having, we would discard half the work at a stroke. Discarding the subtree of a node at depth $d$ removes $2^{n-d}$ leaves at once.

Lecture 12 names the two situations in which a subtree can be discarded:

- we have **solved** the integer program at the root of the subtree, so we know its best solution and need not look inside; or
- we have **proved** that the integer program at the root of the subtree cannot contain a solution better than one we already have.

That raises an obvious objection, which a character in the lecture voices: if we could solve the integer program at a node, why not solve the original problem directly? The answer is that we do not solve IP($j$) itself. We solve something much easier, its linear programming relaxation, and that turns out to be enough surprisingly often.

## 7.3 Bounds from the LP relaxation

### The relaxation of each node

> **Definition (LP relaxation of a node)**
>
> LP($j$) is the linear program obtained from IP($j$) by replacing every requirement $x_k \in \{0, 1\}$ by $0 \le x_k \le 1$ (and, for general integer variables, by dropping the integrality requirement), keeping all other constraints, including the fixings on the path to node $j$. We write $z_{LP}(j)$ for its optimal value (or say it is infeasible) and $\mathbf{x}(j)$ for an optimal solution.

The single fact that drives branch and bound is the one Lecture 12 labels "important observation".

> **Theorem 7.1 (the LP relaxation bounds the integer program)**
>
> For a maximization problem and every node $j$: (a) $z_{IP}(j) \le z_{LP}(j)$. (b) If LP($j$) is infeasible, so is IP($j$). (c) If the optimal solution $\mathbf{x}(j)$ of LP($j$) happens to satisfy all integrality requirements, then $\mathbf{x}(j)$ is optimal for IP($j$) and $z_{IP}(j) = z_{LP}(j)$.

**Proof.** Every feasible point of IP($j$) satisfies all the constraints of LP($j$): the integrality requirement $x_k \in \{0, 1\}$ implies $0 \le x_k \le 1$, and every other constraint is the same. So the feasible set of IP($j$) is contained in that of LP($j$). (a) A maximum over a larger set can only be larger or equal, so $z_{IP}(j) \le z_{LP}(j)$. (b) If the larger set is empty, so is the smaller one. (c) If $\mathbf{x}(j)$ is integral it lies in the smaller set, and no point of the smaller set can do better than $z_{LP}(j)$ by part (a), so $\mathbf{x}(j)$ is optimal for IP($j$). ∎

Part (a) is what "bound" means in "branch and bound". For a minimization problem every inequality reverses: the LP relaxation gives a *lower* bound, $z_{IP}(j) \ge z_{LP}(j)$. In this chapter we work with maximization, as the course does.

### Solving the knapsack relaxation greedily

For a single knapsack constraint, LP($j$) needs no simplex method at all. Lecture 12 suggests thinking of the objective as dollars and the constraint as a weight limit. Then the natural plan is to pack items in decreasing order of **value per unit of weight** $c_j/a_j$, taking each whole as long as it fits and then the fraction of the next item that fills the knapsack exactly. Lecture 13 calls this the "greedy method" and adds that it could just as well be called the "sly method".

For the studio problem the ratios are $21/7 = 3$, $9/4 = 2.25$, $40/8 = 5$ and $24/6 = 4$. Packing in the order 3, 4, 1, 2: project 3 uses 8 weeks, leaving 5. Project 4 needs 6, so we take $5/6$ of it. The knapsack is full:

$$
\mathbf{x}(1) = \left(0, 0, 1, \tfrac56\right), \qquad z_{LP}(1) = 40 + 24 \cdot \tfrac56 = 40 + 20 = 60 .
$$

So no selection of projects can earn more than 60. Why is the greedy packing optimal for the LP? A tempting argument ("the best items first, obviously") is not a proof, and the claim is false if values may be negative or weights zero. Here is a proof under clear hypotheses.

> **Theorem 7.2 (the greedy solution of the knapsack LP)**
>
> Consider maximize $\sum_j c_j x_j$ subject to $\sum_j a_j x_j \le b$ and $0 \le x_j \le 1$, with all $c_j \ge 0$, all $a_j > 0$ and $b \ge 0$. Sort the items so that $c_1/a_1 \ge c_2/a_2 \ge \cdots \ge c_n/a_n$. If $\sum_j a_j \le b$, then $\mathbf{x} = (1, \ldots, 1)$ is optimal. Otherwise let $k$ be the first item with $a_1 + \cdots + a_k > b$; the greedy solution $x_1 = \cdots = x_{k-1} = 1$, $x_k = (b - a_1 - \cdots - a_{k-1})/a_k$, $x_{k+1} = \cdots = x_n = 0$ is optimal, and at most one variable, $x_k$, is fractional.

**Proof.** If all items fit, $(1, \ldots, 1)$ is feasible and each $x_j$ is at its largest allowed value with $c_j \ge 0$, so nothing beats it. Otherwise set $y = c_k/a_k \ge 0$, the ratio of the item that is cut. For *any* feasible $\mathbf{x}$, add and subtract $y\sum_j a_j x_j$:

$$
\sum_j c_j x_j = \sum_j (c_j - y a_j)\, x_j + y \sum_j a_j x_j .
$$

Bound the two pieces separately. In the first sum, a term with $c_j - y a_j > 0$ is at most $c_j - y a_j$ because $x_j \le 1$, and a term with $c_j - y a_j \le 0$ is at most $0$ because $x_j \ge 0$. In the second piece, $y \ge 0$ and $\sum_j a_j x_j \le b$. Therefore

$$
\sum_j c_j x_j \;\le\; \sum_{j:\, c_j > y a_j} (c_j - y a_j) \;+\; y b \qquad\text{for every feasible } \mathbf{x}.
$$

The right-hand side does not depend on $\mathbf{x}$. Now check that the greedy solution attains it. For $j < k$, $c_j/a_j \ge y$, so $c_j - y a_j \ge 0$ and greedy sets $x_j = 1$, giving exactly $c_j - y a_j$ (which is the term in the bound, or zero if $c_j - y a_j = 0$). For $j > k$, $c_j - y a_j \le 0$ and greedy sets $x_j = 0$, giving $0$. For $j = k$, $c_k - y a_k = 0$. Finally greedy fills the knapsack exactly, so $y\sum_j a_j x_j = y b$. Both pieces meet their bounds, so greedy is optimal. ∎

Sanity check on the studio problem: $y = 24/6 = 4$. Only project 3 has $c_j > 4a_j$ ($40 > 32$); projects 1 and 2 have $21 < 28$ and $9 < 16$. The bound is $(40 - 32) + 4 \cdot 13 = 8 + 52 = 60$, which is exactly $z_{LP}(1)$.

At a node where some variables are fixed, the same method applies to the remaining items: subtract the weight of the items fixed at 1 from the capacity, add their value to the objective, and pack the free items greedily. If the fixed items alone already exceed the capacity, LP($j$) is infeasible.

### Bounds can only fall as we go down

> **Theorem 7.3 (monotone bounds)**
>
> If node $k$ is a child of node $j$, then $z_{LP}(k) \le z_{LP}(j)$ and $z_{IP}(k) \le z_{IP}(j)$.

**Proof.** IP($k$) and LP($k$) are IP($j$) and LP($j$) with one extra constraint. Adding a constraint can only shrink a feasible set, and the maximum over a smaller set is no larger. ∎

This is the fact behind Problem Set 6's first question, which asks what can be said about the LP value of a node whose value is hidden: the best answer is "at most the value of its parent". Together, Theorems 7.1 and 7.3 say that the LP value at a node is an upper bound on *everything* in the node's subtree.

## 7.4 The incumbent and the three pruning rules

### The best solution so far

An upper bound is useful only if we have something to compare it with. Lecture 12 introduces the comparison point:

> **Definition (incumbent)**
>
> The **incumbent** $\mathbf{x}^I$ is the best feasible integer solution found so far in the search, and $z_I$ is its objective value. Before any feasible solution is known, $z_I = -\infty$.

In the "vanilla" version of branch and bound the lecture describes, there is no initial incumbent: the algorithm waits until some LP relaxation happens to give an integral solution. Tutorial 10 starts instead from a trivially feasible solution, $\mathbf{x}^I = (0, 0, 0, 0)$ with $z_I = 0$ (any knapsack allows taking nothing), and the lecture notes that real solvers run special heuristics to find a good starting incumbent. All of these are fine; a better incumbent simply prunes more.

### The three rules

Suppose we solve LP($j$) at an **active** node $j$, a node that has been created but whose LP has not yet been solved. Three outcomes allow us to **prune** the node, that is, to discard its entire subtree (the course also says **fathom**; the two words mean the same thing).

> **Key idea: pruning rules for maximization**
>
> 1. **Infeasibility.** LP($j$) is infeasible. Then IP($j$) is infeasible (Theorem 7.1(b)), and the subtree contains no solutions at all.
> 2. **Bound.** $z_{LP}(j) \le z_I$. Every solution in the subtree has value at most $z_{LP}(j)$, so nothing in it beats the incumbent.
> 3. **Integrality.** $z_{LP}(j) > z_I$ and $\mathbf{x}(j)$ is integral. Then $\mathbf{x}(j)$ is optimal for IP($j$) (Theorem 7.1(c)); it becomes the new incumbent, and nothing else in the subtree can do better.
>
> If none applies, $z_{LP}(j) > z_I$ and $\mathbf{x}(j)$ is fractional: the subtree may still hide a better solution, so we **branch**.

Lecture 12 gives a small example of the bound rule on its own knapsack problem: with an incumbent of value 26, a node whose LP value is 25 is pruned, because $z_{IP} \le z_{LP} = 25 < 26$. Notice that the bound rule does not care whether $\mathbf{x}(j)$ is fractional or integral, and that the lecture's version uses "$\le$", not "$<$": a subtree whose best possible value merely *ties* the incumbent cannot improve on it, so it is pruned too.

The lecture's multiple-choice question asks under which condition a node can *not* be pruned. The answer is the branching case: LP($j$) feasible with $z_{LP}(j) > z_I$ (and, implicitly, a fractional solution).

A word on the analogy in the vocabulary. "Branch", "prune", "leaf" and "tree" suggest a gardener cutting off dead wood. The image is apt for pruning, and Lecture 12 jokes that branch and bound is "family friendly, so long as you don't mind pruning children". It breaks down in one respect: a gardener sees the dead wood, while we never see the solutions we discard. We discard them because of a *proof* (a bound), not an inspection. That is the whole point.

## 7.5 The branch-and-bound algorithm

### The algorithm in one box

Lecture 12 fits the algorithm on one slide, and Tutorial 10 repeats it with the same three cases. In our notation:

```
start: node 1 = the original IP is active; incumbent value zI = -infinity
       (or the value of any known feasible solution)
while some node is active:
    select an active node j and mark it inactive
    solve LP(j); let x(j) be an optimal solution and zLP(j) its value
    Case 1: LP(j) infeasible, or zLP(j) <= zI        -> prune node j
    Case 2: zLP(j) > zI and x(j) is integral         -> incumbent := x(j),
                                                         zI := zLP(j); prune j
    Case 3: zLP(j) > zI and x(j) is fractional       -> choose a fractional
                                                         variable x_k; create
                                                         the children x_k = 0
                                                         and x_k = 1; mark
                                                         them active
end
the incumbent is optimal (if zI = -infinity, the IP is infeasible)
```

Tutorial 10 treats an infeasible LP as falling under Case 1 (an infeasible relaxation has value $-\infty$, which is certainly at most $z_I$), and so do we. Three choices are left open: which active node to select, which fractional variable to branch on, and how to obtain a starting incumbent. The lecture's answer to the first is "any active node can be selected; sometimes it can make a difference in speeding up the algorithm". We return to all three in Section 7.9. For the worked example we use the lecture's habit: process nodes in the order they were created, and create the $x_k = 0$ child before the $x_k = 1$ child. We always branch on the fractional variable of the greedy solution, which is unique by Theorem 7.2 (at most one variable is fractional).

### Worked example: the studio's projects

> **Worked example 7.1: branch and bound on the studio problem**
>
> *Node 1.* No incumbent: $z_I = -\infty$. From Section 7.3, $\mathbf{x}(1) = (0, 0, 1, \tfrac56)$ and $z_{LP}(1) = 60$. Fractional, so Case 3: branch on $x_4$. Node 2 adds $x_4 = 0$; node 3 adds $x_4 = 1$.
>
> *Node 2* ($x_4 = 0$). Free items in ratio order: 3 (ratio 5), 1 (ratio 3), 2 (ratio 2.25). Project 3 uses 8 weeks, leaving 5; project 1 needs 7, so take $5/7$ of it. $\mathbf{x}(2) = (\tfrac57, 0, 1, 0)$ and $z_{LP}(2) = 40 + 21 \cdot \tfrac57 = 40 + 15 = 55$. Fractional, $55 > -\infty$: Case 3. Branch on $x_1$: node 4 adds $x_1 = 0$, node 5 adds $x_1 = 1$.
>
> *Node 3* ($x_4 = 1$). Project 4 is in: 6 weeks used, 7 left, value 24 so far. Greedy on the rest: project 3 needs 8, so take $7/8$ of it. $\mathbf{x}(3) = (0, 0, \tfrac78, 1)$ and $z_{LP}(3) = 24 + 40 \cdot \tfrac78 = 24 + 35 = 59$. Case 3. Branch on $x_3$: node 6 adds $x_3 = 0$, node 7 adds $x_3 = 1$.
>
> *Node 4* ($x_4 = 0$, $x_1 = 0$). Free: 3, then 2. Project 3 (8 weeks) and project 2 (4 weeks) both fit, using 12 of 13 weeks. $\mathbf{x}(4) = (0, 1, 1, 0)$ and $z_{LP}(4) = 49$. Integral and $49 > -\infty$: Case 2. **New incumbent** $\mathbf{x}^I = (0, 1, 1, 0)$, $z_I = 49$. Prune node 4.
>
> *Node 5* ($x_4 = 0$, $x_1 = 1$). Project 1 uses 7 weeks, leaving 6, value 21. Project 3 needs 8: take $6/8 = 3/4$. $\mathbf{x}(5) = (1, 0, \tfrac34, 0)$ and $z_{LP}(5) = 21 + 30 = 51 > 49$, fractional: Case 3. Branch on $x_3$: node 8 adds $x_3 = 0$, node 9 adds $x_3 = 1$.
>
> *Node 6* ($x_4 = 1$, $x_3 = 0$). Project 4 in (6 weeks, value 24), 7 weeks left. Free: 1 (ratio 3), 2. Project 1 needs exactly 7: take it whole. $\mathbf{x}(6) = (1, 0, 0, 1)$ and $z_{LP}(6) = 45$. This solution is integral, but $45 \le 49$: Case 1, prune by bound. (It is a feasible plan; it is just worse than the incumbent.)
>
> *Node 7* ($x_4 = 1$, $x_3 = 1$). The fixed projects alone need $6 + 8 = 14 > 13$ weeks. LP(7) is infeasible: prune.
>
> *Node 8* ($x_4 = 0$, $x_1 = 1$, $x_3 = 0$). Project 1 in (7 weeks, value 21), 6 left; project 2 fits. $\mathbf{x}(8) = (1, 1, 0, 0)$, $z_{LP}(8) = 30 \le 49$: prune by bound.
>
> *Node 9* ($x_4 = 0$, $x_1 = 1$, $x_3 = 1$). Fixed weight $7 + 8 = 15 > 13$: infeasible, prune.
>
> No active nodes remain. The incumbent $\mathbf{x}^I = (0, 1, 1, 0)$ is optimal: accept projects 2 and 3, using 12 weeks, for a profit of 49 thousand dollars.

The whole search is summarized in a table. "Pruned by" records which rule closed the node.

| Node | Fixings | $\mathbf{x}(j)$ | $z_{LP}(j)$ | Outcome | $z_I$ after |
|---|---|---|---|---|---|
| 1 | none | $(0, 0, 1, 5/6)$ | 60 | branch on $x_4$ | $-\infty$ |
| 2 | $x_4 = 0$ | $(5/7, 0, 1, 0)$ | 55 | branch on $x_1$ | $-\infty$ |
| 3 | $x_4 = 1$ | $(0, 0, 7/8, 1)$ | 59 | branch on $x_3$ | $-\infty$ |
| 4 | $x_4 = 0, x_1 = 0$ | $(0, 1, 1, 0)$ | 49 | integral: new incumbent | 49 |
| 5 | $x_4 = 0, x_1 = 1$ | $(1, 0, 3/4, 0)$ | 51 | branch on $x_3$ | 49 |
| 6 | $x_4 = 1, x_3 = 0$ | $(1, 0, 0, 1)$ | 45 | pruned by bound | 49 |
| 7 | $x_4 = 1, x_3 = 1$ | none | infeasible | pruned | 49 |
| 8 | $x_4 = 0, x_1 = 1, x_3 = 0$ | $(1, 1, 0, 0)$ | 30 | pruned by bound | 49 |
| 9 | $x_4 = 0, x_1 = 1, x_3 = 1$ | none | infeasible | pruned | 49 |

Branch and bound solved 9 linear programs. The full enumeration tree has 31 nodes, so 22 were never created. Lecture 12 draws the same lesson from its own example, where 11 of 31 nodes were evaluated: branch and bound wins by eliminating subtrees, either because the integer program at a node was solved or because it provably cannot contain the optimum. Our example even shows all three pruning rules. Note one more detail: the tree branched on $x_4$, then on different variables in different subtrees ($x_1$ below node 2, $x_3$ below node 3). Branch and bound does not need a fixed variable order. The lecture makes the same remark: "we could branch on any variable".

The figure below shows the 31-node enumeration tree for the studio problem in pale gray and the 9 nodes branch and bound actually created in color, each labeled with its LP value and the reason it was closed. Look at how much gray there is: every gray node was eliminated by a bound or an infeasibility proof without ever being examined.

<!-- visual:f7-1 -->

### Why the algorithm is correct

The worked example ended with a claim: "no active nodes remain, so the incumbent is optimal". Here is why that claim is always true.

> **Theorem 7.4 (branch and bound is correct and finite)**
>
> For a maximization problem whose variables are all binary, the algorithm stops after creating at most $2^{n+1} - 1$ nodes. When it stops, if $z_I > -\infty$ the incumbent is an optimal solution of the original integer program; if $z_I = -\infty$ the integer program is infeasible.

**Proof.** We show that the following statement is true at the start of every pass through the loop:

> (*Invariant*) Every feasible solution $\mathbf{x}$ of the original IP either has objective value at most $z_I$, or is feasible for IP($k$) for some active node $k$.

At the start, node 1 is active and IP(1) is the original problem, so the invariant holds. Now suppose it holds when node $j$ is selected and marked inactive. We must check that it still holds after the node is processed. Only solutions that were relying on node $j$ (feasible for IP($j$) and better than the old $z_I$) need attention; and since $z_I$ never decreases, solutions already at most $z_I$ stay that way.

- Case 1, infeasible: IP($j$) has no feasible solutions (Theorem 7.1(b)), so no solution was relying on node $j$.
- Case 1, bound: every solution of IP($j$) has value at most $z_{IP}(j) \le z_{LP}(j) \le z_I$ (Theorem 7.1(a)), so it is covered by the first alternative.
- Case 2: the new $z_I$ equals $z_{LP}(j)$, which is at least the value of every solution of IP($j$). Covered by the first alternative.
- Case 3: every solution of IP($j$) has $x_k = 0$ or $x_k = 1$, so it is feasible for one of the two new active children.

So the invariant survives every pass. When the loop stops there are no active nodes, so the invariant says every feasible solution has value at most $z_I$. If $z_I > -\infty$, the incumbent is a feasible solution achieving $z_I$, hence optimal. If $z_I = -\infty$, no feasible solution can exist, since it would have a finite value at most $-\infty$.

Finiteness: each branching fixes a variable that was not yet fixed on the path (a variable already fixed at 0 or 1 cannot be fractional in $\mathbf{x}(j)$). So every path from the root has at most $n$ branchings, and the created nodes form part of the full enumeration tree, which has $2^{n+1} - 1$ nodes. ∎

The invariant is the heart of the matter, and it is worth stating its meaning in words: at every moment, any solution better than the incumbent is "accounted for" by some node still waiting to be examined. Pruning only ever removes nodes that are accounting for nothing.

### Step through it yourself

The interactive below runs branch and bound on a four-item knapsack, one node per click. It starts on the studio problem. Watch the tree grow, the incumbent change, and the gap between the best upper bound and the incumbent shrink to zero. Then change the capacity or the node-selection rule and see how the tree changes shape. Try capacity 14: the root relaxation is integral and the algorithm stops after a single LP. Try capacity 25: everything fits and again one LP suffices.

<!-- visual:i7-1 -->

In practice the numbers are what matter, so here is one to notice: on the default data, processing nodes in creation order, newest first (depth-first), or best bound first all need exactly 9 linear programs, but they visit the nodes in different orders and find the incumbent at different moments. With best-bound selection, for example, the plan $(1, 0, 0, 1)$ worth 45 briefly becomes the incumbent before the optimal plan worth 49 replaces it. On other data the rules can differ a great deal in the number of nodes.

## 7.6 Integer objective coefficients: rounding the bound down

Here is a cheap improvement that Lecture 12 presents under the heading "rounding down to improve bounds". Suppose every objective coefficient $c_j$ is an integer, as in all our knapsack examples. Then every *integer* solution has an integer objective value, because a sum of products of integers is an integer. So if the LP relaxation at node $j$ says "at most 34.67", the integer program at node $j$ can in fact achieve at most 34.

> **Theorem 7.5 (rounding the bound)**
>
> If all objective coefficients are integers and all variables must be integers, then $z_{IP}(j) \le \lfloor z_{LP}(j) \rfloor$ for every node $j$, where $\lfloor t \rfloor$ (the **floor** of $t$) is the largest integer not exceeding $t$. Consequently node $j$ can be pruned by bound as soon as $\lfloor z_{LP}(j) \rfloor \le z_I$.

**Proof.** By Theorem 7.1(a), $z_{IP}(j) \le z_{LP}(j)$. By the hypothesis, $z_{IP}(j)$ is an integer (if IP($j$) is feasible). The largest integer that is at most $z_{LP}(j)$ is $\lfloor z_{LP}(j) \rfloor$, so $z_{IP}(j) \le \lfloor z_{LP}(j) \rfloor$. If $\lfloor z_{LP}(j) \rfloor \le z_I$, every solution of IP($j$) has value at most $z_I$, which is exactly the bound rule. ∎

The hypothesis matters. If the profits were 16.5 and 14.2, integer solutions could have fractional values and the floor could cut off the true optimum. The theorem also needs every variable in the objective to be integer-constrained; a continuous variable with a nonzero coefficient spoils it.

> **Worked example 7.2: rounding saves two nodes**
>
> A courier van has 9 units of space and four parcels on offer: maximize $16x_1 + 14x_2 + 3x_3 + 31x_4$ subject to $4x_1 + 5x_2 + 2x_3 + 6x_4 \le 9$, $x_j$ binary. The ratios are $4$, $2.8$, $1.5$ and $31/6 \approx 5.17$, so the greedy order is 4, 1, 2, 3. Processing nodes in creation order:
>
> Node 1: item 4 (6 units), then $3/4$ of item 1. $\mathbf{x}(1) = (\tfrac34, 0, 0, 1)$, $z_{LP}(1) = 31 + 12 = 43$. Branch on $x_1$.
>
> Node 2 ($x_1 = 0$): item 4, then $3/5$ of item 2. $z_{LP}(2) = 31 + 14 \cdot \tfrac35 = 39.4$. Branch on $x_2$.
>
> Node 3 ($x_1 = 1$): 5 units left, then $5/6$ of item 4. $z_{LP}(3) = 16 + 31 \cdot \tfrac56 = \tfrac{251}{6} \approx 41.83$. Branch on $x_4$.
>
> Node 4 ($x_1 = 0, x_2 = 0$): items 4 and 3 fit (8 units). $\mathbf{x}(4) = (0, 0, 1, 1)$, $z_{LP}(4) = 34$, integral: incumbent $z_I = 34$.
>
> Node 5 ($x_1 = 0, x_2 = 1$): 4 units left after item 2, then $4/6 = 2/3$ of item 4. $z_{LP}(5) = 14 + 31 \cdot \tfrac23 = \tfrac{104}{3} \approx 34.67$.
>
> Here the two versions part company. Plain branch and bound sees $34.67 > 34$ and must branch on $x_4$, creating nodes 8 and 9. With rounding, $\lfloor 104/3 \rfloor = 34 \le 34$: prune node 5 immediately.
>
> Node 6 ($x_1 = 1, x_4 = 0$): item 2 fits exactly. $z_{LP}(6) = 30 \le 34$: prune. Node 7 ($x_1 = 1, x_4 = 1$): weight $10 > 9$, infeasible: prune.
>
> Without rounding, node 8 ($x_1 = 0, x_2 = 1, x_4 = 0$) gives $\mathbf{x}(8) = (0, 1, 1, 0)$ with value $17 \le 34$, and node 9 ($x_2 = x_4 = 1$) has weight $11 > 9$ and is infeasible. Both are pruned, having taught us nothing.
>
> Result either way: take parcels 3 and 4 for a value of 34. Plain branch and bound solves 9 LPs; with rounding it solves 7.

Rounding is free, and every solver uses it when the data allow. But it can never squeeze the bound by more than one unit below the LP value, and Lecture 12 shows its limit with an example we will meet again in Section 7.10, where the LP bound is far above the integer optimum. Bigger improvements need a better relaxation.

## 7.7 Reading a partial branch-and-bound tree

Exams and problem sets in 15.053 like to show a branch-and-bound tree halfway through the search and ask what can be deduced from it. Problem Set 6, Problem 1 is the model. The questions train exactly the reasoning of Sections 7.3 to 7.6, so we work one in detail.

> **Worked example 7.3: what does this tree tell us?**
>
> A maximization integer program with integer objective coefficients is being solved by branch and bound. The tree so far has nine nodes. N1 has children N2 and N3; N2 has children N4 and N5; N3 has children N6 and N7; N5 has children N8 and N9. The LP values are: N1: 31.6, N2: 30.4, N3: 29.5, N4: 27, N5: 29.8, N6: 28.3, N7: 26.9, N8: 27.4. The LP at N9 has not been solved. The LP solution at N4 was integral, and it is the incumbent, so $z_I = 27$.
>
> *(a) What can we say about the LP value $v_9$ of N9?* N9 is a child of N5, so by Theorem 7.3, $v_9 \le 29.8$. Nothing more: N9's LP could even be infeasible. (Compare the sibling N8: its 27.4 says nothing about N9.)
>
> *(b) Best bounds on the optimal value $v^\ast$ of the integer program.* The incumbent is feasible, so $v^\ast \ge 27$. For an upper bound, use the Key idea of Section 7.2 repeatedly: the current leaves N4, N6, N7, N8, N9 split the feasible set into disjoint pieces, so the optimum lies in one of them. Their bounds, rounded down by Theorem 7.5, are: N4: 27 (solved exactly), N6: $\lfloor 28.3 \rfloor = 28$, N7: $\lfloor 26.9 \rfloor = 26$, N8: $\lfloor 27.4 \rfloor = 27$, N9: at most $\lfloor 29.8 \rfloor = 29$. The largest is 29. So $27 \le v^\ast \le 29$. Notice that the root's bound, $\lfloor 31.6 \rfloor = 31$, is weaker: the tree has already improved the bound.
>
> *(c) Which nodes are finished?* N4 is pruned by integrality. N7 is pruned by bound: $26.9 \le 27$. N8 is pruned by bound *thanks to rounding*: $\lfloor 27.4 \rfloor = 27 \le 27$. Without integer objective coefficients we could not prune N8, since some solution in its subtree might be worth 27.2. N6 is not pruned: its subtree may contain a solution worth 28. N9 cannot be classified until its LP is solved. N1, N2, N3 and N5 have been branched on.
>
> *(d) Was the LP solution at N6 fractional?* Yes. An integral solution would have an integer value, and 28.3 is not an integer. So N6 will be branched on.

The upper bound in part (b) is often called the **global upper bound**, and the difference between it and the incumbent value (here $29 - 27 = 2$) the **optimality gap**. Branch and bound stops exactly when the gap closes, so a solver that is stopped early can still report a guarantee: "this solution is within 2 of optimal". (The term "optimality gap" is standard in solver output; the 15.053 materials use the bounds without naming the gap.)

## 7.8 Branching in the plane: general integers

### Branching on a general integer variable

So far every variable was binary. When a variable can take any nonnegative integer value, fixing it to each possible value would create many children. Instead we branch in two. If $\mathbf{x}(j)$ has a fractional component $x_k = v$, every integer solution satisfies either $x_k \le \lfloor v \rfloor$ or $x_k \ge \lfloor v \rfloor + 1$, because no integer lies strictly between those two numbers. The children are IP($j$) with each of these constraints added. For a binary variable this is exactly $x_k = 0$ versus $x_k = 1$. The splitting again loses nothing and duplicates nothing, and the current fractional solution, which has $\lfloor v \rfloor < x_k < \lfloor v \rfloor + 1$, is feasible for neither child.

Recitation 7 asks students to apply branch and bound to a two-variable problem, solve each LP with the geometric method of Chapter 2, and "interpret the branch-and-bound procedure graphically". We do that now on a problem of our own:

$$
\begin{aligned}
\text{maximize}\quad & z = 3x_1 + 2x_2\\
\text{subject to}\quad & 2x_1 + 3x_2 \le 12\\
& 4x_1 + x_2 \le 10\\
& x_1, x_2 \ge 0 \text{ and integer.}
\end{aligned}
$$

We will call it problem (G). Its LP relaxation has corners $(0, 0)$, $(2.5, 0)$, $(0, 4)$ and the intersection of the two constraint lines. Solving $2x_1 + 3x_2 = 12$ and $4x_1 + x_2 = 10$: the second gives $x_2 = 10 - 4x_1$; substituting, $2x_1 + 30 - 12x_1 = 12$, so $x_1 = 1.8$ and $x_2 = 2.8$. The objective at the corners is $0$, $7.5$, $8$ and $3(1.8) + 2(2.8) = 11$, so

$$
\mathbf{x}(1) = (1.8,\ 2.8), \qquad z_{LP}(1) = 11 .
$$

There are twelve integer points in the region: $(0,0)$ to $(0,4)$, $(1,0)$ to $(1,3)$, and $(2,0)$ to $(2,2)$. (For $x_1 = 3$, the second constraint would need $x_2 \le -2$.)

> **Worked example 7.4: branch and bound in the plane**
>
> *Node 1.* $\mathbf{x}(1) = (1.8, 2.8)$, $z_{LP}(1) = 11$. Both coordinates are fractional; branch on $x_1$: node 2 adds $x_1 \le 1$, node 3 adds $x_1 \ge 2$.
>
> *Node 2* ($x_1 \le 1$). The best point is on the line $x_1 = 1$, where $2 + 3x_2 \le 12$ gives $x_2 \le 10/3$ (and $4 + x_2 \le 10$ allows up to 6). So $\mathbf{x}(2) = (1, \tfrac{10}{3})$ and $z_{LP}(2) = 3 + \tfrac{20}{3} = \tfrac{29}{3} \approx 9.67$. Fractional, no incumbent: branch on $x_2$. Node 4 adds $x_2 \le 3$, node 5 adds $x_2 \ge 4$.
>
> *Node 3* ($x_1 \ge 2$). Now $4x_1 + x_2 \le 10$ forces $x_1 \le 2.5$ and, at $x_1 = 2$, $x_2 \le 2$. The region is a small triangle with corners $(2, 0)$, $(2.5, 0)$ and $(2, 2)$; the objective there is 6, 7.5 and 10. So $\mathbf{x}(3) = (2, 2)$ with $z_{LP}(3) = 10$. Integral: incumbent $z_I = 10$.
>
> *Node 4* ($x_1 \le 1$, $x_2 \le 3$). The corner $(1, 3)$ satisfies $2 + 9 = 11 \le 12$, and it is optimal: $z_{LP}(4) = 9 \le 10$. Prune by bound.
>
> *Node 5* ($x_1 \le 1$, $x_2 \ge 4$). The first constraint gives $2x_1 \le 12 - 3x_2 \le 0$, so $x_1 = 0$ and $x_2 = 4$: $z_{LP}(5) = 8 \le 10$. Prune by bound.
>
> The optimum is $(2, 2)$ with $z = 10$, found with 5 LPs. Had we processed node 3 before node 2, the incumbent 10 would have been known when node 2 was solved, and $29/3 < 10$ would have pruned node 2 at once: 3 LPs instead of 5.

The picture explains what branching does. Look at the three panels of the figure below. The left panel shows LP(1): the region, its twelve integer points, and the fractional optimum $(1.8, 2.8)$. The middle panel shows what branching on $x_1$ does: it deletes the vertical strip $1 < x_1 < 2$, which contains the LP optimum but no integer point, and leaves two separate regions, one for each child. The right panel shows the second branching inside node 2, which deletes the horizontal strip $3 < x_2 < 4$.

<!-- visual:f7-2 -->

> **Key idea: what a branch removes**
>
> Geometrically, branching on $x_k$ at value $v$ removes the slab $\lfloor v \rfloor < x_k < \lfloor v \rfloor + 1$ from the LP region. The slab contains the current LP optimum and no integer point. The children's LP regions are disjoint, and together they contain every integer point of the parent.

The analogy of a "tree of subproblems" therefore has a concrete geometric meaning in two dimensions: each node is a polygon, and the polygons at the leaves of the tree tile all the integer points. For general integer variables there is one new hypothesis in the finiteness argument of Theorem 7.4: the LP region must be bounded (or at least each integer variable must be bounded above), otherwise branching could go on forever, pushing $x_k \ge 1, 2, 3, \ldots$ in an unbounded direction.

## 7.9 Choices that make branch and bound fast

The algorithm of Section 7.5 deliberately left three decisions open. Lecture 12 says the best branch-and-bound codes use heuristics for them and that "a good choice can lead to a much faster solution", but treats the details as beyond the scope of the course. Here is what the choices are, with the trade-offs stated as general observations rather than laws.

**Which active node to select.** Worked examples 7.1 and 7.4 processed nodes in creation order. Two other common rules are *depth-first* (always take the most recently created node, diving down one branch) and *best-bound* (take the active node whose parent has the largest LP value). Depth-first reaches the bottom of the tree quickly, so it tends to find feasible incumbents early, and it keeps few nodes in memory. Best-bound tends to examine fewer nodes in total. The reason: a node whose LP value is larger than the optimal value $z_{IP}$ can never be pruned by bound, whatever incumbent is found, so every variant must solve it; best-bound never selects a node whose parent's value is below $z_{IP}$ while a node with a larger parent value is waiting, so it solves few nodes beyond those forced ones (ties aside). Its price is memory, since many active nodes wait at once, and it may find its first incumbent late. Worked example 7.4 showed the order mattering (5 LPs versus 3). In the interactive of Section 7.5 you can compare the rules directly.

**Which variable to branch on.** Any fractional variable is a legal choice. Branching on a variable that is already integral in $\mathbf{x}(j)$ is legal too, but wasteful, as Problem Set 6, Problem 2(c) points out: if $\mathbf{x}(j)$ has $x_1 = 1$ and we branch on $x_1$, the child with $x_1 = 1$ has the same LP optimum as the parent, so one LP is spent learning nothing. Practical codes estimate how much each candidate branching would lower the bounds of the children and choose the most promising.

**Where the first incumbent comes from.** A good incumbent from the start makes the bound rule bite from the first node. Tutorial 10 starts from the empty knapsack (value 0), and Problem Set 6 starts from a hand-made incumbent. Solvers run rounding and local-search heuristics before and during the search for the same reason.

> **Warning: there is no free lunch**
>
> None of these choices changes the worst case. There are integer programs on which every branch-and-bound variant must examine a number of nodes that grows exponentially with $n$. Lecture 12's slide makes the honest version of this point: with 150 binary variables, complete enumeration is hopeless, but it does not follow that *no* algorithm can solve the problem quickly; what matters is how much of the tree the bounds eliminate. Strong bounds are what make large models solvable in practice, and that is the subject of the rest of the chapter.

## 7.10 Valid inequalities and the convex hull

### When the LP bound is poor

Lecture 12 ends with an example that rounding cannot rescue, and Lecture 13 builds on it. Here is a version with our own numbers:

$$
\begin{aligned}
\text{maximize}\quad & 7x_1 + 5x_2 + 5x_3 + 5x_4\\
\text{subject to}\quad & 3x_1 + 3x_2 + 3x_3 + 3x_4 \le 5, \qquad x_j \in \{0, 1\}.
\end{aligned}
$$

Any two items weigh 6, more than 5, so at most one item fits and the integer optimum is plainly $z_{IP} = 7$ (take item 1). The LP relaxation does not know this. Greedy takes item 1 (ratio $7/3$), leaving 2 units, then $2/3$ of item 2: $z_{LP} = 7 + 5 \cdot \tfrac23 = \tfrac{31}{3} \approx 10.33$. Rounding down gives the bound 10, still far above 7. A branch-and-bound search on a larger problem of this kind would spend most of its time on nodes whose LP values are inflated in exactly this way.

Now divide the constraint by 3: $x_1 + x_2 + x_3 + x_4 \le 5/3$. For integer $x_j$ the left-hand side is an integer, so it is at most $\lfloor 5/3 \rfloor = 1$:

$$
x_1 + x_2 + x_3 + x_4 \le 1 .
$$

This new constraint is satisfied by every feasible integer solution, but not by the fractional point $(1, \tfrac23, 0, 0)$. Add it to the LP. Now $7x_1 + 5x_2 + 5x_3 + 5x_4 \le 7(x_1 + x_2 + x_3 + x_4) \le 7$ for every LP point (the objective coefficients are at most 7 and the variables are nonnegative), and $x_1 = 1$ attains 7. So the optimum of the new relaxation is 7: the LP relaxation now *solves* the integer program, with no branching at all. This is the idea of the rest of the chapter: replace the formulation by a tighter one that has the same integer solutions.

### Valid inequalities and cuts

> **Definition (valid inequality, cut)**
>
> An inequality is a **valid inequality** for an integer program if every feasible integer solution satisfies it. A valid inequality that is violated by some point of the LP relaxation, in particular by the current LP optimum, is called a **cutting plane** or **cut**: adding it cuts that point off.

Lecture 13 illustrates the distinction with a single knapsack constraint, $5x + 8y \le 24$ with $x, y$ nonnegative integers. The constraint itself implies $x \le 24/5 = 4.8$. So "$x \le 5$" is valid but cuts off nothing, while "$x \le 4$" is also valid and cuts off fractional points such as $(4.8, 0)$. We want inequalities of the second kind.

Two tools produce valid inequalities, and both appeared above.

> **Key idea: two ways to make valid inequalities**
>
> *Rounding.* If $a_1x_1 + \cdots + a_nx_n \le b$ holds for all feasible integer solutions, all $a_j$ are integers and all $x_j$ are integer-constrained, then $a_1x_1 + \cdots + a_nx_n \le \lfloor b \rfloor$ is valid, because the left-hand side is an integer. (Dividing a constraint by a positive number first, as with the 3 above, is allowed.)
>
> *Relaxation.* If $F$ is the set of feasible integer solutions and $X \supseteq F$ is a larger set described by only some of the constraints, any inequality valid for $X$ is valid for $F$.

The second principle is Recitation 8, Problem 2(b) in general form: there the single constraint $x_1 + x_2 \le 11/2$ with integer $x_1, x_2$ gives $x_1 + x_2 \le 5$, valid for the whole problem because the problem's feasible set lies inside the set defined by that one constraint.

Apply these to problem (G) of Section 7.8. From $4x_1 + x_2 \le 10$ and $x_2 \ge 0$ we get $4x_1 \le 10$, so $x_1 \le 2.5$, and by rounding $x_1 \le 2$. That cut removes the corner $(2.5, 0)$. A second valid inequality, $x_1 + x_2 \le 4$, takes a short case check. Suppose an integer point had $x_1 + x_2 \ge 5$ with $x_1 \le 2$. If $x_1 = 0$ then $x_2 \ge 5$ and $3x_2 \ge 15 > 12$; if $x_1 = 1$ then $x_2 \ge 4$ and $2 + 3x_2 \ge 14 > 12$; if $x_1 = 2$ then $x_2 \ge 3$ and $8 + x_2 \ge 11 > 10$. Each case violates a constraint, so no feasible integer point has $x_1 + x_2 \ge 5$. This inequality cuts off the LP optimum $(1.8, 2.8)$, where $x_1 + x_2 = 4.6$.

### The convex hull: the best possible formulation

How far can tightening go? A set is **convex** if the segment joining any two of its points lies inside it. The **convex hull** of a set of points $S$ is the smallest convex set containing $S$. For a finite set $S = \{\mathbf{p}_1, \ldots, \mathbf{p}_m\}$ it consists of all **convex combinations** $\lambda_1\mathbf{p}_1 + \cdots + \lambda_m\mathbf{p}_m$ with every $\lambda_i \ge 0$ and $\lambda_1 + \cdots + \lambda_m = 1$, and it is a polygon (in higher dimensions, a polytope) whose corners are points of $S$. Lecture 13 calls it "the smallest LP feasible region that contains all of the integer solutions".

For problem (G) the twelve integer points have convex hull with corners $(0, 0)$, $(2, 0)$, $(2, 2)$ and $(0, 4)$. Its edges lie on four lines, so

$$
\operatorname{conv}(G) = \{(x_1, x_2) : x_1 \ge 0,\ x_2 \ge 0,\ x_1 \le 2,\ x_1 + x_2 \le 4\}.
$$

These are exactly the two valid inequalities we found, plus nonnegativity. Compare with Lecture 13's own example, $5x + 8y \le 24$: its hull needs the inequalities $x + y \le 4$ and $2x + 3y \le 9$, which the lecture draws.

> **Theorem 7.6 (optimizing over the convex hull)**
>
> Let $S$ be a finite nonempty set of points and $\mathbf{c}$ any objective vector. Then $\max\{\mathbf{c}\cdot\mathbf{x} : \mathbf{x} \in \operatorname{conv}(S)\} = \max\{\mathbf{c}\cdot\mathbf{p} : \mathbf{p} \in S\}$. In particular, if the LP feasible region equals the convex hull of the feasible integer points, the LP has an optimal solution that is an integer point, and its optimal value is $z_{IP}$.

**Proof.** Points of $S$ lie in the hull, so the left side is at least the right side. Conversely, write any point of the hull as $\mathbf{x} = \sum_i \lambda_i\mathbf{p}_i$ with $\lambda_i \ge 0$ and $\sum_i \lambda_i = 1$. Let $M = \max_i \mathbf{c}\cdot\mathbf{p}_i$. Then $\mathbf{c}\cdot\mathbf{x} = \sum_i \lambda_i (\mathbf{c}\cdot\mathbf{p}_i) \le \sum_i \lambda_i M = M$: a weighted average cannot exceed the largest value averaged. So the two maxima are equal, and a point of $S$ attains it. ∎

Check it on (G): over the hull's corners, $3x_1 + 2x_2$ takes the values $0$, $6$, $10$ and $8$. The LP over the hull is solved at $(2, 2)$ with value 10, the integer optimum found by branch and bound in Worked example 7.4. The lecture says the same in the language of Chapter 3: over the convex hull "all of the corner points (bfs's) are integer", so the simplex method lands on an integer solution.

The figure below shows (G) with its LP region, its integer points and the convex hull. The two valid inequalities $x_1 \le 2$ and $x_1 + x_2 \le 4$ slice off the shaded pieces of the LP region, and the fractional optimum $(1.8, 2.8)$ disappears with them.

<!-- visual:f7-3 -->

If the hull is so good, why not always use it? Lecture 13 is blunt: finding the whole convex hull is "nearly impossible", because it may need astronomically many constraints and they are hard to find. Finding *some* useful constraints of the hull (its **facets**) is "very hard" in general, though when it can be done, as for the traveling salesman problem, it is great. Finding useful valid inequalities, not necessarily facets, is "doable, but requires skill", and it is very widely used in practice.

### An example from the lecture: packing diamonds

Lecture 13 shows how much a better formulation can matter. The problem is to place as many diamond-shaped pieces as possible on a Chinese checkerboard; each diamond covers 4 dots, and no two diamonds may share a dot. With one binary variable $x_d$ per possible diamond (the lecture counts 264 of them), the first formulation says $x_d + x_{d'} \le 1$ for every pair of overlapping diamonds. The best packing has 27 diamonds. But the LP relaxation can set every $x_d = 1/2$, which satisfies every pairwise constraint, and achieves $264/2 = 132$. A bound of 132 against a true value of 27 is hopeless: the lecture estimates that branch and bound on this formulation would take far longer than 3 billion years unless valid inequalities are added.

The improved formulation adds, for each dot, the constraint that *at most one* of the diamonds covering that dot is chosen. A dot covered by 12 diamonds gives $x_1 + \cdots + x_{12} \le 1$, a single constraint that implies all $\binom{12}{2} = 66$ pairwise constraints among them and is violated by the all-one-half point ($12 \times \tfrac12 = 6 > 1$). With these constraints the LP bound is 27.5, so the integer optimum is at most 27, and the 27-diamond packing is proved optimal. The lecture reports a solution time of much less than 0.001 seconds. It also notes that the proof that 27 is best is an instance of LP duality, with the dual values (the shadow prices of Chapter 4) acting as weights on the dots.

## 7.11 Cover inequalities for knapsack constraints

### At most two of these three

The first family of valid inequalities in Lecture 13 comes from simple logic about packing. Consider the six-item knapsack problem

$$
\begin{aligned}
\text{maximize}\quad & 24x_1 + 20x_2 + 17x_3 + 13x_4 + 9x_5 + 6x_6\\
\text{subject to}\quad & 8x_1 + 7x_2 + 6x_3 + 5x_4 + 4x_5 + 3x_6 \le 16, \qquad x_j \in \{0,1\},
\end{aligned}
$$

which we call (K). Items 1, 2 and 3 together weigh $8 + 7 + 6 = 21 > 16$, so no feasible solution takes all three, and

$$
x_1 + x_2 + x_3 \le 2
$$

is a valid inequality. Lecture 13 offers two reasons for such a statement, and both are right: taking all three would exceed the capacity; and the LP "maximize $x_1 + x_2 + x_3$ subject to the knapsack constraint" has value less than 3. Items 4, 5 and 6 behave differently: they weigh $5 + 4 + 3 = 12 \le 16$, so all three can be taken together and $x_4 + x_5 + x_6 \le 2$ is *not* valid.

> **Definition (cover, cover inequality, minimal cover)**
>
> For a knapsack constraint $\sum_j a_jx_j \le b$ with all $a_j > 0$, a set $S$ of items is a **cover** if $\sum_{j \in S} a_j > b$. Its **cover inequality** is $\sum_{j \in S} x_j \le |S| - 1$, where $|S|$ is the number of items in $S$. A cover is **minimal** if no proper subset of it is a cover; equivalently, removing any single item leaves total weight at most $b$.

The two forms of minimality agree because weights are positive: any proper subset of $S$ is contained in $S$ with one item removed, and removing more items only lowers the weight.

> **Theorem 7.7 (cover inequalities are valid)**
>
> If $S$ is a cover for the knapsack constraint, the cover inequality $\sum_{j \in S} x_j \le |S| - 1$ is satisfied by every 0-1 solution of the constraint.

**Proof.** For 0-1 variables, $\sum_{j \in S} x_j$ counts the items of $S$ that are chosen. If it were $|S|$, every item of $S$ would be chosen, and the weight used would be at least $\sum_{j \in S} a_j > b$, violating the constraint. So it is at most $|S| - 1$. ∎

Why prefer minimal covers? If $S \subseteq T$ are both covers, the inequality for $T$ follows from the one for $S$: $\sum_{T} x_j = \sum_{S} x_j + \sum_{T \setminus S} x_j \le (|S| - 1) + |T \setminus S| = |T| - 1$, using $x_j \le 1$. So the larger cover adds nothing. Problem (K) has twelve minimal covers: $\{1,2,3\}$, $\{1,2,4\}$, $\{1,2,5\}$, $\{1,2,6\}$, $\{1,3,4\}$, $\{1,3,5\}$, $\{1,3,6\}$, $\{1,4,5\}$, $\{2,3,4\}$, $\{2,3,5\}$, $\{2,4,5,6\}$ and $\{3,4,5,6\}$.

### Which constraints help most

Following the structure of Lecture 13, compare three relaxations of (K).

- LP(0) is the plain LP relaxation.
- LP(1) is LP(0) plus the four cover inequalities from the triples of items 1 to 4: $x_1 + x_2 + x_3 \le 2$, $x_1 + x_2 + x_4 \le 2$, $x_1 + x_3 + x_4 \le 2$ and $x_2 + x_3 + x_4 \le 2$.
- LP(2) is LP(0) plus the single inequality $x_1 + x_2 + x_3 + x_4 \le 2$.

> **Worked example 7.5: three bounds for one knapsack**
>
> *LP(0).* Ratios: $3$, $20/7 \approx 2.857$, $17/6 \approx 2.833$, $2.6$, $2.25$, $2$. Greedy takes items 1 and 2 (weight 15) and $1/6$ of item 3: $\mathbf{x} = (1, 1, \tfrac16, 0, 0, 0)$, value $44 + \tfrac{17}{6} = \tfrac{281}{6} \approx 46.83$.
>
> *LP(1).* The greedy point violates $x_1 + x_2 + x_3 \le 2$, so the bound must drop. An optimal solution of LP(1) is $\mathbf{x} = (1, \tfrac34, \tfrac14, \tfrac14, 0, 0)$, with weight $8 + 5.25 + 1.5 + 1.25 = 16$ and value $24 + 15 + 4.25 + 3.25 = 46.5$. Check the four covers: $x_1 + x_2 + x_3 = 2$, $x_1 + x_2 + x_4 = 2$, $x_1 + x_3 + x_4 = 1.5$, $x_2 + x_3 + x_4 = 1.25$. All satisfied.
>
> *LP(2).* An optimal solution is $\mathbf{x} = (1, 1, 0, 0, \tfrac14, 0)$, with weight $15 + 1 = 16$ and value $44 + 2.25 = 46.25$.
>
> *The integer optimum* is $z_{IP} = 44$, taking items 1 and 2.
>
> So the bounds are $46.83$, $46.5$ and $46.25$. LP(2), with *one* added constraint, is tighter than LP(1) with four.

(The optimal values are certified exactly in the chapter's verification script by matching primal and dual solutions; the LP solutions shown are optimal but not necessarily the only optimal ones.)

Lecture 13 explains the paradox in the same way. With $x_j \ge 0$, the single inequality $x_1 + x_2 + x_3 + x_4 \le 2$ implies each of the four triple inequalities (drop one nonnegative term). So the feasible region of LP(2) is contained in that of LP(1), and its bound can only be better. The LP(1) optimum $(1, \tfrac34, \tfrac14, \tfrac14, 0, 0)$ shows the containment is strict: it satisfies all four triples but has $x_1 + x_2 + x_3 + x_4 = 2.25 > 2$. Counting constraints is not the measure of a formulation; the size of its feasible region is.

Is $x_1 + x_2 + x_3 + x_4 \le 2$ itself valid? Yes: any three of items 1 to 4 weigh at least $7 + 6 + 5 = 18 > 16$. Lecture 13 calls it "a really good constraint" and observes that, unlike the others, it is not a minimal cover inequality: $\{1, 2, 3, 4\}$ is a cover, but its cover inequality would be "$\le 3$". Recitation 8 explains where such constraints come from.

> **Theorem 7.8 (extended cover inequalities)**
>
> Let $C$ be a cover and let $E(C)$ consist of $C$ together with every item whose weight is at least the largest weight in $C$. Then $\sum_{j \in E(C)} x_j \le |C| - 1$ is valid. It implies the cover inequality of $C$.

**Proof.** Suppose a 0-1 solution chose $|C|$ items from $E(C)$; call this set $T$. The items of $T$ outside $C$ each weigh at least $\max_{i \in C} a_i$, and there are exactly as many of them as there are items of $C$ outside $T$ (both numbers equal $|C| - |T \cap C|$), each of which weighs at most $\max_{i \in C} a_i$. Pairing them off,

$$
\sum_{j \in T} a_j = \sum_{j \in T \cap C} a_j + \sum_{j \in T \setminus C} a_j \;\ge\; \sum_{j \in T \cap C} a_j + \sum_{j \in C \setminus T} a_j = \sum_{j \in C} a_j > b ,
$$

which is infeasible. So at most $|C| - 1$ items of $E(C)$ are chosen, and choosing more than $|C|$ would contain a choice of $|C|$. Finally, since $x_j \ge 0$, $\sum_{C} x_j \le \sum_{E(C)} x_j \le |C| - 1$. ∎

For (K), take the minimal cover $C = \{2, 3, 4\}$ (weight 18). Its largest weight is 7, and item 1 weighs 8, so $E(C) = \{1, 2, 3, 4\}$ and the extended cover inequality is exactly the really good constraint. Recitation 8 adds the point that the extended inequality can be strictly stronger, and our LP(1) optimum is a witness: it satisfies $x_2 + x_3 + x_4 \le 2$ but violates $x_1 + x_2 + x_3 + x_4 \le 2$.

### Generating covers from an LP solution

In practice one does not add all covers up front; there are exponentially many. Problem Set 6, Problem 3 shows the simplest way to generate them as needed: solve the LP, look at the variables that are positive, and if their weights exceed the capacity, add their cover inequality and re-solve. On (K):

- LP(0) has positive variables $\{1, 2, 3\}$, weight 21. Add $x_1 + x_2 + x_3 \le 2$; the bound drops to $46.6$, with optimal solution $(1, 1, 0, \tfrac15, 0, 0)$.
- Now the positive variables are $\{1, 2, 4\}$, weight 20. Add $x_1 + x_2 + x_4 \le 2$; the bound drops to $46.5$, with optimal solution $(1, \tfrac34, \tfrac14, \tfrac14, 0, 0)$.
- Now the positive variables are $\{1, 2, 3, 4\}$, weight 26, a cover, but its cover inequality $x_1 + x_2 + x_3 + x_4 \le 3$ is satisfied (the sum is 2.25). The simple recipe stalls. The extended cover inequality $x_1 + x_2 + x_3 + x_4 \le 2$ is violated, and adding it lowers the bound to $46.25$.

The figure below plots these bounds against the integer optimum. The integer objective coefficients let us round each bound down: 46 at best, still 2 above the optimum of 44, so branch and bound has work left. Cuts shrink the gap; they rarely close it alone. Problem Set 6 reaches the same verdict on its capital budgeting problem: after two cover cuts the LP bound is still above the incumbent.

<!-- visual:f7-4 -->

> **Beyond the course: covers in real solvers**
>
> Modern mixed-integer solvers search for violated cover and extended cover inequalities automatically, for every knapsack-like row of a model, and strengthen them further by a process called lifting. The 15.053 materials stop at covers, minimal covers and (in Recitation 8, marked as advanced) extended covers.

## 7.12 Gomory cuts

### A cut for every integer program

Cover inequalities need a knapsack constraint. Lecture 13 then presents a method that works for any pure integer program: **Gomory cuts**, which are obtained from a single row of the optimal simplex tableau of the LP relaxation. Throughout this section, assume that *every* variable, including every slack variable, must be a nonnegative integer. We will see shortly why slacks usually qualify.

The lecture builds the cut in three cases. Write $\lfloor t \rfloor$ for the floor of $t$ and $\{t\} = t - \lfloor t \rfloor$ for its **fractional part**, a number with $0 \le \{t\} < 1$. Be careful with negative numbers: $\lfloor -1.4 \rfloor = -2$, so $\{-1.4\} = -1.4 - (-2) = 0.6$, not 0.4. Integers have fractional part 0.

*Case 1: all coefficients between 0 and 1, plus one basic variable.* Take the equation

$$
0.4x_1 + 0.7x_2 + 0.1x_3 + x_4 = 2.6
$$

with all variables nonnegative integers. Then $0.4x_1 + 0.7x_2 + 0.1x_3 = 2.6 - x_4$, and since $x_4$ is an integer the right-hand side is one of $\ldots, 0.6, 1.6, 2.6$. The left-hand side is nonnegative, which rules out $-0.4, -1.4, \ldots$, so it is at least 0.6:

$$
0.4x_1 + 0.7x_2 + 0.1x_3 \ge 0.6 .
$$

*Case 2: nonnegative coefficients.* Take $1.4x_1 + 0.3x_2 + 2.1x_3 + x_4 = 3.6$. Split each coefficient into integer and fractional parts: $(x_1 + 2x_3 + x_4) + (0.4x_1 + 0.3x_2 + 0.1x_3) = 3.6$. The first bracket is an integer, so the second equals 3.6 minus an integer and is nonnegative. As before it is at least 0.6, giving the cut $0.4x_1 + 0.3x_2 + 0.1x_3 \ge 0.6$. (The integer solution $x_2 = 2$, $x_4 = 3$, others 0, satisfies it with equality, so the right-hand side cannot be raised.) The lecture summarizes: the fractional part of the left-hand side is the same as that of the expression built from the fractional parts.

*Case 3: the general case.* Take

$$
2.25x_1 - 1.4x_2 + 0.5x_3 - 3x_4 + x_5 = 4.75 .
$$

Round every coefficient *down*, including the negative ones: $\lfloor 2.25 \rfloor = 2$, $\lfloor -1.4 \rfloor = -2$, $\lfloor 0.5 \rfloor = 0$, $\lfloor -3 \rfloor = -3$, $\lfloor 1 \rfloor = 1$. Since each $x_j \ge 0$, rounding a coefficient down can only decrease its term, so

$$
2x_1 - 2x_2 + 0x_3 - 3x_4 + x_5 \le 4.75 .
$$

The left-hand side is an integer, so it is at most $\lfloor 4.75 \rfloor = 4$. Subtract this from the original equation, term by term:

$$
(2.25 - 2)x_1 + (-1.4 + 2)x_2 + (0.5 - 0)x_3 + (-3 + 3)x_4 + (1 - 1)x_5 \ge 4.75 - 4,
$$

that is, $0.25x_1 + 0.6x_2 + 0.5x_3 \ge 0.75$. The coefficients are the fractional parts of the original ones, and they are nonnegative, exactly as the lecture's slide stresses. Tutorial 11 gives the same recipe as three mechanical steps: replace each coefficient by its fractional part, replace the right-hand side by its fractional part, and replace "$=$" by "$\ge$".

> **Theorem 7.9 (the Gomory cut)**
>
> Suppose every feasible solution satisfies $\sum_j a_jx_j = b$, where every $x_j$ is a nonnegative integer. Then every feasible solution satisfies the **Gomory cut** $\sum_j \{a_j\}\, x_j \ge \{b\}$.
>
> If the equation is a row of an optimal simplex tableau, $x_B + \sum_{j \in N} \bar a_j x_j = \bar b$, in which the basic variable $x_B$ has coefficient 1, the nonbasic variables are the $x_j$ with $j \in N$, and the right-hand side $\bar b$ is fractional, then the cut reads $\sum_{j \in N} \{\bar a_j\} x_j \ge \{\bar b\}$, and the current basic feasible solution violates it.

**Proof.** Since $x_j \ge 0$ and $\lfloor a_j \rfloor \le a_j$, we have $\lfloor a_j \rfloor x_j \le a_jx_j$ for each $j$. Summing, $\sum_j \lfloor a_j \rfloor x_j \le \sum_j a_jx_j = b$. The left side is an integer (integer coefficients times integer variables), so it is at most $\lfloor b \rfloor$. Subtracting this inequality from the equation $\sum_j a_jx_j = b$ gives $\sum_j (a_j - \lfloor a_j \rfloor)x_j \ge b - \lfloor b \rfloor$, which is the cut.

In a tableau row, the basic variable's coefficient 1 has fractional part 0, and so do the zero coefficients of the other basic variables; only nonbasic variables survive. At the current basic feasible solution all nonbasic variables are 0, so the left-hand side of the cut is 0, while the right-hand side $\{\bar b\}$ is positive because $\bar b$ is fractional. The cut is violated. ∎

Does a fractional tableau always offer a cut? Lecture 13 answers yes. If the basic feasible solution is not integral, some row has a fractional right-hand side, and that row gives a cut violated by the current point. (If every coefficient in such a row were an integer, the row could not be satisfied by integers at all, and the integer program would be infeasible; so in a feasible problem some nonbasic coefficient in the row is fractional and the cut is not the impossible "$0 \ge \{\bar b\}$".)

### Why the slack variables are integers

The theorem needs *every* variable in the row to be integer-constrained, and tableau rows involve slack variables. Problem Set 6, Problem 5(a) asks whether that is legitimate. If a constraint has integer coefficients and an integer right-hand side, say $2x_1 + 3x_2 \le 12$, its slack $s_1 = 12 - 2x_1 - 3x_2$ is an integer at every integer point, so it may be treated as an integer variable without losing any solution. If a constraint has fractional data, multiply it by a common denominator first (turn $x_1 + x_2 \le 4.5$ into $2x_1 + 2x_2 \le 9$). Exercise 15 shows what goes wrong if you skip this step.

### Gomory cuts for problem (G)

Return to problem (G), with slacks $s_1 = 12 - 2x_1 - 3x_2$ and $s_2 = 10 - 4x_1 - x_2$, both integers at integer points. The optimal tableau of the LP relaxation, in the course's format with the $(-z)$ row on top (Chapter 3), is:

| Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | RHS |
|---|---|---|---|---|---|
| $(-z)$ | 0 | 0 | $-1/2$ | $-1/2$ | $-11$ |
| $x_1$ | 1 | 0 | $-1/10$ | $3/10$ | $9/5$ |
| $x_2$ | 0 | 1 | $2/5$ | $-1/5$ | $14/5$ |

It is optimal because both reduced costs are negative. You can check the rows by substitution: $x_1 - \tfrac1{10}(12 - 2x_1 - 3x_2) + \tfrac3{10}(10 - 4x_1 - x_2)$ simplifies to $1.8$ for every $(x_1, x_2)$, as it must.

> **Worked example 7.6: two Gomory cuts for (G)**
>
> *Row of $x_1$:* $x_1 - \tfrac1{10}s_1 + \tfrac3{10}s_2 = \tfrac95$. Fractional parts: $\{-\tfrac1{10}\} = \tfrac9{10}$, $\{\tfrac3{10}\} = \tfrac3{10}$, $\{\tfrac95\} = \tfrac45$. The cut is $\tfrac9{10}s_1 + \tfrac3{10}s_2 \ge \tfrac45$, or, multiplying by 10, $9s_1 + 3s_2 \ge 8$.
>
> In the original variables: $9(12 - 2x_1 - 3x_2) + 3(10 - 4x_1 - x_2) \ge 8$, that is $138 - 30x_1 - 30x_2 \ge 8$, or $x_1 + x_2 \le \tfrac{13}{3}$.
>
> *Row of $x_2$:* $x_2 + \tfrac25 s_1 - \tfrac15 s_2 = \tfrac{14}5$. Fractional parts: $\tfrac25$, $\{-\tfrac15\} = \tfrac45$, $\{\tfrac{14}5\} = \tfrac45$. The cut is $\tfrac25 s_1 + \tfrac45 s_2 \ge \tfrac45$, or, multiplying by $5/2$, $s_1 + 2s_2 \ge 2$.
>
> In the original variables: $(12 - 2x_1 - 3x_2) + 2(10 - 4x_1 - x_2) \ge 2$, that is $32 - 10x_1 - 5x_2 \ge 2$, or $2x_1 + x_2 \le 6$.
>
> *Checks.* The LP optimum $(1.8, 2.8)$ violates both: $1.8 + 2.8 = 4.6 > 13/3 \approx 4.33$ and $3.6 + 2.8 = 6.4 > 6$. The integer optimum $(2, 2)$ satisfies both: $4 \le 13/3$ and $6 \le 6$. All twelve integer points satisfy both (the verification script checks each one).

What happens after a cut is added? Each new LP must be re-solved. Adding only the second cut, $2x_1 + x_2 \le 6$, moves the LP optimum to $(\tfrac32, 3)$ with value $\tfrac{21}{2}$. Adding only the first, $x_1 + x_2 \le \tfrac{13}3$, moves it to $(\tfrac{17}9, \tfrac{22}9)$ with value $\tfrac{95}{9} \approx 10.56$. With both, the optimum is $(\tfrac53, \tfrac83)$ with value $\tfrac{31}{3} \approx 10.33$. Each cut has lowered the bound from 11, but none has produced an integer point yet; a pure cutting-plane method would derive cuts from the new tableau and continue.

There is a shortcut here, and it uses the rounding principle of Section 7.10. The first cut says $x_1 + x_2 \le 13/3$, and $x_1 + x_2$ is an integer, so $x_1 + x_2 \le 4$ is valid as well. That is a facet of the convex hull, and with it the LP optimum is $(2, 2)$ with value 10: the problem is solved. (Rounding a Gomory cut after rewriting it in the original variables is a standard strengthening; the course's problem sets do the same thing in Recitation 8, Problem 2(b).)

The interactive below lets you repeat these steps. It shows the LP region of (G), the integer points, and the current LP optimum. Each click on a row adds the Gomory cut from that row of the current optimal tableau, redraws the region and re-solves the LP. A toggle applies the rounding strengthening. Try adding only cuts from row 2 and watch how many rounds it takes; then turn on rounding and add one cut from row 1.

<!-- visual:i7-2 -->

### What the cuts look like

Tutorial 11 runs the same experiment on the problem "maximize $x_1 + x_2$ subject to $-5x_1 + 4x_2 \le 0$ and $5x_1 + 2x_2 \le 15$", whose LP optimum is $(2, 2.5)$. The Gomory cut from the fractional row of the optimal tableau, $\tfrac16 y_1 + \tfrac16 y_2 \ge \tfrac12$ in terms of the slacks $y_1, y_2$, becomes simply $x_2 \le 2$ when the slacks are substituted. A second round gives $x_1 \le 2$, after which the LP optimum is integral. Problem Set 6, Problem 5 does the same for "maximize $4x_1 + 3x_2$ subject to $2x_1 + x_2 \le 11$ and $-x_1 + 2x_2 \le 6$": the first two cuts become $x_2 \le 9/2$ and $x_2 \le 4$, the second stronger; after re-solving, a further cut $x_1 + x_2 \le 7$ makes $(4, 3)$, with value 25, optimal.

Three general features are visible in all these examples.

- In the original variables a Gomory cut is an ordinary linear inequality. Its "$\ge$ fractional part" form in the slack variables is only a convenient way to derive it.
- A Gomory cut always cuts off the current LP optimum (Theorem 7.9) and never cuts off an integer point, but it need not be a facet of the hull, and it may remove only a thin sliver of the region.
- Cuts from different rows can be of very different strength. In Problem Set 6 one cut implies the other.

### The cutting-plane algorithm and its limits

Putting the pieces together gives Gomory's cutting-plane method for pure integer programs: solve the LP relaxation; if the solution is integral, stop, it is optimal (Theorem 7.1(c)); otherwise pick a row with fractional right-hand side, add its Gomory cut, re-solve, and repeat. Gomory proved that with careful rules for choosing rows (and exact arithmetic) the method terminates after finitely many cuts; that theorem is beyond this course and we do not prove it. In practice the pure method is rarely used alone: it can need very many rounds, each cut tends to be weaker than the last, and the fractional coefficients make the computation sensitive to rounding errors.

## 7.13 Branch and bound with cuts

The two halves of the chapter work best together, and this is how modern solvers operate. Lecture 13's summary puts it in two lines: branch and bound is very general and adaptive and is used in practice (Excel Solver uses it), while cutting planes are a clever way of improving the bounds, used widely and still the subject of research. Combining them is called **branch and cut**: at the root (and possibly at other nodes) add violated valid inequalities until they stop helping, then branch.

Problem (G) shows the effect in miniature. Branch and bound alone needed 5 LPs in the order of Worked example 7.4. Now add the single Gomory cut $2x_1 + x_2 \le 6$ at the root. The root LP value drops from 11 to $\tfrac{21}2$, and with integer objective coefficients the root bound is $\lfloor 10.5 \rfloor = 10$. The moment any node produces the integer point $(2, 2)$ with value 10, the global upper bound equals the incumbent, the gap is zero, and the search stops. Branching on $x_1$ at the root solution $(1.5, 3)$, the child $x_1 \ge 2$ yields $(2, 2)$ immediately.

> **Key idea: two levers on the same gap**
>
> Branch and bound closes the gap between the incumbent and the upper bound by splitting the problem; cuts close it by tightening the relaxation. Rounding the bound (when the objective coefficients are integers), a good incumbent, and a good branching order all help. A large model becomes solvable when these together keep the tree small.

Two limitations deserve to be said plainly. First, a valid inequality must be valid for the *problem being solved at that node*: a cut derived at a node using its branching constraints is valid only in that node's subtree. (Cover cuts and Gomory cuts derived from the original constraints at the root are valid everywhere.) Second, everything in this chapter relies on solving many LPs. Re-solving after a branch or a cut is fast in practice because the previous optimal tableau is a good starting point, but the number of nodes can still grow exponentially, and no choice of rules removes that worst case.

## 7.14 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. All problems are maximizations. (a) If the LP solution at a node is integral, the node is pruned. (b) If $z_{LP}(j) > z_I$, node $j$ is branched on. (c) A child can have a larger LP value than its parent. (d) If IP($j$) is infeasible, then LP($j$) is infeasible. (e) Adding a valid inequality to an integer program can change its optimal value. (f) If the LP relaxation at the root is integral, branch and bound solves exactly one LP.
2. **(Computation)** (Adapted from Lecture 12.) (a) An integer program has 45 binary variables. How many leaves and how many nodes does its full enumeration tree have? How long would complete enumeration take at $10^9$ solutions per second? (b) For 150 binary variables at $10^{12}$ solutions per second, estimate the enumeration time in years, and the time if only a fraction $10^{-9}$ of the solutions had to be evaluated. (c) Lecture 12 asks which of three statements about the 150-variable problem is false; one of them is "no matter what algorithm we use, it cannot be solved in less than 1000 years". Explain why that statement does not follow from (b).
3. **(Computation)** For the knapsack problem maximize $12x_1 + 20x_2 + 9x_3 + 14x_4 + 5x_5$ subject to $4x_1 + 5x_2 + 3x_3 + 7x_4 + 2x_5 \le 13$, $x_j \in \{0,1\}$: (a) solve the LP relaxation greedily; (b) verify its optimality with the bound from the proof of Theorem 7.2; (c) use the LP solution to find a feasible integer solution, and give the best lower and upper bounds on $z_{IP}$ that you can justify.
4. **(Computation)** (Adapted from Recitation 7, Problem 1.) Branch and bound is applied to a 0-1 maximization problem with integer objective coefficients. At node 11, variables $x_1, x_2, x_3$ have been fixed, the incumbent has value 20, and the LP relaxation at node 11 is: maximize $15x_4 + ax_5 + 12$ subject to $6x_4 + 8x_5 \le 4$, $0 \le x_4, x_5 \le 1$, where $a \ge 0$ is a parameter. Node 11 branches on $x_4$: node 12 sets $x_4 = 1$ and node 13 sets $x_4 = 0$. (a) Is node 12 pruned? (b) Is node 13 pruned when $a = 18$? (c) When $a = 14$? (d) For which values of $a$ is node 13 pruned by the plain bound rule? (e) For which integer values of $a$ is it pruned when the rounding of Theorem 7.5 is used? (f) Find $z_{LP}(11)$ when $a = 18$.
5. **(Computation)** (Adapted from Recitation 7, Problem 3.) Solve maximize $20x_1 + 30x_2 + 14x_3 + 7x_4$ subject to $5x_1 + 6x_2 + 7x_3 + 4x_4 \le 12$, $x_j \in \{0, 1\}$, by branch and bound, processing nodes in creation order with the $x_k = 0$ child first and starting with no incumbent. Record each node in a table as in Section 7.5. Then count the LPs needed with depth-first selection.
6. **(Proof)** During branch and bound, let $U$ be the larger of $z_I$ and the largest parent LP value among the active nodes (with $U = +\infty$ before the root LP is solved). (a) Prove that $z_{IP} \le U$ at all times. (b) Prove that $z_I$ never decreases and $U$ never increases. (c) Conclude that stopping as soon as $U - z_I \le \varepsilon$ yields a feasible solution within $\varepsilon$ of optimal.
7. **(Concept)** (a) Suppose Case 1 of the algorithm used the strict test $z_{LP}(j) < z_I$ instead of $z_{LP}(j) \le z_I$. Is the algorithm still correct? Can it be slower? (b) Give a small example showing that branch and bound with "$\le$" may never examine some optimal solutions. (c) Rewrite the three pruning rules for a *minimization* problem.
8. **(Computation)** (Adapted from Problem Set 6, Problem 1.) A maximization integer program with integer objective coefficients is being solved by branch and bound. N1 has children N2 and N3, N2 has children N4 and N5, N3 has children N6 and N7, and N5 has children N8 and N9. The LP values are N1: 47.8, N2: 46.2, N3: 45.1, N4: 44.6, N5: 45.9, N6: 43, N7: 44.3, N9: 43.7; LP(8) has not been solved. The LP solution at N6 is integral and is the incumbent. (a) What is the most you can say about the LP value $v_8$ of N8? (b) Give the best bounds on the optimal value $v^\ast$. (c) Classify N4, N6, N7, N8 and N9 as pruned, still to be explored, or not enough information. (d) Suppose LP(8) turns out to have an integral optimal solution with value 44. What happens next, and what is $v^\ast$? (e) Suppose instead that LP(8) is infeasible. What are the new bounds on $v^\ast$?
9. **(Computation)** (Adapted from Recitation 7, Problem 2.) Solve maximize $3x_1 + 5x_2$ subject to $-2x_1 + 3x_2 \le 6$, $3x_1 + 2x_2 \le 15$, $x_1, x_2 \ge 0$ and integer, by branch and bound, solving each LP by the geometric method. Branch on $x_1$ first when both variables are fractional, process nodes in creation order with the "$\le$" child first, and describe each branching geometrically. How many LPs would be needed if the "$\ge$" child of the root were processed first?
10. **(Computation)** (Adapted from Recitation 8, Problems 1 and 2.) Let $F$ be the set of integer points satisfying $-2x_1 + 3x_2 \le 6$, $3x_1 + 2x_2 \le 15$, $x_1 + x_2 \le 13/2$ and $x_1, x_2 \ge 0$. (a) List the points of $F$ and find the inequalities describing its convex hull. (b) Derive a valid inequality from the third constraint alone by rounding, and explain why it is valid for $F$. Is it a facet of the hull? (c) Which of these are valid for $F$: $x_2 \le 3$; $x_1 \le 4$; $x_1 + x_2 \ge 1$; $-x_1 + 2x_2 \le 4$; $x_1 + 2x_2 \le 9$?
11. **(Computation)** (Adapted from Recitation 8, Problem 4, and Problem Set 6, Problem 4.) Consider $K = \{\mathbf{x} \in \{0,1\}^7 : 12x_1 + 7x_2 + 7x_3 + 6x_4 + 5x_5 + 4x_6 + 2x_7 \le 20\}$. (a) Which of these are valid cover inequalities, and which of the valid ones come from minimal covers? (i) $x_4 + x_5 + x_6 \le 2$; (ii) $x_1 + x_2 + x_6 \le 2$; (iii) $x_2 + x_3 + x_4 + x_7 \le 3$; (iv) $x_1 + x_2 + x_3 \le 2$; (v) $x_2 + x_3 + x_4 + x_5 + x_6 \le 4$; (vi) $x_1 + x_4 + x_5 \le 2$; (vii) $x_3 + x_5 + x_6 + x_7 \le 3$. (b) For each non-minimal valid cover in (a), find a minimal cover inside it. (c) Write the extended cover inequality of $C = \{2, 3, 4, 7\}$ and find a point of the LP relaxation that satisfies the cover inequality of $C$ but violates the extended one.
12. **(Proof)** Lecture 13 gives two reasons why at most two of three items can be chosen. (a) Prove that a set $S$ of items is a cover if and only if the LP "maximize $\sum_{j \in S} x_j$ subject to $\sum_j a_jx_j \le b$, $0 \le x_j \le 1$" has optimal value less than $|S|$ (assume all $a_j > 0$ and $b \ge 0$). (b) For problem (K) of Section 7.11 and $S = \{1, 2, 3\}$, compute that LP value. Does the value show that $x_1 + x_2 + x_3 \le 2$ cuts off points of the LP relaxation?
13. **(Computation)** Derive the Gomory cut from each equation (all variables are nonnegative integers). (a) $1.6x_1 - 2.3x_2 + 0.75x_3 - 4x_4 + x_5 = 5.45$; also write the rounded-down inequality that is subtracted. (b) $x_2 - \tfrac13x_3 + \tfrac74x_4 = \tfrac{13}6$. (c) $x_1 + 0.5x_3 - 1.5x_4 = 3$; what is wrong with this row as a source of cuts? (d) $2.2x_1 - 0.4x_2 + 1.5x_3 + x_4 = 4.3$.
14. **(Computation)** (Adapted from Problem Set 6, Problem 5.) Consider maximize $2x_1 + 3x_2$ subject to $x_1 + 2x_2 \le 8$, $3x_1 + 2x_2 \le 13$, $x_1, x_2 \ge 0$ and integer, with slacks $s_1, s_2$. The optimal tableau of the LP relaxation has basic variables $x_1, x_2$ with rows $x_1 - \tfrac12s_1 + \tfrac12s_2 = \tfrac52$ and $x_2 + \tfrac34s_1 - \tfrac14s_2 = \tfrac{11}4$. (a) Explain why $s_1$ and $s_2$ are integers at every integer point. (b) Derive a Gomory cut from each row. (c) Express the cuts in $x_1, x_2$. (d) Add the cut and solve the new LP geometrically. Is the result optimal for the integer program? (e) Compare with branch and bound on the same problem.
15. **(Proof)** (a) Show that if a constraint $\sum_j a_jx_j \le b$ has integer $a_j$ and integer $b$, its slack is an integer at every integer point. (b) Consider the integer program "maximize $x_2$ subject to $x_2 \le 3/2$, $x_2 \ge 0$ integer". Add a slack $s$ to the constraint, write the optimal tableau row, and show that treating $s$ as an integer and applying Theorem 7.9 produces an inequality that cuts off the optimal integer solution. (c) Repair the derivation by first scaling the constraint, and find the correct cut in terms of $x_2$.
16. **(Application)** (Adapted from Problem Set 6, Problems 2 and 3.) A firm can fund any of six projects, with net present values (in \$1000s) 36, 50, 27, 19, 42, 25 and cash requirements 11, 15, 9, 7, 13, 9; the budget is 30. (a) Formulate the integer program. (b) Solve its LP relaxation. (c) The incumbent funds projects 2 and 5. Does the LP bound prove it optimal? (d) Add the cover inequality of the variables that are positive in the LP solution. Is it violated? The new LP value is 98; does it prove the incumbent optimal? (e) If we branch at the root on $x_1$, one child repeats the root's LP solution. Which one, and why? Which variable should we branch on?
17. **(Application)** (Beyond the course, in the spirit of Lecture 13's diamonds.) Five projects compete for shared resources; projects that conflict cannot both be chosen. We maximize the number of projects chosen. (a) If every pair conflicts, compare the LP relaxation of the pairwise formulation $x_i + x_j \le 1$ with the formulation $x_1 + \cdots + x_5 \le 1$. (b) If the conflicts form a ring, 1-2, 2-3, 3-4, 4-5 and 5-1, find the LP optimum of the pairwise formulation, find the integer optimum, and derive a valid inequality that closes the gap. (c) Relate both parts to the diamond example.

### Solutions

> **Solution 7.1**
>
> (a) True. If $\mathbf{x}(j)$ is integral, either $z_{LP}(j) \le z_I$ (Case 1, pruned by bound) or $z_{LP}(j) > z_I$ (Case 2, new incumbent and pruned).
>
> (b) False. If $z_{LP}(j) > z_I$ but $\mathbf{x}(j)$ is integral, the node is pruned as a new incumbent (Case 2). Node 4 of Worked example 7.1 is an instance.
>
> (c) False. A child's LP is its parent's LP plus a constraint, so its value is at most the parent's (Theorem 7.3).
>
> (d) False. With binary $x_1, x_2$ and the constraint $2x_1 + 2x_2 = 1$, no integer point is feasible (the left side is even), but the LP point $(\tfrac12, 0)$ is.
>
> (e) False. A valid inequality removes no feasible integer point, so the integer feasible set and its optimum are unchanged. It can change the LP value, which is the point of adding it.
>
> (f) True. The root is pruned by integrality (Case 2) or, if a starting incumbent is at least as good, by bound, and no children are ever created.

> **Solution 7.2**
>
> (a) Leaves: $2^{45} = 35{,}184{,}372{,}088{,}832 \approx 3.52 \times 10^{13}$. Nodes: $2^{46} - 1 = 70{,}368{,}744{,}177{,}663$. Time: $3.52 \times 10^{13} / 10^9 \approx 35{,}184$ seconds, about 9.8 hours.
>
> (b) $2^{150} \approx 1.43 \times 10^{45}$. At $10^{12}$ per second that is $1.43 \times 10^{33}$ seconds. A year has $365.25 \times 86{,}400 = 31{,}557{,}600$ seconds, so this is about $4.5 \times 10^{25}$ years. Evaluating only a fraction $10^{-9}$ still takes about $4.5 \times 10^{16}$ years. Both are vastly more than 1000 years, which makes Lecture 12's first two statements true.
>
> (c) Part (b) is about algorithms that *evaluate* a fixed fraction of the solutions. Branch and bound eliminates subtrees by proofs, without evaluating their solutions, and the fraction it eliminates is not fixed in advance; with strong bounds it can be overwhelming. Lecture 13's diamond problem is a dramatic example: a poor formulation is hopeless, a good one is solved in under a millisecond. So nothing in (b) rules out a fast algorithm for a particular 150-variable problem.

> **Solution 7.3**
>
> (a) Ratios: $12/4 = 3$, $20/5 = 4$, $9/3 = 3$, $14/7 = 2$, $5/2 = 2.5$. Order: item 2, then items 1 and 3 (tied at 3; both will fit, so the order between them does not matter), then item 5, then item 4. Item 2 uses 5 (8 left), item 1 uses 4 (4 left), item 3 uses 3 (1 left), and item 5 needs 2, so take $1/2$ of it. $\mathbf{x} = (1, 1, 1, 0, \tfrac12)$ and $z_{LP} = 12 + 20 + 9 + 2.5 = 43.5$.
>
> (b) The cut item is 5, so $y = 5/2$. The items with $c_j > ya_j$ are 1 ($12 > 10$), 2 ($20 > 12.5$) and 3 ($9 > 7.5$), contributing $2 + 7.5 + 1.5 = 11$. Item 4 has $14 < 17.5$. The bound is $11 + 2.5 \cdot 13 = 11 + 32.5 = 43.5$, equal to the greedy value, which proves optimality.
>
> (c) Dropping the fractional item gives $(1, 1, 1, 0, 0)$, weight 12, value 41. It is feasible, so $z_{IP} \ge 41$. The objective coefficients are integers, so $z_{IP} \le \lfloor 43.5 \rfloor = 43$. Hence $41 \le z_{IP} \le 43$. (A complete branch-and-bound run, done in the verification script, shows that $z_{IP} = 41$.)

> **Solution 7.4**
>
> (a) With $x_4 = 1$ the constraint becomes $6 + 8x_5 \le 4$, that is $8x_5 \le -2$, impossible with $x_5 \ge 0$. LP(12) is infeasible: node 12 is pruned.
>
> (b) With $x_4 = 0$: maximize $18x_5 + 12$ subject to $8x_5 \le 4$, so $x_5 = \tfrac12$ and $z_{LP}(13) = 9 + 12 = 21 > 20$. The solution is fractional, so node 13 is not pruned; it is branched on $x_5$.
>
> (c) With $a = 14$: $z_{LP}(13) = 7 + 12 = 19 \le 20$: pruned by bound.
>
> (d) For $a \ge 0$ the LP sets $x_5 = \tfrac12$ (the constraint $8x_5 \le 4$ binds before $x_5 \le 1$), so $z_{LP}(13) = 12 + a/2$. It is pruned exactly when $12 + a/2 \le 20$, that is $a \le 16$. At $a = 16$ the bound ties the incumbent and the node is still pruned.
>
> (e) With integer $a$ the objective coefficients are integers, so the node is pruned when $\lfloor 12 + a/2 \rfloor \le 20$, that is $12 + a/2 < 21$, that is $a < 18$, so $a \le 17$. For $a = 17$: $12 + 8.5 = 20.5$, rounded down to 20, pruned; plain bounding would not prune it.
>
> (f) In LP(11) both $x_4$ and $x_5$ are free. Ratios: $15/6 = 2.5$ and $18/8 = 2.25$. Greedy takes $x_4 = 4/6 = 2/3$ and fills the constraint: $z_{LP}(11) = 12 + 15 \cdot \tfrac23 = 22$. This exceeds 20 and $x_4$ is fractional, which is consistent with node 11 branching on $x_4$.

> **Solution 7.5**
>
> Ratios: $20/5 = 4$, $30/6 = 5$, $14/7 = 2$, $7/4 = 1.75$; greedy order 2, 1, 3, 4.
>
> Node 1: items 2 and 1 (11 units), then $1/7$ of item 3: $\mathbf{x}(1) = (1, 1, \tfrac17, 0)$, $z = 50 + 2 = 52$. Branch on $x_3$.
>
> Node 2 ($x_3 = 0$): items 2 and 1, then $1/4$ of item 4: $(1, 1, 0, \tfrac14)$, $z = 50 + 1.75 = 51.75$. Branch on $x_4$.
>
> Node 3 ($x_3 = 1$): item 3 uses 7 (5 left, value 14), then $5/6$ of item 2: $(0, \tfrac56, 1, 0)$, $z = 14 + 25 = 39$. No incumbent yet, so branch on $x_2$.
>
> Node 4 ($x_3 = 0$, $x_4 = 0$): $(1, 1, 0, 0)$, $z = 50$, integral: incumbent $z_I = 50$.
>
> Node 5 ($x_3 = 0$, $x_4 = 1$): item 4 (4 units, value 7), item 2 (6 units, value 30), then $2/5$ of item 1: $(\tfrac25, 1, 0, 1)$, $z = 37 + 8 = 45 \le 50$: pruned by bound.
>
> Node 6 ($x_3 = 1$, $x_2 = 0$): item 3, then item 1 fits exactly (12 units): $(1, 0, 1, 0)$, $z = 34 \le 50$: pruned.
>
> Node 7 ($x_3 = 1$, $x_2 = 1$): weight $13 > 12$: infeasible, pruned.
>
> | Node | Fixings | $\mathbf{x}(j)$ | $z_{LP}$ | Outcome |
> |---|---|---|---|---|
> | 1 | none | $(1, 1, 1/7, 0)$ | 52 | branch $x_3$ |
> | 2 | $x_3 = 0$ | $(1, 1, 0, 1/4)$ | 51.75 | branch $x_4$ |
> | 3 | $x_3 = 1$ | $(0, 5/6, 1, 0)$ | 39 | branch $x_2$ |
> | 4 | $x_3 = 0, x_4 = 0$ | $(1, 1, 0, 0)$ | 50 | incumbent |
> | 5 | $x_3 = 0, x_4 = 1$ | $(2/5, 1, 0, 1)$ | 45 | bound |
> | 6 | $x_3 = 1, x_2 = 0$ | $(1, 0, 1, 0)$ | 34 | bound |
> | 7 | $x_3 = 1, x_2 = 1$ | none | infeasible | pruned |
>
> Optimum: items 1 and 2, value 50, after 7 LPs. Depth-first order processes 1, 2, 4, 5 and then 3; when node 3 is solved the incumbent 50 is known and $39 \le 50$ prunes it at once, so only 5 LPs are needed.

> **Solution 7.6**
>
> (a) By the invariant in the proof of Theorem 7.4, every feasible solution either has value at most $z_I$ or is feasible for IP($k$) of some active node $k$. In the second case its value is at most $z_{IP}(k) \le z_{IP}(\text{parent of } k) \le z_{LP}(\text{parent of } k) \le U$, by Theorems 7.3 and 7.1. In both cases it is at most $U$; so is the optimum. (Before the root is solved, $U = +\infty$.)
>
> (b) $z_I$ changes only in Case 2, and only to a larger value. For $U$: processing node $j$ removes it from the active set, which cannot raise the maximum over active nodes. If children are created, their parent value is $z_{LP}(j) \le z_{LP}(\text{parent of } j)$, a number already counted in $U$ (Theorem 7.3; for the root, $z_{LP}(1) < +\infty$). If $z_I$ is raised, the new value is $z_{LP}(j)$, which is again at most the old $U$. So $U$ never increases.
>
> (c) The incumbent is feasible with value $z_I \le z_{IP} \le U$. If $U - z_I \le \varepsilon$, then $z_{IP} - z_I \le \varepsilon$.

> **Solution 7.7**
>
> (a) Still correct, provided the other cases are adjusted to match. With the strict test, a node with $z_{LP}(j) = z_I$ falls through Case 1, and if its LP solution is integral it also fails Case 2 ($z_{LP}(j) > z_I$) and Case 3 (no fractional variable to branch on), so no rule applies. The repair is to let Case 2 read $z_{LP}(j) \ge z_I$ for an integral solution (replacing the incumbent by an equally good one), or to prune such a node. After that, the invariant argument only needs every solution in a pruned subtree to have value at most $z_I$, and that is still true. But a node with $z_{LP}(j) = z_I$ and a fractional solution is now branched on, and its subtree can only contain solutions *tying* the incumbent. The algorithm can be slower and gains nothing.
>
> (b) Maximize $x_1 + x_2$ subject to $x_1 + x_2 \le 1$, $x_1, x_2$ binary. Greedy (ties broken by index) gives the integral root solution $(1, 0)$ with value 1, and the algorithm stops; the equally good solution $(0, 1)$ is never examined. Branch and bound finds *an* optimal solution, not all of them.
>
> (c) For minimization, $z_{LP}(j) \le z_{IP}(j)$, and $z_I = +\infty$ initially. Prune if LP($j$) is infeasible; prune by bound if $z_{LP}(j) \ge z_I$; if $z_{LP}(j) < z_I$ and $\mathbf{x}(j)$ is integral, make it the incumbent and prune; otherwise branch. With integer objective coefficients the bound can be rounded *up*: prune if $\lceil z_{LP}(j) \rceil \ge z_I$.

> **Solution 7.8**
>
> (a) N8 is a child of N5, so $v_8 \le 45.9$ (Theorem 7.3). Nothing more; LP(8) may even be infeasible.
>
> (b) Lower bound: the incumbent, $v^\ast \ge 43$. Upper bound: the leaves N4, N6, N7, N8, N9 partition the feasible set. Rounded down: N4: 44, N6: 43, N7: 44, N8: at most $\lfloor 45.9 \rfloor = 45$, N9: 43. So $43 \le v^\ast \le 45$.
>
> (c) N6: pruned (integral; it is the incumbent). N9: pruned by bound with rounding ($\lfloor 43.7 \rfloor = 43 \le 43$). N4 and N7: not pruned, since their rounded bounds 44 exceed 43; their LP solutions must be fractional (non-integer values) and they will be branched on. N8: not enough information.
>
> (d) The incumbent becomes 44, and N8 is pruned. Now N4 ($\lfloor 44.6 \rfloor = 44 \le 44$) and N7 ($\lfloor 44.3 \rfloor = 44 \le 44$) are pruned by bound. No node is left open: $v^\ast = 44$.
>
> (e) N8 is pruned and the remaining open leaves are N4 and N7 with rounded bounds 44. So $43 \le v^\ast \le 44$.

> **Solution 7.9**
>
> *Node 1.* Corners of the LP region: $(0,0)$, $(5,0)$, $(0,2)$ and the intersection of the two lines. From $-2x_1 + 3x_2 = 6$ and $3x_1 + 2x_2 = 15$: multiply the first by 3 and the second by 2 and add, $13x_2 = 48$, so $x_2 = 48/13$ and $x_1 = (15 - 96/13)/3 = 33/13$. Values: $0$, $15$, $10$ and $3 \cdot \tfrac{33}{13} + 5 \cdot \tfrac{48}{13} = \tfrac{339}{13} \approx 26.08$. So $\mathbf{x}(1) = (\tfrac{33}{13}, \tfrac{48}{13})$. Branch on $x_1$: node 2 adds $x_1 \le 2$, node 3 adds $x_1 \ge 3$; geometrically, the strip $2 < x_1 < 3$ is removed.
>
> *Node 2* ($x_1 \le 2$). On $x_1 = 2$: $3x_2 \le 10$ and $2x_2 \le 9$, so $x_2 \le 10/3$. $\mathbf{x}(2) = (2, \tfrac{10}3)$, $z = 6 + \tfrac{50}3 = \tfrac{68}3 \approx 22.67$ (the other corners $(0, 2)$, $(2, 0)$, $(0, 0)$ give less). Branch on $x_2$: node 4 adds $x_2 \le 3$, node 5 adds $x_2 \ge 4$, removing the strip $3 < x_2 < 4$.
>
> *Node 3* ($x_1 \ge 3$). On this part of the region $x_2 \le (15 - 3x_1)/2$, so the objective along the top edge is $3x_1 + \tfrac52(15 - 3x_1) = 37.5 - 4.5x_1$, largest at $x_1 = 3$: $\mathbf{x}(3) = (3, 3)$, $z = 24$. Integral: incumbent 24.
>
> *Node 4* ($x_1 \le 2$, $x_2 \le 3$). Best corner $(2, 3)$: $-4 + 9 = 5 \le 6$, $6 + 6 = 12 \le 15$, $z = 21 \le 24$. Pruned by bound.
>
> *Node 5* ($x_1 \le 2$, $x_2 \ge 4$). The first constraint needs $2x_1 \ge 3x_2 - 6 \ge 6$, so $x_1 \ge 3$, contradicting $x_1 \le 2$. Infeasible, pruned.
>
> Optimum $(3, 3)$ with $z = 24$, after 5 LPs. If node 3 is processed first, the incumbent 24 is known when node 2 is solved, $\tfrac{68}3 < 24$ prunes it, and only 3 LPs are needed.

> **Solution 7.10**
>
> (a) Checking each column: $x_1 = 0$: $x_2 \in \{0, 1, 2\}$; $x_1 = 1$: $x_2 \in \{0, 1, 2\}$; $x_1 = 2$: $x_2 \in \{0, 1, 2, 3\}$; $x_1 = 3$: $x_2 \in \{0, 1, 2, 3\}$; $x_1 = 4$: $x_2 \in \{0, 1\}$; $x_1 = 5$: $x_2 = 0$. That is 17 points. (For example $(1, 3)$ fails $-2 + 9 \le 6$, and $(4, 2)$ fails $12 + 4 \le 15$.) The hull has corners $(0, 0)$, $(5, 0)$, $(3, 3)$, $(2, 3)$, $(0, 2)$, and its edges give $x_1 \ge 0$, $x_2 \ge 0$, $3x_1 + 2x_2 \le 15$ (through $(5,0)$ and $(3,3)$), $x_2 \le 3$ (through $(3,3)$ and $(2,3)$) and $-x_1 + 2x_2 \le 4$ (through $(2,3)$ and $(0,2)$).
>
> (b) For integers, $x_1 + x_2 \le 13/2$ implies $x_1 + x_2 \le 6$. It is valid for the set $X$ of integer points satisfying the third constraint alone, and $F \subseteq X$, so it is valid for $F$. It is not a facet: it touches the hull only at the corner $(3, 3)$, and it is implied by two facets, since adding $3x_1 + 2x_2 \le 15$ and $x_2 \le 3$ gives $3x_1 + 3x_2 \le 18$.
>
> (c) A linear inequality is valid for $F$ exactly when it holds at every corner of the hull. $x_2 \le 3$: valid (a facet). $x_1 \le 4$: not valid, $(5, 0) \in F$. $x_1 + x_2 \ge 1$: not valid, $(0, 0) \in F$. $-x_1 + 2x_2 \le 4$: valid (a facet). $x_1 + 2x_2 \le 9$: the corners give 0, 5, 9, 8, 4, so it is valid (and touches $F$ at $(3, 3)$).

> **Solution 7.11**
>
> (a) Weights: $a = (12, 7, 7, 6, 5, 4, 2)$, $b = 20$. (i) $6 + 5 + 4 = 15 \le 20$: not a cover, not valid. (ii) $12 + 7 + 4 = 23 > 20$: valid. Removing 6, 2 or 1 leaves 19, 16, 11: minimal. (iii) $7 + 7 + 6 + 2 = 22$: valid. Removing item 7 (weight 2) leaves exactly 20, which is not more than 20; removing item 4 (weight 6) leaves 16, and removing item 2 or item 3 (weight 7) leaves 15: minimal. (iv) $12 + 7 + 7 = 26$: valid; removing one item leaves 14 or 19: minimal. (v) $7 + 7 + 6 + 5 + 4 = 29$: valid, but removing item 6 leaves 25, still a cover: not minimal. (vi) $12 + 6 + 5 = 23$: valid; removing one leaves 18, 17 or 11: minimal. (vii) $7 + 5 + 4 + 2 = 18 \le 20$: not valid.
>
> (b) Inside (v), $\{2, 3, 4, 5\}$ has weight 25, and removing any item leaves 20, 19 or 18: minimal. It gives $x_2 + x_3 + x_4 + x_5 \le 3$. ($\{2, 3, 4, 6\}$, weight 24, is another minimal cover inside (v).)
>
> (c) The largest weight in $C = \{2, 3, 4, 7\}$ is 7; the only other item at least that heavy is item 1. So $E(C) = \{1, 2, 3, 4, 7\}$ and the extended cover inequality is $x_1 + x_2 + x_3 + x_4 + x_7 \le 3$. Check directly: any four of the weights 12, 7, 7, 6, 2 sum to at least $7 + 7 + 6 + 2 = 22 > 20$. The point $\mathbf{x} = (\tfrac14, \tfrac34, \tfrac34, \tfrac34, 0, 0, \tfrac34)$ has weight $3 + 5.25 + 5.25 + 4.5 + 1.5 = 19.5 \le 20$, satisfies $x_2 + x_3 + x_4 + x_7 = 3 \le 3$, and violates the extended inequality: $3.25 > 3$.

> **Solution 7.12**
>
> (a) If $S$ is a cover, any LP point with $\sum_{S} x_j = |S|$ has $x_j = 1$ for all $j \in S$ (each $x_j \le 1$), and then $\sum_j a_jx_j \ge \sum_S a_j > b$: infeasible. The LP's feasible region is closed and bounded and nonempty ($\mathbf{x} = \mathbf{0}$), so its maximum is attained, and it is therefore strictly less than $|S|$. Conversely, if $S$ is not a cover, setting $x_j = 1$ on $S$ and 0 elsewhere is feasible and gives $|S|$; so the LP value is $|S|$, not less.
>
> (b) Maximize $x_1 + x_2 + x_3$ subject to $8x_1 + 7x_2 + 6x_3 + \cdots \le 16$: greedy by "value per weight" $1/a_j$ takes item 3 (6), item 2 (7), and $3/8$ of item 1. Value $2 + \tfrac38 = 2.375 < 3$. Since $2.375 > 2$, the LP relaxation contains points with $x_1 + x_2 + x_3 > 2$, for example this one: the cover inequality is a genuine cut.

> **Solution 7.13**
>
> (a) Floors: $\lfloor 1.6 \rfloor = 1$, $\lfloor -2.3 \rfloor = -3$, $\lfloor 0.75 \rfloor = 0$, $\lfloor -4 \rfloor = -4$, $\lfloor 1 \rfloor = 1$, $\lfloor 5.45 \rfloor = 5$. Rounded inequality: $x_1 - 3x_2 + 0x_3 - 4x_4 + x_5 \le 5$. Subtracting from the equation: $0.6x_1 + 0.7x_2 + 0.75x_3 \ge 0.45$.
>
> (b) $\{-\tfrac13\} = \tfrac23$, $\{\tfrac74\} = \tfrac34$, $\{\tfrac{13}6\} = \tfrac16$: the cut is $\tfrac23x_3 + \tfrac34x_4 \ge \tfrac16$.
>
> (c) $\{0.5\} = 0.5$, $\{-1.5\} = 0.5$, $\{3\} = 0$: the "cut" is $0.5x_3 + 0.5x_4 \ge 0$, which every nonnegative point satisfies. A row with an integer right-hand side yields nothing; Gomory cuts come from rows with fractional right-hand sides.
>
> (d) $\{2.2\} = 0.2$, $\{-0.4\} = 0.6$, $\{1.5\} = 0.5$, $\{4.3\} = 0.3$: $0.2x_1 + 0.6x_2 + 0.5x_3 \ge 0.3$.

> **Solution 7.14**
>
> (a) $s_1 = 8 - x_1 - 2x_2$ and $s_2 = 13 - 3x_1 - 2x_2$ are integer combinations of integers.
>
> (b) Row 1: $\{-\tfrac12\} = \tfrac12$, $\{\tfrac12\} = \tfrac12$, $\{\tfrac52\} = \tfrac12$, so $\tfrac12s_1 + \tfrac12s_2 \ge \tfrac12$, i.e. $s_1 + s_2 \ge 1$. Row 2: $\{\tfrac34\} = \tfrac34$, $\{-\tfrac14\} = \tfrac34$, $\{\tfrac{11}4\} = \tfrac34$, so $\tfrac34s_1 + \tfrac34s_2 \ge \tfrac34$: the same cut.
>
> (c) $(8 - x_1 - 2x_2) + (13 - 3x_1 - 2x_2) \ge 1$ gives $20 \ge 4x_1 + 4x_2$, i.e. $x_1 + x_2 \le 5$. The LP optimum $(\tfrac52, \tfrac{11}4)$ has $x_1 + x_2 = 5.25$, so it is cut off.
>
> (d) Corners of the new region include $(0, 4)$ with value 12, the intersection of $x_1 + 2x_2 = 8$ with $x_1 + x_2 = 5$, namely $(2, 3)$ with value 13, the intersection of $3x_1 + 2x_2 = 13$ with $x_1 + x_2 = 5$, namely $(3, 2)$ with value 12, and $(\tfrac{13}3, 0)$ with value $\tfrac{26}3$. The optimum is $(2, 3)$, $z = 13$. It is integral, and the new LP is a relaxation of the integer program, so by Theorem 7.1(c) it is optimal: $z_{IP} = 13$.
>
> (e) The original LP optimum is $(\tfrac52, \tfrac{11}4)$ with value $\tfrac{53}4 = 13.25$. Branching on $x_1$: $x_1 \le 2$ gives $(2, 3)$ with value 13, integral; $x_1 \ge 3$ gives $(3, 2)$ with value 12, pruned. Three LPs. Either method works quickly here; in fact rounding alone shows $z_{IP} \le \lfloor 13.25 \rfloor = 13$, so the first integer solution worth 13 is optimal.

> **Solution 7.15**
>
> (a) The slack is $b - \sum_j a_jx_j$, an integer minus a sum of products of integers.
>
> (b) With slack $s \ge 0$: $x_2 + s = \tfrac32$. The LP optimum is $x_2 = \tfrac32$, $s = 0$, and this equation is the tableau row of $x_2$. Applying Theorem 7.9 as if $s$ were an integer: $\{1\}s \ge \{\tfrac32\}$, that is $0 \ge \tfrac12$, which no point satisfies. It cuts off the optimal integer solution $x_2 = 1$, whose slack is $s = \tfrac12$, not an integer. The theorem's hypothesis failed.
>
> (c) Scale first: $2x_2 \le 3$ with slack $t = 3 - 2x_2$, an integer at integer points. The row is $2x_2 + t = 3$, i.e. $x_2 + \tfrac12t = \tfrac32$. The cut is $\tfrac12t \ge \tfrac12$, i.e. $t \ge 1$, i.e. $3 - 2x_2 \ge 1$, i.e. $x_2 \le 1$. That is exactly the convex hull of $\{0, 1\}$.

> **Solution 7.16**
>
> (a) With $x_j = 1$ if project $j$ is funded: maximize $36x_1 + 50x_2 + 27x_3 + 19x_4 + 42x_5 + 25x_6$ subject to $11x_1 + 15x_2 + 9x_3 + 7x_4 + 13x_5 + 9x_6 \le 30$, $x_j \in \{0, 1\}$.
>
> (b) Ratios: $36/11 \approx 3.273$, $50/15 \approx 3.333$, $3$, $19/7 \approx 2.714$, $42/13 \approx 3.231$, $25/9 \approx 2.778$. Greedy: project 2 (15, 15 left), project 1 (11, 4 left), then $4/13$ of project 5. $\mathbf{x} = (1, 1, 0, 0, \tfrac4{13}, 0)$ and $z_{LP} = 86 + 42 \cdot \tfrac4{13} = \tfrac{1286}{13} \approx 98.92$.
>
> (c) Projects 2 and 5 cost 28 and are worth 92. The bound $\lfloor 98.92 \rfloor = 98 > 92$ leaves room for a better solution, so it does not prove optimality.
>
> (d) The positive variables are $x_1, x_2, x_5$, with total cash $11 + 15 + 13 = 39 > 30$: a cover. Its inequality $x_1 + x_2 + x_5 \le 2$ is violated, since the LP point has $1 + 1 + \tfrac4{13} > 2$. The new LP value 98 is still above 92, so the incumbent is still not proved optimal. (This matches Problem Set 6, where the bound stays above the incumbent after two cover cuts.)
>
> (e) The root LP solution already has $x_1 = 1$. The child with $x_1 = 1$ contains that solution, and its LP is a restriction of the root LP, so the same solution is optimal for it: one LP is spent learning nothing (Problem Set 6, Problem 2(c)). Branch on the fractional variable $x_5$ instead. (A full run of branch and bound from the incumbent 92, with rounding and branching on fractional variables, needs 47 LPs and confirms that 92 is optimal; the verification script performs it.)

> **Solution 7.17**
>
> (a) Pairwise: $x_i = \tfrac12$ for all $i$ satisfies all ten constraints $x_i + x_j \le 1$, giving value $\tfrac52$; this is optimal, since adding all ten constraints gives $4(x_1 + \cdots + x_5) \le 10$. The integer optimum is 1. The single constraint $x_1 + \cdots + x_5 \le 1$ is valid (at most one project) and implies all pairwise constraints; with it the LP value is 1, equal to the integer optimum.
>
> (b) All $x_i = \tfrac12$ is again feasible, value $\tfrac52$; adding the five ring constraints gives $2(x_1 + \cdots + x_5) \le 5$, so $\tfrac52$ is the LP optimum. The integer optimum is 2 (for example projects 1 and 3; three projects among five in a ring always include two neighbors). The derived inequality $x_1 + \cdots + x_5 \le \tfrac52$ has an integer left-hand side, so by rounding $x_1 + \cdots + x_5 \le 2$ is valid, and adding it brings the LP value down to 2.
>
> (c) Part (a) is the diamond story in miniature: replacing pairwise conflicts by one "at most one" constraint per group of mutually overlapping items (a dot shared by 12 diamonds) removes the all-one-half point. Part (b) shows that not every useful inequality is of that kind; combining constraints and rounding, as in Section 7.10, finds others. Such odd-cycle inequalities are standard in the literature on set packing and lie beyond the course.

## 7.15 Summary

Integer programs cannot be solved by trying every solution: the number of candidates doubles with every binary variable. Branch and bound organizes the candidates as a tree, where each node adds constraints to its parent, and replaces the hard question "what is the best solution in this subtree?" by the easy question "what does the LP relaxation say?". The LP value is an upper bound on everything in the subtree (for maximization), and it can only fall as we go down. Comparing it with the incumbent, the best solution found so far, lets us discard entire subtrees without looking at them.

Cutting planes attack the same gap from the other side. A valid inequality removes no integer solution but can remove fractional ones; the convex hull of the integer points is the ideal formulation, and the LP over it gives the integer optimum. Cover inequalities come from the logic of knapsack constraints, and Gomory cuts can be read off any fractional row of an optimal tableau. Modern solvers combine both ideas.

- The LP relaxation gives $z_{IP}(j) \le z_{LP}(j)$; if LP($j$) is infeasible so is IP($j$); if its solution is integral it solves IP($j$).
- Prune a node if its LP is infeasible, if $z_{LP}(j) \le z_I$, or if its LP solution is integral (new incumbent). Otherwise branch on a fractional variable.
- With integer objective coefficients, use $\lfloor z_{LP}(j) \rfloor$ instead of $z_{LP}(j)$.
- For a single knapsack constraint, the LP relaxation is solved greedily by value per unit of weight.
- Branching on $x_k = v$ creates $x_k \le \lfloor v \rfloor$ and $x_k \ge \lfloor v \rfloor + 1$; geometrically it deletes a slab that holds no integer point.
- Node selection, branching choices and a good initial incumbent can change the work a great deal, but not the exponential worst case.
- A cover $S$ of a knapsack constraint gives $\sum_{S} x_j \le |S| - 1$; minimal and extended covers are the useful ones.
- A Gomory cut from a tableau row with fractional right-hand side is $\sum_{j \in N} \{\bar a_j\} x_j \ge \{\bar b\}$, valid when all variables (slacks included) are integers, and violated by the current LP optimum.
- One strong inequality can beat many weak ones: what counts is how small the LP region becomes.

## Sources

Course materials (MIT OpenCourseWare, 15.053 Optimization Methods in Management Science, Spring 2013, [course page](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/)):

- Lecture 12, "Integer programming techniques 1: branch and bound" (J. Orlin): complete enumeration and its running times, the enumeration tree, LP relaxations and the greedy knapsack relaxation, the incumbent, the pruning cases, the algorithm on one slide, the worked 4-variable knapsack tree (11 of 31 nodes), rounding bounds with integer costs, valid inequalities as the route to speed. Sections 7.1 to 7.7 and 7.9 to 7.10.
- Tutorial 10, "Branch and bound": the algorithm with an initial incumbent, the three cases, a worked 4-variable tree. Sections 7.4 and 7.5.
- Lecture 13, "Integer programming techniques 2: cutting planes": valid inequalities and cuts, the convex hull, approaches to better bounds, the diamond packing example, cover constraints and the LP(0)/LP(1)/LP(2) comparison, Gomory cuts in three cases, why a Gomory cut exists, summary of solution techniques. Sections 7.10 to 7.13.
- Tutorial 11, "Gomory cuts and a little more": the graphical cutting-plane example ($x_2 \le 2$, then $x_1 \le 2$), Gomory cuts by rounding and by fractional parts, the cut from the optimal tableau. Section 7.12.
- Problem Set 6 and its solutions: reading a partial tree (Problem 1), capital budgeting by branch and bound and by cover cuts (Problems 2 and 3), validity of knapsack inequalities (Problem 4), Gomory cuts with integer slacks (Problem 5). Sections 7.7, 7.9, 7.11, 7.12; Exercises 8, 11, 14 and 16 are adapted from Problems 1, 4, 5 and 2 to 3.
- Recitation 7 problems and solutions: pruning a node fragment (Problem 1), geometric branch and bound (Problem 2), branch and bound on a knapsack (Problem 3). Section 7.8; Exercises 4, 9 and 5 are adapted from them.
- Recitation 8 problems and solutions: valid inequalities in the plane (Problem 1), the convex hull and rounding a single constraint (Problem 2), Gomory cuts from a tableau (Problem 3), valid, minimal and extended covers (Problem 4). Sections 7.10 and 7.11; Exercises 10 and 11 are adapted from them.

All numerical examples, worked examples and exercises use the author's own data unless stated otherwise; the numbers quoted from the diamond example (264 diamonds, bounds 132, 27.5 and 27), from Tutorial 11 and from Problem Set 6, Problem 5 are the course's. Theorems 7.2 and 7.8 are proved here with arguments written for this book; Recitation 8 proves the extended-cover statement for its own example. Gomory's finite-convergence theorem, best-bound and depth-first terminology, lifting and odd-cycle inequalities are mentioned as supplementary material beyond the course.
