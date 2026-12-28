## 4.1 The optimum is only the beginning

A linear program is solved once, but its data is never exact. A bakery's oven time is an estimate, a profit per batch is an average, a demand limit is a forecast. When the solver prints "optimal", the honest next questions are all of the form *what if this number were a little different?* Three of them come up constantly:

- If I could buy one more unit of a resource, how much is it worth to me, and for how many units does that value stay true?
- If a profit or cost figure is wrong, by how much can it be wrong before my plan stops being the best plan?
- If someone proposes a product that is not in the model, can I tell whether it is worth making without rebuilding and re-solving the whole model?

Re-solving is always possible for a small model, and Lecture 6 of MIT 15.053 does not pretend otherwise. Its argument is that a solver hands you the answers to hundreds of such questions in one report, that re-solving is impractical when a model has thousands of constraints, and that reading the report correctly needs the theory behind it. This chapter develops that theory from two directions: pictures in two variables (Tutorial 5), then the final simplex tableau (Lecture 6, the recitations and Problem Set 4).

The last chapter ended with a simplex method that stops at an optimal basis. Here is the key fact this chapter exploits: the final tableau contains far more than the optimal plan. It also contains the marginal value of every resource, the "price" of every product you did not make, and the safe range of every number in the model.

### The running example: Mill Street Bakery

A bakery makes two products. Let $x$ be the number of batches of loaves and $y$ the number of batches of rolls baked this week. Money is measured in hundreds of dollars, so a profit of 5 means \$500.

| | Loaves (per batch) | Rolls (per batch) | Available |
|---|---|---|---|
| Oven hours | 1 | 1 | 10 |
| Flour sacks | 3 | 1 | 18 |
| Roll orders (batches) | 0 | 1 | at most 8 |
| Profit | 5 | 4 | |

The linear program is

$$
\begin{aligned}
\max\ & 5x + 4y\\
\text{s.t. } & x + y \le 10 \quad\text{(oven)}\\
& 3x + y \le 18 \quad\text{(flour)}\\
& y \le 8 \quad\text{(roll orders)}\\
& x,\ y \ge 0 .
\end{aligned}
$$

The feasible region is a polygon with five corners: $(0,0)$, $(6,0)$, $(4,6)$, $(2,8)$ and $(0,8)$. The objective values at the corners are 0, 30, 44, 42 and 32. The best corner is $(4, 6)$, with profit $z = 44$, that is \$4,400. At this corner the oven and flour constraints hold with equality (we call them **binding**: $4 + 6 = 10$ and $12 + 6 = 18$) and the roll-order constraint does not ($6 < 8$, so it has a **slack** of 2).

Every number in the program, the 10, the 18, the 8, the 5 and the 4, may be off. We now ask what each one is worth.

## 4.2 Shadow prices in two dimensions

### One more oven hour

Suppose the bakery can rent the oven for an extra hour at no charge: the oven constraint becomes $x + y \le 10 + \Delta$, with $\Delta$ (Greek capital "delta") the change in the right-hand side. Because a bigger feasible region cannot make the maximum smaller, the profit can only go up or stay the same. By how much?

Tutorial 5 gives the method: do not re-solve from scratch, but follow the *corner point*. At the current optimum the oven and flour lines cross. For small $\Delta$ they still cross at a corner of the new region, so the new optimum is still the intersection of the two lines, now at a slightly different place:

$$
\begin{aligned}
x + y &= 10 + \Delta\\
3x + y &= 18 .
\end{aligned}
$$

Subtract the first equation from the second: $2x = 8 - \Delta$, so $x = 4 - \tfrac{\Delta}{2}$. Then $y = 10 + \Delta - x = 6 + \tfrac{3\Delta}{2}$. The profit at this corner is

$$
z(\Delta) = 5\left(4 - \frac{\Delta}{2}\right) + 4\left(6 + \frac{3\Delta}{2}\right) = 20 - \frac{5\Delta}{2} + 24 + 6\Delta = 44 + \frac{7}{2}\,\Delta .
$$

Two things are worth seeing. First, the profit is a *linear* function of $\Delta$, so the gain per extra hour is a constant, $7/2 = 3.5$ (\$350 per oven hour). Second, the formula cannot be used forever, because it describes a corner and a corner only stays optimal while it is feasible. The solution $(4 - \Delta/2,\ 6 + 3\Delta/2)$ must satisfy the constraints we ignored:

- $y \ge 0$ requires $6 + 3\Delta/2 \ge 0$, i.e. $\Delta \ge -4$.
- $y \le 8$ requires $6 + 3\Delta/2 \le 8$, i.e. $\Delta \le 4/3$.
- $x \ge 0$ requires $\Delta \le 8$, which is weaker than $\Delta \le 4/3$.

So the formula holds exactly for $-4 \le \Delta \le 4/3$. Tutorial 5 states this principle: the shadow price stays valid as long as the corner point stays feasible, because feasibility is all the corner needs to stay optimal.

> **Definition: shadow price**
>
> The **shadow price** of a constraint is the rate at which the optimal objective value changes per unit increase in the right-hand side of that constraint: $\pi_i = \dfrac{dz}{db_i}$. It is valid only inside the **allowable range** of the right-hand side, the interval of changes over which the current corner (basis) stays feasible, and so optimal. Lecture 6 puts the warning in capitals: the shadow price of the $i$-th constraint is *only* valid within the right-hand-side range of that constraint.

The symbol $\pi_i$ ("pi sub i") is the notation the recitations use for the shadow price of constraint $i$; collected into a row vector $\pi = (\pi_1, \dots, \pi_m)$ these numbers are called the **simplex multipliers**, for reasons Section 4.4 explains.

> **Worked example 4.1: one extra oven hour, and two extra**
>
> Oven $= 11$ is $\Delta = 1$, inside $[-4,\ 4/3]$, so the corner is $(4 - \tfrac12,\ 6 + \tfrac32) = (3.5,\ 7.5)$ and $z = 44 + 3.5 = 47.5$. Check: $3.5 + 7.5 = 11$, $3(3.5) + 7.5 = 18$, $7.5 \le 8$, and $5(3.5) + 4(7.5) = 17.5 + 30 = 47.5$.
>
> Oven $= 12$ is $\Delta = 2$, outside the range. The formula would predict $44 + 7 = 51$. The true optimum is the corner $(10/3,\ 8)$ at which the roll limit has become binding, with $z = 50/3 + 32 = 146/3 \approx 48.67$. The shadow price over-promised by about 2.33: once the roll orders are exhausted, extra oven time has nothing to bake.

### What happens beyond the range

Let us keep going in both directions and record $z$ as a function of the oven's right-hand side $b_1$.

- For $b_1 \ge 34/3 \approx 11.33$ the oven is no longer binding: the corner is $(10/3, 8)$, bounded by the flour and the roll orders. The shadow price of the oven is 0, and $z$ stays at $146/3$.
- For $6 \le b_1 \le 34/3$ the corner is the oven-flour intersection computed above, and the slope is $7/2$.
- For $0 \le b_1 \le 6$ the corner is $(b_1, 0)$ (bake only loaves, flour is not binding) and $z = 5 b_1$, slope 5.

The three slopes, 5, then 3.5, then 0, decrease as $b_1$ grows. Figure 4.1 draws this function.

<!-- visual:f4-1 -->

The figure shows profit against oven hours. The current plan sits on the middle segment; the dashed line extends that segment past its end and lies *above* the true curve on both sides. Hold on to this shape: the curve is piecewise linear and bends downward (is *concave*), a fact we prove in Section 4.5. It means the shadow price is a reliable guide only locally, and that extrapolating it always errs on the optimistic side: it overstates the gain from extra resource and understates the loss from lost resource.

### A constraint that is not binding

The roll-order constraint $y \le 8$ has slack 2 at the optimum. What is one more roll order worth? Nothing: the bakery already does not use all it has. Raising the limit from 8 to $8 + \Delta$ changes neither the corner $(4,6)$ nor its profit. Tutorial 5 and Lecture 6 state the rule: **a non-binding constraint has shadow price 0.** The allowable range tells you how far this remains true. The limit can go up forever (allowable increase unbounded) and can fall by the slack of 2, down to $y \le 6$, before it begins to cut off the plan. Below that, say $y \le 5$, the corner must move and profit falls.

> **Key idea: what a shadow price answers**
>
> A shadow price answers the question "how much would I pay, at most, for one more unit of this resource?". In a maximization with $\le$ constraints shadow prices are never negative. Binding constraints usually have positive prices (more of a scarce resource helps), though a binding constraint can have price 0 (Exercise 14); non-binding ones always have price 0 (you are not short of them). These statements hold only within the stated range and for one change at a time.

The shadow price of the flour constraint is $1/2$ (Exercise 2 asks you to derive it the way we did for the oven). Read together: at the current plan an oven hour is worth \$350, a flour sack \$50, a roll order nothing.

## 4.3 Objective coefficients in two dimensions

### Rotating the profit line

Now let the profit figure change. Suppose a loaf batch earns $5 + \delta$ instead of 5. The feasible region does not change at all; only the direction of the profit line $\,(5 + \delta)x + 4y = \text{constant}$ changes. Recall the geometric method of solving two-variable programs: slide the profit line as far as possible in the direction of increasing profit until it just touches the region. If $\delta$ is small the line merely tilts a little, and it still touches the region at the same corner. Tutorial 5 phrases it plainly: the optimal solution *does not change* if the revenue changes just a little, and then asks the real question, how far can the coefficient move?

The answer comes from the tilting line. The corner $(4,6)$ is the touching point as long as the profit line's slope is between the slopes of the two constraint lines that meet there. When the profit line becomes parallel to a neighboring edge, the whole edge ties for best; push further and the optimum jumps to the next corner.

<!-- visual:f4-2 -->

In the figure the two edges meeting at $(4,6)$ are the oven line (slope $-1$) and the flour line (slope $-3$). The profit line $5x + 4y = \text{const}$ has slope $-5/4$, which lies between $-1$ (oven) and $-3$ (flour), so $(4,6)$ is optimal. The picture lets you see the three regimes: a flatter line pivots the optimum to $(2,8)$, a steeper line to $(6,0)$.

### Ranges from the normal vectors

There is a cleaner way to compute the limits than comparing slopes. The vector $c = (5, 4)$ of profit coefficients is the direction of steepest improvement; the constraint $x + y \le 10$ has normal vector $(1, 1)$ and $3x + y \le 18$ has normal vector $(3, 1)$. The corner $(4, 6)$ is optimal exactly when the profit vector is a non-negative combination of the normals of the two binding constraints. With weights $\pi_1, \pi_2$:

$$
\begin{bmatrix}5\\4\end{bmatrix} = \pi_1\begin{bmatrix}1\\1\end{bmatrix} + \pi_2\begin{bmatrix}3\\1\end{bmatrix}
\quad\Longrightarrow\quad
\begin{aligned}\pi_1 + 3\pi_2 &= 5\\ \pi_1 + \pi_2 &= 4\end{aligned}
\quad\Longrightarrow\quad \pi_2 = \tfrac12,\ \ \pi_1 = \tfrac72 .
$$

These weights are 7/2 and 1/2, exactly the shadow prices of Section 4.2. That is not a coincidence, and Section 4.4 shows why. For now use the picture: the corner stays optimal while both weights stay non-negative.

