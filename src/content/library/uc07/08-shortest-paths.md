## 8.1 Finding the best route when there are too many routes

A delivery van leaves a depot and must reach one of a hundred customers. Between the depot and any customer there are thousands of possible sequences of roads. Which sequence is shortest? A navigation app answers this question millions of times a day, an internet router answers it for every packet that crosses a network, and a logistics planner answers it before every dispatch. The answer cannot come from trying every route: Section 8.5 shows that a map with only forty-one towns can hide more than a trillion routes between two of them.

The previous chapters solved decision problems with linear programs, and the integer-programming lectures showed that adding "whole number" requirements makes problems much harder. This chapter starts a different family: **network optimization**. The data are no longer a matrix of coefficients but a picture of things (towns, computers, jobs) joined by links (roads, cables, precedence). Lecture 15 of 15.053 says that such models "can be solved much faster than other LPs", and it names applications in industrial logistics and supply-chain management. The lecture opens with vocabulary, then computer representations, then a short detour into Euler's bridges of Königsberg, and finally the problem that is the real subject of this chapter: **the shortest path problem**, solved by **Dijkstra's algorithm**.

The plan is:

- Sections 8.2 to 8.4 give the language: networks, paths, cycles, walks, trees, connectivity, degrees, and two ways to store a network in a computer. Euler's theorem on closed walks is included because the course lists it with the vocabulary.
- Sections 8.5 to 8.9 state the shortest path problem, derive the single idea behind every shortest-path algorithm, state Dijkstra's algorithm, prove it correct, and show how it produces a whole tree of best routes at once.
- Sections 8.10 and 8.11 discuss cost, limitations and common modeling tricks. Section 8.12 shows how the course tests the material. Exercises with full solutions follow.

> **A warning about words.** The lecture itself stresses that network terminology "is not (and never will be) standardized". What this chapter calls an *arc* other books call an *edge* or a *directed edge*, and a *network* may be called a *graph* or a *digraph*. Always check the definitions of the book you are reading.

## 8.2 The language of networks

### Nodes and arcs

A **network** is a pair $G = (N, A)$. The set $N$ is the set of **nodes** (also called vertices). The set $A$ is the set of **arcs**, and each arc is an ordered pair $(i, j)$ of nodes: it leaves node $i$ and enters node $j$. Node $i$ is the **tail** of the arc and node $j$ is its **head**. In a picture an arc is an arrow from $i$ to $j$.

The lecture's small example has $N = \{1, 2, 3, 4\}$ and $A = \{(1,2), (1,3), (3,2), (3,4), (2,4)\}$. Five arrows join four nodes. In an **undirected** network the connections have no direction: a link between $i$ and $j$ can be used both ways, and we write it $\{i, j\}$ or just $(i, j)$ with the understanding that $(i, j)$ and $(j, i)$ are the same link. Roads are undirected unless a street is one-way, and hyperlinks between web pages are directed.

Two arcs may join the same pair of nodes (two bridges between the same two land masses). Such arcs are called *parallel*. When we need to tell them apart we name them, as the lecture does with the letters $a, b, c, \ldots$ on its pictures, and a path is then written with its arcs as well as its nodes (the lecture writes $5, c, 2, b, 3, e, 4$), because two routes through the same nodes along different parallel arcs are different routes.

Each node can have **out-arcs** (arcs that leave it) and **in-arcs** (arcs that enter it). In a directed network the **out-degree** of a node counts its out-arcs and the **in-degree** counts its in-arcs. In an undirected network the **degree** of a node is the number of links incident to it.

### Paths, cycles, walks

Networks are for getting from one place to another, so the central objects are sequences of nodes.

- A **path** is a sequence of distinct nodes $v_1, v_2, \ldots, v_k$ in which each consecutive pair is joined by an arc, and *directions are ignored*. The lecture's example is the path $5, 2, 3, 4$ in a picture where arcs may be traversed either way.
- A **directed path** is a path in which every arc is traversed in its own direction: for each consecutive pair, $(v_t, v_{t+1})$ is an arc. Directions matter. Whenever this chapter says "path" in connection with shortest paths, it means a directed path.
- A **cycle** is a path with at least two nodes except that the last node equals the first, with directions ignored; the arcs it uses must be different arcs, so going out along a link and straight back along the *same* link is not a cycle (going out and back along two parallel arcs is). A **directed cycle** is the same thing with directions respected, for instance $1, 2, 3, 4, 1$ in a ring of four one-way arcs.
- A **walk** is like a path but is allowed to repeat nodes and arcs. A walk is **closed** if its first and last nodes coincide. The lecture's example of a directed walk is $1, 2, 3, 5, 4, 2, 3, 5$, which visits $2$, $3$ and $5$ twice. A closed walk is a cycle except that it may repeat nodes and arcs.

The words are summarized in the table. "Repeats allowed" means that a node or arc may appear more than once.

| Object | Repeats allowed? | Must respect arc direction? | Closed? |
|---|---|---|---|
| Path | no | no | no |
| Directed path | no | yes | no |
| Cycle | only first = last | no | yes |
| Directed cycle | only first = last | yes | yes |
| Walk | yes | (directed walk: yes) | may be |

> **Worked example 8.1: sorting sequences**
>
> Let $G$ have nodes $1, \ldots, 5$ and arcs $(1,2), (2,3), (3,1), (3,4), (4,5), (5,3), (2,5)$. Classify each node sequence.
>
> (a) $1, 2, 3, 4, 5$: the arcs $(1,2), (2,3), (3,4), (4,5)$ all exist and no node repeats, so this is a directed path.
>
> (b) $1, 2, 3, 1$: the arcs $(1,2), (2,3), (3,1)$ exist, only the first and last nodes coincide, so it is a directed cycle.
>
> (c) $2, 3, 4, 5, 3, 1$: the arcs $(2,3), (3,4), (4,5), (5,3), (3,1)$ all exist, but node $3$ appears twice. It is a directed walk, not a path. It is not closed because it starts at $2$ and ends at $1$.
>
> (d) $1, 3, 2$: the arc $(1,3)$ does not exist, but $(3,1)$ does, and $(3,2)$ does not exist but $(2,3)$ does. Ignoring directions this is a path. It is not a directed path, because both arcs would have to be traversed backwards.
>
> (e) $3, 4, 5, 3$: arcs $(3,4), (4,5), (5,3)$ exist and only the ends coincide: a directed cycle.

### Connectedness and components

An undirected network is **connected** if every node can be reached from every other node by a path. A directed network is called connected if its undirected version (forget the arrowheads) is connected. This is a weak notion: the lecture points out a directed network that is connected even though no directed path joins nodes $2$ and $5$.

If a network is not connected it splits into **components**, the maximal connected pieces. The lecture's example has two components. The lecture promises "simple efficient procedures" for testing connectedness and notes that the general algorithm it develops later does the job. We will see in Sections 8.8 and 8.11 that Dijkstra's algorithm reaches exactly the nodes that can be reached by a directed path from the origin. Run on the undirected version of a network (each link replaced by two opposite arcs, all lengths $1$, say), it therefore reaches every node exactly when the network is connected, which is such a test.

### Trees

A **spanning tree** is a connected subset of a network that includes all nodes but contains no cycle (directions ignored). Three facts about trees are used below; each has a short reason.

- *Removing any arc of a tree disconnects it.* If the two ends of the removed arc could still be joined by a path, that path together with the arc would be a cycle.
- *A tree on $n$ nodes has exactly $n - 1$ arcs.* Follow a path in the tree for as long as possible without repeating a node. Its last node touches only one arc of the tree, since another arc would lead either to a new node (so the path could go on) or back to a node of the path (a cycle). Delete that node and its arc: what remains is a tree on $n - 1$ nodes. Repeating this until one node is left removes one arc per deleted node, $n - 1$ arcs in all.
- *Every connected network contains a spanning tree.* While some cycle remains, delete one of its arcs; the network stays connected, because any route that used the deleted arc can go round the rest of the cycle instead. When no cycle is left we have a spanning tree.

Conversely, a connected network on $n$ nodes with exactly $n - 1$ arcs is a tree: it contains a spanning tree, which already has $n - 1$ arcs, so nothing was deleted and the network itself has no cycle. Recitation 9 uses these facts to show that a network with $n$ nodes and fewer than $n - 1$ arcs cannot be connected: if it were, it would contain a spanning tree, and that tree alone has $n - 1$ arcs.

An **out-tree** with **root** $r$ is a spanning tree in which every node except the root has exactly one incoming arc. Out-trees matter here because shortest paths from a single origin form one.

> **Theorem 8.1 (paths in an out-tree)**
>
> In an out-tree rooted at $r$ there is a directed path from $r$ to every other node.

**Proof.** Take any node $j \neq r$. It has exactly one incoming arc, from a node $p_1$. If $p_1 \neq r$ then $p_1$ also has exactly one incoming arc, from some node $p_2$, and so on. We obtain a backward chain $j, p_1, p_2, \ldots$. No node can appear twice in this chain: if it did, the arcs between the two appearances would form a cycle, and a tree has no cycles. The network has finitely many nodes, so the chain must stop, and it can only stop at a node with no incoming arc, which is the root $r$. Reading the chain backwards gives a directed path from $r$ to $j$. ∎

The proof is also a recipe, and the lecture says so: "start at the end and working backwards". Section 8.9 uses exactly this recipe to read off a shortest path.

<!-- visual:f8-1 -->

