## 3.1 How big is the response?

Chapter 2 ended with a method that predicts the *direction* of change. A pork-specific drought shifts the supply curve to the left, so the price of pork rises and the quantity sold falls. A rise in the price of beef shifts the demand curve to the right, so both price and quantity rise. These predictions are useful, and they are also incomplete. Nobody planning a budget, setting a fare, writing a tax law or deciding whether to import more steel can act on "the price goes up". They need to know *how much*.

Lecture 3 of 14.01SC starts from exactly this gap. In Chapter 2 the numbers on the graphs were made up, and the lecturer says so: what was missing was where the size of each effect comes from. The answer is the **shape** of the supply and demand curves. A given leftward shift of supply moves the equilibrium a long way up a steep demand curve and a short way up a flat one. The quantity that describes the shape, in a form that does not depend on how we happen to measure prices and quantities, is the **elasticity**.

This chapter does five jobs. It defines the price elasticity of demand and shows how to compute it from a formula, from two data points and from a demand curve (Sections 3.2 and 3.3). It explains what makes demand more or less elastic (3.4) and connects elasticity to the money that changes hands when a price moves (3.5). It does the same for supply (3.6), and it adds two sibling measures, the income elasticity and the cross-price elasticity (3.7). Finally it uses elasticities to answer two questions that policy makers face every day: who really pays a tax (3.8), and how an economist can measure an elasticity at all, given that prices and quantities are both moved by many things at once (3.9).

### Why not just use the slope?

The slope of a demand curve, $\Delta Q / \Delta P$, already says how many extra units are bought when the price falls by one dollar. Why invent something new?

Because a slope depends on the units, and units are arbitrary. Take the demand curve $Q = 24 - 2P$, where $P$ is the price of a kilogram in dollars and $Q$ is quantity in thousands of kilograms. Its slope is $-2$ thousand kilograms per dollar. Now measure the price in cents, $p = 100P$. The same demand curve reads $Q = 24 - 0.02\,p$, with slope $-0.02$. Nothing about consumers has changed, yet the slope has shrunk by a factor of 100. If the quantity is measured in kilograms instead of thousands, the slope grows by 1000. A number that changes whenever we change the unit cannot compare the demand for pork with the demand for insulin, or the demand in one country with the demand in another.

Percentages are unit-free. A 10 percent rise in price is 10 percent whether the price is quoted in dollars, cents or euros. So the fix is to measure both changes as *percentages* of where we started, and to divide one by the other. That ratio is the elasticity.

## 3.2 The price elasticity of demand

### Definition

> **Definition: price elasticity of demand**
>
> The **price elasticity of demand**, written $E_D$, is the percentage change in the quantity demanded divided by the percentage change in the price that caused it, all other determinants of demand held fixed:
>
> $E_D = \dfrac{\%\Delta Q_D}{\%\Delta P}$.

Every symbol: $Q_D$ is the quantity demanded; $P$ is the price of the good itself; $\Delta$ (Greek capital delta) means "change in"; $\%\Delta Q_D = 100\,\Delta Q_D / Q_D$ is the percentage change in quantity. The words "all other determinants held fixed" matter, and Section 3.9 returns to them: the elasticity is about movement *along* a demand curve, with income, tastes and the prices of other goods standing still.

The lecturer gives the plainest possible reading: if each 1 percent increase in price makes the quantity fall by 2 percent, the price elasticity of demand is $-2$. The notation varies. Lecture 3 writes the Greek letter epsilon, $\varepsilon$; the recitation notes write $E_D$. This book uses $E_D$ throughout, and uses the plain letter $E$ with a subscript for the other elasticities of this chapter.

### From percentages to a formula

Divide numerator and denominator by 100 and write the percentage changes as fractions of the starting values $Q$ and $P$:

$$
E_D = \frac{\Delta Q / Q}{\Delta P / P} = \frac{\Delta Q}{\Delta P}\cdot\frac{P}{Q}.
$$

The second equality is only the rule for dividing fractions: $\dfrac{\Delta Q/Q}{\Delta P/P} = \dfrac{\Delta Q}{Q}\cdot\dfrac{P}{\Delta P}$. It shows what an elasticity really is: the *slope* $\Delta Q/\Delta P$ multiplied by the ratio $P/Q$, which rescales the slope into percentages at the point we care about.

If the price change is tiny, the ratio $\Delta Q / \Delta P$ becomes the derivative $dQ/dP$ of the demand function, and we get the **point formula**:

$$
E_D = \frac{dQ}{dP}\cdot\frac{P}{Q}.
$$

Lecture 3 contains a small lesson here. The lecturer first wrote the calculus version as just $dQ/dP$, a student objected that the factor $P/Q$ was missing, and the lecturer agreed with the correction. The slip is worth remembering: $dQ/dP$ alone is the slope, and the slope is not the elasticity.

Check the unit-free claim on the example above. In dollars and thousands of kilograms, $Q = 24 - 2P$ has $dQ/dP = -2$. At $P = 3$ the quantity is $Q = 24 - 6 = 18$, and

$$
E_D = (-2)\cdot\frac{3}{18} = -\frac{1}{3}.
$$

This is exactly the example in the course's Recitation 2 notes. In cents, $Q = 24 - 0.02\,p$ has slope $-0.02$, and the same point is $p = 300$ with $Q = 18$. Then $E_D = (-0.02)\cdot \dfrac{300}{18} = -\dfrac13$. Different slope, same elasticity.

### The sign, and the absolute value

By the law of demand, price and quantity move in opposite directions along a demand curve, so $\Delta Q$ and $\Delta P$ have opposite signs and $E_D$ is negative. Some textbooks quote the *absolute value* $|E_D|$ and drop the minus sign. The course uses both: Lecture 3 works with the signed number (for example $-2$ and $-0.3$), while the Recitation 2 notes classify demand with $|E_D|$. We keep the sign in $E_D$ and write $|E_D|$ whenever we classify. The reason for keeping the sign is that it carries information: a positive "elasticity" computed from price and quantity data is a warning that something other than the demand curve is moving (Section 3.9).

> **Key idea: elasticity is a unit-free slope**
>
> $E_D$ tells you by how many percent the quantity demanded changes when the price rises by 1 percent. It equals the slope of the demand curve multiplied by $P/Q$, so it changes from point to point on a curve even when the slope does not.

### Two points instead of a formula: the midpoint method

In practice we often do not have a demand function. We have two observations: at price $P_1$ the quantity was $Q_1$, and at price $P_2$ it was $Q_2$. Then there is a choice about which value the percentage change is measured against. The textbook used in the course (Rittenberg and Tregarthen, Chapter 5) points out the difficulty: the answer depends on which point you call the starting point. The way out is to measure each change relative to the *average* of the two values. This is the **midpoint** (or **arc**) elasticity:

$$
E_D = \frac{\Delta Q / \bar{Q}}{\Delta P / \bar{P}}, \qquad \bar{Q} = \frac{Q_1 + Q_2}{2}, \quad \bar{P} = \frac{P_1 + P_2}{2}.
$$

Here $\bar{Q}$ and $\bar{P}$ ("Q bar" and "P bar") are the averages, and $\Delta Q = Q_2 - Q_1$, $\Delta P = P_2 - P_1$. Swapping the two points changes the signs of both $\Delta Q$ and $\Delta P$ but not the averages, so the ratio is the same whichever way you travel.

> **Worked example 3.1: one answer from two points**
>
> A theatre sells 30 tickets at a price of \$12 (point A) and 40 tickets at a price of \$10 (point B).
>
> Midpoint method. $\Delta Q = 40 - 30 = 10$ and $\bar{Q} = 35$, so $\%\Delta Q = 10/35 = 28.57$ percent. $\Delta P = 10 - 12 = -2$ and $\bar{P} = 11$, so $\%\Delta P = -2/11 = -18.18$ percent. Hence $E_D = \dfrac{10/35}{-2/11} = -\dfrac{11}{7} = -1.571$.
>
> Going the other way, from B to A: $\Delta Q = -10$, $\Delta P = +2$, and the averages are the same, so $E_D = \dfrac{-10/35}{2/11} = -\dfrac{11}{7}$ again.
>
> Now use the starting point as the base instead. From A to B: $\dfrac{10/30}{-2/12} = -2.00$. From B to A: $\dfrac{-10/40}{2/10} = -1.25$. The same pair of observations gives $-2.00$ or $-1.25$, depending only on the direction in which we read them. The midpoint value $-1.571$ lies between the two and does not depend on direction.

The midpoint method is a *compromise*, not a precise measurement. It reports the elasticity at the middle of the interval, and it is accurate when the price change is small. The textbook states the practical rule outright: use arc elasticities only for small changes. A very large price change tells you about the demand curve over a wide stretch, and the elasticity may differ greatly along that stretch, as the next subsection shows.

### Elasticity along a straight demand curve

Take a linear demand curve $Q = a - bP$ with $a > 0$ and $b > 0$. Its slope $-b$ is the same at every point. Its elasticity is not. Apply the point formula:

$$
E_D = (-b)\cdot\frac{P}{Q} = -\frac{bP}{a - bP}.
$$

Reading the formula: at a price near zero the numerator $bP$ is small and the denominator is close to $a$, so $E_D$ is close to $0$. As $P$ rises toward the **choke price** $a/b$, the price at which the quantity demanded falls to zero, the denominator $a - bP$ shrinks toward $0$ while $bP$ approaches $a$, so $|E_D|$ grows without bound. The elasticity therefore falls steadily in absolute value as we move down and to the right along the curve. The textbook's Figure 5.2 makes the same point with a transit example.

