## 8.1 A decision you cannot split in half

Chapter 7 taught you to build linear optimization models: choose quantities $x_1, \ldots, x_n$ that may be any non-negative real numbers, respect linear constraints, and maximise or minimise a linear objective. That freedom hides an assumption. If $x_3$ is the number of litres of paint to mix, the answer 2.37 is perfectly sensible. If $x_3$ is "do we hire this person?", the answer 0.37 is not.

Many of the decisions that managers face are of this second kind. Which players go on a basketball team? Which of six capital projects get funded? Is a factory opened or not? How many whole trucks are sent on a route? In Lecture 16 of 15.060 (Data, Models, and Decisions, MIT, Fall 2014) the course says that discrete optimization "arises in the modeling of many management problems", and it focuses on three kinds of model: binary optimization, integer optimization, and mixed-integer optimization. This chapter follows that path.

The course sets two pieces of homework around this lecture, and they give the chapter its two halves. Homework 7 asks for a selection model, "National Basketball Dream Team", to be solved on a spreadsheet that contains data for 20 players. It also asks you to *read and discuss*, but explicitly not to build or solve, a capstone case, "International Industries, Inc.", whose class discussion (Lecture 17) is about how to "make sense" of the solution of a discrete optimization model and use it to make better decisions.

Here is the real problem in one line. Suppose you must pick 5 players out of 20. There are

$$
\binom{20}{5} = \frac{20 \cdot 19 \cdot 18 \cdot 17 \cdot 16}{5 \cdot 4 \cdot 3 \cdot 2 \cdot 1} = 15\,504
$$

possible teams. A computer can list them all in a blink, so this particular problem is not hard. But add one more player and the number grows to $\binom{21}{5} = 20\,349$; choose 10 players out of 50 and there are over ten billion teams. The interesting question is therefore not "can we write a model?" but "what does the model look like, what does the answer mean, and why can't we simply use the linear-optimization tools of Chapter 7 and round the result?" Those are the three questions of this chapter.

> **A note on sources.** The 15.060 homework tells us the problem is on pages 476-478 of the course textbook (Bertsimas and Freund, *Data, Models, and Decisions*) and that questions (a) and (b) are to be answered. The textbook pages themselves, and the statement of Exercise 9.3 and of the International Industries case, are *not* part of the retained course materials. What we do have is the real data table of the 20 players (Homework 7 spreadsheet). So this chapter builds an original selection model on the real data, with constraint values chosen by the author. Wherever a number below is my choice rather than the course's, I say so. I do not claim to reproduce the textbook's constraints or its answers.

## 8.2 Binary and integer decision variables

### What a binary variable is

A **decision variable** is an unknown that the model is free to choose. A **binary variable** is a decision variable restricted to the two values 0 and 1:

$$
x_j \in \{0, 1\}.
$$

The reading is: $x_j = 1$ means "yes, take option $j$" and $x_j = 0$ means "no". An **integer variable** is restricted to whole numbers $0, 1, 2, 3, \ldots$ (for example, the number of trucks), and a **mixed-integer** model has both integer and ordinary continuous variables. A model in which every variable is binary is a **binary** (or 0-1) optimization model.

The analogy is a light switch against a dimmer. Linear optimization lets every decision be a dimmer. Discrete optimization insists that some decisions are switches. The analogy fails in one important way: a dimmer is not just a switch with extra positions. Allowing the in-between positions changes which answers are best, as Section 8.6 shows.

### Counting with sums

The great convenience of binary variables is that a sum of them *counts*. If $x_j = 1$ exactly when option $j$ is chosen, then $x_1 + x_2 + \cdots + x_n$ is the number of options chosen, and a statement about "how many" becomes a linear constraint:

| Statement | Constraint |
|---|---|
| exactly $k$ of the options are chosen | $\sum_{j} x_j = k$ |
| at most $k$ are chosen | $\sum_{j} x_j \le k$ |
| at least $k$ are chosen | $\sum_{j} x_j \ge k$ |
| at least 2 are chosen from a subset $S$ | $\sum_{j \in S} x_j \ge 2$ |

The same device turns attributes into totals. If option $j$ has a number $a_j$ attached (a cost, a height, a number of points) then $\sum_j a_j x_j$ is the total of that number over the chosen options, because options with $x_j = 0$ contribute $a_j \cdot 0 = 0$. A budget limit is then $\sum_j a_j x_j \le B$, and an *average* over exactly $k$ chosen options being at least $L$ is $\sum_j a_j x_j \ge kL$.

### Logical conditions

Binary variables also let you say "if" and "not both". Each of the following is a linear inequality, and each can be checked by trying all combinations of 0 and 1, since there are only a few.

> **Key idea: logic with binary variables**
>
> - "Not both $i$ and $j$": $x_i + x_j \le 1$. (Only the pair $(1,1)$ is excluded.)
> - "If $i$ then $j$": $x_i \le x_j$. (Only $(x_i, x_j) = (1, 0)$ is excluded.)
> - "Exactly one of $i$, $j$": $x_i + x_j = 1$.
> - "At least one of $i$, $j$, $k$": $x_i + x_j + x_k \ge 1$.
> - "$i$ is chosen only if both $j$ and $k$ are": $x_i \le x_j$ and $x_i \le x_k$.

To see why "if $i$ then $j$" is $x_i \le x_j$, list the four cases. If $x_i = 0$ the inequality reads $0 \le x_j$, which is true for both values of $x_j$: choosing nothing from $i$ puts no demand on $j$. If $x_i = 1$ it reads $1 \le x_j$, which forces $x_j = 1$. That is exactly the meaning of "if $i$ is chosen, then $j$ must be chosen".

### Linking a binary switch to a quantity (fixed charges)

Often a binary variable is a switch that enables a continuous quantity. Let $x \ge 0$ be the number of units produced on a line, and let $y \in \{0, 1\}$ say whether the line is opened, at a one-time cost $F$. Production is allowed only if the line is open and cannot exceed the capacity $M$:

$$
x \le M y .
$$

