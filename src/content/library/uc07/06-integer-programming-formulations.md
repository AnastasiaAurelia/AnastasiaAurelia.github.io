## 6.1 When fractions are not allowed

A linear program is happy to tell you to build 6.5 houses, hire 2.3 people, or open 0.4 of a warehouse. Sometimes that is harmless: 6.5 tonnes of steel is a perfectly good plan. Often it is nonsense. A library cannot buy 4/7 of an expensive database licence. A factory either pays the cost of setting up a production line or it does not; there is no such thing as paying 3/4 of the setup. A delivery truck either visits a customer or skips it.

These are decisions about *indivisible* things, and they are the reason this chapter exists. In Chapters 1 to 4 every variable could slide continuously along an interval. Here we insist that some or all variables take whole-number values. The result is an **integer program**. Lecture 10 of 15.053 introduces it with a rule of thumb that is worth keeping in your head for the whole chapter: integer programming can model almost any variable or constraint you really want in a linear program but cannot put there, such as "if I do project A then I must do project B", "this quantity is either 0 or at least 10", or "pay the setup cost if the machine is used at all".

The price is steep. Lecture 10 says plainly that integer programs are much harder to solve than linear programs, and that it is hard to predict which ones a solver will finish quickly. We study how they are solved in Chapter 7. This chapter is about the other half of the skill: *writing the model down correctly*. Lecture 11 and Lecture 14 present it as a toolkit of formulation tricks, and the point of the toolkit is that each trick can be proved to say exactly what you meant.

### Definitions

> **Definition: integer program**
>
> An **integer program** (IP) is a linear program together with the extra requirement that some or all variables take integer values. A variable $x_j$ that must be $0$ or $1$ is **binary**; writing $x_j \in \{0, 1\}$ is shorthand for $0 \le x_j \le 1$ and $x_j$ integer. If every variable is required to be integer, the program is a **pure integer program**; if only some are, it is a **mixed integer linear program** (MILP or MIP). If every variable is binary, it is a **0-1 integer program**.

Lecture 10 adds a small but useful remark. A pure integer program whose variables are unbounded can have infinitely many feasible solutions, but if all variables are bounded the number of solutions is finite. A finite number of solutions does not mean an easy problem. The number can be astronomically large: $n$ binary variables give $2^n$ candidate vectors, and $2^{100}$ is about $1.3 \times 10^{30}$.

Throughout, the **LP relaxation** of an integer program means the linear program obtained by dropping every integrality requirement and keeping every other constraint (a binary variable becomes $0 \le x_j \le 1$). It is the single most important tool for reasoning about integer programs, and you will meet it again as the engine of branch and bound.

### Why rounding the LP answer is not a strategy

The lecture's two-variable example is small enough to draw completely. Maximize $3x + 4y$ subject to $5x + 8y \le 24$ with $x, y \ge 0$ and integer.

The LP relaxation is a one-constraint problem. The ratio of objective to constraint coefficient is $3/5$ for $x$ and $4/8 = 1/2$ for $y$, so the best use of the constraint is all $x$: $x = 24/5 = 4.8$, $y = 0$, with objective $72/5 = 14.4$. You cannot build 4.8 of anything, so try the obvious repair.

- Round to the nearest integer: $x = 5$, $y = 0$. But $5 \cdot 5 = 25 > 24$, so this point is infeasible.
- Round down (truncate): $x = 4$, $y = 0$ is feasible with objective $12$.
- The point $(0, 3)$ is also feasible with objective $12$.

The true optimum is $(x, y) = (3, 1)$: it satisfies $5 \cdot 3 + 8 \cdot 1 = 23 \le 24$ and gives $3 \cdot 3 + 4 \cdot 1 = 13$. To see that nothing is better, list every feasible integer point. There are twelve of them: $(0,0), (0,1), (0,2), (0,3), (1,0), (1,1), (1,2), (2,0), (2,1), (3,0), (3,1), (4,0)$. Their objective values are at most $13$, attained only at $(3, 1)$.

<!-- visual:f6-1 -->

In the figure, the dots are the integer points that count. The LP optimum sits at the corner of the shaded triangle and is not a dot; the best dot is a different, "inside" point that no simple rounding of the corner would find. Notice also that the dot nearest to the LP corner, $(4, 0)$, is worse than the best dot $(3, 1)$: being close to the LP optimum does not make a point good.

Two facts about this example generalise.

> **Key idea: the LP relaxation gives a bound, not an answer**
>
> For a maximization problem, every integer-feasible point is also feasible for the LP relaxation, so $z_{IP} \le z_{LP}$. For a minimization problem, $z_{IP} \ge z_{LP}$. If the LP relaxation is infeasible, so is the IP. If the LP optimum happens to have only integer values, it is optimal for the IP too. Otherwise the IP optimum is strictly worse than the LP optimum (as in the example below), and the LP optimum is not necessarily close to any feasible integer point.

In our example $14.4 \ge 13$. The objective coefficients $3$ and $4$ are integers and $x, y$ are integers, so every integer-feasible objective value is an integer, and therefore $z_{IP} \le \lfloor 14.4 \rfloor = 14$. The bound $14$ is closer to the truth than $14.4$ but still not tight: the gap between bound and optimum is $14 - 13 = 1$.

### The same integer points, a better formulation

The lecture then shows a curious fact. Consider a second model:

$$
\max\; 3x + 4y \quad\text{s.t.}\quad x + y \le 4,\;\; 2x + 3y \le 9,\;\; x, y \ge 0 \text{ and integer.}
$$

Check that it has the *same twelve integer points* as the first model: $x + y \le 4$ and $2x + 3y \le 9$ rule out exactly the integer points that $5x + 8y \le 24$ rules out (for instance $(4,1)$: $4 + 1 = 5 > 4$; $(1,3)$: $2 + 9 = 11 > 9$; $(2,2)$: $2 \cdot 2 + 3 \cdot 2 = 10 > 9$). Since the integer solution sets agree, both are correct formulations of the same decision problem. They are not the same linear program, though. The corners of the second region are $(0,0)$, $(4,0)$, $(3,1)$ and $(0,3)$: the intersection of $x + y = 4$ with $2x + 3y = 9$ is $y = 9 - 2 \cdot 4 = 1$, $x = 3$. The LP optimum of the second model is therefore $(3, 1)$ itself, with value $13$. Solving the LP *solves the integer program*.

The second region is exactly the **convex hull** of the twelve integer points: the smallest convex set containing all of them. Whenever a formulation's LP relaxation equals the convex hull of the integer solutions, every linear objective (on a bounded region such as this one) has an optimal vertex that is an integer point, because every vertex of the convex hull is one of the integer points; the LP relaxation alone then suffices. Such a formulation is called *ideal*. Real problems rarely have ideal formulations that are easy to write down. What matters in practice, as Lecture 10 stresses, is that integer-programming solvers are extremely sensitive to the formulation (this is not true for LPs): of two correct formulations, the one whose LP relaxation is closer to the convex hull usually solves much faster. Section 6.5 returns to this with numbers, and Chapter 7 explains the mechanism.

### What "correct formulation" means

Lecture 10 states the standard of correctness for turning a combinatorial problem into an integer program. Call the original problem (with its natural description of feasible solutions) the COP, and the integer program the IP. We want:

1. If $x$ is feasible for the COP, then it is feasible for the IP (extended with whatever extra variables we added).
2. If $x$ is feasible for the IP, then it is feasible for the COP.
3. A feasible solution has the same objective value in both.

Lecture 10 remarks that we often must add extra variables, especially 0-1 variables, to achieve this. Every technique below comes with a short argument for conditions 1 to 3. When you invent your own formulation, make that argument yourself: it is how you find the bug before the solver reports a strange answer.

> **Warning: "feasible for the IP" must mean "meaningful"**
>
> A formulation that lets in extra solutions that the real problem forbids (condition 2 fails) produces answers that look optimal but cannot be carried out. A formulation that cuts off real solutions (condition 1 fails) hides the best answer. Both errors are silent: the solver will happily return a result either way.

## 6.2 Binary variables as yes/no decisions: knapsack and capital budgeting

The simplest and most useful integer variable is the binary variable that records a yes/no decision: "buy this", "open this", "assign this task here". The classic problem is the **knapsack problem**, which Lecture 10 phrases as capital budgeting: there are $n$ items, item $i$ has weight $w_i$ and value $c_i$, and the knapsack holds at most weight $b$. Choose items to maximize total value.

Let $x_i = 1$ if item $i$ is chosen and $x_i = 0$ otherwise. Then total value is $\sum_i c_i x_i$ and total weight is $\sum_i w_i x_i$, which gives

$$
\max \sum_{i=1}^n c_i x_i \quad\text{s.t.}\quad \sum_{i=1}^n w_i x_i \le b,\quad x_i \in \{0, 1\} \text{ for } i = 1, \ldots, n.
$$

Each symbol has a plain reading: $x_i$ switches item $i$ on or off, the objective adds up the value of the items that are switched on, and the single constraint says that the switched-on items must fit. In capital budgeting, "weight" is cost, "value" is net present value, and $b$ is the budget.

> **Worked example 6.1: the library's acquisition budget**
>
> The University Library has six candidate purchases and a budget of 14 units (in thousands of dollars).
>
> | Item | 1 | 2 | 3 | 4 | 5 | 6 |
> |---|---|---|---|---|---|---|
> | Cost | 4 | 6 | 5 | 3 | 7 | 2 |
> | Value | 9 | 13 | 10 | 6 | 15 | 4 |
>
> The model is $\max\; 9x_1 + 13x_2 + 10x_3 + 6x_4 + 15x_5 + 4x_6$ subject to $4x_1 + 6x_2 + 5x_3 + 3x_4 + 7x_5 + 2x_6 \le 14$ and $x_i \in \{0,1\}$.
>
> *The LP relaxation.* Replace $x_i \in \{0,1\}$ by $0 \le x_i \le 1$. Value per unit of cost is $9/4 = 2.25$, $13/6 \approx 2.167$, $10/5 = 2$, $6/3 = 2$, $15/7 \approx 2.143$, $4/2 = 2$. A budget-limited LP buys in decreasing order of this ratio: item 1 (cost 4, running total 4), item 2 (cost 6, running total 10), then item 5 for the remaining 4 units, which is $4/7$ of it. So $x^{LP} = (1, 1, 0, 0, 4/7, 0)$ with value $9 + 13 + 15 \cdot \tfrac47 = 30.571$. Only one variable is fractional.
>
> *The integer optimum.* Choose items 1, 4 and 5: cost $4 + 3 + 7 = 14$, value $9 + 6 + 15 = 30$. Checking all $2^6 = 64$ subsets confirms no feasible subset does better. Since the data are integers, the bound from the relaxation is $\lfloor 30.571 \rfloor = 30$, which equals the optimum here.
>
> *Why rounding fails again.* Rounding $4/7$ up to 1 costs $4 + 6 + 7 = 17 > 14$: infeasible. Rounding it down gives items 1 and 2 only, value $22$, which is far from $30$. A greedy rule that buys in ratio order and skips whatever no longer fits takes items 1 and 2, skips items 5 and 3 (costs 7 and 5 exceed the 4 units left), buys item 4 (cost 3, total 13) and skips item 6 (13 + 2 = 15 exceeds the budget): value $28$. The optimum $30$ needs the "worse ratio" item 4 together with item 5 instead of item 2.

The knapsack problem is the prototype of many practical models, and it is a first illustration of an important phenomenon: with a single constraint, the LP relaxation has at most one fractional variable, yet the IP can still be genuinely hard when $n$ is large.

