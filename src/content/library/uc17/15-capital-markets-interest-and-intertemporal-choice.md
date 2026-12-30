## 15.1 Where does capital come from?

A firm that wants to open a new factory needs two kinds of input. It needs workers, and Chapter 7 and Chapter 14 explained where they come from: households decide how many hours to work, firms decide how many hours to hire, and the wage settles in between. It also needs the factory itself: the building, the machines, the land, the computers. Where does all of that come from?

Lecture 21 of 14.01 opens with exactly this question. Capital is an awkward input because it is "everything else": every physical input that is not labor. Yet all forms of capital share one feature, and the lecture puts it at the centre of the topic. **Capital is a diversion of current consumption towards future production and consumption.** The oldest example is the farmer who does not eat all of this year's grain, but keeps some back as seed. The seed is his capital. He consumes less now so that there will be a harvest, and therefore consumption, next year.

A modern economy works the same way, only with money in between. Rather than counting cranes, lathes and office towers separately, the course asks us to think of capital as **financial capital**: the money that is invested in buildings, machines and land. A firm that wants to build gets this money in **capital markets**, which the lecture describes as a pool of money that firms can draw on. And the pool is filled by households, through their decisions about how much to *save*.

This gives a neat symmetry between the two inputs of the production function.

| | Labor | Capital |
|---|---|---|
| Who supplies it? | households, by working | households, by saving |
| What is given up? | leisure today | consumption today |
| Who demands it? | firms, to produce | firms, to invest |
| Price that clears the market | the wage $w$ | the interest rate $i$ |
| Household theory behind supply | labor-leisure choice (Chapter 7) | intertemporal choice (Sections 15.8 to 15.10) |

### The pool-of-money picture

Think of the capital market as a reservoir. Saving pours water in; firms' investment draws water out. The price of water is the interest rate, $i$: the rate a borrower must pay to get households to lend. A high interest rate makes households keen to save (more water poured in) and makes firms reluctant to borrow (less water drawn out). A low rate does the reverse. Somewhere in between there is a rate at which the inflow and the outflow match. That is the equilibrium of the capital market, the point labelled e in the course's Figure 21-1.

The analogy is useful, but it breaks in three places, and each one matters later. First, the water is not one uniform liquid: savers lend through banks, bonds and shares, each paying a different rate, and the lecture deliberately compresses all of them into one effective rate $i$. Second, money poured in today is drawn out today but repaid *later*, so every transaction in this market has a time dimension that a reservoir lacks; most of this chapter is about handling that dimension. Third, the reservoir picture suggests that more saving is always available at a higher price. Section 15.10 shows that this is not guaranteed: a higher interest rate may make households save *less*.

The demand side of this market is not new. A firm's demand for capital comes from the production theory of Chapter 8 and the factor-demand logic of Chapter 14: capital has a diminishing marginal product, so the more capital a firm already has, the less it will pay for one more unit. That makes the demand for capital slope downward in the interest rate. The supply side is the new ingredient, and it requires a new piece of consumer theory: **intertemporal choice**, the choice between consumption today and consumption tomorrow.

Figure 15.1 shows the market in the form we shall use throughout. To make it concrete, it uses an author-built linear example (the course figure has no numbers): the quantity of funds supplied each year is $Q_S = 20i$ and the quantity demanded is $Q_D = 120 - 10i$, both in billions of dollars per year, with the interest rate $i$ measured in percent. Setting them equal, $20i = 120 - 10i$, gives $30i = 120$, so the equilibrium rate is $i^\ast = 4$ percent and \$80 billion a year flows from savers to investors.

<!-- visual:f15-1 -->

Look at the two curves in the figure. The downward-sloping one is firms' demand for funds: at 8 percent firms want only \$40 billion, at 2 percent they want \$100 billion. The upward-sloping one is households' supply of saving: \$40 billion at 2 percent, \$160 billion at 8 percent. Only at 4 percent do the two agree. At any higher rate savers would be offering more than firms want to borrow, and competition among lenders would push the rate down; at any lower rate the reverse happens.

> **Key idea: capital is postponed consumption**
>
> Physically, capital is machines, buildings and land. Economically, it is consumption that households chose not to enjoy today, lent to firms through capital markets, and turned into future production. Households supply it by saving, firms demand it to invest, and the interest rate is the price that balances the two.

## 15.2 The interest rate: the price of time

### Lending, borrowing and the people in between

The lecture makes the abstract idea of "saving" concrete with a personal example. The lecturer imagines taking an unpaid year off. He earns his salary this year and nothing next year, so he must decide how to spread one year's pay over two years. He could spend everything now and starve next year, which is absurd. The alternative is to save: to lend part of this year's income to firms and live next year on the repayment and the interest.

Nobody negotiates loans with large companies personally. Instead, savers lend *indirectly*, through **financial intermediaries**. The students in the lecture list the main routes:

- A bank deposit. The saver lends to the bank, the bank lends to firms, and the difference between the rate the bank charges and the rate it pays is the bank's profit.
- Corporate bonds. The saver lends directly to a company, cutting out the middleman.
- Shares (stock), directly or through a mutual fund. Strictly, buying a share buys part-ownership rather than making a loan; it pays back through dividends and through capital gains when the share price rises.
- Government bonds, which lend to the government rather than to firms (we return to this route in Section 15.11).

A student also points out that most shares and bonds are bought from earlier owners in a *secondary market*, not from the firm itself. The lecturer agrees and sets this aside: the simple model imagines that every new security is issued by the firm that needs the money. All of these routes are then compressed into a single **interest rate** $i$, the extra amount, per dollar lent, that a lender receives after one period.

> **Definition (interest rate)**
>
> If lending \$1 today returns $1 + i$ dollars one period from now, then $i$ is the **interest rate** for that period. It is written as a decimal in formulas ($i = 0.07$) and usually quoted as a percentage (7 percent). A **period** can be any length: a year, a month or a decade. The lecture usually means a year.

The lecture uses the letters $i$ and $r$ interchangeably for the interest rate. This book has already used $r$ for the *rental rate* of capital (Chapter 8 and Chapter 14), so in this chapter the interest rate is always $i$. Section 15.6 explains how the two are connected.

> **Worked example 15.1: what interest rate is that?**
>
> A café owner borrows \$2,000 from a bank and agrees to repay \$2,140 in one year. The interest is the extra repayment, \$140, so the interest rate is $i = 140/2{,}000 = 0.07$, or 7 percent. Check: $2{,}000 \times 1.07 = 2{,}140$.
>
> Suppose the bank pays its depositors 2 percent and lends at 7 percent. On \$1 million of deposits, all lent out, it pays $0.02 \times 1{,}000{,}000 = 20{,}000$ dollars to depositors and collects $0.07 \times 1{,}000{,}000 = 70{,}000$ dollars from borrowers. The spread of \$50,000 pays for the bank's work of finding, checking and monitoring borrowers, and for the risk that some of them will not repay. This is why the rate a household *earns* on savings is lower than the rate a firm *pays* to borrow; the lecture returns to the difference when it discusses which rate a firm should use (Section 15.6).

### The interest rate is a price

Why call the interest rate a *price*? A price measures what you give up to get something. Spending \$1 on consumption today means not saving that \$1, and the saved dollar would have become $1 + i$ dollars next year. So:

> **Key idea: the price of consuming now**
>
> One more dollar of consumption today costs $1 + i$ dollars of consumption next period. The interest rate is therefore the price of current consumption (more precisely, $1 + i$ is the relative price of today's consumption in terms of tomorrow's). The lecture draws the parallel with labor supply: just as the wage is the price of leisure, the interest rate is the price of first-period consumption.

Read in the other direction, one dollar of consumption next period costs only $1/(1 + i)$ dollars today, because that is the amount you would need to put aside now. This reverse price is the idea behind present value, the central tool of the chapter. Before reaching it, we need to see how money grows when it is left to earn interest.

## 15.3 Future value and the power of compounding

### One period, then many

Deposit an amount $P$ today at interest rate $i$. After one period you have the original deposit plus the interest on it:

$$
P + iP = P(1 + i) .
$$

Leave the whole balance in the bank for a second period. Now *the balance* $P(1 + i)$ earns interest, so after two periods you have

$$
P(1 + i) + i\,P(1 + i) = P(1 + i)(1 + i) = P(1 + i)^2 .
$$

Each further period multiplies the balance by another factor $1 + i$, for the same reason. After $t$ periods the balance, called the **future value** of $P$, is

$$
FV_t = P(1 + i)^t .
$$

The formula hides one important fact. In the second period you earned interest not only on the original $P$ but also on the first period's interest $iP$: the extra amount is $i \cdot iP = i^2 P$. The lecture calls this "the miracle of compounding": **you earn interest on your interest.** If instead you earned interest only on the original deposit (*simple interest*), after $t$ periods you would have just $P(1 + it)$.

A numerical sanity check: \$500 at 6 percent for three years grows to $500 \times 1.06^3 = 500 \times 1.191016 = 595.51$ dollars. Simple interest would give $500(1 + 0.18) = 590$ dollars. The difference, \$5.51, is interest earned on earlier interest. Over three years it is small; over forty years, as we shall see, it is most of the money.

> **Beyond the course: the rule of 72**
>
> How long does it take money to double? Solve $(1 + i)^t = 2$: taking logarithms, $t = \ln 2 / \ln(1 + i)$. For small $i$, $\ln(1 + i)$ is close to $i$, and $\ln 2 \approx 0.69$, so $t \approx 0.69/i$. Bankers round the numerator up to 72 (in percentage terms) because 72 has many divisors and slightly corrects for the approximation: doubling time $\approx 72/(\text{rate in percent})$. At 6 percent the rule gives 12 years; the exact answer is $\ln 2/\ln 1.06 = 11.90$ years.

### Saving every year: the future value of an annuity

People rarely save once. More often they put aside the same amount $A$ at the end of every year for $n$ years. A stream of equal payments like this is called an **annuity**. What is it worth at the end of year $n$?

The deposit made at the end of year 1 earns interest for $n - 1$ years, the deposit at the end of year 2 for $n - 2$ years, and so on, down to the last deposit, which earns nothing. The total is

$$
FV = A(1 + i)^{n-1} + A(1 + i)^{n-2} + \cdots + A(1 + i) + A .
$$

To add this up, write $g = 1 + i$ and call the sum $S = A(1 + g + g^2 + \cdots + g^{n-1})$. Multiply by $g$: $gS = A(g + g^2 + \cdots + g^n)$. Subtracting $S$ from $gS$ cancels every term except the last of $gS$ and the first of $S$:

$$
gS - S = A(g^n - 1) \quad\Longrightarrow\quad S = A\,\frac{g^n - 1}{g - 1} = A\,\frac{(1 + i)^n - 1}{i} ,
$$

because $g - 1 = i$. (The division is legal as long as $i \neq 0$; at $i = 0$ the sum is simply $nA$.)

The lecture uses this formula to make a point about retirement saving that it calls "the parents' lecture". Its example works at 7 percent: a worker who saves \$3,000 a year for the first 15 years of a career and then stops accumulates \$75,387, which, left alone for 33 more years, grows to about \$703,010. A second worker who saves nothing for 15 years and then \$3,000 a year for 33 years retires with about \$356,800, roughly half as much, despite saving for more than twice as long. Here is the same comparison with our own numbers.

> **Worked example 15.2: the early saver and the late saver**
>
> Ana and Ben both start work at 25 and retire at 65, forty years later. Both can save at $i = 7$ percent. Ana saves \$2,000 at the end of each of her first 10 working years and then never saves again. Ben saves nothing for 10 years and then \$2,000 at the end of each of the remaining 30 years.
>
> *Ana.* After 10 years her account holds $2{,}000 \times (1.07^{10} - 1)/0.07$. Since $1.07^{10} = 1.967151$, this is $2{,}000 \times 0.967151/0.07 = 2{,}000 \times 13.81645 = 27{,}632.90$ dollars. She then leaves it untouched for 30 years: $27{,}632.90 \times 1.07^{30} = 27{,}632.90 \times 7.612255 = 210{,}348.65$ dollars.
>
> *Ben.* His 30 deposits accumulate to $2{,}000 \times (1.07^{30} - 1)/0.07 = 2{,}000 \times 6.612255/0.07 = 2{,}000 \times 94.46079 = 188{,}921.57$ dollars.
>
> Ana put in \$20,000 and retires with \$210,349. Ben put in \$60,000, three times as much, and retires with \$188,922. Ana's money had longer to earn interest on interest.
>
> Sanity check: at $i = 0$ there is no compounding, and Ben would win easily, \$60,000 to \$20,000. The ranking flips somewhere between. Solving numerically, the two plans tie at $i \approx 6.28$ percent: below that, Ben's extra contributions matter more; above it, Ana's extra years of compounding do.

The interactive below lets you run this race yourself. Change the interest rate, the annual deposit, or the number of early years, and watch how the two balances grow. Notice how the early saver's curve, flat after year 10, nevertheless keeps bending upward: that curvature is interest on interest.

<!-- visual:i15-1 -->

