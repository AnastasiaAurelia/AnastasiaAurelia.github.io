## 3.1 Is the free market good, and how would you prove it?

Chapter 2 built a machine for predicting what a crowd of traders will do. You write down who is in the economy (utilities and endowments), you write down what each person does (maximize utility within a budget) and you write down the condition that ties them together (supply equals demand). Out come prices and a final allocation. That answers a *positive* question: what will happen?

Lecture 4 of ECON 251 opens with the *normative* question that has driven economics since Adam Smith: is what happens any good? Smith said that self-interested traders are led "by an invisible hand" to promote the interest of society, but there is no mathematics in Smith. Geanakoplos points out that the outcome of a market is not obviously good. In the football-ticket experiment of Chapter 1 some people never traded at all, some got tickets and others did not. A defender of markets needs a precise criterion of "good" and a proof that equilibrium meets it.

The history of that defence is the first half of this chapter, and it is a cautionary tale. Economists first argued that equilibrium *maximizes the sum of everybody's utilities*. That argument works only in special cases and rests on a premise nobody can defend, so it was replaced by a weaker criterion, *Pareto efficiency*, which equilibrium does satisfy in great generality. We will prove that twice: once with Edgeworth's picture and once with the two-line algebraic argument of Arrow and Debreu, the First Welfare Theorem. Geanakoplos draws a moral from the history that the rest of the course will test: if broadening the model once destroyed the "sum of utilities" defence of free markets, a further broadening might destroy the Pareto-efficiency defence too.

The second half of the chapter brings finance into the model. Irving Fisher saw that two ingredients were missing from general equilibrium: **time** and **assets**. His insight is that neither requires new mathematics. An apple today and an apple next year are simply two different goods. A stock or a bond, in a world without uncertainty, is simply a bundle of future goods. With those two reinterpretations a financial economy with stocks, short sales and interest rates collapses back into the exchange economy of Chapter 2, and the relative price of apples today and apples next year turns out to be one plus the **real rate of interest**. That collapse gives us present value prices, Fisher's formula for the price of a stock, and a clear answer to an argument that philosophers and theologians had been having for two thousand years: interest is a price like any other, set by patience and endowments, and there is no "just" interest rate.

## 3.2 The first defence: equilibrium maximizes the sum of utilities

### The quasi-linear economy of Lecture 3

Recall the first example worked by hand in Chapter 2 (Section 2.8). Agent $A$ has utility $W^A(x, y) = 100x - \tfrac12 x^2 + y$ and endowment $e^A = (4, 5000)$; agent $B$ has $W^B(x, y) = 30x - \tfrac12 x^2 + y$ and $e^B = (80, 1000)$. As always in this course, "agent $A$" stands for a million identical people of type $A$, so that everyone takes prices as given. With $p_y = 1$ and $p = p_x$, the demands were $x^A = 100 - p$ and $x^B = 30 - p$; total supply of $X$ is $4 + 80 = 84$, so the market clears at $p = 23$, with $x^A = 77$ and $x^B = 7$.

The early marginalist economists made a strong claim about this outcome. Of all the ways of dividing the 84 units of $X$ and the 6000 units of $Y$ between $A$ and $B$, the market's way gives the largest possible **sum of utilities**,

$$
W^A(x^A, y^A) + W^B(x^B, y^B) = \Big(100x^A - \tfrac12 (x^A)^2\Big) + \Big(30x^B - \tfrac12 (x^B)^2\Big) + \big(y^A + y^B\big),
$$

subject to the feasibility constraints $x^A + x^B = 84$ and $y^A + y^B = 6000$. Lecture 4 checks the claim in two steps.

### Step 1: the $Y$ allocation does not matter

Both agents value $Y$ at a constant marginal utility of 1. Moving a unit of $Y$ from $B$ to $A$ raises $W^A$ by exactly 1 and lowers $W^B$ by exactly 1, so it leaves the sum unchanged. Since $y^A + y^B = 6000$ whatever we do, the last bracket in the sum is always 6000. The whole question is how to split $X$.

### Step 2: reduce to one variable and use concavity

Feasibility for $X$ says $x^B = 84 - x^A$. Geanakoplos stresses that once we substitute this, the constraint disappears: we are maximizing an ordinary function of one variable,

$$
S(x^A) = 100x^A - \tfrac12 (x^A)^2 + 30(84 - x^A) - \tfrac12 (84 - x^A)^2 + 6000, \qquad 0 \le x^A \le 84 .
$$

Differentiate term by term. The first two terms give $100 - x^A$. For the next two, use the chain rule: $x^B = 84 - x^A$ has $dx^B/dx^A = -1$, so the derivative of $30x^B - \tfrac12 (x^B)^2$ with respect to $x^A$ is $(30 - x^B)\cdot(-1)$. Hence

$$
S'(x^A) = \underbrace{(100 - x^A)}_{\text{marginal utility of } X \text{ to } A} - \underbrace{(30 - x^B)}_{\text{marginal utility of } X \text{ to } B} .
$$

At the equilibrium $x^A = 77$, $x^B = 7$, this is $23 - 23 = 0$. The derivative vanishes *because* both agents' marginal utilities of $X$ equal the price 23; each agent, optimizing on her own, set her marginal utility of $X$ equal to $p_x/p_y = 23$.

A zero derivative does not by itself prove a maximum: a function can be flat at a minimum or at the top of a small hill. What clinches it is **diminishing marginal utility**. Expanding, $S(x^A) = 154x^A - (x^A)^2 + \text{const}$, so $S''(x^A) = -2 < 0$: the function is concave, a single hump, and the point where its derivative is zero is the top of the hump. Explicitly $S'(x^A) = 154 - 2x^A$, which is zero only at $x^A = 77$.

The intuition is the football-ticket market of Chapter 1 with many tickets per person. $A$ keeps buying units of $X$ until the next unit is worth less to him than 23; $B$ does the same and stops at 7 units. At the end the last unit that $A$ holds is worth exactly 23 to him and the last unit that $B$ holds is worth exactly 23 to her. Move a small amount $\varepsilon$ from either one to the other: the sender loses about $23\varepsilon$ and the receiver, whose marginal utility is falling as she gets more, gains slightly *less* than $23\varepsilon$. So the sum falls (to second order, by $\varepsilon^2$), exactly what $S'' = -2$ says.

<!-- visual:f3-1 -->

