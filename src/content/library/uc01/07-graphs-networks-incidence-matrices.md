## 7.1 Matrices that come from somewhere

Lecture 12 of 18.06 opens with a confession. When Strang needs a matrix to illustrate a nullspace or a row space, he usually invents one on the spot, and he admits to feeling a little guilty about it, because "real linear algebra uses matrices that come from somewhere". Matrices from applications are not random arrays. They have a definite structure, and people who work with them exploit that structure. This chapter studies the example Strang singles out as the most important model in applied mathematics, in its discrete form: a *graph*, and the matrix that records it.

Here is the kind of problem it solves. Four junctions are joined by five wires. A current of 5 amperes is fed into one junction and drawn out at another. How does the current split among the wires, and what voltage does each junction sit at? Replace the wires by water pipes and the junctions by tanks, or the wires by roads and the junctions by intersections, or the wires by steel bars in a bridge, and the same mathematics appears. The friendships between all the people in a country form a graph, and so do the links between all the pages of the web (Lecture 11 ends with exactly these examples).

The surprise of the chapter is how much of the previous chapters becomes physics. Every graph gives a rectangular matrix $A$, and each of its four fundamental subspaces from Chapter 6 turns out to have a meaning you could explain to an electrician:

- the nullspace of $A$ says that only *differences* of voltage matter;
- the left nullspace of $A$ is Kirchhoff's current law, and its basis vectors are currents flowing around loops;
- the row space of $A$ is described by *trees*, graphs without loops;
- the column space of $A$ is Kirchhoff's voltage law.

Counting dimensions then proves a fact about every graph that has nothing to do with algebra on its face: Euler's formula, (number of nodes) − (number of edges) + (number of independent loops) = 1. Finally the three steps "potentials, then Ohm's law, then balance of currents" combine into the equation $A^{\mathsf T}CA\mathbf{x} = \mathbf{f}$, which Strang calls the basic equation of applied mathematics in equilibrium.

## 7.2 Graphs and their incidence matrices

### Nodes and edges

**Definition.** A *graph* consists of $n$ *nodes* and $m$ *edges*; each edge joins two different nodes, and no two edges join the same pair of nodes. In a *directed* graph every edge also carries an arrow, from its *start* node to its *end* node.

The word "graph" here has nothing to do with the graph of a function such as $y = \sin x$; Lecture 11 warns about exactly this double meaning. A graph in our sense is a list of connections, and a drawing of it (dots for nodes, segments for edges) is only a convenience: the positions of the dots carry no information.

Why the arrows? In an electrical network we want to say "a current of 2 amperes flows on edge 3", and a current has a direction. The arrow fixes which direction counts as positive. If the physical current flows against the arrow, we simply record a negative number. Strang stresses in Lecture 12 that he draws the arrows arbitrarily; nothing in the physics depends on them, only the signs of the numbers do.

### The running example

Throughout this chapter we use the graph drawn in the figure of the next subsection. It has $n = 4$ nodes and $m = 5$ edges. Think of the nodes as the corners of a rectangle, numbered counterclockwise from the bottom left, with one diagonal:

- edge 1 goes from node 1 to node 2 (bottom side);
- edge 2 goes from node 2 to node 3 (right side);
- edge 3 goes from node 3 to node 4 (top side);
- edge 4 goes from node 4 to node 1 (left side);
- edge 5 goes from node 2 to node 4 (the diagonal).

(Lecture 12 uses a different graph with the same counts, four nodes and five edges; our numbering and arrows are our own. Any connected graph with four nodes and five edges has the same shape, a quadrilateral with one diagonal, because four nodes allow at most six edges, so five edges leave out exactly one of the six possible pairs, and every such choice gives the same picture.)

### The incidence matrix

**Definition.** The *incidence matrix* of a directed graph with $m$ edges and $n$ nodes is the $m$ by $n$ matrix $A$ with one row for each edge and one column for each node. If edge $k$ goes from node $i$ to node $j$, row $k$ has $-1$ in column $i$, $+1$ in column $j$, and zeros everywhere else.

So $a_{ki} = -1$ means "edge $k$ leaves node $i$", and $a_{kj} = +1$ means "edge $k$ enters node $j$". For the running example,

$$
A = \begin{bmatrix} -1 & 1 & 0 & 0\\ 0 & -1 & 1 & 0\\ 0 & 0 & -1 & 1\\ 1 & 0 & 0 & -1\\ 0 & -1 & 0 & 1\end{bmatrix}
\begin{matrix} \text{edge 1: } 1 \to 2\\ \text{edge 2: } 2 \to 3\\ \text{edge 3: } 3 \to 4\\ \text{edge 4: } 4 \to 1\\ \text{edge 5: } 2 \to 4\end{matrix}
$$

The columns, from left to right, belong to nodes 1, 2, 3, 4. Row 4 has its $+1$ in column 1 because edge 4 *ends* at node 1.

Three features are visible at once, and all three will matter.

- Every row contains exactly one $-1$ and one $+1$, so **every row adds up to zero**.
- The matrix is *sparse*: of its $mn = 20$ entries only $2m = 10$ are nonzero. Lecture 12 makes the point that a graph with a million edges gives a huge matrix whose rows still have only two nonzeros each; that structure is what makes large networks computable.
- The number of nonzeros in column $j$ is the number of edges that touch node $j$, called the *degree* of node $j$. Here the degrees are 2, 3, 2, 3.

<!-- visual:f7-1 -->

The figure above shows the graph and its incidence matrix side by side. Read across a row of the matrix and find that edge in the drawing: the $-1$ sits under the node where the arrow starts and the $+1$ under the node where it ends. Read down a column and you list the edges at that node, with $-1$ for each edge leaving and $+1$ for each edge arriving.

### What A does to a vector

Multiply $A$ by a vector $\mathbf{x} = (x_1, x_2, x_3, x_4)$ with one number per node. Row $k$ of $A\mathbf{x}$ is $x_{\text{end}} - x_{\text{start}}$ for edge $k$:

$$
A\mathbf{x} = \begin{bmatrix} x_2 - x_1\\ x_3 - x_2\\ x_4 - x_3\\ x_1 - x_4\\ x_4 - x_2\end{bmatrix} .
$$

Following Strang, think of $x_j$ as the *potential* at node $j$: a voltage in a circuit, a pressure in a pipe network, a temperature in a heat network, a height in a landscape. Then $A\mathbf{x}$ lists the *potential differences* across the edges. The incidence matrix is a difference machine: it takes one number per node and returns one number per edge.

Its transpose goes the other way. $A^{\mathsf T}$ is 4 by 5, so it takes one number per edge, say a current $y_k$ on edge $k$, and returns one number per node. Row $j$ of $A^{\mathsf T}$ is column $j$ of $A$, which has $+1$ for the edges entering node $j$ and $-1$ for the edges leaving it. Therefore

$$
(A^{\mathsf T}\mathbf{y})_j = (\text{total current on edges entering node } j) - (\text{total current on edges leaving node } j),
$$

the net flow into node $j$ along the edges. For our graph,

$$
A^{\mathsf T}\mathbf{y} = \begin{bmatrix} -y_1 + y_4\\ y_1 - y_2 - y_5\\ y_2 - y_3\\ y_3 - y_4 + y_5\end{bmatrix} .
$$

At node 1, edge 4 arrives and edge 1 leaves, so the first component is $y_4 - y_1$. The matrix $A$ computes differences; its transpose computes net flows. The rest of the chapter is about the four subspaces that these two maps create.

> **Worked example 7.1: potential differences**
>
> Put potentials $\mathbf{x} = (5, 2, 4, 1)$ on the nodes. Then
>
> $A\mathbf{x} = (2 - 5,\ 4 - 2,\ 1 - 4,\ 5 - 1,\ 1 - 2) = (-3, 2, -3, 4, -1)$.
>
> Edge 4 shows a difference of $+4$: it runs from node 4 (potential 1) to node 1 (potential 5), so the potential rises by 4 along its arrow. Edge 1 shows $-3$: the potential falls by 3 from node 1 to node 2.
>
> Now add 10 to every potential: $\mathbf{x}' = (15, 12, 14, 11)$. Every difference is unchanged, $A\mathbf{x}' = (-3, 2, -3, 4, -1)$, because the 10 cancels in each subtraction. In matrix language, $A(1, 1, 1, 1) = \mathbf{0}$, so $A(\mathbf{x} + 10(1, 1, 1, 1)) = A\mathbf{x}$.

## 7.3 Potentials and the nullspace of A

### Constant potentials

The last line of Worked example 7.1 already contains the nullspace. Solving $A\mathbf{x} = \mathbf{0}$ means asking for potentials whose differences across all edges are zero. Lecture 12 asks for one such $\mathbf{x}$, and the answer comes at once: $\mathbf{x} = (1, 1, 1, 1)$, constant potential. Nothing else is possible, as long as the graph hangs together.

**Definition.** A graph is *connected* if any two nodes can be joined by a path, a sequence of edges each of which starts where the previous one ended (ignoring the arrows).

> **Theorem 7.1 (nullspace of an incidence matrix)**
>
> If the graph is connected, the nullspace of its incidence matrix is the line of constant vectors: $N(A) = \{c(1, 1, \ldots, 1)\}$. So $\dim N(A) = 1$ and the rank of $A$ is $r = n - 1$.

**Proof.** Constant vectors are in the nullspace because every row of $A$ adds to zero: row $k$ times $c(1, \ldots, 1)$ is $c(-1 + 1) = 0$.

Conversely, suppose $A\mathbf{x} = \mathbf{0}$. Each component of $A\mathbf{x}$ is a difference $x_j - x_i$ across one edge, so the potentials at the two ends of every edge are equal. Take any node $j$. Because the graph is connected there is a path from node 1 to node $j$, and along each edge of that path the potential does not change. Hence $x_j = x_1$. This holds for every $j$, so $\mathbf{x} = x_1(1, 1, \ldots, 1)$.

So the nullspace is one-dimensional. Chapter 6 showed that $\dim N(A) = n - r$ for an $m$ by $n$ matrix of rank $r$; here $1 = n - r$, so $r = n - 1$. ∎

For the running example $r = 3$: of the four columns, only three are independent. Their dependence is visible directly: column 1 + column 2 + column 3 + column 4 $= \mathbf{0}$, because each row contains one $+1$ and one $-1$.

(We write $N(A)$ for the nullspace, $C(A)$ for the column space, $C(A^{\mathsf T})$ for the row space and $N(A^{\mathsf T})$ for the left nullspace, as in Chapters 4 to 6.)

### What the nullspace means: only differences matter

Physically, Theorem 7.1 says that **potentials are determined only up to an added constant**. Currents are driven by potential differences, so raising every potential by the same amount changes nothing that can be observed. Strang compares this with temperature: heat flows from hot to cold, and whether we measure temperatures in Celsius or from absolute zero changes every reading by the same constant and changes no flow. He also compares it with the "$+C$" of an indefinite integral in calculus: a constant that must be fixed by a choice of starting point.

