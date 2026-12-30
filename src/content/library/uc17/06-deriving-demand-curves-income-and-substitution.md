## 6.1 A government wants to help poor families: cash, or food?

A government has \$500 per household to give to families with low incomes. It can mail a cheque. Or it can load the same \$500 onto a card that works only at food shops. Both gifts cost the same, and both make the family "\$500 richer". Is there any difference?

Lecture 6 of 14.01SC opens with exactly this question, because the answer needs everything Chapters 4 and 5 built: indifference curves, budget lines and tangency. It then turns to the reason we built that machinery in the first place. Chapter 4 began by asking where a demand curve comes from. In the professor's words, the stork does not bring demand curves: they come from utility maximisation. This chapter finishes that story.

The plan has three parts.

- **A policy test.** Section 6.2 uses budget lines to compare cash with an in-kind transfer. It shows who is hurt by the card, who is not, and why a government might do it anyway.
- **From utility to demand.** Sections 6.3 and 6.4 change one thing at a time. Change a price, hold income fixed, and a demand curve appears. Change income, hold prices fixed, and an Engel curve appears.
- **Why demand slopes the way it does.** Sections 6.5 and 6.6 split a price change into two separate forces, the **substitution effect** and the **income effect**. Together they explain why demand curves usually slope downward, and why in one theoretical case they do not. Section 6.7 adds up many consumers into market demand.

A note on notation. Chapter 4 put movies on the horizontal axis ($x$) and pizzas on the vertical axis ($y$). We keep that. The lecture uses $m$ and $p$ for movies and pizzas and uses $y$ for income. Because $y$ is already a quantity, we write income as $I$ and the prices as $p_x$ and $p_y$. For the food-stamp analysis we write $f$ for food and $o$ for "all other goods", both measured in dollars of spending, so each costs \$1 per unit.

## 6.2 Cash versus food stamps: a policy test with budget lines

### The two budget sets

Take a household with income \$1,000 a month. It splits spending between food $f$ and all other goods $o$, each priced at \$1 per unit, so the original budget line is $f + o = 1000$. The government now gives \$500 in one of two forms.

**A cash grant** raises income to \$1,500. The budget line shifts outward, parallel to itself:

$$
f + o \le 1500 .
$$

**A food-stamp grant** (today a debit card) gives \$500 that can be spent only on food. The household still has its own \$1,000 in cash. Spending on other goods can use only that cash, so $o \le 1000$, while total spending cannot exceed \$1,500. The budget set is

$$
f + o \le 1500 \quad\text{and}\quad o \le 1000 .
$$

The second condition cuts a corner off the cash budget set. The boundary of the food-stamp set is a horizontal segment at $o = 1000$ from $f = 0$ to $f = 500$, then the downward-sloping line $f + o = 1500$ from $f = 500$ onward. It has a **kink** at the bundle $(f, o) = (500, 1000)$. The lecture explains why the kink sits there: a family that would spend at least \$500 on food anyway loses nothing, because "your budget is fungible". Money can be moved around inside a budget. Only families that want to buy less than \$500 of food are limited.

> **Key idea: the stamp budget set is a subset of the cash budget set**
>
> Every bundle affordable with food stamps is affordable with the same-sized cash grant. Cash additionally allows the bundles with $f < 500$ and $o > 1000$. The two sets coincide on the part of the line with $f \ge 500$.

### Who is affected? Two kinds of family

The lecture compares two households with the same original budget line. Person $x$ cares little about food: before any grant, $x$ spends \$400 on food and \$600 on other goods. Person $y$ cares a great deal about food: \$900 on food, \$100 on other goods.

With the cash grant, the lecture has $x$ keep food at \$400 and put the whole extra \$500 into other goods (bundle \$400 food, \$1,100 other). Person $y$ takes \$300 of the grant as extra food and \$200 as extra other goods (bundle \$1,200 food, \$300 other). Now switch to stamps.

- Person $y$ already buys more than \$500 of food, so the cash choice lies on the part of the budget line that stamps leave intact. The stamp budget set still contains it, and it is still the best bundle available. For $y$, stamps and cash are the same.
- Person $x$'s cash choice has only \$400 of food, which is below \$500. It is not affordable with stamps. The best $x$ can do is the kink, (\$500 food, \$1,000 other). Because $x$ turned down that bundle when it was available (under cash), $x$ is strictly worse off. The lecturer calls this **revealed preference**: a bundle that was affordable and rejected must be worth less than the bundle chosen.

This can be said without indifference curves. If the cash choice is not available with stamps, and the cash optimum is unique, then stamps are strictly worse. If the cash choice is still available, the stamp optimum equals the cash optimum. So the second part of the lecture's conclusion is a theorem.

> **Theorem 6.1 (in-kind versus cash)**
>
> Let a consumer face a cash grant of size $G$ and, alternatively, an in-kind grant of the same size $G$ usable only on food. Assume the consumer prefers more of each good (so the whole budget is spent) and that utility is continuous (so a best bundle exists in each budget set, because each set is closed and bounded). Then (a) no consumer is strictly better off with the in-kind grant, and (b) the consumer is equally well off under both grants if and only if some cash-optimal bundle spends at least $G$ on food.

**Proof.** (a) The in-kind budget set is contained in the cash budget set (shown above). Whatever bundle the consumer chooses with stamps was also available with cash, so cash utility is at least stamp utility.