The figure shows both views at once. On the left, the two marginal-utility lines, $100 - x^A$ for $A$ and $30 - x^B = x^A - 54$ for $B$ (both drawn as functions of $A$'s quantity), cross at $x^A = 77$ at height 23: the market price. On the right, the sum of utilities $S(x^A)$ is a downward-opening parabola with its peak at the same $x^A = 77$. The left panel is the derivative of the right panel.

### The theorem behind the example

The argument does not depend on the particular numbers. Here is the general version, with a proof that uses only one fact about concave functions: a concave function lies below each of its tangent lines.

> **Theorem 3.1 (with quasi-linear utility, equilibrium maximizes the sum of utilities)**
>
> Suppose every agent $i \in I$ has utility $W^i(x, y) = u_i(x) + y$ with $u_i$ differentiable and concave, and let $(p_x, p_y) = (p, 1)$ with allocation $(x^i, y^i)_{i \in I}$ be an equilibrium in which every $x^i > 0$ and every $y^i > 0$ (an interior equilibrium, so that each agent's marginal condition holds with equality). Then among all allocations $(\hat x^i, \hat y^i)$ with $\sum_i \hat x^i = \sum_i e^i_x$ and $\sum_i \hat y^i = \sum_i e^i_y$, the equilibrium allocation gives the largest value of $\sum_i W^i$.

**Proof.** At an interior optimum the marginal condition of Theorem 2.1 holds, so $u_i'(x^i) = p_x/p_y = p$ for every agent. (Each agent can trade $X$ for $Y$ at rate $p$, and $Y$ has marginal utility 1, so the last unit of $X$ must be worth exactly $p$ to her.) Because $u_i$ is concave, its graph lies below its tangent line at $x^i$:

$$
u_i(\hat x^i) \le u_i(x^i) + u_i'(x^i)\,(\hat x^i - x^i) = u_i(x^i) + p\,(\hat x^i - x^i) \quad\text{for every } \hat x^i \ge 0 .
$$

Add these inequalities over all agents, and add $\sum_i \hat y^i = \sum_i y^i$ (both equal the total endowment of $Y$, because the equilibrium allocation also clears the $Y$ market):

$$
\sum_i W^i(\hat x^i, \hat y^i) \le \sum_i W^i(x^i, y^i) + p\Big(\sum_i \hat x^i - \sum_i x^i\Big) = \sum_i W^i(x^i, y^i),
$$

since both $\sum_i \hat x^i$ and $\sum_i x^i$ equal the total endowment of $X$. ∎

Two features of the proof are worth noticing. The price $p$ appears as the common slope of everyone's tangent line: the market makes all marginal utilities equal, and equal marginal utilities are exactly what maximizing a sum requires. And the proof leans on *two* special facts at once: that utility has a constant marginal utility of $Y$ equal to 1 for *everyone*, and that we may add $A$'s utility to $B$'s. The first fact is what lets the price, measured in units of $Y$, double as a common yardstick of utility. Exercise 5 shows what happens at a corner where an agent consumes no $X$ at all.

> **Worked example 3.1: a two-person quasi-linear market**
>
> Let $W^A = 60x - \tfrac12 x^2 + y$ with $e^A = (10, 1000)$ and $W^B = 40x - \tfrac12 x^2 + y$ with $e^B = (30, 1000)$. Total endowments are 40 units of $X$ and 2000 of $Y$.
>
> Demands. With $p_y = 1$, $A$ sets $60 - x = p$ and $B$ sets $40 - x = p$, so $x^A = 60 - p$, $x^B = 40 - p$. Market clearing, $100 - 2p = 40$, gives $p = 30$, $x^A = 30$, $x^B = 10$. From the budgets, $y^A = 1000 + 30(10 - 30) = 400$ and $y^B = 1000 + 30(30 - 10) = 1600$; these add to 2000, as Walras's law promises.
>
> Sum of utilities. With $x^B = 40 - x$ and $x = x^A$,
>
> $S(x) = 60x - \tfrac12 x^2 + 40(40 - x) - \tfrac12(40 - x)^2 + 2000 = 60x - x^2 + 2800 = 3700 - (x - 30)^2 .$
>
> The maximum is at $x = 30$, the equilibrium, where $S = 3700$. If instead a planner gave $A$ only 20 units, the sum would be $3700 - 100 = 3600$. Check directly: $W^A = 1200 - 200 + y^A$ and $W^B = 800 - 200 + y^B$, total $1600 + 2000 = 3600$.

## 3.3 Why the sum-of-utilities defence collapsed

### Can utility be measured?

For thirty to fifty years, Geanakoplos says, "equilibrium maximizes the sum of utilities" was the fundamental argument for markets. Then, beginning with Irving Fisher and later Hicks and Samuelson, economists asked what kind of utility functions these were. Is there really a good with constant marginal utility of 1 for everybody? Is there a meter that reads off how happy a person is, in units that can be added across people? Geanakoplos runs through modern candidates (skin response, brain scans) and finds none of them persuasive; neither did the economists of the early twentieth century.

Here is the mathematical heart of the objection. Utility is a device for describing *choices*: $W^i(\hat x) > W^i(x)$ means that agent $i$ would choose $\hat x$ over $x$. If $f$ is any strictly increasing function, then $f(W^i)$ ranks every pair of bundles in exactly the same order as $W^i$, so it describes exactly the same person. The lecture uses this freedom itself in Lecture 5, when it replaces $\ln x_1 + \tfrac12 \ln x_2$ by $\tfrac23 \ln x_1 + \tfrac13 \ln x_2$ (the same function multiplied by $\tfrac23$) "without changing the utility function". Nothing an agent does can tell you which representation is the "true" one. A criterion of social welfare that changes its verdict when you change representations is therefore a criterion about the economist's notation, not about the people.

### The Cobb–Douglas economy fails the test

Fisher's response, in Geanakoplos's telling, was to put the two goods on a symmetric footing: no good is special, both have diminishing marginal utility. The example from Lecture 3 (Section 2.9, where the agents were called $C$ and $D$; here we follow Lecture 4 and call them $A$ and $B$) is exactly such an economy:

$$
W^A = \tfrac34 \ln x + \tfrac14 \ln y,\quad e^A = (2, 1); \qquad W^B = \tfrac23 \ln x + \tfrac13 \ln y,\quad e^B = (1, 2).
$$

Its equilibrium has $p_x/p_y = \tfrac52$, with $A$ consuming $(\tfrac95, \tfrac32)$ and $B$ consuming $(\tfrac65, \tfrac32)$. Does this allocation maximize $W^A + W^B$? If it did, moving a little $X$ from one agent to the other could not raise the sum to first order; the two marginal utilities of $X$ would have to be equal. They are not:

$$
\frac{\partial W^A}{\partial x} = \frac{3/4}{9/5} = \frac{5}{12}, \qquad \frac{\partial W^B}{\partial x} = \frac{2/3}{6/5} = \frac{5}{9} .
$$

(In class Geanakoplos first wrote $\tfrac{5}{18}$ for the first number and a student corrected it to $\tfrac{5}{12}$.) Since $\tfrac59 > \tfrac5{12}$, taking a small amount $\varepsilon$ of $X$ from $A$ and giving it to $B$ changes the sum by approximately $(\tfrac59 - \tfrac5{12})\varepsilon = \tfrac{5}{36}\varepsilon > 0$. The sum goes up. (The transcript adds a clarification here: the sum rises, but $A$ ends up worse off.)

So the equilibrium does *not* maximize the sum of utilities. Why did the argument of Section 3.2 break? In the quasi-linear economy the market equalized marginal utilities of $X$ because everybody's marginal utility of $Y$ was the same number, 1. What a market equalizes in general is the **marginal rate of substitution**, the *ratio* of marginal utilities. Here the marginal utilities of $Y$ are $\tfrac{1/4}{3/2} = \tfrac16$ for $A$ and $\tfrac{1/3}{3/2} = \tfrac29$ for $B$, so

$$
\mathrm{MRS}^A = \frac{5/12}{1/6} = \frac52, \qquad \mathrm{MRS}^B = \frac{5/9}{2/9} = \frac52,
$$

both equal to the price ratio, exactly as Theorem 2.1 requires. The ratios agree; the levels do not.

> **Worked example 3.2: the same people, opposite verdicts**
>
> Keep everything in the Cobb–Douglas economy but describe $B$ by $\tilde W^B = \tfrac12 W^B$ instead of $W^B$. Since $\tilde W^B$ is a strictly increasing function of $W^B$, $B$ makes exactly the same choices, so the equilibrium is unchanged: price ratio $\tfrac52$, allocations $(\tfrac95, \tfrac32)$ and $(\tfrac65, \tfrac32)$.
>
> Now $B$'s marginal utility of $X$ at the equilibrium is $\tfrac12 \cdot \tfrac59 = \tfrac5{18}$. Moving $\varepsilon$ of $X$ from $A$ to $B$ changes $W^A + \tilde W^B$ by about $(\tfrac5{18} - \tfrac5{12})\varepsilon = -\tfrac5{36}\varepsilon < 0$.
>
> With $W^B$, the "sum of utilities" criterion says: move $X$ from $A$ to $B$. With $\tilde W^B$, which describes the very same person, it says: move $X$ from $B$ to $A$. The criterion has no meaning until somebody decides how to measure happiness, and the agents' behavior cannot settle that question.

Geanakoplos spends time on this episode, although most students have seen it before, for a reason that shapes the whole course: if economists made a mistake once by taking too narrow a view of the world, they may have made another. He argues that the fault was not too much mathematics but too little; a broader and slightly more sophisticated model exposed the flaw, and a broader model still will expose flaws in the next defence of laissez-faire.

## 3.4 Pareto efficiency

### The criterion

The replacement criterion, associated with Pareto, Edgeworth, Hicks, Samuelson and Fisher, gives up on adding utilities. It asks only whether *everybody* could be made better off.

To state it we need the vocabulary of Chapter 2. An **economy** $\mathcal{E}$ consists of agents $i \in I$, each with a utility function $W^i$ and an endowment $e^i = (e^i_x, e^i_y)$. An **allocation** is a list of bundles $(x^i, y^i)_{i \in I}$, one per agent. It is **feasible** if it uses exactly the goods that exist:

$$
\sum_{i \in I} x^i = \sum_{i \in I} e^i_x, \qquad \sum_{i \in I} y^i = \sum_{i \in I} e^i_y .
$$

> **Definition 3.1 (Pareto dominance and Pareto efficiency)**
>
> An allocation $(\hat x^i, \hat y^i)_{i \in I}$ **Pareto dominates** an allocation $(x^i, y^i)_{i \in I}$ if every agent strictly prefers her bundle in the first: $W^i(\hat x^i, \hat y^i) > W^i(x^i, y^i)$ for all $i \in I$. A feasible allocation is **Pareto efficient** if no feasible allocation Pareto dominates it.

This is the definition used in Lecture 4: domination means *everybody* is better off. Many textbooks use a stronger notion of improvement, in which nobody is worse off and at least one person is strictly better off; an allocation that admits no such improvement is called *strongly* Pareto efficient. The strong notion is harder to satisfy, and Exercise 8 proves that equilibrium satisfies it too, under one extra mild assumption.

Notice what has happened to the measurement problem. If you replace $W^i$ by $f(W^i)$ with $f$ strictly increasing, the inequality $W^i(\hat x^i, \hat y^i) > W^i(x^i, y^i)$ holds exactly when $f(W^i(\hat x^i, \hat y^i)) > f(W^i(x^i, y^i))$ does. Pareto dominance depends only on each person's own ranking of bundles, which is observable from her choices. Nobody's utility is ever added to anybody else's.

### Equilibrium is better for everyone than doing nothing

The first comparison is between the equilibrium and the starting point, the endowment allocation.

> **Theorem 3.2 (trade makes nobody worse off)**
>
> Let prices $p = (p_x, p_y)$ and the allocation $(x^i, y^i)_{i \in I}$ form an equilibrium of $\mathcal{E}$. Then $W^i(x^i, y^i) \ge W^i(e^i_x, e^i_y)$ for every agent $i$. If, moreover, each agent's best affordable bundle is unique and the equilibrium bundle differs from the endowment for every agent, the equilibrium allocation Pareto dominates the endowment allocation.

**Proof.** The endowment always costs exactly what the agent can spend, $p_x e^i_x + p_y e^i_y$, so it is in her budget set. Her equilibrium bundle is the best bundle in that set, so it is at least as good as the endowment. If the best bundle is unique and is not the endowment, then the endowment is strictly worse. ∎

Geanakoplos's one-sentence version: $A$ could always have chosen to stay where he was; he moved because moving was better. This is a *revealed preference* argument: we learn that $A$ prefers his final bundle not by measuring his happiness but by watching what he chose when the endowment was also available.

In the Cobb–Douglas economy, $W^A$ rises from $\tfrac34 \ln 2 \approx 0.5199$ at the endowment to $\tfrac34 \ln \tfrac95 + \tfrac14 \ln \tfrac32 \approx 0.5422$ at equilibrium, and $W^B$ rises from $\tfrac13 \ln 2 \approx 0.2310$ to $\tfrac23 \ln \tfrac65 + \tfrac13 \ln \tfrac32 \approx 0.2567$. These numbers mean nothing in themselves (Section 3.3); what matters is that each went up.

### The welfare theorem we want

The interesting question is not whether equilibrium beats the endowment, but whether *anything* beats the equilibrium. Lecture 4 states the answer as a theorem, which we prove twice in the next two sections.

> **Theorem 3.3 (First Welfare Theorem, statement)**
>
> If prices $p$ and the allocation $(x^i, y^i)_{i \in I}$ form an equilibrium of the economy $\mathcal{E}$, then no allocation $(\hat x^i, \hat y^i)_{i \in I}$ with $\sum_i \hat x^i = \sum_i e^i_x$ and $\sum_i \hat y^i = \sum_i e^i_y$ Pareto dominates $(x^i, y^i)_{i \in I}$. In other words, every equilibrium allocation is Pareto efficient.

The feasibility condition is essential and Geanakoplos stresses it: of course you can make everyone better off by bringing more goods into the economy. The theorem says that by *rearranging the goods that exist*, however cleverly, you cannot make everybody better off than the market already did.

### A picture in utility space

It helps to plot allocations not by what people consume but by how they feel. Each feasible allocation gives a point $(W^A, W^B)$. The points that cannot be improved upon for both agents at once form the **utility possibility frontier**.

<!-- visual:f3-2 -->

The figure shows this frontier for the Cobb–Douglas economy (its construction is described in Section 3.5). Three things to notice. First, the endowment point $E$ lies inside the frontier, and the equilibrium point lies on it, up and to the right of $E$: that is Theorem 3.2 together with Theorem 3.3. Second, the dashed line of slope $-1$ through the equilibrium is the set of points with the same *sum* of utilities. Part of the frontier lies above that line, to the upper left of the equilibrium: there are feasible allocations with a larger sum, as Section 3.3 showed. The largest sum on the frontier, about $0.8194$ compared with $0.7989$ at the equilibrium, is attained where $A$ gets $x = \tfrac{27}{17}$ and $y = \tfrac97$. Every one of those points is worse for $A$. Third, the frontier itself does not depend on how we measure utility in the sense that matters: replacing $W^B$ by $\tfrac12 W^B$ squashes the picture vertically, which changes the slope of the "equal sum" line relative to the frontier and moves the sum-maximizing point, but it maps frontier points to frontier points and leaves the equilibrium on the frontier.

### Efficiency is not fairness

A student in Lecture 4 objects: perhaps it is socially desirable to make one party better off at the expense of another. In this equilibrium $A$ ends up with at least as much of every good as $B$; one might call that unjust. Geanakoplos accepts the point and separates the two questions. Pareto efficiency is a statement about *efficiency*: you cannot help everyone at once. It says nothing about fairness, and there are many Pareto efficient allocations, some very unequal.

The economist's response to a fairness concern, as the lecture puts it, is to redistribute *endowments* (take some of $A$'s endowment and give it to $B$) and then let people trade to a new competitive equilibrium, which is again efficient. (Beyond the course: the claim that every Pareto efficient allocation can be reached this way, under convexity assumptions, is called the Second Welfare Theorem. Exercise 6 carries out one such redistribution by hand.) What the First Welfare Theorem rules out is the usual case made for regulation, namely that an intervention could help *everybody*.

## 3.5 Edgeworth's proof: everything in one box

### Two agents in one picture

Edgeworth invented the indifference curve, Geanakoplos tells the class, in order to draw a single picture: one that shows two traders, their preferences, their budget and every feasible allocation at the same time. We build it for the Cobb–Douglas economy, where the total endowment is $e^A + e^B = (2, 1) + (1, 2) = (3, 3)$.

Start with $A$ in the usual way: $A$'s consumption of $X$ along the horizontal axis and of $Y$ up the vertical axis, origin at the bottom left. Draw the rectangle with corners $(0, 0)$ and $(3, 3)$; here it is a square. Now the key move. Any point $(x, y)$ in the box is a bundle for $A$; if $A$ gets $(x, y)$ and nothing is wasted, then $B$ must get what is left over, $(3 - x, 3 - y)$. So the *same point* also describes $B$'s bundle, provided we measure $B$'s consumption from the *top right* corner, with $B$'s $X$ increasing to the left and $B$'s $Y$ increasing downwards. Geanakoplos's advice is to "twist your mind a little bit" and read the box from the opposite corner.

> **Key idea: the Edgeworth box**
>
> A point of the box is a feasible allocation, and every feasible allocation (with no goods thrown away) is a point of the box. $A$ reads the point from the bottom-left corner, $B$ from the top-right corner, and the two readings always add up to the total endowment.

The endowment is the point $E = (2, 1)$: $A$ reads $(2, 1)$, and $B$, looking from her corner, reads $(3 - 2, 3 - 1) = (1, 2)$, which is indeed her endowment.

### Indifference curves in the box

$A$'s utility $\tfrac34 \ln x + \tfrac14 \ln y$ is constant exactly when $4 \cdot (\tfrac34 \ln x + \tfrac14 \ln y) = \ln(x^3 y)$ is constant, so $A$'s indifference curves are the curves $x^3 y = k$. The one through the endowment has $k = 2^3 \cdot 1 = 8$; the one through the equilibrium has $k = (\tfrac95)^3 \cdot \tfrac32 = 8.748$. Because $A$ cares much more about $X$ than $Y$ (weight $\tfrac34$ against $\tfrac14$), these curves are steep: he gives up $X$ only for a lot of $Y$. Higher curves, further from $A$'s corner, are better for $A$.

$B$'s utility $\tfrac23 \ln x_B + \tfrac13 \ln y_B$ is constant when $x_B^2 y_B$ is constant. In box coordinates, $B$'s indifference curves are $(3 - x)^2 (3 - y) = m$. Through the endowment $m = 1^2 \cdot 2 = 2$; through the equilibrium $m = (\tfrac65)^2 \cdot \tfrac32 = 2.16$. These curves bow towards $B$'s corner at the top right, and curves *closer to the bottom-left corner* are better for $B$, because there $A$ has less and $B$ has more.

### The budget line is shared

At prices $(p_x, p_y) = (\tfrac52, 1)$, $A$'s budget line passes through his endowment with slope $-p_x/p_y = -\tfrac52$:

$$
\tfrac52 x + y = \tfrac52 \cdot 2 + 1 = 6, \qquad\text{that is}\qquad y = 6 - \tfrac52 x .
$$

What does $B$'s budget line look like in the box? Her budget is $\tfrac52 x_B + y_B = \tfrac52 \cdot 1 + 2 = \tfrac92$. Substitute $x_B = 3 - x$, $y_B = 3 - y$:

$$
\tfrac52(3 - x) + (3 - y) = \tfrac92 \iff \tfrac{21}{2} - \tfrac52 x - y = \tfrac92 \iff y = 6 - \tfrac52 x .
$$

It is the same line. This is no accident: both lines pass through the endowment point $E$ (each agent can afford her own endowment) and both have slope $-p_x/p_y$ (both face the same prices). The agents have "the same budget set, just looked at from opposite sides". Everything on $A$'s side of the line, towards $A$'s corner, is affordable for $A$; everything on the other side is affordable for $B$.

### Equilibrium: one point, two tangencies

$A$ chooses the point on the line where his indifference curve is tangent to it. $B$ does the same, looking from her corner. In general those two points are different, and then the box tells you immediately that markets do not clear: $A$ wants one allocation and $B$ wants another. Equilibrium is the price at which the two chosen points *coincide*, so that what $A$ wants to buy is exactly what $B$ wants to sell.

At $(\tfrac95, \tfrac32)$ the check is short. The marginal rate of substitution of a Cobb–Douglas agent with weights $a$ and $1 - a$ is $\frac{a/x}{(1 - a)/y} = \frac{a}{1 - a}\cdot\frac{y}{x}$. For $A$: $3 \cdot \frac{3/2}{9/5} = 3 \cdot \frac56 = \frac52$. For $B$, at her bundle $(\tfrac65, \tfrac32)$: $2 \cdot \frac{3/2}{6/5} = 2 \cdot \frac54 = \frac52$. Both equal $p_x/p_y$, and the point lies on the budget line because $6 - \tfrac52 \cdot \tfrac95 = 6 - \tfrac92 = \tfrac32$.

<!-- visual:f3-3 -->

Look at the figure in this order. Find $E$ at $(2, 1)$ and the two indifference curves through it, $A$'s ($x^3y = 8$) and $B$'s ($(3-x)^2(3-y) = 2$). The shaded **lens** between them contains every allocation that both agents prefer to the endowment; trade has somewhere to go. Next find the budget line $y = 6 - \tfrac52 x$ through $E$ and the equilibrium point $Q = (\tfrac95, \tfrac32)$ on it, where the two darker indifference curves ($x^3 y = 8.748$ for $A$, $(3-x)^2(3-y) = 2.16$ for $B$) touch the line and each other. Finally, notice that the two curves through $Q$ do not cross: $A$'s curve lies on the far side of the line from $A$'s corner, and $B$'s on the far side from $B$'s corner.

### The proof

> **Edgeworth's argument for Theorem 3.3 (two agents, two goods)**
>
> Let $Q$ be the equilibrium allocation and $L$ the budget line through $E$ and $Q$. Every bundle that $A$ strictly prefers to $Q$ lies strictly on the far side of $L$ from $A$'s corner, because $A$'s indifference curve through $Q$ touches $L$ only at $Q$ and otherwise runs above it. Every bundle that $B$ strictly prefers to her part of $Q$ lies strictly on the far side of $L$ from $B$'s corner, by the same reasoning seen from the opposite corner. The two regions are on opposite sides of the line, so no point of the box lies in both. Hence no feasible allocation makes both agents better off than $Q$. ∎

The lecture states the conclusion in the language of the picture: $A$'s curve "goes that way" and $B$'s curve "goes that way", so there is no point simultaneously above $A$'s indifference curve and above $B$'s.

Why does each better-than-$Q$ region lie strictly beyond the line? The picture suggests the answer (tangency plus the bowed shape of indifference curves), but the real reason is revealed preference again: if some bundle on $A$'s side of the line, or on the line itself, were better for $A$ than $Q$, then $A$ could have afforded it and would have chosen it instead. The same goes for $B$. Hold on to that sentence; it is the whole of the Arrow–Debreu proof in the next section.

> **Worked example 3.3: testing candidate allocations in the box**
>
> Prices are $(\tfrac52, 1)$, so $A$'s wealth is 6 and $B$'s is $\tfrac92$. At equilibrium $x^3y = 8.748$ for $A$ and $x_B^2 y_B = 2.16$ for $B$.
>
> Candidate 1: $A$ gets $(1.5, 2)$, so $B$ gets $(1.5, 1)$. For $A$, $1.5^3 \cdot 2 = 6.75 < 8.748$: worse than equilibrium (indeed worse than his endowment, since $6.75 < 8$). For $B$, $1.5^2 \cdot 1 = 2.25 > 2.16$: better. One gains and one loses, as the theorem requires. Costs: $A$'s bundle costs $\tfrac52 \cdot 1.5 + 2 = 5.75 < 6$, so $A$ could have afforded it and rejected it; $B$'s bundle costs $\tfrac52 \cdot 1.5 + 1 = 4.75 > \tfrac92$, so $B$ could not afford what she would have liked.
>
> Candidate 2: $A$ gets $(1.9, 1.3)$, so $B$ gets $(1.1, 1.7)$. For $A$, $1.9^3 \cdot 1.3 = 8.9167$, above both 8 and 8.748. For $B$, $1.1^2 \cdot 1.7 = 2.057$, above 2 but below 2.16. This allocation is in the lens, so it Pareto dominates the *endowment*, but it does not dominate the *equilibrium*: $B$ is worse off than at $Q$. Again the better-off agent's bundle is unaffordable to him: $\tfrac52 \cdot 1.9 + 1.3 = 6.05 > 6$.

### The contract curve

Which points of the box are Pareto efficient? At an interior point where the two indifference curves *cross*, there is a lens between them in which both agents are better off, so the point is not efficient. At an efficient interior point the curves must be tangent, which means the two marginal rates of substitution are equal. In the Cobb–Douglas box, with $A$ at $(x, y)$ and $B$ at $(3 - x, 3 - y)$,

$$
\frac{3y}{x} = \frac{2(3 - y)}{3 - x} \iff 3y(3 - x) = 2x(3 - y) \iff 9y - 3xy = 6x - 2xy \iff y(9 - x) = 6x,
$$

so the efficient points form the curve

$$
y = \frac{6x}{9 - x}, \qquad 0 < x < 3,
$$

running from $A$'s corner $(0, 0)$ to $B$'s corner $(3, 3)$. At $x = \tfrac95$ it gives $y = \frac{54/5}{36/5} = \tfrac32$: the equilibrium is on it, as the First Welfare Theorem promises. (Beyond the course: Edgeworth called this locus the *contract curve*; the lecture does not use the term.) The portion of the contract curve inside the lens, from about $x \approx 1.763$ to $x \approx 1.832$, consists of the efficient allocations that both agents prefer to the endowment.

The utility possibility frontier drawn in Section 3.4 is simply the contract curve read in utility coordinates: for each $x$ between 0 and 3, plot the pair $\big(W^A(x, \tfrac{6x}{9-x}),\ W^B(3 - x, 3 - \tfrac{6x}{9-x})\big)$.

### Experiment with the box

<!-- visual:i3-1 -->

The interactive box lets you do two things. First, move the price slider. For each price ratio the box draws the common budget line and the two points the agents would choose on it. Only at $p_x/p_y = 2.5$ do the two points meet. At $p_x/p_y = 2$, for example, $A$ wants $x^A = \tfrac34(2 \cdot 2 + 1)/2 = 1.875$ units of $X$ and $B$ wants $x^B = \tfrac23(2 + 2)/2 \approx 1.333$, a total of about $3.208$ against a supply of 3: excess demand for $X$ is $\tfrac5{24} \approx 0.208$, so $X$ is too cheap. In general the excess demand for $X$ is $z_x(p) = \frac{25}{12p} - \frac56$, positive below $p = 2.5$ and negative above. Second, drag the allocation point anywhere in the box. The readouts compare both agents' utilities with their equilibrium and endowment levels. You will find many points that dominate the endowment (the lens) and no point at all that dominates the equilibrium.

### What the picture assumes

Geanakoplos lists the reasons for wanting a better proof. The picture has only two kinds of traders and only two goods; it draws smooth, bowed indifference curves; it finds the equilibrium in the interior of the box. Each of these is a special assumption, and a theorem about markets should not depend on any of them. The algebraic proof does not.

## 3.6 The Arrow–Debreu proof: the First Welfare Theorem

### The general setting

Kenneth Arrow and Gérard Debreu, separately, in 1951, gave a proof that Geanakoplos calls "so short and so beautiful, so elegant, and so convincing" that it has mesmerized economists for over fifty years. He also calls the result the Fundamental Theorem of Economics. Let us set it up in full generality: any finite set of agents $I$ and any number $G$ of goods.

A bundle is a vector $\mathbf{x} = (x_1, \ldots, x_G)$ with $x_g \ge 0$. Agent $i$ has utility $W^i(\mathbf{x})$ and endowment $\mathbf{e}^i$. Prices form a vector $\mathbf{p} = (p_1, \ldots, p_G)$, and the cost of a bundle is the dot product

$$
\mathbf{p}\cdot\mathbf{x} = p_1 x_1 + p_2 x_2 + \cdots + p_G x_G .
$$

With two goods, $\mathbf{p}\cdot\mathbf{x} = p_x x + p_y y$, the left side of the budget equation of Chapter 2.

> **Definition 3.2 (competitive equilibrium, general form)**
>
> A competitive equilibrium of the economy $\mathcal{E} = (W^i, \mathbf{e}^i)_{i \in I}$ is a price vector $\mathbf{p}$ and an allocation $(\mathbf{x}^i)_{i \in I}$ such that (a) for every agent $i$, $\mathbf{x}^i$ maximizes $W^i(\mathbf{x})$ over the budget set $\{\mathbf{x} \ge 0 : \mathbf{p}\cdot\mathbf{x} \le \mathbf{p}\cdot\mathbf{e}^i\}$, and (b) markets clear, $\sum_{i \in I} \mathbf{x}^i = \sum_{i \in I} \mathbf{e}^i$.

Condition (a) is the "everybody does what is in his own interest" part: each agent looks only at his own budget set, takes the prices as given and ignores everybody else. Condition (b) is supply equals demand, one equation per good.

### The two-line proof

> **Theorem 3.3 (First Welfare Theorem, general form and proof; Arrow 1951, Debreu 1951)**
>
> Let $\mathbf{p}$ and $(\mathbf{x}^i)_{i \in I}$ be a competitive equilibrium of $\mathcal{E}$. Then there is no allocation $(\hat{\mathbf{x}}^i)_{i \in I}$ with $\sum_i \hat{\mathbf{x}}^i = \sum_i \mathbf{e}^i$ and $W^i(\hat{\mathbf{x}}^i) > W^i(\mathbf{x}^i)$ for every $i \in I$.

**Proof.** Suppose, for contradiction, that such an allocation exists. This is what the lecture calls line zero: $W^i(\hat{\mathbf{x}}^i) > W^i(\mathbf{x}^i)$ for all $i$.

*Line one.* For each agent $i$,

$$
\mathbf{p}\cdot\hat{\mathbf{x}}^i > \mathbf{p}\cdot\mathbf{e}^i .
$$

Reason: if $\hat{\mathbf{x}}^i$ cost no more than $\mathbf{p}\cdot\mathbf{e}^i$ it would be in $i$'s budget set; since $i$ likes it strictly more than $\mathbf{x}^i$, the bundle $\mathbf{x}^i$ would not be the best in the budget set, contradicting condition (a). So a bundle that makes $i$ happier than his equilibrium bundle must be unaffordable to him. That is why he did not choose it.

*Line two.* Add the strict inequalities of line one over all agents. A sum of strict inequalities is strict, and the dot product distributes over sums, so

$$
\mathbf{p}\cdot\Big(\sum_{i \in I}\hat{\mathbf{x}}^i\Big) > \mathbf{p}\cdot\Big(\sum_{i \in I}\mathbf{e}^i\Big) .
$$

But the new allocation only rearranges the goods that exist: $\sum_i \hat{\mathbf{x}}^i = \sum_i \mathbf{e}^i$. The two sides are the same number, and a number cannot be strictly bigger than itself. This contradiction proves the theorem. ∎

"Two lines," Geanakoplos says, "to prove what Adam Smith spent 400 pages arguing."

The proof can be read as an accounting identity. At the equilibrium prices the total value of everything in the economy is $\mathbf{p}\cdot\sum_i \mathbf{e}^i$, and every agent is spending his full share of it. For a rearrangement to make agent $i$ happier it must hand him goods worth *more* than his share. If every agent got more than his share, the shares would add up to more than the total. Someone must get less, and that person, having been offered something he could already afford, is no better off.

> **Worked example 3.4: the bookkeeping of a failed improvement**
>
> In the Cobb–Douglas economy at prices $(\tfrac52, 1)$ the total value of the endowment is $\tfrac52 \cdot 3 + 1 \cdot 3 = 10.5$, split as $A$'s wealth 6 and $B$'s wealth $\tfrac92$.
>
> Try the feasible allocation $\hat{\mathbf{x}}^A = (2, 1.6)$, $\hat{\mathbf{x}}^B = (1, 1.4)$. For $A$, $W^A = \tfrac34 \ln 2 + \tfrac14 \ln 1.6 \approx 0.6374$, above his equilibrium level $0.5422$. Line one predicts that the bundle is unaffordable: indeed it costs $\tfrac52 \cdot 2 + 1.6 = 6.6 > 6$. For $B$, $\hat{\mathbf{x}}^B$ costs $\tfrac52 \cdot 1 + 1.4 = 3.9$, and $3.9 + 6.6 = 10.5$, the total value, as it must be. Since $A$ takes $0.6$ more than his share, $B$ gets $0.6$ less than hers, and her utility $\tfrac23 \ln 1 + \tfrac13 \ln 1.4 \approx 0.1122$ is below her equilibrium level $0.2567$.

### What the proof uses, and what it does not

It is worth listing exactly which assumptions entered.

- Each agent's equilibrium bundle is the best one in his own budget set (rationality), and the budget set is defined by prices that he takes as given (perfect competition).
- All agents face the same prices, so that the values $\mathbf{p}\cdot\hat{\mathbf{x}}^i$ can be added up.
- Each agent's utility depends only on his own bundle, so that "better for $i$" is a statement about $\hat{\mathbf{x}}^i$ alone.
- The new allocation is feasible: it uses exactly the total endowment.

Notice what is *not* on the list: two goods, two agents, interior solutions, smooth or bowed indifference curves, differentiability, any measurement of utility. Diminishing marginal utility, which comes up when the class is asked for weak points, is needed elsewhere in the theory: for the marginal conditions of Chapter 2, for the tangency picture of Section 3.5, and for the existence of equilibrium. Geanakoplos grants that the theory relies on it, but says he is "almost prepared to believe" diminishing marginal utility on the whole, so it is not where he thinks the real problem lies. The two lines above, taken by themselves, only need the four items in the list.

Two variations are left to the exercises. If the alternative allocation is allowed to throw goods away ($\sum_i \hat{\mathbf{x}}^i \le \sum_i \mathbf{e}^i$ instead of equality), the same proof works as long as no price is negative. And if we ask for a strong Pareto improvement (no one worse off, someone strictly better off), we need one extra assumption, local nonsatiation: from any bundle, a small change can make the agent better off (Exercise 8).

### "However you got there"

A student in Lecture 4 objects that regulation typically changes prices (through a tax, a subsidy or a restriction on trade), and at different prices one gets a different allocation, so the theorem does not compare like with like. Geanakoplos says the objection "shortchanged" the proof. The theorem is about *allocations*, not about the process that produced them. However the government intervenes, the end result is some feasible allocation $(\hat{\mathbf{x}}^i)$, and the theorem says that allocation cannot be better for everyone than the free-market one. That is the force of the argument, and the reason it has been the intellectual basis of the case against regulation.

### Where the theorem fails

If the argument is correct, any doubt about its conclusion must be a doubt about an assumption. The class supplies two classical ones.

**Externalities.** Suppose $X$ is cigarettes and $A$'s smoking makes $B$ sick. Then $B$'s utility depends on $A$'s consumption as well as her own, which the model excludes. In the proof, "better for $B$" can then happen *without* $B$'s own bundle changing for the better, simply because $A$ smokes less. A cheap bundle can leave $B$ better off, line one fails for $B$, and the theorem with it. Exercise 9 builds an economy in which an equilibrium with a smoking externality is Pareto dominated. Taxes on pollution and cigarettes are the textbook remedy.

**Imperfect competition.** The proof assumed that everyone takes prices as given. A monopolist who sets prices and refuses to bargain is not on his budget line at given prices. Enforcing competition (antitrust) is the second classical role for regulation.

For fifty to a hundred years, Geanakoplos says, everyone accepted these two exceptions. Then came the argument that *finance is different*: trading stocks and bonds is trading pieces of paper, which pollutes nothing, so there are no externalities; once competition is ensured, financial markets must be efficient. Another student in the class proposed *credit markets* as a possible weak point, and the lecturer turned that suggestion into the agenda for much of the course: can the credit market be understood on these terms, and is it efficient? Before that question can even be posed, the model needs time, assets and credit. That is Fisher's contribution.

## 3.7 Fisher's two ingredients: time and assets

### Irving Fisher

The person who first turned general equilibrium into a model of finance was Irving Fisher, and Lecture 4 spends some time on him. He was a Yale undergraduate who graduated first in his class as a mathematics major. There were no economists at Yale to supervise a mathematical thesis in the late nineteenth century, so he went to the physicist Josiah Willard Gibbs, who agreed to advise it if it was mathematical enough. Fisher's dissertation reinvented the general equilibrium model of Chapter 2 and built a hydraulic machine (water and pumps, water seeking its own level) that computed equilibria; the lecture reports that the machine stayed at the Cowles Foundation until it was stolen in the 1970s.

Fisher stayed at Yale, became perhaps the most famous economist in the country, and was also an entrepreneur and a public figure. The lecture recounts that he lost his own fortune, his wife's and her parents' in the crash of 1929, after declaring that the stock market had reached "a permanently high plateau", and that Yale bought his house so that he could go on teaching. After the crash he helped found the Econometric Society, its journal *Econometrica*, and, with Alfred Cowles's money, the Cowles Foundation, which moved to Yale in 1955. Geanakoplos's verdict: despite his investment record, his theories are well worth studying.

### What is missing from the model?

Lecture 4 asks the class what must be added to general equilibrium to turn it into finance. The answers come thick and fast: time, risk, impatience, credit and interest rates, returns, money, institutions such as banks, collateral, wealth, capital, contracts and finally assets. Some of these are already in the model (wealth is the value of the endowment at current prices). Some the course will add later (risk, collateral). Money the course will deliberately *not* explain: inflation will matter, but there is no theory of where it comes from. The two ingredients Fisher put in first are **time** and **assets**.

### Time: dated goods

Fisher's first move is almost a change of notation. In the Cobb–Douglas economy the two goods $X$ and $Y$ were treated symmetrically, both interesting, neither special. So, Fisher suggests, let them be the *same physical good at two different dates*: $X$ is an apple today and $Y$ is an apple next year. Physically identical apples delivered at different times are different commodities, with different prices, exactly as apples and oranges are.

> **Definition 3.3 (dated goods)**
>
> In a two-period economy, $x_1$ denotes consumption of the good at date 1 (today) and $x_2$ consumption of the same good at date 2 (next year). An agent's utility $U^i(x_1, x_2)$ ranks consumption plans across time, and her endowment $\mathbf{e}^i = (e^i_1, e^i_2)$ lists what she receives at each date.

Nothing in Chapters 2 and 3 used the physical nature of the goods, so every result so far, including the First Welfare Theorem, applies unchanged to dated goods.

What then is the meaning of the relative price $p_x/p_y$ when $X$ is an apple today and $Y$ an apple next year? It is the number of next-year apples that one apple today exchanges for. Suppose $p_x$ is 20% more than $p_y$. Then by giving up one apple today you can obtain $1.2$ apples next year, which is exactly what happens when you put money in the bank: you give something up today and get the same thing back next period, but more of it. Fisher calls the excess the **real rate of interest** $r$:

$$
\frac{p_x}{p_y} = 1 + r .
$$

Lecture 4 also points out that in the Cobb–Douglas economy both $A$ and $B$ put more weight on $X$ than on $Y$ ($\tfrac34$ and $\tfrac23$). Reinterpreted with dated goods, that is not a mysterious preference for one fruit over another; it is **impatience**: both would rather have an apple now than an apple next year. With the equilibrium price ratio $\tfrac52$ found in Section 3.3, the real interest rate in that economy would be $r = \tfrac52 - 1 = 1.5$, or 150% per period. (Chapter 4 develops Fisher's impatience theory of interest.)

### Assets: bundles of future goods

The second ingredient is assets. Fisher's question: what is the essence of an asset? It is something you hold today *because* later it will deliver goods (or money, which the course leaves out, so all assets here are real). Stocks, bonds and mortgages are all things you buy that pay dividends later. To make that mathematical, define an asset by what it pays.

> **Definition 3.4 (asset, certainty case)**
>
> An asset $\alpha$ is described by its dividends: $D^\alpha_2$ units of the good at date 2 (more generally, a list of dividends at each date). Agent $i$ begins with $\bar\theta^i_\alpha$ shares of asset $\alpha$, called her initial holding, and the shares of each asset add up to one: $\sum_i \bar\theta^i_\alpha = 1$.

A tree that will yield one apple next year is an asset with $D^\alpha_2 = 1$. The firm behind a stock may be complicated (managers, production processes, plans for irrigation), but in Fisher's view all of that matters only through its effect on the dividends people expect. In a world without uncertainty, with everyone foreseeing the dividends correctly, an asset is *nothing more* than its dividends. The economy now consists of utilities, endowments of goods, asset dividends and initial asset holdings, and Fisher's ingenious claim is that this richer economy can be simplified back to the one we started with.

## 3.8 Financial equilibrium in Fisher's two-period economy

### The puzzle of interest

Lecture 5 opens with history. The ancients understood a good deal about supply and demand, yet as soon as they turned from apples and oranges to lending, they became confused. Aristotle called interest unnatural. Deuteronomy forbids lending at interest to a brother (though not to a foreigner); the medieval Church called usury a mortal sin; Luther denounced lenders who want back more than they lent; Islamic law still forbids interest, and Geanakoplos describes how his hedge fund had to write an elaborate contract, blessed by a religious scholar, to disguise interest payments for Middle Eastern investors. The common objection, in a sentence the lecture quotes from Middleton: "In trade both parties are expected to gain, whereas in lending at usury only the usurer could profit." The lender seems to get something for nothing.

Marx offered a different theory, which the lecture contrasts with Fisher's. In Marx's agricultural economy capitalists buy seed, workers plant and harvest, the wage is set by class struggle at a subsistence level, and the surplus of output over seed and wages is profit; the rate of interest equals the rate of profit, because a capitalist could either farm or put his money in the bank. Interest is then the outcome of a struggle between capital and labor. Fisher cut through all of this by writing down a model and solving it.

### Fisher's economy

Here is the example of Lecture 5, which Geanakoplos describes as similar to one Fisher gave. There are two agents and one physical good, apples, at two dates.

- Agent $A$: utility $U^A(x_1, x_2) = \ln x_1 + \tfrac12 \ln x_2$, endowment $\mathbf{e}^A = (1, 1)$.
- Agent $B$: utility $U^B(x_1, x_2) = \ln x_1 + \ln x_2$, endowment $\mathbf{e}^B = (1, 0)$.
- Stock $\alpha$, a tree paying $D^\alpha_2 = 1$ apple at date 2, initially owned entirely by $A$: $\bar\theta^A_\alpha = 1$, $\bar\theta^B_\alpha = 0$.
- Stock $\beta$, a tree paying $D^\beta_2 = 2$ apples at date 2, initially owned half and half: $\bar\theta^A_\beta = \bar\theta^B_\beta = \tfrac12$.

The factor $\tfrac12$ in front of $\ln x_2$ in $A$'s utility is a **discount factor**: $A$ gets less utility from an apple next year than from an apple today, so he is impatient. $B$ does not discount the future at all; she is patient. Fisher held that impatience is a law of human nature; Lecture 5 promises to return to that, and Chapter 4 does. Endowments can be thought of as labor: you have your energy and labor this year, and next year, if you are alive, you have new labor, a different good. Here $A$ will find an extra apple on his doorstep next year, and $B$ will not.

### The unknowns

The financial equilibrium must determine more variables than before.

- **Contemporaneous prices** $q_1$ and $q_2$: the price paid at date 1 for an apple at date 1, and the price paid at date 2 for an apple at date 2. These are what a newspaper would report; $q_2/q_1$ measures inflation.
- **Stock prices** $\pi_\alpha$ and $\pi_\beta$, paid at date 1.
- **Consumption** $x^i_1, x^i_2$ for $i = A, B$.
- **Final holdings** $\theta^i_\alpha, \theta^i_\beta$: the number of shares of each stock that agent $i$ holds after trading at date 1.

If $x^i_1 > e^i_1$, agent $i$ bought apples at date 1; if $\theta^i_\alpha < \bar\theta^i_\alpha$, she sold shares of $\alpha$.

### The budget constraints

At date 1 agent $i$ spends on apples and on shares, and pays for them with the value of her apples and her initial shares:

$$
q_1 x^i_1 + \pi_\alpha \theta^i_\alpha + \pi_\beta \theta^i_\beta = q_1 e^i_1 + \pi_\alpha \bar\theta^i_\alpha + \pi_\beta \bar\theta^i_\beta .
$$

At date 2 her income is the value of her endowment plus the value of the dividends on the shares she bought at date 1, and she spends it all on apples:

$$
q_2 x^i_2 = q_2 e^i_2 + q_2\big(\theta^i_\alpha D^\alpha_2 + \theta^i_\beta D^\beta_2\big) .
$$

(On the board Geanakoplos first left out the $q_2$ in front of the dividends, and a student pointed out that dividends are apples which must be valued at the price $q_2$. He was delighted: "very good, exactly.")

Why is there no stock market at date 2? A share bought at date 2 would entitle its owner to dividends from date 3 on, but the world ends after date 2, and nobody's utility cares about date 3. The date-2 dividend goes to whoever held the share at the end of date 1. So shares are worthless at date 2 and their date-2 price is zero. In longer models the income from a share is its dividend plus its resale value; here the resale value is known to be zero.

Agent $i$ chooses $(x^i_1, x^i_2, \theta^i_\alpha, \theta^i_\beta)$ to maximize $U^i(x^i_1, x^i_2)$ subject to *both* budget constraints. The budget set now has two equations instead of one. (Where a proof below needs it, read each equation as "spending is at most income"; with utility increasing in date-2 consumption and positive asset prices, an optimal plan never leaves income unspent, so the two readings give the same optimal plans.)

### Short selling

Nothing so far stops $\theta^i_\alpha$ from being negative, and Fisher allows it. Holding $\theta^i_\alpha < \bar\theta^i_\alpha$ means selling some of the shares you own. Holding $\theta^i_\alpha < 0$ means selling shares you do not have: **selling short**, also called naked selling, or, as Geanakoplos prefers to put it, *making a promise without collateral*. A negative $\theta^i_\alpha$ lowers the left side of the date-1 budget, so the short seller can buy more apples today; it makes the dividend term at date 2 negative, so she must hand over $|\theta^i_\alpha| D^\alpha_2$ apples from her own resources next year.

Something new has happened. Trading money for a football ticket exchanges value for value. A short seller receives something valuable today in exchange for a *promise* that is worth nothing until it is kept. Even buying a share means acquiring a piece of paper that is valuable only because the promise behind it will be honoured. Fisher's model assumes that every promise is kept: there is no default and no collateral. Geanakoplos flags this as a huge assumption, slipped in while keeping the same mathematics, that the course will return to.

### Market clearing

Equilibrium requires every market to clear. Apples at date 1, and each stock:

$$
x^A_1 + x^B_1 = e^A_1 + e^B_1, \qquad \theta^A_\alpha + \theta^B_\alpha = \bar\theta^A_\alpha + \bar\theta^B_\alpha, \qquad \theta^A_\beta + \theta^B_\beta = \bar\theta^A_\beta + \bar\theta^B_\beta .
$$

Apples at date 2 come from two sources, the agents' endowments and the trees:

$$
x^A_2 + x^B_2 = e^A_2 + e^B_2 + \big(\bar\theta^A_\alpha + \bar\theta^B_\alpha\big) D^\alpha_2 + \big(\bar\theta^A_\beta + \bar\theta^B_\beta\big) D^\beta_2 .
$$

In the example the right side is $1 + 0 + 1 \cdot 1 + 1 \cdot 2 = 4$ apples.

> **Definition 3.5 (financial equilibrium under certainty)**
>
> A financial equilibrium is a list of positive goods prices $(q_1, q_2)$, stock prices $(\pi_\alpha)_\alpha$, and choices $(x^i_1, x^i_2, (\theta^i_\alpha)_\alpha)$ for each agent such that each agent's choice maximizes her utility subject to her two budget constraints, and the market for apples at each date and the market for each stock clear.

### Two quantities we can name immediately

Before solving anything, the model already lets us define things that words alone keep confusing. **Inflation** is the rise in the contemporaneous price: the inflation factor is $q_2/q_1$, inflation if it exceeds 1 and deflation if it is less.

Suppose we added a third asset $\gamma$, a **nominal bond** that pays one dollar at date 2. Its price $\pi_\gamma$ (in dollars at date 1) defines the **nominal interest rate** $i$ by

$$
\pi_\gamma = \frac{1}{1 + i}, \qquad\text{equivalently}\qquad 1 + i = \frac{1}{\pi_\gamma} .
$$

If the bond costs 80 cents, you put in $0.80$ today and get back $1$, so $1 + i = 1/0.8 = 1.25$ and the nominal rate is 25%. The model therefore has both inflation and a nominal interest rate in it. Section 3.10 shows how they are related.

## 3.9 No arbitrage and present value prices

### The cheapest way to get an apple next year

Fisher's key idea in Lecture 5 is **arbitrage**. People care about trees only for the apples they will produce. Tree $\beta$ produces twice as many apples as tree $\alpha$, so in equilibrium

$$
\pi_\alpha = \pi_\beta \cdot \frac{D^\alpha_2}{D^\beta_2} = \tfrac12 \pi_\beta .
$$

Why must that hold? Suppose instead the trees cost the same, $\pi_\alpha = \pi_\beta$. Sell one share of $\alpha$ short and use the proceeds to buy one share of $\beta$. Today the two transactions cancel: you have spent nothing. Next year $\beta$ pays you 2 apples and you owe 1 apple on the short sale of $\alpha$, leaving 1 free apple. You would not stop at one share. You would sell two shares, three shares, a million shares of $\alpha$, and so would everyone else; nobody would want to hold $\alpha$ at that price, and the market for $\alpha$ could never clear. Prices must adjust until the free lunch disappears. Geanakoplos calls this, in its simplest form, "the most fundamental principle of finance": if two assets are the same up to scale, their prices must be the same up to scale.

> **Theorem 3.4 (no arbitrage)**
>
> In Fisher's economy, suppose every agent's utility is strictly increasing in $x_2$, short sales are unrestricted, and $D^\alpha_2 > 0$, $D^\beta_2 > 0$. Then in any financial equilibrium both stock prices are positive and $\pi_\alpha/D^\alpha_2 = \pi_\beta/D^\beta_2$.

**Proof.** Read each budget constraint, as in Chapter 2, as "spending at most income"; money left unspent is allowed, merely wasteful. Take any agent $i$ and her equilibrium plan. We show that if the conclusion failed, she could do strictly better, contradicting optimality.

First, positivity. If $\pi_\beta \le 0$, let her buy one extra share of $\beta$. Her date-1 spending changes by $\pi_\beta \le 0$, so it does not rise and the date-1 constraint still holds, while her date-2 consumption rises by $D^\beta_2 > 0$. Because utility is strictly increasing in $x_2$ she is better off, a contradiction. So $\pi_\beta > 0$; likewise $\pi_\alpha > 0$.

Now suppose $\pi_\alpha/D^\alpha_2 > \pi_\beta/D^\beta_2$. Consider the portfolio change "sell one share of $\alpha$, buy $k = \pi_\alpha/\pi_\beta$ shares of $\beta$". Its date-1 cost is $-\pi_\alpha + k\pi_\beta = 0$. Its date-2 payoff is

$$
-D^\alpha_2 + k D^\beta_2 = D^\beta_2\Big(\frac{\pi_\alpha}{\pi_\beta} - \frac{D^\alpha_2}{D^\beta_2}\Big) > 0,
$$

where the inequality is the assumption rearranged (multiply both sides of $\pi_\alpha/D^\alpha_2 > \pi_\beta/D^\beta_2$ by the positive number $D^\alpha_2/\pi_\beta$). Adding this change to her plan leaves her date-1 budget satisfied and raises $x^i_2$ by a positive amount, so she is strictly better off: a contradiction. The case $\pi_\alpha/D^\alpha_2 < \pi_\beta/D^\beta_2$ is symmetric (sell $\beta$, buy $\alpha$). ∎

The proof never used market clearing, only optimization. A single agent who is not at the no-arbitrage prices has no optimal plan at all, because she could always do better by scaling up the arbitrage. (Edge case: if short sales are forbidden, the same argument still works for any agent who already holds the overpriced asset and can sell some of it; it is the unlimited version that makes demand literally unbounded.)

### Present value prices

Theorem 3.4 says that every route from apples today to apples next year costs the same. Buying $1/D^\alpha_2$ shares of $\alpha$ costs $\pi_\alpha/D^\alpha_2$ dollars today and yields exactly one apple next year; buying $1/D^\beta_2$ shares of $\beta$ costs $\pi_\beta/D^\beta_2$ and yields the same apple. These are equal, and the common value deserves a name.

> **Definition 3.6 (present value prices)**
>
> The **present value price** $P_t$ of the good at date $t$ is the amount paid *today* for one unit of the good delivered at date $t$. Thus $P_1 = q_1$, and in Fisher's economy $P_2 = \pi_\alpha/D^\alpha_2 = \pi_\beta/D^\beta_2$.

Fisher's term "present value price" captures the point: these are prices you pay today, no matter when you get the stuff. Geanakoplos gives a quick illustration with hypothetical numbers: if we somehow discovered that $\pi_\beta = \tfrac14$, then since a quarter buys a claim to 2 apples, one future apple would cost $\tfrac18$; that would be $P_2$. "By piercing through the veil of the stock market," he says, you can always work out what you are effectively paying today to get an apple next period. And the answer would be the same through $\alpha$, through $\beta$, or through the nominal bond.

A student in Lecture 5 asks whether the price in period 2 is typically lower than in period 1. The answer separates the two kinds of price. The contemporaneous price $q_2$ may well be *higher* than $q_1$ if there is inflation, but that is not what matters for decisions today. The present value price $P_2$ is what you give up today to get an apple next year, and in Fisher's example $P_2 < P_1$ because people put more weight on consumption now than on consumption later. (This is a feature of the example, not a law: if apples are far more plentiful today than next year, $P_2 > P_1$; see Exercise 15.)

### Stocks are endowments in disguise

Here is Fisher's reduction. Since owning a share of a tree is just owning a claim to future apples, we can add each agent's tree dividends to her endowment and forget the trees. In the example:

- $A$ has 1 apple today. Next year he has his own apple, plus the 1 apple of tree $\alpha$ (he owns all of it), plus half of the 2 apples of tree $\beta$. His **augmented endowment** is $\hat{\mathbf{e}}^A = (1, 1 + 1 + 1) = (1, 3)$.
- $B$ has 1 apple today. Next year she has no apple of her own, but owns half of tree $\beta$: $\hat{\mathbf{e}}^B = (1, 0 + 1) = (1, 1)$.

In general,

$$
\hat e^i_1 = e^i_1, \qquad \hat e^i_2 = e^i_2 + \sum_\alpha \bar\theta^i_\alpha D^\alpha_2 .
$$

The **augmented economy** $\hat{\mathcal{E}}$ has the same agents and utilities, two goods (apples at dates 1 and 2), endowments $\hat{\mathbf{e}}^i$, and no assets at all. It is an exchange economy of exactly the kind solved in Chapter 2.

> **Theorem 3.5 (Fisher's reduction of financial equilibrium to general equilibrium)**
>
> Assume utilities are strictly increasing in $x_2$, short sales are unrestricted, and every asset has a positive dividend $D^\alpha_2 > 0$. (Theorem 3.4 was stated for two assets, but its proof compares any two assets, so it applies to every pair. An asset with zero dividend would have price zero by the same argument and can simply be dropped.)
>
> (a) If $(q_1, q_2, \pi, x, \theta)$ is a financial equilibrium, let $P_1 = q_1$ and $P_2 = \pi_\alpha/D^\alpha_2$ (the same for every asset with $D^\alpha_2 > 0$, by Theorem 3.4). Then the prices $(P_1, P_2)$ and the consumption allocation $(x^i_1, x^i_2)_i$ form a general equilibrium of the augmented economy $\hat{\mathcal{E}}$.
>
> (b) Conversely, if $(P_1, P_2)$ with both prices positive and $(x^i_1, x^i_2)_i$ form a general equilibrium of $\hat{\mathcal{E}}$, then for any $q_2 > 0$, the prices $q_1 = P_1$ and $\pi_\alpha = P_2 D^\alpha_2$, the same consumptions, and suitable holdings $\theta$ form a financial equilibrium.

**Proof.** The heart of the matter is that the two budget constraints of the financial economy and the single budget constraint of the augmented economy allow exactly the same consumption plans.

*Step 1: two budgets collapse into one.* Take any plan $(x_1, x_2, \theta)$ that satisfies both budget constraints of agent $i$ at prices with $\pi_\alpha = P_2 D^\alpha_2$ for all $\alpha$. Divide the date-2 constraint by $q_2 > 0$:

$$
x_2 - e^i_2 = \sum_\alpha \theta_\alpha D^\alpha_2 .
$$

Multiply by $P_2$ and use $P_2 D^\alpha_2 = \pi_\alpha$:

$$
P_2(x_2 - e^i_2) = \sum_\alpha \pi_\alpha \theta_\alpha .
$$

So the money spent on shares at date 1 is exactly the present value of the extra apples they bring at date 2. Substitute this into the date-1 constraint, $q_1 x_1 + \sum_\alpha \pi_\alpha\theta_\alpha = q_1 e^i_1 + \sum_\alpha \pi_\alpha \bar\theta^i_\alpha$, and write $q_1 = P_1$ and $\pi_\alpha = P_2 D^\alpha_2$ on the right:

$$
P_1 x_1 + P_2(x_2 - e^i_2) = P_1 e^i_1 + P_2 \sum_\alpha \bar\theta^i_\alpha D^\alpha_2 ,
$$

which rearranges to

$$
P_1 x_1 + P_2 x_2 = P_1 e^i_1 + P_2\Big(e^i_2 + \sum_\alpha \bar\theta^i_\alpha D^\alpha_2\Big) = P_1 \hat e^i_1 + P_2 \hat e^i_2 .
$$

This is the budget constraint of agent $i$ in the augmented economy.

*Step 2: every plan in the one budget can be financed.* Conversely, let $(x_1, x_2) \ge 0$ satisfy $P_1 x_1 + P_2 x_2 = P_1 \hat e^i_1 + P_2 \hat e^i_2$. Pick an asset $\alpha_0$ with $D^{\alpha_0}_2 > 0$, keep every other holding at its initial level, and set

$$
\theta_{\alpha_0} = \bar\theta^i_{\alpha_0} + \frac{x_2 - \hat e^i_2}{D^{\alpha_0}_2} .
$$

(This may be negative: that is where unrestricted short sales are needed.) Then $\sum_\alpha \theta_\alpha D^\alpha_2 = \sum_\alpha \bar\theta^i_\alpha D^\alpha_2 + x_2 - \hat e^i_2 = x_2 - e^i_2$, so the date-2 constraint holds. And the cost of the portfolio change at date 1 is $\pi_{\alpha_0}(\theta_{\alpha_0} - \bar\theta^i_{\alpha_0}) = P_2(x_2 - \hat e^i_2)$, so the date-1 constraint reads $P_1 x_1 + P_2(x_2 - \hat e^i_2) = P_1 e^i_1$, which is the present value budget again. So the consumption plans available in the financial economy are exactly those in the augmented budget set.

*Step 3: optimization and market clearing match.* Steps 1 and 2 were written with equalities. This costs nothing: if either budget set is read with "$\le$" and a plan leaves wealth unspent, spending the surplus on more date-2 apples (in the financial economy, by buying more of an asset whose price is positive) strictly raises utility, so optimal plans exhaust their budgets in both problems. Since the available consumption plans are the same and utility depends only on consumption, a plan is optimal in one problem if and only if it is optimal in the other. The date-1 apple markets are identical. For date 2, financial market clearing and $\sum_i \bar\theta^i_\alpha = 1$ give $\sum_i x^i_2 = \sum_i e^i_2 + \sum_\alpha D^\alpha_2 = \sum_i \hat e^i_2$, which is market clearing in $\hat{\mathcal{E}}$. This proves (a).

For (b), the only thing left is to find holdings that clear the stock markets. Number the agents $1, \ldots, n$. For agents $1$ to $n - 1$ use the holdings of Step 2. Give agent $n$ whatever is left: $\theta^n_\alpha = 1 - \sum_{i < n} \theta^i_\alpha$, so each stock market clears by construction. Agent $n$'s date-2 constraint holds because $\sum_\alpha \theta^n_\alpha D^\alpha_2 = \sum_\alpha D^\alpha_2 - \sum_{i<n} (x^i_2 - e^i_2)$, and date-2 market clearing in $\hat{\mathcal{E}}$ says this equals $x^n_2 - e^n_2$. Her date-1 constraint then follows from the date-1 constraints of the other agents and date-1 market clearing, by the same adding-up as in Walras's law. The price $q_2$ never entered any step after the division by $q_2$, so any $q_2 > 0$ works. ∎

The economic content is the sentence Geanakoplos keeps returning to: if people are rational they see through the veil of the stock market. Every financial asset is merely a method of getting apples tomorrow in exchange for apples today, and by no arbitrage all methods offer the same tradeoff, $P_1$ to $P_2$. So everyone might as well think of all trades as happening today: sell apples today at $P_1$, buy promises of apples next year at $P_2$. Fisher said that is not an obvious thought, and nobody had it before him.

<!-- visual:f3-4 -->

The figure draws $A$'s problem after the reduction. His original endowment $(1, 1)$ is moved up to the augmented endowment $(1, 3)$ by the dividends of the trees he owns. The present value budget line through $(1, 3)$ has slope $-P_1/P_2 = -3$, and his indifference curve touches it at his chosen plan $(\tfrac43, 2)$. Moving down and to the right along the line from $(1, 3)$ means *borrowing against the future*: selling claims to future apples in order to eat more today. $A$ moves from $(1, 3)$ to $(\tfrac43, 2)$: he gives up one future apple for an extra third of an apple today, exactly the rate $1 + r = 3$.

### Solving Fisher's economy

> **Worked example 3.5: Fisher's economy from start to finish**
>
> *Step 1: rewrite the utilities in Cobb–Douglas form.* $A$'s utility $\ln x_1 + \tfrac12 \ln x_2$ has weights summing to $\tfrac32$; multiplying by $\tfrac23$ gives $\tfrac23 \ln x_1 + \tfrac13 \ln x_2$, which describes the same preferences. By Proposition 2.4, $A$ spends $\tfrac23$ of his wealth on apples today. $B$'s utility $\ln x_1 + \ln x_2$, multiplied by $\tfrac12$, gives weights $\tfrac12$ and $\tfrac12$: she spends half her wealth on each date.
>
> *Step 2: clear the date-1 market in the augmented economy.* Normalize $P_1 = 1$. Wealth is $1 + 3P_2$ for $A$ and $1 + P_2$ for $B$. Demand for apples today must equal the 2 apples available:
>
> $\tfrac23(1 + 3P_2) + \tfrac12(1 + P_2) = 2 \iff \tfrac23 + \tfrac12 + \big(2 + \tfrac12\big)P_2 = 2 \iff \tfrac52 P_2 = \tfrac56 \iff P_2 = \tfrac13 .$
>
> (In class Geanakoplos first used the share $\tfrac13$ for $A$ instead of $\tfrac23$; a student caught it.)
>
> *Step 3: consumption.* $A$'s wealth is $1 + 3 \cdot \tfrac13 = 2$, so $x^A_1 = \tfrac23 \cdot 2 = \tfrac43$ and $x^A_2 = \tfrac13 \cdot 2 / \tfrac13 = 2$. $B$'s wealth is $1 + \tfrac13 = \tfrac43$, so $x^B_1 = \tfrac12 \cdot \tfrac43 = \tfrac23$ and $x^B_2 = \tfrac12 \cdot \tfrac43 / \tfrac13 = 2$. Check: $\tfrac43 + \tfrac23 = 2$ apples today and $2 + 2 = 4$ apples next year, matching the supplies.
>
> *Step 4: the real interest rate and stock prices.* $1 + r = P_1/P_2 = 3$, so $r = 200\%$: giving up an apple today buys 3 apples next year. With $q_1 = P_1 = 1$, $\pi_\alpha = P_2 D^\alpha_2 = \tfrac13$ and $\pi_\beta = P_2 D^\beta_2 = \tfrac23$. As no arbitrage requires, $\pi_\alpha = \tfrac12 \pi_\beta$.
>
> *Step 5: holdings.* $A$ needs date-2 dividends of $x^A_2 - e^A_2 = 1$ apple and $B$ needs $x^B_2 - e^B_2 = 2$. One solution: $A$ keeps tree $\alpha$ and sells his half of $\beta$ to $B$, so $\theta^A = (1, 0)$ and $\theta^B = (0, 1)$. Check $A$'s date-1 budget: he spends $\tfrac43 + \tfrac13 \cdot 1 + \tfrac23 \cdot 0 = \tfrac53$ and his initial wealth is $1 + \tfrac13 \cdot 1 + \tfrac23 \cdot \tfrac12 = \tfrac53$. Check $B$'s: she spends $\tfrac23 + \tfrac23 = \tfrac43$ against $1 + \tfrac23 \cdot \tfrac12 = \tfrac43$. In words: impatient $A$ sells half a tree for $\tfrac13$ and eats an extra third of an apple today; patient $B$ gives up a third of an apple today to own the whole $\beta$ tree and eat 2 apples next year.

The holdings in Step 5 are not the only ones. Any $\theta^A = (1 - 2t, t)$, $\theta^B = (2t, 1 - t)$ works, for every number $t$: $A$ gets $(1 - 2t) + 2t = 1$ apple of dividends and $B$ gets $2t + 2(1 - t) = 2$. With $t = 1$, for instance, $A$ holds the whole $\beta$ tree and is short one share of $\alpha$, while $B$ holds two shares of $\alpha$. Geanakoplos explains why the theory cannot pin this down: holding two $\alpha$ trees gives exactly the same as holding one $\beta$ tree, so nothing in anyone's preferences distinguishes the portfolios.

## 3.10 The real rate of interest

### Definition

Fisher's crucial variable is the ratio of present value prices.

> **Definition 3.7 (real rate of interest)**
>
> The **real rate of interest** $r$ between dates 1 and 2 is defined by $1 + r = P_1/P_2$. Thus $1 + r$ is the number of apples next year that can be obtained, through any asset, by giving up one apple today.

In Fisher's economy $1 + r = 1/\tfrac13 = 3$, so $r = 200\%$: if you put an apple "in the bank", buying stocks with it, you get 200% more apples out at the end. Fisher called it the apple rate of interest, a rate measured in goods rather than money. It is a *relative price*, the price of apples today in terms of apples next year, and it was the variable Fisher said economists should always watch.

### Fisher's asset pricing formula

Once you know $r$ you know the price of every asset.

> **Corollary 3.6 (the price of an asset is its discounted dividend)**
>
> In a financial equilibrium of Fisher's economy, for every asset $\alpha$,
>
> $\dfrac{\pi_\alpha}{q_1} = \dfrac{D^\alpha_2}{1 + r} .$

**Proof.** By Theorem 3.4 and Definition 3.6, $\pi_\alpha = P_2 D^\alpha_2$. By Definition 3.7 and $P_1 = q_1$, $P_2 = P_1/(1 + r) = q_1/(1 + r)$. Substitute and divide by $q_1$. ∎

The left side, $\pi_\alpha/q_1$, is the **real price** of the stock: its price measured in apples today rather than in dollars. The right side is next year's dividend **discounted** by one plus the real interest rate. In Fisher's economy $\pi_\alpha/q_1 = 1/3$ and $\pi_\beta/q_1 = 2/3$, exactly as computed in Worked example 3.5. Geanakoplos reports that Fisher called this formula the Fundamental Theorem of Asset Pricing. (Beyond the course: in modern finance that name usually refers to a related result, that the absence of arbitrage is equivalent to the existence of positive prices for the goods in every date and state, which is the general form of Theorem 3.4 and Definition 3.6. Later chapters of the course meet versions of it.)

### Nominal interest and inflation

Return to the nominal bond $\gamma$ that pays one dollar at date 2. One dollar at date 2 buys $1/q_2$ apples at date 2, and each of those apples is worth $P_2$ today. By no arbitrage (the bond is just one more route from today to next year), its price must be

$$
\pi_\gamma = \frac{P_2}{q_2} .
$$

So the nominal interest rate satisfies

$$
1 + i = \frac{1}{\pi_\gamma} = \frac{q_2}{P_2} = \frac{q_2}{q_1}\cdot\frac{q_1}{P_2} = \frac{q_2}{q_1}\cdot\frac{P_1}{P_2} .
$$

Writing the inflation factor as $1 + \varphi = q_2/q_1$ (so $\varphi$ is the inflation rate), this is

$$
1 + i = (1 + r)(1 + \varphi), \qquad\text{equivalently}\qquad 1 + r = \frac{1 + i}{1 + \varphi} .
$$

The nominal interest rate compensates the lender for two things: the real rate, and the fall in the purchasing power of the dollars repaid. (Lecture 6 names this the Fisher equation; for small rates it is often approximated by $i \approx r + \varphi$.)

> **Worked example 3.6: inflation changes the nominal rate, not the real one**
>
> In Fisher's economy take $q_1 = 1$ and suppose apples next year sell for $q_2 = 1.1$, a 10% inflation. The bond price is $\pi_\gamma = P_2/q_2 = \tfrac13/1.1 = \tfrac{10}{33} \approx 0.3030$, so $1 + i = 3.3$ and the nominal rate is $i = 230\%$. Check: $(1 + i)/(1 + \varphi) = 3.3/1.1 = 3 = 1 + r$.
>
> Now double next year's price to $q_2 = 2.2$. Every term of the date-2 budget constraint, $q_2 x_2 = q_2 e_2 + q_2(\theta_\alpha D^\alpha_2 + \theta_\beta D^\beta_2)$, doubles, so nobody's choice changes: consumption, stock prices and $r = 200\%$ are exactly as before. But $\pi_\gamma = \tfrac13/2.2 = \tfrac{5}{33} \approx 0.1515$, so $1 + i = 6.6$ and $i = 560\%$.

That is why, as Lecture 5 concludes, Fisher's theory does not explain inflation: $q_2$ can be doubled or tripled without changing any real variable, just as Walras's normalization lets us fix one price in Chapter 2. Explaining $q_2$ requires a theory of money, of how many dollars there are, which this course does not provide. Consequently the theory does not explain the nominal rate $i$ either, only its ratio to inflation, which is $1 + r$.

### What determines the real rate

In Fisher's economy $r$ came out of a market-clearing equation, so it depends on everything that enters that equation. For economies like Fisher's example, where every agent has logarithmic utility, we can write the answer down.

> **Proposition 3.7 (the real rate in a logarithmic Fisher economy)**
>
> Suppose agent $i$ has utility $\ln x_1 + \delta_i \ln x_2$ with discount factor $\delta_i > 0$ and augmented endowment $\hat{\mathbf{e}}^i$, and let $a_i = 1/(1 + \delta_i)$ be the share of wealth she spends today. If $\sum_i (1 - a_i)\hat e^i_1 > 0$ and $\sum_i a_i \hat e^i_2 > 0$, the equilibrium with $P_1 = 1$ has
>
> $P_2 = \dfrac{\sum_i (1 - a_i)\,\hat e^i_1}{\sum_i a_i\,\hat e^i_2}, \qquad 1 + r = \dfrac{\sum_i a_i\,\hat e^i_2}{\sum_i (1 - a_i)\,\hat e^i_1} .$

**Proof.** Multiplying $\ln x_1 + \delta_i \ln x_2$ by $1/(1 + \delta_i)$ gives $a_i \ln x_1 + (1 - a_i)\ln x_2$, the same preferences. By Proposition 2.4, agent $i$'s demand for apples today is $a_i(\hat e^i_1 + P_2 \hat e^i_2)$ when $P_1 = 1$. Clearing the date-1 market,

$$
\sum_i a_i\big(\hat e^i_1 + P_2 \hat e^i_2\big) = \sum_i \hat e^i_1 \iff P_2 \sum_i a_i \hat e^i_2 = \sum_i (1 - a_i)\hat e^i_1 ,
$$

a linear equation with the unique solution stated. The date-2 market then clears by Walras's law (Theorem 2.3). This is Proposition 2.5 with $X$ read as apples today and $Y$ as apples next year. ∎

For Fisher's economy, $a_A = \tfrac23$ and $a_B = \tfrac12$, so $P_2 = \frac{\frac13 \cdot 1 + \frac12 \cdot 1}{\frac23 \cdot 3 + \frac12 \cdot 1} = \frac{5/6}{5/2} = \frac13$, as before.

The formula shows the two forces Fisher emphasized. The numerator of $1 + r$ is future wealth weighted by *impatience* $a_i$; the denominator is present wealth weighted by *patience* $1 - a_i$. If people become more patient (smaller $a_i$), they want to save, the present value of future apples rises and $r$ falls: making $A$ as patient as $B$ ($\delta_A = 1$) lowers $r$ from 200% to 100% (Exercise 14). If more apples arrive next year relative to this year, people want to borrow against that future abundance, and $r$ rises. Lecture 5 ends on exactly these points, and Chapter 4 develops them as Fisher's impatience theory of interest.

<!-- visual:i3-2 -->

The interactive lets you change both agents' discount factors, their endowments at both dates, the trees' dividends and the inflation factor. It recomputes the augmented endowments, the present value price $P_2$, the real rate, the two stock prices, everybody's consumption, and the nominal rate. Try three experiments. Raise $\delta_A$ from 0.5 to 1 and watch $r$ fall from 200% to 100%. Double tree $\beta$'s dividend and watch $r$ rise and $\pi_\alpha$ fall, even though tree $\alpha$ itself has not changed. Move the inflation slider and notice that only the nominal rate and the bond price respond.

### There is no just interest rate

We can now answer the philosophers. In Fisher's economy the patient agent $B$ lends: she gives up $\tfrac13$ of an apple today in exchange for $A$'s half of the $\beta$ tree, which pays her one more apple next year (a gross return of 3, the real rate of 200%), while the impatient $A$ borrows against his future. Is the lender getting something for nothing? No. Apples next year are simply cheaper than apples today, because both agents (and especially $A$) prefer the present. And it is not true that only the lender gains. Without trade $A$ would consume his augmented endowment $(1, 3)$, with utility $\ln 1 + \tfrac12 \ln 3 \approx 0.549$; in equilibrium he consumes $(\tfrac43, 2)$, with utility $\ln \tfrac43 + \tfrac12 \ln 2 \approx 0.634$. Without trade $B$ would consume $(1, 1)$, utility $0$; in equilibrium she consumes $(\tfrac23, 2)$, utility $\ln \tfrac43 \approx 0.288$. Both gain, as Theorem 3.2 guarantees for the augmented economy.

Fisher's conclusion, in Geanakoplos's words: there is no just interest rate, just as there is no just relative price of apples and oranges. The real rate depends on people's utilities (their patience) and on their endowments today versus tomorrow. That is the way, the lecture says, one should think about finance.

## 3.11 What Fisher's theory explains, what it does not, and what it assumes

### Explained and unexplained

The theory determines the present value prices $P_1$ and $P_2$, the real interest rate $r$, the real prices of all stocks, and everyone's consumption at both dates. It does *not* determine

- who holds which stock: portfolios are indeterminate whenever two assets are the same up to scale, as at the end of Section 3.9;
- the contemporaneous price $q_2$, and hence inflation: it cancels from the date-2 budget;
- the nominal interest rate $i$, which depends on inflation.

### Efficiency carries over

Because a financial equilibrium is a general equilibrium in disguise, the First Welfare Theorem applies to it.

> **Corollary 3.8 (Fisher equilibria are Pareto efficient)**
>
> Under the hypotheses of Theorem 3.5, the consumption allocation of any financial equilibrium is Pareto efficient: no reallocation of the apples available at each date (the endowments at date 1; the endowments plus all dividends at date 2) can make every agent better off.

**Proof.** By Theorem 3.5(a) the consumption allocation, with prices $(P_1, P_2)$, is a general equilibrium of the augmented economy $\hat{\mathcal{E}}$, whose total endowment is exactly the apples available at each date. Theorem 3.3 applied to $\hat{\mathcal{E}}$ says no feasible allocation of those apples Pareto dominates it. ∎

So the first lesson of general equilibrium, which Lecture 5 recalls at its start (laissez-faire leads to Pareto efficient allocations, provided there are no externalities and no monopoly), seems to extend to this financial market, credit included. Geanakoplos notes that this lesson was taken to mean that government should not interfere in financial markets, and says that it is something the course will examine.

### The assumptions behind the reduction

The reduction of Theorem 3.5 needed several assumptions, and each is a door the rest of the course opens.

- **Certainty and perfect foresight.** Everyone knows next year's dividends. With uncertainty, a stock is a bundle of goods in different *states* of the world, and whether the assets available are enough to reach every bundle becomes a real question.
- **Every promise is kept.** Short sellers always deliver; there is no default, so no collateral is needed.
- **Unrestricted short sales.** Step 2 of the proof may require negative holdings (Exercise 13 shows what changes without them).
- **Price taking**, as in the welfare theorem.
- **Two periods.** The world ends after date 2, so shares have no resale value. (Beyond the course, but in the spirit of later chapters: with dates $1, \ldots, T$ the same argument gives present value prices $P_1, \ldots, P_T$ and the price $\pi_\alpha = \sum_{t \ge 2} P_t D^\alpha_t$ of an asset bought at date 1; Exercise 16 works an example.)

Geanakoplos's warning from Lecture 4 applies here with full force. The welfare theorem is true for the model; the question is whether the model is broad enough. The course will broaden it step by step, adding uncertainty, incomplete markets and collateral, and the conclusion that unregulated financial markets are efficient will not survive every broadening.

## 3.12 Exercises

1. **(Concept)** In the Cobb–Douglas economy of Section 3.3, compare the equilibrium allocation $Q$ ($A$ gets $(\tfrac95, \tfrac32)$) with the allocation $M$ in which $A$ gets $(\tfrac{27}{17}, \tfrac97)$ and $B$ the rest. (a) Show that $M$ has a larger sum $W^A + W^B$ than $Q$. (b) Show that with $\tilde W^B = \tfrac12 W^B$, the ranking by the sum reverses. (c) Does either allocation Pareto dominate the other, under either representation? Explain why your answer to (c) could not depend on the representation.
2. **(Computation)** $A$ has $W^A = \tfrac12 \ln x + \tfrac12 \ln y$ and $e^A = (3, 1)$; $B$ has $W^B = \tfrac14 \ln x + \tfrac34 \ln y$ and $e^B = (1, 3)$. Find the equilibrium price ratio and allocation. Compute each agent's marginal utilities of $X$ and $Y$ and marginal rate of substitution at the equilibrium. In which direction would moving a little $X$ between the agents raise the sum of utilities, and at what rate?
3. **(Computation)** For the economy of Exercise 2, compute each agent's utility at the endowment and at the equilibrium, and confirm Theorem 3.2. Check that each endowment costs exactly the agent's wealth.
4. **(Computation)** Draw (or describe precisely) the Edgeworth box of Exercise 2: its dimensions, the endowment point, the budget line, the equations of the two indifference curves through the equilibrium, and the contract curve. Verify that the equilibrium lies on both the budget line and the contract curve.
5. **(Computation)** Three agents have quasi-linear utilities $W^A = 80x - \tfrac12 x^2 + y$, $W^B = 50x - \tfrac12 x^2 + y$, $W^C = 20x - \tfrac12 x^2 + y$, and endowments $e^A = (10, 2000)$, $e^B = (30, 2000)$, $e^C = (30, 2000)$, with $x \ge 0$. (a) Show that there is no equilibrium in which all three consume positive amounts of $X$. (b) Find the equilibrium. (c) Show that the proof of Theorem 3.1 still works, so the equilibrium maximizes the sum of utilities, and check numerically that moving one unit of $X$ from $B$ to $C$ lowers the sum.
6. **(Computation)** In the Cobb–Douglas economy of Section 3.3, consider the allocation in which $A$ gets $(1, \tfrac34)$ and $B$ gets $(2, \tfrac94)$. (a) Show that it lies on the contract curve and find the price ratio that supports it. (b) Explain, using Theorem 3.2, why it cannot be an equilibrium allocation from the endowment $E = (2, 1)$. (c) Find a transfer of $X$ from $A$ to $B$ (leaving $Y$ endowments unchanged) such that, from the new endowments, this allocation is the competitive equilibrium. Verify all market-clearing conditions.
7. **(Proof)** Suppose the alternative allocation in the First Welfare Theorem is allowed to waste goods: $\sum_i \hat{\mathbf{x}}^i \le \sum_i \mathbf{e}^i$ component by component. Prove that the theorem still holds if all equilibrium prices are non-negative. Give a two-good example showing why a negative price would break the argument.
8. **(Proof)** Say that $W^i$ is *locally nonsatiated* if for every bundle $\mathbf{x} \ge 0$ and every distance $\varepsilon > 0$ there is a bundle $\mathbf{x}' \ge 0$ within distance $\varepsilon$ of $\mathbf{x}$ with $W^i(\mathbf{x}') > W^i(\mathbf{x})$. (a) Prove that in an equilibrium with locally nonsatiated utilities, if $W^i(\hat{\mathbf{x}}) \ge W^i(\mathbf{x}^i)$ then $\mathbf{p}\cdot\hat{\mathbf{x}} \ge \mathbf{p}\cdot\mathbf{e}^i$. (b) Deduce the strong First Welfare Theorem: no feasible allocation makes every agent at least as well off as in equilibrium and some agent strictly better off.
9. **(Application)** Smoking. $W^A = \ln x^A + \ln y^A$ and $W^B = \ln x^B + \ln y^B - x^A$, where $X$ is cigarettes and $B$ suffers from $A$'s smoke. Endowments $e^A = (2, 1)$, $e^B = (1, 2)$. (a) Find the competitive equilibrium (each agent takes prices and the other's consumption as given). (b) Show that the allocation $\hat{\mathbf{x}}^A = (1, 2.3)$, $\hat{\mathbf{x}}^B = (2, 0.7)$ Pareto dominates it. (c) Identify exactly which step of the Arrow–Debreu proof fails.
10. **(Computation)** In Fisher's economy suppose the market quoted $\pi_\alpha = 0.5$ and $\pi_\beta = 0.8$ (with $D^\alpha_2 = 1$, $D^\beta_2 = 2$). (a) Which tree is the cheaper source of future apples? (b) Construct a portfolio with zero cost today and a positive payoff next year, and compute its payoff per share of $\alpha$ sold. (c) Give two different price pairs, each changing only one of the quoted prices, that would eliminate the arbitrage.
11. **(Computation)** A Fisher economy: $U^A = \ln x_1 + \ln x_2$, $\mathbf{e}^A = (2, 0)$, and $A$ owns all of tree $\alpha$ with $D^\alpha_2 = 2$; $U^B = \ln x_1 + \tfrac12 \ln x_2$, $\mathbf{e}^B = (1, 1)$, and $B$ owns all of tree $\beta$ with $D^\beta_2 = 1$. Find the augmented endowments, $P_2$, the real interest rate, both stock prices (with $q_1 = 1$), each agent's consumption, and one set of equilibrium holdings. Who borrows and who lends? Check both date-1 budgets.
12. **(Computation)** In the economy of Exercise 11, take $q_1 = 1$. (a) If $q_2 = 1.05$, find the price of a bond paying one dollar at date 2 and the nominal interest rate. (b) Repeat for $q_2 = 2.1$. (c) Which equilibrium quantities changed between (a) and (b)?
13. **(Proof)** Suppose short sales are forbidden: every holding must satisfy $\theta^i_\alpha \ge 0$. (a) In Fisher's economy, with $P_2 = \pi_\alpha/D^\alpha_2$ for all $\alpha$ and all $D^\alpha_2 > 0$, show that a consumption plan can be financed if and only if it satisfies the present value budget and $x^i_2 \ge e^i_2$. (b) Use (a) to prove that the equilibrium of Worked example 3.5 remains an equilibrium when short sales are forbidden. (c) Explain in words what kind of agent the constraint $x^i_2 \ge e^i_2$ hurts.
14. **(Derivation)** Starting from Proposition 3.7, compute the equilibrium of Fisher's economy when $A$ becomes as patient as $B$ ($\delta_A = 1$, everything else unchanged): $P_2$, $r$, stock prices and consumption. Then show from the formula that, holding endowments fixed, $1 + r$ falls whenever any agent's discount factor rises.
15. **(Application)** Two identical agents each have $U = \ln x_1 + \ln x_2$ and augmented endowment $(3, 1)$. (a) Find $P_2$ and $r$. (b) Interpret the sign of $r$. (c) Beyond the course: suppose apples could be stored from date 1 to date 2 at no cost. Show that any equilibrium would then need $P_2 \le P_1$, that is $r \ge 0$.
16. **(Computation, beyond the course)** A three-date economy has many identical agents, each with $U = \ln x_1 + \tfrac12 \ln x_2 + \tfrac14 \ln x_3$, an endowment of one apple at each date, and an equal share in trees that together pay one apple per agent at date 2 and one at date 3. Assume, as is true with identical agents, that in equilibrium everyone consumes the per-capita endowment and that present value prices are proportional to marginal utilities. Find $P_2$ and $P_3$ (with $P_1 = 1$), the price of one agent's share of the trees, and the one-period real interest rates from date 1 to 2 and from date 2 to 3.

### Solutions

> **Solution 3.1**
>
> (a) At $Q$: $W^A = \tfrac34 \ln \tfrac95 + \tfrac14 \ln \tfrac32 \approx 0.5422$ and $W^B = \tfrac23 \ln \tfrac65 + \tfrac13 \ln \tfrac32 \approx 0.2567$, sum $\approx 0.7989$. At $M$, $B$ gets $(3 - \tfrac{27}{17}, 3 - \tfrac97) = (\tfrac{24}{17}, \tfrac{12}{7})$, and $W^A \approx 0.4098$, $W^B \approx 0.4096$, sum $\approx 0.8194 > 0.7989$.
>
> (b) With $\tilde W^B = \tfrac12 W^B$: at $Q$ the sum is $0.5422 + 0.1284 = 0.6705$; at $M$ it is $0.4098 + 0.2048 = 0.6146$. Now $Q$ has the larger sum.
>
> (c) Neither dominates the other: $A$ prefers $Q$ ($0.5422 > 0.4098$) and $B$ prefers $M$ ($0.4096 > 0.2567$). Pareto dominance compares each person's utility only with her own utility at another allocation, and a strictly increasing transformation such as halving preserves every such comparison; so the answer is the same for any representation. (The allocation $M$ is where the two marginal utilities of each good are equal, $\tfrac{3/4}{x} = \tfrac{2/3}{3 - x}$ and $\tfrac{1/4}{y} = \tfrac{1/3}{3 - y}$, which give $x = \tfrac{27}{17}$ and $y = \tfrac97$.)

> **Solution 3.2**
>
> By Proposition 2.5 with $p_y = 1$: $p = \dfrac{\tfrac12 \cdot 1 + \tfrac14 \cdot 3}{\tfrac12 \cdot 3 + \tfrac34 \cdot 1} = \dfrac{5/4}{9/4} = \tfrac59$.
>
> Wealths: $w^A = 3 \cdot \tfrac59 + 1 = \tfrac83$, $w^B = \tfrac59 + 3 = \tfrac{32}{9}$. Demands: $x^A = \tfrac12 \cdot \tfrac83 / \tfrac59 = \tfrac{12}{5}$, $y^A = \tfrac12 \cdot \tfrac83 = \tfrac43$; $x^B = \tfrac14 \cdot \tfrac{32}{9} / \tfrac59 = \tfrac85$, $y^B = \tfrac34 \cdot \tfrac{32}{9} = \tfrac83$. Check: $\tfrac{12}{5} + \tfrac85 = 4$ and $\tfrac43 + \tfrac83 = 4$.
>
> Marginal utilities: $A$: $\tfrac{1/2}{12/5} = \tfrac{5}{24}$ for $X$, $\tfrac{1/2}{4/3} = \tfrac38$ for $Y$. $B$: $\tfrac{1/4}{8/5} = \tfrac{5}{32}$ for $X$, $\tfrac{3/4}{8/3} = \tfrac{9}{32}$ for $Y$. MRS: $A$: $\tfrac{5/24}{3/8} = \tfrac59$; $B$: $\tfrac{5/32}{9/32} = \tfrac59$. Both equal $p$.
>
> Since $A$'s marginal utility of $X$ is higher, moving $\varepsilon$ of $X$ from $B$ to $A$ raises the sum at rate $\tfrac{5}{24} - \tfrac{5}{32} = \tfrac{5}{96}$ per unit, but makes $B$ worse off.

> **Solution 3.3**
>
> $W^A(e^A) = \tfrac12 \ln 3 \approx 0.5493$ and $W^A = \tfrac12 \ln \tfrac{12}{5} + \tfrac12 \ln \tfrac43 = \tfrac12 \ln \tfrac{16}{5} \approx 0.5816$ at equilibrium. $W^B(e^B) = \tfrac34 \ln 3 \approx 0.8240$ and $W^B = \tfrac14 \ln \tfrac85 + \tfrac34 \ln \tfrac83 \approx 0.1175 + 0.7356 = 0.8531$ at equilibrium. Both rise, as Theorem 3.2 predicts. Costs of endowments at $(\tfrac59, 1)$: $3 \cdot \tfrac59 + 1 = \tfrac83 = w^A$ and $\tfrac59 + 3 = \tfrac{32}{9} = w^B$, so each endowment was affordable and was rejected in favor of the equilibrium bundle.

> **Solution 3.4**
>
> The box is $4 \times 4$ (total endowment $(4, 4)$), $A$'s origin bottom left, $B$'s top right. $E = (3, 1)$. Budget line through $E$ with slope $-\tfrac59$: $y = 1 - \tfrac59(x - 3) = \tfrac83 - \tfrac59 x$. At $x = \tfrac{12}{5}$: $\tfrac83 - \tfrac43 = \tfrac43$, so the equilibrium is on it.
>
> Indifference curves through the equilibrium: $A$: $xy = \tfrac{12}{5}\cdot\tfrac43 = \tfrac{16}{5}$. $B$ (utility constant when $x_B y_B^3$ is constant): $(4 - x)(4 - y)^3 = \tfrac85 \cdot (\tfrac83)^3 = \tfrac{4096}{135} \approx 30.34$.
>
> Contract curve: $\mathrm{MRS}^A = y/x$, $\mathrm{MRS}^B = \frac{1/4}{3/4}\cdot\frac{y_B}{x_B} = \frac{4 - y}{3(4 - x)}$. Setting them equal: $3y(4 - x) = x(4 - y)$, so $12y - 3xy = 4x - xy$, $y(12 - 2x) = 4x$, and $y = \dfrac{2x}{6 - x}$. It runs from $(0, 0)$ to $(4, 4)$, and at $x = \tfrac{12}{5}$ gives $\tfrac{24/5}{18/5} = \tfrac43$: the equilibrium is on it.

> **Solution 3.5**
>
> (a) With $p_y = 1$ and $p = p_x$, an interior demand satisfies $a_i - x = p$, so $x^A = 80 - p$, $x^B = 50 - p$, $x^C = 20 - p$. If all three were positive, $150 - 3p = 70$, giving $p = \tfrac{80}{3} \approx 26.67$, but then $x^C = 20 - \tfrac{80}{3} < 0$: a contradiction.
>
> (b) If $p \ge 20$, agent $C$'s marginal utility of $X$, $20 - x$, is at most $20 \le p$ for all $x \ge 0$, so the derivative of her utility along the budget line, $20 - x - p$, is zero at most at $x = 0$ (when $p = 20$) and negative for every $x > 0$; her utility along the line is therefore maximized at the corner $x^C = 0$ and she buys no $X$. Clearing with $A$ and $B$ only: $130 - 2p = 70$, so $p = 30 \ge 20$, consistent. Allocation: $x^A = 50$, $x^B = 20$, $x^C = 0$; $y^A = 2000 + 30(10 - 50) = 800$, $y^B = 2000 + 30(30 - 20) = 2300$, $y^C = 2000 + 30 \cdot 30 = 2900$; the $y$'s add to 6000.
>
> (c) The proof needs $u_i(\hat x) \le u_i(x^i) + p(\hat x - x^i)$ for all $\hat x \ge 0$. For $A$ and $B$ it holds as before because $u_i'(x^i) = 30 = p$. For $C$, concavity gives $u_C(\hat x) \le u_C(0) + u_C'(0)\hat x = 20\hat x \le 30\hat x = u_C(0) + p(\hat x - 0)$, using $\hat x \ge 0$ and $u_C(0) = 0$. Summing as before proves the claim. Numerically, moving one unit from $B$ to $C$ changes the sum by $\big(u_C(1) - u_C(0)\big) + \big(u_B(19) - u_B(20)\big) = 19.5 + (769.5 - 800) = -11$.

> **Solution 3.6**
>
> (a) $\mathrm{MRS}^A = 3y/x = 3 \cdot \tfrac34 / 1 = \tfrac94$; $\mathrm{MRS}^B = 2 y_B/x_B = 2 \cdot \tfrac94 / 2 = \tfrac94$. They are equal, so the point is on the contract curve (check: $6x/(9 - x) = 6/8 = \tfrac34$). The supporting price ratio is $p_x/p_y = \tfrac94$.
>
> (b) $W^A(1, \tfrac34) = \tfrac34 \ln 1 + \tfrac14 \ln \tfrac34 \approx -0.0719$, below $W^A(2, 1) \approx 0.5199$. By Theorem 3.2 an equilibrium from $E$ never leaves an agent worse off than at his endowment, so this allocation cannot be one.
>
> (c) Move $s$ units of $X$ from $A$ to $B$. At $p = \tfrac94$, $A$'s wealth becomes $\tfrac94(2 - s) + 1$, and $A$ chooses $(1, \tfrac34)$ exactly when this wealth equals the cost of that bundle, $\tfrac94 + \tfrac34 = 3$ (Cobb–Douglas then gives $x = \tfrac34 \cdot 3 / \tfrac94 = 1$ and $y = \tfrac14 \cdot 3 = \tfrac34$). So $\tfrac94(2 - s) = 2$, $s = \tfrac{10}{9}$. New endowments: $e^A = (\tfrac89, 1)$, $e^B = (\tfrac{19}{9}, 2)$. $B$'s wealth: $\tfrac94 \cdot \tfrac{19}{9} + 2 = \tfrac{27}{4}$, so $x^B = \tfrac23 \cdot \tfrac{27}{4} / \tfrac94 = 2$ and $y^B = \tfrac13 \cdot \tfrac{27}{4} = \tfrac94$. Markets: $1 + 2 = 3$ and $\tfrac34 + \tfrac94 = 3$. Proposition 2.5 confirms the price: $\dfrac{\tfrac34 \cdot 1 + \tfrac23 \cdot 2}{\tfrac14 \cdot \tfrac89 + \tfrac13 \cdot \tfrac{19}{9}} = \dfrac{25/12}{25/27} = \tfrac94$.

> **Solution 3.7**
>
> Line one is unchanged: each agent's $\hat{\mathbf{x}}^i$ satisfies $\mathbf{p}\cdot\hat{\mathbf{x}}^i > \mathbf{p}\cdot\mathbf{e}^i$, and summing gives $\mathbf{p}\cdot\sum_i \hat{\mathbf{x}}^i > \mathbf{p}\cdot\sum_i \mathbf{e}^i$. Now let $\mathbf{z} = \sum_i \mathbf{e}^i - \sum_i \hat{\mathbf{x}}^i$, which has every component $z_g \ge 0$. Then $\mathbf{p}\cdot\sum_i \mathbf{e}^i - \mathbf{p}\cdot\sum_i \hat{\mathbf{x}}^i = \sum_g p_g z_g \ge 0$, because each term is a product of two non-negative numbers. So $\mathbf{p}\cdot\sum_i \hat{\mathbf{x}}^i \le \mathbf{p}\cdot\sum_i \mathbf{e}^i$, contradicting line two.
>
> If $p_y < 0$, an allocation that throws away a unit of $Y$ has $z_y = 1$ and $\sum_g p_g z_g = p_y < 0$: the discarded goods have negative value, so the wasteful allocation can be worth *more* than the endowment and the contradiction disappears. (Economically, a negative price means $Y$ is a "bad" that people pay to get rid of; throwing it away is then a genuine gain.)

> **Solution 3.8**
>
> (a) Suppose $W^i(\hat{\mathbf{x}}) \ge W^i(\mathbf{x}^i)$ but $\mathbf{p}\cdot\hat{\mathbf{x}} < \mathbf{p}\cdot\mathbf{e}^i$. The gap $g = \mathbf{p}\cdot\mathbf{e}^i - \mathbf{p}\cdot\hat{\mathbf{x}}$ is positive. The cost $\mathbf{p}\cdot\mathbf{x}$ changes continuously with $\mathbf{x}$: moving a distance at most $\varepsilon$ changes it by at most $\varepsilon\,\|\mathbf{p}\|$ (Cauchy–Schwarz). Choose $\varepsilon < g/\|\mathbf{p}\|$. Local nonsatiation gives $\mathbf{x}'$ within $\varepsilon$ of $\hat{\mathbf{x}}$ with $W^i(\mathbf{x}') > W^i(\hat{\mathbf{x}}) \ge W^i(\mathbf{x}^i)$, and $\mathbf{p}\cdot\mathbf{x}' < \mathbf{p}\cdot\hat{\mathbf{x}} + g = \mathbf{p}\cdot\mathbf{e}^i$. So $\mathbf{x}'$ is affordable and strictly better than $\mathbf{x}^i$, contradicting optimality.
>
> (b) Let $\hat{\mathbf{x}}$ be feasible with $W^i(\hat{\mathbf{x}}^i) \ge W^i(\mathbf{x}^i)$ for all $i$ and strict for some $j$. By (a), $\mathbf{p}\cdot\hat{\mathbf{x}}^i \ge \mathbf{p}\cdot\mathbf{e}^i$ for all $i$; by line one of Theorem 3.3, $\mathbf{p}\cdot\hat{\mathbf{x}}^j > \mathbf{p}\cdot\mathbf{e}^j$. Adding, $\mathbf{p}\cdot\sum_i\hat{\mathbf{x}}^i > \mathbf{p}\cdot\sum_i \mathbf{e}^i$, which contradicts feasibility exactly as before.

