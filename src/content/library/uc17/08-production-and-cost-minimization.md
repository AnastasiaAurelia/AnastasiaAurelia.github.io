## 8.1 What does it cost to make a loaf of bread?

A baker who wants to know whether to bake 100 loaves a day or 120 needs one number above all others: how much more the extra 20 loaves will cost. A car maker deciding between a robot-heavy plant and a worker-heavy plant needs to know which one makes a given number of cars more cheaply at today's wages and machine prices. A city deciding whether to subsidise a factory wants to know whether doubling the factory would double its output, or more, or less. All three questions are about the same object: the link between what a firm puts in and what it gets out, and what that costs.

Chapters 4 to 7 opened up the demand curve and found utility maximization inside it. This chapter begins to open up the supply curve. Lecture 8 of 14.01 makes the plan explicit. The mechanics will feel familiar, because a firm choosing between workers and machines faces the same kind of tangency between a curve and a straight line that a consumer choosing between pizza and movies faced. But there is an extra layer. A consumer is handed a budget and prices. A firm is not handed a level of output: it must decide how much to produce, and it has a hand in the price as well. So the lecturer warns that producer theory takes about twice as many lectures as consumer theory.

The route of this chapter is:

1. describe technology by a *production function*, first with one input variable (the short run) and then with all inputs variable (the long run);
2. turn the production function into *costs*, first in the short run, where some costs are fixed;
3. find the *cheapest* way to produce any given output when all inputs can be chosen, by a tangency between an isoquant and an isocost line;
4. assemble those cheapest ways into the long-run cost curve and compare it with the short-run curves.

Chapter 9 then uses the cost curves to decide how much a competitive firm produces, which is where the supply curve finally appears.

## 8.2 The firm as a production function

### Inputs, outputs and the black box

Lecture 8 asks us to think of a firm as a black box: inputs go in, output comes out. Just as consumers are assumed to maximize utility, firms are assumed to maximize **profit**, defined as revenue minus cost. The lecturer flags that this assumption deserves scrutiny (lavish corporate jets do not look like cost minimization) and returns to it later; Chapter 10 of this book takes up that question. For now profit maximization is the working hypothesis, and it has an immediate consequence: a profit-maximizing firm must produce whatever it produces as *efficiently* as possible, because any wasted input is money that could have been profit.

To keep things simple the course uses two inputs, also called **factors of production**:

- **Labor**, $L$: hours of work.
- **Capital**, $K$: everything else that goes into production, such as machines, buildings and land. The lecture calls capital "the stuff" that workers work with.

The output of a single firm is written $q$ (lower case). The course keeps upper-case $Q$ for the output of a whole market, and we follow that convention.

> **Definition (production function)**
>
> A production function $q = f(L, K)$ gives the largest output $q$ that a firm can produce from $L$ units of labor and $K$ units of capital with the technology it has.

The word *largest* matters. A careless firm could always produce less from the same inputs; the production function describes the technology used efficiently. The lecture's analogy is the utility function: a utility function turns bundles of goods into happiness, a production function turns bundles of inputs into output. The analogy breaks in one useful place. Utility is *ordinal*: only the ranking of bundles matters, so "utility 4" means nothing on its own. Output is *cardinal*: 4 units of output really is twice as much as 2. The lecturer stresses this, and we will use it when we talk about returns to scale.

### Fixed and variable inputs; the short run and the long run

Some inputs can be changed quickly. A bakery can ask a worker to stay two extra hours tomorrow. Others cannot: an oven, once built into the wall, stays the size it is for years. The course turns this into a definition.

> **Definition (short run and long run)**
>
> A **variable input** can be changed easily; a **fixed input** cannot be changed quickly. The **short run** is the period over which at least one input is fixed. The **long run** is the period over which all inputs are variable.

The lecture insists that the long run is not a number of months. Tomorrow is clearly the short run, and ten years from now is almost certainly the long run, but the boundary depends on the industry and does not need to be pinned down. What matters is the definition. The lecturer also admits the simplification involved: few inputs are perfectly variable (most jobs have set hours), and few are perfectly fixed; economists sometimes speak of *quasi-fixed* factors in between. The course's working assumptions, which we adopt, are: two inputs, labor variable even in the short run, capital fixed in the short run and variable in the long run. We write the fixed short-run level of capital as $\bar{K}$ ("K bar").

### Pricing the inputs: wages and rental rates

Costs need input prices. The price of labor is the **wage** $w$, in dollars per hour. Capital is trickier, because firms often *buy* machines, and a purchase price is a stock (a one-off amount), while a wage is a flow (an amount per period). Lecture 9 resolves this by imagining that every machine is rented, at a **rental rate** $r$ per unit of capital per period. Then both prices are flows and can be added. Buying a machine today and selling it a year later costs roughly the purchase price minus the resale price (plus the interest forgone), which is exactly a one-year rental; Chapter 15 returns to this link through interest rates. With these prices, a firm that uses $L$ and $K$ spends

$$
C = wL + rK .
$$

## 8.3 Short-run production: total, marginal and average product

In the short run, capital is stuck at $\bar{K}$, so output depends on labor alone: $q = f(L, \bar{K})$. The graph of this function of $L$ is the **total product curve**. The questions a manager asks of it are marginal ones: how much does one more worker add?

### Marginal product

> **Definition (marginal product)**
>
> The **marginal product of labor** is the extra output produced by one more unit of labor, holding capital fixed: $MP_L = \Delta q/\Delta L$. With a smooth production function it is the partial derivative $MP_L = \partial f/\partial L$. Likewise $MP_K = \partial f/\partial K$ holds labor fixed.

The partial derivative is the right tool because "holding capital fixed" is exactly what a partial derivative does: treat $K$ as a constant and differentiate in $L$. Lecture 8 draws the parallel with consumer theory: marginal product is to production what marginal utility is to utility.

### Average product

> **Definition (average product)**
>
> The **average product of labor** is output per unit of labor: $AP_L = q/L$.

Average product is what newspapers call "labor productivity": output per worker or per hour. Marginal product is what a hiring decision depends on. The two are easy to confuse, and they behave differently.

> **Worked example 8.1: a bakery with one oven**
>
> A bakery has one oven ($\bar{K} = 1$). With $L$ bakers per day it produces $q = 9L^2 - L^3$ trays of bread per day, for $0 \le L \le 7$. At whole numbers of bakers the output is 0, 8, 28, 54, 80, 100, 108, 98 for $L = 0, 1, \ldots, 7$.
>
> *Marginal product, one baker at a time.* $\Delta q$ for the 1st to the 7th baker: $8 - 0 = 8$, $28 - 8 = 20$, $54 - 28 = 26$, $80 - 54 = 26$, $100 - 80 = 20$, $108 - 100 = 8$, $98 - 108 = -10$.
>
> *Average product.* $q/L$: $8/1 = 8$, $28/2 = 14$, $54/3 = 18$, $80/4 = 20$, $100/5 = 20$, $108/6 = 18$, $98/7 = 14$.
>
> *Reading the numbers.* The second and third bakers add more than the first (20 and 26 against 8): with one baker alone, he must knead, load the oven, watch it and pack, while two or three can specialise. From the fifth baker on, each addition adds less (20, then 8). The seventh baker gets in everyone's way and output falls. Average product rises while the marginal baker adds more than the current average (the 2nd, 3rd and 4th) and falls once the marginal baker adds less than the average (the 6th and 7th).
>
> *Calculus version.* $MP_L = dq/dL = 18L - 3L^2$ and $AP_L = 9L - L^2$. Marginal product peaks where $18 - 6L = 0$, at $L = 3$, with $MP_L = 27$. Average product peaks where $9 - 2L = 0$, at $L = 4.5$, with $AP_L = 40.5 - 20.25 = 20.25$; there $MP_L = 81 - 60.75 = 20.25$ too. Marginal product reaches zero at $L = 6$, where output is at its maximum, 108 trays.

The figure below plots this bakery. The top panel is the total product curve; the bottom panel shows $MP_L$ and $AP_L$. Notice three things. First, the total product curve gets steeper up to $L = 3$ and flatter afterwards: its slope *is* the marginal product. Second, the marginal product curve passes through the top of the average product curve, at $L = 4.5$. Third, where the total product curve reaches its peak ($L = 6$), the marginal product curve crosses zero.

<!-- visual:f8-1 -->

### How marginal and average product are linked

The crossing at the top of the average product curve is not a coincidence of this example.

> **Theorem 8.1 (marginal and average product)**
>
> Let $q(L)$ be differentiable with $L > 0$. Then $AP_L$ is rising where $MP_L > AP_L$, falling where $MP_L < AP_L$, and at an interior maximum of $AP_L$ the two are equal.

**Proof.** By the quotient rule,

$$
\frac{d}{dL}\Big(\frac{q(L)}{L}\Big) = \frac{q'(L)\,L - q(L)}{L^2} = \frac{1}{L}\Big(q'(L) - \frac{q(L)}{L}\Big) = \frac{MP_L - AP_L}{L} .
$$

Since $L > 0$, the derivative of $AP_L$ has the sign of $MP_L - AP_L$. At an interior maximum the derivative is zero, so $MP_L = AP_L$. ∎

The intuition is the one behind any average. If your next exam score is above your current average, your average goes up; if it is below, your average goes down. The marginal worker plays the role of the next exam. Sanity check with the bakery at $L = 2$: $MP_L = 36 - 12 = 24$ and $AP_L = 18 - 4 = 14$, so the formula gives $dAP_L/dL = (24 - 14)/2 = 5$, and directly $d(9L - L^2)/dL = 9 - 2L = 5$. They agree.

### The law of diminishing marginal returns

Lecture 8 assumes, as the normal case, **diminishing marginal product**: starting from a given amount of labor, each extra worker raises output by less than the one before. The textbook used in the course states the general version as a law.

> **Law of diminishing marginal returns**
>
> If the quantities of the other inputs are held fixed, the marginal product of a variable input eventually declines as more of it is used.

The lecturer's illustration is digging a hole with a single shovel. The second worker helps a lot, because the two can take turns resting. A third and a fourth still help, but less: there is only one shovel. By the sixth person, the extra contribution is small. Eventually extra workers just stand around. The key is the phrase *holding capital fixed*: each additional worker has the same amount of stuff to work with. More shovels and some wheelbarrows would change the picture, but that is the long run.

Three warnings keep this law honest.

- *Diminishing is not negative.* With diminishing returns output still rises, only by smaller steps. In the bakery, marginal product stops rising after the third baker and then falls (26, 26, 20, 8 for bakers 3 to 6), yet output keeps rising from 54 to 108. Negative returns, the seventh baker, are a different and rarer thing; no sensible firm hires into that range.
- *An early range of increasing returns is possible.* Lecture 8 acknowledges that two workers can sometimes do more than twice what one can, because they can specialise. The bakery has such a range (bakers 2 and 3). The law says only that diminishing returns set in *eventually*.
- *It is a statement about one input at a time.* It says nothing about what happens when all inputs grow together; that is the separate question of returns to scale (Section 8.6).

Why must the law hold eventually? The textbook offers a thought experiment. If the marginal product of labor on a 10-foot by 10-foot garden never fell, you could feed the whole world from that garden by adding workers. The absurdity of the conclusion shows that the premise must fail somewhere.

### Productivity: what Malthus missed

Lecture 9 opens with a famous application, and misapplication, of diminishing marginal product. In 1798 Thomas Malthus reasoned as follows. Food is produced with labor and land, and land is fixed even in the long run: food production is a permanent short run. With fixed land, the marginal product of labor diminishes. Population, and so the demand for food, keeps growing. Output per person must therefore eventually fall, and the result would be mass starvation.

