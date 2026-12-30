## 1.1 What is a promise to pay worth today?

Someone promises to give you \$100 in five years. A friend offers you \$80 today instead. Which would you take?

You cannot answer by comparing 100 with 80, because the two amounts live at different dates. You need an exchange rate between *money now* and *money later*, and you need to know where that rate comes from. The whole of fixed-income mathematics is the study of that exchange rate. It is also the first thing a quantitative finance course must settle, because every later model in this book (portfolios, random walks, Brownian motion, the Black–Scholes equation) prices a payoff by moving it back to today.

The first lecture of MIT 18.642 (Fall 2024) is built the same way. It has three parts. Jake Xia gives a tour of the vocabulary: markets, products, players, the kinds of trader and the main strategic choices. Vasily Strela then turns to interest and bonds. Peter Kempthorne closes with a short guide to R, the language used for the data work in the rest of the course. This chapter follows that order and adds the algebra the lecture only states.

The plan:

- Section 1.2 is the vocabulary, and it ends with the one formula about *returns* that you need before Chapter 3.
- Sections 1.3 to 1.5 build bond mathematics from a single assumption: a constant interest rate.
- Section 1.6 drops that assumption and meets the yield curve.
- Section 1.7 asks how much a bond price moves when yields move (duration and convexity).
- Section 1.8 shows how the same calculations look in R.

A note on sources. The lecture slides for the bond part contain their formulas as images, and the text extraction we work from does not capture them. Where this chapter writes a formula, it is derived from the definitions the lecturer states in words (and in the transcript), and it is checked numerically by the verification script of this chapter. We will say so wherever the slide itself could not be read.

## 1.2 The vocabulary of markets

### Where trading happens

A **market** is any arrangement in which buyers and sellers agree on a price. Xia's slides name three kinds.

- An **exchange** is a central place where all orders for a product meet. In the lecture's picture, it is a village market grown up: you have something, I need it, let us exchange.
- **OTC** (over-the-counter) trading is bilateral. Two parties agree a trade by appointment and contract, with no central venue.
- An **ECN** (electronic communication network) is a venue that matches orders electronically. It behaves like a distributed exchange.

The lecture notes that trading is today much less centralised than the original exchange idea. This will matter in Chapter 9, where OTC derivatives are cleared in two different ways.

### What is traded

The product list on the slide runs from the simplest to the most elaborate:

| Product family | What you hold |
|---|---|
| Money, FX | currency itself, or one currency exchanged for another |
| Stocks, equity indices, ETFs | ownership of a company, or of a basket of companies |
| Loans, bonds, credit, interest rates | a promise by a borrower to repay with interest |
| Commodities | oil, gold, copper, crops |
| Real estate, mortgages, ABS | property, and loans secured on it, repackaged |
| Options, futures, forwards, swaps, structured products | contracts whose value is *derived* from something else |

Some words need a precise meaning from the start.

