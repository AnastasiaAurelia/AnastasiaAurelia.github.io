## 1.1 A decision you cannot settle by intuition

A workshop has a fixed number of hours, a fixed amount of material and a list of things it could make. Each product earns a different profit and eats a different share of each scarce resource. How many of each should it make this week?

Trying a few plans by hand gets you somewhere, but it never tells you whether a better plan exists. A hospital choosing staff schedules, an airline assigning crews, a refinery blending fuels and a fund manager choosing stocks all face the same shape of problem. The number of possible plans is enormous, and the plan that looks sensible is rarely the best one.

*Optimization* is the discipline of stating such a decision precisely enough that a computer can search all plans at once. This course, MIT 15.053 *Optimization Methods in Management Science* (Spring 2013), is mostly about one very well-behaved class of optimization problems, the *linear programs*. Lecture 1 introduces the idea, and Lecture 2 shows how many different management problems fit it.

This chapter is about the first, and in practice the hardest, skill: **modeling**. Before any algorithm runs, a person has to translate a messy situation into three things: what can be chosen, what is being maximized or minimized, and what limits the choices. The later chapters of this book study how to solve the resulting model. Here we learn to write it down correctly, in three forms:

- as a fully written-out list of equations and inequalities;
- in *algebraic form*, with indices, sums and data tables, so that the same model can describe a problem with four variables or four million;
- in a spreadsheet, where a solver program does the searching.

We also learn to recognize when a problem is *not* linear, and which non-linear problems can still be rewritten as linear ones. That distinction decides whether the efficient methods of the following chapters apply at all.

## 1.2 The three ingredients of a model

### Max and the pie contest

Lecture 1 starts with a toy problem. Max is in a pie-eating contest that lasts one hour. A torte takes him 2 minutes to eat and an apple pie takes 3 minutes. A torte scores 4 points and a pie scores 5. What should he eat to score as many points as possible?

Guessing is easy but unreliable. Pies score more per item, but tortes are quicker, so it is not obvious which wins. The problem has three parts, and every optimization model has the same three.

**Decision variables.** These are the quantities you control, chosen so that their values completely describe a plan. Let

$$
x = \text{number of tortes Max eats}, \qquad y = \text{number of pies Max eats}.
$$

Everything else (time used, points scored) is *calculated* from $x$ and $y$. If you can think of a decision that the variables cannot express, the variables are incomplete.

**Objective function.** This is the single number used to rank plans, which you want to maximize or minimize. Here it is the score:

$$
z = 4x + 5y .
$$

The letter $z$ is the usual name for the objective value. Both coefficients are *per-unit* contributions: a torte adds 4 points, a pie adds 5.

**Constraints.** These are the limits on the variables. The hour is 60 minutes, and eating $x$ tortes and $y$ pies takes $2x + 3y$ minutes, so

$$
2x + 3y \le 60 .
$$

There is also a constraint nobody wrote down because it is obvious to a human and invisible to a computer: Max cannot eat a negative number of pies. The **non-negativity constraints** $x \ge 0$ and $y \ge 0$ must be stated.

Putting the three parts together gives the model:

$$
\begin{aligned}
\text{maximize}\quad & z = 4x + 5y\\
\text{subject to}\quad & 2x + 3y \le 60\\
& x \ge 0,\ y \ge 0 .
\end{aligned}
$$

### Feasible and optimal

A choice of values for all the decision variables is called a **solution**. A solution is **feasible** if it satisfies every constraint, and **infeasible** otherwise. An **optimal solution** is a feasible solution with the best objective value among all feasible ones.

Test two plans. Eating 10 tortes and 10 pies takes $2(10) + 3(10) = 50$ minutes, so it is feasible, and scores $4(10) + 5(10) = 90$. Eating 10 tortes and 15 pies takes $20 + 45 = 65$ minutes, which exceeds 60, so it is infeasible however many points it would earn. Lecture 1 states that the optimal plan is 30 tortes and no pies, for $z = 120$ points. Let us check that claim, because it can be proved in two lines.

> **Worked example 1.1: certifying that Max's plan is optimal**
>
> Take any feasible $(x, y)$. Rewrite the score by adding and subtracting $y$:
>
> $4x + 5y = 2(2x + 3y) - y .$
>
> Feasibility gives $2x + 3y \le 60$, and $y \ge 0$ gives $-y \le 0$. So $4x + 5y \le 2(60) - 0 = 120$ for every feasible plan.
>
> The plan $(x, y) = (30, 0)$ is feasible ($2 \cdot 30 + 0 = 60$) and scores exactly $4 \cdot 30 = 120$. A plan that reaches an upper bound that no plan can beat is optimal. Moreover the bound is tight only if $y = 0$ and $2x + 3y = 60$, so $(30, 0)$ is the *only* optimal plan.
>
> Intuition behind the numbers: a torte scores $4/2 = 2$ points per minute and a pie scores $5/3 \approx 1.67$ points per minute. With one scarce resource (time), spend all of it on the best rate.

The identity $4x + 5y = 2(2x + 3y) - y$ is not magic. It is a first glimpse of *duality*, where one proves a plan optimal by combining the constraints. Later chapters of this book develop it systematically. For now, remember the pattern: an optimality proof is a combination of constraints that bounds the objective.

The figure shows Max's problem in the plane. Each point $(x, y)$ is a plan. The shaded triangle is the set of feasible plans, bounded by the axes and the line $2x + 3y = 60$. The dashed lines are *level lines* of the objective: every plan on one of them scores the same. Sliding the level line up and to the right increases the score until it last touches the triangle, and the last touching point is the optimum.

<!-- visual:f1-1 -->

> **Key idea: anatomy of an optimization model**
>
> 1. **Decision variables** completely describe a plan and are what you control.
> 2. The **objective function** converts a plan into one number to maximize or minimize.
> 3. **Constraints** are the conditions a plan must satisfy (inequalities or equalities), including non-negativity.
>
> A *feasible* solution satisfies all constraints; an *optimal* solution is the best feasible one.

### The general form

Lecture 1 writes the general optimization model with a vector of decision variables $\mathbf{x} = (x_1, \ldots, x_n)$ and functions $f, g_1, \ldots, g_m$ of $\mathbf{x}$:

$$
\begin{aligned}
\text{maximize}\quad & f(\mathbf{x})\\
\text{subject to}\quad & g_i(\mathbf{x}) \ge b_i \quad\text{for } i = 1, \ldots, m,\\
& \mathbf{x} \ge \mathbf{0} \quad\text{(typically, but not always)} .
\end{aligned}
$$

Here $b_i$ is a number (the *right-hand side* of constraint $i$). Constraints of the type $\le$ or $=$ fit the same pattern: $g_i(\mathbf{x}) \le b_i$ is $-g_i(\mathbf{x}) \ge -b_i$, and an equality is a pair of inequalities. Likewise, minimizing $f$ is maximizing $-f$. In the textbook shorthand "s.t." means "subject to". The course calls this general model a *non-linear program*; we meet it again in Section 1.10. Everything in this chapter is about the special case in which every function is linear.

## 1.3 What "linear" means

### Linear functions and linear programs

A **linear function** of the variables $x_1, \ldots, x_n$ is a weighted sum with fixed numerical weights (coefficients) $c_1, \ldots, c_n$:

$$
f(x_1, \ldots, x_n) = c_1 x_1 + c_2 x_2 + \cdots + c_n x_n = \sum_{j=1}^{n} c_j x_j .
$$

The expression $3x_1 + 4x_2 - 3x_4$ from Lecture 1 is an example (with $c_3 = 0$ and $c_j = 0$ for any further variables). The symbol $\sum_{j=1}^{n}$ means "add up the terms for $j = 1, 2, \ldots, n$". Each variable appears to the first power, once, multiplied by a constant. No variable is multiplied by another variable, divided into something, put in a power, or fed to a function such as $|\cdot|$ or $\sin$.

A **linear program (LP)** is an optimization model in which the objective is a linear function and each constraint is a linear equality or a linear inequality such as $3x_1 + 4x_2 - 3x_4 \ge 7$ or $x_1 - 2x_5 = 7$. The constant on the right-hand side is allowed; moving it across turns the constraint into "linear function $\ge 0$". Likewise, a constant added to the objective shifts every plan's score by the same amount and changes nothing about which plan is best, so we simply drop it.

Two further points from Lecture 1:

- LPs *typically* include non-negativity constraints, but a variable can be declared free (allowed to be negative) when the situation calls for it.
- **Strict inequalities are not permitted.** A constraint like $x > 0$ is not allowed in an LP. Reason: "minimize $x$ subject to $x > 0$" has no best plan. For every feasible $x$, the plan $x/2$ is feasible and better, so the smallest values approach 0 but never reach it. An optimal solution would not exist, and the algorithms we study rely on it existing. Use $x \ge 0$, or $x \ge \varepsilon$ for a small positive number such as $\varepsilon = 0.001$ if the situation really needs a gap.

### Linear or not?

The lecture drills this with small examples. The table collects the patterns you will meet. In every row, $x$ and $y$ are decision variables and everything else is a number.

| Expression | Linear? | Why |
|---|---|---|
| $3x - 2y$ | yes | weighted sum |
| $3x - 2y + 7$ | yes (affine) | a constant offset is harmless |
| $xy$ | no | product of two variables |
| $x^2$ | no | a power |
| $\lvert x \rvert$ | no | absolute value (a "kink" at 0) |
| $x / y$ | no | variable in the denominator |
| $\max\{x, y\}$ | no | has a kink where $x = y$ |
| $x > 3$ | not allowed | strict inequality |
| $x \ge 3$ | yes | non-strict inequality |

Lecture 1 offers three contrasting programs. "Maximize $x_1$ subject to $3x_1 + 4x_2 \ge 7$, $x_1 - 2x_5 = 7$, $\lvert x_1 \rvert \ge 0$" is **not** an LP, because of the absolute-value constraint. "Maximize $f(x, y) = xy$ subject to $x - y^2/2 \ge 10$, $3x - 4y \le 2$, $x \ge 0$, $y \ge 0$" is a **non-linear program**: both the objective and a constraint are non-linear. And "minimize $x$ subject to $x \ge 3$" is both a linear program and a (very simple) non-linear program, because linear functions are special cases of general ones.

A third family appears in the same lecture: an **integer program** is a linear program with the extra requirement that some or all variables take integer values. We use the term only to mark a boundary; the technique for integer programs is a later topic of the course.

### The assumptions hidden in linearity

Writing a contribution as $c_j x_j$ and adding contributions up quietly assumes three things about the real situation. Problem Set 1 states the first and third explicitly as assumptions its solutions make; the second is what the sum itself means.

- **Proportionality.** The effect of a variable on the objective or on a constraint is proportional to its level. Twice as many pies take twice the time and earn twice the points. This fails with quantity discounts (the price per unit drops after 100 units) or with start-up costs.
- **Additivity.** Total effects are the sum of the separate effects. The time for tortes and pies simply adds; eating tortes does not make pies take longer. This fails when products interact, for example when selling product A cannibalizes demand for product B.
- **Divisibility.** Variables may take any value in an interval, including fractions. The LP happily says "make 6.25 social-media ads". If you can only make whole numbers, the model is only an approximation, or an integer program.

These are assumptions about the *model*, not about the world, and an honest modeler asks whether they are good enough. Section 1.6 shows divisibility in action and Exercise 1.15 asks you to diagnose which assumption fails in given scenarios.

## 1.4 Product mix: David's Tool Corporation

### The problem

Lecture 1 and Tutorial 2 use a running example, David's Tool Corporation (DTC), whose motto is "We may be no Goliath, but we think big." DTC makes slingshot kits and stone shields. Making them uses three resources: stone gathering time, stone smoothing time and delivery time. The data are:

| | Slingshot kit | Stone shield | Hours available |
|---|---|---|---|
| Stone gathering time | 2 hours | 3 hours | 100 |
| Stone smoothing time | 1 hour | 2 hours | 60 |
| Delivery time | 1 hour | 1 hour | 50 |
| Demand (maximum sales) | 40 | 30 | |
| Profit per unit | 3 shekels | 5 shekels | |

How many kits and shields should DTC make to maximize profit? (The lecture slides leave the formulation blank for the class to fill in and say the problem will be solved in Lecture 3. We formulate it here and use a short argument to solve it.)

### Formulating, step by step

This is the standard three-step recipe from Lecture 1.

**Step 1: decision variables.** Let $K$ be the number of slingshot kits made and $S$ the number of stone shields made.

**Step 2: objective.** Each kit earns 3 shekels and each shield earns 5, so

$$
\text{maximize}\quad z = 3K + 5S .
$$

**Step 3: constraints.** Resource constraints follow one pattern: (hours per unit) times (units), summed over products, must not exceed the hours available. Gathering: $2K + 3S \le 100$. Smoothing: $K + 2S \le 60$. Delivery: $K + S \le 50$. Demand puts upper bounds on sales: $K \le 40$ and $S \le 30$. Finally $K, S \ge 0$.

The complete model is

$$
\begin{aligned}
\text{maximize}\quad & 3K + 5S\\
\text{subject to}\quad & 2K + 3S \le 100 \quad\text{(gathering)}\\
& K + 2S \le 60 \quad\text{(smoothing)}\\
& K + S \le 50 \quad\text{(delivery)}\\
& K \le 40 \quad\text{(kit demand)}\\
& S \le 30 \quad\text{(shield demand)}\\
& K, S \ge 0 .
\end{aligned}
$$

A good habit is to check the units of every constraint. In $2K + 3S \le 100$, the 2 is "hours per kit", $K$ is "kits", so $2K$ is hours; the 100 is hours. Every term has the same unit, so the constraint is meaningful. If a term would be in different units, there is an error.

Tutorial 2 observes that the five constraints fall into two kinds: the first three are *resource constraints*, which involve both products, and the last two are *bounds* on single variables.

