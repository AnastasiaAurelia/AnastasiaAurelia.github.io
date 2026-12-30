## 3.1 Why don't firms borrow more?

Chapter 2 ended with a theorem that sounds like a verdict: under the Modigliani–Miller (MM) assumptions, the way a firm splits its cash flows between debt and equity cannot change the firm's total value. Yet capital structure is one of the decisions boards argue about most fiercely, and the numbers firms choose are anything but random. In the 1997 data quoted in the course, building-construction firms financed about 60% of their capital with debt, while drug and chemical firms used less than 5% (Chapter 2 shows the full table). In the course's later industry comparison (Section 3.11), electric and gas utilities sat at about 43% and computer software firms at about 3.5%. If financing were irrelevant, there would be no reason for such stable, industry-wide patterns.

The second capital-structure lecture of MIT 15.402 starts where MM leaves off. It keeps MM's way of thinking, the question "how does this financing move change the size of the pie?", and adds the two ingredients that the textbook view of capital structure regards as most important:

- **Taxes.** Interest is deductible from corporate taxable income; dividends and retained earnings are not. Borrowing therefore shrinks the government's slice of the firm's cash flows and leaves more for investors.
- **Costs of financial distress.** A firm that borrows too much may be unable to pay. The legal fees, the lost investment opportunities, the nervous customers and the perverse incentives that come with near-insolvency destroy value that no claimholder gets.

The first ingredient says "borrow". Pushed to its logical end, it says "borrow 100%". The second says "but not too much". Weighing the two against each other gives the **static trade-off theory** of capital structure, the theory this chapter builds. By the end you will be able to value a tax shield under several debt policies, adjust it for personal taxes, compute exactly how debt overhang makes shareholders pass up a positive-NPV project, and derive the leverage that maximises firm value in a simple model, together with the industry and firm characteristics that move it.

Here is the puzzle in its sharpest form. Suppose a firm produces a perfectly safe \$100 million of operating profit every year forever, the interest rate is 10% and the corporate tax rate is 35%. The lecture compares two extreme financing plans (15.402, Lecture 5). If the firm is financed entirely by equity, it pays \$35 million of tax every year and investors receive \$65 million: the firm is worth \$650 million. If it is financed entirely by debt, the \$100 million is paid out as interest, which is deductible, so no corporate tax is due and investors receive the full \$100 million: the firm is worth \$1,000 million. The same assets, the same operations, and a 54% difference in value. Sections 3.2 to 3.5 explain where that difference comes from and how large it really is once we are careful. Sections 3.6 to 3.10 explain why no sensible firm actually finances itself entirely with debt. Section 3.11 puts the two together.

## 3.2 The interest tax shield

### How the corporate tax treats the two kinds of payout

The tax code does not treat payments to creditors and payments to shareholders alike. For a corporation, as the course notes put it (15.402, LN05):

- Interest payments are a business expense. They are subtracted from income before the corporate tax is computed.
- Dividends and retained earnings are not expenses. They come out of profit *after* corporate tax has been paid.

So a dollar of operating profit paid to a lender is taxed once, in the lender's hands. A dollar paid to a shareholder (or kept inside the firm on the shareholders' behalf) is first taxed at the corporate level. We set personal taxes aside until Section 3.5 and look only at the corporate tax.

### Notation

Throughout this chapter:

- $X$ is the firm's operating profit before interest and taxes, its **EBIT** (earnings before interest and taxes). In the perpetuity examples $X$ is the same every year.
- $t$ is the firm's **marginal corporate tax rate**: the tax due on one extra dollar of taxable income. We use the marginal rate, not the average rate, because a financing decision changes taxable income at the margin.
- $D$ is the market value of the firm's debt, $r_D$ the interest rate on it, and $i = r_D D$ the annual interest payment.
- $V_U$ is the value of the firm if it is financed entirely by equity ("unlevered"); $V_L$ is its value with debt $D$ ("levered"). The course writes these as V(all equity) and V(with debt).

### The yearly tax saving

Compare the corporate tax bill with and without debt:

$$
\begin{aligned}
\text{tax of the unlevered firm} &= t\,X,\\
\text{tax of the levered firm} &= t\,(X - i),\\
\text{difference} &= t\,X - t\,(X - i) = t\,i = t\,r_D\,D .
\end{aligned}
$$

The difference $t\,i$ is the **interest tax shield**: the amount by which the firm's tax bill falls each year because it pays interest $i$. Every dollar of interest "shields" $t$ dollars of income from tax. With $t = 35\%$ and interest of \$10 million, the shield is \$3.5 million a year.

Notice what the shield is *not*. It is not a claim that debt is cheap: Chapter 2 showed that the lower interest rate on debt is exactly offset by the higher required return on the now riskier equity (the WACC fallacy). The tax shield is a different and genuine effect. It does not come from the debtholders or the shareholders. It comes from the government.

### Pie theory with a tax slice

The lecture redraws Chapter 2's pie (15.402, Lecture 5, "Pie theory II"). The whole pie is now the value of the firm's *before-tax* cash flows, and it has three slices: equity, debt, and taxes. The course's summary of the intuition is short: MM still holds, because the pie is unaffected by capital structure, "but the IRS gets a slice too", and financial policy affects the size of that slice.

That sentence contains the whole argument. The size of the pie is fixed by the firm's operations. Investors, debt and equity together, own everything except the government's slice. Anything that shrinks the government's slice, without shrinking the pie, increases what investors own. Debt does exactly that, because interest is paid out of the pie before the government's slice is computed.

> **Worked example 3.1: three slices of one pie**
>
> Northfield Logistics earns a perfectly safe EBIT of $X = 80$ (\$ million) every year forever. The risk-free interest rate is 8%, and since everything is safe, all claims are discounted at 8%. The corporate tax rate is $t = 30\%$. The whole pie, the value of the before-tax cash flows, is $80/0.08 = 1{,}000$.
>
> *All equity.* Tax is $0.30 \times 80 = 24$ a year; shareholders receive $80 - 24 = 56$ a year. So $V_U = 56/0.08 = 700$, and the government's slice is worth $24/0.08 = 300$. Check: $700 + 300 = 1{,}000$.
>
> *With perpetual debt of 500 at 8%.* Interest is $i = 0.08 \times 500 = 40$. Taxable income is $80 - 40 = 40$, tax is $0.30 \times 40 = 12$, and shareholders receive $40 - 12 = 28$ a year. Equity is worth $E = 28/0.08 = 350$, debt $D = 500$, and the government's slice $12/0.08 = 150$. Check: $350 + 500 + 150 = 1{,}000$.
>
> *What changed.* The pie stayed at 1,000. The government's slice fell from 300 to 150, and investors' total rose from 700 to $350 + 500 = 850$. The gain of 150 is the yearly shield, $t\,i = 0.30 \times 40 = 12$, capitalised at 8%: $12/0.08 = 150$. It also equals $t\,D = 0.30 \times 500 = 150$.

The figure below draws the two pies of Worked example 3.1 to the same scale. Look at the dark slice: it is the only thing that changes size between the two financing plans.

<!-- visual:f3-1 -->

## 3.3 MM with corporate taxes

### The theorem

Worked example 3.1 is a special case of a general result. Its proof uses nothing beyond value additivity, the principle from Chapter 2 that the value of a sum of cash flows is the sum of their values.

> **Theorem 3.1 (MM with corporate taxes)**
>
> Suppose capital markets are perfect except for a corporate tax at marginal rate $t$ with interest deductible, the firm always has enough taxable income to use the whole deduction (here $X \ge i$ every year), and the firm has no costs of financial distress. Then the value of the levered firm is
>
> $V_L = V_U + \mathrm{PV}(\text{interest tax shields})$.
>
> If the firm keeps a fixed amount of debt $D$ forever, and the shields are as risky as the interest payments, so that they are discounted at $r_D$, then $\mathrm{PV}(\text{interest tax shields}) = t\,D$ and $V_L = V_U + t\,D$.

**Proof.** Follow the appendix of the course notes (15.402, LN05, "Valuing the tax shield"). Let firm A be all-equity financed, with a perpetual expected EBIT $X$ and a required return on its assets of $k$. Every year its investors receive the after-tax cash flow

$$
C_A = (1 - t)X, \qquad\text{so}\qquad V(A) = \sum_{s = 1}^{\infty} \frac{(1 - t)X}{(1 + k)^s} = \frac{(1 - t)X}{k} = V_U .
$$

(The sum is a perpetuity: a geometric series with first term $(1 - t)X/(1 + k)$ and ratio $1/(1 + k)$, whose sum is $(1 - t)X/k$.)

Firm B has the same assets but keeps debt with market value $D$, on which it pays a perpetual expected interest $i$. Shareholders of B receive the after-tax profit $(1 - t)(X - i)$, and debtholders receive $i$. All investors of B together receive

$$
C_B = (1 - t)(X - i) + i = (1 - t)X - i + t\,i + i = (1 - t)X + t\,i = C_A + t\,i .
$$

So B's investors receive exactly what A's investors receive, plus the extra stream $t\,i$ every year. By value additivity, the value of B is the value of the stream $C_A$ plus the value of the stream $t\,i$:

$$
V(B) = \mathrm{PV}(C_A) + \mathrm{PV}(t\,i) = V(A) + \mathrm{PV}(\text{interest tax shields}).
$$

That is the first statement. For the second, $t$ is a constant, so $\mathrm{PV}(t\,i) = t \cdot \mathrm{PV}(i)$. The stream $i$ is exactly what debtholders receive, and the market value of what debtholders receive is $D$. Hence $\mathrm{PV}(t\,i) = t\,D$, and

$$
V_L = V(B) = \frac{(1 - t)X}{k} + t\,D = V_U + t\,D . \qquad\blacksquare
$$

The perpetuity formula the lecture uses is the same statement with the discounting written out. The shield each year is $t\,r_D\,D$; discounting it as a perpetuity at $r_D$ gives

$$
\mathrm{PV}(\text{interest tax shields}) = \frac{\text{tax shield per year}}{\text{discount rate}} = \frac{t\,r_D\,D}{r_D} = t\,D .
$$

The interest rate cancels. That is why the course says it is "standard to use" $t\,D$ for the capitalised value of the tax break of debt: it needs only the tax rate and the market value of the debt.

Why is it legal to use the proof's two key steps? Value additivity holds in any market without arbitrage, which is the setting of Chapter 2. And "the market value of the interest stream is $D$" is the definition of $D$ for a perpetual debt that pays $i$ forever: if debt were priced at anything else, the debt itself would be mispriced. The one real assumption is the phrase "fixed amount of debt forever". Section 3.4 shows what changes when it fails.

### Where the gain goes: a leveraged recapitalisation

Theorem 3.1 says the *firm* is worth more with debt. Who captures the gain? Consider a **leveraged recapitalisation**: an all-equity firm issues debt and uses all the proceeds to buy back its own shares. The assets do not change; only the financing does. The lecture computes the relative gain (15.402, LN05, "Is this important or negligible?"):

$$
\frac{V_L}{V_U} = \frac{V_U + t\,D}{V_U} = 1 + t\cdot\frac{D}{V_U} .
$$

With $t = 35\%$, a recapitalisation with $D = 20\%$ of $V_U$ raises firm value by $0.35 \times 0.20 = 7\%$, and one with $D = 50\%$ of $V_U$ raises it by $0.35 \times 0.50 = 17.5\%$. Those are large numbers: few operating improvements raise a firm's value by 17.5% overnight.

> **Worked example 3.2: a recapitalisation, share by share**
>
> Northfield (Worked example 3.1) is all-equity, worth $V_U = 700$, with 50 million shares at \$14 each. It announces that it will borrow $D = 200$ perpetually and use the money to repurchase shares.
>
> *Firm value.* $V_L = V_U + t\,D = 700 + 0.30 \times 200 = 760$, a gain of $60/700 = 8.57\%$, which matches $1 + t\,D/V_U = 1 + 0.30 \times 200/700 = 1.0857$.
>
> *Share price at the announcement.* Before any shares are bought back, the 50 million shares own the whole firm, and the debt has not yet been issued: equity is worth $760$ (the assets plus the present value of the shields to come). The price jumps to $760/50 = \$15.20$. In an efficient market it jumps when the plan is announced, not when it is carried out.
>
> *The repurchase.* The firm borrows 200 and buys shares at \$15.20: it retires $200/15.20 = 13.158$ million shares, leaving $50 - 13.158 = 36.842$ million. Equity is now $V_L - D = 760 - 200 = 560$, and $560/36.842 = \$15.20$ a share. Shareholders who sold received \$15.20; those who kept their shares hold \$15.20 a share. The entire tax gain of 60 went to the original shareholders, $60/50 = \$1.20$ a share.

Notice that the repurchase price must be \$15.20, not \$14. If the firm tried to buy shares back at \$14, no shareholder would sell, knowing that the shares are worth \$15.20 once the plan is in place.