- **Equity** is ownership of a company. A **stock** (share) is one unit of that ownership. An **index** such as the S&P 500 is a weighted basket of stocks, and an **ETF** (exchange-traded fund) is a fund that holds such a basket and itself trades on an exchange, so you can buy the basket in a single trade.
- A company becomes publicly traded through an **IPO** (initial public offering). That sale of new shares is the **primary market**. Every later trade between investors is the **secondary market**.
- A **bond** is a securitised loan: the borrower (the *issuer*) receives money now and promises payments later, and because the loan is packaged as a tradable security, the lender can sell it on. The lecture stresses that a bond carries **credit risk**, meaning that the issuer may fail to pay the interest or the principal. The 2008 crisis is described in the lecture as at heart a credit crisis that began in mortgages.
- A **derivative** is a contract whose payoff depends on something else (the *underlying*). The lecture gives three examples. An **option** is the right, but not the obligation, to buy the underlying. A **forward** is an agreement made today to buy at a later date. A **swap** is an agreement to exchange one stream of payments for another (the lecture's loose description: buy something from you now and sell it back to you a month later, which is exactly how an FX swap works; an interest-rate swap instead exchanges fixed interest payments for floating ones). Futures are standardised, exchange-traded forwards. Details come in Chapters 7 and 18.

### Who trades, and why

The participants named on the slide are commercial banks (deposits and lending), investment banks (an equity division, a fixed-income division, and an investment banking division that raises capital for companies), asset managers and wealth managers, hedge funds, retail investors, central banks and corporates. The lecture adds a short sentence about each. Corporates mostly come to the market to *hedge*, for instance to cut their exposure to exchange rates from exports and imports. Central banks are policy driven: they provide liquidity and sometimes intervene in currencies.

All of them share one objective, which the lecture states in one line: *maximise gain while minimising loss*. Markets are uncertain, so when you start a trade you do not know whether you will make or lose money. The lecture organises the whole system around two roles:

- **Investors** have money and need a return.
- **Borrowers** need money and carry risk (the slide says they "have risks"; in the transcript, they "can take the risk").

The trade between the lender and the borrower is "the main driving force". One concrete instance that the slide flags is the relationship between an **LP** and a **GP**. A limited partner (LP) supplies capital to a fund and has limited liability. The general partner (GP) runs the fund. In the lecture's simple words, the LP is the investor and the GP is the hedge fund manager. If you ever raise a fund, you must sort out this relationship, because the LPs are your investors. The lecturer gives this only as an example of the lender and borrower pairing, so we treat it as vocabulary and do not develop the legal details (limited liability, fees) of a partnership agreement here.

> **Key idea: the three trader types**
>
> Xia sorts traders by what they want from risk.
>
> 1. A **hedger** wants to *reduce* risk (typically a corporate with exposure to prices it cannot control).
> 2. A **market maker** quotes a **bid** (the price at which it will buy) and an **offer** or *ask* (the price at which it will sell). It earns the difference, the **bid–offer spread**, and tries to flatten its position again quickly. It does not want risk.
> 3. A **proprietary trader** or **fund portfolio manager** uses capital to *take* risk, hoping to be right.

The difference between the roles is what each does with risk: remove it, avoid it, or buy it.

### Long and short

Two words appear in every position description. To be **long** an asset is to own it, so you gain if its price rises. To be **short** is to have sold an asset you do not own (typically by borrowing it first), so you gain if its price *falls*, and you must buy it back later to return what you borrowed. Chapter 3 builds portfolios out of long and short positions and treats a negative weight as a short position. The lecture slides use "long" and "short" only for time horizons (see below), so the position meaning is background that this chapter adds because everything later depends on it.

> **Worked example 1.1: a long and a short position**
>
> You buy 100 shares at \$50 (long) and your friend sells 100 borrowed shares at \$50 (short). Both close the position when the price is \$45.
>
> - Long: you paid \$5000 and sell for \$4500, a profit of $100\,(45 - 50) = -500$, that is, a loss of \$500.
> - Short: your friend received \$5000 and buys back for \$4500, a profit of $100\,(50 - 45) = +500$, that is, a gain of \$500.
>
> The two profits are exactly opposite, because the friend's gain is your loss on the same price move. (We have ignored the borrowing fee, which is not free in practice.)

### Returns

The lecture talks of "return" constantly, and Chapter 3 defines it carefully, but the two definitions you will meet in R in Section 1.8 should be set out now. If a price moves from $S_0$ to $S_1$, the **simple return** is

$$
R = \frac{S_1 - S_0}{S_0} = \frac{S_1}{S_0} - 1,
$$

and the **log return** is

$$
r = \ln\frac{S_1}{S_0}.
$$

Both measure the same change. For a move from 100 to 110 the simple return is $0.10$ and the log return is $\ln 1.1 = 0.0953$. The log return is the continuously compounded rate that would grow 100 to 110 in one year (Section 1.3), and it has the useful property that log returns add over time. Take 100 to 110 and then 110 to 99: the log returns are $\ln 1.1 = 0.0953$ and $\ln 0.9 = -0.1054$, and their sum $-0.0100$ equals $\ln(99/100)$. The simple returns $+10\%$ and $-10\%$ do not add to the true total, which is $1.1 \times 0.9 - 1 = -1\%$. This is why a loss of 10% after a gain of 10% leaves you behind.

### The choices an investor makes

The remaining slides of Xia's part list the decisions that define an investment style. They are presented as opposite pairs:

| One end | The other end |
|---|---|
| Internal (invest directly) | External (invest through a fund of funds) |
| Public (stocks, bonds, FX, commodities) | Private (private equity, venture capital, real estate, natural resources) |
| Passive (earn the market return, "beta") | Active (try to beat it, "alpha") |
| Systematic (quantitative rules) | Discretionary (fundamental, human judgement) |
| Deterministic | Statistical |
| Trend following | Mean reversion |
| Short term (fast, liquid) | Long term (slow, illiquid) |
| Value: the asset is worth far more than its price | Growth: the asset's value is expected to grow a lot |
| History: patterns repeat | Future: extrapolate |

The lecture does not treat these as questions with right answers. It poses two questions about how markets work and leaves them as the intellectual backdrop to the course. If patterns in historical data could be learned and extrapolated, why would the profit still be lying there? That is the *efficient market* position: the lecture's image is of \$100 bills on the pavement that someone has already picked up. *Behavioural finance* answers that people are not fully rational, so some opportunities remain. Is trading a **zero-sum game**, where one side's profit is the other side's loss? The lecture leaves the question open. Its advice is to know your own objectives and constraints, pick the area where you are better than the rest of the market, and then use mathematics as your edge.

### What mathematics does here

Xia assigns mathematics three jobs, which map onto the course:

1. **Pricing models**: relative-value and arbitrage-free pricing of instruments, above all derivatives. The Black–Scholes–Merton model, whose authors received a Nobel Prize in economics, is the lecture's example (Chapters 18 and 20).
2. **Risk management**: how large a position should be, how to diversify, when to take profit or cut a loss, and how to handle leverage, liquidity, counterparty risk and your own greed and fear (Chapters 9 and 11).
3. **Trading strategies**: the search for a systematic edge. The lecturer is frank that those who find one rarely publish it.

The rest of this chapter is pricing at its simplest.

## 1.3 Interest, compounding and discounting

### The real problem

You put \$1 in a bank. After one year you get back $1 + r$, where $r$ is the **interest rate** (the lecturer's example is 5%, so $r = 0.05$). If you leave everything in the bank, the second year earns interest on the first year's interest as well. We need a formula for the balance after any time, for any rule about how often interest is credited, and then the reverse: what is a future payment worth now?

### Compounding

With annual crediting and a constant rate $r$:

$$
1 \;\to\; (1 + r) \;\to\; (1 + r)^2 \;\to\; \cdots \;\to\; (1 + r)^n \quad\text{after } n \text{ years.}
$$

Each year multiplies the balance by the same factor $1 + r$, and a product of $n$ equal factors is a power. This is **compounding**: interest earns interest.

Now suppose the bank credits interest $m$ times per year. In each period of length $1/m$ years you earn the fraction $r/m$ of the balance (the lecture does this for $m = 2$ and then general $m$). The growth factor per period is $1 + r/m$, there are $mn$ periods in $n$ years, so

$$
\left(1 + \frac{r}{m}\right)^{mn}.
$$

Here $r$ is the **nominal annual rate** (the quoted rate), $m$ is the number of compounding periods per year and $n$ is the time in years.

> **Worked example 1.2: the same 6% compounded at different frequencies**
>
> Invest \$1000 at a nominal 6% for $n = 5$ years.
>
> - Annual ($m = 1$): $1000 \times 1.06^5 = 1338.23$.
> - Semi-annual ($m = 2$): $1000 \times 1.03^{10} = 1343.92$.
> - Monthly ($m = 12$): $1000 \times 1.005^{60} = 1348.85$.
> - Daily ($m = 365$): $1000 \times (1 + 0.06/365)^{1825} = 1349.83$.
> - Continuous (the limit, below): $1000\,e^{0.06 \times 5} = 1000\,e^{0.3} = 1349.86$.
>
> More frequent crediting always helps, but with diminishing returns: going from annual to monthly adds \$10.62, while going from daily to continuous adds only \$0.03.

### The continuous limit

Let the number of periods $m$ grow without bound, "if we are able to reinvest every second, every millisecond", as the lecturer puts it. For a fixed time $n$ we need

$$
\lim_{m \to \infty}\left(1 + \frac{r}{m}\right)^{mn}.
$$

If $r = 0$ every factor is 1 and there is nothing to prove, so take $r \neq 0$ (and $m > |r|$, so that $1 + r/m > 0$). The trick is to write the power as an exponential of a logarithm,

$$
\left(1 + \frac{r}{m}\right)^{mn} = \exp\!\left(mn\,\ln\left(1 + \frac{r}{m}\right)\right),
$$

and to find the limit of the exponent first. Because the exponential function is continuous, if the exponent tends to some number $L$, the whole expression tends to $e^{L}$. Write $x = r/m$, so $x \to 0$ as $m \to \infty$ and $m = r/x$:

$$
\ln\left(1 + \frac{r}{m}\right)^{mn} = mn\,\ln\left(1 + \frac{r}{m}\right) = rn\cdot\frac{\ln(1 + x)}{x}.
$$

The quotient $\ln(1 + x)/x$ tends to 1 as $x \to 0$, since it is the difference quotient of $\ln$ at $1$ and the derivative of $\ln$ at $1$ is $1/1 = 1$. So the exponent tends to $rn$, and by continuity of the exponential the limit is $e^{rn}$. A numerical sanity check: for $r = 0.06$ and $m = 10^6$ the factor $(1 + 0.06/10^6)^{10^6}$ equals $e^{0.06}$ to six decimal places.

The lecturer adds a piece of history: this is how the number $e$ first arose, in a paper of Bernoulli on compound interest dated 1683, "maybe the first mathematical finance paper in the history".

So **continuous compounding** at rate $r$ turns \$1 into $e^{rt}$ after time $t$.

<!-- visual:f1-1 -->

The figure above plots the balance of \$1 against time for annual, monthly and continuous compounding at the same nominal rate. Notice how close together the monthly and continuous curves are, and how the gap to the annual curve widens with time.

### Two rates that describe the same growth

Rates quoted on different bases are not directly comparable. The **effective annual rate** (EAR) of a nominal rate $r$ compounded $m$ times a year is the annually compounded rate giving the same growth in one year:

$$
\text{EAR} = \left(1 + \frac{r}{m}\right)^m - 1.
$$

For $r = 6\%$ and $m = 12$: $1.005^{12} - 1 = 0.061678$, about 6.17%. To convert in the other direction, a *continuous* rate $r_c$ is equivalent to an annual rate $r_a$ when $e^{r_c} = 1 + r_a$, so $r_c = \ln(1 + r_a)$. An annual 5% corresponds to $r_c = \ln 1.05 = 0.04879$, that is 4.879% continuously compounded. Always check which convention a quoted rate uses before comparing two numbers.

### Discounting

Reverse the question. If you will receive \$1 in $n$ years, what is it worth today? The lecture answers with a no-arbitrage argument that is worth following step by step, because every later pricing argument in the course has the same shape.

Suppose the fair price today of the right to receive \$1 in one year is $x$. Run this strategy: borrow $x$ dollars now at the interest rate $r$, use them to buy the right. In a year you receive \$1 for certain and repay the loan with interest, $x(1 + r)$. The strategy costs nothing now and ends with the net amount

$$
1 - x(1 + r).
$$

If this amount were positive, you could scale the strategy up to a billion dollars and make a riskless profit from nothing, which is an **arbitrage**. If it were negative, the buyer would lose money for sure (the lecture's point), and the *seller* would have the arbitrage: sell the right for $x$, lend the $x$ at rate $r$, and in a year collect $x(1 + r)$, pay out the \$1, and keep $x(1 + r) - 1 > 0$ for certain. So either sign gives someone a riskless profit from nothing. Markets without arbitrage force the amount to be exactly zero:

$$
x = \frac{1}{1 + r}.
$$

This is **discounting**. The same argument applied to a payment in $n$ years with annual compounding gives the **discount factor**

$$
d(n) = \frac{1}{(1 + r)^n},
$$

and with continuous compounding

$$
d(t) = e^{-rt}.
$$

The present value (PV) of a payment $F$ at time $n$ is $F\,d(n)$. The **present value of \$1 received at time $t$ is the discount factor for time $t$**.

> **Worked example 1.3: discounting at 5%**
>
> At $r = 5\%$ the discount factor for one year is $1/1.05 = 0.952381$, so a promise of \$1 in a year is worth 95.2 cents today.
>
> A payment of \$1000 in three years is worth $1000/1.05^3 = 863.84$ today with annual compounding. With the continuously compounded rate $5\%$ instead, it is worth $1000\,e^{-0.15} = 860.71$. The two answers differ because "5% annual" and "5% continuous" are different rates (compare the conversion above: continuous 5% is the same as annual 5.127%).
>
> Check: $863.84 \times 1.05^3 = 1000$.

### Assumptions and limits

All of this assumes one constant rate $r$ for every horizon and the same rate for borrowing and lending. Neither is exactly true. The first is dropped in Section 1.6. The second matters in practice. As a later rates lecture of the course puts it, the rate you should discount future cash flows with is your own funding rate, the rate at which you can borrow. Our strategy above used a borrowing rate (and its mirror image a lending rate), and "no arbitrage" only pins down a single price if you can really borrow and lend at that rate. The argument also assumes the \$1 is received for certain. A promise from a borrower who might default needs a higher rate, which is the credit risk of Section 1.2.

## 1.4 Zero-coupon bonds

The simplest interest-rate instrument pays nothing until the end. A **zero-coupon bond** (or discount bond) with **notional** (also *face value* or *principal*) $N$ and **maturity** $T$ is the right to receive $N$ at time $T$ and nothing else. The lecturer's picture is a loan: you lend the price $P$ now and receive the notional $N$ at maturity. Common notionals are 1 and 100.

Discounting at a constant annual rate $y$ gives its price

$$
P = \frac{N}{(1 + y)^n},
$$

where $n$ is the number of years to maturity. We write $y$ here because in the market this rate is read off from the price rather than assumed. That is the definition of the **yield** below.

> **Worked example 1.4: pricing and yield of a zero**
>
> A 5-year zero with $N = 100$ and $y = 4\%$ has price $100/1.04^5 = 82.1927$.
>
> The other direction: a 3-year zero with notional 100 trades at 80. Which constant rate is implied? Solve $80 = 100/(1 + y)^3$. Then $(1 + y)^3 = 100/80 = 1.25$, so $1 + y = 1.25^{1/3}$ and $y = (N/P)^{1/n} - 1 = 1.25^{1/3} - 1 = 0.077217$, about 7.72%. Check: $80 \times 1.077217^3 = 100$.

Because the formula can be inverted in closed form, the yield of a zero is easy:

$$
y = \left(\frac{N}{P}\right)^{1/n} - 1.
$$

Two facts come directly from the formula. As $y$ rises the denominator grows and $P$ falls; and a longer maturity at the same $y > 0$ means a lower price.

## 1.5 Coupon bonds: price and yield

### Cash flows and price

Most bonds pay interest along the way. A **coupon bond** with notional $N$, annual coupon $C$ and $n$ years to maturity pays $C$ at the end of each year for $n$ years, and $N$ with the last coupon. (Real government bonds usually pay semi-annually in the US, and quarterly in much of Europe, as the lecturer notes. We take annual coupons to keep the algebra visible; replacing years by half-years and $y$ by $y/2$ changes nothing in the structure.)

<!-- visual:f1-2 -->

The timeline above shows the cash flows: $n$ equal coupons and the notional at the end, each arrow annotated with its discount factor. Discounting every cash flow at the same rate $y$ and adding gives the price

$$
P = \sum_{k=1}^{n}\frac{C}{(1 + y)^k} + \frac{N}{(1 + y)^n}.
$$

### Summing the geometric series

The lecturer remarks that "everybody can sum a geometric sequence", and then states the result. Here is the work. Put $v = 1/(1 + y)$, the one-year discount factor, so the coupon part is $C(v + v^2 + \cdots + v^n)$. Call the sum $S$. Multiply by $v$:

$$
S = v + v^2 + \cdots + v^n, \qquad vS = v^2 + v^3 + \cdots + v^{n+1}.
$$

Subtract. Everything cancels except the first term of $S$ and the last of $vS$:

$$
S - vS = v - v^{n+1}, \quad\text{so}\quad S = \frac{v(1 - v^n)}{1 - v}.
$$

Now $1 - v = 1 - \frac{1}{1 + y} = \frac{y}{1 + y} = y v$, so $v/(1 - v) = 1/y$ and $S = (1 - v^n)/y$. This is the **annuity factor** for $n$ years. Hence

$$
\boxed{P = C\,\frac{1 - (1 + y)^{-n}}{y} + \frac{N}{(1 + y)^n}.}
$$

This needs $y \neq 0$ (at $y = 0$ the price is simply $nC + N$).

> **Worked example 1.5: a 10-year bond at three yields**
>
> Take $N = 100$, annual coupon $C = 5$ (a "5% bond"), $n = 10$.
>
> At $y = 4\%$: $v^{10} = 1.04^{-10} = 0.675564$, annuity factor $(1 - 0.675564)/0.04 = 8.110896$. Price $= 5 \times 8.110896 + 100 \times 0.675564 = 40.5545 + 67.5564 = 108.1109$.
>
> At $y = 5\%$: the annuity factor is $7.721735$ and $v^{10} = 0.613913$, so $P = 38.6087 + 61.3913 = 100.0000$.
>
> At $y = 6\%$: annuity factor $7.360087$, $v^{10} = 0.558395$, so $P = 36.8004 + 55.8395 = 92.6399$.
>
> Summing the ten discounted cash flows term by term reproduces all three prices. Notice what happened. At $y$ equal to the coupon rate, the price is exactly the notional. When the yield is below the coupon rate the bond is worth more than 100, and when it is above, less.

The pattern is general. If $C = yN$, then $C\,(1 - v^n)/y = N(1 - v^n)$, and adding $Nv^n$ gives exactly $N$, for every $n$. A bond priced at its notional is a **par bond**; the identity says that **the yield of a par bond equals its coupon rate** (coupon divided by notional), as the lecture slide states.

### Yield: the one number that compares bonds

Bonds trade at *prices*, but prices are poor for comparison. Two bonds with equal interest but different maturities have different prices because they have different numbers of cash flows, and bonds with different coupons obviously differ in price. The lecture's fix is the **yield**: the constant rate $y$ for which discounting the bond's cash flows gives the market price. For a zero-coupon bond, that is the formula of Section 1.4. For a coupon bond the equation

$$
P_{\text{market}} = \sum_{k=1}^{n}\frac{C}{(1 + y)^k} + \frac{N}{(1 + y)^n}
$$

is a polynomial equation of degree $n$ in $1/(1 + y)$. For $n \le 4$ there are algebraic formulas for the roots, but they are unwieldy, and for $n \ge 5$ there is in general no formula in radicals at all (the Abel–Ruffini theorem). So, as the lecturer says, in practice the yield "has to be numerical".

Existence and uniqueness are not a worry for ordinary bonds ($C \ge 0$, $N > 0$). For $y > -1$ the right-hand side is a continuous function of $y$ and strictly decreasing (every term $C/(1 + y)^k$ and $N/(1 + y)^n$ decreases, and the last one strictly). It tends to $+\infty$ as $y \downarrow -1$ and to $0$ as $y \to \infty$. By the intermediate value theorem every positive price is reached at some yield, and because the function is strictly decreasing it is reached at only one. So every positive price corresponds to exactly one yield: the "one-to-one relationship between price and yield" that the lecture mentions.

### Newton's method for the yield

A simple robust method is Newton's method: start from a guess $y_0$ and repeat

$$
y_{j+1} = y_j - \frac{P(y_j) - P_{\text{market}}}{P'(y_j)}.
$$

This replaces the curve by its tangent line at $y_j$ and jumps to where that line meets the target price. Because $P$ is decreasing and curved upwards ($P'' > 0$, the convexity of Section 1.7), the tangent line lies below the curve. So the point where the tangent reaches the target price is never to the right of the true yield. After at most one step the iterates therefore sit at or to the left of the true yield and then increase towards it, and once close they converge very fast (the number of correct digits roughly doubles each step). The one danger is a start far to the right of the answer: there the curve is flat, the tangent is nearly horizontal, and the first step can overshoot to an absurd value, even below $-1$ where the price formula makes no sense. A start near the coupon rate, as below, avoids this.

> **Worked example 1.6: implied yield of a 10-year 5% bond priced at 95**
>
> Target $P_{\text{market}} = 95$, with $P(y)$ from Example 1.5. Start at $y_0 = 6\%$, where $P = 92.6399$, and the slope $P'(0.06)$ is about $-701.14$ per unit of yield (that is $-7.011$ per percentage point). The first Newton step gives $y_1 = 0.06 - (92.6399 - 95)/(-701.14) = 0.056634$. The second gives $y_2 = 0.056687$. The third agrees to eight decimals: $y = 0.0566872$, about 5.669%. Check: $P(0.0566872) = 95.0000$. As the convexity argument predicts, the first step lands just to the left of the answer and the later steps climb up to it.
>
> The price 95 is below 100, and the bond pays a 5% coupon, so the yield must be above 5%. It is.

<!-- visual:f1-3 -->

The figure shows the **price–yield relationship** for 10-year bonds with annual coupons of 0, 3, 6 and 9 per 100 (this is the form of plot the lecture shows for a 10-year bond with different coupons). Look for three things: every curve slopes downward, so a higher yield means a lower price; the curves are bent, not straight, so a +1 point and a −1 point change in yield do not move the price by equal amounts; and at any yield a higher coupon means a higher price. The lecture states the first and third of these in words ("the higher the yield, the lower the price"; "the higher the coupon … the higher the yield for the same bond of the same maturity", which refers to the comparison at a fixed price).

Chapter 18 returns to this when it bootstraps discount factors from instruments.

## 1.6 The yield curve and forward rates

### Yields differ by maturity

In the real market, "the" interest rate does not exist. If you break up the yields of government bonds by maturity, they are not constant. A graph of yield against maturity is the **yield curve**, also called the **term structure** of interest rates. Strela's slide (data from the US Treasury) overlays the curves for several early-September dates, which the slide labels 1992, 2007, 2014, 2019, 2021, 2023 and 2024, over maturities from 0 to 30 years. His observations, which we repeat from the transcript:

- The normal shape rises with maturity, because investors want more yield for tying money up for longer. The 1992 curve is the lecture's example of a "classical" one, running from about 3% to about 7%. The 2014 and 2021 curves have the same shape at much lower levels, from around zero up to 2% or 3%.
- At the time of the lecture the curve was **inverted**: yields on short-dated securities were higher than yields on long-dated ones. The lecturer points out the inverted curves on the slide: 2007, 2019, a year before the lecture (2023) and the lecture date itself. The lecturer notes that an inverted curve has historically been followed by a recession, and says there is an academic literature on how reliable that signal is. He describes it as generally assumed to be predictive, and leaves it as an open question. We take no position on the claim here.
- The Federal Reserve sets the short-term rate. Strela notes that the cut expected at the September Fed meeting "immediately will bring the short end down", and says of the long end "I wish I knew". Xia, earlier in the lecture, makes the same point: the Fed sets the front end, while the shape of the whole curve also depends on supply and demand and many other factors.

<!-- visual:f1-4 -->

The figure uses stylised curves (not market data) to show the three shapes: rising, flat and inverted. The vertical axis is the yield, the horizontal axis is maturity. Reading across a curve at a given maturity gives the yield investors demand for that horizon.

### From the curve to discount factors

The slide also says that "discount factors for all times can be bootstrapped from the yield curve". Suppose the curve gives the annually compounded yield $z_t$ of a zero-coupon bond maturing at $t$ (a **zero rate** or *spot rate*). Then the discount factor for time $t$ is

$$
d(t) = \frac{1}{(1 + z_t)^t}.
$$

The price of any bond is then the sum of its cash flows times *their own* discount factors, rather than all at one flat rate:

$$
P = \sum_{k=1}^{n} C\,d(k) + N\,d(n).
$$

> **Worked example 1.7: pricing off a curve and comparing with a yield**
>
> Zero rates: $z_1 = 3\%$, $z_2 = 3.5\%$, $z_3 = 4\%$. The discount factors are $d(1) = 1/1.03 = 0.970874$, $d(2) = 1/1.035^2 = 0.933511$, $d(3) = 1/1.04^3 = 0.888996$.
>
> A 3-year bond with notional 100 and annual coupon 4 has price $P = 4\,d(1) + 4\,d(2) + 104\,d(3) = 3.88350 + 3.73404 + 92.45562 = 100.07316$, about $100.0732$.
>
> What single yield does this price correspond to? Solving $P(y) = 100.0732$ numerically gives $y = 3.9737\%$. This number lies between the lowest and highest zero rates (3% and 4%) because it is a kind of average of them, and it sits close to 4% because the average is weighted towards the 3-year rate, which carries most of the cash flow. At a flat $y = 4\%$ the same bond would be priced at exactly 100, so the curve makes it slightly more valuable.
>
> The yield is a summary of a price, not a fundamental quantity. Two bonds with different cash-flow dates will in general have different yields even though they are priced from the same curve.

### Forward rates

The last slide of Strela's part introduces the **forward rate**. A **forward rate agreement** (FRA) fixes today the interest rate $F_{tT}$ that will apply to a loan that *starts* at the future time $t$ and ends at $T$: you pay \$N at time $t$ and receive $N(1 + F_{tT})$ at time $T$ in the slide's picture (with the length of the period absorbed into the rate, so $F_{tT}$ is the total interest over the whole period, not an annual rate).

To compare with the annually compounded zero rates we quote the same agreement as an *annually compounded* forward rate $f_{t,T}$, defined by $(1 + f_{t,T})^{T - t} = 1 + F_{tT}$. For a one-year period ($T = t + 1$) the two numbers coincide.

The curve determines the forward rate by no-arbitrage. Consider two ways to turn \$1 today into money at time $T$, with annual compounding and $t < T$:

- Invest to $T$ at the spot rate: $(1 + z_T)^T$.
- Invest to $t$ at the spot rate, then lock in the forward rate today for the remaining $T - t$ years: $(1 + z_t)^t\,(1 + f_{t,T})^{T - t}$.

Both are riskless, so they must give the same result, otherwise one could borrow on one route and invest on the other for a riskless profit. Setting them equal:

$$
(1 + f_{t,T})^{T - t} = \frac{(1 + z_T)^T}{(1 + z_t)^t}.
$$

> **Worked example 1.8: forward rates from the curve of Example 1.7**
>
> One-year-ahead rate for the year from $t = 1$ to $T = 2$: $(1 + f_{1,2}) = 1.035^2/1.03 = 1.040024$, so $f_{1,2} = 4.0024\%$. For the year from 2 to 3: $1.04^3/1.035^2 = 1.050073$, so $f_{2,3} = 5.0073\%$. Over the two years from 1 to 3, $(1 + f_{1,3})^2 = 1.04^3/1.03$ gives $f_{1,3} = 4.504\%$.
>
> The forward rates lie above the spot rates because the curve slopes upward. This is the sense in which the market curve contains information about future rates. The lecture treats forwards and swaps only as a pointer to later lectures (Chapter 7), and so does this chapter.

## 1.7 Duration and convexity: how much does a bond move?

### The real problem

Bond prices are "sensitive to yields in a nonlinear fashion", in the lecture's words. If you hold bonds and yields change (they do), the value of your investment changes. How much? The lecture's answer is that the sensitivities are derivatives of the price with respect to the yield. In the fixed-income world they are called **durations** because they are usually scaled by price. The first derivative gives duration and the second gives **convexity**.

The slide that states the definitions is an image whose formulas the text extraction cannot read. What follows is the standard definition that matches the lecture's description ("derivative with respect to yield", "scaled by price"), and a later lecture in this corpus (Lecture 7) describes the modified duration as the inverse-price-weighted sensitivity of the price with respect to yield. We therefore define, with $P(y)$ the price as a function of the yield:

$$
D = -\frac{1}{P}\frac{dP}{dy}, \qquad \mathcal{C} = \frac{1}{P}\frac{d^2P}{dy^2}.
$$

$D$ is the **(modified) duration** and $\mathcal{C}$ the **convexity**. The minus sign makes $D$ positive for ordinary bonds, since price falls when yield rises. Duration answers the question "by what *fraction* does the price fall per unit rise in yield?".

### Why these two numbers are enough: Taylor's theorem

A smooth function is approximated near a point by its Taylor polynomial. Expand $P(y + \Delta y)$ to second order:

$$
P(y + \Delta y) \approx P(y) + P'(y)\,\Delta y + \tfrac12 P''(y)\,\Delta y^2.
$$

Divide by $P(y)$ and substitute the definitions:

$$
\boxed{\frac{\Delta P}{P} \approx -D\,\Delta y + \tfrac12\,\mathcal{C}\,(\Delta y)^2.}
$$

Duration is the straight-line part. Convexity corrects for the bending of the curve you saw in Figure 1.3. Write $\text{CF}_k$ for the cash flow paid at year $k$ (for a coupon bond, $C$ for $k < n$ and $C + N$ at $k = n$), so that $P(y) = \sum_k \text{CF}_k (1 + y)^{-k}$. For an ordinary bond every cash flow is nonnegative and at least one is positive, so $P''(y) = \sum_k k(k + 1)\,\text{CF}_k\,(1 + y)^{-k-2} > 0$ and $\mathcal{C} > 0$. The correction is therefore always positive: for equal rises and falls in yield, the price gain from a fall exceeds the price loss from a rise. This is not just a feature of the approximation. Because $P$ is a convex function, $P(y - h) + P(y + h) > 2P(y)$ exactly for every $h \neq 0$, which says precisely that the gain $P(y - h) - P(y)$ exceeds the loss $P(y) - P(y + h)$. That is a good feature to have.

### Duration of a zero-coupon bond

Take $P(y) = N(1 + y)^{-n}$. Differentiate:

$$
P'(y) = -n N (1 + y)^{-n - 1} = -\frac{n}{1 + y}\,P(y),
$$

so

$$
D = \frac{n}{1 + y}.
$$

(The number $n$ itself is the **Macaulay duration** of the zero. For a general bond, Macaulay duration is the average of the payment times $k$, each weighted by the share $\text{CF}_k(1 + y)^{-k}/P$ of the price that the cash flow at time $k$ contributes; the Lecture 7 slides call it the "cashflow weighted average payment time". For a single payment it is just that payment's time. With annual compounding, modified duration is Macaulay duration divided by $1 + y$, as you can check by differentiating $P = \sum_k \text{CF}_k (1 + y)^{-k}$. The Lecture 7 slides note that the Macaulay version came first.) Differentiate once more:

$$
P''(y) = n(n + 1)N(1 + y)^{-n - 2}, \qquad \mathcal{C} = \frac{n(n + 1)}{(1 + y)^2}.
$$

With continuous compounding, $P = Ne^{-yt}$ gives the cleaner $D = t$ and $\mathcal{C} = t^2$. A long zero is far more sensitive than a short one, and a longer bond has much larger convexity.

### Duration of a "continuous" par bond

The slide lists one more case, the duration of a "continuous" par bond. We read this as a bond that pays its coupon continuously, at the annual rate $c$ per unit of notional, with continuous compounding at the yield $y$, and maturity $T$. Its price per unit of notional is the discounted value of the coupon stream plus the discounted notional:

$$
P(y) = \int_0^T c\,e^{-ys}\,ds + e^{-yT} = c\,\frac{1 - e^{-yT}}{y} + e^{-yT}.
$$

It is a par bond when $y = c$, because then $P = 1 - e^{-cT} + e^{-cT} = 1$. To find the duration, differentiate with respect to $y$ (using the quotient rule for the first term):

$$
P'(y) = c\,\frac{T e^{-yT}\,y - (1 - e^{-yT})}{y^2} - T e^{-yT}.
$$

Now set $y = c$. The first term becomes $\dfrac{T e^{-cT}\,c - (1 - e^{-cT})}{c} = T e^{-cT} - \dfrac{1 - e^{-cT}}{c}$. The $Te^{-cT}$ terms cancel:

$$
P'(c) = -\frac{1 - e^{-cT}}{c}.
$$

Since $P(c) = 1$,

$$
D = \frac{1 - e^{-cT}}{c}.
$$

Sanity check: for $c = 4\%$ and $T = 5$ this is $(1 - e^{-0.2})/0.04 = 4.5317$ years, a little under the maturity of 5, as it must be: a bond that returns part of its value early is less sensitive than a zero of the same maturity, whose duration (with continuous compounding) is exactly $T$. As $c \to 0$ the formula tends to $T$ (the zero-coupon case). The matching result for an annually paying par bond is that its modified duration equals its annuity factor, $D = a(y) = (1 - (1 + y)^{-n})/y$. To see it, use the identity $P(y) = N + (C - yN)\,a(y)$ from Solution 1.8 below, with the coupon $C$ held fixed. Differentiating gives $P'(y) = -N\,a(y) + (C - yN)\,a'(y)$, and at the par yield $y = C/N$ the second term vanishes, so $P' = -N a$ and $D = -P'/P = a$. For the bond of Example 1.5 this gives $7.7217$.

> **Worked example 1.9: how much does the 10-year 5% bond move?**
>
> The bond of Example 1.5 at $y = 5\%$ has $P = 100$, $D = 7.7217$ and $\mathcal{C} = 74.998$ (computed from the second derivative).
>
> A rise in yield of 1 percentage point: the exact price is 92.6399, a change of $-7.3601\%$. The duration-only estimate is $-7.7217\%$, off by 0.36 points. Adding convexity: $-7.7217\% + \tfrac12(74.998)(0.01)^2 = -7.7217\% + 0.3750\% = -7.3467\%$, which is within 0.014 points of the exact answer.
>
> A fall of 1 point: the exact price is 108.1109, a change of $+8.1109\%$. Duration alone says $+7.7217\%$; with convexity, $+8.0967\%$.
>
> The asymmetry is the point: the same size of yield move costs 7.36% on the way up and pays 8.11% on the way down.

<!-- visual:i1-1 -->

In the interactive you choose the coupon, maturity and yield, then shift the yield. The exact price curve is drawn with its duration tangent line and its second-order (duration plus convexity) curve. Move the shock out to a large value and watch the straight line fail first while the quadratic stays close for much longer.

### Assumptions and limits

Duration and convexity describe small changes in a single yield that is shifted in parallel for every cash flow. A real curve moves in a more complicated way: its level, slope and curvature change separately, which Chapter 8 models by principal components. The Taylor approximation also deteriorates for large shifts, and for bonds where cash flows themselves depend on rates (callable or mortgage-backed bonds) the formulas above do not apply. For the plain bonds of this chapter they are exact derivatives of exact prices.

## 1.8 R as the working tool for financial time series

### Why R and what the lecture sets up

From Chapter 3 onward the course works with real price series. Kempthorne's part of the first lecture sets up the tools. The course uses R, a language built for statistics, with a long list of add-on packages. The lecture names packages by task:

| Task | Packages named in the lecture |
|---|---|
| Collect financial data from the internet | tidyquant, quantmod |
| Time-series objects | xts, zoo |
| Time-series forecasting | fpp2 |
| Regression modelling | car |
| Non-linear volatility models | rugarch |
| Regime modelling | fxregime |

The package **tidyquant** downloads data from two kinds of site. The first is Yahoo Finance, for stocks (the examples are GE, AMZN, GME), indexes (SP500, VIX) and crypto (BTC-USD). The second is FRED, the St. Louis Fed's database, which holds US Treasury and foreign government interest rates, exchange rates, commodity prices such as West Texas Intermediate crude oil, and macro series such as GDP, unemployment and CPI.

The lecture's working example is an R notebook, `FM_Intro1.Rmd` (distributed on the course site), that downloads and displays a range of such series. You compile (*knit*) it to PDF, HTML or slides containing all the commands, output and plots, and the downloaded data is saved to a workspace file (`data_fm_intro1.Rdata`) for later scripts.

### Two ways to run R

The lecture gives two options. **RStudio Cloud** (a free account at Posit) runs in a browser and is portable, but depends on the internet connection. The steps are: create the account, choose File, New File, R Markdown, paste in the notebook text, save, and press Knit; you will be asked to allow R packages to be installed, and you should agree. **Desktop RStudio** works offline and is typically faster. Two free books are recommended for learning R itself: *R Guide for NSC Statistics* (Deanna Li) and *R for Data Science* (Wickham and Grolemund).

### The calculations of this chapter in R

The notebook itself is distributed through the course site, so we do not reproduce it. The following short script is **Beyond the course**: it applies the formulas of this chapter in R, and you can run it in a notebook like the one above. It does not need the internet except for the last block. The numbers quoted in the comments were checked independently in Python, because R was not available in the environment where this book was prepared. Treat the R code itself as untested by us.

```
# bond price: annual coupons, flat yield y
bond_price <- function(y, n, C, N = 100) {
  k <- 1:n
  sum(C / (1 + y)^k) + N / (1 + y)^n
}

bond_price(0.04, 10, 5)   # 108.1109
bond_price(0.05, 10, 5)   # 100
bond_price(0.06, 10, 5)   # 92.6399

# implied yield: solve price(y) = 95 numerically
uniroot(function(y) bond_price(y, 10, 5) - 95,
        interval = c(0.001, 0.5))$root   # about 0.056687

# returns from a price vector
p  <- c(100, 110, 99)
simple <- p[-1] / p[-length(p)] - 1       # 0.10, -0.10
logret <- diff(log(p))                    # 0.0953, -0.1054
sum(logret)                               # -0.0100 = log(99/100)

# real data (needs an internet connection and the tidyquant package)
library(tidyquant)
sp <- tq_get("^GSPC", get = "stock.prices", from = "2020-01-01")
```

Three things about this code matter. `uniroot` is R's root finder, the numerical counterpart of the Newton iteration of Section 1.5; it needs an interval in which the function changes sign, which exists because the price is decreasing in the yield. `diff(log(p))` is the standard way to get log returns, and `sum(logret)` equalling the total log return $\ln(99/100)$ is the additivity property of Section 1.2. The last block downloads a real series; its output depends on the date you run it, so we show no numbers for it.

## 1.9 Exercises

1. **(Concept)** Classify each as a hedger, a market maker or a proprietary trader, and give a reason. (a) An airline that buys oil forwards to fix next year's fuel cost. (b) A bank desk that quotes 99.98 to buy and 100.02 to sell a bond all day, and closes out its inventory at the end of each day. (c) A fund manager who buys a stock because she believes it is undervalued.
2. **(Computation)** You invest \$2000 at a nominal 8% for 10 years. Find the final amount with annual, semi-annual and continuous compounding.
3. **(Computation)** A credit card quotes a nominal 12% compounded monthly (1% per month). Find its effective annual rate, and the equivalent continuously compounded rate.
4. **(Proof)** Show that $\lim_{m\to\infty}(1 + r/m)^{mn} = e^{rn}$ by taking logarithms and using L'Hôpital's rule instead of the difference-quotient argument of the text.
5. **(Computation)** Using the no-arbitrage argument of Section 1.3, find the fair price today of the right to receive \$250 in 4 years when the annual rate is 3.5%. Describe the borrowing strategy and show that it makes zero profit at that price.
6. **(Computation)** (a) Find the price of a 10-year zero-coupon bond with notional 100 at yield 3%. (b) A 2-year zero with notional 100 trades at 92. Find its yield.
7. **(Computation)** A 4-year bond has notional 1000 and annual coupon 60. Find its price at yield 7%, both by summing four discounted cash flows and by the closed formula. How much of the price comes from the notional?
8. **(Proof)** Prove that a bond with coupon rate equal to the yield is priced at par, for any maturity, and prove that its price is above par when the yield is below the coupon rate.
9. **(Computation)** The bond of Exercise 7 trades at 960. Starting from $y_0 = 7\%$, do two Newton steps for the yield. Use $P'(0.07) = -3310.74$.
10. **(Concept)** Why is the yield, rather than the price, used to compare bonds? Give an example in which a higher price corresponds to the better-yielding bond.
11. **(Computation)** Price a 2-year and a 10-year bond, each with notional 100 and annual coupon 5, at a flat yield of 3%. By roughly how much does each exceed 100, and why is the longer bond's premium so much bigger?
12. **(Application)** Zero rates are $z_1 = 2\%$, $z_2 = 3\%$, $z_3 = 3.5\%$. (a) Find the discount factors. (b) Price a 3-year bond with notional 100 and annual coupon 5. (c) Find its yield.
13. **(Computation)** With the curve of Exercise 12, find the forward rates $f_{1,2}$, $f_{2,3}$, and $f_{1,3}$ (the annual rate for the two years from $t = 1$ to $T = 3$).
14. **(Computation)** A 7-year zero with notional 100 trades at a yield of 6%. (a) Find its modified duration and convexity. (b) The yield rises by 0.5 percentage points. Estimate the price change using duration only, then using duration and convexity, and compare with the exact change.
15. **(Proof)** Derive $\mathcal{C} = n(n + 1)/(1 + y)^2$ for a zero-coupon bond, and show that for the continuously compounded zero $P = Ne^{-yt}$ we get $D = t$ and $\mathcal{C} = t^2$.
16. **(Computation)** A continuous par bond has coupon $c = 4\%$, so its price is 1 at yield 4%. Find its duration for $T = 5$ and $T = 30$, and compare with the zero-coupon duration $T$. What happens to the duration as $T \to \infty$?
17. **(Application)** A pension fund owes \$1,000,000 in present value, due in 6 years, at a flat 4% annual yield. It wants to hold zeros maturing in 2 and 10 years so that the *duration* of its assets matches the duration of its liability. (a) What fraction of the money goes to each? (b) Compute the surplus (assets minus liabilities) if yields rise by 0.5 points and if they fall by 0.5 points. Comment.
18. **(Application)** Write R code, as in Section 1.8, that takes a vector of prices and returns both the simple returns and the log returns. For the prices 100, 110, 99, what are the values, and which kind adds up over time? Then say what the total simple return over the two periods is.

### Solutions

> **Solution 1.1**
>
> (a) Hedger: the airline already has exposure to oil prices and uses the forward to remove it. (b) Market maker: the desk earns the spread of $100.02 - 99.98 = 0.04$ per 100 on each round trip and flattens its inventory so as not to carry risk. (c) Proprietary trader (portfolio manager): she takes a position in the hope of a return and so accepts risk.

> **Solution 1.2**
>
> Annual: $2000 \times 1.08^{10} = 4317.85$. Semi-annual: 20 periods at 4%, $2000 \times 1.04^{20} = 4382.25$. Continuous: $2000\,e^{0.8} = 4451.08$. The three increase, as they should.

> **Solution 1.3**
>
> EAR $= 1.01^{12} - 1 = 0.126825$, that is 12.68%. The continuous equivalent solves $e^{r_c} = 1.126825$, so $r_c = \ln 1.126825 = 12\ln 1.01 = 0.119404$, that is 11.94%.
>
> The quoted 12% is a nominal rate; what you actually pay in a year is 12.68%.

> **Solution 1.4**
>
> Let $L = \lim_{m\to\infty} mn\ln(1 + r/m)$. Write $m = 1/h$ with $h \to 0^+$, so $L = n\lim_{h \to 0^+}\ln(1 + rh)/h$. This is of the form $0/0$. By L'Hôpital, differentiate numerator and denominator in $h$: the numerator's derivative is $r/(1 + rh)$, the denominator's is 1. The quotient of derivatives $r/(1 + rh) \to r$. Hence $L = rn$. Since the exponential is continuous, $(1 + r/m)^{mn} = e^{mn\ln(1 + r/m)} \to e^{rn}$.
>
> Check with $r = 0.06$, $n = 1$ and $m = 10^6$: the factor equals $e^{0.06}$ to six decimals.

> **Solution 1.5**
>
> The fair price is $x = 250/1.035^4 = 217.8606$.
>
> Strategy: borrow $x$ now and buy the right. At year 4 you receive 250 and owe $217.8606 \times 1.035^4 = 250.00$. The net amount is zero. At any price below $x$ the same loan would leave a positive profit at year 4 (an arbitrage for the buyer). At any price above $x$ the buyer would lose, and the reverse strategy (sell the right, lend the proceeds at 3.5% for 4 years, pay the 250 out of the proceeds) would leave the seller a riskless profit. Only $x$ itself admits no arbitrage.

> **Solution 1.6**
>
> (a) $100/1.03^{10} = 74.4094$. (b) $y = (100/92)^{1/2} - 1 = 0.042572$, about 4.26%. Check: $92 \times 1.042572^2 = 100$.

> **Solution 1.7**
>
> Cash flows 60, 60, 60 and 1060. Discount at 7%: $60/1.07 + 60/1.07^2 + 60/1.07^3 + 1060/1.07^4 = 56.0748 + 52.4063 + 48.9779 + 808.6689 = 966.1279$.
>
> Closed formula: annuity factor $(1 - 1.07^{-4})/0.07 = 3.387211$, so $60 \times 3.387211 + 1000/1.07^4 = 203.2327 + 762.8952 = 966.1279$.
>
> The notional contributes 762.90 of the price, about 79%.

> **Solution 1.8**
>
> Let $C = yN$. Then $P = yN\,\dfrac{1 - v^n}{y} + Nv^n = N(1 - v^n) + Nv^n = N$ for every $n$.
>
> For the second part, write the annuity factor as $a = (1 - v^n)/y$, so that $1 - v^n = ya$. Then $N = N(1 - v^n) + Nv^n = yNa + Nv^n$. Subtract this from $P = Ca + Nv^n$, which gives $P - N = (C - yN)\,a$. (At $y = 0$ the same identity holds directly: $P - N = nC$ and $a = n$.) The annuity factor $a = v + v^2 + \cdots + v^n$ is positive for every $y > -1$, since each $v^k > 0$. If the yield is below the coupon rate, $y < C/N$, then $C - yN > 0$ and $P > N$. If the yield is above the coupon rate the sign flips and $P < N$. Example 1.5 shows both: $108.11 > 100 > 92.64$.

> **Solution 1.9**
>
> $P(0.07) = 966.1279$, so $P(y_0) - 960 = 6.1279$. First step: $y_1 = 0.07 - 6.1279/(-3310.74) = 0.07 + 0.001851 = 0.071851$. At $y_1$ the price is 960.0256 and the slope is $P'(y_1) = -3283.10$, so the second step moves by a further $0.0256/3283.10 = 0.0000078$: $y_2 = 0.071859$. (Reusing the slope $-3310.74$ instead gives $0.0000077$ and the same $y_2$ to six decimals.) The exact yield is 0.0718587, so after two steps we agree to six decimals.

> **Solution 1.10**
>
> Price depends on the maturity and the coupon as well as on the interest rate, so prices of different bonds are not comparable. Yield puts every bond on the same scale: the one flat rate that reproduces its market price.
>
> Example: a 1-year zero with notional 100 priced at 94 has yield $100/94 - 1 = 6.38\%$. A 10-year zero with notional 100 priced at 60 has yield $(100/60)^{1/10} - 1 = 5.24\%$. The first bond has the higher price *and* the higher yield, so the price ranking says nothing about which bond pays better. Prices differ here mostly because the cash flows are one year and ten years away.

> **Solution 1.11**
>
> $P_2 = 5/1.03 + 105/1.03^2 = 4.8544 + 98.9726 = 103.8269$. $P_{10}$: annuity factor $(1 - 1.03^{-10})/0.03 = 8.530203$, so $P_{10} = 42.6510 + 100/1.03^{10} = 42.6510 + 74.4094 = 117.0604$. The 2-year bond exceeds par by 3.83, the 10-year bond by 17.06.
>
> Each year the bond earns 2 points more than the market rate (5% against 3%) on notional 100, and this surplus is received for every year until maturity, so the surplus accumulates for longer on the longer bond.

> **Solution 1.12**
>
> (a) $d(1) = 1/1.02 = 0.980392$, $d(2) = 1/1.03^2 = 0.942596$, $d(3) = 1/1.035^3 = 0.901943$.
>
> (b) $P = 5(0.980392 + 0.942596 + 0.901943) + 100(0.901943) = 5(2.824931) + 90.1943 = 14.12465 + 90.19427 = 104.31892$, about $104.3189$ (keeping one more decimal in each term avoids a rounding slip in the last digit).
>
> (c) Solve $P(y) = 104.3189$ with coupon 5 and $n = 3$: $y = 3.4596\%$, which lies between 3% and 3.5% and is close to the 3-year zero rate 3.5% as expected. Check: at that yield $5\,(1 - 1.034596^{-3})/0.034596 + 100/1.034596^3 = 104.3189$.

> **Solution 1.13**
>
> $f_{1,2}$: $1 + f = 1.03^2/1.02 = 1.0609/1.02 = 1.040098$, so $f_{1,2} = 4.0098\%$.
>
> $f_{2,3}$: $1 + f = 1.035^3/1.03^2 = 1.108718/1.0609 = 1.045073$, so $f_{2,3} = 4.5073\%$.
>
> $f_{1,3}$: $(1 + f)^2 = 1.035^3/1.02 = 1.108718/1.02 = 1.086978$, and the square root is 1.042583. So $f_{1,3} = 4.2583\%$.
>
> Consistency: compounding the two single-year forward rates gives the two-year growth, $1.040098 \times 1.045073 = 1.086978$, the same number (the $1.03^2$ cancels). So $1 + f_{1,3}$ is the geometric mean of $1 + f_{1,2}$ and $1 + f_{2,3}$, and $f_{1,3}$ lies between the two single-year forward rates.

> **Solution 1.14**
>
> (a) $D = 7/1.06 = 6.6038$. $\mathcal{C} = 7 \times 8/1.06^2 = 49.8398$.
>
> (b) Duration only: $-6.6038 \times 0.005 = -3.3019\%$. With convexity: $-3.3019\% + \tfrac12(49.8398)(0.005)^2 = -3.3019\% + 0.0623\% = -3.2396\%$.
>
> Exact: price at 6% is $100/1.06^7 = 66.5057$ and at 6.5% is $100/1.065^7 = 64.3506$, a change of $-3.2405\%$. So duration alone errs by 0.06 points, and duration plus convexity by less than 0.001 points.

> **Solution 1.15**
>
> $P = N(1 + y)^{-n}$. $P' = -nN(1 + y)^{-n-1}$. $P'' = n(n + 1)N(1 + y)^{-n-2}$ (differentiating a power again brings down $-(n + 1)$, and the minus signs cancel). Dividing by $P$: $\mathcal{C} = P''/P = n(n + 1)(1 + y)^{-2}$.
>
> Continuous: $P = Ne^{-yt}$, $P' = -tP$, $P'' = t^2P$, so $D = -P'/P = t$ and $\mathcal{C} = P''/P = t^2$.
>
> Check with $n = 10$, $y = 5\%$: $\mathcal{C} = 110/1.05^2 = 99.7732$, which agrees with a finite-difference estimate from the price function.

> **Solution 1.16**
>
> $D(T) = (1 - e^{-0.04T})/0.04$. For $T = 5$: $(1 - e^{-0.2})/0.04 = 0.181269/0.04 = 4.5317$. For $T = 30$: $(1 - e^{-1.2})/0.04 = 0.698806/0.04 = 17.4701$.
>
> The zero-coupon duration would be 5 and 30. The par bond's duration is below $T$ in both cases and the shortfall grows with $T$. As $T \to \infty$ the exponential vanishes and $D \to 1/c = 25$ years, a finite limit, while the zero's duration grows without bound. A perpetual par bond is not infinitely sensitive, because most of its value arrives early.

> **Solution 1.17**
>
> (a) Liability duration $D_L = 6/1.04 = 5.7692$. The zeros have $D_2 = 2/1.04 = 1.9231$ and $D_{10} = 10/1.04 = 9.6154$. The duration of a portfolio is the value-weighted average of the durations (because $P$ is a sum of the components' prices and derivatives add). With weight $w$ in the 2-year zero: $wD_2 + (1 - w)D_{10} = D_L$, so $w = (9.6154 - 5.7692)/(9.6154 - 1.9231) = 0.5$. Half the money, \$500,000, goes to each.
>
> (b) Face values: $500{,}000 \times 1.04^2 = 540{,}800$ and $500{,}000 \times 1.04^{10} = 740{,}122$. The liability's face value is $1{,}000{,}000 \times 1.04^6 = 1{,}265{,}319$. At a yield of 4.5%: assets $= 540{,}800/1.045^2 + 740{,}122/1.045^{10} = 495{,}227 + 476{,}585 = 971{,}812$, liability $= 1{,}265{,}319/1.045^6 = 971{,}633$, so the surplus is $+\$179$. At 3.5%: assets $= 504{,}842.59 + 524{,}686.51 = 1{,}029{,}529.10$, liability $= 1{,}029{,}337.84$, so the surplus is $+\$191$. (Here the cents matter: rounding each asset to whole dollars first would give a surplus of \$192.)
>
> The first-order change cancels, so the surplus is small, and it is positive whichever way yields move. That is convexity at work: the pair of a short and a long zero has more convexity than the single 6-year zero it replaces (the value-weighted average of $n(n + 1)$ is $\tfrac12(2 \cdot 3) + \tfrac12(10 \cdot 11) = 58$ for the pair, against $6 \cdot 7 = 42$ for the liability, with the same factor $1/1.04^2$ in each), so it gains more when yields fall and loses less when they rise. Duration matching removes the first-order risk of a parallel shift only; it does not protect against a change in the shape of the curve.

> **Solution 1.18**
>
> ```
> returns <- function(p) {
>   list(simple = p[-1] / p[-length(p)] - 1,
>        log    = diff(log(p)))
> }
> returns(c(100, 110, 99))
> ```
>
> Simple returns: $0.10$ and $-0.10$. Log returns: $\ln 1.1 = 0.0953$ and $\ln 0.9 = -0.1054$. Log returns add: $0.0953 - 0.1054 = -0.0100 = \ln(99/100)$. The total simple return is $1.1 \times 0.9 - 1 = -1\%$, not the sum $0\%$ of the simple returns.

## 1.10 Summary

Money now and money later are linked by an interest rate. With a constant rate $r$, \$1 grows to $(1 + r/m)^{mn}$ under $m$-times-a-year crediting, and to $e^{rn}$ in the limit. Reversing the direction, no arbitrage forces the price of \$1 received in $n$ years to be the discount factor, $(1 + r)^{-n}$ or $e^{-rn}$.

A zero-coupon bond has price $N/(1 + y)^n$. A coupon bond is a sum of discounted cash flows with the closed form $P = C\,(1 - (1 + y)^{-n})/y + N(1 + y)^{-n}$. The yield is the single rate that reproduces a market price: closed form for a zero and a numerical solution for a coupon bond. Price falls as yield rises, rises with coupon, and equals par when coupon rate equals yield. In real markets, yields depend on maturity (the yield curve), and the forward rate follows from comparing two routes to the same date.

Duration $D = -P'/P$ and convexity $\mathcal{C} = P''/P$ give $\Delta P/P \approx -D\Delta y + \tfrac12\mathcal{C}(\Delta y)^2$. For a zero, $D = n/(1 + y)$ and $\mathcal{C} = n(n + 1)/(1 + y)^2$.

What to remember:

- Rates must be quoted with their compounding convention before they can be compared.
- A price is a discounted sum of cash flows, and a yield is that price read backwards.
- Duration is a first derivative, convexity a second one, and duration alone understates the price when yields fall.
- Log returns add over time. Simple returns do not.
- Vocabulary: long/short, bid/offer, hedger/market maker/proprietary trader, LP/GP, primary/secondary market.

Chapter 2 now supplies the linear algebra needed for the one-period models of Chapter 3.

## Sources

Course materials used (MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/):

- Lecture 1 slides, "Introduction. Financial Terms and Concepts. Bond Math": the market-terms part by Jake Xia and the discounting and bond-math part by Vasily Strela.
- Lecture 1 slides, "Using R/RStudio to Analyze Financial Time Series" (Peter Kempthorne).
- The video transcripts of Lecture 1, parts 1 to 3 (Xia's tour of markets in parts 1 and 2, Strela's interest-rate and bond discussion in part 3).
- Lecture 7 (Linear Rates Models) slides and a later rates lecture transcript are each cited once, for the description of modified duration and for the funding-rate remark.

Beyond the course (author-created): the derivation of the continuous-limit proof, the geometric sum, Newton's method for the yield, the Taylor form of the price change, the derivations of the duration and convexity formulas, the R script of Section 1.8, and Exercises 1 to 18 (no problem set belongs to this lecture). The slide formulas for yield, duration and convexity were not readable in the text extraction and are reconstructed from the lecturer's words.

Supplementary: the books named in the lecture for learning R are *R Guide for NSC Statistics* (Deanna Li, https://bookdown.org/dli/rguide/) and *R for Data Science* (Wickham and Grolemund, https://r4ds.had.co.nz/).