Where is $|E_D| = 1$? Solve $bP = a - bP$, which gives $2bP = a$:

$$
P = \frac{a}{2b}, \qquad Q = \frac{a}{2}.
$$

This is the **midpoint** of the demand line (half the choke price, half the maximum quantity). Above it $bP > a - bP$, so $|E_D| > 1$; below it $|E_D| < 1$. The textbook's key takeaway says the same in words: demand is price elastic in the upper half of any linear demand curve, unit elastic at the midpoint, and price inelastic in the lower half.

> **Worked example 3.2: walking down $Q = 24 - 2P$**
>
> Here $a = 24$, $b = 2$, the choke price is $a/b = 12$, and $E_D = -\dfrac{2P}{24 - 2P} = -\dfrac{P}{12 - P}$.
>
> The midpoint of the line is $P = a/(2b) = 6$, $Q = a/2 = 12$, and the elasticity there is exactly $-1$. Two sanity checks: the slope is $-2$ in every row, so the elasticity changes only through the factor $P/Q$; and as $P \to 12$ the elasticity runs off to minus infinity, matching the picture of a curve that hits the price axis.

| Price $P$ | Quantity $Q = 24 - 2P$ | $E_D = -P/(12 - P)$ | Class |
|---|---|---|---|
| 1 | 22 | $-1/11 = -0.09$ | inelastic |
| 3 | 18 | $-1/3 = -0.33$ | inelastic |
| 6 | 12 | $-1$ | unit elastic |
| 9 | 6 | $-3$ | elastic |
| 11 | 2 | $-11$ | elastic |

This has a consequence the lecturer flags and the course returns to in recitation: *a straight-line demand curve does not have a single elasticity*. When you read "the elasticity of demand for pork is $-0.3$", it is the elasticity at the observed point (or over the small stretch around it), not a property of the whole curve.

### Constant-elasticity demand

Is there a demand curve whose elasticity is the same at every price? Yes, but it is not a straight line. Consider $Q = A P^{-k}$ with constants $A > 0$ and $k > 0$. Differentiate with the power rule: $dQ/dP = -kAP^{-k-1}$. Then

$$
E_D = \frac{dQ}{dP}\cdot\frac{P}{Q} = -kAP^{-k-1}\cdot\frac{P}{AP^{-k}} = -k\,\frac{P^{-k}}{P^{-k}} = -k.
$$

Every power of $P$ cancels, and the elasticity is $-k$ at every price. Take $A = 100$ and $k = 2$ as a check: at $P = 2$, $Q = 25$ and $dQ/dP = -200 \cdot 2^{-3} = -25$, so $E_D = -25\cdot 2/25 = -2$; at $P = 4$, $Q = 6.25$ and $dQ/dP = -200\cdot 4^{-3} = -3.125$, so $E_D = -3.125\cdot 4/6.25 = -2$. The curve bends, steep at low prices and shallow at high prices, to keep the *percentage* response constant.

The lecturer is explicit about the trade-off. The pork example of Section 3.9 is drawn with a straight line, which cannot have constant elasticity; what the example estimates is a *local* elasticity around the observed price change. For small changes the difference does not matter; for broad changes it does. We follow the course: unless we say otherwise, an elasticity is a local number at a stated point.

> **Beyond the course: the logarithmic form.** Because $\dfrac{d\ln Q}{d\ln P} = \dfrac{dQ}{dP}\cdot\dfrac{P}{Q}$ (the chain rule applied to $\ln$), the elasticity equals the slope of the demand curve when both axes are drawn on logarithmic scales. For $Q = AP^{-k}$, taking logs gives the straight line $\ln Q = \ln A - k \ln P$ with slope $-k$. Empirical economists often fit this form for exactly that reason.

## 3.3 The five regimes of demand, and what they do to a shock

### Classification

The size of $|E_D|$ relative to 1 divides demand into classes. The course's recitation notes and the textbook use the same scheme.

| Class | Condition | Shape of the demand curve | Meaning |
|---|---|---|---|
| Perfectly inelastic | $E_D = 0$ | vertical | quantity does not change at all when price changes |
| Inelastic | $0 < \lvert E_D \rvert < 1$ | steep | quantity changes by a smaller percentage than price |
| Unit elastic | $\lvert E_D \rvert = 1$ | (only at one point on a line) | the percentages are equal |
| Elastic | $1 < \lvert E_D \rvert < \infty$ | flat | quantity changes by a larger percentage than price |
| Perfectly elastic | $\lvert E_D \rvert = \infty$ | horizontal | any price rise above the going price drives quantity to zero |

Two points of care. First, "inelastic" and "perfectly inelastic" are different things: pork with $E_D = -0.3$ is inelastic, and still falls in quantity when the price rises. The textbook warns against confusing them. Second, the extremes are idealisations. The lecturer says it directly: extremes do not exist in the real world, but going to extremes is a useful teaching device.

Both extremes are about **substitutes**. Demand is perfectly inelastic if there is no substitute: whatever the price, buyers want the same quantity. The lecturer's example is insulin for diabetics: the only substitute is dying, so demand is relatively inelastic (and a transplant patient's anti-rejection medicine is similar). Demand is perfectly elastic when there are perfect substitutes. His example is two brands of sugar-free mint gum that sell at the same price: if one brand charged a cent more, buyers would switch at once. The lecturer's third example is a drug of discretionary use that people would buy less of at a higher price.

<!-- visual:f3-1 -->

The figure shows the five demand curves through the same price and quantity, so that you can compare only their steepness. Notice which curve moves least in quantity when you travel up from the equilibrium price, and which moves least in price when you travel left.

### What an elasticity does to a supply shock

Now return to the opening question. Hold supply fixed and shift it, and see how the *same shock* is divided between price and quantity by demand of different elasticity.

The lecturer starts with the two extremes. If demand is perfectly inelastic (vertical), a leftward supply shift cannot reduce the quantity sold at all: buyers want $Q$ whatever the price, so the whole effect is a higher price. If demand is perfectly elastic (horizontal at the going price), a supplier who raises the price loses every customer to a substitute, so the price cannot move; the whole effect falls on the quantity. The lecturer's picture is a gum manufacturer whose production cost rises: it cannot pass the cost on and instead produces much less.

Between the extremes the effect is shared. Here is a complete example with straight lines.

> **Worked example 3.3: one cost shock, two demand curves**
>
> A market starts at price $P = 10$ and quantity $Q = 40$. Supply is $Q_S = 4P$. Two possible demand curves pass through the same starting point. Steep demand is $Q = 60 - 2P$, so $E_D = -2\cdot\frac{10}{40} = -0.5$. Flat demand is $Q = 120 - 8P$, so $E_D = -8\cdot\frac{10}{40} = -2$.
>
> Supply elasticity at the starting point is $E_S = 4\cdot\frac{10}{40} = 1$. Now a cost shock raises the cost of every unit by 3: sellers need \$3 more per unit to supply any given quantity, so the new supply curve is $Q_S = 4(P - 3) = 4P - 12$.
>
> Steep demand: $60 - 2P = 4P - 12$ gives $6P = 72$, so $P = 12$ and $Q = 36$. Flat demand: $120 - 8P = 4P - 12$ gives $12P = 132$, so $P = 11$ and $Q = 32$.
>
> Check each answer in both curves: $60 - 24 = 36 = 4(12) - 12$; $120 - 88 = 32 = 4(11) - 12$.
>
> The same shock raises the price by 2 against steep demand and by 1 against flat demand, and it lowers the quantity by 4 (10 percent) against steep demand and by 8 (20 percent) against flat demand. Buyers with inelastic demand absorb two thirds of the cost increase in the price; buyers with elastic demand absorb one third.

<!-- visual:f3-2 -->

In the figure the same pair of supply curves is drawn twice. Compare the two intersection points: the steeper the demand curve, the more of the shift shows up in price (vertical movement); the flatter the demand, the more shows up in quantity (horizontal movement). The shares 2/3 and 1/3 in the example are not accidents: they equal $E_S/(E_S + |E_D|)$, which is $1/(1 + 0.5)$ and $1/(1 + 2)$. Section 3.8 derives that formula, because a tax on producers is exactly such a cost shock.

## 3.4 What makes demand elastic?

Theory cannot tell us how large an elasticity is. The lecturer is clear about this: economic theory can rank goods (there are more substitutes for sugar-free gum than for insulin, so the gum has the larger $|E_D|$), but to say what the number *is* we have to bring data (Section 3.9). The ranking is still valuable, and it rests on a short list of determinants. The textbook names three; the course adds a fourth through Problem Set 1.

### Substitutes

If many close substitutes exist, buyers can switch when the price rises, so quantity falls sharply: $|E_D|$ is large. If there is no substitute, buyers must either pay or go without, and $|E_D|$ is small. This is the one idea behind the two extremes of Section 3.3. Insulin has few substitutes; one brand of mint gum has an almost perfect substitute in another brand.

### How narrowly the good is defined