Things to try: set the rate to 6 percent and see the late saver win narrowly; set it to 8 percent and see the early saver win by more than \$60,000; set the rate to 0 and confirm that both balances are simply the sums of the deposits. The lecture's own analogy is two ramps at a science museum: a ball on the ramp that is steep first and flat later beats the ball on the ramp that is flat first and steep later, because it carries its speed for longer.

## 15.4 Present value: bringing the future back to today

### Why you cannot add dollars from different years

Suppose someone offers you \$100 next year. How much is that worth *today*? The lecture's answer starts from a simple observation: **a dollar tomorrow is worth less than a dollar today.** If you had the dollar today you could lend it and have $1 + i$ dollars tomorrow. A dollar that only arrives tomorrow has missed that opportunity.

So dollars at different dates are different goods, in the same way that pizzas and movies are different goods. The lecture makes the point with a joke: if someone told you they had "nine pizzas-plus-movies", you would not know what they had. Saying "I will receive \$300 in total over the next three years" is just as meaningless until we say when each dollar arrives. To add them up we need a converter, and the interest rate supplies it.

### The present value formula

How much must you deposit today to have \$100 in one year, at 10 percent? If you deposit $PV$, you will have $PV \times 1.1$ next year. Setting $PV \times 1.1 = 100$ gives $PV = 100/1.1 = 90.91$ dollars, the lecture's example. In general, run the future-value formula backwards.

> **Definition (present value)**
>
> The **present value** of an amount $F$ received $t$ periods from now, at interest rate $i$, is the amount that would grow to $F$ in $t$ periods if deposited today:
>
> $PV = \dfrac{F}{(1 + i)^t}$.
>
> The factor $1/(1 + i)^t$ is the **discount factor** for date $t$, and computing a present value is called **discounting**. The interest rate used to discount is called the **discount rate**.

The reasoning is just algebra on the future-value formula: $PV(1 + i)^t = F$, and dividing both sides by the positive number $(1 + i)^t$ gives the definition. A quick check: \$1,000 received in four years at 5 percent is worth $1{,}000/1.05^4 = 1{,}000/1.215506 = 822.70$ dollars today, and indeed $822.70 \times 1.215506 = 1{,}000$.

Present value depends on three things: the size of the payment $F$ (larger payments are worth more), the delay $t$ (later payments are worth less), and the interest rate $i$ (at higher rates, future payments are worth less). Figure 15.2 shows the last two together.

<!-- visual:f15-2 -->

The figure plots the present value of \$100 against the number of years until it is received, at three interest rates. At 2 percent, \$100 thirty years from now is still worth \$55.21 today. At 5 percent it is worth \$23.14. At 10 percent it is worth only \$5.73. The curves are exponential decays, so the ratio between them grows with time: the further away a payment is, the more its value depends on the interest rate.

### Streams of payments

Most real decisions involve not one future payment but a stream $F_1, F_2, \ldots, F_T$, where $F_t$ arrives at the end of period $t$. Each piece is discounted by its own delay, and because the pieces are now all in today's dollars they can be added:

$$
PV = \frac{F_1}{1 + i} + \frac{F_2}{(1 + i)^2} + \cdots + \frac{F_T}{(1 + i)^T} = \sum_{t=1}^{T} \frac{F_t}{(1 + i)^t} .
$$

If a payment $F_0$ arrives today, it enters undiscounted (its discount factor is $1/(1+i)^0 = 1$).

The lecture's example: a friend asks to borrow \$30 and promises \$10 at the end of each of the next three years. At 10 percent, the repayments are worth

$$
\frac{10}{1.1} + \frac{10}{1.1^2} + \frac{10}{1.1^3} = 9.0909 + 8.2645 + 7.5131 = 24.87 \text{ dollars}.
$$

You would hand over \$30 today for a stream worth \$24.87 today. Measured properly, the "loan" is a gift of about \$5.13.

### Annuities and perpetuities

When every payment is the same amount $F$, the stream is an annuity, and its present value has a closed form. The lecture also introduces the special case of payments that go on forever, a **perpetuity**, and says that in practice fifty years is "probably good enough" to count as forever.

> **Theorem 15.1 (present value of an annuity and of a perpetuity)**
>
> Let $i > 0$. (a) The present value of $F$ dollars received at the end of each of the next $T$ periods is $PV = F\,\dfrac{1 - (1 + i)^{-T}}{i}$. (b) The present value of $F$ dollars received at the end of every period forever is $PV = F/i$.

**Proof.** (a) Write $x = 1/(1 + i)$, so $0 < x < 1$ and the present value is $S = F(x + x^2 + \cdots + x^T)$. Multiply by $x$: $xS = F(x^2 + \cdots + x^{T+1})$. Subtract: every middle term cancels, leaving $S - xS = F(x - x^{T+1})$, so

$$
S = F\,\frac{x(1 - x^T)}{1 - x} .
$$

Now $1 - x = 1 - \frac{1}{1 + i} = \frac{i}{1 + i}$, so $\frac{x}{1 - x} = \frac{1/(1 + i)}{i/(1 + i)} = \frac{1}{i}$. Substituting, $S = F(1 - x^T)/i = F\,[1 - (1 + i)^{-T}]/i$.

(b) The perpetuity's present value is the limit of the annuity's as $T$ grows without bound. Because $0 < x < 1$, $x^T \to 0$ as $T \to \infty$, so $S \to F(1 - 0)/i = F/i$. ∎

Two sanity checks. First, the three-year loan: $10 \times (1 - 1.1^{-3})/0.1 = 10 \times (1 - 0.751315)/0.1 = 10 \times 2.48685 = 24.87$, as before. Second, the lecture's perpetuity: \$10 a year forever at 10 percent is worth $10/0.1 = 100$ dollars. A direct intuition confirms it: \$100 deposited at 10 percent pays exactly \$10 a year forever without the deposit ever shrinking. That is also why the restriction $i > 0$ matters: at $i = 0$ the payments are not discounted at all and an infinite stream has no finite value.

How long is "forever"? At 10 percent, the first fifty years of a perpetuity are worth $10 \times (1 - 1.1^{-50})/0.1 = 99.15$ dollars, more than 99 percent of the full \$100. At lower rates the distant payments matter more, so fifty years is a poorer approximation when $i$ is small.

### Newspaper numbers are not present values

Lecture 22 applies present value to numbers that appear in the news. A professional athlete chooses between a contract paying \$1 million now and one paying \$500,000 now plus \$2 million in ten years. The newspapers would call the second a "\$2.5 million contract". Its present value, though, is $0.5 + 2/(1 + i)^{10}$ million. At 5 percent this is $0.5 + 2/1.628895 = 0.5 + 1.2278 = 1.73$ million, which beats \$1 million. At 20 percent it is $0.5 + 2/6.191736 = 0.5 + 0.3230 = 0.82$ million, which does not. Whether the deferred contract is the better deal depends entirely on the interest rate.

Similarly, a "\$100 million" lottery prize is typically paid as \$5 million a year for 20 years. If the first payment arrives immediately, its present value at 5 percent is $5 + 5 \times (1 - 1.05^{-19})/0.05 = 5 + 5 \times 12.0853 = 65.43$ million: a lot of money, but about a third less than the headline.

> **Worked example 15.3: a lump sum or an annuity?**
>
> A competition winner may take \$50,000 now, or \$8,000 at the end of each of the next 8 years. The annuity adds up to \$64,000 in raw dollars, but raw dollars from different years cannot be added.
>
> At $i = 6$ percent, Theorem 15.1(a) gives the annuity factor $(1 - 1.06^{-8})/0.06 = (1 - 0.627412)/0.06 = 6.209794$, so the annuity is worth $8{,}000 \times 6.209794 = 49{,}678.35$ dollars. That is \$321.65 less than the lump sum: take the \$50,000.
>
> At $i = 5$ percent the factor is $(1 - 1.05^{-8})/0.05 = (1 - 0.676839)/0.05 = 6.463213$, and the annuity is worth $8{,}000 \times 6.463213 = 51{,}705.70$ dollars: now take the annuity.
>
> The two options are worth the same when $8{,}000 \times (1 - (1 + i)^{-8})/i = 50{,}000$. Solving numerically gives $i \approx 5.84$ percent. A winner who can earn more than that on the lump sum should take it; a winner who cannot should take the annuity.

> **Worked example 15.4: why bond prices fall when interest rates rise**
>
> A *consol* is a bond that pays a fixed coupon forever and never repays its principal. Suppose one pays \$45 a year. An investor who can earn 3 percent elsewhere values it at $45/0.03 = 1{,}500$ dollars, by Theorem 15.1(b). If market interest rates rise to 4 percent, the same promise is worth $45/0.04 = 1{,}125$ dollars. The payments have not changed, but each one is now discounted more heavily, so the price falls by a quarter.
>
> This inverse link between interest rates and the prices of existing bonds holds for ordinary bonds too, because every bond is a stream of future payments. The extension from consols to ordinary bonds is *beyond the course*, but it follows directly from the lecture's present-value formula.

### Present value is opportunity cost

It is worth pausing on what the discount rate *is*. When we discount at $i$, we compare the stream with the best alternative use of the money, which is assumed to earn $i$. The present value is the amount you would need to invest *in that alternative* to reproduce the stream exactly. That makes present value an application of the oldest idea in the course, opportunity cost (Chapter 1). Section 15.6 uses this to answer the question the lecture raises: which interest rate should a decision-maker use?
## 15.5 Real and nominal interest rates

Everything so far has treated a dollar as a dollar. But the lecturer asks what \$703,000 will actually buy in 48 years, and the honest answer is: much less than it buys today, because prices rise. Money is only paper; what matters for well-being is the goods it can buy.

The lecture's example uses Skittles. You have \$100, a bag costs \$1, and the bank pays 10 percent. With no inflation, you can have 100 bags today or \$110 and therefore 110 bags next year. Now suppose prices also rise 10 percent, so a bag costs \$1.10 next year. Your \$110 buys $110/1.10 = 100$ bags: exactly what you could have had today. The bank's 10 percent has bought you nothing. In terms of goods, the interest rate is zero.

> **Definition (nominal and real interest rates)**
>
> The **nominal interest rate** $i_N$ is the rate posted by the bank, measured in dollars. The **inflation rate** $\pi$ is the proportional rise in the price of goods over the period. The **real interest rate** $i_R$ is the rate at which goods today can be exchanged for goods next period. The lecture states the rule used in practice: the real rate is approximately the nominal rate minus inflation, $i_R \approx i_N - \pi$.

### Deriving the relationship

Let goods cost $p$ per unit today and $p(1 + \pi)$ next period. Give up one unit of goods today: that frees $p$ dollars, which grow to $p(1 + i_N)$ dollars by next period. Those dollars buy

$$
\frac{p(1 + i_N)}{p(1 + \pi)} = \frac{1 + i_N}{1 + \pi}
$$

units of goods next period. By definition this is $1 + i_R$. So the exact relationship (often called the *Fisher equation*, a name the course does not use) is

$$
1 + i_R = \frac{1 + i_N}{1 + \pi}, \qquad\text{equivalently}\qquad i_R = \frac{i_N - \pi}{1 + \pi} .
$$

The second form follows by subtracting 1 from both sides: $\frac{1 + i_N}{1 + \pi} - \frac{1 + \pi}{1 + \pi} = \frac{i_N - \pi}{1 + \pi}$. When $\pi$ is small, the denominator $1 + \pi$ is close to 1 and the exact formula is close to the lecture's rule $i_R \approx i_N - \pi$. The Skittles case is exact either way: $i_N = \pi = 0.10$ gives $i_R = 0$.

> **Worked example 15.5: how much does the saver really earn?**
>
> A savings account pays $i_N = 8$ percent and prices are expected to rise $\pi = 3$ percent. The rule of thumb gives $i_R \approx 5$ percent. The exact real rate is $1.08/1.03 - 1 = 0.048544$, or 4.85 percent: each unit of goods given up today returns 1.0485 units next year.
>
> The lecture also recalls the late 1970s, when inflation was running at around 15 percent. A bank offering 3 percent would then pay a real rate of about $3 - 15 = -12$ percent by the rule of thumb (the exact figure is $1.03/1.15 - 1 = -10.43$ percent). Nobody would deposit money at that rate, which is why posted interest rates were 15 to 20 percent at the time: banks had to compensate savers for the expected fall in the value of money.

Two cautions. First, what matters for a decision is *expected* inflation over the life of the loan, which nobody knows for sure; the lecture stresses that it is "what inflation will be", not what it was. Second, from now on the lecture simply says "the interest rate" and means the real rate, and so does this chapter: in every present-value calculation below, $i$ is a real rate and all amounts are in today's prices. Discounting real amounts at a nominal rate, or nominal amounts at a real rate, is one of the commonest mistakes in applied work.

## 15.6 Investment decisions: net present value

### Costs now, returns later

In Chapter 8 a firm chose capital and labor using isoquants and isocosts, as if all costs and benefits arrived at once. Real investment decisions are spread over time. Lecture 22 emphasises that this is almost the definition of investment: spending money up front to earn returns later. The tool for such decisions is the present value of the whole stream, costs included.

