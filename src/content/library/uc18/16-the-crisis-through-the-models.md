## 16.1 A chain of promises

In the summer of 2007 nothing in the arithmetic of a single mortgage had changed. A family in Texas owed the same sum on the same house. Yet within eighteen months the largest banks in the United States and Europe had to be rescued, short-term lending between financial firms had almost stopped, and the world economy was entering its deepest recession since the 1930s. How can a loss on one class of loans, which was small next to the total wealth of the world, bring that about?

Parts 1 and 2 of this book give you the pieces of an answer, but they were built one at a time. Chapters 1 to 5 studied finance: balance sheets and leverage, moral hazard and monitoring, maturity transformation and runs, liquidity and diversification, collateral and amplification. Chapters 6 to 15 studied the economy as a whole: output and the multiplier, IS-LM, aggregate supply and demand, inflation, open economies, fiscal and monetary policy. This chapter puts them together. The course does it in two lectures, one that reviews the financial models and uses them to explain how the crisis began (the lecture on the financial crisis and our models), and one that follows the crisis from 2008 to 2014 and asks where we stand (the lecture "The Crisis: Where Are We?"). The second lecture is built around three words, *deleveraging*, *quantitative easing* and *tapering*.

The plan has one thread. A crisis, in the course's account, is a chain of promises, each of which looked safe on its own:

1. Households borrowed against houses, and the lenders thought the loans were safe because house prices were rising (Section 16.9).
2. Banks sold the loans to "factories" that pooled them, so that each investor held a sliver of thousands of loans and risk was thought to have vanished (Sections 16.3 to 16.5).
3. Because the bank no longer kept a stake in the loan, nobody had a reason to check the borrower (Section 16.6).
4. The factories financed thirty-year assets with three-month borrowing, and the banks guaranteed them (Sections 16.7 and 16.8).
5. When confidence went, the short-term lenders ran, the guarantees were called, and banks that were already highly leveraged had to shrink (Section 16.10).
6. Households, banks and then governments tried to reduce their debts at the same time, and policy had to respond (Sections 16.9 to 16.12).

Every step uses a model you have already met, so we will use the book's own notation and cross-refer to it rather than rebuild it. Where the lecture's slides carry charts whose data the course materials do not let us reproduce, we say so, describe only what the slide's title tells us, and keep the arithmetic to numbers we can check.

<!-- visual:f16-1 -->

The figure is a map of the chapter. Read it from left to right: each box is a model from an earlier chapter, and each arrow is a link in the chain above. Notice that the chain has a feedback arrow from the last box back to the first: deleveraging lowers asset prices, which lowers the value of the collateral behind the first loans.

## 16.2 The toolbox: what banks are for, and how they can fail

The lecture opens with a review of what the course has taught about the financial system. We restate it in four statements, because the crisis story is a story about which of them was violated.

