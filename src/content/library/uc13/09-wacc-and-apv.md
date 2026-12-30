## 9.1 Valuing a project that is financed by debt and equity

A company is deciding whether to build a new plant. Chapter 8 showed how to forecast the plant's free cash flows: the after-tax cash the plant throws off once its own investment needs are paid, computed *as if the plant were financed entirely by equity*. That last phrase is deliberate. Free cash flow ignores interest payments, so it is the same number whether the plant is paid for with shares, with a bank loan or with any mixture.

But real projects are financed with a mixture, and the mixture matters for one reason the earlier chapters made precise. Interest is deductible from taxable income, so a project that carries debt pays less tax than the same project financed with equity. Chapter 3 called the saving the *interest tax shield* and showed that, for a firm that pays taxes,

$$
V_L = V_U + \mathrm{PV}(\text{interest tax shields}),
$$

where $V_U$ is the value of the unlevered (all-equity) project and $V_L$ the value of the levered one. Free cash flows do not contain the tax shield. So if we discount free cash flows at the rate an all-equity investor would require, we get $V_U$, and we have left out part of what the project is worth.

The cost-of-capital lecture of 15.402 (Lecture 14b) frames the job exactly this way. To value a project financed by both debt and equity we calculate expected free cash flows, discount them at a rate that reflects the opportunity costs of *all* capital suppliers, and incorporate the interest tax shields. There are two ways to do the last step:

- **Adjust the discount rate**: lower the rate at which the free cash flows are discounted, so that the tax saving shows up as a smaller denominator. This is the **weighted average cost of capital (WACC)** method.
- **Adjust the cash flows**: value the project as if it were all-equity financed, then add the present value of the tax shields (and any other side effects of financing) as separate pieces. This is the **adjusted present value (APV)** method.

Both methods start from the same free cash flows. They differ only in where the financing benefit enters. When they are implemented consistently they give the same answer, and Section 9.11 proves it on a project whose debt changes every year. When their assumptions are stretched, they can give different answers, and knowing which one breaks first is a large part of practical valuation.

A second problem runs through the whole chapter: neither method works until we know the right discount rates, and the project usually has no traded securities from which to read them. The lecture's answer is to borrow risk estimates from *comparable* firms, strip out the effect of their particular capital structures (unlevering), and put back the effect of the project's own capital structure (relevering). That procedure, built on the asset beta of Chapter 2, is the bridge between financial theory and a number you can put in a spreadsheet.

A note on notation. Chapter 2 wrote $r_D$, $r_E$ and $r_A$ for the expected returns on debt, equity and the firm's assets. The valuation lectures write the same quantities as $k_D$, $k_E$ and $k_A$, with $k$ standing for "cost of capital", and this chapter follows the lectures. They mean the same thing: in an efficient market the expected return investors require on a claim is the cost to the firm of raising money through that claim. The corporate tax rate is $t$, as in Chapter 3.

## 9.2 The weighted average cost of capital

### The formula

Picture the project as a small company of its own, financed with debt of market value $D$ and equity of market value $E$. Its total value is $V = D + E$. The lenders require an expected return $k_D$ on their claim and the shareholders require $k_E$. The lecture defines the weighted average cost of capital as

$$
\mathrm{WACC} = k_D\,(1 - t)\,\frac{D}{D + E} + k_E\,\frac{E}{D + E} .
$$

Every symbol deserves a sentence.

- $D/(D + E)$ and $E/(D + E)$ are the **weights**: the fractions of the project's market value financed by debt and by equity. They add up to 1. We often shorten them to $D/V$ and $E/V$.
- $k_D$ is the **cost of debt**: the expected return lenders require on the project's debt.
- $k_E$ is the **cost of equity**: the expected return shareholders require, given the risk that the project's leverage loads onto them.
- $t$ is the **marginal corporate tax rate**: the tax saved on one more dollar of interest.
- The factor $(1 - t)$ on the debt term is where the tax shield lives. Each dollar of interest costs the shareholders only $1 - t$ dollars after tax, because it reduces the tax bill by $t$ dollars. So the *after-tax* cost of debt is $k_D(1 - t)$.

Without the $(1 - t)$, the formula is simply the expected return on a portfolio holding all the project's debt and all its equity, which Chapter 2 showed equals the expected return on the assets, $k_A$. With taxes, the WACC comes out *below* $k_A$, and that gap is exactly how the tax shield gets into the valuation.

### How the method works

The lecture's recipe has two steps.

1. Generate the free cash flows $\mathrm{FCF}_1, \mathrm{FCF}_2, \ldots$ of the project, computed as if it were all-equity financed.
2. Discount them at the WACC.

$$
V_0 = \sum_{s = 1}^{\infty} \frac{\mathrm{FCF}_s}{(1 + \mathrm{WACC})^s}, \qquad \mathrm{NPV} = V_0 - I_0 ,
$$

where $I_0$ is the initial outlay. When the free cash flow is a level perpetuity, $V_0 = \mathrm{FCF}/\mathrm{WACC}$; when it grows at a constant rate $g < \mathrm{WACC}$ from a first-year value $\mathrm{FCF}_1$, $V_0 = \mathrm{FCF}_1/(\mathrm{WACC} - g)$.

> **Worked example 9.1: a perpetual project valued with WACC**
>
> A firm is considering a project that costs \$90 million today and is expected to earn before-tax profits of \$16 million a year forever, with no further investment needed. The tax rate is 25%. The firm plans to finance projects of this type with a target debt-to-value ratio of 40%; lenders charge 6% on such debt, and shareholders of a business with this risk and this leverage require 14%.
>
> *Free cash flow.* With no investment or depreciation to adjust for, the free cash flow is the after-tax profit of the all-equity project: $16 \times (1 - 0.25) = 12$ million a year. Interest is *not* subtracted.
>
> *WACC.* $\mathrm{WACC} = 0.40 \times (1 - 0.25) \times 6\% + 0.60 \times 14\% = 1.80\% + 8.40\% = 10.20\%$.
>
> *Value and NPV.* $V_0 = 12/0.102 = 117.647$ million, so $\mathrm{NPV} = 117.647 - 90 = 27.647$ million. Accept.
>
> *Sanity check.* Had we ignored taxes in the discount rate, the rate would be $0.40 \times 6\% + 0.60 \times 14\% = 10.80\%$ and the value $12/0.108 = 111.111$ million. The difference of 6.536 million is the value of the tax shields that the WACC method has folded into its lower rate. Section 9.10 recovers the same 6.536 million directly, as a separate piece.

The lecture's own example has the same shape with different numbers (Lecture 14b): a \$100 million outlay, \$25 million of perpetual before-tax profit, a 40% tax rate, a 25% target debt ratio, a 7% interest rate and a 12% cost of equity, giving a WACC of 10.05% and an NPV of \$49.25 million. Exercise 2 asks you to redo a variant of it.

## 9.3 Why WACC works: a derivation from first principles

The WACC formula looks like a plausible average, and plausibility is dangerous in finance. Why should discounting all-equity cash flows at a tax-adjusted average of two required returns give the value of a levered project? The lecture answers with a one-period argument that is worth doing slowly, because it shows exactly which assumptions the formula needs.

### The setting

Consider a project that lasts one year and stands alone, financed as a separate firm.

- At the end of the year the project produces an expected cash flow $X_1$ before interest and taxes, and then ends. (To keep the algebra clean, all of $X_1$ is taxable income: there is no depreciation.)
- Today it has debt outstanding with market value $D_0$ and equity with market value $E_0$, so its value is $V_0 = D_0 + E_0$.
- Lenders expect a return $k_D$ and shareholders expect $k_E$. The tax rate is $t$.

If the project were all-equity financed, its after-tax cash flow would be $(1 - t)X_1$. That is its free cash flow. The question is: what single rate $r$ turns this free cash flow into today's value $V_0$ of the *levered* project? By definition of $r$,

$$
V_0 = \frac{(1 - t)X_1}{1 + r}
\qquad\Longleftrightarrow\qquad
r = \frac{(1 - t)X_1 - V_0}{V_0} .
$$

### Following the cash

At the end of the year three parties are paid out of $X_1$.

- **Lenders** receive their principal plus interest. Their expected payment is $D_0(1 + k_D)$, by the definition of $k_D$ as the expected return on a claim worth $D_0$ today.
- **The government** taxes the project's income after the interest deduction: tax $= t(X_1 - k_D D_0)$.
- **Shareholders** receive whatever is left: $X_1 - D_0(1 + k_D) - t(X_1 - k_D D_0)$.

The shareholders' expected payment must also equal $E_0(1 + k_E)$, by the definition of $k_E$. So

$$
E_0(1 + k_E) = X_1 - D_0 - k_D D_0 - t X_1 + t\,k_D D_0 = (1 - t)X_1 - D_0 - (1 - t)k_D D_0 .
$$

Each step is just expanding the brackets: $-D_0(1 + k_D) = -D_0 - k_D D_0$, and $-t(X_1 - k_D D_0) = -tX_1 + t k_D D_0$; then $X_1 - tX_1 = (1 - t)X_1$ and $-k_D D_0 + t k_D D_0 = -(1 - t)k_D D_0$.

Now subtract $E_0$ from both sides and move the debt term to the left:

$$
k_E E_0 + (1 - t)\,k_D D_0 = (1 - t)X_1 - D_0 - E_0 = (1 - t)X_1 - V_0 .
$$

The left side is the after-tax expected return paid to all capital suppliers in dollars; the right side is the expected increase in value from year 0 to year 1, measured on the all-equity cash flow. Divide by $V_0$:

$$
k_E\,\frac{E_0}{V_0} + (1 - t)\,k_D\,\frac{D_0}{V_0} = \frac{(1 - t)X_1 - V_0}{V_0} = r .
$$

> **Theorem 9.1 (WACC is the right discount rate for free cash flows)**
>
> For a one-period stand-alone project with debt $D_0$ and equity $E_0$ at market values, expected returns $k_D$ and $k_E$, and corporate tax rate $t$ on income after interest, where the debt is not expected to default (so the interest paid is $k_D D_0$) and the interest deduction can always be used, the rate $r$ that discounts the all-equity after-tax cash flow $(1 - t)X_1$ to the levered value $V_0 = D_0 + E_0$ is
>
> $r = \mathrm{WACC} = k_D(1 - t)\,D_0/V_0 + k_E\,E_0/V_0$.

The proof is the chain of equalities above. ∎

Notice what the derivation used and what it did not. It did not use the CAPM or any model of risk; it used only the definitions of $k_D$ and $k_E$ as expected returns and the accounting of who gets paid. It did use **market values** $D_0$ and $E_0$ (because returns are earned on market values) and the **marginal** tax rate on the interest deduction (because $t$ multiplies $k_D D_0$). And the weights are those of *this project*, not of anything else.