> **Beyond the course: multiple constraints**
>
> Real budgeting has a constraint for every resource and time period. Problem Set 5 of 15.053 asks for exactly this: projects with a capital limit and a production floor in each of three years. Writing "project $j$ uses $c_{ij}$ of resource $i$" and "resource $i$ is limited to $C_i$" gives $\sum_j c_{ij} x_j \le C_i$ for every $i$, and the model is the same with more rows. See Exercise 3.

## 6.3 Logical conditions among binary variables

Once decisions are binary, the rules relating them become linear inequalities. Lecture 11 gives a two-step method for any condition that involves only two binary variables:

1. Draw the feasible region as restricted to the two variables: which of the four corners $(0,0), (0,1), (1,0), (1,1)$ are allowed.
2. Write a linear inequality or equality whose integer points are exactly the allowed corners.

<!-- visual:f6-2 -->

Take items $i$ and $j$ with $x_i = 1$ meaning "item $i$ is selected".

- *Not both:* "if item $i$ is selected, then item $j$ is not." The forbidden corner is $(1, 1)$. The inequality $x_i + x_j \le 1$ excludes it and keeps $(0,0), (0,1), (1,0)$.
- *Implication:* "if item $i$ is selected, then item $j$ is also selected." The forbidden corner is $(1, 0)$. The inequality $x_i \le x_j$, equivalently $x_i - x_j \le 0$, excludes it: at $(1,0)$ it reads $1 \le 0$.
- *At least one:* "item $i$ or item $j$ or both." The forbidden corner is $(0,0)$. The inequality $x_i + x_j \ge 1$ excludes it.
- *Exactly one:* "item $i$ or item $j$ but not both." Both $(0,0)$ and $(1,1)$ are forbidden. The single equation $x_i + x_j = 1$ does it.
- *Converse:* "if item $i$ is not selected, then item $j$ is not selected" has forbidden corner $(0, 1)$, giving $-x_i + x_j \le 0$, i.e. $x_j \le x_i$. It is the same as "if $j$ then $i$", which is the *converse* of the implication above, not an equivalent restatement of it. (The true contrapositive of "if $i$ then $j$" is "if $j$ is not selected then $i$ is not selected"; it forbids the same corner $(1,0)$ and gives the same inequality $x_i \le x_j$.)

Three or more items work the same way when the rule is a *count*:

| Condition | Constraint |
|---|---|
| At most one of $i, j, k$ | $x_i + x_j + x_k \le 1$ |
| At most two of $i, j, k$ | $x_i + x_j + x_k \le 2$ |
| Exactly one of $i, j, k$ | $x_i + x_j + x_k = 1$ |
| At least one of $i, j, k$ | $x_i + x_j + x_k \ge 1$ |

These are the entries of the reference guide's Table 2. The same pattern gives "at most $k$ of the items in a set $S$" as $\sum_{i \in S} x_i \le k$.

### Excluding one particular combination

The two-variable method hides a general rule that you can derive yourself. Suppose you want to forbid exactly one pattern $a \in \{0,1\}^n$ of the binary variables and nothing else. Let $P$ be the set of indices where $a_i = 1$ and $Q$ the set where $a_i = 0$. Then the constraint

$$
\sum_{i \in P} x_i - \sum_{i \in Q} x_i \le |P| - 1
$$

does the job. To see why, evaluate the left side at $x = a$: the $P$ terms contribute $|P|$ and the $Q$ terms contribute $0$, so the left side is $|P|$, which is greater than $|P| - 1$. The constraint is violated. For any other binary vector, at least one index of $P$ has $x_i = 0$ (losing at least $1$) or at least one index of $Q$ has $x_i = 1$ (subtracting at least $1$), so the left side is at most $|P| - 1$. For example, to forbid "$x_1 = x_2 = 1$ and $x_3 = 0$": $P = \{1, 2\}$, $Q = \{3\}$, constraint $x_1 + x_2 - x_3 \le 1$. This is the pattern behind "if $x_1$ and $x_2$ then $x_3$". Recitation 6 of 15.053 uses the neighboring idea in the exploration-site problem: "evaluating sites $S_2$ and $S_7$ prevents evaluating $S_6$" is the single constraint $x_2 + x_6 + x_7 \le 2$.

> **Worked example 6.2: adding rules to the acquisition problem**
>
> In Worked example 6.1, suppose the Library's vendor will not license items 1 and 5 together, so $x_1 + x_5 \le 1$. The previous optimum (items 1, 4, 5) violates it: $1 + 1 = 2$. Re-solving over the $2^6$ subsets gives optimum $29$, attained by three different selections: items 1, 3, 4, 6 (cost $4 + 5 + 3 + 2 = 14$, value $9 + 10 + 6 + 4 = 29$), items 2, 3, 4 (cost $6 + 5 + 3 = 14$, value $13 + 10 + 6 = 29$) and items 3, 5, 6 (cost $5 + 7 + 2 = 14$, value $10 + 15 + 4 = 29$).
>
> Adding the implication "item 4 can only be bought if item 6 is bought" ($x_4 \le x_6$) removes items 2, 3, 4 (it has $x_4 = 1$ but $x_6 = 0$) and leaves two optimal selections, items 1, 3, 4, 6 and items 3, 5, 6, still worth $29$. A new rule can only keep the optimum equal or make it worse: the feasible set shrank, and the objective went from $30$ to $29$.

### Defining a binary variable as a logical function

Sometimes we want a binary variable $w$ to *record* a statement about other binary variables, for example "$w = 1$ exactly when both $x_1$ and $x_2$ are chosen". Problem Set 5 asks for AND, OR and XOR. Taking $x_1, x_2 \in \{0,1\}$:

- $w = x_1 \text{ AND } x_2$: constraints $w \le x_1$, $w \le x_2$, $w \ge x_1 + x_2 - 1$.
- $y = x_1 \text{ OR } x_2$: constraints $y \ge x_1$, $y \ge x_2$, $y \le x_1 + x_2$.
- $z = x_1 \text{ XOR } x_2$ ("different"): introduce an auxiliary binary $a$ with the AND constraints $a \le x_1$, $a \le x_2$, $a \ge x_1 + x_2 - 1$, and set $z = x_1 + x_2 - 2a$.

Check the AND case on all four corners. At $(0,0)$: $w \le 0$ forces $w = 0$, and $w \ge -1$ allows it. At $(1,0)$: $w \le 0$ forces $0$. At $(0,1)$: same. At $(1,1)$: $w \le 1$ and $w \ge 1$ force $w = 1$. In every case the constraints leave exactly one value of $w$, the correct one. For XOR, $a = x_1 \text{ AND } x_2$, so $z = x_1 + x_2 - 2a$ equals $0 + 0 - 0 = 0$, $1 + 0 - 0 = 1$, $0 + 1 - 0 = 1$, $1 + 1 - 2 = 0$. The OR case is Exercise 5.

### Restricting a variable to a list of values

Suppose $x$ must equal one of $4, 8, 13$. The lecture's reference guide handles it with one binary variable per allowed value:

$$
x = 4 w_1 + 8 w_2 + 13 w_3, \qquad w_1 + w_2 + w_3 = 1, \qquad w_i \in \{0, 1\}.
$$

The equation $w_1 + w_2 + w_3 = 1$ forces exactly one $w_i$ to be $1$, which picks exactly one of the three values. To allow the value $0$ as well, change the equation to $w_1 + w_2 + w_3 \le 1$. Problem Set 5 uses the same idea to force $x_5 = 9$ or $15$ or $20$.

Two more tricks from the guide use integer (not binary) helper variables. To force $x$ to be odd, add an integer variable $w \ge 0$ and the constraint $x - 2w = 1$: $x = 2w + 1$ is odd for every integer $w$. To force $x$ to be even, use $x - 2w = 0$. For $x \equiv a \pmod b$ ("$x$ leaves remainder $a$ when divided by $b$"), use $x - bw = a$ (with $x \ge 0$, so that the allowed values are $a, a+b, a+2b, \ldots$ for $w = 0, 1, 2, \ldots$). Problem Set 5 asks for "divisible by 3 but not by 6", which is $x \equiv 3 \pmod 6$: the constraint $x - 6w = 3$ with $w$ a non-negative integer. Check: $w = 0, 1, 2$ give $x = 3, 9, 15$, each divisible by 3 and each an odd multiple of 3.

## 6.4 Constraints that only sometimes apply: the big-M method

Logical rules among yes/no variables are easy. The hard rules involve ordinary numerical variables: "$x \le 2$ *or* $x \ge 6$", "at least two of these three inequalities must hold", "if this expression is at most 5, then that one must be at least 2". A linear program cannot say "or", because the feasible set of a linear program is convex and the set $\{x \le 2\} \cup \{x \ge 6\}$ has a hole in the middle. The cure is to add a binary variable $w$ that *chooses* which constraint is enforced, and to switch the other off by making it so slack that it cannot bind. Lecture 11 calls this the **big M method**.

### The idea in one example

Let $x$ be a variable with $0 \le x \le 10$ and require "$x \le 2$ or $x \ge 6$". Use a binary $w$ with the intended meaning $w = 1$ means "the first alternative holds" and $w = 0$ means "the second holds":

$$
\begin{aligned}
x &\le 2 + M_1 (1 - w),\\
x &\ge 6 - M_2\, w,\\
w &\in \{0, 1\}.
\end{aligned}
$$

If $w = 1$ the first constraint reads $x \le 2$ and the second reads $x \ge 6 - M_2$. If $w = 0$ the first reads $x \le 2 + M_1$ and the second reads $x \ge 6$. The constants $M_1, M_2$ must be large enough that the "switched-off" constraint says nothing: in the case $w = 1$ we need $x \ge 6 - M_2$ to be true for every $x \ge 0$, so $M_2 \ge 6$; in the case $w = 0$ we need $x \le 2 + M_1$ to be true for every $x \le 10$, so $M_1 \ge 8$. Take $M_1 = 8$ and $M_2 = 6$. The lecture simply writes one symbol $M$ "chosen sufficiently large"; separate values here make it clear what each one has to do.

> **Theorem 6.1 (the either-or model is equivalent to the logical condition)**
>
> Let $0 \le x \le 10$. Then $x \le 2$ or $x \ge 6$ holds if and only if there is $w \in \{0, 1\}$ with $x \le 2 + 8(1 - w)$ and $x \ge 6 - 6w$.

**Proof.** The lecture's template for validating a formulation is to prove the two directions of equivalence.

(IP implies logic.) Suppose $(x, w)$ satisfies the constraints. If $w = 1$, the first constraint says $x \le 2$. If $w = 0$, the second constraint says $x \ge 6$. Either way the logical condition holds.

(Logic implies IP.) Suppose $x \le 2$. Take $w = 1$. The first constraint reads $x \le 2$, which holds. The second reads $x \ge 0$, which holds because $x \ge 0$. Suppose instead $x \ge 6$. Take $w = 0$. The second constraint reads $x \ge 6$, which holds, and the first reads $x \le 10$, which holds because $x \le 10$. ∎

Notice where the bounds $0 \le x \le 10$ entered: only in the second direction, to show that the switched-off constraint is satisfied. Without a bound on $x$, no finite $M$ would work. This is why Lecture 11 assumes a bound $u^\ast$ on the variables and coefficients, and why every big-M formulation you write must come with an explicit bound.

### How large must M be?

The rule is the one used above. For a switched-off "$\le$" constraint $g(x) \le b$, you need $g(x) \le b + M$ to hold for every point that satisfies the other constraints, so

$$
M \ge \max g(x) - b \quad\text{over the feasible region.}
$$

For a switched-off "$\ge$" constraint $g(x) \ge b$, you need $g(x) \ge b - M$, so $M \ge b - \min g(x)$. The reference guide notes that a larger-than-necessary $M$ still gives a *valid* formulation but may slow the solver, because the relaxation becomes weaker; Section 6.5 quantifies that effect. A $M$ that is too small is worse: it is not just slow, it is *wrong*, as the next example shows.

