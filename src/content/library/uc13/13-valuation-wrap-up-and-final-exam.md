## 13.1 One decision, four tools

A young executive is handed a thick file on a film that has not been shot yet. The studio has already spent some money on it, the production budget is large, revenues arrive over three years, the studio's own debt is trading below face value, and the writers hint at a sequel. By the end of the day somebody must say yes or no, and the answer has to survive questions from people who disagree. That is the situation of "Rock" Roid in the Asteroid Pictures final examination of 15.402, and it is the situation of every manager who has to approve a project.

No single formula answers it. The decision needs four things, and the last lectures of Finance Theory II (Lewellen, May 2003, and the wrap-up by Jenter) collect them in one list:

- **Free cash flows (FCF)**: what the project adds to the firm's cash, counted as if the firm had no debt.
- **A discount rate or a financing adjustment**: the weighted average cost of capital (WACC), or adjusted present value (APV), so that financing is counted exactly once.
- **Real options**: the value of choices that the project opens up and that a plain forecast ignores.
- **Valuing a whole company**: terminal values, the economic value added (EVA) test of whether growth is good, and multiples taken from comparable companies.

Chapters 8 to 12 built these tools one at a time. This chapter does two jobs. First it puts them side by side, so that you can see which input each tool needs, which mistakes are common to all of them, and how to choose between them (Sections 13.2 to 13.7). Then it works through the course's final examination, question by question (Sections 13.8 and 13.9), because an exam that asks one project to be valued four different ways is the best test of whether the tools have really merged into one.

<!-- visual:f13-1 -->

Figure 13.1 shows the map. Read it from left to right: forecasts of operations feed the FCF; the FCF is discounted at a rate that depends on business risk and, through the tax shield, on the financing; options are added on top; and for a whole company the stream is cut off at a terminal value and cross-checked with multiples. Notice the dashed arrow from multiples back to the DCF. The lecture's closing advice is to go "back and forth" between the approaches, not to choose one and stop.

> **Key idea: one list of inputs**
>
> Every valuation in this course reduces to four questions. What cash flows does the decision change (incremental, after tax, unlevered)? What return does the market demand for bearing that business risk? How much extra value does the financing create or destroy? What flexibility is not in the base-case forecast? Most mistakes in cases and exams are a wrong answer to one of these four, so check them in this order.

## 13.2 Free cash flows: the common input

### The real problem

Accounting profit is not the thing an investor receives. A project can show a profit and drain cash (it must buy equipment and inventory), or show a loss and add cash (depreciation is a non-cash charge that also shelters tax). Valuation needs the cash that could be paid out to the people who financed the project, and it needs it *before* those people are paid, so that financing choices do not contaminate the forecast of operations.

### Definition and three equivalent forms

The course defines the free cash flow as the expected after-tax cash flow the firm would generate if it were 100% equity financed. With the symbols below, three formulas give the same number.

- $t$ is the marginal tax rate of the firm undertaking the project.
- EBIT is earnings before interest and taxes (so depreciation has already been subtracted).
- EBITD is earnings before interest, taxes and depreciation, so EBIT plus depreciation.
- $\mathrm{Dep}$ is depreciation, CAPX is capital expenditure, and $\Delta\mathrm{NWC}$ is the increase in net working capital (current assets minus current liabilities).
- NA is net assets, assets minus current liabilities, so $\Delta\mathrm{NA} = \mathrm{CAPX} - \mathrm{Dep} + \Delta\mathrm{NWC}$.

$$
\mathrm{FCF} = \mathrm{EBIT}(1-t) + \mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC}
= \mathrm{EBITD}(1-t) + t\,\mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC}
= \mathrm{EBIT}(1-t) - \Delta\mathrm{NA}.
$$

Why are they equal? Write $\mathrm{EBITD} = \mathrm{EBIT} + \mathrm{Dep}$. Then $\mathrm{EBITD}(1-t) + t\,\mathrm{Dep} = \mathrm{EBIT}(1-t) + (1-t)\mathrm{Dep} + t\,\mathrm{Dep} = \mathrm{EBIT}(1-t) + \mathrm{Dep}$, which is the first form. The third form substitutes $\Delta\mathrm{NA} = \mathrm{CAPX} - \mathrm{Dep} + \Delta\mathrm{NWC}$ into the first.

The lecture explains each adjustment to $\mathrm{EBIT}(1-t)$, which is an accounting number, as a step toward an economic cash flow. Capital expenditure is not charged in EBIT but is a cash outflow, so subtract it. Depreciation is charged but is not a cash outflow, so add back the whole amount; the part $t\,\mathrm{Dep}$ is a real cash saving because it lowers tax, and the part $(1-t)\mathrm{Dep}$ simply reverses the accounting charge. Working capital ties up cash that investors could otherwise have, so an increase in it is a cost.

> **Worked example 13.1: three forms, one number**
>
> A division reports EBIT of 100, depreciation of 20, capital expenditure of 30, an increase in net working capital of 5, and faces $t = 40\%$.
>
> Form 1: $100(0.6) + 20 - 30 - 5 = 45$.
>
> Form 2: EBITD is 120, so $120(0.6) + 0.4(20) - 30 - 5 = 72 + 8 - 35 = 45$.
>
> Form 3: $\Delta\mathrm{NA} = 30 - 20 + 5 = 15$, so $60 - 15 = 45$.
>
> Now suppose the division also pays interest of 10. A common mistake subtracts it after tax: $45 - 10(0.6) = 39$. That number is *not* the FCF. Interest is a payment to lenders, and the tax it saves belongs to the financing decision. The next section explains where it is counted.

### Rules that apply to every project

The wrap-up lists the habits that turn the formula into a correct number:

