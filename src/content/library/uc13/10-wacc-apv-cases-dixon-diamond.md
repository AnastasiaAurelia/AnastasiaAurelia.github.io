## 10.1 Two decisions, one toolkit

A manager has a price in front of her and a pile of forecasts behind it. Dixon Corporation is deciding whether to buy a plant for a stated price. Diamond Chemicals has a plant manager who wants money to modernize a production line, and a draft analysis that someone else has built. In both cases the question is the same: *is the value of the cash flows larger than what we must pay?* Chapters 8 and 9 built the parts of the answer: free cash flow, a discount rate that depends on asset risk, the weighted average cost of capital (WACC) and adjusted present value (APV). This chapter puts the parts together on two decisions, the way the course does in Case 8 (Dixon Corporation) and Case 9 (Diamond Chemicals (A)) of MIT 15.402.

A word about what the course materials contain, because honesty about it shapes the whole chapter. The assignment sheets for both cases are retained: six questions for Dixon, three for Diamond. The published case texts and their exhibits (the plant's projected income statements, the company's financing details, the analyst's spreadsheet) are separate Harvard and Darden publications and are not part of the retained materials. So we do not reproduce case figures, and we do not claim to know what is in them. What we do instead is mirror the *structure* of each assignment on a fully specified stand-in problem whose numbers are ours. The method is the course's; the data are the author's, and every number in this chapter can be recomputed from the facts stated here.

The Dixon assignment asks, in order:

1. Estimate the WACC for the plant's incremental cash flows, component by component, and the all-equity cost of capital for the APV valuation.
2. Project the incremental cash flows, with stated rules for the years after the exhibit's forecast ends: earnings before interest and taxes (EBIT) flat, capital expenditures at a fixed amount, net working capital growing 8% a year, and a shutdown at the end of the horizon with zero salvage value.
3. Value the plant with the simple WACC method (one WACC for every cash flow).
4. Project and value an add-on investment (the "laminate technology") by the same method.
5. Compare the WACC-based valuation with the APV-based one. Do they differ, by how much, and why?
6. As chief executive, would you approve the purchase at the proposed price?

The Diamond assignment asks what changes an analyst's discounted-cash-flow (DCF) analysis needs, what to say to four audiences who will object to it, how the company evaluates capital proposals and whether that scheme is any good, and whether the project should still be promoted once the analysis is corrected.

The sections follow that order. Sections 10.2 to 10.8 are the Dixon-style acquisition: the tools, the discount rate, the cash flows, the valuation, the add-on, the comparison of WACC and APV (including the one precise condition under which they agree), how to extend APV, and the memo. Section 10.9 is the Diamond-style modernization.

## 10.2 The toolkit in one page, and the one theorem that connects WACC to APV

Here is what Chapters 8 and 9 supply, restated so that this chapter stands alone.

**Free cash flow** (FCF) in year $t$ is the after-tax cash the assets generate for *all* investors, computed as if the firm had no debt:

$$
\mathrm{FCF}_t = \mathrm{EBIT}_t(1 - \tau) + \mathrm{Dep}_t - \mathrm{Capex}_t - \Delta \mathrm{NWC}_t ,
$$

where $\tau$ is the corporate tax rate, $\mathrm{Dep}_t$ is depreciation, $\mathrm{Capex}_t$ is capital expenditure and $\Delta\mathrm{NWC}_t$ is the increase in net working capital. Interest is deliberately absent: financing is handled in the discount rate (WACC) or in a separate term (APV), never in the cash flows. (This chapter uses $\tau$ for the tax rate to leave $t$ free as a time index; Chapters 3 and 9 write $t$ for both.)

**Discount rates.** Write $k_A$ for the all-equity (asset) cost of capital, $k_D$ for the expected return on debt, and $k_E$ for the expected return on equity. With a target debt ratio $d = D/V$ (debt over total value) held constant,

$$
k_E = k_A + \frac{D}{E}\,(k_A - k_D), \qquad
\mathrm{WACC} = \frac{D}{V}\,k_D(1 - \tau) + \frac{E}{V}\,k_E .
$$

The first formula says that equity bears the asset risk plus an extra premium for the debt that stands ahead of it. It rests on the assumption of Theorem 10.1 below, that the tax shields are as risky as the assets (discounted at $k_A$); Section 10.6 shows how it changes when the shields are discounted at $k_D$. The second weights the after-tax cost of each claim by its share of value.

**APV** values the project in two steps: first as if all-equity financed, discounting FCF at $k_A$; then adding the present value of the interest tax shields, written $\mathrm{PVTS}$, and of any other financing side effects:

$$
\mathrm{APV} = \sum_{t}\frac{\mathrm{FCF}_t}{(1 + k_A)^t} + \mathrm{PVTS} + \mathrm{PV}(\text{other effects}) .
$$

The shield in year $t$ is $\mathrm{TS}_t = \tau\, k_D\, D_{t-1}$: the tax rate times the interest, which is the rate times the debt outstanding at the *start* of the year. The lecture's rule for discounting it: if the debt *level* is fixed in advance, the shield is as safe as the debt and is discounted at $k_D$; if the debt *ratio* $D/V$ is held constant, the debt moves with the project's value, the shield is as risky as the assets and is discounted at $k_A$; for a path in between (a repayment schedule that is expected but not guaranteed) use a rate between $k_D$ and $k_A$.

The two methods are not rivals that give different answers by accident. They are the same valuation, organized differently, and Theorem 10.1 says exactly when they coincide.

> **Theorem 10.1 (WACC equals APV under a constant debt ratio)**
>
> Suppose the firm keeps $D_{t-1} = d\,V_{t-1}$ at the start of every year, where $V_{t-1}$ is the levered value of the project at that date. Suppose the shield $\tau k_D D_{t-1}$ is received at the end of year $t$ and discounted at $k_A$. Then the APV value equals the value from discounting FCF with the constant rate $\mathrm{WACC} = k_A - \tau\, k_D\, d$, which is the same number as $d\,k_D(1-\tau) + (1-d)\,k_E$ when $k_E = k_A + \tfrac{d}{1-d}(k_A - k_D)$.

**Proof.** In APV, the levered project is the sum of two assets, the unlevered operations and the stream of shields, and both are discounted at $k_A$. So the levered project earns $k_A$ in total. Its value at date $t-1$ therefore satisfies

$$
(1 + k_A)\,V_{t-1} = V_t + \mathrm{FCF}_t + \tau k_D D_{t-1} .
$$

Read it as: invest $V_{t-1}$, earn the return $k_A$ and you must end up with next year's value, plus the cash flow, plus the tax shield you receive. Substitute $D_{t-1} = d\,V_{t-1}$ and move the shield to the left:

$$
(1 + k_A - \tau k_D d)\,V_{t-1} = V_t + \mathrm{FCF}_t .
$$

Define $\mathrm{WACC} = k_A - \tau k_D d$. Then $V_{t-1} = (V_t + \mathrm{FCF}_t)/(1 + \mathrm{WACC})$. (The shield depends on $V_{t-1}$, which looks circular, but this equation settles it: given $V_t$ it pins down $V_{t-1}$, so we can work backward one year at a time.) This is the recursion for discounting FCF at a constant rate WACC. At the end of the horizon $T$ nothing is left, so $V_T = 0$, and repeating the recursion from $T$ back to date 0 gives $V_0 = \sum_t \mathrm{FCF}_t/(1+\mathrm{WACC})^t$. For the second statement, substitute $k_E$ into $d\,k_D(1-\tau) + (1-d)k_E$: the equity term is $(1-d)k_A + d(k_A - k_D) = k_A - d\,k_D$, so the sum is $d\,k_D - \tau d\,k_D + k_A - d\,k_D = k_A - \tau d\,k_D$. ∎

A numerical sanity check, with the rates we derive in Section 10.3: $k_A = 10.1\%$, $k_D = 7\%$, $\tau = 40\%$, $d = 30\%$. Then $\mathrm{WACC} = 10.1\% - 0.4 \times 7\% \times 0.3 = 10.1\% - 0.84\% = 9.26\%$. The gap, 0.84 percentage points, is the tax shield's contribution to the discount rate.

When the debt ratio is *not* constant, no single WACC reproduces APV, but a different WACC for each year does. The lectures call this heavy and beside the point, since it defeats the purpose of a one-number shortcut; we derive it anyway in Section 10.6 because it makes the disagreement precise.

## 10.3 Dixon, step one: the cost of capital

### The stand-in problem

Call the acquirer Harlow Corporation and the target plant the Marlow plant. Harlow's management has been quoted a price of \$3,700 thousand for the plant *including* its working capital. All amounts in this chapter are thousands of dollars unless stated. The plant's operating facts, which stand in for the case exhibit, are in Section 10.4; here we need only the rates.

Question 1 of the assignment asks for each component separately, with the assumption behind it stated. The reason for the instruction is that a WACC is only as good as its weakest ingredient, and an unstated assumption is an unchecked one.

### The all-equity cost of capital $k_A$

The right asset beta comes from the business the plant is in, not from Harlow's own beta (Chapter 9's warning that the cost of capital belongs to the project). Take three listed companies in the plant's industry. Their equity betas $\beta_E$ and debt-to-equity ratios $D/E$ are in the table. Chapter 9 gave the unlevering formula for a constant debt ratio, $\beta_A = (D/V)\beta_D + (E/V)\beta_E$, where $\beta_D$ is the beta of the debt. Assume the market risk-free rate $r_f = 5\%$, market risk premium $\mathrm{MRP} = 6\%$, and a debt beta $\beta_D = 1/3$, which is what a 7% expected return on debt implies: $5\% + \tfrac13 \times 6\% = 7\%$.