> **Worked example 6.3: an either-or rule with two variables**
>
> Let $x, y$ be integers with $0 \le x \le 8$ and $0 \le y \le 8$. Require that at least one of these holds: (A) $2x + y \le 6$; (B) $x + 2y \ge 12$.
>
> *Choosing M.* Over the box, $2x + y$ ranges up to $2 \cdot 8 + 8 = 24$, so a switched-off (A) needs $M_A \ge 24 - 6 = 18$. The expression $x + 2y$ is at least $0$, so a switched-off (B) needs $M_B \ge 12 - 0 = 12$. With $w = 1$ meaning "A is enforced":
>
> The model is $2x + y \le 6 + 18(1 - w)$, $x + 2y \ge 12 - 12w$, $w \in \{0,1\}$.
>
> *Checking by counting.* The box has $81$ lattice points. Condition (A) alone holds at $16$ of them, (B) alone at $43$, both at exactly one point (that is $(0, 6)$), so the logical condition "A or B" holds at $16 + 43 - 1 = 58$ points. Checking all $81$ points against the big-M model, the model admits exactly the same $58$.
>
> *What goes wrong if M is too small.* With $M_A = 17$ the point $(8, 8)$ is lost: it satisfies (B) ($8 + 16 = 24 \ge 12$) but must be paired with $w = 0$, and then the first constraint reads $24 \le 6 + 17 = 23$, which is false. With $M_B = 11$ the point $(0, 0)$ is lost: it satisfies (A) ($0 \le 6$) and needs $w = 1$, but then $0 \ge 12 - 11 = 1$ fails. Each too-small $M$ cuts off exactly one real solution and the model admits $57$ points. This is condition 1 of Section 6.1 failing silently.

<!-- visual:i6-1 -->

The interactive above lets you move $M_A$ and $M_B$ and watch the lattice points disappear below the thresholds $18$ and $12$, and not reappear above them.

### Indicators: w records whether a constraint is satisfied

Often we want $w$ to be a *reporting* variable: $w = 1$ if a constraint holds and $0$ otherwise. For an integer variable $x$ with $0 \le x \le U$, define $w = 1$ if $x \ge a$ and $w = 0$ otherwise. The reference guide's version is

$$
x \ge a - a(1 - w), \qquad x \le (a - 1) + (U - a + 1)\,w, \qquad w \in \{0, 1\},
$$

that is, $x \ge a w$ and $x \le a - 1 + (U - a + 1) w$. Why these? "If $w = 1$ then $x \ge a$" is the first constraint with $M = a$: at $w = 0$ it reads $x \ge 0$, which is free. "If $w = 0$ then $x \le a - 1$" is the second constraint: at $w = 0$ it reads $x \le a - 1$, and at $w = 1$ it reads $x \le U$, which is free. Now check the definition. If $x \ge a$, then $w = 0$ would force $x \le a - 1$, a contradiction, so $w = 1$. If $x \le a - 1$, then $w = 1$ would force $x \ge a$, a contradiction, so $w = 0$. With $a = 7$ and $U = 100$ the constraints are $x \ge 7w$ and $x \le 6 + 94w$, the form printed in the reference guide (which also writes $M$ in place of $94$ to avoid thinking about the bound).

The integrality of $x$ matters. The step "$x \le a - 1$ or $x \ge a$" uses the fact that no integer lies strictly between $a - 1$ and $a$. For a continuous $x$ this recording of an inequality as an indicator is not possible without an arbitrary tolerance. The same idea works for a linear expression $\sum_i a_i x_i$ that is integer valued: $w = 1$ exactly when $\sum_i a_i x_i \le b$ becomes $\sum_i a_i x_i \le b + M(1 - w)$ and $\sum_i a_i x_i \ge b + 1 - M w$.

### At least k of several constraints

Suppose you want at least two of three constraints to hold. Attach a binary $w_i$ to constraint $i$, enforce constraint $i$ when $w_i = 1$ (relaxing it by $M_i$ when $w_i = 0$), and add $w_1 + w_2 + w_3 \ge 2$. Because $w_i = 0$ only *relaxes* constraint $i$, and the sum constraint forces at least two $w_i$ to be $1$, at least two constraints are truly enforced. Problem Set 5 uses this with integer variables $0 \le x_4, x_5, x_6, x_7 \le 200$ and the three conditions (i) $x_4 \ge 50$, (ii) $x_5 \le 25$, (iii) $x_6 + x_7 \le 100$:

$$
\begin{aligned}
x_4 &\ge 50 - M_1 (1 - w_1), & x_5 &\le 25 + M_2 (1 - w_2), & x_6 + x_7 &\le 100 + M_3 (1 - w_3),\\
w_1 + w_2 + w_3 &\ge 2, & w_i &\in \{0, 1\}.
\end{aligned}
$$

The smallest valid constants follow the rule above. Condition (i) is hardest to relax when $x_4 = 0$, so $M_1 = 50 - 0 = 50$. Condition (ii) is hardest to relax at $x_5 = 200$, so $M_2 = 200 - 25 = 175$. Condition (iii) at $x_6 + x_7 = 400$, so $M_3 = 400 - 100 = 300$. The published solution uses the single value $M = 300$, which is valid for all three because it is the largest of the three requirements (and larger than needed for the first two).

### "Either-or" usually means "at least one"

In everyday speech "either A or B" often means "A or B, not both". Problem Set 5 asks for exactly this reading ("either $2x_4 + x_5 \le 50$ or $4x_4 - x_5 \ge 20$, but not both"). The model with two indicators and $w_8 + w_9 = 1$ guarantees that at least one condition is enforced, but it does not prevent the other one from also holding. To forbid both, you must also enforce the *negation* of the one that is switched off. For integer data the negation of "$g(x) \le b$" is "$g(x) \ge b + 1$". With a single indicator $w$:

- $w = 1$: A holds and B fails.
- $w = 0$: B holds and A fails.

that is, four constraints (A when $w = 1$, not-B when $w = 1$, B when $w = 0$, not-A when $w = 0$), each with its own bound-based $M$. Exercise 7 builds this for two inequalities.

### If-then constraints with integer variables

An implication "if $P$ then $Q$" is the same as "not $P$ or $Q$", so it is an either-or model in disguise. Take integers $x_1, \ldots, x_4$ in $[0, 6]$ and the rule *if $2x_1 + x_2 \le 5$ then $2x_3 - x_4 \ge 2$*. The negation of $2x_1 + x_2 \le 5$ for integers is $2x_1 + x_2 \ge 6$. Introduce $y \in \{0,1\}$:

$$
2x_1 + x_2 \ge 6 - M y, \qquad 2x_3 - x_4 \ge 2 - M (1 - y).
$$

If $y = 0$ the first constraint enforces "not $P$". If $y = 1$ the second enforces $Q$. Switching off the first needs $M \ge 6 - 0 = 6$; switching off the second needs $M \ge 2 - (0 - 6) = 8$, because the smallest value of $2x_3 - x_4$ on the box is $0 - 6 = -6$. Take $M = 8$. All $7^4 = 2401$ integer points of the box satisfy the logical rule exactly when some $y$ satisfies the two constraints. The transformations tutorial adds a warning that deserves repeating: if the variables in $P$ are not integer, one cannot model the implication with integer variables and linear constraints, because the negation of $P$ would be a strict inequality, and a strict inequality has no closed linear form.

## 6.5 Fixed charges and facility location

### The fixed-charge problem

A production line has a linear running cost *after* it is set up, plus a one-off setup cost that is paid if and only if any production happens. In symbols the cost of producing $x \ge 0$ units is

$$
f(x) = \begin{cases} 0 & \text{if } x = 0,\\ s + c\,x & \text{if } x > 0,\end{cases}
$$

with setup cost $s$ and per-unit cost $c$. This function is neither linear nor convex: it jumps at $0$. Lecture 11 motivates it with the "alchemist's problem" and gives the standard model: add a binary $w$, the setup indicator, and the constraint $x \le M w$, where $M$ is an upper bound on how much could ever be produced. The cost is then $s w + c x$. The logic is the indicator idea of Section 6.4: $w = 0$ forces $x = 0$; $w = 1$ lets $x$ be anything up to $M$ and charges $s$.

> **Worked example 6.4: three book formats with setup costs**
>
> The Library press can print pocket (product 1), paperback (2) and hardcover (3) editions. Let $x_j$ be the number of batches of format $j$ (integers). Machine hours and paper limit production:
>
> Machine hours: $3x_1 + 2x_2 + 4x_3 \le 60$. Paper reams: $x_1 + 2x_2 + x_3 \le 30$.
>
> Profit per batch is $12, 13, 15$ before setup. Setup costs, paid once if the format is printed at all, are $40, 30, 50$.
>
> *Bounds for M.* Format 1 can use at most $\min(60/3, 30/1) = 20$ batches; format 2 at most $\min(60/2, 30/2) = 15$; format 3 at most $\min(60/4, 30/1) = 15$. So $M_1 = 20, M_2 = 15, M_3 = 15$.
>
> *The model.* With $w_j \in \{0,1\}$ meaning "format $j$ is set up":
>
> Maximize $12x_1 + 13x_2 + 15x_3 - 40 w_1 - 30 w_2 - 50 w_3$ subject to the two resource constraints and the linking constraints $x_1 \le 20 w_1$, $x_2 \le 15 w_2$, $x_3 \le 15 w_3$.
>
> *The answer.* The optimum is $x = (14, 8, 0)$ with $w = (1, 1, 0)$. Check feasibility: machine hours $3 \cdot 14 + 2 \cdot 8 = 42 + 16 = 58 \le 60$; paper $14 + 2 \cdot 8 = 30 \le 30$. Profit: $12 \cdot 14 + 13 \cdot 8 = 168 + 104 = 272$, setup $40 + 30 = 70$, net $\mathbf{202}$. Checking every integer point, no other plan reaches $202$.

### Why the model is correct: "sensible" solutions

The model allows an odd solution: $x_3 = 0$ together with $w_3 = 1$. Nothing in $x_3 \le 15 w_3$ forbids paying a setup you do not use. The lecture calls a solution $(x, w)$ **sensible** if $x_j = 0$ implies $w_j = 0$ for every $j$. The argument that the model is correct has two steps.

1. If $x$ is a feasible production plan, set $w_j = 1$ when $x_j \ge 1$ and $w_j = 0$ otherwise. Then $x_j \le M_j w_j$ holds ($M_j$ is an upper bound on any feasible $x_j$) and the IP cost equals the true cost.
2. If $(x, w)$ is IP-feasible and sensible, then $x$ is feasible and the IP cost equals the true cost: if $x_j \ge 1$, then $w_j = 1$ is forced and the cost is $s_j + c_j x_j$; if $x_j = 0$, then $w_j = 0$ and the cost is $0$.

A solution that is not sensible pays for a setup it does not use, so for a profit-maximizing (cost-minimizing) problem it is never better than the sensible solution obtained by switching that $w_j$ to $0$. The lecture's remark is exactly this: if $(x, w)$ is not sensible, it cannot be optimal. (Exercise 14 asks you to prove it carefully.) The choice of $M$ only needs to make step 1 true. The lecture illustrates with a bound of 30: "$x_j \le 10 w_j$" would be wrong if production can exceed 10, since it would cut off real plans; "$x_j \le 1000 w_j$" is correct but, as the lecturer says, larger coefficients can make problems harder to solve.

### Why a big M slows things down: the LP relaxation prices the setup

