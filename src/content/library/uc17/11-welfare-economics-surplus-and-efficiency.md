## 11.1 From "what happens?" to "is it good?"

Ten chapters of this book have answered one kind of question: given prices, incomes and technologies, what will consumers buy, what will firms produce, and where will a market settle? Those are questions about how things are. Now someone proposes a minimum wage, a rent cap, a tax on sugar, a subsidy for farmers, or a limit on the number of taxis. You can predict what each policy does to prices and quantities. But the voter, the mayor and the economist all want a different answer: is the outcome better or worse than the one we had?

Lecture 13 of 14.01SC opens exactly there. Jon Gruber says the course now turns to *normative* economics, "how do we feel about the actions firms and consumers take", and that this requires a way of measuring well-being. *Positive* analysis describes and predicts; *normative* analysis evaluates against some standard of what is good. The standard the course adopts is deliberately thin: add up the gains from trade that consumers and producers enjoy, and call the total *social welfare*. It does not say whose gains matter more. It only asks whether gains that were available have been thrown away.

This chapter builds the tool in four steps.

- **Consumer surplus** measures what buyers gain from a market, as an area under the demand curve.
- **Producer surplus** measures what sellers gain, as an area above the supply curve.
- **Efficiency** is the discovery that the competitive equilibrium makes their sum as large as possible, and **deadweight loss** is the amount by which any other outcome falls short.
- **Policy analysis** then becomes arithmetic on areas: price ceilings and floors, taxes, subsidies, quotas and licences.

A last section returns to the individual level and asks what gains from trade look like with two people and two goods, which connects the surplus picture to the idea of a Pareto improvement.

One running example keeps the numbers honest. Throughout the chapter, "market M" means a market with

$$
Q_D = 60 - 3P, \qquad Q_S = 2P ,
$$

where $P$ is the price in dollars per unit and $Q$ is quantity in units per period. Solving $60 - 3P = 2P$ gives $P = 12$, and then $Q = 24$. Written with price as a function of quantity (the form needed for areas), demand is $P = 20 - Q/3$ and supply is $P = Q/2$. Every figure computed for market M in this chapter is recomputed by the verification script that accompanies the text.

## 11.2 Consumer surplus

### The problem it solves

You pay \$12 for something that you would have paid \$20 for. The market has made you better off by \$8, but no receipt shows it. If we want to say that a price increase hurts buyers, or that a policy helps them, we need a number for how much better off buyers are. Prices and quantities alone do not provide it, because a buyer who pays the same price for the same item can be very pleased or barely pleased.

### Definition

The lecture starts from the individual and then aggregates. An individual's **consumer surplus** is her *willingness to pay* for a good minus the price she actually pays. (Last time, Gruber notes, the idea came from utility, which is only ordinal; here it is redefined in money terms, as willingness to pay above price.) Anything a consumer would have paid that exceeds the price paid is surplus.

For a market, add up over all the units bought. **Market consumer surplus** is

$$
\text{CS} = \int_0^{Q} \big[\, D(q) - P \,\big]\, dq ,
$$

the area under the demand curve and above the price, from zero to the quantity $Q$ actually bought.

Here $D(q)$ is the *inverse demand function*: the highest price at which the $q$-th unit is still bought, which is the willingness to pay of the $q$-th buyer when buyers are ranked from keenest to least keen. The symbol $P$ is the single market price that everyone pays, and $Q$ is the quantity bought at that price. The integral sign is only a way to write "area" for curved demand; for a straight-line demand curve it is the area of a triangle or trapezoid.

### Why the demand curve is a willingness-to-pay curve

Gruber's example is the demand for his own lectures, where one unit is one person. Rank the students by how much they value attending: the keenest first, the student who sleeps through every lecture last. The height of the demand curve at person $q$ is that person's willingness to pay. (The lecture sets the minimum at zero and ignores people who would pay not to attend.)

Equilibrium picks one price. Suppose it is \$100 per lecture, and person 100 has a willingness to pay of exactly \$100. That person is the **marginal consumer**: indifferent between paying and not attending, so their surplus is zero. Everyone to the left of person 100 has a higher willingness to pay and pays the same \$100, so each has strictly positive surplus. This is the whole proof, and it needs only that demand slopes downward: anyone who likes the good more than the marginal consumer does gets more than the marginal consumer gets.

> **Key idea: consumer surplus**
>
> The market price equals the willingness to pay of the marginal consumer, who gains nothing. Every other buyer gains the gap between their own willingness to pay and the price. Added up, that is the area under demand and above price.

### What a price rise does to it

Now raise the price from \$100 to \$110. The lecture draws the picture in Figure 13-2: person 100 no longer buys, and in the way the lecture draws it, nobody beyond person 90 does either, because person 90 is now the marginal consumer with a willingness to pay of \$110. The consumer surplus has shrunk, and the shrinkage has two distinct parts.

- A **triangle** belongs to the ten people (persons 91 to 100) who dropped out. They each had a small positive surplus and now have none.
- A **rectangle** belongs to the people who stay. They still gain, but \$10 less each.

The lecture states only two points of that demand curve. The worked example below assumes a straight line through them. That is an assumption made for arithmetic, not something the lecture states.

> **Worked example 11.1: the lecture price rise**
>
> Take a straight line through (person 100, \$100) and (person 90, \$110). Its slope is $-1$ dollar per person, so $D(q) = 200 - q$. The line reaches zero at person 200.
>
> At a price of \$100 the quantity is 100 and
>
> $\text{CS}_{100} = \tfrac12 \times 100 \times (200 - 100) = 5000 .$
>
> At a price of \$110 the quantity is 90 and
>
> $\text{CS}_{110} = \tfrac12 \times 90 \times (200 - 110) = 4050 .$
>
> Loss: $5000 - 4050 = 950$. Split it as the lecture does. The triangle of dropouts has base 10 and height 10, so it is $\tfrac12 \times 10 \times 10 = 50$. The rectangle of those who stay has width 90 (people 1 to 90) and height \$10, so it is $90 \times 10 = 900$. Check: $50 + 900 = 950$.
>
> Most of the loss is the rectangle. That fact returns in Section 11.4: the rectangle is a *transfer* if someone else receives the \$10 per ticket, and only the triangle is a loss to society.

The figure below draws the two surplus regions on the straight-line demand of the worked example. Look for the thin triangle at the right end of the shaded region and the tall rectangle under it.

<!-- visual:f11-1 -->

### Surplus and elasticity

Gruber then asks what determines whether consumer surplus is large or small for a market, and the answer from the class is elasticity. Compare two demand curves that pass through the same equilibrium point. The steeper curve (less elastic) encloses a much bigger triangle above the price than the flatter one. In his words, consumer surplus is "essentially inversely related to the elasticity of demand".

The intuition is substitutes. Demand is inelastic when there are few substitutes, and then buyers would pay far more than the price rather than go without, so their surplus is big. The lecture contrasts insulin (no substitute, so the value is enormous at any price below the value of a life) with a McDonald's meal (Burger King is nearly as good, so not much surplus arises). Exercise 11.11 makes the comparison numerical.

> **Warning: what the dollar measure assumes**
>
> Measuring welfare in dollars of willingness to pay treats a dollar as worth the same to a rich buyer and a poor one, and it assumes the willingness to pay for this good does not shift much when your income changes. The measure is a standard working tool, not a law of nature. Insulin's enormous surplus is a reminder: willingness to pay is capped by ability to pay.

## 11.3 Producer surplus

### The mirror image

Producers get the same treatment, flipped to the other side of the market. The question changes from "what would you have paid?" to "what is the least you would have accepted?".

The supply curve answers it. For a competitive firm, the lecture reminds us, the supply curve is the marginal cost curve: it gives the price at which the firm is just willing to produce the next unit. Gruber's illustration is his own willingness to lecture. Imagine that each additional student costs him a little more effort, so his supply curve slopes up. If the price offered is $P$ and he lectures to $Q$ students, the $Q$-th student is the marginal unit: the payment equals the cost, so his surplus on that unit is zero. Every earlier unit cost him less than $P$, so the price paid over the cost is surplus.

**Producer surplus** is the area above the supply curve and below the price:

$$
\text{PS} = \int_0^{Q} \big[\, P - S(q) \,\big]\, dq .
$$

Here $S(q)$ is the inverse supply function, the marginal cost of the $q$-th unit, $P$ is the price received, and $Q$ is the quantity sold. The symmetry with consumer surplus is exact: replace "willingness to pay" by "marginal cost" and flip the sign.

### Producer surplus is profit

Gruber's shortcut is that producer surplus is, roughly, *profit*. Total revenue is $PQ$ and total variable cost is $\int_0^Q S(q)\,dq$, so PS is revenue minus variable cost. Strictly, the lecture notes, this matches profit only in the long run: in the short run fixed costs are paid whether or not the firm produces, so a firm may have positive PS and still make a loss after fixed costs. For this course the lecture simply treats producer surplus as profit. We will do the same, and flag the point where it matters (the taxi example).

### A worked example for market M