Let the loaf profit be $c_1$ and keep the roll profit $c_2 = 4$. Solve $\pi_1 + 3\pi_2 = c_1$, $\pi_1 + \pi_2 = 4$ again: $2\pi_2 = c_1 - 4$, so $\pi_2 = (c_1 - 4)/2$, and $\pi_1 = 4 - \pi_2 = (12 - c_1)/2$. Both are non-negative exactly when

$$
4 \le c_1 \le 12 .
$$

At $c_1 = 4$ the profit vector $(4,4)$ is parallel to the oven normal: the whole oven edge from $(4,6)$ to $(2,8)$ ties at profit 40. At $c_1 = 12$ it is parallel to the flour normal and the edge from $(4,6)$ to $(6,0)$ ties at profit 72. Similarly, with $c_1 = 5$ held fixed, the roll profit may range over $5/3 \le c_2 \le 5$.

In terms of reports: the **allowable decrease** of the loaf coefficient is $5 - 4 = 1$ and the **allowable increase** is $12 - 5 = 7$; for rolls the allowable decrease is $4 - 5/3 = 7/3$ and the allowable increase is $5 - 4 = 1$.

> **Worked example 4.2: a roll price change**
>
> The bakery considers a premium roll that raises the roll profit from 4 to $4.5$, which is inside $[5/3, 5]$. The plan stays $(4, 6)$, so only the value changes: $z = 5(4) + 4.5(6) = 47$, a gain of $0.5 \times 6 = 3$. The change in profit is the change in coefficient times the quantity produced.
>
> A bigger raise to $c_2 = 6$ is outside the range. The optimum jumps to $(2,8)$ with $z = 5(2) + 6(8) = 58$. If we had (wrongly) kept the old plan, we would have reported $5(4) + 6(6) = 56$. The true optimum, 58, is higher: after leaving the range the model re-optimizes and does better than the old plan.

Two cautions belong here, both from Lecture 6. First, in a sensitivity analysis only one number changes at a time and everything else is held fixed; lowering a price in real life would also change demand, and the model does not know that. Second, the ranges say the plan *stays optimal*, they say nothing about whether the model is a good description of reality at the new numbers. When the lecture asks what happens if the Aardvark tablet's list price were changed from \$1,200 to \$11,200, the best answer is "all of the above", including that the model becomes very inaccurate because it assumes demand does not respond to price.

### An interactive

The next experiment lets you change the three profit and right-hand-side numbers of the bakery and see the optimum, its value and the shadow prices.

<!-- visual:i4-1 -->

Slide the oven hours and watch the profit follow a straight line, then change slope at the breakpoints. Slide $c_1$ or $c_2$ and watch the corner stay put until the profit line becomes parallel to an edge. At those exact boundary values the readout tells you the optimum is a whole edge.

## 4.4 From pictures to algebra: bases, multipliers and the final tableau

Pictures stop at two variables. The final simplex tableau of Chapter 3 carries the same information for any size of problem. This section shows where each number in it comes from, because that is what turns sensitivity analysis from a list of rules into something you can re-derive.

### A second running example: Tern Ceramics

A studio makes mugs, plates and vases. Let $x_1, x_2, x_3$ be the dozens of each made per week; profit is in tens of dollars per dozen.

| | Mugs | Plates | Vases | Available |
|---|---|---|---|---|
| Kiln slots | 1 | 1 | 1 | 30 |
| Glazing hours | 2 | 4 | 1 | 24 |
| Clay (kg) | 2 | 0 | 3 | 40 |
| Profit | 6 | 4 | 4 | |

$$
\max\ 6x_1 + 4x_2 + 4x_3 \quad\text{s.t.}\quad
\begin{aligned}
x_1 + x_2 + x_3 &\le 30 \quad\text{(kiln)}\\
2x_1 + 4x_2 + x_3 &\le 24 \quad\text{(glaze)}\\
2x_1 + 3x_3 &\le 40 \quad\text{(clay)}
\end{aligned}
\qquad x_1, x_2, x_3 \ge 0 .
$$

