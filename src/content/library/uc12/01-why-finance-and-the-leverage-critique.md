## 1.1 A subject once called vocational

Every day a number appears on a screen: the price of a company's shares, the interest rate on a mortgage, the cost of insuring a bond against default. Millions of people act on these numbers. Are they a separate world, studied by a separate profession with its own tricks? Or are they ordinary economic prices, produced by the same forces that set the price of bread and the wage of a teacher?

The answer chosen by this course, Yale's ECON 251 *Financial Theory*, taught by John Geanakoplos and recorded for Open Yale Courses in Fall 2009, is stated in its own description: rather than separating off the financial world from the rest of the economy, **financial equilibrium is studied as an extension of economic equilibrium**. This book follows that choice. Lecture 1 explains why it is a choice at all, because the two fields grew up apart.

### Two traditions

Geanakoplos tells the story in the first half of Lecture 1. Until about ten years before the lecture, Yale did not teach finance to undergraduates: the deans and the classically minded faculty regarded it as vocational. Meanwhile business schools had built a large following around a group of professors he names: Fischer Black, Robert Merton, William Sharpe, Steve Ross, Myron Scholes and Merton Miller. Their students went to Wall Street. According to the lecture, the practitioners they studied adopted the professors' vocabulary, which is unusual in academia: anthropologists, as Geanakoplos jokes, do not find tribes speaking anthropology.

At Yale the history was different. He points to Irving Fisher, whom he describes as the greatest Yale economist of the first half of the twentieth century and a mathematical economist who invented much of his economics in order to study finance, and to James Tobin, a famous macroeconomist who received the Nobel Prize for work on finance. Geanakoplos and Robert Shiller argued to the deans that finance was not vocational but central to economics, and were allowed to teach it.

| | Business-school tradition | Yale tradition (as told in Lecture 1) |
|---|---|---|
| Home | business schools | economics department, Cowles Foundation |
| Representative names | Black, Merton, Sharpe, Ross, Scholes, Miller | Fisher, Tobin, Geanakoplos (a student of Arrow) |
| View of markets | left unfettered they work best; prices are efficient | finance is part of the economy, so it must be analyzed with economic equilibrium |
| Characteristic tool | algorithms to value assets and make financial decisions | mathematical equilibrium theory |

The table is the lecturer's account, not a neutral history; Section 1.3 returns to the claims on the left.

### The lecturer's own route

Geanakoplos describes himself as a pure mathematical economist who took his PhD under Kenneth Arrow and joined the Cowles Foundation, whose motto he paraphrases as: can economics be made as mathematical as physics or chemistry? Around 1989 he went to Wall Street to see what the finance people were doing, joined Kidder Peabody, and was asked to build its fixed-income research department. He tells us it grew to seventy-five people and that the firm closed after five years. He then helped found the hedge fund Ellington Capital Management, which he calls a mortgage hedge fund. Two things follow from this background and shape the whole course. First, the course teaches standard financial theory seriously, because it was the working toolkit of the hedge fund. Second, it criticizes that theory from inside, in its own mathematical terms, rather than by adding psychology.

> **Key idea: the plan of the course in one sentence**
>
> Learn the standard theory of asset prices as an application of equilibrium; see where it works; then see which two ingredients it leaves out, and what happens when they are put back.

## 1.2 Financial equilibrium as economic equilibrium

### The real problem

Suppose you want to explain why a share costs \$50 today. You could list reasons: profits, news, mood. But a list of reasons is not a model. An economist wants a *mechanism*: a rule that turns the plans and resources of many people into a single price, and that can be tested for internal consistency.

The mechanism the course builds on is **equilibrium**. Chapter 2 of this book develops it carefully; here we only need the idea. Each person has resources (an *endowment*) and tastes. Given a list of prices, each person chooses the purchases and sales they like best among those they can afford. A list of prices is an **equilibrium** when, at those prices, everyone's chosen plan can be carried out at the same time: what people want to buy equals what people want to sell, market by market. In the course's language, an equilibrium is a solution of simultaneous equations, one equation per market.

### Intuition, and where it breaks

Think of a school dance where each person has a set of tickets for different snacks and wants to swap them. If nobody wants to trade at the swap rates currently chalked on the board, or if too many want the same snack, the rates shift. An equilibrium is a set of rates at which no further pressure to change remains. The analogy fails in one important way: in a real market there is no board and no auctioneer, and the course shows that prices must be *discovered* by traders acting on partial knowledge. Section 1.6 tests exactly that.

### A first equilibrium, with every step

Let $p$ be the price of a good in dollars and let $q$ be a quantity. Suppose buyers want $D(p) = 90 - 3p$ units and sellers offer $S(p) = -10 + 2p$ units. (The supply formula gives a negative number below $p = 5$; read it as zero offered there.) Equilibrium means $D(p) = S(p)$:

$$
90 - 3p = -10 + 2p
$$

Add $3p$ and $10$ to both sides to get $100 = 5p$, so $p = 20$. The quantity traded is $D(20) = 90 - 60 = 30$, and indeed $S(20) = -10 + 40 = 30$. As a sanity check, try a wrong price. At $p = 25$ buyers want $90 - 75 = 15$ units but sellers offer $-10 + 50 = 40$. There are 25 units too many, so sellers who cannot sell will accept less, and the price falls. At $p = 10$ buyers want $60$ and sellers offer only $10$, so buyers bid the price up. Only $p = 20$ is stable.

> **Worked example 1.1: one price from two equations**
>
> Take $D(p) = 90 - 3p$ and $S(p) = -10 + 2p$. Equilibrium price: $p^\ast = 20$. Equilibrium quantity: $q^\ast = 30$. Excess supply at $p = 25$: $S - D = 40 - 15 = 25$. Excess demand at $p = 10$: $D - S = 60 - 10 = 50$.
>
> The point is the method: an unknown price, a condition that the market clears, and a linear equation to solve. The same method, with more unknowns, is what the rest of this book calls computing an equilibrium.

### What finance adds: time and assets

Nothing in the example mentions time, and nothing in it is a financial asset. The Lecture 4 overview says how finance enters: Irving Fisher introduced two crucial ingredients, *time* and *assets*, into the standard economic equilibrium model. Here is the simplest version of why that is still the same kind of problem.

Treat \$1 *next year* as a different good from \$1 *today*. Savers want to hand over money today and receive more next year; borrowers want the reverse. Let $r$ be the interest rate, so that \$1 today is exchanged for $1 + r$ dollars next year. Then $1 + r$ is simply the price of today's money in terms of next year's money, and $r$ is set, like any price, to make the market clear.

> **Worked example 1.2: an interest rate as an equilibrium price**
>
> This is an author-built illustration, not an example from the lecture. Let loans be measured in millions of dollars. Savers supply $S(r) = 100 + 2000\,r$ (they lend more when the rate is higher) and borrowers demand $D(r) = 300 - 3000\,r$ (they borrow less when it is higher).
>
> Setting $S(r) = D(r)$: $100 + 2000\,r = 300 - 3000\,r$, so $5000\,r = 200$ and $r^\ast = 0.04$, or 4%. The loan volume is $S(0.04) = 100 + 80 = 180$ million, and $D(0.04) = 300 - 120 = 180$ million.
>
> Now a bond that pays \$104 for sure next year can be valued. At the equilibrium rate, \$100 today buys \$104 next year, so the bond is worth $104/1.04 = 100$ dollars today. The bond's price was not an extra fact: it follows from the equilibrium price of money across time.