| Comparable | Equity beta | D/E | D/V | E/V | Asset beta |
|---|---|---|---|---|---|
| Comp A | 1.10 | 0.50 | 1/3 | 2/3 | 0.8444 |
| Comp B | 0.95 | 0.25 | 0.20 | 0.80 | 0.8267 |
| Comp C | 1.40 | 1.00 | 0.50 | 0.50 | 0.8667 |

For Comp A, $D/V = 0.5/1.5 = 1/3$, so $\beta_A = \tfrac13\cdot\tfrac13 + \tfrac23 \times 1.10 = 0.1111 + 0.7333 = 0.8444$. The other two rows are computed the same way. The average asset beta is $(0.8444 + 0.8267 + 0.8667)/3 = 0.8459$, which we round to 0.85. Then

$$
k_A = r_f + \beta_A\,\mathrm{MRP} = 5\% + 0.85 \times 6\% = 10.1\% .
$$

Notice what we did *not* do: we did not use Harlow's own equity beta. If Harlow were a much more or less risky business than the plant, its own rate would misprice the plant in the direction of the difference.

### The pieces of the WACC

- **Target debt ratio.** The comparables average $D/V = (0.333 + 0.200 + 0.500)/3 = 34\%$. We adopt a target of 30%, the author's judgment, a little below the comparables' average. The WACC should use the *target* ratio at market values, not the book ratio of the plant's seller.
- **Cost of debt.** $k_D = 7\%$, the rate at which Harlow can borrow long term (the risk-free rate plus a 2-point spread). We use the market rate for new borrowing, not the coupon on old debt, and the expected rather than the promised return, ignoring the difference because default risk is small here.
- **Tax rate.** $\tau = 40\%$, the marginal rate on the next dollar of interest.
- **Cost of equity.** From the first formula of Section 10.2, with $D/E = 0.3/0.7 = 3/7$:

$$
k_E = 10.1\% + \tfrac{3}{7}\,(10.1\% - 7\%) = 10.1\% + 1.329\% = 11.43\% .
$$

Check against the CAPM: the relevered equity beta is $\beta_E = 0.85 + \tfrac37(0.85 - \tfrac13) = 1.0714$, and $5\% + 1.0714 \times 6\% = 11.43\%$. The two routes agree.

The WACC is

$$
\mathrm{WACC} = 0.30 \times 7\% \times (1 - 0.40) + 0.70 \times 11.43\% = 1.26\% + 8.00\% = 9.26\% .
$$

Theorem 10.1's shortcut gives the same number, $10.1\% - 0.84\% = 9.26\%$, and the weights check: $0.3 \times 7\% + 0.7 \times 11.43\% = 10.1\% = k_A$, the asset return before any tax effect.

> **Worked example 10.1: the discount rates for the plant**
>
> Inputs: $r_f = 5\%$, $\mathrm{MRP} = 6\%$, comparables as in the table, $k_D = 7\%$, $\tau = 40\%$, target $D/V = 30\%$.
>
> 1. Average asset beta $= 0.8459 \approx 0.85$, so $k_A = 5\% + 0.85 \times 6\% = 10.10\%$.
> 2. $k_E = 10.1\% + (3/7)(3.1\%) = 11.43\%$.
> 3. $\mathrm{WACC} = 0.3 \times 7\% \times 0.6 + 0.7 \times 11.43\% = 9.26\%$.
>
> The WACC (9.26%) is lower than $k_A$ (10.1%) by exactly the tax-shield effect, $\tau k_D d = 0.84\%$.

## 10.4 Dixon, step two: the incremental cash flows

### The principle and the rules

The plant is worth only what it adds. Question 2 asks for the *incremental* free cash flows: the cash flows with the acquisition minus the cash flows without it. Everything that would happen anyway (existing head-office costs, sunk costs of the search, Harlow's own debt service) is out. Chapter 8's checklist applies: include working capital and capital expenditure, exclude depreciation as a cash item (it enters only through the tax shield on EBIT), exclude interest.

The assignment gives stated rules for the years after the exhibit's forecast. We mirror them on our stand-in forecast. Our facts (author's numbers):

- Years 1 to 5: EBIT is 1,000, 1,100, 1,200, 1,300 and 1,400. Capital expenditure is 700 a year. Depreciation is 500 a year throughout.
- Years 6 to 10 (the rules of the assignment): EBIT is flat at its year-5 level of 1,400; capital expenditure is 600 a year; net working capital grows 8% a year. The plant shuts down at the end of year 10 with zero salvage value.
- Net working capital at the date of purchase is 1,000 and grows 8% a year from year 1, so $\mathrm{NWC}_t = 1{,}000 \times 1.08^t$ and the increase in year $t$ is $\Delta\mathrm{NWC}_t = 0.08 \times \mathrm{NWC}_{t-1}$.
- At shutdown the working capital is converted back to cash at book value. The assignment sheet we hold says "salvage value zero", which covers the plant, but is silent on this. A shutdown releases inventory and receivables, and an analysis that forgets the release undervalues the plant, so we state it as an explicit assumption and test it in Section 10.8.
- We ignore any tax effect at shutdown. Capital expenditure exceeds depreciation, so the plant still has book value when it closes, and writing that off would normally give a tax deduction. We do not know the plant's tax basis, so we leave the deduction out. This is a conservative simplification: including it would raise the value.

### The calculation

The 8% growth of working capital means that year 1 needs $0.08 \times 1{,}000 = 80$ of new working capital, year 2 needs $0.08 \times 1{,}080 = 86.4$, and so on. In year 10, $\mathrm{NWC}_{9} = 1{,}000 \times 1.08^{9} = 1{,}999.0$ and $\mathrm{NWC}_{10} = 2{,}158.9$. The plant is closed at the end of year 10, so the whole $\mathrm{NWC}_{10}$ of 2,158.9 comes back as cash. In the table all entries are rounded to whole numbers.

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| EBIT | 1,000 | 1,100 | 1,200 | 1,300 | 1,400 | 1,400 | 1,400 | 1,400 | 1,400 | 1,400 |
| EBIT after tax | 600 | 660 | 720 | 780 | 840 | 840 | 840 | 840 | 840 | 840 |
| plus depreciation | 500 | 500 | 500 | 500 | 500 | 500 | 500 | 500 | 500 | 500 |
| minus capex | 700 | 700 | 700 | 700 | 700 | 600 | 600 | 600 | 600 | 600 |
| minus increase in NWC | 80 | 86 | 93 | 101 | 109 | 118 | 127 | 137 | 148 | 160 |
| plus NWC released | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2,159 |
| **FCF** | **320** | **374** | **427** | **479** | **531** | **622** | **613** | **603** | **592** | **2,739** |

Year 1 in full: $1{,}000 \times (1 - 0.4) + 500 - 700 - 80 = 600 + 500 - 700 - 80 = 320$. Year 10: $1{,}400 \times 0.6 + 500 - 600 - 159.9 + 2{,}158.9 = 840 - 100 - 159.9 + 2{,}158.9 = 2{,}739.0$. (The increase in $\mathrm{NWC}$ in year 10 is netted against the release: the plant needs 159.9 more in year 10 and then returns the total 2,158.9 at the end.)

The last year is large, and that deserves a pause. In year 10 the plant stops, and the 2,739 is mostly the working capital coming back. It is a real cash flow, but a reader who sees only an NPV should know how much of it rests on one assumption. Figure 10.1 draws the ten cash flows.

