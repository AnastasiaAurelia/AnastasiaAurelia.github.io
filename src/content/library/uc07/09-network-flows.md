## 9.1 Shipping at least cost

A company keeps the same product in three warehouses, A, B and C, which hold 30, 50 and 20 units. Three sales regions, R1, R2 and R3, need 35, 40 and 25 units. Shipping one unit from a warehouse to a region costs the number of dollars shown in the table. Every unit in stock is needed, because the total supply, $30 + 50 + 20 = 100$, equals the total demand, $35 + 40 + 25 = 100$. Which warehouse should send how much to which region?

| From / to | R1 | R2 | R3 | Supply |
|---|---|---|---|---|
| A | 4 | 6 | 9 | 30 |
| B | 5 | 3 | 7 | 50 |
| C | 8 | 5 | 4 | 20 |
| Demand | 35 | 40 | 25 | 100 |

Lecture 16 of 15.053 opens its discussion of flows with exactly this kind of table (four warehouses and three regions there), and calls it the **transportation problem**. It is a linear program you could write with the tools of Chapter 1. Let $x_{ij}$ be the number of units shipped from warehouse $i$ to region $j$. Each warehouse ships out exactly what it has, each region receives exactly what it needs, and shipments cannot be negative:

$$
\begin{aligned}
\text{minimize}\quad & 4x_{A1} + 6x_{A2} + 9x_{A3} + 5x_{B1} + 3x_{B2} + 7x_{B3} + 8x_{C1} + 5x_{C2} + 4x_{C3}\\
\text{subject to}\quad & x_{A1} + x_{A2} + x_{A3} = 30, \quad x_{B1} + x_{B2} + x_{B3} = 50, \quad x_{C1} + x_{C2} + x_{C3} = 20,\\
& x_{A1} + x_{B1} + x_{C1} = 35, \quad x_{A2} + x_{B2} + x_{C2} = 40, \quad x_{A3} + x_{B3} + x_{C3} = 25,\\
& x_{ij} \ge 0 \text{ for all nine pairs}.
\end{aligned}
$$

A sensible plan begins with the cheap cells. B to R2 costs only 3, so B sends R2 its full 40. C to R3 costs 4 and C has 20 units, so C sends them all to R3. A to R1 costs 4, so A sends its 30 units to R1. That leaves R1 short by 5 and R3 short by 5, and the only warehouse with stock left is B, which still has 10 units. B sends 5 to R1 and 5 to R3. The plan is

$$
x_{A1} = 30,\quad x_{B1} = 5,\quad x_{B2} = 40,\quad x_{B3} = 5,\quad x_{C3} = 20, \quad \text{all other } x_{ij} = 0,
$$

with cost $30\cdot 4 + 5\cdot 5 + 40\cdot 3 + 5\cdot 7 + 20\cdot 4 = 120 + 25 + 120 + 35 + 80 = 380$ dollars. Check the constraints: warehouse B ships $5 + 40 + 5 = 50$, region R1 receives $30 + 5 = 35$, region R3 receives $5 + 20 = 25$, and the other three rows hold just as directly. A linear programming solver confirms that 380 is the minimum and that this plan is the only optimal one; Section 9.5 shows how to *prove* it by hand.

Look at the numbers in the plan: 30, 5, 40, 5, 20. They are whole numbers. That is not luck. If the supplies and demands are whole numbers, the simplex method applied to *any* transportation problem returns whole-number shipments. For linear programs in general this is false: Chapter 6 showed that the optimum of an LP relaxation is usually fractional, which is why integer programming is hard. Lecture 16 calls the property that saves us here "a remarkable theorem", the **integrality theorem**, and it is the main reason why network flow problems hold a special place among all linear programs.

The transportation problem is one member of a family. In this chapter we study the family as a whole, the **minimum cost flow problem**. It allows any network, not only warehouses wired directly to regions: goods may pass through intermediate nodes, arcs may have capacities, and nodes may have supplies, demands or neither. We formulate it as a linear program (Section 9.2), learn to model real situations with it (Section 9.3), prove the integrality theorem (Section 9.4) and then meet the most important special cases: the transportation problem (Section 9.5), the assignment problem (Section 9.6), the shortest path and maximum flow problems (Section 9.7), and the matching problem with its "independent ones" theorem (Section 9.8). Section 9.9 shows two surprising uses: rounding a table of numbers consistently, and deciding whether a sports team has been mathematically eliminated.

The figure shows the transportation problem drawn as a network. Each warehouse is a node on the left labeled with its supply; each region is a node on the right labeled with its demand; each of the nine possible shipments is an arrow labeled with its unit cost. The five arrows that carry flow in the optimal plan are drawn thick, with the amount shipped. Notice that every unit travels along a single arrow; nothing passes through intermediate points. That is what makes this a *transportation* problem rather than a general flow problem.

<!-- visual:f9-1 -->

## 9.2 Networks with supplies and demands: the minimum cost flow problem

### The real problem

Lecture 16 frames the general problem with a story set in 2013. Demand for videos of MIT lectures is so high that MIT has set up three server sites, and the main demand is in two places, London and China. The data can travel along direct links from the sites, or be relayed through two intermediate satellite dishes. Each node has a supply (an MIT site) or a demand (a city) or neither (a dish). Each link has a cost per megabyte and a capacity, a limit on how much it can carry per second. The question is the cheapest way to route the required load.

Three features distinguish this from the warehouse table: some nodes are neither sources nor destinations, data may pass through several links on its way, and each link can carry only so much. The minimum cost flow problem handles all three at once.

### Intuition: water in pipes

Picture the network as a system of pipes. Water is pumped in at some junctions (the supply nodes) and drawn off at others (the demand nodes). At every other junction, what flows in must flow out, because water is neither created nor destroyed there. Each pipe has a maximum throughput, and pumping water through a pipe costs a fixed amount per liter. The minimum cost flow problem asks for the cheapest way to move all the water from where it is pumped in to where it is drawn off.

The analogy fails in two places. Real water has no "cost per liter" in a pipe and is pushed by pressure, so it chooses its own route; in our problem *we* choose how much goes through each pipe, as long as the rules are obeyed. And real pipes can be used in both directions, whereas an arc of our network carries flow only from its tail to its head. A two-way pipe is modeled as two arcs, one in each direction.

### Definition and notation

We use the notation of Chapter 8. A network $G = (N, A)$ has a set $N$ of $n$ nodes and a set $A$ of $m$ arcs; each arc is an ordered pair $(i, j)$ that leaves node $i$ (its tail) and enters node $j$ (its head). To this we add numbers:

- $x_{ij}$: the **flow** on arc $(i, j)$, the amount sent from $i$ to $j$ along this arc; these are the decision variables.
- $c_{ij}$: the **cost** of arc $(i, j)$ per unit of flow; it can be any real number, even negative.
- $u_{ij}$: the **capacity** (upper bound) of arc $(i, j)$; $u_{ij} = \infty$ means there is no limit.
- $b_i$: the **supply** of node $i$. If $b_i > 0$ the node is a **supply node** with $b_i$ units to send out; if $b_i < 0$ it is a **demand node** that must absorb $-b_i$ units; if $b_i = 0$ it is a **transshipment node**, where flow may pass through but is neither created nor used up.

Using one signed number $b_i$ for both supply and demand is the convention of the lecture. A node with "supply $-4$" is the same as a node with "demand 4"; Recitation 9 asks this as a true-or-false question, and the answer is true.

The rule at each node is **flow balance** (also called flow conservation):

$$
\underbrace{\sum_{j:\,(i,j) \in A} x_{ij}}_{\text{flow out of } i} \; - \; \underbrace{\sum_{k:\,(k,i) \in A} x_{ki}}_{\text{flow into } i} \; = \; b_i \qquad \text{for every node } i \in N .
$$

Read it in words, as the lecture puts it: the amount shipped out of a node minus the amount shipped into it is the supply of the node. For a supply node, more leaves than arrives, and the excess is exactly what the node produces. For a demand node, more arrives than leaves, and the difference $-b_i$ is what the node keeps. For a transshipment node the two are equal.

> **Definition (minimum cost flow problem)**
>
> Given a network $G = (N, A)$ with arc costs $c_{ij}$, arc capacities $u_{ij}$ and node supplies $b_i$, the **minimum cost flow problem** is the linear program (MCF) displayed below: minimize the total cost subject to flow balance at every node and the capacity bounds on every arc. A vector $x$ satisfying the constraints is a **feasible flow**; one of least cost is an **optimal flow**.

$$
\begin{aligned}
\text{(MCF)}\qquad \text{minimize}\quad & \sum_{(i,j) \in A} c_{ij}\,x_{ij}\\
\text{subject to}\quad & \sum_{j:\,(i,j)\in A} x_{ij} - \sum_{k:\,(k,i)\in A} x_{ki} = b_i \quad \text{for all } i \in N,\\
& 0 \le x_{ij} \le u_{ij} \quad \text{for all } (i, j) \in A.
\end{aligned}
$$

There is one variable per arc and one equality constraint per node, plus the bounds. Lecture 16 always assumes $\sum_i b_i = 0$: the available supply equals the required demand. We will see in a moment why this is necessary for feasibility, and in Section 9.3 why it costs nothing to assume it.

### The constraint matrix

Write the flow balance constraints as $E x = b$, where $x$ is the vector of arc flows, $b$ the vector of supplies, and $E$ the $n$ by $m$ matrix of coefficients. (Many books write $N$ for this matrix; we write $E$ to keep $N$ for the node set.) Arc $(i, j)$ appears in exactly two constraints: it is flow *out of* node $i$, with coefficient $+1$, and flow *into* node $j$, with coefficient $-1$. So the column of $E$ belonging to arc $(i, j)$ has a $+1$ in row $i$, a $-1$ in row $j$, and zeros elsewhere. $E$ is called the **node–arc incidence matrix** of the network. This one structural fact, each column holding a single $+1$ and a single $-1$, drives everything in Section 9.4.

> **Worked example 9.1: writing down a minimum cost flow problem**
>
> A network has nodes 1 to 5 with supplies $b = (6, 2, 0, -3, -5)$: nodes 1 and 2 are supply nodes with 6 and 2 units, node 3 is a transshipment node, and nodes 4 and 5 are demand nodes needing 3 and 5 units. Total supply $8$ equals total demand $8$. The seven arcs, each with (cost, capacity), are $(1,2)$: $(2, 4)$; $(1,3)$: $(4, 5)$; $(2,3)$: $(1, 3)$; $(2,4)$: $(5, 4)$; $(3,4)$: $(2, 4)$; $(3,5)$: $(6, 6)$; $(4,5)$: $(1, 5)$.
>
> Flow balance, node by node. Node 1 has arcs out to 2 and 3 and none in: $x_{12} + x_{13} = 6$. Node 2 has arcs out to 3 and 4 and one in, from 1: $x_{23} + x_{24} - x_{12} = 2$. Node 3: $x_{34} + x_{35} - x_{13} - x_{23} = 0$. Node 4: $x_{45} - x_{24} - x_{34} = -3$. Node 5 has no arcs out: $-x_{35} - x_{45} = -5$.
>
> In matrix form, with the columns in the order $x_{12}, x_{13}, x_{23}, x_{24}, x_{34}, x_{35}, x_{45}$:
>
> $E = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 & 0 & 0\\ -1 & 0 & 1 & 1 & 0 & 0 & 0\\ 0 & -1 & -1 & 0 & 1 & 1 & 0\\ 0 & 0 & 0 & -1 & -1 & 0 & 1\\ 0 & 0 & 0 & 0 & 0 & -1 & -1 \end{bmatrix}, \qquad b = \begin{bmatrix} 6\\ 2\\ 0\\ -3\\ -5\end{bmatrix}.$
>
> Every column has one $+1$ (at the tail) and one $-1$ (at the head). The objective is $2x_{12} + 4x_{13} + x_{23} + 5x_{24} + 2x_{34} + 6x_{35} + x_{45}$, with bounds $0 \le x_{12} \le 4$, $0 \le x_{13} \le 5$, $0 \le x_{23} \le 3$, $0 \le x_{24} \le 4$, $0 \le x_{34} \le 4$, $0 \le x_{35} \le 6$, $0 \le x_{45} \le 5$.
>
> The optimal flow (from a solver, and unique) is $x_{12} = 4$, $x_{13} = 2$, $x_{23} = 2$, $x_{24} = 4$, $x_{34} = 4$, $x_{35} = 0$, $x_{45} = 5$. Check every node: $4 + 2 = 6$; $2 + 4 - 4 = 2$; $4 + 0 - 2 - 2 = 0$; $5 - 4 - 4 = -3$; $-0 - 5 = -5$. Every flow lies within its bounds. The cost is $2\cdot 4 + 4\cdot 2 + 1\cdot 2 + 5\cdot 4 + 2\cdot 4 + 6\cdot 0 + 1\cdot 5 = 8 + 8 + 2 + 20 + 8 + 0 + 5 = 51$.

Why is this flow sensible? The cheapest way into node 5 is through arc $(4, 5)$, which costs 1, against 6 for $(3, 5)$; so $(4, 5)$ is filled to its capacity 5 and $(3, 5)$ is not used. Node 4 must then receive $3 + 5 = 8$ units, and its two incoming arcs $(2,4)$ and $(3,4)$ have capacity 4 each, so both are full. The rest is forced by flow balance. Four of the seven arcs are at capacity, one is empty, and only $(1,3)$ and $(2,3)$ are strictly between their bounds. Keep this pattern in mind; it reappears in Section 9.4.