The first figure collects the vocabulary on one small network. Each panel highlights one object (a directed path, a directed cycle, a walk that repeats a node, a spanning out-tree), so you can compare what makes each object different. Notice that the walk repeats node $3$ while the path never repeats a node: "walk" is the weakest requirement and "path" the strictest.

## 8.3 Storing a network in a computer

A picture is for people. A program needs numbers in memory, and the choice of representation changes how much memory and time a method needs. The lecture compares two.

### The adjacency matrix

Give the nodes numbers $1, \ldots, n$. The **adjacency matrix** has a row for each node and a column for each node, and puts a $1$ in row $i$, column $j$ if $(i, j)$ is an arc, and $0$ otherwise. For a directed network the matrix need not be symmetric. For an undirected network each link $\{i, j\}$ appears twice, in position $(i, j)$ and in position $(j, i)$, so the matrix is symmetric, and (when there are no parallel links) the sum of row $i$ is the degree of node $i$. A $0$/$1$ matrix cannot record parallel links; for those you would store the number of links in each position instead.

Take the directed network of Worked example 8.1. Its adjacency matrix (rows and columns in order $1, \ldots, 5$) is

$$
\begin{bmatrix}
0 & 1 & 0 & 0 & 0\\
0 & 0 & 1 & 0 & 1\\
1 & 0 & 0 & 1 & 0\\
0 & 0 & 0 & 0 & 1\\
0 & 0 & 1 & 0 & 0
\end{bmatrix}.
$$

Row $2$ reads $(0, 0, 1, 0, 1)$: arcs leave node $2$ towards nodes $3$ and $5$. Column $3$ reads $(0, 1, 0, 0, 1)^{T}$: arcs enter node $3$ from nodes $2$ and $5$. So row sums are out-degrees and column sums are in-degrees. The lecture asks what would happen if an arc $(4, 2)$ became $(2, 4)$: the $1$ would move from row $4$, column $2$ to row $2$, column $4$, because in a directed network the position of the $1$ records the direction.

When arcs carry lengths $c_{ij}$ the matrix can store the length instead of $1$, with a special symbol (we write $\infty$, or blank) where there is no arc. That matrix of lengths is a natural input for the shortest path algorithm.

### Arc lists and adjacency lists

The second representation keeps, for every node $i$, the list of arcs that leave it. The lecture's $4$-node example gives the list

| Node | Arcs leaving the node |
|---|---|
| 1 | (1,2), (1,4) |
| 2 | (2,3) |
| 3 | none |
| 4 | (4,2), (4,3) |

This is the **adjacency list** (the lecture calls the pointer version the *forward star* representation: the nodes point to where their block of arcs begins in one long arc list). It stores only arcs that exist.

### Which is better?

The lecture poses a concrete question: a road network with $10{,}000$ intersections and $40{,}000$ roads. The matrix has $10{,}000 \times 10{,}000 = 10^8$, that is $100$ million, entries, almost all of them zero. The adjacency lists need at most $80{,}000$ entries, two for each road since a two-way road is stored once at each end. The list is more than a thousand times smaller. Road maps, power grids and the web are *sparse*: each node touches only a handful of others, so the number of arcs $m$ is of the order of $n$, not $n^2$.

| Representation | Memory | Is arc $(i, j)$ present? | List the arcs leaving $i$ |
|---|---|---|---|
| Adjacency matrix | $n^2$ entries | one lookup | scan a whole row ($n$ steps) |
| Adjacency list | $n + m$ entries | scan the list of $i$ | read the list (its length) |

The matrix wins when the network is *dense* (most pairs joined) or when you must test membership of a single arc quickly. The list wins on sparse networks, and it is exactly what Dijkstra's algorithm wants, because the algorithm repeatedly asks "what leaves node $i$?". The lecture's summary of the topic is that each representation has its advantages, namely efficiency in algorithms and ease of use.

> **Worked example 8.2: memory for a town map**
>
> A planner models a town with $n = 2{,}500$ intersections and $9{,}000$ two-way roads. An adjacency matrix has $n^2 = 6{,}250{,}000$ entries. Adjacency lists hold two entries per road, $2 \times 9{,}000 = 18{,}000$ entries. The ratio is $6{,}250{,}000 / 18{,}000 \approx 347$: the matrix is about $347$ times larger. Even if every intersection were joined to ten others (that is, $12{,}500$ two-way roads), the lists would still have only $2{,}500 \times 10 = 25{,}000$ entries.

<!-- visual:f8-2 -->

Figure 8.2 draws the same seven-node network as a picture, as a matrix of lengths and as adjacency lists, side by side. Find one arc in all three: the arc $(3, 4)$ of length $2$ is the entry in row $3$, column $4$ of the matrix and the second item in the list of node $3$.

<!-- visual:i8-2 -->

The interactive lets you set $n$ and $m$ and watch the two storage counts. Notice that the matrix count depends only on $n$, while the list count depends mainly on $m$, and that they only become comparable when $m$ is close to $n^2/2$.

## 8.4 Degrees, and Euler's closed walk

### Counting arc ends

In an undirected network every link has two ends, and each end counts once in the degree of the node where it sits. Adding the degrees of all nodes therefore counts every link exactly twice:

$$
\sum_{i \in N} \deg(i) = 2m,
$$

where $m$ is the number of links. This is the matrix statement that every link appears twice. The lecture asks whether the number of nodes of odd degree can be odd, and the answer is no.

> **Theorem 8.2 (handshake lemma)**
>
> In an undirected network, the sum of the degrees is $2m$, and the number of nodes with odd degree is even.

**Proof.** The first claim was shown above. Split the nodes into those of even degree and those of odd degree. The sum of the even degrees is even. Since the total $2m$ is even, the sum of the odd degrees must be even too. A sum of odd numbers is even only if there is an even number of terms, so the number of odd-degree nodes is even. ∎

### The bridges of Königsberg

The lecture dates graph theory from 1736, when Euler considered a famous puzzle. The town of Königsberg had seven bridges joining four land masses, which we call $A, B, C, D$: two bridges between $A$ and $B$, one between $A$ and $C$, one between $B$ and $C$, two between $B$ and $D$, and one between $C$ and $D$. Can a walker start at $A$, cross every bridge exactly once and return to $A$? Euler's conceptualisation is the whole lesson: land masses become nodes, bridges become arcs, and the question becomes "is there a walk that starts and ends at $A$ and passes through each arc exactly once?"

An **Eulerian cycle** is a closed walk that uses every arc exactly once. An **Eulerian path** is a walk that is not closed and uses every arc exactly once.

The degrees in Königsberg are $\deg A = 3$ (two bridges to $B$, one to $C$), $\deg B = 5$, $\deg C = 3$, $\deg D = 3$, a total of $14 = 2 \times 7$ as the handshake lemma demands. Every node has odd degree. Why does that rule out a closed walk? When a walk passes through a node (not the start or end), it enters on one arc and leaves on another, using two arcs incident to the node each time. So each visit to an interior node uses an even number of its arcs. At the start node the first arc out and the last arc in pair up the same way. Hence in a closed walk that uses each arc once, the degree of every node is *twice the number of times it is visited*: it must be even.

The lecture also shows that adding two bridges (a second bridge between $A$ and $C$, and a second between $B$ and $D$) makes the degrees $4, 6, 4, 4$, all even, and then a closed walk exists: $A, 1, B, 5, D, 6, B, 4, C, 8, A, 3, C, 7, D, 9, B, 2, A$.

> **Theorem 8.3 (Euler)**
>
> An undirected network (parallel links allowed) has an Eulerian cycle if and only if it is connected (apart from nodes with no links) and every node has even degree. It has an Eulerian path if and only if it is connected (apart from nodes with no links) and exactly two nodes have odd degree.

The theorem is about undirected networks, like the bridges. (For a directed network the corresponding condition is that every node has in-degree equal to out-degree; we do not need it.) The course states this theorem and uses its necessity half (even degree) as the quick test. We prove both halves of the cycle statement because the sufficiency argument is short and shows why connectedness matters.

**Proof of the cycle statement.** *Necessity* was shown above: the degree of a node equals twice the number of its visits, hence is even, and a walk that touches every arc touches every non-isolated node, so the network is connected.

*Sufficiency.* Suppose the network is connected (apart from nodes with no links), has at least one link, and all degrees are even. A *trail* is a walk that never repeats an arc; no trail has more than $m$ arcs, so there is a longest one. Choose a longest trail, starting at some node $u$ and ending at a node $v$.

*Step 1: the trail is closed.* The trail cannot be extended at $v$, so every arc at $v$ is on it. If $v \neq u$, each earlier pass through $v$ used two of its arcs (one in, one out), and the final arrival used one more, so an odd number of arcs at $v$ are on the trail. That would make the degree of $v$ odd. So $v = u$.

*Step 2: the trail uses every arc.* Suppose some arc $e$ is not on it, and let $x$ be an end of $e$. By connectedness there is a path from $u$ to $x$. Follow that path and then $e$; the first arc in this sequence that is not on the trail starts at a node $w$ that is on the trail (either $w = u$ or $w$ is the end of an arc that is on the trail). So some unused arc touches a trail node $w$. Now ignore the trail's arcs. The trail is closed, so it used an even number of arcs at every node, and in what is left every degree is still even. Start at $w$ and keep walking along unused arcs, never reusing one, until you are stuck. By the parity argument of Step 1 you can only get stuck back at $w$, so this is a closed trail through $w$ with at least one arc. Splice it into the first trail where that trail passes $w$: go round the first trail to $w$, round the new closed trail, and on along the first trail. The result is a trail longer than the longest one, a contradiction. So the trail uses every arc. ∎

