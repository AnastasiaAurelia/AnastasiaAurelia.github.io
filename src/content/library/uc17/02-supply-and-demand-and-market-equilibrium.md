## 2.1 Why did the price move?

The price of pork goes up. A reporter asks you why. Did people suddenly want more pork, or did pork become harder to produce? Both stories are plausible, and both end with a higher price. Yet they call for opposite reactions: a farmer who believes the first story expands production, and one who believes the second story does not. Lecture 2 of 14.01SC sets out to show that the *price alone* cannot answer the question, and that the price together with the *quantity* sold can.

To see how, we need a machine that turns a story about the world (a drought, a new tax, a change in taste) into a prediction about price and quantity. That machine is the **supply and demand model**. Chapter 1 explained why economists build simple models and why every curve in them carries the clause *ceteris paribus*, all other things unchanged. This chapter puts the first and most useful model to work.

The chapter has four movements.

- We build the two curves and the idea of **equilibrium** (Sections 2.2 to 2.5).
- We solve linear versions by algebra, using the apple juice and steel problems of Problem Set 1 (2.6).
- We **shock** the equilibrium, to see how price and quantity respond when something changes (2.7).
- We let the government interfere, with price ceilings, price floors and taxes, and measure what that costs (2.8 to 2.11).

A word about the paradox that opens the model's history. In Lecture 1 the course credits Adam Smith, in *The Wealth of Nations* (1776), with the first serious statement of supply and demand. Smith asked why water, which we cannot live without, is almost free, while diamonds, which we can live without, are astronomically expensive. The answer that the lecture gives is that the paradox looks at demand alone. Demand for water is far larger than demand for diamonds, but the supply of water is larger still, so the price ends up low. Price is the outcome of *two* forces. Keep that in mind: it is the reason that every explanation in this chapter needs both curves.

## 2.2 What kind of market does the model describe?

Before drawing a curve, we must say what the curve is a curve *of*. The recitation notes for the first week list four conditions for a **competitive market**. The supply and demand model is the right tool only when they roughly hold.

- Buyers and sellers are **price takers**. No single buyer or seller can move the price by what they do alone. A farmer selling one truckload of corn to a world market cannot change the price of corn.
- The good is **non-differentiated**: one unit is indistinguishable from the next, so a buyer cares only about price.
- Information is **symmetric**: everyone knows the same things about the good.
- There are **no transaction costs**: buying and selling carry no hidden extra costs.