Here is the mechanism that the lecture hints at when it says "more on this in two lectures". In the LP relaxation, $w_j$ is a fraction. Constraint $x_j \le M_j w_j$ becomes $w_j \ge x_j / M_j$, and because the objective *charges* $s_j w_j$, the relaxation will choose the smallest allowed $w_j$, namely $w_j = x_j / M_j$. The setup cost then becomes $s_j x_j / M_j$, a *per-unit* charge. So

> The LP relaxation of a fixed-charge model replaces the setup cost $s_j$ by a charge of $s_j / M_j$ per unit produced.

For Worked example 6.4 with the tight bounds, the effective profits per batch are $12 - 40/20 = 10$, $13 - 30/15 = 11$, $15 - 50/15 \approx 11.67$. The relaxation maximizes these under the two resource constraints (and the bound $x_j \le M_j$, which follows from $w_j \le 1$; it does not bind here). Both resource constraints bind at $x = (15, 7.5, 0)$ (solve $3x_1 + 2x_2 = 60$, $x_1 + 2x_2 = 30$: $2x_1 = 30$), giving $10 \cdot 15 + 11 \cdot 7.5 = 232.5$. That is an upper bound on the integer optimum $202$. The gap is $30.5$.

If instead you lazily write $M = 1000$ for every product, the per-unit charges shrink to $0.04, 0.03, 0.05$ and the relaxation is nearly free of setup costs: its optimum is $x = (0, 10, 10)$ with value $129.7 + 149.5 = 279.2$. The upper bound has grown from $232.5$ to $279.2$ against a true optimum of $202$. A solver that uses the relaxation to decide which parts of the search to abandon will see much weaker information. The table shows the relaxation bound for a common $M$ across products:

| Common M | 20 | 30 | 60 | 100 | 1000 |
|---|---|---|---|---|---|
| LP relaxation bound | 240.0 | 253.3 | 266.7 | 272.0 | 279.2 |

All of these are valid formulations (the integer optimum is $202$ in every case, as long as $M_j$ is at least the true bound) but the relaxations get steadily worse.

<!-- visual:i6-2 -->

> **Key idea: tight M is a modeling responsibility**
>
> A big-M constraint is never "just a technicality". Every $M$ should be the smallest value you can justify from the other constraints, and you should compute it rather than type a large round number. A valid but loose M gives a correct model with a weak LP relaxation.

### Facility location: assignments plus fixed charges

The same fixed-charge mechanism, applied at scale, gives the **facility location problem**: choose which sites to open (a binary decision with a fixed cost) and assign each customer to an open site (an assignment decision with a service cost). The "lockbox" model of the 15.053 practice problem set is this, and Exercise 10 asks you to solve it. Here is a small instance with original numbers.

> **Worked example 6.5: three depots, five customers**
>
> Depots $j = 1, 2, 3$ cost $50, 40, 60$ to open. The cost $c_{ij}$ of serving customer $i$ from depot $j$ is
>
> | Customer | Depot 1 | Depot 2 | Depot 3 |
> |---|---|---|---|
> | 1 | 8 | 14 | 20 |
> | 2 | 10 | 6 | 18 |
> | 3 | 16 | 9 | 7 |
> | 4 | 22 | 12 | 5 |
> | 5 | 13 | 17 | 9 |
>
> Variables: $y_j \in \{0, 1\}$ ($y_j = 1$ if depot $j$ is open) and $x_{ij} \in \{0,1\}$ ($x_{ij} = 1$ if customer $i$ is served by depot $j$). Then
>
> Minimize $\sum_{j=1}^3 f_j y_j + \sum_{i=1}^5 \sum_{j=1}^3 c_{ij} x_{ij}$ subject to $\sum_{j=1}^3 x_{ij} = 1$ for each customer $i$ and $x_{ij} \le y_j$ for each pair $(i, j)$.
>
> The first constraint assigns every customer to exactly one depot; the second says a customer can only use an open depot ("a region cannot send checks to a closed lockbox", in the lockbox story). There are $5 \times 3 = 15$ constraints of the second kind.
>
> *Solving by enumeration.* For each non-empty set of open depots, each customer uses its cheapest open depot. Opening only depot 2 costs $40 + (14 + 6 + 9 + 12 + 17) = 98$. The other combinations: depot 1 alone $119$, depot 3 alone $119$, depots 1+2 $138$, depots 2+3 $141$, depots 1+3 $149$, all three $185$. The minimum is $\mathbf{98}$: open only depot 2.
>
> *Two ways to write the linking constraint.* The practice problem notes there are two natural ways to model "a region cannot use a closed lockbox". The *disaggregated* form is the one above, $x_{ij} \le y_j$, with one constraint per pair. The *aggregated* form uses one constraint per depot: $\sum_{i=1}^5 x_{ij} \le 5\, y_j$, where $5$ is the number of customers (a big-M with $M = 5$). Both are correct for integers. Their LP relaxations differ. The relaxation of the aggregated version has value $87$, with fractional depots $y = (0.2, 0.4, 0.4)$; the disaggregated relaxation has value $98$, equal to the integer optimum. The disaggregated formulation is stronger: it has $15$ rather than $3$ linking constraints, but the extra rows are what cut the relaxation down to the truth.

This is a concrete instance of the lecture's comment that solvers are very sensitive to the formulation. Many more rows are not necessarily a disadvantage.

> **Worked variation: a stepped fee**
>
> The practice problem asks how to charge an extra \$50,000 a year once three or more lockboxes are open. With $y_j \in \{0,1\}$ the open-site indicators, add one binary $w$ and the constraint $y_1 + y_2 + y_3 + y_4 \le 2 + 2w$: with at most two open, $w$ may be $0$; with three or four open, $w$ must be $1$. Add the fee times $w$ to the cost. A cost-minimizing model never sets $w = 1$ unnecessarily. Exercise 10 does this on real numbers.

## 6.6 Covering, packing and partitioning

Many selection problems have the same shape: there is a **ground set** of things to be handled (customers, time slots, districts, items on an auction block) and a menu of subsets, each of which handles some of them at some cost. Lecture 14 introduces the notation: the ground set is $\{1, 2, \ldots, m\}$, there are $n$ subsets $S_1, \ldots, S_n$ of it, subset $S_j$ has cost or value $c_j$, and

$$
a_{ij} = \begin{cases} 1 & \text{if element } i \in S_j,\\ 0 & \text{otherwise,}\end{cases}
\qquad
x_j = \begin{cases} 1 & \text{if } S_j \text{ is selected,}\\ 0 & \text{otherwise.}\end{cases}
$$

The three classic problems differ only in the sign of one inequality.

| Problem | Goal | Constraint for each element $i$ |
|---|---|---|
| **Set covering** | choose subsets of minimum total cost so that every element is in at least one chosen subset | $\sum_j a_{ij} x_j \ge 1$ |
| **Set packing** | choose subsets of maximum total value so that no element is in more than one chosen subset | $\sum_j a_{ij} x_j \le 1$ |
| **Set partitioning** | choose subsets so that every element is in exactly one chosen subset | $\sum_j a_{ij} x_j = 1$ |

All have $x_j \in \{0, 1\}$. Read each constraint as a sentence about element $i$: the sum $\sum_j a_{ij} x_j$ counts how many *chosen* subsets contain $i$. Covering says "at least one", packing "at most one", partitioning "exactly one".

### Districts and neighbors: covering versus packing

Lecture 14 illustrates covering with a chocolate-store problem: place stores in districts of a city so that every district has a store in it or next to it, using as few stores as possible. If $N[j]$ denotes district $j$ together with all its neighbors, placing a store in $j$ "covers" $N[j]$, and we choose a minimum number of the sets $N[j]$ that together cover all districts. The reference guide then points out a subtle trap, which we illustrate on a graph of our own.

> **Worked example 6.6: covering versus packing on a small map**
>
> Seven districts $1, \ldots, 7$ with borders $\{1,2\}, \{2,3\}, \{3,4\}, \{4,5\}, \{5,6\}, \{6,7\}, \{2,5\}, \{1,3\}$. The closed neighbourhoods are $N[1] = \{1,2,3\}$, $N[2] = \{1,2,3,5\}$, $N[3] = \{1,2,3,4\}$, $N[4] = \{3,4,5\}$, $N[5] = \{2,4,5,6\}$, $N[6] = \{5,6,7\}$, $N[7] = \{6,7\}$.
>
> *Covering.* Minimize $\sum_j x_j$ subject to, for each district $i$, $\sum_{j \in N[i]} x_j \ge 1$ (some store in $i$ or next to $i$; $j \in N[i]$ exactly when $i \in N[j]$). No neighbourhood has more than $4$ districts, so one store cannot cover seven; two stores suffice: $N[3] \cup N[6] = \{1,2,3,4\} \cup \{5,6,7\}$ is everything. The minimum is $2$ stores, at districts $3$ and $6$.
>
> *Packing districts that share no border.* Suppose instead we want the largest set of districts no two of which border each other. The right constraint is one per *border*: $x_i + x_j \le 1$ for each border $\{i, j\}$, giving eight constraints. The maximum is $3$, for instance districts $2, 4, 7$ (no two border each other).
>
> *The trap.* This is *not* the set packing problem on the sets $N[1], \ldots, N[7]$. Districts $2$ and $4$ do not border each other, so choosing both is allowed in the independent-set problem. But $N[2] \cap N[4] = \{3, 5\} \ne \emptyset$, so choosing both neighbourhoods violates the set packing rule. The largest packing of closed neighbourhoods has only $2$ sets (for example $N[1]$ and $N[7]$, which are disjoint). The two problems have different answers, $3$ versus $2$, so the model must follow the statement of the problem rather than the label "packing".