This is the program of Chapters 3 to 5. Later chapters add uncertainty, so that assets pay different amounts in different future states, and then the pricing of those assets is again an equilibrium problem.

### The invisible hand, and why finance needs checking

Lecture 1 also promises to examine the *invisible hand* argument: the claim, going back to Adam Smith and made mathematically precise by Arrow, that free markets do good for the economy. Geanakoplos notes that everybody accepts monopoly and pollution as reasons to regulate, but financial markets have neither, so one might expect free financial markets to work. He says the course will go over the argument and show where something was missing in it. This is why equilibrium theory is not decoration: it is the framework in which "do markets work?" can be asked precisely.

## 1.3 The efficient markets hypothesis

### What the business-school school believed

The lecturer summarizes the business-school view in a few connected claims.

1. Asset prices reflect all the available information.
2. Therefore, to learn whether a company is doing well, you may read its share price instead of its reports; to learn whether a country is doing well, look at its stock market.
3. An ordinary investor can earn returns as good as an expert's, because the experts compete away every advantage and their knowledge is already in the price. In the lecture's picture, a monkey throwing darts at a board does as well as the best experts.
4. Prices therefore move unpredictably.
5. Because prices are efficient, there are algorithms for valuing assets and for deciding whether a financial decision is good. These are the heart of what the business schools taught.

Claim 1 is the **efficient markets hypothesis (EMH)**. The other claims are consequences the lecture draws from it. The lecture also says the hypothesis "has been discredited" by the 2007 to 2009 crisis (that is the Overview's word, and it is the lecturer's judgement), yet insists, as Section 1.5 shows, that the standard theory remains incredibly useful.

### A formal version (beyond the course)

The lecture states the hypothesis in words. To see what "unpredictable" can mean mathematically, here is a minimal formalization, which is an author-built illustration. Let $P_t$ be the price of a share at date $t$ and $d_{t+1}$ the dividend paid at date $t+1$. Let $r$ be the required return per period, taken as a constant. Let $E_t[\,\cdot\,]$ denote the expected value computed by someone who knows everything publicly known at date $t$. Suppose the price is set so that

$$
P_t = \frac{E_t[P_{t+1} + d_{t+1}]}{1 + r}.
$$

In words: today's price is the expected payoff next period (price plus dividend), discounted by one period. Define the **surprise**

$$
\varepsilon_{t+1} = P_{t+1} + d_{t+1} - (1 + r)\,P_t .
$$

This is the amount by which next period's actual payoff differs from what compounding today's price at rate $r$ would give.

> **Theorem 1.1 (surprises cannot be predicted)**
>
> Assume all the expectations involved exist and are finite. If the price satisfies $P_t = E_t[P_{t+1} + d_{t+1}]/(1 + r)$, then $E_t[\varepsilon_{t+1}] = 0$. Consequently, for any quantity $g$ known at date $t$, $E[\,g\,\varepsilon_{t+1}] = 0$: no rule built from date-$t$ information can predict the surprise.

**Proof.** Take $E_t$ of the definition. Because $P_t$ is known at date $t$, $E_t[(1+r)P_t] = (1+r)P_t$. Hence
$$
E_t[\varepsilon_{t+1}] = E_t[P_{t+1} + d_{t+1}] - (1+r)P_t = (1+r)P_t - (1+r)P_t = 0,
$$
where the middle step uses the pricing equation multiplied by $1 + r$. For the second claim, $g$ is known at date $t$, so it can be taken outside $E_t$: $E_t[g\,\varepsilon_{t+1}] = g\,E_t[\varepsilon_{t+1}] = 0$. Taking the ordinary expectation of both sides gives $E[g\,\varepsilon_{t+1}] = 0$. ∎

The theorem is the mathematical content behind the dartboard: if the price already equals the discounted expected payoff, then yesterday's returns, a stock tip, or a chart pattern known today cannot predict the surprise.

> **Worked example 1.3: a price that cannot be beaten**
>
> Let $P_t = 100$, $r = 0.07$ and a certain dividend $d_{t+1} = 2$. The pricing equation requires $E_t[P_{t+1}] + 2 = 107$, so $E_t[P_{t+1}] = 105$. Suppose next period's price is 115 after good news and 95 after bad news, each with probability one half. Check: $0.5 \cdot 115 + 0.5 \cdot 95 = 105$.
>
> The surprises are $115 + 2 - 107 = 10$ after good news and $95 + 2 - 107 = -10$ after bad news. Their average is $0.5 \cdot 10 + 0.5 \cdot (-10) = 0$, as the theorem says. Notice what this does *not* say: the price can fall by 5% (to 95) or rise by 15%. Efficient pricing forbids a *predictable* excess return, not large moves.

### Evidence the lecture shows, and what it does and does not support

The lecture points to several facts. We separate the claims from the arithmetic.

**Prices move randomly.** The efficient-markets economists looked at the change in price every month. As Geanakoplos reports, there are many tests of whether yesterday's move predicts tomorrow's, and the answer is no: the stock market is very hard to predict. At first many argued the changes were normally distributed.

**But extreme moves are too frequent.** A normal distribution assigns tiny probability to large deviations. Let $Z$ be a standard normal variable and consider a monthly move of at least 5 standard deviations downward. Its probability is about $2.87 \times 10^{-7}$, that is, about one month in 3.5 million, which is about 290,000 years of monthly data. A move of 3 standard deviations has probability about $1.35 \times 10^{-3}$, one month in about 741 (roughly 62 years). The lecture's point, attributed to Benoit Mandelbrot, is that the Dow's history contains outliers that a normal random walk would essentially never produce, and that Mandelbrot offered no explanation. The lecturer adds that the theory of collateral and margins does explain such outliers; Chapter 11 returns to this.