<!-- visual:f10-1 -->

Look at the bars. Years 1 to 5 climb as EBIT climbs, reaching about 530. In year 6 the bar jumps to 622 although EBIT has stopped growing: capital expenditure drops from 700 to 600, the stated rule. After that the bars drift down because working capital growth gobbles a larger amount each year while EBIT stands still. The tall bar at the end is the release of working capital. Remember it when we test the valuation.

## 10.5 Dixon, step three: the WACC value, and the laminate add-on

### Valuing the plant

Discount each FCF at the single WACC of 9.26% (Question 3):

$$
V_0 = \sum_{t=1}^{10}\frac{\mathrm{FCF}_t}{(1.0926)^t} .
$$

The discount factors are $1.0926^{-t}$: 0.9152, 0.8377, 0.7667, 0.7017, 0.6422, 0.5878, 0.5380, 0.4924, 0.4507, 0.4125. The present values, rounded, are 293, 313, 327, 336, 341, 366, 330, 297, 267 and 1,130, which add up to about 3,999 (the exact sum is 3,999.43; the rounded entries sum to 4,000). So at 9.26% the plant is worth 3,999.4. Against the price of 3,700 the **net present value is +299.4**.

As a check on scale, the same cash flows discounted at $k_A = 10.1\%$ are worth 3,809.7. That is the value of the plant if Harlow borrowed nothing. The difference, 189.7, is the value that WACC attributes to the tax shields of a 30%-debt policy. It is not small, and we return to it in Section 10.6.

> **Worked example 10.2: the plant's WACC value**
>
> Plant value at 9.26%: 3,999.43. Price: 3,700. NPV $= 3{,}999.43 - 3{,}700 = +299.43$. As a fraction of price this is 8.1%. The break-even discount rate, the rate at which the value equals the price, is 10.61%. So the plant clears the hurdle by 1.35 percentage points of discount rate, a modest margin that Section 10.8 examines.

### The laminate add-on

Question 4 repeats the exercise for an investment that Harlow could make at the same time. Stand-in facts: the laminate technology costs 800 at date 0 and is depreciated straight-line over five years (160 a year). It increases pre-tax operating cash flow by 260 a year for years 1 to 10 and has no working capital or salvage value. Incremental FCF is $(260 - \mathrm{Dep}_t)(1-\tau) + \mathrm{Dep}_t$:

- Years 1 to 5: $(260 - 160)\times 0.6 + 160 = 60 + 160 = 220$.
- Years 6 to 10: $260 \times 0.6 = 156$.

At 9.26% the five 220s are worth $220 \times 3.8636 = 850.0$ (3.8636 is the five-year annuity factor) and the five 156s, which arrive in years 6 to 10, are worth $156 \times (6.3449 - 3.8636) = 387.1$ (6.3449 is the ten-year annuity factor), so the present value of the benefits is 1,237.1 and the NPV is $1{,}237.1 - 800 = +437.1$.

Two remarks. First, value additivity: the NPV of buying the plant *and* installing the laminate is the sum, $299.4 + 437.1 = 736.5$, provided the laminate's cash flows do not interact with the plant's. Second, the discount rate. The laminate is a cost-saving and capacity improvement on the same kind of plant, so the plant's rate is a natural starting point, but if its benefits are more uncertain than the plant's operating profits you would use a higher rate. At 2 percentage points higher (11.26%) its NPV falls to +343.8: still positive, so the decision does not hinge on this.

## 10.6 When WACC and APV disagree

Question 5 is the heart of the Dixon exercise: compare the WACC-based valuation with the APV-based one, say whether the difference is important and explain it.

### What each method assumes

The simple WACC of 9.26% bakes in a *policy*: debt is held at 30% of the plant's value in every year. That is exactly the situation of Theorem 10.1, and when that is the policy, the APV (with shields discounted at $k_A$) and the WACC value are *identical*: 3,999.43 both ways. We checked it numerically by running the value recursion backward with $D_{t-1} = 0.3\,V_{t-1}$ and discounting shields at $k_A$.

But no lender sets a loan as a fraction of the project's value and resets it every year. A real acquisition loan is a schedule: an amount borrowed now and repayments written into a contract. Suppose Harlow finances the purchase with a loan of 1,500 repaid in equal instalments of 150 a year over the ten years, so $D_t = 1{,}500 - 150\,t$. The shield each year is $0.4 \times 7\% \times D_{t-1}$: 42.0 in year 1, then 37.8, 33.6, 29.4, 25.2, 21.0, 16.8, 12.6, 8.4 and 4.2 in year 10.

Because the repayment schedule is contractual, the shields are about as safe as the debt itself, and the lecture's rule says to discount them at $k_D = 7\%$. Their present value is

$$
\mathrm{PVTS} = \sum_{t=1}^{10}\frac{\tau k_D D_{t-1}}{(1.07)^t} = 178.59 .
$$

The all-equity value is 3,809.70, so

$$
\mathrm{APV} = 3{,}809.70 + 178.59 = 3{,}988.28 .
$$

(The two terms are rounded. Unrounded they are 3,809.696 and 178.585, which add to 3,988.281.)

Compare: WACC value 3,999.43, APV value 3,988.28. The difference is **11.15**, 0.28% of the value. The NPV at the price of 3,700 is +299.43 by WACC and +288.28 by APV. For all practical purposes they agree.

Why do they agree here? Not because the loan matches the 30% policy. Its debt ratio starts at 37.6% of value and falls to 6.0%, averaging only 22% over the ten years. The 30% policy would borrow about 1,200 at the start, rise slightly to 1,215 and then fall to 752 at the start of year 10. So the loan is larger than that for the first two years and smaller after that. If both were discounted at $k_A$, the loan's shields would be worth 161.42, well short of the 189.7 that the WACC credits. Most of the gap is closed by the discount rate. The loan's shields are fixed by contract, so they are discounted at 7% rather than 10.1%, and that lifts their value to 178.59. So we have less debt, but safer shields, and the two effects nearly offset. The 11.15 that remains is the gap. If you discounted the shields at $k_A$ instead of $k_D$, PVTS would be 161.42 and the APV 3,971.12: a 17-point swing from the discount-rate choice alone, larger than the 11-point gap between the methods.

### Raise the leverage and they split

Now suppose the purchase is financed much more heavily: a loan of 2,800 repaid at 280 a year, a leveraged, buyout-style structure. The shields are 78.4 in year 1 and fall by 7.84 a year to 7.84 in year 10. Discounted at 7%, $\mathrm{PVTS} = 333.36$, and

$$
\mathrm{APV} = 3{,}809.70 + 333.36 = 4{,}143.06 .
$$

The WACC value has not moved, because the WACC formula only knows the 30% target. It still says 3,999.43. The WACC understates the value by 143.62, 3.6% of the WACC value, and the NPV at the price is +443.06 by APV against +299.43 by WACC. The sign of the decision does not change, but the amount of value that financing creates is nearly twice what WACC reports.

The reason is plain from Figure 10.2. The debt ratio of the 2,800 loan starts at 67.6% of value and falls to 11.2%; the ratio of the 1,500 loan starts at 37.6% and falls to 6.0%. A WACC computed at 30% describes neither path.

<!-- visual:f10-2 -->

The upper panel shows the two debt ratios year by year against the constant 30% the WACC assumes. The lower panel shows the discount rate each path implies. Notice that the heavy-debt path starts well below 9.26% and ends above it, while the moderate path stays close to the line for most of the horizon.

### A WACC for each year: the general formula

The lectures say that, for non-constant debt ratios, one "could use different WACC for each year (see appendix) but this is heavy and defeats the purpose". We can make that precise and it is instructive. Let $V_{t-1}$ be the levered value, $U_{t-1}$ the value of the unlevered cash flows (all discounted at $k_A$) and $S_{t-1}$ the value of the shields (discounted at $k_D$), so $V = U + S$. Define the *implied WACC* $w_t$ by $V_{t-1}(1 + w_t) = V_t + \mathrm{FCF}_t$: it is the single-period return that reproduces the APV values.

> **Theorem 10.2 (the implied yearly WACC)**
>
> If the unlevered cash flows are discounted at $k_A$ and the tax shields at $k_D$, the implied WACC for year $t$ is $w_t = \dfrac{k_A\,U_{t-1} + k_D\,S_{t-1} - \mathrm{TS}_t}{V_{t-1}}$.

