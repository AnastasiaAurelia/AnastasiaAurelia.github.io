## 9.1 The missing equation: how much should a firm produce?

A consumer is finished once she has found the tangency between an indifference curve and her budget line. The budget is handed to her. A firm is in a different position. Chapter 8 showed how it produces any given output at least cost: it finds the tangency of an isoquant and an isocost line. But the output itself is not handed to the firm. It must choose how much to produce, and for that choice we need one more equation. In 14.01SC, Jon Gruber calls the extra equation "the market": the market imposes conditions on the firm, and from them the firm works out its quantity $q$.

This chapter solves the firm's problem in the simplest possible market, the benchmark of **perfect competition**. The reward is large. By the end you will be able to take a cost function and a demand curve and compute, with plain algebra, the price, each firm's output, each firm's profit and the number of firms, first in a period when no firm can enter or leave and then in the long run when they can. You will also see why economists treat the long-run competitive industry as a machine that forces every firm to produce as cheaply as the technology allows.

A single running example will carry us through. Every firm in the industry has the cost function

$$
C(q) = 18 + \tfrac12 q^2 ,
$$

where $q$ is the firm's output per period, \$18 is a fixed cost that must be paid however much (or little) the firm produces, and $\tfrac12 q^2$ is the variable cost. We will meet its marginal cost $MC = q$, its average variable cost $AVC = q/2$ and its average total cost $ATC = 18/q + q/2$ again and again. (Chapter 8 defined these curves; we recall each definition when we first need it.)

### What "perfectly competitive" means

Gruber's technical definition is short: a market is perfectly competitive when firms are **price takers** in both the output market and the input markets. No action of a single firm changes the price at which it sells its good, or the prices it pays for its inputs. In terms of Chapter 3's vocabulary, each firm faces perfectly elastic demand for what it sells and perfectly elastic supply of what it buys. This chapter concentrates on the output side and keeps input prices fixed (Section 9.10 relaxes that).

When is this a reasonable description of a market? The lecture lists four conditions.

1. **Identical products.** Buyers regard the output of every firm as the same good. The products need not be physically identical; consumers only have to treat them as interchangeable. Otherwise a firm could charge a little more for whatever makes its product different.
2. **Full information on prices.** Buyers know what every seller charges.
3. **Low transaction (shopping) costs.** Buyers can cheaply switch to the cheapest seller. Conditions 2 and 3 work together: a buyer who cannot find out, or cannot easily go next door, cannot punish a seller who raises the price.
4. **Free entry and exit.** Firms can start up or close down without obstruction. The lecturer asks for trust on this one for now; it matters only in the long run, and Sections 9.8 to 9.10 show why.

Gruber's own example of a market close to these conditions is the vendors selling souvenir statuettes around a big city bus terminal: the goods are the same, the stalls are a few steps apart, and prices are easy to see. He is also frank that no real market meets all four conditions exactly. Perfect competition is a benchmark: a model whose predictions we can compare with the more realistic markets (monopoly, oligopoly) of later chapters.

### Short run and long run, in this chapter

Chapter 8 defined the short run as the period in which capital (and so the fixed cost) is fixed while labor is variable. Here the lecture adds one more condition: **in the short run no firm enters or leaves the industry**. Whichever firms are in the market at the start are in it at the end. Hence in the short run only conditions 1 to 3 matter. Condition 4 comes into play only in the long run, when every input, including the number of firms, can adjust.

## 9.2 Why a single firm faces a flat demand curve

### The real problem

It is easy to say "the firm is a price taker, so its demand curve is horizontal". But the market demand curve for a good slopes downward (Chapter 2); if every vendor refused to sell below \$10, buyers would simply buy fewer statuettes. How can the market demand curve slope while the demand curve of each firm is flat? The answer is that the demand facing one firm is a different object from the demand facing the whole market.

### Residual demand

Fix the price $p$. Let $D(p)$ be the **market demand**: the total quantity buyers want. Suppose all firms *other than* firm $i$ together supply $S_0(p)$ at that price. Buyers first buy everything the others offer, and whatever demand is left over comes to firm $i$. That leftover is the firm's **residual demand**

$$
D_r(p) = D(p) - S_0(p).
$$

A flat residual demand curve would mean that firm $i$ could sell nothing if it charged a hair above the going price, and as much as it likes at the going price. We shall see that it is nearly flat whenever there are many firms.

Differentiate with respect to price:

$$
\frac{dD_r}{dp} = \frac{dD}{dp} - \frac{dS_0}{dp}.
$$

The first term is negative (demand slopes down, and we rule out Giffen goods). The second term, $dS_0/dp$, is positive (the other firms supply more at a higher price), so minus that term is negative as well. Both pieces point the same way. The firm's residual demand falls with price *faster* than the market demand does, because when firm $i$ raises its price, buyers do not only cut back; they also move to the competitors, whose supply is willing to serve them.

### An elasticity formula

To compare, convert to elasticities. Assume that the market has $N$ identical firms, so that each produces $q = Q/N$ and the others together produce $Q_0 = (N-1)q$. The elasticity of firm $i$'s residual demand is

$$
\varepsilon_i = \frac{dD_r}{dp}\cdot\frac{p}{q}
= \frac{dD}{dp}\cdot\frac{p}{q} - \frac{dS_0}{dp}\cdot\frac{p}{q}.
$$

Symbols: $\varepsilon_D = \dfrac{dD}{dp}\dfrac{p}{Q}$ is the elasticity of market demand and $\varepsilon_S$ is the elasticity of market supply (Chapter 3). Now rewrite each term by multiplying and dividing by the right total quantity. For the first term, $q = Q/N$ gives

$$
\frac{dD}{dp}\cdot\frac{p}{q} = \frac{dD}{dp}\cdot\frac{p}{Q}\cdot\frac{Q}{q} = N\,\varepsilon_D .
$$

For the second term, the others supply $Q_0 = (N-1)q$, and since they are identical copies of every firm in the market, their supply has the same elasticity $\varepsilon_S$ as the market supply:

$$
\frac{dS_0}{dp}\cdot\frac{p}{q} = \frac{dS_0}{dp}\cdot\frac{p}{Q_0}\cdot\frac{Q_0}{q} = (N-1)\,\varepsilon_S .
$$

Subtracting,

$$
\boxed{\;\varepsilon_i = N\,\varepsilon_D - (N-1)\,\varepsilon_S\;}
$$

Since $\varepsilon_D < 0$ and $\varepsilon_S > 0$, both terms are negative and the magnitude grows roughly in proportion to $N$.

> **Worked example 9.1: a modest market, a very elastic firm**
>
> Take $N = 100$ firms, market demand elasticity $\varepsilon_D = -1$ and market supply elasticity $\varepsilon_S = 1$. Gruber uses exactly these inputs in the lecture. Then
>
> $\varepsilon_i = 100(-1) - 99(1) = -199.$
>
> The market is of ordinary responsiveness: a 1 percent price rise cuts the market quantity demanded by 1 percent. For one firm the same 1 percent price rise would cut its sales by 199 percent if the slope stayed constant. A cut of more than 100 percent is impossible, so the slope cannot stay constant: the firm's sales vanish at a price rise well under 1 percent. That is as good as saying: "raise your price and your customers are gone."
>
> Sanity check with $N = 1$: $\varepsilon_i = \varepsilon_D - 0\cdot\varepsilon_S = \varepsilon_D$. A lone seller faces the whole market demand, as it should.

Our running example gives numbers that we can check by hand. Suppose $N = 12$ firms, each with $MC = q$. Each firm's supply is $q = p$ (Section 9.7 derives this), so market supply is $Q_s = 12p$. Let market demand be $Q_d = 108 - 6p$. They meet at $p = 6$, $Q = 72$, so $q = 6$. The market elasticities at that point are

$$
\varepsilon_D = -6\cdot\frac{6}{72} = -\frac12, \qquad \varepsilon_S = 12\cdot\frac{6}{72} = 1 .
$$

The firm's residual demand is $D_r(p) = (108 - 6p) - 11p = 108 - 17p$. At $p = 6$ it gives $108 - 102 = 6 = q$, as it must, and its elasticity is $-17\cdot 6/6 = -17$. The formula agrees: $12(-\tfrac12) - 11(1) = -6 - 11 = -17$. The market demand is inelastic ($|\varepsilon_D| = 0.5$), yet the individual firm faces an elasticity of $-17$.

<!-- visual:f9-1 -->

The figure puts the market (left) beside one firm (right). Notice that the same price change moves the market quantity along a steep line but would move the firm's sales along a far flatter one. As $N$ grows the right-hand line approaches a horizontal line at the going price.

### Why marginal revenue equals price

Revenue is $R = p\,q$. For a price taker the price does not depend on $q$, so

$$
MR = \frac{dR}{dq} = p .
$$

