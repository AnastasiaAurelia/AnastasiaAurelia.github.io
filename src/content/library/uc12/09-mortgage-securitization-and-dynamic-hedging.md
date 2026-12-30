## 9.1 Who really lends to a homeowner?

A family buys a house with a 30-year mortgage from its local bank. Ask who has lent them the money, and the obvious answer is the bank. Since the 1970s that answer has usually been wrong. The bank fills in the forms, collects the monthly payments and writes the threatening letters when a payment is missed. The money itself typically comes from people the family will never meet: pension funds, insurance companies, foreign central banks and hedge funds, who hold small slices of enormous pools of mortgages. Between the homeowner and those ultimate lenders sits a chain of institutions that, in Geanakoplos's words in Lecture 19 of ECON 251, forms "a gigantic hierarchy, an invisible market" on the same scale as the stock market.

This chapter is about that market and about the mathematics its traders use. Lecture 19 is a personal history: Geanakoplos ran fixed-income research at Kidder Peabody, which became the largest issuer of collateralized mortgage obligations, and was then a partner in Ellington Capital Management, which became the largest mortgage hedge fund. Lectures 20 and 21 then answer the question his history raises. If you hold a 30-year mortgage security whose cash flows depend on a path of interest rates with more than a billion possible shapes, how can you possibly protect yourself against all of them? The answer, *dynamic hedging*, rests on one idea: **mark your position to market, and hedge one step at a time**. The chapter ends with *average life*, the rule of thumb that lets a trader estimate a hedge in his head.

The plan follows the lectures. Sections 9.1 to 9.5 describe the players and the securities: pass-through pools, collateralized mortgage obligations, hedge funds and leverage, and the subprime capital structure with its waterfall of losses. Sections 9.6 to 9.9 develop hedging, first with bets on the World Series and then with a mortgage on the interest-rate tree of Chapter 8. Section 9.10 derives average life.

### The players

The lecture lists them from the bottom of the hierarchy up.

- **Homeowners** borrow to buy houses. A mortgage is a promise to repay over a long period, with the house as collateral, and with an option to prepay (Chapter 8).
- **Banks and thrifts** (and, later, specialist originators) make the loans and then service them: they collect payments for a fee, pursue late payers, and foreclose if necessary.
- **The government agencies** Fannie Mae and Freddie Mac (and Ginnie Mae) buy conforming loans and assemble them into pools.
- **Investment banks** such as Kidder Peabody, Salomon, First Boston, Goldman Sachs and Lehman Brothers buy pools and cut them into pieces.
- **Hedge funds and other investors** buy the pieces, often with borrowed money.

### Three thousand years of the same contract, then three innovations

The lecture compresses the history into a few steps. The three defining features of a mortgage (a long promise, a house as collateral, the right to prepay) were known to the Babylonians more than 3,000 years ago, and the contract stayed much the same until the 1930s.

The first modern innovation was the **amortizing mortgage**. Depression-era farm loans were balloon loans: interest of, say, 7 a year on 100, then 107 in the last year. Borrowers in trouble defaulted just before the balloon. Lenders switched to a level payment, roughly 8 a year for 30 years, which has the same present value at 7 percent. (Chapter 8, Section 8.9, computes it exactly: $X = 8.0586$.) With amortization the balance falls every year while the same house stands behind it, so the lender grows safer over time.

The second was **securitization** in the 1970s, created by the government agencies: the pass-through pool (Section 9.2). The third, in the 1980s, was **tranching** by investment banks: the collateralized mortgage obligation, or CMO (Section 9.3). A fourth wave, in the late 1990s and 2000s, applied securitization to riskier borrowers: the subprime market (Section 9.5).

How big is all this? The lecturer's slides from 2002 put the US stock market at about 15 trillion dollars and mortgages at about 7 trillion, against about 2 trillion of corporate bonds and 3 trillion of Treasuries. By 2007, he says, you have to roughly double the mortgage numbers. His 2007 breakdown of the securitized part: about 4 trillion of agency pools, 0.8 trillion of jumbo loans (too large for the agencies), 0.8 trillion of Alt-A loans and 1 trillion of subprime loans, a total of 6.6 trillion; banks held roughly another 4 trillion unsecuritized. With commercial mortgages added, the total approaches the value of the stock market.

## 9.2 Pass-through pools: why pooling lowers mortgage rates

### The mechanism

A homeowner who takes out a mortgage is *selling a promise*: money now in exchange for payments later. The bank collects these promises. Fannie Mae and Freddie Mac allowed banks to sell the promises on. The agencies put thousands of loans into a **pass-through pool** and sold shares in it. Each month the homeowners pay the bank, the bank passes the money to the pool, and the pool passes it to its shareholders, in proportion to their shares. Hence the name. The shareholders are the real lenders; the bank is a middleman and **servicer**, paid a fee for collecting, chasing and, as a last resort, foreclosing.

Not every loan could go into an agency pool. Loans had to be **conforming**: a loan-to-value ratio of at most 80 percent (a loan of at most 80 on a house worth 100), a documented job, a good credit rating, and a size neither too small nor too large. The lecture contrasts this with the film *It's a Wonderful Life*, where Jimmy Stewart lends to a man with no collateral, no job record and no credit rating because he looks into his eyes and trusts him. That loan, the lecturer says, would never have been a conforming Fannie or Freddie loan in the 1980s or 1990s.

### Notation for a pool

Let a pool contain loans $i = 1, \ldots, n$, and let $c_{i,t}$ be the cash paid by loan $i$ in month $t$: the scheduled payment, plus any prepayment, minus any shortfall from default. A share of fraction $\theta$ of the pool (for example $\theta = 0.001$ for one share in a thousand) receives

$$
\theta \sum_{i=1}^{n} c_{i,t} \qquad\text{in month } t .
$$

Everything is **pro rata**: every shareholder bears the same fraction of every prepayment and every default. This is the defining feature of a pass-through, and Section 9.3 breaks it.

### Three reasons a pool is worth more than its loans

Lecture 19 gives three reasons why shareholders are willing to pay more for pooled, standardized loans than a bank would pay to hold the same loans one by one.

1. **Diversification.** A bank in Peoria, Illinois lends to people in Peoria. If Peoria's big employers fail, many of its loans default together. A national pool mixes Peoria with every other region, so it would take a nationwide collapse to make all the loans go bad together. Chapter 7 (Section 7.4) gives the mathematics: averaging many risks that are not perfectly correlated reduces the variance of the average.
2. **Less adverse selection.** Because entry to the pool is by automatic criteria, a buyer need not fear that he is being handed the worst loans. Jimmy Stewart may know his borrower is honest, but he can never convince a buyer who has not looked into the borrower's eyes, so he is stuck with the loan for 30 years.
3. **Resale.** Every potential buyer of a share knows exactly what the current holder knows. So a shareholder who needs cash can sell instead of waiting 30 years, and he will pay more for an asset he can resell.

More demand for mortgages means higher prices for them, and a higher price for a promise to pay a fixed stream means a lower interest rate for the borrower. The lecturer estimates that securitization, together with the tranching of Section 9.3, reduced mortgage rates by at least one percentage point.

> **Worked example 9.1: what one percentage point is worth to a homeowner**
>
> The lecture's rough estimate: on an average loan of 200,000 dollars, one percentage point of interest is $0.01 \times 200{,}000 = 2{,}000$ dollars a year. That counts only the interest on the full balance. For an amortizing loan the exact saving in the payment is a little smaller. Take a 30-year loan of 200,000. At $M = 7\%$ the annual payment is
>
> $X = \dfrac{200{,}000 \times 0.07}{1 - 1.07^{-30}} = 16{,}117.28$,
>
> and at $M = 6\%$ it is $X = \dfrac{200{,}000 \times 0.06}{1 - 1.06^{-30}} = 14{,}529.78$.
>
> The difference is 1,587.50 dollars a year, every year for 30 years. In the first year the interest alone falls by exactly $200{,}000 \times 0.01 = 2{,}000$, which is the lecture's number; the payment falls by less because at 6 percent more of each payment goes to reducing the balance. Either way, a percentage point is a large sum to an ordinary family, which is why the lecturer calls securitization "a great boon".

### What the pool still leaves to the shareholder

Pooling diversifies the risk of *default* across regions. It does nothing about the risk the whole pool shares: **prepayment** driven by interest rates. When rates fall, homeowners all over the country refinance together (Chapter 8, Section 8.10). Every share bears this risk pro rata. Some investors would happily bear it and others want none of it. That mismatch is what the investment banks exploited next.

## 9.3 Tranching: cutting one promise into many

### Floaters and inverse floaters

In the 1980s investment banks bought agency pools and cut their cash flows into pieces called **tranches** (French for "slices"); the resulting securities are **collateralized mortgage obligations**, CMOs. The lecture's first example: a pool promises 1,000 dollars a month. Cut it into two promises.

- A **floater** pays 500 plus an amount that rises with the interest rate.
- An **inverse floater** pays 500 minus that same amount, so its payment rises when rates fall.

The two always add up to 1,000. Nothing has been created; the same cash has been rearranged. But now two different clienteles can be served. A buyer who needs more money when rates rise (say, someone whose own debts are at floating rates) buys the floater. A buyer who needs money when rates fall buys the inverse floater. Each is willing to pay more for a promise tailored to the states in which he needs money than for his share of the plain pass-through, so the bank can sell the two pieces for more than the pool cost. Competition among CMO issuers bids up the price of pass-throughs, which raises what homeowners get for their promises, which lowers their interest rate.

To make this concrete, write the index interest rate as $r$ (in percent) and use original numbers. A pool pays 1,200 dollars a month. The floater pays $F(r) = 600 + 100(r - 5)$ and the inverse floater pays $I(r) = 600 - 100(r - 5)$. At $r = 5$ each gets 600; at $r = 8$ the floater gets 900 and the inverse floater 300; at $r = 2$ the floater gets 300 and the inverse floater 900. In every state $F(r) + I(r) = 1{,}200$.

There is a catch: a payment cannot be negative. At $r = 11$ the inverse floater's payment reaches $600 - 600 = 0$, and above that the formula would require it to *pay*. A real CMO therefore caps the floater (here at 1,200 for $r \ge 11$) and floors the inverse floater at 0. The same thing happens at the other end: at $r = -1$ the floater would reach 0. (Negative index rates were not on anyone's mind in the 1980s; with $r \ge 0$ the floater never falls below 100 in this example.)

<!-- visual:f9-1 -->

The figure plots the two payments against the index rate. Look at three things: the two lines are mirror images about the level 600; their sum is the flat line at 1,200 everywhere; and the kinks at $r = 11$ are where the cap and floor bind. The two payments swing by the same number of dollars, but their *values* do not. When rates rise, the floater's payment rises just as the discount rate rises, and the two effects largely cancel. The inverse floater's payment falls just as the discount rate rises, so the two effects reinforce each other. Section 9.10 measures how much more sensitive that makes it.

> **Theorem 9.1 (conservation of cash flow under tranching)**
>
> Suppose a pool's cash flow in each state $s$ and month $t$ is $c_{s,t}$ (finitely many states and months), and it is divided into tranches $k = 1, \ldots, K$ with cash flows $c^k_{s,t}$ satisfying $\sum_k c^k_{s,t} = c_{s,t}$ in every state and month. Suppose the pool and all the tranches are valued by the same state prices $\psi_{s,t}$ (the price today of one dollar in state $s$ at month $t$). Then the values add up: $\sum_k V^k = V$, where $V$ is the value of the pool.

**Proof.** The hypothesis says that every security is worth the sum of its cash flows times the state prices: $V^k = \sum_{s,t} \psi_{s,t}\, c^k_{s,t}$ and $V = \sum_{s,t} \psi_{s,t}\, c_{s,t}$. (Prices of this form are what the absence of arbitrage forces: Chapter 5, Section 5.3, for the certain case, and Section 9.9 constructs them on a tree. Here we simply assume them.) Then

$$
\sum_{k=1}^{K} V^k = \sum_{k} \sum_{s,t} \psi_{s,t}\, c^k_{s,t} = \sum_{s,t} \psi_{s,t} \sum_{k} c^k_{s,t} = \sum_{s,t} \psi_{s,t}\, c_{s,t} = V .
$$

The middle step only reorders a finite sum. ∎

The theorem says that in a perfectly frictionless market where everyone agrees on the state prices, tranching would be pointless: the pieces would be worth exactly the pool. Tranching pays because those conditions fail. Different buyers value different states differently (they need money in different states), and not all buyers can do the replication themselves. This is the essence of finance as Lecture 19 states it: the system creates promises that deliver money to people in the states in which they need it, and backs those promises with collateral.