Real markets break each condition a little. Brands differ (the recitation's examples ask why a specific laptop brand has more elastic demand than laptops in general), buyers know less than sellers about used cars, and trading costs time. The model is not a photograph. It is the first approximation, and later chapters relax these conditions one by one: monopoly and oligopoly drop price-taking, and the chapters on uncertainty drop symmetric information. Keep the four conditions in view as a list of what has been *assumed away*.

The lecture adds a second simplification that you should note now. When the price of beef changes the market for pork, the pork market could in turn feed back on beef, and then on restaurants and cinemas. Economists call the study of all those feedbacks **general equilibrium**, and the course sets it aside as too complicated at this stage. We do the same: one market at a time, with everything outside it taken as given. This is called **partial equilibrium** analysis.

## 2.3 Demand

### The problem demand solves

A firm that must decide how much to produce, a government that must decide how to tax, and a consumer who watches prices all need to know the same thing: *how much of this good will people buy at each possible price?* The answer is a relationship, not a single number.

### Intuition and definition

Think of every potential buyer as holding a private number: the most they would pay for one unit of the good. Raise the price, and buyers whose number lies below it drop out. Lecture 2 puts it this way: the demand curve is a **willingness to pay** curve, and each point on it shows the price consumers are willing to pay for that quantity.

> **Definition.** The **quantity demanded** $Q_D$ is the amount of a good buyers want to purchase at a given price, other things unchanged. The **demand curve** is the graph of $Q_D$ against the price $P$. The **law of demand** says it slopes downward: a higher price means a smaller quantity demanded.

Two notation points save a great deal of confusion. First, economists draw *price on the vertical axis and quantity on the horizontal axis*, even though $Q_D$ is the function and $P$ the input. This is historical habit; the curve is the same set of points either way. Second, writing the relationship as a function, the recitation notes use $Q_D = D(P)$ with $dQ_D/dP < 0$ (the derivative symbol just means "the change in $Q_D$ per unit change in $P$"; it is negative for a downward-sloping curve). The inverse, $P$ as a function of $Q_D$, is called the **inverse demand curve**, and it is the form you read off the graph. For example, if $Q_D = 20 - 2P$, then solving for $P$ gives $P = 10 - \tfrac12 Q_D$.

The analogy that helps here is a queue of bidders at an auction: sort them from highest to lowest willingness to pay, and the demand curve is the line through their bids. Where the analogy fails: a real demand curve is the sum of many people's behaviour at a *posted* price, not the record of a bidding war, and it describes what people would do at each price, including prices that are never actually charged.

### What else moves demand

The price of the good itself is only one input to what people buy. The recitation lists the others: **income** $I$, **tastes**, the prices of **substitutes** (goods that can replace this one) and of **complements** (goods used together with it). The lecture's example is pork. Beef is a substitute, so if the price of beef rises, people switch toward pork and demand for pork rises. The lecture is careful to note the key logic: the substitute's *price* changed, not the price of pork itself.

This produces the most important distinction in the chapter.

> **Key idea: movement along a curve versus shift of the curve**
>
> A change in the **price of the good itself** moves you *along* a fixed demand curve; economists call this a change in the **quantity demanded**. A change in anything else (income, tastes, prices of related goods) *shifts* the whole curve; economists call this a change in **demand**.

A worked example from the recitation notes makes the point numerically.

> **Worked example 2.1: a demand curve for pork that depends on income and beef**
>
> Suppose the quantity of pork demanded is $Q_D = 7 - 2P + 3I + P_{\text{beef}}$, where $I$ is income and $P_{\text{beef}}$ is the price of beef. The coefficient $-2$ is negative because the own price lowers demand; the coefficient $+1$ on $P_{\text{beef}}$ is positive because beef is a substitute; the $+3$ on income says pork is demanded more as income rises.
>
> Fix $I = 4$ and $P_{\text{beef}} = 1$. Then $Q_D = 7 - 2P + 12 + 1 = 20 - 2P$. Solving for $P$: $2P = 20 - Q_D$, so $P = 10 - \tfrac12 Q_D$. This is a line with price intercept 10 and quantity intercept 20.
>
> Now let beef become more expensive: $P_{\text{beef}} = 3$. Then $Q_D = 7 - 2P + 12 + 3 = 22 - 2P$, and $P = 11 - \tfrac12 Q_D$. At every price, buyers now want 2 more units, so the line has shifted right by 2 (equivalently, up by 1).
>
> Instead let income fall to $I = 2$ with $P_{\text{beef}} = 1$. Then $Q_D = 7 - 2P + 6 + 1 = 14 - 2P$ and $P = 7 - \tfrac12 Q_D$. At every price, buyers want 6 fewer units: a shift left.
>
> Check at $P = 4$: the three curves give $12$, $14$ and $6$ units. Only the *non-price* variables differ, so only those moved the curve.

### From individuals to the market

The demand curve in a market is the sum of the demands of all buyers at each price: $Q_M = \sum_i Q_i$. Because we add *quantities* at each fixed price, this is called **horizontal summation**.

> **Worked example 2.2: adding two buyers**
>
> Buyer 1 has $Q_1 = \max(0,\ 10 - 2P)$ and buyer 2 has $Q_2 = \max(0,\ 8 - P)$. The $\max(0, \cdot)$ records that nobody buys a negative amount: buyer 1 drops out at $P = 5$ and buyer 2 at $P = 8$.
>
> For $P \le 5$ both are in the market: $Q_M = (10 - 2P) + (8 - P) = 18 - 3P$. At $P = 3$ this gives $9$, matching $4 + 5$. For $5 < P \le 8$ only buyer 2 remains: $Q_M = 8 - P$. At $P = 6$ that is $2$. At the switch point $P = 5$, both formulas give $3$, so the market demand curve is continuous but has a kink, and is steeper above the kink in the price-quantity picture.

## 2.4 Supply

### The problem supply solves

On the other side of the market are the people who make or sell the good. They too respond to the price, and the economy cannot be understood without knowing how.

### Intuition and definition

The lecture describes the supply curve as the willingness of producers to supply the good: how much they have to charge for a given quantity. Because it is typically more expensive to produce additional units (the cheapest sources are used first), producers will supply more only at a higher price. The cost story behind the curve gets a full treatment later in the course; the lecture promises that firms' profit-maximizing choices will determine the supply curve, just as consumer theory will determine demand. For now, take the curve as a given piece of information.

> **Definition.** The **quantity supplied** $Q_S$ is the amount that producers are willing to sell at a given price, other things unchanged. The **supply curve** graphs $Q_S$ against $P$. The **law of supply** says it slopes upward: $dQ_S/dP > 0$. The **inverse supply curve** is the price as a function of quantity.

A useful way to read the inverse supply curve is as a *minimum acceptable price*: the price at which the seller is just willing to provide the $Q$-th unit. In the apple juice example below, $Q_S = 10P_J - 5P_A$ means the first unit is available once the price reaches $0.5$ when apples cost $1$ (the quantity supplied is zero at $P_J = 0.5$). We treat that minimum price as the marginal cost view of supply: Chapter 8 derives marginal cost and Chapter 9 derives the supply curve from profit maximization.

### Where the supply curve comes from: a first look

The lecture defers the derivation, but the logic is short enough to preview. A competitive producer takes the price $P$ as given. Producing one more unit adds revenue $P$ and adds cost equal to the **marginal cost** $MC(Q) = dC/dQ$. As long as $P > MC$ the extra unit adds profit, and once $MC$ exceeds $P$ it loses money, so the producer expands output until $P = MC(Q)$. Because marginal cost rises with output (cheapest sources are used first), this rule reads off a rising curve: the inverse supply curve is the marginal cost curve.

> **Worked example (supply from marginal cost).** Suppose the apple juice industry's total cost, with apples at $P_A = 1$, is $C(Q) = 0.05Q^2 + 0.5Q$. Then $MC(Q) = 0.1Q + 0.5$. Setting $P_J = MC(Q)$ gives $P_J = 0.1Q + 0.5$, so $Q_S = 10P_J - 5$, exactly the supply curve used in Section 2.6. At the equilibrium price $P_J = 6.2$ this gives $Q_S = 57$, and marginal cost of the 57th unit is $0.1 \cdot 57 + 0.5 = 6.2$. A rise in the apple price raises the cost of every unit, shifts $MC$ up, and so shifts supply up and to the left, as described below.

Chapter 9 completes the argument, including the shutdown condition that makes supply zero at low prices.

### What moves supply

The recitation lists two additional supply variables: **input prices** and **technology**. A poor harvest raises the price of apples, which are an input into apple juice, so producers need a higher price to supply any given quantity: the curve shifts up and to the left. A better technology lowers cost, and the curve shifts down and to the right. The same distinction as for demand applies: a change in the good's own price moves along the supply curve (change in **quantity supplied**); a change in anything else shifts it (change in **supply**).

The lecture illustrates with a drought that hits only pork: pigs become fewer, production becomes more expensive, and the supply curve shifts inward (equivalently, upward). The drought is deliberately limited to pork so that it does not also change beef and send feedback into the pork demand curve.

### One idea, two readings

You will often see "shift right" and "shift down" used for the same change in a supply curve. They describe the same movement from two angles: "right" says that at every price producers offer more, "down" says that each quantity is now available at a lower price. Use whichever helps, but not both in the same sentence.

## 2.5 Equilibrium

### The problem equilibrium solves

Demand and supply curves each say what one side would *like* to do. Buyers cannot buy what nobody sells, and sellers cannot sell what nobody buys. Equilibrium is the price at which the wishes of both sides can be carried out at once.

### Definition

> **Definition.** A **market equilibrium** is a price $P^\ast$ at which the quantity demanded equals the quantity supplied: $Q_D(P^\ast) = Q_S(P^\ast)$. The common quantity is the **equilibrium quantity** $Q^\ast$. Graphically, $(Q^\ast, P^\ast)$ is the intersection of the two curves.

The lecture's phrase is that at equilibrium suppliers and demanders are "jointly happy". The lecture then notes that this is a glib word: gas buyers are not happy to pay a higher price, but at that price both sides are *willing to make the deal*. Equilibrium means *no one has a reason to change what they are doing*: not that everyone is delighted with the price.

### Excess demand and excess supply

What happens at any other price? Take the recitation example.

> **Worked example 2.3: equilibrium and the pull toward it**
>
> Let $Q_D = 20 - 2P$ and $Q_S = 8 + 4P$. At equilibrium $20 - 2P^\ast = 8 + 4P^\ast$. Collect terms: $12 = 6P^\ast$, so $P^\ast = 2$. Then $Q^\ast = 20 - 4 = 16$ from demand, and $8 + 8 = 16$ from supply: the two agree, which is the check that the algebra is right.
>
> At $P = 1$ (below equilibrium): $Q_D = 18$ and $Q_S = 12$. There is **excess demand** of $18 - 12 = 6$: more is wanted than is offered.
>
> At $P = 3$ (above equilibrium): $Q_D = 14$ and $Q_S = 20$. There is **excess supply** of $20 - 14 = 6$.
>
> At $P = 4$: $Q_D = 12$, $Q_S = 24$, excess supply of $12$, twice as large, because we are twice as far from $P^\ast$.

> **Warning: a slip in the printed notes**
>
> The recitation notes print "$P^\ast = 12$" for this example. The equation $20 - 2P^\ast = 8 + 4P^\ast$ gives $12 = 6P^\ast$, so $P^\ast = 2$, and the notes' $Q^\ast = 16$ is consistent only with $P^\ast = 2$. The 12 appears to be the intermediate step $12 = 6P^\ast$. Always substitute back to check an equilibrium.

The standard story of why the economy tends toward equilibrium is this. When there is excess demand, some buyers cannot get the good; sellers see the queue and can charge more; the price rises, which both draws out more supply (move up the supply curve) and discourages some demand (move up the demand curve) until the two are equal. With excess supply, unsold goods push the price down. The lecture traces this path for the pork market: "producers say, if you want more, we're going to have to charge a higher price", and buyers respond by wanting a bit less at the higher price.

Two honest cautions about the story. First, it describes a tendency, and the model says nothing about *how fast* it operates. Second, it requires that the price is free to move. Sections 2.8 and 2.9 study what happens when the law forbids it.

<!-- visual:f2-1 -->

Figure f2-1 draws the apple juice market we solve in the next section. The downward line is demand, the upward line is supply, and the dot is equilibrium. Look at the two horizontal gaps between the curves at a price of 5 and at a price of 7 (a horizontal gap is a difference in quantity at one price): the gap below equilibrium is excess demand, the gap above is excess supply, and each shrinks to nothing as the price approaches $P^\ast$.

## 2.6 Solving linear markets

### From pictures to equations

Pictures give direction, but exam questions and policy work need numbers. The simplest numbers come from **linear** curves. Write demand and supply as

$$
Q_D = a - bP, \qquad Q_S = c + dP,
$$

where $a$ and $c$ are the **intercepts** (the quantities at price zero; $c$ can be negative) and $b > 0$ and $d > 0$ are the **slopes** measured as quantity per unit of price. The signs of $b$ and $d$ encode the laws of demand and supply. Because $b + d > 0$ there is exactly one price at which the two lines cross. For the result to describe a real market we also want $P^\ast > 0$ and $Q^\ast > 0$ (a negative price or quantity means the model's straight lines have been pushed past the range where they make sense); this holds in every example below. Setting $Q_D = Q_S$:

$$
\begin{aligned}
a - bP^\ast &= c + dP^\ast \\
a - c &= (b + d)P^\ast \\
P^\ast &= \frac{a - c}{b + d}.
\end{aligned}
$$

To find the quantity, put $P^\ast$ back into supply:

$$
Q^\ast = c + d\,\frac{a - c}{b + d} = \frac{c(b + d) + d(a - c)}{b + d} = \frac{ad + bc}{b + d}.
$$

Sanity check with Example 2.3: $a = 20$, $b = 2$, $c = 8$, $d = 4$. Then $P^\ast = 12/6 = 2$ and $Q^\ast = (80 + 16)/6 = 16$. It matches.

### The apple juice market

Problem Set 1, Problem 3 gives the supply of apple juice as $Q_S = 10P_J - 5P_A$ and the demand as $Q_D = 100 - 15P_J + 10P_T$. The subscripts name the goods: $J$ is apple juice, $A$ is apples (an input, so it moves supply), and $T$ is tea (a substitute, so it moves demand). The problem says to treat the two other prices as given, and the course's problem-solving video warns that the problem "tries to trip you up" by including them. They are not unknowns. Once they are fixed, the system has only two unknowns, $P_J$ and $Q$.

> **Worked example 2.4: equilibrium in the apple juice market**
>
> Take $P_A = 1$ and $P_T = 5$. Then $Q_S = 10P_J - 5$ and $Q_D = 100 - 15P_J + 50 = 150 - 15P_J$.
>
> Set them equal: $10P_J - 5 = 150 - 15P_J$, so $25P_J = 155$ and $P_J^\ast = 6.2$.
>
> Substitute into supply: $Q^\ast = 62 - 5 = 57$. Check with demand: $150 - 93 = 57$. The market clears at \$6.20 and 57 units.
>
> In the notation above, $a = 150$, $b = 15$, $c = -5$, $d = 10$, so $P^\ast = 155/25 = 6.2$ and $Q^\ast = (1500 - 75)/25 = 57$.

The intercepts of Figure f2-1 follow from the same equations. Demand reaches zero at $P_J = 150/15 = 10$ and supply reaches zero at $P_J = 0.5$, so the picture runs from a high price of 10 down to a price of 0.5 at which supply vanishes, with the intersection at $(57,\ 6.2)$.

### Reading the curves from data: the steel problem

Sometimes we do not receive equations, only one observed point and some estimates of how responsive the market is. Problem 4 of the same problem set does this for steel. The responsiveness measure is the **own-price elasticity**, which Chapter 3 studies carefully. Here we only need its definition for a straight line: the elasticity of demand at a point is $E_D = \dfrac{dQ_D}{dP}\cdot\dfrac{P}{Q} = -b\,\dfrac{P}{Q}$, and the elasticity of supply is $E_S = d\,\dfrac{P}{Q}$. It is the percentage change in quantity per percentage change in price, evaluated at the observed point.

> **Worked example 2.5: building the steel market from one point and two elasticities**
>
> Last year steel sold at $P = 20$ dollars per ton with $Q = 100$ million tons. Estimated elasticities are $-0.25$ (demand) and $0.5$ (supply). Assume both curves are linear.
>
> Demand: $-b \cdot \tfrac{20}{100} = -0.25$, so $b = 1.25$. The curve passes through $(100, 20)$: $100 = a - 1.25 \cdot 20$, so $a = 125$ and $Q_D = 125 - 1.25P$.
>
> Supply: $d \cdot \tfrac{20}{100} = 0.5$, so $d = 2.5$. Then $100 = c + 2.5 \cdot 20$, so $c = 50$ and $Q_S = 50 + 2.5P$.
>
> Check by solving: $125 - 1.25P = 50 + 2.5P$ gives $75 = 3.75P$, so $P = 20$ and $Q = 100$, as observed.
>
> This year the price is $P = 15$ and the quantity is $150$, with elasticities $-0.125$ and $0.25$. Demand: $b = 0.125 \cdot 150/15 = 1.25$ (same slope) and $a = 150 + 1.25 \cdot 15 = 168.75$. Supply: $d = 0.25 \cdot 150/15 = 2.5$ (same slope) and $c = 150 - 2.5 \cdot 15 = 112.5$. Check: $168.75 - 1.25P = 112.5 + 2.5P$ gives $56.25 = 3.75P$ and $P = 15$, $Q = 150$.
>
> Both slopes are unchanged, but both intercepts rose: demand shifted right by $168.75 - 125 = 43.75$ and supply shifted right by $112.5 - 50 = 62.5$. Supply moved more than demand, so the price fell (from 20 to 15) while the quantity rose. The solution to the problem set names possible causes: a demand shift could come from higher income, pricier substitutes, or higher demand for a steel-using product like cars; a supply shift from more firms or cheaper inputs.

Notice what the second half of this example shows: *two* curves moved at once, and the price fell. Observing only the new price and quantity, you can infer something about the relative size of the shifts, but you could never say how big either shift was without extra information, such as the elasticities. Section 2.7 makes that precise.

## 2.7 Shocks: how equilibrium responds to change

### The problem

The model earns its keep when something changes. A drought, a new tax, a rival's price cut: each is a **shock**, an event that moves one of the curves. **Comparative statics** is the method of comparing the equilibrium *before* the shock with the equilibrium *after* it. The word "statics" matters: we compare two resting points and do not follow the journey between them.

### The method in four steps

1. Identify the market and its two curves.
2. Ask which curve the shock moves. A change in a variable *other than the good's own price* moves a curve; ask whether it touches buyers (demand) or sellers (supply).
3. Ask in which direction. Does the curve shift right (more at each price) or left?
4. Read the new intersection, and say what happened to price and to quantity.

### A demand shock: the price of beef rises

The lecture's pork market starts at 220 million kilograms a year at \$3.00 per kilogram. (The lecture states plainly that these numbers are made up.) Beef becomes more expensive. Because beef is a substitute, demand for pork shifts out. If the price stayed at \$3.00, buyers would now want 232 million kilograms while producers still offer 220: an excess demand of 12.

The price cannot stay there. Sellers answer the extra demand by asking more, which moves them *up the supply curve*; buyers respond to the higher price by wanting a bit less, which moves them *back up the new demand curve*. They meet at the new equilibrium, \$3.50 and 228 million kilograms. Price and quantity both rose.

The lecture draws two lessons. Consumers never get the 232 they wanted at the old price, because the old price does not survive. And a shock in one market (beef) changed the *price* in another (pork), not only the quantity.

### A supply shock: mad pig disease

Now suppose a disease hits pigs. Producing pork is costlier, so the supply curve shifts inward (up). At the old price \$3.00, buyers still want 220 but producers will provide only 205: excess demand of 15. The new equilibrium in the lecture's figure is at \$3.55 and 215 million kilograms. The price rose by about the same amount as before, but the quantity *fell*. (The lecture's two figures are hand-drawn with made-up numbers, so their curves do not have exactly the same slopes; only the directions of the changes are the point.)

### The key inference

> **Key idea: price alone cannot identify the shock**
>
> A demand increase raises both price and quantity. A supply decrease raises price and lowers quantity. In the lecture's words, you cannot tell from a price increase whether it was a demand or a supply shift; you need both the price and the quantity.

<!-- visual:f2-2 -->

Figure f2-2 puts the two pork shocks next to each other. Notice in the left panel the new demand curve lies to the right of the old one and the dot moves up and to the right; in the right panel the supply curve lies to the left of the old one and the dot moves up and to the left. The price effect is the same; the quantity effect is opposite.

The full table of single shocks is worth knowing by heart, but only after you understand why each entry is true.

| Shock | Curve that moves | Equilibrium price | Equilibrium quantity |
|---|---|---|---|
| Demand increases | Demand shifts right | rises | rises |
| Demand decreases | Demand shifts left | falls | falls |
| Supply increases | Supply shifts right | falls | rises |
| Supply decreases | Supply shifts left | rises | falls |

### Two shocks at once

When a demand shift and a supply shift happen together, the effect on one of the two variables is certain and the effect on the other depends on which shift is larger. Demand up and supply up both push quantity up, so quantity rises for sure, but they push price in opposite directions, so the price effect is ambiguous. The steel example of Section 2.6 was exactly this case: both curves moved right, quantity rose, and the price fell because the supply shift was the bigger one. The course reuses this logic in its later child-labour application, where the net effect depends on which of the two shifts is larger.

### Linked markets

Shocks travel between markets. Problem Set 1 asks about textiles. If workers strike in Mexico, the supply of Mexican textiles shifts left: the price of Mexican textiles rises and the quantity falls. Chinese textiles are a substitute for Mexican ones, so buyers turn to China: the demand for Chinese textiles shifts right, and both price and quantity of Chinese textiles rise. The same event is a *supply* shock in one market and a *demand* shock in the other. Heat waves are simpler: an unexpected heat wave raises demand for ice cream (a demand shift right, price and quantity up). A price cap, by contrast, does not shift either curve at all, as Section 2.8 shows.

### The algebra of comparative statics

With linear curves the shock can be computed exactly. From Section 2.6, $P^\ast = (a - c)/(b + d)$ and $Q^\ast = (ad + bc)/(b + d)$. Changing the intercepts by $\Delta a$ and $\Delta c$ changes the equilibrium by

$$
\Delta P^\ast = \frac{\Delta a - \Delta c}{b + d}, \qquad \Delta Q^\ast = \frac{d\,\Delta a + b\,\Delta c}{b + d}.
$$

Read the formulas. A rightward demand shift of size $\Delta a > 0$ would, at the old price, create an excess demand of $\Delta a$. It does not all show up as extra quantity: the price rises by $\Delta a/(b + d)$, and the quantity rises by $d\,\Delta a/(b + d)$, which is the fraction $d/(b + d)$ of the shift. When supply responds little to price (small $d$), most of the shock is absorbed by the price; when supply responds a lot (large $d$), most of it shows up as quantity. Likewise a supply shift $\Delta c$ is shared, with the fraction $b/(b + d)$ appearing as quantity.

> **Worked example 2.6: the apple juice shocks of Problem Set 1**
>
> Baseline: $P_A = 1$, $P_T = 5$, so $a = 150$, $b = 15$, $c = -5$, $d = 10$, giving $P^\ast = 6.2$ and $Q^\ast = 57$. Here $b + d = 25$.
>
> **(b) A poor harvest raises apples to $P_A = 2$.** Apples are an input, so supply shifts: $c = -5P_A$ goes from $-5$ to $-10$, so $\Delta c = -5$. Demand is unchanged. Then $\Delta P^\ast = (0 - (-5))/25 = 0.2$ and $\Delta Q^\ast = (15 \cdot (-5))/25 = -3$. New equilibrium: $P = 6.4$, $Q = 54$. Direct check: $10P - 10 = 150 - 15P$ gives $25P = 160$, $P = 6.4$, $Q = 54$. Supply moved left, so price rose and quantity fell.
>
> **(c) Tea falls to $P_T = 3$.** Tea is a substitute, so demand shifts: $a = 100 + 10P_T$ goes from $150$ to $130$, so $\Delta a = -20$. Then $\Delta P^\ast = -20/25 = -0.8$ and $\Delta Q^\ast = 10 \cdot (-20)/25 = -8$. New equilibrium: $P = 5.4$, $Q = 49$. Direct check: $10P - 5 = 130 - 15P$ gives $25P = 135$, $P = 5.4$, $Q = 49$. Demand moved left, so both price and quantity fell.
>
> Both predictions match the direct solution, and the signs match the table above.

The lecture's own words on reading the result fit this example: the algebra and the graph must agree, and when they do not, one of them has an error. A good habit is to predict the *signs* from the graph first and use the algebra to confirm them.

<!-- visual:i2-1 -->

The interactive in Figure i2-1 lets you move the apple and tea prices and watch the curves, the equilibrium and the readouts $\Delta P^\ast$ and $\Delta Q^\ast$ change. Try to predict the signs of both changes before you release the slider.

## 2.8 Price controls: ceilings, floors and disequilibrium

### The problem

Governments rarely leave a price alone when it hurts someone politically: gasoline that is too expensive, wages that are too low, rents that strain tenants. The simplest instrument is a legal limit on the price. The supply and demand model predicts exactly what such a limit does.

### Definitions

> **Definition.** A **price ceiling** is a legal maximum price. A **price floor** is a legal minimum price. A control is **binding** when it prevents the market from reaching its equilibrium price: a ceiling below $P^\ast$, or a floor above $P^\ast$.

The lecture's cleanest statement of the second half is the *non-binding* case. If the minimum wage were set below the equilibrium wage, nothing would happen: markets are "very robust", in the lecture's phrase, and if they can undo an intervention, they will. The textbook says the same about a ceiling set above the equilibrium price: the price simply settles below the legal maximum, and the law has no effect.

### Disequilibrium and the short-side rule

When a control binds, price cannot adjust, so $Q_D \ne Q_S$ and the market is in **disequilibrium**. The lecture is careful: this is not chaos. The market still produces an outcome; but the outcome is set by "the constrained party". The rule is:

> **Key idea: the short-side rule**
>
> When $Q_D \ne Q_S$ at a controlled price, the quantity actually traded is the *smaller* of the two: $Q_{\text{traded}} = \min(Q_D, Q_S)$. No one can be forced to buy more than they wish or to sell more than they wish, so the short side of the market decides.

A ceiling below $P^\ast$ gives $Q_D > Q_S$: **excess demand**, also called a **shortage**, and the quantity traded is $Q_S$. A floor above $P^\ast$ gives $Q_S > Q_D$: **excess supply**, also called a **surplus**, and the quantity traded is $Q_D$.

> **Worked example 2.7: a ceiling on apple juice**
>
> With $P_A = 1$ and $P_T = 5$ the equilibrium is $(57,\ 6.2)$. Problem Set 1, Problem 3(d), imposes a ceiling of $P_J = 5$. It is below $6.2$, so it binds.
>
> At $P_J = 5$: $Q_S = 10 \cdot 5 - 5 = 45$ and $Q_D = 150 - 15 \cdot 5 = 75$. The excess demand is $75 - 45 = 30$. The quantity traded is $\min(75, 45) = 45$, which is *less* than the 57 traded before the control.
>
> The course's problem-solving video warns about a common mistake here: students find $Q_S$ and $Q_D$ and stop. The question asks for their *difference*, the 30 units of unmet demand.
>
> With a ceiling of $7$ instead, which is above $6.2$, the market simply sells at $6.2$ and the ceiling changes nothing.

Now apply the same logic to a floor.

> **Worked example 2.8: a floor on apple juice**
>
> Suppose the government sets a minimum price $P_J = 7$ in the same market. At $7$: $Q_S = 70 - 5 = 65$ and $Q_D = 150 - 105 = 45$. The surplus is $65 - 45 = 20$ and the traded quantity is $\min(65, 45) = 45$. Producers want to sell 20 units that no one will buy at that price.

### What happens to the surplus or shortage

Controls rarely arrive alone, because the unmet side of the market has an incentive to find a way around them. For a floor, governments often buy up the surplus, or limit production, which costs tax revenue. For a ceiling, the Rittenberg and Tregarthen textbook notes that at the controlled price some buyers are "willing and able to pay" more, and that this typically produces side payments (large deposits, forced purchases of unwanted items, simple bribes) so that some renters end up paying *more* than without the control. Reading across at the traded quantity makes this concrete. In the apple juice ceiling, the 45th unit is worth up to $P$ with $150 - 15P = 45$, so $P = 7$ to the marginal buyer. Buyers who would pay \$7 can legally pay only \$5, so there is room for an under-the-table payment of up to \$2 per unit.

<!-- visual:f2-3 -->

Figure f2-3 shows the ceiling (left) and the floor (right) in the apple juice market. In each panel the horizontal gap between the curves at the controlled price is the shortage or the surplus. Notice the second, narrower triangle between the two curves that runs from the traded quantity to the old equilibrium quantity: it is the subject of the next section.

## 2.9 What controls cost: efficiency loss, allocation and equity

### Two costs and a benefit

The lecture sorts the effects of a binding control into two costs and one benefit. It stresses that this is a preview of ideas made precise later in the course (Chapter 11 does so).

**Cost 1: the efficiency loss.** In economics, an outcome is **efficient** when every trade that would make both parties better off is made. An **efficiency loss** (also called a welfare loss or deadweight loss) is the value of the trades that *could* have happened but do not. In the apple juice ceiling, units 46 through 57 are not traded. At unit 46 the marginal buyer would pay up to $(150 - 46)/15 \approx 6.93$ and the marginal seller would accept $(46 + 5)/10 = 5.1$: a trade that leaves both better off, and the law prevents it.

**Cost 2: allocation inefficiency.** In a free market, price decides *who gets* the good: those who are willing to pay the most are the ones who buy. A binding ceiling removes that sorting job, but the 45 units still have to go to somebody, so some other mechanism takes over. The lecture's example is the 1970s gasoline shortage, when people queued for hours. This is the "wait mechanism" instead of the price mechanism. It is a source of waste in itself: people who might have been working at a wage they were happy to earn sat in line instead, which is a trade not made; cars idling in line burned fuel, which the lecture calls a direct "mechanical" waste. Worse, queuing does not guarantee that the people who value the good most receive it, only that those who are able to wait do. The lecture says, you cannot escape the problem that the good has to be allocated somehow, and if the price does not do it, "some other, more inefficient mechanism will arise".

**The benefit: equity.** The reason governments do this is **equity**, meaning fairness. A minimum wage means workers get paid more; a gas cap means consumers pay less. The lecture notes that economists tend to downplay equity because it is a judgement, but it is the real benefit of the policy, and the trade-off between efficiency and equity is the heart of many policy debates (Chapter 18). One more reason policies persist: the *direct* effect (the lower price) is easy for voters to see, while the *indirect* effect (shortage, lines, unemployment) is harder to attribute. Do not conclude from the model alone that a ceiling is always a bad idea; conclude that it has the costs listed, and that those must be weighed against the equity gain.

### Measuring the loss

The efficiency loss from a ceiling or floor can be read as an area on the graph. Suppose the units that *are* traded go to the buyers who value them most. Then the lost trades are the units between the controlled quantity and the equilibrium quantity, and each lost unit would have created a gain equal to the vertical gap between the demand curve (value to the buyer) and the supply curve (cost to the seller). For straight lines this region is a triangle.

> **Worked example 2.9: the triangle for the apple juice ceiling**
>
> The traded quantity is 45 and the equilibrium quantity is 57, so the base is $57 - 45 = 12$. At $Q = 45$ the demand curve is at $P = 7$ and the supply curve is at $P = 5$, a vertical gap of $2$. At $Q = 57$ the gap is zero. The triangle has area $\tfrac12 \cdot 12 \cdot 2 = 12$ in the units of the problem (price units times quantity units).
>
> The same triangle arises for the floor at 7: the traded quantity is 45 and the gap at 45 is again 2, so the loss is also 12. This is a coincidence of these symmetric numbers, not a general rule.

Two cautions. First, 12 is the *smallest* the loss can be: it assumes the 45 units reach the 45 highest-value buyers. If instead the units go to whoever queued first, some low-value buyers get them and the loss is larger. For the floor the mirror-image assumption applies: 12 assumes the 45 units are sold by the 45 lowest-cost sellers. Second, this uses the vertical gap between the curves as the value of a trade. Chapter 11 will justify that with **consumer surplus** and **producer surplus**; for now treat the triangle as a measure we will later prove.

### Labour: the minimum wage

The lecture's second example flips the labels. In the labour market the *firms* demand labour and the *people* supply it. The demand curve slopes down because a higher wage makes firms use fewer hours of labour (machines are the alternative), and supply slopes up because a higher wage draws more hours of work. Same curves, different story. A minimum wage $\underline{w}$ above the equilibrium wage $w^\ast$ is a price floor: workers want to supply $L_S$ hours, firms want to hire only $L_D < L_S$, and the excess supply is called **unemployment**. By the short-side rule, the hours actually worked are $L_D$.

The hours between $L_D$ and the equilibrium hours $L^\ast$ are hours that some worker would gladly supply and some firm would gladly buy at a wage between the two curves, yet they are not worked. That is the efficiency loss. And the equity argument is that those who keep their jobs earn more. The lecture adds that the size of the trade-off is an *empirical* question: how much unemployment a minimum wage really causes, which the course returns to in the factor-market chapter. The model gives the direction; data give the size.

### Markets find a way around: the permit idea

The lecture's last example is a drought and a government rule limiting each household's water use. A fixed cap has both costs: some households would happily pay more to keep using the water (trades not made) and the water does not go to those who value it most. Two better designs exist. One is to let the *price* rise with scarcity, as in tiered pricing. The other is to issue each household a quantity of tradable permits. If everyone gets 900 permits and one household wants 1,000 while a neighbour needs only 800, the neighbour sells 100 permits, and the outcome is the same as if the price had done the work. The lecture draws the broader lesson that market equilibrium is robust and that a secondary market evades a rigid regulation. The same logic underlies trading of carbon emission permits: emissions are cheaper to cut where the cost of cutting is low, so trading puts the cuts there for a given total.

The lecture also reminds us that an efficiency verdict is not a moral verdict. Its closing example, a controversial memo proposing that rich countries ship waste to poorer ones, is efficient in the narrow sense that both sides could be made better off, and yet widely condemned. Efficiency is one criterion among others.

## 2.10 Taxes in the supply and demand diagram

### The problem

A tax on a good seems to land on whoever is legally required to pay it. The model says otherwise: the price adjusts, and the burden is shared according to how responsive buyers and sellers are. This is **tax incidence**: the question of where the burden of a tax actually rests.

### A tax is a wedge

Suppose a per-unit tax $t$ is paid to the government on each unit sold. Whoever writes the cheque, two prices now exist: the price **buyers pay** $P_B$ and the price **sellers receive** $P_S$, and they differ by the tax:

$$
P_B = P_S + t.
$$

The Rittenberg and Tregarthen example is beef at \$3 per pound and 3 million pounds per day. A tax of \$2 per pound drives a \$2 wedge between buyers and sellers. In the figure's equilibrium buyers pay \$4, sellers receive \$2, and the quantity falls to 2 million pounds a day. Each side bears half the tax, because each price moved by \$1. The government receives $2 \times 2 = 4$ million dollars a day. Problem Set 1 asks about a tax on ice cream paid by producers: the supply curve shifts up by the amount of the tax, the equilibrium price rises by *less* than the tax, and the quantity falls.

### It does not matter who writes the cheque

The textbook makes the same point: it does not matter whether the tax is levied on buyers or on sellers. To see why, compute both versions. Using the linear market of Section 2.6, where $Q_D = a - bP_B$ and $Q_S = c + dP_S$, the equilibrium requires $Q_D = Q_S$ with $P_B = P_S + t$:

$$
\begin{aligned}
a - b(P_S + t) &= c + dP_S \\
a - c - bt &= (b + d)P_S \\
P_S &= \frac{a - c}{b + d} - \frac{b}{b + d}\,t = P^\ast - \frac{b}{b + d}\,t.
\end{aligned}
$$

Buyers pay $P_B = P_S + t = P^\ast + \dfrac{d}{b + d}\,t$, and the quantity is $Q = c + dP_S = Q^\ast - \dfrac{bd}{b + d}\,t$. The legal side on which the tax is collected never entered the algebra. If sellers are the ones who must hand over $t$ per unit, buyers still pay $P_B$ and sellers keep $P_B - t$. If buyers must hand over $t$, they pay the seller $P_S$ and the government $t$, for a total outlay of $P_S + t$. Either way the two prices differ by $t$ and the same two equations result. So the *statutory* incidence (who is legally charged) is irrelevant to the *economic* incidence (who actually loses).

### Who bears it

Buyers' price rises by $\dfrac{d}{b + d}\,t$ and sellers' price falls by $\dfrac{b}{b + d}\,t$. The two shares add to $t$. The side whose quantity responds *less* to price (here, the side with the smaller slope $b$ or $d$) bears *more* of the tax. If sellers respond a great deal to price (large $d$), buyers bear most of the tax, because sellers can walk away and buyers cannot. The textbook's elasticity version of the same statement is that buyers bear most of the burden of an excise tax when supply is relatively elastic and demand relatively inelastic; Chapter 3 gives the quantitative form.

> **Worked example 2.10: a tax on apple juice**
>
> Use $a = 150$, $b = 15$, $c = -5$, $d = 10$ and $t = 1$ per unit. Then:
>
> - Sellers receive $P_S = 6.2 - \tfrac{15}{25} \cdot 1 = 5.6$.
> - Buyers pay $P_B = 5.6 + 1 = 6.6$, which equals $6.2 + \tfrac{10}{25} \cdot 1$.
> - The quantity is $Q = 57 - \tfrac{150}{25} \cdot 1 = 51$.
>
> Check: demand at 6.6 gives $150 - 99 = 51$, and supply at 5.6 gives $56 - 5 = 51$.
>
> Buyers bear 40 percent of the tax ($0.4$ of the \$1), sellers 60 percent ($0.6$). Tax revenue is $1 \times 51 = 51$. The quantity fell by 6, so the lost trades form a triangle of base 6 and height equal to the wedge $t = 1$, with area $\tfrac12 \cdot 6 \cdot 1 = 3$: that is the efficiency cost of the tax, which Chapter 11 develops.

<!-- visual:f2-4 -->

Figure f2-4 draws that wedge. Look at the vertical segment of length 1 that is squeezed between the curves at the new quantity of 51: its top is what buyers pay, its bottom is what sellers receive, and the rectangle under it is the tax revenue. The small triangle to its right, between 51 and 57, is the trades that disappeared.

The final interactive lets you impose a ceiling, a floor and a tax on the apple juice market and read the shortages, the incidence and the efficiency loss directly.

<!-- visual:i2-2 -->

## 2.11 An application: a black market for cigarettes

The 2007 midterm of the course ends the chapter's story with a test case in which several tools combine. In Country Faraway cigarettes are forbidden, so people trade them in a black market with $Q_D = 12 - P$ and $Q_S = 2P$.

> **Worked example 2.11: the cigarette black market**
>
> **(a) Equilibrium.** $12 - P = 2P$ gives $3P = 12$, $P = 4$, $Q = 8$.
>
> **(b) Police seize half of supply.** Only half of what suppliers offer reaches the market, so effective supply is $Q_S = \tfrac12(2P) = P$. Then $12 - P = P$ gives $P = 6$ and $Q = 6$: the price rises and the quantity falls.
>
> **(c) Consumer surplus.** For a straight demand line, consumer surplus is the triangle between the demand curve and the price paid, up to the quantity bought. The demand curve meets the price axis at 12. In (a): $\tfrac12 \cdot (12 - 4) \cdot 8 = 32$. In (b): $\tfrac12 \cdot (12 - 6) \cdot 6 = 18$. Consumer surplus falls by $14$.
>
> **(d) Legalise with a tax equal to the pre-tax price.** For every unit bought, the buyer pays a tax $T$ equal to the pre-tax price $P$, so the buyer's total price is $P + T = 2P$. Demand is $Q_D = 12 - 2P$ and supply is the original $Q_S = 2P$. Then $12 - 2P = 2P$ gives $P = 3$ and $Q = 6$. The after-tax price is $6$.
>
> **(e) Compare.** In both (b) and (d) buyers face a price of 6 and buy 6 units, so consumers are indifferent. The government does not pay for extra police in (d) and instead collects a tax of $3 \times 6 = 18$, so it prefers (d).

The example ties together shocks (the police action moves the supply curve), the wedge (the tax separates the price buyers pay, 6, from the price sellers receive, 3), and the point of Section 2.9: the same outcome for consumers can carry very different costs for the government. One caution: the exam solution compares consumers in terms of price and quantity only. It does not value the harms or benefits of smoking, and it does not say that legalisation is the right policy. It shows how the model organises the comparison.

## 2.12 Exercises

1. **(Concept)** For each event, say which curve (if any) shifts, in which direction, or whether it is a movement along a curve. (a) The price of coffee falls: what happens in the market for tea? (b) The price of tea itself falls: what happens to the quantity of tea demanded? (c) A new roasting technology cuts the cost of producing tea. (d) A heat wave hits and iced tea becomes popular. (e) The government forbids selling tea above a fixed price.
2. **(Computation)** Use the pork demand $Q_D = 7 - 2P + 3I + P_{\text{beef}}$ of Section 2.3. (a) Find the demand curve and the inverse demand curve when $I = 3$ and $P_{\text{beef}} = 2$, and the price at which nothing is demanded. (b) With $I = 3$, what beef price makes the demand curve $Q_D = 20 - 2P$? (c) For the demand in (a), what quantity is demanded at $P = 3$?
3. **(Computation)** Two buyers have demands $Q_1 = \max(0,\ 10 - 2P)$ and $Q_2 = \max(0,\ 8 - P)$, as in Worked example 2.2. Find the market quantity demanded at $P = 3$, $P = 5$ and $P = 7$, and write the market demand curve for $P \le 5$.
4. **(Computation)** In a market $Q_D = 60 - 3P$ and $Q_S = -20 + 5P$. Find the equilibrium. Then find the excess demand or supply at $P = 8$ and at $P = 12$.
5. **(Derivation)** Derive the equilibrium formulas $P^\ast = (a - c)/(b + d)$ and $Q^\ast = (ad + bc)/(b + d)$ for $Q_D = a - bP$ and $Q_S = c + dP$. Apply them to $Q_D = 90 - 3P$ and $Q_S = -30 + 5P$ and check the answer in both equations.
6. **(Computation)** In the apple juice market of Section 2.6, find the equilibrium when apples cost $P_A = 3$ and tea costs $P_T = 7$. Which curve or curves moved relative to the baseline, and in what direction?
7. **(Concept)** In a market for a good you observe that the price rose and the quantity fell. (a) Which single shock could explain this? (b) Suppose instead both demand and supply shifted right. Which of price and quantity do you know the direction of? (c) Suppose price fell and quantity rose. Which single shock could explain it?
8. **(Computation)** Take $Q_D = 80 - 2P$ and $Q_S = -10 + 3P$. (a) Find the equilibrium. (b) Use the comparative statics formulas to find the new equilibrium after the demand intercept rises from 80 to 90, and verify it directly. (c) Starting again from the original market, supply falls because the intercept $c$ drops from $-10$ to $-25$. Find the new equilibrium. (d) Now apply both shifts together. What happens to price and to quantity?
9. **(Computation)** In the apple juice market ($P_A = 1$, $P_T = 5$, equilibrium $(57,\ 6.2)$) find the shortage or surplus and the traded quantity for each control: (a) a ceiling at 6; (b) a ceiling at 7; (c) a floor at 6.5; (d) a floor at 6.
10. **(Application)** A gasoline market has $Q_D = 1000 - 100P$ and $Q_S = 200 + 100P$ (quantity in thousands of gallons per week, price in dollars). (a) Find the equilibrium. (b) A ceiling of \$3 is imposed. Find the shortage and the traded quantity. (c) What is the highest price a buyer of the last gallon sold would pay, and how large is the efficiency loss triangle? (d) *Beyond the course:* if buyers queue until waiting costs the marginal buyer the whole gap between their value and the legal price, what is the total value of waiting time per week?
11. **(Application)** A labour market has $L_D = 120 - 4w$ and $L_S = -20 + 6w$ (hours in thousands, wage $w$ in dollars). (a) Find the equilibrium wage and hours. (b) A minimum wage of \$15 is imposed. Find the hours supplied, hours demanded, the hours worked and the unemployment. (c) Compare the total wage bill $w \times L$ at the equilibrium wage, at \$15 and at \$16. (d) What happens with a minimum wage of \$12?
12. **(Proof)** Prove that with $Q_D = a - bP$ and $Q_S = c + dP$ and a per-unit tax $t$, the price buyers pay rises by $\dfrac{d}{b + d}\,t$, the price sellers receive falls by $\dfrac{b}{b + d}\,t$, the quantity falls by $\dfrac{bd}{b + d}\,t$, and the area of the triangle of lost trades is $\dfrac{1}{2}\dfrac{bd}{b + d}\,t^2$.
13. **(Computation)** In the apple juice market, a tax of \$1.25 per unit is collected from *buyers*. Find the price the seller receives, the total price buyers pay, the quantity, the tax revenue and the area of the lost-trade triangle. Compare with collecting the tax from sellers.
14. **(Computation)** A market is observed at price 10 and quantity 80. The own-price elasticity of demand is $-0.5$ and of supply is $1$. Assume linear curves. (a) Find the demand and supply curves. (b) New technology raises the supply intercept by 24 and leaves demand unchanged. Find the new equilibrium.
15. **(Application)** Adapted from the cigarette exam problem. In a black market $Q_D = 24 - P$ and $Q_S = 3P$. (a) Find the equilibrium. (b) Police seize one third of all supply, so only two thirds reaches buyers. Find the new equilibrium. (c) Compute consumer surplus in both cases as the triangle under the demand curve and above the price. (d) If instead the market is legalised with the original supply and a per-unit tax $t$, what $t$ gives buyers the same price and quantity as in (b), and how much revenue does it raise?
16. **(Concept)** True or false, with a reason. (a) A price ceiling always creates a shortage. (b) If the tax is collected from sellers, sellers bear the whole burden. (c) If the price of a good rises, demand must have increased. (d) With a binding floor, the quantity traded is the quantity demanded. (e) Tradable permits can reproduce the allocation that a market price would deliver.
17. **(Application)** In the apple juice market with $P_A = 1$ and a ceiling of \$5, the price of tea rises from 5 to 7. (a) What are the shortage and traded quantity now? (b) What would the equilibrium be without the ceiling? (c) How much would the marginal buyer of the last unit sold pay? (d) Explain why the ceiling has become more damaging.

### Solutions

> **Solution 2.1**
>
> (a) Tea and coffee are substitutes. A cheaper substitute lowers demand for tea: the demand curve for tea shifts left.
>
> (b) The price of tea is the good's own price, so this is a movement along the demand curve: the quantity demanded rises, and no curve shifts.
>
> (c) Lower costs shift the supply curve right (equivalently, down).
>
> (d) Tastes changed, so the demand curve shifts right.
>
> (e) A legal maximum price shifts neither curve. It is a constraint on the price that applies to the market where the curves already are.

> **Solution 2.2**
>
> (a) $Q_D = 7 - 2P + 9 + 2 = 18 - 2P$. Solving for $P$: $P = 9 - \tfrac12 Q_D$. Demand is zero at $P = 9$.
>
> (b) We need $7 + 9 + P_{\text{beef}} = 20$, so $P_{\text{beef}} = 4$.
>
> (c) At $P = 3$: $18 - 6 = 12$.

> **Solution 2.3**
>
> At $P = 3$: $Q_1 = 4$ and $Q_2 = 5$, total $9$. At $P = 5$: $Q_1 = 0$ and $Q_2 = 3$, total $3$. At $P = 7$: $Q_1 = 0$ and $Q_2 = 1$, total $1$.
>
> For $P \le 5$ both are active: $Q_M = 18 - 3P$. Check at $P = 3$: $18 - 9 = 9$. At $P = 5$ the formula gives $3$, which equals the true total, and above $P = 5$ the formula would give less than the true total, so it must not be used there.

> **Solution 2.4**
>
> Set $60 - 3P = -20 + 5P$: $80 = 8P$, so $P^\ast = 10$ and $Q^\ast = 30$. Check supply: $-20 + 50 = 30$.
>
> At $P = 8$: $Q_D = 36$ and $Q_S = 20$, excess demand $16$. At $P = 12$: $Q_D = 24$ and $Q_S = 40$, excess supply $16$.

> **Solution 2.5**
>
> Set $a - bP = c + dP$. Moving terms: $a - c = bP + dP = (b + d)P$. Because $b + d > 0$ we may divide: $P^\ast = (a - c)/(b + d)$.
>
> Substituting in supply: $Q^\ast = c + d(a - c)/(b + d) = [c(b + d) + d(a - c)]/(b + d) = (cb + cd + da - dc)/(b + d) = (ad + bc)/(b + d)$.
>
> For $a = 90$, $b = 3$, $c = -30$, $d = 5$: $P^\ast = 120/8 = 15$ and $Q^\ast = (450 - 90)/8 = 45$. Check: demand $90 - 45 = 45$, supply $-30 + 75 = 45$.

> **Solution 2.6**
>
> $Q_S = 10P - 15$ and $Q_D = 100 - 15P + 70 = 170 - 15P$. Equating: $25P = 185$, so $P = 7.4$ and $Q = 74 - 15 = 59$. Check demand: $170 - 111 = 59$.
>
> Relative to the baseline both moved. The higher apple price shifts supply left (the supply intercept falls from $-5$ to $-15$), and the higher tea price shifts demand right (the demand intercept rises from 150 to 170), because tea is a substitute. Both push the price up, so the price rose for sure, from 6.2 to 7.4. Demand pushes quantity up and supply pushes it down: here the net quantity change is $+2$.

> **Solution 2.7**
>
> (a) A supply decrease (leftward shift). A demand shift cannot move price and quantity in opposite directions.
>
> (b) Quantity rises for sure. The price may rise, fall or stay unchanged. In the market of Exercise 8 ($P^\ast = 18$, $Q^\ast = 44$), raise the demand intercept from 80 to 90 and the supply intercept from $-10$ to $-5$: the new equilibrium is $(52,\ 19)$, price up. Raise it instead to $0$: $(54,\ 18)$, price unchanged. Raise it to $10$: $(58,\ 16)$, price down. In all three the quantity rises.
>
> (c) A supply increase (rightward shift).

> **Solution 2.8**
>
> (a) $80 - 2P = -10 + 3P$ gives $90 = 5P$, so $P^\ast = 18$ and $Q^\ast = 44$. Check supply: $-10 + 54 = 44$.
>
> (b) $\Delta a = 10$, $b + d = 5$: $\Delta P^\ast = 10/5 = 2$ and $\Delta Q^\ast = 3 \cdot 10/5 = 6$. New equilibrium $(50,\ 20)$. Direct: $90 - 2P = -10 + 3P$ gives $P = 20$, $Q = 50$.
>
> (c) $\Delta c = -15$: $\Delta P^\ast = 15/5 = 3$ and $\Delta Q^\ast = 2 \cdot (-15)/5 = -6$. New equilibrium $(38,\ 21)$. Direct: $80 - 2P = -25 + 3P$ gives $105 = 5P$, $P = 21$, $Q = 38$.
>
> (d) With $a = 90$ and $c = -25$: $P^\ast = 115/5 = 23$ and $Q^\ast = (270 - 50)/5 = 44$. The price rose by 5 and the quantity is unchanged at 44. Demand alone raises quantity by 6, supply alone lowers it by 6, and they cancel exactly.

> **Solution 2.9**
>
> (a) At 6: $Q_S = 55$ and $Q_D = 150 - 90 = 60$. Shortage 5, traded 55.
>
> (b) A ceiling of 7 is above 6.2, so it does not bind: the market trades 57 at 6.2.
>
> (c) At 6.5: $Q_S = 60$ and $Q_D = 150 - 97.5 = 52.5$. Surplus $7.5$, traded $52.5$.
>
> (d) A floor of 6 is below 6.2, so it does not bind: 57 at 6.2.

> **Solution 2.10**
>
> (a) $1000 - 100P = 200 + 100P$ gives $800 = 200P$, so $P^\ast = 4$ and $Q^\ast = 600$.
>
> (b) At 3: $Q_S = 500$ and $Q_D = 700$. Shortage 200 thousand gallons; traded 500.
>
> (c) The last gallon sold is the 500th thousand; the demand price is $(1000 - 500)/100 = 5$. The gap between the demand price (5) and the legal price (3), which equals the supply price at 500, is 2. The lost trades run from 500 to 600, so the triangle has base 100 and height 2: area $\tfrac12 \cdot 100 \cdot 2 = 100$ (thousands of dollars per week).
>
> (d) If the waiting cost per gallon equals the gap of 2, the total is $2 \times 500 = 1000$ thousand dollars per week, ten times the triangle. The queue throws away more than the efficiency triangle alone: the rectangle between the legal price and the marginal buyer's value, which under a free price would have been paid to sellers, is instead burned as waiting time that benefits nobody.

> **Solution 2.11**
>
> (a) $120 - 4w = -20 + 6w$ gives $140 = 10w$, so $w^\ast = 14$ and $L^\ast = 64$. Check: $-20 + 84 = 64$.
>
> (b) At 15: $L_S = 70$ and $L_D = 60$. Unemployment is 10, and hours worked are $\min(60, 70) = 60$, down from 64.
>
> (c) At 14: $14 \times 64 = 896$. At 15: $15 \times 60 = 900$. At 16: $L_D = 56$ and $16 \times 56 = 896$. The wage bill happens to be highest at 15, and a higher minimum wage lowers it again.
>
> (d) 12 is below the equilibrium wage, so the law does not bind: 64 hours at 14.

> **Solution 2.12**
>
> Let sellers receive $P_S$ and buyers pay $P_S + t$. Equating quantities: $a - b(P_S + t) = c + dP_S$, so $a - c - bt = (b + d)P_S$ and $P_S = P^\ast - \dfrac{b}{b + d}t$. Hence the seller's price falls by $\dfrac{b}{b + d}t$.
>
> Buyers pay $P_S + t = P^\ast + t\left(1 - \dfrac{b}{b + d}\right) = P^\ast + \dfrac{d}{b + d}t$.
>
> Quantity is $c + dP_S = c + dP^\ast - \dfrac{bd}{b + d}t = Q^\ast - \dfrac{bd}{b + d}t$.
>
> The lost trades run from the new quantity to $Q^\ast$, a base of $\dfrac{bd}{b + d}t$, and at the new quantity the vertical gap between the demand price $(a - Q)/b$ and the supply price $(Q - c)/d$ is the wedge $t$. Both prices are linear in $Q$, so the gap is linear in $Q$, and it is zero at $Q^\ast$; hence it shrinks in a straight line from $t$ to $0$. The area is $\tfrac12 \cdot \dfrac{bd}{b + d}t \cdot t = \dfrac12\dfrac{bd}{b + d}t^2$. The check from Section 2.10: $b = 15$, $d = 10$, $t = 1$ gives $\tfrac12 \cdot 6 \cdot 1 = 3$.

> **Solution 2.13**
>
> The formulas of Exercise 12 apply regardless of who pays. With $t = 1.25$, $b + d = 25$ and $bd/(b + d) = 6$:
>
> The seller receives $6.2 - 0.6 \cdot 1.25 = 5.45$. Buyers pay $5.45 + 1.25 = 6.7$, which equals $6.2 + 0.4 \cdot 1.25$. The quantity is $57 - 6 \cdot 1.25 = 49.5$. Checks: demand at 6.7 is $150 - 100.5 = 49.5$ and supply at 5.45 is $54.5 - 5 = 49.5$.
>
> Revenue is $1.25 \times 49.5 = 61.875$. The triangle is $\tfrac12 \cdot 1.25 \cdot (57 - 49.5) = \tfrac12 \cdot 1.25 \cdot 7.5 = 4.6875$, which also equals $\tfrac12 \cdot 6 \cdot 1.25^2$.
>
> Collecting from sellers gives exactly the same prices and quantity, because the two prices only have to differ by $t$.

> **Solution 2.14**
>
> (a) Demand: $b = 0.5 \cdot 80/10 = 4$ and $a = 80 + 4 \cdot 10 = 120$, so $Q_D = 120 - 4P$. Supply: $d = 1 \cdot 80/10 = 8$ and $c = 80 - 8 \cdot 10 = 0$, so $Q_S = 8P$. Check: $120 - 40 = 80 = 8 \cdot 10$.
>
> (b) New supply $Q_S = 24 + 8P$. Then $120 - 4P = 24 + 8P$ gives $96 = 12P$, $P = 8$ and $Q = 88$. Check demand: $120 - 32 = 88$. The price fell from 10 to 8 and the quantity rose from 80 to 88.

> **Solution 2.15**
>
> (a) $24 - P = 3P$ gives $P = 6$ and $Q = 18$.
>
> (b) Effective supply is $\tfrac23 \cdot 3P = 2P$. Then $24 - P = 2P$ gives $P = 8$ and $Q = 16$.
>
> (c) Demand reaches zero at $P = 24$. In (a): $\tfrac12 \cdot (24 - 6) \cdot 18 = 162$. In (b): $\tfrac12 \cdot (24 - 8) \cdot 16 = 128$. The fall is $34$.
>
> (d) Buyers must pay 8 and buy 16. With the original supply $Q_S = 3P_S$, sellers must be paid $P_S = 16/3$. The tax is $t = 8 - 16/3 = 8/3$, and the revenue is $\tfrac83 \cdot 16 = 128/3 \approx 42.67$.

> **Solution 2.16**
>
> (a) False. A ceiling set at or above the equilibrium price does not bind and changes nothing.
>
> (b) False. The price sellers receive falls by only $\frac{b}{b + d}t$, which is less than $t$ whenever $d > 0$; buyers pay the remaining $\frac{d}{b + d}t$ through a higher price.
>
> (c) False. A higher price can also come from a supply decrease; you need the quantity as well.
>
> (d) True. At a binding floor $Q_S > Q_D$ and the short side, demand, decides what is traded.
>
> (e) True in the lecture's hypothetical: if permits can be traded, those who value the good most buy them from those who value it less, which is the allocation a price would produce.

> **Solution 2.17**
>
> (a) With $P_T = 7$: $Q_D = 170 - 15P$. At the ceiling of 5: $Q_D = 95$ and $Q_S = 45$. Shortage 50; traded 45.
>
> (b) Without the ceiling: $170 - 15P = 10P - 5$, so $P = 7$ and $Q = 65$.
>
> (c) At $Q = 45$ the demand price is $(170 - 45)/15 = 25/3 \approx 8.33$.
>
> (d) Demand shifted right, so without the ceiling the market would have raised both price and quantity, to $(65,\ 7)$. With the ceiling, the traded quantity is still 45, so all of the increase in desire for juice goes into a bigger shortage (30 before, 50 now) and a bigger gap between what the marginal buyer would pay (about 8.33) and what is charged (5).

## 2.13 Summary

The supply and demand model explains price and quantity as the joint result of two curves. Demand is a willingness-to-pay relation that slopes down; supply is a relation that slopes up. Equilibrium is the price at which quantity demanded equals quantity supplied, and away from it excess demand or excess supply pushes the price back, provided the price is free to move. A change in the good's own price moves you along a curve; a change in anything else (income, tastes, related goods' prices, input prices, technology) shifts a curve.

