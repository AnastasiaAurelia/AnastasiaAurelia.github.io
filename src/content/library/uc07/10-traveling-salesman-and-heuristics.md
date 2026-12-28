## 10.1 A problem you can state in one line and cannot solve by brute force

A courier has to deliver parcels to eight addresses and come back to the depot. Which order of visits makes the day's driving shortest? A delivery company, a drilling machine that has to visit hundreds of holes on a circuit board, and a telescope that has to point at a list of stars all face the same question. It is called the **traveling salesman problem** (TSP), and Lecture 17 of 15.053 (Orlin, Networks 3) states it in a single sentence: find the shortest distance tour passing through each node of a network exactly once, where $c_{ij}$ is the distance from $i$ to $j$.

Chapters 6 and 7 already met the TSP as an integer program, with one binary variable per arc and an enormous family of subtour-elimination constraints. Chapter 8 gave us an efficient algorithm (Dijkstra) for the *shortest path* problem. The TSP looks like a cousin of it, but it is of a different kind altogether: nobody knows how to solve it efficiently in general. This chapter is about what to do then.

The lecture's answer is the idea of a **heuristic**: a technique designed for solving a problem more quickly when classic methods are too slow. A heuristic does not promise the best answer. It promises a good answer, fast, and part of the craft is to know how good, and how to improve it. We shall build two families of heuristics, *construction* and *improvement*, first on the TSP and then on a second hard problem, *facility location*. We finish with randomization and simulated annealing, and with a way of *certifying* how far from optimal a heuristic answer can be, even when the optimum is unknown.

The lecture is delivered as slides, so many of its examples are pictures that the transcript does not preserve. All the numbers below are our own: two small instances, labeled A and B, built so that every claim can be checked by hand and, in the accompanying verification script, by computer.

## 10.2 The traveling salesman problem

### Definition and notation

Let there be $n$ **cities** (the course says *nodes*), numbered $1, 2, \ldots, n$. For every ordered pair $(i, j)$ of different cities we are given a **cost** $c_{ij} \ge 0$: the distance, driving time or price of going from $i$ to $j$. A **tour** is a closed route that visits every city exactly once and returns to its start. We write a tour as a list of cities, for instance $T = (1, 2, 8, 5, 4, 3, 6, 7)$ means $1 \to 2 \to 8 \to 5 \to 4 \to 3 \to 6 \to 7 \to 1$. The **cost** of a tour is the sum of the costs of the $n$ arcs it uses, including the closing arc:

$$
c(T) = c_{t_1 t_2} + c_{t_2 t_3} + \cdots + c_{t_{n-1} t_n} + c_{t_n t_1}.
$$

The **traveling salesman problem** is: among all tours, find one with the smallest $c(T)$.

Throughout this chapter the costs are **symmetric**, $c_{ij} = c_{ji}$ (going from $i$ to $j$ costs the same as coming back), and many of our results use one more assumption, the **triangle inequality**: $c_{ik} \le c_{ij} + c_{jk}$ (a detour through $j$ never beats going directly). Both hold when costs are distances between points of the plane, and we say so whenever they matter. In our examples cities are points $(x_i, y_i)$ on a grid, with *Manhattan distance* (the distance along streets of a city laid out as a grid)

$$
c_{ij} = |x_i - x_j| + |y_i - y_j| .
$$

We use it instead of straight-line distance because it gives whole numbers, so every sum below can be checked without a calculator. Manhattan distance is symmetric and satisfies the triangle inequality, so it is a fair stand-in.

### How many tours are there?

To count tours, fix city 1 as the starting point (the cost of a closed route does not depend on where we start). The other $n - 1$ cities can then be arranged in $(n-1)!$ orders. With symmetric costs, reading a tour backwards gives a different list but the same cost, so each tour is counted twice, and the number of different tours is

$$
\frac{(n-1)!}{2}.
$$

Sanity check with $n = 4$ cities: $3!/2 = 3$ tours. Starting at 1, the six orders are 234, 243, 324, 342, 423, 432; the reverses pair up as (234, 432), (243, 342), (324, 423). Three tours. Good.

Brute force means computing $c(T)$ for every tour and keeping the smallest. For eight cities that is $7!/2 = 2520$ tours, trivial. The table shows what happens when $n$ grows, supposing a (very fast) computer that evaluates one billion tours per second:

| Cities $n$ | Tours $(n-1)!/2$ | Time at $10^9$ tours per second |
|---|---|---|
| 8 | 2,520 | 2.5 microseconds |
| 10 | 181,440 | 0.18 milliseconds |
| 15 | $4.36 \times 10^{10}$ | 44 seconds |
| 20 | $6.08 \times 10^{16}$ | 1.9 years |
| 25 | $3.10 \times 10^{23}$ | 9.8 million years |
| 30 | $4.42 \times 10^{30}$ | $1.4 \times 10^{14}$ years |

The jump from 15 to 20 cities, five more addresses, turns 44 seconds into almost two years. Faster computers do not repair this: a machine a million times quicker lets you handle only about four more cities in the same time.

<!-- visual:f10-1 -->

The figure plots the same growth on a logarithmic vertical axis, so that each gridline is a factor of ten. Look at how the factorial curve bends *upwards* even on a log scale, while the powers of $n$ bend the other way and flatten out. That difference of shape, not the particular numbers, is the point of the next section.

## 10.3 Why the TSP is hard, and what "hard" means

### Polynomial and non-polynomial running time

Lecture 17 states that the TSP is **NP-hard** (also, in its yes-or-no form, NP-complete), and gives the meaning in plain terms. There is no known **polynomial time algorithm**: nobody knows an algorithm whose running time can be bounded by $n^k$ for some fixed integer $k$ (say $k = 15$), whatever the instance. And if there were one, there would be a polynomial time algorithm for *every* NP-complete problem, a huge family of problems that includes many of the integer programs of Chapter 6.

Two cautions help keep this statement honest.

First, "no known polynomial algorithm" is not the same as "proved impossible". Whether one exists is the famous P versus NP question, still open. What is established is the conditional: the TSP is at least as hard as every problem in NP.

Second, polynomial does not automatically mean practical. The lecture compares $100\,n^{15}$ steps (a polynomial, but one nobody would call efficient) with $n!$ steps, on a computer doing $10^{21}$ steps per second. Our own computation of the same comparison gives:

| Cities $n$ | $100\,n^{15}$ steps | $n!$ steps |
|---|---|---|
| 20 | 3.28 seconds | 2.4 milliseconds |
| 25 | 93 seconds | 4.3 hours |
| 30 | 24 minutes | about 8,400 years |
| 35 | 4.0 hours | about $3.3 \times 10^{11}$ years |

For small $n$ the factorial is actually *faster*: the huge constant and exponent of the polynomial hurt. The crossover is at $n = 24$, where $n!$ first exceeds $100\,n^{15}$; after it, the polynomial wins by ever larger margins. The lesson is the one the lecture draws: eventually any polynomial beats any factorial, and that is why polynomial time is the standard for "efficient".

### What the theory does not say

NP-hardness is a statement about the *worst case over all instances*. It does not say that every TSP instance is out of reach. The lecture shows a picture of an optimal tour through 15,112 cities of Germany. It is a reminder that large instances can sometimes be solved exactly, with a great deal of specialized machinery (integer programming with cutting planes and branch and bound, the kind of tools of Chapters 6 and 7) and computing time. But for a dispatcher who needs tomorrow's routes in a few seconds, or for a problem with extra side constraints that destroy the structure, heuristics are what is used. Exact and heuristic methods are partners, not rivals, and Section 10.11 shows how to measure the distance between them.

> **Key idea: what to do with a hard problem**
>
> When no efficient exact algorithm is known, we trade a guarantee of optimality for speed. A heuristic is a recipe that is quick, easy to program, usually gives a good solution, and may occasionally give a poor one. The recipe must always give a *feasible* answer (here: a real tour), and we should measure its quality, not assume it.

### The human heuristic

Lecture 17 opens the topic with an exercise: look at a map of cities and try to find the best tour by eye. Afterwards it asks how you selected your tour. Most people say they used visualization, a holistic view: "go around the outside, then dip in". This is the question the rest of the chapter answers in a form a computer can follow: *how do we turn what a human does by looking into a procedure that never looks at a picture?* The lecture's answer is two kinds of procedure, described next.

> **Key idea: two types of heuristic**
>
> A **construction heuristic** builds a solution from scratch, starting with nothing. It is often called *greedy*: each step looks good, but it does not look ahead. An **improvement heuristic**, also called **neighborhood search** or *local search*, starts with a complete solution and tries to improve it, usually by making small changes.

The usual practice is to chain them: build a tour with a construction heuristic, then polish it with an improvement heuristic.

## 10.4 Two small instances

All the worked examples of this chapter use the two instances in the table below. City $i$ is at the point $(x_i, y_i)$.

| City | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Instance A: $(x, y)$ | (2, 1) | (4, 1) | (7, 7) | (7, 6) | (12, 3) | (1, 7) | (0, 6) | (6, 0) |
| Instance B: $(x, y)$ | (12, 1) | (7, 4) | (0, 0) | (2, 7) | (12, 5) | (5, 0) | (4, 7) | (12, 3) |