### Taken literally, the theorem says "borrow everything"

$V_L = V_U + t\,D$ increases with every extra dollar of debt. Taken literally, it says that every taxpaying firm should be financed almost entirely by debt, which is exactly the \$1,000 million versus \$650 million comparison of Section 3.1. The lecture asks the obvious question: since taxes favour debt for most firms, why don't all firms lever up and save on corporate taxes? Real firms plainly do not. Before we answer with the costs of financial distress, we should ask whether the tax benefit itself is as large as $t\,D$ suggests. The course lists the caveats (15.402, LN05, "Bottom line"): not all firms face the full marginal tax rate, the formula is definitely not right for firms that pay no taxes, and personal taxes change the comparison.

## 3.4 What is the tax shield really worth?

The formula $\mathrm{PV} = t\,D$ rests on three assumptions: the debt is permanent and fixed in amount, the shield is as risky as the debt (so it is discounted at $r_D$), and the firm always has enough taxable income to use the deduction at the full rate $t$. Each can fail. This section takes them one at a time. The general principle never changes: forecast the tax savings the debt will actually produce, year by year, and discount them at a rate that reflects their risk. The later valuation lectures of the course make this principle the second step of the adjusted present value (APV) method (15.402, Lecture 24b); Chapter 9 uses it there.

### Debt that is repaid: finite maturity

Suppose the firm borrows $D$ at rate $r_D$ for $T$ years, pays interest $r_D D$ each year and repays the principal at the end, without replacing it. The shield is $t\,r_D\,D$ for $T$ years and then stops. Discounting at $r_D$:

$$
\mathrm{PV}_T = \sum_{s = 1}^{T} \frac{t\,r_D\,D}{(1 + r_D)^s} = t\,r_D\,D \cdot \frac{1 - (1 + r_D)^{-T}}{r_D} = t\,D\,\big[1 - (1 + r_D)^{-T}\big].
$$

The middle step is the annuity formula: the sum of a geometric series with $T$ terms. It is the perpetuity value $t\,r_D\,D/r_D$ minus the value, today, of the perpetuity that would have started after year $T$, namely $(1 + r_D)^{-T}$ times the perpetuity value. Sanity check: as $T \to \infty$, $(1 + r_D)^{-T} \to 0$ and $\mathrm{PV}_T \to t\,D$, the permanent-debt value.

The bracket $1 - (1 + r_D)^{-T}$ is the fraction of the permanent-debt shield that a $T$-year loan delivers. At $r_D = 8\%$ it is $0.537$ for ten years and $0.785$ for twenty. A firm that borrows once for ten years and then deleverages gets only about half of $t\,D$.

### Debt that moves with the firm: a constant debt ratio

Many firms do not keep the *amount* of debt fixed. They keep the *ratio* of debt to firm value roughly constant, borrowing more when the firm has done well and repaying when it has done badly. Then the future debt level, and with it the future shield, rises and falls with the value of the assets. The shield inherits the risk of the assets, so it should be discounted at the cost of capital of the assets, $r_A$ (the expected return on the unlevered firm, written $k$ in the proof above), not at $r_D$. For a firm with no expected growth, discounting the expected shield $t\,r_D\,D$ as a perpetuity at $r_A$ gives the formula in the course's valuation slides (15.402, Lecture 24b):

$$
\mathrm{PV}(\text{interest tax shields}) = \frac{t\,r_D\,D}{r_A} .
$$

Because $r_A > r_D$ for a risky firm, this is smaller than $t\,D$. The same slide recommends a middle course when the firm has a known debt policy or repayment schedule: forecast actual debt levels and discount at a rate between $r_D$ and $r_A$. The precise rate depends on how often the debt is rebalanced, a subtlety Chapter 9 returns to.

### Risky debt and the expected shield

So far the debt has been safe. If the firm may default, two things change. First, the interest the firm *promises* is no longer the interest it *expects* to pay, and only interest actually paid is deductible. Second, a firm in trouble often has losses rather than profits, and a deduction is worth nothing in a year with no taxable income to deduct it from. The course's valuation slides put it plainly: discount *expected*, not maximum, tax shields, and this matters most at high debt ratios, exactly where one should also count costs of financial distress (15.402, Lecture 24b).

The simplest way to see the second effect is a single year. Suppose EBIT is either 100 or 20 with equal probability and the firm owes interest of 40, with $t = 30\%$. In the good year the deduction removes 40 from taxable income and saves $0.30 \times 40 = 12$. In the bad year taxable income is only 20; deducting 40 would take it to $-20$, but the government does not pay out negative tax, so (ignoring carry-forwards for now) the saving is only $0.30 \times 20 = 6$. The expected shield is $\tfrac12(12) + \tfrac12(6) = 9$, not 12. Exercise 6 develops this.

### Firms that do not pay full taxes: tax-loss carry-forwards

A firm that has made losses accumulates **tax-loss carry-forwards** (TLCF): past losses it may deduct from future profits. Under the rules described in the 2003 course notes, losses could be carried back three years (producing a refund of taxes paid in those years) or forward five years, after which they expired unused (15.402, LN05; the full slides of Lecture 5b give fifteen years for the forward period, so the course's own sources disagree, which is one more reason to check the current rule before using any number). Tax codes have changed since then and differ across countries; the economics has not. Three consequences follow:

- A firm with large carry-forwards already has deductions it cannot use. An extra dollar of interest adds to that pile, so its *current* marginal tax rate is effectively zero.
- If the firm returns to profit, the deduction is used later, and its value must be discounted for the delay.
- If it never returns to profit before the carry-forwards expire, the deduction is worth nothing.

The course's bottom line: more carry-forwards, less debt. Many firms with carry-forwards continue to make losses and never benefit from the debt tax shield at all.

> **Worked example 3.3: three ways to value one loan's shield**
>
> Northfield borrows $D = 500$ at $r_D = 8\%$ with $t = 30\%$, so the yearly shield is $t\,r_D\,D = 0.30 \times 0.08 \times 500 = 12$. For this example only, drop the assumption that Northfield's operating profit is safe: its debt still costs 8%, but the risk of its assets gives it an unlevered cost of capital of $r_A = 11\%$.
>
> *Permanent fixed debt:* $\mathrm{PV} = t\,D = 0.30 \times 500 = 150$.
>
> *Ten-year loan, not replaced:* $\mathrm{PV} = 150 \times (1 - 1.08^{-10}) = 150 \times (1 - 0.46319) = 150 \times 0.53681 = 80.52$. Check with the annuity factor: $12 \times (1 - 1.08^{-10})/0.08 = 12 \times 6.7101 = 80.52$.
>
> *Debt rebalanced to a constant ratio:* $\mathrm{PV} = t\,r_D\,D/r_A = 12/0.11 = 109.09$.
>
> *Delayed use.* Suppose instead the firm has carry-forwards that absorb all its profits for the next three years, so the first year's shield of 12 can be used only in year 4. Its value falls from $12/1.08 = 11.11$ to $12/1.08^4 = 8.82$: a loss of about 21% of that year's shield, because $1.08^{-3} = 0.794$.
>
> The same loan is worth 80.52, 109.09, 150 or a smaller number still in tax savings, depending entirely on what the firm will do with its debt and its profits (with carry-forwards that never get used, or default before the shields are earned, it is worth even less). "$t\,D$" is a benchmark, not a law of nature.

> **Warning: the marginal rate, at the margin**
>
> The tax rate in all these formulas is the rate the firm will actually save on the *next* dollar of interest, in the years it will pay that interest. A firm with a statutory rate of 35% but persistent losses has a marginal rate near zero; a firm already deducting enough interest to wipe out its taxable income gains nothing from more debt. The formula $V_L = V_U + t\,D$ is definitely not right for firms that pay no taxes (15.402, LN05).

## 3.5 Personal taxes

### Investors pay taxes too

The corporate tax is only half of the story. Investors pay personal income tax on what they receive, and the personal tax code also treats debt and equity differently. The course describes two broad families of tax system (15.402, LN05):

- **Classical systems** (for example, the United States at the time of the course). Interest and dividends are taxed as ordinary income. Capital gains are taxed at a lower rate, and, unlike interest and dividends, they can be *deferred*: no tax is due until the investor sells the shares, so an investor who holds for a long time pays the tax much later, which lowers its present value. Corporations that receive dividends from other corporations enjoyed a 70% dividend exclusion.
- **Imputation systems** (at the time, most of Europe). A shareholder who receives a dividend gets a tax credit equal to part of the corporate tax already paid on the underlying profit, which reduces the double taxation of dividends.

In a classical system the personal tax treatment favours equity: the income from equity can come as lightly taxed, deferrable capital gains, while interest is always taxed at the full personal rate. The course's verdict: "for personal taxes, equity dominates debt". So the corporate tax favours debt and the personal tax favours equity. Which effect wins?

### Following one dollar to the investor's pocket

Take one dollar of operating profit and follow it to the investor along three routes. Write $t$ for the corporate tax rate, $t_d$ for the personal tax rate on interest and dividends (ordinary income), and $t_e$ for the effective personal tax rate on equity income. (The course writes these as TC, TP and TPE in the slides and as $t$, $d$ and $e$ in the appendix; we use subscripts to keep $d$ and $e$ free.) The effective rate $t_e$ is a blend: low if equity income comes mainly as deferred capital gains, close to $t_d$ if it comes mainly as dividends.

| | Debt | Equity, capital gains | Equity, all dividends |
|---|---|---|---|
| Start with | 1 | 1 | 1 |
| Corporate tax | 0 | $t$ | $t$ |
| Left after corporate tax | 1 | $1 - t$ | $1 - t$ |
| Personal tax rate | $t_d$ | $t_e$ | $t_d$ |
| Bottom line | $1 - t_d$ | $(1 - t)(1 - t_e)$ | $(1 - t)(1 - t_d)$ |

Paid as interest, the dollar escapes the corporate tax and is taxed once at $t_d$. Paid as equity income, it is taxed at $t$ and then at $t_e$ or $t_d$. Debt beats dividend-paying equity whenever $t > 0$, because $1 - t_d > (1 - t)(1 - t_d)$. The real contest is with equity whose income comes as capital gains, and the course measures it by the **relative tax advantage of debt**,

$$
\frac{1 - t_d}{(1 - t)(1 - t_e)} .
$$

If this ratio exceeds 1, a dollar paid out through debt leaves investors with more after all taxes than a dollar paid out through equity.

### The course's tax regimes

The lecture fills in the table with the US rates of the time. Two versions of the slides survive, with slightly different assumptions, and both are instructive. The table lists what investors keep from \$100 of operating profit.

| Regime and assumptions | Debt | Equity, capital gains | Equity, dividends |
|---|---|---|---|
| Pre-Clinton: $t = 34\%$, $t_d = 31\%$, no capital gains tax | 69 | 66 | 45.54 |
| Post-Clinton (full slides): $t = 35\%$, $t_d = 40\%$, no capital gains tax | 60 | 65 | 39 |
| Post-Clinton I (notes): $t = 35\%$, $t_d = 39\%$, capital gains taxed at 20% | 61 | 52 | 39.65 |
| Post-Clinton II (notes): $t = 35\%$, $t_d = 39\%$, effective capital gains rate 10% | 61 | 58.5 | 39.65 |

Each entry is a direct application of the bottom-line row. For example, Post-Clinton I: debt keeps $100(1 - 0.39) = 61$; capital-gains equity keeps $100(1 - 0.35)(1 - 0.20) = 65 \times 0.80 = 52$; dividend equity keeps $65 \times (1 - 0.39) = 65 - 25.35 = 39.65$.

The figure shows these numbers side by side. Read each group of three bars as a race between the routes. The dividend route always loses by a wide margin. The interesting race is between the first two bars, and its winner depends on the capital gains rate.

<!-- visual:f3-2 -->

The two "no capital gains tax" rows are the course's extreme assumption, labelled as such: they ask what happens if shareholders can defer capital gains so long that the tax effectively disappears. Under the pre-Clinton rates debt still wins narrowly, 69 to 66. Under the post-Clinton rates of the full slides, with a 40% personal rate on interest, equity wins, 65 to 60. With a more realistic positive tax on capital gains (the notes' two versions), debt wins comfortably again. The rates in this table are the course's 2003-era figures, quoted for the method; they are not current law anywhere.

### MM with corporate and personal taxes

How much is debt worth to the firm once personal taxes are counted? The appendix of the notes gives the answer in one formula.

> **Theorem 3.2 (value of debt with corporate and personal taxes)**
>
> Under the assumptions of Theorem 3.1, add personal taxes at rate $t_d$ on interest and $t_e$ on equity income. If the firm keeps a fixed amount of perpetual debt with market value $D$, then
>
> $V_L = V_U + \Big[1 - \frac{(1 - t)(1 - t_e)}{1 - t_d}\Big] D = V_U + T^\ast D$,
>
> where $T^\ast = 1 - (1 - t)(1 - t_e)/(1 - t_d)$ is the effective tax advantage of debt, and $V_U$ is the value of the all-equity firm to its taxpaying shareholders.