### The residual: who takes the risk nobody wants?

Prepayments and defaults make the actual cash flow differ from what was expected. Many floater and inverse floater buyers did not want that risk. So the pieces were redesigned: say 400 plus the interest amount, 400 minus it, and a third piece of 200 that absorbs the surprises. If someone defaults or prepays unexpectedly, the shortfall or excess comes out of the 200 piece first. This **residual** (the lecture mentions names such as inverse IO, and calls it "a derivative or something") made the other two safer, but someone had to buy it, and it was the most complicated piece to understand.

By the late 1980s a single CMO deal had about 90 tranches. A typical issuer would line up 90 buyers, check that the prices they offered added up to more than the cost of the pool, then buy the pool and sell the pieces. Kidder Peabody's mortgage desk found a shortcut. It found a buyer for the riskiest piece only, borrowed to buy the pool, and held the other 88 or so pieces in inventory, selling them later. A sales force with a large inventory of many kinds of pieces from many deals can sell much more easily than one pushing a single piece. Kidder came to control over 20 percent of the market. The cost of this strategy was risk: between buying and selling, Kidder held pieces whose value moved with interest rates and prepayments, and it had to **hedge** them. Sections 9.6 to 9.9 are the mathematics of that problem.

### Collateral, used and reused

The lecture draws a picture worth keeping in mind.

<!-- visual:f9-2 -->

The figure shows the hierarchy. A house backs the homeowner's promise. The mortgages back the pool's shares. The shares back the CMO tranches. And the investors who buy the tranches often borrow to do so, leaving the tranches with their lenders as collateral. So the same physical collateral, the houses, is used once by the homeowners, again by the pools, again by the CMOs, and again by the leveraged buyers. The lecture names the two ways of stretching collateral: **tranching** (letting the same collateral back many different promises at the same level) and **pyramiding** (using the same collateral again and again up the hierarchy). Collateral is scarce, the lecturer stresses; many developing countries have little of it and so have primitive financial systems. Stretching it as far as possible is the financial system's great achievement, and, as Chapter 11 will show, its great danger.

### Conditional prediction: how to bet on 30 years

To hedge a mortgage tranche you must know its cash flows, and they depend on prepayments over 30 years. Macroeconomists, the lecturer observes, rarely venture forecasts more than a year and a half ahead and are often wrong even then. The answer he learned at Kidder is to make **conditional** predictions instead: *if* interest rates and house prices follow this path for four years, *then* prepayments in year five will be such-and-such. A conditional forecast on every path of a tree is far easier than an unconditional forecast, and, as Section 9.9 shows, it is exactly what is needed to hedge. Chapter 8 (Section 8.10) described the prepayment models that produce such forecasts: the 1986 8 percent Fannie Mae pool whose prepayment rate swung from nearly 0 to over 50 percent a year, burnout, and the agent-based model in which homeowners differ in their cost of refinancing and their alertness.

## 9.4 Hedge funds, leverage and the margin call

### What a hedge fund is

When Kidder Peabody closed in 1994 (after a trading scandal; General Electric, its owner, sold it to Paine Webber), its senior mortgage traders founded Ellington Capital Management. Instead of creating CMOs they bought them, especially the complicated residual pieces, and hedged them. Lecture 19 lists four characteristics of a hedge fund (Lecture 20 gives the first, second and fourth as the definition):

1. It **hedges**: it tries to offset as many risks as it can instead of simply buying and hoping.
2. It uses **leverage**: it buys with borrowed money in addition to its investors' money, and pledges what it buys as collateral.
3. It is **lightly regulated**: it may trade with anyone, but its investors must be sophisticated (by definition, anyone with enough money to invest, the lecture's example is 5 million dollars).
4. It charges **high fees**.

The first hedge fund, the lecturer says, was started in the 1940s by a stock picker named Jones. Instead of simply buying Ford, which he thought the best car company, he bought Ford and sold the other car companies short. If the whole economy collapsed, his gains on the short positions would offset his loss on Ford; he was betting only on what he understood, that Ford would do better than its rivals. A car company faces too many risks to hedge them all (its management, its city, regulation, foreign competition, oil prices). Mortgages are different: their risks are largely mathematical, interest rates and prepayment behavior, so hedging makes much more sense there.

### Orange County, 1994

The lecture's cautionary tale: in the early 1990s, as rates fell, Orange County's investment manager bought inverse floaters and made a fortune, twice winning municipal investor of the year. In 1994 rates rose sharply for the year, the inverse floaters became almost worthless, and Orange County went bankrupt. Some of the inverse floaters it held came from Kidder's deals. The pieces that serve one clientele's needs are a disaster for an unhedged buyer who simply bets on rates; Section 9.10 measures how much more sensitive an inverse floater is than the pool it comes from.

### Buying on margin, and the margin call of 1998

Ellington bought its residual pieces with borrowed money. The lecture's numbers: buy a piece for 100 using 20 of investor capital and 80 borrowed, and leave the piece with the lender as collateral. The lender's 80 loan is protected by a 100 piece; the cushion of 20 is the **margin** (or **haircut**). The ratio of assets to equity, $100/20 = 5$, is the **leverage**.

In 1998 Long-Term Capital Management collapsed. A few months later, on a Friday in October, one of Ellington's lenders announced that prices had fallen and demanded extra margin by 4 o'clock. If it was not paid, the lender would sell the pieces the next business day and keep what it was owed. A lender in that position has little incentive to get a good price: it only needs its 80 back.

> **Worked example 9.2: anatomy of a margin call (original numbers)**
>
> A fund buys a bond for 100 with 20 of its own money and a loan of 80, so the lender's margin requirement is 20 percent of the market value. The price falls to 90.
>
> The fund's equity is now $90 - 80 = 10$: a 10 percent fall in the price has halved the fund's capital, because leverage multiplies returns by 5 ($-10\%$ times 5 is $-50\%$).
>
> The lender still wants a 20 percent cushion, so it will lend at most $0.8 \times 90 = 72$ against the bond. The fund must repay $80 - 72 = 8$ immediately. It has 10 of equity, but that equity is tied up in the bond; to raise 8 in cash it must find new money or sell bonds. If it sells, it must sell into a falling market, which pushes the price down further and triggers more margin calls.
>
> If instead the lender seizes the bond and dumps it at 80, it recovers its loan of 80 and the fund's equity is $80 - 80 = 0$: wiped out, even though the bond may be worth far more to a patient holder.

Ellington could not raise the money by Friday. Warren Buffett, asked to buy part of the firm, replied in effect that he would rather wait for Tuesday and buy the bonds cheaply himself. Over the long Columbus Day weekend Ellington organized its own auction, inviting traders from all over the world (one came back from Budapest), and sold its bonds in three batches. At the first round everyone bid about 80, and the fund itself outbid them. The disappointed bidders realized they had to bid more: the price was about 95 in the second round and 99 in the third. The fund survived, and after a further scare and a conference call in which the lenders agreed not to all demand their money at once, it worked its way out.

That experience led Geanakoplos to his theory of the **leverage cycle**: in good times lenders allow high leverage; when bad news arrives, lenders demand more collateral, the most optimistic leveraged buyers are wiped out, and the combination of bad news, lost buyers and lower leverage crushes prices. Chapter 11 develops that theory.

## 9.5 The subprime capital structure

### From prime to subprime

Prime mortgages were predictable: borrowers were reliable, and although they did not prepay perfectly rationally, their behavior could be modeled. In the late 1990s investors and the government both saw a chance to extend home ownership to riskier, poorer borrowers who would pay a higher rate to compensate. This required legal changes (charging higher rates to riskier borrowers had to be distinguished from usury, and the tax treatment of pools was settled in 1986). By 2007 there were about 1 trillion dollars of subprime loans: some 5 million borrowers with average loans of 200,000.

A typical subprime loan, in the lecture's example, charged 8 percent for two years, when a prime borrower paid 5 or 6, and then reset 3 points higher (for example to LIBOR plus 6). The lecturer argues this was not simply predatory. A borrower who has paid on time for two or three years is no longer regarded as subprime and can refinance at a lower rate; historically about 70 percent did so by the end of the third year. Those who could not were, on average, the riskier ones, so a higher rate for them made sense.

### Why a securitization is easier to trust than a bank

Lecture 19 also explains why lenders preferred a securitized pool to lending through a bank. A bank's shareholders cannot see what the bank lends to; it does thousands of things. A buyer of a pool is told the characteristics of every loan in it (not names, but the zip code, the borrower's job status, the loan-to-value and debt-to-income ratios). A corporate bondholder stands behind secured creditors and may wait years in bankruptcy court; a securitization defines exactly where the money goes.

### Building a deal

An **originator** (often an investment bank) receives loans found by brokers, pools them, and creates bonds of different seniorities. A **servicer** (sometimes the same firm) collects payments, may **modify** a loan for a borrower in trouble when that will recover more for the bondholders, forecloses when it will not, and, while a borrower is not paying, must **advance** the missed payments to the trust, recovering them later from the sale of the house. **Rating agencies** rate the bonds.

The lecture's deal, per 100 dollars of loans at 8 percent:

| Piece | Size | Coupon |
|---|---|---|
| AAA | 81 | LIBOR + 0.20 |
| AA | 7 | a little more |
| A | 5 | a little more |
| BBB | 5 | LIBOR + 1.30 |
| Overcollateralization | 2 | (not sold) |
| Residual | (worth about 5) | all the excess interest |

With LIBOR around 5 percent, the bonds pay a little over 5 percent while the loans pay 8. The difference, the **excess spread**, flows to the residual.

> **Worked example 9.3: where the originator's money comes from**
>
> The originator must lend 100 to the homeowners. It sells bonds of total size $81 + 7 + 5 + 5 = 98$. The extra 2 of loans beyond the 98 of bonds is the **overcollateralization**: the bondholders are owed 98 but 100 of loans stand behind them. The residual, the right to the excess interest, is sold to a hedge fund (or kept) for about 5. So the originator receives $98 + 5 = 103$. The broker who found the homeowners is paid 2, leaving 101. The originator lends the 100 and keeps 1: a 1 percent fee for creating the deal, earned without bearing any of the credit risk.

### What a default costs

How much is lost when a subprime borrower defaults? The lecture's calculation, for a loan of 1 dollar at 8 percent:

> **Worked example 9.4: loss severity**
>
> A borrower stops paying. After 120 days the servicer may begin to foreclose; in those days the whole process took about 18 months. Suppose the house finally sells for 0.80 (80 cents per dollar of loan). The losses add up:
>
> - unpaid interest advanced by the servicer: 8 percent a year for 1.5 years, $0.08 \times 1.5 = 0.12$;
> - the broker's commission on the sale: 0.06;
> - unpaid property taxes over the period: about 0.03;
> - the shortfall in the sale price: $1.00 - 0.80 = 0.20$.
>
> Total $0.12 + 0.06 + 0.03 + 0.20 = 0.41$ per dollar of loan. The lecturer calls this a fairly good scenario and rounds it to a **loss severity** of 40 percent.

### The waterfall

Losses are allocated from the bottom up. First they are absorbed by the excess spread, then by the overcollateralization; then they eat the BBB tranche, then the A, then the AA, and only then the AAA. To make this precise, measure everything as a percentage of the pool. Let $L$ be the pool's total loss. Let tranche $k$ occupy the slice from its **attachment point** $a_k$ to its **detachment point** $d_k$. Then the loss absorbed by the tranche is

$$
\ell_k(L) = \min\big\{\max\{L - a_k,\ 0\},\ d_k - a_k\big\},
$$

and its loss as a fraction of its own size is $\ell_k(L)/(d_k - a_k)$. Read the formula from the inside: nothing is lost until the pool loss exceeds the attachment point; after that the tranche loses one for one; once the pool loss passes the detachment point the tranche is wiped out and loses its whole size $d_k - a_k$.