(b) Suppose a cash-optimal bundle spends at least $G$ on food. It lies in the in-kind set too, and since the in-kind set is smaller, the same bundle is optimal there: equal utility. Conversely, suppose no cash-optimal bundle spends at least $G$ on food. A cash-optimal bundle spends the whole budget of $M + G$ dollars (where $M$ is the household's own income), so it is in the in-kind set exactly when its spending on other goods is at most $M$, that is, when it spends at least $G$ on food. So no cash-optimal bundle is in the in-kind set. Every bundle of the in-kind set is then strictly worse than the cash maximum. In particular the best in-kind bundle, which exists by continuity, is strictly worse, so the in-kind maximum is strictly lower. ∎

Problem Set 3 asks for exactly these facts: draw an individual who is indifferent between cash and stamps (that is $y$), one who strictly prefers cash ($x$), and answer whether anyone strictly prefers stamps. Part (a) of the theorem answers "no".

<!-- visual:f6-1 -->

The figure draws the two budget lines for a \$1,000 household. The dashed straight line is the cash budget line; the solid line with a kink is the food-stamp budget line. Notice the shaded wedge: it is exactly the set of bundles that cash allows and stamps do not.

### Worked example with real numbers

Indifference curves in the lecture are drawn by hand, so the bundles are only illustrative. To get exact numbers we need utility functions. Here are two that reproduce the lecture's choices for $x$ and, in spirit, for $y$. These are author-chosen functions, not the lecture's.

> **Worked example 6.1: a family that is made worse off by stamps, and by how much**
>
> Person $x$ has utility $u = o + 400\ln f$ (food $f$ and other goods $o$, both in dollars). The marginal utility of other goods is 1 and of food is $400/f$, so at an interior optimum with both prices equal to 1, $400/f = 1$ and $f = 400$, whatever the income.
>
> Before the grant ($I = 1000$): $f = 400$, $o = 600$. With a \$500 cash grant ($I = 1500$): still $f = 400$, now $o = 1100$ (this is the lecture's person $x$). Utility with cash: $1100 + 400\ln 400 = 3496.59$.
>
> With \$500 of stamps the food level 400 is not allowed: $o \le 1000$ forces $f \ge 500$. Along the budget boundary with $f \ge 500$ utility is $1500 - f + 400\ln f$, which decreases for $f > 400$, so the best choice is the kink $f = 500$, $o = 1000$. Utility with stamps: $1000 + 400\ln 500 = 3485.84$.
>
> The loss is $3496.59 - 3485.84 = 10.74$. Utility here is measured in dollars of other goods, so this is a dollar number. Which cash grant $G$ would make $x$ exactly as well off as with \$500 of stamps? With a grant $G$ we get $u = (600 + G) + 400\ln 400 = 3485.84$, so $G = 489.26$. The stamps are worth \$489.26 to $x$ although they cost the government \$500: \$10.74 is wasted.
>
> Person $y$, with $u = f^{0.9}o^{0.1}$, spends 90% of income on food: \$900 now, \$1,350 with a cash grant. That is above \$500, so $y$ is unaffected by stamps.

### Why do it? And how would you measure the cost?

If stamps never help the recipient, why does a government spend billions on them? The lecture's answer is blunt: **paternalism**. If the vertical axis were not "other goods" but a good the taxpayer disapproves of, the government may prefer to force the money towards food. Stamps make type-$x$ households worse off by their own judgement; society may judge them better off. The lecture does not claim that this is right or wrong: it says that the size of the cost is an empirical question.

How large is it? If every recipient looked like $y$, stamps would cost nothing and also achieve nothing, because cash would produce the same food spending. The more recipients look like $x$, the bigger the welfare cost. The lecture suggests two tests. One is to observe whether stamp recipients spend more on food than the stamp value. If they do, the constraint is not binding for them, and they behave like $y$. The other is an experiment: swap stamps for cash, or cash for stamps, and watch behaviour. The lecture reports that about 15% extra is spent on food under stamps than under cash. We repeat it as the lecture's number, not as our own estimate. The professor also stresses that one needs to know what recipients buy instead of food: clothes would worry us less than something the public disapproves of.

> **Warning: bunching at the kink is not proof of a binding constraint**
>
> A household that spends exactly the stamp value on food is at the kink. It may be a type-$x$ household forced there, or a type-$y$ household that would have chosen that very amount. Spending strictly above the stamp value shows the constraint is slack. Spending exactly at it does not show it binds.

<!-- visual:i6-1 -->

The interactive lets you change the stamp amount and how much the household likes food, and watches the kink move. Try the grant at \$500 with the food-loving household: nothing changes. Then reduce the household's taste for food and watch the optimum stick to the kink while the welfare loss grows.

### Comparing policies with indifference curves

The food-stamp example is a template for **policy comparison**. To compare two policies for one consumer, (1) draw the budget set each policy creates, (2) find the optimum in each, (3) rank the optima by indifference curves, or by revealed preference when you cannot see the curves. Two cautions. This ranks policies by the *consumer's own* preferences, which is why the paternalist can disagree. And it compares one consumer at a time. Adding up gains and losses across families needs a further principle, which the course takes up when it discusses efficiency and equity.

## 6.3 From utility maximisation to a demand curve

### The problem

Chapter 5 found one best bundle for one set of prices and one income. A **demand curve** wants more: how does the best bundle change as the price of a single good moves, with everything else held fixed? The lecture's answer is plain. A demand curve is a record of repeated utility maximisation. Maximise at one price, record the quantity. Change the price, maximise again, record again.

### The lecture's example, step by step

Your parents give you \$96 to spend on movies at \$8 and pizzas at \$16. Your utility is $u = \sqrt{xy}$ with $x$ movies and $y$ pizzas. The budget line is $p_x x + p_y y = I$.

At an interior optimum the marginal rate of substitution equals the price ratio. Chapter 4 found $MRS = -y/x$ for this utility function, so tangency says

$$
\frac{y}{x} = \frac{p_x}{p_y} \quad\Longrightarrow\quad y = \frac{p_x}{p_y}\,x .
$$

Substitute into the budget constraint: $p_x x + p_y\cdot\frac{p_x}{p_y}x = 2p_x x = I$. Therefore

$$
x^\ast = \frac{I}{2p_x}, \qquad y^\ast = \frac{I}{2p_y} .
$$

The consumer spends exactly half of income on each good. (Sanity check: at $p_x = 8$, $p_y = 16$, $I = 96$: $x^\ast = 96/16 = 6$ and $y^\ast = 96/32 = 3$, the lecture's point $A$. Cost $8\cdot 6 + 16\cdot 3 = 96$. MRS $= -3/6 = -1/2$, and the price ratio is $8/16 = 1/2$.)

Now let the price of movies change.

| Price of movies | Budget line slope | Movies $x^\ast = 48/p_x$ | Pizzas $y^\ast = 3$ | Spending check |
|---|---|---|---|---|
| \$6 | $-3/8$ | 8 | 3 | $6\cdot 8 + 16\cdot 3 = 96$ |
| \$8 | $-1/2$ | 6 | 3 | $8\cdot 6 + 16\cdot 3 = 96$ |
| \$12 | $-3/4$ | 4 | 3 | $12\cdot 4 + 16\cdot 3 = 96$ |

The lecture checks the \$12 case: MRS $= -3/4$ equals the new price ratio, and the whole \$96 is spent. The three price-quantity pairs (\$12, 4), (\$8, 6) and (\$6, 8) are three points on the demand curve for movies. Joining *all* such points gives the curve $x = 48/p_x$.

### Two curves with two jobs

The bundles in the first panel of the figure below form a horizontal row at $y = 3$. The line through them, drawn in the quantity space of the two goods, is the **price-consumption curve**: the path of the optimal bundle as one price varies and income and the other price stay fixed. The second panel re-plots the same movie quantities against the price of movies. That second picture is the **demand curve**. The two panels contain the same information in different coordinates: the first shows bundles and budget lines, the second shows price against quantity.

<!-- visual:f6-2 -->

Look at the top panel first. Each budget line pivots around the pizza intercept (the number of pizzas you could afford with all \$96 is 6 whatever the movie price), and the optimal bundles slide along a horizontal line. Then follow the dashed drop lines to the lower panel, where each bundle becomes a point at height equal to the movie price.

### A general formula

The same steps work whenever utility is $u = x^{a}y^{1-a}$ with $0 < a < 1$ (a Cobb–Douglas function; the lecture's case is $a = 1/2$). The result is

$$
x^\ast = a\,\frac{I}{p_x}, \qquad y^\ast = (1-a)\,\frac{I}{p_y} .
$$

Each good takes a fixed share of income, $a$ and $1-a$. Problem Set 3's Xiaoyu has $U = 4\ln S + 6\ln C$. This is a monotone transformation of $S^{0.4}C^{0.6}$, so it has the same preferences with $a = 0.4$: software gets 40% of income, clothes 60%, and her demand for software is $S = 0.4\,I/p_S$ (the problem set writes this as $\frac{2}{5}\frac{I}{p_S}$). The own-price elasticity of this demand is $-1$ everywhere: raise the price by 1% and the quantity falls by 1%, so spending stays constant.

### Moving along a demand curve versus shifting it

A change in the price of movies moves you *along* the movie demand curve. A change in something else, such as income, moves the curve itself. The lecture says exactly this when it moves from price to income: "demand curves themselves can also shift". The next section studies the shift.

### A special feature of this example

In this example pizza demand does not respond to the price of movies: pizzas stay at 3 whatever $p_x$ is. The lecture flags that this is special. With this utility function the cross-price effect is zero, but in general a change in one price changes the demand for other goods. Do not read "the price of movies does not affect pizza" as a general lesson. It is a consequence of the exact $\sqrt{xy}$ form: the spending on pizzas is always half of income, so when the movie price changes, pizza spending cannot.

## 6.4 Changing income: the income expansion path and the Engel curve

### Income moves the budget line, not its slope

Hold both prices fixed and change income. The budget line shifts parallel to itself: its slope $-p_x/p_y$ does not change, only its distance from the origin. The lecture runs the movie-and-pizza example with three incomes, still at $p_x = 8$ and $p_y = 16$:

| Income $I$ | Largest number of movies | Largest number of pizzas | Optimal bundle $(x, y)$ |
|---|---|---|---|
| \$64 | 8 | 4 | (4, 2) |
| \$96 | 12 | 6 | (6, 3) |
| \$128 | 16 | 8 | (8, 4) |

These come from the demand formulas $x^\ast = I/(2p_x) = I/16$ and $y^\ast = I/(2p_y) = I/32$ of Section 6.3. At \$96 you are at the lecture's point $A$ with 6 movies and 3 pizzas; with \$128 you move to point $B$, 8 movies and 4 pizzas; with \$64 you move to point $C$, 4 movies and 2 pizzas. You are richer and you buy more of both.

The line through $C$, $A$ and $B$ is the **income expansion path** (also called the income-consumption curve): the optimal bundles as income varies, prices fixed. Here it is the straight line $y = x/2$ through the origin, because each good always takes half of income.

### Three pictures from one calculation

The lecture draws three stacked diagrams.

1. The bundle diagram: three parallel budget lines and the three tangency points.
2. The demand diagram: price of movies against quantity of movies. At a price of \$8, the three incomes give three points (4, 6, 8 movies) on three *different* demand curves. A rise in income shifts the demand curve for movies to the right. So income is a **demand shifter**: the demand curve itself moves.
3. The **Engel curve**: income against quantity of movies, prices fixed.

> **Definition (Engel curve).** The Engel curve of a good shows the quantity demanded of that good as a function of income, holding all prices fixed. The lecture plots income on the vertical axis and quantity on the horizontal axis.

The Engel curve is not a demand curve, since demand curves relate price to quantity. The lecturer adds that the name is Engel, not Engels: it is not the Engels of Marx. For the movie example, $x = I/16$ becomes $I = 16x$, a straight line through the origin with slope 16 (dollars per movie): each extra \$16 buys one extra movie, and because the line passes through the origin, quantity is proportional to income, so the income elasticity (next paragraph) will turn out to be exactly 1.

<!-- visual:f6-3 -->

Read the figure from the top down. The upper panel shows budget lines and the income expansion path. The middle panel shows demand curves for movies at each income. The bottom panel is the Engel curve. All three come from the same three optimal bundles.

### Income elasticity of demand

Chapter 3 measured how demand responds to price. The lecture defines the parallel concept for income. The **income elasticity of demand** is the percentage change in quantity per percentage change in income, with prices held fixed. The lecture writes it with the Greek letter gamma. We use $\gamma$:

$$
\gamma = \frac{\Delta Q / Q}{\Delta I / I} \;\longrightarrow\; \gamma = \frac{dQ}{dI}\cdot\frac{I}{Q} \quad\text{(for small changes).}
$$

Like price elasticities, income elasticities are *local*: they can change from point to point along an Engel curve. For $x = I/16$: $dx/dI = 1/16$ and $I/x = 16$, so $\gamma = 1$ at every income. A 10% rise in income raises movies by 10%. The same holds for pizzas.

The sign and size of $\gamma$ sort goods into classes. These are the lecture's definitions.

| Value of $\gamma$ | Name | Meaning |
|---|---|---|
| $\gamma > 0$ | **normal good** | you buy more as income rises (the Engel curve slopes upward) |
| $\gamma < 0$ | **inferior good** | you buy *less* as income rises (the Engel curve slopes downward) |
| $0 < \gamma < 1$ | **necessity** (a normal good) | quantity rises less than in proportion to income |
| $\gamma > 1$ | **luxury** (a normal good) | quantity rises more than in proportion to income |
| $\gamma = 0$ | no standard name | the lecturer calls it "income inelastic" and notes it lies between normal and inferior |

The lecture's examples: food is a necessity (double your income and you eat more, but not twice as much), fancy cars a luxury, and canned food or potatoes inferior goods. Of an inferior good the lecturer says "more is always better": nobody dislikes the good, but as you get richer you would *rather have something else*. The classification also depends on the person and on how finely a good is defined: clothing is partly a necessity and partly a luxury.

> **Worked example 6.2: a flat Engel curve for food, a luxury for other goods**
>
> Return to the family $x$ of Section 6.2 with utility $u = o + 400\ln f$ and prices \$1. At any income $I \ge 400$ the optimal food spending is $f = 400$ (the marginal utilities satisfy $400/f = 1$ whatever $I$) and other goods get the rest, $o = I - 400$.
>
> Food: the Engel curve is flat, $df/dI = 0$, so $\gamma_f = 0$. Other goods: $do/dI = 1$, and $\gamma_o = \dfrac{I}{I - 400}$. At $I = 1000$ this is $1000/600 = 1.67$, a luxury. At $I = 1500$ it is $1500/1100 = 1.36$, still above 1 but falling. Check the budget: if $I$ rises 10%, from \$1,000 to \$1,100, other goods rise from 600 to 700, a rise of 16.7%, equal to $\gamma_o \times 10\% = 16.7\%$.
>
> This preference is the boundary case of a necessity: income beyond \$400 does not raise food spending at all. Strictly, by the table above $\gamma_f = 0$ is not a necessity (that needs $0 < \gamma < 1$); it is the limit that necessities approach as their income elasticity falls towards 0. Real Engel curves for food slope upward gently, but the flat curve is a useful limiting case, and it is the reason person $x$ in Section 6.2 behaves as he does when given a grant.

### An inferior good, with a full model

All the examples so far have normal goods. For an inferior good we need preferences in which a richer household would rather replace the good. Here is a small model in the spirit of the staple-food story that Section 6.6 uses. It is our own illustration (author-built), not an example from the lecture.

> **Worked example 6.3: rice and meat with a calorie floor**
>
> A household buys rice $x$ and meat $y$. Each unit of rice gives 3 units of calories and each unit of meat gives 1 unit. The household needs at least 9 units of calories. Utility counts meat (the tasty good) and punishes a calorie shortfall heavily:
>
> $u(x, y) = y + 100\min(0,\; 3x + y - 9)$.
>
> The second term is zero when calories reach the floor and large and negative when they do not. Prices: rice \$1, meat \$2 per unit. Income $I$ with $3 \le I \le 18$ (\$3 meets the floor with rice alone; \$18 meets it with meat alone).
>
> Why the floor binds exactly: compare what one dollar buys. *Above* the floor, a dollar of meat adds $0.5$ to utility and a dollar of rice adds nothing, so the household moves money from rice to meat. Each such dollar lowers calories by $3 - 0.5 = 2.5$ units, so it keeps doing this until calories are back down to 9. *Below* the floor, a dollar of rice supplies 3 calorie units, worth $100 \times 3 = 300$ in utility, while a dollar of meat is worth only $0.5 + 100 \times 0.5 = 50.5$ (half a unit of meat plus half a calorie unit). So the household moves money from meat to rice until calories are back up to 9. Therefore the household chooses the bundle that meets both $3x + y = 9$ and the budget $x + 2y = I$. From the first, $x = (9 - y)/3$. Substituting: $(9 - y)/3 + 2y = I$, i.e. $3 + \tfrac53 y = I$, so
>
> $y = 0.6\,(I - 3)$, and $x = 3 - 0.2\,(I - 3) = 3.6 - 0.2\,I$.
>
> At $I = 7$: $y = 2.4$ and $x = 2.2$. Check the budget: $2.2 + 2(2.4) = 7$. Check calories: $3(2.2) + 2.4 = 9$.
>
> The Engel curve for rice, $x = 3.6 - 0.2I$, has a **negative slope**. Rice is an inferior good: the household replaces rice with meat as it gets richer. The income elasticity at $I = 7$ is $\gamma = (-0.2)(7)/2.2 = -0.64$. The reason is exactly the lecture's: a richer household buys meat because it prefers it, and meat supplies calories too, so less rice is needed.
>
> Limitation: this utility is not strictly increasing in rice (once calories are met, extra rice adds nothing). That is fine for the purpose of the example; the lecture's other examples use the standard "more is better" preferences.

## 6.5 Two effects inside every price change

### What question is being asked

A price rise does two things at once, and the demand curve only shows the sum. The lecture's intuition is that when the price of a good goes up, "two things happen". First, at the new price ratio you might want to change your bundle: the good is now relatively expensive, and you shift away from it. Second, you are effectively poorer: the same income buys less. The goal is to separate the two so that each can be studied.

### Definitions

> **Definition (substitution effect and income effect).** Start at the original optimum $a$ (prices $p^0$, income $I$) and let the price of good $x$ change to give new prices $p^1$ and the new optimum $c$.
>
> The **substitution effect** is the change in the quantity of the good when the price changes and utility is held at its original level $\bar u = u(a)$. The bundle chosen in that imaginary situation is the **compensated bundle** $b$ (it is called $h$ in the proof below).
>
> The **income effect** is the remaining change, from $b$ to $c$: what happens when prices are held at their new values and income moves from the compensating level back to the actual level.
>
> The **total effect** of the price change is $c - a$, and
>
> $c - a = (b - a) + (c - b)$ (total = substitution + income).

The lecture states the income effect "holding prices constant": it is the change in quantity demanded from a change in income, which is the Engel-curve response of Section 6.4. The substitution effect holds *utility* constant. The identity above is exact for the changes, and with demand written $x(p, I)$ it says the total change splits into the two terms.

### The graphical recipe

The lecture shows the construction with the movie example at prices that go from $(8, 16)$ to $(12, 16)$ and income \$96. Follow the points $a$, $b$, $c$.

1. **Point $a$** is the original optimum on budget line $BC_1$: 6 movies and 3 pizzas.
2. **Point $c$** is the new optimum on budget line $BC_2$ (price of movies \$12): 4 movies and 3 pizzas.
3. **Budget line $BC_3$** is an imaginary line with the *new price ratio* (parallel to $BC_2$) that is *tangent to the original indifference curve*. It never existed in reality. The tangency point is $b$.
4. The movement $a \to b$ is the substitution effect. It happens on one indifference curve, so utility does not change.
5. The movement $b \to c$ is the income effect: a parallel shift of the budget line (prices fixed at their new values) from $BC_3$ down to $BC_2$.

<!-- visual:f6-4 -->

> **Worked example 6.4: the lecture's decomposition with exact numbers**
>
> Utility $u = \sqrt{xy}$, $p_y = 16$, income $I = 96$, price of movies rising from 8 to 12.
>
> **Step 1: original utility.** At $a = (6, 3)$: $\bar u = \sqrt{18} = 4.243$.
>
> **Step 2: the compensated bundle $b$.** It lies on the curve $xy = 18$ and satisfies the tangency condition at the new prices, $y/x = p_x/p_y = 12/16$, so $y = 0.75x$. Substituting: $0.75x^2 = 18$, $x^2 = 24$, so $x_b = \sqrt{24} = 4.899$ and $y_b = 3.674$. (The lecture reads this point off its figure as 4.89.) Check: $x_b y_b = 4.899 \times 3.674 = 18.0$.
>
> **Step 3: the income that supports $b$.** Cost at the new prices: $12(4.899) + 16(3.674) = 58.79 + 58.79 = 117.58$. So to keep the household as happy at the new prices it would need \$117.58, which is \$21.58 more than \$96. That is the "compensation".
>
> **Step 4: the effects on movies.** Substitution effect: $4.899 - 6 = -1.101$ (the lecture rounds to $-1.11$ using 4.89). Income effect: $4 - 4.899 = -0.899$. Total: $-1.101 - 0.899 = -2$, the same as $4 - 6$.
>
> **Step 5: the effects on pizzas.** Substitution: $3.674 - 3 = +0.674$. The household *substitutes towards* pizza. Income effect: $3 - 3.674 = -0.674$. Total $0$, as in Section 6.3.
>
> Pizza demand did not move in total, but behind that there were two opposite forces of equal size. That is why "no cross-price effect" in Section 6.3 is special: it is a cancellation, not an absence.
>
> The income effect on movies is negative: income fell (from the compensating level to the actual one) and movies are normal, so fewer are bought. The lecture adds that this illustrates a normal good: "as your income fell, moving from point $b$ to $c$, you consumed less of it."

A shortcut for this utility function. For $u = \sqrt{xy}$ the compensated demands have the closed form $x_b = \bar u\sqrt{p_y/p_x}$ and $y_b = \bar u\sqrt{p_x/p_y}$, as the tangency calculation above shows.

<!-- visual:i6-2 -->

The interactive lets you move the price of movies and the income and watch $a$, $b$ and $c$ move together. Check the readouts: the three effects always add up, and the substitution effect on the good whose price rose is never positive.

### The substitution effect always points the same way

The lecture says: "Substitution effects are always negative." Precisely, it is never positive. There are two arguments. The lecture gives a graphical one and a marginal-utility one. Here is a third that needs no calculus and no curve shapes, only the definition.

> **Theorem 6.2 (compensated law of demand)**
>
> Suppose there is at least one good of which more always makes the consumer strictly better off (so leftover money is never wasted). Let $a$ be an optimum at prices $p^0$ and income $I$, with utility $\bar u$. Let $h$ be a cheapest bundle at prices $p^1$ that gives utility at least $\bar u$ (the compensated bundle). Then
>
> $(p^1 - p^0)\cdot(h - a) \le 0$.
>
> In particular, if only the price of good $x$ changes from $p_x^0$ to $p_x^1$, then $(p_x^1 - p_x^0)(h_x - a_x) \le 0$: a price rise never raises the quantity bought under compensation.

**Proof.** The dot product is the sum over goods of price times quantity.

(i) $h$ is the cheapest bundle at prices $p^1$ with utility at least $\bar u$. The bundle $a$ has utility $\bar u$, so it is among the candidates, and $p^1\cdot h \le p^1\cdot a$.

(ii) $a$ is the cheapest bundle at prices $p^0$ with utility at least $\bar u$. Suppose not: some bundle $z$ with $u(z) \ge \bar u$ costs strictly less than $a$ at $p^0$. Since $a$ costs at most $I$, $z$ leaves some money unspent. Spending the leftover on more of the good that always raises utility gives a bundle strictly better than $z$, hence strictly better than $a$, and affordable at $p^0$. That contradicts the optimality of $a$. So $p^0\cdot a \le p^0\cdot h$ (because $h$ also has utility at least $\bar u$).

Add the two inequalities: $p^1\cdot h + p^0\cdot a \le p^1\cdot a + p^0\cdot h$. Move every term to the left: $p^1\cdot h - p^1\cdot a - p^0\cdot h + p^0\cdot a \le 0$, which is $(p^1 - p^0)\cdot(h - a) \le 0$. If only good $x$'s price differs, every term except the $x$-term is zero. ∎

The hypothesis is mild, and the proof only uses it at bundles with utility at least $\bar u$. It holds for the utility functions of this chapter: for the quasi-linear ones (more of "other goods" is always better), for Cobb–Douglas at every bundle with positive utility, and for the rice-and-meat model of Section 6.4, where more meat is always better even though extra rice beyond the calorie floor is not. The cheapest bundle $h$ is the same as the tangency point $b$ of the graphical recipe: the compensated budget line $BC_3$ is the lowest line with the new slope that still reaches the original indifference curve.

Numerical check with Worked example 6.4: $(12 - 8)(4.899 - 6) = 4 \times (-1.101) = -4.40 \le 0$. For the pizza term the price did not change, so it contributes zero.

The theorem rests on the cheapest-bundle idea. It says nothing about the *income* effect, which has no such sign guarantee.

### The sign of the income effect

The lecture states that the sign of the income effect is ambiguous because "it depends on if it's a normal or an inferior good". In the movie example the compensating budget is bigger than the actual one, so the income effect for a price *rise* is the effect of *losing* income. For a normal good, less income means less of the good. For an inferior good, less income means *more*. Summary for a price rise:

| Type of good | Substitution effect | Income effect | Total | Demand curve |
|---|---|---|---|---|
| normal | negative | negative (reinforces) | negative | slopes down |
| inferior | negative | positive (opposes) | ambiguous | down if substitution wins; up if income wins |

The lecture also connects this to Chapter 3. Own-price elasticity of demand is shaped by two things: how readily you substitute away, and how much poorer the price rise makes you. The next section takes up the case in which the second force wins.

### Beyond the course: how big is the income effect?

For the Cobb–Douglas utility $u = x^a y^{1-a}$ the split has a clean form. Suppose the price of $x$ is multiplied by $k$. Total: $x^\ast = aI/p_x$ is multiplied by $1/k$. Compensated: tangency gives $y = \frac{(1-a)p_x}{a p_y}x$, so $\bar u = x^{a}y^{1-a} = x\left[\frac{(1-a)p_x}{a p_y}\right]^{1-a}$ and $x_h = \bar u\left[\frac{a p_y}{(1-a)p_x}\right]^{1-a}$. This is proportional to $p_x^{-(1-a)}$. At the old price the same formula gives back the original quantity $x^\ast$ (the original optimum is itself the cheapest way to reach $\bar u$ at the old prices), so the compensated quantity is $k^{-(1-a)}$ times the original quantity. The income effect supplies the remaining factor $k^{-a}$.

In logarithms the total change $-\ln k$ splits into a substitution part $-(1-a)\ln k$ and an income part $-a\ln k$. The income effect's share of the change is the budget share $a$ of the good. Check with the movie example: $a = 1/2$, $k = 1.5$. Substitution factor $1.5^{-1/2} = 0.8165$, so $6 \times 0.8165 = 4.899$ ✓. Income factor $0.8165$, so $4.899 \times 0.8165 = 4.000$ ✓. The principle reaches beyond Cobb–Douglas: for a given income elasticity, the income effect is large when the good takes a large part of the budget. That will matter in the next section.

## 6.6 When the income effect wins: inferior and Giffen goods

### Why demand curves usually slope down

For a normal good both effects push the quantity down when the price rises, so the demand curve slopes down for certain. For an inferior good they conflict. The lecture asks what happens "if the income effect were the stronger of the two". The answer, in theory, is that the quantity could rise when the price rises.

> **Definition (Giffen good).** A **Giffen good** is a good whose quantity demanded rises when its own price rises. For this to happen the good must be inferior, and its (positive) income effect must be larger than the (negative) substitution effect.

The lecturer calls it a "wrong sign, wrong slope demand curve" and notes that the so-called law of demand ("demand curves always slope down") is therefore not literally universal. The name is from the nineteenth-century British journalist Robert Giffen, to whom the supplementary textbook credits the idea. Three facts follow from Section 6.5.

- Every Giffen good is inferior, because a normal good's two effects agree.
- Not every inferior good is Giffen: the income effect must beat the substitution effect, and usually it does not.
- The own-price elasticity of a Giffen good is positive.

Problem Set 3 gives a short version of the first fact. Take demand $q = p^{\alpha}f(I)$, where $f$ is unknown. The elasticity is $\partial q/\partial p \cdot p/q = \alpha p^{\alpha}f/(p^{\alpha}f) = \alpha$, independent of income. If $\alpha > 0$ the good is Giffen. The substitution effect is nonpositive (Theorem 6.2), yet the total effect is positive, so the income effect must be positive, which means the good is inferior. If $\alpha < 0$ the good need not be Giffen, and it might still be inferior.

### A Giffen good in the rice-and-meat model

Take the model of Worked example 6.3 again: rice at price $p_x$, meat at price 2, calorie floor 9, income $I$. We solved it at $p_x = 1$. Repeat for a general rice price. The dollar comparison of Worked example 6.3 still works above the floor (rice adds nothing, meat adds 0.5 per dollar). Below the floor a dollar of rice is now worth $300/p_x$ and a dollar of meat still $50.5$, so the floor binds as long as $300/p_x > 50.5$, that is $p_x < 600/101 \approx 5.94$. In that range $3x + y = 9$ and $p_x x + 2y = I$. From the first, $x = (9 - y)/3$. Substituting and solving gives

$$
y = \frac{I - 3p_x}{2 - p_x/3}, \qquad x = \frac{18 - I}{6 - p_x},
$$

valid when $3p_x \le I \le 18$ (so that $y \ge 0$ and $x \ge 0$) and $p_x < 600/101$. For a rice price just below 6 the formulas would still give nonnegative numbers, but they are no longer the household's choice: rice and meat then cost almost the same per calorie, and the household prefers a small calorie shortfall in exchange for more meat. (The step to $x$: $x = 3 - \frac{I - 3p_x}{6 - p_x} = \frac{18 - 3p_x - I + 3p_x}{6 - p_x}$.) Two derivatives tell the story, with $I < 18$:

$$
\frac{\partial x}{\partial I} = -\frac{1}{6 - p_x} < 0, \qquad \frac{\partial x}{\partial p_x} = \frac{18 - I}{(6 - p_x)^2} > 0 .
$$

Rice is inferior everywhere in this range *and* its demand rises with its own price: it is a Giffen good. Take $I = 7$, so $x = 11/(6 - p_x)$:

| Rice price $p_x$ | Rice $x$ | Meat $y$ | Spending |
|---|---|---|---|
| 0.5 | 2.000 | 3.000 | $0.5(2) + 2(3) = 7$ |
| 1.0 | 2.200 | 2.400 | $2.2 + 4.8 = 7$ |
| 1.2 | 2.292 | 2.125 | $2.75 + 4.25 = 7$ |
| 2.0 | 2.750 | 0.750 | $5.5 + 1.5 = 7$ |

As rice gets more expensive the household eats more of it and less meat.

> **Worked example 6.5: decomposing the Giffen price rise from \$1.00 to \$1.20**
>
> Original bundle $a = (2.2, 2.4)$, original utility $\bar u = 2.4$ (the meat quantity, since the floor is met). New actual bundle $c = (2.292, 2.125)$.
>
> *Compensated bundle.* The cheapest bundle at $p = (1.2, 2)$ that yields utility at least 2.4 needs meat 2.4 and calories exactly 9, so rice is $(9 - 2.4)/3 = 2.2$. It costs $1.2(2.2) + 2(2.4) = 7.44$, so the compensation is \$0.44. Thus $b = (2.2, 2.4)$.
>
> *Effects on rice.* Substitution: $2.2 - 2.2 = 0$. Income: $2.292 - 2.2 = +0.092$ (exactly $11/120$). Total: $+0.092$. The income effect is positive and larger than the (zero) substitution effect.
>
> The substitution effect is exactly zero here, because the calorie requirement leaves no scope for swapping rice for meat at constant utility. The theorem allows "less than or equal to zero", and this is the equality case. In a model with smoother preferences the substitution effect would be a small negative number and the income effect would have to be larger than it; the story is the same.
>
> *Why the income effect is so large.* Rice is the household's main purchase. Price up by \$0.20 per unit on 2.2 units is a \$0.44 loss of purchasing power out of \$7, and the household cuts meat (the preferred good) to protect the calorie floor. It cannot afford to economise on rice. This matches the budget-share point of Section 6.5.

<!-- visual:f6-5 -->

The figure shows rice demand $x = 11/(6 - p_x)$ rising from 2 at \$0.50 to 3 at \$2.33, where the household has just enough income to meet the floor with rice alone. It is an upward-sloping demand curve, in a single household with fixed income and fixed meat price.

### Do Giffen goods exist?

The lecturer's own answer, as of the course, was sceptical: "there's no evidence such goods exist", but it is "a nice theoretical concept to build your understanding of income versus substitution effects". The supplementary textbook (Rittenberg and Tregarthen) reviews the evidence.

- The classic example, the potato during the Irish famine of 1845 to 1849, has been refuted by later empirical work, partly because potatoes were not more available and the price may not have risen at all.
- A study by Robert Jensen and Nolan Miller reports that rice for the poorest households in southern China, and noodles in northern China, behave as Giffen goods: in their estimates a 10% rise in the price of rice raised rice consumption by 10.4% among the poorest households. Wealthier households there treat rice as inferior but not Giffen.
- A study by David McKenzie found tortillas in Mexico to be inferior but not Giffen, possibly because the poor of Mexico have more substitutes.

These are results reported in the supplementary textbook; treat them as one text's account of a debated literature. The pattern they illustrate matches our model: the likely Giffen good is a cheap staple that takes a large share of a poor household's budget, with a tastier but more expensive alternative.

## 6.7 From one demand curve to the market

Everything so far describes one consumer. A market is many consumers who face the same price. The **market demand curve** gives, at each price, the total quantity all consumers want. At each price, add up the quantities. Graphically, with price on the vertical axis, that is adding along the horizontal axis, which the textbook calls **summing horizontally**.

$$
Q_{\text{market}}(p) = Q_1(p) + Q_2(p) + \cdots + Q_n(p).
$$

The supplementary textbook's example has three apple buyers. At \$2 per pound they demand 5, 3 and 8 pounds, so the market demands 16 pounds.

> **Worked example 6.6: adding two different demand curves**
>
> Consumer A is the movie-goer of Section 6.3: $Q_A(p) = 48/p$. Consumer B has a different taste, $u = o + 20x - x^2/2$ with other goods $o$ at price 1 and income \$200. At an interior optimum the marginal utility of a movie, $20 - x$, equals its price, so $Q_B(p) = 20 - p$ for $p \le 20$. At $p > 20$ the household would want a negative quantity, so $Q_B = 0$. (Check the budget: spending $p(20 - p)$ is at most \$100 at $p = 10$, below \$200.)
>
> Market demand: $Q(p) = 48/p + \max(0,\, 20 - p)$.
>
> | Price | $Q_A$ | $Q_B$ | Market $Q$ |
> |---|---|---|---|
> | \$6 | 8 | 14 | 22 |
> | \$8 | 6 | 12 | 18 |
> | \$12 | 4 | 8 | 12 |
> | \$16 | 3 | 4 | 7 |
> | \$24 | 2 | 0 | 2 |
>
> At prices above \$20 only A is in the market. The market curve has a kink at $p = 20$ where B drops out.
>
> *Reading in the other direction.* At what price is the market quantity 12? Solve $48/p + 20 - p = 12$: multiplying by $p$ gives $48 + 8p - p^2 = 0$, i.e. $p^2 - 8p - 48 = 0$, so $p = (8 + \sqrt{256})/2 = 12$ (the other root is negative). Check: $48/12 + 8 = 12$ ✓.

<!-- visual:f6-6 -->

Two warnings. First, add *quantities* at a common price, not prices at a common quantity. Adding prices has no meaning here. Second, the sum assumes every consumer takes the market price as given and that one person's demand does not depend on what others buy. When each individual curve slopes down, the market curve slopes down. The sum of individual curves also keeps the lessons of this chapter: each person's curve is the combined result of a substitution effect and an income effect.

## 6.8 Exercises

1. **(Concept)** Three households, each with \$1,000 of its own income, receive \$300 of food stamps instead of a \$300 cash grant. With cash, they would spend \$200, \$350 and \$600 on food. For each, say whether the stamp constraint binds and whether the household is worse off with stamps. What changes if the first household would have spent exactly \$300?
2. **(Computation)** (Food stamps and budget sets.) A household has \$1,000 and receives either a \$500 cash grant or \$500 in stamps (all prices \$1). (a) Describe the set of bundles affordable with cash but not with stamps and compute its area. (b) Is the bundle (200 food, 1,200 other) affordable with cash? With stamps? (c) What is the area for a grant of \$300?
3. **(Computation)** A consumer has $u = x^{1/3}y^{2/3}$, income \$120, $p_x = 4$, $p_y = 5$. (a) Derive the demand functions. (b) Find the optimal bundle. (c) Find the quantities of $x$ at $p_x = 2$ and $p_x = 8$ and sketch the demand curve for $x$. (d) Find the Engel curve for $x$ at $p_x = 4$ and the income elasticity.
4. **(Computation)** Compute the income elasticity and classify the good: (a) $x = 0.5I - 2$ at $I = 10$; (b) $x = 12 - 0.2I$ at $I = 20$; (c) $x = 4\sqrt{I}$ at $I = 25$.
5. **(Computation)** In the lecture's movie-and-pizza example ($u = \sqrt{xy}$, $I = 96$, $p_y = 16$), the price of movies *falls* from \$8 to \$6. Find the compensated bundle, then the substitution and income effects on movies and on pizzas, and the change in income that would hold utility constant.
6. **(Concept)** True or false, with a reason. (a) The substitution effect of a price rise can be positive. (b) If a good is inferior its demand curve slopes upward. (c) A good with income elasticity 0.8 is a luxury. (d) A rise in income is a movement along the demand curve. (e) For a normal good the income effect reinforces the substitution effect.
7. **(Computation)** Three consumers have demands $Q_1 = \max(0, 40 - 4p)$, $Q_2 = \max(0, 30 - 2p)$ and $Q_3 = \max(0, 18 - p)$. (a) Find market demand at $p = 3, 5, 10, 12, 15$. (b) Give the formula for $Q(p)$ on each interval. (c) At what price is market demand 30?
8. **(Computation)** (Adapted from Problem Set 3, Question 3.) Joe regards one beer as equal to two sodas. He spends \$12 a day. Beers cost \$3 and sodas \$1, then beer falls to \$2. (a) What does he buy and what is his utility before and after? (b) How much must his budget fall to restore his original utility? (c) With the beer price back at \$3 and income \$12, describe his demand for soda as the soda price varies.
9. **(Application)** A survey of 1,000 households receiving \$500 of food stamps finds that 350 spend exactly \$500 on food and 650 spend more. A newspaper reports "35% of recipients are made worse off by stamps". What can be concluded? What would you need in addition?
10. **(Computation)** A household has utility $u = o + 100\ln f$ (food $f$, other goods $o$, both \$1), income \$600. (a) Find the choice with no grant, with a \$200 cash grant and with \$200 in stamps. (b) Find the loss from stamps. (c) What cash grant is worth the same as the stamps to this household?
11. **(Computation)** (No income effect.) A consumer has $u = o + 8\sqrt{x}$ with the price of $o$ equal to 1, income \$20, and the price of $x$ rising from \$2 to \$4. Find the demands, the income needed to keep utility constant at the new price, and the substitution and income effects on $x$ and on $o$.
12. **(Proof)** (Adapted from Problem Set 3, Question 2.) Albie's demand for strawberries is $q_a = p^{\alpha}f_a(I_a)$ and Bubbie's is $q_b = p^{\beta}f_b(I_b)$, with $\alpha > 0 > \beta$ and unknown $f_a$, $f_b$, both generated by utility maximisation. (a) Find the own-price elasticities. (b) Show that strawberries are a Giffen good for Albie, not for Bubbie. (c) Prove that they are inferior for Albie. What can be said for Bubbie?
13. **(Proof)** For $u = x^{a}y^{1-a}$, with prices $(p_x, p_y)$ and income $I$, the price of $x$ is multiplied by $k > 1$. (a) Show that the substitution effect multiplies the quantity of $x$ by $k^{-(1-a)}$ and the income effect by $k^{-a}$. (b) Check it for $a = 0.9$ and $a = 0.1$ with $k = 2$, starting from $x = 1$. (c) Explain the pattern.
14. **(Application)** (Giffen model.) In the rice-and-meat model of Section 6.6 (meat price 2, calorie floor 9) take income \$7. (a) Decompose the effect on rice of a price rise from \$1.20 to \$1.50, including the compensation needed. (b) Repeat for a rise from \$1.00 to \$1.20 at income \$10. (c) At which income is the income effect larger, and why?
15. **(Application)** (Adapted from Problem Set 3, Question 4.) Xiaoyu spends all her income on software $S$ and clothes $C$, with $U = 4\ln S + 6\ln C$. (a) Find the MRS. (b) Find her demands. (c) Describe the Engel curve for software. (d) With $p_S = 2$, $p_C = 3$, $I = 10$ find her bundle. (e) Find her bundle when $p_S$ rises to 4. (f) Find the income that restores her original utility at the new prices and the bundle chosen. (g) Decompose the total change into substitution and income effects.
16. **(Proof)** Let $u = o + v(x)$ where $v' > 0$, $v'' < 0$, and the price of $o$ is 1. Prove that when the price of $x$ changes and the solutions are interior, the income effect on $x$ is zero. How does this relate to Exercise 11?

### Solutions

> **Solution 6.1**
>
> The stamp value is \$300, so stamps force food spending of at least \$300. Household 1 (cash choice \$200 of food) is below \$300: the constraint binds. It must buy \$300 of food, giving up its preferred bundle, and by Theorem 6.1 it is strictly worse off (assuming a unique cash optimum). Household 2 (\$350) and household 3 (\$600) are above \$300, so their cash choice is still affordable, and they are unaffected.
>
> If the first household would have spent exactly \$300 on food, its cash-optimal bundle spends at least \$300 on food, so it is still available with stamps. It is exactly at the kink, but it is unaffected.

> **Solution 6.2**
>
> (a) Cash allows $f + o \le 1500$. Stamps add $o \le 1000$. The excluded set is $\{o > 1000,\ f \ge 0,\ f + o \le 1500\}$, a triangle with vertices (0, 1000), (0, 1500) and (500, 1000). Base 500, height 500, area $\tfrac12 \cdot 500 \cdot 500 = 125{,}000$ (dollars squared, a geometric measure, not welfare).
>
> (b) With cash: $200 + 1200 = 1400 \le 1500$, so affordable. With stamps: $o = 1200 > 1000$, so not affordable.
>
> (c) A grant of \$300 gives a triangle with base and height 300: area $\tfrac12 \cdot 300^2 = 45{,}000$. In general the area is $G^2/2$.

> **Solution 6.3**
>
> (a) $MU_x = \tfrac13 x^{-2/3}y^{2/3}$ and $MU_y = \tfrac23 x^{1/3}y^{-1/3}$, so $MU_x/MU_y = y/(2x)$. Tangency: $y/(2x) = p_x/p_y$, so $y = 2p_x x/p_y$. Budget: $p_x x + 2p_x x = I$, so $x = I/(3p_x)$ and $y = 2I/(3p_y)$.
>
> (b) $x = 120/12 = 10$ and $y = 240/15 = 16$. Check: $4(10) + 5(16) = 120$.
>
> (c) $x = 40/p_x$: at $p_x = 2$, $x = 20$; at $p_x = 8$, $x = 5$. The curve $x = 40/p_x$ passes through (5, 8), (10, 4) and (20, 2) in (quantity, price) coordinates, and $y$ stays at 16 throughout.
>
> (d) $x = I/12$ at $p_x = 4$, so $I = 12x$, a line through the origin with slope 12. $\gamma = (1/12)(I/x) = (1/12)(12) = 1$. The own-price elasticity is $-1$.

> **Solution 6.4**
>
> (a) $x = 0.5(10) - 2 = 3$ and $dx/dI = 0.5$, so $\gamma = 0.5 \times 10/3 = 1.67$. Normal, a luxury.
>
> (b) $x = 12 - 4 = 8$ and $dx/dI = -0.2$, so $\gamma = -0.2 \times 20/8 = -0.5$. Inferior.
>
> (c) $x = 4(5) = 20$ and $dx/dI = 2/\sqrt{I} = 0.4$, so $\gamma = 0.4 \times 25/20 = 0.5$. A necessity (and $\gamma = 1/2$ at every income, since $\frac{2}{\sqrt I}\cdot\frac{I}{4\sqrt I} = \frac12$).

> **Solution 6.5**
>
> Original bundle $a = (6, 3)$, $\bar u = \sqrt{18} = 4.243$. New prices $(6, 16)$: actual demands $x = 96/12 = 8$, $y = 3$.
>
> Compensated bundle: $y/x = p_x/p_y = 6/16 = 0.375$, so $y = 0.375x$ and $xy = 18$ gives $0.375x^2 = 18$, $x^2 = 48$, $x_b = 6.928$, $y_b = 2.598$. Cost: $6(6.928) + 16(2.598) = 41.57 + 41.57 = 83.14$. So income would have to *fall* by $96 - 83.14 = 12.86$ to hold utility constant.
>
> Movies: substitution $6.928 - 6 = +0.928$, income $8 - 6.928 = +1.072$, total $+2$. Pizzas: substitution $2.598 - 3 = -0.402$, income $3 - 2.598 = +0.402$, total 0.
>
> The price fall makes you richer (the income effect is positive) and also makes movies relatively cheap (the substitution effect is positive): both raise movie demand, as expected for a normal good.

> **Solution 6.6**
>
> (a) False. By Theorem 6.2 the substitution effect on a good whose price rises is never positive.
>
> (b) False. An inferior good has a positive income effect for a price rise that opposes the substitution effect, but the demand curve slopes upward only if the income effect is larger (the Giffen case).
>
> (c) False. Between 0 and 1 it is a normal good and a necessity; a luxury needs $\gamma > 1$.
>
> (d) False. Income is not on the axes of a demand curve, so a change in income shifts the whole curve.
>
> (e) True. For a normal good, a price rise lowers real income and lowers the quantity, the same direction as the substitution effect.

> **Solution 6.7**
>
> (a) At $p = 3$: $28 + 24 + 15 = 67$. At $p = 5$: $20 + 20 + 13 = 53$. At $p = 10$: $0 + 10 + 8 = 18$. At $p = 12$: $0 + 6 + 6 = 12$. At $p = 15$: $0 + 0 + 3 = 3$.
>
> (b) Consumer 1 leaves at $p = 10$, consumer 2 at $p = 15$ and consumer 3 at $p = 18$. For $p \le 10$: $Q = (40 - 4p) + (30 - 2p) + (18 - p) = 88 - 7p$. For $10 \le p \le 15$: $Q = (30 - 2p) + (18 - p) = 48 - 3p$. For $15 \le p \le 18$: $Q = 18 - p$. For $p \ge 18$: $Q = 0$. The pieces agree at the joins: at $p = 10$, $88 - 70 = 18 = 48 - 30$; at $p = 15$, $48 - 45 = 3 = 18 - 15$.
>
> (c) Try $p \le 10$: $88 - 7p = 30$ gives $p = 58/7 = 8.29$, which lies in the range. On $10 \le p \le 15$ demand is at most 18, so no other solution. Check: $6.86 + 13.43 + 9.71 = 30$.

> **Solution 6.8**
>
> Measure utility in sodas: $u = S + 2B$.
>
> (a) Before: a dollar buys 1 soda-unit of utility from soda and $2/3$ from beer, so Joe buys only soda: $S = 12$, $u = 12$ (6 in beer units, as in the problem set). After the price of beer falls to \$2, a dollar buys 1 unit from either, so he is indifferent between all bundles on the budget line $2B + S = 12$. Every one has $u = 2B + S = 12$. His utility has not changed.
>
> (b) Zero. Utility is unchanged, so no budget change is needed.
>
> (c) At $p_B = 3$, a dollar spent on soda gives $1/p_S$ units of utility and on beer gives $2/3$. Soda is preferred when $1/p_S > 2/3$, i.e. $p_S < 1.5$. For $p_S < 1.5$, demand is $12/p_S$ (8 at $p_S = 1.5$). At $p_S = 1.5$ any quantity from 0 to 8 is optimal. For $p_S > 1.5$, demand is 0.

> **Solution 6.9**
>
> Households spending more than \$500 on food are on the part of the budget line that stamps leave unchanged. Their stamp-optimal bundle is also cash-optimal, so they are unaffected: none of the 650 is worse off.
>
> The 350 at exactly \$500 are at the kink. Some may be households forced there; others may be households that would have chosen \$500 anyway. The data cannot separate the two. The share worse off lies between 0% and 35%, not equal to 35%.
>
> What you need is a counterfactual: how much food the same kind of household buys when given the same amount in cash. Those who spend less than \$500 on food under cash are the ones for whom stamps bind. This is the lecture's experiment of swapping stamps and cash.

> **Solution 6.10**
>
> (a) $MU_f/MU_o = 100/f = 1$ gives $f = 100$ at any income of at least 100. No grant: $f = 100$, $o = 500$. Cash \$200: $f = 100$, $o = 700$, $u = 700 + 100\ln 100 = 1160.52$. Stamps \$200: $o \le 600$ forces $f \ge 200$. Utility along the boundary with $f \ge 200$ is $800 - f + 100\ln f$, which is decreasing for $f > 100$. So the optimum is the kink: $f = 200$, $o = 600$, $u = 600 + 100\ln 200 = 1129.83$.
>
> (b) The loss is $1160.52 - 1129.83 = 30.69$, in dollars of other goods.
>
> (c) With a cash grant $G$: $u = 500 + G + 100\ln 100 = 1129.83$ gives $G = 169.31$. The stamps are worth \$169.31 to this household, \$30.69 less than they cost.

> **Solution 6.11**
>
> Demand: $MU_x = 4/\sqrt{x} = p$, so $x = 16/p^2$. At $p = 2$: $x = 4$, $o = 20 - 8 = 12$, $u = 12 + 8\sqrt{4} = 28$. At $p = 4$: $x = 1$, $o = 20 - 4 = 16$, $u = 16 + 8 = 24$.
>
> Compensated income at $p = 4$: $x = 1$ whatever the income, and $u = (I' - 4) + 8 = I' + 4 = 28$ gives $I' = 24$. The compensated bundle is $b = (x, o) = (1, 20)$.
>
> Effects on $x$: substitution $1 - 4 = -3$, income $1 - 1 = 0$, total $-3$. Effects on $o$: substitution $20 - 12 = +8$, income $16 - 20 = -4$, total $+4$.
>
> There is no income effect on $x$ because the quantity of $x$ depends only on its price, not on income.

> **Solution 6.12**
>
> (a) $\varepsilon_{q_a,p} = \dfrac{\partial q_a}{\partial p}\cdot\dfrac{p}{q_a} = \alpha p^{\alpha - 1}f_a\cdot\dfrac{p}{p^{\alpha}f_a} = \alpha$. Similarly $\varepsilon_{q_b,p} = \beta$.
>
> (b) A Giffen good has an upward-sloping demand, a positive own-price elasticity. $\alpha > 0$: Albie's strawberries are Giffen. $\beta < 0$: Bubbie's are not.
>
> (c) Albie: total effect of a price rise is positive. By Theorem 6.2 the substitution effect is at most zero. The total is the sum, so the income effect must be positive. A rise in price lowers real income, so a positive income effect means the quantity *rises* when real income falls: the good is inferior.
>
> Bubbie: the total effect is negative, which is consistent with a normal good (both effects negative) and also with an inferior good whose positive income effect is smaller than the substitution effect. The data do not decide.

> **Solution 6.13**
>
> (a) Tangency gives $y = \frac{(1-a)p_x}{a p_y}x$. Then $\bar u = x^a y^{1-a} = x\left[\frac{(1-a)p_x}{ap_y}\right]^{1-a}$, so $x_h = \bar u\left[\frac{ap_y}{(1-a)p_x}\right]^{1-a}$. This is proportional to $p_x^{-(1-a)}$. Multiplying $p_x$ by $k$ multiplies $x_h$ by $k^{-(1-a)}$: the substitution effect. The actual demand $aI/p_x$ is multiplied by $k^{-1}$ in total. The income effect is the remaining factor: $k^{-1}/k^{-(1-a)} = k^{-a}$.
>
> (b) With $x = 1$ and $k = 2$. For $a = 0.9$: substitution factor $2^{-0.1} = 0.933$, income factor $2^{-0.9} = 0.536$; product $0.5$ ✓. For $a = 0.1$: substitution factor $2^{-0.9} = 0.536$, income factor $2^{-0.1} = 0.933$; product $0.5$ ✓.
>
> (c) Total effect is the same, $x$ halves, for both. The split differs. In logs, the income effect's share of the change is $a$, the budget share of the good. A good that takes 90% of the budget has a price rise that feels like a large loss of income, so its income effect is large. A good that takes 10% has an income effect that is small. This is why Giffen behaviour is looked for in staples that dominate a poor household's budget.

> **Solution 6.14**
>
> Formulas (meat price 2): $x = (18 - I)/(6 - p_x)$, $y = (I - 3p_x)/(2 - p_x/3)$.
>
> (a) $I = 7$. At $p_x = 1.2$: $x = 11/4.8 = 2.2917$, $y = 2.125$. At $p_x = 1.5$: $x = 11/4.5 = 2.4444$, $y = (7 - 4.5)/(2 - 0.5) = 1.6667$. Original utility is the meat quantity, 2.125, so the compensated bundle has meat 2.125 and rice $(9 - 2.125)/3 = 2.2917$. Its cost at $p_x = 1.5$ is $1.5(2.2917) + 2(2.125) = 3.4375 + 4.25 = 7.6875$, so the compensation is $0.6875$. Effects on rice: substitution 0, income $2.4444 - 2.2917 = +0.1528$ (exactly $11/72$), total $+0.1528$.
>
> (b) $I = 10$: $x = 8/(6 - p_x)$. At \$1.00: $x = 1.6$, $y = 4.2$. At \$1.20: $x = 1.6667$. Compensated: meat 4.2, rice $(9 - 4.2)/3 = 1.6$. Substitution 0, income $1.6667 - 1.6 = +0.0667$ (exactly $1/15$), total $+0.0667$. Rice is still Giffen.
>
> (c) The same kind of price rise (\$0.20) has an income effect of 0.0917 at income 7 (Worked example 6.5) and 0.0667 at income 10. The income effect is larger at the lower income, where rice is a larger part of what the household can spend. Rice takes $2.2/7 = 31\%$ of income at income 7 but only $1.6/10 = 16\%$ at income 10, which is the budget-share logic of Exercise 13.

> **Solution 6.15**
>
> (a) $MU_S = 4/S$ and $MU_C = 6/C$, so $MRS = -MU_S/MU_C = -\dfrac{4C}{6S} = -\dfrac{2C}{3S}$. Its size decreases as $S$ rises: the more software she has, the fewer clothes she will give up for another unit.
>
> (b) Tangency: $\frac{2C}{3S} = \frac{p_S}{p_C}$, so $C = \frac{3p_S}{2p_C}S$. Budget: $p_S S + \frac32 p_S S = I$, so $\frac52p_S S = I$ and $S = \frac{2I}{5p_S}$. Then $C = \frac{3I}{5p_C}$. (These are Cobb–Douglas shares 40% and 60%.)
>
> (c) $S = \frac{2}{5p_S}I$ is linear through the origin; with income on the vertical axis the Engel curve is $I = \frac52p_S S$, a line of slope $\frac52 p_S$. Income elasticity is 1.
>
> (d) $S = \frac{2(10)}{5(2)} = 2$, $C = \frac{3(10)}{5(3)} = 2$. Utility $= 4\ln 2 + 6\ln 2 = 10\ln 2 = 6.931$.
>
> (e) $S = \frac{2(10)}{5(4)} = 1$, $C = 2$ (unchanged, since clothes demand does not depend on $p_S$).
>
> (f) At the new prices with income $I$: $S = I/10$ and $C = I/5$. Setting utility equal to $10\ln 2$: $4\ln(I/10) + 6\ln(I/5) = 10\ln 2$, so $10\ln I = 10\ln 2 + 4\ln 10 + 6\ln 5$ and $I^\ast = 2\cdot 10^{0.4}\cdot 5^{0.6} = 10\cdot 2^{0.4} = 13.195$. The extra income is \$3.20 (3.195). Bundle: $S'' = 1.3195$, $C'' = 2.6390$. Check utility: $4\ln 1.3195 + 6\ln 2.639 = 1.1090 + 5.8224 = 6.9315$ ✓.
>
> (g) Total effect: $(1, 2) - (2, 2) = (-1, 0)$. Substitution: $(1.3195, 2.639) - (2, 2) = (-0.6805, +0.639)$. Income: $(1, 2) - (1.3195, 2.639) = (-0.3195, -0.639)$. They add to $(-1, 0)$. The price rise makes her switch from software to clothes (substitution) and also leaves her poorer, so she cuts both (income). The two effects on clothes cancel. These agree with Exercise 13: $a = 0.4$ and $k = 2$ give a substitution factor $2^{-0.6} = 0.660$ on software ($2 \times 0.660 = 1.3195$) and an income factor $2^{-0.4} = 0.758$ ($1.3195 \times 0.758 = 1.0$).

> **Solution 6.16**
>
> Utility maximisation: with prices $(p, 1)$ and budget $px + o = I$, the first-order condition is $v'(x) = p$. Since $v'' < 0$, $v'$ is strictly decreasing, so this equation has exactly one solution $x(p)$, and it does not contain $I$ (as long as $I \ge p\,x(p)$ so that $o \ge 0$).
>
> Compensated bundle: minimise $px + o$ subject to $o + v(x) \ge \bar u$. The cheapest bundle uses $o = \bar u - v(x)$, so we minimise $px + \bar u - v(x)$ over $x$, whose first-order condition is again $v'(x) = p$, with the same unique solution. So the compensated quantity at the new price equals the actual quantity at the new price: $x_b = x_c$, and the income effect $x_c - x_b$ is zero.
>
> Exercise 11 is the example $v(x) = 8\sqrt{x}$: $x = 16/p^2$ whatever the income, the substitution effect $-3$ equals the total, and the income effect is 0. All of the change in $x$ is substitution, while the whole income effect falls on $o$.

## 6.9 Summary

A demand curve is a record of utility maximisation. Maximise at a price, record the quantity, change the price and repeat; the lecture's \$96 movie-goer with $u = \sqrt{xy}$ gives $x = 48/p_x$. Doing the same with income gives the income expansion path and the Engel curve, which relate income and quantity, and the income elasticity $\gamma$ sorts goods into normal ($\gamma > 0$: necessities with $\gamma < 1$ and luxuries with $\gamma > 1$) and inferior ($\gamma < 0$).

A price change has two parts. The substitution effect moves you along the original indifference curve to the bundle you would choose at the new prices if your income were adjusted to keep you on that curve; it is never positive for the good whose price rises (Theorem 6.2). The income effect moves you from there to the actual new optimum; its direction is set by the sign of the income elasticity (for a price rise it is negative for a normal good and positive for an inferior good). Normal goods have demand curves that slope down. For an inferior good, the demand curve can slope up only if the income effect beats the substitution effect, which is the Giffen case, usually a staple with a large budget share, and rare in evidence.

Food stamps are a policy application of budget lines: the stamp budget set is inside the cash budget set, so nobody gains from stamps (Theorem 6.1), those who would spend more than the stamp value on food lose nothing, and those who would spend less lose. Market demand adds quantities at each price.

- Demand curve: from utility maximisation at varying prices, income fixed.
- Engel curve: quantity against income, prices fixed. Slope sign: normal or inferior.
- Income elasticity $\gamma = (dQ/dI)(I/Q)$.
- Total effect = substitution effect (utility fixed) + income effect (prices fixed).
- Substitution effect on own quantity of a price rise: never positive. Income effect of a price rise: opposite in sign to the Engel slope (negative for normal goods, positive for inferior goods).
- Giffen: inferior and income effect larger than the substitution effect.
- In-kind versus cash: the in-kind budget set is a subset; compare using revealed preference.
- Market demand: sum quantities horizontally at the same price.

## Sources

Official course: MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011 (https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/).

- Lecture 6 (video transcript and figures 6-1 to 6-4): food stamps versus cash, deriving a demand curve, Engel curves and income elasticity, the substitution and income effects, and the preview of Giffen goods.
- Problem Set 3 and its solutions: Question 1 (cash grant versus food stamps), Question 2 (Giffen and inferior goods), Question 3 (perfect substitutes), Question 4 (the software-and-clothes decomposition). Exercises 8, 12 and 15 are adapted from Questions 3, 2 and 4 respectively, and Exercises 1, 2 and 10 from Question 1.
- Problem-solving video for the software-and-clothes problem of Problem Set 3, used to check the order of steps in Exercise 15.
- Supplementary: Libby Rittenberg and Timothy Tregarthen, Principles of Microeconomics, Chapter 7 on the analysis of consumer choice: summing demand curves horizontally, the Giffen discussion and the empirical studies of rice, noodles and tortillas.
- Author-created material that goes beyond the course: the quasi-linear and Cobb–Douglas utility functions used to put numbers on the food-stamp example; Theorem 6.1 in its stated form and Theorem 6.2 with its proof; the rice-and-meat model of Worked example 6.3 and Section 6.6; the log decomposition for Cobb–Douglas preferences; Worked example 6.6; and Exercises 2, 3, 4, 5, 6, 7, 9, 11, 13, 14 and 16.