> **Worked example 9.2: checking Theorem 9.1 with numbers**
>
> A one-year project will produce an expected 183 before interest and taxes. The tax rate is 40%. It has debt worth 50 on which lenders expect 6%, and equity worth 50 on which shareholders expect 16%.
>
> *Lenders* expect $50 \times 1.06 = 53$. *Taxes*: interest is $0.06 \times 50 = 3$, so tax is $0.40 \times (183 - 3) = 72$. *Shareholders* expect $183 - 53 - 72 = 58 = 50 \times 1.16$. The numbers are consistent.
>
> *Free cash flow*: $(1 - 0.40) \times 183 = 109.8$. The rate that discounts it to $V_0 = 100$ is $r = 109.8/100 - 1 = 9.8\%$.
>
> *WACC*: $0.06 \times 0.60 \times 0.5 + 0.16 \times 0.5 = 1.8\% + 8\% = 9.8\%$. They agree.
>
> Where did the money go? Investors receive $53 + 58 = 111$ in total, which is $1.2$ more than the free cash flow of 109.8. That 1.2 is the tax shield $t\,k_D D_0 = 0.40 \times 3$. The WACC method never adds it explicitly; it builds it into the smaller rate.

### Beyond one period

The same accounting works period by period for a project that lives many years, provided we read $D_s$ and $E_s$ (with $s$ counting years, since $t$ is taken by the tax rate) as the market values at the start of each year and include next year's values in the "payoff". Section 9.11 carries this out: if the weights and costs are recomputed every year, discounting free cash flows year by year at that year's WACC gives exactly the right value. If the debt ratio $D/V$ and the costs of capital are constant over time, the WACC is constant too, and one rate does the whole job. That second case is the one the formula is usually used for, and it is the source of its main limitation (Section 9.9).

## 9.4 A warning: the cost of capital belongs to the project

### The tempting intuition

Most managers who use WACC explain it like this: "To be valuable, a project should return more than it costs us to raise the money, and what it costs us to raise money is our WACC." The lecture prints this sentence in a box headed with three exclamation marks and states plainly that the intuition is wrong. Using WACC this way is sometimes fine, but only by accident, and sometimes it is wrong both conceptually and practically, giving a result far off the mark.

What is wrong with it? Theorem 9.1 says the right discount rate uses the debt and equity *of the project as a stand-alone firm*: the debt the project could support, the return lenders would demand on debt backed by this project alone, the return shareholders would demand for bearing this project's risk. None of those is "our" cost of financing. Discount rates are project-specific because opportunity costs are project-specific: the investors who fund the project could instead buy a portfolio of traded securities with the same risk, and that alternative, not the firm's history, sets the hurdle.

The firm's own WACC is the right rate for a project only when two conditions hold together (Lecture 14b's discussion of General Electric):

- the project has the same basic risk as the rest of the company, so the company is a good comparable for its project; and
- the project will be financed in the same way as the rest of the company.

A firm expanding the scale of *all* its operations meets both conditions. A firm expanding into only one of its many businesses usually does not.

### The General Electric illustration

The lecture computes GE's WACC from a 6% risk-free rate, an 8% market risk premium, an equity beta of 1.10, a 7.5% cost of debt, a debt ratio $D/V$ of 0.06 and a 35% tax rate:

$$
k_E = 6\% + 1.10 \times 8\% = 14.8\%, \qquad
\mathrm{WACC} = 0.06 \times 7.5\% \times (1 - 0.35) + 0.94 \times 14.8\% = 0.29\% + 13.91\% = 14.2\% .
$$

(The slide prints the equity weight as ".094"; the weight must be $1 - 0.06 = 0.94$, and the 14.2% total confirms it.) GE's businesses ranged from financial services and power systems to aircraft engines, plastics, appliances and broadcasting. A single 14.2% is an average over all of them. It is too high for the safe businesses and too low for the risky ones. The lecture's summary is the sentence to remember: the cost of capital is an attribute of an *investment*, not of the company, and few companies have a single WACC they can use for all their businesses.

> **Worked example 9.3: the firm-wide hurdle rate accepts and rejects the wrong projects**
>
> Halvorsen Industries is all-equity financed, so its WACC equals its cost of equity. Half its value is in a regulated pipeline business with asset beta 0.5 and half in a software business with asset beta 1.4. Its overall beta is the value-weighted average $0.5 \times 0.5 + 0.5 \times 1.4 = 0.95$. The risk-free rate is 5% and the market risk premium is 6%, so the firm's cost of capital is $5\% + 0.95 \times 6\% = 10.7\%$.
>
> Two projects each cost 100 and produce level perpetual free cash flows.
>
> *Project S* (software, beta 1.4) produces 12 a year, an internal rate of return of 12%. Its proper rate is $5\% + 1.4 \times 6\% = 13.4\%$, so its value is $12/0.134 = 89.55$ and its NPV is $-10.45$. At the firm-wide 10.7% it would appear to be worth $12/0.107 = 112.15$, an NPV of $+12.15$.
>
> *Project U* (pipeline, beta 0.5) produces 9.5 a year, an internal rate of return of 9.5%. Its proper rate is $5\% + 0.5 \times 6\% = 8\%$, so its value is $9.5/0.08 = 118.75$ and its NPV is $+18.75$. At 10.7% it would appear to be worth $9.5/0.107 = 88.79$, an NPV of $-11.21$.
>
> The firm-wide rate gets *both* decisions wrong: it accepts a project that destroys 10.45 and rejects one that creates 18.75. Over time a firm that does this drifts towards riskier businesses that do not pay for their risk.

The figure below generalises the example. The horizontal axis is a project's asset beta and the vertical axis its expected return (its internal rate of return, for a perpetuity). The upward-sloping line is the project-specific required return $k_A = r_f + \beta_A \times \text{MRP}$; the flat line is the firm-wide rate of 10.7%. Projects above the sloping line create value. Notice the two shaded wedges: risky projects between the two lines (above 10.7% but below their own required return) are wrongly accepted, and safe projects between the lines on the left are wrongly rejected. The lines cross at beta 0.95, the firm's own beta: only a project as risky as the firm is judged correctly by the firm's rate.

<!-- visual:f9-1 -->

> **Warning: the two places the firm's WACC sneaks back in**
>
> The mistake is not only "using the firm's rate for a different business". It also appears when a firm with a low WACC (because it is safe or heavily levered) acquires a risky target and values it at the acquirer's rate, and when a division argues that its project should be judged against the corporate rate "because the corporation is raising the money". In each case the question to ask is the lecture's: what would investors require if *this project* were a separate firm?

## 9.5 The ingredients: target leverage, cost of debt and the tax rate

Theorem 9.1 tells us *which* quantities go into the WACC: the market-value weights, costs of capital and tax rate of the project as a stand-alone firm. This section takes them one at a time, following the order of the lecture.

### The debt ratio D/V

The weight $D/(D + E)$ should be the **target capital structure, in market values, for the particular project under consideration**. Each part of that sentence rules something out.

*Market values*, because the derivation of Section 9.3 uses the values on which investors earn their returns, not book values.

*Target*, because the WACC is applied to the whole future life of the project, so what matters is the debt ratio the project will sustain on average, not a temporary position.

*For the project*, which excludes the two mistakes the lecture names.

**Common mistake 1: using the debt ratio of the firm undertaking the project.** A cautious software company that keeps almost no debt and wants to build an office tower should not value the tower as if it could support only software-company leverage. An office tower with long leases can carry far more debt, and that debt capacity, with its tax shields, is part of what the tower is worth. Conversely a utility should not value a speculative venture as if it could borrow like a utility.

**Common mistake 2: using the debt ratio of the project's own financing.** Suppose the firm happens to pay for the project entirely with a new bank loan. Plugging $D/V = 100\%$ into the formula gives $\mathrm{WACC} = k_D(1 - t)$, the after-tax interest rate. With a 6% loan and a 25% tax rate that is 4.5%, which is below the rate on government bonds. A risky project does not become safer than the government because of how this month's cheque was written. The loan is not really secured by the project alone: the lenders lent against the whole firm, and the project uses up some of the firm's debt capacity while adding some of its own. What the project contributes is the debt it can support *on its own*, which is the target ratio.

The lecture adds a caveat that we adopt for the rest of the course: *we assume that the target for a combination of businesses A and B is the result of combining the target for A and the target for B.* This is what lets us value a project by its own debt capacity and then add it to the firm. It is acceptable most of the time, though it can fail if combining businesses diversifies away enough risk to raise total debt capacity.

How do we find the target? The lecture lists three sources:

- **Comparables**: "pure plays", publicly traded firms operating in the same business as the project. There is a trade-off between the number and the quality of comparables: more firms average out noise, but less similar firms add bias.
- **The firm undertaking the project**, if the project is very much like the rest of the firm, so that the firm is itself a comparable.
- **Introspection, improved by a checklist**: the trade-off checklist of Chapter 3 (tax position, volatility, asset tangibility, growth opportunities, costs of distress) applied to the project.

### The cost of debt k_D

When the probability of default is low, the lecture recommends two approaches that should roughly agree:

- estimate $k_D$ with the CAPM, $k_D = r_f + \beta_D \times \text{MRP}$, where MRP is the market risk premium; empirical evidence suggests debt betas between 0.2 and 0.3;
- use the interest rate that lenders would charge to finance the project with the chosen capital structure.

When the probability of default is high, neither shortcut is safe. The interest rate on a risky loan is a *promised* yield, paid only if the borrower survives. The *expected* return to lenders is lower, because sometimes they receive less than promised. Using the promised yield as $k_D$ overstates the cost of debt, and we would need default probabilities to estimate expected cash flows to debtholders.

> **Worked example 9.4: expected versus promised return on debt**
>
> *Safe debt.* With a 5% risk-free rate, a 6% market risk premium and a debt beta of 0.25, the CAPM gives $k_D = 5\% + 0.25 \times 6\% = 6.5\%$.
>
> *Risky debt.* A one-year loan of 100 promises to repay 109, a promised yield of 9%. Lenders estimate a 5% chance of default, in which case they recover 60. The expected repayment is $0.95 \times 109 + 0.05 \times 60 = 103.55 + 3 = 106.55$, so the expected return is $6.55\%$. Using 9% as $k_D$ would overstate the cost of debt by 2.45 percentage points.
>
> The two numbers here happen to be close (6.5% and 6.55%): the expected return on the risky loan is about what the CAPM would require of debt with a beta of about 0.26. That is the sense in which the CAPM estimate, not the promised yield, belongs in the WACC.

### The marginal tax rate t

The tax rate is the **marginal** tax rate of the firm undertaking the project, or more precisely of the firm including the project, because that is the rate at which the extra interest deductions will save taxes. It is the marginal, not the average, rate. A firm with large tax-loss carry-forwards may face a statutory rate of 35% but save nothing on extra interest this year (Chapter 3). The lecture notes add that in practice the marginal rate is often not easily observable.

### The cost of equity k_E

The cost of equity cannot be looked up. Like the debt ratio, it must be estimated from comparables: pure plays in the project's industry, or the firm itself if it is a pure play. And here the lecture flags the main technical problem of the chapter: *a firm's capital structure affects its cost of equity*. Unless the comparables happen to have exactly the capital structure we want for the project, their costs of equity must be adjusted before we can use them. The adjustment rests on the distinction between business risk and financial risk.

## 9.6 Business risk, financial risk and the asset beta

### Two kinds of risk

A firm's shareholders bear two kinds of risk. **Business risk** comes from the assets: how sensitive the operating cash flows are to the economy. It is measured by the **asset beta** $\beta_A$, the beta the firm's equity would have if the firm had no debt (also called the unlevered or all-equity beta). **Financial risk** is the extra risk that leverage loads onto equity, measured by the gap $\beta_E - \beta_A$.