For linear curves $Q_D = a - bP$ and $Q_S = c + dP$ the equilibrium is $P^\ast = (a - c)/(b + d)$ and $Q^\ast = (ad + bc)/(b + d)$, and the effect of a shift in an intercept is a price change of $\Delta a/(b + d)$ for demand. A price change alone cannot identify the shock; price and quantity together can. A binding ceiling or floor puts the market in disequilibrium, the short side decides the traded quantity, and the model predicts shortages, surpluses, queues and side payments. The loss of mutually beneficial trades is the efficiency loss. A tax is a wedge that splits the burden according to the responsiveness of the two sides, and it does not matter who is legally charged.

- Movement along a curve comes from a change in the good's own price; a shift comes from anything else.
- Equilibrium: $Q_D(P^\ast) = Q_S(P^\ast)$; for linear curves, $P^\ast = (a - c)/(b + d)$.
- Short-side rule: at a binding control, traded quantity is $\min(Q_D, Q_S)$.
- Tax wedge: $P_B = P_S + t$; buyers bear $d/(b + d)$ of it and sellers $b/(b + d)$.
- A binding ceiling, floor or tax destroys trades; the loss is a triangle between the curves.
- Limits of the model: price-taking, identical goods, partial equilibrium, and a measure of efficiency that ignores fairness.