**Proof.** The unlevered value satisfies $(1 + k_A)U_{t-1} = U_t + \mathrm{FCF}_t$, and the shield value satisfies $(1 + k_D)S_{t-1} = S_t + \mathrm{TS}_t$. Add the two equations: $(1 + k_A)U_{t-1} + (1 + k_D)S_{t-1} = V_t + \mathrm{FCF}_t + \mathrm{TS}_t$. The right side is $V_{t-1}(1 + w_t) + \mathrm{TS}_t$ by the definition of $w_t$. So $V_{t-1}(1 + w_t) = (1+k_A)U_{t-1} + (1+k_D)S_{t-1} - \mathrm{TS}_t = V_{t-1} + k_A U_{t-1} + k_D S_{t-1} - \mathrm{TS}_t$, and dividing by $V_{t-1}$ gives the formula. ∎

Check with year 1 of the 1,500 loan: $U_0 = 3{,}809.70$, $S_0 = 178.59$, $\mathrm{TS}_1 = 42$, $V_0 = 3{,}988.28$. Then $w_1 = (0.101 \times 3{,}809.70 + 0.07 \times 178.59 - 42)/3{,}988.28 = (384.78 + 12.50 - 42)/3{,}988.28 = 355.28/3{,}988.28 = 8.91\%$. The implied WACC rises through the years, 8.91%, 9.05%, 9.17%, 9.28%, 9.39%, 9.48%, 9.57%, 9.67%, 9.79% and 9.93%, because the shield, a falling share of value, lowers the rate by less and less. Discounting the FCFs one year at a time at *those* rates gives back exactly 3,988.28. For the 2,800 loan the implied WACC runs from 7.96% to 9.78%.

Equity tells the same story, but take care with the formula. The rule $k_E = k_A + (D/E)(k_A - k_D)$ from Section 10.2 assumes that the shields are discounted at $k_A$. Here they are discounted at $k_D$, so we need the version that fits. It comes from the same balance of returns. On the asset side, $U$ earns $k_A$ and $S$ earns $k_D$. On the claims side, $D$ earns $k_D$ and $E$ earns $k_E$. Since $U + S = D + E$, we get $k_A U + k_D S = k_D D + k_E E$. Substitute $U = D + E - S$: $k_E E = k_A(D + E - S) + k_D S - k_D D = k_A E + (k_A - k_D)(D - S)$. Divide by $E$:

$$
k_E = k_A + \frac{D - S}{E}\,(k_A - k_D) .
$$

The shield value $S$ is subtracted because the safe shield offsets part of the debt's claim on the risky assets. In the 2,800 structure at date 0, $D = 2{,}800$, $S = 333.36$ and $E = 4{,}143.06 - 2{,}800 = 1{,}343.06$. So $(D - S)/E = 2{,}466.64/1{,}343.06 = 1.837$ and $k_E = 10.1\% + 1.837 \times 3.1\% = 15.79\%$. At the start of year 10 it is 10.48%: the equity is a risky claim early and a nearly safe one at the end. (Check: $\tfrac{D}{V}k_D(1-\tau) + \tfrac{E}{V}k_E = 0.676 \times 4.2\% + 0.324 \times 15.79\% = 7.96\%$, which is the implied WACC for year 1.) A single $k_E$ of 11.43% would be too low for the first years and too high for the last.

> **Key idea: WACC and APV**
>
> They are the same valuation under the same assumptions. A single WACC is correct only if the debt ratio is constant at the value used to compute it. When the debt follows a schedule, APV states the assumption in the open (a debt path and a discount rate for the shields) and gives the answer in one pass; WACC needs a new rate for every year.

The interactive below lets you move the initial loan and watch the two valuations separate.

<!-- visual:i10-1 -->

Start at the default, a loan of 1,500, where the readouts reproduce the numbers above. Slide the loan to 0 and the APV falls to the all-equity value, 3,809.70, while the WACC value stays at 3,999.43: the WACC *insists* on a 30% policy that the loan does not follow. Then set the loan to about 1,594 and look at the gap; it vanishes, because that loan's shields happen to be worth exactly what the 30% WACC credits. Raise the loan to 2,800 and see the WACC value fall 143.6 short. Finally raise the target debt ratio until the WACC value catches up with the APV (it takes a target of about 51%): the single rate can be made to work, but only by choosing the ratio after seeing the answer.

## 10.7 Extending APV

The reason the course calls APV "the way to go" for complicated cases is flexibility: any financing side effect becomes one more term,

$$
\mathrm{APV} = \mathrm{NPV}(\text{all-equity}) + \mathrm{PV}(\text{tax shield}) + \mathrm{PV}(\text{other effects}) .
$$

WACC, by contrast, can only change the discount rate, and the lecture lists what it handles badly: risky debt, hybrid securities such as convertibles, costs of financial distress, non-constant debt ratios and personal taxes. A term in APV can be dated, estimated and challenged on its own; an adjustment to a rate is invisible.

### Example: a subsidized loan

The lecture's example of an "other effect" is an interest-rate subsidy, valued as the present value of the interest savings. Suppose a development authority offers Harlow a five-year loan of 5,000 at 4%, bullet repayment (all principal at the end), when the market rate for such a loan is 7%. The tax rate is 40%.

The value of the loan to the borrower is the cash received minus the present value of what is repaid, with each repayment discounted at the *market* rate $k_D = 7\%$ (the rate that fits the risk of the promised payments). The annual interest is $0.04 \times 5{,}000 = 200$, and after tax it costs $200 \times 0.6 = 120$. With the five-year annuity factor at 7% of 4.1002:

$$
\mathrm{NPV}(\text{loan}) = 5{,}000 - 120 \times 4.1002 - \frac{5{,}000}{1.07^5} = 5{,}000 - 492.02 - 3{,}564.93 = 943.05 .
$$

This number splits into interpretable parts. The pre-tax interest saved is $(0.07 - 0.04)\times 5{,}000 = 150$ a year, worth $150 \times 4.1002 = 615.03$: that is the lecture's "present value of interest savings". The tax shield on the interest Harlow actually pays is $0.4 \times 200 = 80$ a year, worth $80 \times 4.1002 = 328.02$. The sum is 943.05. Equivalently: a market-rate loan of the same size has an NPV equal to the shield on 350 of interest, $0.4 \times 350 \times 4.1002 = 574.03$, and the subsidy adds the after-tax saving, $150 \times 0.6 \times 4.1002 = 369.02$ (the government's gift is itself taxed, because Harlow deducts less interest). The two decompositions agree: $574.03 + 369.02 = 615.03 + 328.02 = 943.05$. A full APV would add this 943.05 to the project's all-equity value, in place of the ordinary tax-shield term for this loan.

### Risky debt, distress and varying debt

Three other extensions follow the same pattern.

- **Risky debt.** If the lender might not be paid in full, the expected return on debt $k_D$ is below the promised yield, and the shield may be lost in the states of the world where the firm has no taxable income. APV handles it by discounting the shield at a rate that reflects its risk (between $k_D$ and $k_A$) and by using the *expected* shield.
- **Costs of financial distress.** Chapter 3 showed that the shield is not free: more debt raises the probability of distress. Add a negative term, $-\mathrm{PV}(\text{expected distress costs})$. In our 2,800 loan the *extra* shield over the 1,500 loan is $333.36 - 178.59 = 154.77$. If the added leverage raised expected distress costs by a present value of 100, two thirds of that gain would be gone; at 155 it would vanish. The point is not that these numbers are real. It is that the trade-off is visible in the APV and invisible inside a WACC.
- **Debt that changes over time.** Leveraged buyouts (LBOs) are the extreme case. An LBO is a going-private purchase financed largely with debt, with debt-to-equity ratios of 10 not unusual, and the debt is repaid fast as cash flows pay it down. The lecture says directly that for "complex, changing or highly leveraged capital structure (e.g., LBO), APV is much better". For such a deal you forecast the debt schedule from the repayment terms or from a financial forecast, compute $\tau k_D D_{t-1}$ year by year, and discount at a rate between $k_D$ and $k_A$.

For the 2,800 loan above, which has an LBO's shape, the choice of rate matters: $\mathrm{PVTS}$ is 333.36 at $k_D$ and 301.32 at $k_A$, a range of 32, with the truth, for a schedule Harlow can modify if it wishes, in between. The lecture also gives the honest caveat: "Almost nobody uses" APV. That is a fact about practice, not about validity. Its advantage is that it never contaminates the valuation of the assets with a guess about the liabilities.

<!-- visual:f10-3 -->

