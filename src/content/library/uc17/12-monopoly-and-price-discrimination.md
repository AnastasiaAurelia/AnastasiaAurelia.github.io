## 12.1 The price maker's problem

A competitive firm never has to decide what to charge. The market hands it a price, and its only decision is how much to produce at that price. Chapter 9 showed what follows: each firm produces where price equals marginal cost, entry pushes the price to the minimum of average cost, and the long-run supply curve is flat.

Now take away the competitors. Suppose one firm is the only seller of a good that has no close substitute. Gruber's example in Lecture 14 is Microsoft Windows around the turn of the century: unless you were technical enough to run Linux, buying a personal computer meant buying Windows. Nobody handed Bill Gates a price. He had to choose one, and the price he chose determined how many copies he would sell. That is the monopolist's problem, and it is the subject of this chapter.

A **monopoly** is a market with a single seller. The defining feature for the analysis is not the number one as such but its consequence: the firm is a **price maker** (or price setter) and not a price taker. Recall from Chapter 9 why a competitive firm faces a horizontal demand curve. The market demand curve slopes down, but the *residual* demand facing one firm among hundreds is almost perfectly elastic, because a small rise in its price sends its customers to identical rivals. A monopolist has no rivals, so its residual demand is the whole market demand. If market demand slopes down, as it almost always does, the monopolist faces a downward-sloping demand curve. In Gruber's words, the monopolist has to "work down the demand curve": to sell more it must charge less.

Two notational remarks. Because there is one firm, the firm's quantity and the market quantity coincide, so we write a single capital $Q$ for both. And we write the demand curve in *inverse* form, $P(Q)$, the price at which buyers will take exactly $Q$ units. The monopolist can pick any point on this curve, but only points on it: it can choose the price and let buyers determine the quantity, or choose the quantity and let buyers determine the price, but it cannot choose both independently. Gruber puts it as "the monopolist has to respect the demand curve".

For most of this chapter we make one further assumption, which Lecture 14 also makes and later relaxes: the monopolist must charge **a single price** to every buyer. It cannot look at a customer, judge that she is eager, and charge her more. Sections 12.7 to 12.9 drop this assumption.

Here is the running example we will use throughout the chapter.

> **The island ferry (running example)**
>
> One company runs the only ferry to an island. Let $Q$ be hundreds of tickets sold per day and $P$ the price per ticket in dollars. Inverse demand is $P = 36 - 2Q$. The cost of carrying $Q$ hundred passengers is $C(Q) = 50 + Q^2$ (hundreds of dollars per day): a fixed cost of 50 for the boat and crew, and a variable cost $Q^2$ that rises steeply as the boat fills up. Marginal cost is $MC = 2Q$ dollars per ticket, average variable cost is $AVC = Q$, and average cost is $AC = 50/Q + Q$.

The lecture's own example, which you will meet again in the exercises, has demand $P = 24 - Q$ and cost $12 + Q^2$. The ferry has the same structure with different numbers, so that you can check every step of the lecture's reasoning on a fresh case.

What would happen if the ferry route were competitive, served by many small boats each taking the price as given? Then supply would be the marginal cost curve and the market would clear where $36 - 2Q = 2Q$, that is $Q_c = 9$ and $P_c = 18$. Keep these competitive numbers in mind: the whole chapter is about how and why a single seller departs from them.

## 12.2 Marginal revenue

### Why selling one more unit is not worth the price

Chapter 9 derived the profit-maximizing rule for any firm: keep producing as long as the next unit brings in more than it costs, so stop where **marginal revenue** equals **marginal cost**. Gruber's image is climbing a "profit hill": while $MR > MC$ each extra unit takes you higher, at the summit $MR = MC$, and beyond it each extra unit takes you down.

For a price taker, marginal revenue is simply the price, because selling one more unit does not change the price of the others. For the monopolist it does. Look at what happens when the ferry, now selling $Q = 6$ at $P = 24$, wants to sell a seventh hundred tickets. On the demand curve, 7 hundred tickets sell only at $P = 36 - 14 = 22$. Two things happen at once:

- **The gain.** The extra 100 tickets bring in \$22 each.
- **The loss.** The 600 tickets that were already selling at \$24 now sell at \$22, so the ferry gives up \$2 on each of them.

<!-- visual:f12-1 -->

The figure shows these two effects as rectangles, exactly as Lecture 14's second figure does for Windows. The tall thin rectangle (width 1, height 22) is the revenue from the extra unit. The short wide rectangle (width 6, height 2) is the revenue lost on the units already being sold. Marginal revenue is the first minus the second:

$$
\Delta R = 22 \times 1 - 2 \times 6 = 22 - 12 = 10 .
$$

Check it directly: revenue at $Q = 6$ is $24 \times 6 = 144$ and at $Q = 7$ is $22 \times 7 = 154$, a difference of 10. So the seventh hundred tickets sells for \$22 but adds only \$10 to revenue.

Gruber calls the second effect the **poisoning effect**: to sell one more unit you must lower the price, and the lower price "poisons" the money you were making on all the previous units. The poisoning effect is the whole difference between a monopolist and a competitive firm. A competitive firm can sell 10 units or a million at the going price, so it has no poisoning effect, and its marginal revenue is the price.

### Marginal revenue with calculus

Write revenue as price times quantity, with price determined by the inverse demand curve:

$$
R(Q) = P(Q)\,Q .
$$

Differentiating with the product rule (derivative of the first factor times the second, plus the first factor times the derivative of the second):

$$
MR(Q) = \frac{dR}{dQ} = P(Q) + Q\,\frac{dP}{dQ} .
$$

Read the two terms as the two rectangles. The first term, $P(Q)$, is the price received on the extra unit: the gain. The second term, $Q\,dP/dQ$, is the change in price caused by the extra unit, $dP/dQ$, applied to all $Q$ units already sold: the poisoning effect. Because demand slopes down, $dP/dQ < 0$, so the second term is negative whenever $Q > 0$. Hence:

> **Key idea: marginal revenue lies below price**
>
> For a downward-sloping demand curve, $MR(Q) = P(Q) + Q\,P'(Q) < P(Q)$ at every positive quantity. The gap $-Q\,P'(Q)$ is the revenue lost on units already being sold when the price is lowered to sell one more.

Lecture 14 stresses that the conclusion "MR is below demand" holds for every downward-sloping demand curve, not just straight lines.

### Linear demand: the marginal revenue curve is twice as steep

The lecture's trick for computing marginal revenue is to *invert* the demand curve first. Demand is often given as quantity in terms of price, like $Q = 24 - P$; invert it to $P = 24 - Q$, write revenue as $(24 - Q)Q = 24Q - Q^2$, and differentiate to get $MR = 24 - 2Q$.

For a general straight-line demand $P = a - bQ$, with $a > 0$ the price at which demand falls to zero (the choke price) and $b > 0$ the slope, the same three steps give

$$
R(Q) = (a - bQ)\,Q = aQ - bQ^2, \qquad MR(Q) = a - 2bQ .
$$

The marginal revenue line has the same vertical intercept $a$ as demand and twice the slope. So it hits zero at $Q = a/(2b)$, exactly halfway between the origin and the quantity $a/b$ where demand hits zero. For the ferry, $a = 36$ and $b = 2$, so $MR = 36 - 4Q$, which is zero at $Q = 9$, halfway to the demand intercept $Q = 18$. Lecture 14 notes that the common intercept is a special property of straight lines; with a curved demand, marginal revenue can start at a different point on the vertical axis.

> **Worked example 12.1: discrete and calculus marginal revenue for the ferry**
>
> With $P = 36 - 2Q$, calculus gives $MR(Q) = 36 - 4Q$. At $Q = 6$ that is $MR(6) = 12$, and at $Q = 7$ it is $MR(7) = 8$.
>
> The discrete calculation above gave $R(7) - R(6) = 10$. Why not 12? The discrete step covers a whole unit, from 6 to 7, over which marginal revenue falls from 12 to 8. The revenue change is the area under the $MR$ line over that unit, $\int_6^7 (36 - 4Q)\,dQ = [36Q - 2Q^2]_6^7 = (252 - 98) - (216 - 72) = 154 - 144 = 10$, which is the average of 12 and 8. The calculus number is the rate at one quantity; the discrete number is the change over a unit. Both are correct answers to slightly different questions, and they agree in the limit of very small steps.
>
> At $Q = 12$, $MR(12) = 36 - 48 = -12$: selling more at that point *lowers* revenue. Check: $R(12) = 12 \times 12 = 144$ but $R(9) = 18 \times 9 = 162$. Revenue peaks at $Q = 9$, where $MR = 0$, at $R = 162$.

### Marginal revenue and elasticity

The most useful form of marginal revenue connects it to the price elasticity of demand. Start from $MR = P + Q\,dP/dQ$ and factor out $P$:

$$
MR = P\left(1 + \frac{Q}{P}\,\frac{dP}{dQ}\right).
$$

Now recall the elasticity of demand from Chapter 3, $\varepsilon = \dfrac{dQ}{dP}\,\dfrac{P}{Q}$ (Chapter 3 wrote it $E_D$; here we follow Lecture 14 and Chapter 9 and use the Greek letter epsilon, $\varepsilon$). The bracketed fraction is exactly its reciprocal: $\dfrac{Q}{P}\dfrac{dP}{dQ} = 1/\varepsilon$, because $dP/dQ = 1/(dQ/dP)$ along a demand curve that is strictly decreasing. So

$$
MR = P\left(1 + \frac{1}{\varepsilon}\right).
$$

Because demand slopes down, $\varepsilon < 0$, and the formula sorts demand into three regions, just as the revenue analysis of Chapter 3 did:

| Elasticity | Name | $1 + 1/\varepsilon$ | Marginal revenue |
|---|---|---|---|
| $\varepsilon < -1$ | elastic | between 0 and 1 | positive, below price |
| $\varepsilon = -1$ | unit elastic | 0 | zero |
| $-1 < \varepsilon < 0$ | inelastic | negative | negative |

Three checks from Lecture 14:

- **Perfect competition.** The competitive firm's residual demand has $\varepsilon \to -\infty$, so $1/\varepsilon \to 0$ and $MR \to P$. The competitive rule "price equals marginal cost" is the limit of the monopoly formula.
- **Unit elasticity.** At $\varepsilon = -1$ the gain from the extra unit and the poisoning effect cancel exactly, so $MR = 0$.
- **Inelastic demand.** At $\varepsilon = -0.5$, $1/\varepsilon = -2$ and $MR = P(1 - 2) = -P$. With very inelastic demand you must cut the price so far to sell one more unit that revenue falls.

For the ferry at $Q = 6$, $P = 24$: demand is $Q = 18 - P/2$, so $dQ/dP = -\tfrac12$ and $\varepsilon = -\tfrac12 \times 24/6 = -2$. The formula gives $MR = 24(1 - \tfrac12) = 12$, matching $36 - 4 \times 6 = 12$.

### The insulin question

A student in Lecture 14 objected: if demand for something like insulin is very inelastic, people will pay almost anything, so shouldn't a monopolist do *well*, not badly? Gruber's answer is the key to the whole topic: the formula is about the *margin*, not the level. A monopolist selling an inelastically demanded good has already set a very high price. Marginal revenue asks what happens if it tries to sell *one more* unit: to reach the next buyer, who could not afford the current price, it must cut the price for everyone, and with inelastic demand that cut costs more than the extra sale brings in. The two statements, "buyers will pay almost anything" and "marginal revenue is negative", are about different things: the first is about the level of the price, the second about the margin. They also do not describe one stable situation. At a point where demand is inelastic and marginal revenue is negative, the monopolist is not at its optimum: raising the price would lose few sales and raise revenue. Section 12.4 shows that it keeps raising the price until demand has become elastic, and that the mark-up there is large.

## 12.3 Profit maximization: MR = MC, then read the price off demand

### The two-step rule

The monopolist chooses $Q$ to maximize profit

$$
\pi(Q) = R(Q) - C(Q) = P(Q)\,Q - C(Q) .
$$

At an interior maximum the derivative is zero:

$$
\pi'(Q) = MR(Q) - MC(Q) = 0 \quad\Longrightarrow\quad MR(Q_m) = MC(Q_m) .
$$

The subscript $m$ marks the monopoly outcome. For this to be a maximum and not a minimum, profit must be curving downwards there, $\pi''(Q_m) = MR'(Q_m) - MC'(Q_m) < 0$: marginal cost must cut marginal revenue from below. With a downward-sloping $MR$ and a flat or rising $MC$, as in all of this chapter's examples, that condition holds automatically.

Then comes the step that students most often miss, and that Gruber spends time on: **the price is not read off the marginal cost or marginal revenue curve; it is read off the demand curve.** The intersection of $MR$ and $MC$ gives the quantity. Marginal revenue is, as Gruber calls it, a kind of "imaginary" curve the monopolist draws to make its decision; nobody in the market ever pays $MR$. Having chosen $Q_m$, the monopolist charges the highest price at which buyers will take $Q_m$, which is $P(Q_m)$.