The figure draws this network with its supplies, costs, capacities and optimal flows.

<!-- visual:f9-2 -->

### Three facts every minimum cost flow problem shares

Lecture 16 tests these facts with a "which of the following is false?" question; the false statement is that a minimum cost flow problem always has a feasible solution.

**Fact 1: the constraint rows add up to zero.** Add all $n$ flow balance equations. The variable $x_{ij}$ appears in exactly two of them, with $+1$ in row $i$ and $-1$ in row $j$, so it cancels. The left-hand sides add up to the zero expression, and the sum of the equations reads $0 = \sum_i b_i$.

**Fact 2: so total supply must equal total demand.** If $\sum_i b_i \neq 0$, Fact 1 shows that no $x$ at all, nonnegative or not, can satisfy all the equations. Recitation 9 makes the same point: if supply is not equal to demand, the LP with flow balance *equality* constraints is infeasible. (Section 9.3 shows how to repair an unbalanced model by adding a node.)

**Fact 3: one constraint is redundant.** If $\sum_i b_i = 0$ and a flow satisfies all equations except the one for node $k$, then it satisfies that one too: equation $k$ equals minus the sum of the others, by Fact 1. So any single flow balance constraint may be deleted without changing the feasible set. In the communication example the lecture remarks that there is a redundant constraint, and in Worked example 9.1 you can check it: the five equations add up to $0 = 6 + 2 + 0 - 3 - 5$.

**Balance is necessary, not sufficient.** Feasibility can fail even when $\sum_i b_i = 0$. If there is no directed path from a supply node to any demand node, nothing can be delivered. Capacities can also block. Here is the general test that catches both: for any set $S$ of nodes, the net supply inside $S$, $b(S) = \sum_{i \in S} b_i$, has to leave $S$ along arcs that start in $S$ and end outside it. So a feasible flow requires

$$
b(S) \;\le\; \sum_{(i,j) \in A:\; i \in S,\; j \notin S} u_{ij} \qquad \text{for every set } S \subseteq N .
$$

To see why, add the flow balance equations of the nodes in $S$. An arc with both ends in $S$ cancels, as in Fact 1. An arc leaving $S$ appears once with $+1$, an arc entering $S$ once with $-1$. So $b(S) = (\text{flow leaving } S) - (\text{flow entering } S) \le \text{flow leaving } S \le$ the capacity leaving $S$. In Worked example 9.1, the set $S = \{1, 2, 3\}$ has $b(S) = 8$, and the arcs leaving it, $(2,4)$, $(3,4)$, $(3,5)$, have total capacity $4 + 4 + 6 = 14$, so this set raises no obstacle. If the capacity of $(3, 5)$ were 0 instead of 6, the capacity leaving $S$ would be exactly 8 and the test would pass, just barely. If in addition $u_{34}$ were 3, the capacity leaving $S$ would drop to 7, which is less than $b(S) = 8$, and the problem would be infeasible even though its supplies add up to zero.

## 9.3 Modeling with flows

Formulating a flow model is a matter of answering a short list of questions. Recitation 9 walks through them for a computer manufacturer: What does one unit of flow represent? What are the nodes? What are the arcs, with their costs and capacities? What are the supplies and demands? And finally, is anything missing? We follow the same route on a version of that problem with new numbers.

> **Worked example 9.2: production and distribution through a hub**
>
> A company builds machines in two plants, North (N) and South (S). North can build at most 450 machines a year at \$500 each; South at most 350 at \$560 each. Customers in the East (E) need 400 machines and customers in the West (W) need 300. Machines travel by air and may pass through a hub (H). Shipping costs per machine are: N to H \$60, N to E \$150, N to W \$230, S to H \$70, S to E \$130, S to W \$200, H to E \$50, H to W \$90. Minimize production plus shipping cost.
>
> *Flow.* One unit of flow is one machine.
>
> *Nodes.* One node for each place: N, S, H, E, W.
>
> *Arcs.* One arc for each possible shipment, with the shipping cost as arc cost and no capacity: $(N,H)$, $(N,E)$, $(N,W)$, $(S,H)$, $(S,E)$, $(S,W)$, $(H,E)$, $(H,W)$.
>
> *Supplies and demands.* E has $b_E = -400$ and W has $b_W = -300$. H is a transshipment node, $b_H = 0$.
>
> *What is missing?* Production. Its cost depends on the plant, and its amount is limited by the plant's capacity, but it is not fixed in advance. The recitation's device is a **virtual supply node** $s$ that holds all the supply, $b_s = 700$ (the total demand), with an arc $(s, N)$ of cost 500 and capacity 450 and an arc $(s, S)$ of cost 560 and capacity 350. Flow on $(s, N)$ means "machines built in North". The plants themselves become transshipment nodes, $b_N = b_S = 0$.
>
> *The optimum.* Solving the LP gives $x_{sN} = 450$, $x_{sS} = 250$, $x_{NH} = 450$, $x_{SH} = 250$, $x_{HE} = 400$, $x_{HW} = 300$ and zero on every direct arc. The cost is
>
> $\underbrace{450\cdot 500 + 250\cdot 560}_{\text{production } = \,365{,}000} + \underbrace{450\cdot 60 + 250\cdot 70 + 400\cdot 50 + 300\cdot 90}_{\text{shipping } = \,91{,}500} = 456{,}500 .$
>
> *Why it makes sense.* Compare routes. From North, a machine reaches E for 150 directly or $60 + 50 = 110$ through the hub, and reaches W for 230 directly or $60 + 90 = 150$ through the hub. From South, E costs 130 directly or $70 + 50 = 120$ via H, and W costs 200 directly or $70 + 90 = 160$ via H. Every hub route is cheaper than the direct one. With production included, North's best routes cost $610$ (to E) and $650$ (to W), South's cost $680$ and $720$: North is cheaper by exactly 70 for either customer, so North works at full capacity, 450, and South builds the remaining $700 - 450 = 250$.

Notice that the arc flows are unique, but the question "which customer gets North's machines?" has no answer: at the hub the machines merge, and any split gives the same arc flows. The LP decides *arc flows*, not the identity of individual units.

### Capacities on nodes: split the node

Suppose the hub can handle at most 250 machines a year. That is a limit on a *node*, and the minimum cost flow problem only has capacities on *arcs*. Recitation 9 gives the standard trick: **split the node**. Replace H by two nodes, $H_1$ (the arrival side) and $H_2$ (the departure side). Every arc that used to enter H now enters $H_1$; every arc that used to leave H now leaves $H_2$; and a new arc $(H_1, H_2)$ with cost 0 and capacity 250 joins them. Every machine passing through the hub must use this arc, so its capacity is the hub's capacity.

> **Worked example 9.3: the hub with a capacity of 250**
>
> With the split hub, the solver returns $x_{sN} = 450$, $x_{sS} = 250$, $x_{N H_1} = 250$, $x_{H_1 H_2} = 250$, $x_{H_2 W} = 250$, $x_{NE} = 200$, $x_{SE} = 200$, $x_{SW} = 50$, and zero elsewhere. Production costs the same 365,000. Shipping costs $250\cdot 60 + 250\cdot 90 + 200\cdot 150 + 200\cdot 130 + 50\cdot 200 = 15{,}000 + 22{,}500 + 30{,}000 + 26{,}000 + 10{,}000 = 103{,}500$, so the total is 468,500, which is 12,000 more than before.
>
> Why does the hub serve West? Using the hub instead of the direct arc saves $150 - 110 = 40$ per machine on North to East, $230 - 150 = 80$ on North to West, $130 - 120 = 10$ on South to East and $200 - 160 = 40$ on South to West. With only 250 hub slots, they go to the largest saving, North to West. The remaining 450 machines then travel directly. North has 200 left, which should go where North is cheapest relative to South, production included. North's cost minus South's cost is $(150 + 500) - (130 + 560) = -40$ for East and $(230 + 500) - (200 + 560) = -30$ for West; the more negative number is East, so North's 200 go East, and South supplies the other 200 for East and the last 50 for West. As a check, price the plan by routes, production included: 250 machines North–hub–West at $500 + 60 + 90 = 650$, 200 North–East at $650$, 200 South–East at $560 + 130 = 690$ and 50 South–West at $560 + 200 = 760$. That is $162{,}500 + 130{,}000 + 138{,}000 + 38{,}000 = 468{,}500$, as before.

### When supply exceeds demand: a dummy node

Recitation 9 also asks what happens when the plants can make more than is needed, and the lecture shows the same situation for the transportation problem. With capacities 450 and 350 the plants can make 800 machines, but only 700 are needed. In Worked example 9.2 we sidestepped this by giving $s$ a supply of 700. If instead we want each plant to be a supply node with its full capacity, or $s$ to hold all 800, the supplies no longer add up to zero and, by Fact 2, the LP is infeasible.

The repair is a **dummy demand node** $Z$ that absorbs the excess: give it demand $b_Z = -100$ (the excess supply) and connect it with arcs of cost 0 from the nodes whose supply might go unused. In the recitation's version there is a single arc $(s, Z)$ with cost 0 and unlimited capacity. Flow into $Z$ is supply that is not used. The lecture phrases it neatly: the flow into the dummy node is the slack variable. Here, with $b_s = 800$ and the arc $(s, Z)$, the optimal flow sends 100 units from $s$ to $Z$ and everything else exactly as in Worked example 9.2, with the same cost of 456,500, because unused capacity costs nothing.

If you need a dummy node for the transportation problem, the arcs into it come from each supply node, and they may carry costs if leftover stock is not free (for example, a storage cost). That keeps the problem a transportation problem, since all arcs still go from supply nodes to demand nodes.

The figure collects the three devices of this section: the virtual source for production, the split hub, and the dummy sink.

<!-- visual:f9-4 -->

### Other standard devices

- An undirected link that can be used both ways becomes two arcs, $(i, j)$ and $(j, i)$, each with the link's cost and capacity.
- A minimum shipment on an arc is a **lower bound** $\ell_{ij} \le x_{ij}$. The bounds then read $\ell_{ij} \le x_{ij} \le u_{ij}$; everything in this chapter, including the integrality theorem, holds as long as the lower bounds are integers too (the lecture lists "upper and lower bounds on variables being integer" among the conditions).
- Time can be built in with a **time–space network**, one copy of each location for each period, with arcs from a period to the next for goods held in inventory. Lecture 16 lists time–space networks among its examples; Exercise 17 builds one for production planning.
- Infeasibility in a model is often a modeling error. Before blaming the data, check that $\sum_i b_i = 0$ and that every demand node can be reached from some supply node.

## 9.4 The integrality theorem

### Why integer answers are a surprise

In many flow models only whole numbers make sense: you cannot ship 2.5 machines or assign half a person to a task. Chapters 6 and 7 showed what such requirements usually cost. An integer program is solved by branch and bound or by cutting planes, possibly exploring a huge tree, because the LP relaxation tends to have a fractional optimum and rounding it can be infeasible or poor.

Lecture 16 reminds us how easily fractions appear. The system $x + y = 1$, $x - y = 0$ has the unique solution $(x, y) = (0.5, 0.5)$, even though every coefficient and right-hand side is an integer. In general, solving a system of linear equations requires division, and division of integers produces fractions.

For minimum cost flows this does not happen. Lecture 16 states it as "a remarkable theorem":

> **Theorem 9.1 (integrality theorem)**
>
> Consider a minimum cost flow problem in which all supplies and demands $b_i$ and all capacities $u_{ij}$ are integers (and all lower bounds $\ell_{ij}$, if there are any). Then every basic feasible solution is integer valued. Consequently, if the problem has an optimal solution, the simplex method finds an optimal solution that is integer valued.

The conclusion does not mention the costs, and that is not an oversight: the costs can be any real numbers. We first prove a lemma about the constraint matrix, and then the theorem. The lecture's own one-line reason is that "the coefficients in the LHS of the constraints in the tableau remain as 0, 1 or -1"; the lemma is what makes that reason precise.

### The key lemma: determinants of incidence matrices

> **Lemma 9.2 (determinants are 0, 1 or −1)**
>
> Let $E$ be a matrix in which every column contains at most one entry $+1$, at most one entry $-1$, and zeros elsewhere. Then every square submatrix of $E$ has determinant $0$, $1$ or $-1$.

A **square submatrix** is what remains after deleting some rows and some columns so that equally many of each remain. The node–arc incidence matrix of any network satisfies the hypothesis, with exactly one $+1$ and one $-1$ per column. The lecture states the integrality theorem in exactly this generality: it is "valid for LPs in which the coefficients in each column … have at most one 1 and at most one -1, with all other elements being 0".

**Proof.** Let $B$ be a $k$ by $k$ submatrix of $E$. Deleting rows from a column can only remove entries, so every column of $B$ still has at most one $+1$, at most one $-1$ and zeros elsewhere. We use induction on $k$.

If $k = 1$, $B$ is a single entry of $E$, which is $0$, $1$ or $-1$.

Let $k \ge 2$ and assume the statement for all square submatrices of size $k - 1$. Three cases cover every possibility.

Case (a): some column of $B$ is entirely zero. Then $\det B = 0$.