For a firm that does face a falling residual demand, the product rule gives $MR = p + q\,\dfrac{dp}{dq} = p\Big(1 + \dfrac{1}{\varepsilon_i}\Big)$, because $\dfrac{q}{p}\dfrac{dp}{dq} = \dfrac{1}{\varepsilon_i}$. With $\varepsilon_i = -199$ the factor is $1 - 1/199 = 0.995$, so $MR$ is within about half a percent of $p$. In the limit of perfectly elastic demand, $\varepsilon_i\to-\infty$ and $MR = p$ exactly. Two things to remember: the model with $MR = p$ is not a separate assumption but the limit of the more general model, and the formula $p(1+1/\varepsilon)$ will be the engine of Chapter 12 (monopoly).

The demand curve for the market is derived from consumers' substitution across goods (Chapters 4 to 6). The demand curve for the firm depends on all of that and also on how many firms there are. That is why we write little $q$ for a firm and big $Q$ for the market, and why we never mix them.

> **Key idea: the price taker**
>
> The firm faces the going price $p$ as a horizontal demand curve, and so $MR = p$. The market demand curve can still slope down. The more identical rivals there are, the more elastic the demand facing each, by the formula $\varepsilon_i = N\varepsilon_D - (N-1)\varepsilon_S$.

## 9.3 Profit: economic versus accounting

Profit is revenue minus cost. Revenue is revenue: the money that comes in. Costs can be measured in two ways, and the difference matters for the whole chapter.

**Accounting costs** are the cash you actually pay out. **Economic costs** are opportunity costs (Chapter 1): they include everything you gave up by using your resources in this business rather than in their best alternative use. **Economic profit** is revenue minus economic cost, and unless we say otherwise, "profit" in economics means economic profit. A firm with zero economic profit is not in trouble; it earns exactly what its owners' time and money would earn elsewhere. A firm with negative economic profit is wasting resources.

> **Worked example 9.2: a profitable business that loses money**
>
> After graduating you run a small web-design studio for a year. You work full time and hire one programmer at \$45,000. You lend the programmer your own laptop, which you could have sold for \$1,500 (for simplicity, assume it is worth nothing after the year, so using it costs you the whole \$1,500). You pay the programmer's salary out of your own savings. Receipts for the year are \$90,000.
>
> Accounting profit: $90{,}000 - 45{,}000 = 45{,}000$, a 50 percent margin on revenue. A bank would be impressed.
>
> Opportunity costs that cash accounting ignores:
>
> - Your own time: you could have earned \$70,000 at a job.
> - Interest on the \$45,000 of your own money paid out, which, if you had kept it in the bank for the year at 3 percent, would have earned \$1,350 (we treat the salary as paid at the start of the year).
> - The laptop, \$1,500.
>
> Total economic cost: $45{,}000 + 70{,}000 + 1{,}350 + 1{,}500 = 117{,}850$. Economic profit: $90{,}000 - 117{,}850 = -27{,}850$.
>
> The business made \$45,000 in cash and still destroyed \$27,850 of value compared with doing something else with the same year, money and laptop.

The lecture's version of this example uses different numbers but reaches the same moral: the accountant stops at the cash figure, while the economist keeps subtracting what the resources could have earned elsewhere.

### Why opportunity cost decides the output, too

The same idea settles a puzzle in the next section. Shouldn't a firm keep producing as long as its total profit is still positive? No. The marginal cost of a unit is what the resources used to make it could have earned elsewhere. Once the price of the next unit falls below its marginal cost, those resources are worth more elsewhere, even if the firm's total profit is still positive. In economics MC is an opportunity cost, and a profit-seeking firm stops where the price no longer exceeds it.

### Free entry and exit are driven by economic profit

When owners decide whether to start, stay in or leave an industry, they compare the industry with their alternatives. That is why entry and exit respond to *economic* profit. A business earning accounting profit of \$45,000 but economic profit of $-\$27{,}850$ is a business its owner should leave. A business earning exactly zero economic profit keeps its owner indifferent between staying and going. The long-run theory of Section 9.8 rests on this: entry stops, and exit stops, when economic profit is zero, which is *not* the same as "firms make no money".

## 9.4 Profit maximization: marginal revenue equals marginal cost

### The problem

The firm picks $q$ to maximize

$$
\pi(q) = R(q) - C(q),
$$

where $\pi$ ("pi") is profit, $R$ is revenue and $C$ is total cost, each as a function of the firm's output $q$. Suppose $R$ and $C$ are smooth. At a maximum the slope of $\pi$ must be zero:

$$
\frac{d\pi}{dq} = \frac{dR}{dq} - \frac{dC}{dq} = 0
\quad\Longleftrightarrow\quad MR = MC .
$$

(The marginal revenue $MR = dR/dq$ is the revenue from the next unit; the marginal cost $MC = dC/dq$ is the cost of the next unit.) For a price taker $MR = p$, so the rule becomes

$$
\boxed{\;p = MC(q)\;}
$$

The lecture's advice is to memorize this one. It says: produce until the cost of the next unit equals the price at which it sells.

### Intuition: climbing a hill

Imagine deciding unit by unit. If the next unit sells for more than it costs to make, producing it raises profit, so make it. If it costs more than it brings in, do not. Profit rises as you add units for which $p > MC$ and falls beyond the point where $p < MC$. The top of the hill is where $p = MC$. This is the same optimization logic as for consumers (Chapter 5), but now the budget is not fixed in advance.

### The second-order condition

Setting a derivative to zero finds a *flat* point, which could be a maximum, a minimum, or a flat stretch. For a flat point to be a maximum, the slope of $\pi$ must be decreasing as $q$ passes through it; $\pi''(q) < 0$ guarantees this (if $\pi'' = 0$ the test is inconclusive). For a price taker $\pi''(q) = -MC'(q)$, so the **second-order condition** is

$$
MC'(q) > 0 :\ \text{marginal cost must be rising at the chosen output.}
$$

If marginal cost is falling at the point where $p = MC$, the point is a profit *minimum*: a slight increase in output would add more to revenue than to cost, so you would move away from it. Worked example 9.4 shows this with numbers.

### A numerical hill

> **Worked example 9.3: the running example at price \$8**
>
> With $C(q) = 18 + \tfrac12 q^2$ we have $MC = q$. At $p = 8$ the rule $p = MC$ gives $q = 8$. Check by computing profit $\pi(q) = 8q - 18 - \tfrac12 q^2$ for every output:
>
> | q | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
> |---|---|---|---|---|---|---|---|---|---|---|---|---|---|
> | profit | -18 | -10.5 | -4 | 1.5 | 6 | 9.5 | 12 | 13.5 | 14 | 13.5 | 12 | 9.5 | 6 |
>
> Profit climbs by smaller and smaller steps and peaks at $q = 8$ with $\pi = 14$. The gain from unit 8 is $\pi(8) - \pi(7) = 0.5$, the gain from unit 9 is $-0.5$. The marginal unit has a cost $C(q) - C(q-1) = q - \tfrac12$, which is just below the price 8 for $q = 8$ (7.5) and just above it for $q = 9$ (8.5).
>
> Check the second-order condition: $MC' = 1 > 0$. Check also that the firm's profit equals the area of a rectangle: $ATC(8) = 18/8 + 4 = 6.25$, the profit per unit is $p - ATC = 1.75$, and $1.75\times 8 = 14$.

Why not produce ten or eleven units, when total profit is still positive there (12 and 9.5)? Because total profit is the wrong comparison for a marginal decision: the 10th unit costs $C(10) - C(9) = 9.5$ to make, more than the 8 it brings in, so it reduces profit even though total profit remains positive. The lecture makes the point that the firm "could do better by that point going and producing other goods" (opportunity cost again).

<!-- visual:f9-2 -->

The upper panel of the figure shows total revenue (a straight line of slope 8, because $p = 8$) and total cost (a rising, curving line). Profit is the vertical gap. Look for the quantity where the gap is largest: it is where the *slope* of cost has risen to match the slope of revenue, namely at $q = 8$. The lower panel plots the gap itself.

### The profit rectangle

Profit can also be read from the cost diagram. Since $\pi = pq - C(q)$, dividing by $q$ gives $\pi = q\,(p - ATC)$. So profit equals the width $q$ times the height $p - ATC$ of a rectangle. A firm that chooses $q$ on the marginal cost curve where $p = MC$ gets the largest such rectangle. Moving right to $q = 9$ makes the rectangle wider but its height smaller by more: $ATC(9) = 18/9 + 4.5 = 6.5$, the height is $8 - 6.5 = 1.5$, and the area is $9\times 1.5 = 13.5 < 14$.

<!-- visual:f9-3 -->

The figure shows the three average and marginal curves, the horizontal line at $p = 8$, and the shaded rectangle. Notice that the rectangle's bottom edge is $ATC$ at the chosen quantity, not $MC$. A common slip is to use $MC$ for the height, which overstates profit.

### Warning: when $p = MC$ is not enough