**Proof.** Let the firm have perpetual EBIT $X$ and pay perpetual interest $i$. Every year, after all taxes:

- debtholders receive the interest less their personal tax: $(1 - t_d)\,i$;
- shareholders receive the after-corporate-tax profit less their personal tax: $(1 - t_e)(1 - t)(X - i)$.

Add the two and regroup the terms in $i$:

$$
\begin{aligned}
(1 - t_d)\,i + (1 - t_e)(1 - t)(X - i) &= (1 - t_e)(1 - t)X + (1 - t_d)\,i - (1 - t_e)(1 - t)\,i\\
&= (1 - t_e)(1 - t)X + \big[(1 - t_d) - (1 - t_e)(1 - t)\big]\,i .
\end{aligned}
$$

The first term is exactly what investors would receive, after all taxes, if the firm had no debt; its value is $V_U$. The second term is the yearly tax shield, revised for personal taxes. To value it, compare it with the debtholders' after-tax stream $(1 - t_d)\,i$, whose value is the market value of the debt, $D$. The shield is a constant multiple of that stream:

$$
\big[(1 - t_d) - (1 - t_e)(1 - t)\big]\,i = \frac{(1 - t_d) - (1 - t_e)(1 - t)}{1 - t_d}\cdot (1 - t_d)\,i ,
$$

and a constant multiple $k$ of a stream worth $D$ is worth $k\,D$ (value additivity again). So the shield is worth

$$
\frac{(1 - t_d) - (1 - t_e)(1 - t)}{1 - t_d}\,D = \Big[1 - \frac{(1 - t)(1 - t_e)}{1 - t_d}\Big] D = T^\ast D .
$$

Adding the two values gives the theorem. $\blacksquare$

The course labels this argument a "proof" in quotation marks, and it is worth seeing why. The step "a multiple of the debtholders' after-tax stream is worth that multiple of $D$" assumes that the shield has the same risk and timing as the debtholders' after-tax interest, and that the after-tax cash flows of all investors are valued in one consistent way. That is reasonable for permanent, safe debt; it is the same assumption as discounting at $r_D$ in Theorem 3.1, now made after personal taxes.

Two sanity checks. If there are no personal taxes, $t_d = t_e = 0$, then $T^\ast = 1 - (1 - t) = t$ and Theorem 3.2 collapses to Theorem 3.1. If debt and equity income are taxed at the same personal rate, $t_d = t_e$, then the factors $(1 - t_e)$ and $(1 - t_d)$ cancel, $T^\ast = t$ again, and personal taxes can be ignored.

### Debt or equity?

Since $V_L = V_U + T^\ast D$, debt has an overall tax advantage exactly when $T^\ast > 0$, that is, when

$$
\frac{(1 - t)(1 - t_e)}{1 - t_d} < 1 \quad\Longleftrightarrow\quad 1 - t_d > (1 - t)(1 - t_e),
$$

which is the statement that the relative tax advantage of debt exceeds 1. Otherwise equity has the advantage. The course spells out the cases (15.402, LN05, "Debt or equity?"):

- If equity pays large dividends, then $t_e$ is close to $t_d$, personal taxes roughly cancel, and debt dominates with $V_L \approx V_U + t\,D$.
- If equity can avoid large dividends, then $t_e < t_d$ and the shield is less than $t\,D$: equity does not look as bad.
- If shareholders can avoid capital gains taxation almost entirely, equity can dominate. In the extreme case $t_e = 0$, $T^\ast = 1 - (1 - t)/(1 - t_d) = (t - t_d)/(1 - t_d)$, which is negative exactly when $t < t_d$.

The extreme case explains the post-Clinton row of the full slides: with $t = 35\%$, $t_d = 40\%$ and $t_e = 0$, $T^\ast = (0.35 - 0.40)/0.60 = -0.083$, and equity wins.

> **Worked example 3.4: personal taxes shrink the shield**
>
> Use illustrative rates $t = 30\%$ and $t_d = 40\%$, and return to Northfield's permanent debt of $D = 500$.
>
> *Case A: equity income mostly as capital gains, effective $t_e = 25\%$.* Per \$100 of profit, debt delivers $100(1 - 0.40) = 60$ and equity $100(0.70)(0.75) = 52.5$. The effective advantage is $T^\ast = 1 - (0.70)(0.75)/0.60 = 1 - 0.525/0.60 = 1 - 0.875 = 0.125$. The shield is worth $0.125 \times 500 = 62.5$, well under the $t\,D = 150$ of Theorem 3.1.
>
> *Case B: deferral pushes the effective rate to $t_e = 15\%$.* Equity delivers $100(0.70)(0.85) = 59.5$, almost as much as debt's 60. Then $T^\ast = 1 - 0.595/0.60 = 0.00833$, and the shield is worth only $0.00833 \times 500 = 4.17$.
>
> *Break-even.* Debt and equity tie when $(1 - t)(1 - t_e) = 1 - t_d$, that is, $1 - t_e = 0.60/0.70 = 0.857$, or $t_e = 14.3\%$. Below that effective rate, equity has the tax advantage.

Case B is the course's warning in numbers: deferral of capital gains can make most of the corporate tax advantage of debt disappear. Exercise 8 derives the break-even condition in general.

### The course's bottom line, and a famous argument beyond it

After working through the tables, the course concludes that taxes favour debt for most firms, and announces that it will "lazily ignore personal taxation" in the rest of the course, most of the time, while warning to beware of particular cases (15.402, LN05). We follow the same convention from here on: $t\,D$ is the benchmark, and Theorem 3.2 is the correction to apply when personal taxes are clearly unbalanced.

*Beyond the course (supplementary).* Merton Miller's 1977 paper "Debt and Taxes" pushed the personal-tax argument to its limit. If investors face different personal rates, firms will issue debt until the marginal investor who must be persuaded to hold it has a personal rate high enough to make $T^\ast = 0$ for that investor. In that equilibrium, the aggregate amount of corporate debt is determined, but any single firm's choice is irrelevant again. Most later evidence suggests that $T^\ast$ is positive but smaller than $t$, which is the course's position.

## 3.6 The dark side of debt: financial distress

### If taxes were the only issue

If taxes were the only departure from MM, most companies would be 100% debt financed. Common sense says otherwise, and the lecture states it directly: if the debt burden is too high, the company will have trouble paying, and the result is financial distress (15.402, LN05, "The dark side of debt").

**Financial distress** is the situation in which a firm's cash flow is not sufficient to cover its current obligations, which starts a process of resolving the broken contract with creditors. The course lists two ways that process can run:

- a **private workout**: the firm and its creditors renegotiate outside court, for example by rescheduling payments or exchanging debt for equity;
- **formal bankruptcy**, supervised by a court. In the United States this means either Chapter 7 of the Bankruptcy Code (liquidation: the assets are sold and the proceeds divided among creditors) or Chapter 11 (reorganisation: the firm keeps operating while a plan to restructure its claims is negotiated under court supervision).

### Causes and effects

The course insists on one discipline before any cost is counted: do not confuse the causes of financial distress with its effects. Only costs that would *not* arise outside financial distress are costs of financial distress. Two examples from the lecture:

- Firms in financial distress perform poorly. Is the poor performance an effect of distress, or its cause? Usually it is the cause: falling sales and bad operating results are why the firm cannot pay, and they would have happened under any financing.
- Distress sometimes ends in partial or complete liquidation of the firm's assets. Would that liquidation not have occurred otherwise? If the assets are worth more in other hands, selling them is efficient whatever the financing, and the loss in value happened when the business failed, not when it went to court.

An analogy helps. A hospital is full of sick people, but hospitals do not make people sick; counting every patient's illness as a "cost of hospitals" would be absurd. The genuine costs of a hospital stay are the fees, the infections caught there, the lost working days that a healthy person would not have suffered. The analogy breaks in one place: a firm's creditors and shareholders can, at least in principle, bargain over how to deal with the problem, which patients and diseases cannot. That bargaining is the subject of the next theorem.

### The pie, once more

The lecture's third pie adds a fourth slice: value **destroyed in financial distress**. Unlike the government's slice, which someone receives, this slice goes to nobody, or only to lawyers and advisers who are paid for services that would not otherwise be needed. Like the tax slice, its size depends on financing: more debt, more chance of distress, bigger expected destroyed slice. Section 3.11 draws the four-slice pie with numbers.

### Another irrelevance result

Before listing the costs, the course proves that, under idealised conditions, there are none.

> **Theorem 3.3 (irrelevance of financial distress)**
>
> Assume there are no administrative costs of financial distress and that bargaining between the different claimholders is frictionless. Then financial distress has no effect on operating decisions, and therefore no effect on firm value.

**Proof.** (15.402, LN05.) "Financial distress" simply states that current cash flows are insufficient to service the debt. It is a statement about how the firm's cash flows are divided, not about how large they are. The cash flows themselves do not change because of financial distress: with no administrative costs, nothing is paid to outsiders, and with frictionless bargaining, the claimholders will agree on whatever operating decisions maximise the total value of the firm (any other decision leaves value on the table that they could share by agreeing). Since value is determined by cash flows, financial distress per se does not affect value. $\blacksquare$

This is MM's logic applied to the moment of default. Default changes who owns the pie; by itself it does not change the pie. And like MM, the theorem is not a literal statement about the world; the course is explicit about that. Its value is that it tells you where to look for real costs. Any genuine cost of distress must come from a failure of one of its two assumptions:

- **Administrative costs**: what are the transaction costs of financial restructuring? These are the *direct* costs of Section 3.7.
- **Bargaining frictions**: what prevents claimholders from reaching a mutually beneficial agreement? These produce the *indirect* costs of Sections 3.8 and 3.9: valuable investment that does not happen, risky gambles that do, and customers and suppliers who walk away.

With this in mind, the course's list of costs of financial distress reads:

- direct bankruptcy costs: legal costs and the like;
- indirect costs: debt overhang, the inability to raise funds for good investments, so that valuable projects are passed up and competitors may seize the opportunity to be aggressive;
- indirect costs: scaring off customers and suppliers;
- agency costs of financial distress, including risk-taking behaviour, "gambling for salvation".

## 3.7 Direct costs of bankruptcy

### What they are

**Direct bankruptcy costs** are the out-of-pocket costs of the legal process: lawyers' fees, court costs, fees for financial advisers and accountants. The course adds opportunity costs, such as the management time spent dealing with creditors instead of running the business (15.402, LN05).

### How large they are

The lecture reports the evidence in two ways. Studies find direct costs averaging a few percent of total firm value: the notes give some 2–5% for large companies and up to 20–25% for small ones, and the full slides give 2–6% on average, with percentage costs higher for smaller firms. The full slides illustrate with an early study of eleven bankrupt railroads (Warner, *Journal of Finance*, 1977):

| Direct costs as % of firm value, measured... | High | Low | Mean |
|---|---|---|---|
| at the bankruptcy date | 9.1 | 1.7 | 5.6 |
| three years before bankruptcy | 5.9 | 0.4 | 2.6 |
| seven years before bankruptcy | 1.6 | 0.4 | 1.0 |

Two features of this table matter. First, the costs look larger the closer to bankruptcy the firm is valued, simply because the firm's value has already fallen by then; measured against the value the firm had when its financing was chosen, years earlier, they are small. Second, a companion chart on the slides plots costs as a percentage of firm value against market value and shows the percentage falling as firms get bigger: legal costs have a large fixed component.

### Weight them by the probability

The course's decisive point is that a cost which arises only in bankruptcy must be weighted by the probability of bankruptcy. A financing decision is made today, when bankruptcy is a possibility, not a certainty. Overall, the course concludes, expected direct costs tend to be small.

> **Worked example 3.5: direct costs, expected**
>
> *A large firm.* Firm L is worth 2,000. If it goes bankrupt, direct costs will be 3% of its value; the probability that its current debt policy ends in bankruptcy is 4%. Expected direct costs: $0.04 \times 0.03 \times 2{,}000 = 2.4$, or $0.04 \times 0.03 = 0.12\%$ of value. Its tax shield on debt of 600 at $t = 30\%$ is worth $0.30 \times 600 = 180$, seventy-five times as much.
>
> *A small firm.* Firm S is worth 50. Its direct bankruptcy costs would be 20% of value, and its probability of bankruptcy is 10%. Expected direct costs: $0.10 \times 0.20 \times 50 = 1.0$, or $0.10 \times 0.20 = 2\%$ of value. That is no longer negligible.
>
> *Conclusion.* For large firms, expected direct costs are a rounding error against the tax benefit. If financial distress is to explain why large firms do not borrow more, the important costs must be indirect.