Check both cases. If $y = 0$ then $x \le 0$, so $x = 0$ and nothing is produced (and no fixed cost $F y = 0$ is paid). If $y = 1$ then $x \le M$, the capacity, and the fixed cost $F$ is paid. The profit of the line is then $r x - F y$, with $r$ the profit per unit. Linear optimization alone cannot model this, because the cost has a jump at $x = 0$. The constant $M$ must be at least the largest value $x$ can ever take, otherwise the constraint cuts off good plans; and it should not be much larger than that, because a huge $M$ makes the relaxation of Section 8.6 very weak. When $M$ is a capacity that is really in the problem, it is both valid and as tight as possible.

### Either-or constraints (the "big-M" device)

Suppose at least one of two constraints must hold, for example $g_1(x) \le b_1$ or $g_2(x) \le b_2$. Introduce a binary $w$ and a constant $M_1$ at least as large as the largest possible value of $g_1(x) - b_1$, and likewise $M_2$:

$$
g_1(x) \le b_1 + M_1 w, \qquad g_2(x) \le b_2 + M_2 (1 - w).
$$

If $w = 0$ the first constraint is enforced as written and the second is relaxed by $M_2$, so it can never bind. If $w = 1$ the roles swap. Because the solver may choose $w$, at least one of the two original constraints holds. Exercise 6 asks you to verify this on a numerical example.

### Products of binary variables

Sometimes two decisions must be both "yes" for a benefit to count: $z = x y$ with $x, y \in \{0,1\}$. The product is not linear, but

$$
z \le x, \qquad z \le y, \qquad z \ge x + y - 1, \qquad z \ge 0
$$

forces $z = xy$ exactly. Exercise 5 proves it.

## 8.3 The Dream Team data

