## 18.1 Same pie, different slices

Almost everything in this course so far has been about the *size* of the pie. Consumer surplus plus producer surplus, deadweight-loss triangles, efficient quantities: all of it measures how much total value a market creates, and none of it says who gets it. Lecture 23 of 14.01SC (Jonathan Gruber's lectures) starts by pointing out that this cannot be the whole story, and the example it chooses is one you already know.

Take a market with inverse demand $P = 12 - Q$ and constant marginal cost $2$ per unit. A perfectly competitive market sells where price equals marginal cost, so $12 - Q = 2$ and $Q = 10$ at a price of $2$. Consumer surplus is the triangle under the demand curve and above the price:

$$
CS = \tfrac12 \cdot 10 \cdot (12 - 2) = 50, \qquad PS = (2 - 2)\cdot 10 = 0 .
$$

A *perfectly price-discriminating monopolist* charges each customer exactly what that customer is willing to pay. It keeps selling as long as the next customer's willingness to pay, $12 - Q$, covers the cost of $2$, so it also sells $Q = 10$. Its revenue is the whole area under the demand curve from $0$ to $10$, which is $\int_0^{10}(12 - Q)\,dQ = 120 - 50 = 70$. Its cost is $2 \cdot 10 = 20$, so $PS = 50$ and $CS = 0$.

> **Worked example 18.1: the same total, opposite splits**
>
> Competitive market: $CS = 50$, $PS = 0$, total $50$. Perfectly discriminating monopolist: $CS = 0$, $PS = 50$, total $50$.
>
> By the efficiency yardstick of the earlier chapters the two outcomes are equally good: no deadweight loss in either. Yet in one the consumers get everything and in the other the producer does. If you have any view about who *should* get the surplus, "total surplus" cannot express it.

So a society that cares about fairness needs a second yardstick, and the two yardsticks will usually disagree. The lecture's reasoning is simple. The efficient outcome is the starting point because it maximises total surplus. Any policy that moves resources from one group to another moves us away from that point, so it shrinks the pie by some amount. This is the **equity–efficiency trade-off**: the attempt to share more equally costs total size.

The question for this chapter is then: *is it worth it?* How much total size should a society give up to move a dollar from a richer person to a poorer one? The lecture answers with an image due to the economist Arthur Okun.

### Okun's leaky bucket

Suppose society agrees to redistribute from rich to poor. Picture the rich putting money into a bucket that is carried across to the poor. If a dollar goes in and a dollar comes out, nearly everyone would approve of moving it from a billionaire to a homeless person. But suppose the bucket leaks: a dollar goes in and only $0.80$ arrives. Then $0.50$. Then $0.10$. At some point the transfer stops being worth the waste. The lecture does not say where, and neither will we yet: where depends on how society values a dollar in different hands. That valuation is the job of the next section.

> **Key idea: the shape of the whole chapter**
>
> 1. How does society value a dollar given to a poor person against a dollar taken from a rich one? (social welfare functions, Sections 18.2 and 18.3)
> 2. How unequal are we, really? (Section 18.4)
> 3. Why does the bucket leak? (Section 18.5)
> 4. How do governments fill it and empty it, and how well? (Sections 18.6 and 18.7)

The analogy has an honest limit that you should keep in mind. A bucket leaks by a fixed amount per trip, but real redistribution leaks *because people change their behaviour*, and the size of the leak depends on how the money is collected and handed out. Section 18.7 will show a program, the Earned Income Tax Credit, in which the "bucket" leaks much less because of how it is designed.

## 18.2 Social welfare functions

### The problem: valuing people against each other

Every earlier chapter had a single decision maker with a utility function $U(\text{goods})$ and chose the best bundle. Redistribution forces a harder question: how to choose among *people*. Giving Ned a dollar and taking a dollar from Homer is a trade-off between two utilities, and the lecture stresses that it is the same principle as choosing between apples and oranges, only harder.

### Definition and notation

A **social welfare function** (SWF) turns everyone's utility into one number that measures how good a social outcome is. With $n$ people whose utilities are $u_1, u_2, \ldots, u_n$,

$$
W = W(u_1, u_2, \ldots, u_n) .
$$

Here $u_i$ is person $i$'s utility and $W$ is social welfare. Everything we say about it needs one assumption, the same one we made for ordinary utility functions: *more is better*, so $W$ rises when any $u_i$ rises with the others held fixed.

With two people, Ned and Homer, you can draw a picture. Put Homer's utility on the horizontal axis and Ned's on the vertical axis. A curve along which $W$ is constant is an **isowelfare curve**: society is indifferent between any two points on it. It behaves exactly like an indifference curve of a consumer. Curves further from the origin are better, and they never cross. The slope of an isowelfare curve tells you how many units of Ned's utility society will trade for one unit of Homer's. All that is left is to choose the formula for $W$. The lecture presents four philosophies.

### Utilitarian: add everyone up

Jeremy Bentham's **utilitarian** social welfare function is the plain sum:

$$
W = u_1 + u_2 + \cdots + u_n .
$$

Its isowelfare curves in utility space are straight lines of slope $-1$: a unit of utility is worth the same to society whoever holds it. The lecture's first surprise is that this innocent-looking rule is *radical* about incomes. To see why, let $c_i$ be person $i$'s income (or consumption) and let each person's utility be $u_i(c_i)$ with diminishing marginal utility. Suppose the total income $Y$ is fixed and we choose the split to maximise $W$:

$$
\max_{c_1, \ldots, c_n} \sum_{i=1}^{n} u_i(c_i) \quad \text{subject to} \quad \sum_{i=1}^{n} c_i = Y .
$$

Introduce a multiplier $\mu$ for the constraint (the Lagrange method: the constraint is a budget of income to be shared). The first-order condition for person $i$ is $u_i'(c_i) = \mu$. The multiplier is the same for everyone, so

$$
u_1'(c_1) = u_2'(c_2) = \cdots = u_n'(c_n) = \mu .
$$

The utilitarian planner keeps shifting income until the **marginal utility of income** is equal across people. Why would that be the optimum? If Homer's marginal utility were higher than Ned's, a dollar moved from Ned to Homer would raise Homer's utility by more than it lowers Ned's, so $W$ would rise. Stop only when no such move helps.

> **Theorem 18.1 (identical people, utilitarian planner)**
>
> If everyone has the same strictly increasing, strictly concave utility function $u$, a utilitarian planner dividing a fixed total $Y$ gives everyone the same income, $c_i = Y/n$.

**Proof.** The first-order condition says $u'(c_i) = \mu$ for every $i$. Strict concavity means $u'$ is strictly decreasing, hence one-to-one: if $u'(c_i) = u'(c_j)$ then $c_i = c_j$. All incomes are equal, and adding them up gives $nc = Y$, so $c = Y/n$.

That shows the *only possible* interior optimum is the equal split. To show it really is the maximum, use concavity directly. For a strictly concave $u$, the chord between two points of the graph lies below the graph, which in formulas says $\tfrac1n\sum_i u(c_i) \le u\!\left(\tfrac1n\sum_i c_i\right)$ (Jensen's inequality), with equality only when all the $c_i$ are equal. The right side is $u(Y/n)$ for every split of $Y$, so $\sum_i u(c_i) \le n\,u(Y/n)$, and the bound is reached only by the equal split. ∎

This is the lecture's point: the sum "weights everybody equally", and with identical people it still delivers perfect equality of income. The conclusion rests on two assumptions that fail in life. People do not have identical tastes, and the pie does not stay the same size when you cut it differently. Both come back below.

> **Worked example 18.2: splitting 100 between two identical people**
>
> Let $u(c) = \sqrt{c}$, so $u'(c) = 1/(2\sqrt{c})$, and let $Y = 100$. With $c_1 = c$ and $c_2 = 100 - c$ the welfare is $W(c) = \sqrt{c} + \sqrt{100 - c}$. The first-order condition $W'(c) = \frac{1}{2\sqrt{c}} - \frac{1}{2\sqrt{100 - c}} = 0$ gives $c = 100 - c$, so $c = 50$.
>
> Check with numbers. At the equal split, $W = 2\sqrt{50} = 14.142$. At an $80/20$ split, $W = \sqrt{80} + \sqrt{20} = 8.944 + 4.472 = 13.416$, which is lower. At a $90/10$ split, $W = 9.487 + 3.162 = 12.649$, lower still.

Now let tastes differ. Suppose Ned's utility is $u_N = \sqrt{c_N}$ but Homer enjoys income more, $u_H = 2\sqrt{c_H}$. The condition $u_N' = u_H'$ reads $\frac{1}{2\sqrt{c_N}} = \frac{2}{2\sqrt{c_H}}$, so $\sqrt{c_H} = 2\sqrt{c_N}$ and $c_H = 4c_N$. With $c_N + c_H = 100$ this gives $c_N = 20$ and $c_H = 80$. The utilitarian planner gives *more* to the person who gets more utility out of each dollar. Then $W = \sqrt{20} + 2\sqrt{80} = 22.361$. Equal incomes would give only $\sqrt{50} + 2\sqrt{50} = 21.213$.

This is a real objection to utilitarianism, and the lecture notes the underlying difficulty: we cannot observe people's marginal utilities, so "equalise marginal utility" is not something a government can do. In practice the argument is used the other way: with *no* information about who enjoys income more, treat people as alike. Then the rule says to push toward equality, and the poorer a person is, the larger their marginal utility. That is the intuition behind every later calculation.

### Rawlsian: only the worst off counts

The philosopher John Rawls proposed that a just society maximises the well-being of its worst-off member:

$$
W = \min(u_1, u_2, \ldots, u_n) .
$$

This is a "max-min" criterion. Its isowelfare curves for two people are **L-shaped**, with the corner on the 45-degree line $u_1 = u_2$. Raising the utility of the better-off person moves you nowhere (you slide along the flat part of the L), and raising the worse-off person's utility moves you to a higher L. So only the minimum matters.

The lecture makes the contrast with a stark example. Everybody earns \$40,000 except one person with \$1 million and one person with \$39,999. A new government takes all of the rich person's income above \$40,000 and gives the \$1 to the person at \$39,999. A utilitarian objects. With $u = \sqrt{c}$ the rich person's utility falls from $\sqrt{1{,}000{,}000} = 1000$ to $\sqrt{40{,}000} = 200$, a loss of $800$, while the poor person gains $\sqrt{40{,}000} - \sqrt{39{,}999} = 0.0025$. A Rawlsian approves: the worst-off person is better off, and what happens to anyone else does not count. The point of the example is that the Rawlsian rule is indifferent to the size of the loss to everyone else.

When utilities are different the max-min rule is also easy to compute. With the earlier tastes, $u_N = \sqrt{c_N}$ and $u_H = 2\sqrt{c_H}$, the Rawlsian planner *equalises utilities*: $\sqrt{c_N} = 2\sqrt{c_H}$, so $c_N = 4c_H$, which with $c_N + c_H = 100$ gives $c_N = 80$ and $c_H = 20$. This is the mirror image of the utilitarian answer: the person who enjoys income more gets *less*, because he needs less to reach the common utility level (here $\sqrt{80} = 8.944$ for both). Utilitarianism gives resources to the person who converts them into utility best; Rawls gives them to the person who converts them worst.

### Nozickian: opportunities, not outcomes

Robert Nozick, also at Harvard, rejected both. What matters, he argued, is equal *opportunity*, and whatever unequal incomes arise when people use their opportunities in voluntary exchange are nobody's concern. In the lecture's example everyone starts with equal income, then each student pays the lecturer \$100 for the pleasure of attending. Afterwards the lecturer is richer and the students are poorer. A utilitarian or a Rawlsian could want some money returned. Nozick asks how a voluntary transaction could lower social welfare.

The lecture also states what limits the argument: most income differences in practice do not come from visible choices or measurable effort but from things that look like luck. If the rich are rich because of luck, the case against redistribution is much weaker. The view is therefore compelling for differences that come from effort and choice, and weak for differences that come from luck. The lecture adds that it does not know how to write the Nozickian view as a formula, so this one has no isowelfare curves in our pictures.

### Commodity egalitarianism: a floor, not a ratio

The fourth view cares about absolute deprivation rather than relative position. Fix a minimum standard of living $\bar u$: enough food, shelter, health care, "defined however you want to do it". Below $\bar u$ a person counts for a great deal (the lecture says an "infinite weight"). Above $\bar u$ everyone counts the same, and how rich the rich get is not a concern. This is a mixture of Rawls and Nozick, and it changes the question from "how much more do they have than I do?" to "do they have enough?"

> **Key idea: four answers to one question**
>
> Utilitarian: add utilities, equalise marginal utility, so near-equal incomes if people are alike. Rawlsian: maximise the minimum, so lift the bottom whatever it costs the rest. Nozickian: equal opportunities, then leave outcomes alone. Commodity egalitarian: guarantee a floor, ignore relative differences above it. There is no experiment that settles which is right. The lecture says explicitly that it is not claiming any of these is correct.

The figure shows the first two in utility space, and the shape that a floor-based view takes.

<!-- visual:f18-1 -->

In the first panel the utilitarian curves are straight lines of slope $-1$. In the second the Rawlsian curves are Ls with corners on the 45-degree line. In the third the commodity-egalitarian view has curves that are almost L-shaped below the floor $\bar u$ and become straight lines above it. Notice that the two radical views, utilitarian and Rawlsian, are the two extremes of a continuous range, and that is worth exploring.

### Beyond the course: a dial between utilitarian and Rawlsian

The following family is not in the lecture; it is an author-created illustration. For $u_1, u_2 > 0$ and a number $\rho \le 1$ with $\rho \ne 0$, define

$$
W_\rho(u_1, u_2) = \left( u_1^{\rho} + u_2^{\rho} \right)^{1/\rho} .
$$

At $\rho = 1$ this is the utilitarian sum. As $\rho$ falls, it penalises inequality in utilities more and more. As $\rho \to -\infty$ it approaches $\min(u_1, u_2)$. To see this numerically take $(u_1, u_2) = (4, 9)$:

| $\rho$ | $W_\rho(4, 9)$ |
|---|---|
| 1 | 13.000 |
| 0.5 | 25.000 |
| −1 | 2.769 |
| −10 | 3.9999 |
| −50 | 4.000 |

(The value at $\rho = 0.5$ is $(2 + 3)^2 = 25$; at $\rho = -1$ it is $1/(1/4 + 1/9) = 36/13$.) The scale of $W_\rho$ is not comparable across values of $\rho$, but the *position of the best split* is. If person 1 has $u_1 = \sqrt{c_1}$, person 2 has $u_2 = \theta\sqrt{c_2}$ and $c_1 + c_2 = Y$, the first-order condition gives the optimal income ratio

$$
\frac{c_1}{c_2} = \theta^{\,2\rho/(\rho - 2)} .
$$

(Set the derivative of $c_1^{\rho/2} + \theta^{\rho} c_2^{\rho/2}$ along the budget line equal to zero: $c_1^{\rho/2 - 1} = \theta^{\rho} c_2^{\rho/2 - 1}$, and solve.) For $\theta = 2$: at $\rho = 1$ the exponent is $-2$, so $c_1/c_2 = 1/4$ (the utilitarian $20/80$ split); at $\rho \to -\infty$ the exponent tends to $2$, so $c_1/c_2 \to 4$ (the Rawlsian $80/20$ split); in the limit $\rho \to 0$ (where $W_\rho$ tends to the geometric mean $\sqrt{u_1u_2}$, which is why $\rho = 0$ itself was excluded from the definition) the exponent is $0$ and incomes are equal. Intermediate values interpolate. The interactive below lets you turn the dial.

<!-- visual:i18-1 -->

Use it to answer one question: for what value of $\rho$ does the planner stop favouring the person who enjoys income more, and start favouring the one who enjoys it less? (With $\theta = 2$ the answer is $\rho = 0$, where incomes are equal.)

## 18.3 Utility possibilities, leaks and the break-even rule

### The real problem

Now put the two halves together. A social welfare function tells us how society trades one person's utility against another's. The leaky bucket tells us how much of the utility actually *can* be traded. We need to combine them to decide whether a particular transfer is worth making.

### The utility possibility frontier

The **utility possibility frontier** (UPF) is the set of utility pairs the economy can achieve: the best the poor can get for each level of utility for the rich, given the resources and the technology of redistribution. It is a production possibility frontier whose axes are people's utilities rather than goods. The Pareto-efficient points lie on it: from any point on the frontier you cannot raise one person's utility without lowering another's. Moving from inside the frontier to a point on it can make everyone better off; moving *along* the frontier cannot.

The efficiency of the earlier chapters says only "get to the frontier". The social welfare function says *which point on the frontier*. The isowelfare curves are the indifference curves, the frontier is the constraint, and the best point is a tangency, exactly like a consumer's optimum.

### Building the frontier with a leak

Let a rich person have income $R$ and a poor person income $P$, both with utility $\sqrt{c}$. A government takes $T$ dollars from the rich person. Because the bucket leaks, only the fraction $k = 1 - \lambda$ of it arrives. Here $\lambda$ is the **leak rate**, the share of every dollar taken that never reaches the poor. After the transfer

$$
c_R = R - T, \qquad c_P = P + kT, \qquad (u_R, u_P) = \left( \sqrt{R - T},\ \sqrt{P + kT} \right) .
$$

As $T$ goes from $0$ to $R$ this traces a curve in utility space, the frontier for that $\lambda$.

*No leak.* If $\lambda = 0$, then $k = 1$ and $c_R + c_P = R + P$ always, so $u_R^2 + u_P^2 = R + P$. The frontier is a quarter circle of radius $\sqrt{R + P}$. A utilitarian isowelfare line has slope $-1$, and it touches the circle where the slope of the circle is $-1$, which is the point with $u_R = u_P$, the equal-income split.

*With a leak.* If $\lambda > 0$ the frontier lies strictly inside the circle except at its starting point $T = 0$, and it bends toward the origin. Since a utilitarian wants to move along the frontier until its slope is $-1$, a leakier bucket means stopping earlier.

<!-- visual:f18-2 -->

### The break-even rule

Start with a small transfer $dT$ at the current incomes. The rich person's utility falls by $u'(c_R)\,dT$ and the poor person's rises by $u'(c_P) \cdot k\,dT$. For a utilitarian, $dW = \left(k\,u'(c_P) - u'(c_R)\right) dT$, so redistribution helps at the margin exactly when

$$
k > \frac{u'(c_R)}{u'(c_P)} ,
$$

and at equality the first dollar is neutral. The right-hand side is the ratio of the rich person's marginal utility to the poor person's, which is less than $1$ when the rich person has more. So the **break-even rule** for a utilitarian planner is: *transfer if the fraction of a dollar that arrives exceeds the ratio of marginal utilities.* With $u = \sqrt{c}$, $u'(c) = 1/(2\sqrt{c})$ and the ratio is $\sqrt{c_P/c_R}$. The break-even leak rate is therefore

$$
\lambda^{\ast} = 1 - \sqrt{\frac{c_P}{c_R}} .
$$

For a rich person with $R = 80$ and a poor person with $P = 20$: $\lambda^{\ast} = 1 - \sqrt{1/4} = 0.5$. If the bucket loses less than half, a small transfer raises utilitarian welfare. Note what this says about the lecture's "$\$0.10$ out of a dollar" example: with these incomes the transfer should be refused, because $0.10 < 0.5$.

### How far to go: the optimal transfer

The rule is local: it says whether to *start*. How far to go? Set $dW/dT = 0$ for $u = \sqrt{c}$:

$$
-\frac{1}{2\sqrt{R - T}} + \frac{k}{2\sqrt{P + kT}} = 0 \;\Longrightarrow\; \sqrt{P + kT} = k\sqrt{R - T} .
$$

Squaring both sides (both are positive, so no solution is lost or invented): $P + kT = k^2(R - T)$. Collecting the terms in $T$,

$$
T^{\ast} = \frac{k^2 R - P}{k + k^2} \quad \text{if } k^2 R > P, \qquad T^{\ast} = 0 \text{ otherwise.}
$$

The condition $k^2 R > P$ is the same as $k > \sqrt{P/R}$, the break-even rule. At the optimum the utilities satisfy $u_P = k\,u_R$: the poor end up with utility *lower* than the rich by exactly the factor $k$, because the last dollars moved were worth only that fraction. Only with no leak do incomes equalise.

> **Worked example 18.3: Okun's bucket with real numbers**
>
> $R = 80$, $P = 20$, $\sqrt{\cdot}$ utility. Compare no transfer, the lecture's "$\$0.80$ arrives" bucket ($\lambda = 0.2$, $k = 0.8$) and a bucket that loses $40\%$ ($k = 0.6$).
>
> No transfer: $W = \sqrt{80} + \sqrt{20} = 13.416$.
>
> $\lambda = 0.2$: $T^{\ast} = (0.64 \cdot 80 - 20)/(0.8 + 0.64) = 31.2/1.44 = 21.667$. The rich keep $58.333$, the poor have $20 + 0.8 \cdot 21.667 = 37.333$. Utilities $7.638$ and $6.110$; the ratio $6.110/7.638 = 0.8 = k$, as predicted. $W = 13.748$, an improvement over $13.416$.
>
> $\lambda = 0.4$: $T^{\ast} = (0.36 \cdot 80 - 20)/(0.6 + 0.36) = 8.8/0.96 = 9.167$. The rich keep $70.833$, the poor have $20 + 0.6 \cdot 9.167 = 25.5$. $W = 13.466$, a small gain over $13.416$.
>
> $\lambda = 0.5$: $k^2 R = 20 = P$, so $T^{\ast} = 0$: the break-even point.
>
> A Rawlsian planner is different. They equalise utility, i.e. income: $R - T = P + kT$ gives $T = (R - P)/(1 + k) = 60/(2 - \lambda)$. For $\lambda = 0.2$ that is $33.33$, for $\lambda = 0.4$ it is $37.5$: *the leakier the bucket, the more the Rawlsian transfers*, since they must take more to deliver the same amount.

The second interactive lets you move the leak rate and the incomes and watch both planners react.

<!-- visual:i18-2 -->

Try this: slide $\lambda$ from $0$ up to $0.5$ with the defaults. The utilitarian transfer shrinks smoothly from $30$ to $0$, while the Rawlsian transfer *grows* from $30$ to $40$. They agree only when nothing leaks.

### A finite transfer is not a marginal one

The break-even rule is about the first dollar. Problem Set 9, Question 4 gives a sharp illustration. Three people have $400$, $100$ and $16$ units of food, all with utility $\sqrt{f}$. Social welfare, the sum of utilities, is $20 + 10 + 4 = 34$.

> **Worked example 18.4: Problem Set 9, Question 4**
>
> (b) Take $175$ from A, spoil $79$ of it, and give $96$ to B. A has $225$ and B has $196$. Utilities $15$, $14$, $4$; $W = 33$, which is *lower* than $34$.
>
> (c) Take $175$ from A again, spoil $91$, and give $84$ to C. A has $225$, B has $100$, C has $100$. Utilities $15$, $10$, $10$; $W = 35$, which is *higher*, even though the leak ($91/175 = 52\%$) is bigger than in (b) ($79/175 = 45\%$).
>
> The break-even rule explains both facts. Marginally, a transfer to B is worth it if $k > \sqrt{100/400} = 0.5$ and (b) has $k = 96/175 = 0.549$. Marginally, a transfer to C is worth it if $k > \sqrt{16/400} = 0.2$ and (c) has $k = 84/175 = 0.48$. So both are worth starting. But (b) gives so much to B that B ends up with $196$ against A's $225$. By then a dollar taken from A costs $1/(2\sqrt{225}) = 1/30$ of utility while the $0.549$ that reaches B adds only $0.549/(2\sqrt{196}) = 0.0196$, so the late dollars destroy more welfare than they create. Using the optimal-transfer formula, the best transfer to B at that leak is only $T^{\ast} \approx 24$ (giving $W \approx 34.03$), far below $175$. The poorest person, C, has a very high marginal utility, so a bigger leak is tolerable.

The lecture's conclusion, and the problem set's, is the same: *because marginal utility is diminishing, a dollar moved from the richest to the poorest is worth more, so a more wasteful transfer to a poorer person can beat a less wasteful transfer to a richer one.*

### Assumptions and limits

Three caveats belong with every use of the break-even rule. First, it uses a particular utility function ($\sqrt{c}$) and a particular social welfare function (the sum): a Rawlsian or a Nozickian would not use it. Second, it treats $\lambda$ as a constant; in reality the leak depends on the tax rate and rises as taxes rise (Section 18.5). Third, interpersonal utility comparisons are a modelling convention. Nobody observes $u_R$ and $u_P$; the calculations show what a *given* value judgment implies, not whether the judgment is right.

## 18.4 How unequal are we? Quintiles, Lorenz curves and poverty lines

### Measuring a distribution

Before asking how much redistribution is worth, look at what there is to redistribute. The standard summary is the **quintile table**: rank households by income, split them into five equal groups, and report each group's share of total income. If incomes were equal, each share would be $20\%$.

| Group | 1967 | 1980 | 2000 | 2007 |
|---|---|---|---|---|
| Lowest 20% | 4.0 | 4.3 | 3.6 | 3.4 |
| Second 20% | 10.8 | 10.3 | 8.9 | 9.7 |
| Third 20% | 17.3 | 16.9 | 14.8 | 14.8 |
| Fourth 20% | 24.2 | 24.9 | 23.0 | 22.4 |
| Highest 20% | 43.8 | 43.7 | 49.8 | 49.7 |

(Shares of aggregate US household income, in percent; the 1967, 1980 and 2000 columns sum to $100.1$ because of rounding.) Because the five groups have equal size, the ratio of two shares is the ratio of the groups' *average* incomes. In 1967 the top group's average income was $43.8/4.0 \approx 11$ times the bottom group's; in 2007 it was $49.7/3.4 \approx 14.6$ times. The lecture's reading of the table is that incomes got somewhat more equal from 1967 to 1980 and clearly more unequal since.

<!-- visual:f18-3 -->

### The Lorenz curve and the Gini coefficient

The textbook used with the course (Rittenberg and Tregarthen, Chapter 19) draws the same data as a **Lorenz curve**: plot the cumulative share of households on the horizontal axis against the cumulative share of income they receive on the vertical axis. If every household had the same income, the curve would be the $45^\circ$ line. If one household had everything, it would run along the bottom and then straight up the right-hand edge. Real curves lie between, and the more bowed they are, the more unequal the distribution.

The **Gini coefficient** turns the bow into a single number: the area between the $45^\circ$ line and the Lorenz curve, divided by the whole area under the line (which is $1/2$). It is $0$ for perfect equality and approaches $1$ for perfect inequality.

For quintile data you can compute it by treating the Lorenz curve as straight segments between the five points. If $s_1, \ldots, s_5$ are the shares as fractions, let $S_j = s_1 + \cdots + s_j$ with $S_0 = 0$. Each segment is a trapezoid of width $1/5$, so the area under the curve is $\frac15 \sum_{j=1}^{5} \frac{S_{j-1} + S_j}{2}$ and

$$
G = 1 - 2 \cdot \frac15 \sum_{j=1}^{5} \frac{S_{j-1} + S_j}{2} = 1 - \frac15 \sum_{j=1}^{5} \left( S_{j-1} + S_j \right) .
$$

> **Worked example 18.5: Gini from the quintile shares**
>
> Take the 2007 shares $(0.034, 0.097, 0.148, 0.224, 0.497)$. The cumulative shares are $S_0 = 0$, $S_1 = 0.034$, $S_2 = 0.131$, $S_3 = 0.279$, $S_4 = 0.503$, $S_5 = 1$. The pair sums $S_{j-1} + S_j$ are $0.034$, $0.165$, $0.410$, $0.782$, $1.503$, which add to $2.894$. Then $G = 1 - 2.894/5 = 1 - 0.5788 = 0.4212$.
>
> The same steps on the 1967 shares (first divided by their sum $100.1$ so that $S_5 = 1$) give $G = 0.372$. For equal shares $(0.2, \ldots, 0.2)$ you get exactly $0$.
>
> Sanity check: the textbook reports Census Bureau Gini coefficients of $0.397$ for 1968 and $0.470$ for 2006. Ours are lower in both years. The true Lorenz curve is convex, so it lies below each straight segment joining its points; the segments therefore enclose less area with the $45^\circ$ line than the true curve does, and a quintile-based Gini is a lower bound (it ignores inequality *within* each quintile). The direction of the change agrees: ours rises by $0.049$ between 1967 and 2007, the textbook's by $0.073$ between 1968 and 2006. The larger textbook rise is consistent with growing inequality inside the top quintile, which the five-segment version cannot see.

### International comparison

The lecture's table of OECD countries lets us compare the United States with other rich countries. The unweighted OECD average of quintile shares is $(7.7, 12.7, 16.8, 22.3, 40.5)$. The US row is $(3.4, 9.7, 14.8, 22.4, 49.7)$. On this table the United States has the smallest bottom-quintile share of all the countries listed (Mexico, the next lowest, has $4.3\%$) and a top-quintile share of $49.7\%$, behind only Mexico ($55.1\%$) and equal to Turkey. The OECD average Gini from the same arithmetic is $0.301$, against $0.421$ for the US. The lecture's summary: no society has ever had all five shares equal to $20\%$; the question is how unequal.

### Poverty: an absolute measure

Commodity egalitarianism does not care about shares at all, only about whether people are above a minimum. The United States has an official minimum, the **poverty line**. As the lecture tells it, a government analyst in the 1960s, Molly Orshansky, noted that a typical family spent about a third of its income on food, priced a minimally adequate diet, and multiplied by three. The line has been updated for inflation ever since. In 2009 it was \$10,830 for one person and rose by \$3,740 for each additional person (\$14,570 for two, \$22,050 for a family of four).

> **Worked example 18.6: what the line would be if the multiplier were updated**
>
> The one-person line, \$10,830, equals $3 \times$ the cost of the minimal diet, so the diet costs \$10,830/3 = \$3,610 a year. The lecture observes that food is now about a sixth of a typical consumption bundle rather than a third. If the same logic were applied with a multiplier of $6$, the line would be $6 \times 3{,}610 = \$21{,}660$, twice the official one.
>
> This is arithmetic from the lecture's argument, not an official figure; it only shows how sensitive the *level* of the line is to the multiplier. The lecturer also notes that for a family in a big city, a one-person income of \$10,830 is not credible.

What do the poverty rates show? The lecture's figure (poverty rates 1959 to the 2000s) shows a large fall in the 1960s and early 1970s, with the overall rate near $13\%$ in 1970 and roughly flat since. For people over 65 the rate kept falling, from about $35\%$ in 1959 to about $10\%$ (the lecture credits Social Security); for children it has bounced around, reaching about $20\%$. The lecturer states that about $40$ million people were below the line, and "more like 60 or 70 million" under a more realistic line.

The lecture's conclusion from these facts is cautious and worth quoting in spirit: under utilitarian or Rawlsian functions, and under a floor-based view, the existing distribution does not look welfare-maximising, so *some* redistribution is warranted. How much depends on the leak, which is next.

## 18.5 Where the leak comes from

### The real problem

Section 18.3 treated the leak rate $\lambda$ as a number given by the world. But the leak is made by people responding to the tax and to the transfer. To see the mechanism, put the tax and transfer into the budget constraint of someone who is deciding how hard to work.

### Gruber's simplest scheme

Take a society where everybody earns \$20 an hour and each person can work up to $2{,}000$ hours a year, so the full-income budget line is $c = 20(2000 - \ell)$ in consumption $c$ and leisure hours $\ell$. (Work hours are $H = 2000 - \ell$.) The government adds two rules:

- a **guarantee**: a transfer of $\max(0,\ 10{,}000 - y)$, where $y$ is earned income, so nobody ends up below \$10,000;
- a **tax** of $20\%$ on income above \$20,000.

Who pays? In the lecture, the tax on higher earners finances the transfer: the rich "put the money in the bucket". Here is what the rules do to the budget constraint:

- Above \$20,000 of income a worker keeps \$16 of each \$20 earned, so the budget line pivots to a flatter slope there. (We read the tax as applying only to the income *above* \$20,000, which keeps the line continuous. The lecture's figure marks a consumption level of \$32,000, which matches a tax on *all* income; either reading gives the same qualitative result.)
- Below \$10,000 of earnings, the person ends up with \$10,000 anyway. Consumption is flat at \$10,000 for every work-hours level up to $500$ hours (that is, for leisure above $1{,}500$ hours).

Putting both together, consumption as a function of earned income $y$ is

$$
c(y) = \begin{cases} 10{,}000 & y \le 10{,}000 \\ y & 10{,}000 \le y \le 20{,}000 \\ 20{,}000 + 0.8\,(y - 20{,}000) & y \ge 20{,}000 . \end{cases}
$$

The **implicit marginal tax rate** is the share of an extra dollar of earnings the person does not keep. Below \$10,000 it is $100\%$: an extra dollar earned lowers the transfer by a dollar. Between \$10,000 and \$20,000 it is $0$. Above \$20,000 it is $20\%$. A guarantee of the form "bring everyone up to \$10,000" thus taxes the poorest at the *highest* rate of all.

<!-- visual:f18-4 -->

### Three workers respond

To see choices we need preferences. Let each worker have Cobb-Douglas preferences $U = c^{\alpha}\ell^{1-\alpha}$ with a taste parameter $\alpha$. Without a policy the worker maximises $U$ subject to $c + 20\ell = 40{,}000$ (the full income of \$40,000 is spent on consumption and leisure). The standard Cobb-Douglas result is that a share $\alpha$ of full income goes on consumption: $c = 40{,}000\alpha$ and $\ell = (1 - \alpha)\cdot 40{,}000/20 = 2000(1 - \alpha)$.

> **Worked example 18.7: workers A, B and C**
>
> Worker A, $\alpha = 0.1$: $c = 4{,}000$, $\ell = 1{,}800$, so works $200$ hours. Worker B, $\alpha = 0.3$: $c = 12{,}000$, $\ell = 1{,}400$, works $600$ hours. Worker C, $\alpha = 0.6$: $c = 24{,}000$, $\ell = 800$, works $1{,}200$ hours.
>
> *Worker C* earns \$24,000 and is taxed on the \$4,000 above \$20,000. The budget line above the kink is $c = 20{,}000 + 16(H - 1000) = 16H + 4000$, i.e. $c + 16\ell = 36{,}000$ (substituting $H = 2000 - \ell$). The same Cobb-Douglas rule with "full income" \$36,000 and price of leisure \$16 gives $c = 0.6 \cdot 36{,}000 = 21{,}600$ and $\ell = 0.4 \cdot 36{,}000/16 = 900$. So C works $1{,}100$ hours, down from $1{,}200$. The answer lies above \$20,000 (consumption \$21,600), so the kink formula was the right one to use.
>
> *Worker A* can now take the guarantee point $(c, \ell) = (10{,}000,\ 2{,}000)$: more consumption and more leisure than before, so A stops working. (Using $\ln U$: before, $0.1\ln 4000 + 0.9\ln 1800 = 7.575$; at the guarantee point, $0.1\ln 10{,}000 + 0.9\ln 2000 = 7.762$.)
>
> *Worker B* gives up consumption, from \$12,000 to \$10,000, but gains $600$ hours of leisure. Compare: before $0.3\ln 12{,}000 + 0.7\ln 1400 = 7.889$; at the guarantee point $0.3\ln 10{,}000 + 0.7\ln 2000 = 8.084$. B is better off by not working at all, so B too quits. This is the case the lecture stressed: whether B quits depends on whether B's indifference curve passes through the flat segment of the new budget line. A person with $\alpha = 0.6$ (worker C) does not quit: her utility at the guarantee point is $0.6\ln 10{,}000 + 0.4\ln 2000 = 8.567$, below the $8.709$ she gets by working.
>
> Why compare only with the guarantee point? Any earnings between $0$ and $10{,}000$ still give consumption $10{,}000$ with less leisure, so they are worse than not working. Between $10{,}000$ and $20{,}000$ the budget line is the old one, and the old optimum for A ($c = 4{,}000$) lies below that range, so A's best point there is its low end, which is worse than the guarantee point; B's old optimum ($c = 12{,}000$) is on this range, and it is the point whose utility $7.889$ was compared above.
>
> Total hours: before $200 + 600 + 1200 = 2000$; after $0 + 0 + 1100 = 1100$.

The numbers are a toy, and the toy has a defect worth noticing: three people cannot finance a \$10,000 guarantee for two others out of a tax on one person's \$2,000 of excess income. The example is about *behaviour*, not budget balance. What it shows is the two sources of the leak that the lecture names. Taxing the higher earner lowers the price of leisure, which is a substitution effect pulling her toward less work (partly offset by an income effect; in this toy the net result is a fall of $100$ hours). And guaranteeing a floor makes people at the bottom stop working, since additional earnings no longer pay.

One note about worker C. Whether a taxed worker works less depends on whether the substitution effect (leisure became cheaper, so take more of it) or the income effect (she is poorer, so she wants to work more) wins; in theory the sign is ambiguous. With Cobb-Douglas preferences the two exactly offset for a proportional tax on all income: hours stay at $2000\alpha = 1{,}200$. In our example the first \$20,000 is untaxed, which acts like extra non-labour income (\$4,000 of "virtual income" at the kink), and that income effect pushes toward leisure, so her hours fall modestly. During the lecture a student pointed out that the figure drew the income effect as dominant for C; the lecturer agreed this was drawn wrongly and that the substitution effect should dominate. By contrast, the effect on A is unambiguous: she gets more consumption and more leisure at once.

### From behaviour to deadweight loss

When people work less than they otherwise would, trades that would have benefited both worker and employer do not happen. In the labour market, the tax drives a wedge between what employers pay and what workers keep. Model it with linear labour demand and supply:

$$
\text{demand: } w = 30 - \frac{L}{100}, \qquad \text{supply: } w = 10 + \frac{L}{100},
$$

with $w$ the hourly wage in dollars and $L$ the hours worked per period (the units of $L$ are arbitrary here). Equating the two gives $L = 1000$ and $w = 20$. A tax of $t$ dollars per hour (for $t = 4$, that is the $20\%$ lecture tax on a \$20 wage) puts a wedge between the two curves: the employer pays $w_D$, the worker receives $w_S = w_D - t$, and employment solves

$$
\left(30 - \frac{L}{100}\right) - \left(10 + \frac{L}{100}\right) = t \;\Longrightarrow\; L(t) = 1000 - 50t .
$$

At $t = 4$, $L = 800$. The lost trades, hours from $800$ to $1000$, were each worth more to employers than they cost workers, by an amount that falls from $t = 4$ at $L = 800$ to $0$ at $L = 1000$. The **deadweight loss** is the triangle

$$
DWL = \tfrac12 \cdot t \cdot (1000 - L) = \tfrac12 \cdot t \cdot 50t = 25t^2 .
$$

At $t = 4$ this is $400$. The government collects revenue $R(t) = t \cdot L(t) = 1000t - 50t^2 = 3200$, so the deadweight loss is $12.5\%$ of revenue on average. That is the leak in the bucket from taxing the rich: the lecture's labour-supply picture with the supply curve shifting inward, drawn here as a wedge.

<!-- visual:f18-5 -->

### The leak is higher at the margin

What matters for the next dollar of redistribution is the *marginal* leak: how much extra deadweight loss per extra dollar of revenue,

$$
\ell_m = \frac{dDWL}{dR} = \frac{50t}{1000 - 100t} .
$$

At $t = 2$ it is $0.125$; at $t = 4$ it is $1/3$; at $t = 8$ it is $2$. It grows without bound as $t$ approaches $10$, the rate that maximises revenue. That is the **Laffer curve**. A tax rate of $0$ raises nothing, and a tax that removes the whole wage raises nothing either (here $R = 0$ at $t = 20$, the full wage). In between, revenue rises and then falls. With tax rate $\tau$ and tax base $B(\tau)$ the revenue is $R = \tau B(\tau)$ and

$$
\frac{dR}{d\tau} = B + \tau\,\frac{dB}{d\tau} .
$$

The first term is the extra money from taxing the existing base more heavily; the second, which is negative because the base shrinks when the tax rises, is the loss from the base eroding. On the "wrong side" of the Laffer curve the second term beats the first and raising the rate *loses* money. In the linear model $B = 1000 - 50t$, so $dR/dt = 1000 - 100t$, which is positive for $t < 10$.

Gruber's conclusion about the real economy is that the United States is on the correct side, with a deadweight-loss figure of roughly $40$ cents per dollar of revenue at that time. The lecture itself describes this as $40$ cents leaking out of every dollar taken, that is $\lambda \approx 0.4$; Example 18.8 also shows the other reading, $\ell_m \approx 0.4$, and what each implies. A student asked whether such a loss is really "lost", since people value the leisure they take instead. The lecturer answered that the first person who switches loses nothing, since she was indifferent; but as the tax grows, the people pushed out of work are those who were much more productive at work than they value leisure, and the gap is the loss.

> **Worked example 18.8: is a 40-cent leak worth it?**
>
> Two ways to read "$40$ cents of every dollar leaks". As written in the lecture, $\lambda = 0.4$: of each dollar taken, $0.60$ arrives. If instead the efficiency cost is $0.40$ *on top of* the dollar delivered ($\ell_m = 0.4$), the rich lose $1.40$ for each $1.00$ the poor receive, so $\lambda = 0.4/1.4 = 0.286$ and $k = 1/1.4 = 0.714$. Whether either is acceptable depends on how far apart the rich and the poor are, which is what the next lines compute.
>
> With $\sqrt{c}$ utilities and $\lambda = 0.4$, a utilitarian approves whenever $0.6 \ge \sqrt{c_P/c_R}$, i.e. $c_R/c_P \ge (1/0.6)^2 = 2.78$. The 2007 quintile averages differ by a factor of $14.6$, so the break-even leak for a transfer between the top and bottom quintiles is $\lambda^{\ast} = 1 - \sqrt{3.4/49.7} = 0.738$. The bucket may lose up to about $74\%$ before the utilitarian refuses.
>
> A Rawlsian approves at any leak less than $100\%$. And someone with an SWF closer to Nozick's can reject the whole premise. The lecture's summary: the debate in practice "needs to be" about how we feel about redistribution against the size of the leak, not about whether a leak exists.

## 18.6 Putting money in the bucket: taxes

### The problem

To redistribute, a government must first raise revenue, and different taxes leak and distribute differently. The lecture surveys what the US government taxes and what that does.

### Where the money comes from

The pie chart of US government revenue by type (all levels together) in the lecture's figure shows:

| Source | Share of revenue |
|---|---|
| Income tax | 35.3% |
| Payroll tax | 24.5% |
| Consumption taxes | 15.7% |
| Property tax | 10.1% |
| Corporate tax | 6.5% |
| Other | 7.9% |

The shares add to $100.0\%$. In total, the lecture says, the government takes about $20\%$ of national income, but spends about $24\%$, which is why the lecture, recorded in the fall of 2010, notes a deficit of more than a trillion dollars; the gap has "structural" and "cyclical" sources. (These are the lecture's figures for its own year, not current ones.)

### Progressive, proportional, regressive

Let $T(y)$ be the tax paid on income $y$. Two ratios describe it. The **average tax rate** is $T(y)/y$. The **marginal tax rate** is $T'(y)$, the tax on the next dollar. A tax is

- **progressive** if the average rate rises with income (the rich pay a larger *share*);
- **proportional** if the average rate is constant (a flat tax);
- **regressive** if the average rate falls as income rises.

The textbook adds that this classification follows the "ability to pay" principle: people with more income should pay more.

The US federal income tax is progressive because of its bracket structure. In the lecture's figure for married couples filing jointly the marginal rates are $10\%$ up to \$16,700, $15\%$ to \$67,900, $25\%$ to \$137,050, $28\%$ to \$208,850, $33\%$ to \$372,950 and $35\%$ above. The key point, which the lecturer repeats, is that these are *marginal* rates: Bill Gates, too, pays $10\%$ on his first \$16,700.

> **Worked example 18.9: tax on \$350,000**
>
> Add the tax bracket by bracket. $0.10 \cdot 16{,}700 = 1{,}670$. $0.15\,(67{,}900 - 16{,}700) = 0.15 \cdot 51{,}200 = 7{,}680$. $0.25\,(137{,}050 - 67{,}900) = 0.25 \cdot 69{,}150 = 17{,}287.50$. $0.28\,(208{,}850 - 137{,}050) = 0.28 \cdot 71{,}800 = 20{,}104$. $0.33\,(350{,}000 - 208{,}850) = 0.33 \cdot 141{,}150 = 46{,}579.50$.
>
> Total: \$93,321. Average rate $93{,}321/350{,}000 = 26.7\%$, but the marginal rate is $33\%$. At \$50,000: tax $= 1{,}670 + 0.15 \cdot 33{,}300 = 6{,}665$, average rate $13.3\%$. The average rate rises with income, so the tax is progressive, and it always stays below the marginal rate. (Why it rises at *every* income, not just at these two: $\frac{d}{dy}\frac{T(y)}{y} = \frac{T'(y) - T(y)/y}{y}$, so the average rate rises whenever the marginal rate exceeds it. Within the first bracket the two are equal ($10\%$), so the average rate is flat up to \$16,700; in every later bracket the marginal rate is higher than the average rate accumulated below it, so from \$16,700 on the average rate rises strictly. Strictly speaking the tax is progressive everywhere it is not flat.)

The **payroll tax** is a flat percentage of earnings: proportional on the earnings it covers. (The lecture says it finances social insurance, the topic of the next chapter.) Consumption taxes are a different case.

### Consumption taxes: sales, excise and value-added

A **sales tax** is a percentage of what you buy (the lecture mentions $6.25\%$ in Massachusetts). An **excise tax** is a specific amount on a specific good: cigarettes, alcohol, gasoline. Both are "indirect": you pay when you spend, not when you earn.

> **Worked example 18.10: a regressive sales tax**
>
> Take a $6.25\%$ sales tax on everything and three households: income \$30,000 who spends it all, income \$100,000 who spends $80\%$, and income \$300,000 who spends $50\%$. Tax paid: $0.0625 \cdot 30{,}000 = 1{,}875$; $0.0625 \cdot 80{,}000 = 5{,}000$; $0.0625 \cdot 150{,}000 = 9{,}375$. As a share of *income*: $6.25\%$, $5\%$, $3.125\%$. The rate on income falls as income rises: regressive, even though the rich pay far more dollars.

The lecture adds a useful variant, the **value-added tax** (VAT), used in Europe: each producer in a chain pays the tax on the value *it* adds.

> **Worked example 18.11: a VAT of 10% on a loaf of bread**
>
> A farmer sells wheat for \$40 (value added \$40), a miller sells flour for \$70 (value added \$30), a baker sells bread for \$100 (value added \$30). Taxes at $10\%$ of value added: $4 + 3 + 3 = 10$, which is $10\%$ of the final price of \$100. A VAT therefore ends up like a sales tax on the final good.

### Income tax versus consumption tax

Why would a country tax consumption instead of income? The efficiency argument starts from the identity *income = consumption + saving*. An income tax falls on both; a consumption tax spares saving. If the substitution effect dominates, taxing consumption encourages saving, and saving is an engine of growth. (An illustration of the size of the effect: a saver who earns $5\%$ on a deposit, with a $25\%$ tax on interest, keeps only $3.75\%$. Over $20$ years a dollar grows by $1.05^{20} = 2.653$ without the interest tax and by $1.0375^{20} = 2.088$ with it.)

The objection is the equity–efficiency trade-off once more. The poor spend what they earn, the rich save a large part; moving from income to consumption taxes moves the burden toward the poor (compare Example 18.10). Europe's answer, in the lecturer's description, is to tax regressively but spend progressively. The lecture concludes that, within taxation alone, a shift to consumption taxes would likely promote efficiency and hurt equity.

### Sin taxes and corrective taxation

Excise taxes on cigarettes, alcohol and gasoline have a second justification beyond the trade-off. A good with a **negative externality** imposes a cost on someone other than the buyer. The lecture lists health costs from smoking paid by taxpayers (\$80 billion a year), drunk-driving deaths (about $13{,}000$ a year), the climate effects of gasoline and the medical costs of obesity. A **corrective tax** makes the buyer pay for that cost. What hurts only the consumer is not an externality: the lecture's example is that each cigarette shortens life by about seven minutes, so a pack of twenty costs $140$ minutes, a price a rational smoker is assumed to have weighed. The lecturer then adds that behavioural evidence (among high-school seniors who said they would be smoking in five years, $72\%$ were; but among those who said they would *not* be, $74\%$ were smoking anyway) suggests some people do not weigh the costs, which could justify taxes above the externality. He calls this a "dangerous place to go" for economics.

### How high? Rates and the debate in 2010

The lecture ends the tax discussion with the expiring tax cuts of 2001 and 2003 and the proposal to let the top rates return to their former level. The efficiency side is the Laffer argument, answered above: with a leak around $40$ cents per dollar, the United States was nowhere near the wrong side. The equity side is about the social welfare function. The lecturer's guess: under a utilitarian function it would be worth it, since the marginal utility of the rich is so much lower, but "you could certainly write down social welfare functions where it's not worth it". Raising the top rates would have raised about \$700 billion over a decade (his figure). The right debate, he says, weighs the benefit of redistributing against the leak.

## 18.7 Taking money out of the bucket: transfers

### Categorical cash transfers and targeting

The most prominent cash programs are **categorical**: poverty is not enough, you must also belong to a category. TANF (Temporary Assistance for Needy Families) pays low-income single-parent families. SSI (Supplemental Security Income), which the lecture calls the biggest cash transfer program, pays people who are both poor and disabled. The textbook adds that Medicaid, TANF and food stamps are **means-tested**: eligibility depends on income or assets.

Why the extra condition? A pure "if you are poor, you get money" rule is the guarantee of Section 18.5, which pays everyone to stop working. Suppose, instead, society could read each person's earning ability off their forehead. Then it could pay \$10,000 to the person who would earn zero anyway, \$5,000 to the person who would earn \$5,000, and nothing to the person who would earn \$20,000. Nobody's behaviour would change, so **perfect targeting has no leak on the receiving side** (raising the money still has one). The practical task is to find a *tag* that correlates with low earning ability. A good tag needs two properties:

1. It must *find the poor*: be strongly associated with low income.
2. It must be *hard to change*: people should not be able to acquire it to qualify.

Severe disability is the lecture's example of a good tag. Being a single parent is a weaker one, though the lecture reports evidence that people hardly ever change household status to qualify. The weakest cases are conditions that are hard to measure, such as back pain or a mental disability, and workers' compensation, where it is easy to fake an injury. Hence the lecture's summary: we want to give to people who really need it and not to those who are faking, and *every program must trade the two off.*

### The Earned Income Tax Credit

The lecture's "clear winner" is the **Earned Income Tax Credit** (EITC). It is a transfer *conditional on work*: a wage subsidy at low earnings, which is then phased out. The lecture's figure, drawn for a family with two children (the lecturer says he believes so), has three segments:

- for earnings $y$ up to \$12,570, the credit is $0.40\,y$ (up to a maximum of \$5,028);
- from \$12,570 to \$16,400 the credit stays at \$5,028;
- above \$16,400 the credit falls by $21$ cents for each dollar earned, until it is gone at about \$40,300.

One detail: $0.21$ per dollar from \$16,400 would use up \$5,028 at $16{,}400 + 5{,}028/0.21 = \$40{,}343$, while the figure marks \$40,295. The two differ by less than \$50 and we use the stated $21$ cents, ending at about \$40,343.

> **Worked example 18.12: the EITC, step by step**
>
> Net income (earnings plus credit, ignoring other taxes): at $y = 10{,}000$ the credit is $4{,}000$, net \$14,000. At $y = 14{,}000$ the credit is \$5,028, net \$19,028. At $y = 16{,}400$ the credit is \$5,028, net \$21,428.
>
> Now earn \$100 more, to \$16,500. The credit falls by $0.21 \cdot 100 = 21$ to \$5,007 and net income is \$21,507. Take-home pay rose by only \$79: the credit phase-out acts as a $21\%$ marginal tax. At $y = 30{,}000$ the credit is $5{,}028 - 0.21 \cdot 13{,}600 = 2{,}172$, net \$32,172.
>
> Compare with the guarantee of Section 18.5 at earnings \$5,000: the guarantee leaves net income at \$10,000, the same as earning nothing (an implicit tax of $100\%$). The EITC makes it \$7,000, a $40\%$ bonus on every dollar earned.

<!-- visual:f18-6 -->

So the EITC subsidises work at the bottom ($y < 12{,}570$) and taxes work further up the scale ($16{,}400 < y < 40{,}343$). The lecturer's phrase for the second effect is "targeting equals taking away": any program targeted to low incomes must be withdrawn as income rises, and withdrawal is a tax.

### What the evidence says

Gruber's point is that the sign of the net behavioural effect is an empirical matter. He reports that the EITC grew by different amounts for families with different numbers of children, which lets economists compare them over time. The pattern he describes is "quite striking": a big movement of single mothers from no work into work, and little sign of people in the phase-out range working less. Two possible reasons he offers: the decision whether to work at all may be more responsive than the decision how many hours to work (jobs often come as fixed hours), and many people may not understand the phase-out. His conclusion is that the EITC "solved the problem of the leaky bucket" at the bottom: a transfer that increases earnings repairs the leak instead of widening it, and the lecturer calls it "a patch to the bucket".

Two limits matter. First, the lecture reports this evidence; it does not derive it, and this chapter has not checked it against data. Second, the EITC cannot help those who truly cannot work. An ideal system gives cash to those who cannot work and the EITC to those who can, but it requires deciding who is who, and, as the lecture ends: "how leaky the bucket is at the bottom will depend on how good a job we can do" at that.

## 18.8 Discrimination: another source of unequal outcomes

Unequal incomes come from more than effort and luck. The textbook that accompanies the course defines **discrimination** as unequal economic outcomes for people with similar economic characteristics because of non-economic factors such as race or sex. The standard model, due to Gary Becker, says it arises from *preferences*: employers, co-workers or customers who dislike dealing with one group. The preferences must be widely shared to matter in the market.

> **Worked example 18.13: Becker's model with numbers**
>
> Two groups of workers have identical supply, $w = 10 + L/100$, and identical productivity, so without prejudice the demand for each group is $w = 30 - L/100$. Each group has $L = 1000$ and wage $20$.
>
> Now suppose employers behave as if one group's productivity were \$4 lower, so demand for that group is $w = 26 - L/100$. Equating with supply: $10 + L/100 = 26 - L/100$, so $L = 800$, $w = 18$.
>
> The discriminated-against group gets a lower wage ($18$ against $20$) and fewer jobs ($800$ against $1000$). The efficiency loss is the triangle between the true productivity (demand $30 - L/100$) and supply from $800$ to $1000$: at $L = 800$ productivity is $22$ and supply is $18$, a gap of $4$, so the loss is $\tfrac12 \cdot 4 \cdot 200 = 400$. The economy is operating inside its production possibilities.

The textbook's conclusions: competitive markets tend to erode discrimination if enough employers lack the prejudice, because they can hire the underpaid workers at a profit. Wage gaps between groups have narrowed over time; the textbook cautions that part of any raw gap reflects differences in choices and in earlier conditions (education, experience) that took decades to form, so the raw gap overstates current discrimination. That is relevant here because discrimination is one of the reasons why income differences may not be the product of choice, which was the sticking point of the Nozickian view in Section 18.2.

## 18.9 Exercises

1. **(Concept)** In Example 18.1 the competitive market and the perfectly discriminating monopolist both create total surplus of $50$. Suppose the consumers are poor households and the monopolist's owner is very rich. What would a utilitarian, a Rawlsian, a Nozickian and a commodity egalitarian each say about the two outcomes? Which statements would change if the owner were poorer than the consumers?
2. **(Computation)** (Adapted from Problem Set 9.) Three people each have utility $\sqrt{f}$ from food $f$. A has $324$ units, B has $100$ and C has $16$. Welfare is the sum of utilities. (a) Find welfare with no redistribution. (b) The government takes $128$ units from A and delivers $69$ of them to B. Find each utility and welfare. (c) Instead it takes $128$ from A and delivers $65$ to C. Find welfare. (d) Compare. Use the break-even rule to explain why (c) wins although (c) wastes more.
3. **(Computation)** Ned has $u_N = \sqrt{c_N}$ and Homer has $u_H = 3\sqrt{c_H}$, with $c_N + c_H = 100$. Find the split that maximises (a) the utilitarian welfare and (b) the Rawlsian welfare, and report each person's utility and the value of $W$ in each case. (c) What are the two welfare values at the equal split $50/50$?
4. **(Computation)** Everyone has income \$40,000 except one person with \$1,000,000 and one with \$39,999. A policy moves \$1 to the poorer person at the expense of the richer one's income above \$40,000. (a) With $u = \sqrt{c}$ compute the utilitarian gain and loss. How many people at \$39,999 would have to gain \$1 to cancel the loss? (b) Repeat for $u = \ln c$. (c) What does a Rawlsian say?
5. **(Computation)** A rich person has \$900 and a poor person \$36, both with $u = \sqrt{c}$, and a utilitarian planner can transfer money at leak rate $\lambda$. (a) Find the break-even leak rate. (b) For $\lambda = 0.5$ find the optimal transfer, the final incomes, and the welfare gain over doing nothing. (c) Confirm the optimum satisfies $u_P = k\,u_R$.
6. **(Proof)** Let all people have the same strictly concave utility $u$ and let a utilitarian planner consider a small transfer from a person with income $c_R$ to one with $c_P < c_R$ with leak rate $\lambda$. (a) Show welfare rises for small enough transfers if and only if $(1 - \lambda)\,u'(c_P) > u'(c_R)$. (b) For $u = \sqrt{c}$ show that this holds exactly when $c_R/c_P > 1/(1 - \lambda)^2$. (c) For $\lambda = 0.9$, what ratio of incomes is needed?
7. **(Computation)** A country's quintile shares are $(6, 11, 16, 23, 44)$ percent. (a) Compute the Gini coefficient from the trapezoid formula. (b) A reform moves $6$ points of income from the top quintile to the others, giving $(7, 13, 18, 24, 38)$. Compute the new Gini coefficient. (c) State both Lorenz-curve points at the $40\%$ mark.
8. **(Computation)** Using the brackets of Section 18.6 (married filing jointly), compute the tax and the average rate on \$120,000 and on \$500,000. What is the marginal rate at each income, and how much extra tax does a \$10,000 raise cost in each case (assuming it stays in the same bracket)?
9. **(Concept)** Classify each tax as progressive, proportional or regressive by computing average rates at incomes of \$20,000, \$50,000 and \$100,000. (a) $T(y) = 0.2y - 2000$. (b) A lump-sum tax of \$3,000 on everyone. (c) $T(y) = 0.15y$.
10. **(Computation)** A labour market has linear demand and supply so that employment under a per-hour tax $t$ is $L(t) = 1200 - 60t$ and the deadweight loss is $\tfrac12 t\,(1200 - L)$. (a) Find revenue $R(t)$ and the revenue-maximising $t$. (b) At $t = 5$ find $L$, $R$, DWL and the marginal leak $\ell_m = dDWL/dR$. (c) At what $t$ is $\ell_m = 1$?
11. **(Computation)** Use the EITC schedule of Section 18.7 (credit $0.4y$ up to \$12,570, then \$5,028, then falling at $0.21$ per dollar above \$16,400). A worker takes an extra job worth \$120. Compute the gain in net income (earnings plus credit) if the worker's earnings before the job are (a) \$8,000 and (b) \$18,000. State the implicit marginal tax rate in each case.
12. **(Application)** Compare two programs at earnings of \$0, \$5,000, \$10,000 and \$15,000: the guarantee $\max(0, 10{,}000 - y)$ from Section 18.5 and the EITC. For each, give net income (earnings plus transfer), the government's outlay per person, and which has the stronger work incentive between \$0 and \$10,000 of earnings.
13. **(Application)** A value-added tax of $8\%$ applies to a four-stage chain: a farmer sells for \$30, a miller for \$55, a baker for \$80 and a retailer for \$120. (a) Find the tax paid at each stage and in total. (b) Household X has income \$40,000 and spends all of it on goods carrying the $8\%$ VAT (treat the \$40,000 as the pre-tax price of what it buys); household Y has income \$160,000 and spends half. Compute the VAT paid as a share of income for each. Is the VAT progressive?
14. **(Application)** In Becker's model take supply $w = 10 + L/100$ for each group and true productivity $w = 30 - L/100$. Employers behave as though one group's productivity were \$6 lower, so their demand is $w = 24 - L/100$. Find the employment and wage of this group, the wage gap as a percentage of the other group's wage, and the efficiency loss.
15. **(Concept)** (a) Use the poverty-line formula (\$10,830 for one person plus \$3,740 for each additional person) to find the lines for families of 2, 4 and 6; the figures in Section 18.4 let you check the first two. (b) The line was originally three times the cost of a minimal diet. Find the diet cost implied for a family of four. (c) If the multiplier were $6$ instead of $3$, what would the four-person line be? Say why this is arithmetic rather than a measurement.
16. **(Proof)** Let the tax base be $B(\tau) = a - b\tau$ with $a, b > 0$. (a) Show that revenue $R = \tau B(\tau)$ satisfies $dR/d\tau = B\,(1 - \varepsilon)$, where $\varepsilon = -(\tau/B)\,dB/d\tau$ is the elasticity of the base. (b) Find the revenue-maximising $\tau^{\ast}$ and the maximum revenue. (c) Check with $a = 1000$, $b = 50$ at $\tau = 4$.
17. **(Proof)** In Gruber's scheme (Section 18.5) consider a worker with Cobb-Douglas utility $c^{\alpha}\ell^{1-\alpha}$, $0 < \alpha \le 1/2$, so that the worker's pre-policy choice is $c = 40{,}000\alpha$, $\ell = 2000(1 - \alpha)$ (not taxed, since $c \le 20{,}000$). Let $D(\alpha) = \ln U_{\text{old}} - \ln U_{\text{guarantee}}$ where the guarantee point is $(c, \ell) = (10{,}000, 2{,}000)$. (a) Show $D(\alpha) = \alpha\ln(4\alpha) + (1 - \alpha)\ln(1 - \alpha)$. (b) Prove $D(\alpha) < 0$ for $0 < \alpha < 1/2$ and $D(1/2) = 0$. (c) Interpret: who stops working?

### Solutions

> **Solution 18.1**
>
> The total of $50$ is the same in both outcomes, so total surplus cannot separate them. Who gets it differs: the consumers get all of it in the competitive case and the owner gets all of it under perfect discrimination.
>
> Utilitarian: add utilities; because the rich owner has lower marginal utility, a dollar of surplus is worth more to poor consumers, so the competitive outcome is better. Rawlsian: the worst-off are the consumers, who do better when competitive: competitive again. Commodity egalitarian: only matters if the surplus lifts someone above or below the floor; if the consumers are near the floor, competitive is better, and if nobody is near it the two are the same. Nozickian: each consumer pays at most their willingness to pay and no one is coerced, so each outcome comes from voluntary exchange and neither is unjust, *unless* the opportunities that led to the monopoly were unequal.
>
> If the owner were poorer than the consumers, the utilitarian and the Rawlsian would prefer the discriminating monopolist (a dollar to the poorer owner is worth more). The Nozickian statement is the same as before. The floor-based statement flips if the owner is the one near the floor (then the monopolist's outcome is better) and is unchanged otherwise.

> **Solution 18.2**
>
> (a) $W = \sqrt{324} + \sqrt{100} + \sqrt{16} = 18 + 10 + 4 = 32$.
>
> (b) A has $324 - 128 = 196$, B has $100 + 69 = 169$, C still has $16$. Utilities $14$, $13$, $4$: $W = 31$. The leak is $59/128 = 46.1\%$.
>
> (c) A has $196$, B has $100$, C has $16 + 65 = 81$. Utilities $14$, $10$, $9$: $W = 33$. The leak is $63/128 = 49.2\%$.
>
> (d) (c) beats (b) by $2$ and also beats doing nothing, although it leaks more. Break-even rule: $k > \sqrt{c_P/c_R}$. To B: $k = 69/128 = 0.539$ and $\sqrt{100/324} = 0.556$. Since $0.539 < 0.556$, even the first dollar to B lowers welfare. Welfare as a function of the amount taken is a sum of concave functions of a linear expression, so it is concave; a concave function that starts out falling keeps falling, so every transfer to B, including (b), lowers it. To C: $k = 65/128 = 0.508$ and $\sqrt{16/324} = 0.222$; $0.508 > 0.222$, so a transfer to C raises welfare. The poorest person has the highest marginal utility, so the transfer can tolerate a bigger leak.

> **Solution 18.3**
>
> (a) Utilitarian: $u_N' = u_H'$ gives $\frac{1}{2\sqrt{c_N}} = \frac{3}{2\sqrt{c_H}}$, so $\sqrt{c_H} = 3\sqrt{c_N}$ and $c_H = 9c_N$. With the sum $100$: $c_N = 10$, $c_H = 90$. Utilities $u_N = \sqrt{10} = 3.162$ and $u_H = 3\sqrt{90} = 28.461$. $W = 31.623$.
>
> (b) Rawlsian: equalise utilities, $\sqrt{c_N} = 3\sqrt{c_H}$, so $c_N = 9c_H$, giving $c_N = 90$, $c_H = 10$. Both have utility $\sqrt{90} = 9.487$, so $W = 9.487$.
>
> (c) At $50/50$: $u_N = \sqrt{50} = 7.071$ and $u_H = 3\sqrt{50} = 21.213$. Utilitarian $W = 28.284$ (lower than $31.623$) and Rawlsian $W = 7.071$ (lower than $9.487$). Each rule's optimum beats the equal split on its own criterion.

> **Solution 18.4**
>
> (a) Loss to the rich person: $\sqrt{1{,}000{,}000} - \sqrt{40{,}000} = 1000 - 200 = 800$. Gain to the poor person: $\sqrt{40{,}000} - \sqrt{39{,}999} = 200 - 199.9975 = 0.0025$. The loss of $800$ would be cancelled only by $800/0.0025 \approx 320{,}000$ such people.
>
> (b) With $\ln$: loss $\ln(1{,}000{,}000/40{,}000) = \ln 25 = 3.219$; gain $\ln(40{,}000/39{,}999) = 0.000025$. The ratio is about $129{,}000$ people. A different utility function changes the number but not the verdict.
>
> (c) A Rawlsian looks only at the minimum: the worst-off person is better off, so welfare rises regardless of the loss.

> **Solution 18.5**
>
> (a) $\lambda^{\ast} = 1 - \sqrt{36/900} = 1 - 0.2 = 0.8$.
>
> (b) $k = 0.5$. $T^{\ast} = (k^2 R - P)/(k + k^2) = (0.25 \cdot 900 - 36)/(0.5 + 0.25) = 189/0.75 = 252$. The rich keep $900 - 252 = 648$; the poor have $36 + 0.5 \cdot 252 = 162$. Welfare: $\sqrt{648} + \sqrt{162} = 25.456 + 12.728 = 38.184$, against $\sqrt{900} + \sqrt{36} = 30 + 6 = 36$ with no transfer: a gain of $2.184$.
>
> (c) $u_P/u_R = 12.728/25.456 = 0.5 = k$, as the first-order condition $\sqrt{P + kT} = k\sqrt{R - T}$ requires.

> **Solution 18.6**
>
> (a) Rich person loses $u'(c_R)\,dT$; poor person gains $u'(c_P)(1 - \lambda)\,dT$. Net change in the sum is $\left[(1 - \lambda)u'(c_P) - u'(c_R)\right]dT$, positive for small $dT > 0$ exactly when $(1 - \lambda)u'(c_P) > u'(c_R)$. (For a finite transfer the marginal utilities change, which is why this is a statement about small transfers.) The "only if" needs one more line: if $(1 - \lambda)u'(c_P) = u'(c_R)$ the first-order gain is zero, but welfare $W(T) = u(c_R - T) + u(c_P + (1-\lambda)T)$ is strictly concave in $T$, so $T = 0$ is a strict maximum and every $T > 0$ lowers welfare.
>
> (b) With $u' = 1/(2\sqrt{c})$ the inequality is $\frac{1 - \lambda}{2\sqrt{c_P}} > \frac{1}{2\sqrt{c_R}}$, i.e. $(1 - \lambda)\sqrt{c_R} > \sqrt{c_P}$. Both sides are positive, so squaring keeps the direction: $(1 - \lambda)^2 c_R > c_P$, i.e. $c_R/c_P > 1/(1 - \lambda)^2$.
>
> (c) For $\lambda = 0.9$: $1/(0.1)^2 = 100$. The rich person needs at least a hundred times the poor person's income. This shows that with $\sqrt{c}$ utility, *for any leak below $100\%$ there are incomes far enough apart for a transfer to be worthwhile*.

> **Solution 18.7**
>
> (a) Cumulative shares: $0.06, 0.17, 0.33, 0.56, 1$. Pair sums $S_{j-1} + S_j$: $0.06$, $0.23$, $0.50$, $0.89$, $1.56$, which total $3.24$. $G = 1 - 3.24/5 = 0.352$.
>
> (b) Cumulative: $0.07, 0.20, 0.38, 0.62, 1$. Pair sums: $0.07$, $0.27$, $0.58$, $1.00$, $1.62$, total $3.54$. $G = 1 - 3.54/5 = 0.292$.
>
> (c) At the $40\%$ mark the Lorenz point is $(0.4,\ 0.17)$ before and $(0.4,\ 0.20)$ after: the bottom two quintiles' share rises from $17\%$ to $20\%$, so the Lorenz curve moves toward the $45^\circ$ line.

> **Solution 18.8**
>
> At \$120,000: $1{,}670 + 7{,}680 + 0.25(120{,}000 - 67{,}900) = 9{,}350 + 13{,}025 = 22{,}375$. Average rate $22{,}375/120{,}000 = 18.6\%$. Marginal rate $25\%$, so a \$10,000 raise costs \$2,500 in tax (the income stays below \$137,050).
>
> At \$500,000: tax through \$372,950 is $1{,}670 + 7{,}680 + 17{,}287.50 + 20{,}104 + 0.33(372{,}950 - 208{,}850) = 46{,}741.50 + 54{,}153 = 100{,}894.50$. Add $0.35(500{,}000 - 372{,}950) = 44{,}467.50$. Total \$145,362; average rate $29.1\%$. Marginal rate $35\%$: a \$10,000 raise costs \$3,500.

> **Solution 18.9**
>
> (a) $T(20{,}000) = 2{,}000$ (10%), $T(50{,}000) = 8{,}000$ (16%), $T(100{,}000) = 18{,}000$ (18%). The average rate rises: progressive, even though the marginal rate is a constant $20\%$.
>
> (b) $3{,}000/20{,}000 = 15\%$, $6\%$, $3\%$: the average rate falls: regressive.
>
> (c) $15\%$ at every income: proportional.

> **Solution 18.10**
>
> (a) $R = tL = 1200t - 60t^2$; $R' = 1200 - 120t = 0$ gives $t = 10$, $R = 12{,}000 - 6{,}000 = 6{,}000$.
>
> (b) At $t = 5$: $L = 1200 - 300 = 900$; $R = 4{,}500$; $\text{DWL} = \tfrac12 \cdot 5 \cdot 300 = 750$ (in general $30t^2$). $\ell_m = (dDWL/dt)/(dR/dt) = 60t/(1200 - 120t) = 300/600 = 0.5$.
>
> (c) $60t = 1200 - 120t$ gives $t = 1200/180 = 6.67$. Beyond it, each additional dollar of revenue destroys more than a dollar of surplus; at $t = 10$ the marginal leak is unbounded.

> **Solution 18.11**
>
> (a) At \$8,000: credit $0.4 \cdot 8{,}000 = 3{,}200$. At \$8,120 the credit is $3{,}248$. Net income rises from $11{,}200$ to $11{,}368$: a gain of $120 + 48 = 168$, i.e. $140\%$ of the \$120. The implicit marginal rate is $-40\%$ (a subsidy).
>
> (b) At \$18,000: credit $5{,}028 - 0.21 \cdot 1{,}600 = 4{,}692$; net \$22,692. At \$18,120: credit $5{,}028 - 0.21 \cdot 1{,}720 = 4{,}666.80$; net \$22,786.80. The gain is $94.80 = 120 - 25.20$. The implicit marginal rate is $21\%$.

> **Solution 18.12**
>
> Guarantee (net income, outlay): at \$0: \$10,000, \$10,000; at \$5,000: \$10,000, \$5,000; at \$10,000: \$10,000, \$0; at \$15,000: \$15,000, \$0.
>
> EITC (net income, outlay): at \$0: \$0, \$0; at \$5,000: \$7,000, \$2,000; at \$10,000: \$14,000, \$4,000; at \$15,000: \$20,028, \$5,028.
>
> Between \$0 and \$10,000 of earnings the guarantee leaves net income unchanged at \$10,000, an implicit tax of $100\%$ on the first \$10,000 earned, while the EITC raises net income from \$0 to \$14,000, a $40\%$ bonus on each dollar. The EITC has the far stronger work incentive. It also pays nothing to someone with no earnings, so it cannot help those who cannot work; the guarantee does.

> **Solution 18.13**
>
> (a) Value added: \$30, \$25 ($55 - 30$), \$25 ($80 - 55$), \$40 ($120 - 80$). Tax at $8\%$: \$2.40, \$2.00, \$2.00, \$3.20, total \$9.60, which is $8\%$ of the final price \$120.
>
> (b) X pays $8\%$ of \$40,000 = \$3,200, i.e. $8\%$ of income. Y spends \$80,000 and pays \$6,400, i.e. $4\%$ of income. The VAT is regressive when measured against income, because the rich save more. (Measured against *consumption* it is proportional.)

> **Solution 18.14**
>
> Equate $10 + L/100 = 24 - L/100$: $L = 700$ and $w = 17$. The other group has $L = 1000$ and $w = 20$, so the wage gap is $3/20 = 15\%$. True productivity at $L = 700$ is $30 - 7 = 23$ and supply is $17$: a gap of $6$. The efficiency loss is $\tfrac12 \cdot 6 \cdot (1000 - 700) = 900$.

> **Solution 18.15**
>
> (a) Family of 2: $10{,}830 + 3{,}740 = 14{,}570$. Family of 4: $10{,}830 + 3 \cdot 3{,}740 = 22{,}050$. Family of 6: $10{,}830 + 5 \cdot 3{,}740 = 29{,}530$. The lines for 2 and 4 match the figures quoted in Section 18.4; the family-of-6 figure is a prediction of the formula, not a quoted number.
>
> (b) $22{,}050/3 = 7{,}350$.
>
> (c) $6 \times 7{,}350 = 44{,}100$. The multiplier came from the share of food in the budget (a third at the time of the original calculation, about a sixth now, according to the lecture). Applying a different multiplier is an illustration of how sensitive the line is, not an estimate of the true cost of living.

> **Solution 18.16**
>
> (a) $R = \tau B$, so $dR/d\tau = B + \tau B'$. Factor out $B$: $B\left(1 + \tau B'/B\right) = B(1 - \varepsilon)$, since $\varepsilon = -(\tau/B)B'$.
>
> (b) $B' = -b$, so $\varepsilon = b\tau/(a - b\tau)$. Setting $\varepsilon = 1$: $b\tau = a - b\tau$, so $\tau^{\ast} = a/(2b)$. Then $B = a/2$ and $R_{\max} = \frac{a}{2b} \cdot \frac{a}{2} = \frac{a^2}{4b}$. For $\tau < \tau^{\ast}$, $\varepsilon < 1$ and revenue rises; for $\tau > \tau^{\ast}$ it falls.
>
> (c) $B(4) = 800$, $\varepsilon = 200/800 = 0.25$, $dR/d\tau = 800 \cdot 0.75 = 600$. Directly, $R' = 1000 - 100 \cdot 4 = 600$. Also $\tau^{\ast} = 1000/100 = 10$ and $R_{\max} = 10^6/200 = 5{,}000$.

> **Solution 18.17**
>
> (a) Before: $\ln U_{\text{old}} = \alpha\ln(40{,}000\alpha) + (1 - \alpha)\ln(2000(1 - \alpha))$. At the guarantee point: $\ln U = \alpha\ln 10{,}000 + (1 - \alpha)\ln 2000$. Subtract: the terms in $\ln 2000$ cancel and $\alpha\left[\ln(40{,}000\alpha) - \ln 10{,}000\right] = \alpha\ln(4\alpha)$, leaving $D = \alpha\ln(4\alpha) + (1 - \alpha)\ln(1 - \alpha)$.
>
> (b) $D'(\alpha) = \ln(4\alpha) + 1 - \ln(1 - \alpha) - 1 = \ln\frac{4\alpha}{1 - \alpha}$, and $D''(\alpha) = \frac1\alpha + \frac1{1 - \alpha} > 0$, so $D$ is strictly convex on $(0, 1)$. Also $\lim_{\alpha \to 0^+}D = 0$ (since $\alpha\ln\alpha \to 0$) and $D(1/2) = \tfrac12\ln 2 + \tfrac12\ln\tfrac12 = 0$. A strictly convex function lies strictly below the chord joining its endpoint values, so $D < 0$ on $(0, 1/2)$. (Numerical check: $D(0.3) = 0.3\ln 1.2 + 0.7\ln 0.7 = -0.195$.)
>
> (c) $D < 0$ means $U_{\text{old}} < U_{\text{guarantee}}$: every worker with $\alpha < 1/2$, that is, everyone who would work fewer than $1{,}000$ hours without the policy, prefers to stop working and take the guarantee. The worker with $\alpha = 1/2$ is exactly indifferent. In this model the guarantee empties the low-hours end of the labour force.

## 18.10 Summary

Efficiency says how big the pie is; it cannot say who should get which slice. A **social welfare function** supplies the missing value judgment. The utilitarian sum equalises marginal utilities and gives equal incomes only if people are alike. The Rawlsian minimum raises the bottom whatever it costs the rest, and a floor-based (commodity egalitarian) view only guarantees a minimum. The Nozickian view puts equal opportunity ahead of any outcome, and is weakest where differences come from luck. None of them is declared "right".

Redistribution is never free. The bucket leaks: taxes make high earners work less, and transfers can make low earners stop working. For a utilitarian with $\sqrt{c}$ utility the break-even rule says to transfer from a rich person to a poor one only if the share that arrives, $1 - \lambda$, is at least $\sqrt{c_P/c_R}$; the optimal transfer is $T^{\ast} = (k^2R - P)/(k + k^2)$ with $k = 1 - \lambda$, and finite transfers must be judged as a whole. The leak is larger at the margin than on average, and the revenue-maximising tax rate is the Laffer peak.

The US collects its revenue mostly from income and payroll taxes. Progressive, proportional and regressive taxes differ in how average rates move with income; the bracket system is progressive, consumption taxes regressive. Transfers face a targeting trade-off: the better a program is aimed at the poor, the more it must be withdrawn as income rises, and withdrawal is a tax. The EITC subsidises work at low earnings and phases out above them; the lecture reports that it increased work. Discrimination is another reason income differences may not reflect choice.

- Utilitarian: $W = \sum u_i$; equal marginal utilities. Rawlsian: $W = \min u_i$. Floor: guarantee $\bar u$.
- Break-even: transfer if $(1 - \lambda)\,u'(c_P) > u'(c_R)$; for $\sqrt{c}$: $\lambda^{\ast} = 1 - \sqrt{c_P/c_R}$.
- Gini $= 1 - \frac15\sum(S_{j-1} + S_j)$ for quintile data; 2007 US quintile Gini $0.421$ (lower bound).
- Average rate $T(y)/y$, marginal rate $T'(y)$; progressive if the average rate rises with $y$.
- Laffer: $dR/d\tau = B + \tau B' = B(1 - \varepsilon)$; peak where the elasticity of the base is $1$.
- EITC: $40\%$ subsidy up to \$12,570, flat to \$16,400, $21\%$ phase-out.

## Sources

- MIT OpenCourseWare, 14.01SC Principles of Microeconomics (Fall 2011): https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/
- Lecture 23, Equity and efficiency (video transcript and lecture figures, including the isowelfare curves, income by quintile, OECD distribution, poverty line, tax-and-transfer budget constraint and labour market figures).
- Lecture 24, Government redistribution policy (video transcript and lecture figures: revenue by type of tax, marginal tax rates, Laffer curve, Earned Income Tax Credit).
- Problem Set 9, Question 4, and its solutions (government redistribution and social welfare); Exercise 18.2 and Example 18.4 are adapted from it.
- Recitation 9 notes (government policy to redistribute surplus), consulted only for scope.
- Supplementary: Libby Rittenberg and Timothy Tregarthen, Principles of Microeconomics (Saylor Foundation edition), Chapter 15 on public finance (progressive, proportional and regressive taxes) and Chapter 19 on inequality, poverty and discrimination (Lorenz curve, Gini coefficient, Becker's model of discrimination).
- The generalised-mean family of social welfare functions, the labour-market and Becker numerical examples and all exercises other than 18.2 are author-created illustrations that go beyond the course.