The usual way to fix the constant is to **ground** one node: declare its potential to be zero. If node 4 is grounded, $x_4 = 0$ is no longer an unknown, and column 4 of $A$ simply disappears from the equations. The three remaining columns are independent, because a vector in the nullspace with $x_4 = 0$ is a constant vector with a zero entry, hence zero. Lecture 12 adds that *any* three of the four columns are independent, for the same reason (Exercise 9).

### When the graph is not connected

The connectedness hypothesis matters. If a graph falls into two separate pieces, each piece can carry its own constant potential: potentials 7 on every node of the first piece and $-2$ on every node of the second give zero difference across every edge. The same path argument shows that $A\mathbf{x} = \mathbf{0}$ exactly when $\mathbf{x}$ is constant on each piece (nodes joined by a path have equal potentials, and any choice of one constant per piece gives zero differences), so there is one free constant per piece and in general

$$
\dim N(A) = \text{number of connected pieces}, \qquad r = n - (\text{number of pieces}) .
$$

Exercise 14 checks this for two separate triangles. From now on, unless we say otherwise, graphs are connected.

> **Warning: an analogy and where it breaks**
>
> It helps to picture potentials as heights of the nodes in a hilly landscape and currents as water running through pipes between them. Water flows downhill, the flow does not pile up at the junctions, and walking around any closed route brings you back to your starting height. All three statements have exact counterparts in this chapter (Ohm's law, the current law, the voltage law). The picture fails in two places. Real water flow is not proportional to the height difference once the flow becomes turbulent, while Ohm's law is exactly linear, and the linearity is what makes the problem linear algebra. And a battery or a pump can *raise* the potential along an edge, which no landscape does; in the equations such sources are simply extra terms, and Section 7.8 adds current sources at the nodes.

## 7.4 Currents and the left nullspace: Kirchhoff's current law

### The balance law

Now put a current $y_k$ on each edge, counted positive in the direction of the arrow. Suppose for the moment that no current enters or leaves the network from outside. Electric charge does not pile up at a junction, so at every node the current flowing in must equal the current flowing out. By the formula of Section 7.2 that is exactly

$$
A^{\mathsf T}\mathbf{y} = \mathbf{0} .
$$

This is **Kirchhoff's current law** (KCL). Strang calls $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ "probably the most fundamental equation of applied mathematics": it is a balance law, a conservation law, and versions of it describe mass in a pipe network, cars at an intersection and forces at a joint of a structure. For the running example the four equations are

$$
\begin{aligned}
\text{node 1:}&\quad -y_1 + y_4 = 0\\
\text{node 2:}&\quad y_1 - y_2 - y_5 = 0\\
\text{node 3:}&\quad y_2 - y_3 = 0\\
\text{node 4:}&\quad y_3 - y_4 + y_5 = 0 .
\end{aligned}
$$

Read the node 2 equation in words: edge 1 brings current in, edges 2 and 5 carry it away, and in must equal out.

The solutions form the left nullspace $N(A^{\mathsf T})$, a subspace of $\mathbf{R}^5$. Before solving, we already know its size. Chapter 6 showed that $\dim N(A^{\mathsf T}) = m - r$; here $m - r = 5 - 3 = 2$. We are looking for two independent current patterns, and every solution will be a combination of them.

### Solving by thinking: currents around loops

We could row reduce $A^{\mathsf T}$, and we will in a moment. Lecture 12 instead asks how current could possibly travel through the network without collecting anywhere, and the answer is: *around a loop*.

Send one unit of current around the triangle $1 \to 2 \to 4 \to 1$. It travels along edge 1 (with the arrow), then edge 5 from node 2 to node 4 (with the arrow), then edge 4 from node 4 back to node 1 (with the arrow). So $y_1 = y_5 = y_4 = 1$ and the other two currents are zero:

$$
\boldsymbol{\ell}_1 = (1, 0, 0, 1, 1) .
$$

Check the four node equations: $-1 + 1 = 0$; $1 - 0 - 1 = 0$; $0 - 0 = 0$; $0 - 1 + 1 = 0$. All balanced. Now send one unit around the other triangle, $2 \to 3 \to 4 \to 2$. It uses edges 2 and 3 with their arrows, then returns from node 4 to node 2 along edge 5 *against* its arrow, so $y_5 = -1$:

$$
\boldsymbol{\ell}_2 = (0, 1, 1, 0, -1) .
$$

Again every node balances: $0 = 0$; $0 - 1 + 1 = 0$; $1 - 1 = 0$; $1 - 0 - 1 = 0$.

What about current around the outside of the rectangle, $1 \to 2 \to 3 \to 4 \to 1$? That is $(1, 1, 1, 1, 0)$, and it also satisfies the current law. But it is not a third independent solution: it equals $\boldsymbol{\ell}_1 + \boldsymbol{\ell}_2$. The two triangle currents both use the diagonal, once with the arrow and once against it, and on that edge they cancel, leaving exactly the current around the outer loop. That is Strang's observation about his own graph in Lecture 12, and it is why the dimension is 2 and not 3.

**Definition.** A *loop* in a graph is a closed path that returns to its starting node without using any edge or any other node twice. Its *loop vector* has $+1$ for each edge the loop traverses along the arrow, $-1$ for each edge it traverses against the arrow, and $0$ for edges it does not use.

> **Theorem 7.2 (loop currents satisfy the current law)**
>
> Every loop vector $\boldsymbol{\ell}$ satisfies $A^{\mathsf T}\boldsymbol{\ell} = \mathbf{0}$.

**Proof.** Take any node $j$. If the loop does not pass through $j$, every edge at $j$ carries 0 and the net flow is 0. If the loop passes through $j$, exactly two of its edges touch $j$: the edge on which the loop arrives and the edge on which it departs. Consider the arriving edge. If its arrow points into $j$, the loop uses it along the arrow, so it contributes $(+1)(+1) = +1$ to $(A^{\mathsf T}\boldsymbol{\ell})_j$; if its arrow points out of $j$, the loop uses it against the arrow and it contributes $(-1)(-1) = +1$. Either way the arriving edge contributes $+1$. By the same two cases the departing edge contributes $-1$. The total is zero. ∎

The unit of current that arrives at a node is the same unit that leaves it. The proof is nothing more than that sentence, written with signs.

There is a second way to read the theorem. $A^{\mathsf T}\boldsymbol{\ell} = \mathbf{0}$ is the same as $\boldsymbol{\ell}^{\mathsf T}A = \mathbf{0}^{\mathsf T}$, which says that a combination of the *rows* of $A$ is zero. For the first triangle, row 1 + row 4 + row 5 $= (-1, 1, 0, 0) + (1, 0, 0, -1) + (0, -1, 0, 1) = (0, 0, 0, 0)$. In Lecture 12 Strang spots this for his own graph and calls it a hint that **loops correspond to dependent rows**. Section 7.5 makes the hint a theorem.

> **Worked example 7.2: elimination finds the same loops**
>
> Row reduce $A^{\mathsf T}$ to its reduced row echelon form $R$ (Chapter 5). We start from $A^{\mathsf T} = \begin{bmatrix} -1 & 0 & 0 & 1 & 0\\ 1 & -1 & 0 & 0 & -1\\ 0 & 1 & -1 & 0 & 0\\ 0 & 0 & 1 & -1 & 1\end{bmatrix}$ and reach $R = \begin{bmatrix} 1 & 0 & 0 & -1 & 0\\ 0 & 1 & 0 & -1 & 1\\ 0 & 0 & 1 & -1 & 1\\ 0 & 0 & 0 & 0 & 0\end{bmatrix}$.
>
> The steps: add row 1 to row 2, giving $(0, -1, 0, 1, -1)$; add the new row 2 to row 3, giving $(0, 0, -1, 1, -1)$; add the new row 3 to row 4, which becomes all zeros; finally multiply rows 1, 2, 3 by $-1$. The last row of $R$ is zero, as it must be: the rank is 3, so there are only three pivots. (Lecture 12 predicts the zero row before doing any elimination, for the same reason.)
>
> The pivot columns are 1, 2, 3 and the free variables are $y_4$ and $y_5$. The special solutions are
>
> $y_4 = 1, y_5 = 0$: $\ (1, 1, 1, 1, 0)$, the current around the outer loop;
>
> $y_4 = 0, y_5 = 1$: $\ (0, -1, -1, 0, 1)$, the current around the triangle $2 \to 4 \to 3 \to 2$.
>
> They span the same plane as $\boldsymbol{\ell}_1$ and $\boldsymbol{\ell}_2$: $(1, 1, 1, 1, 0) = \boldsymbol{\ell}_1 + \boldsymbol{\ell}_2$ and $(0, -1, -1, 0, 1) = -\boldsymbol{\ell}_2$. Elimination and thinking agree, but thinking was faster, and it explained *why* the answer has the shape it has.

### Explore the four subspaces on the graph

The explorer below puts the running example on screen with three tabs. In the **Potentials** tab you set the node potentials with sliders (node 4 starts grounded at 0); the edges show the differences $A\mathbf{x}$ and the currents that Ohm's law would drive (Section 7.8), and the nodes show how much current would have to be fed in from outside to hold those potentials. Make all potentials equal and every difference and every current vanishes: you are in the nullspace. In the **Loop currents** tab two sliders set the strengths $w_1$ and $w_2$ of $\boldsymbol{\ell}_1$ and $\boldsymbol{\ell}_2$; the current on each edge is $w_1\boldsymbol{\ell}_1 + w_2\boldsymbol{\ell}_2$, and the balance check at every node stays at zero whatever you do. Set $w_1 = w_2$ and watch the diagonal go dead while current circles the outside. The **Trees and Euler** tab is for Sections 7.5 and 7.7.

<!-- visual:i7-1 -->

## 7.5 Trees and the row space

### Which rows are independent?

The row space $C(A^{\mathsf T})$ is a subspace of $\mathbf{R}^4$ of dimension $r = 3$, so three of the five rows are independent. Which three? Worked example 7.2 answered this without our noticing: the pivot columns of $A^{\mathsf T}$, columns 1, 2, 3, are the rows 1, 2, 3 of $A$, and they are independent. In the graph they are the edges $1 \to 2 \to 3 \to 4$, a path that visits every node and contains no loop. Lecture 12 makes the same discovery for its own graph and asks for the name of a graph without loops. The name is *tree*.

**Definition.** A *tree* is a connected graph with no loops. A *spanning tree* of a connected graph $G$ is a tree made of edges of $G$ that reaches every node of $G$. A graph with no loops, connected or not, is a *forest*.

> **Theorem 7.3 (independent rows are edges without loops)**
>
> A set of edges of a graph has linearly independent rows in the incidence matrix if and only if the set contains no loop.

**Proof.** *If the set contains a loop, its rows are dependent.* The loop vector gives coefficients $\pm 1$ on the loop's edges and 0 elsewhere, not all zero, and Theorem 7.2 says the resulting combination of rows is the zero row.

*If the set contains no loop, its rows are independent.* Suppose $\sum_k c_k(\text{row } k) = \mathbf{0}$, the sum running over the edges of the set; we show every $c_k$ is zero. First, a set of edges with no loop (and at least one edge) always has a *leaf*: a node touched by exactly one edge of the set. To find one, take a path of edges from the set that never visits a node twice and is as long as possible (there are only finitely many such paths, and there is at least one, a single edge), and look at its last node $v$. If $v$ were touched by a second edge of the set, that edge would lead either to a node not on the path, making the path longer, or to a node already on the path, closing a loop. Neither is possible, so $v$ is a leaf. Let edge $k$ be the only edge of the set at $v$. In column $v$, row $k$ has the entry $\pm 1$ and every other row of the set has 0, so the combination has $\pm c_k$ in column $v$. That entry must be 0, hence $c_k = 0$. Remove edge $k$: the remaining set still has no loop, so we can repeat the argument until no edges remain. Every coefficient is zero. ∎

Two consequences make trees the natural description of the row space.

**A spanning tree has exactly $n - 1$ edges.** Its rows are independent (no loop), so the number of its edges equals the rank of its own incidence matrix. That smaller graph is connected and reaches all $n$ nodes, so by Theorem 7.1 its rank is $n - 1$.

**The rows of any spanning tree are a basis for the row space.** They are $n - 1$ independent vectors inside $C(A^{\mathsf T})$, a space of dimension $r = n - 1$, and Chapter 6 showed that that many independent vectors in a space of that dimension are a basis. Conversely, any $n - 1$ independent rows come from a set of edges with no loop, and such a set with $n - 1$ edges has rank $n - 1$, hence a single connected piece reaching every node: a spanning tree. So for a connected graph, "a basis of the row space" and "a spanning tree" are the same thing.

> **Worked example 7.3: trees and dependent rows**
>
> The tree $\{1, 2, 3\}$ (edges $1 \to 2$, $2 \to 3$, $3 \to 4$) gives a basis of the row space. The other two rows must be combinations of these three, and the loops tell us which. Edge 4 closes the outer loop with the tree, and indeed row 1 + row 2 + row 3 $= (-1, 0, 0, 1) = -(\text{row } 4)$. Edge 5 closes the triangle $2 \to 3 \to 4 \to 2$, and indeed row 2 + row 3 $= (0, -1, 0, 1) =$ row 5.
>
> Not every three edges form a tree. The set $\{1, 4, 5\}$ is the triangle of $\boldsymbol{\ell}_1$, and row 1 + row 4 + row 5 = 0: dependent rows, as Theorem 7.3 predicts. Of the ten ways to choose three of the five edges, exactly two contain a triangle, $\{1, 4, 5\}$ and $\{2, 3, 5\}$; the other eight are spanning trees (Exercise 2 lists them).

### The row space in one line

Every row of $A$ adds up to zero, so every combination of rows does too. The vectors $\mathbf{f}$ in $\mathbf{R}^n$ with $f_1 + \cdots + f_n = 0$ form the nullspace of the 1 by $n$ matrix $\begin{bmatrix} 1 & 1 & \cdots & 1\end{bmatrix}$, which has dimension $n - 1$. The row space sits inside that space and has the same dimension $n - 1$, so the two are equal:

$$
C(A^{\mathsf T}) = \{\mathbf{f} \text{ in } \mathbf{R}^n : f_1 + f_2 + \cdots + f_n = 0\} \qquad \text{(connected graph)} .
$$

That settles when the equation $A^{\mathsf T}\mathbf{y} = \mathbf{f}$ can be solved. The vector $A^{\mathsf T}\mathbf{y}$ is the net inflow at each node, and a solution exists **exactly when the components of $\mathbf{f}$ add to zero**. Physically, a current pattern can deliver net amounts $f_j$ to the nodes only if the total delivered is zero: the edges move current around, they cannot create it. (Problem Set 5 asks this question for a 12 by 9 incidence matrix; Exercise 6 adapts it.) Notice also that $(1, 1, \ldots, 1)$, which spans $N(A)$, has dot product zero with every vector of the row space. Chapter 8 shows that this perpendicularity of the row space and the nullspace holds for every matrix.

### Loops from a tree

Trees also produce a basis for the loop space. Take a spanning tree $T$. An edge not in $T$ joins two nodes that $T$ already connects by a path, so adding that edge to the path closes a loop. The path is unique, because two different tree paths between the same nodes would contain a loop inside the tree.

> **Theorem 7.4 (a basis of loops)**
>
> Let $T$ be a spanning tree of a connected graph with $n$ nodes and $m$ edges. Each of the $m - n + 1$ edges outside $T$ closes one loop with edges of $T$, and these $m - n + 1$ loop vectors form a basis of $N(A^{\mathsf T})$.

**Proof.** The loop vectors are in $N(A^{\mathsf T})$ by Theorem 7.2. They are independent: each one contains its own non-tree edge with coefficient $\pm 1$, while every other loop vector in the list has 0 in that position (its only non-tree edge is a different one). So in any combination equal to zero, looking at the position of each non-tree edge in turn shows that each coefficient is zero. Finally, there are $m - (n - 1)$ of them, and $\dim N(A^{\mathsf T}) = m - r = m - (n - 1)$. Independent vectors whose number equals the dimension form a basis. ∎

For $T = \{1, 2, 3\}$ the non-tree edges are 4 and 5, and the loops they close are precisely the two special solutions of Worked example 7.2. This is no accident. In elimination on $A^{\mathsf T}$ the pivot columns are the tree edges and the free columns are the non-tree edges, and each special solution sets one free variable to 1: one non-tree edge carries one unit of current, and the tree edges carry it back around.

## 7.6 Which differences are possible? The column space and the voltage law

The column space $C(A)$ lives in $\mathbf{R}^5$, one component per edge, and it has dimension $r = 3$. So not every list of five numbers can be the list of potential differences $A\mathbf{x}$ for some potentials $\mathbf{x}$. Which lists can?

Walk around a loop and add up the potential differences, with a minus sign on the edges you traverse against the arrow. Around the triangle $\boldsymbol{\ell}_1$:

$$
(A\mathbf{x})_1 + (A\mathbf{x})_5 + (A\mathbf{x})_4 = (x_2 - x_1) + (x_4 - x_2) + (x_1 - x_4) = 0 .
$$

The sum telescopes: you come back to the node where you started, so the total change in potential is zero. In matrix form the signed sum is $\boldsymbol{\ell}^{\mathsf T}(A\mathbf{x})$, and it vanishes for every loop because $\boldsymbol{\ell}^{\mathsf T}A = (A^{\mathsf T}\boldsymbol{\ell})^{\mathsf T} = \mathbf{0}^{\mathsf T}$. This is **Kirchhoff's voltage law** (KVL): the potential differences around every loop add to zero. ZoomNotes, the course's summary notes, attaches it to the column space, just as the current law is attached to the left nullspace.

> **Theorem 7.5 (the voltage law describes the column space)**
>
> A vector $\mathbf{b}$ in $\mathbf{R}^m$ is a list of potential differences, $\mathbf{b} = A\mathbf{x}$ for some $\mathbf{x}$, if and only if $\boldsymbol{\ell}^{\mathsf T}\mathbf{b} = 0$ for every loop vector $\boldsymbol{\ell}$. It is enough to check the $m - n + 1$ loops of a basis such as the one in Theorem 7.4.

**Proof.** If $\mathbf{b} = A\mathbf{x}$, then $\boldsymbol{\ell}^{\mathsf T}\mathbf{b} = (A^{\mathsf T}\boldsymbol{\ell})^{\mathsf T}\mathbf{x} = 0$, as computed above.

For the converse, place the $m - n + 1$ basis loop vectors as the rows of a matrix $L$. The vectors $\mathbf{b}$ that pass all the basis tests form the nullspace $N(L)$. The rows of $L$ are independent, so $L$ has rank $m - n + 1$ and $\dim N(L) = m - (m - n + 1) = n - 1$. The first half of the proof shows $C(A) \subseteq N(L)$, and $\dim C(A) = r = n - 1$. A subspace contained in another subspace of the same dimension is the whole of it (Chapter 6), so $C(A) = N(L)$. Since every loop vector is a combination of the basis loops, passing the basis tests implies passing every loop test. ∎

The proof says *that* potentials exist; the graph says *how* to find them. Ground one node, then walk out along a spanning tree, adding the prescribed difference across each tree edge as you go. The tree reaches every node exactly once, so every potential gets one value, and the loop tests guarantee that the non-tree edges come out right too: since $\mathbf{b} = A\mathbf{x}'$ for some $\mathbf{x}'$, the tree differences already force $\mathbf{x}'$ up to a constant, so the walk reproduces $\mathbf{x}'$ and every non-tree difference matches.

> **Worked example 7.4: testing a list of differences**
>
> Is $\mathbf{b} = (1, 2, -1, -2, 1)$ a list of potential differences for the running example? Test the two basis loops:
>
> $\boldsymbol{\ell}_1^{\mathsf T}\mathbf{b} = b_1 + b_4 + b_5 = 1 - 2 + 1 = 0$, and $\boldsymbol{\ell}_2^{\mathsf T}\mathbf{b} = b_2 + b_3 - b_5 = 2 - 1 - 1 = 0$.
>
> Both pass, so $\mathbf{b}$ is in $C(A)$. Find the potentials: ground node 4, $x_4 = 0$, and walk the tree $4 \to 3 \to 2 \to 1$ backwards along edges 3, 2, 1. Edge 3 says $x_4 - x_3 = -1$, so $x_3 = 1$. Edge 2 says $x_3 - x_2 = 2$, so $x_2 = -1$. Edge 1 says $x_2 - x_1 = 1$, so $x_1 = -2$. The non-tree edges check themselves: edge 4 needs $x_1 - x_4 = -2$ and edge 5 needs $x_4 - x_2 = 1$, both true. So $\mathbf{x} = (-2, -1, 1, 0)$, or this plus any constant vector.
>
> Change one number: $\mathbf{b}' = (1, 2, -1, -2, 2)$. Now $\boldsymbol{\ell}_1^{\mathsf T}\mathbf{b}' = 1 - 2 + 2 = 1 \neq 0$. No potentials produce these differences: going around the triangle $1 \to 2 \to 4 \to 1$ would leave you 1 unit higher than where you started. The loop vector $\boldsymbol{\ell}_1$ is a *certificate* of impossibility: $\boldsymbol{\ell}_1^{\mathsf T}A = \mathbf{0}^{\mathsf T}$ but $\boldsymbol{\ell}_1^{\mathsf T}\mathbf{b}' \neq 0$. Chapter 8 shows that every unsolvable system $A\mathbf{x} = \mathbf{b}$ has such a certificate.

## 7.7 Euler's formula

The dimensions of the four subspaces are now all in terms of the graph. For a connected graph with $n$ nodes and $m$ edges:

| subspace | dimension | meaning in the graph |
|---|---|---|
| $N(A)$ in $\mathbf{R}^n$ | $1$ | constant potentials |
| $C(A^{\mathsf T})$ in $\mathbf{R}^n$ | $n - 1$ | spanned by the rows of a spanning tree |
| $C(A)$ in $\mathbf{R}^m$ | $n - 1$ | differences obeying the voltage law |
| $N(A^{\mathsf T})$ in $\mathbf{R}^m$ | $m - n + 1$ | currents obeying the current law; loop currents |

The figure below draws one typical member of each subspace on the running example: equal potentials for $N(A)$, a spanning tree whose rows are a basis of $C(A^{\mathsf T})$, the differences of Worked example 7.4 for $C(A)$, and the two triangle currents for $N(A^{\mathsf T})$. Notice which pairs live on the same space: the two on the left are lists of node numbers, the two on the right are lists of edge numbers.

<!-- visual:f7-2 -->

Call $\dim N(A^{\mathsf T})$ the number of *independent loops*. The last row of the table says $(\text{loops}) = m - n + 1$. Move everything to one side, as Strang does at the end of Lecture 12:

> **Theorem 7.6 (Euler's formula)**
>
> For every connected graph, $(\text{number of nodes}) - (\text{number of edges}) + (\text{number of independent loops}) = 1$.

**Proof.** $\dim N(A^{\mathsf T}) = m - r$ (Chapter 6) and $r = n - 1$ (Theorem 7.1). So the number of loops is $m - n + 1$, and $n - m + (m - n + 1) = 1$. ∎

For the running example, $4 - 5 + 2 = 1$. Strang's remark is that linear algebra has just *proved* a fact of topology. He also offers a way to remember it: nodes are zero-dimensional things, edges one-dimensional, loops two-dimensional (they enclose an area), and the alternating count always gives 1. He tests it on a graph drawn freehand with 5 nodes, 7 edges and 3 loops: $5 - 7 + 3 = 1$.

> **Worked example 7.5: a grid of streets**
>
> A district has 9 intersections laid out in a 3 by 3 grid, with a street between each pair of neighbouring intersections: 6 horizontal streets and 6 vertical streets, $m = 12$ edges and $n = 9$ nodes. (Direct each street in any way you like; the counts do not depend on the arrows.)
>
> Rank: the grid is connected, so $r = n - 1 = 8$. A spanning tree with 8 edges is easy to find: all six horizontal streets, which join the intersections within each row, plus the two vertical streets on the left edge, which join the three rows. That is $6 + 2 = 8$ edges, with no loop, reaching every intersection.
>
> Loops: $m - r = 12 - 8 = 4$. Each of the four streets outside the tree (the vertical streets of the middle and right columns) closes one loop with tree edges, as in Theorem 7.4: a middle-column street closes a single block, a right-column street closes a rectangle two blocks wide. Those four loops are a basis of the loop space; so are the four single square blocks, since each two-block rectangle is the sum of two blocks.
>
> Euler: $9 - 12 + 4 = 1$. The computation was checked by row reducing the 12 by 9 incidence matrix in the verification script: its rank is 8.

The figure below shows the grid with a spanning tree in bold and the four independent loops shaded.

<!-- visual:f7-3 -->

### When the graph is not connected, and what "loops" means

For a graph made of several separate pieces, Section 7.3 showed that $r = n - (\text{number of pieces})$, and the same computation gives

$$
n - m + (\text{independent loops}) = \text{number of connected pieces} .
$$

Two separate triangles, for instance, have $6 - 6 + 2 = 2$ (Exercise 14). In the **Trees and Euler** tab of the explorer you can switch edges of the running example off and on: the readouts recompute the rank, the number of independent loops and the alternating count. Switch off edges until the graph falls apart and watch the count become 2; switch off exactly two edges that leave a spanning tree and watch the loops drop to zero.

"Independent loops" is a dimension, not a count of every loop you can see. The running example has three loops you can trace with a finger (two triangles and the outer rectangle), but only two independent ones.

> **Beyond the course: maps, regions and polyhedra**
>
> When a connected graph is drawn in the plane without crossing edges, the boundaries of the bounded regions (the "faces") can be shown to be a basis of independent loops, so the number of loops is the number of bounded regions. Counting the unbounded outside region as one more face turns Theorem 7.6 into the classical form $V - E + F = 2$, with $V$ vertices, $E$ edges and $F$ faces. Flatten the surface of a cube onto the plane and you get a graph with 8 nodes, 12 edges and 5 bounded regions: $8 - 12 + 5 = 1$, or $8 - 12 + 6 = 2$ with all six faces of the cube.

## 7.8 Networks: Ohm's law and the matrix A transpose C A

### Three steps

So far potentials and currents have lived separately: potentials in $\mathbf{R}^n$, currents in $\mathbf{R}^m$. Lecture 12 ends by connecting them, with what Strang calls the great picture of applied mathematics. There are three steps.

1. Potentials produce potential differences: $\mathbf{e} = A\mathbf{x}$.
2. Differences drive currents through the edges. This is **Ohm's law**: the current on an edge is proportional to the potential difference across it, and the constant is the *conductance* $c_k$ of the edge (one over its resistance). Collect the conductances in the diagonal matrix $C = \operatorname{diag}(c_1, \ldots, c_m)$. Then the currents are $\mathbf{y} = C\mathbf{e}$.
3. Currents balance at every node, with outside sources allowed: $A^{\mathsf T}\mathbf{y} = \mathbf{f}$.

(The letter $C$ is the conductance matrix here, not a column space.) Substitute each step into the next:

$$
A^{\mathsf T}C A\mathbf{x} = \mathbf{f} .
$$

This is the equation of a network in equilibrium, and Strang calls it the basic equation of applied mathematics: time does not appear, nothing accelerates; it describes how currents distribute once everything has settled. The same three steps, with different meanings for $\mathbf{x}$, $C$ and $\mathbf{f}$, describe pressures and flows in pipes, displacements and forces in a framework of springs, and much more. Lecture 12 lists two ways to drive the network: current sources at the nodes, which enter through $\mathbf{f}$, and batteries in the edges, which would enter through the second step. We use current sources.

> **Warning: the signs**
>
> Lecture 12 writes the three steps without minus signs, to show the structure. In a real circuit, current flows from higher to lower potential. With currents measured along the arrows, Ohm's law then reads $y_k = c_k(x_{\text{start}} - x_{\text{end}}) = -c_ke_k$, that is $\mathbf{y} = -CA\mathbf{x}$, which is how Problem Set 5 writes it. If $f_j$ is the current fed into node $j$ from outside, balance at node $j$ says that the net inflow along the edges plus $f_j$ is zero: $A^{\mathsf T}\mathbf{y} = -\mathbf{f}$. The two minus signs cancel, and the final equation is the same $A^{\mathsf T}CA\mathbf{x} = \mathbf{f}$. We use these physical signs in the examples below; only the reading of $\mathbf{y}$ changes, never the matrix.

### The matrix K

Call the coefficient matrix $K = A^{\mathsf T}CA$. It is $n$ by $n$, one row and column per node. When all conductances are 1 it is simply $A^{\mathsf T}A$, and for the running example

$$
A^{\mathsf T}A = \begin{bmatrix} 2 & -1 & 0 & -1\\ -1 & 3 & -1 & -1\\ 0 & -1 & 2 & -1\\ -1 & -1 & -1 & 3\end{bmatrix} .
$$

The pattern is easy to predict, because the $(i, j)$ entry of $A^{\mathsf T}A$ is the dot product of columns $i$ and $j$ of $A$. On the diagonal, a column dotted with itself counts its nonzero entries: the degree of the node (2, 3, 2, 3). Off the diagonal, columns $i$ and $j$ overlap only in the row of an edge joining nodes $i$ and $j$, where one has $-1$ and the other $+1$: the entry is $-1$ if the nodes are neighbours and 0 if not. (Nodes 1 and 3 are not joined, so the $(1, 3)$ entry is 0.) Every row adds to zero. Outside 18.06 this matrix is called the *graph Laplacian*.

With conductances the same reasoning gives: the diagonal entry for node $j$ is the sum of the conductances of the edges at node $j$, and the off-diagonal entry for neighbours $i, j$ is minus the conductance of the edge between them.

Lecture 12 closes with a question: what do we know about $A^{\mathsf T}CA$, or even $A^{\mathsf T}A$? Strang's answer is that it is always symmetric. Theorem 3.7 gave the reason for $A^{\mathsf T}A$, and the same transpose rule gives $(A^{\mathsf T}CA)^{\mathsf T} = A^{\mathsf T}C^{\mathsf T}A = A^{\mathsf T}CA$, since a diagonal matrix is its own transpose. But $K$ is also *singular*: $K(1, 1, \ldots, 1) = A^{\mathsf T}C(A(1, \ldots, 1)) = \mathbf{0}$. Raising every potential by a constant changes no current, so the equations cannot determine that constant. Grounding a node removes it.

> **Theorem 7.7 (grounded networks have unique solutions)**
>
> Let the graph be connected and every conductance positive. Then for every $\mathbf{x}$,
>
> $\mathbf{x}^{\mathsf T}K\mathbf{x} = c_1e_1^2 + c_2e_2^2 + \cdots + c_me_m^2 \ge 0$, where $\mathbf{e} = A\mathbf{x}$,
>
> and the matrix obtained from $K$ by deleting the row and column of any one node is invertible. So once node $g$ is grounded, the equations at the other nodes have exactly one solution for every choice of the sources there. (The deleted equation at node $g$ then holds automatically provided $f_1 + \cdots + f_n = 0$, which is the only condition the full system $K\mathbf{x} = \mathbf{f}$ needs, by Section 7.5; the grounded node supplies the balancing current.)

**Proof.** Group the product as $\mathbf{x}^{\mathsf T}A^{\mathsf T}CA\mathbf{x} = (A\mathbf{x})^{\mathsf T}C(A\mathbf{x}) = \mathbf{e}^{\mathsf T}C\mathbf{e}$. Because $C$ is diagonal this is $\sum_k c_ke_k^2$, a sum of nonnegative terms.

Ground node $g$ and let $K_g$ be $K$ with row $g$ and column $g$ deleted. Suppose $K_g\mathbf{z} = \mathbf{0}$. Build $\mathbf{x}$ in $\mathbf{R}^n$ by putting the entries of $\mathbf{z}$ in the other positions and $x_g = 0$. Since $x_g = 0$, the deleted row and column of $K$ never meet a nonzero entry of $\mathbf{x}$, so $\mathbf{x}^{\mathsf T}K\mathbf{x} = \mathbf{z}^{\mathsf T}K_g\mathbf{z} = 0$. Then $\sum_k c_ke_k^2 = 0$ with every $c_k > 0$ forces every $e_k = 0$, so $A\mathbf{x} = \mathbf{0}$. By Theorem 7.1 $\mathbf{x}$ is constant, and its entry $x_g$ is 0, so $\mathbf{x} = \mathbf{0}$ and $\mathbf{z} = \mathbf{0}$. A square matrix whose only null vector is zero is invertible (Theorem 2.7). ∎

The number $\mathbf{x}^{\mathsf T}K\mathbf{x} = \sum c_ke_k^2$ is the power the network turns into heat, because each edge dissipates (current) × (voltage drop) $= c_ke_k^2$. Chapter 13 studies symmetric matrices whose quadratic form $\mathbf{x}^{\mathsf T}K\mathbf{x}$ is never negative; $A^{\mathsf T}CA$ is the most important source of them.

> **Worked example 7.6: solving a network**
>
> Give the running example conductances $\mathbf{c} = (1, 3, 1, 3, 1)$: the two "vertical" edges 2 and 4 conduct three times as well as the others. Feed 5 units of current into node 1 and draw 5 units out at node 3, so $\mathbf{f} = (5, 0, -5, 0)$, and ground node 3. (In SI units: amperes, volts, and siemens for conductance.)
>
> The matrix. Diagonal: node 1 touches edges 1 and 4, so $1 + 3 = 4$; node 2 touches edges 1, 2, 5, so $1 + 3 + 1 = 5$; node 3 gives $3 + 1 = 4$; node 4 gives $1 + 3 + 1 = 5$. Off the diagonal, minus the conductance of each edge. So $K = \begin{bmatrix} 4 & -1 & 0 & -3\\ -1 & 5 & -3 & -1\\ 0 & -3 & 4 & -1\\ -3 & -1 & -1 & 5\end{bmatrix}$.
>
> Ground node 3: delete row 3 and column 3, and keep the unknowns $x_1, x_2, x_4$. The equations are $4x_1 - x_2 - 3x_4 = 5$, $-x_1 + 5x_2 - x_4 = 0$, $-3x_1 - x_2 + 5x_4 = 0$.
>
> Elimination (Chapter 2): add $\tfrac14$ of the first equation to the second, giving $\tfrac{19}{4}x_2 - \tfrac74x_4 = \tfrac54$; add $\tfrac34$ of the first to the third, giving $-\tfrac74x_2 + \tfrac{11}{4}x_4 = \tfrac{15}{4}$; then add $\tfrac{7}{19}$ of the new second equation to the new third, giving $\tfrac{40}{19}x_4 = \tfrac{80}{19}$. The pivots are $4$, $\tfrac{19}{4}$, $\tfrac{40}{19}$, all positive.
>
> Back substitution: $x_4 = 2$; then $\tfrac{19}{4}x_2 = \tfrac54 + \tfrac74\cdot 2 = \tfrac{19}{4}$, so $x_2 = 1$; then $4x_1 = 5 + 1 + 6 = 12$, so $x_1 = 3$. The potentials are $\mathbf{x} = (3, 1, 0, 2)$.
>
> Differences and currents: $\mathbf{e} = A\mathbf{x} = (1 - 3,\ 0 - 1,\ 2 - 0,\ 3 - 2,\ 2 - 1) = (-2, -1, 2, 1, 1)$, and $\mathbf{y} = -C\mathbf{e} = (2, 3, -2, -3, -1)$. Read them on the graph: 2 units flow along edge 1 from node 1 to node 2, 3 units along edge 2 from node 2 to node 3; on edge 3 the minus sign means 2 units flow from node 4 to node 3, against the arrow; on edge 4, 3 units flow from node 1 to node 4; and on the diagonal 1 unit flows from node 4 to node 2.
>
> Checks. Current law at node 2: in from edge 1 (2 units) and from the diagonal (1 unit), out along edge 2 (3 units). At node 1: 5 units fed in, and $2 + 3 = 5$ leave along edges 1 and 4. Voltage law around the two triangles: $e_1 + e_4 + e_5 = -2 + 1 + 1 = 0$ and $e_2 + e_3 - e_5 = -1 + 2 - 1 = 0$. Power: the sources supply $\mathbf{f}^{\mathsf T}\mathbf{x} = 5\cdot 3 + (-5)\cdot 0 = 15$, and the edges dissipate $\sum c_ke_k^2 = 4 + 3 + 4 + 3 + 1 = 15$.
>
> One more number: 5 units of current needed a potential difference of $x_1 - x_3 = 3$ between the terminals, so the whole network behaves like a single edge of resistance $3/5$.

The figure below draws this solution: each node carries its potential, and each edge carries an arrow in the direction the current actually flows, with its size.

<!-- visual:f7-4 -->

The **Potentials** tab of the explorer in Section 7.4 has a conductance control for each edge. Set the conductances to $(1, 3, 1, 3, 1)$ and the potentials to $(3, 1, 0, 2)$: the source readouts show $+5$ at node 1, $-5$ at node 3 and nothing at nodes 2 and 4, which is this example read backwards (choose potentials, see which sources hold them in place).

> **Beyond the course: the bridge, and counting trees with a determinant**
>
> Our graph is the classical *Wheatstone bridge*: current enters at node 1, leaves at node 3, and the diagonal edge 5 is the "bridge" between the two routes. Solving with letters instead of numbers (the verification script does this with SymPy) gives, for a source current $I$, a bridge current $y_5 = Ic_5(c_1c_3 - c_2c_4)/D$, where $D$ is the determinant of the grounded matrix. So no current crosses the bridge exactly when $c_1c_3 = c_2c_4$, the balance condition engineers use to measure an unknown resistance (Exercise 17). In Worked example 7.6, $c_1c_3 - c_2c_4 = 1 - 9 = -8$ and $D = 40$, so $y_5 = 5\cdot(-8)/40 = -1$.
>
> The determinant $D$ itself is remarkable. Expanding it gives a sum of eight products of three conductances, one product for each of the eight spanning trees of the graph (Worked example 7.3): $D = 3 + 9 + 3 + 3 + 1 + 9 + 9 + 3 = 40$. With all conductances equal to 1 the grounded $A^{\mathsf T}A$ has determinant 8, the number of spanning trees. This is Kirchhoff's *matrix-tree theorem*, which holds for every connected graph; its proof uses determinant tools from Chapter 10 and more.

## 7.9 Small worlds

Lecture 11 ends with a few minutes about a different question on a much bigger graph. Let every person in a country be a node, and join two people by an edge if they are friends. The *distance* between two people is the smallest number of edges on a path from one to the other. Strang illustrates with his own distance to a former US president, which he reckons is two (a college friend knows the president), and points out that every student in the room is therefore within three. How far apart can two people be? The phrase "six degrees of separation", which (as Strang notes) has served as the title of a film and of a book, expresses the belief that the answer is small, and the surprise of meeting a stranger on a plane with whom you share a friend is where the expression "it's a small world" comes from. The mathematical point Strang leaves his class with is that **a few shortcuts make distances come down dramatically**. The graph of the World Wide Web, with web pages as nodes and links as edges, is another graph that people would like to understand and model in this way.

> **Beyond the course: shortcuts in a ring**
>
> Put 12 people around a circle, each a friend of the two neighbours only: a ring graph with 12 nodes and 12 edges. Opposite people are 6 steps apart, and averaging over all pairs of different people gives a mean distance of $36/11 \approx 3.27$.
>
> Add one shortcut, between persons 1 and 7. The mean distance drops to $181/66 \approx 2.74$, but the largest distance is still 6: persons 4 and 10 gain nothing, since detouring through the shortcut costs $3 + 1 + 3 = 7$ steps.
>
> Add a second shortcut, between persons 4 and 10. Now the largest distance is 4 and the mean is $7/3 \approx 2.33$. Two extra edges out of fourteen cut the worst case by a third. In a population of millions the same effect, repeated, is what keeps the number of degrees of separation small.
>
> Linear algebra can measure distances too. Let $W$ be the *adjacency matrix* of a graph: $w_{ij} = 1$ when nodes $i$ and $j$ are joined, 0 otherwise. (For an incidence matrix $A$, $W$ is the degree matrix minus $A^{\mathsf T}A$.) The $(i, j)$ entry of $(I + W)^k$ is positive exactly when the distance from $i$ to $j$ is at most $k$, because it counts routes of $k$ steps in which each step either crosses an edge or stays put. So the largest distance in a graph is the smallest $k$ for which $(I + W)^k$ has no zero entries. The verification script confirms the distances above this way and by direct search.

The figure below shows the ring with its two shortcuts.

<!-- visual:f7-5 -->

## 7.10 Exercises

1. **(Computation)** The "kite" graph has nodes 1, 2, 3, 4 and edges $1 \to 2$, $1 \to 3$, $2 \to 3$, $3 \to 4$ (edges 1 to 4, in that order). (a) Write its 4 by 4 incidence matrix $A$. (b) Compute $A\mathbf{x}$ for $\mathbf{x} = (4, 1, 3, 0)$. (c) Find $N(A)$, the rank and the number of independent loops. Write down a loop vector $\boldsymbol{\ell}$ and check that $A^{\mathsf T}\boldsymbol{\ell} = \mathbf{0}$.
2. **(Computation)** List all spanning trees of the running example. Show directly that the rows of the tree $\{1, 3, 5\}$ are independent. (Beyond the course: compute the determinant of $A^{\mathsf T}A$ with the row and column of node 4 removed, and compare.)
3. **(Computation)** Row reduce $A^{\mathsf T}$ for the kite graph of Exercise 1. Which columns are pivot columns, which spanning tree do they form, and what is the special solution? Interpret it in the graph.
4. **(Computation)** For the running example, decide whether $\mathbf{b} = (2, 1, -3, 0, -2)$ and $\mathbf{c} = (1, 1, 1, 1, 1)$ are lists of potential differences. For the one that is, find the potentials with $x_4 = 0$.
5. **(Proof)** Show that for every incidence matrix $A$ and every $\mathbf{y}$ the components of $A^{\mathsf T}\mathbf{y}$ add up to zero, and interpret this physically. Deduce that $A^{\mathsf T}\mathbf{y} = \mathbf{f}$ has no solution unless $f_1 + \cdots + f_n = 0$, and explain why for a connected graph the condition is also sufficient.
6. **(Application)** (Adapted from Problem Set 5.) $A$ is the 16 by 10 incidence matrix of a connected graph. (a) How many columns of $A$ are independent? (b) What is $\dim N(A^{\mathsf T})$, and what does it count? (c) Which $\mathbf{f}$ make $A^{\mathsf T}\mathbf{y} = \mathbf{f}$ solvable? (d) What is the sum of the diagonal entries of $A^{\mathsf T}A$?
7. **(Computation)** (Adapted from Problem Set 4.) In the complete graph on nodes 1, 2, 3, 4 every pair of nodes is joined by an edge, directed from the smaller node number to the larger. (a) Write its 6 by 4 incidence matrix. (b) What is the largest number of independent rows, and why? (c) Write the rows for the edges $2 \to 3$, $2 \to 4$, $3 \to 4$ as combinations of the rows for $1 \to 2$, $1 \to 3$, $1 \to 4$. (d) How many sets of three rows are independent? Check Euler's formula.
8. **(Proof)** Use ranks to prove: (a) a connected graph with $n$ nodes has at least $n - 1$ edges; (b) if it has exactly $n - 1$ edges, it has no loops; (c) a graph with $n$ nodes, $n - 1$ edges and no loops is connected.
9. **(Proof)** Prove the remark in Lecture 12 that any $n - 1$ columns of the incidence matrix of a connected graph are independent.
10. **(Computation)** The kite graph of Exercise 1 has conductances $\mathbf{c} = (1, 1, 1, 3)$. One unit of current is fed in at node 1 and drawn out at node 4, which is grounded. Find $K = A^{\mathsf T}CA$, the potentials and the currents. Check the current law, the power balance, and the answer by combining resistances in series and in parallel.
11. **(Concept)** (Adapted from Problem Set 5.) Show that the equations $x_2 - x_1 = 1$, $x_3 - x_2 = 1$, $x_3 - x_1 = 3$ have no solution, by recognising them as potential differences on a graph. Find $\mathbf{y}$ with $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ and $\mathbf{y}^{\mathsf T}\mathbf{b} = 1$, and explain what that $\mathbf{y}$ does to the equations.
12. **(Computation)** Compute $A^{\mathsf T}A$ for the path graph with edges $1 \to 2$, $2 \to 3$, $3 \to 4$ and for the star graph with edges $1 \to 2$, $1 \to 3$, $1 \to 4$. Describe the pattern of the entries, check that the diagonal adds up to $2m$, and compare the path with the second-difference matrix of Chapter 3.
13. **(Proof)** Prove that $N(A^{\mathsf T}CA) = N(A)$ when every conductance is positive, so that $K$ has rank $n - 1$ for a connected graph. What can go wrong if one conductance is zero? Give an example with the kite graph.
14. **(Concept)** A graph consists of two separate triangles: nodes 1, 2, 3 with edges $1 \to 2$, $2 \to 3$, $1 \to 3$, and nodes 4, 5, 6 with edges $4 \to 5$, $5 \to 6$, $4 \to 6$. Find the rank of $A$, a basis for $N(A)$, a basis for $N(A^{\mathsf T})$, and the value of $n - m + (\text{independent loops})$.
15. **(Application)** (Beyond the course.) Eight people sit in a ring, each a friend of the two neighbours only. (a) What is the largest distance between two of them, and the mean distance over all pairs? (b) Add the friendship 1–5 and recompute. (c) Add also the friendship 3–7 and recompute.
16. **(Application)** Lecture 12 compares the arbitrary constant in potentials with ranking football teams. Three teams play three games: team 2 beats team 1 by 3 points, team 3 beats team 2 by 1 point, and team 3 beats team 1 by 2 points. We want ratings with (winner's rating) − (loser's rating) = (winning margin) in every game. (a) Write the system as $A\mathbf{x} = \mathbf{b}$ with an incidence matrix. (b) Show that no exact ratings exist. (c) Why can ratings never be determined better than up to an added constant? (d) Find all ratings if the third margin had been 4 points.
17. **(Proof)** (Beyond the course.) In the running example, feed a current $I > 0$ into node 1 and draw it out at node 3, with every conductance positive. Prove that no current flows on edge 5 if and only if $c_1c_3 = c_2c_4$.

### Solutions

> **Solution 7.1**
>
> (a) Row $k$ has $-1$ at the start and $+1$ at the end of edge $k$: $A = \begin{bmatrix} -1 & 1 & 0 & 0\\ -1 & 0 & 1 & 0\\ 0 & -1 & 1 & 0\\ 0 & 0 & -1 & 1\end{bmatrix}$.
>
> (b) $A\mathbf{x} = (x_2 - x_1,\ x_3 - x_1,\ x_3 - x_2,\ x_4 - x_3) = (1 - 4,\ 3 - 4,\ 3 - 1,\ 0 - 3) = (-3, -1, 2, -3)$.
>
> (c) The graph is connected (edges 1, 3, 4 form the path $1 - 2 - 3 - 4$), so by Theorem 7.1 $N(A)$ is the line of multiples of $(1, 1, 1, 1)$ and $r = 3$. The number of independent loops is $m - r = 4 - 3 = 1$. The loop $1 \to 2 \to 3 \to 1$ uses edge 1 and edge 3 along their arrows and edge 2 (which points from 1 to 3) against its arrow, so $\boldsymbol{\ell} = (1, -1, 1, 0)$. The columns of $A$ give $A^{\mathsf T}\mathbf{y} = (-y_1 - y_2,\ y_1 - y_3,\ y_2 + y_3 - y_4,\ y_4)$, and for $\boldsymbol{\ell}$ this is $(-1 + 1,\ 1 - 1,\ -1 + 1 - 0,\ 0) = \mathbf{0}$. Euler: $4 - 4 + 1 = 1$.
>
> Edge 4 lies on no loop. The node 4 equation reads $y_4 = 0$, so every current pattern obeying the current law (with no sources) leaves the "tail" of the kite empty.

> **Solution 7.2**
>
> A spanning tree has $n - 1 = 3$ edges and no loop. There are $\binom{5}{3} = 10$ sets of three edges; the only loops of length three are the triangles $\{1, 4, 5\}$ and $\{2, 3, 5\}$, so the spanning trees are the other eight: $\{1, 2, 3\}$, $\{1, 2, 4\}$, $\{1, 2, 5\}$, $\{1, 3, 4\}$, $\{1, 3, 5\}$, $\{2, 3, 4\}$, $\{2, 4, 5\}$, $\{3, 4, 5\}$. (No loop has four edges inside a three-edge set, so nothing else is excluded.)
>
> For $\{1, 3, 5\}$ the rows are $(-1, 1, 0, 0)$, $(0, 0, -1, 1)$, $(0, -1, 0, 1)$. Suppose $c_1(\text{row } 1) + c_3(\text{row } 3) + c_5(\text{row } 5) = \mathbf{0}$. Column 1 gives $-c_1 = 0$; column 3 gives $-c_3 = 0$; then column 2 gives $c_1 - c_5 = 0$, so $c_5 = 0$. The rows are independent. (Nodes 1 and 3 are leaves of this tree, which is exactly the argument in the proof of Theorem 7.3.)
>
> Beyond the course: deleting row 4 and column 4 of $A^{\mathsf T}A$ leaves $\begin{bmatrix} 2 & -1 & 0\\ -1 & 3 & -1\\ 0 & -1 & 2\end{bmatrix}$, whose determinant is $2(3\cdot 2 - 1) - (-1)\big((-1)\cdot 2 - 0\big) = 10 - 2 = 8$, the number of spanning trees.

> **Solution 7.3**
>
> $A^{\mathsf T} = \begin{bmatrix} -1 & -1 & 0 & 0\\ 1 & 0 & -1 & 0\\ 0 & 1 & 1 & -1\\ 0 & 0 & 0 & 1\end{bmatrix}$ (the columns are edges, the rows are nodes).
>
> Add row 1 to row 2: $(0, -1, -1, 0)$. Add this new row 2 to row 3: $(0, 0, 0, -1)$. Add this new row 3 to row 4: $(0, 0, 0, 0)$. Multiply rows 1, 2, 3 by $-1$, then subtract row 2 from row 1: $R = \begin{bmatrix} 1 & 0 & -1 & 0\\ 0 & 1 & 1 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 0 & 0\end{bmatrix}$.
>
> The pivot columns are 1, 2, 4: the edges $1 \to 2$, $1 \to 3$, $3 \to 4$, a spanning tree. The free variable is $y_3$; setting $y_3 = 1$, the rows of $R$ give $y_1 = 1$, $y_2 = -1$, $y_4 = 0$. The special solution $(1, -1, 1, 0)$ is the loop of Solution 7.1: one unit of current on the non-tree edge $2 \to 3$, returned to node 2 through the tree along $3 \to 1 \to 2$.

> **Solution 7.4**
>
> Test the basis loops of Theorem 7.5. For $\mathbf{b}$: $b_1 + b_4 + b_5 = 2 + 0 - 2 = 0$ and $b_2 + b_3 - b_5 = 1 - 3 + 2 = 0$. Both vanish, so $\mathbf{b} = A\mathbf{x}$ for some $\mathbf{x}$.
>
> With $x_4 = 0$, walk the tree backwards. Edge 3: $x_4 - x_3 = -3$, so $x_3 = 3$. Edge 2: $x_3 - x_2 = 1$, so $x_2 = 2$. Edge 1: $x_2 - x_1 = 2$, so $x_1 = 0$. Check the non-tree edges: edge 4 needs $x_1 - x_4 = 0$ and edge 5 needs $x_4 - x_2 = -2$; both hold. So $\mathbf{x} = (0, 2, 3, 0)$, plus any constant vector.
>
> For $\mathbf{c}$: $c_1 + c_4 + c_5 = 3 \neq 0$. No potentials produce $\mathbf{c}$: around the triangle $1 \to 2 \to 4 \to 1$ the potential would rise by 3 and still return to its starting value.

> **Solution 7.5**
>
> The sum of the components of any vector $\mathbf{v}$ is $(1, 1, \ldots, 1)^{\mathsf T}\mathbf{v}$. So the sum for $A^{\mathsf T}\mathbf{y}$ is $(1, \ldots, 1)^{\mathsf T}A^{\mathsf T}\mathbf{y} = \big(A(1, \ldots, 1)\big)^{\mathsf T}\mathbf{y} = \mathbf{0}^{\mathsf T}\mathbf{y} = 0$, using $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$ and the fact that every row of $A$ adds to zero.
>
> Physically, each current $y_k$ appears twice in $A^{\mathsf T}\mathbf{y}$: as $+y_k$ at the node where edge $k$ ends and as $-y_k$ at the node where it starts. The edges only move current from one node to another, so the net amounts delivered to all the nodes add up to zero.
>
> If $A^{\mathsf T}\mathbf{y} = \mathbf{f}$, then $f_1 + \cdots + f_n$ is the sum of the components of $A^{\mathsf T}\mathbf{y}$, which is 0. Conversely, for a connected graph Section 7.5 showed that $C(A^{\mathsf T})$ is exactly the set of vectors whose components add to zero, so every such $\mathbf{f}$ equals $A^{\mathsf T}\mathbf{y}$ for some $\mathbf{y}$.

> **Solution 7.6**
>
> (a) The graph has $n = 10$ nodes and $m = 16$ edges. Being connected, $r = n - 1 = 9$, so 9 columns are independent (in fact any 9, by Exercise 9).
>
> (b) $\dim N(A^{\mathsf T}) = m - r = 16 - 9 = 7$, the number of independent loops. Euler's formula checks: $10 - 16 + 7 = 1$.
>
> (c) Exactly those with $f_1 + \cdots + f_{10} = 0$ (Exercise 5).
>
> (d) The $(j, j)$ entry of $A^{\mathsf T}A$ is column $j$ of $A$ dotted with itself, $\sum_k a_{kj}^2$, which counts the edges at node $j$: the degree. Every edge has two ends, so the degrees add up to $2m = 32$. (Problem Set 5 asks the same questions for a 12 by 9 matrix, where the answers are 8 and 24.)

> **Solution 7.7**
>
> (a) With edges in the order $1 \to 2$, $1 \to 3$, $1 \to 4$, $2 \to 3$, $2 \to 4$, $3 \to 4$, the rows are $(-1, 1, 0, 0)$, $(-1, 0, 1, 0)$, $(-1, 0, 0, 1)$, $(0, -1, 1, 0)$, $(0, -1, 0, 1)$, $(0, 0, -1, 1)$. (Problem Set 4 lists the negatives of these six vectors, which is the same graph with every arrow reversed.)
>
> (b) The graph is connected, so $r = n - 1 = 3$: at most three rows are independent. Three are: the edges $1 \to 2$, $1 \to 3$, $1 \to 4$ form a tree (a star at node 1).
>
> (c) $(0, -1, 1, 0) = (-1, 0, 1, 0) - (-1, 1, 0, 0)$, $(0, -1, 0, 1) = (-1, 0, 0, 1) - (-1, 1, 0, 0)$ and $(0, 0, -1, 1) = (-1, 0, 0, 1) - (-1, 0, 1, 0)$. Each identity is a triangle: for instance the loop $1 \to 2 \to 3 \to 1$ says row$(1 \to 2)$ + row$(2 \to 3)$ − row$(1 \to 3)$ = 0.
>
> (d) A set of three rows is dependent exactly when its edges contain a loop (Theorem 7.3), and three edges can only contain a triangle. The complete graph has 4 triangles (leave out any one node), so $\binom{6}{3} - 4 = 20 - 4 = 16$ sets of three rows are independent: these are the 16 spanning trees. Euler: $n - m + (m - r) = 4 - 6 + 3 = 1$.

> **Solution 7.8**
>
> (a) For a connected graph $r = n - 1$ (Theorem 7.1). The rank never exceeds the number of rows, so $n - 1 \le m$.
>
> (b) If $m = n - 1$, the number of independent loops is $m - r = 0$, so $N(A^{\mathsf T}) = \{\mathbf{0}\}$. Every loop vector is a nonzero vector of $N(A^{\mathsf T})$ (Theorem 7.2), so there is no loop.
>
> (c) With no loops, the $m = n - 1$ rows are independent (Theorem 7.3), so $r = n - 1$. By Section 7.3, $r = n - (\text{number of pieces})$, so there is exactly one piece: the graph is connected.

> **Solution 7.9**
>
> Delete column $j$. A combination of the remaining columns with coefficients $x_i$ ($i \neq j$) equal to zero is the same as $A\mathbf{x} = \mathbf{0}$ for the vector $\mathbf{x}$ with those entries and $x_j = 0$. By Theorem 7.1 $\mathbf{x}$ is constant; one of its entries is 0, so all are 0. Every coefficient vanishes, so the $n - 1$ remaining columns are independent.

> **Solution 7.10**
>
> The diagonal of $K$ adds the conductances at each node: node 1 has edges 1, 2, so $1 + 1 = 2$; node 2 has edges 1, 3, so 2; node 3 has edges 2, 3, 4, so $1 + 1 + 3 = 5$; node 4 has edge 4, so 3. Off the diagonal: $-c_1 = -1$ at $(1, 2)$, $-c_2 = -1$ at $(1, 3)$, $-c_3 = -1$ at $(2, 3)$, $-c_4 = -3$ at $(3, 4)$. So $K = \begin{bmatrix} 2 & -1 & -1 & 0\\ -1 & 2 & -1 & 0\\ -1 & -1 & 5 & -3\\ 0 & 0 & -3 & 3\end{bmatrix}$.
>
> Ground node 4 and use $\mathbf{f} = (1, 0, 0, -1)$: $2x_1 - x_2 - x_3 = 1$, $-x_1 + 2x_2 - x_3 = 0$, $-x_1 - x_2 + 5x_3 = 0$. The second equation gives $x_1 = 2x_2 - x_3$; substituting into the third gives $-3x_2 + 6x_3 = 0$, so $x_2 = 2x_3$ and $x_1 = 3x_3$. The first equation becomes $6x_3 - 2x_3 - x_3 = 3x_3 = 1$. So $\mathbf{x} = (1, \tfrac23, \tfrac13, 0)$.
>
> Differences $\mathbf{e} = A\mathbf{x} = (-\tfrac13, -\tfrac23, -\tfrac13, -\tfrac13)$ and currents $\mathbf{y} = -C\mathbf{e} = (\tfrac13, \tfrac23, \tfrac13, 1)$, all positive: current flows along every arrow.
>
> Current law: node 1 sends out $\tfrac13 + \tfrac23 = 1$, the unit fed in; node 2 receives $\tfrac13$ and passes on $\tfrac13$; node 3 receives $\tfrac23 + \tfrac13 = 1$ and passes 1 to node 4, where it is drawn out. Power: $\mathbf{f}^{\mathsf T}\mathbf{x} = 1\cdot 1 + (-1)\cdot 0 = 1$ and $\sum c_ke_k^2 = \tfrac19 + \tfrac49 + \tfrac19 + 3\cdot\tfrac19 = 1$.
>
> Resistances: edges 1 and 3 in series give $1 + 1 = 2$; in parallel with edge 2 (resistance 1) that gives $\frac{2\cdot 1}{2 + 1} = \tfrac23$; edge 4 (resistance $\tfrac13$) in series adds up to $\tfrac23 + \tfrac13 = 1$. A unit current through resistance 1 needs a potential difference of 1, matching $x_1 - x_4 = 1$.

> **Solution 7.11**
>
> The equations say "potential at the end minus potential at the start" for the edges $1 \to 2$, $2 \to 3$, $1 \to 3$ of a triangle: $A = \begin{bmatrix} -1 & 1 & 0\\ 0 & -1 & 1\\ -1 & 0 & 1\end{bmatrix}$ and $\mathbf{b} = (1, 1, 3)$. The loop $1 \to 2 \to 3 \to 1$ has loop vector $\boldsymbol{\ell} = (1, 1, -1)$, and $\boldsymbol{\ell}^{\mathsf T}\mathbf{b} = 1 + 1 - 3 = -1 \neq 0$. By the voltage law (Theorem 7.5) $\mathbf{b}$ is not in $C(A)$: no solution.
>
> Take $\mathbf{y} = -\boldsymbol{\ell} = (-1, -1, 1)$. Then $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ (a loop vector, Theorem 7.2) and $\mathbf{y}^{\mathsf T}\mathbf{b} = -1 - 1 + 3 = 1$. Multiplying the three equations by $-1$, $-1$, $1$ and adding gives $-(x_2 - x_1) - (x_3 - x_2) + (x_3 - x_1) = 0$ on the left and $1$ on the right: the impossible equation $0 = 1$. Chapter 8 shows that every unsolvable system has such a $\mathbf{y}$ (Fredholm's alternative, the subject of this problem in Problem Set 5).

> **Solution 7.12**
>
> Path: $A = \begin{bmatrix} -1 & 1 & 0 & 0\\ 0 & -1 & 1 & 0\\ 0 & 0 & -1 & 1\end{bmatrix}$ and $A^{\mathsf T}A = \begin{bmatrix} 1 & -1 & 0 & 0\\ -1 & 2 & -1 & 0\\ 0 & -1 & 2 & -1\\ 0 & 0 & -1 & 1\end{bmatrix}$.
>
> Star: $A = \begin{bmatrix} -1 & 1 & 0 & 0\\ -1 & 0 & 1 & 0\\ -1 & 0 & 0 & 1\end{bmatrix}$ and $A^{\mathsf T}A = \begin{bmatrix} 3 & -1 & -1 & -1\\ -1 & 1 & 0 & 0\\ -1 & 0 & 1 & 0\\ -1 & 0 & 0 & 1\end{bmatrix}$.
>
> Pattern (Section 7.8): the diagonal holds the degrees, an off-diagonal entry is $-1$ when the two nodes are joined and 0 otherwise, and every row adds to zero, so $(1, 1, 1, 1)$ is in the nullspace. Each graph has $m = 3$ edges, and the traces are $1 + 2 + 2 + 1 = 6$ and $3 + 1 + 1 + 1 = 6$, both $2m$.
>
> The path matrix has the rows $-1, 2, -1$ of the second-difference matrix $K$ of Chapter 3 in its middle, but its corner entries are 1 instead of 2: the end nodes of the path have only one neighbour. The second-difference matrix of Chapter 3 is invertible; this one is singular, because nothing is grounded.

> **Solution 7.13**
>
> If $A\mathbf{x} = \mathbf{0}$ then $K\mathbf{x} = A^{\mathsf T}C(A\mathbf{x}) = \mathbf{0}$, so $N(A) \subseteq N(K)$. Conversely, if $K\mathbf{x} = \mathbf{0}$ then $0 = \mathbf{x}^{\mathsf T}K\mathbf{x} = \sum_k c_ke_k^2$ with $\mathbf{e} = A\mathbf{x}$ (Theorem 7.7). Each term is $\ge 0$ and each $c_k > 0$, so every $e_k = 0$, that is $A\mathbf{x} = \mathbf{0}$. Hence $N(K) = N(A)$. For a connected graph this is the line of constants, and $K$ ($n$ by $n$) has rank $n - 1$.
>
> If $c_k = 0$ the term $c_ke_k^2$ drops out, and the argument only forces $e_j = 0$ on the edges with positive conductance. $K$ is then the matrix of the graph with edge $k$ removed. If removing that edge disconnects the graph, $N(K)$ becomes two-dimensional. Example: in the kite with $c_4 = 0$, node 4 is cut off, and $\mathbf{x} = (0, 0, 0, 1)$ satisfies $K\mathbf{x} = \mathbf{0}$ (column 4 of $K$ is zero) although $A\mathbf{x} = (0, 0, 0, 1) \neq \mathbf{0}$.

> **Solution 7.14**
>
> Ordering the nodes and edges as given, $A$ is block diagonal with two copies of the 3 by 3 triangle matrix $\begin{bmatrix} -1 & 1 & 0\\ 0 & -1 & 1\\ -1 & 0 & 1\end{bmatrix}$, each of rank 2. So $r = 4$.
>
> $N(A)$ has dimension $n - r = 6 - 4 = 2$, one constant per piece, with basis $(1, 1, 1, 0, 0, 0)$ and $(0, 0, 0, 1, 1, 1)$.
>
> $N(A^{\mathsf T})$ has dimension $m - r = 6 - 4 = 2$, one loop per triangle: $(1, 1, -1, 0, 0, 0)$ and $(0, 0, 0, 1, 1, -1)$.
>
> Then $n - m + (\text{loops}) = 6 - 6 + 2 = 2$, the number of connected pieces, as Section 7.7 predicts.

> **Solution 7.15**
>
> (a) From any person, the other seven are at distances 1, 1, 2, 2, 3, 3, 4, with sum 16. The largest distance is 4 (opposite seats) and the mean over all $8\cdot 7 = 56$ ordered pairs is $8\cdot 16/56 = 16/7 \approx 2.29$.
>
> (b) With the friendship 1–5 the largest distance is still 4: persons 3 and 7 are 4 apart around the ring, and through the shortcut $3 \to 2 \to 1 \to 5 \to 6 \to 7$ takes 5 steps. Distance sums: persons 1 and 5 have $3\cdot 1 + 4\cdot 2 = 11$; persons 2, 4, 6, 8 have $1 + 1 + 2 + 2 + 2 + 3 + 3 = 14$; persons 3 and 7 have $1 + 1 + 2 + 2 + 3 + 3 + 4 = 16$. The total is $2\cdot 11 + 4\cdot 14 + 2\cdot 16 = 110$, so the mean is $110/56 = 55/28 \approx 1.96$.
>
> (c) With 3–7 as well, persons 1, 3, 5, 7 each have three friends and everyone else within 2: sum $3 + 8 = 11$. Persons 2, 4, 6, 8 have distances 1, 1, 2, 2, 2, 2, 3 (for person 2, person 6 is the one at distance 3): sum 13. The largest distance is 3 and the mean is $(4\cdot 11 + 4\cdot 13)/56 = 96/56 = 12/7 \approx 1.71$.

> **Solution 7.16**
>
> (a) Each game is an edge from the loser to the winner, and its equation is $x_{\text{winner}} - x_{\text{loser}} = \text{margin}$. With edges $1 \to 2$, $2 \to 3$, $1 \to 3$: $A = \begin{bmatrix} -1 & 1 & 0\\ 0 & -1 & 1\\ -1 & 0 & 1\end{bmatrix}$, $\mathbf{x} = (x_1, x_2, x_3)$, $\mathbf{b} = (3, 1, 2)$.
>
> (b) The loop $1 \to 2 \to 3 \to 1$ has $\boldsymbol{\ell} = (1, 1, -1)$ and $\boldsymbol{\ell}^{\mathsf T}\mathbf{b} = 3 + 1 - 2 = 2 \neq 0$. By the voltage law no exact ratings exist: the results "2 beats 1 by 3" and "3 beats 2 by 1" predict that 3 beats 1 by 4, not 2.
>
> (c) $N(A)$ is the line of constant vectors: adding the same number to every rating changes no predicted margin, so the margins can never fix that number.
>
> (d) With $\mathbf{b} = (3, 1, 4)$ the loop test gives $3 + 1 - 4 = 0$. Fix $x_1 = 0$: then $x_2 = 3$ and $x_3 = x_2 + 1 = 4$. All ratings are $(0, 3, 4) + c(1, 1, 1)$. For the inconsistent data of (b), Chapter 8 finds the best possible ratings.

> **Solution 7.17**
>
> Ground node 3, so $x_3 = 0$. With physical signs, the current from node 1 to node 2 on edge 1 is $c_1(x_1 - x_2)$, from node 2 to node 3 on edge 2 is $c_2x_2$, from node 4 to node 3 on edge 3 is $c_3x_4$, from node 1 to node 4 on edge 4 is $c_4(x_1 - x_4)$, and from node 4 to node 2 on edge 5 is $c_5(x_4 - x_2)$.
>
> Suppose no current flows on edge 5, so $x_2 = x_4 = u$. Balance at node 2 (no source) gives $c_1(x_1 - u) = c_2u$, and balance at node 4 gives $c_4(x_1 - u) = c_3u$. Neither side can be zero: if $u = 0$ the first equation forces $x_1 = 0$, so all potentials vanish and no current flows at all, contradicting $I > 0$; if $x_1 = u$ the first equation forces $u = 0$, the same contradiction. Dividing the two equations gives $c_1/c_4 = c_2/c_3$, that is $c_1c_3 = c_2c_4$.
>
> Conversely, suppose $c_1c_3 = c_2c_4$. Try $x_3 = 0$, $x_1 = t$ and $x_2 = x_4 = u$ with $u = tc_1/(c_1 + c_2)$. Node 2 balances, because $c_1(t - u) = tc_1c_2/(c_1 + c_2) = c_2u$. Node 4 needs $u = tc_4/(c_3 + c_4)$, and indeed $c_1/(c_1 + c_2) = c_4/(c_3 + c_4)$ is equivalent to $c_1c_3 + c_1c_4 = c_1c_4 + c_2c_4$, our assumption. Edge 5 carries nothing since $x_2 = x_4$. The current leaving node 1 is $(c_1 + c_4)(t - u) = tc_2(c_1 + c_4)/(c_1 + c_2)$, which equals $I$ for $t = I(c_1 + c_2)/\big(c_2(c_1 + c_4)\big)$. Node 3 then balances automatically, because the net inflows at all nodes add to zero (Exercise 5). So these potentials solve the grounded equations, and by Theorem 7.7 the solution is unique: the bridge current is zero. ∎
>
> The general formula quoted in Section 7.8, $y_5 = Ic_5(c_1c_3 - c_2c_4)/D$ with $D$ the determinant of the grounded matrix, contains the same factor $c_1c_3 - c_2c_4$.

## 7.11 Summary

A directed graph with $n$ nodes and $m$ edges is recorded by its $m$ by $n$ incidence matrix: each row has $-1$ at the start of its edge and $+1$ at the end. Multiplying by $A$ turns potentials at the nodes into potential differences across the edges; multiplying by $A^{\mathsf T}$ turns currents on the edges into net inflows at the nodes.

All four fundamental subspaces have a meaning in the graph. For a connected graph the nullspace is the line of constant potentials, so the rank is $n - 1$ and one node must be grounded. The left nullspace holds the currents that obey Kirchhoff's current law, and loop currents form a basis of it, $m - n + 1$ of them. The row space has the rows of any spanning tree as a basis, and a set of rows is independent exactly when its edges contain no loop. The column space holds the lists of differences that obey Kirchhoff's voltage law. The dimension count $m - r = m - n + 1$ is Euler's formula. With Ohm's law in the middle, the three steps combine into $A^{\mathsf T}CA\mathbf{x} = \mathbf{f}$, a symmetric system that becomes invertible once a node is grounded.

- Row $k$ of $A$: $-1$ at the start node, $+1$ at the end node. $A\mathbf{x}$ = potential differences; $A^{\mathsf T}\mathbf{y}$ = inflow minus outflow at each node.
- Connected graph: $N(A)$ = constant vectors, $r = n - 1$; in general $\dim N(A)$ = number of pieces.
- Current law $A^{\mathsf T}\mathbf{y} = \mathbf{0}$: basis of $m - n + 1$ loop currents, one for each edge outside a spanning tree.
- Independent rows ⇔ no loops; spanning-tree rows are a basis of $C(A^{\mathsf T})$; $A^{\mathsf T}\mathbf{y} = \mathbf{f}$ is solvable ⇔ $f_1 + \cdots + f_n = 0$.
- Voltage law: $\mathbf{b}$ is in $C(A)$ ⇔ the signed sum of $\mathbf{b}$ around every loop is zero.
- Euler's formula: nodes − edges + independent loops = 1 (the number of pieces, in general).
- Networks: $\mathbf{e} = A\mathbf{x}$, $\mathbf{y} = -C\mathbf{e}$, $A^{\mathsf T}\mathbf{y} = -\mathbf{f}$, so $A^{\mathsf T}CA\mathbf{x} = \mathbf{f}$; $K = A^{\mathsf T}CA$ is symmetric with $\mathbf{x}^{\mathsf T}K\mathbf{x} = \sum c_ke_k^2$, and grounding one node makes it invertible.

## Sources

- MIT OpenCourseWare, 18.06 Linear Algebra, Spring 2010, Prof. Gilbert Strang: [course home page](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/). Licensed CC BY-NC-SA.
- 18.06 Lecture 12 (video transcript): matrices that come from applications; the incidence matrix of a directed graph with four nodes and five edges; loops and dependent rows; the nullspace as constant potentials, the arbitrary constant (temperature, the constant of integration, ranking teams) and grounding a node; rank $n - 1$; $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ as Kirchhoff's current law and balance law; loop currents as a basis of the left nullspace; pivot columns of $A^{\mathsf T}$ forming a tree; Euler's formula from $m - r$; the framework $\mathbf{e} = A\mathbf{x}$, $\mathbf{y} = C\mathbf{e}$, $A^{\mathsf T}\mathbf{y} = \mathbf{f}$ and the symmetry of $A^{\mathsf T}CA$.
- 18.06 Lecture 11 (video transcript), final minutes: graphs as nodes and edges, the friendship graph, distances, six degrees of separation, the effect of a few shortcuts, and the graph of the web.
- 18.06 Problem Set 5 solutions: Section 8.2 problem 13 (the network equation $A^{\mathsf T}CA\mathbf{x} = \mathbf{f}$ with $\mathbf{y} = -CA\mathbf{x}$, which fixes the sign convention used here) and problem 17 (rank, solvability of $A^{\mathsf T}\mathbf{y} = \mathbf{f}$ and the trace of $A^{\mathsf T}A$ for a 12 by 9 incidence matrix), adapted in Exercise 6; Section 4.1 problem 7 (Fredholm's alternative for three difference equations), adapted in Exercise 11.
- 18.06 Problem Set 4 solutions: Section 3.5 problem 2 (the six vectors that are the rows of the complete graph on four nodes), adapted in Exercise 7; Section 3.6 problems 11 and 24 (nonzero solutions of $A^{\mathsf T}\mathbf{y} = \mathbf{0}$ when $r < m$, and solvability of $A^{\mathsf T}\mathbf{y} = \mathbf{d}$ for $\mathbf{d}$ in the row space), used in Sections 7.4 and 7.5.
- ZoomNotes for Linear Algebra (Gilbert Strang), Section 3.6 "Graphs, Incidence Matrices, and Kirchhoff's Laws": the dimensions of the four subspaces of an incidence matrix, the voltage law for the column space, the current law for the left nullspace, and spanning trees for the row space.
- The course outline also lists Exam 2 (Quiz 2) for this chapter; Quiz 2 contains no question on graphs or networks, so it is used in Chapters 8 and 9 instead.
- Author-created material, not from the course: the running graph, the kite, the grid and every numerical example and exercise other than those marked as adapted; the proofs of Theorems 7.1 to 7.7 as written (in particular the leaf argument for Theorem 7.3, the tree basis of loops and the dimension proof of the voltage law); the landscape analogy; and the passages marked "Beyond the course" (polyhedra, the Wheatstone bridge and the matrix-tree theorem, shortcuts in a ring, adjacency matrices).