> **Solution 3.9**
>
> (a) $B$'s extra term $-x^A$ does not depend on anything she chooses, so her demands are those of $\ln x + \ln y$. Proposition 2.5 with $a_A = a_B = \tfrac12$: $p = \dfrac{\tfrac12 \cdot 1 + \tfrac12 \cdot 2}{\tfrac12 \cdot 2 + \tfrac12 \cdot 1} = 1$. Each wealth is 3, so each agent consumes $(1.5, 1.5)$. Utilities: $W^A = \ln 2.25 \approx 0.8109$ and $W^B = \ln 2.25 - 1.5 \approx -0.6891$.
>
> (b) Feasible: $1 + 2 = 3$ and $2.3 + 0.7 = 3$. $W^A = \ln 1 + \ln 2.3 \approx 0.8329 > 0.8109$. $W^B = \ln 2 + \ln 0.7 - 1 \approx 0.6931 - 0.3567 - 1 = -0.6635 > -0.6891$. Both are better off.
>
> (c) At $p = 1$, $A$'s new bundle costs $3.3 > 3$: line one holds for $A$. $B$'s new bundle costs $2.7 < 3$, yet $B$ is better off: line one fails for $B$. Her gain comes from $A$ smoking less, which is not part of her own bundle and is not for sale in any market, so her budget-constrained choice in equilibrium did not take it into account.

