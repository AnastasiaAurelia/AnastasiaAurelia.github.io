## 7.1 The cash that nobody asked for

A successful firm eventually earns more cash than it can invest well. The board then faces a question that sounds administrative and turns out to be deep: what do we do with the surplus? There are only three honest answers. Invest it in projects, keep it inside the firm, or send it to the owners. The first answer belongs to the valuation chapters that follow. This chapter studies the third, and the choice that comes with it: *how* should the money be sent, *how often*, and *how much*?

The question matters because the choice is not a detail of bookkeeping. Look at Apex Drugs, the firm from the practice midterm that closes this chapter. In 1992 it earned net income of \$445.9 million, held \$593.3 million in cash and had only \$13.9 million of debt. Its management paid out about 60% of earnings as dividends year after year. Was that the right amount? Would it have been better to borrow and buy back shares? Would investors have reacted differently? Each of those questions has a clean answer only after we separate what is *irrelevant* from what is *relevant*.

The course answers in the same order as Chapter 2 did for capital structure. First a benchmark: in perfect capital markets, payout policy cannot change the value of the firm. That result, due to Modigliani and Miller, is a proof that any claim that "dividends make the firm worth more" must secretly rely on something else. Second, a list of the "something else" candidates: taxes, information and the behaviour of managers. Third, an application, in which a firm must choose among payout methods under uncertainty.

By the end of the chapter you should be able to:

- compute dividend per share, dividend yield and payout ratio, and read a dividend calendar;
- prove, with numbers and with algebra, that dividend policy is irrelevant when markets are perfect;
- explain the three tax puzzles and quantify them;
- state the signaling and free cash flow hypotheses and say what each predicts;
- compare open-market purchases, fixed-price tender offers and Dutch auctions;
- write the memo that the Intel assignment asks for, using a worked example with clearly labelled stylised numbers;
- answer a complete practice midterm that mixes forecasting, capital structure and payout.

> **Key idea: the right question**
>
> Payout policy is a financial transaction, so by itself it cannot create value. Ask instead: *does the change in payout policy change the size of the pie?* It can, through taxes, through the information it conveys, and through its effect on what managers do with cash. Everything else is an illusion.

## 7.2 Two ways to pay out cash

### Cash dividends

A **cash dividend** is a payment from the firm to its shareholders. Three features separate it from interest.

- The amount is not fixed by contract. The board can change it at any time, and missing a dividend is not a default (unlike missing an interest payment).
- It is usually paid quarterly.
- Firms distinguish **regular dividends**, which investors expect to be maintained, from **special dividends**, which are less likely to be repeated.

A dividend is reported in three equivalent ways. Let $\text{DPS}$ be the **dividend per share** (dollars paid on one share), $P$ the share price and $\text{EPS}$ the **earnings per share** (net income divided by the number of shares). Then

$$
\text{dividend yield} = \frac{\text{DPS}}{P}, \qquad \text{payout ratio} = \frac{\text{DPS}}{\text{EPS}}, \qquad \text{retention ratio} = 1 - \text{payout ratio}.
$$

The payout ratio is also called $d$ in the sustainable growth formula $g^\ast = (1-d)\,ROE$ of Chapter 1; the **retention ratio** $1-d$ is the fraction of earnings the firm keeps.