Case (b): some column of $B$ has exactly one nonzero entry, a $\pm 1$ in row $r$ say. Expand the determinant along that column (the Laplace, or cofactor, expansion). Only one term survives: $\det B = \pm 1 \cdot (\pm \det B')$, where $B'$ is $B$ with row $r$ and that column removed. $B'$ is a $(k-1)$ by $(k-1)$ submatrix of $E$, so by the induction hypothesis $\det B' \in \{0, 1, -1\}$, and therefore $\det B \in \{0, 1, -1\}$.

Case (c): every column of $B$ has exactly two nonzero entries. By the hypothesis they are one $+1$ and one $-1$. Then every column sums to zero, which means that the sum of all rows of $B$ is the zero row. The rows are linearly dependent, so $\det B = 0$.

In every case $\det B \in \{0, 1, -1\}$, which completes the induction. ∎

Matrices whose square submatrices all have determinant $0$ or $\pm 1$ are called **totally unimodular**. The name is not used in the lecture, but you will meet it in any further reading on integer programming.

A sanity check on the lecture's counterexample: the system $x + y = 1$, $x - y = 0$ has coefficient matrix $\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$. Its first column has two entries $+1$, so the lemma does not apply, and indeed its determinant is $-1 - 1 = -2$, which is exactly the denominator in $x = y = 1/2$.

### From determinants to integer solutions: Cramer's rule

Recall Cramer's rule: if $B$ is a square matrix with $\det B \neq 0$, the solution of $Bz = r$ is

$$
z_k = \frac{\det B_k}{\det B} \qquad \text{for each } k,
$$

where $B_k$ is $B$ with its $k$-th column replaced by $r$. If $B$ and $r$ have integer entries, every $\det B_k$ is an integer (a determinant is a sum of products of entries). If moreover $\det B = \pm 1$, every $z_k$ is an integer. For instance $\begin{bmatrix} 1 & 0\\ -1 & 1\end{bmatrix}z = \begin{bmatrix} 3\\ 4\end{bmatrix}$ has $\det B = 1$ and $z = (3, 7)$; replacing the matrix by the lecture's $\begin{bmatrix} 1 & 1\\ 1 & -1\end{bmatrix}$ with right side $(3, 4)$ gives $z_1 = \det\begin{bmatrix} 3 & 1\\ 4 & -1\end{bmatrix}/(-2) = (-7)/(-2) = 3.5$ and $z_2 = \det\begin{bmatrix} 1 & 3\\ 1 & 4\end{bmatrix}/(-2) = 1/(-2) = -0.5$.

### Proof of the integrality theorem

We use the definition of Chapter 2: a feasible point is a corner point, or basic feasible solution, if it is not the midpoint of two different feasible points. Write $P$ for the set of feasible flows, $Ex = b$ with $\ell \le x \le u$ (take $\ell = 0$ if there are no lower bounds).

**Proof of Theorem 9.1.** Let $x$ be a basic feasible solution. Call an arc **free** if its flow is strictly between its bounds, $\ell_{ij} < x_{ij} < u_{ij}$, and let $F$ be the set of free arcs. Every arc not in $F$ is at one of its bounds, so its flow is an integer.

*Step 1: the columns of $E$ for the free arcs are linearly independent.* Suppose not. Then there are numbers $\lambda_a$, one for each $a \in F$ and not all zero, with $\sum_{a \in F} \lambda_a E_a = 0$, where $E_a$ is the column of arc $a$. Extend $\lambda$ to all arcs by zeros. For a small enough $\varepsilon > 0$, both $x + \varepsilon\lambda$ and $x - \varepsilon\lambda$ still satisfy the bounds, because only free arcs change and each free arc has room on both sides. Both satisfy the equations, since $E(x \pm \varepsilon\lambda) = Ex \pm \varepsilon E\lambda = b \pm 0$. So they are two different feasible flows with midpoint $x$, and $x$ would not be a corner point. This contradiction proves Step 1.

*Step 2: solve for the free flows.* Let $r = |F|$. Because the $r$ columns $E_a$, $a \in F$, are independent, the $n$ by $r$ matrix $E_F$ formed by them has rank $r$, and so it has $r$ rows that form a nonsingular $r$ by $r$ matrix $B$ (row rank equals column rank). Restrict the equations $Ex = b$ to these $r$ rows and move the non-free arcs to the right:

$$
B\,x_F = b_R - \sum_{a \notin F} (E_a)_R\, x_a ,
$$

where the subscript $R$ means "only the chosen $r$ rows". The right side is an integer vector: $b$ is integer by hypothesis, the entries of $E$ are integers, and each $x_a$ with $a \notin F$ is an integer bound. $B$ is a square submatrix of $E$, so by Lemma 9.2 its determinant is $0$ or $\pm 1$, and it is not $0$ because $B$ is nonsingular. By Cramer's rule, $x_F$ is an integer vector.

So all flows are integers. Finally, the simplex method moves from one basic feasible solution to another and, when the problem has an optimal solution, stops at a basic feasible solution that is optimal (Chapter 3). That solution is integer valued. ∎

The same argument explains the lecture's remark about the tableau. Every entry of a simplex tableau column is a coordinate of $B^{-1}E_a$ for some basis matrix $B$ and some column $E_a$. By Cramer's rule each such coordinate is $\det(B \text{ with one column replaced by } E_a)/\det B$. The numerator is the determinant of a square submatrix of $E$ (possibly with its columns reordered), so it is $0$ or $\pm 1$, and so is the quotient. The tableau entries stay $0$, $1$ or $-1$ through every pivot, and the simplex method never divides by anything but $\pm 1$.

### A second view: bases are spanning trees

There is a picture behind the algebra, and it makes the theorem feel inevitable. Assume the network is connected when directions are ignored, and delete the redundant flow balance constraint of one node, called the **root** (Fact 3 of Section 9.2). The remaining $n - 1$ equations are independent, so a basis consists of $n - 1$ arcs.

> **Theorem 9.3 (bases are spanning trees)**
>
> In a connected network, with the equation of the root node deleted, the columns of a set $T$ of $n - 1$ arcs form a basis if and only if $T$, with directions ignored, is a spanning tree.

**Proof.** Suppose first that $T$ contains a cycle when directions are ignored: nodes $v_0, v_1, \ldots, v_k = v_0$, consecutive ones joined by arcs of $T$. Give the arc between $v_t$ and $v_{t+1}$ the sign $+1$ if it points from $v_t$ to $v_{t+1}$ and $-1$ otherwise. In either case, the signed column is $e_{v_t} - e_{v_{t+1}}$, where $e_v$ is the unit vector of node $v$. Adding all signed columns gives a telescoping sum, $e_{v_0} - e_{v_k} = 0$. So the columns are dependent and $T$ is not a basis. A set of $n - 1$ arcs on $n$ nodes with no cycle is a spanning tree (a standard fact about the trees of Chapter 8: each arc added without creating a cycle joins two separate components, so $n - 1$ such arcs leave exactly one component), so every basis is a spanning tree.

Conversely, let $T$ be a spanning tree. We show that the equations $E_T x_T = r$ (with the root row deleted) have exactly one solution for every right side $r$, which means that the square matrix $E_T$ is nonsingular. A tree with at least two nodes has at least two leaves (nodes of degree 1 in the tree), so it has a leaf that is not the root. That leaf's equation contains exactly one tree arc, with coefficient $\pm 1$, so it determines that arc's flow uniquely. Remove the leaf and its arc; what remains is a spanning tree of the other nodes, still containing the root. Repeat until only the root remains. Each flow is found once, uniquely. ∎

This **leaf peeling** procedure uses only additions and subtractions of the right-hand side numbers. That is the integrality theorem seen from the network: if the supplies and the bounds at which the non-tree arcs sit are integers, every tree flow is an integer.

> **Worked example 9.4: peeling the optimal flow of Worked example 9.1**
>
> In the optimum of Worked example 9.1, the free arcs are only $(1,3)$ and $(2,3)$. Extend them to a spanning tree by adding $(3,4)$ and $(4,5)$: the tree $T = \{(1,3), (2,3), (3,4), (4,5)\}$ touches all five nodes. The arcs outside the tree sit at bounds: $x_{12} = 4$ and $x_{24} = 4$ at their capacities, and $x_{35} = 0$. Choose node 3 as the root.
>
> Node 1 is a leaf (only tree arc $(1,3)$): $x_{12} + x_{13} = 6$ gives $x_{13} = 6 - 4 = 2$.
>
> Node 2 is a leaf (only tree arc $(2,3)$): $x_{23} + x_{24} - x_{12} = 2$ gives $x_{23} = 2 - 4 + 4 = 2$.
>
> Node 5 is a leaf (only tree arc $(4,5)$): $-x_{35} - x_{45} = -5$ gives $x_{45} = 5 - 0 = 5$.
>
> With nodes 1, 2 and 5 removed, node 4 is a leaf (tree arc $(3,4)$): $x_{45} - x_{24} - x_{34} = -3$ gives $x_{34} = 5 - 4 + 3 = 4$.
>
> Only the root is left, and its equation is the redundant one: $x_{34} + x_{35} - x_{13} - x_{23} = 4 + 0 - 2 - 2 = 0$, as required. Every step added or subtracted integers. This basic solution is **degenerate**: the tree arcs $(3,4)$ and $(4,5)$ both happen to sit at their capacities, so they are not strictly between their bounds.

### What the theorem needs, and what it does not

The lecture asks which hypothesis is *not* needed to guarantee integer basic feasible solutions: integer supplies and demands, integer capacities, or integer costs. The answer is the costs.

- **Costs do not matter.** The costs appear only in the objective. The set of basic feasible solutions is determined by $E$, $b$, $\ell$ and $u$ alone, so changing the costs (to $0.04$ dollars per megabyte, or to $\pi$) changes which corner is optimal but not where the corners are.
- **Integral right-hand sides are needed.** One arc $(1, 2)$ with $b_1 = 2.5$ and $b_2 = -2.5$ has the single feasible flow $x_{12} = 2.5$.
- **Integral bounds are needed.** Take arcs $(1,3)$ with cost 1 and capacity 1.5, and $(1,2)$, $(2,3)$ with cost 2 and no capacity, and let $b_1 = 3$, $b_3 = -3$. The direct arc is cheaper per unit (1 against $2 + 2 = 4$), so the optimum fills it: $x_{13} = 1.5$, $x_{12} = x_{23} = 1.5$, with cost $1.5 + 2\cdot 1.5 + 2\cdot 1.5 = 7.5$. That optimum is unique and basic, and fractional.
- **The structure is needed.** Add the single side constraint $x_{12} + x_{23} \le 5$ to Worked example 9.1. The column of $x_{12}$ now has a $+1$ in row 1, a $-1$ in row 2 and another $+1$ in the new row, so the lemma no longer applies. The new optimum costs 51.5, at the corner $x_{12} = 3.5$, $x_{13} = 2.5$, $x_{23} = 1.5$, $x_{24} = 4$, $x_{34} = 4$, $x_{35} = 0$, $x_{45} = 5$. Since integer flows with integer costs have integer total cost, no integer flow can cost 51.5; the best integer flow costs 52. Such side constraints are one way that problems leave the pure-flow world, and with it the guarantee of integrality; Chapter 10's traveling salesman problem is a network problem of that harder kind.

### Non-basic optimal flows can be fractional

The theorem speaks about *basic* feasible solutions, and the lecture stresses that non-basic flows can be fractional, even optimal ones. Here is an example in the lecture's spirit. Take three nodes with $b_1 = b_2 = b_3 = 0$ and the arcs $(1,2)$, $(2,3)$, $(3,1)$, each of capacity 1, with costs $2$, $1$ and $-3$. Flow balance forces the three flows to be equal, $x_{12} = x_{23} = x_{31} = \theta$, with $0 \le \theta \le 1$. The cost is $(2 + 1 - 3)\theta = 0$ for every $\theta$, so *every* feasible flow is optimal. The feasible set is a segment with two corner points, $\theta = 0$ and $\theta = 1$, and both are integral. The flow $\theta = 0.5$ is optimal, fractional, and not a corner: it is the midpoint of the two corners. The simplex method never returns it.

The figure shows the three optimal flows side by side.

<!-- visual:f9-3 -->

> **Warning: "the LP gives integers" means "the simplex method gives integers"**
>
> A solver based on the simplex method (or one that finishes with a basis, as most do) returns a corner and therefore an integer flow when the data are integral. An *interior point* method may return a fractional point in the middle of an optimal face, such as $\theta = 0.5$ above, when the optimum is not unique. If you need integers, use a simplex-type method or ask the solver for a basic solution.

### Moving between flows: cycles

How do two feasible flows differ? If $x$ and $x'$ are feasible, their difference $d = x' - x$ satisfies $Ed = b - b = 0$: at every node, the change in outflow equals the change in inflow. Such a $d$ is a **circulation**, and it can be built from flows around cycles. Pushing $\theta$ units around a cycle (forward along arcs that point the way you travel, backward along those that point against you) keeps every node balanced and changes the cost by $\theta$ times the **cycle cost**, the sum of the forward arc costs minus the sum of the backward ones.

In Worked example 9.1, take the cycle that goes $1 \to 2 \to 3$ along arcs $(1,2)$ and $(2,3)$ and returns to 1 backward along $(1,3)$. Its cost is $2 + 1 - 4 = -1$, so pushing flow forward around it would *save* 1 per unit. But $(1,2)$ is at its capacity 4, so the push is blocked: only $\theta \le 0$ is possible, which reverses the direction and raises the cost by 1 per unit. That is what optimality looks like.

> **Beyond the course: the negative cycle test**
>
> A feasible flow is optimal exactly when no cycle allows a positive push whose cycle cost is negative. This **negative cycle optimality condition** is proved in the reference text the lecture recommends, *Network Flows* by Ahuja, Magnanti and Orlin. We use it here only as an illustration and do not prove it.

Try it in the interactive figure: choose one of five cycles of the network of Worked example 9.1 and a push amount $\theta$. You will see that each cost-saving cycle is blocked by an arc at its bound, and that a half-unit push produces a feasible flow that is fractional, and costs more, without being a corner.

<!-- visual:i9-1 -->

### Why the theorem matters

Lecture 16 gives two reasons why the minimum cost flow problem deserves its place. First, flows are everywhere: communication, manufacturing, transportation, energy and water systems. Second, it is a unifying problem: shortest paths, maximum flows, transportation and assignment are all special cases. The integrality theorem multiplies the value of both. Whenever a problem with whole-number decisions can be written as a minimum cost flow problem with integral data, the integer program is solved by a single linear program, with no branching at all. And because of the special structure, very efficient algorithms exist; the lecture mentions a polynomial-time simplex algorithm for the problem (Orlin, 1997). The lecture's own quiz on the theorem lists as its false statement, with a wink, "It was first proved to be true by Professor Orlin."

## 9.5 The transportation problem

### Definition

Lecture 16 defines the transportation problem as a minimum cost flow problem with two properties: all arcs are directed from supply nodes to demand nodes, and arcs have costs but no upper bounds. With $m$ supply nodes having supplies $s_1, \ldots, s_m$, $n$ demand nodes having demands $d_1, \ldots, d_n$ and a cost $c_{ij}$ for each pair, the LP is

$$
\begin{aligned}
\text{minimize}\quad & \sum_{i=1}^{m}\sum_{j=1}^{n} c_{ij}x_{ij}\\
\text{subject to}\quad & \sum_{j=1}^{n} x_{ij} = s_i \quad (i = 1, \ldots, m), \qquad \sum_{i=1}^{m} x_{ij} = d_j \quad (j = 1, \ldots, n),\\
& x_{ij} \ge 0 .
\end{aligned}
$$

Here $s_i$ and $d_j$ are positive, and the problem is balanced when $\sum_i s_i = \sum_j d_j$. In the language of Section 9.2, $b_i = s_i$ for supply nodes and $b_j = -d_j$ for demand nodes. A missing route (a pair that cannot be served) is simply a missing arc, or an arc with a very large cost.

### Two ways to write the same constraints

The lecture writes the constraint matrix twice. In the form above, each column (variable $x_{ij}$) has a $+1$ in the row of supply node $i$ and a $+1$ in the row of demand node $j$. That violates the "one $+1$ and one $-1$" pattern. The lecture's "equivalent formulation" treats supply as positive and demand as negative: multiply each demand equation by $-1$ to get $-\sum_i x_{ij} = -d_j$, which is the flow balance form, and now every column has one $+1$ and one $-1$.

Multiplying rows by $-1$ does not change the solutions, and it changes the determinant of any square submatrix only by a sign. So both forms have the property of Lemma 9.2, and the integrality theorem applies: if all supplies and demands are integers, every basic feasible solution of a transportation problem is integral. Exercise 12 asks you to write this argument out.

### Size and structure of a basic solution

A balanced transportation problem has $mn$ variables and $m + n$ equations. The equations add up to a dependency (total shipped out equals total received), so one is redundant and a basis has $m + n - 1$ variables. By Theorem 9.3 those variables are the arcs of a spanning tree of the network on $m + n$ nodes. Hence:

> **Key idea: at most $m + n - 1$ shipments**
>
> A basic feasible solution of a balanced transportation problem with $m$ sources and $n$ destinations uses at most $m + n - 1$ positive shipments, and the routes it uses contain no cycle. If it uses fewer, it is degenerate.

In Section 9.1, $m = n = 3$ and the optimal plan uses exactly $3 + 3 - 1 = 5$ routes: A–R1, B–R1, B–R2, B–R3 and C–R3. In Figure f9-1 those five thick arrows join all six nodes without a cycle; warehouse B is the hub of the tree.

A practical consequence: a large transportation problem with 100 plants and 1000 customers has 100,000 possible routes, but an optimal basic plan uses at most 1099 of them.

### Proving the opening plan optimal

> **Worked example 9.5 (beyond the course): a price certificate**
>
> Suppose a broker offers to take over the shipping business. The broker charges a price $p_i$ for each unit collected at warehouse $i$ and a price $q_j$ for each unit delivered to region $j$, and promises that on every route the combined price is no more than your own cost: $p_i + q_j \le c_{ij}$. Then for *any* feasible plan $x$,
>
> $\sum_{i,j} c_{ij}x_{ij} \;\ge\; \sum_{i,j} (p_i + q_j)x_{ij} \;=\; \sum_i p_i \sum_j x_{ij} + \sum_j q_j \sum_i x_{ij} \;=\; \sum_i p_i s_i + \sum_j q_j d_j .$
>
> The inequality uses $x_{ij} \ge 0$; the last step uses the constraints. So $\sum_i p_i s_i + \sum_j q_j d_j$ is a lower bound on the cost of every plan, whatever the signs of the prices.
>
> To find good prices, require equality on the five routes the plan uses: $p_A + q_1 = 4$, $p_B + q_1 = 5$, $p_B + q_2 = 3$, $p_B + q_3 = 7$, $p_C + q_3 = 4$. Five equations in six unknowns (the redundancy again), so fix one: $q_2 = 0$. Then $p_B = 3$, $q_1 = 2$, $q_3 = 4$, $p_A = 2$, $p_C = 0$. The four unused routes satisfy the promise: $p_A + q_2 = 2 \le 6$, $p_A + q_3 = 6 \le 9$, $p_C + q_1 = 2 \le 8$, $p_C + q_2 = 0 \le 5$.
>
> The bound is $30\cdot 2 + 50\cdot 3 + 20\cdot 0 + 35\cdot 2 + 40\cdot 0 + 25\cdot 4 = 60 + 150 + 0 + 70 + 0 + 100 = 380$, the cost of the plan. No plan can cost less, so the plan is optimal.
>
> It is also the only optimal plan. On the four unused routes the promise holds strictly, with gaps $4$, $3$, $6$ and $5$; the cost of any plan equals $380$ plus the sum of (gap times shipment) over those routes, so an optimal plan ships nothing on them. The remaining five routes form a spanning tree, and by Theorem 9.3 the shipments on a tree are determined by the supplies and demands.

The prices are the dual variables of the transportation LP, and computing them on the current tree is the heart of the "transportation simplex" method used for hand calculation. Neither is part of 15.053, but the inequality above is so short that it is worth knowing: a pair of prices satisfying the promise turns a claimed optimum into a proved one.

### Unbalanced problems

If supply exceeds demand, add a dummy region with demand $\sum_i s_i - \sum_j d_j$ and cost-0 arcs from every warehouse, as in Section 9.3; the shipments to the dummy are the unsold stock. If demand exceeds supply, the balanced LP is infeasible, and you must decide what shortage means: add a dummy *warehouse* whose shipments represent unmet demand, with costs equal to the penalty per unit short. Exercise 4 works through the first case.

## 9.6 The assignment problem

### People and tasks

Lecture 16 tells the story of three MIT hackers who plan to dress the Great Dome as the robot R2D2. There are three jobs: putting the sheets on the dome, holding the ladder, and keeping lookout. Each hacker is rated for each job by a number, a *utility*, and the goal is to give each hacker one job and each job one hacker so that the total utility is as large as possible.

> **Definition (assignment problem)**
>
> The **assignment problem** is the transportation problem in which every supply and every demand equals 1. There is a set $N_1$ of persons, a set $N_2$ of tasks, and a number $c_{ij}$ for each person $i$ and task $j$ who can be paired.

The lecture adds two remarks: usually, but not always, $|N_1| = |N_2|$, and usually the numbers are utilities to be maximized rather than costs to be minimized. Maximizing $\sum c_{ij}x_{ij}$ is the same as minimizing $\sum (-c_{ij})x_{ij}$, and negative costs are allowed in a minimum cost flow problem, so nothing changes.

With $n$ persons and $n$ tasks, the LP is

$$
\begin{aligned}
\text{maximize}\quad & \sum_{i=1}^{n}\sum_{j=1}^{n} c_{ij}x_{ij}\\
\text{subject to}\quad & \sum_{j=1}^{n} x_{ij} = 1 \quad (\text{each person } i), \qquad \sum_{i=1}^{n} x_{ij} = 1 \quad (\text{each task } j), \qquad x_{ij} \ge 0 .
\end{aligned}
$$

(If person $i$ cannot do task $j$, the variable $x_{ij}$ is left out, as in the lecture's hacker example, where only seven of the nine pairs are possible.)

What does a fractional $x_{ij}$ mean? The lecture's interpretation: $x_{ij}$ is the *proportion of time* that person $i$ spends on task $j$. Each person's time adds up to 1 and each task is staffed full-time. A fractional solution is a time-sharing arrangement. But the integrality theorem says that the simplex method never returns one: all supplies and demands are 1, so every basic feasible solution has $x_{ij} \in \{0, 1\}$ (the constraints force $x_{ij} \le 1$). A 0–1 solution with exactly one 1 in each row and each column is a **permutation matrix**, which is an honest assignment of persons to tasks. The integer program "assign each person to one task" is solved by its LP relaxation.

### Why not just try all assignments?

With $n$ persons there are $n!$ assignments: $3! = 6$ for the hackers, $4! = 24$ for four people, but $10! = 3{,}628{,}800$ and $20! \approx 2.4\times 10^{18}$. Enumeration dies quickly. A greedy rule that gives out the best pairs first fails too, as the next example shows.

> **Worked example 9.6: four people, four tasks**
>
> Utilities (rows are persons P1 to P4, columns are tasks T1 to T4):
>
> $U = \begin{bmatrix} 9 & 7 & 4 & 6\\ 8 & 5 & 7 & 5\\ 9 & 4 & 6 & 8\\ 5 & 6 & 8 & 7 \end{bmatrix}.$
>
> *An impossible bound.* Each person's best task gives $9 + 8 + 9 + 8 = 34$. But P1, P2 and P3 all have their maximum in column T1, and only one of them can have it.
>
> *Greedy fails.* Give the largest entry first: P1 to T1 (9). Among the remaining rows and columns, the largest entries are P3 to T4 (8) and P4 to T3 (8), and P2 gets the leftover T2 (5): total $9 + 5 + 8 + 8 = 30$. Starting instead with the other 9, P3 to T1: now the largest remaining entry is P4 to T3 (8), then P1 to T2 (7), and P2 is left with T4 (5): total $9 + 8 + 7 + 5 = 29$. Either way greedy stays below the true optimum.
>
> *The optimum.* Solving the LP (or checking all 24 permutations) gives P1 to T2, P2 to T1, P3 to T4, P4 to T3, with utility $7 + 8 + 8 + 8 = 31$. It is the only assignment worth 31; the next best are worth 30. Measured against the row maxima (34 in total), the plan gives T1 to P2, who gets 8, the row maximum; P4 also gets the row maximum, T3 (8); P3 loses only $9 - 8 = 1$ by taking T4; and P1 loses only $9 - 7 = 2$ by taking T2. That is $34 - 1 - 2 = 31$.
>
> *A certificate (beyond the course).* As in Worked example 9.5, use prices, now with the inequality reversed because we maximize. Take person prices $p = (7, 5, 6, 6)$ and task prices $q = (3, 0, 2, 2)$. Every entry satisfies $p_i + q_j \ge U_{ij}$; for example row P1 gives $(10, 7, 9, 9) \ge (9, 7, 4, 6)$, and row P2 gives $(8, 5, 7, 7) \ge (8, 5, 7, 5)$. For any assignment, the total utility is at most $\sum_i p_i + \sum_j q_j = 24 + 7 = 31$, by the same calculation as before. The optimal assignment achieves equality on its four cells ($7 + 0$, $5 + 3$, $6 + 2$, $6 + 2$), so 31 is the maximum.

### Applications

The lecture's application is tracking. Moving targets appear as dots on a radar screen. Given two successive pictures, which dot in the second picture is which target from the first? Assign each old dot to a new dot so that the total distance moved is as small as possible; the lecture notes that this may be the most efficient way of tracking items. Other applications are the classic ones: workers to machines, drivers to deliveries, students to projects, doctors to rotations. When the numbers are not one-to-one (several identical openings for one task, or more persons than tasks), the problem becomes a transportation problem with supplies or demands other than 1, or gains a dummy node.

> **Beyond the course**
>
> Special algorithms solve the assignment problem even faster than a general LP solver; the best known is the **Hungarian method** (Kuhn, 1955), which works directly with the prices $p$ and $q$ of the certificate. 15.053 does not cover it.

## 9.7 Shortest paths and maximum flows as minimum cost flows

### The shortest path problem

Chapter 8 solved the shortest path problem with Dijkstra's algorithm. Lecture 16 shows that it is also a minimum cost flow problem. Give node $s$ a supply of 1 and node $t$ a demand of 1 (all other nodes $b_i = 0$), use the arc lengths as costs, and impose no capacities. A path from $s$ to $t$ carrying one unit is a feasible flow whose cost is the path length. By the integrality theorem the simplex method returns an integer flow; with nonnegative lengths an optimal basic flow is a single unit sent along a path, and it is a shortest one.

The model generalizes at once. Giving $s$ a supply of $n - 1$ and every other node a demand of 1 sends one unit to each node; when lengths are nonnegative, an optimal basic flow lives on a spanning tree of shortest paths, which is exactly the shortest path tree of Chapter 8. Exercise 7 checks the model on a small network.

### The maximum flow problem

> **Definition (maximum flow problem)**
>
> In a network $G = (N, A)$ with a **source** $s$, a **sink** $t$ and capacities $u_{ij}$, a **flow** assigns $0 \le x_{ij} \le u_{ij}$ to each arc so that flow out of $i$ equals flow into $i$ for every node $i \neq s, t$. Its **value** $v$ is the net flow out of $s$. The **maximum flow problem** asks for a flow of largest value.

The lecture states it as: maximize the flow out of $s$, subject to flow out of $i$ equals flow into $i$ for $i$ different from $s$ and $t$. Typical questions: how much oil can a pipeline system move per hour, how many messages per second can a communication network carry, how many vehicles per minute can leave a stadium?

To see it as a minimum cost flow problem, add a **return arc** $(t, s)$ with unlimited capacity and cost $-1$, give every other arc cost 0, and set every $b_i = 0$. Now flow balance holds at *every* node, and flow arriving at $t$ goes straight back to $s$. The cost is $-x_{ts}$, and $x_{ts}$ equals the value $v$, so minimizing the cost maximizes the flow. If the capacities are integers, the integrality theorem gives an integer maximum flow.

> **Worked example 9.7: a maximum flow**
>
> Nodes $s, a, b, c, d, t$; arcs with capacities $(s,a)$: 7, $(s,b)$: 5, $(a,b)$: 3, $(a,c)$: 4, $(a,d)$: 1, $(b,d)$: 6, $(c,d)$: 2, $(c,t)$: 5, $(d,t)$: 6.
>
> A maximum flow: $x_{sa} = 5$, $x_{sb} = 5$, $x_{ab} = 0$, $x_{ac} = 4$, $x_{ad} = 1$, $x_{bd} = 5$, $x_{cd} = 0$, $x_{ct} = 4$, $x_{dt} = 6$. Check balance: at $a$, in $5$, out $0 + 4 + 1 = 5$; at $b$, in $5 + 0 = 5$, out $5$; at $c$, in $4$, out $0 + 4 = 4$; at $d$, in $1 + 5 + 0 = 6$, out $6$. All flows are within capacity. The value is $x_{sa} + x_{sb} = 10$, and indeed $t$ receives $4 + 6 = 10$.
>
> Why can't we do better? Look at the set $S = \{s, a, b, d\}$. Every unit that reaches $t$ must at some point leave $S$, and only two arcs leave it: $(a, c)$ with capacity 4 and $(d, t)$ with capacity 6. So no flow can have value more than $4 + 6 = 10$.

The argument at the end of the example is general, and it leads to one of the most famous theorems in optimization.

### Cuts and the max-flow min-cut theorem

An **$s$–$t$ cut** is a partition of the nodes into a set $S$ containing $s$ and its complement $T = N \setminus S$ containing $t$. Its **capacity** is the total capacity of the arcs that go from $S$ to $T$:

$$
\operatorname{cap}(S) = \sum_{(i,j) \in A:\; i \in S,\; j \in T} u_{ij} .
$$

Arcs from $T$ back into $S$ do not count. Recitation 9 uses the term "$s$–$t$ cut" in one of its multiple-answer questions.

**Weak duality.** For any flow $x$ of value $v$ and any $s$–$t$ cut $S$, $v \le \operatorname{cap}(S)$. *Proof.* Add the balance equations of the nodes of $S$: the net outflow of $s$ is $v$ and that of every other node of $S$ is 0. As in Section 9.2, arcs inside $S$ cancel, so

$$
v = \sum_{i \in S,\, j \in T} x_{ij} - \sum_{i \in T,\, j \in S} x_{ij} \;\le\; \sum_{i \in S,\, j \in T} u_{ij} - 0 = \operatorname{cap}(S). \qquad ∎
$$

> **Theorem 9.4 (max-flow min-cut theorem)**
>
> If some $s$–$t$ cut has finite capacity, the maximum value of a flow equals the minimum capacity of an $s$–$t$ cut.

**Proof.** The zero flow is feasible, and by weak duality every flow value is at most the finite capacity of a cut. A feasible, bounded LP has an optimal solution, so a maximum flow $x$ exists; let $v$ be its value.

Say that we can **step** from node $i$ to node $j$ if either $(i, j)$ is an arc with $x_{ij} < u_{ij}$ (we could send more forward) or $(j, i)$ is an arc with $x_{ji} > 0$ (we could send less on it, which also moves flow from $i$ towards $j$). Let $S$ be the set of nodes that can be reached from $s$ by a sequence of steps.

Suppose $t \in S$. Then there is a sequence of steps from $s$ to $t$ that visits no node twice (delete any loop), an **augmenting path**. Let $\delta > 0$ be the smallest room along it: $u_{ij} - x_{ij}$ on forward arcs and $x_{ji}$ on backward ones. (It is finite: a path whose arcs all had unlimited capacity and no backward steps would cross every $s$–$t$ cut through an unlimited arc, contradicting the finite cut.) Increase each forward arc by $\delta$ and decrease each backward arc by $\delta$. Every capacity bound still holds. At each intermediate node of the path, the incoming step and the outgoing step change the node's balance by equal and opposite amounts, whatever their types (two forward arcs: one more in and one more out; a forward arc in and a backward arc out: one more in from the forward arc and one less in from the backward arc, and so on), so balance is kept. The net flow out of $s$ rises by $\delta$. This contradicts the maximality of $x$. Therefore $t \notin S$, and $S$ is an $s$–$t$ cut.

Every arc $(i, j)$ with $i \in S$ and $j \notin S$ has $x_{ij} = u_{ij}$, otherwise we could step to $j$. Every arc $(j, i)$ with $j \notin S$ and $i \in S$ has $x_{ji} = 0$, otherwise we could step from $i$ to $j$. Inserting these into the equation of the weak duality proof gives $v = \operatorname{cap}(S) - 0$. Since $v \le \operatorname{cap}(S')$ for every cut $S'$, the cut $S$ has minimum capacity, and its capacity equals the maximum flow value. ∎

In Worked example 9.7 the procedure finds exactly the set we used. From $s$ we can step to $a$ (arc $(s,a)$ has $5 < 7$) but not directly to $b$ ($5 = 5$). From $a$ we can step to $b$ ($0 < 3$) but not to $c$ ($4 = 4$) or $d$ by $(a,d)$ ($1 = 1$). From $b$ we can step to $d$ ($5 < 6$). From $d$ we cannot step to $t$ ($6 = 6$), nor to $c$ backwards, since $x_{cd} = 0$. So $S = \{s, a, b, d\}$ and $\operatorname{cap}(S) = 4 + 6 = 10$, the flow value. Of the 16 possible $s$–$t$ cuts, this is the only one of capacity 10.

The proof is also an algorithm: start from any flow, look for an augmenting path, push, and repeat. With integer capacities each push raises the value by at least 1, so the process stops. (This is the Ford–Fulkerson method, beyond the course.) It also proves the integrality theorem for maximum flows a second time: starting from zero, every push is an integer.

Use the interactive figure to explore cuts on the network of Worked example 9.7. Click nodes in or out of $S$ and watch the cut capacity. Every cut you find has capacity at least 10, the value of the flow shown, and exactly one reaches it.

<!-- visual:i9-2 -->

## 9.8 Matchings, independent ones and covering lines

### The matching problem

Lecture 16 then asks a question about qualifications rather than utilities. Each person is qualified for some tasks. What is the largest number of persons who can be matched to distinct tasks they are qualified for? Record the qualifications in an **adjacency matrix** $M$: $M_{ij} = 1$ if person $i$ can do task $j$, and 0 otherwise. A **matching** is a set of person–task pairs, each with $M_{ij} = 1$, in which no person and no task appears twice.

In matrix language, the lecture puts it this way: a matching of size three corresponds to three 1's of the adjacency matrix, no two of which are in the same row or column. Call 1's with this property **independent**. A **line** is a row or a column, and a set of lines **covers** the 1's if every 1 of the matrix lies in at least one of the lines.

> **Theorem 9.5 (independent ones and covering lines)**
>
> In any 0–1 matrix, the maximum number of independent 1's equals the minimum number of lines that cover all the 1's.

This is the last item of Lecture 16 on the Quiz 6 study guide. The result is known as **König's theorem** (Dénes König, 1931); the name is not used in the course.

**Proof.** *Maximum $\le$ minimum.* Take any set of independent 1's and any cover. Each of the independent 1's lies on some line of the cover, and no line contains two of them, because no two of them share a row or a column. So the cover has at least as many lines as there are independent 1's.

*Minimum $\le$ maximum.* Build a network: a source $s$; a node $r_i$ for each row and $k_j$ for each column; a sink $t$. Add arcs $(s, r_i)$ of capacity 1, arcs $(k_j, t)$ of capacity 1, and for each 1 of the matrix an arc $(r_i, k_j)$ with unlimited capacity. By the integrality theorem there is an integer maximum flow; since each row node receives at most 1 unit and each column node sends at most 1, the middle arcs carrying a unit form a set of independent 1's whose number is the flow value $v$.

By Theorem 9.4 there is a cut $S$ with $\operatorname{cap}(S) = v$. This capacity is finite (the cut $\{s\}$ already has finite capacity, the number of rows), so no unlimited arc goes from $S$ to $T$. The arcs counted in $\operatorname{cap}(S)$ are of two kinds: $(s, r_i)$ with $r_i \in T$, and $(k_j, t)$ with $k_j \in S$. Take as lines the rows $i$ with $r_i \in T$ and the columns $j$ with $k_j \in S$: there are exactly $\operatorname{cap}(S) = v$ of them. They cover every 1. Indeed, let $M_{ij} = 1$. If row $i$ is not chosen, then $r_i \in S$; the arc $(r_i, k_j)$ has unlimited capacity, so $k_j$ cannot be in $T$; hence $k_j \in S$ and column $j$ is chosen. So some cover has $v$ lines, and $v$ is the number of independent 1's in a set we found. ∎

> **Worked example 9.8: five persons, five tasks**
>
> $M = \begin{bmatrix} 1 & 1 & 0 & 0 & 0\\ 1 & 0 & 0 & 0 & 0\\ 0 & 1 & 0 & 0 & 0\\ 0 & 1 & 1 & 1 & 1\\ 0 & 0 & 1 & 0 & 1 \end{bmatrix}$
>
> (rows P1 to P5, columns T1 to T5). Four independent 1's: P2–T1, P3–T2, P4–T4, P5–T3. Check: rows 2, 3, 4, 5 and columns 1, 2, 4, 3 are all different.
>
> Four lines cover all 1's: columns T1 and T2, and rows P4 and P5. Rows P1, P2 and P3 have their 1's only in columns T1 and T2, and every other 1 lies in row P4 or P5.
>
> By the easy half of Theorem 9.5, no set of independent 1's can be larger than a cover, so the maximum is exactly 4 and the minimum cover is exactly 4. The cover also explains *why* one person must stay unmatched: P1, P2 and P3 are three people qualified only for two tasks, T1 and T2.

The figure shows the matrix with the four independent 1's circled and the four covering lines shaded, next to the corresponding bipartite network.

<!-- visual:f9-5 -->

## 9.9 Integrality at work: rounding tables and eliminating teams

The last part of Lecture 16 shows how far the integrality theorem reaches beyond shipping. Both applications below are feasibility questions: the "cost" plays no role, and what matters is that an integer answer exists whenever a fractional one does.

### Consistent rounding of a table

Statistical tables are often published rounded. Rounding each entry to the nearest integer independently can make the printed row and column totals disagree with the rounded entries. The lecture's question: can we round every entry *up or down* so that every row sum and every column sum is also rounded up or down?

> **Worked example 9.9: rounding a 3 by 3 table**
>
> $R = \begin{bmatrix} 1.4 & 2.7 & 0.6\\ 3.5 & 0.2 & 1.8\\ 0.9 & 2.6 & 2.1 \end{bmatrix}, \qquad \text{row sums } 4.7,\ 5.5,\ 5.6, \qquad \text{column sums } 5.8,\ 5.5,\ 4.5, \qquad \text{total } 15.8 .$
>
> *The flow model.* Make a source $s$, three row nodes, three column nodes and a sink $t$. Arc $(s, \text{row } i)$ carries the rounded row sum, with bounds $\lfloor r_i \rfloor \le x \le \lceil r_i \rceil$ (for row 1: between 4 and 5). Arc $(\text{row } i, \text{col } j)$ carries the rounded entry, with bounds $\lfloor R_{ij} \rfloor$ and $\lceil R_{ij} \rceil$ (for entry $(1,1)$: between 1 and 2). Arc $(\text{col } j, t)$ carries the rounded column sum, with bounds from the column sum. Finally a return arc $(t, s)$ with bounds $15 \le x \le 16$ carries the total. All supplies are 0 and all costs 0: we only want a feasible flow.
>
> *Existence.* The table itself is a feasible flow: put $R_{ij}$ on the middle arcs, the row sums on the arcs from $s$, the column sums on the arcs into $t$ and 15.8 on the return arc. Every value lies within its bounds and every node is balanced. So the feasible region is not empty, and since all bounds are finite it is bounded; a nonempty bounded polyhedron has a corner point. All bounds are integers, so by Theorem 9.1 that corner is integral. A consistent rounding exists.
>
> *One rounding.* For example
>
> $X = \begin{bmatrix} 1 & 3 & 0\\ 4 & 0 & 2\\ 1 & 2 & 2 \end{bmatrix}, \qquad \text{row sums } 4,\ 6,\ 5, \qquad \text{column sums } 6,\ 5,\ 4, \qquad \text{total } 15 .$
>
> Every entry is $R_{ij}$ rounded up or down ($1.4 \to 1$, $2.7 \to 3$, $0.6 \to 0$, $3.5 \to 4$, $0.2 \to 0$, $1.8 \to 2$, $0.9 \to 1$, $2.6 \to 2$, $2.1 \to 2$), each row sum is the original rounded ($4.7 \to 4$, $5.5 \to 6$, $5.6 \to 5$), each column sum too ($5.8 \to 6$, $5.5 \to 5$, $4.5 \to 4$), and so is the total ($15.8 \to 15$).

The lecture writes the same model in a slightly different way: it subtracts the integer parts first, so each variable lies between 0 and 1, and it uses slack variables for the rows and columns whose sums can go either way. The constraint matrix keeps the one $+1$ and one $-1$ structure, and the conclusion is the same. Notice what the theorem bought us: an existence proof for a combinatorial statement ("a consistent rounding always exists") from the trivial fact that the unrounded table is a fractional solution.

### Has a team been eliminated?

The lecture's final example is the baseball elimination problem, set in a hypothetical end of season. Five teams compete in a division: Boston (82 wins, 8 games left), New York (77, 8), Baltimore (80, 8), Toronto (79, 8) and Tampa (74, 9), and a table gives how many games each pair still has to play against each other. Has Tampa already been eliminated from finishing first?

The reasoning goes in three steps.

1. Assume Tampa wins all its remaining games. If it cannot lead the division then, it certainly cannot lead after losing some. Tampa then has $74 + 9 = 83$ wins.
2. Tampa can still finish first (or tied) exactly when the remaining games among the other four teams can be assigned winners so that no team ends with more than 83 wins. Boston may then win at most $83 - 82 = 1$ more game, New York $6$, Baltimore $3$ and Toronto $4$.
3. Build a flow network: a source, one node for each remaining pairing with an arc from the source whose capacity is the number of games between that pair, arcs of unlimited capacity from each pairing to its two teams, and an arc from each team to the sink whose capacity is the number of further wins that team is allowed. The flow on an arc is a number of games won.

Every game can be given a winner exactly when the maximum flow saturates all arcs out of the source, that is, when its value equals the total number of remaining games. The integrality theorem guarantees that the maximum flow can be taken integral, so a fractional "half a win" never sneaks in. In the lecture's table the remaining games among the four teams are Boston–New York 1, Boston–Baltimore 4, Boston–Toronto 1, New York–Toronto 3 and Baltimore–Toronto 1, a total of 10. (Baltimore's row lists only 5 of its 8 remaining games; like the lecture's network, we count only the games in the table, and Baltimore's other games can simply be lost, which is the favourable case for Tampa.) Our own computation with these numbers finds a flow of value 10, so every game can be given a winner. One valid completion: of the 4 Boston–Baltimore games, Boston wins 1 and Baltimore 3; New York wins its game against Boston; Toronto wins its games against Boston and Baltimore; of the 3 New York–Toronto games, New York wins 1 and Toronto 2. Boston, New York, Baltimore and Toronto then gain 1, 2, 3 and 4 wins, all within their limits, and nobody passes 83. So, on these numbers, Tampa is not yet eliminated. Exercise 16 gives a league where the answer is the opposite, and shows how the minimum cut explains the elimination.

## 9.10 How the course tests this material

The Quiz 6 study guide lists five topics from Lecture 16: the formulation of a minimum cost flow problem as a linear program; the integrality theorem ("also called a remarkable theorem"); the transportation problem; the assignment problem; and the statement that the maximum number of independent 1's equals the minimum number of lines containing all of them. The lecture itself says that its coverage is for broader knowledge than the quiz on networks; maximum flows, matrix rounding and baseball elimination are examples of that broader knowledge.

Recitation 9 contains the course's practice problems for this chapter. Its formulation problem is the production-and-distribution model of Section 9.3 with three parts: formulate, add a capacity on the intermediate city (split the node), and handle extra production capacity (add a dummy sink). Its true-or-false problem asks whether a supply of $-1$ is a demand of 1 (true) and whether a minimum cost flow LP with unbalanced supply and demand must be infeasible (true, by Fact 2). The lecture's in-class questions, quoted in Sections 9.2 and 9.4, test the facts that each column has one $+1$ and one $-1$, that feasibility requires balance but is not guaranteed by it, that one constraint is redundant, and that the integrality theorem needs integral supplies and capacities but not integral costs. Exercises 1, 4, 5, 11 and 12 are of these kinds.

## 9.11 Exercises

1. **(Concept)** True or false? Give a reason or a counterexample. (a) A node with supply $-4$ is the same as a node with demand 4. (b) If the supplies of a minimum cost flow problem add up to 3, the LP with flow balance equality constraints is infeasible. (c) If the supplies add up to 0, the problem has a feasible flow. (d) In a feasible minimum cost flow problem, deleting the flow balance equation of node 1 does not change the set of feasible flows. (e) If some costs are fractional, such as 0.37, the simplex method may return a fractional flow even though all supplies and capacities are integers. (f) If all data are integers, every optimal flow is integral.
2. **(Computation)** A network has nodes 1 to 4 with $b = (5, 0, 0, -5)$ and arcs, with (cost, capacity), $(1,2)$: $(1, 4)$, $(1,3)$: $(4, 3)$, $(2,3)$: $(2, 2)$, $(2,4)$: $(6, 3)$, $(3,4)$: $(1, 4)$. (a) Write the node–arc incidence matrix. (b) Check that $x = (x_{12}, x_{13}, x_{23}, x_{24}, x_{34}) = (3, 2, 1, 2, 3)$ is a feasible flow and compute its cost. (c) Find a cycle whose cost is negative and push as much flow around it as the bounds allow. (d) Prove that the resulting flow is optimal by writing every feasible flow as a combination of the three paths from 1 to 4.
3. **(Computation)** Two plants P and Q have 50 and 40 units; regions R1, R2, R3 need 20, 45 and 25. Unit costs: from P, 6, 4, 9; from Q, 5, 7, 6. (a) Write the transportation LP. (b) Use the constraints of Q to eliminate its variables and show that the cost equals $565 + x_{P1} - 3x_{P2} + 3x_{P3}$. (c) Find the optimal plan and its cost. (d) How many shipments are positive, and how does this compare with $m + n - 1$?
4. **(Computation)** In Exercise 3, suppose that Q has 60 units instead of 40. (a) Why is the LP of Exercise 3 with the new supply infeasible? (b) Add a dummy region and solve the balanced problem with the method of Exercise 3. (c) Interpret the shipments to the dummy, and explain why the cost went down.
5. **(Concept)** (a) Solve $x + y = 3$, $x - y = 0$ and explain, using Lemma 9.2, why this does not contradict the integrality theorem. (b) For each change to Worked example 9.1, say whether Theorem 9.1 still guarantees integral basic feasible solutions: (i) every cost is multiplied by 0.37; (ii) $b_1 = 6.5$ and $b_5 = -5.5$; (iii) $u_{13} = 2.5$; (iv) the constraint $x_{12} + x_{23} \le 5$ is added. (c) In case (iii), the optimal flow is still the integral flow of Worked example 9.1. Does that contradict your answer to (b)?
6. **(Computation)** (Adapted from Lecture 16.) Three volunteers do three jobs. Volunteer 1 can do jobs 1 and 2 with utilities 8 and 9; volunteer 2 can do all three jobs with utilities 5, 9 and 6; volunteer 3 can do jobs 2 and 3 with utilities 7 and 5. (a) Write the assignment LP with one variable for each of the seven possible pairs. (b) List every complete assignment and find the best. (c) Explain why the LP's optimal value cannot be larger than your answer to (b) if the LP is solved by the simplex method.
7. **(Computation)** A network has arcs with lengths $(1,2)$: 3, $(1,3)$: 1, $(3,2)$: 1, $(2,4)$: 2, $(3,4)$: 5. (a) Write the minimum cost flow LP that finds a shortest path from node 1 to node 4, and give its optimal flow and cost. (b) Now give node 1 a supply of 3 and every other node a demand of 1. Find the optimal flow and its cost, and relate it to the shortest path distances from node 1.
8. **(Computation)** In the network of Worked example 9.1, take the spanning tree $T = \{(1,3), (2,3), (3,5), (4,5)\}$ and fix the other arcs at $x_{12} = 4$, $x_{24} = 4$ and $x_{34} = 0$. (a) Compute the tree flows by leaf peeling, check that the result is feasible, and find its cost. (b) Compare with the optimum 51: which cycle explains the difference? (c) Repeat (a) with $b_1 = 6.5$ and $b_5 = -5.5$.
9. **(Computation)** A network has arcs with capacities $(s,a)$: 4, $(s,b)$: 3, $(a,b)$: 2, $(a,t)$: 2, $(b,t)$: 5. (a) List all four $s$–$t$ cuts with their capacities. (b) Find a maximum flow, and show that it is the only one. (c) Which cuts are minimum cuts?
10. **(Computation)** For the matrix $M = \begin{bmatrix} 1 & 0 & 1 & 0 & 0\\ 1 & 0 & 0 & 0 & 0\\ 0 & 1 & 0 & 1 & 1\\ 1 & 0 & 1 & 0 & 0 \end{bmatrix}$, find a largest set of independent 1's and a smallest set of lines covering all 1's, and explain why both are optimal.
11. **(Proof)** Let $E$ be the node–arc incidence matrix of a network with $n$ nodes. (a) Prove that the rows of $E$ add up to the zero row. (b) Deduce that the flow balance equations $Ex = b$ have no solution if $\sum_i b_i \neq 0$. (c) Prove that if $\sum_i b_i = 0$, any one equation of $Ex = b$ can be deleted without changing the solution set. (d) Use Theorem 9.3 to prove that if the network is connected (ignoring directions), $E$ has rank exactly $n - 1$.
12. **(Proof)** In the first form of the transportation LP (Section 9.5), every column of the constraint matrix has a $+1$ in a supply row and a $+1$ in a demand row. Prove that every square submatrix of this matrix has determinant $0$, $1$ or $-1$, and conclude that the transportation problem with integral supplies and demands has integral basic feasible solutions.
13. **(Proof)** (a) Prove that if $x$ and $x'$ are optimal flows of a minimum cost flow problem, then so is $\tfrac12(x + x')$. (b) Use (a) and Worked example 9.1, with the cost of arc $(1,3)$ changed from 4 to 3, to find a fractional optimal flow. (c) Explain why this does not contradict the integrality theorem.
14. **(Proof)** Consider the assignment LP with $n$ persons and $n$ tasks. (a) Prove that every integral feasible solution is a permutation matrix. (b) Show that the 2 by 2 matrix with every entry $\tfrac12$ is feasible but is not a basic feasible solution. (c) Show that the 3 by 3 matrix with every entry $\tfrac13$ is the average of three permutation matrices.
15. **(Application)** Round the table $R = \begin{bmatrix} 0.6 & 2.3 & 1.5\\ 1.8 & 0.4 & 2.7 \end{bmatrix}$ consistently: each entry, each row sum, each column sum and the total must be rounded up or down. (a) Write the flow network with its bounds. (b) Explain why a solution must exist. (c) Find one.
16. **(Application)** Four teams have won A 73, B 73, C 70 and D 70 games. Team D has 4 games left, all against teams of another division. Among A, B and C, the remaining games are A–B 3, A–C 1, B–C 1. (a) What is the most games D can win, and how many more wins may A, B and C have if D is to finish first or tied? (b) Build the flow network and find its maximum flow. (c) Is D eliminated? Find a minimum cut and explain the elimination in plain words.
17. **(Application)** A factory can make 40 units a month. Making a unit costs 10 in month 1, 12 in month 2 and 11 in month 3; demand is 30, 45 and 35; a unit held in stock from one month to the next costs 1. Demand must be met on time. (a) Model the problem as a minimum cost flow problem on a time–space network (with a dummy node for unused capacity). (b) Find the optimal plan and its cost. (c) Prove that it is optimal with a lower bound argument.

### Solutions

> **Solution 9.1**
>
> (a) True. Flow balance reads out minus in $= -4$, so 4 more units arrive than leave: the node keeps 4 units, which is a demand of 4.
>
> (b) True. By Fact 1 the left-hand sides of all equations add up to 0, so any solution would give $0 = \sum_i b_i = 3$.
>
> (c) False. Two nodes with $b_1 = 1$, $b_2 = -1$ and the single arc $(2, 1)$ balance, but nothing can travel from node 1 to node 2. Capacities can block too: with an arc $(1, 2)$ of capacity $0.5$ the problem is still infeasible.
>
> (d) True. If $\sum_i b_i = 0$, which holds for every feasible problem by (b), then equation 1 is minus the sum of the others (Fact 3), so a flow satisfying the others satisfies it too.
>
> (e) False. Costs play no part in the constraints, so the corners of the feasible region, and their integrality, do not depend on them. The simplex method returns a corner.
>
> (f) False. Section 9.4 gives the cycle with costs 2, 1 and $-3$: the flow $\theta = 0.5$ is optimal and fractional. Only *basic* optimal flows are guaranteed integral.

> **Solution 9.2**
>
> (a) With columns $x_{12}, x_{13}, x_{23}, x_{24}, x_{34}$:
>
> $E = \begin{bmatrix} 1 & 1 & 0 & 0 & 0\\ -1 & 0 & 1 & 1 & 0\\ 0 & -1 & -1 & 0 & 1\\ 0 & 0 & 0 & -1 & -1 \end{bmatrix}.$
>
> (b) Node 1: $3 + 2 = 5$. Node 2: $1 + 2 - 3 = 0$. Node 3: $3 - 2 - 1 = 0$. Node 4: $-2 - 3 = -5$. Bounds: $3 \le 4$, $2 \le 3$, $1 \le 2$, $2 \le 3$, $3 \le 4$. Feasible. Cost $1\cdot 3 + 4\cdot 2 + 2\cdot 1 + 6\cdot 2 + 1\cdot 3 = 3 + 8 + 2 + 12 + 3 = 28$.
>
> (c) Go $2 \to 3 \to 4$ forward along $(2,3)$ and $(3,4)$ and return backward along $(2,4)$. The cycle cost is $2 + 1 - 6 = -3$. Pushing $\theta$ changes $x_{23} = 1 + \theta \le 2$, $x_{34} = 3 + \theta \le 4$ and $x_{24} = 2 - \theta \ge 0$, so $\theta \le 1$. With $\theta = 1$: $x = (3, 2, 2, 1, 4)$, cost $28 - 3 = 25$. (The cycle $1 \to 2 \to 3$ back along $(1,3)$ also has cost $1 + 2 - 4 = -1$ and could be used first; further pushes from there also end at the optimum, which part (d) proves.)
>
> (d) The paths are $\pi_a = 1, 2, 4$ (cost 7), $\pi_b = 1, 2, 3, 4$ (cost 4) and $\pi_c = 1, 3, 4$ (cost 5). Given any feasible flow, put $f_a = x_{24}$, $f_b = x_{23}$, $f_c = x_{13}$. Balance at node 2 gives $x_{12} = x_{23} + x_{24} = f_a + f_b$, at node 3 gives $x_{34} = x_{13} + x_{23} = f_b + f_c$, and at node 1 gives $f_a + f_b + f_c = 5$. So the flow is exactly $f_a$ units on $\pi_a$, $f_b$ on $\pi_b$ and $f_c$ on $\pi_c$, and its cost is $7f_a + 4f_b + 5f_c = 7\cdot 5 - 3f_b - 2f_c = 35 - (f_b + 2(f_b + f_c))$. The capacities give $f_b = x_{23} \le 2$ and $f_b + f_c = x_{34} \le 4$, so the cost is at least $35 - (2 + 8) = 25$. The flow from (c) has $f_b = 2$, $f_c = 2$ and attains 25, so it is optimal.

> **Solution 9.3**
>
> (a) Minimize $6x_{P1} + 4x_{P2} + 9x_{P3} + 5x_{Q1} + 7x_{Q2} + 6x_{Q3}$ subject to $x_{P1} + x_{P2} + x_{P3} = 50$, $x_{Q1} + x_{Q2} + x_{Q3} = 40$, $x_{P1} + x_{Q1} = 20$, $x_{P2} + x_{Q2} = 45$, $x_{P3} + x_{Q3} = 25$, all $x \ge 0$.
>
> (b) The demand constraints give $x_{Qj} = d_j - x_{Pj}$. Substituting, the cost is $6x_{P1} + 4x_{P2} + 9x_{P3} + 5(20 - x_{P1}) + 7(45 - x_{P2}) + 6(25 - x_{P3}) = 565 + x_{P1} - 3x_{P2} + 3x_{P3}$, since $5\cdot 20 + 7\cdot 45 + 6\cdot 25 = 100 + 315 + 150 = 565$. The remaining conditions are $x_{P1} + x_{P2} + x_{P3} = 50$ and $0 \le x_{Pj} \le d_j$ (so that $x_{Qj} \ge 0$); Q's supply equation then holds automatically, because $\sum_j x_{Qj} = 90 - 50 = 40$.
>
> (c) Each unit P sends to R2 changes the cost by $-3$, to R1 by $+1$, to R3 by $+3$. P must send 50 in total, so it fills R2 first ($x_{P2} = 45$, its maximum), then R1 with the remaining 5 ($x_{P1} = 5$), and sends nothing to R3. Then $x_{Q1} = 15$, $x_{Q2} = 0$, $x_{Q3} = 25$. Cost $565 + 5 - 135 + 0 = 435$. Direct check: $5\cdot 6 + 45\cdot 4 + 15\cdot 5 + 25\cdot 6 = 30 + 180 + 75 + 150 = 435$. Any other split puts less than 45 on R2 or more than 0 on R3, each of which costs more, so the plan is the unique optimum.
>
> (d) Four shipments are positive: P–R1, P–R2, Q–R1, Q–R3. With $m = 2$ and $n = 3$, $m + n - 1 = 4$, so this basic solution is not degenerate. The four routes form a spanning tree joining the five nodes, with P and Q linked through R1.

> **Solution 9.4**
>
> (a) Total supply is $50 + 60 = 110$ and total demand 90. The LP has equality constraints, and by Fact 2 they cannot all hold when supplies and demands do not balance.
>
> (b) Add region D (dummy) with demand $110 - 90 = 20$ and cost 0 from both plants. Eliminating Q's variables as before, the cost becomes $565 + x_{P1} - 3x_{P2} + 3x_{P3} + 0\cdot x_{PD}$, with $x_{P1} + x_{P2} + x_{P3} + x_{PD} = 50$ and $0 \le x_{PD} \le 20$. P fills R2 ($-3$ per unit) with 45, then the dummy (0 per unit) with the remaining 5. So $x_{P2} = 45$, $x_{PD} = 5$, and $x_{Q1} = 20$, $x_{Q3} = 25$, $x_{QD} = 15$. Cost $565 - 135 = 430$. Check: $45\cdot 4 + 20\cdot 5 + 25\cdot 6 = 180 + 100 + 150 = 430$.
>
> (c) Shipments to the dummy are unused stock: P keeps 5 units and Q keeps 15. The cost fell by 5 because Q's extra stock now covers all of R1 at 5 per unit, so P no longer sends 5 units to R1 at 6 per unit.

> **Solution 9.5**
>
> (a) Adding the equations gives $2x = 3$, so $x = y = 1.5$. The coefficient matrix $\begin{bmatrix} 1 & 1\\ 1 & -1 \end{bmatrix}$ has two $+1$ entries in its first column, so Lemma 9.2 does not apply; its determinant is $-2$, and Cramer's rule divides by it. This LP is not a network flow problem, so there is no contradiction.
>
> (b) (i) Yes: the costs play no role in the theorem. (ii) No: the supplies are no longer integers. Indeed the new optimum costs 56, with $x_{13} = 2.5$ and $x_{35} = 0.5$. (iii) No: a capacity is not an integer. (iv) No: the extra row breaks the column structure; Section 9.4 shows the optimum becomes fractional.
>
> (c) No. "No guarantee" does not mean "fractional". With $u_{13} = 2.5$ the old optimum, with $x_{13} = 2$, is still feasible and still optimal, so it happens to be integral. The theorem gives a sufficient condition, not a necessary one.

> **Solution 9.6**
>
> (a) Variables $x_{11}, x_{12}, x_{21}, x_{22}, x_{23}, x_{32}, x_{33}$. Maximize $8x_{11} + 9x_{12} + 5x_{21} + 9x_{22} + 6x_{23} + 7x_{32} + 5x_{33}$ subject to $x_{11} + x_{12} = 1$, $x_{21} + x_{22} + x_{23} = 1$, $x_{32} + x_{33} = 1$ (volunteers), $x_{11} + x_{21} = 1$, $x_{12} + x_{22} + x_{32} = 1$, $x_{23} + x_{33} = 1$ (jobs), and $x \ge 0$.
>
> (b) Volunteer 1 does job 1 or 2, volunteer 3 does job 2 or 3. If volunteer 1 does job 1, volunteers 2 and 3 share jobs 2 and 3 in one of two ways: (2 on job 2, 3 on job 3) gives $8 + 9 + 5 = 22$, and (2 on job 3, 3 on job 2) gives $8 + 6 + 7 = 21$. If volunteer 1 does job 2, volunteer 3 must do job 3 and volunteer 2 job 1: $9 + 5 + 5 = 19$. The best is 22: volunteer 1 on job 1, 2 on job 2, 3 on job 3.
>
> (c) All supplies and demands are 1, so by the integrality theorem the simplex method returns a 0–1 basic optimal solution, which is one of the three assignments of (b). Its value is therefore at most 22, and since the LP is a relaxation it is at least 22. (Every feasible LP point is a mixture of the three assignments, so no time-sharing arrangement beats 22 either.)

> **Solution 9.7**
>
> (a) Minimize $3x_{12} + x_{13} + x_{32} + 2x_{24} + 5x_{34}$ subject to $x_{12} + x_{13} = 1$, $x_{24} - x_{12} - x_{32} = 0$, $x_{32} + x_{34} - x_{13} = 0$, $-x_{24} - x_{34} = -1$, $x \ge 0$. The paths from 1 to 4 are 1, 2, 4 (length 5), 1, 3, 4 (length 6) and 1, 3, 2, 4 (length $1 + 1 + 2 = 4$). The optimal flow sends one unit along the shortest: $x_{13} = x_{32} = x_{24} = 1$, cost 4.
>
> (b) Now $b = (3, -1, -1, -1)$. The shortest distances from node 1 are $d(2) = 2$ (via 3), $d(3) = 1$, $d(4) = 4$. Sending each unit along its shortest path gives $x_{13} = 3$ (all three units start this way), $x_{32} = 2$ (the units for nodes 2 and 4), $x_{24} = 1$, cost $3\cdot 1 + 2\cdot 1 + 1\cdot 2 = 7 = d(2) + d(3) + d(4)$. No flow can be cheaper, because each unit delivered to node $k$ travels along some path from 1 to $k$, of length at least $d(k)$. The arcs used, $(1,3)$, $(3,2)$, $(2,4)$, form the shortest path tree.

> **Solution 9.8**
>
> (a) Node 1 is a leaf with tree arc $(1,3)$: $x_{13} = 6 - x_{12} = 2$. Node 2 is a leaf with tree arc $(2,3)$: $x_{23} = 2 + x_{12} - x_{24} = 2 + 4 - 4 = 2$. Node 4 is a leaf with tree arc $(4,5)$: from $x_{45} - x_{24} - x_{34} = -3$, $x_{45} = -3 + 4 + 0 = 1$. Then node 5 is a leaf with tree arc $(3,5)$: from $-x_{35} - x_{45} = -5$, $x_{35} = 4$. Node 3 checks: $x_{34} + x_{35} - x_{13} - x_{23} = 0 + 4 - 2 - 2 = 0$. All flows are within bounds ($2 \le 5$, $2 \le 3$, $4 \le 6$, $1 \le 5$), so this is a basic feasible solution. Cost $2\cdot 4 + 4\cdot 2 + 1\cdot 2 + 5\cdot 4 + 2\cdot 0 + 6\cdot 4 + 1\cdot 1 = 8 + 8 + 2 + 20 + 0 + 24 + 1 = 63$.
>
> (b) The difference is $63 - 51 = 12$. Compared with the optimum, 4 units go along $(3,5)$ instead of along $3 \to 4 \to 5$. The cycle $3 \to 4 \to 5$, back along $(3,5)$, has cost $2 + 1 - 6 = -3$; pushing 4 units around it turns this flow into the optimum and saves $4 \cdot 3 = 12$.
>
> (c) The same steps give $x_{13} = 6.5 - 4 = 2.5$, $x_{23} = 2$, $x_{45} = 1$ and $x_{35} = 5.5 - 1 = 4.5$, and node 3 checks: $0 + 4.5 - 2.5 - 2 = 0$. Fractional supplies give fractional tree flows, through the same additions and subtractions.

> **Solution 9.9**
>
> (a) $S = \{s\}$: arcs $(s,a)$, $(s,b)$, capacity $4 + 3 = 7$. $S = \{s, a\}$: arcs $(s,b)$, $(a,b)$, $(a,t)$, capacity $3 + 2 + 2 = 7$. $S = \{s, b\}$: arcs $(s,a)$, $(b,t)$, capacity $4 + 5 = 9$. $S = \{s, a, b\}$: arcs $(a,t)$, $(b,t)$, capacity $2 + 5 = 7$.
>
> (b) The flow $x_{sa} = 4$, $x_{sb} = 3$, $x_{ab} = 2$, $x_{at} = 2$, $x_{bt} = 5$ is balanced at $a$ ($4 = 2 + 2$) and $b$ ($3 + 2 = 5$) and has value 7, which equals the capacity of the cut $\{s\}$; by weak duality it is maximum. Uniqueness: a flow of value 7 must saturate every arc of every cut of capacity 7. The cut $\{s\}$ forces $x_{sa} = 4$ and $x_{sb} = 3$; the cut $\{s, a\}$ forces $x_{ab} = 2$ and $x_{at} = 2$; then balance at $b$ forces $x_{bt} = 5$.
>
> (c) The three cuts of capacity 7: $\{s\}$, $\{s, a\}$ and $\{s, a, b\}$. A minimum cut need not be unique.

> **Solution 9.10**
>
> Independent 1's: $(2,1)$, $(1,3)$, $(3,2)$, three entries in different rows and columns. Cover: column 1, column 3 and row 3. Rows 1, 2 and 4 have their 1's only in columns 1 and 3, and row 3 holds the rest, so these three lines cover all 1's. By the easy half of Theorem 9.5, a set of independent 1's can never be larger than a cover, so 3 is the maximum and 3 is the minimum. In words: rows 1, 2 and 4 are three persons qualified only for two tasks, so one of them is left out.

> **Solution 9.11**
>
> (a) The column of arc $(i, j)$ has $+1$ in row $i$, $-1$ in row $j$ and 0 elsewhere, so the sum of its entries is 0. The sum of all rows is the row vector of column sums, which is zero.
>
> (b) If $Ex = b$, then adding all components, $\mathbf{1}^{T}Ex = \mathbf{1}^{T}b$, where $\mathbf{1}$ is the all-ones vector. By (a), $\mathbf{1}^{T}E = 0$, so $0 = \sum_i b_i$. Contrapositive: if $\sum_i b_i \neq 0$, there is no solution.
>
> (c) Suppose $x$ satisfies every equation except the one for node $k$. Equation $k$ is row $k$ of $E$ times $x$ equals $b_k$. By (a), row $k$ is minus the sum of the other rows, so row $k$ times $x$ equals $-\sum_{i \neq k} b_i$, which is $b_k$ when $\sum_i b_i = 0$. So the deleted equation holds automatically.
>
> (d) By (a) the rows are dependent, so the rank is at most $n - 1$. A connected network has a spanning tree with $n - 1$ arcs; by Theorem 9.3 its columns, with one row deleted, form a nonsingular $(n-1)$ by $(n-1)$ matrix. So $E$ has $n - 1$ independent columns, and the rank is at least $n - 1$.

> **Solution 9.12**
>
> Call the matrix $A$, and let $A'$ be obtained from $A$ by multiplying every demand row by $-1$. In $A'$ each column has $+1$ in its supply row and $-1$ in its demand row, so $A'$ satisfies the hypothesis of Lemma 9.2. Take any square submatrix $B$ of $A$ and let $B'$ be the submatrix of $A'$ with the same rows and columns. $B'$ is $B$ with some rows multiplied by $-1$, and each such multiplication changes the sign of the determinant, so $\det B = \pm \det B' \in \{0, 1, -1\}$.
>
> Now repeat the proof of Theorem 9.1 with $A$ in place of $E$: at a basic feasible solution the free variables satisfy $Bx_F = r$ with $B$ a nonsingular square submatrix of $A$ and $r$ an integer vector (here the other variables are 0 and the right-hand sides are the integral supplies and demands). Since $\det B = \pm 1$, Cramer's rule gives an integral $x_F$.

> **Solution 9.13**
>
> (a) The feasible set is convex: $\tfrac12(x + x')$ satisfies $E\cdot\tfrac12(x + x') = \tfrac12(b + b) = b$, and each component lies between the bounds because it is the average of two numbers that do. Its cost is $\tfrac12(c^{T}x + c^{T}x') = \tfrac12(z + z) = z$, the optimal value, so it is optimal.
>
> (b) With $c_{13} = 3$, the flow of Worked example 9.1 costs $51 - 2 = 49$ (it uses arc $(1,3)$ for 2 units), and a solver confirms that 49 is the new optimal value. The cycle $1 \to 2 \to 3$ back along $(1,3)$ now costs $2 + 1 - 3 = 0$. Pushing $\theta$ units around it gives $x_{12} = 4 + \theta$, $x_{23} = 2 + \theta$, $x_{13} = 2 - \theta$, which is feasible for $-2 \le \theta \le 0$ and always costs 49. So $\theta = 0$ and $\theta = -2$ (that is, $x_{12} = 2$, $x_{23} = 0$, $x_{13} = 4$) are two integral optimal flows, and by (a) their average, $\theta = -1$, is optimal too. Applying (a) once more, to $\theta = 0$ and $\theta = -1$, gives the fractional optimal flow $\theta = -0.5$: $x_{12} = 3.5$, $x_{23} = 1.5$, $x_{13} = 2.5$, with the other flows as in Worked example 9.1.
>
> (c) The theorem is about basic feasible solutions, and $\theta = -0.5$ is the midpoint of the two different feasible flows with $\theta = 0$ and $\theta = -1$, so it is not a corner. The simplex method returns a corner, which is integral.

> **Solution 9.14**
>
> (a) If $x$ is integral and feasible, each row has nonnegative integer entries adding up to 1, so exactly one entry of each row is 1 and the rest are 0. The same holds for each column. A 0–1 matrix with exactly one 1 in each row and each column is a permutation matrix.
>
> (b) Each row and each column of $\tfrac12\begin{bmatrix}1 & 1\\ 1 & 1\end{bmatrix}$ adds up to 1, so it is feasible. It is the midpoint of the two different feasible points $\begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}$ and $\begin{bmatrix}0 & 1\\ 1 & 0\end{bmatrix}$, so it is not a corner point.
>
> (c) Let $I$ be the identity, $P$ the cyclic permutation matrix with 1's in positions $(1,2)$, $(2,3)$, $(3,1)$, and $P^2$ the one with 1's in positions $(1,3)$, $(2,1)$, $(3,2)$. Each position of the 3 by 3 matrix is covered by exactly one of $I$, $P$, $P^2$, so $I + P + P^2$ is the all-ones matrix and $\tfrac13(I + P + P^2)$ has every entry $\tfrac13$.

> **Solution 9.15**
>
> (a) Row sums are $0.6 + 2.3 + 1.5 = 4.4$ and $1.8 + 0.4 + 2.7 = 4.9$; column sums are $2.4$, $2.7$, $4.2$; the total is $9.3$. Network: arcs $(s, r_1)$ with bounds $[4, 5]$, $(s, r_2)$ with $[4, 5]$; middle arcs $(r_1, k_1)$ $[0, 1]$, $(r_1, k_2)$ $[2, 3]$, $(r_1, k_3)$ $[1, 2]$, $(r_2, k_1)$ $[1, 2]$, $(r_2, k_2)$ $[0, 1]$, $(r_2, k_3)$ $[2, 3]$; arcs $(k_1, t)$ $[2, 3]$, $(k_2, t)$ $[2, 3]$, $(k_3, t)$ $[4, 5]$; return arc $(t, s)$ with $[9, 10]$. All supplies 0, all costs 0.
>
> (b) The table itself, with its row sums, column sums and total on the corresponding arcs, is a feasible flow. The feasible region is therefore nonempty and, with finite bounds, bounded, so it has a corner point; all bounds are integers, so by the integrality theorem that corner is integral, which is a consistent rounding.
>
> (c) $X = \begin{bmatrix} 1 & 2 & 1\\ 2 & 0 & 3 \end{bmatrix}$. Entries: $0.6 \to 1$, $2.3 \to 2$, $1.5 \to 1$, $1.8 \to 2$, $0.4 \to 0$, $2.7 \to 3$. Row sums $4$ and $5$ (from 4.4 and 4.9), column sums $3$, $2$, $4$ (from 2.4, 2.7, 4.2), total $9$ (from 9.3). All are roundings up or down.

> **Solution 9.16**
>
> (a) D can reach $70 + 4 = 74$ wins. For D to finish first or tied, A may win at most $74 - 73 = 1$ more game, B at most 1, and C at most $74 - 70 = 4$.
>
> (b) Source $s$; game nodes AB, AC, BC with arcs from $s$ of capacities 3, 1, 1; arcs of unlimited capacity from AB to A and B, from AC to A and C, from BC to B and C; arcs from A, B, C to the sink $t$ with capacities 1, 1, 4. The flow AB→A 1, AB→B 1, AC→C 1, BC→C 1 has value 4. It is maximum: the cut $S = \{s, \text{AB}, \text{A}, \text{B}\}$ is crossed by the arcs from $s$ to AC and to BC and the arcs from A and from B to $t$, with capacity $1 + 1 + 1 + 1 = 4$; no unlimited arc leaves $S$, because the arcs out of AB go to A and B, which are in $S$. By weak duality no flow exceeds 4.
>
> (c) The remaining games number $3 + 1 + 1 = 5$, but the maximum flow is only 4, so not every game can be given a winner within the limits: D is eliminated. The cut says why: A and B play each other 3 more times, so together they gain at least 3 wins, but together they may gain only $1 + 1 = 2$. Whatever happens, A or B ends with at least 75 wins, more than D's best of 74. Notice that neither A nor B alone is out of reach (each has 73 now): elimination comes from the pair.

> **Solution 9.17**
>
> (a) Nodes $P_1, P_2, P_3$ (production in month $t$), each with supply 40; nodes $M_1, M_2, M_3$ (month $t$), with demands 30, 45, 35; dummy node $Z$ with demand $120 - 110 = 10$. Arcs $(P_t, M_t)$ with costs 10, 12, 11 (production used); arcs $(M_1, M_2)$ and $(M_2, M_3)$ with cost 1 (stock carried to the next month); arcs $(P_t, Z)$ with cost 0 (capacity not used). No backward arcs in time, because demand must be met on time.
>
> (b) Produce 40 in month 1, 35 in month 2 and 35 in month 3; carry 10 units from month 1 to month 2; leave 5 units of capacity unused in months 2 and 3. Cost $40\cdot 10 + 10\cdot 1 + 35\cdot 12 + 35\cdot 11 = 400 + 10 + 420 + 385 = 1215$. Balance: $M_1$ receives 40 and sends 10 on, keeping 30; $M_2$ receives $35 + 10 = 45$; $M_3$ receives 35.
>
> (c) Month 1's demand can only come from month 1's production, at 10 per unit: at least $30\cdot 10 = 300$. That leaves at most 10 units of month 1's capacity for later months. A unit for month 2 costs 11 from month 1 or 12 from month 2; at most 10 can come from month 1, so month 2 costs at least $10\cdot 11 + 35\cdot 12 = 530$. A unit for month 3 costs 12 from month 1, 13 from month 2 or 11 from month 3, so at least $35\cdot 11 = 385$. The total is at least $300 + 530 + 385 = 1215$, which the plan attains.

## 9.12 Summary

The minimum cost flow problem asks for the cheapest way to move supplies to demands through a network whose arcs have costs and capacities. It is a linear program with one variable per arc and one flow balance equation per node, "flow out minus flow in equals supply". The constraint matrix is the node–arc incidence matrix, in which each column has one $+1$ (at the tail) and one $-1$ (at the head). From that structure follow three facts: the equations add up to $0 = \sum_i b_i$, so balanced supply and demand is necessary (but not sufficient) for feasibility; one equation is redundant; and, most importantly, every square submatrix has determinant $0$ or $\pm 1$.

That last fact is the integrality theorem: with integral supplies and capacities, every basic feasible solution is integral, whatever the costs, and the simplex method returns an integral optimum. Bases are spanning trees, and leaf peeling solves for their flows by additions and subtractions alone. Non-basic optimal flows can be fractional, but they are never what the simplex method returns.

Modeling with flows uses a few standard devices: a virtual source to include production, a split node to impose a node capacity, a dummy sink to absorb excess supply, two arcs for a two-way link, and time–space copies for inventory. The transportation problem (arcs only from supply to demand nodes, no capacities), the assignment problem (all supplies and demands equal to 1), the shortest path problem (one unit from $s$ to $t$) and the maximum flow problem (a return arc of cost $-1$) are all special cases. The maximum flow equals the minimum cut capacity, and its matrix form is the theorem that the maximum number of independent 1's equals the minimum number of covering lines. Integrality also proves the existence of consistent roundings of tables and settles questions such as whether a team has been eliminated.

What to remember:

- Flow balance: out minus in equals $b_i$; supply nodes $b_i > 0$, demand nodes $b_i < 0$, transshipment nodes $b_i = 0$.
- Each column of the incidence matrix has one $+1$ and one $-1$; the rows add up to zero; one constraint is redundant.
- Integrality theorem: integral $b$ and $u$ (and $\ell$) give integral basic feasible solutions; integral costs are not needed.
- A basis is a spanning tree; a transportation problem's basic plan uses at most $m + n - 1$ routes.
- Assignment = transportation with all supplies and demands 1; its LP relaxation already gives a permutation.
- Max flow = min cut; max independent 1's = min covering lines.
- Modeling devices: virtual source, node splitting, dummy node, return arc, time–space network.

## Sources

- MIT OpenCourseWare 15.053 Optimization Methods in Management Science, Spring 2013, Lecture 16 "Networks 2: Network flows" (J. Orlin), the lecture notes: the transportation problem and its two LP formulations, supply exceeding demand and the dummy node, the supply/demand constraints and the min cost flow LP, the communication example and its redundant constraint, the in-class questions, the integrality theorem with its conditions (costs, right-hand sides, bounds) and the remark on non-basic fractional flows, the special cases (shortest path, maximum flow, assignment), the hacker assignment example and its LP, radar tracking, the matching problem and independent 1's, matrix rounding, and the baseball elimination example. https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/
- 15.053 Recitation 9 problems and solutions (E. Nasrabadi, G. Nannicini): Problem 3 (production and distribution through an intermediate city, node splitting, excess supply) and the true/false items on negative supplies and unbalanced supply and demand. Worked examples 9.2 and 9.3 and Exercise 1 are adapted from these with new numbers.
- 15.053 Quiz 6 study guide (J. Orlin): the list of Lecture 16 topics in Section 9.10.
- Adapted from Lecture 16: Exercise 6 (the structure of the hacker assignment LP, with new utilities), Exercise 15 (matrix rounding) and Exercise 16 (baseball elimination, with a new league).
- Reference text named in the lecture (supplementary): R. K. Ahuja, T. L. Magnanti and J. B. Orlin, *Network Flows: Theory, Algorithms, and Applications*, Prentice Hall, 1993.
- Author-created material beyond the course: the proof of Lemma 9.2 and of Theorem 9.1 through Cramer's rule, Theorem 9.3 and leaf peeling, the cycle discussion and the negative cycle remark, the price certificates of Worked examples 9.5 and 9.6, the max-flow min-cut theorem with its proof (Theorem 9.4), the proof of Theorem 9.5 through flows, the names König, Ford–Fulkerson, Hungarian method and totally unimodular, and Exercises 2, 3, 4, 5, 7 to 14 and 17.