The lecture draws the conclusions that make comparables useful.

- Comparable firms have similar business risk, hence a similar asset beta and a similar unlevered cost of capital $k_A$.
- Comparable firms can have different financial risk if they have different capital structures, hence different equity betas and different costs of equity.
- In general the equity beta, and with it the cost of equity, increases with leverage.

So the thing to borrow from comparables is the asset beta, not the equity beta.

### The formulas, and the intuition behind them

Chapter 2 derived the leverage formulas in a world without taxes, from the fact that the assets are a portfolio of the debt and the equity. Lecture 14b states them side by side, for betas and for expected returns:

$$
\beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E, \qquad
k_A = \frac{D}{V}k_D + \frac{E}{V}k_E ,
$$

$$
\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D), \qquad
k_E = k_A + \frac{D}{E}(k_A - k_D) .
$$

The second line is the first solved for the equity terms: multiply $\beta_A = (D/V)\beta_D + (E/V)\beta_E$ by $V/E$ to get $(V/E)\beta_A = (D/E)\beta_D + \beta_E$, and use $V/E = 1 + D/E$. With taxes, Section 9.8 shows that the first formula still holds when the firm keeps its debt ratio $D/V$ constant, which is the case the course uses most of the time; a different formula applies when the firm keeps its debt *level* constant.

When debt is nearly riskless, $\beta_D \approx 0$, and the formulas simplify to

$$
\beta_A = \frac{E}{D + E}\,\beta_E
\qquad\Longleftrightarrow\qquad
\beta_E = \Big(1 + \frac{D}{E}\Big)\beta_A
\qquad\Longleftrightarrow\qquad
\beta_E - \beta_A = \frac{D}{E}\,\beta_A ,
$$

which is how the shortened lecture notes write them. The last form shows financial risk directly: it is proportional to the debt-to-equity ratio and to the business risk being leveraged.

Why does leverage raise the equity beta? The lecture's intuition: think of a project with $\beta_A > 0$ as producing two kinds of cash flow, some safe cash flows and some risky cash flows that move with the market. As the firm borrows (while the debt stays fairly safe), a larger part of the *safe* cash flows goes to the debtholders. What is left for the shareholders is more and more concentrated in the risky part, so it is increasingly correlated with the market.

The analogy also tells us where the usual conclusion breaks. If a project's cash flows were *negatively* correlated with the market ($\beta_A < 0$), increasing debt would make equity even more negatively correlated with the market, and the required return on equity would *fall* with leverage. "Leverage raises the cost of equity" is a statement about the typical case $\beta_A > \beta_D$, not a law. The formula covers both cases: $\beta_E - \beta_A = (D/E)(\beta_A - \beta_D)$ has the sign of $\beta_A - \beta_D$.

The figure below plots the formulas against the debt-to-equity ratio for a project with asset beta 1.0 and a debt beta of 0.25 (left panel), and the corresponding required returns with a 5% risk-free rate and a 6% market risk premium (right panel). Look at the left panel first: $\beta_A$ is flat, because leverage does not change what the assets do, while $\beta_E$ rises in a straight line. In the right panel, the no-tax WACC coincides with the flat $k_A$ line, while the after-tax WACC slopes gently downward.

<!-- visual:f9-2 -->

### Relation to Modigliani and Miller

The right panel is MM's Proposition (Chapter 2) in cost-of-capital form. Without taxes the WACC is the plain weighted average $k_D\,D/V + k_E\,E/V$, and the lecture notes show it is independent of leverage. Using the CAPM for each piece (the result does not depend on the CAPM, but it makes the algebra transparent):

$$
\begin{aligned}
\mathrm{WACC} &= \big[r_f + \beta_D\,\text{MRP}\big]\frac{D}{V} + \big[r_f + \beta_E\,\text{MRP}\big]\frac{E}{V}\\
&= r_f\Big(\frac{D}{V} + \frac{E}{V}\Big) + \Big[\beta_D\frac{D}{V} + \beta_E\frac{E}{V}\Big]\text{MRP}\\
&= r_f + \beta_A\,\text{MRP} = k_A .
\end{aligned}
$$

The second line collects the $r_f$ terms and the MRP terms; the third uses $D/V + E/V = 1$ and the asset-beta formula. The last expression contains no leverage at all.

This disposes of the **WACC fallacy**, which the lecture revisits here. The cost of debt is lower than the cost of equity: true. Does that mean projects should be financed with debt, to lower the average? No. As you tap into cheap debt, you raise the cost of equity, because equity's financial risk increases, and without taxes the two effects cancel exactly. Debt is "cheap" in the sense of a low required return, not in the sense of a good deal.

With taxes the WACC does decline with leverage, as in the right panel. The decline is not a bargain in cheap debt either; it is the tax shield, the government's smaller slice of the pie (Chapter 3), expressed as a lower discount rate. Section 9.8 derives the exact slope in the constant-$D/V$ case: $\mathrm{WACC} = k_A - t\,k_D\,D/V$.

## 9.7 Estimating a project's discount rate from comparables

### The procedure

Putting the pieces together, the lecture's recipe for the project's cost of equity has five steps.

1. Find comparables ("comps") for the project under consideration.
2. Unlever each comp's equity beta, using the comp's own $D/(D + E)$ and debt beta, to estimate its asset beta: $\beta_A = (E/V)\beta_E + (D/V)\beta_D$.
3. Use the comps' asset betas to estimate the project's asset beta, for example by taking the average.
4. Relever the project's estimated asset beta, using the project's target $D/(D + E)$, to estimate its equity beta under the assumed capital structure: $\beta_E = \beta_A + (D/E)(\beta_A - \beta_D)$.
5. Use the estimated equity beta to calculate the project's cost of equity: $k_E = r_f + \beta_E \times \text{MRP}$.

The lecture's remarks on the procedure are practical. Relevering formulas are just unlevering formulas run backwards. Most of the time we unlever *each* comp (one unlevering per comp), estimate *one* asset beta by averaging over the comps, possibly putting more weight on those we like best, and relever that single asset beta (just one relevering). And in the course we mostly use the formula for a constant $D/V$.

Why unlever each comp separately instead of averaging equity betas and debt ratios first? Because the relationship between equity beta and leverage is not linear in $D/V$: $\beta_E = \beta_A/(1 - D/V)$ when $\beta_D = 0$. Averaging equity betas of firms with very different leverage mixes their financial risks in a way that corresponds to no actual capital structure. Exercise 9 lets you measure the difference.

> **Worked example 9.5: the cost of capital for a cold-storage logistics project**
>
> A food distributor plans to build and operate a network of refrigerated warehouses, a business unlike its own. It finds three listed pure plays. The risk-free rate is 4.5%, the market risk premium 6%, the tax rate 25%.
>
> | Comp | Equity beta | $D/V$ | Debt beta | Asset beta |
> |---|---|---|---|---|
> | A | 1.30 | 0.40 | 0.25 | $0.60(1.30) + 0.40(0.25) = 0.880$ |
> | B | 0.95 | 0.10 | 0.20 | $0.90(0.95) + 0.10(0.20) = 0.875$ |
> | C | 1.60 | 0.55 | 0.30 | $0.45(1.60) + 0.55(0.30) = 0.885$ |
>
> *Step 3.* The equity betas range from 0.95 to 1.60, but the asset betas are almost identical. The comps have the same business risk and different financial risk. Average asset beta: $(0.880 + 0.875 + 0.885)/3 = 0.880$.
>
> *Step 4.* The distributor judges that the warehouse network can support a target debt ratio of 30% (so $D/E = 0.3/0.7 = 0.4286$), with a debt beta of 0.20. Relevered equity beta: $\beta_E = 0.880 + 0.4286 \times (0.880 - 0.20) = 0.880 + 0.2914 = 1.1714$.
>
> *Step 5.* $k_E = 4.5\% + 1.1714 \times 6\% = 11.529\%$. The cost of debt is $k_D = 4.5\% + 0.20 \times 6\% = 5.7\%$.
>
> *WACC.* $0.30 \times (1 - 0.25) \times 5.7\% + 0.70 \times 11.529\% = 1.2825\% + 8.0700\% = 9.3525\%$, about 9.35%.
>
> *Valuation.* The project costs 100 and is expected to produce a free cash flow of 8.0 next year, growing at 2% a year indefinitely. Its value is $8.0/(0.093525 - 0.02) = 108.81$, so the NPV is about $8.81$.
>
> *Sanity check.* The all-equity cost of capital is $k_A = 4.5\% + 0.880 \times 6\% = 9.78\%$, and $k_A - t\,k_D\,D/V = 9.78\% - 0.25 \times 5.7\% \times 0.30 = 9.78\% - 0.4275\% = 9.3525\%$, the same WACC by the shortcut of Section 9.8.

In the interactive below you can change any comp's equity beta, debt ratio or debt beta, the project's target debt ratio, and the formula used for unlevering. Try two experiments. First, raise comp C's debt ratio to 0.70 without changing its equity beta, and watch its asset beta (and the average) fall: a comp's equity beta can only be interpreted together with its leverage. Second, slide the project's target debt ratio from 0 to 0.6: the cost of equity climbs steeply, yet the WACC falls only gently, because the climbing cost of equity is almost exactly offset by the shift towards debt; what remains is the tax shield.

<!-- visual:i9-1 -->

### Industry costs of capital

Lecture 14b shows a table of industry capital structures, betas and WACCs, computed with a 6% risk-free rate, an 8% market risk premium, a 7.5% cost of debt and a 35% tax rate. The table is reproduced below with one added column: the asset beta implied by $\beta_A = (1 - D/V)\beta_E$, the $\beta_D = 0$ unlevering formula, which reproduces the lecture's asset betas.

| Industry | Debt ratio (%) | Equity beta | Asset beta (slide) | $(1 - D/V)\beta_E$ | WACC (%) |
|---|---|---|---|---|---|
| Electric and gas | 43.2 | 0.58 | 0.33 | 0.329 | 8.1 |
| Food production | 22.9 | 0.85 | 0.66 | 0.655 | 11.0 |
| Paper and plastic | 30.4 | 1.03 | 0.72 | 0.717 | 11.4 |
| Equipment | 19.1 | 1.02 | 0.83 | 0.825 | 12.4 |
| Retailers | 21.7 | 1.19 | 0.93 | 0.932 | 13.2 |
| Chemicals | 17.3 | 1.34 | 1.11 | 1.108 | 14.7 |
| Computer software | 3.5 | 1.33 | 1.28 | 1.283 | 16.2 |
| Average of all industries | 21.5 | 1.04 | 0.82 | 0.816 | 12.3 |

The WACC column follows from $0.075 \times (1 - 0.35) \times D/V + (6\% + 8\% \times \beta_E)(1 - D/V)$. For electric and gas: $0.432 \times 4.875\% + 0.568 \times (6\% + 4.64\%) = 2.106\% + 6.044\% = 8.15\%$, printed as 8.1%.

Three lessons are visible. First, the ranking by asset beta (business risk) runs from utilities to software, and the WACCs follow it closely. Second, equity betas compress the differences: utilities and paper have equity betas much closer to the average than their asset betas, because the low-risk industries carry the most debt, which is exactly the trade-off theory's prediction (Chapter 3). Third, computer software and chemicals have nearly equal equity betas (1.33 and 1.34) but quite different business risk (1.28 and 1.11), because chemicals companies borrow more. Comparing equity betas across industries without unlevering would hide this.