> **Worked example 11.2: surplus in market M at equilibrium**
>
> At $P = 12$ and $Q = 24$, demand is $D(q) = 20 - q/3$, which meets the vertical axis at \$20, and supply is $S(q) = q/2$, which starts at the origin.
>
> $\text{CS} = \tfrac12 \times 24 \times (20 - 12) = 96, \qquad \text{PS} = \tfrac12 \times 24 \times (12 - 0) = 144 .$
>
> Check by integration: $\text{CS} = \int_0^{24} (20 - q/3 - 12)\,dq = [\,8q - q^2/6\,]_0^{24} = 192 - 96 = 96$. Total surplus is $96 + 144 = 240$.
>
> Both marginal agents get nothing: $D(24) - 12 = 20 - 8 - 12 = 0$ and $12 - S(24) = 12 - 12 = 0$.

The next figure shows the two triangles and how they share the region between the curves.

<!-- visual:f11-2 -->

## 11.4 Total surplus, efficiency and deadweight loss

### Defining welfare

Gruber's definition is the simplest one available: **social welfare** (or *total surplus*) is consumer surplus plus producer surplus. He flags that this is a choice, not a fact. Someone might care more about consumers than about firms or the other way round; the course defers alternative weightings and the issue of equity to later lectures (the last chapters of this book), and for now simply adds the two.

Here $W(Q)$ means the total surplus when $Q$ units trade at one common price, the units going to the buyers with the highest willingness to pay and to the sellers with the lowest cost (this is the best split of those $Q$ trades; Section 11.5 shows what a worse split costs). Because CS and PS share the same price, the price cancels in the sum:

$$
W(Q) = \text{CS} + \text{PS}
= \int_0^{Q} \big[\, D(q) - P \,\big]\, dq + \int_0^{Q} \big[\, P - S(q) \,\big]\, dq
= \int_0^{Q} \big[\, D(q) - S(q) \,\big]\, dq .
$$

The price moves surplus from buyers to sellers but does not change the total. Only the *quantity traded* changes the total. Read the integrand: $D(q) - S(q)$ is the gain from trading the $q$-th unit, the value to the marginal buyer minus the cost to the marginal seller. Total surplus is the sum of these gains over all units that actually trade, so every unit that is worth more to a buyer than it costs to make adds something, and every unit that is not, subtracts.

### The efficiency theorem

> **Theorem 11.1 (the competitive equilibrium maximizes total surplus)**
>
> Suppose $D$ and $S$ are continuous, $D$ is strictly decreasing, $S$ is increasing (flat stretches are allowed), and they cross at a quantity $Q^\ast > 0$ (so $D(0) > S(0)$). Then $W(Q)$ is largest at $Q = Q^\ast$, and every other quantity $Q \ge 0$ gives strictly less. This holds whichever common price the quantity is traded at.

**Proof.** From $W(Q) = \int_0^{Q} [D(q) - S(q)]\,dq$ the fundamental theorem of calculus gives $W'(Q) = D(Q) - S(Q)$. For $Q < Q^\ast$, demand lies above supply (they cross only at $Q^\ast$ and $D$ falls while $S$ rises), so $W'(Q) > 0$: adding a unit raises welfare. For $Q > Q^\ast$, supply lies above demand, so $W'(Q) < 0$: adding a unit lowers it. A function that increases up to $Q^\ast$ and decreases after it has its unique maximum at $Q^\ast$. ∎

The first-order condition $D(Q^\ast) = S(Q^\ast)$ is the equilibrium condition itself. This is the lecture's "key result": where demand equals supply, welfare is maximized, and moving away from that point lowers it. Behind the algebra sits the language of the lecture: the units that trade at equilibrium are exactly the trades that make both parties better off, and units to the right of $Q^\ast$ would make one side pay more than the other values.

For market M, $W'(Q) = (20 - Q/3) - Q/2 = 20 - 5Q/6$, which is zero at $Q = 24$, and $W''(Q) = -5/6 < 0$ confirms a maximum.

### Deadweight loss

**Deadweight loss** (DWL) is the amount by which total surplus at some other outcome falls below its maximum: $\text{DWL} = W(Q^\ast) - W(Q)$. Gruber puts it as the "net reduction in efficiency from trades that are not made": trades that would have made both parties better off absent the government, and that no longer happen. Surplus that disappears is not transferred to anyone; it is simply lost.

> **Key idea: transfer versus loss**
>
> When a policy changes the price, some surplus moves from one group to another (a **transfer**) and some disappears (the **deadweight loss**). In Gruber's Figure 13-5 a price forced up to $P_2$ moves area $S$ from consumers to producers (a transfer), and areas $V$ and $U$ are lost for good. Welfare analysis asks first about the loss, because a transfer can in principle be reversed or compensated for, while a lost trade cannot.

### How big is the loss? Why it grows with the square of the distortion

Gruber asks why the DWL triangle is tiny near the equilibrium and grows as you move away. The answer in the lecture is the marginal agent. At the equilibrium quantity the last buyer is indifferent and the last seller is indifferent, so removing that trade costs nobody anything. Push further and you stop trades in which both sides were gaining a lot.

The mathematics says the same thing exactly. For straight lines $D(q) = a - bq$ and $S(q) = c_0 + cq$, with equilibrium $Q^\ast = (a - c_0)/(b + c)$, the loss from trading $Q$ instead of $Q^\ast$ (too few or too many units) is

$$
\text{DWL}(Q) = \int_{Q}^{Q^\ast} \big[\, D(q) - S(q) \,\big]\, dq = \tfrac12\, (b + c)\,(Q^\ast - Q)^2 .
$$

(Exercise 11.5 asks you to derive it.) It is a triangle whose height is the gap $D - S$ at $Q$, namely $(b + c)(Q^\ast - Q)$, and whose base is the missing quantity $Q^\ast - Q$. Because the gap is itself proportional to the missing quantity, the area grows with the *square* of it. Halve the distortion and the loss falls to a quarter. Distortions near the equilibrium are cheap, and large ones are expensive.

For market M, $b = 1/3$ and $c = 1/2$, so $b + c = 5/6$ and

$$
\text{DWL}(Q) = \tfrac12 \cdot \tfrac56 \,(24 - Q)^2 = \tfrac{5}{12}\,(24 - Q)^2 .
$$

> **Worked example 11.3: welfare as a function of quantity in market M**
>
> | Quantity traded $Q$ | 0 | 12 | 15 | 18 | 24 | 30 |
> |---|---|---|---|---|---|---|
> | Welfare $W(Q)$ | 0 | 180 | 206.25 | 225 | 240 | 225 |
> | Loss $\tfrac{5}{12}(24 - Q)^2$ | 240 | 60 | 33.75 | 15 | 0 | 15 |
>
> Example for $Q = 15$: $\tfrac{5}{12} \times 9^2 = \tfrac{5 \times 81}{12} = 33.75$, and $240 - 33.75 = 206.25$. The loss from overshooting is also positive: at $Q = 30$ the buyers' value of the last units is below their cost, and $\tfrac{5}{12} \times 6^2 = 15$.
>
> The numbers 12, 15 and 18 will return as the outputs of a quota, a price floor and a price ceiling or tax.

Look at the figure for the shape: welfare rises steeply at first, flattens, peaks at 24, and falls symmetrically. The flat top is the "last unit costs nothing" intuition from the lecture.

<!-- visual:f11-3 -->

### What "efficient" is and is not

The efficiency here is **allocative efficiency**: the resources of the market are used so that total surplus cannot be raised by trading more or fewer units. It is the formal statement of what the course said early on, that the efficient outcome is one where all trades that make both people better off are made. A related notion, **Pareto efficiency**, asks the same question without adding up money: an allocation is Pareto efficient if nobody can be made better off without making someone else worse off. The last section of this chapter develops it for an exchange economy.

The textbook that accompanies the course (Rittenberg and Tregarthen, Chapter 6, supplementary reading) adds the conditions under which markets deliver the result. Demand and supply can be read as marginal benefit and marginal cost curves, so the equilibrium is the point at which marginal benefit equals marginal cost. But the result needs a *competitive* market, where no one can influence the price, and *well-defined, transferable property rights*, so that decision makers face all the benefits and costs of their choices. If either fails (monopoly power, pollution, common-property resources, public goods) the market can fail to reach the efficient point, and the deadweight loss is the amount by which net benefit falls short of the possible maximum. Later chapters of this book treat monopoly and externalities.

Rittenberg and Tregarthen also make the point that equity is a separate question. An efficient allocation can seem unfair, but their argument is that if so, the unfairness lies in the distribution of income, and an efficient allocation still maximizes the total that could be shared. Whether a distribution is fair is a normative judgment that surplus analysis does not settle.

> **Warning: efficiency is not a verdict on fairness**
>
> Total surplus is blind to who gets it. A market that gives all surplus to one buyer and one seller can be perfectly efficient. Conversely, a policy that lowers total surplus may be chosen anyway because it moves surplus to people we care about. The honest use of the tool is to price the trade-off: what does this redistribution cost in lost trades?

