## 7.1 The simple products that the whole market stands on

Suppose you are asked to price a 10-year contract in which you pay 5% a year and receive a floating rate, or to decide how many contracts of another kind you must sell to protect a portfolio against a one-basis-point move in rates. There is no random-walk model for the rate in the question, no option, no volatility. Yet these questions are asked, and answered with real money, thousands of times a day. They belong to the world of **linear rates products**: contracts whose payoff is either fixed in advance or a *linear* function of an interest rate.

Lecture 7 of 18.642 is a guest lecture by Andrew Gunstensen, who heads quantitative strategies at Mizuho in New York. He describes four main families: vanilla bonds, interest rate swaps, interest rate futures and certificates of deposit. He is candid that this is a "very nonmathy" talk by the standards of the course, and that he cares more about what problem is being solved than about the machinery. This chapter keeps his order of topics (rates, products, curves, hedging, P&L attribution, a glimpse of the market's structure, bonds) but it fills in the algebra that a slide skips, so that every formula can be checked with a pencil.

Why care about products that need no stochastic calculus? The lecture gives three reasons, and the chapter will return to each.

- **Size.** The lecture quotes bonds outstanding of about 128 trillion dollars (ICMA, 2020), interest rate swaps outstanding of 573 trillion dollars (BIS, 2023) and SOFR futures open interest above 10 trillion dollars of notional. US Treasuries trade about 900 billion dollars a day and swaps about 800 billion. These are the largest and most liquid markets in the world.
- **Hedging.** More complicated products are hedged with linear ones.
- **Inputs.** Almost every complicated model needs a discounting curve as an input, and that curve is built from linear products. "You start from the simple stuff and you build your models up", as the lecturer says.

There is a fourth reason, and it is a warning. The lecture notes that these products were "previously thought very simple" but that after 2008 funding, clearing and margining exposed real subtleties. By the end of the chapter you should see why: even a swap valuation depends on which interest rate you use to discount, and that choice is not a matter of taste.

The whole chapter rests on one object, the **discount factor** $Z(t)$: the price today of one unit of currency delivered at time $t$. Everything else (rates, forwards, swap values, bond prices) is a rearrangement of discount factors. Chapter 1 introduced discounting and the yield of a bond; here the discount factors are not given, they must be *estimated from market prices*, and that is the real problem.

> **Key idea: what "linear" means**
>
> A product is linear in rates when its value is a fixed cash flow, or a fixed multiple of a rate, discounted by $Z(t)$. A fixed cash flow $F$ at time $t$ is worth $F\,Z(t)$; a payment of $N f \Delta$ (notional times rate times accrual fraction) is worth $N f \Delta\, Z(t)$. Values are *sums* of such terms, so the value of a book of linear products is, for a given curve, a sum of the values of its parts. Nonlinearity enters only through the curve itself, and later through bond yields.

## 7.2 Interest, present value and why funding equals discounting

### The problem

You will receive a fixed payment $F$ at a future time $t$. What is it worth today? Chapter 1 answered by discounting at "the" interest rate. But which rate? A bank has a savings rate, a borrowing rate, a government-bond rate, a rate for lending to other banks. The lecture gives a clean answer, and it is the single sentence the speaker asks the audience to remember: *funding and discounting are the same*.

### Interest and present value

An interest rate $r$ is a rate at which you earn interest on a principal. For a principal of 1 invested for a period of $\Delta$ years, the **simple interest** is $r\,\Delta$, so the amount grows to $1 + r\Delta$. In the lecture's convention, which is the usual one for US dollar money markets, $\Delta$ is the number of days divided by 360 (the "actual/360" day count). A payment $F$ made at the end of the period therefore has present value

$$
P = \frac{F}{1 + r_d\,\Delta},
$$

where $r_d$ is the **discounting rate**. This is the lecture's first formula on interest rates. It leaves open what $r_d$ should be, and the lecture notes that it "can be difficult to directly observe". The rest of this section shows how the market decides.

### The funding argument

The lecture's argument imagines a trader who buys the right to receive $F$ at time $t$. The trader does not pay from a bottomless pocket but *borrows* the purchase price $P$ at the funding rate $r_f$. Watch one day, from time $t_0$ to $t_1$, with $\delta = 1/360$ the length of a day in years, and ask what happens to the trader's cash.

1. The trader pays interest on the borrowing: $I(t_1) = P(t_0)\, r_f\, \delta$.
2. The contract, being one day closer to payment, becomes more valuable. If it is valued by discounting at the overnight rate $r_d$, compounded day by day, then each day that passes removes one discounting factor $1/(1 + r_d\,\delta)$, so $P(t_1) = P(t_0)(1 + r_d\,\delta)$ and the increase in value is $\Delta P = P(t_0)\, r_d\, \delta$. (With a single simple rate over the whole period, as in the formula above, the one-day growth is only approximately $r_d\,\delta$: in Worked example 7.1 below it is $0.013719\%$ against $r_d/360 = 0.013889\%$. The conclusion is the same.)

Both quantities have the same form: today's value times a rate times $\delta$. They differ only in the rate. If $r_d > r_f$, the contract gains more each day than the loan costs, and the trader could scale the position up without limit and make a riskless profit. If $r_d < r_f$, the trader should do the opposite trade. Neither can persist in a market without arbitrage, so

$$
r_d = r_f .
$$

> **Key idea: funding equals discounting**
>
> Cash flows must be discounted at the rate at which the holder of the position can fund it. The lecture assumes SOFR or an OIS-type rate (a rate tied to overnight borrowing) for discounting in the dollar market. "Which curve discounts?" is therefore a question about funding, not about taste. This is why the post-2008 world, in which different banks fund at different rates and collateral terms matter, made vanilla pricing harder.

Where does the argument stop being valid? It treats the funding rate as one number, the same for borrowing and lending, and ignores credit and collateral terms. Real desks differ on these, and the lecture lists funding, clearing and margining as precisely the sources of post-2008 complexity.

> **Worked example 7.1: a payment of 1000 in 90 days**
>
> Take $F = 1000$, $\Delta = 90/360 = 0.25$ and a funding rate $r_f = 5\%$. The value today is $P = 1000/(1 + 0.05 \times 0.25) = 1000/1.0125 = 987.654$.
>
> Funding it costs $987.654 \times 0.05/360 = 0.1372$ of interest per day. After the 90 days the loan has grown to $987.654 \times 1.0125 = 1000$, exactly the payment received: the position is self-financing, which is what the no-arbitrage argument demands.
>
> Now suppose a careless desk discounts at $4\%$ while still funding at $5\%$. It would value the payment at $1000/1.01 = 990.099$, pay that, borrow it at 5%, and owe $990.099 \times 1.0125 = 1002.475$ at maturity against receiving 1000: a certain loss of $2.475$. The desk's valuation is wrong, not merely different.

### Discount factors

Define the **discount factor** $Z(t)$ as the present value of one unit paid at time $t$. With a single simple rate over a period of length $\Delta$ we have $Z = 1/(1 + r\Delta)$, the form the lecture says "you are going to see all over the place". For longer horizons there is no single rate: each maturity may have its own, and $Z$ becomes a function of $t$. That function is the subject of the next sections. Two properties we will use all the time: $Z(0) = 1$ (a payment today is worth itself), and $Z$ is decreasing in $t$ whenever *forward* rates (Section 7.4) are positive. Positive rates to each maturity are not quite enough: $Z(t_1) > Z(t_2)$ for $t_1 < t_2$ says exactly that the forward rate between $t_1$ and $t_2$ is positive.

## 7.3 Reference rates: from LIBOR to SOFR

Before building curves we need to know *which* rates are observed. The lecture gives a short history that matters to understand current conventions.

LIBOR was the first widely used reference rate, invented in the 1960s for syndicated lending. The first interest rate swaps were done in the early 1980s, and by the 1990s and 2000s the market had grown to more than 350 trillion dollars of swaps. After 2008 its weaknesses became clear: it is an *unsecured* rate, few transactions actually underlay some tenors (the speaker mentions tenors with perhaps three transactions in six months), and it could be manipulated. Replacement rates were created in each major currency. In the US the replacement is **SOFR**, the Secured Overnight Financing Rate, which the lecture describes as the average of overnight repurchase (repo) transactions backed by government bonds (strictly, the New York Fed publishes a volume-weighted *median* of those transaction rates), with roughly 800 billion dollars of daily volume behind it. The US migration of about 350 trillion dollars of swaps was completed in June 2023.

A *repo* is a loan collateralised by a bond: you hand over bonds, receive cash, and later reverse the trade. Real money changes hands in size, which is why SOFR is hard to manipulate. The lecture also lists the features that complicate matters: SOFR is a **daily** rate; it is a **secured** rate, whereas banks prefer unsecured lending rates (when bank credit deteriorates a floating loan indexed to an unsecured rate pays more, a "right-way" feature that SOFR lacks); and when it is compounded into a longer rate, the compounded rate is only known at the *end* of the period ("set in arrears"). Other rates mentioned include Term SOFR, a forward-looking rate published by the CME and fitted to SOFR futures, and the Fed Funds rate.

### From a daily rate to a term rate

Almost nobody wants to pay interest daily, so a daily rate must be turned into a rate over a longer period. The lecture gives two standard ways. Let the period contain business days $i = 1, \ldots, n$, let $r_i$ be the SOFR fixing for day $i$ and let $d_i$ be the number of calendar days for which that fixing applies (a Friday fixing applies for three days over the weekend, so $d_i = 3$; the other weekdays have $d_i = 1$). Let $D = \sum_i d_i$ be the total number of days. The **compounded** rate is

$$
R_{\text{comp}} = \frac{360}{D}\left[\prod_{i=1}^{n}\left(1 + \frac{r_i\, d_i}{360}\right) - 1\right],
$$

and the **simple average** is

$$
R_{\text{avg}} = \frac{1}{D}\sum_{i=1}^{n} r_i\, d_i .
$$

Compounding reinvests each day's interest; averaging does not. For small rates and short periods the two are close; they differ by the effect of daily interest on interest. The lecture notes that most US dollar products use the compounded version because it is simpler to calibrate and does not need the small volatility correction that averaging requires, and that for a market maker with bid-offer spreads of a few tenths of a basis point, such differences matter.

> **Worked example 7.2: a week of SOFR**
>
> A week has Monday to Thursday fixings of 5.30%, 5.31%, 5.32%, 5.30% (each for one day) and a Friday fixing of 5.33% applying for three days, so $D = 7$. The compounding factor is the product of $1 + r_i d_i/360$ over the five fixings, namely $(1 + 0.0530/360)(1 + 0.0531/360)(1 + 0.0532/360)(1 + 0.0530/360)(1 + 3 \times 0.0533/360) = 1.0010343$.
>
> Hence $R_{\text{comp}} = \tfrac{360}{7} \times 0.0010343 = 5.3192\%$. The simple average is $R_{\text{avg}} = (5.30 + 5.31 + 5.32 + 5.30 + 3 \times 5.33)/7 = 5.3171\%$. The gap is 0.2 basis points, small but not negligible: the lecture quotes swap bid-offer spreads of a few tenths of a basis point, so the convention must be stated precisely.

## 7.4 Building blocks for the curve: deposits, futures and forwards

The lecture's plan is to price each liquid product as a function of the discounting curve, then *invert*: find the curve that reproduces all market prices. This section prices the two simplest products and derives the forward rate that links curve and swaps.

### Cash deposits and certificates of deposit

A certificate of deposit (CD) is short-term bank borrowing. If you invest 1 at a rate $r$ for a period $\Delta$ you receive $1 + r\Delta$ at the end, so the discount factor to the end of the period is

$$
Z = \frac{1}{1 + r\,\Delta}.
$$

These rates are directly observable (one-month to about one-year tenors), so they pin down the front end of the curve. The lecture adds a practical point: a swaps desk often cannot trade them, because a CD is a *funded* product: to buy a 100 million dollar CD you must find 100 million dollars of cash, and desks prefer derivatives that need little cash upfront.

> **Worked example 7.3: discount factors from deposits**
>
> A 3-month deposit at 4.5% gives $Z(0.25) = 1/(1 + 0.045 \times 0.25) = 0.988875$. A 6-month deposit at 4.5% gives $Z(0.5) = 1/(1 + 0.045 \times 0.5) = 0.977995$. The nearer payment is worth more because less discounting has been applied.

### Interest rate futures

SOFR futures trade actively on one-month and three-month contracts. The three-month contract settles on the *compounded* rate over three months and runs from one IMM date to the next (the third Wednesday of March, June, September and December); the one-month contract settles on the *average* rate over a calendar month. The contract price is quoted as

$$
\text{price} = 100 - \text{rate},
$$

so a settlement rate of 5% corresponds to a price of 95. The convention exists so that, as with bonds, a rising market means rising prices. The lecture writes the forward rate implied by an observed futures price as

$$
f = 100 - P_{\text{fut}} - \text{cvx},
$$

in percent, where $\text{cvx}$ is a small **convexity adjustment**. It arises because futures are margined daily: gains and losses are paid in cash every day. A rate-futures holder who gains (rates have fallen, the price rose) receives margin that must then be reinvested at *lower* rates, and one who loses must fund margin at *higher* rates. The correlation between the margin flows and the reinvestment rate makes the futures rate slightly different from the forward rate of a non-margined contract. The lecture says it can be estimated from a model, or absorbed by fitting swaps and futures together.

> **Worked example 7.4: reading a futures price**
>
> A three-month SOFR future trades at 94.80. The implied rate is $100 - 94.80 = 5.20\%$. With a convexity adjustment of 0.01 (one basis point) the forward rate is $5.20 - 0.01 = 5.19\%$. If the price rises from 94.80 to 94.85, the implied rate fell by five basis points; on 1 million dollars of notional and a 0.25-year period one basis point is worth $1{,}000{,}000 \times 0.25 \times 0.0001 = \$25$, so the holder of a long contract gains $5 \times 25 = \$125$.

### Forward rates by replication

A swap's floating leg pays rates that are not yet known. The lecture's key observation is that, given discount factors, the unknown forward rate can be *replicated with fixed flows*, so it is determined by $Z$. Take a future period from $t_{1}$ to $t_{2}$ of length $\Delta = t_2 - t_1$, and ask what simple rate $f$ for that period is *fair today*.

Suppose you agree today to lend 1 at time $t_1$ at the rate $f$, to be repaid $1 + f\Delta$ at $t_2$ (a *forward loan*). Such an agreement costs nothing to enter, so at the fair rate its present value must be zero. Its two cash flows are 1 paid out at $t_1$ and $1 + f\Delta$ received at $t_2$, and each is a fixed amount, so we can value them with discount factors.

To see that this valuation is forced, not assumed, build the following position, using a notional of 1.

1. Buy one zero-coupon bond maturing at $t_1$. It costs $Z(t_1)$ today and pays 1 at $t_1$.
2. Enter the forward loan: at $t_1$ lend the 1 the bond has just paid, at the rate $f$ until $t_2$. At $t_2$ you receive $1 + f\Delta$.

The bond's 1 at $t_1$ is exactly what you lend, so the net cash flows are $-Z(t_1)$ today and $+(1 + f\Delta)$ at $t_2$, nothing else. Buying $1 + f\Delta$ zero-coupon bonds maturing at $t_2$ gives the same single receipt at $t_2$ and costs $(1 + f\Delta)Z(t_2)$ today. Two strategies with identical future cash flows must cost the same today (otherwise buy the cheap one, sell the dear one and pocket the difference), so the forward loan's own flows, 1 out at $t_1$ (present value $-Z(t_1)$) and $1 + f\Delta$ in at $t_2$ (present value $(1 + f\Delta)Z(t_2)$), must sum to zero:

$$
-Z(t_1) + (1 + f\,\Delta)\,Z(t_2) = 0
\quad\Longrightarrow\quad
1 + f\,\Delta = \frac{Z(t_1)}{Z(t_2)}
\quad\Longrightarrow\quad
f = \frac{1}{\Delta}\left(\frac{Z(t_1)}{Z(t_2)} - 1\right).
$$

This is the lecture's forward-rate formula. It says the forward rate is the *growth rate of the discount factor ratio*: the forward is high when the discount factor drops steeply between $t_1$ and $t_2$.

> **Worked example 7.5: a forward rate**
>
> With $Z(0.5) = 0.9780$ and $Z(1.0) = 0.9560$ the 6-month rate starting in six months is $f = (0.9780/0.9560 - 1)/0.5 = 2 \times 0.0230126 = 4.6025\%$.
>
> Sanity check by investing: 1 invested for six months at the (simple) rate implied by $Z(0.5)$ grows to $1/0.9780 = 1.02249$; reinvested for six more months at $f$ it grows to $1.02249 \times (1 + 0.5 \times 0.046025) = 1.02249 \times 1.0230125 = 1.0460 \approx 1/0.9560 = 1.0460$. Rolling two six-month periods reproduces the one-year growth. That is what "no arbitrage" means for forwards.

This formula has a consequence that is easy to miss. The rate $f$ is a *simple* forward over a fixed period. If you make the period shorter and shorter you obtain the instantaneous forward rate $f(t) = -\tfrac{d}{dt}\ln Z(t)$, the object that the spline interpolators of Section 7.6 treat.

The figure below draws the replication of Worked example 7.5 on a timeline. Read it left to right: the bond bought today, the 1 it pays at $t_1$ lent straight back out, and the single receipt at $t_2$. Notice that no unknown appears except $f$, and that it is pinned down by two bond prices.

<!-- visual:f7-1 -->

## 7.5 Vanilla interest rate swaps

### What a swap is

An **interest rate swap** is an agreement to exchange periodic cash flows over the life of the trade. In the vanilla case one side, the *fixed payer*, pays a fixed rate $C$ fixed on the trade date; the other side pays a floating rate observed periodically (compounded SOFR in the US dollar market today). Only the interest is exchanged, on an agreed notional $N$, never the notional itself. The lecture lists why swaps are so popular: they convert fixed-rate risk into floating-rate risk (and back), they are off balance sheet and cheap to fund because no principal changes hands, they can be customised, and they are the most liquid interest rate derivative. A comment from the room recalled that in the 1980s a fixed rate could be far cheaper for a highly rated company than for a weaker one, so two borrowers could each borrow where they had an advantage and swap the result; the lecturer thought the market had moved well past that. We call the party that pays fixed the **payer** and the party that receives fixed the **receiver**.

### Rolling out the cash flows

Before any valuation the swap must be turned into a list of dates. The lecture's USD rollout runs as follows.

1. Today gives the *trade date*.
2. Trade date plus the *spot rule* (typically two business days) gives the *effective date*, when interest starts accruing.
3. Effective date plus the *tenor* gives the *unadjusted maturity date*.
4. Step backwards from the maturity in multiples of the payment frequency to get the *unadjusted roll dates*.
5. Apply the *adjustment rule* (shift to a business day under a holiday calendar) to get the *accrual dates*.
6. The start of each accrual period plus the *reset rule* gives the *rate quote date*; the end plus the *payment date rule* gives the *payment date*.

None of this is mathematically deep, and the lecturer guesses that at least 90% of the problems in swaps are date-related. He tells of a standard data source holding 294 distinct dollar holiday calendars, and notes that holidays change (new national holidays have been added). A 10-year swap with annual payments has 10 accrual periods, each with a payment date. For each period $j$ we need two numbers: the **accrual fraction** $\Delta_j$ (the length of period $j$ in years under the swap's day-count convention, close to 1 for an annual swap) and the discount factor $Z(t_j)$ at its payment date. Our worked examples use $\Delta_j = 1$ exactly so that the mathematics is visible; real swaps use actual day counts.

<!-- visual:f7-2 -->

The figure shows a 3-year annual swap as two rows of arrows on a timeline: the fixed leg with equal coupons $C\Delta$, and the floating leg with unequal amounts $f_j \Delta_j$ that are unknown until the rate is set. Notice that the fixed row can be written down today but the floating row cannot; the next two subsections are about how to value each row anyway.

### The fixed leg

The fixed leg is a list of known payments, so its value is the discounted sum. For notional $N$ and payment dates $t_1, \ldots, t_n$:

$$
V_{\text{fix}} = N \sum_{j=1}^{n} C\, \Delta_j\, Z(t_j) = N\, C\, A,
\qquad A = \sum_{j=1}^{n} \Delta_j\, Z(t_j).
$$

The quantity $A$ is called the **annuity** (or PV01 per unit of rate, as Section 7.7 explains): it is the present value of receiving 1 per year, paid with accruals $\Delta_j$, over the swap's life. The fixed leg is *proportional* to $C$, which is what makes the product linear.

### The floating leg

The floating leg pays, at $t_j$, the amount $N f_j \Delta_j$ where $f_j$ is the floating rate for period $j$. Its value is $V_{\text{flt}} = N \sum_j f_j \Delta_j Z(t_j)$. The difficulty named in the lecture is that $f_j$ is not known: it sets at the start of the period ("set in advance") or at its end ("set in arrears"), and so there are two curves in play: one to project the index rates $f_j$, another to discount. In the vanilla SOFR swap these are the same curve, and then the lecture's replication argument (Section 7.4) gives the projected rate in terms of discount factors:

$$
f_j = \frac{1}{\Delta_j}\left(\frac{Z(t_{j-1})}{Z(t_j)} - 1\right),
\qquad\text{so}\qquad
f_j \Delta_j Z(t_j) = Z(t_{j-1}) - Z(t_j).
$$

Substituting, the sum telescopes. Write it out, with $t_0$ the effective date:

$$
\begin{aligned}
\sum_{j=1}^{n} f_j \Delta_j Z(t_j)
&= \big[Z(t_0) - Z(t_1)\big] + \big[Z(t_1) - Z(t_2)\big] + \cdots + \big[Z(t_{n-1}) - Z(t_n)\big] \\
&= Z(t_0) - Z(t_n).
\end{aligned}
$$

Every interior discount factor appears once with a plus sign and once with a minus sign, and cancels. This gives a result the lecture does not state on its slides but that follows immediately from them (it is a standard consequence of the single-curve setting):

> **Theorem 7.1 (value of a single-curve floating leg)**
>
> Suppose the accrual periods are consecutive, period $j$ running from $t_{j-1}$ to $t_j$ and paid at $t_j$, and each floating payment $N f_j \Delta_j$ is valued at the simple forward rate $f_j$ implied by the same curve that discounts. Then the floating leg of notional $N$, starting at $t_0$ and ending at $t_n$, has present value $V_{\text{flt}} = N\,[Z(t_0) - Z(t_n)]$, which equals $N\,[1 - Z(t_n)]$ when the swap starts today ($Z(t_0) = 1$).

**Proof.** This is the telescoping computation above. ∎

Economically: lending $N$ at $t_0$ and rolling the loan at each period's floating rate produces exactly the floating payments plus $N$ back at $t_n$, and (each period being a fair forward loan) this rolling loan is worth zero. So the floating payments alone are worth the same as receiving $N$ at $t_0$ and paying $N$ at $t_n$, that is $N[Z(t_0) - Z(t_n)]$. A sanity check at the extreme: a one-period swap has $V_{\text{flt}} = N(1 - Z(t_1))$, and by Section 7.4 this is $N f \Delta Z(t_1)$ since $f\Delta = 1/Z(t_1) - 1$. ✓.

The theorem holds only if projection and discounting use one curve, the floating rate is the plain forward rate and each period is paid at its own end date. If the index is set in arrears with convexity effects, has a spread, lives on a different curve, or is paid a few days after the accrual end (a payment lag), the clean cancellation breaks, and the lecture warns of "many variations of this structure".

### Value and par rate

The value of the swap to the fixed payer is what the floating leg is worth minus what the fixed leg is worth:

$$
V_{\text{payer}} = N\Big[\,Z(t_0) - Z(t_n) - C\,A\,\Big],
\qquad
V_{\text{receiver}} = -V_{\text{payer}} .
$$

A swap is usually traded at, or very near, zero present value. The fixed rate that makes $V = 0$ is the **par swap rate**. Setting $V_{\text{payer}} = 0$ and solving the linear equation for $C$:

$$
S = \frac{Z(t_0) - Z(t_n)}{\sum_{j=1}^{n} \Delta_j\, Z(t_j)} = \frac{Z(t_0) - Z(t_n)}{A}.
$$

This is the lecture's "implied swap rate" formula written with the floating leg already simplified (the lecture writes it as a ratio of sums of forward rates times discount factors, which equals this). The par rate is *observable*: it is the number on a trader's screen for each maturity. That makes it the natural input for finding $Z$, which we do in Section 7.6. The value of any swap with fixed rate $C$ then follows from the market's par rate $S$ in one line:

$$
V_{\text{payer}} = N\,(S - C)\,A .
$$

Because $Z(t_0) - Z(t_n) = S A$ by the definition of $S$, we have $V_{\text{payer}} = N(SA - CA)$, the formula above. Read it as a rule of thumb: an off-market swap is worth the rate difference (as a decimal) times the annuity times the notional; equivalently, the difference in basis points times $N A \times 0.0001$, the value of one basis point a year.

> **Worked example 7.6: valuing an off-market swap**
>
> Use discount factors $Z(1) = 0.961538$, $Z(2) = 0.920936$, $Z(3) = 0.881164$ (they come from the curve built in Section 7.6) and annual accruals $\Delta_j = 1$. The annuity is $A = 0.961538 + 0.920936 + 0.881164 = 2.763638$. Consider a 3-year swap with notional 100 million dollars paying fixed at $C = 3.5\%$.
>
> - Fixed leg: $100\,\text{m} \times 0.035 \times 2.763638 = 9{,}672{,}733$.
> - Floating leg: $100\,\text{m} \times (1 - 0.881164) = 11{,}883{,}644$ (computed from unrounded factors; with the six-digit factors shown the arithmetic gives 11,883,600).
> - Payer value: $11{,}883{,}644 - 9{,}672{,}733 = 2{,}210{,}910$.
> - Par rate: $S = (1 - 0.881164)/2.763638 = 4.30\%$, and the shortcut gives the same value: $100\,\text{m}\times(0.043 - 0.035)\times 2.763638 = 2{,}210{,}910$.
>
> The payer is paying 3.5% on a swap whose fair fixed rate is 4.30%, so the payer holds a valuable contract: 80 basis points per year, for three years, discounted.

## 7.6 Building the yield curve

### The problem

Section 7.5 values swaps *given* discount factors; the market gives us the opposite: observable prices of deposits, futures and swaps, and no discount factors. The **yield curve** (or discount curve) is the function $t \mapsto Z(t)$ that reprices all these instruments simultaneously. The lecture's recipe has three steps.

1. **Parameterise** the curve by a finite set of knot times $t_i$ and values $Z(t_i)$ (the lecture writes this as parameters at the knots).
2. **Interpolate**: choose a rule that gives $Z(t)$ for $t$ between the knots.
3. **Fit** the values $Z(t_i)$ to the observed market prices.

The knots are most simply the maturity dates of the calibration instruments, but the lecture says other choices (such as dates of central bank meetings) can be better, depending on the interpolation method.

### Bootstrapping from par swap rates

Suppose annual par swap rates $S_1, \ldots, S_n$ are observed for swaps starting today ($t_0 = 0$, so $Z(t_0) = 1$) with maturities $1, \ldots, n$ years, with $\Delta_j = 1$. The par condition for the $k$-year swap says its payer value is zero: $1 - Z_k = S_k \sum_{j=1}^{k} Z_j$, where $Z_j = Z(j)$. Separate the last term of the sum:

$$
1 - Z_k = S_k\left(\sum_{j=1}^{k-1} Z_j + Z_k\right)
\quad\Longrightarrow\quad
Z_k\,(1 + S_k) = 1 - S_k \sum_{j=1}^{k-1} Z_j
\quad\Longrightarrow\quad
Z_k = \frac{1 - S_k \sum_{j=1}^{k-1} Z_j}{1 + S_k}.
$$

This is *bootstrapping*: the first rate gives $Z_1 = 1/(1 + S_1)$, which feeds into the second, and so on. Each step involves only quantities already found, so no equation system needs to be solved. For general accruals the denominator becomes $1 + S_k \Delta_k$ and the sum carries the factors $\Delta_j$.

> **Worked example 7.7: a five-year curve**
>
> Take annual par rates $S = (4.00\%, 4.20\%, 4.30\%, 4.35\%, 4.40\%)$ for 1 to 5 years.
>
> - $Z_1 = 1/1.04 = 0.961538$.
> - $Z_2 = (1 - 0.042 \times 0.961538)/1.042 = 0.959615/1.042 = 0.920936$.
> - $Z_3 = (1 - 0.043 \times 1.882475)/1.043 = 0.919054/1.043 = 0.881164$, using $0.961538 + 0.920936 = 1.882475$ (unrounded).
> - $Z_4 = (1 - 0.0435 \times 2.763638)/1.0435 = 0.879782/1.0435 = 0.843107$.
> - $Z_5 = (1 - 0.044 \times 3.606745)/1.044 = 0.841303/1.044 = 0.805846$.
>
> From the discount factors, the annually compounded **zero rate** to $t$ years is $z(t) = Z(t)^{-1/t} - 1$, and the annual **forward rate** for year $j$ is $f_j = Z_{j-1}/Z_j - 1$ (with $Z_0 = 1$, Section 7.4 with $\Delta = 1$).
>
> | Maturity (years) | Par rate | Discount factor | Zero rate | Forward for the year |
> |---|---|---|---|---|
> | 1 | 4.00% | 0.961538 | 4.0000% | 4.0000% |
> | 2 | 4.20% | 0.920936 | 4.2042% | 4.4088% |
> | 3 | 4.30% | 0.881164 | 4.3072% | 4.5136% |
> | 4 | 4.35% | 0.843107 | 4.3589% | 4.5139% |
> | 5 | 4.40% | 0.805846 | 4.4118% | 4.6238% |
>
> Check: reprice the 5-year par swap. $1 - Z_5 = 0.194154$ and $S_5 \times A_5 = 0.044 \times 4.412591 = 0.194154$ ✓.

The figure below plots the table: discount factors fall smoothly, the zero rates rise slowly, and the forward rates sit above the zero rates. Look at why: a zero rate is a kind of *average* of the forwards up to that date, and when the forwards are increasing, the average of earlier ones is lower than the latest forward.

<!-- visual:f7-3 -->

### Interpolation

Between knots the curve must be filled in. The lecture describes two methods.

**Constant forward (the "CDF" spline).** Assume the forward rate is constant between knots. Let two knots be at $t_k$ and $t_{k+1}$, with $h = t_{k+1} - t_k$ and the continuously compounded forward $f = -\tfrac{d}{dt}\ln Z(t)$. If $f$ is constant on the interval, then $\ln Z$ is a straight line there, which means

$$
\ln Z(t) = \ln Z(t_k) + \frac{t - t_k}{h}\,\big[\ln Z(t_{k+1}) - \ln Z(t_k)\big],
\qquad
f = \frac{\ln Z(t_k) - \ln Z(t_{k+1})}{h}.
$$

So "constant forwards between knots" is the same thing as "linear interpolation of $\ln Z$" (the lecture's list says this too). The method is very fast and *local*: moving one knot changes the curve only on the two adjacent intervals. The price is a forward curve that jumps at each knot, with a characteristic staircase shape.

**Cubic spline.** Fit a cubic polynomial $\sum_{k=0}^{3} a_k (t - t_i)^k$ on each interval and require the curve and its first and second derivatives to be continuous at the knots. This yields a very smooth curve and is reasonably fast, but a change in one knot moves the whole curve (the method is *global*).

> **Worked example 7.8: two interpolations of the same knots**
>
> With $Z(1) = 0.961538$ and $Z(2) = 0.920936$, what is $Z(1.5)$? Constant forward: $\sqrt{Z(1)\,Z(2)} = \sqrt{0.961538 \times 0.920936} = 0.941018$ (halfway on the log scale is the geometric mean). Linear in $Z$: $(0.961538 + 0.920936)/2 = 0.941237$. The two disagree in the fourth decimal, which is about 2 basis points of notional, and that is not nothing for a market maker. The constant-forward interpolation gives a continuously compounded forward of $\ln(0.961538/0.920936) = 4.3144\%$ throughout the second year.

### Calibration

Each calibration instrument $i$ has a pricing function of the curve and a market price. Define the **residual**

$$
g_i(\mathbf{Z}) = \text{PV}_i(\mathbf{Z}) - \text{PV}_i^{\text{mkt}},
$$

where $\mathbf{Z}$ is the vector of knot values. For a par swap quoted at its par rate, the market PV is zero, and $g_i$ is the payer value of the swap at the quoted rate. We then solve $g_i(\mathbf{Z}) = 0$ for all $i$ simultaneously. If there are $K$ knots and $K$ instruments (the lecture writes $N$, which we reserve for the notional), this is $K$ equations in $K$ unknowns and an exact fit is generally possible; with $M > K$ instruments one minimises a sum of squares,

$$
E(\mathbf{Z}) = \sum_{i=1}^{M} g_i(\mathbf{Z})^2 ,
$$

and extra terms (smoothness penalties, for example) can be added to the objective. Bootstrapping above is the special case in which the system is triangular, so it can be solved by substitution.

### Which curve? Central bank meetings and hybrids

The lecture shows that daily SOFR is roughly constant between the dates on which the Federal Open Market Committee (FOMC) changes policy, so a constant-forward interpolation with knots at the meeting dates is a natural model: it assumes daily rates are constant between meetings. Care is needed because there are 8 meetings per year but only 4 quarterly futures, so the problem is under-constrained and needs further inputs (one-month futures, smoothness conditions, or "FOMC swaps" that pay the rate between two meeting dates). The meeting dates are known only for a couple of years, and instruments become scarce beyond the front end, so a **hybrid** curve uses constant forwards at the front and a spline at the back; the lecture reports that "this works fairly well in practice". The speaker adds that real curves include *turns*, spikes in borrowing cost across year-end when banks shrink balance sheets, and that other approaches use tension splines, B-splines, fits within bid-offer, smoothness penalties, or principal component analysis (a curve driven by about half a dozen factors, since a dollar curve has around 50 inputs of widely varying liquidity).

<!-- visual:i7-1 -->

Use the curve builder above to change the five par rates and watch the discount factors, zero rates and forwards respond. Notice the following. A single change to the 3-year par rate leaves $Z_1$ and $Z_2$ untouched (bootstrapping is triangular) but changes $Z_3, Z_4, Z_5$. The 3-year payer swap value responds *linearly* to the fixed rate but only *approximately* linearly to the par rates, because the discount factors depend on them in a nonlinear way.

## 7.7 Hedging: PV01, delta ladders and gamma

### The problem

A trading desk holds a portfolio of swaps, bonds and futures. The question is: *how much do I make or lose if rates move?* The lecture's answer is a sensitivity to a one-basis-point (0.01%) change in each curve input, called **PV01** or **DV01** (present value or dollar value of an 01). For a portfolio value $\text{PV}(x)$ depending on a parameter $x$, the lecture uses a two-sided finite difference with bump size $b$:

$$
\frac{\partial \text{PV}}{\partial x} \approx \frac{\text{PV}(x + b) - \text{PV}(x - b)}{2b}.
$$

This ratio is in dollars per unit of $x$. Multiplying by one basis point, that is taking $b = 0.0001$ and reporting $[\text{PV}(x + b) - \text{PV}(x - b)]/2$, gives dollars per basis point: the PV01. (Equivalently, measure $x$ in basis points and take $b = 1$.) Repeated for each input $x_i$ of the curve, it gives the **delta ladder**, or *partial deltas*, a vector with one number per curve input. Limits set by risk management and hedge sizes both come from this ladder. The method is a "brute-force bump and reprice", and the lecture notes that you can be cleverer with analytic derivatives, but the idea is unchanged.

Why central rather than one-sided? Expand $\text{PV}(x \pm b) = \text{PV} \pm b\,\text{PV}' + \tfrac{1}{2}b^2\,\text{PV}'' \pm \cdots$. In the difference the even terms cancel, leaving $2b\,\text{PV}'$ plus terms of order $b^3$, so the error is $O(b^2)$, whereas a one-sided difference has error of order $b$.

> **Worked example 7.9: the ladder of a swap**
>
> Take the payer swap of Worked example 7.6 (3 years, 3.5% fixed, 100 million dollars) with the par rates of Worked example 7.7 as curve inputs. Bump each par rate by $\pm 1$ bp, re-bootstrap the curve, and reprice. The ladder, in dollars per basis point:
>
> | Input | 1y | 2y | 3y | 4y | 5y |
> |---|---|---|---|---|---|
> | PV01 | −68.06 | −138.57 | 27,424.41 | 0 | 0 |
>
> The sum is $27{,}217.78$, which is also what a *parallel* bump of all five rates by $\pm 1$ bp gives. Almost all the risk sits at the 3-year point, since a swap is quoted at its own par rate. The small negative entries at 1 and 2 years arise because bootstrapping makes $Z_3$ depend on $Z_1, Z_2$. The 4 and 5-year rates cannot matter: the swap pays nothing after year 3, and bootstrapping is triangular.
>
> Compare with a back-of-the-envelope value. Write $\text{PV}_{\text{payer}} = N(S_3 - C)A_3$ with $C$ fixed and differentiate by the product rule: $\partial \text{PV}/\partial S_3 = N A_3 + N(S_3 - C)\,\partial A_3/\partial S_3$. For a swap *at* par only the first term survives, $N A_3 = 100\text{m} \times 2.7636 = 276.4\text{m}$ per unit of rate, which is \$27,636 per basis point. Our swap is 80 bp in the money and $A_3$ decreases when rates rise ($\partial A_3/\partial S_3 < 0$), so the second term is negative and the actual figures are lower: \$27,424 for the 3-year entry alone, and \$27,218 for the whole ladder, where the 1- and 2-year bumps lower $A_3$ further.

### Gamma

Second-order effects are called **gamma** (or convexity). One definition from the lecture is the change in delta for a one-basis-point move:

$$
\Gamma \approx \frac{\text{PV}(x + b) - 2\,\text{PV}(x) + \text{PV}(x - b)}{b^2}.
$$

The numerator is the second difference; its Taylor expansion is $b^2\,\text{PV}'' + O(b^4)$. With $x$ measured in basis points and $b = 1$, $\Gamma$ is the numerator itself, $[\text{PV}(x + 1) - \text{PV}(x)] - [\text{PV}(x) - \text{PV}(x - 1)]$: the change in the one-bp delta across a one-bp move, in dollars per bp squared, which is the lecture's description. Worked example 7.10 uses these units. The practical difficulty is cost: with $n$ curve inputs the delta needs about $2n$ revaluations (two per input), but a full gamma matrix needs bumps in pairs of inputs, of order $n^2$ valuations. The lecture's example, a 50-input dollar curve, gives 2,500, which is "very expensive". Alternatives: a *parallel gamma* (bump all inputs together), a *factor gamma* (bump along a few PCA factors), or scenario analysis.

> **Worked example 7.10: how much does gamma matter?**
>
> For the swap above, the parallel second difference with $b = 1$ bp is $\Gamma = -10.33$ dollars per bp squared. Now bump all par rates by 25 bp. The linear (delta) prediction is $25 \times 27{,}217.78 = 680{,}445$. Actual repricing gives $+677{,}229$ for $+25$ bp and $-683{,}686$ for $-25$ bp. The average of the two magnitudes is $680{,}457$, close to the linear estimate, and the asymmetry is the gamma effect: the quadratic term $\tfrac12 \Gamma \times 25^2 = -3{,}229$ is almost exactly the shortfall $677{,}229 - 680{,}445 = -3{,}216$ on the upside, and the downside loss exceeds the linear estimate by about the same amount, $683{,}686 - 680{,}445 = 3{,}241$. The remaining discrepancy, about 13 dollars on each side (the same as the gap between the average magnitude and the linear estimate, before rounding), is third-order. For a 100 million dollar swap and a 25 bp move, gamma changes the P&L by 0.5%: small enough to neglect for this swap, but not for options or long-dated bonds, where convexity is much larger.

### Practical issues

The lecture lists problems that appear immediately in practice.

- **Bump size.** Too large and unusual curve shapes appear (and higher-order terms contaminate the estimate); too small and the finite difference suffers from numerical error. With Monte Carlo pricing, random noise forces larger bumps; with PDE methods, grid effects limit them. One basis point is the *reporting* convention rather than a numerical recommendation.
- **Sum of partials versus a parallel shift.** They can differ because of cross terms; sequential bumps are one remedy. (In Worked example 7.9 they agree to the cent because the swap is nearly linear.)
- **Interpolation.** The ladder depends on the interpolation method. With a local interpolator (constant forwards) the hedge is concentrated near the instrument's maturity; with a smooth global one it is spread out, or "smeared". Two desks with different interpolators will give different hedges for the same book.

## 7.8 P&L attribution

A desk is asked every day: *where did the money come from?* Did the trader read the market correctly, did client flow earn bid-offer, or did a model quirk produce the profit? The lecture notes it is also a test of the model. The total P&L between times $t_0$ and $t_1$ is simply the difference of valuations,

$$
\text{PnL}(t_0, t_1) = \text{PV}(t_1) - \text{PV}(t_0),
$$

and the aim is to split it into the components the desk can explain. The lecture uses three:

1. **Change in portfolio**: trades done, unwinds, assignments, rate resets, exercises.
2. **Change due to time** (**theta**): the passage of time with the market held "fixed". The lecture stresses that this is the subtle component because a curve is a function of time, so *what is held constant when the date moves forward?* is a modelling decision with several defensible answers. It insists that everyone should know and agree which one is used.
3. **Change due to market moves**: the effect of the inputs changing. To first order, with the ladder $\partial\text{PV}/\partial x_i$ and input moves $\Delta x_i$,

$$
\text{PnL}_{\text{mkt}} \approx \sum_{i=1}^{n} \frac{\partial \text{PV}}{\partial x_i}\,\Delta x_i .
$$

Whatever remains after the three components is the *unexplained* P&L, and a large unexplained component is a warning that either gamma terms or a model assumption is missing.

> **Worked example 7.11: a one-day attribution**
>
> A desk's delta ladder at the start of the day (dollars per basis point) is $+4{,}500$ at 2 years, $-11{,}000$ at 5 years and $+2{,}000$ at 10 years. Overnight the par rates move by $-2$, $+3$ and $+1$ bp respectively. The market component is $4{,}500 \times (-2) + (-11{,}000) \times 3 + 2{,}000 \times 1 = -9{,}000 - 33{,}000 + 2{,}000 = -40{,}000$.
>
> Suppose a new trade booked during the day adds $+15{,}000$ (portfolio change) and the carry computation gives theta $= +3{,}500$. The explained P&L is $15{,}000 + 3{,}500 - 40{,}000 = -21{,}500$. If the revaluation gives an actual P&L of $-23{,}400$, then $-1{,}900$ is unexplained, to be investigated: gamma over a 3 bp move in a large ladder, a data issue, or a mismatch in how theta was computed.

The lecture's own comment on the market component is that it is "relatively simple", while the portfolio component is "theoretically simple but mechanically complex": it involves booking systems and operational flows rather than mathematics.

## 7.9 Bonds again: price, yield, duration and the z-spread

### Why bonds are harder than swaps

The lecture ends its technical content with bonds, and with a surprising claim: despite their apparent simplicity, bonds are *more* complex than swaps once you look closely. They are the most liquid fixed income instrument in many markets. Government bonds of the G20 countries are usually treated as default-free, while emerging-market bonds need a default model. But bonds are *not fungible with each other*: every issue has its own coupon, maturity date and conventions, whereas a 5-year swap is a standard contract. And there are many flavours: government, asset-backed, corporate, municipal, high yield, each with its own valuation and risk nuances.

### The price-yield equation

Bonds trade and settle on **price**, but **yield** is the better way to compare issues because it normalises across coupons and maturities. Chapter 1 introduced the relationship; here it is in the lecture's form. A bond with annual coupon rate $c$, paid $n$ times a year ($c/n$ per unit of par each time), with $m$ remaining payments, has price per unit of par

$$
P(y) = \sum_{k=1}^{m} \frac{c/n}{\left(1 + y/n\right)^{k}} + \frac{1}{\left(1 + y/n\right)^{m}},
$$

where $y$ is the **yield**: the single discount rate (compounded $n$ times a year) at which the discounted cash flows equal the market price. Price falls when yield rises.

### Duration

The lecture measures bond risk with **modified duration**, the *price-weighted* (relative) sensitivity of price to yield,

$$
D_{\text{mod}} = -\frac{1}{P}\,\frac{dP}{dy}.
$$

For a small yield change $\Delta y$ this gives $\Delta P / P \approx -D_{\text{mod}}\,\Delta y$. The older measure, **Macaulay duration**, is the cash-flow-weighted average time of payment, $D_{\text{Mac}} = \frac{1}{P}\sum_k t_k\,\text{PV}(\text{CF}_k)$ with $t_k$ in years, and the two are related by $D_{\text{Mac}} = D_{\text{mod}}\,(1 + y/n)$ (proved in Exercise 11). The lecture calls duration "not generic but good to gain insight". The dollar sensitivity to one basis point is the bond's DV01: $\text{DV01} = P\,D_{\text{mod}}\times 0.0001$.

> **Worked example 7.12: a 5-year 4% bond**
>
> An annual-pay bond with coupon 4% and 5 years remaining has, at yield $y = 4.4\%$, a price per 100 of par of $P = \sum_{k=1}^{5} 4/1.044^{k} + 100/1.044^{5} = 98.2391$.
>
> Macaulay duration is $\frac{1}{P}\big[\sum_k k\,\frac{4}{1.044^k} + 5\cdot\frac{100}{1.044^5}\big] = 4.6261$ years, so $D_{\text{mod}} = 4.6261/1.044 = 4.4311$ and $\text{DV01} = 98.2391 \times 4.4311 \times 0.0001 = 0.04353$ per 100 par. Check by bumping the yield by $\pm 1$ bp: $(P(4.39\%) - P(4.41\%))/2 = (98.28265 - 98.19559)/2 = 0.04353$ ✓.
>
> How good is the linear estimate? The price at $y = 4.4\%$ is 98.2391 and the (exact) second derivative is $P'' = 2435.90$ per 100 par (relative convexity about 24.8). The table compares exact repricing, linear (duration) and quadratic (duration plus convexity) estimates of the price after the yield rises:
>
> | Yield rise | Exact price | Linear estimate | Duration + convexity |
> |---|---|---|---|
> | +10 bp | 97.8050 | 97.8038 | 97.8050 |
> | +50 bp | 96.0927 | 96.0626 | 96.0930 |
> | +100 bp | 94.0052 | 93.8860 | 94.0078 |

The next interactive lets you slide the yield and watch the price curve, its tangent line (the linear estimate) and the quadratic estimate. Look at how the curve bends *above* the tangent line: for a plain bond the linear estimate always understates the price, whichever direction the yield moves, and the gap grows with the square of the move. That one-sided error is convexity.

<!-- visual:i7-2 -->

### Pricing a bond off the swap curve and the z-spread

A bond desk and a swap desk hedge each other, but swap risk is reported as a delta ladder while bond risk is reported as duration. To compare them, the lecture prices the bond off the swap curve. If the bond pays cash flows $c_k$ at times $t_k$ (coupon plus, at the end, principal), its curve price is

$$
P_{\text{curve}} = \sum_{k=1}^{m} c_k\, Z(t_k).
$$

This will probably *not* match the bond's observed market price, because the bond carries credit, liquidity and other differences. The lecture defines a spread $s$ added to the discounting rates so that the model price equals the market price. This is the **z-spread**: with the spread applied as a continuously compounded rate,

$$
P_{\text{mkt}} = \sum_{k=1}^{m} c_k\, Z(t_k)\, e^{-s\,t_k}.
$$

The slide's formula is garbled in the source extraction (it appears to attach an exponential factor to each discount factor, but the exponent is not legible), so we state the exponential form as our convention; other desks apply the spread to the zero rates in other ways. The z-spread is found by a one-dimensional root search. For positive cash flows the right side is continuous and strictly decreasing in $s$, tends to $+\infty$ as $s \to -\infty$ and to 0 as $s \to +\infty$, so for any positive market price there is exactly one solution.

> **Worked example 7.13: a z-spread**
>
> Price the 5-year 4% annual bond of the previous example off the curve of Worked example 7.7: $P_{\text{curve}} = 4(0.961538 + 0.920936 + 0.881164 + 0.843107 + 0.805846) + 100 \times 0.805846 = 4 \times 4.412591 + 80.5846 = 98.2350$ per 100 par. Suppose the bond trades at 97.50. The market is paying less than the curve says, so the bond must be discounted at a spread above the curve. Solving $\sum c_k Z(t_k) e^{-s t_k} = 97.50$ numerically gives $s = 0.1624\%$, that is, a z-spread of 16.2 basis points.

## 7.10 Market structure: clearing, electronic trading, price making

Three more topics close the lecture. None need new mathematics, but they explain why the models above are not the end of the story.

**Clearing and credit exposure.** A swap starts at about zero present value. Over time, as rates move, the PV moves away from zero: if it is worth \$10 million to you, the counterparty owes you \$10 million in future flows. That is credit exposure, and the lecture recalls that 2008 (and the failure of Lehman, with hundreds of billions of dollars of derivatives) made everyone aware of it. After 2008 clearing of vanilla swaps became mandatory: both parties assign the trade to a central counterparty (CCP) and post margin to it. Several clearing houses exist (LCH, CME, JSCC and others). The table in the lecture, credited to Compagnie Financière Tradition, shows that the same swap can have different fixed rates at different CCPs: a dollar swap cleared at CME is not exactly the same as one cleared at LCH. The lecture asks why such a basis persists, when it looks like free money to receive at one clearing house and pay at the other. The lecturer's main answer is margin: each clearing house demands initial margin, typically 1 to 2% of notional, so the offsetting trade means posting margin twice, and funding that margin costs money. Netting also matters: a dealer with many futures at the CME gets partial margin offsets for swaps cleared there. Both reasons are the funding-equals-discounting principle of Section 7.2 at work.

> **Worked example 7.14: exposure after a rate move**
>
> A 3-year payer swap at the par rate 4.30% with notional 50 million dollars starts at zero value. Move the 3-year par rate to 4.55% (+25 bp) and keep the 1- and 2-year par rates. Re-bootstrapping and repricing gives a payer value of \$344,629: the receiver now owes the payer this amount. If the 3-year rate had instead fallen to 4.05%, the value would be $-\$346{,}285$, and the payer would owe it. A first-order estimate from the PV01 of Section 7.7, $50\text{m}\times A_3 \times 1\,\text{bp} = \$13{,}818$ per bp times 25, gives \$345,455, close to both.

**Electronic trading.** The lecture says electronic trading is making inroads into fixed income, with about two-thirds of US Treasury volume electronic, still well behind equities and foreign exchange, and slowly moving up the complexity spectrum. Participants include trading shops, dealers and customers.

**Price making and fast pricing.** An electronic price maker starts from a *mid* price, from liquidity providers or a model, then *skews* it for current position, client tier, client "toxicity" (how informed the client's trades tend to be), market volatility and predictions. Speed is crucial and model-based pricing can be slow. One remedy is **linearization**: write the price as its value at a reference point $x_0$ plus a first-order correction,

$$
V(x) \approx V(x_0) + \sum_{i=1}^{n} \frac{\partial V}{\partial x_i}\,\Delta x_i ,
$$

the same expansion as Section 7.8. The recipe given is to split the drivers of the price into fast ones, which feed the linearization, and slower ones, and to update the reference point periodically. Section 7.9's table shows the cost: the approximation is excellent for 10 bp moves and visibly worse for 100 bp, which is why the reference point must be refreshed.

## 7.11 Exercises

1. **(Concept)** A desk values a payment of 1000 due in 180 days ($\Delta = 0.5$) by discounting at 3%, but its funding rate is 5%. Compute the value it uses, what it owes at maturity if it borrows that amount at 5%, and its certain loss. What is the correct value, and by how much does the desk overvalue the contract?
2. **(Computation)** A 3-month deposit pays 4.8% and a 6-month deposit pays 4.7% (simple rates, $\Delta = 0.25$ and $0.5$). Compute $Z(0.25)$, $Z(0.5)$ and the simple forward rate for the period from 3 to 6 months.
3. **(Computation)** SOFR fixings: Thursday 5.10% (1 day), Friday 5.12% (3 days), Monday 5.11% (1 day), Tuesday 5.09% (1 day). Compute the compounded and the simple-average rate over these six days.
4. **(Computation)** A three-month SOFR future trades at 95.40. (a) Find the implied rate and the forward rate if the convexity adjustment is 0.02. (b) A fund is long 100 contracts of 1 million dollars notional (0.25 years) and the price falls to 95.30. Find its profit or loss.
5. **(Computation)** Discount factors for annual payments are $Z(1) = 0.97$, $Z(2) = 0.94$, $Z(3) = 0.91$. Find the annuity, the 3-year par swap rate, and the value of a 3-year receiver swap with notional 10 million dollars and fixed rate 4%.
6. **(Proof)** Take a swap that starts at a future date $t_m$ and ends at $t_n$, with the same curve for projection and discounting. (a) Show that its floating leg is worth $N[Z(t_m) - Z(t_n)]$. (b) Derive the forward-starting par rate. (c) With the factors of Exercise 5, find the par rate of a swap starting in 1 year and ending in 3 years.
7. **(Computation)** Bootstrap discount factors from par rates $3.0\%, 3.2\%, 3.3\%$ for 1, 2, 3 years (annual payments). Also compute the zero rates $Z(t)^{-1/t} - 1$ and the annual forward rates for years 2 and 3.
8. **(Computation)** Using the curve of Exercise 7, value a 3-year payer swap with notional 50 million dollars and fixed rate 3.0%. Compute the PV01 for a parallel $\pm 1$ bp shift of the three par rates (central difference) and the three entries of the delta ladder. Explain why the ladder is almost entirely at 3 years.
9. **(Proof)** Show that linear interpolation of $\ln Z$ between two knots corresponds to a constant instantaneous forward rate. Then, for $Z(1) = 0.97$ and $Z(2) = 0.94$, compute $Z(1.5)$ by log-linear and by linear interpolation of $Z$, and the constant forward rate.
10. **(Computation)** A 3-year bond with annual coupon 5% yields 4%. Find its price per 100, Macaulay duration, modified duration and DV01.
11. **(Proof)** For a bond with $m$ payments and $n$ payments per year, prove $D_{\text{Mac}} = D_{\text{mod}}(1 + y/n)$.
12. **(Computation)** Using the curve of Exercise 7, a 3-year 5% annual bond trades at 101.00. Compute its price off the curve and estimate the z-spread (continuously compounded) with one Newton step, then refine.
13. **(Application)** A desk holds a 4-year payer swap with notional 30 million dollars on the curve of Worked example 7.7. Its risk system interpolates the 4-year par rate as the average of the 3- and 5-year par rates. Taking the PV01 per basis point of a fixed-rate swap to be $N A \times 0.0001$, find the 3-year and 5-year swap notionals that hedge the 4-year exposure.
14. **(Application)** A ladder (dollars per bp) is $+1{,}200$ at 1 year, $-7{,}800$ at 5 years, $+3{,}000$ at 30 years. Rates move $+4$, $-1$, $-2$ bp. A trade done during the day contributes $-2{,}000$, theta is $+900$ and the actual P&L is $+4{,}700$. Find the market P&L, the explained P&L and the unexplained part.
15. **(Application)** A curve has $n = 50$ inputs. (a) How many revaluations does a two-sided delta ladder need? (b) How many does the lecture's full gamma matrix need? (c) With a 6-factor PCA representation, how many for delta and for gamma? (d) At 0.2 seconds per revaluation, compare times for (a), (b).
16. **(Application)** The payer swap of Worked example 7.14 (50 million dollars, 4.30%) after the 3-year par rate moves to 4.55% is worth 344,629. Explain who has the credit exposure to whom, and why central clearing with daily margin reduces it. Compare the exact value with the linear estimate.
17. **(Concept)** In Worked example 7.12 the linear estimate understated the price in every row. Show using the second derivative why this must happen for a bond with positive cash flows, and say what this means for a price maker who linearizes.

### Solutions

> **Solution 7.1**
>
> The value used is $1000/(1 + 0.03\times 0.5) = 1000/1.015 = 985.222$. Borrowed at 5% for half a year, the loan grows to $985.222 \times 1.025 = 1009.852$. The payment received is 1000, so the certain loss is $9.852$. The correct value discounts at the funding rate: $1000/1.025 = 975.610$. The desk overvalues the contract by $985.222 - 975.610 = 9.612$. The loss at maturity, 9.852, equals the overvaluation compounded at the funding rate: $9.612 \times 1.025 = 9.852$ ✓.

> **Solution 7.2**
>
> $Z(0.25) = 1/(1 + 0.048 \times 0.25) = 1/1.012 = 0.988142$. $Z(0.5) = 1/(1 + 0.047\times 0.5) = 1/1.0235 = 0.977040$. The forward rate from 0.25 to 0.5 uses $\Delta = 0.25$: $f = (0.988142/0.977040 - 1)/0.25 = 0.0113636/0.25 = 4.5455\%$. Check: growing 1 at $4.8\%$ for a quarter gives 1.012, then at $4.5455\%$ for a quarter gives $1.012 \times 1.011364 = 1.023500 = 1 + 0.047\times 0.5$ ✓.

> **Solution 7.3**
>
> The total number of days is $D = 1 + 3 + 1 + 1 = 6$. The compounding factor is $(1 + 0.0510/360)(1 + 3\times 0.0512/360)(1 + 0.0511/360)(1 + 0.0509/360) = 1.0008519$. Hence $R_{\text{comp}} = (360/6) \times 0.0008519 = 5.1114\%$. The simple average is $(5.10 + 3\times 5.12 + 5.11 + 5.09)/6 = 5.1100\%$. The compounded rate is higher by 0.14 bp.

> **Solution 7.4**
>
> (a) The implied rate is $100 - 95.40 = 4.60\%$ and the forward rate is $4.60 - 0.02 = 4.58\%$. (b) The price fell by 0.10, which is 10 bp. One bp on 1 million dollars for 0.25 years is $\$25$, so the loss is $100 \times 10 \times 25 = \$25{,}000$. A long position loses when the price falls (the rate has risen).

> **Solution 7.5**
>
> The annuity is $A = 0.97 + 0.94 + 0.91 = 2.82$. The par rate is $S = (1 - 0.91)/2.82 = 0.09/2.82 = 3.1915\%$. The receiver of 4% fixed holds $V = N(C - S)A = 10{,}000{,}000 \times (0.04 - 0.031915) \times 2.82 = \$228{,}000$. Check directly: fixed leg received $= 10\text{m}\times 0.04 \times 2.82 = 1{,}128{,}000$, floating leg paid $= 10\text{m}\times 0.09 = 900{,}000$; the difference is $228{,}000$ ✓.

> **Solution 7.6**
>
> (a) For periods $j = m+1, \ldots, n$ the replication argument gives $f_j\Delta_j Z(t_j) = Z(t_{j-1}) - Z(t_j)$. Summing, the terms telescope: $\sum_{j=m+1}^{n}[Z(t_{j-1}) - Z(t_j)] = Z(t_m) - Z(t_n)$. Multiply by $N$. (b) Setting payer value $N[Z(t_m) - Z(t_n) - S\,A_{m,n}] = 0$ with $A_{m,n} = \sum_{j=m+1}^{n}\Delta_j Z(t_j)$ gives $S_{m,n} = [Z(t_m) - Z(t_n)]/A_{m,n}$. (c) Here $m = 1$, $n = 3$: numerator $0.97 - 0.91 = 0.06$, annuity $0.94 + 0.91 = 1.85$, so $S_{1,3} = 0.06/1.85 = 3.2432\%$.

> **Solution 7.7**
>
> $Z_1 = 1/1.03 = 0.970874$. $Z_2 = (1 - 0.032 \times 0.970874)/1.032 = 0.968932/1.032 = 0.938888$. $Z_3 = (1 - 0.033\times(0.970874 + 0.938888))/1.033 = (1 - 0.033 \times 1.909761)/1.033 = 0.936978/1.033 = 0.907045$. Zero rates: $3.0000\%$; $0.938888^{-1/2} - 1 = 3.2032\%$; $0.907045^{-1/3} - 1 = 3.3056\%$. Forwards: year 2: $0.970874/0.938888 - 1 = 3.4068\%$; year 3: $0.938888/0.907045 - 1 = 3.5105\%$.

> **Solution 7.8**
>
> Annuity $A = 2.816807$. Floating leg $= 50\text{m}\times(1 - 0.907045) = 4{,}647{,}731$ and fixed leg $= 50\text{m} \times 0.03 \times 2.816807 = 4{,}225{,}210$ (both from unrounded factors, so the six-digit factors printed here reproduce them only to a few tens of dollars), so the payer value is 422,521 dollars, which also equals $50\text{m}\times(0.033 - 0.030)\times 2.816807$. Bump all three par rates by $\pm 1$ bp, rebootstrap and reprice: the central difference gives a PV01 of $\$14{,}003.0$. The ladder (bump each rate alone) is $-13.26$ at 1y, $-26.87$ at 2y and $+14{,}043.13$ at 3y; their sum is $14{,}003.0$. The swap is priced by the 3-year par rate (value $= N(S_3 - C)A_3$), and $S_3$ is the only input that enters directly; the 1- and 2-year rates affect only $A_3$, which multiplies the small excess $S_3 - C$, so their contribution is tiny and negative (higher short rates reduce discount factors and hence $A_3$).

> **Solution 7.9**
>
> Let $\ln Z$ be linear on $[t_k, t_{k+1}]$: $\ln Z(t) = a + b\,t$. The instantaneous forward is $f(t) = -\frac{d}{dt}\ln Z(t) = -b$, a constant. Conversely if $f(t) = f$ is constant then $\ln Z(t) = \ln Z(t_k) - f(t - t_k)$ is linear. For the numbers: $Z(1.5) = \sqrt{0.97 \times 0.94} = \sqrt{0.9118} = 0.954882$; linear interpolation gives $(0.97 + 0.94)/2 = 0.955$. The constant forward is $f = \ln(0.97/0.94) = 0.031416$, i.e. $3.1416\%$ continuously compounded. Check: $0.97 e^{-0.031416\times 0.5} = 0.97 \times 0.984415 = 0.95488$ ✓.

> **Solution 7.10**
>
> $P = 5/1.04 + 5/1.04^2 + 105/1.04^3 = 4.80769 + 4.62278 + 93.34462 = 102.7751$. Macaulay duration: $[1\times 4.80769 + 2 \times 4.62278 + 3\times 93.34462]/102.7751 = (4.80769 + 9.24556 + 280.03386)/102.7751 = 294.08711/102.7751 = 2.8615$ years. Modified: $2.8615/1.04 = 2.7514$. DV01 $= 102.7751 \times 2.7514 \times 0.0001 = 0.02828$ per 100 par.

> **Solution 7.11**
>
> Write $v = 1 + y/n$ and let $\text{CF}_k$ be the cash flow at payment $k$ (coupon, plus principal at $k = m$), so $P = \sum_k \text{CF}_k v^{-k}$. Since $dv/dy = 1/n$, we get $dP/dy = -\frac{1}{n}\sum_k k\,\text{CF}_k v^{-k-1}$. Hence $D_{\text{mod}} = -\frac{1}{P}\frac{dP}{dy} = \frac{1}{v}\cdot\frac{1}{P}\sum_k \frac{k}{n}\,\text{CF}_k v^{-k}$. The last factor is the cash-flow-weighted average time $\frac{1}{P}\sum_k t_k\,\text{PV}_k$ with $t_k = k/n$ years, i.e. $D_{\text{Mac}}$. So $D_{\text{mod}} = D_{\text{Mac}}/v$. ∎ Check with Exercise 10: $2.8615/1.04 = 2.7514$ ✓.

> **Solution 7.12**
>
> Curve price: $5\times(0.970874 + 0.938888 + 0.907045) + 100\times 0.907045 = 5\times 2.816807 + 90.7045 = 104.7886$. The market price is 101.00, so the bond needs a positive spread. Define $G(s) = \sum c_k Z_k e^{-s k}$. Then $G(0) = 104.7886$ and $G'(0) = -\sum k\, c_k Z_k = -(1\times 4.85437 + 2\times 4.69444 + 3\times 95.23976) = -299.96$. One Newton step: $s_1 = 0 - (104.7886 - 101)/(-299.96) = 0.01263$. Evaluating $G(0.01263) = 101.069$, a little too high because $G$ is convex (the tangent at 0 is steeper than the curve further out), so a second step with slope about $-289$ gives $s_2 \approx 0.01287$, and $G(0.01287) = 101.000$. The z-spread is about $1.287\%$, or 128.7 bp. (The terms are $c_1 Z_1 = 5 \times 0.970874 = 4.85437$, $c_2 Z_2 = 4.69444$ and $c_3 Z_3 = 105 \times 0.907045 = 95.23976$.)

> **Solution 7.13**
>
> The 4-year annuity is $A_4 = 3.606745$. The exposure per basis point to the 4-year par rate is $30\text{m}\times 3.606745 \times 10^{-4} = \$10{,}820.23$. A 1 bp move in *both* the 3- and 5-year par rates moves the 4-year rate by 1 bp. A 1 bp move in only the 3-year rate moves it by half a bp, so the 4-year position has exposure $\$5{,}410.12$ per bp to each of the 3- and 5-year rates. A swap of notional $N_3$ has 3-year PV01 $N_3 A_3\times 10^{-4}$ with $A_3 = 2.763638$, so $N_3 = 5{,}410.12/(2.763638\times 10^{-4}) = \$19.576\text{m}$. Similarly $N_5 = 5{,}410.12/(4.412591\times 10^{-4}) = \$12.261\text{m}$ with $A_5 = 4.412591$. The two hedges (of opposite sign to the book) together have notional 31.8 million dollars, more than the 30 million of the book; this smearing across two maturities is exactly the interpolation effect described in Section 7.7.

> **Solution 7.14**
>
> Market P&L: $1{,}200\times 4 + (-7{,}800)\times(-1) + 3{,}000\times(-2) = 4{,}800 + 7{,}800 - 6{,}000 = 6{,}600$. Explained P&L: $6{,}600 + (-2{,}000) + 900 = 5{,}500$. Unexplained: $4{,}700 - 5{,}500 = -800$.

> **Solution 7.15**
>
> (a) Two revaluations per input: $2 \times 50 = 100$. (b) The lecture's count is $n^2 = 2{,}500$. (c) For $k = 6$ factors: delta $2\times 6 = 12$, gamma about $6^2 = 36$. (d) At 0.2 s: (a) takes 20 s, (b) takes 500 s, about 8.3 minutes, 25 times slower.

> **Solution 7.16**
>
> The payer holds a contract worth 344,629: the receiver owes the payer, so the *payer* has credit exposure to the *receiver* (if the receiver defaults, the payer loses up to 344,629 of value), while the receiver has no current exposure to the payer. If rates had fallen the credit exposure would run the other way. With a central counterparty both parties post margin: the value change is collected daily, so at any time the exposure to default is at most a day or so of moves rather than the accumulated 344,629. The linear estimate is $25\times 13{,}818.19 = 345{,}455$, which overstates the exact value by $826$, a 0.24% error. The gap is the (negative) gamma term: on the downside the exact value $-346{,}285$ exceeds the linear estimate in magnitude by 830, and the sum $344{,}629 - 346{,}285 = -1{,}656$ equals twice the gamma term $\tfrac12\Gamma\,25^2$ with $\Gamma = -2.65$ per bp squared.

> **Solution 7.17**
>
> For positive cash flows $P(y) = \sum_k \text{CF}_k (1 + y/n)^{-k}$, the second derivative is $P''(y) = \sum_k \text{CF}_k\,\frac{k(k+1)}{n^2}(1 + y/n)^{-k-2} > 0$, so $P$ is convex. A convex function lies above its tangent line, so the linear (duration) estimate $P(y_0) + P'(y_0)\Delta y$ is below the exact price for either sign of $\Delta y$. For the 5-year bond the deficit is 0.0012, 0.030 and 0.119 for 10, 50 and 100 bp. Doubling the move from 50 to 100 bp multiplies the deficit by $0.119/0.030 = 3.97 \approx 4$, consistent with the quadratic law $\tfrac12 P''\Delta y^2$. A price maker who linearizes therefore always quotes slightly low after big moves, and must refresh the reference point or add the quadratic term.

## 7.12 Summary

Linear rates products are valued by discounting, and *every* value in this chapter is built from the discount factors $Z(t)$. What to remember:

- Funding and discounting are the same: otherwise there is an arbitrage (Section 7.2).
- A forward rate follows from two discount factors by replication: $f = (Z(t_1)/Z(t_2) - 1)/\Delta$.
- With one curve, the floating leg of a swap is worth $N[Z(t_0) - Z(t_n)]$ because the sum telescopes; the swap's value is $N(S - C)A$, and the par rate is $S = [Z(t_0) - Z(t_n)]/A$.
- Discount factors are bootstrapped from par swap rates, deposits and futures: $Z_k = (1 - S_k\sum_{j<k} Z_j)/(1 + S_k)$ for annual accruals.
- Interpolation (constant forwards, cubic spline, hybrids) is a modelling choice that moves hedges and prices; calibration solves $g_i = 0$ or minimises $\sum g_i^2$.
- Risk is the delta ladder from central-difference bumps (PV01); gamma costs order $n^2$ revaluations; P&L splits into portfolio change, theta and market moves.
- A bond's price-yield equation, duration and z-spread connect bonds to the swap curve; linear estimates always understate a bond's price, by the convexity term.
- Beyond mathematics: dates and calendars, clearing and funding choices, and execution speed dominate real implementation.

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024: [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).
- Lecture 7, "Linear Rates Models", Andrew Gunstensen (Mizuho), slides dated 26 September 2024 (45 pages): main source for Sections 7.1 to 7.10.
- Video transcript, 18.642 Lecture 7 (Andrew Gunstensen): source for the lecturer's explanations quoted or paraphrased in the chapter (funding and discounting, SOFR, date arithmetic, curve building, hedging, P&L attribution, clearing).
- Author-derived material beyond the lecture slides: the telescoping proof of Theorem 7.1 and the par-rate and bootstrap formulas of Sections 7.5 and 7.6, the interpolation proof, the numerical examples, and all exercises. Exercise 11 (Macaulay and modified duration) proves the relation the lecture states without proof. No problem set from the course is used in this chapter.
- Chapter 1 of this book for yield, duration and bond mathematics; Chapter 2 for the linear algebra of hedge matching.