(For simplicity the probabilities here are probabilities of eventually going bankrupt, and the costs are treated as already discounted to today. A careful calculation would discount the cost from the date it is expected to arise; that only makes expected direct costs smaller.)

## 3.8 Debt overhang: when good projects go unfunded

### The real problem

A firm in or near financial distress often has perfectly good investment opportunities and cannot, or will not, take them. The lecture's name for this is **debt overhang**: existing risky debt "hangs over" every new project, because a large part of whatever the project earns goes to repairing the creditors' position rather than to the shareholders who would have to pay for it. The result is underinvestment, one of the most important indirect costs of distress.

### A worked example

The lecture builds the argument on a two-state example. Here is the same structure with our own numbers.

> **Worked example 3.6: a positive-NPV project nobody will fund**
>
> Ridgeway Manufacturing's assets in place will be worth 140 next year in a good state and 20 in a bad state, each with probability $\tfrac12$. The risk is idiosyncratic (unrelated to the market), so every cash flow can be discounted at the risk-free rate of 10%. Ridgeway owes debt with face value 60, due next year.
>
> Ridgeway has a new project: invest 25 today for a safe payoff of 33 next year. Its NPV is
>
> $\mathrm{NPV} = -25 + \frac{33}{1.1} = -25 + 30 = 5 > 0$.
>
> An all-equity firm would take it. Now look at who gets what. Debt receives $\min(\text{assets}, 60)$; equity receives the rest.
>
> | Project? | State | Probability | Assets | Creditors | Shareholders |
> |---|---|---|---|---|---|
> | No | Good | 1/2 | 140 | 60 | 80 |
> | No | Bad | 1/2 | 20 | 20 | 0 |
> | Yes | Good | 1/2 | 140 + 33 = 173 | 60 | 113 |
> | Yes | Bad | 1/2 | 20 + 33 = 53 | 53 | 0 |
>
> If the shareholders put up the 25, their payoff rises by 33 in the good state and by nothing in the bad state, where the whole project payoff goes to the creditors (who rise from 20 to 53, still short of their 60). The shareholders' NPV is
>
> $-25 + \frac{\tfrac12(33) + \tfrac12(0)}{1.1} = -25 + 15 = -10 < 0$,
>
> so they refuse. The creditors' claim, which would have risen in value by $\tfrac12(33)/1.1 = 15$ without their contributing anything, stays where it is. Check: $-10 + 15 = 5$, the project's NPV. The project creates value 5, but its financing moves 15 from shareholders to creditors, and the shareholders, who decide, see only their own $-10$.

### What is happening

The lecture's diagnosis is precise. If the project goes ahead, shareholders incur the full investment cost but receive only part of the return (the 33 only in the good state). Existing creditors incur none of the investment cost but still receive part of the return (the 33 in the bad state). Existing risky debt therefore acts as a **tax on investment**. Shareholders of firms in financial distress are reluctant to fund valuable projects because most of the benefits go to the firm's existing creditors.

We can make the tax exact. Let the bad state have probability $q$, let the project cost $I$ today and pay a safe $C$ next year, let $r$ be the discount rate, and suppose the bad-state assets $A_b$ are so far below the face value $F$ that even with the project the debt is not fully repaid, $A_b + C \le F$, while in the good state the debt is repaid in full with or without the project. Then:

- the project's NPV is $-I + C/(1 + r)$;
- creditors gain the project payoff in the bad state: $\Delta D = q\,C/(1 + r)$;
- shareholders gain it only in the good state: their NPV is $-I + (1 - q)\,C/(1 + r)$.

Their NPV equals the project's NPV minus the creditors' gain,

$$
\mathrm{NPV}_E = \Big(-I + \frac{C}{1 + r}\Big) - \frac{q\,C}{1 + r} = \mathrm{NPV} - \Delta D ,
$$

so the "tax rate" on the project's payoff is exactly $q$, the probability of the state in which creditors are not fully paid. Shareholders invest only if $(1 - q)\,C/(1 + r) \ge I$, that is, only if the project's NPV exceeds $q\,C/(1 + r)$. Positive NPV is no longer enough.

The tax rises with the probability of distress, which is the lecture's next observation: with a bad-state probability of $2/3$ instead of $1/2$, creditors capture the payoff even more often, the tax on investment rises, and shareholders are even less inclined to invest. In Ridgeway's case, with $q = 2/3$ the shareholders' NPV becomes $-25 + \tfrac13(30) = -15$. As the course puts it, companies find it increasingly difficult to invest as financial distress becomes more likely.

If the project is large enough to repay the debt in full in the bad state, $A_b + C > F$, the creditors' gain is capped at what they are owed: $\Delta D = q\,(F - A_b)/(1 + r)$. The overhang is then a fixed amount rather than a fraction of the payoff, but it is still deducted from what shareholders receive.

The interactive below lets you change the face value of the debt, the probability of the bad state and the project's cost and payoff, and watch the project's NPV split between the two groups. Start from Ridgeway's numbers, then lower the face value: at what face value do the shareholders start accepting? Then raise $q$ and see the threshold move.

<!-- visual:i3-1 -->

### Can new financing fix it?

The firm's managers, acting for shareholders, might hope to fund the project with someone else's money. The course goes through the options (15.402, Lecture 5).

*New equity.* Suppose the firm raises the 25 from new shareholders. New shareholders must break even: they pay the investment cost only because they receive shares worth exactly what they pay. So someone else is de facto incurring the cost, and that someone is the existing shareholders, whose stake is diluted by exactly the value given to the newcomers. The old shareholders face the same $-10$ and refuse again. Firms in distress may be unable to raise funds from new investors because most of the benefits go to existing creditors.

*New debt.* What matters is where the new debt ranks relative to the old, its **seniority** (who is paid first if there is not enough for everyone):

- New debt **junior** to the existing debt does not help: the tax is unchanged. Ridgeway's junior lenders are paid only in the good state, so to break even on 25 they need a face value $J$ with $\tfrac12 J/1.1 = 25$, so $J = 55$. In the good state shareholders then keep $173 - 60 - 55 = 58$ instead of 80, and their NPV is $\tfrac12(58 - 80)/1.1 = -10$: the same as funding the project themselves.
- New debt with the **same seniority** (paid pro rata with the old debt) mitigates the problem but does not solve it: a smaller tax remains. Exercise 13 shows that for Ridgeway the shareholders' NPV improves from $-10$ to about $-1.07$, still negative.
- New debt **senior** to the existing debt avoids the tax, because the new lenders take the first part of the payoff and the project's money no longer leaks to the old creditors. Ridgeway can borrow 25 senior and safe, promising $25 \times 1.1 = 27.5$, since even the bad-state assets of 53 cover it. Good state: $173 - 27.5 - 60 = 85.5$ to shareholders, up from 80. Bad state: the old creditors get $53 - 27.5 = 25.5$, up from 20; shareholders get 0. Shareholders' NPV is $\tfrac12(85.5 - 80)/1.1 = 2.5 > 0$, so they invest; the old creditors also gain $\tfrac12(25.5 - 20)/1.1 = 2.5$. The project's 5 is shared, and nobody is worse off. Debt with a shorter maturity than the existing debt works similarly, because it is paid before the old debt falls due and so is senior in practice.

The catch: issuing senior debt is often prohibited by **covenants**, contractual promises in the existing debt that restrict, among other things, new borrowing with higher priority. Creditors insist on them precisely to stop the firm from diluting their claim, and that protection also blocks this solution.

### Financial restructuring