## 11.5 Price ceilings and price floors

### The problem

A price that clears the market can feel unfair to one side. A rent that seems too high for tenants, a wage that seems too low for workers, a grain price that seems too low for farmers. The tempting policy is to fix the price by law: a **price ceiling** (a legal maximum) or a **price floor** (a legal minimum). With surplus areas we can say precisely who gains, who loses, and what disappears.

The key fact is the **short-side rule**. At a price other than the equilibrium price, buyers want to buy $Q_D(P)$ and sellers want to sell $Q_S(P)$, and a voluntary trade needs both parties. So the quantity actually traded is the smaller of the two:

$$
Q_{\text{traded}} = \min\{\, Q_D(P),\; Q_S(P) \,\} .
$$

Here $Q_D(P)$ and $Q_S(P)$ are quantity demanded and quantity supplied at the controlled price $P$. Under a binding floor the short side is demand; under a binding ceiling it is supply. Outcomes in this chapter follow the lecture and recitation: the price control cuts the quantity traded, and the lost trades are the deadweight loss.

### A price floor in market M

Gruber's Figure 13-5 imagines the government deciding that producers do not make enough and forcing the price above equilibrium. The recitation notes for this lecture tabulate the results for a ceiling and a floor in terms of areas ("CS = ...", "PS = ...", "W = ..."). The labels in those notes refer to a diagram that is not reproduced in the course text. So the worked examples here use our own numbers and our own areas, with the same structure: change in consumer surplus, change in producer surplus, change in welfare.

> **Worked example 11.4: a price floor of \$15 in market M**
>
> The free-market price is \$12. The floor at \$15 is above it, so it binds.
>
> *Quantities.* Demand: $Q_D = 60 - 3(15) = 15$. Supply: $Q_S = 2(15) = 30$. The short side is demand, so 15 units trade and 15 units of supply go unsold (a surplus of goods).
>
> *Who sells?* To compute surplus we assume the 15 units are produced by the cheapest sellers (the ones with the lowest marginal cost), so units 1 to 15 trade. Under that assumption the buyers are the 15 with the highest willingness to pay.
>
> *Consumer surplus.* The 15th buyer values the good at $D(15) = 20 - 5 = 15$, which equals the price, so
>
> $\text{CS} = \tfrac12 \times 15 \times (20 - 15) = 37.5 .$
>
> *Producer surplus.* Revenue is $15 \times 15 = 225$. Variable cost for 15 units is $\int_0^{15} q/2\,dq = 15^2/4 = 56.25$. So $\text{PS} = 225 - 56.25 = 168.75$.
>
> *Changes from the free market (CS 96, PS 144, total 240):*
>
> $\Delta \text{CS} = 37.5 - 96 = -58.5, \qquad \Delta \text{PS} = 168.75 - 144 = +24.75, \qquad \Delta W = -33.75 .$
>
> *Transfer and loss.* Buyers who remain pay \$3 more on each of 15 units: that is a transfer of $15 \times 3 = 45$ from consumers to producers. But producers gain only 24.75, because they also lose the profit on units 16 to 24 (units that traded before). The rest, 33.75, is the deadweight loss: the triangle between demand and supply from 15 to 24, with height $D(15) - S(15) = 15 - 7.5 = 7.5$ and base 9. Area: $\tfrac12 \times 9 \times 7.5 = 33.75$. This matches the formula $\tfrac{5}{12}(24 - 15)^2 = 33.75$ from Section 11.4.

The same reasoning is Gruber's treatment of the **minimum wage**. Put wages on the vertical axis and the quantity of labour on the horizontal axis. Firms demand labour, workers supply it. A floor above the equilibrium wage reduces employment to the demand side, and the lost jobs are trades both sides would have been glad to make. Exercise 11.16 computes this.

### A price ceiling in market M

> **Worked example 11.5: a price ceiling of \$9 in market M**
>
> The ceiling at \$9 is below \$12, so it binds.
>
> *Quantities.* $Q_D = 60 - 27 = 33$ and $Q_S = 2(9) = 18$. Now supply is the short side, and 18 units trade. Demanders want 15 more than they can get.
>
> *Surplus, assuming the units go to the buyers who value them most.* The marginal buyer among the 18 values the good at $D(18) = 20 - 6 = 14$ but pays only 9. Consumer surplus is the area under demand from 0 to 18, minus what is paid:
>
> $\text{CS} = \int_0^{18} \big(20 - \tfrac q3\big) dq - 9 \times 18 = (360 - 54) - 162 = 144 .$
>
> Producer surplus is $9 \times 18 - \int_0^{18} \tfrac q2\,dq = 162 - 81 = 81$.
>
> *Changes:* $\Delta \text{CS} = 144 - 96 = +48$, $\Delta \text{PS} = 81 - 144 = -63$, $\Delta W = -15$. Consumers who still get the good gain \$3 on each of 18 units, but the lost units reduce PS. Deadweight loss: the triangle between $Q = 18$ and $24$ with height $D(18) - S(18) = 14 - 9 = 5$, area $\tfrac12 \times 6 \times 5 = 15$.

In both examples the signs are instructive. A floor moves surplus from buyers to sellers; a ceiling moves it from sellers to buyers. But in both cases the loser loses more than the winner gains: the floor takes 58.5 from buyers and gives 24.75 to sellers, the ceiling takes 63 from sellers and gives 48 to buyers. The difference is the deadweight loss, so a transfer alone is never the full story.

> **Warning: the ceiling result is an upper bound for buyers**
>
> The ceiling example assumed that the 18 available units go to the 18 buyers who want them most. Real rationing, whether by queue, by lottery or by connections, does not usually select the keenest buyers. If the 18 units went to randomly chosen buyers out of the 33 who want one, the average willingness to pay of a buyer would be the average of $D$ over 33 buyers, which is \$14.50, not the higher average of the top 18. Then consumer surplus is $18 \times 14.5 - 162 = 99$ and total surplus $99 + 81 = 180$, a loss of 60, not 15. Time spent queueing, a cost not in our areas, makes it worse. The "efficient rationing" figure is the best case for the policy.

The figure below puts floor and ceiling side by side. For each, look at the three coloured regions: what consumers keep, what producers keep, and the triangle of lost trades.

<!-- visual:f11-4 -->

## 11.6 Taxes and subsidies

### The wedge

A per-unit tax drives a **wedge** between what the buyer pays and what the seller receives. Let $t$ be the tax per unit. If the buyer pays $P_B$, the seller keeps $P_S = P_B - t$. The tax changes the quantity traded to the point where the willingness to pay of the marginal buyer exceeds the marginal cost of the marginal seller by exactly $t$:

$$
D(Q_t) - S(Q_t) = t .
$$

It makes no difference whether the law taxes the buyer or the seller: the wedge is the same, and so are the quantity and the two prices. (A tax on buyers shifts the demand curve down by $t$; a tax on sellers shifts the supply curve up by $t$; the two shifted-curve intersections are the same pair of prices.) The tax creates a gap between two prices, one for each side, and what matters economically is the gap.

A problem-set solution video in the course makes the same point for a monopolist: a per-unit tax of \$8 shifts the cost curve up by \$8, output falls, and consumers, the producer and society are all worse off, with only the government possibly gaining. We start with the competitive case.

### Revenue, incidence and loss

Total surplus with a tax has three pieces now: consumer surplus, producer surplus and **tax revenue** $tQ_t$. Government revenue is not lost: it is spent on something. The standard convention counts it in welfare at face value, as the problem-set solution video does when it says society's surplus includes the tax revenue. With that convention:

$$
W_{\text{tax}} = \text{CS} + \text{PS} + tQ_t, \qquad \text{DWL} = W(Q^\ast) - W_{\text{tax}} .
$$

The **incidence** of the tax is how the burden divides between the two sides: buyers bear $P_B - P^\ast$ per unit and sellers bear $P^\ast - P_S$, and these add up to $t$.

> **Worked example 11.6: a \$5 tax per unit in market M**
>
> *Equilibrium with the wedge.* Buyers pay $P_B$, sellers keep $P_B - 5$. Demand: $Q = 60 - 3P_B$. Supply: $Q = 2(P_B - 5)$. Setting equal: $60 - 3P_B = 2P_B - 10$, so $5P_B = 70$ and $P_B = 14$. Then $Q = 60 - 42 = 18$ and $P_S = 14 - 5 = 9$. Check supply: $2 \times 9 = 18$.
>
> *Incidence.* Buyers pay \$2 more than \$12 and sellers receive \$3 less. Buyers bear $2/5$ of the tax, sellers $3/5$.
>
> *Areas.* $\text{CS} = \tfrac12 \times 18 \times (20 - 14) = 54$. $\text{PS} = \tfrac12 \times 18 \times 9 = 81$. Revenue: $5 \times 18 = 90$.
>
> *Welfare and loss.* $54 + 81 + 90 = 225$, so $\text{DWL} = 240 - 225 = 15$. As a triangle: base $24 - 18 = 6$ and height equal to the wedge, 5: $\tfrac12 \times 6 \times 5 = 15$.