How much excess spread is available is the hardest number to pin down, because it depends on how long the high-paying loans survive. The lecture says that the extra interest together with the overcollateralization gives "sort of 8% protection", and that the AAAs are protected by that and by another 19 percent, the size of everything below them ($100 - 81 = 19$, which itself includes the 2 of overcollateralization). In the model below we count each dollar once: excess spread $E = 6$, then overcollateralization 2 (together the lecture's 8), then BBB 5, A 5, AA 7, AAA 81. So the attachment points are $E + 2 = 8$ for BBB, 13 for A, 18 for AA and 25 for AAA. The total is $6 + 2 + 5 + 5 + 7 + 81 = 106$ points against a pool of 100 because the excess spread is extra cash generated by the pool, not a slice of principal.

If a fraction $f$ of the borrowers default and each default loses a severity $\lambda$, the pool loss is $L = 100 f \lambda$ percent.

> **Worked example 9.5: why the AAAs looked safe**
>
> The lecture's stress scenario: 40 percent of the borrowers default ($f = 0.4$), an astronomical figure when historical default rates were a few percent, and each loses 40 percent ($\lambda = 0.4$). The pool loss is $L = 100 \times 0.4 \times 0.4 = 16$ percent of the pool.
>
> Waterfall: excess spread absorbs 6 and the overcollateralization 2, total 8. The BBB tranche (8 to 13) is wiped out: $\ell = \min\{16 - 8, 5\} = 5$. The A tranche (13 to 18) loses $\min\{16 - 13, 5\} = 3$, that is $3/5 = 60$ percent of its size. The AA tranche (18 to 25) loses $\min\{\max\{16 - 18, 0\}, 7\} = 0$. The AAA tranche (25 to 106) loses nothing. Check: $6 + 2 + 5 + 3 = 16$.
>
> And it looked even safer than that. Historically about 70 percent of subprime borrowers refinanced within three years, repaying in full. Only the remaining 30 percent could default. If 40 percent of *those* default, the default fraction of the original pool is $0.4 \times 0.3 = 0.12$ and the pool loss $100 \times 0.12 \times 0.4 = 4.8$ percent, which never gets past the excess spread.
>
> How bad must things be to touch the AAAs? The pool loss must exceed 25: with severity 40 percent, $100 f \times 0.4 > 25$ requires $f > 0.625$, more than 62.5 percent of the borrowers. That is why, in the lecturer's view, the rating agencies did not do "such a horrible thing" in rating these bonds AAA, given the history they had.

The interactive lets you run the waterfall yourself.

<!-- visual:i9-1 -->

Move the default rate and the severity and watch the bars: each tranche is a horizontal slice of the capital structure, shaded by the fraction lost. Three experiments are worth doing. First, reproduce Worked example 9.5 (40 and 40 percent) and see the BBB gone, the A partly hit, the AAA untouched. Second, switch on "70 percent refinance first" and see how the 30 percent rule makes the same default rate harmless. Third, raise the severity to 60 percent, close to what the crisis actually produced in many deals, and find the default rate at which the AAA starts to lose: $100 f \times 0.6 > 25$ needs only $f > 41.7$ percent. The structure is extremely sensitive to the one thing the history did not contain: a nationwide fall in house prices, which raises defaults and severities together and stops refinancing.

### Credit default swaps, CDOs and synthetic bonds

Two more inventions complete the lecture's picture. A **credit default swap** (CDS), which took off at the end of 2005, is insurance on a particular tranche: the insurer pays a dollar for every dollar of principal the tranche loses. From 2006 an **index** of such insurance on subprime BBB tranches was traded, so the market price of the insurance revealed what traders thought about default. Writing CDS insurance is economically like owning the bond (you lose when it loses), so the market also created *synthetic* BBBs.

Then came **collateralized debt obligations** (CDOs): take BBB tranches from many deals (from California, Detroit, Florida, Ohio), pool them, and tranche the pool again into AAAs, AAs and As, "with the same logic as before". Then take the As of those CDOs and tranche them once more: CDO-squareds. The lecture calls this catastrophic.

*Beyond the course: why re-tranching BBBs is so fragile.* The logic of the first waterfall relied on the pool loss being moderate in almost every state. A BBB tranche from the deal above loses nothing until the pool loss reaches 8 and everything at 13: it is a nearly all-or-nothing bet on a narrow band of pool losses. If the deals in a CDO fail for unrelated local reasons, a few of the BBBs are wiped out, most are untouched, and a senior CDO tranche is safe. But if one national shock moves every deal's loss from, say, 6 to 14 percent, *every* BBB goes from no loss to total loss at once, and the senior CDO tranche, built on the assumption of diversification, is destroyed. Diversification across regions protects only against risks that are not common to the regions. Chapter 11 returns to the crisis.

In January and February 2007 the BBB insurance index fell from 100 to about 75. The stock market did not notice; it kept rising until October 2007. The lecture's last line on this history is that everyone underestimated the importance of the mortgage market.

> **Warning: what this section is and is not**
>
> The deal numbers, the 40 percent severity and the 40 percent stress scenario are the lecture's illustrative numbers, not data on a particular deal. The excess spread of 6 points is this chapter's simplification of the lecture's "sort of 8% protection". Real waterfalls have triggers that redirect cash between tranches over time; the static loss allocation here captures the order of losses, not their timing.

## 9.6 Hedging: betting against yourself on purpose

### The real problem

Suppose your prepayment model is better than the market's. You know a mortgage security is worth less than the price at which the market will buy it. You would like to bet on what you know. But the security's value also depends on interest rates, about which you know nothing more than anyone else. If you simply sell the security and rates move the wrong way, you can lose a fortune even though your prepayment forecast was perfectly right. You want to keep the bet on what you know and get rid of the bet on what you do not know. That is **hedging**: arranging additional trades so that, whichever way the unwanted risk factor moves, you end up with the same amount of money.

Lecture 20 opens with the stock picker Jones (Section 9.4): buy Ford, sell General Motors, and you are betting only on the spread between them. The essence of hedging, the lecturer says, is that you give something up on the upside to get something on the downside. Some people dislike hedging for exactly that reason; he calls them simple-minded, because what they give up buys certainty.

To see the mechanics without any interest-rate complications, the lecture uses a bet on the World Series, the example of Chapter 7 (Section 7.5).

### One game: a static hedge

The setting of Lecture 21. Everyone who knows baseball agrees that the Yankees win any game against the Phillies with probability 0.6. Bookies will bet either way at those odds, 60 to 40, that is 3 to 2. A naive Phillies fan offers to bet 100 dollars at *even odds* that the Phillies win a single game. You accept: you win 100 if the Yankees win and lose 100 if the Phillies win. Your expected gain is $0.6 \times 100 - 0.4 \times 100 = 20$.

But 40 percent of the time you lose 100. To remove the risk, place an opposite bet with a bookie: give up 80 if the Yankees win, collect 120 if the Phillies win. At 3 to 2 odds this bet is fair, since $0.6 \times (-80) + 0.4 \times 120 = -48 + 48 = 0$, so the bookie accepts it. Now add up:

| Outcome | Fan bet | Bookie bet | Total |
|---|---|---|---|
| Yankees win | $+100$ | $-80$ | $+20$ |
| Phillies win | $-100$ | $+120$ | $+20$ |

You win 20 whatever happens. You bet on the team you think will lose, but in a smaller amount than you bet on the team you think will win.

### Why you really made money: arbitrage

A student in Lecture 21 asked why anyone would bother: if you end up with 20 for sure, why not just keep 20 and not bet? The answer is that you started with nothing. Both bets were free to enter. Better still, since the 20 is certain and the interest rate over a few days is zero, you can borrow 20 today against it, put it in your pocket, and owe nothing net at the end: the fan bet and the bookie bet cancel exactly, and your 20 of winnings repays the loan.

The lecturer then corrects an impression he had given. You are *not* making money because you know the odds better than the fan. You are making money because two people, the fan and the bookie, will trade the same bet with you at different prices. That is an **arbitrage**: two positions with exactly the same payoffs (here, the fan's bet and the negative of the bookie's bet plus 20 of borrowing) trading at different prices. Even if you knew nothing about baseball, the presence of a bookie at 3 to 2 and a fan at even odds would let you lock in a profit. Arbitrage rests on **replication**: you hedged the fan bet by reproducing its payoffs (with the opposite sign) through another trade.

### The whole series: still static, if someone will bet on it

Now the fan bets 100 at even odds on the whole best-of-seven series. Chapter 7 computed the Yankees' chance of winning a best-of-seven: $P = 0.710208$. Your expected gain is

$$
P \times 100 + (1 - P) \times (-100) = 100(2P - 1) = 100(2 \times 0.710208 - 1) = 42.0416 .
$$

The lecture rounds this to 42, and the odds to 71 to 29 (the transcript twice says 39 and corrects it). If there is a sophisticated bookie who has done the same backward induction and will bet on the whole series at 71 to 29, the hedge is again static: give up $100 - 42.0416 = 57.9584$ if the Yankees win the series, collect $100 + 42.0416 = 142.0416$ if the Phillies win. The lecture's board numbers are 58 and 142. The bet is fair at the bookie's odds:

$$
0.710208 \times (-57.9584) + 0.289792 \times 142.0416 = -41.1625 + 41.1625 = 0 ,
$$

and your total is $100 - 57.9584 = 42.0416$ or $-100 + 142.0416 = 42.0416$. The lecture explains *why* such a bet must be fair without computing anything: the payoffs $(100, -100)$ have expectation 42 at the odds $P$, the constant payoffs $(42, 42)$ also have expectation 42, so their difference, which is exactly the hedging bet, has expectation 0.

## 9.7 Dynamic hedging: one game at a time

### The real problem: too many scenarios

Now make the bookies less sophisticated. They cannot do backward induction. They will only bet on one game at a time, always at 60 to 40. You still hold the fan's bet on the whole series. Can you still lock in 42?

For a mortgage the same question is far more pressing. Even if interest rates can only go up or down once a year, a 30-year mortgage has $2^{30} = 1{,}073{,}741{,}824$ possible paths: more than a billion scenarios, the lecture overview says, each with its own pattern of cash flows. "It would seem impossible to hedge against so many contingencies." The principle of dynamic hedging says you never have to. You only have to hedge against the *two* things that can happen next, provided you adjust the hedge each period. Two is a very small number; $2^{30}$ is a very big one.

### Marking the bet to market

The key, Lecture 21 insists, is to keep honest accounts: to **mark to market**, that is, to value your position at each moment at what it is worth given everything known so far (Chapter 5, Section 5.6). Let $V(a, b)$ be the value of your series bet when the Yankees have won $a$ games and the Phillies $b$. By the iterated-expectations argument of Chapter 7,

$$
V(a, b) = 0.6\, V(a + 1, b) + 0.4\, V(a, b + 1), \qquad V(4, b) = 100, \quad V(a, 4) = -100 .
$$

At the start $V(0, 0) = 42.0416$. After game 1 the bet is worth $V(1, 0) = 64.16$ if the Yankees won and $V(0, 1) = 8.864$ if they lost (the lecture's "64" and "9"). Check: $0.6 \times 64.16 + 0.4 \times 8.864 = 38.496 + 3.5456 = 42.0416$.

So if you report honestly to your investors, after the very first game you might have to tell them that the 42 dollars you promised has become 9. You have lost 33 of their 42 dollars, and the series has barely begun. "That already might get you fired." The way to have no risk by the end, the lecture says, is to run no risk at all at the in-between stages.

### Hedge the mark, one step at a time

The night before game 1, bet with a bookie on the *Phillies*: give up $64.16 - 42.0416 = 22.1184$ if the Yankees win, collect $42.0416 - 8.864 = 33.1776$ if the Phillies win. (The lecture: "(+33, −22)".) It is fair at 3 to 2 because

$$
0.6 \times 22.1184 = 13.2710 = 0.4 \times 33.1776 .
$$

After game 1, your marked position plus the bookie bet is worth $64.16 - 22.1184 = 42.0416$ or $8.864 + 33.1776 = 42.0416$. The 42 is locked in for one game.

Now the bet must change. If the Yankees won game 1, you are at $V(1, 0) = 64.16$, which next moves to $V(2, 0) = 82.592$ or $V(1, 1) = 36.512$. To lock in 64.16 for game 2, give up $82.592 - 64.16 = 18.432$ if the Yankees win and collect $64.16 - 36.512 = 27.648$ if they lose (the lecture's "18 and 27"). If instead the Phillies won game 1, you are at $V(0, 1) = 8.864$, which moves to $V(1, 1) = 36.512$ or $V(0, 2) = -32.608$; give up 27.648 or collect 41.472 (the lecture's "−27 and +41"). In both cases the 3-to-2 test holds: $0.6 \times 18.432 = 11.0592 = 0.4 \times 27.648$ and $0.6 \times 27.648 = 16.5888 = 0.4 \times 41.472$.

Notice the pattern the lecturer points out: you bet less after the Yankees go ahead and more after they fall behind. When the Yankees lead, the next game matters less, because time is running out on the Phillies; when they trail, it matters more.

> **Worked example 9.6: a best-of-three, hedged on every path (original numbers)**
>
> The fan bets 100 at even odds on a best-of-three (first to two wins); the bookies bet game by game at 60 to 40. Values by backward induction: $V(1, 1) = 0.6 \times 100 + 0.4 \times (-100) = 20$; $V(1, 0) = 0.6 \times 100 + 0.4 \times 20 = 68$; $V(0, 1) = 0.6 \times 20 + 0.4 \times (-100) = -28$; $V(0, 0) = 0.6 \times 68 + 0.4 \times (-28) = 40.8 - 11.2 = 29.6$.
>
> Hedges: at $(0, 0)$ give up $68 - 29.6 = 38.4$ if the Yankees win, collect $29.6 - (-28) = 57.6$ if not. At $(1, 0)$: give up $100 - 68 = 32$, collect $68 - 20 = 48$. At $(0, 1)$: give up $20 - (-28) = 48$, collect $-28 - (-100) = 72$. At $(1, 1)$: give up $100 - 20 = 80$, collect $20 - (-100) = 120$. Each is fair: $0.6 \times 38.4 = 0.4 \times 57.6 = 23.04$, $0.6 \times 32 = 0.4 \times 48 = 19.2$, $0.6 \times 48 = 0.4 \times 72 = 28.8$, $0.6 \times 80 = 0.4 \times 120 = 48$.
>
> Now add up all six possible series (Y for a Yankee win, P for a Phillies win), fan bet plus every bookie bet made along the way:
>
> - YY: $+100 - 38.4 - 32 = 29.6$.
> - YPY: $+100 - 38.4 + 48 - 80 = 29.6$.
> - YPP: $-100 - 38.4 + 48 + 120 = 29.6$.
> - PYY: $+100 + 57.6 - 48 - 80 = 29.6$.
> - PYP: $-100 + 57.6 - 48 + 120 = 29.6$.
> - PP: $-100 + 57.6 + 72 = 29.6$.
>
> Every path gives exactly $V(0, 0) = 29.6$, though the individual bets differ wildly from path to path.

<!-- visual:f9-3 -->

The figure draws the best-of-three tree. At each node it shows the marked value $V(a, b)$ and the bookie bet placed there; at each leaf it shows the fan bet's outcome and the sum of all bets along the path. What to notice: the leaves range from $-100$ to $+100$, but every path total is 29.6. The node values are the running account, and each bet exactly offsets the change in that account over the next game.

### The theorem

The lecture's proof is by induction: always make a bet so that, whatever happens next, your expectation is back to where it was the night before. It is worth stating precisely.

> **Theorem 9.2 (dynamic hedging locks in the mark)**
>
> Consider a game tree in which, at each node $n$, one of two events happens next, leading to successor nodes $n^{+}$ and $n^{-}$, and the bookie accepts, at node $n$, any bet with payoffs $(x, y)$ in the two events that is fair at his probabilities $q_n$ and $1 - q_n$, that is $q_n x + (1 - q_n) y = 0$. Let a claim pay $V$ at each terminal node, and define values backwards by $V(n) = q_n V(n^{+}) + (1 - q_n) V(n^{-})$. At each nonterminal node place the bet
>
> $h_n = \big(-(V(n^{+}) - V(n)),\ -(V(n^{-}) - V(n))\big)$.
>
> Then each bet is fair, and on every path from the root to a terminal node the claim's payoff plus all the bets equals $V(\text{root})$ exactly. With zero interest, borrowing $V(\text{root})$ at the start therefore leaves you with nothing owed and nothing at risk at the end.

**Proof.** *Fairness.* The bet at $n$ has expectation, at the bookie's odds,

$$
-q_n\big(V(n^{+}) - V(n)\big) - (1 - q_n)\big(V(n^{-}) - V(n)\big) = -\big[q_n V(n^{+}) + (1 - q_n) V(n^{-})\big] + V(n) = -V(n) + V(n) = 0 ,
$$

using $q_n + (1 - q_n) = 1$ and the definition of $V(n)$.

*Every path.* Take any path $n_0, n_1, \ldots, n_T$ from the root $n_0$ to a terminal node $n_T$. Whichever event happens at $n_t$, the bet placed there pays exactly $-(V(n_{t+1}) - V(n_t))$, because $n_{t+1}$ is the successor that occurred. The total of the claim and all the bets is

$$
V(n_T) - \sum_{t=0}^{T-1} \big(V(n_{t+1}) - V(n_t)\big) .
$$

The sum *telescopes*: writing it out, $\big(V(n_1) - V(n_0)\big) + \big(V(n_2) - V(n_1)\big) + \cdots + \big(V(n_T) - V(n_{T-1})\big)$, every intermediate value appears once with a plus sign and once with a minus sign, leaving $V(n_T) - V(n_0)$. So the total is $V(n_T) - (V(n_T) - V(n_0)) = V(n_0)$. Paths may have different lengths (a series can end in four games or in seven); the argument never used the length. ∎

The proof explains the puzzles students raised in Lecture 21. One asked about a node with no branches after it. The lecturer answered by pretending the series ended after two games: if the Phillies win games 1 and 2, the fan bet is marked at $V(0, 2) = -32.61$, so how can I be up 42? Because the bookies have paid me 33.18 after game 1 and 41.47 after game 2, a total of 74.65, and $74.65 - 32.61 = 42.04$ (the lecture's "74 dollars and I pay 32 ... so I'm still up 42"). Another asked how two different series, one where the Yankees sweep and one where they lose game 4 and then win game 5, can end at the same total when the side bets seem to go differently. Because the bets themselves are different on the two paths: after a loss in game 4 you are at a different node and bet a different amount. The telescoping sum guarantees the totals agree; tracking each path by hand is unnecessary.

Over the whole best-of-seven there are 70 possible series. Following the hedging rule, every one of them ends with exactly 42.0416 (the verification script checks all 70).

### Who is really paying you?

The theorem assumed only that the bookie's odds $q_n$ are the probabilities used to compute $V$. It said nothing about the *true* probabilities, or about your beliefs. If the bookies offered 65 to 35, the same construction with $q = 0.65$ would lock in the value computed at 0.65, whatever you believed (Exercise 12). That is the lecture's point about arbitrage again: the profit comes from the gap between the fan's price and the bookie's price, and the dynamic hedge is how you capture it when the bookie only trades one game at a time.

> **Key idea: dynamic hedging**
>
> Mark your position to its value $V$ at every node. Before each step, make the fair one-step bet that pays $V(\text{now}) - V(\text{next})$. Then your marked wealth never changes, and by telescoping you finish with $V(\text{start})$ on every path. You hedge two contingencies at a time, never all $2^T$ paths at once.

## 9.8 Why marking to market is the key, and what you still rely on

### Two contingencies, not a billion

Lecture 21 sums up: the crucial idea is marking to market. You want to hedge something through millions of scenarios whose outcome you will not know until the end. Instead, hedge at each step the *marked-to-market value*. From today to tomorrow only two things can happen, and hedging two things is easy. The billion paths never have to be listed, because the marked value at each node already summarizes everything that can happen after it. The recombining tree of Chapter 8 makes the bookkeeping cheap as well: a 30-year binomial tree has $1 + 2 + \cdots + 31 = 496$ nodes, not a billion paths.

There is a second way to read the same construction, which the lecture also stresses. At the end you have $V(\text{root})$ for sure, so you could borrow it on day one. Then the bookie bets, taken together, *replicate* the negative of the fan's bet: you have used many simple one-game bets to manufacture the opposite of one complicated seven-game bet. Hedging and replication are the same operation seen from two sides.

### What you are still relying on

A hedge is only as good as its assumptions. Lecture 21 names two.

- **The bookie must be there every night.** You are counting on being able to place the next bet at fair odds after whatever has happened. If the market freezes, the lecturer says (he mentions 9/11 as the kind of event), you can be caught with a large unhedged position. It is not surprising that when markets freeze, many people suddenly find themselves exposed to far more risk than they thought.
- **Your knowledge must be right.** In a real market nobody hands you a naive fan out of nowhere. Why would the fan come to you rather than one of a hundred other bookies? Probably because you know something they do not: in the lecture's version, that this fan will actually pay up if he loses. In the mortgage market the thing you know is how homeowners prepay. If you are wrong about it, the hedge locks in a number that is wrong.

*Beyond the course: whose market price?* In the World Series, "marking to market" and "marking to your model" coincide, because the bookies' odds are the odds you use to value the bet. In the mortgage application of the next section, the market price of the mortgage itself is the *mistaken* price (that is why you can sell it for more than it is worth), and your mark is the value implied by your prepayment model together with the interest-rate prices on which everyone agrees. Your hedge locks in your model's value, not the market's quote. If a lender or an auditor insists on marking your short mortgage position at the market's mistaken price, your reported profit can swing even though your cash flows are locked. Section 9.4 showed what a lender's mark can do to a leveraged fund.

## 9.9 Dynamically hedging a mortgage

### The trade

Return to the interest-rate tree of Chapter 8 (Section 8.7): today's one-year rate is $r_0 = 6\%$, and each year the rate is multiplied by $e^{0.2}$ or $e^{-0.2}$ with probability $\tfrac12$ each (volatility $\sigma = 0.20$, no drift). After one year the rate is $r_u = 6\% \times e^{0.2} = 7.3284\%$ or $r_d = 6\% \times e^{-0.2} = 4.9124\%$. Everyone in the market agrees on this tree and will trade interest-rate bets at these odds. This is the bookie of the World Series.

The security is the 8 percent, 30-year amortizing mortgage of Chapter 8 (Section 8.9): annual payment $X = 8.8827$ per 100 borrowed, remaining balance $B_1 = 99.1173$ after one year. You know the homeowners are alert and prepay optimally; Chapter 8 computed that the mortgage is then worth $V_0 = 98.8374$. The rest of the market believes the homeowners are asleep and will never prepay, so it values the same mortgage at 120.5878. (In Lecture 20 these are "98.84" and "120.58".)

So sell the mortgage short for 120.59. Selling short means you receive 120.59 now and promise to pay the buyer whatever the mortgage pays: every year the 8.8827 payment, and the whole remaining balance at the moment the homeowner prepays. If your prepayment model is right, those obligations are worth only 98.84, so your profit is

$$
120.5878 - 98.8374 = 21.7505 .
$$

(The lecture says 21.7.) The danger is interest rates. If rates fall, the mortgage pays off early and you must deliver the balance at once; if rates rise you deliver payments longer but they are worth less. You want the 21.75 *for sure*.

### Step one, with interest-rate derivatives

What exactly do you owe after one year? The tree of Chapter 8 tells you. If rates rise to 7.33 percent the homeowner does not prepay: you owe the payment 8.8827, and your remaining obligation is worth $V_u = 92.6525$, a total of $8.8827 + 92.6525 = 101.5352$. If rates fall to 4.91 percent she prepays: you owe 8.8827 plus the balance 99.1173, a total of exactly 108. (Payment plus remaining balance is always $(1 + M) \times 100 = 108$ in the first year.) The lecture's board shows 100.6 and 107.11 because it uses a coupon of 8 in place of 8.88; the logic is identical.

So the 30-year problem, for the first year, reduces to this: *with the money you have, buy 101.5352 dollars in the up state and 108 dollars in the down state.*

Suppose you can trade **interest-rate derivatives** that pay 1 dollar next year if rates go up (and nothing otherwise), or 1 dollar if rates go down. What do they cost? A student in Lecture 20 answers at once: the probability divided by one plus the interest rate. Each state has probability $\tfrac12$, and a dollar next year is worth $1/1.06$ today, so each costs

$$
\psi_u = \psi_d = \frac{0.5}{1.06} = 0.471698 .
$$

These are **state prices** (they are Chapter 5's zero-coupon prices, split by state). A dollar for sure, one of each, costs $0.943396 = 1/1.06$, as it must.

> **Worked example 9.7: the first year of the hedge**
>
> Buy 101.5352 up-derivatives and 108 down-derivatives. The cost is
>
> $0.471698 \times 101.5352 + 0.471698 \times 108 = 47.8940 + 50.9434 = 98.8374$.
>
> That is exactly $V_0$, and it has to be, because $V_0$ was *computed* as $\tfrac12(101.5352 + 108)/1.06$ by backward induction. Of the 120.5878 you received, 98.8374 buys the hedge and 21.7505 goes in your pocket.
>
> If rates fall, you collect 108, hand over 8.8827 of payment and 99.1173 of prepaid balance, and the mortgage, and your obligation, are finished. If rates rise, you collect 101.5352, hand over the 8.8827 payment, and keep 92.6525, which is exactly the value of everything you still owe. You are back in the position you started in, one year later, with the right amount of money to repeat the step.

### Going forward: replication by induction

At the up node the rate is 7.3284 percent. From there the mortgage either continues to $V_{uu} = 83.9463$ (rates up again) or to $V_{ud} = 97.1730$ (rates back to 6 percent, where, as Chapter 8 found, she still does not prepay). You owe $X + V_{uu} = 92.8291$ or $X + V_{ud} = 106.0557$. The state prices at this node are $0.5/1.073284 = 0.465860$ each, and

$$
0.465860 \times (92.8291 + 106.0557) = 92.6525 .
$$

So your 92.6525 buys next year's obligations exactly, and so on, node after node, for 30 years. This is the dynamic hedge, and the argument is the World Series argument with discounting.

> **Theorem 9.3 (dynamic replication on an interest-rate tree)**
>
> On a binomial tree with one-period rate $r_n$ at node $n$ and probabilities $\tfrac12$, let a security pay a known cash flow $c(m)$ at each node $m$ after the root (zero if nothing is paid), and stop paying at some nodes. Define its value by backward induction, $V(n) = 0$ at nodes after which nothing more is paid, and otherwise
>
> $V(n) = \dfrac{\tfrac12\big(c(n^{+}) + V(n^{+})\big) + \tfrac12\big(c(n^{-}) + V(n^{-})\big)}{1 + r_n}$.
>
> If at every node one can buy state-contingent dollars at the prices $\psi(n) = 0.5/(1 + r_n)$ per state, then starting with $V(\text{root})$ and, at each node $n$, spending one's whole wealth on $c(n^{\pm}) + V(n^{\pm})$ dollars in the two successor states, one can pay every cash flow $c(m)$ when it falls due, on every path, without adding or withdrawing money.

**Proof.** By induction along any path, the claim is: *on arriving at node $n$ (after paying $c(n)$), one holds exactly $V(n)$.* At the root this is the assumption. Suppose it holds at $n$. Buying $c(n^{+}) + V(n^{+})$ up-dollars and $c(n^{-}) + V(n^{-})$ down-dollars costs

$$
\frac{0.5}{1 + r_n}\big(c(n^{+}) + V(n^{+})\big) + \frac{0.5}{1 + r_n}\big(c(n^{-}) + V(n^{-})\big) = V(n),
$$

by the definition of $V(n)$, so it uses exactly the wealth held. Whichever successor $n'$ occurs, one receives $c(n') + V(n')$, pays $c(n')$, and keeps $V(n')$, which is the claim at $n'$. At a node after which nothing is paid, $V = 0$, so nothing remains and nothing is owed. ∎

The theorem needs only the cash flows on every node, which is the *conditional* forecast of Section 9.3: if rates follow this path, the homeowner does that. It does not need a forecast of which path will occur. And it uses the same prices the market uses, $\tfrac12$ discounted, so the derivatives dealers will trade with you even though they know nothing about prepayments: "you're never betting on prepayments with him."

### Hedging with ordinary bonds

Lecture 20 then makes the example "slightly more realistic". Suppose there is no derivatives market, but you can trade two ordinary Treasury bonds: the **short bond**, a one-year bond that turns every dollar invested today into $1.06$ next year in both states, and the **long bond**, the 30-year non-callable 9 percent bond. On the same tree the long bond is worth 140.9315 today; after one year it is worth 121.4188 if rates rise and 159.3560 if they fall, and in both cases it also pays its 9 coupon, so one unit delivers $130.4188$ or $168.3560$. (The lecture: 140.93, 121.4, 159.4, and, after it remembers the coupon, 130 and 168.)

Can two bonds do what the derivatives did? Each holding is a pair of payoffs, one per state. Two holdings with *different* shapes span every pair.

> **Lemma 9.4 (two assets span two states)**
>
> Let asset 1 pay $(u_1, d_1)$ and asset 2 pay $(u_2, d_2)$ in the two states, with $u_1 d_2 - u_2 d_1 \ne 0$. Then for any target $(u, d)$ there are unique holdings $x_1, x_2$ with $x_1 u_1 + x_2 u_2 = u$ and $x_1 d_1 + x_2 d_2 = d$. If both assets are priced by the state prices $\psi_u, \psi_d$, the portfolio costs $\psi_u u + \psi_d d$.

**Proof.** The two equations are a 2 by 2 linear system with determinant $u_1 d_2 - u_2 d_1 \ne 0$, so they have a unique solution. Its cost is $x_1(\psi_u u_1 + \psi_d d_1) + x_2(\psi_u u_2 + \psi_d d_2) = \psi_u(x_1 u_1 + x_2 u_2) + \psi_d(x_1 d_1 + x_2 d_2) = \psi_u u + \psi_d d$, which only regroups the terms (the lecture calls this "just the distributive law of arithmetic"). ∎

For the short bond (per dollar invested) $(u_2, d_2) = (1.06, 1.06)$; for the long bond $(u_1, d_1) = (130.4188, 168.3560)$. The determinant is $u_1 d_2 - u_2 d_1 = 130.4188 \times 1.06 - 1.06 \times 168.3560 = -1.06 \times 37.9372 \ne 0$ because the long bond pays different amounts in the two states. The lecture finds the holdings without any algebra. The short bond pays the same in both states, so *all* the difference between the two states must come from the long bond. The target's gap is $108 - 101.5352 = 6.4648$; the long bond's gap is $168.3560 - 130.4188 = 37.9372$. So hold

$$
x_L = \frac{6.4648}{37.9372} = 0.170408
$$

units of the long bond: the lecture's "about 1/6" (or, with its rounded numbers, "7 thirty-eighths"). Then the short bond only has to supply a constant.

> **Worked example 9.8: the root hedge with two bonds**
>
> Long bond: $0.170408 \times 140.9315 = 24.0158$ dollars. Short bond: the rest of your wealth, $98.8374 - 24.0158 = 74.8215$ dollars. Check the payoffs:
>
> Up: $0.170408 \times 130.4188 + 74.8215 \times 1.06 = 22.2244 + 79.3108 = 101.5352$.
>
> Down: $0.170408 \times 168.3560 + 74.8215 \times 1.06 = 28.6892 + 79.3108 = 108.0000$.
>
> Both targets are hit, and the cost is exactly $V_0$, as Lemma 9.4 promised. You did not need to solve for the short-bond holding separately: once the long-bond holding is right, the cost must come out to 98.8374, so the short bond gets whatever is left. (The lecture's figures are 23 dollars of the long bond and 75.8 of the one-year Treasury, from its rounded inputs.)

The direction of the hedge is worth a moment. You are *short* the mortgage, so your danger is falling rates, when the mortgage is prepaid and you must deliver the whole balance. A student in Lecture 21 thought the hedge protected against rising rates; the lecturer corrected him. The long bond gains when rates fall, so you *buy* it, and in exchange you give up some money in the up state, where you owe less.

<!-- visual:f9-4 -->

The figure shows the one-step hedge as payoff pairs. The horizontal axis is the up-state payoff and the vertical axis the down-state payoff. The short bond's payoffs lie on the 45-degree line (it pays the same in both states); the long bond's point lies above the line (it pays more when rates fall). The target $(101.5352, 108)$ is reached by going a distance along the long-bond direction and the rest along the short-bond direction. What to notice: the long-bond holding is fixed by the target's distance from the 45-degree line alone.

> **Worked example 9.9: rebalancing after rates rise**
>
> One year later rates have risen to 7.3284 percent. You hold $V_u = 92.6525$ after paying the 8.8827. The obligation next year is 92.8291 or 106.0557, a gap of 13.2267. The long bond, now a 29-year bond worth 121.4188, will be worth $103.4445$ or $139.1892$ plus its coupon of 9, that is 112.4445 or 148.1892, a gap of 35.7447. The new hedge:
>
> $x_L = 13.2267 / 35.7447 = 0.370031$ units, costing $0.370031 \times 121.4188 = 44.9288$; short bond (now yielding 7.3284 percent) $92.6525 - 44.9288 = 47.7237$.
>
> Check: up, $0.370031 \times 112.4445 + 47.7237 \times 1.073284 = 41.6080 + 51.2211 = 92.8291$; down, $0.370031 \times 148.1892 + 47.7237 \times 1.073284 = 54.8346 + 51.2211 = 106.0557$.
>
> The hedge has more than doubled, from 0.17 to 0.37 units of the long bond. At the higher rate the homeowner is far from prepaying, so the mortgage behaves more like a long bond and is more sensitive to rates. That is why the hedge must be *dynamic*: the right amount changes with every move.

If instead rates had fallen in the first year, the homeowner prepays, you deliver 108, and the position closes. The verification script runs this rebalancing rule along 2,000 random 30-year paths and finds that every payment is met and the final wealth is zero to within $2 \times 10^{-14}$ (rounding error of floating-point arithmetic).

The interactive below lets you walk the tree yourself.

<!-- visual:i9-2 -->

Choose up or down moves and watch four things: the marked value of your obligation $V$, the long-bond and short-bond holdings, the two targets for next year, and the running total of money you have added or withdrawn, which stays at zero beyond the initial 21.75. Try three experiments. First, go down at the first step: the position closes at once. Second, go up several times in a row: the long-bond hedge grows as prepayment becomes remote. Third, change the mortgage rate or the volatility: the profit and the hedge change, but the money added stays at zero, because Theorem 9.3 does not depend on the numbers.

### What can still go wrong

Lecture 21's answer is direct. You still bear two risks. If you are wrong about prepayments, the cash flows you hedged are not the ones you owe. And if the market stops being there to make the year-by-year trades, you are left unhedged. "We could be wrong. We have been wrong," the lecturer says of his own fund; "the last two years we made a lot of mistakes." A student noticed something subtle: if rates rise, homeowners never have a reason to prepay, so your prepayment theory is never put to the test, and you simply make money; your theory is tested only when rates fall. The lecturer agreed. The hedge is built assuming the theory is right; it removes interest-rate risk, not model risk.

The lecture places this kind of reasoning at the high-water mark of rational-expectations finance. It started with the Black–Scholes model of 1973; bookies, the lecturer remarks, may have known it much earlier; and many hedge funds, his own included, adopted it.

## 9.10 Average life: estimating the hedge in your head

### The real problem

Section 9.9 found the hedge ratio by running backward induction over a 30-year tree twice, once for the mortgage and once for the hedging bond. A trader on the phone cannot do that. What he needs is a quick way to judge *how much a security's price moves when interest rates move*, because the hedge ratio is the ratio of those moves: you hold enough of the hedging bond to produce the same price change as the thing you are hedging. Lecture 21 ends with the trader's rule of thumb: "duration and convexity, or average life."

### Deriving it

Take a bond with fixed cash flows $C_1, \ldots, C_T$ at years $1, \ldots, T$ (for a coupon bond $C_t = C$ for $t < T$ and $C_T = C + 100$). With a flat interest rate $r$ and no uncertainty, its present value is

$$
PV(r) = \sum_{t=1}^{T} \frac{C_t}{(1 + r)^t} .
$$

How fast does it change with $r$? Differentiate term by term. Since $\frac{d}{dr}(1 + r)^{-t} = -t(1 + r)^{-t-1}$,

$$
\frac{dPV}{dr} = -\sum_{t=1}^{T} \frac{t\, C_t}{(1 + r)^{t+1}} = -\frac{1}{1 + r} \sum_{t=1}^{T} t \cdot \frac{C_t}{(1 + r)^{t}} .
$$

The second form pulls out one factor $1/(1 + r)$. Inside the sum, each year $t$ is multiplied by the present value $C_t/(1 + r)^t$ of the cash flow paid in that year. Divide and multiply by $PV$:

$$
\frac{dPV}{dr} = -\frac{PV}{1 + r} \cdot \underbrace{\sum_{t=1}^{T} t\, w_t}_{D}, \qquad w_t = \frac{C_t/(1 + r)^t}{PV} .
$$

Assume the cash flows are not negative and $PV > 0$. Then the weights $w_t$ are nonnegative (zero in a year with no payment) and add up to 1 (their numerators add up to $PV$). So $D$ is a weighted average of the years $1, \ldots, T$, each year weighted by the share of the bond's present value that arrives in it.

> **Definition (average life)**
>
> The **average life** of a stream of fixed cash flows at the rate $r$ is $D = \sum_t t\, w_t$, with $w_t$ the share of present value paid at year $t$. Practitioners call it the **Macaulay duration**. It satisfies
>
> $\dfrac{dPV}{dr} = -\dfrac{D \cdot PV}{1 + r}$, so that $\dfrac{\Delta PV}{PV} \approx -D \cdot \dfrac{\Delta r}{1 + r}$ for small $\Delta r$.

The lecture's sentence for this is that the percentage change in the present value is the average year in which the payments come (with the factor $1/(1 + r)$, which is the same for every bond at a given rate and so cancels out of hedge ratios). The sensitivity, which looks like it needs a big calculation, is approximately something you can guess.

### Guessing average lives

The lecture's reasoning: a 10-year bond pays $C$ each year and 100 extra at the end. With no discounting and that heavy final payment, its average life would be 8 or 9; discounting shrinks the weight of the final payment, so the lecturer guesses about 7. A 30-year bond's equal coupons alone would average 15, but the final payment is heavily discounted, and he guesses 12 or 13.

> **Worked example 9.10: average lives of the 9 percent bonds at 6 percent**
>
> 10-year 9 percent bond at $r = 6\%$: $PV = \sum_{t=1}^{10} 9/1.06^t + 100/1.06^{10} = 66.2407 + 55.8395 = 122.0803$. The weighted sum of years is $\sum_t t \cdot C_t/1.06^t = 891.0565$, so $D = 891.0565/122.0803 = 7.2989$. The lecture's guess of 7 is close.
>
> 30-year 9 percent bond at 6 percent: $PV = 141.2945$, $D = 13.6413$. The lecture's 12 or 13 is a little low; the coupons, large relative to the rate, keep a lot of weight in the middle years.
>
> Sanity check by differentiation. For the 30-year bond the formula gives $dPV/dr = -13.6413 \times 141.2945/1.06 = -1{,}818.34$ per unit of $r$, that is $-0.1818$ per basis point (0.01 percentage point). Recomputing the price at $r = 6.01\%$ and $5.99\%$ and dividing the difference by 0.0002 gives the same $-1{,}818.34$.
>
> For a large move the linear rule overshoots. At $r = 7\%$ the price is 124.8181, a fall of 16.4764, while the rule predicts $-1{,}818.34 \times 0.01 = -18.1834$. The price curve bends upward (it is convex), so the true fall is smaller; this curvature is what traders call **convexity**.

Some average lives have closed forms (Exercise 16 asks for the proofs):

- A **zero-coupon bond** maturing at $T$ has all its value at $T$: $D = T$.
- A **perpetuity** paying $C$ forever has $D = (1 + r)/r$; at 6 percent, 17.67 years, although it never matures.
- A **level annuity** of $T$ years has $D = \dfrac{1 + r}{r} - \dfrac{T}{(1 + r)^T - 1}$. For $T = 30$ at 6 percent, $D = 17.6667 - 30/4.7435 = 11.3422$. This is the average life of the 8 percent mortgage *if nobody ever prepays*: its payments are a level annuity.

<!-- visual:f9-5 -->

The figure shows the present-value weights $w_t$ for three streams at 6 percent: the 10-year and 30-year 9 percent bonds and the never-prepaid 30-year mortgage (a level annuity). Each bar is the share of value paid in that year; the marker under each series is its average life, the balance point of its bars. What to notice: the bonds' final principal payments are tall bars that pull the balance point out, but for the 30-year bond the last bar is already shrunk by discounting; the annuity has no final spike and balances much earlier.

### Hedging with average lives

Let a position be worth $V_A$ with average life $D_A$, and a hedging bond be worth $P_H$ per unit with average life $D_H$. For a small rate move $\Delta r$, the position changes by about $-D_A V_A \Delta r/(1 + r)$ and $h$ units of the bond change by about $-h D_H P_H \Delta r/(1 + r)$. To cancel,

$$
h\, P_H\, D_H = V_A\, D_A \qquad\Longleftrightarrow\qquad \text{dollars in the hedging bond} = h P_H = V_A \cdot \frac{D_A}{D_H} .
$$

That is the lecture's rule: the dollars put in each bond to hedge are governed by its average life. The longer the bond, the higher its average life, the more sensitive it is, and the *less* of it you need. The products $PV \times D$ (the "dollar average life") are what must match; the dollars needed are *inversely* proportional to the hedging bond's average life.

> **Theorem 9.5 (dollar average life is additive)**
>
> If a portfolio (or a pool) consists of streams $k = 1, \ldots, K$ with values $V_k$ and average lives $D_k$, all at the same rate $r$, then the whole has value $V = \sum_k V_k$ and average life $D$ with $V D = \sum_k V_k D_k$.

**Proof.** Write $PV_t^k$ for the present value of stream $k$'s cash flow in year $t$. Then $V_k D_k = \sum_t t\, PV_t^k$. The whole pays $\sum_k C^k_t$ in year $t$, with present value $\sum_k PV^k_t$, so $V D = \sum_t t \sum_k PV^k_t = \sum_k \sum_t t\, PV^k_t = \sum_k V_k D_k$. ∎

So a hedged position, long $V_A D_A$ and short $h P_H D_H$ of dollar average life, has total dollar average life zero: it does not move, to first order, when rates move.

### The mortgage's average life

The lecture's last remark explains the hedge of Section 9.9: "The mortgage has a very short average life because it's prepaying so quickly." With optimal prepayment the mortgage's cash flows depend on rates, so the formula above does not apply directly. *Beyond the course:* practitioners use the **effective average life** (effective duration), found by shifting every rate in the tree up and down by a small amount $h$, recomputing the value by backward induction, and setting $D_{\text{eff}} = -(1 + r_0)\,[V(+h) - V(-h)]/(2h\,V)$. On the tree of Section 9.9, with $h = 0.0001$:

| Security | Value | Effective average life |
|---|---|---|
| 30-year 9% bond | 140.9315 | 13.954 |
| 10-year 9% bond | 119.8364 | 7.258 |
| 8% mortgage, never prepaid | 120.5878 | 11.426 |
| 8% mortgage, prepaid optimally | 98.8374 | 3.236 |

The bonds' effective lives are close to their flat-rate average lives (13.64 and 7.30): the tree is not flat, but nearly. The never-prepaid mortgage's is close to the annuity's 11.34. The optimally prepaid mortgage has an average life of only about 3.2 years.

Apply the hedging rule. Dollars of the long bond needed to hedge your short mortgage: $98.8374 \times 3.236/13.954 = 22.92$. The exact one-step hedge of Worked example 9.8 was 24.02. The rule of thumb is within 5 percent. Part of the difference is plausibly that the tree's first move is large (rates jump up 1.33 points or down 1.09 points) while average life is a statement about small parallel shifts of a flat rate. Now consider a trader who shares the market's mistaken belief that nobody prepays. He would compute $120.5878 \times 11.426/13.954 = 98.75$ dollars of long bond, four times the right hedge. A wrong prepayment model does not just misprice the mortgage; it produces a wrong hedge.

### Application: why inverse floaters are dangerous

*Beyond the course, using the lecture's securities.* Theorem 9.5 explains Orange County (Section 9.4). Take a pool worth 100 with average life 6, split into a floater worth 50 and an inverse floater worth 50. A floater's coupon resets with the rate each year, so after each reset it is worth about par again: it behaves like a one-year bond, with average life about 1. By additivity, $100 \times 6 = 50 \times 1 + 50 \times D_{IF}$, so

$$
D_{IF} = \frac{600 - 50}{50} = 11 .
$$

The inverse floater, carved from a 6-year pool, is as sensitive as an 11-year bond. A rise in rates of 2 points (an illustrative size; the lecture says only that in 1994 rates "skyrocketed for the year") costs the pool about $6 \times 0.02/1.06 = 11.3$ percent of its value, but the inverse floater about $11 \times 0.02/1.06 = 20.8$ percent, and more if the floater takes a larger share of the pool (Exercise 17). Tranching moves rate sensitivity around without destroying it, and an unhedged buyer of the concentrated piece holds all of it.

> **Warning: the limits of average life**
>
> Average life measures the response to a *small*, *parallel* shift of a *flat* rate. For an ordinary bond it overstates the loss from a large rise in rates (and understates the gain from a large fall), because the price curve is convex (Worked example 9.10). For mortgages it can fail in the other direction: as rates fall, prepayments speed up and the average life shrinks, so the mortgage gains less and less from further falls. Chapter 8 (Section 8.10) called this negative convexity. That is why a mortgage hedge must be rebalanced, as in Worked example 9.9, and why average life is a guide to the hedge, not a substitute for the tree.

## 9.11 Exercises

1. **(Concept)** Give the three reasons from Lecture 19 why investors pay more for shares of an agency pass-through pool than a bank would pay to keep the same loans, and explain how a higher price for mortgages becomes a lower mortgage rate. Which risk of the loans does pooling *not* diversify away, and why?
2. **(Computation)** A pool pays 2,000 dollars a month. It is cut into a floater paying $800 + 150(r - 4)$, an inverse floater paying $800 - 150(r - 4)$ (with $r$ the index rate in percent) and a residual of 400 that absorbs any surprise in the pool's cash. (a) Find the three payments at $r = 2$, 4 and 7, and check that they add up to 2,000. (b) At what rate does the inverse floater's payment reach zero? (c) At $r = 7$ an unexpected wave of defaults cuts the pool's cash for the month to 1,700. Who absorbs the shortfall, and what does each tranche receive?
3. **(Proof)** A capital structure has contiguous tranches $[a_k, d_k]$, $k = 1, \ldots, K$, with $a_1 = 0$ and $a_{k+1} = d_k$. Prove that for every pool loss $L \ge 0$ the tranche losses $\ell_k(L) = \min\{\max\{L - a_k, 0\}, d_k - a_k\}$ add up to $\min\{L, d_K\}$: losses are neither created nor destroyed by the waterfall until the whole structure is exhausted.
4. **(Computation)** An originator lends 500 to subprime homeowners and issues 400 of AAA, 40 of AA, 25 of A and 25 of BBB bonds. It sells the residual for 22 and pays brokers 9. Find the overcollateralization, the originator's cash after paying the brokers, and its profit as a percentage of the loans.
5. **(Computation)** Redo the loss-severity calculation of Worked example 9.4 for a loan of 1 dollar with a 10 percent coupon, a foreclosure that takes 2 years, a sale price of 0.70, a broker's commission of 0.06 and unpaid taxes of 0.04.
6. **(Computation)** Use the capital structure of Section 9.5 (excess spread 6, overcollateralization 2, BBB 5, A 5, AA 7, AAA 81) with a severity of 50 percent. (a) If 30 percent of borrowers default, find each tranche's loss as a percentage of its size. (b) Find the default rates at which the AA and the AAA tranches first lose money. (c) If 70 percent of borrowers refinance before any default and only the remaining 30 percent can default, show that the AAA tranche can never lose, whatever fraction of those 30 percent defaults.
7. **(Concept and computation)** *Beyond the course.* A CDO holds the BBB tranches (attachment 8, detachment 13, as in Section 9.5) of ten equal deals, and its senior tranche absorbs losses on the BBB portfolio above 30 percent. Scenario A: two deals lose 20 percent of their pools and eight lose 4 percent. Scenario B: all ten lose 12 percent. Compare the average pool loss, the BBB portfolio's loss and the CDO senior tranche's loss in the two scenarios. What does the comparison say about the assumption behind CDOs?
8. **(Computation)** A fund buys a bond for 200 with a 25 percent margin. (a) What is its leverage? (b) The price falls 12 percent. Find the fund's new equity and its return on equity. (c) The lender keeps a 25 percent margin requirement on the new price. How much must the fund repay? (d) If the lender instead seizes the bond and sells it in a fire sale for 160, what is left for the fund?
9. **(Computation)** Bookies take bets on a single game at 60 to 40 for the Yankees. A fan bets 150 at even odds on the Phillies. Find your expected profit, the bookie bet that locks it in, and verify the totals in both outcomes. How much could you borrow today against the hedged position, at zero interest?
10. **(Computation)** A fan bets 100 at even odds on a best-of-five series (first to three wins); the Yankees win each game with probability 0.55 and bookies bet game by game at those odds. (a) Compute $V(0, 0)$, $V(1, 0)$ and $V(0, 1)$, and the probability that the Yankees win the series. (b) Find the hedge bet at the root and check that it is fair. (c) Verify that the paths YYY and PPP both end with exactly $V(0, 0)$, listing every bet.
11. **(Computation)** For the series of Exercise 10, find the static hedge a sophisticated bookie would accept on the whole series, check that it is fair at the series odds, and compare its payoff when the Phillies win with the total of the dynamic bets on path PPP in Exercise 10(c). Explain the coincidence.
12. **(Proof)** In Theorem 9.2 your own beliefs about the games never appear. Prove that if the bookies bet at odds $q$ per game, the dynamic hedge locks in the value computed by backward induction *at $q$*, whatever probability you believe. Illustrate with one game: the fan bets 100 at even odds on the Phillies, you believe the Yankees win with probability 0.7, and the bookies offer 65 to 35.
13. **(Computation)** On a one-step tree with $r_0 = 5\%$ and probabilities $\tfrac12$, you must have 95 next year if rates rise and 104 if they fall. You can trade a one-year bond (1.05 per dollar invested in both states) and a long bond paying, including its coupon, 112 if rates rise and 135 if they fall. (a) Find the state prices and the long bond's price. (b) Find the long-bond and short-bond holdings that hit the targets, and check that their cost equals the state-price value of the targets. (c) Suppose interest-rate derivatives also trade at the state prices but the long bond trades at 120. Construct an arbitrage.
14. **(Computation)** On the tree of Section 9.9 ($r_0 = 6\%$, $\sigma = 0.2$), a security pays 10 at date 1 if rates rise and then 110 at date 2 in either state; if rates fall at date 1 it pays 110 at date 1 and nothing afterwards. (a) Value it by backward induction. (b) You sell it for 107. Describe the dynamic hedge with state-contingent dollars at the root, and with the one-year bond at the up node, and verify that every payment is met. What is your locked-in profit?
15. **(Computation)** (a) Find the price and the average life of a 5-year bond with a 6 percent annual coupon at a flat rate of 4 percent. (b) Use the average life to predict the price change for a rise of 1 basis point, and compare with the exact change. (c) Give the average lives of a 10-year zero-coupon bond and of a perpetuity at 5 percent.
16. **(Proof)** Prove that (a) a zero-coupon bond maturing at $T$ has average life $T$; (b) a perpetuity has average life $(1 + r)/r$; (c) a level annuity of $T$ years has average life $\dfrac{1 + r}{r} - \dfrac{T}{(1 + r)^T - 1}$. For (c), use (b), the fact that shifting every cash flow $T$ years later adds $T$ to the average life, and Theorem 9.5 applied with a negative holding. Evaluate (c) for $T = 30$, $r = 6\%$.
17. **(Application)** (a) You own a mortgage pool worth 50 million dollars with an effective average life of 4 years. How many dollars of the 10-year 9 percent bond (average life 7.2989) must you sell short to hedge it? How many dollars of the 30-year 9 percent bond (13.6413)? A colleague who believes nobody prepays uses an average life of 11 and the 30-year bond: how large is his hedge? (b) A pool worth 100 with average life 6 is split into a floater worth 60 (average life 1) and an inverse floater worth 40. Find the inverse floater's average life and its approximate percentage loss if rates rise by 2 points at a rate of 6 percent.

### Solutions

> **Solution 9.1**
>
> The three reasons: (1) *diversification*: a national pool mixes loans from many regions, so a local disaster such as Peoria's employers failing hits only a small part of it; (2) *less adverse selection*: entry is by automatic criteria (credit rating, job record, loan-to-value of at most 80 percent), so a buyer need not fear being handed the worst loans; (3) *resale*: every buyer knows exactly what the seller knows, so shares can be resold instead of being held for 30 years.
>
> Each reason makes investors willing to pay more for a given stream of promised payments. The homeowner is *selling* that stream; a higher price for the same payments means that for a given loan amount the homeowner promises less, that is, pays a lower interest rate. The lecturer estimates at least one percentage point.
>
> Pooling does not diversify away *prepayment risk driven by interest rates*. When rates fall, homeowners all over the country refinance together, so the risk is common to every loan in the pool and every share bears it pro rata. Diversification only removes risks that are not common to the items averaged (Chapter 7, Section 7.4).

> **Solution 9.2**
>
> (a) At $r = 2$: floater $800 + 150(-2) = 500$, inverse floater $800 + 300 = 1{,}100$, residual 400; total $500 + 1{,}100 + 400 = 2{,}000$. At $r = 4$: 800, 800, 400; total 2,000. At $r = 7$: floater $800 + 450 = 1{,}250$, inverse floater $800 - 450 = 350$, residual 400; total 2,000.
>
> (b) $800 - 150(r - 4) = 0$ gives $r - 4 = 800/150 = 5.3333$, so $r = 9.3333$ percent. Above that the inverse floater would have to pay; in practice it is floored at 0 and the floater capped at 1,600.
>
> (c) The residual absorbs surprises first. The shortfall is $2{,}000 - 1{,}700 = 300 < 400$, so the floater still gets 1,250, the inverse floater 350, and the residual $400 - 300 = 100$. Check: $1{,}250 + 350 + 100 = 1{,}700$. Only a shortfall above 400 would reach the other two pieces.

> **Solution 9.3**
>
> Tranche $k$'s loss is the length of the overlap of the interval $[a_k, d_k]$ with $[0, L]$. Check the three cases: if $L \le a_k$ the overlap is empty and $\max\{L - a_k, 0\} = 0$; if $a_k < L < d_k$ the overlap is $[a_k, L]$, of length $L - a_k$, and the formula gives $\min\{L - a_k, d_k - a_k\} = L - a_k$; if $L \ge d_k$ the overlap is the whole tranche, of length $d_k - a_k$, which the minimum returns.
>
> The intervals $[a_1, d_1], [a_2, d_2], \ldots, [a_K, d_K]$ meet only at endpoints and together cover $[0, d_K]$, because $a_1 = 0$ and each starts where the last ended. So the sum of the overlaps is the length of $[0, d_K] \cap [0, L] = [0, \min\{L, d_K\}]$, which is $\min\{L, d_K\}$. ∎ (Single points have length zero, so the shared endpoints do not matter.) For example, with the structure of Section 9.5 and $L = 16$: $6 + 2 + 5 + 3 + 0 + 0 = 16$.

> **Solution 9.4**
>
> Bonds: $400 + 40 + 25 + 25 = 490$. Overcollateralization: $500 - 490 = 10$ (2 percent of the loans, as in the lecture's deal). Cash received: $490 + 22 = 512$. After brokers: $512 - 9 = 503$. The originator lends 500 and keeps $503 - 500 = 3$, which is $3/500 = 0.6$ percent of the loans.

> **Solution 9.5**
>
> Servicer advances: $0.10 \times 2 = 0.20$. Broker: 0.06. Taxes: 0.04. Shortfall on the sale: $1.00 - 0.70 = 0.30$. Severity: $0.20 + 0.06 + 0.04 + 0.30 = 0.60$, that is 60 cents lost per dollar of loan. Compared with the lecture's loan, the longer foreclosure (2 years instead of 1.5) and the higher coupon (10 instead of 8 percent) raise the advances from 0.12 to 0.20. In real life the delay also raises the unpaid taxes; here the taxes are simply given as 0.04.

> **Solution 9.6**
>
> Attachment points: BBB 8 to 13, A 13 to 18, AA 18 to 25, AAA from 25.
>
> (a) $L = 100 \times 0.30 \times 0.50 = 15$. Excess spread and overcollateralization absorb 8; the BBB loses $\min\{15 - 8, 5\} = 5$, that is 100 percent; the A loses $\min\{15 - 13, 5\} = 2$, that is $2/5 = 40$ percent; the AA and AAA lose 0. Check: $8 + 5 + 2 = 15$.
>
> (b) The AA first loses when $L > 18$: $100 f \times 0.5 > 18$ gives $f > 0.36$. The AAA first loses when $L > 25$: $f > 0.50$.
>
> (c) If only 30 percent of borrowers can default, the largest possible pool loss (all of them default) is $100 \times 0.30 \times 0.50 = 15 < 25$. So the AAA can never be reached, nor the AA (which needs more than 18).

> **Solution 9.7**
>
> Average pool loss: A, $(2 \times 20 + 8 \times 4)/10 = 7.2$ percent; B, 12 percent.
>
> BBB losses (tranche from 8 to 13, size 5). In A, the two deals at 20 exceed 13, so their BBBs are wiped out (100 percent); the eight at 4 are below 8, so their BBBs lose nothing. The BBB portfolio loses $2/10 = 20$ percent. In B, each BBB loses $(12 - 8)/5 = 80$ percent, so the portfolio loses 80 percent.
>
> CDO senior tranche (above 30 percent of the BBB portfolio, size 70): in A, a 20 percent loss does not reach it; it loses 0. In B, it loses $(80 - 30)/70 = 71.4$ percent of its size.
>
> Scenario B has a pool loss less than twice that of A, yet the "AAA" of the CDO goes from untouched to almost destroyed. A BBB tranche is a near all-or-nothing bet on a narrow band of losses, so a portfolio of BBBs is safe only if the deals fail *independently*. A common shock, such as a nationwide fall in house prices, moves all deals into the band together. The assumption behind re-tranching BBBs was diversification across regions, exactly the assumption a national shock destroys.

> **Solution 9.8**
>
> (a) Equity $0.25 \times 200 = 50$, loan 150; leverage $200/50 = 4$.
>
> (b) New price $200 \times 0.88 = 176$; equity $176 - 150 = 26$; return on equity $26/50 - 1 = -48$ percent, which is 4 times the $-12$ percent price change.
>
> (c) The lender will lend at most $0.75 \times 176 = 132$, so the fund must repay $150 - 132 = 18$, more than two thirds of its remaining equity of 26, in cash.
>
> (d) The lender takes 150 of the 160 and the fund is left with $160 - 150 = 10$, a fifth of its original 50.

> **Solution 9.9**
>
> Expected profit: $0.6 \times 150 - 0.4 \times 150 = 30$. Hedge with a bookie: give up 120 if the Yankees win, collect 180 if the Phillies win. Fair at 3 to 2: $0.6 \times 120 = 72 = 0.4 \times 180$.
>
> Yankees win: $150 - 120 = 30$. Phillies win: $-150 + 180 = 30$. You could borrow 30 today, and at the end use the 30 of net winnings to repay it, owing nothing net.

> **Solution 9.10**
>
> (a) Work backwards with $V(3, b) = 100$, $V(a, 3) = -100$ and $V(a, b) = 0.55\,V(a + 1, b) + 0.45\,V(a, b + 1)$:
>
> $V(2, 2) = 55 - 45 = 10$. $V(2, 1) = 55 + 0.45 \times 10 = 59.5$. $V(1, 2) = 0.55 \times 10 - 45 = -39.5$. $V(2, 0) = 55 + 0.45 \times 59.5 = 81.775$. $V(1, 1) = 0.55 \times 59.5 + 0.45 \times (-39.5) = 32.725 - 17.775 = 14.95$. $V(0, 2) = 0.55 \times (-39.5) - 45 = -66.725$.
>
> $V(1, 0) = 0.55 \times 81.775 + 0.45 \times 14.95 = 44.97625 + 6.7275 = 51.70375$. $V(0, 1) = 0.55 \times 14.95 + 0.45 \times (-66.725) = 8.2225 - 30.02625 = -21.80375$.
>
> $V(0, 0) = 0.55 \times 51.70375 + 0.45 \times (-21.80375) = 28.43706 - 9.81169 = 18.62538$.
>
> Probability the Yankees win: $V(0, 0) = 100(2P - 1)$ gives $P = (1 + 0.1862538)/2 = 0.5931269$.
>
> (b) Root hedge: give up $51.70375 - 18.62538 = 33.07837$ if the Yankees win game 1, collect $18.62538 + 21.80375 = 40.42913$ if not. Fair: $0.55 \times 33.07837 = 18.19310 = 0.45 \times 40.42913$.
>
> (c) Path YYY: bets at $(0, 0)$, $(1, 0)$, $(2, 0)$ each lose $V(\text{next}) - V(\text{now})$: $33.07837$, $81.775 - 51.70375 = 30.07125$, $100 - 81.775 = 18.225$, total 81.37462. Fan bet $+100$. Total $100 - 81.37462 = 18.62538$.
>
> Path PPP: bets at $(0, 0)$, $(0, 1)$, $(0, 2)$ each win $V(\text{now}) - V(\text{next})$: $40.42913$, $-21.80375 + 66.725 = 44.92125$, $-66.725 + 100 = 33.275$, total 118.62538. Fan bet $-100$. Total $18.62538$.

> **Solution 9.11**
>
> The static hedge pays $V(0, 0) - 100 = -81.37462$ if the Yankees win the series and $V(0, 0) + 100 = 118.62538$ if the Phillies win. Fair at the series odds: $0.5931269 \times 81.37462 = 48.26550$ and $0.4068731 \times 118.62538 = 48.26550$.
>
> On path PPP the dynamic bets total exactly 118.62538, the static hedge's payoff, and on path YYY they total $-81.37462$. This is no coincidence: by Theorem 9.2 the fan bet plus all dynamic bets equals $V(0, 0)$ on every path, so the dynamic bets add up to $V(0, 0) - (\text{fan payoff})$, which is precisely the static hedge's payoff. The game-by-game bets *replicate* the whole-series bet, path by path.

> **Solution 9.12**
>
> Define $V^q$ by backward induction at the bookies' odds: $V^q(n) = q\,V^q(n^{+}) + (1 - q)\,V^q(n^{-})$, with the fan bet's payoffs at the end. Theorem 9.2, applied with $q_n = q$ at every node, shows that each bet $h_n = (-(V^q(n^{+}) - V^q(n)),\ -(V^q(n^{-}) - V^q(n)))$ is fair at the bookies' odds, so the bookies accept it, and that the fan bet plus all bets equals $V^q(\text{root})$ on every path. The proof used only the bookies' odds and the definition of $V^q$; no other probability appears. So the locked-in amount is $V^q(\text{root})$ whatever you believe. ∎
>
> One game: $V^q = 0.65 \times 100 - 0.35 \times 100 = 30$. Hedge: give up 70 if the Yankees win, collect 130 if they lose; fair since $0.65 \times 70 = 45.5 = 0.35 \times 130$. Totals: $100 - 70 = 30$ and $-100 + 130 = 30$. Your belief of 0.7 would have given an expected value of 40, but that number plays no role: the 30 is locked in by the bookie's price.

> **Solution 9.13**
>
> (a) State prices $\psi_u = \psi_d = 0.5/1.05 = 0.476190$. Long bond: $0.476190 \times (112 + 135) = 117.6190$.
>
> (b) The short bond has no gap, so the long bond must supply the whole gap: $x_L = (104 - 95)/(135 - 112) = 9/23 = 0.391304$ units. Then $0.391304 \times 112 + 1.05\,S = 95$ gives $S = (95 - 43.8261)/1.05 = 48.7371$ dollars in the one-year bond. Check down: $0.391304 \times 135 + 48.7371 \times 1.05 = 52.8261 + 51.1739 = 104$. Cost: $0.391304 \times 117.6190 + 48.7371 = 46.0248 + 48.7371 = 94.7619$, and the targets' value is $0.476190 \times (95 + 104) = 94.7619$. They agree (Lemma 9.4).
>
> (c) At 120 the long bond is dear relative to the derivatives. Sell one long bond for 120 and buy 112 up-dollars and 135 down-dollars for $117.6190$. Next year the derivatives pay exactly what you owe on the bond in either state, and you keep $120 - 117.6190 = 2.3810$ today.

> **Solution 9.14**
>
> Rates: $r_u = 7.3284\%$. (a) At the up node the remaining payment, 110 next year, is certain: value $110/1.073284 = 102.4892$. At the root: $V_0 = \big[\tfrac12(10 + 102.4892) + \tfrac12(110)\big]/1.06 = (56.2446 + 55)/1.06 = 104.9477$.
>
> (b) Sell for 107 and keep $107 - 104.9477 = 2.0523$. With the remaining 104.9477, buy $10 + 102.4892 = 112.4892$ up-dollars (cost $0.471698 \times 112.4892 = 53.0609$) and 110 down-dollars (cost $0.471698 \times 110 = 51.8868$); total $104.9477$. If rates fall, collect 110 and pay the 110 owed; done. If rates rise, collect 112.4892, pay 10, and invest the remaining 102.4892 in the one-year bond at 7.3284 percent, which returns $102.4892 \times 1.073284 = 110$, exactly the final payment. Every payment is met, nothing more is ever added, and the profit is 2.0523 for sure.

> **Solution 9.15**
>
> (a) Present values of the cash flows 6, 6, 6, 6, 106 at 4 percent: 5.7692, 5.5473, 5.3340, 5.1288, 87.1243; total $P = 108.9036$. Weighted years: $1(5.7692) + 2(5.5473) + 3(5.3340) + 4(5.1288) + 5(87.1243) = 5.7692 + 11.0947 + 16.0019 + 20.5154 + 435.6217 = 489.0029$. Average life $D = 489.0029/108.9036 = 4.4902$ years.
>
> (b) Predicted change: $-D \cdot P \cdot \Delta r/(1 + r) = -4.4902 \times 108.9036 \times 0.0001/1.04 = -0.047019$. Exact: the price at 4.01 percent is $108.856637$, a change of $-0.047006$. They agree to about 0.03 percent of the change.
>
> (c) Zero-coupon: 10 years. Perpetuity at 5 percent: $1.05/0.05 = 21$ years.

> **Solution 9.16**
>
> (a) A zero has a single cash flow at $T$, so $w_T = 1$ and $D = T \times 1 = T$.
>
> (b) A perpetuity is worth $PV = C/r$ (the geometric series $\sum_{t \ge 1} C(1 + r)^{-t} = C/r$). Then $dPV/dr = -C/r^2$, and from $dPV/dr = -D \cdot PV/(1 + r)$ we get $D = -(1 + r)\dfrac{dPV/dr}{PV} = (1 + r)\dfrac{C/r^2}{C/r} = \dfrac{1 + r}{r}$. (The derivation of $dPV/dr$ in Section 9.10 holds term by term for an infinite stream, since the series of derivatives converges for $r > 0$.)
>
> (c) Shifting a stream $T$ years later multiplies every present value by the same factor $(1 + r)^{-T}$, so the weights $w_t$ are unchanged but each sits at year $t + T$: the average life rises by exactly $T$. An annuity of $T$ years equals a perpetuity starting now minus a perpetuity starting after year $T$. Their values are $C/r$ and $(C/r)(1 + r)^{-T}$, and their average lives $(1 + r)/r$ and $T + (1 + r)/r$. Theorem 9.5 holds for negative holdings too (its proof only uses that sums can be regrouped), so with $V_A = (C/r)\big(1 - (1 + r)^{-T}\big)$,
>
> $V_A D_A = \dfrac{C}{r} \cdot \dfrac{1 + r}{r} - \dfrac{C}{r}(1 + r)^{-T}\Big(T + \dfrac{1 + r}{r}\Big) = \dfrac{C}{r}\Big[\dfrac{1 + r}{r}\big(1 - (1 + r)^{-T}\big) - T(1 + r)^{-T}\Big]$.
>
> Dividing by $V_A$: $D_A = \dfrac{1 + r}{r} - \dfrac{T(1 + r)^{-T}}{1 - (1 + r)^{-T}} = \dfrac{1 + r}{r} - \dfrac{T}{(1 + r)^T - 1}$, multiplying the second fraction's top and bottom by $(1 + r)^T$.
>
> For $T = 30$, $r = 0.06$: $1.06^{30} = 5.743491$, so $D = 17.666667 - 30/4.743491 = 17.666667 - 6.324456 = 11.342211$ years, the never-prepaid mortgage's average life in Section 9.10.

> **Solution 9.17**
>
> (a) Dollars of hedge $= V_A D_A/D_H$. With the 10-year bond: $50 \times 4/7.2989 = 27.40$ million. With the 30-year bond: $50 \times 4/13.6413 = 14.66$ million. The colleague: $50 \times 11/13.6413 = 40.32$ million, almost three times too much. If rates rise, his oversized short position in the long bond gains more than the pool loses, but if rates fall, it loses far more than the pool gains, and the pool gains little because of prepayment.
>
> (b) Additivity: $100 \times 6 = 60 \times 1 + 40 \times D_{IF}$, so $D_{IF} = (600 - 60)/40 = 13.5$ years. Loss for a 2-point rise: about $13.5 \times 0.02/1.06 = 25.5$ percent of its value (the pool loses about 11.3 percent). The larger the floater's share, the smaller and more sensitive the inverse floater.

## 9.12 Summary

Behind every mortgage stands a hierarchy. Homeowners sell promises backed by their houses; banks originate and service them; the agencies pool them into pass-throughs, whose diversification, standardization and resaleability lowered mortgage rates by a percentage point or more; investment banks cut the pools into tranches tailored to clienteles, such as floaters and inverse floaters, with residual pieces taking the risks no one else wanted; hedge funds bought the residuals with borrowed money and hedged them. The same collateral is used again and again (pyramiding) and backs many promises at once (tranching). Subprime securitization applied the same logic to riskier borrowers, protecting the AAA bonds with excess spread, overcollateralization and subordinated tranches; the waterfall made them look safe under stress scenarios drawn from a history that contained no nationwide house-price collapse, and CDOs re-tranched the most fragile pieces again.

Hedging means adding trades so that the risks you do not understand cancel, leaving only the bet you understand. Its profit comes from trading the same payoffs at two different prices, which is arbitrage resting on replication. When the counterparty only trades one step at a time, dynamic hedging still works: mark your position to market at every node, and before every step make the fair bet that offsets the next change in the mark. The telescoping sum guarantees the same result on every path, so a billion scenarios are handled two at a time. On the interest-rate tree the same construction, with state prices $0.5/(1 + r)$ or with a short and a long bond, replicates a mortgage's predicted cash flows, locking in the gap between the market's price and your model's value. The hedge must be rebalanced as rates move, and it relies on your prepayment model being right and on the market being there to trade.

Average life, the present-value-weighted average year of a stream's cash flows, approximates the stream's sensitivity to rates: $dPV/dr = -D \cdot PV/(1 + r)$. It lets a trader estimate hedge ratios at a glance, and it explains why a quickly prepaying mortgage needs a small hedge and why an inverse floater is so dangerous.

- A pass-through gives every share the same fraction of every cash flow; tranching breaks that symmetry, and under common state prices the tranches' values add up to the pool's (Theorem 9.1).
- Tranche loss is $\min\{\max\{L - a, 0\}, d - a\}$; senior tranches are safe only while pool losses stay below their attachment points.
- Leverage multiplies returns; a margin call forces sales when prices are already falling.
- Dynamic hedge: bet $V(\text{now}) - V(\text{next})$ at fair odds each step; the total is $V(\text{start})$ on every path (Theorem 9.2).
- Replication on a rate tree: hold $c + V$ in each successor state; cost equals the backward-induction value (Theorem 9.3, Lemma 9.4).
- Average life $D = \sum_t t\,w_t$; hedge dollars $= V_A D_A/D_H$; dollar average life is additive (Theorem 9.5).

## Sources

Course materials (ECON 251, Financial Theory, Professor John Geanakoplos, Yale University, Open Yale Courses, https://oyc.yale.edu/economics/econ-251):

- Lecture 19, "History of the Mortgage Market: A Personal Narrative" (the players, the amortizing mortgage, pass-through pools and why they lower rates, market sizes, CMOs, floaters, inverse floaters and residuals, collateral reuse, Kidder Peabody's inventory strategy, conditional prediction and prepayment modeling, hedge funds, Orange County, the 1998 margin call and auction, the leverage cycle, the subprime deal structure, loss severity and the AAA argument, credit default swaps, CDOs and CDO-squareds, the 2007 BBB index). [Lecture 19](https://oyc.yale.edu/economics/econ-251/lecture-19).
- Lecture 20, "Dynamic Hedging" (what hedging is, the World Series with a static hedge on the whole series and with game-by-game bets, the 30-year 8 percent mortgage sold short at 120.58 against a value of 98.84, hedging with interest-rate derivatives, hedging with a one-year bond and the 30-year 9 percent bond). [Lecture 20](https://oyc.yale.edu/economics/econ-251/lecture-20).
- Lecture 21, "Dynamic Hedging and Average Life" (hedging as arbitrage and replication, dynamic hedging as marking to market, the changing game-by-game bets and the students' questions, what the hedger relies on, the hedge with the long and short bonds, derivation and interpretation of average life, and its use by traders). [Lecture 21](https://oyc.yale.edu/economics/econ-251/lecture-21).
- Lecture 18, "Modeling Mortgage Prepayments and Valuing Mortgages", end of lecture (the World Series hedging problem as posed). [Lecture 18](https://oyc.yale.edu/economics/econ-251/lecture-18).

Earlier chapters of this book used here: Chapter 5 (marking to market, state and zero-coupon prices, remaining balances), Chapter 7 (diversification, iterated expectations, the World Series), Chapter 8 (interest-rate trees, the 8 percent mortgage, prepayment models and negative convexity). Chapter 11 continues the history with the leverage cycle and the crisis.

All worked examples marked "original numbers" and all exercises are the author's; the lecture's own examples (the World Series at 60 percent, the 8 percent mortgage on the 6 percent, 20 percent volatility tree, the subprime deal) are recomputed exactly, and differences from the lecture's rounded board figures are noted where they occur. The course's problem sets are not part of the retained materials, so no exercise is adapted from them. Sections marked "Beyond the course" (the CDO fragility illustration, effective average life on the tree, the inverse floater's average life, and the remark on whose price is used to mark) are the author's extensions.

Supplementary (not course materials):

- F. R. Macaulay, *Some Theoretical Problems Suggested by the Movements of Interest Rates, Bond Yields and Stock Prices in the United States since 1856*, National Bureau of Economic Research, 1938: the origin of the duration measure called average life here.
- F. Black and M. Scholes, "The Pricing of Options and Corporate Liabilities", *Journal of Political Economy* 81 (1973): the dynamic-replication argument the lecture credits as the start of this way of thinking.