Figure 10.4 shows the value stack for four financing structures. The base is the same in all four: 3,809.7, what the plant is worth with no debt. On top, the tax shield grows with the debt; the fourth bar subtracts a hypothetical distress cost of 100 from the heavy-debt case. Notice how small the financing layer is next to the operating value, even at its largest: 8% of the total.

## 10.8 The CEO's decision: sensitivity and a recommendation

Question 6 asks for a decision with reasons, not a number. A good valuation memo has a fixed shape: the recommendation first, then the value, the assumptions that carry it, the risks and what would change your mind. The numbers for it come from asking how far each assumption can move before the answer flips.

The base case says the plant is worth 3,999.4 (WACC) or 3,988.3 (APV with the 1,500 loan) against a price of 3,700. Now stress it, one assumption at a time, using the WACC value and a price of 3,700.

| Change from the base case | Plant value | NPV at price 3,700 |
|---|---|---|
| None (base case) | 3,999.4 | +299.4 |
| Discount rate 1 point lower (8.26%) | 4,242.9 | +542.9 |
| Discount rate 1 point higher (10.26%) | 3,775.0 | +75.0 |
| EBIT 10% lower in every year | 3,516.9 | -183.1 |
| EBIT flat at 1,000 for all ten years | 2,981.2 | -718.8 |
| Working capital not recovered at shutdown | 3,108.9 | -591.1 |

Each row is an ordinary recalculation of Section 10.4's table. The EBIT row, for instance, multiplies every EBIT entry by 0.9, so after-tax EBIT falls by $0.1 \times 0.6 \times 1{,}000 = 60$ in year 1 and by 84 a year from year 5 on, with nothing else changed. The value falls by 482.5, and since value is a linear function of the EBIT multiplier, the break-even shortfall is $299.4/48.25 = 6.2\%$.

What the table tells a chief executive:

- The decision is **fragile**. An error of 6% in operating profit, or of about 1.35 points in the discount rate, erases the margin. A price within 8% of value is a thin cushion for a forecast ten years long.
- Working capital recovery is **not a detail**. The year-10 release of 2,158.9 is worth 890.5 in present value, 22% of the plant's value and nearly three times the NPV. An acquisition decision should not rest on an assumption nobody has checked. Can the inventory and receivables really be liquidated at book value in a shutdown?
- The financing choice does not decide it. The WACC and APV values differ by 11, and even at the heavy-debt structure the NPV only rises to 443.

