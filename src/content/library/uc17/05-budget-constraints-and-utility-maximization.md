## 5.1 What stops you from having everything

Chapter 4 described what a consumer wants. Its answer was almost greedy: under non-satiation, more of anything is better, so a consumer left alone would climb to ever higher indifference curves without end. Real people do not do that, and the reason is not that their wants run out. It is that they run out of money. A demand curve, the object we are trying to explain, records how much of a good a person buys at each price. Price can only matter if there is a limit on spending, because a price is a claim on a limited budget.

Lecture 5 of 14.01 adds that limit. The lecturer describes the structure of consumer theory in three pieces: preferences (represented by a utility function), the budget constraint, and the combination of the two, which he calls *constrained choice*. Chapter 4 built the first piece. This chapter builds the second and third, and at the end of it you will be able to take any of the standard utility functions, any prices and any income, and write down exactly how much of each good the consumer buys. That formula, quantity as a function of prices and income, is the consumer's **demand function**, and every demand curve in this course is a slice of one.

The question we answer, in the lecture's words, is: what is the highest utility you can achieve given the constraints your budget puts on you? It has three layers. Intuitively: what is the most you can have, given the limits placed on you? Graphically: which is the furthest-out indifference curve you can still reach? Mathematically: which bundle maximizes $u(x, y)$ among the bundles you can pay for? We will climb all three layers, and the mathematics will tell us something the picture cannot, namely when the familiar tangency picture is wrong.

Two simplifications, both taken from the lecture, frame the whole chapter.

- **Income equals spending.** The consumer spends the whole budget in the period. There is no saving and no borrowing; the course returns to saving near the end of the semester. The lecturer remarks that for a typical American consumer, who saves little, this is not a terrible approximation.
- **Two goods.** The lecture's student receives an allowance from her parents and spends it on just two goods, pizza and movies. With two goods every idea can be drawn; Section 5.6 shows that the conditions extend to any number of goods.

Throughout, as in Chapter 4, movies are on the horizontal axis and pizzas on the vertical axis. We write $x$ for the number of movies and $y$ for the number of pizzas.

## 5.2 The budget constraint

### What a budget allows

Let the student's budget for the month be $I$ dollars (the lecture calls it $y$, but we need $y$ for pizza, so we follow the course's recitation notes and use $I$, for *income*). Let a movie cost $p_x$ dollars and a pizza $p_y$ dollars. A **bundle** $(x, y)$ costs $p_x x + p_y y$: the number of movies times the price per movie, plus the number of pizzas times the price per pizza. The bundle is affordable when this cost does not exceed the budget.