> **Solution 3.10**
>
> (a) A future apple costs $0.5/1 = 0.5$ through $\alpha$ and $0.8/2 = 0.4$ through $\beta$, so $\beta$ is cheaper.
>
> (b) Sell one share of $\alpha$ (receive 0.5) and buy $0.5/0.8 = 0.625$ shares of $\beta$ (pay 0.5): zero cost today. Next year receive $0.625 \cdot 2 = 1.25$ apples and deliver 1 apple: a profit of $0.25$ apple per share of $\alpha$ sold. In whole numbers: sell 8 shares of $\alpha$, buy 5 of $\beta$; today $4 - 4 = 0$, next year $10 - 8 = 2$ apples.
>
> (c) No arbitrage needs $\pi_\alpha = \tfrac12 \pi_\beta$. Keeping $\pi_\beta = 0.8$ requires $\pi_\alpha = 0.4$; keeping $\pi_\alpha = 0.5$ requires $\pi_\beta = 1.0$.

> **Solution 3.11**
>
> Augmented endowments: $\hat{\mathbf{e}}^A = (2, 0 + 2) = (2, 2)$ and $\hat{\mathbf{e}}^B = (1, 1 + 1) = (1, 2)$. Spending shares today: $a_A = \tfrac12$, $a_B = 1/(1 + \tfrac12) = \tfrac23$.
>
> Proposition 3.7: $P_2 = \dfrac{\tfrac12 \cdot 2 + \tfrac13 \cdot 1}{\tfrac12 \cdot 2 + \tfrac23 \cdot 2} = \dfrac{4/3}{7/3} = \tfrac47$, so $1 + r = \tfrac74$ and $r = 75\%$. Stock prices: $\pi_\alpha = \tfrac47 \cdot 2 = \tfrac87$ and $\pi_\beta = \tfrac47$.
>
> Consumption: $w^A = 2 + \tfrac47 \cdot 2 = \tfrac{22}{7}$, so $x^A_1 = \tfrac{11}{7}$ and $x^A_2 = \tfrac{11}{7} / \tfrac47 = \tfrac{11}{4}$. $w^B = 1 + \tfrac87 = \tfrac{15}{7}$, so $x^B_1 = \tfrac23 \cdot \tfrac{15}{7} = \tfrac{10}{7}$ and $x^B_2 = \tfrac13 \cdot \tfrac{15}{7} / \tfrac47 = \tfrac54$. Check: $\tfrac{11}{7} + \tfrac{10}{7} = 3$ and $\tfrac{11}{4} + \tfrac54 = 4 = 0 + 1 + 2 + 1$.
>
> Holdings: $A$ needs dividends $x^A_2 - e^A_2 = \tfrac{11}{4}$, $B$ needs $\tfrac54 - 1 = \tfrac14$. One solution: $\theta^A = (1, \tfrac34)$ and $\theta^B = (0, \tfrac14)$, since $2 \cdot 1 + \tfrac34 = \tfrac{11}{4}$ and $\tfrac14$. So $B$ sells $\tfrac34$ of tree $\beta$ to $A$ for $\tfrac34 \cdot \tfrac47 = \tfrac37$. Here $A$ is patient and lends (he gives up $\tfrac37$ of an apple today), and $B$ is impatient and borrows.
>
> Budgets at date 1: $A$ spends $\tfrac{11}{7} + \tfrac87 \cdot 1 + \tfrac47 \cdot \tfrac34 = \tfrac{22}{7}$ and has $2 + \tfrac87 = \tfrac{22}{7}$. $B$ spends $\tfrac{10}{7} + \tfrac47 \cdot \tfrac14 = \tfrac{11}{7}$ and has $1 + \tfrac47 = \tfrac{11}{7}$.