The logic is correct given the production function, and yet the prediction failed: the lecture notes that world population has grown about eight-fold since Malthus wrote, while food per person has risen (by about 40% since 1950, by the lecturer's figure). What Malthus missed is that the production function itself shifts over time. Lecture 9 writes aggregate output as

$$
Q = A\, f(K, L),
$$

where $A$ is **productivity**, a multiplier that captures how effectively the inputs are used: better seeds, irrigation, fertiliser, land management. The lecture credits the agricultural scientist behind the Green Revolution with an enormous rise in $A$ in South Asia. Diminishing marginal product still holds for a *given* $A$. But if $A$ grows faster than the marginal product of labor diminishes, output per worker can rise even with fixed land.

How much does the growth rate of $A$ matter? The lecture reports that US productivity grew at about 2.4% per year from the end of World War II to 1973, fell to about 1% per year from 1973 to the early 1990s, and rose again to over 2% in the 1990s, plausibly because of information technology. Compounded over 20 years, 2.4% per year multiplies output from given inputs by $1.024^{20} \approx 1.61$, while 1% per year multiplies it by only $1.01^{20} \approx 1.22$. That gap, with no extra work and no extra machines, is the difference between a society that becomes 61% richer and one that becomes 22% richer. Exercise 16 asks how fast $A$ must grow to offset diminishing returns.

## 8.4 Long-run production: isoquants and the MRTS

In the long run the firm chooses both $L$ and $K$. Lecture 8 points out that the mechanics are now the same as in consumer theory: two inputs that can be traded off against each other, just as a consumer trades off two goods.

### Isoquants

> **Definition (isoquant)**
>
> An **isoquant** ("same quantity") is the set of all input combinations $(L, K)$ that produce the same output $\bar{q}$: the curve $f(L, K) = \bar{q}$.

Isoquants are the producer's indifference curves, and they inherit the familiar properties when more of either input never reduces output and some substitution is possible. They slope downward, because using less capital while keeping output fixed requires more labor. Isoquants further from the origin represent more output. Two different isoquants cannot cross, because the crossing point would have to produce two different outputs. The lecture's standard example is

$$
q = \sqrt{KL} .
$$

The isoquant for $q = 2$ is $KL = 4$, that is $K = 4/L$. It passes through $(L, K) = (1, 4)$, $(2, 2)$ and $(4, 1)$, the three points labelled A, B and C in the lecture's figure. Because output is cardinal, the isoquant $q = 4$ means exactly twice as much output as $q = 2$; for this technology it is $KL = 16$.

### The marginal rate of technical substitution

How steep is an isoquant? Its slope tells us how much capital the firm can give up for one more unit of labor while keeping output unchanged.

> **Definition (MRTS)**
>
> The **marginal rate of technical substitution** of labor for capital is the slope of the isoquant, $MRTS = \Delta K/\Delta L$ along the isoquant, or $dK/dL$ in the limit.

On sign conventions: Lecture 8 reports the MRTS as the slope, so it is a negative number (the lecture's figure shows $MRTS = -2$ and $MRTS = -1/2$). The recitation notes and problem-set solutions report its size, $-dK/dL$, which is positive. Both carry the same information. In this chapter $MRTS$ is the slope, as Chapter 5 did for the MRS, and we write $|MRTS|$ for its size whenever we compare it with a price ratio.

> **Theorem 8.2 (MRTS as a ratio of marginal products)**
>
> If $f$ is differentiable and $MP_K \neq 0$ at a point, then the slope of the isoquant through that point is
>
> $MRTS = \dfrac{dK}{dL}\Big|_{q = \bar{q}} = -\dfrac{MP_L}{MP_K}$.

**Proof.** Along the isoquant, capital is a function of labor, $K(L)$, chosen so that output stays at $\bar{q}$:

$$
f\big(L, K(L)\big) = \bar{q} \quad\text{for all } L \text{ near the point}.
$$

(The implicit function theorem guarantees such a differentiable $K(L)$ exists when $\partial f/\partial K \neq 0$.) The right-hand side is a constant, so differentiating both sides in $L$ with the chain rule gives

$$
\frac{\partial f}{\partial L} + \frac{\partial f}{\partial K}\,\frac{dK}{dL} = 0 ,
$$

that is $MP_L + MP_K\, dK/dL = 0$. Dividing by $MP_K$ gives $dK/dL = -MP_L/MP_K$. ∎

The ratio makes sense without calculus. Give up a small amount $\Delta K$ of capital: output falls by about $MP_K\,\Delta K$. To restore it you need $\Delta L$ more labor with $MP_L\,\Delta L = MP_K\,\Delta K$, so $\Delta K/\Delta L = MP_L/MP_K$ in size. If labor is three times as productive at the margin as capital, one more hour of labor replaces three units of capital.

> **Worked example 8.2: the MRTS along the isoquant q = 2**
>
> For $q = \sqrt{KL}$, $MP_L = \tfrac12 K^{1/2}L^{-1/2} = \tfrac12\sqrt{K/L}$ and $MP_K = \tfrac12\sqrt{L/K}$, so by Theorem 8.2, $MRTS = -\dfrac{\tfrac12\sqrt{K/L}}{\tfrac12\sqrt{L/K}} = -\dfrac{K}{L}$, as in the recitation notes.
>
> *Arc slopes, as in the lecture's figure.* From A $= (1, 4)$ to B $= (2, 2)$: $\Delta K/\Delta L = (2 - 4)/(2 - 1) = -2$. From B to C $= (4, 1)$: $(1 - 2)/(4 - 2) = -1/2$. At A the firm is very capital-intensive, so one more worker is worth two units of capital; at C it is labor-intensive, so it would give up two workers to get one more unit of capital.
>
> *Point slopes.* $-K/L$ equals $-4$ at A, $-1$ at B and $-1/4$ at C. The arc slope $-2$ lies between the point slopes at its ends ($-4$ and $-1$), as it must for a smooth convex curve; the lecture's figure reports arc slopes. Check at B with the explicit isoquant $K = 4/L$: $dK/dL = -4/L^2 = -1$ at $L = 2$.

<!-- visual:f8-2 -->

The figure shows three isoquants of $q = \sqrt{KL}$ and the three points A, B, C on the middle one. The short line segments are tangent lines with slopes $-4$, $-1$ and $-1/4$: watch them flatten as you move down and to the right.

### Why the MRTS diminishes

Moving down an isoquant, the firm substitutes labor for capital, and the MRTS shrinks in size. Lecture 8 explains this by diminishing marginal product: as labor rises, each extra worker adds less ($MP_L$ falls); as capital falls, each remaining machine matters more ($MP_K$ rises); so the ratio $MP_L/MP_K$ falls. An isoquant with diminishing $|MRTS|$ is bowed toward the origin, that is, **convex**.

That argument quietly assumes that cutting capital does not also *lower* the marginal product of labor. Here is the precise statement. Let $f_L$, $f_K$ denote the marginal products and $f_{LL}$, $f_{KK}$, $f_{LK}$ the second partial derivatives. Write $R(L) = f_L/f_K$, evaluated along the isoquant $K(L)$ with $K'(L) = -f_L/f_K$. Differentiating the quotient with the chain rule,

$$
\begin{aligned}
R'(L) &= \frac{\big(f_{LL} + f_{LK}K'\big)f_K - f_L\big(f_{KL} + f_{KK}K'\big)}{f_K^2}\\
&= \frac{f_{LL}f_K^2 - 2f_{LK}f_Lf_K + f_{KK}f_L^2}{f_K^3} ,
\end{aligned}
$$

where the second line substitutes $K' = -f_L/f_K$ and multiplies top and bottom by $f_K$. With $f_K > 0$, $|MRTS| = R(L)$ falls as $L$ rises (strictly, at this point) exactly when $R'(L) < 0$, that is, when the numerator is negative. Diminishing marginal products ($f_{LL} < 0$, $f_{KK} < 0$) make the first and last terms negative. The middle term is negative too if $f_{LK} \geq 0$, that is, if more capital does not reduce the marginal product of labor (workers with more shovels are not less useful). So diminishing marginal products together with $f_{LK} \ge 0$ guarantee convex isoquants. For $q = \sqrt{KL}$ the numerator works out to $-\tfrac14 (KL)^{-1/2} < 0$.

Diminishing marginal products are not *necessary*, though. Problem Set 4 contains $F(L, K) = LK^3$, whose marginal product of labor is constant and whose marginal product of capital is increasing, yet $|MRTS| = MP_L/MP_K = K^3/(3LK^2) = K/(3L)$ falls along each isoquant, so its isoquants are convex. The lecturer calls the link between diminishing marginal products and diminishing MRTS about the most technical statement of the semester; the formula above is what makes it exact.

## 8.5 Three benchmark technologies

Lecture 8 brackets the possibilities between two extremes and a middle case, and Problem Set 4 asks for marginal products, MRTS and isoquant shapes for each kind. The figure after this section draws all three.

### Perfect substitutes

If the two inputs do exactly the same job, only their total (suitably weighted) matters:

$$
q = aL + bK, \qquad a, b > 0 .
$$

The lecturer's example is $q = K + L$: three of capital and one of labor produce as much as two of each. The marginal products are constant, $MP_L = a$ and $MP_K = b$, so neither diminishes. The MRTS is constant, $-a/b$, and the isoquants are straight lines $K = \bar{q}/b - (a/b)L$. Problem Set 4 uses $F = L + 3K$, with $|MRTS| = 1/3$: one unit of capital replaces three of labor.

### Fixed proportions (Leontief)

If the inputs are useless without each other in a fixed ratio, output is limited by whichever input is scarcer:

$$
q = \min(aL, bK) .
$$

The lecturer's example is cereal and cereal boxes; such functions are named after the economist Wassily Leontief. With $a = b = 1$, ten boxes and ten portions of cereal make ten packed boxes, and an eleventh portion of cereal adds nothing. The isoquants are L-shaped, with their corners on the ray $aL = bK$, as the recitation notes put it. Away from the corner the extra input has zero marginal product: on the horizontal arm ($aL > bK$) $MP_L = 0$ and the slope is 0; on the vertical arm ($aL < bK$) $MP_K = 0$ and the slope is infinite. At the corner the MRTS is not defined, which is exactly what the Problem Set 4 solution says for $(\min\{L, K\})^{1/3}$.

### Cobb–Douglas

Between the extremes lies the workhorse of the course:

$$
q = A\,L^{\alpha}K^{\beta}, \qquad A, \alpha, \beta > 0 .
$$

Here $A$ is productivity, as in Section 8.3. The marginal products are

$$
MP_L = \alpha A L^{\alpha - 1}K^{\beta} = \frac{\alpha q}{L}, \qquad MP_K = \beta A L^{\alpha}K^{\beta - 1} = \frac{\beta q}{K} .
$$

The neat forms on the right come from dividing $q = AL^\alpha K^\beta$ by $L$ or $K$. Thus $MP_L$ diminishes in $L$ exactly when $\alpha < 1$ (because $\partial MP_L/\partial L = \alpha(\alpha - 1)AL^{\alpha - 2}K^\beta$), and similarly for capital. The MRTS is

$$
MRTS = -\frac{MP_L}{MP_K} = -\frac{\alpha q/L}{\beta q/K} = -\frac{\alpha}{\beta}\,\frac{K}{L} .
$$

It depends only on the capital-labor ratio $K/L$, and it shrinks in size as $L$ rises and $K$ falls along an isoquant, so the isoquants are convex hyperbola-like curves. The lecture's $q = \sqrt{KL}$ is the case $A = 1$, $\alpha = \beta = \tfrac12$, giving $MRTS = -K/L$ as before.

> **Worked example 8.3: a Cobb–Douglas print shop**
>
> A print shop produces $q = 4L^{1/4}K^{1/2}$ pages per minute with $L$ operators and $K$ printers. At $(L, K) = (16, 9)$: $L^{1/4} = 2$, $K^{1/2} = 3$, so $q = 4 \cdot 2 \cdot 3 = 24$.
>
> *Marginal products.* $MP_L = \alpha q/L = \tfrac14 \cdot 24/16 = 0.375$ and $MP_K = \beta q/K = \tfrac12 \cdot 24/9 = 4/3 \approx 1.333$. Both diminish, since both exponents are below 1.
>
> *MRTS.* $MRTS = -(\alpha/\beta)(K/L) = -\tfrac{1/4}{1/2}\cdot\tfrac{9}{16} = -\tfrac{9}{32} = -0.28125$. Check by Theorem 8.2: $-0.375/1.333 = -0.28125$. One more operator can replace about 0.28 of a printer.
>
> *Sanity check by a small step.* Add $0.1$ operator and remove $0.1 \times 0.28125 = 0.028125$ printers: $q = 4(16.1)^{1/4}(8.971875)^{1/2} \approx 24.000$ to three decimals. The isoquant is respected to first order.

<!-- visual:f8-3 -->

The three panels show perfect substitutes $q = L + 2K$, fixed proportions $q = \min(2L, K)$ and Cobb–Douglas $q = \sqrt{LK}$, each with isoquants for $q = 2$, 4 and 6. Notice how the shape encodes substitutability: straight lines (any mix works at a fixed rate), right angles (no substitution at all), and smooth curves in between (substitution possible, but at a worsening rate).

## 8.6 Returns to scale

### Definitions

The marginal product asks what happens when one input grows. Returns to scale ask what happens when *all* inputs grow in proportion. Lecture 8 poses it as: what if we just double everything, or make the firm half as big?

> **Definition (returns to scale)**
>
> A production function has **constant returns to scale** (CRS) if $f(2L, 2K) = 2f(L, K)$: doubling all inputs doubles output. It has **increasing returns to scale** (IRS) if $f(2L, 2K) > 2f(L, K)$, and **decreasing returns to scale** (DRS) if $f(2L, 2K) < 2f(L, K)$.

The recitation notes give exactly these three inequalities. The same definitions are often stated with a scale factor $t > 1$ in place of 2, comparing $f(tL, tK)$ with $t f(L, K)$; the Problem Set 4 solutions use $t$. For the homogeneous functions below the two versions agree. For a general function they can differ: a production function can have different returns at different scales (increasing for a small firm, decreasing for a large one), so in general the property is checked at the inputs and the scale factor in question.

### Testing a production function

Many production functions in the course share a property that makes the test immediate.

> **Definition (homogeneous function)**
>
> $f$ is **homogeneous of degree** $k$ if $f(tL, tK) = t^k f(L, K)$ for all $t > 0$ and all $(L, K)$.

> **Theorem 8.3 (returns to scale of homogeneous technologies)**
>
> If $f$ is homogeneous of degree $k$ and positive, it has increasing returns to scale if $k > 1$, constant returns if $k = 1$ and decreasing returns if $k < 1$, at every scale. In particular, the Cobb–Douglas function $AL^{\alpha}K^{\beta}$ is homogeneous of degree $\alpha + \beta$.

**Proof.** For $t > 1$, $f(tL, tK) = t^k f(L, K)$, and $t^k > t$ if $k > 1$, $t^k = t$ if $k = 1$, $t^k < t$ if $k < 1$ (because $t^{k - 1}$ is greater than, equal to or less than 1 accordingly). Multiplying by $f(L, K) > 0$ gives the three cases. For Cobb–Douglas,

$$
A(tL)^{\alpha}(tK)^{\beta} = A\,t^{\alpha}L^{\alpha}\,t^{\beta}K^{\beta} = t^{\alpha + \beta}\,AL^{\alpha}K^{\beta} .
$$

So the Cobb–Douglas function is homogeneous of degree $\alpha + \beta$, and the first part applies. ∎

Applying it to the course's examples:

- $q = \sqrt{KL}$: degree $\tfrac12 + \tfrac12 = 1$, constant returns, as the recitation notes state.
- $F = LK^3$ (Problem Set 4): degree 4, so $F(tL, tK) = t^4 F$; strongly increasing returns.
- $F = L + 3K$: $F(tL, tK) = tF$, constant returns.
- $F = (\min\{L, K\})^{1/3}$: $F(tL, tK) = (t\min\{L, K\})^{1/3} = t^{1/3}F$, decreasing returns.
- The print shop $4L^{1/4}K^{1/2}$: degree $3/4$, decreasing returns. Doubling both inputs multiplies output by $2^{3/4} \approx 1.68$.

Some functions are not homogeneous, and then we compare $f(2L, 2K)$ with $2f(L, K)$ directly. The 2007 midterm's widget maker Ricardo has $q = 10K^{2/3} + L^{1/2}$. Doubling both inputs gives $10 \cdot 2^{2/3}K^{2/3} + 2^{1/2}L^{1/2}$. Both multipliers, $2^{2/3} \approx 1.587$ and $2^{1/2} \approx 1.414$, are less than 2, so output less than doubles: decreasing returns at every input level.

### Returns to scale are not diminishing marginal product

The two ideas sound alike and are logically independent. Diminishing marginal product is about adding one input with the other fixed; returns to scale are about expanding both together. Take $q = L^{0.6}K^{0.6}$. Each marginal product diminishes (each exponent is below 1), yet the function has increasing returns to scale (degree 1.2). Doubling both inputs multiplies output by $2^{1.2} \approx 2.30$. The reason both can be true: adding workers to a fixed number of machines runs into crowding, but adding workers *and* machines together avoids the crowding and may also open up specialisation. The course textbook makes the matching point about costs: rising long-run average cost cannot be blamed on diminishing marginal returns, because in the long run nothing is held fixed.

### Where increasing and decreasing returns come from

Lecture 8 uses three industry figures from the course textbook. In electronics and equipment, doubling inputs from 100 labor and 100 capital to 200 and 200 doubles output from 100 to 200: constant returns. In tobacco, the same doubling raises output only from 100 to 142: decreasing returns. If tobacco were Cobb–Douglas of degree $k$, then $2^k = 1.42$ would give $k = \ln 1.42/\ln 2 \approx 0.51$. In primary metals, doubling inputs more than doubles output: increasing returns.

The class discussion in the lecture suggests where these come from:

- *Specialisation* (increasing returns). In a large steel plant one worker must pour the metal and then run to cool it; two or three can specialise. The lecturer singles out specialisation as the main technological source of increasing returns.
- *Limited resources* (decreasing returns). A mine or a tobacco-growing region has only so much ore or good leaf to exploit.
- *Management* (decreasing returns). An idea that works because the founder is hands-on may not survive when the firm grows beyond what one person can oversee.

A student suggests that a bigger firm gets better deals on its inputs. The lecturer points out that this is a market effect on input *prices*, not a technological property of the production function, and so not returns to scale in this sense.

Finally, the lecturer expresses an economist's suspicion of increasing returns. Every founder claims them, but if doubling a firm really more than doubled its output, why has the firm not already grown? Increasing returns look like a free lunch. The course therefore takes decreasing returns as the default for mature firms, on the reasoning that such firms have already grown past any range of increasing returns. Section 8.11 shows how returns to scale translate into the shape of the long-run cost curve.

## 8.7 Costs in the short run

Lecture 9 admits that costs are the lecturer's least favourite topic, and then explains why they cannot be skipped: a firm maximizes revenue minus cost, so every later decision runs through the cost structure. The good news is that, once the production function is known, costs are not a new primitive. They follow from technology and input prices.

### The vocabulary of costs

> **Definition (cost concepts)**
>
> - **Fixed cost** $FC$: the cost of the inputs that cannot be varied in the short run. With capital fixed at $\bar{K}$, $FC = r\bar{K}$.
> - **Variable cost** $VC(q)$: the cost of the inputs that vary with output. With labor variable, $VC(q) = wL(q)$, where $L(q)$ is the labor needed to produce $q$.
> - **Total cost** $C(q) = FC + VC(q)$.
> - **Marginal cost** $MC = \Delta C/\Delta q$, or $dC/dq$: the cost of the next unit.
> - **Average cost** $AC = C/q$, split into average fixed cost $AFC = FC/q$ and average variable cost $AVC = VC/q$, so $ATC = AFC + AVC$.

The recitation notes list exactly these definitions. Lecture 9 draws the key contrast: average cost is cost spread over all the units produced, while marginal cost is the cost of the next unit. Since fixed cost does not change with $q$, marginal cost comes entirely from variable cost: $dC/dq = dVC/dq$.

Labor needed for a given output, $L(q)$, is found by solving the production function for $L$ with $K = \bar{K}$. So the short-run total cost is

$$
SRTC(q) = r\bar{K} + w\,L(q) .
$$

One practical warning from the course textbook: product curves have an *input* on the horizontal axis, while cost curves have *output* on the horizontal axis. They measure different relationships, and the bridge between them is the next theorem.

### From product curves to cost curves

> **Theorem 8.4 (marginal and average variable cost in the short run)**
>
> In the short run with labor the only variable input, at any output where $MP_L > 0$,
>
> $MC = \dfrac{w}{MP_L}$ and $AVC = \dfrac{w}{AP_L}$.

**Proof.** Variable cost is $wL(q)$, where $L(q)$ is the inverse of the total product function $q(L)$. By the inverse function rule, $dL/dq = 1/(dq/dL) = 1/MP_L$ wherever $MP_L \ne 0$. Hence

$$
MC = \frac{d}{dq}\big(wL(q)\big) = w\,\frac{dL}{dq} = \frac{w}{MP_L} .
$$

For the average, $AVC = wL/q = w/(q/L) = w/AP_L$. ∎

Lecture 9 derives the same formula in discrete form: $\Delta C/\Delta q = w\,\Delta L/\Delta q$, and $\Delta L/\Delta q$ is one over the marginal product. In words, the cost of the next unit is the wage times the amount of labor needed to make it. The more productive the marginal worker, the cheaper the next unit.

The theorem turns the short-run product curves upside down. While $MP_L$ rises (increasing marginal returns), marginal cost falls; once diminishing marginal returns set in, marginal cost rises. The lowest point of marginal cost sits at the output where marginal product peaks. Likewise, average variable cost is lowest where average product is highest. Diminishing marginal returns are therefore the reason the short-run marginal cost curve slopes upward, and, as Chapter 9 shows, the reason the short-run supply curve does.

### Marginal cost cuts average cost at its minimum

> **Theorem 8.5 (marginal and average cost)**
>
> Let $C(q)$ be differentiable for $q > 0$. Average cost $C(q)/q$ is falling where $MC < AC$, rising where $MC > AC$, and at an interior minimum of average cost, $MC = AC$. The same holds with $VC$ and $AVC$ in place of $C$ and $AC$.

**Proof.** By the quotient rule,

$$
\frac{d}{dq}\Big(\frac{C(q)}{q}\Big) = \frac{C'(q)\,q - C(q)}{q^2} = \frac{MC - AC}{q} .
$$

With $q > 0$ the sign of the derivative is the sign of $MC - AC$; at an interior minimum the derivative is zero. The proof for variable cost is identical with $VC$ in place of $C$, since $dVC/dq = MC$. ∎

This is Theorem 8.1 again, in the cost world: an average is pulled down by a marginal below it and pulled up by a marginal above it. Average fixed cost $FC/q$ falls forever as the fixed cost is spread over more units, so the gap $ATC - AVC = AFC$ shrinks as output grows. The minimum of $ATC$ lies to the right of the minimum of $AVC$: at the $AVC$ minimum $MC = AVC < ATC$, so by Theorem 8.5 $ATC$ is still falling there, and it keeps falling until $MC$ catches up with $ATC$.

Here are the bakery's numbers, in dollars per day and dollars per tray. The table is used in the worked example that follows it.

| Bakers $L$ | Trays $q$ | $C$ | $AVC = 90L/q$ | $ATC = C/q$ | $MC = 90/\Delta q$ |
|---|---|---|---|---|---|
| 1 | 8 | 630 | 11.25 | 78.75 | 11.25 |
| 2 | 28 | 720 | 6.43 | 25.71 | 4.50 |
| 3 | 54 | 810 | 5.00 | 15.00 | 3.46 |
| 4 | 80 | 900 | 4.50 | 11.25 | 3.46 |
| 5 | 100 | 990 | 4.50 | 9.90 | 4.50 |
| 6 | 108 | 1080 | 5.00 | 10.00 | 11.25 |

> **Worked example 8.4: the bakery's short-run costs**
>
> Return to the bakery of Worked example 8.1. Each baker costs \$90 per day ($w = 90$) and the oven rents for \$540 per day, so $FC = 540$ and $C = 540 + 90L$. The table above lists the results.
>
> *How each entry arises.* Row 3: $C = 540 + 270 = 810$, $AVC = 270/54 = 5$, $ATC = 810/54 = 15$, and the third baker adds 26 trays for \$90, so each of those trays costs $90/26 \approx 3.46$. Marginal cost is lowest where marginal product is highest (bakers 3 and 4, 26 trays each), and $AVC$ is lowest where average product is highest (4 and 5 bakers, 20 trays each), exactly as Theorem 8.4 predicts.
>
> *Smooth version.* With $MP_L = 18L - 3L^2$ and $AP_L = 9L - L^2$, marginal cost is lowest at $L = 3$, output 54, where $MC = 90/27 \approx \$3.33$ per tray. $AVC$ is lowest at $L = 4.5$, output $91.125$, where $AVC = 90/20.25 \approx \$4.44$. Minimizing $ATC = (540 + 90L)/(9L^2 - L^3)$ numerically gives $L \approx 5.435$, output $q \approx 105.3$, $ATC \approx \$9.77$, and there $MC = 90/MP_L \approx \$9.77$ as well, as Theorem 8.5 requires.

The interactive below lets you watch Theorems 8.4 and 8.5 at work. Drag the number of bakers on the left panel (marginal and average product) and see the matching point move along the marginal and average cost curves on the right. Change the wage and the oven rent: the wage stretches all the cost curves vertically, while the rent moves only the average total cost curve.

<!-- visual:i8-1 -->

> **Worked example 8.5: short-run costs with a Cobb–Douglas technology**
>
> Let $q = \sqrt{KL}$ with capital fixed at $\bar{K} = 4$, $w = 5$ and $r = 10$.
>
> *Labor requirement.* $q = \sqrt{4L} = 2\sqrt{L}$, so $L(q) = q^2/4$.
>
> *Costs.* $FC = 10 \cdot 4 = 40$ and $VC = 5 \cdot q^2/4 = 1.25q^2$, so $SRTC = 40 + 1.25q^2$. Then $MC = 2.5q$, $AVC = 1.25q$ and $ATC = 40/q + 1.25q$.
>
> *Minimum of ATC.* $dATC/dq = -40/q^2 + 1.25 = 0$ gives $q^2 = 32$, $q = \sqrt{32} \approx 5.657$, where $ATC = 40/5.657 + 1.25 \cdot 5.657 \approx 7.071 + 7.071 = 14.142$. Marginal cost there is $2.5 \cdot 5.657 \approx 14.142$: equal, by Theorem 8.5.
>
> *Check with Theorem 8.4.* At $q = \sqrt{32}$, $L = 32/4 = 8$ and $MP_L = \tfrac12\sqrt{\bar{K}/L} = \tfrac12\sqrt{0.5} \approx 0.3536$, so $w/MP_L = 5/0.3536 \approx 14.142$. The two routes to marginal cost agree.
>
> *Shape.* This technology has diminishing marginal product from the first worker, so $MC$ and $AVC$ rise from the start. $ATC$ is still U-shaped, but only because the falling $AFC$ dominates at small outputs.

### A short-run problem with an unproductive overhead

Problem Set 4 contains a farm whose production function has the form $q = 8K^{1/3}(L - 40)^{2/3}$: the first 40 hours of labor produce nothing (think of them as overhead such as maintenance), and only hours beyond 40 grow corn. The solution video's method is the general one: fix capital, solve the production function for $L$ in terms of $q$, and substitute into the cost function. Exercise 11 works through a version of this farm, short run and long run. Section 8.13 does the same for a different technology, from start to finish.

## 8.8 Fixed, sunk and opportunity costs

### Economic cost is opportunity cost

Economists measure the cost of an input by its **opportunity cost**: what the firm gives up by using it, whether or not cash changes hands. An accountant records explicit outlays only. The two differ whenever the firm uses something it already owns. If the owner works in her own firm, the wage she could have earned elsewhere is a cost; if she uses her own savings, the interest they could have earned is a cost. Chapter 9 develops this distinction between accounting and economic profit with the course's example of a website-design start-up. In this chapter, every cost is an economic cost. That is also why the rental rate $r$ is the right price of capital even for a machine the firm owns: using the machine for a year forgoes the rent it could have earned, or the cash that selling it would have raised.

### Fixed costs versus sunk costs

Lecture 9 ends with a distinction that the next chapters rely on.

> **Definition (sunk cost)**
>
> A **fixed cost** is fixed in the short run but variable in the long run (the course's example is capital: in ten years the firm can build a bigger or smaller plant). A **sunk cost** is fixed even in the long run: once incurred, it cannot be recovered, and no future choice about output can change it.

The lecture's example is a doctor. The doctor's office and equipment are fixed costs: in the short run she squeezes more patients into the office she has, in the long run she can move to a bigger one. Her years and fees at medical school are sunk: they are paid, and they are the same whether she sees three patients in the rest of her life or three million.

The 2007 midterm adds a clean case. Ricardo bought his only machine for \$1,000; it lasts five years and is depreciated by 20% of its value per year, so his annual fixed cost is $0.2 \times 1000 = \$200$. Is it sunk? The written solution says yes, all of it: he paid in the past, cannot recover the money, and the machine has no other use, so using it carries no opportunity cost. Had the machine been resellable for, say, \$600, part of its cost would *not* be sunk: keeping the machine would then forgo \$600, and that part of the cost would still depend on his choices.

The recitation notes head their section on costs with the word *forward-looking*. That is the rule: decisions about the future depend only on costs that the decision can still change. Sunk costs are, by definition, not such costs.

> **Worked example 8.6: which costs matter for staying open?**
>
> A food truck faces, for the coming year: a city licence of \$1,200, already paid and non-refundable; a truck lease of \$2,000 that can be cancelled at no penalty; and ingredients, fuel and the owner's forgone wage elsewhere, totalling \$24,000 if it operates and nothing if it does not. Expected revenue is \$30,000.
>
> *Classification.* The licence is sunk. The lease is fixed with respect to how many meals are sold, but avoidable by closing. Ingredients, fuel and the owner's time are variable (and also avoidable).
>
> *Profit, counting everything.* $30{,}000 - 24{,}000 - 2{,}000 - 1{,}200 = \$2{,}800$.
>
> *The forward-looking comparison.* Operating rather than closing changes profit by revenue minus avoidable costs: $30{,}000 - 24{,}000 - 2{,}000 = \$4{,}000 > 0$. Operate.
>
> *A bad year.* If revenue were only \$27,000, profit counting everything would be $27{,}000 - 26{,}000 - 1{,}200 = -\$200$, a loss. Closing would avoid \$26,000 of costs and lose \$27,000 of revenue, giving a loss of \$1,200 (the licence). Operating loses \$200. The truck should stay open and lose money, because the sunk licence is lost either way. This is the logic Lecture 9 uses to explain why we see firms in the market losing money and not leaving.

The sunk/avoidable distinction will drive the shut-down rule in Chapter 9: a firm operates in the short run as long as revenue covers the costs it could avoid by closing.

## 8.9 Choosing the input mix: isoquants meet isocost lines

### The question the long run asks

In the short run there was nothing to choose about *how* to produce: capital was stuck, so the output target dictated the labor. In the long run, every point on an isoquant produces the target output, and technology alone does not say which point to use. Lecture 9 puts it this way: in the long run the input mix is chosen to maximize production efficiency, which means to minimize cost. Prices decide, exactly as prices decided which point on an indifference curve the consumer picked.

> **Definition (cost-minimization problem)**
>
> Given input prices $w$ and $r$ and an output target $\bar{q}$, the firm chooses $L \ge 0$ and $K \ge 0$ to minimize $wL + rK$ subject to $f(L, K) = \bar{q}$.

Notice what is given and what is chosen. The consumer was given a budget and chose the best bundle within it. The firm is given an output target and chooses the cheapest way to reach it. Where the target comes from is the "extra step" that the lecture postpones to the theory of competition (Chapter 9).

### Isocost lines

> **Definition (isocost line)**
>
> The **isocost line** for spending $\bar{C}$ is the set of input bundles that cost exactly $\bar{C}$: $wL + rK = \bar{C}$, or $K = \bar{C}/r - (w/r)L$.

It is the producer's budget line. It meets the capital axis at $\bar{C}/r$ (all money on capital) and the labor axis at $\bar{C}/w$, and its slope is $-w/r$: the number of units of capital the firm must give up to afford one more unit of labor. Lecture 9's figure uses $w = \$5$ per hour and $r = \$10$ per unit of capital. The \$50 isocost runs from $(L, K) = (0, 5)$ to $(10, 0)$, the \$100 isocost from $(0, 10)$ to $(20, 0)$ and the \$150 isocost from $(0, 15)$ to $(30, 0)$. All have slope $-5/10 = -1/2$: a worker costs half a machine, or equivalently giving up one machine buys two workers. Higher isocosts mean more spending, and the firm wants to be on the lowest one that still reaches its isoquant.

### The tangency condition

Picture the target isoquant and slide isocost lines toward the origin. The cheapest bundle is on the lowest isocost that still touches the isoquant. If the isoquant is smooth and convex and the optimum uses both inputs, the touching point is a tangency: the slopes are equal.

> **Theorem 8.6 (cost minimization)**
>
> Let $f$ be differentiable with positive marginal products.
>
> (a) If $(L^\ast, K^\ast)$ with $L^\ast > 0$ and $K^\ast > 0$ minimizes cost of producing $\bar{q}$, then $\dfrac{MP_L}{MP_K} = \dfrac{w}{r}$ there; equivalently $\dfrac{MP_L}{w} = \dfrac{MP_K}{r}$.
>
> (b) Conversely, if the isoquant $f = \bar{q}$ is convex (as a curve $K = g(L)$, so it lies on or above each of its tangent lines) and $(L^\ast, K^\ast)$ on it satisfies the condition in (a), then $(L^\ast, K^\ast)$ minimizes cost. If the isoquant is strictly convex, it is the only minimizer.

**Proof of (a).** Suppose instead that $MP_L/w > MP_K/r$ at $(L^\ast, K^\ast)$. Move a small amount of money $\varepsilon > 0$ from capital to labor: buy $\varepsilon/w$ more labor and $\varepsilon/r$ less capital (possible because $K^\ast > 0$). Total cost is unchanged. To first order, output changes by

$$
MP_L\,\frac{\varepsilon}{w} - MP_K\,\frac{\varepsilon}{r} = \varepsilon\Big(\frac{MP_L}{w} - \frac{MP_K}{r}\Big) > 0 ,
$$

so for small enough $\varepsilon$ the new bundle $(L^\ast + \varepsilon/w,\ K^\ast - \varepsilon/r)$ produces more than $\bar{q}$ at the same cost. Now keep the lower capital $K^\ast - \varepsilon/r$ and look at the labor $L^\ast$ we started with. Because $MP_K > 0$, for small $\varepsilon$ the bundle $(L^\ast,\ K^\ast - \varepsilon/r)$ produces *less* than $\bar{q}$. So as labor runs from $L^\ast$ up to $L^\ast + \varepsilon/w$ (capital fixed at $K^\ast - \varepsilon/r$), output moves continuously from below $\bar{q}$ to above $\bar{q}$, and by the intermediate value theorem some labor level $L' < L^\ast + \varepsilon/w$ produces exactly $\bar{q}$. That bundle costs strictly less than $wL^\ast + rK^\ast$, because it costs less than the new bundle and the new bundle cost the same as $(L^\ast, K^\ast)$. This contradicts the minimality of $(L^\ast, K^\ast)$. The case $MP_L/w < MP_K/r$ is symmetric, moving money from labor to capital (possible because $L^\ast > 0$). So the two ratios are equal, and multiplying by $w/MP_K$ gives the slope form. ∎

**Proof of (b).** By Theorem 8.2 the isoquant's slope at $(L^\ast, K^\ast)$ is $-MP_L/MP_K = -w/r$, the slope of the isocost line through that point. A convex curve lies on or above each of its tangent lines, so every bundle on the isoquant lies on or above the isocost line $wL + rK = wL^\ast + rK^\ast$ and so costs at least as much. With strict convexity, every other point lies strictly above, so it costs strictly more. ∎

The second form of the condition is the one Lecture 9 prefers once the intuition is in place. $MP_L/w$ is the extra output from the last dollar spent on labor, the "bang for the buck" of workers; $MP_K/r$ is the bang for the buck of machines. If one input gives more output per dollar, money should flow toward it, and as it does, diminishing marginal products push its bang for the buck down and the other's up until they are equal. The proof above is exactly that story, made precise. The recitation notes record both forms, $MRTS = w/r$ and $MP_L/w = MP_K/r$, as the long-run condition.

For example, suppose at the current mix $MP_L = 12$ with $w = 4$, and $MP_K = 20$ with $r = 10$. Then labor yields 3 units per dollar and capital 2 units per dollar. Moving \$1 from capital to labor gains about 3 units and loses about 2, a net gain of 1 unit at no extra cost. The mix is not cost-minimizing; the firm should use more labor and less capital.

> **Worked example 8.7: the lecture's cost minimization**
>
> Lecture 9 takes $q = \sqrt{KL}$, $w = 5$, $r = 10$, and the isoquant on which $KL = 12.5$, so the target is $\bar{q} = \sqrt{12.5} \approx 3.536$.
>
> *Tangency.* $|MRTS| = MP_L/MP_K = K/L$ (Worked example 8.2), so $K/L = w/r = 1/2$: use half as much capital as labor.
>
> *Reach the isoquant.* Substitute $K = L/2$ into $KL = 12.5$: $L^2/2 = 12.5$, so $L^2 = 25$, $L^\ast = 5$ and $K^\ast = 2.5$. Cost: $5 \cdot 5 + 10 \cdot 2.5 = 25 + 25 = \$50$, so the optimum lies on the \$50 isocost, matching the lecture's figure.
>
> *Bang-for-buck check.* $MP_L = \tfrac12\sqrt{K/L} = \tfrac12\sqrt{0.5} \approx 0.3536$, so $MP_L/w \approx 0.0707$. $MP_K = \tfrac12\sqrt{L/K} = \tfrac12\sqrt{2} \approx 0.7071$, so $MP_K/r \approx 0.0707$. Equal.
>
> *A worse point on the same isoquant.* One machine per worker, $K = L = \sqrt{12.5} \approx 3.536$, costs $15 \cdot 3.536 \approx \$53.03$. In class a student suggested exactly this mix; the lecturer's reply is that at $K = L$ the MRTS is 1, so a machine and a worker add the same output at the margin, but a machine costs twice as much, so the firm should use more workers and fewer machines.

A sharp student then asked: if a machine costs twice as much and does the same thing, why buy any machines at all? The lecturer's answer is the heart of the matter. For *perfect substitutes*, $q = K + L$, the firm would indeed hire only workers. But $q = \sqrt{KL}$ has diminishing marginal products: as workers pile up with few machines, each extra worker adds less and each machine becomes more valuable, until at $K/L = 1/2$ the bang for the buck is equal. With diminishing marginal products the firm uses a mix, and prices decide the proportions.

### When input prices change

What if the wage rises? Lecture 9 shows the effect of a minimum wage that raises $w$ from \$5 to \$7.50. The isocost lines become steeper, and on the same isoquant the tangency moves up and to the left: less labor, more capital.

> **Worked example 8.8: a higher wage on the same isoquant**
>
> Keep $q = \sqrt{KL}$, $r = 10$ and $KL = 12.5$, but let $w = 7.5$.
>
> *Tangency.* $K/L = 7.5/10 = 0.75$, so $K = 0.75L$, and $0.75L^2 = 12.5$ gives $L^2 = 16.67$, $L^\ast \approx 4.08$ and $K^\ast = 0.75 \cdot 4.08 \approx 3.06$.
>
> *Cost.* $7.5 \cdot 4.082 + 10 \cdot 3.062 \approx 30.62 + 30.62 = \$61.24$, the "\$61.24 isocost" in the lecture's figure, with labor 4.1 and capital 3.1 as labelled there.
>
> *Reading it.* A 50% wage rise cuts the labor used for this output by about 18% (from 5 to 4.08) and raises capital by about 22% (from 2.5 to 3.06). Cost rises by about 22%, much less than 50%, because the firm substitutes away from the input that became dearer. Section 8.10 shows that for this technology cost is proportional to $\sqrt{wr}$, and indeed $\sqrt{1.5} \approx 1.225$.

The lecturer draws the policy lesson: this substitution is the mechanism behind the claim that a minimum wage reduces employment. If labor were the only way to produce, a higher wage would leave hiring unchanged for a given output; because capital can replace labor, firms substitute toward capital. (Output itself may also change when costs rise; Chapter 14 takes up the full labor-market analysis.)

The interactive below lets you explore the whole construction. Set prices and the output target; drag a point along the isoquant and watch its cost, its MRTS and the two bang-for-the-buck ratios. The cost is lowest exactly where the isoquant is tangent to an isocost line and the ratios are equal.

<!-- visual:i8-2 -->

### Corners and kinks

The tangency condition needs a smooth isoquant and an interior optimum. The two extreme technologies of Section 8.5 break one or the other, and in both the logic of bang for the buck still gives the answer.

- *Perfect substitutes,* $q = aL + bK$. Labor yields $a/w$ units per dollar and capital $b/r$, both constant. The firm uses only the input with the higher bang for the buck: a corner. Producing one unit costs $\min(w/a,\ r/b)$, so $C(q) = q\min(w/a, r/b)$. If $a/w = b/r$, every bundle on the isoquant costs the same.
- *Fixed proportions,* $q = \min(aL, bK)$. Any input beyond the corner of the L-shaped isoquant is wasted money, so the firm always produces at the corner: $L = q/a$ and $K = q/b$, whatever the prices. Then $C(q) = q(w/a + r/b)$. A higher wage raises cost but does not change the input mix, because there is nothing to substitute. The Problem Set 4 solution makes the same point for $(\min\{L, K\})^{1/3}$.

> **Worked example 8.9: a Cobb–Douglas firm with expensive labor**
>
> A firm has $q = L^{1/3}K^{2/3}$, pays $w = 16$ and $r = 4$, and must produce $\bar{q} = 40$.
>
> *Tangency.* $|MRTS| = \dfrac{\alpha}{\beta}\dfrac{K}{L} = \dfrac{1/3}{2/3}\dfrac{K}{L} = \dfrac{K}{2L}$. Setting it equal to $w/r = 4$ gives $K = 8L$.
>
> *Reach the isoquant.* $L^{1/3}(8L)^{2/3} = 8^{2/3}L = 4L = 40$, so $L^\ast = 10$ and $K^\ast = 80$. Cost: $16 \cdot 10 + 4 \cdot 80 = 160 + 320 = \$480$, so the average cost is \$12 per unit.
>
> *Bang for the buck.* $MP_L = q/(3L) = 40/30 = 4/3$, and $(4/3)/16 = 1/12$. $MP_K = 2q/(3K) = 80/240 = 1/3$, and $(1/3)/4 = 1/12$. At the margin, every dollar buys $1/12$ of a unit, so the next unit costs about \$12, whichever input is used to make it.
>
> *Compare.* The bundle $L = K = 40$ is also on the isoquant (since $40^{1/3}40^{2/3} = 40$) but costs $640 + 160 = \$800$. There $MP_L/w = (1/3)/16 = 1/48$ and $MP_K/r = (2/3)/4 = 1/6$: capital is eight times better per dollar, so the firm should shift toward capital, as the optimum does.

## 8.10 The Lagrangian, conditional factor demands and the cost function

### Setting up the Lagrangian

The written solutions to Problem Set 4 solve cost minimization by the method of Lagrange multipliers, introduced for the consumer in Chapter 5. Because $L$ already stands for labor, write the Lagrangian as $\mathcal{L}$:

$$
\mathcal{L}(L, K, \lambda) = wL + rK + \lambda\big(\bar{q} - f(L, K)\big) .
$$

Setting the three partial derivatives to zero gives

$$
\begin{aligned}
\frac{\partial \mathcal{L}}{\partial L} &= w - \lambda\,MP_L = 0,\\
\frac{\partial \mathcal{L}}{\partial K} &= r - \lambda\,MP_K = 0,\\
\frac{\partial \mathcal{L}}{\partial \lambda} &= \bar{q} - f(L, K) = 0 .
\end{aligned}
$$

The first two say $\lambda = w/MP_L = r/MP_K$. Dividing one by the other gives the tangency condition $MP_L/MP_K = w/r$, and the third is the output target. So the Lagrangian conditions are exactly those of Theorem 8.6(a), with the same status: necessary at an interior optimum, sufficient when the isoquants are convex.

The multiplier has a meaning worth knowing. $w/MP_L$ is the cost of producing one more unit by hiring more labor (Theorem 8.4 in the long run); $r/MP_K$ is the cost of producing it with more capital. At the optimum they are equal, and their common value is the marginal cost.

> **Theorem 8.7 (the multiplier is marginal cost)**
>
> Suppose the cost-minimizing inputs $L^\ast(q)$, $K^\ast(q)$ are interior and differentiable in $q$, and let $C(q) = wL^\ast(q) + rK^\ast(q)$ be the minimum cost. Then $C'(q) = \lambda$.

**Proof.** By the chain rule, $C'(q) = w\,L^{\ast\prime}(q) + r\,K^{\ast\prime}(q)$. At the optimum $w = \lambda MP_L$ and $r = \lambda MP_K$, so $C'(q) = \lambda\big(MP_L\,L^{\ast\prime}(q) + MP_K\,K^{\ast\prime}(q)\big)$. The output target holds for every $q$: $f\big(L^\ast(q), K^\ast(q)\big) = q$. Differentiating this identity gives $MP_L\,L^{\ast\prime}(q) + MP_K\,K^{\ast\prime}(q) = 1$. Hence $C'(q) = \lambda$. ∎

In Worked example 8.9 the multiplier is $\lambda = w/MP_L = 16/(4/3) = 12$, and the next section shows that this firm's cost is exactly $C(q) = 12q$, so $C'(q) = 12$. In consumer theory $\lambda$ depended on the arbitrary choice of utility function (Chapter 5). Here it does not: output and cost are both measured in real units, so $\lambda$ is a genuine number of dollars per unit.

### Conditional factor demands

Solving the cost-minimization problem for every possible $w$, $r$ and $q$ gives two functions:

> **Definition (conditional factor demands and the cost function)**
>
> The **conditional factor demands** $L^\ast(w, r, q)$ and $K^\ast(w, r, q)$ are the cost-minimizing input quantities. The **cost function** is the minimum cost, $C(w, r, q) = wL^\ast(w, r, q) + rK^\ast(w, r, q)$.

They are called *conditional*, as Problem-solving video 4.3 explains, because they are conditional on the output level, as well as on the prices of the inputs. They are not yet the firm's demand for labor, because the firm has not yet chosen its output. When the firm adjusts $q$ as well (Chapter 9), the demand for labor also responds through the change in output; Chapter 14 builds the full labor demand curve.

### The Cobb–Douglas cost function

> **Proposition 8.8 (Cobb–Douglas conditional demands and costs)**
>
> For $q = AL^{\alpha}K^{\beta}$ with $A, \alpha, \beta > 0$, write $s = \alpha + \beta$. Then
>
> $L^\ast = \Big(\dfrac{q}{A}\Big)^{1/s}\Big(\dfrac{\alpha r}{\beta w}\Big)^{\beta/s}$, $\quad K^\ast = \Big(\dfrac{q}{A}\Big)^{1/s}\Big(\dfrac{\beta w}{\alpha r}\Big)^{\alpha/s}$,
>
> and the cost function is $C(w, r, q) = s\Big(\dfrac{q}{A}\Big)^{1/s}\Big(\dfrac{w}{\alpha}\Big)^{\alpha/s}\Big(\dfrac{r}{\beta}\Big)^{\beta/s}$.

**Proof.** Cobb–Douglas isoquants are strictly convex and the optimum is interior (any bundle with $L = 0$ or $K = 0$ produces nothing), so by Theorem 8.6 the tangency condition and the output target identify the unique optimum. Tangency: $\dfrac{\alpha K}{\beta L} = \dfrac{w}{r}$, so

$$
K = \frac{\beta w}{\alpha r}\,L .
$$

Output target: substitute into $AL^{\alpha}K^{\beta} = q$:

$$
A\,L^{\alpha}\Big(\frac{\beta w}{\alpha r}\Big)^{\beta}L^{\beta} = q
\quad\Longrightarrow\quad
L^{s} = \frac{q}{A}\Big(\frac{\alpha r}{\beta w}\Big)^{\beta}
\quad\Longrightarrow\quad
L^\ast = \Big(\frac{q}{A}\Big)^{1/s}\Big(\frac{\alpha r}{\beta w}\Big)^{\beta/s} .
$$

Then $K^\ast = \dfrac{\beta w}{\alpha r}L^\ast$, and since $1 - \beta/s = \alpha/s$, the two powers of $\beta w/(\alpha r)$ combine into the exponent $\alpha/s$, as claimed. For the cost, the tangency condition gives $rK^\ast = (\beta/\alpha)\,wL^\ast$, so

$$
C = wL^\ast + rK^\ast = \Big(1 + \frac{\beta}{\alpha}\Big)wL^\ast = \frac{s}{\alpha}\,wL^\ast .
$$

Finally $wL^\ast = (q/A)^{1/s}\,w^{\alpha/s}\,r^{\beta/s}\,\alpha^{\beta/s}\beta^{-\beta/s}$ (because $w \cdot w^{-\beta/s} = w^{\alpha/s}$), and multiplying by $s/\alpha = s\,\alpha^{-1}$ turns $\alpha^{\beta/s}$ into $\alpha^{\beta/s - 1} = \alpha^{-\alpha/s}$. Collecting powers gives the stated $C$. ∎

The formula is less frightening than it looks. Three checks:

- *The lecture's firm* ($A = 1$, $\alpha = \beta = \tfrac12$, $s = 1$): $C = q\,(2w)^{1/2}(2r)^{1/2} = 2q\sqrt{wr}$. With $w = 5$, $r = 10$: $C = 2\sqrt{50}\,q \approx 14.14q$, and at $q = \sqrt{12.5}$ this is $2\sqrt{625} = \$50$, as in Worked example 8.7. With $w = 7.5$ the factor becomes $2\sqrt{75}$, which is $\sqrt{1.5}$ times larger, as noted in Worked example 8.8. Also $L^\ast = q\sqrt{r/w}$, so a 1% rise in the wage lowers the conditional demand for labor by about $\tfrac12$%.
- *Worked example 8.9* ($A = 1$, $\alpha = \tfrac13$, $\beta = \tfrac23$, $s = 1$, $w = 16$, $r = 4$): $C = q\,(48)^{1/3}(6)^{2/3} = q\,(48 \cdot 36)^{1/3} = q\,(1728)^{1/3} = 12q$.
- *Problem Set 4, Problem 2* ($q = 2L^{1/4}K^{1/4}$, so $A = 2$, $\alpha = \beta = \tfrac14$, $s = \tfrac12$): $C = \tfrac12 (q/2)^2 (4w)^{1/2}(4r)^{1/2} = \tfrac12 \cdot \tfrac{q^2}{4} \cdot 4\sqrt{wr} = \tfrac12 q^2\sqrt{wr}$, the total cost in the written solution.

### Two general properties

Problem Set 4 asks students to confirm two properties for specific technologies. They hold for every technology.

> **Theorem 8.9 (homogeneity in input prices)**
>
> For any production function, multiplying both input prices by $t > 0$ leaves the conditional factor demands (wherever the cheapest bundle is unique; otherwise the *set* of cheapest bundles) unchanged and multiplies the cost function by $t$:
>
> $L^\ast(tw, tr, q) = L^\ast(w, r, q)$, $\ K^\ast(tw, tr, q) = K^\ast(w, r, q)$, $\ C(tw, tr, q) = t\,C(w, r, q)$.
>
> That is, the demands are homogeneous of degree zero, and the cost function of degree one, in $(w, r)$.

**Proof.** At prices $(tw, tr)$ every input bundle costs $twL + trK = t(wL + rK)$, exactly $t$ times its cost at $(w, r)$. Multiplying all costs by the same positive number does not change which bundle on the isoquant is cheapest, so the minimizer is the same. Its cost, the minimum cost, is multiplied by $t$. ∎

Only *relative* input prices matter for the input mix: if all prices double (say, through general inflation), the firm uses the same inputs and its costs simply double. Check with the lecture's firm: $L^\ast = q\sqrt{r/w}$ does not change when $w$ and $r$ are both multiplied by $t$, and $C = 2q\sqrt{wr}$ becomes $2q\sqrt{t^2wr} = t \cdot 2q\sqrt{wr}$.

## 8.11 The expansion path and long-run costs

### Where the cost curve comes from

So far the output target was fixed. Lecture 9 now lets it vary, with input prices fixed.

> **Definition (expansion path)**
>
> The **long-run expansion path** is the curve traced out by the cost-minimizing bundles $(L^\ast(q), K^\ast(q))$ as output $q$ varies, with $w$ and $r$ held fixed.

In the lecture's figure (with $q = \sqrt{KL}$, $w = 5$ and $r = 10$), the cost-minimizing bundles for the isoquants $KL = 12.5$, $50$ and $112.5$ are $(L, K) = (5, 2.5)$, $(10, 5)$ and $(15, 7.5)$, on the \$50, \$100 and \$150 isocosts. They lie on the straight line $K = L/2$ through the origin: whatever it produces, this firm uses twice as much labor as capital. The lecturer calls this a linear, fixed-proportions expansion path, and stresses that it need not be linear. In the lecture's examples, a fast-food restaurant that expands sales may find extra fryers of little use and need mostly more staff, so capital becomes relatively less productive and the expansion path bends toward the labor axis; a car maker may find that expansion is done mostly by machines, so the path bends toward the capital axis.

The expansion path is where the cost curve comes from. Each point on it is the cheapest way to make its output, so the cost of that point is the **long-run total cost** of that output: $LRTC(q) = C(w, r, q)$. In the lecture's example, the three points produce $\sqrt{12.5} \approx 3.536$, $\sqrt{50} \approx 7.071$ and $\sqrt{112.5} \approx 10.607$ units at costs \$50, \$100 and \$150. Each cost divided by its output is $\approx 14.14$, the $2\sqrt{wr} = 2\sqrt{50}$ of Section 8.10: the long-run total cost is the straight line $LRTC = 14.14q$.

<!-- visual:f8-4 -->

The left panel shows the isoquants, the three isocost lines and the expansion path; the right panel shows the same three points as a total cost curve. Every point on the cost curve is a tangency on the left.

Why was the lecture's expansion path a straight line? Because for a homogeneous production function the MRTS depends only on the ratio $K/L$ (Exercise 12 proves this), so the tangency condition $|MRTS| = w/r$ is an equation in the ratio $K/L$ alone, and (when $|MRTS|$ strictly diminishes along isoquants, so that the equation has one solution) it picks the same ratio at every output. Cobb–Douglas is the leading example: the tangency gives $K/L = \beta w/(\alpha r)$, a constant.

### Returns to scale and economies of scale

The recitation notes define **economies of scale** in cost terms: producing twice as much costs less than twice as much, $C(2Q) < 2C(Q)$. Dividing by $2Q$ shows this is the same as $C(2Q)/(2Q) < C(Q)/Q$: average cost at the larger output is lower. **Diseconomies of scale** are the reverse, $C(2Q) > 2C(Q)$, and the course textbook speaks of constant returns to scale over a range where long-run average cost is flat. Returns to scale (Section 8.6) were a property of technology; economies of scale are a property of cost. For homogeneous technologies they are tied together exactly.

> **Theorem 8.10 (returns to scale shape long-run cost)**
>
> If $f$ is homogeneous of degree $k > 0$, then for fixed $w$ and $r$,
>
> $C(q) = q^{1/k}\,C(1)$, so $AC(q) = q^{1/k - 1}\,C(1)$ and $MC(q) = \dfrac{1}{k}\,AC(q)$.
>
> Hence long-run average cost falls with output under increasing returns ($k > 1$), is constant under constant returns ($k = 1$) and rises under decreasing returns ($k < 1$).

**Proof.** Let $(L_1, K_1)$ be a cheapest bundle producing one unit, with cost $C(1)$. (If no cheapest bundle exists, let $C(1)$ be the greatest lower bound of costs and use bundles whose cost is within any small $\epsilon$ of it; nothing below changes.) Fix $q > 0$ and let $t = q^{1/k}$. The bundle $(tL_1, tK_1)$ produces $t^k f(L_1, K_1) = q$ and costs $t\,C(1)$, so $C(q) \le t\,C(1)$. Conversely, let $(L, K)$ be any bundle producing $q$. Then $(L/t, K/t)$ produces $t^{-k}q = 1$, so its cost $(wL + rK)/t$ is at least $C(1)$, that is, $wL + rK \ge t\,C(1)$. Hence $C(q) = t\,C(1) = q^{1/k}C(1)$. Dividing by $q$ gives $AC$; differentiating gives $MC = \tfrac1k q^{1/k - 1}C(1) = AC/k$. The exponent $1/k - 1$ is negative, zero or positive as $k > 1$, $k = 1$ or $k < 1$. ∎

Checks against the course's examples: the lecture's firm ($k = 1$) has constant average cost $2\sqrt{wr}$; the Problem Set 4 firm $2L^{1/4}K^{1/4}$ ($k = \tfrac12$) has $C \propto q^2$, $AC = \tfrac12 q\sqrt{wr}$ rising, and $MC = q\sqrt{wr} = 2\,AC$, exactly as the written solution finds. The recitation notes summarize: increasing returns go with falling average cost, decreasing returns with rising average cost.

Two qualifications. First, economies of scale are broader than returns to scale: a large firm that buys inputs at a discount has falling average cost even with constant returns, because $w$ and $r$ fall as it grows. That is the student's suggestion from Lecture 8 that the lecturer classified as a price effect rather than technology. Second, most real firms are not homogeneous. The course textbook describes the typical long-run average cost curve as U-shaped: economies of scale at small outputs (specialisation, mass-production machinery), often a long flat stretch, and eventually diseconomies (coordination and management problems), which limit the size of firms. The recitation notes also mention **economies of scope**: producing several goods together can be cheaper than producing them separately.

## 8.12 Short-run versus long-run costs: the envelope

A firm operating in the short run is stuck with its plant $\bar{K}$. How do its short-run costs compare with the long-run costs it could reach by choosing the plant freely?

> **Theorem 8.11 (long-run cost is the lower envelope of short-run costs)**
>
> For every output $q$ and every plant size $\bar{K}$, $SRTC(q; \bar{K}) \ge LRTC(q)$, with equality when $\bar{K}$ is the long-run cost-minimizing capital for $q$, that is, $\bar{K} = K^\ast(q)$. Consequently $SRAC(q; \bar{K}) \ge LRAC(q)$, the two curves touch at the output for which $\bar{K}$ is optimal, and if both are differentiable they are tangent there, with $SRMC = LRMC$ at that output.

**Proof.** $LRTC(q)$ is the lowest cost of producing $q$ over all bundles $(L, K)$. $SRTC(q; \bar{K})$ is the lowest cost of producing $q$ over bundles with $K = \bar{K}$, a smaller set of options. Minimizing over a smaller set cannot give a lower value, so $SRTC \ge LRTC$. If $\bar{K} = K^\ast(q)$, the long-run optimum is available in the short run, so the two minima coincide. Dividing by $q > 0$ gives the statement for average costs. Finally, let $q_0$ be an output with $\bar{K} = K^\ast(q_0)$. The difference $D(q) = SRTC(q; \bar{K}) - LRTC(q)$ is never negative and equals zero at $q_0$, so $q_0$ is a minimum of $D$; if $D$ is differentiable, $D'(q_0) = 0$, which says $SRMC = LRMC$ at $q_0$. The average cost curves then have equal values and equal slopes at $q_0$, because $d(C/q)/dq = (MC - AC)/q$ (Theorem 8.5). ∎

The economics is simple: flexibility never hurts. A firm that suddenly needs more output than its plant was designed for can only add workers to the same machines, and diminishing marginal returns make that expensive. A firm that needs less is stuck paying for an oversized plant. Only at the output its plant was built for does the firm do as well as if it could choose everything.

The theorem's picture is the one the course textbook draws: the long-run average cost curve is an **envelope** that wraps around the short-run average cost curves from below. The textbook adds a point that is often missed: the long-run curve generally does *not* pass through the minimum points of the short-run curves. Where long-run average cost is falling, the tangency lies to the left of each short-run minimum; where it is rising, to the right. Only where the long-run curve is flat (its minimum, or a constant-returns stretch) does the tangency occur at a short-run minimum. Exercise 15 checks this for constant returns; the next example shows a rising long-run curve.

> **Worked example 8.10: three plants and the envelope**
>
> A firm has $q = L^{1/2}K^{1/4}$ (homogeneous of degree $\tfrac34$, decreasing returns), $w = 2$ and $r = 1$.
>
> *Long run.* $|MRTS| = \dfrac{\tfrac12 q/L}{\tfrac14 q/K} = \dfrac{2K}{L} = \dfrac{w}{r} = 2$, so $L = K$. Then $q = K^{1/2}K^{1/4} = K^{3/4}$, so $K^\ast = L^\ast = q^{4/3}$, and $LRTC = 2q^{4/3} + q^{4/3} = 3q^{4/3}$, $LRAC = 3q^{1/3}$. (Proposition 8.8 gives the same: $C = \tfrac34\,q^{4/3}\,4^{2/3}4^{1/3} = 3q^{4/3}$.)
>
> *Short run with plant* $\bar{K}$. $q = L^{1/2}\bar{K}^{1/4}$ gives $L = q^2/\sqrt{\bar{K}}$, so $SRTC = \bar{K} + 2q^2/\sqrt{\bar{K}}$ and $SRAC = \bar{K}/q + 2q/\sqrt{\bar{K}}$.
>
> *Plant* $\bar{K} = 16$ *is optimal for* $q = 16^{3/4} = 8$. There $SRTC = 16 + 2 \cdot 64/4 = 48$ and $LRTC = 3 \cdot 8^{4/3} = 3 \cdot 16 = 48$. Equal. Marginal costs: $SRMC = 4q/\sqrt{\bar{K}} = q = 8$ and $LRMC = 4q^{1/3} = 8$. Equal, so the curves are tangent. At $q = 4$: $SRTC = 16 + 8 = 24 > LRTC = 3 \cdot 4^{4/3} \approx 19.05$. At $q = 12$: $SRTC = 16 + 72 = 88 > LRTC \approx 82.42$.
>
> *The short-run minimum is not on the envelope.* $SRAC = 16/q + q/2$ is lowest where $-16/q^2 + 1/2 = 0$, at $q = \sqrt{32} \approx 5.657$, with $SRAC \approx 5.657$. But $LRAC(5.657) = 3 \cdot 5.657^{1/3} \approx 5.345$, lower. The tangency is at $q = 8$, to the right of the short-run minimum, because $LRAC$ is rising.
>
> *Other plants.* $\bar{K} = 1$ is optimal at $q = 1$ ($LRAC = 3$) and $\bar{K} = 81$ at $q = 81^{3/4} = 27$ ($LRAC = 9$).

<!-- visual:f8-5 -->

The figure draws $LRAC = 3q^{1/3}$ together with the three short-run curves for plants $\bar{K} = 1$, 16 and 81. Each short-run curve touches the long-run curve once, at outputs 1, 8 and 27, and lies above it everywhere else. Look at the dots marking the bottom of each short-run curve: each lies above the long-run curve and to the left of its tangency point.

## 8.13 Putting it together: a short-run and long-run problem

Problem Set 4's farm problem, worked in Problem-solving video 4.3, combines most of this chapter in one exam-style question. Here is a problem with the same structure and different numbers.

> **Worked example 8.11: a workshop with overhead hours**
>
> A workshop produces $q = 4K^{1/2}(L - 10)^{1/2}$ units, for $L \ge 10$: the first 10 hours of labor are overhead and produce nothing. Each unit also costs \$2 to deliver, so total cost is $2q + rK + wL$. Prices are $w = 4$ and $r = 16$.
>
> *(a) Short run with* $\bar{K} = 4$. Then $q = 4 \cdot 2\,(L - 10)^{1/2} = 8\sqrt{L - 10}$, so $L = 10 + q^2/64$. Substituting, $SRTC = 2q + 16 \cdot 4 + 4(10 + q^2/64) = 104 + 2q + q^2/16$, so $SRAC = 104/q + 2 + q/16$ and $SRMC = 2 + q/8$.
>
> *(b) Short-run cost of particular outputs.* $SRTC(32) = 104 + 64 + 64 = \$232$ and $SRTC(64) = 104 + 128 + 256 = \$488$.
>
> *(c) Long-run conditional demands.* $MP_L = 2K^{1/2}(L - 10)^{-1/2}$ and $MP_K = 2K^{-1/2}(L - 10)^{1/2}$, so $MP_L/MP_K = K/(L - 10)$. Tangency: $K/(L - 10) = w/r$, so $L - 10 = rK/w$. Substituting into the production function: $q = 4\sqrt{K}\sqrt{rK/w} = 4K\sqrt{r/w}$. Hence $K^\ast = \dfrac{q}{4}\sqrt{\dfrac{w}{r}}$ and $L^\ast = 10 + \dfrac{q}{4}\sqrt{\dfrac{r}{w}}$.
>
> *(d) Long-run cost.* $wL^\ast + rK^\ast = 10w + \tfrac{q}{4}\sqrt{wr} + \tfrac{q}{4}\sqrt{wr} = 10w + \tfrac{q}{2}\sqrt{wr}$, so $C(w, r, q) = 2q + 10w + \tfrac{q}{2}\sqrt{wr}$ for $q > 0$ (and 0 if the workshop produces nothing). At $w = 4$, $r = 16$: $\sqrt{64} = 8$, so $LRTC = 40 + 6q$, with $K^\ast = q/8$ and $L^\ast = 10 + q/2$.
>
> *(e) Compare.* At $q = 32$, $K^\ast = 4$, the plant the workshop already has, and $LRTC(32) = 40 + 192 = \$232 = SRTC(32)$. The marginal costs agree too: $SRMC(32) = 2 + 4 = 6 = LRMC$. At $q = 64$, the long run would use $K^\ast = 8$ and cost $40 + 384 = \$424$, which is \$64 less than the short-run \$488. At $q = 16$: $SRTC = 104 + 32 + 16 = \$152$ against $LRTC = \$136$. Theorem 8.11 in action.
>
> *(f) Homogeneity.* $K^\ast$ and $L^\ast$ depend on $w$ and $r$ only through $w/r$, so they are unchanged when both prices are multiplied by $t$. The input cost $10w + \tfrac{q}{2}\sqrt{wr}$ is multiplied by $t$. Total cost is not, because the \$2 delivery fee is not one of the two input prices; Theorem 8.9 is about the cost of the inputs $L$ and $K$.
>
> *(g) Scale.* $LRAC = 6 + 40/q$ falls as output rises: the 10 overhead hours behave like a fixed cost even in the long run (as long as the workshop produces anything), so this technology has economies of scale at every output.

## 8.14 Exercises

1. **(Concept)** A dentist's practice has these costs: (a) the dentist's years of dental school, already paid; (b) a five-year office lease that can be sublet at the market rent; (c) hygienists paid by the hour; (d) a custom X-ray machine bought last year that cannot be resold or used anywhere else; (e) electricity for the equipment. Classify each as variable or fixed in the short run, and say whether it is sunk. Which of them should affect the decision whether to keep the practice open next year?
2. **(Computation)** A car wash with fixed equipment washes 0, 5, 14, 21, 26, 28 and 27 cars per hour with $L = 0, 1, \ldots, 6$ workers. (a) Compute the marginal and average product of each worker. (b) Identify the ranges of increasing, diminishing and negative marginal returns, and check Theorem 8.1. (c) Workers cost \$20 per hour. Compute the marginal cost per car for each of workers 1 to 5 and the average variable cost at $L = 1, \ldots, 5$. At which outputs is average variable cost lowest?
3. **(Computation)** Let $q = 3L^{1/3}K^{2/3}$. At $(L, K) = (8, 27)$ find output, both marginal products, the MRTS, and say whether each marginal product is diminishing. What returns to scale does the function have, and what is output at $(16, 54)$?
4. **(Computation)** (Adapted from Problem Set 4.) For each production function, describe a representative isoquant, compute both marginal products and say whether each is diminishing, constant or increasing, compute the MRTS, and determine the returns to scale: (a) $F = L^2K$; (b) $F = 2L + K$; (c) $F = (\min\{2L, K\})^{1/2}$.
5. **(Concept)** (a) Give a production function whose marginal products both diminish but which has increasing returns to scale. (b) Show that $f(L, K) = \sqrt{L^2 + K^2}$ has constant returns to scale but an *increasing* marginal product of labor. What do its isoquants look like, and what does that imply for cost minimization? (c) Explain why the law of diminishing marginal returns cannot explain diseconomies of scale.
6. **(Computation)** (Adapted from Midterm 2, 2007.) Rosa makes widgets with $q = 12K^{1/2} + L^{1/2}$. She bought her only machine ($K = 1$) for \$1,500; it lasts five years, is depreciated linearly at 20% of its value per year, has no other use and no resale value, and she cannot buy another one this year. (a) What returns to scale does the production function have? (b) What is her annual fixed cost, and is it sunk? (c) Find her demand for labor as a function of the output she wants. (d) With a wage of 4, find her annual total cost function. (e) Find total cost and marginal cost at $q = 20$, and check the marginal cost with Theorem 8.4.
7. **(Computation)** A firm has $q = 2L^{1/2}K^{1/2}$, $w = 9$, $r = 4$ and must produce 60 units. (a) Find the cost-minimizing inputs and the cost. (b) Verify that the bang for the buck is equal for both inputs, and find the Lagrange multiplier. (c) The wage rises to 16. Find the new inputs and cost. (d) Confirm both costs with Proposition 8.8, and give the percentage changes in labor, capital and cost.
8. **(Computation)** A firm has the perfect-substitutes technology $q = 2L + 3K$ and must produce 60 units. (a) With $w = 10$ and $r = 12$, find the cost-minimizing inputs and the cost. (b) Redo (a) with $w = 7$. (c) At what wage is the firm indifferent among all bundles on the isoquant? Describe the conditional demand for labor as a function of $w$.
9. **(Computation)** (Adapted from Problem Set 4.) A price-taking firm has $f(L, K) = (\min\{2L, K\})^{1/2}$. (a) Derive the conditional demands $L^\ast(w, r, q)$ and $K^\ast(w, r, q)$, and confirm that they are homogeneous of degree zero in $(w, r)$. (b) What happens to the conditional demand for labor when the wage rises? Explain in one sentence. (c) Write the total cost function and confirm that it is homogeneous of degree one in $(w, r)$. (d) Find average and marginal cost, relate them to the returns to scale, and evaluate everything at $w = 6$, $r = 2$, $q = 4$.
10. **(Computation)** (Adapted from Problem Set 4.) For $f(L, K) = 3L^{1/3}K^{1/3}$, find the conditional demands, the long-run total, average and marginal cost functions, and describe the shapes of the three cost curves. Evaluate everything at $w = 4$, $r = 9$, $q = 27$, and check the result against Theorem 8.10.
11. **(Computation)** (Adapted from Problem Set 4, Problem 3.) A farm produces $q = 8K^{1/3}(L - 40)^{2/3}$, for $L \ge 40$. Each unit costs \$10 to deliver, so total cost is $10q + rK + wL$, with $w = 4$ and $r = 16$. (a) In the short run $K = 8$. Find the short-run total and average cost functions. (b) Find the short-run cost of 64 units. (c) Derive the long-run conditional demands for $K$ and $L$ as functions of $q$, $w$ and $r$, and evaluate them at $w = 4$, $r = 16$. (d) Find the long-run total cost at these prices, compare it with (b), and find the output for which the plant $K = 8$ is optimal.
12. **(Proof)** Let $f$ be homogeneous of degree $k$ and differentiable. (a) Prove that $MP_L$ and $MP_K$ are homogeneous of degree $k - 1$. (b) Deduce that the MRTS depends only on the ratio $K/L$. (c) Conclude that if the MRTS strictly diminishes along each isoquant, the long-run expansion path is a ray from the origin.
13. **(Proof)** Let $f$ have constant returns to scale and be differentiable. (a) Prove Euler's identity $L\,MP_L + K\,MP_K = f(L, K)$. (b) Interpret it in terms of paying each input its marginal product. (c) Prove that the average product of labor depends only on $K/L$. (d) Check (a) for $AL^{\alpha}K^{1 - \alpha}$.
14. **(Proof)** (Beyond the course.) Suppose the conditional demands are differentiable and interior. Prove **Shephard's lemma**: $\partial C(w, r, q)/\partial w = L^\ast(w, r, q)$. Verify it for the lecture's firm $q = \sqrt{KL}$, and interpret it.
15. **(Computation and proof)** Let $q = \sqrt{KL}$ with $w = r = 1$. (a) Find the long-run average cost. (b) Find the short-run average cost with plant $\bar{K}$. (c) Prove that $SRAC(q; \bar{K}) \ge LRAC(q)$, with equality exactly at $q = \bar{K}$. (d) Show that $q = \bar{K}$ is also where short-run average cost is lowest, and that $SRMC = LRMC$ there. Contrast with Worked example 8.10.
16. **(Application)** Model food production as $Q = A L^{1/2}$, with the fixed land absorbed into $A$. (a) If the labor force grows 1% per year and $A$ is constant, by what factor does output per worker change over 50 years? (b) How fast must $A$ grow to keep output per worker constant? (c) With $A$ growing at 2.4% per year (the US post-war figure from Lecture 9) and labor at 1%, what is the annual growth of output per worker, and the factor over 50 years? (d) Is the marginal product of labor still diminishing in this model? Explain what Malthus missed.
17. **(Application)** A firm's long-run cost is $C(q) = 200 + 2q + 0.02q^2$ for $q > 0$, where 200 is a set-up cost incurred whenever it produces. (a) Find average and marginal cost and the output that minimizes average cost. (b) Use the recitation's test to find the outputs $Q$ for which $C(2Q) < 2C(Q)$. (c) Explain why the answer to (b) is not "all $Q$ below the minimum-cost output", and check the boundary case numerically.

### Solutions

> **Solution 8.1**
>
> (a) Dental school is sunk: paid, unrecoverable, and the same whatever the practice does. (b) The lease is fixed in the short run (the office size cannot change quickly). It is *not* sunk, because subletting recovers its market value; its opportunity cost is the rent forgone by not subletting. (c) Hygienists' wages are variable. (d) The X-ray machine is fixed and sunk: like Ricardo's machine in the 2007 midterm, it has no other use, so its purchase price cannot be recovered and using it has no opportunity cost. (e) Electricity for the equipment is variable.
>
> Forward-looking decisions use only the costs the decision can change: (b), (c) and (e). Keeping the practice open forgoes the sublet rent, uses hygienists and uses electricity. The sunk costs (a) and (d) are the same whether it stays open or not, so they should not affect the decision.

> **Solution 8.2**
>
> (a) Marginal products (differences of output): $5 - 0 = 5$, $14 - 5 = 9$, $21 - 14 = 7$, $26 - 21 = 5$, $28 - 26 = 2$, $27 - 28 = -1$. Average products $q/L$: $5$, $7$, $7$, $6.5$, $5.6$, $4.5$.
>
> (b) Increasing marginal returns for the second worker ($9 > 5$); diminishing from the third ($7$, $5$, $2$); negative for the sixth ($-1$). Theorem 8.1: the second worker's marginal product 9 exceeds the average 5, and the average rises to 7; the third worker's marginal product 7 equals the average 7, and the average stays at 7; from the fourth worker on, marginal products 5, 2, $-1$ are below the averages 7, 6.5, 5.6, and the average falls.
>
> (c) Marginal cost per car is $20/MP$: worker 1: $20/5 = \$4.00$; worker 2: $20/9 \approx \$2.22$; worker 3: $20/7 \approx \$2.86$; worker 4: $20/5 = \$4.00$; worker 5: $20/2 = \$10.00$. Average variable cost $20L/q$: $20/5 = 4.00$, $40/14 \approx 2.857$, $60/21 \approx 2.857$, $80/26 \approx 3.077$, $100/28 \approx 3.571$. It is lowest, about \$2.86 per car, at 14 and 21 cars, where average product is highest (7), as Theorem 8.4 predicts.

> **Solution 8.3**
>
> Output: $8^{1/3} = 2$ and $27^{2/3} = 9$, so $q = 3 \cdot 2 \cdot 9 = 54$. Using the Cobb–Douglas forms $MP_L = \alpha q/L$ and $MP_K = \beta q/K$ with $\alpha = \tfrac13$, $\beta = \tfrac23$: $MP_L = 54/(3 \cdot 8) = 2.25$ and $MP_K = 2 \cdot 54/(3 \cdot 27) = 4/3 \approx 1.333$. Both diminish, because both exponents are below 1.
>
> $MRTS = -(\alpha/\beta)(K/L) = -\tfrac12 \cdot \tfrac{27}{8} = -\tfrac{27}{16} = -1.6875$. Check: $2.25/(4/3) = 1.6875$.
>
> The degree is $\tfrac13 + \tfrac23 = 1$: constant returns. At $(16, 54)$, both inputs are doubled, so output doubles to 108. Directly: $16^{1/3}54^{2/3} = (16 \cdot 54^2)^{1/3} = (46656)^{1/3} = 36$, and $3 \cdot 36 = 108$.

> **Solution 8.4**
>
> (a) $F = L^2K$. Isoquants $K = q/L^2$, convex curves approaching both axes. $MP_L = 2LK$, with $\partial^2F/\partial L^2 = 2K > 0$: increasing. $MP_K = L^2$, with $\partial^2F/\partial K^2 = 0$: constant. $|MRTS| = 2LK/L^2 = 2K/L$; along an isoquant $2K/L = 2q/L^3$ falls as $L$ rises, so the isoquants are convex even though no marginal product diminishes. $F(tL, tK) = t^3F$: increasing returns.
>
> (b) $F = 2L + K$, perfect substitutes. Isoquants are the lines $K = q - 2L$. $MP_L = 2$ and $MP_K = 1$, both constant. $|MRTS| = 2$ everywhere. $F(tL, tK) = tF$: constant returns.
>
> (c) $F = (\min\{2L, K\})^{1/2}$, fixed proportions. Isoquants are L-shaped with corners on the ray $K = 2L$ (the isoquant for $q$ has its corner at $(q^2/2, q^2)$). Where $2L < K$: $F = (2L)^{1/2}$, so $MP_L = \tfrac12(2L)^{-1/2} \cdot 2 = (2L)^{-1/2}$, which diminishes, and $MP_K = 0$. Where $2L > K$: $MP_L = 0$ and $MP_K = \tfrac12 K^{-1/2}$, diminishing. The MRTS is 0 on the horizontal arm ($2L > K$), infinite on the vertical arm ($2L < K$), and undefined at the corner. $F(tL, tK) = (t\min\{2L, K\})^{1/2} = t^{1/2}F$: decreasing returns.

> **Solution 8.5**
>
> (a) $q = L^{0.6}K^{0.6}$: $\partial MP_L/\partial L = 0.6(-0.4)L^{-1.4}K^{0.6} < 0$, and similarly for capital, yet the degree is 1.2, so doubling inputs multiplies output by $2^{1.2} \approx 2.297$.
>
> (b) $f(tL, tK) = \sqrt{t^2L^2 + t^2K^2} = t f(L, K)$: constant returns. $MP_L = L/f$. Differentiating again by the quotient rule, $\partial MP_L/\partial L = (f - L \cdot L/f)/f^2 = (f^2 - L^2)/f^3 = K^2/f^3 > 0$ when $K > 0$: increasing. The isoquants $L^2 + K^2 = q^2$ are quarter-circles, bowed *away* from the origin. Then the tangency point is a cost *maximum* along the isoquant, and the cheapest bundle is a corner: use only the input with the lower price ($L = q$ if $w < r$, $K = q$ if $r < w$).
>
> (c) Diminishing marginal returns describe adding one input while the others are held fixed. Diseconomies of scale describe rising long-run average cost when the firm can vary *all* inputs. In the long run nothing is fixed, so the reason for diminishing returns (a fixed input being shared by more and more of the variable one) is absent. Diseconomies must come from something else, such as harder coordination and management in large organisations, as the course textbook says.

> **Solution 8.6**
>
> (a) $f(2L, 2K) = 12\sqrt{2}\,K^{1/2} + \sqrt{2}\,L^{1/2} = \sqrt{2}\,f(L, K) < 2f(L, K)$ (for positive output). Decreasing returns to scale.
>
> (b) $FC = 0.2 \times 1500 = \$300$ per year. All of it is sunk: the money was paid in the past, the machine cannot be resold, and it has no other use, so there is no opportunity cost of using it.
>
> (c) With $K = 1$: $q = 12 + \sqrt{L}$. The machine alone produces 12 units. For $q \ge 12$, $\sqrt{L} = q - 12$, so $L = (q - 12)^2$; for $q \le 12$ no labor is needed, $L = 0$.
>
> (d) $TC = 300 + 4(q - 12)^2 = 4q^2 - 96q + 876$ for $q \ge 12$, and $TC = 300$ for $q < 12$.
>
> (e) At $q = 20$: $L = 64$ and $TC = 300 + 4 \cdot 64 = \$556$. $MC = dTC/dq = 8(q - 12) = 64$. Check: $MP_L = \tfrac12 L^{-1/2} = \tfrac12 \cdot \tfrac18 = \tfrac{1}{16}$, so $w/MP_L = 4 \cdot 16 = 64$.

> **Solution 8.7**
>
> (a) $|MRTS| = K/L$ (Cobb–Douglas with $\alpha = \beta$), so $K/L = w/r = 9/4$ and $K = 2.25L$. Then $q = 2\sqrt{L \cdot 2.25L} = 2 \cdot 1.5L = 3L = 60$, so $L^\ast = 20$, $K^\ast = 45$, and $C = 9 \cdot 20 + 4 \cdot 45 = 180 + 180 = \$360$.
>
> (b) $MP_L = q/(2L) = 60/40 = 1.5$, so $MP_L/w = 1.5/9 = 1/6$. $MP_K = q/(2K) = 60/90 = 2/3$, so $MP_K/r = (2/3)/4 = 1/6$. Equal. The multiplier is $\lambda = w/MP_L = 9/1.5 = 6$, the marginal cost (Theorem 8.7).
>
> (c) Now $K/L = 16/4 = 4$, so $q = 2\sqrt{4L^2} = 4L = 60$: $L^\ast = 15$, $K^\ast = 60$, $C = 16 \cdot 15 + 4 \cdot 60 = 240 + 240 = \$480$.
>
> (d) Proposition 8.8 with $A = 2$, $\alpha = \beta = \tfrac12$, $s = 1$: $C = (q/2)(2w)^{1/2}(2r)^{1/2} = q\sqrt{wr}$. At $w = 9$: $60 \cdot 6 = 360$; at $w = 16$: $60 \cdot 8 = 480$. Labor falls by 25% (20 to 15), capital rises by about 33% (45 to 60), and cost rises by about 33% (by the factor $\sqrt{16/9} = 4/3$), far less than the 78% wage rise, because the firm substitutes capital for labor.

> **Solution 8.8**
>
> (a) Bang for the buck: labor $2/10 = 0.2$ units per dollar, capital $3/12 = 0.25$. Capital is better, so use only capital: $3K = 60$, $K = 20$, $L = 0$, cost $12 \cdot 20 = \$240$ (\$4 per unit).
>
> (b) Labor now gives $2/7 \approx 0.286 > 0.25$, so use only labor: $L = 30$, $K = 0$, cost $7 \cdot 30 = \$210$ (\$3.50 per unit).
>
> (c) Indifference when $2/w = 3/12$, that is $w = 8$. Then every bundle on the isoquant costs $8L + 12K = 4(2L + 3K) = 4 \cdot 60 = \$240$. The conditional demand for labor is $L^\ast = 0$ for $w > 8$, any amount between 0 and 30 at $w = 8$, and $L^\ast = q/2 = 30$ for $w < 8$: it jumps, rather than responding smoothly as with Cobb–Douglas.

> **Solution 8.9**
>
> (a) Inputs beyond the corner of the L-shaped isoquant are wasted, so a cost-minimizing firm sets $2L = K$. Then $q = (2L)^{1/2}$, so $L^\ast = q^2/2$ and $K^\ast = q^2$. Neither depends on $w$ or $r$, so $L^\ast(tw, tr, q) = q^2/2 = L^\ast(w, r, q)$ and likewise for $K^\ast$: homogeneous of degree zero.
>
> (b) Nothing happens: the firm cannot substitute capital for labor with a fixed-proportions technology, so it keeps the same inputs and simply pays more.
>
> (c) $TC = wq^2/2 + rq^2 = (w/2 + r)q^2$, and $TC(tw, tr, q) = (tw/2 + tr)q^2 = t\,TC(w, r, q)$: homogeneous of degree one.
>
> (d) $AC = (w/2 + r)q$ and $MC = 2(w/2 + r)q = 2\,AC$, both rising. This matches Theorem 8.10 with $k = \tfrac12$: $C \propto q^{1/k} = q^2$ and $MC = AC/k$. At $w = 6$, $r = 2$, $q = 4$: $L^\ast = 8$, $K^\ast = 16$, $TC = 6 \cdot 8 + 2 \cdot 16 = 48 + 32 = 80$ (and $(3 + 2) \cdot 16 = 80$), $AC = 20$, $MC = 40$.

> **Solution 8.10**
>
> Tangency: $|MRTS| = K/L = w/r$, so $K = (w/r)L$. Output: $3L^{1/3}\big((w/r)L\big)^{1/3} = 3L^{2/3}(w/r)^{1/3} = q$, so $L^{2/3} = (q/3)(r/w)^{1/3}$ and
>
> $L^\ast = (q/3)^{3/2}(r/w)^{1/2}$, $\quad K^\ast = (w/r)L^\ast = (q/3)^{3/2}(w/r)^{1/2}$.
>
> Cost: $wL^\ast + rK^\ast = (q/3)^{3/2}\big(\sqrt{wr} + \sqrt{wr}\big) = 2(q/3)^{3/2}\sqrt{wr}$. Average cost: $AC = 2q^{1/2}\sqrt{wr}/3^{3/2}$. Marginal cost: $MC = 2 \cdot \tfrac32 (q/3)^{1/2} \cdot \tfrac13\sqrt{wr} = (q/3)^{1/2}\sqrt{wr}$. Total cost is convex and rising like $q^{3/2}$; average and marginal cost both rise like $\sqrt{q}$ from the origin, with marginal cost above average cost.
>
> At $w = 4$, $r = 9$, $q = 27$: $(q/3)^{3/2} = 9^{3/2} = 27$ and $\sqrt{wr} = 6$. So $L^\ast = 27 \cdot 1.5 = 40.5$, $K^\ast = 27 \cdot \tfrac23 = 18$, $C = 2 \cdot 27 \cdot 6 = 324$ (check: $4 \cdot 40.5 + 9 \cdot 18 = 162 + 162 = 324$), $AC = 12$, $MC = 3 \cdot 6 = 18$. Output check: $3(40.5 \cdot 18)^{1/3} = 3 \cdot 729^{1/3} = 27$. Theorem 8.10: the degree is $k = \tfrac23$, so $C \propto q^{3/2}$, and $MC/AC = 18/12 = 1.5 = 1/k$. Decreasing returns, diseconomies of scale.

> **Solution 8.11**
>
> (a) With $K = 8$: $q = 8 \cdot 2\,(L - 40)^{2/3} = 16(L - 40)^{2/3}$, so $(L - 40)^{2/3} = q/16$ and $L = 40 + (q/16)^{3/2}$. Then $SRTC = 10q + 16 \cdot 8 + 4\big(40 + (q/16)^{3/2}\big) = 288 + 10q + 4(q/16)^{3/2}$. Since $4(q/16)^{3/2}/q = 4q^{1/2}/64 = \sqrt{q}/16$, $SRAC = 288/q + 10 + \sqrt{q}/16$.
>
> (b) $(64/16)^{3/2} = 4^{3/2} = 8$, so $SRTC(64) = 288 + 640 + 32 = \$960$.
>
> (c) $MP_L = \tfrac{16}{3}K^{1/3}(L - 40)^{-1/3}$ and $MP_K = \tfrac83 K^{-2/3}(L - 40)^{2/3}$, so $MP_L/MP_K = 2K/(L - 40)$. Tangency: $2K/(L - 40) = w/r$, so $L - 40 = 2rK/w$. Then $q = 8K^{1/3}(2rK/w)^{2/3} = 8K(2r/w)^{2/3}$, so
>
> $K^\ast = \dfrac{q}{8}\Big(\dfrac{w}{2r}\Big)^{2/3}$, $\quad L^\ast = 40 + \dfrac{2r}{w}K^\ast = 40 + \dfrac{q}{8}\Big(\dfrac{2r}{w}\Big)^{1/3}$.
>
> At $w = 4$, $r = 16$: $w/(2r) = 1/8$, $(1/8)^{2/3} = 1/4$, so $K^\ast = q/32$; and $(8)^{1/3} = 2$, so $L^\ast = 40 + q/4$.
>
> (d) $LRTC = 10q + 16 \cdot q/32 + 4(40 + q/4) = 10q + 0.5q + 160 + q = 160 + 11.5q$. At $q = 64$: $160 + 736 = \$896$, which is \$64 below the short-run \$960, as Theorem 8.11 requires. The plant $K = 8$ is optimal when $q/32 = 8$, that is $q = 256$; there $SRTC = 288 + 2560 + 4 \cdot 16^{3/2} = 288 + 2560 + 256 = 3104$ and $LRTC = 160 + 2944 = 3104$. Equal.

> **Solution 8.12**
>
> (a) Differentiate the identity $f(tL, tK) = t^k f(L, K)$ with respect to $L$, holding $t$ and $K$ fixed. By the chain rule the left side gives $t\,f_L(tL, tK)$, and the right side gives $t^k f_L(L, K)$. Dividing by $t$: $f_L(tL, tK) = t^{k - 1}f_L(L, K)$. The same argument with $K$ gives $f_K(tL, tK) = t^{k-1}f_K(L, K)$.
>
> (b) Hence $MRTS(tL, tK) = -f_L(tL, tK)/f_K(tL, tK) = -t^{k-1}f_L/(t^{k-1}f_K) = MRTS(L, K)$ for all $t > 0$. Taking $t = 1/L$: $MRTS(L, K) = MRTS(1, K/L)$, a function of $K/L$ alone.
>
> (c) The tangency condition $|MRTS(1, K/L)| = w/r$ is an equation in the single unknown $K/L$. Strictly diminishing MRTS means that moving along any isoquant toward more labor (so a lower $K/L$) strictly lowers $|MRTS|$; by (b), $|MRTS(1, x)|$ is then strictly increasing in $x = K/L$, so the equation has at most one solution $x^\ast$. Every cost-minimizing bundle, whatever the output, therefore has $K = x^\ast L$: the expansion path is the ray $K = x^\ast L$.

> **Solution 8.13**
>
> (a) Constant returns means $f(tL, tK) = t f(L, K)$ for all $t > 0$. Differentiate both sides with respect to $t$: the left side gives $L\,f_L(tL, tK) + K\,f_K(tL, tK)$ by the chain rule, and the right side gives $f(L, K)$. Setting $t = 1$: $L\,MP_L + K\,MP_K = f(L, K)$.
>
> (b) If each unit of labor were paid its marginal product and each unit of capital likewise, the total payments $L\,MP_L + K\,MP_K$ would exactly use up the output: nothing left over, no shortfall.
>
> (c) Take $t = 1/L$: $f(L, K)/L = f(1, K/L)$, so $AP_L = q/L$ depends only on $K/L$.
>
> (d) For $q = AL^{\alpha}K^{1-\alpha}$: $L\,MP_L + K\,MP_K = L \cdot \alpha q/L + K \cdot (1 - \alpha)q/K = \alpha q + (1 - \alpha)q = q$.

> **Solution 8.14**
>
> Differentiate $C(w, r, q) = wL^\ast + rK^\ast$ with respect to $w$, remembering that $L^\ast$ and $K^\ast$ depend on $w$: $\partial C/\partial w = L^\ast + w\,\partial L^\ast/\partial w + r\,\partial K^\ast/\partial w$. At the optimum $w = \lambda MP_L$ and $r = \lambda MP_K$, so the last two terms equal $\lambda\big(MP_L\,\partial L^\ast/\partial w + MP_K\,\partial K^\ast/\partial w\big)$. The output target $f(L^\ast, K^\ast) = q$ holds for every $w$; differentiating it in $w$ gives $MP_L\,\partial L^\ast/\partial w + MP_K\,\partial K^\ast/\partial w = 0$. Hence $\partial C/\partial w = L^\ast$.
>
> For $q = \sqrt{KL}$: $C = 2q\sqrt{wr}$, so $\partial C/\partial w = 2q \cdot \tfrac12\sqrt{r/w} = q\sqrt{r/w}$, which is $L^\ast$ from Section 8.10.
>
> Interpretation: a small wage rise of $\Delta w$ raises minimum cost by about $L^\ast\Delta w$, the extra cost of the labor currently used. Re-optimizing the mix saves money only to second order, because at a cost minimum small changes in the mix have no first-order effect on cost. In Worked example 8.7, raising $w$ from 5 to 5.01 raises cost by about $5 \times 0.01 = \$0.05$.

> **Solution 8.15**
>
> (a) By Proposition 8.8, $C = 2q\sqrt{wr} = 2q$, so $LRAC = 2$, constant (constant returns).
>
> (b) With $K = \bar{K}$: $q = \sqrt{\bar{K}L}$ gives $L = q^2/\bar{K}$, so $SRTC = \bar{K} + q^2/\bar{K}$ and $SRAC = \bar{K}/q + q/\bar{K}$.
>
> (c) Let $x = \bar{K}/q > 0$. Then $SRAC = x + 1/x$, and $x + 1/x - 2 = (x - 1)^2/x \ge 0$, with equality exactly when $x = 1$, that is $q = \bar{K}$. So $SRAC \ge 2 = LRAC$, with equality only at $q = \bar{K}$.
>
> (d) $dSRAC/dq = -\bar{K}/q^2 + 1/\bar{K} = 0$ at $q = \bar{K}$, so the short-run minimum is exactly the touching point. $SRMC = 2q/\bar{K} = 2$ at $q = \bar{K}$, equal to $LRMC = 2$. With constant returns the long-run average cost curve is flat, so each short-run curve touches it at its own minimum. In Worked example 8.10 the long-run curve was rising (decreasing returns), so the touching points lay to the right of the short-run minima.

> **Solution 8.16**
>
> (a) Output per worker is $Q/L = AL^{-1/2}$. If $L$ is multiplied by $1.01^{50}$ and $A$ is fixed, output per worker is multiplied by $(1.01^{50})^{-1/2} = 1.01^{-25} \approx 0.780$: a fall of about 22%.
>
> (b) Output per worker is constant when $A$ grows by the factor $1.01^{1/2} \approx 1.00499$ per year, about 0.5% per year: half the growth rate of labor, because the exponent on labor is one half.
>
> (c) Each year output per worker is multiplied by $1.024/1.01^{1/2} \approx 1.024/1.00499 \approx 1.0189$, about 1.9% growth per year. Over 50 years: $1.0189^{50} \approx 2.55$, so output per worker more than doubles.
>
> (d) Yes: $MP_L = \tfrac12 AL^{-1/2}$ falls as $L$ rises for any given $A$. Malthus was right about diminishing returns for a given technology; what he missed is that $A$ grows, and that its growth can outpace the diminishing returns, as Lecture 9 explains.

> **Solution 8.17**
>
> (a) $AC = 200/q + 2 + 0.02q$ and $MC = 2 + 0.04q$. Setting $dAC/dq = -200/q^2 + 0.02 = 0$ gives $q^2 = 10000$, $q = 100$, where $AC = 2 + 2 + 2 = 6$ and $MC = 2 + 4 = 6$, equal as Theorem 8.5 requires.
>
> (b) $C(2Q) = 200 + 4Q + 0.08Q^2$ and $2C(Q) = 400 + 4Q + 0.04Q^2$. So $C(2Q) < 2C(Q)$ exactly when $0.04Q^2 < 200$, that is $Q^2 < 5000$, $Q < \sqrt{5000} \approx 70.71$.
>
> (c) The test compares average cost at $Q$ and at $2Q$, which is the same as $AC(2Q) < AC(Q)$. For $Q$ between 70.71 and 100, average cost is still falling at $Q$, but the jump to $2Q$ overshoots the minimum at 100 into the rising part, far enough that $AC(2Q) > AC(Q)$. At the boundary $Q = \sqrt{5000} \approx 70.71$: $AC(70.71) = 2.828 + 2 + 1.414 = 6.243$ and $AC(141.42) = 1.414 + 2 + 2.828 = 6.243$. Equal. The local definition of economies of scale (average cost falling at $q$) holds for $q < 100$; the doubling test is a coarser comparison.

## 8.15 Summary

A firm turns inputs into output according to its production function $q = f(L, K)$, and it pays $w$ per unit of labor and $r$ per unit of capital, so it spends $wL + rK$. Everything in this chapter follows from those two facts and the assumption that the firm produces whatever it produces as cheaply as possible.

In the short run capital is fixed. The marginal product of labor eventually diminishes, because extra workers share the same machines, and this is why short-run marginal cost, $w/MP_L$, eventually rises. Marginal cost cuts average variable and average total cost at their minimum points, by the same arithmetic that makes the marginal product cut the average product at its peak. Fixed costs are fixed only in the short run; sunk costs can never be recovered and should never affect a forward-looking decision.

In the long run all inputs vary. Isoquants show the input mixes that produce the same output, and their slope, the MRTS, equals $-MP_L/MP_K$. The cheapest mix makes the isoquant tangent to an isocost line: $MP_L/MP_K = w/r$, or equal bang for the buck, $MP_L/w = MP_K/r$. Perfect substitutes lead to corners and fixed proportions to kinks, but the bang-for-the-buck logic still decides. Solving for every output and price gives the conditional factor demands and the cost function; the Lagrange multiplier is marginal cost. Tracing the optimum as output grows gives the expansion path, whose costs form the long-run cost curve. Returns to scale, a property of technology, determine whether long-run average cost falls, stays flat or rises, and the long-run average cost curve is the lower envelope of the short-run curves.

- Short run: some input fixed; long run: all inputs variable.
- $MP_L = \partial f/\partial L$, $AP_L = q/L$; $AP_L$ rises when $MP_L > AP_L$.
- $MRTS = -MP_L/MP_K$; Cobb–Douglas $AL^\alpha K^\beta$ gives $|MRTS| = (\alpha/\beta)(K/L)$ and returns to scale of degree $\alpha + \beta$.
- Short run: $MC = w/MP_L$, $AVC = w/AP_L$; $MC$ crosses $AVC$ and $ATC$ at their minima.
- Cost minimization: $MP_L/w = MP_K/r$ at an interior optimum with smooth isoquants; corners for perfect substitutes, kinks for Leontief.
- Conditional demands are homogeneous of degree 0 and cost of degree 1 in $(w, r)$; $\lambda = MC$.
- Homogeneous of degree $k$: $C(q) = q^{1/k}C(1)$, so increasing returns mean falling average cost.
- $SRTC \ge LRTC$, with tangency where the plant is optimal; the envelope generally misses the short-run minima.

## Sources

Official course: MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011 (https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/).

- Lecture 8 (video transcript and figures): producers as profit maximizers; the production function; fixed and variable inputs; the short run and the long run; marginal product and the shovel example of diminishing marginal product; isoquants for $q = \sqrt{KL}$; perfectly substitutable and Leontief inputs; the MRTS and its arc values in the isoquant figure; constant, increasing and decreasing returns to scale with the electronics, tobacco and primary-metal figures; the economist's suspicion of increasing returns. The Lecture 8a transcript (the child-labor application that closes consumer theory and leads into producer theory) was read for context; its content belongs to Chapter 7.
- Lecture 9 (video transcript and figures): Malthus and productivity $Q = Af(K, L)$, with the lecturer's figures on US productivity growth; fixed, variable, marginal and average cost; renting capital at rate $r$; $MC = w/MP_L$; isocost lines and the cost-minimization tangency with $w = 5$, $r = 10$; the wage rise to 7.50; the long-run expansion path; fixed versus sunk costs and the medical-school example.
- Recitation 5 notes (production functions and costs) and Recitation 6 notes (returns to scale, economies of scale and scope).
- Problem Set 4 and its written solutions: Exercises 4, 9 and 10 are adapted from Problems 1, 4 and 2; Problem-solving video 4.3 (the farm problem): Exercise 11 is adapted from it, and Worked example 8.11 follows its structure with new numbers.
- Midterm 2 (2007), Questions 2 and 3, and their written solutions: Ricardo's production function, fixed and sunk cost, labor demand and total cost (Section 8.8; Exercise 6 is adapted from Question 2 with new numbers).
- Supplementary: Libby Rittenberg and Timothy Tregarthen, Principles of Microeconomics (the textbook in the course materials), chapter on production and cost: the law of diminishing marginal returns and the garden thought experiment, the relation of marginal to average cost, the marginal decision rule for choosing factors, the long-run average cost curve as an envelope, and economies and diseconomies of scale.
- Author-created material that goes beyond the course: the bakery, print-shop, food-truck, workshop and three-plant examples (Worked examples 8.1, 8.3 to 8.6, 8.9 to 8.11); the convexity formula in Section 8.4; Proposition 8.8 in general form; Theorems 8.7, 8.9 to 8.11 stated and proved in general; Exercises 1 to 3, 5, 7, 8 and 12 to 17 (Exercise 14, Shephard's lemma, is beyond the course).