The second formulation, one inequality per pair that cannot both be chosen, is the **conflict** form of a packing problem. It reappears in graph coloring and in the diamond-packing problem of Lecture 14 (select diamonds on a Chinese checkerboard so that no two selected diamonds overlap: $x_d + x_{d'} \le 1$ for each overlapping pair).

### Combinatorial auctions

An auctioneer sells items; bidders place bids on *sets* of items, because a bundle can be worth more than its parts (an airline wants a matched set of takeoff and landing slots). The auctioneer picks the highest-value collection of bids that never sells an item twice. That is set packing with bids as the subsets.

> **Worked example 6.7: four items, five bids**
>
> Bids: $B_1 = \{1, 2\}$ worth $9$; $B_2 = \{2, 3\}$ worth $8$; $B_3 = \{1, 3, 4\}$ worth $14$; $B_4 = \{4\}$ worth $5$; $B_5 = \{3\}$ worth $6$. Let $x_k = 1$ if bid $k$ is accepted. The model is
>
> Maximize $9x_1 + 8x_2 + 14x_3 + 5x_4 + 6x_5$ subject to one constraint per item (sum the accepted bids that contain it): item 1: $x_1 + x_3 \le 1$; item 2: $x_1 + x_2 \le 1$; item 3: $x_2 + x_3 + x_5 \le 1$; item 4: $x_3 + x_4 \le 1$; all $x_k \in \{0,1\}$.
>
> The best choice is bids $1, 4, 5$: items $\{1,2\}, \{4\}, \{3\}$ are disjoint and cover everything, for a revenue of $9 + 5 + 6 = 20$. The single big bid $B_3$ is worth $14$ but blocks bids $1$, $2$, $4$ and $5$ from the items it takes. Enumerating the $2^5 = 32$ bid sets confirms that $20$ is the maximum, and the next best, bids $1$ and $5$, is only $15$.

If an item exists in several copies, say $\lambda_i$ copies of item $i$, the right-hand side $1$ in item $i$'s constraint becomes $\lambda_i$: $\sum_{k : i \in S_k} x_k \le \lambda_i$. This is the algebraic formulation asked for in the practice problem. Exercise 13 works it out on numbers.

## 6.7 More models with assignment structure

The lockbox and facility-location models of Section 6.5 have an *assignment* structure: each customer goes to exactly one depot. Lecture 11 shows that this structure, together with a few binary "switch" variables, covers a surprising range of problems. We look at three of them: packing items into bins, coloring a map, and splitting a collection of numbers into two nearly equal halves. We close with a glance at the traveling salesman problem, where the right formulation needs constraints that are too numerous to write down.

### Bin packing

Given items of sizes $s_1, \ldots, s_m$ and bins of capacity $C$, what is the fewest number of bins needed? Problem Set 5 asks this for radio commercials (lengths in seconds, blocks of 60 seconds). Choose an upper bound $B$ on the number of bins that is certainly enough (the Problem Set 5 solution starts with enough bins for a trivial arrangement; $B = m$ always works provided each item fits in a bin by itself, $s_i \le C$). Use

$$
y_j = \begin{cases} 1 & \text{if bin } j \text{ is used,}\\ 0 & \text{otherwise,}\end{cases}
\qquad
x_{ij} = \begin{cases} 1 & \text{if item } i \text{ goes in bin } j,\\ 0 & \text{otherwise.}\end{cases}
$$

$$
\min \sum_{j=1}^B y_j \quad\text{s.t.}\quad \sum_{j=1}^B x_{ij} = 1 \;(i = 1, \ldots, m), \qquad \sum_{i=1}^m s_i x_{ij} \le C\, y_j \;(j = 1, \ldots, B).
$$

The first family says every item is in exactly one bin. The second does two jobs at once: it enforces the capacity, and, because the right side is $0$ when $y_j = 0$, it forbids putting anything in an unused bin. It is a fixed-charge constraint with $M = C$.

> **Worked example 6.8: a shelving problem**
>
> Seven boxes of sizes $6, 5, 4, 4, 3, 2, 2$ must go in shelves of capacity $10$, with up to $B = 5$ shelves available. The total size is $26$, so at least $\lceil 26/10 \rceil = 3$ shelves are needed. Three suffice: $\{6, 4\}$ (load $10$), $\{5, 3, 2\}$ (load $10$), $\{4, 2\}$ (load $6$). The integer program (with $5 + 35 = 40$ binary variables and $7 + 5 = 12$ constraints) has optimal value $3$. Its LP relaxation has optimal value $2.6 = 26/10$: with fractions, the loads can be spread so that $2.6$ shelves are "used". Rounding $2.6$ up gives $3$ here, but not every instance is so kind.
>
> The same example shows a common feature of assignment formulations: relabeling the shelves gives another solution of equal quality. This symmetry is a known nuisance for the solution methods of Chapter 7.

### Graph coloring and exam scheduling

Color the regions of a map so that regions sharing a border get different colors, using as few colors as possible. Lecture 11 shows a four-coloring of the Colorado counties. Let $G = (N, A)$ have a node for each region and an arc $(i, j)$ whenever regions $i$ and $j$ share a border, and let $K$ be the maximum number of colors we are willing to consider ($K = 4$ in the lecture). Define

$$
y_k = \begin{cases} 1 & \text{if color } k \text{ is used,}\\ 0 & \text{otherwise,}\end{cases}
\qquad
x_{ik} = \begin{cases} 1 & \text{if region } i \text{ gets color } k,\\ 0 & \text{otherwise.}\end{cases}
$$

$$
\min \sum_{k=1}^K y_k \quad\text{s.t.}\quad \sum_{k=1}^K x_{ik} = 1 \;(i \in N), \qquad x_{ik} + x_{jk} \le 1 \;((i, j) \in A,\ k = 1..K), \qquad x_{ik} \le y_k.
$$

Each constraint family has a plain reading: every region gets exactly one color; two bordering regions never both get color $k$; a region can only use a color that is counted as used. The identical structure, with colors as *exam periods* and arcs joining exams that share a student, models exam scheduling. The University of Waterloo example in Lecture 11 has $500$ exams and $28$ periods: the question "can the conflict graph be colored with $28$ colors?" has $x_{ik} + x_{jk} \le 1$ as its core constraint.

> **Worked example 6.9: a five-region ring**
>
> Five regions in a ring, each bordering the next and the first bordering the fifth ($5$ arcs), $K = 4$. Two colors cannot work: going around the ring the colors would have to alternate, and an odd ring cannot alternate. Three colors work: color the regions $1, 2, 3, 4, 5$ with colors $1, 2, 1, 2, 3$. The integer optimum is $3$.
>
> The LP relaxation tells a very different story. Set every $x_{ik} = 1/4$ and every $y_k = 1/4$. Then $\sum_k x_{ik} = 4 \cdot \tfrac14 = 1$, each pair $x_{ik} + x_{jk} = \tfrac12 \le 1$, and $x_{ik} = \tfrac14 \le \tfrac14 = y_k$. All constraints hold and $\sum_k y_k = 1$. So the relaxation value is $1$ against the true value $3$. Nothing smaller is possible, because summing $x_{ik} \le y_k$ over $k$ gives $\sum_k y_k \ge \sum_k x_{ik} = 1$; the relaxation is as weak as a coloring bound can be. The relaxation is almost useless as a bound, which is one reason coloring problems are hard for integer programming solvers even when they are small.

### Two more lecture problems

*Balanced partition* (Lecture 10): given positive integers $a_1, \ldots, a_n$, split the indices into two sets $S$ and $T$ to minimize $\left|\sum_{i \in S} a_i - \sum_{i \in T} a_i\right|$. Let $x_i = 1$ if $i \in S$, $0$ if $i \in T$, and let $d = \sum_i a_i (2x_i - 1)$ be the signed difference (the sum over $S$ minus the sum over $T$). The absolute value is not linear, but minimizing $|d|$ is the same as minimizing a variable $z$ subject to $z \ge d$ and $z \ge -d$ (the trick of Chapter 1 for convex piecewise-linear objectives). For the numbers $8, 11, 13, 17, 20, 23$ the total is $92$; a perfect split would need $46$ on each side, and no subset sums to $46$ (checking all $2^6$ subsets), so the best difference is $2$, from the split $\{11, 13, 23\}$ (sum $47$) versus $\{8, 17, 20\}$ (sum $45$).

*Maximum clique* (Lecture 10): in a friendship network, find the largest group in which every two people are friends. With $x_i = 1$ if person $i$ is in the group, the constraint $x_i + x_j \le 1$ for every *non-friend* pair $(i, j)$ says that two people who are not friends are never both chosen, and the objective is $\sum_i x_i$. The model is the packing model of Section 6.6 applied to the complement of the friendship graph.

### The traveling salesman problem

A salesperson must visit $n$ cities exactly once each and return, minimizing total distance $c_{ij}$ traveled. Let $x_{ij} = 1$ if the tour goes directly from city $i$ to city $j$, for $i \ne j$ (there is no variable $x_{ii}$, since a city cannot be followed by itself). "Leave each city once" and "enter each city once" give

$$
\min \sum_{i, j} c_{ij} x_{ij} \quad\text{s.t.}\quad \sum_j x_{ij} = 1 \;(\text{each } i), \qquad \sum_i x_{ij} = 1 \;(\text{each } j), \qquad x_{ij} \in \{0,1\}.
$$

Lecture 14 asks "is this enough?" and answers no. With six cities, the choice $1 \to 2 \to 3 \to 1$ and $4 \to 5 \to 6 \to 4$ satisfies every constraint above, but it is two separate loops (**subtours**), not one tour. To forbid it, require that for every proper non-empty subset $S$ of cities, at least one chosen arc leaves $S$: $\sum_{i \in S, j \notin S} x_{ij} \ge 1$. For $S = \{1,2,3\}$ the two-loop solution has *no* arc leaving $S$, so the constraint reads $0 \ge 1$ and cuts it off. There is one such constraint for each of the $2^n - 2$ proper non-empty subsets, an astronomical number for even $n = 100$. The lecture's remedy is *constraint generation*: solve the relaxation with a few of them, find a violated one, add it, repeat. That is the first hint that practical integer programming is not only about writing the model but also about not writing all of it. We take this idea up again in the chapters on solution methods.

## 6.8 Non-linear and piecewise costs

Linear programming handles a cost that is a *convex* piecewise-linear function of a variable. Integer programming can handle any piecewise-linear function, at the price of one binary variable per piece. Lecture 11 states the general technique on the following example, a cost function of an integer variable $x \in \{0, 1, \ldots, 9\}$:

$$
y = f(x) = \begin{cases} 2x & \text{if } 0 \le x \le 3,\\ 9 - x & \text{if } 4 \le x \le 7,\\ -5 + x & \text{if } 8 \le x \le 9.\end{cases}
$$

<!-- visual:f6-3 -->

Notice what the figure shows: the cost climbs to $6$ at $x = 3$, drops to $5$ at $x = 4$ and keeps falling to $2$ at $x = 7$, then rises again. This is not convex, and the function is not even continuous across the gaps between pieces. No linear program can have this as its objective. The technique has three steps.

1. **One binary per piece:** $w_k = 1$ if $x$ lies in piece $k$.
2. **One continuous (here integer) variable per piece**, $x_k$, equal to $x$ in the active piece and $0$ otherwise.
3. **Constraints linking them:** $x_k$ may be nonzero only inside its piece's range, and exactly one piece is active.

$$
\begin{aligned}
0 \cdot w_1 \le x_1 &\le 3 w_1, & 4 w_2 \le x_2 &\le 7 w_2, & 8 w_3 \le x_3 &\le 9 w_3,\\
w_1 + w_2 + w_3 &= 1, & x &= x_1 + x_2 + x_3, & w_k &\in \{0,1\},\ x_k \text{ integer.}
\end{aligned}
$$

Then the cost is written as a *linear* function of the new variables, using the formula of the active piece:

$$
y = 2x_1 + (9 w_2 - x_2) + (-5 w_3 + x_3).
$$

Why this is correct: if $w_2 = 1$ (so $w_1 = w_3 = 0$), the range constraints force $x_1 = x_3 = 0$ and $4 \le x_2 \le 7$, and $x = x_2$, so $y = 9 - x_2 = 9 - x$, exactly the middle piece. The same reading works for the other two pieces. Conversely, every integer $x$ from $0$ to $9$ lies in exactly one piece and corresponds to exactly one feasible $(w, x_1, x_2, x_3)$. The constants $9 w_2$ and $-5 w_3$ must be multiplied by their $w$, not left as plain $9$ and $-5$, because the constant belongs to a piece only when that piece is active. Computing a few values: $x = 3$ gives $y = 6$ (piece 1); $x = 6$ gives $9 - 6 = 3$ (piece 2); $x = 8$ gives $-5 + 8 = 3$ (piece 3).

The fixed-charge cost of Section 6.5 is the two-piece special case: piece 1 is the single point $x = 0$ with cost $0$, and piece 2 is $x \ge 1$ with cost $s + c x$.

### Convex and concave functions: when no binaries are needed

Not every piecewise-linear function needs binaries. Recitation 6 studies $f(x) = \max\{4 - x,\; 1 + 0.5x,\; -5 + 2x\}$ on $0 \le x \le 6$, a *maximum of three lines*. The pieces cross where $4 - x = 1 + 0.5x$ (at $x = 2$, value $2$) and where $1 + 0.5x = -5 + 2x$ (at $x = 4$, value $3$), so $f$ follows the first line on $[0, 2]$, the second on $[2, 4]$, the third on $[4, 6]$.

**Minimizing $f$** is a linear program. Introduce $y$ with $y \ge 4 - x$, $y \ge 1 + 0.5x$, $y \ge -5 + 2x$ and minimize $y$. Because we are pushing $y$ down, it ends up equal to the largest of the three lines. For this $f$ the minimum is $2$ at $x = 2$ (check: $f(2) = \max(2, 2, -1) = 2$).

**Maximizing $f$** cannot be done this way. The same constraints $y \ge$ each line, with $y$ now being *maximized*, have no upper limit: $y$ can be as large as you like. The correct model must pick *which line is active* and maximize that line. That is exactly the binary-variable technique: $w_k$ selects the piece, and

$$
\max\; 4w_1 - x_1 + w_2 + 0.5x_2 - 5w_3 + 2x_3 \quad\text{s.t.}\quad 0 \le x_1 \le 2 w_1,\;\; 2 w_2 \le x_2 \le 4 w_2,\;\; 4 w_3 \le x_3 \le 6 w_3,
$$

with $w_1 + w_2 + w_3 = 1$ and $x = x_1 + x_2 + x_3$ (here the $x_k$ are continuous). With the extra requirement $x \le 5$ the maximum is $5$, attained at $x = 5$ on the third line ($-5 + 2 \cdot 5 = 5$); the other candidate is $x = 0$ with $f(0) = 4$. The same recitation notes the general rule: a *convex* piecewise-linear function (a maximum of lines) can be *minimized* by an LP but needs integers to be *maximized*, and a *concave* one (a minimum of lines) can be *maximized* by an LP but needs integers to be *minimized*.

## 6.9 A toolkit and a habit

The reference guide that accompanies Lectures 11 and 14 collects the techniques of this chapter on one page. Lecture 11 remarks that on quizzes and midterms most of these formulation techniques are provided on a sheet, so the goal is not to memorize them but to understand each well enough to pick the right one and adapt it. A summary:

| You want to say | Pattern | What to supply |
|---|---|---|
| Select or not | $x_i \in \{0,1\}$ | nothing |
| Not both $i, j$ | $x_i + x_j \le 1$ | nothing |
| If $i$ then $j$ | $x_i \le x_j$ | nothing |
| At least one of a set $S$ | $\sum_{i \in S} x_i \ge 1$ | nothing |
| $x$ takes one of several values | $x = \sum_k v_k w_k$, $\sum_k w_k = 1$ | the list of values |
| $x \equiv a \pmod b$ | $x - b w = a$, $w \ge 0$ integer | $a$, $b$ |
| Either constraint A or constraint B | one binary $w$, A relaxed by $M_A(1-w)$, B by $M_B w$ | bounds, to compute $M_A, M_B$ |
| At least $k$ of $m$ constraints | binaries $w_i$, $\sum w_i \ge k$ | bounds |
| $w$ records "constraint holds" | two big-M constraints, using integrality | bounds |
| If $P$ then $Q$ | "not $P$ or $Q$", with the integer negation of $P$ | integer data, bounds |
| Pay a setup if used | $x \le M w$, cost $s w$ | a tight $M$ |
| Pick which piece of a function applies | binary per piece, one variable per piece | ranges of the pieces |
| Each customer in exactly one place | $\sum_j x_{ij} = 1$ | nothing |
| Cover / pack / partition a ground set | $\ge 1$ / $\le 1$ / $= 1$ per element | the incidence data |

The habit that matters more than the table is the validation argument that this chapter repeated: *if a solution of the IP exists, does it mean something in the real problem; and if a real solution exists, is it in the IP?* In practice the quickest test is to take a handful of tiny cases, list the solutions by hand, and compare. Many of the models above were checked by listing every feasible integer point (the twelve points of Section 6.1, the $64$ subsets of Worked example 6.1, the $81$ lattice points of Worked example 6.3). That works as a debugging technique for the same reason it works as a proof: the formulation says it reproduces a set, so compare sets.

## 6.10 Exercises

1. **(Concept)** Maximize $7x + 9y$ subject to $2x + 3y \le 13$, $x, y \ge 0$ and integer. (a) Solve the LP relaxation. (b) Show that rounding the LP solution up gives an infeasible point and rounding down gives a feasible but suboptimal one. (c) Find the integer optimum. (d) What upper bound on the integer optimum follows from the relaxation, using integrality of the objective values?
2. **(Concept)** True or false, with a reason or counterexample, for a maximization integer program and its LP relaxation: (a) the IP can be infeasible while its LP relaxation is feasible; (b) the optimal IP value is never larger than the optimal LP value; (c) if the LP optimum has all integer coordinates, it is optimal for the IP; (d) the IP optimum is always obtained by rounding the LP optimum to the nearest feasible integer point.
3. **(Computation)** (Adapted from Problem Set 5.) A firm has four oil projects with net present value (NPV, millions of dollars), capital (millions) and production (millions of barrels): A: $25, 11, 28$; B: $20, 9, 20$; C: $19, 14, 25$; D: $28, 17, 30$. (a) Formulate and solve the integer program that maximizes NPV with capital at most $32$ and production at least $53$. (b) Add each of these rules separately and re-solve: (i) if A is selected then B is selected; (ii) exactly one of A and C is selected; (iii) at least one of A, B and D is selected. (c) What happens if the production floor is $73$ instead of $53$?
4. **(Computation)** For binary $x_1, x_2, x_3, x_4$, write one linear constraint for each statement: (a) at most two of the four are chosen; (b) if $x_1$ and $x_2$ are both chosen then $x_3$ is chosen; (c) exactly one of $x_1, x_2, x_3$ is chosen; (d) $x_4$ is chosen if and only if $x_1$ is chosen; (e) if $x_1$ is not chosen then $x_2$ is chosen; (f) at least two of the four are chosen.
5. **(Proof)** (Adapted from Problem Set 5.) For binary $x_1, x_2$ show that the constraints $y \ge x_1$, $y \ge x_2$, $y \le x_1 + x_2$, $y \in \{0,1\}$ force $y$ to equal $x_1$ OR $x_2$. Then show that if the constraint $y \le x_1 + x_2$ is dropped, the model is wrong, by exhibiting a feasible point that violates the definition.
6. **(Computation)** Let $x$ be an integer with $0 \le x \le 40$. (a) Write constraints that make a binary $w$ equal $1$ exactly when $x \ge 12$. (b) Show that replacing the constant $29$ in your upper-bound constraint by $28$ cuts off a pair $(x, w)$ that should be allowed. (c) Write constraints that make $w = 1$ exactly when $x \le 12$.
7. **(Computation)** Integers $x, y$ satisfy $0 \le x, y \le 10$. Model "exactly one of (A) $3x + y \le 12$ and (B) $x + 4y \ge 20$ holds" using one binary $w$ and four constraints, with the smallest valid $M$ in each. How many of the $121$ lattice points are feasible?
8. **(Computation)** A product earns \$5 per unit, has a setup cost of \$30 if any is made, and no more than $10$ units can be made. The model is $\max 5x - 30w$ with $x \le 10$, $x \le M w$, $w \in \{0,1\}$, $x \ge 0$. (a) Find the integer optimum. (b) Find the LP relaxation value for $M = 10$ and for $M = 100$. (c) Explain the difference with the per-unit charge $s/M$.
9. **(Computation)** Model each condition with binary or integer helper variables: (a) $x \in \{9, 15, 20\}$; (b) $x \in \{0, 9, 15, 20\}$; (c) $x$ integer with $0 \le x \le 50$ and $x$ leaves remainder $3$ when divided by $6$. List the values of $x$ allowed in (c).
10. **(Application)** (Adapted from the practice problem set.) A firm receives checks from four regions worth \$600,000 (West), \$250,000 (Midwest), \$725,000 (East) and \$350,000 (South) per day. It may open lockboxes in Los Angeles, Chicago, Boston and Houston at \$90,000 per year each; checks can always go to Seattle at no extra charge. Average days to clear: West: 2, 4, 6, 6 (to the four lockboxes) and 5 (Seattle); Midwest: 4, 2, 5, 5 and 4; East: 6, 5, 2, 5 and 7; South: 7, 5, 6, 3 and 9. The money in transit earns a lost interest of 4\% per year. (a) Compute the yearly opportunity cost, in thousands of dollars, of each region-destination pair. (b) Formulate the integer program. (c) Find the optimal decision. (d) Add an extra \$50,000 yearly cost if three or more lockboxes are open. Does the optimum change?
11. **(Computation)** A cost $f(x)$ of an integer $x$ with $0 \le x \le 12$ is $3x$ for $0 \le x \le 4$, $14$ for $5 \le x \le 8$ and $-10 + 3x$ for $9 \le x \le 12$. (a) Write an integer program that defines $y = f(x)$. (b) Use it to maximize $6x - f(x)$.
12. **(Computation)** Ground set $\{1, \ldots, 6\}$ and sets $S_1 = \{1,2,3\}$ (cost $5$), $S_2 = \{3,4\}$ ($3$), $S_3 = \{4,5,6\}$ ($6$), $S_4 = \{1,6\}$ ($4$), $S_5 = \{2,5\}$ ($3$). (a) Write and solve the minimum-cost set covering problem. (b) Is there a set partition, and what is the cheapest? (c) Find the maximum-total-cost set packing.
13. **(Application)** (Adapted from the practice problem set.) Five items $\{1, \ldots, 5\}$ are auctioned. Bids: $\{1,5\}$ for $10$; $\{1,2,4\}$ for $20$; $\{3\}$ for $8$; $\{5\}$ for $4$; $\{2,4\}$ for $15$; $\{2,3,4,5\}$ for $30$; $\{1,2,3\}$ for $18$. (a) Formulate and solve the revenue-maximizing IP. (b) Now there are two copies each of items $1, 2, 3$ (one each of $4, 5$); each bid is accepted at most once. Modify and re-solve.
14. **(Proof)** Prove that the fixed-charge model is correct. Let $0 \le x_j \le M_j$ be the possible production levels, with $x_j$ integer, and let the true profit be $\sum_j (p_j x_j - s_j [x_j > 0])$ where $[x_j > 0]$ is $1$ if $x_j > 0$ and $0$ otherwise, $s_j \ge 0$. Show that the maximum of $\sum_j (p_j x_j - s_j w_j)$ subject to $x_j \le M_j w_j$ and $w_j \in \{0, 1\}$ (and the same side constraints) equals the true maximum.
15. **(Application)** (Adapted from Problem Set 5.) Commercials of lengths $12, 18, 22, 35, 40, 59$ seconds are to be packed into blocks of at most $60$ seconds. Give the bin-packing formulation with $5$ blocks, a lower bound on the number of blocks needed, and an arrangement achieving it.
16. **(Application)** Six regions $1, \ldots, 6$ have borders $\{1,2\}, \{1,3\}, \{2,3\}, \{2,4\}, \{3,4\}, \{3,5\}, \{4,5\}, \{4,6\}, \{5,6\}$. Write the coloring integer program with $K = 4$ colors, count its binary variables and constraints, and find the minimum number of colors with a proof that fewer do not work.
17. **(Concept)** Let $f(x) = \max\{4 - x, 1 + 0.5x, -5 + 2x\}$ on $0 \le x \le 6$. (a) Find the minimum of $f$ with an LP. (b) Show that the same LP trick fails for maximizing $f$. (c) Write a binary-variable model for $\max f(x)$ with the extra constraint $x \le 5$ and solve it. (d) What is the maximum of $f$ on all of $[0, 6]$?
18. **(Application)** Formulate the balanced partition problem for the numbers $8, 11, 13, 17, 20, 23$ as an integer program with a variable $z$ for the absolute difference. Prove that the minimum difference is $2$.

### Solutions

> **Solution 6.1**
>
> (a) The ratios are $7/2 = 3.5$ for $x$ and $9/3 = 3$ for $y$, so the LP puts everything on $x$: $x = 6.5$, $y = 0$, value $45.5$.
>
> (b) Rounding up gives $x = 7$: $2 \cdot 7 = 14 > 13$, infeasible. Rounding down gives $(6, 0)$: $12 \le 13$ feasible, value $42$.
>
> (c) Enumerate by $y$. $y = 0$: $x \le 6$, best $42$. $y = 1$: $2x \le 10$, $x = 5$, value $35 + 9 = 44$. $y = 2$: $2x \le 7$, $x = 3$, value $21 + 18 = 39$. $y = 3$: $2x \le 4$, $x = 2$, value $14 + 27 = 41$. $y = 4$: $2x \le 1$, $x = 0$, value $36$. The optimum is $(5, 1)$ with value $\mathbf{44}$.
>
> (d) Objective values are integers, so the optimum is at most $\lfloor 45.5 \rfloor = 45$. The true optimum $44$ is below that bound by $1$.

> **Solution 6.2**
>
> (a) True. $2x = 1$ with $x$ integer has no solution, but $x = 0.5$ is feasible for the relaxation.
>
> (b) True. Every IP-feasible point is LP-feasible, so the LP maximum is at least as large.
>
> (c) True. It is feasible for the IP (integer) and no IP point can beat the LP optimum.
>
> (d) False. In Exercise 1 the LP optimum $(6.5, 0)$ rounds to $(7, 0)$ or $(6, 0)$ but the optimum is $(5, 1)$.

> **Solution 6.3**
>
> (a) With $x_A, x_B, x_C, x_D \in \{0,1\}$: $\max 25x_A + 20x_B + 19x_C + 28x_D$ s.t. $11x_A + 9x_B + 14x_C + 17x_D \le 32$, $28x_A + 20x_B + 25x_C + 30x_D \ge 53$. The selections that satisfy both: $\{A, D\}$ (capital $28$, production $58$, NPV $53$), $\{C, D\}$ (capital $31$, production $55$, NPV $47$), $\{A, C\}$ (capital $25$, production $53$, NPV $44$). Every other subset either exceeds capital (for example $\{A, B, C\}$ costs $34$) or has too little production (for example $\{B, D\}$ has $50$, $\{A, B\}$ has $48$). The optimum is $\{A, D\}$ with NPV $\mathbf{53}$.
>
> (b)(i) $x_A \le x_B$. Both $\{A, D\}$ and $\{A, C\}$ have $x_A = 1$, $x_B = 0$, so they are cut off. The optimum is $\{C, D\}$, NPV $47$.
>
> (ii) $x_A + x_C = 1$. $\{A, C\}$ is cut off (sum $2$). $\{A, D\}$ and $\{C, D\}$ satisfy it. The optimum stays $\{A, D\}$, $53$.
>
> (iii) $x_A + x_B + x_D \ge 1$. $\{A, D\}$ satisfies it, so the optimum is still $53$. The constraint is not binding.
>
> (c) With production at least $73$, the largest production among sets with capital at most $32$ is $58$ (set $\{A, D\}$), so no selection is feasible: the model is infeasible. (The original published numbers give an infeasible model for this reason, which is why this exercise uses a floor of $53$.)

> **Solution 6.4**
>
> (a) $x_1 + x_2 + x_3 + x_4 \le 2$.
>
> (b) Forbid $(x_1, x_2, x_3) = (1, 1, 0)$: $x_1 + x_2 - x_3 \le 1$. Check $(1,1,0)$: $2 > 1$ violated; $(1,1,1)$: $1 \le 1$ ok; $(1,0,0)$: $1$ ok; $(0,0,1)$: $-1$ ok.
>
> (c) $x_1 + x_2 + x_3 = 1$ ($x_4$ is unrestricted).
>
> (d) $x_4 = x_1$. It excludes $(x_1, x_4) = (1, 0)$ and $(0, 1)$, which are exactly the two combinations that break "if and only if".
>
> (e) Forbid $(x_1, x_2) = (0, 0)$: $x_1 + x_2 \ge 1$.
>
> (f) $x_1 + x_2 + x_3 + x_4 \ge 2$.

> **Solution 6.5**
>
> Check the four corners. $(0,0)$: $y \ge 0$ and $y \le 0$ force $y = 0$. $(1,0)$: $y \ge 1$ and $y \le 1$ force $y = 1$. $(0,1)$: same, $y = 1$. $(1,1)$: $y \ge 1$ and $y \le 2$ with $y$ binary force $y = 1$. In each corner the OR value ($0, 1, 1, 1$) is the only feasible one.
>
> Without $y \le x_1 + x_2$, at $(0, 0)$ the constraints are $y \ge 0$, so $y = 1$ is allowed, but $x_1 \text{ OR } x_2 = 0$. The point $(x_1, x_2, y) = (0, 0, 1)$ is feasible but violates the definition.

> **Solution 6.6**
>
> (a) $x \ge 12 w$ and $x \le 11 + 29 w$. If $w = 1$: $12 \le x \le 40$. If $w = 0$: $0 \le x \le 11$. Every integer $x \in [0, 40]$ has exactly one compatible $w$ ($1$ if $x \ge 12$, else $0$), so $w$ is the indicator.
>
> (b) With $x \le 11 + 28 w$, the pair $(x, w) = (40, 1)$ is cut off: $40 \le 39$ is false. But $x = 40 \ge 12$ should have $w = 1$, so a real pair is lost. The smallest valid constant is $40 - 11 = 29$.
>
> (c) $w = 1$ should force $x \le 12$: $x \le 12 + 28(1 - w)$ (the smallest $M$ is $40 - 12 = 28$). $w = 0$ should force $x \ge 13$: $x \ge 13 - 13 w$ (the smallest $M$ is $13 - 0 = 13$). Check: $w = 1$ gives $x \le 12$ and $x \ge 0$; $w = 0$ gives $x \le 40$ and $x \ge 13$.

> **Solution 6.7**
>
> Let $w = 1$ mean "A holds and B fails" and $w = 0$ mean "B holds and A fails". For integers, "B fails" is $x + 4y \le 19$ and "A fails" is $3x + y \ge 13$. Over the box, $3x + y$ ranges from $0$ to $40$, and $x + 4y$ from $0$ to $50$.
>
> - A when $w = 1$: $3x + y \le 12 + 28(1 - w)$ ($M = 40 - 12 = 28$).
> - not B when $w = 1$: $x + 4y \le 19 + 31(1 - w)$ ($M = 50 - 19 = 31$).
> - B when $w = 0$: $x + 4y \ge 20 - 20 w$ ($M = 20 - 0 = 20$).
> - not A when $w = 0$: $3x + y \ge 13 - 13 w$ ($M = 13 - 0 = 13$).
>
> Counting the $121$ lattice points: A holds at $33$ of them and B at $76$; both hold at $13$ (the points with $x \in \{0,1,2\}$ and $y \ge 5$ that satisfy both), so exactly one holds at $33 + 76 - 2 \cdot 13 = 83$. Checking every point against the four-constraint model gives exactly those $83$.

> **Solution 6.8**
>
> (a) Make $10$ units: $50 - 30 = 20$. Making none gives $0$. The integer optimum is $\mathbf{20}$.
>
> (b) The LP relaxation lets $w = x/M$, so the objective is $5x - 30x/M$ with $x \le 10$. For $M = 10$: $5x - 3x = 2x$, maximum at $x = 10$: $\mathbf{20}$ (no gap). For $M = 100$: $5x - 0.3x = 4.7x$, maximum $\mathbf{47}$ at $x = 10$ with $w = 0.1$.
>
> (c) The relaxation charges only $s/M$ per unit: \$3 per unit for $M = 10$ (so the profit per unit falls from $5$ to $2$ and $10$ units give $20$, which equals the true profit), but only \$0.30 per unit for $M = 100$ (profit $4.70$ per unit). A looser $M$ makes the setup look almost free.

> **Solution 6.9**
>
> (a) $x = 9w_1 + 15 w_2 + 20 w_3$, $w_1 + w_2 + w_3 = 1$, $w_k \in \{0,1\}$.
>
> (b) The same with $w_1 + w_2 + w_3 \le 1$ (all $w_k = 0$ gives $x = 0$).
>
> (c) $x - 6w = 3$ with $w \ge 0$ integer. Since $x \le 50$, $6 w = x - 3 \le 47$, so $w \le 7$ and the allowed values are $3, 9, 15, 21, 27, 33, 39, 45$.

> **Solution 6.10**
>
> (a) Opportunity cost $= \text{days} \times \text{daily value} \times 0.04$, in thousands. West: $2 \cdot 600 \cdot 0.04 = 48$, $96$, $144$, $144$, $120$ for the five destinations. Midwest: $40, 20, 50, 50, 40$. East: $174, 145, 58, 145, 203$. South: $98, 70, 84, 42, 126$. For example East to Boston is $2 \cdot 725 \cdot 0.04 = 58$.
>
> (b) Let $y_j \in \{0,1\}$ ($j = 1..4$: L.A., Chicago, Boston, Houston) be the open indicators and $x_{ij} \in \{0,1\}$ ($i = 1..4$ regions, $j = 1..5$, with $j = 5$ Seattle) the assignment. Minimize $90(y_1 + y_2 + y_3 + y_4) + \sum_{i,j} o_{ij} x_{ij}$ with $o_{ij}$ the table above, subject to $\sum_{j=1}^5 x_{ij} = 1$ for each region $i$ and $x_{ij} \le y_j$ for $i = 1..4$, $j = 1..4$ (16 constraints; the aggregated alternative is $\sum_i x_{ij} \le 4 y_j$, 4 constraints).
>
> (c) Each region uses its cheapest open destination. Opening none: $120 + 40 + 203 + 126 = 489$. Opening Boston only costs $90 + 120 + 40 + 58 + 84 = 392$ (West and Midwest stay with Seattle, East uses Boston, South uses Boston). Every other choice of open lockboxes costs more: for example L.A. only $450$, Chicago only $421$, Houston only $437$, L.A. and Boston $410$. The optimum is **open Boston only, total \$392,000**.
>
> (d) Add a binary $w$ and the constraint $y_1 + y_2 + y_3 + y_4 \le 2 + 2w$, with $50 w$ in the objective. Every option with three or more lockboxes already costs at least $458$ before the fee (L.A., Boston and Houston), so none was optimal and each gets worse by $50$; the optimum $392$ is unchanged and $w = 0$.

> **Solution 6.11**
>
> (a) Variables: $w_1, w_2, w_3 \in \{0,1\}$ and integers $x_1, x_2, x_3$, with $w_1 + w_2 + w_3 = 1$, $x = x_1 + x_2 + x_3$, $0 \le x_1 \le 4 w_1$, $5 w_2 \le x_2 \le 8 w_2$, $9 w_3 \le x_3 \le 12 w_3$. Then $y = 3x_1 + 14 w_2 + (-10 w_3 + 3 x_3)$. In piece 2 the cost is constant, so $x_2$ appears only in the range constraint.
>
> (b) Compute $6x - f(x)$ for $x = 0, \ldots, 12$: $0, 3, 6, 9, 12, 16, 22, 28, 34, 37, 40, 43, 46$. For instance $x = 8$: $48 - 14 = 34$; $x = 12$: $72 - (-10 + 36) = 46$. The maximum is $\mathbf{46}$ at $x = 12$ (piece 3, $w_3 = 1$).

> **Solution 6.12**
>
> (a) Variables $x_1, \ldots, x_5 \in \{0,1\}$. Minimize $5x_1 + 3x_2 + 6x_3 + 4x_4 + 3x_5$ subject to: element 1: $x_1 + x_4 \ge 1$; element 2: $x_1 + x_5 \ge 1$; element 3: $x_1 + x_2 \ge 1$; element 4: $x_2 + x_3 \ge 1$; element 5: $x_3 + x_5 \ge 1$; element 6: $x_3 + x_4 \ge 1$. Candidates: $\{S_1, S_3\}$ costs $11$; $\{S_2, S_4, S_5\}$ costs $3 + 4 + 3 = 10$ and covers $\{3,4\} \cup \{1,6\} \cup \{2,5\}$. No cover costs less (enumerating all $32$ choices). The minimum is $\mathbf{10}$.
>
> (b) Yes. Partitioning uses equalities. $\{S_1, S_3\}$ ($\{1,2,3\} \cup \{4,5,6\}$) costs $11$ and $\{S_2, S_4, S_5\}$ costs $10$, and both are exact partitions; the cheapest is $\mathbf{10}$.
>
> (c) Packing requires disjoint sets and maximizes total cost. $\{S_1, S_3\}$ is disjoint with total $11$; $\{S_2, S_4, S_5\}$ is disjoint with total $10$. Enumeration of the $32$ choices shows the maximum is $\mathbf{11}$.

> **Solution 6.13**
>
> (a) $x_k = 1$ if bid $k$ ($k = 1..7$) is accepted. Maximize $10x_1 + 20x_2 + 8x_3 + 4x_4 + 15x_5 + 30x_6 + 18x_7$ subject to one constraint per item: item 1: $x_1 + x_2 + x_7 \le 1$; item 2: $x_2 + x_5 + x_6 + x_7 \le 1$; item 3: $x_3 + x_6 + x_7 \le 1$; item 4: $x_2 + x_5 + x_6 \le 1$; item 5: $x_1 + x_4 + x_6 \le 1$. The optimum accepts bids $1, 3, 5$ (items $\{1,5\}, \{3\}, \{2,4\}$) for $10 + 8 + 15 = \mathbf{33}$; the next best, bids $2, 3, 4$, gives $32$, and the single bid $6$ gives $30$.
>
> (b) Change the right-hand sides of the item $1, 2, 3$ constraints to $2$ and keep $1$ for items $4, 5$. The optimum accepts bids $1, 3, 5, 7$ (items $\{1,5\}, \{3\}, \{2,4\}, \{1,2,3\}$, using item 1 twice, item 2 twice, item 3 twice, items 4 and 5 once) for $10 + 8 + 15 + 18 = \mathbf{51}$.

> **Solution 6.14**
>
> Call the IP value $V_{IP}$ and the true maximum $V$.
>
> $V_{IP} \ge V$: take an optimal true plan $x$ and set $w_j = [x_j > 0]$. Then $x_j \le M_j w_j$ (if $x_j > 0$ then $x_j \le M_j = M_j w_j$; if $x_j = 0$ then $0 \le 0$) and the IP objective equals the true profit.
>
> $V_{IP} \le V$: take any IP-feasible $(x, w)$. For each $j$, if $x_j > 0$ then $x_j \le M_j w_j$ forces $w_j = 1$, so $p_j x_j - s_j w_j = p_j x_j - s_j [x_j > 0]$. If $x_j = 0$ then $p_j x_j - s_j w_j = -s_j w_j \le 0 = p_j x_j - s_j [x_j > 0]$ because $s_j \ge 0$. Therefore the IP objective at $(x, w)$ is at most the true profit of $x$, which is at most $V$. Combining both parts, $V_{IP} = V$, and an optimal IP solution can always be taken sensible by switching any $w_j$ with $x_j = 0$ to $0$.

> **Solution 6.15**
>
> Variables: $y_j \in \{0,1\}$ for block $j = 1..5$ (used) and $x_{ij} \in \{0,1\}$ (commercial $i$ in block $j$). Minimize $\sum_{j=1}^5 y_j$ subject to $\sum_{j=1}^5 x_{ij} = 1$ for $i = 1..6$ and $12x_{1j} + 18x_{2j} + 22x_{3j} + 35x_{4j} + 40x_{5j} + 59x_{6j} \le 60 y_j$ for $j = 1..5$. The total length is $12 + 18 + 22 + 35 + 40 + 59 = 186 > 3 \cdot 60 = 180$, so at least $4$ blocks are needed. An arrangement with $4$: $\{59\}$, $\{40, 18\}$ (length $58$), $\{35, 22\}$ ($57$), $\{12\}$. The minimum is $\mathbf{4}$.

> **Solution 6.16**
>
> Variables $y_k$ (color $k$ used) and $x_{ik}$ (region $i$ gets color $k$), $k = 1..4$: $4 + 24 = 28$ binary variables. Minimize $\sum_k y_k$ subject to $\sum_k x_{ik} = 1$ for the $6$ regions ($6$ constraints), $x_{ik} + x_{jk} \le 1$ for each of the $9$ borders and each of $4$ colors ($36$ constraints), and $x_{ik} \le y_k$ ($24$ constraints): $66$ constraints in total.
>
> Regions $1, 2, 3$ all border each other (borders $\{1,2\}, \{1,3\}, \{2,3\}$), so they need three different colors: at least $3$. Coloring regions $1, \ldots, 6$ with colors $1, 2, 3, 1, 2, 3$ works: the borders join colors $(1,2), (1,3), (2,3), (2,1), (3,1), (3,2), (1,2), (1,3), (2,3)$, all different. The minimum is $\mathbf{3}$.

> **Solution 6.17**
>
> (a) Minimize $y$ s.t. $y \ge 4 - x$, $y \ge 1 + 0.5x$, $y \ge -5 + 2x$, $0 \le x \le 6$. The first two lines cross at $x = 2$ with $y = 2$ and the third is $-1$ there, so the minimum is $\mathbf{2}$ at $x = 2$.
>
> (b) Maximizing $y$ subject to those three lower bounds has no upper limit on $y$: for any $x$ one can take $y$ as large as one likes. The LP is unbounded, so $y$ is not the value of $f$.
>
> (c) $w_k \in \{0,1\}$, $x_1, x_2, x_3 \ge 0$: $\max 4w_1 - x_1 + w_2 + 0.5x_2 - 5w_3 + 2x_3$ s.t. $w_1 + w_2 + w_3 = 1$, $0 \le x_1 \le 2w_1$, $2w_2 \le x_2 \le 4w_2$, $4w_3 \le x_3 \le 6w_3$, $x_1 + x_2 + x_3 \le 5$. Piece 1 gives at most $4$ (at $x = 0$); piece 2 at most $1 + 0.5 \cdot 4 = 3$; piece 3 with $x_3 \le 5$ gives at most $-5 + 10 = 5$. The maximum is $\mathbf{5}$ at $x = 5$.
>
> (d) Without the cap, piece 3 reaches $-5 + 12 = 7$ at $x = 6$, so the maximum on $[0, 6]$ is $\mathbf{7}$.

> **Solution 6.18**
>
> Let $x_i = 1$ if number $i$ is in set $S$ and $0$ if in $T$. The signed difference is $d = \sum_i a_i (2x_i - 1) = 2\sum_i a_i x_i - 92$. Minimize $z$ subject to $z \ge d$, $z \ge -d$, $x_i \in \{0,1\}$, where $a = (8, 11, 13, 17, 20, 23)$ and $\sum a_i = 92$.
>
> A difference $0$ would need a subset with sum $46$. The odd numbers are $11, 13, 17, 23$ and the even numbers are $8, 20$. A subset sum is even only if it contains an even number of odd numbers. With none, the largest sum is $28 < 46$. With all four odds the sum is already $64 > 46$. With exactly two odds, the pair sums are $24, 28, 34, 30, 36, 40$ and $46$ minus each is $22, 18, 12, 16, 10, 6$, none in $\{0, 8, 20, 28\}$. So $46$ is not a subset sum. Since $92$ is even, the difference $|92 - 2s|$ is even, so the smallest nonzero value is $2$ ($s = 45$ or $47$). The split $\{11, 13, 23\}$ ($47$) and $\{8, 17, 20\}$ ($45$) achieves $\mathbf{2}$.

## 6.11 Summary

An integer program is a linear program plus the requirement that some variables take whole-number values. That requirement is not a small change. The LP relaxation, obtained by dropping integrality, gives a bound (an upper bound for maximization problems) but its solution is generally not close to a good integer point, and rounding can be infeasible or poor. Two correct formulations of the same integer set can have very different relaxations, and the one whose relaxation is closer to the convex hull of the integer points is almost always the better one for a solver.

The modeling toolkit of this chapter turns indivisible and logical decisions into linear constraints, each with a short correctness argument.

- Binary variables record yes/no decisions; the knapsack and capital budgeting models use one budget constraint.
- Logical rules among binary variables become linear inequalities by listing the forbidden corners: $x_i + x_j \le 1$, $x_i \le x_j$, $x_i + x_j \ge 1$, count constraints, and AND/OR/XOR definitions.
- Big-M constraints let a binary variable switch another constraint on or off. $M$ must be at least the largest amount by which the switched-off constraint could be violated, and no bigger than necessary: too small $M$ is wrong, too large $M$ is valid but weak.
- Fixed charges use $x \le M w$ with cost $s w$; the LP relaxation prices the setup at $s/M$ per unit, which is why a tight $M$ matters.
- Facility location combines assignment constraints with open/closed variables; $x_{ij} \le y_j$ gives a stronger relaxation than the aggregated form.
- Covering ($\ge 1$), packing ($\le 1$) and partitioning ($= 1$) share one matrix of incidence data.
- Bin packing, graph coloring and exam scheduling add switch variables to assignment constraints; their LP relaxations can be very weak.
- Piecewise or non-convex functions use one binary variable per piece; convex functions can be minimized (and concave functions maximized) by an LP without binary variables.

What to remember: state your decision variables precisely, write every constraint as a sentence about them, prove (or test on a small case) that the IP and the real problem have the same feasible solutions and the same objective values, and compute each $M$ from the bounds instead of guessing.

## Sources

Official course page: [MIT 15.053 Optimization Methods in Management Science, Spring 2013](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/), MIT OpenCourseWare, licensed under CC BY-NC-SA.

- Lecture 10, Introduction to integer programming: integer, mixed-integer and binary programs, the two-variable example and why rounding fails, LP relaxations, the three conditions for a correct formulation, knapsack and capital budgeting, balanced partition and maximum clique.
- Lecture 11, Integer programming formulations: logical constraints on two binary variables, the big M method, either-or constraints, fixed-charge problems and the "sensible" argument, piecewise linear functions, graph coloring and exam scheduling.
- Lecture 14, Integer programming formulations, again: the traveling salesman problem and subtour elimination, set covering, set packing and the ground-set notation.
- Integer programming reference guide and its abbreviated version (supplementary handouts): covering and packing, modular arithmetic, simple logical constraints, big-M indicators.
- Tutorial 9, Transformations in integer programming (supplementary): non-exclusive or, if-then constraints with integer variables, fixed costs and the Zor Primal example.
- Problem Set 5 and its solutions: Exercises 3, 5, 6, 7, 9, 11 and 15 are adapted from its portfolio, logic, big-M and bin-packing problems. In the published solution to the portfolio part (b), the constraints for (ii) and (iii) do not match the statement as written (they refer to projects B and C where the statement says C and D), so Exercise 3 uses the statement as written. With the data as published (production at least $73$) the portfolio model has no feasible selection, so Exercise 3 changes the floor to $53$. The published model for "either-or, but not both" uses $w_8 + w_9 = 1$, which guarantees at least one condition, so Exercise 7 builds the exclusive version explicitly.
- Recitation 6 problems and solutions: the exploration-site constraints and the piecewise-linear maximization of Section 6.8 and Exercise 17.
- Practice problems and solutions: the combinatorial auction (Exercise 13), the lockbox model and the stepped fee (Exercise 10, Section 6.5), and the relaxation questions behind Exercise 2.

Worked examples 6.1 to 6.9 use author-created data. The weak-relaxation analysis (the per-unit charge $s/M$, the aggregated versus disaggregated linking comparison, and the coloring relaxation value) is the author's, computed and checked numerically.