> **Definition: budget set and budget line**
>
> With prices $p_x > 0$, $p_y > 0$ and income $I > 0$, the **budget set** (the lecture's *opportunity set*) is the set of affordable bundles, $B = \{(x, y) : x \ge 0,\ y \ge 0,\ p_x x + p_y y \le I\}$. Its outer edge, the bundles that cost exactly $I$, is the **budget line** (or *budget constraint*): $p_x x + p_y y = I$.

The two inequalities $x \ge 0$ and $y \ge 0$ are easy to forget and they matter: you cannot sell the cinema a negative number of movies to raise cash. They will be the source of all the corner solutions in Sections 5.9 and 5.10.

### Intercepts and slope

Where does the budget line meet the axes? If the student spends everything on movies, then $y = 0$ and $p_x x = I$, so $x = I/p_x$: that is the horizontal intercept. If she spends everything on pizza, $x = 0$ and $y = I/p_y$: the vertical intercept. Every other point of the line is a mix of the two.

To get the slope, solve the budget equation for $y$. Subtract $p_x x$ from both sides and divide by $p_y$ (legal because $p_y > 0$):

$$
p_y y = I - p_x x \quad\Longrightarrow\quad y = \frac{I}{p_y} - \frac{p_x}{p_y}\,x .
$$

This is a straight line with vertical intercept $I/p_y$ and slope

$$
\text{slope of the budget line} = -\frac{p_x}{p_y} .
$$

Check it the way the textbook suggests, as rise over run between the two intercepts. Going from $(0, I/p_y)$ to $(I/p_x, 0)$, the rise is $-I/p_y$ and the run is $I/p_x$, so the slope is $(-I/p_y)/(I/p_x) = -(I/p_y)\cdot(p_x/I) = -p_x/p_y$. The income cancels: the slope depends only on prices.

There is a trap here, and the lecturer fell into it at the board before a student caught him: it is tempting to write the slope as $-p_y/p_x$, with the vertical good's price on top, because the slope has the vertical quantity on top. But the prices sit in the *denominators* of the intercepts, so the ratio flips. The price of the good on the **horizontal** axis is on top. A quick sanity check: if movies become more expensive, you can afford fewer of them, the horizontal intercept moves in, and the line gets steeper. The formula $-p_x/p_y$ indeed becomes more negative when $p_x$ rises.

### The marginal rate of transformation and opportunity cost

The lecture gives the slope a name, the **marginal rate of transformation** (MRT):

$$
MRT = -\frac{p_x}{p_y} .
$$

The name says that the market lets you "transform" pizza into movies at a fixed rate. You are not an alchemist, as the lecturer puts it; no pizza physically turns into a film. But with a fixed budget, giving up one pizza frees $p_y$ dollars, which buy $p_y/p_x$ movies. That is exactly a trade.

This is the course's central idea of **opportunity cost**, the value of the forgone alternative. The opportunity cost of one movie is $p_x/p_y$ pizzas, and the opportunity cost of one pizza is $p_y/p_x$ movies. Opportunity cost exists only because the budget is fixed. With an unlimited budget, buying a movie would not stop you buying anything else.

The lecture's example: $I = 96$ dollars, a movie costs \$8 and a (good) pizza costs \$16. Then the student can afford at most $96/8 = 12$ movies or $96/16 = 6$ pizzas, and the slope is $-8/16 = -\tfrac12$. A movie costs half a pizza; a pizza costs two movies.

<!-- visual:f5-1 -->

The figure above (the course's Figure 5-1, with our shading added) shows this budget set. The shaded triangle is everything the student can afford; the hypotenuse is the budget line $8x + 16y = 96$. Notice three things: the intercepts 12 and 6 are income divided by price, the line falls half a pizza for every extra movie, and any point outside the triangle, such as $(8, 4)$, would cost $64 + 64 = 128$ dollars.

> **Worked example 5.1: a budget line from scratch**
>
> A student has \$120 a month for movies at \$10 and pizzas at \$15.
>
> *Intercepts.* All movies: $120/10 = 12$ movies. All pizza: $120/15 = 8$ pizzas.
>
> *Equation and slope.* $10x + 15y = 120$, so $y = 8 - \tfrac{10}{15}x = 8 - \tfrac23 x$. The slope is $-\tfrac23$: each extra movie costs two-thirds of a pizza, and each extra pizza costs $15/10 = 1.5$ movies.
>
> *Three bundles.* $(6, 4)$ costs $60 + 60 = 120$: it is on the line. $(3, 5)$ costs $30 + 75 = 105$: affordable, with \$15 left over. $(9, 3)$ costs $90 + 45 = 135$: not affordable.
>
> *Sanity check of the slope.* From $(6, 4)$ to $(9, 2)$, both on the line ($90 + 30 = 120$), the run is 3 and the rise is $-2$, slope $-\tfrac23$.

## 5.3 Moving the budget line: prices, income and taxes

The budget line is fixed by three numbers, $p_x$, $p_y$ and $I$. Changing them moves it in two distinct ways, and the lecture works through one of each.

### A price rise rotates the line

Suppose the price of pizza rises from \$16 to \$24 (the lecture imagines a switch to gourmet pizza). The budget line changes from $16y + 8x = 96$ to $24y + 8x = 96$. The pizza intercept falls from $96/16 = 6$ to $96/24 = 4$. The movie intercept is $96/8 = 12$ both before and after, because the price of movies has not changed. The line *rotates* inward around the movie intercept, and its slope changes from $-8/16 = -\tfrac12$ to $-8/24 = -\tfrac13$. A movie now costs only a third of a pizza, which is another way of saying pizza has become dearer relative to movies.

Is the student worse off? Without knowing her preferences we cannot say how much, but we can say *whether*. The lecturer's answer: everyone who values pizza at all is worse off, and the only person who does not care is someone who wants nothing but movies. Her parents still send \$96; she is no poorer in dollars. But the set of things she can do with those dollars has shrunk, so she is effectively poorer.

### An income fall shifts the line in parallel

Next the parents cut the allowance from \$96 to \$80, with prices back at \$8 and \$16. Now both intercepts move: $80/8 = 10$ movies and $80/16 = 5$ pizzas. The slope is still $-8/16 = -\tfrac12$, because the slope contains only prices. The line shifts inward *parallel* to itself.

<!-- visual:f5-2 -->

The figure above puts the two shocks side by side (they are the lecture's Figures 5-2 and 5-3). On the left the line pivots about the movie intercept (price change, slope changes); on the right it slides inward (income change, slope unchanged). The lecture's summary is the rule to keep: **prices change the slope; income changes only the intercepts.** A change in one price changes one intercept and the slope; a change in income changes both intercepts and leaves the slope alone.

### What we can prove without knowing preferences

The claim "you are worse off" can be made precise, and it rests on nothing more than non-satiation and set inclusion.

> **Theorem 5.1 (comparing budget sets)**
>
> Let $B$ be the budget set at prices $(p_x, p_y)$ and income $I$. (a) If one price rises, or income falls, the new budget set is contained in $B$, so no consumer can reach a higher utility than before. (b) If both prices and income are multiplied by the same number $t > 0$, the budget set does not change at all.

**Proof.** (a) Suppose $p_x$ rises to $p_x' > p_x$ and $(x, y)$ is affordable at the new price: $p_x' x + p_y y \le I$. Since $x \ge 0$, $p_x x \le p_x' x$, so $p_x x + p_y y \le p_x' x + p_y y \le I$: the bundle was affordable before. Similarly, if income falls to $I' < I$ and $p_x x + p_y y \le I'$, then $p_x x + p_y y \le I$. In both cases every bundle in the new set was in the old one. The best utility over a smaller set cannot exceed the best utility over the larger set, because the larger set contains every option of the smaller one. (b) For $t > 0$, the inequality $t p_x x + t p_y y \le t I$ is equivalent to $p_x x + p_y y \le I$ (divide by $t$, or multiply by it, both legal for a positive number). So the two sets contain exactly the same bundles. ∎

Part (a) says "cannot be better off", not "strictly worse off". The strict version needs the consumer to have actually chosen a bundle that became unaffordable, or at least to care about the good whose price rose: the lecturer's pure movie-lover is exactly the person for whom the inclusion is not strict where it matters. Part (b) will become a property of demand functions in Section 5.8: if every price and your income double, as in a pure inflation, nothing real has changed, so you buy the same bundle.

A student asked in the lecture whether the area under the budget line measures utility. It does not. The area measures the size of the opportunity set, which the lecturer calls "potential utility". How happy the consumer is depends on preferences: two people with the same budget set can be very differently affected by a rise in the price of pizza.

### Taxes are price changes

Later in the lecture the government decides that pizza causes obesity and imposes a 50 percent tax on it: for every dollar paid for pizza, another 50 cents goes to the government. To the consumer, a \$16 pizza now costs $16 + 8 = 24$ dollars, exactly the price rise we have just drawn. So the tax rotates the budget line from slope $-\tfrac12$ to $-\tfrac13$, and the analysis of a tax is the analysis of a price change. The lecturer stresses what the tax does *not* do: it does not change utility functions. Preferences are what you are born with; policy changes the constraint, and through it the choice.

## 5.4 The best affordable bundle: the picture

### Putting preferences and the budget together

Now combine the two halves. Preferences give a map of indifference curves; higher curves are better. The budget gives a set of reachable bundles. The consumer wants the highest curve that still touches the budget set.

The lecture's example keeps the budget $8x + 16y = 96$ and uses the utility function of Chapter 4, $u(x, y) = \sqrt{xy}$. (As the lecturer reminds the class, the number $\sqrt{xy}$ has no meaning of its own; it only ranks bundles.) Figure 5-4 of the lecture marks five bundles. We list them with movies first, as in the figure's labels:

| Bundle | Movies $x$ | Pizzas $y$ | Cost $8x + 16y$ | Utility $\sqrt{xy}$ | Status |
|---|---|---|---|---|---|
| A | 2 | 5 | 96 | $\sqrt{10} \approx 3.16$ | on the line |
| B | 10 | 1 | 96 | $\sqrt{10} \approx 3.16$ | on the line |
| C | 4.5 | 2.2 | 71.2 | $\sqrt{9.9} \approx 3.15$ | inside the set |
| D | 6 | 3 | 96 | $\sqrt{18} \approx 4.24$ | on the line |
| E | 8 | 4 | 128 | $\sqrt{32} \approx 5.66$ | not affordable |

(The transcript describes A as "two pizzas and five movies", but the figure's coordinates are (2 movies, 5 pizzas), and only that reading matches the lecturer's own marginal-utility numbers in Section 5.6 and puts A on the budget line, as the lecture says it is. We use the figure's reading.)

<!-- visual:f5-3 -->

The figure above redraws the lecture's Figure 5-4. Look at it point by point, as the class did.

- **E** would be wonderful, 8 movies and 4 pizzas, but it is outside the budget set. Wanting it does not help.
- **A** and **B** are affordable; they sit on the budget line. But both lie on the low indifference curve $xy = 10$. The budget line *cuts through* that curve, which means some of the curve's neighbours along the line are better.
- **C** is affordable with money to spare: it costs only \$71.20. Its utility $\sqrt{9.9}$ is lower still. Money left on the table, under non-satiation, is utility forgone.
- **D**, 6 movies and 3 pizzas, lies on the curve $xy = 18$, and that curve *touches* the budget line at D without crossing it. No higher curve meets the budget set at all. D is the best affordable bundle.

### Tangency

What is special about D is visible in the figure: the indifference curve through D is **tangent** to the budget line there. The two curves touch, and at the point of contact they have the same slope. The lecture states the conclusion in one sentence: the optimum is where the slope of the indifference curve equals the slope of the budget constraint.

Why must the best curve be tangent? Imagine any curve that crosses the budget line, like the curve through A. Near a crossing, part of the budget line lies above the curve, in the "better" region. Those points are affordable and preferred, so a crossing curve cannot be the best one. Push to higher and higher curves; eventually they stop meeting the line at all. The last one that still meets it, if the curves are smooth and bowed toward the origin, just grazes the line. That is tangency.

**Where the picture argument is weak.** The argument uses two features of the figure that need not hold. First, the curves are smooth; an L-shaped curve has no single slope at its corner. Second, the grazing happens at a point where the consumer buys both goods; the last curve could instead touch the line at one of its ends, on an axis. Sections 5.9 and 5.10 deal with both failures. Before that we turn the picture into a theorem and say exactly when it is right.

## 5.5 The tangency condition, derived

### Two slopes, two meanings

The slope of an indifference curve is the marginal rate of substitution of Chapter 4:

$$
MRS = -\frac{MU_x}{MU_y} ,
$$

where $MU_x = \partial u/\partial x$ and $MU_y = \partial u/\partial y$ are the marginal utilities. The slope of the budget line is the marginal rate of transformation, $MRT = -p_x/p_y$. The lecture draws the contrast sharply. The MRS is about preferences only: it is the rate at which *you are willing* to give up pizza for one more movie. The MRT is about the market only: it is the rate at which the market *makes you* give up pizza for one more movie. Utility maximization says that at the best bundle the two are equal:

$$
-\frac{MU_x}{MU_y} = -\frac{p_x}{p_y}, \qquad\text{equivalently}\qquad \frac{MU_x}{MU_y} = \frac{p_x}{p_y} .
$$

The lecturer reads this equation as **marginal benefit equals marginal cost**. The left side is the benefit of the next movie measured in pizzas; the right side is the cost of the next movie measured in pizzas. He adds that this idea, equating the margins, will run through the entire course: when we study firms, the optimum will again be where marginal benefit equals marginal cost. Note the word *marginal*: the condition is about the next unit, not about total benefit and total cost. Prices are constant here, but marginal utilities change as you consume more, and that is what lets the two sides meet.

### Reading the condition at bundles that are not optimal

The lecture checks the condition at the bundles A and B of the figure in Section 5.4. This calculation is the heart of the chapter, so we do it in full.

> **Worked example 5.2: willing to trade versus required to trade**
>
> Take $u = \sqrt{xy}$, prices $p_x = 8$, $p_y = 16$ and income 96. The marginal utilities are $MU_x = \dfrac{y}{2\sqrt{xy}}$ and $MU_y = \dfrac{x}{2\sqrt{xy}}$ (differentiate $(xy)^{1/2}$ by the chain rule).
>
> *At A = (2, 5).* $\sqrt{xy} = \sqrt{10}$, so $MU_x = 5/(2\sqrt{10}) = 2.5/\sqrt{10}$ and $MU_y = 2/(2\sqrt{10}) = 1/\sqrt{10}$. The ratio is $MU_x/MU_y = 2.5$, so $MRS = -2.5$. In words: at A the student would give up 2.5 pizzas to see one more movie. The market asks only $p_x/p_y = 0.5$ pizza per movie. She values the next movie at 2.5 pizzas and can buy it for half a pizza, a trade she wants and can make. So A is not optimal: she should move toward more movies. The lecture links this to the picture: the indifference curve through A is very steep, because she has a lot of pizza and few movies.
>
> *At B = (10, 1).* $\sqrt{xy} = \sqrt{10}$ again; $MU_x = 1/(2\sqrt{10}) = 0.5/\sqrt{10}$ and $MU_y = 10/(2\sqrt{10}) = 5/\sqrt{10}$. Now $MU_x/MU_y = 0.1$: she would give up only a tenth of a pizza for a movie, or, turned around, she would give up 10 movies for one more pizza. The market gives her a whole pizza for just 2 movies. She should move toward pizza.
>
> *At D = (6, 3).* $MU_x/MU_y = y/x = 3/6 = 0.5 = p_x/p_y$. Willingness and price agree; no trade along the budget line helps.
>
> *Check by direct comparison.* Moving from A one movie to the right along the line, to $(3, 4.5)$, raises $xy$ from 10 to 13.5; moving from B one movie to the left, to $(9, 1.5)$, raises $xy$ from 10 to 13.5. Both moves go toward D, and both raise utility, as the MRS comparison predicted.

The lecturer connects this to an idea from the first lectures of the course: inefficiency is a trade that someone values and does not make. At A, the student values a trade (2.5 pizzas for a movie) that the market offers on better terms (half a pizza), and she is not making it.

### Tangency is not enough: you must also spend the money

The lecture then points to bundle C, $(4.5, 2.2)$. For $u = \sqrt{xy}$ the MRS is $-y/x$, which depends only on the ratio $y/x$. Every bundle on the ray $y = x/2$ through the origin therefore has $MRS = -\tfrac12 = MRT$. C lies (to the rounding of the figure label; exactly on the ray it would be $(4.5, 2.25)$) on that ray, as do D and E. All three satisfy the slope condition. But C wastes money and E is unaffordable. Only D also satisfies the budget. Hence the two conditions the lecture insists on:

1. **The slopes are equal:** $MU_x/MU_y = p_x/p_y$ (your trade-off equals the market's).
2. **The budget is spent:** $p_x x + p_y y = I$ (never leave money on the table, because more is better).

Two equations in two unknowns $x$ and $y$: that is why they pin down the answer.

### The theorem

Now the precise statement. The proof uses only one-variable calculus: on the budget line there is really only one choice to make, how many movies, because the number of pizzas is then forced.

> **Theorem 5.2 (necessary conditions for an interior optimum)**
>
> Suppose $u$ has continuous partial derivatives with $MU_x > 0$ and $MU_y > 0$ at every bundle with $x > 0$, $y > 0$. If $(x^\ast, y^\ast)$ maximizes $u$ over the budget set and $x^\ast > 0$, $y^\ast > 0$, then (a) $p_x x^\ast + p_y y^\ast = I$, and (b) $\dfrac{MU_x(x^\ast, y^\ast)}{MU_y(x^\ast, y^\ast)} = \dfrac{p_x}{p_y}$.

**Proof.** (a) Suppose instead that $p_x x^\ast + p_y y^\ast < I$, with $s = I - p_x x^\ast - p_y y^\ast > 0$ dollars unspent. Then the bundle $(x^\ast, y^\ast + h)$ is affordable for every $h$ with $0 < h \le s/p_y$. Because $MU_y > 0$, the function $h \mapsto u(x^\ast, y^\ast + h)$ is strictly increasing for small $h$, so this bundle has strictly higher utility. That contradicts the optimality of $(x^\ast, y^\ast)$. So the budget is spent.

(b) By (a) the optimum lies on the budget line, where $y$ is determined by $x$:

$$
y(x) = \frac{I - p_x x}{p_y}, \qquad 0 \le x \le \frac{I}{p_x}, \qquad y'(x) = -\frac{p_x}{p_y} .
$$

Define the utility along the line, $g(x) = u\big(x, y(x)\big)$. Every point of the line is affordable, so $g$ has its maximum on $[0, I/p_x]$ at $x^\ast$. Since $x^\ast > 0$ and $y^\ast > 0$ (which means $x^\ast < I/p_x$), $x^\ast$ is an interior point of the interval, and a differentiable function has zero derivative at an interior maximum. By the chain rule,

$$
g'(x) = \frac{\partial u}{\partial x} + \frac{\partial u}{\partial y}\, y'(x) = MU_x - MU_y\,\frac{p_x}{p_y} .
$$

Setting $g'(x^\ast) = 0$ gives $MU_x = MU_y\, p_x/p_y$, and dividing by $MU_y > 0$ gives (b). ∎

The formula for $g'(x)$ is worth reading slowly, because it is the whole argument of Worked example 5.2 in one line. Buying one more movie along the budget line gains $MU_x$ utils from the movie and costs $p_x/p_y$ pizzas, each worth $MU_y$ utils. If the gain exceeds the loss, $g' > 0$ and the consumer should buy more movies; if it falls short, fewer.

### When is the tangency really the best point?

Theorem 5.2 says that *if* there is an optimum with both goods, it satisfies the two conditions. It does not say that a point satisfying them is optimal, and it says nothing when the optimum has zero of one good. Both gaps are closed by looking at the sign of $g'$. Factor out $MU_y$:

$$
g'(x) = MU_y \left(\frac{MU_x}{MU_y} - \frac{p_x}{p_y}\right) .
$$

Since $MU_y > 0$, $g'$ has the sign of $R - p_x/p_y$, where $R = MU_x/MU_y = |MRS|$ is the willingness to pay for a movie, in pizzas, at the current point of the line.

> **Theorem 5.3 (the willingness-to-pay test)**
>
> Keep the hypotheses of Theorem 5.2; assume also that $u$ is continuous on the whole quadrant $x \ge 0$, $y \ge 0$ and never decreases when either quantity rises (all the utility functions of this chapter satisfy this, including Cobb–Douglas, whose value on the axes is $0$). Let $R(x)$ denote $MU_x/MU_y$ evaluated at the point $(x, y(x))$ of the budget line, for $0 < x < I/p_x$.
>
> (a) If $R$ is strictly decreasing in $x$ and $R(x^\ast) = p_x/p_y$ for some interior $x^\ast$, then $(x^\ast, y(x^\ast))$ is the unique optimum.
>
> (b) If $R(x) > p_x/p_y$ for every interior $x$, the unique optimum is the corner $(I/p_x, 0)$: all movies.
>
> (c) If $R(x) < p_x/p_y$ for every interior $x$, the unique optimum is the corner $(0, I/p_y)$: all pizza.
>
> (d) If $R(x) = p_x/p_y$ for every $x$, every bundle on the budget line is optimal.

**Proof.** *Step 0: only the budget line matters.* Theorem 5.2(a) covered only optima with both goods positive, so we redo the argument for any bundle $(x, y)$ with $s = I - p_x x - p_y y > 0$ dollars unspent. Choose $\delta > 0$ so small that $p_x\delta \le s/2$, and put $y' = y + (s - p_x\delta)/p_y > y$. Then $(x + \delta, y')$ is on the budget line. Since $u$ never decreases when a quantity rises, $u(x, y) \le u(x + \delta, y)$. Moving up from $(x+\delta, y)$ to $(x+\delta, y')$ strictly raises $u$: indeed $u(x+\delta, y) \le u(x+\delta, y'/2) < u(x+\delta, y')$, where the last step is $MU_y > 0$ at the interior points (this also covers $y = 0$). So every bundle with money left over is strictly beaten by a bundle on the line, and we may maximize $g$ on $[0, I/p_x]$. Continuity of $u$ makes $g$ continuous on the closed interval. (a) For $x < x^\ast$, $R(x) > R(x^\ast) = p_x/p_y$ because $R$ is strictly decreasing, so $g'(x) > 0$: $g$ is strictly increasing on $[0, x^\ast]$. For $x > x^\ast$, $R(x) < p_x/p_y$, so $g$ is strictly decreasing on $[x^\ast, I/p_x]$. Hence $g(x^\ast) > g(x)$ for every other $x$. (b) Here $g' > 0$ on the open interval, so $g$ is strictly increasing on the closed interval and its maximum is at the right end, $x = I/p_x$, $y = 0$. (c) Symmetrically $g$ is strictly decreasing and the maximum is at $x = 0$. (d) Here $g' = 0$ everywhere, so $g$ is constant on the line. ∎

When is $R$ decreasing along the budget line? Moving right along the line, $x$ rises and $y$ falls. So it is enough that the willingness to pay for movies falls when you have more movies and also falls when you have fewer pizzas (a pizza-poor consumer values a movie less, in pizzas, than a pizza-rich one): this is the *diminishing MRS* of Chapter 4, which is what bowed-in (convex) indifference curves look like. Both changes push $R$ down as you move right, so $R$ is strictly decreasing along the line. For Cobb–Douglas utility $u = x^a y^{1-a}$, Chapter 4 found $R = \frac{a}{1-a}\frac{y}{x}$, which falls when $x$ rises and $y$ falls. For the lecture's example, $R = y/x$, and along $8x + 16y = 96$ it decreases from very large (near the pizza corner) to zero (at the movie corner), crossing $0.5$ exactly once, at D.

Theorem 5.3 is the precise version of the lecture's picture. Case (a) is the tangency of the figure. Cases (b) and (c) are the **corner solutions** of Section 5.10, and case (d) is the knife-edge of perfect substitutes in Section 5.9. You do not need to memorize four cases: ask, at each point of the budget line, whether one more movie is worth more or less than its price in pizzas, and walk in the direction the answer tells you.

### Watch the condition at work

<!-- visual:i5-1 -->

In this interactive you choose the prices, the income and the taste parameter $a$ of a Cobb–Douglas consumer, and you slide a bundle along the budget line. The default reproduces the lecture: $u = \sqrt{xy}$ (so $a = 0.5$), \$8 movies, \$16 pizzas, \$96, and the bundle starts at A = (2, 5). Watch three readouts as you slide: the willingness to pay $|MRS|$, the price ratio, and the utility. Utility rises as long as $|MRS|$ exceeds the price ratio and falls once it drops below; it peaks exactly where they are equal, at $(6, 3)$. Then change $p_x$ and watch the peak move: you are tracing a demand curve, the subject of Section 5.8.

## 5.6 Bang for the buck: marginal utility per dollar

### The same condition, rearranged

The lecturer says he finds the tangency condition easiest to feel after one rearrangement. Start from $MU_x/MU_y = p_x/p_y$. Multiply both sides by $MU_y$ and divide both by $p_x$ (both positive, so nothing changes direction):

$$
\frac{MU_x}{p_x} = \frac{MU_y}{p_y} .
$$

The left side is the extra utility bought by the last dollar spent on movies: a dollar buys $1/p_x$ of a movie, worth about $MU_x \cdot (1/p_x)$ utils. The right side is the same for pizza. The lecturer calls this **the bang for the buck**, and the condition says it must be the same for every good.

Why? Suppose the next dollar spent on movies buys more happiness than the next dollar spent on pizza, $MU_x/p_x > MU_y/p_y$. Take one dollar away from pizza and spend it on movies. You lose about $MU_y/p_y$ utils and gain about $MU_x/p_x$, a net gain. So you were not at the best bundle. The reverse inequality says move a dollar the other way. Only equality leaves no profitable reshuffle. And because marginal utilities change as you reshuffle (the good you buy more of usually becomes less valuable at the margin, the good you give up more valuable), the reshuffling pushes the two sides toward each other.

At A, with $MU_x = 2.5/\sqrt{10}$ and $MU_y = 1/\sqrt{10}$, the bang for the buck is $MU_x/p_x = 0.0988$ for movies and $MU_y/p_y = 0.0198$ for pizza: a dollar moved from pizza to movies gains about 0.0791 utils. At B the numbers are exactly swapped, $0.0198$ for movies and $0.0988$ for pizza, so the dollar should go the other way. At D both equal $0.0442$.

### Any number of goods

The rearranged form extends immediately to a consumer who buys $n$ goods with prices $p_1, \dots, p_n$. The textbook used in the course states the utility-maximizing condition as

$$
\frac{MU_1}{p_1} = \frac{MU_2}{p_2} = \cdots = \frac{MU_n}{p_n}, \qquad p_1 x_1 + \cdots + p_n x_n = I ,
$$

for all goods the consumer actually buys. The same dollar-moving argument (to first order, for small moves) shows it: if any two goods had different bang for the buck, moving a dollar from the lower to the higher would raise utility. This is how the two-good model escapes its apparent unrealism. The lecturer adds a second escape: many people practise what psychologists call *mental accounting*, splitting their budget into buckets (food, entertainment) and optimizing within each bucket, so a two-good problem inside one bucket is not a bad model of what they do.

> **Worked example 5.3: using the bang-for-the-buck rule**
>
> Lina allows herself \$12 a week for coffee (\$3 a cup) and bagels (\$1.50 each). She buys 2 coffees and 4 bagels, which costs $6 + 6 = 12$ dollars: the budget is spent. She judges that one more coffee would add 9 utils and one more bagel 6 utils.
>
> *Is she optimizing?* Bang for the buck: coffee $9/3 = 3$ utils per dollar, bagels $6/1.5 = 4$ utils per dollar. Bagels give more per dollar, so she should switch spending from coffee toward bagels.
>
> *What would optimality require?* With the marginal utility of coffee at 9, the condition $MU_C/3 = MU_B/1.5$ requires $MU_B = 9 \times 1.5/3 = 4.5$ utils. Her bagel is worth more than that at the margin, so she has too few bagels.
>
> *A common slip.* The condition is **not** $MU_C = MU_B$. Equal marginal utilities would be right only if the prices were equal. A good can be worth more at the margin than another, and still be bought in the right amount, if it is also more expensive.

### Limitations

Two warnings, both from the course textbook. First, the rule treats goods as divisible: you must be able to spend "one more dollar" on each good. Few goods really are (try buying half an ice-cream bar), and for cars or concert tickets the rule can only hold approximately. The model predicts that consumers come as close to it as the lumpiness allows. Second, the dollar argument compares two goods that are both bought. If one good is not bought at all, you cannot take a dollar *away* from it, and the equality can fail at the optimum; that is the corner solution of Section 5.10.

## 5.7 The Lagrangian method

### Turning a constrained problem into an unconstrained one

The substitution method of Theorem 5.2 works well for two goods, but it gets clumsy for many goods, and it hides the symmetry between the goods. The course's written solutions (for instance, the solution to Problem Set 2, Question 3) use instead the method of **Lagrange multipliers**. The lecturer leaves the calculus to the recitation section, so here is the method in full.

To maximize $u(x, y)$ subject to $p_x x + p_y y = I$, introduce a new variable $\lambda$ (Greek "lambda"), the **Lagrange multiplier**, and form the **Lagrangian**

$$
\mathcal{L}(x, y, \lambda) = u(x, y) + \lambda\,\big(I - p_x x - p_y y\big) .
$$

Then set all three partial derivatives to zero:

$$
\begin{aligned}
\frac{\partial \mathcal{L}}{\partial x} &= MU_x - \lambda p_x = 0,\\
\frac{\partial \mathcal{L}}{\partial y} &= MU_y - \lambda p_y = 0,\\
\frac{\partial \mathcal{L}}{\partial \lambda} &= I - p_x x - p_y y = 0 .
\end{aligned}
$$

The third equation is just the budget. The first two say $MU_x/p_x = \lambda$ and $MU_y/p_y = \lambda$: both goods have the same bang for the buck, and $\lambda$ is that common value. Dividing the first equation by the second eliminates $\lambda$ and gives $MU_x/MU_y = p_x/p_y$. So the Lagrangian conditions are exactly the two conditions of Theorem 5.2, nothing more and nothing less. Their status is the same too: they are necessary at an interior optimum, and sufficiency or corners must still be checked, for example with Theorem 5.3.

**Why it works, geometrically.** The gradient $(MU_x, MU_y)$ of $u$ points perpendicular to the indifference curve, in the direction of fastest utility increase. The vector $(p_x, p_y)$ is perpendicular to the budget line. At a tangency the curve and the line have the same direction, so their perpendiculars are parallel: $(MU_x, MU_y) = \lambda\,(p_x, p_y)$ for some number $\lambda$. That vector equation is the first two Lagrangian conditions.

### What the multiplier means

> **Proposition 5.4 (the multiplier is the marginal utility of income)**
>
> Suppose the optimal choices $x(I)$, $y(I)$ are interior and differentiable in $I$, and let $V(I) = u\big(x(I), y(I)\big)$ be the highest utility attainable with income $I$. Then $V'(I) = \lambda$.

**Proof.** By the chain rule, $V'(I) = MU_x\, x'(I) + MU_y\, y'(I)$. At the optimum, $MU_x = \lambda p_x$ and $MU_y = \lambda p_y$, so $V'(I) = \lambda\big(p_x\, x'(I) + p_y\, y'(I)\big)$. The budget holds for every $I$: $p_x x(I) + p_y y(I) = I$. Differentiating this identity in $I$ gives $p_x x'(I) + p_y y'(I) = 1$. Hence $V'(I) = \lambda$. ∎

So $\lambda$ measures how many utils one more dollar of income buys, when it is spent optimally. That fits the bang-for-the-buck reading: at the optimum every good gives $\lambda$ utils per dollar, so the next dollar gives $\lambda$ wherever it goes. One caution: since utility is ordinal, the *number* $\lambda$ depends on which utility function you use to represent the preferences, exactly as marginal utilities do (Chapter 4). The demands $x$ and $y$ do not.

### Cobb–Douglas demand

The most important application in the course is the Cobb–Douglas consumer of Chapter 4.

> **Theorem 5.5 (Cobb–Douglas demand)**
>
> Let $u(x, y) = x^a y^{1-a}$ with $0 < a < 1$, and let $p_x, p_y, I > 0$. The unique optimal bundle is $x^\ast = \dfrac{a\,I}{p_x}$ and $y^\ast = \dfrac{(1 - a)\,I}{p_y}$.
>
> The consumer spends the fraction $a$ of income on $x$ and the fraction $1 - a$ on $y$, whatever the prices.

**Proof by the Lagrangian.** Any bundle with $x = 0$ or $y = 0$ has utility $0$, while the bundle $(aI/p_x, (1-a)I/p_y)$ is affordable and has positive utility, so the optimum is interior. By Theorem 4.1 of Chapter 4, $\ln u = a\ln x + (1 - a)\ln y$ represents the same preferences, so it has the same optimum; it is easier to differentiate. With $\mathcal{L} = a\ln x + (1 - a)\ln y + \lambda(I - p_x x - p_y y)$:

$$
\frac{a}{x} = \lambda p_x, \qquad \frac{1 - a}{y} = \lambda p_y, \qquad p_x x + p_y y = I .
$$

From the first two, $p_x x = a/\lambda$ and $p_y y = (1 - a)/\lambda$. Add them and use the budget: $I = p_x x + p_y y = a/\lambda + (1 - a)/\lambda = 1/\lambda$, so $\lambda = 1/I$. Then $p_x x = aI$ and $p_y y = (1 - a)I$, which are the formulas. Uniqueness: along the budget line $R = \frac{a}{1-a}\frac{y}{x}$ is strictly decreasing, so Theorem 5.3(a) applies. ∎

**Second proof, by substitution** (the method of the course's Lauren problem). Put $y = (I - p_x x)/p_y$ into $\ln u$: $h(x) = a\ln x + (1 - a)\ln(I - p_x x) - (1 - a)\ln p_y$. Then

$$
h'(x) = \frac{a}{x} - \frac{(1 - a)\,p_x}{I - p_x x} = 0 \;\Longrightarrow\; a\,(I - p_x x) = (1 - a)\,p_x x \;\Longrightarrow\; aI = p_x x .
$$

The middle step cross-multiplies (both denominators are positive on the open interval); the last step expands, $aI - a p_x x = p_x x - a p_x x$, and cancels $-a p_x x$ on both sides. So $x^\ast = aI/p_x$ again.

Check against the lecture: $a = \tfrac12$, $I = 96$, $p_x = 8$, $p_y = 16$ give $x^\ast = 48/8 = 6$ and $y^\ast = 48/16 = 3$. That is bundle D. The course's recitation notes do the same for $u = xy$, which represents the same preferences as $\sqrt{xy}$, and find $x^\ast = I/(2p_x)$, $y^\ast = I/(2p_y)$.

> **Worked example 5.4: a Cobb–Douglas consumer, start to finish**
>
> Let $u = x^{0.4} y^{0.6}$, $p_x = 5$, $p_y = 10$, $I = 150$.
>
> *Lagrangian on the log form.* $\mathcal{L} = 0.4\ln x + 0.6\ln y + \lambda(150 - 5x - 10y)$. Conditions: $0.4/x = 5\lambda$, $0.6/y = 10\lambda$, $5x + 10y = 150$. So $x = 0.08/\lambda$ and $y = 0.06/\lambda$. The budget gives $5(0.08/\lambda) + 10(0.06/\lambda) = 1/\lambda = 150$, so $\lambda = 1/150$, $x^\ast = 12$, $y^\ast = 9$.
>
> *Formula check.* $aI/p_x = 0.4 \cdot 150/5 = 12$ and $(1-a)I/p_y = 0.6\cdot 150/10 = 9$.
>
> *Both conditions.* Budget: $5\cdot 12 + 10\cdot 9 = 60 + 90 = 150$. Tangency: $|MRS| = \frac{0.4}{0.6}\cdot\frac{9}{12} = \frac23 \cdot \frac34 = \frac12 = \frac{5}{10}$.
>
> *Spending shares.* \$60 on $x$ is $40\%$ of \$150; \$90 on $y$ is $60\%$: the exponents.
>
> *Utility and the multiplier.* $u^\ast = 12^{0.4}\, 9^{0.6} \approx 10.10$. With the log form, $\lambda = 1/I = 1/150$: one more dollar raises $\ln u$ by about $1/150$. Check by Proposition 5.4: the maximum of $\ln u$ is $V(I) = 0.4\ln(0.4I/5) + 0.6\ln(0.6I/10)$, and $V'(I) = 0.4/I + 0.6/I = 1/I$.

## 5.8 Demand functions

### From one optimum to a whole function

So far we have solved for one bundle at one set of prices and income. But the formulas of Theorem 5.5 did more than that: $x^\ast = aI/p_x$ is valid for *every* positive $p_x$, $p_y$ and $I$. A formula like this is the goal of consumer theory.

> **Definition: demand function**
>
> The **demand function** for good $x$ gives the optimal quantity of $x$ as a function of all prices and income, $x^\ast = x(p_x, p_y, I)$, and similarly $y^\ast = y(p_x, p_y, I)$. They are obtained by solving the consumer's constrained maximization problem with the prices and income left as letters. (These are often called *Marshallian* demand functions, after the economist Alfred Marshall.)

The course's recitation notes write them exactly this way, as $x^\ast(P_x, P_y, I)$ and $y^\ast(P_x, P_y, I)$, and Problem Set 3 asks for $Q_S(p_S, p_C, I)$. A demand function contains three kinds of information, and each is a later object of this course.

- Hold $p_y$ and $I$ fixed and vary $p_x$: you get the **demand curve** for $x$ (quantity against own price).
- Hold both prices fixed and vary $I$: you get how consumption responds to income (Chapter 6 calls the graph an *Engel curve*).
- Vary $p_y$: you learn whether the goods are complements or substitutes in demand.

### Two properties every demand function has

> **Theorem 5.6 (properties of demand)**
>
> Suppose the consumer's preferences satisfy non-satiation and the optimum is unique for all prices and incomes. Then (a) the demands exhaust the budget: $p_x\, x(p_x, p_y, I) + p_y\, y(p_x, p_y, I) = I$; and (b) the demands are **homogeneous of degree zero**: $x(t p_x, t p_y, t I) = x(p_x, p_y, I)$ for every $t > 0$, and similarly for $y$.

**Proof.** (a) is Theorem 5.2(a): a bundle with money left over is beaten by one that spends it. (The proof there used a positive marginal utility of $y$; any form of non-satiation that guarantees "a little more of some good is better" works the same way.) (b) By Theorem 5.1(b), multiplying all prices and income by $t$ leaves the budget set unchanged. The utility function is unchanged too. So the problem "maximize $u$ over the set" is literally the same problem, and its unique solution is the same bundle. ∎

Part (b) is the precise form of the statement that pure inflation, in which every price and every wage rise by the same percentage, changes nothing real. Check it on Cobb–Douglas: $a(tI)/(tp_x) = aI/p_x$.

### Reading the Cobb–Douglas demand function

For $u = x^a y^{1-a}$ the demand functions are $x = aI/p_x$ and $y = (1-a)I/p_y$. Each part of the formula says something.

- **Own price.** $x$ is inversely proportional to $p_x$: the demand curve is a rectangular hyperbola. Spending on movies, $p_x x = aI$, does not change when $p_x$ changes. In the language of Chapter 3, this is a demand with constant price elasticity $E_D = -1$, unit elastic everywhere. Directly: $\dfrac{dx}{dp_x}\cdot\dfrac{p_x}{x} = -\dfrac{aI}{p_x^2}\cdot\dfrac{p_x}{aI/p_x} = -1$.
- **Income.** $x$ is proportional to $I$: doubling income doubles consumption of both goods. Both goods are *normal* (consumption rises with income), with income elasticity exactly 1.
- **Other price.** $x$ does not contain $p_y$ at all. A change in the price of pizza leaves the number of movies unchanged, because the movie *budget* $aI$ is fixed. This is a special feature of Cobb–Douglas, not a law; the lecturer remarks that the choice of functional form will turn out to matter, and Section 5.9 shows demands where the other price matters a great deal.

> **Worked example 5.5: tracing the demand curve for movies, and the pizza tax**
>
> Keep the lecture's consumer, $u = \sqrt{xy}$ (so $a = \tfrac12$), with $I = 96$ and $p_y = 16$. The demand function for movies becomes $x = 48/p_x$.
>
> | $p_x$ | 4 | 8 | 12 | 16 |
> |---|---|---|---|---|
> | $x^\ast$ | 12 | 6 | 4 | 3 |
> | $y^\ast$ | 3 | 3 | 3 | 3 |
> | spending on movies | 48 | 48 | 48 | 48 |
>
> Each column is a separate tangency: the budget line pivots about the pizza intercept 6, and the optimum slides along the horizontal line $y = 3$.
>
> *The pizza tax.* Now return $p_x$ to 8 and impose the lecture's 50 percent tax on pizza, so the consumer pays $p_y = 24$. Pizza demand falls from $48/16 = 3$ to $48/24 = 2$; movies stay at 6. The tax does lower pizza consumption, as the lecturer says it will in general. Utility falls from $\sqrt{18} \approx 4.24$ to $\sqrt{12} \approx 3.46$, and the government collects $8 \times 2 = 16$ dollars.

<!-- visual:f5-4 -->

The figure above shows where a demand curve comes from. The upper panel shows three budget lines for the movie prices 8, 12 and 16, each with its tangent indifference curve; the lower panel plots each optimal number of movies against its price. Read the panels vertically: every point of the demand curve is a tangency of the upper panel. Chapter 6 takes this construction apart into income and substitution effects.

## 5.9 When the tangency fails: perfect complements and perfect substitutes

Chapter 4 met two extreme kinds of preferences. In both, the reasoning of Theorem 5.2 breaks down, and the course treats both in its recitation notes and problem sets. They are worth studying precisely because the tangency rule gives a wrong answer for them, and seeing why sharpens your understanding of when it is right.

### Perfect complements: the optimum is at the kink

The recitation's example is $u(x, y) = \min(x, y/4)$: the consumer uses four units of $y$ with each unit of $x$ and gets nothing from any excess. The indifference curves are L-shapes with their corners on the ray $y = 4x$. At a corner the curve has no single slope, so $MU_x/MU_y$ is undefined and "MRS = price ratio" cannot even be written down. Calculus fails; logic does not.

> **Theorem 5.7 (perfect-complements demand)**
>
> Let $u = \min(x/\alpha,\ y/\beta)$ with $\alpha, \beta > 0$: the consumer uses $\beta$ units of $y$ for every $\alpha$ units of $x$. With prices $p_x, p_y > 0$ and income $I > 0$, the unique optimum is on the ray $x/\alpha = y/\beta$ and is
>
> $x^\ast = \dfrac{\alpha I}{\alpha p_x + \beta p_y}, \qquad y^\ast = \dfrac{\beta I}{\alpha p_x + \beta p_y}$.

**Proof.** First, an optimum must lie on the ray. Suppose a bundle has $x/\alpha > y/\beta$, so its utility is $y/\beta$ and some $x$ is wasted. Replace $x$ by $x' = \alpha y/\beta < x$: utility is still $y/\beta$, and $p_x(x - x') > 0$ dollars are freed. Spending them on a little more of both goods in the proportion $\alpha : \beta$ raises both $x'/\alpha$ and $y/\beta$, so utility strictly rises. The case $x/\alpha < y/\beta$ is the same with the roles exchanged. So no bundle off the ray is optimal. On the ray write $x = \alpha s$ and $y = \beta s$, where $s \ge 0$ is the utility level. The cost is $(\alpha p_x + \beta p_y)\,s$. Utility $s$ increases with cost, so the consumer spends all of $I$: $s = I/(\alpha p_x + \beta p_y)$. Multiplying by $\alpha$ and $\beta$ gives the formulas. ∎

For the recitation's $\min(x, y/4)$ we have $\alpha = 1$ and $\beta = 4$, so $x^\ast = I/(p_x + 4p_y)$ and $y^\ast = 4I/(p_x + 4p_y)$. The recitation writes the same answer in the form $y^\ast = I/(\tfrac14 p_x + p_y)$, $x^\ast = \tfrac14 I/(\tfrac14 p_x + p_y)$; multiply the numerator and denominator by 4 to see that they agree. Its method is exactly the proof's: impose $x^\ast = \tfrac14 y^\ast$, then substitute into the budget.

> **Worked example 5.6: tea and sugar**
>
> Sam takes exactly two sugar cubes in each cup of tea: $u = \min(x, y/2)$, $x$ cups of tea and $y$ cubes. Tea costs \$0.50 a cup and sugar \$0.10 a cube; Sam spends \$7 a week on the two.
>
> *The kink.* An optimum has $y = 2x$. Then the budget reads $0.5x + 0.1(2x) = 0.7x = 7$, so $x^\ast = 10$ cups and $y^\ast = 20$ cubes. Formula check: $\alpha = 1$, $\beta = 2$, $x^\ast = 7/(0.5 + 0.2) = 10$.
>
> *Why not a tangency?* At $(10, 20)$ the indifference curve has a corner: above it the curve is vertical, to the right of it horizontal. Many lines pass through the corner touching the curve only there, including the budget line of slope $-5$. There is no equality of slopes to solve.
>
> *Cross-price effect.* If sugar rises to \$0.25 a cube, $x^\ast = 7/(0.5 + 0.5) = 7$ cups and $y^\ast = 14$ cubes. A higher price of *sugar* lowers the demand for *tea*: the goods are complements in demand, the opposite of the Cobb–Douglas case where the other price had no effect.

### Perfect substitutes: the optimum is usually a corner

The lecture's own example of a corner solution is its Figure 5-5. Keep the budget line $8x + 16y = 96$ but give the consumer straight-line indifference curves, which, as the lecturer stresses, means a willingness to trade pizza for movies at the *same* rate no matter how many of each she has. The curves in the figure are flatter than the budget line: this consumer loves pizza relative to movies. She buys six pizzas and no movies.

Perfect substitutes have $u = \alpha x + \beta y$ with $\alpha, \beta > 0$. Then $MU_x = \alpha$ and $MU_y = \beta$ are constants, and so is the willingness to pay $R = \alpha/\beta$. Theorem 5.3 settles every case at once. Equivalently, compare the constant bangs for the buck $\alpha/p_x$ and $\beta/p_y$:

> **Theorem 5.8 (perfect-substitutes demand)**
>
> For $u = \alpha x + \beta y$: if $\alpha/p_x > \beta/p_y$, then $x^\ast = I/p_x$ and $y^\ast = 0$; if $\alpha/p_x < \beta/p_y$, then $x^\ast = 0$ and $y^\ast = I/p_y$; if $\alpha/p_x = \beta/p_y$, every bundle on the budget line is optimal.

**Proof.** Multiplying both sides by the positive number $p_x/\beta$, the comparison $\alpha/p_x > \beta/p_y$ is the same as $\alpha/\beta > p_x/p_y$, that is, $R > p_x/p_y$ everywhere. This is case (b) of Theorem 5.3. The other two cases are (c) and (d). ∎

The demand function for $x$ is therefore a *jump*: zero when $x$ is the worse buy per dollar, everything when it is the better one, and undetermined at the switch-over price. A tiny price change can move the consumer from one corner to the other.

> **Worked example 5.7: the lecture's corner, with numbers**
>
> Give the pizza-lover of the lecture's Figure 5-5 the utility $u = x + 3y$: one pizza is worth three movies to her, at any quantities. Her $|MRS| = 1/3$, flatter than the budget line's $1/2$.
>
> *Bang for the buck.* Movies: $1/8 = 0.125$ utils per dollar. Pizza: $3/16 = 0.1875$ utils per dollar. Pizza wins at every bundle, so she buys $96/16 = 6$ pizzas and no movies, with $u = 18$. That is the lecture's answer.
>
> *What the tangency formula would do.* There is no bundle where $1/3 = 1/2$, so the equations of Theorem 5.2 have no solution at all. Had we blindly applied a formula that assumes an interior optimum, we would have got nonsense.
>
> *Her demand curve for pizza.* With $I = 96$ and $p_x = 8$, pizza is the better buy when $3/p_y > 1/8$, that is $p_y < 24$. So $y^\ast = 96/p_y$ for $p_y < 24$ and $y^\ast = 0$ for $p_y > 24$. At exactly $p_y = 24$ she is indifferent among all bundles on the budget line, from 0 to 4 pizzas. Notice the coincidence with the lecture's 50 percent pizza tax: it raises the price to exactly \$24, the knife-edge price for this consumer.

## 5.10 Corner solutions with smooth preferences

Corners are not only a curiosity of straight-line indifference curves. They also occur with perfectly smooth, bowed-in curves, whenever the curves cross an axis. The lecturer's warning is the practical rule: when you solve these problems you may end up with a negative quantity, and "if an answer looks wrong, it is wrong". A negative quantity means the optimum is a corner, with zero of one good and the whole budget on the other.

Problem Set 2, Question 3 is the course's example. The utility function is quasi-linear (Chapter 4), $u = \sqrt{x} + y$, the price of $y$ is 1, the price of $x$ is $p$, and income is $m$.

*The Lagrangian route* (the written solution's method). With $\mathcal{L} = \sqrt{x} + y + \lambda(m - px - y)$ the conditions are $\tfrac{1}{2}x^{-1/2} = \lambda p$, $1 = \lambda$, and $px + y = m$. So $\lambda = 1$ and $\tfrac{1}{2\sqrt{x}} = p$, giving $x = \dfrac{1}{4p^2}$. Then $y = m - p\cdot\dfrac{1}{4p^2} = m - \dfrac{1}{4p}$.

*The check.* This $y$ is negative when $m < 1/(4p)$. That is the "wrong-looking answer". The tangency formula found the point where the indifference curve has the budget line's slope, but that point lies below the horizontal axis, outside the budget set.

*The right answer, from Theorem 5.3.* Along the budget line, $R(x) = MU_x/MU_y = 1/(2\sqrt{x})$ is strictly decreasing. Its smallest value on the budget line is at the movie end $x = m/p$. If $R(m/p) \ge p$, which works out to $m \le 1/(4p)$, then $R(x) > p$ at every interior point, and case (b) of the theorem puts the optimum at the corner $x = m/p$, $y = 0$. If instead $m > 1/(4p)$, the candidate above has $y > 0$, so it is an interior point where $R = p$, and case (a) makes it the unique optimum. So:

$$
\big(x^\ast, y^\ast\big) =
\begin{cases}
\left(\dfrac{1}{4p^2},\ m - \dfrac{1}{4p}\right) & \text{if } m \ge \dfrac{1}{4p},\\[2ex]
\left(\dfrac{m}{p},\ 0\right) & \text{if } m \le \dfrac{1}{4p}.
\end{cases}
$$

The two formulas agree at $m = 1/(4p)$, where $x = 1/(4p^2)$ and $y = 0$, so the demand is continuous in income. This is the course's solution, which distinguishes exactly these cases of low and high income.

**What the corner condition says.** At the corner $(m/p, 0)$, the consumer would like to buy *more* $x$ and *negative* $y$ (sell pizza), but cannot. The inequality $MU_x/p_x \ge MU_y/p_y$ replaces the equality: the last dollar on $x$ is worth at least as much as a dollar on $y$, and there is no $y$ left to move a dollar from. In general, at an optimum every good that is bought has the same bang for the buck, and every good that is *not* bought has a bang for the buck no larger than that common value. (In more advanced courses these are the Kuhn–Tucker conditions; we only need the idea.)

Why did Cobb–Douglas never give a corner? Because $R = \frac{a}{1-a}\frac{y}{x}$ grows without bound as $x \to 0$ and falls to 0 as $y \to 0$. The first movie is infinitely valuable relative to pizza, and so is the first pizza, so the consumer always buys some of both. Quasi-linear utility is different: the marginal utility of $y$ is 1 even at $y = 0$, so the first pizza is not infinitely valuable.

> **Worked example 5.8: one consumer, two incomes**
>
> Let $u = \sqrt{x} + y$ with $p = 0.5$ and $p_y = 1$. The interior formula gives $x = 1/(4\cdot 0.25) = 1$, and the threshold income is $1/(4\cdot 0.5) = 0.5$.
>
> *High income, $m = 3$.* Since $3 \ge 0.5$: $x^\ast = 1$, $y^\ast = 3 - 0.5 = 2.5$. Check: $0.5 \cdot 1 + 2.5 = 3$, and $MU_x/p_x = \tfrac{1}{2\cdot 1}/0.5 = 1 = MU_y/p_y$.
>
> *Low income, $m = 0.3$.* The interior formula would give $y = 0.3 - 0.5 = -0.2$: wrong-looking, hence wrong. The optimum is the corner $x^\ast = 0.3/0.5 = 0.6$, $y^\ast = 0$. Check the corner condition: $MU_x/p_x = \dfrac{1}{2\sqrt{0.6}}/0.5 \approx 1.29 \ge 1 = MU_y/p_y$.
>
> *A pattern to remember.* Above the threshold, extra income goes entirely to $y$; $x$ stays at 1 whatever $m$ is. Below it, all income goes to $x$. Quasi-linear demand for $x$ does not depend on income once the consumer can afford her ideal amount, a fact Chapter 6 puts to use.

<!-- visual:f5-5 -->

The figure above collects the three ways the optimum can fail to be an interior tangency: a corner with straight indifference curves (the lecture's Figure 5-5), a kink with L-shaped curves, and a corner with smooth curves that cross an axis. In each panel the optimum is marked; only in the third does a tangency exist, and it is outside the budget set.

<!-- visual:i5-2 -->

This interactive lets you choose the preference type and watch both the optimal bundle and the whole demand curve for movies. Try three experiments. With Cobb–Douglas, change $p_y$ and see that the movie demand curve does not move. With perfect substitutes, slide $p_x$ slowly across the switch-over price and watch the bundle jump from one corner to the other. With quasi-linear preferences, lower income until the readout changes from "interior" to "corner".

## 5.11 Bent and capped budget lines

Everything so far assumed a straight budget line: each unit costs the same, however many you buy, and you may buy as many as you can afford. The lecturer notes that one could imagine the price of movies changing as you see more of them, says that this "gets complicated", and postpones it. The course does return to bent budget lines, most notably when Chapter 6 analyses food stamps. Here is the general idea, as a short conceptual extension. *Beyond the course:* the two cases below and their analysis are the author's, built from the chapter's tools.

**A quantity limit.** Suppose at most $\bar{x}$ units of $x$ may be bought (rationing, a sold-out venue, a cinema pass capped at a number of films per month). The budget set is the old triangle with everything to the right of $x = \bar{x}$ cut off. If the unconstrained optimum $x^\ast$ is at most $\bar{x}$, the cap does not bind and nothing changes. If $x^\ast > \bar{x}$, then on the budget line $g$ is increasing for all $x < x^\ast$ (Theorem 5.3), so the best allowed point is $x = \bar{x}$, $y = (I - p_x \bar{x})/p_y$. At that point $MU_x/p_x > MU_y/p_y$: the consumer would pay more than the price for another unit but is not allowed to buy it. This frustrated willingness to pay is what makes rationed goods attractive to resell.

**A price that changes with quantity.** Suppose the first $k$ units of $y$ cost $p_1$ each and further units cost $p_2$. Then the budget line is made of two straight pieces with different slopes, joined at $y = k$. With a quantity *discount* ($p_2 < p_1$) the corner of the boundary points in toward the origin, so the budget set is no longer convex (the straight segment joining two affordable bundles can leave the set), and there can be a tangency candidate on each piece. Theorem 5.3 applies to each piece separately; the optimum is the better of the candidates, which you find by comparing utilities. Exercise 15 works through such a case. With a quantity *surcharge* ($p_2 > p_1$) the corner points away from the origin, the set stays convex, and the optimum may sit exactly at the bend, much like the kink of perfect complements.

The lesson carries over to any shape. The slope of the budget boundary is always the market's rate of exchange at that point, the MRT, and the optimum is where your willingness to trade matches it, unless you are pushed into a corner, a cap or a bend.

## 5.12 Time is a budget too

The final application shows that "budget" need not mean money. Problem Set 2, Question 4 (also worked step by step in one of the course's problem-solving videos) is about Lauren, who has exactly 24 hours before her physics final, followed directly by her economics final. Her utility is $u(p, e) = 0.6\ln p + 0.4\ln e$, where $p$ and $e$ are her scores. Each hour of physics study adds 2 points; each hour of economics adds 3. Chapter 4, Exercise 13 solved for her best split by substitution. Here we see that her problem *is* a Cobb–Douglas budget problem in disguise, so the answer can be read off Theorem 5.5.

*The constraints.* The course's solution lists them: hours $H_p + H_e \le 24$ with $H_p, H_e \ge 0$, and the "production" relations $p = 2H_p$, $e = 3H_e$. As the video points out, since she only cares about her scores she will use all 24 hours, so $H_p + H_e = 24$.

*The budget in disguise.* Substitute $H_p = p/2$ and $H_e = e/3$:

$$
\frac{1}{2}\,p + \frac{1}{3}\,e = 24 .
$$

This is a budget line in which "income" is 24 hours, the "price" of a physics point is half an hour and the "price" of an economics point is a third of an hour. The prices are the opportunity costs in time: a physics point costs half an hour that could have produced 1.5 economics points.

*The answer.* $u = 0.6\ln p + 0.4\ln e$ represents the Cobb–Douglas preferences $p^{0.6}e^{0.4}$. By Theorem 5.5 she spends the fraction 0.6 of her "income" on physics and 0.4 on economics:

$$
H_p = 0.6 \times 24 = 14.4, \qquad H_e = 0.4 \times 24 = 9.6, \qquad p^\ast = 2(14.4) = 28.8, \qquad e^\ast = 3(9.6) = 28.8 .
$$

Her utility is $0.6\ln 28.8 + 0.4\ln 28.8 = \ln 28.8 \approx 3.36$. These are the numbers of the course's solution (the video concedes that they are not great test scores). The check of the tangency: $|MRS| = \frac{0.6/p}{0.4/e} = 1.5\,\frac{e}{p} = 1.5$, and the price ratio is $\frac{1/2}{1/3} = 1.5$.

> **Worked example 5.9: is the tutor worth it?**
>
> In part (e) of the problem, an economics tutor would raise Lauren's economics productivity to 5 points per hour, but going costs 4 of her 24 hours.
>
> *New budget.* 20 hours; a physics point still costs $\tfrac12$ hour, an economics point now $\tfrac15$ hour: $\tfrac12 p + \tfrac15 e = 20$.
>
> *New choice.* By the spending-share rule, $H_p = 0.6 \times 20 = 12$ and $H_e = 0.4 \times 20 = 8$. Scores $p = 24$, $e = 40$. Utility $0.6\ln 24 + 0.4\ln 40 \approx 1.9068 + 1.4756 = 3.382$.
>
> *Decision.* $3.382 > 3.360$: she should go, as the course's solution concludes. Her physics score falls from 28.8 to 24, but her economics score rises from 28.8 to 40.
>
> *How much time could the tutor cost before it stops paying?* (Beyond the course.) With $T$ hours and productivities $r_p$, $r_e$, the shares give $p = 0.6\,r_p T$ and $e = 0.4\,r_e T$, so the best utility is $\ln T + 0.6\ln(0.6\,r_p) + 0.4\ln(0.4\,r_e)$. Going is better exactly when $\ln(T'/24) + 0.4\ln(5/3) > 0$, that is $T' > 24\,(3/5)^{0.4} \approx 19.56$ hours. So the tutor is worth it as long as it costs less than about 4.4 hours.

The same idea, a budget of hours with a price attached to each use of an hour, returns later in the course with a different price: when the choice is between work and leisure, an hour of leisure costs the wage you could have earned in it.

## 5.13 Exercises

1. **(Computation)** A student has \$60 to spend on notebooks ($x$, \$4 each) and pens ($y$, \$3 each). (a) Write the budget line and find both intercepts and its slope. (b) What is the opportunity cost of one notebook, measured in pens, and of one pen, measured in notebooks? (c) Classify the bundles $(6, 12)$, $(9, 9)$ and $(3, 15)$ as on the budget line, inside the budget set, or unaffordable.
2. **(Computation)** Starting from Exercise 1, find the new intercepts and slope in each case separately, and say whether the line rotates, shifts in parallel or stays where it is: (a) the price of notebooks rises to \$6; (b) income falls to \$48; (c) both prices and income double; (d) a 25 percent tax is levied on pens.
3. **(Concept)** True or false? Give a reason or a counterexample. (a) If the price of $x$ and income both rise by 10 percent while $p_y$ stays the same, the consumer cannot be worse off. (b) At a utility-maximizing bundle the marginal utilities of the two goods are equal. (c) Any affordable bundle at which $|MRS| = p_x/p_y$ is a utility-maximizing bundle. (d) A consumer with Cobb–Douglas utility $x^a y^{1-a}$, $0 < a < 1$, facing positive prices and a positive income, always buys a positive amount of both goods.
4. **(Computation)** Omar spends his whole weekly food budget on apples (\$2 a kilo), bread (\$4 a loaf) and cheese (\$5 a block). At his current bundle the marginal utilities are 10 utils for a kilo of apples, 16 for a loaf and 25 for a block. (a) Compute the marginal utility per dollar of each good. (b) Is Omar maximizing utility? Which good should he spend less on, and roughly how much utility does he gain by moving \$4 of spending from it to apples? (c) With the other numbers unchanged, what would the marginal utility of bread have to be for his bundle to satisfy the equal-bang-for-the-buck condition?
5. **(Computation)** Let $u(x, y) = x y^2$, $p_x = 2$, $p_y = 4$ and $I = 60$. (a) Find $MU_x$, $MU_y$ and the willingness to pay $R = MU_x/MU_y$. (b) For each of the bundles $(10, 10)$, $(20, 5)$, $(6, 12)$ and $(5, 10)$, say whether it is on the budget line and, if so, in which direction along the line the consumer should move. (c) Prove that one of them is the unique optimum, using Theorem 5.3, and confirm it with the Cobb–Douglas demand formulas.
6. **(Computation)** Maximize $u = x^{1/4} y^{3/4}$ subject to $3x + 6y = 120$ by the Lagrangian method. (a) Use the log form to find $x^\ast$, $y^\ast$ and the multiplier. (b) Find $u^\ast$, then compute $MU_x/p_x$ and $MU_y/p_y$ for the original $u$ at the optimum, and check that both equal $u^\ast/I$. (c) Explain why the multipliers in (a) and (b) are different numbers.
7. **(Computation)** (Adapted from Recitation 4.) A cook uses exactly three boxes of eggs ($y$) with each bag of flour ($x$), so her utility is $u = \min(x, y/3)$. Flour costs \$2 a bag, eggs \$1 a box, and she has \$50. (a) Find the optimal bundle. (b) Show that the affordable bundle $(12, 26)$ is worse. (c) The price of flour rises to \$7. Find the new bundle. What happens to her demand for eggs, whose price has not changed? (d) Why can the tangency condition not be used here?
8. **(Computation)** (Adapted from Problem Set 3.) Kai regards juice and water as perfect substitutes at the rate 1 to 3: one bottle of juice gives him exactly the same satisfaction as three bottles of water. He spends \$18 a week on drinks; juice costs \$4 a bottle and water \$1. (a) Write a utility function and find his optimal bundle and utility. (b) The price of juice falls to \$2. Find the new bundle and utility. (c) At the new juice price, how far could his budget fall before he is back at his original utility? (d) With juice back at \$4 and income at \$18, describe his demand curve for water as the price of water $p_W$ varies.
9. **(Computation)** Let $u = x^{0.3} y^{0.7}$ with $I = 200$ and $p_y = 7$. (a) Write the demand functions $x(p_x, p_y, I)$ and $y(p_x, p_y, I)$. (b) Tabulate $x^\ast$ and $y^\ast$ for $p_x = 2, 3, 5, 6$ and check that spending on $x$ is the same in every column. (c) At $p_x = 5$ the government subsidizes $x$ by 20 percent of its price. Find the new $x^\ast$ and the cost of the subsidy to the government. (d) Find the income elasticity of demand for $x$ and the effect of $p_y$ on $x^\ast$.
10. **(Computation)** (Adapted from Problem Set 2.) Let $u = 4\sqrt{x} + y$, with $p_y = 1$, $p_x = p$ and income $m$. (a) Use the Lagrangian to find the interior candidate. (b) For which incomes is it the optimum? Give the complete demand for $x$ and $y$, covering low and high incomes. (c) Take $p = 2$ and find the optimum for $m = 5$ and for $m = 1.5$; at the corner, verify the corner condition. (d) Keep $m = 5$ and write the demand for $x$ as a function of $p$. Find $x^\ast$ at $p = 0.5$.
11. **(Concept and computation)** For the lecture's consumer at D = (6, 3), with prices 8 and 16 and income 96, compute the Lagrange multiplier when her preferences are represented by (a) $u = \sqrt{xy}$, (b) $u = xy$, (c) $u = \tfrac12 \ln x + \tfrac12 \ln y$. Explain why the three answers differ although the bundle does not, and find the factor that links (a) and (b).
12. **(Application)** (Adapted from Problem Set 2.) Theo has 20 hours before two exams. Each hour of history study adds 4 points to his history score $h$; each hour of chemistry adds 2 points to his chemistry score $c$. His utility is $u = 0.25\ln h + 0.75\ln c$. (a) Write his constraints and turn them into a budget line in scores. What are the "prices" of a history point and of a chemistry point? (b) Find his optimal hours, scores and utility, and check the tangency condition. (c) A study group would raise his chemistry productivity to 3 points an hour, but attending costs 3 of his 20 hours. Should he join? (d) What is the largest number of hours the group could cost and still be worth joining?
13. **(Derivation)** (a) For $u = x^a y^b$ with $a, b > 0$ (the exponents need not add up to 1), prove that $x^\ast = \frac{a}{a + b}\cdot\frac{I}{p_x}$ and $y^\ast = \frac{b}{a + b}\cdot\frac{I}{p_y}$. (b) (Adapted from Problem Set 3.) Xia's utility is $4\ln S + 6\ln C$ for software $S$ and clothes $C$. Find her demand functions, her bundle when $p_S = 3$, $p_C = 2$ and $I = 30$, and her bundle after $p_S$ rises to 6. Is her MRS increasing or decreasing in $S$?
14. **(Proof)** For $u = x^a y^{1-a}$, $0 < a < 1$, let $V(p_x, p_y, I)$ be the highest utility attainable (the *indirect utility*). (a) Show that $V = a^a (1-a)^{1-a}\, I\, p_x^{-a}\, p_y^{-(1-a)}$. (b) Show that the Lagrange multiplier of the problem with this $u$ itself (not its logarithm) is $\lambda = u^\ast/I$, and confirm Proposition 5.4 by differentiating $V$ with respect to $I$. (c) Check both results with the numbers of Worked example 5.4.
15. **(Application)** *Beyond the course.* A phone plan charges \$2 per gigabyte for the first 12 GB of data in a month and \$0.50 per GB beyond that. Dina has \$40 to divide between data ($y$, in GB) and everything else ($x$, measured in dollars, so its price is 1), and her utility is $u = \sqrt{xy}$. (a) Find the equations of the two straight pieces of her budget boundary and the bundle at the bend. (b) Find the tangency candidate on each piece and check that each lies on its own piece. (c) Which bundle is optimal? Compare it with the bend. (d) Show that the budget set is not convex, and explain why Theorem 5.3 cannot be applied to the whole boundary at once.
16. **(Proof)** Suppose $u$ satisfies the hypotheses of Theorem 5.2, its partial derivatives are continuous and positive near the corner $(I/p_x, 0)$, and the optimum is that corner. (a) Prove that $MU_x/p_x \ge MU_y/p_y$ at the corner. (b) Show by an example that the inequality can be strict. (c) Explain why the dollar-moving argument of Section 5.6 yields only an inequality here.
17. **(Application)** *Beyond the course.* The lecture's consumer, $u = \sqrt{xy}$ with movies at \$8, pizzas at \$16 and \$96 a month, finds that her cinema allows each customer at most 4 tickets a month at the regular price. (a) Find her best bundle under the cap and her utility. (b) Show that the cap binds, and compute her marginal willingness to pay for a fifth movie, in dollars, at the capped bundle. (c) A reseller offers one extra ticket for $q$ dollars. Should she buy it if $q = 12$? If $q = 20$? Find the exact break-even price, and explain why it is below your answer to (b). (d) Would a cap of 7 tickets change anything?

### Solutions

> **Solution 5.1**
>
> (a) The budget line is $4x + 3y = 60$. All notebooks: $x = 60/4 = 15$. All pens: $y = 60/3 = 20$. Solving for $y$: $y = 20 - \tfrac43 x$, so the slope is $-p_x/p_y = -\tfrac43$.
>
> (b) One notebook costs \$4, which would buy $4/3 \approx 1.33$ pens: that is its opportunity cost. One pen costs \$3, which buys $3/4$ of a notebook.
>
> (c) $(6, 12)$ costs $24 + 36 = 60$: on the line. $(9, 9)$ costs $36 + 27 = 63 > 60$: unaffordable. $(3, 15)$ costs $12 + 45 = 57$: inside the budget set, with \$3 unspent.

> **Solution 5.2**
>
> (a) Notebook intercept $60/6 = 10$, pen intercept still $60/3 = 20$, slope $-6/3 = -2$. The line rotates inward about the pen intercept: a price change changes one intercept and the slope.
>
> (b) Intercepts $48/4 = 12$ and $48/3 = 16$; slope still $-4/3$. The line shifts inward parallel to itself: income changes only the intercepts.
>
> (c) Intercepts $120/8 = 15$ and $120/6 = 20$, slope $-8/6 = -\tfrac43$. Nothing moves, as Theorem 5.1(b) says: $8x + 6y \le 120$ is the same inequality as $4x + 3y \le 60$.
>
> (d) The consumer now pays $3 \times 1.25 = 3.75$ dollars per pen. Notebook intercept still 15, pen intercept $60/3.75 = 16$, slope $-4/3.75 = -16/15 \approx -1.067$. A tax is a price rise, so the line rotates inward about the notebook intercept.

> **Solution 5.3**
>
> (a) True. The new budget set is $1.1p_x x + p_y y \le 1.1I$. If $(x, y)$ was affordable before, $p_x x + p_y y \le I$, then multiplying by 1.1 gives $1.1p_x x + 1.1p_y y \le 1.1I$, and since $p_y y \ge 0$, also $1.1p_x x + p_y y \le 1.1 p_x x + 1.1 p_y y \le 1.1I$. Every old bundle is still affordable, so the best utility cannot fall. (In effect pizza became cheaper relative to income: with the lecture's numbers the movie intercept stays at $105.6/8.8 = 12$ while the pizza intercept rises from 6 to $105.6/16 = 6.6$.)
>
> (b) False. The condition is equal marginal utility *per dollar*. For the lecture's consumer at D, $MU_x = 3/(2\sqrt{18}) \approx 0.354$ and $MU_y = 6/(2\sqrt{18}) \approx 0.707$: unequal, but $0.354/8 = 0.707/16 \approx 0.0442$. Marginal utilities are equal at the optimum only when the prices are equal.
>
> (c) False. For $u = \sqrt{xy}$ with prices 8 and 16 and income 96, the bundle $(4, 2)$ has $|MRS| = y/x = 0.5 = p_x/p_y$ and costs $32 + 32 = 64$, so it is affordable. But it leaves \$32 unspent and $\sqrt{8} < \sqrt{18}$. The slope condition must be combined with spending the budget.
>
> (d) True. By Theorem 5.5, $x^\ast = aI/p_x > 0$ and $y^\ast = (1-a)I/p_y > 0$. The reason, from Section 5.10: $R = \frac{a}{1-a}\frac{y}{x}$ becomes arbitrarily large as $x \to 0$ and tends to 0 as $y \to 0$, so neither corner can be optimal.

> **Solution 5.4**
>
> (a) Apples $10/2 = 5$, bread $16/4 = 4$, cheese $25/5 = 5$ utils per dollar.
>
> (b) No: bread gives the least per dollar, so he should spend less on it. Taking \$4 from bread gives up one loaf, about 16 utils; spent on apples it buys 2 kilos, about $2 \times 10 = 20$ utils. The net gain is roughly 4 utils. "Roughly", because marginal utilities change as he reshuffles: with fewer loaves the marginal utility of bread rises, and with more apples that of apples falls. That is exactly what pushes the three ratios together.
>
> (c) He needs $MU_B/4 = 5$, so $MU_B = 20$ utils.

> **Solution 5.5**
>
> (a) $MU_x = y^2$, $MU_y = 2xy$, so for $x, y > 0$, $R = y^2/(2xy) = y/(2x)$. The price ratio is $p_x/p_y = 2/4 = 0.5$.
>
> (b) $(10, 10)$ costs $20 + 40 = 60$: on the line, and $R = 10/20 = 0.5$, equal to the price ratio. $(20, 5)$ costs $40 + 20 = 60$: on the line, $R = 5/40 = 0.125 < 0.5$, so the next unit of $x$ is worth less than its price in $y$: move toward fewer $x$ and more $y$. $(6, 12)$ costs $12 + 48 = 60$: on the line, $R = 12/12 = 1 > 0.5$: move toward more $x$. $(5, 10)$ costs $10 + 40 = 50$: inside the set with \$10 unspent, so it cannot be optimal whatever $R$ is.
>
> (c) On the budget line $y = (60 - 2x)/4 = 15 - x/2$, so $R(x) = (15 - x/2)/(2x) = 7.5/x - 0.25$, which is strictly decreasing on $0 < x < 30$. It equals 0.5 when $7.5/x = 0.75$, that is $x = 10$. By Theorem 5.3(a), $(10, 10)$ is the unique optimum. Check: $x y^2 = \big(x^{1/3}y^{2/3}\big)^3$ is an increasing transformation of Cobb–Douglas with $a = \tfrac13$, so $x^\ast = \tfrac13\cdot 60/2 = 10$ and $y^\ast = \tfrac23 \cdot 60/4 = 10$.

> **Solution 5.6**
>
> (a) $\mathcal{L} = \tfrac14\ln x + \tfrac34\ln y + \lambda(120 - 3x - 6y)$. The conditions are $\frac{1}{4x} = 3\lambda$, $\frac{3}{4y} = 6\lambda$ and $3x + 6y = 120$. The first two give $3x = \frac{1}{4\lambda}$ and $6y = \frac{3}{4\lambda}$. Adding them and using the budget: $120 = \frac{1}{4\lambda} + \frac{3}{4\lambda} = \frac{1}{\lambda}$, so $\lambda = 1/120$. Then $3x = 30$, $x^\ast = 10$, and $6y = 90$, $y^\ast = 15$.
>
> (b) $u^\ast = 10^{1/4}\,15^{3/4} = 10\cdot 1.5^{3/4} \approx 13.554$. $MU_x = \tfrac14 (y/x)^{3/4} = \tfrac14 (1.5)^{3/4} \approx 0.33885$, so $MU_x/p_x \approx 0.11295$. $MU_y = \tfrac34 (x/y)^{1/4} = \tfrac34(2/3)^{1/4} \approx 0.67770$, so $MU_y/p_y \approx 0.11295$. And $u^\ast/I = 13.554/120 \approx 0.11295$. All three agree.
>
> (c) The multiplier is the marginal utility of income (Proposition 5.4), measured in the units of whichever utility function you use. For $\ln u$, one more dollar raises $\ln u$ by $1/120$; since $d(\ln u) = du/u$, it raises $u$ by about $u^\ast/120$. The two numbers differ by the factor $u^\ast$, but the bundle $(10, 15)$ is the same.

> **Solution 5.7**
>
> (a) An optimum lies on the kink ray $y = 3x$. The budget then reads $2x + 1\cdot 3x = 5x = 50$, so $x^\ast = 10$ and $y^\ast = 30$, with $u = 10$. Theorem 5.7 with $\alpha = 1$, $\beta = 3$ agrees: $x^\ast = 50/(2 + 3) = 10$.
>
> (b) $(12, 26)$ costs $24 + 26 = 50$, so it is affordable, but $u = \min(12, 26/3) = 26/3 \approx 8.67 < 10$. Twelve bags of flour need 36 boxes of eggs, but she has only 26, so about $12 - 26/3 \approx 3.3$ bags cannot be used for lack of eggs; that money was wasted.
>
> (c) $x^\ast = 50/(7 + 3) = 5$ and $y^\ast = 15$. Her demand for eggs halves, from 30 to 15 boxes, although eggs cost the same: the goods are complements, so a higher flour price lowers egg demand.
>
> (d) At $(10, 30)$ the indifference curve has a corner. Just to the right, extra flour adds nothing ($MU_x = 0$); just above, extra eggs add nothing ($MU_y = 0$); at the corner itself the partial derivatives do not exist. There is no single slope to set equal to $-p_x/p_y = -2$.

> **Solution 5.8**
>
> (a) Measure utility in water-equivalents: $u = 3J + W$. Bang for the buck: juice $3/4 = 0.75$ utils per dollar, water $1/1 = 1$. Water is the better buy at every bundle, so by Theorem 5.8 he buys $W = 18$, $J = 0$, and $u = 18$.
>
> (b) At \$2, juice gives $3/2 = 1.5$ utils per dollar, more than water's 1. He switches to the other corner: $J = 18/2 = 9$, $W = 0$, $u = 27$.
>
> (c) At the new prices the cheapest utility comes from juice, at 1.5 utils per dollar. Utility 18 costs $18/1.5 = 12$ dollars (6 bottles of juice). His budget could fall by $18 - 12 = 6$ dollars.
>
> (d) Water is the better buy when $1/p_W > 3/4$, that is $p_W < 4/3$. So $W^\ast = 18/p_W$ for $p_W < 4/3$, $W^\ast = 0$ for $p_W > 4/3$, and at $p_W = 4/3$ any amount from 0 to $18/(4/3) = 13.5$ bottles is optimal. The demand curve is a hyperbola for low prices that drops vertically to zero at $p_W = 4/3$.

> **Solution 5.9**
>
> (a) With $a = 0.3$: $x = 0.3I/p_x$ and $y = 0.7I/p_y$. With $I = 200$ and $p_y = 7$: $x = 60/p_x$ and $y = 140/7 = 20$.
>
> (b) For $p_x = 2, 3, 5, 6$: $x^\ast = 30, 20, 12, 10$, and $y^\ast = 20$ in every case. Spending on $x$ is $2\cdot 30 = 3\cdot 20 = 5\cdot 12 = 6\cdot 10 = 60$ dollars, 30 percent of income.
>
> (c) The consumer pays $5 \times 0.8 = 4$ dollars, so $x^\ast = 60/4 = 15$. The government pays \$1 on each of 15 units: \$15.
>
> (d) $\frac{\partial x}{\partial I}\cdot\frac{I}{x} = \frac{0.3}{p_x}\cdot\frac{I}{0.3I/p_x} = 1$: income elasticity 1. Since $p_y$ does not appear in $x = 0.3I/p_x$, the effect of $p_y$ on $x^\ast$ is zero.

> **Solution 5.10**
>
> (a) $\mathcal{L} = 4\sqrt{x} + y + \lambda(m - px - y)$. Conditions: $\frac{2}{\sqrt{x}} - \lambda p = 0$, $1 - \lambda = 0$, $px + y = m$. So $\lambda = 1$, $\sqrt{x} = 2/p$, $x = 4/p^2$, and $y = m - p\cdot 4/p^2 = m - 4/p$.
>
> (b) The candidate is in the budget set only if $y \ge 0$, that is $m \ge 4/p$. Along the budget line $R(x) = MU_x/MU_y = 2/\sqrt{x}$ is strictly decreasing, so for $m \ge 4/p$ Theorem 5.3(a) makes the candidate the optimum (at $m = 4/p$ it is the corner itself). For $m < 4/p$, the smallest value of $R$ on the line, at $x = m/p$, is $2/\sqrt{m/p}$, and $2/\sqrt{m/p} > p$ is equivalent to $4 > mp$, which holds. So $R > p$ at every interior point and Theorem 5.3(b) gives the corner. Demand: $(4/p^2,\ m - 4/p)$ if $m \ge 4/p$, and $(m/p,\ 0)$ if $m \le 4/p$; the two agree at $m = 4/p$.
>
> (c) With $p = 2$ the threshold is $4/2 = 2$. For $m = 5$: $x^\ast = 4/4 = 1$, $y^\ast = 5 - 2 = 3$. Check: $2\cdot 1 + 3 = 5$, and $MU_x/p = (2/1)/2 = 1 = MU_y/p_y$. For $m = 1.5 < 2$: the interior formula gives $y = 1.5 - 2 = -0.5$, impossible; the optimum is $x^\ast = 1.5/2 = 0.75$, $y^\ast = 0$. Corner condition: $MU_x/p = \big(2/\sqrt{0.75}\big)/2 = 1/\sqrt{0.75} \approx 1.155 \ge 1 = MU_y/p_y$.
>
> (d) With $m = 5$ the interior case needs $5 \ge 4/p$, that is $p \ge 0.8$. So $x^\ast = 4/p^2$ for $p \ge 0.8$ and $x^\ast = 5/p$ for $p \le 0.8$; both give $6.25$ at $p = 0.8$. At $p = 0.5$: $x^\ast = 5/0.5 = 10$, $y^\ast = 0$, and indeed $R = 2/\sqrt{10} \approx 0.632 > 0.5$.

> **Solution 5.11**
>
> (a) $MU_x = \frac{y}{2\sqrt{xy}} = \frac{3}{2\sqrt{18}} \approx 0.35355$, so $\lambda = MU_x/p_x \approx 0.044194$. Check with pizza: $MU_y = \frac{6}{2\sqrt{18}} \approx 0.70711$ and $0.70711/16 \approx 0.044194$.
>
> (b) $MU_x = y = 3$ and $MU_y = x = 6$, so $\lambda = 3/8 = 6/16 = 0.375$.
>
> (c) $MU_x = \frac{1}{2x} = \frac{1}{12}$, so $\lambda = \frac{1}{12\cdot 8} = \frac{1}{96} = 1/I \approx 0.010417$.
>
> The multiplier is utils per dollar, and the size of a util depends on the representation; the bundle depends only on the ratio $MU_x/MU_y = y/x$, which is the same for all three (Chapter 4, Theorem 4.1). Since $xy = (\sqrt{xy})^2$, the chain rule multiplies every marginal utility by $2\sqrt{xy} = 2\sqrt{18} \approx 8.485$, and indeed $0.044194 \times 8.485 \approx 0.375$.

> **Solution 5.12**
>
> (a) Hours: $H_h + H_c \le 20$, $H_h, H_c \ge 0$; production: $h = 4H_h$, $c = 2H_c$. He uses every hour, because more of either score is better. Substituting $H_h = h/4$ and $H_c = c/2$: $\tfrac14 h + \tfrac12 c = 20$. A history point "costs" a quarter of an hour and a chemistry point half an hour.
>
> (b) His utility is the logarithm of $h^{0.25}c^{0.75}$, so by Theorem 5.5 he spends 25 percent of his hours on history and 75 percent on chemistry: $H_h = 5$, $H_c = 15$, $h = 20$, $c = 30$. Utility $0.25\ln 20 + 0.75\ln 30 \approx 0.7489 + 2.5509 = 3.2998$. Tangency: $|MRS| = \frac{0.25/h}{0.75/c} = \frac{c}{3h} = \frac{30}{60} = 0.5$, and the price ratio is $\frac{1/4}{1/2} = 0.5$. Budget: $20/4 + 30/2 = 20$.
>
> (c) Now 17 hours and $\tfrac14 h + \tfrac13 c = 17$. Shares: $H_h = 4.25$, $H_c = 12.75$, so $h = 17$ and $c = 38.25$. Utility $0.25\ln 17 + 0.75\ln 38.25 \approx 0.7083 + 2.7331 = 3.4414 > 3.2998$. He should join.
>
> (d) With $T$ hours and chemistry productivity $r$, the shares give $h = 4(0.25T) = T$ and $c = r(0.75T)$, so the best utility is $0.25\ln T + 0.75\ln(0.75rT) = \ln T + 0.75\ln(0.75r)$. (Check: $T = 20$, $r = 2$ gives $2.9957 + 0.3041 = 3.2998$.) Joining with $T'$ hours left is better exactly when $\ln T' + 0.75\ln 2.25 > \ln 20 + 0.75\ln 1.5$, that is $\ln(T'/20) + 0.75\ln 1.5 > 0$, or $T' > 20\,(2/3)^{0.75} \approx 14.76$. The group is worth joining if it costs less than about 5.24 hours.

> **Solution 5.13**
>
> (a) For $x, y > 0$, $\ln u = a\ln x + b\ln y$ represents the same preferences. Lagrangian conditions: $a/x = \lambda p_x$, $b/y = \lambda p_y$, $p_x x + p_y y = I$. The first two give $p_x x = a/\lambda$ and $p_y y = b/\lambda$; adding, $I = (a + b)/\lambda$, so $\lambda = (a + b)/I$. Then $p_x x = aI/(a + b)$ and $p_y y = bI/(a + b)$, which are the formulas. Any bundle with a zero has $u = 0$, while this one has $u > 0$, so the optimum is interior; and $R = \frac{a}{b}\frac{y}{x}$ is strictly decreasing along the budget line, so by Theorem 5.3(a) the candidate is the unique optimum. Shortcut: dividing $\ln u$ by $a + b > 0$ gives $\alpha\ln x + (1 - \alpha)\ln y$ with $\alpha = a/(a + b)$, so Theorem 5.5 applies directly.
>
> (b) With $a = 4$, $b = 6$: $S = 0.4I/p_S$ and $C = 0.6I/p_C$. At $p_S = 3$, $p_C = 2$, $I = 30$: $S = 12/3 = 4$ and $C = 18/2 = 9$ (cost $12 + 18 = 30$). At $p_S = 6$: $S = 12/6 = 2$ and $C = 9$, unchanged. $|MRS| = \frac{4/S}{6/C} = \frac{2C}{3S}$, which decreases as $S$ rises: diminishing MRS. At $(4, 9)$ it is $18/12 = 1.5 = p_S/p_C$.

> **Solution 5.14**
>
> (a) Substituting the demands of Theorem 5.5: $V = \left(\frac{aI}{p_x}\right)^a\left(\frac{(1-a)I}{p_y}\right)^{1-a} = a^a(1-a)^{1-a}\, I^{a + (1 - a)}\, p_x^{-a}\, p_y^{-(1-a)}$, and $I^{a + 1 - a} = I$.
>
> (b) $MU_x = a x^{a-1}y^{1-a} = a\,u/x$. At the optimum $p_x x^\ast = aI$, so $\lambda = MU_x/p_x = a u^\ast/(p_x x^\ast) = a u^\ast/(aI) = u^\ast/I$. The same comes from $y$: $(1-a)u^\ast/(p_y y^\ast) = (1-a)u^\ast/((1-a)I)$. By (a), $V$ is a constant times $I$, so $V'(I) = V/I = u^\ast/I = \lambda$, as Proposition 5.4 says.
>
> (c) With $a = 0.4$, $p_x = 5$, $p_y = 10$, $I = 150$: $V = 0.4^{0.4}\,0.6^{0.6}\cdot 150/(5^{0.4}\,10^{0.6}) \approx 10.10$, matching $12^{0.4}\,9^{0.6}$. So $\lambda = u^\ast/I \approx 10.10/150 \approx 0.0673$. Direct check: $MU_x/p_x = 0.4\,(9/12)^{0.6}/5 \approx 0.0673$.

> **Solution 5.15**
>
> (a) Spending on data is $2y$ for $y \le 12$ and $24 + 0.5(y - 12) = 18 + 0.5y$ for $y \ge 12$. So the boundary is piece 1: $x + 2y = 40$ for $0 \le y \le 12$, and piece 2: $x + 0.5y = 22$ for $12 \le y \le 44$. At the bend $y = 12$ and $x = 40 - 24 = 16$; both equations give it.
>
> (b) On the full line $x + 2y = 40$, Cobb–Douglas with $a = \tfrac12$ gives $x = 20$, $y = 10$; since $10 \le 12$ it lies on piece 1, and $u = \sqrt{200} \approx 14.14$. On the full line $x + 0.5y = 22$ it gives $x = 11$, $y = 22$; since $22 \ge 12$ it lies on piece 2, and $u = \sqrt{242} \approx 15.56$. Each satisfies its piece's tangency: $R = y/x = 0.5 = 1/2$ on piece 1 and $R = 2 = 1/0.5$ on piece 2.
>
> (c) The bend $(16, 12)$ has $u = \sqrt{192} \approx 13.86$, below both. The optimum is $(11, 22)$, with the higher utility. Check the spending: $11 + 24 + 0.5 \times 10 = 40$.
>
> (d) The bundles $(20, 10)$ and $(11, 22)$ are affordable, but their midpoint $(15.5, 16)$ costs $15.5 + 18 + 8 = 41.5 > 40$. The straight segment between two affordable bundles leaves the set, so the set is not convex. Moving along the boundary, the price ratio jumps from $1/2$ to $2$ at the bend, so $R(x) = p_x/p_y$ has two solutions, one on each piece, and $g$ has two local maxima. Theorem 5.3 assumes a single price ratio along the whole line; here it applies to each piece separately, and only a comparison of utilities picks the winner.

> **Solution 5.16**
>
> (a) Let $g(x) = u\big(x, (I - p_x x)/p_y\big)$ on $[0, b]$ with $b = I/p_x$. As in Theorem 5.2, $g'(x) = MU_y\big(R - p_x/p_y\big)$, and by the continuity assumption the one-sided derivative $g'(b)$ exists. Suppose $g'(b) < 0$. By the definition of the derivative, $\frac{g(b - h) - g(b)}{-h} \to g'(b) < 0$ as $h \to 0^+$, so $g(b - h) > g(b)$ for small $h > 0$. The bundle at $b - h$ is affordable, which contradicts the optimality of the corner. So $g'(b) \ge 0$. Since $MU_y > 0$, $R \ge p_x/p_y$, that is $MU_x/MU_y \ge p_x/p_y$; multiplying by $MU_y/p_x > 0$ gives $MU_x/p_x \ge MU_y/p_y$.
>
> (b) Worked example 5.8 at $m = 0.3$: at the corner $MU_x/p_x \approx 1.29 > 1 = MU_y/p_y$. Or perfect substitutes $u = x + y$ with $p_x = 1$, $p_y = 2$: the corner $(I, 0)$ has $1 > 0.5$.
>
> (c) With $y = 0$ there is no money on $y$ to move to $x$. The only feasible reshuffle moves a dollar from $x$ to $y$, and optimality says only that this does not help: $MU_y/p_y \le MU_x/p_x$. A gain from the opposite move is possible but forbidden by $y \ge 0$.

> **Solution 5.17**
>
> (a) Without a cap she would choose $(6, 3)$, which the cap forbids. Along the budget line $R = y/x$ is decreasing and equals $0.5$ at $x = 6$, so $g$ is increasing on $[0, 6]$ (Theorem 5.3). The best allowed point is therefore $x = 4$, $y = (96 - 32)/16 = 4$, with $u = \sqrt{16} = 4$, below $\sqrt{18} \approx 4.24$.
>
> (b) At $(4, 4)$, $R = 4/4 = 1 > 0.5$: she would give up a whole pizza for one more movie, but the market price is half a pizza. In dollars her marginal willingness to pay is $1 \times 16 = 16$ dollars against the \$8 price. Equivalently $MU_x/p_x = (4/8)/8 = 0.0625$ exceeds $MU_y/p_y = (4/8)/16 = 0.03125$.
>
> (c) With a fifth ticket at $q$ dollars her pizza money is $96 - 32 - q = 64 - q$, so $y = (64 - q)/16$. At $q = 12$: $y = 3.25$ and $u = \sqrt{5 \times 3.25} = \sqrt{16.25} \approx 4.031 > 4$: buy. At $q = 20$: $y = 2.75$ and $u = \sqrt{13.75} \approx 3.708 < 4$: do not. Break-even: $5(64 - q)/16 = 16$, so $64 - q = 51.2$ and $q = 12.8$ dollars. The \$16 of (b) values a tiny extra amount of movie at $(4, 4)$. A whole extra ticket moves her to more movies and less pizza, where by diminishing MRS each further bit of movie is worth less, so the whole unit is worth less than 16 times one unit at the margin. This is the lumpiness warning of Section 5.6.
>
> (d) No. Her unconstrained choice of 6 movies is within a cap of 7, so the cap does not bind and she still chooses $(6, 3)$.

## 5.14 Summary

A consumer cannot have everything because her spending is limited. With two goods, prices $p_x$, $p_y$ and income $I$, the affordable bundles form a triangle whose outer edge is the budget line $p_x x + p_y y = I$. Its intercepts are income divided by price, and its slope, the marginal rate of transformation, is $-p_x/p_y$: the market's rate of exchange, and the opportunity cost of one more unit of $x$. A price change rotates the line; an income change shifts it in parallel; a tax on a good is a price change; and scaling all prices and income together changes nothing.

The best affordable bundle is on the highest indifference curve that the budget set reaches. When the optimum contains both goods, two conditions pin it down: the slopes agree, $MU_x/MU_y = p_x/p_y$ (what you are willing to pay equals what you must pay), and the budget is spent. Rearranged, the first condition says every good bought gives the same marginal utility per dollar, a rule that holds for any number of goods. The Lagrangian produces the same conditions, and its multiplier is the marginal utility of income. For Cobb–Douglas preferences the result is the demand functions $x = aI/p_x$ and $y = (1-a)I/p_y$: fixed spending shares, unit price elasticity, no cross-price effect.

The tangency rule is necessary only for an interior optimum, and it is sufficient only when the willingness to pay falls along the budget line. Perfect complements put the optimum at the kink of an L, where no slope exists; perfect substitutes put it at a corner, with demand jumping from all to nothing at the switch-over price; smooth quasi-linear preferences put it at a corner when income is low, which shows up in the algebra as a negative quantity. In every case the test of Theorem 5.3 settles the matter: walk along the budget line in the direction in which willingness to pay exceeds the price.

- Budget line: $p_x x + p_y y = I$, intercepts $I/p_x$ and $I/p_y$, slope $-p_x/p_y$.
- Prices change the slope; income changes only the intercepts.
- Interior optimum: $MU_x/MU_y = p_x/p_y$ and $p_x x + p_y y = I$; equivalently $MU_x/p_x = MU_y/p_y$.
- Lagrangian: $\mathcal{L} = u + \lambda(I - p_x x - p_y y)$; $\lambda$ is the marginal utility of income.
- Cobb–Douglas demand: $x = aI/p_x$, $y = (1-a)I/p_y$.
- Perfect complements $\min(x/\alpha, y/\beta)$: $x = \alpha I/(\alpha p_x + \beta p_y)$.
- Perfect substitutes $\alpha x + \beta y$: buy only the good with the higher $\alpha/p_x$ or $\beta/p_y$.
- Corner: a good not bought has marginal utility per dollar no greater than the goods that are bought. A negative answer means a corner.
- Demand functions spend the whole budget and are homogeneous of degree zero in prices and income.
- Any fixed resource, such as hours, is a budget whose "prices" are opportunity costs.

## Sources

- MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, [course home page](https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/).
- 14.01SC Lecture 5 video and transcript, on budget constraints and consumer choice: the budget constraint and opportunity set, the marginal rate of transformation, price and income shifts, the pizza tax, the bundles A to E, the tangency condition, marginal benefit equals marginal cost, the bang-for-the-buck rearrangement, mental accounting, and the corner solution with perfect substitutes. Sections 5.1 to 5.6 and 5.9.
- 14.01SC Lecture 5 figures, "Budget Constraints" (Figures 5-1 to 5-5): Figures 5.1 to 5.3 and 5.5 of this chapter redraw them.
- 14.01SC Recitation 4 notes, "Demand functions": demand functions for perfect complements and for $u = xy$ (Section 5.9; Exercise 7 adapted).
- 14.01SC Problem Set 2, Question 3 and its solution (quasi-linear utility, low and high income cases; Section 5.10 and Exercise 10 adapted), and Question 4 and its solution (Lauren's study time; Section 5.12, Worked example 5.9 and Exercise 12 adapted).
- 14.01SC problem-solving video for Problem Set 2, "Constrained utility maximization" (Lauren's problem worked by substitution; Section 5.12).
- 14.01SC Problem Set 3, Question 3 (perfect substitutes, beer and soda; Exercise 8 adapted) and Question 4 (logarithmic utility and demand functions; Exercise 13(b) adapted).
- Libby Rittenberg and Timothy Tregarthen, *Principles of Microeconomics*, Chapter 7, "The Analysis of Consumer Choice" (the course textbook): budget line slope as rise over run, the utility-maximizing condition with $n$ goods, the warning that marginal utilities need not be equal, and the divisibility limitation (Sections 5.2 and 5.6).
- Supplementary, author-created: the proofs of Theorems 5.1 to 5.8 and Proposition 5.4, Worked examples 5.1, 5.3 to 5.8, the analysis of bent and capped budget lines in Section 5.11, the tutor break-even calculation in Worked example 5.9, and Exercises 15 and 17 go beyond the course materials and are marked as such where they appear.
