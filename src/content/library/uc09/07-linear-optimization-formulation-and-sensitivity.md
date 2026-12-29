## 7.1 A factory with three scarce metals

Jordan Alloy Corporation, the company in one of the 15.060 homework problems, makes four alloys that the problem calls W, X, Y and Z. Each alloy is a mixture of three metals: aluminum, copper and magnesium. The supply of each metal is limited every month, and each alloy earns a different amount per ton. The table below is the data of the problem (15.060 Homework 6, "Jordan Alloy Table 7.38").

| Metal | W | X | Y | Z | Availability (tons/month) |
|---|---|---|---|---|---|
| Aluminum | 0.30 | 0.40 | 0.10 | 0.15 | 600 |
| Copper | 0.30 | 0.10 | 0.25 | 0.40 | 400 |
| Magnesium | 0.40 | 0.50 | 0.65 | 0.45 | 800 |
| Contribution to earnings (\$/ton) | 35.00 | 47.00 | 60.00 | 140.00 | |

The management question is: how many tons of each alloy should the company make this month? Looking at the table does not answer it. Alloy Z earns the most per ton, \$140, but it eats a lot of copper, and copper has the smallest availability of the three metals. Alloy Y looks better than X per ton, but it uses more magnesium. Every alloy competes with the others for the same three metals, so the right quantity of one depends on the quantities of the others.

This is the typical shape of a *resource-allocation* problem: a list of things you could do, a list of limited resources they consume, and a payoff for each. This chapter teaches a method that turns such a problem into a precise mathematical object, a **linear program**, solves it with spreadsheet software, and, which is the part managers value most, reads from the answer how much one more unit of a scarce resource would be worth. Sessions 12 to 14 of 15.060 cover this material (formulation and graphical solution, computer solution and sensitivity, and the Filatoi Riuniti production-planning case). The lecture summary for session 13 says the course focuses on "shadow prices and the importance of sensitivity analysis" as an adjunct to informed decision-making.

A note about what the source files contain. The retained homework statements give the assignments and the Jordan Alloy table, but not the text of the textbook exercises (DMD Exercises 7.2 and 7.7) or of the Filatoi Riuniti case. Exercise 7.7 is the Jordan Alloy problem; its question (a) asks for a formulation and question (b) for a solution on the computer, and Homework 6 adds the question "what is the value to Jordan Alloy of an extra ton per month of copper?" Since the full wording of question (b) is not in the retained files, we read the table in the most natural way, as a product-mix problem: the entries 0.30, 0.40, ... are tons of each metal needed to make one ton of each alloy, the availabilities are upper limits, and the objective is to maximise total contribution to earnings. We say so whenever we rely on that reading. Where the chapter goes beyond the course, it says so too.

## 7.2 What a linear program is

### The three ingredients

Any optimisation model has three parts, and learning to separate them is most of the skill of formulation.

