## 3.1 Searching the corners cleverly

Chapter 2 ended with a promise and a problem. The promise: if a linear program has an optimal solution, then one of its corner points is optimal, and every corner point is a *basic feasible solution* (bfs), found by choosing which variables are basic and solving a system of equations (Theorem 2.8). The problem: there are far too many corners to check one by one.

Count them. A standard-form program with $m$ equality constraints and $n$ variables has at most $\binom{n}{m}$ ways of choosing the $m$ basic variables. For the small program (P) of Chapter 2, with $m = 4$ and $n = 6$, that is 15 choices, and we listed all of them in Section 2.11. A modest planning model with 50 constraints and 100 variables (slacks included) allows $\binom{100}{50} \approx 1.01 \times 10^{29}$ choices. A computer that checked a billion bases per second would need more than $3 \times 10^{12}$ years. Real models have thousands of constraints.

The *simplex method* avoids the enumeration. It starts at one corner, looks at the corners next to it, moves to a neighboring corner with a better objective value, and repeats. When no neighbor is better, it stops, and (this is the remarkable part) it can *prove* that the current corner is optimal by reading signs in a table of numbers. Lecture 4 of MIT 15.053 introduces the method as a clever search technique and ranks it among the most important developments in optimization of the last hundred years. This chapter builds it from the ground up, following Lectures 4 and 5 of the course (Orlin, Spring 2013), the course tutorial on degeneracy, and the slack-versus-artificial discussion of Lecture 9.

Here is the plan of the search, in the language of a hill-walker. Imagine standing on a corner of a many-sided crystal, in thick fog, wanting to reach the highest point. You cannot see the summit, but you can feel which edges leaving your corner go uphill. Walk along one of them until it ends at the next corner. Repeat. When every edge leaving your corner goes downhill or level, stop.

For a general mountain this strategy can strand you on a minor peak. For a linear program it cannot, and the reason is convexity: the feasible region is convex and the objective is linear, so a corner with no uphill edge is a global maximum (Section 3.4 proves the algebraic version). The analogy breaks in two other places, and both are important later in the chapter. First, a walker always moves when she steps; the simplex method can take a "step" of length zero and stay at the same corner (Section 3.7, *degeneracy*). Second, a walker who keeps climbing never returns to an earlier spot; the simplex method, after zero-length steps, can return to an earlier description of the same corner and loop forever (Section 3.8, *cycling*). Finally, the walker needs a corner to stand on before she starts. Finding one is a problem in its own right (Section 3.10, *Phase I*).

Throughout, all linear programs are maximization problems, as in the course's quiz guides; Chapter 2 showed how to turn a minimization into a maximization.

## 3.2 Pivoting: elimination one column at a time

### The problem: rewriting equations in a useful form

Every step of the simplex method rewrites a system of linear equations so that a chosen set of variables is "solved for". The tool is the one used in Gaussian elimination, and Lecture 4 begins by reviewing it. We review it too, because the entire chapter is built on one operation, the *pivot*.

Take three equations in three unknowns:

$$
\begin{aligned}
x_1 + x_2 + x_3 &= 5\\
2x_1 - x_2 + x_3 &= 2\\
x_1 + 3x_2 - x_3 &= 5 .
\end{aligned}
$$

Following the lecture, write the variables once at the top and keep only the coefficients below them. An array of this kind, variables at the top and coefficients below, is called a **tableau**.

| Row | $x_1$ | $x_2$ | $x_3$ | RHS |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 5 |
| 2 | 2 | -1 | 1 | 2 |
| 3 | 1 | 3 | -1 | 5 |

"RHS" stands for *right-hand side*. Each row still means an equation: row 2 says $2x_1 - x_2 + x_3 = 2$.

### The definition

Write $e_i$ for the **unit vector** with a 1 in position $i$ and 0 everywhere else (the lecture writes $1_i$). For a 3-row tableau, $e_2 = (0, 1, 0)$.

> **Definition (pivot)**
>
> To **pivot** on the coefficient in row $r$ and column $s$ (which must be nonzero) is to turn column $s$ into the unit vector $e_r$ using only two kinds of row operation: (1) divide row $r$ by its entry in column $s$; (2) subtract multiples of the new row $r$ from every other row so that their entries in column $s$ become 0. The chosen entry is the **pivot element**, row $r$ the **pivot row**, column $s$ the **pivot column**.

In formulas, write $a_{ij}$ for the entry in row $i$ and column $j$ before the pivot (the RHS is treated as one more column) and $a'_{ij}$ after. The pivot row is divided by the pivot element, and every other row $i$ loses $a_{is}$ times the new pivot row:

$$
a'_{rj} = \frac{a_{rj}}{a_{rs}}, \qquad a'_{ij} = a_{ij} - a_{is}\,\frac{a_{rj}}{a_{rs}} \quad (i \ne r).
$$

Check the second formula in column $s$ itself: $a'_{is} = a_{is} - a_{is}\cdot a_{rs}/a_{rs} = 0$, as required. A useful way to remember it is the "rectangle rule": the new entry at $(i, j)$ is the old entry minus the product of the two entries that share its row and its column with the pivot, divided by the pivot.

### Solving the system by three pivots

Pivot on row 1, column 1. The pivot element is 1, so row 1 is unchanged. Row 2 loses 2 times row 1, and row 3 loses 1 times row 1:

| Row | $x_1$ | $x_2$ | $x_3$ | RHS |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 5 |
| 2 | 0 | -3 | -1 | -8 |
| 3 | 0 | 2 | -2 | 0 |

For instance the new row 2 is $(2, -1, 1, 2) - 2(1, 1, 1, 5) = (0, -3, -1, -8)$. Now pivot on row 2, column 2, whose entry is $-3$. Divide row 2 by $-3$ to get $(0, 1, \tfrac13, \tfrac83)$. Subtract 1 times it from row 1 and 2 times it from row 3:

| Row | $x_1$ | $x_2$ | $x_3$ | RHS |
|---|---|---|---|---|
| 1 | 1 | 0 | 2/3 | 7/3 |
| 2 | 0 | 1 | 1/3 | 8/3 |
| 3 | 0 | 0 | -8/3 | -16/3 |

Row 1 is $(1, 1, 1, 5) - (0, 1, \tfrac13, \tfrac83) = (1, 0, \tfrac23, \tfrac73)$, and row 3 is $(0, 2, -2, 0) - 2(0, 1, \tfrac13, \tfrac83) = (0, 0, -\tfrac83, -\tfrac{16}{3})$. Notice that column 1 is still $e_1$: the second pivot subtracted multiples of a row whose first entry is 0, so column 1 could not change. Finally pivot on row 3, column 3: row 3 divided by $-\tfrac83$ is $(0, 0, 1, 2)$; row 1 loses $\tfrac23$ of it and row 2 loses $\tfrac13$ of it:

| Row | $x_1$ | $x_2$ | $x_3$ | RHS |
|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 1 |
| 2 | 0 | 1 | 0 | 2 |
| 3 | 0 | 0 | 1 | 2 |

The rows now read $x_1 = 1$, $x_2 = 2$, $x_3 = 2$. Check in the original equations: $1 + 2 + 2 = 5$, $2 - 2 + 2 = 2$, $1 + 6 - 2 = 5$.

### Why pivoting is legal

Both row operations are reversible. Dividing row $r$ by a nonzero number is undone by multiplying it back; subtracting a multiple of row $r$ from row $i$ is undone by adding it back. A reversible operation on equations does not change the set of solutions: anything that satisfied the old rows satisfies the new ones (they are combinations of the old), and anything that satisfies the new rows satisfies the old ones (they are combinations of the new). So **a pivot never changes the solution set of a system of equations**; it only changes how the system is written. This is the property the simplex method relies on at every step.

> **Key idea: pivoting**
>
> A pivot on a nonzero entry $a_{rs}$ makes column $s$ equal to $e_r$ by dividing row $r$ by $a_{rs}$ and subtracting multiples of it from the other rows. Columns that already were unit vectors $e_i$ with $i \ne r$ stay unchanged, because the pivot row has a 0 in those columns. The set of solutions of the system is never changed.

The second sentence of the key idea answers the lecture's question Q1 in general: after a pivot on row $r$, every unit column $e_i$ with $i \neq r$ survives, and the unit column that used to be $e_r$ does not.

## 3.3 The LP tableau and canonical form

### Putting the objective into the tableau

The simplex method works on a linear program in standard form (Chapter 2): every variable is nonnegative and every other constraint is an equation. We return to Chapter 2's program (P):

$$
\begin{aligned}
\text{maximize}\quad & z = 2x + 3y\\
\text{subject to}\quad & x + 2y + s_1 = 10\\
& 3x + y + s_2 = 15\\
& x + y + s_3 = 8\\
& y + s_4 = 4\\
& x, y, s_1, s_2, s_3, s_4 \ge 0 .
\end{aligned}
$$

The slack variables $s_1, \ldots, s_4$ measure how far each original "$\le$" constraint is from being tight. The lecture's trick for the objective is to treat $z$ as one more variable and write the objective as an equation:

$$
-z + 2x + 3y = 0 .
$$

Now the objective is a row of the tableau like any other. The lecture keeps a column for $-z$; it always contains 1 in the objective row and 0 elsewhere, so the recitations drop it and label the objective row "$(-z)$" instead. We do the same:

| Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | $s_4$ | RHS |
|---|---|---|---|---|---|---|---|
| $(-z)$ | 2 | 3 | 0 | 0 | 0 | 0 | 0 |
| $s_1$ | 1 | 2 | 1 | 0 | 0 | 0 | 10 |
| $s_2$ | 3 | 1 | 0 | 1 | 0 | 0 | 15 |
| $s_3$ | 1 | 1 | 0 | 0 | 1 | 0 | 8 |
| $s_4$ | 0 | 1 | 0 | 0 | 0 | 1 | 4 |