The incidence is governed by relative steepness. A flatter curve means that side responds strongly to price and escapes more of the tax. Writing slopes as before ($D = a - bQ$, $S = c_0 + cQ$), the quantity falls by $\Delta Q = t/(b + c)$, so buyers' price rises by $b\,\Delta Q$ and sellers' price falls by $c\,\Delta Q$:

$$
\text{buyers' share} = \frac{b}{b + c}, \qquad \text{sellers' share} = \frac{c}{b + c}, \qquad \text{DWL} = \tfrac12\, t\, \Delta Q = \frac{t^2}{2(b + c)} .
$$

For market M, $b/(b+c) = (1/3)/(5/6) = 2/5$, the share found above. The two shares can be put in terms of elasticities at the initial equilibrium: buyers' share is $\varepsilon_S/(\varepsilon_S + |\varepsilon_D|)$, where $\varepsilon_S$ and $\varepsilon_D$ are the supply and demand elasticities. In market M at $(24, 12)$, $|\varepsilon_D| = 3 \times 12/24 = 1.5$ and $\varepsilon_S = 2 \times 12/24 = 1$, giving $1/2.5 = 2/5$. The side that is less elastic bears more of the tax. This is the same logic as consumer surplus and elasticity in Section 11.2: the side with fewer alternatives has more to lose.

The loss formula shows something the table alone hides. The DWL is $\tfrac{3}{5}t^2$ for market M (because $b + c = 5/6$), so it grows with the square of the tax. At $t = 5$ it is 15, at $t = 10$ it is 60. Doubling the tax quadruples the loss. Meanwhile, revenue is $R(t) = tQ_t = t(24 - \tfrac65 t)$, which rises, peaks at $t = 10$ with $R = 120$, and then falls (it is 90 again at $t = 15$ and zero at $t = 20$, where no trade survives). A government that raises a tax beyond $t = 10$ in market M collects *less* and destroys *more*.

The first figure below shows the wedge for the \$5 tax, and the interactive after it lets you change the tax and the market's slopes.

<!-- visual:f11-5 -->

<!-- visual:i11-1 -->

The second interactive plots revenue and deadweight loss against the tax rate for market M. Drag the tax and watch how DWL (the quadratic) and revenue (the hump) separate.

<!-- visual:i11-2 -->

### A subsidy is a tax with the sign reversed

A per-unit subsidy $\sigma$ paid to sellers lifts the price sellers receive above the price buyers pay: $P_S = P_B + \sigma$. The marginal unit now has cost exceeding value by $\sigma$, so the quantity overshoots the efficient level. The loss is again a triangle with the wedge as height, but this time the missing trades are *extra* trades that should not have happened.

> **Worked example 11.7: a \$5 subsidy in market M**
>
> Buyers pay $P_B$, sellers receive $P_B + 5$. Demand: $Q = 60 - 3P_B$. Supply: $Q = 2(P_B + 5)$. So $60 - 3P_B = 2P_B + 10$, which gives $P_B = 10$, $Q = 30$ and $P_S = 15$.
>
> $\text{CS} = \tfrac12 \times 30 \times (20 - 10) = 150$. $\text{PS} = \tfrac12 \times 30 \times 15 = 225$. The government pays $5 \times 30 = 150$.
>
> Welfare is $150 + 225 - 150 = 225$. Loss: $240 - 225 = 15$, or $\tfrac12 \times 5 \times (30 - 24) = 15$.
>
> Both sides gain: $\Delta \text{CS} = +54$ and $\Delta \text{PS} = +81$. But the taxpayers pay 150, so the sum is $-15$.

The subsidy is the cleanest warning in the chapter. Everyone who is directly involved in the market is better off, and total welfare still falls. The people who pay for it are not in the market diagram.

## 11.7 Quotas, licences and the taxi medallion

### A quantity limit is a price control in disguise

Instead of fixing a price, a government can fix a quantity: only $\bar Q$ units may be sold. If $\bar Q$ is below the equilibrium quantity, then at that quantity the marginal buyer values the good at $D(\bar Q)$ and the marginal seller has cost $S(\bar Q)$. A licence to sell one unit is therefore worth $D(\bar Q) - S(\bar Q)$ to whoever holds it, the **quota rent**. Who gets that rent is a question of who holds the licences.

> **Worked example 11.8: a quota of 12 units in market M**
>
> At $\bar Q = 12$ the marginal buyer would pay $D(12) = 20 - 4 = 16$ and the marginal cost is $S(12) = 6$. So the price buyers pay is \$16, and a licence is worth \$10 per unit.
>
> $\text{CS} = \tfrac12 \times 12 \times (20 - 16) = 24$. The area between the \$16 price and the supply curve from 0 to 12 is $16 \times 12 - 36 = 156$, of which $10 \times 12 = 120$ is the licence rent (the \$10 gap between the \$16 price and the \$6 marginal cost, on each of 12 units) and 36 is the surplus above the supply curve and below \$6, the triangle $\tfrac12 \times 12 \times 6$. Total surplus: $24 + 156 = 180$, and $\text{DWL} = 240 - 180 = 60$.
>
> This is exactly the \$10 tax with the revenue handed to the licence holders: $D(12) - S(12) = 10$ gives the same quantity, the same loss of $\tfrac35 \times 100 = 60$, and revenue $10 \times 12 = 120$.

The only difference between a quota and a tax is who collects the wedge: with a tax the government does; with a quota, whoever holds the right to sell does.

### The taxi medallion

Gruber's long example is the taxi medallion. A city issues a limited number of medallions, fewer than a free market would produce, and only a medallion holder may run a cab. The lecture's Figure 13-6 has two panels: the left is one identical cab company, the right is the whole market.

With free entry the industry earns zero profit: price equals the minimum of average cost, and the supply curve is flat at that price (call it $p_1$). Consumers get all the surplus. If the number of companies is cut from $n_1$ to $n_2$, supply is the old flat curve up to the output $n_2 q_1$, and beyond it the remaining companies can only expand along their rising marginal cost. The supply curve turns upward, the price rises to $p_2$, and each remaining company now earns a profit, the shaded box $\pi$ in the left-hand panel. Welfare changes as follows: consumer surplus falls, producer surplus rises from zero to the profit of the licensed firms, and the triangle $C$ of trades no longer made is the deadweight loss.

The lecture's own area labels $A$, $B$, $C$ are used differently in the spoken text and in the summary table of the figure handout, so this chapter uses its own numbers and describes the areas in words.

> **Worked example 11.9: a licence cap on cabs (author numbers)**
>
> Demand is $P = 20 - Q/6$ (rides per period, price in dollars). With free entry the supply is flat at \$10, so the market clears at $20 - Q/6 = 10$, $Q = 60$, and consumer surplus is $\tfrac12 \times 60 \times 10 = 300$ with zero producer surplus.
>
> Now cap the number of companies so that supply stays at \$10 up to $Q = 40$ and then rises with slope $1/2$: $P = 10 + (Q - 40)/2$. Setting this equal to demand: $20 - Q/6 = 10 + (Q - 40)/2$, so $30 = \tfrac23 Q$ and $Q = 45$, with price $20 - 7.5 = 12.5$.
>
> $\text{CS} = \tfrac12 \times 45 \times (20 - 12.5) = 168.75$. $\text{PS}$ is the rectangle $(12.5 - 10) \times 40 = 100$ plus the triangle $\tfrac12 \times 5 \times 2.5 = 6.25$, so $106.25$. Welfare: $168.75 + 106.25 = 275$, and $\text{DWL} = 300 - 275 = 25$.
>
> Decomposition of the loss: the triangle between demand and the flat \$10 line from 45 to 60 is $\tfrac12 \times 15 \times 2.5 = 18.75$; the sliver between the old and new supply curves from 40 to 45 is $\tfrac12 \times 5 \times 2.5 = 6.25$. They add to 25.

### Where does the profit go?

Gruber asks whether a new driver who buys a medallion today gets the producer surplus $\pi$. No, and the reason is the heart of the example. The retiring driver will not hand over a licence that earns $\pi$ for free; he will sell it for nearly $\pi$ per period (or rent it for that). A buyer who pays that price earns nothing above her costs. The medallion price embeds the whole stream of future profit, so the rents go to the first generation who received the licences and to the owners at each later sale, as an asset price, not to working drivers.

The lecture's figures illustrate how large these capitalized rents can be: in San Francisco a permit was said to rent for about \$42,000 a year; New York issued 12,000 permits in 1937 for \$10 each and a medallion was then said to sell for about \$400,000; Boston about \$250,000. Those are the lecture's figures as stated there; they are not updated here. The lecture's point survives any change in the numbers: drivers still earn a modest wage after paying for the licence, because the profit is capitalized into its price.

In our cab market with, say, 10 licences, the market profit of 106.25 per period is 10.625 per licence. If the licence lasts forever and the interest rate is 5% per period, its price is $10.625/0.05 = 212.5$ (the value of a perpetual payment of 10.625 at a 5% rate is the payment divided by the rate). A new owner paying 212.5 and earning 10.625 per period earns exactly the 5% return and no surplus.