1. **Decision variables.** The quantities you control, with units. For Jordan Alloy: $W$, $X$, $Y$, $Z$, the tons of each alloy made per month. (We use the alloy's own letter for its quantity.)
2. **Objective function.** One number that says how good a choice of variables is, to be maximised or minimised. For Jordan Alloy: total contribution to earnings in dollars per month.
3. **Constraints.** The conditions that a choice must satisfy to be possible: limited resources, minimum requirements, and the fact that you cannot make a negative quantity.

A choice of values for all decision variables is called a **solution**. If it satisfies every constraint it is **feasible**; the set of all feasible solutions is the **feasible region**. An **optimal solution** is a feasible solution with the best objective value among all feasible ones.

The optimisation is *linear* when the objective function and each constraint are built only from sums of terms of the form (number) times (variable). In symbols, with variables $x_1, \dots, x_n$, a linear program in its standard product-mix form is

$$
\begin{aligned}
\max\quad & c_1x_1 + c_2x_2 + \cdots + c_nx_n \\
\text{subject to}\quad & a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{in}x_n \le b_i, \quad i = 1, \dots, m, \\
& x_1, \dots, x_n \ge 0 .
\end{aligned}
$$

Here $c_j$ is the earning of one unit of activity $j$, $a_{ij}$ is the amount of resource $i$ that one unit of activity $j$ uses, and $b_i$ is the amount of resource $i$ available. In matrix form, with $\mathbf{c}$ the vector of the $c_j$, $A$ the matrix of the $a_{ij}$ and $\mathbf{b}$ the vector of the $b_i$: maximise $\mathbf{c}^{\mathsf T}\mathbf{x}$ subject to $A\mathbf{x} \le \mathbf{b}$ and $\mathbf{x} \ge \mathbf{0}$. Other forms (minimise, at-least constraints, equations) are all handled by the same ideas, and Section 7.11 shows two of them.

### Why "linear" is a real assumption

Linearity is not a harmless label. It contains four assumptions that you must be able to defend for a particular application.

- **Proportionality.** Making twice as much of an alloy uses twice as much of each metal and earns twice as much. There are no discounts for quantity and no start-up costs inside the model.
- **Additivity.** The total metal used is the sum of the amounts used by the separate alloys; the total earnings are the sum of the separate earnings. Alloys do not interact.
- **Divisibility.** Quantities can be any non-negative real number, such as 903.23 tons. If only whole numbers make sense (whole trucks, whole employees), the model needs integer variables, which is the subject of the next chapter.
- **Certainty.** The numbers $c_j$, $a_{ij}$, $b_i$ are taken as known. In reality they are estimates. Sensitivity analysis (Sections 7.8 to 7.10) is the first tool for asking how much it matters if they are off.

> **Warning: where the assumptions fail**
>
> A volume discount on copper breaks proportionality. A product whose sales cannibalise another's breaks additivity. A machine that must be bought in whole units breaks divisibility. A demand forecast treated as fixed assumes certainty. None of these makes linear programming useless; each tells you what to check before trusting the output.

### How to formulate: a procedure

The course asks you to write down a formulation without solving it (Homework 5, Exercise 7.7 question (a)). The following steps make that routine.

1. State the decision in words, and pick one variable per thing you control, with its unit.
2. Write the objective in the same unit as the payoff, as one expression: sum of (payoff per unit) times (variable).
3. For each scarce resource write one constraint: (amount used by all activities) $\le$ (amount available). Check that both sides have the same units.
4. Add sign restrictions, usually that every variable is non-negative.
5. Test the formulation on a point you can evaluate by hand (for example, "make nothing", or "make 100 tons of Z only") and check the arithmetic against common sense.

## 7.3 Formulating the Jordan Alloy product mix

Follow the five steps for the table of Section 7.1.

**Variables.** $W, X, Y, Z \ge 0$: tons of each alloy produced per month.

**Objective.** The last row of the table gives the *contribution to earnings* per ton: revenue minus the costs that depend on the amount produced. (Costs that do not change with the decision, such as rent, are deliberately left out; they cannot influence which plan is best.) Total contribution is

$$
35W + 47X + 60Y + 140Z \quad \text{(\$ per month)}.
$$

**Constraints.** One per metal. Aluminum: each ton of W uses 0.30 tons of aluminum, each ton of X uses 0.40, and so on, so the total used is $0.30W + 0.40X + 0.10Y + 0.15Z$ tons, and it must not exceed 600. Copper and magnesium are read off the same way:

$$
\begin{aligned}
\max\quad & 35W + 47X + 60Y + 140Z \\
\text{subject to}\quad
& 0.30W + 0.40X + 0.10Y + 0.15Z \le 600 \quad \text{(aluminum)}\\
& 0.30W + 0.10X + 0.25Y + 0.40Z \le 400 \quad \text{(copper)}\\
& 0.40W + 0.50X + 0.65Y + 0.45Z \le 800 \quad \text{(magnesium)}\\
& W, X, Y, Z \ge 0 .
\end{aligned}
$$

In the notation of Section 7.2, $\mathbf{c} = (35, 47, 60, 140)$, $\mathbf{b} = (600, 400, 800)$, and $A$ is the 3 by 4 table of metal requirements.

**Test on a point.** Make 100 tons of Z only. Aluminum used: $0.15 \times 100 = 15 \le 600$. Copper: $0.40 \times 100 = 40 \le 400$. Magnesium: $0.45 \times 100 = 45 \le 800$. Feasible, with earnings of $140 \times 100 = 14000$ dollars. Obviously not optimal, since lots of every metal is left over. A formulation is not tested by whether it gives the best answer but by whether it reproduces what you can compute by hand and agrees with common sense about what is feasible.

> **Key idea: formulation is translation**
>
> A good formulation lets a reader who has never seen the problem recover the business situation from the algebra: every variable has a unit, every constraint a physical meaning, every coefficient a place in the data table. Most errors in practice are formulation errors (a wrong unit, a missing constraint), not solver errors.

## 7.4 Seeing a linear program: a two-variable picture

With four variables we cannot draw the Jordan Alloy problem. A smaller problem shows everything that happens, and Sections 7.5 to 7.9 depend on the pictures. This example is our own.

> **Worked example 7.1: a small pottery**
>
> A pottery makes mugs and bowls each week. Let $x_1$ be the number of mugs and $x_2$ the number of bowls. A mug earns \$30 and a bowl \$36. Clay is sold in 100-gram units: a mug uses 2 units and a bowl 3, and 120 units are available per week. A mug takes 1 hour of labour and a bowl 2 hours, and 70 hours are available. The glazing rack holds at most 45 mugs a week. The model has one objective and three constraints.
>
> Maximise $30x_1 + 36x_2$ (dollars per week).
>
> Clay: $2x_1 + 3x_2 \le 120$. Labour: $x_1 + 2x_2 \le 70$. Glazing rack: $x_1 \le 45$. Signs: $x_1 \ge 0$, $x_2 \ge 0$.

### Drawing the feasible region

Take $x_1$ along the horizontal axis and $x_2$ along the vertical axis. Each inequality describes a **half-plane**: the points on one side of a straight line. For the clay constraint, the line is $2x_1 + 3x_2 = 120$. It crosses the axes at $(60, 0)$ and $(0, 40)$. The origin satisfies $0 \le 120$, so the feasible side is the one containing the origin. The labour line $x_1 + 2x_2 = 70$ crosses at $(70, 0)$ and $(0, 35)$. The rack constraint is the vertical line $x_1 = 45$. The feasible region is the intersection of all the half-planes with the first quadrant: a convex polygon.

Its corners (the **vertices**) are found by intersecting neighbouring boundary lines:

- $(0, 0)$: both axes.
- $(45, 0)$: the horizontal axis with the rack line. Clay used $90 \le 120$ and labour $45 \le 70$: feasible.
- $(45, 10)$: the rack line with the clay line. Substituting $x_1 = 45$ in $2x_1 + 3x_2 = 120$ gives $3x_2 = 30$, so $x_2 = 10$. Labour used: $45 + 20 = 65 \le 70$, so it is feasible.
- $(30, 20)$: the clay line with the labour line. From $x_1 = 70 - 2x_2$ we get $2(70 - 2x_2) + 3x_2 = 120$, so $140 - x_2 = 120$ and $x_2 = 20$, $x_1 = 30$. Rack: $30 \le 45$, feasible.
- $(0, 35)$: the vertical axis with the labour line. Clay used $105 \le 120$: feasible.

(The clay line also meets the vertical axis at $(0, 40)$, but labour allows only 35 bowls there, so that point is outside the region, and the same for the labour line meeting the rack line at $(45, 12.5)$, where clay would need $90 + 37.5 = 127.5 > 120$.)

<!-- visual:f7-1 -->

The figure shows the five-sided feasible region and, on top of it, **contour lines** of the objective: lines along which $30x_1 + 36x_2$ takes a fixed value. Each contour is a straight line of slope $-30/36$, all parallel. Moving the contour in the direction of increasing profit (up and to the right) until it is about to leave the region shows where the best point is. Look for the last point of the region that the contour touches.

### The profit at the corners

| Vertex | Profit $30x_1 + 36x_2$ |
|---|---|
| $(0, 0)$ | 0 |
| $(45, 0)$ | 1350 |
| $(45, 10)$ | $1350 + 360 = 1710$ |
| $(30, 20)$ | $900 + 720 = 1620$ |
| $(0, 35)$ | $1260$ |

The best vertex is $(45, 10)$, with weekly profit \$1710. At this point the clay constraint and the rack constraint hold with equality: clay used is $2(45) + 3(10) = 120$ and mugs are $45$. Labour used is $65$ of 70, so there are 5 hours of **slack**. We call a constraint **binding** (or tight) at a solution when it holds with equality there, and **non-binding** when there is slack.

## 7.5 Why the optimum sits at a corner

The picture suggests, and the next statement asserts, that we only ever need to look at vertices.

> **Theorem 7.1 (optimum at a vertex)**
>
> Suppose the feasible region of a maximisation linear program is non-empty and bounded. Then at least one vertex of the region is an optimal solution. (For unbounded regions the same holds whenever an optimal solution exists and the region has a vertex, which is the case for every problem in this chapter; we prove the bounded case.)

We prove it in the plane, which carries the idea. A bounded polygon is the set of all convex combinations of its vertices $v_1, \dots, v_k$: every feasible point is $\mathbf{x} = \sum_i \lambda_i v_i$ with $\lambda_i \ge 0$ and $\sum_i \lambda_i = 1$. The objective is linear, so $\mathbf{c}^{\mathsf T}\mathbf{x} = \sum_i \lambda_i\, \mathbf{c}^{\mathsf T}v_i$. This is a weighted average of the vertex values with weights summing to 1, so it cannot exceed the largest of them. Therefore the best vertex is at least as good as every feasible point. $\blacksquare$

*Numerical check.* In the pottery, the feasible point $(20, 10)$ has profit $600 + 360 = 960$, well below the best vertex value of 1710. The point $(40, 12)$ is also feasible (clay $80 + 36 = 116 \le 120$, labour $40 + 24 = 64 \le 70$, rack $40 \le 45$) and has profit $1200 + 432 = 1632$, still below 1710. Weighted averages never beat the best vertex.

Two consequences matter in practice. First, linear programming is a *finite* search: with 4 variables and 3 constraints, the optimum is among a finite list of corner points, which is why a computer can search it systematically. The method used by spreadsheet solvers (the simplex method) moves from vertex to vertex along edges, improving the objective each time, but you do not need its details to formulate, solve and interpret. Second, the optimum does not need to be unique. If the contour lines are parallel to an edge, then every point of that edge is optimal; Exercise 3 of Section 7.14 shows this for the pottery.

> **Warning: the picture is the two-variable picture**
>
> With $n$ variables the feasible region is an $n$-dimensional polytope; we cannot draw it, but the vertex theorem still holds. Do not conclude that "the optimum always has all constraints binding": in the Jordan Alloy solution below, only two of three metals are used up.

## 7.6 Solving on a spreadsheet

The homework asks you to build and solve the model on a computer, using a spreadsheet that holds Table 7.38 (Homework 6, question 2 (i)). Spreadsheet optimisers (Excel Solver, or the equivalent in other spreadsheet programs) all use the same layout principle: separate the **data**, the **decisions** and the **calculations**, so the solver only has to be told three things.

<!-- visual:f7-2 -->

A layout for Jordan Alloy, in which each block is a different region of the sheet:

- Decision cells: four cells, one per alloy, initially 0 (these are the *changing cells* of the solver).
- Data: the table of metal requirements (3 by 4), the vector of availabilities, and the row of unit earnings.
- Calculation cells: for each metal, "metal used" is the dot product of its requirement row with the decision cells, written with the function SUMPRODUCT (multiply two ranges entry by entry and add). The objective cell is SUMPRODUCT of the earnings row with the decision cells.

The solver dialog needs: (1) the objective cell and whether to maximise or minimise; (2) the changing cells; (3) the constraints, here "metal used $\le$ availability" for each of three rows, which is entered as one range comparison; (4) the setting that makes variables without any other constraint non-negative (the sign restrictions); and (5) the solving method set to the linear (simplex) option. Choosing the linear option is not cosmetic. It tells the software that the model is linear, so it can guarantee finding the true optimum and can produce the sensitivity report of Section 7.10.

### The solution

Running the model returns (we computed it independently with exact arithmetic as well; see the verification of this chapter):

| Alloy | W | X | Y | Z |
|---|---|---|---|---|
| Tons per month | 0 | 903.23 | 0 | 774.19 |

The exact values are $X = 28000/31$ and $Z = 24000/31$. The monthly contribution is

$$
47 \cdot \tfrac{28000}{31} + 140 \cdot \tfrac{24000}{31} = \tfrac{1316000 + 3360000}{31} = \tfrac{4676000}{31} \approx \$150{,}838.71 .
$$

The metal use is:

| Metal | Used (tons) | Available | Slack |
|---|---|---|---|
| Aluminum | 477.42 | 600 | 122.58 |
| Copper | 400.00 | 400 | 0 |
| Magnesium | 800.00 | 800 | 0 |

Copper and magnesium are binding; aluminum is not. Two alloys, W and Y, are not produced at all.

<!-- visual:f7-3 -->

Do not accept this answer just because software printed it. Section 7.7 shows how to check it by hand.

> **Warning: what the solver does not check**
>
> The solver answers the model you typed, not the problem you have. A transcription error in one coefficient will produce a confident, wrong plan. After every solve, test the answer: are all constraints satisfied when evaluated independently? Does the pattern (which metals are binding, which alloys are made) make economic sense?

## 7.7 Checking an answer by hand: a certificate of optimality

We can verify the Jordan Alloy solution without trusting the software. The idea is a simple inequality that also prepares the ground for shadow prices.

**Step 1: guess the binding set and solve.** Suppose the optimum makes only X and Z and uses up copper and magnesium:

$$
\begin{aligned}
0.10X + 0.40Z &= 400\\
0.50X + 0.45Z &= 800 .
\end{aligned}
$$

Multiply the first equation by 5: $0.50X + 2.00Z = 2000$. Subtract the second: $1.55Z = 1200$, so $Z = 1200/1.55 = 24000/31 \approx 774.19$. Substitute into the first: $0.10X = 400 - 0.40 \cdot 24000/31 = (12400 - 9600)/31 = 2800/31$, so $X = 28000/31 \approx 903.23$. Both are positive. Aluminum used: $0.40 \cdot 28000/31 + 0.15 \cdot 24000/31 = (11200 + 3600)/31 = 14800/31 \approx 477.42 \le 600$. So this point is feasible.

**Step 2: find prices that explain it.** Look for a price $y_{\mathrm{cu}}$ per ton of copper and $y_{\mathrm{mg}}$ per ton of magnesium (and 0 for aluminum, since it is not used up) such that each alloy that is actually produced "pays" exactly for the metals it uses:

$$
\begin{aligned}
0.10\,y_{\mathrm{cu}} + 0.50\,y_{\mathrm{mg}} &= 47 \qquad (\text{alloy X})\\
0.40\,y_{\mathrm{cu}} + 0.45\,y_{\mathrm{mg}} &= 140 \qquad (\text{alloy Z}).
\end{aligned}
$$

Multiply the first by 4 and subtract the second: $(2.00 - 0.45)y_{\mathrm{mg}} = 188 - 140 = 48$, so $y_{\mathrm{mg}} = 48/1.55 = 960/31 \approx 30.97$. Then $0.10\,y_{\mathrm{cu}} = 47 - 0.50 \cdot 960/31 = (1457 - 480)/31 = 977/31$, so $y_{\mathrm{cu}} = 9770/31 \approx 315.16$.

**Step 3: check the alloys not produced.** What would a ton of W cost at these metal prices? $0.30 \cdot 315.16 + 0.40 \cdot 30.97 = 94.55 + 12.39 = 106.94$, while W earns only \$35. Its excess is $35 - 106.94 = -71.94$ per ton. For Y: $0.25 \cdot 315.16 + 0.65 \cdot 30.97 = 78.79 + 20.13 = 98.92$ against an earning of \$60, an excess of $-38.92$ per ton. Both are negative: at those prices, producing W or Y loses value.

**Step 4: the certificate.** Let $\mathbf{y} = (0, y_{\mathrm{cu}}, y_{\mathrm{mg}})$ be the price vector. Steps 2 and 3 say $\mathbf{y}^{\mathsf T}A \ge \mathbf{c}^{\mathsf T}$ entry by entry (equality for X and Z, strict inequality for W and Y). Then for any feasible $\mathbf{x} \ge \mathbf{0}$:

$$
\mathbf{c}^{\mathsf T}\mathbf{x} \;\le\; \mathbf{y}^{\mathsf T}A\mathbf{x} \;\le\; \mathbf{y}^{\mathsf T}\mathbf{b} .
$$

The first inequality multiplies $\mathbf{y}^{\mathsf T}A \ge \mathbf{c}^{\mathsf T}$ by $\mathbf{x} \ge \mathbf{0}$ (non-negativity is what makes it legal), the second uses $A\mathbf{x} \le \mathbf{b}$ and $\mathbf{y} \ge \mathbf{0}$. The right-hand side equals

$$
315.16 \cdot 400 + 30.97 \cdot 800 = \tfrac{9770 \cdot 400 + 960 \cdot 800}{31} = \tfrac{3908000 + 768000}{31} = \tfrac{4676000}{31},
$$

exactly the profit of our point. A plan whose profit equals an upper bound for all feasible plans is optimal. We have *proved* optimality using only multiplication and addition. This is, in outline, the duality theory of linear programming; the prices $\mathbf{y}$ are the shadow prices of the next section. The same certificate is the reason why a solver's report can be trusted, and why the stated prices are not arbitrary numbers.

> **Key idea: certificates**
>
> To prove that a feasible plan is optimal you do not need to compare it with all others. Exhibit non-negative resource prices so that every alloy's earning is at most the value of the metals it uses; then the total value of the metals available is an upper bound on any plan's profit. If your plan reaches that bound, it is optimal.

## 7.8 The value of an extra ton: shadow prices

### The real problem

Homework 6 asks: what is the value to Jordan Alloy of an extra ton per month of copper? A purchasing manager would want this number before negotiating with a copper supplier; an engineering manager would want it before deciding whether a process change that saves copper is worth its cost. Notice the question is not "what does copper cost?" but "how much more could we earn if we had one more ton?".

### Definition

For a constraint of a linear program, the **shadow price** is the rate at which the optimal objective value changes per unit increase of the right-hand side of the constraint, all other data held fixed:

$$
y_i = \frac{\Delta z^{\ast}}{\Delta b_i},
$$

where $z^{\ast}$ is the optimal objective value and $\Delta b_i$ is a small change in the availability $b_i$. (Software calls it the shadow price, the dual value or the marginal value.) Its unit is the unit of the objective per unit of the resource: here dollars per month for each additional ton per month.

### Why the numbers of Section 7.7 are the shadow prices

Rather than relying on the certificate, compute the effect of one extra ton of copper directly. Raise the copper availability from 400 to $400 + \delta$. As long as the same two metals stay binding and X and Z stay positive, the optimum is found from

$$
\begin{aligned}
0.10X + 0.40Z &= 400 + \delta\\
0.50X + 0.45Z &= 800 .
\end{aligned}
$$

Solving as before (multiply the first by 5 and subtract the second): $1.55Z = 2000 + 5\delta - 800$, so $Z = (1200 + 5\delta)/1.55$. Then $X = 10(400 + \delta - 0.40Z)$. Differentiate with respect to $\delta$: $dZ/d\delta = 5/1.55 = 100/31$ and $dX/d\delta = 10(1 - 0.40 \cdot 100/31) = 10 \cdot (31 - 40)/31 = -90/31$. So extra copper is used to make more Z, and it is paid for by *giving up* X, since magnesium is also fully used. The change in profit per extra ton of copper is

$$
47\cdot\left(-\tfrac{90}{31}\right) + 140\cdot\tfrac{100}{31} = \tfrac{-4230 + 14000}{31} = \tfrac{9770}{31} \approx \$315.16 ,
$$

the same $y_{\mathrm{cu}}$ found in Section 7.7. This is a numerical sanity check of the claim: the price that made the certificate work is the marginal value of the resource. A direct re-solve confirms it: with 401 tons of copper the optimal contribution is \$151,153.87, which is \$315.16 more than \$150,838.71.

For magnesium the same calculation gives \$30.97 per additional ton, and for aluminum 0, because the aluminum constraint is not binding: 122.58 tons are already idle, and another ton would just idle too. Hence:

| Resource | Shadow price (\$ per extra ton per month) |
|---|---|
| Aluminum | 0 |
| Copper | 315.16 |
| Magnesium | 30.97 |

**Answer to the homework question (under our reading of the model).** An extra ton per month of copper is worth about \$315.16 per month to Jordan Alloy, provided the extra amount is not so large that the pattern of binding constraints changes (Section 7.9).

### Meaning and use

The shadow price is a maximum *willingness to pay*. If the supplier offers additional copper for less than \$315.16 per ton above what the company already pays, buying it increases earnings; if more, it does not. (The table's contributions to earnings may or may not already net out the current cost of metals. The retained files do not say. If they do, the shadow price is the premium that is worth paying above the current price.) Because aluminum has a zero shadow price, the company should not pay anything for more aluminum, and should even consider selling or using elsewhere the 122.58 tons it does not need.

Two general facts, which follow from the certificate argument of Section 7.7, are worth stating.

> **Key idea: complementary slackness**
>
> A resource that is not used up (positive slack) has shadow price 0. A resource with a positive shadow price is used up. Likewise, an activity that is made at a positive level earns exactly what the resources it uses are worth (X and Z above), while an activity whose earnings are below the value of its resources is not made (W and Y).
>
> Why: suppose the plan $\mathbf{x}$ has profit equal to the bound $\mathbf{y}^{\mathsf T}\mathbf{b}$. Then both inequalities in the chain of Section 7.7 are equalities, so $(\mathbf{y}^{\mathsf T}A - \mathbf{c}^{\mathsf T})\mathbf{x} = 0$ and $\mathbf{y}^{\mathsf T}(\mathbf{b} - A\mathbf{x}) = 0$. Each is a sum of non-negative terms, so every term is zero: a product made ($x_j > 0$) has $(\mathbf{y}^{\mathsf T}A)_j = c_j$, and a resource with slack has $y_i = 0$.

The negative numbers $-71.94$ and $-38.92$ found in Step 3 of Section 7.7 are the **reduced costs** of alloys W and Y. A reduced cost says by how much the alloy's earning falls short of the value of the metals it would consume. It also answers a design question: to make alloy Y worthwhile, its earning would have to rise from \$60 to at least \$98.92 per ton (or its metal requirements fall). An alloy with a negative reduced cost is not a mistake of the model; it is a product that the scarce metals are better spent elsewhere than on.

## 7.9 How far can you trust a shadow price?

The shadow price is a *rate*, and a rate is only valid near the current point. Suppose the company could buy 1000 more tons of copper. Would profit rise by \$315,160? Certainly not: magnesium is already used up, so extra copper can only be put to use by giving up X for Z, and that runs out when X reaches zero. We must find how far the price remains valid.

### The range of validity

The derivation in Section 7.8 assumed that X and Z stay positive and aluminum stays within its limit. Let the copper availability be $t$. Solving the two binding equations,

$$
X(t) = \frac{64000 - 90t}{31}, \qquad Z(t) = \frac{100t - 16000}{31}.
$$

(Check at $t = 400$: $X = 28000/31$, $Z = 24000/31$.) The plan is valid while $X(t) \ge 0$, $Z(t) \ge 0$ and the aluminum use $0.40X + 0.15Z \le 600$. The first condition gives $t \le 6400/9 \approx 711.11$. The second gives $t \ge 160$. The aluminum condition: $0.40X + 0.15Z = (25600 - 36t + 15t - 2400)/31 = (23200 - 21t)/31 \le 600$ gives $t \ge 4600/21 \approx 219.05$, which is the stricter lower limit. So the shadow price of \$315.16 holds for copper availability between about 219.05 and 711.11 tons per month, that is, from about 181 tons below the present 400 to about 311 tons above it.

Outside that range, the best mix changes and the rate changes. The full picture is the following curve of optimal contribution against copper availability.

<!-- visual:i7-2 -->

You can see in the interactive that the optimal contribution is a chain of straight segments. The slope is 470 per ton of copper up to 150 tons (X only, using $0.10$ tons of copper per ton, earning \$47: $47/0.10 = 470$), then about 337.59 from 150 to 219.05, then 315.16 from 219.05 to 711.11, and 0 from there on: beyond 711.11 tons, copper is no longer scarce, because magnesium alone limits the plan.

### Diminishing returns are guaranteed

The slopes 470, 337.59, 315.16, 0 decrease. That is not an accident, as the next result shows.

> **Theorem 7.2 (the value of a resource is concave)**
>
> Let $z(\mathbf{b})$ be the optimal value of a maximisation LP with constraints $A\mathbf{x} \le \mathbf{b}$, $\mathbf{x} \ge \mathbf{0}$, defined for those $\mathbf{b}$ for which the problem has an optimal solution. Then $z$ is non-decreasing in $\mathbf{b}$, and for $0 \le \theta \le 1$,
>
> $z\big(\theta\mathbf{b}^{1} + (1-\theta)\mathbf{b}^{2}\big) \ge \theta\, z(\mathbf{b}^{1}) + (1-\theta)\, z(\mathbf{b}^{2}).$

**Proof.** *Monotone:* if $\mathbf{b}^{1} \le \mathbf{b}^{2}$ then every $\mathbf{x}$ with $A\mathbf{x} \le \mathbf{b}^{1}$ also satisfies $A\mathbf{x} \le \mathbf{b}^{2}$, so the feasible set only grows and its best value cannot drop. *Concave:* let $\mathbf{x}^{1}$ and $\mathbf{x}^{2}$ be optimal for $\mathbf{b}^{1}$ and $\mathbf{b}^{2}$. Define $\mathbf{x} = \theta\mathbf{x}^{1} + (1-\theta)\mathbf{x}^{2}$. It is non-negative, and $A\mathbf{x} = \theta A\mathbf{x}^{1} + (1-\theta)A\mathbf{x}^{2} \le \theta\mathbf{b}^{1} + (1-\theta)\mathbf{b}^{2}$, so it is feasible for the mixed right-hand side. Its objective value is, by linearity, $\theta\,\mathbf{c}^{\mathsf T}\mathbf{x}^{1} + (1-\theta)\,\mathbf{c}^{\mathsf T}\mathbf{x}^{2} = \theta z(\mathbf{b}^{1}) + (1-\theta) z(\mathbf{b}^{2})$. So $\mathbf{x}$ is a feasible point of the mixed problem with this objective value, and the optimal value of that problem is at least as large. (If the mixed problem happened to be unbounded its value would be $+\infty$ and the inequality would hold trivially; in fact this cannot happen, but we do not need that.) $\blacksquare$

The economic message: **the more of a resource you have, the less each extra unit is worth**. A concave piecewise-linear curve has slopes that can only fall as you move right. This is why a shadow price should never be extrapolated upward without checking the range.

*Numerical check with the pottery.* Let the clay availability be $t$. For $90 \le t \le 127.5$ the optimum is at the vertex where the rack and clay lines meet: $x_1 = 45$, $x_2 = (t - 90)/3$, profit $1350 + 12(t - 90)$. At the default $t = 120$ the profit is $1350 + 360 = 1710$ (as before) and the slope is 12 dollars per unit of clay. The upper limit 127.5 is where labour binds ($45 + 2x_2 = 70$ gives $x_2 = 12.5$, clay $90 + 37.5$). So the shadow price of clay is 12, valid from 90 to 127.5. At the same vertex, a one-unit increase in the rack capacity yields $\$6$: the shadow price of the rack is 6, since $2 \cdot 12 + 6 = 30$ matches the profit of a mug. The labour constraint has slack 5, so its shadow price is 0. Try these changes in the interactive below and watch which line moves.

<!-- visual:i7-1 -->

## 7.10 Reading a sensitivity report

Solver-type software offers a **sensitivity report** after a linear solve. Layouts differ slightly between programs, but they all give the same two tables. For Jordan Alloy:

**Variable cells.**

| Alloy | Final value | Reduced cost | Objective coefficient | Allowable increase | Allowable decrease |
|---|---|---|---|---|---|
| W | 0 | $-71.94$ | 35 | 71.94 | no limit |
| X | 903.23 | 0 | 47 | 108.56 | 12.00 |
| Y | 0 | $-38.92$ | 60 | 38.92 | no limit |
| Z | 774.19 | 0 | 140 | 48.00 | 97.70 |

**Constraints.**

| Metal | Final value (used) | Shadow price | Availability | Allowable increase | Allowable decrease |
|---|---|---|---|---|---|
| Aluminum | 477.42 | 0 | 600 | no limit | 122.58 |
| Copper | 400.00 | 315.16 | 400 | 311.11 | 180.95 |
| Magnesium | 800.00 | 30.97 | 800 | 131.03 | 350.00 |

How to read each column:

- *Reduced cost*: for a variable that is zero, the loss (negative for a maximisation) per ton if you forced it into the plan, and the amount by which its earning must improve before it enters.
- *Objective coefficient* with its *allowable increase/decrease*: the range over which the unit earning can move, with all other data fixed, **without changing which plan is optimal** (the quantities are unchanged; only the profit total moves). For Z the earning can be anything from $140 - 97.70 = 42.30$ to $140 + 48 = 188$ and the plan stays at $X = 903.23$, $Z = 774.19$. For X it can range from 35 to about 155.56.
- *Shadow price* with its *allowable increase/decrease* on the *right-hand side*: the range of availability over which that shadow price is valid. Copper: valid from $400 - 180.95 = 219.05$ to $400 + 311.11 = 711.11$, exactly the range we derived by hand. Magnesium: valid from 450 to about 931.03.
- *Slack*: for aluminum, 122.58 = availability minus used. Zero slack means binding.

A caution about these ranges. They are *one-at-a-time* ranges: each assumes that every other number is held at its current value. They do not tell you what happens if copper availability falls and the price of Z drops at the same time. For simultaneous changes, re-solve the model, which costs seconds on a spreadsheet. And, as a design principle, the sensitivity report is only as good as the model: the shadow price of copper means nothing if the formulation omitted a real constraint on the plan.

> **Worked example 7.2: should we buy copper?**
>
> A supplier offers up to 100 additional tons of copper per month at a price of \$250 per ton more than the company's current cost. Is it worth it? The shadow price is \$315.16 per ton and 100 tons is inside the allowable increase of 311.11, so the plan changes at the shadow-price rate throughout: the gain in contribution is $100 \times 315.16 = \$31{,}516$ per month, the extra cost is $100 \times 250 = \$25{,}000$, and the net benefit is \$6{,}516 per month (exactly $\tfrac{977000}{31} - 25000 = 6516.13$). A re-solve at 500 tons of copper gives a contribution of \$182,354.84, exactly \$31,516.13 higher than at 400, which confirms it. At a price of \$320 the same purchase would lose money, since 320 exceeds the shadow price. If the supplier offered 400 more tons, only the first 311.11 tons (the allowable increase) are valued at \$315.16; beyond that the value per ton is lower, and the sensitivity report cannot say how much lower. (Section 7.9 shows the curve here: beyond 711.11 tons copper is worth nothing, so the extra 400 tons would add only $248{,}888.89 - 150{,}838.71 = \$98{,}050.18$ in total, namely $\tfrac{2240000}{9} - \tfrac{4676000}{31}$. In general you must re-solve to find out.)

## 7.11 Other formulations: blending and multi-period planning

The product-mix model maximises earnings subject to "at most" resource limits. Two other formulation patterns appear constantly, and each uses a different kind of constraint. Both examples below are our own ("Beyond the course"), chosen to be small enough to solve by hand.

### Blending: minimise cost subject to requirements

> **Worked example 7.3: a feed blend**
>
> A farm mixes corn and soybean meal into a 1000 kg batch of feed. Corn costs \$0.30 per kg and is 9% protein and 2% fibre by weight. Soybean meal costs \$0.90 per kg and is 45% protein and 6% fibre. The batch must contain at least 200 kg of protein and at most 40 kg of fibre. Let $c$ and $s$ be the kilograms of corn and soybean meal.
>
> Minimise $0.30c + 0.90s$ (dollars per batch).
>
> Batch size: $c + s = 1000$. Protein: $0.09c + 0.45s \ge 200$. Fibre: $0.02c + 0.06s \le 40$. Signs: $c \ge 0$, $s \ge 0$.
>
> The batch-size constraint is an *equation*, so $c = 1000 - s$ and we can eliminate $c$. Cost becomes $0.30(1000 - s) + 0.90s = 300 + 0.60s$. Protein: $0.09(1000 - s) + 0.45s = 90 + 0.36s \ge 200$, so the requirement $90 + 0.36s \ge 200$ means $0.36s \ge 110$, that is, $s \ge 305.56$. Fibre: $0.02(1000 - s) + 0.06s = 20 + 0.04s \le 40$, so $s \le 500$.
>
> The problem has one free variable, $305.56 \le s \le 500$, and the cost $300 + 0.60s$ rises with $s$, so the best choice is the smallest allowed, $s = 1100/3.6 = 305.56$ (exactly $2750/9$ kg), $c = 694.44$ kg ($6250/9$), at a cost of $300 + 0.60 \cdot 2750/9 = \$483.33$ per batch. Fibre used: $20 + 0.04 \cdot 305.56 = 32.22$ kg, so the fibre limit has slack 7.78 kg.
>
> **Shadow price of the protein requirement.** If the batch must contain $200 + \Delta$ kg of protein, then $0.36s = 110 + \Delta$ and the cost is $300 + 0.60(110 + \Delta)/0.36$, which rises by $0.60/0.36 = \$1.67$ per extra kg of protein. This holds while $s$ stays between 0 and 500, that is, for protein requirements from 90 kg to 270 kg per batch. For a requirement of 220 kg the cost is $1450/3 + 20 \times 5/3 = 1550/3 = \$516.67$.

The new feature is the sign of the constraint. For a minimisation with an "at least" requirement, the shadow price is the *extra cost* of tightening the requirement by one unit. A shadow price is therefore always read in the direction of the right-hand side: an increase of $b_i$ loosens an "at most" constraint (so a maximum improves or stays) and tightens an "at least" constraint (so a minimum worsens or stays).

### Multi-period planning: balances across time

Resource-allocation problems often link months together through inventory. The device is a **balance equation** for each period:

$$
\text{inventory at start} + \text{production} - \text{demand} = \text{inventory at end} .
$$

> **Worked example 7.4: three months of production**
>
> A workshop must meet demands of 100, 160 and 130 units in months 1, 2 and 3. In each month it can make up to 120 units in regular time at a cost of \$10 per unit and up to 30 more units in overtime at \$14 per unit. Each unit left in stock at the end of a month costs \$1 to hold for the next month. The initial stock is 0; there is no need to keep stock after month 3. Let $R_t$ and $O_t$ be regular and overtime production and $I_t$ the stock at the end of month $t$.
>
> Minimise $10(R_1 + R_2 + R_3) + 14(O_1 + O_2 + O_3) + (I_1 + I_2 + I_3)$ (dollars).
>
> Balance, month 1: $R_1 + O_1 - I_1 = 100$. Month 2: $I_1 + R_2 + O_2 - I_2 = 160$. Month 3: $I_2 + R_3 + O_3 - I_3 = 130$.
>
> Limits: $0 \le R_t \le 120$, $0 \le O_t \le 30$, $I_t \ge 0$ for $t = 1, 2, 3$.
>
> Solution (found with a solver and then checked by hand): $R = (120, 120, 120)$, $O = (0, 20, 10)$, $I = (20, 0, 0)$. Check the balances: $120 - 20 = 100$; $20 + 120 + 20 - 0 = 160$; $0 + 120 + 10 - 0 = 130$. Cost: regular $360 \times 10 = 3600$, overtime $30 \times 14 = 420$, holding $20 \times 1 = 20$, total \$4040.
>
> *Why this plan?* Month 1 has 20 units of spare regular capacity. Storing a unit for a month costs \$1, while making a unit in month 2 on overtime costs \$4 more than regular time, so it is cheaper to make the units early and store them. In month 3 there is no earlier spare regular capacity left to move forward (months 1 and 2 are already full), and making an extra overtime unit in month 2 to hold costs $14 + 1 = 15 > 14$, so month 3 uses its own overtime. The marginal cost of one more unit of demand is \$13 in month 1 (make 1 extra unit on overtime in month 2, and carry 1 unit fewer in stock: $14 - 1$), and \$14 in months 2 and 3.

The solver's shadow prices of the three balance equations in this example, 13, 14 and 14, are exactly those marginal costs. Notice what the pattern tells a manager: demand in month 1 is *cheaper* to increase than demand in later months, because spare capacity in the early month can be used.

## 7.12 When the model has no good answer

A linear program has one of four fates, and the software message you see tells you which.

- **Unique optimum.** One best vertex, as in the pottery with profits \$30 and \$36 and in Jordan Alloy.
- **Alternative optima.** Several optimal solutions, all with the same value. This happens when the objective contour is parallel to a binding constraint. For the pottery with profits \$30 per mug and \$60 per bowl, the contour $x_1 + 2x_2 = \text{const}$ is parallel to the labour line, and both $(30, 20)$ and $(0, 35)$ earn \$2100, as does every point between them. A solver reports one of them; the manager can choose by a secondary criterion (such as simplicity).
- **Infeasible.** No point satisfies all constraints. For example, $x + y \ge 5$ together with $x + y \le 3$ has no solution. Solvers report "no feasible solution". It usually points to a data error or to commitments that cannot all be met.
- **Unbounded.** The objective can be improved without limit. For example, maximise $x + y$ subject to $x - y \le 1$, $x, y \ge 0$: take $x = y + 1$ and let $y$ grow. A real business never has this; the message means that a constraint has been forgotten.

<!-- visual:f7-4 -->

## 7.13 Formulating without solving, and the Filatoi Riuniti case

Homework 5 asks for formulation only: "construct the formulation of the model", not solve it (Exercise 7.7 question (a)). It is worth practising this on its own, because the formulation is the part that needs your judgement, while the solving is done by software. When you write a formulation for someone else to read, include:

- a list of variables with units,
- the objective with units,
- one line per constraint, labelled with what it represents,
- the sign restrictions,
- a sentence stating which assumptions (Section 7.2) you made.

For Jordan Alloy, the answer to question (a) is the model of Section 7.3 under our reading of the table. It is a good habit to also solve a tiny version by hand (as we did for the pottery) to check the coefficients.

The Filatoi Riuniti case of Homework 6 asks for a linear optimisation model of a production-planning situation, with written answers to questions (a), (b), (c), (f), (g), (h) and (i). The case text and its questions are not in the retained files, so this chapter cannot reproduce or answer them, and we do not claim what the model there contains. What the course does tell us (lecture summary of session 14) is that the case is used "to evaluate and interpret the solution output of a linear optimization model and to use this information to enhance informed decision-making". The skills for that are exactly the ones above: build the model carefully (Section 7.2), solve it with the linear option of the solver (Section 7.6), verify the plan (Section 7.7), and interpret shadow prices, ranges and reduced costs (Sections 7.8 to 7.10). The multi-period example of Section 7.11 is our own illustration of the kind of planning model such a case can involve; it is not the case itself.

> **Key idea: the output is the beginning of the analysis**
>
> The optimal plan answers "what should we do?". The sensitivity report answers "what is each scarce resource worth, how far can the data move before the plan changes, and which products are ruled out by scarce resources?". A decision-maker needs both.

## 7.14 Exercises

Exercises 1 to 4 use the pottery of Worked example 7.1. Exercises 6 to 8, 13 and 15 use the Jordan Alloy model of Section 7.3 and its answers in Sections 7.6 to 7.10. Exercise 5 and Exercises 9 to 12, 14 and 16 are independent.

1. **(Concept)** (a) Which of these are linear constraints in the variables $x$ and $y$: $3x + 2y \le 10$; $x^2 + y \le 4$; $\max(x, y) \le 5$; $|x - y| \ge 2$? (b) A supplier sells a metal at \$10 per ton for the first 100 tons and \$8 per ton for every ton beyond 100. Which of the four linear-programming assumptions of Section 7.2 does a cost of "price times quantity bought" violate, and why?
2. **(Computation)** For the pottery, decide for each of the points $(40, 12)$, $(35, 18)$ and $(46, 5)$ whether it is feasible. For each feasible point give the slack in each of the three constraints and the weekly profit.
3. **(Computation and concept)** Change the pottery profits to \$30 per mug and \$60 per bowl. Evaluate the profit at all five vertices, say which vertices are optimal, and describe the set of all optimal solutions. Explain geometrically why this happened.
4. **(Computation)** For the pottery with profits \$30 and \$36: (a) Find the shadow price of clay and the range of clay availability over which it holds. (b) A supplier offers 10 more units of clay per week at \$9 per unit. Is it worth buying? (c) What is the optimal profit when 140 units of clay are available, and what are then the shadow prices of clay, labour and the rack?
5. **(Application, formulation)** A bakery makes loaves, cakes and tarts each day. A loaf needs 0.50 kg of flour, 0.05 kg of butter and 0.25 oven-hours and earns \$3; a cake needs 0.40 kg of flour, 0.15 kg of butter and 0.50 oven-hours and earns \$5; a tart needs 0.20 kg of flour, 0.20 kg of butter and 0.30 oven-hours and earns \$4.50. Each day 100 kg of flour, 24 kg of butter and 60 oven-hours are available. (a) Write the formulation (variables, objective, constraints), without solving. (b) Assuming that the optimum makes no cakes and uses up butter and oven time, find the plan, the profit and the shadow prices, and check that the assumption is justified.
6. **(Computation)** In the Jordan Alloy model, find the best plan that makes only one alloy, for each of W, X, Y and Z, and compare with the optimum of Section 7.6. How much does mixing add?
7. **(Application)** A supplier offers Jordan Alloy additional magnesium at \$25 per ton above the current price. (a) Is it worth buying 20 tons per month? What is the net benefit? (b) The supplier offers up to 300 tons per month. How many tons should be bought, and what is then the net benefit?
8. **(Computation and concept)** (a) By how much must the earning of alloy Y rise before it enters the optimal plan? (b) Re-solve with an earning of \$99 for Y and report the new plan and its value. (c) Explain why \$98.92 is the threshold.
9. **(Computation)** In the feed blend of Worked example 7.3: (a) What does the model say the cost would be if the protein requirement were 220 kg? (b) What if it were 280 kg? (c) What is the shadow price of the fibre limit?
10. **(Computation)** In the three-month planning example (Worked example 7.4): (a) Verify that the plan is feasible and costs \$4040. (b) What does it cost, at the margin, if the demand of month 3 rises by one unit? (c) If the holding cost were \$5 per unit per month instead of \$1, what plan would be optimal and what would it cost?
11. **(Concept)** True or false? Give a reason or a counterexample. (a) A linear program with a bounded, non-empty feasible region has exactly one optimal solution. (b) Adding a new constraint to a maximisation model can never increase the optimal value. (c) A resource with shadow price 0 is unimportant, and can be reduced by any amount without harm. (d) The shadow price of copper in the Jordan Alloy model tells you the gain from any increase in copper. (e) If the optimal plan makes every product, then every constraint is binding.
12. **(Proof)** Let $\mathbf{y} \ge \mathbf{0}$ satisfy $\mathbf{y}^{\mathsf T}A \ge \mathbf{c}^{\mathsf T}$. Prove that every feasible $\mathbf{x}$ of the problem $\max \mathbf{c}^{\mathsf T}\mathbf{x}$ subject to $A\mathbf{x} \le \mathbf{b}$, $\mathbf{x} \ge \mathbf{0}$ has $\mathbf{c}^{\mathsf T}\mathbf{x} \le \mathbf{y}^{\mathsf T}\mathbf{b}$. Apply it to the pottery with $\mathbf{y} = (12, 0, 6)$ to prove that \$1710 is optimal.
13. **(Proof and computation)** Suppose a maximisation LP has optimal plan that uses a set of columns forming a square invertible matrix $B$, with all other variables zero, so that $B\mathbf{x}_B = \mathbf{b}_B$ for the binding constraints, and cost vector $\mathbf{c}_B$ for these variables. (a) Show that $z = \mathbf{c}_B^{\mathsf T}B^{-1}\mathbf{b}_B$, and so the shadow price vector is $\mathbf{y}^{\mathsf T} = \mathbf{c}_B^{\mathsf T}B^{-1}$ as long as the same variables stay positive. (b) Apply this to Jordan Alloy, $B = \begin{bmatrix} 0.10 & 0.40\\ 0.50 & 0.45\end{bmatrix}$, and recover the shadow prices of copper and magnesium.
14. **(Concept)** Decide, with a short argument, whether each problem is infeasible, unbounded, has alternative optima, or has a unique optimum. (a) Maximise $x + y$ subject to $x + y \le 4$, $x - y \ge 6$, $x, y \ge 0$. (b) Maximise $2x - y$ subject to $x - y \le 3$, $x, y \ge 0$. (c) Maximise $x + y$ subject to $x + y \le 4$, $x \le 3$, $x, y \ge 0$.
15. **(Application)** Jordan Alloy signs a contract that requires at least 100 tons of alloy Y per month. (a) Add the constraint to the model and give the new optimal plan and value. (b) What does the contract cost per month? (c) Compare with the reduced cost of Y.
16. **(Application)** Design the spreadsheet for the bakery of Exercise 5: say which cells hold what, write the formula for the "oven hours used" cell and the objective cell, and list the entries of the solver dialog. Which two checks should you perform on the answer?

### Solutions

> **Solution 7.1**
>
> (a) $3x + 2y \le 10$ is linear. $x^2 + y \le 4$ is not (a squared variable). $\max(x, y) \le 5$ is not of the form (sum of numbers times variables), but it is true exactly when $x \le 5$ and $y \le 5$, so it is equivalent to two linear constraints. $|x - y| \ge 2$ means $x - y \ge 2$ *or* $y - x \ge 2$; this "or" cannot be written as a set of linear constraints (the feasible set is not convex), so it needs integer variables (next chapter).
>
> (b) Proportionality. Cost is 10 per ton up to 100 tons and 8 per ton beyond, so the cost of 200 tons is $1000 + 800 = 1800$, not twice the cost of 100 tons (2000). The cost function is piecewise linear but not proportional. Splitting the purchase into two variables, one per price band, does not rescue a cost-minimising model: the cheaper band comes second, so nothing in the linear model forces the first 100 tons to be bought at \$10 before the discounted tons, and the optimiser would simply use the \$8 band for everything. Modelling such a discount correctly needs integer variables (next chapter).

> **Solution 7.2**
>
> $(40, 12)$: clay $80 + 36 = 116 \le 120$ (slack 4), labour $40 + 24 = 64 \le 70$ (slack 6), rack $40 \le 45$ (slack 5). Feasible; profit $1200 + 432 = 1632$.
>
> $(35, 18)$: clay $70 + 54 = 124 > 120$. Not feasible.
>
> $(46, 5)$: rack $46 > 45$. Not feasible (clay $92 + 15 = 107$ and labour $46 + 10 = 56$ would have been fine).

> **Solution 7.3**
>
> With profit $30x_1 + 60x_2$: $(0,0)$ gives 0; $(45, 0)$ gives 1350; $(45, 10)$ gives $1350 + 600 = 1950$; $(30, 20)$ gives $900 + 1200 = 2100$; $(0, 35)$ gives $2100$. The maximum 2100 is attained at the two vertices $(30, 20)$ and $(0, 35)$. Every point $(x_1, x_2)$ on the segment between them, $x_1 + 2x_2 = 70$ with $0 \le x_1 \le 30$, has profit $30x_1 + 30(2x_2) = 30(x_1 + 2x_2) = 2100$, so the whole segment is optimal.
>
> Geometrically, the objective contours $30x_1 + 60x_2 = k$ have the direction of $x_1 + 2x_2 = k/30$, which is the direction of the labour line. The last contour to touch the region lies along the labour edge, not at a single corner.

> **Solution 7.4**
>
> (a) For $t$ units of clay and the rack and clay constraints binding, $x_1 = 45$ and $3x_2 = t - 90$, so $x_2 = (t - 90)/3$. Profit $= 1350 + 36(t - 90)/3 = 1350 + 12(t - 90)$, so the shadow price is 12 per unit. The plan is valid when $x_2 \ge 0$, i.e. $t \ge 90$, and labour $45 + 2x_2 = 45 + 2(t - 90)/3 \le 70$, i.e. $t \le 127.5$. The range is $90 \le t \le 127.5$.
>
> (b) $120 + 10 = 130$ is beyond 127.5, so not all 10 units are valued at 12. The first 7.5 units are worth $7.5 \times 12 = 90$; beyond that clay is useless (see (c)). Buying 7.5 units costs $7.5 \times 9 = 67.5$, a net benefit of $22.5$ dollars per week. Buying all 10 costs 90 for the same gain of 90, a net benefit of 0. So buy 7.5 units (the shadow price of 12 exceeds the price of 9, but only up to the end of the range). For comparison, 5 units would give a gain of 60, a cost of 45 and a net benefit of 15.
>
> (c) At $t \ge 127.5$ the plan is $x_1 = 45$, $x_2 = 12.5$ (rack and labour binding; clay used 127.5, so 12.5 units of clay would be idle at $t = 140$). Profit $= 1350 + 36 \times 12.5 = 1800$. Shadow price of clay: 0. For labour and the rack: $y_{\mathrm{l}} + y_{\mathrm{r}} = 30$ and $2y_{\mathrm{l}} = 36$ give $y_{\mathrm{l}} = 18$, $y_{\mathrm{r}} = 12$. Check: $18 \times 70 + 12 \times 45 = 1260 + 540 = 1800$. The scarce resource has changed from clay to labour.

> **Solution 7.5**
>
> (a) Let $L$, $C$, $T$ be the numbers of loaves, cakes and tarts made per day, all $\ge 0$. Maximise $3L + 5C + 4.5T$ dollars per day subject to flour $0.50L + 0.40C + 0.20T \le 100$, butter $0.05L + 0.15C + 0.20T \le 24$, oven $0.25L + 0.50C + 0.30T \le 60$.
>
> (b) With $C = 0$ and butter and oven binding: $0.05L + 0.20T = 24$ and $0.25L + 0.30T = 60$. Multiply the first by 5: $0.25L + 1.00T = 120$. Subtract the second: $0.70T = 60$, so $T = 600/7 \approx 85.71$. Then $0.05L = 24 - 0.20 \times 600/7 = (168 - 120)/7 = 48/7$, so $L = 960/7 \approx 137.14$. Profit $= 3 \times 960/7 + 4.5 \times 600/7 = (2880 + 2700)/7 = 5580/7 \approx \$797.14$. Flour used $0.50 \times 960/7 + 0.20 \times 600/7 = (480 + 120)/7 = 600/7 \approx 85.71 \le 100$: slack $100/7 \approx 14.29$.
>
> Shadow prices (flour 0): $0.05y_{\mathrm{b}} + 0.25y_{\mathrm{o}} = 3$ and $0.20y_{\mathrm{b}} + 0.30y_{\mathrm{o}} = 4.5$. Multiply the first by 4 and subtract the second: $0.70y_{\mathrm{o}} = 12 - 4.5 = 7.5$, so $y_{\mathrm{o}} = 75/7 \approx 10.71$ and $y_{\mathrm{b}} = 45/7 \approx 6.43$. The value of the resources one cake uses is $0.15 \times 6.43 + 0.50 \times 10.71 = 0.96 + 5.36 = 6.32 > 5$, so cakes are not worth making, which justifies the assumption (and $L, T > 0$). The profit equals $24 \times 45/7 + 60 \times 75/7 = (1080 + 4500)/7 = 5580/7$. (A certificate, as in Section 7.7.)

> **Solution 7.6**
>
> For each alloy the number of tons is limited by the tightest metal. W: aluminum $600/0.30 = 2000$, copper $400/0.30 = 1333.33$, magnesium $800/0.40 = 2000$; so 1333.33 tons, earnings $35 \times 1333.33 = \$46{,}666.67$. X: $600/0.40 = 1500$, $400/0.10 = 4000$, $800/0.50 = 1600$; so 1500 tons, \$70,500. Y: $600/0.10 = 6000$, $400/0.25 = 1600$, $800/0.65 = 1230.77$; so 1230.77 tons, \$73,846.15. Z: $600/0.15 = 4000$, $400/0.40 = 1000$, $800/0.45 = 1777.78$; so 1000 tons, \$140,000.
>
> The best single-alloy plan is Z alone at \$140,000. The optimum \$150,838.71 is \$10,838.71 higher: mixing X and Z uses the magnesium that Z-only leaves idle (800 - 450 = 350 tons).

> **Solution 7.7**
>
> (a) Magnesium shadow price $960/31 = 30.97 > 25$, and 20 tons is within the allowable increase (131.03). Gain $20 \times 30.97 = 619.35$, cost $20 \times 25 = 500$, net benefit \$119.35 per month (exactly $19200/31 - 500$).
>
> (b) The shadow price holds only up to 800 + 131.03 = 931.03 tons of magnesium; there aluminum becomes binding and the value of further magnesium falls to 0 (re-solving with 1000 tons of magnesium gives the same \$154,896.55 as with 931.03). So buy 131.03 tons: gain \$4057.84, cost $131.03 \times 25 = 3275.86$, net benefit \$781.98 per month (exactly $\tfrac{3800}{29}\cdot\tfrac{185}{31}$). Buying more than that adds cost and no earnings.

> **Solution 7.8**
>
> (a) The value of the metals one ton of Y would use is $0.25 \times 315.16 + 0.65 \times 30.97 = 78.79 + 20.13 = 98.92$ (exactly $3066.5/31 \approx 98.919$). Its earning is 60, so the reduced cost is $-38.92$: the earning must rise by \$38.92 to \$98.92.
>
> (b) At \$99, Y enters: with copper and magnesium binding and Y and Z positive, $0.25Y + 0.40Z = 400$, $0.65Y + 0.45Z = 800$. Multiply the first by 1.125: $0.28125Y + 0.45Z = 450$; subtract from the second: $0.36875Y = 350$, so $Y = 949.15$ and $Z = (400 - 237.29)/0.40 = 406.78$. Value $99 \times 949.15 + 140 \times 406.78 \approx 93{,}965.85 + 56{,}949.20 = 150{,}915.05$ with these rounded quantities, and \$150,915.25 with unrounded ones, above \$150,838.71. At \$98.90 the plan does not change.
>
> (c) At a price below the threshold, an extra ton of metals is worth more in X and Z than in Y; at a price above it, the reverse. At exactly \$98.92 Y and the current plan tie.

> **Solution 7.9**
>
> (a) For 220 kg of protein: $0.36s = 130$, $s = 361.11 \le 500$, within the valid range. Cost $300 + 0.60 \times 361.11 = \$516.67$ (equal to $1450/3 + 20 \times 5/3$).
>
> (b) For 280 kg: $0.36s = 190$, $s = 527.78 > 500$, so fibre would be $20 + 0.04 \times 527.78 = 41.11 > 40$. The model is infeasible: no mixture of these two ingredients has that much protein with so little fibre.
>
> (c) The fibre limit has slack 7.78 kg at the optimum, so its shadow price is 0.

> **Solution 7.10**
>
> (a) Balances: $R_1 + O_1 - I_1 = 120 + 0 - 20 = 100$; $I_1 + R_2 + O_2 - I_2 = 20 + 120 + 20 - 0 = 160$; $I_2 + R_3 + O_3 - I_3 = 0 + 120 + 10 - 0 = 130$. Bounds respected. Cost $10 \times 360 + 14 \times 30 + 1 \times 20 = 3600 + 420 + 20 = 4040$.
>
> (b) Month 3: regular time is already full and no stock is available from month 2, so the extra unit is made on overtime at \$14 (month 3 overtime is 10, below its limit 30). Marginal cost 14. A re-solve with demand 131 gives cost 4054.
>
> (c) With a holding cost of \$5, storing a unit costs more than the overtime premium of \$4, so stock is held only when it is unavoidable. Month 2 has demand 160 but can make at most $120 + 30 = 150$, so at least 10 units must come from month 1: $R_1 = 110$, $I_1 = 10$ (made on regular time, which costs $10 + 5 = 15$ per unit delivered in month 2, rather than on overtime, which would cost $14 + 5 = 19$). Month 2: $R_2 = 120$, $O_2 = 30$. Month 3: $R_3 = 120$, $O_3 = 10$. Cost: regular $350 \times 10 = 3500$, overtime $40 \times 14 = 560$, holding $10 \times 5 = 50$; total \$4110.

> **Solution 7.11**
>
> (a) False. In Exercise 3 there are infinitely many optimal solutions.
>
> (b) True. Every solution feasible with the extra constraint was feasible without it, so the best value cannot be larger.
>
> (c) False. Zero shadow price means that at the current availability the resource is not limiting. In Jordan Alloy aluminum has 122.58 tons of slack; cutting it by 200 tons would make it binding, and then it would have a positive price.
>
> (d) False. It holds only within the range 219.05 to 711.11; Section 7.9 shows the slope changing outside it.
>
> (e) False. In the pottery optimum $(45, 10)$ both products are made, yet the labour constraint has slack 5. (In the plane, a vertex needs two binding constraints, but any others may have slack. The Jordan Alloy plan does not serve as the counterexample, because W and Y are not made there.)

> **Solution 7.12**
>
> Take $\mathbf{x} \ge \mathbf{0}$ with $A\mathbf{x} \le \mathbf{b}$. Since $\mathbf{y}^{\mathsf T}A - \mathbf{c}^{\mathsf T} \ge \mathbf{0}$ entry by entry and $\mathbf{x} \ge \mathbf{0}$, the product $(\mathbf{y}^{\mathsf T}A - \mathbf{c}^{\mathsf T})\mathbf{x}$ is a sum of non-negative terms, hence $\ge 0$, so $\mathbf{c}^{\mathsf T}\mathbf{x} \le \mathbf{y}^{\mathsf T}A\mathbf{x}$. Since $\mathbf{b} - A\mathbf{x} \ge \mathbf{0}$ and $\mathbf{y} \ge \mathbf{0}$, $\mathbf{y}^{\mathsf T}(\mathbf{b} - A\mathbf{x}) \ge 0$, hence $\mathbf{y}^{\mathsf T}A\mathbf{x} \le \mathbf{y}^{\mathsf T}\mathbf{b}$. Chaining: $\mathbf{c}^{\mathsf T}\mathbf{x} \le \mathbf{y}^{\mathsf T}\mathbf{b}$. $\blacksquare$
>
> Pottery: $A$ has rows $(2, 3)$, $(1, 2)$, $(1, 0)$ and $\mathbf{y} = (12, 0, 6)$ is non-negative. $\mathbf{y}^{\mathsf T}A = 12(2, 3) + 0(1, 2) + 6(1, 0) = (24 + 6, 36) = (30, 36) = \mathbf{c}^{\mathsf T}$, so the condition holds with equality. The bound is $12 \times 120 + 0 \times 70 + 6 \times 45 = 1440 + 270 = 1710$, which is the profit at $(45, 10)$. So 1710 is optimal.

> **Solution 7.13**
>
> (a) The optimal plan has $B\mathbf{x}_B = \mathbf{b}_B$, so $\mathbf{x}_B = B^{-1}\mathbf{b}_B$ (since $B$ is invertible) and $z = \mathbf{c}_B^{\mathsf T}\mathbf{x}_B = \mathbf{c}_B^{\mathsf T}B^{-1}\mathbf{b}_B$. This is a linear function of $\mathbf{b}_B$ with coefficient vector $\mathbf{c}_B^{\mathsf T}B^{-1}$, so as long as the plan stays optimal, $\partial z/\partial b_i$ is the $i$th entry of $\mathbf{y}^{\mathsf T} = \mathbf{c}_B^{\mathsf T}B^{-1}$.
>
> (b) $\det B = 0.10 \times 0.45 - 0.40 \times 0.50 = -0.155$, so $B^{-1} = \tfrac{1}{-0.155}\begin{bmatrix} 0.45 & -0.40\\ -0.50 & 0.10\end{bmatrix}$. With $\mathbf{c}_B = (47, 140)$: $\mathbf{c}_B^{\mathsf T}B^{-1} = \tfrac{1}{-0.155}\,(47 \times 0.45 - 140 \times 0.50,\ -47 \times 0.40 + 140 \times 0.10) = \tfrac{1}{-0.155}(-48.85, -4.80) = (315.16, 30.97)$. These are the shadow prices of copper and magnesium found in Section 7.7.

> **Solution 7.14**
>
> (a) Infeasible. $x - y \ge 6$ with $y \ge 0$ forces $x \ge 6$, but $x + y \le 4$ with $y \ge 0$ forces $x \le 4$.
>
> (b) Unbounded. The point $(y + 3, y)$ satisfies $x - y = 3$ and has objective $2(y + 3) - y = y + 6$, which grows without limit as $y$ grows.
>
> (c) Alternative optima. The maximum of $x + y$ is 4, attained at every point of the segment $x + y = 4$, $0 \le x \le 3$.

> **Solution 7.15**
>
> (a) Add $Y \ge 100$. Re-solving gives $W = 0$, $X = 808.06$, $Y = 100$, $Z = 735.48$ and value \$146,946.77. (Check copper: $0.10 \times 808.06 + 0.25 \times 100 + 0.40 \times 735.48 = 80.81 + 25 + 294.19 = 400$; magnesium: $0.50 \times 808.06 + 0.65 \times 100 + 0.45 \times 735.48 = 404.03 + 65 + 330.97 = 800$.)
>
> (b) The contract costs $150{,}838.71 - 146{,}946.77 = \$3891.94$ per month.
>
> (c) $100 \times 38.92 = 3891.94$: forcing 100 tons of Y into the plan costs the reduced cost per ton, because the reduced cost is the rate at which the optimal value falls when a product that is not made is forced in. It holds exactly here because 100 tons is small enough that the set of binding constraints does not change.

> **Solution 7.16**
>
> Layout: row of three decision cells for $L$, $C$, $T$ (changing cells, start at 0); a data table with the three product rows for flour, butter, oven; an availability column (100, 24, 60); a row of unit profits. "Oven hours used" is the cell with the formula that multiplies the oven requirements row by the decision cells and sums: `=SUMPRODUCT(oven_requirements, decision_cells)`; similar cells for flour and butter. The objective cell is `=SUMPRODUCT(profit_row, decision_cells)`.
>
> Solver dialog: objective cell; Max; changing cells = the three decision cells; constraints: used cells $\le$ availability cells; make unconstrained variables non-negative; solving method simplex LP; ask for the answer and sensitivity reports.
>
> Checks: (1) recompute the used amounts and profit independently (for example by hand with the plan $L = 137.14$, $T = 85.71$) and confirm they equal the sheet's values and respect the limits; (2) test that the pattern (which resources are binding, which products are made) agrees with the economics, and that the shadow prices are zero for non-binding rows.

## 7.15 Summary

A linear program has decision variables, one linear objective and linear constraints, together with sign restrictions. Formulation is translation: variables with units, an objective in the unit of payoff, and one constraint per scarce resource (or requirement). The model rests on proportionality, additivity, divisibility and certainty. In two variables the feasible region is a polygon, the optimum lies at a vertex, and ties occur when the objective is parallel to an edge. With more variables a spreadsheet solver (using the linear/simplex option) finds the vertex, and a certificate of non-negative resource prices proves it optimal.

The shadow price of a constraint is the rate at which the best objective value changes when its right-hand side increases by one unit. In Jordan Alloy, an extra ton of copper per month is worth about \$315.16 per month, magnesium about \$30.97, and aluminum nothing.

What to remember:

- Formulate before solving: variables with units, objective, one constraint per resource, signs. Test it on a point you can compute by hand.
- The optimum is at a vertex; there may be several optima; a model may be infeasible or unbounded, and these messages usually signal a modelling error.
- Solve with the linear option, then verify: feasibility, binding constraints, and a hand check or certificate.
- A shadow price is a rate that is valid only within a range of the right-hand side; the value of a resource is concave, so returns diminish.
- Resources with slack have price zero; products that are not made have negative reduced costs; the sensitivity report ranges are one-at-a-time.
- For simultaneous changes, or when a shadow price is used far from the current point, re-solve the model.
- Minimisation with "at least" requirements, and multi-period models with balance equations, use the same ideas; read each shadow price in the direction of the right-hand side.

## Sources

- MIT OpenCourseWare, 15.060 Data, Models, and Decisions (Fall 2014), Robert Freund, Cynthia Rudin, Juan Pablo Vielma. Course page: https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/
- Homework 5: Linear Optimization. Tasks: Exercise 7.2 of the DMD textbook, parts (a) to (c), and Exercise 7.7, part (a) only, a formulation without solving. The texts of the textbook exercises are not in the retained files.
- Homework 6: Production Management. Tasks: the Filatoi Riuniti case at the end of Chapter 7 (questions (a), (b), (c), (f) to (i)); Exercise 7.7 continued: (i) solve question (b) on the computer, (ii) the value of an extra ton per month of copper to Jordan Alloy Corporation.
- Homework 6: Jordan Alloy Table 7.38. The data table of Section 7.1 (metal requirements, availabilities and contributions to earnings). The reading of the table as tons of metal per ton of alloy and the objective as maximising contribution to earnings is the author's, since the exercise text is not retained.
- Lecture summaries and calendar for sessions 12 (Introduction to Linear Optimization Modeling), 13 (Solving and Analyzing Linear Optimization Models) and 14 (Filatoi Riuniti Case: Production Management). The course states that lecture notes are not available.
- All exercises and solutions are the author's own. Exercises 6, 7, 8, 13 and 15 use the Jordan Alloy table of Homework 6 with new questions; Exercise 5 practises the formulation-only task of Homework 5 (Exercise 7.7 part (a)) on a different, invented problem.
- Author-created, beyond the course: the pottery (Worked example 7.1), the feed blend (7.3), the three-month plan (7.4), the bakery (Exercise 5), the vertex theorem proof, the concavity theorem and the certificate argument. These are standard linear-programming results presented to explain what the solver and its sensitivity report do; the Filatoi Riuniti case text, DMD Exercises 7.2 and 7.7 and the textbook (Bertsimas and Freund, Data, Models, and Decisions) are not part of the retained materials.