The course calls the objective row the **z-row** (Professor Orlin's slide admits the name is a 15.053 joke: it sounds like "zero row"). The other rows are the constraint rows, numbered $1, \ldots, m$. The "Basic" column is explained in a moment.

### Canonical form

> **Definition (canonical form, Lecture 4)**
>
> An LP tableau is in **canonical form** if (1) all variables except $z$ are nonnegative; (2) all constraints other than nonnegativity are equations; (3) the right-hand side of every constraint row is nonnegative (the z-row's RHS may have any sign); (4) for each constraint row $i$ there is a column equal to $e_i$, with a 0 in the z-row.

Conditions (1) and (2) are standard form. Condition (3) will make the solution we read off feasible. Condition (4) is the heart of the matter: it says each constraint row has its own variable that appears in that row with coefficient 1 and in no other row, not even in the z-row. Including the z-row in condition (4) is what the lecture does when it keeps the $-z$ column: the unit vector then has a 0 in the objective position.

The tableau of (P) above is in canonical form: the columns of $s_1, s_2, s_3, s_4$ are $e_1, e_2, e_3, e_4$ (with 0 in the z-row), and the RHS entries 10, 15, 8, 4 are nonnegative. That is exactly why the Basic column lists $s_1, \ldots, s_4$: the Basic column records which variable owns the unit vector of each row.

### Basic variables, nonbasic variables and the basic feasible solution

> **Definition (basic variables and the bfs of a tableau)**
>
> In a tableau in canonical form, the **basic variables** are those whose columns form the unit vectors $e_1, \ldots, e_m$ (one per row; the lecture also counts $-z$ as basic, and says doing so is optional). All other variables are **nonbasic**. (If two columns happen to equal the same $e_i$, one of them is declared the basic variable of row $i$ and the other is nonbasic; the Basic column of the tableau records the choice.) The **basic feasible solution of the tableau** sets every nonbasic variable to 0; each row $i$ then reads "basic variable of row $i$ = RHS of row $i$".

Why is this a solution, and why is it the only one with the nonbasic variables at zero? Row $i$ contains its own basic variable with coefficient 1, no other basic variable, and some nonbasic variables. Once the nonbasic variables are 0, row $i$ collapses to "(basic variable of row $i$) $=$ (RHS of row $i$)". There is no choice left. By condition (3) all these values are nonnegative, so the solution is feasible. This matches the definition of Section 2.11: a set of $m$ basic variables, the others at 0, and the equations solved uniquely.

The z-row gives the objective value. It reads $-z + \sum_j \bar c_j x_j = \text{RHS}_0$, where $\bar c_j$ is the z-row entry of column $j$. At the bfs every nonbasic $x_j$ is 0 and every basic column has $\bar c_j = 0$, so $-z = \text{RHS}_0$:

$$
z = -(\text{RHS of the z-row}).
$$

So **the z-row's RHS is minus the current objective value**. The lecture's general notation writes it as $-z_0$. For the starting tableau of (P), the bfs is $x = y = 0$, $s_1 = 10$, $s_2 = 15$, $s_3 = 8$, $s_4 = 4$ with $z = 0$: the origin, a corner of the region drawn in Chapter 2.

### General notation

For a tableau in canonical form we use the following symbols, close to the lecture's.

- $B(i)$ is the index of the basic variable of row $i$, so $x_{B(i)}$ is that variable.
- $N$ is the set of indices of nonbasic variables.
- $\bar a_{ij}$ is the entry of constraint row $i$ in column $j$, and $\bar b_i \ge 0$ is the RHS of row $i$.
- $\bar c_j$ is the z-row entry of column $j$, called the **reduced cost** of $x_j$ (the bar distinguishes it from the original objective coefficient $c_j$); $\bar c_{B(i)} = 0$ for basic variables.
- $\bar z$ is the current objective value, so the z-row RHS is $-\bar z$.

With this notation the tableau says, for every solution of the equality system,

$$
x_{B(i)} = \bar b_i - \sum_{j \in N} \bar a_{ij}\, x_j \quad (i = 1, \ldots, m), \qquad z = \bar z + \sum_{j \in N} \bar c_j\, x_j .
$$

These are just the rows solved for their basic variables (move the nonbasic terms to the right). The second equation is the most important line in this chapter. It expresses the objective in terms of the nonbasic variables alone.

> **Worked example 3.1: reading a tableau**
>
> The following tableau has the variables $x_1, \ldots, x_6$, all nonnegative.
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 3 | 0 | -2 | 1 | 0 | -9 |
> | $x_1$ | 1 | -1 | 0 | 2 | 1 | 0 | 4 |
> | $x_3$ | 0 | 2 | 1 | 1 | 3 | 0 | 6 |
> | $x_6$ | 0 | 4 | 0 | -1 | -2 | 1 | 8 |
>
> Canonical form: the columns of $x_1, x_3, x_6$ are $e_1, e_2, e_3$ with zeros in the z-row, and the RHS values 4, 6, 8 are nonnegative. So it is in canonical form with basic variables $x_1, x_3, x_6$ and nonbasic variables $x_2, x_4, x_5$.
>
> The bfs: $x_2 = x_4 = x_5 = 0$, then $x_1 = 4$, $x_3 = 6$, $x_6 = 8$. The objective value is minus the z-row RHS: $z = 9$.
>
> The objective in terms of the nonbasic variables: $z = 9 + 3x_2 - 2x_4 + x_5$. Sanity check at the bfs: all three nonbasic variables are 0, so $z = 9$.

A single linear program has many tableaus in canonical form, one for each feasible basis (Lecture 4 shows the same problem with two different sets of basic variables). They all describe the same set of solutions, because they differ by pivots, and pivots never change the solution set (Section 3.2). What changes is which corner the tableau "stands on" and how the objective is expressed.

## 3.4 The optimality test and the entering variable

### The problem: is this corner the best?

A tableau in canonical form hands us one corner, its bfs. Is it optimal? The lecture prepares the answer with a warm-up question: what is the largest value of $z = -3x_1 - 4x_2 - 0x_3 + 13$ over all $x_1, x_2, x_3 \ge 0$? Every term $-3x_1$ and $-4x_2$ is at most 0, so $z \le 13$, and $z = 13$ at $x = 0$. The answer is 13. The optimality test is this observation applied to the equation $z = \bar z + \sum_{j \in N} \bar c_j x_j$.

> **Theorem 3.1 (optimality condition)**
>
> If a tableau in canonical form for a maximization problem has $\bar c_j \le 0$ for every variable (equivalently, every z-row entry except the RHS is nonpositive), then its basic feasible solution is optimal, with value $\bar z = -(\text{RHS of the z-row})$.

**Proof.** Let $x$ be any feasible solution. It satisfies the original equations, hence also the tableau's equations, which have the same solution set. In particular its objective value is $z = \bar z + \sum_{j \in N} \bar c_j x_j$. Each $x_j \ge 0$ by feasibility and each $\bar c_j \le 0$ by hypothesis, so every term $\bar c_j x_j \le 0$ and $z \le \bar z$. The bfs reaches the value $\bar z$ (all its nonbasic variables are 0). So no feasible solution beats the bfs. $\blacksquare$

The proof never uses the geometry, only the signs. This is the "proof by reading signs" promised in Section 3.1, and it is why the convexity worry of the hill-walker analogy disappears: the inequality $z \le \bar z$ holds for *every* feasible point at once.

By this test, the tableau of Worked example 3.1 is *not* optimal, because the z-row has the positive entries 3 (column $x_2$) and 1 (column $x_5$). Its objective $z = 9 + 3x_2 - 2x_4 + x_5$ increases if $x_2$ or $x_5$ is made positive.

### What a reduced cost measures

The reduced cost $\bar c_j$ of a nonbasic variable is the rate at which $z$ changes if $x_j$ is increased from 0 while all other nonbasic variables stay at 0 and the basic variables adjust to keep the equations true. That is visible from $z = \bar z + \sum_{j \in N}\bar c_j x_j$: with only $x_j$ allowed to move, $z = \bar z + \bar c_j x_j$. It is a "reduced" cost because the raw objective coefficient $c_j$ has been corrected for the adjustments that the basic variables must make. Chapter 4 studies reduced costs as prices.

Caution: the theorem says "all $\bar c_j \le 0$ implies optimal". The converse needs care. If some $\bar c_j > 0$, the bfs is *usually* not optimal, but with degeneracy (Section 3.7) an optimal bfs can show a positive reduced cost. The course tutorial on degeneracy contains exactly such a tableau.

### Choosing the entering variable

If some reduced cost is positive, the lecture's prescription is: choose a nonbasic variable $x_s$ with $\bar c_s > 0$ and increase it. It is called the **entering variable**, because it is about to become basic. Any variable with a positive reduced cost will do; Lecture 5 points out that in its example one could have chosen any of the three positive entries. Two common rules for choosing:

- **Largest coefficient rule** (Dantzig's rule, used in the recitations: "pivot in the column with largest reduced cost"): choose $s$ with the largest $\bar c_s$.
- **Smallest index rule** (part 1 of Bland's rule, Section 3.8): choose the smallest index $s$ with $\bar c_s > 0$.

The largest coefficient gives the steepest increase *per unit* of the entering variable, but not necessarily the largest total increase, because how far the variable can be increased depends on the constraints. That is the next question.

## 3.5 Moving along an edge: the Δ-method and the minimum ratio rule

### Increasing one variable

Return to the starting tableau of (P), where $z = 2x + 3y$. Both reduced costs are positive. Use the largest coefficient rule: $y$ enters. Keep the other nonbasic variable, $x$, at 0, set $y = \Delta$ with $\Delta \ge 0$ (the lecture calls this the **Δ-method**), and let the basic variables adjust. Each row solved for its basic variable gives

$$
s_1 = 10 - 2\Delta, \quad s_2 = 15 - \Delta, \quad s_3 = 8 - \Delta, \quad s_4 = 4 - \Delta, \qquad z = 0 + 3\Delta .
$$

As $\Delta$ grows, $z$ grows, but each basic variable falls. Feasibility requires all of them to stay nonnegative: $\Delta \le 5$, $\Delta \le 15$, $\Delta \le 8$ and $\Delta \le 4$. The tightest bound is $\Delta \le 4$, set by $s_4$. At $\Delta = 4$ we reach the point $x = 0$, $y = 4$ with $s_1 = 2$, $s_2 = 11$, $s_3 = 4$, $s_4 = 0$ and $z = 12$: the corner $(0, 4)$ of the polygon of Chapter 2. The variable $s_4$ went from positive to 0. It is the **leaving variable** (the lecture also says *exiting*): it becomes nonbasic, and $y$ takes its place in row 4.

Geometrically, the points for $0 \le \Delta \le 4$ form the segment from $(0, 0)$ to $(0, 4)$ along the $y$-axis. That segment is an **edge** of the feasible region (Section 2.6), the lecture's "moving along an edge". The bound $\Delta = 4$ is where the edge runs into the next boundary line, $y = 4$.

### The ratio test in general

In a general tableau, let $x_s$ be the entering variable. With $x_s = \Delta$ and all other nonbasic variables 0, the row equations give

$$
x_{B(i)} = \bar b_i - \bar a_{is}\,\Delta \quad (i = 1, \ldots, m), \qquad z = \bar z + \bar c_s\,\Delta .
$$

Look at the sign of $\bar a_{is}$ in each row:

- If $\bar a_{is} \le 0$, then $x_{B(i)} = \bar b_i - \bar a_{is}\Delta$ stays $\ge \bar b_i \ge 0$ for every $\Delta \ge 0$. The row imposes no limit.
- If $\bar a_{is} > 0$, then $x_{B(i)} \ge 0$ exactly when $\Delta \le \bar b_i / \bar a_{is}$.

So the largest feasible step is the smallest of these ratios.

> **Definition (minimum ratio rule)**
>
> Let $x_s$ be the entering variable. The largest step is $\Delta_{\max} = \min\{\bar b_i/\bar a_{is} : \bar a_{is} > 0\}$, the smallest ratio of RHS to pivot-column entry over the rows whose pivot-column entry is positive. A row $r$ achieving the minimum is the **pivot row**, and its basic variable $x_{B(r)}$ is the leaving variable. The **simplex pivot** is the pivot (Section 3.2) on the entry $\bar a_{rs}$: the column of the entering variable and the row of the minimum ratio.

Only rows with a *positive* entry in the pivot column take part. A zero or negative entry is not a candidate, however small its ratio would look: a row with $\bar a_{is} < 0$ has its basic variable *growing* with $\Delta$, so it can never block the move.

<!-- visual:f3-1 -->

The figure shows the first step for (P) in the plane of $\Delta$ (horizontal axis) and the values of the four basic variables (vertical axis). Each basic variable is a straight line falling from its RHS value with slope $-\bar a_{is}$. The step must stop at the first point where one of the lines reaches zero; that is the minimum ratio, $\Delta = 4$, where the line of $s_4$ crosses the axis. Every other line is still above zero there, which is why the other basic variables remain feasible.

### When there is no bound: unboundedness

What if no row has a positive entry in the pivot column? Then no basic variable ever decreases, every $\Delta \ge 0$ gives a feasible solution, and $z = \bar z + \bar c_s\Delta$ grows without limit because $\bar c_s > 0$.

> **Theorem 3.2 (unboundedness, Lecture 4)**
>
> Suppose a tableau in canonical form has a nonbasic variable $x_s$ with $\bar c_s > 0$ and $\bar a_{is} \le 0$ for every constraint row $i$. Then the linear program is unbounded: its objective value can be made larger than any number. The points with $x_s = \Delta$, $x_{B(i)} = \bar b_i - \bar a_{is}\Delta$ for every row $i$, all other nonbasic variables 0, and $\Delta \ge 0$, form a ray of feasible solutions along which $z = \bar z + \bar c_s\,\Delta$.

**Proof.** The points satisfy the tableau's equations by construction, hence the original equations. They are nonnegative: $x_s = \Delta \ge 0$, the other nonbasic variables are 0, and $x_{B(i)} = \bar b_i + |\bar a_{is}|\Delta \ge 0$. So every point is feasible. Its objective value is $\bar z + \bar c_s\Delta$, and for any target $M$ the choice $\Delta = \max(0, (M - \bar z)/\bar c_s) + 1$ gives $z > M$. $\blacksquare$

> **Worked example 3.2: detecting an unbounded program**
>
> Maximize $z = x_1 + x_2$ subject to $-x_1 + x_2 \le 1$, $x_1 - 2x_2 \le 2$, $x_1, x_2 \ge 0$. With slacks $s_1, s_2$ the starting tableau is
>
> | Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | RHS |
> |---|---|---|---|---|---|
> | $(-z)$ | 1 | 1 | 0 | 0 | 0 |
> | $s_1$ | -1 | 1 | 1 | 0 | 1 |
> | $s_2$ | 1 | -2 | 0 | 1 | 2 |
>
> Both reduced costs equal 1; take the smaller index, $x_1$. Its column has a positive entry only in row 2, so the ratio test has a single candidate, $2/1 = 2$, and $s_2$ leaves. Pivot on that 1: row 2 is unchanged, row 1 gains row 2, and the z-row loses row 2.
>
> | Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | RHS |
> |---|---|---|---|---|---|
> | $(-z)$ | 0 | 3 | 0 | -1 | -2 |
> | $s_1$ | 0 | -1 | 1 | 1 | 3 |
> | $x_1$ | 1 | -2 | 0 | 1 | 2 |
>
> The bfs is $x_1 = 2$, $x_2 = 0$, $z = 2$. Now $x_2$ has reduced cost 3 > 0, and its column $(-1, -2)$ has no positive entry. By Theorem 3.2 the program is unbounded. The ray is $x_2 = \Delta$, $s_1 = 3 + \Delta$, $x_1 = 2 + 2\Delta$, $s_2 = 0$, with $z = 2 + 3\Delta$.
>
> Check one point of the ray in the original problem, $\Delta = 10$: $(x_1, x_2) = (22, 10)$ gives $-22 + 10 = -12 \le 1$, $22 - 20 = 2 \le 2$, and $z = 32 = 2 + 3\cdot 10$.

### The simplex pivot keeps canonical form

The minimum ratio rule is not only a feasibility argument along an edge; it also guarantees that the *tableau* after the pivot is again in canonical form, so the method can continue.

> **Theorem 3.3 (a simplex pivot preserves canonical form)**
>
> Let $x_s$ have $\bar c_s > 0$, let row $r$ achieve the minimum ratio $\Delta_{\max} = \bar b_r/\bar a_{rs}$, and pivot on $\bar a_{rs}$. Then the new tableau is in canonical form with $x_s$ basic in row $r$ in place of $x_{B(r)}$, its bfs is the point of the edge with $\Delta = \Delta_{\max}$, and its objective value is $\bar z + \bar c_s\,\Delta_{\max} \ge \bar z$.

**Proof.** Columns: the pivot makes column $s$ equal to $e_r$, including a 0 in the z-row (the z-row is treated like any other row in the pivot). The unit columns $e_i$ of the other basic variables, $i \ne r$, are unchanged by Section 3.2's key idea. So condition (4) holds with $x_s$ replacing $x_{B(r)}$.

RHS values: the new RHS of row $r$ is $\bar b_r/\bar a_{rs} = \Delta_{\max} \ge 0$ because $\bar a_{rs} > 0$. For $i \neq r$ the pivot formula gives the new RHS $\bar b_i - \bar a_{is}\,\bar b_r/\bar a_{rs} = \bar b_i - \bar a_{is}\Delta_{\max}$. If $\bar a_{is} \le 0$ this is at least $\bar b_i \ge 0$. If $\bar a_{is} > 0$, then $\Delta_{\max} \le \bar b_i/\bar a_{is}$ by minimality, so $\bar a_{is}\Delta_{\max} \le \bar b_i$ and the new RHS is $\ge 0$. So condition (3) holds.

The new bfs has $x_s = \Delta_{\max}$, the other nonbasic variables (including the old $x_{B(r)}$) at 0, and the remaining basic variables at $\bar b_i - \bar a_{is}\Delta_{\max}$: exactly the point of the edge at $\Delta = \Delta_{\max}$. The new z-row RHS is $-\bar z - \bar c_s\,\Delta_{\max}$ by the same pivot formula, so the new objective value is $\bar z + \bar c_s\Delta_{\max}$, which is $\ge \bar z$ since $\bar c_s > 0$ and $\Delta_{\max} \ge 0$. $\blacksquare$

The proof also shows what goes wrong if the pivot row is not a minimum-ratio row: some row $i$ with $\bar a_{is} > 0$ and $\bar b_i/\bar a_{is} < \Delta$ would get a negative RHS, and the "bfs" would be infeasible (Exercise 7 shows a concrete case).

> **Worked example 3.3: one simplex pivot on Worked example 3.1**
>
> In the tableau of Worked example 3.1, $x_2$ has the largest reduced cost, 3. Its column is $(-1, 2, 4)$. The ratio test uses rows 2 and 3 only: $6/2 = 3$ and $8/4 = 2$. Row 1 has a negative entry and imposes no limit ($x_1 = 4 + \Delta$ grows). The minimum is 2, in the row of $x_6$, so $x_6$ leaves and the pivot element is the 4.
>
> Before pivoting, predict the result with the Δ-method: $x_2 = 2$, $x_1 = 4 + 2 = 6$, $x_3 = 6 - 2\cdot 2 = 2$, $x_6 = 0$, and $z = 9 + 3 \cdot 2 = 15$.
>
> Now pivot. Row 3 divided by 4 is $(0, 1, 0, -\tfrac14, -\tfrac12, \tfrac14 \mid 2)$. Row 1 gains this row (its $x_2$ entry is $-1$), row 2 loses 2 times it, and the z-row loses 3 times it:
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | 0 | -5/4 | 5/2 | -3/4 | -15 |
> | $x_1$ | 1 | 0 | 0 | 7/4 | 1/2 | 1/4 | 6 |
> | $x_3$ | 0 | 0 | 1 | 3/2 | 4 | -1/2 | 2 |
> | $x_2$ | 0 | 1 | 0 | -1/4 | -1/2 | 1/4 | 2 |
>
> The bfs $x_1 = 6$, $x_3 = 2$, $x_2 = 2$, $z = 15$ agrees with the prediction. Sample entries: the new $x_4$ entry of the z-row is $-2 - 3\cdot(-\tfrac14) = -\tfrac54$; of row 2 it is $1 - 2\cdot(-\tfrac14) = \tfrac32$. The tableau is not yet optimal, since $x_5$ now has reduced cost $\tfrac52 > 0$.

## 3.6 The simplex algorithm

### The procedure

Lecture 4 summarizes the method for maximization in four steps: find a variable with positive cost coefficient; set it equal to $\Delta$; adjust the basic variables as functions of $\Delta$ and choose $\Delta$ as large as possible; arrive at a new corner, or else increase $\Delta$ forever and conclude that the objective is unbounded. In tableau language:

```
Simplex method (maximization), starting from a tableau in canonical form
repeat
    if every reduced cost c̄_j ≤ 0:
        stop: the current bfs is optimal, z = -(RHS of z-row)
    choose an entering variable x_s with c̄_s > 0     (largest-coefficient or smallest-index rule)
    if every entry ā_is of column s (constraint rows) is ≤ 0:
        stop: the LP is unbounded; the ray of Theorem 3.2 proves it
    choose a pivot row r minimizing b̄_i / ā_is over the rows with ā_is > 0
    pivot on ā_rs; x_s replaces x_B(r) in the basis
```

Theorems 3.1, 3.2 and 3.3 justify the three branches: the first stop is correct, the second stop is correct, and the pivot produces a new canonical tableau whose bfs is at least as good. Whether the loop must eventually stop is a separate question, answered in Sections 3.7 and 3.8.

### Solving (P) completely

> **Worked example 3.4: the simplex method on (P)**
>
> Start from the canonical tableau of Section 3.3 and use the largest coefficient rule.
>
> **Pivot 1.** Reduced costs 2 (for $x$) and 3 (for $y$): $y$ enters. Ratios (Section 3.5): $10/2 = 5$, $15/1 = 15$, $8/1 = 8$, $4/1 = 4$. The minimum is 4, in row 4, so $s_4$ leaves. Pivot on the 1 in row 4: row 4 stays, rows 1, 2, 3 lose 2, 1, 1 times row 4, and the z-row loses 3 times row 4.
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | $s_4$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 2 | 0 | 0 | 0 | 0 | -3 | -12 |
> | $s_1$ | 1 | 0 | 1 | 0 | 0 | -2 | 2 |
> | $s_2$ | 3 | 0 | 0 | 1 | 0 | -1 | 11 |
> | $s_3$ | 1 | 0 | 0 | 0 | 1 | -1 | 4 |
> | $y$ | 0 | 1 | 0 | 0 | 0 | 1 | 4 |
>
> The bfs is $(x, y) = (0, 4)$ with $z = 12$. In words, the z-row says $z = 12 + 2x - 3s_4$: moving away from the line $y = 4$ (making $s_4$ positive) costs 3 per unit, while increasing $x$ gains 2 per unit.
>
> **Pivot 2.** Only $x$ has a positive reduced cost. Ratios: $2/1 = 2$ (row 1), $11/3$ (row 2), $4/1 = 4$ (row 3); row 4 has a 0 in the $x$ column and is not a candidate. The minimum is 2, so $s_1$ leaves. Pivot on the 1 in row 1:
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | $s_4$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | -2 | 0 | 0 | 1 | -16 |
> | $x$ | 1 | 0 | 1 | 0 | 0 | -2 | 2 |
> | $s_2$ | 0 | 0 | -3 | 1 | 0 | 5 | 5 |
> | $s_3$ | 0 | 0 | -1 | 0 | 1 | 1 | 2 |
> | $y$ | 0 | 1 | 0 | 0 | 0 | 1 | 4 |
>
> The bfs is $(2, 4)$ with $z = 16$.
>
> **Pivot 3.** Now $s_4$ has reduced cost $1 > 0$: it pays to leave the line $y = 4$ again, now that we are sliding along $x + 2y = 10$. Ratios: row 1 has $-2$ (no limit), row 2 gives $5/5 = 1$, row 3 gives $2/1 = 2$, row 4 gives $4/1 = 4$. So $s_2$ leaves. Divide row 2 by 5, then clear the column:
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | $s_4$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | -7/5 | -1/5 | 0 | 0 | -17 |
> | $x$ | 1 | 0 | -1/5 | 2/5 | 0 | 0 | 4 |
> | $s_4$ | 0 | 0 | -3/5 | 1/5 | 0 | 1 | 1 |
> | $s_3$ | 0 | 0 | -2/5 | -1/5 | 1 | 0 | 1 |
> | $y$ | 0 | 1 | 3/5 | -1/5 | 0 | 0 | 3 |
>
> Every reduced cost is now $\le 0$, so by Theorem 3.1 the bfs $(x, y) = (4, 3)$, with $s_3 = s_4 = 1$, is optimal and $z = 17$. This is the answer found graphically in Section 2.3, and the slack values agree with Section 2.8.
>
> Sanity check of the final z-row: it claims $z = 17 - \tfrac75 s_1 - \tfrac15 s_2$ for every solution of the equations. At the corner $(2, 4)$ we have $s_1 = 0$ and $s_2 = 15 - 6 - 4 = 5$, so the formula gives $17 - 1 = 16$, and indeed $2\cdot 2 + 3\cdot 4 = 16$.

<!-- visual:f3-2 -->

The figure shows the walk on the feasible region of (P). The path starts at the origin, climbs the $y$-axis to $(0, 4)$, runs along $y = 4$ to $(2, 4)$, and then down the edge $x + 2y = 10$ to $(4, 3)$. Notice three things. Every move is along an edge, from a corner to an adjacent corner. The objective values $0, 12, 16, 17$ increase at every step. And the method never visits the corner $(5, 0)$: it was never on the path, although a different entering rule would have used it.

Indeed, with the smallest index rule the first entering variable is $x$, the ratio test ($10, 5, 8$, row 4 not a candidate) makes $s_2$ leave at $(5, 0)$ with $z = 10$, and the second pivot ($y$ enters, ratio $3$ in row 1) reaches $(4, 3)$ directly. Two pivots instead of three. The largest coefficient rule is not always the fastest; it only picks the steepest edge *per unit of the entering variable*.

<!-- visual:i3-1 -->

The interactive lets you drive the method yourself on (P). Choose the objective coefficients, choose an entering rule (or click a column to choose the entering variable yourself), and step. The tableau, the ratio test and the current corner update together. Try the objective $z = x + 2y$: the method stops at a corner where a nonbasic variable has reduced cost exactly 0, which is the subject of Section 3.9.

### A three-variable example, with a tie

> **Worked example 3.5: three variables and a tie in the ratio test**
>
> Maximize $z = 3x_1 + 2x_2 + 4x_3$ subject to $x_1 + x_2 + 2x_3 \le 4$, $2x_1 + x_3 \le 5$, $2x_1 + x_2 + 3x_3 \le 7$, $x \ge 0$. With slacks $s_1, s_2, s_3$ the initial tableau is
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 3 | 2 | 4 | 0 | 0 | 0 | 0 |
> | $s_1$ | 1 | 1 | 2 | 1 | 0 | 0 | 4 |
> | $s_2$ | 2 | 0 | 1 | 0 | 1 | 0 | 5 |
> | $s_3$ | 2 | 1 | 3 | 0 | 0 | 1 | 7 |
>
> **Pivot 1.** $x_3$ enters (reduced cost 4). Ratios $4/2 = 2$, $5/1 = 5$, $7/3$. The minimum is 2: $s_1$ leaves; pivot on the 2.
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 1 | 0 | 0 | -2 | 0 | 0 | -8 |
> | $x_3$ | 1/2 | 1/2 | 1 | 1/2 | 0 | 0 | 2 |
> | $s_2$ | 3/2 | -1/2 | 0 | -1/2 | 1 | 0 | 3 |
> | $s_3$ | 1/2 | -1/2 | 0 | -3/2 | 0 | 1 | 1 |
>
> **Pivot 2.** $x_1$ enters (reduced cost 1). Ratios: $2/(1/2) = 4$, $3/(3/2) = 2$, $1/(1/2) = 2$. Two rows tie at 2. Either may be chosen; take the one with the smaller subscript of the basic variable, $s_2$. Pivot on the $\tfrac32$:
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 1/3 | 0 | -5/3 | -2/3 | 0 | -10 |
> | $x_3$ | 0 | 2/3 | 1 | 2/3 | -1/3 | 0 | 1 |
> | $x_1$ | 1 | -1/3 | 0 | -1/3 | 2/3 | 0 | 2 |
> | $s_3$ | 0 | -1/3 | 0 | -4/3 | -1/3 | 1 | 0 |
>
> The tie has a visible consequence: the basic variable $s_3$ is now 0. Both tied rows "ran out" at the same moment, but only one of their variables could leave the basis; the other stayed basic with value 0. Section 3.7 names this situation.
>
> **Pivot 3.** $x_2$ enters (reduced cost $\tfrac13$). Its column is $(\tfrac23, -\tfrac13, -\tfrac13)$; only row 1 is a candidate, ratio $1/(2/3) = \tfrac32$. So $x_3$ leaves.
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | -1/2 | -2 | -1/2 | 0 | -21/2 |
> | $x_2$ | 0 | 1 | 3/2 | 1 | -1/2 | 0 | 3/2 |
> | $x_1$ | 1 | 0 | 1/2 | 0 | 1/2 | 0 | 5/2 |
> | $s_3$ | 0 | 0 | 1/2 | -1 | -1/2 | 1 | 1/2 |
>
> All reduced costs are $\le 0$: the optimum is $x_1 = \tfrac52$, $x_2 = \tfrac32$, $x_3 = 0$ with $z = \tfrac{21}{2}$. Check: $3\cdot\tfrac52 + 2\cdot\tfrac32 = \tfrac{15}{2} + 3 = \tfrac{21}{2}$; the constraints give $\tfrac52 + \tfrac32 = 4 \le 4$, $5 \le 5$ and $5 + \tfrac32 = \tfrac{13}{2} \le 7$, so $s_3 = \tfrac12$ as the tableau says.

Notice that the objective values were $0, 8, 10, \tfrac{21}{2}$: strictly increasing, even though the bfs after pivot 2 had a basic variable equal to 0. The zero did no harm this time, because the next entering variable had a negative entry in that row. The next section shows when it does harm.

## 3.7 Termination, and what degeneracy breaks

### The problem: does the loop stop?

Each simplex pivot moves from one canonical tableau to another with an objective value at least as large (Theorem 3.3). That is not yet a proof that the method finishes. Lecture 5 asks the question directly, "Is the simplex method finite?", and answers it in two stages: yes, if the objective strictly improves at every pivot; and the objective strictly improves unless the tableau is *degenerate*.

### A tableau is determined by its basis

The counting argument needs one fact: two canonical tableaus with the same basic variables are the same tableau (up to the order of the rows). The lecture states it as "each canonical tableau is uniquely determined" by its basic variables.

> **Lemma 3.4 (the basis determines the tableau)**
>
> Let two tableaus in canonical form be obtained from the same starting tableau by pivots. If they have the same set of basic variables, then after reordering the rows of one of them so that every basic variable sits in the same row in both, the two tableaus are identical, including the z-row.

**Proof.** Reorder the rows as described, so that row $i$ has the same basic variable in both tableaus. Take row $i$ of both tableaus. Both are equations satisfied by every solution of the original system (pivots do not change the solution set). Subtract one from the other. The basic variables cancel, since each has coefficient 1 in its own row and 0 elsewhere in both tableaus. What is left is an equation $\sum_{j \in N} d_j x_j = d_0$ in the nonbasic variables only, and it holds for every solution of the system. Now choose the nonbasic variables freely, say $x_k = t$ for one $k \in N$ and the others 0, and compute the basic variables from the first tableau; this gives a solution of the system (nonnegativity plays no role here). Substituting into the difference equation gives $d_k t = d_0$ for every real $t$, so $d_k = 0$ and $d_0 = 0$. Hence the two rows are equal. The same argument applies to the z-rows, which both have coefficient $-1$ on $z$. $\blacksquare$

### Strict improvement and finiteness

> **Lemma 3.5 (strict improvement, Lecture 5)**
>
> If every constraint-row RHS of a canonical tableau is positive, and the simplex method makes a pivot, then the objective value strictly increases.

**Proof.** In the ratio test every candidate ratio $\bar b_i/\bar a_{is}$ has $\bar b_i > 0$ and $\bar a_{is} > 0$, so $\Delta_{\max} > 0$. By Theorem 3.3 the new value is $\bar z + \bar c_s\Delta_{\max}$ with $\bar c_s > 0$. $\blacksquare$

> **Theorem 3.6 (finiteness without degeneracy)**
>
> If no tableau reached by the simplex method has a zero RHS in a constraint row, the method stops after at most $\binom{n}{m}$ tableaus, with either an optimal bfs or a proof of unboundedness.

**Proof.** By Lemma 3.5 the objective values of successive tableaus strictly increase, so no two tableaus in the run have the same objective value; in particular no basis is visited twice (a repeated basis would give the same tableau up to the order of the rows by Lemma 3.4, with the same value). There are at most $\binom{n}{m}$ sets of $m$ basic variables, so there can be at most that many tableaus. The loop can only end through one of its two stops. $\blacksquare$

The course tutorial gives the same bound, $n!/((n-m)!\,m!)$. It is a huge number, and it only proves that the method stops, not that it stops quickly.

*Beyond the course.* How many pivots does the simplex method actually take? Klee and Minty (1972) built linear programs, squashed cubes in $n$ dimensions, on which the largest coefficient rule visits all $2^n$ corners. So in the worst case the method is exponentially slow. In practice it is fast; the number of pivots on real problems is typically a small multiple of the number of constraints, which is why Lecture 5 can say that the method solves problems with millions of variables. Explaining this gap between worst case and practice is a research topic of its own.

### Degeneracy

> **Definition (degenerate bfs and degenerate pivot)**
>
> A tableau in canonical form, and its basic feasible solution, are **degenerate** if some constraint row has RHS 0, that is, some *basic* variable equals 0. A simplex pivot with $\Delta_{\max} = 0$ is a **degenerate pivot**.

A degenerate pivot can only happen at a degenerate tableau: $\Delta_{\max} = 0$ needs a candidate row with $\bar b_i = 0$. It changes the basis (the entering variable becomes basic with value 0, the leaving variable becomes nonbasic, also with value 0) but it changes neither the point nor the objective value. Lecture 5 also notes the converse caution: a degenerate tableau does not *force* a degenerate pivot; the objective can still increase if the entering column has a nonpositive entry in every zero-RHS row, as in pivot 3 of Worked example 3.5.

The tutorial on degeneracy adds a geometric remark. In Chapter 2 a degenerate corner was one that lies on more boundary lines than needed to pin it down. The tableau definition is the algebraic counterpart: if two different bases give the same point, some basic variable must be 0, because in at least one of the two bases a variable that is nonbasic in the other is basic, and it is 0 at that point (Exercise 9). The tutorial also points out that the reverse can fail: a bfs with a zero basic variable may have only one basis. The tableau definition is simply easier to check, and that is why the course uses it.

> **Worked example 3.6: a degenerate corner and a degenerate pivot**
>
> Maximize $z = 2x + 3y$ subject to $y \le 4$ (slack $s_1$), $x + 2y \le 8$ (slack $s_2$), $3x + y \le 15$ (slack $s_3$), $x, y \ge 0$.
>
> **Pivot 1.** $y$ enters. Ratios: $4/1 = 4$, $8/2 = 4$, $15/1 = 15$. A tie between rows 1 and 2. Choose row 1, so $s_1$ leaves:
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|
> | $(-z)$ | 2 | 0 | -3 | 0 | 0 | -12 |
> | $y$ | 0 | 1 | 1 | 0 | 0 | 4 |
> | $s_2$ | 1 | 0 | -2 | 1 | 0 | 0 |
> | $s_3$ | 3 | 0 | -1 | 0 | 1 | 11 |
>
> The bfs $(x, y) = (0, 4)$, $z = 12$, is degenerate: $s_2 = 0$ although $s_2$ is basic. Geometrically, $(0, 4)$ lies on three boundary lines, $x = 0$, $y = 4$ and $x + 2y = 8$.
>
> **Pivot 2.** $x$ enters (reduced cost 2). Ratios: row 1 has 0 in the $x$ column (not a candidate), row 2 gives $0/1 = 0$, row 3 gives $11/3$. So $\Delta_{\max} = 0$: a degenerate pivot. $s_2$ leaves.
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | 1 | -2 | 0 | -12 |
> | $y$ | 0 | 1 | 1 | 0 | 0 | 4 |
> | $x$ | 1 | 0 | -2 | 1 | 0 | 0 |
> | $s_3$ | 0 | 0 | 5 | -3 | 1 | 11 |
>
> Same point $(0, 4)$, same $z = 12$, but a different basis and a different z-row. Before, the tableau described the corner as the meeting point of $x = 0$ and $y = 4$ (nonbasic $x$, $s_1$). Now it describes it as the meeting point of $y = 4$ and $x + 2y = 8$ (nonbasic $s_1$, $s_2$). The new z-row reveals a direction of improvement that the old one hid: $s_1$, with reduced cost 1.
>
> **Pivot 3.** $s_1$ enters. Ratios: row 1 gives $4/1 = 4$, row 2 has $-2$ (not a candidate), row 3 gives $11/5$. So $s_3$ leaves with $\Delta_{\max} = \tfrac{11}{5} > 0$:
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | 0 | -7/5 | -1/5 | -71/5 |
> | $y$ | 0 | 1 | 0 | 3/5 | -1/5 | 9/5 |
> | $x$ | 1 | 0 | 0 | -1/5 | 2/5 | 22/5 |
> | $s_1$ | 0 | 0 | 1 | -3/5 | 1/5 | 11/5 |
>
> Optimal: $(x, y) = (\tfrac{22}{5}, \tfrac95)$ with $z = \tfrac{71}{5}$. Check: $\tfrac{22}{5} + \tfrac{18}{5} = 8$ and $\tfrac{66}{5} + \tfrac95 = 15$, both tight; $y = \tfrac95 \le 4$ with slack $s_1 = \tfrac{11}{5}$; $z = \tfrac{44}{5} + \tfrac{27}{5} = \tfrac{71}{5}$.

<!-- visual:f3-3 -->

The figure shows why a degenerate pivot is a step of length zero. At the corner $(0, 4)$ three boundary lines meet, while two would suffice to pin the corner down. A basis picks two of the lines through the corner (the two whose slacks, or variables, are nonbasic). The degenerate pivot swaps one line of the pair for the third line, without moving. Only then does the edge along $x + 2y = 8$ become visible to the z-row, and the third pivot walks along it.

The tutorial makes a further point with a tableau of this kind: after a degenerate pivot the new tableau may satisfy the optimality test, which shows that the *previous* bfs was already optimal although its z-row had a positive entry. Positive reduced costs at a degenerate bfs do not prove that the bfs is not optimal.

## 3.8 Cycling and Bland's rule

### When degenerate pivots go round in circles

Degenerate pivots do not move the point and do not raise the objective. If the method makes a long run of them, nothing in Theorem 3.6's argument prevents the run from returning to a basis it has already visited. Because the method is deterministic, it would then repeat the same sequence forever.

> **Definition (cycling)**
>
> The simplex method **cycles** if, starting from some basis, a sequence of pivots returns to the same basis. A cycle consists of degenerate pivots only: the objective never decreases along it and returns to its starting value, and every pivot increases it by $\bar c_s\Delta_{\max}$ with $\bar c_s > 0$, so each $\Delta_{\max}$ must be 0.

Cycling is not a theoretical fiction. Lecture 5 and the course tutorial show the following tableau, with variables $x_1, \ldots, x_7 \ge 0$ and basic variables $x_5, x_6, x_7$:

| Basic | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ | RHS |
|---|---|---|---|---|---|---|---|---|
| $(-z)$ | 3/4 | -20 | 1/2 | -6 | 0 | 0 | 0 | -3 |
| $x_5$ | 1/4 | -8 | -1 | 9 | 1 | 0 | 0 | 0 |
| $x_6$ | 1/2 | -12 | -1/2 | 3 | 0 | 1 | 0 | 0 |
| $x_7$ | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

The z-row RHS $-3$ means the objective is $z = 3 + \tfrac34 x_1 - 20x_2 + \tfrac12 x_3 - 6x_4$ (a constant 3 has been added to it). The course slides call this the Klee and Minty example; in the wider literature the same tableau is usually credited to E. M. L. Beale (1955), and the 1972 paper of Klee and Minty is known for the exponential example mentioned in Section 3.7. The tableau is degenerate twice over: $x_5 = x_6 = 0$.

Run the largest coefficient rule on it, breaking ties in the ratio test in favor of the smallest subscript (here this is also the top-most row, the choice the tutorial makes). Every pivot is degenerate, and the bases are

| After pivot | Entering | Leaving | Basis | $z$ |
|---|---|---|---|---|
| 0 | | | $x_5, x_6, x_7$ | 3 |
| 1 | $x_1$ | $x_5$ | $x_1, x_6, x_7$ | 3 |
| 2 | $x_2$ | $x_6$ | $x_1, x_2, x_7$ | 3 |
| 3 | $x_3$ | $x_1$ | $x_3, x_2, x_7$ | 3 |
| 4 | $x_4$ | $x_2$ | $x_3, x_4, x_7$ | 3 |
| 5 | $x_5$ | $x_3$ | $x_5, x_4, x_7$ | 3 |
| 6 | $x_6$ | $x_4$ | $x_5, x_6, x_7$ | 3 |

After six pivots the method is back at the starting tableau, identical entry for entry (Lemma 3.4 guarantees it once the basis repeats). The point never moved: $x_7 = 1$ and every other variable 0 throughout. It will go round this loop forever. (The tutorial closes the loop with a joke: "The first shall be last and the last shall be first.")

Look at the first pivot to see the mechanism. The reduced costs are $\tfrac34, -20, \tfrac12, -6$, so $x_1$ enters. Its column is $(\tfrac14, \tfrac12, 0)$. Rows 1 and 2 are candidates with ratios $0/\tfrac14 = 0$ and $0/\tfrac12 = 0$: a tie at zero. Choosing $x_5$ to leave and pivoting on the $\tfrac14$ gives

| Basic | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ | RHS |
|---|---|---|---|---|---|---|---|---|
| $(-z)$ | 0 | 4 | 7/2 | -33 | -3 | 0 | 0 | -3 |
| $x_1$ | 1 | -32 | -4 | 36 | 4 | 0 | 0 | 0 |
| $x_6$ | 0 | 4 | 3/2 | -15 | -2 | 1 | 0 | 0 |
| $x_7$ | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |

which matches the tutorial's "after 1 pivot" tableau. Each later pivot looks equally reasonable on its own; the trouble is only visible over the whole loop.

<!-- visual:i3-2 -->

The interactive steps through this example. With the largest coefficient rule it shows the basis history filling up, the objective frozen at 3, and the warning "basis repeated: cycle of length 6" when the starting basis returns. Switch to Bland's rule and step again: the first four pivots are the same, but the fifth is different, and the method escapes.

### Bland's rule

> **Definition (Bland's rule, Lecture 5)**
>
> (1) Among the nonbasic variables with positive reduced cost, the entering variable is the one with the smallest index. (2) Among the rows that tie in the minimum ratio test, the leaving variable is the basic variable with the smallest index.

> **Theorem 3.7 (Bland, 1977)**
>
> The simplex method with Bland's rule never cycles. Hence it stops after finitely many pivots, with an optimal bfs or a proof of unboundedness, whether or not degenerate tableaus occur.

The tutorial states part (2) as "the row closest to the top". That coincides with the version above whenever the basic variables happen to be listed in increasing order of subscript, as they are at every tie in the course's example. The proof below uses the smallest-subscript version, which is Bland's original rule; with "top row" one would have to keep the rows sorted by subscript to be safe.

On the example, Bland's rule makes the same first four choices (at each of them the smallest-index positive reduced cost is also the largest). The fifth tableau, after pivot 4, has z-row $(\tfrac12, -16, 0, 0, 1, -1, 0 \mid -3)$:

| Basic | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ | RHS |
|---|---|---|---|---|---|---|---|---|
| $(-z)$ | 1/2 | -16 | 0 | 0 | 1 | -1 | 0 | -3 |
| $x_3$ | -5/2 | 56 | 1 | 0 | 2 | -6 | 0 | 0 |
| $x_4$ | -1/4 | 16/3 | 0 | 1 | 1/3 | -2/3 | 0 | 0 |
| $x_7$ | 5/2 | -56 | 0 | 0 | -2 | 6 | 1 | 1 |

The largest coefficient rule picks $x_5$ (reduced cost 1) and continues the cycle. Bland's rule picks $x_1$, the smallest index with a positive reduced cost. Its column $(-\tfrac52, -\tfrac14, \tfrac52)$ has a single candidate, the $x_7$ row with ratio $1/\tfrac52 = \tfrac25$. This pivot is *not* degenerate: $z$ rises to $3 + \tfrac12\cdot\tfrac25 = \tfrac{16}{5}$. One more pivot ($x_5$ enters, ratio $\tfrac{1/10}{2/15} = \tfrac34$ in the $x_4$ row) gives an optimal tableau with $x_1 = 1$, $x_3 = 1$, $x_5 = \tfrac34$, all other variables 0, and $z = \tfrac{17}{4}$. Check in the original rows: $\tfrac14 - 1 + \tfrac34 = 0$, $\tfrac12 - \tfrac12 + 0 = 0$, $1 + 0 = 1$, and $z = 3 + \tfrac34 + \tfrac12 = \tfrac{17}{4}$.

### Why Bland's rule works

The tutorial lets Bob Bland say that the proof is too complicated to present there. It is not long, though, and it is a beautiful use of the z-row equation. *Beyond the course:* here it is.

**Proof of Theorem 3.7.** Suppose, to get a contradiction, that the method with Bland's rule cycles. Call a variable *fickle* if it enters or leaves the basis somewhere in the cycle. Every pivot of the cycle is degenerate (definition of cycling), so the point never changes; a fickle variable is nonbasic somewhere in the cycle and therefore equals 0 at that point.

Let $x_t$ be the fickle variable with the *largest* index. It leaves the basis at some pivot of the cycle; call the tableau before that pivot $T$, and let $x_s$ be the variable entering there. Then $x_s$ is fickle and $s < t$. Because $x_t$ is basic in $T$ and nonbasic afterwards, it must re-enter later in the cycle; call the tableau at which it enters $T'$.

Write $\bar c_j$ for the z-row entries of $T$ and $\bar c'_j$ for those of $T'$, and $\bar z$ for the common objective value. Consider the following solutions of the equality system, for any real $y$: set $x_s = y$, the other nonbasic variables of $T$ to 0, and each basic variable of $T$ to $x_{B(i)} = \bar b_i - \bar a_{is} y$. By the z-row of $T$, $z = \bar z + \bar c_s y$. But the z-row of $T'$ is also valid for every solution of the system, so $z = \bar z + \sum_j \bar c'_j x_j$ as well. Equate the two expressions:

$$
\bar z + \bar c_s\,y = \bar z + \bar c'_s\,y + \sum_{i} \bar c'_{B(i)}\big(\bar b_i - \bar a_{is}\,y\big).
$$

Both sides are linear in $y$ and agree for all $y$, so the coefficients of $y$ agree:

$$
\bar c_s - \bar c'_s + \sum_{i} \bar c'_{B(i)}\,\bar a_{is} = 0 .
$$

Now look at signs. $\bar c_s > 0$, because $x_s$ enters at $T$. At $T'$ the entering variable is $x_t$, chosen by rule (1) as the smallest index with positive reduced cost; since $s < t$, $\bar c'_s \le 0$. So $\bar c_s - \bar c'_s > 0$, and the sum must be negative: there is a row $r$ of $T$ with $\bar c'_{B(r)}\,\bar a_{rs} < 0$. Let $q = B(r)$.

Since $\bar c'_q \ne 0$, $x_q$ is nonbasic in $T'$ (basic variables have reduced cost 0), while it is basic in $T$. So $x_q$ is fickle, and $q \le t$. In fact $q \ne t$: for $q = t$ we have $\bar c'_t > 0$ ($x_t$ enters at $T'$) and $\bar a_{ts} > 0$ ($x_t$ leaves at $T$, so its row is the pivot row and its pivot entry is positive), giving a positive product. So $q < t$.

Since $q < t$ and $x_t$ was chosen at $T'$ by rule (1), $x_q$ does not have positive reduced cost there: $\bar c'_q \le 0$, hence $\bar c'_q < 0$, and therefore $\bar a_{rs} > 0$. Finally $x_q$ is fickle, so its value at the common point is 0: $\bar b_r = 0$. Row $r$ is then a candidate in the ratio test at $T$ with ratio $0/\bar a_{rs} = 0$, which is the minimum (the pivot was degenerate). So $x_q$ and $x_t$ tied in the ratio test at $T$, and rule (2) would have chosen the smaller index $q$ rather than $t$. This contradicts the choice of $x_t$ as the leaving variable at $T$. So no cycle exists.

With no cycle, no basis repeats (a repeated basis gives the same tableau up to row order by Lemma 3.4; both Bland rules refer to variable indices, not row positions, so the same choices are then repeated forever, which is a cycle). There are finitely many bases, so the method stops. $\blacksquare$

The tutorial's summary is a fair assessment of practice: cycling is possible in principle, and in practice it is rarely if ever observed; software packages use other safeguards (perturbing the right-hand sides is one, which the tutorial mentions). Bland's rule is the simplest rule with a proof. Its price is speed: always taking the smallest index ignores the size of the reduced costs, so it often needs more pivots than the largest coefficient rule.

## 3.9 Alternative optima: a unique optimum, an edge, or a ray

### The problem: is the optimum the only one?

A manager who is handed an optimal production plan will often ask: is this the only plan that achieves the best profit? If there are others, she may prefer one of them for reasons the model does not capture (a simpler schedule, a more balanced workload). Chapter 2 showed the geometry: when the objective's level lines are parallel to an edge of the region, the whole edge can be optimal. The Quiz 3 study guide asks students to read the answer off an optimal tableau: a unique optimum, an edge of optimal solutions, or a ray of optimal solutions.

### The tableau test

In an optimal tableau every reduced cost is $\le 0$, and the objective of any feasible solution is

$$
z = \bar z + \sum_{j \in N} \bar c_j\, x_j .
$$

A feasible solution is optimal exactly when it achieves $z = \bar z$, that is, when $\sum_{j \in N}\bar c_j x_j = 0$. Every term is $\le 0$, so this happens exactly when $x_j = 0$ for every nonbasic $j$ with $\bar c_j < 0$. The nonbasic variables with $\bar c_j = 0$ are free to move without changing $z$.

> **Theorem 3.8 (unique optimum)**
>
> If an optimal tableau has $\bar c_j < 0$ for every nonbasic variable, then its bfs is the unique optimal solution.

**Proof.** Let $x$ be optimal. By the paragraph above, $x_j = 0$ for every nonbasic $j$. The tableau's rows then force each basic variable to equal its RHS (Section 3.3). So $x$ is the bfs. $\blacksquare$

> **Theorem 3.9 (alternative optima, Lecture 5)**
>
> Suppose an optimal tableau has a nonbasic variable $x_s$ with $\bar c_s = 0$. Apply the Δ-method to $x_s$. Every feasible point $x_s = \Delta$, $x_{B(i)} = \bar b_i - \bar a_{is}\Delta$ (other nonbasic variables 0) is optimal. (a) If some $\bar a_{is} > 0$ and $\Delta_{\max} > 0$, these points form an **edge of optimal solutions**, from the bfs to the bfs obtained by pivoting $x_s$ into the basis, which is a different optimal bfs. (b) If every $\bar a_{is} \le 0$, they form a **ray of optimal solutions** ($\Delta \ge 0$ unlimited). (c) If $\Delta_{\max} = 0$ (possible only when the tableau is degenerate), the pivot gives another optimal basis for the same point, and the test is inconclusive.

**Proof.** Along the Δ-path the objective is $\bar z + \bar c_s\Delta = \bar z$, and the points are feasible for $0 \le \Delta \le \Delta_{\max}$ (or for all $\Delta \ge 0$ in case (b)) by the argument of Section 3.5. So all are optimal. In case (a), Theorem 3.3 says the pivot produces a canonical tableau whose bfs is the endpoint $\Delta = \Delta_{\max}$, which differs from the old bfs because $x_s$ has value $\Delta_{\max} > 0$ there. Its z-row is the old z-row minus $\bar c_s = 0$ times the pivot row, so it is unchanged and still optimal. Cases (b) and (c) are read off directly. $\blacksquare$

Lecture 5's own wording is careful: if an optimal tableau has a zero reduced cost for a nonbasic variable, "there may be" alternative optima, and non-degeneracy guarantees that the step $\Delta$ can be positive. Exercise 18 shows a degenerate optimal tableau with a zero reduced cost whose optimum is nevertheless unique.

> **Worked example 3.7: an edge of optimal solutions**
>
> Change the objective of (P) to $z = x + 2y$, which is parallel to constraint (1), $x + 2y \le 10$. The largest coefficient rule makes the same first two pivots as in Worked example 3.4 ($y$ enters and $s_4$ leaves, then $x$ enters and $s_1$ leaves), and the tableau becomes
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | $s_4$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | -1 | 0 | 0 | 0 | -10 |
> | $x$ | 1 | 0 | 1 | 0 | 0 | -2 | 2 |
> | $s_2$ | 0 | 0 | -3 | 1 | 0 | 5 | 5 |
> | $s_3$ | 0 | 0 | -1 | 0 | 1 | 1 | 2 |
> | $y$ | 0 | 1 | 0 | 0 | 0 | 1 | 4 |
>
> It is optimal ($z = 10$ at $(2, 4)$), but the nonbasic $s_4$ has reduced cost 0. Its column is $(-2, 5, 1, 1)$. With $s_4 = \Delta$: $x = 2 + 2\Delta$, $s_2 = 5 - 5\Delta$, $s_3 = 2 - \Delta$, $y = 4 - \Delta$. The ratio test gives $\Delta_{\max} = \min(5/5, 2/1, 4/1) = 1$. So the points $(x, y) = (2 + 2\Delta, 4 - \Delta)$ with $0 \le \Delta \le 1$ form an edge of optimal solutions, from $(2, 4)$ to $(4, 3)$. On it $z = (2 + 2\Delta) + 2(4 - \Delta) = 10$ for every $\Delta$. Pivoting $s_4$ in ($s_2$ leaves) gives the second optimal tableau, with $x = 4$, $s_4 = 1$, $s_3 = 1$, $y = 3$ and the same z-row; in it $s_2$ has reduced cost 0, and pivoting $s_2$ back in returns to the first. These are the only two optimal corners, because $s_1$, the only other nonbasic variable, has a negative reduced cost in both tableaus and must therefore be 0 at every optimal solution. Written as the recitation does, the optimal set is all convex combinations $\lambda(2, 4) + (1 - \lambda)(4, 3)$ with $0 \le \lambda \le 1$ ($\lambda = 1 - \Delta$).

> **Worked example 3.8: a ray of optimal solutions**
>
> Maximize $z = -x + y$ subject to $-x + y \le 2$ (slack $s_1$), $x - 2y \le 2$ (slack $s_2$), $x, y \ge 0$. One pivot ($y$ enters, the only candidate row is row 1, $s_1$ leaves) gives
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | RHS |
> |---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | -1 | 0 | -2 |
> | $y$ | -1 | 1 | 1 | 0 | 2 |
> | $s_2$ | -1 | 0 | 2 | 1 | 6 |
>
> Optimal, $z = 2$ at $(0, 2)$. The nonbasic $x$ has reduced cost 0 and column $(-1, -1)$, with no positive entry. By Theorem 3.9(b), $x = \Delta$, $y = 2 + \Delta$, $s_2 = 6 + \Delta$ ($\Delta \ge 0$) is a ray of optimal solutions. Check: $-\Delta + (2 + \Delta) = 2$ for all $\Delta$, and $\Delta - 2(2 + \Delta) = -4 - \Delta \le 2$. The program is not unbounded (its optimal value is 2), but its feasible region and its set of optimal solutions are.

<!-- visual:f3-4 -->

The figure puts the two examples side by side. On the left, the level line $x + 2y = 10$ of the objective lies along a whole edge of the polygon of (P), and both endpoints of the edge are optimal corners. On the right, the level line $-x + y = 2$ contains an unbounded edge of the region, a ray starting at $(0, 2)$. In both panels the objective cannot be pushed beyond the drawn level line; what differs is the shape of the optimal set.

### Degeneracy and alternative optima are different

The course tutorial ends by contrasting the two conditions, because students easily mix them up. Both are signalled by a zero in the tableau, but in different places:

| | Degeneracy | Alternative optima |
|---|---|---|
| Where the zero is | the RHS of a constraint row | the z-row entry of a nonbasic variable, in an optimal tableau |
| What it means | a basic variable equals 0 | increasing that nonbasic variable leaves $z$ unchanged |
| Effect on a pivot | the next pivot may move zero distance | a pivot may reach a different optimal corner |
| Geometry | a corner on more boundary lines than needed | the objective's level set contains an edge or ray of the region |

A tableau can have both: then the zero reduced cost may lead only to a degenerate pivot (case (c) of Theorem 3.9).

## 3.10 Phase I: finding a first basic feasible solution

### The problem: where do we start?

Everything so far assumed a tableau in canonical form. Lecture 4 admits that condition (4) of canonical form, a unit column for every row, is "tricky", and asks students to accept for the time being that we start in canonical form. When all constraints are "$\le$" with nonnegative right-hand sides, it is easy: the slack variables provide the unit columns and the origin is the starting bfs (Lecture 5's "Fact 2"). But many programs have "$\ge$" or "$=$" constraints, and then no obvious corner exists. In the example below the origin violates two constraints.

Lecture 5's idea is to build a new problem $P^\ast$, the **Phase I problem**, with two properties: it is easy to find a bfs for $P^\ast$, and an optimal solution of $P^\ast$ gives a feasible solution of the original problem $P$ (if there is one). Then the simplex method solves $P^\ast$ first (Phase I) and $P$ afterwards (Phase II).

### Building the Phase I problem

1. Put $P$ in standard form ($Ax = b$, $x \ge 0$) with slack and surplus variables, and multiply every row with a negative right-hand side by $-1$, so that $b \ge 0$.
2. Every row that already contains a variable usable as its unit column (typically the slack of an original "$\le$" row with $b_i \ge 0$) keeps it as its basic variable.
3. In every other row $i$ add an **artificial variable** $a_i \ge 0$ with coefficient $+1$. (Lecture 5 calls them $y_i$; Recitation 3 calls them $s_i$.)
4. The Phase I objective is to minimize the sum of the artificial variables. In maximization form: maximize $w = -\sum_i a_i$.
5. Make the w-row canonical: the artificials are basic, so their w-row entries must be 0. Add each artificial's row to the w-row (Lecture 5: "add constraints 1 and 2 to the objective in order to get into canonical form").

The Phase I problem has an obvious bfs: every original and surplus variable at 0, and each artificial and each kept slack equal to the right-hand side of its row. It is feasible for $P^\ast$ because step 1 made every right-hand side nonnegative.

> **Theorem 3.10 (Phase I, Lecture 5)**
>
> The original problem $P$ has a feasible solution if and only if the optimal value of the Phase I problem is 0.

**Proof.** Every feasible solution of $P^\ast$ has $w = -\sum a_i \le 0$, so the optimal value is at most 0. If $P$ has a feasible solution $x$, then $x$ together with $a = 0$ is feasible for $P^\ast$ (the artificial terms vanish, so the rows of $P^\ast$ reduce to those of $P$) and has $w = 0$; so the optimal value is 0. Conversely, if the optimal value is 0, an optimal solution has $\sum a_i = 0$ with every $a_i \ge 0$, hence $a = 0$, and then its $x$-part satisfies the rows of $P$ and $x \ge 0$: it is feasible for $P$. $\blacksquare$

Phase I can never be unbounded ($w \le 0$), and it starts from a bfs; so the simplex method with Bland's rule (Theorem 3.7) always ends Phase I at an optimal tableau.

> **Worked example 3.9: Phase I and Phase II**
>
> Maximize $z = 2x_1 + x_2$ subject to $x_1 + 2x_2 \ge 4$, $3x_1 + x_2 \ge 6$, $x_1 + x_2 \le 6$, $x_1, x_2 \ge 0$.
>
> **Setting up.** Surplus variables $s_1, s_2$ for the two "$\ge$" rows and a slack $s_3$ for the "$\le$" row give $x_1 + 2x_2 - s_1 = 4$, $3x_1 + x_2 - s_2 = 6$, $x_1 + x_2 + s_3 = 6$. Row 3 has its unit column ($s_3$). Rows 1 and 2 do not: $s_1$ and $s_2$ have coefficient $-1$, and making them basic would mean $s_1 = -4$. So add artificials $a_1, a_2$ to rows 1 and 2, and maximize $w = -a_1 - a_2$. The raw w-row is $(0, 0, 0, 0, 0, -1, -1 \mid 0)$; adding rows 1 and 2 to it gives the canonical Phase I tableau
>
> | Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | $a_1$ | $a_2$ | RHS |
> |---|---|---|---|---|---|---|---|---|
> | $(-w)$ | 4 | 3 | -1 | -1 | 0 | 0 | 0 | 10 |
> | $a_1$ | 1 | 2 | -1 | 0 | 0 | 1 | 0 | 4 |
> | $a_2$ | 3 | 1 | 0 | -1 | 0 | 0 | 1 | 6 |
> | $s_3$ | 1 | 1 | 0 | 0 | 1 | 0 | 0 | 6 |
>
> The w-row RHS is 10, so $w = -10 = -(4 + 6)$: the total infeasibility of the starting point $x = 0$.
>
> **Phase I, pivot 1.** $x_1$ enters (4). Ratios $4/1$, $6/3 = 2$, $6/1$: $a_2$ leaves.
>
> | Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | $a_1$ | $a_2$ | RHS |
> |---|---|---|---|---|---|---|---|---|
> | $(-w)$ | 0 | 5/3 | -1 | 1/3 | 0 | 0 | -4/3 | 2 |
> | $a_1$ | 0 | 5/3 | -1 | 1/3 | 0 | 1 | -1/3 | 2 |
> | $x_1$ | 1 | 1/3 | 0 | -1/3 | 0 | 0 | 1/3 | 2 |
> | $s_3$ | 0 | 2/3 | 0 | 1/3 | 1 | 0 | -1/3 | 4 |
>
> Now $(x_1, x_2) = (2, 0)$ with $a_1 = 2$: the second constraint is satisfied but the first is still short by 2, and $w = -2$.
>
> **Phase I, pivot 2.** $x_2$ enters ($\tfrac53$). Ratios $2/\tfrac53 = \tfrac65$, $2/\tfrac13 = 6$, $4/\tfrac23 = 6$: $a_1$ leaves.
>
> | Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | $a_1$ | $a_2$ | RHS |
> |---|---|---|---|---|---|---|---|---|
> | $(-w)$ | 0 | 0 | 0 | 0 | 0 | -1 | -1 | 0 |
> | $x_2$ | 0 | 1 | -3/5 | 1/5 | 0 | 3/5 | -1/5 | 6/5 |
> | $x_1$ | 1 | 0 | 1/5 | -2/5 | 0 | -1/5 | 2/5 | 8/5 |
> | $s_3$ | 0 | 0 | 2/5 | 1/5 | 1 | -2/5 | -1/5 | 16/5 |
>
> Optimal for Phase I with $w = 0$, and both artificials are nonbasic. By Theorem 3.10, $P$ is feasible, and the bfs $(x_1, x_2) = (\tfrac85, \tfrac65)$, $s_3 = \tfrac{16}{5}$, $s_1 = s_2 = 0$ is feasible for $P$. Check: $\tfrac85 + \tfrac{12}{5} = 4$, $\tfrac{24}{5} + \tfrac65 = 6$, $\tfrac85 + \tfrac65 + \tfrac{16}{5} = 6$.
>
> **Starting Phase II.** Delete the artificial columns and the w-row, and put back the original objective row $(2, 1, 0, 0, 0 \mid 0)$. It is not canonical, since the basic variables $x_1$ and $x_2$ have nonzero entries (the lecture: "the basis is almost in canonical form, but the z-row is not yet right"). Price them out: subtract 1 times the $x_2$ row and 2 times the $x_1$ row. The $s_1$ entry becomes $0 - (-\tfrac35) - 2\cdot\tfrac15 = \tfrac15$, the $s_2$ entry $0 - \tfrac15 - 2(-\tfrac25) = \tfrac35$, and the RHS $0 - \tfrac65 - \tfrac{16}{5} = -\tfrac{22}{5}$, so $z = \tfrac{22}{5} = 2\cdot\tfrac85 + \tfrac65$.
>
> | Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | 1/5 | 3/5 | 0 | -22/5 |
> | $x_2$ | 0 | 1 | -3/5 | 1/5 | 0 | 6/5 |
> | $x_1$ | 1 | 0 | 1/5 | -2/5 | 0 | 8/5 |
> | $s_3$ | 0 | 0 | 2/5 | 1/5 | 1 | 16/5 |
>
> **Phase II, pivot 1.** $s_2$ enters ($\tfrac35$). Ratios $\tfrac65/\tfrac15 = 6$ and $\tfrac{16}{5}/\tfrac15 = 16$ (the $x_1$ row has $-\tfrac25$): $x_2$ leaves. The new tableau has z-row $(0, -3, 2, 0, 0 \mid -8)$ and rows $s_2$: $(0, 5, -3, 1, 0 \mid 6)$, $x_1$: $(1, 2, -1, 0, 0 \mid 4)$, $s_3$: $(0, -1, 1, 0, 1 \mid 2)$; the bfs is $(4, 0)$ with $z = 8$.
>
> **Phase II, pivot 2.** $s_1$ enters (2). Only the $s_3$ row has a positive entry: ratio 2, $s_3$ leaves.
>
> | Basic | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $s_3$ | RHS |
> |---|---|---|---|---|---|---|
> | $(-z)$ | 0 | -1 | 0 | 0 | -2 | -12 |
> | $s_2$ | 0 | 2 | 0 | 1 | 3 | 12 |
> | $x_1$ | 1 | 1 | 0 | 0 | 1 | 6 |
> | $s_1$ | 0 | -1 | 1 | 0 | 1 | 2 |
>
> Optimal: $x_1 = 6$, $x_2 = 0$, $z = 12$, with surpluses $s_1 = 2$ and $s_2 = 12$. Check: $6 \ge 4$, $18 \ge 6$, $6 \le 6$.

<!-- visual:f3-5 -->

The figure follows both phases in the $(x_1, x_2)$ plane. The feasible region is the quadrilateral with corners $(\tfrac85, \tfrac65)$, $(4, 0)$, $(6, 0)$ and $(0, 6)$, and the origin lies outside it. Phase I starts at the infeasible origin, moves along the $x_1$-axis to $(2, 0)$ (still infeasible: it satisfies the second constraint but not the first) and then to the corner $(\tfrac85, \tfrac65)$, where both "$\ge$" constraints are tight. Phase I only cares about reaching the region, not about $z$. Phase II then walks inside the region along its boundary, to $(4, 0)$ and $(6, 0)$, increasing $z$ from $\tfrac{22}{5}$ to 8 to 12.

### How Phase I can end

Recitation 3 discusses the possible outcomes carefully. At the end of Phase I the tableau is optimal for $P^\ast$, with value $w^\ast$.

- **$w^\ast < 0$.** By Theorem 3.10, $P$ is infeasible. Stop. (Lecture 5 poses this as a quiz question: if an artificial variable is positive in the optimal solution of $P^\ast$, the problem $P$ has no feasible solution; it is not "unbounded", and dropping the artificial does not give a feasible point.)
- **$w^\ast = 0$ and every artificial is nonbasic.** Delete the artificial columns; the remaining tableau is canonical for $P$. Start Phase II as in Worked example 3.9.
- **$w^\ast = 0$ but an artificial $a_k$ is still basic,** necessarily with value 0. Look at its row. If the row has a nonzero entry in the column of some original (non-artificial) variable $x_j$, pivot on that entry: $x_j$ enters and $a_k$ leaves. This is allowed even if the entry is negative and even if $\bar c_j$ is not positive, because the row's RHS is 0: the pivot divides 0 by the entry and moves nothing (Recitation 3: "the solution will not move"). If instead every original-variable entry of the row is 0, the row says that a combination of the original constraints is identically $0 = 0$: one original equation is redundant. Delete the row.

> **Worked example 3.10: an artificial variable left in the basis**
>
> Consider the equality system $x_1 + x_2 + x_3 = 4$, $x_1 - x_2 + 2x_3 = 2$, $x_1 + 2x_2 + x_3 = 5$ with $x \ge 0$. No row has a unit column, so add $a_1, a_2, a_3$ and maximize $w = -a_1 - a_2 - a_3$. Pricing out gives the w-row $(3, 2, 4, 0, 0, 0 \mid 11)$. Three pivots follow: $x_3$ enters and $a_2$ leaves (ratios 4, 1, 5); $x_2$ enters and $a_3$ leaves (ratios 2 and $\tfrac85$); $x_1$ enters, and the ratio test ties at 3 between the rows of $a_1$ and $x_3$. Breaking the tie in favor of $x_3$ gives
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $a_1$ | $a_2$ | $a_3$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-w)$ | 0 | 0 | -1/3 | 0 | -4/3 | -5/3 | 0 |
> | $a_1$ | 0 | 0 | -1/3 | 1 | -1/3 | -2/3 | 0 |
> | $x_1$ | 1 | 0 | 5/3 | 0 | 2/3 | 1/3 | 3 |
> | $x_2$ | 0 | 1 | -1/3 | 0 | -1/3 | 1/3 | 1 |
>
> Phase I is optimal with $w = 0$, so the system is feasible, but $a_1$ is still basic (at value 0, because of the tie). Its row has the entry $-\tfrac13$ in the $x_3$ column. Pivot on it: divide the row by $-\tfrac13$ to get $(0, 0, 1, -3, 1, 2 \mid 0)$, subtract $\tfrac53$ of it from the $x_1$ row and add $\tfrac13$ of it to the $x_2$ row:
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $a_1$ | $a_2$ | $a_3$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-w)$ | 0 | 0 | 0 | -1 | -1 | -1 | 0 |
> | $x_3$ | 0 | 0 | 1 | -3 | 1 | 2 | 0 |
> | $x_1$ | 1 | 0 | 0 | 5 | -1 | -3 | 3 |
> | $x_2$ | 0 | 1 | 0 | -1 | 0 | 1 | 1 |
>
> The RHS did not change, the basis now consists of original variables only, and the bfs is $(x_1, x_2, x_3) = (3, 1, 0)$, degenerate because $x_3$ is basic at 0. Check: $3 + 1 + 0 = 4$, $3 - 1 + 0 = 2$, $3 + 2 + 0 = 5$. Phase II can start from here.

## 3.11 Slack variables versus artificial variables

Slack, surplus and artificial variables are all "extra" variables with a coefficient $\pm 1$ in one row, and their columns look alike in a tableau. Lecture 9 stops to separate them, because confusing them leads to wrong answers.

A **slack variable** is added to a "$\le$" constraint to make it an equation; a **surplus variable** is subtracted from a "$\ge$" constraint. Both are *part of the original problem*: they are just names for quantities the original constraints already define. The lecture's example: a constraint $D + E \le 32$ on two products becomes $D + E + s_2 = 32$, and $s_2 = 32 - D - E$ is the "unsatisfied demand for e-readers". It is perfectly fine for a slack to be positive in the final answer: $D = 25$, $E = 5$ gives $s_2 = 32 - 30 = 2$ (the slide prints 7 here, an arithmetic slip that does not affect the point). A positive slack only means the constraint is not tight. In Worked example 3.9 the optimal plan has surplus $s_2 = 12$: it exceeds the second requirement by 12 units.

An **artificial variable** is added to a row only to create a starting basis for Phase I. It does *not* belong to the original problem. The lecture stresses that $P^\ast$ and $P$ are different problems: in Worked example 3.9, the point $x = 0$ with $a_1 = 4$, $a_2 = 6$, $s_3 = 6$ is feasible for $P^\ast$ but violates two constraints of $P$. A positive artificial measures a violation; the goal of Phase I is to drive every artificial to 0.

| | Slack or surplus variable | Artificial variable |
|---|---|---|
| Added to | a "$\le$" row (slack, $+s$) or a "$\ge$" row (surplus, $-s$) | a "$=$" row, or a "$\ge$" row after its surplus, when no unit column exists |
| Part of the original problem? | yes, it measures how far a constraint is from tight | no, it exists only in $P^\ast$ |
| May be positive in the final solution? | yes | no: a positive artificial means $P$ is infeasible |
| Fate after Phase I | stays, as an ordinary variable of $P$ | its column is deleted |
| Objective coefficient | 0 in $P$ | $-1$ in the Phase I objective $w$; absent in Phase II |

Two practical remarks. First, artificials are needed only in rows without a usable unit column. A "$\le$" row with $b_i \ge 0$ never needs one. A "$\le$" row with $b_i < 0$ does: multiplying it by $-1$ turns it into a "$\ge$" row, whose surplus has coefficient $-1$. Second, sometimes an *original* variable already provides the unit column. In Recitation 2, a constraint $x_2 + x_3 \ge 4$ in which $x_3$ appears in no other row becomes $x_2 + x_3 - s_3 = 4$, and $x_3$ itself can be basic in that row; no artificial is needed. (If such a variable has a nonzero objective coefficient, its z-row entry is priced out exactly as in Phase II.)

## 3.12 Reading a tableau like an examiner

Problem Set 3 asks students to work backwards: given a tableau with some entries replaced by letters, or with one entry to be changed, decide which values produce a stated property. This is the best test of whether the rules of Sections 3.3 to 3.9 have really been understood, because each property is a precise sign condition on particular entries. Here is the complete dictionary for a tableau in canonical form of a maximization problem:

| Property | Condition on the tableau |
|---|---|
| canonical form | unit column for each row (0 in the z-row) and every constraint RHS $\ge 0$ |
| degenerate bfs | some constraint RHS $= 0$ |
| optimal bfs (sufficient; also necessary if not degenerate) | every reduced cost $\le 0$ |
| unique optimum (sufficient) | every nonbasic reduced cost $< 0$ |
| $x_s$ is a candidate to enter | $\bar c_s > 0$ |
| $x_{B(r)}$ is a candidate to leave when $x_s$ enters | $\bar a_{rs} > 0$ and $\bar b_r/\bar a_{rs}$ is the minimum ratio |
| next pivot is degenerate | the minimum ratio is 0 |
| unbounded (proof available now) | some $\bar c_s > 0$ with $\bar a_{is} \le 0$ for all rows |
| edge of optimal solutions | optimal, some nonbasic $\bar c_s = 0$ whose column has a positive entry, and $\Delta_{\max} > 0$ |
| ray of optimal solutions | optimal, some nonbasic $\bar c_s = 0$ whose column has no positive entry |

> **Worked example 3.11: conditions on unknown entries**
>
> In the tableau below, $A, B, C, D, E, F$ are unknown numbers. All parts refer to its basic solution $x_1 = 4$, $x_3 = F$, $x_5 = 6$.
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | $A$ | 0 | $B$ | 0 | $C$ | -12 |
> | $x_1$ | 1 | $D$ | 0 | -1 | 0 | 2 | 4 |
> | $x_3$ | 0 | -1 | 1 | 3 | 0 | $E$ | $F$ |
> | $x_5$ | 0 | -3 | 0 | -2 | 1 | 1 | 6 |
>
> (a) *Feasible and not degenerate:* $F > 0$. *Feasible and degenerate:* $F = 0$. (For $F < 0$ the tableau is not in canonical form.)
>
> (b) *Optimal (assuming $F > 0$):* $A \le 0$, $B \le 0$, $C \le 0$. The condition is sufficient by Theorem 3.1. It is also necessary here: if one of them were positive, its column has a positive entry with a positive RHS (the $x_4$ and $x_6$ columns always do; the $x_2$ column does if $D > 0$) or no positive entry at all (the $x_2$ column if $D \le 0$), so a pivot with $\Delta_{\max} > 0$ or an unbounded ray would increase $z$ beyond 12.
>
> (c) *Unique optimum (assuming $F > 0$):* $A < 0$, $B < 0$, $C < 0$. If $B = 0$, the $x_4$ column has the positive entry 3 and $\Delta_{\max} = F/3 > 0$: an edge of optimal solutions. If $C = 0$, the $x_6$ column has positive entries 2 and 1, so $\Delta_{\max} > 0$: an edge. If $A = 0$, the $x_2$ column gives an edge when $D > 0$ and a ray when $D \le 0$. So any zero destroys uniqueness.
>
> (d) *A ray of optimal solutions:* $A = 0$ and $D \le 0$, together with $B \le 0$, $C \le 0$ and $F \ge 0$. The only column that can lack a positive entry is that of $x_2$.
>
> (e) *The simplex method can stop now with a proof of unboundedness:* $A > 0$ and $D \le 0$.
>
> (f) *$x_6$ enters and $x_3$ is eligible to leave:* $C > 0$, $E > 0$ and $F/E \le \min(4/2, 6/1) = 2$, that is $F \le 2E$. *The pivot is moreover degenerate:* $F = 0$ (with $E > 0$, $C > 0$).
>
> A numerical sanity check of (f): with $C = 1$, $E = 4$, $F = 6$ the ratios are 2 (row 1), $\tfrac64 = 1.5$ (row 2) and 6 (row 3), so $x_3$ leaves; with $F = 10$ the second ratio is 2.5 and $x_1$ leaves instead, as $10 > 2\cdot 4$ predicts.

## 3.13 Exercises

Exercises 1 to 3 practice the mechanics, 4 to 8 run the whole method, 9 and 18 are proofs, 10 to 12 concern degeneracy, Bland's rule and alternative optima, 13 to 16 are about Phase I, and 17 is a Problem Set 3 style "make it happen" problem. In every tableau, empty structure means 0, all variables are nonnegative, and the problem is a maximization.

1. **(Concept)** In the tableau with columns $x_1, \ldots, x_5$, z-row $(4, 0, -1, a, 0 \mid -2)$, row 1 $(2, 1, 3, -1, 0 \mid 5)$ and row 2 $(-1, b, 2, 4, 1 \mid d)$, the numbers $a, b, d$ are unknown. (a) For which values is the tableau in canonical form, and what are then the basic variables, the bfs and $z$? (b) Is the bfs ever optimal? (c) Take $b = 0$, $a = 6$, $d = 3$. With the largest coefficient rule, which variable enters, which leaves, and what is the new $z$ (use the Δ-method, without pivoting)? (d) Same question with Bland's rule.
2. **(Computation)** Continue Worked example 3.3: from its final tableau, perform the next simplex pivot. Show the ratio test, write the new tableau, and decide whether it is optimal. Give the optimal bfs and $z$.
3. **(Computation)** In the starting tableau of (P) (Section 3.3), pivot on the entry 3 in the $x$ column, row 2. Write every coefficient of the new tableau, check that it is in canonical form, and read off its bfs and $z$. Which corner of the polygon of (P) is it?
4. **(Computation)** Solve by the simplex method, with the largest coefficient rule: maximize $z = 4x_1 + 3x_2$ subject to $x_1 + x_2 \le 5$, $2x_1 + x_2 \le 8$, $x_2 \le 4$, $x_1, x_2 \ge 0$. Then list the corners of the feasible region with their objective values, and check that the method found the best one.
5. **(Computation)** (Adapted from Recitation 2, Problem 3.) Maximize $z = 5x_1 + 4x_2 - 2x_3$ subject to $x_1 + 2x_2 - x_3 \le 8$, $3x_1 - x_2 + 2x_3 \le 6$, $x_1, x_2 \ge 0$, $x_3$ free. (a) Put the problem in canonical form, replacing $x_3 = x_3^{+} - x_3^{-}$. (b) Solve it with the largest coefficient rule. (c) The final tableau has a zero reduced cost with no positive entry in its column. Does the problem have a ray of optimal solutions?
6. **(Computation)** (Adapted from Recitation 2, Problem 4.) Maximize $z = 2x_1 + 3x_2$ subject to $x_1 - 4x_2 \le 8$, $x_1 + x_2 \ge -3$, $x_2 + x_3 \ge 2$, $x_1, x_2, x_3 \ge 0$. (a) Write an initial canonical tableau without artificial variables (hint: one original variable can be basic). (b) Pivot once with the largest coefficient rule. (c) Show that the method then stops with a proof of unboundedness, and give the ray.
7. **(Proof)** Let a canonical tableau have entering variable $x_s$ ($\bar c_s > 0$). (a) Show that if we pivot on an entry $\bar a_{rs} > 0$ whose ratio is *not* minimal, at least one RHS becomes negative. (b) Show that pivoting on a negative entry $\bar a_{rs} < 0$ makes the RHS of row $r$ negative whenever $\bar b_r > 0$. (c) Illustrate (a) on the starting tableau of (P) by pivoting $x$ in on row 1.
8. **(Computation)** (Adapted from Recitation 3, Problem 2.) A tableau has z-row $(0, -2, 0, 3, 0 \mid -5)$ and rows $x_1$: $(1, -3, 0, 1, 0 \mid 0)$, $x_3$: $(0, -4, 1, 2, 0 \mid 6)$, $x_5$: $(0, -1, 0, -1, 1 \mid 3)$, columns $x_1, \ldots, x_5$. (a) Give the bfs and $z$. Is it degenerate? (b) Make one pivot with the largest coefficient rule. What changed, and what did not? (c) Continue until the method stops, and describe the outcome completely.
9. **(Proof)** (a) Prove that if two different bases (sets of basic variables) have the same basic feasible solution, then that solution is degenerate. (b) Prove that every tableau visited in a cycle of the simplex method is degenerate. (c) For the cycling example of Section 3.8 ($m = 3$, $n = 7$), what upper bound on the number of bases does the tutorial's formula give?
10. **(Computation)** A tableau has z-row $(0, 2, 0, 5, 0, 1 \mid -10)$ and rows $x_5$: $(0, 1, 0, 2, 1, -1 \mid 0)$, $x_1$: $(1, 3, 0, 1, 0, 2 \mid 0)$, $x_3$: $(0, -1, 1, 4, 0, 1 \mid 8)$, columns $x_1, \ldots, x_6$. (a) Which variable enters under the largest coefficient rule, and which rows tie in the ratio test? (b) Apply Bland's rule: which variable enters and which leaves? Perform the pivot. (c) In the new tableau, which variable enters and which leaves under Bland's rule? Is that pivot degenerate? Would "the row closest to the top" give the same leaving variable?
11. **(Computation)** (Adapted from Recitation 3, Problem 1.) Maximize $z = 3x_1 + 6x_2 + x_3$ subject to $x_1 + 2x_2 + x_3 \le 8$, $2x_1 + x_2 \le 8$, $x_2 + x_3 \le 3$, $x \ge 0$. (a) Solve with the largest coefficient rule. (b) Is the optimal solution unique? (c) Describe all optimal solutions, both with the Δ-method and as convex combinations of optimal corners.
12. **(Concept)** Three optimal tableaus share the constraint rows $x_1$: $(1, 0, 1, -1 \mid 3)$ and $x_2$: $(0, 1, 2, 1 \mid 2)$ in columns $x_1, \ldots, x_4$, except where stated. Their z-rows are (a) $(0, 0, -1, -2 \mid -7)$; (b) $(0, 0, 0, -2 \mid -7)$; (c) $(0, 0, -1, 0 \mid -7)$ with the $x_2$ row changed to $(0, 1, 2, -3 \mid 2)$. For each, decide whether the optimum is unique, has an edge of optimal solutions, or a ray, and describe the optimal set.
13. **(Computation)** Maximize $z = x_1 + 2x_2 + 3x_3$ subject to $x_1 + x_2 + x_3 = 6$, $2x_1 - x_2 \ge 2$, $x_2 + 2x_3 \le 7$, $x \ge 0$. (a) Set up the Phase I problem and its canonical tableau. (b) Solve Phase I. (c) Start Phase II and solve it. (d) Is the optimum unique?
14. **(Computation)** Use Phase I to show that $x_1 + x_2 \le 2$, $x_1 + 2x_2 \ge 6$, $x_1, x_2 \ge 0$ has no solution. Interpret the optimal Phase I value, and confirm it with a one-line argument.
15. **(Computation)** (Adapted from Recitation 3, Problem 4.) Apply Phase I to $x_1 + x_2 + x_3 = 4$, $x_1 - x_2 + 2x_3 = 2$, $2x_1 + 3x_3 = 6$, $x \ge 0$, with artificials $a_1, a_2, a_3$, the largest coefficient rule and ties broken by smallest subscript (order $x_1, x_2, x_3, a_1, a_2, a_3$). Show that Phase I ends with an artificial in the basis, explain what its row means, and produce a starting basis for Phase II.
16. **(Application)** A workshop makes chairs ($C$) and tables ($T$). Wood: $2C + 5T \le 40$ units. A contract requires at least 6 pieces in total: $C + T \ge 6$. The crew must work exactly 14 hours: $C + 2T = 14$. Profit is \$30 per chair and \$70 per table. (a) Which rows need artificial variables, and why does the wood row not? (b) Solve Phase I. (c) Solve Phase II and give the plan. (d) Interpret the final values of the slack and surplus variables, and the reduced cost of $C$. (e) Explain why the final plan may have a positive surplus but could never have a positive artificial.
17. **(Application)** (Adapted from Problem Set 3, Problem 3.) Consider the optimal tableau with z-row $(0, -1, 0, -3, 0, -2 \mid -10)$ and rows $x_1$: $(1, 2, 0, -1, 0, -1 \mid 3)$, $x_3$: $(0, -1, 1, 2, 0, -4 \mid 5)$, $x_5$: $(0, 3, 0, 1, 1, -2 \mid 2)$, columns $x_1, \ldots, x_6$. For each property, change exactly one entry to achieve it: (a) the bfs is optimal and there is an edge of optimal solutions; (b) the bfs is optimal and there is a ray of optimal solutions; (c) the bfs is not optimal, and with the largest coefficient rule $x_5$ leaves at the next pivot; (d) the bfs is not optimal, and the method stops at once with a proof of unboundedness; (e) the bfs is degenerate. Then assume the RHS 2 of the $x_5$ row has been changed to 0. (f) Change one more entry so that the bfs is not optimal and the next pivot is degenerate. (g) Show that no single change of a z-row entry makes the next pivot non-degenerate.
18. **(Proof)** (a) Prove: in an optimal tableau that is *not* degenerate, the optimum is unique if and only if every nonbasic reduced cost is negative. (b) Show that "not degenerate" cannot be dropped: in the optimal tableau with z-row $(0, 0, 0, -2 \mid -7)$ and rows $x_1$: $(1, 0, 1, -1 \mid 3)$, $x_2$: $(0, 1, 2, 1 \mid 0)$, the nonbasic $x_3$ has reduced cost 0, yet the optimum is unique.

### Solutions

> **Solution 3.1**
>
> (a) Column $x_5$ is $(0, 0, 1)$ (z-row, row 1, row 2), the unit vector of row 2. Row 1 needs a unit column too: column $x_2$ is $(0, 1, b)$, which is $e_1$ exactly when $b = 0$. No other column can serve (each has a nonzero z-row entry or two nonzero row entries, whatever $a$ is). So the tableau is canonical if and only if $b = 0$ and $d \ge 0$; $a$ may be anything. Then $x_2, x_5$ are basic, the bfs is $x_2 = 5$, $x_5 = d$, $x_1 = x_3 = x_4 = 0$, and $z = -(-2) = 2$.
>
> (b) Never. $x_1$ has reduced cost $4 > 0$ and its column $(2, -1)$ has a positive entry in row 1 with RHS $5 > 0$, so pivoting $x_1$ in has $\Delta_{\max} = \tfrac52 > 0$ and raises $z$ by $4\cdot\tfrac52 = 10$, whatever $a$ and $d \ge 0$ are.
>
> (c) Reduced costs 4 ($x_1$) and 6 ($x_4$): $x_4$ enters. Its column is $(-1, 4)$; only row 2 is a candidate, ratio $\tfrac34$. So $x_5$ leaves, and $z$ becomes $2 + 6\cdot\tfrac34 = \tfrac{13}{2}$.
>
> (d) Bland: the smallest index with positive reduced cost is $x_1$. Its column $(2, -1)$: only row 1, ratio $\tfrac52$, so $x_2$ leaves and $z$ becomes $2 + 4\cdot\tfrac52 = 12$. Here the "steeper" variable gives the smaller gain, because it can only move a short distance.

> **Solution 3.2**
>
> In the final tableau of Worked example 3.3 only $x_5$ has a positive reduced cost, $\tfrac52$. Its column is $(\tfrac12, 4, -\tfrac12)$. Ratios: row 1, $6/\tfrac12 = 12$; row 2, $2/4 = \tfrac12$; row 3 has a negative entry. So $x_3$ leaves; the pivot element is the 4. Row 2 divided by 4: $(0, 0, \tfrac14, \tfrac38, 1, -\tfrac18 \mid \tfrac12)$. Subtract $\tfrac52$ of it from the z-row, $\tfrac12$ of it from row 1, and add $\tfrac12$ of it to row 3:
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 0 | -5/8 | -35/16 | 0 | -7/16 | -65/4 |
> | $x_1$ | 1 | 0 | -1/8 | 25/16 | 0 | 5/16 | 23/4 |
> | $x_5$ | 0 | 0 | 1/4 | 3/8 | 1 | -1/8 | 1/2 |
> | $x_2$ | 0 | 1 | 1/8 | -1/16 | 0 | 3/16 | 9/4 |
>
> For example the z-row $x_4$ entry is $-\tfrac54 - \tfrac52\cdot\tfrac38 = -\tfrac{20}{16} - \tfrac{15}{16} = -\tfrac{35}{16}$. All reduced costs are $\le 0$: optimal, with $x_1 = \tfrac{23}{4}$, $x_2 = \tfrac94$, $x_5 = \tfrac12$, $x_3 = x_4 = x_6 = 0$ and $z = \tfrac{65}{4}$. Check with the Δ-method: $z = 15 + \tfrac52\cdot\tfrac12 = \tfrac{65}{4}$, and in the original tableau of Worked example 3.1, $z = 9 + 3\cdot\tfrac94 - 0 + \tfrac12 = 9 + \tfrac{27}{4} + \tfrac24 = \tfrac{65}{4}$.

> **Solution 3.3**
>
> Row 2 divided by 3 is $(1, \tfrac13, 0, \tfrac13, 0, 0 \mid 5)$. Subtract 2 times it from the z-row, 1 times from rows 1 and 3; row 4 has a 0 in the $x$ column and is unchanged:
>
> | Basic | $x$ | $y$ | $s_1$ | $s_2$ | $s_3$ | $s_4$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-z)$ | 0 | 7/3 | 0 | -2/3 | 0 | 0 | -10 |
> | $s_1$ | 0 | 5/3 | 1 | -1/3 | 0 | 0 | 5 |
> | $x$ | 1 | 1/3 | 0 | 1/3 | 0 | 0 | 5 |
> | $s_3$ | 0 | 2/3 | 0 | -1/3 | 1 | 0 | 3 |
> | $s_4$ | 0 | 1 | 0 | 0 | 0 | 1 | 4 |
>
> For instance the z-row $y$ entry is $3 - 2\cdot\tfrac13 = \tfrac73$ and its RHS is $0 - 2\cdot 5 = -10$. The columns of $s_1, x, s_3, s_4$ are $e_1, e_2, e_3, e_4$ with zero z-row entries, and the RHS values $5, 5, 3, 4$ are nonnegative: canonical form. The bfs is $x = 5$, $y = 0$, $z = 10$: the corner $(5, 0)$. (This pivot is exactly the first step of the smallest index rule in Section 3.6, since the ratio $15/3 = 5$ is the minimum.)

> **Solution 3.4**
>
> Start: z-row $(4, 3, 0, 0, 0 \mid 0)$; rows $s_1$: $(1, 1, 1, 0, 0 \mid 5)$, $s_2$: $(2, 1, 0, 1, 0 \mid 8)$, $s_3$: $(0, 1, 0, 0, 1 \mid 4)$.
>
> Pivot 1: $x_1$ enters (4). Ratios $5/1 = 5$ and $8/2 = 4$ ($s_3$ row has 0): $s_2$ leaves. New tableau: z-row $(0, 1, 0, -2, 0 \mid -16)$; $s_1$: $(0, \tfrac12, 1, -\tfrac12, 0 \mid 1)$; $x_1$: $(1, \tfrac12, 0, \tfrac12, 0 \mid 4)$; $s_3$: $(0, 1, 0, 0, 1 \mid 4)$. Point $(4, 0)$, $z = 16$.
>
> Pivot 2: $x_2$ enters (1). Ratios $1/\tfrac12 = 2$, $4/\tfrac12 = 8$, $4/1 = 4$: $s_1$ leaves. New tableau: z-row $(0, 0, -2, -1, 0 \mid -18)$; $x_2$: $(0, 1, 2, -1, 0 \mid 2)$; $x_1$: $(1, 0, -1, 1, 0 \mid 3)$; $s_3$: $(0, 0, -2, 1, 1 \mid 2)$. All reduced costs $\le 0$: optimal at $(x_1, x_2) = (3, 2)$ with $z = 18$, $s_3 = 2$.
>
> Corners: $(0, 0)$ with $z = 0$; $(4, 0)$ with 16; $(3, 2)$, where $x_1 + x_2 = 5$ meets $2x_1 + x_2 = 8$, with 18; $(1, 4)$, where $x_1 + x_2 = 5$ meets $x_2 = 4$, with 16; $(0, 4)$ with 12. The maximum, 18, is at $(3, 2)$, as found.

> **Solution 3.5**
>
> (a) With $x_3 = x_3^{+} - x_3^{-}$ and slacks: $x_1 + 2x_2 - x_3^{+} + x_3^{-} + s_1 = 8$, $3x_1 - x_2 + 2x_3^{+} - 2x_3^{-} + s_2 = 6$, objective $5x_1 + 4x_2 - 2x_3^{+} + 2x_3^{-}$. The slacks give the unit columns; the bfs is $s_1 = 8$, $s_2 = 6$, all else 0. Columns in the order $x_1, x_2, x_3^{+}, x_3^{-}, s_1, s_2$.
>
> (b) Pivot 1: $x_1$ enters (5); ratios $8$, $6/3 = 2$: $s_2$ leaves. New z-row $(0, \tfrac{17}{3}, -\tfrac{16}{3}, \tfrac{16}{3}, 0, -\tfrac53 \mid -10)$; rows $s_1$: $(0, \tfrac73, -\tfrac53, \tfrac53, 1, -\tfrac13 \mid 6)$ and $x_1$: $(1, -\tfrac13, \tfrac23, -\tfrac23, 0, \tfrac13 \mid 2)$.
>
> Pivot 2: $x_2$ enters ($\tfrac{17}{3} > \tfrac{16}{3}$); only row 1 is a candidate, ratio $6/\tfrac73 = \tfrac{18}{7}$: $s_1$ leaves. New z-row $(0, 0, -\tfrac97, \tfrac97, -\tfrac{17}{7}, -\tfrac67 \mid -\tfrac{172}{7})$; rows $x_2$: $(0, 1, -\tfrac57, \tfrac57, \tfrac37, -\tfrac17 \mid \tfrac{18}{7})$, $x_1$: $(1, 0, \tfrac37, -\tfrac37, \tfrac17, \tfrac27 \mid \tfrac{20}{7})$.
>
> Pivot 3: $x_3^{-}$ enters ($\tfrac97$); only the $x_2$ row is a candidate, ratio $\tfrac{18}{7}/\tfrac57 = \tfrac{18}{5}$: $x_2$ leaves. New z-row $(0, -\tfrac95, 0, 0, -\tfrac{16}{5}, -\tfrac35 \mid -\tfrac{146}{5})$; rows $x_3^{-}$: $(0, \tfrac75, -1, 1, \tfrac35, -\tfrac15 \mid \tfrac{18}{5})$, $x_1$: $(1, \tfrac35, 0, 0, \tfrac25, \tfrac15 \mid \tfrac{22}{5})$. Optimal: $x_1 = \tfrac{22}{5}$, $x_2 = 0$, $x_3 = 0 - \tfrac{18}{5} = -\tfrac{18}{5}$, $z = \tfrac{146}{5}$. Check: $\tfrac{22}{5} + \tfrac{18}{5} = 8$, $\tfrac{66}{5} - \tfrac{36}{5} = 6$, $z = 22 + \tfrac{36}{5} = \tfrac{146}{5}$.
>
> (c) $x_3^{+}$ has reduced cost 0 and column $(-1, 0)$, so Theorem 3.9(b) gives the ray $x_3^{+} = \Delta$, $x_3^{-} = \tfrac{18}{5} + \Delta$, $x_1 = \tfrac{22}{5}$. But $x_3 = x_3^{+} - x_3^{-} = -\tfrac{18}{5}$ for every $\Delta$: the "ray" is the same solution of the original problem, written with a growing common part in $x_3^{+}$ and $x_3^{-}$. It is an artefact of the split (the two columns are negatives of each other, Section 2.11). In the original variables the optimum is unique here, because $x_2$ and $s_1, s_2$ have negative reduced costs.

> **Solution 3.6**
>
> (a) $x_1 - 4x_2 + s_1 = 8$. The second constraint has a negative RHS; multiply by $-1$: $-x_1 - x_2 \le 3$, slack $s_2$. The third: $x_2 + x_3 - s_3 = 2$. Here $x_3$ appears in no other row and has objective coefficient 0, so its column is already $e_3$. Initial tableau (columns $x_1, x_2, x_3, s_1, s_2, s_3$): z-row $(2, 3, 0, 0, 0, 0 \mid 0)$; $s_1$: $(1, -4, 0, 1, 0, 0 \mid 8)$; $s_2$: $(-1, -1, 0, 0, 1, 0 \mid 3)$; $x_3$: $(0, 1, 1, 0, 0, -1 \mid 2)$. The bfs is $s_1 = 8$, $s_2 = 3$, $x_3 = 2$, $z = 0$.
>
> (b) $x_2$ enters (3). Its column $(-4, -1, 1)$ has one candidate, the $x_3$ row, ratio 2: $x_3$ leaves. Adding 4 times, 1 times the new row to rows 1, 2 and subtracting 3 times from the z-row gives z-row $(2, 0, -3, 0, 0, 3 \mid -6)$; $s_1$: $(1, 0, 4, 1, 0, -4 \mid 16)$; $s_2$: $(-1, 0, 1, 0, 1, -1 \mid 5)$; $x_2$: $(0, 1, 1, 0, 0, -1 \mid 2)$. The bfs is $x_2 = 2$, $s_1 = 16$, $s_2 = 5$, $z = 6$.
>
> (c) The largest reduced cost is now 3, for $s_3$, whose column $(-4, -1, -1)$ has no positive entry. By Theorem 3.2 the problem is unbounded. The ray: $s_3 = \Delta$, $s_1 = 16 + 4\Delta$, $s_2 = 5 + \Delta$, $x_2 = 2 + \Delta$, $x_1 = x_3 = 0$, with $z = 6 + 3\Delta$. In the original variables: $(x_1, x_2, x_3) = (0, 2 + \Delta, 0)$; check $-8 - 4\Delta \le 8$, $2 + \Delta \ge -3$, $2 + \Delta \ge 2$, and $z = 3(2 + \Delta)$.

> **Solution 3.7**
>
> (a) After a pivot on $\bar a_{rs} > 0$ the RHS of row $i \ne r$ is $\bar b_i - \bar a_{is}\,(\bar b_r/\bar a_{rs})$. If row $r$ is not a minimum-ratio row, some row $i$ with $\bar a_{is} > 0$ has $\bar b_i/\bar a_{is} < \bar b_r/\bar a_{rs}$. Multiply by $\bar a_{is} > 0$: $\bar b_i < \bar a_{is}\,\bar b_r/\bar a_{rs}$, so its new RHS is negative.
>
> (b) The new RHS of row $r$ is $\bar b_r/\bar a_{rs}$, a positive number divided by a negative one.
>
> (c) In (P), $x$ enters and we pivot on the 1 in row 1 (ratio 10, while the minimum is 5). The new rows have RHS $10$ (row 1), $15 - 3\cdot 10 = -15$ (row 2), $8 - 10 = -2$ (row 3), 4 (row 4). The "bfs" would be $(x, y) = (10, 0)$ with $s_2 = -15$ and $s_3 = -2$: the point lies beyond two boundary lines, outside the region.

> **Solution 3.8**
>
> (a) Basic $x_1, x_3, x_5$ with values $0, 6, 3$; $z = 5$. Degenerate, because the basic variable $x_1$ is 0.
>
> (b) Only $x_4$ has a positive reduced cost (3). Its column $(1, 2, -1)$: ratios $0/1 = 0$ and $6/2 = 3$. So $x_1$ leaves with $\Delta_{\max} = 0$, a degenerate pivot. The new tableau: z-row $(-3, 7, 0, 0, 0 \mid -5)$; $x_4$: $(1, -3, 0, 1, 0 \mid 0)$; $x_3$: $(-2, 2, 1, 0, 0 \mid 6)$; $x_5$: $(1, -4, 0, 0, 1 \mid 3)$. The bfs is unchanged ($x_3 = 6$, $x_5 = 3$, all else 0, $z = 5$), but the basis and all coefficients changed, and the z-row now shows $x_2$ with reduced cost 7.
>
> (c) $x_2$ enters (7). Column $(-3, 2, -4)$: one candidate, the $x_3$ row, ratio 3. A non-degenerate pivot: $z = 5 + 7\cdot 3 = 26$. New tableau: z-row $(4, 0, -\tfrac72, 0, 0 \mid -26)$; $x_4$: $(-2, 0, \tfrac32, 1, 0 \mid 9)$; $x_2$: $(-1, 1, \tfrac12, 0, 0 \mid 3)$; $x_5$: $(-3, 0, 2, 0, 1 \mid 15)$. Now $x_1$ has reduced cost 4 and column $(-2, -1, -3)$ with no positive entry: the problem is unbounded, along the ray $x_1 = \Delta$, $x_4 = 9 + 2\Delta$, $x_2 = 3 + \Delta$, $x_5 = 15 + 3\Delta$, $x_3 = 0$, with $z = 26 + 4\Delta$. The degenerate pivot was a necessary detour, not a dead end.

> **Solution 3.9**
>
> (a) Let $\mathcal B_1 \ne \mathcal B_2$ be the two bases (each of size $m$) and $x$ their common bfs. Since the sets are different and have the same size, some index $j$ lies in $\mathcal B_1$ but not in $\mathcal B_2$. As $j$ is nonbasic for $\mathcal B_2$, $x_j = 0$. As $j$ is basic for $\mathcal B_1$, the tableau of $\mathcal B_1$ has a basic variable equal to 0: it is degenerate.
>
> (b) In a cycle the objective returns to its starting value, and each pivot changes it by $\bar c_s\Delta_{\max} \ge 0$; so every pivot has $\bar c_s\Delta_{\max} = 0$, and since $\bar c_s > 0$, $\Delta_{\max} = 0$. A zero minimum ratio $\bar b_r/\bar a_{rs}$ with $\bar a_{rs} > 0$ means $\bar b_r = 0$: every tableau at which a pivot of the cycle starts, that is every tableau of the cycle, is degenerate.
>
> (c) $\binom{7}{3} = \tfrac{7!}{4!\,3!} = 35$.

> **Solution 3.10**
>
> (a) The largest reduced cost is 5, so $x_4$ enters. Its column $(2, 1, 4)$ gives ratios $0/2 = 0$ (row of $x_5$), $0/1 = 0$ (row of $x_1$) and $8/4 = 2$. Rows 1 and 2 tie at 0.
>
> (b) Bland: the positive reduced costs belong to $x_2$ (2), $x_4$ (5) and $x_6$ (1); the smallest index is $x_2$. Its column $(1, 3, -1)$ gives ratios 0 (row of $x_5$) and 0 (row of $x_1$); row 3 is not a candidate. The tie is broken by the smaller subscript, $x_1$, so the pivot element is the 3. Row 2 divided by 3: $(\tfrac13, 1, 0, \tfrac13, 0, \tfrac23 \mid 0)$. New tableau: z-row $(-\tfrac23, 0, 0, \tfrac{13}{3}, 0, -\tfrac13 \mid -10)$; $x_5$: $(-\tfrac13, 0, 0, \tfrac53, 1, -\tfrac53 \mid 0)$; $x_2$: $(\tfrac13, 1, 0, \tfrac13, 0, \tfrac23 \mid 0)$; $x_3$: $(\tfrac13, 0, 1, \tfrac{13}{3}, 0, \tfrac53 \mid 8)$. The pivot was degenerate ($z = 10$ before and after).
>
> (c) Now only $x_4$ has a positive reduced cost, $\tfrac{13}{3}$. Ratios: $0/\tfrac53 = 0$ (row of $x_5$), $0/\tfrac13 = 0$ (row of $x_2$), $8/\tfrac{13}{3} = \tfrac{24}{13}$. Tie at 0 between $x_5$ and $x_2$; Bland's rule takes the smaller subscript, $x_2$. The pivot is degenerate again. "Row closest to the top" would choose $x_5$ instead: the two versions of rule (2) differ here, because the rows are not listed in increasing order of subscript.

> **Solution 3.11**
>
> (a) Start: z-row $(3, 6, 1, 0, 0, 0 \mid 0)$. Pivot 1: $x_2$ enters (6); ratios $8/2 = 4$, $8/1 = 8$, $3/1 = 3$: $s_3$ leaves. Tableau: z-row $(3, 0, -5, 0, 0, -6 \mid -18)$; $s_1$: $(1, 0, -1, 1, 0, -2 \mid 2)$; $s_2$: $(2, 0, -1, 0, 1, -1 \mid 5)$; $x_2$: $(0, 1, 1, 0, 0, 1 \mid 3)$. Pivot 2: $x_1$ enters (3); ratios $2/1 = 2$, $5/2$: $s_1$ leaves. Tableau: z-row $(0, 0, -2, -3, 0, 0 \mid -24)$; $x_1$: $(1, 0, -1, 1, 0, -2 \mid 2)$; $s_2$: $(0, 0, 1, -2, 1, 3 \mid 1)$; $x_2$: $(0, 1, 1, 0, 0, 1 \mid 3)$. Optimal: $(x_1, x_2, x_3) = (2, 3, 0)$, $z = 24$.
>
> (b) Not unique: the nonbasic $s_3$ has reduced cost 0, the tableau is not degenerate, and its column $(-2, 3, 1)$ has positive entries.
>
> (c) With $s_3 = \Delta$: $x_1 = 2 + 2\Delta$, $s_2 = 1 - 3\Delta$, $x_2 = 3 - \Delta$, $x_3 = 0$. The ratio test gives $\Delta_{\max} = \min(1/3, 3/1) = \tfrac13$, at which $s_2$ leaves and we reach the second optimal corner $(\tfrac83, \tfrac83, 0)$, where $z = 8 + 16 = 24$. The other nonbasic variables, $x_3$ and $s_1$, have reduced costs $-2$ and $-3$ in both optimal tableaus (pivoting $s_3$ in with $\bar c = 0$ leaves the z-row unchanged), so they are 0 at every optimum; pivoting $s_2$ back returns to the first corner. So the optimal set is the edge $x = (2 + 2\Delta, 3 - \Delta, 0)$, $0 \le \Delta \le \tfrac13$, or equivalently $\lambda(2, 3, 0) + (1 - \lambda)(\tfrac83, \tfrac83, 0)$, $0 \le \lambda \le 1$. Along it, the first two constraints are tight and $z = 3(x_1 + 2x_2) = 24$.

> **Solution 3.12**
>
> All three bfs's are $x_1 = 3$, $x_2 = 2$, $x_3 = x_4 = 0$, $z = 7$, and none is degenerate.
>
> (a) Both nonbasic reduced costs are negative: unique optimum (Theorem 3.8).
>
> (b) $x_3$ has reduced cost 0 and column $(1, 2)$. With $x_3 = \Delta$: $x_1 = 3 - \Delta$, $x_2 = 2 - 2\Delta$, so $\Delta_{\max} = \min(3, 1) = 1$. Edge of optimal solutions from $(3, 2, 0, 0)$ to $(2, 0, 1, 0)$; $x_4$ must be 0 (negative reduced cost).
>
> (c) $x_4$ has reduced cost 0 and column $(-1, -3)$, no positive entry. Ray of optimal solutions: $x_4 = \Delta$, $x_1 = 3 + \Delta$, $x_2 = 2 + 3\Delta$, $x_3 = 0$, $\Delta \ge 0$, all with $z = 7$.

> **Solution 3.13**
>
> (a) Rows: $x_1 + x_2 + x_3 + a_1 = 6$; $2x_1 - x_2 - s_2 + a_2 = 2$; $x_2 + 2x_3 + s_3 = 7$ (the slack $s_3$ serves row 3). Maximize $w = -a_1 - a_2$. Adding rows 1 and 2 to the w-row gives, in columns $x_1, x_2, x_3, s_2, s_3, a_1, a_2$: $(-w)$ row $(3, 0, 1, -1, 0, 0, 0 \mid 8)$. The starting bfs is $a_1 = 6$, $a_2 = 2$, $s_3 = 7$, $w = -8$.
>
> (b) Pivot 1: $x_1$ enters (3); ratios $6$, $2/2 = 1$: $a_2$ leaves. The w-row becomes $(0, \tfrac32, 1, \tfrac12, 0, 0, -\tfrac32 \mid 5)$, and the rows are $a_1$: $(0, \tfrac32, 1, \tfrac12, 0, 1, -\tfrac12 \mid 5)$, $x_1$: $(1, -\tfrac12, 0, -\tfrac12, 0, 0, \tfrac12 \mid 1)$, $s_3$: $(0, 1, 2, 0, 1, 0, 0 \mid 7)$. Pivot 2: $x_2$ enters ($\tfrac32$); ratios $5/\tfrac32 = \tfrac{10}{3}$ and $7$: $a_1$ leaves. Final Phase I tableau: w-row $(0, 0, 0, 0, 0, -1, -1 \mid 0)$; $x_2$: $(0, 1, \tfrac23, \tfrac13, 0, \tfrac23, -\tfrac13 \mid \tfrac{10}{3})$; $x_1$: $(1, 0, \tfrac13, -\tfrac13, 0, \tfrac13, \tfrac13 \mid \tfrac83)$; $s_3$: $(0, 0, \tfrac43, -\tfrac13, 1, -\tfrac23, \tfrac13 \mid \tfrac{11}{3})$. $w = 0$ with the artificials nonbasic: feasible bfs $x = (\tfrac83, \tfrac{10}{3}, 0)$.
>
> (c) Drop the artificials. Price out $z = x_1 + 2x_2 + 3x_3$: subtract the $x_1$ row and 2 times the $x_2$ row from $(1, 2, 3, 0, 0 \mid 0)$. The $x_3$ entry is $3 - \tfrac13 - \tfrac43 = \tfrac43$, the $s_2$ entry $0 + \tfrac13 - \tfrac23 = -\tfrac13$, the RHS $-\tfrac83 - \tfrac{20}{3} = -\tfrac{28}{3}$. So $x_3$ enters; ratios $\tfrac{10}{3}/\tfrac23 = 5$, $\tfrac83/\tfrac13 = 8$, $\tfrac{11}{3}/\tfrac43 = \tfrac{11}{4}$: $s_3$ leaves. The new tableau: z-row $(0, 0, 0, 0, -1 \mid -13)$; $x_2$: $(0, 1, 0, \tfrac12, -\tfrac12 \mid \tfrac32)$; $x_1$: $(1, 0, 0, -\tfrac14, -\tfrac14 \mid \tfrac74)$; $x_3$: $(0, 0, 1, -\tfrac14, \tfrac34 \mid \tfrac{11}{4})$. Optimal: $x = (\tfrac74, \tfrac32, \tfrac{11}{4})$, $z = \tfrac74 + 3 + \tfrac{33}{4} = 13$.
>
> (d) Not unique: $s_2$ is nonbasic with reduced cost 0, and its column $(\tfrac12, -\tfrac14, -\tfrac14)$ has a positive entry; $\Delta_{\max} = \tfrac32/\tfrac12 = 3$ leads to the optimal corner $x = (\tfrac52, 0, \tfrac72)$, also with $z = 13$. The reason is visible in the data: $x_1 + 2x_2 + 3x_3 = (x_1 + x_2 + x_3) + (x_2 + 2x_3) \le 6 + 7 = 13$, with equality whenever the first and third constraints are tight.

> **Solution 3.14**
>
> Standard form: $x_1 + x_2 + s_1 = 2$ ($s_1$ basic), $x_1 + 2x_2 - s_2 + a_2 = 6$. Maximize $w = -a_2$; adding row 2 to the w-row gives $(1, 2, 0, -1, 0 \mid 6)$ in columns $x_1, x_2, s_1, s_2, a_2$. $x_2$ enters (2); ratios $2/1 = 2$ and $6/2 = 3$: $s_1$ leaves. New tableau: w-row $(-1, 0, -2, -1, 0 \mid 2)$; $x_2$: $(1, 1, 1, 0, 0 \mid 2)$; $a_2$: $(-1, 0, -2, -1, 1 \mid 2)$. All w-row entries are $\le 0$: Phase I is optimal with $w^\ast = -2 < 0$, so by Theorem 3.10 there is no feasible solution. The value says that the best one can do is to fall short of the second constraint by $a_2 = 2$ units ($x_2 = 2$ gives $x_1 + 2x_2 = 4$). Direct argument: $x_1 + 2x_2 \le 2(x_1 + x_2) \le 4 < 6$ for all $x \ge 0$ satisfying the first constraint.

> **Solution 3.15**
>
> Pricing out all three artificials gives the w-row $(4, 0, 6, 0, 0, 0 \mid 12)$. Pivot 1: $x_3$ enters (6); ratios $4/1$, $2/2 = 1$, $6/3 = 2$: $a_2$ leaves. The w-row becomes $(1, 3, 0, 0, -3, 0 \mid 6)$ and the rows $a_1$: $(\tfrac12, \tfrac32, 0, 1, -\tfrac12, 0 \mid 3)$, $x_3$: $(\tfrac12, -\tfrac12, 1, 0, \tfrac12, 0 \mid 1)$, $a_3$: $(\tfrac12, \tfrac32, 0, 0, -\tfrac32, 1 \mid 3)$. Pivot 2: $x_2$ enters (3); ratios $3/\tfrac32 = 2$ for both $a_1$ and $a_3$: a tie, broken in favor of $a_1$. Final tableau:
>
> | Basic | $x_1$ | $x_2$ | $x_3$ | $a_1$ | $a_2$ | $a_3$ | RHS |
> |---|---|---|---|---|---|---|---|
> | $(-w)$ | 0 | 0 | 0 | -2 | -2 | 0 | 0 |
> | $x_2$ | 1/3 | 1 | 0 | 2/3 | -1/3 | 0 | 2 |
> | $x_3$ | 2/3 | 0 | 1 | 1/3 | 1/3 | 0 | 2 |
> | $a_3$ | 0 | 0 | 0 | -1 | -1 | 1 | 0 |
>
> Optimal with $w = 0$, so the system is feasible, but $a_3$ is basic (at 0). Its row has zeros in all original columns; it reads $-a_1 - a_2 + a_3 = 0$. Since the row was produced by row operations, it is a combination of the original rows that cancels every original variable: indeed row 3 of the system equals row 1 plus row 2 ($2x_1 + 3x_3 = 6$ is the sum of the first two equations). The third equation is redundant. Delete the $a_3$ row and the artificial columns. Phase II starts from the basis $\{x_2, x_3\}$ with bfs $x = (0, 2, 2)$. Check: $0 + 2 + 2 = 4$, $0 - 2 + 4 = 2$, $0 + 0 + 6 = 6$.

> **Solution 3.16**
>
> (a) Wood: $2C + 5T + s_1 = 40$, and $s_1$ is a ready-made unit column with nonnegative RHS. Contract: $C + T - s_2 = 6$; the surplus has coefficient $-1$, so an artificial $a_2$ is needed. Labor: $C + 2T = 14$ has no extra variable at all, so it needs an artificial $a_3$.
>
> (b) Maximize $w = -a_2 - a_3$; adding rows 2 and 3 gives the w-row $(2, 3, 0, -1, 0, 0 \mid 20)$ in columns $C, T, s_1, s_2, a_2, a_3$. Pivot 1: $T$ enters (3); ratios $40/5 = 8$, $6/1 = 6$, $14/2 = 7$: $a_2$ leaves. Tableau: w-row $(-1, 0, 0, 2, -3, 0 \mid 2)$; $s_1$: $(-3, 0, 1, 5, -5, 0 \mid 10)$; $T$: $(1, 1, 0, -1, 1, 0 \mid 6)$; $a_3$: $(-1, 0, 0, 2, -2, 1 \mid 2)$. Pivot 2: $s_2$ enters (2); ratios $10/5 = 2$, $2/2 = 1$: $a_3$ leaves. Final: w-row $(0, 0, 0, 0, -1, -1 \mid 0)$; $s_1$: $(-\tfrac12, 0, 1, 0, 0, -\tfrac52 \mid 5)$; $T$: $(\tfrac12, 1, 0, 0, 0, \tfrac12 \mid 7)$; $s_2$: $(-\tfrac12, 0, 0, 1, -1, \tfrac12 \mid 1)$. Phase I succeeded: $C = 0$, $T = 7$.
>
> (c) Price out the objective $(30, 70, 0, 0 \mid 0)$: subtract 70 times the $T$ row, giving $(30 - 35, 0, 0, 0 \mid -490) = (-5, 0, 0, 0 \mid -490)$. All reduced costs are $\le 0$, so the plan $C = 0$, $T = 7$ is optimal with profit \$490.
>
> (d) $s_1 = 5$: five units of wood are left unused ($35$ of $40$). $s_2 = 1$: the plan delivers 7 pieces, one more than the contract minimum. The reduced cost $-5$ of $C$: forcing one chair into the plan lowers profit by \$5, because the fixed 14 hours mean one chair (1 hour) replaces half a table (1 hour), gaining 30 and losing 35.
>
> (e) Slack and surplus variables belong to the original model: $s_2 = 1$ simply says the contract is over-fulfilled, which is allowed. An artificial is not part of the model: a positive $a_3$ would mean that the labor equation is violated, so no actual plan would correspond to it. That is why Phase I must end with every artificial at 0.

> **Solution 3.17**
>
> The given tableau is optimal and not degenerate, with bfs $x_1 = 3$, $x_3 = 5$, $x_5 = 2$, $z = 10$.
>
> (a) Change the z-row entry of $x_4$ from $-3$ to 0. Its column $(-1, 2, 1)$ has positive entries; $\Delta_{\max} = \min(5/2, 2/1) = 2 > 0$, so an edge of optimal solutions leads to another optimal corner. (Changing the $x_2$ entry $-1$ to 0 also works: column $(2, -1, 3)$, $\Delta_{\max} = \tfrac23$.)
>
> (b) Change the z-row entry of $x_6$ from $-2$ to 0. Its column $(-1, -4, -2)$ has no positive entry: ray $x_6 = \Delta$, $x_1 = 3 + \Delta$, $x_3 = 5 + 4\Delta$, $x_5 = 2 + 2\Delta$, all with $z = 10$.
>
> (c) Change the z-row entry of $x_4$ to $+1$. Then $x_4$ is the only entering candidate; ratios $5/2$ ($x_3$ row) and $2/1 = 2$ ($x_5$ row): $x_5$ leaves. (The $x_2$ entry changed to $+1$ also works: ratios $\tfrac32$ and $\tfrac23$.)
>
> (d) Change the z-row entry of $x_6$ to $+1$ (any positive number): the column has no positive entry, so Theorem 3.2 applies immediately.
>
> (e) Change any constraint RHS to 0, for example the RHS 2 of the $x_5$ row.
>
> (f) With the $x_5$ RHS equal to 0, change the z-row entry of $x_4$ (or of $x_2$) to $+1$. The entering column has a positive entry in the $x_5$ row (1, respectively 3), so the minimum ratio is $0$: the pivot is degenerate.
>
> (g) A single z-row change can make only one reduced cost positive. If it is that of $x_2$ or $x_4$, the column has a positive entry in the $x_5$ row, whose RHS is 0, so the minimum ratio is 0 and the pivot is degenerate. If it is that of $x_6$, the column has no positive entry and the method stops with unboundedness, without a pivot. (Making the z-row entry of a basic variable nonzero breaks canonical form.) So a non-degenerate pivot needs at least two changes, for instance a positive reduced cost for $x_4$ together with a negative entry in its $x_5$ row.

> **Solution 3.18**
>
> (a) "If": Theorem 3.8. "Only if": suppose some nonbasic $x_s$ has $\bar c_s = 0$. If its column has a positive entry, every candidate ratio is $\bar b_i/\bar a_{is} > 0$ because no RHS is 0, so $\Delta_{\max} > 0$, and the point at $\Delta = \Delta_{\max}$ is a feasible solution with $z = \bar z$ and $x_s = \Delta_{\max} \ne 0$: a second optimal solution. If its column has no positive entry, the point at $\Delta = 1$ is feasible, optimal, and different from the bfs. Either way the optimum is not unique.
>
> (b) The bfs is $x_1 = 3$, $x_2 = 0$, $x_3 = x_4 = 0$, $z = 7$, degenerate. The test of Theorem 3.9 is inconclusive: with $x_3 = \Delta$, the row of $x_2$ gives $x_2 = -2\Delta$, so $\Delta_{\max} = 0$. Directly: any feasible solution has $z = 7 - 2x_4$, so an optimal one has $x_4 = 0$. Then the second row says $x_2 + 2x_3 = 0$ with $x_2, x_3 \ge 0$, forcing $x_2 = x_3 = 0$, and the first row gives $x_1 = 3$. The optimum is unique although a nonbasic reduced cost is 0.

## 3.14 Summary

The simplex method turns the geometric idea "walk uphill from corner to corner" into arithmetic on a tableau. A tableau in canonical form solves the constraints for one basic variable per row and expresses the objective through the nonbasic variables alone, $z = \bar z + \sum_{j \in N} \bar c_j x_j$. Everything else follows from that one equation. Its signs decide optimality; its positive entries name the candidates to enter; the Δ-method moves along an edge until the first basic variable hits zero, which is the minimum ratio rule; and a column with no positive entry is a certificate of unboundedness. A pivot performs the move by elimination, and the minimum ratio rule keeps the new tableau in canonical form.

The method is finite when every pivot strictly improves $z$, which is guaranteed without degeneracy. Degenerate tableaus allow pivots of length zero; those are sometimes harmless detours and sometimes the start of a cycle, as the course's seven-variable example shows. Bland's rule, smallest index in and smallest index out, rules out cycling. In an optimal tableau, a zero reduced cost signals possible alternative optima, along an edge or a ray; a degenerate tableau can make that signal misleading. Finally, Phase I solves an auxiliary problem with artificial variables, whose optimal value is 0 exactly when the original problem is feasible; unlike slacks and surpluses, artificials are not part of the model and must leave at value zero.

- A canonical tableau: unit column per row (with z-row entry 0), RHS $\ge 0$; bfs = nonbasic variables at 0; $z = -$(z-row RHS).
- Optimal if every reduced cost is $\le 0$ (maximization); enter any variable with $\bar c_s > 0$.
- Leaving variable by the minimum ratio $\bar b_i/\bar a_{is}$ over $\bar a_{is} > 0$; no positive entry means unbounded.
- Pivot: divide the pivot row by the pivot element, clear the column everywhere else, including the z-row.
- Degenerate = some basic variable is 0; degenerate pivots do not move; cycling needs degeneracy; Bland's rule prevents it.
- All nonbasic $\bar c_j < 0$: unique optimum. A zero $\bar c_j$: edge (positive entry, $\Delta_{\max} > 0$) or ray (no positive entry) of optima, unless degeneracy blocks the move.
- Phase I: artificials where no unit column exists, maximize $w = -\sum a_i$, price out; $w^\ast = 0$ if and only if feasible; drive out or delete leftover artificials; then restore and price out the true objective.

## Sources

Course materials, MIT OpenCourseWare, 15.053 Optimization Methods in Management Science, Spring 2013, Prof. James Orlin: [course page](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/).

- Lecture 4, "The simplex method 1" (slides, February 14, 2013): pivoting, tableaus, canonical form, basic variables and bfs, optimality condition, the Δ-method, the minimum ratio rule, unboundedness. Section 3.2's three-equation system and Exercise 1 follow the type of the lecture's questions Q1 to Q3 with new numbers.
- Lecture 5, "The simplex method 2" (slides, February 21, 2013): review, Phase I and Problem $P^\ast$, the Phase I theorem, finiteness, degeneracy, the cycling example, Bland's rule, alternative optima.
- Lecture 9, "Discussion of projects; slack variables vs. artificial variables" (slides, March 7, 2013): Section 3.11.
- Tutorial 7, "Degeneracy in linear programming": degenerate bfs and pivots, two bases for one solution, finiteness without degeneracy, the six-pivot cycle reproduced in Section 3.8, Bland's rule, degeneracy versus alternative optima.
- Problem Set 3: Problems 1 (Phase I), 2 (degeneracy and Bland's rule), 3 and 4 (tableau conditions). Worked example 3.11 is adapted from Problem 4 and Exercise 17 from Problem 3, with new tableaus.
- Recitation 2 problems and solutions, Problems 3 and 4: Exercises 5 and 6 are adapted from them, with new numbers.
- Recitation 3 problems and solutions: Exercise 11 is adapted from Problem 1, Exercise 8 from Problem 2, Worked example 3.9 follows the pattern of Problem 3, and Worked example 3.10 and Exercise 15 are adapted from Problem 4, all with new numbers.
- Quiz 2 and Quiz 3 study guides: the list of skills that Sections 3.3 to 3.12 cover.
- Chapter 2 of this book: the program (P), standard form and basic feasible solutions.

Supplementary references (beyond the course):

- R. G. Bland, "New finite pivoting rules for the simplex method", *Mathematics of Operations Research* 2(2), 1977, 103–107. The proof in Section 3.8 follows the standard argument for Bland's rule.
- E. M. L. Beale, "Cycling in the dual simplex algorithm", *Naval Research Logistics Quarterly* 2(4), 1955, 269–275. Origin of the cycling example.
- V. Klee and G. J. Minty, "How good is the simplex algorithm?", in *Inequalities III*, Academic Press, 1972, 159–175. Exponential worst case of the largest coefficient rule.