### Other occupational limits

The lecture applies the same analysis to occupational licensing. The number of medical residency slots limits the number of doctors, and licensing boards for plumbers and optometrists do the same. The stated reason is quality, and Gruber's own example is deliberately light (he tells the class to watch an episode of *The Simpsons* to meet "Dr. Nick", a bad doctor). He adds that the ostensible reason is quality but that such rules can also keep earnings high for those already in. The difference from a medallion is that a rule that is a continuing limit, not a transferable permit, hands the profit to *each* generation rather than to the first. Tenure is his counter-case: no external board caps it, so a new university can always grant tenure, and it is not an occupational licence in this sense.

The two sides of the argument deserve a fair statement. A licence can reduce the quantity of bad doctors, a benefit our areas do not capture. What the analysis shows is the price tag: for any quality gain from a limit on numbers, there is a deadweight loss in trades between willing patients and competent providers that does not happen, and the efficiency question is whether the quality gain is worth it.

## 11.8 Comparing policy options

Once every policy is expressed as changes in $\text{CS}$, $\text{PS}$ and government money, comparing them is a matter of reading one table. For market M:

| Outcome | CS | PS | Government | Total $W$ | Deadweight loss |
|---|---|---|---|---|---|
| Free market ($Q = 24$) | 96 | 144 | 0 | 240 | 0 |
| Price floor \$15 ($Q = 15$) | 37.5 | 168.75 | 0 | 206.25 | 33.75 |
| Price ceiling \$9 ($Q = 18$) | 144 | 81 | 0 | 225 | 15 |
| Tax \$5 per unit ($Q = 18$) | 54 | 81 | +90 | 225 | 15 |
| Subsidy \$5 per unit ($Q = 30$) | 150 | 225 | -150 | 225 | 15 |
| Quota of 12 (rent to licence holders) | 24 | 156 | 0 | 180 | 60 |

Read the table in two directions. Along a row, it shows who gains and who loses. Down the columns, it shows that three very different policies (a ceiling, a tax, a subsidy) cost the same 15, because each opens a wedge of 5 between the marginal buyer's value and the marginal seller's cost and moves the quantity by 6 units from the efficient 24. Policies that look unalike can be equivalent in efficiency terms, and policies that look alike (a quota and a tax of the same wedge) can differ only in who receives the money.

A 2007 course midterm uses exactly this method on a farm-support problem, adapted in Exercise 11.7. A support price buys the surplus crop. A subsidy per unit produced pays the farmer directly. Both raise the farmers' income, and the comparison is in the cost per dollar of farmers' gain, as Exercise 11.8 shows. A support price makes the government buy output that nobody wanted at that price, so the cost grows with the surplus. A per-unit subsidy lets consumers buy the extra output at a lower price. With the chapter's numbers the subsidy gives farmers a smaller gain but costs far less in lost surplus.

The same method handles trade policy. In Problem Set 6 a small country can import barley at a world price below its autarky price. A tariff protects home producers by distorting both production and consumption; a consumption tax with the revenue rebated to producers can give them at least the same income and distorts only consumption, so its deadweight loss is smaller. Exercise 11.12 works the numbers.

## 11.9 Gains from voluntary exchange: two people, two goods

### The idea behind the areas

Gruber's example for why blocking a trade is a loss is a baseball card. He values it at \$50, I value it at \$200. If we trade at any price between the two, we both gain, and together we gain \$150. If our parents forbid the trade the \$150 is gone. If we had valued it equally (the marginal-agent case) nothing is lost. Consumer and producer surplus are this story added up over many buyers and sellers.

A smaller version with our own numbers: a seller's cost is \$30 and a buyer's value is \$90. Any price from \$30 to \$90 makes both better off, and the total gain is $90 - 30 = 60$, however the price splits it. At \$70, for instance, the buyer gains 20 and the seller gains 40, which adds to 60. The price decides the split; trade decides the size.

### An exchange economy

Surplus analysis uses money as the yardstick for gain. A cleaner test of the same idea uses no money at all: two people, two goods, and only utility. The final question on the 2007 midterm that this chapter draws on sets up such an economy for Ann and Bob. The numbers here are our own.

Ann has an endowment of 8 units of good $x$ and none of good $y$. Bob has 6 units of $y$ and none of $x$. Ann's utility is $U_A = x_A\,y_A$ and Bob's is $U_B = x_B\,y_B^2$. Before trade both have zero utility, because each holds none of one good.

The total supply is 8 of $x$ and 6 of $y$, so an allocation gives Ann $(x_A, y_A)$ and Bob $(8 - x_A,\; 6 - y_A)$. Draw a box 8 wide and 6 high: Ann's origin is the bottom-left corner, Bob's the top-right corner, and every point in the box is a feasible split. This is the **Edgeworth box**.

**Marginal rates of substitution.** The marginal rate of substitution $\text{MRS} = MU_x/MU_y$ is how many units of $y$ a person will give up for one more unit of $x$ and stay equally happy. For Ann, $MU_x = y$ and $MU_y = x$, so $\text{MRS}_A = y_A/x_A$. For Bob, $MU_x = y_B^2$ and $MU_y = 2x_By_B$, so $\text{MRS}_B = y_B/(2x_B)$.

**A Pareto improvement.** An allocation is **Pareto efficient** if nobody can be made better off without making someone else worse off. A change that makes at least one person better off and nobody worse off is a **Pareto improvement**. If the two MRS differ, trade can help both. Ann values $x$ at $\text{MRS}_A$ units of $y$, and Bob values it at $\text{MRS}_B$ units; any exchange rate strictly between the two leaves both better off. So an allocation in which both people hold some of each good can be Pareto efficient only if $\text{MRS}_A = \text{MRS}_B$. For the smooth, convex preferences used here the converse also holds (equal MRS means the indifference curves are tangent, and no exchange rate helps both), so equal MRS is exactly the test.

**The contract curve** is the set of Pareto-efficient allocations in the box. Setting the MRS equal and using $x_B = 8 - x_A$ and $y_B = 6 - y_A$:

$$
\frac{y_A}{x_A} = \frac{6 - y_A}{2\,(8 - x_A)} .
$$

Cross-multiplying: $2y_A(8 - x_A) = x_A(6 - y_A)$. Expanding: $16y_A - 2x_Ay_A = 6x_A - x_Ay_A$. Collecting the $y_A$ terms: $16y_A - x_Ay_A = 6x_A$, so

$$
y_A = \frac{6\,x_A}{16 - x_A} .
$$

Check the corners: $x_A = 0$ gives $y_A = 0$ (Ann's origin) and $x_A = 8$ gives $y_A = 48/8 = 6$ (Bob's origin).

> **Worked example 11.10: the competitive outcome**
>
> Suppose both face prices: good $x$ costs 1 (we use it as the unit of account) and good $y$ costs $p$. Ann's income is the value of her endowment, $8 \times 1 = 8$; Bob's is $6p$.
>
> *Ann.* At her optimum $\text{MRS}_A$ equals the price ratio $1/p$, so $y_A/x_A = 1/p$, i.e. $py_A = x_A$. Her budget $x_A + py_A = 8$ becomes $2x_A = 8$: $x_A = 4$ and $y_A = 4/p$.
>
> *Bob.* $y_B/(2x_B) = 1/p$ gives $py_B = 2x_B$. His budget $x_B + py_B = 6p$ becomes $3x_B = 6p$, so $x_B = 2p$ and $y_B = 4$.
>
> *Market clearing for $x$:* Ann's 4 plus Bob's $2p$ equals the total 8, so $p = 2$. For $y$: Ann has $4/2 = 2$ and Bob has 4, a total of 6, which equals the supply (as the budget constraints require, since if one market clears the other does).
>
> The outcome is Ann $(4, 2)$ and Bob $(4, 4)$. Utilities: $U_A = 4 \times 2 = 8$ and $U_B = 4 \times 16 = 64$. Both are far above the zero they had. The point lies on the contract curve: $6 \times 4/(16 - 4) = 2$. Both MRS equal $2/4 = 4/8 = 1/2 = 1/p$, so no further trade helps anyone.
>
> Another trade that helps both, but stops short of efficiency: Ann gives 2 units of $x$ to Bob for 2 units of $y$. Ann is at $(6, 2)$ with $U_A = 12$, Bob at $(2, 4)$ with $U_B = 2 \times 16 = 32$. Both beat zero. But $\text{MRS}_A = 2/6 = 1/3$ and $\text{MRS}_B = 4/4 = 1$ differ, so there are still gains from trade.

The figure below draws the box, the contract curve, the budget line through the endowment corner and the two trades just discussed. Notice that the competitive point sits where Ann's and Bob's indifference curves touch without crossing, while the point $(6, 2)$ sits where they cross and leave a lens of further gains.

<!-- visual:f11-6 -->