> **Worked example 9.4: two solutions of $p = MC$, only one maximum**
>
> Take $C(q) = q^3 - 6q^2 + 15q + 10$, so $MC = 3q^2 - 12q + 15$. Its slope is $6q - 12$, negative for $q < 2$. At $p = 6$, $p = MC$ becomes $3q^2 - 12q + 9 = 0$, i.e. $3(q-1)(q-3) = 0$, so $q = 1$ or $q = 3$.
>
> At $q = 1$ the slope is $MC' = -6 < 0$, so the second-order condition fails. At $q = 3$ it is $MC' = +6 > 0$ and the condition holds. Now compute profits $\pi(q) = 6q - C(q)$:
>
> - $q = 0$: $\pi = -10$ (the fixed cost).
> - $q = 1$: $\pi = 6 - (1 - 6 + 15 + 10) = 6 - 20 = -14$.
> - $q = 3$: $\pi = 18 - (27 - 54 + 45 + 10) = 18 - 28 = -10$.
>
> So $q = 1$ is a local profit *minimum* (worse than producing nothing and worse than $q = 3$), and $q = 3$ is the local maximum.

Two lessons. First, always check the slope of $MC$. Second, finding a local maximum is not the end: the next sections show that profit at $q = 3$ here is exactly equal to profit from shutting down, so whether the firm produces at all needs its own test.

### The linear-cost corner

A student in the lecture asked what happens if marginal cost is constant. Then $MC$ is a horizontal line. If $p > MC$ every extra unit adds profit, so the firm wants to produce without limit; if $p < MC$ it wants to produce nothing; if $p = MC$ any output is equally good. The competitive model gives no determinate answer, and in the lecturer's words one gets "either 0 or infinity". Real firms are stopped by rising marginal costs (a fixed plant, as in Chapter 8's diminishing returns), which is why we assume $MC$ rises.

## 9.5 Taxes on a competitive firm: per unit versus lump sum

A tax shifts a firm's cost function, and the profit-maximizing rule responds to the *kind* of tax. The lecture treats a per-unit tax; Problem Set 5 contrasts it with a lump-sum one.

### A per-unit tax lowers output

A tax of $t$ dollars on each unit produced changes the cost function to $C_t(q) = C(q) + tq$, so that $MC_t = MC + t$ and $ATC_t = ATC + t$. The rule is unchanged: set $p = MC_t(q)$. Because the firm is a price taker it cannot pass the tax on in a higher price. It simply moves to the left along its marginal cost curve and earns less.

> **Worked example 9.5: a \$1 tax on the running example**
>
> With $p = 8$ and $t = 1$: $MC_t = q + 1 = 8$ gives $q = 7$. Profit is $(p - t)q - C(q)$ evaluated at $q = 7$: $(8 - 1)\cdot 7 - 18 - 24.5 = 49 - 42.5 = 6.5$. Output fell from 8 to 7 and profit from 14 to 6.5.
>
> In general the firm's output falls by $t$ here because $MC' = 1$; with steeper $MC$ the fall in output is smaller.

The lecturer emphasises the lesson: "in a competitive market... it comes out of their profits", because demand facing the firm is perfectly elastic. Notice this is a statement about a single price-taking firm holding the market price fixed; Section 9.9 shows what happens to the price once the whole industry is taxed.

### A lump-sum tax does not change output

A **lump-sum tax** $T$ is a fixed amount independent of output. It lowers profit by exactly $T$ but does not change $MC$, so the optimal output is the same as before. It acts like an increase in the fixed cost, and fixed costs, as the next section shows, do not affect short-run output. (This assumes the tax is owed whether or not the firm produces. A firm facing a lump sum larger than its short-run losses from staying open would still want to leave in the long run.)

> **Worked example 9.6: the judge's two "equivalent" penalties**
>
> A court wants to take away all of a firm's profit. The judge considers two plans she believes equivalent: (i) a lump sum equal to the firm's current profit; (ii) a tax per unit equal to current profit per unit, $p - ATC$ at the current output. Problem Set 5 asks which the firm prefers.
>
> In our running example at $p = 8$: current output 8, profit 14, profit per unit $p - ATC(8) = 1.75$. Plan (i): lump sum \$14. Profit becomes $14 - 14 = 0$ and output stays at 8. Plan (ii): $t = 1.75$. The firm re-optimizes: $q + 1.75 = 8$ gives $q = 6.25$, and profit is
>
> $\pi = (8 - 1.75)(6.25) - 18 - \tfrac12(6.25)^2 = 39.0625 - 18 - 19.53125 = 1.53125 .$
>
> Under plan (ii) the firm *still* earns $\tfrac{49}{32} \approx 1.53$. The plans are not equivalent, and the firm prefers (ii).
>
> Why? At the old output $q = 8$ the per-unit tax would cost exactly \$14 in total, wiping out profit. But the firm is not forced to stay at $q = 8$. At $q = 8$ the tax-inclusive marginal cost is $8 + 1.75 = 9.75$, above the price 8, so cutting output raises profit. Since the optimum can do at least as well as the old point, and strictly better because $p \neq MC_t$ there, profit after the tax is strictly above $0$.

This is a general lesson: a tax that depends on the firm's *choice* (output) gives it a way to dodge part of the burden; a tax that does not depend on any choice does not. The proof above uses only that the firm can re-optimize.

## 9.6 The shutdown rule

### The real problem

Setting $p = MC$ always gives the best *positive* output. But the best positive output may still lose money, and the firm has a second option: produce nothing. A complete rule must compare the two. The lecture says that short-run profit maximization has two conditions: set $p = MC$, then check whether the firm wants to shut down.

### Sunk costs decide the comparison

In the short run the fixed cost $F$ has already been paid (a plant built, a lease signed). It is a **sunk cost**: it is paid whether the firm produces or not. Split total cost as $C(q) = F + VC(q)$, with $VC$ the variable cost. Then

- Shutting down (producing $q = 0$) earns $\pi = -F$.
- Producing $q > 0$ earns $\pi = pq - VC(q) - F$.

Producing beats shutting down exactly when

$$
pq - VC(q) - F \ \ge\ -F
\quad\Longleftrightarrow\quad
pq \ge VC(q)
\quad\Longleftrightarrow\quad
p \ \ge\ \frac{VC(q)}{q} = AVC(q).
$$

In words: stay open if revenue covers the variable cost, because every dollar left over helps pay a fixed cost that is due anyway. Equivalently: **produce if the price is at least the average variable cost at the chosen output; otherwise shut down.** The fixed cost drops out of the decision entirely.

### Analogy, and where it fails

Think of a restaurant that has already signed a year's lease. If a quiet evening's sales do not even cover that evening's food and staff, it is better to close, and the rent is owed either way. If sales cover the food and staff and a little more, opening reduces the loss. The analogy fails in one respect: the lease eventually ends. In the long run the rent is avoidable and the firm will want to cover it too, which is the topic of Section 9.8.

> **Worked example 9.7: a loss that is worth taking**
>
> Our firm has $C = 18 + \tfrac12 q^2$. The price drops to $p = 3$. The rule $p = MC$ gives $q = 3$. Revenue is $3\times 3 = 9$, total cost is $18 + 4.5 = 22.5$, so $\pi = -13.5$.
>
> Is it better to close? Closing gives $\pi = -18$. Staying open loses less: $-13.5 > -18$. Variable cost is $4.5$, covered by revenue $9$; the remaining $4.5$ pays part of the fixed cost. In terms of the rule: $AVC(3) = 3/2 = 1.5 < p = 3$.
>
> Here $AVC = q/2$ and $p = q$ at the optimum, so $AVC = p/2 < p$ for every positive price: this firm *never* shuts down in the short run (the lecture reaches the same conclusion for its own version of this cost function).

### A cost function where the rule bites

To see the rule bind, we need an $AVC$ that rises from a positive minimum. Take again $C(q) = q^3 - 6q^2 + 15q + 10$, with $F = 10$, $VC = q^3 - 6q^2 + 15q$, $MC = 3q^2 - 12q + 15$ and $AVC = q^2 - 6q + 15$.

First, where is the minimum of $AVC$? Differentiate $AVC = VC/q$:

