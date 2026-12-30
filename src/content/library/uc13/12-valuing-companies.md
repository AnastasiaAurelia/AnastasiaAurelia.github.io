## 12.1 The cash flows that never end

Chapter 8 valued a project by forecasting its free cash flows and discounting them. Chapters 9 and 10 supplied the discount rate (WACC) and the alternative of adding the tax shield separately (APV). A project, however, usually has an end date. A *company* does not. If you are asked what Brightwater Stores or Nicholson File is worth, the cash flows run on for as long as the business survives, and nobody can write down a forecast for year 47.

The lecture on valuing companies (15.402, Lectures 21a and 21b) answers with two complementary methods.

1. **Discounted cash flow (DCF).** Forecast free cash flow for a number of years, then summarise everything after the forecast in one number, the *terminal value*, and discount all of it. You may discount at the WACC or use APV, exactly as in Chapters 9 and 10.
2. **Comparables.** Look at what the market pays for similar listed companies, express that as a ratio (a *multiple*) such as price to earnings, and apply the ratio to the company you are valuing.

The two methods have opposite strengths. DCF is built from your own assumptions and shows where value comes from, but it is only as good as the forecast. Comparables use the market's information for free, but they say nothing about *why* a company is worth what it is. The lecture's closing message is that they are complements, not substitutes, and Section 12.8 returns to that.

The chapter then applies the methods to a purpose: deciding how much to pay for a whole company. The course closes with two cases. Cooper Industries considers buying Nicholson File and must work out the *maximum* price it can pay, and how much of that price comes from improvements only Cooper can make. In the Southland case a leveraged buyout (LBO) is proposed, and shareholders must decide whether the price offered is fair. The retained course materials contain only the assignment sheets for these two cases, not the case texts or their exhibits. So in Sections 12.9 and 12.10 you will meet the *questions* of each case, answered on stand-in companies with numbers invented by the author, always labelled as such.

> **Key idea: two ways to value a company**
>
> DCF: forecast free cash flow over a horizon, add a terminal value, discount. Comparables: apply the market's multiple for similar companies to your company's earnings, cash flow or assets. Use both, and when they disagree, find out why.

## 12.2 Terminal values: what to assume after the forecast

### The real problem

A forecast must stop somewhere. The lecture's advice is to forecast free cash flow until it is reasonable to think the company is in a *steady state*, and then to assume one of two things about what comes next.

- The company is **liquidated**: its assets are sold and the proceeds are paid out.
- Its free cash flow is a **perpetuity**: a stream that is flat, growing at a constant rate, or declining at a constant rate, forever.

The lecture adds a warning that is easy to skip: the length of the forecast horizon depends on the firm and the industry. A utility with stable demand may be in steady state after two years; a biotechnology firm may need fifteen. If the horizon is too short, the terminal value will assume a steady state that has not yet arrived, and the error is not small, because (as the numbers in Section 12.4 will show) the terminal value is usually most of the answer.

### Notation

Throughout the chapter:

- $T$ is the last forecast year; $t$ is the corporate tax rate (the lecture's notation). Years appear only as subscripts such as $s$, never as a bare $t$.
- $\mathrm{EBIT}_s$ is earnings before interest and taxes in year $s$, and $\mathrm{EBIT}_s(1-t)$ is the after-tax operating profit.
- $\mathrm{NWC}_s$ is net working capital, $\mathrm{PPE}_s$ is net property, plant and equipment, and $\mathrm{NA}_s = \mathrm{NWC}_s + \mathrm{PPE}_s$ is **net assets**, the operating capital the business has tied up.
- $\mathrm{Dep}_s$ is depreciation, $\mathrm{CAPX}_s$ is capital expenditure.
- $\mathrm{FCF}_s = \mathrm{EBIT}_s(1-t) + \mathrm{Dep}_s - \mathrm{CAPX}_s - \Delta\mathrm{NWC}_s$ is free cash flow, the unlevered definition of Chapter 8: interest is not subtracted, because financing is handled in the discount rate (WACC) or in a separate tax-shield term (APV).
- $k$ is the discount rate: the WACC in the WACC method, and the asset cost of capital $k_A$ for the cash flows in the APV method.
- $\mathrm{TV}_T$ is the terminal value at the end of year $T$, and $\mathrm{PVTV} = \mathrm{TV}_T/(1+k)^T$ is its present value today.

One identity makes everything below short. Net assets change by new investment minus depreciation: $\mathrm{NA}_s - \mathrm{NA}_{s-1} = \mathrm{CAPX}_s - \mathrm{Dep}_s + \Delta\mathrm{NWC}_s$, because capital expenditure adds to plant, depreciation removes from it, and working capital changes add directly. Call this change $\Delta\mathrm{NA}_s$. Then

$$
\mathrm{FCF}_s = \mathrm{EBIT}_s(1-t) - \Delta\mathrm{NA}_s .
$$

Free cash flow is after-tax operating profit minus the growth in the capital that earns it. A company that keeps its net assets constant pays out all its after-tax operating profit; a company that grows must keep some back.

### Terminal value in liquidation

**Intuition.** If the business will be shut down, the terminal value is simply the cash you get from selling the pieces. Think of selling a restaurant: the oven, the lease, the stock in the freezer. The tax rules make this slightly more subtle than "price minus cost", and the lecture sets it out in two parts.

**Part 1: salvage value.** Let the **salvage value** be

$$
\mathrm{SV} = \text{liquidation price} - \text{liquidation costs},
$$

the cash the firm receives from selling its fixed assets. The firm is taxed on the *gain*, which is the sale proceeds minus the book value of the assets sold, $\mathrm{SV} - \mathrm{PPE}$. So the cash it keeps is

$$
\mathrm{SV} - t(\mathrm{SV} - \mathrm{PPE}) = \mathrm{SV}(1-t) + t\,\mathrm{PPE}.
$$

This is the lecture's formula. Check the extreme cases. If the plant is sold exactly at book value, $\mathrm{SV} = \mathrm{PPE}$, no tax is due and the formula gives $\mathrm{PPE}(1-t) + t\,\mathrm{PPE} = \mathrm{PPE}$. If the plant is scrapped for nothing, $\mathrm{SV} = 0$, and the formula gives $t\,\mathrm{PPE}$: the firm *receives a tax saving* equal to $t$ times the book value it writes off. That is not paradoxical. A loss on sale is a deductible expense, and it reduces taxes elsewhere in the firm, provided the firm has other taxable profit against which to use it.

**Part 2: working capital.** When the business stops, it no longer needs inventory and receivables. The cash tied up in net working capital is released: for a terminal value at the end of year $T$, the lecture adds the whole balance $\mathrm{NWC}_T$ to the proceeds. (In the free-cash-flow formula, a final working-capital change of $-\mathrm{NWC}_T$ means the entire balance is released.)

The terminal value in liquidation is therefore

$$
\mathrm{TV}_T^{\mathrm{liq}} = \mathrm{SV}(1-t) + t\,\mathrm{PPE}_T + \mathrm{NWC}_T .
$$

**Where it goes wrong.** The formula takes book values of working capital at face value. In practice you cannot always collect all the receivables, and inventory may sell for more or less than its book value. In the lecture's words, you would like the *actual* value of working capital, not the book value. Any difference between actual and book value also has tax consequences, just as with plant: selling inventory for less than its book value creates a deductible loss.

> **Warning: liquidation is a floor, not a forecast**
>
> The lecture notes that liquidation value tends to *under*estimate the terminal value of a going concern, unless liquidation is actually likely. It is a useful lower bound: if a business is worth less as a going concern than as scrap, the market will tend to break it up.

### Terminal value as a flat perpetuity

If the business will carry on but not grow, free cash flow is the same every year. A level stream of $C$ per year, with the first payment one year from now, is worth $C/k$ today (the present value of $C/(1+k) + C/(1+k)^2 + \cdots$ is $C/k$). Applied at date $T$, the first payment arrives in year $T+1$:

$$
\mathrm{TV}_T = \frac{\mathrm{FCF}_{T+1}}{k}.
$$

For a firm with no growth the lecture makes one more simplification: depreciation equals capital expenditure (the plant is just maintained) and working capital is constant. Then $\Delta\mathrm{NA} = 0$ and

$$
\mathrm{TV}_T = \frac{(1-t)\,\mathrm{EBIT}_{T+1}}{k}.
$$

### Terminal value as a growing perpetuity

If free cash flow grows at a constant rate $g$ forever, starting from $\mathrm{FCF}_{T+1}$, the growing-perpetuity formula gives

$$
\mathrm{TV}_T = \frac{\mathrm{FCF}_{T+1}}{k - g}, \qquad \text{valid only for } g < k .
$$

The condition $g<k$ is not a technicality. If $g \ge k$ the discounted terms do not shrink, and the sum is infinite, which signals a modelling error: no business outgrows the whole economy forever.

The next step is to say what $\mathrm{FCF}_{T+1}$ is. The lecture's simplification is that net assets grow at the same rate as profits. Then profits grow at $g$ (so $\mathrm{EBIT}_{T+1} = (1+g)\mathrm{EBIT}_T$), and net assets grow at $g$ too, so the investment needed in year $T+1$ is

$$
\Delta\mathrm{NA}_{T+1} = g\,\mathrm{NA}_T .
$$

Substituting into $\mathrm{FCF} = \mathrm{EBIT}(1-t) - \Delta\mathrm{NA}$:

$$
\mathrm{FCF}_{T+1} = (1+g)(1-t)\,\mathrm{EBIT}_T - g\,\mathrm{NA}_T ,
$$

and so

$$
\boxed{\;\mathrm{TV}_T = \frac{(1+g)(1-t)\,\mathrm{EBIT}_T - g\,\mathrm{NA}_T}{k - g}\;}
$$

Read it in two pieces. The numerator is next year's after-tax operating profit minus the cash that must be reinvested to support the growth. Growth is not free: the larger $\mathrm{NA}_T$ is relative to profit, the more of each year's profit is swallowed by reinvestment.

**Sanity check.** Put $g = 0$. The formula collapses to $(1-t)\mathrm{EBIT}_T/k$, the flat perpetuity, as it should.

Two assumptions sit inside the growing formula and the lecture states both. First, net assets grow at the same rate as profits: the ratio of profit to capital stays constant, so there is a *linear* relationship between $\mathrm{EBIT}(1-t)$ and $\mathrm{NA}$. Second, $\Delta\mathrm{NA}$ is a good measure of the *replacement cost* of the capital: investing $g\,\mathrm{NA}$ really does buy growth of $g$ in profit. If the plant is old and book value understates what it would cost to replace, the formula understates the reinvestment needed.

### Discount the terminal value, too

A terminal value computed with the formulas above is a value *at date $T$*. To use it today, discount it further:

$$
\mathrm{PVTV} = \frac{\mathrm{TV}_T}{(1+k)^T}.
$$

The lecture lists this as a remark because it is so often forgotten. Which $k$? In the WACC method, $k$ is the WACC. In the APV method, $k$ is $k_A$ for the free cash flow, and the tax shields, which are valued separately, are discounted at a rate appropriate to the debt policy (Chapters 9 and 10).

> **Key idea: terminal value recipe**
>
> Liquidation: $\mathrm{SV}(1-t) + t\,\mathrm{PPE} + \mathrm{NWC}$. Flat perpetuity: $(1-t)\mathrm{EBIT}_{T+1}/k$. Growing perpetuity: $[(1+g)(1-t)\mathrm{EBIT}_T - g\,\mathrm{NA}_T]/(k-g)$. Then discount by $(1+k)^T$.

## 12.3 The lecture's example: XYZ Enterprises in five scenarios

The lecture's worked example puts all of this on one company. You are considering the acquisition of XYZ Enterprises, with the following balance sheet today (year 0) and five-year projections. The tax rate is $t = 34\%$ and the WACC is 13%. All amounts are in the same currency units.

| Balance sheet, year 0 | | | |
|---|---|---|---|
| Current assets | 50 | Current liabilities | 20 |
| Plant | 50 | Debt | 30 |
| | | Net worth | 50 |
| Total | 100 | Total | 100 |

| Projection | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|
| Sales | 200 | 217 | 239 | 270 | 293 |
| EBIT | 20 | 22 | 25 | 26 | 30 |
| NWC | 33 | 37 | 41 | 44 | 48 |
| Depreciation | 5 | 5 | 6 | 7 | 8 |
| CAPX | 10 | 10 | 15 | 6 | 20 |

The question is the value of XYZ's stock under five assumptions about what happens after year 5. We will also treat the market value of the debt as equal to its book value, 30.

### Step 1: free cash flow for years 1 to 5

Working capital today is current assets minus current liabilities, $50 - 20 = 30$. Each year's change in working capital is the difference between consecutive NWC values: $33 - 30 = 3$, $37-33 = 4$, $41 - 37 = 4$, $44-41 = 3$, $48-44 = 4$. After-tax operating profit is $\mathrm{EBIT}\times(1 - 0.34) = 0.66\,\mathrm{EBIT}$.

| | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|
| $\mathrm{EBIT}(1-t)$ | 13.20 | 14.52 | 16.50 | 17.16 | 19.80 |
| $+$ Depreciation | 5 | 5 | 6 | 7 | 8 |
| $-$ CAPX | 10 | 10 | 15 | 6 | 20 |
| $-$ $\Delta\mathrm{NWC}$ | 3 | 4 | 4 | 3 | 4 |
| FCF | 5.20 | 5.52 | 3.50 | 15.16 | 3.80 |

Discounting at 13%:

$$
\frac{5.20}{1.13} + \frac{5.52}{1.13^2} + \frac{3.50}{1.13^3} + \frac{15.16}{1.13^4} + \frac{3.80}{1.13^5} = 4.602 + 4.323 + 2.426 + 9.298 + 2.062 = 22.71 .
$$

This is the value of the five forecast years alone. Whatever happens afterwards is added to it.

### Step 2: net assets at year 5

We need two balances at the end of year 5. Plant evolves as plant at the start plus all capital expenditure minus all depreciation: $\mathrm{PPE}_5 = 50 + (10 + 10 + 15 + 6 + 20) - (5 + 5 + 6 + 7 + 8) = 50 + 61 - 31 = 80$. Net assets are plant plus working capital: $\mathrm{NA}_5 = 80 + 48 = 128$. As a check, start from $\mathrm{NA}_0 = 50 + 30 = 80$ and add each year's $\Delta\mathrm{NA}$: total capex $61$ minus depreciation $31$ plus total $\Delta\mathrm{NWC}$ $18$ gives $80 + 30 + 18 = 128$.

### Scenario 1: liquidation with zero salvage value

Selling the plant for nothing yields only the tax saving, $t\,\mathrm{PPE}_5 = 0.34\times 80 = 27.2$. The working capital of 48 is recovered in full. So $\mathrm{TV}_5 = 27.2 + 48 = 75.2$ and $\mathrm{PVTV} = 75.2/1.13^5 = 40.8$.

Firm value is $22.71 + 40.8 = 63.5$, and stock value is $63.5 - 30 = 33.5$.

### Scenarios 2 to 5: growing and flat perpetuities

Let $\alpha$ be the ratio of EBIT to sales after year 5, and $g$ the sales growth. Year-6 sales are $(1+g)\times 293$ and so $\mathrm{EBIT}_6 = \alpha(1+g)\,293$. Apply the growing-perpetuity formula in the form $\mathrm{TV}_5 = [\mathrm{EBIT}_6(1-t) - g\,\mathrm{NA}_5]/(k-g)$ with $\mathrm{NA}_5 = 128$:

$$
\mathrm{TV}_5 = \frac{\alpha(1+g)\,293\,(0.66) - g\,(128)}{0.13 - g}.
$$

> **Worked example 12.1: scenario 2, margin 10% and growth 5%**
>
> Here $\alpha = 0.10$ and $g = 0.05$. $\mathrm{EBIT}_6 = 0.10\times 1.05\times 293 = 30.765$, and after tax $30.765\times0.66 = 20.305$. Reinvestment is $0.05\times128 = 6.4$, so $\mathrm{FCF}_6 = 13.905$. The terminal value is $13.905/(0.13-0.05) = 173.8$.
>
> Discounted: $173.8/1.13^5 = 94.3$. Firm value: $22.71 + 94.3 = 117.0$. Stock value: $117.0 - 30 = 87.0$.
>
> *Sanity check.* The terminal value is about 81% of firm value (94.3 out of 117.0), a typical proportion, and it dwarfs the value of the first five years' cash flow.

The other three scenarios use the same formula:

| Scenario | EBIT/sales | Growth | $\mathrm{TV}_5$ | PVTV | Firm | Stock |
|---|---|---|---|---|---|---|
| 1 Liquidation | | | 75.2 | 40.8 | 63.5 | 33.5 |
| 2 | 10% | 5% | 173.8 | 94.3 | 117.0 | 87.0 |
| 3 | 10% | 0% | 148.8 | 80.7 | 103.4 | 73.4 |
| 4 | 5% | 5% | 46.9 | 25.5 | 48.2 | 18.2 |
| 5 | 5% | 0% | 74.4 | 40.4 | 63.1 | 33.1 |

The figure below puts the five scenarios side by side. Each bar splits the firm value into the five forecast years (the same 22.71 in every bar) and the discounted terminal value; the stock value is what remains after subtracting the debt of 30.

<!-- visual:f12-1 -->

What to notice: the stock value ranges from 18.2 to 87.0, a spread of nearly five to one, and every bit of that spread comes from the part of the bar *after year 5*. Two comparisons are especially instructive. Compare scenarios 2 and 3: with a healthy 10% margin, growth *adds* value (87.0 against 73.4). Compare scenarios 4 and 5: with a thin 5% margin, growth *destroys* value (18.2 against 33.1), because each unit of growth costs reinvestment and the profit it earns is too small to repay it. Section 12.4 explains exactly where the dividing line lies.

## 12.4 When is growth valuable? Economic value added

### The problem

Managers like growth. The lecture's example shows that growth is sometimes bad for value. We want a clean test.

### Derivation

Fix the profit in the last forecast year. Write $X = (1-t)\mathrm{EBIT}_T$, the after-tax operating profit, and $\mathrm{NA} = \mathrm{NA}_T$. With no growth the terminal value is $X/k$; with growth $g > 0$ it is $[(1+g)X - g\,\mathrm{NA}]/(k-g)$. Growth is worthwhile when the second exceeds the first:

$$
\frac{(1+g)X - g\,\mathrm{NA}}{k-g} > \frac{X}{k}.
$$

Both denominators are positive (we need $0 < g < k$ and $k>0$), so we may multiply both sides by $k(k-g)$ without reversing the inequality:

$$
k\big[(1+g)X - g\,\mathrm{NA}\big] > X(k-g).
$$

Expand the left side as $kX + kgX - kg\,\mathrm{NA}$ and the right as $kX - gX$. Cancel $kX$ from both sides:

$$
kgX - kg\,\mathrm{NA} > -gX \quad\Longleftrightarrow\quad g\,\big[(1+k)X - k\,\mathrm{NA}\big] > 0 .
$$

Since $g>0$, the condition is $(1+k)X > k\,\mathrm{NA}$, that is,

$$
\frac{X}{\mathrm{NA}} = \frac{(1-t)\mathrm{EBIT}}{\mathrm{NA}} > \frac{k}{1+k} \approx k .
$$

The after-tax return on net assets must exceed (slightly less than) the cost of capital. The lecture states the approximate version: $\mathrm{EBIT}(1-t)/\mathrm{NA} > k/(1+k) \approx k$. Replacing $k/(1+k)$ by $k$ gives the cruder, slightly stricter test

$$
\mathrm{EVA} = \mathrm{EBIT}(1-t) - k\,\mathrm{NA} > 0 .
$$

**Economic value added (EVA)** is the after-tax operating profit left over after charging the business for the capital it uses at the cost of capital $k$. The intuition from the lecture: growth is good when the cost of the additional net assets is more than compensated by the capitalised increase in after-tax profit. The exact threshold, $k/(1+k)$, is a little below $k$ because of timing: the model books the reinvestment $g\,\mathrm{NA}_T$ at the same date as the first extra profit $gX$ it is credited with, so the capital is charged one year less interest, $\mathrm{NA}/(1+k)$ rather than $\mathrm{NA}$. For the rest of the chapter use the exact test $X/\mathrm{NA} > k/(1+k)$; the EVA version is the quick approximation. The derivation assumed $g>0$; for a *declining* firm ($g<0$) the final division by $g$ reverses the inequality, and the sign of the test flips.

### Check on XYZ

In the XYZ example $X = \alpha\times 293\times0.66$ and $\mathrm{NA} = 128$. The threshold is $0.13/1.13 = 0.1150$. Scenario 2 and 3 have $\alpha = 10\%$: $X/\mathrm{NA} = 19.34/128 = 0.151 > 0.115$, so growth helps, as the table showed. Scenarios 4 and 5 have $\alpha = 5\%$: $X/\mathrm{NA} = 9.67/128 = 0.0755 < 0.115$, so growth destroys value. The break-even margin is $\alpha = 128\times0.1150/(293\times0.66) = 7.6\%$: at that margin growth neither helps nor hurts, and any growth rate gives the same terminal value.

The figure below shows this as a family of curves. Each curve plots $\mathrm{TV}_5$ against the growth rate $g$ for a given margin, with the net assets and the cost of capital of the XYZ example.

<!-- visual:f12-2 -->

The curve for 10% slopes up; the curve for 5% slopes down; a curve for 7.6% would be flat. This is the whole content of EVA: the *sign* of the profit-over-capital-charge gap decides whether growth is good.

### The interactive: change the margin, growth and cost of capital

The interactive below lets you move the margin, the growth rate and the discount rate and watch the five-year value, the terminal value and the stock value change, along with the verdict on whether growth is worth having.

<!-- visual:i12-1 -->

### Remarks and limits of EVA

The lecture is careful about what EVA is and is not.

- EVA is a *snapshot*. It looks at one year's profit and capital and ignores what that implies for future cash flows. It is a particular incarnation of NPV, under assumptions such as the linear relationship between profit and net assets that we used above.
- Use EVA as a simple test of whether a business is generating value and whether growth enhances it, and as a way of setting goals. Its appeal is that one measure serves capital budgeting, performance evaluation and managerial pay.
- Be wary of EVA for young companies, for companies in rapidly changing environments, and for companies whose book values are poor measures of replacement cost. In each case, the capital charge $k\,\mathrm{NA}$ is computed from a number that does not mean what the formula needs it to mean.
- EVA has nothing to do with the **sustainable growth rate**. The sustainable growth rate answers "how fast can I grow without raising my leverage ratio or issuing equity?" It says nothing about whether growing is a good idea. EVA answers the second question and not the first.

## 12.5 Valuation by multiples

### The real problem

A DCF valuation needs a forecast, a discount rate, and a terminal value, and each is an opinion. There is a quicker route that borrows other people's opinions. Thousands of investors have already put prices on listed companies. If a company similar to yours is priced at 15 times its earnings, perhaps yours is worth about 15 times *its* earnings. The lecture calls this valuation by **multiples** (or *comparables*): assess the firm's value based on the value of publicly traded comparables.

### The families of multiples

The lecture sorts multiples into three groups.

- **Cash-flow-based value multiples**: the market value of the whole firm divided by a flow, such as $\mathrm{MV}_{\text{firm}}/\text{Earnings}$, $\mathrm{MV}_{\text{firm}}/\mathrm{EBITDA}$ or $\mathrm{MV}_{\text{firm}}/\mathrm{FCF}$. Here **EBITDA** is earnings before interest, taxes, depreciation and amortisation, and $\mathrm{MV}_{\text{firm}}$ is the market value of debt plus equity.
- **Cash-flow-based price multiples**: the price of the *equity* divided by an equity-flavoured flow: Price/Earnings (P/E), Price/EBITDA, Price/FCF.
- **Asset-based multiples**: $\mathrm{MV}_{\text{firm}}/\mathrm{BV}_{\text{assets}}$ and $\mathrm{MV}_{\text{equity}}/\mathrm{BV}_{\text{equity}}$, the second being the familiar market-to-book ratio. Here BV means book value.

The difference between a value multiple and a price multiple is the difference between claims. A firm's operating profit is shared between lenders and shareholders; a *value* multiple divides the value of both claims by a profit that belongs to both (EBITDA, or after-tax operating profit). A *price* multiple divides only the shareholders' value by a profit that belongs only to shareholders (net income). Mixing them is a classic error: dividing equity value by EBIT, or enterprise value by net income, compares things that do not match.

The lecture adds that for firms with no earnings or little asset base, such as young technology companies, analysts invent other multiples: price-to-patents, price-to-subscribers, "or even price-to-PhD". For transactions you can also use multiples from comparable transactions, such as similar takeovers.

### The three-step procedure

1. Identify firms in the same business as the firm you want to value.
2. Compute the multiple (say P/E) for each comparable and come up with an estimate for the target, for instance the average.
3. Multiply that estimated multiple by the target's own earnings.

The lecture states the hope behind it in one line: firms in the same business should have similar multiples. Section 12.6 shows the procedure on a real-sized example, and Section 12.7 asks when the hope is justified.

## 12.6 The ADI example: four multiples, four answers

The lecture illustrates with a company it calls ADI, as of December 1995, compared with five other listed companies. The data below are the lecture's (amounts in millions of dollars, except per-share figures).

| ADI | EBIT | Tax rate | Net income | Book equity | Book liabilities | Shares |
|---|---|---|---|---|---|---|
| Dec. 1995 | 163.6 | 25% | 119.3 | 656.0 | 345.7 | 114.5 million |

| | ADI | Burr-Brown | Linear Tech. | Maxim | Siliconix | Motorola | Mean without ADI |
|---|---|---|---|---|---|---|---|
| ROE | 18.2% | 16.3% | 25.5% | 23.4% | 26.8% | 16.1% | 21.6% |
| Liabilities/Assets | 34.5% | 29.0% | 16.9% | 22.1% | 56.6% | 51.5% | 35.2% |
| 5-year sales growth | 14.3% | 9.9% | 32.2% | 43.1% | 14.0% | 20.3% | 23.9% |
| P/E | | 14.2 | 25.8 | 30.3 | 15.2 | 18.9 | 20.9 |
| (D+E)/EBIT(1-t) | | 16.3 | 26.6 | 30.3 | 18.3 | 24.2 | 23.1 |
| Market/book equity | | 2.3 | 6.6 | 7.1 | 4.1 | 3.0 | 4.6 |
| Market/book firm | | 1.9 | 5.6 | 5.7 | 2.3 | 2.0 | 3.5 |

Here $(D+E)/\mathrm{EBIT}(1-t)$ is the value multiple: the market value of debt plus equity over after-tax operating profit.

The spread among the five comparables is wide: P/E ranges from 14.2 to 30.3. A plain average of 20.9 would treat ADI as typical. The lecture's comment is blunt: there is no exact science to the choice of multiple, it takes experience and judgment. It then makes an illustrative judgment.

- ADI's five-year sales growth (14.3%) is below the comparables' average (23.9%) so the lecture shades the P/E and the value multiple down by 15%: $20.9\times0.85 = 17.8$ and $23.1\times 0.85 = 19.6$.
- ADI's ROE (18.2%) is below the average (21.6%), so it shades both asset multiples down by 15%: $4.6\times0.85 = 3.9$ and $3.5\times0.85 = 3.0$.

The 15% is a judgment call, not a derived number; the point of the example is to show the mechanics and the range of answers.

### The calculation

First compute ADI's own measures: after-tax operating profit $\mathrm{EBIT}(1-t) = 163.6\times0.75 = 122.7$; book value of the firm (assets) $= 656.0 + 345.7 = 1001.7$. Then apply each multiple to the matching measure:

| | P/E | (D+E)/EBIT(1-t) | M/B equity | M/B firm |
|---|---|---|---|---|
| Multiple | 17.8 | 19.6 | 3.9 | 3.0 |
| ADI measure | 119.3 | 122.7 | 656.0 | 1001.7 |
| Firm value | | 2409.2 | | 2980.1 |
| Equity value | 2119.4 | 2063.5 | 2565.0 | 2634.4 |
| Price per share | 18.5 | 18.0 | 22.4 | 23.0 |

For a **price** multiple (the two multiples on equity), the product is already the equity value. For a **value** multiple (the other two), the product is the *firm* value, and you subtract debt of 345.7 to reach the equity value. Equity value divided by the 114.5 million shares gives the price per share. For instance $2063.5/114.5 = 18.0$.

(The lecture's arithmetic uses the unrounded shaded multiples, $20.9\times0.85 = 17.765$ and so on; with the rounded 17.8 you would get 2123.5 instead of 2119.4. Use unrounded multiples in a spreadsheet.)

<!-- visual:f12-3 -->

The figure shows what to notice. The two cash-flow multiples agree closely, at about 18 to 18.5 dollars a share. The two asset multiples, which rest on book value, are 22 to 23 dollars, noticeably higher. The lecture's rule of thumb from its pros and cons list applies: when the answers disagree, find out why. The two families embed different assumptions. The cash-flow multiples reflect ADI's earnings, and ADI earns a lower ROE than its comparables. The asset multiples credit ADI with a market-to-book ratio typical of a high-ROE group, and book values themselves can vary with the age of plant. Neither method is the final answer; the spread of 18.0 to 23.0 *is* the honest answer from this data.

## 12.7 What multiples assume

### The theory behind a multiple

Why would two firms have the same multiple? Take the DCF view. If a firm's free cash flow is a growing perpetuity, then

$$
\mathrm{MV}_{\text{firm}} = \frac{\mathrm{FCF}_1}{\mathrm{WACC} - g}
\qquad\Longrightarrow\qquad
\frac{\mathrm{MV}_{\text{firm}}}{\mathrm{FCF}_1} = \frac{1}{\mathrm{WACC} - g}.
$$

(The lecture writes FCF for the first payment.) The ratio depends only on the discount rate and the growth rate. So two firms have the same value-to-FCF multiple if three things hold: their free cash flows are both perpetuities, they have the same WACC, and they grow at similar rates. The same WACC requires similar business risk and *similar leverage*, because the WACC depends on $D/(D+E)$.

The equity version has its own assumptions. If $E$ is the cash flow to shareholders and is a perpetuity growing at $g$, then $P = E/(k_E - g)$. If earnings equal that cash flow (all earnings are paid out, with no net reinvestment), $P/E = 1/(k_E - g)$; with partial payout the ratio is the payout fraction times $1/(k_E-g)$. Same-multiple firms need the same cost of equity $k_E$, which requires similar leverage, and similar growth.

> **Key idea: what a multiple is**
>
> A multiple is a compressed DCF. $\mathrm{MV}/\mathrm{FCF} = 1/(\mathrm{WACC} - g)$ if the cash flow is a perpetuity growing at $g$. Using a comparable's multiple assumes the comparable has the same $\mathrm{WACC} - g$ as your firm.

### Reading a multiple backwards

The relation runs both ways. If a listed firm trades at $\mathrm{MV}/\mathrm{FCF}_1 = 14$ and its WACC is 10%, the market is implicitly assuming $g = 0.10 - 1/14 = 2.86\%$. You can compare that implied growth rate with your own forecast.

### Leverage and equity-based multiples

Multiples based on equity value, such as P/E, ignore the effect of leverage on the cost of equity, or silently assume the firms have similar leverage. A short example shows how much it matters.

> **Worked example 12.2: two identical businesses, different P/E**
>
> Two firms have the same business, with $\mathrm{EBIT}(1-t) = 100$ every year forever, $t = 30\%$, and an asset cost of capital $k_A = 10\%$. Firm U has no debt. Firm L has permanent debt of 400 at an interest rate of 6%. Assume the Modigliani–Miller result with taxes from Chapter 3: debt adds the tax shield, worth $tD$.
>
> *Firm U.* Value $= 100/0.10 = 1000$, all equity. Net income $= 100$. $\mathrm{P/E} = 10$.
>
> *Firm L.* Firm value $= 1000 + 0.30\times400 = 1120$; equity $= 1120 - 400 = 720$. EBIT is $100/0.7 = 142.86$; interest is $0.06\times400 = 24$, so net income is $(142.86 - 24)\times0.7 = 83.2$. $\mathrm{P/E} = 720/83.2 = 8.65$.
>
> Same business, but P/E differs by about 13.5% ($8.65/10 - 1$). The value multiple $\mathrm{MV}_{\text{firm}}/[\mathrm{EBIT}(1-t)]$ is 10.0 for U and 11.2 for L: it differs only by the tax shield, which is the genuine difference between the two financing policies.

The comparison shows why the lecture advises multiples of FCF and EBITDA when accounting differences or leverage differences are large: they are less contaminated by financing and by accounting choices that sit between EBIT and net income.

### Cross-checking several multiples

Because the assumptions are rough at best, the lecture recommends computing several multiples and checking that they give similar answers. If not, find out why not. The ADI figure above is exactly that exercise.

## 12.8 Comparables and DCF: pros, cons and the complementarity

### The ledger of the comparables method

The lecture lists the strengths of comparables.

- It incorporates a lot of information from other valuations in a simple way.
- It embodies the market consensus about discount rates and growth rates: you borrow the market's view without having to estimate it. The lecture calls this a free ride on the market's information.
- It disciplines your valuation. If your DCF value for a firm is double what comparable firms fetch, you must be able to explain the difference.

And its weaknesses.

- It assumes all firms are alike in growth, cost of capital and business mix. True comparables are hard to find.
- It copes badly with firm-specific information. This is especially a problem when operating changes will be implemented after an acquisition, which is exactly the situation in Section 12.9.
- Accounting differences contaminate earnings and equity-based measures. Multiples of FCF and EBITDA are therefore preferable, and book values differ across firms depending on the age of plant.
- If everyone uses comparables, who does the fundamental analysis? A market in which each price is justified by the prices of others has no anchor.

The lecture's list for DCF mirrors it. DCF is built from specific forecasts, shows the impact of strategic changes, and ties value to fundamentals. But the cash flows are only as good as the forecasts, one might forget something, the managers' future behaviour must be forecast (unless you are in control), and the discount rate relies on a theory such as the CAPM that may be imprecise in this case.

### Two famous test cases

The lecture applies comparables in two settings that show their limits.

**The conglomerate discount.** Is a conglomerate worth the sum of its parts? Compute the firm value to assets ratio for the conglomerate. For each of its business segments, take the median ratio of single-segment firms in the same industry. Weight these by the share of the conglomerate's assets in each industry and add up. The lecture reports that on average conglomerates are worth 12% *less* than the sum of their parts. It lists three possible interpretations: conglomerates are an inefficient form of organisation, or the stock market does not get it, or the comparables method does not work. The data cannot decide among them, a good reminder that a multiple measures a gap but not its cause.

**Internet stocks, March 2000.** The lecture shows that price to sales ratios of Internet stocks were spread much more widely, and much higher, than those of all stocks. In its table of March 2000 data (billions of dollars) the group of Internet stocks had equity market value of 651.6 against sales of 12.1, a value-to-sales ratio of $651.6/12.1 = 53.9$; Intel's was $408/29.4 = 13.9$ and IBM's $194.1/87.5 = 2.2$. The Internet group's total net income was *negative*, $-7.2$, so a price-to-earnings multiple could not even be computed. Sales multiples are what remained, and they give no guidance about profit. The lecture then asks the right question, which is the DCF question run backwards: what growth and margin assumptions would have justified such valuations? Its table, with a discount rate of 10% and long-term growth of 6%, shows that a 5% profit margin and 20% short-run growth for 10 years yields a value of only 7.7 (billion dollars) for the group, against the actual 651.6; even 30% growth for 30 years at a 10% margin gives 744.5, barely above it.

### Complements, not substitutes

The wrap-up lecture states the conclusion in two parts. Multiples are important but don't tell you *where value comes from*, nor whether the comparables are *really comparable*. DCF analysis, including real options, forces you to justify the valuation, but it is only as good as its assumptions. The practical recipe: value the company by DCF; check the result against multiples; and when they disagree, treat the gap as a question to be answered rather than an average to be taken.

### Companies for sale and start-ups

The course frames company valuation as the tool for two settings, mergers and acquisitions on the one hand and start-ups on the other. The slides add several things that a pure DCF can miss.

- **Control.** With a controlling stake you can influence operations, implement synergies and capture part of their value. A minority holder cannot. An entrepreneur may also care about "the vision", which is not in any cash flow.
- **Diversification.** A large individual shareholder, such as the entrepreneur who founded the company, may be very undiversified, at least for a while. The risk she bears is then not the risk the CAPM prices, and her private valuation of her stake may differ from the market's.
- **Liquidity.** A private company's shares cannot be sold quickly, which matters for its value, and the valuation must account for IPO plans.

For a start-up the forecast horizon is long and the terminal value is nearly everything. For a company with no earnings, the multiples are unusual, and the Internet figures above are a warning about trusting them.

## 12.9 Cooper Industries and Nicholson File: the most you can pay

### The questions

Case 11 of the course (Cooper Industries, Inc.) puts the class in the role of an adviser to Cooper's top management, who are considering acquiring a company called Nicholson File. The assignment sheet asks four questions, in this order.

1. Why is Cooper interested in acquiring Nicholson File?
2. What is the *maximum price* Cooper should be willing to pay for all of Nicholson's common stock, assuming an 11% cost of capital, 6% yearly growth in future sales and no improvement in managing working capital, in three cases: (a) no margin improvement; (b) cost of goods sold falls to 67% of sales in 1972 and 65% thereafter; (c) in addition, selling, general and administrative expenses (SG&A) fall to 21% of sales in 1973, 20% in 1974 and 19% thereafter?
3. In the most optimistic scenario, 2(c), how much improvement in the ratio of net working capital to sales would Cooper need to justify \$50 a share, and is that a reasonable target?
4. What should Cooper's chief executive do: buy, and if so how and on what terms?

The retained materials contain only this sheet. They do not include the case narrative, Nicholson's financial statements, or the answers. So this section does not report Nicholson's numbers, and it does not say what the real company decided. Instead it builds a small company with the same structure, **Tarn Tools** (all numbers below are the author's), and works through exactly the same four questions. *Beyond the course: Tarn Tools, its numbers and its recommendation are author-created.*

### The logic of a maximum price

Start with question 2, because it contains the central idea. The most Cooper should pay for Nicholson is the value of Nicholson *to Cooper*: the present value of the free cash flows that Nicholson will produce *under Cooper's ownership and operating plan*, minus the debt, divided by the number of shares. If Cooper pays exactly that, the acquisition has zero NPV for Cooper: it pays out all the value it creates. Any price below the maximum leaves some of the value with Cooper's shareholders.

This explains question 1. A buyer is willing to pay more than the market price only if the buyer expects to create value that the market price does not include. The sheet itself names the sources by the scenarios it tests: lower cost of goods sold, lower SG&A, and better management of working capital. Each is something a new owner can do and a passive shareholder cannot. In the lecture's terms, this is what a controlling stake buys: the ability to influence operations, implement synergies and capture part of their value.

### Tarn Tools: the model

Amounts are in millions of dollars. Tarn has sales of 100 today and the two cases will assume the following.

- Sales grow 6% a year, forever.
- Net assets are 40% of sales: net working capital of 25% of sales and net plant of 15% of sales. Today $\mathrm{NA}_0 = 40$. Each year, net assets are set to 40% of that year's sales, so $\Delta\mathrm{NA}_s = 0.40\,(S_s - S_{s-1})$.
- The tax rate is 40% and the cost of capital is 11% (the figures of the sheet).
- Debt is 20 and there are 2 million shares. Tarn's shares trade at \$20, so its equity market value is 40.
- Forecast five years, then use the growing perpetuity of Section 12.2 for the terminal value.

With $S_s = 100\times1.06^s$, free cash flow is $\mathrm{FCF}_s = S_s\,m_s\,(1-0.40) - \Delta\mathrm{NA}_s$, where $m_s = 1 - (\text{COGS ratio}) - (\text{SG\&A ratio})$ is the pre-tax operating margin. There is no separate depreciation line: the model works directly in net assets.

The three scenarios copy the *shape* of the sheet's:

| Scenario | Cost of goods sold | SG&A | Margin |
|---|---|---|---|
| a. No improvement | 72% every year | 22% every year | 6% |
| b. Cost of goods only | 70% in year 1, 68% afterwards | 22% | 8% in year 1, 10% afterwards |
| c. Cost of goods and SG&A | as in b | 21%, 20% in years 1, 2, then 19% | 9%, 12%, then 13% |

> **Worked example 12.3: Tarn's maximum price in scenario b**
>
> *Sales:* $S_1, \ldots, S_6 = 106.00,\ 112.36,\ 119.10,\ 126.25,\ 133.82,\ 141.85$.
>
> *Year 1.* Operating profit is $106\times0.08 = 8.48$; after tax, $8.48\times0.6 = 5.088$. Net assets rise from 40 to $0.40\times106 = 42.4$, so $\Delta\mathrm{NA}_1 = 2.4$ and $\mathrm{FCF}_1 = 5.088 - 2.4 = 2.688$.
>
> *Years 2 to 5.* With a 10% margin, $\mathrm{FCF}_2 = 112.36\times0.10\times0.6 - 0.40\times 6.36 = 6.742 - 2.544 = 4.198$, and likewise $\mathrm{FCF}_3, \mathrm{FCF}_4, \mathrm{FCF}_5 = 4.449, 4.716, 4.999$. Discounted at 11%, the five years are worth 15.16.
>
> *Terminal value.* $\mathrm{FCF}_6 = 141.85\times0.10\times0.6 - 0.40\times(141.85 - 133.82) = 8.511 - 3.212 = 5.299$, so $\mathrm{TV}_5 = 5.299/(0.11 - 0.06) = 105.99$ and $\mathrm{PVTV} = 105.99/1.11^5 = 62.90$.
>
> *Value.* Firm 78.05; equity $78.05 - 20 = 58.05$; per share $58.05/2 = \$29.03$. This is the most a buyer who achieves scenario b could pay.

Doing the same for a and c gives the results below.

| Scenario | PV of years 1 to 5 | PVTV | Firm | Equity | Maximum price per share |
|---|---|---|---|---|---|
| a | 5.83 | 22.49 | 28.32 | 8.32 | \$4.16 |
| b | 15.16 | 62.90 | 78.05 | 58.05 | \$29.03 |
| c | 21.32 | 93.20 | 114.52 | 94.52 | \$47.26 |

Tarn trades at \$20. Read the table as a statement about what the market has priced in. With no improvement at all (a), Tarn is worth \$4.16 a share, far below the market. The market price is therefore already paying for *some* improvement, from someone. The maximum prices in b and c are above \$20, and the gap between a maximum price and the market price is the pool of value that a bidder and the sellers will divide.

### Why is scenario a so low? Growth that destroys value

The first scenario hides a lesson from Section 12.4. In scenario a, the after-tax return on net assets is $0.06\times0.6/0.40 = 9\%$, which is below the threshold $k/(1+k) = 0.11/1.11 = 9.91\%$. Tarn earns less than its cost of capital on every dollar it reinvests, so its 6% growth *subtracts* value. In scenario b the terminal return is $0.10\times 0.6/0.40 = 15\%$ and in c it is $0.13\times0.6/0.40 = 19.5\%$, both above the threshold: there, growth adds value. The improvements in margin therefore work twice. They raise profit, and they turn growth from a drag into a benefit.

<!-- visual:i12-2 -->

The interactive reproduces the three scenarios and lets you change the working-capital ratio and the cost of capital. In the default view (scenario c, working capital at 25% of sales, cost of capital 11%) it should show a price of \$47.26.

### Question 3: how much better must working capital be?

Value is a straight line in the working-capital ratio. Let $w$ be net working capital as a fraction of sales from year 1 onward (so net assets are $(w + 0.15)S_s$ in every year from year 1, while today's net assets stay at 40). Then $w$ appears only in $\Delta\mathrm{NA}$, never in operating profit, so every discounted cash flow is linear in $w$, and so is the price per share. Computing the price at two values of $w$ gives the slope. In either scenario b or c the price per share changes by about \$1.05 for each percentage point of sales by which the working-capital ratio changes (a lower ratio releases cash and raises the price).

Solve for the working-capital ratio that justifies a price of \$50 in the most optimistic scenario c. Price is \$47.26 at $w = 25\%$ and rises \$1.05 for each point of reduction. The exact solution is $w = 22.39\%$. Cooper must therefore cut Tarn's working capital from 25.0% to 22.4% of sales, about 2.6 points or 10% of the working capital it carries, on top of the margin gains in c, just to justify \$50.

Is that a reasonable target? The right way to answer on the actual case is to compare the target's days of inventory and receivables with those of its competitors and of Cooper's other businesses, and to ask what in the product line limits faster turns. That evidence is in the case exhibits, which are not retained. What can be said without the exhibits is structural: the working-capital cut is the third improvement in a plan that already assumes two, and the \$50 price is justified only if all three succeed together.

### Question 4: the recommendation

A recommendation must connect the valuation to a price. Three principles emerge.

- **The bid has a floor and a ceiling.** The floor is the market price (\$20): sellers will not accept less, and in practice a premium is needed. The ceiling is the maximum price in the scenario you believe. Paying the ceiling gives all the created value to the sellers.
- **Weight the scenarios by how likely you think they are.** If the author's judgment is that scenario a (no improvement) has probability 0.2, b has 0.5 and c has 0.3, then the expected maximum price is $0.2(4.16) + 0.5(29.03) + 0.3(47.26) \approx \$29.52$. A bid near \$30 would break even in expectation, leaving no margin for error.
- **Pay for what the market cannot copy.** The improvements in c come from Cooper's operating skill, not from anything the market sees. Paying away that value in the price is paying for Cooper's own contribution.

On these author-created numbers a bid of about \$25 is defensible: a 25% premium over the market price, expected to leave Cooper $(29.52 - 25)\times2 = \$9.0$ million of expected value, and still about 14% below scenario b's \$29.03. The bid is above the market price that sellers could get elsewhere, and below the expected value to Cooper. That is "how and on what terms": cash for the whole equity, with the price justified by scenario b rather than c.

> **Key idea: maximum price and the split of gains**
>
> Maximum price for the equity $=$ [PV of free cash flows under the buyer's plan $-$ debt] $/$ shares. The buyer's gain from paying price $P$ is (maximum price $- P$) times shares. The sellers' gain is ($P -$ market price) times shares. The two gains add up to the value the buyer's plan creates.

## 12.10 The Southland Corporation: valuing a leveraged buyout

### The questions

Case 12 (The Southland Corporation) is marked optional on the assignment sheet. The class is asked to act for Southland's *shareholders*, not for the family proposing the buyout, and to analyse a proposed leveraged buyout (LBO). The four questions:

1. What are the possible motives for an LBO of Southland?
2. Estimate the value of Southland's shares under the proposed LBO plan using the adjusted present value (APV) approach, taking the 1988–1997 projections in the case's Exhibit 4 as given. You must work out a post-1997 terminal value yourself, using a 36% tax rate and a pre-transaction equity beta of 1.0.
3. Are the projections plausible? If not, what is a more reasonable estimate of Southland's value?
4. What should the shareholders be told to do?

Again, the retained materials contain only this sheet. The exhibits, the projections, and the actual terms are not available, so as in Section 12.9 we answer the questions on a stand-in company with the same structure, **Brightwater Stores**. *Beyond the course: Brightwater, its projections and the bid are author-created.*

### Question 1: why do an LBO at all?

An LBO is a going-private transaction in which a buyer, often the managers or a founding family with a financial sponsor, acquires all the shares with a great deal of debt (Chapter 5). The motives, in the language of earlier chapters, fall into four groups.

- **Tax shields.** Debt interest is deductible, and an LBO raises debt from a small base to a very large one. The shield $tD$ can be a quarter of the value of the company (Chapter 3).
- **Discipline.** Debt commits cash to lenders and leaves less free cash flow for managers to waste (the free cash flow problem of Chapter 5). The evidence is suggestive, but it cannot separate the effect of debt from the effect of concentrated ownership.
- **Incentives and control.** Managers who own the company have reasons to run it well, and a private company escapes the pressures of public markets.
- **Undervaluation or information.** Insiders may believe the market undervalues the company. A shareholder's representative must treat this as a warning: if insiders think the shares are cheap, selling at the proposed price transfers value to the insiders.

None of these motives is by itself a reason to accept. Each must be turned into a number, and APV is the tool for that, because the debt in an LBO is large, risky and repaid on a schedule (Chapter 10).

### Question 2: the APV valuation

APV has three steps, as in Chapter 9.

1. Value the free cash flows as if the firm were all equity, discounting at the asset cost of capital $k_A$. This includes a terminal value.
2. Value the tax shields from the planned debt schedule.
3. Add. The sum is the value of the firm's operating assets under the plan. Subtract the existing debt that must be refinanced to find the value of the equity.

**The asset cost of capital.** The sheet gives a *pre-transaction* equity beta of 1.0. A firm with little debt before the deal has an equity beta close to its asset beta, but a firm with debt must be unlevered as in Chapter 9, and the choice matters because the asset beta, not the post-LBO equity beta, is the beta of the operations. For Brightwater, the author sets an asset beta of 0.90, a risk-free rate of 5% and a market risk premium of 6%, so $k_A = 5\% + 0.90\times6\% = 10.4\%$. The cost of the LBO debt is $k_D = 10\%$ and the tax rate is $t = 36\%$, the sheet's figure.

**Step 1: free cash flow.** Brightwater's unlevered free cash flow is projected at 60, 66, 72, 78 and 84 (millions of dollars) for years 1 to 5. After year 5 the author assumes growth of 3% a year forever, which is the terminal value the sheet tells you to work out for yourself.

$$
\mathrm{PV}_{\text{FCF}} = \frac{60}{1.104} + \frac{66}{1.104^2} + \frac{72}{1.104^3} + \frac{78}{1.104^4} + \frac{84}{1.104^5} = 265.73 .
$$

$$
\mathrm{TV}_5 = \frac{84\times1.03}{0.104 - 0.03} = \frac{86.52}{0.074} = 1169.19, \qquad \mathrm{PVTV} = \frac{1169.19}{1.104^5} = 712.92 .
$$

The all-equity value is $265.73 + 712.92 = 978.65$. The terminal value is 73% of it.

**Step 2: tax shields.** The LBO borrows 600 at 10%. The author's repayment schedule gives year-end debt balances of 600 (at close), 540, 470, 390, 330 and 300 at the end of year 5. Interest in each year is 10% of the *opening* balance, and the shield is 36% of the interest:

| Year | Opening debt | Interest | Tax shield |
|---|---|---|---|
| 1 | 600 | 60.0 | 21.60 |
| 2 | 540 | 54.0 | 19.44 |
| 3 | 470 | 47.0 | 16.92 |
| 4 | 390 | 39.0 | 14.04 |
| 5 | 330 | 33.0 | 11.88 |

Discounted at the cost of debt $k_D = 10\%$, because the shield is as safe as the interest payment that creates it (Chapter 10), these five shields are worth

$$
\frac{21.60}{1.10} + \frac{19.44}{1.10^2} + \frac{16.92}{1.10^3} + \frac{14.04}{1.10^4} + \frac{11.88}{1.10^5} = 65.38 .
$$

After year 5, assume the debt stays at 300 permanently. Then the yearly shield is $0.36\times0.10\times300 = 10.8$, a perpetuity worth $10.8/0.10 = 108 = tD$ at the end of year 5, and $108/1.10^5 = 67.06$ today.

**Step 3: the total.** $\mathrm{APV} = 978.65 + 65.38 + 67.06 = 1111.09$. Brightwater's old debt of 150 is refinanced, so the equity is worth $1111.09 - 150 = 961.09$. With 100 million shares the value is \$9.61 per share.

<!-- visual:f12-4 -->

The figure builds that number as a bridge from the left: the value of the first five years of cash flow, the terminal value, the two shield components, and then the deduction of old debt. What to notice is the proportions. The shield is about 12% of the APV, a substantial but secondary piece. The terminal value is the largest single element, so a doubt about the terminal value is a doubt about the whole.

### Question 3: are the projections plausible?

Projections prepared by the parties to a buyout deserve suspicion: the sponsors need a high value to justify the debt they are asking lenders to provide. Three tests apply to Brightwater, each drawn from the chapter.

1. **Check the terminal value.** It is 64% of the APV and 73% of the all-equity value. Does 3% growth in perpetuity, at a return on assets above the threshold of Section 12.4, make sense for a business at that stage? Does the terminal free cash flow include enough reinvestment to support the 3%? The formula $[\mathrm{EBIT}_{T+1}(1-t) - g\,\mathrm{NA}_T]/(k-g)$ charges for it; a forecast that assumes growth without reinvestment would overstate the value.
2. **Check the forecast against history.** Free cash flow grows from 60 to 84 over four years, an increase of 40%. An LBO often cuts spending, sells assets and raises prices at once. Are those actions repeatable, and do they hurt the business after year 5?
3. **Check the shield against the risk of distress.** The shield assumes the debt is serviced. If the plan fails, the debt may not be repaid on schedule and the tax advantage is lost while distress costs arrive (Chapter 3).

As a rough stress test the author takes a cautious scenario: free cash flows 10% lower in every year, and terminal growth of 2% instead of 3%, with the same debt schedule. The all-equity value is then lower and the APV is 931.36, so equity is $931.36 - 150 = 781.36$, or \$7.81 a share.

### Question 4: the recommendation

Suppose Brightwater's shares trade at \$8.00 and the buyers offer \$9.00 in cash (author-created). Three numbers frame the decision.

- The base case value of \$9.61 is the most the buyers can pay without a loss, if their plan holds. The *pool* of value to be shared is $9.61 - 8.00 = \$1.61$ per share, and \$9.00 gives the sellers \$1.00 of it: 62%.
- The cautious value, \$7.81, is *below* the market price. If the plan disappoints, the buyers overpay even at today's price, which is a warning that the buyers' offer may not survive due diligence, and that the money is at risk if shareholders take any of the consideration in the new company's securities.
- A cash price above the market price is a gain to sellers whatever happens to the company afterwards. The only open question is whether they can get more of the pool.

A reasonable recommendation on these numbers: do not accept \$9.00 as final, because there is room to push towards \$9.61; do not hold out for much more, because the cautious valuation is below the market; insist on committed financing and on cash rather than risky securities. The method, not the verdict, is what the case teaches: value the deal with APV, stress the terminal value, and decide from the shareholders' position.

*Limit of the stand-in.* The real case's decision depends on its exhibits. If, for example, shareholders would keep a stub interest in the company, they would stand on the buyers' side of the plan, and the cautious scenario would matter far more than in this cash-sale version.

## 12.11 Exercises

1. **(Concept)** In the XYZ example, compare the discounted liquidation value of scenario 1 with the discounted terminal values of scenarios 4 and 5. Is liquidation always a lower bound for the terminal value? What would a rational owner do in scenario 4?
2. **(Computation)** A plant has book value (net PPE) 120 and net working capital of book value 40. At the end of year 4 the plant can be sold for 150 with selling costs of 10, and the working capital can be realised for 34 in cash. The tax rate is 30% and $k = 12\%$. Find the terminal value at the end of year 4 and its present value.
3. **(Computation)** At the end of the last forecast year, $\mathrm{EBIT}_T = 48$, $t = 30\%$, $\mathrm{NA}_T = 300$ and $k = 10\%$. Find the terminal value (a) as a flat perpetuity and (b) as a growing perpetuity with $g = 4\%$. Does growth add value? Check with the threshold $k/(1+k)$.
4. **(Computation)** Using the XYZ data, find the stock value if after year 5 the EBIT-to-sales ratio is 8% and sales grow 2% a year. Compare the terminal value with the no-growth case at the same margin.
5. **(Proof)** Show that if $X/\mathrm{NA} = k/(1+k)$, where $X = (1-t)\mathrm{EBIT}_T$, then the growing-perpetuity terminal value equals $X/k$ for every $g < k$.
6. **(Concept)** Firm A (P/E 12) has debt at 60% of value; firm B (P/E 18) has debt at 10% of value. Both are in the same business. You are valuing a firm in that business with 15% debt. Which comparable would you lean on, which multiple would you prefer, and why?
7. **(Computation)** A listed firm trades at 14 times its next year's free cash flow and its WACC is 10%. What growth does the market assume? What if its WACC is 9%? What WACC and multiple combination would imply a growth rate of 5%?
8. **(Computation)** Three comparables trade at EV/EBITDA of 8, 9 and 10 and two at P/E of 15 and 17. Your target has EBITDA 50, net income 18, net debt 120 and 20 million shares. Value the target both ways and explain the gap.
9. **(Computation)** Modify Worked example 12.2: Firm L has permanent debt of 500 at 6%. Compute its P/E and compare it with Firm U's.
10. **(Application)** A conglomerate has two segments: assets of 400 in an industry where single-segment firms trade at firm value to assets of 1.2, and assets of 600 in an industry at 0.9. The conglomerate's own firm value is 900. Compute the discount to the sum of the parts and list the three interpretations the lecture offers.
11. **(Proof)** A firm's free cash flow grows at $g$ forever, and its WACC is $k$. Show that $\mathrm{MV}/\mathrm{FCF}_0 = (1+g)\,\mathrm{MV}/\mathrm{FCF}_1$. For $g = 4\%$ and $k = 9\%$, compute both multiples. Why does mixing a forward multiple of the comparables with a trailing figure of the target bias the answer?
12. **(Application)** In scenario b of Tarn Tools, what working-capital ratio would justify a price of \$40 a share? How big a cut is that, and is it more or less demanding than the cut needed for \$50 in scenario c?
13. **(Application)** Acquirer A is worth 800 on its own. Target T has a market value of 300. The combination will produce synergies worth 90. A pays 360 in cash. Find the gain to each side. What if the synergies turn out to be only 40? What is the break-even synergy?
14. **(Computation)** In the Brightwater valuation, suppose the LBO debt were never repaid but stayed at 600 forever. Find the present value of the tax shields, the APV and the value per share. How much of the difference from the base case comes from the assumption about the debt schedule?
15. **(Concept)** For each of the four LBO motives in Section 12.10 (tax shields, discipline, incentives, undervaluation by the market), say whether it *creates* value or only *transfers* it, and what evidence you would ask for before paying for it as a shareholders' representative.
16. **(Application)** In March 2000 the lecture's Internet stocks traded at about 53.9 times sales while (an assumption of the exercise, not a lecture figure) the average mature firm traded at about 20 times earnings. What net profit margin would the Internet group need for its price-to-earnings ratio to equal 20? What does your answer say about the sales multiple, and what P/E would the Internet group have if its margin were 10%?
17. **(Derivation)** Derive the after-tax liquidation proceeds $\mathrm{SV}(1-t) + t\,\mathrm{PPE}$. Then compute them for an asset with book value 130 sold for net proceeds of 100 at a 30% tax rate, and say what you assumed about the firm's other income.

### Solutions

> **Solution 12.1**
>
> The present value of liquidation is 40.8. Scenario 5 has a discounted terminal value of 40.4, almost the same as liquidation, so liquidation is nearly as good as running a firm that does not grow and earns 5% on sales. In scenario 4 (5% margin, 5% growth) the discounted terminal value is only 25.5, which is *less* than the 40.8 that liquidation would yield.
>
> So liquidation is not always a lower bound for a scenario: it is a lower bound for the *true* terminal value only if the owner can choose it. In scenario 4 a rational owner would liquidate after year 5 (or stop growing, which is scenario 5), because growth at a 5% margin destroys value. The terminal value should be the larger of the going-concern value and the liquidation value. That is the lecture's remark that liquidation value is a useful lower bound.

> **Solution 12.2**
>
> Salvage value: $150 - 10 = 140$. The gain over book is $140 - 120 = 20$, tax $0.30\times20 = 6$, so the after-tax plant proceeds are $140 - 6 = 134$. The formula gives the same: $140(0.7) + 0.3(120) = 98 + 36 = 134$.
>
> Working capital: sold for 34 against book 40, a loss of 6 with tax saving $0.30\times6 = 1.8$, so the cash is $34 + 1.8 = 35.8$.
>
> Terminal value $= 134 + 35.8 = 169.8$. Present value: $169.8/1.12^4 = 107.91$.

> **Solution 12.3**
>
> (a) $X = 48\times0.7 = 33.6$ and $\mathrm{TV} = 33.6/0.10 = 336$.
>
> (b) $\mathrm{TV} = [1.04\times33.6 - 0.04\times300]/0.06 = [34.944 - 12]/0.06 = 382.4$.
>
> Growth adds $382.4 - 336 = 46.4$. Check: $X/\mathrm{NA} = 33.6/300 = 0.112$, above $k/(1+k) = 0.1/1.1 = 0.0909$. The test and the direct comparison agree.

> **Solution 12.4**
>
> $\mathrm{EBIT}_6 = 0.08\times1.02\times293$; after tax, $0.08\times1.02\times293\times0.66 = 15.780$. Reinvestment is $0.02\times128 = 2.56$. $\mathrm{FCF}_6 = 13.220$ and $\mathrm{TV}_5 = 13.220/0.11 = 120.18$.
>
> $\mathrm{PVTV} = 120.18/1.13^5 = 65.23$. Firm value $= 22.71 + 65.23 = 87.94$; stock $= 87.94 - 30 = 57.94$.
>
> Without growth: $0.08\times293\times0.66/0.13 = 15.470/0.13 = 119.00$. The growing terminal value is slightly higher because the 8% margin is just above the 7.6% break-even of Section 12.4. Growth is valuable, but only barely.

> **Solution 12.5**
>
> Put $\mathrm{NA} = (1+k)X/k$. Then $(1+g)X - g\,\mathrm{NA} = X\big[(1+g) - g(1+k)/k\big] = X\,\dfrac{k(1+g) - g(1+k)}{k} = X\,\dfrac{k - g}{k}$.
>
> Divide by $k - g$: $\mathrm{TV} = X/k$, whatever $g$ is. At this return on capital, growth earns exactly its cost, so it neither adds nor destroys value. Numerical check with $X = 11$ and $k = 10\%$: the condition gives $\mathrm{NA} = 1.1\times11/0.1 = 121$. With $g = 3\%$, $[1.03\times11 - 0.03\times121]/0.07 = [11.33 - 3.63]/0.07 = 110$, which equals $X/k = 11/0.1$.

> **Solution 12.6**
>
> Neither firm is a clean match: A is more levered than the target and B is less. A P/E rests on the cost of equity, which rises with leverage, so A's equity is riskier than the target's and its P/E is depressed; B's is inflated. Leaning on B (closer in leverage, 10% against 15%) is better than leaning on A, but the best approach is to use a value multiple such as EV/EBITDA or $\mathrm{MV}_{\text{firm}}/\mathrm{EBIT}(1-t)$, which is nearly independent of leverage, and then subtract the target's own debt. Also check whether the 12 and 18 reflect different growth, not just different leverage: the lecture's assumptions require similar growth, similar WACC and similar leverage.

> **Solution 12.7**
>
> $\mathrm{MV}/\mathrm{FCF}_1 = 1/(\mathrm{WACC} - g)$ so $g = \mathrm{WACC} - \mathrm{FCF}_1/\mathrm{MV}$. With WACC 10%: $g = 0.10 - 1/14 = 2.86\%$. With WACC 9%: $g = 0.09 - 0.0714 = 1.86\%$. For $g = 5\%$: $\mathrm{WACC} - 5\% = 1/\text{multiple}$; for example a WACC of 9% needs a multiple of $1/0.04 = 25$. A multiple of 10 at 9% would imply $g = -1\%$, a declining firm.

> **Solution 12.8**
>
> EV/EBITDA: mean 9, so $\mathrm{EV} = 9\times50 = 450$; equity $= 450 - 120 = 330$; per share $330/20 = \$16.50$.
>
> P/E: mean 16, so equity $= 16\times18 = 288$; per share \$14.40. The implied EV is $288 + 120 = 408$, or $8.16\times$ EBITDA.
>
> The P/E value is 12.7% lower. Possible reasons: the P/E comparables differ from the EBITDA comparables; the target has heavier depreciation or interest relative to EBITDA than its peers (net income captures them, EBITDA does not); the target is more levered, which depresses net income. As the lecture advises, treat the gap as a question to be answered. A working range is \$14.40 to \$16.50.

> **Solution 12.9**
>
> Value of L $= 1000 + 0.3\times500 = 1150$; equity $= 1150 - 500 = 650$. EBIT $= 100/0.7 = 142.86$; interest $= 0.06\times500 = 30$; net income $= (142.86 - 30)\times0.7 = 79.0$. P/E $= 650/79.0 = 8.23$, against 10 for U. The more debt, the lower the P/E, although the business is identical.

> **Solution 12.10**
>
> Sum of parts $= 1.2\times400 + 0.9\times600 = 480 + 540 = 1020$. Actual 900, so the ratio is $900/1020 = 0.882$ and the discount is 11.8%, close to the lecture's average of 12%.
>
> The lecture's three interpretations: conglomerates are an inefficient form of organisation; the stock market does not get it (undervalues them); the comparables method does not work (the single-segment firms are not true comps).

> **Solution 12.11**
>
> $\mathrm{FCF}_1 = (1+g)\mathrm{FCF}_0$ and $\mathrm{MV} = \mathrm{FCF}_1/(k - g)$, so $\mathrm{FCF}_0 = \mathrm{FCF}_1/(1+g)$ and $\mathrm{MV}/\mathrm{FCF}_0 = \mathrm{MV}\,(1+g)/\mathrm{FCF}_1 = (1+g)\,\mathrm{MV}/\mathrm{FCF}_1$.
>
> With $g = 4\%$, $k = 9\%$: forward $1/0.05 = 20$ and trailing $1.04\times20 = 20.8$. Applying a comparable's *forward* multiple of 20 to the target's *trailing* figure undervalues the target by about 4% (the factor $1+g$). Multiples must be matched in timing and definition.

> **Solution 12.12**
>
> Price is linear in $w$ with slope about \$1.05 a share per point. In scenario b at $w = 25\%$ the price is \$29.03, so \$40 needs a gain of \$10.97, which takes $10.97/1.0505 = 10.4$ points, giving $w = 14.55\%$. That is a cut of 41.8% in the working capital Tarn carries.
>
> For \$50 in scenario c the cut was 2.6 points (10%). The \$40 target in scenario b is far more demanding: with a smaller margin gain, working capital would have to do the work, and a 42% cut is probably not credible. The lesson: price the value of each lever and ask which ones are realistic.

> **Solution 12.13**
>
> Combined value $= 800 + 300 + 90 = 1190$. A pays 360, so A's shareholders hold $1190 - 360 = 830$, a gain of $830 - 800 = 30$. T's shareholders receive 360 for something worth 300: a gain of 60. The gains sum to the synergy, $30 + 60 = 90$.
>
> If synergies are only 40, A's gain is $40 - 60 = -20$. The break-even synergy equals the premium, 60. If the synergy turns out to be less than the premium paid, the buyer's shareholders pay the difference.

> **Solution 12.14**
>
> Shield per year $= 0.36\times0.10\times600 = 21.6$, a perpetuity at 10%: $21.6/0.10 = 216 = tD$. (As a check: the first five years are worth $21.6\times3.7908 = 81.88$ and the rest $216/1.1^5 = 134.12$, which add to 216.)
>
> APV $= 978.65 + 216 = 1194.65$; equity $= 1194.65 - 150 = 1044.65$; per share \$10.45.
>
> The base case had total shields of $65.38 + 67.06 = 132.44$, so the assumption that debt is never repaid adds $216 - 132.44 = 83.56$ to firm value (about 84 cents a share on 100 million shares). The repayment schedule matters, which is why APV is preferred for an LBO.

> **Solution 12.15**
>
> Tax shields: a *transfer* from the tax authority to the investors, which raises the value of the firm but creates nothing real; ask whether the interest will be deductible, whether the debt can be serviced, and what distress costs the plan risks. Discipline: *creates* value only if managers really waste cash today; ask for evidence on past investment decisions. Incentives: *creates* value if the new owners' effort is the lever; ask what changes in their pay and control. Undervaluation: a *transfer* from the selling shareholders to the buyers if the market price is wrong, and a warning that insiders know more than the sellers; ask why the insiders are confident and what they know that is not in the price. Sellers should be willing to share the gain from the first three to the extent the evidence is credible, and for the fourth should demand a price that does not leave them on the losing side of the information gap.

> **Solution 12.16**
>
> $\mathrm{P/E} = (\mathrm{P/S})/(\text{net margin})$, so the margin is $53.9/20 = 2.695$, i.e. 269.5% of sales, which is impossible. A sales multiple of 54 cannot be reconciled with a normal P/E at today's margins. The valuation must rest on future growth and future margin. If the margin were 10%, the P/E would be $53.9/0.10 = 539$. The lecture's table makes the same point from the other side: only many years of very high growth at a 10% margin produce values of the order of the observed one.

> **Solution 12.17**
>
> The firm sells for $\mathrm{SV}$ and is taxed on the gain over book value: tax $= t(\mathrm{SV} - \mathrm{PPE})$. Cash after tax $= \mathrm{SV} - t\,\mathrm{SV} + t\,\mathrm{PPE} = \mathrm{SV}(1-t) + t\,\mathrm{PPE}$.
>
> With $\mathrm{SV} = 100$, $\mathrm{PPE} = 130$, $t = 30\%$: $100(0.7) + 0.3(130) = 70 + 39 = 109$. The tax on the "gain" is $0.3\times(100 - 130) = -9$, a refund, so cash is $100 + 9 = 109$.
>
> The assumption is that the loss of 30 can be used against other taxable income, either in the same year or by carrying it back or forward and discounting. If the firm had no other taxable income and could not carry the loss, the refund would be zero and the proceeds just 100.

## 12.12 Summary

A company has no end date, so a DCF valuation forecasts free cash flow for a horizon and then adds a terminal value. The terminal value is either liquidation, $\mathrm{SV}(1-t) + t\,\mathrm{PPE} + \mathrm{NWC}$, or a perpetuity of free cash flow: flat, $(1-t)\mathrm{EBIT}/k$, or growing, $[(1+g)(1-t)\mathrm{EBIT}_T - g\,\mathrm{NA}_T]/(k-g)$. The terminal value must itself be discounted. In the XYZ example it provides about 80% of firm value and swings the stock value from 18.2 to 87.0 depending on assumptions about margin and growth.

Growth is good only if the after-tax return on net assets exceeds about $k/(1+k)$, that is, if EVA is positive. Valuation by multiples compresses a DCF into a ratio, $\mathrm{MV}/\mathrm{FCF} = 1/(\mathrm{WACC} - g)$, so it is only valid among firms with similar growth, risk and leverage. ADI's four multiples produce a range of \$18.0 to \$23.0 a share, and the disagreement is the message. DCF and comparables are complements: DCF explains where value comes from, comparables check it against the market.

For acquisitions the central number is the maximum price, the value under the buyer's plan net of debt, divided by shares. The premium over the market price is the part of the value the buyer pays away; the rest is the buyer's gain. For leveraged transactions, APV values the cash flows and the shields from the actual debt schedule, and the terminal value must be stress-tested because it dominates.

- Terminal value: liquidation, flat perpetuity, growing perpetuity; discount it.
- Growth adds value only if $(1-t)\mathrm{EBIT}/\mathrm{NA} > k/(1+k)$.
- A multiple is a compressed DCF; match timing, leverage and growth.
- Maximum price $=$ (PV under the buyer's plan $-$ debt) $/$ shares; gains are split between buyer and seller.
- LBO: APV with the actual debt schedule, a stressed terminal value, and a decision made from the shareholder's position.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003, Dirk Jenter and Katharina Lewellen: [course home page](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).
- Lectures 21a and 21b, "Valuing Companies" (slides and the full-slide version): terminal values in liquidation and as flat and growing perpetuities, the XYZ Enterprises example, when growth is valuable and EVA, DCF pros and cons, valuation by multiples, the ADI example, comparables pros and cons, the conglomerate discount, and the Internet valuation tables. The ADI and XYZ data and results are the lecture's; the explanation and derivations are the author's.
- Lecture on the wrap-up of valuation and the lecture slides on company valuation in the earlier valuation block: the complementarity of multiples and DCF, and the remarks on control, diversification and liquidity of a private owner (supplementary).
- Case 11, Cooper Industries, Inc. (assignment sheet): the four questions on the acquisition of Nicholson File. The case text and exhibits are cited in the course materials but are not retained here; all numbers in Section 12.9 are the author's.
- Case 12, The Southland Corporation (assignment sheet, marked optional): the four questions on the leveraged buyout. The case text and Exhibits 1 and 4 are not retained; all numbers in Section 12.10 are the author's.
- Author-created, beyond the course: Tarn Tools and Brightwater Stores (all numbers), the scenario probabilities and the recommended bids, the growth-threshold derivation in algebraic form, Worked example 12.2, and all seventeen exercises, whose numbers are the author's (those on the XYZ data, the multiples, the conglomerate discount and the Internet table build on lecture material).