> **Definition (net present value)**
>
> Let an investment produce revenues $R_t$ and costs $C_t$ in period $t = 0, 1, \ldots, T$ (period 0 is today). At discount rate $i$, its **net present value** is
>
> $NPV = (R_0 - C_0) + \dfrac{R_1 - C_1}{1 + i} + \dfrac{R_2 - C_2}{(1 + i)^2} + \cdots + \dfrac{R_T - C_T}{(1 + i)^T}$.
>
> **NPV rule:** undertake the investment if $NPV > 0$; reject it if $NPV < 0$ (at exactly zero the firm is indifferent).

Why is this the right rule? The discount rate $i$ is what the money could earn in its best alternative use. A positive NPV means the project returns more, in today's dollars, than that alternative; a negative NPV means the alternative is better. The textbook that accompanies the course says the same thing: a firm maximises profit by acquiring capital up to the point where the present value of capital's marginal revenue product equals the present value of its marginal cost.

The lecture's simplest example: a machine costs \$100 now and in the next period produces widgets worth \$200 while needing \$50 of maintenance. Its net present value is $-100 + 150/(1 + i)$. This is positive exactly when $150/(1 + i) > 100$, that is, when $1 + i < 1.5$, or $i < 50$ percent. At any interest rate below 50 percent the machine is worth buying.

### Which interest rate should a firm use?

The lecture asks whether a firm should simply walk past a bank and read the rate in the window. The answer is no: the right discount rate is the **opportunity cost of the money to that firm**, so it can differ from firm to firm.

- If the firm has the cash already, its discount rate is the return on the next-best use of the cash. At a minimum it could earn the bank's deposit rate, but if it has another investment that would earn a guaranteed 10 percent, it should discount at 10 percent.
- If the firm must borrow, its discount rate is the rate at which it can borrow, which is usually higher than the deposit rate (Worked example 15.1 showed why).
- A firm with several opportunities should rank them from the highest rate of return to the lowest and work down the list, asking of each whether it beats the next-best use of the money.

> **Worked example 15.6: a new oven for a bakery**
>
> A bakery can buy an oven for \$12,000 today. It will raise net revenue (extra sales minus extra running costs) by \$3,000 at the end of each of the next 5 years, and at the end of year 5 the oven can be sold second-hand for \$2,000. Should the bakery buy it?
>
> *At $i = 6$ percent.* The five \$3,000 payments are an annuity worth $3{,}000 \times (1 - 1.06^{-5})/0.06 = 3{,}000 \times 4.212364 = 12{,}637.09$ dollars. The resale value is worth $2{,}000/1.06^5 = 2{,}000/1.338226 = 1{,}494.52$ dollars. So $NPV = -12{,}000 + 12{,}637.09 + 1{,}494.52 = 2{,}131.61$ dollars. Buy the oven.
>
> *At $i = 10$ percent.* The annuity is worth $3{,}000 \times 3.790787 = 11{,}372.36$ and the resale $2{,}000/1.61051 = 1{,}241.84$, so $NPV = 614.20$ dollars. Still positive, but much smaller.
>
> *At $i = 12$ percent.* The same calculation gives $NPV = -50.82$ dollars. Now the bakery would do better to leave the \$12,000 earning 12 percent elsewhere.
>
> Sanity check at $i = 0$: no discounting, so $NPV = -12{,}000 + 5 \times 3{,}000 + 2{,}000 = 5{,}000$ dollars, the plain sum of the cash flows. Every positive interest rate gives less than this, as it should.

### The NPV profile and the internal rate of return

The oven's NPV fell steadily as the interest rate rose: \$5,000 at 0, \$2,131.61 at 6 percent, \$614.20 at 10 percent, minus \$50.82 at 12 percent. Figure 15.3 plots this **NPV profile**. The interest rate at which it crosses zero is a natural summary of the project.

<!-- visual:f15-3 -->

> **Definition (internal rate of return)**
>
> The **internal rate of return** (IRR) of an investment is an interest rate $i^\dagger$ at which its net present value is exactly zero.

For the oven, solving $NPV(i) = 0$ numerically gives $i^\dagger \approx 11.84$ percent. The oven behaves like a savings account paying 11.84 percent a year. Problem Set 9 uses the IRR in exactly this way: a project is undertaken when its internal rate of return exceeds the interest rate in the economy. When is that the same as the NPV rule?

> **Theorem 15.2 (NPV rule and IRR rule agree for conventional projects)**
>
> Write $N_t = R_t - C_t$ for the net flow in period $t$. Call an investment *conventional* if its net flows change sign only once, from outlays to returns: there is a date $k \ge 0$ with $N_t \le 0$ for every $t \le k$ and $N_t \ge 0$ for every $t > k$, at least one $N_t$ with $t \le k$ is strictly negative, and the undiscounted flows add up to a gain, $\sum_t N_t > 0$. (The simplest case is a cost today followed by non-negative returns, as for the oven; costs spread over several early years, as in the education and research examples, also qualify.) Then the project has exactly one positive internal rate of return $i^\dagger$, and for every $i \ge 0$ with $i \neq i^\dagger$: $NPV(i) > 0$ if and only if $i < i^\dagger$.

**Proof.** The idea is to remove the awkward early terms by rescaling. Multiplying $NPV(i)$ by the positive number $(1 + i)^k$ does not change its sign, so it is enough to study

$$
h(i) = (1 + i)^k\,NPV(i) = \sum_{t \le k} N_t\,(1 + i)^{k-t} + \sum_{t > k} \frac{N_t}{(1 + i)^{t-k}} .
$$

In the first sum every exponent $k - t$ is at least $0$, so $(1 + i)^{k-t}$ is non-decreasing in $i$; since $N_t \le 0$, each term is non-increasing. In the second sum every exponent $t - k$ is at least $1$, so each term with $N_t > 0$ is strictly decreasing in $i$ and each term with $N_t = 0$ stays at zero. At least one $N_t$ with $t > k$ is strictly positive (otherwise the flows could not add up to a gain). Hence $h$ is continuous and strictly decreasing on $i \ge 0$. At $i = 0$, $h(0) = \sum_t N_t > 0$ by assumption. As $i$ grows without bound, the second sum tends to $0$, and the first tends to $-\infty$ if some $N_t < 0$ with $t < k$, or equals the constant $N_k < 0$ if the only strictly negative flow is at $t = k$; either way $h(i)$ ends up negative. A continuous, strictly decreasing function that starts positive and ends negative crosses zero exactly once, at some $i^\dagger > 0$. To the left of the crossing $h$, and therefore $NPV$, is positive; to the right it is negative. ∎

The hypotheses matter. If the cash flows change sign more than once, the NPV profile can cross zero more than once, and "the" IRR is not defined. Exercise 8 gives a project with cash flows $-100$, $+230$, $-132$ (outlay, return, outlay) whose NPV is zero at both 10 percent and 20 percent. The NPV rule still works for such a project; the IRR rule does not. That is one reason economists treat NPV as the primary rule and IRR as a convenient summary.

### A household investment: insulating a house

The lecture insists that households make investment decisions too, and gives a personal one. The lecturer's old house cost about \$2,000 a year to heat; insulation costing \$4,000 would cut the bill by about a quarter, saving \$500 a year from the following year onward. At 5 percent, if the savings last forever, the NPV is

$$
-4{,}000 + \frac{500}{0.05} = -4{,}000 + 10{,}000 = 6{,}000 \text{ dollars},
$$

by the perpetuity formula. A student then raises the obvious complication: the family may not stay forever. If the house is sold after $T$ years, the savings form an annuity instead, and the NPV is positive only if $500 \times (1 - 1.05^{-T})/0.05 > 4{,}000$. Rearranging step by step: $1 - 1.05^{-T} > 0.4$, so $1.05^{-T} < 0.6$, so $T \ln 1.05 > \ln(1/0.6)$, so $T > 0.510826/0.048790 = 10.47$ years. The lecture's rough figure was "more than about 10 or 12 years". Another student adds that insulation might raise the sale price of the house; if buyers fully valued the remaining savings, the house would be worth up to \$10,000 more, and the investment would pay even for a short stay (Exercise 9 works this out).

### From NPV to the demand for capital

Now picture an economy with many investment projects, each with its own internal rate of return. At interest rate $i$, firms undertake every project whose IRR exceeds $i$ (equivalently, for conventional projects and by Theorem 15.2, every project with positive NPV at $i$). As $i$ falls, more projects pass the test, so more capital is demanded and more funds must be borrowed to pay for it. This is why the demand for capital, and the demand for loanable funds that finances it, slope downward.

For example, suppose five projects are available, with costs (in millions of dollars) and IRRs of: A, 20 at 12 percent; B, 30 at 9 percent; C, 25 at 7 percent; D, 40 at 5 percent; E, 35 at 3 percent. At $i = 8$ percent only A and B pass, so firms demand \$50 million of funds. At 6 percent, C passes too: \$75 million. At 4 percent, D passes as well: \$115 million. The demand curve is a staircase; with thousands of projects the steps become a smooth downward-sloping curve like the demand in Figure 15.1.

The textbook lists what *shifts* this demand: changes in expected future revenues (all NPVs are built on forecasts), new technology that raises the marginal product of capital, rising demand for the goods capital produces, changes in the price of other inputs, and taxes, for example an investment tax credit that lowers the effective price of capital.

### From interest rates to rental rates

Chapter 8 priced capital by a rental rate $r$ per period, and Chapter 14 promised to connect it to the interest rate. Here is the connection, in a form that goes slightly beyond the lecture. Suppose a machine costs $P_K$ and wears out at rate $\delta$ per year, so after one year it can be resold for $(1 - \delta)P_K$. Owning it for one year costs the interest forgone on $P_K$ plus the fall in its value. Measured at the end of the year:

$$
r = (1 + i)P_K - (1 - \delta)P_K = (i + \delta)P_K .
$$

This is the **user cost of capital**: the rental rate a competitive leasing company would have to charge to break even. For a \$10,000 machine with $\delta = 0.10$ at $i = 0.05$, $r = 0.15 \times 10{,}000 = 1{,}500$ dollars a year. A rise in the interest rate raises the rental rate of capital, and through the cost-minimisation logic of Chapter 8 the firm substitutes away from capital. That is the same downward-sloping demand seen from another angle.

## 15.7 Human capital: is college a good investment?

### Investing in yourself

Lecture 22 moves from machines and insulation to a decision that every student's family has faced. Following Gary Becker, it treats education as an investment in **human capital**: just as a firm buys a machine to raise its future productivity, a student spends money and time to raise her own. The same net-present-value logic applies.

The lecture's stylised example: without college, a person works from 18 to 70; with college, from 22 to 70. College costs \$10,000 a year in tuition and also costs four years of forgone earnings. In exchange, earnings afterwards are higher: at 22 a typical college graduate in the lecture's data earned about \$30,000 a year against about \$20,000 for a high-school graduate. The course's Figure 22-1 draws the two lifetime earnings profiles: a cost region from 18 to 22 where the college path earns less (in fact negative net income, because of tuition), and a benefit region afterwards. Its table gives the present value of each path at discount rates from 0 to 10 percent, using real earnings data in 2004 dollars, and the two paths are worth the same at a discount rate of 5.1 percent. Below that rate college pays; above it, it does not. The lecturer calls this striking: graduates earn about 50 percent more, yet at discount rates that have been common, the up-front costs outweigh distant benefits.

### A simplified calculation