The figure below draws the table: for each industry a pair of bars, the equity beta and the asset beta, with the debt ratio printed above. The length of the gap between the two bars is the financial risk.

<!-- visual:f9-3 -->

## 9.8 Where the unlevering formulas come from

The lecture's appendices derive two versions of the unlevering formula with taxes. They differ in one assumption about debt policy: does the firm keep its debt *ratio* constant, rebalancing as its value moves, or does it keep its debt *level* constant? Both derivations use the same two facts about a firm with perpetual expected cash flows.

**Fact 1 (value additivity, MM with taxes).** Debt and equity together are worth the all-equity firm plus the tax shields: $E + D = V_{\text{all-equity}} + \mathrm{PVTS}$. If the firm's expected operating cash flow before interest and taxes is $X$ every year, the all-equity firm's free cash flow is $(1 - t)X$, and $k_A$ is by definition the rate that discounts it: $V_{\text{all-equity}} = (1 - t)X/k_A$.

**Fact 2 (cash sharing).** Each year, the free cash flow plus the year's tax shield is what is paid to the two groups of investors. With the debt and equity values constant over time, each group's expected payment equals its required return times its value:

$$
\underbrace{(1 - t)X}_{\text{after-tax cash flow if all equity}} + \underbrace{t\,k_D D}_{\text{annual tax shield}} = \underbrace{k_D D}_{\text{expected payment to debt}} + \underbrace{k_E E}_{\text{expected payment to equity}} .
$$

### Constant debt ratio

> **Theorem 9.2 (unlevering with a constant debt ratio)**
>
> For a firm with perpetual expected cash flows that keeps $D/V$ constant, so that the tax shield is as risky as the assets and $\mathrm{PVTS} = t\,k_D D/k_A$,
>
> $k_A = k_D\,\dfrac{D}{D + E} + k_E\,\dfrac{E}{D + E}$ and $\beta_A = \beta_D\,\dfrac{D}{D + E} + \beta_E\,\dfrac{E}{D + E}$.
>
> Consequently $\mathrm{WACC} = k_A - t\,k_D\,\dfrac{D}{D + E}$.

**Proof.** By Fact 1, $E + D = (1 - t)X/k_A + t\,k_D D/k_A$, so $k_A(E + D) = (1 - t)X + t\,k_D D$. By Fact 2 the right side equals $k_D D + k_E E$. Hence $k_A(E + D) = k_D D + k_E E$; dividing by $E + D$ gives the first formula. Every expected return here is linear in its beta under the CAPM ($k = r_f + \beta\,\text{MRP}$); substituting and using $D/V + E/V = 1$, the $r_f$ terms cancel and dividing by MRP gives the beta formula. Finally,

$$
\mathrm{WACC} = k_D(1 - t)\frac{D}{V} + k_E\frac{E}{V} = \Big[k_D\frac{D}{V} + k_E\frac{E}{V}\Big] - t\,k_D\frac{D}{V} = k_A - t\,k_D\frac{D}{V} . \qquad\blacksquare
$$

**Growing cash flows.** Proposition 9.4 and Worked example 9.5 use Theorem 9.2 for cash flows that grow at a constant rate $g$, so the theorem must survive growth. It does. Let the first-year free cash flow be $\mathrm{FCF}_1$ and let debt be the constant fraction $L = D/V$ of value, so that debt, the shield and value all grow at $g$. Fact 1 now reads $V = (\mathrm{FCF}_1 + t\,k_D D)/(k_A - g)$, because both the free cash flows and the shields are growing perpetuities discounted at $k_A$; that is, $(k_A - g)V = \mathrm{FCF}_1 + t\,k_D D$. Over one year the investors receive the cash $\mathrm{FCF}_1 + t\,k_D D$ and are left holding claims worth $(1 + g)V$, and lenders and shareholders must each earn their required return, so $D(1 + k_D) + E(1 + k_E) = \mathrm{FCF}_1 + t\,k_D D + (1 + g)V$. Subtract $D + E = V$ from both sides: $k_D D + k_E E = \mathrm{FCF}_1 + t\,k_D D + gV = k_A V$. Dividing by $V$ gives the same formula $k_A = k_D D/V + k_E E/V$, and the last line of the proof, $\mathrm{WACC} = k_A - t\,k_D D/V$, is unchanged. (Setting $g = 0$ recovers the proof above.)

Why discount the shield at $k_A$? If the firm holds $D/V$ fixed, its debt, and therefore its interest and its tax shield $t\,k_D D$, rise and fall with the value of the firm. The shield inherits the risk of the firm's assets, so the lecture discounts it at $k_A$. (Beyond the course: if the firm rebalances only once a year, next year's shield is already fixed today and is slightly safer; the refinement known as the Miles–Ezzell formula discounts the first year at $k_D$. The difference is small and the course uses the simpler version.)

### Constant debt level

> **Theorem 9.3 (unlevering with a constant debt level)**
>
> For a firm with perpetual expected cash flows that keeps the amount of debt $D$ constant, so that $\mathrm{PVTS} = t\,D$,
>
> $k_A = k_D\,\dfrac{D(1 - t)}{E + D(1 - t)} + k_E\,\dfrac{E}{E + D(1 - t)}$ and $\beta_A = \beta_D\,\dfrac{D(1 - t)}{E + D(1 - t)} + \beta_E\,\dfrac{E}{E + D(1 - t)}$.
>
> With $\beta_D \approx 0$: $\beta_A = \beta_E\,E/[E + D(1 - t)]$, and relevering is $\beta_E = \beta_A + (1 - t)(D/E)(\beta_A - \beta_D)$.

**Proof.** With constant debt, the shield $t\,k_D D$ is a level perpetuity as safe as the interest payments, so it is discounted at $k_D$: $\mathrm{PVTS} = t\,k_D D/k_D = t\,D$ (Chapter 3). By Fact 1, $E + D = (1 - t)X/k_A + t\,D$, so $(1 - t)X = k_A\,[E + D(1 - t)]$. By Fact 2, $(1 - t)X = k_D D + k_E E - t\,k_D D = (1 - t)k_D D + k_E E$. Equating the two expressions for $(1 - t)X$ and dividing by $E + D(1 - t)$ gives the formula for $k_A$; the beta version follows by the same CAPM substitution as before, because the weights again add up to 1. For relevering, multiply the beta formula by $E + D(1 - t)$: $\beta_A E + \beta_A(1 - t)D = \beta_D(1 - t)D + \beta_E E$, so $\beta_E = \beta_A + (1 - t)(D/E)(\beta_A - \beta_D)$. $\blacksquare$

The two formulas differ by the factor $(1 - t)$ on debt. With a constant debt level, part of the "debt" in the capital structure is really a safe tax asset worth $t\,D$, owned by the shareholders. That asset dilutes the risk of equity, so less of the equity beta should be attributed to leverage and the implied asset beta is higher.

> **Worked example 9.6: one comparable, two unlevering formulas**
>
> A comparable has equity beta 1.40, debt worth 300 and equity worth 700, essentially riskless debt and a 35% tax rate.
>
> *Constant $D/V$ (Theorem 9.2):* $\beta_A = 1.40 \times 700/1{,}000 = 0.980$.
>
> *Constant $D$ (Theorem 9.3):* $D(1 - t) = 300 \times 0.65 = 195$, so $\beta_A = 1.40 \times 700/(700 + 195) = 980/895 = 1.095$.
>
> The difference, 0.115 of beta, is worth about 0.9 percentage points of cost of capital at an 8% market risk premium. Which is right depends on the comparable's actual debt policy, which is why the analyst should ask whether the comp's debt tends to grow with the business (constant ratio) or stay put. In this course, as in the lecture, the default is the constant-ratio formula.

## 9.9 WACC needs a stable debt ratio

Every ingredient of the WACC is tied to a capital structure: the weights directly, and the cost of equity through the relevering formula (and, if debt becomes risky, the cost of debt too). The lecture draws the consequence in a slide it titles "Important Remark".

- If the project maintains a relatively stable $D/V$ over time, then its WACC is also stable over time, and one rate discounts all its cash flows.
- If not, the WACC should vary over time as well, so you should compute or forecast a different WACC for each year.
- In practice, firms tend to use a constant WACC.
- So, in practice, the WACC method is not great when the capital structure is expected to vary substantially over time.

How do firms actually use WACC? The lecture's description is blunt. They compute one WACC from their *current* cost of debt, their *own current* capital structure, their own current cost of equity and the marginal tax rate they face, and they discount *all* future free cash flows at this single rate, perhaps adjusted for things such as a project's "strategic value". Each choice in that list contradicts one of the principles above: current rather than target, the firm's rather than the project's, one rate rather than a rate per capital structure. The method still gives good answers when the project resembles the firm and the firm's leverage is stable, which describes many routine investments. It fails for exactly the projects where valuation matters most: acquisitions financed with a burst of debt that is paid down, leveraged buyouts, project finance with a fixed amortisation schedule, ventures into new industries.

When debt is expected to change, the cleanest way to value a project is to stop asking the discount rate to carry the financing effect at all. That is the adjusted present value method.

## 9.10 Adjusted present value: valuation by components

### The idea

APV separates the effects of financial structure on value from the estimation of asset values. It has two steps (Lecture 14b):

1. Value the project as if it were 100% equity financed.
2. Add the value of the tax shield of debt.

The lecture notes add two remarks. APV is simply applying the MM theorem with taxes ($V_L = V_U + \mathrm{PVTS}$, Chapter 3), and it goes by other names: valuation by components, or adjusted NPV (ANPV). Its great practical advantage is that other effects of financing can be added as further components:

$$
\mathrm{APV} = \mathrm{NPV}(\text{all-equity}) + \mathrm{PV}(\text{tax shield}) + \mathrm{PV}(\text{other side effects}) .
$$

An analogy: valuing a house that comes with a cheap fixed-rate mortgage you can take over. You do not change the discount rate for the house because of the mortgage; you value the house as a house, and then add the value of the mortgage deal separately. The analogy is useful but imperfect, because a house's mortgage can be separated from it legally, while a project's tax shields exist only because the project generates taxable income to shield. If the project's income disappears, so do the shields; that is why their risk, and so their discount rate, depends on the debt policy.

### Step 1: the all-equity value

The cash flows are exactly the free cash flows: nothing new to compute. The discount rate is the expected return on equity if the project were 100% equity financed, $k_A$. To get it, find comps and estimate the return their equity would require if *they* were all-equity financed: unlever each comp's equity beta, average to estimate the project's asset beta, and set

$$
k_A = r_f + \beta_A \times \text{MRP} .
$$

There is no relevering step: APV never needs the project's cost of equity.

The lecture's example is Johnson & Johnson, which operates in pharmaceuticals, consumer products and medical devices. To estimate the all-equity cost of capital of the medical-devices division one needs a pure play in medical devices (the lecture notes that one should really have several). With Boston Scientific's equity beta of 0.98, debt of \$1.3 billion and equity of \$9.1 billion, and treating its debt as riskless,

$$
\beta_A = 0.98 \times \frac{9.1}{9.1 + 1.3} = 0.98 \times 0.875 = 0.8575 \approx 0.86, \qquad k_A = 6\% + 0.86 \times 8\% = 12.9\% .
$$