> **Solution 3.12**
>
> (a) $\pi_\gamma = P_2/q_2 = \tfrac47 / 1.05 \approx 0.5442$, so $1 + i = 1.05 \cdot \tfrac74 = 1.8375$ and $i = 83.75\%$. (b) With $q_2 = 2.1$: $\pi_\gamma = \tfrac47/2.1 \approx 0.2721$, $1 + i = 3.675$, $i = 267.5\%$. (c) Only $q_2$, the bond price and the nominal rate changed. Consumption, $P_2$, $r = 75\%$ and the stock prices are identical, because $q_2$ multiplies every term of the date-2 budget; in both cases $(1 + i)/(1 + \varphi) = \tfrac74$.

> **Solution 3.13**
>
> (a) If $\theta \ge 0$ and all $D^\alpha_2 > 0$, the date-2 constraint gives $x_2 - e^i_2 = \sum_\alpha \theta_\alpha D^\alpha_2 \ge 0$, and Step 1 of Theorem 3.5 (which did not use the sign of $\theta$) gives the present value budget. Conversely, let $(x_1, x_2)$ satisfy the present value budget and $x_2 \ge e^i_2$. Sell all initial shares and buy only asset $\alpha_0$: $\theta_{\alpha_0} = (x_2 - e^i_2)/D^{\alpha_0}_2 \ge 0$, all other $\theta_\alpha = 0$. The date-2 constraint holds by construction. The date-1 cost of this portfolio is $P_2(x_2 - e^i_2)$, and the date-1 constraint becomes $P_1 x_1 + P_2(x_2 - e^i_2) = P_1 e^i_1 + P_2\sum_\alpha \bar\theta^i_\alpha D^\alpha_2$, which is the present value budget.
>
> (b) Without short sales each agent's consumption set is the present value budget set intersected with $\{x_2 \ge e^i_2\}$, a subset of the set she faced before. In Worked example 3.5 her old optimum satisfies $x^A_2 = 2 \ge 1 = e^A_2$ and $x^B_2 = 2 \ge 0 = e^B_2$, so it lies in the smaller set; a plan that was best in the larger set is still best in the smaller one. The holdings $\theta^A = (1, 0)$, $\theta^B = (0, 1)$ are non-negative and clear the stock markets. So the same prices and allocation form an equilibrium.
>
> (c) The constraint says you cannot consume less next year than your own endowment next year: you cannot borrow against future *labor* or other future endowment, only against assets you already own. It hurts impatient agents whose wealth is mostly in the future, such as a young worker with high future earnings and nothing to sell today.