Adding slack variables $s_1, s_2, s_3$ (one per constraint) turns each inequality into an equation. Solving the program (Chapter 3's simplex method, or any solver) gives the optimal plan: 8 dozen mugs, no plates, 8 dozen vases, with profit $z = 6(8) + 4(8) = 80$, i.e. \$800. Kiln use is $8 + 0 + 8 = 16$ of 30, so $s_1 = 14$; glazing is $16 + 0 + 8 = 24$ of 24 and clay $16 + 24 = 40$ of 40, both fully used. The basic variables are $x_1, x_3, s_1$, three of them for three constraints.

### The final tableau

The tableau below follows the course's convention for a maximization problem: the top row holds the **reduced costs** and the right-hand entry is $-z$; the plan is optimal when every reduced cost in that row is $\le 0$.

| Basic | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ | RHS |
|---|---|---|---|---|---|---|---|
| $(-z)$ | 0 | $-6$ | 0 | 0 | $-5/2$ | $-1/2$ | $-80$ |
| $x_1$ | 1 | 3 | 0 | 0 | 3/4 | $-1/4$ | 8 |
| $x_3$ | 0 | $-2$ | 1 | 0 | $-1/2$ | 1/2 | 8 |
| $s_1$ | 0 | 0 | 0 | 1 | $-1/4$ | $-1/4$ | 14 |

Read the first body row as the equation $x_1 + 3x_2 + \tfrac34 s_2 - \tfrac14 s_3 = 8$: with $x_2 = s_2 = s_3 = 0$ it says $x_1 = 8$. The row equations are the original constraints rewritten so that each basic variable is isolated.

Where do the numbers come from? Let $A$ be the $3\times 3$ matrix of structural coefficients and $\mathbf{c}$ the profit vector. Write $[A\ \ I]$ for $A$ with the $3\times3$ identity (the slack columns) attached, and $\mathbf{b}$ for the right-hand side. For a chosen **basis**, let $B$ be the $3\times3$ matrix formed by the columns of $[A\ \ I]$ belonging to the basic variables, and $\mathbf{c}_B$ the row of their profit coefficients (0 for slacks). Making each basic column a unit column is multiplying the equations by $B^{-1}$, so the body of the final tableau is $B^{-1}[A\ \ I\ \ \mathbf{b}]$. In particular:

$$
\mathbf{x}_B = B^{-1}\mathbf{b} \quad(\text{values of the basic variables}),
\qquad
\pi = \mathbf{c}_B B^{-1} \quad(\text{simplex multipliers}).
$$

The top row is produced by subtracting multiples of the constraint rows from the original profit row until the basic columns show zero. Measured against the *original* constraint rows (row $i$ of $[A\ \ I\ \ \mathbf{b}]$), the net multiples are exactly the entries of $\pi = \mathbf{c}_B B^{-1}$: original row $i$ is subtracted $\pi_i$ times in total. (Measured against the *final* body rows, the multiples are instead the profits $\mathbf{c}_B$: final row $k$ is subtracted $c_{B_k}$ times. Both descriptions give the same top row, because the final rows are $B^{-1}$ times the original ones.) After that, the entry in column $j$ is

$$
\bar c_j = c_j - \pi A_j ,
$$

where $A_j$ is column $j$ of $[A\ \ I]$ and $\bar c_j$ ("c-bar sub j") is the **reduced cost**. For a basic variable $\bar c_j = c_j - \mathbf{c}_B B^{-1} A_j = c_j - c_j = 0$, because $B^{-1}A_j$ is a unit column. Finally the top-right entry is $-\pi\mathbf{b} = -\mathbf{c}_B\mathbf{x}_B = -z$.

This also explains the name "simplex multipliers" and gives the recipe the recitations use. A slack column $i$ has cost 0 and is the unit vector $e_i$, so its reduced cost is $0 - \pi e_i = -\pi_i$. Therefore:

> **Key idea: reading the multipliers off a tableau**
>
> If the starting tableau is in canonical form with the slack variables basic, then $\pi_i$ is the *negative* of the top-row entry under slack variable $i$ of the final tableau, and $z = \pi\mathbf{b}$. More generally, if a column began as the unit vector $e_i$ and has profit $c_k$ in the original top row, its final top-row entry is $c_k - \pi_i$, so $\pi_i = c_k - (\text{that entry})$; for a slack $c_k = 0$ and this is the rule above.

For the studio the slack entries are $(0, -5/2, -1/2)$, so $\pi = (0,\ 5/2,\ 1/2)$. For the bakery the top row's slack entries are $(-7/2, -1/2, 0)$, so $\pi = (7/2, 1/2, 0)$, the very numbers we found geometrically, and $\pi\mathbf{b} = 3.5(10) + 0.5(18) + 0(8) = 44 = z$.

> **Worked example 4.3: building the tableau from the basis**
>
> Basic columns for $x_1, x_3, s_1$ taken from $[A\ \ I]$ are $(1,2,2)$, $(1,1,3)$ and $(1,0,0)$, so $B = \begin{bmatrix}1&1&1\\2&1&0\\2&3&0\end{bmatrix}$ and $B^{-1} = \begin{bmatrix}0&3/4&-1/4\\0&-1/2&1/2\\1&-1/4&-1/4\end{bmatrix}$. Check by multiplying: the first row of $B$ times the three columns of $B^{-1}$ gives $(1, 0, 0)$; the second row of $B$ gives $(0,1,0)$ (for example $2\cdot\tfrac34 + 1\cdot(-\tfrac12) = 1$); the third gives $(0,0,1)$.
>
> Values: $\mathbf{x}_B = B^{-1}(30, 24, 40) = (0\cdot30 + \tfrac34\cdot24 - \tfrac14\cdot40,\ -\tfrac12\cdot24 + \tfrac12\cdot40,\ 30 - \tfrac14\cdot24 - \tfrac14\cdot40) = (8, 8, 14)$.
>
> Multipliers, with $\mathbf{c}_B = (6, 4, 0)$: $\pi = \mathbf{c}_B B^{-1} = (0 + 0 + 0,\ 6\cdot\tfrac34 - 4\cdot\tfrac12 + 0,\ -6\cdot\tfrac14 + 4\cdot\tfrac12 + 0) = (0, \tfrac52, \tfrac12)$.
>
> Reduced cost of the plates (column $(1, 4, 0)$): $\bar c_2 = 4 - (0\cdot1 + \tfrac52\cdot4 + \tfrac12\cdot0) = 4 - 10 = -6$. Value: $\pi\mathbf{b} = \tfrac52\cdot24 + \tfrac12\cdot40 = 60 + 20 = 80$. All four agree with the tableau.

The columns of $B^{-1}$ are, one for one, the tableau entries under $s_1, s_2, s_3$. Keep that in mind; it is what makes right-hand-side ranging a matter of reading one column.

### What the final tableau certifies

> **Theorem 4.1 (optimality certificate)**
>
> Let $B$ be a basis with $B^{-1}\mathbf{b} \ge 0$ (the basic solution is feasible) and $\bar c_j \le 0$ for every nonbasic variable $j$. Then the basic solution is optimal, with value $z = \pi\mathbf{b}$.

**Proof.** Split the variables into basic ($B$) and nonbasic ($N$). Any feasible point of $[A\ \ I]\mathbf{x} = \mathbf{b}$ satisfies $B\mathbf{x}_B + N\mathbf{x}_N = \mathbf{b}$, hence $\mathbf{x}_B = B^{-1}\mathbf{b} - B^{-1}N\mathbf{x}_N$. Its objective value is
$$
\mathbf{c}_B\mathbf{x}_B + \mathbf{c}_N\mathbf{x}_N = \mathbf{c}_B B^{-1}\mathbf{b} + (\mathbf{c}_N - \mathbf{c}_B B^{-1}N)\,\mathbf{x}_N = z + \bar{\mathbf{c}}_N\,\mathbf{x}_N .
$$
Every $\bar c_j \le 0$ and every $x_j \ge 0$, so $\bar{\mathbf{c}}_N\mathbf{x}_N \le 0$ and no feasible point beats $z$. The basic solution itself ($\mathbf{x}_N = 0$, $\mathbf{x}_B = B^{-1}\mathbf{b} \ge 0$) is feasible and attains $z$, so it is optimal. ∎

(A partial converse: if the basic solution is nondegenerate, meaning every basic variable is positive, and some $\bar c_j > 0$, then raising $x_j$ a little keeps the point feasible and, by the formula in the proof, raises the profit. So a nondegenerate optimal basis always satisfies both conditions. At a degenerate optimum the conditions can fail for a particular basis even though the point is optimal.)

The proof carries the whole philosophy of this chapter in its last line, and the theorem's two conditions are the key observation:

- Feasibility, $B^{-1}\mathbf{b} \ge 0$, involves $\mathbf{b}$ but not the profits $\mathbf{c}$.
- Optimality, $\bar c_j \le 0$, involves the profits (through $\pi$) but not $\mathbf{b}$.

Therefore **a change in the right-hand side can only spoil feasibility, and a change in profits can only spoil optimality.** As long as the affected condition still holds, the *same basis* is still optimal, so the plan is still found by solving the same linear system and everything varies linearly with the data. The two ranging questions of Sections 4.5 and 4.6 are just "how far can I push before one inequality in the certificate fails?".

It also explains the geometric coincidence from Section 4.3. For a basic structural variable $x_j$ the identity $\bar c_j = 0$ says $c_j = \pi A_j$. For the bakery, where $x$ and $y$ are basic, these two equations read $\pi_1 + 3\pi_2 + 0\pi_3 = 5$ and $\pi_1 + \pi_2 + \pi_3 = 4$, with $\pi_3 = 0$ because the roll constraint is not binding: exactly the "profit vector is a combination of the binding normals" computation we did.

## 4.5 Right-hand sides: shadow prices and their ranges

### Derivation

Increase the right-hand side of constraint $i$ by $\Delta$, so $\mathbf{b}$ becomes $\mathbf{b} + \Delta e_i$, where $e_i$ is the unit vector with a 1 in row $i$. The basis $B$ and therefore $\pi$, $\bar c_j$ do not change. The basic variables become

$$
\mathbf{x}_B(\Delta) = B^{-1}(\mathbf{b} + \Delta e_i) = \mathbf{x}_B + \Delta\, B^{-1}e_i ,
$$

and $B^{-1}e_i$ is column $i$ of $B^{-1}$, that is, the tableau column under slack $s_i$. By Theorem 4.1 the basis remains optimal as long as $\mathbf{x}_B(\Delta) \ge 0$, and then

$$
z(\Delta) = \pi(\mathbf{b} + \Delta e_i) = z + \pi_i\,\Delta .
$$

That proves what Section 4.2 observed: **the shadow price of constraint $i$ is $\pi_i$**, the multiplier, and $z$ is linear in $\Delta$ on the interval where $\mathbf{x}_B(\Delta) \ge 0$. Write $d = B^{-1}e_i$ with entries $d_k$, and $(\mathbf{x}_B)_k$ for the $k$-th entry of $\mathbf{x}_B$ (the value of the basic variable in row $k$). Row $k$ requires $(\mathbf{x}_B)_k + \Delta d_k \ge 0$: when $d_k < 0$ this caps $\Delta$ from above, when $d_k > 0$ it caps $\Delta$ from below. This is a ratio test, the same arithmetic as in the simplex method:

$$
\text{allowable increase} = \min_{k:\ d_k < 0}\frac{(\mathbf{x}_B)_k}{-d_k},
\qquad
\text{allowable decrease} = \min_{k:\ d_k > 0}\frac{(\mathbf{x}_B)_k}{d_k},
$$

with the minimum over an empty set read as "unbounded" (software prints $10^{30}$ for it).

> **Worked example 4.4: the studio's glazing constraint**
>
> The glaze column (under $s_2$) is $d = (3/4,\ -1/2,\ -1/4)$ for $(x_1, x_3, s_1)$ and $\mathbf{x}_B = (8, 8, 14)$. So $\mathbf{x}_B(\Delta) = (8 + \tfrac34\Delta,\ 8 - \tfrac12\Delta,\ 14 - \tfrac14\Delta)$ and $z(\Delta) = 80 + 2.5\Delta$.
>
> Increase: entries with $d_k < 0$ are $x_3$: $8/(1/2) = 16$ and $s_1$: $14/(1/4) = 56$. The smaller is 16, so the allowable increase is 16 (vases would reach zero). Decrease: only $x_1$ has $d_k > 0$: $8/(3/4) = 32/3 \approx 10.67$ (mugs would reach zero).
>
> The range for glazing hours is $24 - 10.67 = 13.33$ to $24 + 16 = 40$ hours. Take 20 hours, so $\Delta = -4$: the plan is $(5, 0, 10)$ and $z = 80 - 10 = 70$. Verify: glaze $2(5) + 10 = 20$, clay $2(5) + 3(10) = 40$, kiln $5 + 10 = 15 \le 30$, profit $6(5) + 4(10) = 70$.
>
> The same calculation for the clay column $d = (-1/4, 1/2, -1/4)$ gives increase $\min(8/(1/4),\ 14/(1/4)) = 32$, decrease $8/(1/2) = 16$, shadow price $1/2$. For the kiln, $d = (0, 0, 1)$ gives increase unbounded, decrease $14/1 = 14$ and shadow price 0.

The kiln line shows a general pattern. When the constraint is not binding its slack is basic, $d$ is the unit vector pointing at that slack, and the allowable decrease equals the slack, 14: you can take away exactly the unused capacity before the plan is affected.

> **Why a non-binding constraint has shadow price 0.** If slack $s_i$ is basic then $\bar c_{s_i} = 0$ by Section 4.4, and $\bar c_{s_i} = 0 - \pi_i$. So $\pi_i = 0$.

### Money: buying and selling resources

Because of the linearity, a shadow price is exactly the price at which buying more of the resource stops being profitable. The studio can buy extra glazing hours at \$20 each, which is 2 in profit units: buy, since $2.5 > 2$. The report guarantees that rate only up to the allowable increase, 16 hours; beyond it the program must be solved again (here the next hours are worth only 1 each, less than they cost). The same figures price a sale. Lecture 6's version: if the supplier of new disk drives delivers 15,000 instead of 20,000, the optimum falls by $5 \times 0.8 = 4$ million dollars, an inference that the lecture draws from a single row of the report because the cut of 5 thousand lies within the allowable decrease of 16.4 thousand.

The comparison is always between *two* numbers, shadow price against the price actually offered, with the allowable range as the limit of validity. Problem Set 4, Problem 1 asks it three ways: buy 550 pounds of tubing at \$0.70 against a shadow price of \$0.80; sell 200 hours of capacity at \$1.50 against \$1.17; force 50 benches into the plan (a reduced-cost question, Section 4.6). Exercise 10 is an adapted version.

### Outside the range: a one-sided guarantee

What if the change is too large? The report is silent about the new plan, but not completely silent about the value.

> **Theorem 4.2 (the shadow-price estimate is an upper bound)**
>
> Let the optimal basis for $\mathbf{b}$ have multipliers $\pi$. Then for every right-hand side $\mathbf{b}'$ for which the program has an optimal value $z(\mathbf{b}')$, in a maximization problem with constraints $A\mathbf{x} \le \mathbf{b}'$, $\mathbf{x} \ge 0$, we have $z(\mathbf{b}') \le z(\mathbf{b}) + \pi\,(\mathbf{b}' - \mathbf{b})$.

**Proof.** The optimality conditions give two facts. For a structural variable, $\bar c_j = c_j - \pi A_j \le 0$, so $\mathbf{c} \le \pi A$ componentwise. For a slack variable, $\bar c_{s_i} = -\pi_i \le 0$, so $\pi \ge 0$. (For basic variables the reduced cost is 0, so both inequalities hold for them too.) Take any $\mathbf{x}\ge0$ with $A\mathbf{x} \le \mathbf{b}'$. Then $\mathbf{c}\mathbf{x} \le \pi A\mathbf{x}$ because $\mathbf{x} \ge 0$, and $\pi A\mathbf{x} \le \pi\mathbf{b}'$ because $\pi \ge 0$ and $A\mathbf{x} \le \mathbf{b}'$. Hence $\mathbf{c}\mathbf{x} \le \pi\mathbf{b}' = \pi\mathbf{b} + \pi(\mathbf{b}' - \mathbf{b}) = z(\mathbf{b}) + \pi(\mathbf{b}' - \mathbf{b})$. This holds for every feasible $\mathbf{x}$, in particular the optimal one. ∎

The same argument works when some constraints are equations $A_i\mathbf{x} = b'_i$ (as in the New France model of Exercise 13): for such a row $\pi_i A_i\mathbf{x} = \pi_i b'_i$ whatever the sign of $\pi_i$, so the sign of that multiplier is not needed. Only the $\le$ rows need $\pi_i \ge 0$.

The theorem needs no range at all. It says the straight line through the current point with slope $\pi$ lies on or above the whole curve $z(\mathbf{b})$, the shape drawn in Figure 4.1. In words: **extrapolating a shadow price beyond its range overstates gains and understates losses.** Recitation 4, Problem 1(k) is exactly this: shrinking machinery capacity by 10,000 units, which exceeds the allowable decrease of 8,139.5, gives an estimate that the book labels "from above".

> **Worked example 4.5: how wrong can the estimate be?**
>
> Studio clay falls from 40 to 20 kg, $\Delta = -20$, beyond the allowable decrease 16. The estimate is $80 - \tfrac12\cdot20 = 70$, and Theorem 4.2 says the true value is at most 70. Solving the program again gives 64, with the plan $(10, 1, 0)$: kiln $11$, glaze $2(10) + 4(1) = 24$, clay $2(10) = 20$, profit $60 + 4 = 64$.
>
> Likewise glazing hours $24 \to 44$ ($\Delta = +20$, beyond the allowable increase 16): the estimate is $80 + 50 = 130$, the true value 124. In both directions the estimate is on the optimistic side of the truth.

## 4.6 Objective coefficients, and what a reduced cost means

### A nonbasic variable

Change the profit of a nonbasic variable $x_j$ from $c_j$ to $c_j + \delta$. The basis is untouched and $\mathbf{c}_B$ has not moved, so $\pi$ is the same, and the only certificate quantity that changes is $\bar c_j \to \bar c_j + \delta$. The plan stays optimal as long as $\bar c_j + \delta \le 0$:

$$
\delta \le -\bar c_j = \pi A_j - c_j .
$$

So for a nonbasic variable the allowable increase is $-\bar c_j$ and the allowable decrease is unlimited (making an unused product less profitable never makes it attractive). The plan and the value $z$ do not change at all. For the studio's plates $-\bar c_2 = 6$: the plates are made only once their profit exceeds $4 + 6 = 10$, which is also the value of the inputs one dozen of plates would use up, $\pi A_2 = \tfrac52\cdot4 + \tfrac12\cdot0 = 10$. In Lecture 6 a student noticed that for the unproduced Deer, the reduced cost $-0.1$ is the negative of the allowable increase $0.1$, and the lecturer replied that this is no coincidence. It is the formula above.

### A basic variable

Changing the profit of a *basic* variable moves $\mathbf{c}_B$, hence moves $\pi$, hence every reduced cost, so there is more to check. Let variable $x_j$ sit in row $r$ of the final tableau and change its profit by $\delta$. Then $\mathbf{c}_B$ changes by $\delta e_r^{T}$ and

$$
\pi(\delta) = \pi + \delta\, e_r^{T}B^{-1},
\qquad
\bar c_k(\delta) = c_k - \pi(\delta)A_k = \bar c_k - \delta\,\bar y_{rk},
$$

where $\bar y_{rk}$ is the entry of row $r$, column $k$ of the final tableau (that entry is $(B^{-1}A_k)_r$). The recitation's hint says the same in tableau language: after changing $c_j$ you must subtract $\delta$ times row $r$ from the top row to keep $x_j$'s top-row entry at 0.

The plan stays optimal while $\bar c_k - \delta\bar y_{rk} \le 0$ for every nonbasic $k$ (slacks included). If $\bar y_{rk} > 0$ this means $\delta \ge \bar c_k/\bar y_{rk}$, a lower limit; if $\bar y_{rk} < 0$ it means $\delta \le \bar c_k/\bar y_{rk}$, an upper limit; entries with $\bar y_{rk} = 0$ impose nothing. The value changes as $z(\delta) = z + \delta x_j$ while the plan stays.

| Nonbasic $k$ | $\bar c_k$ | $\bar y_{rk}$ for mugs | limit on $\delta$ | $\bar y_{rk}$ for vases | limit on $\delta$ |
|---|---|---|---|---|---|
| $x_2$ | $-6$ | 3 | $\delta \ge -2$ | $-2$ | $\delta \le 3$ |
| $s_2$ | $-5/2$ | 3/4 | $\delta \ge -10/3$ | $-1/2$ | $\delta \le 5$ |
| $s_3$ | $-1/2$ | $-1/4$ | $\delta \le 2$ | 1/2 | $\delta \ge -1$ |

Combine the limits: for mugs $-2 \le \delta \le 2$, so the mug profit $c_1 = 6$ may range over $[4, 8]$, an allowable decrease and increase of 2 each; for vases $-1 \le \delta \le 3$, so $c_3 \in [3, 7]$, allowable decrease 1 and increase 3. The same recipe on the bakery's tableau (loaves: slack $s_1$ with $\bar y = -1/2$, $\bar c = -7/2$ gives $\delta \le 7$; slack $s_2$ with $\bar y = 1/2$, $\bar c = -1/2$ gives $\delta \ge -1$) reproduces the geometric range $[4, 12]$ of Section 4.3.

> **Worked example 4.6: changing a mug price**
>
> Raise the mug profit from 6 to 7. Since $\delta = 1 \in [-2, 2]$ the plan is still $(8, 0, 8)$ and $z = 80 + 1\cdot 8 = 88$. Raise it instead to 9, so $\delta = 3 > 2$: the certificate fails because $s_3$'s reduced cost becomes $-1/2 - 3(-1/4) = +1/4 > 0$. Re-solving, the optimum becomes 12 dozen mugs and nothing else, $z = 108$. The old plan would be worth only $80 + 3\cdot8 = 104$ at the new profits, so the true optimum, 108, is *above* that figure: the value of a program, as a function of its profit coefficients, is a maximum of linear functions and is convex, so the old plan gives a lower bound.

The pair of statements is worth memorizing as mirror images: shadow-price extrapolation is an *upper* bound on $z$; extrapolating a changed profit with the old plan is a *lower* bound.

### Three faces of the reduced cost

Lecture 6 introduces the reduced cost by three equivalent definitions, and "if you understand reduced costs you really understand linear programming" is worth taking seriously, so here they are on the plates, whose reduced cost is $-6$.

1. **Shadow price of non-negativity.** Replace $x_2 \ge 0$ by $x_2 \ge 1$: force one dozen plates into the plan. Taking $x_2 = t$ from the tableau column of $x_2$, $(\bar y) = (3, -2, 0)$, the basic variables become $(8 - 3t,\ 8 + 2t,\ 14)$ and $z = 80 - 6t$. For $t = 1$ the plan is $(5, 1, 10)$ and $z = 74$: a loss of 6. This holds while the basic variables stay non-negative, $t \le 8/3$; $t = 2$ gives $z = 68$.
2. **Coefficient in the final tableau's top row.** Entry $-6$ under $x_2$ in the table of Section 4.4.
3. **Price out the constraints.** $\bar c_2 = c_2 - \pi A_2 = 4 - (0\cdot1 + \tfrac52\cdot4 + \tfrac12\cdot0) = -6$: the profit of a product minus the value, at the shadow prices, of the resources it consumes.

The three agree because they are the same quantity: the top-row formula $c_j - \pi A_j$ (definitions 2 and 3), and the effect on $z$ of forcing $x_j$ up by one unit, which changes basic variables by $-\bar y_{\cdot j}$ and $z$ by $\bar c_j$ (definition 1, the same calculation as in Section 4.5 with the nonbasic column in place of the slack column).

Lecture 6 states one more thing: although the reduced cost is a kind of shadow price, the *allowable increase* column does not refer to a changed constraint but to a changed profit that keeps the solution optimal. That is the distinction between the formula $\delta \le -\bar c_j$ of this section (profit) and the forced-production reading (constraint). For a nonbasic variable the two are numerically the same number; for a basic variable the reduced cost is 0 and the allowable increase and decrease must be computed from the tableau as above.

A caution on signs. In the maximization problems of this course nonbasic reduced costs are $\le 0$ at an optimum and the report prints them with that sign, e.g. $-0.1$ for the Deer. Software and textbooks differ, especially for minimization, so when in doubt test the sign with a small forced change as in definition 1.

## 4.7 Reading the sensitivity report

### What the solver gives you

Lecture 6's case for the report is practical. Re-solving is fine for a small spreadsheet, but it does not scale to thousands of constraints, and a single report holds a great deal of information. In the Excel Solver, choosing "Sensitivity" after a successful run produces two tables. For the Tern Ceramics program the numbers are:

| Variable | Final value | Reduced cost | Objective coefficient | Allowable increase | Allowable decrease |
|---|---|---|---|---|---|
| Mugs | 8 | 0 | 6 | 2 | 2 |
| Plates | 0 | $-6$ | 4 | 6 | 1E+30 |
| Vases | 8 | 0 | 4 | 3 | 1 |

| Constraint | Final value | Shadow price | RHS | Allowable increase | Allowable decrease |
|---|---|---|---|---|---|
| Kiln | 16 | 0 | 30 | 1E+30 | 14 |
| Glaze | 24 | 2.5 | 24 | 16 | 10.667 |
| Clay | 40 | 0.5 | 40 | 32 | 16 |

Every entry is something you have already derived. The figure maps each column to its formula.

<!-- visual:f4-4 -->

| Column | Meaning | Where it came from |
|---|---|---|
| Final value (variable) | the optimal plan | $\mathbf{x}_B = B^{-1}\mathbf{b}$, Section 4.4 |
| Reduced cost | $\bar c_j = c_j - \pi A_j$ | 0 for basic variables, $\le 0$ for nonbasic ones in a maximization |
| Objective coefficient, allowable increase/decrease | profit $c_j$ and how far it can move with the plan unchanged | Section 4.6 |
| Final value (constraint) | the left-hand side the plan uses | $A\mathbf{x}$ |
| Shadow price | $\pi_i$ | $\mathbf{c}_B B^{-1}$, Section 4.5 |
| RHS, allowable increase/decrease | $b_i$ and the range over which $\pi_i$ holds | ratio test of Section 4.5 |

Several practical points from Lecture 6:

- **Unbounded is printed as 1E+30.** It is the solver's way of writing $\infty$. Plates have allowable decrease 1E+30 because an unused product only becomes less attractive; the kiln has allowable increase 1E+30 because more slack changes nothing.
- **The optimal plan is "Final value".** The report does not print the profit; compute it yourself, here $6(8) + 4(0) + 4(8) = 80$.
- **"Lagrange multiplier" instead of "shadow price"** means the solver was not run in simplex (linear) mode, so you are looking at nonlinear-solver output. Switch the method to the simplex LP solver and run again.
- **Only some data are covered.** The report has ranges for right-hand sides and objective coefficients. Coefficients inside the constraint matrix (such as "a dozen plates uses 4 glazing hours") are not ranged. Lecture 6 says the report can be used for those only for nonbasic variables, by pricing out (Section 4.8), and not for basic ones.
- **The report says how the value changes, not what the new plan is,** and says nothing about changes outside the allowable range (compare Theorem 4.2).

> **Worked example 4.7: answering questions from the report alone**
>
> (1) *What is an extra kiln slot worth?* Nothing: shadow price 0, and the kiln is 14 under capacity. (2) *What is an extra glazing hour worth?* \$25, as long as total hours stay between $24 - 10.667 = 13.333$ and $24 + 16 = 40$. (3) *The mug profit rises from 6 to 7.5.* The change 1.5 is under the allowable increase 2, so the plan is unchanged and the profit rises by $1.5 \times 8 = 12$, to 92. (4) *The clay delivery is cut from 40 kg to 30.* The decrease 10 is under 16, so the profit falls by $0.5 \times 10 = 5$, to 75, and the plan changes to $(10.5, 0, 3)$: check clay $2(10.5) + 3(3) = 30$, glaze $21 + 3 = 24$, kiln $13.5 \le 30$, profit $63 + 12 = 75$. (5) *At what price would plates be made?* Above $4 + 6 = 10$, as the allowable increase says.

## 4.8 Pricing out a new activity

### The problem

The studio is offered a new product: teapots, which use 1 kiln slot, 2 glazing hours and 1 kg of clay per dozen. Is it worth making? We could rebuild the model with a fourth column and re-solve. Pricing out answers the question in one multiplication, by using the shadow prices as *internal prices of the resources*.

### Pricing out

The multipliers $\pi = (0, 5/2, 1/2)$ say what each resource is worth at the margin. One dozen teapots uses resources worth

$$
\pi A_F = 0\cdot1 + \tfrac52\cdot2 + \tfrac12\cdot1 = 5.5
$$

(in tens of dollars), where $A_F = (1, 2, 1)$ is the teapot's column. The **reduced cost** of the new variable is its profit minus this cost of its inputs, $\bar c_F = c_F - \pi A_F$. If $\bar c_F \le 0$, making teapots would cost more, in forgone use of resources, than it earns; the current plan stays optimal. If $\bar c_F > 0$ it is attractive, and by the logic of the simplex method (it is exactly the test the simplex method applies to every nonbasic column) the plan can be improved by bringing the new variable into the basis.

> **Worked example 4.8: teapots**
>
> At a profit of 5: $\bar c_F = 5 - 5.5 = -0.5 \le 0$, so do not make teapots. The break-even profit is 5.5.
>
> At a profit of 6: $\bar c_F = 6 - 5.5 = +0.5 > 0$, so teapots enter the plan. How many? The new column in the final tableau is $B^{-1}A_F = (5/4,\ -1/2,\ 1/4)$ for $(x_1, x_3, s_1)$. Producing $t$ dozen teapots changes the basic variables to $x_1 = 8 - \tfrac54 t$, $x_3 = 8 + \tfrac12 t$, $s_1 = 14 - \tfrac14 t$, and $z = 80 + 0.5\,t$. Mugs hit zero first, at $t = 8/(5/4) = 32/5 = 6.4$ (the ratio test). The new plan is 0 mugs, 11.2 dozen vases, 6.4 dozen teapots, and $z = 80 + 0.5(6.4) = 83.2$. Check: kiln $11.2 + 6.4 = 17.6 \le 30$; glaze $11.2 + 12.8 = 24$; clay $3(11.2) + 1(6.4) = 33.6 + 6.4 = 40$; profit $4(11.2) + 6(6.4) = 44.8 + 38.4 = 83.2$.

The new plan here comes from one simplex pivot; in general more pivots might be needed, and the report cannot tell you. What pricing out gives reliably is the decision: *whether* the new activity improves the plan, with $\bar c_F$ as the gain per unit at the start.

The same calculation answers a related question. Plates currently use 4 glazing hours per dozen. If a process improvement cut that to 3 hours, the column would be $(1, 3, 0)$ with cost $\tfrac52\cdot3 = 7.5$, so $\bar c_2 = 4 - 7.5 = -3.5$: still not worth making. If it cut it to 1 hour, the cost is 2.5 and $\bar c_2 = 1.5 > 0$: plates would enter the plan. This is the only kind of "constraint-matrix change" the report can handle, a change in the column of a nonbasic variable. For the column of a basic variable the multipliers themselves change, and one must re-solve.

Two assumptions sit under pricing out. The shadow prices are *local*: they are valid for small shifts in resources. A new product that consumes a lot of one resource moves the plan far from where $\pi$ was computed, which is why the decision (sign of $\bar c_F$) is trustworthy while the predicted gain is not. And the prices are *not* market prices: the studio's glazing hour is worth \$25 to the studio, whatever it costs on the market.

## 4.9 Changing several numbers at once: the 100% rule

Everything so far changes one number at a time. A forecaster at mc2 in Lecture 6 asks what happens if the maximum for Aardvarks and the maximum for the Cougar both fall. Summing shadow-price effects is guaranteed to be correct when the basis stays feasible for the *combined* change, and checking the two ranges separately does not guarantee that. The **100% rule** gives a sufficient test.

> **Theorem 4.3 (100% rule for right-hand sides)**
>
> Change the right-hand sides to $b_i + \Delta_i$. For each $i$ with $\Delta_i \neq 0$, let $r_i = \Delta_i/I_i$ if $\Delta_i > 0$ and $r_i = |\Delta_i|/D_i$ if $\Delta_i < 0$, where $I_i$ and $D_i$ are the allowable increase and decrease (a fraction with an infinite denominator counts as 0). If $\sum_i r_i \le 1$, the current basis is still optimal, and the profit changes by exactly $\sum_i \pi_i\Delta_i$.

**Proof.** First split off the changes whose range is unbounded in the direction of the change (those with $r_i = 0$, call this set $U$). For $i \in U$ the basis stays feasible for every change of that sign, so $\mathbf{x}_B + s\,\Delta_i B^{-1}e_i \ge 0$ for all $s \ge 0$; dividing by $s$ and letting $s$ grow shows $\Delta_i B^{-1}e_i \ge 0$. For the remaining changed constraints ($r_i > 0$), let $t_i = r_i$ and $t_0 = 1 - \sum_i t_i \ge 0$. Consider the right-hand sides $\mathbf{b}^{(i)} = \mathbf{b} + (\Delta_i/t_i)e_i$, which change only constraint $i$, by $\Delta_i/t_i$. The size of this change is exactly $I_i$ (or $D_i$), the edge of the allowable range, so the basis is feasible there by Section 4.5: $B^{-1}\mathbf{b}^{(i)} \ge 0$. Now
$$
t_0\,\mathbf{b} + \sum_{i\notin U} t_i\,\mathbf{b}^{(i)} = \Big(t_0 + \sum_{i\notin U} t_i\Big)\mathbf{b} + \sum_{i\notin U} \Delta_i e_i = \mathbf{b} + \sum_{i\notin U}\Delta_i e_i ,
$$
a weighted average (weights $t_0, t_1, \ldots$ are non-negative and sum to 1) of right-hand sides on which the basis is feasible. Since $B^{-1}$ is linear, $B^{-1}$ of the average is the same average of non-negative vectors, so it is non-negative. Adding the changes in $U$ adds the non-negative vectors $\Delta_i B^{-1}e_i$, so
$$
B^{-1}\Big(\mathbf{b} + \sum_i \Delta_i e_i\Big) = B^{-1}\Big(\mathbf{b} + \sum_{i\notin U}\Delta_i e_i\Big) + \sum_{i\in U}\Delta_i B^{-1}e_i \ge 0 .
$$
The basis is therefore feasible for the combined change, and optimality ($\bar c \le 0$) never depended on $\mathbf{b}$. The value is $\pi(\mathbf{b} + \sum\Delta_ie_i) = z + \sum\pi_i\Delta_i$. ∎

(If an allowable increase or decrease is 0, which can happen at a degenerate optimum, any change in that direction makes the fraction infinite and the rule does not apply.)

The word "sufficient" matters. The rule certifies safe changes; it does not say changes violating it are unsafe.

> **Worked example 4.9: three combined changes at the studio**
>
> Allowable ranges: glaze $I = 16$, $D = 32/3$; clay $I = 32$, $D = 16$. For a test, track how the basic variables move: with glaze change $g$ and clay change $k$,
> $x_1 = 8 + \tfrac34 g - \tfrac14 k$, $x_3 = 8 - \tfrac12 g + \tfrac12 k$, $s_1 = 14 - \tfrac14 g - \tfrac14 k$, and $z = 80 + 2.5g + 0.5k$.
>
> (a) Glaze $-5$ and clay $+8$: $r = 5/(32/3) + 8/32 = 15/32 + 8/32 = 23/32 < 1$. The rule certifies the basis. Plan: $x_1 = 8 - 3.75 - 2 = 2.25$, $x_3 = 8 + 2.5 + 4 = 14.5$, $s_1 = 14 + 1.25 - 2 = 13.25$, all positive, and $z = 80 - 12.5 + 4 = 71.5$. Re-solving agrees.
>
> (b) Glaze $-8$ and clay $-8$: $r = 8/(32/3) + 8/16 = 3/4 + 1/2 = 5/4 > 1$. The rule is silent. Directly: $x_1 = 8 - 6 + 2 = 4$, $x_3 = 8 + 4 - 4 = 8$, $s_1 = 14 + 2 + 2 = 18$, all non-negative: the basis is still optimal and $z = 80 - 20 - 4 = 56$. The rule was too cautious, not wrong.
>
> (c) Glaze $+10$ and clay $-12$: $r = 10/16 + 12/16 = 11/8 > 1$. Directly: $x_3 = 8 - 5 - 6 = -3 < 0$. The basis is infeasible; the sum $80 + 25 - 6 = 99$ is not reliable: by Theorem 4.2 it is only an upper bound, and re-solving gives the true optimum 90, with the plan $(14, 1.5, 0)$ (no vases at all).

<!-- visual:f4-3 -->

The figure draws the allowable changes in the (glaze change, clay change) plane. The four-cornered region where the rule's sum is at most 1 has its corners at the single-change limits $-32/3$ and $+16$ for glaze and $-16$ and $+32$ for clay. It sits inside the larger polygon where the basis is truly still feasible; the three cases (a), (b), (c) are plotted as points. Notice where the two regions agree and where they differ. In the quadrants where one resource goes up and the other down, the rule's edge lies exactly on the true boundary (there mugs or vases reach zero). In the quadrants where both go up or both go down, the true region is larger, because the two changes partly cancel in their effect on mugs and vases (less clay leaves more room for mugs, which offsets the loss of glazing hours) and the rule does not know that.

<!-- visual:i4-2 -->

Use the experiment to choose any glaze and clay change, read the 100% sum, and compare the shadow-price prediction with the re-solved optimum. Inside the true region the prediction is exact; outside it is an upper bound and the gap grows.

An analogue holds for changes to several objective coefficients: take the fractions of the allowable increases and decreases of each changed coefficient, and if they sum to at most 1, the plan stays optimal (Exercise 9). The proof is the same convexity argument applied to the reduced costs.

## 4.10 A checklist, and where the method stops

When a what-if question arrives, first classify it:

1. **A right-hand side changes (resource bought or sold, forecast revised).** Check the allowable range. Inside: the change in $z$ is $\pi_i\Delta$. Outside: the value is at most the estimate (Theorem 4.2) and the program must be solved again for more.
2. **A profit or cost changes.** Check the allowable range for that variable. Inside: the plan is the same, the value changes by $x_j\delta$. Outside: the plan changes; the old plan gives a lower bound on the new value.
3. **A new activity appears.** Price it out: $\bar c = c - \pi A$. If $\bar c \le 0$ ignore it; if $\bar c > 0$ the plan improves, by an amount the report does not give.
4. **A requirement is forced.** A nonbasic variable forced up by $t$ units changes $z$ by $\bar c_j t$, while the basic variables stay non-negative.
5. **Several things change.** Apply the 100% rule; if it fails, recompute directly.

Four limitations are worth being explicit about.

- **One change at a time.** Every range assumes the rest of the data stay fixed.
- **Model validity.** The ranges tell you the plan stays optimal for the *model*; the model may stop representing reality (a price rise that would change demand, a sale that changes the product mix beyond what the model captures). Lecture 6 states this explicitly for the Aardvark.
- **Degeneracy.** If the optimal vertex has more binding constraints than the dimension needs (a basic variable equal to zero), the shadow prices need not be unique and the allowable ranges can be zero on one side. Tutorial 5 notes it in two dimensions: with three binding constraints, choose two, and the prices and ranges depend on that choice. Then the left and the right derivatives of $z(\mathbf{b})$ may differ, and "the shadow price" is ambiguous. A related effect appears in Exercise 14: a binding constraint whose slack is nonbasic can have shadow price 0; then the slack's reduced cost is 0, and in a nondegenerate tableau like that one, entering the slack gives a second optimal plan.
- **Integer quantities.** The report is about the continuous model. If dozens must be whole numbers, rounding down the plan (as Problem Set 4's solution does with 133.33 tables) usually gives a good plan but is not guaranteed optimal for the integer problem.

The syllabus lists a quiz on sensitivity analysis alongside Problem Set 4 and Recitation 5; the exercises below cover the same material: Problem Set 4's report-reading questions, Recitation 4's two-variable and tableau questions, and Recitation 5's simplex-multiplier calculation.

## 4.11 Exercises

Exercises 2, 3 and 15 use the bakery of Section 4.1; 4, 8 and 9 use the studio of Section 4.4. The others are adapted from course material, as noted in the Sources.

1. **(Concept)** True or false, with a reason. (a) A constraint that is not binding at the optimum has shadow price 0. (b) The shadow price of a binding constraint stays valid for any change in its right-hand side. (c) The reduced cost of a basic variable is 0. (d) In a maximization problem the allowable increase of the profit of a nonbasic variable equals the negative of its reduced cost. (e) If a profit coefficient changes within its allowable range, the optimal value is unchanged.
2. **(Computation)** In the bakery, derive the shadow price of the flour constraint the way Section 4.2 did for the oven: write the plan as a function of the change $\Delta$ in flour, find $z(\Delta)$ and the interval of validity. What is the profit with 21 sacks of flour?
3. **(Computation)** In the bakery with $c_2 = 4$ fixed, find the range of $c_1$ for which $(4, 6)$ stays optimal using the normal vectors of the binding constraints. Then, with $c_1 = 5$ fixed, find the range of $c_2$. What are the optimal plan and profit for $c_1 = 13$, $c_2 = 4$?
4. **(Computation)** In the studio, suppose the kiln is available for 20 slots instead of 30 and a clay delivery adds 10 kg (clay 50). Compute the 100% sum. Does the rule certify the change? Find the new plan and profit directly.
5. **(Computation, adapted from Recitation 5)** The starting tableau of a maximization problem is, with basic variables $s_1, s_2, s_3$: top row $(2, 3, 5, 2, 0, 0, 0 \mid 0)$ for $x_1, x_2, x_3, x_4, s_1, s_2, s_3$; $s_1$ row $(5, 6, -1, 2, 1, 0, 0 \mid 6)$; $s_2$ row $(-3, -1, 2, -1, 0, 1, 0 \mid 4)$; $s_3$ row $(-2, 0, 2, -2, 0, 0, 1 \mid 3)$. After three pivots the basic variables are $x_4, x_3, s_3$ (in that row order) with right-hand sides $16/3, 14/3, 13/3$, and the top-row entries under $s_1$ and $s_2$ are $-3$ and $-4$. (a) Find the simplex multipliers. (b) Find the missing top-row entries for $x_1, x_2, x_3, x_4$ and the optimal value. (c) The objective coefficient of $x_2$ (the recitation calls it a "cost"; here it is a profit, since we maximize) is raised from 3 to 8. Does the solution stay optimal, and what is the largest rise that keeps it optimal?
6. **(Computation, adapted from Recitation 4)** Consider $\max 2x_1 + 5x_2$ subject to $x_1 - x_2 \le 3$, $x_1 + 2x_2 \le 6$, $x_1 \le 4$, $x_1, x_2 \ge 0$, with slacks $s_1, s_2, s_3$. The optimal basis is $\{x_2, s_1, s_3\}$. (a) Write the optimal tableau. (b) Give the shadow prices. (c) Find the ranges of $c_1$ and $c_2$ over which the plan stays optimal, one at a time. (d) Find the allowable increase and decrease of the right-hand side of the second constraint. (e) What is the optimum if $c_2$ drops to 3?
7. **(Computation, adapted from Recitation 4)** Consider $\max 3x_1 + x_2 + 2x_3 - 2x_4$ subject to $x_1 + x_2 + x_3 + x_4 \le 4$, $2x_1 - 2x_2 - 6x_4 \le 2$, $3x_1 + x_3 - x_4 \le 7$, all variables $\ge 0$. The optimal tableau has basic variables $x_3, x_1, x_2$ with values $1, 2, 1$, and top-row entries $-1$ under $x_4$, $-2$ under $s_1$, $-1/2$ under $s_2$ and $0$ under $s_3$. (a) State the optimal solution and value. (b) Give the shadow prices. (c) A new activity uses $(0.5, 2, 5)$ units of the three resources. What profit must it have to be worth producing, and what is its reduced cost if its profit is 3? (d) By how much can the profit of $x_4$ increase before the plan changes?
8. **(Proof)** Using the formulas of Section 4.4, prove: (a) every basic variable has reduced cost 0; (b) if the slack variable of constraint $i$ is basic then the shadow price $\pi_i$ is 0; (c) a constraint with a positive shadow price is binding. Check (b) on the studio's kiln constraint.
9. **(Proof)** State and prove a 100% rule for objective coefficients: if several profits change, and the fractions of the respective allowable increases and decreases add up to at most 1, then the plan stays optimal. (Hint: the set of cost vectors for which a fixed basis is optimal is convex. Why?) Apply it to the studio: mug profit $-1$ and vase profit $+1.5$. What is the new profit?
10. **(Application, adapted from Problem Set 4, Problem 1)** A lawn-furniture firm makes chairs, benches and tables with contributions \$3, \$3 and \$5. Resources: bending (1000 hours), welding (1200), tubing (2000 lb). The optimal plan is 700 chairs, 0 benches and $133.33$ tables, with contribution \$2766.67. Shadow prices: bending 1.1667 (allowable increase 200, decrease 466.67), welding 0 (decrease 333.33), tubing 0.8 (increase 555.56, decrease 333.33). Reduced cost of benches: $-1.3833$. Chair coefficient range: increase 2, decrease 0.7778. (a) A supplier sells up to 550 lb of tubing at \$0.75 per lb; is it worth buying all of it, and what is the net gain? What if the offer is 600 lb? (b) The firm can sell 200 bending hours at \$1.50 per hour. Net effect? (c) The chair contribution falls to \$2.40. New plan and contribution? (d) The firm decides to make at least 50 benches. Effect on contribution? (e) A redesigned bench uses (1.2, 3.0, 2.4) of (bending, welding, tubing) and earns \$2.50. Produce it? (f) A patio awning uses (1.8, 0.5, 1.3). What contribution makes it attractive?
11. **(Application, adapted from Problem Set 4, Problem 2)** A furniture firm makes chairs, desks, tables and wardrobes with revenues 40, 90, 100 and 160. The optimal plan is 140 tables and 25 wardrobes, revenue 18,000. Shadow prices: cutting 12.5 (allowable increase 1120, decrease 160), sanding 15 (increase 100, decrease 560), finishing 0 (right-hand side 900, slack 100, decrease 100). Table coefficient: allowable decrease 10. Reduced cost of chairs: $-130$. Desks need (2, 5, 7) hours of (cutting, sanding, finishing). (a) By how much must the chair revenue rise before chairs are considered? (b) What is the most the firm should pay for 50 more sanding hours? (c) Table revenue falls from 100 to 95: new revenue? (d) Finishing hours are cut from 900 to 700: what can you say? (e) Compute the reduced cost of desks. (f) What is the allowable increase of the chair coefficient?
12. **(Application, adapted from Lecture 6)** Lecture 6's tablet case (profit in millions of dollars, quantities in thousands) has the report rows: Max for A: shadow price 1.04, right-hand side 18, allowable increase 0.75, decrease 18; Max for C: 0.6, 3, 0.6, 3; New drives: 0.8, 20, 0.6, 16.4; Aardvark (A) coefficient 1.2 with allowable increase unbounded. Profit is 46.12. (a) A campaign raises Aardvark demand to 18,500 and costs \$400,000: worth it? (b) A larger campaign raises it to 20,000 and costs \$1,000,000: what does the report say, and what does re-solving say (the re-solved profit is 48.0)? (c) The pessimistic forecast lowers A's maximum to 17 and raises C's to 3.5: effect on profit? (d) A new e-reader F uses 2 low-capacity chips (shadow price 0), 0.4 new drives and 1 unit of e-reader demand (shadow price 0.3) per thousand and lists at \$650: profitable? (e) The Aardvark price rises from \$1,200 to \$11,200: what does the report say and what should you also say?
13. **(Application, adapted from Recitation 4, Problem 1)** New France's export model has shadow prices: steel capacity 1585 (allowable increase 3571.4), machinery capacity 302.5 (increase 4545.5, decrease 8139.5), truck capacity 0 (allowable increase unbounded), with optimal net exports \$490,625,000. (a) With \$500,000 to invest, which is better: 500 units of truck capacity, 1000 of machinery or 300 of steel capacity? (b) A strike cuts machinery capacity from 50,000 to 40,000. Give a bound on net exports using the report, say in which direction it errs, and compare with the true value 466,466,667 obtained by re-solving. (c) The defense ministry wants a stockpile of 10,000 units of steel, which changes the right-hand side of the steel balance from 0 to 10,000; its shadow price is $-2250$ with allowable increase 232,500. Effect on net exports?
14. **(Concept, adapted from Recitation 4, Problem 3)** In Exercise 7 the third constraint is binding ($3\cdot2 + 1 = 7$) but has shadow price 0. (a) Explain how this is visible in the tableau. (b) Find a second optimal plan by letting $s_3$ enter the basis. (c) What are the allowable increase and decrease of the third right-hand side?
15. **(Derivation)** For the bakery, derive the profit $z(b_1)$ as a function of the oven hours $b_1 \in [0, 14]$ on each of the three regimes of Section 4.2, give the breakpoints and slopes, and compute $z(3)$, $z(8)$ and $z(13)$. Show that the slopes decrease.

### Solutions

> **Solution 4.1**
>
> (a) True. A non-binding constraint has a basic slack variable, whose reduced cost is 0 and equals $-\pi_i$, so $\pi_i = 0$ (Section 4.5). (b) False. The price is valid only while the basis stays feasible, inside the allowable range; beyond it the price changes (Figure 4.1). (c) True. $\bar c_j = c_j - \mathbf{c}_BB^{-1}A_j = c_j - c_j = 0$ for a basic column. (d) True: the plan stays optimal while $\bar c_j + \delta \le 0$, that is $\delta \le -\bar c_j$. (e) False. The plan is unchanged but the value changes by $x_j\delta$, which is nonzero for a basic variable with $x_j > 0$. The value is unchanged exactly when $x_j = 0$, as for every nonbasic variable (and for a basic variable that happens to equal 0 at a degenerate optimum).

> **Solution 4.2**
>
> Flour $3x + y = 18 + \Delta$ with oven $x + y = 10$: subtract, $2x = 8 + \Delta$, so $x = 4 + \Delta/2$ and $y = 10 - x = 6 - \Delta/2$. Profit $z = 5(4 + \Delta/2) + 4(6 - \Delta/2) = 44 + \Delta/2$. The shadow price is $1/2$. Feasibility: $y \le 8$ gives $\Delta \ge -4$; $y \ge 0$ gives $\Delta \le 12$; $x \ge 0$ gives $\Delta \ge -8$, weaker. So the valid range is $[-4, 12]$, i.e. flour between 14 and 30.
>
> Flour 21 is $\Delta = 3$: $x = 5.5$, $y = 4.5$, $z = 44 + 1.5 = 45.5$. Check: oven $10$, flour $16.5 + 4.5 = 21$, $y \le 8$, profit $27.5 + 18 = 45.5$.

> **Solution 4.3**
>
> The normals are $(1,1)$ and $(3,1)$. Solve $(c_1, 4) = \pi_1(1,1) + \pi_2(3,1)$: $\pi_1 + \pi_2 = 4$ and $\pi_1 + 3\pi_2 = c_1$, so $\pi_2 = (c_1 - 4)/2 \ge 0$ and $\pi_1 = (12 - c_1)/2 \ge 0$: $4 \le c_1 \le 12$.
>
> With $c_1 = 5$: $\pi_1 + \pi_2 = c_2$, $\pi_1 + 3\pi_2 = 5$, so $\pi_2 = (5 - c_2)/2 \ge 0$ and $\pi_1 = c_2 - \pi_2 = (3c_2 - 5)/2 \ge 0$: $5/3 \le c_2 \le 5$.
>
> $c_1 = 13$ is outside $[4, 12]$. The profit line is steeper than the flour line, so the optimum moves to the next corner along the flour line, $(6, 0)$, with $z = 13(6) = 78$. Check against $(4,6)$: $52 + 24 = 76 < 78$.

> **Solution 4.4**
>
> Allowable ranges: kiln decrease 14, clay increase 32. The changes are $-10$ (kiln) and $+10$ (clay), so the sum is $10/14 + 10/32 = 5/7 + 5/16 = 115/112 > 1$. The rule does not certify the change (it fails by a hair).
>
> Directly: the kiln has slack 14; reducing it by 10 leaves 4 slack. The clay column gives $x_1 = 8 - \tfrac14(10) = 5.5$, $x_3 = 8 + \tfrac12(10) = 13$, $s_1 = 14 - 10 - \tfrac14(10) = 1.5 \ge 0$. All non-negative, so the basis is still optimal, with $z = 80 + 0\cdot(-10) + 0.5\cdot10 = 85$. Check: $6(5.5) + 4(13) = 33 + 52 = 85$; kiln $18.5 \le 20$; glaze $11 + 13 = 24$; clay $11 + 39 = 50$. The rule is sufficient, not necessary.

> **Solution 4.5**
>
> (a) The starting tableau is in canonical form with the slacks basic, so the multipliers are the negatives of the final top-row entries under the slacks: $\pi = (3, 4, 0)$.
>
> (b) Reduced costs $\bar c_j = c_j - \pi A_j$: $\bar c_1 = 2 - (3\cdot5 + 4\cdot(-3) + 0) = 2 - 3 = -1$; $\bar c_2 = 3 - (3\cdot6 + 4\cdot(-1)) = 3 - 14 = -11$; $\bar c_3 = 5 - (3\cdot(-1) + 4\cdot2) = 5 - 5 = 0$; $\bar c_4 = 2 - (3\cdot2 + 4\cdot(-1)) = 2 - 2 = 0$. The last two vanish because $x_3, x_4$ are basic. Optimal value $\pi\mathbf{b} = 3\cdot6 + 4\cdot4 + 0 = 34$; check: $5(14/3) + 2(16/3) = 70/3 + 32/3 = 34$. So the top-right entry is $-34$.
>
> (c) $x_2$ is nonbasic with $\bar c_2 = -11$, so its allowable increase is 11. A rise of 5 (to 8) leaves $\bar c_2 = -6 \le 0$: the solution and its value 34 stay. The largest rise that keeps it optimal is 11 (to a coefficient of 14).

> **Solution 4.6**
>
> (a) Constraint 2 gives $x_2 = 3 - \tfrac12x_1 - \tfrac12s_2$. Substituting into constraint 1: $\tfrac32x_1 + s_1 + \tfrac12s_2 = 6$. Constraint 3 is unchanged. Objective: $z = 2x_1 + 5x_2 = 15 - \tfrac12x_1 - \tfrac52s_2$. Tableau, columns $(x_1, x_2, s_1, s_2, s_3 \mid \text{RHS})$: top row $(-\tfrac12, 0, 0, -\tfrac52, 0 \mid -15)$; $x_2$ row $(\tfrac12, 1, 0, \tfrac12, 0 \mid 3)$; $s_1$ row $(\tfrac32, 0, 1, \tfrac12, 0 \mid 6)$; $s_3$ row $(1, 0, 0, 0, 1 \mid 4)$. Plan: $x_1 = 0$, $x_2 = 3$, $z = 15$.
>
> (b) Negatives of the top-row entries under the slacks: $\pi = (0, \tfrac52, 0)$.
>
> (c) $x_1$ is nonbasic with $\bar c_1 = -\tfrac12$: $c_1$ may increase by $\tfrac12$ (to $\le 5/2$) and decrease without limit. For $x_2$ in row 1: nonbasic columns $x_1$ ($\bar y = \tfrac12$, $\bar c = -\tfrac12$) gives $\delta \ge -1$; $s_2$ ($\bar y = \tfrac12$, $\bar c = -\tfrac52$) gives $\delta \ge -5$. So $\delta \ge -1$: $c_2 \ge 4$, with no upper limit.
>
> (d) Column of $s_2$: $d = (\tfrac12, \tfrac12, 0)$ for $(x_2, s_1, s_3)$, values $(3, 6, 4)$. No negative entries, so the increase is unbounded. Decrease: $\min(3/(\tfrac12),\ 6/(\tfrac12)) = \min(6, 12) = 6$. The right-hand side may fall from 6 to 0.
>
> (e) $c_2 = 3 < 4$ is outside the range, so the plan changes. The corner points are $(0,0)$, $(3,0)$, $(4,1)$, $(0,3)$ (note that $(4,0)$ is not feasible, since $4 - 0 > 3$), with values $0, 6, 11, 9$: the optimum is $(4, 1)$, $z = 2(4) + 3(1) = 11$. Check: $4 - 1 = 3 \le 3$, $4 + 2 = 6 \le 6$, $4 \le 4$. (All three constraints bind at $(4,1)$, a degenerate corner.)

> **Solution 4.7**
>
> (a) $x_1 = 2$, $x_2 = 1$, $x_3 = 1$, $x_4 = 0$; value $3(2) + 1 + 2(1) = 9$ (top-right entry $-9$). Check the constraints: $2 + 1 + 1 = 4$, $4 - 2 = 2$, $6 + 1 = 7$, all equal to their right-hand sides.
>
> (b) Negatives of the top-row entries under $s_1, s_2, s_3$: $\pi = (2, \tfrac12, 0)$. Check: $\pi\mathbf{b} = 2(4) + \tfrac12(2) + 0 = 9$. (The recitation's printed solution to its part (b) lists different numbers, $0.5, 0, 9$, which do not match its own tableau or its part (c); the tableau gives $(2, 0.5, 0)$ as used in part (c).)
>
> (c) Resource value of the new column: $\pi A = 2(0.5) + \tfrac12(2) + 0(5) = 1 + 1 = 2$. It must have profit at least 2 to break even. With profit 3: $\bar c = 3 - 2 = +1 > 0$, so it would enter the plan.
>
> (d) $x_4$ is nonbasic with $\bar c_4 = -1$, so its profit can increase by 1 (from $-2$ to $-1$) before the plan changes. Check by pricing out: $\pi A_4 = 2(1) + \tfrac12(-6) + 0(-1) = -1$, and $c_4 - \pi A_4 = -2 + 1 = -1$.

> **Solution 4.8**
>
> (a) For basic column $j$, $B^{-1}A_j$ is a unit column, so $\mathbf{c}_BB^{-1}A_j = c_j$ and $\bar c_j = c_j - c_j = 0$. (b) The slack of constraint $i$ is the column $e_i$ with cost 0. If it is basic then by (a) $0 = \bar c_{s_i} = 0 - \pi e_i = -\pi_i$, so $\pi_i = 0$. (c) Contrapositive of (b): if $\pi_i > 0$ the slack is nonbasic, hence 0, and the constraint holds with equality. (Not conversely: Exercise 14.) Check: the studio's kiln has basic slack $s_1 = 14$ and $\pi_1 = 0$.

> **Solution 4.9**
>
> *Statement.* For each changed coefficient $j$ with change $\delta_j$, let $r_j = \delta_j/I_j$ if $\delta_j > 0$ and $|\delta_j|/D_j$ if $\delta_j < 0$, with $I_j$ and $D_j$ the allowable increase and decrease. If $\sum_j r_j \le 1$ the plan stays optimal and the value changes by $\sum_j x_j\delta_j$.
>
> *Proof.* For a fixed basis, optimality means $\bar c_k(\mathbf{c}') = c'_k - \mathbf{c}'_BB^{-1}A_k \le 0$ for every nonbasic $k$. Each expression is linear in $\mathbf{c}'$, so the set $S$ of cost vectors satisfying all of them is convex. (Here $e_j$ denotes the unit vector of the cost coefficient $j$.) First the changes with an unbounded allowable range in their direction ($r_j = 0$, set $U$): $\mathbf{c} + s\,\delta_je_j \in S$ for all $s \ge 0$ means $\bar c_k(\mathbf{c}) + s\,\bar c_k(\delta_je_j) \le 0$ for all $s \ge 0$, hence $\bar c_k(\delta_je_j) \le 0$ for every nonbasic $k$; adding such a change to any point of $S$ keeps it in $S$. For the others let $t_j = r_j > 0$, $t_0 = 1 - \sum t_j \ge 0$ and $\mathbf{c}^{(j)} = \mathbf{c} + (\delta_j/t_j)e_j$. Each $\mathbf{c}^{(j)}$ changes a single coefficient by exactly its allowable limit, so lies in $S$ (the range is closed). The vector $\mathbf{c} + \sum_{j\notin U}\delta_je_j = t_0\mathbf{c} + \sum_{j\notin U} t_j\mathbf{c}^{(j)}$ is a weighted average of points of $S$, hence in $S$, and adding the changes in $U$ keeps it in $S$. The plan is unchanged, so the new value is $\sum_j (c_j + \delta_j)x_j = z + \sum_j x_j\delta_j$. ∎
>
> *Application.* Mugs: decrease $1$ out of $D = 2$, so $r = 1/2$. Vases: increase $1.5$ out of $I = 3$, so $r = 1/2$. Sum $= 1 \le 1$: the plan $(8, 0, 8)$ stays optimal. New value $80 + 8(-1) + 8(1.5) = 80 - 8 + 12 = 84$. Check: $5(8) + 5.5(8) = 40 + 44 = 84$.

> **Solution 4.10**
>
> (a) Tubing shadow price \$0.80 against a cost of \$0.75: buy. 550 lb is within the allowable increase 555.56, so the contribution rises by $0.8(550) = \$440$ and the net gain is $(0.80 - 0.75)(550) = \$27.50$. For 600 lb, the amount exceeds 555.56. The report guarantees the \$0.80 only for the first 555.56 lb. By Theorem 4.2 the gain from the full 600 lb is at most $0.8(600) = \$480$, so the net gain is at most \$30, and the report cannot tell you the exact figure; re-solve if it matters.
>
> (b) Selling 200 hours at \$1.50 is a decrease of 200 within the allowable 466.67. The contribution falls by $1.1667(200) = \$233.33$ while the sale brings $\$300$: net $+\$66.67$. Do it.
>
> (c) A decrease of $0.60$ is within the allowable 0.7778, so the plan stays 700 chairs, 133.33 tables, and the contribution falls by $0.6(700) = \$420$, to $\$2346.67$.
>
> (d) Benches are nonbasic with reduced cost $-1.3833$. Forcing 50 benches reduces the contribution by about $1.3833(50) = \$69.17$, to about $\$2697.50$, while the basic variables stay non-negative (re-solving confirms this value).
>
> (e) Price out $(1.2, 3.0, 2.4)$ with $\pi = (1.1667, 0, 0.8)$: $1.1667(1.2) + 0 + 0.8(2.4) = 1.4 + 1.92 = 3.32$. Reduced cost $2.50 - 3.32 = -0.82 < 0$: do not produce.
>
> (f) Price out $(1.8, 0.5, 1.3)$: $1.1667(1.8) + 0 + 0.8(1.3) = 2.10 + 1.04 = 3.14$. The awning is attractive if its contribution exceeds \$3.14.

> **Solution 4.11**
>
> (a) 130, the negative of the reduced cost. (b) The shadow price is 15 and 50 hours is below the allowable increase 100, so the revenue rises by $50 \times 15 = 750$, the most the firm should pay. (c) A decrease of 5 is below the allowable 10, so the plan stays; revenue $= 18000 - 5(140) = 17300$. (d) The right-hand side 900 has slack 100 and allowable decrease 100, so cutting to 800 costs nothing. A cut of 200 goes 100 beyond the range, and the report does not say how much revenue might be lost beyond that point (the shadow price may become positive): "could affect total revenue, but we do not have enough information". (e) $\pi = (12.5, 15, 0)$; reduced cost of desks $= 90 - (12.5\cdot2 + 15\cdot5 + 0\cdot7) = 90 - 100 = -10$. Desks become interesting only if their revenue rises above 100. (f) Chairs are nonbasic with reduced cost $-130$, so the allowable increase is 130.

> **Solution 4.12**
>
> (a) Raising A's maximum by 0.5 is inside the allowable increase 0.75, so profit rises by $1.04 \times 0.5 = 0.52$ million dollars, more than the \$0.4 million cost: yes, a net gain of \$0.12 million.
>
> (b) Raising it by 2 exceeds 0.75, so the report cannot say. By Theorem 4.2 the gain is at most $1.04 \times 2 = 2.08$ million, which exceeds the cost; the report alone is inconclusive. Re-solving gives profit 48.0, a gain of $48.0 - 46.12 = 1.88$ million, more than \$1 million: net $+0.88$. The estimate 2.08 is above the truth 1.88, as the theorem says.
>
> (c) Changes: A by $-1$ (fraction $1/18$) and C by $+0.5$ (fraction $0.5/0.6 = 5/6$). Sum $= 1/18 + 15/18 = 16/18 = 8/9 \le 1$, so the shadow prices apply: change $= 1.04(-1) + 0.6(0.5) = -1.04 + 0.30 = -0.74$ million.
>
> (d) The column of F in (high-cap chips, low-cap chips, drives, A max, C max, tablets max, e-readers max) is $(0, 2, 0.4, 0, 0, 0, 1)$. Value at the shadow prices $(0, 0, 0.8, 1.04, 0.6, 0, 0.3)$: $2(0) + 0.4(0.8) + 1(0.3) = 0.32 + 0.30 = 0.62$. Profit 0.65 gives reduced cost $+0.03 > 0$: profitable, if only slightly (re-solving confirms F enters).
>
> (e) The profit coefficient rises by 10 (thousand-dollar units: \$1,200 to \$11,200). The allowable increase is unbounded, so the report says the plan is unchanged and profit rises by $10 \times 18 = 180$ million dollars. The report is silent about the main weakness: the model holds the demand at 18,000 and would never see that a ten-fold price would collapse demand, so the number is meaningless in practice.

> **Solution 4.13**
>
> (a) All three increases are inside their allowable increases (300 of 3571.4; 1000 of 4545.5; 500 of an unbounded one). Gains: steel $1585 \times 300 = 475{,}500$; machinery $302.5 \times 1000 = 302{,}500$; trucks $0 \times 500 = 0$. Steel capacity is best.
>
> (b) The decrease of 10,000 exceeds the allowable 8139.5, so the shadow price estimate is not exact. By Theorem 4.2, net exports $\le 490{,}625{,}000 - 302.5(10{,}000) = 487{,}600{,}000$: an upper bound, an estimate from above. (The recitation's figure is a weaker upper bound that uses only the allowed part: $8139.5 \times 302.5 \approx 2{,}462{,}209$ of certain loss, giving $488{,}162{,}791$, also from above, because cutting a $\le$ resource can never raise the optimum. The bound from Theorem 4.2, which applies here although the model has equality balance constraints (see the remark after the theorem), is lower and therefore sharper.) The true value is $466{,}466{,}667$, a loss of about \$24.16 million against the \$3.03 million the shadow price suggests, an average of about \$2,416 per lost unit instead of \$302.5. Past the end of the range the shadow price has changed and the loss per unit is larger. A bound from above is a warning, not a forecast.
>
> (c) A rise of 10,000 in the right-hand side is far inside the allowable 232,500, so net exports change by $10{,}000 \times (-2250) = -22{,}500{,}000$, to \$468,125,000 (re-solving agrees).

> **Solution 4.14**
>
> (a) The top-row entry under $s_3$ is 0, even though $s_3$ is nonbasic (the third constraint is binding). A nonbasic variable with reduced cost 0 means entering it does not change the objective, which signals another optimal plan.
>
> (b) Column of $s_3$ in the rows $(x_3, x_1, x_2)$: $(-2, 1, 1)$, values $(1, 2, 1)$. Entering $s_3$ at level $t$ gives $x_3 = 1 + 2t$, $x_1 = 2 - t$, $x_2 = 1 - t$ (the basic variable changes by minus the column times $t$). The ratio test: $x_2$ reaches zero first at $t = 1$ (and $x_1$ at 2). The new plan is $x_1 = 1$, $x_2 = 0$, $x_3 = 3$, $x_4 = 0$ with $s_3 = 1$. Check: $1 + 0 + 3 = 4$, $2 - 0 = 2$, $3 + 3 = 6 \le 7$; value $3(1) + 2(3) = 9$, the same.
>
> (c) In the third right-hand side the column $d = (-2, 1, 1)$ for $(x_3, x_1, x_2)$. Increase: $x_3$: $1/2$. Decrease: $x_1$: $2/1 = 2$ and $x_2$: $1/1 = 1$, so 1. Allowable increase $1/2$, decrease 1. The shadow price is 0 throughout.

> **Solution 4.15**
>
> Oven $x + y \le b_1$, flour $3x + y \le 18$, $y \le 8$.
>
> For $b_1 \ge 34/3$: the optimum is $(10/3, 8)$ where flour and roll limit bind, $z = 50/3 + 32 = 146/3 \approx 48.67$, slope 0. For $6 \le b_1 \le 34/3$: oven and flour bind, $x = (18 - b_1)/2$, $y = (3b_1 - 18)/2$, $z = 5x + 4y = 45 - 2.5b_1 + 6b_1 - 36 = 9 + 3.5b_1$ (check $b_1 = 10$: 44). For $0 \le b_1 \le 6$: the corner is $(b_1, 0)$ and $z = 5b_1$.
>
> Breakpoints: at $b_1 = 6$, $z = 30$ from both formulas ($5\cdot6$ and $9 + 21$); at $b_1 = 34/3$, $z = 9 + 3.5(34/3) = 9 + 119/3 = 146/3$ from both (about $48.67$). Values: $z(3) = 15$, $z(8) = 9 + 28 = 37$, $z(13) = 146/3$. Slopes $5 > 3.5 > 0$ decrease as $b_1$ grows, so the curve is concave, as Theorem 4.2 requires.

## 4.12 Summary

The final simplex tableau is a complete record of how the optimal plan depends on the data. Three quantities generate everything else.

- **Simplex multipliers** $\pi = \mathbf{c}_BB^{-1}$, read off the tableau as the negatives of the top-row entries under the slack columns. They are the shadow prices: the profit per unit of extra right-hand side, valid inside the allowable range, with $z = \pi\mathbf{b}$.
- **Reduced costs** $\bar c_j = c_j - \pi A_j$: zero for basic variables, $\le 0$ for nonbasic ones at an optimum of a maximization. They price out any column, existing or new, and for a nonbasic variable they are the negative of its allowable increase and the cost of forcing one unit of it into the plan.
- **Ranging** as a ratio test. Right-hand side $i$ changes by $\Delta$: the basic variables move by $\Delta B^{-1}e_i$ and the basis stays optimal until one reaches zero. A basic variable's profit changes by $\delta$: reduced costs move by $-\delta\bar y_{rk}$ and the plan stays optimal until one becomes positive.

Behind the formulas stands one fact (Theorem 4.1): changing $\mathbf{b}$ can only break feasibility and changing $\mathbf{c}$ can only break optimality. Beyond the ranges the report gives one-sided information only, shadow-price extrapolation being an upper bound on profit (Theorem 4.2) and the old plan a lower bound under profit changes. The 100% rule gives a safe sufficient test for several simultaneous changes. Always remember what the analysis does not say: it changes one number at a time, it does not describe the new plan, and it trusts the model.

## Sources

- MIT OpenCourseWare, 15.053 Optimization Methods in Management Science, Spring 2013 (James B. Orlin and teaching staff). Course page: https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/ . Materials used:
- Lecture 6, "Sensitivity analysis and shadow prices" (mc2 case, sensitivity report, shadow prices and their ranges, the 100% rule, reduced cost definitions, pricing out). Exercise 12 is adapted from its examples and quiz questions.
- Tutorial 5, "Sensitivity analysis in 2 dimensions" (corner point as a function of the right-hand side, validity interval, rotating objective). The bakery of Sections 4.1 to 4.3 is an original example built on this method.
- Problem Set 4 and its solutions, Problems 1 and 2 (lawn-furniture and wood-furniture reports; based on Problem 1 of Chapter 3 of Applied Mathematical Programming). Exercises 10 and 11 are adapted from them. Problem 3 (baseball strategies) concerns zero-sum games and belongs to a later chapter.
- Recitation 4 problems and solutions: Problem 1 (New France, Exercise 13), Problem 2 (two-variable tableau, Exercise 6), Problem 3 (pricing a new activity, Exercises 7 and 14). The recitation's printed solution to Problem 3(b) conflicts with its own tableau; this chapter follows the tableau.
- Recitation 5 problems and solutions: Problem 1 (simplex multipliers and reduced costs, Exercise 5). In the printed tableau the $x_1$ column is inconsistent with the starting tableau; Exercise 5 asks only for quantities that do not depend on it. Problems 2 to 4 concern Phase I and games and are covered elsewhere.
- Original author-created material in this chapter: the Mill Street Bakery and Tern Ceramics examples, the proofs of Theorems 4.2 and 4.3 (the 100% rule itself is Lecture 6's), and Exercises 2 to 4, 8, 9 and 15. All numerical results were recomputed independently with exact arithmetic and a linear programming solver.
- Supplementary: the final-tableau theory follows the standard treatment of the revised simplex method (for example, Bertsimas and Tsitsiklis, Introduction to Linear Optimization, chapters 3 and 5) and the course textbook Applied Mathematical Programming (Bradley, Hax and Magnanti), Chapter 3, to which Lecture 6 refers for the 100% rule.
