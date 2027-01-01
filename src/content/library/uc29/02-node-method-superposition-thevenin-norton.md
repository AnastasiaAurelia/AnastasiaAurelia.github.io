## 2.1 A circuit you cannot solve by looking

Chapter 1 gave us the lumped matter discipline, the two conservation laws that follow from it, and the element laws. Now we have to *use* them. Real circuits are not one resistor and one battery. Even the humble bridge of Figure 2.1 has six elements and four nodes. Which currents flow, and what voltage does each resistor see?

<!-- visual:f2-1 -->

Three things are known for certain. Kirchhoff's current law (KCL) says the currents leaving any node add to zero. Kirchhoff's voltage law (KVL) says the voltages around any closed loop add to zero. Each element has its own law: for a resistor $v = Ri$, for an ideal voltage source $v = V_0$, for an ideal current source $i = I_0$. Together these are enough to determine every voltage and current in any *well-posed* network of linear resistors and sources. (Well-posed excludes contradictory idealisations such as two ideal voltage sources of different values in parallel, or two ideal current sources of different values in series, which have no solution at all, and also a loop made only of ideal voltage sources, whose current is not determined. Every circuit in this chapter is well-posed.) The question is *how to organise the work* so that we neither miss an equation nor drown in algebra.

This chapter develops the course's five analysis methods in the order MIT 6.002 presents them (Lectures 2 and 3):

1. The basic KVL and KCL method: write down everything and solve. It always works, and it is wasteful.
2. Element combination: replace series and parallel groups by single resistors. It is fast when it applies.
3. The node method: a systematic recipe that writes only as many equations as there are unknown node voltages. The lecture calls it the method to remember "for life".
4. Superposition: because the circuits are linear, treat each source alone and add the results.
5. Thévenin and Norton equivalents: replace an entire network, as seen from two terminals, by a source and one resistor.

The first three are *exact bookkeeping*. The last two are *consequences of linearity*, and they turn big problems into small ones. We finish with a practical question: given a real source with internal resistance, how much power can it deliver to a load?

Throughout, resistances are in kilohms ($\text{k}\Omega$), currents in milliamps (mA) and voltages in volts (V) unless stated otherwise. These units go together nicely, because $1\ \text{V} / 1\ \text{k}\Omega = 1\ \text{mA}$ and $1\ \text{mA} \times 1\ \text{k}\Omega = 1\ \text{V}$. Power in these units comes out in milliwatts.

## 2.2 Method 1: element laws, KCL and KVL

### The real problem: unknowns and equations