In principle the inefficiency can be avoided by renegotiating the existing debt: a **debt-for-equity exchange**, **debt forgiveness**, or **rescheduling**. The creditors give up part of their claim in exchange for the firm undertaking the project, which makes their remaining claim safer. Because the project creates value (5 in Ridgeway's case), there is a surplus to share, and some deal makes both sides better off.

> **Worked example 3.6 (continued): a restructuring both sides accept**
>
> Suppose Ridgeway's creditors agree to cut the face value from 60 to a new face $F'$, on condition that shareholders fund the project. With the project, bad-state assets are 53, so any $F' \le 53$ is paid in full in both states.
>
> *Creditors.* Without the deal (and without the project) their claim is worth $\tfrac12(60 + 20)/1.1 = 40/1.1 = 36.36$. With the deal it is worth $F'/1.1$, so they accept if $F' \ge 40$.
>
> *Shareholders.* Without the deal their claim is worth $\tfrac12(80)/1.1 = 36.36$. With the deal they pay 25 and receive $173 - F'$ or $53 - F'$, worth $\tfrac12(226 - 2F')/1.1 = (113 - F')/1.1$. They accept if $(113 - F')/1.1 - 25 \ge 40/1.1$, that is, $113 - F' - 27.5 \ge 40$, or $F' \le 45.5$.
>
> Any face value between 40 and 45.5 works for both. With $F' = 44$: creditors' claim is worth $44/1.1 = 40$, a gain of $40 - 36.36 = 3.64$; shareholders' net value is $(113 - 44)/1.1 - 25 = 62.73 - 25 = 37.73$, a gain of $37.73 - 36.36 = 1.36$. The gains add up to $3.64 + 1.36 = 5$, the project's NPV, which the restructuring has unlocked.

The course draws the lesson that matters for capital structure: when evaluating financial distress costs, account for the possibility of mutually beneficial restructuring. Debt overhang is a real cost only to the extent that restructuring fails. In practice perfect restructuring is not always possible, and the useful question is what limits it. The course lists the main limits:

- **banks versus bonds**: a bank loan has one counterparty who can negotiate; a bond issue may have thousands of holders, each tempted to hold out and let the others make the concessions;
- **few versus many banks**: the more lenders, the harder the negotiation;
- **bank relationship versus arm's-length finance**: a lender with a long relationship and inside information is easier to convince;
- **simple versus complex debt structure**: many classes of debt with different seniority, maturity and security mean many conflicting interests at the table.

Bankruptcy law recognises the problem. Chapter 11 provides a formal framework for restructuring, and under court supervision a firm acting as **debtor in possession** can issue new debt senior to existing claims despite covenants (15.402, Lecture 5): exactly the senior-debt solution above, made legal.

### Prevention

The course closes the topic with preventive measures (15.402, LN05):

- Firms likely to enter financial distress should avoid too much debt.
- Firms that anticipate the need to raise funds in the future should avoid too much debt.
- Firms that expect valuable investment opportunities in the future should avoid too much debt.
- If leverage cannot be avoided, structure liabilities so that they are easy to restructure if needed: manage liabilities actively, prefer bank debt, and borrow from few banks.

The third point deserves emphasis. The cost of overhang is the NPV of the projects that will be passed up. A firm whose value lies mostly in future growth opportunities, rather than in assets already in place, has the most to lose.

## 3.9 Gambling for resurrection, and nervous customers

### Agency costs of financial distress

Debt overhang makes distressed shareholders invest too little in safe, valuable projects. The same conflict makes them invest too much in risky, value-destroying ones. The course calls these the **agency costs of financial distress**: distress may motivate managers, acting for shareholders, to act in ways that destroy value from an ex-ante point of view. The lecture's examples:

- **excessive risk-taking**, "gambling for resurrection" (or "for salvation");
- **delay of efficient liquidation**, keeping a failing business going because closing it down would hand everything to the creditors;
- **cash-in-and-run**: taking money out of the company, for example as a dividend, before the creditors can claim it.

The full slides illustrate the first with a gamble (15.402, Lecture 5b). Here is the same structure with our own numbers.

> **Worked example 3.7: a bad gamble that shareholders love**
>
> Harbor Point Inc. holds 40 in cash and other assets worth a safe 60, so it is worth 100. It can spend the 40 on a speculative acquisition that will be worth 105 in one year with probability $\tfrac13$ and nothing with probability $\tfrac23$. To keep the arithmetic clean, take the discount rate to be 0%.
>
> *All-equity.* The acquisition's expected payoff is $\tfrac13(105) + \tfrac23(0) = 35$, so its NPV is $-40 + 35 = -5$. An all-equity firm rejects it.
>
> *With debt of face value 75 due in one year.* Without the gamble the firm is worth a safe 100: debt gets 75 and equity 25. With the gamble, the firm is worth $60 + 105 = 165$ if lucky and $60$ if unlucky.
>
> | Gamble? | Outcome | Probability | Firm value | Debt | Equity |
> |---|---|---|---|---|---|
> | No | Certain | 1 | 100 | 75 | 25 |
> | Yes | Lucky | 1/3 | 165 | 75 | 90 |
> | Yes | Unlucky | 2/3 | 60 | 60 | 0 |
>
> Equity with the gamble is worth $\tfrac13(90) + \tfrac23(0) = 30 > 25$: shareholders accept. Debt is worth $\tfrac13(75) + \tfrac23(60) = 25 + 40 = 65 < 75$. Shareholders gain 5, creditors lose 10, and the firm loses $5 + (-10) = -5$, the gamble's NPV.

The project is a bad gamble, but, in the lecture's words, the shareholders are "essentially gambling with the creditors' money". If the gamble pays off, they keep the upside above the face value. If it fails, their losses are bounded at zero, and the creditors absorb the rest.

The figure explains why. It plots what debt and equity receive against the value of the firm when the debt's face value is 75. Debt's payoff rises one-for-one and then goes flat at 75: it is *concave*, bent downwards. Equity's payoff is zero and then rises one-for-one: it is *convex*, bent upwards. The gamble replaces a certain firm value of 100 with a lottery between 60 and 165. For a convex payoff, the average over the lottery lies above the payoff at the average value; for a concave payoff, below. (Here the lottery's average firm value is 95, where equity's payoff is $95 - 75 = 20$ and debt's is 75; the lottery gives equity more than 20 on average and debt less than 75.)

<!-- visual:f3-3 -->

On the figure, the expected firm value with the gamble is $\tfrac23(60) + \tfrac13(165) = 95$, less than 100. But the straight line joining the two equity outcomes, (60, 0) and (165, 90), passes above the equity payoff curve; at a firm value of 95 it gives 30, above the 25 equity gets for sure without the gamble. The line joining the two debt outcomes passes below the debt curve and gives 65 at 95. Equity holders have unlimited upside but bounded losses, which is the course's one-line intuition. In the language of Chapter 11 (real options), equity of a levered firm is a call option on the firm's assets, and the value of a call rises with volatility.

The other two strategies follow the same logic. Delaying liquidation keeps alive a small chance that things recover, which is worth something to shareholders and costs the creditors more. Paying out cash before default moves value from creditors to shareholders directly.

### Why shareholders end up paying

If these strategies take value from creditors, why are they a cost to *shareholders*? Because, as the course notes, debtholders anticipate them and pay less for debt when it is issued. In Worked example 3.7, creditors who foresee the gamble will pay only 65 for a promise of 75. The 5 the firm destroys does not disappear from the shareholders' ledger: it comes back as a worse price for every dollar the firm borrows. Ex ante, the shareholders bear the agency costs of their own future temptations, which is why they have an interest in limiting them through covenants and conservative leverage. Chapter 5 develops agency costs between managers and investors more generally.

### Scaring off customers and suppliers

A firm in or close to distress also changes how its business partners treat it (15.402, LN05):

- **Suppliers may demand cash payment** instead of extending trade credit. This can itself push a firm into distress; the lecture cites Macy's and the garment makers as an example.
- **Customers may choose another vendor.**
- *Beyond the course (the lecture does not list it):* **key employees may leave** for safer employers, which hurts most where a firm's value is its people. This is why people-intensive firms appear on the high-cost side of Section 3.10.

The lecture asks why customers would do this, and for which companies it is not an issue, pointing to two companies from the course: would it be a problem for Wilson Lumber, and for Dell? The answer turns on whether the customer depends on the firm surviving. A buyer of lumber takes delivery and pays; if the lumber yard later fails, nothing the buyer bought loses value. A buyer of a computer, by contrast, relies on warranties, service and spare parts for years, and an airline passenger with a ticket for next month relies on the airline still flying. The more a product's value depends on the seller's future, through implicit warranties, service, or investments the customer has made that are specific to that seller, the more customers care about the seller's financial health, and the more expensive distress becomes. (This reasoning is ours; the lecture poses the questions.)

## 3.10 Expected costs of financial distress

### Probability times cost

A firm choosing its capital structure today does not face distress costs; it faces the *possibility* of them. What enters its decision is the **expected cost of financial distress**, which the course writes as a product of two terms:

$$
\text{Expected distress costs} = (\text{Probability of distress}) \times (\text{Distress costs}).
$$

Both terms rise with leverage, the first much more obviously than the second: more debt means larger fixed payments, and so a larger range of bad outcomes in which they cannot be met. For low debt the probability is essentially zero; as debt grows it rises, and it rises faster and faster. The full slides summarise the pattern in a chart of expected distress costs against leverage that is flat near zero and then curves upwards; Section 3.11 draws it from a model.

The course's practical conclusion is that "all substance lies in having an idea" of which industry and company traits lead to potentially high expected distress costs (15.402, LN05). The two terms point to different traits.

### What raises the probability of distress

The probability of distress is driven by the **volatility of cash flows**. The course lists typical sources: industry change, technology change, macroeconomic shocks, being a start-up, and operating in a cyclical industry. A firm whose cash flows can fall far below their average will, for any given level of debt, be more likely to miss a payment.

### What raises the cost if distress happens

The cost of distress depends on how much value distress destroys for that particular firm. The course's list:

- **Need for external funds** to invest in capital expenditure (CAPX) or market share: such a firm suffers most from debt overhang.
- **Financially strong competitors**, who can take the opportunity to be aggressive when the firm is pinched for cash.
- **Customers or suppliers who care about the firm's financial position**, for example because of implicit warranties or investments specific to the relationship.
- **Assets that cannot easily be redeployed**: specialised assets fetch low prices when they must be sold, while generic assets (trucks, office buildings) hold their value in other hands.

> **Worked example 3.8: the same leverage, two different firms**
>
> Two firms each consider debt equal to 40% of their unlevered value $V_U = 1{,}000$, with $t = 35\%$, so the tax shield is worth $0.35 \times 400 = 140$ to each (14% of $V_U$).
>
> *A regulated gas utility.* Cash flows are stable, so at this leverage the probability of distress is low, say 5%. Its pipelines keep earning in any owner's hands and its customers have little reason to care about its balance sheet, so distress would cost about 10% of value. Expected distress costs: $0.05 \times 0.10 \times 1{,}000 = 5$, or 0.5% of $V_U$. Net gain from the debt: $140 - 5 = 135$.
>
> *A software start-up.* Cash flows are volatile, so at the same leverage the probability of distress is, say, 30%. Its value is mostly future products that need continued funding, its customers depend on future support, and its main assets, people and code, are hard to redeploy; distress would cost about 40% of value. Expected distress costs: $0.30 \times 0.40 \times 1{,}000 = 120$, or 12% of $V_U$. Net gain: $140 - 120 = 20$, and any further borrowing would quickly turn it negative.
>
> The same debt policy is clearly worthwhile for one firm and marginal for the other, because both terms of the product are larger for the start-up. (The probabilities and costs here are illustrative.)

These traits make up the course's **checklist for setting a target capital structure** (15.402, LN05):

- **Taxes**: does the company benefit from the debt tax shield (is it a full taxpayer, without large carry-forwards)?
- **Expected distress costs**: cash-flow volatility; need for external funds for investment; competitive threat if pinched for cash; customers who care about distress; assets that are hard to redeploy.

## 3.11 The static trade-off theory

### The textbook view in three steps

The course summarises the textbook view of optimal capital structure in three steps (15.402, LN05):

1. Start with MM irrelevance.
2. Add two ingredients that change the size of the pie: taxes, and expected distress costs.
3. Trading off the two gives you the "static optimum" capital structure.

In symbols, combining Theorem 3.1 with Section 3.10:

$$
V_L(D) = V_U + \mathrm{PV}(\text{interest tax shields}) - \mathrm{PV}(\text{expected costs of financial distress}).
$$

At low debt, the tax shield grows with every dollar borrowed while expected distress costs are negligible, because the probability of distress is close to zero. At high debt, each extra dollar still adds about $t$ in tax savings, but it raises the probability of distress sharply, and with it the expected costs. Somewhere in between, the marginal tax benefit of one more dollar of debt is exactly balanced by its marginal expected distress cost. That level of debt is the **optimal capital structure**, or **target capital structure**, of the trade-off theory.

The word "static" is the course's: this view suggests that a company should keep its debt relatively stable over time, near its target, adjusting only as its characteristics change.

### A model you can solve

The course draws the trade-off as a picture. To compute an optimum we need a formula for expected distress costs, so here is a simple model of our own that has the shape the course describes. (It is an author-built illustration, not a model from the course.) Measure debt relative to the unlevered firm, $L = D/V_U$, and suppose:

- the tax shield is the benchmark $t\,D$ (permanent debt, corporate taxes only);
- if distress occurs it destroys a fraction $c$ of the firm's value, so the cost is $c\,V_U$;
- the probability of distress rises with the square of leverage, $p(L) = (L/\bar L)^2$ for $0 \le L \le \bar L$, where $\bar L$ is the leverage at which distress would become certain.

The two parameters are the two terms of the course's product. The cost fraction $c$ measures the *cost* of distress: it is large for firms with growth opportunities that need funding, aggressive competitors, nervous customers and specialised assets. The parameter $\bar L$ measures how quickly the *probability* of distress rises: it is small for firms with volatile cash flows, which become likely to miss a payment at modest debt levels, and large for firms with stable cash flows. The squared form captures the course's observation that the probability is negligible at low leverage and then climbs faster and faster. Then

$$
\frac{V_L}{V_U} = 1 + t\,L - c\,\Big(\frac{L}{\bar L}\Big)^2 .
$$

> **Proposition 3.4 (optimal leverage in the quadratic model)**
>
> Suppose $t > 0$, $c > 0$, $\bar L > 0$ and $t\,\bar L \le 2c$. Then firm value is maximised at
>
> $L^\ast = \frac{t\,\bar L^2}{2c}$.
>
> At the optimum, (a) the marginal tax benefit equals the marginal expected distress cost; (b) the expected distress cost is exactly half the tax shield; (c) the gain from leverage is $V_L/V_U - 1 = t\,L^\ast/2 = t^2\bar L^2/(4c)$.

**Proof.** Write $g(L) = 1 + t\,L - (c/\bar L^2)\,L^2$. Its derivative and second derivative are

$$
g'(L) = t - \frac{2c}{\bar L^2}\,L, \qquad g''(L) = -\frac{2c}{\bar L^2} < 0 .
$$

Because $g''$ is negative everywhere, $g$ is a downward-opening parabola: its slope falls steadily, so the single point where the slope is zero is the global maximum. Setting $g'(L) = 0$ gives $L = t\,\bar L^2/(2c) = L^\ast$. The hypothesis $t\,\bar L \le 2c$ is exactly what makes $L^\ast \le \bar L$, since $L^\ast/\bar L = t\,\bar L/(2c) \le 1$; so the optimum lies inside the range where the model makes sense.

(a) The marginal tax benefit of leverage is the derivative of $t\,L$, which is $t$. The marginal expected distress cost is the derivative of $c\,(L/\bar L)^2$, which is $2c\,L/\bar L^2$. The condition $g'(L^\ast) = 0$ says these are equal.

(b) At $L^\ast$, the expected distress cost is $c\,(L^\ast)^2/\bar L^2 = L^\ast \cdot (c\,L^\ast/\bar L^2) = L^\ast \cdot (t/2)$, using $c\,L^\ast/\bar L^2 = t/2$ from the first-order condition. That is half of the tax shield $t\,L^\ast$.

(c) The gain is shield minus expected cost: $t\,L^\ast - t\,L^\ast/2 = t\,L^\ast/2$, and substituting $L^\ast = t\,\bar L^2/(2c)$ gives $t^2\bar L^2/(4c)$. $\blacksquare$

Part (b) is special to the quadratic form; the general lesson is part (a), which holds in any trade-off model with smooth curves: at the optimum, the last dollar of debt adds as much in expected distress costs as it saves in taxes.

> **Worked example 3.9: finding the target**
>
> A firm has $V_U = 1{,}000$, $t = 35\%$, distress-cost fraction $c = 0.40$ and $\bar L = 0.8$. The hypothesis holds: $t\,\bar L = 0.28 \le 2c = 0.80$.
>
> *Optimum.* $L^\ast = 0.35 \times 0.8^2/(2 \times 0.40) = 0.35 \times 0.64/0.80 = 0.28$, so $D^\ast = 0.28 \times 1{,}000 = 280$.
>
> *Pieces.* Tax shield: $0.35 \times 280 = 98$. Probability of distress: $(0.28/0.8)^2 = 0.35^2 = 0.1225$. Expected distress cost: $0.40 \times 0.1225 \times 1{,}000 = 49$, half of 98 as Proposition 3.4 promises. Firm value: $V_L = 1{,}000 + 98 - 49 = 1{,}049$.
>
> *Check the marginal condition.* Marginal expected distress cost per dollar of debt: $2c\,L^\ast/\bar L^2 = 2 \times 0.40 \times 0.28/0.64 = 0.35 = t$.
>
> *Compare other debt levels.* The expected cost at any $D$ is $c\,V_U\,(L/\bar L)^2 = 400\,(L/0.8)^2$. At $D = 150$ ($L = 0.15$): $V_L = 1{,}000 + 52.5 - 400 \times 0.1875^2 = 1{,}000 + 52.5 - 14.06 = 1{,}038.44$. At $D = 400$ ($L = 0.4$): $V_L = 1{,}000 + 140 - 400 \times 0.5^2 = 1{,}000 + 140 - 100 = 1{,}040$. At $D = 600$ ($L = 0.6$): $V_L = 1{,}000 + 210 - 400 \times 0.75^2 = 1{,}000 + 210 - 225 = 985$, below the all-equity value: too much debt destroys value. (In this model that happens beyond $L = t\,\bar L^2/c = 2L^\ast = 0.56$.)
>
> *As a debt ratio.* The usual debt ratio is measured against the levered value: $D^\ast/V_L = 280/1{,}049 = 26.7\%$.

The figure below is the course's "textbook view" diagram drawn from this model. The top panel shows three value curves against debt: the flat MM line at $V_U$, the rising line $V_U + t\,D$ (tax shields but no distress), and the hump-shaped $V_L$ with both. The bottom panel shows the marginal benefit and marginal cost of debt, which cross at the optimum.

<!-- visual:f3-4 -->

Notice how flat the top of the hump is. At $D = 200$ and at $D = 360$ firm value is 1,045, only 4 (0.4%) below its maximum of 1,049, although the debt differs by 80% between the two. This flatness is a recurring theme in capital structure: being roughly right matters, being exactly right much less, which is part of why the course is relaxed about firms that stray somewhat from their target.

We can also redraw the course's pie for this firm at its optimum. With a perpetual EBIT and $V_U = 1{,}000$, the pre-tax pie is worth $V_U/(1 - t) = 1{,}000/0.65 = 1{,}538.46$. At $D^\ast = 280$ it divides into debt 280, equity $1{,}049 - 280 = 769$, value destroyed in expected distress 49, and the government's share $538.46 - 98 = 440.46$ (the all-equity tax slice $t \times 1{,}538.46 = 538.46$ less the shield). The four slices add up to $280 + 769 + 49 + 440.46 = 1{,}538.46$: borrowing has shrunk the government's slice by 98, created a destroyed slice of 49, and left investors 49 better off.

<!-- visual:f3-5 -->

### Comparative statics: what moves the target

Proposition 3.4 gives a formula, so we can ask how the target responds to each characteristic by differentiating $L^\ast = t\,\bar L^2/(2c)$:

$$
\frac{\partial L^\ast}{\partial t} = \frac{\bar L^2}{2c} > 0, \qquad
\frac{\partial L^\ast}{\partial c} = -\frac{t\,\bar L^2}{2c^2} < 0, \qquad
\frac{\partial L^\ast}{\partial \bar L} = \frac{t\,\bar L}{c} > 0 .
$$

Read them against the checklist:

- **Higher marginal tax rate, higher target.** A firm that pays full taxes, with no carry-forwards, gains more from each dollar of debt. With personal taxes, replace $t$ by $T^\ast$ of Theorem 3.2: a lower effective advantage means a lower target (Exercise 17).
- **Higher costs of distress, lower target.** Growth opportunities that need funding, aggressive competitors, customers who care, specialised assets.
- **More volatile cash flows (smaller $\bar L$), lower target.** And the effect is strong: $L^\ast$ is proportional to $\bar L^2$, so halving $\bar L$ cuts the target by three quarters.

The interactive lets you move the three parameters and watch the hump shift. Try lowering $\bar L$ from 0.8 to 0.4 with the other defaults: $D^\ast$ falls from 280 to 70. Then raise $c$ until the target nearly vanishes.

<!-- visual:i3-2 -->

> **Worked example 3.10: a utility and a software firm**
>
> Both firms have $t = 35\%$. Model the gas utility of Worked example 3.8 with $c = 0.30$ and $\bar L = 0.85$ (stable cash flows, moderate costs), and the software firm with $c = 0.60$ and $\bar L = 0.35$ (volatile cash flows, high costs). Both satisfy $t\,\bar L \le 2c$.
>
> *Utility:* $L^\ast = 0.35 \times 0.85^2/(2 \times 0.30) = 0.35 \times 0.7225/0.60 = 0.4215$. Gain: $t\,L^\ast/2 = 0.0738$. Debt ratio: $D^\ast/V_L = 0.4215/1.0738 = 39.3\%$.
>
> *Software firm:* $L^\ast = 0.35 \times 0.35^2/(2 \times 0.60) = 0.35 \times 0.1225/1.20 = 0.0357$. Gain: $0.0063$. Debt ratio: $0.0357/1.0063 = 3.55\%$.
>
> The parameters are illustrative, chosen to show the mechanism, and they were chosen so that the answers land in the neighbourhood of the course's debt ratios for electric and gas utilities (43.2%) and computer software (3.5%) in the table below. The model reproduces the contrast by construction, not as an independent test.

### Does the checklist explain observed debt ratios?

The lecture confronts the checklist with data (15.402, LN05):

| Industry | Debt ratio (%) |
|---|---|
| Electric and gas | 43.2 |
| Paper and plastic | 30.4 |
| Food production | 22.9 |
| Retailers | 21.7 |
| Equipment | 19.1 |
| Chemicals | 17.3 |
| Computer software | 3.5 |

The course's own assessment is balanced. The checklist explains capital-structure differences at a broad level, such as the gap between electric and gas (43.2%) and computer software (3.5%): in general, industries with more volatile cash flows tend to have lower leverage. It is probably not so good at explaining small differences, such as food production (22.9%) versus manufacturing equipment (19.1%). And other factors, such as sustainable growth, are also important.

The 1997 industry table of the previous lecture, shown in Chapter 2, tells the same story. The high-leverage industries there, building construction (60.2%), hotels and lodging (55.4%), air transport (38.8%), primary metals (29.1%) and paper (28.2%), hold tangible assets such as buildings, aircraft and mills, which keep their value in other hands and can secure loans. The low-leverage industries, drugs and chemicals (4.8%), electronics (9.1%), computers (9.6%), management services (12.3%) and health services (15.2%), have much of their value in research, intangible know-how, people and future products: the assets that are hardest to redeploy and that suffer most from underinvestment in distress. (The asset-type reading of the 1997 table is ours; the table is the course's.)

### Why "static", and why firms stray

The full slides end with a reminder that ties this chapter to Chapter 1 (15.402, Lecture 5b). Recall the tension in the Wilson Lumber case between product-market goals (fast growth) and financial goals (modest leverage). Fast-growing companies that are reluctant to issue equity end up with debt ratios above the target the checklist implies, because they fund growth with borrowing. Slowly growing companies that are reluctant to buy back equity or raise dividends end up below it, because profits accumulate as cash and equity. It is acceptable to stray somewhat from the target, and the flat top of the value curve in the figure above says why. But fast-growing companies that stray too far with excessive leverage risk financial distress. Ultimately, the course concludes, a firm must have a consistent product-market strategy and financial strategy.

### Assumptions and limitations

The trade-off theory is the course's first theory of capital structure, not its last. Keep its limits in view:

- **It is static.** It describes a target, not the path to it. Real firms face transaction costs of issuing and retiring securities, so they adjust towards the target slowly and in jumps.
- **It ignores information.** Managers know more about the firm than outside investors, so the choice of security sends a signal and can be costly in itself. That is the pecking-order theory of Chapter 5, which explains patterns, such as profitable firms borrowing less, that the trade-off theory struggles with.
- **It treats managers as acting for shareholders.** Debt also disciplines managers who might waste free cash flow, a benefit of debt that Chapter 5 adds.
- **Its inputs are hard to measure.** The probability and cost of distress are not observable numbers; in practice the checklist is a structured way of judging them, as Chapter 4 does for UST and Massey-Ferguson.

*Beyond the course (supplementary).* Empirical work since the course, for example John Graham's estimates of the tax benefits of debt, has found that many large, profitable firms with low expected distress costs borrow less than the trade-off theory would suggest: the "debt conservatism" puzzle. It is one reason the course goes on to information and agency costs.

## 3.12 Exercises

1. **(Concept)** A classmate says: "MM proved that capital structure is irrelevant, so $V_L = V_U + t\,D$ must be wrong." Explain, using the pie picture, why both statements can be right. Where does the gain $t\,D$ come from, which MM assumption fails, and, in a leveraged recapitalisation, who captures the gain?
2. **(Computation)** A firm earns a safe EBIT of 50 per year forever. The risk-free rate is 5% and the corporate tax rate is 25%. (a) What is the value of the before-tax pie? (b) Value the firm if it is all-equity, and value the government's slice. (c) Value the firm if all of the EBIT is paid out as interest on perpetual debt. (d) Value the debt, the equity and the government's slice if the firm has perpetual debt of 400 at 5%, and check that the three slices add up to the pie.
3. **(Computation)** An all-equity firm is worth $V_U = 1{,}200$ and has 60 million shares outstanding. The corporate tax rate is 25%. It announces that it will borrow 480 permanently and use the proceeds to buy back shares. Find the firm's new value, the share price after the announcement, the number of shares repurchased, the number remaining, and the value of equity afterwards. By what percentage does firm value rise, and does it match $t\,D/V_U$?
4. **(Derivation and computation)** (a) Show that the present value of the tax shields on debt $D$ that pays interest at rate $r_D$ for $T$ years and is then repaid (not replaced) is $t\,D\,[1 - (1 + r_D)^{-T}]$, when shields are discounted at $r_D$. Show that it approaches $t\,D$ as $T \to \infty$. (b) Evaluate it for $D = 200$, $r_D = 6\%$, $t = 25\%$ and $T = 5$, and for $T = 30$.
5. **(Computation)** A firm with $D = 200$, $r_D = 6\%$, $t = 25\%$ and unlevered cost of capital $r_A = 10\%$ expects no growth. Value its tax shields (a) if the debt is fixed in amount forever, (b) if the debt is rebalanced to keep the debt ratio constant, using the course's formula $t\,r_D\,D/r_A$. (c) The firm has a known repayment schedule and you judge that a discount rate of 8% is appropriate for its shields. What is the value of a perpetual expected shield of the same yearly size at 8%? Explain the ranking.
6. **(Computation)** Next year a firm's EBIT will be 100 or 20 with equal probability. It owes interest of 40, and $t = 30\%$. (a) Compute its tax saving from the interest in each state and the expected saving, assuming unused deductions are simply lost. (b) Now suppose an unused deduction can be carried forward one year and will certainly be used then; with a discount rate of 8%, what is the value of the bad-state saving, measured at the end of next year, and what is the expected saving? (c) Compare both with the naive figure $t \times 40$.
7. **(Computation)** Let $t = 25\%$, $t_d = 35\%$ and $t_e = 10\%$. (a) Compute what investors keep from 100 of operating profit through debt, through equity paid as capital gains, and through equity paid as dividends. (b) Compute $T^\ast$. Which form of financing has the tax advantage? (c) Repeat (a) and (b) with $t_e = 20\%$. (d) At what effective rate $t_e$ are debt and capital-gains equity tied?
8. **(Proof)** Using $T^\ast = 1 - (1 - t)(1 - t_e)/(1 - t_d)$: (a) Show that $T^\ast - t = (1 - t)(t_e - t_d)/(1 - t_d)$, and conclude that $T^\ast = t$ when $t_e = t_d$ and $T^\ast < t$ when $t_e < t_d$. (b) Show that with $t_e = 0$, $T^\ast < 0$ exactly when $t < t_d$. (c) Find the general break-even value of $t_e$ at which $T^\ast = 0$.
9. **(Computation)** (Adapted from the Lecture 5 notes.) XYZ Inc. generates a safe EBIT of 100 every year forever, pays perpetual interest of 60 and retains the rest. Tax rates: corporate 34%, personal on interest 31%, personal on equity income 10%. (a) How much do debtholders and shareholders receive each year after all taxes? (b) Show that the total can be written as an all-equity term plus a revised tax shield, and compute both. (c) Compute $T^\ast$, and the value of the tax shield if the debt has market value 600. Compare with $t\,D$.
10. **(Concept)** For each item, say whether it is a cost of financial distress in the course's sense, and why: (a) a new competitor cuts the firm's sales by 30%, which is why it defaults; (b) legal and advisory fees paid during a Chapter 11 reorganisation; (c) a customer cancels a long-term service contract because it fears the firm will not survive; (d) after default, a plant is sold to a rival that operates it more efficiently, at a fair price; (e) the firm skips a positive-NPV maintenance project because most of its benefit would go to creditors; (f) the chief financial officer spends half her time for a year negotiating with banks.
11. **(Computation)** A firm worth 300 would incur direct bankruptcy costs of 8% of its value if it went bankrupt, and its probability of bankruptcy is 5%. (a) Compute expected direct costs in amount and as a percentage of value, and compare them with the tax shield on debt of 120 at $t = 30\%$. (b) In the railroad study quoted in the course, mean direct costs were 5.6% of firm value at the bankruptcy date. If a firm's value at bankruptcy is 40% of its value seven years earlier, what are those costs as a percentage of the earlier value?
12. **(Computation)** (Adapted from Lecture 5.) XYZ's assets in place will be worth 100 or 10 next year with probability $\tfrac12$ each; the risk is idiosyncratic and the risk-free rate is 10%. XYZ owes 35 next year. A project costs 15 today and pays a safe 22 next year. (a) Compute the project's NPV. (b) Compute the shareholders' NPV if they fund it, and the creditors' gain. (c) Recompute the shareholders' NPV if the bad state has probability $2/3$. (d) With probability $\tfrac12$ again, creditors offer to cut the face value to 24 if shareholders fund the project. Compute each side's gain. (e) In the full slides, XYZ has the 15 in cash and the alternative is to pay it out as a dividend. Compare the two choices from the shareholders' point of view.
13. **(Computation)** Return to Ridgeway (Worked example 3.6: assets 140 or 20 with equal probability, old debt face 60, project cost 25, safe payoff 33, rate 10%). Ridgeway raises the 25 by issuing new debt with the *same* seniority as the old debt, so that in any shortfall the two are paid in proportion to their face values. (a) Find the face value $G$ the new lenders must be promised to break even. (b) Compute the shareholders' NPV and the old creditors' gain, and check that they add up to the project's NPV. (c) Compare with junior and senior new debt, and explain the ranking.
14. **(Computation)** (Adapted from Lecture 5b.) A firm has 50 in cash and is worth 100 in total (the other assets are safe). It can buy a start-up for 50 that will be worth 120 with probability $\tfrac13$ and nothing with probability $\tfrac23$. The discount rate is 0%. (a) Would an all-equity firm buy it? (b) If the firm has debt with face value 80 due in one year, compute the values of equity and debt with and without the purchase. (c) For which face values $F$ between 50 and 100 do shareholders prefer the purchase?
15. **(Application)** Use the course's checklist to rank three firms by the debt ratio you would recommend, and justify each step: (A) a regional electricity distributor with regulated prices, (B) a biotechnology start-up with one drug in clinical trials and large tax-loss carry-forwards, (C) a hotel chain that owns its buildings, in a cyclical market.
16. **(Proof)** In the quadratic trade-off model $V_L/V_U = 1 + t\,L - c\,(L/\bar L)^2$: (a) Derive $L^\ast$, and show that expected distress costs at the optimum equal half the tax shield. (b) Derive the signs of $\partial L^\ast/\partial t$, $\partial L^\ast/\partial c$ and $\partial L^\ast/\partial \bar L$, and interpret each. (c) Evaluate $L^\ast$, $p(L^\ast)$ and the gain for $t = 0.30$, $c = 0.25$, $\bar L = 0.7$. (d) What goes wrong if $t = 0.35$, $c = 0.10$ and $\bar L = 0.8$?
17. **(Application)** (a) In the model of Worked example 3.9 ($V_U = 1{,}000$, $c = 0.40$, $\bar L = 0.8$), replace $t = 0.35$ by the personal-tax-adjusted advantage $T^\ast = 0.125$ of Worked example 3.4, case A. Find the new $D^\ast$ and the gain, and compare. (b) The course says the checklist explains the gap between electric and gas (43.2%) and computer software (3.5%) but probably not the gap between food production (22.9%) and equipment (19.1%). Explain why, in terms of the model's parameters.

### Solutions

> **Solution 3.1**
>
> MM's theorem assumes there are no taxes. With a corporate tax, the pie, the value of before-tax cash flows, is still fixed by the firm's operations, and capital structure still cannot change its size; in that sense MM's logic survives. What changes is that the pie now has a third claimant, the government, whose slice depends on financing because interest is deducted before the tax is computed. Debt shrinks the government's slice, so the debt and equity slices together grow by the same amount. The gain $t\,D$ therefore comes from the government (ultimately, other taxpayers), not from debtholders or shareholders. The MM assumption that fails is "no taxes" (more precisely, that payouts to debt and equity are taxed alike). In a leveraged recapitalisation, the original shareholders capture the whole gain: the share price rises when the plan is announced, so those who sell in the buyback and those who keep their shares both receive the higher value (Worked example 3.2).

> **Solution 3.2**
>
> (a) The pie is $50/0.05 = 1{,}000$.
>
> (b) Tax is $0.25 \times 50 = 12.5$, so shareholders receive 37.5 a year: $V_U = 37.5/0.05 = 750$. The government's slice is $12.5/0.05 = 250$. Check: $750 + 250 = 1{,}000$.
>
> (c) Interest of 50 a year on safe debt at 5% means $D = 50/0.05 = 1{,}000$. No tax is due, so $V = 1{,}000$: the whole pie goes to investors.
>
> (d) Interest is $0.05 \times 400 = 20$; taxable income $50 - 20 = 30$; tax $7.5$; shareholders receive $22.5$, so $E = 22.5/0.05 = 450$. Government's slice: $7.5/0.05 = 150$. Debt 400. Sum: $450 + 400 + 150 = 1{,}000$. Firm value $V_L = 450 + 400 = 850 = 750 + 0.25 \times 400$, as Theorem 3.1 says.

> **Solution 3.3**
>
> $V_L = 1{,}200 + 0.25 \times 480 = 1{,}320$. At the announcement the 60 million shares own all of it: price $1{,}320/60 = \$22$, up from $1{,}200/60 = \$20$. The firm repurchases $480/22 = 21.818$ million shares, leaving $60 - 21.818 = 38.182$ million. Equity afterwards: $1{,}320 - 480 = 840$, and $840/38.182 = \$22$ a share. Firm value rises by $120/1{,}200 = 10\%$, which equals $t\,D/V_U = 0.25 \times 480/1{,}200 = 0.10$. The gain of 120 is \$2 on each of the original 60 million shares.

> **Solution 3.4**
>
> (a) The shield is $t\,r_D\,D$ in each of years $1, \ldots, T$. Its present value at $r_D$ is a geometric series with first term $a = t\,r_D\,D/(1 + r_D)$ and ratio $\rho = 1/(1 + r_D)$:
>
> $\sum_{s = 1}^{T} \frac{t\,r_D\,D}{(1 + r_D)^s} = a\,\frac{1 - \rho^T}{1 - \rho} = \frac{t\,r_D\,D}{1 + r_D}\cdot\frac{1 - (1 + r_D)^{-T}}{r_D/(1 + r_D)} = t\,D\,\big[1 - (1 + r_D)^{-T}\big]$,
>
> using $1 - \rho = r_D/(1 + r_D)$. As $T \to \infty$, $(1 + r_D)^{-T} \to 0$ because $1 + r_D > 1$, so the value tends to $t\,D$.
>
> (b) $t\,D = 0.25 \times 200 = 50$ and the yearly shield is $0.25 \times 0.06 \times 200 = 3$. For $T = 5$: $1.06^{-5} = 0.74726$, so the value is $50 \times 0.25274 = 12.64$ (check: $3 \times 4.21236 = 12.64$). For $T = 30$: $1.06^{-30} = 0.17411$, so the value is $50 \times 0.82589 = 41.29$.

> **Solution 3.5**
>
> The yearly shield is $t\,r_D\,D = 0.25 \times 0.06 \times 200 = 3$.
>
> (a) Fixed debt: $3/0.06 = 50 = t\,D$.
>
> (b) Rebalanced debt: $3/0.10 = 30$.
>
> (c) At 8%: $3/0.08 = 37.5$.
>
> The ranking $50 > 37.5 > 30$ follows the risk of the shields. Fixed debt produces shields as safe as the interest itself, discounted at $r_D$. Rebalanced debt produces shields that rise and fall with the firm's value, as risky as the assets, discounted at $r_A$. A known schedule is in between.

> **Solution 3.6**
>
> (a) Good state: taxable income falls from 100 to 60, saving $0.30 \times 40 = 12$. Bad state: taxable income can fall only from 20 to 0, saving $0.30 \times 20 = 6$; the other 20 of deduction is lost. Expected saving: $\tfrac12(12) + \tfrac12(6) = 9$.
>
> (b) In the bad state, the unused 20 of deduction saves $0.30 \times 20 = 6$ one year later, worth $6/1.08 = 5.556$ at the end of next year. The bad-state saving is $6 + 5.556 = 11.556$, and the expected saving is $\tfrac12(12) + \tfrac12(11.556) = 11.778$.
>
> (c) The naive figure is $0.30 \times 40 = 12$. Without carry-forwards the expected saving is 25% lower (9); with a one-year carry-forward it is only slightly lower (11.778), the loss being the time value of the delayed deduction.

> **Solution 3.7**
>
> (a) Debt: $100(1 - 0.35) = 65$. Capital-gains equity: $100(0.75)(0.90) = 67.5$. Dividend equity: $100(0.75)(0.65) = 48.75$.
>
> (b) $T^\ast = 1 - (0.75)(0.90)/0.65 = 1 - 0.675/0.65 = 1 - 1.03846 = -0.0385$. Negative: equity (paid as capital gains) has the tax advantage, consistent with $67.5 > 65$.
>
> (c) With $t_e = 20\%$: capital-gains equity keeps $100(0.75)(0.80) = 60$, dividend equity still 48.75, debt still 65. $T^\ast = 1 - 0.60/0.65 = 0.0769$: debt now has a modest advantage.
>
> (d) Tie when $(1 - t)(1 - t_e) = 1 - t_d$: $1 - t_e = 0.65/0.75 = 0.8667$, so $t_e = 13.33\%$.

> **Solution 3.8**
>
> (a) Write $t = 1 - (1 - t)$, so
>
> $T^\ast - t = (1 - t) - \frac{(1 - t)(1 - t_e)}{1 - t_d} = (1 - t)\,\frac{(1 - t_d) - (1 - t_e)}{1 - t_d} = \frac{(1 - t)(t_e - t_d)}{1 - t_d}$.
>
> Since $1 - t > 0$ and $1 - t_d > 0$, the sign of $T^\ast - t$ is the sign of $t_e - t_d$: zero when $t_e = t_d$, negative when $t_e < t_d$.
>
> (b) With $t_e = 0$: $T^\ast = 1 - (1 - t)/(1 - t_d) = [(1 - t_d) - (1 - t)]/(1 - t_d) = (t - t_d)/(1 - t_d)$. The denominator is positive, so $T^\ast < 0$ exactly when $t < t_d$.
>
> (c) $T^\ast = 0$ when $(1 - t)(1 - t_e) = 1 - t_d$, that is, $t_e = 1 - (1 - t_d)/(1 - t) = (t_d - t)/(1 - t)$. (Check with Solution 3.7: $(0.35 - 0.25)/0.75 = 0.1333$.) If $t_e$ is above this value, debt has the tax advantage; below it, equity does.

> **Solution 3.9**
>
> (a) Debtholders: $60 - 0.31 \times 60 = 0.69 \times 60 = 41.4$. Shareholders: $(1 - 0.10)(1 - 0.34)(100 - 60) = 0.9 \times 0.66 \times 40 = 23.76$. Total: $65.16$.
>
> (b) $(1 - 0.10)(1 - 0.34) \times 100 + [(1 - 0.31) - (1 - 0.34)(1 - 0.10)] \times 60 = 0.594 \times 100 + (0.69 - 0.594) \times 60 = 59.4 + 0.096 \times 60 = 59.4 + 5.76 = 65.16$. The first term, 59.4, is what investors would get if the firm were all-equity; the second, 5.76, is the yearly tax shield after personal taxes. Without personal taxes the yearly shield would be $0.34 \times 60 = 20.4$.
>
> (c) $T^\ast = 1 - 0.594/0.69 = 1 - 0.86087 = 0.13913$. With $D = 600$ the shield is worth $0.13913 \times 600 = 83.48$, against $t\,D = 0.34 \times 600 = 204$. Personal taxes cut the value of the shield by about 59% in this example, because equity income is taxed at only 10% while interest is taxed at 31%.

> **Solution 3.10**
>
> (a) Not a cost of distress: the fall in sales is the *cause* of the default and would have happened under any financing. (b) A cost: a direct bankruptcy cost that would not arise without distress. (c) A cost: an indirect cost, customers scared off by the risk of failure. (d) Not a cost: the sale moves the plant to its best use at a fair price; it would be efficient under any financing, and nothing is destroyed. (e) A cost: debt overhang, value lost because a positive-NPV project is passed up. (f) A cost: an opportunity cost of distress, which the course counts among direct costs (management time spent dealing with creditors).

> **Solution 3.11**
>
> (a) Expected direct costs: $0.05 \times 0.08 \times 300 = 1.2$, which is $0.05 \times 0.08 = 0.4\%$ of value. The tax shield is $0.30 \times 120 = 36$, thirty times larger.
>
> (b) $5.6\% \times 0.40 = 2.24\%$ of the earlier value. Costs that look sizeable when measured at the bankruptcy date are much smaller relative to the value the firm had when its financing was chosen.

> **Solution 3.12**
>
> (a) $\mathrm{NPV} = -15 + 22/1.1 = -15 + 20 = 5$.
>
> (b) Without the project: good state, creditors 35 and shareholders 65; bad state, creditors 10 and shareholders 0. With the project: good state assets 122, creditors 35, shareholders 87; bad state assets 32, creditors 32, shareholders 0. Shareholders gain 22 only in the good state: $\mathrm{NPV}_E = -15 + \tfrac12(22)/1.1 = -15 + 10 = -5$. Creditors gain 22 in the bad state: $\tfrac12(22)/1.1 = 10$. Check: $-5 + 10 = 5$.
>
> (c) With $q = 2/3$: $\mathrm{NPV}_E = -15 + \tfrac13(22)/1.1 = -15 + 6.67 = -8.33$. (Bad-state assets with the project, 32, are still below 35, so the creditors still capture the whole payoff in that state.)
>
> (d) With face value 24: good state, creditors 24 and shareholders $122 - 24 = 98$; bad state, creditors 24 and shareholders $32 - 24 = 8$. Shareholders' incremental cash flows relative to no deal are $98 - 65 = 33$ and $8 - 0 = 8$, so their gain is $-15 + \tfrac12(33 + 8)/1.1 = -15 + 18.64 = 3.64$. Creditors' claim goes from $\tfrac12(35 + 10)/1.1 = 20.45$ to $24/1.1 = 21.82$, a gain of $1.36$. The two add up to $5$, the project's NPV; the lecture computes the creditors' share as $5 - 3.6 = 1.4$.
>
> (e) If shareholders pay the 15 out as a dividend, they receive 15 today. If they invest it, their claim rises by $\tfrac12(22)/1.1 = 10$. They prefer the dividend, 15 against 10, even though investing creates 5 of value: this is the same overhang, seen as a choice between paying out cash and investing it.

> **Solution 3.13**
>
> (a) With the project, assets are 173 (good) and 53 (bad). In the good state both debts are paid in full. In the bad state the 53 is split in proportion to face values, so the new lenders get $53\,G/(60 + G)$. Breaking even on 25:
>
> $\frac{\tfrac12 G + \tfrac12\cdot 53G/(60 + G)}{1.1} = 25 \quad\Longleftrightarrow\quad G + \frac{53G}{60 + G} = 55$.
>
> Multiply by $60 + G$: $G(60 + G) + 53G = 55(60 + G)$, so $G^2 + 113G = 3{,}300 + 55G$, that is, $G^2 + 58G - 3{,}300 = 0$. The positive root is $G = \big(-58 + \sqrt{58^2 + 4 \times 3{,}300}\big)/2 = (-58 + \sqrt{16{,}564})/2 = (-58 + 128.70)/2 = 35.35$.
>
> (b) Good state: shareholders keep $173 - 60 - 35.35 = 77.65$, against 80 without the project; bad state, 0 either way. $\mathrm{NPV}_E = \tfrac12(77.65 - 80)/1.1 = -1.07$. Old creditors: in the bad state they now get $53 \times 60/95.35 = 33.35$ instead of 20, so they gain $\tfrac12(33.35 - 20)/1.1 = 6.07$. Check: $-1.07 + 6.07 = 5$. (The new lenders break even by construction.)
>
> (c) Junior debt: shareholders' NPV $-10$ (Section 3.8). Same seniority: $-1.07$. Senior debt: $+2.5$. The more senior the new money, the larger the share of the project's payoff it captures in the bad state, and the less of that payoff leaks to the old creditors. Same-seniority debt shares the bad-state assets with the old creditors, so a smaller "tax" remains: the course's "mitigates but does not solve".

> **Solution 3.14**
>
> (a) Expected value of the start-up: $\tfrac13(120) = 40$; NPV $= -50 + 40 = -10$. Reject.
>
> (b) Without the purchase the firm is worth a safe 100: debt 80, equity 20. With it, the firm is worth $50 + 120 = 170$ (lucky) or $50$ (unlucky). Lucky: debt 80, equity 90. Unlucky: debt 50, equity 0. Equity: $\tfrac13(90) = 30 > 20$. Debt: $\tfrac13(80) + \tfrac23(50) = 26.67 + 33.33 = 60 < 80$. Shareholders accept: they gain 10, creditors lose 20, the firm loses 10.
>
> (c) For $50 \le F \le 100$, the unlucky-state equity is 0, so equity with the purchase is $\tfrac13(170 - F)$; without it, equity is $100 - F$. Shareholders prefer the purchase when $\tfrac13(170 - F) > 100 - F$, that is, $170 - F > 300 - 3F$, or $F > 65$. So the gamble is attractive to shareholders for face values above 65, and the incentive grows with $F$: the deeper the firm is in debt, the more of the downside belongs to creditors.

> **Solution 3.15**
>
> Taxes: A and C are likely full taxpayers; B, with large carry-forwards and no profits, has a marginal tax rate near zero, so the first item of the checklist already says B gains almost nothing from debt. Probability of distress: A has stable regulated cash flows (low); C is cyclical (moderate to high); B's value hinges on one trial (very high). Costs of distress: A's network keeps its value in any owner's hands and customers do not care about its balance sheet (low); C's buildings are redeployable and can secure loans, though competitors and customers may react to distress (moderate); B needs external funds to continue the trials, and its assets are people and intellectual property that are hard to redeploy (very high). Ranking of recommended debt ratios: A highest, C in the middle, B lowest, close to zero. This mirrors the course's table, with utilities at the top and research-intensive firms at the bottom.

> **Solution 3.16**
>
> (a) $g(L) = 1 + t\,L - (c/\bar L^2)L^2$ has $g'(L) = t - 2cL/\bar L^2$ and $g''(L) = -2c/\bar L^2 < 0$, so the unique critical point $L^\ast = t\,\bar L^2/(2c)$ is the global maximum. Expected distress cost at $L^\ast$: $c\,(L^\ast)^2/\bar L^2 = L^\ast (c\,L^\ast/\bar L^2) = L^\ast\,t/2$, half of the shield $t\,L^\ast$.
>
> (b) $\partial L^\ast/\partial t = \bar L^2/(2c) > 0$: a larger tax benefit per dollar justifies more debt. $\partial L^\ast/\partial c = -t\,\bar L^2/(2c^2) < 0$: costlier distress justifies less. $\partial L^\ast/\partial \bar L = t\,\bar L/c > 0$: firms whose distress probability rises more slowly (stabler cash flows) can borrow more.
>
> (c) Check the hypothesis: $t\,\bar L = 0.21 \le 2c = 0.50$. Then $L^\ast = 0.30 \times 0.49/0.50 = 0.294$; $p(L^\ast) = (0.294/0.7)^2 = 0.42^2 = 0.1764$; expected cost $0.25 \times 0.1764 = 0.0441$; shield $0.30 \times 0.294 = 0.0882$; gain $0.0882 - 0.0441 = 0.0441 = t\,L^\ast/2$.
>
> (d) Now $t\,\bar L = 0.28 > 2c = 0.20$. The formula gives $L^\ast = 0.35 \times 0.64/0.20 = 1.12 > \bar L = 0.8$: the marginal tax benefit exceeds the marginal distress cost all the way up to the point where distress is certain. The model is no longer credible there (with certain distress, the tax shield itself would not be earned), so the right conclusion is that distress costs this small do not restrain borrowing within the model; a richer model of what happens at very high leverage would be needed.

> **Solution 3.17**
>
> (a) $L^\ast = 0.125 \times 0.64/0.80 = 0.10$, so $D^\ast = 100$; the gain is $T^\ast L^\ast/2 = 0.125 \times 0.10/2 = 0.00625$, that is, 6.25. With $t = 0.35$ the target was 280 and the gain 49. Because $L^\ast$ is proportional to the tax advantage, cutting the advantage from 0.35 to 0.125 cuts the target by the same proportion, $0.125/0.35 = 0.357$; the gain falls with the square, $(0.125/0.35)^2 = 0.128$, from 49 to 6.25.
>
> (b) Electric and gas utilities and software firms differ enormously in both parameters: utilities have stable cash flows (large $\bar L$) and redeployable assets with customers who do not care about distress (small $c$); software firms have volatile cash flows (small $\bar L$) and high distress costs (large $c$). Since $L^\ast = t\,\bar L^2/(2c)$, such large parameter differences produce a large, robust difference in targets. Food production and equipment manufacturing have similar, middling values of both parameters; their small difference in observed debt ratios (22.9% against 19.1%) is within the range that unmeasured factors, such as growth, history and the flat top of the value curve, can easily produce. The checklist is a coarse instrument: good for big differences, not for small ones.

## 3.13 Summary

MM's pie is fixed by the firm's operations. This chapter added the two claimants that MM left out: the government, whose slice shrinks when the firm borrows because interest is tax-deductible, and the deadweight losses of financial distress, a slice nobody receives, which grows with debt. The static trade-off theory chooses the debt level that minimises the sum of these two slices, which is the same as maximising what investors own.

The tax side is precise: $V_L = V_U + \mathrm{PV}(\text{tax shields})$, which is $t\,D$ for permanent, fixed debt; less for debt that is repaid, rebalanced, risky or used by a firm without taxable income; and $T^\ast D$ when personal taxes are counted. The distress side is about incentives as much as lawyers: direct bankruptcy costs are small once weighted by their probability, while debt overhang and gambling for resurrection can destroy far more, unless restructuring can solve them. Expected distress costs are probability times cost, and the checklist turns them into observable traits.

- **Interest tax shield**: each year $t\,r_D\,D$; with permanent debt discounted at $r_D$, worth $t\,D$ (Theorem 3.1).
- **Shield value depends on debt policy**: $t\,D\,[1 - (1 + r_D)^{-T}]$ for $T$-year debt, $t\,r_D\,D/r_A$ for a constant debt ratio, less again for risky debt or firms with carry-forwards.
- **Personal taxes**: $V_L = V_U + T^\ast D$ with $T^\ast = 1 - (1 - t)(1 - t_e)/(1 - t_d)$; debt has a tax advantage when $1 - t_d > (1 - t)(1 - t_e)$ (Theorem 3.2).
- **Distress is costly only through frictions**: without administrative costs and with frictionless bargaining it would not affect value (Theorem 3.3). Count only effects of distress, not its causes.
- **Debt overhang**: when the project's payoff would go entirely to creditors in the bad state, risky debt taxes new investment at the rate $q$, the probability that creditors are not fully paid; remedies are senior new money, restructuring, or not borrowing too much in the first place.
- **Risk-shifting**: equity's convex payoff makes distressed shareholders favour negative-NPV gambles; creditors anticipate it, so shareholders pay ex ante.
- **Expected distress costs** = probability of distress (cash-flow volatility) times cost of distress (investment needs, competitors, customers, asset redeployability).
- **Static trade-off**: choose $D$ where the marginal tax benefit equals the marginal expected distress cost; in the quadratic model $L^\ast = t\,\bar L^2/(2c)$. The checklist explains broad industry differences but not small ones.

Chapter 4 applies the checklist to two cases, UST Inc. and Massey-Ferguson. Chapter 5 adds what the trade-off theory leaves out: asymmetric information and the agency costs of free cash flow.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003, Dirk Jenter: course home page, [https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).
- 15.402 lecture notes LN05, "Capital Structure 2" (Dirk Jenter, Spring 2003): corporate tax shield and the XYZ perpetuity example; pie theory with taxes; MM with corporate taxes; leveraged recapitalisation; tax-loss carry-forwards; personal taxes, classical and imputation systems and the post-Clinton tables; financial distress, causes versus effects, and the irrelevance result; direct costs; debt overhang, new debt by seniority, restructuring and preventive measures; customers and suppliers; agency costs of distress; the textbook view of optimal capital structure; expected distress costs and the checklist; industry debt ratios; appendix on valuing the tax shield and MM with corporate and personal taxes.
- 15.402 Lecture 5b, "Capital Structure 2" (full slides): pre- and post-Clinton tax tables; the railroad evidence on direct bankruptcy costs and firm size (Warner, *Journal of Finance*, 1977, as reported in the slides); debt overhang with cash, the two-thirds probability variant, new equity issues, Chapter 11 and debtor-in-possession financing; the start-up risk-taking example and the payoff diagram of debt and equity; growth and deviations from target (the Wilson Lumber key points).
- 15.402 Lecture 4b, "Capital Structure 1" (full slides): the 1997 table of capital structure by industry.
- 15.402 Lecture 24b, valuation wrap-up slides: APV step 2, the value of tax shields under constant debt, constant debt ratio, and known repayment schedules; expected rather than maximum shields; marginal tax rates.
- Exercises 9 and 12 are adapted from examples in the Lecture 5 notes and slides, and Exercise 14 from the Lecture 5b risk-taking example; all other examples and exercises are original. The quadratic trade-off model of Section 3.11 is the author's illustration.
- Supplementary (beyond the course): Merton H. Miller, "Debt and Taxes", *Journal of Finance* 32 (1977); John R. Graham, "How Big Are the Tax Benefits of Debt?", *Journal of Finance* 55 (2000).