Two lessons carry back to the surplus diagrams. First, the competitive outcome (everyone trades at the same prices) is efficient: it ends on the contract curve, so no gain from trade remains. The reason is general for this kind of economy: each person sets her MRS equal to the same price ratio, so the two MRS are equal. This is the exchange-economy form of the chapter's theorem. Second, many allocations on the contract curve are efficient and quite unequal. The allocation above gives Bob far more utility than Ann, and the efficiency criterion does not mind. Which efficient point the economy ends at is decided by the endowments, not by efficiency. Exercise 11.13 makes this concrete.

## 11.10 What surplus analysis cannot tell you

A tool is only as good as its assumptions. Collecting the ones that appeared in this chapter:

- **Willingness to pay stands in for value.** Dollars count equally whoever holds them, and ability to pay limits expressed demand.
- **Producer surplus is profit** only when there are no fixed costs to pay (the long run). Otherwise PS equals profit plus fixed costs. Ignoring fixed costs that cannot be avoided is still correct for judging the gain from trading, but PS then overstates what the firm keeps.
- **Rationing.** Surplus under a binding price control depends on which buyers and sellers get the trades. We assumed the best case. The warning in Section 11.5 shows how much worse random allocation can be.
- **Government money is counted at face value.** Tax revenue is spent on something, and we treat a dollar of revenue as worth a dollar of surplus. If the spending is wasteful, the true loss is larger. A different weight on government revenue changes the numbers but not the direction.
- **Competition and property rights.** The efficiency theorem is a statement about competitive markets in which prices reflect all costs and benefits. With a monopolist or an externality the market equilibrium is no longer the surplus maximum, and a policy that moves away from it can raise surplus. This is why the tool is used for judging each case on its merits and not as a slogan that all intervention is waste.
- **Equity is separate.** Efficiency says how large the pie is, not how it is divided. A price control that costs 15 in total surplus may still be chosen if it moves 48 to people society cares about, as long as the 15 is counted as a price paid and not ignored.
- **Partial equilibrium.** We looked at one market at a time. Taxing one good shifts demand for substitutes, and the full welfare effect can differ.

## 11.11 Exercises

Exercise 11.$n$ below refers to item $n$ of this list. Unless stated otherwise, assume that when fewer units trade than buyers and sellers want, the trades go to the buyers with the highest willingness to pay and the sellers with the lowest cost.

1. **(Concept)** True or false, with a reason. (a) In a competitive equilibrium the marginal buyer earns zero consumer surplus. (b) If the price rises, consumer surplus falls even for buyers who keep buying. (c) Producer surplus always equals profit. (d) An efficient market has equal consumer and producer surplus.
2. **(Computation)** In a market with demand $P = 50 - Q$ and supply $P = 10 + Q$, find the equilibrium, consumer surplus, producer surplus and total surplus. Then find the same three numbers under a price floor of \$35, and the deadweight loss.
3. **(Computation)** In the market of Exercise 2, impose a price ceiling of \$20. Find the quantity traded, CS, PS and the deadweight loss when the units go to the highest-value buyers. Then recompute CS and the total loss if the available units go to buyers chosen at random from all those who want one.
4. **(Computation)** In the market of Exercise 2, impose a tax of \$10 per unit on sellers. Find the prices buyers pay and sellers keep, the quantity, CS, PS, revenue and the deadweight loss. Who bears the tax?
5. **(Proof)** Let demand be $P = a - bQ$ and supply $P = c_0 + cQ$ with $b, c > 0$ and $a > c_0$. Prove that the deadweight loss from trading $Q < Q^\ast$ units is $\tfrac12 (b + c)(Q^\ast - Q)^2$. Check it against Exercise 2 with $Q = 15$.
6. **(Proof)** For the same market with a per-unit tax $t$ on sellers, prove (a) that quantity falls by $t/(b + c)$, (b) that buyers bear the share $b/(b + c)$ of the tax, and (c) that the deadweight loss is $t^2/(2(b + c))$. Check (c) against Exercise 4.
7. **(Computation)** (Adapted from Midterm 2, 2007.) Demand for corn is $Q_D = 12 - 2P$ and supply is $Q_S = 3P - 3$. To support farmers, the government sets a price of 5 and buys whatever is not sold at that price. Find (a) the free-market equilibrium, (b) the quantities demanded, supplied and purchased by the government at 5, (c) the change in consumer surplus, (d) the change in producer surplus, (e) the cost to the government, and (f) the net change if the corn the government buys is worth nothing to society.
8. **(Computation)** (Continuing Exercise 7, adapted from Midterm 2, 2007.) Now the government drops the support price and pays farmers a subsidy of 2 per unit produced. Find the price consumers pay, the quantity, the government's cost, the changes in CS and PS, and the net change in welfare. Compare, for each policy, the farmers' gain with the net loss.
9. **(Application)** In the market of Exercise 2, the government limits sales to 10 units by issuing licences. Find the price buyers pay, the marginal cost, the value of a licence, CS, PS (separating licence rent from ordinary producer surplus) and the deadweight loss. Which tax gives the same outcome?
10. **(Application)** In the cab market of Worked example 11.9 there are 10 licences and each earns an equal share of producer surplus every period. What is a licence worth at an interest rate of 5% per period, and at 4%? What would happen to the licence price, to consumers and to total surplus if the city allowed free entry?
11. **(Concept)** Market M has demand $P = 20 - Q/3$ and supply $P = Q/2$. A second market has the same supply and equilibrium (24, 12) but demand $P = 16 - Q/6$. For each, compute consumer surplus and the elasticity of demand at equilibrium. Then compute for each the deadweight loss of a \$5 tax and the buyers' share of it. Which demand is more elastic, and what do the results say?
12. **(Computation)** (Adapted from Problem Set 6, Question 3.) Moldavia has demand $Q_D = 4 - P$ and supply $Q_S = P$ for barley and can import freely at the world price of \$1. (a) Find autarky and free-trade equilibria and the total gain from trade. (b) A prohibitive tariff of \$1 restores the autarky price. Find the deadweight loss relative to free trade. (c) Instead the government taxes consumption by \$1 per bushel and rebates all the revenue to producers. Find the imports, revenue, the producers' surplus plus rebate and the deadweight loss. Which policy is more efficient, and why?
13. **(Computation)** Ann and Bob each have utility $U = xy$. Ann is endowed with 6 units of $x$ and none of $y$; Bob with 12 units of $y$ and none of $x$. (a) Find each MRS. (b) Find the contract curve. (c) Find the competitive equilibrium. (d) Is the allocation Ann $(2, 4)$, Bob $(4, 8)$ Pareto efficient? Is it a competitive equilibrium for these endowments? Is it a Pareto improvement over the endowment?
14. **(Application)** (Adapted from Problem Set 6, Question 1.) Cambridge residents buy apples from an orchard that can supply up to 50 a day at a marginal cost of 25 cents and from a store that supplies any further amount at 75 cents. At 75 cents residents buy 150 apples a day. (a) What price should the city set, and should it differ by seller? (b) How much surplus does the orchard make at that price? (c) What goes wrong if the city fixes 25 cents for everyone?
15. **(Concept)** Why is the loss from a small distortion tiny? In market M find the deadweight loss when the traded quantity is 0.1 below the efficient one, and the deadweight loss and revenue of a \$1 tax. Explain the pattern, as in the lecture's discussion of the last worker.
16. **(Application)** In a labour market firms' demand is $W = 24 - L$ and workers' supply is $W = 6 + L/2$, with $L$ in thousands of workers and $W$ in dollars per hour. A minimum wage of \$15 is imposed. Find equilibrium, employment under the minimum, the number who want a job but have none, the surplus of firms and of workers before and after, and the deadweight loss.

### Solutions

> **Solution 11.1**
>
> (a) True. The marginal buyer's willingness to pay equals the price (Section 11.2), so the surplus is zero.
>
> (b) True. A buyer who keeps buying pays more for the same units, so her willingness to pay minus price falls. Buyers who drop out lose whatever surplus they had.
>
> (c) False in general. PS is revenue minus variable cost. It equals profit only when there are no fixed costs to be paid, i.e. in the long run; in the short run a firm can have positive PS and an overall loss.
>
> (d) False. Market M is efficient with CS 96 and PS 144. Efficiency concerns the total, not the split.

> **Solution 11.2**
>
> Equilibrium: $50 - Q = 10 + Q$, so $Q = 20$ and $P = 30$. $\text{CS} = \tfrac12 \times 20 \times (50 - 30) = 200$, $\text{PS} = \tfrac12 \times 20 \times (30 - 10) = 200$, total 400.
>
> Floor at 35: demand $Q_D = 50 - 35 = 15$, supply $Q_S = 35 - 10 = 25$, so 15 trade. The marginal buyer's value is $50 - 15 = 35$, so $\text{CS} = \tfrac12 \times 15 \times (50 - 35) = 112.5$. $\text{PS} = 35 \times 15 - \int_0^{15}(10 + q)\,dq = 525 - (150 + 112.5) = 262.5$. Total $375$, deadweight loss $400 - 375 = 25$. Check with Exercise 5: $b + c = 2$, $\tfrac12 \times 2 \times (20 - 15)^2 = 25$.