> **Worked example 7.1: Apex's dividend record**
>
> From the practice midterm data, DPS and EPS in dollars for 1988 to 1992 were 1.00/1.75, 1.15/1.94, 1.33/2.21, 1.50/2.51 and 1.70/2.84. The payout ratios are therefore $1.00/1.75 = 57.1\%$, $1.15/1.94 = 59.3\%$, $1.33/2.21 = 60.2\%$, $1.50/2.51 = 59.8\%$ and $1.70/2.84 = 59.9\%$. The ratio is almost constant near 60%.
>
> Dividends grew at $(1.70/1.00)^{1/4} - 1 = 14.2\%$ per year and earnings per share at $(2.84/1.75)^{1/4} - 1 = 12.9\%$ per year. The dividend has grown a little faster than earnings, because the payout ratio crept up from 57% to 60% in the first years.
>
> The data give no share price. If the price were, say, \$45 (an illustrative figure, not Apex's), the 1992 yield would be $1.70/45 = 3.8\%$. Net income of \$445.9 million divided by EPS of \$2.84 implies about 157 million shares, so total dividends in 1992 were about $1.70 \times 157.0 = \$266.9$ million, and the firm retained about $445.9 - 266.9 = \$179.0$ million.

### Share repurchases

In a **share repurchase** (or *buyback*) the firm uses cash to buy some of its own shares. The shares it buys are usually held in the firm's treasury and may be resold later when the firm needs to issue shares. They no longer vote or receive dividends, so the remaining shareholders own a larger fraction of the firm. The course lists three methods: open-market purchases, fixed-price tender offers and Dutch auctions. Section 7.8 treats them in detail. The lecture notes that repurchases were not allowed in many countries; rules have changed since 2003, so check the current law of the market you study.

### Calendar of a cash dividend

A dividend does not arrive on one date. The course lists four (declaration, cum-dividend, ex-dividend and payment); the record date, which the declaration announces and which fixes the others, is the fifth that you need.

- **Declaration date:** the firm announces the dividend, the record date and the payment date.
- **Cum-dividend date:** the last day on which a purchased share still carries the right to the dividend (in the lecture's convention, about five trading days before the record date).
- **Ex-dividend date:** the first day on which shares trade *without* the right; it is the day after the cum-dividend date.
- **Record date:** the date on which the firm's list of shareholders decides who is paid.
- **Payment date:** the day the dividend is paid.

> **Worked example 7.2: a dividend calendar**
>
> A firm declares a quarterly dividend of \$0.40 on Thursday 9 April 2026, with record date Friday 8 May and payment date Friday 22 May. Counting five trading days back from the record date gives the cum-dividend date, Friday 1 May. The ex-dividend date is the next trading day, Monday 4 May.
>
> Suppose the share closes at \$40.00 on 1 May. Someone who buys that day receives \$0.40 on 22 May; someone who buys on 4 May does not. If markets were perfect and there were no taxes, no one would pay the same for the two shares, and the price on 4 May would open near \$39.60. The drop equals the dividend because the firm has handed \$0.40 of its assets to the old shareholders. Nothing was created or destroyed.

Beyond the course: settlement rules have been shortened since the 2003 lecture (in the United States, trades have settled one business day after the trade since 2024), and the ex-dividend date now falls on the record date itself. The logic of the example is unchanged. The ex-dividend price drop is the first appearance of a theme of this chapter: money that leaves the firm leaves its value too.

### Stock dividends and stock splits

A **stock dividend** gives each shareholder extra shares. A **stock split** exchanges each share for several. The lecture's examples: five extra shares for every 100 held is a 5% stock dividend, and a two-for-one split is a 100% stock dividend.

These differ from cash dividends in one decisive respect: no cash leaves the firm. They are therefore *not* part of payout policy, and the similarity of names is misleading.

> **Worked example 7.3: splitting a share**
>
> You hold 100 shares at \$60, worth \$6,000. After a two-for-one split you hold 200 shares at \$30, worth \$6,000. After a 5% stock dividend you hold $100 \times 1.05 = 105$ shares at $60 \times 100/105 = \$57.14$, again worth \$6,000. Your wealth is unchanged, because the firm's assets are unchanged; the pie is cut into smaller slices.

## 7.3 Modigliani and Miller on dividends

### The problem the theorem solves

Common sense says: "Of course a firm that pays dividends is worth more. The cash is real." A competing common sense says: "Of course a firm that keeps cash to grow is worth more." Both statements are about *what happens to the cash*, which is a question about investment and about the pie. The theorem separates the question of *what the firm does with its assets* from the question of *how it moves money between itself and its owners*.

### Statement

> **Theorem 7.1 (Modigliani–Miller dividend irrelevance)**
>
> In perfect capital markets, with the firm's investment policy held fixed, the value of the firm is independent of its payout policy.

The three assumptions inside "perfect capital markets" matter: no taxes or transaction costs, no information advantage of managers over investors, and no agency problem. Section 7.5 to 7.7 reintroduce each one. The proof below also uses two simplifications: the firm has no debt (so firm value and equity value coincide), and the required return $r$ on the stock does not depend on the payout mix. Both are harmless here, because Chapter 2 showed that the financing mix is irrelevant in the same perfect markets.

### Proof by sources and uses

The lecture proves the result with three observations: paying a dividend is a zero-NPV transaction, investors who want cash can replicate dividends by selling shares, and investors who do not want cash can replicate a no-dividend stock by reinvesting. We turn these into an algebraic argument.

Fix a date $t$. Let $\text{FCF}_t$ be the free cash flow the firm's investments generate, $\text{Div}_t$ the total dividends, $\text{Rep}_t$ the total repurchases and $\text{Iss}_t$ the money raised by issuing new shares. Keep the firm's cash balance constant. Then cash in must equal cash out:

$$
\text{FCF}_t + \text{Iss}_t = \text{Div}_t + \text{Rep}_t .
$$

Rearranged, the net cash that goes to shareholders is the same whichever mix of dividends, repurchases and issues the firm chooses:

$$
\text{Div}_t + \text{Rep}_t - \text{Iss}_t = \text{FCF}_t .
$$

Now value. The old shareholders' stake is worth the present value of what *they* receive. New shares sold at a fair price are a zero-NPV deal for the old shareholders (the new investors pay exactly what their claim is worth), so the old shareholders' claim equals the present value of $\text{Div}_t + \text{Rep}_t - \text{Iss}_t$, the net payout. With the stock's required return $r$,

$$
V_0 = \sum_{t=1}^{\infty} \frac{\text{Div}_t + \text{Rep}_t - \text{Iss}_t}{(1+r)^t} = \sum_{t=1}^{\infty} \frac{\text{FCF}_t}{(1+r)^t} .
$$

The right side contains only the free cash flows of the investments. It does not contain the split between dividends, repurchases and issues, so no choice of split can move $V_0$. This completes the proof. Note what we used: the identity $\text{FCF}_t + \text{Iss}_t = \text{Div}_t + \text{Rep}_t$ (a fact about accounting), fair pricing of new shares (a fact about markets), and fixed investment (a decision *not* being changed).

### A one-period formula for the price

The price is always the discounted value of what the stock pays next period. Let $P_0$ be today's price, $D_1$ the dividend per share paid next period, and $P_1$ the price immediately *after* that dividend (the ex-dividend price). Then

$$
P_0 = \frac{D_1 + P_1}{1 + r} .
$$

If the firm pays an extra dollar per share now, financed by new shares, the old shares are left with a smaller claim on later cash flows, so $P_1$ is lower. The proof says the fall is exactly one dollar, so the sum $D_1 + P_1$ is unchanged. The example makes this concrete, and Exercise 6 proves it in general.

> **Worked example 7.4: Marlow Plc raises its dividend**
>
> Marlow generates free cash flow of \$2.4 million a year forever. Its stock has required return $r = 12\%$ and there are 400,000 shares. Marlow currently pays out all free cash flow as dividends.
>
> *Policy A (status quo).* DPS = 2,400,000/400,000 = \$6. Value $= 2{,}400{,}000/0.12 = \$20$ million, so the price is $20{,}000{,}000/400{,}000 = \$50$ and the yield is $6/50 = 12\%$.
>
> *Policy B.* Next year only, Marlow pays a dividend of \$9 per share, more than it earned. The extra $3 \times 400{,}000 = \$1{,}200{,}000$ is raised by issuing new shares. The new shares carry the same risk, so new investors also demand 12%. To raise \$1,200,000 Marlow must promise them a perpetuity of $0.12 \times 1{,}200{,}000 = \$144{,}000$ a year.
>
> From year 2 on, the old shareholders receive $2{,}400{,}000 - 144{,}000 = \$2{,}256{,}000$ a year, or \$5.64 per share. Right after the year-1 dividend a share is worth $5.64/0.12 = \$47$, so $P_1 = 47$. New shares are sold at \$47 each, and Marlow issues $1{,}200{,}000/47 \approx 25{,}532$ of them. Check: $25{,}532 \times 5.64 \approx 144{,}000$.
>
> Today's price is $P_0 = (9 + 47)/1.12 = 56/1.12 = 50$.
>
> Under Policy A the same formula gives $(6 + 50)/1.12 = 50$. The price is unchanged. The dividend is higher by \$3 and the ex-dividend price lower by \$3.

The next figure shows the two prices side by side. Each bar is the \$50 price of a share today, cut into the present value of the year-1 dividend and the present value of the ex-dividend price. Policy B shifts \$2.68 of value from the second slice to the first and adds nothing to the total.

<!-- visual:f7-1 -->

### Homemade dividends

The second and third steps of the lecture's proof explain why the market does not pay for dividends: an investor can make her own. Take an investor who owns 1,000 Marlow shares.

> **Worked example 7.5: replicating one policy with the other**
>
> *Under Policy A* at year 1 she holds 1,000 shares worth \$50 each plus a cash dividend of $6 \times 1000 = \$6{,}000$: total wealth \$56,000.
>
> *Under Policy B* she holds 1,000 shares worth \$47 plus a dividend of \$9,000: total wealth $47{,}000 + 9{,}000 = \$56{,}000$. The same.
>
> Suppose she wants the cash flow of Policy A though Marlow chose B. She *reinvests* \$3,000 of the dividend in new shares at \$47: $3000/47 = 63.83$ shares. Then she holds 1,063.83 shares worth $1063.83 \times 47 = \$50{,}000$, keeps \$6,000 in cash, and from year 2 on receives $1063.83 \times 5.64 = \$6{,}000$ per year, exactly the Policy A dividend.
>
> Conversely, under Policy A she can *sell* some shares to create the cash she wants. A dividend she can make herself, at no cost, cannot be worth a premium.

### Using the result sensibly

Three corollaries are worth keeping.

First, the **bird-in-the-hand fallacy** is a fallacy. It says that a dividend today is safer than a promised future payment, so investors pay a premium for dividend payers. The argument confuses two policies. In Marlow's example the dividend rose and the price did not: the extra cash received today was exactly offset by a lower ex-dividend price, and the extra cash was financed by new shareholders who share the same risky future.

Second, when a firm is observed to gain value by paying a dividend, the cause is nearly always something else. The popularity of the fallacy comes from the intuition that shareholders would rather have the cash than watch managers invest it in negative-NPV projects. That is a statement about investment policy. If managers paid the dividend but raised new equity to fund the same bad projects, no value would be created. Whenever you read "dividends raised the stock price", ask what else changed.

Third, the theorem tells you where to look: how does the payout policy change the size of the pie? The lecture names three channels, taxes, signals and constraints on managers, and the rest of this chapter takes them in turn.

## 7.4 Repurchases are dividends in disguise

In perfect markets a repurchase is as irrelevant as a dividend, and for the same reason. The proof of Section 7.3 already allowed for repurchases ($\text{Rep}_t$ appears in the identity). Seeing it with numbers shows two further things: how a shareholder replicates one with the other, and why earnings per share is a poor guide.

> **Worked example 7.6: Tarn Ltd, dividend versus buyback**
>
> Tarn has 1,000 shares trading at \$50, so its equity is worth \$50,000. Of this, \$5,000 is excess cash and \$45,000 is the value of operations. Net income is \$4,000, of which \$150 is after-tax interest on the cash.
>
> *Option 1: a dividend of \$5 per share.* The \$5,000 of cash leaves, so equity falls to \$45,000. The ex-dividend price is $45{,}000/1000 = \$45$.
>
> *Option 2: a repurchase.* Tarn buys $5{,}000/50 = 100$ shares at \$50. Equity is \$45,000 spread over 900 shares: price $45{,}000/900 = \$50$.
>
> *An investor holding 10 shares.* Option 1: \$50 cash plus $10 \times 45 = \$450$ of shares, total \$500. Option 2: she sells 1 share to the firm for \$50 and keeps 9 shares worth \$450, total \$500. She chooses the cash flows she prefers by deciding whether to sell; the firm's choice does not matter.
>
> *Earnings per share.* Before: $4000/1000 = \$4.00$ and a price-earnings ratio of $50/4 = 12.5$. Both options remove the \$150 of interest income, so net income is \$3,850. After the dividend: EPS $= 3850/1000 = \$3.85$, price \$45, P/E $= 11.69$. After the buyback: EPS $= 3850/900 = \$4.28$, price \$50, P/E $= 11.69$.
>
> The buyback "raises EPS" by $4.2778/4.00 - 1 = 6.9\%$. The shareholder is not richer by a cent. The same company, with the same investors and the same wealth, shows two different EPS figures because the *number of shares* changed. EPS is a poor yardstick for payout decisions. The lecture warns about the same confusion in a different place: when firms with different capital structures are compared on P/E, the share count and expected earnings both move.

The mirror image is a repurchase at the *wrong price*. Perfect markets include the assumption that shares trade at their fair value. If management buys at a price below true value, wealth passes from the sellers to the remaining holders; at a price above true value it passes in the other direction. Exercise 8 measures this transfer. The effect is a zero-sum transfer among shareholders, not a gain to the firm as a whole, but it explains why repurchases carry signals (Section 7.7) and why tender offers must be designed carefully (Section 7.8).

## 7.5 Taxes and the three puzzles

### Where the tax wedge sits

Perfect markets have no taxes. Real ones do, and the lecture's observation about the US system is that a cash dividend is taxed twice. At the firm level it is paid out of income that has already borne corporate tax. At the personal level it is taxed again, as ordinary income. (When the receiver is itself a company, the US system exempted 70% of the dividend from tax in the lecture's description; we leave that aside.) By contrast, interest is deducted before corporate tax, and a capital gain is taxed at a lower rate and, importantly, *only when the shareholder sells*.

Let us name the rates. All values below are illustrative round numbers, not the rates of any particular year.

| Symbol | Meaning | Value used here |
|---|---|---|
| $t_c$ | corporate tax rate | 30% |
| $\tau_d$ | personal tax rate on dividends (ordinary income) | 40% |
| $\tau_i$ | personal tax rate on interest | 40% |
| $\tau_g$ | personal tax rate on capital gains | 20% |

The lecture says dividends and interest are taxed at the same rate at the investor level, so $\tau_i = \tau_d$. Three puzzles follow. Each says the same thing: if you want to give cash to shareholders, there is a cheaper way than a regular dividend, so why do so many firms pay one?

### Puzzle 1: dividends versus interest

Suppose the firm earns \$100 before tax and wants the investor to receive it, either as interest on a bond or as a dividend on a share.

- *Interest route.* Interest is deductible, so the firm owes no corporate tax. The investor receives \$100 and pays $\tau_i = 40\%$: she keeps $100 \times (1 - 0.40) = \$60$.
- *Dividend route.* The firm pays corporate tax $0.30 \times 100 = \$30$, leaving \$70 to distribute. The investor pays $\tau_d = 40\%$ on it: she keeps $70 \times (1 - 0.40) = \$42$.

So \$100 of pre-tax income delivers \$60 through interest and \$42 through a dividend. The wedge is the corporate tax: the dividend route leaves $(1 - t_c)(1 - \tau_d) = 0.42$ of each dollar and the interest route $(1 - \tau_i) = 0.60$. Paying money out through debt interest dominates. (This is the same advantage of debt that Chapter 3 studied. Chapter 3 also explained what offsets it: expected distress costs and the personal tax on interest income.)

### Puzzle 2: dividends versus capital gains

Suppose the investor is indifferent about the *timing* of the cash. Compare paying out the year's return as dividends with letting the share price rise by the same amount. A dividend is taxed at $\tau_d$ in the year it is paid. A gain is taxed at the lower rate $\tau_g$, and only on the day the share is sold. Deferral is valuable: tax paid later costs less in present value.

> **Worked example 7.7: ten years of compounding**
>
> An investor puts \$100 into an asset whose pre-tax return is 8% a year, and she plans to sell after ten years.
>
> *Dividends.* Each year the 8% is paid as a dividend, she pays $\tau_d = 40\%$, and she reinvests the remainder. The after-tax return per year is $0.08 \times 0.60 = 4.8\%$ and she ends with $100 \times 1.048^{10} = \$159.81$.
>
> *Capital gains.* The 8% is retained by the firm and compounds inside it, so the investment grows to $100 \times 1.08^{10} = \$215.89$. At the sale she pays $\tau_g = 20\%$ on the gain: $0.20 \times 115.89 = \$23.18$. She keeps $215.89 - 23.18 = \$192.71$.
>
> The two routes carry the same pre-tax return and the same risk, yet the capital-gain route ends \$32.90 higher, or 20.6% more. In terms of an annual rate, the dividend investor earns 4.80% after tax and the capital-gain investor $(192.71/100)^{1/10} - 1 = 6.78\%$.

The lecture adds a practical remark. If the shareholder needs cash she can create it herself by selling a fraction of her shares equal to the yield she wants: the homemade dividend of Section 7.3 works in reverse as a homemade payout.

### Puzzle 3: dividends versus repurchases

In a repurchase, the shareholder who sells to the firm is taxed as if she were selling to another investor: as a capital gain. A shareholder who does not sell pays nothing at all. So if the firm wants to pay out cash, a repurchase seems to dominate a dividend by exactly the difference between $\tau_d$ and $\tau_g$.

> **Worked example 7.8: the price of the dividend choice**
>
> A firm has \$1,000,000 of after-corporate-tax cash to distribute, and the shareholders are all taxed at the rates above. As a dividend they keep $1{,}000{,}000 \times 0.60 = \$600{,}000$. Through a repurchase (taxing the full proceeds at the gain rate, as the lecture simplifies) they keep $1{,}000{,}000 \times 0.80 = \$800{,}000$. Paying a dividend costs the shareholders \$200,000, that is 20% of the sum paid out.
>
> In practice the gain is only the part of the proceeds above the seller's purchase price, so the true saving is even larger than the simplification suggests.

The lecture adds an aside that explains why not every firm has switched to repurchases: if the tax authority sees repurchases that are regular and proportional to each shareholder's holding, it will declare that the firm is really paying dividends and tax them at the income tax rate. Even so, the lecture notes that more and more companies use repurchases instead of dividends.

<!-- visual:f7-2 -->

### What the puzzles teach

The lecture's bottom line is blunt. Cash dividends are expensive in terms of taxes, and every manager should ask: why am I paying this dividend, does it justify the tax burden, and can I achieve the same with another method? It adds, with unusual candour, that "we still do not have much clever to say" about why and how companies pay dividends. Taxes make the puzzle harder, not easier: the next two sections list reasons a firm might pay despite them.

> **Warning: the tax argument assumes a taxable shareholder**
>
> The wedge $\tau_d - \tau_g$ is only a cost for shareholders who pay these taxes. For an investor exempt from tax, or one who benefits from a lower rate on dividends than on gains, the comparison changes. The puzzles describe the US system as the lecture presents it (a classical system, with double taxation). Statements about which payout method is cheaper must always say whose taxes, and in which year's law.

## 7.6 The trends: fewer dividends, more buybacks

The lecture shows two bar charts, both credited to Fama and French (2000). The first plots the percentage of public firms that pay dividends over successive periods; its title is "Fewer firms are paying dividends". The second plots the ratio of repurchases to earnings for public firms, and its title is "More firms are using repurchases". The retained text of the slides gives the titles and axes but not the bar heights, so this chapter reports the direction of both movements and no percentages.

How do these trends fit with the theory?

- Taxes favour repurchases over dividends, and the trends point the same way: Puzzle 3 in motion.
- They do not prove tax is the cause. Fewer firms paying dividends could also reflect a change in who is listed, or in how much the firms need to invest, and the course does not test between these explanations. If you want to explore causes, treat the charts as data to explain, not as evidence for a single theory.
- Repurchases have a different commitment profile. As Section 7.7 shows, a firm that wants the discipline of regular payouts gets less of it from a buyback, because investors treat buybacks as one-off events.

## 7.7 Beyond Modigliani–Miller: signaling and free cash flow

When the perfect-markets assumptions fail, payout policy can matter. The lecture offers two explanations. They correspond to two of the three frictions named at the end of Section 7.3: *information* (signaling) and *incentives* (free cash flow).

### The signaling hypothesis

**The problem.** Investors cannot see the true quality of a firm; managers can. A firm that is good wants to say so, but words are cheap: a bad firm can say the same thing.

**The idea.** An action can be believed if it is costly to a bad firm and cheap to a good one. The lecture states it directly: high-quality firms can afford to pay dividends, low-quality firms cannot afford to mimic them, so paying (or raising) a dividend signals that a firm is high quality. The logic is that "good" firms can take costly (inefficient) actions to signal private information and separate from "bad" firms, because good firms suffer less from the cost of those actions.

The important feature is the *cost*. A dividend that cost nothing would convey nothing. Here the cost is the tax wedge of Section 7.5, plus the risk of having to raise outside funds later. It is the same principle as in Chapter 5, where the market read an equity issue as bad news.

> **Worked example 7.9: a separating dividend**
>
> There are two kinds of firm in equal numbers. A good firm (G) is worth \$120 per share and a bad firm (B) \$80. Investors cannot tell them apart. Paying a dividend of $d$ dollars per share costs a good firm $0.2\,d$ and a bad firm $0.8\,d$ in taxes and the disruption of raising funds later (the bad firm, with weaker cash flows, will more often have to raise outside funds).
>
> *No signal.* If nobody pays, investors price both at the average, $0.5 \times 120 + 0.5 \times 80 = \$100$.
>
> *Can a dividend separate them?* Suppose investors decide: "a firm paying at least $d^\ast$ is good; anyone else is bad." If the bad firm copies, it gets \$120 instead of \$80, a gain of \$40, at a cost of $0.8\,d^\ast$. It will *not* copy if $0.8\,d^\ast \ge 40$, that is $d^\ast \ge 50$.
>
> The good firm is willing to pay if it ends up better off than in the pooled outcome: $120 - 0.2\,d^\ast > 100$, that is $d^\ast < 100$.
>
> Any $d^\ast$ from 50 up to (but not including) 100 supports the split. The cheapest is $d^\ast = 50$: the good firm pays \$50 per share, bears costs of $0.2 \times 50 = \$10$, and ends at $120 - 10 = \$110$, above the pooled \$100. The bad firm, indifferent at exactly 50, stays out and keeps \$80. The \$10 of cost is burned value, yet the good firm prefers it, because it buys recognition. (The numbers are chosen for clean arithmetic, not realism.)

<!-- visual:f7-3 -->

Three notes on the example. First, the dividend *level* signals; it is the cost gap that makes it credible. Second, the cost is a deadweight loss: the signal works because it is wasteful. Third, a cut in dividends should be strong bad news, in line with Chapter 5, where an equity issue was the bad signal: the market treats financial policy as information.

### The free cash flow hypothesis

**The problem.** Managers like running big firms. When a firm has more cash than good projects, managers may be reluctant to return it, and may instead build empires through negative-NPV projects and takeovers or waste money on perks.

**The idea.** Paying cash out takes the money away before it is wasted. The lecture's words are that paying excess cash to investors makes managers run the firm more efficiently. This is the free cash flow problem of Chapter 5, with dividends in the role that debt played there.

**The mathematics of the trade-off.** Compare a dollar of excess cash paid out with a dollar retained. Let $w$ be the fraction of retained cash that managers waste (so retained cash is worth $1 - w$ to shareholders). A dividend delivers $1 - \tau_d$ after personal tax. Retained cash is realized through the share price, so its value after gains tax is $(1 - w)(1 - \tau_g)$. The dividend is better when

$$
1 - \tau_d > (1 - w)(1 - \tau_g) \quad\Longleftrightarrow\quad w > 1 - \frac{1 - \tau_d}{1 - \tau_g} .
$$

> **Worked example 7.10: how much waste justifies a dividend?**
>
> With $\tau_d = 40\%$ and $\tau_g = 20\%$ the threshold is $w > 1 - 0.60/0.80 = 25\%$. A firm that would squander at least a quarter of its retained cash does better paying a dividend than retaining the cash, in spite of the tax.
>
> Suppose a firm has \$100 of excess cash and the empire-building project available absorbs it for a payoff worth \$70 (so $w = 30\%$). Retained: $70 \times 0.80 = \$56$ after tax. Dividend: \$60. Repurchase: $100 \times 0.80 = \$80$. The repurchase beats both.
>
> The repurchase beats retention whenever $w > 0$, because it taxes at the same rate $\tau_g$ yet removes the cash. So tax cannot explain a *dividend* with this argument. What dividends add over repurchases is a stronger commitment.

The next interactive lets you test the argument. Set the tax rates and the wasted fraction to zero and every route delivers the same \$100: that is Theorem 7.1. Then raise the personal tax rates and the wasted fraction one at a time and watch which route wins.

<!-- visual:i7-1 -->

The lecture states the caveat. Dividends are discretionary, so they are a weaker commitment than interest on debt, which the firm cannot miss without defaulting. Yet investors expect dividends to be continued, so they commit the firm more strongly than buybacks do.

| Way of returning cash | Commitment strength | Reason |
|---|---|---|
| Interest on debt | Strongest | Missing a payment means default |
| Regular dividend | Intermediate | Discretionary, but investors expect it to continue |
| Special dividend | Weak | Expected not to repeat |
| Share repurchase | Weakest | Seen as a one-time event |

### What the two hypotheses predict

The two theories can pull in different directions, and the contrast is useful in the Intel memo. The comparisons below are our reading of the hypotheses, not a table from the lecture.

| | Signaling | Free cash flow |
|---|---|---|
| What the dividend does | Reveals private information | Removes cash from managers' control |
| Who should pay | Firms with good news that bad firms cannot copy | Firms with cash exceeding good projects |
| A dividend cut | Bad news about future cash flow | Bad news only if investment opportunities are weak |
| A one-time buyback | A weaker signal, because it is not repeated | Weak commitment, so limited discipline |

## 7.8 How to repurchase shares

A firm that decides to buy back stock faces a second choice, the method. The lecture lists three.

### Open-market purchases

The firm buys its shares on the stock exchange like any other investor, over weeks or months. It need not announce a price or a date. The firm keeps flexibility (it can stop), and there is no commitment. The cost is that the signal is weak and the firm competes with its own demand: buying raises the price.

### Fixed-price tender offer

The firm offers to buy up to a stated number of shares at a stated price during a stated period. In the lecture's example, a firm announces that it will buy up to 200,000 of its 5 million shares at \$28. If more are tendered than the firm wants, it buys on a **pro-rata** basis.

> **Worked example 7.11: pro-rata acceptance**
>
> The firm wants 200,000 shares at \$28. If 100,000 shares are tendered, it buys them all. If 400,000 are tendered, it buys 200,000/400,000 = 50% of each shareholder's tendered shares. A holder who tenders 1,000 shares sells 500 of them and keeps 500. The total cost in the second case is $200{,}000 \times 28 = \$5.6$ million.

A fixed-price offer is fast and big, and its price (usually set at a premium over the market) is a visible commitment. The danger is that the price is set by the firm: too high wastes money, too low fails to attract enough shares.

### Dutch auction tender offer

In a **Dutch auction** each shareholder says how many shares she will tender and at what price. The firm states the number it wants and a range of prices it accepts. The repurchase price is the lowest price at which the firm can buy the whole number it wants, and everyone who tendered at or below that price sells at that single price (if the shares tendered exactly at that marginal price exceed what is still needed, those are accepted pro rata).

> **Worked example 7.12: a Dutch auction, and a variation**
>
> The firm seeks 200,000 shares and invites bids below \$28. Shareholders tender 50,000 shares at \$25, 150,000 at \$26 and 80,000 at \$27.
>
> Cumulative supply: at \$25, 50,000; at \$26, $50{,}000 + 150{,}000 = 200{,}000$; at \$27, 280,000. The lowest price that delivers 200,000 shares is \$26. The firm pays \$26 for every share tendered at \$26 or below: $200{,}000 \times 26 = \$5.2$ million. Compare a fixed-price offer at \$28: \$5.6 million. The auction saves \$400,000, assuming shareholders would have tendered the same way at either design, which is the comparison the lecture's example invites.
>
> *Variation.* Suppose only 100,000 shares were tendered at \$26. Cumulative supply at \$26 is 150,000, short of 200,000, so the price rises to \$27, where cumulative supply is 230,000. The firm buys all 150,000 shares tendered at \$26 or below, plus 50,000 of the 80,000 shares tendered at \$27 (62.5% of those, as an assumed pro-rata rule at the marginal price). Everyone pays \$27: cost $200{,}000 \times 27 = \$5.4$ million.

<!-- visual:f7-4 -->

### Comparing the methods

The lecture's assignment asks for pros and cons. The table gives ours, built from the mechanics above and from the signaling and free-cash-flow logic; the course itself provides only the questions.

| | Open market | Fixed-price tender | Dutch auction |
|---|---|---|---|
| Speed and size | Slow, can be large over time | Fast, large | Fast, large |
| Price set by | The market | The firm (often a premium) | Shareholders' bids |
| Commitment and signal | Weak: the firm can stop | Strong: public offer at a fixed price | Strong, and reveals the price at which shareholders sell |
| Cost risk | Price rises as the firm buys | Overpay if price set too high | Lowest price that fills the order |
| Complexity | Simple | Moderate (pro-rata rule) | Highest |

### Dividends versus repurchases: the summary

Putting the chapter so far together, here are the differences the Intel assignment asks about.

- **Tax:** a repurchase taxes sellers as capital gains and leaves non-sellers untaxed; a dividend taxes everyone as income (Section 7.5).
- **Commitment:** a dividend is expected to continue; a repurchase is seen as a one-time event (Section 7.7). A repurchase is therefore the right tool for cash that may not recur, and a dividend for cash that will.
- **Choice:** with a dividend every shareholder is paid. With a repurchase the shareholder chooses whether to sell, and the choice has consequences for the ones who stay.
- **Information:** a tender at a premium signals that managers believe shares are undervalued; Section 7.4 showed that buying at the wrong price moves wealth between groups.
- **Flexibility:** open-market buybacks can be paused. Where repurchases are legally restricted (the lecture says many countries), they are unavailable.

## 7.9 The memo: Intel, 1992

### What the assignment asks, and what we have

The course's sixth assignment is a memo on Intel Corporation in 1992. It poses six questions:

1. Why has the firm been so successful, what are the pros and cons of being an innovator rather than a second mover, and what should it do to strengthen its competitive position?
2. Describe its capital structure. Is it optimal, with particular attention to the pros and cons of the firm's large cash holdings? Articulate and defend a target capital structure.
3. What are the primary differences between dividends and repurchases as ways of paying cash to investors?
4. What are the pros and cons of the three repurchase methods: open market, fixed-price tender offer and Dutch auction?
5. Evaluate the put-warrant and convertible-bond proposal. Does it solve the firm's capital structure dilemma, and what arguments favour it?
6. What should the firm do?

The retained course materials contain these questions but not the case text, exhibits or any solution. We therefore do not quote figures for Intel. What this section does is to show how the tools of the chapter and of Part I answer each question, using a fictional firm, **Fabron Semiconductor**, whose numbers are invented for the purpose of the arithmetic. Every statement about Fabron is a stylised assumption. Nothing here is a claim about Intel's actual balance sheet.

### Fabron in one paragraph

Fabron designs and makes chips. Sales are \$6,000 million, net income \$900 million, cash \$1,500 million, debt zero and book equity \$4,000 million. It spends heavily on research and plants, and its products live a few years before being replaced. In a poor year (a product slips, demand falls) operating cash flow comes in about \$800 million below plan.

### Question 1: strategy sets the financing problem

The pros and cons of being an innovator are a business question, but they matter to a finance student because they decide the *volatility* of cash flow, which is the main determinant of the right capital structure (Chapters 3 and 4).

- *Innovator:* the first to market earns high margins and learns faster, and sets standards others follow; but it pays all the research cost, bears the risk of products that fail, and is copied.
- *Second mover:* it avoids much of the research risk and competes on cost and marketing, as Apex does in the midterm below; but its margins are thinner and the leader may keep its customers.

An innovator's cash flows are therefore large but volatile and its investment needs are high and lumpy. Chapter 1 stated the rule: financial and business strategy cannot be set independently. Fabron's strategy produces a firm whose cash flows swing, whose assets are hard to redeploy (a specialised plant and a body of know-how are worth less to anyone else) and which would be harmed by distress, since customers choose chips partly on whether the supplier will be around. Each of these items on the Chapter 3 checklist raises the cost of distress and lowers target debt.

### Question 2: capital structure and the cash pile

Fabron has no debt, which agrees with the checklist: volatile cash flows, high need for outside funds in some years, and assets that are hard to redeploy all argue for low debt. A *low-debt* target is consistent with theory. The more difficult question is the \$1,500 million of cash.

**For holding cash: financial slack.** From Chapter 5, issuing equity in a poor year sends a bad signal, and the pecking order says internal funds are the cheapest source. Cash allows Fabron to keep investing through a downturn without raising money at a bad moment. The insurance has value only if a bad year is likely and costly.

**Against holding cash: two costs.**

- *Tax drag.* Interest on cash is taxed at the corporate rate $t_c$. Shareholders who held the same safe asset themselves would pay their personal tax on it but not this corporate tax. If cash $C$ earns interest rate $r$, the corporate tax paid on it each year is $t_c\,r\,C$. We use this corporate-level tax as the measure of the drag and ignore differences in personal taxes, a simplification. Example 7.13 uses its own illustrative rate, $t_c = 35\%$, not the 30% of Section 7.5.
- *Agency.* Cash in the hands of managers is the free cash flow problem of Section 7.7.

> **Worked example 7.13: is a \$1,500 million cash pile worth its cost?**
>
> Take $r = 5\%$ and $t_c = 35\%$. The annual tax drag is $0.35 \times 0.05 \times 1500 = \$26.25$ million.
>
> Suppose that in a bad year Fabron without cash would have to cut projects whose value is \$200 million (this is $L$, the value lost), and that a bad year occurs with probability $p$. The expected annual loss avoided by the cash is $pL = 200p$. Holding the cash pays when $200p > 26.25$, that is $p > 13.1\%$.
>
> If Fabron believes a bad year has a one-in-four chance ($p = 25\%$), the expected benefit is \$50 million against \$26.25 million of tax drag: holding *some* cash is justified.
>
> But the benefit depends on how much cash is needed, not how much is held. A bad year takes \$800 million of cash flow. Cash beyond that does not insure anything, because the shortfall never exceeds \$800 million, yet it keeps incurring the drag and the agency risk. The excess is $1{,}500 - 800 = \$700$ million.

The reasoning gives a target in the form the memo asks for: *low or zero debt* (the checklist), *cash equal to a bad-year shortfall* (slack), and *the excess returned to shareholders*. The target is a range, not a point, because the inputs are soft. The midterm's grading remarks said the same: reach a conclusion consistent with your assessments, and indicate a range.

### Question 3: dividend or repurchase for the \$700 million?

Apply the differences of Section 7.8.

- *Commitment.* The \$700 million is an accumulation of past surplus. It will not recur in a poor year. A dividend increase that investors expect to continue would have to be cut in a downturn, and a cut is bad news (Section 7.7). A repurchase is understood as a one-time event.
- *Tax.* Using the rates of Section 7.5 ($\tau_d = 40\%$, $\tau_g = 20\%$) a dividend leaves shareholders $700 \times 0.60 = \$420$ million and a buyback $700 \times 0.80 = \$560$ million: a saving of \$140 million.
- *Signal.* Buying back stock when management believes it is undervalued is good news (Chapter 5).

All three point to a repurchase.

### Question 4: which method?

Use the table of Section 7.8. For a \$700 million repurchase that is large compared with a typical day's trading, an open-market programme would take a long time and push up the price as the firm buys. A fixed-price tender offer is fast and signals confidence, but the firm has to guess the price at which enough shares will come forward. A Dutch auction lets shareholders reveal that price and typically costs least per share (Worked example 7.12 saved \$400,000 over a fixed price). Which method wins is a judgement about speed, signalling and the cost of the premium.

### Question 5: put warrants and convertible bonds

The sources do not describe the proposal's terms, so we explain only the general mechanisms (Beyond the course).

A **put warrant** is a put option that the firm *sells*. The firm receives a premium today. If the share price at expiry is above the strike $K$, the warrant expires worthless and the firm keeps the premium. If it is below $K$, the holder can make the firm pay $K - S$ per warrant (or buy shares at $K$). The firm's net result per warrant is

$$
\text{premium} - \max(K - S,\, 0) .
$$

> **Worked example 7.14: Fabron sells put warrants**
>
> Fabron sells 10 million put warrants with strike $K = \$30$ and premium \$2.50 each, receiving \$25 million. The net result per warrant and in total is:
>
> | Share price at expiry $S$ | Net per warrant | Total (10 million) |
> |---|---|---|
> | \$20 | $2.5 - 10 = -7.5$ | $-\$75$ million |
> | \$25 | $2.5 - 5 = -2.5$ | $-\$25$ million |
> | \$27.50 | $2.5 - 2.5 = 0$ | \$0 |
> | \$30 | \$2.50 | \$25 million |
> | \$35 | \$2.50 | \$25 million |
>
> The break-even price is $K - \text{premium} = 30 - 2.5 = \$27.50$.

The warrants act like a bet that the stock will not fall. That has two sides. In its favour: if management believes the shares are undervalued, selling puts is cheap financing of a buyback and a confident signal. Against: the payments are largest when the stock is low, which is often when the firm's business is weak and cash is scarcest. At a price of \$20, Fabron must pay \$100 million to holders against the \$25 million premium it already received, a net loss of \$75 million, just when its operating cash flow may be \$800 million short, so the warrants *use up* the slack the cash was meant to provide. A **convertible bond** pays a lower coupon in exchange for an equity option and postpones dilution, but the Chapter 5 evidence put it between debt and equity in the market's reaction: its value depends partly on the firm's private information.

### Question 6: the recommendation

A good memo ends by committing. For Fabron, drawing together the above:

1. Keep debt near zero, with a target that depends on the volatility the strategy brings.
2. Hold cash equal to a bad-year shortfall, about \$800 million.
3. Return the excess \$700 million through a repurchase, by Dutch auction or tender offer if the firm wants it fast, rather than by a dividend increase.
4. Treat put warrants with caution: they can be a cheap way to buy back stock if the price is right, but the potential payout must be counted against the slack the cash provides.

## 7.10 The practice midterm: Apex Drugs

The course's practice midterm, contributed by Professor David Scharfstein, is a single case with four questions worth 25 points each. It is the examination version of Part I: forecasting, capital structure theory, payout and strategy in one. This section works the whole paper as an exercise in the method, and adds checks the model answers do not do.

### The case in numbers

Apex Drugs and Products was, by 1992, a major prescription-drug firm and maker of household brands. Its strategy had three pillars: conservatism, marketing and cost control. It acquired or licensed most new products rather than develop them, so it avoided much research risk. Selected data in \$ millions (per-share data in dollars):

| | 1988 | 1989 | 1990 | 1991 | 1992 |
|---|---|---|---|---|---|
| Sales | 2,471.7 | 2,685.1 | 3,062.6 | 3,406.3 | 3,798.5 |
| Net income | 277.9 | 306.2 | 348.4 | 396.0 | 445.9 |
| EPS | 1.75 | 1.94 | 2.21 | 2.51 | 2.84 |
| DPS | 1.00 | 1.15 | 1.33 | 1.50 | 1.70 |
| Cash | 358.8 | 322.9 | 436.6 | 493.8 | 593.3 |
| Total assets | 1,510.9 | 1,611.3 | 1,862.2 | 2,090.7 | 2,370.3 |
| Payables and other non-interest-bearing liabilities | 511.6 | 565.7 | 670.5 | 758.4 | 883.6 |
| Debt (short plus long term) | 7.8 | 10.3 | 13.7 | 10.3 | 13.9 |
| Net worth | 991.5 | 1,035.3 | 1,178.0 | 1,322.0 | 1,472.8 |

The 1992 balance sheet: cash 593.3, receivables 517.3, inventory 557.3, plant and equipment 450.5, other 251.9; liabilities 883.6 plus 13.9 of debt plus net worth 1,472.8; both sides sum to 2,370.3.

### Question 1: describe the capital structure and explain it

*Describe.* Use simple statistics, as the question asks.

| | 1988 | 1989 | 1990 | 1991 | 1992 |
|---|---|---|---|---|---|
| Debt / net worth | 0.79% | 0.99% | 1.16% | 0.78% | 0.94% |
| (Debt $-$ cash) / net worth | $-35.4\%$ | $-30.2\%$ | $-35.9\%$ | $-36.6\%$ | $-39.3\%$ |
| Payout ratio, DPS / EPS | 57.1% | 59.3% | 60.2% | 59.8% | 59.9% |
| Net margin | 11.2% | 11.4% | 11.4% | 11.6% | 11.7% |
| Asset turnover, sales / assets | 1.64 | 1.67 | 1.64 | 1.63 | 1.60 |

Leverage is below 1.2% of net worth every year and, net of cash, Apex has *negative* net debt of 30% to 39% of its equity.

*Explain.* The model answer gives two factors.

First, **growth below the sustainable rate.** Recall from Chapter 1 that the sustainable growth rate is $g^\ast = (1-d)\,ROE$, with $d$ the payout ratio and $ROE$ the return on equity. Using net income over *beginning-of-year* net worth, Apex's figures are

$$
g^\ast_{1992} = (1 - 0.5986) \times \frac{445.9}{1322.0} = 0.4014 \times 0.3373 = 13.5\% .
$$

For 1989 to 1992 the same calculation gives 12.6%, 13.4%, 13.5% and 13.5%. Apex's assets grew 11.9% a year over 1988 to 1992 (sales 11.3% a year), below $g^\ast$. A firm growing more slowly than $g^\ast$ generates more equity than it needs to keep leverage constant, so leverage falls by itself.

Second, **management never tried to raise leverage.** Slow growth produces low leverage only if management does not offset it. The model answer calls the conservative policy "certainly deliberate".

Two cautions that the model answer does not make, and that are good habits on any exam:

- *The margin.* The model answer says margins are "about 15%". Dividing net income by sales gives 11.2% to 11.7%, so we use those. (A pre-tax or operating margin would be higher; the exam does not give one.)
- *Net worth does not fully reconcile.* If all retained earnings were added to net worth, 1992 net worth would have risen by $445.9 \times 0.4014 = \$179.0$ million, but it rose by \$150.8 million. The shortfall in 1992 is \$28.2 million, in 1991 \$15.3 million and in 1989 \$80.9 million; in 1990 the gap runs the other way (net worth rose \$4.0 million *more* than the earnings retained). The data do not say whether it was buybacks, accounting adjustments or rounding. The model answers do not use this, and we only flag it: an analyst would ask.

### Question 2: is the capital structure optimal?

Start, as the solutions advise, by checking that the firm can use the tax shield: Apex is highly profitable and pays tax, so interest would be deductible. Then run the checklist from Chapter 3.

| Checklist item | Apex | Pushes target |
|---|---|---|
| Cash-flow volatility | Low (safe strategy) | Up |
| Need for external funds | Low (no research, growth below $g^\ast$) | Up |
| Competitive threat if short of cash | Yes | Down |
| Customers care about distress | Not much | Up |
| Assets hard to redeploy | No (patents, brands and stores can be sold) | Up |

Four of five items favour more debt, one against; expected distress costs look too low to justify almost no debt. The conclusion: **Apex is probably under-leveraged**.

There are two routes to higher leverage: borrow to repurchase shares, or borrow to raise the dividend. The model answer prefers repurchases for two reasons that are this chapter's lessons. They are tax-efficient (Section 7.5), and the market sees a buyback as a one-time event but expects a dividend increase to continue. If Apex raised the dividend now and cut it later when the target leverage was reached, investors might react badly (Section 7.7).

The model answers also remark that replacing payables with debt is not an argument for leverage unless payables carry an implicit interest cost higher than the bank's. With \$593 million in cash, Apex is unlikely to be paying suppliers late. Using cash to pay suppliers on time is as good as borrowing to do so.

> **Worked example 7.15: how much debt for a 10% leverage target?**
>
> Suppose Apex wants debt of 10% of total capital, $D/(D + E) = 10\%$ in book terms. Currently $D + E = 13.9 + 1472.8 = \$1{,}486.7$ million. A debt-financed repurchase of $R$ moves \$R from equity to debt without changing the total, so we need $(13.9 + R)/1486.7 = 0.10$, which gives $R = 148.67 - 13.9 = \$134.8$ million.
>
> If the debt is permanent and the corporate tax rate is 35% (an assumption: the exam gives no rate), the value of the interest tax shield is $0.35 \times 134.8 = \$47.2$ million (Chapter 3: the shield is worth $t_c D$). That is $47.2/445.9 = 10.6\%$ of one year's net income.

### Question 3: the forecast with a constant payout ratio

Mr. Bushengore expects sales to grow 11% and the net margin to fall to 7%. He does not want to cut the dividend ratio or issue equity. What will the capital structure look like in 1993?

Make assumptions explicit, as the model answer insists. We assume (i) cash stays constant at 593.3, (ii) the other assets and payables grow with sales at 11%, (iii) the payout ratio stays at 1992's $d = 1.70/2.84 = 0.5986$ (the model answer rounds to 0.6), (iv) no new equity, and (v) interest is ignored because the exam gives no interest data. Debt is the plug.

$$
\begin{aligned}
\text{Net income} &= 0.07 \times 3798.5 \times 1.11 = 295.1 \\
\text{Retained earnings} &= (1 - 0.5986) \times 295.1 = 118.5 \\
\text{Net worth} &= 1472.8 + 118.5 = 1591.3 \\
\text{Total assets} &= 593.3 + (2370.3 - 593.3) \times 1.11 = 2565.8 \\
\text{Payables} &= 883.6 \times 1.11 = 980.8 \\
\text{Debt (plug)} &= 2565.8 - 980.8 - 1591.3 = -6.3 .
\end{aligned}
$$

Debt would be $-6.3$ against 13.9 the year before, so the external funding need is $-6.3 - 13.9 = -20.2$. **No outside funds are needed; Apex has about \$20 million of surplus.** (The model answer rounds to $-6$ and $-20$.) The firm could repay its small debt and still keep the surplus.

One check from the model answer's remarks: whatever you assume about cash, "cash minus external funding need" should come out about the same, $593.3 + 20.2 = 613.5$ (the model answer: 613). If you let cash grow with sales at 11% instead, it would rise by $593.3 \times 0.11 = 65.3$, and the funding need would be $-20.2 + 65.3 = 45.1$ (the model answer: 45).

**What if the dividend per share, not the ratio, is held fixed?** The question says "dividend ratio", but many companies hold the *dollar* dividend, since investors expect dividends to continue (Section 7.7). With about 157.0 million shares, dividends would stay at $1.70 \times 157.0 = \$266.9$ million. Against net income of \$295.1 million the payout ratio jumps to 90.4% and retained earnings shrink to $295.1 - 266.9 = 28.2$:

$$
\begin{aligned}
\text{Net worth} &= 1472.8 + 28.2 = 1501.0 \\
\text{Debt (plug)} &= 2565.8 - 980.8 - 1501.0 = 83.9 \\
\text{Funding need} &= 83.9 - 13.9 = 70.0 .
\end{aligned}
$$

The same firm, with the same operations, goes from a surplus of \$20 million to a deficit of \$70 million: a \$90 million swing created *only* by the payout rule. This is why a managed payout policy matters even though payout is irrelevant in a perfect market. In reality the payout ratio is a commitment that cannot easily be reduced, and the size of that commitment determines how much debt the firm must carry in a bad year.

<!-- visual:i7-2 -->

### Question 4: the long run

The industry is changing: tighter regulation of prices, generic drugs, expiring patents and a possible shift to biotechnology that needs research. The answer is that **Apex's target leverage should be lower than it would have been, and it should remain low**:

- *Cash-flow volatility* is now high.
- *Need for outside funds* is high: research and acquisitions will absorb cash.
- *Competitive threat if short of cash:* yes.
- *Customers care about distress:* still not much.
- *Redeployability:* still good, though less so with more research spending.

The model answer adds a growth check. With the new 7% margin, return on equity falls to $295.1/1472.8 = 20.0\%$ and sustainable growth to $0.4014 \times 20.0\% = 8.0\%$, while Apex plans to grow 11%. Growth now exceeds $g^\ast$, so retained earnings will not suffice: the cash cow is becoming a finance junkie, though a mild one.

A beginner will notice that this seems to contradict the forecast above, which showed a surplus although growth (11%) exceeds $g^\ast$ (8.0%). The difference lies in two assumptions of the forecast. The sustainable growth formula has every asset, cash included, growing with sales, and treats all funding other than retained earnings as debt or equity. The forecast froze cash and let payables (37% of assets) grow with sales, so supplier credit financed part of the growth. If cash also grows at 11%, the same forecast gives a funding need of \$45.1 million, in line with $g > g^\ast$. The surplus is therefore a product of the forecast's assumptions, not evidence that growth is below $g^\ast$.

**The impediment** is the one this chapter has built: to keep leverage low Apex must either cut dividends or sell equity, and both are negative signals that depress the stock. The firm which used to run an easy 60% payout now faces the tension between a payout that investors expect to continue and a business that no longer supports it. The solution is to begin the transition early, while profits are high, and to use repurchases rather than dividends for the one-time surplus, so that the payout it commits to is one that it can sustain.

### Exam technique, from the solutions

The model answers end with remarks that are as valuable as the numbers:

- State your assumptions explicitly and be internally consistent. The forecast question was graded on consistency, not on one "right" assumption.
- Explain the capital structure with a *comparison* (growth against sustainable growth), not by repeating that the firm has little debt, and not by saying that margins are high: "high relative to what?"
- Go through all the items of the checklist, and *draw conclusions in line with your assessments*. Arguing for high leverage because cash flows are volatile was penalised.
- Give a range for the target, not a precise figure.
- Leverage can be measured several ways. Payables are usually excluded from debt because they bear no interest and provide no tax shield.

## 7.11 Closing Part I

Part I asked one question in seven forms: *how should a firm finance itself and pay its owners?* The tools are now all on the table.

| Chapter | Question | Main tool | Number or test to remember |
|---|---|---|---|
| 1 | How much outside money will we need? | Pro forma forecast with a debt plug; sustainable growth | $g^\ast = (1-d)\,ROE$; $g > g^\ast$ means external funds |
| 2 | Does the mix of debt and equity matter at all? | Modigliani–Miller | No, in perfect markets; ask what is *missing* |
| 3 | What does it matter through? | Taxes against distress costs | $V_L = V_U + t_c D$ less expected distress costs |
| 4 | How do you set a target in practice? | UST and Massey-Ferguson | Checklist, coverage, debt capacity |
| 5 | What do managers know and want? | Asymmetric information; agency | Pecking order; free cash flow problem |
| 6 | Which theory applies to which firm? | Integrated framework | Target plus a band; check the business |
| 7 | How should cash be returned? | Dividend irrelevance and its departures | Sources and uses; tax wedge; signal; commitment |

Three ideas run through all seven chapters, and they are worth stating as a closing triad.

1. **Start from irrelevance.** A financial policy cannot create value unless it changes cash flows, taxes, information or incentives. Name which one before you recommend anything.
2. **Compare the sources and uses.** Every funding question reduces to a balance: free cash flow plus new funds equals payouts. Forecast it, find the plug, and ask what each possible plug does to the claims of each investor.
3. **Strategy comes first.** The cash flows' volatility and the firm's investment needs, which come from its business, set the capital structure and payout; they do not follow from them.

Part II turns from the right-hand side of the balance sheet to the left: how to value the projects and the firms that the financing pays for. The two parts meet at the weighted average cost of capital, where the financing mix enters the discount rate.

## 7.12 Exercises

1. **(Computation)** A firm earns EPS of \$3.20, pays DPS of \$1.28 and trades at \$64. Find the dividend yield, the payout ratio and the retention ratio. If its return on beginning-of-year equity is 15%, what is its sustainable growth rate?
2. **(Computation)** A firm declares a dividend of \$0.75 per share. The record date is Wednesday 17 June 2026. Using the lecture's convention that the cum-dividend date is five trading days before the record date, find the cum-dividend and ex-dividend dates. If the share closes at \$52.00 on the cum-dividend date and there are no taxes or other news, where should it open on the ex-dividend date?
3. **(Concept)** You own 200 shares worth \$90 each. Show what happens to your holding and your wealth after (a) a three-for-two split and (b) a 10% stock dividend. Is either part of payout policy? Why?
4. **(Computation)** A firm generates \$3 million of free cash flow a year forever, has 1 million shares and a required return of 10%. Next year only, it pays a dividend of \$4 per share and issues new shares for the shortfall. Find today's price under the original and the new policy, the number of new shares issued and the ex-dividend price after year 1.
5. **(Computation)** With the firm of Exercise 4, you hold 500 shares and the firm uses the \$4 dividend policy. Show how to replicate the cash flows of the original \$3 policy.
6. **(Proof)** A firm has $N$ shares and generates free cash flow $X$ forever; the required return is $r$ and its price is $P_0 = x/r$ with $x = X/N$. Next year only it pays an extra $\Delta$ per share, financed by selling new shares. Prove that the price today is unchanged and that the ex-dividend price after year 1 falls by exactly $\Delta$.
7. **(Concept)** True or false, with a reason. (a) A firm that raises its dividend is worth more because investors prefer a sure dividend to an uncertain capital gain. (b) In perfect markets a firm can pay a dividend and issue shares to finance it without harming the old shareholders. (c) A stock split is part of payout policy. (d) If managers waste cash, a dividend financed by new equity that funds the same projects raises value.
8. **(Computation)** A firm has 1,000 shares, each truly worth \$60 (total \$60,000, including \$6,000 of excess cash). The market price is \$50. It uses the cash to repurchase shares at \$50. Find the true value per remaining share, and the gains and losses of sellers and remaining holders. Repeat if the market price is \$70.
9. **(Computation)** With $t_c = 35\%$, $\tau_d = \tau_i = 30\%$ and $\tau_g = 15\%$, what does an investor keep from \$200 of pre-tax corporate income paid out as (a) interest, (b) a dividend and (c) a repurchase taxed at the capital-gain rate on the full proceeds?
10. **(Computation)** An investor puts \$1,000 into an asset returning 6% a year before personal tax and sells after 20 years, with $\tau_d = 30\%$ and $\tau_g = 15\%$. Compare (a) returns paid as dividends each year and reinvested with (b) returns retained and taxed as a gain at the sale. Give the final amounts, the difference and the after-tax annual rate of each.
11. **(Application)** With $\tau_d = 35\%$ and $\tau_g = 15\%$, find the fraction $w$ of retained cash that managers must waste before a dividend beats retention. For $w = 30\%$ compare the after-tax value of \$1 of excess cash retained, paid as a dividend, and paid by repurchase.
12. **(Computation)** There are good and bad firms worth \$150 and \$90, in proportions 40% and 60%. Paying a dividend $d$ costs a good firm $0.25\,d$ and a bad firm $1.00\,d$. (a) Find the pooled price. (b) Find the range of $d^\ast$ that separates the types, and the cheapest one. (c) Repeat the analysis if both types bear a cost of $0.25\,d$.
13. **(Computation)** A firm with 8 million shares invites a Dutch auction for 300,000 shares and receives tenders of 80,000 shares at \$40, 120,000 at \$41, 150,000 at \$42 and 100,000 at \$43. Find the price, the shares bought at each level (with pro-rata at the marginal price) and the total cost. Compare with a fixed-price offer at \$44.
14. **(Computation)** Using the Apex data, compute the 1991 payout ratio, sustainable growth rate (on beginning-of-year net worth) and the gap between the increase in net worth and the earnings retained.
15. **(Computation)** Redo the Apex 1993 forecast of Section 7.10 for sales growth of 8% and a margin of 9%, with the 1992 payout ratio, constant cash and no new equity. Find net income, net worth, total assets, payables, the debt plug and the external funding need.
16. **(Application)** Apex wants book debt of 15% of total capital ($D + E$ held constant). How large a debt-financed repurchase is needed, and what is the value of the interest tax shield at a 35% corporate tax rate if the debt is permanent?
17. **(Application)** A firm holds \$2,000 million of cash earning 4% and taxed at 30%. A bad year, which would force it to give up projects worth \$150 million, has probability $p$. Find the annual tax drag and the break-even $p$.
18. **(Application)** A firm sells 5 million put warrants with strike \$40 and premium \$3. Compute the firm's net result at expiry prices of \$25, \$35, \$37, \$40 and \$50, the break-even price and the maximum loss. Explain why the structure can conflict with a policy of holding cash as slack.
19. **(Concept)** A board with a one-off surplus asks whether to announce a higher dividend or a buyback. Write a short argument using commitment, tax and signaling, and say what would change your answer.

### Solutions

> **Solution 7.1**
>
> Yield $= 1.28/64 = 2.0\%$. Payout ratio $= 1.28/3.20 = 40\%$. Retention ratio $= 60\%$. Sustainable growth $g^\ast = 0.60 \times 15\% = 9\%$.

> **Solution 7.2**
>
> Counting back five trading days from Wednesday 17 June: 16 June (1), 15 June (2), 12 June (3), 11 June (4), 10 June (5). The cum-dividend date is Wednesday 10 June and the ex-dividend date is the next trading day, Thursday 11 June. Without taxes the price drops by the dividend: $52.00 - 0.75 = \$51.25$.

> **Solution 7.3**
>
> Wealth is $200 \times 90 = \$18{,}000$. (a) A three-for-two split gives $200 \times 1.5 = 300$ shares at $90/1.5 = \$60$: $300 \times 60 = \$18{,}000$. (b) A 10% stock dividend gives 220 shares at $90/1.1 = \$81.82$: $220 \times 81.82 \approx \$18{,}000$. In both cases wealth is unchanged, because no cash leaves the firm. Neither is part of payout policy, since payout policy is about transferring funds to shareholders.

> **Solution 7.4**
>
> *Original:* DPS $= 3$, value $= 3{,}000{,}000/0.10 = \$30$ million, price $\$30$.
>
> *New policy:* the dividend of $4 \times 1{,}000{,}000 = \$4$ million exceeds free cash flow by \$1 million, which is raised from new shares. New shareholders require 10%, so they are promised $0.10 \times 1{,}000{,}000 = \$100{,}000$ a year. Old shareholders then receive $3{,}000{,}000 - 100{,}000 = \$2.9$ million a year, or \$2.90 per share. The ex-dividend price after year 1 is $2.90/0.10 = \$29$. New shares are issued at \$29: $1{,}000{,}000/29 = 34{,}483$ shares.
>
> Today's price: $P_0 = (4 + 29)/1.10 = 33/1.10 = \$30$. The price is unchanged.

> **Solution 7.5**
>
> Under the \$4 policy she receives $500 \times 4 = \$2{,}000$. To replicate the \$3 policy she keeps $500 \times 3 = \$1{,}500$ and reinvests \$500 in new shares at the ex-dividend price of \$29, buying $500/29 = 17.24$ shares. She then holds $517.24$ shares, each of which pays \$2.90 from year 2 on: $517.24 \times 2.90 = \$1{,}500$ per year. Her stake is worth $517.24 \times 29 = \$15{,}000$ after year 1, the same as 500 shares at \$30 under the original policy. The replication is exact.

> **Solution 7.6**
>
> The extra payout is $\Delta N$ dollars, raised by selling new shares at a fair price. New shares have the same rights as old ones, so new shareholders own a constant fraction of the firm's cash from year 2 on, and for the price to be fair that stream must be worth exactly $\Delta N$ at the ex-dividend date. A constant stream with required return $r$ and present value $\Delta N$ equals $r\Delta N$ per year (a perpetuity worth $r\Delta N/r = \Delta N$).
>
> From year 2 on total dividends are $X$, so old shareholders receive $X - r\Delta N$, which is $(X - r\Delta N)/N = x - r\Delta$ per old share. Immediately after year 1, an old share is a perpetuity of $x - r\Delta$:
>
> $P_1 = (x - r\Delta)/r = x/r - \Delta$.
>
> This is $\Delta$ below the original $x/r$, as claimed. The dividend in year 1 is $x + \Delta$ per old share (the free cash flow per share plus the extra), so
>
> $P_0 = \dfrac{(x + \Delta) + (x/r - \Delta)}{1 + r} = \dfrac{x + x/r}{1 + r} = \dfrac{x(1 + r)/r}{1 + r} = \dfrac{x}{r}$.
>
> Check with Exercise 4: $x = 3$, $r = 0.10$, $\Delta = 1$: $P_1 = 30 - 1 = 29$ and $P_0 = (4 + 29)/1.1 = 30$. ∎

> **Solution 7.7**
>
> (a) False. In perfect markets the dividend is offset by a fall in the ex-dividend price (Solution 7.6); the bird-in-the-hand argument ignores this. (b) True, by Theorem 7.1: the new shares are sold at a fair price, a zero-NPV transaction. (c) False: no cash leaves the firm. (d) False. The same projects are funded, so nothing changes; the lecture makes this point: value is created only if the bad projects are not undertaken, which is an investment decision.

> **Solution 7.8**
>
> *Price \$50.* The firm buys $6{,}000/50 = 120$ shares. Remaining: 880 shares sharing true value $60{,}000 - 6{,}000 = \$54{,}000$, so \$61.36 each. Sellers received \$50 for shares worth \$60: a loss of \$10 each, $120 \times 10 = \$1{,}200$. Remaining holders gain $61.36 - 60 = \$1.364$ each, $880 \times 1.364 = \$1{,}200$. The transfer is zero-sum.
>
> *Price \$70.* The firm buys $6{,}000/70 = 85.71$ shares. Remaining: 914.29 shares, true value $54{,}000/914.29 = \$59.06$. Remaining holders lose $60 - 59.06 = \$0.9375$ each, a total of \$857.14, equal to the sellers' gain of $85.71 \times 10 = \$857.14$.
>
> A repurchase is neutral only at a fair price.

> **Solution 7.9**
>
> (a) Interest is deductible, so the investor receives \$200 and keeps $200 \times 0.70 = \$140$. (b) Dividend: corporate tax leaves $200 \times 0.65 = \$130$, and the investor keeps $130 \times 0.70 = \$91$. (c) Repurchase: \$130 is paid and taxed at 15%: $130 \times 0.85 = \$110.50$. Ranking: interest (140) > repurchase (110.5) > dividend (91). The dividend is the most heavily taxed route, by \$19.50 against a repurchase and \$49 against interest.

> **Solution 7.10**
>
> (a) After-tax return per year $= 0.06 \times 0.70 = 4.2\%$, so $1000 \times 1.042^{20} = \$2{,}276.95$.
>
> (b) Retained: $1000 \times 1.06^{20} = \$3{,}207.14$; gain $= 2{,}207.14$; tax $= 0.15 \times 2{,}207.14 = \$331.07$; after tax $\$2{,}876.07$.
>
> The difference is $2{,}876.07 - 2{,}276.95 = \$599.11$, which is 26.3% more. Annual after-tax rates: (a) 4.20%; (b) $(2.87607)^{1/20} - 1 = 5.42\%$.

> **Solution 7.11**
>
> The condition is $w > 1 - (1 - \tau_d)/(1 - \tau_g) = 1 - 0.65/0.85 = 23.5\%$.
>
> For $w = 30\%$: retained $= 0.70 \times 0.85 = 0.595$; dividend $= 0.65$; repurchase $= 0.85$. Dividend beats retention by 5.5 cents on the dollar (as $30\% > 23.5\%$), and the repurchase beats both.

> **Solution 7.12**
>
> (a) Pooled price $= 0.4 \times 150 + 0.6 \times 90 = 60 + 54 = \$114$.
>
> (b) The bad firm will not mimic if $1.00\,d^\ast \ge 150 - 90 = 60$, so $d^\ast \ge 60$. The good firm prefers separating if $150 - 0.25\,d^\ast > 114$, that is $d^\ast < 144$. Any $d^\ast$ in $[60, 144)$ separates; the cheapest is 60, costing the good firm $0.25 \times 60 = \$15$, leaving it \$135 (above \$114).
>
> (c) If both bear $0.25\,d$, then to deter the bad firm $0.25\,d^\ast \ge 60$, so $d^\ast \ge 240$. The good firm would end at $150 - 60 = \$90$, below the pooled \$114, so it would not pay. No separating dividend exists: without a cost gap there is no signal.

> **Solution 7.13**
>
> Cumulative supply: at \$40, 80,000; at \$41, 200,000; at \$42, 350,000 (more than 300,000). The price is \$42, the lowest at which 300,000 can be bought. The firm buys all 80,000 at \$40, all 120,000 at \$41 and $300{,}000 - 200{,}000 = 100{,}000$ of the 150,000 at \$42 (two-thirds). It pays \$42 for all: $300{,}000 \times 42 = \$12.6$ million. A fixed-price offer at \$44 costs $300{,}000 \times 44 = \$13.2$ million, so the auction saves \$600,000.

> **Solution 7.14**
>
> Payout $= 1.50/2.51 = 59.76\%$, retention $40.24\%$. ROE on beginning net worth $= 396.0/1178.0 = 33.62\%$, so $g^\ast = 0.4024 \times 0.3362 = 13.5\%$. Retained earnings would be $396.0 \times 0.4024 = \$159.3$ million; net worth rose by $1322.0 - 1178.0 = \$144.0$ million. The gap is \$15.3 million, unexplained by the data.

> **Solution 7.15**
>
> $NI = 0.09 \times 3798.5 \times 1.08 = 369.2$. Retained $= (1 - 0.5986) \times 369.2 = 148.2$. Net worth $= 1472.8 + 148.2 = 1621.0$. Total assets $= 593.3 + (2370.3 - 593.3)(1.08) = 593.3 + 1919.2 = 2512.5$. Payables $= 883.6 \times 1.08 = 954.3$. Debt $= 2512.5 - 954.3 - 1621.0 = -62.8$. Funding need $= -62.8 - 13.9 = -76.7$: a surplus of about \$77 million. Consistency check: new $g^\ast = 0.4014 \times 369.2/1472.8 = 10.1\%$ exceeds growth of 8%, so a surplus is expected.

> **Solution 7.16**
>
> We need $(13.9 + R)/1486.7 = 0.15$, so $R = 223.0 - 13.9 = \$209.1$ million. The shield is $0.35 \times 209.1 = \$73.2$ million.

> **Solution 7.17**
>
> Tax drag $= 0.30 \times 0.04 \times 2000 = \$24$ million a year. The cash is worth holding if $150p > 24$, that is $p > 16\%$.

> **Solution 7.18**
>
> Net per warrant is $3 - \max(40 - S, 0)$. At \$25: $3 - 15 = -12$, total $-\$60$ million. At \$35: $3 - 5 = -2$, total $-\$10$ million. At \$37: 0. At \$40: $+3$, total $+\$15$ million. At \$50: $+3$, total $+\$15$ million. Break-even: $40 - 3 = \$37$. Maximum loss (stock goes to zero): $(3 - 40) \times 5{,}000{,}000 = -\$185$ million.
>
> The payments are largest when the stock is low, which tends to be when the business is weak and cash is needed most. Cash held as slack is meant to be available then; the warrants claim part of it.

> **Solution 7.19**
>
> *Commitment:* a dividend increase will be expected to continue, so a one-off surplus would have to be cut later, and a cut is bad news (Section 7.7). A buyback is understood as one-time. *Tax:* a buyback taxes only sellers, at the capital-gain rate, where a dividend taxes everyone as income (Section 7.5), so the shareholders keep more. *Signal:* a buyback at a price below value signals confidence; a dividend increase signals confidence in *recurring* cash flow.
>
> What would change the answer: if the cash flow is recurring and the managers are prone to waste cash, a dividend (the stronger commitment) may be better; if tax rates on dividends and gains are equal, the tax argument vanishes; if repurchases are disallowed or the firm's shares trade at a price above their value, the buyback loses its appeal.

## 7.13 Summary

Payout policy answers three questions: how, how often and how much is paid to shareholders. Modigliani and Miller showed that in perfect markets the answer cannot change the value of the firm: paying a dividend is a zero-NPV transaction, investors can create or undo dividends by selling or reinvesting, and total value is the present value of free cash flows. The same holds for repurchases, if shares are bought at a fair price.

Departures from perfection are where payout matters. Taxes make dividends the most expensive route, dominated by interest and by repurchases, which explains why dividends are a puzzle and why buybacks are increasing. Signaling theory says dividends can be believed because bad firms cannot afford them; free cash flow theory says they remove cash from managers who might waste it. Which of these is at work for a given firm is a judgement. The tension between them is the choice between a dividend, with its commitment, and a repurchase, with its tax advantage and flexibility.

- Payout ratio $= \text{DPS}/\text{EPS}$, yield $= \text{DPS}/P$, retention $= 1 - $ payout.
- Dividend irrelevance: $\text{Div} + \text{Rep} - \text{Iss} = \text{FCF}$, and value depends only on FCF.
- Tax wedge: dividends keep $(1-t_c)(1-\tau_d)$, interest keeps $(1-\tau_i)$, repurchases keep $(1-t_c)(1-\tau_g)$.
- A dividend beats retention if the wasted fraction exceeds $1 - (1-\tau_d)/(1-\tau_g)$.
- A signal works only if its cost is lower for the good type.
- A Dutch auction's price is the lowest at which the whole amount can be bought.
- Forecasting with a fixed dollar dividend instead of a fixed ratio can turn a surplus into a deficit, so payout policy interacts with financing needs.

## Sources

Official course page: [MIT OpenCourseWare 15.402 Finance Theory II, Spring 2003](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).

- Background note on dividend and payout policy (Dirk Jenter), including the chronology of cash dividends, repurchase methods and stock dividends and splits in its appendix. Source of the definitions, the dividend irrelevance proof and the XYZ example (our Marlow example uses different numbers), the tax puzzles, the trend charts (direction only) and the signaling and free cash flow hypotheses.
- Assignment 6: Intel Corporation, 1992 (six memo questions). The case text and exhibits are not part of the retained materials, so Section 7.9 uses a fictional firm, Fabron, with invented numbers. Supplementary: the mechanics of put warrants and convertible bonds are general finance knowledge, not drawn from the course.
- Practice midterm (Apex Drugs and Products), with model solutions, courtesy of Professor David Scharfstein. Source of the data, the four questions and the model-answer remarks. Our extra calculations (the fixed-dollar-dividend forecast, the net worth reconciliation, the repurchase sizing) are the author's.
- Earlier chapters of this book: sustainable growth and forecasting (Chapter 1), Modigliani and Miller (Chapter 2), taxes and distress (Chapter 3), cases and checklists (Chapter 4), information and agency (Chapter 5) and the integrated framework (Chapter 6).
- Exercises 4, 6, 13 and 14 to 16 are adapted from the lecture's examples and the practice midterm; the remainder are original.
- Supplementary: all tax rates, the dividend calendar dates, Fabron and the signaling parameters are illustrative assumptions of the author.