> **Solution 3.14**
>
> With $\delta_A = 1$, $a_A = \tfrac12$; still $a_B = \tfrac12$ and $\hat{\mathbf{e}}^A = (1, 3)$, $\hat{\mathbf{e}}^B = (1, 1)$. So $P_2 = \dfrac{\tfrac12 \cdot 1 + \tfrac12 \cdot 1}{\tfrac12 \cdot 3 + \tfrac12 \cdot 1} = \tfrac12$ and $1 + r = 2$, $r = 100\%$, down from 200%. Stock prices: $\pi_\alpha = \tfrac12$, $\pi_\beta = 1$. Consumption: $w^A = 1 + \tfrac32 = \tfrac52$, so $A$ consumes $(\tfrac54, \tfrac52)$; $w^B = \tfrac32$, so $B$ consumes $(\tfrac34, \tfrac32)$. Totals: $2$ and $4$.
>
> General claim: $a_i = 1/(1 + \delta_i)$ decreases when $\delta_i$ rises. In $1 + r = \sum_j a_j \hat e^j_2 \big/ \sum_j (1 - a_j)\hat e^j_1$, lowering $a_i$ lowers (weakly) the numerator and raises (weakly) the denominator, so $1 + r$ falls (strictly unless $\hat e^i_1 = \hat e^i_2 = 0$).