To see the mechanics we use a deliberately simplified version with flat earnings (our own numbers, not the course's data). We compare the two paths year by year and discount only the *difference*.

> **Worked example 15.7: the net present value of a degree**
>
> Let $t = 0$ be age 18. On the college path, the student pays \$10,000 tuition and forgoes \$20,000 of high-school earnings in each of the years $t = 0, 1, 2, 3$, so the difference in net income is $-30{,}000$ dollars a year. From $t = 4$ (age 22) to $t = 51$ (age 69, the last year before 70), a period of 48 years, the graduate earns \$30,000 against \$20,000: a difference of $+10{,}000$ dollars a year. The NPV of the degree is
>
> $NPV(i) = -30{,}000\displaystyle\sum_{t=0}^{3}\frac{1}{(1 + i)^t} + 10{,}000\sum_{t=4}^{51}\frac{1}{(1 + i)^t}$.
>
> *At $i = 5$ percent.* The cost term is $-30{,}000 \times (1 + 0.952381 + 0.907029 + 0.863838) = -30{,}000 \times 3.723248 = -111{,}697.44$ dollars. The benefit term is \$156,157.29. So $NPV = 44{,}459.85$ dollars: go to college.
>
> *At $i = 8$ percent.* The cost term barely moves, to $-107{,}312.91$ dollars, because the costs come early. The benefit term collapses to \$96,761.30, because the benefits come late. Now $NPV = -10{,}551.61$ dollars.
>
> *Break-even.* Solving $NPV(i) = 0$ numerically gives $i \approx 7.22$ percent, the internal rate of return on the degree.
>
> Sanity check at $i = 0$: $NPV = -4 \times 30{,}000 + 48 \times 10{,}000 = 360{,}000$ dollars, the undiscounted gain.

Our break-even rate, 7.22 percent, differs from the course's 5.1 percent because our earnings profiles are simplified: they are flat, whereas in the real data both paths grow with age and the lifetime shape of the gap differs. We have not tried to say which detail accounts for how much of the difference; the mechanism (early costs, late benefits) is the same. Notice the asymmetry the example displays: raising the discount rate from 5 to 8 percent reduces the present value of the costs by only about 4 percent but reduces the present value of the benefits by about 38 percent. Investments whose costs come first and benefits come late are extremely sensitive to the discount rate.

Figure 15.4 shows the yearly differences and how much of each survives discounting.

<!-- visual:f15-4 -->

### Which discount rate does a student face?

The lecture asks which rate applies to a student. The opportunity cost of the *earnings* forgone is the return the student could have earned on them, which at the time of the lecture was close to zero. But the *tuition* is usually borrowed, and student loans then cost 7 or 8 percent. The relevant discount rate therefore depends on how the degree is financed. This gives an argument for a policy the lecture mentions: subsidising student loans, a programme it puts at around \$30 billion a year. If society benefits from a more educated population, lowering the rate at which students can borrow raises the NPV of education and tips more people into college. In our example, a student who must borrow at 8 percent sees a negative NPV, while the same student borrowing at a subsidised 4 percent sees an NPV of \$75,171 (Exercise 10 asks you to analyse a different degree in the same way).

The accompanying textbook reports a similar calculation for MBA degrees: estimated net present values over the first seven working years ranged from strongly positive for some schools to negative for others. As it notes, such calculations count only money; enjoyment of more interesting work or the prestige of a degree is left out, and so is the uncertainty of future earnings, which Chapter 17 takes up.

> **Warning: what NPV calculations leave out**
>
> An NPV is only as good as its forecasts. Every revenue and cost after today is an expectation, and investment decisions are therefore sensitive to optimism and pessimism. The calculations above also ignore risk (a degree, like a factory, may pay off more or less than expected), non-monetary benefits and costs, and the possibility of waiting and deciding later. Treat an NPV as a disciplined way to organise a decision, not as a guarantee.
## 15.8 Intertemporal choice: the two-period budget constraint

### Periods as goods

We now turn to the supply side of the capital market: how much do households save? Lecture 21 answers with a familiar tool used in a new way. Instead of a consumer choosing between pizza and movies, picture a consumer choosing between **consumption today** and **consumption tomorrow**. "Different periods are like different goods," and the choice of how to spread consumption across them is called **intertemporal choice**.

The lecture also explains why we model consumption rather than saving. Just as Chapter 7 modelled leisure (a good) rather than work (a bad), we model first-period consumption and treat saving as what is left over. Saving gives no pleasure in itself (unless, the lecturer jokes, you are a cartoon duck who swims in a pool of money); it is only the means of turning consumption now into consumption later. So:

> **Notation for the two-period model**
>
> - $c_1$, $c_2$: consumption in period 1 (today) and period 2 (tomorrow), in dollars of each period's purchasing power.
> - $y_1$, $y_2$: income in period 1 and period 2. In the lecture's main example, $y_2 = 0$.
> - $i$: the (real) interest rate at which the consumer can lend or borrow between the periods.
> - $s = y_1 - c_1$: **saving** in period 1, defined as the residual. If $s < 0$ the consumer is *borrowing* (the textbook calls this *dissaving*).

A "period" can be anything: a day, a year, a decade. The lecture notes that only the trade-off matters.

### Deriving the budget constraint

In period 1 the consumer earns $y_1$, consumes $c_1$ and saves $s = y_1 - c_1$. In period 2 she receives her saving back with interest, $(1 + i)s$, plus her second-period income, and since there is no period 3 she spends it all:

$$
c_2 = y_2 + (1 + i)(y_1 - c_1) .
$$

If $s$ is negative the same equation still holds: she borrowed $-s$ in period 1 and must repay $(1 + i)(-s)$ out of $y_2$. Divide both sides by $1 + i$ and move the $c_1$ term to the left:

$$
\frac{c_2}{1 + i} = \frac{y_2}{1 + i} + y_1 - c_1
\quad\Longrightarrow\quad
c_1 + \frac{c_2}{1 + i} = y_1 + \frac{y_2}{1 + i} .
$$

> **Theorem 15.3 (the intertemporal budget constraint)**
>
> A consumer who can lend and borrow at interest rate $i$ can afford exactly those plans $(c_1, c_2) \ge 0$ with $c_1 + \dfrac{c_2}{1 + i} = W$, where $W = y_1 + \dfrac{y_2}{1 + i}$ is the present value of her lifetime income. In words: *the present value of consumption equals the present value of income.*

This is an ordinary budget line of the kind studied in Chapter 5, with "prices" $1$ for period-1 consumption and $1/(1 + i)$ for period-2 consumption, and "income" $W$. Problem Set 9 asks exactly this question: what is the price today of one unit of consumption tomorrow? The answer is $1/(1 + i)$, because that is what must be saved today to have one dollar tomorrow. In the $(c_1, c_2)$ plane, with $c_1$ on the horizontal axis:

- The horizontal intercept is $c_1 = W$: borrow as much as possible against future income and consume everything now.
- The vertical intercept is $c_2 = (1 + i)W = (1 + i)y_1 + y_2$: save everything.
- The slope is $-(1 + i)$: each extra dollar of $c_1$ costs $1 + i$ dollars of $c_2$.
- The **endowment point** $(y_1, y_2)$ always lies on the line: consuming your income in each period, with zero saving, is always possible. Points to its left are saving plans; points to its right are borrowing plans.

The lecture's example has $y_1 = 80{,}000$, $y_2 = 0$ and $i = 10$ percent. The line runs from $c_1 = 80{,}000$ on the horizontal axis to $c_2 = 88{,}000$ on the vertical axis with slope $-1.1$ (the lecturer points out that the slope in the printed figure contains a typo and should read $-1.1$). The endowment point is the horizontal intercept itself, because with no second-period income, consuming everything now is the only way to save nothing.

### Changes in the interest rate pivot the line

What happens to the budget line when $i$ rises? Its slope $-(1 + i)$ becomes steeper, and it must still pass through the endowment point $(y_1, y_2)$, because "no saving, no borrowing" is affordable at any interest rate. So **a change in the interest rate pivots the budget line around the endowment point.** For a saver (a consumer to the left of the endowment point) the new line lies above the old one in the saving region: for any given amount of consumption today she can now have more consumption tomorrow. For a borrower the new line lies below the old one in the borrowing region: borrowing has become more expensive. This geometric fact is the key to Section 15.10.

## 15.9 Choosing when to consume

### The tangency condition

Preferences over $(c_1, c_2)$ are described by indifference curves, exactly as in Chapter 4. The marginal rate of substitution between the periods, $MRS = -MU_1/MU_2$ (the slope of the indifference curve), has a size $MU_1/MU_2$ that says how many dollars of tomorrow's consumption the consumer would give up for one more dollar today. Below, "the MRS" in an equation means this size, $MU_1/MU_2$, which is positive. Problem Set 9's solution remarks that in this setting the MRS is often called the *rate of time preference*.

> **Theorem 15.4 (optimal intertemporal choice)**
>
> Suppose utility $U(c_1, c_2)$ is differentiable with positive marginal utilities, and the best affordable plan is interior ($c_1 > 0$, $c_2 > 0$). Then at the optimum
>
> $\dfrac{MU_1}{MU_2} = 1 + i$ and $c_1 + \dfrac{c_2}{1 + i} = W$.

**Proof.** Use the budget to write $c_2 = (1 + i)(W - c_1)$ and substitute: the consumer maximises $V(c_1) = U\big(c_1, (1 + i)(W - c_1)\big)$ over $c_1$ in $(0, W)$. At an interior maximum, $V'(c_1) = 0$. By the chain rule, $V'(c_1) = MU_1 + MU_2 \cdot \frac{d c_2}{d c_1} = MU_1 - (1 + i)MU_2$. Setting it to zero and dividing by $MU_2 > 0$ gives $MU_1/MU_2 = 1 + i$. ∎

The interpretation is the one from Chapter 5. If $MU_1/MU_2 > 1 + i$, one more dollar today is worth more to the consumer than the $1 + i$ dollars of tomorrow it costs, so she should consume more now (save less). If $MU_1/MU_2 < 1 + i$, she should save more. Only when the two agree is there no gain from moving.

### Cobb-Douglas preferences

Take $U = c_1^{a}c_2^{1 - a}$ with $0 < a < 1$. Then $MU_1 = a\,U/c_1$ and $MU_2 = (1 - a)U/c_2$, so the tangency condition reads

$$
\frac{a}{1 - a}\cdot\frac{c_2}{c_1} = 1 + i \quad\Longrightarrow\quad \frac{c_2}{1 + i} = \frac{1 - a}{a}\,c_1 .
$$

Substitute into the budget: $c_1 + \frac{1 - a}{a}c_1 = W$, so $c_1/a = W$, and

$$
c_1 = aW, \qquad c_2 = (1 - a)(1 + i)W .
$$

(Theorem 15.4 only says the optimum must satisfy these equations; here they also identify the maximum, because $V(c_1) = a\ln c_1 + (1 - a)\ln\!\big[(1 + i)(W - c_1)\big]$ (which has the same maximiser as $U$, since $\ln$ is increasing) has derivative $a/c_1 - (1 - a)/(W - c_1)$, which is positive for $c_1 < aW$ and negative for $c_1 > aW$, so $c_1 = aW$ is the maximum.) As in Chapter 5, the consumer spends the share $a$ of her (lifetime) budget on period-1 consumption and the share $1 - a$ on period-2 consumption. The lecture's sabbatical example with $a = \tfrac12$: $W = 80{,}000$, so $c_1 = 40{,}000$, saving is \$40,000, and $c_2 = 0.5 \times 1.1 \times 80{,}000 = 44{,}000$ dollars.

> **Worked example 15.8: Maya's two-period plan**
>
> Maya earns $y_1 = 40{,}000$ dollars this period and expects $y_2 = 22{,}000$ next period (she plans to work part-time while retraining). She can lend or borrow at $i = 10$ percent, and her preferences are $U = c_1^{1/2}c_2^{1/2}$.
>
> *Budget.* $W = 40{,}000 + 22{,}000/1.1 = 40{,}000 + 20{,}000 = 60{,}000$ dollars. The constraint is $c_1 + c_2/1.1 = 60{,}000$. The intercepts are $c_1 = 60{,}000$ (borrow \$20,000 against next period's income) and $c_2 = 66{,}000$ (save all \$40,000: $1.1 \times 40{,}000 + 22{,}000 = 66{,}000$).
>
> *Choice.* With $a = \tfrac12$: $c_1 = 30{,}000$ and $c_2 = 0.5 \times 1.1 \times 60{,}000 = 33{,}000$. She saves $s = 40{,}000 - 30{,}000 = 10{,}000$ dollars.
>
> *Checks.* Next period she has $22{,}000 + 1.1 \times 10{,}000 = 33{,}000$ dollars, matching $c_2$. The MRS is $MU_1/MU_2 = c_2/c_1 = 33{,}000/30{,}000 = 1.1 = 1 + i$, as Theorem 15.4 requires.

Notice that Maya's consumption, \$30,000 and \$33,000, is much smoother than her income, \$40,000 and \$22,000. Saving is how she smooths.

### Consumption smoothing

That smoothing is no accident. Suppose utility has the additive form $U = u(c_1) + \beta u(c_2)$, where $u$ is increasing and *concave* (diminishing marginal utility within each period) and $\beta$ is a **discount factor** between 0 and 1 that measures impatience: a unit of utility tomorrow counts for only $\beta$ units today. (This form goes beyond the lecture's general indifference curves, but it is the standard way to make "impatience" precise.) Theorem 15.4 becomes

$$
\frac{u'(c_1)}{\beta\,u'(c_2)} = 1 + i \quad\Longleftrightarrow\quad u'(c_1) = \beta(1 + i)\,u'(c_2) .
$$

If the consumer's impatience exactly offsets the market's reward for waiting, $\beta(1 + i) = 1$, then $u'(c_1) = u'(c_2)$, and because $u'$ is strictly decreasing, $c_1 = c_2$: perfectly smooth consumption, *whatever the timing of income*. For instance, with $u = \ln c$, $\beta = 1/1.1$, $i = 10$ percent and Maya's $W = 60{,}000$, the budget $c + c/1.1 = 60{,}000$ gives $c_1 = c_2 = 60{,}000 \times 1.1/2.1 = 31{,}428.57$ dollars. If the consumer is more patient than the market ($\beta(1 + i) > 1$), she plans consumption to rise over time; if less patient, to fall. Either way, she spreads income shocks across periods instead of letting consumption follow income. This is the core idea behind the economics of saving for retirement.

### A corner solution: perfect substitutes across time

Problem Set 9 contains a useful extreme case. If $U = c_1 + c_2$, a dollar consumed today and a dollar consumed tomorrow give exactly the same pleasure, so $MU_1/MU_2 = 1$ everywhere. Compare with the market rate $1 + i$. If $i > 0$, tomorrow's consumption is cheaper (it costs only $1/(1 + i)$ per unit), so the consumer saves *everything*: $c_1 = 0$ and $c_2 = (1 + i)y_1$ when $y_2 = 0$. If $i = 0$, every plan on the budget line is equally good. Tangency fails here because the optimum is at a corner, which is why Theorem 15.4 assumed an interior optimum. Exercise 13 builds a capital market out of such consumers.

## 15.10 When the interest rate rises: income and substitution effects on saving

### Two effects pulling in opposite directions

Does a higher interest rate make people save more? The intuitive answer is yes: saving is better rewarded. The lecture's answer is "we can't tell", and the reason is the same pair of effects that made labor supply ambiguous in Chapter 7. The lecture warns repeatedly against reasoning directly about saving: think about first-period consumption, which is a good, and let saving follow as the residual.

Consider a saver, and let the interest rate rise.

- **Substitution effect.** Period-1 consumption has become more expensive: each dollar spent today now costs more dollars of tomorrow's consumption. Holding utility fixed, the consumer substitutes away from $c_1$. This effect always lowers $c_1$, so it always *raises* saving.
- **Income effect.** A saver is made *richer*: the same saving now buys more future consumption, so the budget line pivots outward over the whole saving region. If $c_1$ is a normal good, a richer consumer buys more of it. This effect *raises* $c_1$ and therefore *lowers* saving.

The lecture offers an intuition for the income effect that the textbook repeats: think of a **target saver**, someone who wants a fixed amount for next year. When the interest rate rises, she can reach the target by putting aside less today. Her saving falls when the interest rate rises. The lecture's Figure 21-3 draws both possibilities: in one panel the substitution effect dominates and saving rises; in the other the income effect dominates and saving falls.

> **Worked example 15.9: the two effects exactly cancel**
>
> Return to the case with no second-period income (the lecture's structure, with the author's number $y_1 = 60{,}000$): $y_2 = 0$, $U = c_1^{1/2}c_2^{1/2}$. The interest rate rises from 10 percent to 21 percent (chosen so that $1 + i$ moves from 1.1 to $1.1^2 = 1.21$).
>
> *Before.* $W = 60{,}000$, so $c_1 = 30{,}000$, $s = 30{,}000$, $c_2 = 1.1 \times 30{,}000 = 33{,}000$. Utility is $U_0 = \sqrt{30{,}000 \times 33{,}000} = \sqrt{990{,}000{,}000} = 31{,}464.27$.
>
> *After.* $W$ is still 60,000 (all income arrives in period 1), so $c_1 = 30{,}000$ again and $s = 30{,}000$; now $c_2 = 1.21 \times 30{,}000 = 36{,}300$. Saving has not changed at all.
>
> *Decomposition.* The substitution effect is the move along the *original* indifference curve to the point where the slope equals the new rate. Tangency requires $c_2/c_1 = 1.21$, and staying on the original curve requires $c_1 c_2 = 990{,}000{,}000$. Substituting, $1.21\,c_1^2 = 990{,}000{,}000$, so $c_1 = \sqrt{990{,}000{,}000/1.21} = 28{,}603.88$ and $c_2 = 34{,}610.69$. So:
>
> - substitution effect on $c_1$: $28{,}603.88 - 30{,}000 = -1{,}396.12$ (saving up by \$1,396.12);
> - income effect on $c_1$: $30{,}000 - 28{,}603.88 = +1{,}396.12$ (saving down by \$1,396.12).
>
> With Cobb-Douglas preferences and all income in period 1, the two effects are exactly equal and opposite.

### What decides which effect wins?

Worked example 15.9 is a knife-edge. To see what tips the balance, we need a family of preferences in which the willingness to substitute across time can vary. *Beyond the course*, but answering precisely the question the lecture leaves open, take the constant-elasticity-of-substitution (CES) utility

$$
U = \left(c_1^{\rho} + c_2^{\rho}\right)^{1/\rho}, \qquad \rho = \frac{\sigma - 1}{\sigma}, \quad \sigma > 0,\ \sigma \neq 1 ,
$$

with the Cobb-Douglas case $U = c_1^{1/2}c_2^{1/2}$ playing the role of $\sigma = 1$. The parameter $\sigma$ is the **elasticity of intertemporal substitution**: by how many percent the ratio $c_2/c_1$ rises when the relative price $1 + i$ rises by one percent.

> **Proposition 15.5 (who saves more when interest rates rise?)**
>
> With CES preferences as above, $y_2 = 0$ and an interior optimum, the consumer chooses $c_2/c_1 = (1 + i)^{\sigma}$ and
>
> $c_1 = \dfrac{y_1}{1 + (1 + i)^{\sigma - 1}}$, $\qquad s = y_1 - c_1$.
>
> Saving rises with $i$ if $\sigma > 1$, is unaffected if $\sigma = 1$, and falls with $i$ if $\sigma < 1$.

**Proof.** Here $MU_1 = U^{1-\rho}c_1^{\rho - 1}$ and $MU_2 = U^{1-\rho}c_2^{\rho - 1}$ (differentiate the CES function with the chain rule), so $MU_1/MU_2 = (c_2/c_1)^{1 - \rho}$. Theorem 15.4 sets this equal to $1 + i$; since $1 - \rho = 1/\sigma$, raising both sides to the power $\sigma$ gives $c_2/c_1 = (1 + i)^{\sigma}$. With $y_2 = 0$ the budget is $c_1 + c_2/(1 + i) = y_1$; substituting $c_2 = (1 + i)^{\sigma}c_1$ gives $c_1\,[1 + (1 + i)^{\sigma - 1}] = y_1$, which is the formula. Finally, $(1 + i)^{\sigma - 1}$ is increasing in $i$ when $\sigma > 1$, constant when $\sigma = 1$, and decreasing when $\sigma < 1$; $c_1$ moves in the opposite direction, and $s = y_1 - c_1$ in the same direction. ∎

A consumer who substitutes readily across time ($\sigma > 1$) responds to the higher price of current consumption mostly by moving consumption into the future: the substitution effect dominates. A consumer who strongly prefers a smooth or fixed future ($\sigma < 1$; the target saver is the extreme $\sigma \to 0$) responds mostly to the fact that she is richer: the income effect dominates. Applying the same 10-to-21-percent rise to $y_1 = 60{,}000$:

| $\sigma$ | $c_1$ at 10% | $c_1$ at 21% | change in saving | substitution effect on $c_1$ | income effect on $c_1$ |
|---|---|---|---|---|---|
| 2 | 28,571.43 | 27,149.32 | $+1{,}422.11$ | $-2{,}773.43$ | $+1{,}351.32$ |
| 1 | 30,000.00 | 30,000.00 | 0 | $-1{,}396.12$ | $+1{,}396.12$ |
| 0.5 | 30,714.69 | 31,428.57 | $-713.88$ | $-697.66$ | $+1{,}411.55$ |

The compensated points are computed as in Worked example 15.9: the tangency ratio $c_2/c_1 = 1.21^{\sigma}$ at the new rate, scaled so that utility equals its original value (CES utility is homogeneous of degree one, so scaling a bundle by a factor scales utility by the same factor). The income effect is remarkably stable across the three rows; what changes is the size of the substitution effect. The interactive below lets you explore this.

<!-- visual:i15-2 -->

Begin at the defaults ($\sigma = 1$) and move the new interest rate: $c_1$ does not move, and the substitution and income arrows are equal and opposite. Click the preset "substitution dominates" ($\sigma = 2$) and then "income dominates" ($\sigma = 0.5$). Then give the consumer some second-period income: with $y_2 > 0$, a higher interest rate also *reduces* the present value of future income, an extra effect that pushes $c_1$ down and saving up even in the Cobb-Douglas case. Finally, set $y_2$ large enough that the consumer borrows: for a borrower, a higher rate makes her *poorer*, so (if $c_1$ is a normal good) the income and substitution effects both reduce $c_1$ and borrowing falls unambiguously.

> **Warning: the evidence is unsettled**
>
> The lecturer calls it one of the most disturbing facts in empirical economics that there is no convincing study showing even the *direction* of the effect of interest rates on saving. Economists usually assume that the substitution effect dominates, so that the supply of saving slopes upward (the textbook says the same, and draws an upward-sloping supply of loanable funds), but the lecture advises not to rely on it in the real world. Contrast this with ordinary goods, where Giffen behaviour is rare: here either outcome is plausible.

## 15.11 The market for loanable funds: equilibrium, policy and crowding out

### Putting the two sides together

We can now return to Figure 15.1 with both curves explained. The **demand for loanable funds** comes from firms' investment: Section 15.6 showed it slopes downward because more projects have positive NPV at lower interest rates. The **supply of loanable funds** comes from household saving: Section 15.10 showed its slope is ambiguous in theory, and the usual assumption is that it slopes upward. The **equilibrium interest rate** is where the two meet.

The textbook stresses that the market for loanable funds and the demand for capital are linked in both directions, and summarises them as two routes:

- A change that starts in the *capital market*: better technology raises the marginal product of capital, firms want more capital, the demand for loanable funds shifts right, and the interest rate rises (which moderates, but does not reverse, the increase in capital).
- A change that starts in the *loanable funds market*: if households decide to consume more and save less, the supply of loanable funds shifts left, the interest rate rises, and firms move up their demand curve for capital, investing less.

### Saving as the engine of growth

Lecture 22 asks why governments care about saving at all, given that consumption, not saving, is what makes people better off. The answer runs through this market. More saving shifts the supply of loanable funds to the right, which lowers the interest rate; a lower interest rate raises the NPV of every investment; so firms invest more, and the economy accumulates capital. The lecture credits Robert Solow's Nobel-winning work with showing the central role of saving as an engine of growth. It contrasts saving rates (shares of disposable income saved) of roughly 30 percent in China with roughly 3 percent in the United States at the time of the lecture, and links China's rapid growth to the large pool of capital its saving provided.

A student asks whether government borrowing matters too. The lecturer's answer is that what counts is the **total net pool of saving**, private plus government: if households save a lot but the government runs a large deficit, the two can cancel. That is the subject of the next example.

### Government borrowing and crowding out

When the government borrows to finance a deficit, it competes with firms for the same pool of funds. In the supply-and-demand picture, government borrowing of $G$ per year adds to the demand for loanable funds.

> **Worked example 15.10: a deficit crowds out investment**
>
> Use the market of Figure 15.1: $Q_S = 20i$ and private demand $Q_D = 120 - 10i$ (billions of dollars per year, $i$ in percent), with equilibrium $i^\ast = 4$ percent and \$80 billion of saving and investment. The government now borrows an extra $G = 15$ billion dollars every year.
>
> *New equilibrium.* Total demand is $120 - 10i + 15 = 135 - 10i$. Setting it equal to supply: $20i = 135 - 10i$, so $30i = 135$ and $i = 4.5$ percent.
>
> *Who lends to the government?* At 4.5 percent households save $20 \times 4.5 = 90$ billion dollars, \$10 billion more than before. Private investment is $120 - 10 \times 4.5 = 75$ billion dollars, \$5 billion less than before. The government's \$15 billion comes two-thirds from extra saving and one-third from **crowded-out** private investment.
>
> *In general.* With $Q_S = s\,i$ and $Q_D = a - d\,i$, adding $G$ raises the interest rate by $\Delta i = G/(s + d)$, cuts private investment by $dG/(s + d)$ and raises saving by $sG/(s + d)$. Here $s = 20$, $d = 10$: $\Delta i = 15/30 = 0.5$, investment falls by $10 \times 15/30 = 5$, saving rises by $20 \times 15/30 = 10$. The flatter (more interest-sensitive) investment demand is, the larger the share crowded out.

<!-- visual:f15-5 -->

Figure 15.5 shows the shift. The original demand $D$ and the new total demand $D + G$ are parallel, \$15 billion apart. At the new rate of 4.5 percent the horizontal gap between them is the government's borrowing; the private demand curve tells us how much of the private investment that existed at 4 percent has been squeezed out.

Problem Set 9 draws out the consequence for growth. A drug company weighs a research project whose internal rate of return lies just above the economy's interest rate. When government borrowing pushes the rate up past the project's IRR, the project is abandoned. Because productivity growth depends on research and development, a fiscal expansion financed by borrowing can slow long-run growth (Exercise 15 works through a version with our own numbers). This is the cost side of deficits; whether the government spending is worth it depends on what the money buys, which the problem set does not address.

### Taxes on saving and tax-deferred accounts

The lecture then turns to saving policy. Interest income is taxed, which lowers the after-tax return to saving; if the substitution effect dominates, people save less. (The lecture notes that the tax also raises revenue that can shrink the deficit, so the net effect on total saving is itself uncertain; the usual assumption is that total saving falls.) To offset this, governments let people save for retirement on a **tax-deferred** basis: through employer pensions, 401(k) accounts, or individual retirement accounts (IRAs), income placed in the account is not taxed until it is withdrawn in retirement.

Why does postponing a tax help, if the tax is paid eventually? Because, as a student answers in the lecture, a tax paid later has a lower present value. Equivalently, the saver earns interest on the money that would otherwise have gone to the government.

> **Worked example 15.11: the value of deferring a tax**
>
> *The lecture's one-year example (its Figure 22-2).* A worker earns \$100 and wants to spend it a year later; the interest rate is 10 percent and the tax rate 25 percent. In a regular account the \$100 is taxed first, leaving \$75 to deposit; it earns \$7.50 of interest, which is taxed \$1.875; she withdraws $75 + 7.50 - 1.875 = 80.625$ dollars (the figure's table shows \$80.62). In a tax-deferred account the full \$100 earns \$10, and the \$110 is taxed on withdrawal: $110 \times 0.75 = 82.50$ dollars. Deferral is worth \$1.875 after one year.
>
> *Our own thirty-year example.* Earnings of \$1,000, tax rate $\tau = 20$ percent, interest rate 6 percent, saved for 30 years. Regular account: deposit \$800, which grows at the after-tax rate $0.06 \times 0.8 = 4.8$ percent: $800 \times 1.048^{30} = 3{,}265.34$ dollars. Deferred account: $1{,}000 \times 1.06^{30} = 5{,}743.49$ dollars, taxed at 20 percent on withdrawal, leaving $4{,}594.79$ dollars. The deferred account delivers about 41 percent more.
>
> *In general.* After $T$ years the ratio of the two outcomes is $\dfrac{(1 - \tau)(1 + i)^T}{(1 - \tau)(1 + (1 - \tau)i)^T} = \left(\dfrac{1 + i}{1 + (1 - \tau)i}\right)^T$, which grows without limit as $T$ grows. With the lecture's numbers over 30 years the ratio is $(1.1/1.075)^{30} = 1.99$: "twice as much money just from deferring taxation", as the lecturer says.

The lecture adds the practical trade-off: money in these accounts is locked up until retirement, and early withdrawal triggers a penalty (10 percent of the balance, at the time). So they suit only saving you are sure not to need for decades; emergency savings and savings for a house belong elsewhere. Combined with the compounding lesson of Section 15.3, the advice is to start early.

### Saving is not only about interest rates

The lecture ends with two reasons for saving that the interest-rate model leaves out. First, **precautionary saving**: people facing more risk save more, so social insurance programmes that protect against risk (unemployment insurance, health insurance) also reduce private saving, a cost to set against their benefits. Second, behavioural factors. When firms switched their 401(k) plans from "sign up if you want to" to "you are enrolled unless you opt out", initial participation reportedly jumped from about 25 percent to about 75 percent, although nothing about prices or interest rates had changed. The lecture contrasts this with tax subsidies to retirement saving, which it puts at around \$200 billion a year, and suggests that changing defaults might raise saving more at far lower cost. Economics, it concludes, is about more than prices.

## 15.12 Exhaustible natural resources

This section is supplementary: it summarises the accompanying textbook's treatment and is not covered in the lectures.

Some natural resources are **renewable**: their services can be used without necessarily reducing the stock available later (land, water, forests managed sustainably). Others are **exhaustible**: using them reduces the stock for good (oil, coal, metal ores). The owner of an exhaustible resource faces an intertemporal choice very like the saver's. A barrel extracted and sold today can be turned into money that earns the interest rate $i$; a barrel left in the ground "earns" whatever its price rises by.

Let $p_t$ be the price of the resource (net of extraction cost) in period $t$, and suppose the owner expects it to rise at rate $g$. Selling today and lending the proceeds gives $p_0(1 + i)$ next period; waiting gives $p_0(1 + g)$. So:

- if $g > i$, the resource is a better asset in the ground: leave it there;
- if $g < i$, extract and sell now, and invest the money.

The textbook's example: with oil prices expected to rise 15 percent a year and an interest rate of 10 percent, the owner should leave the oil in the ground; at an interest rate of 16 percent, she should pump it and sell. It follows that **a higher interest rate increases the supply of the resource today** (owners extract more and conserve less), which lowers its current price, while a lower interest rate shifts supply left and raises the current price.

*Beyond the course:* if every owner reasons this way, in equilibrium the net price must rise at exactly the rate of interest, $p_{t+1} = (1 + i)p_t$. If it rose faster, nobody would sell today and today's price would jump; if slower, everybody would sell today and today's price would fall. This is known as the Hotelling rule. For example, a net price of \$50 today with $i = 5$ percent implies a net price of $50 \times 1.05^3 = 57.88$ dollars in three years. The textbook notes that actual prices of exhaustible resources have fluctuated widely rather than rising steadily, because new discoveries, new technologies and shifting demand keep changing the expected future price; resource prices fell or stayed flat through the last two decades of the twentieth century and rose at the start of this one.
## 15.13 Exercises

1. **(Concept)** (a) Explain in what sense a farmer's seed grain and a software company's new data centre are both "capital". (b) Why does the course model first-period consumption rather than saving, and how is saving then defined? (c) Complete the analogy: the wage is to leisure as the interest rate is to what? Explain.
2. **(Computation)** You deposit \$2,500 at 4 percent a year for 18 years. (a) What is the balance at the end? (b) What would it be with simple interest? How much of the compound balance is interest on interest? (c) Compare the rule-of-72 doubling time at 4 percent with the exact doubling time.
3. **(Computation)** A friend asks to borrow \$1,000 today and promises to repay \$350 at the end of each of the next three years. (a) Is this a good deal for you if you could earn 5 percent elsewhere? (b) If you could earn only 2 percent? (c) At what interest rate is the loan exactly fair?
4. **(Application)** A lottery winner may take a lump sum of \$30 million or 25 annual payments of \$2 million, the first paid immediately. Which is better at an interest rate of 4 percent? At 6 percent? Find the break-even rate.
5. **(Proof)** (a) Give a direct argument, without summing a series, that a perpetuity of $F$ per period is worth $F/i$: show that depositing $F/i$ today reproduces the stream exactly. (b) A *growing perpetuity* pays $F$ at the end of period 1, $F(1 + g)$ at the end of period 2, and so on, growing at rate $g$ with $0 \le g < i$. Prove that its present value is $F/(i - g)$. (c) Evaluate for $F = 100$, $i = 6$ percent, $g = 2$ percent. (d) What goes wrong when $g \ge i$?
6. **(Computation)** (a) A bank pays 5 percent and expected inflation is 2 percent. Find the real interest rate exactly and by the rule of thumb. (b) Find the exact real rate when the bank pays 3 percent and inflation is 15 percent. (c) If inflation is expected to be 12 percent, what nominal rate gives savers a real return of 2 percent?
7. **(Computation)** A project costs \$20,000 today and returns \$6,000, \$8,000 and \$10,000 at the ends of years 1, 2 and 3. (a) Compute its NPV at 0, 5, 7 and 10 percent. (b) Show that it satisfies the hypotheses of Theorem 15.2 (with $k = 0$) and estimate its IRR. (c) A firm can borrow at 7 percent but has an alternative investment yielding a guaranteed 10 percent on the \$20,000 it already holds. Should it use its own cash for this project?
8. **(Proof and concept)** A mining project costs \$100 today, earns \$230 next year, and requires a \$132 clean-up the year after. (a) Show that its NPV is zero at both 10 percent and 20 percent. (b) Compute its NPV at 0, 5 and 15 percent and sketch the NPV profile. (c) Which hypothesis of Theorem 15.2 fails? (d) At an interest rate of 5 percent, should the project be undertaken? Explain why "the IRR exceeds the interest rate" is not a reliable guide here.
9. **(Application)** Insulating a house costs \$6,000 today and saves \$700 a year in heating at the end of every following year. The interest rate is 4 percent. (a) Find the NPV if the owner stays forever. (b) What is the shortest stay for which the investment pays, if the insulation adds nothing to the sale price? (c) Suppose instead the owner sells after 3 years to a buyer who pays the full present value of all future savings. Compute the NPV and explain the result.
10. **(Application)** A vocational degree costs \$8,000 a year in fees for 4 years and requires giving up \$18,000 a year of earnings during those years. Afterwards it raises earnings by \$9,000 a year for 44 years. (a) Write the NPV as a function of $i$, taking $t = 0$ as the first year of study. (b) Compute it at 3, 7 and 9 percent. (c) Estimate the internal rate of return. (d) A student who must borrow at 9 percent is offered a subsidised loan at 3 percent. How does the subsidy change her decision, and what does that suggest about the case for subsidising student loans?
11. **(Computation)** Ravi earns $y_1 = 20{,}000$ dollars now and expects $y_2 = 33{,}000$ next period. He can lend and borrow at 10 percent. (a) Write his intertemporal budget constraint and find $W$. (b) Find both intercepts and the slope of the budget line, and locate the endowment point. (c) Is the plan $(c_1, c_2) = (30{,}000,\ 22{,}000)$ affordable? Is it a saving or a borrowing plan, and how much is borrowed or saved?
12. **(Computation)** Continue Exercise 11 with $U = c_1^{1/2}c_2^{1/2}$. (a) Find Ravi's optimal plan, his saving or borrowing, and check the tangency condition. (b) The interest rate rises to 20 percent. Find the new plan. (c) Compare his utility before and after. Explain, using the pivot of the budget line around the endowment point, why a higher interest rate makes a borrower worse off and why both effects reduce his borrowing.
13. **(Computation)** (Adapted from Problem Set 9.) An economy has 20 identical people with $U = c_1 + c_2$, income \$15 today and nothing tomorrow. They can save at interest rate $i \ge 0$. (a) What is the price today of one unit of consumption tomorrow? (b) Write the budget constraint. (c) How much does each person consume and save? (d) The demand for funds is $Q_D = 250 - 20i$ ($i$ in percent). Find the market supply of funds, the equilibrium interest rate, and aggregate first-period consumption. (e) Now let $U = c_1 + 0.9c_2$. Redo (c) and (d).
14. **(Proof and computation)** (a) For $U = c_1^{a}c_2^{1-a}$ with $y_2 > 0$, show that $c_1 = a\,(y_1 + y_2/(1 + i))$ and hence that saving rises with the interest rate. Identify the extra channel that is absent when $y_2 = 0$. (b) For CES preferences with $\sigma = 0.5$ and $y_1 = 60{,}000$, $y_2 = 0$, verify the row of the table in Section 15.10: compute $c_1$ at 10 and 21 percent, the compensated bundle, and the substitution and income effects.
15. **(Application)** (Adapted from Problem Set 9.) A drug company considers a research project costing \$50 million at the start of each of the next 4 years ($t = 0, 1, 2, 3$) and yielding a patent worth \$222 million at $t = 4$. The loanable-funds market has supply $Q_S = 2i$ and demand $Q_D = 12 - i$ (billions of dollars per year, $i$ in percent). (a) Find the equilibrium interest rate. (b) Compute the project's NPV at that rate. (c) Its IRR is about 4.22 percent. Is it undertaken? (d) The government permanently raises its borrowing by \$1.5 billion a year. Find the new interest rate and the project's NPV. (e) How much private investment is crowded out, and how much extra saving is called forth? (f) Explain why a borrowing-financed fiscal expansion might slow productivity growth.
16. **(Application)** A worker in a 30 percent tax bracket sets aside \$5,000 of earnings; the interest rate is 5 percent. (a) Compare the after-tax amount available after 40 years in a regular account and in a tax-deferred account. (b) Repeat for 5 years, assuming she must withdraw early from the deferred account and pays a penalty of 10 percent of the balance on top of the tax. (c) With the penalty, after roughly how many years does the deferred account overtake the regular one? (d) Prove that without penalties the deferred account is better for every $T \ge 1$ whenever $0 < \tau < 1$ and $i > 0$.
17. **(Application, supplementary)** You own an oil well. Oil sells today at a net price (after extraction costs) of \$50 a barrel, and you expect it to sell at \$54 next year. (a) If the interest rate is 5 percent, should you extract now or wait? (b) What if the interest rate is 10 percent? (c) If all owners think as you do and the interest rate is 5 percent, what path must the net price follow in equilibrium over the next three years? Why can it not keep rising at 8 percent a year?

### Solutions

> **Solution 15.1**
>
> (a) Both are diversions of current consumption towards future production. The farmer could have eaten the grain; he plants it so that there will be a harvest next year. The software company could have paid the money out to its owners, who would have consumed it; instead someone saved and lent (or the owners kept the profit in the firm), and the money bought servers that will produce services for years. Physically they are very different; economically both are postponed consumption, financed in the end by someone's saving.
>
> (b) Utility comes from consumption, not from saving as such: saving is only the means of moving consumption into the future, so it is treated like a "bad" (as work was in Chapter 7). We model the good, $c_1$, and define saving as the residual $s = y_1 - c_1$.
>
> (c) The interest rate is to first-period consumption what the wage is to leisure. An hour of leisure costs the wage you could have earned; a dollar consumed today costs the interest you could have earned by saving it, so one dollar today costs $1 + i$ dollars of tomorrow's consumption.

> **Solution 15.2**
>
> (a) $1.04^{18} = 2.025817$, so the balance is $2{,}500 \times 2.025817 = 5{,}064.54$ dollars.
>
> (b) Simple interest pays $0.04 \times 2{,}500 = 100$ dollars a year, so after 18 years the balance is $2{,}500 + 1{,}800 = 4{,}300$ dollars. Interest on interest is the difference, $5{,}064.54 - 4{,}300 = 764.54$ dollars.
>
> (c) The rule of 72 gives $72/4 = 18$ years. Exactly, $t = \ln 2/\ln 1.04 = 0.693147/0.039221 = 17.67$ years. Consistently, part (a) shows the money slightly more than doubles in 18 years.

> **Solution 15.3**
>
> (a) The repayments form a three-year annuity of \$350. At 5 percent the annuity factor is $(1 - 1.05^{-3})/0.05 = 2.723248$, so they are worth $350 \times 2.723248 = 953.14$ dollars (term by term: $333.33 + 317.46 + 302.34$). You give \$1,000 for something worth \$953.14: a loss of \$46.86 in present value. Not a good deal.
>
> (b) At 2 percent the factor is $(1 - 1.02^{-3})/0.02 = 2.883883$ and the repayments are worth $350 \times 2.883883 = 1{,}009.36$ dollars, more than \$1,000: a good deal by \$9.36.
>
> (c) The loan is fair when $350 \times (1 - (1 + i)^{-3})/i = 1{,}000$. The left side is decreasing in $i$, equals 1,009.36 at 2 percent and 953.14 at 5 percent; solving numerically gives $i \approx 2.48$ percent. That is the loan's internal rate of return: it pays the lender 2.48 percent.

> **Solution 15.4**
>
> The first payment is received now and the other 24 form an annuity, so the present value is $2 + 2 \times (1 - (1 + i)^{-24})/i$ million dollars.
>
> At 4 percent the 24-year factor is $15.246963$, so the payments are worth $2 + 30.49 = 32.49$ million, more than \$30 million: take the annual payments.
>
> At 6 percent the factor is $12.550358$, so they are worth $2 + 25.10 = 27.10$ million: take the lump sum.
>
> Setting $2(1 + (1 - (1 + i)^{-24})/i) = 30$ and solving numerically gives a break-even rate of about 4.85 percent.

> **Solution 15.5**
>
> (a) Deposit $F/i$ at interest rate $i$. At the end of each period it earns $i \times F/i = F$ in interest. Withdraw exactly that $F$, and the deposit is back to $F/i$, ready to repeat. So $F/i$ today buys the stream $F, F, F, \ldots$ forever, and by the no-arbitrage logic of present value, the stream is worth exactly $F/i$ today.
>
> (b) The present value is $S = \sum_{t=1}^{\infty} F(1 + g)^{t-1}/(1 + i)^t$. Factor out $F/(1 + i)$: $S = \frac{F}{1 + i}\sum_{k=0}^{\infty} q^k$ with $q = \frac{1 + g}{1 + i}$. Because $0 \le g < i$, $0 < q < 1$, and the geometric series sums to $1/(1 - q)$. Now $1 - q = \frac{(1 + i) - (1 + g)}{1 + i} = \frac{i - g}{1 + i}$. So $S = \frac{F}{1 + i}\cdot\frac{1 + i}{i - g} = \frac{F}{i - g}$. With $g = 0$ this is Theorem 15.1(b).
>
> (c) $100/(0.06 - 0.02) = 100/0.04 = 2{,}500$ dollars.
>
> (d) If $g \ge i$, then $q \ge 1$: each discounted payment is at least as large as the one before, the terms do not shrink to zero, and the sum is infinite. The formula $F/(i - g)$ would give a negative or undefined answer, which is meaningless. A stream that grows at least as fast as the interest rate forever has no finite present value.

> **Solution 15.6**
>
> (a) Exactly, $i_R = 1.05/1.02 - 1 = 0.029412$, or 2.94 percent. The rule of thumb gives $5 - 2 = 3$ percent.
>
> (b) $1.03/1.15 - 1 = -0.104348$, or $-10.43$ percent (the rule of thumb gives $-12$ percent). The saver loses over a tenth of her purchasing power each year.
>
> (c) We need $1 + i_N = (1 + i_R)(1 + \pi) = 1.02 \times 1.12 = 1.1424$, so $i_N = 14.24$ percent. The rule of thumb gives 14 percent; the extra 0.24 percentage points compensate for inflation eroding the real interest as well as the principal.

> **Solution 15.7**
>
> (a) At 0 percent: $-20{,}000 + 6{,}000 + 8{,}000 + 10{,}000 = 4{,}000$ dollars. At 5 percent: $5{,}714.29 + 7{,}256.24 + 8{,}638.38 - 20{,}000 = 1{,}608.90$ dollars. At 7 percent: $5{,}607.48 + 6{,}987.51 + 8{,}162.98 - 20{,}000 = 757.97$ dollars. At 10 percent: $5{,}454.55 + 6{,}611.57 + 7{,}513.15 - 20{,}000 = -420.74$ dollars.
>
> (b) The cost comes first, all later flows are positive, and their sum (24,000) exceeds the cost, so Theorem 15.2 applies: a single IRR, between 7 and 10 percent since the NPV changes sign there. Solving numerically gives $i^\dagger \approx 8.90$ percent.
>
> (c) The relevant discount rate is the opportunity cost of the money. The firm's own cash can earn 10 percent, so using it here would mean discounting at 10 percent, where the NPV is negative: the cash should stay in the 10 percent alternative. But the firm can borrow at 7 percent, at which the NPV is \$757.97 > 0. So the best plan, as in the lecture's discussion, is to keep the cash in the 10 percent investment and finance this project by borrowing at 7 percent.

> **Solution 15.8**
>
> (a) Write $x = 1/(1 + i)$. $NPV = -100 + 230x - 132x^2$. At 10 percent, $x = 1/1.1$: $-100 + 209.0909 - 109.0909 = 0$. At 20 percent, $x = 1/1.2$: $-100 + 191.6667 - 91.6667 = 0$. (Equivalently, $132x^2 - 230x + 100 = 0$ has roots $x = (230 \pm 10)/264$, that is $x = 1/1.1$ and $x = 1/1.2$.)
>
> (b) At 0 percent: $-100 + 230 - 132 = -2$. At 5 percent: $-100 + 219.0476 - 119.7279 = -0.6803$. At 15 percent: $-100 + 200.0000 - 99.8110 = 0.1890$. The profile is negative at low rates, rises to cross zero at 10 percent, stays positive between 10 and 20 percent, and is negative again above 20 percent (as $i$ grows without bound it tends to $-100$).
>
> (c) The hypothesis that the net flows change sign only once, from outlays to returns, fails: the flows are $-100$, $+230$, $-132$, so an outlay comes again after the return (the year-2 clean-up). The cash flows change sign twice, so the NPV need not be monotonic and can have two roots.
>
> (d) At 5 percent the NPV is $-0.68$: reject. An investor who computed "an IRR" of 10 or 20 percent and compared it with 5 percent would wrongly accept. With multiple sign changes, use the NPV rule directly.

> **Solution 15.9**
>
> (a) By the perpetuity formula, $NPV = -6{,}000 + 700/0.04 = -6{,}000 + 17{,}500 = 11{,}500$ dollars.
>
> (b) With a stay of $T$ years and no effect on the sale price, $NPV = -6{,}000 + 700(1 - 1.04^{-T})/0.04$. It is positive when $1 - 1.04^{-T} > 6{,}000 \times 0.04/700 = 0.342857$, i.e. $1.04^{-T} < 0.657143$, i.e. $T > \ln(1/0.657143)/\ln 1.04 = 0.419854/0.039221 = 10.70$. So the owner must stay at least 11 years. Check: at $T = 10$ the NPV is $-6{,}000 + 700 \times 8.110896 = -322.37$; at $T = 11$ it is $-6{,}000 + 700 \times 8.760477 = 132.33$.
>
> (c) The owner gets three years of savings, worth $700 \times 2.775091 = 1{,}942.56$, and at the end of year 3 sells the house for \$17,500 more than otherwise (the value of the savings from year 4 onward, which at that date is again a perpetuity starting one year later). That premium is worth $17{,}500/1.04^3 = 15{,}557.44$ today. So $NPV = -6{,}000 + 1{,}942.56 + 15{,}557.44 = 11{,}500$ dollars, exactly the "stay forever" answer. When the market fully capitalises the savings into the house price, it does not matter who enjoys them: the asset carries its value with it. The lecture's caveat is whether buyers really do value insulation fully; if not, part (b) is the relevant calculation.

> **Solution 15.10**
>
> (a) The yearly differences are $-(8{,}000 + 18{,}000) = -26{,}000$ dollars for $t = 0, 1, 2, 3$ and $+9{,}000$ dollars for $t = 4, \ldots, 47$ (44 years). So $NPV(i) = -26{,}000\sum_{t=0}^{3}(1 + i)^{-t} + 9{,}000\sum_{t=4}^{47}(1 + i)^{-t}$.
>
> (b) At 3 percent: $-99{,}543.90 + 199{,}764.87 = 100{,}220.97$ dollars. At 7 percent: $-94{,}232.22 + 99{,}605.62 = 5{,}373.41$ dollars. At 9 percent: $-91{,}813.66 + 75{,}476.72 = -16{,}336.94$ dollars.
>
> (c) The NPV is positive at 7 percent and negative at 9 percent; solving numerically gives an IRR of about 7.42 percent.
>
> (d) At a 9 percent borrowing rate the degree has a negative NPV, so a purely financial decision-maker would not enrol. At a subsidised 3 percent the NPV is about \$100,000, so she enrols. The subsidy changes the decision by lowering the discount rate, which barely affects the early costs but greatly raises the value of the distant benefits. If education also benefits others (a more productive, better-informed population), private decisions at 9 percent would produce too little of it, and the lecture's argument for subsidised loans applies.

> **Solution 15.11**
>
> (a) $c_1 + c_2/1.1 = 20{,}000 + 33{,}000/1.1 = 20{,}000 + 30{,}000$, so $W = 50{,}000$ dollars and the constraint is $c_1 + c_2/1.1 = 50{,}000$.
>
> (b) Horizontal intercept $c_1 = 50{,}000$ (borrow \$30,000 now, repay \$33,000); vertical intercept $c_2 = 1.1 \times 50{,}000 = 55{,}000$ (save all \$20,000: $22{,}000 + 33{,}000$). Slope $-1.1$. The endowment point $(20{,}000,\ 33{,}000)$ lies on the line: $20{,}000 + 30{,}000 = 50{,}000$.
>
> (c) $30{,}000 + 22{,}000/1.1 = 30{,}000 + 20{,}000 = 50{,}000$: affordable, exactly on the line. Since $c_1 = 30{,}000 > y_1 = 20{,}000$, it is a borrowing plan: he borrows \$10,000 now and repays $1.1 \times 10{,}000 = 11{,}000$ next period, leaving $33{,}000 - 11{,}000 = 22{,}000$ dollars.

> **Solution 15.12**
>
> (a) With $a = \tfrac12$: $c_1 = W/2 = 25{,}000$, $c_2 = 0.5 \times 1.1 \times 50{,}000 = 27{,}500$. He borrows $25{,}000 - 20{,}000 = 5{,}000$ dollars and repays \$5,500, leaving $33{,}000 - 5{,}500 = 27{,}500$. Tangency: $MU_1/MU_2 = c_2/c_1 = 27{,}500/25{,}000 = 1.1 = 1 + i$.
>
> (b) At 20 percent: $W = 20{,}000 + 33{,}000/1.2 = 20{,}000 + 27{,}500 = 47{,}500$. So $c_1 = 23{,}750$, he borrows \$3,750 and repays $1.2 \times 3{,}750 = 4{,}500$, and $c_2 = 33{,}000 - 4{,}500 = 28{,}500$ (check: $0.5 \times 1.2 \times 47{,}500 = 28{,}500$).
>
> (c) Utility falls from $\sqrt{25{,}000 \times 27{,}500} = 26{,}220.22$ to $\sqrt{23{,}750 \times 28{,}500} = 26{,}016.82$. The budget line pivots around the endowment point $(20{,}000,\ 33{,}000)$ and becomes steeper. To the right of the endowment point, where borrowers live, the new line lies *below* the old one: every borrowing plan costs more. So a borrower is made poorer, and with $c_1$ normal the income effect lowers $c_1$. The substitution effect also lowers $c_1$ (it is now more expensive). Both effects push borrowing down: here from \$5,000 to \$3,750.

> **Solution 15.13**
>
> (a) To have one unit tomorrow you must save $1/(1 + r)$ today, where $r = i/100$ is the interest rate as a decimal; so the price is $1/(1 + r)$.
>
> (b) $c_1 + c_2/(1 + r) = 15$.
>
> (c) $MU_1/MU_2 = 1$ while the market's rate of exchange is $1 + r$. If $r > 0$, tomorrow's consumption is strictly cheaper and equally enjoyable, so each person saves everything: $c_1 = 0$, saving \$15, $c_2 = 15(1 + r)$. If $r = 0$, every split of the \$15 is optimal.
>
> (d) Individual supply is 15 for $i > 0$ and anything in $[0, 15]$ for $i = 0$; market supply is 300 for $i > 0$ and anything in $[0, 300]$ at $i = 0$. Demand is at most 250 (at $i = 0$), so at any positive rate supply (300) exceeds demand: the rate is bid down to $i = 0$. There, people are indifferent, and they supply exactly the 250 demanded. Aggregate first-period consumption is $300 - 250 = 50$ dollars. (In the original problem set, supply and demand happened to meet exactly at 100 and consumption was zero; here demand is smaller, so the market clears at zero interest with some consumption.)
>
> (e) Now $MU_1/MU_2 = 1/0.9$. Saving a dollar yields $1 + r$ dollars tomorrow, worth $0.9(1 + r)$ utils against 1 util from consuming now. So each person saves everything if $0.9(1 + r) > 1$, i.e. $r > 1/9$, or $i > 11.11$ percent; saves nothing if $i < 11.11$; and is indifferent at $i = 100/9$. Supply is 0 below 11.11 percent and 300 above it. Demand at $i = 100/9$ is $250 - 2{,}000/9 = 250/9 = 27.78$, which lies between 0 and 300, so the equilibrium is $i = 11.11$ percent with \$27.78 of saving, and aggregate first-period consumption is $300 - 27.78 = 272.22$ dollars. Impatience forces the interest rate up until people are just willing to wait.

> **Solution 15.14**
>
> (a) The Cobb-Douglas demand from Section 15.9 is $c_1 = aW$ with $W = y_1 + y_2/(1 + i)$. As $i$ rises, $y_2/(1 + i)$ falls, so $W$ and $c_1$ fall, and $s = y_1 - c_1 = (1 - a)y_1 - a\,y_2/(1 + i)$ rises. The extra channel is that a higher interest rate reduces the present value of *future* income (sometimes called the human-wealth effect), which makes the consumer poorer today and cuts $c_1$. When $y_2 = 0$ this channel is absent and the substitution and income effects cancel exactly, as in Worked example 15.9. When $y_2 > 0$ the saver has less to lend, so her (saving-proportional) income effect is smaller than the substitution effect, and the two together move $c_1$ by $-a\,y_2/(1 + i)^2 < 0$, which is exactly the derivative of $c_1 = a\,(y_1 + y_2/(1 + i))$ with respect to $i$.
>
> (b) With $\sigma = 0.5$, $c_1 = 60{,}000/(1 + (1 + i)^{-0.5})$. At 10 percent: $1.1^{-0.5} = 0.953463$, so $c_1 = 60{,}000/1.953463 = 30{,}714.69$ and $c_2 = 1.1^{0.5}c_1 = 32{,}213.84$. At 21 percent: $1.21^{-0.5} = 1/1.1 = 0.909091$, so $c_1 = 60{,}000/1.909091 = 31{,}428.57$; saving falls from $29{,}285.31$ to $28{,}571.43$, a change of $-713.88$.
>
> Compensated bundle: here $\rho = (0.5 - 1)/0.5 = -1$, so $U = (c_1^{-1} + c_2^{-1})^{-1}$, and for a bundle $(c_1, kc_1)$, $U = c_1/(1 + 1/k)$. Originally $k = 1.1^{0.5} = 1.048809$, so $U_0 = 30{,}714.69/(1 + 0.953463) = 15{,}723.20$. At the new rate the tangency ratio is $k' = 1.21^{0.5} = 1.1$, and staying on $U_0$ requires $c_1 = U_0(1 + 1/1.1) = 15{,}723.20 \times 1.909091 = 30{,}017.03$. Substitution effect: $30{,}017.03 - 30{,}714.69 = -697.66$. Income effect: $31{,}428.57 - 30{,}017.03 = +1{,}411.55$. The income effect is larger, so $c_1$ rises and saving falls, matching the table.

> **Solution 15.15**
>
> (a) $2i = 12 - i$ gives $i = 4$ percent, with \$8 billion lent and borrowed.
>
> (b) Costs: $50 \times (1 + 1.04^{-1} + 1.04^{-2} + 1.04^{-3}) = 50 \times 3.775091 = 188.75$ million. Patent: $222/1.04^4 = 222/1.169859 = 189.77$ million. $NPV = 189.77 - 188.75 = 1.01$ million dollars.
>
> (c) Yes: the IRR (4.22 percent) exceeds the interest rate (4 percent), consistent with the positive NPV. The project satisfies Theorem 15.2 with $k = 3$ (four outlays of 50 at $t = 0, 1, 2, 3$, then a single payoff of 222 that exceeds their undiscounted total of 200), so the two rules agree.
>
> (d) Demand becomes $12 - i + 1.5 = 13.5 - i$. Setting $2i = 13.5 - i$ gives $i = 4.5$ percent. At 4.5 percent the costs are worth $187.45$ million and the patent $186.16$ million, so $NPV = -1.29$ million: the project is abandoned (its IRR, 4.22 percent, is now below the interest rate).
>
> (e) Private investment falls from $12 - 4 = 8$ to $12 - 4.5 = 7.5$ billion: \$0.5 billion is crowded out. Saving rises from 8 to $2 \times 4.5 = 9$ billion: \$1 billion more. Together they finance the government's \$1.5 billion. (With the formula of Worked example 15.10, $s = 2$, $d = 1$: crowding out $= 1 \times 1.5/3 = 0.5$.)
>
> (f) Government borrowing raises the interest rate, which lowers the NPV of all private investment. Projects with distant payoffs, such as research and development, are the most sensitive (Section 15.7 showed why), and some, like this one, are cancelled. If productivity growth depends on research, borrowing-financed fiscal expansion can slow growth in the long run, unless the government spending itself raises future productivity by at least as much.

> **Solution 15.16**
>
> (a) Regular: deposit $0.7 \times 5{,}000 = 3{,}500$ dollars, growing at the after-tax rate $0.7 \times 5 = 3.5$ percent: $3{,}500 \times 1.035^{40} = 13{,}857.41$ dollars. Deferred: $5{,}000 \times 1.05^{40} = 35{,}199.94$, taxed at 30 percent on withdrawal: $24{,}639.96$ dollars. The deferred account yields $(1.05/1.035)^{40} = 1.778$ times as much.
>
> (b) After 5 years: regular $3{,}500 \times 1.035^5 = 4{,}156.90$ dollars. Deferred balance $5{,}000 \times 1.05^5 = 6{,}381.41$; tax (30 percent) plus penalty (10 percent) leaves $0.6 \times 6{,}381.41 = 3{,}828.84$ dollars. Early withdrawal makes the deferred account worse by \$328.06.
>
> (c) We need $0.6 \times 5{,}000 \times 1.05^T > 3{,}500 \times 1.035^T$, that is $(1.05/1.035)^T > 3{,}500/3{,}000 = 7/6$. Taking logarithms, $T > \ln(7/6)/\ln(1.05/1.035) = 10.71$, so after about 11 years the deferred account wins even with the penalty. This matches the lecture's answer to a student: for long horizons the account is worth it even with the penalty, for short ones it is not.
>
> (d) Without penalty the ratio is $\big((1 + i)/(1 + (1 - \tau)i)\big)^T$. Since $\tau > 0$ and $i > 0$, $(1 - \tau)i < i$, so the base exceeds 1, and any power $T \ge 1$ of a number greater than 1 exceeds 1. The factor $(1 - \tau)$ cancels because the principal is taxed exactly once either way; what deferral changes is that the interest is not taxed year by year.

> **Solution 15.17**
>
> (a) Waiting earns the expected price rise $54/50 - 1 = 8$ percent; selling and investing earns 5 percent. Since $8 > 5$, leave the oil in the ground. In money: selling now and investing gives $50 \times 1.05 = 52.50$ next year, against \$54 from waiting.
>
> (b) At 10 percent, selling and investing gives \$55 next year, more than \$54: extract now.
>
> (c) In equilibrium the net price must rise at the interest rate: $52.50$, $55.13$ and $57.88$ dollars in one, two and three years. If owners expected an 8 percent rise when the interest rate is 5 percent, everyone would hold oil off the market today; the fall in current supply would raise today's price until the expected rate of increase fell to 5 percent. In the textbook's language, a lower interest rate shifts current supply left and raises the current price.

## 15.14 Summary

Capital is consumption postponed. Households fill the pool of financial capital by saving; firms draw on it to invest; and the interest rate is the price that balances the two, just as the wage balances the labor market. The interest rate is the price of time: a dollar consumed today costs $1 + i$ dollars of consumption tomorrow.

Because money can earn interest, a dollar today is worth more than a dollar tomorrow, and amounts received at different dates cannot simply be added. Compounding makes money grow as $(1 + i)^t$, which rewards saving early; discounting reverses the process, and present value converts every future amount into today's dollars. Annuities and perpetuities have closed-form present values, $F[1 - (1 + i)^{-T}]/i$ and $F/i$. What matters for decisions is the real interest rate, roughly the nominal rate minus expected inflation.

Investment decisions, by firms (machines, research), households (insulation) or students (education), compare costs now with returns later: accept a project when its net present value, at the opportunity cost of the money, is positive. For conventional projects (net flows that change sign only once, from outlays to returns) this agrees with the rule "accept when the internal rate of return exceeds the interest rate". Because more projects pass at lower interest rates, the demand for capital and for loanable funds slopes downward.

On the supply side, the two-period model treats today's and tomorrow's consumption as two goods with relative price $1 + i$. The budget constraint says the present value of consumption equals the present value of income; the optimum equates the marginal rate of substitution with $1 + i$; and saving lets people smooth consumption. A higher interest rate has a substitution effect that raises saving and, for savers, an income effect that lowers it; theory cannot say which wins, and the evidence is unsettled. In the loanable-funds market, more saving lowers the interest rate and raises investment, government borrowing raises it and crowds out private investment, and tax deferral and default enrolment are tools to encourage saving.

- Future value: $FV = P(1 + i)^t$; present value: $PV = F/(1 + i)^t$.
- Annuity: $PV = F[1 - (1 + i)^{-T}]/i$; perpetuity: $PV = F/i$ (for $i > 0$).
- Real rate: $1 + i_R = (1 + i_N)/(1 + \pi)$, so $i_R \approx i_N - \pi$.
- NPV rule: invest if $\sum_t (R_t - C_t)/(1 + i)^t > 0$, with $i$ the opportunity cost of funds.
- Intertemporal budget: $c_1 + c_2/(1 + i) = y_1 + y_2/(1 + i)$; optimum $MU_1/MU_2 = 1 + i$.
- A rise in $i$: substitution effect raises saving; for savers the income effect lowers it; borrowers borrow less.
- Loanable funds: saving supplies, investment demands; government borrowing raises $i$ and crowds out private investment.

## Sources

Course materials (MIT OpenCourseWare, 14.01SC Principles of Microeconomics, Fall 2011, https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/):

- Lecture 21, Capital Supply and Markets I: video transcript and figure handout (Figure 21-1, equilibrium in capital markets; Figure 21-2, intertemporal substitution; Figure 21-3, an increase in the interest rate when the substitution effect dominates and when the income effect dominates). Source of capital as diverted consumption, capital markets and intermediaries, the interest rate as the price of first-period consumption, the two-period model, the income and substitution effects of interest rates, present value, perpetuities, future value and compounding (including the retirement-saving comparison), and real versus nominal interest rates.
- Lecture 22, Capital Supply and Markets II: video transcript and figure handout (Figure 22-1, present value of education; Figure 22-2, tax subsidy to savings). Source of the contract and lottery examples, net present value and the choice of discount rate, the machine and insulation examples, human capital and education, subsidised student loans, saving as an engine of growth, government borrowing and total saving, tax-deferred retirement saving (pensions, 401(k) accounts, IRAs), precautionary saving and default enrolment.
- Problem Set 9, Questions 1 and 2, and their solutions (research and development and the effect of government borrowing; intertemporal consumption and the supply of savings). Exercises 13 and 15 are adapted from them, with new numbers.

All numbers in the worked examples and exercises are the author's own, except those stated as the lecture's (the retirement-saving comparison, the \$30 loan, the perpetuity, the athlete's contract, the lottery, the machine, the insulation example, the education example and its break-even rate, and the one-year tax-deferral table).

Supplementary reading (the course's assigned textbook, not part of the lectures): Rittenberg and Tregarthen, *Principles of Microeconomics*, Chapter 13, Interest Rates and the Markets for Capital and Natural Resources: present value, net present value and the demand for capital (including the shifters of capital demand), the loanable funds market and its two-way link with the capital market, saving and dissaving and the target-saver example, the MBA net-present-value study, and exhaustible and renewable natural resources (Section 15.12).

Beyond the course (marked in the text): the rule of 72, the bond-price application of the perpetuity formula, the exact form of the real-interest-rate relation, the proof that NPV and IRR rules agree for conventional projects and the two-IRR counterexample, the user cost of capital, the additive utility form with a discount factor, the CES analysis of when saving rises with the interest rate (Proposition 15.5), the borrower case, the general crowding-out formula, the general tax-deferral ratio, the growing perpetuity, and the Hotelling rule for exhaustible resources.
