## 14.1 Where do a firm's workers come from?

Chapters 8 to 10 gave us a firm that knows what it wants. It has a production function, it has worked out with isoquants and isocost lines how much labor and capital it needs, and it has decided to produce a certain quantity. Lecture 18 of 14.01SC begins with the gap this leaves. A firm says "I have done my isoquants and isocosts and I want 63 workers" (the lecture's own number), and then it has to go to a market and actually hire 63 people. How does that market work? What wage must the firm pay, and how many workers will it end up with?

Until now we looked only at the *output* side: firms are the sellers and consumers are the buyers. In an **input market** (also called a **factor market**: labor, capital, land) the roles are reversed. Households own the factors and sell them; firms rent or hire them. A worker is a supplier of labor, exactly as a bakery is a supplier of bread. Chapter 7 derived where the supply of labor comes from, from the choice between work and leisure. This chapter supplies the other blade of the scissors: the firm's *demand* for labor, and what happens when the buyers of labor are so few, or so large, that they are no longer price takers.

The chapter answers four questions.

1. How much labor does a profit-maximizing firm want at a given wage? The answer is the **marginal revenue product** rule, and it turns out to be the same marginal reasoning as in the output market, written in terms of workers instead of units of output (Sections 14.2 and 14.3).
2. Where does the firm's demand for labor come from, why is it more elastic in the long run, and how do we go from one firm's demand to the market's? Demand for labor is *derived* from the demand for the product, and that matters for the slope of the market curve (Sections 14.3 and 14.4).
3. What if the firm is the only buyer of labor in town? Then it faces an upward-sloping supply curve, each extra worker costs more than the wage, and the firm hires too few workers at too low a wage: **monopsony** (Sections 14.5 and 14.6).
4. What does a minimum wage do? In a competitive market it cuts employment, the standard answer of Chapter 11. In a monopsony it can *raise* employment, and by how much depends on where the minimum wage is set (Section 14.7). The same section looks at how economists test such predictions. Section 14.8 closes with unions and bilateral monopoly.

Notation. $L$ is the quantity of labor (worker-hours per period), $K$ is capital, $w$ is the wage per hour and $r$ is the rental rate of capital, as in Chapter 8. $q = f(L, K)$ is output, $p$ or $P$ is the output price. Wherever a section needs more symbols they are defined where they first appear.

## 14.2 One more worker: marginal benefit and marginal cost

### The marginal product, in dollars

Hire one more worker and output rises by the **marginal product of labor**,

$$
MP_L = \frac{\Delta q}{\Delta L} \quad\text{or, in the limit,}\quad MP_L = \frac{\partial q}{\partial L},
$$

the quantity that Chapter 8 defined and showed to fall as $L$ rises when capital is fixed (diminishing marginal product). But a firm cares about profit, not about quantity. Lecture 18 puts it this way: the benefit of one more worker is the *revenue* she brings, which has two ingredients: how many extra units she produces ($MP_L$) and how much the firm earns from selling each extra unit ($MR$, marginal revenue).

> **Definition (marginal revenue product of labor)**
>
> The **marginal revenue product of labor** is the extra revenue the firm earns from hiring one more unit of labor, $MRP_L = MR \cdot MP_L$.
>
> If the firm is a price taker in its output market, $MR = P$, and the marginal revenue product equals the **value of the marginal product**, $VMP_L = P \cdot MP_L$.

Lecture 18 draws the distinction clearly: the marginal product is about quantities, the marginal revenue product is about dollars. (The lecture's figures label the vertical axis "$w$, $VMP_L$".) Marginal revenue is just the Chapter 12 quantity, so $MR = P$ for a competitive seller and $MR < P$ for a firm with market power. The symbol $MRP_L$ is the general one; $VMP_L$ is its special case under competition in the product market.

### The hiring rule

The marginal cost of one more worker is what the firm must pay for her. If the firm is a price taker in the *labor* market (so one firm's hiring does not move the wage), each extra worker costs exactly the wage $w$. The marginal decision rule says: keep hiring while the marginal benefit exceeds the marginal cost.

> **Key idea: the competitive firm's hiring rule**
>
> A profit-maximizing firm that takes the wage as given hires labor up to the point where $MRP_L = w$.
>
> If it also sells in a competitive output market, this reads $P \cdot MP_L = w$.

Here is the derivation, with no step skipped. In the short run capital is fixed at $\bar K$ and the firm's profit as a function of labor is

$$
\pi(L) = R\big(q(L)\big) - wL - r\bar K ,
$$

where $R(q)$ is revenue from selling output $q$ and $q(L) = f(L, \bar K)$. The term $r \bar K$ is a fixed cost, which does not change with $L$ and so plays no role in the choice. Differentiate with respect to $L$, using the chain rule on the revenue term:

$$
\frac{d\pi}{dL} = R'(q)\, q'(L) - w = MR \cdot MP_L - w = MRP_L - w .
$$

Setting this equal to zero gives $MRP_L = w$. For this to be a maximum and not a minimum we need profit to be concave at that point, that is $d^2\pi/dL^2 = d\,MRP_L/dL < 0$: the marginal revenue product must be *falling* as $L$ rises. That is exactly what diminishing marginal product delivers (and, when the firm has market power, falling $MR$ helps too, as the lecture points out). It also explains why the demand curve for labor is only the downward-sloping part of $MRP_L$ (and, in the short run, only the part where the firm's revenue covers its wage bill, or it would shut down, as in Chapter 9). In a range where $MRP_L$ is rising, each worker adds more to revenue than the one before; if she covers her wage, so does the next one, and the firm would not stop there.

> **Worked example 14.1: a bakery decides how many bakers to hire**
>
> A bakery's output of loaves per hour, with its ovens fixed, is $q = 20\sqrt{L}$, where $L$ is baker-hours. Bread sells at a fixed price $P = \$4$ per loaf (the bakery is a price taker), and a baker costs $w = \$8$ per hour.
>
> *Marginal product.* $MP_L = dq/dL = 10/\sqrt{L}$. It falls as $L$ rises: $MP_L = 5$ at $L = 4$ and $MP_L = 2$ at $L = 25$.
>
> *Value of the marginal product.* $VMP_L = 4 \times 10/\sqrt{L} = 40/\sqrt{L}$.
>
> *Hiring rule.* Set $VMP_L = w$: $40/\sqrt{L} = 8$, so $\sqrt{L} = 5$ and $L = 25$ baker-hours. Output is $q = 20 \times 5 = 100$ loaves, revenue is $4 \times 100 = \$400$ and the wage bill is $8 \times 25 = \$200$, so revenue net of wages is \$200 per hour.
>
> *The whole demand curve.* For any wage, $40/\sqrt{L} = w$ gives $\sqrt{L} = 40/w$, so $L^D(w) = (40/w)^2 = 1600/w^2$. At $w = 8$ this is 25; at $w = 10$ it is 16. A higher wage means fewer bakers.
>
> *Margin check.* Revenue net of wages is $80\sqrt{L} - 8L$ (since $4 \times 20\sqrt{L} = 80\sqrt{L}$). At $L = 25$ it is $400 - 200 = 200$. At $L = 24$ it is $80\sqrt{24} - 192 \approx 199.918$ and at $L = 26$ it is $80\sqrt{26} - 208 \approx 199.922$: both are lower. In the language of marginal values, the 25th unit of labor adds $4 \times (q(25) - q(24)) \approx \$8.08$ to revenue, more than the \$8 it costs, and the 26th adds only about \$7.92: the firm stops at 25.

The figure shows the same thing as a picture. The downward-sloping curve is $VMP_L$; the horizontal line at the going wage is the marginal cost of a worker. They cross at the profit-maximizing quantity of labor, and the whole curve, read sideways, is the firm's demand for labor.

<!-- visual:f14-1 -->

Read the picture as follows. At any employment level to the left of the crossing the curve is above the wage line: those workers produce more revenue than they cost, so hiring them adds to profit. To the right of the crossing the opposite holds. When the wage rises from \$8 to \$10 the wage line moves up, the crossing moves left, and employment falls from 25 to 16. Nothing about the firm changed except the price of labor, so the movement is *along* its demand curve.

### Two rules, one answer

Is there a conflict between "hire until $MRP_L = w$" and "produce until $MR = MC$" from Chapter 9? There cannot be, because hiring labor is the way to produce output. Marginal cost with one variable input is the wage divided by the marginal product: one more unit of output needs $1/MP_L$ more labor, which costs $w/MP_L$. So $MC = w/MP_L$, and

$$
MRP_L = w \iff MR \cdot MP_L = w \iff MR = \frac{w}{MP_L} = MC .
$$

In the bakery, at $L = 25$ we have $MP_L = 10/5 = 2$ loaves per baker-hour, so $MC = 8/2 = \$4$, which is exactly the price: the quantity rule and the labor rule select the same point. The labor version is simply the output version seen from the input side.

### When the firm has market power in its product market

Now suppose the firm is not a price taker in its output market. Then $MR < P$ and the first factor in $MRP_L = MR \cdot MP_L$ is smaller than the price. Lecture 18 observes that marginal revenue also diminishes as output grows, so $MRP_L$ is even steeper than the competitive $VMP_L$.

> **Worked example 14.2: a monopolist hires labor**
>
> A firm's only input is labor and each worker produces two units a day, so $q = 2L$ and $MP_L = 2$ at every $L$ (no diminishing returns, to isolate the market-power effect). The firm is the only seller of its product and faces the demand curve $P = 100 - q$. The wage is $w = \$40$.
>
> *Revenue as a function of labor.* Substituting $q = 2L$, $P = 100 - 2L$ and $R = P q = (100 - 2L)(2L) = 200L - 4L^2$.
>
> *Marginal revenue product.* $MRP_L = dR/dL = 200 - 8L$. (Check with the product rule: $MR = 100 - 2q = 100 - 4L$, times $MP_L = 2$, gives $200 - 8L$.)
>
> *Hiring rule.* $200 - 8L = 40$ gives $L = 20$ workers, so $q = 40$, $P = 100 - 40 = \$60$.
>
> *Compare with the value of the marginal product.* At $L = 20$, $VMP_L = P \cdot MP_L = 60 \times 2 = \$120$, three times the wage. The last worker is *worth* \$120 to buyers of the product, as the price shows, but earns the firm only $MR \cdot MP_L = 20 \times 2 = \$40$, her wage. A competitive industry facing the same cost would produce where price equals marginal cost, $w/MP_L = 40/2 = 20$, that is $q = 80$ and $L = 40$ workers: twice the employment.

The monopolist's low employment is the factor-market face of its low output. This is why economists say that the demand for labor is *derived*: it follows from the product market, and imperfect competition in the product market spills into the labor market.

## 14.3 From one firm to the market, and what shifts labor demand

### Derived demand

Nobody wants a baker for her own sake; a firm wants bakers because customers want bread. The demand for a factor is called a **derived demand** because it derives from the demand for what the factor produces. This explains most of what moves labor demand. The marginal revenue product is $MR \cdot MP_L$, so anything that changes either factor shifts the curve.

| What changes | Effect on $MRP_L$ | Labor demand |
|---|---|---|
| Output price rises (stronger product demand) | $MR$ up | shifts right |
| Technology or more capital raises $MP_L$ | $MP_L$ up | shifts right |
| Capital becomes cheaper, so the firm uses more | $MP_L$ up if capital and labor are complements | shifts right |
| Number of firms in the market rises | more firms demand labor | market demand shifts right |
| The wage changes | none (movement along the curve) | quantity demanded changes |

The third row is a reminder from Chapter 8 that the effect of a cheaper input on the demand for another depends on substitution and scale effects; Section 14.4 gives a worked case.

### The market demand curve is steeper than the sum of the firms' curves

The market demand for labor adds up the individual firms' demands. But adding horizontally the curves $MRP_L$ of the firms, each drawn for a *fixed* output price, would be a mistake when the whole industry hires more or fewer workers. If every bakery responds to a higher wage by cutting output, bread becomes scarcer and its price *rises*, which raises $MRP_L$ at each level of employment and partly offsets the cut. The market's labor demand is therefore less responsive to the wage than the sum of the fixed-price firm curves. A conditional demand curve holds the product price fixed; the unconditional curve lets it adjust.

The same logic explains a true-or-false item in the 2007 Midterm 3: if the government guarantees a binding price floor for a farm product by buying any surplus, the price no longer falls when farms produce more, so each farm moves along its *conditional* (fixed-price) labor demand curve, which is more elastic than the unconditional one. Exercise 10 returns to it.

> **Worked example 14.3: how much does the price response matter?**
>
> Take 100 identical bakeries, each with $q = 20\sqrt{L}$ as in Example 14.1, and suppose market demand for bread is $Q = A/P$ with $A = 40{,}000$ (a unit-elastic demand: consumers spend \$40,000 on bread whatever the price).
>
> *Fixed price.* At any fixed price $P$ each bakery hires $L = (10P/w)^2 = 100P^2/w^2$ (Example 14.1 with the price left general: $P \cdot 10/\sqrt{L} = w$). At $P = 4$ and $w = 8$ this is 25 per bakery, as before; at $w = 10$ it is $100 \times 16/100 = 16$. A 25% wage increase cuts hiring by 36%. The wage elasticity of labor demand is $-2$ (since $L \propto w^{-2}$); that is a statement about a very small wage change, so it does not equal $-36/25$, which is an average over a large jump.
>
> *Price adjusts.* Each bakery produces $q = 20\sqrt{L} = 200P/w$, so industry output is $Q = 100 \times 200 P/w = 20{,}000 P/w$. Setting it equal to $40{,}000/P$ gives $P^2 = 2w$, that is $P = \sqrt{2w}$. Hence $P = 4$ at $w = 8$ and $P = \sqrt{20} \approx \$4.47$ at $w = 10$. Hiring per bakery is $L = 100P^2/w^2 = 200w/w^2 = 200/w$, which is 25 at $w = 8$ and **20** at $w = 10$. The same wage increase now cuts hiring by only 20%: the elasticity of market labor demand is $-1$ (from $L = 200/w$), half the fixed-price value.
>
> *Check.* At $w = 8$ the market hires $100 \times 25 = 2500$ baker-hours and produces $Q = 100 \times 100 = 10{,}000$ loaves at \$4, so spending is \$40,000 $= A$. At the higher wage the rising bread price absorbs half of the labor-saving effect.

This is not a curiosity: it is the reason why the elasticity of the *market* demand for labor is lower than the elasticity of any firm's demand when the product price can move, and it recurs in Section 14.7 when we ask how much a minimum wage costs jobs.

## 14.4 Short run, long run, and capital

### The long-run demand for labor is more elastic

Lecture 18 asks the class a question without any maths: is long-run labor demand more or less elastic than short-run labor demand? The answer, from a student: more elastic, "because in the long run you can substitute capital". The lecturer's gloss is a general rule for the course: *more margins to adjust means more substitutability, and more substitutability means more elasticity.* In the short run, capital is fixed, so when the wage rises the firm can only hire fewer workers and produce less. In the long run it can also swap machines for workers.

The marginal revenue product in the short run holds $K$ at $\bar K$; in the long run the firm chooses $K$ optimally for each wage, and $MP_L$ itself is evaluated at that adjusted capital stock (the review notes for the lecture say that the two curves differ because $MP_L$ in the long run takes optimal capital adjustment into account). Here is a model in which this can be computed exactly.

> **Worked example 14.4: short-run and long-run labor demand**
>
> A firm's production function is $q = K^{1/4} L^{1/2}$ (decreasing returns to scale, so that firm size is determined). It sells at $P = 16$, rents capital at $r = 2$ and pays $w = 4$.
>
> *Marginal products.* $MP_L = \tfrac12 K^{1/4} L^{-1/2}$ and $MP_K = \tfrac14 K^{-3/4} L^{1/2}$.
>
> *Short run, capital fixed at $\bar K$.* The hiring rule $P \cdot MP_L = w$ reads $8 \bar K^{1/4} L^{-1/2} = w$, so $\sqrt{L} = 8\bar K^{1/4}/w$ and $L^{SR}(w) = 64\sqrt{\bar K}/w^2$ (with $P = 16$). With $\bar K = 16$ this is $256/w^2$: elasticity $-2$.
>
> *Long run, both inputs chosen.* We need two conditions, $P \cdot MP_L = w$ and $P \cdot MP_K = r$. Dividing the first by the second to eliminate $P$: $MP_L / MP_K = w/r$, and $MP_L/MP_K = 2K/L$, so $K = wL/(2r)$. Substituting into the labor condition gives, for general $P$, $L^{LR} = P^4/(32\,r\,w^3)$, which for $P = 16$ and $r = 2$ is $L^{LR}(w) = 1024/w^3$.
>
> The wage elasticity is $-3$, steeper than $-2$: long-run demand is more elastic.
>
> *They agree at the starting point.* At $w = 4$: $L^{LR} = 1024/64 = 16$ and $K = wL/(2r) = 4 \times 16/4 = 16$; the short-run curve with $\bar K = 16$ also gives $256/16 = 16$. (Output is $q = 16^{1/4} \times 16^{1/2} = 2 \times 4 = 8$. Check the cost-minimization condition of Chapter 8: $MP_L/w = \tfrac14/4 = \tfrac1{16}$ and $MP_K/r = \tfrac18/2 = \tfrac1{16}$.)
>
> *A wage increase from \$4 to \$6.* Short run: $L = 256/36 \approx 7.11$, a fall of 55.6%. Long run: $L = 1024/216 \approx 4.74$, a fall of 70.4%. Capital falls too, to $K = wL/(2r) = 6 \times 4.74/4 \approx 7.11$ (the cut in output outweighs the substitution toward machines in this example).

<!-- visual:f14-2 -->

The two curves in the figure cross at the starting point $(L, w) = (16, 4)$. Through the crossing point the long-run curve is the flatter of the two, meaning more responsive: at a higher wage it lies below the short-run curve, at a lower wage above it. The reason is that along the short-run curve the firm is stuck with the capital stock that was right for \$4, while along the long-run curve it keeps re-optimizing.

### Demand for capital and other inputs

Lecture 18 says that "the demand for capital" follows an analysis "very similar" to the one for labor, and the same applies to every input. The firm hires capital until the extra revenue from one more unit equals what it costs:

$$
MRP_K = MR \cdot MP_K = r ,
$$

where $r$ is the rental rate (the price per period of using one unit of capital; Chapter 8 explained why a purchase price can be translated into a rental rate through the interest rate, and Chapter 15 returns to it). The demand for capital is a derived demand too, and it shifts with the output price, with technology that raises $MP_K$, and with the price of the other inputs.

The last point deserves care. If labor becomes more expensive, does the firm demand more capital or less? Two effects compete, both met in Chapter 8: a *substitution effect* (capital is now relatively cheaper, so use more of it) and a *scale effect* (production costs rose, so produce less and use less of everything). In Example 14.4 the scale effect dominates, as the long-run fall of $K$ from 16 to about 7.11 shows. In the opposite direction, suppose the rental rate falls from 2 to 1 at an unchanged wage of 4. The firm's long-run choice moves from $(L, K) = (16, 16)$ to $(32, 64)$: capital quadruples, and labor, which is a complement to capital in this technology, doubles. A cheaper machine shifted the demand for labor to the right. Exercise 6 asks you to reconstruct the steps, including what happens in the short run before labor has adjusted.

The textbook that accompanies the course (Rittenberg and Tregarthen) lists the same shifters for capital, and adds that choices about durable capital depend on expectations of future sales, because a machine pays off over many periods. That intertemporal link is the subject of Chapter 15 and is only mentioned here.

## 14.5 The competitive labor market, and where market power comes from

### Equilibrium wage and employment

Lecture 18 begins with the **perfectly competitive factor market**: many workers, all equally qualified, each selling an identical good (their labor), and many firms that each take the wage as given. In the lecture's simplest version the labor supply facing the market is perfectly flat, "just to make life easy", so the demand curve alone determines employment. A more realistic picture, from Chapter 7, has *market* labor supply sloping upward (a higher wage draws more people into work) while still being perfectly elastic from the point of view of any single small firm, because one firm's hiring is a drop in the ocean. The equilibrium is where the market demand and supply curves cross, exactly as in Chapter 2.

> **Worked example 14.5: a competitive labor market**
>
> Market labor demand is $L^D = 72 - 2w$, equivalently $w = 36 - L/2$. Read this curve as the value of the marginal worker to employers, the market's $MRP_L$ curve. (To keep the area calculations below honest, treat the product price as fixed along it. If the price adjusts as in Section 14.3, the market demand curve is steeper, and areas under it no longer measure employers' surplus alone, because product-market buyers gain or lose too.) Market labor supply is $L^S = 4w$, equivalently $w = L/4$. Here $L$ is in thousands of worker-hours and $w$ in dollars per hour.
>
> *Equilibrium.* $72 - 2w = 4w$ gives $w = 12$ and $L = 48$.
>
> *Check with the hiring rule.* The inverse demand curve is the marginal revenue product of the last worker hired: $MRP = 36 - 48/2 = 12 = w$. And the supply curve says the last worker is just willing to work for $L/4 = 12$. The wage equals the value to the employer of the marginal worker and the cost to the worker of supplying marginal labor.
>
> *Surplus.* Employers' surplus is the area between the demand curve (the value of the labor) and the wage: $\tfrac12 \times 48 \times (36 - 12) = 576$ thousand dollars per hour of hiring. Workers' surplus is the area between the wage and the supply curve: $\tfrac12 \times 48 \times 12 = 288$. Total surplus is $576 + 288 = 864$.

Two interpretations are worth stating plainly. First, in a competitive market every worker of the same type earns her marginal revenue product, and all firms hire until $MRP_L$ equals the same wage, so the value of the marginal worker is equalized across firms. In the language of Midterm 3's two-industry question, workers can switch sectors at will, so the wage is the same in both sectors and equals the marginal revenue product in each. Second, this is a statement about *what happens*, not about what is fair: it does not say that a wage equal to $MRP_L$ is a living wage, only that no firm can hire at a lower wage and no worker can earn more elsewhere. Chapter 11's efficiency result applies, with the fixed-product-price reading of the demand curve stated in the example: total surplus (864) is as large as it can be in this labor market.

### Market power on the buying side

Lecture 18 then does for factor markets what Lectures 14 and 15 did for output markets. A market is competitive in its output when many sellers sell an identical good. Its mirror image on the input side is a market in which many *workers* are present. Market power on the *selling* side of the output market is **monopoly**: one seller. Market power on the *buying* side of an input market is **monopsony**: one buyer. The textbook sums it up: monopoly means a single seller, monopsony a single buyer.

What creates monopsony? The lecture's answer: **barriers to exit** from a factor market. Workers who cannot easily leave give their employer power over them.

- The classic case is the *company town*. In the nineteenth century a mining company would arrive in a dying agricultural area where there was nowhere else to work within reach, in a time before cars. Every worker's alternative to the mine was little or nothing.
- The lecture's modern example is the lecturer's own: a professor with a home, children in schools he likes and friends nearby has a high personal cost of moving, so his university has *some* monopsony power over him, "not unlimited". Any competing offer has to be big enough to overcome that inertia.
- A more current reading of the minimum-wage evidence (Section 14.7) is that young, low-skilled workers who cannot easily commute have few alternative employers. A fast-food chain in a part of a city might be one of the very few places they can get a job.
- The textbook adds a general mechanism: non-wage features of jobs and the cost of changing jobs mean that even in a city with many employers each employer faces an *upward-sloping* supply curve of workers, because a firm that cuts pay by a few cents does not lose all its workers, as the perfectly competitive model predicts. That is enough to make it a price setter in a limited sense.

The right idea is therefore *monopsony power*, a matter of degree. A buyer has some monopsony power whenever it faces an upward-sloping supply curve for what it buys, so that it must raise the price to buy more. The rest of this chapter takes the extreme case, a single buyer, to see the logic; real employers lie between that case and the perfectly competitive firm of Section 14.2.

## 14.6 Monopsony: marginal expenditure above the wage

### The poisoning effect in reverse

Remember the central fact about monopoly (Chapter 12): to sell one more unit the monopolist must lower the price on *all* units, so marginal revenue lies below price. The "poisoning effect" is the damage to the old units. A monopsonist has the exact mirror problem. If it must pay *one wage to all of its workers* (a non-discriminating monopsonist, an assumption we relax later), then to hire one more worker it must raise the wage enough to entice that worker, and the higher wage must be paid to *everybody* it already employs. Lecture 18 describes it as "the same poisoning effect in reverse".

The cost of one more worker is therefore more than the wage she is paid. A small discrete example makes the point. A warehouse in a small town can attract 4 pickers at \$10 an hour, but to attract a fifth it must offer \$12. The wage bill rises from $4 \times 10 = 40$ to $5 \times 12 = 60$ per hour, so the fifth worker adds \$20 to costs, not \$12: \$12 for her and \$2 for each of the four who were already there.

> **Definition (marginal expenditure on labor)**
>
> Let $w(L)$ be the wage the firm must pay to obtain $L$ units of labor (the inverse labor supply curve). The firm's total expenditure on labor is $TE(L) = w(L)\,L$ and its **marginal expenditure** is $ME(L) = d\,TE/dL = w(L) + L\,dw/dL$.
>
> (The textbook calls the same quantity the marginal factor cost, $MFC$.)

The first term is the wage paid to the new worker; the second, $L \, dw/dL$, is the increase in the wage multiplied by all existing workers. If labor supply slopes upward, $dw/dL > 0$ and the second term is positive, so $ME > w$. For a competitive firm $dw/dL = 0$ (the supply curve it faces is flat), so $ME = w$, the rule of Section 14.2.

### A formula in terms of the elasticity of supply

The **elasticity of labor supply** is $\varepsilon = \dfrac{dL}{dw}\cdot\dfrac{w}{L}$, the percentage change in labor supplied per percent change in the wage (Chapter 3). Since $dw/dL = 1/(dL/dw)$,

$$
L\,\frac{dw}{dL} = \frac{L}{dL/dw} = \frac{w}{\,(dL/dw)(w/L)\,} = \frac{w}{\varepsilon},
\qquad\text{so}\qquad
ME = w\left(1 + \frac{1}{\varepsilon}\right).
$$

A very elastic supply ($\varepsilon \to \infty$) makes $ME \to w$: the firm is nearly a price taker. An inelastic supply makes the gap large. With $\varepsilon = 1$, marginal expenditure is twice the wage. This is the factor-market version of the inverse-elasticity rule of Chapter 12.

### The hiring rule and the equilibrium

The marginal decision rule is unchanged: add labor while the marginal benefit exceeds the marginal cost. The benefit is $MRP_L$ (Section 14.2). The cost is now $ME$, not $w$:

$$
MRP_L = ME(L) .
$$

If $ME < MRP_L$ the firm gains by hiring more; if $ME > MRP_L$ it gains by hiring fewer (the review notes for the course state the same rule in one line). But, and this is the step that Lecture 18 warns about, the *wage* is not read off where $ME$ meets $MRP_L$. As the lecturer says about the analogous step for the monopolist: respect the supply curve. The wage is the lowest wage that attracts the chosen number of workers, which is the height of the **supply curve** at that quantity.

> **Worked example 14.6: the lecture's company town**
>
> The marginal revenue product is $MRP_L = 60 - L$. Workers supply $L = w/2$, that is $w = 2L$ (made-up numbers, says the lecturer, "just to make the math work"). $L$ is in workers per hour.
>
> *The competitive benchmark.* If many small firms bid for these workers, supply equals demand: $2L = 60 - L$, so $L = 20$ and $w = 2 \times 20 = \$40$.
>
> *The monopsonist.* Total expenditure on labor is $TE = w(L) L = 2L \cdot L = 2L^2$, so $ME = dTE/dL = 4L$. This is steeper than the supply curve $w = 2L$, as the formula $ME = w(1 + 1/\varepsilon)$ says it should (here $\varepsilon = 1$ at every $L$, so $ME = 2w$).
>
> *Hiring rule.* $ME = MRP_L$: $4L = 60 - L$, so $L = 12$ workers.
>
> *The wage.* From the supply curve, $w = 2 \times 12 = \$24$. Not \$48, which is where the marginal revenue product curve lies at $L = 12$ ($60 - 12 = 48$).
>
> *Check.* At $L = 12$: $ME = 48 = MRP_L$ ✓. The elasticity of supply is $(dL/dw)(w/L) = \tfrac12 \times 24/12 = 1$, so $ME = 24 \times 2 = 48$ ✓. The worker is paid \$24 but produces revenue of \$48: the gap of \$24 is the monopsonist's *markdown*.
>
> *Compared with competition.* The monopsonist hires 12 workers instead of 20 and pays \$24 instead of \$40.

<!-- visual:f14-3 -->

The figure puts the logic together. Find the crossing of $ME$ and $MRP_L$ at 12 workers (the point on the dashed vertical line), then go *down* to the supply curve to read the wage: 24. The vertical distance between the supply curve and the $MRP_L$ curve at 12 workers is the wedge between what the worker is paid and what the worker is worth to the firm. In the competitive outcome that wedge is zero; here it is 24. Look also at the gap between the supply curve and the $ME$ curve: that gap, growing with $L$, is the extra cost of the poisoning effect.

### How big is the markdown? The role of the elasticity

Rewriting $MRP_L = ME = w(1 + 1/\varepsilon)$ gives

$$
\frac{MRP_L - w}{w} = \frac{1}{\varepsilon}
\qquad\Longleftrightarrow\qquad
w = \frac{\varepsilon}{1 + \varepsilon}\,MRP_L .
$$

The proportional markdown of the wage below the worker's marginal revenue product equals the reciprocal of the supply elasticity at the chosen employment level. In the lecture's example, $\varepsilon = 1$, so the markdown is $(48 - 24)/24 = 100\%$ and the wage is one half of $MRP_L$. If $\varepsilon = 3$, then $w = \tfrac34\,MRP_L$: a worker whose marginal revenue product is \$24 earns \$18. If $\varepsilon \to \infty$ the wage is the whole marginal product, which is competition.

This is the answer to the question Lecture 18 puts to the class: what decides the size of monopsony power? For a monopolist it was the elasticity of *demand* for the product. For a monopsonist it is the elasticity of *supply* of labor: workers with more options (a flatter supply curve) cannot be underpaid by much. In a perfectly competitive labor market there is no monopsony power at all. The lecturer's summary is that monopsony power "is a function of the options facing their workers".

### Welfare: monopsony under-hires, like monopoly under-produces

The monopoly's output is too small *and* its price too high. The monopsonist's employment is too small *and* its wage too low. Both follow from the same wedge between the firm's marginal cost and what the market charges or pays. Here is the bookkeeping for the lecture's numbers, using the surplus tools of Chapter 11.

| | Employers' surplus | Workers' surplus | Total | Employment | Wage |
|---|---|---|---|---|---|
| Competition | 200 | 400 | 600 | 20 | 40 |
| Monopsony | 360 | 144 | 504 | 12 | 24 |
| Change | +160 | -256 | -96 | -8 | -16 |

*Competition.* Employers' surplus is the triangle between $MRP_L$ and the wage: $\tfrac12 \times 20 \times (60 - 40) = 200$. Workers' surplus is the triangle between the wage and the supply curve: $\tfrac12 \times 20 \times 40 = 400$.

*Monopsony.* Employers' surplus is revenue beyond wages: the area under $MRP_L$ up to $L = 12$ is $60 \times 12 - 12^2/2 = 648$, minus the wage bill $24 \times 12 = 288$, so 360. Workers' surplus is the wage bill minus the area under the supply curve, $\int_0^{12} 2L\,dL = 144$, so $288 - 144 = 144$.

*Who gains and who loses.* Employers gain 160 and workers lose 256. The difference is the **deadweight loss**, $256 - 160 = 96$, which also equals the triangle between $MRP_L$ and supply from $L = 12$ to $L = 20$: $\tfrac12 \times 8 \times 24 = 96$. Those 8 workers would have been happy to work for less than they would have produced, and the firm would have gained from hiring them if it could have paid them only as much as they required. The poisoning effect prevents it.

> **Key idea: monopoly and monopsony compared**
>
> | | Monopoly | Monopsony |
> |---|---|---|
> | Single agent on | the selling side of a product market | the buying side of a factor market |
> | Faces | a downward-sloping demand curve | an upward-sloping supply curve |
> | To change quantity must change | price, for all units | the wage, for all workers |
> | Marginal consequence | $MR < P$ | $ME > w$ |
> | Chooses quantity where | $MR = MC$ | $ME = MRP$ |
> | Sets price/wage from | the demand curve | the supply curve |
> | Outcome vs competition | lower quantity, higher price | lower employment, lower wage |
> | Power depends on | elasticity of demand | elasticity of supply |

### Can the monopsonist pay different wages?

Lecture 18 notes that the model so far forbids the firm from *wage discriminating*, just as Chapter 12 first assumed a single price. Suppose, instead, the monopsonist could pay each worker exactly the minimum she would accept. Then hiring one more worker costs just her own wage, not the raise for everyone else: the poisoning effect disappears, so $ME$ is the supply curve itself. The firm hires until supply meets $MRP_L$, which is the *competitive* employment level (20 in our example). So perfect wage discrimination restores efficiency, exactly as perfect price discrimination did for the monopolist, but all the surplus, here $200 + 400 = 600$, goes to the employer and none to the workers.

Does that make the single-wage model irrelevant, since pay does vary among workers? The lecture's answer is no, because there are strong barriers to perfect wage discrimination. Pay differs across workers (a professor's way to get a raise is a competing offer), but:

- *Workplace norms and fairness.* The lecturer's thought experiment is that a university should pay older professors less, since older people are less likely to move. In practice it does not, because the younger staff would see that their own future is the cut they are looking at and would leave, and the resentment lowers productivity. The simple models leave out fairness and norms.
- *Law.* Age discrimination is illegal in the United States, so a university would have to prove productivity differences.
- *Administrative costs.* Redesigning a pay schedule requires time and staff.

The lecture adds that an optimal long-term labor contract might in fact *overpay* older workers to keep people at the firm, which is the opposite of what the naive monopsony model suggests, and that this is the subject of labor economics rather than of the basic model. Exercise 13 takes the middle road: a monopsonist who can pay different wages to two *groups* of workers with different supply elasticities. That exercise goes beyond the course.

### Real-world monopsony, and its limits

Pure monopsony is rare, and the lecture is open about it: McDonald's is not the only employer. There are Burger King and Wendy's and other low-skilled employers, and "if there's a few of them that should be enough to break any monopsony power unless they collude". Laws against collusion on the input side exist, but they are hard to enforce for the same reasons as on the output side: rivals can simply wait to see what the leading employer does and follow in lockstep. The lecture also points out that the labor law governing collusion between employers is entangled with unionization, a topic we reach in Section 14.8.

## 14.7 The minimum wage: competition versus monopsony

A **minimum wage** (a price floor in the labor market) makes it illegal to pay less than $\bar w$ per hour. Lecture 18 revisits it because it was the course's standard example of how governments "screw up markets": Chapter 11 showed that a binding price floor creates a surplus, which for labor means unemployment, and a deadweight loss. The monopsony model changes the answer, and the change turns on one idea from Chapter 12: a price control that is set well can *undo the poisoning effect*.

All the numbers in this section use one labor market, set M. Inverse market demand (the marginal revenue product curve) is $w = 36 - L/2$, equivalently $L^D = 72 - 2w$. Inverse supply is $w = L/4$, equivalently $L^S = 4w$. These are the numbers of Example 14.5, where the competitive outcome is $L = 48$ and $w = \$12$.

### A binding minimum wage in a competitive market

Impose $\bar w = \$14$, above the competitive wage of \$12. Firms are price takers in the labor market and demand labor where $MRP_L = w$; with the wage at \$14 they hire only $L^D(14) = 72 - 28 = 44$. At \$14, however, workers *supply* $L^S(14) = 56$. The short side of the market determines how much is traded, and the short side is demand:

- Employment falls from 48 to 44.
- The wage rises from \$12 to \$14 for those who keep their jobs.
- Unemployment is $56 - 44 = 12$: people who would work at \$14 but cannot find jobs.

> **Worked example 14.7: surplus under a binding minimum wage (competitive market)**
>
> *Employers.* Revenue beyond wages is the area under $MRP_L$ up to $L = 44$ minus the wage bill. The area under the demand curve is $36 \times 44 - 44^2/4 = 1584 - 484 = 1100$, the wage bill is $14 \times 44 = 616$, so employers' surplus is $1100 - 616 = 484$ (it was 576).
>
> *Workers.* The wage bill (616) minus the area under the supply curve up to 44, $44^2/8 = 242$, gives 374 (it was 288). This calculation assumes the 44 jobs go to the 44 workers who would accept the lowest wage. If instead jobs were allocated at random among the 56 who want them, some employed workers would be people who valued leisure more, and workers' surplus would be lower.
>
> *Total.* $484 + 374 = 858$ against 864 before: a **deadweight loss of 6**, the small triangle between $MRP_L$ and the supply curve from $L = 44$ to $L = 48$: $\tfrac12 \times 4 \times 3 = 6$. (At $L = 44$, $MRP_L = 14$ and the worker's reservation wage is $44/4 = 11$, so the vertical gap is 3.)
>
> Employers lose $576 - 484 = 92$, workers gain $374 - 288 = 86$ (on the optimistic rationing assumption), and the difference, 6, is lost to everyone.

<!-- visual:f14-4 -->

The picture shows the same story: the shaded region between the demand and supply curves to the right of 44 is the trades that no longer take place. The long shaded segment on the supply curve between 44 and 56 is the unemployment gap.

A price floor *below* the competitive wage, say \$10, would do nothing: at \$12 the market already pays more. The intuition from Lecture 18 is the familiar one: firms are unwilling to pay a worker more than the value of what she produces, so a wage that exceeds the marginal revenue product of the last worker leads firms to hire fewer.

### The same minimum wage in a monopsony

Now suppose the one employer's labor supply is the same upward-sloping curve $w = L/4$ and its marginal revenue product is the same, but it is the only buyer. First the unregulated monopsony outcome. Total expenditure is $TE = (L/4) L = L^2/4$, so $ME = L/2$. Setting $ME = MRP_L$: $L/2 = 36 - L/2$, hence $L = 36$ and $w = 36/4 = \$9$. The marginal worker is worth $36 - 18 = \$18$ and is paid \$9. Supply elasticity at that point is $(dL/dw)(w/L) = 4 \times 9/36 = 1$, so $(MRP - w)/w = 1$, a 100% markdown.

Now impose a minimum wage $\bar w$ above \$9. What happens to marginal expenditure? Let $S(\bar w) = 4\bar w$ be the number of workers who will supply labor at the minimum wage. Hiring up to that number costs exactly $\bar w$ per worker, whatever the number: nobody can be paid less, and nobody *needs* to be paid more. So

$$
ME_{\bar w}(L) =
\begin{cases}
\bar w & \text{for } L \le S(\bar w),\\[2pt]
L/2 & \text{for } L > S(\bar w) ,
\end{cases}
$$

with a jump up at $L = S(\bar w)$: beyond that quantity the firm must raise the wage above the floor to attract more workers, and the poisoning effect is back in force. Lecture 18's Figure 18-3 draws this: the new marginal expenditure curve is the horizontal segment at the minimum wage and then "jumps up to that upward sloping segment". The lecture's explanation is the one to remember: below the kink the poisoning effect has disappeared, because "you're already paying everybody else a higher wage" (the minimum), so hiring another worker does not require a raise for the old ones.

The firm hires where $ME_{\bar w}$ meets $MRP_L$. The marginal revenue product curve is downward-sloping; the $ME_{\bar w}$ curve is flat and then jumps. So there are two cases, depending on which comes first as we move to the right.

- **Supply-limited.** If $MRP_L$ is still above $\bar w$ at $L = S(\bar w)$ but below the higher segment of $ME$ just after the jump, the firm would like to hire more at $\bar w$ than are willing to work, and the kink is the optimum. Employment is $S(\bar w)$ and the wage is $\bar w$.
- **Demand-limited.** If $MRP_L = \bar w$ happens before $L = S(\bar w)$, the firm hires $L^D(\bar w)$, the number at which the marginal worker is exactly worth the minimum wage.

Both cases combine in one rule. For $\bar w$ at or below the monopsony wage the minimum wage does not bind. For $\bar w$ above it,

$$
L(\bar w) = \min\big\{\,L^S(\bar w),\ L^D(\bar w)\,\big\},
\qquad
w = \bar w .
$$

The "short side" rule of competitive markets is back, but with a different threshold: a monopsony reacts to the minimum wage, even to a very low one, as soon as it exceeds the monopsony wage of \$9.

> **Worked example 14.8: set M under four minimum wages**
>
> Monopsony without a minimum wage: $L = 36$, $w = 9$, employers' surplus 648, workers' surplus 162.
>
> *A minimum wage of \$10.50.* $L^S = 42$, $L^D = 72 - 21 = 51$. Supply is the short side, so employment rises to 42 (up from 36) and the wage to \$10.50. *Check the kink.* Just beyond 42 workers the marginal expenditure is $42/2 = 21$, which exceeds $MRP_L(42) = 36 - 21 = 15$, so the firm does not want a 43rd worker at that price. In the competitive market the same floor does nothing, since the wage is already 12.
>
> *\$12, the competitive wage.* $L^S = 48$, $L^D = 48$. Employment is 48: **the competitive outcome**. A minimum wage set at the competitive wage fully removes the monopsonist's distortion, the exact parallel of the price cap at the competitive price in Chapter 12.
>
> *\$14.* $L^S = 56$, $L^D = 44$. Demand is the short side, so employment is 44: below the competitive 48, but still above the monopsony's 36. Here the monopsony and the competitive market respond in the *same* way, because above the competitive wage the minimum wage hits the demand curve in both.
>
> *\$18.* $L^D = 72 - 36 = 36$. Employment is back to the monopsony level of 36.
>
> *Above \$18.* $L^D$ is below 36: employment is lower than in the unregulated monopsony. At \$36, the highest wage anyone would pay for the very first worker, nobody is hired.

The pattern of employment as a function of the minimum wage is the result to keep.

| Minimum wage $\bar w$ | Competitive market | Monopsony |
|---|---|---|
| \$9 | 48 | 36 |
| \$10.50 | 48 | 42 |
| \$12 | 48 | 48 |
| \$14 | 44 | 44 |
| \$18 | 36 | 36 |
| \$24 | 24 | 24 |
| \$36 | 0 | 0 |

In the competitive market employment never rises: it is flat at 48 until \$12 and then falls along the demand curve. In the monopsony it *rises* with the minimum wage from \$9 up to \$12 (along the supply curve), peaks at the competitive level, and then falls (along the demand curve). It stays above its unregulated level of 36 as long as the minimum wage is below \$18, the value of $MRP_L$ at the monopsony employment. That is Lecture 18's warning in numbers: a minimum wage raises employment "if it gets set well" and cuts it "if it gets set too high".

<!-- visual:f14-5 -->

In the figure, the heavy flat-then-jumping line is the new marginal expenditure curve for the \$14 minimum wage; its intersection with $MRP_L$ at 44 is the new equilibrium, between the monopsony point (36, 9) and the competitive point (48, 12). The dashed original $ME$ curve is shown for comparison.

> **Key idea: two conditions**
>
> A minimum wage raises employment only if (1) the labor market is monopsonistic, so that the employer's marginal expenditure exceeds the wage, and (2) the minimum wage is not set too high, i.e. between the monopsony wage and the level where $MRP_L$ at the monopsony employment is reached. Otherwise it lowers employment, which is what happens in a competitive market and what happens if it is set too high. In the lecture's words, whether it raises or lowers employment is "ultimately an empirical question".

#### Surpluses under monopsony

| Case | $L$ | $w$ | Employers | Workers | Total | Deadweight loss |
|---|---|---|---|---|---|---|
| Competition, no floor | 48 | 12 | 576 | 288 | 864 | 0 |
| Monopsony, no floor | 36 | 9 | 648 | 162 | 810 | 54 |
| Monopsony, \$10.50 floor | 42 | 10.50 | 630 | 220.5 | 850.5 | 13.5 |
| Monopsony, \$14 floor | 44 | 14 | 484 | 374 | 858 | 6 |

A general formula covers every row: when employment is $L < L^\ast$, the competitive level $L^\ast = 48$, the deadweight loss is $\tfrac12 (b + s)(L^\ast - L)^2$ where $-b = -\tfrac12$ is the slope of $MRP_L$ and $s = \tfrac14$ is the slope of supply, since the vertical gap between them closes at rate $b + s$ as $L$ rises to $L^\ast$. Check: $L = 36$ gives $\tfrac12 \times \tfrac34 \times 144 = 54$ and $L = 44$ gives $\tfrac12 \times \tfrac34 \times 16 = 6$. Going from the unregulated monopsony to a \$14 floor, workers gain $374 - 162 = 212$, employers lose $648 - 484 = 164$, and total surplus rises by $212 - 164 = 48$. A worker or an employer can be better or worse off by a great deal; the *sign* of the net effect for the economy is what the model changes.

One more item from the 2007 Midterm 3 fits here: "Exploitation Mining Co." is the only employer in a remote town that pays \$10.00 an hour. If the government forces it to raise the wage to \$10.10, will it hire more workers? True, in the model: the firm is a monopsonist, \$10 is its profit-maximizing wage, and a small increase moves employment *up* along the supply curve toward the competitive level. Exercise 11 proves that a small enough increase always works, and Exercise 10 asks when it would not.

<!-- visual:i14-1 -->

Use the interactive to see the whole structure. With the default values, move the minimum wage slider from 0 to 36 and watch two things: the employment curves in the right panel, and the readout of the largest minimum wage that leaves employment no lower than under the unregulated monopsony. Then raise the lowest wage at which anyone will work ($c$): supply starts higher, its elasticity at the monopsony point rises, and the markdown shrinks, as the formula $(MRP - w)/w = 1/\varepsilon$ predicts.

### What does the evidence say?

The lecture does not leave the question to theory. "Here's a case we don't even know the direction": the model says a minimum wage may raise or lower employment, so only data can decide.

*A naive test.* Look at how employment moves when the minimum wage changes over time. In the data, the lecture reports, increases in the minimum wage tended to be associated with *lower* employment. Does that settle it? No, because "we care about causation, not correlation". Governments, worried about workers in bad times, tend to raise the minimum wage *in recessions*, which is exactly when employment is falling for other reasons. Then a higher minimum wage and lower employment appear together without the first causing the second. The minimum wage "is not handed down by God": it is set by legislators responding to the economy.

*A natural experiment.* The gold standard would be a randomized trial, changing the minimum wage randomly across places and times, which will not happen. The next best thing is a **natural experiment** (or quasi-experiment): a situation in which nature or policy supplies something close to random variation. The lecture's example is neighbouring states, New Jersey, which raised its minimum wage, and Pennsylvania, which did not. A recession hits both in much the same way, so differences in employment between them after the change are far more likely to be due to the minimum wage. (The textbook identifies this study as the work of David Card and Alan Krueger on fast-food restaurants in the two states, in which employment in New Jersey did not fall relative to Pennsylvania.) A second approach compares places where a national increase *bites* hard, because wages were low to begin with (the lecture's examples are Mississippi) against places where it hardly bites (Massachusetts).

*Results.* The studies the lecturer describes found "modest increases" in employment and "certainly no decreases", at the minimum wage levels of the previous 15 to 20 years. He stresses that this is still controversial. The textbook adds that the Card–Krueger result "has come under serious challenge" and that most economists still expect job losses among low-skilled workers from a *nationwide* increase. Both are true: the sign of the effect is an open empirical question, and the evidence can depend on the place and the size of the change.

*Is monopsony plausible?* The lecture suggests where: minimum-wage workers are mainly young and low-skilled, with few options. A low-income teenager without a car, without skills for retail work, may have a choice among only a few local employers: "McDonald's has some monopsony power over them because McDonald's is a job they can get." The textbook offers a more general reason: job characteristics other than pay and the cost of changing jobs give every employer an upward-sloping supply curve, which means some monopsony power even in a big city. Exercise 15 asks you to separate what the data can and cannot show.

### Limits of the model

Beyond the course: several features of the real world are outside this simple model, and a careful reading of the evidence has to keep them in mind. Employers can adjust hours, benefits or work intensity rather than only headcount. The responses to a minimum wage take time (the long-run labor demand is more elastic, Section 14.4). Product prices may rise (Section 14.3). Monopsony power is a matter of degree, and the model with a single buyer gives the largest effect of a well-set floor. Finally, this chapter's welfare statements concern total surplus and ignore who the workers are; whether a transfer from employers to low-wage workers is desirable is a distributional question, taken up in Chapter 18.

## 14.8 Unions and bilateral monopoly

The lecture ends with a handful of remarks on collective action by workers; the textbook devotes a longer treatment to them. Both have a place here because they are the mirror image of monopsony.

### A union as a monopoly seller of labor

If workers organize, the union has some monopoly power over the *supply* of labor, just as the employer may have monopsony power over the demand for it. Which outcome follows depends on the other side's response: a union facing a competitive employer can raise the wage only by raising it above the marginal revenue product, and the employer will then hire fewer union members. The 2007 Midterm 3 had a clean example with two industries, which we adapt with new numbers.

> **Worked example 14.9: a union in one of two sectors**
>
> The economy has 50 workers (in thousands, say) split between a Clothing sector and a Steel sector. In Clothing each worker produces 1 unit and the output price is 1, so $MRP = 1$ and the Clothing wage is 1 whatever employment there is. In Steel the marginal revenue product is $MRP_S = 24 L_S^{-1/2} - 3$, where $L_S$ is employment in Steel (it falls as $L_S$ rises). Workers can move freely between the sectors.
>
> *Competition.* Wages must be equal in the two sectors, so the Steel wage is 1: $24 L_S^{-1/2} - 3 = 1$, so $L_S^{-1/2} = 1/6$ and $L_S = 36$. Then $L_C = 50 - 36 = 14$.
>
> *A Steel union that picks employment to maximize the total wage bill.* Given that the wage in Steel equals $MRP_S$ at whatever employment the union allows, the total wage bill is $W(L_S) = L_S(24L_S^{-1/2} - 3) = 24 L_S^{1/2} - 3L_S$. Setting $W'(L_S) = 12 L_S^{-1/2} - 3 = 0$ gives $L_S^{1/2} = 4$, so $L_S = 16$; this is a maximum since $W''$ is negative. The Steel wage is $24/4 - 3 = 3$. The 20 workers who would otherwise have worked in Steel go to Clothing at the wage 1, so $L_C = 34$.
>
> *Outcome.* Steel employment falls from 36 to 16, and the Steel wage rises from 1 to 3. The union's members' wage bill rises from $36 \times 1 = 36$ to $16 \times 3 = 48$. The union has raised the pay of those who keep jobs at the expense of the others, who earn 1 in Clothing.
>
> *If the Clothing workers unionized instead,* nothing would happen: Clothing firms face a perfectly elastic demand for labor at wage 1 (a worker is worth 1 and cannot be paid more), so a union cannot raise their wage without eliminating their jobs.

The conclusion is the factor-market version of an old lesson: the ability to raise a price depends on the elasticity of the demand curve one faces. A union that faces a very elastic labor demand has little room; a union selling to firms with less elastic demand has more. The textbook's evaluation: where unions operate in otherwise competitive markets and raise wages by restricting the supply of labor, they reduce efficiency; their efforts to raise productivity do not.

### Bilateral monopoly

Suppose a union with monopoly power over labor supply faces an employer with monopsony power. This is **bilateral monopoly**. The monopsonist wants the point $(L_m, w_m)$ we found in Example 14.6: 12 workers at a wage of \$24. The union wants the highest wage the employer would pay for this number of workers, and the textbook marks it at the marginal revenue product at $L_m$, here \$48. The model alone cannot say which wage will prevail between 24 and 48: it depends on the bargaining strength of each side, so the wage is *indeterminate*.

Is \$48 really the upper limit? The employer would still hire 12 workers at \$48 (the twelfth is just worth \$48), with revenue beyond wages of $648 - 48 \times 12 = 72$. What it would not accept is any wage above the *average* revenue per worker, $648/12 = \$54$, for those 12: at \$54 it earns nothing. So the textbook's \$48 is the highest wage at which the firm would not want to cut employment, not the break-even wage. (This refinement is the author's, not the textbook's.)

Two further points. First, the textbook notes that in bilateral monopoly the employer has already restricted employment below the efficient level, so the union that offsets its power need not add to the inefficiency. Second, a union facing the lecture's monopsonist can achieve more than a higher wage. If the wage is fixed at the competitive \$40, the firm's best response is to hire $L = 20$ workers where $MRP_L = 40$ and exactly 20 workers want to work at \$40: the wage floor, whether set by law or by a union contract, removes the poisoning effect. Exercise 14 verifies it. (Beyond the course: if the two sides can bargain over employment as well as the wage, there is a way to reach this efficient employment of 20 while splitting the larger surplus, so there is no conflict between efficiency and distribution.)

### Efficiency and equity

The final exchange in Lecture 18 is about standardized industry-wide wages. A student asks whether a union that imposes one wage across an industry would be bad. The lecturer replies that it is a question of **efficiency versus equity**. A common wage penalizes talented workers, who might earn more elsewhere, and helps the less talented. Employers often complain that unions make them lose their best workers because they cannot pay differentials. Merit pay for teachers is the controversial example: some teachers argue that differences in pay violate workplace norms and are unfair, while the cost might be fewer talented people in teaching. The lecture also mentions that collusion among employers is regulated sector by sector, so that unionization of workers changes how lax the law is toward collusion among employers. The textbook supplements this with evidence on the size of union wage effects: one study of narrow union election outcomes found virtually no wage effect, while estimates controlling for other factors over 1973 to 2002 suggest union members earn about 17% more on average. Neither is part of the lecture; both illustrate that the sign and size of the effects are empirical.

## 14.9 Exercises

1. **(Concept)** (a) State in words the difference between the marginal product $MP_L$, the marginal revenue product $MRP_L$ and the value of the marginal product $VMP_L$. (b) When is $MRP_L = VMP_L$, and when is $MRP_L < VMP_L$? (c) A firm that takes the wage as given employs 30 workers and finds that the last worker adds \$12 an hour to revenue while the wage is \$10. Should it hire more or fewer? What if the last worker added \$8? (d) Why does the demand curve for labor consist only of the *falling* part of the $MRP_L$ curve?
2. **(Computation)** A price-taking firm has $q = 18\sqrt{L}$ with capital fixed, sells at $P = \$5$ and pays $w$ per hour. (a) Find $MP_L$ and $VMP_L$. (b) At $w = 9$ find the profit-maximizing $L$, output, revenue and wage bill, and check that 24 and 26 workers give lower net revenue. (c) Find the demand curve $L^D(w)$, then evaluate it at $w = 15$ and compute the corresponding output, revenue and wage bill. What is the wage elasticity of demand?
3. **(Computation)** A firm uses only labor with $q = 4L$, and is the only seller of its product, facing $P = 80 - q/2$. The wage is \$48. (a) Find $MRP_L$ and the profit-maximizing $L$, $q$ and $P$. (b) Compute $VMP_L$ at that point and compare with the wage. (c) What employment would a competitive industry with the same technology and wage choose, and how does it compare with (a)?
4. **(Computation)** (Price feedback, in the manner of Example 14.3.) There are 25 identical firms with $q = 12\sqrt{L}$. Market demand for the product is $Q = 18{,}000/P$. (a) For a firm facing a *fixed* price $P$, show that $L = P^2 \cdot 144/(4w^2)$ and find the market's equilibrium price and each firm's employment when $w = 9$. (b) Repeat at $w = 12$ with the price held at its $w = 9$ value, and then with the price allowed to adjust. Compare the two percentage changes in employment.
5. **(Computation)** (Short run and long run.) A firm has $q = K^{1/4}L^{1/2}$, sells at $P = 8$ and rents capital at $r = 0.5$. At $w = 1$ it is in long-run equilibrium. (a) Find $L$, $K$ and $q$. (b) The wage rises to 2. Find employment if capital stays fixed at the old level, and employment after full adjustment. (c) What are the two percentage changes and the two wage elasticities?
6. **(Computation)** (Capital demand.) For the firm of Example 14.4 ($q = K^{1/4}L^{1/2}$, $P = 16$, $w = 4$), start from $(L, K) = (16, 16)$ with $r = 2$. (a) Show that $P \cdot MP_K = r$ there. (b) The rental rate falls to $r = 1$. With labor held at 16, what capital stock does the firm now demand? (c) With that capital stock, what is the firm's short-run demand for labor at $w = 4$? (d) What are the long-run choices of $L$ and $K$ at $w = 4$, $r = 1$? Interpret.
7. **(Computation)** (Monopsony, other numbers.) $MRP_L = 84 - L$ and the labor supply curve is $w = 3L$. (a) Find the competitive wage and employment. (b) Find the monopsony employment and wage, the markdown $(MRP_L - w)/w$, the supply elasticity at that point and the deadweight loss. (c) What minimum wage restores the competitive outcome? (d) What are employment and the wage under a minimum wage of 50? (e) What is the highest minimum wage that leaves employment at least as high as under the unregulated monopsony?
8. **(Proof)** (a) Prove that $ME(L) = w\,(1 + 1/\varepsilon)$ where $\varepsilon = (dL/dw)(w/L)$. (b) Deduce that a monopsonist that hires where $ME = MRP_L$ pays $w = \dfrac{\varepsilon}{1 + \varepsilon}\,MRP_L$. (c) If $\varepsilon = 3$ and $MRP_L = \$24$ at the optimum, what is the wage? (d) Check the formula against Example 14.6. (e) What happens as $\varepsilon \to \infty$?
9. **(Computation)** (Adapted from Problem Set 8, Question 3.) A labor market has demand $L^D = 120 - 2w$ and supply $L^S = 8w$, with $L$ in person-hours and $w$ in dollars per hour. (a) Find the competitive wage and employment. (b) With a minimum wage of \$14, find employment and unemployment. (c) Now treat the market as a monopsony: find employment and the wage. (d) Find employment and the wage under the monopsony with the \$14 minimum wage. (e) Does the minimum wage reduce employment in (b)? In (d)? Explain. (f) For what minimum wages is monopsony employment at least as high as in (c)? Which maximizes employment? (g) Compute employers' and workers' surplus in (a), (b), (c) and (d).
10. **(Concept)** True or false, with a reason or a counterexample. (a) (Adapted from Midterm 3, 2007.) If the government guarantees a binding price floor for farm output by buying the surplus, the demand for farm labor becomes more elastic. (b) (Adapted from Midterm 3, 2007.) "Exploitation Mining Co." is the only employer in a remote town and pays \$10.00 an hour, the monopsony wage; forced to raise the wage to \$10.10, it will hire more workers. What if the town had many competing employers? (c) In a monopsony, every minimum wage above the current wage raises employment. (d) If employment did not fall after a minimum-wage increase, the labor market must be monopsonistic.
11. **(Proof)** A monopsonist faces an increasing, differentiable inverse supply curve $w(L)$ with $w'(L) > 0$ and a continuous, decreasing marginal revenue product curve $MRP(L)$. Let $L_m$ be its profit-maximizing employment, with $0 < L_m$. Prove that there is a $\delta > 0$ such that every minimum wage $\bar w$ with $w_m < \bar w < w_m + \delta$, where $w_m = w(L_m)$, raises employment above $L_m$. Illustrate with the lecture's numbers ($MRP = 60 - L$, $w = 2L$) at $\bar w = 24.5$.
12. **(Application)** (Adapted from Midterm 3, 2007, Question 5.) An economy has 50 workers in Clothing and Steel. In Clothing $MRP = 1$ at every employment level. In Steel $MRP_S = 24L_S^{-1/2} - 3$. Workers move freely between sectors. (a) Find employment and wages under perfect competition. (b) A Steel union chooses $L_S$ to maximize the total wage bill $w_S L_S$. Find $L_S$, $L_C$ and the two wages. (c) What would a Clothing union achieve? (d) Who gains and who loses from (b)?
13. **(Application, beyond the course)** A monopsonist has $MRP_L = 57 - L$ for total labor $L = L_1 + L_2$ and hires two groups of workers. Group 1 supplies at $w_1 = 2L_1$; group 2 supplies at $w_2 = 12 + L_2$. (a) If the firm may pay each group a different wage, find $L_1$, $L_2$, $w_1$, $w_2$ and check that marginal expenditure is the same in each group. (b) Compute the supply elasticity of each group at the optimum and relate it to the wage. (c) If the firm must pay one wage to both groups, find employment, the wage and employers' surplus. (d) Compare employers' surplus in (a) and (c).
14. **(Application)** (Bilateral monopoly.) Take the lecture's company town ($MRP = 60 - L$, $w = 2L$). A union and the monopsony employer bargain over the wage. (a) What range of wages does the textbook's analysis suggest for 12 workers? (b) Compute the employer's surplus at \$48 for 12 workers and the wage at which it would be zero. (c) If the union secures a wage of \$40 and the employer then chooses employment freely, what happens? How many workers want to work, and how many does the employer hire? (d) What if the wage were \$48?
15. **(Concept)** (a) Explain why a negative correlation between the minimum wage and employment over time does not show that the minimum wage destroys jobs. (b) Two states have similar restaurants. State A raises its minimum wage, State B does not. Average employment per restaurant moves from 20.0 to 20.5 in A and from 23.0 to 21.5 in B (illustrative numbers). Compute the change in A relative to B and say what has to be true of the two states for this to estimate the effect of the minimum wage. (c) Suppose the estimate is positive. List two explanations, only one of which is monopsony.
16. **(Computation and application)** Use the interactive of Section 14.7 (or the formulas) with $MRP_L = 36 - L/2$ and supply $w = 6 + L/4$. (a) Find the competitive and the monopsony outcomes, the supply elasticity at the monopsony point and the markdown. (b) Find the highest minimum wage that does not reduce employment below the monopsony level. (c) Now make supply flatter, $w = 6 + L/10$: find the new monopsony outcome, elasticity, markdown and competitive outcome, and explain the direction of the changes.

### Solutions

> **Solution 14.1**
>
> (a) $MP_L$ is the extra *output* from one more unit of labor, in units of the good. $MRP_L = MR \cdot MP_L$ is the extra *revenue*, in dollars: the extra units times what the firm earns on each extra unit. $VMP_L = P \cdot MP_L$ values the extra units at the market price.
>
> (b) $MRP_L = VMP_L$ when $MR = P$, which holds for a price taker in the product market. For a firm with market power $MR < P$, so $MRP_L < VMP_L$ (Example 14.2: \$40 against \$120).
>
> (c) With the wage as marginal cost, a worker who adds \$12 to revenue and costs \$10 raises profit by \$2: hire more. A worker adding \$8 and costing \$10 lowers profit by \$2: hire fewer. The rule is to hire up to the point where $MRP_L = w$.
>
> (d) Profit is $\pi(L) = R(q(L)) - wL - \text{fixed}$, with $\pi' = MRP_L - w$ and $\pi'' = MRP_L'$. For a maximum we need $\pi'' < 0$, that is, $MRP_L$ falling. In a rising part, a worker who covers her wage is followed by one who adds even more, so stopping there cannot be optimal.

> **Solution 14.2**
>
> (a) $MP_L = 18 \cdot \tfrac12 L^{-1/2} = 9/\sqrt{L}$, so $VMP_L = 5 \times 9/\sqrt{L} = 45/\sqrt{L}$.
>
> (b) $45/\sqrt{L} = 9$ gives $\sqrt{L} = 5$, $L = 25$. Output $q = 18 \times 5 = 90$, revenue $5 \times 90 = 450$, wage bill $9 \times 25 = 225$. Net revenue is $90\sqrt{L} - 9L$: it equals $450 - 225 = 225$ at $L = 25$, about $90 \times 4.899 - 216 = 224.9$ at 24 and about $90 \times 5.099 - 234 = 224.9$ at 26. So 25 is best.
>
> (c) $45/\sqrt{L} = w$ gives $L^D(w) = (45/w)^2$. At $w = 15$: $L = 3^2 = 9$, $q = 18 \times 3 = 54$, revenue $5 \times 54 = 270$, wage bill $15 \times 9 = 135$. Since $L^D = 2025\,w^{-2}$, the elasticity is $d \ln L/d \ln w = -2$ at every wage.

> **Solution 14.3**
>
> (a) With $q = 4L$: $P = 80 - 2L$ and revenue $R = (80 - 2L)(4L) = 320L - 8L^2$, so $MRP_L = 320 - 16L$. Equal to the wage: $320 - 16L = 48$, $L = 17$. Then $q = 68$ and $P = 80 - 34 = \$46$. Check by the product rule: $MR = 80 - q = 12$ and $MR \cdot MP_L = 12 \times 4 = 48$ ✓.
>
> (b) $VMP_L = P \cdot MP_L = 46 \times 4 = 184$, almost four times the wage. The firm does not stop where an extra worker would add \$184 of value for buyers, because selling the extra output would lower the price on every unit.
>
> (c) A competitive industry sets $P = MC = w/MP_L = 48/4 = 12$, so $q = 2(80 - 12) = 136$ and $L = 136/4 = 34$: twice the monopolist's 17.

> **Solution 14.4**
>
> (a) With $q = c\sqrt{L}$, $c = 12$, we have $MP_L = c/(2\sqrt{L})$ and $P \cdot MP_L = w$ gives $\sqrt{L} = Pc/(2w)$, so $L = P^2 c^2/(4w^2) = 144P^2/(4w^2)$. Each firm produces $q = 12\sqrt{L} = 12 \cdot 12P/(2w) = 72P/w$. Industry output is $25 \times 72P/w = 1800P/w$. Setting it equal to $18{,}000/P$: $P^2 = 10w$. At $w = 9$: $P^2 = 90$, $P \approx \$9.49$. Employment is $L = 144 \times 90/(4 \times 81) = 12{,}960/324 = 40$ per firm.
>
> (b) At $w = 12$ with the price held at $P^2 = 90$: $L = 144 \times 90/(4 \times 144) = 22.5$, a fall of $17.5/40 = 43.75\%$. With the price adjusting, $P^2 = 120$ and $L = 144 \times 120/(4 \times 144) = 30$, a fall of 25%. (Equivalently $L = 18{,}000/(2 \times 25 \times w) = 360/w$: 40 at $w = 9$, 30 at $w = 12$.) The market's demand for labor is much less responsive than the fixed-price curve of a single firm, since the rising price of the product cushions the fall.

> **Solution 14.5**
>
> (a) Long-run conditions give (Example 14.4, general form) $L = P^4/(32\,r\,w^3) = 4096/(32 \times 0.5 \times 1) = 256$, and $K = wL/(2r) = 1 \times 256/1 = 256$. Output $q = 256^{1/4} \times 256^{1/2} = 4 \times 16 = 64$.
>
> (b) *Short run* ($K = 256$): $L = P^2\sqrt{K}/(4w^2) = 64 \times 16/(4 \times 4) = 64$. *Long run* ($w = 2$): $L = 4096/(32 \times 0.5 \times 8) = 32$, and $K = 2 \times 32/1 = 64$.
>
> (c) Short-run change: $64/256 - 1 = -75\%$. Long-run change: $32/256 - 1 = -87.5\%$. The elasticities are $-2$ (short run, since $L \propto w^{-2}$) and $-3$ (long run, $L \propto w^{-3}$): more margins to adjust, more elasticity.

> **Solution 14.6**
>
> (a) $MP_K = \tfrac14 K^{-3/4} L^{1/2}$. At $K = 16$, $L = 16$: $\tfrac14 \times \tfrac18 \times 4 = \tfrac18$, so $P \cdot MP_K = 16/8 = 2 = r$ ✓.
>
> (b) $P \cdot MP_K = 16 \times \tfrac14 K^{-3/4} \times 4 = 16K^{-3/4} = 1$ gives $K^{3/4} = 16$, $K = 16^{4/3} = 32 \cdot 2^{1/3} \approx 40.3$.
>
> (c) Short-run labor demand with this capital: $L = P^2\sqrt{K}/(4w^2) = 256\sqrt{40.3}/(4 \times 16) = 4\sqrt{40.3} \approx 25.4$, against 16 before. The cheaper capital raised the marginal product of labor, shifting labor demand out.
>
> (d) With both inputs free at $w = 4$, $r = 1$: $L = P^4/(32\,r\,w^3) = 65536/(32 \times 64) = 32$ and $K = wL/(2r) = 4 \times 32/2 = 64$.
>
> Check both conditions at $(L, K) = (32, 64)$. Here $64^{1/4} = 2\sqrt2$ and $\sqrt{32} = 4\sqrt2$, so $MP_L = \tfrac12 \times 2\sqrt2/(4\sqrt2) = \tfrac14$ and $P \cdot MP_L = 4 = w$ ✓. Also $64^{-3/4} = 1/(16\sqrt2)$, so $MP_K = \tfrac14 \times 4\sqrt2/(16\sqrt2) = \tfrac1{16}$ and $P \cdot MP_K = 1 = r$ ✓.
>
> Capital quadruples (16 to 64) and labor doubles (16 to 32): a cheaper input expands both, because in this technology labor and capital are complements and the output expansion is large. The path is gradual: with labor held at 16 the firm wants about 40.3 units of capital; with that capital it wants about 25.4 workers; the process continues until $(32, 64)$.

> **Solution 14.7**
>
> (a) $84 - L = 3L$ gives $L = 21$, $w = 63$.
>
> (b) $TE = 3L^2$, $ME = 6L$. $6L = 84 - L$ gives $L = 12$, and $w = 3 \times 12 = 36$. $MRP_L = 72$, so the markdown is $(72 - 36)/36 = 1$ (100%). Supply elasticity: $L = w/3$, so $(dL/dw)(w/L) = \tfrac13 \times 36/12 = 1$ ✓, and $1/\varepsilon = 1$ ✓. The deadweight loss is $\tfrac12 (21 - 12)(72 - 36) = \tfrac12 \times 9 \times 36 = 162$.
>
> (c) The competitive wage, \$63: employment is $\min\{L^S(63), L^D(63)\} = \min\{21, 21\} = 21$.
>
> (d) At \$50: $L^S = 50/3 \approx 16.7$, $L^D = 84 - 50 = 34$. Supply is the short side: employment is $50/3 \approx 16.7$ at wage \$50. (Check: just beyond the kink $ME = 6 \times 16.7 = 100 > MRP_L = 84 - 16.7 = 67.3$, so no more workers are hired.)
>
> (e) Employment is $\min\{L^S, L^D\}$ and $L^D(\bar w) = 84 - \bar w \ge 12$ requires $\bar w \le 72$: the minimum wage equals the marginal revenue product at the monopsony employment. Above \$72 employment falls below 12.

> **Solution 14.8**
>
> (a) $ME = d[w(L)L]/dL = w + L\,w'(L)$ by the product rule. Since $w' = dw/dL = 1/(dL/dw)$, $L\,w' = L/(dL/dw)$. Multiply the numerator and denominator by $w/L$: $L/(dL/dw) = w\big/\big[(dL/dw)(w/L)\big] = w/\varepsilon$. So $ME = w(1 + 1/\varepsilon)$.
>
> (b) $MRP_L = ME = w(1 + 1/\varepsilon) = w(\varepsilon + 1)/\varepsilon$, hence $w = \varepsilon\, MRP_L/(1 + \varepsilon)$, and equivalently $(MRP_L - w)/w = 1/\varepsilon$.
>
> (c) $w = \tfrac34 \times 24 = \$18$.
>
> (d) In Example 14.6, $\varepsilon = 1$, so $w = \tfrac12 \times 48 = 24$ ✓.
>
> (e) As $\varepsilon \to \infty$, $\varepsilon/(1 + \varepsilon) \to 1$: the wage tends to $MRP_L$ and $ME \to w$, the competitive hiring rule.

> **Solution 14.9**
>
> (a) $120 - 2w = 8w$ gives $w = 12$, $L = 96$.
>
> (b) At \$14 firms demand $120 - 28 = 92$; workers supply $8 \times 14 = 112$. Employment is 92 and unemployment $112 - 92 = 20$.
>
> (c) Inverse supply $w = L/8$, so $TE = L^2/8$ and $ME = L/4$. Inverse demand $w = 60 - L/2$. $L/4 = 60 - L/2$ gives $L = 80$, and $w = 80/8 = \$10$.
>
> (d) For $L \le 112$ (where supply is at most \$14) $ME = 14$; $14 = 60 - L/2$ gives $L = 92$, which is below 112, so it is consistent; $w = 14$. (The next unit of labor beyond 112 would have $ME = 112/4 = 28$.)
>
> (e) In (b) employment falls from 96 to 92: firms will not pay more for labor than it is worth. In (d) employment rises from 80 to 92, the monopsonist hires more because the minimum wage removes its incentive to keep employment down to hold wages down (the official solution's explanation).
>
> (f) Employment is $\min\{8\bar w, 120 - 2\bar w\}$ for $\bar w > 10$. It is at least 80 when $120 - 2\bar w \ge 80$, i.e. $\bar w \le 20$, and $8\bar w \ge 80$ for $\bar w \ge 10$. So any minimum wage from \$10 to \$20 gives employment of at least 80. It peaks at 96 at $\bar w = 12$.
>
> (g) (Workers' surplus under a floor assumes the jobs go to the workers with the lowest reservation wages; random rationing would lower it.) *Competition, no floor:* employers $\tfrac12 \times 96 \times (60 - 12) = 2304$; workers $\tfrac12 \times 96 \times 12 = 576$; total 2880. *Competition, \$14 floor* ($L = 92$): employers $60 \times 92 - 92^2/4 - 14 \times 92 = 5520 - 2116 - 1288 = 2116$; workers $14 \times 92 - 92^2/16 = 1288 - 529 = 759$; total 2875, deadweight loss 5. *Monopsony, no floor* ($L = 80$, $w = 10$): employers $60 \times 80 - 80^2/4 - 800 = 4800 - 1600 - 800 = 2400$; workers $800 - 80^2/16 = 400$; total 2800, loss 80. *Monopsony with the \$14 floor:* the same as the competitive floor case: 2116 and 759. Floor 14 in the monopsony: workers gain $759 - 400 = 359$, employers lose $2400 - 2116 = 284$, net $+75 = 2875 - 2800$.

> **Solution 14.10**
>
> (a) True. Without the guarantee, the output price falls as farms expand and rises as they contract, which cushions the response of labor demand. With the guarantee the price is pinned, so each farm moves along its *conditional* (fixed-price) labor demand curve, which is more elastic (Example 14.3).
>
> (b) True. A monopsonist's wage is below its $MRP_L$, and a floor slightly above the wage makes it move up along the supply curve (Section 14.7 and Exercise 11). If the town had many competing employers the wage would be the competitive wage and a raise above it would *reduce* employment, as a binding floor does in any competitive market.
>
> (c) False. A floor raises employment only up to a limit. In set M (monopsony employment 36 at \$9) a floor of \$24 gives employment $L^D(24) = 72 - 48 = 24$, below 36. The floor must be below about \$18 here.
>
> (d) False. Competitive explanations also fit: with a floor of \$10 in competitive set M, employment stays at 48 because \$10 is below the \$12 equilibrium wage and does not bind. A floor can also raise employment while demand for the product rises at the same time. Monopsony is one explanation, not the only one.

> **Solution 14.11**
>
> Write $R(L) = \int_0^L MRP$, so profit without a floor is $\pi(L) = R(L) - w(L)L$, and $L_m > 0$ maximizes it. The first-order condition is $MRP(L_m) = w_m + L_m w'(L_m)$. Since $L_m > 0$ and $w'(L_m) > 0$, we get $MRP(L_m) > w_m$. Put $\delta = MRP(L_m) - w_m > 0$ and take any $\bar w$ with $w_m < \bar w < w_m + \delta$, so $MRP(L_m) > \bar w$.
>
> *The cost of labor under the floor.* To employ $L$ workers the firm must pay each of them $\max\{\bar w, w(L)\}$. Let $S = w^{-1}(\bar w)$ be the number who supply at $\bar w$. Because $w$ is increasing, $S > L_m$, and the cost is $\bar w L$ for $L \le S$ (the old schedule $w(L)L$ for $L \ge S$). So profit under the floor is $\bar\pi(L) = R(L) - \bar w L$ for $L \le S$.
>
> *Profit rises on $[0, L_m]$ and a little beyond.* For $L \le S$, $\bar\pi'(L) = MRP(L) - \bar w$. For $L \le L_m$, $MRP$ is decreasing, so $MRP(L) \ge MRP(L_m) > \bar w$. By continuity of $MRP$ there is an $\eta > 0$ with $MRP > \bar w$ on $[L_m, L_m + \eta]$. Let $L_1 = \min\{S, L_m + \eta\} > L_m$. Then $\bar\pi$ is strictly increasing on $[0, L_1]$, so $\bar\pi(L) \le \bar\pi(L_m) < \bar\pi(L_1)$ for every $L \le L_m$.
>
> Hence no $L \le L_m$ can be a profit-maximizing employment under the floor: every maximizer exceeds $L_m$. (We did not need to know which of supply or demand is the "short side": that rule is the answer for the linear curves of Section 14.7, whereas this argument holds for any curves satisfying the hypotheses.) ∎
>
> *Illustration.* For $MRP = 60 - L$, $w = 2L$: $L_m = 12$, $w_m = 24$, $MRP(L_m) = 48$, so any $\delta$ up to 24 works for the demand part. At $\bar w = 24.5$: $S = 24.5/2 = 12.25 > 12$ and $MRP(12.25) = 47.75 > 24.5$, so the firm hires $S(24.5) = 12.25$ workers.

> **Solution 14.12**
>
> (a) Free movement equalizes wages, which in Clothing is $MRP = 1$. Steel: $24L_S^{-1/2} - 3 = 1$ gives $L_S^{-1/2} = 1/6$, $L_S = 36$, so $L_C = 14$. Both wages are 1.
>
> (b) The union maximizes $W(L_S) = L_S(24L_S^{-1/2} - 3) = 24L_S^{1/2} - 3L_S$. $W' = 12L_S^{-1/2} - 3 = 0$ gives $L_S^{1/2} = 4$, $L_S = 16$; $W'' = -6L_S^{-3/2} < 0$ so it is a maximum. Then $L_C = 34$, $w_S = 24/4 - 3 = 3$, $w_C = 1$.
>
> (c) Nothing: Clothing firms face a perfectly elastic demand for labor at $MRP = 1$, so any wage above 1 leaves no jobs.
>
> (d) Output in Steel is the integral of the marginal product (price 1): $48\sqrt{L_S} - 3L_S$, which is $288 - 108 = 180$ at $L_S = 36$ and $192 - 48 = 144$ at $L_S = 16$. Clothing output equals employment, 14 then 34. Total output falls from $180 + 14 = 194$ to $144 + 34 = 178$.
>
> Workers as a group gain: total pay rises from $50 \times 1 = 50$ to $16 \times 3 + 34 \times 1 = 82$, a gain of 32 (the 16 who keep Steel jobs gain 2 each; the 20 who move to Clothing earn 1, as before). Steel firms lose: revenue beyond wages falls from $180 - 36 = 144$ to $144 - 48 = 96$, a loss of 48. Clothing firms earn nothing beyond wages in either case. The net effect is $32 - 48 = -16$, exactly the fall in output.

> **Solution 14.13**
>
> (a) Equal marginal expenditure: $ME_1 = 4L_1$, $ME_2 = 12 + 2L_2$, and both must equal $MRP = 57 - L_1 - L_2$. From $4L_1 = 12 + 2L_2$: $L_2 = 2L_1 - 6$. From $4L_1 = 57 - L_1 - (2L_1 - 6)$: $7L_1 = 63$, $L_1 = 9$, $L_2 = 12$, $L = 21$. Wages: $w_1 = 18$, $w_2 = 24$. Check: $ME_1 = 36$, $ME_2 = 12 + 24 = 36$, $MRP = 57 - 21 = 36$ ✓.
>
> (b) Group 1: $dL_1/dw = 1/2$, $w/L = 18/9 = 2$, so $\varepsilon_1 = 1$. Group 2: $dL_2/dw = 1$, $w/L = 24/12 = 2$, so $\varepsilon_2 = 2$. The firm pays the less elastic group less: markdowns $1/\varepsilon_1 = 100\%$ and $1/\varepsilon_2 = 50\%$ ($36/18 = 2$, $36/24 = 1.5$).
>
> (c) With one wage $w \ge 12$, $L = w/2 + (w - 12) = 1.5w - 12$, so $w = (2L + 24)/3$, $TE = (2L^2 + 24L)/3$, $ME = (4L + 24)/3$. Set equal to $57 - L$: $4L + 24 = 171 - 3L$, $L = 21$ and $w = 22$. (Group 1 supplies 11, group 2 supplies 10.) Employers' surplus: $57 \times 21 - 21^2/2 - 22 \times 21 = 1197 - 220.5 - 462 = 514.5$.
>
> (d) With discrimination the wage bill is $18 \times 9 + 24 \times 12 = 450$ and employers' surplus is $1197 - 220.5 - 450 = 526.5$, which is 12 more. (Employment is the same here because supply is linear; in general it differs.) A firm that can separate the groups does at least as well. In practice the lecture's barriers (fairness norms, law, administrative cost) limit how far it can go.

> **Solution 14.14**
>
> (a) The monopsonist wants $w_m = \$24$ for 12 workers. The union wants the highest wage at which the employer would still not want fewer than 12: $MRP(12) = \$48$. The wage is indeterminate between \$24 and \$48.
>
> (b) At \$48: employers' surplus $= \int_0^{12}(60 - L)\,dL - 48 \times 12 = 648 - 576 = 72$. It reaches zero at the average value of 12 workers, $648/12 = \$54$.
>
> (c) At \$40, firms facing a given wage and free to choose employment hire where $MRP = 40$: $60 - L = 40$, $L = 20$; supply at \$40 is $L = 40/2 = 20$. The market clears at 20: the competitive, efficient outcome. The wage floor removes the poisoning effect, just like a minimum wage.
>
> (d) At \$48 the employer hires only $60 - 48 = 12$ while 24 workers want to work. Employment is 12 (the monopsony level) at a higher wage, and half of those willing to work are unemployed. So a wage above the competitive level reduces employment relative to the efficient level, although not below the monopsony level.

> **Solution 14.15**
>
> (a) Governments tend to raise the minimum wage during recessions, when employment is falling for other reasons. The two series then move together even if the wage has no causal effect; this is correlation without causation. Legislators respond to the economy, so the minimum wage is not exogenous.
>
> (b) Change in A: $20.5 - 20.0 = +0.5$. Change in B: $21.5 - 23.0 = -1.5$. Relative to B, A's employment rose by $0.5 - (-1.5) = 2.0$ per restaurant. (Beyond the course: this is a difference-in-differences estimate.) It estimates the effect only if, absent the minimum wage change, employment in A would have moved like employment in B: the states face the same shocks and are otherwise similar. The numbers are illustrative, not data from the studies.
>
> (c) (i) Monopsony power, so that the floor moved employment toward the competitive level. (ii) The increase was small or did not bind for most restaurants, and other forces (a local demand increase) account for the change; or the effect on hours or prices differs from the effect on headcount. Either shows that a positive estimate alone cannot identify monopsony.

> **Solution 14.16**
>
> (a) *Competition:* $36 - L/2 = 6 + L/4$ gives $30 = 0.75L$, $L = 40$, $w = 6 + 10 = 16$. *Monopsony:* $TE = 6L + L^2/4$, $ME = 6 + L/2$. $6 + L/2 = 36 - L/2$ gives $L = 30$, $w = 6 + 7.5 = 13.5$. $MRP(30) = 21 = ME = 6 + 15$ ✓. Elasticity: $dL/dw = 4$, $w/L = 13.5/30$, so $\varepsilon = 1.8$; the markdown is $(21 - 13.5)/13.5 = 5/9 \approx 0.556 = 1/\varepsilon$ ✓.
>
> (b) Employment is $\min\{S, D\}$ and $D(\bar w) = 2(36 - \bar w) \ge 30$ requires $\bar w \le 21$, the marginal revenue product at employment 30. The best minimum wage is the competitive \$16 (employment 40).
>
> (c) With $w = 6 + L/10$: competition $36 - L/2 = 6 + L/10$, $L = 50$, $w = 11$. Monopsony: $ME = 6 + L/5 = 36 - L/2$, $0.7L = 30$, $L = 300/7 \approx 42.9$, $w = 6 + 30/7 = 72/7 \approx 10.29$, $MRP = 36 - 150/7 = 102/7 \approx 14.57$. Elasticity $\varepsilon = w/(sL) = (72/7)/(30/7) = 2.4$, markdown $(102/7 - 72/7)/(72/7) = 30/72 = 5/12 \approx 0.417 = 1/\varepsilon$ ✓. A flatter supply curve (workers more responsive to the wage) means a larger elasticity, a smaller markdown, monopsony employment closer to the competitive level (42.9 against 50, instead of 30 against 40, a smaller relative shortfall), and a smaller room for a minimum wage to improve things.

## 14.10 Summary

A firm's demand for labor is derived from the demand for what labor produces. A firm that takes the wage as given hires until the marginal revenue product of labor equals the wage, $MRP_L = MR \cdot MP_L = w$, which is the same marginal reasoning as $MR = MC$ in the output market. The demand curve is the falling part of $MRP_L$. It shifts when the output price, the marginal product of labor (technology, capital) or the number of firms changes. The market demand for labor is less elastic than the sum of fixed-price firm curves because the product price adjusts; long-run labor demand is more elastic than short-run labor demand because capital can be substituted. The same logic gives the demand for capital, $MRP_K = r$.

In a competitive labor market the wage is where market supply and demand cross, and every worker is paid the marginal revenue product of the last worker hired. An employer with monopsony power, arising from barriers to exit or from workers' lack of alternatives, faces an upward-sloping supply curve: it has to pay one wage to all, so marginal expenditure exceeds the wage, $ME = w(1 + 1/\varepsilon)$. It hires where $ME = MRP_L$ and pays the wage on the supply curve, so it employs too few workers at too low a wage. The size of the markdown is $1/\varepsilon$, set by the elasticity of labor supply.

A minimum wage in a competitive market lowers employment above the equilibrium wage. In a monopsony a minimum wage above the monopsony wage removes the poisoning effect and raises employment as long as it is set well: employment is $\min\{L^S(\bar w), L^D(\bar w)\}$, peaking at the competitive wage. Whether the real world looks like the second case is an empirical question, and causal evidence needs more than a correlation over time. Unions act as monopoly sellers of labor; against a monopsony they create bilateral monopoly, where the wage is indeterminate.

- Hiring rule: $MRP_L = w$ for a wage taker; $MRP_L = ME$ for a monopsonist.
- $ME = w + L\,dw/dL = w(1 + 1/\varepsilon)$ and $w = \dfrac{\varepsilon}{1+\varepsilon} MRP_L$.
- Monopsony employment and wage are below the competitive levels; deadweight loss is the triangle between $MRP_L$ and supply.
- Minimum wage: competition, employment falls above the equilibrium wage; monopsony, employment rises up to the competitive wage and stays above its unregulated level up to $MRP_L$ at the monopsony employment.
- A negative correlation between the minimum wage and employment may reflect when the minimum wage is raised; natural experiments compare places that did and did not raise it.
- Union and bilateral monopoly: the union's gains depend on the elasticity of labor demand it faces; with monopsony the wage is indeterminate.

## Sources

Course materials (MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/):

- Lecture 18, Factor Markets: video transcript and figure handout (Figures 18-1 to 18-4: a firm's labor input, labor inputs for a monopsony, minimum wage in a monopsony, a labor-decreasing minimum wage in a monopsony). Source of the competitive and monopsonistic labor-market analysis, wage discrimination, the minimum wage, the empirical discussion and the closing remarks on unions.
- Problem Set 8, Question 3, and its solution (competitive labor market and monopsony with a minimum wage); Exercise 9 is adapted from it, and Section 14.7 follows its logic with different numbers.
- Midterm 3 (2007), Question 1(c) and (d) and Question 5, with solutions (price guarantee and labor demand, a monopsony with a small wage increase, a union in a two-sector economy); Exercises 10 and 12 are adapted from them.
- Final exam review notes, Lecture 18 section (marginal revenue product, long-run versus short-run elasticity, monopsony and the minimum wage).

All numbers in the worked examples and exercises are the author's own, except those stated in the lecture (the company-town example of Example 14.6 and Exercise 14) and those of Problem Set 8 in Exercise 9.

Supplementary reading (the course's assigned textbook, not part of the lectures): Rittenberg and Tregarthen, *Principles of Microeconomics*, Chapter 12 (Wages and Employment in Perfect Competition: marginal revenue product, marginal factor cost, factor demand) and Chapter 14 (Imperfectly Competitive Markets for Factors of Production: monopsony, the minimum wage and monopsony, the Card and Krueger controversy, unions and bilateral monopoly).

Beyond the course (marked in the text): the supply-elasticity form of the monopsony markdown as a general formula, the two-group wage-discrimination exercise, the strict break-even wage in bilateral monopoly, the efficient-bargain remark, the surplus accounting under monopsony with a minimum wage, and the difference-in-differences calculation.