For instance A the Manhattan distances $c_{ij}$ are the following symmetric table (row $i$, column $j$). Compute a few entries to be sure you read it correctly: $c_{18} = |2-6| + |1-0| = 5$, and $c_{35} = |7-12| + |7-3| = 9$.

| $c_{ij}$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 2 | 11 | 10 | 12 | 7 | 7 | 5 |
| 2 | 2 | 0 | 9 | 8 | 10 | 9 | 9 | 3 |
| 3 | 11 | 9 | 0 | 1 | 9 | 6 | 8 | 8 |
| 4 | 10 | 8 | 1 | 0 | 8 | 7 | 7 | 7 |
| 5 | 12 | 10 | 9 | 8 | 0 | 15 | 15 | 9 |
| 6 | 7 | 9 | 6 | 7 | 15 | 0 | 2 | 12 |
| 7 | 7 | 9 | 8 | 7 | 15 | 2 | 0 | 12 |
| 8 | 5 | 3 | 8 | 7 | 9 | 12 | 12 | 0 |

Because there are only $7!/2 = 2520$ tours, a computer can list all of them, and it reports that the shortest tour of instance A has length 38 and is $(1, 2, 8, 5, 4, 3, 6, 7)$. Hold on to this number: it is the yardstick for every heuristic below. For instance B the same exhaustive search gives optimal length 40, by the tour $(1, 6, 3, 4, 7, 2, 5, 8)$. (The distance table of B appears in Section 10.7 when we need it.) The exhaustive search is only possible because $n$ is tiny; in a real problem the optimum is *unknown*, and Section 10.11 shows how to cope.

## 10.5 Construction heuristics

### The real problem they solve

We want a decent tour *now*, with no search through millions of candidates. The construction idea is the one a person uses without thinking: pick a first city, then repeatedly add something sensible until every city is in.

### Nearest neighbor

The **nearest neighbor heuristic** (the lecture calls it "nearest unvisited neighbor"):

```
choose a starting city s; tour := (s)
while some city is not yet in the tour:
    let i be the last city of the tour
    let j be the unvisited city with the smallest c_ij   (break ties by smaller index)
    append j to the tour
close the tour by returning to s
```