> **Solution 11.3**
>
> At \$20: $Q_D = 30$, $Q_S = 10$, so 10 trade (supply is the short side). The marginal buyer's value is $50 - 10 = 40$. $\text{CS} = \int_0^{10}(50 - q)\,dq - 20 \times 10 = (500 - 50) - 200 = 250$. $\text{PS} = 20 \times 10 - \int_0^{10}(10 + q)\,dq = 200 - 150 = 50$. Total 300, deadweight loss 100 (also $\tfrac12 \times 2 \times 10^2 = 100$).
>
> With random allocation among the 30 who want the good, the average willingness to pay is the average of $50 - q$ for $q$ from 0 to 30, namely $50 - 15 = 35$. Then $\text{CS} = 10 \times 35 - 200 = 150$, total surplus $150 + 50 = 200$, a loss of 200: twice as large.

> **Solution 11.4**
>
> Buyers pay $P_B$, sellers keep $P_B - 10$. Demand $Q = 50 - P_B$ and supply $Q = (P_B - 10) - 10 = P_B - 20$. Equating: $50 - P_B = P_B - 20$, so $P_B = 35$, $Q = 15$, sellers keep $25$ (supply price at 15 is $10 + 15 = 25$ ✓).
>
> The marginal buyer values the good at $50 - 15 = 35$, so $\text{CS} = \tfrac12 \times 15 \times (50 - 35) = 112.5$. $\text{PS} = \tfrac12 \times 15 \times (25 - 10) = 112.5$. Revenue $10 \times 15 = 150$. Welfare $112.5 + 112.5 + 150 = 375$, deadweight loss $400 - 375 = 25$ (also $\tfrac12 \times 10 \times 5 = 25$).
>
> Buyers pay 5 more than \$30 and sellers get 5 less: each bears half, because the slopes are equal.

> **Solution 11.5**
>
> The quantity is $Q^\ast = (a - c_0)/(b + c)$. Total surplus up to $Q$ is $W(Q) = \int_0^Q [(a - c_0) - (b + c)q]\,dq = (a - c_0)Q - \tfrac12(b + c)Q^2$. Writing $a - c_0 = (b + c)Q^\ast$ gives $W(Q) = (b + c)\big(Q^\ast Q - \tfrac12 Q^2\big)$. Then
>
> $W(Q^\ast) - W(Q) = (b + c)\Big(\tfrac12 Q^{\ast 2} - Q^\ast Q + \tfrac12 Q^2\Big) = \tfrac12 (b + c)(Q^\ast - Q)^2 . \quad ∎$
>
> For Exercise 2: $b = c = 1$, $Q^\ast = 20$, $Q = 15$: $\tfrac12 \times 2 \times 25 = 25$, which matches Solution 11.2.

> **Solution 11.6**
>
> (a) With the tax the marginal buyer's value exceeds the marginal seller's cost by $t$: $(a - bQ) - (c_0 + cQ) = t$. So $(b + c)Q = a - c_0 - t$ and $Q_t = Q^\ast - t/(b + c)$. Quantity falls by $t/(b + c)$.
>
> (b) The buyers' price is $a - bQ_t = a - bQ^\ast + bt/(b + c) = P^\ast + \tfrac{b}{b + c}t$. So buyers pay the fraction $b/(b + c)$ of the tax and sellers (whose price falls by $t - \tfrac{b}{b+c}t = \tfrac{c}{b+c}t$) pay $c/(b + c)$.
>
> (c) The loss is the triangle with height $t$ and base $\Delta Q = t/(b + c)$: $\tfrac12 t \cdot \tfrac{t}{b + c} = \tfrac{t^2}{2(b + c)}$. (It also follows from Exercise 5 by putting $Q^\ast - Q = t/(b + c)$.) ∎
>
> Check with Exercise 4: $b = c = 1$ and $t = 10$ give $100/4 = 25$ ✓, and buyers' share $1/2$ ✓.

> **Solution 11.7**
>
> (a) $12 - 2P = 3P - 3$ gives $P = 3$, $Q = 6$. In inverse form demand is $P = 6 - Q/2$ and supply is $P = 1 + Q/3$.
>
> (b) At 5: $Q_D = 2$ and $Q_S = 12$, so the government buys $12 - 2 = 10$.
>
> (c) Before: $\text{CS} = \tfrac12 \times 6 \times (6 - 3) = 9$. After: 2 units sell and the marginal buyer values the good at $6 - 1 = 5$, so $\text{CS} = \tfrac12 \times 2 \times (6 - 5) = 1$. Change: $-8$.
>
> (d) Before: $\text{PS} = \tfrac12 \times 6 \times (3 - 1) = 6$. After: farmers sell 12 units at 5 and the supply curve at 12 is $1 + 4 = 5$, so $\text{PS} = \tfrac12 \times 12 \times (5 - 1) = 24$. Change: $+18$.
>
> (e) Cost: $5 \times 10 = 50$.
>
> (f) $-8 + 18 - 50 = -40$. The farmers gain 18 and society loses 40 in total, a net loss of 40 for a gain of 18.

> **Solution 11.8**
>
> Consumers pay $P_B$, farmers receive $P_B + 2$. Demand $Q = 12 - 2P_B$, supply $Q = 3(P_B + 2) - 3 = 3P_B + 3$. Equating: $12 - 2P_B = 3P_B + 3$, so $P_B = 9/5 = 1.8$ and $Q = 12 - 3.6 = 8.4$. Farmers receive 3.8.
>
> Cost: $2 \times 8.4 = 16.8$.
>
> $\text{CS} = \tfrac12 \times 8.4 \times (6 - 1.8) = 17.64$, so $\Delta \text{CS} = 17.64 - 9 = +8.64$. $\text{PS} = \tfrac12 \times 8.4 \times (3.8 - 1) = 11.76$, so $\Delta \text{PS} = 11.76 - 6 = +5.76$.
>
> Net: $8.64 + 5.76 - 16.8 = -2.4$. Check as a triangle: $\tfrac12 \times 2 \times (8.4 - 6) = 2.4$ ✓.
>
> Comparison: under the support price the farmers gain 18 at a net loss of 40 (45 cents of farmer gain per dollar of loss); under the subsidy they gain 5.76 at a net loss of 2.4 (\$2.40 of gain per dollar of loss). The subsidy transfers less but wastes much less per dollar transferred: consumers also gain, and no grain is bought that nobody wants. (A subsidy of larger size would transfer more; its loss grows with the square of the wedge.)

> **Solution 11.9**
>
> At $Q = 10$: the marginal buyer pays $D(10) = 40$ and marginal cost is $S(10) = 20$. A licence is worth $40 - 20 = 20$ per unit, and the total rent is $20 \times 10 = 200$.
>
> $\text{CS} = \tfrac12 \times 10 \times (50 - 40) = 50$. Seller-side surplus: $40 \times 10 - \int_0^{10}(10 + q)\,dq = 400 - 150 = 250$, of which 200 is licence rent and 50 is ordinary producer surplus (the triangle between supply and \$20). Total $50 + 250 = 300$, deadweight loss $400 - 300 = 100$.
>
> A tax of \$20 gives the same quantity (the wedge $D - S$ equals 20 at $Q = 10$): its loss is $t^2/(2(b + c)) = 400/4 = 100$ and its revenue $20 \times 10 = 200$, the same as the rent.

> **Solution 11.10**
>
> Profit per licence: $106.25/10 = 10.625$. At 5%, the price is $10.625/0.05 = 212.5$. At 4% it is $10.625/0.04 = 265.625$. A lower interest rate raises the value of a permanent income stream.
>
> With free entry the supply returns to \$10, price falls to 10 and profit to zero, so licences become worthless. Consumer surplus rises from 168.75 to 300 (a gain of 131.25). Producers lose 106.25 per period, the licence owners' loss. Total surplus rises by 25 per period, the deadweight loss. Check: $131.25 - 106.25 = 25$.

> **Solution 11.11**
>
> Market M: $\text{CS} = 96$. $|\varepsilon_D| = (\text{slope of } Q_D \text{ in } P) \times P/Q = 3 \times 12/24 = 1.5$.
>
> Second demand: $\text{CS} = \tfrac12 \times 24 \times (16 - 12) = 48$. Writing it as $Q = 96 - 6P$, $|\varepsilon_D| = 6 \times 12/24 = 3$.
>
> Tax of \$5, using $t^2/(2(b + c))$: for M, $b + c = 5/6$ and the loss is $25/(5/3) = 15$ with buyers' share $b/(b + c) = 2/5$. For the second, $b = 1/6$, $b + c = 2/3$, loss $25/(4/3) = 18.75$, buyers' share $(1/6)/(2/3) = 1/4$.
>
> The second demand is more elastic: its consumer surplus is half as large, buyers escape more of the tax (they bear 1/4 instead of 2/5), and the deadweight loss is larger because quantity responds more. This is the lecture's inverse relation between elasticity and surplus, plus the tax result.