(Unrounded, $6\% + 0.8575 \times 8\% = 12.86\%$; the slide rounds the beta first.)

### Step 2: the present value of the tax shields

The yearly cash flow from the shield is the expected tax saving $t\,k_D D_s$, where $D_s$ is the debt outstanding during the year and $k_D$ is the cost of debt of Section 9.5. Its discount rate depends on the debt policy, and the lecture gives three cases.

- **If $D$ is expected to remain stable**, the shield is as safe as the debt itself: discount at $k_D$. For a perpetuity, $\mathrm{PVTS} = t\,k_D D/k_D = t\,D$.
- **If $D/V$ is expected to remain stable**, the debt, and with it the shield, moves up and down with the value of the project. The shield then has a risk similar to that of the assets: discount at $k_A$. For a perpetuity, $\mathrm{PVTS} = t\,k_D D/k_A$.
- **If neither is stable**, as for many projects and especially leveraged buyouts, where debt is expected to decline, forecast the debt levels from the repayment schedule if one is available, or from financial forecasting, and discount at a rate between $k_D$ and $k_A$.

> **Worked example 9.7: the project of Worked example 9.1, valued by APV**
>
> Return to the project that costs 90 and produces a perpetual free cash flow of 12, financed at a constant 40% debt ratio, with $k_D = 6\%$, $k_E = 14\%$, $t = 25\%$.
>
> *Step 1.* With a constant debt ratio, Theorem 9.2 gives $k_A = 0.40 \times 6\% + 0.60 \times 14\% = 10.8\%$. All-equity value: $V_U = 12/0.108 = 111.111$.
>
> *Step 2.* Debt is 40% of the levered value, $D = 0.4\,V$, and the shield $t\,k_D D = 0.25 \times 0.06 \times 0.4\,V = 0.006\,V$ is discounted at $k_A$: $\mathrm{PVTS} = 0.006\,V/0.108 = 0.05556\,V$.
>
> *Solve.* $V = 111.111 + 0.05556\,V$, so $V = 111.111/0.94444 = 117.647$. Then $D = 47.059$, the yearly shield is $0.25 \times 0.06 \times 47.059 = 0.706$, and $\mathrm{PVTS} = 0.706/0.108 = 6.536$.
>
> *Result.* $\mathrm{APV} = -90 + 111.111 + 6.536 = 27.647$, the NPV found by WACC in Worked example 9.1, to the last digit.
>
> *A different debt policy.* If the firm instead borrowed a fixed 47.059 forever and never rebalanced, the shield would be safe and worth $t\,D = 0.25 \times 47.059 = 11.765$, and the project would be worth $111.111 + 11.765 = 122.876$. The same initial loan is worth almost twice as much in tax savings when its amount is guaranteed, because the shield no longer carries the project's risk. APV makes this assumption visible; a WACC computation buries it in the choice of unlevering formula.

The agreement in Worked example 9.7 is not luck.

> **Proposition 9.4 (WACC and APV agree when D/V is constant)**
>
> Suppose a project's free cash flow is $\mathrm{FCF}_1$ next year and grows at rate $g$ forever, its debt is kept at a constant fraction $L$ of its value, the shield is discounted at $k_A$ and $g < k_A - t\,k_D L$. Then the APV value $V_U + \mathrm{PVTS}$ equals $\mathrm{FCF}_1/(\mathrm{WACC} - g)$ with $\mathrm{WACC} = k_A - t\,k_D L$.

**Proof.** The all-equity value is $V_U = \mathrm{FCF}_1/(k_A - g)$. Debt is $L\,V$ today and grows with the value, so the shield next year is $t\,k_D L V$ and grows at $g$; discounted at $k_A$ it is worth $t\,k_D L V/(k_A - g)$. Value additivity gives

$$
V = \frac{\mathrm{FCF}_1}{k_A - g} + \frac{t\,k_D L\,V}{k_A - g}
\quad\Longrightarrow\quad
V(k_A - g) - t\,k_D L\,V = \mathrm{FCF}_1
\quad\Longrightarrow\quad
V = \frac{\mathrm{FCF}_1}{k_A - t\,k_D L - g} .
$$

By Theorem 9.2 and its growing-cash-flow extension, the denominator is $\mathrm{WACC} - g$. The condition on $g$ makes the denominator positive. $\blacksquare$

For the warehouse project of Worked example 9.5: $V_U = 8.0/(0.0978 - 0.02) = 102.828$; with $V = 108.81$ and $D = 0.3 \times 108.81 = 32.64$, the first-year shield is $0.25 \times 0.057 \times 32.64 = 0.465$, worth $0.465/(0.0978 - 0.02) = 5.98$; and $102.83 + 5.98 = 108.81$. Same answer again.

### Extending APV: other side effects of financing

The lecture's example of a further component is an interest-rate subsidy, valued separately as the present value of the interest savings. Governments often lend below market rates to attract investment, and APV handles this without touching the project's discount rate.

> **Worked example 9.8: a subsidised loan**
>
> A regional development agency offers a project a five-year loan of 30 at 2% interest, with interest paid annually and the principal repaid at the end, when the project could borrow at a market rate of 6%. The tax rate is 25%. We value the debt-related flows at the market rate of 6%, the rate of comparable debt. The five-year annuity factor at 6% is $(1 - 1.06^{-5})/0.06 = 4.21236$, and $1.06^{-5} = 0.747258$.
>
> *The subsidy.* The project pays $0.02 \times 30 = 0.6$ a year instead of the $1.8$ a market loan would cost. The present value of what it repays is $0.6 \times 4.21236 + 30 \times 0.747258 = 2.52742 + 22.41775 = 24.94516$, or 24.9452. It receives 30 today, so the subsidy is worth $30 - 24.9452 = 5.0548$. (Equivalently, the interest saving of 1.2 a year for five years: $1.2 \times 4.2124 = 5.0548$.)
>
> *The tax shield on the interest actually paid.* $t \times 0.6 = 0.15$ a year, worth $0.15 \times 4.2124 = 0.6319$.
>
> *Total financing side effects:* $5.0548 + 0.6319 = 5.6867$. Check: the after-tax cost of the loan is $0.6 \times 0.75 = 0.45$ a year plus 30 at the end, worth $0.45 \times 4.21236 + 22.41775 = 24.3133$, and $30 - 24.3133 = 5.6867$.
>
> The APV is the all-equity NPV plus 5.6867. A WACC user would have to invent a lower cost of debt and a time-varying weight to capture the same thing.

## 9.11 APV and WACC when debt changes over time

### The course's demonstration

Lecture 14b ends with an appendix whose stated purpose is to see APV and WACC in action, to show that when correctly implemented they give identical results, to show how to implement WACC correctly when leverage changes, and to convince the reader that APV is the way to go. The example is a new widget factory, Anttoz Inc.'s New Orleans plant, with an initial investment of \$85 million (plant plus working capital), an asset cost of capital of 20%, a 35% tax rate, and a bank loan of \$80 million repaid by \$5 million a year for three years before growing at 5% with the business, at a borrowing rate of 10% falling to 8%. The slides report the levered value from APV and from year-by-year WACC as the same \$305,104 thousand; along the way the required return on equity falls from 21.2% to 20.2% and the WACC moves between 17.4% and 17.6% as the debt ratio changes. (In that example the slides discount the tax shields at the borrowing rate throughout.)

We will build the same demonstration on a smaller example, derive the year-by-year cost of equity it needs, and prove that the match is exact.

### Year-by-year costs of capital

Take a project whose debt follows a schedule fixed in advance, $D_0, D_1, \ldots$, so that each year's tax shield $t\,k_D D_s$ is as safe as the debt and is discounted at $k_D$. At the start of year $s+1$ (time $s$) write $V_{U,s}$ for the all-equity value of the remaining free cash flows, $\mathrm{VTS}_s$ for the value of the remaining shields, $V_s = V_{U,s} + \mathrm{VTS}_s$ for the levered value and $E_s = V_s - D_s$ for the equity.

> **Proposition 9.5 (the WACC that reproduces APV, year by year)**
>
> Under these assumptions, the expected return on equity during year $s + 1$ is
>
> $k_{E,s} = k_A + (k_A - k_D)\,\dfrac{D_s - \mathrm{VTS}_s}{E_s}$,
>
> and with $\mathrm{WACC}_s = k_D(1 - t)\,D_s/V_s + k_{E,s}\,E_s/V_s$, the levered values satisfy $V_s = (\mathrm{FCF}_{s+1} + V_{s+1})/(1 + \mathrm{WACC}_s)$. Discounting the free cash flows year by year at these rates therefore gives exactly the APV value.

**Proof.** Over one year, the all-equity claim earns $k_A$: $\mathrm{FCF}_{s+1} + V_{U,s+1} = (1 + k_A)V_{U,s}$ in expectation. The shields earn $k_D$: $t\,k_D D_s + \mathrm{VTS}_{s+1} = (1 + k_D)\mathrm{VTS}_s$. Lenders earn $k_D$: they receive interest and repayment and keep the remaining loan, $(1 + k_D)D_s$ in total. Shareholders receive everything else, so in expectation

$$
E_s(1 + k_{E,s}) = (1 + k_A)V_{U,s} + (1 + k_D)\mathrm{VTS}_s - (1 + k_D)D_s .
$$

Subtract $E_s = V_{U,s} + \mathrm{VTS}_s - D_s$ from both sides: $k_{E,s}E_s = k_A V_{U,s} + k_D\mathrm{VTS}_s - k_D D_s$. Write $V_{U,s} = E_s + D_s - \mathrm{VTS}_s$ to get $k_{E,s}E_s = k_A E_s + (k_A - k_D)(D_s - \mathrm{VTS}_s)$, which is the first formula.

For the second, multiply out:

$$
\begin{aligned}
(1 + \mathrm{WACC}_s)V_s &= V_s + k_D D_s - t\,k_D D_s + k_{E,s}E_s\\
&= V_{U,s} + \mathrm{VTS}_s + k_D D_s - t\,k_D D_s + k_A V_{U,s} + k_D\mathrm{VTS}_s - k_D D_s\\
&= (1 + k_A)V_{U,s} + (1 + k_D)\mathrm{VTS}_s - t\,k_D D_s\\
&= \mathrm{FCF}_{s+1} + V_{U,s+1} + \mathrm{VTS}_{s+1} = \mathrm{FCF}_{s+1} + V_{s+1} .
\end{aligned}
$$

The second line substitutes $V_s = V_{U,s} + \mathrm{VTS}_s$ and the expression for $k_{E,s}E_s$; the last line uses the two one-year return equations, in which the shield $t\,k_D D_s$ cancels. Working backwards from the final year, where $V$ after the last cash flow is zero, the WACC recursion reproduces $V_s$ in every year. $\blacksquare$

The formula for $k_{E,s}$ generalises Chapter 2's $k_E = k_A + (D/E)(k_A - k_D)$: the debt is reduced by the value of the tax shields, because those shields are a safe asset that partly offsets the debt in the shareholders' position. With no taxes, $\mathrm{VTS}_s = 0$ and Chapter 2's formula returns.