> **Solution 3.15**
>
> (a) With identical agents and identical endowments there is no trade, and Proposition 3.7 with $a = \tfrac12$ gives $P_2 = \dfrac{\tfrac12 \cdot 6}{\tfrac12 \cdot 2} = 3$, so $1 + r = \tfrac13$ and $r = -\tfrac23 \approx -66.7\%$. (Equivalently $P_2/P_1$ equals the marginal rate of substitution $\frac{1/x_2}{1/x_1} = \frac{1/1}{1/3} = 3$.)
>
> (b) Apples are plentiful today and scarce next year, and nobody can move apples into the future except by trading with others who are in the same position. A future apple is therefore *more* valuable than a present one, and "lending" an apple today returns only a third of an apple. Nothing in Fisher's model forces $r > 0$; the sign depends on preferences and endowments.
>
> (c) With costless storage, anyone can turn one apple today into one apple next year. If $P_2 > P_1$, sell a promise of one apple next year for $P_2$ (a short sale of any asset, scaled to one apple), and pay $P_1$ for an apple to store and deliver: profit $P_2 - P_1 > 0$ today with no obligation left, an arbitrage that could be scaled up without limit. So equilibrium needs $P_2 \le P_1$, that is $1 + r = P_1/P_2 \ge 1$.

> **Solution 3.16**
>
> Per agent, consumption is one apple at date 1 and $1 + 1 = 2$ at dates 2 and 3. Marginal utilities there: $1/1 = 1$, $\tfrac12 / 2 = \tfrac14$ and $\tfrac14 / 2 = \tfrac18$. With $P_1 = 1$, $P_2 = \tfrac14$ and $P_3 = \tfrac18$. One agent's share of the trees pays $(0, 1, 1)$, so its price is $1 \cdot P_2 + 1 \cdot P_3 = \tfrac38$ of an apple today. One-period real rates: $1 + r_{12} = P_1/P_2 = 4$, so $r_{12} = 300\%$, and $1 + r_{23} = P_2/P_3 = 2$, so $r_{23} = 100\%$. Check the price by discounting: $\tfrac{1}{4} + \tfrac{1}{4 \cdot 2} = \tfrac38$.