1. **Monitoring** (Holmström–Tirole, Chapter 2). A bank that has money at stake in a project can check on the entrepreneur and make it harder for her to shirk. Projects that could not be financed by small, uninformed investors can therefore be financed. The key result was that a bank must hold a minimum stake, $I_B(\beta) = c\,p_L/(\beta\,\Delta p)$, for its promise to monitor to be credible.
2. **Maturity transformation** (Diamond-Dybvig, Chapter 3). Savers wish to keep their money liquid, projects take years. A bank that borrows short and lends long lets both sides get what they want, but it is exposed to a run, which can be an equilibrium even if the bank is solvent.
3. **Diversification** (the liquidity model of Chapter 4 and the lecture's remark). If a bank's loans all depend on one local shock, there may be too much liquidity where it is not needed and too little where it is. Diversifying across regions and sectors spreads the risk.
4. **Amplification** (Chapters 1 and 5). Debt makes losses larger relative to equity. A fall in asset values lowers net worth, which lowers the ability to borrow and invest, which lowers asset values again.

Three of the four are good news about finance: monitoring, liquidity and diversification explain why a financial system is useful. The fourth is bad news. The course's point, which the lecture presents with two newspaper pieces as background reading, is that financial innovation can do much good but has a tendency to excess. The question for the rest of the chapter is how an innovation that was supposed to deliver the second and third benefits (long-term finance for households and diversification for banks) ended up destroying the first (monitoring) and triggering the fourth (amplification).

| Idea | Model | What goes right | What went wrong in 2007 to 2008 |
|---|---|---|---|
| Monitoring | Holmström–Tirole | Banks with a stake check borrowers | The bank's stake was sold: $I_B = 0$ |
| Maturity transformation | Diamond-Dybvig | Liquid savings fund long projects | Factories funded 30-year mortgages with 3-month paper, and could be run on |
| Diversification | Tirole liquidity model | Local shocks are shared | Pools held one common risk, house prices |
| Amplification | Balance sheets, Kiyotaki-Moore | (none: it is a hazard) | Leverage turned small losses into forced sales |

## 16.3 Diversification, and its limits

### The real problem

A bank that lends only in one place is a bet on that place. The lecture's example is Texas in the late 1980s. Texas is an oil economy; when the price of oil fell, many Texan companies and households could not keep paying their mortgages, and Texas banks collapsed. Their loans were *monitored* (the bank in the picture is next door to the borrower) but they were not *diversified*.

The lecture mentions two solutions that were tried. One was to build banks that lend in many states, as Bank of America did. The other was **securitization**: a bank sells its mortgages to a specialized firm that bundles mortgages from many places and sells claims on the bundle to investors worldwide. Securitization is the subject of Section 16.4. First we need to understand what diversification can and cannot do, because the gap between the two is the heart of the crisis.

### Intuition, and where it breaks

The intuition is the old advice not to put all your eggs in one basket. One loan defaults or does not. A thousand loans produce a default *rate* that is much more predictable. The analogy breaks if all the eggs are in baskets that sit on the same shelf: when the shelf collapses, they all break together. In mortgages the shelf is the national housing market.

### Definition and notation

Take $N$ loans. Loan $i$ loses a fraction $D_i$ of its value, where $D_i$ is a random variable. Assume every loan has the same variance $\sigma^2$ and every pair has the same correlation $\rho$. The **average loss rate** of the pool is

$$
\bar D = \frac{1}{N}\sum_{i=1}^{N} D_i .
$$

The correlation $\rho$ measures how much of the variation in one loan is shared with another: $\rho = 0$ means independent, $\rho = 1$ means the loans move one-for-one.

### Derivation

The variance of a sum is the sum of all variances and covariances. There are $N$ variances $\sigma^2$ and $N(N-1)$ ordered pairs $(i, j)$ with $i \ne j$, each with covariance $\rho\sigma^2$. So

$$
\operatorname{Var}(\bar D) = \frac{1}{N^2}\Big[N\sigma^2 + N(N-1)\rho\sigma^2\Big] = \sigma^2\Big[\frac{1}{N} + \frac{(N-1)\rho}{N}\Big] = \sigma^2\Big[\rho + \frac{1-\rho}{N}\Big].
$$

The last step uses $\frac{(N-1)\rho}{N} = \rho - \frac{\rho}{N}$, so $\frac1N + \rho - \frac\rho N = \rho + \frac{1-\rho}{N}$. Two limits follow at once.

- If $\rho = 0$ the variance is $\sigma^2/N$ and goes to zero as $N$ grows. *Pooling removes all risk.*
- If $\rho > 0$ the variance does not go to zero: as $N \to \infty$ it tends to $\rho\sigma^2$. *Pooling removes the part of the risk that is specific to each loan and leaves the part that is common.*

Check with $N = 1$: the formula gives $\sigma^2[\rho + 1 - \rho] = \sigma^2$, the variance of one loan, whatever $\rho$ is. The lecture's own phrase conveys the first limit: if the cash flows are uncorrelated, buying the resulting securities lets investors get rid of "local" risk. The word *if* carries the weight.

> **Worked example 16.1: diversifying a mortgage pool**
>
> A mortgage defaults with probability 0.05 and, if it defaults, loses all its value (we ignore recoveries to keep the arithmetic clean). So $D_i$ is 1 with probability 0.05 and 0 otherwise. Its variance is $\sigma^2 = 0.05 \times 0.95 = 0.0475$ and its standard deviation $\sigma = 0.2179$, that is 21.79 percentage points. This is the risk of holding a single loan.
>
> The standard deviation of the pool's average loss rate is $\sigma\sqrt{\rho + (1-\rho)/N}$:
>
> - Independent loans ($\rho = 0$): $N = 10$ gives $0.2179/\sqrt{10} = 6.89$ points; $N = 100$ gives 2.18 points; $N = 4000$ (the size of the lecture's representative pool) gives 0.34 points.
> - A common factor ($\rho = 0.2$): $N = 10$ gives $0.2179\sqrt{0.2 + 0.08} = 11.53$ points; $N = 100$ gives $0.2179\sqrt{0.2 + 0.008} = 9.94$ points; $N = 4000$ gives 9.75 points. The limit is $0.2179\sqrt{0.2} = 9.75$ points.
>
> With 4000 loans, independence cuts the risk of the average to 1.6 percent of the single-loan figure. With a common factor of $\rho = 0.2$ the same pool keeps 45 percent of it. Adding more loans after the first hundred or so buys almost nothing.

<!-- visual:f16-2 -->

The figure plots the standard deviation of the pool's average loss against the number of loans, for several values of $\rho$. Notice that every curve starts at the same point, 21.79 points at $N = 1$, and that the curves with $\rho > 0$ flatten out at a floor well above zero. That floor is the risk that no amount of pooling removes.

### Why this matters for mortgages

The pooling in the lecture's picture mixes loans from Texas, Florida and Thailand. Pooling across regions certainly removes the *regional* part of the correlation, which is what sank the Texas banks. What it cannot remove is a factor common to all the regions. In 2007 to 2008, as the second lecture shows with its charts of real house prices, house prices in many countries had risen together and then fell together (the slides show the US series since 1880 and a cross-country IMF series; we cannot reproduce the data, but the titles say what they show). A fall in house prices affects every mortgage in the pool at once. That is a large $\rho$.

## 16.4 Securitization: the factory

### The real problem

A mortgage is a claim to a stream of payments from one household. A bank that holds it is exposed to that household and, through the bank's other loans, to the local economy. The bank would like to turn the stream into something it can sell, and investors in distant places would like a piece of the stream without having to find the borrowers.

### How the lecture describes it

The lecture's picture has a *factory*, a specialized firm that buys mortgages from banks in Texas, Florida and elsewhere and issues claims on the cash flows of the whole pool, called **Collateralized Debt Obligations** (CDOs). The name is parsed in the lecture: *collateralized* because the claim is guaranteed by an asset, the house; *debt* because it is a debt of the factory.

The factory finances its purchases in two ways at once:

- by selling CDOs to long-term investors and to banks;
- by borrowing from short-term investors, issuing a special kind of deposit, three-month **commercial paper**.

The lecture notes that the factory therefore does two things at the same time: *diversification*, through the bundling of mortgages, and *maturity transformation*, because it issues short deposits to buy long-term mortgages. The first is the property of Chapter 4, the second of Chapter 3. The factory is a bank in everything but name and regulation: it has assets (30-year mortgages), liabilities (3-month paper) and equity, and, as we will see, it can be run on.

> **Key idea: the factory is a bank without the bank's protections**
>
> Its balance sheet has long-term assets (30-year mortgages) on one side and short-term liabilities (3-month deposits) on the other. That mismatch is exactly the Diamond-Dybvig structure: the factory is solvent only as long as its short-term lenders keep rolling over their loans.

### The structure of a CDO

The lecture shows how a CDO divides the claims on the pool among investors "who gets what, at what risk". The idea is **tranching**: the claims are ranked in order of seniority. When the pool suffers losses, the lowest-ranked (junior) tranche absorbs them first, then the next one up, and so on. A senior tranche is hit only when all tranches below it are wiped out.

The slide gives the following numbers. A representative pool is one billion in par value of subprime mortgage loans, about 4000 mortgages. The loans are sliced into *subprime mortgage bonds* with these shares of the pool.

| Tranche of the mortgage bonds | Share of the pool |
|---|---|
| AAA | 80% |
| AA | 11% |
| A | 4% |
| BBB | 3% |
| BB or unrated | 2% |

Some of these bonds are in turn packaged into further CDOs, again with tranches. The slide shows three such structures:

| Tranche | High-grade structured CDO | Mezzanine structured CDO | CDO-squared |
|---|---|---|---|
| Senior AAA | 88% | 62% | 60% |
| Junior AAA | 5% | 14% | 27% |
| AA | 3% | 8% | 4% |
| A | 2% | 6% | 4% |
| BBB | 1% | 6% | 3% |
| Unrated | 1% | 4% | 2% |

Each column sums to 100 percent. The slide does not say which layer of the mortgage bonds feeds which CDO, so in the next section we make an explicit assumption and flag it as ours.

## 16.5 Tranching and the AAA illusion

### The problem

The lecture's bottom line is that securitization gave the *illusion* of diversification. Tranching raises a sharper question: why did a large part of the output carry the top rating? We can answer with arithmetic on the slide's own percentages.

### Definitions

If the pool loses a fraction $\ell$ of its value, the losses are allocated from the bottom. A tranche that occupies the layer from $a$ to $b$ (as fractions of the pool, with $a$ the **attachment point** and $b$ the **detachment point**) loses nothing while $\ell \le a$, is wiped out when $\ell \ge b$, and in between loses the fraction $(\ell - a)/(b - a)$ of its value.

For the mortgage bonds in the table, going from the bottom: BB or unrated occupies 0 to 2 percent of the pool, BBB occupies 2 to 5, A occupies 5 to 9, AA occupies 9 to 20, AAA occupies 20 to 100. A **AAA** mortgage bond therefore loses its first cent only if the whole pool loses more than 20 percent.

### A CDO built on a thin layer

**Our assumption (author's, beyond the slide).** A mezzanine CDO is built from one layer of the mortgage bonds, the BBB layer, which is the 3 percent of the pool lying between 2 and 5 percent of pool losses. The CDO's own tranches, from the bottom, are the mezzanine column of the table: unrated 4 percent, BBB 6, A 6, AA 8, junior AAA 14, senior AAA 62. Its tranches attach at 0, 4, 10, 16, 24 and 38 percent of the collateral.

A collateral loss fraction $f$ means that the BBB layer has lost a fraction $f$ of its value. Because the layer sits between 2 and 5 percent of the pool, the pool loss that produces $f$ is

$$
\ell = 2\% + 3\% \times f .
$$

More generally, if the collateral layer runs from $a$ to $b$ in pool terms and a CDO tranche attaches at fraction $\alpha$ of the collateral, that tranche starts losing when the pool loss reaches $\ell = a + (b - a)\alpha$. (This holds because the collateral loss is zero below $a$, one above $b$, and linear in between: $f = (\ell - a)/(b - a)$, so $f = \alpha$ gives $\ell = a + (b-a)\alpha$.)

> **Worked example 16.2: when does a AAA tranche start to lose?**
>
> Senior AAA of the mezzanine CDO attaches at $\alpha = 0.38$. It starts to lose when the pool loses $\ell = 2 + 3 \times 0.38 = 3.14$ percent. It is wiped out when the collateral layer is wiped out, at $\ell = 5$ percent.
>
> Junior AAA attaches at $\alpha = 0.24$: it starts to lose at $\ell = 2 + 3 \times 0.24 = 2.72$ percent. The AA tranche attaches at 0.16 and starts to lose at 2.48 percent.
>
> Compare the AAA tranche of the mortgage bonds themselves: it loses its first cent only at a pool loss of 20 percent.
>
> So two securities that carry the same letters differ in the pool loss they can survive by a factor of $20/3.14 = 6.4$.

<!-- visual:f16-3 -->

The figure draws the pool loss on the horizontal axis and the loss on each security on the vertical axis. Notice the steep line of the mezzanine senior tranche: it goes from nothing to everything as the pool loss moves from 3.14 to 5 percent, a range of under two percentage points, while the mortgage-bond AAA does not move until 20 percent.

The reason is **leverage inside the structure**. Slicing a thin layer into six tranches turns a layer that is small relative to the pool into a security that is large. Its senior part inherits the whole layer's exposure to the first few percent of pool losses. This is the same arithmetic as Chapter 1's leverage: a thin cushion beneath a large claim.

### Why independence is the hidden assumption

Whether a tranche is safe depends on how likely it is that the pool loss gets beyond its attachment point. With independent defaults this is extremely unlikely for a high attachment point. With a common factor it is not.

> **Worked example 16.3: the probability of reaching the senior tranche**
>
> Take 100 loans with a default probability $p$ each, and a senior tranche attaching at a pool loss of 20 percent, that is, at 20 defaults. We call the tranche *reached* when the number of defaults is 20 or more (at exactly 20 it is at its attachment point and has lost nothing yet; the next default hits it).
>
> Independent defaults with $p = 0.05$: the probability of 20 or more defaults is $1.05 \times 10^{-7}$, about one in ten million.
>
> Now add a common factor. Suppose that with probability 0.02 house prices fall and the default probability of every loan jumps to 0.25 (and otherwise stays at 0.05). Given the fall, the probability of 20 or more defaults is 0.9005. The overall probability is $0.98 \times (1.05\times 10^{-7}) + 0.02 \times 0.9005 \approx 0.0180$. The probability that the senior tranche is touched rises from one in ten million to 1.8 percent, a factor of about 170,000, although the *average* default probability moved only from 5 percent to $0.98 \times 5\% + 0.02 \times 25\% = 5.4$ percent.

This is the content of the lecture's bottom line. Banks thought they had reduced their risk by selling the mortgages, but they had not. A rating that was correct for independent defaults was wrong for a world in which one event could hit every mortgage.

**Limitations of this illustration.** We have used a two-state mixture with made-up numbers, not a calibrated model, and ignored recoveries on defaulted loans and the cash flows (interest, excess spread) that real structures use to absorb losses. The numbers show the mechanism and its order of magnitude; they are not an estimate of the 2007 probabilities.

## 16.6 When the bank no longer monitors

### The real problem

The lecture asks a question that links Chapter 2 to the crisis: once the bank has sold the mortgage, does it still have an incentive to monitor the homeowner? Its answer is no. With no more capital invested in the mortgage, $I_B = 0$, and the bank has no reason to screen borrowers or follow up on them.

### The model, applied

Recall from Chapter 2 that a bank which monitors reduces the entrepreneur's private benefit and so raises the project's success probability from $p_L$ to $p_H$. For the bank's promise to monitor to be credible, the bank must hold a claim $R_B \ge c/\Delta p$, and it must have *paid* for that claim with its own money. If a bank puts in $I_B$ of its own funds and earns a competitive return $\beta$ elsewhere, its stake must be at least

$$
I_B(\beta) = \frac{c\,p_L}{\beta\,\Delta p} .
$$

A bank that has sold the whole loan has $I_B = 0 < I_B(\beta)$. In the language of Chapter 2, its incentive constraint fails. The bank would earn nothing from monitoring and would still bear its cost $c$, so it will not do it.

In the mortgage setting, "monitoring" means checking the borrower's income and assets before lending, and following the loan afterwards. If the bank sells every loan it makes, the profit lies in the *volume* of loans originated, not in their quality. Screening becomes a cost with no benefit.

> **Worked example 16.4: the cost of lost monitoring**
>
> Our numbers (author's, in the spirit of Chapter 2). A loan to a borrower that is monitored defaults with probability $1 - p_H = 0.05$, so $p_H = 0.95$. Without monitoring, the default probability is $1 - p_L = 0.20$, so $p_L = 0.80$ and $\Delta p = 0.15$. Monitoring costs $c = 0.01$ per unit lent, and the bank's outside return is $\beta = 1$.
>
> The bank's claim must be $R_B \ge c/\Delta p = 0.01/0.15 = 0.0667$ per unit lent, and its own stake must be at least $I_B = \frac{0.01 \times 0.80}{1 \times 0.15} = 0.0533$, that is 5.3 percent of the loan. Now sell the loan: $I_B = 0$.
>
> Consider the lecture's pool of 4000 loans of 250,000 each, one billion in all, and again ignore recoveries. With monitoring the expected pool loss is $0.05 \times 1000 = 50$ million. Without it, the expected loss is $0.20 \times 1000 = 200$ million. The lecture's AAA tranche of the mortgage bonds attaches at 20 percent, that is, at exactly the *expected* loss of the unmonitored pool.
>
> So a pool that would have had a comfortable 15-point cushion under the 20 percent attachment (5 percent expected loss) has none: its expected loss reaches the attachment point. The cushion that tranching was designed to provide was spent by the loss of monitoring.

The lecture illustrates the same story with a chart of defaults on sub-prime mortgages by year of mortgage approval, whose data we cannot reproduce here. Its message, as the lecture puts it, is that investors came to realise that mortgages were no longer monitored, and that banks were handing them out without properly screening borrowers.

## 16.7 The factory runs: maturity transformation without a bank

### From the loss of confidence to a run

The next link is the one the lecture calls "from the absence of monitoring to a bank run". When investors realised the mortgages were no longer monitored, they lost confidence in mortgage-backed securities. The long-term investors were stuck with what they had bought. The short-term investors, who had financed the factories by buying three-month commercial paper, all withdrew. More precisely, as the lecture says, they stopped rolling over short-term commercial paper, "which is the same thing" as a bank run.

Why is it the same thing? Because commercial paper that matures in three months has to be *replaced* by new paper to keep the factory alive. If the buyers decline, the factory must repay in cash, and the only way to find cash is to sell its mortgages. The Diamond-Dybvig logic of Chapter 3 now applies in full: each lender prefers to refuse to roll over if she expects others to refuse, because the factory's assets cannot be sold quickly at full value.

### A model of the run

Let the factory have assets $A$ (mortgages at face value) and short-term debt $D$, so its equity is $E_0 = A - D$. Suppose a fraction $\varphi$ of the debt is not rolled over, so $\varphi D$ must be repaid in cash. To raise cash the factory sells mortgages at a fire-sale price $q$ per unit of face value, with $0 < q < 1$. To raise $\varphi D$ it must sell face value $\varphi D / q$.

After the sale the factory has assets $A - \varphi D/q$ and debt $(1-\varphi)D$. Its equity is

$$
E(\varphi) = A - \frac{\varphi D}{q} - (1-\varphi)D = E_0 - \varphi D\Big(\frac1q - 1\Big).
$$

The last step is algebra: $A - D = E_0$, and $-\varphi D/q + \varphi D = -\varphi D(1/q - 1)$.

Each unit of cash that leaves the factory costs $1/q - 1$ units of equity, the discount at which assets have to be sold. The factory is insolvent when $E(\varphi) < 0$, that is, when the run is larger than

$$
\varphi^\ast = \frac{E_0\, q}{D\,(1-q)} .
$$

(Setting $E(\varphi^\ast) = 0$ gives $E_0 = \varphi^\ast D(1-q)/q$, which rearranges to the formula.) If $\varphi^\ast \ge 1$, even a total refusal to roll over does not make the factory insolvent. Since $\varphi^\ast \ge 1$ means $E_0 q \ge D(1-q)$, that is $q \ge D/A$, this is the case whenever the fire-sale price is at least the ratio of debt to assets.

> **Worked example 16.5: how big a run kills the factory?**
>
> The factory has $A = 1000$ of mortgages and $D = 900$ of commercial paper, so $E_0 = 100$ and leverage is $1000/100 = 10$. All the paper matures within three months.
>
> - If mortgages can be sold at $q = 0.95$, then $\varphi^\ast = 100 \times 0.95/(900 \times 0.05) = 2.11 > 1$. Even a complete refusal to roll over leaves it solvent: it sells $900/0.95 = 947.4$ of face value and keeps 52.6 of assets with no debt, so $E(1) = 100 - 900 \times (1/0.95 - 1) = 52.6$.
> - If $q = 0.9$ then $\varphi^\ast = 100\times 0.9/(900\times 0.1) = 1$. Only a total refusal exhausts the equity.
> - If $q = 0.8$ then $\varphi^\ast = 100 \times 0.8/(900 \times 0.2) = 0.444$. A refusal to roll over 44 percent of the paper is enough.
> - If $q = 0.7$ then $\varphi^\ast = 70/270 = 7/27 = 0.259$. A run of 26 percent is fatal.
>
> At $q = 0.7$, a run of $\varphi = 1/2$ leaves $E = 100 - 450 \times (1/0.7 - 1) = 100 - 192.86 = -92.86$: the factory cannot pay its creditors in full.

The factory is *solvent but illiquid* in the good case, as in Chapter 3: its assets are worth more than its debts, but it cannot turn them into cash fast enough without a loss. The depth of the fire sale, $q$, is not a fixed property of the mortgages; it depends on how many other sellers are in the market. That is the amplification of Chapter 1 and Chapter 5 again.

<!-- visual:i16-1 -->

Use the interactive to set the equity cushion, the fire-sale price and the fraction of paper that is not rolled over. Start from the defaults and drag $q$ down from 0.95: notice that the critical run $\varphi^\ast$ falls from over 2 (no run can kill the factory) to a quarter, and that it is the *fire-sale price*, not the mortgages' fundamental value, that decides.

## 16.8 Guarantees and rescue

The lecture adds one further complication. Banks had given the factories a guarantee, an equity line, which was triggered when the factories were hit by the recall of loans. Some banks did not have enough capital to keep the factories alive, and both went broke.

This is the committed credit line of Chapter 4 in reverse. A credit line insures the borrower against a liquidity shock. But the insurer is a bank with its own balance sheet, and if the shock hits many borrowers at once, the insurer cannot honour all its lines.

> **Worked example 16.6: a guarantee that the guarantor cannot afford**
>
> Continue Worked example 16.5 at $q = 0.7$ and $\varphi = 1/2$. The factory's equity would be $-92.86$, so creditors are owed 92.86 more than the factory can pay. A bank had promised to make up shortfalls. That bank has capital 60 (say assets 1200 and leverage 20). Paying 92.86 would leave it with capital $60 - 92.86 = -32.86$.
>
> The factory and the bank fail together. Neither is insolvent in the sense that all its assets are worthless; the combination of the run, the fire-sale price and the guarantee turns a fall in asset prices of 30 percent into two bankruptcies.

The last link in the lecture's story is that the government saved the banks: the Treasury and the Federal Reserve increased the banks' capital. In the notation of Chapter 1, that is the second repair route, raising capital, paid for by the public. Section 16.10 shows what it does to the forced sale.

The lecture's bottom line deserves to be quoted: securitization gave the illusion of diversification, and diversification is "a wonderful idea, provided it is done right". The lecture's second part, in the sections that follow, is about the consequences.

## 16.9 House prices, household leverage and household deleveraging

### The real problem

The first link in the chain is the oldest: households borrowed to buy houses, and house prices rose. The second lecture opens with a chart of US real house prices since 1880 (Case-Shiller, from the S&P), a chart of real house prices in several countries with 2000 set to 100 (IMF) and a chart of households' debt relative to disposable income (IMF). The data are in the slides' images, which the course marks as not reusable; what matters for us is the mechanism that a slide next to them shows with a tiny balance sheet.

### The lecture's balance sheet

A household owns a house worth 100. It owes 90 on its mortgage, so its equity is 10 and its **leverage**, assets divided by equity, is $100/10 = 10$. Now house prices rise by 1 percent. The house is worth 101, the debt is still 90, equity is 11 and leverage has fallen to $101/11 = 9.18$.

The household is less leveraged than it was and may want to restore leverage 10. If it borrows an additional 9 (so debt is 99 and it holds 9 in cash), then assets are $101 + 9 = 110$, equity is still 11 and leverage is $110/11 = 10$. The slide's last line is the one to remember: the additional 9 borrowed are spent. **A rise of 1 in the house price became a rise of 9 in spending.** The multiplier here is not the Keynesian one of Chapter 7 but a *leverage* multiplier, $\lambda - 1 = 9$.

A caution on what this arithmetic shows. Leverage returns to 10 only while the 9 of cash still counts as an asset. Once the household spends it on consumption the cash leaves the balance sheet: assets are back to 101, debt is 99, equity is 2 and leverage is 50.5. So $\lambda - 1$ is the *extra borrowing the household can undertake* while keeping its leverage ratio, that is, the rise in its borrowing capacity at leverage $\lambda$; it is an upper bound on the spending the rise in prices supports, not a mechanical consequence of the balance sheet. The same reading applies to Worked example 16.7.

> **Worked example 16.7: the leverage multiplier of house prices**
>
> Take a household with house 200, debt 180, equity 20 ($\lambda = 10$), and a rise of 3 percent in the house price. The house is worth 206, equity is 26 and leverage is $206/26 = 7.92$. To return to $\lambda = 10$ its assets must be 260, so it borrows 54 and spends it. Check with the formula: the price gain is $\ell = 6$, and $(\lambda - 1)\ell = 9 \times 6 = 54$.
>
> Now add the Keynesian multiplier. If the 54 is consumption and the multiplier is 2 (interest rate held fixed, as in Chapter 7), output rises by 108, that is, 18 times the gain in wealth that started it. Rising house prices thus raise spending, which raises incomes, which makes the debt look easier to carry.

<!-- visual:f16-4 -->

The figure shows the household's balance sheet as stacked bars before the price rise, after it, and after the household has borrowed and spent. Notice how a change of one unit in the house bar becomes a change of nine units in the debt bar.

### Why debt makes the fall worse

For a fall in house prices the household balance sheets of Chapter 1 apply. The notes' household owns a house worth 1000 with a mortgage of 900 and other assets of 60; its net worth is 160 and its leverage is $1060/160 = 6.6$. A 30 percent fall in house prices turns net worth into $-140$. The notes' two variants decide who bears the loss: the bank's balance sheet has the mortgage of 900 as its asset, deposits of 760 and equity of 140. With a non-recourse mortgage the bank can take only the house, worth 700, so it loses 200; its equity of 140 is not enough to absorb that loss and the bank is broke. With full recourse the bank can take the household's other assets too and survives, with zero equity. Someone's equity is wiped out, and in the first case it is the bank's.

Two features of the second lecture's balance sheet matter for what follows.

First, the fall in the value of the house does not change what the household *owes*. A household that cannot, or does not wish to, default has to bring its leverage down by **deleveraging**: spending less than its income and using the difference to repay debt. In aggregate this appears as a rise in the saving rate and as weak consumption. The next two slides of the second lecture are titled "Deleveraging: US household saving (percent of disposable income)" and "Deleveraging: US household consumption (constant dollars)". Again the plotted data are not reproducible here, but the two titles tell you which series the course uses to read household deleveraging in the national accounts.

Second, a household repaying debt out of income needs far less than the upward arithmetic suggests. Suppose a household with house 100, debt 90 and equity 10 sees the house fall by 1, to 99. Equity is 9 and leverage is $99/9 = 11$. If it repays $d$ of debt out of income, then equity is $9 + d$ and the house is still 99; leverage returns to 10 when $99/(9 + d) = 10$, that is $d = 0.9$. In general, after a loss $\ell$ and with target leverage $\lambda$, starting from assets $A = \lambda E$, repaying out of income requires

$$
d = \ell\Big(1 - \frac1\lambda\Big),
$$

because $(A - \ell)/(E - \ell + d) = \lambda$ gives $E - \ell + d = (\lambda E - \ell)/\lambda = E - \ell/\lambda$, so $d = \ell - \ell/\lambda$. At $\lambda = 10$ and $\ell = 1$ this is 0.9, not 9.

The factor $\lambda - 1$ is the shrinkage of the balance sheet that restores leverage when *assets are sold*; the factor $1 - 1/\lambda$ is the debt repayment that restores it when the assets stay. A household cannot sell half a house, so it repays from income; a bank can sell, and does (Section 16.10). Which rule a household follows is an empirical question, and so the size of the amplification in the household sector is too. This clarification is the author's; the course's slide presents only the upward case.

> **Worked example 16.8: the macroeconomic cost of household deleveraging**
>
> Suppose households together try to cut consumption by 20 out of a GDP of 1000 (2 percent) to repay debt. The central bank has already cut the policy rate to zero (the zero lower bound, Section 16.11), so the interest rate does not fall to offset the shock and the fixed-rate multiplier of Chapter 7 applies. Take the multiplier to be 2. Then output falls by $2 \times 20 = 40$, which is 4 percent of GDP.
>
> This is the paradox of saving of Chapter 10 and Problem Set 3 on a larger canvas: each household's decision to save more is sensible, but in aggregate it reduces income, and with lower income the debt is harder to repay.

The paradox does not say that deleveraging is a mistake. A household with too much debt has to repay it. It says that the *aggregate* effect of many households repaying at the same time can be a recession, and that is why policy matters.

## 16.10 Banks' deleveraging and the credit crunch

### The real problem

Households were not the only ones that were highly leveraged. The second lecture's next heading is "The consequences of banks' deleveraging". Chapter 1 gave the arithmetic of leverage for one bank; here we put it to work on the lecture's example and on what it does to lending.

### The slide's example

A bank has assets 100, capital 10 and liabilities (deposits) 90, so leverage is 10. After a fall of 5 percent in the value of its assets, assets are 95, liabilities are 90 and capital is 5: leverage has jumped to 19. To return to leverage 10 with capital 5, the bank needs assets of 50. It must sell assets worth 45 and repay 45 of liabilities. The slide's last line says that the demand function slopes the wrong way: a fall in the price makes banks *sell more*.

That is Theorem 1.1 of Chapter 1, which we now extend to allow part of the loss to be made good by new capital. We call the new capital $z$, because $x$ is the spread of the Holmström–Tirole model.

> **Theorem 16.1 (the forced sale when part of the loss is replaced by new capital)**
>
> A bank with leverage $\lambda > 1$ and capital $K > 0$ holds assets $\lambda K$. Its assets lose value $\ell$ with $0 < \ell < K$. It raises new capital $z$ with $0 \le z \le \ell$ and keeps the proceeds as assets. To bring leverage back to $\lambda$ it must sell assets worth $S = (\lambda - 1)(\ell - z)$ and use the proceeds to repay debt. With $z = 0$ this is the Chapter 1 result $S = (\lambda - 1)\ell$; with $z = \ell$ no sale is needed.

**Proof.** After the loss and the new capital, assets are $\lambda K - \ell + z$ and capital is $K - \ell + z$. Selling assets at the going price and repaying debt with the proceeds reduces assets by $S$ and debt by $S$ and leaves capital unchanged. Leverage is $\lambda$ again when

$$
\lambda K - \ell + z - S = \lambda (K - \ell + z).
$$

Expand the right-hand side, $\lambda K - \lambda\ell + \lambda z$, and cancel $\lambda K$ from both sides: $-\ell + z - S = -\lambda\ell + \lambda z$. Solving for $S$ gives $S = \lambda\ell - \ell - \lambda z + z = (\lambda - 1)\ell - (\lambda - 1)z = (\lambda - 1)(\ell - z)$. The sale is feasible, $S \le \lambda K - \ell + z$, because after substituting and simplifying this says $\lambda(\ell - z) \le \lambda K$, that is $\ell - z \le K$, which holds because $\ell < K$. ∎

Check with the slide: $\lambda = 10$, $\ell = 5$, $z = 0$ gives $S = 45$. ✓ Check with the first example of Chapter 1: $\lambda = 10$, $\ell = 1$, $z = 1$ gives $S = 0$, the "raise capital" route. ✓

### Which assets does the bank sell? The credit crunch

The theorem says how much balance sheet must go, not which part. The lecture's slides on banks' deleveraging and lending to firms and to households (a Bank of England chart for firms and an IMF chart for households and firms; the data are not reproducible) show what happened to lending. The lecture note puts the dilemma into words: reducing the share of risky assets is dangerous, because if the bank reduces its lending to firms investment will fall, and if it sells shares it pushes share prices down just when the stock market is already falling.

> **Worked example 16.9: where the shrinkage falls**
>
> A bank holds loans 70 and securities 30, with deposits 90 and capital 10. Asset values fall by 5 percent across the board: loans 66.5, securities 28.5, total 95, capital 5. By the theorem the bank must shed 45 to return to leverage 10.
>
> - *Sell the securities first.* It sells all 28.5 and a further 16.5 of loans. Loans fall from 66.5 to 50, a cut of 24.8 percent.
> - *Protect the securities.* All 45 comes from loans, which fall to 21.5: a cut of 67.7 percent in the credit supplied to firms and households.
> - *Raise half the loss as capital ($z = 2.5$).* Then $S = 9 \times (5 - 2.5) = 22.5$. Assets are $95 + 2.5 - 22.5 = 75$, capital is 7.5 and leverage is 10.
> - *Raise all of it ($z = 5$).* No sale is needed. Assets are 100, capital 10.
>
> A 5 percent loss leads the bank to cut its loans by between a quarter and two thirds, depending on how it chooses. The credit crunch is a statement about leverage, not only about how much money has been lost.

The rescue of banks with public funds is, in this arithmetic, the route $z = \ell$.

> **Worked example 16.10: what a recapitalisation buys**
>
> Take a banking system with assets 10 000, capital 1000 (leverage 10) and a loss of 5 percent of assets, that is $\ell = 500$. Capital falls to 500 and leverage rises to 19. Left alone, banks would sell $9 \times 500 = 4500$, 45 percent of the system's assets, into a falling market. If the Treasury and the central bank add capital $z = 500$, equal to the loss, then no sale is needed. The public support is 500, one ninth of the sales it prevents.
>
> The calculation says nothing about the long-run cost to taxpayers (the government gets shares or other claims in return), and nothing about incentives: a bank that expects to be rescued has a reason to take more risk. That extension of moral hazard is beyond the course.

<!-- visual:i16-2 -->

The interactive lets you choose the bank's leverage, the size of the shock and how much of the loss is made good by new capital. It shows the forced sale, the cut in loans under two orders of sale, and the final balance sheet. Try $z = 0$ and then raise it: notice that the sale falls along a straight line, and that for any $\lambda$ it equals $(\lambda - 1)$ times the part of the loss that has not been replaced.

### The leverage cycle

The next slide of the lecture is titled "The leverage cycle" (an image that is not reproduced). What it describes is the loop of Chapters 1 and 5: higher asset prices raise capital, allow more leverage and push prices higher, and the loop reverses in a downturn. Chapter 1's price-impact model showed that when each sale lowers the price by more than a proportion $1/(\lambda - 1)$ of the proportion sold, the reversal becomes a runaway. The earlier lecture note calls the first phase of the crisis, from August 2007 to August 2008, one of bank write-downs and recapitalisations: in the theorem, losses $\ell$ and raised capital $z$.

### Deleveraging and the real economy

Through the Holmström–Tirole model of Chapter 2, the lecture connects the bank's balance sheet to firms. Firms do not borrow at the central bank's interest rate $i$ but at $\rho = i + x$, where the spread $x$ depends on the capital of banks and the entrepreneurs' own resources. When the crisis reduces banks' capital the spread rises, and for a given $i$ investment falls. The next section uses this.

How long does deleveraging last? The lecture asks the question and takes Japan as its example. One slide shows the leverage of Japanese non-financial corporations from 1976 to 2010 (Koo, 2008) and the next the reduction in leverage from 1990 to 2010. A further slide, from the IMF's World Economic Outlook of October 2009, shows per-capita income after a banking crisis as an average of 88 episodes. We cannot reproduce the plotted values, so we do not quote them. The titles state the course's point: deleveraging can take a long time, and while it lasts it holds spending down.

## 16.11 The policy response: monetary, fiscal and quantitative easing

### The real problem

Households, firms and banks were all trying to repay debt at the same time. By the paradox of saving, the result was a fall in demand. The second part of the lecture begins with a slide titled "how macroeconomics responded to the crisis and the challenges today" and a chart of world output growth (IMF, April 2014). The question is what policy could do.

### The IS-LM account

The lecture tells the story of the demand collapse in the IS-LM diagram of Chapter 8, in steps:

1. A spending shock shifts the IS curve to the left.
2. Monetary policy responds by lowering the interest rate: the LM curve shifts down.
3. The interest rate reaches the **zero lower bound**, the liquidity trap of Chapters 10 and 15, and cannot fall further.
4. The central bank buys assets and creates money: **quantitative easing**. The lecture draws this as the IS curve shifting back up.

Why should the central bank's purchases move IS rather than LM? Chapter 15 gave the answer, and the lecture gives it with the Holmström–Tirole relations. Investment depends on output and on the firms' borrowing rate: $I = I(Y, \rho)$ with $\rho = i + x$. The crisis raises the spread $x$ because banks' capital has been reduced. For a given $i$, investment falls. Quantitative easing, by taking risky assets off the banks' balance sheets (Chapter 15, Worked example 15.9), makes the banks better capitalised and lowers $x$. For a given $i$, investment rises: the IS curve shifts up even though $i$ has not moved.

> **Worked example 16.11: three instruments against one shock**
>
> Our numbers. Let the multiplier be 2 (interest rate fixed) and let investment fall by 25 for each point of $\rho$, so that output changes by $2 \times (-25)\,\Delta\rho = -50\,\Delta\rho$.
>
> - Before the crisis, $i = 3$ and $x = 1$, so $\rho = 4$.
> - The crisis raises $x$ to 6. At $i = 3$, $\rho = 9$ and output falls by $50 \times 5 = 250$.
> - Conventional policy cuts $i$ to zero. Now $\rho = 6$, still 2 above its old value, and the output shortfall is $50 \times 2 = 100$. The rate that would restore $\rho = 4$ is $i = -2$, which is impossible.
> - *Quantitative easing* that lowers $x$ by 2, to 4, gives $\rho = 4$ with $i = 0$ and restores output.
> - *Fiscal policy* is the alternative: with multiplier 2, extra government spending of $\Delta G = 100/2 = 50$ restores output with $x$ unchanged.
> - A mixture: if quantitative easing lowers $x$ by only 1, the shortfall is 50 and $\Delta G = 25$ closes it.

<!-- visual:f16-5 -->

The figure draws the output shortfall at each stage of the worked example as a bar. Read it from left to right: the crisis opens a gap of 250, the cut to a zero rate closes 150 of it, and the remaining 100 must come from one of two routes, shown side by side. The three instruments are substitutes only in this arithmetic: they act through different channels and have different costs.

### Fiscal policy and "did it work?"

The lecture shows a chart of fiscal policy (IMF), and the Obama stimulus is the subject of the earlier lecture note, whose outline asks: "Did these policies work?" The second lecture's slide gives its own verdict in its title: "However they responded, it worked!" It supports the claim with a comparison of world industrial output after 2008 with its path after 1929 (Eichengreen and O'Rourke, Vox-EU, March 2010). We cannot reproduce the plotted series. The comparison makes the point that the downturn that followed 2008 did not turn into a depression of the 1930s kind.

It is worth being clear about what this kind of evidence can and cannot establish. A chart that puts two episodes side by side shows that the outcomes differ; it does not show that policy caused the difference, because we never observe the same economy without the policy. The model suggests a channel, as in Worked example 16.11, and the slide asserts the conclusion, but the size of the effect depends on the multiplier, which Chapter 7 showed to be uncertain, and on how the policy was designed.

### Tapering

The lecture ends the topic with a slide called "Fed tapering and its consequences" (an IMF chart). Tapering means slowing the central bank's asset purchases. In the Holmström–Tirole terms of this section, tapering can raise $x$ and long-term rates; at the multiplier of Worked example 16.11 a rise of 0.5 in $\rho$ reduces output by $50 \times 0.5 = 25$. Chapter 15 covers the mechanics of forward guidance and tapering, and we do not repeat them.

## 16.12 The legacy: debt and the Eurocrisis

### Government debt

The deleveraging of households and banks did not make debt disappear; part of it was moved to governments. The lecture's slide on US federal government debt as a percentage of GDP, from 1940 to 2013 (Congressional Budget Office), shows the long run. The outline of the earlier lecture note lists the **legacy of the crisis: debt and the Eurocrisis** as its last item.

Chapter 14 derived the law that governs a government's debt ratio $b_t = B_t/Y_t$:

$$
b_t = \frac{1+r}{1+g}\, b_{t-1} + d_t ,
$$

where $r$ is the real interest rate, $g$ the growth rate of output and $d_t$ the primary deficit as a fraction of GDP. A crisis hits it in all three terms at once: the deficit rises (stimulus, rescue spending, lower tax revenue), growth falls, and the denominator of the ratio shrinks.

> **Worked example 16.12: a crisis in the debt ratio**
>
> Our numbers. Debt is 60 percent of GDP before the crisis, with $r = 3\%$. In year 1 output falls by 2 percent ($g = -0.02$) and the primary deficit is 8 percent of GDP. In year 2 growth is zero and the deficit is still 8 percent. Afterwards growth is 2 percent and the primary deficit is cut to 1 percent.
>
> - Year 1: $b_1 = (1.03/0.98)(0.60) + 0.08 = 0.6306 + 0.08 = 0.7106$.
> - Year 2: $b_2 = (1.03/1.00)(0.7106) + 0.08 = 0.8119$.
> - Then ten years with $g = 0.02$ and $d = 0.01$: each year $b$ is multiplied by $1.03/1.02 = 1.0098$ and increased by 0.01. After the ten years $b_{12} = 0.9997$, essentially 100 percent of GDP.
>
> In two years debt rose by 21 points of GDP. A primary deficit of only 1 percent, with $r$ just one point above $g$, did not stop it from rising, because the term $(r - g)b/(1+g)$ at $b \approx 1$ adds about one more point a year. To stabilise the ratio at 100 percent from there the government would need a primary *surplus* of $\frac{r - g}{1+g}\, b = \frac{0.01}{1.02}(0.9997) = 0.98$ percent of GDP.

<!-- visual:f16-6 -->

The figure plots the debt-to-GDP path of the worked example against two alternatives: the same crisis with $r = g = 2\%$ afterwards, and no crisis at all. Notice that the two crisis years account for the largest part of the rise, and that the later path is nearly a straight line: once $b$ is high, the gap $r - g$ matters more than the deficit.

### Banks and sovereigns: the Eurocrisis

The lecture's earlier notes close the loop. Leverage alone is not what makes a bank fragile; what matters is leverage $\lambda$ together with the share $\alpha$ of assets that are risky. A bank with capital $\bar K$, total assets $L = \lambda \bar K$ and a fraction $\alpha$ in risky assets, whose return per unit is $p$, is broke when its loss $(1 - p)\alpha L$ exceeds $\bar K$, that is, when

$$
1 - p > \frac{1}{\alpha \lambda}.
$$

The notes tabulate leverage before the crisis: Citigroup 19.2, JPMorgan 12.7, Wells Fargo 12.0, Bank of America 11.7, and for European banks UBS 53.4, Credit Suisse 22.7, Fortis 25.5, Dexia 36.8, BNP Paribas 28.5, Barclays 37.8, Royal Bank of Scotland 21.7 and Deutsche Bank 52.0. The notes explain that a bank may have a high $\lambda$ and still be safe by keeping $\alpha$ low, and that this was thought to be so for European banks because they own many "safe" government bonds. Deutsche Bank was considered safe with a $\lambda$ almost three times that of Citi.

The second part of the argument concerns the euro area. High leverage was not a problem so long as $\alpha$ was low, because government bonds were considered safe. When that assumption failed, European banks found they had far too little capital. That made government debt riskier still, because the assumption had been that governments would rescue banks that went bankrupt. A loop connects banks and sovereigns: weak banks threaten the government that must rescue them, and a government that looks weak makes the bonds held by its banks less valuable.

> **Worked example 16.13: when "safe" bonds stop being safe**
>
> Take the table's leverage of 52 (Deutsche Bank). The values of $\alpha$ are ours, chosen to illustrate the notes' argument; the course does not give the bank's $\alpha$.
>
> - With government bonds counted as safe, $\alpha = 0.2$ and the bank survives a fall in its risky assets of up to $1/(0.2 \times 52) = 9.6$ percent.
> - If government bonds are now risky, $\alpha = 0.8$, and the bank is broke after a fall of only $1/(0.8 \times 52) = 2.4$ percent. Its capital is $1/52 = 1.9$ percent of assets, which equals the loss on a 2.4 percent fall in 80 percent of assets ($0.8 \times 2.4 = 1.9$); any larger fall leaves it with negative capital.
> - A bank with $\lambda = 19.2$ and $\alpha = 0.5$ could withstand a fall of $1/(0.5 \times 19.2) = 10.4$ percent: about as much as the safe-looking European bank before, and more than four times as much as that bank afterwards.

The lesson is the one the lecture draws from the crisis as a whole: what made the system fragile was the combination of leverage and an assumption of safety that was never tested. The charts in the slides show how banks' deleveraging fell on lending; the Eurocrisis shows that the *composition* of assets matters as much as its size.

## 16.13 Assumptions, edge cases and limitations

- **Illustrative numbers.** The mixture in Section 16.5, the monitoring parameters in Section 16.6, the run parameters in Sections 16.7 and 16.8, the policy numbers in Section 16.11 and the debt path in Section 16.12 are ours. They show mechanisms and orders of magnitude, not estimates of the 2007 values. The percentages of the CDO tranches are the slide's.
- **The slide does not say what the CDOs were built from.** The assumption that the mezzanine CDO is built on the BBB layer is ours. A different choice changes the thresholds of Section 16.5 but not the lesson that a thin collateral layer under a thick senior claim is highly sensitive.
- **Charts we cannot reproduce.** Much of the second lecture is charts (house prices, household saving, consumption, lending, Japan's leverage, output after banking crises, fiscal and monetary policy, tapering). The course marks them as not reusable and the extracted text contains only their titles. We describe what each is about and quote no values.
- **"It worked" is a claim about a counterfactual.** The lecture asserts that policy worked and supports it with a historical comparison. A comparison of two episodes cannot prove causation. We present it as the lecture's claim and explain the model's channel; we do not present it as established.
- **Amplification depends on the rule.** The factor $\lambda - 1$ in the household example assumes a household that maintains leverage on its total balance sheet by borrowing and spending. If a household simply repays debt out of income the factor is $1 - 1/\lambda$ (Section 16.9). For banks that can sell assets it is $\lambda - 1$.
- **The models are partial.** We have not modelled how asset prices respond to sales beyond the price-impact model of Chapter 1; we have used a fixed multiplier in Sections 16.9 and 16.11; and we have assumed zero recoveries on defaulted loans.

## 16.14 Exercises

1. **(Concept)** For each event, name which of the four ideas of Section 16.2 (monitoring, maturity transformation, diversification, amplification) it illustrates, and say whether it is the idea working or failing: (a) a bank sells a mortgage and stops checking the borrower; (b) a factory's three-month commercial paper is not rolled over; (c) mortgages from Texas, Florida and Thailand are pooled; (d) a fall in asset prices forces banks to sell assets, which lowers prices further.
2. **(Computation)** Loans default with probability 0.05 and lose their whole value, so the standard deviation of one loan's loss is 0.2179. Pairwise correlation is $\rho = 0.1$. (a) Find the standard deviation of the average loss of a pool of $N = 25$ loans. (b) Find its limit as $N \to \infty$. (c) How many loans are needed to come within 10 percent of that limit?
3. **(Proof)** Prove that the average loss of $N$ loans with common variance $\sigma^2$ and common pairwise correlation $\rho$ has variance $\sigma^2[\rho + (1-\rho)/N]$. Then show that (a) for $N = 1$ it equals $\sigma^2$, (b) for $\rho = 1$ it equals $\sigma^2$ for every $N$, (c) for $\rho = 0$ it tends to zero.
4. **(Computation)** Suppose a high-grade structured CDO (tranches from the bottom: unrated 1 percent, BBB 1, A 2, AA 3, junior AAA 5, senior AAA 88) is built on the AA layer of the mortgage bonds (the layer from 9 to 20 percent of the pool). At what pool loss does its junior AAA tranche start to lose? Its senior AAA? At what pool loss is it wiped out? Compare with the mortgage-bond AAA tranche.
5. **(Application)** The probability that a senior tranche is touched is $10^{-7}$ if house prices behave normally and 0.9 if they fall. House prices fall with probability 0.03. (a) Find the overall probability. (b) By what factor does it exceed $10^{-7}$? (c) How small must the probability of a fall be for the common factor to contribute less than the "normal" scenario?
6. **(Computation)** In the model of Section 16.6 take $p_H = 0.9$, $p_L = 0.6$, $c = 0.02$ and $\beta = 1.25$. Find the bank's required claim $R_B$ and its minimum stake $I_B$. Find the expected loss rate of a pool with and without monitoring, and compare it with the 20 percent attachment of the mortgage-bond AAA tranche.
7. **(Computation)** A factory has assets 500 and commercial paper 450, all maturing within three months. (a) Find the critical run size $\varphi^\ast$ when mortgages sell at $q = 0.8$. (b) At what price $q$ does $\varphi^\ast$ reach 1? (c) At $q = 0.8$, what is the factory's equity after a run of $\varphi = 1/3$?
8. **(Computation)** Continue Exercise 7 with a run of $\varphi = 2/3$ at $q = 0.8$. A bank had guaranteed the factory's paper. The bank has assets 800 and capital 40. (a) Find the factory's shortfall. (b) What fraction of its capital does the bank lose in honouring the guarantee? (c) If the bank then wants to return to its initial leverage by selling assets and repaying debt, how much must it sell (Theorem 16.1)?
9. **(Computation)** A household has a house worth 200, debt 160 and equity 40. (a) The house rises by 1 percent. Find its new leverage, and the amount it must borrow to return to the initial leverage. (b) If instead the house falls by 1 percent, how much debt must it repay out of income to return to the initial leverage? (c) If the lender allows borrowing of at most 80 percent of the house's value, by how much does its borrowing capacity change in each case?
10. **(Computation)** A bank has assets 200, capital 16 and deposits 184. Its assets lose 3 percent. (a) Find its leverage before and after. (b) How much must it sell to return to its initial leverage? What fraction of its remaining assets is that? (c) How much new capital $z$ would reduce the sale to 23?
11. **(Proof)** In Theorem 16.1 suppose the bank uses its new capital $z$ to repay debt instead of holding it as assets. Show that the sale needed to restore leverage $\lambda$ is $S' = (\lambda - 1)\ell - \lambda z$, and that $S' = S - z$, where $S$ is the sale of the theorem.
12. **(Computation)** Let the multiplier be 4 and investment fall by 15 for each point of $\rho = i + x$. Before the crisis $i = 2$ and $x = 2$. The crisis raises $x$ to 7. (a) Find the fall in output at $i = 2$ and the shortfall after $i$ is cut to zero. (b) By how much must quantitative easing lower $x$ to restore output? (c) What increase in government spending would do it instead? (d) After quantitative easing has restored output, tapering raises $x$ by 0.5. By how much does output fall, and what increase in government spending offsets it?
13. **(Concept)** Explain, with the balance sheets of Chapter 15 in mind, why a central bank's purchase of mortgage-backed securities at book value does not change the commercial bank's equity but can still raise investment at a given policy rate. Why can a cut in the policy rate not do the same once $i = 0$?
14. **(Computation)** Debt is 50 percent of GDP and $r = 2\%$. In year 1, $g = -2\%$ and the primary deficit is 6 percent of GDP; in year 2, $g = 0$ and the deficit is 6 percent. (a) Find the debt ratio after two years. (b) Afterwards $g = 1\%$. What primary surplus stabilises the ratio? (c) If the government instead runs a zero primary balance, what is the ratio five years later?
15. **(Application)** A bank has leverage 40 and holds 90 percent of its assets in government bonds, treated as the risky asset. (a) What fall in the bonds' value makes the bank insolvent? (b) A fall of 4 percent occurs. What capital injection, as a percentage of assets, restores zero equity? For assets of 500, how much is that? (c) Repeat (a) and (b) if the bank holds 30 percent in bonds.
16. **(Concept)** True, false or uncertain, with a short reason: (a) Securitization removes risk from the financial system. (b) A factory that cannot roll over its commercial paper is necessarily insolvent. (c) Quantitative easing at the zero lower bound shifts the LM curve. (d) A household with house 100, debt 90 and equity 10 loses 10 percent of its equity when the house loses 1 percent.
17. **(Proof)** A collateral layer runs from $a$ to $b$ in pool-loss terms, with width $w = b - a$. (a) Prove that a CDO tranche attaching at the fraction $\alpha$ of the collateral starts to lose when the pool loss is $a + w\alpha$. (b) Prove that the senior tranche goes from no loss to a total loss over a pool-loss range of width $w(1-\alpha)$. (c) Evaluate for $w = 3$ points and $\alpha = 0.38$, and compare with the range for the mortgage-bond AAA tranche.

### Solutions

> **Solution 16.1**
>
> (a) Monitoring, failing: the bank's stake is zero, so it has no incentive to monitor. (b) Maturity transformation, failing: the short-term lenders' refusal to roll over is a run, as in Diamond-Dybvig. (c) Diversification, working in the sense that regional risk is shared, but not against a risk common to all regions. (d) Amplification, a leverage cycle: a bank that must restore its leverage sells assets, which lowers prices and reduces capital again.

> **Solution 16.2**
>
> (a) $\sigma\sqrt{\rho + (1-\rho)/N} = 0.2179\sqrt{0.1 + 0.9/25} = 0.2179\sqrt{0.136} = 0.2179 \times 0.3688 = 0.0804$: 8.04 points.
>
> (b) $\sigma\sqrt{\rho} = 0.2179 \times 0.3162 = 0.0689$: 6.89 points.
>
> (c) We need $\sqrt{0.1 + 0.9/N} \le 1.1\sqrt{0.1}$, so $0.1 + 0.9/N \le 1.21 \times 0.1$, which gives $0.9/N \le 0.021$ and $N \ge 42.86$. So $N = 43$ loans. Check: $\sqrt{0.1 + 0.9/43} = 0.3478 \le 1.1 \times 0.3162 = 0.3479$; with $N = 42$, $\sqrt{0.1 + 0.9/42} = 0.3485 > 0.3479$.

> **Solution 16.3**
>
> Write $\bar D = \frac1N \sum_i D_i$. Then $\operatorname{Var}(\bar D) = \frac{1}{N^2}\big[\sum_i \operatorname{Var}(D_i) + \sum_{i \ne j}\operatorname{Cov}(D_i, D_j)\big]$. There are $N$ variances equal to $\sigma^2$ and $N(N-1)$ ordered pairs with covariance $\rho\sigma^2$, since the correlation is the covariance divided by $\sigma^2$. So $\operatorname{Var}(\bar D) = \frac{N\sigma^2 + N(N-1)\rho\sigma^2}{N^2} = \sigma^2\Big[\frac1N + \rho - \frac{\rho}{N}\Big] = \sigma^2\Big[\rho + \frac{1-\rho}{N}\Big]$. (a) $N = 1$: $\sigma^2[\rho + 1 - \rho] = \sigma^2$. (b) $\rho = 1$: $\sigma^2[1 + 0] = \sigma^2$. (c) $\rho = 0$: $\sigma^2/N \to 0$.

> **Solution 16.4**
>
> The collateral layer is the AA layer, $a = 9$ and $b = 20$, width $w = 11$. Tranches from the bottom attach at: unrated 0, BBB 1, A 2, AA 4, junior AAA 7, senior AAA 12 percent of the collateral.
>
> Junior AAA starts to lose at $9 + 11 \times 0.07 = 9.77$ percent of the pool. Senior AAA starts at $9 + 11 \times 0.12 = 10.32$ percent. It is wiped out when the layer is wiped out, at 20 percent.
>
> The mortgage-bond AAA tranche loses nothing until 20 percent. The structured senior AAA starts to lose at about half that, $20/10.32 = 1.94$ times lower.

> **Solution 16.5**
>
> (a) $0.97 \times 10^{-7} + 0.03 \times 0.9 = 0.027000097$, about 2.7 percent.
>
> (b) $0.027/10^{-7} = 2.7 \times 10^{5}$, about 270 000 times.
>
> (c) The common factor contributes less than the normal scenario when $0.9\,p < (1-p)\,10^{-7}$, that is $p < 10^{-7}/(0.9 + 10^{-7}) = 1.11 \times 10^{-7}$. The probability of the common event would have to be about one in nine million, so small that no investor would treat it as negligible in a market where house prices have fallen before.

> **Solution 16.6**
>
> $\Delta p = 0.9 - 0.6 = 0.3$. The required claim is $R_B = c/\Delta p = 0.02/0.3 = 0.0667$ per unit lent. The minimum stake is $I_B = c\,p_L/(\beta\,\Delta p) = 0.02 \times 0.6/(1.25 \times 0.3) = 0.012/0.375 = 0.032$, that is 3.2 percent of the loan.
>
> With monitoring the default rate is $1 - p_H = 10\%$; without it, $1 - p_L = 40\%$. With zero recoveries the expected pool loss is 10 percent or 40 percent. The attachment of the mortgage-bond AAA tranche is 20 percent: the monitored pool's expected loss is half of it, and the unmonitored pool's expected loss is twice it, so the average pool without monitoring is already past the AAA attachment.

> **Solution 16.7**
>
> $E_0 = 500 - 450 = 50$. (a) $\varphi^\ast = E_0 q/(D(1-q)) = 50 \times 0.8/(450 \times 0.2) = 40/90 = 4/9 = 0.444$.
>
> (b) $\varphi^\ast = 1$ when $q = D/A = 450/500 = 0.9$. Check: $50 \times 0.9/(450 \times 0.1) = 1$.
>
> (c) $E = 50 - \varphi D(1/q - 1) = 50 - (1/3)(450)(0.25) = 50 - 37.5 = 12.5$.

> **Solution 16.8**
>
> (a) $E = 50 - (2/3)(450)(0.25) = 50 - 75 = -25$: the shortfall is 25.
>
> (b) The bank pays 25 out of capital 40 and keeps 15: it loses $25/40 = 62.5$ percent of its capital.
>
> (c) Its initial leverage is $800/40 = 20$. Its loss is $\ell = 25 < K = 40$ and $z = 0$, so Theorem 16.1 gives $S = (20 - 1) \times 25 = 475$. Check: capital 15 supports assets of $20 \times 15 = 300$; its assets after the loss are $800 - 25 = 775$; the difference is 475. So a loss of 25 forces a sale of 475, 61 percent of its assets.

> **Solution 16.9**
>
> Initial leverage is $200/40 = 5$.
>
> (a) A rise of 1 percent is $\ell = 2$: the house is worth 202, equity is 42, leverage is $202/42 = 4.81$. Borrowing $(\lambda - 1)\ell = 4 \times 2 = 8$ and holding it as cash gives debt 168, assets 210, equity 42 and leverage $210/42 = 5$. ✓
>
> (b) A fall of 1 percent: house 198, equity 38. Repaying $d$ from income gives $198/(38 + d) = 5$, so $38 + d = 39.6$ and $d = 1.6$. Check with $d = \ell(1 - 1/\lambda) = 2 \times 0.8 = 1.6$. ✓
>
> (c) With a limit of 80 percent of the house's value, capacity changes by $0.8 \times 2 = 1.6$ in each direction. So the capacity rule gives the same number, 1.6, as repaying out of income, and not the 8 of the leverage-on-total-assets rule.

> **Solution 16.10**
>
> (a) Before: $200/16 = 12.5$. The loss is $\ell = 0.03 \times 200 = 6$: assets 194, capital 10, leverage $194/10 = 19.4$.
>
> (b) $S = (\lambda - 1)\ell = 11.5 \times 6 = 69$. Check: capital 10 supports assets of 125, and $194 - 125 = 69$. The fraction is $69/194 = 35.6$ percent.
>
> (c) $S = (\lambda - 1)(\ell - z) = 23$ gives $\ell - z = 23/11.5 = 2$, so $z = 4$. Check: assets $194 + 4 - 23 = 175$, capital $10 + 4 = 14$ and $175/14 = 12.5$. ✓

> **Solution 16.11**
>
> After the loss, assets are $\lambda K - \ell - S$ and debt is $(\lambda - 1)K - S - z$, since the bank repays $S$ from sales and $z$ from new capital. Capital is assets minus debt: $\lambda K - \ell - S - (\lambda-1)K + S + z = K - \ell + z$. Leverage $\lambda$ means $\lambda K - \ell - S = \lambda(K - \ell + z)$, so $-\ell - S = -\lambda\ell + \lambda z$ and $S' = (\lambda - 1)\ell - \lambda z$.
>
> With $S = (\lambda - 1)(\ell - z) = (\lambda - 1)\ell - (\lambda - 1)z$ we get $S - S' = -(\lambda - 1)z + \lambda z = z$. Check with $\lambda = 10$, $\ell = 5$, $z = 2$: $S = 27$, $S' = 45 - 20 = 25$, difference 2. ✓ Using new capital to repay debt rather than hold it saves a sale of exactly $z$.

> **Solution 16.12**
>
> Output changes by $4 \times (-15)\,\Delta\rho = -60\,\Delta\rho$. Before: $\rho = 4$.
>
> (a) At $i = 2$, $\rho = 9$ and output falls by $60 \times 5 = 300$. At $i = 0$, $\rho = 7$ and the shortfall is $60 \times 3 = 180$.
>
> (b) $\rho$ must fall by 3: quantitative easing must lower $x$ from 7 to 4.
>
> (c) $\Delta G = 180/4 = 45$.
>
> (d) A rise of 0.5 in $x$ lowers output by $60 \times 0.5 = 30$. Government spending of $30/4 = 7.5$ offsets it.

> **Solution 16.13**
>
> At book value the commercial bank swaps an asset worth 60 for 60 of reserves: its total assets and equity are unchanged (Worked example 15.9). What changes is the *risk*: the same equity now backs a balance sheet with fewer risky assets, so lenders require a smaller spread $x$. Investment depends on $\rho = i + x$, so a lower $x$ at a given $i$ raises investment: the IS curve shifts.
>
> A cut in the policy rate lowers $i$. At $i = 0$ it cannot fall further (a lower rate would be less than the zero that cash pays), so $\rho$ cannot be reduced through $i$. Only $x$, or fiscal policy, remains.

> **Solution 16.14**
>
> (a) Year 1: $b_1 = (1.02/0.98)(0.5) + 0.06 = 0.5204 + 0.06 = 0.5804$. Year 2: $b_2 = 1.02 \times 0.5804 + 0.06 = 0.6520$.
>
> (b) Stabilising requires $b = \frac{1+r}{1+g}b - d$ with $d = -s$, so the surplus $s = \frac{r - g}{1+g}b = \frac{0.01}{1.01}\times 0.6520 = 0.00646$: about 0.65 percent of GDP.
>
> (c) Each year $b$ is multiplied by $1.02/1.01 = 1.0099$, so after five years $b = 0.6520 \times 1.0099^5 = 0.6849$.

> **Solution 16.15**
>
> The bank fails when the loss on bonds exceeds its capital, $1/\lambda = 2.5$ percent of assets.
>
> (a) A fall $f$ costs $0.9f$ of assets, which exceeds 0.025 when $f > 0.025/0.9 = 2.78$ percent (equivalently $1/(\alpha\lambda) = 1/36$).
>
> (b) A 4 percent fall costs $0.9 \times 0.04 = 3.6$ percent of assets. Capital is 2.5 percent, so equity is $-1.1$ percent of assets; an injection of 1.1 percent restores zero equity, which is $0.011 \times 500 = 5.5$ for assets of 500.
>
> (c) With 30 percent in bonds: $1/(0.3 \times 40) = 8.33$ percent. A 4 percent fall costs $0.3 \times 0.04 = 1.2$ percent of assets, less than the 2.5 percent capital; the bank survives with 1.3 percent, and no injection is needed.

> **Solution 16.16**
>
> (a) False. Securitization transfers risk and can diversify idiosyncratic risk, but a common factor remains in the pool, and the structure can concentrate it in the senior tranches (Section 16.5).
>
> (b) False. Like a bank in Diamond-Dybvig, it can be solvent but illiquid: if the fire-sale price is high enough, $q \ge D/A$, even a total refusal to roll over leaves positive equity (Section 16.7).
>
> (c) False. The lecture draws quantitative easing as a shift of the IS curve: the LM curve has already moved as far as it can at the zero lower bound.
>
> (d) True. Equity falls from 10 to 9, a fall of 10 percent, ten times the 1 percent fall in the house price, which is the leverage ratio.

> **Solution 16.17**
>
> (a) The collateral loss fraction $f$ is 0 for pool loss $\ell \le a$, 1 for $\ell \ge b$, and in between the layer loses in proportion to the pool loss above $a$: $f = (\ell - a)/w$. A tranche attaching at $\alpha$ starts to lose when $f = \alpha$, that is $\ell = a + w\alpha$.
>
> (b) The senior tranche is wiped out when $f = 1$, at $\ell = b = a + w$. The range of pool loss over which it goes from nothing to everything is $(a + w) - (a + w\alpha) = w(1 - \alpha)$.
>
> (c) $w(1 - \alpha) = 3 \times 0.62 = 1.86$ points of pool loss (from 3.14 to 5 when $a = 2$). The mortgage-bond AAA tranche, in the same terms, goes from 20 to 100 percent: 80 points. The structured "AAA" is 43 times less forgiving.

## 16.15 Summary

The lecture's account of the crisis is a chain of promises, and each link is a model from the earlier chapters.

- Diversification reduces the risk that is specific to each loan, not a risk common to all of them: the variance of a pool's average loss tends to $\rho\sigma^2$, not to zero.
- Securitization pooled loans and tranched claims. A thin collateral layer under a thick senior tranche can carry the same rating as a far safer security while tolerating a far smaller loss.
- A bank that sells a loan has no stake, $I_B = 0$, so by the Holmström–Tirole model it will not monitor.
- Factories with long assets and three-month liabilities, backed by bank guarantees, were exposed to runs in the Diamond-Dybvig sense, and a fire-sale price $q$ decided how big a run was fatal: $\varphi^\ast = E_0 q/(D(1-q))$.
- Leverage amplifies: a loss $\ell$ forces a bank with leverage $\lambda$ to sell $(\lambda - 1)(\ell - z)$, where $z$ is new capital. Households' deleveraging and banks' deleveraging both reduce spending and credit.
- Policy worked through three channels: lower rates until the zero lower bound, quantitative easing (lowering the spread $x$ in $\rho = i + x$) and fiscal policy. The claim that it "worked" is the course's, and rests on a comparison of episodes.
- The legacy is debt: governments' debt ratios follow $b_t = \frac{1+r}{1+g}b_{t-1} + d_t$, and in the euro area the loop between banks' holdings of government bonds and governments' support for banks made leverage a sovereign problem.

Remember the structure of the argument as much as the numbers: every claim in this chapter is a balance-sheet identity plus a behavioural assumption, and the crisis happened where the behavioural assumption (independence, monitoring, safe bonds, rollover) was false.

## Sources

Course materials, MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014 ([course page](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/)):

- Lecture slides, *Financial Crisis and Our Models*: the review of what banks are for, the Texas example, securitization and the CDO factory, the structure of a CDO, the absence of monitoring, the run on commercial paper, the balance sheet of the factories, bank guarantees, the illusion of diversification and the government rescue. Sections 16.2 to 16.8.
- Lecture slides, *The Crisis: Where Are We?*: house prices and household debt, household deleveraging, asset prices and banks' leverage, the leverage cycle, bank deleveraging and lending, Japan and the length of deleveraging, output after banking crises, the policy response and its comparison with the 1930s, fiscal policy, US federal debt, the zero lower bound and quantitative easing in the Holmström–Tirole model, and tapering. Sections 16.9 to 16.12. The slides' data charts are third-party images and are not reproduced.
- Lecture notes for sessions 1 to 7, the part on the financial crisis: balance sheets of households and banks, leverage, probability of default and value at risk, leverage of US and European banks, leverage cycles and fire sales, the outline of the policy response and legacy. Sections 16.9, 16.10 and 16.12.
- Problem Set 3, the paradox of saving revisited: Section 16.9 (Worked example 16.8 uses its idea with our own numbers).

Supplementary references (beyond the course):

- John Gapper, "Promises that proved ultimately empty", *Financial Times*, 10 January 2012, and Andrew Palmer, "Playing with fire", *The Economist*, 25 February 2012: the lecture's background reading.
- Richard C. Koo, *The Holy Grail of Macroeconomics: Lessons from Japan's Great Recession*, Wiley, 2008: source of the Japan slides.
- Barry Eichengreen and Kevin H. O'Rourke, "A tale of two depressions", VoxEU, March 2010: source of the output comparison.
- International Monetary Fund, *World Economic Outlook*, October 2008, October 2009, October 2013 and April 2014: sources of the slides' charts.
- Nobuhiro Kiyotaki and John Moore, "Credit cycles", *Journal of Political Economy* 105(2), 1997, for the collateral-leverage loop of Chapter 5 that Section 16.10 relies on.