> **Worked example 9.9: a project with a declining loan**
>
> A three-year project costs 130 and produces free cash flows of 50, 60 and 70 at the end of years 1, 2 and 3. Its asset cost of capital is $k_A = 12\%$. It borrows 90 at $k_D = 8\%$ and repays 30 at the end of each year, so the debt outstanding during years 1, 2 and 3 is 90, 60 and 30. The tax rate is 30%.
>
> *APV, step 1.* $V_{U,0} = 50/1.12 + 60/1.12^2 + 70/1.12^3 = 44.643 + 47.832 + 49.825 = 142.299$.
>
> *APV, step 2.* The shields are $0.30 \times 0.08 \times (90, 60, 30) = 2.16, 1.44, 0.72$, discounted at 8%: $\mathrm{VTS}_0 = 2.16/1.08 + 1.44/1.08^2 + 0.72/1.08^3 = 2.000 + 1.235 + 0.572 = 3.806$.
>
> *APV.* $V_0 = 142.299 + 3.806 = 146.105$ and $\mathrm{APV} = 146.105 - 130 = 16.105$.
>
> *WACC, year by year.* Working backwards, $V_{U,2} = 70/1.12 = 62.500$, $V_{U,1} = (60 + 62.5)/1.12 = 109.375$, $\mathrm{VTS}_2 = 0.72/1.08 = 0.667$, $\mathrm{VTS}_1 = (1.44 + 0.667)/1.08 = 1.951$. Then:
>
> | Time | $V_U$ | VTS | $V$ | $D$ | $E$ | $k_E$ | WACC |
> |---|---|---|---|---|---|---|---|
> | 0 | 142.299 | 3.806 | 146.105 | 90 | 56.105 | 18.145% | 10.417% |
> | 1 | 109.375 | 1.951 | 111.326 | 60 | 51.326 | 16.524% | 10.636% |
> | 2 | 62.500 | 0.667 | 63.167 | 30 | 33.167 | 15.538% | 10.818% |
>
> For time 0: $k_E = 12\% + 4\% \times (90 - 3.806)/56.105 = 12\% + 6.145\% = 18.145\%$, and $\mathrm{WACC} = (90/146.105) \times 0.70 \times 8\% + (56.105/146.105) \times 18.145\% = 3.450\% + 6.968\% = 10.417\%$.
>
> *Discount at the year-by-year WACC.* $V_2 = 70/1.10818 = 63.167$; $V_1 = (60 + 63.167)/1.10636 = 111.326$; $V_0 = (50 + 111.326)/1.10417 = 146.105$. Identical to APV. (These divisions use the unrounded rates; the rates rounded to three decimals give the same values to within 0.001.)
>
> *The shortcut.* A firm that computed its WACC once, at time 0, and used 10.417% for all three years would get $50/1.10417 + 60/1.10417^2 + 70/1.10417^3 = 146.493$, an error of 0.388. As the loan is repaid the project becomes less levered, its WACC rises towards $k_A$, and a constant rate fixed at the start overstates value. The error here is modest because the tax shields themselves are only 3.8; in a leveraged buyout, where debt is much larger relative to value and shields are a bigger share of it, the same mistake is larger.

The figure below shows the components year by year: the stacked bars are $V_{U,s}$ and $\mathrm{VTS}_s$, the dots are the debt $D_s$, and the WACC for each year is printed above its bar. Notice how the shield component shrinks faster than the project as the loan is repaid, and the WACC climbs with it.

<!-- visual:f9-4 -->

The interactive lets you change the initial loan (repaid in three equal instalments), $k_A$, $k_D$ and $t$. The APV value and the year-by-year WACC value always agree; the constant-WACC value does not. Try setting the initial loan to zero: all three agree, because the WACC is then just $k_A$ every year. Then raise the loan towards 120 and watch the error of the constant WACC grow.

<!-- visual:i9-2 -->

## 9.12 WACC or APV?

Both methods are correct when implemented correctly. The question is which is easier to implement correctly for a given project. The lecture weighs them as follows.

**Pros of WACC.** It is the most widely used method. It needs fewer computations, which mattered before computers. It is perhaps more literal and easier to understand and explain, a claim the lecture itself marks with a question mark.

**Cons of WACC.** It mixes up the effects of assets and liabilities in a single number, so errors or approximations in the financing side contaminate the whole valuation. It is not very flexible: what if debt is risky, or the firm issues hybrid securities such as convertibles, or financing has other effects such as costs of distress, or debt ratios are not constant, or personal taxes matter? For non-constant debt ratios one could use a different WACC for each year, as Section 9.11 did, but this is heavy and defeats the purpose of the shortcut: Proposition 9.5 needed the APV components anyway to compute each year's weights.

**Advantages of APV.** No contamination: the asset valuation and the financing effects are separate numbers. It is clearer, because it is easier to track down where value comes from. It is more flexible: other effects are simply added as separate terms, as with the subsidy of Worked example 9.8.

**Cons of APV.** Almost nobody uses it, in the lecture's words, which means its outputs may be unfamiliar to the colleagues and boards who must act on them.

**Overall.** For complex, changing or highly leveraged capital structures, such as leveraged buyouts, APV is much better. Otherwise it does not matter much which method you use, provided the inputs are consistent: the WACC built from target weights and relevered betas, the APV from the same asset beta and a shield discount rate that matches the debt policy.

> **Key idea: one valuation, two bookkeeping systems**
>
> WACC and APV are two ways of counting the same thing. WACC puts the tax shield into the denominator by lowering the discount rate; APV puts it into the numerator as a separate component. They agree whenever the WACC's weights and costs reflect the same debt policy the APV assumes. Choose WACC when the debt ratio is stable and the project looks like its comparables; choose APV when debt follows a schedule, changes a lot, or comes with side effects of its own.

## 9.13 Exercises

1. **(Concept)** Free cash flows are computed as if the project were all-equity financed. (a) Explain where the interest tax shield enters the valuation in the WACC method and in the APV method. (b) A colleague subtracts after-tax interest from the free cash flows and then discounts the result at the WACC. Explain what goes wrong.
2. **(Computation)** (Adapted from the Lecture 14b WACC example.) A project costs \$120 million and is expected to earn before-tax profits of \$30 million a year in perpetuity. The tax rate is 35%, the target debt-to-value ratio is 30%, the cost of debt is 7% and the cost of equity is 13%. (a) Compute the WACC, the value and the NPV. (b) What perpetual before-tax profit would make the NPV exactly zero?
3. **(Derivation)** A one-year stand-alone project will produce an expected 140 before interest and taxes. The tax rate is 30%. It has debt worth 40 with an expected return of 5% and equity worth 50. (a) Find the expected return on equity implied by these numbers. (b) Compute the rate $r$ that discounts the free cash flow to $V_0$, and the WACC, and check that they agree. (c) Suppose instead that interest were *not* tax-deductible. Redo the derivation of Section 9.3 in general and show that the right discount rate becomes $k_D\,D_0/V_0 + k_E\,E_0/V_0$.
4. **(Concept)** The finance director of a diversified group says: "Our WACC is 9%. This new venture returns 11%, so it creates value." Under which two conditions is this reasoning correct? Give one situation in which it is right and one in which it is badly wrong, and say which way the error goes in each case.
5. **(Computation)** An all-equity firm has 60% of its value in food production (asset beta 0.66) and 40% in chemicals (asset beta 1.11). The risk-free rate is 6% and the market risk premium 8%. (a) Find the firm's cost of capital. (b) A chemicals project costs 50 and produces a perpetual free cash flow of 6.5. Value it at the firm's rate and at the right rate. (c) A food project costs 50 and produces 5.9 a year forever. Do the same. Which decisions does the firm-wide rate get wrong?
6. **(Concept)** For each case, say what debt ratio belongs in the project's WACC and why: (a) a software company with no debt builds a data centre that it plans to lease to other firms on long contracts, paying for it with a bank loan secured on the whole company; (b) an electric utility expands its existing distribution network in proportion to its current business; (c) a manufacturer finances a new plant entirely with retained earnings this year but expects to keep its overall debt ratio at 25%.
7. **(Computation)** The risk-free rate is 4% and the market risk premium 6.5%. (a) Estimate the cost of debt for a borrower whose debt beta is 0.3. (b) A one-year loan of 100 to a weaker borrower promises 110. Lenders estimate an 8% probability of default with a recovery of 55. Compute the promised yield, the expected return, and the debt beta the CAPM would assign to this expected return.
8. **(Computation)** (Adapted from the Lecture 14b Boston Scientific example.) A pure play has equity beta 1.15, debt worth \$2.4 billion and equity worth \$9.6 billion. The risk-free rate is 4% and the market risk premium 7%. (a) Assuming riskless debt, compute its asset beta and the all-equity cost of capital. (b) Repeat with a debt beta of 0.25.
9. **(Computation)** Three comps have (equity beta, $D/V$, debt beta) of (1.45, 0.45, 0.30), (1.05, 0.15, 0.20) and (1.20, 0.30, 0.25). The project's target debt ratio is 50% with debt beta 0.30; $r_f = 4\%$, MRP $= 6.5\%$, $t = 30\%$. (a) Unlever each comp, average, relever, and compute $k_E$, $k_D$ and the WACC. Check the WACC with the shortcut $k_A - t\,k_D\,D/V$. (b) Instead average the three equity betas, debt ratios and debt betas first, and unlever the averages. How much does the asset beta change, and what does it do to the project's cost of equity?
10. **(Proof)** For a firm with perpetual cash flows and a constant debt *level*, use Theorem 9.3 to show that $\mathrm{WACC} = k_A(1 - t\,D/V)$. Then show that discounting $(1 - t)X$ at this WACC gives $V = (1 - t)X/k_A + t\,D$, as MM with taxes requires. Evaluate the WACC for $k_A = 10\%$, $t = 30\%$, $D/V = 0.4$.
11. **(Concept and computation)** A business has asset beta $-0.2$ (its cash flows rise when the economy falls) and riskless debt. With $r_f = 5\%$ and MRP $= 6\%$, compute its equity beta and cost of equity at $D/E = 0$, $0.5$ and $1$. Explain the result with the lecture's "safe and risky cash flows" intuition.
12. **(Computation)** A comp has equity beta 1.30, debt worth 400, equity worth 600, riskless debt and a 30% tax rate. (a) Unlever it with the constant-$D/V$ formula and with the constant-$D$ formula. (b) Relever each asset beta at a project debt-to-equity ratio of 1, using the matching formula, and compute the two costs of equity with $r_f = 4\%$ and MRP $= 6\%$. (c) Why are the relevered betas closer together than the asset betas?
13. **(Application)** Using the lecture's industry table and its assumptions ($r_f = 6\%$, MRP $= 8\%$, $k_D = 7.5\%$, $t = 35\%$, and the unlevering formula with $\beta_D = 0$): (a) verify the asset beta and WACC of computer software and of chemicals; (b) a software company considers raising its debt ratio from 3.5% to 30%. Relever its asset beta with the same formula, and recompute its cost of equity and WACC with the same $k_D$. By how much does the WACC fall, and where does the fall come from?
14. **(Computation)** A project costs 145 and earns before-tax profits of 20 a year forever; $t = 30\%$ and $k_A = 10\%$. (a) Find the all-equity value and NPV. (b) Find the APV if the project carries fixed perpetual debt of 50. (c) Find the value if instead the project keeps debt at 40% of its value forever, with $k_D = 6\%$ and the shield discounted at $k_A$; give the WACC, the debt and the PVTS. (d) Compare the three answers.
15. **(Application)** A government agency lends a project 50 for four years at 3%, interest paid annually and principal at the end, when the market rate for such a loan is 7%. The tax rate is 30%. Using 7% for all debt-related flows, value the subsidy, the tax shield on the interest actually paid, and the total side effect that APV adds.
16. **(Application)** (Modelled on the Lecture 14b WACC-versus-APV appendix.) A two-year project costs 70 and produces free cash flows of 40 and 50. $k_A = 10\%$, $k_D = 6\%$, $t = 25\%$. It borrows 40 and repays 20 at the end of each year. The shields are discounted at $k_D$. (a) Compute the APV. (b) Compute the cost of equity and the WACC for each year with Proposition 9.5 and verify that year-by-year WACC discounting reproduces the APV value. (c) What value does a constant WACC fixed at the year-0 level give?
17. **(Concept)** Would you use WACC or APV, and why, for: (a) a leveraged buyout whose debt is to be repaid from cash flow over seven years; (b) a routine capacity expansion at a utility with a stable 45% debt ratio; (c) a project partly financed by a subsidised loan and partly by convertible bonds; (d) a project in an industry where comparable firms have very different and frequently changing leverage?