### Solving it, and a proof

Because there are only two variables, we can find the best plan by looking at the corners of the feasible region. The region is the set of all $(K, S)$ that satisfy all constraints. Intersecting the constraint lines pairwise and keeping the feasible points gives five corners:

| Corner $(K, S)$ | Profit $3K + 5S$ | Which constraints meet there |
|---|---|---|
| $(0, 0)$ | 0 | the two axes |
| $(40, 0)$ | 120 | kit demand, $S = 0$ |
| $(40, 20/3)$ | $120 + 100/3 \approx 153.33$ | kit demand, gathering |
| $(20, 20)$ | 160 | gathering, smoothing |
| $(0, 30)$ | 150 | shield demand and smoothing, $K = 0$ |

The best corner is $(K, S) = (20, 20)$ with profit 160 shekels. Check feasibility: gathering $2(20) + 3(20) = 100 \le 100$; smoothing $20 + 40 = 60 \le 60$; delivery $20 + 20 = 40 \le 50$; demands $20 \le 40$ and $20 \le 30$.

Why is it enough to look at corners? That is a main theme of the next chapters, so for now accept it as a fact about LPs. What we can do right away is *prove* the answer with the same trick as in Worked example 1.1.

> **Worked example 1.2: DTC's optimum, with a certificate**
>
> Add the gathering and smoothing constraints: $(2K + 3S) + (K + 2S) = 3K + 5S$. The left side is exactly the profit! So for every feasible plan,
>
> $3K + 5S \le 100 + 60 = 160 .$
>
> The plan $(20, 20)$ is feasible and earns 160, so it is optimal.
>
> The same computation shows what is *scarce*. At $(20, 20)$, gathering and smoothing are used up completely ("binding" constraints). Delivery uses 40 of 50 hours, leaving 10 hours of **slack**, and the demand limits leave 20 and 10 units of slack. In fact the delivery constraint can never bind: it is *redundant*, and deleting it changes nothing. A one-line certificate in the same style proves this. Add the gathering constraint and the kit-demand constraint: $(2K + 3S) + K \le 100 + 40$, that is $3K + 3S \le 140$, so every plan that satisfies the other constraints already has $K + S \le 140/3 \approx 46.7 < 50$.

Slack is the leftover amount in an inequality: for $a \cdot x \le b$, the slack is $b - a \cdot x \ge 0$. Management reads slack as "this resource is not the bottleneck", so buying more of it would not help. How much more profit extra gathering time would buy is the subject of sensitivity analysis later in the course.

The figure shows DTC's feasible region, the five constraint lines and the optimum. Notice how the redundant delivery line sits entirely outside the region, and how the profit level line touches the region at the single corner $(20, 20)$.

<!-- visual:f1-2 -->

The interactive below lets you choose $K$ and $S$ yourself. It reports the profit, how much of each resource you use, whether any constraint is violated, and which constraints are tight. Try to beat 160 shekels. Then try moving along the gathering line away from $(20, 20)$ and watch smoothing run into its limit.

<!-- visual:i1-1 -->

### The product-mix pattern

DTC is an instance of a pattern that appears everywhere: **choose how much of each product to make, subject to limited resources and limited demand, to maximize profit**. The objective coefficients are the profit per unit of each product, and each resource contributes one constraint with one coefficient per product. Section 1.6 writes the pattern once in algebraic form so that it covers any number of products and resources.

## 1.5 Choosing the decision variables: one problem, three formulations

The same situation can be modeled with different decision variables. All correct choices give the same optimal profit, but some make the constraints much easier to write. Problem Set 1 of the course makes this point with a production problem solved three ways, and the exercise is worth doing on a fresh example.

### A pottery studio

A studio makes mugs, bowls and vases. If the whole working day were spent on one product, it could finish 400 mugs, or 250 bowls, or 100 vases. A week has 5 working days of 8 hours. The data are:

| | Mug | Bowl | Vase |
|---|---|---|---|
| Profit per piece | \$3 | \$5 | \$14 |
| Shelf space per 100 pieces | 6 units | 10 units | 30 units |
| Maximum weekly demand | 1500 | 1000 | 400 |
| Minimum weekly delivery (contract) | 600 | none | none |

The drying shelves provide 130 space units in total, and the week's output must sit on them before it ships. The goal is a weekly plan with maximum profit.

State the assumptions first (as the problem set does): time can be split between products in any proportion (divisibility), and output of a product is proportional to the time spent on it (proportionality).

### Formulation A: fractions of each day

Let $x_1, x_2, x_3$ be the fraction of each day spent on mugs, bowls and vases. In a week the studio makes $5 \cdot 400 \, x_1 = 2000 x_1$ mugs, $5 \cdot 250 \, x_2 = 1250 x_2$ bowls and $5 \cdot 100 \, x_3 = 500 x_3$ vases. Multiply by the profits: weekly profit is $3(2000 x_1) + 5(1250 x_2) + 14(500 x_3)$.

Shelf space per piece is $0.06$, $0.10$ and $0.30$ units. So

$$
\begin{aligned}
\text{maximize}\quad & 6000 x_1 + 6250 x_2 + 7000 x_3\\
\text{subject to}\quad & x_1 + x_2 + x_3 \le 1 \quad\text{(a day has only so much time)}\\
& 120 x_1 + 125 x_2 + 150 x_3 \le 130 \quad\text{(shelf space)}\\
& 2000 x_1 \ge 600 \quad\text{(mug contract)}\\
& 2000 x_1 \le 1500,\ 1250 x_2 \le 1000,\ 500 x_3 \le 400 \quad\text{(demand)}\\
& x_1, x_2, x_3 \ge 0 .
\end{aligned}
$$

The shelf coefficients are $2000 \cdot 0.06 = 120$, $1250 \cdot 0.10 = 125$ and $500 \cdot 0.30 = 150$.

### Formulation B: pieces per week

The more natural choice is to count pieces. Let $y_1, y_2, y_3$ be the numbers of mugs, bowls and vases made in the week. A mug takes $1/400$ of a day, a bowl $1/250$ and a vase $1/100$, and a week has 5 days:

$$
\begin{aligned}
\text{maximize}\quad & 3 y_1 + 5 y_2 + 14 y_3\\
\text{subject to}\quad & \tfrac{1}{400} y_1 + \tfrac{1}{250} y_2 + \tfrac{1}{100} y_3 \le 5 \quad\text{(days of production)}\\
& 0.06 y_1 + 0.10 y_2 + 0.30 y_3 \le 130 \quad\text{(shelf space)}\\
& y_1 \ge 600,\quad y_1 \le 1500,\ y_2 \le 1000,\ y_3 \le 400\\
& y_2, y_3 \ge 0 .
\end{aligned}
$$

Here the profit coefficients are the plain unit profits, and the demand and contract constraints are one-variable bounds. (The constraint $y_1 \ge 600$ already implies $y_1 \ge 0$, so it is harmless to omit the non-negativity of $y_1$.)

### Formulation C: hours

Let $z_1$ be hours spent on mugs in the week, $z_2$ hours on bowls, and $z_3$ the *total* number of hours used. The hours spent on vases are then the difference $z_3 - z_1 - z_2$, which is not a variable but a calculated quantity. It must not be negative, so we must say so: $z_1 + z_2 \le z_3$.

Per hour the studio makes $400/8 = 50$ mugs, $250/8 = 31.25$ bowls and $100/8 = 12.5$ vases, earning \$150, \$156.25 and \$175 per hour. Shelf space per hour of work is $50 \cdot 0.06 = 3$, $31.25 \cdot 0.10 = 3.125$ and $12.5 \cdot 0.30 = 3.75$ units:

$$
\begin{aligned}
\text{maximize}\quad & 150 z_1 + 156.25 z_2 + 175 (z_3 - z_1 - z_2)\\
\text{subject to}\quad & z_3 \le 40 \quad\text{(8 hours} \times \text{5 days)}\\
& z_1 + z_2 \le z_3\\
& 3 z_1 + 3.125 z_2 + 3.75 (z_3 - z_1 - z_2) \le 130\\
& 50 z_1 \ge 600,\ 50 z_1 \le 1500,\ 31.25 z_2 \le 1000,\ 12.5 (z_3 - z_1 - z_2) \le 400\\
& z_1, z_2 \ge 0 .
\end{aligned}
$$

This third form looks obscure, and it is: one product's hours are hidden inside a difference. The point of such a choice is that sometimes the natural quantity to model is not a variable. Always ask whether a quantity is a decision variable or only calculated from the decision variables.

### The three are the same model

Because every formulation describes the same real plan, there are exact conversion rules between them. A plan with fractions $x_j$ has $y_1 = 2000 x_1$, $y_2 = 1250 x_2$, $y_3 = 500 x_3$ pieces, and spends $z_1 = 40 x_1$ and $z_2 = 40 x_2$ hours on mugs and bowls and $z_3 = 40 (x_1 + x_2 + x_3)$ hours in total (40 hours per week times the fraction of time used). Each conversion is a rescaling of the variables by positive constants (and, for $z_3$, a sum), which is why the constraints keep their linear form.

> **Worked example 1.3: the optimum, in all three coordinates**
>
> Solving Formulation B numerically gives $\mathbf{y}^\ast = (600, 550, 130)$: 600 mugs, 550 bowls and 130 vases. Check it by hand against the constraints. Days of production: $600/400 + 550/250 + 130/100 = 1.5 + 2.2 + 1.3 = 5$, so the studio is fully busy. Shelf space: $0.06(600) + 0.10(550) + 0.30(130) = 36 + 55 + 39 = 130$, so the shelves are exactly full. The mug contract is met with equality ($y_1 = 600$), and demand limits are not reached ($550 \le 1000$, $130 \le 400$). Profit: $3(600) + 5(550) + 14(130) = 1800 + 2750 + 1820 = 6370$ dollars.
>
> Convert to Formulation A: $x_1 = 600/2000 = 0.30$, $x_2 = 550/1250 = 0.44$, $x_3 = 130/500 = 0.26$. These sum to 1 and give $6000(0.30) + 6250(0.44) + 7000(0.26) = 1800 + 2750 + 1820 = 6370$. Convert to Formulation C: $z_1 = 12$, $z_2 = 17.6$, $z_3 = 40$, and the vase hours are $40 - 12 - 17.6 = 10.4$. Profit $150(12) + 156.25(17.6) + 175(10.4) = 1800 + 2750 + 1820 = 6370$.
>
> All three agree. Two constraints bind together, time and shelf space, and the mug contract is a third one that is tight: a contract minimum forces some production the profit rates alone would not choose.

Lecture-level takeaway: pick the variables that make the *data* easiest to use, and be ready to translate. The algebraic version of this example, with $n$ products, appears in Exercise 1.13.

## 1.6 Algebraic formulations: data, parameters and indices

### From numbers to symbols

Everything so far has been written with the numbers in place. That works for two variables and breaks down for two thousand. Tutorial 2 of the course introduces **algebraic formulations**, in which the numbers are replaced by symbols for data, and the model is written once for any amount of data. The tutorial's own line is that the model becomes independent of the data. We follow the same path on a new example.

> **Worked example 1.4: building the algebraic form of an advertising LP**
>
> A bakery wants to reach at least 200000 people with its adverts at minimum cost. It can buy radio spots (each reaching 12000 people, costing \$150, at most 10 spots), street flyers (3000 people, \$20 each, at most 50 batches) and social-media posts (8000 people, \$90, at most 20 posts).
>
> Written out with the numbers, and $x_1, x_2, x_3$ the numbers of radio spots, flyer batches and posts:
>
> $\min\ 150 x_1 + 20 x_2 + 90 x_3$ subject to $12000 x_1 + 3000 x_2 + 8000 x_3 \ge 200000$, $0 \le x_1 \le 10$, $0 \le x_2 \le 50$, $0 \le x_3 \le 20$.
>
> Step 1, upper bounds. Collect $(10, 50, 20)$ into data $d_1, d_2, d_3$, and write $0 \le x_j \le d_j$ for $j = 1, 2, 3$.
>
> Step 2, the reach row. Let $a_j$ be the audience of ad type $j$ and $b = 200000$ the required reach. The constraint is $a_1 x_1 + a_2 x_2 + a_3 x_3 \ge b$.
>
> Step 3, the objective. Let $c_j$ be the cost of ad type $j$. The objective is $c_1 x_1 + c_2 x_2 + c_3 x_3$.
>
> Step 4, summation notation and $n$. Replace the three-term sums by $\sum_{j=1}^{n}$ and let $n$ be the number of ad types.
>
> The result is $\min \sum_{j=1}^n c_j x_j$ subject to $\sum_{j=1}^n a_j x_j \ge b$ and $0 \le x_j \le d_j$ for $j = 1, \ldots, n$.
>
> The numbers $(a_j, c_j, d_j, b)$ are the **data** or **parameters**. They look like variables but are not: they are known values stored in a table. Only the $x_j$ are *decision variables*. Changing the bakery's prices changes the table, not the formulation.

Parameters versus variables is the most common stumbling block, and the tutorial's analogy is useful: it is like the equation of a line $ax + by = c$, where $a$, $b$ and $c$ are fixed numbers that you substitute later while $x$ and $y$ are unknowns. The analogy breaks in one respect: in algebra class, you are told all the letters are "just numbers", but in an optimization model you must keep careful track of which numbers the *model* is free to choose (variables) and which are handed to it (parameters).

The numerical answer for the bakery is the following, found by a computer: no radio spots, 50 flyer batches and 6.25 social-media posts, for a cost of \$1562.50. Check: $3000(50) + 8000(6.25) = 150000 + 50000 = 200000$ and $20(50) + 90(6.25) = 1000 + 562.5$. The "6.25 posts" is divisibility at work. If only whole posts are possible, rounding up gives 7 posts and costs \$1630, but an exhaustive search over whole numbers finds that 48 flyer batches and 7 posts reach exactly 200000 for \$1590. So simple rounding of an LP solution need not give the best whole-number plan. This is the integer programming issue the course returns to later.

