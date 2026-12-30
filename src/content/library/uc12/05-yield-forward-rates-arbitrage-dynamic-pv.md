## 5.1 A university that lives forever: the annual budget

A university announces that a ten-year program of building repairs will cost an extra \$100 million a year, and that the money must come out of a budget of about \$1 billion. Many costs (heating, lighting, salaries already contracted) cannot be cut quickly, so the cuts would have to fall on the rest: the administration in this story concluded that the cuttable part of the budget had to shrink by 15 percent. Is that the right size of cut?

Lecture 8 of ECON 251 tells this as a true episode from Yale in the late 1990s and uses it to show that Irving Fisher's budget set (Chapter 3) is not a classroom abstraction. The lecturer, who says he presented the faculty committee's report, argues that the 15 percent figure came from a mistake of thinking, not of arithmetic. Our job in this section is to rebuild the correct calculation from scratch.

### The annual budget is a fiction

Why should an institution balance its books every year? Why not every month, or every day? Nobody expects a university to take in more than it spends on each particular day: an electrician is called for an emergency, tuition arrives in September. Fisher's budget set says that what must balance is the *present value* of all spending against the present value of all revenue over the whole life of the institution. If the institution lives forever, that is an infinite sum, and any one year is just one term of it.

Two things follow. First, a one-time or temporary shock should be shared over *all* the years, not absorbed by the people who happen to be there when it strikes. The lecturer's own comparison: if you must spend an extra \$100,000 on a single day, you do not lay off your faculty for a day. Second, the correct size of the permanent adjustment can be computed, and it is much smaller than the shock.

### The calculation

Let the shock be a stream of extra costs whose present value is $L$ (the *present value loss*). Suppose the university wants to cover it by a permanent reduction $x$ in annual spending, the same real amount every year forever, starting next year. That reduction is a perpetuity, and a perpetuity paying $x$ forever at a real interest rate $r$ has present value $x/r$ (Chapter 4). For the reduction to make up the loss exactly,

$$
\frac{x}{r} = L \qquad\Longrightarrow\qquad x = r\,L .
$$

This is the answer to a student's question in the lecture ("why multiply the present value by the interest rate?"): $rL$ is the interest on a fund of size $L$. If you had $L$ in the bank and threw away only its interest each year, you would never touch the principal, and that is exactly what a permanent cut of $rL$ does to the loss.

For a loss that is a level payment of $C$ for $N$ years, the present value is $L = C\,\dfrac{1 - (1+r)^{-N}}{r}$, so the permanent cut is

$$
x = rL = C\left(1 - \frac{1}{(1+r)^{N}}\right).
$$

The cut is the shock $C$ multiplied by a number between 0 and 1. It is below $C$ because the loss lasts for only $N$ years while the cut lasts forever.

> **Worked example 5.1: the \$100 million maintenance program**
>
> The shock is \$100 million a year for 10 years. The white paper in the lecture discounted at a real rate of $r = 5\%$.
>
> Present value: $L = 100\cdot\dfrac{1 - 1.05^{-10}}{0.05}$. Since $1.05^{10} = 1.628895$, $1.05^{-10} = 0.613913$, so $L = 100\cdot 0.386087/0.05 = 772.17$ million dollars. A quick mental check, as the lecturer does: money doubles in about $72/5 \approx 14$ years at 5 percent, so a perpetuity of \$100 million a year (worth \$2 billion) loses about half its value if cut after 14 years, and 10 years is less than 14, so $L$ must be a bit under \$1 billion. It is.
>
> Permanent cut: $x = 0.05\times 772.17 = 38.61$ million dollars a year, which is the same as $100\,(1 - 0.613913) = 38.61$. This is about 38 percent of the \$100 million, not 100 percent.
>
> The answer depends on the interest rate: at $r = 3\%$ the present value is $L = 853.02$ million, yet $x = 0.03\times 853.02 = 25.59$ million, a *smaller* cut. A lower rate makes the loss look bigger but makes each dollar of permanent cut worth more, and the second effect wins.

| Real rate $r$ | $L$ (millions) | Permanent cut $x = rL$ (millions) | $x$ as a share of the \$100M |
|---|---|---|---|
| 3% | 853.02 | 25.59 | 25.6% |
| 5% | 772.17 | 38.61 | 38.6% |

### Real versus nominal: look through the veil

The white paper said "\$100 million a year" and never mentioned inflation. In the lecture, existing Yale contracts assumed 4 percent inflation, and the \$100 million was a *nominal* sum fixed in dollars. Fisher's lesson is to compare like with like: either deflate the cash flows and discount at the real rate, or leave them nominal and discount at the nominal rate. Chapter 4 gives the exact relation: $1 + i = (1 + r)(1 + g)$, with $i$ the nominal rate, $r$ the real rate and $g$ the inflation rate.

With $r = 5\%$ and $g = 4\%$, $1 + i = 1.05\times 1.04 = 1.092$, so the nominal rate is 9.2 percent. The lecturer rounds this to 9 percent ("a tiny bit over 9 percent") and gets a present value loss of about \$641 million. At exactly 9 percent the loss is $100\,(1 - 1.09^{-10})/0.09 = 641.77$ million, and at the exact 9.2 percent it is 636.15 million.

The loss is now smaller because later nominal dollars are worth less. The permanent *real* cut is still $r$ times the loss (the cut is a real perpetuity, discounted at the real rate): $0.05\times 641.77 = 32.09$ million (lecture: "32 million"), or $0.05\times 636.15 = 31.81$ million at the exact nominal rate. The committee in the story recommended a faculty cut of 6 percent in place of 15 percent, and the lecturer reports that the later president cut 6 percent and no more.

### The endowment shock and a warning