### Solutions

> **Solution 9.1**
>
> (a) In the WACC method the shield enters through the discount rate: the cost of debt is counted after tax, $k_D(1 - t)$, which lowers the WACC below $k_A$, so the same free cash flows are worth more. In the APV method the shield enters as a separate cash-flow component: the project is valued at $k_A$ as if all-equity, and the present value of the yearly savings $t\,k_D D$ is added.
>
> (b) Subtracting after-tax interest turns the free cash flow into a cash flow to *equity* only. Discounting it at the WACC mixes a cash flow belonging to shareholders alone with a rate that averages over shareholders and lenders, and that rate is too low for shareholders, who bear the leveraged risk and require $k_E > \mathrm{WACC}$. The result is neither the value of the project nor the value of its equity. The tax shield is also counted twice: once because after-tax interest is smaller than interest, and once through the $(1 - t)$ in the WACC. The free cash flow must stay unlevered for the WACC derivation of Section 9.3 to apply.

> **Solution 9.2**
>
> (a) After-tax cash flow: $30 \times 0.65 = 19.5$. $\mathrm{WACC} = 0.30 \times 0.65 \times 7\% + 0.70 \times 13\% = 1.365\% + 9.1\% = 10.465\%$. Value: $19.5/0.10465 = 186.335$. NPV: $186.335 - 120 = 66.335$ million.
>
> (b) NPV is zero when the value equals 120, that is when the free cash flow is $120 \times 0.10465 = 12.558$. The before-tax profit must then be $12.558/0.65 = 19.320$ million.

> **Solution 9.3**
>
> (a) Free cash flow $(1 - 0.30) \times 140 = 98$. Lenders expect $40 \times 1.05 = 42$; tax is $0.30 \times (140 - 2) = 41.4$; shareholders expect $140 - 42 - 41.4 = 56.6$. So $50(1 + k_E) = 56.6$ and $k_E = 13.2\%$.
>
> (b) $V_0 = 90$, so $r = 98/90 - 1 = 8.889\%$. WACC: $(50/90) \times 13.2\% + (40/90) \times 0.70 \times 5\% = 7.333\% + 1.556\% = 8.889\%$. They agree, as Theorem 9.1 says.
>
> (c) Without the deduction the tax is $tX_1$, and the free cash flow is still $(1 - t)X_1$. Shareholders expect $E_0(1 + k_E) = X_1 - D_0(1 + k_D) - tX_1 = (1 - t)X_1 - D_0 - k_D D_0$. Subtract $E_0$: $k_E E_0 + k_D D_0 = (1 - t)X_1 - V_0$. Dividing by $V_0$: $r = [(1 - t)X_1 - V_0]/V_0 = k_D D_0/V_0 + k_E E_0/V_0$. The $(1 - t)$ on the debt term was produced entirely by the deduction; without it, the WACC is the plain average of required returns, which equals $k_A$ (Section 9.6).

> **Solution 9.4**
>
> The reasoning is correct when (i) the venture has the same business risk as the group as a whole, so the group is a good comparable, and (ii) the venture will be financed like the rest of the group, with the same target debt ratio. It is right, for instance, if the group expands all its businesses proportionally. It is badly wrong if the venture is much riskier than the group's average business, say a biotech start-up inside a group of utilities: the proper hurdle is far above 9%, so an 11% return may well destroy value, and the firm-wide rate errs towards accepting. It is also wrong in the other direction for a venture much safer than the group (a regulated pipeline inside a technology group): its proper hurdle may be below 9%, and a 9% hurdle would wrongly reject good projects. In the lecture's words, the cost of capital is an attribute of the investment, not of the company.

> **Solution 9.5**
>
> (a) Firm asset beta $0.6 \times 0.66 + 0.4 \times 1.11 = 0.396 + 0.444 = 0.84$; cost of capital $6\% + 0.84 \times 8\% = 12.72\%$.
>
> (b) Right rate $6\% + 1.11 \times 8\% = 14.88\%$: value $6.5/0.1488 = 43.68$, NPV $-6.32$. At the firm's rate: value $6.5/0.1272 = 51.10$, NPV $+1.10$.
>
> (c) Right rate $6\% + 0.66 \times 8\% = 11.28\%$: value $5.9/0.1128 = 52.30$, NPV $+2.30$. At the firm's rate: value $5.9/0.1272 = 46.38$, NPV $-3.62$.
>
> The firm-wide rate accepts the value-destroying chemicals project (its 13% return beats 12.72% but not its own 14.88%) and rejects the value-creating food project (its 11.8% return beats its own 11.28% but not 12.72%).

> **Solution 9.6**
>
> (a) The debt ratio that a stand-alone leased data centre could support, estimated from comparable data-centre or real-estate firms, which is probably high. Not the software company's zero (mistake 1) and not 100% because this cheque came from a loan (mistake 2). (b) The utility's own target debt ratio: the expansion is a scaled copy of the existing business, so the firm is a good comparable for its project. (c) The target ratio for the plant, which, if the plant is like the rest of the business, is the firm's long-run 25%. This year's all-equity financing is the project's financing, not its debt capacity; the plant will support debt that the firm will issue later or elsewhere.

> **Solution 9.7**
>
> (a) $k_D = 4\% + 0.3 \times 6.5\% = 5.95\%$.
>
> (b) Promised yield $110/100 - 1 = 10\%$. Expected repayment $0.92 \times 110 + 0.08 \times 55 = 101.2 + 4.4 = 105.6$, so the expected return is $5.6\%$. The CAPM debt beta for this expected return: $(5.6\% - 4\%)/6.5\% = 0.246$. Using 10% as the cost of debt would overstate it by 4.4 points.

> **Solution 9.8**
>
> (a) $E/V = 9.6/12 = 0.8$, so $\beta_A = 0.8 \times 1.15 = 0.92$ and $k_A = 4\% + 0.92 \times 7\% = 10.44\%$.
>
> (b) $\beta_A = 0.8 \times 1.15 + 0.2 \times 0.25 = 0.92 + 0.05 = 0.97$ and $k_A = 4\% + 0.97 \times 7\% = 10.79\%$. Ignoring the debt's risk understates business risk, because part of the firm's risk is borne by its lenders.

> **Solution 9.9**
>
> (a) Asset betas: $0.55 \times 1.45 + 0.45 \times 0.30 = 0.7975 + 0.135 = 0.9325$; $0.85 \times 1.05 + 0.15 \times 0.20 = 0.8925 + 0.03 = 0.9225$; $0.70 \times 1.20 + 0.30 \times 0.25 = 0.84 + 0.075 = 0.915$. Average $2.77/3 = 0.92333$.
>
> Relever at $D/E = 0.5/0.5 = 1$: $\beta_E = 0.92333 + 1 \times (0.92333 - 0.30) = 1.54667$. Then $k_E = 4\% + 1.54667 \times 6.5\% = 14.053\%$ and $k_D = 4\% + 0.30 \times 6.5\% = 5.95\%$.
>
> $\mathrm{WACC} = 0.5 \times 0.70 \times 5.95\% + 0.5 \times 14.053\% = 2.0825\% + 7.0267\% = 9.109\%$. Shortcut: $k_A = 4\% + 0.92333 \times 6.5\% = 10.002\%$, and $10.002\% - 0.30 \times 5.95\% \times 0.5 = 10.002\% - 0.8925\% = 9.109\%$.
>
> (b) Averages: equity beta $3.70/3 = 1.23333$, $D/V = 0.30$, debt beta $0.25$. Unlevered: $0.70 \times 1.23333 + 0.30 \times 0.25 = 0.86333 + 0.075 = 0.93833$, which is 0.015 higher than 0.92333. Relevered: $0.93833 + (0.93833 - 0.30) = 1.57667$, so $k_E = 4\% + 1.57667 \times 6.5\% = 14.248\%$, about 0.195 points higher. The error is small here because the comps are similar; it arises because the average of products $(E/V)\beta_E$ is not the product of averages, and it grows when the most levered comps also have the highest equity betas by a wide margin.

> **Solution 9.10**
>
> From Theorem 9.3, $k_A[E + D(1 - t)] = k_D(1 - t)D + k_E E$. The right side is $V \times \mathrm{WACC}$, because $\mathrm{WACC} = [k_D(1 - t)D + k_E E]/V$. The left side is $k_A(V - t\,D)$, since $E + D - t\,D = V - t\,D$. So $\mathrm{WACC} = k_A(V - t\,D)/V = k_A(1 - t\,D/V)$.
>
> Then $V = (1 - t)X/\mathrm{WACC}$ means $V k_A(1 - t\,D/V) = (1 - t)X$, that is $k_A V - k_A t\,D = (1 - t)X$, so $V = (1 - t)X/k_A + t\,D = V_U + t\,D$.
>
> Numbers: $\mathrm{WACC} = 10\% \times (1 - 0.3 \times 0.4) = 10\% \times 0.88 = 8.8\%$.

> **Solution 9.11**
>
> $\beta_E = (1 + D/E)\beta_A$: at $D/E = 0$, $-0.2$; at $0.5$, $1.5 \times (-0.2) = -0.3$; at $1$, $2 \times (-0.2) = -0.4$. Costs of equity: $5\% - 0.2 \times 6\% = 3.8\%$, $5\% - 0.3 \times 6\% = 3.2\%$, $5\% - 0.4 \times 6\% = 2.6\%$.
>
> The cost of equity *falls* with leverage. The business's cash flows are a safe part plus a part that moves against the market. Borrowing hands more of the safe part to lenders, so the residual left to shareholders is increasingly concentrated in the countercyclical part; equity becomes a better hedge, and investors accept a lower expected return for it. This is the exception the lecture notes for $\beta_A < 0$.