The same product can have very different elasticities depending on how broadly we draw the category. The textbook's example: there is no close substitute for gasoline in general, and the intermediate-term elasticity (a few months) is estimated to be about $-0.5$, which is inelastic. But the demand for *one brand* of gasoline is far more elastic, because a driver can fill up at the station across the road. Problem Set 1, Question 2(a) asks for the same comparison: computers in general against Apple MacBook Pro laptops. The specific brand has more substitutes, so its demand is more elastic. Whenever someone quotes an elasticity, ask: elasticity of the demand for *what*? A later lecture of the course, on competitive firms, makes the point sharply: with $n$ identical firms, the elasticity of demand facing one firm is $n E_D - (n - 1)E_S$ (here $E_D$ and $E_S$ are the market's). For 100 firms, a market elasticity of demand of $-1$ and a market elasticity of supply of $1$, one firm faces $100(-1) - 99(1) = -199$. The firm's rivals are its substitutes.

### Necessities and the share of the budget

A good that buyers regard as a necessity has fewer acceptable alternatives, so its demand is less elastic. The Problem Set 1 solution compares stereo headphones with hearing aids on exactly this ground: headphones are the less necessary of the two and therefore have the more elastic demand.

The textbook adds a budget argument. A price change alters how much a buyer can afford, and the effect is stronger when the item is a large part of the household budget. If the prices of jeans and of pencils both double, a household that planned four pairs of jeans may buy two, while pencil purchases hardly change because pencils never loomed large. The greater the importance of an item in household budgets, the larger $|E_D|$ is likely to be.

### Time

The most important determinant after substitutes is time. If the price of electricity rises tomorrow morning, quantity demanded by tomorrow afternoon will hardly move, because every appliance and habit is the same. Give households a year, and they can buy efficient appliances, insulate, move. So $|E_D|$ is greater when buyers have more time to respond.

The textbook documents this with estimates of crude oil demand for 23 industrial countries over 1971 to 2000. The long-run elasticity is larger in absolute value than the short-run one in virtually every country. For the United States the short-run estimate is $-0.061$ and the long-run estimate is $-0.453$; for France $-0.069$ and $-0.568$. (The authors note that two countries, China and Portugal, show small positive values which are not statistically significant.) Problem Set 1, Question 2(c) uses the same logic for retail gasoline in the suburbs of Chicago: demand is more elastic in the long run, because in the short run drivers cannot adjust, while in the long run they can switch to hybrid cars, public transport and other fuels.

Careful: time does not always push elasticity up. Question 2(d) asks about air conditioning units in Miami Beach, and the published solution gives the opposite answer: *short-run* demand is more elastic. If the price of units spikes, buyers can delay buying for a few days or weeks and use fans in the meantime, whereas in the long run there is no good substitute for air conditioning in that climate. The general lesson is not "long run means elastic". It is: ask what substitutes, and what ways of postponing, exist at each horizon.

> **Key idea: determinants of $|E_D|$**
>
> Demand is more elastic when the good is narrowly defined, when substitutes are close and plentiful, when it is not a necessity, when it takes a large share of the budget, and, usually, when buyers have more time to adjust. These are tendencies for ranking goods, not formulas.

A few measured values from the course materials, to calibrate your sense of scale. Cigarettes: about $-0.5$ (Lecture 3, in the discussion of taxes). Medical care: about $-0.2$ from the RAND Health Insurance Experiment (Section 3.9). Pork: about $-0.3$ in the lecture's tax example (Section 3.9). Gasoline, intermediate term: about $-0.5$ (textbook). Such everyday goods are all inelastic. That is no accident: the goods economists measure most often are broad categories, and broad categories have few substitutes.

## 3.5 Elasticity and revenue

### The real problem