## 3.13 Summary

The chapter followed two arguments that Geanakoplos ties together. The first is about whether markets are good. The old answer, that equilibrium maximizes the sum of utilities, is true when utility is quasi-linear (Theorem 3.1), because then the market equalizes everyone's marginal utility of the good being traded. But it rests on adding utilities across people, which has no meaning: the same people described by rescaled utilities give the opposite verdict. The replacement, Pareto efficiency, uses only each person's own ranking. Equilibrium is Pareto efficient: Edgeworth showed it in a box, and Arrow and Debreu proved it in two lines that need nothing but optimization at common prices, utilities depending on one's own consumption, and feasibility. The theorem fails with externalities and monopoly, and the course will ask whether finance hides further failures.

The second argument is Fisher's. Goods at different dates are different commodities; an asset under certainty is a bundle of future goods. No arbitrage forces every route to the future to cost the same, which defines present value prices. Adding dividends to endowments turns a financial economy into a general equilibrium, which can be solved as in Chapter 2. The ratio $P_1/P_2$ is one plus the real interest rate, a relative price set by patience and endowments.

- Quasi-linear economies: equilibrium maximizes the sum of utilities; in general it does not, and the sum depends on arbitrary units.
- A feasible allocation is Pareto efficient if no feasible allocation makes everyone better off. Equilibrium is at least as good as the endowment for everyone (revealed preference).
- First Welfare Theorem: a bundle better than your equilibrium bundle costs more than your wealth; summing over agents contradicts feasibility.
- Efficiency is not fairness; redistribution of endowments followed by trade is the economist's answer to fairness.
- Fisher's financial economy: two budget constraints, short sales as promises, no default.
- No arbitrage: $\pi_\alpha/D^\alpha_2 = \pi_\beta/D^\beta_2 = P_2$, the present value price of a future apple.
- Augmented endowments $\hat e^i_2 = e^i_2 + \sum_\alpha \bar\theta^i_\alpha D^\alpha_2$ reduce financial equilibrium to general equilibrium.
- $1 + r = P_1/P_2$; real asset price $\pi_\alpha/q_1 = D^\alpha_2/(1 + r)$; $1 + i = (1 + r)(1 + \varphi)$.
- The theory explains $r$, real asset prices and consumption, but not portfolios, inflation or the nominal rate.

## Sources

Course materials (Yale ECON 251, Financial Theory, John Geanakoplos; Open Yale Courses, [course page](https://oyc.yale.edu/economics/econ-251)):

- Lecture 4, "Efficiency, Assets, and Time" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-4)): the sum-of-utilities argument in the quasi-linear example and its failure in the Cobb–Douglas example (including the marginal utilities $\tfrac{5}{12}$ and $\tfrac59$), the critique of measurable utility, the definitions of equilibrium and Pareto dominance, the statement of the welfare theorem, the Edgeworth box proof, the Arrow–Debreu two-line proof, the discussion of regulation, fairness, externalities and competition, the history of Irving Fisher and the Cowles Foundation, and the introduction of time and assets with $p_x/p_y = 1 + r$. Sections 3.1 to 3.7.
- Lecture 5, "Present Value Prices and the Real Rate of Interest" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-5)): the lessons of general equilibrium, the history of attitudes to usury and Marx's theory of interest, Fisher's two-period economy with two trees, the budget constraints (with the student's correction on $q_2$), short selling, inflation and the nominal bond, the arbitrage argument, present value prices, augmented endowments, the solution $P_2 = \tfrac13$, $r = 200\%$, $\pi_\alpha = \tfrac13$, $\pi_\beta = \tfrac23$, the indeterminacy of portfolios and of $q_2$, and the asset pricing formula. Sections 3.8 to 3.11.
- Chapter 2 of this book, for the quasi-linear and Cobb–Douglas examples of Lecture 3, Theorem 2.1, Walras's law and Propositions 2.4 and 2.5.
- The assigned readings for Lecture 4 (Ross, *Corporate Finance*, pp. 44–64; Sharpe, *Investments*, pp. 120–135; Taggart, *Quantitative Analysis for Investment Management*, pp. 40–58) were not used in writing this chapter.

Lecture 5 mentions a problem set on this material, but none is among the retained course materials; all worked examples and exercises are original, apart from the lecture examples credited in the text. Exercises 15(c) and 16 and the remarks marked "Beyond the course" go beyond the lectures.

Supplementary references (beyond the course):

- K. J. Arrow, "An Extension of the Basic Theorems of Classical Welfare Economics", *Proceedings of the Second Berkeley Symposium on Mathematical Statistics and Probability* (1951), and G. Debreu, "The Coefficient of Resource Utilization", *Econometrica* 19 (1951): the welfare theorems of Section 3.6.
- F. Y. Edgeworth, *Mathematical Psychics* (1881): the box diagram and the contract curve of Section 3.5.
- I. Fisher, *The Rate of Interest* (1907) and *The Theory of Interest* (1930): the impatience theory of interest and the relation between nominal and real rates of Section 3.10.
- A. Mas-Colell, M. D. Whinston and J. R. Green, *Microeconomic Theory* (Oxford University Press, 1995), Chapter 16: the local nonsatiation form of the First Welfare Theorem used in Exercise 8, and the Second Welfare Theorem mentioned in Section 3.4.