The Homework 7 spreadsheet gives the following data for twenty players. (The spreadsheet does not state a team size; the five-person team used below is my own choice.) For each player number it lists average rebounds per game, average assists per game, height, average points per game, and a defensive ability score on a scale from 0 to 10. Heights are written in feet and inches; I also give them in inches, since the model will add them up ($5'11'' = 5 \cdot 12 + 11 = 71$ inches).

| Player | Rebounds | Assists | Height | Inches | Points | Defence |
|---|---|---|---|---|---|---|
| 1 | 1 | 7 | 5'11" | 71 | 10 | 10 |
| 2 | 2 | 14 | 6'0" | 72 | 14 | 9 |
| 3 | 3 | 12 | 6'4" | 76 | 19 | 8 |
| 4 | 4 | 4 | 6'0" | 72 | 18 | 6 |
| 5 | 5 | 9 | 6'3" | 75 | 20 | 8 |
| 6 | 7 | 6 | 6'5" | 77 | 21 | 10 |
| 7 | 7 | 8 | 6'8" | 80 | 23 | 10 |
| 8 | 4 | 2 | 6'5" | 77 | 13 | 5 |
| 9 | 8 | 2 | 6'10" | 82 | 17 | 8 |
| 10 | 5 | 5 | 6'4" | 76 | 25 | 8 |
| 11 | 10 | 6 | 6'10" | 82 | 20 | 9 |
| 12 | 8 | 8 | 6'9" | 81 | 30 | 10 |
| 13 | 10 | 2 | 7'3" | 87 | 24 | 9 |
| 14 | 9 | 5 | 6'10" | 82 | 15 | 7 |
| 15 | 6 | 3 | 6'10" | 82 | 17 | 6 |
| 16 | 16 | 2 | 6'9" | 81 | 3 | 6 |
| 17 | 11 | 1 | 7'4" | 88 | 27 | 9 |
| 18 | 12 | 5 | 7'2" | 86 | 26 | 10 |
| 19 | 11 | 1 | 7'3" | 87 | 21 | 9 |
| 20 | 9 | 1 | 7'0" | 84 | 14 | 8 |

The figure plots the 20 players by height and points per game. Look for the tension that makes the problem interesting: the highest scorers are not the best rebounders or passers, and the tallest players are not the best scorers.

<!-- visual:f8-1 -->

## 8.4 Formulating a selection model

### Step 1: the decision variables

For each player $j = 1, \ldots, 20$ define

$$
x_j = \begin{cases} 1 & \text{if player } j \text{ is on the team},\\ 0 & \text{otherwise.}\end{cases}
$$

Let $p_j$, $r_j$, $a_j$, $h_j$, $d_j$ be player $j$'s points, rebounds, assists, height in inches and defensive score, as in the table.

### Step 2: the objective

Suppose the aim is to maximise the team's total scoring average. Total points per game of the team is

$$
\sum_{j=1}^{20} p_j x_j .
$$

### Step 3: the constraints (author's choice, not the textbook's)

I impose the following requirements, which are my own invented but realistic ones, so that the model has enough structure to be interesting.

1. Team size: $\sum_j x_j = 5$.
2. Height: the average height must be at least 6'6" = 78 inches, so $\sum_j h_j x_j \ge 5 \cdot 78 = 390$.
3. Rebounds: average at least 8 per game, so $\sum_j r_j x_j \ge 40$.
4. Assists: average at least 4, so $\sum_j a_j x_j \ge 20$.
5. Defence: average score at least 8, so $\sum_j d_j x_j \ge 40$.
6. Ball handlers: at least two players no taller than 6'4" (76 inches). Those are players 1, 2, 3, 4, 5 and 10, so $x_1 + x_2 + x_3 + x_4 + x_5 + x_{10} \ge 2$.
7. Locker-room rule A: players 12 and 18 will not play together, so $x_{12} + x_{18} \le 1$.
8. Locker-room rule B: player 17 will only join if player 2 does, so $x_{17} \le x_2$.
9. Binary: $x_j \in \{0, 1\}$ for all $j$.

Each average constraint is multiplied through by 5 because the team size is fixed by constraint 1: an average of at least 78 over exactly 5 players means a total of at least 390.

> **Worked example 8.1: checking a team against the model**
>
> Test the team $\{5, 10, 13, 18, 19\}$. Its totals are: height $75 + 76 + 87 + 86 + 87 = 411 \ge 390$ (average 82.2 inches, about 6'10"); rebounds $5 + 5 + 10 + 12 + 11 = 43 \ge 40$; assists $9 + 5 + 2 + 5 + 1 = 22 \ge 20$; defence $8 + 8 + 9 + 10 + 9 = 44 \ge 40$; points $20 + 25 + 24 + 26 + 21 = 116$.
>
> Ball handlers: players 5 and 10 are both in the list, so the count is 2, which meets the minimum. Rule A: player 18 is in but 12 is not, so $x_{12} + x_{18} = 1 \le 1$. Rule B: player 17 is not in, so $x_{17} = 0 \le x_2$. The team is feasible, with objective value 116.
>
> Now test $\{2, 5, 10, 12, 13\}$. Rebounds are $2 + 5 + 5 + 8 + 10 = 30 < 40$, so constraint 3 fails and the team is infeasible, even though its scoring total $14 + 20 + 25 + 30 + 24 = 113$ looks attractive.

A **feasible solution** is a choice of the $x_j$ that satisfies every constraint. The **optimal solution** is a feasible solution with the best objective value. Together, steps 1-3 are a complete formulation of a binary optimization model: variables, objective, constraints.

## 8.5 Solving the model and reading the answer

A spreadsheet optimiser handles a model like this when the variables are declared binary. Here we only need to know what to expect from the answer, and with 15 504 possible teams I can do something instructive that is impossible for large models: list every team, discard the infeasible ones and rank the rest. (This is for checking; it is not how real solvers work, see Section 8.7.) The results, recomputed in the verification script of this chapter, are these.

- Of the 15 504 five-player teams, only **322** satisfy requirements 1 to 8 (2.1 percent).
- The best total scoring is **116 points per game**.
- It is achieved by two different teams: $\{5, 10, 13, 18, 19\}$, which Worked example 8.1 checked, and $\{2, 10, 13, 17, 18\}$. The second has height total $72 + 76 + 87 + 88 + 86 = 409$, rebounds 40, assists 27, defence 45 and ball handlers 2 and 10, and it includes player 2 whenever player 17 is in, as rule B demands.

Notice what the optimum is *not*. The five highest scorers are players 12, 17, 18, 10 and 13 with $30 + 27 + 26 + 25 + 24 = 132$ points, but that team is infeasible: only player 10 is a ball handler (constraint 6), and 12 and 18 are together (rule A). The constraints cost 16 points. Which constraints cost the most? If I remove the two locker-room rules and keep the rest, the best team is $\{5, 10, 12, 17, 18\}$ with 128 points. So the two rules alone cost 12 points, and, once the rules are gone, the other constraints cost the remaining 4. (How the 16 points are split depends on the order in which constraints are removed; the split is an illustration, not a unique accounting.)

This kind of question, "what does each requirement cost?", is the real use of a selection model. But compare with linear optimization in Chapter 7, where a constraint's *shadow price* answers it with one number. Here the answer needs a re-solve for each change, because (Section 8.6) shadow prices are not available in the same way.

> **Worked example 8.2: changing one requirement**
>
> Raise the rebound requirement from an average of 8 to an average of 9, so the total must be at least 45. Re-ranking all teams: only **36** teams are now feasible, the best total is **99** points per game, and the best team is $\{5, 10, 12, 16, 19\}$. It uses player 16, the best rebounder in the data (16 per game) but a poor scorer (3 points). One extra rebound per player on average costs 17 points of scoring, from 116 to 99.

<!-- visual:i8-1 -->

The interactive above lets you move the thresholds and watch the optimal team, its value, and the number of feasible teams change. Notice how the feasible set shrinks, and how the optimal team may jump to quite a different set of players even for a small change of one number. That jumpiness is typical of discrete models. In a linear model a small change in a coefficient usually leaves the optimal vertex where it is, and the optimal value changes gradually.

## 8.6 Why integrality changes a linear model

### The relaxation

Take the same model and forget that the $x_j$ must be 0 or 1. Replace $x_j \in \{0,1\}$ by $0 \le x_j \le 1$. The result is a linear optimization model of the kind you solved in Chapter 7, called the **linear (programming) relaxation** of the binary model. Its feasible set contains every feasible team (a team is a corner point with all $x_j$ equal to 0 or 1), plus many fractional points.

### An upper bound

Two facts follow immediately for a maximisation problem.

> **Theorem 8.1 (bound from the relaxation)**
>
> Let $z_{\text{IP}}$ be the optimal value of a maximisation problem with integrality restrictions and $z_{\text{LP}}$ the optimal value of its relaxation. Assume the relaxation has an optimal solution. Then $z_{\text{IP}} \le z_{\text{LP}}$ (if no integer solution is feasible there is nothing to compare, and the statement is empty). If an optimal solution of the relaxation happens to satisfy the integrality restrictions, it is optimal for the original problem too.

**Proof.** Every feasible solution of the integer problem is also feasible for the relaxation, because the relaxation keeps every constraint and only widens $x_j \in \{0,1\}$ to $0 \le x_j \le 1$. The best value over a larger set is at least as good as the best value over a subset, so $z_{\text{LP}} \ge z_{\text{IP}}$. For the second statement, suppose an optimal solution $x^\ast$ of the relaxation is integral. Then it is feasible for the integer problem and has value $z_{\text{LP}}$. No integer solution can do better than $z_{\text{LP}}$ by the first statement, so $x^\ast$ is optimal. ∎

For the Dream Team the relaxation has the optimal value **119**, and one optimal solution has $x_5 = x_{10} = x_{13} = x_{19} = 1$, $x_{12} = 0.75$ and $x_{18} = 0.25$ (zero elsewhere). It is "three-quarters of player 12 and a quarter of player 18". The value is $20 + 25 + 24 + 21 + 0.75 \cdot 30 + 0.25 \cdot 26 = 90 + 22.5 + 6.5 = 119$, and the constraints are satisfied, for instance rebounds $5 + 5 + 10 + 11 + 0.75 \cdot 8 + 0.25 \cdot 12 = 31 + 6 + 3 = 40$. By Theorem 8.1 no team can score more than 119; the true optimum is 116. The difference of 3 points is the **integrality gap** of this instance.

### Rounding is not a method

The tempting idea: solve the easy relaxation and round. Round the fractions to the nearest integer: $x_{12} = 0.75 \to 1$ and $x_{18} = 0.25 \to 0$ gives the team $\{5, 10, 12, 13, 19\}$, with 120 points. This is above the upper bound 119?! That is not a contradiction: it means the team must be infeasible. Indeed its rebounds are $5 + 5 + 8 + 10 + 11 = 39 < 40$. Rounding the other way, $x_{12} \to 0$ and $x_{18} \to 1$, gives the optimal team $\{5, 10, 13, 18, 19\}$ here; but nothing in the relaxation told us which direction to pick, and in general neither direction may work. In larger models, rounding can produce solutions that violate constraints, or feasible ones far from optimal, and the number of ways to round $k$ fractional variables is $2^k$.

> **Worked example 8.3: a small model in which rounding is wrong by a lot**
>
> A company may fund any of four projects A, B, C, D with costs 5, 7, 4, 3 (in millions) and values 8, 11, 6, 4, with a budget of 14. With a single budget constraint, the relaxation is solved by filling the budget in order of value per cost (a standard fact: swapping budget from a lower-ratio project to a higher-ratio one never lowers the value, until the better project is full). A has $8/5 = 1.6$, B has $11/7 \approx 1.571$, C has $6/4 = 1.5$ and D has $4/3 \approx 1.33$. Take A and B in full (cost 12), leaving 2 of budget, which buys half of C (cost 2 of 4). The relaxation's value is $8 + 11 + 0.5 \cdot 6 = 22$.
>
> Round C up to 1: the cost is $5 + 7 + 4 = 16 > 14$, infeasible. Round C down to 0: projects A and B, value 19. But listing all 16 subsets shows the true best is $\{B, C, D\}$, cost $7 + 4 + 3 = 14$, value $11 + 6 + 4 = 21$, which does not contain A at all. The relaxation said "A is the best-value project, take all of it", and the optimal integer plan leaves it out.

The lesson: the integer optimum is not near the relaxation's solution in the sense of which variables are used, even though the *value* is near (21 against 22).

### No shadow prices from a discrete model

In a linear model, the optimal value changes with a right-hand side along straight-line pieces, and on each piece the slope is the shadow price. In the knapsack above, raise the budget from 14 to 15: the best set becomes $\{A, B, D\}$ at cost 15 and value 23, a jump of 2 for one unit of budget. Raise it from 15 to 16: $\{A, B, C\}$ costs 16 and has value 25, a jump of 2 again. But some one-unit increases add nothing at all (Section 8.8 shows a staircase). The value as a function of the budget is a *step function* with no single slope, which is why Lecture 17's phrase about learning to "make sense" of a discrete solution matters: you cannot read a shadow price from the output and must instead re-solve for each scenario.

## 8.7 How discrete problems are solved: the idea of branch and bound

Why not list all the teams, as we did? Because the count $2^n$ explodes: with 60 binary variables a computer that tests a billion candidates per second would need about 36 years. The course does not ask you to implement a solver, only to see how the problem is "illustrated" in Lecture 16 and why it is harder than linear optimization. The idea is simple enough to follow on a small example.

**Branch and bound** repeats three moves.

1. **Bound.** Solve the relaxation of the current sub-problem. By Theorem 8.1 its value is an upper bound on every integer solution inside that sub-problem.
2. **Branch.** If some variable $x_j$ comes out fractional, split the sub-problem in two: one copy with $x_j = 1$ and one with $x_j = 0$. Every integer solution falls into exactly one copy.
3. **Prune.** Discard a sub-problem if it is infeasible, if its relaxation is integral (record it as a candidate), or if its bound cannot beat the best integer solution already known (the incumbent).

When all values are whole numbers, a bound such as 21.67 can be rounded *down* to 21, because no integer solution in that branch can score above 21.

> **Worked example 8.4: branch and bound on the four projects**
>
> Use the data of Worked example 8.3 (maximise $8A + 11B + 6C + 4D$ subject to $5A + 7B + 4C + 3D \le 14$, binary). Each node solves the relaxation of its sub-problem.
>
> - Root: relaxation $A = 1, B = 1, C = 0.5, D = 0$, bound 22. Branch on $C$.
> - $C = 1$: the best fractional plan is $A = 1$, $B = 5/7$, bound $8 + 6 + 11 \cdot 5/7 = 21.857$. Branch on $B$.
> - $C = 1, B = 1$: the budget left is $14 - 11 = 3$, which buys $A = 0.6$: bound $11 + 6 + 4.8 = 21.8$. Branch on $A$. With $A = 1$ the cost is 16, infeasible. With $A = 0$ we get $B = C = 1$ and $D = 1$ (cost 14), integral, value 21. It becomes the incumbent.
> - $C = 1, B = 0$: the best is $A = 1, C = 1, D = 1$, cost 12, value 18, integral but worse than 21.
> - $C = 0$: relaxation $A = B = 1$, $D = 2/3$, bound $19 + 2.67 = 21.67$. Rounded down it is 21, which cannot beat the incumbent 21: **pruned**.
>
> Only 7 relaxations were solved, not the 16 subsets, and the answer is the incumbent: $\{B, C, D\}$ with value 21. Every pruned branch was removed with a *proof* that it could not contain a better solution.

<!-- visual:f8-2 -->

The figure draws this search tree. The value at the top of each node is its relaxation bound. Notice how fast the bounds tighten along a branch and how a single incumbent can remove a whole half of the tree. On large models the pruning is what makes the search feasible; but there is no guarantee. In the worst case the tree can still grow exponentially, which is the honest reason integer problems are harder than linear ones: for linear optimization there are methods whose running time is well-behaved in practice, whereas for discrete models the effort can depend dramatically on the model's structure. (This is an intuition, not a theorem we prove here.)

## 8.8 The capstone: reading a discrete model without solving it

### What the course asks

Homework 7 ends with the case "International Industries, Inc.", at the end of Chapter 9 of the course textbook. The assignment says to read it and be ready to discuss it in class, and states plainly that you "do NOT need to build or solve the model". The lecture list describes the class discussion (Lecture 17, "Strategic Investment Management") as showing how to make sense out of the solution of a discrete optimization model and use the model to make more informed decisions.

The text of the case is not part of the retained materials, so I will not describe its facts, numbers or the textbook's model. What I can do honestly is describe the *skill* the assignment trains, and practise it on an original example, marked clearly as beyond the course.

### Questions to ask of any discrete model

When a model's output is "fund projects 1, 3, 5", ask:

1. **What is each binary variable, exactly?** (Fund project $j$ in full, this year.)
2. **Which requirements are physical and which are policy?** A budget may be fixed by the world, a rule such as "no two projects in the same region" by a manager who could change it.
3. **What does each rule cost?** Re-solve with the rule removed, as in Section 8.5, and report the change in value.
4. **How fragile is the answer?** Change a budget, a cost, a value, by a few percent and see whether the chosen set changes.
5. **Are there ties or near-ties?** The Dream Team had two optimal teams. A tie means the model is indifferent and other criteria should decide.
6. **How large is the gap to the relaxation?** A small gap means that the best possible improvement from any better plan is small.
7. **What is the model *not* saying?** Uncertainty in the inputs, interactions between projects that were not modelled, and benefits that were not measured.

### Beyond the course: a capital-budgeting illustration

*This example is author-created. It is not the International Industries case.* A firm has six candidate projects with costs and net present values (NPV) in millions:

| Project | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Cost | 40 | 30 | 25 | 20 | 35 | 15 |
| NPV | 52 | 38 | 30 | 22 | 45 | 16 |

Rules: project 3 needs project 1 ($x_3 \le x_1$) and projects 4 and 5 are alternatives for the same site ($x_4 + x_5 \le 1$). The objective is total NPV, $\sum_j v_j x_j$, subject to $\sum_j c_j x_j \le B$ for the budget $B$.

At $B = 100$ the best plan is projects $\{1, 3, 5\}$ with cost $40 + 25 + 35 = 100$ and NPV $52 + 30 + 45 = 127$. The relaxation *without* the two rules has value $128.67$, with project 2 only 5/6 funded, so the integer answer with the rules is about 1.7 below this upper bound.

Now vary the budget. The best NPV as a function of $B$ is:

| Budget | 60 | 70 | 80 | 90 | 100 | 110 | 120 | 125 | 130 |
|---|---|---|---|---|---|---|---|---|---|
| Best NPV | 74 | 90 | 99 | 113 | 127 | 136 | 151 | 151 | 165 |

Between 120 and 125 the extra 5 million buys nothing, because no new combination fits; between 125 and 130 it buys 14. Moving a budget by the same amount changes the value by wildly different amounts depending on where you start.

<!-- visual:f8-3 -->

For a discussion, this staircase is the headline. A manager asking "what is an extra million worth?" gets the honest answer "it depends on where we are, and it may be nothing", and the useful figure is the *next step*: the amount of money needed to reach the next higher plateau and what it buys. That is the sort of statement a discrete model can support and that a mere "the optimal plan is {1, 3, 5}" cannot.

## 8.9 Assumptions and limitations

- **Linearity of the pieces.** Totals are sums over chosen options. This ignores interaction between players (chemistry, complementary skills) or between projects, unless you add variables for them, as in the product construction of Section 8.2.
- **Fixed data.** Points per game and NPVs are treated as certain. In reality, they are estimates, and the earlier chapters of this book on probability and regression are the tools for putting error bars on them. A discrete optimum can be sensitive to the data, as the jumps in 8.5 and 8.8 show.
- **Hard thresholds.** "Average height at least 78 inches" treats 77.8 as failing. A team with 77.8 may be better than the optimal one in every other respect. The model is as precise as its rules are.
- **Constraint values here are the author's.** Everything in Sections 8.4 to 8.6 about the Dream Team beyond the data table depends on my chosen thresholds, and the results (116, 119, 322 teams) are results *for this model*, not facts about the course's textbook problem.
- **Enumeration does not scale.** Listing all teams was possible for $\binom{20}{5}$. Real models use branch and bound or related methods inside solvers.

## 8.10 Exercises

Unless stated otherwise, "the Dream Team model" means the model of Section 8.4 with its nine requirements. Exercises 3 and 8 use the player table of Section 8.3, and Exercises 10, 11 and 15 use the six projects of Section 8.8.

1. **(Concept)** Let $x_1, \ldots, x_5$ be binary. Write one linear constraint for each statement: (a) at most 2 of the five are 1; (b) exactly one of $x_3$, $x_4$ is 1; (c) if $x_1 = 1$ then $x_2 = 1$; (d) $x_5$ may be 1 only if both $x_1$ and $x_2$ are 1; (e) at least one of $x_1, x_2, x_3$ is 1. Check each by listing the cases.
2. **(Computation)** How many five-player teams from the 20 players (a) contain both players 12 and 18, (b) satisfy locker-room rule A alone, (c) contain at least two of the six ball handlers 1, 2, 3, 4, 5, 10?
3. **(Computation)** Check the team $\{3, 10, 11, 13, 18\}$ against all nine requirements of the Dream Team model, and report its total points. Then say whether it would still be feasible if the assist requirement were raised to an average of 6.
4. **(Computation)** Maximise $7A + 9B + 5C + 6D$ subject to $4A + 6B + 3C + 5D \le 11$ with $A, B, C, D$ binary. List the feasible subsets, find the optimum, solve the relaxation, and show what rounding it does.
5. **(Proof)** Prove that for binary $x$, $y$ the constraints $z \le x$, $z \le y$, $z \ge x + y - 1$, $z \ge 0$ force $z = xy$.
6. **(Derivation)** Variables $x, y$ are integers from 0 to 10, and at least one of $3x + 2y \le 12$ or $x + 3y \le 9$ must hold. (a) Find the smallest valid big-M constants $M_1, M_2$. (b) Write the constraints with a binary $w$. (c) Test the points $(5, 2)$, $(4, 1)$, $(2, 3)$ and $(10, 10)$.
7. **(Application)** Two products share 60 hours of labour. Product A earns 5 per unit, uses 1 hour per unit, can make at most 30 units, and needs a setup costing 60. Product B earns 12 per unit, uses 2 hours per unit, can make at most 20 units, and needs a setup costing 100. Formulate with binary setup variables, find the best plan by considering the four setup combinations, and find the setup cost of A above which A should not be opened.
8. **(Computation, with a computer)** In the Dream Team model change only the assist requirement to an average of at least 6 (a total of at least 30). Find the optimal team and total, and count the feasible teams.
9. **(Concept)** (a) State and prove the bound result for a minimisation problem. (b) A solver reports a relaxation bound of 119 and a feasible Dream Team with 116 points. What is the greatest improvement any other team could offer, in points and as a percentage of 116?
10. **(Computation)** With the rules $x_3 \le x_1$ and $x_4 + x_5 \le 1$, find the best funding plan at budget $B = 90$. Is it unique? Which plan ties it if the rules are ignored?
11. **(Concept and computation)** Find the best NPV at budgets 120, 125 and 130 for the projects of Section 8.8. Explain why the shadow-price idea breaks down, and find the smallest budget at which the best NPV exceeds its value at 125.
12. **(Proof)** Show that the relaxation of "choose exactly $k$ of $n$ items to maximise $\sum p_j x_j$" with only the constraints $\sum x_j = k$ and $0 \le x_j \le 1$ is solved by an integral vector, namely taking the $k$ largest $p_j$. Apply it to the Dream Team, with $k = 5$, to see what the unconstrained best team scores.
13. **(Application)** Three tasks must be given to three people, one task each. The cost of giving task $j$ to person $i$ is the entry in row $i$, column $j$ of $\begin{bmatrix} 9 & 2 & 7\\ 6 & 4 & 3\\ 5 & 8 & 1\end{bmatrix}$. Formulate with binary $x_{ij}$ and find the cheapest assignment.
14. **(Concept)** True or false, with a reason: (a) for a maximisation problem, the relaxation's optimal value is never smaller than the integer optimum; (b) rounding the relaxation's solution always gives a feasible plan; (c) a binary model has exactly one optimal solution; (d) adding a constraint to a maximisation model can raise its optimal value; (e) a binary model with $n$ variables has $2^n$ feasible solutions.
15. **(Application, case-discussion skills)** A manager is told "fund projects 1, 3 and 5 at budget 100". Using the projects of Section 8.8, give numerical answers to: (a) what do the two rules cost at budgets 100 and 125? (b) how much NPV is lost at budget 95 relative to 100? (c) what is the integrality gap at 100, taking the relaxation without the rules?
16. **(Computation)** Run branch and bound by hand on the data of Exercise 4 (branch on the first fractional variable in the order $A, B, C, D$, try 1 before 0, round bounds down). List every relaxation, say which nodes are infeasible, integral or pruned, and count the relaxations solved.

### Solutions

> **Solution 8.1**
>
> (a) $x_1 + x_2 + x_3 + x_4 + x_5 \le 2$. (b) $x_3 + x_4 = 1$. (c) $x_1 \le x_2$. (d) $x_5 \le x_1$ and $x_5 \le x_2$. (e) $x_1 + x_2 + x_3 \ge 1$.
>
> Checks: (b) the pairs $(0,0)$ and $(1,1)$ give sums 0 and 2, excluded; $(0,1)$ and $(1,0)$ give 1. (c) only $(x_1, x_2) = (1, 0)$ gives $1 \le 0$, false, which is the one forbidden case. (d) if $x_5 = 1$ both inequalities force $x_1 = x_2 = 1$; if $x_5 = 0$ they read $0 \le x_1$, $0 \le x_2$, always true. (e) the sum is 0 only when all three are 0.

> **Solution 8.2**
>
> (a) Fix players 12 and 18 and choose the other 3 players from the remaining 18: $\binom{18}{3} = 816$.
>
> (b) Rule A allows every team except those containing both: $15\,504 - 816 = 14\,688$.
>
> (c) Count the complement. Teams with no handler: choose 5 of the other 14 players, $\binom{14}{5} = 2002$. Teams with exactly one handler: $6 \cdot \binom{14}{4} = 6 \cdot 1001 = 6006$. So at least two: $15\,504 - 2002 - 6006 = 7496$.

> **Solution 8.3**
>
> Heights: $76 + 76 + 82 + 87 + 86 = 407 \ge 390$. Rebounds: $3 + 5 + 10 + 10 + 12 = 40 \ge 40$ (just met). Assists: $12 + 5 + 6 + 2 + 5 = 30 \ge 20$. Defence: $8 + 8 + 9 + 9 + 10 = 44 \ge 40$. Handlers: players 3 and 10 give 2, meeting the minimum. Rule A: player 12 is absent. Rule B: player 17 is absent. The team is feasible and scores $19 + 25 + 20 + 24 + 26 = 114$.
>
> With an assist average of at least 6 the total needed is 30, and the team has exactly 30, so it remains feasible.

> **Solution 8.4**
>
> Subset costs and values (cost, value): $\{A\}$ (4, 7); $\{B\}$ (6, 9); $\{C\}$ (3, 5); $\{D\}$ (5, 6); $\{A, B\}$ (10, 16); $\{A, C\}$ (7, 12); $\{A, D\}$ (9, 13); $\{B, C\}$ (9, 14); $\{B, D\}$ (11, 15); $\{C, D\}$ (8, 11). Every three-element subset costs at least $4 + 6 + 3 = 13 > 11$, so none is feasible. The best is $\{A, B\}$ with value 16.
>
> Relaxation: value per cost is $7/4 = 1.75$ (A), $5/3 \approx 1.667$ (C), $9/6 = 1.5$ (B), $6/5 = 1.2$ (D). Take A and C (cost 7), then $4/6 = 2/3$ of B: value $7 + 5 + 6 = 18$.
>
> Rounding $B = 2/3$ up gives $\{A, B, C\}$ with cost 13 > 11, infeasible. Rounding down gives $\{A, C\}$ with value 12, which is 4 below the optimum 16, and the optimal plan uses B and not C.

> **Solution 8.5**
>
> There are four cases. $(x, y) = (0, 0)$: $z \le 0$ and $z \ge 0 + 0 - 1 = -1$ together with $z \ge 0$ give $z = 0 = xy$. $(0, 1)$: $z \le 0$ and $z \ge 0$ give $z = 0$. $(1, 0)$: $z \le 0$ and $z \ge 0$ give $z = 0$. $(1, 1)$: $z \le 1$ and $z \ge 1 + 1 - 1 = 1$ give $z = 1$. In each case $z = xy$. ∎

> **Solution 8.6**
>
> (a) The largest possible value of $3x + 2y - 12$ over $0 \le x, y \le 10$ is $30 + 20 - 12 = 38$, so $M_1 = 38$. The largest of $x + 3y - 9$ is $10 + 30 - 9 = 31$, so $M_2 = 31$.
>
> (b) $3x + 2y \le 12 + 38 w$ and $x + 3y \le 9 + 31(1 - w)$, $w \in \{0, 1\}$.
>
> (c) $(5, 2)$: $3x + 2y = 19$ and $x + 3y = 11$. With $w = 0$ we need $19 \le 12$, false; with $w = 1$ we need $11 \le 9$, false. Infeasible, as it should be, since neither original constraint holds. $(4, 1)$: $3x + 2y = 14 > 12$ but $x + 3y = 7 \le 9$; take $w = 1$: $14 \le 50$ and $7 \le 9$. Feasible. $(2, 3)$: $3x + 2y = 12 \le 12$; take $w = 0$: second reads $11 \le 40$. Feasible. $(10, 10)$: values 50 and 40; $w = 0$ fails the first, $w = 1$ fails the second. Infeasible.
>
> Reason in general: with $w = 0$ the second constraint reads $x + 3y \le 40$, which holds for every point in the box by the choice of $M_2$, so only the first is active; symmetrically for $w = 1$.

> **Solution 8.7**
>
> Variables: $a, b \ge 0$ units, $y_A, y_B \in \{0, 1\}$. Maximise $5a + 12b - 60 y_A - 100 y_B$ subject to $a + 2b \le 60$, $a \le 30 y_A$, $b \le 20 y_B$.
>
> $(y_A, y_B) = (0, 0)$: profit 0. $(1, 0)$: $a = 30$, profit $150 - 60 = 90$. $(0, 1)$: $b = 20$, profit $240 - 100 = 140$. $(1, 1)$: B earns 6 per labour hour against 5 for A, so fill B first: $b = 20$ (40 hours), then $a = 20$ with the remaining 20 hours; profit $240 + 100 - 160 = 180$. Best: open both, profit 180.
>
> With B open at its cap, A adds revenue $5 \cdot 20 = 100$ and costs its setup $F_A$. Opening A pays only if $F_A < 100$; at $F_A = 99$ opening both gives 141 against 140 for B alone, and at $F_A = 101$ it gives 139.

> **Solution 8.8**
>
> By enumeration (a short program or spreadsheet solver): the optimum is **114** points, with team $\{3, 10, 11, 13, 18\}$ (the team of Exercise 3), and **121** teams are feasible. Raising the assist requirement from 4 to 6 lowers the best total from 116 to 114.

> **Solution 8.9**
>
> (a) For a minimisation problem, $z_{\text{LP}} \le z_{\text{IP}}$, and an integral relaxation optimum is optimal. Proof: every integer-feasible point is feasible for the relaxation, so the relaxation minimises over a larger set, and the minimum over a larger set is no larger. If the relaxation's optimal solution is integral, it is feasible for the integer problem with value $z_{\text{LP}} \le z_{\text{IP}}$, so equality holds. ∎
>
> (b) No team can exceed 119, so no team can improve on 116 by more than 3 points, which is $3 / 116 \approx 2.6$ percent. Any better team is at most 3 points away, so the 116-point team is certified as within 2.6 percent of the best possible.

> **Solution 8.10**
>
> Enumerating the subsets with cost at most 90 that obey the rules, the best has NPV **113**: projects $\{1, 5, 6\}$ with cost $40 + 35 + 15 = 90$ and NPV $52 + 45 + 16 = 113$. It is unique under the rules. Without the rules, $\{2, 3, 5\}$ (cost $30 + 25 + 35 = 90$, NPV $38 + 30 + 45 = 113$) ties it, but that plan includes project 3 without project 1, which the rule $x_3 \le x_1$ forbids.

> **Solution 8.11**
>
> Best NPV: 151 at 120, 151 at 125, 165 at 130. The extra 5 from 120 to 125 buys nothing, and the extra 5 from 125 to 130 buys 14. A shadow price would be a single slope $\Delta \text{value} / \Delta \text{budget}$; here it is 0 on one interval and 2.8 on the next, and in between there is no useful slope at all.
>
> Smallest budget with a higher value than 151: the plan $\{1, 2, 3, 5\}$ costs 130 and is worth 165. Checking the other plans with value above 151 shows that none costs less than 130, so the answer is 130, 5 above 125.

> **Solution 8.12**
>
> Let $t$ be the $k$-th largest value among $p_1, \ldots, p_n$ and $x$ any feasible relaxation vector. Since $\sum x_j = k$,
>
> $\sum_j p_j x_j = t k + \sum_j (p_j - t) x_j$.
>
> If $p_j > t$ the term $(p_j - t) x_j \le p_j - t$ because $x_j \le 1$; if $p_j \le t$ the term is $\le 0$ because $x_j \ge 0$. So $\sum_j p_j x_j \le tk + \sum_{p_j > t} (p_j - t)$, and the right side equals the sum of the $k$ largest $p_j$ (those above $t$ plus enough copies of $t$ to make $k$ items). The vector with 1 on those items attains it. ∎
>
> For the Dream Team the largest points are 30 (player 12), 27 (17), 26 (18), 25 (10) and 24 (13): $132$. This is the best total *ignoring* requirements 2 to 8; with them the best is 116.

> **Solution 8.13**
>
> Variables $x_{ij} \in \{0, 1\}$ ($x_{ij} = 1$ if person $i$ takes task $j$). Minimise $\sum_{i,j} c_{ij} x_{ij}$ subject to $\sum_j x_{ij} = 1$ for each person $i$ and $\sum_i x_{ij} = 1$ for each task $j$. The six assignments (person 1, 2, 3 get tasks): $(1, 2, 3)$ costs $9 + 4 + 1 = 14$; $(1, 3, 2)$ costs $9 + 3 + 8 = 20$; $(2, 1, 3)$ costs $2 + 6 + 1 = 9$; $(2, 3, 1)$ costs $2 + 3 + 5 = 10$; $(3, 1, 2)$ costs $7 + 6 + 8 = 21$; $(3, 2, 1)$ costs $7 + 4 + 5 = 16$. Cheapest: person 1 takes task 2, person 2 takes task 1, person 3 takes task 3, total cost 9.

> **Solution 8.14**
>
> (a) True: Theorem 8.1. (b) False: Section 8.6 shows nearest rounding giving an infeasible team (39 rebounds, below the required 40), and Exercise 4 shows rounding up infeasible. (c) False: the Dream Team has two optimal teams. (d) False: a new constraint can only remove feasible plans, so the maximum cannot rise. (e) False: $2^n$ is the number of candidate points; the constraints remove most (322 of $2^{20}$ here, or of 15 504 five-player teams).

> **Solution 8.15**
>
> (a) At budget 100 the best with the rules is 127 and the best without them is also 127, so the rules cost nothing. At budget 125 the best with the rules is 151 and without them 157 (projects 1, 2, 4, 5, cost $40 + 30 + 20 + 35 = 125$, NPV $52 + 38 + 22 + 45 = 157$), so the rules cost 6.
>
> (b) At budget 95 the best NPV is 120 (projects 1, 2, 3), so 7 is lost against 127.
>
> (c) The relaxation without the rules is 128.67, so the gap to 127 is about 1.67, or 1.3 percent of 127.
>
> These are the kind of questions that make sense of a discrete solution: what a rule costs depends on the budget, and the gap says how much improvement is theoretically left.

> **Solution 8.16**
>
> Relaxations, in the order solved:
>
> - Root: $A = 1, C = 1, B = 2/3$, bound 18. Branch on $B$.
> - $B = 1$: $A = 1$, $C = 1/3$, bound $17.67$. Branch on $C$.
> - $B = 1, C = 1$: $A = 1/2$, bound 17.5. Branch on $A$.
> - $B = C = 1, A = 1$: cost 13, infeasible.
> - $B = C = 1, A = 0$: $D = 0.4$, bound 16.4. Branch on $D$.
> - $B = C = 1, A = 0, D = 1$: cost 14, infeasible.
> - $B = C = 1, A = D = 0$: integral, value 14; incumbent 14.
> - $B = 1, C = 0$: $A = 1$, $D = 0.2$, bound 17.2. Branch on $D$.
> - $B = 1, C = 0, D = 1$: $B = D = 1$, cost 11, integral, value 15; incumbent 15.
> - $B = 1, C = 0, D = 0$: $A = B = 1$, value 16, integral; incumbent 16.
> - $B = 0$: $A = C = 1$, $D = 0.8$, bound $12 + 4.8 = 16.8$, rounded down 16, which cannot beat the incumbent 16: pruned.
>
> That is 11 relaxations, 2 of them infeasible. The answer is $\{A, B\}$ with value 16, matching Exercise 4. Different branching orders give different trees but the same optimum.

## 8.11 Summary

Discrete decisions are modelled with binary variables $x_j \in \{0, 1\}$ and integer variables, and then everything you need is linear: sums count, weighted sums total, inequalities express rules such as "not both", "if-then", and "at most $k$", and constraints like $x \le M y$ link switches to quantities. The Dream Team data supports a selection model with eight constraints, in which an original set of thresholds gives an optimum of 116 points with two tied teams out of 322 feasible ones.

Dropping integrality gives a linear relaxation whose value is an upper bound (Theorem 8.1) but whose solution cannot simply be rounded. Branch and bound combines relaxations, splitting and pruning to avoid enumerating every combination. Because the value of a discrete optimum moves in steps with the data, reading a discrete solution means asking what each rule costs, how fragile the answer is, and what the next step up would buy.

- Binary variable: 1 for yes, 0 for no. A sum of binaries counts.
- "If $i$ then $j$" is $x_i \le x_j$. "Not both" is $x_i + x_j \le 1$. A fixed charge is $x \le My$.
- Relaxation value is a bound; an integral relaxation optimum is optimal; rounding is not a method.
- Branch and bound: bound, branch, prune.
- No shadow prices in discrete models: re-solve under scenarios and look for plateaus.
- For the capstone case, the skill is to interpret the answer, not to compute it.

## Sources

- [MIT OpenCourseWare, 15.060 Data, Models, and Decisions, Fall 2014](https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/)
- Homework 7: Discrete Optimization (assignment sheet: Exercise 9.3 parts (a) and (b), the National Basketball Dream Team problem, and the International Industries, Inc. reading), and the Homework 7 Dream Team Spreadsheet (the player data table of Section 8.3).
- Lecture summaries for Lecture 16 (Introduction to Discrete Optimization) and Lecture 17 (International Industries Case: Strategic Investment Management), and the course readings page (Bertsimas and Freund, Data, Models, and Decisions, Chapter 9, Sections 9.1-9.4).
- The textbook pages 476-478, Exercise 9.3 and the International Industries case text were not available. The model constraints, the capital-budgeting example, the branch-and-bound examples and all exercises are the author's own, and every number in them is recomputed in the verification script. Exercise 6 and Section 8.2's modelling devices (fixed charge, either-or, product) are standard integer-programming constructions, presented as supplementary material.