> **Worked example 10.1: nearest neighbor on instance A, starting at city 1**
>
> From 1 the closest unvisited city is 2 (distance 2, the others are at least 5). From 2 the unvisited distances are 3: 9, 4: 8, 5: 10, 6: 9, 7: 9, 8: 3, so we go to 8. From 8 the unvisited distances are 3: 8, 4: 7, 5: 9, 6: 12, 7: 12, so we go to 4. From 4: city 3 is at distance 1, we go to 3. From 3: 5: 9, 6: 6, 7: 8, so we go to 6. From 6: 7 is at distance 2 and 5 at 15, so 7. Only 5 is left, at distance 15 from 7, and the tour closes with $c_{51} = 12$.
>
> The tour is $(1, 2, 8, 4, 3, 6, 7, 5)$ and its length is $2 + 3 + 7 + 1 + 6 + 2 + 15 + 12 = 48$.
>
> Against the optimum 38 this is $10/38 \approx 26\%$ too long. Look at what went wrong: every step was locally cheapest, but the last two arcs, $7 \to 5$ and $5 \to 1$, cost $15 + 12 = 27$, more than half the whole tour. City 5 lies alone on the right, and the greedy walk left it for last, when everything else was far from it. A step that "looks good" and "doesn't look ahead" (the lecture's words) can leave behind a mess that costs more than it saved.

The result depends on the starting city. The same procedure started at each of the eight cities of A gives lengths 48, 48, 40, 38, 38, 46, 48, 40 (in the order of the starting cities 1 to 8). The best of these, 38, happens to be optimal. The lecture's remedy for such variability, to run a method several times from different starts and keep the best, returns in Section 10.9.

### Insertion

The lecture sets the class exercise: develop a heuristic in which one city is added at a time, but the next city may be added *anywhere* in the tour, not only at the end. The natural answer is **cheapest insertion**.

First we need the price of an insertion. Suppose the current partial tour contains the consecutive cities $a \to b$ and we put a new city $k$ between them. The arc $(a, b)$ is replaced by the two arcs $(a, k)$ and $(k, b)$. The tour gets longer by

$$
\Delta_{a,k,b} = c_{ak} + c_{kb} - c_{ab}.
$$

By the triangle inequality this is never negative: it is the detour cost of passing through $k$.

```
choose two cities; tour := the closed route between them
while some city is not yet in the tour:
    over all unvisited cities k and all consecutive pairs (a, b) in the tour,
        find the pair (k, (a, b)) that minimizes c_ak + c_kb - c_ab
    insert k between a and b
```

> **Worked example 10.2: cheapest insertion on instance A, starting from cities 1 and 2**
>
> We start with the two-city round trip $1 \to 2 \to 1$, of length $2 + 2 = 4$. (We chose city 1 and its nearest neighbor, city 2.)
>
> Step 1. For a two-city tour both arcs are $(1,2)$ and $(2,1)$, and the cost of inserting $k$ is $c_{1k} + c_{k2} - c_{12}$: for $k = 3$: $11 + 9 - 2 = 18$; $k = 4$: $10 + 8 - 2 = 16$; $k = 5$: $12 + 10 - 2 = 20$; $k = 6$: $7 + 9 - 2 = 14$; $k = 7$: $7 + 9 - 2 = 14$; $k = 8$: $5 + 3 - 2 = 6$. The cheapest is city 8, with cost 6. The tour becomes $(1, 8, 2)$, of length $4 + 6 = 10$.
>
> Step 2. Tour arcs: $(1,8)$, $(8,2)$, $(2,1)$. For city 4: $10 + 7 - 5 = 12$, $7 + 8 - 3 = 12$, $8 + 10 - 2 = 16$. For city 3 the best is 14, for city 5 it is 16, for city 6 and 7 it is 14. The cheapest is city 4 at cost 12 (a tie between two positions; we take the first). Tour $(1, 4, 8, 2)$, length 22.
>
> Steps 3 to 6 add city 3 (cost 2, between 1 and 4), city 6 (cost 2, between 1 and 3), city 7 (cost 2, between 1 and 6) and finally city 5 (cost 10, between 4 and 8). The total cost is $4 + 6 + 12 + 2 + 2 + 2 + 10 = 38$.
>
> The final tour is $(1, 7, 6, 3, 4, 5, 8, 2)$, which is the optimal tour of instance A read backwards. Check by adding its arcs: $7 + 2 + 6 + 1 + 8 + 9 + 3 + 2 = 38$.

On instance A, then, insertion (38) beats nearest neighbor from city 1 (48). The lecture poses the question "which do you believe will give shorter tours?" as a poll and does not prove an answer, and rightly so: there is no theorem that insertion always wins. Experience (and the fact that insertion sees the whole current tour, not just its last city) favors insertion, but Section 10.7 shows that on instance B the result depends on the starting pair.

<!-- visual:f10-2 -->

The figure shows instance A three times: the nearest neighbor tour (48), the cheapest insertion tour (38) and, for comparison, the optimal tour (here it coincides with the insertion tour). On the nearest neighbor panel, look at the two long arcs closing the tour on the right: they are the price of the greedy walk abandoning city 5.

> **Warning: construction heuristics have no memory of their mistakes**
>
> Once a city is placed, the heuristic never revisits the decision. That is why we follow construction with improvement.

We can now state what a construction heuristic has to offer: it is fast (nearest neighbor looks at $n - 1$, $n - 2$, ... candidates, about $n^2/2$ comparisons in all) and it always produces a feasible tour. What it cannot do is repair itself. That job belongs to the next section.

## 10.6 Improvement heuristics: neighborhood search and 2-opt

### The real problem they solve

We hold a complete tour, perhaps the nearest neighbor tour of length 48, and we suspect it is not best. We cannot afford to compare it with all other tours, but we *can* afford to compare it with the tours that are *almost* the same. If one of them is shorter, move there and repeat. This is the whole idea of an improvement heuristic.

### Neighborhoods and local optima

For a tour $T$ let $N(T)$ be its **neighborhood**: a set of tours obtained from $T$ by a small, precisely specified change. The lecture's scheme (we state it in words and then as pseudo-code) is:

```
start with a tour T
repeat:
    if some tour T' in N(T) has c(T') < c(T): replace T by T'
    otherwise: stop; T is a locally optimal solution
```

A tour $T$ is **locally optimal** (for the neighborhood $N$) if no tour in $N(T)$ is cheaper. A tour that is cheapest among *all* tours is **globally optimal**. Every global optimum is locally optimal, because it has no cheaper tour at all. The reverse is false, and that single fact is what makes this chapter's second half necessary.

**Why does the procedure stop?** Every replacement strictly lowers the cost, so no tour can appear twice, and there are only finitely many tours, $(n-1)!/2$ of them. Therefore the loop ends after finitely many steps. (This bound is astronomically large; the *proof* of termination is not the same as a claim of speed. In practice the loop stops after a modest number of moves, but the course does not give a bound and neither shall we.)

### The 2-exchange neighborhood

The lecture defines two TSP tours to be **2-adjacent** if one can be obtained from the other by deleting two edges and adding two edges. A tour is **2-optimal** if it has no 2-adjacent tour of lower cost, and the **2-opt heuristic** repeatedly replaces the current tour by a cheaper 2-adjacent tour until the tour is 2-optimal. (Also called the *2-exchange* heuristic.)

Why only two edges? Deleting one edge from a tour leaves a path, and the only way to reconnect it into a tour is to put the same edge back. Deleting two edges is the smallest change that leaves any choice. The next theorem says exactly how much choice, and how to compute its effect in a few additions.

Write the tour as a cyclic list $T = (t_0, t_1, \ldots, t_{n-1})$ with arcs $(t_i, t_{i+1})$, where the index after $n - 1$ wraps to 0.

> **Theorem 10.1 (the 2-exchange move)**
>
> Let $0 \le i < j \le n - 1$ with $j \ge i + 2$, and not both $i = 0$ and $j = n - 1$. Delete the arcs $(t_i, t_{i+1})$ and $(t_j, t_{j+1})$ and add the arcs $(t_i, t_j)$ and $(t_{i+1}, t_{j+1})$. The result is again a tour, namely the tour obtained from $T$ by reversing the stretch $t_{i+1}, \ldots, t_j$. It is the only tour other than $T$ that uses all the remaining arcs. With symmetric costs, the change in cost is $\Delta = c_{t_i t_j} + c_{t_{i+1} t_{j+1}} - c_{t_i t_{i+1}} - c_{t_j t_{j+1}}$.
>
> For a tour with $n \ge 4$ cities there are exactly $n(n-3)/2$ different tours 2-adjacent to $T$.

**Proof.** Write the tour as three consecutive pieces: the stretch $P = (t_{j+1}, \ldots, t_{n-1}, t_0, \ldots, t_i)$ ending at $t_i$, the stretch $Q = (t_{i+1}, \ldots, t_j)$, and then back to $P$. Deleting the two arcs between them leaves two paths, $Q$ with ends $t_{i+1}$ and $t_j$, and $P$ with ends $t_{j+1}$ and $t_i$. The condition $j \ge i + 2$ makes $Q$ have at least two cities, and the condition excluding $(i, j) = (0, n-1)$ makes $P$ have at least two cities; otherwise the two deleted arcs would share a city, and deleting them would isolate that city rather than split the tour into two paths.

To make a tour from two paths we must join each end of $Q$ to one end of $P$, using two new arcs. There are two ways. Join $t_i$ to $t_{i+1}$ and $t_j$ to $t_{j+1}$: this puts back the deleted arcs and gives $T$. Or join $t_i$ to $t_j$ and $t_{i+1}$ to $t_{j+1}$. Then, walking from $t_{j+1}$ along $P$ to $t_i$, we cross to $t_j$ and walk $Q$ *backwards* to $t_{i+1}$, then cross to $t_{j+1}$: a single closed route through every city, that is, a tour. So exactly one other tour exists, and it is the reversal of $Q$.

All arcs inside $P$ and $Q$ are kept; with symmetric costs, traversing $Q$ backwards costs the same as forwards. Only the two deleted and the two added arcs change the total, which gives the formula for $\Delta$.

For the count, the neighbor is determined by the pair of deleted arcs, and different pairs give different tours (they differ from $T$ in different arcs). The deleted arcs must be two arcs of the cycle that share no city: if they share a city $b$, as $(a, b)$ and $(b, e)$ do, then $b$ has lost both of its arcs and needs two new ones, so both added arcs must touch $b$; the only choice is $(a, b)$ and $(b, e)$ again, which gives back $T$. There are $\binom{n}{2}$ pairs of arcs, of which $n$ pairs are adjacent (arc $k$ and arc $k+1$), leaving $\binom{n}{2} - n = n(n-3)/2$. ∎

Numerical sanity check of the count: for $n = 8$ the formula gives $8 \cdot 5 / 2 = 20$, and a computer enumeration of all 2520 tours of eight cities finds exactly 20 that differ from a given tour in exactly two arcs. For $n = 10$ both give 35.

The figure below shows the anatomy of a move. Notice that nothing is recomputed from scratch: to test a candidate move you need four table look-ups and three additions, no matter how many cities there are. Testing all $n(n-3)/2$ candidates of one neighborhood therefore takes time proportional to $n^2$.

<!-- visual:f10-3 -->

> **Warning: symmetric costs**
>
> The formula for $\Delta$ uses $c_{ij} = c_{ji}$. If costs are not symmetric (one-way streets), reversing $Q$ changes the cost of every arc inside it and the formula is no longer valid; a different neighborhood or a full recomputation is needed.

> **Worked example 10.3: 2-opt on the nearest neighbor tour of instance A**
>
> Start from $T_0 = (1, 2, 8, 4, 3, 6, 7, 5)$ with $c(T_0) = 48$ (Worked example 10.1). We scan the pairs of arcs in order and accept the first improving move.
>
> Consider deleting $(8, 4)$ and $(7, 5)$, the arcs leaving positions $i = 2$ and $j = 6$ in $T_0$ (counting from $t_0 = 1$). The new arcs are $(8, 7)$ and $(4, 5)$. Then $\Delta = c_{87} + c_{45} - c_{84} - c_{75} = 12 + 8 - 7 - 15 = -2$.
>
> The move is improving. The stretch $4, 3, 6, 7$ is reversed and the new tour is $T_1 = (1, 2, 8, 7, 6, 3, 4, 5)$ with $c(T_1) = 48 - 2 = 46$. Check by adding arcs: $2 + 3 + 12 + 2 + 6 + 1 + 8 + 12 = 46$.
>
> Scan again. Delete $(8, 7)$ and $(5, 1)$ and add $(8, 5)$ and $(7, 1)$: $\Delta = c_{85} + c_{71} - c_{87} - c_{51} = 9 + 7 - 12 - 12 = -8$.
>
> The stretch $7, 6, 3, 4, 5$ is reversed, giving $T_2 = (1, 2, 8, 5, 4, 3, 6, 7)$ with $c(T_2) = 46 - 8 = 38$. A final scan of all $8 \cdot 5 / 2 = 20$ candidate moves finds none with $\Delta < 0$, so $T_2$ is 2-optimal. It is also the optimal tour of instance A.
>
> Two moves took the tour from 48 to the optimum 38, and every candidate move tested along the way cost only four table look-ups.

The lecture illustrates 2-exchanges on a ten-node tour in just this way: successive deletions of two arcs "flip the subpath" between them, giving tours $T_1, T_2, T_3, T_4$, until no flip helps. Our example has the same anatomy on a smaller map.

### Bigger neighborhoods: 3-opt

Nothing forces the number two. The lecture defines two tours to be **3-adjacent** if one is obtained from the other by deleting three edges and adding three edges, a tour to be **3-optimal** if no 3-adjacent tour is cheaper, and the **3-opt heuristic** accordingly. Three deleted arcs leave three paths, and there are several ways to reconnect them, so a 3-adjacent neighborhood is larger: for $n = 8$ there are 96 tours that differ from a given tour in exactly three arcs, against 20 for two, and for $n = 10$ there are 260 against 35. The count keeps growing much faster than for two arcs, roughly like a cubic in $n$.

This is a trade. A bigger neighborhood contains the smaller one (a 2-exchange is a special 3-exchange that deletes one arc and puts it back) so a 3-optimal tour is also 2-optimal; the tours it can reach are better on average, but each scan of the neighborhood is slower. The lecture's chart "How good are improvement heuristics?" plots the error bound against normalized running time for 2-opt and 3-opt, and remarks that implementers had to be very clever to achieve those running times. We cannot reproduce numbers we cannot read from the transcript, so we take its qualitative message: better neighborhoods give better tours at a higher cost in time, and efficient implementations need real care.

## 10.7 Local optima are not global optima: instance B

Now instance B. Here is its table of Manhattan distances:

| $c_{ij}$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 8 | 13 | 16 | 4 | 8 | 14 | 2 |
| 2 | 8 | 0 | 11 | 8 | 6 | 6 | 6 | 6 |
| 3 | 13 | 11 | 0 | 9 | 17 | 5 | 11 | 15 |
| 4 | 16 | 8 | 9 | 0 | 12 | 10 | 2 | 14 |
| 5 | 4 | 6 | 17 | 12 | 0 | 12 | 10 | 2 |
| 6 | 8 | 6 | 5 | 10 | 12 | 0 | 8 | 10 |
| 7 | 14 | 6 | 11 | 2 | 10 | 8 | 0 | 12 |
| 8 | 2 | 6 | 15 | 14 | 2 | 10 | 12 | 0 |

> **Worked example 10.4: a tour that 2-opt cannot improve, though a better one exists**
>
> Nearest neighbor from city 1 gives $(1, 8, 5, 2, 6, 3, 4, 7)$ (at city 2 the cities 6 and 7 are tied at distance 6; we take the smaller index). Its length is $2 + 2 + 6 + 6 + 5 + 9 + 2 + 14 = 46$.
>
> Two 2-exchanges improve this tour. Scanning pairs of arcs in order and accepting the first improving one (the rule of Worked example 10.3, *first improvement*) we meet this one: delete $(5, 2)$ and $(7, 1)$, add $(5, 7)$ and $(2, 1)$, with $\Delta = 10 + 8 - 6 - 14 = -2$. (The other, deleting $(2, 6)$ and $(7, 1)$, has $\Delta = -6$ and leads straight to a tour of length 40; a *best improvement* rule, which scans all moves and takes the most negative, would have chosen it and avoided the trap. The trap is real, but it depends on the rule for choosing among improving moves as well as on the start.) The new tour is $T^\ast = (1, 8, 5, 7, 4, 3, 6, 2)$ of length $2 + 2 + 10 + 2 + 9 + 5 + 6 + 8 = 44$.
>
> Now check all 20 two-exchanges of $T^\ast$. Their values of $\Delta$, sorted, are $0, 2, 2, 4, 4, 4, 6, 6, 6, 8, 8, 10, 12, 14, 16, 20, 20, 20, 20, 24$. None is negative, so $T^\ast$ is 2-optimal. (The zero is a *plateau*: deleting $(8, 5)$ and $(2, 1)$ and adding $(8, 2)$ and $(5, 1)$ gives a different tour of the same length 44.)
>
> But the optimum of instance B is 40, by $(1, 6, 3, 4, 7, 2, 5, 8)$. So $T^\ast$ is **locally** but not **globally** optimal, and it is 10% above the optimum ($4/40$).

Does a bigger neighborhood rescue us? Yes, here. Delete three arcs of $T^\ast$: $(5, 7)$, $(6, 2)$ and $(2, 1)$. Add $(7, 2)$, $(2, 5)$ and $(1, 6)$. The result is the tour $(6, 3, 4, 7, 2, 5, 8, 1)$, which is the optimal tour. The change in cost is $(6 + 6 + 8) - (10 + 6 + 8) = -4$, from 44 to 40. This is a 3-exchange that no sequence of *improving* 2-exchanges could find, because $T^\ast$ admits no improving 2-exchange at all. Even sideways moves do not help: the only 2-exchange of $T^\ast$ with $\Delta = 0$ leads to the tour $(1, 8, 2, 6, 3, 4, 7, 5)$, also of length 44, which is 2-optimal too and whose only sideways move leads back to $T^\ast$. So any route of 2-exchanges from $T^\ast$ to the optimum must at some step make the tour longer.

> **Key idea: local search can be trapped**
>
> A local optimum is a tour that is the best in its neighborhood. The set of local optima depends on the neighborhood, and a local optimum can be much worse than the global one. A larger neighborhood that contains a smaller one has no more local optima (a tour that is best among more neighbors is also best among fewer), but it costs more per step. The two cures the lecture offers for the rest of the trap are *randomization* (try many starts) and *simulated annealing* (allow moves that make the tour worse). Both follow.

Insertion is not immune either. Cheapest insertion on instance B started with cities 1 and 8 (city 1 and its nearest neighbor) produces the optimal tour, of length 40. Started with cities 1 and 2 it produces $(1, 8, 5, 2, 4, 7, 3, 6)$ of length 44. The *starting pair* matters.

## 10.8 Facility location

### The real problem

A company wants to open $K$ warehouses in a city to serve a set of customers. Each customer will be served from the nearest warehouse. Where should the warehouses go? The lecture states it as the **facility location problem**: choose $K$ facilities so as to minimize the total distance from customers to their closest facility.

### Formulation

Let customers be $i = 1, \ldots, n$ and let $c_{ij}$ be the distance from customer $i$ to location $j$. For simplicity we allow facilities at the customer locations themselves (the lecture's data is "locations in a city"), so $j$ also ranges over $1, \ldots, n$ and $c_{ii} = 0$. The decision is a set $S$ of $K$ locations. Its cost is

$$
C(S) = \sum_{i=1}^{n} \min_{j \in S} c_{ij} .
$$

In words: every customer pays the distance to its closest chosen location. As an integer program, let $y_j = 1$ if location $j$ is used, and $x_{ij} = 1$ if customer $i$ is served from $j$:

$$
\begin{aligned}
\min \ & \sum_{i,j} c_{ij}\, x_{ij} \\
\text{s.t. } & \sum_{j} x_{ij} = 1 \ \text{ for every customer } i, \\
& x_{ij} \le y_j \ \text{ for all } i, j, \\
& \sum_j y_j = K, \qquad x_{ij},\, y_j \in \{0, 1\}.
\end{aligned}
$$

This is the assignment-plus-switch structure of the lockbox model of Chapter 6. The number of candidate answers is $\binom{n}{K}$, which is manageable for 8 customers (28 sets for $K = 2$) but becomes enormous for, say, $n = 200$ and $K = 20$, which is around $10^{27}$ sets. This problem is also hard, which is why the lecture treats it next to the TSP.

### A construction heuristic: greedy addition

Following the lecture's exercise, a construction heuristic adds one facility at a time, each time choosing the location that lowers the total cost the most.

### An improvement heuristic: swap

Take a complete solution $S$ of $K$ facilities. Its **swap neighborhood** consists of all sets obtained by closing one open facility $a \in S$ and opening one closed location $j \notin S$. This neighborhood has $K(n - K)$ members. Replace $S$ by a better neighbor, repeat until none is better.

> **Worked example 10.5: two facilities, eight customers**
>
> Customers and locations are the same eight points: 1 (2, 4), 2 (1, 2), 3 (1, 3), 4 (7, 3), 5 (10, 3), 6 (3, 0), 7 (7, 0), 8 (6, 3), with Manhattan distances.
>
> **Greedy.** The cost of opening a single facility at each location is $C(\{j\}) = 39, 39, 37, 33, 51, 41, 43, 31$ for $j = 1, \ldots, 8$. The best is location 8, with cost 31. The second facility: $C(\{8, j\})$ is $19, 17, 17, 28, 27, 23, 25$ for $j = 1, 2, 3, 4, 5, 6, 7$, so locations 2 and 3 tie at 17 and we take 2. Greedy returns $\{8, 2\}$ with cost 17: customers 1, 2, 3 and 6 are served from 2 (distances 3, 0, 1, 4) and customers 4, 5, 7, 8 from 8 (distances 1, 4, 4, 0), total $8 + 9 = 17$.
>
> **Swap.** The neighborhood of $\{2, 8\}$ has $2 \cdot 6 = 12$ members. Closing 8 and opening $j$ gives costs 33, 34, 15, 21, 31, 21 for $j = 1, 3, 4, 5, 6, 7$. Closing 2 and opening $j$ gives 19, 17, 28, 27, 23, 25 for $j = 1, 3, 4, 5, 6, 7$. The best is to close 8 and open 4, cost 15: customers 1, 2, 3, 6 are served from 2 (3, 0, 1, 4) and customers 4, 5, 7, 8 from 4 (0, 3, 3, 1), total $8 + 7 = 15$. Searching all 28 pairs confirms that the optimum is 15 (tied between $\{2, 4\}$ and $\{3, 4\}$), so this one swap reaches an optimal solution.
>
> The lesson: greedy chose location 8 because, *alone*, it is the best single site, the center of the city. Once a second facility is opened at the left, location 8 is no longer useful, and the right-hand customers are better served from location 4. The swap neighborhood can retract the early choice, which a construction heuristic never can.

<!-- visual:f10-4 -->

The figure shows the eight points. Panel 1 draws the greedy solution $\{2, 8\}$ with a line from every customer to its facility, panel 2 draws the swap solution $\{2, 4\}$. Count the line lengths: the total drops from 17 to 15. Notice that the two groups of customers in panel 2 are the left cluster (points 1, 2, 3, 6) and the right cluster (points 4, 5, 7, 8), as a person looking at the map would do.

With $K = 3$ the same procedure is run in Exercise 8. The facility location problem is on the course's list of vocabulary for Quiz 6 together with the TSP, and the quiz guide asks to be able to design a construction heuristic and an improvement heuristic for either problem. The two heuristics above are such designs.

## 10.9 Randomization and multi-start search

### The real problem

Section 10.7 showed that 2-opt ends in a local optimum that depends on where it started. The lecture's remark: 2-exchanges behave differently depending on the starting solution. That variability is a weakness, but it can be turned into a strength. If different starts give different local optima, then running the method several times and keeping the best result is a way of using the same approach multiple times and getting different answers.

### A random start, and why it is not enough

The simplest randomized heuristic: start from a random tour, run 2-opt to a local optimum. The lecture adds a warning, "random tours are terrible". We can measure how terrible on our instances, with no sampling noise, because there are only $7! = 5040$ ways to order cities 2 to 8 after city 1, and a computer can run 2-opt (first improvement, with the same scanning order as in Section 10.6) from every one of them.

| | Instance A | Instance B |
|---|---|---|
| Optimum | 38 | 40 |
| Average length of a random starting tour | 65.1 | 73.4 |
| Longest starting tour | 88 | 100 |
| Final length 38 | 3676 starts (72.9%) | none |
| Final length 40 | 1278 starts (25.4%) | 2415 starts (47.9%) |
| Final length 44 | none | 2625 starts (52.1%) |
| Final length 48 | 86 starts (1.7%) | none |

The average random tour is about 71% above the optimum for A and 84% above it for B. After 2-opt every one of the 10,080 runs has ended within 27% of the optimum of its instance (the worst final tour is 48 against 38), and 73% of the runs on A and 48% of the runs on B end exactly at the optimum.

<!-- visual:f10-5 -->

The figure shows the same data as bar charts: for each instance, how many of the 5040 starts end at each final length. Look at the right-hand cluster of instance B, a large block at 44: that is the trap of Worked example 10.4 (the tour $T^\ast$ and its plateau twin, the only two 2-optimal tours of B of length 44), which captures more than half of the starts.

### Multi-start

If one run reaches the optimum with probability $p$, and runs from independent random starts do not influence one another, the chance that at least one of $r$ runs reaches it is $1 - (1 - p)^r$. For instance B, $p = 2415/5040 \approx 0.479$, so three runs succeed with probability $1 - (0.521)^3 \approx 0.859$, and eight runs with probability above 0.99 (Exercise 11). This calculation relies on the independence assumption and on $p$ being known; in a real problem neither is known, and one simply runs as many starts as time allows and keeps the best tour found. Notice that the *quality of the answer is monotone in effort*: a best-of-$r$ never gets worse as $r$ grows.

### A better random start

The lecture's second use of randomization is to randomize the *construction*: at each iteration of nearest neighbor, visit the closest, or the second closest, or the third closest unvisited city, each with probability $1/3$. This generates a random tour that is "pretty good" and may be a better starting point than a totally random tour. The idea is a compromise: keep the sensible bias of the greedy rule, but let it vary from run to run, so that repeated runs explore different good regions rather than the same one.

<!-- visual:i10-1 -->

The interactive below lets you build a tour on instance A or B with the nearest neighbor rule (pick the starting city) or with cheapest insertion (pick the starting pair), then apply 2-exchange moves one at a time, or reverse any stretch yourself. Try instance B: starting nearest neighbor from city 1 and accepting the first improving move reproduces Worked example 10.4 and ends at 44 (choosing the best move instead reaches 40). Starting from city 2 gives 40 directly. Watch the "certified gap" readout, introduced in Section 10.11.

## 10.10 Simulated annealing

### The real problem

Local search fails because it only moves downhill. Once at the bottom of a valley, it stays there even if a much deeper valley lies next door. To reach the next valley the search would have to climb a hill, that is, *accept a worse tour for a while*. But accepting worse tours without discipline wanders aimlessly. **Simulated annealing** makes the willingness to go uphill decrease gradually.

### The physical analogy

The lecture describes it as a randomization heuristic based on neighborhood search that permits moves that make a solution worse, based on an analogy with physical annealing: to take a hot material and have it reach a low energy state, cool it slowly. In a hot glass or metal the atoms jiggle freely and can leave awkward arrangements. As the material cools, the jiggling subsides and the atoms freeze into an arrangement of low energy. Cool it too fast, and defects freeze in. Here the cost $c(x)$ of a solution plays the role of energy and a number $T$, the *temperature*, controls how freely uphill moves are accepted. (In this section, following the lecture, $T$ always means the temperature, and the current solution, a tour, is called $x$.)

The analogy fails in one respect worth stating: nothing guarantees that the tour will reach the true minimum for a cooling schedule you can afford. Annealing in a furnace has physics behind it; annealing in a computer has only a promise that slower cooling tends to give better answers.

### The algorithm

The lecture's flow chart is:

```
x := a starting solution; T := T0 (the starting temperature)
repeat:
    choose a random neighbor y of x
    if c(y) <= c(x): x := y
    else: with probability exp((c(x) - c(y)) / T), x := y   (otherwise keep x)
    T := 0.99 T       (or any smaller number)
until T is no longer large enough; then quit
```

For an uphill step of size $\Delta = c(y) - c(x) > 0$, the acceptance probability is

$$
p(\Delta, T) = e^{-\Delta / T} .
$$

Why this is a sensible formula: it lies strictly between 0 and 1 (the exponent is negative, so $0 < p < 1$); it is close to 1 when $\Delta$ is small compared with $T$, and close to 0 when $\Delta$ is large compared with $T$; and it decreases as $T$ decreases. To make a random decision with probability $p$, draw a random number $u$ uniformly between 0 and 1 and accept when $u < p$.

| Uphill step $\Delta$ | $T = 10$ | $T = 2$ | $T = 1$ |
|---|---|---|---|
| 2 | 0.8187 | 0.3679 | 0.1353 |
| 4 | 0.6703 | 0.1353 | 0.0183 |
| 10 | 0.3679 | 0.0067 | 0.00005 |

Read it column by column: at $T = 10$ small steps are usually accepted and even a step of 10 is accepted more than a third of the time, so the search is close to a random walk; at $T = 1$ a step of 4 is accepted fewer than 2 times in 100. As $T \to 0$ the algorithm accepts only $\Delta \le 0$ and becomes essentially the plain local search of Section 10.6 (with two small differences: neighbors are tried in random order, and sideways moves with $\Delta = 0$ are accepted).

### The cooling schedule

With the rule $T := 0.99\,T$, after $k$ iterations the temperature is $T_0 \cdot 0.99^k$. Cooling from $T_0 = 100$ down to below 0.01 needs $k$ iterations with $0.99^k < 10^{-4}$, that is $k > \ln(10^{-4}) / \ln(0.99) = 916.4$, so 917 iterations (after 916 the temperature is 0.01004, after 917 it is 0.00994). The factor 0.99 is one example; a slower factor means more iterations and, usually, better tours. The lecture does not prescribe $T_0$, the factor, or the stopping temperature; they have to be tuned to the problem, which is the practical difficulty of the method. Two plots in the lecture, from a wireless network design example, show a typical acceptance rate as a function of temperature and a typical graph of cost against temperature; we describe their shape qualitatively: at high temperature the acceptance rate is high and the cost fluctuates, and as the temperature falls the acceptance rate drops and the cost settles.

<!-- visual:i10-2 -->

The second interactive plots $p(\Delta, T)$ and the cooling curve for settings you choose. Drag $T_0$ and the cooling factor and watch how many iterations are spent in the "interesting" range, where uphill steps of the size you care about have acceptance probability between, say, 5% and 60%.

> **Worked example 10.6: escaping the trap of instance B**
>
> The trapped tour $T^\ast = (1, 8, 5, 7, 4, 3, 6, 2)$ of length 44 has 20 neighbors (Worked example 10.4). Exactly two of its neighbors lead to the optimum by ordinary 2-opt descent (first improvement, as in Section 10.6), and both are uphill. Deleting $(4, 3)$ and $(2, 1)$ and adding $(4, 2)$ and $(3, 1)$ gives $\Delta = 8 + 13 - 9 - 8 = +4$ and the tour $(1, 8, 5, 7, 4, 2, 6, 3)$ of length 48; plain 2-opt from there reaches 40 in three improving moves. Deleting $(3, 6)$ and $(2, 1)$ and adding $(3, 2)$ and $(6, 1)$ gives $\Delta = 11 + 8 - 5 - 8 = +6$, tour length 50, and 2-opt reaches 40 in two moves.
>
> At $T = 2$, the first move is accepted with probability $e^{-4/2} = 0.1353$ and the second with $e^{-6/2} = 0.0498$. The chance that a random neighbor is the first one is $1/20$, so in one iteration the probability of taking exactly that escape is $0.1353 / 20 = 0.0068$, about one in 150. Over a few hundred iterations at similar temperatures, such an uphill step becomes likely to happen at some point (what follows it is again random: annealing does not then run a clean descent, and it may also wander off through other uphill moves). At $T = 0.5$ the first escape has probability $e^{-8} = 0.0003$: the same search has frozen into the valley.
>
> Annealing does not *aim* for those two neighbors. It simply allows every uphill move some chance, and the cooling schedule reduces the damage that bad moves can do later.

### Other metaphors

The lecture groups simulated annealing among the **metaphor based** heuristics, together with genetic algorithms, neural networks and ant swarming: look for something that seems to work well in nature, and then try to simplify it so that it is practical and helps solve optimization problems. We only name them here; the course does not develop them.

## 10.11 How good is a heuristic? Bounds and certificates

### The real problem

Suppose the heuristic returns a tour of length 44 for a problem whose optimum you do not know. Is 44 excellent, or 50% too long? With the toy instances we have the exhaustive answers, but for a real problem we do not. A heuristic gives an **upper bound** on the optimum (the tour it found is a feasible tour, so the optimum cannot be longer). To judge it we need a **lower bound** on the optimum: a number $LB$ such that every tour has length at least $LB$. Then

$$
c(T) - OPT \le c(T) - LB, \qquad\text{so}\qquad \text{the gap } \ \frac{c(T) - LB}{LB} \ \text{bounds the relative error } \frac{c(T) - OPT}{OPT}.
$$

(For the ratios, use also $0 < LB \le OPT$: the gap has a numerator at least as large and a denominator at most as large.)

If the two bounds meet, the heuristic's tour is *proved* optimal. This is the same logic as bounding in branch and bound (Chapter 7): the best feasible solution found so far is an upper bound, a relaxation gives a lower bound. The TSP lower bounds below are "Beyond the course" material: the lecture does not discuss them, but they tie the heuristic to the exact methods of earlier chapters.

### A lower bound from a spanning tree

A **spanning tree** of the cities is a set of $n - 1$ edges that connects all cities without any cycle (Chapter 8). A **minimum spanning tree** (MST) is a spanning tree of least total cost. It is cheap to compute: start from any city and repeatedly add the cheapest edge that joins a city inside the tree to a city outside it. (This is Prim's method; we use it without proof here.)

> **Theorem 10.2 (spanning tree and 1-tree bounds)**
>
> Let the costs be symmetric and nonnegative. (a) The cost of a minimum spanning tree is a lower bound on the cost of every tour. (b) For any city $v$, let $M_v$ be the cost of a minimum spanning tree of the other $n - 1$ cities, and let $e_v$ be the sum of the two smallest costs $c_{vj}$ over $j \ne v$. Then $M_v + e_v$ is a lower bound on the cost of every tour.

**Proof.** (a) Take any tour and delete one of its arcs. What remains is a path through all $n$ cities, and a path is a spanning tree (connected, no cycle). Its cost is at most the tour's cost (we removed a nonnegative arc) and at least the MST's cost. So $\text{MST} \le c(T)$.

(b) Take any tour $T$. Two of its arcs touch city $v$ (the one entering $v$ and the one leaving), and their total cost is at least $e_v$, the sum of the two cheapest arcs at $v$. Delete $v$ and those two arcs: the rest of the tour is a path through the other $n - 1$ cities, a spanning tree of them, with cost at least $M_v$. Adding, $c(T) \ge M_v + e_v$. ∎

Part (b) holds for every choice of $v$, so we may take the best (the largest) of the $n$ bounds.

> **Worked example 10.7: certifying the heuristics on A and B**
>
> *Instance A.* The minimum spanning tree of all eight cities costs 29 (part (a): every tour costs at least 29). For $v = 5$, the other seven cities have MST $\{3\text{-}4,\ 1\text{-}2,\ 6\text{-}7,\ 2\text{-}8,\ 6\text{-}3,\ 1\text{-}6\}$ of cost $1 + 2 + 2 + 3 + 6 + 7 = 21$, and the two cheapest arcs at city 5 cost 8 (to 4) and 9 (to 3 or 8), so $e_5 = 17$. The bound is $21 + 17 = 38$. The eight bounds, for $v = 1, \ldots, 8$, are 34, 34, 36, 37, 38, 36, 36, 34. The largest is 38, and since the tour of Worked example 10.3 has length 38, **it is proved optimal without exhaustive search**. The nearest neighbor tour of length 48 is certified to be at most $(48 - 38)/38 \approx 26.3\%$ above the optimum.
>
> *Instance B.* The eight bounds are 33, 39, 38, 37, 33, 38, 37, 33. For $v = 2$: the MST of the other seven cities costs 27 (edges $1\text{-}8,\ 8\text{-}5,\ 4\text{-}7,\ 6\text{-}3$ at 2, 2, 2, 5 and two joining edges $6\text{-}1$ and $7\text{-}6$ at 8, 8), and the two cheapest arcs at city 2 cost 6 and 6, so the bound is $27 + 12 = 39$. The best lower bound is 39. The locally optimal tour of length 44 is therefore certified to be at most $(44 - 39)/39 \approx 12.8\%$ above the optimum. The true gap, 10%, is within the certificate. The bound 39 is slightly below the optimum 40, a reminder that lower bounds can be loose. But on a street grid with cities at whole-number coordinates, as here, every closed route has even length (the total movement to the right equals the total movement to the left, and likewise up and down, so the length is twice a whole number), so the bound 39 may be rounded up to 40, and the tour of length 40 is then proved optimal, too.

### A guarantee for a heuristic: the double-tree tour

Everything so far *measures* a heuristic after the fact. There are also heuristics with a guarantee made in advance. With the triangle inequality, there is a simple one.

> **Theorem 10.3 (double-tree heuristic)**
>
> Assume symmetric costs satisfying the triangle inequality. Take a minimum spanning tree, double every edge, find a closed walk that uses every doubled edge once, and shortcut it to a tour by skipping any city already visited. The resulting tour costs at most $2 \cdot \text{MST} \le 2 \cdot OPT$.

**Proof.** Doubling every edge gives a connected multigraph in which every city has even degree (twice the tree degree). By Euler's theorem (Chapter 8) it has a closed walk that uses every doubled edge exactly once, of cost $2 \cdot \text{MST}$. Follow this walk, and each time it enters a city that has already been visited, skip to the next unvisited city on the walk. By the triangle inequality, replacing a stretch of the walk by one direct arc never increases the cost (skip the repeated cities one at a time: each skip replaces two arcs $u \to w \to z$ by the single arc $u \to z$, and $c_{uz} \le c_{uw} + c_{wz}$). The result visits each city once, so it is a tour of cost at most $2 \cdot \text{MST}$. By Theorem 10.2(a), $\text{MST} \le OPT$. ∎

Numerically, for instance A, $\text{MST} = 29$, so the double-tree tour has length at most 58, which is weak next to the 48 of nearest neighbor from city 1 and the 38 of cheapest insertion. That is typical: a worst-case guarantee is a statement about the worst instance, not about the instance in front of you. Some popular heuristics have no constant-factor guarantee at all (nearest neighbor and 2-opt can be off by a factor that grows with $n$ on specially built instances), while others do (cheapest insertion, under the triangle inequality, is also never worse than twice the optimum, a result beyond this course). The two kinds of knowledge, worst-case guarantees and measured gaps, complement each other.

### Summary of the comparison

An *exact method* finds an optimal solution and proves it, but its running time is not bounded by a polynomial for NP-hard problems. A *heuristic* is fast, has no optimality guarantee in general, but gives a feasible solution at once, and, as in Worked example 10.7, a lower bound can turn it into a certified near-optimal one. In practice the two are combined: heuristics supply good tours (upper bounds) to exact methods like branch and bound, and the exact machinery supplies the bounds that say how good the heuristic's answer is.

## 10.12 Assumptions, limits, and how the course tests this

- **Hard does not mean hopeless.** NP-hardness is a worst-case statement; the 15,112-city tour in the lecture is a reminder that clever exact methods solve some enormous instances.
- **Symmetry and metric costs.** The 2-exchange formula (Theorem 10.1), the lower bounds (Theorem 10.2) and the double-tree guarantee (Theorem 10.3) assume symmetric costs; the last also needs the triangle inequality. Real road networks may violate symmetry (one-way streets).
- **Results on instances A and B illustrate; they prove nothing in general.** That insertion beat nearest neighbor on A, or that 2-opt got trapped on B, is not a theorem about all instances. The course states the comparison as a question to think about.
- **Facility location in the course.** The lecture states the problem and sets two exercises (a construction and a neighborhood-search heuristic) without giving a solution; the greedy-add, swap and drop heuristics of this chapter are our design for those exercises.
- **Quiz 6.** The study guide lists the traveling salesperson problem, the facility location problem, and the ability to design a construction heuristic and an improvement heuristic for either. The exercises below practice exactly those four skills.

## 10.13 Exercises

1. **(Concept)** How many different tours are there through 6 cities and through 12 cities, with symmetric costs? On a computer that checks $10^9$ tours per second, how long does brute force take for 12 cities? What is the smallest number of cities for which brute force takes more than one day?
2. **(Computation)** Five cities have the symmetric costs $c_{12} = 3$, $c_{13} = 9$, $c_{14} = 4$, $c_{15} = 7$, $c_{23} = 5$, $c_{24} = 8$, $c_{25} = 6$, $c_{34} = 2$, $c_{35} = 5$, $c_{45} = 6$. Run nearest neighbor from city 1, then find the optimal tour by listing all 12 tours. How far above the optimum is the nearest neighbor tour?
3. **(Computation)** Run nearest neighbor on instance A starting from city 4. Give the tour and its length, and compare with the optimum.
4. **(Computation)** In the nearest neighbor tour $T_0 = (1, 2, 8, 4, 3, 6, 7, 5)$ of instance A, compute $\Delta$ for these 2-exchanges: (a) delete $(1, 2)$ and $(3, 6)$; (b) delete $(2, 8)$ and $(7, 5)$; (c) delete $(3, 6)$ and $(5, 1)$. Which are improving? Write the new tour for each improving one.
5. **(Proof)** Show that under the triangle inequality the insertion cost $c_{ak} + c_{kb} - c_{ab}$ is never negative. Find a condition under which it is zero, and say what it means for the tour.
6. **(Proof)** Show that for $n = 4$ cities there are exactly 3 tours and that every tour is 2-adjacent to both others. Conclude that for $n = 4$ a 2-optimal tour is globally optimal.
7. **(Concept)** True or false, with a reason or counterexample. (a) Every 2-optimal tour is globally optimal. (b) A 3-optimal tour is 2-optimal. (c) The 2-opt loop always terminates. (d) If a heuristic's tour length equals a lower bound, the tour is optimal. (e) Simulated annealing at very low temperature behaves like plain local search.
8. **(Computation)** For the facility location data of Worked example 10.5 and $K = 3$, apply greedy addition and then the swap heuristic (taking the best swap at each step). Report each step and cost, and compare with the optimum.
9. **(Computation)** (a) Compute the acceptance probability of an uphill step of $\Delta = 6$ at $T = 10$, $T = 2$ and $T = 0.5$. (b) With $T_0 = 50$ and the rule $T := 0.9\,T$, how many iterations until $T < 1$?
10. **(Application)** A courier must visit six stops on a street grid and return: stop 1 at (7, 2), stop 2 at (8, 5), stop 3 at (5, 1), stop 4 at (6, 0), stop 5 at (5, 3), stop 6 at (4, 5), distances measured along streets (Manhattan). Starting at stop 1, run nearest neighbor (smaller index on ties), then 2-opt, and say whether the result is optimal. The optimum is known to be 18.
11. **(Concept)** In Section 10.9, one run of 2-opt from a random start reaches the optimum of instance B with probability $p = 2415/5040$. Assuming independent runs, how many runs are needed for a probability of at least 0.99 that at least one reaches it?
12. **(Computation)** At $T = 2$ the trapped tour of Worked example 10.4 (length 44) is perturbed by the random neighbor with $\Delta = +4$ of Worked example 10.6. Decide whether to accept if the random number is $u = 0.10$ and if it is $u = 0.30$. Then update the temperature with $T := 0.99\,T$ and recompute the acceptance probability of the same move.
13. **(Computation)** For the five-city instance of Exercise 2, compute the 1-tree bound with $v = 3$. What does it prove about the best tour of Exercise 2?
14. **(Derivation)** Compute the size of the 2-exchange neighborhood for $n = 200$ cities, and the size of the swap neighborhood for facility location with $n = 8$, $K = 3$ and with $n = 200$, $K = 20$, and compare the last with the number of $K$-subsets.
15. **(Computation)** Design of a construction heuristic by *dropping*: for the data of Worked example 10.5 and $K = 2$, start with all eight locations open and repeatedly close the location whose closing increases the cost least (smaller index on ties) until two remain. Report each step. Then improve the result with the swap heuristic.
16. **(Proof)** (Beyond the course.) Let cities be points in the plane with straight-line distance. Suppose a tour contains two arcs $(a, b)$ and $(c, e)$, traversed in this order, whose segments cross at a point $X$ interior to both segments (so $a$, $b$, $c$, $e$ are all different). Show that the 2-exchange replacing them by $(a, c)$ and $(b, e)$ does not increase the length, and decreases it strictly if the four points are not on one line. Conclude that a shortest tour does not cross itself.

### Solutions

> **Solution 10.1**
>
> The number of tours is $(n-1)!/2$. For $n = 6$: $5!/2 = 120/2 = 60$. For $n = 12$: $11!/2 = 39{,}916{,}800/2 = 19{,}958{,}400$. At $10^9$ tours per second: $19{,}958{,}400 / 10^9 \approx 0.02$ seconds.
>
> A day is $86{,}400$ seconds, i.e. $8.64 \times 10^{13}$ tours. For $n = 17$: $16!/2 = 1.05 \times 10^{13}$, below that. For $n = 18$: $17!/2 = 1.78 \times 10^{14}$, above it. So 18 cities.

> **Solution 10.2**
>
> Nearest neighbor from 1: nearest to 1 is city 2 ($c_{12} = 3$; the others are 9, 4, 7). From 2 the unvisited are 3 (5), 4 (8), 5 (6), so 3. From 3: 4 (2), 5 (5), so 4. Then 5. Tour $(1, 2, 3, 4, 5)$ of length $3 + 5 + 2 + 6 + 7 = 23$.
>
> All 12 tours (starting at city 1, one direction each):
>
> | Tour | Length | Tour | Length |
> |---|---|---|---|
> | 1 2 3 4 5 | 23 | 1 3 2 4 5 | 35 |
> | 1 2 3 5 4 | 23 | 1 3 2 5 4 | 30 |
> | 1 2 4 3 5 | 25 | 1 3 4 2 5 | 32 |
> | 1 2 4 5 3 | 31 | 1 3 5 2 4 | 32 |
> | 1 2 5 3 4 | 20 | 1 4 2 3 5 | 29 |
> | 1 2 5 4 3 | 26 | 1 4 3 2 5 | 24 |
>
> For example, $(1, 2, 5, 3, 4)$: $c_{12} + c_{25} + c_{53} + c_{34} + c_{41} = 3 + 6 + 5 + 2 + 4 = 20$. The optimum is 20, so nearest neighbor is $3/20 = 15\%$ above the optimum.

> **Solution 10.3**
>
> From 4: nearest is 3 (distance 1). From 3 the unvisited are 1 (11), 2 (9), 5 (9), 6 (6), 7 (8), 8 (8): go to 6. From 6: 7 (2) is nearest. From 7: 1 (7), 2 (9), 5 (15), 8 (12): go to 1. From 1: 2 (2). From 2: 5 (10), 8 (3): go to 8. From 8: 5 (9). Close with $c_{54} = 8$. Tour $(4, 3, 6, 7, 1, 2, 8, 5)$, length $1 + 6 + 2 + 7 + 2 + 3 + 9 + 8 = 38$, equal to the optimum.

> **Solution 10.4**
>
> The formula is $\Delta = c_{t_i t_j} + c_{t_{i+1} t_{j+1}} - c_{t_i t_{i+1}} - c_{t_j t_{j+1}}$.
>
> (a) Deleting $(1, 2)$ and $(3, 6)$, adding $(1, 3)$ and $(2, 6)$: $\Delta = 11 + 9 - 2 - 6 = 12$. Not improving.
>
> (b) Deleting $(2, 8)$ and $(7, 5)$, adding $(2, 7)$ and $(8, 5)$: $\Delta = 9 + 9 - 3 - 15 = 0$. Not improving (no change).
>
> (c) Deleting $(3, 6)$ and $(5, 1)$, adding $(3, 5)$ and $(6, 1)$: $\Delta = 9 + 7 - 6 - 12 = -2$. Improving. Reversing the stretch $6, 7, 5$ gives $(1, 2, 8, 4, 3, 5, 7, 6)$, of length $48 - 2 = 46$. Check: $2 + 3 + 7 + 1 + 9 + 15 + 2 + 7 = 46$.

> **Solution 10.5**
>
> The triangle inequality says $c_{ab} \le c_{ak} + c_{kb}$: going directly from $a$ to $b$ is never longer than going through $k$. Subtract $c_{ab}$ from both sides: $0 \le c_{ak} + c_{kb} - c_{ab}$.
>
> Equality holds when $c_{ab} = c_{ak} + c_{kb}$, i.e. when passing through $k$ is no detour at all: $k$ lies on a shortest route from $a$ to $b$ (for points on a plane with straight-line distance, on the segment from $a$ to $b$; with Manhattan distance, anywhere in the rectangle spanned by $a$ and $b$). Then inserting $k$ is free. In instance B, inserting city 8 between 1 and 2 costs $2 + 6 - 8 = 0$.

> **Solution 10.6**
>
> Fix city 1 first; the other three cities can be ordered in $3! = 6$ ways, and reversal pairs them, so $6/2 = 3$ tours: $(1,2,3,4)$, $(1,2,4,3)$, $(1,3,2,4)$. By the formula $n(n-3)/2 = 4 \cdot 1 / 2 = 2$, each tour has exactly 2 neighbors in the 2-exchange neighborhood. These neighbors are different tours (by Theorem 10.1 they differ from the tour in two arcs), and there are only 2 other tours, so the neighbors of a tour are exactly the other two tours.
>
> Now suppose $T$ is 2-optimal. No tour in its neighborhood is cheaper. But the neighborhood contains all other tours. So no tour at all is cheaper than $T$, and $T$ is globally optimal. (Example: for the tour $(1,2,3,4)$ the two moves are delete $(1,2),(3,4)$, giving $(1,3,2,4)$, and delete $(2,3),(4,1)$, giving $(1,2,4,3)$.)

> **Solution 10.7**
>
> (a) False. Worked example 10.4: a 2-optimal tour of length 44 where the optimum is 40.
>
> (b) True. A 2-exchange removes two arcs and adds two; viewed as a 3-exchange it removes a third arc and puts the same arc back. So the 3-neighborhood contains the 2-neighborhood, and a tour with no improving tour in the larger set has none in the smaller. (With the lecture's definition read strictly, "three different edges", the neighborhoods overlap less, but the standard convention counts the smaller moves.)
>
> (c) True. Each accepted move strictly lowers the cost, so no tour repeats, and the number of tours is finite.
>
> (d) True. Every tour costs at least the lower bound, so a tour reaching it cannot be beaten.
>
> (e) True. As $T \to 0$, $e^{-\Delta/T} \to 0$ for every $\Delta > 0$, so uphill moves are (almost) never taken, while moves with $\Delta \le 0$ are always accepted. The only differences from plain local search are that neighbors are tried at random and that sideways moves ($\Delta = 0$) are accepted.

> **Solution 10.8**
>
> *Greedy.* After 8 (cost 31) and 2 (cost 17), the third location: $C(\{8, 2, j\})$ is $14, 15, 14, 13, 13, 13$ for $j = 1, 3, 4, 5, 6, 7$. Three locations tie at 13; we take 5. Greedy: $\{2, 5, 8\}$, cost 13.
>
> *Swap.* Best swap at $\{2, 5, 8\}$: close 8, open 4, giving $\{2, 4, 5\}$ with cost 12. Best swap at $\{2, 4, 5\}$: close 5, open 6, giving $\{2, 4, 6\}$ with cost 11. Best swap at $\{2, 4, 6\}$: close 2, open 3, giving $\{3, 4, 6\}$ with cost 10. No swap improves $\{3, 4, 6\}$ (cost 10).
>
> The best set among all $\binom{8}{3} = 56$ has cost 10, so swapping reached the optimum from the greedy cost 13. Check $\{3, 4, 6\}$: customer 1 (2,4) to 3 (1,3): 2; 2 (1,2) to 3: 1; 3: 0; 4: 0; 5 (10,3) to 4 (7,3): 3; 6: 0; 7 (7,0) to 4: 3, to 6 (3,0): 4, so 3; 8 (6,3) to 4: 1. Sum $2 + 1 + 0 + 0 + 3 + 0 + 3 + 1 = 10$.

> **Solution 10.9**
>
> (a) $e^{-6/10} = e^{-0.6} = 0.5488$; $e^{-6/2} = e^{-3} = 0.0498$; $e^{-6/0.5} = e^{-12} = 6.1 \times 10^{-6}$.
>
> (b) We need $50 \cdot 0.9^k < 1$, i.e. $k > \ln(1/50)/\ln(0.9) = 3.912/0.1054 = 37.13$. So $k = 38$. Check: $50 \cdot 0.9^{37} = 1.014 > 1$ and $50 \cdot 0.9^{38} = 0.912 < 1$.

> **Solution 10.10**
>
> Distances: $c_{12} = 4$, $c_{13} = 3$, $c_{14} = 3$, $c_{15} = 3$, $c_{16} = 6$, $c_{23} = 7$, $c_{24} = 7$, $c_{25} = 5$, $c_{26} = 4$, $c_{34} = 2$, $c_{35} = 2$, $c_{36} = 5$, $c_{45} = 4$, $c_{46} = 7$, $c_{56} = 3$.
>
> Nearest neighbor from 1: the nearest are 3, 4, 5 (all at distance 3); we take 3. From 3: 4 (2) and 5 (2) tie, take 4. From 4: 5 (4), 2 (7), 6 (7): 5. From 5: 6 (3), 2 (5): 6. Then 2 (4), and back to 1 (4). Tour $(1, 3, 4, 5, 6, 2)$, length $3 + 2 + 4 + 3 + 4 + 4 = 20$.
>
> 2-opt: deleting $(1, 3)$ and $(4, 5)$ and adding $(1, 4)$ and $(3, 5)$ gives $\Delta = 3 + 2 - 3 - 4 = -2$, so the tour $(1, 4, 3, 5, 6, 2)$ with length $3 + 2 + 2 + 3 + 4 + 4 = 18$. This equals the known optimum 18, so it is optimal (and a final scan of the 9 candidate moves finds nothing better, as it must).

> **Solution 10.11**
>
> We need $1 - (1 - p)^r \ge 0.99$, i.e. $(1-p)^r \le 0.01$ with $1 - p = 2625/5040 = 0.5208$. Taking logarithms (which reverses the inequality because $\ln(1-p) < 0$): $r \ge \ln(0.01)/\ln(0.5208) = (-4.605)/(-0.6523) = 7.06$. So $r = 8$. Check: $(0.5208)^7 = 0.0104 > 0.01$, so 7 runs give 98.96%; $(0.5208)^8 = 0.0054$, so 8 runs give 99.46%.

> **Solution 10.12**
>
> The acceptance probability is $e^{-4/2} = e^{-2} = 0.1353$. With $u = 0.10 < 0.1353$ accept: the tour becomes $(1, 8, 5, 7, 4, 2, 6, 3)$ of length 48. With $u = 0.30 > 0.1353$ reject and stay at 44.
>
> New temperature $T = 0.99 \cdot 2 = 1.98$. The probability of the same move becomes $e^{-4/1.98} = e^{-2.0202} = 0.1327$, slightly lower than 0.1353: a little less willing to climb.

> **Solution 10.13**
>
> Remove city 3. The other cities 1, 2, 4, 5 have costs $c_{12} = 3$, $c_{14} = 4$, $c_{15} = 7$, $c_{24} = 8$, $c_{25} = 6$, $c_{45} = 6$. Add cheapest edges: 1-2 (3), 1-4 (4), then city 5 by its cheapest connection, 6 (to 2 or to 4): MST cost $3 + 4 + 6 = 13$. The two cheapest costs at city 3 are $c_{34} = 2$ and $c_{23} = c_{35} = 5$, so $e_3 = 7$. The bound is $13 + 7 = 20$. The tour $(1, 2, 5, 3, 4)$ of Exercise 2 has length 20, which equals the lower bound, so it is *proved* optimal.

> **Solution 10.14**
>
> 2-exchange neighborhood for $n = 200$: $200 \cdot 197 / 2 = 19{,}700$ tours, versus $199!/2$ tours in all.
>
> Swap neighborhood: $K(n - K)$ (close one of the $K$ open, open one of the $n - K$ closed). For $n = 8$, $K = 3$: $3 \cdot 5 = 15$. For $n = 200$, $K = 20$: $20 \cdot 180 = 3600$. The number of $K$-subsets is $\binom{200}{20} \approx 1.6 \times 10^{27}$. So a local search examines 3,600 candidates per step in a space of $10^{27}$.

> **Solution 10.15**
>
> Start with all 8 open (cost 0). Closing one location: the smallest increase is from closing 2 (customer 2 moves to location 3, distance 1; closing 3 also costs 1, tie, take 2): cost 1, open $\{1, 3, 4, 5, 6, 7, 8\}$. Next close 4 (customer 4 moves to 8, distance 1): cost 2. Next close 1 (customer 1 moves to 3, distance 2): cost 4. Next close 5 (customer 5 moves to 8 at distance 4): cost 8. Next close 6 (customer 6 moves to location 7 at distance 4): cost 12. Next close 7 (customers 6 and 7 are then served from 3 and 8, at distances 5 and 4): cost 17, leaving $\{3, 8\}$ with cost 17.
>
> Swap from $\{3, 8\}$: close 8, open 4, giving $\{3, 4\}$ with cost 15. This is optimal (Worked example 10.5). The drop heuristic, like greedy addition, ended at cost 17, and the swap step repairs it.

> **Solution 10.16**
>
> The segments $ab$ and $ce$ meet at $X$, so $|ab| = |aX| + |Xb|$ and $|ce| = |cX| + |Xe|$. By the triangle inequality, $|ac| \le |aX| + |Xc|$ and $|be| \le |bX| + |Xe|$. Adding: $|ac| + |be| \le |aX| + |Xb| + |cX| + |Xe| = |ab| + |ce|$. Hence $\Delta = |ac| + |be| - |ab| - |ce| \le 0$.
>
> Equality in $|ac| \le |aX| + |Xc|$ requires $X$ to lie on segment $ac$, which with $X$ on $ab$ forces $a$, $b$, $c$ to be collinear (when $X \ne a$) and likewise for the other inequality; so if the four points are not all on one line, at least one inequality is strict and $\Delta < 0$.
>
> Since $b$ follows $a$ and $e$ follows $c$ in the tour, Theorem 10.1 says that deleting $(a, b)$ and $(c, e)$ and adding $(a, c)$ and $(b, e)$ gives a tour. Hence a tour with a crossing can be strictly shortened (if the points are not collinear), so a shortest tour has no crossing. For Manhattan distances this argument does not apply.

## 10.14 Summary

The traveling salesman problem asks for the cheapest closed route through $n$ cities. There are $(n-1)!/2$ tours, and no polynomial time algorithm is known: the problem is NP-hard. Facility location, choosing $K$ sites to minimize the total distance from customers to their nearest site, is hard in the same way. When exact methods are too slow, heuristics trade the guarantee of optimality for speed.

- A **construction heuristic** builds a solution from scratch, greedily. Nearest neighbor extends the end of the tour; cheapest insertion adds the city and position with the least detour cost $c_{ak} + c_{kb} - c_{ab}$. For facility location, greedy addition (or dropping) builds the set.
- An **improvement heuristic** searches a neighborhood: 2-opt deletes two arcs and reconnects by reversing a stretch, with change $\Delta = c_{t_i t_j} + c_{t_{i+1} t_{j+1}} - c_{t_i t_{i+1}} - c_{t_j t_{j+1}}$ and $n(n-3)/2$ neighbors; 3-opt uses three arcs; swap moves one facility. It stops at a **local optimum**, which need not be global.
- **Randomization** (random or randomized-greedy starts, best of several runs) and **simulated annealing** (accept an uphill step $\Delta > 0$ with probability $e^{-\Delta/T}$ while cooling $T$) are the lecture's ways of escaping local optima.
- A **lower bound** (minimum spanning tree, 1-tree) turns a heuristic's answer into a certified gap, and sometimes into a proof of optimality (Beyond the course). The double-tree tour has a $2\times$ guarantee under the triangle inequality.

## Sources

- MIT OpenCourseWare 15.053 Optimization Methods in Management Science, Spring 2013 (James Orlin): https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/
- Lecture 17, "The Traveling Salesman Problem and Heuristics" (Networks 3): the definition of the TSP, NP-hardness, comparison of $100\,n^{15}$ with $n!$, construction and improvement heuristics, nearest neighbor, insertion exercise, facility location exercises, 2-exchange and 3-exchange neighborhoods, randomization, simulated annealing.
- Quiz 6 study guide: topics on the TSP, the facility location problem, and designing construction and improvement heuristics.
- Beyond the course (author-created): instances A and B, the facility location data, cheapest insertion with explicit insertion costs, the 2-exchange theorem and its proof, local-optimum analysis by exhaustive enumeration, the minimum spanning tree and 1-tree lower bounds, the double-tree guarantee, the crossing-arcs proof, and the drop heuristic. These are standard results presented with original numbers; they are not taken from the lecture.
- Referenced as given in the lecture (not reproduced): R. W. Eglese, "Simulated Annealing: A tool for Operational Research", European Journal of Operational Research 46 (1990) 271-281.