A transit authority faces a deficit and cannot cut service, so the only way out is to raise revenue. Will a fare increase help? A producer wonders whether to raise its price. A farmer wonders whether a bumper harvest, which lowers the price, is good news. All three need to know what happens to **total revenue**, defined as price times quantity sold: $R = P \cdot Q$. (From the buyers' side the same number is **total expenditure**.) The lecturer is careful to say what revenue is not: it is not profit, because it ignores the cost of making the goods.

The trouble is that a price change moves the two factors in opposite directions. A higher price raises the amount received per unit, but it reduces the number of units. Which effect wins depends on how strongly the quantity responds, which is the elasticity.

### Derivation

Write $R(P) = P \cdot Q(P)$, with the quantity demanded depending on the price. Use the product rule of differentiation (the derivative of a product is the first factor times the derivative of the second plus the second times the derivative of the first):

$$
\frac{dR}{dP} = Q + P\,\frac{dQ}{dP}.
$$

Now factor out $Q$ and recognise the elasticity: $P\,\dfrac{dQ}{dP} = Q\cdot\dfrac{dQ}{dP}\cdot\dfrac{P}{Q} = Q\,E_D$. Therefore

$$
\frac{dR}{dP} = Q\,(1 + E_D).
$$

This is the formula the lecturer writes with finite changes, $\Delta R/\Delta P = Q(1 + \varepsilon)$. The sign of $dR/dP$ is the sign of $1 + E_D$, because $Q > 0$. The cases:

| Elasticity | $1 + E_D$ | Price rises by 1 percent: revenue | Price falls by 1 percent: revenue |
|---|---|---|---|
| inelastic, $-1 < E_D \le 0$ | positive | rises | falls |
| unit elastic, $E_D = -1$ | zero | unchanged | unchanged |
| elastic, $E_D < -1$ | negative | falls | rises |

In words, which also appear in the textbook: if demand is inelastic, revenue moves in the *same direction* as the price; if it is elastic, revenue moves in the direction of the *quantity* (the opposite of the price); at unit elasticity, $dR/dP = 0$, so revenue is at a stationary point and a small price change leaves it unchanged to first order. Whether that stationary point is a maximum depends on the curve: on a straight demand line it is (Worked example 3.4); on the constant-elasticity curve with $k = 1$ revenue is the same at every price (Exercise 4). A consistency check with the definition: in percentage terms, $\%\Delta R \approx \%\Delta P + \%\Delta Q = (1 + E_D)\,\%\Delta P$ for a small change. The lecture states the rule as: with elasticity between $0$ and $-1$ raising the price raises revenue; with elasticity beyond $-1$ (that is, $|E_D| > 1$) raising the price lowers it.

> **Worked example 3.4: revenue along $Q = 24 - 2P$**
>
> Revenue is $R = P(24 - 2P) = 24P - 2P^2$, so $dR/dP = 24 - 4P$. The formula gives the same thing: at $P = 3$, $Q = 18$ and $E_D = -\tfrac13$, so $dR/dP = 18\,(1 - \tfrac13) = 12$, and $24 - 4(3) = 12$. At $P = 9$, $Q = 6$, $E_D = -3$, so $dR/dP = 6\,(1 - 3) = -12$, and $24 - 4(9) = -12$.
>
> Test with real steps. Raising the price from 3 to 4 changes the quantity from 18 to 16 and revenue from $3 \cdot 18 = 54$ to $4 \cdot 16 = 64$: revenue rises, as the inelastic range predicts. Raising it from 9 to 10 changes the quantity from 6 to 4 and revenue from 54 to 40: revenue falls, as the elastic range predicts.
>
> Revenue is largest where $dR/dP = 0$, that is $P = 6$, $Q = 12$, $R = 72$, which is exactly the unit-elastic point found in Worked example 3.2.

<!-- visual:f3-3 -->

The two panels of the figure share a quantity axis. The top panel is the demand line with its elastic part (prices above 6) and inelastic part (prices below 6) shaded; the bottom panel is the revenue curve, which in terms of quantity is $R = Q(24 - Q)/2$. Read the bottom panel from left to right, which means from high prices to low prices. Revenue climbs while demand is elastic (a falling price raises revenue), peaks exactly at the unit-elastic midpoint $Q = 12$, and falls while demand is inelastic (a falling price lowers revenue).

<!-- visual:i3-1 -->

Use the interactive to slide the price up and down any straight demand line. Watch the elasticity readout cross $-1$ at the same moment the advice flips from "raise the price" to "lower the price", and check that the revenue-maximising price is half the choke price whatever the slope.

### Applying the rule

The lecture gives two applications. A producer of Eclipse gum faces a large $|E_D|$, so raising the price lowers revenue; a producer of insulin faces a small $|E_D|$, so raising the price raises revenue. A listener then objects: why isn't the price of insulin infinite, and the price of gum zero? The lecturer's answer is that costs matter too, which is the subject of the course's producer theory, and that revenue is only half of profit. The elasticity rule is therefore a statement about *revenue*, a necessary ingredient of the pricing decision, not the whole decision.

The textbook gives a transit example. Estimated elasticity of demand for public transport is about $-0.3$ in the first few months after a price change and about $-1.5$ after several years. Why would the two differ? Because of the time determinant of Section 3.4: in the first months commuters have no alternative, but after a few years they move, change jobs or buy cars. A 5 percent fare increase then lowers ridership by roughly $0.3 \times 5 = 1.5$ percent at first and by roughly $1.5 \times 5 = 7.5$ percent later, so revenue rises at first and falls eventually. (Exercise 6 asks you to carry out a similar calculation yourself.)

### Limits of the rule

- The rule is *local*. $E_D$ changes along the curve, so a large price increase can start in the inelastic range and end in the elastic range; on a straight demand line the revenue-maximising price is where $E_D = -1$ exactly.
- The elasticity must be that of the demand facing the seller. A single seller in a competitive market faces a much more elastic demand than the market as a whole.
- The percentage approximation $\%\Delta R \approx (1 + E_D)\%\Delta P$ ignores a small cross term, $\%\Delta P \cdot \%\Delta Q$. For changes of a few percent it is negligible; for large changes compute $P_2 Q_2$ directly.

## 3.6 The price elasticity of supply

### The problem supply elasticity solves

Suppose demand for apartments rises. There is a shortage at the old rent and rents start to rise. How far do they rise? The textbook's answer: it depends on how responsive the quantity of apartments supplied is to rent. If landlords can quickly add units (attics and basements converted, vacancy rates reduced), then a small rent increase brings forth many apartments and the shortage closes quickly. If the supply of apartments is nearly fixed, rents must rise a great deal to choke off the extra demand.

### Definition

> **Definition: price elasticity of supply**
>
> $E_S = \dfrac{\%\Delta Q_S}{\%\Delta P}$, all other things unchanged, with point form $E_S = \dfrac{dQ_S}{dP}\cdot\dfrac{P}{Q}$.

It has the same structure as $E_D$. Because suppliers offer more at a higher price, $E_S$ is usually positive, and a larger number means that suppliers respond more strongly. The classification uses the same cut-offs: supply is elastic if $E_S > 1$, unit elastic if $E_S = 1$, and inelastic if $E_S < 1$. A vertical supply curve is perfectly inelastic ($E_S = 0$); the textbook's example is the supply of Beatles songs, which cannot change because the band no longer exists. A horizontal supply curve is perfectly elastic ($E_S = \infty$): suppliers will provide any amount at one price.

For a linear supply curve $Q_S = c + dP$ with $d > 0$, $dQ_S/dP = d$ and

$$
E_S = d\,\frac{P}{Q}.
$$

A special case worth proving: if the supply curve is a straight line through the origin, $Q_S = dP$ (that is $c = 0$), then $E_S = d\,\dfrac{P}{dP} = 1$ at every price. Any straight supply line through the origin is unit elastic everywhere. A supply line that hits the quantity axis at a positive value, $c > 0$, has $E_S < 1$ everywhere ($Q = c + dP > dP$), and a line that hits the price axis at a positive price, $c < 0$, has $E_S > 1$ everywhere ($Q = c + dP < dP$ while $Q>0$).

### Determinants

Time is the main determinant, and, as for demand, more time usually means a larger elasticity. Over a few months, apartment owners can respond only modestly to a higher rent, so supply is inelastic and there are calls for rent controls; over years, new buildings can be constructed, so supply is more elastic. Beyond the textbook's example the same reasoning suggests that supply is more elastic when firms have idle capacity or can expand output at roughly constant cost per unit, and less elastic when the inputs needed are scarce or the good is irreproducible (a limited number of beachfront sites). This is the author's gloss, offered as a heuristic rather than a result of the course.

> **Worked example 3.5: both elasticities in the apple juice market**
>
> In Chapter 2 the market for apple juice had demand $Q_D = 150 - 15P$ and supply $Q_S = -5 + 10P$, with equilibrium $P = 6.2$ and $Q = 57$. (Problem Set 1, Question 3 gives the underlying curves in terms of apple and tea prices; at the stated values of those other prices it reduces to these.) The elasticities at the equilibrium are
>
> $E_D = -15 \cdot \dfrac{6.2}{57} = -\dfrac{93}{57} = -1.632$ and $E_S = 10 \cdot \dfrac{6.2}{57} = \dfrac{62}{57} = 1.088$.
>
> Demand is elastic and supply is slightly elastic. Since $|E_D| > 1$, the revenue rule of Section 3.5 says that a higher price lowers total spending on apple juice. Check by evaluating $P \cdot Q$ at the equilibrium and at a price of 6.4 (where demand gives $Q = 150 - 96 = 54$): $6.2 \times 57 = 353.4$ and $6.4 \times 54 = 345.6$, so revenue falls.

The role of supply elasticity in sharing a shock was already visible in Worked example 3.3 (where $E_S = 1$ split the cost shock into shares $E_S/(E_S + |E_D|)$ and $|E_D|/(E_S + |E_D|)$), and it returns in Section 3.8 for taxes.

## 3.7 Two siblings: income and cross-price elasticities

The price of the good itself is only one of the determinants that shift or move demand. Chapter 2 listed others. Two of them have an elasticity of their own.

### Income elasticity of demand

> **Definition: income elasticity of demand**
>
> $E_Y = \dfrac{\%\Delta Q_D}{\%\Delta Y}$, where $Y$ is the buyers' income, measured at a given price of the good and with everything else unchanged. In point form, $E_Y = \dfrac{\partial Q_D}{\partial Y}\cdot\dfrac{Y}{Q}$, where $\partial$ ("partial") means we change $Y$ and hold every other variable fixed.

The textbook stresses that this measures a *shift of the demand curve at a given price*, whereas the price elasticity measures a movement along it. A positive $E_Y$ means income and demand move in the same direction: the good is **normal**, and an increase in income shifts the demand curve right. The textbook lists housing, seafood, rock concerts and medical services as examples. A negative $E_Y$ means the good is **inferior**: an increase in income lowers demand, and shifts the curve left. Examples include used clothing, beans, and urban public transit; the textbook's cited studies find long-run income elasticities of $-0.23$ for transit in France and $-0.25$ in Madrid.

### Cross-price elasticity of demand

> **Definition: cross-price elasticity of demand**
>
> $E_{AB} = \dfrac{\%\Delta Q_A}{\%\Delta P_B}$: the percentage change in the quantity demanded of good $A$, at a given price of $A$, per percent change in the price of a *different* good $B$.

If $E_{AB} > 0$, a higher price of $B$ raises the demand for $A$: the goods are **substitutes** (chips and peanuts, in the textbook's example). If $E_{AB} < 0$, a higher price of $B$ lowers the demand for $A$: the goods are **complements** (salsa and chips). If $E_{AB} = 0$, the goods are unrelated. The textbook's empirical illustration: a 10 percent increase in the price of local radio advertising raised the demand for local television advertising by 10 percent, so the cross-price elasticity of television ads with respect to radio ads was $1.0$; the two are clearly substitutes.

A reminder of the order of the subscripts: in $E_{AB}$ the first letter names the good whose *quantity* changes and the second names the good whose *price* changes. The elasticity of chips with respect to the price of salsa is not the same number as the elasticity of salsa with respect to the price of chips.

### A warning about vocabulary

For income and cross-price elasticities, what matters is mostly the *sign*: it tells us normal or inferior, substitute or complement. The words "elastic" and "inelastic" (comparing $|E|$ with 1) are reserved for the own-price elasticity of demand and of supply, because the comparison with 1 is meaningful only there: it is what tells us what happens to revenue.

> **Worked example 3.6: signs from a demand function**
>
> Problem Set 1, Question 3 gives the demand for apple juice as $Q_D = 100 - 15P_J + 10P_T$, where $P_J$ is the price of juice and $P_T$ the price of tea. At $P_J = 6.2$ and $P_T = 5$ the quantity is $Q = 100 - 93 + 50 = 57$. The cross-price elasticity of juice with respect to the price of tea is
>
> $E_{JT} = 10 \cdot \dfrac{5}{57} = \dfrac{50}{57} = 0.877$.
>
> It is positive, so tea is a substitute for apple juice. Interpretation: a 10 percent rise in the price of tea shifts demand for juice by about 8.8 percent at the unchanged juice price. Check directly: at $P_T = 5.5$ the demand at $P_J = 6.2$ is $100 - 93 + 55 = 62$, an increase of $5$ units, and $5/57 = 8.77$ percent, which is $0.877 \times 10$ percent.
>
> The own-price elasticity from the same function is $-15 \cdot 6.2/57 = -1.632$. The quantity responds to the juice price (a movement along the curve) and to the tea price (a shift of the curve), and the two elasticities measure these separately.

## 3.8 Elasticity and who bears a tax

### The problem

A government taxes a good. The law names someone who must hand over the money: the producer, say. Does that producer actually lose the whole amount? Chapter 2 showed that the answer is no, and that the price adjusts so that the burden is shared between buyers and sellers. It also gave the algebra for straight-line curves: buyers bear the fraction $d/(b + d)$ of a per-unit tax and sellers the fraction $b/(b + d)$. Here is the same result in the language of this chapter, which turns the slopes $b$ and $d$ into elasticities and so makes it applicable without knowing the curves.

### Derivation

Let the market start at equilibrium price $P$ and quantity $Q$. A per-unit tax $t$ is introduced. After the tax there are two prices: the price buyers pay, $P_B = P + \Delta P_B$, and the price sellers receive, $P_S = P + \Delta P_S$, and they differ by the tax:

$$
\Delta P_B - \Delta P_S = t.
$$

Both sides must trade the same quantity, so the quantity change $\Delta Q$ is the same on the demand curve and on the supply curve. Use the definitions of the elasticities for small changes: $\Delta Q = E_D\,Q\,\Delta P_B / P$ along demand (buyers face the price $P_B$) and $\Delta Q = E_S\,Q\,\Delta P_S / P$ along supply (sellers face the price $P_S$). Setting the two equal and cancelling the common factor $Q/P$ gives

$$
E_D\,\Delta P_B = E_S\,\Delta P_S .
$$

Substitute $\Delta P_S = \Delta P_B - t$:

$$
E_D\,\Delta P_B = E_S\,\Delta P_B - E_S\,t
\quad\Longrightarrow\quad
(E_S - E_D)\,\Delta P_B = E_S\,t .
$$

Because $E_D$ is negative, $E_S - E_D = E_S + |E_D|$. Hence

$$
\Delta P_B = \frac{E_S}{E_S + |E_D|}\,t, \qquad
\Delta P_S = \Delta P_B - t = -\frac{|E_D|}{E_S + |E_D|}\,t .
$$

> **Key idea: the incidence formula**
>
> Buyers bear the fraction $\dfrac{E_S}{E_S + |E_D|}$ of a small per-unit tax, and sellers bear the fraction $\dfrac{|E_D|}{E_S + |E_D|}$. The *less* responsive side bears *more*. The two fractions add to 1.

Two checks. First, the shares sum to one by construction. Second, the formula agrees with Chapter 2. For linear curves, $E_S = dP/Q$ and $|E_D| = bP/Q$ at the starting point, so $E_S/(E_S + |E_D|) = d/(d + b)$, which is the buyers' share found in Section 2.10. The form with elasticities is more general only in the sense that it needs just two numbers at one point; for large taxes on curved demand curves it is an approximation.

The extremes: if demand is perfectly inelastic ($E_D = 0$) buyers bear everything, because they will pay whatever it takes; if supply is perfectly elastic ($E_S = \infty$) buyers also bear everything, because sellers will leave the market at any lower price. If supply is perfectly inelastic or demand perfectly elastic, sellers bear everything. The textbook's four panels (Figure 15.8) show the same four cases: buyers bear most of the burden when supply is relatively elastic or demand relatively inelastic, and sellers bear most when supply is relatively inelastic or demand relatively elastic. The textbook also gives a real-world application: many studies argue that, even though businesses nominally pay half of payroll taxes, the burden of payroll taxes actually falls on households, because the supply of labour is relatively inelastic.

> **Worked example 3.7: the pork tax of Lecture 3**
>
> Initially the pork market is in equilibrium at \$3.30 per kilogram, with 220 million kilograms sold. The government charges producers a tax of \$1.05 per kilogram. After the tax the equilibrium is at a buyers' price of \$4.00 and 206 million kilograms.
>
> The sellers receive $4.00 - 1.05 = 2.95$ per kilogram. Buyers' price rose by $4.00 - 3.30 = 0.70$ and sellers' price fell by $3.30 - 2.95 = 0.35$; the two add to $1.05$, the tax. Buyers bear $0.70/1.05 = 2/3$ of the tax and sellers $1/3$.
>
> Now compute the elasticities from the same data. Along demand, from the point (\$3.30, 220) to (\$4.00, 206): $E_D = \dfrac{-14/220}{0.70/3.30} = \dfrac{-0.0636}{0.2121} = -0.30$. Along supply, from (\$3.30, 220) to (\$2.95, 206): $E_S = \dfrac{-14/220}{-0.35/3.30} = \dfrac{-0.0636}{-0.1061} = 0.60$.
>
> Test the incidence formula: $E_S/(E_S + |E_D|) = 0.60/0.90 = 2/3$. It matches the observed buyers' share. The match is exact, although the tax is large, because the two curves are straight lines through the observed points (Section 3.9 writes them out) and the elasticities are evaluated at the starting point.
>
> The government collects the tax on the quantity actually sold: $1.05 \times 206 = 216.30$ million dollars.

<!-- visual:f3-4 -->

The figure draws this tax: the supply curve moves up by the tax, the wedge between the buyers' price and the sellers' price is the vertical segment at the new quantity, and the rectangle beneath the segment is the government's revenue. Notice that buyers' price rises further than sellers' price falls, because demand here is less elastic than supply.

The lecture uses this figure for a second lesson: *the revenue a tax raises depends on elasticity*. A naive forecast multiplies the tax by the original quantity: $1.05 \times 220 = 231$ million dollars. That is correct only if the quantity does not respond at all. Since the quantity falls to 206, the actual revenue is \$216.3 million, about \$14.7 million less. The more elastic the demand, the more the quantity falls and the less revenue the government gets. The lecturer's examples: cigarettes have an elasticity of about $-0.5$, so raising the cigarette tax raises money; yachts are very elastically demanded, so a tax on yachts raises less than people expect, though it may still be worth taxing them. Because these elasticities are hard to know, forecasts of what a tax will raise are, in the lecturer's words, guesses.

### Statutory incidence and economic incidence

The quantity $t$ is what the law says each unit costs the party it names. The incidence formula does not use that name at all. If the tax were imposed on buyers instead of producers, the same two prices $P_B$ and $P_S$ and the same difference $t$ would result, as shown in Section 2.10. The legal obligation (the *statutory* incidence) and the real burden (the *economic* incidence) are different concepts; elasticities decide the latter.

Recitation 2 mentions two kinds of tax: a *sales tax* is *ad valorem* (a fraction of the price) and a *gas tax* is a *specific* tax (a fixed amount per unit sold). We have worked with the specific kind. An ad valorem tax also drives a wedge between the buyers' price and the sellers' price (now proportional to the price), and the same logic of who bears it applies.

> **Worked example 3.8: apple juice again**
>
> Using Worked example 3.5, $E_D = -93/57$ and $E_S = 62/57$ at the equilibrium. The buyers' share is $\dfrac{62/57}{62/57 + 93/57} = \dfrac{62}{155} = 0.40$. With a per-unit tax of 1, buyers pay 0.40 more, namely $6.2 + 0.4 = 6.6$, and sellers receive $6.2 - 0.6 = 5.6$, exactly as in Worked example 2.10 where the price paid by buyers is 6.6 and the price received is 5.6. Because the curves are straight, the formula is not merely approximate here.

Use the interactive to see how the burden shifts as the two elasticities change.

<!-- visual:i3-2 -->

Try making demand almost perfectly inelastic and watch the buyers' share approach 100 percent; then make supply very inelastic and watch the share fall. Notice also that the quantity lost to the tax is largest when *both* elasticities are large.

## 3.9 How do we measure an elasticity?

### Theory can rank, data must measure

The lecturer separates theoretical from empirical economics. Theory can say that there are more substitutes for gum than for insulin, so gum demand is more elastic. It cannot say that the elasticity of gum demand is $-3$ rather than $-30$. For the number, we must bring data to bear. The lecturer calls the central difficulty the "fundamental conundrum" of empirical economics: distinguishing **causation** from **correlation**.

Three stories in the lecture illustrate it. During a cholera outbreak a government sent more doctors where more people were sick, and the peasants, seeing more deaths where there were more doctors, concluded that doctors cause cholera. In 1988 a Harvard dean found that freshmen who had taken SAT preparation courses scored 63 points lower on the SAT than those who had not, and concluded that the courses were useless; but those who most needed help were the ones who took the courses, so they started from a lower score. And studies of breastfeeding in developing countries found that the longer a child was breastfed, the sicker the child, but sicker children are the ones breastfed longer. In each case two things move together because a third factor drives both.

### The pork problem

Suppose your job is to estimate the elasticity of demand for pork. You observe the price and quantity of pork in two periods. In the second period the price is higher *and so is the quantity*. Divide the percentage change in quantity by the percentage change in price, and you get a positive "elasticity". Something is wrong: demand slopes down.

The explanation is in Figure 3-4 of the lecture. The price of pork can rise for very different reasons. If the price of beef rises, buyers switch to pork, demand shifts right, and both price and quantity rise: the equilibrium moves from $e_1$ to $e_2'$. It is not the price that caused the quantity to rise, it is the demand shift that caused both. If instead a pork-specific drought shifts supply to the left, the equilibrium moves from $e_1$ to $e_2$: the price rises and the quantity falls, and *now we have moved along the demand curve*.

> **Key idea: identification**
>
> To measure the elasticity of demand you need a shift of *supply* that does not itself affect demand, because it moves the market along the demand curve. A shift of *demand* moves the market along the supply curve, and the same ratio $\Delta Q/\Delta P$ then measures the elasticity of *supply*.

(Beyond the course: statisticians call a variable that shifts one curve without touching the other an *instrument*; the lecture does not use that word.)

<!-- visual:f3-5 -->

The figure has two panels with the same starting equilibrium. In the left panel demand shifts and the market slides along the supply curve; in the right panel supply shifts and the market slides along the demand curve. Notice that in both panels price rises, but quantity rises in the left panel and falls in the right.

Let us make that concrete with the numbers of the lecture. The pork market of Section 3.8 has the straight-line demand curve $Q_D = 286 - 20P$ and supply curve $Q_S = 88 + 40P$ (quantities in millions of kilograms, prices in dollars per kilogram). These are the straight lines through the observed points (the demand line through both equilibria, the supply line through the original equilibrium and the sellers' price after the tax); they are an illustration built from the lecture's data, not a statement in the lecture. Setting $Q_D = Q_S$ gives $198 = 60P$, so $P = 3.30$ and $Q = 220$, the starting point.

> **Worked example 3.9: two shifts, two different answers**
>
> *Demand shift (the price of beef rises).* Suppose demand moves to $Q_D = 326 - 20P$. Then $326 - 20P = 88 + 40P$ gives $238 = 60P$, so $P = 3.9667$ and $Q = 88 + 40(3.9667) = 246.67$. The price rose by $0.6667$ (20.2 percent) and the quantity rose by $26.67$ (12.1 percent). The naive ratio is $+0.60$. This is *not* a demand elasticity. It is exactly the supply elasticity $E_S = 40 \cdot 3.30/220 = 0.60$, because we moved along the supply curve.
>
> *Supply shift (the tax).* Under the \$1.05 tax, the supply curve shifts to $Q_S = 88 + 40(P - 1.05) = 46 + 40P$. Then $286 - 20P = 46 + 40P$ gives $P = 4.00$ and $Q = 206$. The price rose by $0.70$ (21.2 percent) and the quantity fell by $14$ (6.4 percent): the ratio is $-6.4/21.2 = -0.30$. We moved along the demand curve, and the answer matches the slope: $E_D = -20 \cdot 3.30/220 = -0.30$.
>
> The lecturer's conclusion is that $-0.3$ is a "convincing estimate" because the supply shift came from government policy, independent of consumers. The quantity fell by about 6.4 percent for a 21 percent rise in price. Demand is relatively inelastic, which is why a pork producer could raise revenue by raising the price (Section 3.5).

Notice also what this example shows about *local* elasticities. A straight-line demand curve cannot have constant elasticity, so $-0.3$ describes demand around \$3.30. At \$4.00 on the same line the elasticity is $-20 \cdot 4/206 = -0.39$.

### The second problem: people choose the price they face

A different obstacle arises when buyers can *select* the price they pay. The lecturer's example is the demand for medical care. Health insurance usually charges a *copayment* (the fixed amount you pay at the visit, with the insurer paying the rest), and plans differ: some have no copayment, some have a high deductible, which means you pay all medical costs up to some limit. Many studies compared people across plans and found that those with high copayments used much less care, suggesting a very elastic demand.

What is wrong with that conclusion? People *chose* their plans. A young, healthy person rationally picks the plan with the high deductible because it is cheaper and she rarely visits the doctor anyway. So the high-copayment plans contain healthier people, and they would use less care even if the copayment were zero. The correlation between price and quantity mixes the effect of the price with the effect of who selects the price. This is again causation against correlation, now with the price as the *outcome of a choice*.

The remedy that medicine uses is the *randomized trial*: flip a coin to decide who gets the drug. If the groups are large enough, the law of large numbers makes them very nearly alike in everything else (health, age, habits), so any systematic difference in outcome is caused by the treatment. The RAND Health Insurance Experiment of the 1970s did this for insurance: volunteers were randomly assigned to policies with different prices, from free care to nearly full price, so that nobody chose their own price. The result was an elasticity of demand for medical care of about $-0.2$. Medical care is inelastic, but it is not completely unresponsive: the same study found that moving someone from paying nothing to paying almost everything cuts their use of care by about 45 percent. This is consistent with an elasticity of only $-0.2$, because the price change is enormous in percentage terms (a rise from zero is not even a finite percentage), so the small-change formula cannot be applied to it directly. A local elasticity applies to small changes (Exercise 17 shows how much the answer can depend on the size of the change).

The estimate has real consequences. The lecturer notes that estimates of the effect of the recent health reform, which extended insurance to about 32 million people, relied on this elasticity: we know how much we are lowering their price, and the elasticity tells us how much more care they will use. And the same randomised experiment can answer a second question: were the people who used less care *sicker*? The lecturer reports that they were not, which suggests that making people pay something is "not a crazy thing" to consider. How much they should pay depends on a trade-off between efficiency and equity: nobody would charge \$1,000 to a person with no income.

The lecturer closes with a recommendation to read the book *Freakonomics* (and a mention of the film) for more empirical economics; this book does not need the book itself, but it does need the lesson of the chapter's last section: elasticities are measured, never assumed.

### From elasticities back to curves

Sometimes the data come as an elasticity estimate and a single observed point, and we need the curves. This is the reverse of everything above. Problem 4 of Problem Set 1, with its solution video, shows how for a market with *linear* curves. At the observed point $(P, Q)$, the elasticities give the slopes: demand slope $-b = E_D\,Q/P$ and supply slope $d = E_S\,Q/P$. The intercepts follow from the fact that each line passes through $(P, Q)$: $a = Q + bP$ and $c = Q - dP$. The solution video integrates the derivative to get the same line. It also notes that "linear" is an assumption for the whole curve, though the elasticity is a statement about one point.

For steel, at \$20 per ton and 100 million tons with elasticities $-0.25$ and $0.5$, this recipe gives the demand $Q = 125 - 1.25P$ and supply $Q = 50 + 2.5P$ (Worked example 2.5 has the steps). A year later, with a price of \$15, a quantity of 150 and elasticities $-0.125$ and $0.25$, the slopes are unchanged, $-1.25$ and $2.5$, and only the intercepts have moved, to $168.75$ and $112.5$. A change in the elasticities at a new point can therefore be consistent with *no change in slope* and only a shift in each curve; what shifted the curves is a separate question. The video suggests, for demand, higher income, a higher price of a substitute, or new uses for steel; for supply, more firms or cheaper inputs.

## 3.10 Exercises

1. **(Computation)** The demand for a good is $Q = 60 - 4P$. Compute the price elasticity of demand at $P = 5$, $P = 7.5$ and $P = 10$ using the point formula, classify each as elastic, inelastic or unit elastic, and find the price at which $Q = 0$. What is the elasticity at $P = 14$?
2. **(Computation)** A bus company carries 8,000 riders a day at a fare of \$2.50 and 11,000 riders a day at a fare of \$2.00. (a) Compute the midpoint elasticity. (b) Compute the elasticity using the starting point as the base, once going from the \$2.50 fare to the \$2.00 fare and once going back. (c) Compare daily revenue at the two fares and say whether the result fits the midpoint elasticity.
3. **(Concept)** True or false? Give a reason or a counterexample. (a) A straight-line demand curve has the same price elasticity at every point. (b) If $|E_D| < 1$, a price cut raises total revenue. (c) If two straight demand lines pass through the same point, the steeper has the smaller $|E_D|$ at that point. (d) A good with a negative income elasticity must have an upward-sloping demand curve.
4. **(Proof)** For the constant-elasticity demand $Q = AP^{-k}$ (with $A, k > 0$), show that total revenue is $R = AP^{1-k}$ and that $dR/dP = (1 - k)\,AP^{-k}$. Deduce what happens to revenue as the price rises when $k < 1$, $k = 1$ and $k > 1$. Check with $A = 100$ for $k = 2$ (price from 2 to 4) and $k = 0.5$ (price from 4 to 16).
5. **(Proof)** Show that for any straight-line demand $Q = a - bP$ the revenue-maximising price is $P = a/(2b)$ and that the elasticity there is exactly $-1$. Apply it to $Q = 90 - 3P$, and verify numerically that revenue at the prices 14 and 16 is lower than at the maximising price.
6. **(Application)** A transit system carries 50,000 riders a day at a fare of \$1.50. Its short-run price elasticity of demand is $-0.2$ and its long-run elasticity is $-1.4$. The fare is raised by 10 percent. Using the percentage definition, find ridership and daily revenue in the short run and in the long run, and explain why the two answers differ.
7. **(Concept, adapted from Problem Set 1)** For each pair, say which good you expect to have the more own-price elastic demand and why. (a) Computers in general, or Apple MacBook Pro laptops. (b) Stereo headphones, or hearing aids. For each good, say whether demand is more elastic in the short run or the long run: (c) retail gasoline in the suburbs of Chicago; (d) air conditioning units in Miami Beach.
8. **(Computation and proof)** (a) For the supply curve $Q_S = -5 + 10P$, find $E_S$ at $P = 3$, $P = 6.2$ and $P = 10$. What happens as $P$ becomes very large? (b) Prove that a straight supply line through the origin has $E_S = 1$ at every price. (c) For $Q_S = 20 + 5P$, compute $E_S$ at $P = 4$.
9. **(Computation)** (a) When the price of tea rises by 8 percent, the demand for coffee at its unchanged price rises by 2 percent. Find the cross-price elasticity and say whether the goods are substitutes or complements. (b) When incomes fall by 5 percent, the demand for instant noodles rises by 3 percent. Find the income elasticity and classify the good. (c) Incomes rise by 5 percent and the price of tea falls by 4 percent. Coffee has an income elasticity of $0.5$ and the cross-price elasticity of part (a). Estimate the percentage change in the demand for coffee, assuming the two effects add.
10. **(Computation)** The demand for a good is $Q = 40 + 0.5Y - 3P$, where $Y$ is income. At $Y = 100$ and $P = 10$ find $Q$, the price elasticity of demand and the income elasticity of demand. Verify the income elasticity by raising $Y$ by 10 percent. Does it change if $P = 5$?
11. **(Computation)** A per-unit tax of \$2 is imposed. Using the incidence formula, find how much the price paid by buyers rises and how much the price received by sellers falls when (a) $E_D = -0.5$ and $E_S = 1.5$; (b) $E_D = -3$ and $E_S = 1$; (c) $E_D = -1$ and $E_S = 1$.
12. **(Proof)** For linear curves $Q_D = a - bP_B$ and $Q_S = c + dP_S$ with a per-unit tax $t$ and $P_B = P_S + t$, show that buyers bear the fraction $d/(b + d)$ of the tax. Then show that this equals $E_S/(E_S + |E_D|)$ at the original equilibrium. Finally explain what happens to the shares when $d \to \infty$ and when $b \to \infty$.
13. **(Computation)** Demand is $Q = 120 - 6P$ and supply is $Q = 4P$. (a) Find the equilibrium and the two elasticities there. (b) A tax of \$5 per unit is imposed. Find the buyers' price, the sellers' price, the quantity and the tax revenue. (c) Compare the revenue with the naive forecast $5 \times$ (original quantity), and check the buyers' share against the incidence formula.
14. **(Application)** A market sells 500 units at \$8. A tax of \$2 per unit is imposed on sellers, after which the buyers' price is \$9 and the quantity is 450. (a) Estimate the elasticity of demand. (b) Find the price sellers receive and estimate the elasticity of supply. (c) Check the incidence formula against the observed shares. (d) Suppose that in the same year a rise in consumers' incomes shifted demand to the right. Would your estimate of $|E_D|$ be too large or too small, and why?
15. **(Concept and computation)** In the pork model of the text, $Q_D = 286 - 20P$ and $Q_S = 88 + 40P$. Demand shifts to $Q_D = 326 - 20P$ (the price of beef rises). Find the new equilibrium and compute the ratio of the percentage change in quantity to the percentage change in price (using the starting point as base). What elasticity does it equal? Repeat for a leftward demand shift to $Q_D = 266 - 20P$. Explain what the results show about estimating $E_D$ from such data.
16. **(Computation, adapted from Problem Set 1)** A market has price \$12 and quantity 80 this year, with estimated elasticities $-0.6$ (demand) and $0.9$ (supply). Next year the price is \$10 and the quantity 100, with elasticities $-0.4$ and $0.6$. Assuming linear curves, find all four curves, describe how the two curves moved, and say what can and cannot be concluded about the price and quantity changes.
17. **(Application)** A clinic has 1,000 visits a month when the copayment is \$10. The elasticity of demand for visits near that price is $-0.2$. The copayment is raised to \$20 (a 100 percent increase). Predict the visits using (a) the starting-point percentage definition, (b) a constant-elasticity demand curve, (c) the midpoint definition with $E_D = -0.2$. Why do the three answers differ, and what does this say about using a single elasticity for large price changes?

### Solutions

> **Solution 3.1**
>
> The slope is $-4$, so $E_D = -4P/Q$. At $P = 5$: $Q = 60 - 20 = 40$ and $E_D = -4 \cdot 5/40 = -0.5$, inelastic. At $P = 7.5$: $Q = 30$ and $E_D = -4 \cdot 7.5/30 = -1$, unit elastic. At $P = 10$: $Q = 20$ and $E_D = -4 \cdot 10/20 = -2$, elastic.
>
> The choke price solves $60 - 4P = 0$, so $P = 15$. The unit-elastic point $P = 7.5$ is half of that, as it must be. At $P = 14$: $Q = 60 - 56 = 4$ and $E_D = -4 \cdot 14/4 = -14$: close to the choke price the demand is highly elastic.

> **Solution 3.2**
>
> (a) $\Delta Q = 3000$, $\bar{Q} = 9500$, so $\%\Delta Q = 3000/9500 = 0.3158$. $\Delta P = -0.50$, $\bar{P} = 2.25$, so $\%\Delta P = -0.50/2.25 = -0.2222$. Then $E_D = 0.3158/(-0.2222) = -27/19 = -1.421$.
>
> (b) From \$2.50 to \$2.00: $\dfrac{3000/8000}{-0.5/2.5} = \dfrac{0.375}{-0.2} = -1.875$. Going back from \$2.00 to \$2.50: $\dfrac{-3000/11000}{0.5/2.0} = \dfrac{-0.2727}{0.25} = -1.091$. The starting-point answer depends on the direction. The midpoint value $-1.421$ lies between them.
>
> (c) Revenue at \$2.50 is $2.50 \times 8000 = 20{,}000$; at \$2.00 it is $2.00 \times 11{,}000 = 22{,}000$. The fare cut raises revenue, which fits $|E_D| > 1$.

> **Solution 3.3**
>
> (a) False. The slope is constant but $E_D = -bP/Q$ changes with $P/Q$ (Worked example 3.2). (b) False. If $|E_D| < 1$ then $1 + E_D > 0$ and $dR/dP > 0$, so a price *cut* lowers revenue. (c) True. At the common point $(P, Q)$, $E_D = -bP/Q$ with the same $P$ and $Q$, so the line with the smaller $b$ has the smaller $|E_D|$. Price is on the vertical axis, so the line that looks *steeper* on the page is the one that is nearly vertical: quantity changes little per dollar, so $b$ is smaller, and so is $|E_D|$. (d) False. $E_Y$ describes how demand shifts with income, while the slope of the demand curve concerns the own price; an inferior good such as used clothing can have both $E_Y < 0$ and a downward-sloping demand curve.

> **Solution 3.4**
>
> $R = P \cdot Q = P \cdot AP^{-k} = AP^{1-k}$. The power rule gives $dR/dP = (1 - k)AP^{-k}$. Since $AP^{-k} > 0$, the sign is the sign of $1 - k$. If $k < 1$, revenue rises with the price; if $k = 1$, revenue is the constant $A$; if $k > 1$, revenue falls. This agrees with $dR/dP = Q(1 + E_D) = AP^{-k}(1 - k)$.
>
> Check, $A = 100$, $k = 2$: $R = 100/P$, so at $P = 2$ it is 50 and at $P = 4$ it is 25: revenue falls. Check, $k = 0.5$: $R = 100\sqrt{P}$, so at $P = 4$ it is 200 and at $P = 16$ it is 400: revenue rises.

> **Solution 3.5**
>
> $R = P(a - bP) = aP - bP^2$ and $dR/dP = a - 2bP$, which is zero at $P = a/(2b)$. The second derivative is $-2b < 0$, so this is a maximum. There $Q = a - a/2 = a/2$ and $E_D = -bP/Q = -b \cdot \dfrac{a}{2b}\cdot\dfrac{2}{a} = -1$.
>
> For $Q = 90 - 3P$: $P = 90/6 = 15$, $Q = 45$, $R = 675$. At $P = 14$: $Q = 48$ and $R = 672$. At $P = 16$: $Q = 42$ and $R = 672$. Both are below 675.

> **Solution 3.6**
>
> The new fare is $1.50 \times 1.10 = 1.65$. Old revenue is $1.50 \times 50{,}000 = 75{,}000$ per day.
>
> Short run: $\%\Delta Q = -0.2 \times 10\% = -2\%$, so ridership is $49{,}000$ and revenue is $1.65 \times 49{,}000 = 80{,}850$, a rise of 7.8 percent.
>
> Long run: $\%\Delta Q = -1.4 \times 10\% = -14\%$, so ridership is $43{,}000$ and revenue is $1.65 \times 43{,}000 = 70{,}950$, a fall of 5.4 percent.
>
> In the short run commuters have no alternative (demand inelastic), so the fare increase raises revenue. In the long run they can move or buy cars (demand elastic), so revenue falls.

> **Solution 3.7**
>
> (a) The MacBook: a specific brand has many more close substitutes (other laptops) than the broad category. (b) Headphones: hearing aids are closer to a necessity with few substitutes, so their demand is less elastic. (c) Long run: in the short run a driver cannot change the car or route, but over years can use another fuel, a hybrid or public transport. (d) Short run: if the price spikes, buyers can delay the purchase and use fans for a few weeks; in the long run there is no good substitute for air conditioning in that climate. So the long run is not always the more elastic horizon.

> **Solution 3.8**
>
> (a) $E_S = 10P/Q$. At $P = 3$: $Q = 25$, $E_S = 30/25 = 1.2$. At $P = 6.2$: $Q = 57$, $E_S = 62/57 = 1.088$. At $P = 10$: $Q = 95$, $E_S = 100/95 = 1.053$. As $P$ grows, $Q = 10P - 5$ approaches $10P$ and $E_S \to 1$ from above.
>
> (b) With $Q = dP$, $dQ/dP = d$ and $E_S = d \cdot P/(dP) = 1$ for every $P > 0$.
>
> (c) $Q = 20 + 20 = 40$ at $P = 4$ and $E_S = 5 \cdot 4/40 = 0.5$ (inelastic, since the line meets the quantity axis at a positive value).

> **Solution 3.9**
>
> (a) $E_{AB} = 2\%/8\% = 0.25 > 0$: substitutes. (b) $E_Y = 3\%/(-5\%) = -0.6 < 0$: inferior. (c) The income effect is $0.5 \times 5\% = 2.5\%$ and the tea effect is $0.25 \times (-4\%) = -1\%$. The total is $2.5 - 1 = 1.5$ percent, a rise in demand of about 1.5 percent. This is an approximation which treats the effects as additive.

> **Solution 3.10**
>
> At $Y = 100$, $P = 10$: $Q = 40 + 50 - 30 = 60$. The price elasticity is $-3 \cdot 10/60 = -0.5$ (inelastic). The income elasticity is $0.5 \cdot 100/60 = 5/6 = 0.833$, positive, so the good is normal.
>
> Check: at $Y = 110$ and $P = 10$, $Q = 40 + 55 - 30 = 65$, a rise of $5/60 = 8.33$ percent for a 10 percent rise in income, giving $0.833$.
>
> At $P = 5$: $Q = 40 + 50 - 15 = 75$ and $E_Y = 50/75 = 0.667$. The income elasticity depends on where we are on the curve.

> **Solution 3.11**
>
> Buyers' rise $= \dfrac{E_S}{E_S + |E_D|}t$ and sellers' fall $= \dfrac{|E_D|}{E_S + |E_D|}t$, with $t = 2$.
>
> (a) $\dfrac{1.5}{2.0} \cdot 2 = 1.50$ and $\dfrac{0.5}{2.0} \cdot 2 = 0.50$. (b) $\dfrac{1}{4} \cdot 2 = 0.50$ and $\dfrac{3}{4} \cdot 2 = 1.50$. (c) $\dfrac{1}{2}\cdot 2 = 1$ and $1$. In each case the two add to 2. The side with the smaller elasticity in absolute value bears more.

> **Solution 3.12**
>
> Equilibrium requires $a - bP_B = c + dP_S$ with $P_B = P_S + t$. Substituting $P_S = P_B - t$: $a - bP_B = c + dP_B - dt$, so $(b + d)P_B = a - c + dt$ and $P_B = \dfrac{a - c}{b + d} + \dfrac{d}{b + d}\,t$. Since $(a - c)/(b + d) = P^\ast$ is the no-tax price, buyers' price rises by $\dfrac{d}{b + d}t$, so their share is $d/(b + d)$.
>
> At the original equilibrium $E_S = dP^\ast/Q^\ast$ and $|E_D| = bP^\ast/Q^\ast$, so $\dfrac{E_S}{E_S + |E_D|} = \dfrac{d}{d + b}$, the same.
>
> As $d \to \infty$ (supply nearly horizontal), the share tends to 1 and buyers bear the whole tax. As $b \to \infty$ (demand nearly horizontal), the share tends to 0 and sellers bear it.

> **Solution 3.13**
>
> (a) $120 - 6P = 4P$ gives $P = 12$, $Q = 48$. $E_D = -6 \cdot 12/48 = -1.5$ and $E_S = 4 \cdot 12/48 = 1$.
>
> (b) With the tax, $P_S = P_B - 5$ and $120 - 6P_B = 4(P_B - 5)$, so $140 = 10P_B$ and $P_B = 14$, $P_S = 9$, $Q = 120 - 84 = 36$. Check on supply: $4 \cdot 9 = 36$. Revenue $= 5 \times 36 = 180$.
>
> (c) The naive forecast is $5 \times 48 = 240$, so the actual revenue is \$60 lower. The buyers' share is $\dfrac{1}{1 + 1.5} = 0.4$, so buyers' price should rise by $0.4 \times 5 = 2$, from 12 to 14, which matches.

> **Solution 3.14**
>
> (a) The tax shifts supply, so we move along demand: $E_D = \dfrac{-50/500}{1/8} = \dfrac{-0.10}{0.125} = -0.8$.
>
> (b) Sellers receive $9 - 2 = 7$, a fall of 1 from 8. $E_S = \dfrac{-50/500}{-1/8} = 0.8$.
>
> (c) The formula predicts buyers' share $0.8/(0.8 + 0.8) = 0.5$, so buyers should bear \$1 of the \$2; they do ($8 \to 9$).
>
> (d) A rightward demand shift would raise the quantity at every price, so the observed quantity fall (50) is smaller than the fall along the original demand curve. The observed ratio would understate $|E_D|$: the estimate would be too small in absolute value (demand would look less elastic than it is).

> **Solution 3.15**
>
> $326 - 20P = 88 + 40P$ gives $P = 238/60 = 3.9667$ and $Q = 88 + 40 \cdot 3.9667 = 246.67$. Changes: $\Delta P = 0.6667$, so $0.6667/3.30 = 20.20$ percent; $\Delta Q = 26.67$, so $26.67/220 = 12.12$ percent. The ratio is $12.12/20.20 = 0.600$, which equals $E_S = 40 \cdot 3.30/220 = 0.6$.
>
> For $Q_D = 266 - 20P$: $P = 178/60 = 2.9667$ and $Q = 206.67$. $\Delta P = -0.3333$ ($-10.10$ percent), $\Delta Q = -13.33$ ($-6.06$ percent), ratio $0.600$ again.
>
> A demand shift moves the market along the supply curve, so the ratio of the changes measures $E_S$, not $E_D$. To measure $E_D$ we need a supply shift.

> **Solution 3.16**
>
> This year: $b = 0.6 \cdot 80/12 = 4$, so $a = 80 + 4 \cdot 12 = 128$ and $Q_D = 128 - 4P$. $d = 0.9 \cdot 80/12 = 6$ and $c = 80 - 6 \cdot 12 = 8$, so $Q_S = 8 + 6P$. Check: $128 - 4 \cdot 12 = 80 = 8 + 72$.
>
> Next year: $b = 0.4 \cdot 100/10 = 4$, $a = 100 + 40 = 140$; $d = 0.6 \cdot 100/10 = 6$, $c = 100 - 60 = 40$. So $Q_D = 140 - 4P$ and $Q_S = 40 + 6P$. Check: $140 - 40 = 100 = 40 + 60$.
>
> The slopes are unchanged and only the intercepts moved: demand shifted right by 12 units, and supply shifted right by 32 units. Supply moved more, so the price fell. The quantity must rise, because both curves moved right; but the price change depends on the relative size of the shifts (here supply won). Neither the direction of the price change nor the cause of the shifts can be read from the elasticities alone.

> **Solution 3.17**
>
> (a) A 100 percent price rise gives $-0.2 \times 100\% = -20\%$, so 800 visits.
>
> (b) With $Q = AP^{-0.2}$, the ratio is $(20/10)^{-0.2} = 2^{-0.2} = 0.8706$, so 870.6 visits.
>
> (c) With the midpoint definition, $\dfrac{\Delta Q}{\bar{Q}} = -0.2 \times \dfrac{10}{15} = -0.1333$. Write $\Delta Q = Q_2 - 1000$ and $\bar{Q} = (Q_2 + 1000)/2$: $Q_2 - 1000 = -0.06667\,(Q_2 + 1000)$, so $1.06667\,Q_2 = 933.33$ and $Q_2 = 875$ visits.
>
> The numbers 800, 870.6 and 875 differ because the three formulas apply the same *local* elasticity over a wide range, and they extend it differently: the first assumes a straight line from the starting point, the second a curve whose elasticity stays constant, the third a symmetrical measure around the midpoint. For small price changes they agree; for a doubling of the price they differ by up to 75 visits. A single elasticity is a local summary, and the larger the change, the more the answer depends on the assumed shape of the curve.

## 3.11 Summary

The elasticity answers the question Chapter 2 left open: not which way the price and quantity move after a shock, but by how much. It does so by comparing percentage changes, so that the answer does not depend on units.

The price elasticity of demand, $E_D = \dfrac{\%\Delta Q}{\%\Delta P} = \dfrac{dQ}{dP}\cdot\dfrac{P}{Q}$, is normally negative. Demand is inelastic when $|E_D| < 1$, unit elastic at $1$ and elastic above $1$. On a straight demand line, the elasticity is large near the price axis, equal to $-1$ at the midpoint and small near the quantity axis. The midpoint formula gives the same answer in either direction of travel, whatever the size of the change, though it is a good summary of the elasticity at a point only when the change is small. A bigger absolute elasticity comes from closer substitutes, narrower definitions, non-necessities, larger budget shares and, usually, more time.

Elasticity determines revenue: $dR/dP = Q(1 + E_D)$. A higher price raises revenue if demand is inelastic and lowers it if demand is elastic. Revenue is not profit.

The same idea applies to supply ($E_S$), to income ($E_Y$, positive for normal goods and negative for inferior goods) and to the price of another good ($E_{AB}$, positive for substitutes and negative for complements). The words elastic and inelastic apply only to own-price elasticities.

The burden of a small per-unit tax is split in proportion to the *other* side's responsiveness: buyers bear $E_S/(E_S + |E_D|)$. The revenue a tax raises depends on how much the quantity falls.

To measure an elasticity from price and quantity data one needs a shift of one curve while the other stays put: a supply shift (a tax or a drought) identifies the demand curve, and a demand shift identifies the supply curve. Choosing one's own price, as with insurance plans, also confounds the data; a randomized experiment such as the RAND experiment removes that problem.

- $E_D = (\%\Delta Q)/(\%\Delta P)$; point form $(dQ/dP)(P/Q)$; midpoint form uses averages.
- On $Q = a - bP$: $E_D = -bP/(a - bP)$, with $|E_D| = 1$ at $P = a/(2b)$.
- $dR/dP = Q(1 + E_D)$: revenue is stationary where $E_D = -1$ (a maximum on a straight demand line).
- Buyers' share of a small per-unit tax: $E_S/(E_S + |E_D|)$.
- A shift of supply identifies demand; a shift of demand identifies supply.

## Sources

Official course: MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011 (https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/).

- Lecture 3 (video transcript and figures): elasticity of supply and demand, extremes, revenue, estimation, the pork tax example, the RAND Health Insurance Experiment.
- Recitation 2 notes: elasticity formula, classification, ad valorem and specific taxes.
- Problem Set 1, Questions 2, 3 and 4, with the problem-solving video for Question 4 and the written solutions (Exercises 7 and 16 are adapted from Questions 2 and 4; the juice example uses Question 3).
- Midterm 1 review notes, Lecture 3 summary.
- Lecture on the competitive firm (used once, for the elasticity facing a single firm).
- Supplementary: Libby Rittenberg and Timothy Tregarthen, Principles of Microeconomics (the textbook used in the course materials), Chapter 5 on elasticity (midpoint elasticity, determinants, crude oil estimates, income and cross-price elasticity, supply elasticity) and the chapter on taxes and tax incidence. Exercises 6 and 9 follow the style of this textbook's end-of-section questions with different numbers.
- The straight-line pork model of Section 3.9 is an illustration built by the author from the lecture's numbers, and the logarithmic form and the word "instrument" are author additions, as marked in the text.