$$
\frac{d}{dq}\,\frac{VC(q)}{q} = \frac{q\,VC'(q) - VC(q)}{q^2} = \frac{MC - AVC}{q}.
$$

So $AVC$ falls while $MC < AVC$, rises while $MC > AVC$, and is at its minimum exactly where $MC = AVC$. (The same algebra for $ATC$ is the key to Section 9.8.) For our function, $AVC' = 2q - 6 = 0$ at $q = 3$, where $AVC = 9 - 18 + 15 = 6$, and indeed $MC(3) = 27 - 36 + 15 = 6$. The **shutdown point** is the point $(q, p) = (3, 6)$.

The firm's choice at four prices, taking the larger root of $p = MC$ (where $MC$ is rising):

| Price p | $q$ from $p = MC$ | Profit if it produces | Profit if it shuts down | Decision |
|---|---|---|---|---|
| 5 | $2 + \sqrt6/3 \approx 2.816$ | $\approx -12.91$ | $-10$ | shut down: producing loses more than the fixed cost |
| 6 | 3 | $-10$ | $-10$ | indifferent |
| 7 | $2 + 2\sqrt3/3 \approx 3.155$ | $\approx -6.92$ | $-10$ | produce at a loss |
| 15 | 4 | $22$ | $-10$ | produce at a profit |

The cut-off is $p = AVC_{\min} = 6$, not zero profit. Between the shutdown price and the break-even price (the minimum of $ATC$, about 9.10 at $q \approx 3.43$) the firm produces and loses money, but loses less than it would by closing.

<!-- visual:f9-4 -->

The figure shows $MC$, $AVC$ and $ATC$. Look for the three marked prices: below the $AVC$ minimum the firm closes; between the $AVC$ and $ATC$ minima it operates at a loss; above the $ATC$ minimum it earns a profit.

Try the next experiment before you read on. It lets you move the price, the fixed cost and a per-unit tax and watch the output, the profit and the shutdown decision.

<!-- visual:i9-1 -->

Notice, when you raise the fixed cost, that the chosen output does not move at all while profit falls one for one (and that the shutdown threshold in price does not move either). Fixed costs are sunk in the short run and have no effect on the short-run output decision. A per-unit tax, by contrast, shifts $MC$ and does change output.

### A common misreading, and a test

Problem Set 5 asks: costs at the current output turn out to be double what you thought; you keep producing the same quantity. Can that be profit maximizing? Yes, if the extra costs are all fixed: marginal cost, and hence the best output, is unchanged. (In the long run, if profit is negative at that output, the firm exits.) A rise in costs alone is therefore not a reason to produce less; what matters is whether *marginal* cost changed.

## 9.7 Short-run supply: the firm and the industry

### The firm's supply curve

The profit-maximizing output at each price traces the firm's **short-run supply curve**: the part of the marginal cost curve at or above the minimum of $AVC$. For prices below the minimum of $AVC$ the supply is zero. This is where supply curves come from. Chapter 6 derived demand curves by solving a tangency problem at each price; here the same kind of maximization, repeated at each price, produces a supply curve.

For our running firm, $AVC = q/2$ is always below $MC = q$ for $q > 0$, so the supply curve is the whole of $p = q$, i.e. $q_s(p) = p$.

For the cubic firm of Section 9.6, solving $3q^2 - 12q + 15 = p$ for the larger root:

$$
q_s(p) = \begin{cases} 2 + \sqrt{(p-3)/3}, & p \ge 6,\\[2pt] 0, & p < 6. \end{cases}
$$

(Check: at $p = 15$ it gives $2 + \sqrt4 = 4$, as in the table.) Notice the jump at $p = 6$ from 0 to 3 units: a firm with a positive minimum of $AVC$ does not begin supplying a tiny amount. It either produces nothing or produces at least 3 units.

### Adding up firms

The market supply curve for a good is the sum of the quantities supplied by all firms at each price. Quantities are added at a fixed price; prices are not added. If there are $N$ identical firms, each with $q_s(p)$, then the **industry short-run supply** is $Q_s(p) = N q_s(p)$. For the running example, $Q_s = Np$. The inverse slope is $dp/dQ = 1/N$: the more firms, the flatter the curve.

<!-- visual:f9-5 -->

The figure draws the firm's supply line and then $N = 1, 2, 3$ and a larger $N$. Each additional identical firm rotates the line outwards and makes it flatter: at any price more output is called forth, so supply becomes more elastic. This is the mirror image of the residual demand story in Section 9.2: with many firms, each is nearly a price taker *and* the market supply is highly responsive.

### Short-run equilibrium step by step

The lecture's recipe for the short-run market:

1. Each firm already has its plant (so its cost function) and chooses output where $p = MC$, subject to the shutdown check. That gives $q_s(p)$.
2. Add up: $Q_s(p) = N q_s(p)$.
3. Intersect with market demand $Q_d(p)$ to find the price.
4. Each firm then produces $q_s$ at that price.

No firm computed the market price or coordinated with others. Each only looked at the price; supply and demand do the coordinating. To carry out the recipe you need three things: a demand function, a cost function, and *the number of firms*. In the short run the number of firms is a given; it cannot be derived until we allow entry.

> **Worked example 9.8: the same market with different numbers of firms**
>
> Market demand is $Q_d = 108 - 6p$. Firms have $C = 18 + \tfrac12 q^2$, so each supplies $q = p$ and $Q_s = Np$. Equating, $Np = 108 - 6p$, so $p = 108/(N + 6)$. Each firm produces $q = p$ and earns $\pi = pq - 18 - \tfrac12 q^2 = \tfrac12 p^2 - 18$.
>
> | N | price $p$ | market output $Q = Np$ | output per firm $q$ | profit per firm |
> |---|---|---|---|---|
> | 6 | 9 | 54 | 9 | 22.5 |
> | 9 | 7.2 | 64.8 | 7.2 | 7.92 |
> | 12 | 6 | 72 | 6 | 0 |
> | 18 | 4.5 | 81 | 4.5 | -7.875 |
>
> Check $N = 6$: $6\times 9 = 54$ and $108 - 54 = 54$. The market clears. Profit: $\tfrac12\cdot 81 - 18 = 22.5$.
>
> As the number of firms rises, the price falls, each firm produces less, total output rises, and profit per firm falls from positive through zero to negative. With $N = 18$ the price 4.5 still exceeds $AVC = 2.25$, so firms keep producing at a loss of 7.875 each (less than the fixed cost 18). The next section asks what happens when firms are free to come and go.

## 9.8 Entry, exit and the long-run equilibrium

### The real problem: where does the number of firms come from?

In the short run the number of firms is a given. Worked example 9.8 shows that the number matters: with six firms they earn handsome profits; with eighteen they lose money. In the long run something must determine $N$. The mechanism is entry and exit.

### Long-run rules

In the long run everything, including the number of firms, is variable. Three simplifications follow.

- **No sunk costs.** A firm that expects to lose money can leave and pay nothing, so every cost is avoidable. A cost that does not vary with output, such as the 18 in our running example (think of the capital the firm must rent to operate at all), is still part of the long-run cost function $C(q)$, but it is paid only by firms that stay. The short-run shutdown comparison ($p$ against $AVC$) disappears: a firm stays only if $p \ge ATC$, that is, only if it covers all of its costs.
- **Only $p = MC$ is left** as the output rule for a firm that stays in.
- **The number of firms adjusts**: if firms earn positive economic profit, new firms enter; if they earn negative economic profit, some leave. This continues until economic profit is zero.

The reason is the logic of Section 9.3: a potential entrant compares the industry with its next best option, so entry is attracted by economic profit, and a firm earning negative economic profit would do better elsewhere. (If a new firm had a better technology it might earn a profit where others cannot, but with identical technology it cannot.)

### Entry and exit: a story in two panels

The lecture tells the story with two industries.

**Entry.** Early in the life of a new product, say personal computers around 1990, few firms are in business, the market price is high and a typical firm's $MC$ curve crosses the price line well above its average cost: large profit rectangle. Observing this, other firms build plants and enter. Each entrant shifts the market supply curve to the right and makes it flatter, so the market price falls. As the price falls, each existing firm moves down its $MC$ curve and produces *less*. Market output rises (more firms, each smaller), the price falls, and the profit rectangle shrinks. Entry stops when the price reaches the minimum point of the average cost curve, where there is no profit left to attract anyone.

**Exit.** A shrinking product (the lecturer's example is mainframe computers when personal computers took over) has too many firms. The price is below average total cost for a typical firm, but above its average variable cost, so in the short run firms keep producing at a loss. Once the plant can be shut or sold, firms leave. Each exit steepens the market supply curve and raises the price, and the remaining firms move up their $MC$ curves and produce *more*. Exit stops when the price has risen to the minimum of average cost.

In both stories entry and exit move price to the same place.

### Why the long-run price equals minimum average cost

Profit is $\pi = pq - C(q)$, so profit per unit is $\pi/q = p - ATC$. Free entry drives economic profit to zero, so

$$
p = ATC(q). \tag{1}
$$

A firm that remains in business also maximizes profit, so

$$
p = MC(q). \tag{2}
$$

Together, $MC(q) = ATC(q)$. Where is that? Differentiate $ATC = C/q$:

$$
\frac{d}{dq}\,\frac{C(q)}{q} = \frac{q\,C'(q) - C(q)}{q^2} = \frac{MC - ATC}{q}.
$$

(This is the derivation the recitation notes give: the slope of the average equals marginal minus average, divided by output.) Hence $ATC$ is falling when $MC < ATC$, rising when $MC > ATC$, and has a stationary point exactly where $MC = ATC$. So if $ATC$ is U-shaped, this is its **minimum**. Conclusion:

> **Key idea: long-run competitive equilibrium**
>
> Every firm produces at the minimum of its long-run average cost curve, the price equals that minimum average cost, and each firm earns zero economic profit:
>
> $p = MC(q^\ast) = ATC(q^\ast) = \min_q ATC(q).$

The output $q^\ast$ and the price depend only on the cost function. Demand enters only to tell us the *number* of firms: $N = Q_d(p)/q^\ast$. In the lecture's words, in the long run "all you need is a cost function, and you're done"; for the firm the market does not matter.

> **Worked example 9.9: the long-run equilibrium of the running example**
>
> $ATC = 18/q + q/2$. Setting $MC = ATC$: $q = 18/q + q/2$, so $q/2 = 18/q$, $q^2 = 36$, $q^\ast = 6$. Price $= MC = 6$. Check $ATC(6) = 3 + 3 = 6$.
>
> With demand $Q_d = 108 - 6p$: $Q = 108 - 36 = 72$ and $N = 72/6 = 12$. This is the $N = 12$ row of Worked example 9.8: profit exactly zero.
>
> Dynamics. If $N = 6$ (profit 22.5 per firm) firms enter. If $N = 18$ (loss 7.875) firms leave. Both flows stop at 12.

### The firm has a supply point, not a supply curve

A short-run firm responds to every price with the quantity on its $MC$ curve. In the long run, entry and exit hold the price at $p = 6$ and each firm produces exactly $q^\ast = 6$. For one firm the long-run supply "curve" is a single point, and it does not depend on demand at all. That is the sense in which this model is easy to work with: "give me a cost function, I'll tell you the price and each firm's output".

### Efficiency by survival

The long-run outcome is cost minimization as a by-product. Suppose one firm produces at a size where its average cost is above the minimum. It might earn a profit for a while. But a rival that produces at the minimum can enter at a lower price and still break even, supply grows and the price falls, and the less efficient firm now loses money at the new price and leaves. No one told firms to minimize cost; the market selects those that do.

Section 9.9 draws the whole sequence for an increase in demand, using these results.

### The entry-and-exit experiment

The next experiment lets you set the demand and the number of firms and then watch the market adjust.

<!-- visual:i9-2 -->

Try demand intercepts that make the long-run number of firms a whole number (such as 108 or 144) and a few that do not, and try starting with too few and too many firms. Notice that whatever the demand, the long-run price stays at 6.

### Short-run cost curves and long-run cost curves

The long-run average cost curve $LRAC$ shows the cheapest way to produce each output when capital can be chosen. A firm with capital fixed at some level $K_0$ has a short-run average cost curve $SRAC$ that can never be below $LRAC$ (the long run could always choose $K_0$ if it were best), and touches it at the output $q_0$ for which $K_0$ is the best capital. At that point the two curves are tangent: the smooth function $SRAC - LRAC$ is never negative and equals zero at $q_0$, so $q_0$ is a minimum of it and its slope there is zero. That matters for marginal costs. The recitation notes give the derivation. Equal slopes at $q_0$ mean

$$
\frac{d}{dq}\frac{SRTC(q)}{q} = \frac{d}{dq}\frac{LRTC(q)}{q}
\;\Longrightarrow\;
\frac{SRMC - SRAC}{q} = \frac{LRMC - LRAC}{q},
$$

and since $SRAC = LRAC$ at that output, subtracting gives $SRMC = LRMC$. So the long-run competitive equilibrium has *all* of $p = SRMC = SRAC = LRMC = LRAC$ at once.

> **Worked example 9.10: one firm's short-run and long-run costs**
>
> A firm has the production function $q = (K - 8)^{1/4}L^{1/4}$ and pays $r = w = 1$ for capital and labor. (This is the production function of a midterm question; the long-run cost function $C = 8 + 2q^2$ is derived by cost minimization as in Chapter 8: the tangency condition $(K - 8)/L = w/r = 1$ gives $L = q^2$ and $K = 8 + q^2$, so $C = K + L = 8 + 2q^2$.)
>
> Long run: $LRAC = 8/q + 2q$, $LRMC = 4q$. Setting $LRMC = LRAC$: $4q = 8/q + 2q$, $q^2 = 4$, so $q = 2$, $LRAC = 8$.
>
> Short run with capital fixed at $K_0 = 12$ (the long-run optimum for $q = 2$, since $8 + 2^2 = 12$): the production function becomes $q = 4^{1/4}L^{1/4} = \sqrt2\,L^{1/4}$, so $L = q^4/4$. Short-run total cost is $SRTC = 12 + q^4/4$, hence $SRAC = 12/q + q^3/4$ and $SRMC = q^3$.
>
> At $q = 2$: $SRAC = 6 + 2 = 8 = LRAC$, and $SRMC = 8 = LRMC = 4\cdot 2$. The curves touch and have the same marginal cost, as the proof says.
>
> Away from $q = 2$ the short-run curve lies above. At $q = 3$: $SRAC = 4 + 6.75 = 10.75$ against $LRAC = 8/3 + 6 \approx 8.67$; and $SRMC = 27$ against $LRMC = 12$. Both short-run costs exceed the long-run ones, which signals that the firm has too little capital for this output. The long-run best capital for $q = 3$ is $K = 8 + 9 = 17 > 12$. This is the answer to Problem Set 5's question: if $SRMC > LRMC$ and $SRAC > LRAC$, increase capital. Notice which comparison carries the information: $SRAC \ge LRAC$ whenever capital is not at its best level, whichever way it is wrong, so it only says that something is off. The marginal comparison gives the direction. In this example more capital lowers the marginal labor needed per unit of output, so too little capital shows up as $SRMC > LRMC$ and too much as $SRMC < LRMC$ (Exercise 16).


## 9.9 Shifts in demand and cost: short-run and long-run effects

The main use of the model is prediction: to see how a competitive industry reacts to a change, find the effect on the short-run equilibrium (number of firms fixed), then let entry and exit run to zero profit. We keep the running example in long-run equilibrium as the starting point: $N = 12$ firms, $p = 6$, $Q = 72$, $q = 6$, with demand $Q_d = 108 - 6p$.

### An increase in demand

> **Worked example 9.11: demand rises to $Q_d = 144 - 6p$**
>
> Short run, $N = 12$: $12p = 144 - 6p$ gives $p = 8$, $Q = 96$, $q = 8$. Profit per firm: $8\cdot 8 - 18 - 32 = 14$. (This is the profit we found in Worked example 9.3 at price 8, as it should be.)
>
> Long run: price returns to $p = 6$ (the minimum of $ATC$). Then $Q = 144 - 36 = 108$, each firm produces $q = 6$ again, and $N = 108/6 = 18$.
>
> Summary: price jumps $6 \to 8 \to 6$; market output $72 \to 96 \to 108$; output per firm $6 \to 8 \to 6$; number of firms $12 \to 12 \to 18$; profit per firm $0 \to 14 \to 0$.

The effects of the extra demand are absorbed in the short run partly by a higher price and in the long run entirely by more firms. The profits in between are the signal that draws entry. This is the textbook (Rittenberg and Tregarthen) pattern for a constant-cost industry: demand rises, price jumps and profits appear; entry shifts supply right until price is back where it started, with each firm at its original output and industry output higher because there are more firms.

A fall in demand is the mirror image. With $Q_d = 72 - 6p$ and $N = 12$: $12p = 72 - 6p$ gives $p = 4$, $q = 4$, $\pi = 16 - 18 - 8 = -10$. The price is above $AVC = 2$, so the firms stay open and lose 10 each (against 18 if they closed). In the long run, losses force exit until $p = 6$: $Q = 72 - 36 = 36$ and $N = 36/6 = 6$.

<!-- visual:f9-6 -->

The figure shows a two-panel picture of Worked example 9.11, for one firm (left) and for the market (right). Follow the sequence: the initial long-run equilibrium (price 6), the immediate short-run jump in price to 8 with a profit rectangle, and the long-run return to price 6 with more firms. Notice that the firm ends at its original output while the market ends at a larger one.

### An increase in a cost, or a per-unit tax on the industry

A rise in a per-unit cost (higher input price, or a tax of $t$ per unit) shifts every firm's $MC$ and $ATC$ up by $t$, and therefore shifts the industry short-run supply curve up by $t$. Rittenberg and Tregarthen's oil-change example runs the same logic in reverse for a \$3 reduction in costs. Because the supply and demand curves slope, the price moves by less than the cost change in the short run, and by the full amount in the long run.

> **Worked example 9.12: a tax of \$1 per unit on every firm**
>
> Costs become $C_t = 18 + \tfrac12 q^2 + q$, so $MC_t = q + 1$ and firm supply is $q = p - 1$. (Check the shutdown condition: $AVC_t = q/2 + 1 < p$ here.)
>
> Short run, $N = 12$: $12(p - 1) = 108 - 6p$, so $18p = 120$ and $p = 20/3 \approx 6.67$. The price rises by only $2/3$ of the tax. Each firm produces $q = 17/3 \approx 5.67$ and earns $\pi = (p - t)q - C(q) = \tfrac{17}{3}\cdot\tfrac{17}{3} - 18 - \tfrac12\left(\tfrac{17}{3}\right)^2 = \tfrac{289}{18} - 18 = -\tfrac{35}{18} \approx -1.94$.
>
> Long run: $ATC_t = 18/q + q/2 + 1$ has its minimum where $MC_t = ATC_t$, i.e. $q = 6$, so $\min ATC_t = 7$. Then $p = 7$, $Q = 108 - 42 = 66$, $N = 66/6 = 11$.
>
> The price rises by the full \$1: in the long run consumers bear the whole tax. One firm leaves.

This is the general lesson of a constant-cost competitive industry. Because the long-run supply curve is horizontal at the minimum average cost (Section 9.10), any per-unit cost increase is passed on in full in the long run, whoever is formally liable for the tax. In the short run the burden is shared: producers bear $1/3$ here (net price $p - t = 17/3 < 6$) and consumers $2/3$. The question "does the consumer bear all of the tax?" has the answer yes for a constant-cost industry in the long run, no in the short run.

A change in *fixed* cost behaves differently: it has no effect on price or output in the short run, and in the long run it induces entry or exit until price has changed enough to leave firms with zero profit.

### A caveat on the shutdown test in the long run

Problem Set 5 and the video solution for it present a firm whose cost function has been derived from a long-run cost minimization, constant term included (a payment for capital). They write the firm's supply as $q = p/8$ only for $p \ge \min ATC = 8$ and zero below. That fits the long run, when the constant is avoidable. If instead the constant were a sunk fixed cost, as the 18 is in our running example, the short-run rule would be the one of Section 9.6: with variable cost $4q^2$ the average variable cost $4q$ is always below $MC = 8q$, so the firm would produce on its whole $MC$ curve for any $p > 0$. The equilibrium in the problem has $p = 10 > 8$, so the answers agree; but be sure to know which period you are in before you choose the rule.

## 9.10 Long-run industry supply: constant, increasing and decreasing cost

### The horizontal long-run supply curve

The **long-run industry supply curve** shows the price at which the industry will supply each quantity after all long-run adjustment, entry and exit included. Every point on it has zero economic profit. Suppose input prices do not depend on how much the industry produces (a **constant-cost industry**). Then every firm has the same cost curves at every industry size, and the argument of Section 9.8 gives a horizontal line at $p = \min ATC$:

- At any price above the minimum average cost firms earn profit; entry increases supply and pushes the price down.
- At any price below, firms lose money and some leave; supply shrinks and the price rises.

Only at $p = \min ATC$ is there no pressure to enter or leave. Demand determines *how much* the industry produces at that price, which is the same as saying it determines the number of firms. In the lecture's terms, perfect competition means two flat curves: the demand facing a firm (Section 9.2) and the long-run supply of the market.

<!-- visual:f9-7 -->

The figure compares three cases. In the first panel entry has no effect on input prices and long-run supply is horizontal at 6. In the others, described next, expansion changes the cost curves.

### When input prices move with the industry

The assumption of constant input prices fails if the industry is a large buyer of an input.

- **Increasing-cost industry.** Entry raises the demand for inputs (for example, construction firms bidding for workers) and so their prices, which shifts every firm's cost curves up. As the industry grows, its long-run price rises: the long-run supply curve slopes up.
- **Decreasing-cost industry.** Expansion lowers input prices, for example because suppliers achieve economies of scale or because technology improves as the industry grows (the textbook's example is the computer industry). The long-run supply curve slopes down.

In either case every point on the long-run curve still has zero economic profit, and each firm still produces at the minimum of its own average cost curve; only that curve has moved.

> **Worked example 9.13: an increasing-cost industry (Beyond the course: a stylized model)**
>
> Take our firms, but suppose input prices rise with industry output $Q$ so that every cost is multiplied by $a(Q) = 1 + Q/72$: $C = a(Q)\,(18 + \tfrac12 q^2)$. Scaling all costs by a common factor does not move the minimum of $ATC$ (still $q^\ast = 6$), but multiplies its value: $\min ATC = 6\,a(Q)$. So the long-run supply curve is
>
> $p = 6\left(1 + \frac{Q}{72}\right) = 6 + \frac{Q}{12}.$
>
> With demand $Q = 108 - 6p$: $Q = 108 - 6\left(6 + Q/12\right) = 72 - Q/2$, so $Q = 48$, $p = 10$ and $N = 48/6 = 8$. Compare with the constant-cost industry: $p = 6$, $Q = 72$, $N = 12$. The increasing cost makes long-run output smaller and price higher.
>
> Check: $a(48) = 1 + 48/72 = 5/3$, so $\min ATC = 6\cdot\tfrac53 = 10 = p$ and profit is zero.
>
> For a decreasing-cost industry take $a(Q) = 1 - Q/144$. Then $p = 6 - Q/24$ and $Q = 108 - 6p$ give $Q = 96$, $p = 2$, $N = 16$. The long-run supply curve has slope $-1/24$ and is flatter than demand ($-1/6$), so the equilibrium is stable.

### Why real long-run supply curves slope upward

If perfect competition forces a horizontal curve, why did Chapter 2 draw an upward-sloping supply curve for real markets? Lecture 11 gives three reasons, not a complete list.

1. **Barriers to entry.** Even in the long run entry may be blocked or costly: a very large sunk investment by the incumbent that frightens off entrants, licensing (the number of places in medical schools or taxi licences is limited), patents (a patented drug cannot be sold by anyone else for the patent's life), and informal threats. If entry is not free, firms can earn profit that is not competed away, and the zero-profit argument fails.
2. **Firms differ.** We assumed identical firms. If some firms can produce more cheaply but only up to a capacity limit, the industry supply is built from the lowest-cost producers first. The lecture's example is world cotton: the cheapest country supplies all demand up to its capacity at a low price; larger demand must be met by the next cheapest, and so on. The supply curve is a staircase that rises, even though every producer is cost minimizing. The low-cost producers earn a surplus on the units they supply, which the model of identical firms rules out.
3. **Input prices rise** with the scale of the industry, as in Worked example 9.13.

> **Key idea: perfect competition in one paragraph**
>
> Short run: each firm sets $p = MC$ if $p \ge AVC$ and otherwise shuts down; its supply curve is $MC$ above $AVC_{\min}$; industry supply is the horizontal sum of the firms' supplies. Long run: entry and exit drive profit to zero, so $p = MC = ATC = \min ATC$, each firm produces at its efficient scale, and the industry's long-run supply curve is horizontal at that price if input prices do not change with the industry's size.

The model is an extreme. Lecture 11's last word is that "in reality, there's no such thing as a purely perfectly competitive equilibrium", and the next chapter asks whether real firms even try to maximize profit. The model's value is that it is an exact benchmark with which to compare the other market structures.

## 9.11 Exercises

1. **(Concept)** (Adapted from Midterm 2, 2007.) True or false, with reasons. (a) If marginal cost exceeds average variable cost, then average variable cost is rising. (b) A firm in a perfectly competitive market takes the price as given; therefore the market demand curve is perfectly elastic. (c) In the short run, a firm that earns negative profit at its best positive output must shut down.
2. **(Computation)** In a market with $N$ identical firms, market demand has elasticity $\varepsilon_D$ and market supply elasticity $\varepsilon_S$. (a) For $N = 20$, $\varepsilon_D = -0.5$ and $\varepsilon_S = 2$, find the elasticity of demand facing one firm and the ratio $MR/p$ if the firm is treated as facing that demand. (b) For $\varepsilon_D = -1$, $\varepsilon_S = 1$, how many firms are needed for the elasticity facing a firm to be at least 1000 in absolute value?
3. **(Application)** A baker sells goods for \$150,000 a year. She pays \$90,000 for supplies and employees. She works full time in the shop; she could earn \$55,000 elsewhere. She put in \$40,000 of her own savings, which would earn 5 percent in a bond. She owns the building and pays no rent, but could rent it for \$12,000. Compute accounting profit and economic profit and say whether she should stay.
4. **(Computation)** A competitive firm has $C(q) = 20 + \tfrac14 q^2$. (a) Find $MC$, the output and the profit at $p = 9$. (b) A tax of \$1.50 per unit is imposed. Find the new output and profit. (c) Does this firm ever shut down in the short run?
5. **(Computation)** A firm has $C(q) = q^3 - 8q^2 + 24q + 16$, where 16 is a sunk fixed cost. (a) Find $AVC$, its minimum, and the shutdown price. (b) Give the supply function. (c) Find output and profit at $p = 19$. (d) What does the firm do at $p = 7$, and what is its profit?
6. **(Computation)** (Adapted from Problem Set 5.) In the short run 25 identical competitive firms each have the cost $C(q) = \tfrac13 q^3 + 2$, and market demand is $Q_d = 1600/\sqrt p$. (a) Find the industry short-run supply function. (b) Find the equilibrium price, each firm's output and each firm's profit.
7. **(Computation)** (Adapted from Problem Set 5.) Each of 5 identical firms has $C(q) = 9 + q^2$ with the 9 sunk in the short run. Market demand is $Q_d = 45 - 2p$. Find the short-run supply of one firm, of the industry, the equilibrium price, each firm's output and profit.
8. **(Computation)** (Adapted from Problem Set 5 and Midterm 2, 2007.) (a) For the firms of Exercise 7, with free entry in the long run: what are $p$, $q$, $Q$ and $N$? (b) Firms have $C(q) = 8 + 2q^2$ and demand is $P = 50 - Q$ (so $Q_d = 50 - P$). Find the long-run price, output per firm and number of firms.
9. **(Proof)** Prove that for any differentiable cost function with $q > 0$ the slope of average total cost is $(MC - ATC)/q$. Deduce: (a) $ATC$ is stationary exactly where $MC = ATC$; (b) if $ATC$ is falling to the left of that point and rising to the right, it is a minimum and $MC$ cuts $ATC$ from below there. Apply it to $C(q) = 8 + 2q^2$.
10. **(Proof)** For a firm whose price is $p(q)$ with elasticity $\varepsilon = \dfrac{dq}{dp}\dfrac{p}{q}$, prove $MR = p(1 + 1/\varepsilon)$. For the firm of Section 9.2 (market demand $Q = 108 - 6p$, 12 firms each supplying $q = p$) show that the elasticity formula gives $\varepsilon_i = -17$ at $p = 6$, and find $MR/p$.
11. **(Application)** The industry of Section 9.8 ($N = 12$, $C = 18 + \tfrac12 q^2$) is in long-run equilibrium with demand $108 - 6p$. Demand rises to $Q_d = 132 - 6p$. Find the short-run price, output per firm and profit per firm; then the long-run price, output per firm and number of firms.
12. **(Application)** The same industry is hit by a tax of \$2 per unit. (a) Short run with 12 firms: price, quantity per firm and profit per firm. (b) Long run: price, total quantity, number of firms and government revenue. (c) What share of the tax do consumers pay in each case?
13. **(Application)** (Adapted from Problem Set 5.) A firm has $C(q) = 25 + \tfrac12 q^2$ and the price is \$10. A court wants to take away all its profit by either (i) a lump-sum payment equal to current profit, or (ii) a per-unit tax equal to current profit per unit. Compute the profit under each plan and say which the firm prefers and why.
14. **(Application)** The industry has $C = a(Q)(18 + \tfrac12 q^2)$ with $a(Q) = 1 + Q/72$ and demand $Q_d = 144 - 6p$ (as in Worked example 9.13). Find the long-run price, quantity, firm output and number of firms, and compare with the constant-cost case $a = 1$.
15. **(Application)** Three kinds of producers supply a good at constant unit costs of \$4 (capacity 20 units), \$5 (capacity 30) and \$7 (capacity 40), with market demand $Q_d = 90 - 5p$. Find the equilibrium price and quantity and the surplus earned by each type.
16. **(Concept)** (Adapted from Problem Set 5.) The firm of Worked example 9.10 ($q = (K-8)^{1/4}L^{1/4}$, $r = w = 1$) has capital fixed at $K_0 = 20$ and produces $q = 2$. Compute $SRAC$, $LRAC$, $SRMC$, $LRMC$ at $q = 2$ and say whether it should increase or reduce its capital.
17. **(Concept)** Firms have $C = 18 + \tfrac12 q^2$ and demand is $Q_d = 100 - 6p$. In the long run the continuous solution is $N = 64/6$, not a whole number. Compute the short-run equilibrium with $N = 10$ and $N = 11$ firms. How many firms are in the industry, and are profits exactly zero?

### Solutions

> **Solution 9.1**
>
> (a) True. $AVC = VC/q$ has slope $\dfrac{q\,MC - VC}{q^2} = \dfrac{MC - AVC}{q}$, which is positive when $MC > AVC$.
>
> (b) False. The firm's demand is the *residual* demand $D - S_0$, which is far more elastic than market demand when there are many rivals. In Section 9.2 the market elasticity is $-0.5$ and the firm's is $-17$.
>
> (c) False. In the short run the firm should shut down only if revenue does not cover variable cost, i.e. $p < AVC$. In Worked example 9.7 the firm loses 13.5 by operating but would lose the whole 18 fixed cost by closing.

> **Solution 9.2**
>
> (a) $\varepsilon_i = N\varepsilon_D - (N-1)\varepsilon_S = 20(-0.5) - 19(2) = -10 - 38 = -48$. Then $MR/p = 1 + 1/\varepsilon_i = 1 - 1/48 = 47/48 \approx 0.979$.
>
> (b) $\varepsilon_i = -N - (N-1) = -(2N - 1)$. We need $2N - 1 \ge 1000$, so $N \ge 500.5$, hence $N = 501$.

> **Solution 9.3**
>
> Accounting profit: $150{,}000 - 90{,}000 = 60{,}000$.
>
> Opportunity costs not paid in cash: her time \$55,000; interest on savings $0.05\times 40{,}000 = 2{,}000$; foregone rent \$12,000. Total $69{,}000$.
>
> Economic profit: $60{,}000 - 69{,}000 = -9{,}000$.
>
> She earns \$60,000 in cash but would be \$9,000 better off with the job, the bond and the rent. If there is no way to improve the business, she should close it in the long run.

> **Solution 9.4**
>
> (a) $MC = q/2$. Setting $p = MC$: $q/2 = 9$, $q = 18$. Profit $= 9\cdot 18 - 20 - \tfrac14\cdot 324 = 162 - 20 - 81 = 61$.
>
> (b) $MC_t = q/2 + 1.5 = 9$, so $q = 15$. Profit $= (9 - 1.5)\cdot 15 - 20 - \tfrac14\cdot 225 = 112.5 - 20 - 56.25 = 36.25$. Output falls by 3 and profit by 24.75.
>
> (c) $AVC = q/4$ and $MC = q/2$, so $AVC < MC = p$ for every $q > 0$: price always exceeds $AVC$ and the firm never shuts down.

> **Solution 9.5**
>
> (a) $VC = q^3 - 8q^2 + 24q$, so $AVC = q^2 - 8q + 24$ with $AVC' = 2q - 8 = 0$ at $q = 4$, where $AVC = 16 - 32 + 24 = 8$. Check: $MC = 3q^2 - 16q + 24$ equals $48 - 64 + 24 = 8$ at $q = 4$. Shutdown price: \$8.
>
> (b) Solve $3q^2 - 16q + 24 - p = 0$ for the root with $MC' = 6q - 16 > 0$: $q = \dfrac{16 + \sqrt{256 - 12(24 - p)}}{6} = \dfrac{16 + \sqrt{12p - 32}}{6}$ for $p \ge 8$, and $q = 0$ for $p < 8$.
>
> (c) At $p = 19$: $\sqrt{228 - 32} = \sqrt{196} = 14$, so $q = 30/6 = 5$. Revenue 95, $VC = 125 - 200 + 120 = 45$, profit $= 95 - 45 - 16 = 34$.
>
> (d) $p = 7 < 8$, so the firm shuts down and loses the fixed cost, profit $-16$. (Producing at the best positive output $q \approx 3.87$ would lose about 19.94.)

> **Solution 9.6**
>
> (a) $MC = q^2$, $AVC = q^2/3 < MC$, so the firm supplies on its whole $MC$ curve: $p = q^2$, $q = \sqrt p$. Industry supply: $Q_s = 25\sqrt p$.
>
> (b) $25\sqrt p = 1600/\sqrt p$, so $25p = 1600$, $p = 64$. Each firm: $q = 8$; total $Q = 200$ (check $1600/8 = 200$). Profit: $64\cdot 8 - \left(\tfrac{512}{3} + 2\right) = 512 - 172.67 = \tfrac{1018}{3} \approx 339.33$.

> **Solution 9.7**
>
> $MC = 2q$, $AVC = q < 2q$, so supply is $q = p/2$ for all $p > 0$. Industry supply: $Q_s = 5p/2 = 2.5p$. Equilibrium: $2.5p = 45 - 2p$, $4.5p = 45$, $p = 10$. $Q = 25$, each firm $q = 5$ (check $5\cdot 5 = 25$ and $45 - 20 = 25$). Profit per firm: $10\cdot 5 - 9 - 25 = 16$.

> **Solution 9.8**
>
> (a) $ATC = 9/q + q$; $MC = 2q$. Setting $2q = 9/q + q$: $q = 9/q$, $q = 3$, $p = MC = 6$, and $ATC(3) = 3 + 3 = 6$. Demand: $Q = 45 - 12 = 33$. So $N = 33/3 = 11$ firms.
>
> (b) $MC = 4q$, $ATC = 8/q + 2q$. Setting equal: $2q = 8/q$, $q = 2$, $p = 8$. $Q = 50 - 8 = 42$; $N = 42/2 = 21$.

> **Solution 9.9**
>
> $ATC = C/q$, so $\dfrac{d}{dq}ATC = \dfrac{C'(q)\,q - C(q)}{q^2} = \dfrac{1}{q}\left(C'(q) - \dfrac{C(q)}{q}\right) = \dfrac{MC - ATC}{q}$.
>
> (a) With $q > 0$ the slope is zero iff $MC = ATC$.
>
> (b) If $ATC$ is falling to the left of the point, the slope is negative there, so $MC < ATC$ just left; if rising to the right, $MC > ATC$ just right. $MC$ therefore passes from below $ATC$ to above it: it cuts $ATC$ from below, and the point is a minimum.
>
> For $C = 8 + 2q^2$: $ATC = 8/q + 2q$, $MC = 4q$. $MC - ATC = 2q - 8/q$, which is negative for $q < 2$ and positive for $q > 2$. So the minimum is at $q = 2$, where $ATC = 4 + 4 = 8$ and $MC = 8$.

> **Solution 9.10**
>
> $R = p(q)\,q$, so $MR = p + q\,\dfrac{dp}{dq}$. Factor $p$: $MR = p\left(1 + \dfrac{q}{p}\dfrac{dp}{dq}\right)$. Since $\varepsilon = \dfrac{dq}{dp}\dfrac{p}{q}$, its reciprocal is $\dfrac{dp}{dq}\dfrac{q}{p}$, hence $MR = p(1 + 1/\varepsilon)$.
>
> At $p = 6$ the market has $Q = 72$, $\varepsilon_D = -6\cdot 6/72 = -0.5$, $Q_s = 12p$ so $\varepsilon_S = 12\cdot 6/72 = 1$. Then $\varepsilon_i = 12(-0.5) - 11(1) = -17$. Directly from $D_r = 108 - 17p$: $-17\cdot 6/6 = -17$. $MR/p = 1 - 1/17 = 16/17 \approx 0.941$.

> **Solution 9.11**
>
> Short run, $N = 12$: $12p = 132 - 6p$, $p = 132/18 = 22/3 \approx 7.33$. Each firm $q = 22/3$, and profit $= p q - 18 - \tfrac12 q^2 = \tfrac12\left(\tfrac{22}{3}\right)^2 - 18 = \tfrac{242}{9} - 18 = \tfrac{80}{9} \approx 8.89$. Total $Q = 88$ (check: $132 - 44 = 88$).
>
> Long run: $p = 6$, $q = 6$, $Q = 132 - 36 = 96$, $N = 96/6 = 16$.

> **Solution 9.12**
>
> (a) $MC_t = q + 2$, so $q = p - 2$, $Q = 12(p - 2) = 108 - 6p$, so $18p = 132$, $p = 22/3 \approx 7.33$, $q = 16/3 \approx 5.33$. Profit $= (p - t)q - C(q) = \left(\tfrac{16}{3}\right)^2 - 18 - \tfrac12\left(\tfrac{16}{3}\right)^2 = \tfrac{128}{9} - 18 = -\tfrac{34}{9} \approx -3.78$. The price exceeds $AVC_t = q/2 + 2 \approx 4.67$, so firms stay open.
>
> (b) $\min ATC_t = 6 + 2 = 8$ at $q = 6$. So $p = 8$, $Q = 108 - 48 = 60$, $N = 10$, revenue $2\times 60 = 120$.
>
> (c) Short run: $p$ rises by $22/3 - 6 = 4/3$, which is two thirds of the tax of 2: consumers pay two thirds. Long run: $p$ rises by 2: consumers pay all of it.

> **Solution 9.13**
>
> $MC = q$, so at $p = 10$, $q = 10$, profit $= 100 - 25 - 50 = 25$. $ATC(10) = 2.5 + 5 = 7.5$ so profit per unit is 2.5.
>
> Plan (i): lump sum 25. Profit $0$.
>
> Plan (ii): $t = 2.5$. Then $q + 2.5 = 10$, $q = 7.5$. Profit $= (10 - 2.5)(7.5) - 25 - \tfrac12(7.5)^2 = 56.25 - 25 - 28.125 = 3.125$.
>
> The firm prefers (ii). At the old output 10 the marginal cost including tax is 12.5, above the price, so reducing output raises profit; the firm therefore ends up above zero.

> **Solution 9.14**
>
> $\min ATC = 6\,a(Q)$ at $q = 6$, so $p = 6 + Q/12$. Demand: $Q = 144 - 6p = 144 - 36 - Q/2$, so $1.5Q = 108$, $Q = 72$, $p = 12$. Each firm $q = 6$, $N = 12$. Check: $a(72) = 2$ so $\min ATC = 12$.
>
> Constant cost ($a = 1$): $p = 6$, $Q = 144 - 36 = 108$, $N = 18$. Rising input prices reduce the long-run output and number of firms and double the price.

> **Solution 9.15**
>
> At prices up to \$5 the supply is at most $20 + 30 = 50$. At $p = 5$ demand is $90 - 25 = 65 > 50$: excess demand, so $p$ rises above 5. Between 5 and 7, supply stays at 50 while demand $90 - 5p \ge 55$: still excess demand. At $p = 7$, demand is $55$; the cheap producers supply 50 and the third type supplies 5 of its 40. So $p = 7$, $Q = 55$.
>
> Surpluses: type 1: $(7 - 4)\cdot 20 = 60$; type 2: $(7 - 5)\cdot 30 = 60$; type 3: $0$ (it is the marginal producer).

> **Solution 9.16**
>
> With $K_0 = 20$: $q = 12^{1/4}L^{1/4}$, so $L = q^4/12$. $SRTC = 20 + q^4/12$, $SRAC = 20/q + q^3/12$, $SRMC = q^3/3$. At $q = 2$: $SRAC = 10 + 2/3 \approx 10.67$, $SRMC = 8/3 \approx 2.67$.
>
> Long run: $LRAC = 8/q + 2q = 8$, $LRMC = 4q = 8$.
>
> $SRAC > LRAC$ but $SRMC < LRMC$: capital is above the cost-minimizing level ($K = 12$ for $q = 2$). The firm has too much capital and should reduce it. (When $SRMC$ is above $LRMC$, as in Example 9.10 at $q = 3$, it has too little. $SRAC > LRAC$ alone only tells us that capital is not at its best level.)

> **Solution 9.17**
>
> $N$ firms: $Np = 100 - 6p$, so $p = 100/(N + 6)$, $q = p$ and profit $= \tfrac12 p^2 - 18$.
>
> $N = 10$: $p = 6.25$, profit $= \tfrac12(39.0625) - 18 = 1.53125$.
>
> $N = 11$: $p = 100/17 \approx 5.882$, profit $\approx \tfrac12(34.60) - 18 \approx -0.70$.
>
> So ten firms can all earn a small positive profit, but an eleventh would make losses for everyone, so no eleventh firm enters. The industry has 10 firms and profit is positive but small ($\approx 1.53$ each, not exactly 0). Zero profit is the limit when each firm is small relative to the market.

## 9.12 Summary

A competitive firm takes the price as given because, with many identical rivals, the demand facing it is far more elastic than the market's: $\varepsilon_i = N\varepsilon_D - (N-1)\varepsilon_S$. For such a firm $MR = p$, and profit is maximized where $p = MC$ with $MC$ rising. Profit is measured economically, counting opportunity costs. Fixed costs are sunk in the short run, so the firm produces if and only if $p \ge AVC$; its short-run supply curve is the part of $MC$ above the minimum of $AVC$, and industry supply adds firms' quantities. In the long run firms enter while profit is positive and exit while it is negative, so price settles at the minimum of average cost, where $p = MC = ATC$; each firm produces at efficient scale, and the long-run supply curve of a constant-cost industry is horizontal.

- Price taker: $MR = p$; firm demand is the market demand minus the others' supply.
- Output rule: $p = MC$ and $MC' > 0$; then check $p \ge AVC$.
- Per-unit taxes lower output; lump-sum taxes do not.
- Short-run supply: $MC$ above $AVC_{\min}$; industry supply $= N\times$ firm supply.
- Long-run equilibrium: $p = MC = ATC = \min ATC$, zero economic profit, $N = Q_d(p)/q^\ast$.
- Long-run supply: horizontal (constant cost), rising (increasing cost) or falling (decreasing cost).
- Cost increases are passed on fully in the long run in a constant-cost industry.

## Sources

- [MIT OpenCourseWare, 14.01SC Principles of Microeconomics (Fall 2011)](https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/): Lecture 10 (Competition I) and Lecture 11 (Competition II), with their lecture figures; Recitation 7 notes (short-run and long-run supply); Problem Set 5 and its solutions; the problem-solving video on the competitive firm's profit; Midterm Exam 2 (2007) with solutions (true/false questions and the knee-warmer question).
- Midterm Exam 2 (2011) and its solutions are in the course materials, but their extracted text is not readable, so no problem from them is used.
- Supplementary: Libby Rittenberg and Timothy Tregarthen, Principles of Microeconomics, Chapter 9 (Competitive Markets for Goods and Services): the discussion of accounting versus economic profit, constant-, increasing- and decreasing-cost industries and the oats and oil-change examples.
- Exercises 1, 6, 7, 8, 13 and 16 are adapted from Midterm 2 (2007) and Problem Set 5, with changed numbers; the other exercises, the running example and Worked example 9.13 are the author's.