## Sources

- MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, Unit 1 (https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/): Lecture 2 video transcript, "Applying supply and demand", and the Lecture 2 handout figures (pork, labour and gasoline markets).
- Lecture 1 transcript, for the introduction to the water-diamond paradox and the kidney auction.
- Recitation 1 notes, "Supply and demand model": competitive-market conditions, the pork demand function and the equilibrium example.
- Problem Set 1 and Problem Set 1 solutions (Fall 2010): Problems 1, 3 and 4 are adapted into Sections 2.6 to 2.10 and the exercises.
- Problem-solving video 1.3, the apple juice market.
- Midterm 1 (Fall 2007) and its solutions, Question 4, the cigarette black market.
- Supplementary: Libby Rittenberg and Timothy Tregarthen, *Principles of Microeconomics*, Chapters 3 and 4 (demand and supply; price ceilings and floors, rent control) and the tax incidence discussion in Chapter 15, as included in the course materials.
- Author-created preview of the marginal-cost origin of supply (Section 2.4): the cost function in the worked example is constructed to reproduce the Problem Set 1 apple juice supply curve; the course itself derives supply later, in its units on cost and perfect competition, which Chapters 8 and 9 follow.
- Author-created, beyond the course: the gasoline and labour-market numerical exercises, the black-market variant in Exercise 15, the queueing calculation in Exercise 10(d), and the general tax-incidence derivation, which extends the course's linear apple juice example.