> **Solution 11.12**
>
> (a) Autarky: $4 - P = P$, so $P = 2$, $Q = 2$; $\text{CS} = \tfrac12 \times 2 \times 2 = 2$ and $\text{PS} = \tfrac12 \times 2 \times 2 = 2$. Free trade at \$1: $Q_D = 3$, $Q_S = 1$, imports 2. $\text{CS} = \tfrac12 \times 3 \times 3 = 4.5$, $\text{PS} = \tfrac12 \times 1 \times 1 = 0.5$. Consumers gain 2.5, producers lose 1.5, the total gain is 1 (the triangle $\tfrac12 \times 2 \times 1$).
>
> (b) Prohibitive tariff of 1: domestic price 2, back to autarky ($Q = 2$, all produced at home), $W = 2 + 2 = 4$. Loss relative to free trade ($W = 5$): $1$. By pieces: the extra unit produced at home instead of imported is a production distortion $\tfrac12 \times 1 \times 1 = 0.5$, and the unit consumers give up is a consumption distortion $\tfrac12 \times 1 \times 1 = 0.5$.
>
> (c) The consumption tax of 1 makes consumers pay 2 and buy 2. Producers still get the world price 1 and produce 1, so imports are $2 - 1 = 1$. Revenue is $1 \times 2 = 2$, rebated to producers. Producers' surplus plus rebate: $0.5 + 2 = 2.5$, which exceeds their autarky surplus of 2 by 0.5. Welfare is $\text{CS} + \text{PS} + \text{revenue} = 2 + 0.5 + 2 = 4.5$, so the loss relative to free trade is $5 - 4.5 = 0.5$ (the consumption distortion alone).
>
> The consumption tax is more efficient (0.5 versus 1): it gives producers at least as much as the tariff does (2.5 against 2) but without distorting production, so the extra bushel is imported at the lower world cost instead of produced at home.

> **Solution 11.13**
>
> (a) $\text{MRS}_A = y_A/x_A$ and $\text{MRS}_B = y_B/x_B$.
>
> (b) Equal MRS with $x_B = 6 - x_A$ and $y_B = 12 - y_A$: $y_A/x_A = (12 - y_A)/(6 - x_A)$, so $y_A(6 - x_A) = x_A(12 - y_A)$, i.e. $6y_A = 12x_A$ and $y_A = 2x_A$: the diagonal of the box.
>
> (c) With prices 1 and $p$: Ann spends half her income 6 on each good, $x_A = 3$ and $y_A = 3/p$. Bob has income $12p$ and $y_B = 6$, $x_B = 6p$. Market clearing for $x$: $3 + 6p = 6$, so $p = 1/2$, and then $y_A = 6$, $x_B = 3$. Allocation: Ann $(3, 6)$, Bob $(3, 6)$, with $U_A = U_B = 18$. Both MRS equal 2, which is $1/p$.
>
> (d) Ann $(2, 4)$ and Bob $(4, 8)$ lie on $y_A = 2x_A$ (since $4 = 2 \times 2$), so they are Pareto efficient. They are not the competitive equilibrium, which is $(3, 6)$ each. They are a Pareto improvement over the endowment, where both have utility 0: now $U_A = 8$ and $U_B = 32$. The allocation is efficient yet unequal; efficiency does not choose between $(3, 6)/(3, 6)$ and this one.

> **Solution 11.14**
>
> (a) The marginal cost of supplying the 150th apple, which is the quantity demanded at 75 cents, is 75 cents (the store's cost). Efficiency requires price equal to marginal cost, so 75 cents. The price should not differ by seller, because buyers can substitute freely between the two sources: a lower orchard price would just send everyone there.
>
> (b) The orchard supplies 50 units at cost 25 cents and receives 75: $50 \times (75 - 25) = 2500$ cents, or \$25 a day.
>
> (c) At 25 cents the store will not supply anything (its cost is 75), so at most 50 apples are available, while demand at 25 cents exceeds the 150 demanded at 75 cents. The apples numbered 51 to 150 each have a willingness to pay of at least 75 cents and cost 75 cents to bring in, so each of those trades makes buyers better off (strictly, for all but the last, since demand slopes down) and none occurs. That is a deadweight loss. The orchard also earns nothing above its cost, and the apples go to whoever reaches the orchard first.

> **Solution 11.15**
>
> By the formula of Section 11.4, trading 0.1 units too few costs $\tfrac{5}{12} \times 0.1^2 = 1/240 \approx 0.0042$. For a \$1 tax, $\text{DWL} = \tfrac35 \times 1^2 = 0.6$, and revenue is $1 \times (24 - 1.2) = 22.8$. The loss is $0.6/22.8 = 1/38$, about 2.6% of the revenue.
>
> The loss is second order because at the efficient quantity the marginal buyer and seller are indifferent. The first units removed cost almost nothing, since $D - S$ is close to zero there. The cost per unit removed rises in proportion to how far you have gone, which makes the total quadratic. The same fact shows that the first dollars of tax are cheap in lost surplus per dollar raised, and the later ones expensive.

> **Solution 11.16**
>
> Equilibrium: $24 - L = 6 + L/2$, so $L = 12$ and $W = 12$. At the minimum wage of 15: demand $L = 24 - 15 = 9$; supply $15 = 6 + L/2$ gives $L = 18$. Employment is the short side, 9 thousand, so 9 thousand more people want jobs than there are.
>
> Firms: before $\tfrac12 \times 12 \times (24 - 12) = 72$, after $\tfrac12 \times 9 \times (24 - 15) = 40.5$. Workers: before $\tfrac12 \times 12 \times (12 - 6) = 36$. After: the wage bill $15 \times 9 = 135$ minus the cost of supplying 9 thousand workers, $\int_0^9 (6 + L/2)\,dL = 54 + 20.25 = 74.25$, which gives $60.75$. So firms lose 31.5, workers gain 24.75, and the total falls from 108 to 101.25. The deadweight loss is $6.75$ (surpluses are in thousands of dollars per hour, since $L$ is in thousands of workers and $W$ in dollars per hour), matching the triangle $\tfrac12 \times 3 \times (15 - 10.5) = 6.75$ with $D(9) = 15$ and $S(9) = 10.5$.
>
> The result assumes the jobs go to the workers who value working least (those with the lowest reservation wage). If jobs went to other workers, or time were wasted in the search, the loss would be bigger.

## 11.12 Summary

Surplus turns "is it good?" into arithmetic on areas. Consumer surplus is the area under demand and above price, the sum over buyers of willingness to pay minus price. Producer surplus is the area above supply (marginal cost) and below price, which is profit in the long run. Their sum, total surplus, depends only on the *quantity* traded, because the price merely moves money between the two sides.

The competitive equilibrium maximizes total surplus because every trade up to that quantity is worth more to the buyer than it costs the seller and every trade beyond it is not. Departures cost a deadweight loss, a triangle that grows with the square of the distance from the equilibrium. Price floors, price ceilings, taxes, subsidies and quotas are all distortions of the quantity, and each can be analysed by the same three questions: who gains, who loses, and what disappears.

- Consumer surplus: $\int_0^Q [D(q) - P]\,dq$. Producer surplus: $\int_0^Q [P - S(q)]\,dq$. Welfare: $\int_0^Q [D(q) - S(q)]\,dq$.
- Equilibrium maximizes welfare; the marginal buyer and seller earn zero surplus.
- For linear curves the deadweight loss from a quantity shortfall is $\tfrac12(b + c)(\Delta Q)^2$, and from a per-unit tax or subsidy $t^2/(2(b + c))$.
- Price controls: the short side determines the quantity, and a binding control always destroys surplus.
- Tax incidence falls more on the less elastic side: buyers' share $b/(b + c)$.
- Quotas and licences create rents; their capitalised value is paid by new entrants.
- In an exchange economy, the competitive outcome is Pareto efficient, but efficiency alone does not select a fair distribution.
- Surplus analysis assumes that dollars are comparable across people, that rationing is efficient, and that the market is otherwise competitive. Equity is a separate question.

## Sources

Course materials (MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/):

- Lecture 13, Principles of Welfare Economics: video transcript and figure handout (consumer surplus, producer surplus, social welfare, deadweight loss, the minimum wage, taxicab medallions and occupational licensing).
- Recitation 8 notes: price ceiling and price floor surplus tables.
- Problem Set 6 (Question 1, apples and marginal cost; Question 3, Moldavian barley) and its solutions; Exercises 12 and 14 are adapted from them. The solution video for Problem Set 6 Question 4 supplied the specific-tax-on-a-monopolist discussion in Section 11.6.
- Midterm 2 (2007), Questions 4 and 6, and solutions: Exercises 7 and 8 are adapted from the corn price-support question, and Section 11.9 follows the structure of the Ann and Bob exchange economy question. All numbers in the worked examples and the exercises are the author's own, except those the lecture states.

Supplementary reading (not part of the lecture video): Rittenberg and Tregarthen, *Principles of Microeconomics*, Chapter 6 (Markets, Maximizers, and Efficiency), the course's assigned textbook: the efficiency condition, property rights, market failure and the separation of efficiency from equity.