### Product mix in algebraic form

Tutorial 2 does the same transformation for DTC. We introduce symbols: $n$ is the number of products, $m$ the number of resources, $x_j$ the number of units of product $j$ produced, $p_j$ the profit per unit of product $j$, $a_{ij}$ the amount of resource $i$ used by one unit of product $j$, $b_i$ the amount of resource $i$ available and $d_j$ the maximum demand for product $j$. The two-index symbol $a_{ij}$ is read "a sub $i$ $j$": row $i$ is the resource and column $j$ is the product. Then:

$$
\begin{aligned}
\text{maximize}\quad & \sum_{j=1}^{n} p_j x_j\\
\text{subject to}\quad & \sum_{j=1}^{n} a_{ij} x_j \le b_i \quad\text{for } i = 1, \ldots, m,\\
& 0 \le x_j \le d_j \quad\text{for } j = 1, \ldots, n .
\end{aligned}
$$

The second line is not one constraint but $m$ of them, one for each $i$. The notation "for $i = 1, \ldots, m$" (sometimes written $\forall i$, "for all $i$") makes that explicit. DTC is the instance $n = 2$, $m = 3$ with

$$
p = (3, 5), \qquad A = \begin{bmatrix} a_{11} & a_{12}\\ a_{21} & a_{22}\\ a_{31} & a_{32}\end{bmatrix} = \begin{bmatrix} 2 & 3\\ 1 & 2\\ 1 & 1\end{bmatrix}, \qquad b = (100, 60, 50), \qquad d = (40, 30).
$$

To see that the algebraic form reproduces the numerical one, expand it: for $i = 2$ the constraint reads $a_{21} x_1 + a_{22} x_2 \le b_2$, which is $1 x_1 + 2 x_2 \le 60$, the smoothing constraint. Tutorial 2 adds a convention you will see throughout the course: $n$ counts variables, $m$ counts constraints (not counting non-negativity), and variables are usually named with letters near the end of the alphabet. In the product-mix model above, $m$ counts only the resource constraints, the rows of the table $a_{ij}$; the demand bounds $x_j \le d_j$ are written separately, so DTC has $m = 3$ resource rows plus $n = 2$ bounds.

When the same model is gathered into vectors and a matrix, it becomes the compact form $\max\ \mathbf{p}^{T}\mathbf{x}$ subject to $A\mathbf{x} \le \mathbf{b}$, $\mathbf{0} \le \mathbf{x} \le \mathbf{d}$. This is exactly the matrix language of linear algebra, with the first constraint being a matrix inequality. The simplex method of the next chapters is expressed in this notation.

### Two indices: a transportation problem

Recitation 1 asks for an algebraic formulation of a distribution problem, a good test of whether the idea has been absorbed. There are $m$ facilities and $n$ customers. Facility $i$ can produce at most $s_i$ units; customer $j$ requires exactly $d_j$ units; shipping one unit from $i$ to $j$ costs $c_{ij}$. Fractional shipments are allowed. The question gives a hint: *decide how much goes from each facility to each customer*. So the decision variables carry two indices:

$$
x_{ij} = \text{units shipped from facility } i \text{ to customer } j, \qquad i = 1, \ldots, m,\ j = 1, \ldots, n .
$$

The model is

$$
\begin{aligned}
\text{minimize}\quad & \sum_{i=1}^{m} \sum_{j=1}^{n} c_{ij} x_{ij}\\
\text{subject to}\quad & \sum_{i=1}^{m} x_{ij} = d_j \quad\text{for each customer } j \quad\text{(demand is met exactly)},\\
& \sum_{j=1}^{n} x_{ij} \le s_i \quad\text{for each facility } i \quad\text{(capacity)},\\
& x_{ij} \ge 0 \quad\text{for all } i, j .
\end{aligned}
$$

The double sum in the objective adds the cost of every shipping route. In the demand constraint for customer $j$ the sum runs over *facilities* $i$ (a column of the table of $x_{ij}$), and in the capacity constraint for facility $i$ the sum runs over *customers* $j$ (a row). Mixing up which index is summed is the most common error.

> **Worked example 1.5: a transportation instance**
>
> Take $m = 2$ facilities with capacities $s = (40, 30)$ and $n = 3$ customers with demands $d = (20, 25, 15)$. The cost per unit is $c_{11} = 4$, $c_{12} = 6$, $c_{13} = 9$ for facility 1 and $c_{21} = 5$, $c_{22} = 3$, $c_{23} = 7$ for facility 2.
>
> The model has 6 variables and $3 + 2 = 5$ constraints (plus non-negativity). Total demand is $60$ and total capacity is $70$, so there is room to spare. A computer finds the plan $x_{11} = 20$, $x_{13} = 10$, $x_{22} = 25$, $x_{23} = 5$ and the others 0.
>
> Check the constraints. Customer 1 receives $20 + 0 = 20$, customer 2 receives $0 + 25 = 25$ and customer 3 receives $10 + 5 = 15$: all demands are met exactly. Facility 1 ships $20 + 0 + 10 = 30 \le 40$ and facility 2 ships $0 + 25 + 5 = 30 \le 30$. The cost is $4(20) + 9(10) + 3(25) + 7(5) = 80 + 90 + 75 + 35 = 280$.
>
> For a plan with $m = 50$ facilities and $n = 1000$ customers, writing the model out would take 50000 variables and 1050 constraints. The algebraic form above is still the same few lines. This is the whole point of the notation.

## 1.7 Diet and blending: ratios and percentages

### The McDonald's meal

Lecture 2 opens with a thought experiment based on a 2004 documentary in which a man eats only at McDonald's for 30 days, and asks how one would *design* a good diet there. To keep it small the lecture uses a one-meal version: minimize the cost of a meal that

- has between 600 and 900 calories,
- has less than half of the daily sodium limit of 2300 mg,
- has less than 40% of its calories from fat,
- has at least 30 grams of protein,

with fractional meals allowed. The slide says "less than" and "fewer than", but an LP cannot use strict inequalities (Section 1.3), so the model reads them as "at most": sodium at most 1150 mg and fat at most 40% of calories. The lecture's data table (approximate prices) is:

| | Hamburger | Big Mac | McChicken | Caesar salad with chicken | Small fries |
|---|---|---|---|---|---|
| Total calories | 250 | 770 | 360 | 190 | 230 |
| Fat calories | 81 | 360 | 144 | 45 | 99 |
| Protein (g) | 31 | 44 | 14 | 27 | 3 |
| Sodium (mg) | 480 | 1170 | 800 | 580 | 160 |
| Cost | \$1.00 | \$3.00 | \$2.50 | \$3.00 | \$1.00 |

Let $H, B, M, C, R$ be the number of hamburgers, Big Macs, McChickens, salads and servings of fries (R is the letter the lecture uses for the small fries). The cost is linear, and so is each nutrient total. The only tricky constraint is the fat share, a *ratio*: fat calories divided by total calories must be at most $0.4$. A division by a variable is not linear. The trick is to introduce a variable $F$ for total calories and to multiply through:

$$
\frac{\text{fat calories}}{F} \le 0.4 \quad\Longleftrightarrow\quad \text{fat calories} - 0.4 F \le 0 \qquad (F > 0).
$$

The multiplication is legal because $F > 0$ (a positive number does not flip the inequality). The lecture's model is therefore

$$
\begin{aligned}
\text{minimize}\quad & H + 3B + 2.5M + 3C + R\\
\text{subject to}\quad & 250H + 770B + 360M + 190C + 230R - F = 0\\
& 600 \le F \le 900\\
& 81H + 360B + 144M + 45C + 99R - 0.4F \le 0\\
& 31H + 44B + 14M + 27C + 3R \ge 30\\
& 480H + 1170B + 800M + 580C + 160R \le 1150\\
& H, B, M, C, R \ge 0 .
\end{aligned}
$$