> **Key idea: the monopolist's recipe**
>
> 1. Find marginal revenue, $MR(Q) = P(Q) + Q\,P'(Q)$ (for linear demand $P = a - bQ$, $MR = a - 2bQ$).
> 2. Find marginal cost, $MC(Q) = C'(Q)$.
> 3. Solve $MR(Q_m) = MC(Q_m)$ for the quantity $Q_m$.
> 4. Read the price off the demand curve: $P_m = P(Q_m)$.
> 5. Check the shutdown rule: produce only if $P_m$ is at least average variable cost at $Q_m$ (in the long run, at least average cost).

The shutdown rule is the same one Chapter 9 derived for a competitive firm: in the short run, fixed costs are paid whether or not the firm operates, so it operates as long as revenue covers variable cost. A monopolist is not guaranteed a profit; if demand is weak relative to costs it can lose money and, in the long run, exit.

> **Worked example 12.2: the ferry's profit-maximizing fare**
>
> Step 1: $MR = 36 - 4Q$. Step 2: $MC = 2Q$.
>
> Step 3: $36 - 4Q = 2Q$ gives $6Q = 36$, so $Q_m = 6$ (600 tickets a day). Second-order check: $MR' - MC' = -4 - 2 = -6 < 0$, a maximum.
>
> Step 4: $P_m = 36 - 2 \times 6 = 24$ dollars. The tempting wrong answer is to read across from the intersection of $MR$ and $MC$, where both equal $2 \times 6 = 12$: a fare of \$12 is not on the demand curve. At \$12 buyers would want $Q = (36 - 12)/2 = 12$, twice what the ferry has chosen to carry.
>
> Step 5: $AVC(6) = 6 < 24$, so the ferry operates. Its average cost is $AC(6) = 50/6 + 6 = 86/6 \approx 14.33$.
>
> Profit: revenue $24 \times 6 = 144$, cost $50 + 36 = 86$, profit $\pi_m = 58$ (that is, \$5,800 a day). Equivalently, profit per unit times units: $(24 - 86/6) \times 6 = 144 - 86 = 58$.
>
> Margin check, as Lecture 14 does for its own seventh unit. To sell a seventh hundred tickets the fare must fall to \$22. The extra 100 tickets bring \$22 each, but the 600 existing tickets each lose \$2, so revenue rises by $22 - 12 = 10$. The extra cost is $C(7) - C(6) = 99 - 86 = 13$. Profit would fall by 3. The seventh unit is worth \$22 to the buyer and costs only \$13 to carry, but the ferry does not sell it, because of the poisoning effect.

<!-- visual:f12-2 -->

The figure collects the whole recipe. The $MC$ line crosses the $MR$ line at $Q = 6$; follow the dashed line up from that intersection to the demand curve to find the fare, \$24. The shaded rectangle between the fare and the average cost curve, from $Q = 0$ to $Q = 6$, is the profit: height $24 - 14.33$, width 6, area 58. Notice the two different heights at $Q = 6$: the intersection height \$12, which is marginal cost, and the price \$24. The gap between them is the monopolist's market power, the subject of the next section.

### Comparative statics: what if marginal cost falls?

A student in Lecture 14 asked how the model handles Microsoft, whose marginal cost of another copy of Windows is close to zero. Gruber's answer: a lower $MC$ line crosses $MR$ further to the right, so the monopolist sells more, but its profit rises faster than its quantity. With the ferry's demand and a constant marginal cost $c$ (and the same fixed cost), $36 - 4Q = c$ gives $Q_m = (36 - c)/4$ and $P_m = 36 - 2Q_m = (36 + c)/2$. A fall in $c$ of 1 lowers the price by only $\tfrac12$: the monopolist keeps half of any cost saving as a wider margin. Operating profit $(P_m - c)Q_m = (36 - c)^2/8$ rises with the *square* of $36 - c$. At $c = 12$, operating profit is $24^2/8 = 72$; at $c = 0$ it is $36^2/8 = 162$, more than double, while quantity rises only from 6 to 9.

## 12.4 Market power and the inverse-elasticity rule

### Market power

Lecture 14 defines **market power** as the ability to charge a price above marginal cost. A competitive firm has none: in equilibrium $P = MC$. The ferry charges \$24 for a ticket whose marginal cost is \$12. The natural measure of market power is the mark-up of price over marginal cost as a fraction of the price,

$$
L = \frac{P - MC}{P} ,
$$

called the **Lerner index** (after the economist Abba Lerner; Gruber calls it the percentage mark-up). It is 0 for a competitive firm and approaches 1 as price far exceeds marginal cost.

### The inverse-elasticity rule

Combine the profit-maximizing condition with the elasticity form of marginal revenue:

$$
MC = MR = P\left(1 + \frac{1}{\varepsilon}\right).
$$

Divide both sides by $P$: $MC/P = 1 + 1/\varepsilon$. Subtract both sides from 1: $1 - MC/P = -1/\varepsilon$. The left side is $(P - MC)/P$. Therefore:

> **Theorem 12.1 (inverse-elasticity rule)**
>
> Let inverse demand $P(Q)$ be differentiable with $P' < 0$, and let $Q_m > 0$ be a profit-maximizing output at which the first-order condition $MR = MC$ holds. With demand elasticity $\varepsilon$ evaluated at that output, $\dfrac{P - MC}{P} = -\dfrac{1}{\varepsilon}$.
>
> Equivalently $P = \dfrac{MC}{1 + 1/\varepsilon}$, valid when $\varepsilon < -1$.

The proof is the three lines above; every step is legal because $P > 0$ and $\varepsilon \neq 0$. Read the rule as Gruber does: **the less elastic the demand, the higher the mark-up.** For the ferry at its optimum, $\varepsilon = -2$, so the rule predicts a mark-up of $\tfrac12$, and indeed $(24 - 12)/24 = \tfrac12$.

> **Worked example 12.3: pricing with constant-elasticity demand**
>
> A drug maker with a patent faces demand with a constant elasticity, $Q = A P^{\varepsilon}$ for some positive constant $A$, and has a constant marginal cost of \$10 per dose. For constant-elasticity demand the elasticity is $\varepsilon$ at every price (check: $\dfrac{dQ}{dP}\dfrac{P}{Q} = \varepsilon A P^{\varepsilon - 1} \cdot P / (A P^{\varepsilon}) = \varepsilon$), so the rule gives the price directly.
>
> If $\varepsilon = -3$: $P = 10 / (1 - \tfrac13) = 10 / \tfrac23 = 15$. Mark-up $(15 - 10)/15 = \tfrac13 = -1/\varepsilon$.
>
> If $\varepsilon = -1.5$: $P = 10 / (1 - \tfrac{2}{3}) = 10/\tfrac13 = 30$. Mark-up $(30 - 10)/30 = \tfrac23$.
>
> If $\varepsilon = -1.1$: $P = 10/(1 - 1/1.1) = 10/(0.1/1.1) = 110$. Mark-up $100/110 = 10/11$.
>
> As demand approaches unit elasticity, the profit-maximizing price explodes. Going the other way, an elasticity of $-21$ gives $P = 10/(20/21) = 10.5$, a mark-up of under 5 percent: a monopolist with close substitutes behaves almost competitively.

### A monopolist never sets price where demand is inelastic

Because marginal cost is positive, $MR = MC > 0$ at the optimum, so $1 + 1/\varepsilon > 0$, which requires $\varepsilon < -1$. The single-price monopolist always operates on the **elastic** part of its demand curve. The reasoning is direct: if demand were inelastic at the current price, raising the price would *increase* revenue (Chapter 3) and, by selling fewer units, *reduce* cost. Profit would rise on both counts, so the current price could not have been optimal. For the ferry, demand is elastic for $Q < 9$ (where $MR > 0$), and the optimum $Q_m = 6$ is indeed in that range.

This resolves the insulin puzzle. With very inelastic demand at low prices, the monopolist raises its price until it reaches a part of the demand curve that is elastic enough, and the mark-up there is large. Lecture 14 makes the point with the limit case: if there were literally no substitute for Windows, not even "not computing", Gates would charge an infinite price. He cannot, because at some price people buy a typewriter, use a mainframe at work, or write by hand.

### Substitutes are the only constraint

What limits a monopolist's power? Not rivals selling the same good, since by definition there are none. The constraint is **substitutes in a broad sense**, other ways to spend money that meet the same need. A student objected that if there are substitutes it is not a monopoly. Gruber's reply separates two things: the Apple Macintosh was a competing operating system, which would make the market an oligopoly; the typewriter was a *different* good that met some of the same needs. Every good has some substitute, even if it is "do without". That is why demand is never perfectly inelastic, and why the elasticity, and hence the mark-up, measures how close the nearest substitutes are.

> **Warning: the rule is a condition, not a formula for the price**
>
> When the elasticity varies along the demand curve, as it does for every straight-line demand, $P = MC/(1 + 1/\varepsilon)$ is not a closed-form answer because $\varepsilon$ depends on $P$ itself. It is a condition the optimum must satisfy, useful for checking an answer or for inferring the elasticity from an observed mark-up. Only for constant-elasticity demand does it hand you the price directly.

## 12.5 Why a monopolist has no supply curve

A supply curve answers the question: at each price the market might present, how much will the seller offer? For a competitive firm the question makes sense, because the price is given to the firm, and the answer is the marginal cost curve above the shutdown point. For a monopolist the question makes no sense. The monopolist is never *presented* with a price; it chooses one, jointly with the quantity, from the demand curve. So there is no function "price in, quantity out" that describes its behaviour independent of demand.

The clearest way to see this is to find two demand curves that lead the same monopolist, with the same costs, to the same quantity but different prices. Take the ferry's marginal cost $MC = 2Q$ and two straight-line demand curves:

- $P = 36 - 2Q$ (the ferry's own demand): $MR = 36 - 4Q = 2Q$ gives $Q = 6$, price $24$.
- $P = 24 - Q$ (Lecture 14's demand): $MR = 24 - 2Q = 2Q$ gives $Q = 6$, price $18$.

Same costs, same quantity, prices of \$24 and \$18. If the monopolist had a supply curve, the quantity 6 would have to correspond to one price. The reverse can also happen: two demand curves can produce the same price with different quantities (Exercise 9 asks you to build such a pair).

The underlying reason is the inverse-elasticity rule: the monopolist's price depends on marginal cost *and* on the elasticity of demand at the chosen point. Two demand curves with the same marginal revenue at $Q = 6$ can have quite different heights and elasticities there. What we can say is that the monopolist's decision is a point determined by the whole demand curve, so shifts in demand move the monopolist's price and quantity in ways that depend on how the slope and elasticity change, not only on how far the curve shifts. This is why the competitive tools of Chapter 2, which shift a supply curve against a demand curve, cannot be applied to a monopoly market without first solving the monopolist's problem.

The lectures do not state this point separately; it follows directly from the two-step recipe of Section 12.3, which has the monopolist choose its quantity and price together from the demand curve.

## 12.6 The deadweight loss of monopoly

### Who gains, who loses, what disappears

Chapter 11 showed that a competitive market maximizes total surplus. Gruber opens the welfare discussion of Lecture 14 by asking the question that justifies the previous lecture and a half on welfare: what does monopoly do to society?

Compare the ferry under monopoly with the competitive benchmark.

| | Competition | Monopoly |
|---|---|---|
| Quantity | $Q_c = 9$ | $Q_m = 6$ |
| Price | $P_c = 18$ | $P_m = 24$ |
| Marginal cost at that quantity | 18 | 12 |

The monopolist sells fewer units at a higher price. Now count surplus, with the areas labelled as in Lecture 14's fifth figure (the letters and the geometry are the lecture's; the numbers are the ferry's).

<!-- visual:f12-3 -->

- **A** is the triangle under demand and above the monopoly price, from $Q = 0$ to $6$: $\tfrac12 \times 6 \times (36 - 24) = 36$.
- **B** is the rectangle between the two prices over the monopoly quantity: $6 \times (24 - 18) = 36$.
- **C** is the triangle under demand and above the competitive price, from $Q = 6$ to $9$: $\tfrac12 \times 3 \times (24 - 18) = 9$.
- **D** is the area above marginal cost and below the competitive price, from $Q = 0$ to $6$: $\int_0^6 (18 - 2Q)\,dQ = 108 - 36 = 72$.
- **E** is the triangle above marginal cost and below the competitive price, from $Q = 6$ to $9$: $\tfrac12 \times 3 \times (18 - 12) = 9$.

Under competition, consumers get $A + B + C = 81$ and producers get $D + E = 81$, so total surplus is 162. Under monopoly, consumers keep only $A = 36$. The producer gets $B + D = 108$ (this is revenue minus variable cost; subtract the fixed cost of 50 to get the profit of 58). Total surplus is $36 + 108 = 144$. The difference

$$
\text{DWL} = 162 - 144 = C + E = 9 + 9 = 18
$$

is the **deadweight loss of monopoly**.

Read the areas as Gruber does. Rectangle B is a **transfer**: money that consumers who still buy now pay to the monopolist. It hurts consumers and helps the firm by the same amount, so it does not change the total. Triangles C and E are **lost**: they belonged to consumers and producers under competition and belong to nobody under monopoly. The monopolist gains B and gives up E; since $B = 36 > E = 9$, monopoly is the better deal for the firm. Society loses $C + E$.

### Why the triangle is lost

The deadweight loss consists of trades that *should* happen and do not. Consider the seventh hundred tickets. A buyer values a ticket at \$22 (the height of the demand curve at $Q = 7$); carrying the passenger costs \$13. There is \$9 of gain from that trade waiting to be shared, yet the ferry does not make it, because, as Section 12.3 showed, selling it would lower the fare on 600 other tickets. In Gruber's words, the trade is socially optimal but "privately sub-optimal". Every unit between $Q_m$ and $Q_c$ is like this: worth more to some buyer than it costs to produce, and left unsold. The general rule is that monopolists **under-produce**.

> **Worked example 12.4: deadweight loss by integration, and the lecture's numbers**
>
> Total surplus at any output $Q$ is the area between demand and marginal cost: $W(Q) = \int_0^Q \big[(36 - 2q) - 2q\big]\,dq = 36Q - 2Q^2$ (before the fixed cost, which does not depend on the market outcome).
>
> $W(9) = 324 - 162 = 162$ and $W(6) = 216 - 72 = 144$, so $\text{DWL} = 18$, matching $C + E$.
>
> Profit comparison: under monopoly the ferry earns $\pi_m = 58$. If it were forced to behave competitively (sell 9 at \$18), it would earn $18 \times 9 - (50 + 81) = 162 - 131 = 31$. The monopolist earns 27 more, and society loses 18 to get it.
>
> Lecture 14 does the same calculation for $P = 24 - Q$ and $C = 12 + Q^2$: monopoly sells 6 at \$18 with profit 60, competition would sell 8 at \$16 with profit 52, and the deadweight loss is the pair of triangles labelled C and E in the lecture's figure. Exercise 2 asks you to compute every area of that figure.

### A formula for straight lines

For linear demand $P = a - bQ$ and constant marginal cost $c$ (with $a > c$), the monopolist sets $a - 2bQ = c$, so

$$
Q_m = \frac{a - c}{2b}, \qquad Q_c = \frac{a - c}{b}, \qquad P_m - c = a - bQ_m - c = \frac{a - c}{2} .
$$

The monopolist sells exactly half the competitive quantity. The deadweight loss is a triangle with base $Q_c - Q_m = (a - c)/(2b)$ and height $P_m - c = (a - c)/2$:

$$
\text{DWL} = \frac12 \cdot \frac{a - c}{2b} \cdot \frac{a - c}{2} = \frac{(a - c)^2}{8b} .
$$

Exercise 6 asks you to show that consumer surplus is also $(a - c)^2/(8b)$ and operating profit is $(a - c)^2/(4b)$, so with linear demand and constant marginal cost the monopoly divides the competitive surplus $(a - c)^2/(2b)$ in the proportions 1 : 2 : 1 among consumers, the firm and the deadweight loss.

### Experiment with the model

<!-- visual:i12-1 -->

The interactive lets you change the demand curve and the marginal cost line and watch the monopoly and competitive outcomes, the three surplus areas and the inverse-elasticity rule update together. Try these:

- Set the marginal cost slope to zero. The monopoly quantity becomes exactly half the competitive quantity, and the deadweight loss is exactly a quarter of the competitive surplus, as the formulas above say.
- Keeping the marginal cost slope at zero, change the demand slope $b$. Quantities and areas scale with $1/b$, but the monopoly price, the mark-up and the elasticity at the optimum do not change at all: with constant marginal cost $c$ they are $P_m = (a + c)/2$, $L = (a - c)/(a + c)$ and $\varepsilon = -(a + c)/(a - c)$, none of which involve $b$.
- Raise the marginal cost intercept towards the demand intercept $a$. The mark-up shrinks and the elasticity at the optimum grows in absolute value, exactly as the inverse-elasticity rule requires.
- Switch on "perfect price discrimination", the subject of the next section. Watch the deadweight loss vanish and consumer surplus fall to zero.

> **Warning: what the deadweight-loss calculation assumes**
>
> The comparison treats the competitive outcome as the alternative to monopoly. That requires that the same cost curve would apply if the market were competitive. When there are large economies of scale, as with natural monopoly (Section 12.10), splitting production among many firms would raise costs, and the competitive benchmark is not available. The calculation also counts only static surplus: it ignores any innovation the prospect of monopoly profit may encourage (Section 12.10), and any resources firms spend to win or defend a monopoly, which may add to the social cost.

## 12.7 Perfect price discrimination

### Charging each buyer what she is willing to pay

Return to the assumption that the monopolist charges one price. Lecture 14 ends by dropping it. Most goods are not, in fact, sold at one price: senior-citizen discounts, last-minute airfares, two-for-one specials and early-bird menus all charge different buyers different prices for the same good. **Price discrimination** means charging different prices to different buyers for the same good, when the difference is not explained by differences in the cost of serving them. (A delivery charge to a distant customer is not price discrimination; a lower price for students is.)

Consider the extreme case. A **perfectly price-discriminating** monopolist knows the willingness to pay of every buyer, as if, in Gruber's phrase, it were "stamped on your head", and charges each buyer exactly that. Economists also call this **first-degree** price discrimination. For the ferry, the first ticket sells for just under \$36, the next for slightly less, and so on down the demand curve.

What quantity does such a monopolist choose? Selling one more unit no longer requires cutting the price on any other unit: each buyer pays her own price. *There is no poisoning effect.* The marginal revenue of the next unit is just the price that unit's buyer pays, which is the height of the demand curve. So the perfectly discriminating monopolist keeps selling as long as the demand curve lies above marginal cost, exactly like a competitive market, and stops at $Q_c$. For the ferry it sells 9 hundred tickets, the last at \$18. The seventh unit, which the single-price ferry refused to sell, now sells for \$22 against a cost of \$13: profitable.

### Efficient but not equitable

Count surplus. Each buyer pays her willingness to pay, so consumer surplus is zero. The monopolist captures the whole area between demand and marginal cost up to $Q_c$:

$$
\text{CS} = 0, \qquad \text{PS} = W(Q_c) = 162, \qquad \text{DWL} = 0 .
$$

The ferry's profit is $162 - 50 = 112$, almost double the single-price profit of 58. Total surplus is 162, exactly the competitive total. In the lecture's letters, the producer gets $A + B + C + D + E$.

Gruber calls this "the crazy part": a perfectly discriminating monopolist is just as *efficient* as perfect competition. It is the ultimate squeeze on consumers, yet the deadweight loss is zero. Problem Set 7 asks you to confirm the claim that a perfectly discriminating monopolist is more efficient than a single-price one, and the official answer is "True" for exactly this reason.

The surprise comes from how total surplus is defined. Total surplus is the plain *sum* of consumer and producer surplus, so it counts a dollar of surplus the same whether a consumer or the monopolist receives it. It measures the size of the pie and ignores who eats it. Gruber's conclusion is blunt: this shows that a simple sum is a limited way to think about social welfare. Two outcomes can be equally efficient and very different in fairness, and the course returns to equity in its closing lectures.

> **Warning: perfect discrimination is a limiting case**
>
> No real seller knows every buyer's willingness to pay, and Lecture 15 opens by saying so. Gruber calls the perfectly discriminating monopolist a "silly concept", in the same sense that perfect competition is: a benchmark that shows where the logic leads. Real firms look for imperfect signals of willingness to pay. The next two sections describe the two main ways they do it.

### Two-part tariffs: perfect discrimination with identical buyers

There is one case where a firm can achieve the perfectly discriminating outcome without knowing anything about individuals: when all buyers are identical and each buys several units. The firm then charges a **two-part tariff**, an entry fee plus a price per unit. Set the price per unit equal to marginal cost, so each buyer chooses the efficient quantity, and set the entry fee equal to the consumer surplus the buyer gets at that per-unit price. The buyer is just willing to pay the fee, and the firm collects the entire surplus. Problem Set 7's song-subscription problem uses exactly this logic. Exercise 17 works through an example; Section 12.9 shows what happens when buyers differ.

## 12.8 Pricing by group: signals of willingness to pay

### Signals

Lecture 15 begins with a sequence of puzzles. Why do airline fares rise as the departure date approaches? Why do cinemas charge less for afternoon shows, and restaurants for early-bird dinners? Why does Disney World charge Orlando residents less than visitors? The answer in each case is that the seller uses an observable characteristic as a **signal** of how price-sensitive the buyer is:

- **Airlines.** Travellers who buy close to the date are mostly business travellers whose meeting was just scheduled and whose employer pays. Their demand is less elastic, so late fares are high.
- **Matinees and early-bird specials.** Daytime customers tend to be people with free time: retirees, parents of small children, the unemployed. They can shop around and have less disposable income, so their demand is more elastic.
- **Disney World.** A family that has flown to Orlando has already paid the large fixed cost of getting there, and has shown it has the income to do so. An entry fee \$10 higher will not change its plans. A local family has many other things to do on a Saturday.

In each case the seller divides buyers into groups that it can tell apart and charges each group a different price. Economists call this **third-degree** price discrimination, or group pricing. (The labels first, second and third degree are standard in economics but are not used in the lectures; the course discusses the cases by example.) Lecture 15 also mentions a brief episode in which Amazon was reported to vary prices by the buyer's internet address, charging more to, for instance, university libraries; Gruber calls it as close as we have come to perfect price discrimination, and notes that it was stopped.

The course's assigned textbook lists three conditions for any price discrimination to work:

1. The firm must have market power: it must be a price setter. A competitive firm cannot charge anyone more than the market price.
2. The firm must be able to tell buyers with different elasticities apart (segment the market), using signals like those above.
3. The firm must prevent **resale**: if students can buy cheap tickets and sell them to business travellers, the high price collapses. Services such as flights with a named passenger, haircuts or medical care are hard to resell, which is one reason discrimination is common there.

A caution from Lecture 15: when a student pointed out that MIT charges different families different net tuition based on income, Gruber replied that this is better understood as redistribution than as exploiting price sensitivity, since MIT could fill its class at any price. The same observed pattern of prices can have different explanations.

### The rule: equal marginal revenue in every market

Suppose the monopolist can split buyers into two groups, 1 and 2, with inverse demands $P_1(Q_1)$ and $P_2(Q_2)$, and produces all output at the same marginal cost. Its profit is

$$
\pi = P_1(Q_1)\,Q_1 + P_2(Q_2)\,Q_2 - C(Q_1 + Q_2) .
$$

Setting the derivative with respect to each quantity to zero gives

$$
MR_1(Q_1) = MC(Q_1 + Q_2), \qquad MR_2(Q_2) = MC(Q_1 + Q_2) .
$$

So $MR_1 = MR_2 = MC$. The logic is the same as any allocation problem: if the last unit sold in market 1 brought in more than the last unit in market 2, the firm could move a unit from market 2 to market 1 and raise revenue at no extra cost. Using $MR_i = P_i(1 + 1/\varepsilon_i)$, the equal-marginal-revenue condition becomes

$$
P_1\left(1 + \frac{1}{\varepsilon_1}\right) = P_2\left(1 + \frac{1}{\varepsilon_2}\right),
$$

and each market obeys its own inverse-elasticity rule, $(P_i - MC)/P_i = -1/\varepsilon_i$. **The group with the less elastic demand pays the higher price.** This is the formal version of Lecture 15's examples.

> **Worked example 12.5: business travellers and tourists**
>
> An airline route has two groups with inverse demands $P_B = 40 - Q_B$ (business) and $P_T = 20 - Q_T/2$ (tourists), quantities in seats per day. The marginal cost of a passenger is a constant \$4 (constant marginal cost makes the two markets independent).
>
> *Discrimination.* Business: $MR_B = 40 - 2Q_B = 4$ gives $Q_B = 18$, $P_B = 22$. Tourists: $MR_T = 20 - Q_T = 4$ gives $Q_T = 16$, $P_T = 20 - 8 = 12$. Profit: $(22 - 4) \times 18 + (12 - 4) \times 16 = 324 + 128 = 452$.
>
> Elasticities at these points: business demand is $Q_B = 40 - P_B$, so $\varepsilon_B = -1 \times 22/18 = -11/9$; tourist demand is $Q_T = 40 - 2P_T$, so $\varepsilon_T = -2 \times 12/16 = -3/2$. Inverse-elasticity check: $(22 - 4)/22 = 9/11 = 1/(11/9)$ and $(12 - 4)/12 = 2/3 = 1/(3/2)$. The less elastic business travellers pay the higher fare.
>
> *Single price.* For prices up to 20 both groups buy, and total demand is $Q = (40 - P) + (40 - 2P) = 80 - 3P$, or $P = (80 - Q)/3$. Then $MR = (80 - 2Q)/3 = 4$ gives $Q = 34$ and $P = 46/3 \approx 15.33$, which is below 20, so both groups do buy. Profit: $(46/3 - 4) \times 34 = (34/3) \times 34 = 1156/3 \approx 385.33$. (Selling only to business travellers at 22 would earn 324, which is less.)
>
> Discrimination raises profit by $452 - 1156/3 = 200/3 \approx 66.67$.
>
> *Welfare.* At the single price, business travellers buy $40 - 46/3 = 74/3$ and tourists $40 - 92/3 = 28/3$. Consumer surplus is $\tfrac12 (74/3)^2 = 2738/9$ for business and $\tfrac12 \times (28/3) \times (20 - 46/3) = 196/9$ for tourists, a total of $2934/9 = 326$. Total surplus is $326 + 1156/3 = 2134/3 \approx 711.33$. Under discrimination, consumer surplus is $\tfrac12 \times 18 \times 18 = 162$ plus $\tfrac12 \times 16 \times 8 = 64$, a total of 226, and total surplus is $226 + 452 = 678$.
>
> Total output is 34 seats in both cases, yet discrimination *lowers* total surplus by $2134/3 - 678 = 100/3 \approx 33.33$. Tourists gain, business travellers lose more, and the firm gains.

<!-- visual:f12-4 -->

The figure shows the two markets side by side with the common marginal cost line. In each panel, follow the $MR$ line down to where it meets $MC = 4$, then go up to that market's demand curve to read its fare. The two $MR$ lines cross the same horizontal line, which is the equal-marginal-revenue rule made visible.

### Is group pricing good or bad for welfare?

Why did welfare fall in the example, when output did not change? Because with a single price, the marginal business traveller and the marginal tourist both value a seat at $46/3$: there is no gain from moving a seat between them. Under discrimination the last business traveller values a seat at \$22 and the last tourist at \$12. A seat moved from a tourist to a business traveller would create \$10 of extra value, but the prices prevent it. Discrimination that leaves total output unchanged misallocates the output and must lower total surplus. (With straight-line demands and constant marginal cost, total output is in fact unchanged whenever both groups are served under both regimes, as here; Exercise 11 has another instance.)

The opposite case matters just as much. If the single price is so high that one group buys nothing, discrimination can *open* that market. The firm gains, the newly served group gains, and nobody loses: a Pareto improvement. Exercise 12 builds such a case. Beyond the course: in general, third-degree discrimination can raise welfare only if it raises total output, which is why economists judge group pricing case by case. The course's textbook gives an example from Costa Rica's national parks, where an economist estimated that foreign visitors' demand was inelastic and recommended raising their fee while keeping the local fee at the estimated marginal cost.

## 12.9 Menus, two-part tariffs and self-selection

### When the firm cannot tell buyers apart

Often a firm knows that buyers differ but cannot tell who is who. A mobile-phone company knows that some customers use a lot of data and others little, but cannot read that from a customer's face. It can still discriminate, by offering a **menu** of packages and letting buyers sort themselves. Quantity discounts, "buy two, get the third at half price", economy and business class, basic and premium software versions all work this way. Economists call this **second-degree** price discrimination: the price depends on what the buyer chooses to buy, and the design of the menu makes different types choose differently.

The course treats this through Problem Set 7's song-subscription problem, worked in a problem-solving video. Two types of listener want songs by email at zero marginal cost. If the seller can identify the types, it offers each a bundle with a two-part-tariff logic: the efficient quantity (where demand meets the zero marginal cost) for a fee equal to that type's whole consumer surplus. The difficulty arises when it cannot identify them: the high-demand type may prefer the bundle designed for the low-demand type. The solution video computes how much the seller must leave the high type to stop that, and then asks what happens if the low type's bundle is made smaller. We follow the same steps with original numbers.

> **Worked example 12.6: designing a data-plan menu**
>
> A phone company has one heavy user and one light user (or equal numbers of each). The heavy user's inverse demand for gigabytes per month is $P = 12 - x$, the light user's is $P = 8 - x$ (dollars per gigabyte), and marginal cost is zero. A package is a quantity $x$ for a fixed monthly fee.
>
> *If types are observable (first-degree).* Offer each type its efficient quantity, where demand meets $MC = 0$: 12 GB for the heavy user and 8 GB for the light user. Charge each the full area under its demand curve: fee$_H = \tfrac12 \times 12 \times 12 = 72$ and fee$_L = \tfrac12 \times 8 \times 8 = 32$. Profit is 104 and consumer surplus is zero.
>
> *If types are not observable, same packages.* The heavy user can buy the light package. Its gross value to the heavy user is the area under the heavy demand curve from 0 to 8: $\int_0^8 (12 - x)\,dx = 96 - 32 = 64$. At a fee of 32 the heavy user would keep $64 - 32 = 32$, while the heavy package at 72 leaves 0. It would switch. To keep the heavy user in the heavy package, its fee must leave at least 32: fee$_H \le 72 - 32 = 40$. Profit falls to $32 + 40 = 72$.
>
> The \$32 that the heavy user keeps is called an **information rent**: surplus the firm must leave because it cannot tell the types apart.
>
> *Shrink the light package.* Let the light package contain $x_L \le 8$ GB with fee equal to the light user's full value, $8x_L - x_L^2/2$. The heavy user values it at $12x_L - x_L^2/2$, so the information rent is the difference, $4x_L$, and fee$_H = 72 - 4x_L$. Profit is
>
> $\pi(x_L) = 8x_L - \tfrac12 x_L^2 + 72 - 4x_L = 72 + 4x_L - \tfrac12 x_L^2$.
>
> Setting $\pi'(x_L) = 4 - x_L = 0$ gives $x_L = 4$, with fee$_L = 32 - 8 = 24$, fee$_H = 72 - 16 = 56$ and profit $80$.
>
> *Compare with one price per gigabyte.* At a price $p \le 8$ both users buy, total quantity is $(12 - p) + (8 - p) = 20 - 2p$, and revenue $p(20 - 2p)$ is largest at $p = 5$, giving 50. (Above 8 only the heavy user buys, and the best such price, 6, gives only 36.)

The figure shows why shrinking the light package helps.

<!-- visual:f12-5 -->

The heavy user's demand curve lies \$4 above the light user's at every quantity, so every gigabyte in the light package is worth \$4 more to the heavy user than to the light user. That \$4 per gigabyte is the information rent the firm must concede. Cutting the light package by one gigabyte costs the firm the light user's value of that marginal gigabyte, $8 - x_L$, but saves \$4 of information rent. The firm cuts until the two are equal, at $8 - x_L = 4$, so $x_L = 4$. The heavy user still gets the efficient 12 GB: there is "no distortion at the top", a general feature of such menus.

Summarizing the example:

| Pricing scheme | Firm's profit | Consumer surplus | Total surplus |
|---|---|---|---|
| One price per GB ($p = 5$) | 50 | 29 | 79 |
| Menu, light package 8 GB | 72 | 32 | 104 |
| Menu, light package 4 GB | 80 | 16 | 96 |
| First-degree (types observed) | 104 | 0 | 104 |

At $p = 5$ the heavy user buys 7 GB with surplus $\tfrac12 \times 7 \times 7 = 24.5$ and the light user buys 3 GB with surplus $\tfrac12 \times 3 \times 3 = 4.5$, so consumer surplus is 29. In the third row the heavy user keeps the information rent $4 \times 4 = 16$ and the light user keeps nothing; total surplus is $80 + 16 = 96$, short of the efficient 104 because the light user consumes only 4 GB instead of 8.

In this example the profit-maximizing menu is more efficient than single pricing but less efficient than perfect discrimination, and it leaves consumers less surplus than either a single price or the naive menu.

## 12.10 Where monopolies come from

A monopoly can earn a profit year after year only if something stops other firms from entering and competing it away. Whatever stops them is called a **barrier to entry**. Lecture 15 groups the sources of monopoly into two families: cost advantages, and actions of government.

### Cost advantages and natural monopoly

Sometimes one firm simply has an advantage no entrant can match. Gruber's first example is a town with a single rock quarry, where rocks are expensive to transport: whoever owns the quarry is the monopolist, because a rival would have to haul rocks from another town. The course's textbook adds historical cases of the same kind, such as the Aluminum Company of America, which owned nearly all the world's bauxite (the ore from which aluminium is made).

The most important cost advantage is **natural monopoly**. Lecture 15 defines it as a market in which, over the whole relevant range of output, the average cost of the firm already in the market is below the average cost of any new entrant. This happens when fixed costs are very large and marginal costs very small, because then average cost

$$
AC(Q) = \frac{F}{Q} + c
$$

(fixed cost $F$, constant marginal cost $c$) falls at every output: the fixed cost is spread over more and more units. Gruber's example is the water utility. Laying pipes under every street in town is an enormous fixed cost; sending one more gallon through them costs almost nothing.

Why can no rival enter? Suppose a second company threatened to lay its own pipes. The incumbent has already paid for its network, and that cost is sunk. As long as its price covers its average *variable* cost, which here is the small marginal cost, it is better off staying in business, so it can credibly cut its price close to marginal cost. At such a price the entrant could never recover its own fixed cost, so it does not enter. Gruber calls this a credible threat.

There is a deeper point. With declining average cost, one firm producing the whole output is *cheaper* than two firms splitting it, because the second firm would duplicate the fixed cost. In that sense the monopoly is, in Gruber's word, "natural": it is economically efficient for there to be only one set of water pipes in town. The problem is not that one firm produces the good but that the one firm, left alone, will under-produce it and charge too much. Section 12.11 asks what can be done about that.

> **Worked example 12.7: a water utility (part 1)**
>
> A town's demand for water is $P = 100 - Q$ (thousands of cubic metres per month, dollars per thousand), and the utility's cost is $C(Q) = 1200 + 20Q$. Average cost $AC = 1200/Q + 20$ falls at every output: $AC(20) = 80$, $AC(40) = 50$, $AC(60) = 40$, $AC(80) = 35$.
>
> *Why one firm.* To serve 60 thousand cubic metres, one firm has average cost 40. Two firms each serving 30 would each have $AC(30) = 1200/30 + 20 = 60$: half again as expensive, because the fixed cost of 1200 is paid twice.
>
> *The unregulated monopolist.* $MR = 100 - 2Q = 20$ gives $Q_m = 40$ and $P_m = 60$. Profit: $60 \times 40 - (1200 + 800) = 2400 - 2000 = 400$. Consumer surplus: $\tfrac12 \times 40 \times 40 = 800$.

### Government: public monopolies, licences and patents

The second family of monopolies is created by government. Gruber's example of an "unnatural" monopoly is the postal service, which for many years had the exclusive right to carry packages; the growth of FedEx and other carriers after that changed showed that package delivery was not a natural monopoly at all. In many countries governments own and run the banks, airlines and utilities. The course's textbook adds exclusive franchises and licensing requirements to the list.

The most important government-created monopoly in the United States, Lecture 15 argues, is the **patent**. A firm that invents and patents a new drug gets the exclusive right to sell it for a fixed period (Gruber says 17 years). Why would government deliberately create a monopoly? Because invention is costly and copying is cheap. If any rival could produce a new drug the day after it was invented, at the same low marginal cost, the inventor could never recover its research spending, and nobody would do the research. The patent is a reward for innovation.

The cost of that reward is the monopoly pricing studied in this chapter. Gruber's example is a company that develops drugs for rare, deadly diseases: it spends heavily on research, then charges on the order of \$100,000 a year for a treatment that costs perhaps \$500 a year to produce. Much of the gap pays back the investors who funded the research, without whom the drug would not exist; some of it is monopoly profit. The patent therefore involves a trade-off, which Lecture 15 draws in two versions of one figure. A patented improvement shifts demand outward, from $D_1$ to $D_2$, because people value the better product more: that raises potential surplus. But the patent holder prices at the monopoly point on $D_2$, not at marginal cost: that creates a deadweight loss. If the innovation is a large improvement, consumers end up better off than in the old competitive market even at the monopoly price; if it is a near-copy of an existing product, the main effect of the patent is to turn a competitive market into a monopoly. Exercise 16 puts numbers on both cases.

### Contestable markets

Lecture 15 closes with a case between natural monopoly and competition. A market is **contestable** if, although only one firm operates, entry is easy enough that the incumbent's price is disciplined by the threat of entry. If fixed costs are real but modest, an incumbent that keeps its price close to marginal cost will not attract entrants, because an entrant could not cover its fixed cost; but if the incumbent raised its price far above marginal cost, the profit would attract entry. As Gruber puts it, just because there is a monopoly does not mean there is a lot of market power.

His example is US airline deregulation. Until the late 1970s, routes were assigned to particular airlines and fares were regulated, on the theory that airlines were natural monopolies. Economists argued that the market was contestable, because aircraft, including used ones, could be bought and moved between routes. After deregulation, according to the lecture, three things happened: fares fell by roughly a third; many new routes opened that regulators had believed unprofitable; and service quality fell, because airlines that had competed on legroom and free meals while fares were fixed now competed on price. The lesson economists missed was that airport *gates* are not contestable. Limited gate slots at hub airports gave some airlines a quasi-monopoly on routes from their hubs, which Gruber illustrates with fares to Minneapolis, where one airline controlled the gates, much higher than fares to more distant but competitive destinations.

### Monopoly in the long run

Supplementary, from the course's textbook. Unlike a competitive market, where entry drives economic profit to zero, a monopoly protected by barriers to entry can earn a profit in the long run. But the textbook stresses that monopoly power is often fragile: high profits give rivals a strong incentive to find substitutes or ways around the barrier, and patents expire. Public policy in the United States reflects the analysis of this chapter: combining competing firms into a monopoly, or driving rivals out unfairly, is generally forbidden by the antitrust laws, while natural monopolies are typically permitted and their prices regulated. The antitrust laws are discussed in more detail in later chapters of the textbook.

## 12.11 Regulating a natural monopoly

### The ideal: cap the price at the competitive level

If a natural monopoly should exist but charges too much, could the government let it operate and simply limit its price? Lecture 15 analyses exactly this, using the lecture's running example, and shows that a well-chosen **price cap** can turn the monopolist into a price taker.

Apply it to the ferry. Suppose the regulator knows the demand and cost curves and orders that no ticket may cost more than the competitive price, \$18. The ferry's effective demand curve is now kinked: horizontal at \$18 out to the quantity buyers want at that price ($Q = 9$), and the original demand curve beyond that. Over the horizontal part, selling another unit does not require cutting the price on the others, because the price is already pinned at the cap. **The cap removes the poisoning effect.** Marginal revenue is \$18 for every unit up to 9, so the ferry, setting $MR = MC$, produces where $2Q = 18$, at $Q = 9$: the competitive outcome. Selling beyond 9 would require going back onto the original demand curve, where marginal revenue drops to $36 - 4 \times 9 = 0$, below marginal cost.

So in theory, Gruber says, government can fix the problem. A cap at the competitive price produces the competitive quantity, eliminates the deadweight loss, and transfers part of the monopoly profit to consumers.

> **Worked example 12.8: price caps on the ferry**
>
> For a cap $\bar P$, the ferry sells:
>
> - if $\bar P \ge 24$: the cap does not bind, $Q = 6$;
> - if $18 \le \bar P < 24$: everything buyers want at the cap, $Q = (36 - \bar P)/2$, because marginal cost at that quantity is below $\bar P$;
> - if $\bar P < 18$: only up to where $MC = \bar P$, that is $Q = \bar P/2$, leaving buyers short of $(36 - \bar P)/2 - \bar P/2 = 18 - \bar P$ hundred tickets.
>
> Using total surplus $W(Q) = 36Q - 2Q^2$ (Worked example 12.4) and assuming the scarce tickets go to the buyers who value them most:
>
> | Cap $\bar P$ | $Q$ | Shortage | CS | Profit | $W$ | DWL |
> |---|---|---|---|---|---|---|
> | none (24) | 6 | 0 | 36 | 58 | 144 | 18 |
> | 20 | 8 | 0 | 64 | 46 | 160 | 2 |
> | 18 | 9 | 0 | 81 | 31 | 162 | 0 |
> | 12 | 6 | 6 | 108 | $-14$ | 144 | 18 |
> | 10 | 5 | 8 | 105 | $-25$ | 130 | 32 |
>
> Check the row for 20: $CS = \tfrac12 \times 8 \times (36 - 20) = 64$, profit $20 \times 8 - (50 + 64) = 46$, and $64 + 46 + 50 = 160 = W(8)$. (Profit plus fixed cost is the producer surplus.)
>
> Check the row for 10: the ferry carries $Q = 5$, so $CS = \int_0^5 (36 - 2q - 10)\,dq = 130 - 25 = 105$, producer surplus $10 \times 5 - 25 = 25$, profit $25 - 50 = -25$, and $W = 105 + 25 = 130 = W(5)$.

The table reproduces Lecture 15's main warning. A cap that is too low does not just undo the monopoly; it can make things *worse* than no regulation. At a cap of \$12 the ferry carries exactly as many passengers as the unregulated monopolist, the same deadweight loss, plus a shortage. At \$10 it carries fewer, and the deadweight loss of 32 is almost twice the monopoly's 18. Gruber points out why the loss grows so fast: losing the units next to the optimum costs little, because each is worth only slightly more than it costs, but the further output falls below the optimum, the more valuable the lost trades. In Chapter 11's language, deadweight loss grows with the square of the quantity shortfall. And a cap low enough to make the firm unprofitable can, in the long run, shut it down and destroy all surplus in the market: for the ferry, profit at a cap $\bar P < 18$ is $\bar P \cdot \bar P/2 - 50 - (\bar P/2)^2 = \bar P^2/4 - 50$, which is negative for every cap below $\sqrt{200} \approx 14.14$.

<!-- visual:i12-2 -->

The interactive lets you set the cap and watch quantity, the shortage, the surplus areas and the firm's profit respond. Notice the shape of the deadweight-loss readout as you move the cap from 24 down to 0: it falls to zero at the competitive price and rises on either side. For the ferry's straight lines, small errors cost the same in both directions: a cap of \$20 (\$2 too high) and a cap of \$16 (\$2 too low) both lead to $Q = 8$ and a loss of $W(9) - W(8) = 2$, and caps of \$24 and \$12 both lead to $Q = 6$ and a loss of 18. Beyond that the two sides part company. A cap above \$24 simply stops binding, so erring high can never cost more than the monopoly's own loss of 18. Erring low has no such limit: the loss keeps growing as the cap falls, and below about \$14.14 the firm cannot cover its costs at all.

### The information problem

What stops regulators from simply setting the competitive price? A student in Lecture 15 asked the obvious question: how does the government know what the competitive price is? To compute it, the regulator needs both curves.

- **Demand** can in principle be learned. Surveys are unreliable, because, as Gruber puts it, the first rule of economics is to believe what people do and not what they say; his examples of contradictory survey answers about the value of saving ducks and whales make the point. But demand can be measured by observing purchases at different prices.
- **Costs** are much harder. The regulator must rely on the firm, and the firm has every reason to say its costs are higher than they are. "Twelve plus $Q$ squared? That's a joke", Gruber imagines the firm saying; it might claim its costs are several times higher, and a regulator cannot easily see inside, or audit, its books.

Uncertain about costs, regulators tend to err on the high side, preferring to let the monopolist earn a little too much rather than risk too little of the good. Gruber adds a second reason for an upward bias: the people expert enough to regulate an industry usually come from it, are friendly with its managers, and may return to it later. Economists call this tendency **regulatory capture**.

Lecture 15 draws a broad lesson from natural monopoly. In a competitive market, which already maximizes total surplus, government intervention can only make things worse. A natural monopoly is a **market failure**: the market fails to maximize surplus. Market failures open the door to government improving the outcome, without guaranteeing that it will.

### Declining average cost: marginal-cost pricing makes a loss

The ferry has rising marginal cost, so a cap at the competitive price still leaves it a profit. A true natural monopoly, with large fixed cost and constant marginal cost, is different. Problem Set 7 asks whether capping the price at marginal cost, where marginal cost meets demand, produces an efficient outcome, and the official answer is "Uncertain": when average cost lies above marginal cost at every output, a price equal to marginal cost is below average cost, the firm makes a loss, and eventually it goes out of business unless the government covers the loss. Having the firm close cannot be efficient, since all surplus in the market is lost.

Two standard responses follow. Beyond the course (standard regulatory practice, described here for completeness):

- **Marginal-cost pricing with a subsidy.** Set the price at marginal cost and pay the firm its fixed cost from tax revenue. This reaches the efficient quantity, but the subsidy must be raised by taxes, which (Chapter 11) have their own deadweight losses, and it reintroduces the information problem.
- **Average-cost pricing.** Set the price where the demand curve meets the *average* cost curve, so the firm just breaks even. No subsidy is needed, but the price is above marginal cost, so some deadweight loss remains. Utility regulators commonly approximate this by allowing a price that covers the firm's costs including a normal return on its investment.

> **Worked example 12.9: a water utility (part 2)**
>
> Continue with $P = 100 - Q$ and $C = 1200 + 20Q$. Total surplus at output $Q$, net of the fixed cost, is $W(Q) = \int_0^Q (100 - q - 20)\,dq - 1200 = 80Q - Q^2/2 - 1200$.
>
> *Marginal-cost pricing.* $P = 20$ gives $Q = 80$. Revenue $1600$, cost $1200 + 1600 = 2800$: a loss of exactly the fixed cost, 1200. Consumer surplus $\tfrac12 \times 80 \times 80 = 3200$. Total surplus $W(80) = 6400 - 3200 - 1200 = 2000$, the maximum possible, but only if the 1200 subsidy can be raised without further cost.
>
> *Average-cost pricing.* Set $100 - Q = 1200/Q + 20$. Multiply by $Q$: $100Q - Q^2 = 1200 + 20Q$, so $Q^2 - 80Q + 1200 = 0$, and $Q = \tfrac12\big(80 \pm \sqrt{6400 - 4800}\big) = \tfrac12(80 \pm 40)$, that is $Q = 60$ or $Q = 20$. The regulator chooses the larger root, $Q = 60$, at $P = 40$ (at $Q = 20$ the price would be 80 and output tiny). Check: $AC(60) = 20 + 20 = 40$. Profit is zero. Consumer surplus $\tfrac12 \times 60 \times 60 = 1800$, and $W(60) = 4800 - 1800 - 1200 = 1800$.
>
> *No regulation.* From part 1, $Q = 40$, $P = 60$, profit 400, consumer surplus 800, and $W(40) = 3200 - 800 - 1200 = 1200$.
>
> | Regime | $Q$ | $P$ | CS | Profit | $W$ | DWL |
> |---|---|---|---|---|---|---|
> | Unregulated monopoly | 40 | 60 | 800 | 400 | 1200 | 800 |
> | Average-cost pricing | 60 | 40 | 1800 | 0 | 1800 | 200 |
> | Marginal-cost pricing | 80 | 20 | 3200 | $-1200$ | 2000 | 0 |
>
> Average-cost pricing removes three quarters of the deadweight loss without any subsidy.

<!-- visual:f12-6 -->

The figure shows the three regimes on one diagram. The average cost curve falls throughout and stays above the flat marginal cost line, which is the signature of natural monopoly drawn in Lecture 15's first figure. The three points on the demand curve are the monopoly point (where $MR$ meets $MC$), the average-cost point (where demand meets $AC$), and the marginal-cost point (where demand meets $MC$). Notice that at the marginal-cost point the demand curve lies below the $AC$ curve: the rectangle between them is the loss the subsidy must cover.

## 12.12 Taxes and subsidies on a monopolist

The course's Problem Set 6 (Question 4, worked in a solution video) asks how two kinds of tax affect a monopolist, and the 2007 third midterm asks how a subsidy compares with a price cap. Chapter 11 analysed the per-unit tax in a competitive market; here is the monopoly version.

### A per-unit tax

A tax of $t$ per unit sold raises the monopolist's marginal cost by $t$ at every output. Its marginal revenue is unchanged, because the tax does not alter what buyers will pay. So the optimum moves to $MR(Q) = MC(Q) + t$: output falls and the price rises.

> **Worked example 12.10: taxing the ferry**
>
> *Per-unit tax of \$6.* The condition is $36 - 4Q = 2Q + 6$, so $Q = 5$ and $P = 36 - 10 = 26$. The fare rises by \$2, only a third of the tax.
>
> Consumer surplus: $\tfrac12 \times 5 \times (36 - 26) = 25$. Tax revenue: $6 \times 5 = 30$. Producer surplus: revenue net of tax minus variable cost, $(26 - 6) \times 5 - 25 = 75$; profit $75 - 50 = 25$. Total surplus including the tax revenue: $25 + 30 + 75 = 130$, which equals $W(5) = 180 - 50 = 130$. Deadweight loss $162 - 130 = 32$, up from 18 without the tax. Consumers, the firm and society all lose; only the government gains, as the problem set's solution concludes.
>
> *Profit tax of 30 percent.* The firm keeps $0.7\,\pi(Q)$. Whatever quantity maximizes $\pi$ also maximizes $0.7\,\pi$, so the ferry still sells 6 at \$24. After-tax profit is $0.7 \times 58 = 40.6$ and tax revenue $17.4$. Consumer surplus (36), total surplus (144) and deadweight loss (18) are unchanged: the tax only moves money from the firm to the government.

The contrast is the point of the problem set: a tax on each unit changes the firm's marginal decision and adds to the deadweight loss, while a tax on profit (or a fixed licence fee that is not large enough to drive the firm out) does not change the marginal decision at all.

How much of a per-unit tax does a monopolist pass on? With linear demand $P = a - bQ$ and marginal cost $MC = mQ$ (plus the tax), $a - 2bQ = mQ + t$ gives $Q = (a - t)/(2b + m)$ and so $dP/dt = b/(2b + m)$. A competitive market with the same curves has $dP/dt = b/(b + m)$, as Chapter 11 found. For the ferry ($b = 2$, $m = 2$) the monopolist passes on $\tfrac13$ and a competitive industry would pass on $\tfrac12$; with constant marginal cost ($m = 0$) the monopolist passes on $\tfrac12$ and a competitive industry all of it. With straight-line demand and marginal cost of the form $mQ$ (or constant), a monopolist passes on less of a tax than a competitive industry would. (Beyond the course: with sufficiently convex demand, such as constant elasticity, a monopolist can pass on *more* than the tax.)

### A per-unit subsidy, and the cap that does the same job

Run the tax in reverse: a subsidy of $s$ per unit lowers the monopolist's effective marginal cost to $MC - s$. Choose $s$ so that the monopolist produces the efficient quantity. For the ferry, $36 - 4Q = 2Q - s$ gives $Q = (36 + s)/6$, which equals 9 when $s = 18$. The fare at $Q = 9$ is \$18, the competitive price.

The cap of \$18 in Section 12.11 reached the same quantity. Both policies remove the deadweight loss. They differ in who pays. Under the subsidy, taxpayers pay $18 \times 9 = 162$ and the ferry's profit rises to $18 \times 9 + 162 - 131 = 193$; under the cap the ferry's profit falls to 31 and nobody pays a subsidy. Consumer surplus is 81 in both cases. The midterm's official answer makes exactly this point: the two policies have the same efficiency but very different distributional consequences, the subsidy raising the firm's profit at taxpayers' expense and the cap redistributing some of the firm's profit to consumers. (Counting the subsidy as a cost, total surplus before the fixed cost, the $W$ of Section 12.6, under the subsidy is $81 + 193 + 50 - 162 = 162$, the same as under the cap, $81 + 31 + 50$; and this ignores the deadweight loss of the taxes that fund the subsidy.)

## 12.13 Exercises

1. **(Concept)** True, false or uncertain? Give a reason for each. (a) A monopolist always earns a positive profit. (b) A single-price monopolist with positive marginal cost never chooses a price at which demand is inelastic. (c) A monopolist's marginal revenue curve is always exactly twice as steep as its demand curve. (d) If a monopolist with linear demand and constant marginal cost sees its marginal cost rise by \$1, it raises its price by \$1. (e) A perfectly price-discriminating monopolist produces the efficient quantity.
2. **(Computation)** (Lecture 14's example; Problem Set 6 uses the same demand.) A monopolist faces $P = 24 - Q$ and has cost $C(Q) = 12 + Q^2$. (a) Find $MR$, $MC$, the profit-maximizing quantity and price, and the profit. (b) Find the competitive quantity, price and profit. (c) Compute the five areas A to E of Lecture 14's deadweight-loss figure (labelled as in Section 12.6) and the deadweight loss. (d) Show that selling a seventh unit would lower profit. (e) Verify the inverse-elasticity rule at the optimum.
3. **(Computation)** (Adapted from Problem Set 7.) A monopolist faces demand $Q = 48 - P$ and has cost $C(Q) = Q^2$. (a) Find the profit-maximizing price, quantity and profit. (b) Find the socially optimal price and quantity, and compute consumer surplus, producer surplus and deadweight loss under monopoly. (c) The government imposes a price ceiling of \$34. Find output, profit, consumer surplus and deadweight loss, and explain why the deadweight loss changed. (d) Which price ceiling maximizes total surplus? Find output, profit and deadweight loss there. (e) Repeat (c) for a ceiling of \$28, and compare.
4. **(Computation)** (a) A monopolist faces constant-elasticity demand with $\varepsilon = -4$ and has a constant marginal cost of \$12. Find its price. (b) A monopolist charges \$50 for a good with marginal cost \$30. Assuming it maximizes profit, what is the elasticity of demand at its current price? (c) A monopolist with positive marginal cost reports that demand for its product has an elasticity of $-0.8$ at its current price. What can you conclude? (d) With constant-elasticity demand, by what percentage does the monopoly price change when marginal cost rises by 10 percent?
5. **(Proof)** Let $P(Q)$ be a differentiable inverse demand curve with $P'(Q) < 0$. (a) Derive $MR = P(1 + 1/\varepsilon)$. (b) Prove that $MR(Q) < P(Q)$ for every $Q > 0$. (c) Prove that if marginal cost is positive at the profit-maximizing output, then $\varepsilon < -1$ there. (d) For $P = a - bQ$, show that $MR = 0$ exactly where $\varepsilon = -1$.
6. **(Proof)** Let demand be $P = a - bQ$ and marginal cost a constant $c$, with $a > c \ge 0$ and $b > 0$, and no fixed cost. (a) Derive $Q_m$, $P_m$, $Q_c$. (b) Show that consumer surplus under monopoly is $(a - c)^2/(8b)$, profit is $(a - c)^2/(4b)$ and deadweight loss is $(a - c)^2/(8b)$, and that these add up to the competitive total surplus. (c) Check your formulas with $a = 36$, $b = 2$, $c = 12$.
7. **(Computation)** (Adapted from Midterm 3, 2007.) A firm has a monopoly in a market for specialised chips. Producing $X$ chips costs $C(X) = X^2$, and demand is $P = 60 - 4X$. (a) Find marginal cost. (b) Find the profit-maximizing output and price. (c) Find the output that maximizes total surplus. (d) Find a price cap that induces the monopolist to produce the efficient output. (e) Instead, the government pays a subsidy of $s$ per chip. Find output as a function of $s$, and the subsidy that induces the efficient output. (f) Compare the cap and the subsidy: consumer surplus, profit, cost to taxpayers, total surplus. Why might someone prefer one to the other?
8. **(Computation)** A monopolist faces $P = 60 - Q$ and has constant marginal cost 10, with no fixed cost. (a) Find the monopoly outcome, profit and deadweight loss. (b) A tax of \$10 per unit is imposed. Find the new price, quantity, tax revenue, consumer surplus, profit and deadweight loss. By how much does the price rise? (c) Compare with a competitive industry with the same marginal cost. (d) Instead, a 50 percent tax on profit is imposed. What changes?
9. **(Concept and computation)** A monopolist has marginal cost $MC = Q$. (a) Demand is $P = 30 - Q$: find the monopoly quantity and price. (b) Demand is instead $P = 35 - 3Q$: find the monopoly quantity and price. (c) Use (a) and (b) to explain why a monopolist has no supply curve. (d) Verify the inverse-elasticity rule in both cases.
10. **(Computation)** A rail line has demand $P = 70 - Q$ and cost $C(Q) = 500 + 10Q$. (a) Show that average cost falls at every output, and compare the average cost of one firm serving 50 units with that of two firms serving 25 each. (b) Find the unregulated monopoly outcome and profit. (c) Find the outcome under marginal-cost pricing and the subsidy needed. (d) Find the outcome under average-cost pricing. (e) Tabulate consumer surplus, profit, total surplus and deadweight loss for the three regimes.
11. **(Computation)** A monopolist sells in two separated markets with inverse demands $P_1 = 100 - Q_1$ and $P_2 = 60 - Q_2$, at constant marginal cost 20. (a) Find the profit-maximizing prices and quantities if it can charge different prices, and the profit. (b) Find the profit-maximizing single price, quantities and profit. (c) Verify the inverse-elasticity rule in each market under (a). (d) Compare total surplus in (a) and (b), and explain the difference.
12. **(Application)** Change market 2 of Exercise 11 to $P_2 = 40 - Q_2$. (a) Show that with a single price the monopolist serves only market 1. (b) Find the outcome with price discrimination. (c) Who gains and who loses from allowing discrimination? Compute the change in total surplus.
13. **(Computation)** (Adapted from Problem Set 7.) A streaming service has one heavy user with inverse demand $P = 10 - x$ and one light user with $P = 6 - x$ for hours of content per month; marginal cost is zero, and the service sells packages (a number of hours for a fixed fee). (a) If it can tell the users apart, what packages and fees does it offer, and what is its profit? (b) If it cannot tell them apart and offers the packages from (a), what is the most it can charge for the heavy package? (c) Let the light package contain $x_L$ hours. Find the profit-maximizing $x_L$, both fees and the profit. (d) Check that neither user wants the other's package at your answer to (c).
14. **(Concept)** For each practice, say whether it is best described as first-, second- or third-degree price discrimination, what signal or choice separates buyers, and how resale is prevented: (a) cheaper cinema tickets for afternoon shows; (b) a theme park's discount for local residents; (c) "buy two, get the third free"; (d) airfares that rise as the departure date approaches; (e) an online retailer setting prices by the buyer's internet address; (f) "basic" and "professional" versions of the same software.
15. **(Computation)** (Lecture 15's regulation example.) Use $P = 24 - Q$ and $C(Q) = 12 + Q^2$. (a) A regulator caps the price at the competitive level, \$16. Find output and deadweight loss. (b) A regulator who suspects the firm of exaggerating its costs sets a cap of \$10. Find output, the shortage, consumer surplus, profit and the deadweight loss, and compare with the unregulated monopoly. (c) What is the lowest cap at which the firm can still cover its total costs?
16. **(Application)** A drug is sold competitively at marginal cost 10, with demand $P = 30 - Q$. (a) Find consumer and total surplus. A firm invents and patents an improved version, also with marginal cost 10, and sells it as a monopolist. (b) If demand for the improved drug is $P = 60 - Q$, find the monopoly outcome, consumer surplus, profit and deadweight loss. (c) Repeat for demand $P = 34 - Q$. (d) In which case are consumers better off with the patent? What does this say about the case for patents?
17. **(Proof)** (Two-part tariffs.) 100 identical consumers each have inverse demand $P = 20 - 2x$, and marginal cost is a constant 4. (a) Find the single-price monopoly outcome and profit. (b) Find the two-part tariff (per-unit price and entry fee) that maximizes profit if the per-unit price is set equal to marginal cost, and the profit. (c) Prove that, among all two-part tariffs with identical consumers, the profit-maximizing per-unit price equals marginal cost. (Hint: write profit per consumer as margin times quantity plus the fee, and use $d\,\text{CS}/dp = -x(p)$.)

### Solutions

> **Solution 12.1**
>
> (a) False. Profit depends on how demand compares with costs. If average cost lies above the demand curve at every output, the monopolist loses money at every price; in the short run it operates if price covers average variable cost, and in the long run it exits. Monopoly guarantees market power, not profit.
>
> (b) True. At the optimum $MR = MC > 0$, and $MR = P(1 + 1/\varepsilon)$ is positive only if $\varepsilon < -1$. If demand were inelastic, raising the price would raise revenue and lower cost.
>
> (c) False. That is a property of straight-line demand only. For curved demand the slope of $MR$ is $2P'(Q) + QP''(Q)$, which equals twice the slope of demand only when $P'' = 0$. What is always true is that $MR$ lies below demand.
>
> (d) False. With $P = a - bQ$ and constant marginal cost $c$, $P_m = (a + c)/2$, so a \$1 rise in $c$ raises the price by \$0.50. More generally the pass-through is $b/(2b + m)$ when marginal cost has slope $m$.
>
> (e) True. A perfect discriminator has no poisoning effect: its marginal revenue is the demand price, so it produces until demand meets marginal cost, the efficient quantity. Problem Set 7's official answer agrees.

> **Solution 12.2**
>
> (a) $R = (24 - Q)Q$, so $MR = 24 - 2Q$; $MC = 2Q$. Setting $24 - 2Q = 2Q$ gives $Q_m = 6$, then $P_m = 24 - 6 = 18$. Profit: $18 \times 6 - (12 + 36) = 108 - 48 = 60$.
>
> (b) Competition: $24 - Q = 2Q$ gives $Q_c = 8$, $P_c = 16$. Profit at that point: $16 \times 8 - (12 + 64) = 128 - 76 = 52$.
>
> (c) $A = \tfrac12 \times 6 \times (24 - 18) = 18$. $B = 6 \times (18 - 16) = 12$. $C = \tfrac12 \times (8 - 6) \times (18 - 16) = 2$. $D = \int_0^6 (16 - 2Q)\,dQ = 96 - 36 = 60$. $E = \tfrac12 \times (8 - 6) \times (16 - 12) = 4$, since $MC(6) = 12$. These are the values printed on the lecture's figure. Deadweight loss $C + E = 6$. Check: $W(Q) = \int_0^Q (24 - 3q)\,dq = 24Q - 1.5Q^2$ gives $W(8) = 96$ and $W(6) = 90$, a difference of 6. Under monopoly consumer surplus is $A = 18$ and producer surplus $B + D = 72$, which are the answers of the Problem Set 6 solution video.
>
> (d) To sell 7 the price must be 17. Revenue rises from $108$ to $119$, by 11 (17 on the new unit minus \$1 on each of 6 old units). Cost rises by $C(7) - C(6) = 61 - 48 = 13$ (the lecture approximates marginal cost by $MC(7) = 14$). Either way profit falls.
>
> (e) Demand is $Q = 24 - P$, so $dQ/dP = -1$ and at the optimum $\varepsilon = -18/6 = -3$. The rule predicts a mark-up of $\tfrac13$; indeed $(18 - 12)/18 = \tfrac13$.

> **Solution 12.3**
>
> (a) Inverse demand $P = 48 - Q$, so $MR = 48 - 2Q$; $MC = 2Q$. Then $48 - 2Q = 2Q$ gives $Q = 12$, $P = 36$, profit $36 \times 12 - 144 = 432 - 144 = 288$.
>
> (b) Efficiency: $48 - Q = 2Q$ gives $Q = 16$, $P = 32$. Under monopoly $CS = \tfrac12 \times 12 \times (48 - 36) = 72$, $PS = 288$ (with no fixed cost, producer surplus equals profit), and $\text{DWL} = \tfrac12 \times (16 - 12) \times (36 - 24) = 24$, since $MC(12) = 24$. Check: maximum total surplus is $\int_0^{16}(48 - 3q)\,dq = 768 - 384 = 384 = 72 + 288 + 24$.
>
> (c) At a ceiling of \$34 buyers want $48 - 34 = 14$, and $MC(14) = 28 < 34$, so the firm sells 14 at \$34 (Lecture 15: the cap flattens marginal revenue at \$34 out to $Q = 14$). Profit $34 \times 14 - 196 = 280$. $CS = \tfrac12 \times 14 \times 14 = 98$. $\text{DWL} = \tfrac12 \times (16 - 14) \times (34 - 28) = 6$. Check: $98 + 280 + 6 = 384$. The deadweight loss is smaller because output is higher: the ceiling removes the poisoning effect up to $Q = 14$.
>
> (d) The ceiling at the competitive price, \$32: output 16, profit $32 \times 16 - 256 = 256$, consumer surplus $\tfrac12 \times 16 \times 16 = 128$, deadweight loss 0.
>
> (e) At \$28 the ceiling is below the competitive price. The firm produces where $MC = 28$, so $Q = 14$, while buyers want 20: a shortage of 6. Profit $28 \times 14 - 196 = 196$. Deadweight loss is again $384 - W(14) = 384 - 378 = 6$, the same as at \$34, because output is the same. Consumer surplus (with the 14 units going to the highest-value buyers) is $378 - 196 = 182$. A ceiling \$2 above the competitive price and one \$4 below it cost the same here: above, output is $16 - \delta$ for a ceiling $\delta$ too high, with loss $\tfrac32\delta^2$; below, output is $16 - \delta/2$ for a ceiling $\delta$ too low, with loss $\tfrac32(\delta/2)^2$. (A ceiling of \$30, \$2 too low, would give $Q = 15$ and a loss of only 1.5.) The low ceiling also creates a shortage.

> **Solution 12.4**
>
> (a) $P = MC/(1 + 1/\varepsilon) = 12/(1 - \tfrac14) = 12/\tfrac34 = 16$.
>
> (b) Mark-up $(50 - 30)/50 = 0.4 = -1/\varepsilon$, so $\varepsilon = -2.5$.
>
> (c) It cannot be maximizing profit. With $\varepsilon = -0.8$, $MR = P(1 - 1.25) = -0.25P < 0 < MC$. Raising the price would raise revenue and lower costs; the firm should raise its price until demand becomes elastic.
>
> (d) $P = MC \cdot \dfrac{1}{1 + 1/\varepsilon}$, and the factor is a constant, so the price is proportional to marginal cost: it also rises by 10 percent.

> **Solution 12.5**
>
> (a) $R = P(Q)Q$, so $MR = P + QP'(Q) = P\big(1 + \tfrac{Q}{P}P'(Q)\big)$. Since $P$ is strictly decreasing, $P'(Q) = 1/(dQ/dP)$, so $\tfrac{Q}{P}P'(Q) = 1\big/\big(\tfrac{dQ}{dP}\tfrac{P}{Q}\big) = 1/\varepsilon$.
>
> (b) $MR - P = QP'(Q)$. For $Q > 0$ and $P'(Q) < 0$ this product is negative, so $MR < P$.
>
> (c) At an interior optimum $MR = MC > 0$. Since $P > 0$, $P(1 + 1/\varepsilon) > 0$ requires $1 + 1/\varepsilon > 0$, that is $1/\varepsilon > -1$. As $\varepsilon < 0$, multiply both sides by $\varepsilon$ and reverse the inequality: $1 < -\varepsilon$, so $\varepsilon < -1$.
>
> (d) $MR = a - 2bQ = 0$ at $Q = a/(2b)$, where $P = a/2$. There $\varepsilon = \tfrac{dQ}{dP}\tfrac{P}{Q} = -\tfrac1b \cdot \tfrac{a/2}{a/(2b)} = -\tfrac1b \cdot b = -1$.

> **Solution 12.6**
>
> (a) $MR = a - 2bQ = c$ gives $Q_m = (a - c)/(2b)$, and $P_m = a - bQ_m = a - (a - c)/2 = (a + c)/2$. Competition: $a - bQ = c$ gives $Q_c = (a - c)/b = 2Q_m$.
>
> (b) Consumer surplus is the triangle with base $Q_m$ and height $a - P_m = (a - c)/2$: $\tfrac12 \cdot \tfrac{a - c}{2b} \cdot \tfrac{a - c}{2} = \tfrac{(a - c)^2}{8b}$. Profit is $(P_m - c)Q_m = \tfrac{a - c}{2} \cdot \tfrac{a - c}{2b} = \tfrac{(a - c)^2}{4b}$. Deadweight loss is the triangle with base $Q_c - Q_m = \tfrac{a - c}{2b}$ and height $P_m - c = \tfrac{a - c}{2}$: $\tfrac{(a - c)^2}{8b}$. The sum is $(a - c)^2\big(\tfrac18 + \tfrac28 + \tfrac18\big)/b = \tfrac{(a - c)^2}{2b}$, which is the competitive surplus $\tfrac12 \cdot Q_c \cdot (a - c)$.
>
> (c) $a - c = 24$, $b = 2$: $Q_m = 6$, $P_m = 24$, $Q_c = 12$; $CS = 576/16 = 36$, profit $576/8 = 72$, $\text{DWL} = 36$, total $144 = \tfrac12 \times 12 \times 24$. Direct check: profit $(24 - 12) \times 6 = 72$.

> **Solution 12.7**
>
> (a) $MC = 2X$.
>
> (b) $R = (60 - 4X)X$, so $MR = 60 - 8X$. Then $60 - 8X = 2X$ gives $X_m = 6$, $P = 60 - 24 = 36$. Profit $36 \times 6 - 36 = 180$.
>
> (c) $60 - 4X = 2X$ gives $X = 10$ (price 20).
>
> (d) A cap at \$20, the price at which buyers demand 10. Below 10 units the firm's marginal revenue is the flat \$20, so it produces where $2X = 20$, $X = 10$.
>
> (e) The subsidy adds $s$ to marginal revenue (or subtracts it from marginal cost): $60 - 8X + s = 2X$, so $X(s) = (60 + s)/10 = 6 + s/10$. Setting $X = 10$ gives $s = 40$.
>
> (f) Both give 10 chips at a price of \$20, so consumer surplus is $\tfrac12 \times 10 \times 40 = 200$ in both. Under the cap, profit is $20 \times 10 - 100 = 100$ and taxpayers pay nothing. Under the subsidy, taxpayers pay $40 \times 10 = 400$ and profit is $200 + 400 - 100 = 500$. Total surplus is $200 + 100 = 300$ under the cap and $200 + 500 - 400 = 300$ under the subsidy, the maximum (compared with $72 + 180 = 252$ unregulated). Same efficiency, different distribution: the subsidy enriches the firm at taxpayers' expense, the cap transfers profit to consumers. (The subsidy also needs tax revenue, raised with its own deadweight loss.)

> **Solution 12.8**
>
> (a) $MR = 60 - 2Q = 10$ gives $Q = 25$, $P = 35$, profit $25 \times 25 = 625$, $CS = \tfrac12 \times 25 \times 25 = 312.5$. Maximum surplus (at $Q = 50$) is $\tfrac12 \times 50 \times 50 = 1250$, so $\text{DWL} = 1250 - 937.5 = 312.5$, in the ratio 1 : 2 : 1 of Exercise 6.
>
> (b) Marginal cost becomes 20: $60 - 2Q = 20$ gives $Q = 20$, $P = 40$. The price rises by \$5, half the tax. Tax revenue $10 \times 20 = 200$; $CS = \tfrac12 \times 20 \times 20 = 200$; profit $(40 - 20) \times 20 = 400$. Total surplus including tax revenue $800$; $\text{DWL} = 1250 - 800 = 450$, up by 137.5.
>
> (c) A competitive industry would price at marginal cost: 10 before the tax and 20 after, a rise of the full \$10 (with constant marginal cost, the pass-through $b/(b + m)$ is 1, against $b/(2b + m) = \tfrac12$ for the monopolist).
>
> (d) Nothing changes in the market: maximizing $0.5\,\pi$ gives the same $Q = 25$, $P = 35$. After-tax profit is 312.5 and tax revenue 312.5; consumer surplus and deadweight loss are unchanged.

> **Solution 12.9**
>
> (a) $MR = 30 - 2Q = Q$ gives $Q = 10$, $P = 20$.
>
> (b) $MR = 35 - 6Q = Q$ gives $Q = 5$, $P = 35 - 15 = 20$.
>
> (c) The same firm with the same costs charges the same price, \$20, but sells 10 in one case and 5 in the other. A supply curve would assign one quantity to each price, so no such curve can describe this firm. Its choice depends on the whole demand curve, not just on a price.
>
> (d) Case (a): $MC = 10$, $\varepsilon = -1 \times 20/10 = -2$, mark-up $(20 - 10)/20 = \tfrac12 = -1/\varepsilon$. Case (b): demand $Q = (35 - P)/3$, so $dQ/dP = -\tfrac13$ and $\varepsilon = -\tfrac13 \times 20/5 = -\tfrac43$; $MC = 5$, mark-up $(20 - 5)/20 = \tfrac34 = -1/\varepsilon$. The steeper, less elastic demand supports a larger mark-up over a lower marginal cost, giving the same price.

> **Solution 12.10**
>
> (a) $AC = 500/Q + 10$ is decreasing because $500/Q$ is. One firm at 50: $AC = 10 + 10 = 20$. Two firms at 25 each: $AC = 20 + 10 = 30$. Splitting raises average cost by half, because the fixed cost is paid twice.
>
> (b) $MR = 70 - 2Q = 10$ gives $Q = 30$, $P = 40$, profit $1200 - (500 + 300) = 400$.
>
> (c) $P = 10$ gives $Q = 60$; revenue 600, cost 1100, loss 500, so the subsidy must be 500.
>
> (d) $70 - Q = 500/Q + 10$ gives $Q^2 - 60Q + 500 = 0$, so $Q = \tfrac12(60 \pm \sqrt{3600 - 2000}) = \tfrac12(60 \pm 40)$: $Q = 50$ (or 10). Take $Q = 50$, $P = 20 = AC(50)$; profit 0.
>
> (e) With $W(Q) = 60Q - Q^2/2 - 500$:
>
> | Regime | $Q$ | CS | Profit | $W$ | DWL |
> |---|---|---|---|---|---|
> | Monopoly | 30 | 450 | 400 | 850 | 450 |
> | Average-cost pricing | 50 | 1250 | 0 | 1250 | 50 |
> | Marginal-cost pricing | 60 | 1800 | $-500$ | 1300 | 0 |
>
> Check the first row: $W(30) = 1800 - 450 - 500 = 850 = 450 + 400$.

> **Solution 12.11**
>
> (a) Market 1: $100 - 2Q_1 = 20$ gives $Q_1 = 40$, $P_1 = 60$. Market 2: $60 - 2Q_2 = 20$ gives $Q_2 = 20$, $P_2 = 40$. Profit $40 \times 40 + 20 \times 20 = 2000$.
>
> (b) For $P \le 60$ both markets buy: $Q = (100 - P) + (60 - P) = 160 - 2P$, so $P = 80 - Q/2$ and $MR = 80 - Q$. Setting $MR = 20$ gives $Q = 60$, $P = 50 \le 60$, as assumed. Then $Q_1 = 50$, $Q_2 = 10$, profit $(50 - 20) \times 60 = 1800$. (Serving only market 1 at its own best price, 60, would earn 1600.)
>
> (c) $\varepsilon_1 = -1 \times 60/40 = -1.5$, mark-up $(60 - 20)/60 = \tfrac23 = 1/1.5$. $\varepsilon_2 = -1 \times 40/20 = -2$, mark-up $(40 - 20)/40 = \tfrac12$. The less elastic market pays more.
>
> (d) Single price: $CS = \tfrac12 \times 50^2 + \tfrac12 \times 10^2 = 1250 + 50 = 1300$, total surplus $1300 + 1800 = 3100$. Discrimination: $CS = \tfrac12 \times 40^2 + \tfrac12 \times 20^2 = 800 + 200 = 1000$, total $1000 + 2000 = 3000$. Total output is 60 in both, but discrimination gives units to market-2 buyers valuing them at 40 while market-1 buyers who value them at up to 60 go without: the same output is allocated less efficiently, and total surplus falls by 100.

> **Solution 12.12**
>
> (a) If both markets are served ($P \le 40$), profit is $(P - 20)(140 - 2P)$, whose derivative $180 - 4P$ is positive for all $P \le 40$; the best such price is 40, with profit $20 \times 60 = 1200$. Serving market 1 alone, the best price is 60 with profit 1600. So the single price is 60 and market 2 (whose highest willingness to pay is 40) buys nothing.
>
> (b) Market 1 as before: 40 units at 60. Market 2: $40 - 2Q_2 = 20$ gives $Q_2 = 10$, $P_2 = 30$. Profit $1600 + 100 = 1700$.
>
> (c) Market-1 buyers are unaffected (same price). Market-2 buyers gain $\tfrac12 \times 10 \times 10 = 50$. The firm gains 100. Nobody loses: total surplus rises by 150. When discrimination opens a market that a single price would leave unserved, it can be a Pareto improvement.

> **Solution 12.13**
>
> (a) Heavy: 10 hours for $\tfrac12 \times 10 \times 10 = 50$. Light: 6 hours for $\tfrac12 \times 6 \times 6 = 18$. Profit 68.
>
> (b) The heavy user values the light package at $\int_0^6 (10 - x)\,dx = 60 - 18 = 42$, so buying it leaves $42 - 18 = 24$. The heavy package must leave at least 24: fee $\le 50 - 24 = 26$. Profit $18 + 26 = 44$.
>
> (c) Light fee $= 6x_L - x_L^2/2$; heavy user's value of the light package $10x_L - x_L^2/2$; information rent $4x_L$; heavy fee $= 50 - 4x_L$. Profit $\pi = 50 + 2x_L - x_L^2/2$, so $\pi' = 2 - x_L = 0$ at $x_L = 2$. Light fee $12 - 2 = 10$, heavy fee $50 - 8 = 42$, profit $52$. (Selling only the heavy package, at 50, would earn less.)
>
> (d) Heavy user: heavy package gives $50 - 42 = 8$; light package gives $(20 - 2) - 10 = 8$. Indifferent; the firm can shade the heavy fee by a cent to break the tie. Light user: light package gives 0; the heavy package is worth only $\int_0^6 (6 - x)\,dx = 18$ to the light user (she values nothing beyond 6 hours), which is less than 42.

> **Solution 12.14**
>
> (a) Third degree: time of day signals free time and lower income, hence more elastic demand. Resale is limited because tickets are for a specific showing, and an afternoon ticket is useless in the evening.
>
> (b) Third degree: residence, checked by proof of address. Resale is prevented by checking identification at the gate.
>
> (c) Second degree: the price per unit depends on the quantity the buyer chooses; buyers sort themselves. Resale is possible but costly for small items.
>
> (d) Mainly third degree in the lecture's reading: booking date is a signal that separates business from leisure travellers. Because travellers choose when to book, it has a self-selection (second-degree) element too. Resale is prevented by named tickets.
>
> (e) Close to first degree in intent (a price tailored to each buyer's signal) but in practice a fine form of third degree, since the address is only a noisy signal. Lecture 15 says it was as close as we have come to perfect discrimination, and that it was stopped.
>
> (f) Second degree (versioning): buyers choose the version; the basic version is deliberately limited so that high-value buyers prefer the professional one. Licences tied to the buyer limit resale.

> **Solution 12.15**
>
> Total surplus is $W(Q) = \int_0^Q (24 - 3q)\,dq = 24Q - 1.5Q^2$, with maximum $W(8) = 96$.
>
> (a) Buyers want 8 at \$16 and $MC(8) = 16$, so the firm produces 8: the competitive outcome, $\text{DWL} = 0$.
>
> (b) At \$10 the firm produces where $2Q = 10$, so $Q = 5$, while buyers want $24 - 10 = 14$: a shortage of 9. With the 5 units going to the highest-value buyers, $CS = \int_0^5 (24 - q - 10)\,dq = 70 - 12.5 = 57.5$. Profit $10 \times 5 - (12 + 25) = 13$. $W(5) = 120 - 37.5 = 82.5$, so $\text{DWL} = 13.5$, more than twice the unregulated monopoly's 6. Consumers are better off than under monopoly (57.5 against 18) but society is worse off. Losing the sixth unit alone costs $W(6) - W(5) = 7.5$, more than the whole monopoly loss of 6.
>
> (c) For a cap $\bar P \le 16$, $Q = \bar P/2$ and profit is $\bar P^2/2 - 12 - \bar P^2/4 = \bar P^2/4 - 12$, which is non-negative when $\bar P \ge \sqrt{48} \approx 6.93$.

> **Solution 12.16**
>
> (a) $Q = 20$ at $P = 10$, $CS = \tfrac12 \times 20 \times 20 = 200$, which is also total surplus (zero profit).
>
> (b) $MR = 60 - 2Q = 10$ gives $Q = 25$, $P = 35$. $CS = \tfrac12 \times 25 \times 25 = 312.5$, profit $25 \times 25 = 625$, $\text{DWL} = \tfrac12 \times 25 \times 25 = 312.5$ (relative to competitive sale of the new drug at $Q = 50$).
>
> (c) $MR = 34 - 2Q = 10$ gives $Q = 12$, $P = 22$. $CS = \tfrac12 \times 12 \times 12 = 72$, profit $12 \times 12 = 144$, $\text{DWL} = 72$.
>
> (d) In (b) consumers gain (312.5 against 200) even at the monopoly price, as in Lecture 15's welfare-increasing figure. In (c) they lose (72 against 200), as in the welfare-decreasing figure: a small improvement converted a competitive market into a monopoly. Total surplus before research costs rises in both cases (937.5 and 216 against 200), but in (c) only by 16, which may not cover the research. Patents are most valuable for large innovations and most costly for near-copies.

> **Solution 12.17**
>
> (a) Market demand: each consumer buys $x = (20 - P)/2$, so $Q = 100x = 1000 - 50P$ and $P = 20 - Q/50$. $MR = 20 - Q/25 = 4$ gives $Q = 400$ ($x = 4$ each) and $P = 12$. Profit $(12 - 4) \times 400 = 3200$.
>
> (b) Per-unit price 4: each consumer buys $x = 8$. Consumer surplus per person $\tfrac12 \times 8 \times (20 - 4) = 64$, so the fee is 64 and profit is $100 \times 64 = 6400$, the whole efficient surplus.
>
> (c) With per-unit price $p$ each consumer buys $x(p)$ and gets $\text{CS}(p)$, the most she will pay as a fee. Profit per consumer is $\pi(p) = (p - c)\,x(p) + \text{CS}(p)$. Since $\text{CS}(p) = \int_p^{\infty} x(t)\,dt$, $\text{CS}'(p) = -x(p)$. Then $\pi'(p) = x(p) + (p - c)\,x'(p) - x(p) = (p - c)\,x'(p)$. With $x'(p) < 0$, $\pi'(p) > 0$ for $p < c$ and $\pi'(p) < 0$ for $p > c$, so profit is maximized at $p = c$. Here: $\pi(p) = (p - 4)(20 - p)/2 + (20 - p)^2/4$ and $\pi'(p) = -(p - 4)/2$, zero at $p = 4$, with $\pi(4) = 64$.

## 12.14 Summary

A monopolist is the only seller, so it faces the downward-sloping market demand curve and chooses a point on it. To sell one more unit it must lower the price on every unit, so its marginal revenue is below the price: $MR = P + Q\,P'(Q) = P(1 + 1/\varepsilon)$. It produces where $MR = MC$ and then charges the price the demand curve gives for that quantity. The result is a price above marginal cost, by a mark-up that is larger the less elastic demand is, and an output below the competitive level. The units between the monopoly and competitive outputs are worth more to buyers than they cost to produce, yet go unsold: that is the deadweight loss of monopoly.

Monopolies arise from cost advantages, most importantly natural monopoly with large fixed costs and declining average cost, and from government, most importantly patents, which trade monopoly pricing for incentives to innovate. A price cap at the competitive level can in principle turn a monopolist into a price taker, but the regulator rarely knows the firm's costs, and a cap set too low can do more harm than the monopoly itself. When average cost falls throughout, marginal-cost pricing makes a loss, and regulators must choose between a subsidy and average-cost pricing.

When the monopolist can charge different prices, the single-price analysis changes. A perfect discriminator removes the poisoning effect, produces the efficient quantity and takes all the surplus. Real firms discriminate imperfectly, by groups identified through signals of willingness to pay, or by menus that make buyers sort themselves; the effect on total surplus depends on what happens to output.

- Marginal revenue: $MR = P + Q\,P'(Q) = P(1 + 1/\varepsilon) < P$; for $P = a - bQ$, $MR = a - 2bQ$.
- Monopoly recipe: $MR(Q_m) = MC(Q_m)$, then $P_m = P(Q_m)$; check $P_m \ge AVC$.
- Inverse-elasticity rule: $(P - MC)/P = -1/\varepsilon$; a monopolist operates only where demand is elastic.
- A monopolist has no supply curve: its price and quantity depend on the whole demand curve.
- Deadweight loss: the surplus on units between $Q_m$ and $Q_c$; for linear demand and constant cost, $(a - c)^2/(8b)$, with consumer surplus, profit and deadweight loss in the ratio 1 : 2 : 1.
- Natural monopoly: declining average cost; one firm is efficient but under-produces. A competitive-price cap fixes it in theory; information problems and capture make it hard in practice. With $MC < AC$, marginal-cost pricing needs a subsidy, average-cost pricing breaks even with a small deadweight loss.
- Taxes: a per-unit tax raises price by less than the tax (for linear demand) and adds deadweight loss; a profit tax changes nothing at the margin.
- Price discrimination needs market power, segmentation and no resale. Perfect: efficient, zero consumer surplus. By groups: equal marginal revenue, higher price where demand is less elastic, welfare effect ambiguous. By menus: information rents and a smaller package for low-value buyers.

## Sources

Course materials (MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/):

- Lecture 14, Monopoly I: video transcript (Fall 2011, with the Fall 2010 version of the same lecture) and figure handout (Figures 14-1 to 14-6: marginal revenue for competitive and monopolistic firms, profit maximization, deadweight loss of monopoly, social welfare with perfect price discrimination).
- Lecture 15, Monopoly II: video transcript (Fall 2011, with the Fall 2010 version) and figure handout (Figures 15-1 to 15-3: cost curves for a water utility, welfare-increasing and welfare-decreasing patent monopoly, optimal price regulation). Source of the price-discrimination examples, natural monopoly, patents, regulation and contestable markets.
- Problem Set 6, Question 4, and its solution video (monopoly surplus, per-unit tax and profit tax); Exercises 2 and 8 and Section 12.12 draw on it.
- Problem Set 7, Questions 1(b), 1(d), 2 and 3, the solution video for Question 2 (song bundles and two-part tariffs) and the written solutions; Exercises 3 and 13 are adapted from Questions 3 and 2, and Section 12.11 uses Question 1(d).
- Midterm 3 (2007), Question 3, and solutions (monopoly with a price cap and a per-unit subsidy); Exercise 7 is adapted from it.

All numbers in the worked examples and exercises are the author's own, except those stated in the lectures (the lecture example of Exercises 2 and 15).

Supplementary reading (the course's assigned textbook, not part of the lectures): Rittenberg and Tregarthen, *Principles of Microeconomics*, Chapter 10 (Monopoly), for sources of monopoly power, the comparison of monopoly with perfect competition and public policy toward monopoly, and the price-discrimination section of Chapter 11 (The World of Imperfect Competition), for the three conditions for price discrimination, the airline example and the Costa Rica national parks case.

Beyond the course (marked in the text): the names first-, second- and third-degree price discrimination, the welfare analysis of group pricing, the optimal menu with information rents, average-cost pricing and marginal-cost pricing with a subsidy as regulatory practice, and the remark on tax pass-through with convex demand are standard results of intermediate microeconomics.