For the path statement: if exactly two nodes $u$ and $v$ have odd degree, add one new arc joining $u$ and $v$. All degrees are now even, so there is an Eulerian cycle; delete the new arc from it to obtain an Eulerian path from $u$ to $v$. Conversely an Eulerian path has odd degree at its two ends (and only there).

> **Worked example 8.3: a path but no cycle**
>
> The network with links $\{1,2\}, \{1,3\}, \{2,3\}, \{2,4\}, \{3,4\}$ has degrees $\deg 1 = 2$, $\deg 2 = 3$, $\deg 3 = 3$, $\deg 4 = 2$, with sum $10 = 2 \times 5$. Exactly two nodes ($2$ and $3$) have odd degree, so there is an Eulerian path but no Eulerian cycle. The walk $2, 1, 3, 2, 4, 3$ uses $\{1,2\}, \{1,3\}, \{2,3\}, \{2,4\}, \{3,4\}$, each once, starting at $2$ and ending at $3$. This agrees with Recitation 9, which asks whether an undirected graph can have an Eulerian path without an Eulerian cycle; it can, as soon as exactly two nodes are odd.

<!-- visual:f8-3 -->

Figure 8.3 draws Königsberg as a multigraph with the degree of each node written beside it, then the repaired version with two extra bridges. The point to take from the picture is that you can decide the question by *counting at nodes*, without searching for a walk. Eulerian cycles and their extensions are used in practice (the lecture lists mail-carrier and trash-pickup routes, where every block must be visited at least once). The harder problem of visiting every *node* exactly once, the traveling salesman problem, appears in the lecture only as a pointer and is outside this chapter.

## 8.5 The shortest path problem

### Statement

Give every arc $(i, j)$ a number $c_{ij}$, its **length** (or cost, or travel time; the algorithm does not care what the number measures). The **length of a path** is the sum of the lengths of its arcs. Pick a **source** or **origin** node $s$ (the lecture also writes $s$ for the source and $t$ for the **sink**, the destination). The **shortest path problem** asks: among all directed paths from $s$ to $t$, which has the smallest length?

The notation we use from here on is:

- $c_{ij}$: the length of arc $(i, j)$;
- $d^\ast(j)$: the **distance** from $s$ to $j$, the length of a shortest directed path from $s$ to $j$ (so $d^\ast(s) = 0$);
- $d(j)$: a **distance label**, the algorithm's current estimate for node $j$, always the length of some route from $s$ to $j$ found so far, or $\infty$ if no route to $j$ is known yet;
- $\mathrm{pred}(j)$: the **predecessor** of $j$, the node just before $j$ on the best known path. For the source we set $\mathrm{pred}(s) = 0$, a dummy value meaning "none".

The lecture works under two assumptions, and we adopt them:

1. There is a directed path from the source to every other node.
2. All arc lengths are non-negative: $c_{ij} \ge 0$ for every arc.

We will see exactly where each is used, and what goes wrong without the second.

Although the problem names one sink $t$, the algorithm of this chapter finds the shortest path from $s$ to *all* nodes. That is no accident: any shortest path to $t$ passes through intermediate nodes, and every prefix of a shortest path is itself a shortest path to the node where it stops. (Suppose a shortest path from $s$ to $t$ passes through $k$, and some path $R$ from $s$ to $k$ is shorter than the part before $k$. Following $R$ and then the rest of the original path is a walk from $s$ to $t$ that is shorter than the original path. If this walk repeats a node, cut out the loop between the two visits; because lengths are non-negative this does not make it longer. Repeating the cut leaves a path from $s$ to $t$ shorter than the shortest one, which is impossible.) So the information for all destinations is entangled, and the clean method computes it all.

### Why not just list all the paths?

Suppose between consecutive towns $v_0, v_1, \ldots, v_{40}$ there are two alternative one-way roads. Each of the $40$ stages offers two choices, so there are $2^{40} = 1{,}099{,}511{,}627{,}776$ different routes from $v_0$ to $v_{40}$, more than a trillion, although the network has only $41$ nodes and $80$ arcs. Enumeration is hopeless; an algorithm must use the structure.

### Where the problem appears

The lecture lists shortest paths in a vehicle's navigator, in internet routing and around the MIT campus, and refers to less obvious applications in its course readings. The standard modeling of a road map is the first application it shows: add a node for every intersection and an arc for each road (two opposite arcs for a two-way road), and let $c_{ij}$ be the length or travel time of the road segment. Beyond the course: in routing a data packet the lengths can be delays or link costs, and in project planning (a chapter later in many courses) a "longest path" version appears. A shortest-path calculation is also the inner step of many other network algorithms.

## 8.6 The one idea behind shortest-path algorithms

### Key observation

Suppose we already know a directed path from $s$ to node $i$ of length $d(i)$, and suppose an arc $(i, j)$ of length $c_{ij}$ exists. Following the path to $i$ and then the arc gives a directed walk from $s$ to $j$ of length $d(i) + c_{ij}$, so there is a directed path from $s$ to $j$ of length *at most* $d(i) + c_{ij}$, which is how the lecture puts it. (The walk is a path if $j$ is not already on the path to $i$; if $j$ is on it, cutting out the loop from $j$ back to $j$ leaves a path that is no longer, because lengths are non-negative.) So if our best known length to $j$ is larger than $d(i) + c_{ij}$, we have found an improvement. For instance, if $d(i) = 40$, $c_{ij} = 7$ and the best known label is $d(j) = 52$, then $40 + 7 = 47 < 52$ and we reduce $d(j)$ to $47$ and record $\mathrm{pred}(j) = i$.

This is the only operation needed to improve labels. The lecture packages it as the procedure that is the heart of all shortest-path algorithms:

```
procedure update(i):
    for each arc (i, j) leaving i:
        if d(j) > d(i) + c_ij:
            d(j) := d(i) + c_ij
            pred(j) := i
```

We call the arcs examined in `update(i)` the **update arcs** of node $i$ (the arcs scanned out of $i$). The procedure never increases a label, and each finite label is the length of an actual directed walk from $s$ (the route that produced it: the walk behind $d(i)$ followed by the arc $(i, j)$). By the remark above, with non-negative lengths there is then a directed path no longer than the label, so at every moment

$$
d(j) \ge d^\ast(j).
$$

In Dijkstra's algorithm more is true: each final label is exactly the length of the path obtained by following predecessors back to $s$ (Section 8.9). If `update` is applied in an arbitrary order this need not hold, because the label of an earlier node on the predecessor path can drop after $d(j)$ was set.

### A certificate that labels are correct

How would you know a set of labels is optimal, without trusting the algorithm that produced it? There is a simple test.

> **Theorem 8.4 (optimality conditions)**
>
> Let $d$ be labels with $d(s) = 0$ such that every finite $d(j)$ is the length of some directed path from $s$ to $j$, and such that $d(j) \le d(i) + c_{ij}$ for every arc $(i, j)$. Then $d(j) = d^\ast(j)$ for every node $j$.

(Here $d^\ast(j) = \infty$ when no directed path from $s$ to $j$ exists, and the condition $d(j) \le d(i) + c_{ij}$ counts as satisfied when $d(i) = \infty$.)

**Proof.** If $d(j)$ is finite it is the length of an actual path, so $d^\ast(j) \le d(j)$; if $d(j) = \infty$ this inequality is trivial. For the other direction take any directed path $s = v_0, v_1, \ldots, v_k = j$. First, every label on it is finite: $d(v_0) = 0$, and if $d(v_{t-1})$ is finite then $d(v_t) \le d(v_{t-1}) + c_{v_{t-1} v_t}$ is finite too. Now apply the condition to each arc and add:

$$
d(v_1) - d(v_0) \le c_{v_0 v_1},\quad d(v_2) - d(v_1) \le c_{v_1 v_2},\quad \ldots,\quad d(v_k) - d(v_{k-1}) \le c_{v_{k-1} v_k}.
$$

The left sides telescope: their sum is $d(v_k) - d(v_0) = d(j) - 0$. So $d(j) \le$ the length of the path. As the path was arbitrary, $d(j) \le d^\ast(j)$ (and if there is no path at all, $d^\ast(j) = \infty$ and this is trivial). ∎

Notice that the proof never used the sign of the lengths: the certificate is valid even with negative arcs. What fails with negative arcs is Dijkstra's ability to *produce* labels that pass the test.

The theorem is "beyond the course" in the sense that the lecture does not state it, but it is exactly the check Dijkstra's algorithm makes implicitly, and Exercise 9 uses it.

## 8.7 Dijkstra's algorithm

### The idea in words

`update(i)` can be applied to any node in any order, and repeated enough times it would settle on correct labels. Dijkstra's contribution is a *good order*: always apply it next to the node that currently has the smallest label among the nodes not yet processed. The lecture explains the strategy as finding the other distances "in order of increasing distance from node 1". The nearest unprocessed node cannot be improved any more, because any other route to it would have to pass through a node at least as far away, and (since lengths are non-negative) going further never shortens a route. We prove this in Section 8.8.

A useful picture: spill ink at the source and let it flow along the arcs at one unit of length per second. The nodes turn black in the order in which the ink reaches them, and the arrival time at a node is its distance. Dijkstra's algorithm simulates the ink without the clock. The analogy breaks where arcs can have negative lengths: ink cannot arrive before it left.

### The algorithm