(The printed slide shows a Big Mac sodium coefficient of 1770 in this constraint, which disagrees with the table's 1170; we use the table. With 1770 the cheapest meal would be different, which shows how an innocent typing error changes the answer.)

The auxiliary variable $F$ is not a free decision. It is determined by the first equation, but naming it makes the other constraints short.

> **Worked example 1.6: reading the optimal meal**
>
> The LP optimum is $H \approx 1.129$ hamburgers and $B \approx 0.413$ Big Macs, for a cost of about \$2.37. Two constraints bind: calories sit at the lower limit of 600, and fat sits exactly at 40% of calories. So $H$ and $B$ solve the two equations
>
> $250H + 770B = 600, \qquad 81H + 360B = 0.4 \cdot 600 = 240 .$
>
> Cramer's rule gives the determinant $250 \cdot 360 - 770 \cdot 81 = 90000 - 62370 = 27630$, then $H = (600 \cdot 360 - 770 \cdot 240)/27630 = 31200/27630 \approx 1.1292$ and $B = (250 \cdot 240 - 81 \cdot 600)/27630 = 11400/27630 \approx 0.4126$. The cost is $H + 3B = 65400/27630 \approx 2.367$.
>
> The other constraints have room: protein is $31(1.1292) + 44(0.4126) \approx 53.2 \ge 30$ and sodium is $480(1.1292) + 1170(0.4126) \approx 1024.8 \le 1150$.
>
> "1.129 hamburgers" is not a meal anyone can order. Requiring whole numbers (an integer program) changes the answer: the cheapest whole-number meals cost \$3. The lecture gives one hamburger and two orders of fries; an exhaustive search shows that two hamburgers and one order of fries (730 calories, 261 fat calories, 1120 mg sodium) ties at \$3, so the whole-number optimum is not unique. The integer answer costs about 27% more than the LP value, because the whole-number restriction removes the fractional meals that made the LP cheaper.

The calorie and nutrient totals are all of the form (nutrient per item) times (number of items), summed. That pattern is why diet problems are linear. The general diet LP is: choose $x_j \ge 0$ units of each food $j$ to minimize $\sum_j c_j x_j$ subject to $\sum_j a_{ij} x_j \ge r_i$ for each nutrient $i$, where $a_{ij}$ is the amount of nutrient $i$ in one unit of food $j$ and $r_i$ is the required amount. Replace "$\ge$" by "$\le$" for nutrients that have a maximum. Section 1.11 sets one up in a spreadsheet.

### Blending with percentage limits

Blending problems have the same flavour with one extra twist: the limits are percentages *of the mixture*. Problem Set 1's gasoline additive problem has four petroleum distillates, A to D, to be blended into three mixtures (Deluxe, Standard, Economy) with rules such as "Deluxe contains at most 60% of A". The recipe is not given: choosing it is the decision. So the decision variables carry two labels, $x_{ij}$ = gallons of distillate $i$ used in mixture $j$, giving $4 \times 3 = 12$ variables. The gallons of Deluxe made are the sum of the four Deluxe variables, and a percentage rule becomes a ratio that must be cleared of its denominator, exactly as with the fat share above. Here is the same technique at a smaller scale, with original numbers.

> **Worked example 1.7: a coffee blend**
>
> A roaster blends 1000 kg of three beans: Brazilian ($x_B$), Colombian ($x_C$) and Kenyan ($x_K$), costing \$4, \$5 and \$8 per kg. The blend must contain at most 50% Brazilian and at least 20% Kenyan, and its average aroma score, with beans scoring 6, 7.5 and 9, must be at least 7.2.
>
> Variables: $x_B, x_C, x_K \ge 0$ kilograms. Total: $x_B + x_C + x_K = 1000$.
>
> The percentage rules are *shares of the total* $T = x_B + x_C + x_K$. At most 50% Brazilian is $x_B \le 0.5\,T$, that is $0.5 x_B - 0.5 x_C - 0.5 x_K \le 0$; at least 20% Kenyan is $x_K \ge 0.2\,T$. Since $T = 1000$ is a constant, these simply read $x_B \le 500$ and $x_K \ge 200$.
>
> The average aroma is the weighted average $(6 x_B + 7.5 x_C + 9 x_K)/T$. "At least 7.2" is cleared of its denominator by multiplying by $T = 1000$: $6 x_B + 7.5 x_C + 9 x_K \ge 7200$.
>
> The LP minimizes $4 x_B + 5 x_C + 8 x_K$ and has the solution $(x_B, x_C, x_K) = (400, 400, 200)$ at cost \$5200. Check: aroma $6(400) + 7.5(400) + 9(200) = 2400 + 3000 + 1800 = 7200$ (exactly tight); Kenyan share $200/1000 = 20\%$ (tight); Brazilian share $40\% \le 50\%$ (slack); cost $1600 + 2000 + 1600 = 5200$.
>
> The cheaper Brazilian bean is used up to the point where the aroma requirement stops it: the Kenyan beans buy aroma at a price, and the model finds the cheapest way to meet the target.

When the total is itself a variable, as in the gasoline problem where the amount of each mixture is chosen, you cannot replace $T$ by a constant. Writing the first label as the distillate and the second as the mixture (so $x_{AD}$ is distillate A in Deluxe, and $x_{DD}$ is distillate D in Deluxe), you keep the form $x_{AD} \le 0.6\,(x_{AD} + x_{BD} + x_{CD} + x_{DD})$, which is linear because $0.6$ is a number and the right-hand side is a sum of variables. The legality of clearing denominators is discussed in Section 1.10.

Here is a complete small version of that situation, solved end to end, with original numbers.

> **Worked example 1.7b: blending when the amount of each mixture is a decision**
>
> A refinery has at most 300, 400 and 500 gallons of distillates A, B and C, costing \$3, \$2 and \$1 per gallon. It blends them into Deluxe (sold at \$6 per gallon) and Standard (\$4.50 per gallon). Deluxe must contain at least 40% A and at most 30% C. Standard may contain at most 50% A. Maximize profit.
>
> Variables: $x_{ij} \ge 0$ gallons of distillate $i \in \{A, B, C\}$ in mixture $j \in \{D, S\}$, six in all. The gallons of Deluxe are $T_D = x_{AD} + x_{BD} + x_{CD}$ and of Standard $T_S = x_{AS} + x_{BS} + x_{CS}$; both are variables, so the shares cannot be replaced by constants.
>
> Profit is revenue minus distillate cost: $\sum_j p_j T_j - \sum_{i,j} c_i x_{ij}$, that is $3x_{AD} + 1.5x_{AS} + 4x_{BD} + 2.5x_{BS} + 5x_{CD} + 3.5x_{CS}$.
>
> Supply: $x_{AD} + x_{AS} \le 300$, $x_{BD} + x_{BS} \le 400$, $x_{CD} + x_{CS} \le 500$.
>
> Shares, with denominators cleared: $x_{AD} \ge 0.4\,T_D$ becomes $-0.6x_{AD} + 0.4x_{BD} + 0.4x_{CD} \le 0$; $x_{CD} \le 0.3\,T_D$ becomes $-0.3x_{AD} - 0.3x_{BD} + 0.7x_{CD} \le 0$; $x_{AS} \le 0.5\,T_S$ becomes $0.5x_{AS} - 0.5x_{BS} - 0.5x_{CS} \le 0$.
>
> The optimal profit is \$4325, attained by $x_{AD} = 300$, $x_{BD} = 400$, $x_{CD} = 50$, $x_{CS} = 450$ and the other two variables zero. Check: Deluxe is $750$ gallons, of which A is $300/750 = 40\%$ (tight) and C is $50/750 \approx 6.7\% \le 30\%$; Standard is $450$ gallons with $0\%$ A. Revenue is $750(6) + 450(4.5) = 6525$, cost is $300(3) + 400(2) + 500(1) = 2200$, profit $6525 - 2200 = 4325$. Every gallon of A and B and C is used, so the three supply constraints are tight.
>
> The point of the example: the mixture sizes $T_D$ and $T_S$ were never fixed in advance. The recipe and the quantity come out of one model because each share rule is a linear inequality in the six variables.

## 1.8 Workforce scheduling and "bad but never optimal" solutions

### Scheduling postal workers

Lecture 2 turns to a scheduling problem. Each postal worker works five consecutive days and then has two days off, repeating every week. The number of workers needed on each day is:

| Day | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---|---|---|---|---|---|---|
| Demand | 17 | 13 | 15 | 19 | 14 | 16 | 11 |

The goal is to minimize the number of workers employed. For the time being, fractional workers are allowed.

The lecture asks the class to think about the decision variables before looking at the answer, because the obvious choice fails. Let $y_j$ be the number of workers who are *on duty* on day $j$. The demand constraints are trivial to write: $y_j \ge d_j$. But the rule "five days on, two days off" cannot be expressed with these variables, because it relates the days to each other and does not say how many workers there are in total. The lecture's conclusion: *sometimes the decision variables have to incorporate some of the constraints of the problem*.

The variables that work are the ones that describe a worker's whole schedule. Number the days Monday $= 1$ to Sunday $= 7$ and let

$$
x_j = \text{number of workers whose five-day block starts on day } j, \qquad j = 1, \ldots, 7 .
$$

A worker starting on day $j$ works days $j, j+1, \ldots, j+4$, counting around the week (a block that starts on Thursday covers Thursday, Friday, Saturday, Sunday and Monday). The two days off are automatically consecutive, so the rule is built into the variables, and the total head-count is simply $\sum_j x_j$.

The coverage on day $t$ is the sum of the $x_j$ of all blocks that include day $t$. Monday is covered by blocks starting on Mon, Thu, Fri, Sat, Sun, so its constraint is $x_1 + x_4 + x_5 + x_6 + x_7 \ge 17$. Doing this for every day gives the model of the lecture:

$$
\begin{aligned}
\text{minimize}\quad & x_1 + x_2 + x_3 + x_4 + x_5 + x_6 + x_7\\
\text{subject to}\quad & x_1 + x_4 + x_5 + x_6 + x_7 \ge 17 \quad\text{(Mon)}\\
& x_1 + x_2 + x_5 + x_6 + x_7 \ge 13 \quad\text{(Tue)}\\
& x_1 + x_2 + x_3 + x_6 + x_7 \ge 15 \quad\text{(Wed)}\\
& x_1 + x_2 + x_3 + x_4 + x_7 \ge 19 \quad\text{(Thu)}\\
& x_1 + x_2 + x_3 + x_4 + x_5 \ge 14 \quad\text{(Fri)}\\
& x_2 + x_3 + x_4 + x_5 + x_6 \ge 16 \quad\text{(Sat)}\\
& x_3 + x_4 + x_5 + x_6 + x_7 \ge 11 \quad\text{(Sun)}\\
& x_j \ge 0 \quad (j = 1, \ldots, 7) .
\end{aligned}
$$

Each row of the model has exactly five ones, as each worker works five days, and each variable appears in exactly five rows. The figure below draws the seven shifts as bars across the week, so you can read any day's constraint off a column.

<!-- visual:f1-3 -->

### Solving, and proving the optimum

A computer finds the plan $\mathbf{x} = (19/3,\ 5,\ 1/3,\ 22/3,\ 0,\ 10/3,\ 0)$ with $\sum_j x_j = 67/3 \approx 22.33$ workers. A good way to trust the answer is to test it against the constraints. Monday: $19/3 + 22/3 + 0 + 10/3 + 0 = 51/3 = 17$, exactly the demand. Wednesday: $19/3 + 5 + 1/3 + 10/3 + 0 = 15$. Thursday: $19/3 + 5 + 1/3 + 22/3 + 0 = 19$. Saturday: $5 + 1/3 + 22/3 + 0 + 10/3 = 16$. Sunday: $1/3 + 22/3 + 0 + 10/3 + 0 = 11$. Those five days are tight, and Tuesday (coverage $44/3 \approx 14.67 \ge 13$) and Friday (coverage 19, demand 14) have slack.

Why can no schedule do better? There is a short argument, in the spirit of Worked examples 1.1 and 1.2.

> **Worked example 1.8: a lower bound of 67/3 workers**
>
> Look only at Monday, Wednesday, Thursday and Saturday, whose demands add up to $17 + 15 + 19 + 16 = 67$ worker-days.
>
> Every worker has two consecutive days off. The days *not* in our list are Tuesday, Friday and Sunday, and no two of those are neighbors (there is a Monday between Sunday and Tuesday, a Saturday between Friday and Sunday, and Wednesday and Thursday between Tuesday and Friday). So any two consecutive days off include at least one day from our list. Therefore every worker is on duty for at most $4 - 1 = 3$ of the four listed days.
>
> With $W$ workers in total, the four listed days can receive at most $3W$ worker-days. Demand requires at least 67, so $3W \ge 67$ and $W \ge 67/3 \approx 22.33$.
>
> The computer's plan has $W = 67/3$, so no schedule, fractional or not, can use fewer workers. If whole workers are required, at least 23 are needed. Rounding every $x_j$ up gives a feasible whole-number schedule with $7 + 5 + 1 + 8 + 0 + 4 + 0 = 25$ workers, which wastes two. A computer search finds whole-number schedules with exactly 23, for example $\mathbf{x} = (0, 2, 4, 6, 2, 2, 7)$, whose coverage from Monday to Sunday is $17, 13, 15, 19, 14, 16, 21$. So 23 is the whole-number optimum. Finding such schedules systematically, rather than by search, is what integer programming is for.

### What the shift cost really is

Suppose now that wages differ by day: a worker on duty on day $j$ costs $c_j$. The objective is no longer "number of workers". A worker who starts on day $j$ is paid for all five days of the block. For the block starting on Monday, the cost per worker is $c_1 + c_2 + c_3 + c_4 + c_5$, and in general the objective coefficient of $x_j$ is the sum of the daily wages over the five days of that block. Compare this to the lecture's multiple-choice question about the Monday shift: the answer is the sum over the five days that shift works, not the single day on which it starts.

### Excess and deficit variables

Now suppose that understaffing and overstaffing both cost money. Let $d_t$ (deficit) be the number of workers by which day $t$ falls short of demand, and $e_t$ (excess) the number by which it exceeds demand. Writing $\text{cov}_t(\mathbf{x})$ for the coverage on day $t$, we can express the situation with an *equality*:

$$
\text{cov}_t(\mathbf{x}) + d_t - e_t = \text{demand}_t, \qquad d_t \ge 0,\ e_t \ge 0 .
$$

If coverage is 14 and demand 17, then $d_t - e_t = 3$. The lecture then charges a penalty on each shortage and each excess. To stay linear we charge $5 d_t$ and $1 e_t$ per day (the lecture's quadratic penalties $5 d_t^2$ and $e_t^2$ make the objective non-linear, though still convex in the sense of Section 1.10).

Here is the subtle part. The equality $\text{cov}_t + d_t - e_t = \text{demand}_t$ is satisfied by the pair $(d_t, e_t) = (3, 0)$, but also by $(4, 1)$, $(5, 2)$, and so on: a shortage and an excess at the same time. Those are **bad feasible solutions**, because they do not describe the situation we meant to model, where the day is either short or over, not both.

The lecture's remedy is to leave the bad solutions in the model and observe that they are never optimal.

> **Claim.** If every penalty is strictly positive, then in every optimal solution $d_t \cdot e_t = 0$ for every day $t$ (at most one of the two is positive).
>
> **Proof.** Suppose a feasible solution has $d_t > 0$ and $e_t > 0$ on some day. Let $m = \min\{d_t, e_t\} > 0$ and replace $d_t$ by $d_t - m$ and $e_t$ by $e_t - m$. The difference $d_t - e_t$ is unchanged, so the equality still holds, and both variables remain non-negative, so the new solution is feasible. The penalty drops by $5m + m = 6m > 0$. So the original solution was not optimal. Hence an optimal solution never has both positive. $\blacksquare$

The numerical illustration: with coverage 14 and demand 17, $(d, e) = (4, 1)$ costs $5 \cdot 4 + 1 = 21$, while $(3, 0)$ costs $15$, and $15 < 21$. The proof really uses only that the two penalties add up to a positive number: lowering both variables by $m$ changes the cost by $-(5 + 1)m$, and with penalties $p$ and $q$ it changes it by $-(p + q)m$. A small reward for excess ($q < 0$ but $p + q > 0$) would still be harmless. If instead the reward for excess outweighed the deficit penalty ($p + q < 0$), raising both variables together would keep lowering the cost, the claim would be false and the model would be wrong (Exercise 1.12). The general lesson: *a model may permit unwanted solutions as long as the objective makes them lose*. You must check the direction of the objective before relying on it.

Lecture 2 closes the topic with a warning that real workforce scheduling is much more complex; these models are for thinking about how to build real ones.

## 1.9 Portfolio selection: where linear stops

The second application of Lecture 2 is a fund manager with a budget (the lecture uses a \$500 million fund) who can choose among 500 stocks and knows each stock's expected annual return, the variance of its return, and the covariances between pairs of stocks. An example of a rule is "no more than 2% of the portfolio in any one stock".

Let $x_i$ be the **fraction** of the fund invested in stock $i$. The fractions satisfy $x_i \ge 0$ and $\sum_i x_i = 1$. If stock $i$ has expected return $r_i$ (percent per year), the expected return of the portfolio is $\sum_i r_i x_i$, which is **linear** in $x$. The lecture's sample: three stocks with returns $12.7$, $9.9$ and $11.8$ percent, invested 50%, 20% and 30%. The portfolio's average return is $0.5(12.7) + 0.2(9.9) + 0.3(11.8) = 6.35 + 1.98 + 3.54 = 11.87$ percent.

Risk is the problem. Stock returns fluctuate, and the lecture measures risk by the **variance** of the portfolio's return. For three stocks with covariance matrix $\Sigma = [\sigma_{ij}]$ (the diagonal entries are the individual variances),

$$
\Sigma = \begin{bmatrix} 350 & 50 & 100\\ 50 & 150 & 30\\ 100 & 30 & 600\end{bmatrix},
$$

the variance of the portfolio $\mathbf{x}$ is the sum over all pairs: $\sum_{i}\sum_{j} \sigma_{ij}\, x_i x_j$. For the sample investment $\mathbf{x} = (0.5, 0.2, 0.3)$ the three diagonal terms are $350(0.25) + 150(0.04) + 600(0.09) = 87.5 + 6 + 54 = 147.5$, and each off-diagonal pair appears twice, once as $\sigma_{ij}x_ix_j$ and once as $\sigma_{ji}x_jx_i$:

$$
2\big[50(0.5)(0.2) + 100(0.5)(0.3) + 30(0.2)(0.3)\big] = 2(5 + 15 + 1.8) = 43.6 .
$$

The variance is $147.5 + 43.6 = 191.1$ and the standard deviation is $\sqrt{191.1} \approx 13.82$ percent. (The slide prints 193.5 and 13.9; term by term the correct sum is 191.1, so we use that. The conclusion drawn on the slide, that this portfolio is nearly as low-risk as the safest single stock but earns far more, does not depend on the difference.)

The variance contains products $x_i x_j$ of variables. By Section 1.3 it is **not** a linear function. The lecture's formulation is therefore

$$
\begin{aligned}
\text{maximize}\quad & \text{expected return}\\
\text{subject to}\quad & \text{variance of the portfolio} \le V\\
& x_i \le 0.02 \text{ for each stock } i, \quad x_i \ge 0
\end{aligned}
$$

(together with $\sum_i x_i = 1$), where $V$ is the largest variance the manager tolerates. The objective and every constraint but one are linear; the variance constraint is a non-linear function, so this is a non-linear program. Solving it for many values of $V$ draws the **efficient frontier**, the curve of the best achievable return for each level of risk, which the lecture shows for six stocks.

> **Worked example 1.9: what you lose by dropping the risk constraint**
>
> Take the six stocks of the lecture's larger example, with expected returns $12.7, 9.9, 11.8, 13.5, 13.5, 13.0$ percent for BA, XON, GM, MCD, PG and SP, and a 40% cap on each stock (instead of 2%, which would need at least 50 stocks to invest the whole fund). Without the variance constraint the model is an LP: maximize $\sum_i r_i x_i$ subject to $\sum_i x_i = 1$ and $0 \le x_i \le 0.4$.
>
> The best plan is to put the cap on the two best stocks and the rest on the third: $x_{\text{MCD}} = x_{\text{PG}} = 0.4$ and $x_{\text{SP}} = 0.2$. Its expected return is $0.4(13.5) + 0.4(13.5) + 0.2(13.0) = 13.4$ percent.
>
> Using the covariance matrix printed in the lecture (data attributed there to course 15.060) for these six stocks, the variance of this portfolio is about $226.0$ (standard deviation about $15.0$). The equally weighted portfolio, with $1/6$ in each stock, earns only $12.4$ percent but has variance about $135.9$ (standard deviation about $11.7$). The LP gains one percentage point of return and pays for it with a much higher risk. The LP solution is "optimal" only because the model did not know that risk matters.

The covariance matrix used for this calculation is below (rows and columns in the order BA, XON, GM, MCD, PG, SP):

| | BA | XON | GM | MCD | PG | SP |
|---|---|---|---|---|---|---|
| BA | 363.1 | 47.1 | 103.5 | 179.9 | 107.4 | 110.7 |
| XON | 47.1 | 144.8 | 34.4 | 78.9 | 55.4 | 79.0 |
| GM | 103.5 | 34.4 | 614.8 | 174.9 | -95.6 | 106.1 |
| MCD | 179.9 | 78.9 | 174.9 | 470.5 | 70.7 | 150.1 |
| PG | 107.4 | 55.4 | -95.6 | 70.7 | 475.6 | 140.6 |
| SP | 110.7 | 79.0 | 106.1 | 150.1 | 140.6 | 137.1 |

The lesson is about the boundary. The first model is linear; adding one realistic consideration (risk) produces a non-linear model. Non-linear models are much harder in general, but Section 1.10 explains why a variance constraint belongs to a friendlier class than an arbitrary non-linear one.

## 1.10 Non-linear programs, convexity and reformulation

### Non-linear programs

Lecture 2 defines a **non-linear program** as an optimization problem with a single objective and multiple constraints, any of which may be non-linear; linear programs are the special case in which all of them are linear. The lecture lists sample non-linear objectives and constraints built from squares, cosines and reciprocals of the variables, such as a sum of squares $\sum_j x_j^2$.

The lecture is blunt: in general non-linear programs are incredibly hard to solve and sometimes impossible. But it also states the good news that they *usually can be solved* when the objective is to **minimize a convex function** and the constraints are linear. That is the reason to learn the vocabulary of convexity now. We state the definition, prove the facts you need, and then use them for a very practical purpose: recognizing a non-linear function that can be traded for a linear one.

### Convex functions

> **Definition (convex function).** A function $f$ of one variable, defined on an interval $I$ (possibly the whole real line), is *convex* on $I$ if for every pair of points $x$ and $y$ in $I$ and every number $\lambda$ with $0 \le \lambda \le 1$,
>
> $f(\lambda x + (1 - \lambda) y) \le \lambda f(x) + (1 - \lambda) f(y) .$

Read this geometrically. The numbers $\lambda x + (1-\lambda)y$ fill the segment from $y$ (at $\lambda = 0$) to $x$ (at $\lambda = 1$). On the graph, the points $(x, f(x))$ and $(y, f(y))$ are joined by a straight *chord*, whose height above the point $\lambda x + (1 - \lambda)y$ is $\lambda f(x) + (1-\lambda) f(y)$. The inequality says the curve lies on or below its chord. This is the lecture's statement that the line segment joining two points on the curve lies on or above the curve.

Check with numbers. For $f(x) = x^2$ take $x = 1$, $y = 5$ and $\lambda = 1/2$. The midpoint is $3$ and $f(3) = 9$; the chord's height is $(1 + 25)/2 = 13$. Since $9 \le 13$, the inequality holds at this triple. To fail a function you need only *one* triple where it breaks. For $g(x) = x^3$ take $x = -2$, $y = 0$ and $\lambda = 1/2$: the midpoint is $-1$ and $g(-1) = -1$, but the chord's height is $(-8 + 0)/2 = -4$. Since $-1 \le -4$ is false, $x^3$ is not convex on the real line. (It is convex on $x \ge 0$.)

The figure shows three functions with chords: $x^2$ (convex), $x^3$ on the whole line (not convex) and a "maximum of three straight lines" (convex).

<!-- visual:f1-4 -->

The interactive lets you pick a function and two points, and tests the inequality for you. Try to find a triple where $\sqrt{x}$ fails, and notice that no triple makes $x^2$ fail.

<!-- visual:i1-2 -->

Two more examples from Recitation 1: $f(x) = 0.5x^2 - 5$ is convex, and $h(x) = -2\ln(x+5)$ is convex on $x > -5$ (its second derivative is $2/(x+5)^2 > 0$). On the other hand $e(x) = 0.5x^2 - 2\sin x - 5$ is *not* convex: its second derivative is $1 + 2\sin x$, which is negative at $x = -\pi/2$ (where it equals $-1$). Calculus gives a quick test: a twice-differentiable function is convex on an open interval *if and only if* $f''(x) \ge 0$ at every point of that interval. Both directions are needed above: $f'' \ge 0$ everywhere proves convexity, and a single point with $f'' < 0$ (as for $e$ at $-\pi/2$) proves non-convexity. (We use this test but do not prove it; the definition above is the one to prove things from.)

A function $f$ is **concave** when $-f$ is convex, so its graph lies on or *above* its chords. Maximizing a concave function is the same as minimizing a convex one.

### Building convex functions from others

> **Theorem 1.1.** Let $f$ and $g$ be convex functions and $\alpha \ge 0$. Then $f + g$, $\alpha f$ and $\max\{f, g\}$ are convex.

**Proof.** Fix $x$, $y$ and $\lambda \in [0, 1]$, and write $w = \lambda x + (1-\lambda)y$.

*Sum.* Add the two inequalities $f(w) \le \lambda f(x) + (1-\lambda) f(y)$ and $g(w) \le \lambda g(x) + (1 - \lambda) g(y)$:
$(f+g)(w) \le \lambda (f+g)(x) + (1-\lambda)(f+g)(y)$.

*Positive multiple.* Multiply $f(w) \le \lambda f(x) + (1-\lambda) f(y)$ by $\alpha \ge 0$; multiplying by a non-negative number preserves the inequality.

*Maximum.* Write $M = \max\{f, g\}$. By convexity of $f$, $f(w) \le \lambda f(x) + (1-\lambda) f(y) \le \lambda M(x) + (1-\lambda) M(y)$, because $f(x) \le M(x)$ and $f(y) \le M(y)$ and the weights $\lambda$ and $1 - \lambda$ are non-negative. The same bound holds for $g(w)$. Both $f(w)$ and $g(w)$ are at most the right-hand side, so their maximum $M(w)$ is too. $\blacksquare$

A remark that explains why the portfolio problem of Section 1.9 is friendlier than a general non-linear program. With a single stock, a holding $x$ and variance $\sigma$ per unit, the portfolio variance is $\sigma x^2$, a convex function of $x$ because $\sigma \ge 0$. With several stocks the variance $\sum_{i,j}\sigma_{ij}x_ix_j$ is the variance of a random return, so it can never be negative whatever the holdings. For an expression of this special type, in which every term is a product of exactly two variables, never being negative is exactly what makes it convex. (For other functions, being non-negative says nothing about convexity: $\sqrt{x}$ is non-negative and not convex.) We state this without proof; the course uses it only as background for the efficient frontier.

Notice what the theorem does *not* say: the difference of convex functions or a negative multiple need not be convex (the negative of a convex function is concave). Recitation 1 applies the theorem: with $f = 0.5x^2 - 5$ and $h = -2\ln(x+5)$ both convex, the functions $\pi h$, $2.5f + h$ and $\max\{f/3, h/7\}$ are convex.

The same recitation's solution also calls $-e$ "the negative of a convex function and therefore concave". That is a slip, because the recitation itself has just shown that $e$ is *not* convex. The correct statement is that $-e$ is concave exactly when $e$ is convex, so $-e$ is not concave. Indeed $-e$ is neither convex nor concave: its second derivative $-1 - 2\sin x$ equals $+1$ at $x = -\pi/2$ and $-3$ at $x = \pi/2$, so it changes sign.

An affine function $\ell(x) = ax + b$ is convex (with equality in the definition, since $\ell(\lambda x + (1-\lambda)y) = \lambda \ell(x) + (1-\lambda)\ell(y)$ exactly). So by repeated use of the theorem, **the maximum of any number of linear (affine) functions is convex**. This fact powers the next technique.

### Trading a max for a new variable

Suppose you want to minimize the *largest* of several linear expressions, for example the worst-case cost over three scenarios:

$$
\text{minimize}\quad \max\{\ell_1(\mathbf{x}),\ \ell_2(\mathbf{x}),\ \ell_3(\mathbf{x})\} \quad\text{over } \mathbf{x} \text{ satisfying linear constraints.}
$$

The objective is not a linear function, because of the max. But add one new decision variable $w$ that stands for "the largest value" and require it to be at least each expression:

$$
\text{minimize}\quad w \quad\text{subject to}\quad w \ge \ell_k(\mathbf{x}) \text{ for } k = 1, 2, 3, \text{ and the original constraints.}
$$

> **Theorem 1.2 (minimizing a maximum).** The two problems have the same optimal value, and $\mathbf{x}$ is optimal for the first if and only if $(\mathbf{x}, w)$ with $w = \max_k \ell_k(\mathbf{x})$ is optimal for the second.

**Proof.** Write $M(\mathbf{x}) = \max_k \ell_k(\mathbf{x})$ for the objective of the first problem. Two observations do all the work.

1. If $\mathbf{x}$ satisfies the original constraints, then $(\mathbf{x}, M(\mathbf{x}))$ is feasible for the second problem (because $M(\mathbf{x}) \ge \ell_k(\mathbf{x})$ for every $k$), and its objective value is $M(\mathbf{x})$.
2. If $(\mathbf{x}, w)$ is feasible for the second problem, then $\mathbf{x}$ satisfies the original constraints and $w \ge \ell_k(\mathbf{x})$ for every $k$, hence $w \ge M(\mathbf{x})$. So the plan $\mathbf{x}$ scores $M(\mathbf{x}) \le w$ in the first problem: at least as well as $(\mathbf{x}, w)$ scores in the second.

By observation 1, every value achievable in the first problem is achievable in the second; by observation 2, every value achievable in the second is matched or beaten in the first. So the two problems have the same optimal value; call it $v$.

Now the "if and only if". If $\mathbf{x}$ is optimal for the first problem, then by observation 1 the pair $(\mathbf{x}, M(\mathbf{x}))$ is feasible for the second with value $M(\mathbf{x}) = v$, so it is optimal there. Conversely, if $(\mathbf{x}, w)$ is optimal for the second problem, then $w = v$, and observation 2 gives $v \le M(\mathbf{x}) \le w = v$, where the first inequality holds because $\mathbf{x}$ is feasible for the first problem, whose optimal value is $v$. Hence $M(\mathbf{x}) = w = v$: the optimal $w$ equals the maximum, and $\mathbf{x}$ is optimal for the first problem. $\blacksquare$

This is again the idea of "bad feasible solutions that never win": the second problem allows $w$ larger than the max, but then lowering $w$ gives a better objective. It works because we are *minimizing* the max. Maximizing a max, or minimizing a min, would be a different situation, as the exercises show.

> **Worked example 1.10: minimizing a worst case**
>
> Minimize $\max\{2x + 3y,\ 5x + y,\ 4x + 2y\}$ subject to $x + y \ge 4$, $x \ge 0$, $y \ge 0$.
>
> Linear form: minimize $w$ subject to $2x + 3y \le w$, $5x + y \le w$, $4x + 2y \le w$, $x + y \ge 4$, $x, y \ge 0$.
>
> A computer finds $(x, y) = (4/3, 8/3)$ and $w = 32/3 \approx 10.67$. At that point the three expressions equal $8/3 + 8 = 32/3$, $20/3 + 8/3 = 28/3$ and $16/3 + 16/3 = 32/3$. The first and third are tied for the maximum.
>
> A proof of optimality: take weights $2/3$ and $1/3$ on the first and third expressions. For any feasible plan, $w \ge \tfrac23(2x + 3y) + \tfrac13(4x + 2y) = \tfrac83 x + \tfrac83 y = \tfrac83 (x + y) \ge \tfrac83 \cdot 4 = \tfrac{32}{3}$. The weights were chosen so that the coefficients of $x$ and $y$ match, which turns the bound into a multiple of $x + y$, the quantity the constraint controls.

### Absolute values, ratios and strict inequalities

Problem Set 1 and Recitation 1 apply the same ideas to other shapes.

- **Absolute value in a constraint.** $\lvert 0.9x_1 + 1.2x_2 \rvert \le 10$ says $-10 \le 0.9x_1 + 1.2x_2 \le 10$, which is two linear inequalities.
- **Minimizing an absolute value.** $\lvert u \rvert = \max\{u, -u\}$ is a maximum of two linear functions, so $\min \lvert 0.8x_1 + 0.9x_2 \rvert$ becomes $\min w$ with $0.8x_1 + 0.9x_2 \le w$ and $-0.8x_1 - 0.9x_2 \le w$. Again this works only because we are *minimizing*. A constraint that *forces* $\lvert u \rvert \ge k > 0$ cuts a hole out of the line, and its feasible set is not convex; it cannot be written as linear constraints.
- **Ratios.** Recitation 1 asks which of four programs are LPs. The constraint $(0.99x_1 + x_2)/x_2 \ge 2.7$ has a variable in the denominator. If we know that $x_2 \ge 1.5 > 0$, then multiplying by $x_2$ preserves the inequality and gives the linear $0.99x_1 + x_2 \ge 2.7x_2$, that is, $0.99x_1 - 1.7x_2 \ge 0$. If $x_2$ is free, so that it might be negative, multiplying by it could flip the inequality, and the trick is not available. This is why the fat-share constraint of Section 1.7 needed $F > 0$.
- **Strict inequalities** such as $x_1 - x_2 < 8$ are not allowed in an LP (Section 1.3).

For an LP you now have three tools: add a variable for a max or an absolute value in a *minimized* objective, split an absolute value constraint into two inequalities, and clear positive denominators.

## 1.11 Setting up a model in a spreadsheet

Tutorial 3 of the course teaches the practical side. The course uses Microsoft Excel's Solver add-in, which takes a spreadsheet that *calculates* the objective and the constraint totals from some input cells, and searches for input values that make the objective best while respecting the constraints. The key to using it, in the tutorial's wording, is to build a spreadsheet that tracks everything of interest (costs, profits, resource use), identify the cells that may be varied, identify the cell holding the objective, and then tell Solver the constraints.

### The layout

Here is the process for a small diet problem with original data: a student wants the cheapest lunch from four foods that meets nutrient minimums. Per serving:

| | Rice bowl | Lentil soup | Orange | Yogurt | Minimum needed |
|---|---|---|---|---|---|
| Calories | 350 | 230 | 60 | 150 | 600 |
| Protein (g) | 7 | 18 | 1 | 9 | 30 |
| Fibre (g) | 2 | 8 | 3 | 0 | 15 |
| Iron (mg) | 1 | 6 | 0 | 0 | 8 |
| Cost (cents) | 90 | 120 | 40 | 70 | |

The decision variables are the number of servings of each food. Solver will place them in the *changing cells*, which we fill with a trial plan to start (any non-negative numbers will do). We set up the sheet in three blocks, mirroring the model's three ingredients:

| Cell range | Content | Role |
|---|---|---|
| B3:E3 | trial servings: 2, 1, 1, 1 | decision variables (changing cells) |
| B8:E8 | cost per serving: 90, 120, 40, 70 | data (parameters) |
| B10 | =SUMPRODUCT(B3:E3, B8:E8) | objective (target cell) |
| B14:E17 | the nutrient table above | data (parameters) |
| F14:F17 | =SUMPRODUCT($B$3:$E$3, B14:E14), copied down | constraint left-hand sides |
| G14:G17 | the sign "$\ge$" | constraint direction (label only) |
| H14:H17 | 600, 30, 15, 8 | constraint right-hand sides |

The function `SUMPRODUCT` multiplies two ranges of the same length cell by cell and adds the products, which is exactly the sum $\sum_j c_j x_j$ of the algebraic form. It makes the formula easy to read, and it makes the spreadsheet match the model line by line. The dollar signs anchor the decision cells so that copying the formula down keeps pointing at row 3.

The trial plan of two rice bowls and one each of the other three foods costs $2(90) + 120 + 40 + 70 = 410$ cents. Its nutrient totals are calories $700 + 230 + 60 + 150 = 1140$, protein $14 + 18 + 1 + 9 = 42$, fibre $4 + 8 + 3 + 0 = 15$ and iron $2 + 6 = 8$. All four totals meet their minimum, so the trial plan is feasible; the spreadsheet shows this immediately.

<!-- visual:f1-5 -->

### Telling Solver the model

Open Data, then Solver, and fill in the Parameters dialog in the order the tutorial uses:

1. **Set Objective:** the cell B10. Choose **Min**, because we minimize cost.
2. **By Changing Variable Cells:** B3:E3.
3. **Subject to the Constraints:** add F14:F17 $\ge$ H14:H17. If both sides are ranges of the same length Solver treats this as four separate constraints.
4. Tick **Make Unconstrained Variables Non-Negative**, which supplies the non-negativity constraints $x_j \ge 0$.
5. Set **Select a Solving Method** to **Simplex LP**. The other methods are meant for non-linear programs; the tutorial recommends Simplex LP when the model is linear.
6. Click **Solve**.

Solver then overwrites the trial values in B3:E3 with the best plan it finds, and every formula recalculates. For our diet, the optimal plan is $15/26 \approx 0.577$ servings of rice bowl and $45/26 \approx 1.731$ servings of lentil soup, with no oranges or yogurt, for a cost of $6750/26 \approx 259.6$ cents. You can check the two constraints that bind: calories $350(15/26) + 230(45/26) = 15600/26 = 600$ and fibre $2(15/26) + 8(45/26) = 390/26 = 15$. Protein is $7(15/26) + 18(45/26) = 915/26 \approx 35.2 \ge 30$ and iron is $(15 + 270)/26 \approx 10.96 \ge 8$, both with slack.

> **Worked example 1.11: reading what Solver returns**
>
> The plan "0.577 rice bowls and 1.731 bowls of soup" is another example of divisibility. The tutorial's own diet example (brownies, ice cream, cola and cheese cake) behaves the same way: its optimum is 3 scoops of ice cream and 1 cola, costing 90 cents, with the chocolate and sugar minimums exactly met.
>
> If our student wants whole servings, we would add integer restrictions. The tutorial notes that Solver's constraint types include "int" for integer and "bin" for binary, alongside $\le$, $\ge$ and $=$. Adding them turns the model into an integer program. Do not simply round: for the diet above, rounding $(0.577, 1.731)$ to $(1, 2)$ gives calories $350 + 460 = 810$ and cost $90 + 240 = 330$ cents, which is feasible but much more expensive than $259.6$.

### Common mistakes in a spreadsheet model

- Typing numbers into the formulas instead of referencing the data cells. Then changing the data does not change the model.
- Forgetting the non-negativity box, so Solver proposes negative servings.
- Pointing the objective at the wrong cell, or choosing Max when the aim is Min.
- Referencing the changing cells relatively (without dollar signs) and copying a formula, so a row refers to the wrong cells.
- Selecting a non-linear method for a linear model, which may give approximate answers or run into trouble the linear method does not have.

## 1.12 A modeling checklist

The skill of this chapter is mostly judgment. Before trusting a model, run through these questions.

1. **Variables.** Are they defined with units ("kits", "kg", "hours per week")? Do they fully describe a plan? Is any quantity I need a calculation from the variables rather than a variable?
2. **Objective.** Is it one number? Is it linear in the variables? Is the direction (max or min) right?
3. **Constraints.** Is every one linear? Does each term have the same units? Is the inequality pointing the right way: a *resource* gets a $\le$; a *requirement* (nutrient, demand to be met) gets a $\ge$? Did I include non-negativity and obvious bounds?
4. **Hidden nonlinearity.** Are there products of variables, ratios, absolute values, or maxima? Which of the tricks of Section 1.10 apply, and in which direction (minimize or maximize)?
5. **Assumptions.** Are proportionality, additivity and divisibility acceptable here?
6. **Test.** Can I build one plan by hand, compute its objective and check each constraint? Does the solver's answer agree with common sense (the binding constraints are the expensive ones)?

A model can also be **infeasible**, meaning that no plan satisfies all the constraints, or **unbounded**, meaning that the objective can be improved without limit. Either result usually points to a modeling mistake (a wrong inequality direction or a forgotten limit), because real decisions have feasible plans and finite value. How algorithms detect these cases is a topic of later chapters.

## 1.13 Exercises

1. **(Concept)** Say which of these are linear programs as written. For each one that is not, say whether it is a non-linear program, an integer program, or can be rewritten as an LP, and how. (a) maximize $3x + 2y$ subject to $x + y \le 4$, $x - y = 1$, $x, y \ge 0$. (b) minimize $2x + y$ subject to $x + y \ge 1$, $x > 0$, $y \ge 0$. (c) maximize $xy$ subject to $x + y \le 10$, $x, y \ge 0$. (d) minimize $\lvert x \rvert + \lvert y \rvert$ subject to $x + y = 3$. (e) minimize $2x + y$ subject to $x/y \ge 3$, $y \ge 1$. (f) maximize $3x + 2y$ subject to $x + y \le 4.5$, $x$ and $y$ whole numbers, $x, y \ge 0$.
2. **(Computation)** In a pie contest lasting 90 minutes, a torte takes 3 minutes and scores 7 points, and a pie takes 2 minutes and scores 5 points. Max can eat at most 40 items in total. Formulate the LP, find the optimal plan by checking corners, and prove optimality by combining the constraints. Would the optimum change if the limit of 40 items were removed?
3. **(Computation)** In the DTC model of Section 1.4, evaluate the plans $(K, S) = (25, 15)$, $(20, 25)$ and $(30, 10)$. State which are feasible, their profits, and for the feasible ones the slack of each of the five constraints.
4. **(Application)** A charity wants to reach at least 150000 people. Television spots reach 40000 people, cost \$500 and are limited to 8; newspaper adverts reach 10000, cost \$100, limit 20; e-mail campaigns reach 2000, cost \$5, limit 40. (a) Write the model in algebraic form with parameters $a_j$, $c_j$, $d_j$, $b$. (b) Find the cheapest plan and prove it is optimal.
5. **(Computation)** In the pottery studio of Section 1.5, suppose 10% of every working day must be set aside for cleaning, so only 90% of the time is available for production. Rewrite the time constraint in each of the three formulations (A, B and C), find the new optimal plan in the coordinates of Formulation B, and say what happened to the shelf-space constraint.
6. **(Application)** Adapt the postal-worker model: workers now work four consecutive days and have three consecutive days off. The daily demands for Monday to Sunday are $8, 6, 7, 9, 5, 4, 3$. Formulate the LP, show that the whole-number plan $\mathbf{x} = (6, 0, 2, 1, 2, 0, 0)$ is feasible, and prove that no schedule uses fewer than 11 workers.
7. **(Proof)** Show that if $\mathbf{u}$ and $\mathbf{v}$ both satisfy a linear constraint (of the form $\le$, $\ge$ or $=$), then so does $\lambda\mathbf{u} + (1 - \lambda)\mathbf{v}$ for every $\lambda$ with $0 \le \lambda \le 1$. Deduce that the feasible region of an LP contains the whole segment between any two feasible plans, and that the objective value at a point of the segment is the weighted average of the objective values at the ends. Illustrate with the DTC plans $(40, 20/3)$ and $(0, 30)$. Why does this fail once integer restrictions are added?
8. **(Concept)** Decide whether each function is convex (on the stated domain) and justify. (a) $f(x) = 3x^2 - x$. (b) $g(x) = -\ln x$ for $x > 0$. (c) $h(x) = \sin x$ on $[0, 2\pi]$. (d) $k(x) = \max\{x,\ 2x - 3,\ 5 - x\}$. (e) $m(x) = \min\{x, 1\}$.
9. **(Application)** Three facilities have capacities $30$, $25$ and $20$ and three customers need exactly $15$, $20$ and $25$ units. The unit shipping costs $c_{ij}$ (facility $i$ to customer $j$) are row 1: $3, 5, 8$; row 2: $6, 2, 4$; row 3: $7, 4, 3$. Write the model in the algebraic form of Section 1.6, then verify that shipping $x_{11} = 15$, $x_{22} = 20$, $x_{23} = 5$, $x_{33} = 20$ is feasible with cost 165, and prove that no plan is cheaper.
10. **(Application)** (Adapted from Tutorial 3.) A small caterer cooks hummus, moussaka and tabouleh each day. Hummus: 10 portions per cooking hour, 20 per packaging hour, 30 per delivery hour. Moussaka: 5, 15 and 15. Tabouleh: 15, 25 and 30. The available hours per day are 4 cooking, 2 packaging and 2 delivery. Net profit per portion is \$6, \$10 and \$4.50. Customers want at most 20, 10 and 30 portions. Write the LP, describe how you would lay it out in a spreadsheet (which cells are changing cells, target cell and constraint cells), and verify that $(8, 6, 30)$ is feasible with profit 243 and identify the binding constraints.
11. **(Concept)** A shop has employees who work six days a week and take one day off, which may differ between employees. The shop needs $10, 9, 9, 10, 12, 14, 11$ people on Monday to Sunday. Let $x_j$ be the number of employees whose day off is day $j$. Formulate the LP, give two different lower bounds on the staff size $W = \sum_j x_j$, and find the optimal $W$.
12. **(Proof)** In the excess-and-deficit model of Section 1.8, suppose a deficit costs $p$ per worker and an excess costs $q$ per worker, where the coverage equation is $\text{cov}_t + d_t - e_t = \text{demand}_t$. Show that all optimal solutions have $d_t e_t = 0$ when $p + q > 0$. What goes wrong if $p = 5$ and $q = -6$?
13. **(Application)** (Adapted from Problem Set 1.) Write the pottery studio of Section 1.5 in the algebraic notation: $n$ product types, $x_j$ the number of days devoted to product $j$, $p_j$ the pieces per day if the day is devoted to product $j$, $P$ the number of production days per week, $s_j$ the shelf space per piece, $S$ the total shelf space, $r_j$ the profit per piece, $d_j$ the weekly maximum demand and $b_j$ the weekly minimum delivery. Fill in the data and verify that $\mathbf{x} = (1.5, 2.2, 1.3)$ days gives profit 6370.
14. **(Computation)** Three stocks have expected returns $8$, $10$ and $14$ percent and the covariance matrix $\begin{bmatrix} 4 & 1 & 0\\ 1 & 9 & 2\\ 0 & 2 & 16\end{bmatrix}$. For the portfolio $\mathbf{x} = (0.4, 0.4, 0.2)$ compute the expected return, the variance and the standard deviation. Then compute the variance of the portfolio $2\mathbf{x}$ and explain why this shows that variance is not a linear function of the holdings.
15. **(Concept)** In each scenario name the LP assumption (proportionality, additivity or divisibility) that is violated, and say whether an integer program could repair it. (a) A supplier charges \$5 per unit for the first 100 units and \$4 per unit above 100. (b) Two products share a market, so selling more of product A reduces the demand for product B. (c) The model suggests renting 3.4 delivery trucks. (d) Making a product at all requires a \$200 set-up cost, whatever the quantity.
16. **(Derivation)** (a) Write as an LP: minimize $\lvert x - 2y \rvert + \lvert y - 3 \rvert$ subject to $x + y \le 4$, $x, y \ge 0$, and solve it. (b) Write the percentage rule "$x$ is at most 40% of $x + y + z$" as a linear constraint. (c) Explain why $\max\{x, y\} \le 5$ can be used in an LP but $\max\{x, y\} \ge 5$ cannot.
17. **(Proof)** Prove that maximizing the *minimum* of linear functions is equivalent to a linear program: $\max_{\mathbf{x}} \min_k \ell_k(\mathbf{x})$ equals the optimum of $\max\ w$ subject to $w \le \ell_k(\mathbf{x})$ for all $k$. Apply it to maximize $\min\{2x + y,\ x + 3y\}$ subject to $x + y \le 4$, $x, y \ge 0$, and give a proof of optimality.
18. **(Application, beyond the course)** A factory must supply 60 units in month 1 and 100 units in month 2. It can make at most 80 units per month at \$5 per unit, and any unit made in month 1 and kept for month 2 costs \$1 to store. Formulate the LP, with $x_t$ the units made in month $t$ and $I_1$ the stock carried from month 1 to month 2, and find the cheapest plan.
19. **(Concept)** In the student lunch of Section 1.11, suppose that no food may be served more than once per person. Show that the model is infeasible, using a single inequality. What is the smallest cap $k$ on servings of each food that makes the model feasible?

### Solutions

> **Solution 1.1**
>
> (a) is an LP: linear objective, one inequality, one equality, non-negativity. (b) is not an LP because of the strict inequality $x > 0$; the nearest LP replaces it by $x \ge 0$ (or $x \ge \varepsilon$). (c) is a non-linear program, since $xy$ is a product of variables. None of the rewriting tricks of Section 1.10 applies to a product of two variables, so it stays non-linear. (d) as written is not an LP because of $\lvert x \rvert$ and $\lvert y \rvert$, but since the absolute values are *minimized*, it is equivalent to the LP: minimize $u + v$ subject to $-u \le x \le u$, $-v \le y \le v$, $x + y = 3$ (Section 1.10). (e) is not an LP because of the variable denominator, but since $y \ge 1 > 0$ we may multiply by $y$ without flipping the inequality: minimize $2x + y$ subject to $x - 3y \ge 0$, $y \ge 1$. (f) is an integer program: an LP plus the requirement that the variables are whole numbers.

> **Solution 1.2**
>
> Let $x$ be the tortes and $y$ the pies. Maximize $7x + 5y$ subject to $3x + 2y \le 90$, $x + y \le 40$, $x, y \ge 0$.
>
> Corners: $(0, 0)$ scores 0. On $y = 0$ the time constraint gives $x = 30$ (and $30 \le 40$), score $210$. On $x = 0$ the item limit gives $y = 40$ (time: $80 \le 90$), score $200$. The lines $3x + 2y = 90$ and $x + y = 40$ meet where $3x + 2(40 - x) = 90$, so $x = 10$, $y = 30$, score $70 + 150 = 220$. The best corner is $(10, 30)$ with 220 points.
>
> Proof: $2(3x + 2y) + (x + y) = 7x + 5y$, so for every feasible plan $7x + 5y \le 2(90) + 40 = 220$. The plan $(10, 30)$ reaches it, so it is optimal.
>
> Without the item limit, a pie scores $5/2 = 2.5$ points per minute against $7/3 \approx 2.33$ for a torte, so Max would eat 45 pies for 225 points. So the limit matters: it is binding at the optimum.

> **Solution 1.3**
>
> $(25, 15)$: gathering $2(25) + 3(15) = 95 \le 100$, smoothing $25 + 30 = 55 \le 60$, delivery $40 \le 50$, $25 \le 40$, $15 \le 30$. Feasible, profit $75 + 75 = 150$. Slacks: $5, 5, 10, 15, 15$.
>
> $(20, 25)$: gathering $40 + 75 = 115 > 100$. Infeasible (smoothing $20 + 50 = 70 > 60$ also fails).
>
> $(30, 10)$: gathering $60 + 30 = 90$, smoothing $30 + 20 = 50$, delivery $40$, $30 \le 40$, $10 \le 30$. Feasible, profit $90 + 50 = 140$. Slacks: $10, 10, 10, 10, 20$.
>
> Both feasible plans earn less than the optimum 160, as they must.

> **Solution 1.4**
>
> (a) Let $x_j$ be the number of campaigns of type $j$ (1 television, 2 newspaper, 3 e-mail), $a = (40000, 10000, 2000)$, $c = (500, 100, 5)$, $d = (8, 20, 40)$, $b = 150000$, $n = 3$. Minimize $\sum_{j=1}^{n} c_j x_j$ subject to $\sum_{j=1}^{n} a_j x_j \ge b$ and $0 \le x_j \le d_j$.
>
> (b) Cost per person reached: television $0.0125$, newspaper $0.01$, e-mail $0.0025$. Use the cheapest first: 40 e-mail campaigns reach $80000$ at cost \$200. The remaining $70000$ come from $7$ newspaper adverts, at \$700. The plan $(0, 7, 40)$ reaches $150000$ and costs \$900.
>
> Proof of optimality: let $R_e = 2000 x_3 \le 80000$ be the e-mail reach and $R_o$ the reach from the other two media, so $R_o \ge 150000 - R_e$. Television and newspaper both cost at least \$0.01 per person, so the cost is at least $0.0025 R_e + 0.01 R_o \ge 0.0025 R_e + 0.01(150000 - R_e) = 1500 - 0.0075 R_e \ge 1500 - 0.0075(80000) = 900$.

> **Solution 1.5**
>
> A: $x_1 + x_2 + x_3 \le 0.9$. B: $y_1/400 + y_2/250 + y_3/100 \le 4.5$ (90% of 5 days). C: $z_3 \le 36$ (90% of 40 hours).
>
> The new optimum in B's coordinates is $(y_1, y_2, y_3) = (600, 0, 300)$: days used $1.5 + 3 = 4.5$, profit $3(600) + 14(300) = 1800 + 4200 = 6000$ (down from 6370). Bowls are dropped. In the original plan bowls were used only because shelf space ran out: vases earn more per hour (\$175 against \$156.25 for bowls) but need more shelf space per hour (3.75 units against 3.125). With 4.5 days, the mug contract takes 1.5 days and the remaining 3 days fill exactly 300 vases, which fit on the shelves and stay below the vase demand of 400, so time is the only scarce resource left and it goes to the product with the best profit per hour.
>
> Shelf space used: $0.06(600) + 0.30(300) = 36 + 90 = 126 \le 130$, so the shelf constraint no longer binds; time and the mug contract do.

> **Solution 1.6**
>
> Let $x_j$ be the number of workers whose four-day block starts on day $j$. Minimize $\sum_j x_j$ subject to coverage constraints $x_1 + x_5 + x_6 + x_7 \ge 8$ (Mon), $x_1 + x_2 + x_6 + x_7 \ge 6$ (Tue), $x_1 + x_2 + x_3 + x_7 \ge 7$ (Wed), $x_1 + x_2 + x_3 + x_4 \ge 9$ (Thu), $x_2 + x_3 + x_4 + x_5 \ge 5$ (Fri), $x_3 + x_4 + x_5 + x_6 \ge 4$ (Sat), $x_4 + x_5 + x_6 + x_7 \ge 3$ (Sun), $x \ge 0$. (Day $t$ is covered by blocks starting on the day $t$ itself or any of the three days before it.)
>
> For $\mathbf{x} = (6, 0, 2, 1, 2, 0, 0)$ the coverages are Mon $6 + 2 + 0 + 0 = 8$, Tue $6 + 0 + 0 + 0 = 6$, Wed $6 + 0 + 2 + 0 = 8$, Thu $6 + 0 + 2 + 1 = 9$, Fri $0 + 2 + 1 + 2 = 5$, Sat $2 + 1 + 2 + 0 = 5$, Sun $1 + 2 + 0 + 0 = 3$, all at least the demand. The total is $11$.
>
> Lower bound: look at Monday, Thursday and Friday, with demand $8 + 9 + 5 = 22$. The days *not* in this list are Tuesday, Wednesday, Saturday and Sunday, and no three of them are consecutive (Wednesday is followed by Thursday, Sunday by Monday, and so on). So any three consecutive days off include at least one listed day, and every worker covers at most 2 of the three listed days. Hence $2W \ge 22$, $W \ge 11$, and the plan is optimal.

> **Solution 1.7**
>
> Suppose $\mathbf{a} \cdot \mathbf{u} \le b$ and $\mathbf{a} \cdot \mathbf{v} \le b$, and let $\mathbf{w} = \lambda\mathbf{u} + (1-\lambda)\mathbf{v}$ with $0 \le \lambda \le 1$. Then $\mathbf{a} \cdot \mathbf{w} = \lambda\,\mathbf{a}\cdot\mathbf{u} + (1-\lambda)\,\mathbf{a}\cdot\mathbf{v} \le \lambda b + (1-\lambda) b = b$, where the inequality uses $\lambda \ge 0$ and $1 - \lambda \ge 0$. The $\ge$ case is identical, and for "$=$" both sides are equal, so $\mathbf{a}\cdot\mathbf{w} = b$.
>
> Every constraint of an LP is of this form, so a plan satisfying all constraints at both ends satisfies all of them at every point of the segment. For the objective, $\mathbf{c}\cdot\mathbf{w} = \lambda\,\mathbf{c}\cdot\mathbf{u} + (1-\lambda)\,\mathbf{c}\cdot\mathbf{v}$ is exactly the weighted average of the two ends.
>
> DTC with $\lambda = 1/2$: the midpoint of $(40, 20/3)$ and $(0, 30)$ is $(20, 55/3)$. Gathering $40 + 55 = 95 \le 100$, smoothing $20 + 110/3 = 170/3 \approx 56.7 \le 60$, delivery $115/3 \approx 38.3 \le 50$, $20 \le 40$, $55/3 \le 30$. Feasible. Profit $60 + 275/3 = 455/3 \approx 151.67$, the average of $460/3 \approx 153.33$ and $150$.
>
> With integer restrictions the property fails: $(1, 0)$ and $(0, 1)$ are whole-number points, but their midpoint $(0.5, 0.5)$ is not.

> **Solution 1.8**
>
> (a) Convex: $f'' = 6 > 0$ everywhere (or a sum of the convex $3x^2$ and the linear $-x$; Theorem 1.1). (b) Convex: $g'' = 1/x^2 > 0$ on $x > 0$. (c) Not convex: $x = 0$, $y = \pi$, $\lambda = 1/2$ gives $h(\pi/2) = 1$, but the chord height is $(0 + 0)/2 = 0$, and $1 \le 0$ is false. (d) Convex: a maximum of three linear functions (Theorem 1.1 and the remark that linear functions are convex). (e) Not convex: $x = 0$, $y = 2$, $\lambda = 1/2$ gives $m(1) = 1$, but the chord height is $(0 + 1)/2 = 0.5$, and $1 \le 0.5$ is false. ($m$ is concave: the minimum of linear functions.)

> **Solution 1.9**
>
> Model: $x_{ij}$ = units from facility $i$ to customer $j$. Minimize $\sum_{i=1}^{3}\sum_{j=1}^{3} c_{ij} x_{ij}$ subject to $\sum_{i=1}^{3} x_{ij} = d_j$ for $j = 1, 2, 3$ with $d = (15, 20, 25)$; $\sum_{j=1}^{3} x_{ij} \le s_i$ for $i = 1, 2, 3$ with $s = (30, 25, 20)$; $x_{ij} \ge 0$.
>
> Check the plan: customer 1 receives 15, customer 2 receives 20, customer 3 receives $5 + 20 = 25$, all exactly their demands. Facility 1 ships $15 \le 30$, facility 2 ships $20 + 5 = 25 \le 25$, facility 3 ships $20 \le 20$. The cost is $3(15) + 2(20) + 4(5) + 3(20) = 45 + 40 + 20 + 60 = 165$.
>
> Optimality: each unit delivered costs at least the cheapest cost in its customer's column: 3 for customer 1, 2 for customer 2, 3 for customer 3. That gives at least $15 \cdot 3 + 20 \cdot 2 + 25 \cdot 3 = 160$. But customer 3's cheapest facility (facility 3, capacity 20) can supply only 20 of the 25 units, so at least 5 units of customer 3 are supplied at cost at least 4 (the next cheapest is 4), costing at least 1 more per unit. The total is at least $160 + 5 = 165$.

> **Solution 1.10**
>
> Variables $H, M, T \ge 0$ portions. Maximize $6H + 10M + 4.5T$ subject to cooking $H/10 + M/5 + T/15 \le 4$, packaging $H/20 + M/15 + T/25 \le 2$, delivery $H/30 + M/15 + T/30 \le 2$, and $H \le 20$, $M \le 10$, $T \le 30$.
>
> Spreadsheet: changing cells hold $H, M, T$. A data block holds the hours per portion (the reciprocals above) and profits per portion. The target cell is =SUMPRODUCT(changing cells, profit row). Each of the three time rows has a total =SUMPRODUCT(changing cells, that row's hours-per-portion) in the constraint column, with sign $\le$ and right-hand side 4, 2, 2. The demand limits are constraints on the changing cells themselves. Set Max, tick non-negative, choose Simplex LP.
>
> At $(8, 6, 30)$: cooking $0.8 + 1.2 + 2 = 4$ (tight), packaging $0.4 + 0.4 + 1.2 = 2$ (tight), delivery $8/30 + 0.4 + 1 = 5/3 \le 2$ (slack $1/3$), demands $8 \le 20$, $6 \le 10$, $30 \le 30$ (tight). Profit $48 + 60 + 135 = 243$. The binding constraints are cooking, packaging and tabouleh demand.

> **Solution 1.11**
>
> A day-$j$-off employee works every other day, so the coverage on day $t$ is $W - x_t$ where $W = \sum_j x_j$. Minimize $\sum_j x_j$ subject to $\sum_j x_j - x_t \ge d_t$ for $t = 1, \ldots, 7$ and $x_j \ge 0$.
>
> Bound 1: adding the seven coverage constraints gives $7W - W = 6W \ge 10 + 9 + 9 + 10 + 12 + 14 + 11 = 75$, so $W \ge 12.5$. Bound 2: since $x_t \ge 0$, the Saturday constraint gives $W \ge d_6 + x_6 \ge 14$. The second bound is stronger.
>
> The plan $x = (4, 5, 5, 0, 0, 0, 0)$ has $W = 14$ and coverage $10, 9, 9, 14, 14, 14, 14$, which is at least the demands $10, 9, 9, 10, 12, 14, 11$. So $W = 14$ is optimal. (The averaging bound 12.5 is valid but not tight, because the busiest day dominates.)

> **Solution 1.12**
>
> Suppose a feasible solution has $d_t > 0$ and $e_t > 0$. Let $m = \min\{d_t, e_t\}$ and reduce both by $m$. The difference $d_t - e_t$ is unchanged, so the equation holds, and both stay non-negative. The cost changes by $-(p + q)m < 0$ when $p + q > 0$. So such a solution is not optimal, and in every optimal solution $d_t e_t = 0$.
>
> With $p = 5$ and $q = -6$, $p + q = -1 < 0$. Now *increasing* both $d_t$ and $e_t$ by $m$ keeps the equation true and changes the cost by $(p + q)m = -m$. Letting $m \to \infty$ drives the cost to $-\infty$: the model is unbounded and has no optimal solution, because excess is rewarded more than a deficit is punished. (When $p + q = 0$ the cost does not change and bad solutions can tie with good ones.)

> **Solution 1.13**
>
> Maximize $\sum_{j=1}^{n} r_j p_j x_j$ subject to $\sum_{j=1}^{n} x_j \le P$ (days), $\sum_{j=1}^{n} s_j p_j x_j \le S$ (shelf space), $b_j \le p_j x_j \le d_j$ for each $j$ (delivery and demand), $x_j \ge 0$.
>
> Data: $n = 3$, $p = (400, 250, 100)$, $P = 5$, $s = (0.06, 0.10, 0.30)$, $S = 130$, $r = (3, 5, 14)$, $d = (1500, 1000, 400)$, $b = (600, 0, 0)$.
>
> At $\mathbf{x} = (1.5, 2.2, 1.3)$: days $1.5 + 2.2 + 1.3 = 5 \le 5$. Pieces $p_jx_j = (600, 550, 130)$, all within $[b_j, d_j]$. Shelf space $s_jp_j = (24, 25, 30)$, so the use is $24(1.5) + 25(2.2) + 30(1.3) = 36 + 55 + 39 = 130 \le 130$. Profit $3(600) + 5(550) + 14(130) = 1800 + 2750 + 1820 = 6370$. These are the days (Formulation A's fractions times 5): $0.3 \cdot 5$, $0.44 \cdot 5$, $0.26 \cdot 5$.

> **Solution 1.14**
>
> Expected return: $0.4(8) + 0.4(10) + 0.2(14) = 3.2 + 4 + 2.8 = 10.0$ percent.
>
> Variance: diagonal terms $4(0.16) + 9(0.16) + 16(0.04) = 0.64 + 1.44 + 0.64 = 2.72$. Off-diagonal: $2[\,1(0.4)(0.4) + 0(0.4)(0.2) + 2(0.4)(0.2)\,] = 2(0.16 + 0 + 0.16) = 0.64$. Total variance $3.36$, standard deviation $\sqrt{3.36} \approx 1.833$ percent.
>
> For $2\mathbf{x} = (0.8, 0.8, 0.4)$ every product $x_ix_j$ is multiplied by 4, so the variance is $4 \times 3.36 = 13.44$. A linear function would double (proportionality), not quadruple. Variance is a quadratic function, which is why a variance constraint makes the model non-linear.

> **Solution 1.15**
>
> (a) Proportionality: the cost per unit changes with the quantity. An integer program with extra variables for each price tier can model it (this is the kind of technique the course covers in the integer programming lectures). (b) Additivity: the effects of A and B on demand do not simply add. One may model the interaction with a different formulation of the demand, but this model is not linear unless the interaction is itself linear. (c) Divisibility: trucks must be whole; an integer program with integer variables repairs it. (d) Proportionality: the cost is zero at 0 units and \$200 plus the unit costs at any positive quantity, so it is not proportional to the quantity; a yes-or-no (binary) variable for "the product is made" repairs it.

> **Solution 1.16**
>
> (a) Introduce $u \ge \lvert x - 2y \rvert$ and $v \ge \lvert y - 3 \rvert$: minimize $u + v$ subject to $-u \le x - 2y \le u$, $-v \le y - 3 \le v$, $x + y \le 4$, $x, y \ge 0$. A computer gives $x = 8/3$, $y = 4/3$, $u = 0$, $v = 5/3$, with optimum $5/3$. Check: $x - 2y = 0$ and $\lvert y - 3 \rvert = 5/3$. Proof that this is optimal: for any number $t$, $\lvert t \rvert \ge -t/3$ and $\lvert t \rvert \ge -t$. So the objective is at least $-\tfrac13(x - 2y) - (y - 3) = 3 - \tfrac13(x + y) \ge 3 - \tfrac43 = \tfrac53$, using $x + y \le 4$. The weights were chosen so that the coefficients of $x$ and $y$ in the bound are equal.
>
> (b) $x \le 0.4(x + y + z)$ becomes $0.6x - 0.4y - 0.4z \le 0$.
>
> (c) $\max\{x, y\} \le 5$ means both $x \le 5$ and $y \le 5$, which is two linear constraints. $\max\{x, y\} \ge 5$ means "$x \ge 5$ or $y \ge 5$"; the feasible set is the union of two half-planes, which is not the intersection of linear constraints (it is not convex: $(5, 0)$ and $(0, 5)$ qualify, but the midpoint $(2.5, 2.5)$ does not).

> **Solution 1.17**
>
> Multiply by $-1$: $\max_{\mathbf{x}} \min_k \ell_k = -\min_{\mathbf{x}} \max_k (-\ell_k)$. The functions $-\ell_k$ are linear, so Theorem 1.2 says that $\min_{\mathbf{x}} \max_k (-\ell_k(\mathbf{x}))$ equals $\min w'$ subject to $w' \ge -\ell_k(\mathbf{x})$. Put $w = -w'$: this is $\max w$ subject to $w \le \ell_k(\mathbf{x})$, with the same optimal $\mathbf{x}$.
>
> Example: maximize $w$ subject to $w \le 2x + y$, $w \le x + 3y$, $x + y \le 4$, $x, y \ge 0$. The two expressions are equal when $x = 2y$, and with $x + y = 4$ this gives $(x, y) = (8/3, 4/3)$ and $w = 16/3 + 4/3 = 20/3$ (check: $8/3 + 4 = 20/3$). Proof of optimality: $w \le \tfrac23(2x + y) + \tfrac13(x + 3y) = \tfrac53 x + \tfrac53 y = \tfrac53(x + y) \le \tfrac53 \cdot 4 = \tfrac{20}{3}$. The weights $2/3$ and $1/3$ make the two coefficients equal.

> **Solution 1.18**
>
> Variables: $x_1, x_2 \in [0, 80]$ (units made) and $I_1 \ge 0$ (stock carried). Minimize $5x_1 + 5x_2 + 1\cdot I_1$ subject to month 1: $x_1 - I_1 = 60$ (what is made minus the stock carried equals demand) and month 2: $I_1 + x_2 \ge 100$.
>
> Month 2 needs $I_1 + x_2 \ge 100$ and $x_2 \le 80$, so $I_1 \ge 20$, hence $x_1 = 60 + I_1 \ge 80$. With $x_1 \le 80$ this forces $I_1 = 20$, $x_1 = 80$, and $x_2 = 80$ gives exactly 100 units available. The cost is $5(80) + 5(80) + 20 = 820$. In fact it is the only feasible plan, so it is optimal. (This is "Beyond the course": multi-period inventory models are a standard use of LP, but this example is the author's.)

> **Solution 1.19**
>
> With at most one serving of each food, the most fibre one can get is $2 + 8 + 3 + 0 = 13$ grams, but at least 15 grams are required. So the fibre constraint cannot be met and the model is infeasible.
>
> With cap $k$ on each food, the most fibre is $13k$, so $13k \ge 15$ requires $k \ge 15/13 \approx 1.154$. The other limits are weaker: the most iron is $7k \ge 8$ needs $k \ge 8/7 \approx 1.143$, the most protein $35k \ge 30$ needs $k \ge 6/7$, and the most calories $790k \ge 600$ needs $k \ge 0.76$. At $k = 15/13$ all four are satisfied by serving $15/13$ of every food, for instance iron $7(15/13) \approx 8.08 \ge 8$. So the smallest feasible cap is $k = 15/13$.

## 1.14 Summary

Modeling an optimization problem means answering three questions in order: what can be chosen (decision variables, chosen so that they completely describe a plan), how plans are ranked (a single objective), and what limits the choices (constraints, including non-negativity). A model is a **linear program** when the objective and all constraints are linear functions, with non-strict inequalities. Linearity quietly assumes proportionality, additivity and divisibility, and these should be questioned.

Typical LP families and their pattern:

- **Product mix:** variables are quantities of each product; resource constraints $\sum_j a_{ij}x_j \le b_i$; profit objective.
- **Diet and blending:** requirements $\sum_j a_{ij}x_j \ge r_i$ and percentage rules cleared of their denominators.
- **Scheduling:** variables describe an entire shift, so that rules such as "five days on, two off" are built into the variables.
- **Transportation:** two-index variables $x_{ij}$ with sums over rows and columns.

An **algebraic formulation** replaces numbers by parameters ($a_{ij}$, $b_i$, $c_j$, $d_j$), indices and sums, so that one model describes any amount of data. A **spreadsheet** formulation puts decision variables in changing cells, computes the objective and the left-hand sides of the constraints with SUMPRODUCT, and lets Solver search.

Non-linear functions can sometimes be handled: a convex function is one whose chords lie on or above its graph; sums, non-negative multiples and maxima of convex functions are convex (Theorem 1.1); minimizing a maximum (or an absolute value) of linear functions becomes an LP with one extra variable (Theorem 1.2); ratios can be cleared when the denominator is known to be positive. Products of variables (as in the variance of a portfolio) cannot.

> **Key idea: what to remember**
>
> 1. Define variables, objective and constraints separately, and check units.
> 2. Use $\le$ for limits on resources and $\ge$ for requirements.
> 3. Linear means a weighted sum with constant weights: no products, ratios, powers or absolute values of variables.
> 4. A model may allow bad feasible solutions provided the objective makes them lose.
> 5. Do not round an LP solution blindly: whole-number problems are different problems.

## Sources

Course: MIT OpenCourseWare, 15.053 *Optimization Methods in Management Science*, Spring 2013, https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/ (Creative Commons licence terms on the course site).

- Lecture 1, *Introduction*: Max's pie-eating LP, terminology, linear functions and linear programs, non-linear and integer programs, David's Tool Corporation data (Sections 1.2 to 1.4).
- Lecture 2, *Formulations of linear and non-linear programs*: the McDonald's meal LP, portfolio optimization and its variance risk measure, convex functions, postal worker scheduling with the excess and deficit variables (Sections 1.7 to 1.10). The slide's 193.5 variance and the 1770 sodium coefficient were corrected as explained in the text.
- Tutorial 1, *Introduction to LP formulations*: the three elements of an optimization problem (Section 1.2).
- Tutorial 2, *Algebraic formulations*: parameters versus variables, summation notation, algebraic form of DTC (Section 1.6).
- Tutorial 3, *Microsoft Excel Solver techniques*: spreadsheet layout, SUMPRODUCT, the Solver parameters dialog, the dessert diet example and the caterer practice problem (Section 1.11, Exercise 10, adapted).
- Problem Set 1 (both groups) and its solutions: the three formulations of a production problem and the algebraic version (Section 1.5, Exercise 13, adapted); reformulation of a maximum and an absolute value (Section 1.10); the gasoline blending structure (Section 1.7; Worked example 1.7b is an original, fully solved small version of that structure, not the problem set's data).
- Recitation 1 problems and solutions: convexity questions, which programs are linear, the algebraic transportation formulation (Sections 1.6 and 1.10, Exercises 8 and 9, adapted).

Author-created examples with original numbers, modeled on the course's problem types: the pottery studio, the bakery advertising problem, the coffee blend, the student lunch, and Exercises 2 to 7, 11, 12, 14 to 19. Exercise 18 goes beyond the course material. Numerical results in this chapter were computed independently with a linear programming solver and checked in the chapter's verification script.