The same logic answers a later question the lecturer poses: the endowment fell from about \$23 billion to \$17 billion, a loss of \$6 billion. By $x = rL$ at 5 percent, the permanent cut is $0.05\times 6000 = 300$ million dollars a year. Against a budget "well over 2 billion" that is about 15 percent (a little less, since $300/2000 = 15\%$ and the budget is above 2 billion). A student in the lecture guessed 30 percent, the rough fraction of the endowment that was lost ($6/23 \approx 26\%$, "30 percent got lost" in the lecturer's words). It is not 30 percent, because the endowment is only part of the institution's income: tuition and other income are unaffected.

> **Warning: what the calculation assumes**
>
> The formula $x = rL$ treats the loss as certain and permanent. A student asks whether the loss might be temporary (stock prices might recover), and the lecturer agrees that Yale must adjust gradually, because firing people and then rehiring them two years later is impossible. That requires a model of uncertainty, which this course develops later. The formula is the right *starting point*, not the whole policy. It also assumes that the maintenance really is a one-off: the lecturer notes that if rebuilding recurs every few decades the permanent cut must be larger (Exercise 2).

<!-- visual:f5-1 -->

Figure f5-1 plots, for the \$100 million, 10-year shock, the permanent cut $x(r) = 100\,(1 - (1+r)^{-10})$ against the real rate $r$. Notice that it starts at zero and rises towards 100 as $r$ grows; the two dots mark the 3 percent and 5 percent cases of the table. The picture makes the point of the example visible: a permanent adjustment is always smaller than the temporary shock.

## 5.2 Yield: one number for an investment

### The real problem: how good was the fund?

How well has an investment done? For a bond held to maturity this is easy: the lender gets the stated coupons. For a fund that takes money in and pays money out in different amounts in different years, it is not. Consider a tiny hedge fund (our own numbers; the lecture builds a five-year example in the same spirit).

- Year 1: investor A deposits \$100. The fund earns +50% and holds \$150.
- Start of year 2: investor B deposits \$1,000. The fund holds \$1,150 and earns −10%, so it holds \$1,035.
- End of year 2: both withdraw. A takes \$135 (her 150 times 0.9) and B takes \$900, a total of \$1,035.

Hedge funds often quote the geometric average of the yearly returns, as a student in the lecture proposes: $\sqrt{1.5\times 0.9} - 1 = 16.19\%$ per year. This is the return of an investor who put one dollar in on day one and never touched it. But that is not what most of the money did. Almost all the money (\$1,000 of the \$1,100 deposited) arrived just before the bad year. Between them the investors put in \$1,100 and took out \$1,035: a *loss*, which a 16 percent average return does not show. The lecturer's point is that years in which the fund had a lot of money should count more: a fund that made a large return on very little money and a modest return on a gigantic amount has not done as well as the plain average says.

### Definition: yield (internal rate of return)

Look at the fund as a single stream of net cash flows, ignoring who owns what. Let $C_t$ be the net cash flow *to the investors* at date $t = 0, 1, \ldots, T$, negative for money paid in and positive for money paid out. The **yield**, also called the **internal rate of return** or **yield to maturity**, is a number $y > -1$ such that discounting every cash flow at $y$ gives present value zero (for a general stream there may be no such number, exactly one, or several; we come back to this below):

$$
\sum_{t=0}^{T} \frac{C_t}{(1+y)^t} = 0 .
$$

Here $y$ is the rate per period (we use years), $t$ is the date, and $C_t$ is net of inflows and outflows. The idea, in the lecturer's words, is that at the yield the fund behaves like a bank paying a constant rate: no matter when money goes in or out, the present value of the whole story is zero.

For the fund the cash flows are $C_0 = -100$, $C_1 = -1000$, $C_2 = +1035$. Writing $z = 1/(1+y)$ the equation is $-100 - 1000z + 1035z^2 = 0$, a quadratic with positive root

$$
z = \frac{1000 + \sqrt{1000^2 + 4\cdot 1035\cdot 100}}{2\cdot 1035} = \frac{1000 + \sqrt{1\,414\,000}}{2070} = 1.05755 ,
$$

so $y = 1/z - 1 = -5.44\%$. Check: $1000z = 1057.55$ and $1035z^2 = 1157.55$, so $-100 - 1057.55 + 1157.55 = 0$. The dollar-weighted verdict, a loss of 5.44 percent a year, matches the fact that the investors lost money. The geometric average, +16.19 percent, is a time-weighted measure and the two answer different questions.

The lecturer adds an observation: for surviving funds the yield is typically *lower* than the geometric average. He gives two explanations, both suggested by students: it may be easier to earn high returns with a small amount of money, and investors tend to pour money in after a very good year and withdraw after bad ones.

### Yield of a bond, and why it is unique

For a bond, the price $P$ is a payment at date 0 (a negative cash flow $-P$) and the later flows $C_1, \ldots, C_T$ are all positive. The yield $y$ then solves

$$
P = \sum_{t=1}^{T} \frac{C_t}{(1+y)^t} .
$$

> **Theorem 5.1 (a bond has exactly one yield)**
>
> If $C_1, \ldots, C_T \ge 0$ with at least one $C_t > 0$, then for every price $P > 0$ the equation above has exactly one solution $y > -1$.

*Proof.* Let $g(y) = \sum_t C_t (1+y)^{-t}$ for $y > -1$. Each term with $C_t > 0$ is a strictly decreasing continuous function of $y$ (because $1+y > 0$ and increasing it makes the denominator larger), so $g$ is continuous and strictly decreasing. As $y \to -1^{+}$ every such term tends to infinity, so $g \to \infty$; as $y \to \infty$ every term tends to 0, so $g \to 0$. By the intermediate value theorem $g$ takes every value $P \in (0, \infty)$, and by strict monotonicity it takes it only once. ∎

This is the monotonicity argument the lecturer makes for the newspaper yield of a bond with positive payments. In practice $y$ is found numerically by bisection: pick $y_{\text{lo}}$ with $g(y_{\text{lo}}) > P$ and $y_{\text{hi}}$ with $g(y_{\text{hi}}) < P$, then repeatedly replace one end by the midpoint. The lecturer does the same thing with Excel Solver, minimizing the squared difference between the discounted flows and the price.

> **Worked example 5.2: the yield of a premium bond**
>
> A 10-year bond has face 100, pays a coupon of 7 at the end of each year and 107 at the end of year 10, and sells for $P = 105$. What is its yield?
>
> At $y = 7\%$ the bond is worth exactly its face value, 100, because the coupon equals the yield: the lecturer's "obvious" case. At 105 the bond is more expensive, so the yield must be lower than 7 percent. Evaluate $g$ at trial values:
>
> | $y$ | $g(y)$ |
> |---|---|
> | 6.00% | 107.360 |
> | 6.50% | 103.594 |
> | 6.30% | 105.080 |
> | 6.31% | 105.005 |
> | 6.32% | 104.930 |
>
> The price 105 lies between $g(6.31\%)$ and $g(6.32\%)$, and a finer search gives $y = 6.3106\%$.
>
> A student in the lecture suggested dividing the coupon by the price: $7/105 = 6.667\%$. That number is the **current yield**, income divided by price, ignoring that the bond will fall to 100 at maturity. The ordering is current yield (6.667%) above yield (6.311%): the bondholder will lose 5 on the principal, which the current yield ignores.

### When yield misleads

The lecturer ends Lecture 8 and begins Lecture 9 with warnings, and they matter, because "yield" is an everyday word in finance.

**Several yields.** Take the cash flows $C_0 = 1$, $C_1 = -4$, $C_2 = 3$. With $z = 1/(1+y)$ the equation is $1 - 4z + 3z^2 = (1 - z)(1 - 3z) = 0$, so $z = 1$ or $z = 1/3$, that is, $y = 0\%$ or $y = 200\%$. Both give present value zero (at $y = 2$: $1 - 4/3 + 3/9 = 0$). Which is "the" yield? The word has no unique meaning. The same happens in Exercise 5. The bond theorem above does not apply, because the signs of the cash flows change twice. Fisher's way out is not to look for a rate inside the investment but to use the *market's* rates to compute a present value.

**Sensitivity to timing.** If the fund is idle for a long time between two bursts of activity, then at any positive $y$ the later burst is discounted heavily and hardly changes the yield (the lecturer's remark). So a single rate hides an important difference between early and late cash.

**The current-yield trap.** A salesman says: "My bond fund earned a current yield of more than 6 percent last year, and the bank pays only 6 percent." Is that impressive? The following theorem shows it is not.

> **Theorem 5.2 (a premium bond always has a current yield above the market rate)**
>
> A bond has face 100, annual coupon $c \ge 0$ and $N \ge 1$ years to maturity. The market interest rate is a constant $r > 0$ and the bond trades at its present value $P$. If $c > 100\,r$ (a *premium* bond) then the current yield $c/P$ is greater than $r$. If $c < 100\,r$ (a *discount* bond) the current yield is less than $r$.

*Proof.* Let $a = \dfrac{1 - (1+r)^{-N}}{r}$ and $v^N = (1+r)^{-N}$, so $1 - ra = v^N$. A bond with coupon $100r$ is worth exactly 100 at rate $r$: $100 = 100r\,a + 100\,v^N$. The bond with coupon $c$ is worth $P = c\,a + 100\,v^N$. Subtracting,

$$
P - 100 = (c - 100r)\,a .
$$

Because $c \ge 0$, $a > 0$ and $v^N > 0$, the price $P = c\,a + 100\,v^N$ is positive, so we may multiply through by $P$ without reversing an inequality: $c/P > r$ if and only if $c > rP = 100r + r(c - 100r)a$, that is, $(c - 100r)(1 - ra) > 0$, that is, $(c - 100r)\,v^N > 0$. Since $v^N > 0$ this is true exactly when $c > 100\,r$. The same chain of equivalences with the inequality reversed gives the discount case. ∎

The lecturer's intuitive version uses a coupon of 10 and a rate of 5 percent. A coupon twice the interest rate would make an everlasting stream worth twice its face value, 200. A bond of finite life returns only the face value at the end, not twice the face value, so it is worth less than 200. Then $c/P = 10/P$ is more than $10/200 = 5$ percent. The conclusion is the lecturer's: a premium bond can always be advertised with a spectacular current yield "when in fact it's just priced perfectly fairly" (his words, from Lecture 8).

> **Worked example 5.3: a fairly priced bond with an impressive current yield**
>
> Market rate $r = 6\%$. A 5-year bond has face 100 and coupon $c = 8$ (so $c > 100r = 6$). Its fair price is $P = 8\,a + 100\,v^5$ with $a = (1 - 1.06^{-5})/0.06 = 4.212364$ and $v^5 = 0.747258$. So $P = 33.6989 + 74.7258 = 108.4247$. Check with the shortcut: $P - 100 = (8 - 6)\times 4.212364 = 8.4247$.
>
> Current yield: $8/108.4247 = 7.378\%$. That beats the 6 percent rate by more than a full point, although the price was fair and nobody has found an opportunity. Section 5.6 shows where the missing 1.378 points are: the bond's price falls every year.

<!-- visual:f5-2 -->

Figure f5-2 shows the present value of two cash-flow streams as a function of the trial rate $y$. The curve for the bond is a smooth falling curve that crosses the horizontal line at the price exactly once, as Theorem 5.1 promises. The curve for $(1, -4, 3)$ is a parabola in $z = 1/(1+y)$ that crosses zero twice. Look for the two crossings at $y = 0$ and $y = 2$.

## 5.3 From coupon bonds to zero-coupon prices

### The real problem: the market quotes the wrong numbers

Chapter 4 ended with Fisher's recipe: the value of any sure stream of future dollars is $\sum_t \pi_t C_t$, where $\pi_t$ is today's price of one dollar delivered at date $t$. The prices $\pi_t$ are the "crucial variables". But nobody can read them in a newspaper. The newspaper lists, for each maturity, the **yield** of a Treasury coupon bond, and Lecture 9 stresses that this is only an historical habit ("the word is so important and has been used so often that it still hangs around"). What the market actually trades are the coupon bonds themselves. To use Fisher's recipe we must *deduce* the $\pi_t$ from the prices of the bonds that can be bought and sold. The lecturer calls this "what every single financial firm in the entire world does every single morning".

### An example market

To keep the arithmetic easy, the lecture invents a market with five government bonds, all issued today, all of face value 100, paying one coupon a year. The $n$-year bond has coupon $n$ dollars. Their prices are decided by supply and demand; assume that they come out as follows. (Prices and coupons are the lecture's; nothing here is real market data.)

| Bond | Coupon | Price $P_n$ | Cash flows at dates 1, 2, ... |
|---|---|---|---|
| 1-year | 1 | 100.1 | 101 |
| 2-year | 2 | 100.2 | 2, 102 |
| 3-year | 3 | 100.3 | 3, 3, 103 |
| 4-year | 4 | 100.4 | 4, 4, 4, 104 |
| 5-year | 5 | 100.5 | 5, 5, 5, 5, 105 |

We assume everyone can buy or sell any of these bonds at these prices, in any size, and that every promise (including promises you make by selling a bond you do not own) is kept. That is the "no default" assumption the lecturer makes for now and says he will come back to.

### Replication: buying a dollar of a particular date

**The 1-year zero.** To receive exactly \$1 at date 1, buy $1/101$ of the 1-year bond: it pays $101/101 = 1$. It costs $\pi_1 = 100.1/101 = 0.991089$.

**The 2-year zero.** Buy $1/102$ of the 2-year bond. At date 2 it pays 1, as wanted. But it also pays an unwanted coupon of $2/102$ at date 1. Sell that coupon: promise $2/102$ at date 1, which is the same as selling $2/102$ of a 1-year zero, and a 1-year zero sells for $\pi_1$ (found above). So

$$
\pi_2 = \frac{100.2}{102} - \frac{2}{102}\,\pi_1 = \frac{100.2 - 2\times 0.991089}{102} = \frac{98.217822}{102} = 0.962920 .
$$

**The 3-year zero.** Buy $1/103$ of the 3-year bond. The unwanted payments are $3/103$ at date 1 and $3/103$ at date 2. Sell them at prices $\pi_1$ and $\pi_2$ already known:

$$
\pi_3 = \frac{100.3 - 3\pi_1 - 3\pi_2}{103} = \frac{100.3 - 2.973267 - 2.888760}{103} = \frac{94.437973}{103} = 0.916874 .
$$

The lecturer asks how a bank would actually do this using only Treasuries. The sales of the "$\pi_2$" and "$\pi_1$" pieces must themselves be done with bonds: sell the right amount of the 2-year bond to cancel the date-2 coupon, then fix the date-1 leftover with the 1-year bond. Here is the explicit portfolio, step by step. Buy $1/103$ of the 3-year bond: it pays $3/103$ at dates 1 and 2 and $1$ at date 3. To cancel the $3/103$ at date 2, sell $(3/103)/102 = 3/(103\times 102)$ of the 2-year bond, which removes $102\times 3/(103\times 102) = 3/103$ at date 2 but also removes $2\times 3/(103\times 102)$ at date 1. The leftover at date 1 is $3/103 - 6/(103\times 102) = (306 - 6)/(103\times 102) = 300/(103\times 102)$; cancel it by selling $300/(103\times 102\times 101)$ of the 1-year bond. In decimals: buy $1/103 = 0.00970874$ of the 3-year bond, sell $3/(103\times 102) = 0.00028555$ of the 2-year bond and sell $300/(103\times 102\times 101) = 0.00028272$ of the 1-year bond. Its cost is $0.00970874\times 100.3 - 0.00028555\times 100.2 - 0.00028272\times 100.1 = 0.916874$, the same $\pi_3$. (Rounding the quantities to six decimals would give 0.916827: in replication arithmetic, keep enough digits.)

In general the pattern is a recursion. For $n = 1, 2, \ldots$, with coupon $c_n$ and face 100,

$$
\pi_n = \frac{P_n - c_n\,(\pi_1 + \pi_2 + \cdots + \pi_{n-1})}{100 + c_n} .
$$

The numerator is the bond's price less the market value of its early coupons, and the denominator is how many dollars it pays at the end for each unit bought. Carrying on gives $\pi_4 = 0.854966$ and $\pi_5 = 0.779721$. Notice that $\pi_1 > \pi_2 > \cdots$: a dollar later is worth less than a dollar sooner, and $\pi_0 = 1$ for a dollar today.

### Duality: solve all the equations at once

Replication goes forward, one maturity at a time. There is a shortcut, which the lecturer calls the **principle of duality**: run the logic backwards. If you *knew* the prices $\pi_1, \ldots, \pi_5$, you could price every bond by Fisher's recipe, so the unknown $\pi$'s must satisfy

$$
\begin{aligned}
100.1 &= 101\,\pi_1\\
100.2 &= 2\pi_1 + 102\,\pi_2\\
100.3 &= 3\pi_1 + 3\pi_2 + 103\,\pi_3\\
100.4 &= 4\pi_1 + 4\pi_2 + 4\pi_3 + 104\,\pi_4\\
100.5 &= 5\pi_1 + 5\pi_2 + 5\pi_3 + 5\pi_4 + 105\,\pi_5 .
\end{aligned}
$$

That is five equations in five unknowns. To write them compactly, let $M$ be the table whose row $n$ lists the cash flows of bond $n$ at dates $1, \ldots, 5$,

$$
M = \begin{bmatrix} 101 & 0 & 0 & 0 & 0\\ 2 & 102 & 0 & 0 & 0\\ 3 & 3 & 103 & 0 & 0\\ 4 & 4 & 4 & 104 & 0\\ 5 & 5 & 5 & 5 & 105 \end{bmatrix},
\qquad \mathbf{P} = \begin{bmatrix} 100.1\\ 100.2\\ 100.3\\ 100.4\\ 100.5 \end{bmatrix},
\qquad \boldsymbol{\pi} = \begin{bmatrix} \pi_1\\ \pi_2\\ \pi_3\\ \pi_4\\ \pi_5 \end{bmatrix} ,
$$

so that the five equations are $M\boldsymbol{\pi} = \mathbf{P}$. The matrix is triangular with nonzero diagonal (each bond pays a positive amount at its own maturity), so it is invertible and the solution is unique: $\boldsymbol{\pi} = M^{-1}\mathbf{P}$. The lecturer solves this with Excel by guessing, computing the errors and minimizing their squares; the triangular structure means that solving one equation at a time, as in the recursion, is exact and needs no search. The answer is the same as the replication result, $\pi_1 = 0.991089$, $\pi_2 = 0.962920$, $\pi_3 = 0.916874$, $\pi_4 = 0.854966$, $\pi_5 = 0.779721$.

Why must the unique solution equal the price found by replication? Row $n$ of $M^{-1}$ lists the quantities of the five bonds in a portfolio that pays one dollar at date $n$ and nothing at other dates, and the price of that portfolio is the inner product of that row with $\mathbf{P}$. The matrix statement of the replication argument is the single line $\pi_n = (M^{-1}\mathbf{P})_n$.

> **Theorem 5.3 (zero-coupon prices from coupon bonds)**
>
> Let $N$ bonds with maturities $1, \ldots, N$ have cash-flow table $M$ (lower triangular, positive diagonal) and prices $\mathbf{P}$. If anyone can buy and sell every bond in any size, then:
>
> 1. There is exactly one vector of zero prices $\boldsymbol{\pi}$ consistent with the bond prices, namely $\boldsymbol{\pi} = M^{-1}\mathbf{P}$.
> 2. If a trader offers to buy or sell a zero of maturity $n$ at any price $q_n \neq \pi_n$, there is an arbitrage: a profit today with no payments owed later.

*Proof.* (1) $M$ is invertible because it is triangular with nonzero diagonal entries, so $M\boldsymbol{\pi} = \mathbf{P}$ has exactly one solution. (2) Let $\boldsymbol{\theta}^{\mathsf T} = \mathbf{e}_n^{\mathsf T}M^{-1}$, where $\mathbf{e}_n$ has a 1 in place $n$ and 0 elsewhere. The portfolio holding $\theta_k$ units of bond $k$ pays $\boldsymbol{\theta}^{\mathsf T}M = \mathbf{e}_n^{\mathsf T}$, one dollar at date $n$ and nothing else, and costs $\boldsymbol{\theta}^{\mathsf T}\mathbf{P} = \pi_n$. If someone pays $q_n > \pi_n$ for a promise of \$1 at date $n$, take the promise and buy the portfolio: keep $q_n - \pi_n > 0$ today, and the portfolio pays the \$1 that you owe. If someone sells a promise of \$1 at date $n$ for $q_n < \pi_n$, buy it and sell the portfolio: you keep $\pi_n - q_n > 0$ today and have nothing owed later. ∎

> **Worked example 5.4: arbitrage against a mispriced 3-year zero**
>
> A trader offers to buy a promise of \$1 million at date 3 for 93 cents on the dollar, that is \$930,000 today, while the replication cost is $\pi_3 = 0.916874$ per dollar, \$916,873.53 for a million.
>
> You sell the promise and collect \$930,000. Then you buy $10^6/103 = 9708.74$ units of the 3-year bond, sell $10^6\times 3/(103\times 102) = 285.55$ units of the 2-year bond and sell $10^6\times 300/(103\times 102\times 101) = 282.72$ units of the 1-year bond. Net cost of the bonds: $10^6\times(100.3/103 - 3\times 100.2/(103\times 102) - 300\times 100.1/(103\times 102\times 101)) = 10^6\,\pi_3 = 916{,}873.53$ (with the unit counts rounded to cents as displayed, $9708.74\times 100.3 - 285.55\times 100.2 - 282.72\times 100.1 = 916{,}874.24$; the 71-cent gap is rounding). Their cash flows cancel at dates 1 and 2 and pay \$1 million at date 3, which is what you owe. Profit today: $930\,000 - 916\,873.53 = 13\,126.47$ dollars, which is 1.3126 cents per dollar (the lecture rounds to 1.3 cents) with no risk. No-arbitrage forces the quote back to 91.69 cents.

> **Assumptions and limits**
>
> The example takes a market in which a bond of every maturity is available and all issue at once; real Treasury bonds have irregular dates, and the lecturer notes this complication (the Treasury does not issue new bonds every day) and sets it aside. It also assumes that you can sell a bond you do not own at the same price at which you buy, with no cost, that all promises are kept, and that cash can be stored. If the bond prices themselves contain an arbitrage, $M^{-1}\mathbf{P}$ will show it: for example some $\pi_n$ would be zero or negative (a dollar at date $n$ for nothing, or for less than nothing), or larger than $\pi_{n-1}$ (Section 5.4, using the storage of cash).

<!-- visual:i5-1 -->

Interactive i5-1 lets you change the five bond prices and coupons and watch the zero prices, spot rates and forward rates update. Change the price of the 3-year bond by a few cents and notice how the later $\pi$'s all move: each $\pi_n$ depends on every earlier price through the recursion.

## 5.4 Spot rates, yields and forward rates

### Three ways to quote a rate

From the zero prices you can state the cost of money for each horizon in three ways, and the lecture uses all three.

- The **yield** $y_n$ of the $n$-year coupon bond (the newspaper number): the single rate that discounts that bond's cash flows to its price. It depends on the bond's coupon.
- The **spot rate** $s_n$ (the yield of the zero): the rate at which \$1 invested for $n$ years grows to $1/\pi_n$, defined by $\pi_n = (1 + s_n)^{-n}$. It does not depend on any coupon.
- The **forward rate** $f_t$, defined next.

For the example market the three sets of numbers are:

| Maturity $n$ | $\pi_n$ | Coupon yield $y_n$ | Spot rate $s_n$ | Forward rate $f_{n-1}$ |
|---|---|---|---|---|
| 1 | 0.991089 | 0.899% | 0.899% | 0.899% |
| 2 | 0.962920 | 1.897% | 1.907% | 2.925% |
| 3 | 0.916874 | 2.894% | 2.935% | 5.022% |
| 4 | 0.854966 | 3.890% | 3.995% | 7.241% |
| 5 | 0.779721 | 4.885% | 5.102% | 9.650% |

The coupon yields are what the lecture calls "a little under" 1, 2, 3, 4 and 5 percent, as a newspaper would print them. For example the 3-year yield $y_3$ solves $100.3 = 3/(1+y) + 3/(1+y)^2 + 103/(1+y)^3$, and its root is 2.894 percent. The yields and the spot rates differ slightly because a coupon bond mixes early and late cash flows, all discounted at the same $y$.

### The forward rate

Suppose you go to a bank today and say: "I promise to pay you \$1 at date $t$. How many dollars will you promise me at date $t+1$?" Every bank will give the same answer. Call it $1 + f_t$ and call $f_t$ the **forward rate** for the period from $t$ to $t+1$, locked in today. It is the interest rate on a loan that starts at $t$ and ends at $t+1$, but fixed at date 0.

> **Theorem 5.4 (the forward rate)**
>
> If zero prices are $\pi_t > 0$ with $\pi_0 = 1$ then, to avoid arbitrage, the forward rate is
>
> $1 + f_t = \dfrac{\pi_t}{\pi_{t+1}}$ for $t = 0, 1, 2, \ldots$
>
> Moreover $\pi_n = \dfrac{1}{(1 + f_0)(1 + f_1)\cdots(1 + f_{n-1})}$, so the spot rate satisfies $(1 + s_n)^n = (1 + f_0)\cdots(1 + f_{n-1})$.

*Proof.* The bank's promise is a contract that costs nothing: you pay \$1 at date $t$, you receive $x = 1 + f_t$ at date $t + 1$. You can build the same exchange from zeros. Being short one zero of maturity $t$ means you owe \$1 at date $t$ and receive $\pi_t$ today. Being long $x$ zeros of maturity $t+1$ pays you $x$ at date $t+1$ and costs $x\pi_{t+1}$ today. The two positions together cost $x\pi_{t+1} - \pi_t$ today. The contract costs 0 and produces the same cash flows, so the zero-built exchange must also cost 0. Otherwise there is an arbitrage: if $x\pi_{t+1} - \pi_t \neq 0$, hold the cheaper of the two (contract or zero-built exchange) and take the opposite side of the dearer one. The later cash flows cancel exactly and you keep the price difference today. So $x\pi_{t+1} = \pi_t$, that is, $x = \pi_t/\pi_{t+1}$. The product formula follows by multiplying $\pi_1/\pi_0$, $\pi_2/\pi_1$, ..., $\pi_n/\pi_{n-1}$. All these ratios are $1/(1 + f_k)$ and the product telescopes: $\pi_n/\pi_0 = \prod_{k=0}^{n-1}\pi_{k+1}/\pi_k$. ∎

The lecture's notation is $1 + i_t^{F}$ for $1 + f_t$ and the quotient $\pi_t/\pi_{t+1}$; the product formula is the one Lecture 10 uses to rewrite prices.

> **Worked example 5.5: forward rates and a mispriced forward**
>
> From the table, $1 + f_2 = \pi_2/\pi_3 = 0.962920/0.916874 = 1.050221$: promise \$1 at date 2 and the bank promises \$1.0502 at date 3. The lecture reads this as "5 percent" for the rate between year 2 and year 3.
>
> Check by telescoping: $(1 + f_0)(1 + f_1)(1 + f_2) = 1.008991\times 1.029254\times 1.050221 = 1.090660 = 1/\pi_3$ and $1.090660^{1/3} = 1.02935$, the 3-year spot rate 2.935%.
>
> Suppose a bank offers \$1.06 at date 3 for \$1 at date 2. That pays more than the fair \$1.050221, so take the contract. Hedge it: sell 1.06 zeros maturing at date 3 (receive $1.06\times 0.916874 = 0.971886$) and buy one zero maturing at date 2 (pay 0.962920). You pocket $0.971886 - 0.962920 = 0.008966$ today, that is \$8,966 per \$1 million. At date 2 the zero pays the \$1 that the contract takes; at date 3 the contract pays the 1.06 that you owe on the zeros. Nothing is left over.

### Why forward rates rise faster than spot rates

In the table the spot rate rises from 0.9 to 5.1 percent but the forward rate rises from 0.9 to 9.65 percent. The lecturer's explanation uses batting averages: if a player's average over a longer season goes up, the most recent games must have been better than the average. The next result makes this exact.

> **Proposition 5.5**
>
> Let $n \ge 1$. If $s_{n+1} > s_n$ then $f_n > s_{n+1}$. If $s_{n+1} < s_n$ then $f_n < s_{n+1}$.

*Proof.* From Theorem 5.4, $(1 + s_{n+1})^{n+1} = (1 + s_n)^n(1 + f_n)$, so $1 + f_n = (1+s_{n+1})^{n+1}/(1+s_n)^n$. If $s_{n+1} > s_n$ then, since both bases are positive and $n \ge 1$, $(1 + s_n)^n < (1 + s_{n+1})^n$, so $1 + f_n > (1+s_{n+1})^{n+1}/(1+s_{n+1})^n = 1 + s_{n+1}$. The decreasing case is the same with the inequalities reversed. ∎

Where the analogy breaks: a batting average is an arithmetic average of games, while $1 + s_n$ is a *geometric* average of the one-period factors $1 + f_k$ (the product formula). The direction of the conclusion is the same, but the size is not. The averaging in the newspaper yield is more complicated still, since it mixes cash flows of several dates.

### Downward-sloping yields do not mean falling prices

A student asks what happens if the yield curve slopes downward, and whether then $\pi_7 < \pi_6$ could mean a negative interest rate. The lecturer's reply has two parts.

First, a *price* of a dollar can never be larger later than sooner: $\pi_{t+1} \le \pi_t$, equivalently $f_t \ge 0$. If $\pi_{t+1} > \pi_t$, sell a zero of maturity $t+1$ for $\pi_{t+1}$, buy a zero of maturity $t$ for $\pi_t$, and at date $t$ put the dollar you receive into your pocket until date $t+1$. You keep $\pi_{t+1} - \pi_t > 0$ today and owe \$1 at $t+1$, which the dollar in your pocket pays. This storage argument ("no one's ever going to ask for a negative interest rate") fails if storing money is costly or impossible, which we ignore.

Second, a falling *yield* does not imply a falling $\pi$ because $\pi_n = (1 + s_n)^{-n}$ involves the power $n$. Example: let $s_6 = 5.0\%$ and $s_7 = 4.9\%$. The spot rate has dropped, yet $f_6 = 1.049^7/1.05^6 - 1 = 4.30\%$ is positive. The curve can fall only so far: $f_n \ge 0$ requires $(1 + s_{n+1})^{n+1} \ge (1+s_n)^n$, that is, $s_{n+1} \ge (1 + s_n)^{n/(n+1)} - 1$. For $s_6 = 5\%$ the lowest permitted $s_7$ is $1.05^{6/7} - 1 = 4.27\%$.

### What forward rates say about the future

Lecture 9 ends with an interpretation. Suppose that all traders are completely certain about the future (the lecturer: "perfect forecasting"; they need not be right, only sure). Then the forward rate must equal the one-period interest rate that will actually prevail at date $t$. Reason: if you were certain that the rate at date 2 will be 4 percent, you would not promise 5 percent forward. When date 2 arrives you will have your dollar and put it in the bank to get 1.04, which would not cover your promise of 1.05. So in a world of certainty the forward curve *is* the forecast of future interest rates.

On the lecture's yield curve for September 2009 (a curve the lecturer shows, in which short rates are almost zero and long rates are much higher), the forward rates imply that the market expects rates to rise a lot. He offers two reasons from Fisher's theory: the real rate may rise, probably because productivity is expected to rise; or the real rate may stay put and inflation may rise, so that the nominal rate, approximately the real rate plus inflation (exactly, $1 + i = (1 + r)(1 + g)$, Chapter 4), rises.

> **Warning: forward rate is a forecast only under certainty**
>
> The equality "forward rate = future rate" was derived under the assumption that everyone is certain. The lecturer states that the second half of the course will deal with uncertainty; with uncertainty, the forward rate is a price at which you can lock in a rate, not necessarily the market's best guess. Nothing in Lecture 9 says that real forward rates have been good forecasts, and this chapter makes no such claim. The lecture also notes that the same analysis done with inflation-protected Treasuries (TIPS) would give real rates, but that market was too thin at the time to be used for that purpose.

<!-- visual:f5-3 -->

Figure f5-3 plots the coupon yield, the spot rate and the forward rate against maturity for the example market. Look at how the three start at the same value (0.9 percent at maturity 1) and then fan out, with the forward curve far above the others.

## 5.5 Dynamic present value and backward induction

### The real problem: what will it be worth next year?

Chapter 4 and Section 5.3 told us the value of a sure stream of dollars *today*. Lecture 10 asks the next question: if you know today's zero prices and you are certain about the future, what will the stream be worth at date 1, date 2 and so on? That path of values matters for reporting profits, for pricing a mortgage's remaining balance and for judging trading strategies. The lecturer's remark is that "your theory of asset pricing today ... necessarily implies the theory of asset pricing in the future", so it can be tested.

### Definition: dynamic present value

An asset pays $C_1, C_2, \ldots, C_T$ at dates $1, \ldots, T$. Its present value today is $\mathrm{PV}_0 = \sum_{k=1}^{T}\pi_k C_k$. Define its **dynamic present value** at date $t$, written $\mathrm{PV}_t$, as the value at date $t$, just after the payment $C_t$ has been made, of the payments still to come:

$$
\mathrm{PV}_t = \sum_{k=t+1}^{T} C_k\,\frac{\pi_k}{\pi_t} = \sum_{k=t+1}^{T}\frac{C_k}{(1 + f_t)(1 + f_{t+1})\cdots(1 + f_{k-1})} .
$$

Here $\pi_k/\pi_t$ is the price at date $t$ of a dollar at date $k$, if everyone is certain that the prices of money will move along the forward curve: the one-period rate at date $t$ will be $f_t$, at date $t+1$ it will be $f_{t+1}$, and so on. The second form follows from the product formula of Theorem 5.4, because $\pi_k/\pi_t = \prod_{j=t}^{k-1}\pi_{j+1}/\pi_j = 1/\prod_{j=t}^{k-1}(1+f_j)$. This is the "perfect forecasting" assumption of Lecture 9: traders need not be right, only sure.

### The recursion

> **Theorem 5.6 (dynamic present value)**
>
> With the definitions above, for $t = 0, 1, \ldots, T-1$,
>
> $\mathrm{PV}_t = \dfrac{C_{t+1} + \mathrm{PV}_{t+1}}{1 + f_t}$, and $\mathrm{PV}_T = 0$.

*Proof.* Split off the first term of the sum defining $\mathrm{PV}_t$:

$$
\mathrm{PV}_t = C_{t+1}\frac{\pi_{t+1}}{\pi_t} + \sum_{k=t+2}^{T} C_k\,\frac{\pi_k}{\pi_t}
= \frac{\pi_{t+1}}{\pi_t}\left( C_{t+1} + \sum_{k=t+2}^{T} C_k\,\frac{\pi_k}{\pi_{t+1}} \right)
= \frac{C_{t+1} + \mathrm{PV}_{t+1}}{1 + f_t},
$$

where the middle step factors out $\pi_{t+1}/\pi_t$ (using $\pi_k/\pi_t = (\pi_{t+1}/\pi_t)(\pi_k/\pi_{t+1})$) and the last step uses the definition of $\mathrm{PV}_{t+1}$ and $1 + f_t = \pi_t/\pi_{t+1}$. At the last date nothing remains, so $\mathrm{PV}_T = 0$. ∎

In words: the asset gives you $C_{t+1}$ at the next date and then the right to the remaining payments, which are worth $\mathrm{PV}_{t+1}$ then; discount the sum by one period. The lecture states it as "very famous and important".

### Backward induction

The recursion gives a way of computing $\mathrm{PV}_0$ that does not need long products. Start at the end and work back: $\mathrm{PV}_T = 0$; $\mathrm{PV}_{T-1} = C_T/(1 + f_{T-1})$; then $\mathrm{PV}_{T-2}$, and so on to $\mathrm{PV}_0$. This is **backward induction**, a method the lecturer says will play a very important role later in the course (Lecture 10: "it's a shorter calculation because here I've got exponents of interest rates multiplying each other"). It has two advantages: each step needs only one division, and you obtain the whole path $\mathrm{PV}_{T-1}, \ldots, \mathrm{PV}_1$ for free.

```
PV[T] = 0
for t = T-1, T-2, ..., 0:
    PV[t] = (C[t+1] + PV[t+1]) / (1 + f[t])
```

> **Worked example 5.6: next year's price of the 5-year bond**
>
> Take the 5-year bond of Section 5.3: cash flows $C_1, \ldots, C_5 = 5, 5, 5, 5, 105$, and forward rates $f_0, \ldots, f_4 = 0.899\%, 2.925\%, 5.022\%, 7.241\%, 9.650\%$ (the table of Section 5.4). Backward induction:
>
> - $\mathrm{PV}_5 = 0$.
> - $\mathrm{PV}_4 = 105/1.096502 = 95.7591$.
> - $\mathrm{PV}_3 = (5 + 95.7591)/1.072409 = 93.9558$.
> - $\mathrm{PV}_2 = (5 + 93.9558)/1.050221 = 94.2238$.
> - $\mathrm{PV}_1 = (5 + 94.2238)/1.029254 = 96.4036$.
> - $\mathrm{PV}_0 = (5 + 96.4036)/1.008991 = 100.5000$.
>
> The last number is the market price 100.5 (a check that the forward rates and the bond are consistent). So next year, after it has paid its first coupon of 5, the bond will be worth 96.4036, a 4-year bond. This is the question that closes Lecture 9, where the lecturer says "you can figure out the price" with the forward rates and leaves the computation as a problem-set exercise. Cross-check with the direct sum: $\mathrm{PV}_1 = (5\pi_2 + 5\pi_3 + 5\pi_4 + 105\pi_5)/\pi_1 = 95.5446/0.991089 = 96.4036$.
>
> If you want the price immediately before the date-1 coupon (the price "cum coupon") add 5: 101.4036. The lecture's convention, and ours, quotes the value just after the payment ("ex" the coupon).

<!-- visual:f5-4 -->

Figure f5-4 draws the path $\mathrm{PV}_0, \mathrm{PV}_1, \ldots, \mathrm{PV}_5$ for the 5-year bond of Worked example 5.6. The price dips from 100.5 to 93.96 at date 3 and then climbs back to 95.76 at date 4 before the last payment brings it to zero. Notice that the path is not monotone. The recursion explains why: rearranged, it says $\mathrm{PV}_{t+1} - \mathrm{PV}_t = f_t\,\mathrm{PV}_t - C_{t+1}$, so the value rises in year $t+1$ exactly when the forward rate $f_t$ exceeds the coupon's cash yield $C_{t+1}/\mathrm{PV}_t$. Here the cash yields are about 5.0, 5.2, 5.3 and 5.3 percent, while the forward rates are 0.9, 2.9, 5.0 and 7.2 percent: below the cash yield in the first three years (the value falls) and above it in the fourth (the value rises).

## 5.6 Marking to market and the true return

### The real problem: is the cash you received your profit?

A fund holds an asset bought at date 0 for $\mathrm{PV}_0$. At date 1 it received $C_1$. It is asked: what profit did you make, and what rate of return? The first answer people reach for is the cash: profit $C_1$, return $C_1/\mathrm{PV}_0$. The lecturer reports that this is exactly what many people claim, and calls it "a bad number for profit". It leaves out what is left. The asset is now worth $\mathrm{PV}_1$ rather than $\mathrm{PV}_0$, and that change belongs in the profit.

**Marking to market** means valuing what you hold at what it is worth now, so that profit is

$$
\text{profit at date 1} = C_1 + \mathrm{PV}_1 - \mathrm{PV}_0 ,\qquad
\text{return} = \frac{C_1 + \mathrm{PV}_1 - \mathrm{PV}_0}{\mathrm{PV}_0} .
$$

### The theorem

> **Theorem 5.7 (the marked-to-market return equals the forward rate)**
>
> If every asset is priced at its dynamic present value along the forward curve, then for every asset (or portfolio of assets) and every date $t = 0, \ldots, T-1$, the marked-to-market profit is
>
> $C_{t+1} + \mathrm{PV}_{t+1} - \mathrm{PV}_t = f_t\,\mathrm{PV}_t ,$
>
> and therefore, whenever $\mathrm{PV}_t \neq 0$, the marked-to-market return is $\dfrac{C_{t+1} + \mathrm{PV}_{t+1} - \mathrm{PV}_t}{\mathrm{PV}_t} = f_t$.

*Proof.* Multiply the recursion of Theorem 5.6 by $1 + f_t$: $(1 + f_t)\mathrm{PV}_t = C_{t+1} + \mathrm{PV}_{t+1}$. Subtract $\mathrm{PV}_t$ from both sides to get the profit form. If $\mathrm{PV}_t \neq 0$, divide by $\mathrm{PV}_t$ to get the return form. A portfolio is covered too: its cash flows and its dynamic present values are the sums of those of its pieces (with a minus sign for a short position), so it satisfies the same recursion. ∎

The profit form matters for positions that cost nothing, such as the carry trade below: there $\mathrm{PV}_0 = 0$, a "rate of return" is meaningless, but the theorem still says the marked-to-market profit is $f_0\times 0 = 0$.

This is why the lecturer says nobody has done anything great: every asset, however high its coupon, earns exactly the market rate $f_t$ per period once its change in value is counted. A very high $C_{t+1}$ is high only because $\mathrm{PV}_{t+1}$ will be low. A student draws a corollary from the theorem: if a firm pays an unusually large dividend its price should fall by the corresponding amount (the price "ex-dividend"), and the lecturer agrees: this is what happens.

> **Worked example 5.7: the premium bond that looks like an ace**
>
> Take the 5-year bond with coupon 8 and face 100 at a flat 6 percent ($f_t = 6\%$ for every $t$) of Worked example 5.3. Backward induction:
>
> - $\mathrm{PV}_5 = 0$; $\mathrm{PV}_4 = 108/1.06 = 101.8868$.
> - $\mathrm{PV}_3 = (8 + 101.8868)/1.06 = 103.6668$; $\mathrm{PV}_2 = (8 + 103.6668)/1.06 = 105.3460$.
> - $\mathrm{PV}_1 = (8 + 105.3460)/1.06 = 106.9302$; $\mathrm{PV}_0 = (8 + 106.9302)/1.06 = 108.4247$.
>
> | Year | Cash yield $C_{t+1}/\mathrm{PV}_t$ | Change in value $\mathrm{PV}_{t+1} - \mathrm{PV}_t$ | Return, with the change in value |
> |---|---|---|---|
> | 1 | 7.378% | −1.4945 | 6.000% |
> | 2 | 7.482% | −1.5842 | 6.000% |
> | 3 | 7.594% | −1.6792 | 6.000% |
> | 4 | 7.717% | −1.7800 | 6.000% |
>
> Each year the cash yield is more than a full point above the market rate of 6 percent, and each year the bond loses exactly the value that makes the total 6 percent. For year 1: $(8 - 1.4945)/108.4247 = 6.000\%$. A salesman who reports the cash yield without the loss in value reports a number that is correct but conceals half the story. In the lecture the bond has coupon 8 and a price of 108.4 and the lecturer notes that the fund "lost value even though the first payment was better than 6 percent".

<!-- visual:f5-5 -->

Figure f5-5 splits each year's return of that bond into the part paid in cash and the part from the change in value. The cash part is always positive and above 6 percent; the value part is always negative; they add up to the flat line at 6 percent.

### The carry trade

The same identity exposes a trade the lecturer describes as "famous": the **carry trade**. Suppose the forward rates are low for two years and higher afterwards. Buy a long bond with a higher coupon and sell short (that is, borrow and sell) a short bond with a lower coupon. Both cost 100 today. In the first year you collect more coupon than you pay out. If only the cash is reported, it looks like a profit made from nothing.

The lecture's set-up has forwards of 2 percent for the first two years and 5 percent afterwards. The lecturer does not compute numbers ("It would have been better to do actual numbers"); the numbers below are ours.

> **Worked example 5.8: a carry trade, marked to market**
>
> Forward rates: $f_0 = f_1 = 2\%$ and $f_2 = f_3 = f_4 = 5\%$. Discount factors: $\pi_1 = 0.980392$, $\pi_2 = 0.961169$, $\pi_3 = 0.915399$, $\pi_4 = 0.871808$, $\pi_5 = 0.830294$.
>
> The 2-year bond with coupon 2 and face 100 has $\mathrm{PV}_0 = 2\pi_1 + 102\pi_2 = 100$, a par bond. The 5-year bond with coupon $c$ is worth 100 when $c\sum_{k=1}^{5}\pi_k + 100\pi_5 = 100$, that is $c = 100(1 - \pi_5)/\sum\pi_k = 100\times 0.169706/4.559063 = 3.7224$.
>
> The trade: buy the 5-year bond, sell the 2-year bond, 100 face of each. It costs 0 today. At date 1 the cash is $3.7224 - 2 = +1.7224$.
>
> Now mark to market at date 1. Backward induction (or $\mathrm{PV}_1 = (1 + f_0)\mathrm{PV}_0 - C_1$ from the recursion) gives for the long bond $\mathrm{PV}_1 = 102 - 3.7224 = 98.2776$ and for the short bond $\mathrm{PV}_1 = 102 - 2 = 100$. The position is now worth $98.2776 - 100 = -1.7224$.
>
> Total profit through date 1: $+1.7224 - 1.7224 = 0$, exactly as the profit form of Theorem 5.7 says it must be: the position is worth $\mathrm{PV}_0 = 0$, so its marked-to-market profit is $f_0\times 0 = 0$. The cash flows of the whole trade are $+1.7224$ at date 1, then $3.7224 - 102 = -98.2776$ at date 2, then $+3.7224$, $+3.7224$, $+103.7224$ at dates 3, 4, 5; their present value at the zero prices is zero.
>
> A trader who reports only cash shows a gain of 1.72 per 100 in the first year, with the loss still to come at date 2 when the short bond is repaid. The lecture describes the same pattern: "you go long this bond, you short that bond, you say to the world, 'Ah ha! I've made 2 dollars,'" and the public does not see that "the value of what's left" has fallen.

### Marking to market in a crisis

The lecturer ends the section with a policy remark. Accounting rules had required firms to report the market value of their assets, but in the 2008 crisis market prices were so low that the numbers would have shown giant losses, and Congress "relieved" firms of the duty. His view is that this hid real losses behind cash figures. The reasoning of this section supports one half of it: cash profit without the change in value is a misleading return. Whether the market price was a good estimate of the present value during a panic is a different question. The reason given for the relief was that panicked prices "really had nothing to do with the value", and the lecturer says he will come back to whether relieving the firms was a good idea. We take no side here.

## 5.7 Mortgages: amortization and the remaining balance

### The real problem

A bank lends you \$100 (think of units of \$1,000 if you like) and you repay it in equal annual payments. How big must the payment be, how much do you still owe after five years, and how much must you pay the bank if you want to move house in year five? The answers are all dynamic present values.

### The mortgage as a stream, and backward induction

A **level-payment mortgage** (also called an *amortizing* loan) has a constant payment $p$ at each of dates $1, \ldots, N$ and no payment of principal at the end. Suppose the interest rate is a flat $r$. Its dynamic present value at date $t$ is called the **remaining balance** $B_t$ (the lecturer's name for this number). Applying Theorem 5.6 with $C_k = p$ and $f_t = r$:

$$
B_N = 0,\qquad B_t = \frac{p + B_{t+1}}{1 + r}\quad\text{for } t = N-1, \ldots, 0 .
$$

Solving the recursion gives the closed form $B_t = p\,a_{N-t}$, where $a_n = \dfrac{1 - (1+r)^{-n}}{r}$ is the annuity factor (the present value of \$1 a year for $n$ years). Solving it forwards instead, $B_{t+1} = (1+r)B_t - p$: the balance grows by the interest on itself and falls by the payment. So in year $t+1$ the interest is $rB_t$ and the rest of the payment, $p - rB_t$, reduces the principal.

> **Worked example 5.9: the lecture's mortgage**
>
> A 30-year loan with payment 8 at a market rate of 7 percent. Backward induction from the end: $B_{30} = 0$; $B_{29} = 8/1.07 = 7.4766$; $B_{28} = (8 + 7.4766)/1.07 = 14.4641$; $B_{27} = (8 + 14.4641)/1.07 = 20.9945$ (the lecture's "about 21"); continuing back, $B_0 = 8\,a_{30} = 8\times 12.409041 = 99.2723$.
>
> Only 99.27, not 100. The bank will not lend \$100 against payments of 8. To make the present value exactly 100 the payment must be $p = 100/a_{30} = 100/12.409041 = 8.0586$. (The lecturer finds the same number with Excel Solver, setting the gap between the balance and 100 to zero.)
>
> With $p = 8.0586$ the balances are:
>
> | Year $t$ | Interest $rB_{t-1}$ | Principal repaid $p - rB_{t-1}$ | Balance $B_t$ |
> |---|---|---|---|
> | 0 | | | 100.0000 |
> | 1 | 7.0000 | 1.0586 | 98.9414 |
> | 2 | 6.9259 | 1.1327 | 97.8086 |
> | 3 | 6.8466 | 1.2120 | 96.5966 |
> | 4 | 6.7618 | 1.2969 | 95.2997 |
> | 5 | 6.6710 | 1.3877 | 93.9120 |
>
> If you want to move in year 5, just after making your payment, the bank asks you for the balance, 93.91, not 100 (the lecturer's number is the same). The payment 8.0586 exceeds the interest 7 because the extra 1.0586 pays the principal down; that is what "amortizing" means. The balance falls every year because $p > rB_{t-1}$, and the principal repaid grows each year.

<!-- visual:i5-2 -->

Interactive i5-2 lets you change the rate, the term and the payment, and shows the balance path from backward induction. Try a payment of 8.0586 and then make it smaller: the balance at date 0 will no longer equal the loan, and if the payment is below the interest on the loan the balance would grow rather than fall.

### Why the payment is level

The lecturer's account, which we report without independent check, is historical: in the older days mortgages were coupon bonds with a lump sum at the end, and after the Depression bankers saw that borrowers defaulted just before the big final payment; the level payment removes the incentive, and the declining balance also means the house backs a smaller and smaller loan every year, so the lender's risk falls. A purely mathematical point stays true whatever the history: at a flat interest rate $r$, a coupon bond whose coupon is $100r$ (a par bond) has a flat dynamic present value (it equals 100 at every date before maturity), while a level stream with no lump sum has a falling one.

### Real and nominal again: inflation and a nominal mortgage

Lecture 8 closes with a mortgage in order to show the difference between real and nominal rates. A \$100,000 30-year mortgage at 2.3 percent has an annual payment of $100\,000\times 0.023/(1 - 1.023^{-30}) = 4651.27$. (The lecturer gets "about 4,600" in his head: at 2.3 percent money doubles in roughly 30 years, so $1.023^{-30} \approx 1/2$, and the payment is about $2300/(1 - 1/2) = 4600$.) With no inflation these are real dollars and the real payment is the same each year.

Now suppose inflation is 2.3 percent and the real rate is unchanged. The nominal rate is $1.023\times 1.023 - 1 = 4.6529\%$ (the lecturer says 4.6 percent) and the nominal payment is $100\,000\times 0.046529/(1 - 1.046529^{-30}) = 6250.05$. (His mental estimate: about 6,000.) Is the borrower worse off? In real terms the first payment is $6250.05/1.023 = 6109.53$, higher than 4,651.27, and the last is $6250.05/1.023^{30} = 3159.47$, much lower. The present value, in real terms and at the unchanged real rate, is still \$100,000, because $\sum_t \dfrac{6250.05}{1.023^t}\cdot\dfrac{1}{1.023^t} = 6250.05\,a_{30}(4.6529\%) = 100\,000$. So the nominal mortgage under inflation is the same real loan, with the repayments moved *earlier*. The lecturer's moral is Fisher's: "inflation is just a veil", but a nominal mortgage with a fixed payment does not lift it completely, since the young borrower, who has less money, pays more in real terms, which in the lecturer's words "kills the housing market" in inflationary times.

## 5.8 Exercises

1. **(Concept)** A treasurer says: "The books must balance every year, so a \$100 million one-off bill means \$100 million of cuts in the same year." Using Fisher's budget set, explain what is wrong with this, what the right constraint is, and why the right answer is smaller than \$100 million. Then say which assumption of Section 5.1 would make your answer too optimistic.
2. **(Computation)** (Following the lecturer's remark about recurring rebuilding.) At a real rate of 5 percent, the maintenance program of Worked example 5.1 (\$100 million a year for 10 years) is repeated twice more, beginning 35 and 70 years after the first program starts (so the second program pays in years 36 to 45 and the third in years 71 to 80). Find the permanent annual reduction in spending that covers all three.
3. **(Computation)** (a) A building program costs \$60 million a year for 5 years. At a real rate of 4 percent, find the present value loss and the permanent annual cut. (b) An endowment of \$12 billion falls by 20 percent; find the permanent annual cut at 4 percent, and its size as a percentage of a \$1.8 billion budget.
4. **(Computation)** A 3-year bond with face 100 and annual coupon 6 sells for 97. (a) Show by evaluating the price at 7 percent and at 7.5 percent that the yield lies between them. (b) Find the yield to three decimals by narrowing the interval. (c) Find the current yield and put the three numbers (coupon rate, yield, current yield) in order.
5. **(Concept)** The cash flows $C_0 = -100$, $C_1 = 230$, $C_2 = -132$ describe a project. Find all its yields. Which step of the proof of Theorem 5.1 fails here, and what should an investor use instead of yield?
6. **(Proof)** Prove the discount-bond half of Theorem 5.2 directly: if $c < 100\,r$ then $c/P < r$. Then check it for a 5-year bond with face 100 and coupon 4 when the market rate is 6 percent.
7. **(Computation)** A fund starts with a \$200 deposit and earns +40 percent in year 1. A second investor adds \$800. The fund then earns −25 percent in year 2, and all money is withdrawn at the end of year 2. Find the geometric average return and the yield to the investors, and say which of them describes the experience of the investors.
8. **(Computation)** Three bonds, all with face 100, sell for $P_1 = 100.88$ (1-year, coupon 4), $P_2 = 102.50$ (2-year, coupon 5) and $P_3 = 104.68$ (3-year, coupon 6). Find $\pi_1, \pi_2, \pi_3$, the spot rates $s_1, s_2, s_3$ and the forward rates $f_0, f_1, f_2$.
9. **(Application)** In the market of Exercise 8, a dealer will pay \$0.95 today for a promise of \$1 at date 2. Construct the arbitrage using only the bonds, and give the profit on a promise of \$500,000.
10. **(Application)** In the market of Exercise 8, a bank will pay \$1.045 at date 2 in exchange for \$1 at date 1. Is that above or below the fair forward price? Construct the arbitrage using zeros and give the profit on \$1 million paid at date 1.
11. **(Proof)** Show that $(1 + s_n)^n = (1 + f_0)\cdots(1 + f_{n-1})$ using only $1 + f_t = \pi_t/\pi_{t+1}$ and $\pi_n = (1 + s_n)^{-n}$. Deduce that if the forward rates are $f_0 = 2\%$, $f_1 = 4\%$, $f_2 = 6\%$, then $s_1 < s_2 < s_3 < f_2$, and compute $s_2$ and $s_3$.
12. **(Concept)** The spot rates are $s_1 = 5\%$ and $s_2 = 2\%$. Compute $\pi_1$, $\pi_2$ and $f_1$. Show that this curve is not arbitrage-free and construct an arbitrage using cash kept in a drawer. Why is $s_2 = 3\%$ acceptable?
13. **(Computation)** A 4-year bond has face 100 and annual coupon 6; the forward rates are $f_0 = 3\%$, $f_1 = 4\%$, $f_2 = 5\%$, $f_3 = 6\%$. Compute $\mathrm{PV}_0, \ldots, \mathrm{PV}_4$ by backward induction, and verify that $(C_{t+1} + \mathrm{PV}_{t+1} - \mathrm{PV}_t)/\mathrm{PV}_t = f_t$ every year. Why is $\mathrm{PV}_3$ exactly 100?
14. **(Computation)** A \$150,000 mortgage is repaid in 20 equal annual payments at 6 percent. Find the payment, the remaining balance just after the 8th payment, and the interest and principal in the 9th payment.
15. **(Application)** Repeat Worked example 5.8 with forward rates $f_0 = f_1 = 1\%$ and $f_2 = f_3 = 4\%$ for a 2-year par bond and a 4-year par bond. Find the 4-year coupon, the date-1 cash gain of the trade (long 4-year, short 2-year) and the date-1 marked-to-market loss.
16. **(Proof)** For a level-payment mortgage at a flat rate $r > 0$ with $B_N = 0$ and $B_0 > 0$ prove: (a) $B_t = p\,a_{N-t}$; (b) $p = rB_0/(1 - (1+r)^{-N})$; (c) the balance decreases every year.
17. **(Application)** The market rate is 5 percent. A 10-year bond has coupon 9 and face 100 and is fairly priced. A salesman advertises it by its current yield. (a) Find the price and current yield. (b) Find the price one year later, after the first coupon, and the total one-year return including the change in price. (c) Which of the two numbers should an investor compare with the 5 percent rate?

### Solutions

> **Solution 5.1**
>
> The budget set of Fisher requires only that the present value of all spending be at most the present value of all revenue over the institution's whole life. A year has no special status. A bill of \$100 million paid at date 1 has present value $L = 100/(1+r)$, and it can be met by any pattern of cuts whose present value is $L$. Cutting \$100 million in that same year is one such pattern: it satisfies the budget set exactly, but the budget set does not require it, and it puts the whole burden on the people who happen to be there that year (the lecturer's "lay off your faculty for a day"). The level permanent cut spreads it over all future years: $x = rL = 100\,r/(1+r)$, which at 5 percent is $100\times 0.05/1.05 = 4.76$ million a year. It is far less than \$100 million because it never stops. (For a shock of $C$ a year for $N$ years the same reasoning gives $x = C(1 - (1+r)^{-N}) < C$, Section 5.1.)
>
> The answer is too optimistic (the cut too small) if the "one-off" assumption fails: if similar bills recur, their present values must be added to $L$ and the permanent cut is larger (Exercise 2). The answer also takes the loss as certain and the rate $r$ as known; since $x = 100\,r/(1+r)$ rises with $r$, a true rate above the assumed one would also make the computed cut too small.

> **Solution 5.2**
>
> One program has $L_1 = 100\,(1 - 1.05^{-10})/0.05 = 772.17$ million at date 0. The second program starts 35 years later: its payments are at years 36 to 45, so its value at year 35 is 772.17 and its value today is $772.17/1.05^{35}$. With $1.05^{35} = 5.516015$ this is 139.99. The third is $772.17/1.05^{70}$, with $1.05^{70} = 30.426426$, so it is 25.38. Total $L = 772.17 + 139.99 + 25.38 = 937.54$ million.
>
> Permanent cut: $x = 0.05\times 937.54 = 46.88$ million per year, compared with 38.61 million for the single program. The lecturer, speaking off the cuff about the same recurring case (programs again in year 35 and year 70) and starting from his 32 million inflation-adjusted figure, says the cut "would be much more than 32 million", perhaps 50 or 60 million. The exact real-rate calculation here, starting from 38.61 million, gives 46.88 million: larger, as he says, but a little below his guess.

> **Solution 5.3**
>
> (a) $a = (1 - 1.04^{-5})/0.04 = 4.451822$, so $L = 60\times 4.451822 = 267.11$ million and $x = 0.04\times 267.11 = 10.68$ million a year. (Check: $60\,(1 - 1.04^{-5}) = 60\times 0.178073 = 10.68$.)
>
> (b) The loss is 20 percent of \$12 billion, \$2.4 billion = 2400 million. $x = 0.04\times 2400 = 96$ million a year, and $96/1800 = 5.33$ percent of the budget.

> **Solution 5.4**
>
> (a) $P(7\%) = 6/1.07 + 6/1.07^2 + 106/1.07^3 = 97.3757$, above 97, so $y > 7\%$; $P(7.5\%) = 96.0992$, below 97, so $y < 7.5\%$.
>
> (b) $P(7.15\%) = 96.9903 < 97$ and $P(7.14\%) = 97.0159 > 97$. So $y$ lies between 7.14 and 7.15 percent; interpolating gives $y = 7.146\%$.
>
> (c) Current yield $6/97 = 6.186\%$. Ordering: coupon rate 6% $<$ current yield 6.186% $<$ yield 7.146%. For a discount bond the yield is above the coupon rate because the bondholder gains 3 at maturity.

> **Solution 5.5**
>
> With $z = 1/(1+y)$ the equation is $-100 + 230z - 132z^2 = 0$, that is $132z^2 - 230z + 100 = 0$. The discriminant is $230^2 - 4\cdot 132\cdot 100 = 52900 - 52800 = 100$, so $z = (230 \pm 10)/264$: $z = 240/264 = 0.909091$ giving $y = 10\%$, and $z = 220/264 = 0.833333$ giving $y = 20\%$. Check: at 10 percent $-100 + 209.09 - 109.09 = 0$; at 20 percent $-100 + 191.67 - 91.67 = 0$.
>
> The proof of Theorem 5.1 needs all payments after date 0 to be nonnegative, so that $g$ is monotone. Here $C_2 < 0$, so $g(y)$ is not monotone, and there are two solutions. Instead of the yield, discount at the market rates (zero prices $\pi_t$) and compute $\sum\pi_tC_t$, the present value, which is a single number.

> **Solution 5.6**
>
> With the notation of the proof of Theorem 5.2, $P - 100 = (c - 100r)a$ with $a > 0$ and $c - 100r < 0$, so $P < 100$. Since $P > 0$, $c/P < r$ is equivalent to $c < rP = 100r + r(c - 100r)a$, i.e. to $(c - 100r)(1 - ra) < 0$, i.e. to $(c - 100r)v^N < 0$. That is true because $c - 100r < 0$ and $v^N > 0$. So $c/P < r$.
>
> Numbers: $P = 4\times 4.212364 + 100\times 0.747258 = 16.8495 + 74.7258 = 91.5753$ and $4/91.5753 = 4.368\% < 6\%$.

> **Solution 5.7**
>
> Geometric average: $\sqrt{1.4\times 0.75} - 1 = \sqrt{1.05} - 1 = 2.47\%$.
>
> Fund values: \$200 grows to \$280; adding \$800 makes \$1,080; times 0.75 gives \$810. Investor cash flows: $C_0 = -200$, $C_1 = -800$, $C_2 = +810$. With $z = 1/(1+y)$: $810z^2 - 800z - 200 = 0$, so $z = (800 + \sqrt{800^2 + 4\cdot 810\cdot 200})/(2\cdot 810) = (800 + \sqrt{1\,288\,000})/1620 = (800 + 1134.90)/1620 = 1.194383$, and $y = 1/z - 1 = -16.27\%$.
>
> The investors paid in \$1,000 and took out \$810, so they lost money; the yield of −16.27 percent describes their experience, and the +2.47 percent describes a person who invested one dollar at the start and left it. Most of the money arrived before the bad year.

> **Solution 5.8**
>
> The recursion $\pi_n = (P_n - c_n\sum_{k<n}\pi_k)/(100 + c_n)$ gives $\pi_1 = 100.88/104 = 0.97$; $\pi_2 = (102.50 - 5\times 0.97)/105 = 97.65/105 = 0.93$; $\pi_3 = (104.68 - 6\times 0.97 - 6\times 0.93)/106 = 93.28/106 = 0.88$.
>
> Spot rates: $s_1 = 1/0.97 - 1 = 3.093\%$; $s_2 = 0.93^{-1/2} - 1 = 3.695\%$; $s_3 = 0.88^{-1/3} - 1 = 4.353\%$.
>
> Forward rates: $f_0 = 1/0.97 - 1 = 3.093\%$; $f_1 = 0.97/0.93 - 1 = 4.301\%$; $f_2 = 0.93/0.88 - 1 = 5.682\%$.

> **Solution 5.9**
>
> The replicating portfolio for a \$1 payment at date 2: buy $1/105$ of the 2-year bond (it pays $5/105$ at date 1 and 1 at date 2) and sell $(5/105)/104 = 0.000458$ of the 1-year bond to cancel the date-1 payment. Cost: $102.50/105 - 100.88\times 5/(105\times 104) = 0.976190 - 0.046190 = 0.930000 = \pi_2$.
>
> A dealer who pays 0.95 for the promise gives you 0.02 of arbitrage per dollar. Sell the promise, collect 0.95, buy the portfolio for 0.93, and use its payoff to meet the promise. For \$500,000: you collect \$475,000, buy $500\,000/105 = 4761.90$ units of the 2-year bond and sell $500\,000\times 5/(105\times 104) = 228.94$ units of the 1-year bond, at a cost of \$465,000, and keep \$10,000.

> **Solution 5.10**
>
> The fair forward price is $\pi_1/\pi_2 = 0.97/0.93 = 1.043011$. The bank pays $1.045$, more than fair. Take the contract (pay \$1 at date 1, receive 1.045 at date 2). Hedge: sell 1.045 zeros maturing at date 2 (receive $1.045\times 0.93 = 0.97185$) and buy one zero maturing at date 1 (pay 0.97). You keep $0.97185 - 0.97 = 0.00185$ today. At date 1 the zero pays \$1, which the contract takes; at date 2 the contract pays 1.045, which you owe on the zeros. On \$1 million: \$1,850.

> **Solution 5.11**
>
> From $1 + f_k = \pi_k/\pi_{k+1}$ the product is $\prod_{k=0}^{n-1}(1 + f_k) = \dfrac{\pi_0}{\pi_1}\cdot\dfrac{\pi_1}{\pi_2}\cdots\dfrac{\pi_{n-1}}{\pi_n} = \dfrac{\pi_0}{\pi_n} = \dfrac{1}{\pi_n}$, because $\pi_0 = 1$ and every middle term cancels. With $\pi_n = (1+s_n)^{-n}$ we get $(1 + s_n)^n = \prod(1 + f_k)$.
>
> So $1 + s_n$ is the geometric mean of $1 + f_0, \ldots, 1 + f_{n-1}$. If these factors strictly increase, the geometric mean of the first $n$ is below the last one, and adding a larger factor raises the mean. So $s_1 < s_2 < s_3 < f_2$.
>
> Numbers: $s_1 = 2\%$; $1 + s_2 = \sqrt{1.02\times 1.04} = 1.029951$, so $s_2 = 2.995\%$; $1 + s_3 = (1.02\times 1.04\times 1.06)^{1/3} = 1.039872$, so $s_3 = 3.987\%$. And $f_2 = 6\%$.

> **Solution 5.12**
>
> $\pi_1 = 1/1.05 = 0.952381$; $\pi_2 = 1/1.02^2 = 0.961169$. $1 + f_1 = \pi_1/\pi_2 = 0.952381/0.961169 = 0.990857$, so $f_1 = -0.914\%$, a negative forward rate.
>
> Arbitrage: since $\pi_2 > \pi_1$, sell a 2-year zero (receive 0.961169), buy a 1-year zero (pay 0.952381) and keep 0.008788 today. At date 1 you receive \$1 and put it in a drawer; at date 2 you take it out to pay your \$1 debt. Nothing is lost, since storing money costs nothing. So $\pi$ must be non-increasing.
>
> With $s_2 = 3\%$: $\pi_2 = 1/1.03^2 = 0.942596 < \pi_1 = 0.952381$, and $f_1 = 1.03^2/1.05 - 1 = 1.04\%$ is positive. A spot curve can fall as long as $s_2 \ge 1.05^{1/2} - 1 = 2.470\%$.

> **Solution 5.13**
>
> Backward induction ($C = 6, 6, 6, 106$):
>
> - $\mathrm{PV}_4 = 0$ and $\mathrm{PV}_3 = 106/1.06 = 100.0000$.
> - $\mathrm{PV}_2 = (6 + 100)/1.05 = 100.9524$.
> - $\mathrm{PV}_1 = (6 + 100.9524)/1.04 = 102.8388$.
> - $\mathrm{PV}_0 = (6 + 102.8388)/1.03 = 105.6688$.
>
> Returns: $(6 + 102.8388 - 105.6688)/105.6688 = 3.17/105.6688 = 3.000\%$; $(6 + 100.9524 - 102.8388)/102.8388 = 4.000\%$; $(6 + 100 - 100.9524)/100.9524 = 5.000\%$; $(106 + 0 - 100)/100 = 6.000\%$. Each equals the forward rate, as Theorem 5.7 says.
>
> $\mathrm{PV}_3 = 100$ because the last year's forward rate (6 percent) equals the coupon rate: the bond then pays $6 + 100 = 106$ for a value of 100, a return of exactly 6 percent with no capital change.

> **Solution 5.14**
>
> $a_{20} = (1 - 1.06^{-20})/0.06 = 11.469921$, so $p = 150\,000/11.469921 = 13\,077.68$ dollars.
>
> The balance after the 8th payment is the present value of the 12 remaining payments: $B_8 = p\,a_{12} = 13\,077.68\times 8.383844 = 109\,641.26$. (So 40,358.74 of principal has been repaid.)
>
> Year 9: interest $0.06\times 109\,641.26 = 6578.48$; principal $13\,077.68 - 6578.48 = 6499.21$ (the figures add to the payment up to rounding).

> **Solution 5.15**
>
> $\pi_1 = 1/1.01 = 0.990099$, $\pi_2 = 0.980296$, $\pi_3 = 0.980296/1.04 = 0.942592$, $\pi_4 = 0.942592/1.04 = 0.906339$. The 2-year bond with coupon 1 is par: $1\times\pi_1 + 101\pi_2 = 0.990099 + 99.009901 = 100$. The 4-year par coupon is $c = 100(1 - \pi_4)/\sum_{k=1}^{4}\pi_k = 100\times 0.093661/3.819326 = 2.4523$.
>
> Date-1 cash gain of the trade: $2.4523 - 1 = 1.4523$. At date 1: the long bond is worth $\mathrm{PV}_1 = (1 + f_0)\times 100 - c = 101 - 2.4523 = 98.5477$ and the short bond $101 - 1 = 100$, so the marked position is $-1.4523$. The total is zero, as Theorem 5.7 requires.

> **Solution 5.16**
>
> (a) By the definition of the dynamic present value (whose recursion is Theorem 5.6) with $C_k = p$ and every $f_j = r$, so that $\pi_k/\pi_t = (1+r)^{-(k-t)}$, $B_t = \sum_{k=t+1}^{N} p(1+r)^{-(k-t)} = p\sum_{j=1}^{N-t}(1+r)^{-j} = p\,a_{N-t}$ (a geometric sum).
>
> (b) At $t = 0$, $B_0 = p\,a_N = p\,(1 - (1+r)^{-N})/r$; solve for $p$.
>
> (c) From the recursion, $B_{t+1} = (1+r)B_t - p$, so $B_{t+1} - B_t = rB_t - p$. By (b), $p = rB_0/(1 - (1+r)^{-N}) > rB_0$ since $r > 0$, $B_0 > 0$ and the denominator is between 0 and 1. Now argue by induction on $t$ that $B_t \le B_0$ and $B_{t+1} < B_t$. The claim $B_t \le B_0$ holds for $t = 0$. If $B_t \le B_0$, then (multiplying by $r > 0$) $rB_t - p \le rB_0 - p < 0$, so $B_{t+1} < B_t \le B_0$, which is the claim for $t + 1$. So the balance decreases at every step.

> **Solution 5.17**
>
> (a) $a_{10} = (1 - 1.05^{-10})/0.05 = 7.721735$ and $1.05^{-10} = 0.613913$, so $P_0 = 9\times 7.721735 + 61.3913 = 130.8869$. Current yield $9/130.8869 = 6.876\%$.
>
> (b) One year later nine payments remain: $P_1 = 9\times 7.107822 + 100\times 0.644609 = 63.9704 + 64.4609 = 128.4313$. Return $= (9 + 128.4313 - 130.8869)/130.8869 = 6.5444/130.8869 = 5.000\%$, with a price change of $-2.4557$.
>
> (c) The 5.000 percent total return is the number comparable with the market rate. The 6.876 percent current yield is higher only because the bond is a premium bond whose price will fall; Theorem 5.2 guarantees it exceeds the market rate whenever the coupon (9) exceeds 5.

## 5.9 Summary

Fisher's present-value principle can be applied to institutions, to investments and to the market itself. A long-lived institution has one budget set, over its whole life, and a shock of present value $L$ is met by a permanent cut $rL$ (Section 5.1). The **yield** of a stream of cash flows is the rate that makes its present value zero; it is unique for a bond, may fail to be unique or informative otherwise, and a premium bond's **current yield** always exceeds the market rate (Section 5.2). The zero prices $\pi_t$ are found from coupon-bond prices by replication, or all at once by solving $M\boldsymbol{\pi} = \mathbf{P}$, and any other price offers an arbitrage (Section 5.3). From $\pi_t$ come the spot rates and the forward rates $1 + f_t = \pi_t/\pi_{t+1}$, which in a world of certainty are the future interest rates (Section 5.4). Values then move along the forward curve by $\mathrm{PV}_t = (C_{t+1} + \mathrm{PV}_{t+1})/(1 + f_t)$, computed by backward induction (Section 5.5); marked to market, every asset earns the forward rate, so cash profit alone misleads, as in the premium bond and the carry trade (Section 5.6). A mortgage's remaining balance is a dynamic present value, and amortization is its decline (Section 5.7).

- Permanent cut for a temporary shock: $x = rL$, and for $C$ for $N$ years $x = C(1 - (1+r)^{-N})$.
- Yield: $\sum C_t/(1+y)^t = 0$; unique for positive payments (Theorem 5.1).
- Zero prices: $\boldsymbol{\pi} = M^{-1}\mathbf{P}$; any other quote is an arbitrage (Theorem 5.3).
- Forward rate: $1 + f_t = \pi_t/\pi_{t+1}$ and $\pi_n = \prod_{k<n}(1 + f_k)^{-1}$.
- Dynamic present value: $\mathrm{PV}_t = (C_{t+1} + \mathrm{PV}_{t+1})/(1 + f_t)$; marked-to-market return $= f_t$.
- Mortgage: $B_t = p\,a_{N-t}$ and $B_{t+1} = (1 + r)B_t - p$.

## Sources

Main course materials (Yale Open Courses, ECON 251, *Financial Theory*, Professor John Geanakoplos, https://oyc.yale.edu/economics/econ-251):

- Lecture 8, "How a Long-Lived Institution Figures an Annual Budget; Yield" (https://oyc.yale.edu/economics/econ-251/lecture-8): the Yale budget and endowment calculation, real versus nominal mortgage payments, the hedge-fund example, yield to maturity and internal rate of return, current yield.
- Lecture 9, "Yield Curve Arbitrage" (https://oyc.yale.edu/economics/econ-251/lecture-9): multiple yields, the five-bond example, replication and duality, zero-coupon prices, forward rates, perfect foresight.
- Lecture 10, "Dynamic Present Value" (https://oyc.yale.edu/economics/econ-251/lecture-10), first half only: dynamic present values, marking to market, the premium-bond and carry-trade examples, mortgages and backward induction, remaining balance and amortization. The second half of that lecture (Social Security) is left to Chapter 6.

All numbers in the examples are either quoted from these lectures (the five-bond market, the \$100 million program, the 8-coupon 30-year mortgage at 7 percent, the \$100,000 mortgage at 2.3 percent) or computed by the author; the hedge-fund example, the carry-trade numbers, Theorem 5.2's proof and all exercises are original. No exercise is adapted from a course problem set; the problem sets were not consulted for this chapter. Real market data (the yield curves shown in Lecture 9) are described only as the lecturer described them. The statements about Yale's history, mortgage history and the suspension of mark-to-market rules are the lecturer's account and have not been independently checked.