Label every element with a voltage and a current using the **associated variables discipline**: the current is defined as flowing *into* the terminal marked $+$ of the voltage. This is a convention (a "discipline" in the lecture's word): we could pick another, but we pick one and use it everywhere so that signs stay consistent. With it, the power absorbed by an element is $p = vi$. A source that is *delivering* power has a negative $p$, which simply means its current $i$ flows out of the $+$ terminal.

A network with $b$ elements (branches) has $b$ unknown voltages and $b$ unknown currents: $2b$ unknowns. The three families of equations are:

- **Element laws:** one per element, so $b$ equations.
- **KCL:** one per node. A network with $n$ nodes gives $n$ equations, but only $n - 1$ of them are independent. Reason: each branch current leaves exactly one node and enters exactly one other node, so it appears once with sign $+$ and once with sign $-$ when all $n$ KCL equations are added. The sum of all of them is $0 = 0$, so any one equation follows from the others.
- **KVL:** one per loop. For a connected network (one piece), choose any $n - 1$ branches that connect all the nodes without forming a loop (a "spanning tree"). Each of the remaining $b - (n - 1)$ branches closes exactly one loop with the tree; these $b - n + 1$ loop equations are independent, and any other loop equation is a combination of them.

Add them up: $b + (n - 1) + (b - n + 1) = 2b$. Exactly as many independent equations as unknowns, which is why the method can work at all. (Equal counts are necessary but not by themselves a guarantee: for a well-posed circuit, as defined in Section 2.1, the $2b$ equations have exactly one solution.)

> **Key idea: the basic method**
>
> 1. Write the element law for every element.
> 2. Write KCL for every node (one equation is redundant).
> 3. Write KVL for every independent loop.
> 4. Solve the $2b$ simultaneous equations.

### Worked example: the bridge

Look again at Figure 2.1. It has a voltage source $V_0$ and five resistors, so $b = 6$ and there are $12$ unknowns. There are four nodes $A$, $B$, $C$, $D$, so $n = 4$. Take $V_0 = 12\ \text{V}$, $R_1 = 3$, $R_2 = 6$, $R_3 = 2$, $R_4 = 6$, $R_5 = 4$ (all in $\text{k}\Omega$). The source has its $+$ terminal at $A$ and its $-$ terminal at $C$. Resistor $R_1$ runs from $A$ to $B$, $R_2$ from $B$ to $C$, $R_3$ from $B$ to $D$, $R_4$ from $A$ to $D$, and $R_5$ from $D$ to $C$. Each resistor current $i_k$ is defined as flowing in the direction just listed, and $v_k$ is the voltage drop in that direction.

**Element laws (6 equations).** $v_0 = V_0$, and $v_k = R_k i_k$ for $k = 1,\dots,5$.

**KCL (take currents leaving the node as positive).** The source current $i_0$ enters the source at its $+$ terminal, so it *leaves* node $A$ through the source.

$$
\begin{aligned}
A:&\quad i_0 + i_1 + i_4 = 0\\
B:&\quad -i_1 + i_2 + i_3 = 0\\
D:&\quad -i_3 - i_4 + i_5 = 0
\end{aligned}
$$

The fourth equation, for $C$, is $-i_0 - i_2 - i_5 = 0$. Adding the three above gives $i_0 + i_2 + i_5 = 0$ after cancellation, which is the same equation with its signs flipped, so it adds no information.

**KVL.** Walk around a loop and write each voltage with the sign of the terminal you reach first. Loop $C \to A \to B \to C$ enters the source at its $-$ terminal, then resistor 1 at its $+$ terminal, then resistor 2 at its $+$ terminal. Care with these signs is the whole difficulty. Three independent loops give

$$
\begin{aligned}
-v_0 + v_1 + v_2 &= 0 &&(C \to A \to B \to C)\\
v_3 + v_5 - v_2 &= 0 &&(B \to D \to C \to B)\\
v_4 - v_3 - v_1 &= 0 &&(A \to D \to B \to A)
\end{aligned}
$$

In the second loop we traverse $R_2$ from $C$ to $B$, against its defined direction, so we reach its $-$ terminal first and write $-v_2$. The same happens to $v_3$ and $v_1$ in the third loop.

That is $6 + 3 + 3 = 12$ equations in $12$ unknowns. To solve them by hand, substitute the element laws into KVL (so that the voltages become $R_k i_k$) and then use the KCL equations. A short calculation gives

| element | voltage (V) | current (mA) |
|---|---|---|
| source | 12 | $-8/3$ |
| $R_1$ | 5 | $5/3$ |
| $R_2$ | 7 | $7/6$ |
| $R_3$ | 1 | $1/2$ |
| $R_4$ | 6 | $1$ |
| $R_5$ | 6 | $3/2$ |

Check every law. KCL at $B$: $-5/3 + 7/6 + 1/2 = (-10 + 7 + 3)/6 = 0$. KCL at $D$: $-1/2 - 1 + 3/2 = 0$. KCL at $A$: $-8/3 + 5/3 + 1 = 0$. KVL, loop 1: $-12 + 5 + 7 = 0$. Loop 2: $1 + 6 - 7 = 0$. Loop 3: $6 - 1 - 5 = 0$. The power check is the final test, called conservation of energy (Chapter 1): the source delivers $12 \times 8/3 = 32\ \text{mW}$ and the resistors absorb $5\cdot\tfrac53 + 7\cdot\tfrac76 + 1\cdot\tfrac12 + 6\cdot 1 + 6\cdot\tfrac32 = \tfrac{25}{3} + \tfrac{49}{6} + \tfrac12 + 6 + 9 = 32\ \text{mW}$. They match.

The lecture makes the right comment about this method: it works, it is "quite grungy", and it is one step away from Maxwell's equations. The lumped matter discipline is what let us replace partial differential equations by this finite list of algebraic equations. But even for this tiny circuit, solving 12 equations by hand is a chore, and each hand step is a chance for a sign error. The next two sections are about doing less work.

> **Warning: KVL signs**
>
> Most errors in this method are sign errors in KVL loops. Decide on one rule (for instance "use the sign of the first terminal you meet") and follow it in every loop. The Demo of this lecture measures voltages around a loop of a resistor bridge on a meter and shows that they sum to zero, and measures the currents into a node (using three wires passing together through a current-sensing ring) to show that those sum to zero. Both laws are physical facts, so a nonzero sum in your algebra means an algebra mistake.

## 2.3 Method 2: element combination and network resistance

### Why combine?

Often you want only *one* current or voltage. Writing a dozen equations to get one number wastes effort. The second method uses rules that replace a small group of elements by a single equivalent element, without changing anything the rest of the circuit can observe.

### The rules

Resistors in **series** carry the same current (KCL), and their voltages add (KVL), so

$$
R_{\text{series}} = R_1 + R_2 + \cdots + R_N .
$$

Resistors in **parallel** share the same voltage (KVL), and their currents add (KCL). It is cleaner to use the **conductance** $G = 1/R$, measured in siemens (the lecture says "mhos", the older unit name; $1\ \text{S} = 1/\Omega$). Then $i_k = G_k v$, and adding gives $i = (G_1 + \cdots + G_N) v$:

$$
G_{\text{parallel}} = G_1 + G_2 + \cdots + G_N, \qquad R_{\text{parallel}} = \frac{1}{G_1 + G_2 + \cdots + G_N}.
$$

For two resistors this is the familiar $R_1 \| R_2 = \dfrac{R_1 R_2}{R_1 + R_2}$, where the symbol $\|$ means "in parallel with". Voltage sources in series add. Current sources in parallel add. A rule of thumb for checking: the parallel combination is always *smaller* than the smallest resistor, because adding another path can only make it easier for current to flow.

### Network resistance seen at a port

A **port** is a pair of terminals through which the network is connected to the rest of the world, such that the current entering one terminal equals the current leaving the other. The **resistance seen at the port** is the ratio $v/i$ of port voltage to port current when the network contains only resistors, or when every source inside has been "shut off". To shut off an ideal voltage source, replace it with a wire (a short circuit: it holds $v = 0$ whatever the current). To shut off an ideal current source, remove it (an open circuit: it carries $i = 0$ whatever the voltage). These two rules will come back in Sections 2.6 and 2.7.

> **Worked example 2.1: one current from a ladder**
>
> A $12\ \text{V}$ source is connected to $R_1 = 1\ \text{k}\Omega$ in series with the parallel pair $R_2 = 3\ \text{k}\Omega$ and $R_3 = 6\ \text{k}\Omega$. Find the current $I$ leaving the source.
>
> Conductances: $G_2 = 1/3\ \text{mS}$ and $G_3 = 1/6\ \text{mS}$. Their sum is $1/2\ \text{mS}$, so $R_2 \| R_3 = 2\ \text{k}\Omega$. (Sanity check: $2$ is below $3$, the smaller of the two.) This is in series with $R_1$, giving $R_{\text{total}} = 1 + 2 = 3\ \text{k}\Omega$. The current is $I = 12/3 = 4\ \text{mA}$.
>
> Going back: the voltage across the parallel pair is $4 \times 2 = 8\ \text{V}$, so $i_2 = 8/3\ \text{mA}$ and $i_3 = 8/6 = 4/3\ \text{mA}$, and indeed $i_2 + i_3 = 4\ \text{mA}$. The basic method would have needed $2b = 8$ unknowns (four elements, each with a voltage and a current) and eight equations; here two additions did the job.

Do not over-sell this method, though. In the bridge of Figure 2.1 no pair of resistors is purely in series or in parallel (resistor $R_3$ bridges the middle), and combination alone gets nowhere. The lecture's advice is to try the intuitive methods first, and to switch to a formal one only when they fail. The formal method it recommends is the next one.

## 2.4 Method 3: the node method

### The idea

The unknowns in the basic method were $2b$ voltages and currents. But voltages are not independent: KVL says each element voltage is a *difference* of node voltages. If we measure every node voltage against one common reference, KVL is satisfied automatically, and the element voltages come out as differences. So the **node voltages** are a much smaller set of unknowns: $n - 1$ of them, as one node is the reference.

### The recipe

1. **Choose a reference (ground) node** and call its voltage $0$. Any node works. A good choice is the node with the most elements attached, and especially the node where the most voltage sources are connected, because every node joined to the ground through a voltage source then has a known voltage.
2. **Label the voltage of every other node** with respect to ground: $e_1, e_2, \dots$ These are the unknowns. A node that is joined to the ground node by an ideal voltage source has a *known* voltage; write that number rather than a new unknown.
3. **Write KCL at every node whose voltage is unknown.** Express each branch current using the element law and the node voltages. The current leaving node $k$ through a resistor $R$ whose other end is at voltage $e_j$ is $(e_k - e_j)/R = G(e_k - e_j)$. Do not write KCL at ground, because that equation is redundant.
4. **Solve** the resulting equations for the node voltages.
5. **Recover** any element voltage or current from the node voltages and the element laws.

The method does not care whether the elements are linear. The lecture says explicitly that it works whether a circuit is linear or nonlinear; for nonlinear elements the equations are just harder to solve. In this chapter, the elements are linear.

### Worked example: the bridge with a current source

Take the circuit of Figure 2.1 but add a current source $I_1 = 2\ \text{mA}$ that injects current into node $D$ from the ground node $C$ (the current flows up into $D$). Figure 2.2 shows the labels. We choose $C$ as ground, because both sources and two resistors touch it. Node $A$ is joined to ground only through the voltage source, so $e_A = V_0 = 12\ \text{V}$; there is no unknown there. The unknowns are $e_B = e_1$ and $e_D = e_2$.

<!-- visual:f2-2 -->

KCL at $B$, all currents leaving $B$: through $R_1$ toward $A$, $G_1(e_1 - V_0)$; through $R_2$ toward ground, $G_2(e_1 - 0)$; through $R_3$ toward $D$, $G_3(e_1 - e_2)$. So

$$
G_1(e_1 - V_0) + G_2 e_1 + G_3(e_1 - e_2) = 0 .
$$

KCL at $D$: through $R_4$ toward $A$, $G_4(e_2 - V_0)$; through $R_3$ toward $B$, $G_3(e_2 - e_1)$; through $R_5$ to ground, $G_5 e_2$; and the current source *pushes* $I_1$ into the node, so $-I_1$ leaves it:

$$
G_4(e_2 - V_0) + G_3(e_2 - e_1) + G_5 e_2 - I_1 = 0 .
$$

Now collect unknowns on the left and everything known on the right. This step is purely algebraic: expand and move terms.

$$
\begin{aligned}
(G_1 + G_2 + G_3)\, e_1 - G_3\, e_2 &= G_1 V_0\\
-G_3\, e_1 + (G_3 + G_4 + G_5)\, e_2 &= G_4 V_0 + I_1 .
\end{aligned}
$$

In matrix form:

$$
\begin{bmatrix} G_1 + G_2 + G_3 & -G_3\\ -G_3 & G_3 + G_4 + G_5 \end{bmatrix}
\begin{bmatrix} e_1\\ e_2 \end{bmatrix}
=
\begin{bmatrix} G_1 V_0\\ G_4 V_0 + I_1 \end{bmatrix}.
$$

The matrix on the left is the **conductance matrix**, written $\mathbf{G}$, and the vector on the right collects the sources. Look at its pattern, because it never changes:

- The diagonal entry for a node is the *sum of the conductances attached to that node*.
- The off-diagonal entry linking two nodes is *minus the conductance connecting them* (zero if there is no resistor between them).
- The right-hand side for a node is the sum of the *source currents entering the node*, where a resistor $G$ joined to a known voltage $V_0$ counts as an entering current $G V_0$.

Matrix symmetry ($-G_3$ in both off-diagonal places) is a property of networks of resistors and independent sources (the dependent sources of later chapters can break it), and you can use it as an error check.

Numbers: $G_1 = 1/3$, $G_2 = 1/6$, $G_3 = 1/2$, $G_4 = 1/6$, $G_5 = 1/4$ (all in mS), $V_0 = 12$, $I_1 = 2$.

$$
\begin{bmatrix} 1 & -\tfrac12\\ -\tfrac12 & \tfrac{11}{12} \end{bmatrix}
\begin{bmatrix} e_1\\ e_2 \end{bmatrix}
=
\begin{bmatrix} 4\\ 4 \end{bmatrix}.
$$

(Check the entries: $\tfrac13 + \tfrac16 + \tfrac12 = 1$ and $\tfrac12 + \tfrac16 + \tfrac14 = \tfrac{6 + 2 + 3}{12} = \tfrac{11}{12}$; right-hand sides $\tfrac13\cdot 12 = 4$ and $\tfrac16\cdot 12 + 2 = 4$.) Solve by elimination, as in linear algebra: the first equation gives $e_1 = 4 + \tfrac12 e_2$. Substitute into the second: $-\tfrac12\left(4 + \tfrac12 e_2\right) + \tfrac{11}{12} e_2 = 4$, so $-2 - \tfrac14 e_2 + \tfrac{11}{12} e_2 = 4$, so $\tfrac{8}{12} e_2 = 6$, so $e_2 = 9\ \text{V}$ and $e_1 = 4 + 4.5 = 8.5\ \text{V}$.

Sanity check by KCL with the element laws: the current out of $A$ through $R_1$ is $(12 - 8.5)/3 = 7/6\ \text{mA}$ and through $R_4$ is $(12 - 9)/6 = 1/2\ \text{mA}$, and $R_3$ carries $(8.5 - 9)/2 = -1/4\ \text{mA}$ from $B$ to $D$ (so it actually flows from $D$ to $B$). At $D$: in from $R_4$ ($1/2$), in from the current source ($2$), out to $R_5$ ($9/4 = 2.25$), out to $R_3$ toward $B$ ($1/4$): $0.5 + 2 = 2.5 = 2.25 + 0.25$. ✓.

Two unknowns replaced twelve. This is the compression the lecture promises. And what you have done is to put the circuit in the form $\mathbf{G}\mathbf{e} = \mathbf{s}$, which a computer can solve for thousands of nodes by Gaussian elimination: circuit simulators are, at their core, node-method machines.

### Limits and hypotheses

- The method as stated needs every node's elements to be expressible as *currents* in terms of node voltages. A resistor and a current source are; an ideal voltage source is not (its current can be anything), which is why we ground one end of it where possible. When an ideal voltage source joins two nodes, neither of which is ground, the recipe needs a modification (treating the two nodes together). That extension is beyond this chapter's source; the graded problems avoid it.
- The matrix $\mathbf{G}$ must be invertible. With positive resistances this holds exactly when every unknown node is joined, by a path of resistors, to the ground node or to a node of known voltage (in the example, $B$ reaches ground through $R_2$, and also reaches the known node $A$ through $R_1$). A part of the circuit "floating" free of every reference has no definite node voltages, and its rows make $\mathbf{G}$ singular.

> **Key idea: the node method**
>
> Choose ground. Name the unknown node voltages. Write KCL for each unknown node using $G(e_k - e_j)$ for resistor currents. Collect terms into $\mathbf{G}\mathbf{e} = \mathbf{s}$. The matrix is symmetric: diagonal entries are sums of attached conductances, off-diagonal entries are minus the shared conductance.

## 2.5 Linearity

### The real problem

Solving a big circuit every time a source value changes is wasteful. If the circuit is *linear*, its response to a combination of sources can be computed from its response to the sources separately. That is the entire content of superposition. First we need to say precisely what "linear" means.

### Definition

A device or system with input $x$ and output $y$ is **linear** if it has two properties:

- **Homogeneity.** If input $x$ produces output $y$, then input $\alpha x$ produces output $\alpha y$, for any constant $\alpha$. (The lecture's picture: feed a blender three-quarters of the apples and you get three-quarters of the apple sauce.)
- **Additivity.** If input $x_1$ produces $y_1$ and input $x_2$ produces $y_2$, then input $x_1 + x_2$ produces $y_1 + y_2$. (Put apples and blueberries in together and you get the mix of the two sauces. The analogy fails in one obvious place: a real blender is not linear, since you cannot make arbitrarily large quantities of sauce. Linearity is always an idealisation valid over a range.)

Together they say $y(\alpha x_1 + \beta x_2) = \alpha y(x_1) + \beta y(x_2)$. The lecture notes that linearity *implies* both properties, and both properties together are the usual definition. A resistor obeying $v = Ri$ is linear: doubling $i$ doubles $v$, and the voltage for $i_1 + i_2$ is the sum of the voltages. So are ideal sources, *when we regard the source values as the inputs*.

A linear **network** is one built only from linear elements: resistors, independent sources, and (a later topic) linear dependent sources. Nonlinear elements, such as a diode with $i = I_s(e^{v/V_T} - 1)$, break linearity.

### Why the node method gives a linear network

The node equations have the form $\mathbf{G}\mathbf{e} = \mathbf{s}$, where $\mathbf{s}$ is built from the source values by multiplying and adding: each entry of $\mathbf{s}$ is a sum of terms like $G V_0$ or $\pm I_0$. If $\mathbf{G}$ is invertible then

$$
\mathbf{e} = \mathbf{G}^{-1}\mathbf{s}.
$$

Multiplying $\mathbf{s}$ by $\alpha$ multiplies $\mathbf{e}$ by $\alpha$, and $\mathbf{G}^{-1}(\mathbf{s}_1 + \mathbf{s}_2) = \mathbf{G}^{-1}\mathbf{s}_1 + \mathbf{G}^{-1}\mathbf{s}_2$. Homogeneity and additivity both hold, with the *source values* $V_0$, $I_0$ as inputs and any node voltage as output. Element voltages and currents are differences of node voltages times conductances, so they are linear in the sources too.

For the bridge with the current source of Section 2.4, the equations are $\mathbf{G}\mathbf{e} = (4,\ 4)$, which came from $V_0 = 12$ and $I_1 = 2$. Double *both* sources: the right-hand side becomes $(8,\ 8)$, and the solution doubles to $e_1 = 17$, $e_2 = 18$. (Check: $17 - \tfrac12 \cdot 18 = 8$ ✓ and $-\tfrac12\cdot 17 + \tfrac{11}{12}\cdot 18 = -8.5 + 16.5 = 8$ ✓.)

### What linearity does not cover

Homogeneity applies to *all independent sources scaled together*: double every source and every response doubles. If you scale only one source by a factor $\alpha$, only *that source's contribution* to the response is multiplied by $\alpha$, and the total response in general is not (the next section makes this precise). Adding a constant to a source is not covered by homogeneity at all. Also, linearity applies to the *response* (voltage or current) and not to *power*. Power is $v^2/R$, quadratic in the voltage, and Section 2.6 will show that power does not superpose.

## 2.6 Method 4: superposition

### Statement

> **Theorem 2.1 (superposition)**
>
> In a linear network with several independent sources whose node equations have a unique solution, any node voltage or element current equals the sum of the responses to each independent source acting alone, the other independent sources being set to zero.

**Setting a source to zero.** A voltage source set to zero has $v = 0$ for every current, which is exactly a wire: replace it by a *short circuit*. A current source set to zero has $i = 0$ for every voltage, which is exactly a gap: replace it by an *open circuit*. Memorise the pair: *short the voltage sources, open the current sources.*

**Proof.** Let $\mathbf{G}\mathbf{e} = \mathbf{s}$ be the node equations, with $\mathbf{s} = \mathbf{s}_1 + \mathbf{s}_2 + \cdots + \mathbf{s}_m$, where $\mathbf{s}_k$ is the part of the right-hand side that comes from source $k$ alone (all other source values set to zero). Setting the other sources to zero in the circuit gives, by the recipe of Section 2.4, exactly the node equations $\mathbf{G}\mathbf{e}_k = \mathbf{s}_k$ for the reduced circuit. The matrix $\mathbf{G}$ does not change, because it contains only resistor conductances. Opening a current source removes only its $\pm I_0$ term from $\mathbf{s}$. Zeroing a grounded voltage source replaces it by a wire, so its other terminal becomes a node of known voltage $0$ instead of $V_0$; that node was never an unknown, so only its $G V_0$ terms in $\mathbf{s}$ change (to $0$). Then $\mathbf{e} = \mathbf{G}^{-1}\mathbf{s} = \sum_k \mathbf{G}^{-1}\mathbf{s}_k = \sum_k \mathbf{e}_k$. Element currents and voltages are fixed linear combinations of node voltages (the current through a voltage source follows from KCL at its node), so they add in the same way. ∎

(Scope of this proof: it uses the node method of Section 2.4, so it covers circuits in which every ideal voltage source has one terminal at ground. The theorem holds for every linear network with a unique solution; the same argument works once the equations are written by the extended node method mentioned in Section 2.4, which this chapter does not develop.)

(Dependent sources, which Chapter 3 and later chapters introduce, need extra care: they are *not* switched off, only the independent sources are. The lecture defers that case.)

### Worked example: the lecture's circuit

The circuit of Figure 2.3 is a voltage source $V$ in series with $R_1$ driving a node $e$, with $R_2$ from that node to ground, and a current source $I$ pushing current into the same node. This single circuit will serve through the rest of the chapter. Use $V = 9\ \text{V}$, $R_1 = 1\ \text{k}\Omega$, $R_2 = 2\ \text{k}\Omega$, $I = 3\ \text{mA}$.

**By the node method.** KCL at $e$ with currents leaving: $(e - V)/R_1 + e/R_2 - I = 0$. Rearranged:

$$
\left(\frac{1}{R_1} + \frac{1}{R_2}\right) e = \frac{V}{R_1} + I.
$$

Numerically $\left(1 + \tfrac12\right) e = 9 + 3 = 12$, so $e = 8\ \text{V}$. The general solution has the "constant times source plus constant times source" form that the lecture draws attention to:

$$
e = \frac{R_2}{R_1 + R_2}\, V + \frac{R_1 R_2}{R_1 + R_2}\, I .
$$

The first coefficient is a pure number (voltages in, voltage out) and the second has the units of resistance (current in, voltage out).

**By superposition.** *Voltage source alone:* open the current source. What remains is $R_1$ in series with $R_2$: a **voltage divider**, in which $e_V = V R_2/(R_1 + R_2) = 9 \cdot 2/3 = 6\ \text{V}$. (Why: the series current is $V/(R_1 + R_2) = 3\ \text{mA}$, and the voltage across $R_2$ is $3 \times 2$.) *Current source alone:* short the voltage source. Now $R_1$ and $R_2$ are both between the node and ground, in parallel, and the current $I$ flows through their parallel combination: $e_I = I (R_1 \| R_2) = 3 \cdot \tfrac23 = 2\ \text{V}$. Total: $e = 6 + 2 = 8\ \text{V}$. It agrees with the node method, as the theorem says it must.

<!-- visual:f2-3 -->

In Figure 2.3 the three small circuits are drawn side by side. What to notice: each sub-problem is something you can solve by looking, and the third one is the sum of the first two. This is the strategy the lecture names: break a complicated circuit into many "inky dinky" circuits, one source each. When a big network has ten sources, the sub-circuits often shrink to a resistor or two.

### Where superposition fails

Superposition holds for **voltages and currents**, not for **power**. In the example above the power in $R_2$ is $e^2/R_2 = 64/2 = 32\ \text{mW}$. The sum of the single-source powers would be $e_V^2/R_2 + e_I^2/R_2 = 36/2 + 4/2 = 20\ \text{mW}$. They are different, because $(e_V + e_I)^2 = e_V^2 + e_I^2 + 2 e_V e_I$ contains a cross term. Compute power from the *total* voltage or current, never by adding powers of the separate responses. Superposition also fails for any network containing a nonlinear element.

<!-- visual:i2-2 -->

Use the second interactive to see all of this at once. Slide $V$ and $I$ and watch the three voltages $e_V$, $e_I$ and $e$ (the last is always the sum), and watch the powers: the sum of the separate powers and the true power agree only when one of the two sources is zero.

### A physical demonstration

The course's demonstration of superposition fed two different waveforms (a sinusoid and a triangle wave) into a container of water and looked at the voltage at a probe. The container behaves as a large network of small resistances. With both on, the output shows the two added together: the sinusoid with the jagged triangle riding on it. When the lecturer raises one input, its component of the output grows with it, which is homogeneity at work. A related bench demonstration used a resistor network as an "adder" of a square wave and a sinusoid and turned each source off in turn, leaving only the other waveform at the output. Those are Demo 3 and Demo 5 of the course.

## 2.7 Method 5: Thévenin equivalents

### The real problem

You are often interested in what a big network does to *one* other component connected to it, such as a load, a measuring instrument, or the next stage of a system. Re-solving the whole network each time the load changes is wasteful. Can the whole network be replaced by something small that behaves identically from the load's point of view?

### The terminal characteristic

Pick two terminals of a linear network $N$ (a **port**, in the sense of Section 2.3) and describe what happens there by the port voltage $v$ and port current $i$. Use the associated convention for the network: $i$ is the current *into* the $+$ terminal, so a network that delivers current to a load has $i < 0$. The relation between $v$ and $i$ is the network's **$i$–$v$ characteristic** at that port.

### Derivation

Connect an ideal current source $i$ to the port, pushing $i$ into the $+$ terminal and drawing it from the $-$ terminal, and measure the voltage $v$. Choose the $-$ terminal as the ground node (any node can be ground). The node equations become

$$
\mathbf{G}\mathbf{e} = \mathbf{s} + i\,\mathbf{u},
$$

where $\mathbf{s}$ holds the internal sources and $\mathbf{u}$ is the vector with a $1$ in the position of the $+$ terminal node and $0$ elsewhere. Solve:

$$
\mathbf{e} = \mathbf{G}^{-1}\mathbf{s} + i\,\mathbf{G}^{-1}\mathbf{u}.
$$

The port voltage is the entry $e_p$ for the $+$ terminal, so

$$
v = \underbrace{(\mathbf{G}^{-1}\mathbf{s})_p}_{v_{TH}} + \underbrace{(\mathbf{G}^{-1})_{pp}}_{R_{TH}}\, i .
$$

The two underbraced numbers do not depend on $i$, so $v$ is a constant plus a constant times $i$. Two remarks on scope. First, this uses the node method of Section 2.4, so it needs every internal voltage source to touch ground. If that is not possible with the $-$ terminal as ground (in Exercise 12 the source sits between $A$ and $C$, while the port is $B$, $D$), choose ground elsewhere, say at a terminal of the source. The test source then enters as $i\,\mathbf{u}$ with $\mathbf{u}$ having $+1$ at the $+$ terminal and $-1$ at the $-$ terminal, and $v = e_+ - e_-$ is again a constant plus a constant times $i$. Second, the $+$ terminal must be an unknown node; if an ideal voltage source joins the two port terminals, $v$ is fixed whatever $i$ is, and $R_{TH} = 0$ (see the edge cases below).

> **Theorem 2.2 (Thévenin)**
>
> At any port of a linear resistive network with independent sources, provided the node equations have a unique solution, the terminal characteristic is a straight line $v = v_{TH} + R_{TH}\, i$. Here $v_{TH}$ is the **open-circuit voltage**: the port voltage when $i = 0$. $R_{TH}$ is the **Thévenin resistance**: the resistance seen at the port when all independent sources inside are set to zero (voltage sources shorted, current sources opened).

*Why $R_{TH}$ is the resistance with sources off:* with $\mathbf{s} = \mathbf{0}$ we get $v = R_{TH}\, i$ directly from the formula. *Why $v_{TH}$ is the open-circuit voltage:* put $i = 0$ in the formula. Both identifications are consequences of the proof, not extra assumptions. In words, in the phrasing of the lecture slides: as far as the external world is concerned (for the purpose of the $i$–$v$ relation), the network is "indistinguishable" from a voltage source $v_{TH}$ in series with a resistor $R_{TH}$ (Figure 2.4).

<!-- visual:f2-4 -->

### The procedure

1. Choose the port terminals, and remove whatever load is attached there.
2. **Open-circuit voltage:** compute $v_{TH}$ by any method, with the port open.
3. **Resistance:** set all independent sources to zero and compute $R_{TH}$ by series/parallel combination (or by applying a test source).
4. Replace the network by $v_{TH}$ in series with $R_{TH}$. Reattach the load and solve the trivial circuit.

### Two worked examples

> **Worked example 2.2: the current in $R_1$ by Thévenin**
>
> We want only the current $i_1$ flowing through $R_1$ from the voltage source $V = 9\ \text{V}$ in the circuit of Figure 2.3, with $R_1 = 1$, $R_2 = 2$ and the current source $I = 3\ \text{mA}$. Treat everything to the right of $R_1$ (the pair $R_2$ and $I$) as the network.
>
> *Resistance:* open the current source; what remains is $R_2$ alone, so $R_{TH} = 2\ \text{k}\Omega$. *Open-circuit voltage:* with nothing attached, the whole current $I$ flows through $R_2$, so $v_{TH} = I R_2 = 3 \times 2 = 6\ \text{V}$.
>
> Now $R_1$ and $V$ are in series with this equivalent, and $i_1 = (V - v_{TH})/(R_1 + R_{TH}) = (9 - 6)/(1 + 2) = 1\ \text{mA}$.
>
> Check with the node voltage $e = 8$ found earlier: $i_1 = (V - e)/R_1 = (9 - 8)/1 = 1\ \text{mA}$ ✓. One division replaced a pair of simultaneous equations.

> **Worked example 2.3: the whole circuit as a load driver**
>
> Now take the port to be the node $e$ and ground, with everything else inside the network: $V$, $R_1$, $R_2$ and $I$. Open circuit: $v_{TH} = e = 8\ \text{V}$ (computed above). Sources off (voltage source shorted, current source opened): $R_1$ and $R_2$ in parallel, $R_{TH} = \tfrac23\ \text{k}\Omega$. Notice: the Thévenin voltage $8$ V is *not* the voltage of any source in the circuit, and the Thévenin resistance $\tfrac23\ \text{k}\Omega$ is not any resistor in it. The equivalent is a new description, equal only at the port.
>
> Connect a load $R_L = 4\ \text{k}\Omega$. The load current is $v_{TH}/(R_{TH} + R_L) = 8/(\tfrac23 + 4) = 8 \cdot \tfrac{3}{14} = \tfrac{12}{7}\ \text{mA}$, and the voltage across it is $4 \cdot \tfrac{12}{7} = \tfrac{48}{7} \approx 6.857\ \text{V}$.
>
> Check by the node method on the full circuit with the load attached: $\left(1 + \tfrac12 + \tfrac14\right) e = 9 + 3$, so $e = 12/1.75 = 6.857\ \text{V}$ ✓.

### A third use: reading an equivalent from a graph

A network is often *characterised* rather than drawn: you are told its $i$–$v$ line. Two points suffice. The point on the voltage axis ($i = 0$) is $v_{TH}$; the point on the current axis ($v = 0$, a short circuit) is $i_{sc} = -v_{TH}/R_{TH}$, with a minus sign because current leaves the network when it drives a short. Then $R_{TH} = -v_{TH}/i_{sc}$. Watch the axes: Figure 2.5 plots $i$ vertically against $v$ horizontally, so the line there is $i = (v - v_{TH})/R_{TH}$ and its slope is $1/R_{TH}$, a conductance. Figure 2.5 shows this for the network of Worked example 2.3: the line crosses the voltage axis at $8\ \text{V}$ and the current axis at $-12\ \text{mA}$, so its slope is $12/8 = 1.5\ \text{mS}$ and $R_{TH} = 8/12 = \tfrac23\ \text{k}\Omega$.

<!-- visual:f2-5 -->

A load resistor $R_L$ draws the current $i = -v/R_L$ (negative in the convention of the network), which is a straight line through the origin. Where the two lines cross is the operating point: Figure 2.5 shows the intersection at $v = 48/7\ \text{V}$ for $R_L = 4$. Finding the operating point of any network and load by intersecting two $i$–$v$ curves will return in the nonlinear chapters, where one curve is no longer straight.

### Assumptions and edge cases

- The network must be linear. A diode, or anything else nonlinear, inside the box destroys the straight line.
- An ideal voltage source has $R_{TH} = 0$ and an ideal current source has $R_{TH} = \infty$ (no finite Thévenin form). The first is its own Thévenin equivalent.
- The equivalent matches the network only *at the port*. Inside, voltages, currents and dissipated power need not match; Exercise 16 returns to this.

## 2.8 Norton equivalents and source transformation

### The idea

The straight line $v = v_{TH} + R_{TH}\, i$ can be solved for $i$ instead:

$$
i = \frac{v - v_{TH}}{R_{TH}} = \frac{v}{R_{TH}} - \frac{v_{TH}}{R_{TH}} .
$$

Read the right side as a sum of two currents entering the port: a current $v/R_{TH}$ through a resistor $R_{TH}$ across the port, and a constant current $-v_{TH}/R_{TH}$. A resistor in *parallel* with a current source reproduces exactly that. This is the **Norton equivalent**: a current source $I_N$ in parallel with a resistor $R_N$, with

$$
R_N = R_{TH}, \qquad I_N = \frac{v_{TH}}{R_{TH}} .
$$

> **Theorem 2.3 (Norton)**
>
> Under the hypotheses of Theorem 2.2 and when $R_{TH} \ne 0$, the port of the network behaves exactly like a current source $I_N = v_{TH}/R_{TH}$ in parallel with a resistor $R_N = R_{TH}$, the source's arrow pointing toward the $+$ terminal (it drives $I_N$ into the $+$ terminal node from the $-$ terminal node).

*Proof.* Connect the source $I_N$ and the resistor $R_N$ across the port as stated, and let $i$ be the current entering the $+$ terminal from outside. Write KCL at the $+$ terminal node. Currents *entering* it: $i$ from outside, and $I_N$ from the source. Current *leaving* it: $v/R_N$ down through the resistor. KCL gives $i + I_N = v/R_N$, that is, $i = v/R_N - I_N$. With $R_N = R_{TH}$ and $I_N = v_{TH}/R_{TH}$ this is exactly the formula above. ∎

**Meaning of $I_N$.** Put $v = 0$ (short the port): $i_{sc} = -I_N$. So $I_N$ is the **short-circuit current** measured flowing *out of* the $+$ terminal into the short (when $v_{TH} > 0$, as in our examples, it is the magnitude of $i_{sc}$). Then $R_{TH} = v_{TH}/I_N = -v_{oc}/i_{sc}$, which equals $|v_{oc}/i_{sc}|$ because $R_{TH} > 0$. This is a ratio that needs no knowledge of the network inside: measure the open-circuit voltage, measure the short-circuit current, divide. (It fails only if $v_{oc} = 0$, when both readings are zero and a test source or known load must be used instead.)

### Source transformation

Since both models describe the same line, one can be exchanged for the other at will: a voltage source $v_{TH}$ in series with $R$ is equivalent to a current source $v_{TH}/R$ in parallel with $R$. This **source transformation** is a very effective step in simplification. Example: take the circuit of Figure 2.3 and view the pair $V$, $R_1$ as a Norton source: $V/R_1 = 9\ \text{mA}$ in parallel with $1\ \text{k}\Omega$. The node then sees four elements in parallel between it and ground: the $9\ \text{mA}$ source and the $3\ \text{mA}$ source (both pushing into the node, so $12\ \text{mA}$ together), and $R_1 = 1\ \text{k}\Omega$ and $R_2 = 2\ \text{k}\Omega$ (in parallel, $\tfrac23\ \text{k}\Omega$). So $e = 12 \cdot \tfrac23 = 8\ \text{V}$ ✓, with no equations, and the result is the Norton form $I_N = 12\ \text{mA}$, $R_N = \tfrac23\ \text{k}\Omega$, whose $v_{TH} = I_N R_N = 8\ \text{V}$ matches.

### Edge cases

- If $R_{TH} = 0$ (an ideal voltage source), $I_N$ would be infinite: no Norton form. If $R_{TH} = \infty$ (an ideal current source), there is no Thévenin form. Real sources have finite nonzero resistance, so both exist.
- The two equivalents agree at the port but not inside. See Exercise 16.

## 2.9 Real sources, loading and maximum power

### The real problem

A battery labelled $3\ \text{V}$ does not hold $3\ \text{V}$ when you draw current from it. The Thévenin form gives the explanation and the numbers: a real source *is* an ideal source with an **internal resistance** $R_{TH}$. The terminal voltage with load $R_L$ is a voltage divider:

$$
v = v_{TH}\,\frac{R_L}{R_{TH} + R_L}.
$$

The terminal voltage falls below $v_{TH}$ by the **loading** drop $i_L R_{TH}$, where $i_L = v/R_L$ is the current delivered to the load (in the port convention of Section 2.7, $i = -i_L$). The effect is small when $R_L \gg R_{TH}$ and large when $R_L$ is comparable to $R_{TH}$. Measuring instruments are designed with this in mind: a voltmeter has a very large input resistance so that it does not disturb the voltage it reads, and an ammeter has a very small one for the same reason.

### Maximum power transfer

Connect a load $R_L$ to a fixed source $(v_{TH}, R_{TH})$ with $v_{TH} \ne 0$ and $R_{TH} > 0$, and ask which $R_L$ draws the most power. The power delivered to the load is

$$
P(R_L) = \frac{v^2}{R_L} = \frac{v_{TH}^2\, R_L}{(R_{TH} + R_L)^2}.
$$

It is zero for $R_L = 0$ (no voltage) and tends to zero for large $R_L$ (no current), so it has a maximum in between. Differentiate with respect to $R_L$ (the quotient rule):

$$
\frac{dP}{dR_L} = v_{TH}^2\,\frac{(R_{TH} + R_L)^2 - 2R_L(R_{TH} + R_L)}{(R_{TH} + R_L)^4}
= v_{TH}^2\,\frac{R_{TH} - R_L}{(R_{TH} + R_L)^3}.
$$

The derivative is positive for $R_L < R_{TH}$ and negative for $R_L > R_{TH}$, so $P$ is maximal at

$$
R_L = R_{TH}, \qquad P_{\max} = \frac{v_{TH}^2}{4 R_{TH}} .
$$

At this point the voltage across the load is $v_{TH}/2$, so the source's internal resistance dissipates as much power as the load: the efficiency is only $50\%$. (If efficiency matters more than power, such as on a power line, one chooses $R_L \gg R_{TH}$ instead; if the signal power matters, such as at the input of an amplifier, one matches the load.) Note the direction of the question: the load is chosen for a *given* source. If instead the load is fixed and you may design the source, the smallest possible $R_{TH}$ (ideally $0$) delivers the most power, not $R_{TH} = R_L$.

For the network of Worked example 2.3 ($v_{TH} = 8$, $R_{TH} = \tfrac23$): $P_{\max} = 64/(4 \cdot \tfrac23) = 24\ \text{mW}$, reached at $R_L = \tfrac23\ \text{k}\Omega$. For $R_L = 4$ we found $v = 48/7$, so $P = (48/7)^2/4 \approx 11.76\ \text{mW}$, well below the maximum.

<!-- visual:f2-6 -->

Figure 2.6 plots $P$ against $R_L$ for this source. Notice that the peak is broad: you do not need an exact match to get most of the maximum power. A load of $\tfrac12 R_{TH}$ or $2 R_{TH}$ gives $8/9$ of the maximum (Exercise 13).

<!-- visual:i2-1 -->

The first interactive builds the whole chapter's story in one place. It lets you change the source values and resistors of the standard circuit, and shows the Thévenin and Norton parameters, the load line, the operating point, and the load power. Watch the power readout as $R_L$ passes through $R_{TH}$.

### Finding an internal resistance from two measurements

A battery has an open-circuit voltage $v_{TH}$ and, when connected to a load $R_L$, a terminal voltage $v$. From the divider, $v(R_{TH} + R_L) = v_{TH} R_L$, so

$$
R_{TH} = R_L\,\frac{v_{TH} - v}{v}.
$$

(Sanity: no loading, $v = v_{TH}$, gives $R_{TH} = 0$ ✓.) Exercise 14 applies this to a battery whose terminal voltage drops under load.

## 2.10 Measuring an equivalent in the laboratory

The first laboratory exercise of the course puts these ideas into practice: the network is built, and its Thévenin and Norton parameters are found by measurement. The measurement method follows directly from Theorems 2.2 and 2.3:

1. Measure the **open-circuit voltage** with a voltmeter across the port. This works because a voltmeter is close to an open circuit: it has a very large resistance.
2. Measure the **short-circuit current** with an ammeter across the port. This works because an ammeter is close to a short circuit. Then $R_{TH} = |v_{oc}/i_{sc}|$.
3. **Check** the equivalent by attaching known resistors (the lab suggests $560\ \Omega$, $1\ \text{k}\Omega$ and $2.2\ \text{k}\Omega$) and comparing the measured port voltage with the predicted $v_{TH} R_L/(R_{TH} + R_L)$.

Two practical cautions. First, the meter is not ideal. A voltmeter draws a small current, and an ammeter drops a small voltage, so each measurement is slightly off. Second, a short-circuit measurement on a source that can deliver a lot of current can be unsafe or can damage the source; the laboratory's advice is that the pre-lab calculation must show both measurements are within the safe range of the meter. When a short-circuit is unsafe, use the loaded-voltage method of Exercise 15 instead: two known loads give two equations for the two unknowns $v_{TH}$ and $R_{TH}$.

An example of such an analysis, with hypothetical numbers: suppose a network has $v_{TH} = 3.6\ \text{V}$ and $R_{TH} = 1.2\ \text{k}\Omega$. The predicted loaded voltages are

| load | prediction $v = 3.6\, R_L/(1.2 + R_L)$ |
|---|---|
| $0.56\ \text{k}\Omega$ | $1.145\ \text{V}$ |
| $1\ \text{k}\Omega$ | $1.636\ \text{V}$ |
| $2.2\ \text{k}\Omega$ | $2.329\ \text{V}$ |

Measured values that match to within the meter's tolerance confirm that the network is well described by the equivalent; a growing disagreement at small $R_L$ is a typical sign that the network has a nonlinearity, or that the source cannot supply the larger current without its own output drooping.

## 2.11 Exercises

1. **(Concept)** A network has $b = 8$ elements and $n = 5$ nodes. How many unknowns does the basic KVL and KCL method have, and how many independent element, KCL and KVL equations? Then explain why the sum of all $n$ KCL equations is identically zero, and why that means KCL at *ground* may be skipped in the node method.
2. **(Proof)** (a) Two resistors $R_1$ and $R_2$ are in series across a voltage $V$. Prove that the voltage across $R_2$ is $V R_2/(R_1 + R_2)$. (b) Two resistors are in parallel and a current $I$ enters the pair. Prove that the current through $R_1$ is $I R_2/(R_1 + R_2)$. (c) Evaluate both for $V = 15\ \text{V}$, $I = 10\ \text{mA}$, $R_1 = 2\ \text{k}\Omega$, $R_2 = 3\ \text{k}\Omega$.
3. **(Computation)** (Adapted from Problem Set 2.) A $24\ \text{V}$ source drives a $4\ \Omega$ resistor in series with a parallel pair: $12\ \Omega$ on one side, and on the other side $2\ \Omega$ in series with $4\ \Omega$. Find the current from the source, the voltage across the parallel pair, the power in the $12\ \Omega$ resistor, and the power in the $2\ \Omega$ resistor.
4. **(Computation)** (Adapted from Problem Set 2.) (a) Find the resistance seen at the port of this network: $5\ \Omega$ in series with the parallel combination of $15\ \Omega$ and a series pair $4\ \Omega$, $11\ \Omega$. (b) Find the resistance of $4\ \Omega$, $6\ \Omega$ and $12\ \Omega$ in parallel. (c) The bridge of Section 2.2 has the source current $-8/3\ \text{mA}$ at $12\ \text{V}$. What resistance does the source see?
5. **(Computation)** (Adapted from Problem Set 2.) A $12\ \text{V}$ source feeds node 1 through $R_1 = 2\ \text{k}\Omega$. Further resistors: $R_2 = 2\ \text{k}\Omega$ between nodes 1 and 2, $R_3 = 2\ \text{k}\Omega$ from node 1 to ground, $R_4 = 1\ \text{k}\Omega$ from node 2 to ground, $R_5 = 0.5\ \text{k}\Omega$ between nodes 2 and 3, $R_6 = 2\ \text{k}\Omega$ from node 3 to ground, and a current source of $4\ \text{mA}$ pushing current into node 3. The source's other terminal is ground. Write the node equations in the form $\mathbf{G}\mathbf{e} = \mathbf{s}$, solve for $e_1, e_2, e_3$, and verify the answer by a power balance.
6. **(Concept)** Which of these is a linear element or network in the sense of Section 2.5? Explain by testing homogeneity and additivity. (a) A resistor, $v = Ri$. (b) The exponential diode model $i = I_s(e^{v/V_T} - 1)$. (c) The device with $v = 2i + 3$ (volts, with $i$ in mA and $2$ in $\text{k}\Omega$). (d) The power absorbed by a resistor as a function of its voltage.
7. **(Computation)** A node $e$ is connected to a $10\ \text{V}$ source through $R_1 = 2\ \text{k}\Omega$, to a $4\ \text{V}$ source through $R_2 = 4\ \text{k}\Omega$, and to ground through $R_3 = 4\ \text{k}\Omega$. Find $e$ by superposition and check by the node method. What is the current in $R_3$?
8. **(Computation and concept)** Two ideal voltage sources of $3\ \text{V}$ and $4\ \text{V}$ in series drive a $2\ \text{k}\Omega$ resistor. Compute the power in the resistor, and compare with the sum of the powers with each source alone. Identify the cross term algebraically.
9. **(Proof)** (a) Let $\mathbf{G}\mathbf{e} = \mathbf{s}$ be the node equations of a resistor network, with $\mathbf{G}$ invertible. Prove from this that every node voltage satisfies homogeneity and additivity as a function of the vector of source values. (b) Check numerically with the circuit of Section 2.6 for $V = 18$ and $I = -3\ \text{mA}$, using the single-source responses.
10. **(Computation)** (Adapted from Quiz 1, Spring 2004.) The $i$–$v$ characteristic of a network is a straight line that crosses the voltage axis at $v = 6\ \text{V}$ and the current axis at $i = -2\ \text{mA}$ (current into the $+$ terminal). (a) Find $v_{TH}$, $R_{TH}$ and the Norton parameters. (b) The network is connected to a $6\ \text{k}\Omega$ resistor in parallel with a $2\ \text{mA}$ current source that pushes current into the $+$ terminal. Find $v$ and the current $i$ into the network. (c) Which single load resistor would receive maximum power from this network, and how much power?
11. **(Computation)** Find the Thévenin equivalent at the node of a circuit made of: a $12\ \text{V}$ source in series with $3\ \text{k}\Omega$ feeding the node, a $2\ \text{mA}$ current source pushing current into the node, and $6\ \text{k}\Omega$ from the node to ground, using source transformations only. Then find the voltage if a $6\ \text{k}\Omega$ load is added.
12. **(Computation)** Take the bridge of Section 2.2 and remove $R_3$, so that the port is the pair of nodes $B$ (the $+$ terminal) and $D$. Find $v_{TH}$ and $R_{TH}$, then reconnect $R_3 = 2\ \text{k}\Omega$ and find its current. Compare with the full solution of Section 2.2.
13. **(Proof and computation)** (a) Show that the power delivered to $R_L$ by a source $(v_{TH}, R_{TH})$ is maximal at $R_L = R_{TH}$ without calculus, by writing $(R_{TH} + R_L)^2 = (R_{TH} - R_L)^2 + 4 R_{TH} R_L$. (b) Show that $R_L = R_{TH}/2$ and $R_L = 2R_{TH}$ each deliver $8/9$ of the maximum. (c) Compute the maximum power for the source of Exercise 12.
14. **(Application)** (Adapted from Quiz 1, Spring 2007.) A battery has open-circuit voltage $3.0\ \text{V}$. With a $100\ \Omega$ load, its terminal voltage is $2.4\ \text{V}$. Find the internal resistance, the short-circuit current, the power dissipated inside the battery and in the load, and the efficiency.
15. **(Application)** (Adapted from Lab 1.) You cannot short-circuit a source safely. You connect $1\ \text{k}\Omega$ across it and measure $1.64\ \text{V}$, then replace it by $2.2\ \text{k}\Omega$ and measure $2.33\ \text{V}$. Find $v_{TH}$ and $R_{TH}$. Predict the voltage across a $560\ \Omega$ load.
16. **(Concept)** The Thévenin form $(8\ \text{V},\ \tfrac23\ \text{k}\Omega)$ and the Norton form $(12\ \text{mA},\ \tfrac23\ \text{k}\Omega)$ are equivalent at the port. (a) Compare the power dissipated in the internal resistor of each at open circuit and at short circuit. (b) Explain why a network that consists only of an ideal current source has a Norton form but no Thévenin form. (c) Why can a Thévenin equivalent not be used to find the current in a resistor *inside* the original network?
17. **(Application, beyond the course)** A sensor has Thévenin resistance $10\ \text{k}\Omega$. It is read by an instrument with input resistance $R_{in}$. What is the smallest $R_{in}$ that keeps the reading within $1\%$ of the open-circuit voltage? What is the actual error if $R_{in} = 1\ \text{M}\Omega$?

### Solutions

> **Solution 2.1**
>
> Unknowns: $2b = 16$. Independent equations: $b = 8$ element laws, $n - 1 = 4$ KCL equations, and $b - n + 1 = 4$ KVL equations. Total $8 + 4 + 4 = 16$ ✓.
>
> Each branch current leaves one node and enters another, so in the sum of all $n$ KCL equations it appears once as $+i$ and once as $-i$. The sum is $0 = 0$. Therefore the last KCL equation is implied by the other $n - 1$ and carries no new information. In the node method the ground node's KCL is that redundant equation, so skipping it loses nothing. (Check: in Section 2.2 the three equations at $A$, $B$, $D$ sum to the negative of the equation at $C$.)

> **Solution 2.2**
>
> (a) The same current $i$ flows in both resistors (KCL), so $V = iR_1 + iR_2$ (KVL), giving $i = V/(R_1 + R_2)$. The voltage across $R_2$ is $iR_2 = V R_2/(R_1 + R_2)$.
>
> (b) Both resistors have the same voltage $v$ (KVL), and $I = v/R_1 + v/R_2 = v(R_1 + R_2)/(R_1 R_2)$ (KCL), so $v = I R_1 R_2/(R_1 + R_2)$. Then $i_1 = v/R_1 = I R_2/(R_1 + R_2)$.
>
> (c) $v_2 = 15 \cdot 3/5 = 9\ \text{V}$. $i_1 = 10 \cdot 3/5 = 6\ \text{mA}$, and $i_2 = 10 \cdot 2/5 = 4\ \text{mA}$. Check: $6 + 4 = 10$, and $6 \cdot 2 = 4 \cdot 3 = 12\ \text{V}$ is the same voltage on both. Note that the *larger* resistor gets the *smaller* share of the current.

> **Solution 2.3**
>
> The branch $2 + 4 = 6\ \Omega$ in parallel with $12\ \Omega$: $6 \cdot 12/18 = 4\ \Omega$. Total: $4 + 4 = 8\ \Omega$. The source current is $24/8 = 3\ \text{A}$. The voltage across the parallel pair is $3 \cdot 4 = 12\ \text{V}$ (this is also $24 - 3 \cdot 4$ across the series resistor ✓).
>
> The $12\ \Omega$ resistor has power $12^2/12 = 12\ \text{W}$. The $6\ \Omega$ branch carries $12/6 = 2\ \text{A}$, so the $2\ \Omega$ resistor dissipates $2^2 \cdot 2 = 8\ \text{W}$. Check: currents $2 + 1 = 3\ \text{A}$ ✓.

> **Solution 2.4**
>
> (a) $4 + 11 = 15\ \Omega$; in parallel with $15\ \Omega$: $7.5\ \Omega$; plus $5\ \Omega$: $12.5\ \Omega$.
>
> (b) $G = 1/4 + 1/6 + 1/12 = (3 + 2 + 1)/12 = 1/2\ \text{S}$, so $R = 2\ \Omega$ (less than the smallest, $4\ \Omega$ ✓).
>
> (c) $R = V/|i| = 12/(8/3) = 4.5\ \text{k}\Omega$. This could not be found by series/parallel reduction because of the bridging resistor; it comes from the solved circuit. Check with power: the source delivers $32\ \text{mW}$, and $12^2/4.5 = 32$ ✓.

> **Solution 2.5**
>
> Conductances in mS: $G_1 = G_2 = G_3 = \tfrac12$, $G_4 = 1$, $G_5 = 2$, $G_6 = \tfrac12$. Node 1: $G_1(e_1 - 12) + G_2(e_1 - e_2) + G_3 e_1 = 0$. Node 2: $G_2(e_2 - e_1) + G_4 e_2 + G_5(e_2 - e_3) = 0$. Node 3: $G_5(e_3 - e_2) + G_6 e_3 - 4 = 0$. Collecting:
>
> The three rows read $1.5 e_1 - 0.5 e_2 = 6$, $-0.5 e_1 + 3.5 e_2 - 2 e_3 = 0$ and $-2 e_2 + 2.5 e_3 = 4$, with the symmetric matrix of conductances (diagonal $1.5$, $3.5$, $2.5$; off-diagonal $-0.5$ and $-2$). Eliminate: from row 1, $e_1 = 4 + e_2/3$. Row 3: $e_3 = (4 + 2e_2)/2.5 = 1.6 + 0.8 e_2$. Row 2: $-0.5(4 + e_2/3) + 3.5 e_2 - 2(1.6 + 0.8 e_2) = 0$, i.e. $-2 - e_2/6 + 3.5 e_2 - 3.2 - 1.6 e_2 = 0$, so $(1.7333\ldots) e_2 = 5.2$ and $e_2 = 3\ \text{V}$. Then $e_1 = 5\ \text{V}$ and $e_3 = 4\ \text{V}$.
>
> Power check: the voltage source supplies $12 \cdot (12 - 5)/2 = 42\ \text{mW}$; the current source supplies $4 \cdot 4 = 16\ \text{mW}$. The resistors absorb $R_1$: $7^2/2 = 24.5$, $R_2$: $2^2/2 = 2$, $R_3$: $25/2 = 12.5$, $R_4$: $9$, $R_5$: $1^2/0.5 = 2$, $R_6$: $16/2 = 8$, total $58\ \text{mW} = 42 + 16$ ✓.

> **Solution 2.6**
>
> (a) Linear: $R(\alpha i) = \alpha(Ri)$ and $R(i_1 + i_2) = Ri_1 + Ri_2$.
>
> (b) Nonlinear: doubling $v$ does not double $i$ (the exponential is not a straight line). For small $v$, $i \approx I_s v/V_T$ is nearly linear, which is the "small region that appears linear" the course uses later.
>
> (c) Not linear as a two-terminal element: at $i = 1$ we get $v = 5$, at $i = 2$ we get $v = 7$, but homogeneity would require $10$. It is "affine": a resistor in series with a constant source. Such an element *is* allowed inside a linear network *if* you treat the $3\ \text{V}$ as an independent source and the $2i$ as a resistor. That is exactly what Thévenin's form is.
>
> (d) Not linear: $p = v^2/R$; doubling $v$ quadruples $p$, and $(v_1 + v_2)^2 \ne v_1^2 + v_2^2$ in general.

> **Solution 2.7**
>
> *Source 1 alone* (short the 4 V source): $R_2$ and $R_3$ in parallel give $2\ \text{k}\Omega$, which divides with $R_1$: $e_1 = 10 \cdot 2/(2 + 2) = 5\ \text{V}$. *Source 2 alone* (short the 10 V source): $R_1 \| R_3 = 2 \cdot 4/6 = 4/3\ \text{k}\Omega$, which divides with $R_2 = 4$: $e_2 = 4 \cdot (4/3)/(4/3 + 4) = 4 \cdot \tfrac14 = 1\ \text{V}$. Total $e = 6\ \text{V}$.
>
> Node method: $(10 - e)/2 + (4 - e)/4 = e/4$. Multiply by 4: $20 - 2e + 4 - e = e$, so $24 = 4e$, $e = 6\ \text{V}$ ✓. The current in $R_3$ is $6/4 = 1.5\ \text{mA}$ (downward).

> **Solution 2.8**
>
> Total voltage $7\ \text{V}$: $P = 49/2 = 24.5\ \text{mW}$. Separately: $9/2 = 4.5$ and $16/2 = 8$, sum $12.5\ \text{mW}$. The difference is $12\ \text{mW}$. Algebraically, $(v_1 + v_2)^2/R = v_1^2/R + v_2^2/R + 2v_1 v_2/R$, and the cross term is $2 \cdot 3 \cdot 4/2 = 12\ \text{mW}$ ✓. The two sources are *series-aiding* here; with opposite polarity the cross term would be negative. Superposition applies to the voltage ($3 + 4 = 7$) but not to the quadratic quantity power.

> **Solution 2.9**
>
> (a) Write $\mathbf{e} = \mathbf{G}^{-1}\mathbf{s}$. If every source value is multiplied by $\alpha$, then $\mathbf{s}$ becomes $\alpha\mathbf{s}$ (each entry of $\mathbf{s}$ is a sum of source values times fixed conductances or $\pm 1$), so $\mathbf{e}$ becomes $\mathbf{G}^{-1}(\alpha\mathbf{s}) = \alpha\mathbf{e}$: homogeneity. If $\mathbf{s}$ and $\mathbf{s}'$ come from two sets of source values, the combined source set has $\mathbf{s} + \mathbf{s}'$ and solution $\mathbf{G}^{-1}(\mathbf{s} + \mathbf{s}') = \mathbf{e} + \mathbf{e}'$: additivity. Matrix multiplication is linear, which is what drives both.
>
> (b) Single responses to $V = 9$ and $I = 3$: $e_V = 6$, $e_I = 2$. Scale $V$ by $2$ and $I$ by $-1$: $e = 2 \cdot 6 + (-1) \cdot 2 = 10\ \text{V}$. Direct: $1.5\,e = 18 - 3 = 15$, so $e = 10\ \text{V}$ ✓.

> **Solution 2.10**
>
> (a) $v_{TH} = 6\ \text{V}$ (the open-circuit point). $|i_{sc}| = 2\ \text{mA}$, so $I_N = 2\ \text{mA}$ and $R_{TH} = R_N = 6/2 = 3\ \text{k}\Omega$.
>
> (b) The network obeys $v = 6 + 3i$ ($i$ in mA, $v$ in V). The external current into the $+$ terminal node from the source is $2\ \text{mA}$, and the resistor takes $v/6$ away, so $i = 2 - v/6$. Substitute: $v = 6 + 3(2 - v/6) = 12 - v/2$, so $\tfrac32 v = 12$ and $v = 8\ \text{V}$, and $i = 2 - 8/6 = \tfrac23\ \text{mA}$. Check: $6 + 3 \cdot \tfrac23 = 8$ ✓.
>
> (c) $R_L = R_{TH} = 3\ \text{k}\Omega$, and $P_{\max} = 6^2/(4 \cdot 3) = 3\ \text{mW}$ (Section 2.9).

> **Solution 2.11**
>
> Transform $12\ \text{V}$ with $3\ \text{k}\Omega$ into $12/3 = 4\ \text{mA}$ in parallel with $3\ \text{k}\Omega$. Now at the node, the sources $4 + 2 = 6\ \text{mA}$ (both pushing in) are in parallel, and the resistors $3\ \text{k}\Omega$ and $6\ \text{k}\Omega$ are in parallel: $\tfrac13 + \tfrac16 = \tfrac12$, so $2\ \text{k}\Omega$. Norton: $6\ \text{mA}$, $2\ \text{k}\Omega$. Thévenin: $v_{TH} = 6 \cdot 2 = 12\ \text{V}$, $R_{TH} = 2\ \text{k}\Omega$.
>
> With a $6\ \text{k}\Omega$ load: $v = 12 \cdot 6/(2 + 6) = 9\ \text{V}$. Check by the node method with the load: $(\tfrac13 + \tfrac16 + \tfrac16)e = 12/3 + 2 = 6$, so $\tfrac23 e = 6$, $e = 9\ \text{V}$ ✓.

> **Solution 2.12**
>
> Without $R_3$: $B$ is the middle of the divider $R_1$, $R_2$ across $12\ \text{V}$: $e_B = 12 \cdot 6/9 = 8\ \text{V}$. $D$ is the middle of $R_4$, $R_5$: $e_D = 12 \cdot 4/10 = 4.8\ \text{V}$. So $v_{TH} = 8 - 4.8 = 3.2\ \text{V}$.
>
> Resistance with the source shorted: from $B$, $R_1$ and $R_2$ both go to the shorted source node (which is ground), so they are in parallel: $3 \cdot 6/9 = 2\ \text{k}\Omega$. From $D$: $R_4 \| R_5 = 6 \cdot 4/10 = 2.4\ \text{k}\Omega$. These two are in series between $B$ and $D$: $R_{TH} = 4.4\ \text{k}\Omega$.
>
> Reconnect $R_3 = 2$: $i_3 = 3.2/(4.4 + 2) = 0.5\ \text{mA}$ and $v_3 = 1\ \text{V}$. These agree with the $R_3$ row of the table in Section 2.2 ($1\ \text{V}$, $\tfrac12\ \text{mA}$) ✓: the Thévenin method found one current without solving the whole bridge.

> **Solution 2.13**
>
> (a) $P = v_{TH}^2 R_L/(R_{TH} + R_L)^2 = v_{TH}^2 R_L/\left[(R_{TH} - R_L)^2 + 4 R_{TH} R_L\right]$. Dividing the numerator and denominator by $R_L$: $P = v_{TH}^2/\left[(R_{TH} - R_L)^2/R_L + 4R_{TH}\right]$. The term $(R_{TH} - R_L)^2/R_L$ is never negative and is zero only at $R_L = R_{TH}$, so the denominator is smallest, hence $P$ largest, there. $P_{\max} = v_{TH}^2/(4R_{TH})$.
>
> (b) $R_L = R_{TH}/2$: $P = v_{TH}^2 \cdot \tfrac12 R_{TH}/(\tfrac32 R_{TH})^2 = \tfrac{2}{9}\, v_{TH}^2/R_{TH} = \tfrac89 \cdot \tfrac{v_{TH}^2}{4R_{TH}}$. $R_L = 2R_{TH}$: $P = v_{TH}^2 \cdot 2R_{TH}/(3R_{TH})^2 = \tfrac29\, v_{TH}^2/R_{TH}$, the same.
>
> (c) $3.2^2/(4 \cdot 4.4) = 10.24/17.6 \approx 0.582\ \text{mW}$, at $R_L = 4.4\ \text{k}\Omega$.

> **Solution 2.14**
>
> $R_{TH} = R_L(v_{TH} - v)/v = 100 \cdot 0.6/2.4 = 25\ \Omega$. Short-circuit current $3/25 = 120\ \text{mA}$. The current under load is $2.4/100 = 24\ \text{mA}$ (also $3/125 = 24\ \text{mA}$ ✓). Power in the battery's internal resistance: $(0.024)^2 \cdot 25 = 14.4\ \text{mW}$. Power in the load: $2.4 \cdot 0.024 = 57.6\ \text{mW}$. Efficiency $57.6/72 = 80\%$ (also $R_L/(R_{TH} + R_L) = 100/125$ ✓).

> **Solution 2.15**
>
> Use $v(R_{TH} + R_L) = v_{TH} R_L$ for each load. With $R_L = 1$: $1.64(R_{TH} + 1) = v_{TH}$. With $R_L = 2.2$: $2.33(R_{TH} + 2.2) = 2.2\, v_{TH}$. Substitute the first into the second: $2.33 R_{TH} + 5.126 = 2.2 \cdot 1.64\,(R_{TH} + 1) = 3.608 R_{TH} + 3.608$, so $1.518 = 1.278 R_{TH}$, $R_{TH} \approx 1.188\ \text{k}\Omega$ and $v_{TH} = 1.64 \cdot 2.188 \approx 3.59\ \text{V}$. (The true values behind the readings were $3.6\ \text{V}$ and $1.2\ \text{k}\Omega$: the three-digit readings give about $1\%$ error.)
>
> Prediction for $0.56\ \text{k}\Omega$: $v = 3.59 \cdot 0.56/(1.188 + 0.56) \approx 1.15\ \text{V}$.

> **Solution 2.16**
>
> (a) Open circuit: the Thévenin form carries no current, so the internal resistor dissipates $0$. The Norton form has the whole $12\ \text{mA}$ through $\tfrac23\ \text{k}\Omega$: $12^2 \cdot \tfrac23 = 96\ \text{mW}$. Short circuit: Thévenin has $12\ \text{mA}$ through $\tfrac23\ \text{k}\Omega$, i.e. $96\ \text{mW}$; the Norton resistor has $0\ \text{V}$ across it, so $0$. The powers inside differ, though the port voltages and currents agree.
>
> (b) An ideal current source $I_0 \ne 0$ alone (pushing $I_0$ out of the $+$ terminal) has $i = -I_0$ at every $v$: in the axes of Figure 2.5 ($i$ vertical, $v$ horizontal) it is a horizontal line that never meets the voltage axis. So there is no open-circuit point ($i = 0$ is impossible), hence no finite $v_{TH}$, and $v$ changes with no change in $i$, so no finite $R_{TH}$ either: $v = v_{TH} + R_{TH}i$ cannot represent it. The Norton form is $I_N = I_0$ with $R_N = \infty$ (the resistor omitted), which reproduces $i = -I_0$ exactly.
>
> (c) The equivalent reproduces only the port's $v$ and $i$. Everything inside was replaced by a fictitious source and resistor, so a resistor that disappeared into $R_{TH}$ no longer exists in the model. Compute its current in the original circuit, using the port voltage found from the equivalent.

> **Solution 2.17**
>
> The reading is $v = v_{oc} R_{in}/(R_{TH} + R_{in})$, so the relative error is $1 - R_{in}/(R_{TH} + R_{in}) = R_{TH}/(R_{TH} + R_{in})$. For this to be at most $0.01$: $100 R_{TH} \le R_{TH} + R_{in}$, so $R_{in} \ge 99 R_{TH} = 990\ \text{k}\Omega$. With $R_{in} = 1\ \text{M}\Omega$ the error is $10/1010 \approx 0.99\%$. A $10\ \text{M}\Omega$ input would give $0.1\%$.

## 2.12 Summary

The chapter built a toolbox for linear resistive networks, each tool a consequence of the two Kirchhoff laws and the element laws.

- **Basic KVL and KCL method.** $2b$ unknowns, $b$ element laws, $n - 1$ KCL equations and $b - n + 1$ KVL equations. It always works and is rarely the best choice.
- **Element combination.** Series resistances add; parallel conductances add. Voltage and current dividers follow from KVL and KCL. Use these first.
- **Node method.** Pick ground, name the unknown node voltages, write KCL with $G(e_k - e_j)$, and solve $\mathbf{G}\mathbf{e} = \mathbf{s}$. The conductance matrix is symmetric, with diagonal entries equal to the sum of attached conductances.
- **Linearity.** Homogeneity plus additivity. Node voltages and element currents are linear in the independent sources. Power is not.
- **Superposition.** Response to several independent sources equals the sum of the responses to each alone: short voltage sources, open current sources.
- **Thévenin.** At any port of a linear network with a unique solution, $v = v_{TH} + R_{TH}\, i$, with $v_{TH}$ the open-circuit voltage and $R_{TH}$ the resistance with sources off.
- **Norton.** $I_N = v_{TH}/R_{TH}$ in parallel with $R_{TH}$; $R_{TH} = |v_{oc}/i_{sc}|$; source transformation swaps the two forms.
- **Real sources.** $v = v_{TH} R_L/(R_{TH} + R_L)$; maximum load power $v_{TH}^2/(4R_{TH})$ at $R_L = R_{TH}$, with $50\%$ efficiency.

Common mistakes to avoid: adding powers instead of voltages in superposition, forgetting to short voltage sources and open current sources (the reverse is wrong), forgetting that the equivalent is valid only at the port, and mixing the signs of port current and source current.

## Sources

- MIT OpenCourseWare, 6.002 Circuits and Electronics, Spring 2007 (Anant Agarwal and Jeffrey Lang), https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/ : Lecture 2 (basic KVL and KCL method, element combination, node method) and Lecture 3 (linearity, superposition, Thévenin and Norton methods), with the accompanying lecture slides.
- Demonstrations 2 (KVL and KCL on a resistor bridge), 3 (the water vat as a linear system) and 5 (superposition using resistors).
- Homework 2 (network resistance, node equations, Thévenin and Norton equivalents). Exercises 3, 4 and 5 are adapted from it.
- Laboratory 1 (Thévenin and Norton equivalents and logic gates). Exercise 15 and the measurement procedure of Section 2.10 are adapted from it.
- Quiz 1 papers: Spring 2007 (battery internal resistance) and Spring 2004 (network characteristics and maximum load power). Exercises 10 and 14 are adapted from them.
- The lectures and homework point to the course notes (Agarwal and Lang, *Foundations of Analog and Digital Electronic Circuits*) for the proofs of the series and parallel rules and for superposition with dependent sources. Those notes were not used here.
- Beyond the course: Exercise 17 (instrument loading) is author-created.