**A crash that EMH has to read as news about profits.** The Dow fell from about 14,000 to about 6,500 and then rose about 50% (the lecture's round numbers, read off a chart). Suppose a share is worth the present value of its future profits, in the simplest possible form a perpetuity $P = \pi/r$ paying a constant profit $\pi$ forever, discounted at a constant rate $r$. If $r$ does not change, price is proportional to expected profit, so a fall in the price to $6500/14000 = 0.4643$ of its peak means that investors' expected profits fell to 46.4% of their former level, a drop of 53.6%. Then a rise of 50% from 6,500 gives 9,750, which is $9750/14000 = 0.696$ of the peak: the market must have revised expected profits *up* by 50% in a short time. The lecturer's own summary says profits would have to be seen first as falling by more than half and then as falling by only about a quarter; with the rounded chart numbers above one gets about 30%, the same order of magnitude. The argument is only as good as its assumptions (constant discount rate; price proportional to profit), which is exactly where the later chapters probe.

> **Worked example 1.4: reading a crash through a perpetuity**
>
> A fall from 14,000 to 6,500 is a change of $(6500 - 14000)/14000 = -0.5357$, that is $-53.57\%$. To get back to 14,000 from 6,500 takes a rise of $14000/6500 - 1 = 1.1538$, that is $+115.4\%$. A rise of only 50% reaches $6500 \times 1.5 = 9750$, still $1 - 9750/14000 = 30.4\%$ below the old peak.
>
> On a logarithmic scale, which the lecturer uses for the long histories, equal ratios are equal distances. The fall has $\ln(6500/14000) = -0.7672$ and the later rise has $\ln 1.5 = 0.4055$. Because logs add over successive periods, the net log change is $-0.7672 + 0.4055 = -0.3617$, and $e^{-0.3617} = 0.6964$, matching $9750/14000$.
>
> The asymmetry (a 53.6% fall needs a 115% rise) is why finance prefers log changes; Section 1.7 explains why.

**Prices as warnings.** The lecture also gives EMH full credit. A subprime mortgage index, which the lecturer sets to 100 when nobody expects default, began to collapse around February or March 2007, fell to about 60, and later to about 20, months before the stock market's peak, which the lecture's chart dates at 1 October 2007 (daily-close records put the Dow's high slightly later, on 9 October 2007; the difference does not affect the point). That is a fall of 40% and then 80%. The traders of those securities risk their livelihood on getting the prices right, so the price carried information before anyone in government acted. This is a case where reading prices taught a great deal, just as the efficient-markets school said.

**Another candidate cause.** The S&P 500 data back to 1871, adjusted for inflation and on a log scale, show four cycles of rise and fall, and the lecturer notes that these match the four baby-boom waves of the population. He says explicitly that he is not claiming the demographic theory is correct, only that there may be room in finance for demography and leverage and not only for expectations of profit. Chapter 6 treats demography formally.

> **Warning: what EMH is not**
>
> The hypothesis is not a statement that prices are *right* in some moral or fundamental sense, nor that nobody can make money. The lecturer says of his own hedge fund that it exploited these algorithms and made a lot of money; the claim is that, in an efficient market, public information alone does not reliably yield excess returns. Theorem 1.1 is a statement about expected surprises given an information set and a pricing equation, not a certificate that the pricing equation holds in the real world.

## 1.4 What standard theory answers well

### The problem: questions with a number at the end

The second half of the lecture's opening hour is a list of ten questions. Geanakoplos introduces them to show that "there's a lot" to the standard theory, and he says that you may find many of them hard now but that by the end of the course the answers should be obvious. Notice what they have in common: each ends in one number, a price, a spending level or a bet size. The lecturer says he likes finance for this reason: unlike many social-science questions, where one weighs "on the one hand and on the other", here you must decide what something is worth.

| Question in Lecture 1 | What kind of tool answers it |
|---|---|
| Take \$5 million a year for 20 years or \$40 million now? | present value of a stream of payments |
| A professor on \$150,000 a year, with inflation at 3%, wants level real consumption in work and retirement: how much to spend now? | budget over a lifetime with inflation |
| Yale's endowment fell by about a quarter (nearly \$5 billion of \$23 billion): how much should spending be cut? And was a 15% faculty cut in 1996 the right response to a \$1 billion maintenance backlog? | budgeting for a long-lived institution |
| A bookie takes a 3 to 2 bet on the Yankees; how should he bet at even odds with friends, game by game, so as never to lose? | dynamic hedging, no-arbitrage |
| A deck of 26 red and 26 black cards: win \$1 for black, lose \$1 for red, quit whenever you like. Should you keep picking after a black? | optimal stopping, backward induction |
| A 30-year mortgage at 5.75% or a 15-year at 5.3%? | yield, present value |
| Half of a mortgage pool refinances when rates fall: is the remaining half worth more or less than half the original value? | prepayment, valuation of options |
| A principal guarantee: return my \$100 for sure, yet give me the hedge fund's risky strategy? | replicating a guarantee by trading |
| A start-up with the same expected profit as General Electric: worth more, less, or the same? | risk and covariance |
| Rank stocks by 2010 return; will 2011 give the same, the reverse, or a random order? And is a 15% endowment return better than an 11% hedge-fund return? | testing market efficiency; risk-adjusted performance |

The lecture gives hints for a few of these. For the start-up it says the answer is that the start-up is worth *more* than General Electric, and asks how that can be. For the cards it says you should keep picking even after drawing blacks, and that the answer will be simple halfway through the course. We now do the two questions we are able to do with the tools of this chapter.

### Example: the lottery

Suppose the lottery pays \$5 million at the end of each of the next 20 years, or \$40 million today. (The transcript's wording of the prize is garbled; we use these numbers, which give a headline total of \$100 million.) The two options are not comparable until money at different dates is converted to a common date. If you can safely earn a rate $r$ per year, then \$1 paid $t$ years from now is worth $1/(1+r)^t$ dollars today, since that is the amount which, invested today, grows to \$1. Let $a$ be the annual payment in millions. Today's value of the stream is

$$
PV = \sum_{t=1}^{20} \frac{a}{(1+r)^t}.
$$

This is a geometric sum. Write $x = 1/(1+r)$. Then $PV = a(x + x^2 + \cdots + x^{20})$. Multiply by $x$ to get $x\,PV = a(x^2 + \cdots + x^{21})$ and subtract: $PV(1 - x) = a(x - x^{21})$, so $PV = a\,x(1 - x^{20})/(1 - x)$. Because $1 - x = r/(1+r)$, we have $x/(1-x) = 1/r$, and

$$
PV = a\,\frac{1 - (1+r)^{-20}}{r}.
$$

> **Worked example 1.5: lump sum or annuity?**
>
> With $a = 5$ and $r = 0.05$: $(1.05)^{-20} = 0.37689$, so $PV = 5 \cdot (1 - 0.37689)/0.05 = 62.31$ million. That exceeds the \$40 million lump sum, so the stream is worth more. At $r = 0.03$ the stream is worth 74.39 million, at $r = 0.08$ it is worth 49.09 million. The break-even rate, where $PV = 40$, is $r \approx 0.1093$, about 10.9% per year.
>
> Reading: take the lump sum only if you can reliably earn more than about 10.9% a year, or if you value the early money for another reason. The lecture's question has a number as its answer, but the number depends on $r$, which is itself an equilibrium price (Worked example 1.2).

### Example: a deck of cards (beyond the course)

The lecture says the card game is easy halfway through the course; Chapter 8 develops the method, **backward induction**. Here is a preview so you can see that the "paradox" has a precise answer. Let $V(b, r)$ be the expected winnings from playing optimally with $b$ black and $r$ red cards left. You may quit, which is worth $0$, or draw. A draw is black with probability $b/(b+r)$, giving $+1$ and leaving $V(b-1, r)$ afterwards, and red with probability $r/(b+r)$, giving $-1$ and leaving $V(b, r-1)$. Thus

$$
V(b, r) = \max\Big\{0,\; \frac{b}{b+r}\big(1 + V(b-1, r)\big) + \frac{r}{b+r}\big(-1 + V(b, r-1)\big)\Big\}.
$$

Start from the end of the deck, where no choice remains, and work backwards. For one black and one red card: drawing the red card first leaves $V(1, 0) = 1$ (you will then take the last black card), and drawing the black first leaves $V(0, 1) = 0$ (you will quit before the last red). So $V(1,1) = \max\{0,\ \tfrac12(1 + 0) + \tfrac12(-1 + 1)\} = \tfrac12$.

That is positive although the single first draw is fair. The quit option is what is worth something: you collect the good outcomes and escape the bad ones. For the real deck the recursion gives $V(26, 26) = 2.62$ dollars. After one black card the deck has 25 black and 26 red, so a single draw has expected value $25/51 - 26/51 = -1/51$, which is negative, yet continuing is worth $+1.93$ dollars because of the option to quit later. The recursion also says to keep drawing while the opening run of blacks has length $k = 0, 1, \ldots, 5$ and to stop once six blacks in a row have come; with a red in the mix the stopping point differs. So the lecture's remark that you keep picking after a black is right, but, by this computation, you do not keep picking through *every* run of blacks. The computation for every state is exactly what Chapter 8 teaches.

### What these examples have in common

None of them requires a belief that prices are mysterious or irrational. In each case something is priced by consistency with other prices: a lump sum against a stream through the interest rate; a bet against a hedge made of other bets; an option to quit against the cards you may or may not draw. That is the **no-arbitrage** idea, introduced in the course as the heart of the standard theory: the lecturer divides the course into the standard no-arbitrage financial theory, the mortgage market and the leverage cycle, the mathematics of the invisible hand, and Social Security. The reason these questions are answered *well* by the theory is that they lean only on prices being consistent, not on any detailed model of people's minds.

## 1.5 Collateral, leverage and the critique of the standard theory

### The two missing ingredients

After praising the standard theory, Geanakoplos states what, in his view, it leaves out. Taking the theory on its own mathematical terms, without importing psychology, he finds two omissions.

1. **Incomplete markets.** The standard theory implicitly assumes that you can buy insurance against everything, the assumption called *complete markets*. In reality you cannot.
2. **Collateral.** Almost no economics textbook mentions collateral or leverage. Yet if you borrow money you must convince the lender you will repay, and collateral, an asset the lender may seize, is the most convincing way.

Robert Shiller's critique, by contrast, is that the efficient-markets economists left out psychology: fads, rumours and narratives. The lecturer is sympathetic ("there's something to psychology") but distrusts it a little because "it can be anything". His own alternative is non-psychological: a theory built on incomplete markets and leverage.

### Definitions and notation

Take one asset bought partly with borrowed money, today.

- $P$: the price of the asset (say a house) in dollars.
- $B$: the amount borrowed, with the asset as collateral.
- $E = P - B$: the buyer's own cash, the *down payment* or *equity*.
- $m = E/P$: the **margin** (the down-payment fraction). The loan-to-value ratio is $B/P = 1 - m$.
- $L = P/E$: the **leverage**, the number of dollars of asset held per dollar of own cash.

Immediately, $L = P/E = 1/m$. A 20% down payment gives $L = 5$. The lecture's own examples: put \$10 down on a \$100 asset and you are leveraged 10 to 1; put \$3 down and you are leveraged 33 to 1 (exactly $100/3 = 33.3$). The word is a lever: a small cash push controls a large asset.

### Why leverage matters: gains, losses and wipe-out

Suppose the price changes by a fraction $x$ (for $x = -0.05$, a 5% fall) and the loan balance stays $B$ (we ignore interest for the moment). The new equity is $E' = P(1 + x) - B = E + Px$. The return on the buyer's cash is therefore

$$
\frac{E' - E}{E} = \frac{Px}{E} = L\,x.
$$

So the **return on equity is leverage times the return on the asset**. Equity is wiped out when $E' = 0$, that is, $E + Px = 0$, so $x = -E/P = -m$: a fall equal to the margin destroys all the buyer's cash.

> **Worked example 1.6: three buyers, one price fall**
>
> A house costs \$100,000. Alice puts down 20% (\$20,000, $L = 5$), Ben 10% (\$10,000, $L = 10$) and Cara 3% (\$3,000, $L = 33.3$). The price falls 4%, to \$96,000.
>
> Alice's equity becomes $96{,}000 - 80{,}000 = 16{,}000$, a return of $-20\%$ ($= 5 \times -4\%$). Ben's becomes $96{,}000 - 90{,}000 = 6{,}000$, a return of $-40\%$. Cara owes \$97,000 on a house worth \$96,000: her equity is $-1{,}000$, a return of $-133\%$, and she is *underwater*. (The $-133\%$ is the return if she must repay the loan in full. If the loan is secured only by the house, she can walk away and lose just her \$3,000, a return of $-100\%$, leaving the lender to absorb the \$1,000 shortfall. Either way she is wiped out.)
>
> The same 4% move is a manageable loss for Alice and total ruin for Cara. Any price fall larger than $m$ puts a buyer underwater, which is why the margin determines how much of a price fall the system can absorb.

<!-- visual:f1-1 -->

The figure plots leverage $L = 1/m$ against the margin $m$ and, below it, the equity left after a 4% price fall. Notice how steeply the curve rises as the margin shrinks toward zero: going from 20% to 10% doubles the leverage, going from 10% to 3% more than triples it. Notice also that every buyer whose margin is below 4% lies below zero in the lower panel.

### The margin call

Leverage is not only chosen at purchase. Lenders can change margins later. Geanakoplos describes a margin call in 1998 at his hedge fund: lenders said the collateral no longer covered the loan, he argued that they had promised not to change the margins for six months, and they called anyway. The fund survived. The mechanics are a simple calculation.

> **Worked example 1.7: a margin call forces a sale**
>
> A fund holds assets worth 100 financed by a loan of 90 and own equity 10, so the margin is $10/100 = 10\%$ and $L = 10$. The lender raises the required margin to 20% without any change in the asset's price. The fund has no spare cash. It sells assets of value $X$ at the current price and uses the proceeds to repay the loan. Afterwards it holds $100 - X$ with a loan of $90 - X$, and the new margin rule demands loan $\le 80\%$ of assets:
>
> The condition is $90 - X \le 0.8\,(100 - X) = 80 - 0.8\,X$.
>
> Rearranging, $10 \le 0.2\,X$, so $X \ge 50$. The fund must sell *half its assets*. Check: after selling 50, assets are 50, loan is 40, equity is still 10, margin $= 10/50 = 20\%$, leverage 5.
>
> The price of the asset did not change, and nobody's beliefs about its profits changed. A change in the margin alone forced a fire sale of half the position. If many leveraged holders face the same call, they sell together, into the same weak market. That is the engine of the leverage cycle.

### The lecture's evidence

Geanakoplos shows several charts. We report what he says about them, and nothing more than he says.

**Housing.** Shiller's index, built from sale prices that towns must record, was roughly stable through the 1980s and began rising steeply around the year 2000. Shiller calls this irrational exuberance. The "finance people", the lecturer says, would reply that mortgage rates had fallen, so the present value of paying for a house had fallen; he does not dispute that falling rates are a reason for prices to rise, but notes that rates kept falling and still the market crashed. He then plots the Shiller index (inverted) against the down payment required on non-agency loans. From 2000 onward the down payment fell, and fell, to 3%. At the peak of the housing cycle lenders began asking for more cash down again, and prices turned.

**Securities.** For the toxic mortgage securities, he says, buyers used to put down about 5% and now have to put down about 70% on average; between 2007 and 2009 the margins spike up as prices collapse. A leverage of $1/0.05 = 20$ falls to $1/0.70 = 1.43$. His conclusion: the margins are "a crucial determinant of the price", and not only irrational exuberance.

> **Worked example 1.8: the interest-rate story, and why it is not enough**
>
> A simplified version of the finance argument: a house yields a rent of 1 per year forever, so its present value is $1/r$. If the mortgage rate falls from $r = 8\%$ to $r = 6\%$, the value rises from $1/0.08 = 12.5$ to $1/0.06 = 16.67$, a rise of 33.3%. So falling rates can push prices up sharply, as the lecture's finance people say.
>
> But for a crash we need a force that *reverses* the effect. If rates keep falling, the interest-rate story predicts prices continuing to rise. A tightening of margins from, say, 3% to 20% does reverse it, because the buyer must find much more cash. The lecturer's claim is that the two ingredients together, not one alone, fit the facts.

### A toy model of price and margin (beyond the course)

This is an author-built illustration of how a margin can set a price. It is not the model of Lecture 25 or 26 (Chapter 11), which makes collateral and default endogenous. Suppose there are $S = 100$ units of an asset. A group of optimistic buyers, who value each unit at $v = 1$, have total cash $W = 10$ and may borrow against the asset up to the point where their cash is a fraction $m$ of the purchase. Other buyers value each unit at only $0.4$ but have unlimited cash. The optimists can spend at most $W/m$ in total on the asset (cash $W$ is the fraction $m$ of that), so they can bid at most $p = W/(mS)$ per unit. The price cannot exceed their valuation 1, and cannot fall below 0.4, since the other buyers will buy at that price. Hence

$$
p(m) = \max\Big\{0.4,\ \min\Big\{1,\ \frac{W}{mS}\Big\}\Big\}, \qquad W = 10,\ S = 100.
$$

> **Worked example 1.9: margin sets the price**
>
> Here $W/S = 0.1$, so $p(m) = \max\{0.4, \min\{1, 0.1/m\}\}$. At $m = 0.05$: $0.1/0.05 = 2$, capped at 1: $p = 1$. At $m = 0.10$: $p = 1$. At $m = 0.20$: $p = 0.5$. At $m = 0.25$: $p = 0.4$. At $m = 0.5$ or $0.7$: $p = 0.4$ (the floor).
>
> The optimists' valuation never changed, yet the price fell from 1 to 0.4, a drop of 60%, just because the margin rose from 10% to 25% or more. The model exaggerates and leaves out defaults, other lenders and feedback, but it shows the mechanism: a price can be set by how much cash backs the buyers, not just by what the asset is worth to them.

<!-- visual:i1-1 -->

Play with the model above. Move the margin slider and watch two things: the price (the line) and the number of units held by the optimists (their share of the asset). Notice the flat region on the left, where optimists can afford everything, and the flat floor on the right, where the optimists' borrowing capacity is too small to buy all the units at any price above the second group's valuation 0.4, so the price sits at that floor and the optimists hold only part of the asset.

### What the critique does and does not say

> **Warning: not a rejection of standard theory**
>
> Geanakoplos is explicit: he helped found a hedge fund that has used standard-theory algorithms for fifteen years, he teaches them, and he thinks the standard theory is incredibly useful. His claim is that it must be supplemented by a richer theory. He also says he is aware his own theory may turn out not to be right, though more people seem to think there is something to it. We follow that attitude: the standard theory first, the leverage critique second, and both held to the evidence.

## 1.6 The class experiment: when efficient pricing works

### The setup

Lecture 1 ends with an experiment, which gives a concrete case where the efficient-markets picture works surprisingly well. Sixteen volunteers are split into eight sellers and eight buyers. Each has a card with a private number. A seller's number is the least she will accept for her football ticket; a buyer's number is the most he will pay. Nobody knows anyone else's number. For two minutes they shout offers in public, and deals are reported when made. Geanakoplos expects that, from this apparent chaos, "the market is going to discover what everybody thinks it's worth".

The terms we need:

- A **reservation value** is a private number that marks the edge of what a trader is willing to do: a buyer with value $v$ gains $v - p$ by buying at price $p$ (and would refuse if $p > v$); a seller with cost $c$ gains $p - c$ by selling.
- **Demand** at price $p$ is the number of buyers with $v \ge p$. **Supply** at price $p$ is the number of sellers with $c \le p$.
- A price is a **market-clearing price** when demand equals supply.
- The **gains from trade** of an outcome are the sum over trades of (buyer's value minus seller's cost).

### What happened in the lecture

According to the transcript, only five of the sixteen people traded. The prices were between 20 and 25 (the lecturer reads five deals: 20, 20, 20, 22 and 25), while he says that theory suggests a price around 25. The five sellers who sold were the five with the lowest costs; four of the five buyers were among the five highest values (44, 40, 36, 30), while the buyer with value 26 did not buy and the buyer with value 20 did instead. This is the one "mistake": the buyer with value 20 paid 20 and gained nothing, taking a trade that should have gone to the 26. The lecturer's reading: with no training, the group gathered information that was spread over the room, identified who valued the tickets most, and put tickets in those hands in two minutes. He also notes that the theory's picture is "as if" a demand curve met a supply curve at one price that everyone somehow knew.

### The same model with our numbers (author-built)

The transcript does not give the full list of numbers, so here is an original market in the same style. Buyer values: 46, 41, 37, 33, 28, 24, 19, 15. Seller costs: 8, 12, 17, 21, 26, 31, 35, 42.

For each price $p$ count demand and supply:

| Price $p$ | Demand $\#\{v \ge p\}$ | Supply $\#\{c \le p\}$ | Result |
|---|---|---|---|
| 20 | 6 | 3 | excess demand, price rises |
| 25 | 5 | 4 | excess demand, price rises |
| 26 | 5 | 5 | clears |
| 27 | 5 | 5 | clears |
| 28 | 5 | 5 | clears |
| 29 | 4 | 5 | excess supply, price falls |
| 32 | 4 | 6 | excess supply |

The price may be any number from 26 to 28 and exactly five trades take place: the five highest-valued buyers (46, 41, 37, 33, 28) buy from the five lowest-cost sellers (8, 12, 17, 21, 26). The sixth pair would be a buyer at 24 and a seller at 31, who cannot trade since $24 < 31$. The gains from trade are
$$
(46 + 41 + 37 + 33 + 28) - (8 + 12 + 17 + 21 + 26) = 185 - 84 = 101.
$$
This is the largest total any set of trades can achieve. Reason: a set of $k$ trades has total gain equal to the sum of the $k$ buyers' values minus the sum of the $k$ sellers' costs, which is at most the sum of the $k$ highest values minus the sum of the $k$ lowest costs. Pairing the $j$-th highest value with the $j$-th lowest cost gives the differences $38, 29, 20, 12, 2$, and then $24 - 31 < 0$ and every later difference is negative, so adding a sixth or later pair can only lower the total.

> **Worked example 1.10: the cost of the lecture's "mistake"**
>
> Suppose the trader with value 24 buys instead of the one with value 28 (a similar slip to the lecture's 20 for 26), with the same five sellers. (This is feasible when trades happen at different prices: for instance the seller with cost 21 sells to the value-24 buyer at 23, and the seller with cost 26 sells to the value-33 buyer at 30.) The gains become $185 - 28 + 24 - 84 = 97$. Efficiency is $97/101 = 96.0\%$. Four of the five buyers were right and the market still delivered 96% of the available gains.

The staircase figure below draws demand (buyers' values sorted from highest to lowest) and supply (sellers' costs sorted from lowest to highest) for this market. Look for the horizontal band where the two staircases overlap; its height is the clearing range, and the shaded area between the two staircases, to the left of the crossing, is the gains from trade.

<!-- visual:f1-2 -->

<!-- visual:i1-2 -->

In the interactive, set a price and watch demand and supply. Notice that at any price from 26 to 28 the two counts agree, and the best-case gains from trade peak at 101. Away from that range the volume of trade shrinks, because at too low a price the sellers refuse and at too high a price the buyers do.

### What this does and does not show

The experiment is an example of the information-aggregation power that the efficient-markets school claimed, and it is the lecturer's reason for ending the hour on it. But it is a single classroom market with no leverage: nobody borrowed against a ticket. The lecturer says he will come back to the parable at the start of the next class. Do not read it as evidence that every market always aggregates information correctly. It illustrates the information-aggregation idea behind the efficient markets hypothesis, in a setting where the assumptions are close to true; it is not a test of Theorem 1.1, which concerns expected surprises over time.

## 1.7 The mathematics you need

The course page states the requirements: arithmetic (the distributive law, which it calls the basis of double-entry bookkeeping), two or three simultaneous linear equations, the derivatives of three elementary functions, and logarithms and exponentials because of continuous compounding. In the lecture Geanakoplos adds probability-weighted averages, and says that Excel will be used. Here is each requirement with a short derivation, because Chapters 2 to 5 will use them in every section.

### Simultaneous linear equations

An *equilibrium* is a solution of simultaneous equations (Section 1.2). The course page's own example is $x + y = 10$ and $x - y = 4$. Add the two equations: $2x = 14$, so $x = 7$, and then $y = 3$. Check: $7 + 3 = 10$ and $7 - 3 = 4$. Adding is legal because we are adding equal quantities to equal quantities.

For three unknowns use the same idea, one unknown at a time. Take $x + y + z = 12$, $x - y = 2$, $z - y = 1$. From the second equation $x = y + 2$, from the third $z = y + 1$. Substitute into the first: $(y + 2) + y + (y + 1) = 12$, so $3y = 9$ and $y = 3$, giving $x = 5$ and $z = 4$. Check: $5 + 3 + 4 = 12$, $5 - 3 = 2$, $4 - 3 = 1$.

### Derivatives of $x^n$, $\ln x$ and $e^{ax}$

The derivative $f'(x)$ is the slope of the graph, defined as the limit of $[f(x + h) - f(x)]/h$ as $h \to 0$. Three rules cover almost everything in this book.

**Powers.** For $f(x) = x^2$: $[(x+h)^2 - x^2]/h = (2xh + h^2)/h = 2x + h \to 2x$. In general, $\dfrac{d}{dx}x^n = n x^{n-1}$ (for positive whole $n$ this follows by expanding $(x+h)^n$ with the binomial theorem; only the term $n x^{n-1}h$ survives division by $h$ in the limit). The lecture's example: the derivative of $3x - 4x^2$ is $3 - 8x$, since the derivative of a sum is the sum of derivatives and constants factor out. At $x = 2$ the slope is $3 - 16 = -13$. Numerical sanity check: $f(2) = 6 - 16 = -10$ and $f(2.001) = 6.003 - 16.016004 = -10.013004$, so the difference quotient is $-13.004$.

**Exponentials.** The number $e \approx 2.71828$ is chosen so that $\dfrac{d}{dx}e^{x} = e^{x}$. By the chain rule (the outer function $e^{u}$ has slope $e^{u}$, and the inner function $u = ax$ has slope $a$, so the slopes multiply), $\dfrac{d}{dx}e^{ax} = a\,e^{ax}$.

**Logarithms.** The natural logarithm $\ln$ is the inverse of $\exp$: $y = \ln x$ means $x = e^{y}$. Differentiate $x = e^{y}$ with respect to $y$: $dx/dy = e^{y} = x$. The derivative of the inverse is the reciprocal, so $dy/dx = 1/x$. Sanity check: $\ln(1.01) = 0.00995$, so the slope of $\ln$ between 1 and 1.01 is $0.995$, close to $1/1 = 1$.

Why does finance care? The derivative of utility is *marginal utility* (the lecture says "taking a derivative, that's marginal utility"). The function $\ln x$ has derivative $1/x$, which falls as $x$ grows: each extra dollar is worth less to a richer person. The lecturer says that a function whose slope falls, a concave function, is risk aversion; Chapter 10 makes that precise.

### Compound interest and the number $e$

Invest 1 at annual rate $r$ and credit interest $n$ times a year at $r/n$ each time. After one year you hold $(1 + r/n)^n$. For $r = 0.06$: with $n = 1$ the amount is $1.06$; $n = 12$ gives $1.061678$; $n = 365$ gives $1.061831$; and as $n \to \infty$ it approaches $e^{0.06} = 1.061837$. This limit is **continuous compounding**: $1$ grows to $e^{rt}$ after $t$ years. The lecturer's remark that logarithms and exponentials "were discovered by bankers" is about exactly this.

Two uses return throughout the book. First, if a quantity grows continuously at rate $r$ it doubles when $e^{rt} = 2$, so $t = \ln 2 / r$; at 6% that is $0.6931/0.06 = 11.55$ years. Second, **log returns add**: if the price goes from $P_0$ to $P_1$ to $P_2$, then $\ln(P_2/P_0) = \ln(P_1/P_0) + \ln(P_2/P_1)$. This is why the lecturer shows stock prices on a log scale: equal vertical distances mean equal percentage changes, and a fall by half and a rise by double cancel exactly (Worked example 1.4).

### Probability-weighted averages

When an asset's payoff depends on a future event, the expected value is the sum of each payoff times its probability. In Worked example 1.3 the expected next price was $0.5 \times 115 + 0.5 \times 95 = 105$. A *function* in the lecturer's words is a "contingent plan": it tells you what to do in each possible state.

## 1.8 Exercises

1. **(Concept)** Which of the following does the efficient markets hypothesis, as stated in Lecture 1, imply? (a) Share prices are always equal to the true long-run value of the firm. (b) Yesterday's price change cannot be used to predict tomorrow's. (c) An ordinary investor can expect to do about as well as an expert. (d) Prices never fall by more than 5% in a month. Say why for each.
2. **(Computation)** Demand is $D(p) = 120 - 4p$ and supply is $S(p) = -20 + 3p$. Find the equilibrium price and quantity, and the excess supply at $p = 25$.
3. **(Computation)** Find the leverage for down payments of 25%, 10%, 5% and 3% on a \$200,000 house, and the size of the price fall that wipes out the buyer's equity in each case.
4. **(Computation)** A buyer pays 100 for an asset with equity 10 and a loan of 90 at an interest rate of 5% per year. After a year the price is 104. Compute the buyer's return on equity. Compare with the return of an unlevered buyer who paid 100 in cash.
5. **(Application)** A fund holds assets of 200 with a loan of 180. (a) The lender raises the margin requirement to 25% with no change in price. How much must the fund sell, given no spare cash? (b) Suppose the forced sales happen at prices 10% below the previous price, and the remaining assets are valued at the same lower price. Show the fund cannot meet the new margin without selling everything.
6. **(Computation)** A share index falls from 1500 to 700 and then rises 50%. Treat the index as proportional to expected profit at a constant discount rate. Find the percentage fall in expected profit implied by the fall, the index after the 50% rise, and the percentage of the original profit that the rise implies.
7. **(Computation)** Find the present value of \$5 million a year for 20 years at 4% and at 6%. Which of the lump sums \$40 million or \$60 million would you take against each?
8. **(Proof)** Let $\varepsilon_{t+1} = P_{t+1} + d_{t+1} - (1+r)P_t$ and suppose $P_s = E_s[P_{s+1} + d_{s+1}]/(1+r)$ for every date $s$. Assuming all the expectations involved exist and are finite (for example, finite second moments), prove that $E[\varepsilon_{t+1}\,\varepsilon_{t+2}] = 0$. You may use the facts that $E_t$ of something known at date $t$ is that thing, and that $E[E_{t+1}[X]] = E[X]$.
9. **(Proof)** For an asset with price $P$, loan $B$ and equity $E = P - B > 0$, prove that if the price changes by the fraction $x$ and $B$ is fixed, the return on equity is $(P/E)\,x$. Then show that if the buyer owes interest at rate $i$ on the loan, the return on equity becomes $L x - (L - 1) i$, where $L = P/E$.
10. **(Computation)** Buyer values are 40, 34, 28, 22, 16 and seller costs are 12, 18, 24, 30, 36. Find the market-clearing prices, the number of trades and the gains from trade. What is the efficiency if the buyer with value 22 buys instead of the buyer with 28?
11. **(Application)** Savers lend $S(r) = 80 + 2500\,r$ and borrowers demand $D(r) = 330 - 2500\,r$ (millions of dollars). Find the equilibrium rate and volume. What is a one-year bond paying 210 worth today? If borrowers' demand falls by 20 at every rate, what is the new rate?
12. **(Computation)** Under a normal distribution, what is the probability of a monthly fall of at least 4 standard deviations? How many years of monthly data would you expect to need before seeing one?
13. **(Application)** A buyer puts 3% down on a \$300,000 house. Find the loan, the leverage and the equity after a 5% price fall. Explain why the lender's collateral no longer covers the loan.
14. **(Computation)** For the card game of Section 1.4, compute $V(2, 1)$ and $V(1, 2)$ by hand with the recursion, given $V(1,1) = 1/2$ and $V(0,1) = 0$, $V(1,0) = 1$, $V(2,0) = 2$, $V(0,2) = 0$. Compare $V(1,2)$ with the expected value of a single draw.
15. **(Computation)** (a) Differentiate $f(x) = 5x^3 - 2\ln x + e^{0.5x}$ and evaluate $f'(2)$. (b) Solve $2x + y = 11$, $x - 3y = -5$. (c) Find the value after 10 years of 1000 invested at 5% compounded annually and continuously, and the doubling time under continuous compounding.
16. **(Concept)** The housing boom and bust had two proposed explanations in the lecture: falling interest rates and rising and then falling leverage. What observation about the crash is hard for the first explanation, and what is the mechanism of the second? Does the lecturer claim the first is wrong?

### Solutions

> **Solution 1.1**
>
> (a) No. The hypothesis says prices reflect available information; it does not say they equal a "true" value, and Theorem 1.1 only restricts expected surprises. (b) Yes: this is the unpredictability the lecture reports from the tests it describes (strictly, what cannot be predicted is the surprise, the return beyond the required return $r$; Theorem 1.1). (c) Yes: the lecture says experts compete away every advantage, so an ordinary investor can do as well. (d) No. Efficient pricing forbids *predictable* excess returns, not large moves; Worked example 1.3 has a 15% rise or a 5% fall.

> **Solution 1.2**
>
> $120 - 4p = -20 + 3p$ gives $140 = 7p$, so $p = 20$. Quantity: $D(20) = 120 - 80 = 40$ and $S(20) = -20 + 60 = 40$. At $p = 25$: $D = 120 - 100 = 20$, $S = -20 + 75 = 55$, excess supply $55 - 20 = 35$.

> **Solution 1.3**
>
> $L = 1/m$. At 25%: $L = 4$; 10%: $L = 10$; 5%: $L = 20$; 3%: $L = 33.33$. The equity-wiping fall is $m$ itself (Section 1.5): 25%, 10%, 5% and 3%. In dollars on \$200,000: \$50,000, \$20,000, \$10,000 and \$6,000 of price fall.

> **Solution 1.4**
>
> The loan accrues interest $0.05 \times 90 = 4.5$, so the buyer owes $94.5$. The asset is worth 104, so equity is $104 - 94.5 = 9.5$. Return on equity $= 9.5/10 - 1 = -5\%$. The unlevered buyer's return is $104/100 - 1 = +4\%$. Leverage turned a 4% gain into a 5% loss because the asset's return was below the 5% cost of borrowing.

> **Solution 1.5**
>
> (a) Selling $X$ leaves assets $200 - X$ and loan $180 - X$. The margin rule is loan $\le 0.75 \times$ assets: $180 - X \le 150 - 0.75X$, so $30 \le 0.25X$ and $X \ge 120$. Check: assets 80, loan 60, equity 20, margin 25%. The fund sells 60% of its assets.
>
> (b) Sales at 0.9 of the old price raise $0.9X$, so the loan becomes $180 - 0.9X$, and the remaining assets are valued at $0.9(200 - X)$. The rule requires $180 - 0.9X \le 0.75 \times 0.9\,(200 - X) = 135 - 0.675X$, so $45 \le 0.225X$ and $X \ge 200$. All the assets must be sold: proceeds $0.9 \times 200 = 180$ exactly repay the loan, and the fund's equity is zero.

> **Solution 1.6**
>
> The fall is $(700 - 1500)/1500 = -53.3\%$. At a constant discount rate, price is proportional to expected profit, so expected profit fell by 53.3% as well. A 50% rise gives $700 \times 1.5 = 1050$. That is $1050/1500 = 70\%$ of the original level, so the implied profit is 30% below the original.

> **Solution 1.7**
>
> At 4%: $PV = 5\,(1 - 1.04^{-20})/0.04 = 67.95$ million. At 6%: $PV = 5\,(1 - 1.06^{-20})/0.06 = 57.35$ million. Against \$40 million, the stream wins at both rates. Against \$60 million, the stream wins at 4% (67.95 > 60) and the lump sum wins at 6% (57.35 < 60).

> **Solution 1.8**
>
> $\varepsilon_{t+1}$ depends on the prices and dividends through date $t+1$, so it is known at date $t+1$. Then
> $E_{t+1}[\varepsilon_{t+1}\,\varepsilon_{t+2}] = \varepsilon_{t+1}\,E_{t+1}[\varepsilon_{t+2}]$, because $\varepsilon_{t+1}$ is known at $t+1$. The assumption at $s = t+1$ gives $E_{t+1}[\varepsilon_{t+2}] = E_{t+1}[P_{t+2} + d_{t+2}] - (1+r)P_{t+1} = 0$, exactly as in the proof of Theorem 1.1. So $E_{t+1}[\varepsilon_{t+1}\,\varepsilon_{t+2}] = 0$. Taking the ordinary expectation and using $E[E_{t+1}[X]] = E[X]$ gives $E[\varepsilon_{t+1}\,\varepsilon_{t+2}] = 0$. Surprises on successive dates are uncorrelated.

> **Solution 1.9**
>
> New equity is $P(1+x) - B = E + Px$. The return is $(E + Px - E)/E = Px/E = L x$ with $L = P/E$. With interest, the loan balance is $B(1 + i)$ and new equity is $P(1+x) - B(1+i) = E + Px - Bi$. The return is $(Px - Bi)/E = Lx - (B/E)\,i$. Since $B = P - E$, $B/E = L - 1$, so the return is $Lx - (L-1)\,i$. Check with Exercise 4: $L = 10$, $x = 0.04$, $i = 0.05$: $0.40 - 9 \times 0.05 = -0.05$.

> **Solution 1.10**
>
> Demand and supply: at $p = 24$ buyers with $v \ge 24$ are 40, 34, 28 (three) and sellers with $c \le 24$ are 12, 18, 24 (three). At $p = 23$ supply is 2, at $p = 29$ demand is 2. So the clearing prices are $24 \le p \le 28$ with three trades. Gains: $(40 + 34 + 28) - (12 + 18 + 24) = 102 - 54 = 48$. The next pair, 22 against 30, cannot trade. If the buyer with 22 replaces the one with 28: $(40 + 34 + 22) - 54 = 42$, efficiency $42/48 = 87.5\%$. (Feasible at unequal prices: the value-22 buyer deals with the cost-12 seller at 20, the cost-24 seller sells to a higher-value buyer at 30.)

> **Solution 1.11**
>
> $80 + 2500r = 330 - 2500r$ gives $5000r = 250$, so $r = 0.05$. Volume: $S = 80 + 125 = 205$, $D = 330 - 125 = 205$. The bond is worth $210/1.05 = 200$. If demand falls by 20, $D = 310 - 2500r$: $80 + 2500r = 310 - 2500r$, $5000r = 230$, $r = 0.046$, that is 4.6%.

> **Solution 1.12**
>
> The one-sided probability is $P(Z \le -4) = 3.167 \times 10^{-5}$. The expected waiting time is $1/(3.167 \times 10^{-5}) = 31{,}574$ months, which is $31574/12 = 2631$ years.

> **Solution 1.13**
>
> Down payment $0.03 \times 300{,}000 = 9{,}000$, loan $291{,}000$, leverage $300/9 = 33.3$. After a 5% fall the house is worth $285{,}000$, less than the loan, so equity is $285{,}000 - 291{,}000 = -6{,}000$. The collateral covers only $285/291 = 97.9\%$ of the loan, so the lender is not fully protected. The fall needed to cause this was only 3%, the margin.

> **Solution 1.14**
>
> $V(2,1) = \max\{0,\ \tfrac23(1 + V(1,1)) + \tfrac13(-1 + V(2,0))\} = \tfrac23 \cdot \tfrac32 + \tfrac13 \cdot 1 = 1 + \tfrac13 = \tfrac43$. $V(1,2) = \max\{0,\ \tfrac13(1 + V(0,2)) + \tfrac23(-1 + V(1,1))\} = \tfrac13 \cdot 1 + \tfrac23 \cdot (-\tfrac12) = \tfrac13 - \tfrac13 = 0$. A single draw from 1 black and 2 red has expected value $1/3 - 2/3 = -1/3$, but the game with the quit option is worth $0$ rather than $-1/3$: you simply do not play. In $V(2,1)$ a single draw has expected value $2/3 - 1/3 = 1/3$, and the option raises that to $4/3$.

> **Solution 1.15**
>
> (a) $f'(x) = 15x^2 - 2/x + 0.5\,e^{0.5x}$. At $x = 2$: $60 - 1 + 0.5e = 59 + 1.35914 = 60.359$. (b) From the first equation $y = 11 - 2x$. Substitute: $x - 3(11 - 2x) = -5$, so $7x = 28$, $x = 4$, $y = 3$. Check: $8 + 3 = 11$, $4 - 9 = -5$. (c) Annually: $1000 \times 1.05^{10} = 1628.89$. Continuously: $1000\,e^{0.5} = 1648.72$. Doubling time: $\ln 2/0.05 = 13.86$ years.

> **Solution 1.16**
>
> The interest-rate explanation says prices rise because the present value of housing falls when rates fall. But rates kept falling while prices crashed, so that explanation alone does not predict the reversal. The leverage explanation says down payments fell towards 3% as prices rose, so more people could buy; when lenders demanded more cash down again, prices turned. The lecturer does not say the interest-rate story is wrong: he reports the finance people's argument without disputing that falling rates push prices up, but says it cannot explain the crash, and he gives psychology partial credit as well.

## 1.9 Summary

Financial theory is, in this course, a part of economic equilibrium theory: prices, including interest rates and asset prices, are the solution of simultaneous equations that make plans consistent, and the new ingredients finance adds are time and assets (Fisher). The standard theory, built in business schools, rests on the efficient markets hypothesis: prices reflect available information, so surprises cannot be predicted. It answers questions with a number at the end through consistency of prices, and the classroom market shows that it can work well. But the lecturer argues that the theory omits incomplete markets and collateral. Leverage, $L = 1/m$, magnifies returns by $L$, can wipe out equity when prices fall by $m$, and under margin calls forces simultaneous sales.

- Equilibrium is a price list at which all plans are simultaneously feasible; solving it is solving equations.
- If $P_t = E_t[P_{t+1} + d_{t+1}]/(1+r)$ then the surprise has expectation zero and surprises are uncorrelated through time.
- $L = P/E = 1/m$ and return on equity is $L\,x - (L-1)\,i$ with interest.
- A margin call from $m$ to $m'$ on a fund with no spare cash forces the sale of the fraction $(m' - m)/m'$ of its assets: from 10% to 20% that is one half, from 10% to 25% it is three fifths.
- The standard theory is useful; the critique supplements it.

## Sources

- Open Yale Courses, ECON 251 *Financial Theory* (John Geanakoplos, Fall 2009). Course page and syllabus: https://oyc.yale.edu/economics/econ-251
- Lecture 1, "Why Finance?": https://oyc.yale.edu/economics/econ-251/lecture-1. All claims about what the lecturer said, the ten questions, the charts, the class experiment and the mathematical requirements come from this lecture's transcript and the course page.
- Lecture 4 overview (Fisher's introduction of time and assets): https://oyc.yale.edu/economics/econ-251/lecture-4
- Supplementary and author-created (not from the course): the formalization in Theorem 1.1, the toy margin model of Worked example 1.9, the market numbers in Section 1.6, the card-game recursion in Section 1.4 and all exercise numbers.