A defensible recommendation: do not approve the plant alone at 3,700 on this evidence; approve the *package* with the laminate investment, whose NPV of 437.1 raises the combined NPV to 736.5 (and to 254.0 even if EBIT is 10% lower, since the laminate's savings are separate), or approve the plant after negotiating the price down to about 3,500, where the 10%-EBIT-shortfall case is still marginally positive (+16.9). Say what would change your mind: evidence that post-forecast EBIT will in fact grow, or that the working capital is recoverable.

> **Worked example 10.3: the memo's break-even statements**
>
> At price 3,700 the base case NPV is +299.43. The break-even discount rate is 10.61%, the rate at which the value of the ten cash flows falls to 3,700. The break-even EBIT shortfall is 6.2%. At a price of 3,500, the break-even shortfall rises to $(3{,}999.43 - 3{,}500)/482.51 \times 10\% = 10.35\%$, so a 10% shortfall leaves the NPV at $+16.9$.

The choice of recommendation is a judgment and the numbers do not make it for you. What they do is show which judgment you are making.

## 10.9 Diamond: a modernization, and a draft analysis with mistakes

### The assignment, and the stand-in

The Diamond assignment is about a *corrected* analysis. An analyst, Frank Greystock, has produced a DCF analysis for a proposed modernization of a production line; his superior, plant manager Lucy Morris, must decide what to change, who to answer and whether to keep promoting the project. The retained material contains the three questions but not the case text, so we cannot say what Greystock's analysis contained, and we do not pretend to. We build a stand-in with the five kinds of flaw that DCF drafts typically contain and correct each one. The facts below are the author's.

- The modernization costs 10,000 at date 0, has an eight-year life, is depreciated straight-line (1,250 a year) and has no salvage value.
- It saves operating costs of 2,800 before tax in year 1. The savings are in wages and energy, which rise with inflation of 3% a year.
- It needs 500 of extra spare-parts inventory at date 0, recovered at the end of year 8.
- Tax rate 40%. The project is as risky as Diamond's existing operations, so the company's nominal WACC of 10% is the discount rate.
- Facts that surround the project: a feasibility study costing 300 has already been paid; the plant would carry an allocation of 250 a year of head-office overhead; and management plans to fund the project from a 6,000 bank loan at 8%.

The analyst's draft (stand-in) does five things:

1. It charges the 300 feasibility study as a cost at date 0.
2. It deducts interest of $0.08 \times 6{,}000 = 480$ a year, while also discounting at the WACC.
3. It deducts the 250 of allocated overhead each year.
4. It holds the savings flat at 2,800, in nominal terms, while discounting at a nominal rate that includes 3% inflation.
5. It omits the working capital.

The draft's annual cash flow is $(2{,}800 - 480 - 250 - 1{,}250)\times 0.6 + 1{,}250 = 820 \times 0.6 + 1{,}250 = 1{,}742$ for each of the eight years, and with the 8-year annuity factor at 10% of 5.3349 the present value is 9,293.4. The initial outlay in the draft is $10{,}000 + 300 = 10{,}300$. So the draft says

$$
\mathrm{NPV}_{\text{draft}} = -10{,}300 + 1{,}742 \times 5.3349 = -1{,}006.6 ,
$$

reject. Here is why each step is wrong, and what happens when it is repaired.

### The five repairs

**1. The sunk cost.** The 300 is spent whether or not the project proceeds. The test is the incremental one of Section 10.4: compare the firm's cash with and without the project. Both worlds contain the 300 outflow, so it cancels. Removing it raises the NPV by 300 to $-706.6$.

**2. Interest in the cash flows.** Free cash flow is the cash available to all capital providers; interest is a payment *to* one of them. The cost of the debt is already in the 10% discount rate (a WACC includes it), so deducting interest as well counts the cost of debt twice. The after-tax effect is $480 \times 0.6 = 288$ a year, which over eight years is worth $288 \times 5.3349 = 1{,}536.5$. Removing it brings the NPV to $+829.9$. If management wants the financing effect visible, the correct place is a separate APV term (the tax shield on that loan), not the cash flows.

**3. Allocated overhead.** Head-office overhead that exists with or without the project is not incremental. The allocation changes who is charged, not what the company pays. Only overhead that actually *increases* because of the project belongs. Removing 250 a year, after tax $250 \times 0.6 = 150$ a year, adds $150 \times 5.3349 = 800.2$, so the NPV becomes $+1{,}630.1$.

**4. Inflation.** The rule from Chapter 8 is consistency: nominal cash flows with nominal rates. A 10% rate includes inflation expectations. If the savings are in wages and energy, they rise with prices, and holding them flat in the numerator understates them. With savings growing 3% a year, year $t$ pre-tax savings are $2{,}800 \times 1.03^{t-1}$: 2,800, 2,884, 2,970.5 and so on. The after-tax cash flow is $(\text{savings} - 1{,}250)\times 0.6 + 1{,}250$ (depreciation stays at 1,250, since it is fixed in nominal terms by the tax code and does not inflate). This adds 854.3, taking the NPV to $+2{,}484.5$.

**5. Working capital.** The 500 of extra inventory is cash that must be put in at date 0 and is recovered at year 8. Its present value is $-500 + 500/1.10^{8} = -500 + 233.3 = -266.7$. The NPV becomes $+2{,}217.7$.

The corrected cash flows are 2,180.0, 2,230.4, 2,282.3, 2,335.8, 2,390.9, 2,447.6, 2,506.0 and 3,066.2 (the last includes the 500 recovery), against an outlay of 10,500 (the 10,000 plus the 500 inventory). The NPV is **+2,217.7**. The internal rate of return is 15.30%.

> **Worked example 10.4: the conclusion flips**
>
> Draft: $-1{,}006.6$ (reject). After repair 1: $-706.6$. After repair 2: $+829.9$. After repair 3: $+1{,}630.1$. After repair 4: $+2{,}484.5$. After repair 5: $+2{,}217.7$. The sum of the repairs is $3{,}224.3$. Four of the five repairs *raise* the value and the fifth lowers it, so correcting an analysis is not the same as making it more conservative: it is making it right.

Figure 10.5 draws the walk from the draft to the corrected NPV, and the interactive below lets you switch each flaw on and off.

<!-- visual:f10-4 -->

Read the bars from left to right. The first bar is the draft, below zero. Each following bar is one repair; the green bars raise the NPV, the red one (working capital) lowers it. The last bar is the corrected NPV. Notice that the interest correction is the largest single item: a double-counted cost of debt is the most expensive mistake in this draft.

<!-- visual:i10-2 -->

The defaults reproduce the corrected analysis, +2,217.7. Press the "Analyst's draft" preset and the NPV drops to $-1{,}006.6$. Then turn the repairs on one at a time, in any order; the final value is the same whichever order you use, because each flaw is an additive term in the cash flows. Next, slide the year-1 saving down: the NPV reaches zero at a saving of 2,167.5, 22.6% below the forecast, and the discount rate at which the NPV is zero is the IRR of 15.30%.

### Question 2: the company's capital-budgeting scheme

The assignment also asks how the company evaluates proposals and how good the scheme is. The company's scheme is described in the case text, which we do not hold, so we cannot describe it. What we can do is state the questions to put to any scheme, and run one test.

A scheme is sound if it (1) measures incremental after-tax cash flows, (2) discounts them for time, (3) uses a rate that matches the project's risk rather than a single hurdle for all projects, (4) treats inflation consistently and (5) does not make the decision hostage to a rule of thumb. Rule-of-thumb criteria are the usual weak point. Payback is a good example. The corrected modernization recovers its outlay after 4.62 years: after four years the cumulative cash flow is still $-1{,}471.5$, and year 5 brings $2{,}390.9$, so payback is $4 + 1{,}471.5/2{,}390.9 = 4.62$. A company with a four-year payback cutoff rejects a project with an NPV of 2,217.7 and an IRR of 15.3%. The rule ignores everything after the cutoff, and it ignores the time value of money before it. (Discounted at 10%, the payback is 6.39 years.) Chapter 8 discusses why NPV is the safer tool.

### The four audiences

The assignment lists four people to whom the plant manager must be ready to speak: the Transport Division, the Director of Sales, her assistant plant manager and an analyst from the Treasury staff. The retained sheet does not say what each would object to, and the following is the author's reading of how the corrections would meet each kind of reader (Beyond the course; not case facts). We do not know what the four named parties object to, so the answer is organized by objection rather than by person: each bullet below is a kind of objection that any of them might raise.

- *A treasury analyst* will ask why the loan's interest is missing. The answer is Section 10.9's repair 2: the cost of debt is in the discount rate, and the tax shield of the specific loan can be valued as a separate APV term.
- *An operating manager* who sees an overhead charge removed will ask whether the project is being flattered. The answer is the incremental test: overhead that does not change is not a project cost, and anything that really does change should be included.
- *Anyone who spent money on the feasibility study* will feel it was wasted. It was spent either way; it is sunk and not part of the decision.
- *A finance reader* who sees growing savings will ask whether the discount rate is nominal. It is, and that is the consistency rule.

### Question 3: continue to promote?

Yes, with the right framing. The corrected NPV is +2,217.7 and the IRR is 15.3% against a 10% hurdle; the first-year saving can fall 22.6% before the NPV is zero; and the NPV stays positive at 14% (+485.2) and is +1,302.1 at 12%. Against that: the savings forecast carries the project, and the case for it rests on the correction, not on anything new about the plant. The right way to promote the project is to present the corrected analysis with its sensitivities, not the draft.

## 10.10 Exercises

1. **(Concept)** State exactly the conditions under which the WACC valuation and the APV valuation of a project are identical. For a leveraged buyout whose debt is repaid on a schedule, which method would you use and why? What does the simple WACC method assume that the schedule violates?
2. **(Computation)** Three comparable firms have equity beta and debt-to-equity ratio: (1.20, 0.40), (0.90, 0.10) and (1.50, 1.50). The risk-free rate is 4%, the market risk premium is 5%, the debt beta is 0.2 (so $k_D = 5\%$) and the tax rate is 40%. Unlever each beta using $\beta_A = (D/V)\beta_D + (E/V)\beta_E$, average the three and round the result to two decimals, find $k_A$, then the cost of equity and the WACC for a target $D/V$ of 25%, and check the WACC with $k_A - \tau k_D d$.
3. **(Computation)** In a year a plant has EBIT of 900, depreciation of 400, capital expenditure of 500 and an increase in net working capital of 80, with a tax rate of 35%. Compute its free cash flow. Then compute the cash flow an analyst would get by also subtracting 100 of pre-tax interest, and say by how much it is wrong and why.
4. **(Proof)** A project's free cash flow is a perpetuity $F$ a year. The firm borrows a fixed amount $D$ forever at $k_D$ and the shields are discounted at $k_D$. (a) Show that $V_L = F/k_A + \tau D$. (b) Show that the discount rate that gives $V_L$ from $F$ is $F/V_L = k_A(1 - \tau D/V_L)$. (c) Evaluate for $F = 100$, $k_A = 10\%$, $D = 300$, $\tau = 40\%$.
5. **(Computation)** A firm will keep a permanent debt of 2,000 at $k_D = 6\%$, tax rate 30%, $k_A = 10\%$. The all-equity value of the project is 8,000. (a) Value the tax shield and the APV when the debt level is fixed in advance. (b) Value it again discounting the shield at $k_A$. (c) Which is appropriate for the stated policy, and what policy would justify the other?
6. **(Computation)** A three-year project has free cash flows $-2{,}000$, $+800$, $+900$, $+1{,}000$ at dates 0 to 3, $k_A = 10\%$. It is financed with debt of 1,000 at date 0, 700 at date 1, 400 at date 2 and 0 at date 3 at $k_D = 6\%$ and $\tau = 30\%$ (contractual schedule). Find the all-equity NPV, the PVTS and the APV. How much would the APV change if the shields were discounted at $k_A$?
7. **(Computation)** A government agency lends 2,000 for three years, bullet repayment, at 3%, when the market rate for the same loan is 6%. The tax rate is 30%. Find the NPV of the loan to the borrower and split it into the pre-tax subsidy and the tax shield on the interest paid.
8. **(Concept)** A modernization proposal is being evaluated. Say whether each item belongs in the incremental free cash flows: (a) a 150 feasibility study already paid; (b) interest on the bank loan raised for the project; (c) 200 a year of head-office overhead allocated to the plant, which would be charged whether or not the project goes ahead; (d) 300 of extra inventory the project requires; (e) the depreciation tax shield; (f) sales that the new line takes away from the company's own existing product. Give a reason for each.
9. **(Application)** A modernization costs 3,000, has a five-year life, straight-line depreciation (600 a year), no salvage value, and saves 1,000 pre-tax in year 1, growing 2% a year. The tax rate is 40% and the nominal discount rate 9%. (a) Compute the correct NPV. (b) A draft analysis charges an already-spent 150 study, deducts 100 of pre-tax interest each year and keeps savings flat at 1,000. Compute its NPV.
10. **(Application)** For the project of Exercise 9, compute the payback period and the discounted payback period. What does a three-year payback rule decide, and what does NPV decide?
11. **(Application)** For the project of Exercise 9 (correct version) find the year-1 saving at which the NPV is zero, and by what percentage it is below 1,000.
12. **(Application)** In Section 10.4's plant, the working capital of 2,158.9 is not recovered at shutdown. By how much does the NPV change, and what is the new NPV at the price of 3,700?
13. **(Derivation)** For the Dixon loan of 1,500, use Theorem 10.2 to find the implied WACC for year 10. The needed values are: $\mathrm{FCF}_{10} = 2{,}739.0$, $k_A = 10.1\%$, $k_D = 7\%$, $\mathrm{TS}_{10} = 4.2$ and the value at the start of year 10 is the present value of the last year's cash flow (discounted at $k_A$) plus that of its shield (discounted at $k_D$). Check it by computing the one-year return $(V_{10} + \mathrm{FCF}_{10})/V_9 - 1$ directly.
14. **(Proof and computation)** A project's unlevered cash flow is 100 in year 1 and grows 3% a year forever; $k_A = 9\%$, $k_D = 6\%$, $\tau = 30\%$, and the firm holds $D/V = 40\%$. (a) Compute the value with WACC. (b) Compute it with APV, with $\mathrm{PVTS}$ of a growing perpetuity discounted at $k_A$, and show that $\mathrm{PVTS} = \tau k_D d\,V_0/(k_A - g)$, where $g = 3\%$. Show that the two agree.
15. **(Concept)** True or false, with a reason: (a) The WACC method gives a higher value than APV whenever debt is used. (b) The tax shield of a loan that is repaid on a fixed schedule should be discounted at $k_A$. (c) If a loan carries a below-market rate, the benefit belongs in the project's cash flows. (d) Subtracting interest in the cash flows and discounting at WACC is a harmless conservative choice.
16. **(Application)** For the laminate investment of Section 10.5 (cost 800, depreciation 160 a year for five years, benefits for ten years, WACC 9.26%), find the break-even annual pre-tax cash saving at which the NPV is zero. By how much does the saving of 260 exceed it, as a percentage?

### Solutions

> **Solution 10.1**
>
> They are identical when the debt ratio $D/V$ is held constant at the value used to compute the WACC, the shields are discounted at $k_A$ and the same $k_A$, $k_D$ and tax rate are used in both (Theorem 10.1).
>
> For an LBO, use APV. The debt is repaid, so $D/V$ falls steadily from a very high value to a low one; a single WACC computed at one ratio assumes it is constant. APV takes the actual debt schedule, computes the shield each year and discounts at a rate between $k_D$ and $k_A$, and it can add other effects (distress costs, subsidies) as separate terms. The lecture's advice is the same: APV is much better for complex, changing or highly leveraged capital structures.

> **Solution 10.2**
>
> Unlevered betas, $\beta_D = 0.2$:
>
> - Firm 1: $D/E = 0.4$, so $E/V = 1/1.4 = 0.7143$, $D/V = 0.2857$. $\beta_A = 0.7143 \times 1.20 + 0.2857 \times 0.2 = 0.8571 + 0.0571 = 0.9143$.
> - Firm 2: $D/E = 0.1$, $E/V = 0.9091$, $D/V = 0.0909$. $\beta_A = 0.9091 \times 0.90 + 0.0909 \times 0.2 = 0.8182 + 0.0182 = 0.8364$.
> - Firm 3: $D/E = 1.5$, $E/V = 0.4$, $D/V = 0.6$. $\beta_A = 0.4 \times 1.50 + 0.6 \times 0.2 = 0.60 + 0.12 = 0.72$.
>
> Average: $(0.9143 + 0.8364 + 0.72)/3 = 0.8236$, rounded to 0.82. Then $k_A = 4\% + 0.82 \times 5\% = 8.10\%$.
>
> With $D/V = 25\%$, $D/E = 1/3$, so $k_E = 8.10\% + \tfrac13(8.10\% - 5\%) = 8.10\% + 1.033\% = 9.133\%$. The WACC is $0.75 \times 9.133\% + 0.25 \times 5\% \times 0.6 = 6.85\% + 0.75\% = 7.60\%$.
>
> Check: $k_A - \tau k_D d = 8.10\% - 0.4 \times 5\% \times 0.25 = 8.10\% - 0.50\% = 7.60\%$. ✓.

> **Solution 10.3**
>
> $\mathrm{FCF} = 900 \times 0.65 + 400 - 500 - 80 = 585 + 400 - 500 - 80 = 405$.
>
> Subtracting 100 of interest before tax gives $(900 - 100)\times 0.65 + 400 - 500 - 80 = 520 + 400 - 580 = 340$. It is wrong by $100 \times 0.65 = 65$ (interest after the tax saving). The reason: free cash flow is the cash flow to all capital providers, and interest is a payment to one of them. Its cost is already in the discount rate.

> **Solution 10.4**
>
> (a) The unlevered value of a perpetuity is $F/k_A$. The debt is fixed forever, so the yearly shield $\tau k_D D$ is as safe as the debt and is a perpetuity discounted at $k_D$, worth $\tau k_D D/k_D = \tau D$. So $V_L = F/k_A + \tau D$.
>
> (b) The rate that turns $F$ into $V_L$ is $F/V_L$. Since $F = k_A V_U$ where $V_U = F/k_A$, and $V_U = V_L - \tau D$, we get $F/V_L = k_A (V_L - \tau D)/V_L = k_A(1 - \tau D/V_L)$.
>
> (c) $V_U = 100/0.10 = 1{,}000$. $V_L = 1{,}000 + 0.4 \times 300 = 1{,}120$. The rate is $100/1{,}120 = 8.929\%$. By the formula, $0.10 \times (1 - 0.4 \times 300/1{,}120) = 0.10 \times (1 - 0.10714) = 8.929\%$. ✓. This is the single WACC that works for *this* debt policy; it depends on $V_L$ itself, so it changes if the amount of debt does.

> **Solution 10.5**
>
> (a) The shield is $0.3 \times 0.06 \times 2{,}000 = 36$ a year forever. Discounted at $k_D$: $36/0.06 = 600 = \tau D$. APV $= 8{,}000 + 600 = 8{,}600$.
>
> (b) Discounted at $k_A$: $36/0.10 = 360$. APV $= 8{,}360$.
>
> (c) A fixed amount of debt that will never change, with a firm that is expected to keep its tax liability, makes the shield as safe as the interest payments, so (a), 8,600, is appropriate. Discounting at $k_A$ would be appropriate if the firm adjusted the debt to keep a constant fraction of a risky project value, because then the shield rises and falls with the value.

> **Solution 10.6**
>
> All-equity NPV: $-2{,}000 + 800/1.1 + 900/1.21 + 1{,}000/1.331 = -2{,}000 + 727.27 + 743.80 + 751.31 = 222.39$.
>
> The shields are $0.3 \times 0.06 \times D_{t-1}$: year 1, $0.018 \times 1{,}000 = 18$; year 2, $0.018 \times 700 = 12.6$; year 3, $0.018 \times 400 = 7.2$. At 6%: $18/1.06 + 12.6/1.1236 + 7.2/1.191016 = 16.98 + 11.21 + 6.05 = 34.24$.
>
> APV $= 222.39 + 34.24 = 256.63$.
>
> At 10%, the shields are worth $18/1.1 + 12.6/1.21 + 7.2/1.331 = 16.36 + 10.41 + 5.41 = 32.19$, so the APV would be 254.58, lower by 2.05.

> **Solution 10.7**
>
> The annual interest is $0.03 \times 2{,}000 = 60$, and after tax $60 \times 0.7 = 42$. The three-year annuity factor at 6% is $1/1.06 + 1/1.1236 + 1/1.191016 = 2.6730$. The NPV is
>
> $2{,}000 - 42 \times 2.6730 - 2{,}000/1.191016 = 2{,}000 - 112.27 - 1{,}679.24 = 208.49$.
>
> The pre-tax subsidy is $(0.06 - 0.03) \times 2{,}000 = 60$ a year, worth $60 \times 2.6730 = 160.38$. The tax shield on the interest actually paid is $0.3 \times 60 = 18$ a year, worth $18 \times 2.6730 = 48.11$. Sum: $208.49$. ✓.

> **Solution 10.8**
>
> (a) No: sunk; the cash is gone whichever way the decision goes. (b) No: financing cost, already in the discount rate (or a separate APV term); including it double counts. (c) No: allocated, unchanged by the decision, so not incremental. If some part of overhead really rises because of the project, that part is in. (d) Yes: working capital is cash tied up, an outflow at the start and normally recovered at the end. (e) Yes, but as a tax effect: depreciation is not a cash flow, but it reduces taxes by $\tau\,\mathrm{Dep}$, and the formula $\mathrm{EBIT}(1-\tau) + \mathrm{Dep}$ includes it. (f) Yes, as a lost cash flow (an indirect cost): the firm's total cash with the project is lower by the profit that moves from the old product to the new line.

> **Solution 10.9**
>
> (a) Savings: 1,000, 1,020, 1,040.4, 1,061.208, 1,082.432. Cash flow $= (\text{savings} - 600)\times 0.6 + 600$: 840.0, 852.0, 864.24, 876.72, 889.46. At 9%, the present values are 770.64, 717.11, 667.35, 621.09 and 578.09 (using the factors 0.917431, 0.841680, 0.772183, 0.708425, 0.649931), which sum to 3,354.29. NPV $= 3{,}354.29 - 3{,}000 = +354.29$.
>
> (b) The draft's yearly flow is $(1{,}000 - 100 - 600)\times 0.6 + 600 = 780$. With the five-year annuity factor 3.889651, the present value is 3,033.93. The outlay is 3,150. NPV $= -116.07$. The draft rejects a project worth +354.29.

> **Solution 10.10**
>
> Undiscounted cumulative cash flow after years 1 to 5: $-2{,}160.0$, $-1{,}308.0$, $-443.76$, $+432.96$, $+1{,}322.42$. Payback $= 3 + 443.76/876.72 = 3.51$ years.
>
> Discounted cumulative flows (using the present values of Solution 10.9): $-2{,}229.36$, $-1{,}512.25$, $-844.90$, $-223.80$, $+354.29$. Discounted payback $= 4 + 223.80/578.09 = 4.39$ years.
>
> A three-year payback rule rejects the project, since 3.51 exceeds 3. NPV is +354.29 and accepts. The rule ignores the cash flows of years 4 and 5, which carry all of the value.

> **Solution 10.11**
>
> NPV is linear in the year-1 saving $s$: after-tax cash flow in year $t$ is $0.6\,s\,1.02^{t-1} + 0.4 \times 600$. So $\mathrm{NPV}(s) = 0.6\,s\,S + 240 \times 3.889651 - 3{,}000$, where $S = \sum_{t=1}^{5} 1.02^{t-1}/1.09^t = 4.0346$. Setting it to zero: $s = (3{,}000 - 933.52)/(0.6 \times 4.0346) = 2{,}066.48/2.42076 = 853.65$.
>
> This is 14.6% below the forecast of 1,000: the saving can fall by about one seventh before the project stops creating value.

> **Solution 10.12**
>
> The release is the amount 2,158.9 received at date 10. At 9.26%, $2{,}158.9/1.0926^{10} = 2{,}158.9/2.4244 = 890.5$. Without it the NPV falls by 890.5, from +299.4 to $-591.1$: the sign flips. (The assumption deserves checking before anyone relies on the positive NPV.)

> **Solution 10.13**
>
> At the start of year 10 the only remaining flows are $\mathrm{FCF}_{10} = 2{,}739.0$ and the shield $4.2$. So $U_9 = 2{,}739.0/1.101 = 2{,}487.7$, $S_9 = 4.2/1.07 = 3.925$ and $V_9 = 2{,}491.67$. Theorem 10.2:
>
> $w_{10} = (0.101 \times 2{,}487.7 + 0.07 \times 3.925 - 4.2)/2{,}491.67 = (251.26 + 0.275 - 4.2)/2{,}491.67 = 247.34/2{,}491.67 = 9.93\%$.
>
> Direct: $V_{10} = 0$ (the plant is closed), so $(0 + 2{,}739.0)/2{,}491.67 - 1 = 0.0993$. Both give 9.93%, which is close to $k_A = 10.1\%$ because by year 10 the debt is only 150 against a plant value of 2,491.67, a ratio of 6.0%.

> **Solution 10.14**
>
> (a) $\mathrm{WACC} = k_A - \tau k_D d = 9\% - 0.3 \times 6\% \times 0.4 = 9\% - 0.72\% = 8.28\%$. $V_0 = 100/(0.0828 - 0.03) = 100/0.0528 = 1{,}893.94$.
>
> (b) Unlevered value $= 100/(0.09 - 0.03) = 1{,}666.67$. The shield in year $t$ is $\tau k_D D_{t-1} = \tau k_D d\,V_{t-1}$. Since value grows at 3%, $V_{t-1} = V_0 \times 1.03^{t-1}$, so the shield in year 1 is $\tau k_D d\,V_0 = 0.3 \times 0.06 \times 0.4 \times V_0 = 0.0072\,V_0$, growing at 3%. Discounted at $k_A$ as a growing perpetuity: $\mathrm{PVTS} = 0.0072\,V_0/(0.09 - 0.03) = 0.12\,V_0$. Then $V_0 = 1{,}666.67 + 0.12\,V_0$, so $V_0 = 1{,}666.67/0.88 = 1{,}893.94$. ✓ Same as (a). (The agreement is Theorem 10.1 in a growth setting.)

> **Solution 10.15**
>
> (a) False. When $D/V$ is constant the two are equal; when it is not constant, WACC can be above or below APV (in Section 10.6 it was above for the 1,500 loan and below for the 2,800 loan).
>
> (b) False. A contractual repayment schedule makes the shield about as safe as the debt; discount at $k_D$, or at a rate between $k_D$ and $k_A$ if repayment is uncertain. $k_A$ is for shields that move with asset value (constant ratio).
>
> (c) False. A below-market rate is a financing side effect. It belongs in a separate APV term (the present value of the interest saving, Section 10.7), not in the operating cash flows, which would mix the quality of the asset with the generosity of the lender.
>
> (d) False. It is not conservative but wrong: the cost of debt is counted twice (once as a cash outflow and once in the discount rate), which can turn an acceptable project into a rejected one, as it did in Section 10.9 where the interest error alone was worth 1,536.5.

> **Solution 10.16**
>
> The after-tax cash flow is $0.6\,s + 0.4 \times 160 = 0.6\,s + 64$ in years 1 to 5 and $0.6\,s$ in years 6 to 10. The present value is $0.6\,s \times a_{10} + 64 \times a_5$, with $a_5 = 3.8636$ and $a_{10} = 6.3449$ (annuity factors at 9.26%). Setting the NPV to zero: $0.6\,s \times 6.3449 + 64 \times 3.8636 = 800$, so $3.8069\,s = 800 - 247.27 = 552.73$ and $s = 145.19$.
>
> The forecast saving of 260 exceeds the break-even by $(260 - 145.19)/145.19 = 79.1\%$: the laminate is a robust investment. A saving only 56% of the forecast would just break even.

## 10.11 Summary

Both cases rest on one discipline: forecast the incremental free cash flows with no financing in them, discount them at a rate that matches the project's *asset* risk and put the effects of financing in exactly one place. In Dixon-style acquisition valuation that meant estimating $k_A$ from comparable firms, computing the WACC component by component and projecting cash flows under stated rules for the years after the forecast. In Diamond-style analysis it meant repairing a draft: removing sunk costs, interest and unchanged overhead, making inflation consistent and adding working capital.

WACC and APV are the same valuation. Theorem 10.1 shows that they coincide exactly when the debt ratio is constant, shields are discounted at $k_A$ and the WACC is $k_A - \tau k_D d$. When debt follows a schedule, a single WACC is only an approximation, and Theorem 10.2 gives the yearly WACC that reproduces APV. APV extends naturally to subsidies, distress costs, risky debt and LBO debt schedules.

What to remember:

- FCF excludes interest; the cost of debt is in the discount rate or in an APV term, never both.
- $k_A$ comes from comparable firms' asset betas, not from the acquirer's own beta.
- WACC $= k_A - \tau k_D d$ under a constant debt ratio with shields discounted at $k_A$. A constant ratio is what makes one WACC exact; with a debt schedule, each year needs its own rate.
- Discount a contractual shield at $k_D$, a ratio-linked shield at $k_A$, a mixed one in between.
- A subsidized loan's value is the present value of the interest saved plus the shield on the interest paid.
- A decision memo states the recommendation, the break-even points and what evidence would change it. The base-case NPV alone is not a recommendation.
- Corrections can raise or lower value; the aim is to be right.

A limitation to keep in view: all cash flows, prices and discount-rate inputs in this chapter are stand-ins built by the author, chosen to illustrate the course's method on the structure of the assignments. They are not figures from the published cases.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003, Dirk Jenter: [course home page](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).
- Lecture slides on WACC and APV (Lectures 14 and 15 in the course schedule): Step 1 and Step 2 of APV, the extension of APV to other financing effects (the interest-rate subsidy example), the comparison of WACC and APV, and the appendix on the relation to the Modigliani and Miller theorem.
- Lecture appendix on WACC versus APV with changing leverage (a worked example in which the two methods give identical values when WACC is implemented year by year): used for the idea behind Theorem 10.2; the example's numbers are not reused.
- Lecture on leveraged buyouts in the capital-structure lectures: the description of an LBO as a going-private transaction financed with debt.
- Case 8, Dixon Corporation (assignment sheet): the six questions and the stated rules for the years after the forecast. The case text and exhibits (Kester, W. Carl, Dixon Corp.: The Collinsville Plant, Harvard Business School, 1999) are cited in the course reading list but are not in the retained materials; all numbers here are the author's.
- Case 9, Diamond Chemicals (A) (assignment sheet): the three questions. The case text (Bruner, Robert F., Diamond Chemicals (A), Darden Business School, 2001) is likewise not retained; the draft analysis and its flaws are the author's stand-in.
- Author-created, beyond the course: the Harlow and Marlow stand-in problem, the laminate add-on numbers, the implied yearly WACC formula (Theorem 10.2), the sensitivity memo, the decomposition of the subsidized loan, and the list of audience objections in Section 10.9.