- Use all **incremental** cash flows: the cash flows with the project minus the cash flows without it.
- Ignore sunk costs, count opportunity costs, and avoid accounting illusions (for example, book values that differ from market values).
- Do not forget the end of the project: if the assets are liquidated, the cash flow is the salvage value after tax plus the recovered working capital; even if they are not, working capital is recovered.
- Adapt the formulas to the economics (the course's example was asset sales in the Southland case).
- **Do not include financing effects in FCF.** The tax shield of debt is handled separately, in the discount rate (WACC) or as an added term (APV). Putting it in the cash flows as well would count it twice.

For liquidation the lecture gives the terminal cash flow as

$$
\mathrm{SV}(1-t) + t\cdot \mathrm{PPE} + \mathrm{WC},
$$

where SV is the sale price of the equipment, PPE is its book value (property, plant and equipment net of depreciation) and WC is the working capital recovered. The reason is that a sale above book value is taxed on the gain, $t(\mathrm{SV} - \mathrm{PPE})$, so the after-tax cash is $\mathrm{SV} - t(\mathrm{SV} - \mathrm{PPE}) = \mathrm{SV}(1-t) + t\,\mathrm{PPE}$. A sale below book value produces a tax saving, and the same formula handles it.

> **Warning: the lecture's list is a checklist, not an algorithm**
>
> Whether an item is incremental depends on the story, not on the label. A salary is incremental if the project forces a new hire and irrelevant if the employee is on contract and idle otherwise. Section 13.8 has an example in the Zizanic crew.

## 13.3 The discount rate: WACC and APV side by side

### The problem

FCF is the cash an all-equity project would produce. Investors will pay for it only at a rate that matches its business risk. But the firm will not actually be all-equity; borrowing creates a tax saving worth money. Chapter 9 gave two ways to include that saving, and the wrap-up lectures set them next to each other.

### APV in two steps

**Step 1: value as if the project were 100% equity financed.** The wrap-up gives the recipe.

1. Find comparable companies that are publicly traded "pure plays" in the same business.
2. Unlever each comparable's equity beta $\beta_E$ to its asset beta $\beta_A$:

$$
\beta_A = \beta_E\,\frac{E}{E+D}.
$$

3. Average the comparables' asset betas to estimate the project's asset beta.
4. Compute the all-equity cost of capital $k_A = r_f + \beta_A \cdot \mathrm{MRP}$, where $r_f$ is the risk-free rate and MRP the market risk premium. This is the capital asset pricing model (CAPM).
5. Discount the project's FCF at $k_A$.

Unlevering is needed because comparables have different debt. Equity in a levered firm is riskier than the firm's business, since debt takes the safest part of the cash flows. The lecture's phrase is worth remembering: financial risk ($\beta_E - \beta_A$) "has nothing to do with costs of financial distress". It is simply the extra volatility that fixed claims put on the residual. Firms in the same business have the same $\beta_A$ and different $\beta_E$.

The unlevering formula assumes the comparable's debt is not very risky and that its debt-to-value ratio is reasonably stable (Chapter 9, Section 9.8).

**Step 2: add the present value of the tax shield.** If a project carries debt $D$ at rate $k_D$ and the marginal tax rate is $t$, interest of $k_D D$ saves $t k_D D$ in tax every year. The lecture gives the standard cases:

| Debt policy | PV of the tax shield | Reason |
|---|---|---|
| Debt $D$ constant in dollars, forever | $t\,D\,k_D / k_D = tD$ | the shield is as safe as the debt, so discount at $k_D$ |
| Debt-to-value ratio constant, forever | $t\,D\,k_D / k_A$ | debt moves with project value, so the shield is as risky as the project |
| Known repayment schedule | forecast the debt levels and discount at a rate between $k_D$ and $k_A$ | judgement |

Four remarks from the lecture matter in practice. Count only the debt that is attributable to the project (debt that could not be raised without it). Discount the *expected* shield, not the maximum, which matters most at high debt ratios. At high debt ratios the costs of financial distress must also be counted. Use the marginal, not the average, tax rate.

### WACC in one step

WACC adjusts the discount rate instead of the cash flows:

$$
\mathrm{WACC} = \frac{D}{D+E}\,k_D(1-t) + \frac{E}{D+E}\,k_E .
$$

The symbols: $D$ and $E$ are the market values of the project's debt and equity financing, $k_D$ is the expected return of the lenders, and $k_E$ the required return on equity. The tax factor $(1-t)$ is where the shield enters. Then $\mathrm{NPV} = \sum \mathrm{FCF}_s/(1+\mathrm{WACC})^s$.

The lecture's emphasis is on avoiding first-order mistakes. A priori WACC belongs to the *project*, not to the firm: only the tax rate is firm-specific. A firm-wide WACC is acceptable only when the project resembles the firm (when the firm happens to be a comparable for the project). Few companies, the course noted with General Electric as an example, have one rate that fits all their projects.

Three inputs need care.

**Leverage ratio $D/(D+E)$.** What we want is the debt that is incremental to the project, the debt that could not be raised without it. The mistakes to avoid are using the deal's own leverage ratio and using the acquirer's. The imperfect but workable approach is the target ratio the project (or firm) would have as a stand-alone, taken from comparables, the business plan or a checklist.

**Cost of debt $k_D$.** What we want is the expected return to creditors if the project were a stand-alone with that leverage. In practice use the interest rate such a stand-alone would pay (comparables with similar leverage and a recent issue; the rating and the corporate yield curve), unless the debt is very risky. Again, do not use the rate of the deal or of the acquirer.

**Cost of equity $k_E$.** Find comparables, unlever each beta, average to get the project's $\beta_A$, then *relever* at the project's own leverage:

$$
\beta_E = \frac{E+D}{E}\,\beta_A = \Bigl(1 + \frac{D}{E}\Bigr)\beta_A, \qquad k_E = r_f + \beta_E\cdot\mathrm{MRP}.
$$

This pair of formulas, like the unlevering formula above, assumes a debt beta of zero, so that $k_D = r_f$. If the debt is risky (as for the BBB bonds of the exam in Section 13.8), the general statement is the return relation $k_A = w\,k_D + (1-w)k_E$ used below, which gives $k_E$ directly from $k_A$ and $k_D$ without going through betas.

> **Worked example 13.2: from comparables to WACC**
>
> Three comparables have equity betas 1.2, 1.0 and 1.5 and debt ratios $D/V$ of 30%, 20% and 45%. Unlevered: $1.2(0.7) = 0.84$, $1.0(0.8) = 0.80$ and $1.5(0.55) = 0.825$. The average asset beta is $0.8217$.
>
> The project will carry $D/V = 25\%$, so $D/E = 1/3$ and $\beta_E = 0.8217(1 + 1/3) = 1.0956$. With $r_f = 3\%$ and MRP $= 6\%$: $k_A = 3\% + 0.8217(6\%) = 7.93\%$ and $k_E = 3\% + 1.0956(6\%) = 9.573\%$.
>
> The lenders would charge $k_D = 3\%$ (the debt is riskless in this example, so its beta is zero, which is what the relevering formula assumes). With $t = 40\%$, $\mathrm{WACC} = 0.25(3\%)(0.6) + 0.75(9.573\%) = 0.45\% + 7.18\% = 7.63\%$.
>
> Sanity check: this is less than $k_A = 7.93\%$ by exactly $0.30\%$, the tax shield effect. The next subsection shows why.

### A useful identity, and why the two methods agree

When the debt ratio $w = D/V$ is constant and the cost of equity is the one implied by relevering, there is a short formula. We derive it, because it makes the relation between WACC and APV visible.

Set $k_D$ for the lenders' expected return, and let $k_E$ satisfy the "weighted average of returns equals the asset return" relation (it is the relevering formula written in returns; both are linear in beta, and they coincide when $k_D = r_f$):

$$
k_A = w\,k_D + (1-w)\,k_E .
$$

Solve for the cost of equity part: $(1-w)k_E = k_A - w\,k_D$. Now substitute into the WACC:

$$
\mathrm{WACC} = w\,k_D(1-t) + (1-w)k_E = w\,k_D - t\,w\,k_D + k_A - w\,k_D = k_A - t\,w\,k_D .
$$

So **WACC equals the all-equity rate less the tax advantage of debt, $t\,w\,k_D$**. Numerical check with the example above: $7.93\% - 0.4(0.25)(3\%) = 7.93\% - 0.30\% = 7.63\%$, as found.

This is the same statement as the constant-$D/V$ shield formula $\mathrm{PV}(\mathrm{TS}) = t\,D\,k_D / k_A$, since, for a perpetual cash flow $F$ and debt kept at the fraction $w$ of value $V$, $V = F/(k_A - t w k_D)$ is the same equation as $V = F/k_A + t\,w\,V\,k_D/k_A$ (multiply the second by $k_A$ and collect $V$). The agreement is exact for perpetuities; for finite lives it is the same economics but not the same number (Chapter 9, Section 9.11). Both are one economic fact written two ways. They give the same answer only when the underlying assumptions about debt policy are the same; Section 13.9 shows a case where the exam's own APV and WACC assumptions differ, and the numbers differ with them.

### Which one to use

The wrap-up's guidance is short. WACC is the most widely used method, and it is safe when the debt ratio is reasonably stable. APV is safer when debt is very risky or the ratio changes over time, as in the Southland leveraged buyout. In both cases the first question is not the formula but the inputs: comparables, target leverage, marginal tax rate.

> **Warning: "our cost of financing" is not a hurdle rate**
>
> The discount rate is a property of the project's risk and its incremental debt capacity. It is not the average interest rate the firm pays, and it is not the rate on the loan the deal happens to use.

## 13.4 Real options: valuing the choices a forecast leaves out

### The real problem

A discounted cash flow forecast assumes a fixed plan. Real managers learn and adapt: they expand a good project, abandon a bad one, or wait before spending. The right to choose later is worth something, and a static forecast gives it a value of zero. The wrap-up lecture lists the usual embedded options: follow-up investments, the option to abandon, the option to wait before investing, and the option to expand or change production methods.

### Spotting an option

The lecture offers two tests. There is an option if (1) news will possibly arrive in the future, and (2) when it arrives, the news may change the decision. Clues in the project description include words like "phases", "strategic investment" and "scenarios", and large expenditures are likely to be discretionary. The question to ask is: what is the main thing managers will learn over time, and how will they exploit it?

Two practical simplifications keep the work manageable. Look only for *significant* options and the primary sources of uncertainty (the option to shut a plant, for instance, may not be worth much). And cut the project into simple options, ignoring nested ones. The lecture also allows European instead of American options and ignoring adverse effects of waiting such as competitors' entry, noting a useful logic: a simplified model that is dominated by the real project gives a *lower bound* on the project's value.

### The two-step valuation

Step 1: value the project by simple DCF, pretending there is no option. This benchmark is a lower bound. Step 2: value the option, with a decision tree (dynamic DCF) or with an option pricing model.

The mapping from a project to a call option is a table you should be able to write from memory:

| Project | Call option | Symbol |
|---|---|---|
| Expenditure required to acquire the assets | Exercise price | $X$ |
| Value of the operating assets to be acquired | Stock price (underlying asset) | $S$ |
| Length of time the decision may be deferred | Time to expiration | $T$ |
| Riskiness of the operating assets | Variance of stock return | $\sigma^2$ |
| Time value of money | Risk-free rate | $r$ |

The Black-Scholes value of a European call on an asset paying no cash before expiration is

$$
C = N(d_1)\,S - N(d_2)\,\mathrm{PV}(X), \qquad \mathrm{PV}(X) = \frac{X}{(1+r)^T},
$$

$$
d_1 = \frac{\ln\bigl(S/\mathrm{PV}(X)\bigr)}{\sigma\sqrt{T}} + \frac{\sigma\sqrt{T}}{2}, \qquad d_2 = d_1 - \sigma\sqrt{T},
$$

where $N(\cdot)$ is the standard normal cumulative distribution function (Chapter 11 develops this in detail). Two boundaries are worth remembering because they let you check an answer without a computer: $C \ge 0$, and $C \ge S - \mathrm{PV}(X)$. The second says a call is worth at least the stock minus the discounted price you will pay for it (Exercise 11 proves it).

### Which volatility?

The input that is hardest to find is $\sigma$, and it matters most. What we want is the standard deviation of the returns on the *underlying*, which for a real option is the present value of the project's cash flows. The lecture lists imperfect but usable routes: an informed guess (it notes that 20 to 30% per year is not remarkably high for a single project), historical volatilities of comparable traded assets, implied volatilities computed from quoted option prices, and simulation.

> **Warning: a project is more volatile than the firm that owns it**
>
> A diversified company's stock volatility is lower than the volatility of any single project inside it, because the project risks partly offset. Comparable-firm volatilities are therefore usually a floor for the project (not a theorem: a highly levered comparable can be more volatile), a starting point to adjust upward. The final exam's answer key marks this as the point that earned credit.

## 13.5 Valuing a whole company: terminal values and EVA

### The problem

A company does not end after the forecast period. Forecasting every year forever is impossible, so we forecast explicitly to a horizon $T$ at which the company is "reasonably stable" and replace everything after $T$ by one number, the **terminal value** (TV). The present value of the terminal value, $\mathrm{TV}/(1+k)^T$, must be added to the present value of the forecast cash flows. Forgetting to discount it is a classic slip (the lecture says "don't forget to take PVTV").

### Three terminal values

**Liquidation.** The lecture says it should be adjusted for realism (for instance, not all accounts receivable can be collected). The formula is the one from Section 13.2: $\mathrm{SV}(1-t) + t\,\mathrm{PPE} + \mathrm{WC}$.

**Flat perpetuity.** If profit stays constant and capital expenditure just replaces depreciation, so that $\Delta\mathrm{NA}=0$, then $\mathrm{FCF} = \mathrm{EBIT}(1-t)$ forever and

$$
\mathrm{TV} = \frac{\mathrm{EBIT}(1-t)}{k}.
$$

**Growing perpetuity.** Take EBIT and NA in the last forecast year, $T$, and assume both grow at rate $g$ from then on. This is the lecture's "linear relationship between EBIT and NA". Derivation, step by step:

1. Year $T+1$ profit: $\mathrm{EBIT}_{T+1} = (1+g)\,\mathrm{EBIT}_T$.
2. Year $T+1$ net assets: $\mathrm{NA}_{T+1} = (1+g)\,\mathrm{NA}_T$, so $\Delta\mathrm{NA}_{T+1} = g\,\mathrm{NA}_T$.
3. Free cash flow: $\mathrm{FCF}_{T+1} = \mathrm{EBIT}_{T+1}(1-t) - \Delta\mathrm{NA}_{T+1} = (1+g)\,\mathrm{EBIT}_T(1-t) - g\,\mathrm{NA}_T$.
4. Every later FCF is $(1+g)$ times the previous one, so they form a growing perpetuity, worth first payment over $(k-g)$, provided $k > g$:

$$
\mathrm{TV} = \frac{(1+g)\,\mathrm{EBIT}\,(1-t) - g\,\mathrm{NA}}{k - g}.
$$

Sanity check: set $g = 0$ and the formula becomes the flat perpetuity.

> **Worked example 13.3: how much is growth worth?**
>
> Last forecast year: $\mathrm{EBIT} = 100$, $t = 40\%$, so $\mathrm{EBIT}(1-t) = 60$. The discount rate is $k = 10\%$ and the growth rate $g = 3\%$.
>
> *Capital-light business*, $\mathrm{NA} = 500$ (a return on net assets of $60/500 = 12\%$). Flat: $\mathrm{TV} = 60/0.10 = 600$. Growing: $\mathrm{TV} = (1.03 \times 60 - 0.03 \times 500)/0.07 = (61.8 - 15)/0.07 = 668.57$. Growth added 68.57, about 11%. The implied multiples are $668.57/100 = 6.69$ times EBIT and $668.57/500 = 1.34$ times net assets.
>
> *Capital-heavy business*, $\mathrm{NA} = 800$ (a return of $60/800 = 7.5\%$). Flat: still 600. Growing: $(61.8 - 24)/0.07 = 540$. Growth *destroyed* 60 of value.
>
> Same profit, same growth rate, opposite effects: what decides it is how much capital the growth consumes.

### EVA: when is growth good?

Worked example 13.3 is a special case of the lecture's rule of thumb. Define economic value added

$$
\mathrm{EVA} = \mathrm{EBIT}(1-t) - k\cdot\mathrm{NA}.
$$

Growth is valuable "very roughly" when $\mathrm{EVA} > 0$, equivalently when the return on net assets $\mathrm{EBIT}(1-t)/\mathrm{NA}$ exceeds the discount rate $k$. The logic is that growth requires buying more net assets, and each extra dollar of net assets costs $k$ per year in required return while earning $\mathrm{EBIT}(1-t)/\mathrm{NA}$ per year. The lecture flags the assumptions: EBIT is linear in NA, and NA (book value) is a good measure of the marginal replacement cost, now and in the future. It also warns that EVA is *not* the sustainable growth rate of Chapter 1: sustainable growth asks what a firm can finance, EVA asks whether growth is worth financing.

How rough is "very roughly"? We can check with the lecture's own formula. Write $x = \mathrm{EBIT}(1-t)$ and $N = \mathrm{NA}$, so $\mathrm{TV}(g) = \bigl[(1+g)x - gN\bigr]/(k-g)$. Differentiate with the quotient rule:

$$
\frac{d\,\mathrm{TV}}{dg} = \frac{(x - N)(k-g) + \bigl[(1+g)x - gN\bigr]}{(k-g)^2} = \frac{x(1+k) - N k}{(k-g)^2}.
$$

The numerator expands to $xk - xg - Nk + Ng + x + gx - gN = x(1+k) - Nk$, and the denominator is positive for $k > g$. So terminal value rises with $g$ exactly when $x/N > k/(1+k)$. With $k = 10\%$ that threshold is $9.09\%$, not $10\%$. In Worked example 13.3, $x = 60$: growth helps for $N < 660$ and hurts for $N > 660$. At $N = 660$ the terminal value is 600 for every $g$. The gap between the rule of thumb (threshold $N = 600$) and the exact threshold ($N = 660$) arises because the formula lets year-$(T+1)$ profit grow in the same year that the extra assets are bought, a timing generosity worth a factor of $1+k$.

There is a cleaner version of the same logic. Suppose profit in each year equals a return $\rho$ times the net assets at the *start* of the year, $x_{s+1} = \rho\,\mathrm{NA}_s$, and net assets grow at $g$. Then $\mathrm{FCF}_{T+1} = \rho\,\mathrm{NA}_T - g\,\mathrm{NA}_T$ and

$$
\mathrm{TV} = \mathrm{NA}_T\,\frac{\rho - g}{k - g}, \qquad \frac{d\,\mathrm{TV}}{dg} = \mathrm{NA}_T\,\frac{\rho - k}{(k-g)^2}.
$$

Here the sign is exactly the sign of $\rho - k$, and $\mathrm{TV} > \mathrm{NA}_T$ precisely when $\rho > k$: a firm is worth more than the capital in it only if it earns more than the cost of that capital. This second model is the author's reformulation (Beyond the course) of the lecture's statement; the lecture's form is the one to use on the exam.

<!-- visual:i13-2 -->

The explorer above lets you move $k$, $g$, net assets, and profit. Notice that the growth rate's effect flips sign at the threshold, and that the terminal value explodes as $g$ approaches $k$: a small error in $g$ then becomes a huge error in value. That is the central reason to check the terminal value, which Section 13.7 returns to.

> **Key idea: EVA as a use-with-care tool**
>
> The lecture's bottom line: use EVA as a simple measure of whether a business generates value and whether growth enhances it, and as a way of setting goals. Be wary of it for young companies, for companies in rapidly changing environments, and where book values are poor measures of marginal replacement cost.

## 13.6 Multiples: valuation by comparables

### Definition

A **multiple** is the market value of a comparable company divided by an accounting quantity. The course sorts them into three families:

- Cash-flow-based **value multiples**: market value of the firm over earnings, over EBITDA, or over FCF.
- Cash-flow-based **price multiples**: price over earnings (P/E), price over EBITDA, price over FCF.
- **Asset-based multiples**: market value of the firm over book value of assets, or market value of equity over book value of equity.

The procedure has three steps. Identify firms in the same business; compute the multiple for each and form an estimate (for instance their average); multiply by the same quantity of the firm being valued.

### Why it can work, and when it breaks

The wrap-up justifies multiples with a simple model. Suppose earnings $E$ are all paid to shareholders and grow at a constant rate $g$, discounted at the equity rate $k_E$. Then the price is a growing perpetuity, $P = E_1/(k_E - g)$ with $E_1$ next year's earnings (and $k_E > g$), which gives, taking $E = E_1$,

$$
\frac{P}{E} = \frac{1}{k_E - g}.
$$

Two firms have the same P/E only if they have the same $k_E$ and the same $g$. Equal $k_E$ requires similar risk *and similar leverage*, because leverage raises the cost of equity. That is why the course warns that multiples based on equity value ignore the effect of leverage on the cost of equity (or assume similar leverage), and why value multiples that use the whole firm are safer when leverage differs. Accounting differences also hurt equity-based and earnings measures, so multiples of FCF and EBITDA are preferable.

> **Worked example 13.4: valuing a firm from three comparables**
>
> Three listed competitors trade at enterprise-value-to-EBITDA multiples of 7.5, 8.2 and 6.9, an average of $7.533$. A target has EBITDA of 120, net debt of 250 and 50 million shares.
>
> Enterprise value: $7.533 \times 120 = 904$. Equity value: $904 - 250 = 654$. Per share: $654/50 = \$13.08$.
>
> Using the *enterprise* multiple and then subtracting debt means leverage differences between the target and the comparables do not distort the answer. Applying a P/E multiple directly would silently assume the comparables have the target's leverage.

### Pros and cons

For multiples: they bring a lot of information from other valuations in a simple way, embody the market's consensus about discount and growth rates, and give discipline, because a DCF that disagrees with the comparables must explain the difference. Sometimes what matters is what the market will pay, not fundamental value, for example when a venture investor will want an exit. Against: comparables are rarely truly alike in growth, risk and business mix, firm-specific information (planned operating changes) is hard to include, accounting measures may not be comparable, book values depend on the age of the assets, and "if everyone uses comps, who actually does fundamental analysis?" For firms without earnings the lecture mentions unusual multiples (price to patents, to subscribers), and for transactions multiples of comparable deals such as similar takeovers.

The wrap-up adds three things a model forecast does not capture: **control** (a controlling stake can implement synergies and capture some of their value), the **undiversified owner** (an entrepreneur holding most of her wealth in one firm may demand more return than CAPM suggests), and **liquidity** (important for private companies; account for IPO plans). Remember these when you reach Question 7 of the exam.

## 13.7 Choosing among methods, and checking the result

The course ends its valuation part with two plain statements. The main merit of DCF analysis is that it forces you to argue where value comes from, so the most important step is a reasonable forecast of FCF. And the methods are not mutually exclusive: comparables and multiples are important but do not tell you where value comes from or whether the comparables are really comparable; DCF with real options forces you to justify the valuation but is only as good as its data and relies on imperfect models. Go back and forth.

| Method | Answers | Needs | Main weakness |
|---|---|---|---|
| FCF with WACC | value of operations at a stable debt ratio | forecast, target $D/V$, $k_D$, comparables' betas, $t$ | one rate hides the debt policy |
| FCF with APV | value of operations plus value of financing | forecast, $k_A$, debt schedule | shield discount rate and distress costs are judgement |
| Real options | value of flexibility | $S$, $X$, $T$, $\sigma$, $r$ | volatility is guessed; options may be nested |
| Terminal value | value after the forecast horizon | $g$, $k$, EBIT, NA | very sensitive when $g$ is near $k$ |
| Multiples | what the market pays for similar firms | true comparables | assumes equal growth, risk and leverage |

### A checklist for a forecast

The lecture's list of questions to put to a DCF is a good last-pass review. Are the sales forecasts reasonable given the firm's resources, the industry and competition (what market share is needed)? Are margin forecasts reasonable given potential competition, entry barriers and bargaining power with suppliers and customers? Are capital expenditure and other investment forecasts consistent with the sales and margin forecasts? Does the terminal value make sense? Which variables and assumptions are crucial, and can you get more information on those levers (sensitivity analysis)?

### Sanity checks for a terminal value

Here is the "does it make sense?" test made concrete. The first three checks follow from the lecture's formulas; the share-of-value check is the author's rule of thumb (Beyond the course).

1. Compute the implied multiple $\mathrm{TV}/\mathrm{EBIT}$ and compare it with multiples that comparable companies trade at today. A terminal value implying 25 times EBIT for a mature business is a signal to revisit $g$ or $k$.
2. Compute the return on net assets $\mathrm{EBIT}(1-t)/\mathrm{NA}$ and compare it with $k$. If it exceeds $k$ forever, you are assuming competitors never arrive.
3. Check that $g$ is well below $k$ and plausible for the stable company you claim to have at the horizon.
4. Compute the share of total value that sits in the PV of the terminal value.

> **Worked example 13.5: how much of the value is the terminal value?**
>
> Take the capital-light firm of Example 13.3 with $k = 10\%$. Forecast FCFs for years 1 to 5 are $30, 35, 40, 45, 50$, and $\mathrm{TV}_5 = 668.57$.
>
> PV of forecast FCFs: $30/1.1 + 35/1.1^2 + 40/1.1^3 + 45/1.1^4 + 50/1.1^5 = 27.27 + 28.93 + 30.05 + 30.74 + 31.05 \approx 148.03$ (the unrounded terms sum to 148.03).
>
> PV of terminal value: $668.57/1.1^5 = 415.13$. Total value $= 563.16$.
>
> About $415.13/563.16 = 73.7\%$ of the value comes from beyond year 5. That is typical, and it is why the lecture insists on examining the terminal value rather than treating it as a formality. Raising $g$ from 3% to 5% would lift $\mathrm{TV}$ to 760 and the total to $148.03 + 760/1.61051 = 619.9$, a 10% change in company value from a two-point change in $g$.

### What the course was about

The last slides of the course step back from technique. The bulk of value is created on the left-hand side of the balance sheet, by good investment decisions. Much value can be destroyed on the right-hand side by mismanaged financing, so financial policy must support the business strategy, and sound financial decisions are impossible without knowing the business. The mirror statement holds for valuation: making sound business decisions requires valuing them, which is mostly knowing the business (the cash-flow forecasts and scenarios) plus some finance (the discount rate, and where the value levers are). Hence the two sayings that bracket the course: finance is too serious to leave to finance people, and business is too serious to leave to business people.

Jenter's wrap-up adds one more lesson, drawn from the Southland case: when structuring any deal, on either side of the balance sheet, check that every player has the right incentives, and do not let crucial players cash out too early.

The goal of the course, in the lecture's words, is a few general tools (capital structure, DCF, comparables and multiples), the avoidance of first-order misconceptions, and a healthy skepticism. The examination that follows is built to test all three.

## 13.8 The final examination: Asteroid Pictures

The final examination reproduced in the course (from Fall 2002, courtesy of Prof. John Chalmers) is open book, open notes, and weights its seven questions at 10, 10, 10, 30, 15, 20 and 15 points. It is one connected story rather than seven unrelated problems, and the answers feed each other: the rate of Question 2 is used in Question 5, the cash flows of Question 4 are discounted at the rates of Questions 2 and 3, and the option of Question 6 is added to the value of Question 5. Work it as a single valuation. The figures below are in millions of dollars unless marked otherwise, and the answer key's numbers are reproduced here and then checked.

### The facts

Asteroid Pictures is a privately held studio. Estimates put its equity market value at \$2 billion and the book value of its debt at \$1 billion, with an average coupon of 5.5%. The bonds trade at \$93.50 per \$100 of face value, so the market value of the debt is \$935 million. Its credit rating is thought to be BBB, its marginal tax rate is 40%, and it has other profitable divisions, so a loss on one project reduces tax on the others. Rock must decide today whether to produce "Zizanic", and the decision cannot be reversed or postponed.

The project's facts, in the order the exam gives them:

- The studio has already spent \$1.5 million on the right to buy the script and on auditions.
- Buying the script costs another \$3 million, paid when shooting starts.
- Production costs are \$50 million, all paid when shooting begins; they include \$3.2 million for crew already under contract to the studio whether or not this film is made.
- Costumes bought years ago for \$0.5 million are already promised to a museum for \$0.3 million; making the film postpones that sale by one year. The sale proceeds would be invested in a project of similar risk.
- The theatrical gross is \$45 million in the first year. In years two and three, video sales are 500,000 and 250,000 tapes at \$20 each, with a production cost of \$4 per tape. Revenue after year three is negligible. Inventory of \$100,000 of tapes is needed starting one year from today.
- The script and incremental production costs are depreciated straight-line to zero over three years. Items from the production are sold for \$1 million in year three.
- Other films starring the same actor earn net profits of \$2 million a year forever if Zizanic is not made, and \$3.5 million in each of the three years after release if it is (returning to \$2 million afterwards, so only the three-year increase of \$1.5 million is incremental). Three films he made for another studio will also sell \$0.5 million more per year, but that money does not go to Asteroid.
- A table of data on four listed companies (MGM/Mirage, Disney, Pixar and Harrah's), and credit market yields, is supplied.

### Question 1: debt capacity (10 points)

**What is asked.** Discuss the issues in evaluating the debt capacity of the film.

**Why it matters.** Both WACC and APV need the debt that the project *adds*, and the lecture's warning is that this is the debt that could not be raised without the project, not the firm's current debt ratio nor the project's own financing package.

**The answer key's reasoning.** Zizanic is one project of a profitable firm, so in theory it should be financed like the rest of the company, with the tax shields usable. In practice the firm's debt-to-equity is already about one half (market debt over market equity: $935/2000 = 0.4675$; book debt over market equity: $1/2$), and a film is not backed by hard assets, so its share of debt should be *smaller* than the firm's. The exact amount is hard to estimate. Any assumption from zero extra debt up to the firm's own debt share is acceptable if it is spelled out. The solution that follows uses the two ends: no extra debt, and the firm's own share.

### Question 2: the WACC (10 points)

**The structure.** We need a business risk estimate, then a cost of debt, then a cost of equity consistent with them, then the weights.

**Asset return from a comparable.** Pixar has no debt, so its equity beta *is* an asset beta. Both Asteroid and Pixar earn most of their profits from movies, so they should have similar asset returns. The exam gives two estimates of Pixar's beta, from daily and monthly returns (1.00 and 1.30). The key prefers the monthly estimate because it has less noise, and assumes a market risk premium of 7.5% (the exam supplies no premium, so this is an assumption that has to be stated and defended). The risk-free rate is taken as 2%, the two-year government yield, which matches the three-year horizon of the cash flows better than the ten-year yield. Then

$$
k_A = 2\% + 1.30 \times 7.5\% = 11.75\%.
$$

**Cost of debt.** Asteroid is rated BBB, as is Harrah's, whose recent debt issue yields 5.8%. The cost of debt is the current market yield, not the 5.5% coupon on old bonds (a price of 93.5 already says the market's yield exceeds the coupon; Exercise 14 puts a number on it). So $k_D = 5.8\%$.

**Weights.** Use market values: $D = 0.935$ billion and $E = 2$ billion, so $D + E = 2.935$, $D/V = 0.31857$ and $E/V = 0.68143$. The firm's current mix is taken as the project's target mix (the "same share of debt as the rest of the company" assumption).

**Cost of equity.** The asset return is the weighted average of the returns on debt and equity:

$$
k_A = k_D\,\frac{D}{V} + k_E\,\frac{E}{V} \quad\Longrightarrow\quad 11.75\% = 5.8\% \times 0.31857 + k_E \times 0.68143 .
$$

Solve step by step: $5.8\% \times 0.31857 = 1.8477\%$; $11.75\% - 1.8477\% = 9.9023\%$; $k_E = 9.9023\%/0.68143 = 14.532\%$ (the key: 14.5316%).

**WACC.**

$$
\mathrm{WACC} = 5.8\%(1-0.4)(0.31857) + 14.532\%(0.68143) = 1.1086\% + 9.9023\% = 11.011\%.
$$

Check with the identity of Section 13.3: $k_A - t\,w\,k_D = 11.75\% - 0.4(0.31857)(5.8\%) = 11.75\% - 0.7391\% = 11.011\%$. 

The key adds a footnote worth keeping: Pixar is a much smaller company and may not be a good comparable (it is small by book equity, \$0.63 billion; by market value, 50 million shares at \$57.70 is about \$2.9 billion, so the stronger objection is that Pixar is a narrow, hit-driven business), so the best answer cross-checks with the asset betas of MGM and Harrah's. Exercise 16 does that cross-check and shows that it matters a great deal.

### Question 3: the rate for APV (10 points)

APV values the project as if all equity financed, so the discount rate is the all-equity rate: $k_A = 11.75\%$, the rate already found. The tax shield is a separate cash flow, discussed in Question 5.

### Question 4a: the free cash flows (25 points)

This is the heaviest question. Take each fact in turn and decide whether it is a cash flow of the decision.

| Fact | Treatment | Amount |
|---|---|---|
| \$1.5 million already spent | sunk: ignore | 0 |
| Script purchase | cash out today (shooting starts now) | $-3$ today |
| Production \$50 million, of which \$3.2 million crew | crew paid anyway, so incremental cost is \$46.8 million | $-46.8$ today |
| Costume sale postponed | the \$0.3 million (not the \$0.5 million cost) arrives a year late | $-0.3$ today, $+0.3$ in 2003 |
| Theatres | first-year revenue | $+45$ in 2003 |
| Videos | $500{,}000 \times \$20$ and $250{,}000 \times \$20$ | $+10$ in 2004, $+5$ in 2005 |
| Tape cost | $500{,}000 \times \$4$ and $250{,}000 \times \$4$ | $-2$ in 2004, $-1$ in 2005 |
| Other films by the same actor | increase from \$2 million to \$3.5 million | $+1.5$ in each of 2003, 2004, 2005 |
| Other studio's films | not Asteroid's money | 0 |
| Depreciation | $(3 + 46.8)/3$ per year | $16.6$ per year |
| Inventory | working capital in, then recovered | $-0.1$ in 2003, $+0.1$ in 2005 |
| Salvage | sale of items in year three | $+1$ in 2005 |
| Interest | financing, handled by APV or WACC | 0 |

Compute EBIT for each year (revenue and extra profit less tape cost less depreciation), then tax at 40%. Negative EBIT gives a tax *refund* because the studio's other divisions have income to shelter.

| Year | 2003 | 2004 | 2005 |
|---|---|---|---|
| Revenue incl. other films | $45 + 1.5 = 46.5$ | $10 + 1.5 = 11.5$ | $5 + 1.5 = 6.5$ |
| Tape cost | 0 | $-2$ | $-1$ |
| Depreciation | $-16.6$ | $-16.6$ | $-16.6$ |
| EBIT | 29.9 | $-7.1$ | $-11.1$ |
| Tax at 40% | $-11.96$ | $+2.84$ | $+4.44$ |
| After-tax EBIT | 17.94 | $-4.26$ | $-6.66$ |
| Add back depreciation | 16.6 | 16.6 | 16.6 |
| Costume sale | $+0.3$ | 0 | 0 |
| Working capital | $-0.1$ | 0 | $+0.1$ |
| Salvage | 0 | 0 | $+1$ |
| **FCF** | **34.74** | **12.34** | **11.04** |

Today's FCF is $-3 - 46.8 - 0.3 = -50.1$. So the stream is $(-50.1,\ 34.74,\ 12.34,\ 11.04)$, matching the answer key.

<!-- visual:f13-2 -->

The chart shows the shape: a large up-front outlay, a strong first year from the cinema release, and then two years of modest cash flows in which the tax refunds on the accounting losses and the depreciation add-back carry most of the cash. The film's value is mostly in year one.

### Question 4b: which depreciation (5 points)

The exam asks whether the tax authorities would let Asteroid depreciate straight-line to zero or to a \$1 million salvage value, and which Asteroid prefers. The key's answer is to zero, because total depreciation (and so the total tax shield) is larger, even though the gain on the year-three sale is then taxed (and the capital-gains rate is below the corporate rate). A careful reading adds the following. With the same 40% rate on the gain, the *undiscounted* total tax saving is identical under the two choices (Exercise 9 shows it is \$19.52 million either way). Depreciating to zero front-loads the saving and gives a small positive present value advantage, and any lower tax rate on the gain makes it clearer. Earlier deductions are worth more, a principle worth quoting in an answer.

### Question 5: NPV and APV (15 points)

**Case 1: no extra debt.** If Zizanic adds nothing to the studio's debt capacity there is no tax shield to add, so $\mathrm{APV} = \mathrm{NPV}$. Discount at $k_A = 11.75\%$:

$$
\mathrm{NPV} = -50.1 + \frac{34.74}{1.1175} + \frac{12.34}{1.1175^2} + \frac{11.04}{1.1175^3} = -50.1 + 31.087 + 9.881 + 7.911 = -1.22 .
$$

**Case 2: the project adds debt in proportion.** Now financing matters, and the two methods are computed separately.

*WACC route.* Same cash flows, discounted at the firm's WACC, 11.011%:

$$
\mathrm{NPV}_{\mathrm{WACC}} = -50.1 + \frac{34.74}{1.11011} + \frac{12.34}{1.11011^2} + \frac{11.04}{1.11011^3} = -0.72 .
$$

*APV route.* Start from the all-equity value, $-1.22$, and add the present value of the tax shield. The project keeps the studio's debt share, so it supports new debt of $0.31857 \times 50.1 = 15.96$ (the key rounds to 15.9). Yearly interest is $15.96 \times 5.8\% = 0.926$, and the yearly tax saving is $0.926 \times 40\% = 0.370$. The key discounts the shield at 2%, the riskless rate, for three years:

$$
\mathrm{PV}(\mathrm{TS}) = \frac{0.370}{1.02} + \frac{0.370}{1.02^2} + \frac{0.370}{1.02^3} = 1.068,
\qquad \mathrm{APV} = -1.220 + 1.068 = -0.153 .
$$

(With the key's rounded debt of 15.9, $\mathrm{PV(TS)} = 1.0638$ and $\mathrm{APV} = -0.156$, which is the figure printed in the key.)

All three answers are negative: $-1.22$ with no extra debt, $-0.72$ by WACC, and $-0.15$ by APV. The key concludes that Rock should *not* go ahead with Zizanic on these numbers, however it is financed. It also notes that full credit went to students who explained why they used a given discount rate rather than another.

> **Key idea: the sign test is robust, the size is not**
>
> The three results differ because they embody different financing assumptions and different shield-discount rates, but all three are negative, and all three are small compared with the \$50 million at stake. When a decision depends on a margin this thin, the discount rate and the cash flow assumptions deserve more scrutiny than the third decimal.

**Comparables.** The question also asks what comparables Rock could use. The exam supplies four: Pixar (90% films, no debt), MGM/Mirage (50% films), Disney (20% films) and Harrah's (no film business, same BBB rating as Asteroid). Only Pixar is nearly a pure play; the others need adjustment for their other businesses, and each needs unlevering. Betas estimated from daily and monthly returns disagree, which is a reminder that every beta is an estimate. P/E and price-to-sales multiples in the table could be used as a cross-check, but they mix businesses.

<!-- visual:f13-3 -->

Figure 13.4 shows why the discount rate dominates the result. The curve is the NPV of the stream above as the rate varies. It crosses zero at the internal rate of return, about 9.96%, which is *below* every rate used in the key (11.75% and 11.01%), so the project is rejected under each of them; the rates implied by other comparables (Section 13.9) lie to the left of the crossing, where the NPV is positive.

### Question 6: the sequel option (20 points)

**The situation.** If Asteroid buys the script for Zizanic, the writers give it the right, within three years, to buy the sequel script for \$2 million. If Asteroid does not buy Zizanic it cannot buy the sequel script. An outstanding offer of \$1.95 million for the sequel script suggests it is worth about that today, but its value will "vary wildly".

**(a) What to analyse.** This is a call option. In the table of Section 13.4: the exercise price is $X = 2$ (the sequel price), the underlying value today is $S_0 = 1.95$, the time is $T = 3$ years, and the rate is 2%. As the key notes, the only missing input is volatility. The key's guidance: use volatilities of comparable firms as a starting point, adjust *upward* since a single film is riskier than a diversified firm, and discuss how sensitive the answer is to it.

**(b) A reasoned guess.** The key assumes a very volatile industry and uses $\sigma = 50\%$. It first bounds the value from below: $\mathrm{PV}(X) = 2/1.02^3 = 1.8846$ (the key writes 1.884), so $C \ge 1.95 - 1.8846 = 0.065$ (the key rounds to 0.07). Then the Black-Scholes calculation:

$$
d_1 = \frac{\ln(1.95/1.8846)}{0.5\sqrt{3}} + \frac{0.5\sqrt{3}}{2} = \frac{0.0341}{0.8660} + 0.4330 = 0.4724,\qquad d_2 = 0.4724 - 0.8660 = -0.3936 .
$$

Then $N(d_1) = 0.6817$ and $N(d_2) = 0.3469$, and

$$
C = 0.6817(1.95) - 0.3469(1.8846) = 1.329 - 0.654 = 0.675 .
$$

The key prints \$0.69 million; its arithmetic uses 1.844 in place of 1.884 in the last product (Section 13.9). The corrected value is about \$0.68 million.

The option is worth about a third of the sequel's value even though it is out of the money (the strike 2 exceeds the stock value 1.95) because three years of volatility give a good chance of finishing in the money, while the holder is never obliged to exercise, so the payoff cannot be negative.

<!-- visual:f13-4 -->

The figure plots the call value against volatility, with the lower bound 0.065 as a flat line. At low volatility the option is worth hardly more than the bound; each increase in volatility adds value, because the holder gains from large upward moves and is protected from large downward ones. At $\sigma = 50\%$ the value is 0.675.

**(c) Using it in the decision.** The option belongs *on top of* the DCF value of Zizanic itself. In Section 13.4's two steps: the DCF is the lower bound, the option is added. The key says accounting for the option "makes the investment a profitable one". Section 13.9 shows that this holds in some cases and not in others.

### Question 7: why a buyer might pay a premium (15 points)

The exam says to ignore the result in this question when answering Questions 1 to 6. Rock's parents plan to sell their other investments and buy out the other shareholders, and an advisor claims the firm can be sold at a substantial premium to market value. The key gives three reasons.

1. **Diversification and the required return.** CAPM assumes investors are diversified. Parents who sell their other holdings become undiversified and should require a higher return on Asteroid, which raises the hurdle rates and makes the firm forgo investments. A diversified buyer applies a lower rate to the same cash flows, and so values it more. (Section 13.6's "undiversified owner" point.)
2. **Value from changing the business.** In an acquisition there may be potential gains from better management, cost cutting and synergies.
3. **Evidence on premiums.** Studies show that significant premiums are paid on average in acquisitions, although this gives no assurance that Asteroid is a good target.

## 13.9 Reading the answer key critically

An answer key is a model answer, not a theorem. Checking it independently is the best way to learn the material, and the checks below are the author's (Beyond the course unless stated), each recomputed in the verification script.

### Four points where the key can be improved

**1. The salvage value is not taxed.** The year-three cash flow adds the full \$1 million of salvage. But the equipment has been depreciated to zero, so the sale is all gain, and Question 4b's own answer says the studio would pay tax on that surplus. Taxing it at 40% gives FCF in 2005 of $10.64$ instead of $11.04$ and moves the NPV at 11.75% from $-1.22$ to $-1.51$. The verdict is unchanged.

**2. The discount rate of the tax shield.** The key discounts the shield at 2%, the riskless rate, which is the right rate for a shield as safe as the *debt* that creates it. The course's rule (Section 13.3) says to discount a constant-dollar debt's shield at $k_D$ (here 5.8%), and a constant-ratio debt's shield at $k_A$. Using these rates, the PV of the shield is 0.993 and 0.893 instead of 1.068, and the APV becomes $-0.227$ and $-0.327$. All still negative. The choice is a judgement about how safe the shield is, and also about whether the debt will stay in place for three years or be rebalanced.

**3. The WACC route and the APV route assume different debt policies.** The WACC of 11.01% corresponds to a debt ratio held constant at 31.86% of the project's value *every year*. The APV uses a constant dollar amount of debt for three years with the shield discounted at the riskless rate. The two are therefore not meant to agree exactly, and they do not ($-0.72$ against $-0.15$). A like-for-like comparison needs one debt policy and the matching shield rate (Chapter 9, Section 9.12).

**4. A transcription error in the option value.** The key's last line multiplies $N(d_2)$ by 1.844, while the present value of the strike, as computed one line earlier, is 1.884. The product is 0.654, not 0.640, and the option is worth about 0.675 rather than 0.69. The error does not change any conclusion.

### The conclusion depends on the option

The key's closing line is that real options make the investment profitable. Test that against the numbers:

| Financing assumption | DCF value | Option | Total |
|---|---|---|---|
| No extra debt (NPV at 11.75%) | $-1.220$ | $+0.675$ | $-0.545$ |
| Debt ratio constant, WACC | $-0.722$ | $+0.675$ | $-0.047$ |
| Debt ratio of the studio, APV (shield at 2%) | $-0.153$ | $+0.675$ | $+0.523$ |

Adding the option turns the project positive only in the third row; in the first two the total is still (slightly) negative, so the claim in the key needs the assumption of added debt capacity in an APV. (With the shield discounted at 5.8% or 11.75% instead of 2%, the APV totals are $-0.227 + 0.675 = +0.448$ and $-0.327 + 0.675 = +0.348$, still positive; with no added debt capacity, or with the WACC route, they are not.) This is no defect of the method: it is the instruction to read the answer of a valuation together with the assumptions that produced it. It is also more honest to say that the volatility of 50% is itself a guess (Exercise 10 shows the range for 30% and 70%).

### The comparables matter more than the details

The largest swing in the whole problem is not the shield or the salvage but the asset beta. With Pixar's monthly beta of 1.30 the discount rate is 11.75% and the NPV is $-1.22$. With Pixar's daily beta of 1.00, the rate is 9.5% and the NPV becomes positive, about $+0.33$. If we instead infer the film business's asset beta from MGM and Harrah's (Exercise 16) we obtain about 0.69, a rate of 7.2% and an NPV of about $+2.0$. A responsible answer reports the decision as depending on this choice and says which estimate it trusts and why. That is the "healthy skepticism" the course sets out to teach.

### Explore the whole decision

The interactive below recomputes the chain of this section: asset beta, premium, riskless rate, debt policy and volatility flow into the discount rates, NPV, APV and the option value.

<!-- visual:i13-1 -->

Start at the default settings, which reproduce the figures above. First, move the asset beta down toward 1.0 and watch the all-equity NPV turn positive once the beta falls below about 1.06 (the beta whose rate equals the 9.96% internal rate of return), without any change to the cash flows. Second, return it to 1.30 and raise the volatility: the option value alone climbs, and the WACC-based total turns positive at a volatility of about 54%. Third, set the debt share to zero and see APV and NPV coincide.

## 13.10 Exercises

1. **(Computation)** A division has EBIT of 100, depreciation of 20, capital expenditure of 30, an increase in net working capital of 5 and a 40% tax rate. Compute its free cash flow in all three equivalent forms. Then compute what the number would be if someone also subtracted after-tax interest of 10, and say what is wrong with that figure.
2. **(Computation)** Three comparables have equity betas 0.9, 1.3 and 1.1 and debt-to-value ratios 10%, 35% and 20%. A project in the same business will be financed with 40% debt. The riskless rate is 4%, the market risk premium 5.5%, the debt is riskless ($k_D = 4\%$) and $t = 35\%$. Find the project's asset beta, equity beta, $k_A$, $k_E$ and WACC, and check the WACC with the identity $k_A - t\,w\,k_D$.
3. **(Computation)** A project carries debt of 20 at $k_D = 6\%$; $t = 40\%$ and the all-equity rate is $k_A = 10\%$. Find the present value of the tax shield if the debt stays at 20 forever, and if instead the debt ratio is held constant. Explain the difference.
4. **(Computation)** In the last forecast year a company has $\mathrm{EBIT} = 80$, $\mathrm{NA} = 300$, $t = 40\%$. The discount rate is $k = 9\%$. (a) Find the terminal value as a flat perpetuity and as a growing perpetuity with $g = 2\%$, and the present value of each if the horizon is $T = 4$ years. (b) Repeat the growing case with $\mathrm{NA} = 700$ and explain the result with the EVA test.
5. **(Derivation)** For the growing-perpetuity terminal value $\mathrm{TV}(g) = [(1+g)x - gN]/(k-g)$ with $x = \mathrm{EBIT}(1-t)$ and $N = \mathrm{NA}$: (a) show that $d\,\mathrm{TV}/dg = [x(1+k) - Nk]/(k-g)^2$; (b) find the value of $N$ above which growth reduces value; (c) check the derivative numerically with the data of Exercise 4 using $g = 1.9\%$ and $2.1\%$.
6. **(Derivation)** Prove that $\mathrm{WACC} = k_A - t\,w\,k_D$ when $k_A = w\,k_D + (1-w)k_E$. Check with $w = 40\%$, $k_A = 9\%$, $k_D = 5\%$, $t = 30\%$.
7. **(Application)** A target has EBITDA of 90, net debt of 200 and 40 million shares. Comparable enterprise-value-to-EBITDA multiples are 6.0, 7.0 and 8.0. (a) Value the equity per share. (b) Using the exam's Table 1 P/E ratios (MGM 19, Disney 28, Pixar 35, Harrah's 14), find $k_E - g$ implied by each under the model $P/E = 1/(k_E - g)$ and say why averaging them to value Asteroid would be unwise.
8. **(Application)** In the Zizanic problem the costumes were bought for 0.5, but are already sold for 0.3, and the sale would be postponed by one year. At 11.75%, what is the present-value cost to the project? What would the NPV be if the sunk 1.5 were wrongly included?
9. **(Computation)** Zizanic's depreciable basis is 49.8. Compare (A) straight-line to zero over three years, with the 1.0 salvage fully taxed at 40% in year three, against (B) straight-line to a salvage value of 1.0 with no gain at sale. Find the tax cash flows each year and the present value at 11.75%.
10. **(Computation)** Value the sequel option ($S = 1.95$, $X = 2$, $T = 3$, $r = 2\%$) at $\sigma = 30\%$ and at $\sigma = 70\%$. Compare with the lower bound and with the 50% value 0.675. What volatility makes the option worth exactly the 0.722 needed to bring the WACC-based NPV to zero?
11. **(Proof)** Prove that a European call on a non-dividend-paying asset satisfies $C \ge \max\bigl(0,\ S - \mathrm{PV}(X)\bigr)$, using a portfolio argument.
12. **(Concept)** A studio evaluates a new film. Classify each item as relevant or irrelevant to the free cash flow, with a reason: (a) a nonrefundable \$0.2 million fee paid last month to a consultant; (b) a studio-owned building the film will use, which could otherwise be rented out for \$0.4 million a year; (c) an expected \$2 million drop in the box office of another film from the same studio; (d) interest on the loan that will finance the film; (e) an allocation of \$1 million of head-office overhead that is incurred whether or not the film is made; (f) \$0.5 million of working capital recovered at the end.
13. **(Computation)** How much additional pre-tax annual profit, in each of the three years, would Zizanic need from other films to reach zero NPV at the WACC of 11.011%? And at the all-equity rate 11.75%? Compare with the 1.5 already assumed.
14. **(Computation)** Asteroid's bonds carry a 5.5% annual coupon and trade at \$93.50 per \$100. Assuming (the exam does not say) a ten-year maturity, find the yield to maturity. Then compare the debt-to-value ratio using book debt (\$1 billion) with the one using market debt (\$935 million) against equity of \$2 billion.
15. **(Concept)** Question 7 of the exam says an advisor expects a premium over market value. Give three reasons, and explain which one is a statement about the required return rather than about cash flows.
16. **(Application)** Beyond the course: cross-check the asset beta for movies using MGM and Harrah's. Take monthly betas, equity values from Table 1 (shares times price), and the book debt as a proxy for market debt, with debt beta zero. Treat Harrah's as a pure casino business. (a) Unlever both. (b) MGM is 50% film; find the beta of its film half. (c) Find $k_A$ and the NPV of the Zizanic cash flows. (d) List three reasons not to trust the answer.

### Solutions

> **Solution 13.1**
>
> Form 1: $100(0.6) + 20 - 30 - 5 = 45$. Form 2: EBITD $= 120$, so $120(0.6) + 0.4(20) - 30 - 5 = 72 + 8 - 35 = 45$. Form 3: $\Delta\mathrm{NA} = 30 - 20 + 5 = 15$, so $60 - 15 = 45$.
>
> Subtracting after-tax interest gives $45 - 10(0.6) = 39$. The error is that interest is a financing flow: it belongs to the lenders, and the tax it saves is valued once, in WACC (through the factor $1-t$) or in the APV term. In the FCF it would be counted a second time.

> **Solution 13.2**
>
> Unlever: $0.9(0.9) = 0.81$, $1.3(0.65) = 0.845$, $1.1(0.8) = 0.88$. Average asset beta: $(0.81 + 0.845 + 0.88)/3 = 0.845$.
>
> Relever at $D/V = 0.4$: $E/V = 0.6$, so $\beta_E = 0.845/0.6 = 1.4083$.
>
> $k_A = 4\% + 0.845(5.5\%) = 8.6475\%$. $k_E = 4\% + 1.4083(5.5\%) = 11.7458\%$.
>
> WACC $= 0.4(4\%)(0.65) + 0.6(11.7458\%) = 1.04\% + 7.0475\% = 8.0875\%$.
>
> Check: $k_A - t\,w\,k_D = 8.6475\% - 0.35(0.4)(4\%) = 8.6475\% - 0.56\% = 8.0875\%$.

> **Solution 13.3**
>
> Constant debt of 20: $\mathrm{PV}(\mathrm{TS}) = tD = 0.4(20) = 8.0$. Annual saving: $0.4(0.06)(20) = 0.48$, a perpetuity discounted at $k_D = 6\%$: $0.48/0.06 = 8$.
>
> Constant debt ratio: $t\,D\,k_D/k_A = 0.48/0.10 = 4.8$.
>
> The difference (3.2) arises because in the second case the debt rises and falls with project value, so the saving is as risky as the project and is discounted at the higher rate $k_A$. A fixed-dollar debt gives a safe shield worth more.

> **Solution 13.4**
>
> (a) $x = 80(0.6) = 48$. Flat: $\mathrm{TV} = 48/0.09 = 533.33$. Growing: $\mathrm{TV} = (1.02 \times 48 - 0.02 \times 300)/0.07 = (48.96 - 6)/0.07 = 613.71$. With $T = 4$ and $1.09^4 = 1.41158$: present values $533.33/1.41158 = 377.83$ and $613.71/1.41158 = 434.77$.
>
> (b) With $\mathrm{NA} = 700$: $(48.96 - 14)/0.07 = 499.43$, below the flat value 533.33. The return on assets is $48/300 = 16\%$ in part (a), above $k = 9\%$, and $48/700 = 6.86\%$ in part (b), below $k$. In (a) growth earns more than it costs and adds value, in (b) it destroys value. (The exact threshold from Exercise 5 is $N = 48(1.09)/0.09 = 581.33$.)

> **Solution 13.5**
>
> (a) The numerator of the derivative by the quotient rule is $(x - N)(k-g) + [(1+g)x - gN]$. Expand: $xk - xg - Nk + Ng + x + gx - gN = x(1+k) - Nk$. The denominator is $(k-g)^2$.
>
> (b) The derivative is negative exactly when $x(1+k) < Nk$, i.e. $N > x(1+k)/k = 48(1.09)/0.09 = 581.33$. At that value of $N$ the terminal value is the same for every $g$.
>
> (c) $\mathrm{TV}(0.021) = (1.021 \times 48 - 0.021 \times 300)/0.069 = (49.008 - 6.3)/0.069 = 618.96$. $\mathrm{TV}(0.019) = (1.019 \times 48 - 0.019 \times 300)/0.071 = (48.912 - 5.7)/0.071 = 608.62$. The slope is $(618.96 - 608.62)/0.002 = 5170$. The formula gives $[48(1.09) - 300(0.09)]/0.07^2 = 25.32/0.0049 = 5167$. They agree.

> **Solution 13.6**
>
> From $k_A = w\,k_D + (1-w)k_E$ we get $(1-w)k_E = k_A - w\,k_D$. Then $\mathrm{WACC} = w\,k_D(1-t) + (1-w)k_E = w\,k_D - t\,w\,k_D + k_A - w\,k_D = k_A - t\,w\,k_D$.
>
> Numbers: $k_E = (9\% - 0.4 \times 5\%)/0.6 = 11.667\%$. WACC $= 0.4(5\%)(0.7) + 0.6(11.667\%) = 1.4\% + 7\% = 8.4\%$. Identity: $9\% - 0.3(0.4)(5\%) = 8.4\%$.

> **Solution 13.7**
>
> (a) Average multiple 7.0, EV $= 7 \times 90 = 630$, equity $= 630 - 200 = 430$, per share $430/40 = \$10.75$.
>
> (b) $1/19 = 5.26\%$ (MGM), $1/28 = 3.57\%$ (Disney), $1/35 = 2.86\%$ (Pixar), $1/14 = 7.14\%$ (Harrah's). Under the model, P/E differences reflect differences in $k_E - g$. These firms differ in growth, in business mix (Harrah's is not in films) and in leverage, which raises $k_E$ (Pixar has no debt, MGM has more debt than equity). So an average of P/E ratios would mix unlike growth, risk and leverage, and Asteroid has no earnings figure in the exam anyway.

> **Solution 13.8**
>
> The project receives 0.3 one year later instead of today, so the cost is $0.3 - 0.3/1.1175 = 0.3 - 0.2685 = 0.0315$. The 0.5 purchase price is irrelevant (sunk). The loss is tiny: one year of the return on 0.3.
>
> Including the sunk 1.5 would give $-1.2204 - 1.5 = -2.72$, a decision error produced by an accounting illusion: the 1.5 is gone whichever way Rock decides.

> **Solution 13.9**
>
> (A) Depreciation $49.8/3 = 16.6$; tax saving $0.4 \times 16.6 = 6.64$ in years 1 to 3; year 3 also pays tax on the gain: $0.4 \times 1.0 = 0.4$. Cash tax flows: $6.64, 6.64, 6.24$. Total $19.52$.
>
> (B) Depreciation $(49.8 - 1)/3 = 16.2667$; saving $0.4 \times 16.2667 = 6.5067$ per year, total $19.52$; no tax on the sale.
>
> The totals are equal. Present values at 11.75%: (A) $6.64/1.1175 + 6.64/1.1175^2 + 6.24/1.1175^3 = 5.942 + 5.317 + 4.471 = 15.730$; (B) $6.5067(1/1.1175 + 1/1.1175^2 + 1/1.1175^3) = 15.695$. (A) is better by 0.035 because of timing. If the gain were taxed at a lower rate than 40%, as the key assumes, (A) would gain further.

> **Solution 13.10**
>
> With $\mathrm{PV}(X) = 1.8846$, $\ln(1.95/1.8846) = 0.03409$.
>
> $\sigma = 30\%$: $\sigma\sqrt{T} = 0.5196$, $d_1 = 0.03409/0.5196 + 0.2598 = 0.3254$, $d_2 = -0.1942$, $N(d_1) = 0.6276$, $N(d_2) = 0.4230$; $C = 0.6276(1.95) - 0.4230(1.8846) = 1.2238 - 0.7972 = 0.4265$.
>
> $\sigma = 70\%$: $\sigma\sqrt{T} = 1.2124$, $d_1 = 0.02812 + 0.6062 = 0.6343$, $d_2 = -0.5781$; $N(d_1) = 0.7371$, $N(d_2) = 0.2816$; $C = 1.4373 - 0.5307 = 0.9066$.
>
> The lower bound is $1.95 - 1.8846 = 0.0654$. Values rise from 0.4265 (30%) through 0.675 (50%) to 0.907 (70%), all above the bound. The volatility that gives exactly 0.7224 is about 54%; this is found by trial (or a root finder), because $C$ is increasing in $\sigma$.

> **Solution 13.11**
>
> Compare two portfolios at date $T$. Portfolio A: one call plus a riskless bond worth $\mathrm{PV}(X)$ today, which pays $X$ at $T$. Portfolio B: one unit of the asset. At $T$, A is worth $\max(S_T - X, 0) + X = \max(S_T, X) \ge S_T$, which is the value of B. Since A is always worth at least as much as B, no-arbitrage requires A to cost at least as much today: $C + \mathrm{PV}(X) \ge S$, so $C \ge S - \mathrm{PV}(X)$. (The asset pays nothing before $T$, so B delivers nothing else.) And $C \ge 0$ because the holder is never forced to exercise. So $C \ge \max(0, S - \mathrm{PV}(X))$. For Zizanic2, this gives 0.0654, about 0.065.

> **Solution 13.12**
>
> (a) Irrelevant: sunk. (b) Relevant: an opportunity cost, the \$0.4 million forgone rent each year (after tax). (c) Relevant: cannibalisation, a \$2 million negative incremental cash flow. (d) Irrelevant to the FCF: financing, handled in WACC or APV. (e) Irrelevant: it is incurred anyway, an allocation and not an incremental flow. (f) Relevant: a cash inflow, discounted from the year in which it is recovered.

> **Solution 13.13**
>
> Each extra pre-tax dollar adds $0.6$ after tax. Annuity factors: at 11.011%, $1/1.11011 + 1/1.11011^2 + 1/1.11011^3 = 2.4433$ (so $0.6 \times 2.4433 = 1.4660$ per unit); at 11.75% the factor is $2.4122$ ($0.6 \times 2.4122 = 1.4473$ per unit).
>
> WACC: $x = 0.7224/1.4660 = 0.493$ (about 0.49 per year). All-equity: $x = 1.2204/1.4473 = 0.843$ (about 0.84 per year).
>
> So Zizanic needs only 0.49 to 0.84 more per year from its other films, against 1.5 already assumed and 2.0 the base level: a fairly modest error in that forecast flips the sign.

> **Solution 13.14**
>
> Solve $\sum_{s=1}^{10} 5.5/(1+y)^s + 100/(1+y)^{10} = 93.5$. At $y = 6.4\%$ the ten-year annuity factor is 7.2226 and the price is $5.5(7.2226) + 100/1.064^{10} = 39.72 + 53.78 = 93.50$. So $y \approx 6.40\%$ (found with a root finder), above the 5.5% coupon, as the price below par says it must be. It is also above the 5.8% of the Harrah's issue, so the exam's 5.8% is the key's chosen proxy, not an inference from this bond; the answer depends on the assumed maturity.
>
> Book debt gives $D/V = 1/(1+2) = 33.3\%$; market debt gives $0.935/2.935 = 31.86\%$. Use market values: the weights should reflect what the claims are worth today.

> **Solution 13.15**
>
> (1) Diversification: the family, once undiversified, should require a higher return than a diversified buyer, which lowers the value *to them* relative to the value to a diversified investor. This is the reason about the *required return* (the discount rate). (2) Better management, cost cutting and synergies: a statement about cash flows. (3) Empirical evidence that premiums are paid in acquisitions: not a reason that applies to this firm in particular.

> **Solution 13.16**
>
> (a) MGM equity $= 155 \times 33 = 5{,}115$ million; $\beta_A = 1.2 \times 5115/(5115 + 5200) = 0.5951$. Harrah's equity $= 110 \times 39 = 4{,}290$ million; $\beta_A = 0.9 \times 4290/(4290 + 3500) = 0.4956$.
>
> (b) $0.5951 = 0.5 f + 0.5(0.4956)$, so $f = 0.6945$.
>
> (c) $k_A = 2\% + 0.6945(7.5\%) = 7.21\%$. NPV $= -50.1 + 34.74/1.0721 + 12.34/1.0721^2 + 11.04/1.0721^3 = -50.1 + 32.40 + 10.74 + 8.96 = +2.00$.
>
> (d) Reasons for caution: the proportions of film business are not defined (revenue? value?) and are applied to values; book debt stands in for market debt, and debt betas are not zero for rated debt such as MGM's BB; the other businesses of MGM differ from Harrah's; and movies are risky and hit-driven, so the asset betas of diversified firms understate the risk of a single film. The result should be read as a warning that the decision hinges on the comparables, not as a better estimate.

## 13.11 Summary

The valuation toolkit of Finance Theory II fits in one chain. Start with incremental, unlevered, after-tax free cash flows, $\mathrm{FCF} = \mathrm{EBIT}(1-t) + \mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC}$, ignoring sunk costs, counting opportunity costs, including the project's end-of-life cash flows and leaving all financing out. Discount at a rate set by business risk: unlever comparables' betas to get $\beta_A$, then either (APV) discount at $k_A$ and add the present value of the tax shield, or (WACC) relever at the project's target debt ratio and discount at $\mathrm{WACC} = w\,k_D(1-t) + (1-w)k_E$, which equals $k_A - t\,w\,k_D$ when the ratio is constant. Add the value of real options on top of the base DCF, treating them as calls with $S$, $X$, $T$, $\sigma$ and $r$, and care most about the volatility. For a whole company, forecast to a stable horizon and add a terminal value; check it with the EVA test (growth helps if the return on net assets exceeds the cost of capital), with implied multiples and with its share of total value. Use multiples as a discipline on the DCF, remembering that they assume the same growth, risk and leverage.

The Asteroid Pictures final shows the chain at work: $k_A = 11.75\%$, WACC $= 11.01\%$, free cash flows $-50.1, 34.74, 12.34, 11.04$, NPV $-1.22$, WACC value $-0.72$, APV $-0.15$ to $-0.33$ depending on the shield assumption, a sequel option worth about 0.68 and a debatable total. The lesson is not the sign of one number but how it depends on the comparables, the debt policy and the volatility.

- FCF excludes financing; WACC and APV include it once, never twice.
- The discount rate belongs to the project, not to the firm: use incremental debt, comparable-based betas and the marginal tax rate.
- A shield as safe as the debt is discounted at $k_D$ (constant dollar debt); a shield that moves with value is discounted at $k_A$ (constant debt ratio).
- A real option is a call; the DCF is its lower bound, and volatility is the key input.
- Terminal value is $[(1+g)\,\mathrm{EBIT}(1-t) - g\,\mathrm{NA}]/(k-g)$; growth adds value only if the return on assets beats the cost of capital.
- Multiples assume the same growth, risk and leverage; use them to discipline, not replace, the DCF.
- Read every answer, including an answer key, together with its assumptions and recompute it.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003 (Prof. Dirk Jenter and Prof. Katharina Lewellen): https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/
- Lecture 24, "Wrap-up of 15.402" (Jenter), including the roadmap of Part II, the course-conclusion slides, valuation by multiples and the pros and cons of comparables.
- Lecture 24b, "Wrap-up of Valuation" (Lewellen, May 14, 2003): free cash flows, APV and WACC recipes, real options, terminal values, EVA, multiples and the valuation conclusions.
- Final Examination, "Asteroid Pictures, Inc." (15.402, Fall 2002, courtesy of Prof. John Chalmers, used with permission) and its Solution Outline. Exercises 8 to 10, 13 and 14 are adapted from the data of this exam; the cross-checks in Section 13.9 and Exercise 16 are the author's own work (Beyond the course).
- Supplementary, not course material: the explicit derivations of the terminal-value derivative, the clean return-on-assets terminal value, and the identity $\mathrm{WACC} = k_A - t\,w\,k_D$ are the author's exposition of statements made in the lectures.