> **Solution 9.12**
>
> (a) Constant $D/V$: $\beta_A = 1.30 \times 600/1{,}000 = 0.780$. Constant $D$: $D(1 - t) = 280$, so $\beta_A = 1.30 \times 600/880 = 0.886$.
>
> (b) Constant $D/V$: $\beta_E = 0.780 \times (1 + 1) = 1.560$, $k_E = 4\% + 1.56 \times 6\% = 13.36\%$. Constant $D$: $\beta_E = 0.886 \times (1 + 0.7 \times 1) = 1.507$, $k_E = 4\% + 1.507 \times 6\% = 13.04\%$.
>
> (c) Each formula is applied in both directions. The constant-$D$ formula attributes less of the comp's equity beta to leverage (so it finds a higher asset beta) and then adds back less financial risk when relevering. The two biases partly cancel, which is why using the *same* formula consistently matters more than which one is chosen, as long as the comp and the project have similar debt ratios. Here they differ (comp $D/E = 0.67$, project 1), so a gap of about 0.32 points of cost of equity remains.

> **Solution 9.13**
>
> (a) Software: $\beta_A = 0.965 \times 1.33 = 1.283$; $\mathrm{WACC} = 0.035 \times 7.5\% \times 0.65 + 0.965 \times (6\% + 1.33 \times 8\%) = 0.171\% + 16.058\% = 16.23\%$, printed as 16.2%. Chemicals: $\beta_A = 0.827 \times 1.34 = 1.108$; $\mathrm{WACC} = 0.173 \times 4.875\% + 0.827 \times (6\% + 10.72\%) = 0.843\% + 13.827\% = 14.67\%$, printed as 14.7%.
>
> (b) Relevered beta $1.2834/0.70 = 1.8335$; $k_E = 6\% + 1.8335 \times 8\% = 20.668\%$. $\mathrm{WACC} = 0.30 \times 4.875\% + 0.70 \times 20.668\% = 1.4625\% + 14.4676\% = 15.93\%$. The WACC falls by about 0.30 points, from 16.23% to 15.93%, even though the debt ratio rises almost ninefold. The apparent saving from "cheap" debt is offset by the higher cost of equity, and what is left comes from two sources. With these inputs the WACC is $6\% + 8\%\,\beta_A + (7.5\% - 6\% - 0.35 \times 7.5\%)\,D/V$, so raising $D/V$ by $0.265$ changes it by: the tax shield, $-0.35 \times 7.5\% \times 0.265 = -0.696$ points; and $+1.5\% \times 0.265 = +0.398$ points, because the table charges 7.5% for debt while unlevering with a debt beta of zero (a debt beta of zero would mean a 6% cost of debt). Net: $-0.298$ points. Only the first effect is real; the second is an inconsistency in the slide's simplified inputs.

> **Solution 9.14**
>
> (a) Free cash flow $20 \times 0.7 = 14$; $V_U = 14/0.10 = 140$; NPV $= 140 - 145 = -5$.
>
> (b) $\mathrm{PVTS} = t\,D = 0.3 \times 50 = 15$; APV $= -5 + 15 = 10$.
>
> (c) $\mathrm{WACC} = 10\% - 0.3 \times 6\% \times 0.4 = 10\% - 0.72\% = 9.28\%$; $V = 14/0.0928 = 150.862$; NPV $= 5.862$. Debt $0.4 \times 150.862 = 60.345$; shield $0.3 \times 0.06 \times 60.345 = 1.0862$ a year; $\mathrm{PVTS} = 1.0862/0.10 = 10.862 = 150.862 - 140$.
>
> (d) The project is worth undertaking only because of its financing side effects. Fixed debt of 50 produces a larger PVTS (15) than rebalanced debt that starts at 60.3 (10.86), because a fixed shield is safe and is discounted at $k_D$, while a rebalanced shield shares the project's risk and is discounted at $k_A$.

> **Solution 9.15**
>
> Annuity factor $(1 - 1.07^{-4})/0.07 = 3.3872$; $1.07^{-4} = 0.76290$.
>
> Subsidy: the project pays 1.5 a year instead of 3.5, a saving of 2 a year, worth $2 \times 3.3872 = 6.7744$. (Equivalently $50 - [1.5 \times 3.3872 + 50 \times 0.76290] = 50 - [5.0808 + 38.1448] = 6.7744$.)
>
> Tax shield on interest paid: $0.30 \times 1.5 = 0.45$ a year, worth $0.45 \times 3.3872 = 1.5242$.
>
> Total side effect added by APV: $6.7744 + 1.5242 = 8.2987$.

> **Solution 9.16**
>
> (a) $V_{U,0} = 40/1.10 + 50/1.21 = 36.364 + 41.322 = 77.686$. Shields $0.25 \times 0.06 \times 40 = 0.6$ and $0.25 \times 0.06 \times 20 = 0.3$: $\mathrm{VTS}_1 = 0.3/1.06 = 0.2830$, $\mathrm{VTS}_0 = (0.6 + 0.2830)/1.06 = 0.8330$. $V_0 = 78.519$, APV $= 78.519 - 70 = 8.519$.
>
> (b) Time 0: $E_0 = 78.519 - 40 = 38.519$; $k_{E,0} = 10\% + 4\% \times (40 - 0.833)/38.519 = 10\% + 4.067\% = 14.067\%$; $\mathrm{WACC}_0 = (40/78.519) \times 0.75 \times 6\% + (38.519/78.519) \times 14.067\% = 2.292\% + 6.901\% = 9.193\%$.
>
> Time 1: $V_{U,1} = 50/1.1 = 45.455$, $V_1 = 45.455 + 0.283 = 45.738$, $E_1 = 25.738$; $k_{E,1} = 10\% + 4\% \times (20 - 0.283)/25.738 = 10\% + 3.064\% = 13.064\%$; $\mathrm{WACC}_1 = (20/45.738) \times 4.5\% + (25.738/45.738) \times 13.064\% = 1.968\% + 7.352\% = 9.319\%$.
>
> Check, with the rates to four decimals of a percent ($9.3193\%$ and $9.1934\%$): $V_1 = 50/1.093193 = 45.738$ and $V_0 = (40 + 45.738)/1.091934 = 78.519$, the APV value.
>
> (c) $40/1.091934 + 50/1.091934^2 = 36.632 + 41.935 = 78.567$, which overstates the value by about 0.048.

> **Solution 9.17**
>
> (a) APV: the debt follows a schedule and falls sharply, so the WACC would change every year; the tax shields are a large, separately forecastable component. This is the lecture's leading case for APV. (b) WACC: the debt ratio is stable and the project is a copy of the firm, so a single WACC is correct and simple, and the firm's own WACC is a good estimate. (c) APV: the subsidy is a separate side effect best valued as its own component, and convertibles have no simple "cost" to put into a weighted average; WACC is not very flexible with hybrid securities. (d) Either method needs asset betas; the comps must be unlevered one by one with care. For the project itself, choose WACC only if *its* target debt ratio is stable; the comps' changing leverage is a reason to be careful when unlevering (their past betas average over different capital structures), not by itself a reason to prefer APV.

## 9.14 Summary

To value a project financed with debt and equity, start from its free cash flows, computed as if it were all-equity financed, and then account for financing in one of two ways. The WACC method lowers the discount rate: $\mathrm{WACC} = k_D(1 - t)\,D/V + k_E\,E/V$, using market values, the marginal tax rate and the project's *target* capital structure. A one-period derivation shows that this is exactly the rate that turns the free cash flow into the levered value, and the same accounting holds year by year. The APV method keeps the rate at the all-equity cost $k_A$ and adds the present value of the tax shields and any other side effects of financing.

Every input is a property of the project, not of the firm that undertakes it. The firm's own WACC is right only for projects that share its risk and its financing. Since projects rarely have traded securities, their discount rates come from comparables: unlever each comp's equity beta to an asset beta, average, and either relever at the project's target debt ratio (for WACC) or use the asset beta directly (for APV). Comparable firms share business risk but not financial risk, which is why equity betas must be unlevered before they are compared.

The two methods agree when they make the same assumption about debt policy. With a constant debt ratio, the shield is discounted at $k_A$, $k_A = k_D\,D/V + k_E\,E/V$ and $\mathrm{WACC} = k_A - t\,k_D\,D/V$; with a constant debt level, the shield is worth $t\,D$ and $\mathrm{WACC} = k_A(1 - t\,D/V)$. When debt follows a schedule, the WACC changes every year, and getting it right requires the APV components anyway. That is why the course recommends APV for complex, changing or highly leveraged capital structures, and says that otherwise the choice matters little.

- WACC: $k_D(1 - t)\,D/V + k_E\,E/V$, discounting unlevered free cash flows (Theorem 9.1).
- The "return above our financing cost" intuition is wrong: discount rates are project-specific (Section 9.4).
- $D/V$ is the project's target, in market values: neither the firm's current ratio nor the project's own financing.
- $k_D$: CAPM with debt betas of 0.2 to 0.3 when default risk is low; promised yields overstate it when default risk is high.
- Unlever, average, relever: $\beta_A = (D/V)\beta_D + (E/V)\beta_E$ and $\beta_E = \beta_A + (D/E)(\beta_A - \beta_D)$ for constant $D/V$; a $(1 - t)$ factor on debt for constant $D$ (Theorems 9.2, 9.3).
- Without taxes the WACC equals $k_A$ for every debt ratio (MM); with taxes it falls only by the tax shield.
- APV $=$ NPV(all-equity) $+$ PVTS $+$ PV(other side effects); PVTS is $t\,D$ for fixed debt, $t\,k_D D/k_A$ for a constant ratio, and a schedule discounted between $k_D$ and $k_A$ otherwise.
- With a changing debt schedule, year-by-year WACCs reproduce APV exactly (Proposition 9.5); a single constant WACC does not.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003, Lecture 14b, "Cost of Capital" (lecture slides by Katharina Lewellen, April 9, 2003): the two approaches, the WACC formula and perpetuity example, the "Why WACC?" one-period derivation, the warning about the firm's WACC, leverage ratio and its common mistakes, cost of debt and marginal tax rate, unlevering and relevering with comparables, business and financial risk, the General Electric WACC, the industry table, the relation to MM, APV steps and the Johnson & Johnson / Boston Scientific example, PVTS rules, extending APV, WACC versus APV, Appendices A and B (unlevering formulas) and Appendix C (the Anttoz WACC-versus-APV example). [Course page](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).
- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003, lecture notes LN14-15 "WACC and APV" (shortened, Dirk Jenter): the same sequence, the $\beta_D \approx 0$ forms of the unlevering and relevering formulas, the constant-$D$ unlevering formula in the APV step, the remark that marginal tax rates are often not observable, and Appendix I (relation to the MM theorem, the CAPM proof that the no-tax WACC is independent of leverage, the WACC fallacy revisited).
- Exercise 2 is adapted from the Lecture 14b WACC example; Exercise 8 from the Lecture 14b Boston Scientific example; Exercise 13 uses the Lecture 14b industry table; Exercise 16 is modelled on the Lecture 14b Appendix C example. All other examples, numbers and exercises are original.
- Earlier chapters of this book: Chapter 2 (MM, the asset beta and the WACC fallacy), Chapter 3 (the interest tax shield and its value), Chapter 8 (free cash flows).
- Supplementary (beyond the course): J. A. Miles and J. R. Ezzell, "The weighted average cost of capital, perfect capital markets, and project life: a clarification", *Journal of Financial and Quantitative Analysis* 15 (1980), for the refinement of the constant-ratio formula mentioned in Section 9.8.