Nodes are in two groups. **Permanent** nodes have final labels, and are never examined again. **Temporary** nodes (the lecture's set LIST) are nodes with a finite label that is not yet known to be final.

```
begin
    d(s) := 0;  pred(s) := 0;
    d(j) := infinity for every node j other than s;
    LIST := {s};
    while LIST is not empty do
        choose i in LIST with the smallest d(i);
        remove i from LIST;            (i is now permanent)
        update(i);
        put into LIST every node j whose label dropped from infinity
    end
end
```

One pass through the loop is an **iteration**: select a permanent node, scan the arcs out of it. Recitation 9 phrases it the same way: "One iteration of Dijkstra's algorithm includes the selection of a permanent node as well as the scanning of arcs out of the node."

> **Worked example 8.4: Dijkstra on a seven-node network**
>
> The network has nodes $1, \ldots, 7$ and ten arcs with lengths $c_{12} = 6$, $c_{13} = 2$, $c_{14} = 5$, $c_{32} = 3$, $c_{34} = 2$, $c_{25} = 2$, $c_{45} = 6$, $c_{46} = 3$, $c_{57} = 4$, $c_{67} = 1$. The source is $s = 1$.
>
> *Start.* $d(1) = 0$, all other labels $\infty$, LIST $= \{1\}$.
>
> *Iteration 1.* Node $1$ has the smallest label ($0$); it becomes permanent. Scan $(1,2)$: $0 + 6 = 6 < \infty$, so $d(2) = 6$, $\mathrm{pred}(2) = 1$. Scan $(1,3)$: $d(3) = 2$, $\mathrm{pred}(3) = 1$. Scan $(1,4)$: $d(4) = 5$, $\mathrm{pred}(4) = 1$. LIST $= \{2, 3, 4\}$ with labels $6, 2, 5$.
>
> *Iteration 2.* The smallest label is $d(3) = 2$. Node $3$ becomes permanent. Scan $(3,2)$: $2 + 3 = 5 < 6$, so $d(2)$ drops to $5$ and $\mathrm{pred}(2) = 3$. Scan $(3,4)$: $2 + 2 = 4 < 5$, so $d(4) = 4$, $\mathrm{pred}(4) = 3$. LIST $= \{2, 4\}$ with labels $5, 4$.
>
> *Iteration 3.* Smallest is $d(4) = 4$. Node $4$ becomes permanent. Scan $(4,5)$: $4 + 6 = 10 < \infty$, so $d(5) = 10$, $\mathrm{pred}(5) = 4$. Scan $(4,6)$: $d(6) = 7$, $\mathrm{pred}(6) = 4$. LIST $= \{2, 5, 6\}$ with labels $5, 10, 7$.
>
> *Iteration 4.* Smallest is $d(2) = 5$. Node $2$ becomes permanent. Scan $(2,5)$: $5 + 2 = 7 < 10$, so $d(5) = 7$, $\mathrm{pred}(5) = 2$. LIST $= \{5, 6\}$, labels $7, 7$.
>
> *Iteration 5.* There is a tie, $d(5) = d(6) = 7$. As in the lecture's own example (where "node 4 or node 6; both choices are OK"), either may be chosen. Take node $5$. Scan $(5,7)$: $7 + 4 = 11$, so $d(7) = 11$, $\mathrm{pred}(7) = 5$. LIST $= \{6, 7\}$, labels $7, 11$.
>
> *Iteration 6.* Node $6$ (label $7$) becomes permanent. Scan $(6,7)$: $7 + 1 = 8 < 11$, so $d(7) = 8$, $\mathrm{pred}(7) = 6$.
>
> *Iteration 7.* Node $7$ becomes permanent; it has no outgoing arcs. LIST is empty and the algorithm stops.
>
> Final labels: $d = (0, 5, 2, 4, 7, 7, 8)$ for nodes $1, \ldots, 7$, and predecessors $(0, 3, 1, 3, 2, 4, 6)$.

The table records the same run:

| Iteration | Permanent node (label) | Labels that changed | LIST afterwards |
|---|---|---|---|
| 1 | 1 (0) | d2=6, d3=2, d4=5 | 2, 3, 4 |
| 2 | 3 (2) | d2=5, d4=4 | 2, 4 |
| 3 | 4 (4) | d5=10, d6=7 | 2, 5, 6 |
| 4 | 2 (5) | d5=7 | 5, 6 |
| 5 | 5 (7) | d7=11 | 6, 7 |
| 6 | 6 (7) | d7=8 | 7 |
| 7 | 7 (8) | none | empty |

Three things are worth noticing. First, nodes become permanent in the order $1, 3, 4, 2, 5, 6, 7$ and the labels at that moment, $0, 2, 4, 5, 7, 7, 8$, never decrease: this is "increasing order of distance from the source". Second, labels can be revised before a node becomes permanent: node $2$ was first reached by the direct arc at cost $6$, but a detour through node $3$ costs $5$; node $7$ was revised from $11$ to $8$. A greedy rule that simply followed the cheapest next arc from the source would never find these. Third, after the run every arc has been scanned exactly once, because it is scanned when its tail becomes permanent.

<!-- visual:f8-4 -->

Figure 8.4 shows the network at four moments of this run. Permanent nodes are filled, temporary nodes are outlined with their labels, and the arcs that currently carry a predecessor are thick. Look at how the thick arcs change: at the end they are the six arcs of a tree.

The interactive below lets you run the same algorithm one iteration at a time and change arc lengths to test your own predictions.

<!-- visual:i8-1 -->

As a check of the method against the lecture, its own six-node example ends with labels $d(2) = 2$, $d(3) = 3$, $d(4) = 6$, $d(5) = 4$, $d(6) = 6$ and predecessors $\mathrm{pred}(2) = 1$, $\mathrm{pred}(3) = 2$, $\mathrm{pred}(4) = 2$, $\mathrm{pred}(5) = 2$, $\mathrm{pred}(6) = 5$. There too, node $3$ was first labeled $4$ from node $1$ and later lowered to $3$ through node $2$, the same kind of revision as for our node $2$.

## 8.8 Why Dijkstra's algorithm works

An algorithm that merely looks sensible is not enough. Here is the argument that the label of a node is final the moment the node is selected.

> **Theorem 8.5 (correctness of Dijkstra's algorithm)**
>
> Assume all arc lengths are non-negative. Whenever a node $i$ is removed from LIST (made permanent), $d(i) = d^\ast(i)$. Consequently the algorithm ends with correct distances for every node reachable from $s$.

**Proof.** First three facts that hold at every moment. (F1) Every finite label $d(j)$ is the length of an actual walk from $s$ to $j$, so $d(j) \ge d^\ast(j)$ (Section 8.6). (F2) A node with a finite label that is not permanent is in LIST. (F3) A node enters LIST only when its label drops from $\infty$, which happens at most once, because labels never increase; so each node is removed from LIST at most once, and the loop ends after at most $n$ iterations.

We prove the claim by contradiction on the first offender. Suppose that $i$ is the first node ever removed from LIST with $d(i) > d^\ast(i)$. It is not $s$, whose label $0$ is correct. Let $P$ be the set of permanent nodes just before $i$ is removed: by choice of $i$ they all have $d = d^\ast$, and $s \in P$, $i \notin P$.

Take a shortest path $Q$ from $s$ to $i$. It starts in $P$ and ends outside $P$, so it has a first arc $(u, w)$ with $u \in P$ and $w \notin P$. Since $u$ is permanent, `update(u)` has been done, so afterwards $d(w) \le d(u) + c_{uw}$, and labels never increase. (The label $d(u)$ itself has not changed since: it was correct when $u$ became permanent, and by (F1) it cannot drop below $d^\ast(u)$.) The part of $Q$ up to $w$ is a shortest path to $w$ (prefix property), and $u$ is on it just before $w$, so $d^\ast(w) = d^\ast(u) + c_{uw} = d(u) + c_{uw}$. Therefore $d(w) \le d^\ast(w)$, and with (F1), $d(w) = d^\ast(w)$. In particular $d(w)$ is finite, so $w$ is in LIST by (F2).

The rest of $Q$ goes from $w$ to $i$ along arcs of non-negative length, so $d^\ast(w) \le d^\ast(i)$. Combine:

$$
d(i) \le d(w) = d^\ast(w) \le d^\ast(i) < d(i).
$$

The first inequality holds because $i$ was chosen as the smallest label in LIST and $w$ is in LIST (or $w = i$). The chain says $d(i) < d(i)$, a contradiction. So no such $i$ exists.

It remains to see that every node reachable from $s$ is actually removed from LIST. Take a directed path $s = v_0, v_1, \ldots, v_k$. The source is removed in the first iteration. If $v_{t-1}$ is removed, then `update`$(v_{t-1})$ gives $v_t$ a finite label, so $v_t$ is either permanent already or in LIST; since the algorithm stops only when LIST is empty, $v_t$ is removed at some point. By induction every $v_t$ is removed, with a correct label. Conversely a node with no directed path from $s$ keeps the label $\infty$, because by (F1) a finite label would be the length of a walk from $s$ to it, and a walk contains a path. ∎

Read the proof for where the two assumptions were used. Non-negativity appears in "$d^\ast(w) \le d^\ast(i)$": the part of the path *after* $w$ cannot make the total smaller. It is also behind (F1) and the prefix property, where cutting a loop out of a walk must not make it longer. The assumption that nodes are reachable only decides whether some labels stay $\infty$.

> **Worked example 8.5: a negative arc breaks the argument**
>
> Take nodes $1, 2, 3, 4$ with arcs $c_{12} = 3$, $c_{13} = 4$, $c_{32} = -2$, $c_{24} = 1$. Dijkstra's algorithm gives $d(2) = 3$, $d(3) = 4$ initially; node $2$ (label $3$) is selected first and is made permanent, and its scan sets $d(4) = 4$. Now nodes $3$ and $4$ tie at label $4$. Node $4$ has no outgoing arcs, so the order does not matter; when node $3$ is selected, its scan finds $4 + (-2) = 2 < 3$, so $d(2)$ becomes $2$. But node $2$ is already permanent and is never scanned again, so $d(4)$ stays $4$. The true distance to $4$ is the length of $1, 3, 2, 4$, namely $4 - 2 + 1 = 3$. The algorithm returned $4$.
>
> The proof fails exactly at "$d^\ast(w) \le d^\ast(i)$". The first offender is node $2$ (removed with label $3$, but $d^\ast(2) = 2$); the shortest path $Q = 1, 3, 2$ leaves the permanent set $\{1\}$ at $w = 3$, and $d^\ast(3) = 4 > d^\ast(2) = 2$. The arc $(3, 2)$ of negative length makes a node further along the path *closer* to the source than a node before it.

For problems with negative arc lengths other algorithms exist; they are outside this chapter. Section 8.11 mentions a modeling situation where negative lengths are tempting and how to avoid them.

## 8.9 Predecessors, shortest path trees and recovering a path

### Reading off a path

The label $d(j)$ tells you how far node $j$ is, but not how to get there. The predecessor $\mathrm{pred}(j)$ does: it is the node from which the best known path enters $j$. To recover the path to node $t$, start at $t$ and repeatedly step to the predecessor until you reach the source, then reverse the list. The lecture's wording is "trace back the path from node 6 to node 1 using the predecessors."

> **Worked example 8.6: recovering paths in Worked example 8.4**
>
> Predecessors are $\mathrm{pred}(7) = 6$, $\mathrm{pred}(6) = 4$, $\mathrm{pred}(4) = 3$, $\mathrm{pred}(3) = 1$. Backward we get $7, 6, 4, 3, 1$; forwards the shortest path is $1, 3, 4, 6, 7$. Its length is $c_{13} + c_{34} + c_{46} + c_{67} = 2 + 2 + 3 + 1 = 8 = d(7)$. Likewise node $5$: $\mathrm{pred}(5) = 2$, $\mathrm{pred}(2) = 3$, $\mathrm{pred}(3) = 1$ gives the path $1, 3, 2, 5$ of length $2 + 3 + 2 = 7 = d(5)$.

### The shortest path tree

Collect the predecessor arcs $(\mathrm{pred}(j), j)$ for every node $j \neq s$. In the example they are $(3,2), (1,3), (3,4), (2,5), (4,6), (6,7)$, six arcs for seven nodes.

> **Theorem 8.6 (the shortest path tree)**
>
> When Dijkstra's algorithm stops (and every node was reached), the predecessor arcs form an out-tree rooted at $s$, and the tree path from $s$ to any node $j$ is a shortest path, of length $d(j)$.

**Proof.** *The arcs.* Every node $j \neq s$ was reached, so it has exactly one predecessor and exactly one incoming predecessor arc; $s$ has none, because $d(s) = 0$ can never be lowered. That is $n - 1$ arcs.

*Paths back to the source.* The predecessor $i = \mathrm{pred}(j)$ was set during `update(i)`, when $i$ was being made permanent and $j$ was not yet permanent (Theorem 8.5: a permanent label is already the distance, so it is never lowered again). So $i$ became permanent *before* $j$. Hence along the chain $j, \mathrm{pred}(j), \mathrm{pred}(\mathrm{pred}(j)), \ldots$ the moments at which the nodes became permanent strictly decrease. No node can repeat, the chain cannot go on for ever, and it can stop only at a node without a predecessor, which is $s$. Read backwards, the chain is a directed path from $s$ to $j$ made of predecessor arcs.

*It is an out-tree.* By the previous step the $n - 1$ predecessor arcs connect every node to $s$, so they form a connected network on $n$ nodes with $n - 1$ arcs, which is a spanning tree (Section 8.2). Every node except $s$ has exactly one incoming arc, so it is an out-tree rooted at $s$.

*Lengths.* Look at one tree arc $(i, j)$ with $i = \mathrm{pred}(j)$. When $\mathrm{pred}(j)$ was last set, $d(j)$ was set to $d(i) + c_{ij}$. Since then $d(j)$ has not changed (any later change would have reset the predecessor too), and $d(i)$ has not changed either, because $i$ was already permanent. So for the final labels $d(j) = d(i) + c_{ij}$ on every tree arc. Adding these equalities along the tree path from $s$ to $j$ telescopes to: length of the tree path $= d(j) - d(s) = d(j)$, which equals $d^\ast(j)$ by Theorem 8.5. ∎

So a single run of Dijkstra's algorithm, for one source, produces the best route to every destination simultaneously, and stores all of them in $n - 1$ predecessor entries. The lecture phrases it: the predecessor arcs form an out-tree rooted at node $1$.

In Worked example 8.4 the tree has total length $2 + 3 + 2 + 2 + 3 + 1 = 13$. Do not confuse this with the length of the shortest path to a single node: the tree length adds all six arcs, while the path to node $7$ uses four of them.

### Ties and several shortest paths

Recitation 9 asks whether a network whose arcs all have different lengths must have a unique shortest path. It need not. Take arcs $s \to t$ of length $3$, $s \to a$ of length $1$ and $a \to t$ of length $2$: all three arc lengths differ, yet the path $s, t$ and the path $s, a, t$ both have length $3$. The predecessor of $t$ records only the first one found. If you need all of them, record every arc that is *tight*, meaning $d(j) = d(i) + c_{ij}$ (Exercise 9 does this); the shortest paths from $s$ to $j$ are exactly the directed paths from $s$ to $j$ that use only tight arcs.

## 8.10 How much work does it take?

Each node becomes permanent exactly once, and when it does, each arc leaving it is scanned exactly once. So the scanning costs $m$ comparisons in total, where $m$ is the number of arcs. Selecting the smallest label is the expensive part: if LIST is kept as a plain array of labels, each selection looks through at most $n$ entries, and there are $n$ selections, so at most $n^2$ comparisons. The total is of the order of $n^2 + m$, which is at most $2 n^2$ when there are no parallel arcs (then $m \le n(n - 1)$), and which the lecture states as "running time grows as $n^2$". In Worked example 8.4, $n = 7$ and $m = 10$: seven selections, ten arc scans.

For $n = 10{,}000$ nodes, $n^2 = 10^8$ comparisons. That is feasible (about a second on a modern computer), but wasteful, because the lecture's road network has only $40{,}000$ roads, that is $m = 80{,}000$ arcs when each two-way road is stored as two arcs. The lecture's summary says exactly this: the bottleneck is identifying the minimum distance label, and one can speed it up "and get an incredibly efficient algorithm", running in practice in time linear in the number of arcs, or almost so. Beyond the course: the standard speed-up keeps the labels in a priority queue (a binary heap), which finds the smallest label in about $\log n$ steps rather than $n$, giving a total of the order of $(n + m)\log n$. That change affects only the *selection* step; the correctness proof is unchanged because the order of selection is the same.

It matters here that the network is stored as adjacency lists. With a matrix every selection of node $i$ would scan a whole row of $n$ entries to find the out-arcs of $i$, adding another $n^2$ steps and losing the benefit.

## 8.11 Assumptions, limits, and modeling tricks

**Undirected networks.** Replace each undirected link $\{i, j\}$ of length $c$ by two arcs $(i, j)$ and $(j, i)$, both of length $c$, and run the same algorithm. This is safe for $c \ge 0$ only. An undirected link of negative length would become a directed cycle $i, j, i$ of negative length: walks could be made as short as you like by going round it, and Dijkstra's algorithm (which needs $c \ge 0$ anyway) cannot be used. Shortest *paths*, which may not repeat nodes, still exist because there are only finitely many paths, but finding them in networks with negative cycles is a much harder problem, outside this chapter.

**Unreachable nodes.** If some node cannot be reached from $s$, its label stays $\infty$ and it never enters LIST. This is how the algorithm doubles as a reachability test: the nodes with finite labels are exactly those reachable from $s$ by a directed path.

**Adding the same number to all arcs does not preserve shortest paths.** Adding $k$ to every arc length penalizes paths with many arcs. In Worked example 8.4 add $3$ to every arc. The old best route $1, 3, 4, 6, 7$ has four arcs and new length $8 + 12 = 20$, but route $1, 4, 6, 7$ has three arcs and new length $9 + 9 = 18$. The shortest path changed (Exercise 10). Multiplying all lengths by a positive constant, on the other hand, scales every path length by the same factor and changes nothing.

**Deleting an arc.** Recitation 9 asks what removing an arc of length $k$ can do to the shortest $s$–$t$ distance. If the arc was not on the shortest path nothing changes. If it was, the distance may stay the same (when another shortest path avoids the arc), rise by any amount up to $k$, rise by more than $k$, or become infinite when no other path exists. It can never fall, since fewer routes can only be worse (Exercise 14 has numbers).

**Products instead of sums.** Dijkstra's algorithm minimizes sums. Suppose instead each link $(i, j)$ works with probability $p_{ij}$ in $(0, 1]$ and the links of a route fail independently, so a route works with probability equal to the product of the $p$'s. To find the most reliable route, take $c_{ij} = -\ln p_{ij}$. Since $0 < p \le 1$ these lengths are non-negative, a product becomes a sum, and the largest product is the smallest sum. This is an example from outside the course (Exercise 12).

## 8.12 How the course tests this material

The Quiz 6 study guide lists the Lecture 15 topics: network, arc, node, degree of a node, adjacency list, adjacency matrix, path, cycle, tree, walk, closed walk, Eulerian cycle, connected, and the shortest path problem, together with Dijkstra's algorithm and its terminology: **distance labels**, **permanent nodes**, **update arcs** and the **predecessor** of a node. Each of these has been defined in this chapter.

Recitation 9 mixes network questions with the minimum cost flow problem of the next chapter. The part for this chapter has three kinds of problem. The first gives a network after two iterations of Dijkstra's algorithm (which nodes are permanent, what the labels are) and asks for one more iteration; Exercise 5 is of this kind. The second asks true-or-false questions: "a supply of $-1$ is a demand of $1$" (true; that is a minimum cost flow question for the next chapter); "an undirected graph can have an Eulerian path but no Eulerian cycle" (true, two odd nodes); "if all arcs have different lengths, the shortest path is unique" (false, Section 8.9). The third is multiple answer: what can happen to the shortest path when an arc is deleted, and statements such as "the number of $s$–$t$ paths can exceed $2m$" (true: with three parallel arcs $s \to a$ and seven parallel arcs $a \to t$ there are $10$ arcs and $3 \times 7 = 21$ paths, more than $2m = 20$, if parallel arcs are allowed), "if $m < n - 1$ then the network is not connected" (true, Section 8.2), and "an odd number of arcs rules out an Eulerian cycle" (false: a triangle has $3$ arcs and an Eulerian cycle). The recitation's answer line lists this third statement among the true ones, but its own explanation, the triangle, shows that it is false; of the three statements quoted here only the first two are true.

Problem Set 6 in the retained materials is about branch and bound and cutting planes, not networks, so no problem of that set is adapted here; its material belongs to the integer-programming chapters.

## 8.13 Exercises

1. **(Concept)** In the network with nodes $1, \ldots, 5$ and arcs $(1,2), (2,3), (3,1), (3,4), (4,5), (5,3), (2,5)$ classify each sequence as a directed path, a path (directions ignored) that is not directed, a directed cycle, a directed walk that is not a path, or none of these: (a) $1, 2, 5, 3$; (b) $2, 5, 3, 1, 2$; (c) $1, 2, 3, 4, 5, 3, 4$; (d) $4, 5, 2$; (e) $3, 1, 2, 3, 1$.
2. **(Computation)** A directed network has nodes $1, \ldots, 4$ and arcs $(1,2), (1,3), (2,4), (3,2), (3,4), (4,1)$. Write its adjacency matrix and its adjacency lists, and the out-degree and in-degree of each node. How many entries does each representation store? What changes in the matrix if the arc $(4,1)$ is replaced by $(1,4)$?
3. **(Computation)** For the undirected network with links $\{1,2\}, \{2,3\}, \{3,1\}, \{3,4\}, \{4,5\}, \{5,3\}$: find all degrees and check the handshake sum; decide whether an Eulerian cycle exists and give one. Then delete the link $\{4,5\}$ and decide whether an Eulerian path exists and give one.
4. **(Computation)** Run Dijkstra's algorithm from node $1$ on the network with arcs $(1,2) = 3$, $(1,3) = 7$, $(2,3) = 2$, $(2,4) = 6$, $(2,5) = 8$, $(3,4) = 1$, $(3,5) = 4$, $(4,6) = 3$, $(5,6) = 1$ (lengths after the equals sign). Show the full table of iterations, the final labels, the predecessors, the shortest path to node $6$, and where a tie occurs.
5. **(Computation)** (Adapted from Recitation 9, Problem 1.) A network has nodes $S, A, B, C, D, E, T$ and arcs $S \to A\,(2)$, $S \to B\,(7)$, $S \to C\,(4)$, $A \to B\,(3)$, $A \to D\,(9)$, $C \to B\,(2)$, $C \to E\,(3)$, $B \to D\,(4)$, $B \to E\,(6)$, $D \to T\,(2)$, $E \to T\,(5)$. After two iterations $S$ and $A$ are permanent and the labels are $d(S) = 0$, $d(A) = 2$, $d(B) = 5$, $d(C) = 4$, $d(D) = 11$, $d(E) = d(T) = \infty$. Carry out the third iteration, then finish the algorithm, and give the shortest path from $S$ to $T$.
6. **(Concept)** Nodes $1, 2, 3, 4$ have arcs $(1,2) = 2$, $(1,3) = 3$, $(3,2) = -2$, $(2,4) = 1$. Run Dijkstra's algorithm exactly as stated and compare with the true distance to node $4$. Then add $2$ to every arc length so that all are non-negative, run it again, and say whether this repairs the problem.
7. **(Concept)** (Adapted from Recitation 9, Problems 3 and 5.) True or false, with a reason or counterexample: (a) if all arc lengths are different, the shortest path is unique; (b) deleting an arc can decrease the shortest path distance from $s$ to $t$; (c) if a network has an odd number of arcs it has no Eulerian cycle; (d) a connected undirected network with exactly two nodes of odd degree has an Eulerian path but no Eulerian cycle.
8. **(Proof)** (a) Prove that in an undirected network the number of nodes of odd degree is even. (b) Explain why nine people cannot each be friends with exactly three others (friendship is mutual). (c) Compute the degrees in the Königsberg network and explain why there is neither an Eulerian cycle nor an Eulerian path.
9. **(Proof and computation)** (a) For the final labels of Worked example 8.4, compute the slack $d(i) + c_{ij} - d(j)$ of all ten arcs and use Theorem 8.4 to confirm the labels are the distances. (b) List the tight arcs (slack zero) and explain how they give all shortest paths. (c) If $c_{45}$ were $1$ instead of $6$, which arc would violate the conditions, and what would it say?
10. **(Computation)** In the network of Worked example 8.4: (a) add $3$ to every arc length and find the new shortest path from $1$ to $7$; (b) multiply every arc length by $3$ and find it. Which of the two operations preserves the shortest path in general, and why?
11. **(Application)** A navigation system models a region with $n = 40{,}000$ intersections and $m = 100{,}000$ two-way roads. Compare the number of entries in an adjacency matrix and in adjacency lists. If one entry takes $4$ bytes, how many megabytes does each need (use $1$ megabyte $= 10^6$ bytes)?
12. **(Application)** (Beyond the course.) Links of a communication network work with the following independent probabilities: $s \to a$: $0.90$, $s \to b$: $0.80$, $a \to b$: $0.95$, $a \to t$: $0.70$, $b \to t$: $0.85$. Find the most reliable route from $s$ to $t$ by converting probabilities to lengths $-\ln p$ and running Dijkstra's algorithm. Give its probability.
13. **(Computation)** An undirected network has links $\{1,2\} = 2$, $\{1,3\} = 2$, $\{2,4\} = 2$, $\{3,4\} = 2$, $\{2,3\} = 1$. Find the distances from node $1$, the tight arcs, and count the shortest paths from $1$ to $4$. Which of them does the predecessor of node $4$ record?
14. **(Computation)** In Worked example 8.4 delete, one at a time: (a) arc $(3,4)$, (b) arc $(6,7)$, (c) both $(5,7)$ and $(6,7)$, (d) arc $(4,5)$. Give the new distance from $1$ to $7$ and compare each change with the deleted arc's length.
15. **(Application)** (a) For Worked example 8.4 count the selections and the arc scans. (b) For a road network with $n = 10{,}000$ nodes and $40{,}000$ two-way roads (that is $80{,}000$ arcs), compare $n^2$ with $(n + m)\log_2 n$, where $m$ is the number of arcs, as rough operation counts for array and heap versions.
16. **(Proof)** Prove that, when all arc lengths are non-negative, the labels of the nodes removed from LIST form a non-decreasing sequence in the order of removal. Check the claim on Worked example 8.4.
17. **(Computation)** A *chain* of $k$ stages has nodes $v_0, v_1, \ldots, v_k$ and two parallel arcs from $v_{t-1}$ to $v_t$ at every stage $t$. How many nodes, arcs and paths from $v_0$ to $v_k$ does a chain with $k = 10$ stages have, and how many arc scans does Dijkstra's algorithm need?

### Solutions

> **Solution 8.1**
>
> (a) $1, 2, 5, 3$: the arcs $(1,2), (2,5), (5,3)$ all exist and no node repeats, so this is a directed path.
>
> (b) $2, 5, 3, 1, 2$: arcs $(2,5), (5,3), (3,1), (1,2)$ exist and only the ends coincide: a directed cycle.
>
> (c) $1, 2, 3, 4, 5, 3, 4$: arcs $(1,2), (2,3), (3,4), (4,5), (5,3), (3,4)$ exist, and nodes $3$ and $4$ and the arc $(3,4)$ repeat: a directed walk that is not a path.
>
> (d) $4, 5, 2$: $(4,5)$ exists, and $(5,2)$ does not but $(2,5)$ does. Ignoring directions it is a path, but it is not a directed path.
>
> (e) $3, 1, 2, 3, 1$: arcs $(3,1), (1,2), (2,3), (3,1)$ exist; the arc $(3,1)$ and the nodes $3, 1$ repeat and the walk is not closed (start $3$, end $1$): a directed walk that is not a path.

> **Solution 8.2**
>
> Adjacency matrix (rows and columns $1$ to $4$): row $1$ is $(0,1,1,0)$, row $2$ is $(0,0,0,1)$, row $3$ is $(0,1,0,1)$, row $4$ is $(1,0,0,0)$. Adjacency lists: $1: (1,2), (1,3)$; $2: (2,4)$; $3: (3,2), (3,4)$; $4: (4,1)$.
>
> Out-degrees are the row sums $2, 1, 2, 1$ (total $6$). In-degrees are the column sums: column $1$ has $1$, column $2$ has $2$, column $3$ has $1$, column $4$ has $2$ (total $6$). The matrix stores $4 \times 4 = 16$ entries; the lists store $6$ arcs (plus one list header per node).
>
> Replacing $(4,1)$ by $(1,4)$ moves the $1$ from row $4$, column $1$ to row $1$, column $4$; then row $1$ becomes $(0,1,1,1)$ and row $4$ becomes all zeros.

> **Solution 8.3**
>
> Degrees: node $1$ is on $\{1,2\}, \{3,1\}$: $2$. Node $2$: $\{1,2\}, \{2,3\}$: $2$. Node $3$: $\{2,3\}, \{3,1\}, \{3,4\}, \{5,3\}$: $4$. Node $4$: $2$. Node $5$: $2$. Sum $= 2 + 2 + 4 + 2 + 2 = 12 = 2 \times 6$, matching six links. All degrees are even and the network is connected, so an Eulerian cycle exists: $1, 2, 3, 4, 5, 3, 1$ uses $\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,3\}, \{3,1\}$, each once.
>
> After deleting $\{4,5\}$ nodes $4$ and $5$ have degree $1$ and the others are unchanged ($2, 2, 4$). Exactly two odd nodes and still connected, so an Eulerian path exists from $4$ to $5$: $4, 3, 1, 2, 3, 5$ uses $\{3,4\}, \{3,1\}, \{1,2\}, \{2,3\}, \{3,5\}$, each once. There is no Eulerian cycle because two degrees are odd.

> **Solution 8.4**
>
> Iteration 1: node $1$ (label $0$) is permanent; $d(2) = 3$, $d(3) = 7$, preds $1$.
>
> Iteration 2: node $2$ ($3$). $(2,3)$: $3 + 2 = 5 < 7$, so $d(3) = 5$, pred $2$. $(2,4)$: $d(4) = 9$, pred $2$. $(2,5)$: $d(5) = 11$, pred $2$.
>
> Iteration 3: node $3$ ($5$). $(3,4)$: $5 + 1 = 6 < 9$, so $d(4) = 6$, pred $3$. $(3,5)$: $5 + 4 = 9 < 11$, so $d(5) = 9$, pred $3$.
>
> Iteration 4: node $4$ ($6$). $(4,6)$: $d(6) = 9$, pred $4$.
>
> Iteration 5: nodes $5$ and $6$ both have label $9$ (the tie). Take node $5$: $(5,6)$: $9 + 1 = 10$, not smaller than $9$, no change. Iteration 6: node $6$ ($9$), no outgoing arcs. If $6$ had been chosen first the result would be the same.
>
> Final labels $d = (0, 3, 5, 6, 9, 9)$, predecessors $(0, 1, 2, 3, 3, 4)$. Path to node $6$: $6 \leftarrow 4 \leftarrow 3 \leftarrow 2 \leftarrow 1$, so $1, 2, 3, 4, 6$ with length $3 + 2 + 1 + 3 = 9$. The other candidate $1, 2, 3, 5, 6$ has length $3 + 2 + 4 + 1 = 10$.

> **Solution 8.5**
>
> Iteration 3: the smallest temporary label is $d(C) = 4$, so $C$ becomes permanent. Scan $C \to B$: $4 + 2 = 6$, not less than $5$, no change. Scan $C \to E$: $4 + 3 = 7 < \infty$, so $d(E) = 7$, pred $C$. Labels now: $B = 5$, $D = 11$, $E = 7$, $T = \infty$.
>
> Iteration 4: smallest is $B$ ($5$). Scan $B \to D$: $5 + 4 = 9 < 11$, so $d(D) = 9$, pred $B$. Scan $B \to E$: $5 + 6 = 11$, no change.
>
> Iteration 5: smallest is $E$ ($7$). Scan $E \to T$: $7 + 5 = 12$, so $d(T) = 12$, pred $E$.
>
> Iteration 6: smallest is $D$ ($9$). Scan $D \to T$: $9 + 2 = 11 < 12$, so $d(T) = 11$, pred $D$.
>
> Iteration 7: $T$ becomes permanent. Path: $T \leftarrow D \leftarrow B \leftarrow A \leftarrow S$, that is $S, A, B, D, T$, with length $2 + 3 + 4 + 2 = 11$.

> **Solution 8.6**
>
> Iteration 1 makes node $1$ permanent: $d(2) = 2$, $d(3) = 3$. Iteration 2 selects node $2$ (label $2$): $d(4) = 3$. Iteration 3 selects node $3$ (label $3$, tied with node $4$, chosen first by lowest index): scanning $(3,2)$ gives $3 - 2 = 1 < 2$, so $d(2)$ becomes $1$; but node $2$ is already permanent and is not scanned again. Node $4$ is made permanent with $d(4) = 3$. The algorithm reports $d(4) = 3$ and the path $1, 2, 4$.
>
> The true shortest path is $1, 3, 2, 4$ with length $3 - 2 + 1 = 2$, so the reported distance $3$ is wrong.
>
> Adding $2$ to every arc gives lengths $(1,2) = 4$, $(1,3) = 5$, $(3,2) = 0$, $(2,4) = 3$. Dijkstra: $d(2) = 4$, $d(3) = 5$; node $2$ is selected first, giving $d(4) = 7$; node $3$: $5 + 0 = 5 > 4$, no change. The algorithm returns the path $1, 2, 4$ of shifted length $7$, whose original length is $3$. The path $1, 3, 2, 4$ has shifted length $5 + 0 + 3 = 8$, so the shift does not repair the problem: paths with more arcs get a larger penalty.

> **Solution 8.7**
>
> (a) False. Arcs $s \to t$ of length $3$, $s \to a$ of length $1$ and $a \to t$ of length $2$ have distinct lengths, but the paths $s, t$ and $s, a, t$ both have length $3$.
>
> (b) False. Deleting an arc removes routes; the shortest distance from $s$ to $t$ is a minimum over a smaller set, so it cannot fall. It can stay the same, rise by less than the arc's length $k$, rise by more than $k$, or become infinite.
>
> (c) False. A triangle has $3$ arcs and the closed walk around it is an Eulerian cycle. (The true statement: every node must have even degree.)
>
> (d) True. With exactly two nodes of odd degree there is an Eulerian path from one to the other; there is no Eulerian cycle because that would need all degrees even.

> **Solution 8.8**
>
> (a) See the proof of Theorem 8.2: the degree sum is $2m$, even; the even-degree nodes contribute an even sum, so the odd-degree nodes contribute an even sum, which requires an even number of odd terms.
>
> (b) Nine people with three friends each would give degree sum $9 \times 3 = 27$, which is odd, but the degree sum must be $2m$. So it is impossible.
>
> (c) Degrees are $3, 5, 3, 3$, summing to $14 = 2 \times 7$. All four nodes are odd. An Eulerian cycle needs all degrees even, an Eulerian path needs exactly two odd nodes. Four odd nodes rule out both.

> **Solution 8.9**
>
> (a) Final labels $d = (0, 5, 2, 4, 7, 7, 8)$.
>
> | Arc | $d(i) + c_{ij} - d(j)$ | Slack |
> |---|---|---|
> | (1,2) | $0 + 6 - 5$ | 1 |
> | (1,3) | $0 + 2 - 2$ | 0 |
> | (1,4) | $0 + 5 - 4$ | 1 |
> | (3,2) | $2 + 3 - 5$ | 0 |
> | (3,4) | $2 + 2 - 4$ | 0 |
> | (2,5) | $5 + 2 - 7$ | 0 |
> | (4,5) | $4 + 6 - 7$ | 3 |
> | (4,6) | $4 + 3 - 7$ | 0 |
> | (5,7) | $7 + 4 - 8$ | 3 |
> | (6,7) | $7 + 1 - 8$ | 0 |
>
> All slacks are non-negative, so $d(j) \le d(i) + c_{ij}$ on every arc. Every finite label is the length of an actual path (follow the predecessors), and $d(1) = 0$. Theorem 8.4 applies: the labels are the distances.
>
> (b) The tight arcs are $(1,3), (3,2), (3,4), (2,5), (4,6), (6,7)$. A path made only of tight arcs from node $1$ has length $d(j)$ by telescoping, so it is shortest; conversely every shortest path uses only tight arcs, since a slack arc would add its positive slack to the length. Here the six tight arcs form a tree, so each shortest path is unique.
>
> (c) With $c_{45} = 1$ the slack is $4 + 1 - 7 = -2 < 0$: the arc violates the conditions. It says that node $5$ can be reached with length $5$ (via $1, 3, 4, 5$) instead of $7$, so the labels were not distances for the changed network.

> **Solution 8.10**
>
> (a) Add $3$ to every arc. Each path gains $3$ times its number of arcs. The candidate routes from $1$ to $7$: $1,3,4,6,7$ has $4$ arcs, new length $8 + 12 = 20$; $1,4,6,7$ has $3$ arcs, original length $5 + 3 + 1 = 9$, new length $9 + 9 = 18$; $1,2,5,7$ has $3$ arcs, original $6 + 2 + 4 = 12$, new $21$; $1,3,2,5,7$ has $4$ arcs, original $2 + 3 + 2 + 4 = 11$, new $23$; $1,4,5,7$: original $5 + 6 + 4 = 15$, new $24$; $1,3,4,5,7$: original $2 + 2 + 6 + 4 = 14$, new $26$. The smallest is $18$, the route $1, 4, 6, 7$. The shortest path changed.
>
> (b) Multiplying by $3$ multiplies every path length by $3$, so the ordering of paths is unchanged. The shortest path is still $1, 3, 4, 6, 7$, now of length $24$.
>
> Multiplication by a positive constant preserves shortest paths because it scales all path lengths equally; adding a constant does not because paths differ in their number of arcs.

> **Solution 8.11**
>
> Adjacency matrix: $n^2 = 40{,}000^2 = 1.6 \times 10^9$ entries. Adjacency lists: two entries per road, $2 \times 100{,}000 = 200{,}000$ entries. With $4$ bytes each: matrix $6.4 \times 10^9$ bytes $= 6{,}400$ MB; lists $800{,}000$ bytes $= 0.8$ MB. The matrix is $8{,}000$ times bigger.

> **Solution 8.12**
>
> Lengths: $s \to a$: $-\ln 0.90 \approx 0.1054$; $s \to b$: $-\ln 0.80 \approx 0.2231$; $a \to b$: $-\ln 0.95 \approx 0.0513$; $a \to t$: $-\ln 0.70 \approx 0.3567$; $b \to t$: $-\ln 0.85 \approx 0.1625$.
>
> Dijkstra from $s$: select $s$ ($0$): $d(a) = 0.1054$, $d(b) = 0.2231$. Select $a$ ($0.1054$): $d(b)$ drops to $0.1054 + 0.0513 = 0.1567$ (pred $a$), $d(t) = 0.1054 + 0.3567 = 0.4620$ (to four decimals, computed from unrounded logarithms). Select $b$ ($0.1567$): $0.1567 + 0.1625 = 0.3192 < 0.4620$, so $d(t) = 0.3192$ (pred $b$). Path $s, a, b, t$ with probability $e^{-0.3192} \approx 0.7268$.
>
> Check directly: $0.90 \times 0.95 \times 0.85 = 0.72675$; the other routes give $0.90 \times 0.70 = 0.63$ and $0.80 \times 0.85 = 0.68$.

> **Solution 8.13**
>
> Make each link two arcs. From node $1$: $d(2) = 2$, $d(3) = 2$ (pred $1$ for both). Selecting $2$: $(2,4)$ gives $d(4) = 4$ (pred $2$); $(2,3)$ gives $2 + 1 = 3 > 2$, no change. Selecting $3$: $(3,4)$ gives $2 + 2 = 4$, not smaller; no change. So $d = (0, 2, 2, 4)$.
>
> Tight arcs (slack $0$): $(1,2), (1,3), (2,4), (3,4)$. The arcs $(2,3)$ and $(3,2)$ have slack $2 + 1 - 2 = 1$. Shortest paths from $1$ to $4$: $1,2,4$ and $1,3,4$, two paths, each of length $4$. Nodes $2$ and $3$ tied at label $2$; breaking the tie by the lower index, node $2$ was selected first and set $d(4) = 4$. So the predecessor of $4$ is $2$, because the strict test $d(j) > d(i) + c_{ij}$ did not replace it when $3$ offered the same value; so only $1, 2, 4$ is recorded. Had node $3$ been selected first, the predecessor would be $3$ and the recorded path $1, 3, 4$; either is correct.

> **Solution 8.14**
>
> Original $d(7) = 8$ by $1, 3, 4, 6, 7$.
>
> (a) Delete $(3,4)$ (length $2$): route $1, 4, 6, 7$ costs $5 + 3 + 1 = 9$, route via $2, 5$ costs $5 + 2 + 4 = 11$. New $d(7) = 9$: increase $1$, less than $2$.
>
> (b) Delete $(6,7)$ (length $1$): the only way in is $(5,7)$, with $d(5) = 7$, giving $7 + 4 = 11$. Increase $3$, more than $1$.
>
> (c) Delete $(5,7)$ and $(6,7)$: node $7$ has no incoming arc, so no path exists: distance infinite.
>
> (d) Delete $(4,5)$ (not on the shortest path): $d(5)$ is still $7$ via node $2$, and $d(7) = 8$: no change.

> **Solution 8.15**
>
> (a) Worked example 8.4 has $n = 7$ nodes, so $7$ selections (one per iteration), and $m = 10$ arcs, so $10$ arc scans in total. The array version searches LIST at most $7$ times in a list of at most $7$ entries, bounded by $n^2 = 49$.
>
> (b) $n^2 = 10^8$. With $m = 80{,}000$ arcs: $(n + m)\log_2 n = 90{,}000 \times 13.29 \approx 1.196 \times 10^6$. The ratio is $10^8 / 1.196 \times 10^6 \approx 84$: the heap version needs about $84$ times fewer operations as a rough measure.

> **Solution 8.16**
>
> Let $\delta_t$ be the smallest label in LIST at the moment of the $t$-th removal, so the removed node has label $\delta_t$. We show $\delta_{t+1} \ge \delta_t$. After the removal of node $i$ with label $\delta_t$, every other node of LIST has label $\ge \delta_t$ (because $\delta_t$ was the minimum), and the scan of $i$ either leaves a label unchanged or sets it to $d(i) + c_{ij} = \delta_t + c_{ij} \ge \delta_t$, because $c_{ij} \ge 0$. New nodes entering LIST get such a value too. So every label in LIST after the step is at least $\delta_t$, hence the next minimum $\delta_{t+1} \ge \delta_t$.
>
> Worked example 8.4: the removed labels are $0, 2, 4, 5, 7, 7, 8$, non-decreasing. With a negative arc the proof fails at $c_{ij} \ge 0$. For instance, with arcs $(1,2)$ of length $1$ and $(2,3)$ of length $-2$ the nodes are removed with labels $0, 1, -1$, which decrease at the end. (In Exercise 6 the removed labels happen to be $0, 2, 3, 3$, still non-decreasing, but the label of the permanent node $2$ later dropped from $2$ to $1$, below a label already removed: the same failure seen from another side.)

> **Solution 8.17**
>
> A chain of $k$ stages with two parallel arcs per stage has $2k$ arcs and $2^k$ paths. For $k = 10$: $20$ arcs and $2^{10} = 1{,}024$ paths. The chain has $11$ nodes. Dijkstra scans each arc once, so $20$ arc scans and $11$ selections, instead of examining $1{,}024$ paths. For $k = 40$ the same count is $80$ arc scans versus $2^{40} = 1{,}099{,}511{,}627{,}776$ paths.

## 8.14 Summary

A network is a set of nodes joined by arcs. The vocabulary (path, directed path, cycle, walk, closed walk, connected, tree, out-tree, degree) is used to state problems exactly; directions matter for directed paths and are ignored for paths. A network is stored as an adjacency matrix ($n^2$ entries) or as adjacency lists ($n + m$ entries), and for the sparse networks of practice the lists are far smaller and are what algorithms use. The sum of the degrees is twice the number of arcs, so the number of odd-degree nodes is always even, and Euler's theorem uses it: a connected undirected network has a closed walk using each link once exactly when every degree is even.

The shortest path problem asks for the minimum-length directed path from a source to a destination. It is solved for all destinations at once by Dijkstra's algorithm, under the assumptions that lengths are non-negative and nodes are reachable. The algorithm repeatedly makes the temporary node of smallest label permanent and applies the update procedure to its outgoing arcs. It is correct because of the choice of the smallest label together with non-negativity, and the predecessors form an out-tree of shortest paths.

What to remember:

- Distance labels are always lengths of real paths; `update(i)` can only lower them.
- Dijkstra makes nodes permanent in non-decreasing order of distance, and a permanent label is final.
- A label can be revised several times before its node becomes permanent.
- Predecessor arcs form an out-tree rooted at the source; trace backwards from the destination to read a path.
- Non-negative arc lengths are essential; adding a constant to all arcs does not repair negative ones.
- The array version costs about $n^2$ operations; a priority queue reduces this to about $(n + m)\log n$.
- Degree sums, the handshake lemma and Euler's theorem answer questions about closed walks without searching.

## Sources

- MIT OpenCourseWare 15.053 Optimization Methods in Management Science, Spring 2013, Lecture 15 "Networks 1: Shortest path problem" (J. Orlin), the lecture notes: network terminology, adjacency matrices and lists, walks, the Königsberg problem and Euler's theorems, trees and out-trees, the shortest path problem, Dijkstra's algorithm and its worked example. https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/
- 15.053 Recitation 9 problems and solutions (E. Nasrabadi, G. Nannicini): Problem 1 (one more iteration of Dijkstra), the true/false and multiple-answer problems on Eulerian paths, unique shortest paths and arc deletion. Exercises 5 and 7 are adapted from these; the networks and numbers are changed.
- 15.053 Quiz 6 study guide (J. Orlin): the list of terminology for Lecture 15 and Dijkstra's algorithm.
- 15.053 Problem Set 6 and its solution: retained material concerns branch and bound and cutting planes, so no problem is adapted for this chapter.
- Author-created material beyond the course: the optimality conditions of Theorem 8.4, the proof of Euler's theorem (sufficiency), the correctness proof of Dijkstra's algorithm and of Theorem 8.6, the heap remark in Section 8.10, the reliability transformation of Section 8.11 and Exercises 12 and 16.
