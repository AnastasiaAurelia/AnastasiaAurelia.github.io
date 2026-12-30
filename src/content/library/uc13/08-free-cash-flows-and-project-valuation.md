## 8.1 Should we build the plant?

A company is about to spend \$20 million on a new plant. Engineers have a forecast. The marketing group has a forecast. The accountants have a profit-and-loss statement that shows a handsome profit in every year. The chief financial officer has one question: *does building the plant make the owners richer, and by how much?*

Answering it takes three separate skills, and each one is a place where careful people go wrong.

1. **Choose a yardstick.** Net present value (NPV), internal rate of return (IRR), payback, and "what do similar projects sell for?" all give answers. They do not always give the *same* answer, and only one of them measures value created in dollars.
2. **Measure the cash flows.** Accounting profit is not cash, and most of the numbers in the forecast are not *caused* by the project. Some costs were already spent. Some profits will disappear from other product lines. Some of the interest the firm pays will be charged to the project even though the project did not cause it. We need the **incremental, after-tax free cash flows**, and we need them *without* the financing.
3. **Choose a discount rate that matches the risk.** A dollar next year from a safe project is worth more than a dollar next year from a gamble. The discount rate must be the return that investors could earn on another investment of the same risk. For a new business line, nobody has that number written down, so we estimate it from comparable firms.

This chapter follows Lecture 12 of MIT 15.402 (Finance Theory II, Spring 2003) through those three steps. Lecture 12 states a plan of attack that we will follow to the letter: *first* determine the expected cash flows as if the project were financed entirely by equity, and *later* adjust for financing. Chapter 9 carries out the "later" with the weighted average cost of capital (WACC) and adjusted present value (APV). Here we build the machinery that Chapter 9 needs: cash flows free of financing, and a discount rate that depends on asset risk alone. The chapter ends with the cost-of-capital exercise that the course sets in Case 7, *Cost of Capital at Ameritrade*.

Two warnings about what the course does and does not give us. The lecture slides give no discount rate for the Turbo Widgets example below, so every NPV in this chapter that needs one uses a rate that I state as my own assumption. And the Ameritrade case exhibits are not part of the retained course materials, so the case work uses a clearly labelled illustrative data set, not the case's numbers.

## 8.2 Valuation tools: NPV, comparables, and the other criteria

Lecture 12 opens by saying what valuation is for. A key task of managers is to allocate capital between mutually exclusive projects: is project A better than doing nothing, is A better than B, is the improved version A′ better than A? The lecture is frank that the full process involves many informal factors (experience, hard-to-formalise information, politics), and says it will concentrate on *financial tools* that "keep score" using cash flows, time and risk. All of them rest on simplified models of the business, and that is a feature as well as a limitation: a model that can be discussed can be challenged.

The slides then list three ways to value a project or a firm.

- **Discounted cash flow.** Estimate the expected cash flows, estimate the appropriate discount rate for each, and compute the NPV.
- **Comparables.** Look up the price of a comparable project or firm.
- **Alternative criteria.** Use the internal rate of return, the payback period, and the like. The slides add: "you need to be an educated user of these".

### Net present value

For a project with expected cash flows $C_0, C_1, \ldots, C_T$ at dates $0, 1, \ldots, T$ (years from today), the **net present value** at discount rate $r$ is

$$
\mathrm{NPV}(r) = C_0 + \frac{E[C_1]}{1+r} + \frac{E[C_2]}{(1+r)^2} + \cdots + \frac{E[C_T]}{(1+r)^T} = \sum_{t=0}^{T}\frac{E[C_t]}{(1+r)^t}.
$$

Here $E[C_t]$ means the *expected* cash flow, the probability-weighted average over what might happen, and $r$ is the opportunity cost of capital for this project: what investors can earn elsewhere on an investment of comparable risk (Section 8.8). The decision rule from the lecture is to accept any project with positive NPV; "the NPV tells you how much value the project creates". The reason is value additivity: the market value of the firm with the project is the market value without it plus the project's NPV. We write that as $V(\text{project}) = V(\text{firm with project}) - V(\text{firm without project})$, a formula we use again in Section 8.6.

One dollar of today's money buys the same as $1+r$ dollars next year only if there is an investment that earns $r$. That is the whole of the analogy between a discount rate and an interest rate, and it breaks in one place: the available investment must have the same risk as the project, not merely the same maturity. A project is not a bank deposit, so $r$ is usually higher than a savings rate.

### Comparables, and what they silently assume

The second method is quick and attractive. Suppose a private company with expected next-year earnings of \$40 million wants to go public, and a similar listed company trades at a price-to-earnings ratio (P/E) of 12 (price divided by *next year's* expected earnings, which is the form the formula below produces). Then the private company's equity is "worth" $12 \times 40 = 480$ million dollars.

(The slide's version of this example is headed "EBITDA = \$100 million" and then applies a P/E of 10. A P/E multiplies *earnings*, so I use earnings here. Multiples of EBITDA and of free cash flow are treated in Chapter 12.)

The lecture asks what that shortcut assumes. Suppose the price is the present value of a growing perpetuity, a stream that starts at $E$ next year and grows at rate $g$ forever, discounted at $r$:

$$
P = \frac{E}{r-g} \qquad\Longrightarrow\qquad \frac{P}{E} = \frac{1}{r-g}.
$$

The formula for a growing perpetuity needs $r > g$, and here $E$ is the first payment and the whole of earnings is assumed to be paid out. Reading the multiple backwards, a P/E of 12 says $r - g = 1/12 = 8.33\%$. Applying the same multiple to the private firm therefore assumes (in the lecture's words) that earnings grow in perpetuity at a constant rate and that **growth rates and discount rates are the same for both firms**.

> **Worked example 8.1: what a multiple hides**
>
> The listed firm has $P/E = 12$, so $r - g = 1/12 = 8.33\%$. If its required return is $r = 11\%$, then its implied growth rate is $g = 11\% - 8.33\% = 2.67\%$.
>
> Suppose the private firm is similar in every respect except that its growth is $g = 4\%$ at the same $r = 11\%$. Its own multiple should be $1/(0.11 - 0.04) = 14.29$, and its value is $14.29 \times 40 = 571.4$ million dollars, about 91 million more than the 480 the borrowed multiple gives.
>
> If instead its growth is lower, $g = 1\%$, the multiple is $1/0.10 = 10$ and its value is 400 million. A multiple is only as good as the claim that the two firms are alike in risk ($r$) and in growth ($g$) at once.

Comparables are valuable because they carry a lot of market information in one number. They fail silently if the firms differ. They also "don't tell you where value comes from". Chapter 12 returns to multiples; Section 8.8 shows the same logic applied to a *discount rate* rather than a price.

## 8.3 The internal rate of return, and why NPV is the safer tool

### Definition

Take a one-period project: pay 100 at time 0, receive 150 at time 1. Its rate of return is $150/100 - 1 = 50\%$. Look at it another way: the discount rate that makes NPV zero solves $-100 + 150/(1+r) = 0$, so $1 + r = 1.5$ and $r = 50\%$. For one period, the rate of return *is* the discount rate that sets NPV to zero.

The lecture uses that observation as the definition for any number of periods. The **internal rate of return** (IRR) of cash flows $C_0, \ldots, C_T$ is the discount rate that makes NPV zero:

$$
0 = C_0 + \frac{C_1}{1+\mathrm{IRR}} + \frac{C_2}{(1+\mathrm{IRR})^2} + \cdots + \frac{C_T}{(1+\mathrm{IRR})^T}.
$$

The basic rule: choose projects whose IRR exceeds the opportunity cost of capital. When it works, it is easy to communicate ("this project earns 18% a year against a 10% hurdle"), and it needs no discount rate until the last step. When does it work? For an ordinary project (cash out first, then cash in) with a single sign change, $\mathrm{NPV}(r)$ falls as $r$ rises (for $r > -1$), so $\mathrm{NPV}(r) > 0$ exactly when $r < \mathrm{IRR}$, and the IRR rule and the NPV rule agree. The trouble starts when those conditions fail.

### Pitfall 1: ranking mutually exclusive projects

The lecture's example is two alternative uses of one piece of land (so we can do only one of them). Project 1 has cash flows $(-10, +20)$ and Project 2 has $(-20, +35)$. Their IRRs are $20/10 - 1 = 100\%$ and $35/20 - 1 = 75\%$. The cost of capital is 10%.

> **Worked example 8.2: the higher IRR is the worse project**
>
> NPV at 10%: Project 1 gives $-10 + 20/1.10 = -10 + 18.18 = 8.18$. Project 2 gives $-20 + 35/1.10 = -20 + 31.82 = 11.82$. Project 2 creates 3.64 more value, even though its IRR is lower.
>
> The reason: IRR is a *rate*; NPV is a *dollar amount*. Project 1 earns a spectacular rate on a small stake, and the land cannot be used twice. Choosing Project 1 means giving up the extra 10 invested at a good rate in Project 2.
>
> A correct IRR comparison looks at the **incremental** project "Project 2 instead of Project 1", with cash flows $(-20) - (-10) = -10$ today and $35 - 20 = +15$ next year. Its IRR is $15/10 - 1 = 50\%$, which beats 10%, so the extra investment is worth making. The two projects have equal NPV when the discount rate is 50%, the **crossover rate**; below it Project 2 wins and above it Project 1 wins.

The figure plots both NPVs as functions of the discount rate. Each curve crosses the horizontal axis at its IRR; the curves cross each other at the crossover rate. Notice that the ranking by IRR (Project 1 first) is the ranking at the right edge of the picture, while the ranking at the actual cost of capital, 10%, is the opposite.

<!-- visual:f8-1 -->

### Pitfall 2: more than one IRR

The IRR equation is a polynomial in $1/(1+\mathrm{IRR})$ of degree $T$, so it can have several solutions when the cash flows change sign more than once. The lecture only points to "multiple IRR" and to lending versus borrowing as further pitfalls (Brealey–Myers, Chapter 5). Here is a case that can be checked by hand.

> **Worked example 8.3: two IRRs**
>
> Cash flows: $-100$ at time 0, $+230$ at time 1, $-132$ at time 2 (think of a project with a large cleanup cost at the end). Put $x = 1/(1+r)$, so that NPV is zero when $-100 + 230x - 132x^2 = 0$, which is the same as $132x^2 - 230x + 100 = 0$.
>
> The discriminant is $230^2 - 4 \cdot 132 \cdot 100 = 52900 - 52800 = 100$, whose square root is 10, so $x = (230 \pm 10)/264$. The two roots are $x = 240/264 = 10/11$ and $x = 220/264 = 5/6$, which correspond to $r = 10\%$ and $r = 20\%$.
>
> Check $r = 10\%$: $-100 + 230/1.1 - 132/1.21 = -100 + 209.09 - 109.09 = 0$. Check $r = 20\%$: $-100 + 191.67 - 91.67 = 0$.
>
> Between the two roots NPV is positive: at $r = 15\%$ it is $-100 + 200 - 99.81 = 0.19$. Outside them it is negative ($-2.00$ at $r = 0$). So the project is worth undertaking only when the cost of capital lies between 10% and 20%. Neither "IRR above the hurdle" nor "IRR below the hurdle" gives the rule.

### Pitfall 3: lending versus borrowing

Cash flows $(+100, -120)$ receive 100 today and repay 120 next year: a loan *taken*. Its IRR is 20%, but a high IRR is bad news here, because 20% is what you pay. If the cost of capital is 10%, the NPV is $100 - 120/1.10 = -9.09$: reject. The IRR rule is reversed: accept when the IRR is *below* the opportunity cost.

The lecture's bottom line is the right one. NPV is easier to use; and "if used properly" the IRR gives the same answer as NPV. The interactive lets you type cash flows and watch the profile, the IRR points, and the NPV at your chosen rate.

<!-- visual:i8-1 -->

Two other criteria are mentioned, and neither survives the same cross-examination. The **payback period** is the time until cumulative cash flow turns positive: it ignores the time value of money and everything after the cutoff. (For the Turbo Widgets project below it is under one year, which tells you nothing about whether the plant creates value.) The plan for the rest of the chapter is to use NPV, and to ask only how to measure its two inputs, the cash flows and the discount rate.

## 8.4 Free cash flow: what NPV should be applied to

### The problem

Companies report earnings. Investors cannot spend earnings. What matters for value is the cash that can be taken out of the business and paid to the people who supplied the capital, without starving the business of what it needs to keep operating and growing. And because those suppliers include both lenders and shareholders, we need a cash-flow measure that does not depend on how the split between them is arranged.

### Definition

The lecture defines **free cash flow** (FCF) as the expected after-tax cash flows of an all-equity firm. These cash flows ignore the tax savings the firm gets from debt financing (the deductibility of interest expense). The plan of attack is two steps: Step 1, estimate the free cash flows; Step 2, account for the effect of financing on value. Step 2 can be done by adjusting the discount rate (the WACC method) or by adjusting the cash flows (the APV method). Both come in Chapter 9.

Why would you value a project as if it were all-equity financed when it will not be? Because it separates two questions. The first is "how much cash does the *business* generate?" and the answer should be the same whoever funds it. The second, "how much extra value does the *funding choice* create or destroy?" (tax shields, distress costs; Chapter 3) is answered separately and then added.

### Notation and the three equivalent formulas

Fix a year. Let $\tau$ (Greek tau) be the corporate tax rate. The slides write it $t$, but I reserve $t$ for the date, as in $C_t$. Define:

- $\mathrm{EBIT}$ = earnings before interest and taxes = sales minus cost of goods sold, other operating costs, and depreciation.
- $\mathrm{Dep}$ = depreciation, an accounting charge for the use of fixed assets. It reduces taxable income, but no cash leaves the firm when it is recorded.
- $\mathrm{EBITD} = \mathrm{EBIT} + \mathrm{Dep}$, earnings before interest, taxes *and* depreciation (often written EBITDA).
- $\mathrm{CAPX}$ = capital expenditures: cash spent on buying fixed assets.
- $\Delta\mathrm{NWC}$ = the increase in net working capital, where $\mathrm{NWC} = \text{inventory} + \text{accounts receivable} - \text{accounts payable}$. (The lecture sometimes calls this the "investment in NWC".)
- $\Delta\mathrm{NA}$ = the increase in net assets, the book value of the capital the business ties up.

The lecture gives three equivalent expressions (it recalls them from Finance Theory I):

$$
\begin{aligned}
\mathrm{FCF} &= (1-\tau)\,\mathrm{EBIT} + \mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC}\\
\mathrm{FCF} &= (1-\tau)\,\mathrm{EBITD} + \tau\,\mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC}\\
\mathrm{FCF} &= (1-\tau)\,\mathrm{EBIT} - \Delta\mathrm{NA}.
\end{aligned}
$$

### Derivation, with no skipped algebra

Start from cash. The business receives its operating profit before depreciation, EBITD, pays tax, and then reinvests. The tax is levied on taxable income, which is EBIT (depreciation is deductible; interest is deliberately excluded for now). We assume EBIT is positive, or that a loss can be set against the firm's other profits, so the tax formula $\tau\,\mathrm{EBIT}$ also works for negative EBIT. Then

$$
\mathrm{FCF} = \underbrace{\mathrm{EBITD}}_{\text{cash profit}} - \underbrace{\tau\,\mathrm{EBIT}}_{\text{tax}} - \mathrm{CAPX} - \Delta\mathrm{NWC}.
$$

Each of the three forms is this line, rearranged.

*Form 1.* Replace EBITD by $\mathrm{EBIT} + \mathrm{Dep}$. Then $\mathrm{EBIT} + \mathrm{Dep} - \tau\,\mathrm{EBIT} = (1-\tau)\mathrm{EBIT} + \mathrm{Dep}$. That is the first formula. Depreciation is *added back* because it was subtracted to get EBIT but was never paid in cash.

*Form 2.* Write $\mathrm{EBIT} = \mathrm{EBITD} - \mathrm{Dep}$ inside the tax term: $\tau\,\mathrm{EBIT} = \tau\,\mathrm{EBITD} - \tau\,\mathrm{Dep}$. Then $\mathrm{EBITD} - \tau\,\mathrm{EBITD} + \tau\,\mathrm{Dep} = (1-\tau)\mathrm{EBITD} + \tau\,\mathrm{Dep}$. This version shows depreciation's only real effect: a **tax shield** of $\tau\,\mathrm{Dep}$ dollars, the tax saved because the deduction reduces taxable income.

*Form 3.* Net assets are net fixed assets plus net working capital. Net fixed assets rise by the purchases, $\mathrm{CAPX}$, and fall by the depreciation charged, so $\Delta\mathrm{NA} = \mathrm{CAPX} - \mathrm{Dep} + \Delta\mathrm{NWC}$. Therefore $\mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC} = -\Delta\mathrm{NA}$ and Form 1 becomes $(1-\tau)\mathrm{EBIT} - \Delta\mathrm{NA}$.

Numerical check with arbitrary values: $\tau = 0.30$, $\mathrm{EBIT} = 600$, $\mathrm{Dep} = 100$, $\mathrm{CAPX} = 130$, $\Delta\mathrm{NWC} = 25$. Form 1: $420 + 100 - 130 - 25 = 365$. Form 2: $0.7 \cdot 700 + 30 - 155 = 490 + 30 - 155 = 365$. Form 3: $\Delta\mathrm{NA} = 130 - 100 + 25 = 55$, and $420 - 55 = 365$.

> **Key idea: free cash flow**
>
> Free cash flow is what the *operations* leave after taxes computed as if there were no debt, after the investment in fixed assets and working capital that the operations need. It is the cash available to *all* providers of capital together.

### Why working capital and capital expenditure enter, and depreciation does not

Three points the lecture stresses, each a classic source of error.

- *Accounting earnings are recorded when a sale is declared, not when cash moves.* Cost of goods sold in a year includes costs of items sold that year even if the cost was paid in an earlier year; sales include income not yet collected. Working capital (inventory plus receivables minus payables) is the cash the business has tied up in this timing gap, and it is an opportunity cost. We need the *change* in working capital implied by the project.
- *Capital expenditure is not an expense.* It is not directly subtracted from taxable income; instead a fraction (depreciation) is subtracted over a number of years. So the cash leaves at once (CAPX) and the tax relief arrives slowly (Dep).
- *Be consistent about the tax treatment.* Count the benefits of expensing and depreciation. Everything is **after tax**: "the rest goes to the IRS".

## 8.5 A free cash flow from financial statements, and the rule against double counting

### The 1999 calculation

The lecture's numerical example uses a firm's accounts for two years.

| Item | 1998 | 1999 |
|---|---|---|
| Sales | 1,000 | 1,200 |
| Cost of goods sold | 700 | 850 |
| Depreciation | 30 | 35 |
| Interest expense | 40 | 50 |
| Taxes (38%) | 80 | 90 |
| Profit after taxes | 150 | 175 |
| Capital expenditures | 40 | 40 |
| Accounts receivable | 50 | 60 |
| Inventories | 50 | 60 |
| Accounts payable | 20 | 25 |

> **Worked example 8.4: FCF for 1999**
>
> Cost of goods sold here excludes depreciation, which is listed separately. So $\mathrm{EBIT} = 1200 - 850 - 35 = 315$.
>
> Net working capital: in 1999 it is $60 + 60 - 25 = 95$; in 1998 it is $50 + 50 - 20 = 80$. So $\Delta\mathrm{NWC} = 95 - 80 = 15$.
>
> Form 1: $\mathrm{FCF} = 315(1 - 0.38) + 35 - 40 - 15 = 195.3 + 35 - 55 = 175.3$.
>
> Form 2: $\mathrm{EBITD} = 350$, so $0.62 \cdot 350 + 0.38 \cdot 35 - 55 = 217 + 13.3 - 55 = 175.3$.
>
> Form 3: $\Delta\mathrm{NA} = 40 - 35 + 15 = 20$, so $195.3 - 20 = 175.3$.
>
> All three agree at 175.3.

The figure shows the same number as a bridge from EBIT to FCF.

<!-- visual:f8-2 -->

A remark on the table. The *reported* lines for interest (50), taxes (90) and profit after taxes (175) are not used at all in the calculation. They also do not reconcile with a 38% rate: with interest of 50, taxable income would be $315 - 50 = 265$ and tax at 38% would be 100.7, not 90. The slide does not explain the difference, so I do not try to. This is, however, an instructive accident, because it shows that **the reported tax line and the reported profit are the wrong place to start**. FCF is rebuilt from operating items and a tax computed on EBIT.

### The "Beware" rule

The lecture states two observations about what we did: we ignored interest payments, and we computed taxes on EBIT. It then says: "Do not take the effect of financing (e.g., interest) into account at this stage... If you count financing costs in cash flow, you count them twice."

Why twice? When we later discount the FCF at a rate that reflects what *investors* require (Section 8.8), that rate already pays the lenders and the shareholders for the use of their money. Subtracting interest from the cash flow as well charges the project for the cost of capital a second time. The tax saving from deducting interest is real, but it is a separate item that we add back deliberately and once, via a lower WACC or an APV term.

> **Worked example 8.5: counting the cost of capital twice**
>
> A project costs 100 today and returns 115 next year. The investors' opportunity cost for this risk is 10%, and suppose, for simplicity, there are no taxes. The correct NPV is $-100 + 115/1.10 = -100 + 104.55 = +4.55$.
>
> Now suppose 50 of the 100 is borrowed at 10%, so the interest next year is 5. An analyst who deducts it gets cash flow $115 - 5 = 110$ and, discounting at the same 10%, finds $-100 + 110/1.10 = 0.00$. The project now looks worthless.
>
> The error is exactly $5/1.10 = 4.55$, the present value of the interest. The 10% rate had already charged for the capital; the interest charged it a second time.

Two caveats. First, this example has no taxes, so it isolates the double count; with taxes, the lecture's point is that the *tax benefit* of debt must be put back in exactly one place. Second, "ignore financing" means ignore financing *flows* (interest, principal, dividends) and financing *taxes* in the cash flow. It does not mean the project's debt capacity or the firm's leverage is irrelevant, which is Chapter 9's subject.

## 8.6 Incremental cash flows: the Turbo Widgets project

### The principle

The cash flows that matter are not "the project's cash flows" in some accounting sense. They are the *differences* the project makes to the firm. The lecture puts it as a formula:

$$
V(\text{project}) = V(\text{firm with project}) - V(\text{firm without project}).
$$

Only the cash flows (in and out) attributable to the project belong in the calculation. The lecture gives three rules, each with a standard name.

- **Sunk costs are ignored.** They are spent with or without the project: "bygones are bygones".
- **Opportunity costs are counted.** A project might exclude good alternatives, as using the land does.
- **Accounting illusions are avoided.** For example, a project may be "charged" a fraction of expenses that would be incurred anyway.

Two more words you will meet are included in these rules. *Cannibalisation* is the loss of the firm's existing sales to the new product; it is an opportunity cost. *Shared resources* (a machine, a building, a manager's time) are a cost only to the extent that using them for the project *changes* what the firm pays or forgoes.

### The facts of the example

XYZ is a profitable widget producer (\$100 million annual after-tax profit). It is considering Turbo Widgets (TWs), developed in its laboratories at an R&D cost of \$1 million over the past three years. The data in the lecture are:

- A new plant costs \$20 million today, lasts 10 years, has a salvage value of \$5 million, and is depreciated straight line to zero over 5 years.
- TWs need painting. They would use 40% of the capacity of a painting machine that XYZ already owns and uses at 30% of capacity. The machine's maintenance costs \$100,000 a year regardless of how much it is used.
- Annual operating costs of TWs are \$400,000, and annual operating income generated is \$42 million. The operating income of regular widgets would decrease by \$2 million.
- Working capital of \$2 million is needed over the life of the project. The corporate tax rate is 36%.

### Sorting the facts

| Item | Verdict | Reason |
|---|---|---|
| The firm's \$100M profit | Ignore | Earned with or without TWs; only the *change* counts |
| R&D of \$1M over three years | Ignore | Sunk: already spent |
| Plant cost of \$20M | Count (CAPX at year 0) | Caused by the project |
| Painting machine maintenance, \$100,000 | Ignore | Paid whether or not TWs are made; any share charged to TWs is an accounting illusion |
| Loss of \$2M a year on regular widgets | Count (reduces income) | Cannibalisation: an opportunity cost that would not occur without TWs |
| Operating costs, \$0.4M a year | Count | Caused by the project |
| Salvage value, \$5M in year 10 | Count (taxable) | Book value is zero after depreciation, so the whole \$5M is taxed |
| Working capital, \$2M | Count (out at year 0, back at year 10) | Cash tied up for the life of the project |

A word on the painting machine, because the lecture's answer is correct under a condition it does not state. The machine runs at 30% of capacity today and TWs add 40%, a total of 70%. Since the machine is not fully used, nothing else is displaced and its free capacity has no alternative use. If the total exceeded 100%, XYZ would have to buy another machine or turn away work, and *that* cost would be incremental. (Exercise 8.15 tests this.)

### The cash flows, row by row

Income of \$42 million less the \$2 million cannibalisation gives *incremental income* of \$40 million. Less operating costs of \$0.4 million, *incremental profit* is \$39.6 million a year, plus the salvage value of \$5 million in year 10. The depreciation charge is $20/5 = 4$ million for years 1 to 5. Taxable income (EBIT) is incremental profit minus depreciation, and tax is 36% of it. Cash flow is incremental profit minus tax, then minus CAPX and the change in working capital (zero in year 1; Section 8.4).

Year 1, in millions of dollars:

$$
\begin{aligned}
\text{EBIT} &= 39.6 - 4 = 35.6\\
\text{Tax} &= 0.36 \times 35.6 = 12.816\\
\text{Cash flow} &= 39.6 - 12.816 = 26.784 .
\end{aligned}
$$

The lecture's equivalent shortcut is $\mathrm{CF} = (1-\tau)\,\text{(incremental profit)} + \tau\,\mathrm{Dep} - \mathrm{CAPX}$, which gives $0.64 \times 39.6 + 0.36 \times 4 - 0 = 25.344 + 1.44 = 26.784$. The two agree, which you should check any time you build such a table: it is a sanity test of the tax line.

| Year | Incr. profit | Dep. | EBIT | Tax at 36% | CAPX | $\Delta$NWC | Free cash flow |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 20.0 | 2.0 | -22.000 |
| 1 to 5 | 39.6 | 4 | 35.6 | 12.816 | 0 | 0 | 26.784 |
| 6 to 9 | 39.6 | 0 | 39.6 | 14.256 | 0 | 0 | 25.344 |
| 10 | 44.6 | 0 | 44.6 | 16.056 | 0 | -2.0 | 30.544 |

The lecture's own table shows rounded values (26.8, 25.3, and 30.5 in the last year). Year 10's incremental profit includes the \$5 million of salvage value. Working capital is recovered in year 10, which is a *negative* change in NWC and so *adds* \$2 million: $44.6 - 16.056 + 2 = 30.544$. The bar chart shows the whole stream; look at the step down in year 6, when the depreciation tax shield (\$1.44 million a year) ends, and at the bump in year 10.

<!-- visual:f8-3 -->

> **Worked example 8.6: the NPV of Turbo Widgets (with an assumed discount rate)**
>
> The lecture does not give a discount rate for this example, so suppose, for illustration only, that the opportunity cost of capital is $r = 12\%$. (This is my assumption.) Annuity factors at 12%: for 5 years, $\frac{1}{0.12}\left(1 - 1.12^{-5}\right) = 3.6048$; for 9 years, 5.3282; so years 6 to 9 have a factor $5.3282 - 3.6048 = 1.7235$; and the year-10 discount factor is $1.12^{-10} = 0.32197$.
>
> - Years 1 to 5: $26.784 \times 3.6048 = 96.55$
> - Years 6 to 9: $25.344 \times 1.7235 = 43.68$
> - Year 10: $30.544 \times 0.32197 = 9.83$
> - Year 0: $-22.00$
>
> Sum: $\mathrm{NPV} = 96.55 + 43.68 + 9.83 - 22.00 = 128.06$ million dollars. The IRR is about 121.6%, so the project is accepted at any plausible discount rate.

Such an enormous NPV is a feature of the lecture's numbers (\$42 million of annual income from a \$20 million plant), not of the method, and it makes the example a good one for a different question: *how wrong could we be?* NPV is linear in the annual cannibalisation loss, so we can solve for the break-even. At 12%, NPV falls to zero only if the lost operating income is about \$37.4 million a year, not \$2 million. Put differently, incremental income net of cannibalisation could fall from \$40 million to about \$4.6 million a year before the NPV vanished. The project's value is robust to the cannibalisation estimate, which is useful to know before arguing about the \$100,000 of maintenance.

### Everything the example leaves out

Salvage and its tax effect. When the asset's book value at sale is not zero, the firm is taxed on the *gain over book value*. If the proceeds are SV and the book value is $\mathrm{BV}$, the after-tax cash is

$$
\mathrm{SV} - \tau(\mathrm{SV} - \mathrm{BV}) = \mathrm{SV}(1-\tau) + \tau\,\mathrm{BV}.
$$

(This is the "terminal value in liquidation" formula of the later lectures, written with PPE for book value; Chapter 12 uses it.) With the lecture's numbers, $\mathrm{BV} = 0$ and $\mathrm{SV}(1-\tau) = 5 \times 0.64 = 3.2$. If the book value were 2 instead, it would be $3.2 + 0.36 \times 2 = 3.92$. A sale below book value produces a tax *credit*: a loss is worth something.

Working capital. We recover the whole of it at the end only if the project is liquidated. If it continues into a terminal value, the last change in NWC is not recovered but carried (Chapter 12).

Inflation and growth. The example has flat nominal cash flows. The next section shows how to keep rates and flows consistent when they are not flat.

## 8.7 Inflation: nominal cash flows get nominal rates

Lecture 12 asks us to count all incremental, after-tax cash flows "allowing for reasonable inflation", and then says: be consistent. **Discount nominal cash flows at nominal discount rates**, and real cash flows at real rates. The reason given is that nominal rates reflect inflation in the overall economy, but inflation in a project's cash flows may differ from it; some items, such as depreciation, may have no inflation at all.

### The relation between the rates

If the nominal rate is $r$ and the expected inflation rate is $i$, the **real rate** $r_{\text{real}}$ solves $1 + r = (1 + r_{\text{real}})(1 + i)$, or

$$
1 + r_{\text{real}} = \frac{1+r}{1+i}.
$$

This is *not* $r - i$, though that is a decent approximation when both are small. The lecture's example: a Treasury bill pays 8%, inflation is expected to be 6%, so the real rate is $1.08/1.06 = 1.0189$, about 1.9% (not 2%).

> **Worked example 8.7: the same answer in nominal and real terms**
>
> Widget sales next year will be \$100 *measured in today's dollars*, and the price of widgets is expected to rise by 6%, in line with inflation.
>
> Nominal route: the cash flow next year is $100 \times 1.06 = 106$ in next year's dollars, and the PV at the nominal rate is $106/1.08 = 98.15$.
>
> Real route: the cash flow is 100 in today's dollars, discounted at the real rate: $100/(1.08/1.06) = 100 \times 1.06/1.08 = 98.15$.
>
> The two routes agree (98.2 to one decimal) because they are the same calculation written two ways. The error to avoid is mixing: $106/1.019$ or $100/1.08$ both give the wrong answer ($104.0$ and $92.6$).

> **Worked example 8.8: a mixture that needs care (author-built)**
>
> Take $i = 5\%$ and $r_{\text{real}} = 4\%$, so the nominal rate is $1.04 \times 1.05 - 1 = 9.2\%$. A project earns \$100 a year in *real* terms for three years. In nominal terms the flows are $105,\ 110.25,\ 115.76$. Discounted at 9.2%, the PV is $96.15 + 92.46 + 88.90 = 277.51$. Real flows of 100 at 4% give $96.15 + 92.46 + 88.90 = 277.51$. They match.
>
> Now add a depreciation tax shield of 10 a year. Depreciation is a fixed nominal amount set when the asset was bought, so it does **not** inflate. At the nominal rate its PV is $10/1.092 + 10/1.092^2 + 10/1.092^3 = 25.22$. If we wrongly inflate it with the rest, we obtain 27.75, which overstates the value by 2.53. Using a real rate would only be right if the shield were first deflated to real terms.

So nominal flows at nominal rates is the standard recipe, and it is the one that handles items like depreciation correctly. If you work in real terms, every fixed-nominal item must be converted.

## 8.8 The risk-adjusted discount rate

### The real problem

So far we have taken $r$ as given. But the NPV of the Turbo Widgets project is $128$ at 12% and would be a different number at 9% or 15%. What is the right rate?

The lecture's answer: the discount rate is the **opportunity cost of capital for the project**. It answers the question, what rate can investors earn on investments of comparable risk? The next questions follow at once. What does "comparable risk" mean, and how does risk turn into a number?

### Using the CAPM

In the Capital Asset Pricing Model (CAPM, from Finance Theory I and recalled in Chapter 2), the risk of an asset that matters to a diversified investor is its **beta** $\beta$, which measures how strongly its return moves with the market's. The required return is

$$
E[r] = r_f + \beta\,\big(E[r_M] - r_f\big),
$$

where $r_f$ is the risk-free rate, $E[r_M]$ is the expected return on the market, and $E[r_M] - r_f$ is the market risk premium. The lecture lists three practical issues: estimating betas, estimating the market risk premium, and leverage. The slide on "Beta = regression slope" shows the standard method: plot the asset's returns against the market's, month by month, and the slope of the fitted line is the beta.

With no debt, "the project's value is the PV of its future free cash flows" and the rate is $r_A = r_f + \beta_A\,(E[r_M] - r_f)$, where $\beta_A$ is the **asset beta**, the systematic risk of the cash flows themselves. The risk premium is simply the required return minus the risk-free rate.

### From equity betas to asset betas

Why is there a problem? Because the betas we can *observe* are for stocks, and stocks of levered firms carry the risk of the debt on top of the risk of the business. A firm is a portfolio of its claims. The lecture's derivation (Lecture 12, appendix) is short enough to reproduce completely.

The expected return on the assets must equal the value-weighted average of the expected returns on all the claims on them. With $D$ the market value of debt and $E$ that of equity, so that $D + E$ is the value of the firm:

$$
E(r_{\text{Assets}}) = \frac{D}{D+E}\,E(r_{\text{Debt}}) + \frac{E}{D+E}\,E(r_{\text{Equity}}).
$$

The CAPM applies to any asset, so it prices both claims:

$$
E(r_{\text{Debt}}) = r_f + \beta_{\text{Debt}}\,(E[r_M] - r_f), \qquad E(r_{\text{Equity}}) = r_f + \beta_{\text{Equity}}\,(E[r_M] - r_f).
$$

Substitute both into the weighted average. Write $\lambda = E[r_M] - r_f$ for the market premium and $w_D = D/(D+E)$, $w_E = E/(D+E)$, so $w_D + w_E = 1$:

$$
E(r_{\text{Assets}}) = w_D\,(r_f + \beta_{\text{Debt}}\lambda) + w_E\,(r_f + \beta_{\text{Equity}}\lambda) = r_f(w_D + w_E) + (w_D\beta_{\text{Debt}} + w_E\beta_{\text{Equity}})\lambda .
$$

Since $w_D + w_E = 1$, this is $r_f + \beta_{\text{Assets}}\,\lambda$ with

$$
\beta_{\text{Assets}} = \frac{D}{D+E}\,\beta_{\text{Debt}} + \frac{E}{D+E}\,\beta_{\text{Equity}}.
$$

The asset beta is the value-weighted average of the debt and equity betas. This is the formula that Chapter 2 wrote as $\beta_A = (D/V)\beta_D + (E/V)\beta_E$ with $V = D + E$.

Numerical check: $D = 200$, $E = 800$, $\beta_D = 0.2$, $\beta_E = 1.5$. Then $\beta_A = 0.2 \times 0.2 + 0.8 \times 1.5 = 0.04 + 1.20 = 1.24$. Now test the premium arithmetic with $r_f = 4\%$ and $\lambda = 5\%$: debt returns $4 + 0.2 \times 5 = 5\%$, equity returns $4 + 1.5 \times 5 = 11.5\%$, and the weighted average is $0.2 \times 5 + 0.8 \times 11.5 = 1 + 9.2 = 10.2\%$. Directly, $4 + 1.24 \times 5 = 10.2\%$. The two agree.

For an all-equity firm, equity beta equals asset beta. For a levered firm, the equity beta is higher than the asset beta (debt has the lower beta), so *using the equity beta as the discount rate for free cash flows overstates the rate*: free cash flows belong to all capital suppliers and must be discounted at the asset rate. The equity rate is the right one only for cash flows that go to shareholders alone. In the check above, the equity beta of 1.5 would give 11.5% against the asset rate of 10.2%.

One caveat on the hypothesis. The derivation treats $D + E$ as the value of the business's assets. With corporate taxes, $D + E$ also includes the value of the interest tax shield, so the weighted average is strictly the beta of the assets *plus* the shield, and it equals the beta of the operating cash flows alone only if the shield carries the same risk or is small. The lecture, and this chapter, ignore the difference at this stage; Chapter 9 returns to it.

### Debt betas in practice

We usually cannot observe a debt beta, because bonds trade thinly. The lecture advises assuming debt is risk free ($\beta_D = 0$) or using debt betas between 0.1 and 0.3, "which come from empirical studies of corporate debt returns", and cautions that we need to be more careful when leverage is high, since then debt carries real default risk and its beta rises. If market value of debt is not available, proxy with its book value.

### Comparable firms: the procedure

A new business line has no stock-market history. The lecture's fix is that all firms whose cash flows have the same risk will have the same asset beta. So:

1. Identify firms likely to have cash-flow streams of similar risk. These are the *comparables*.
2. For each, estimate the equity beta by regressing stock returns on market returns.
3. Estimate or assume the debt beta, and the market values of debt and equity (book debt if need be).
4. Unlever each: compute its asset beta with the formula above.
5. Average the asset betas across the comparables. Then $r_A = r_f + \beta_A\lambda$.

This is the "comparables" idea of Section 8.2 applied to a discount rate rather than a price, and it succeeds under a *weaker* assumption: that the comparables share the project's business risk, not that they have the same growth.

> **Worked example 8.9: a discount rate from two comparables (illustrative data)**
>
> All figures are invented to illustrate the arithmetic. Firm A has $D = 200$ and $E = 800$ (market values), $\beta_E = 1.5$. Firm B has $D = 500$ and $E = 500$, $\beta_E = 1.8$. Assume $\beta_D = 0.2$ for both, $r_f = 4\%$ and a market premium of 5%.
>
> Firm A: $\beta_A = 0.2 \times 0.2 + 0.8 \times 1.5 = 1.24$.
>
> Firm B: $\beta_A = 0.5 \times 0.2 + 0.5 \times 1.8 = 0.10 + 0.90 = 1.00$.
>
> Average: $(1.24 + 1.00)/2 = 1.12$. The project's required return is $4\% + 1.12 \times 5\% = 9.6\%$.
>
> Sensitivity to the debt-beta assumption: with $\beta_D = 0$ the two asset betas are $0.8 \times 1.5 = 1.20$ and $0.5 \times 1.8 = 0.90$, average 1.05, and $r_A = 4\% + 1.05 \times 5\% = 9.25\%$. The choice moves the answer by 0.35 percentage points, well within the uncertainty of the 5% premium. Note that B's equity beta is higher than A's (1.8 against 1.5) *because B is more levered*; after unlevering, B looks like the *less* risky business.

The interactive lets you edit the comparables, switch debt betas, exclude a firm, and see the average asset beta and the discount rate change.

<!-- visual:i8-2 -->

### Limits

The CAPM discount rate is a modelling choice with three weak points: betas are estimated with error, the market premium is uncertain, and no comparable is identical. Averaging comparables reduces the error without removing the judgement. Also, everything here assumes the project is financed entirely with equity, so the rate is $r_A$. The interest tax shield enters later, either through the WACC or through APV (Chapter 9); the lecture's concluding slides use exactly that structure, with value equal to the present value of future free cash flows at $r_{\text{Assets}}$ and "ignore the tax benefits of debt for now".

## 8.9 Cost of capital at Ameritrade: the case as a memo

Case 7 asks for a memo on the cost of capital of an online broker, Ameritrade, that is considering a proposal for investment in advertising and technology. The retained course materials contain the five questions of the assignment but not the case text or its exhibits (the comparable firms of Exhibit 4, the prices and returns of Exhibits 5 and 6). So this section uses the questions as a work plan and fills in the *method*, and I give no numbers from the case. Where I use numbers they are my own and marked as such.

**Question 1: what should management consider, and why?** The proposal is a real investment in a business, so the question is the one of Section 8.1: does it create value? That depends on the incremental after-tax free cash flows (what the advertising and technology spend causes, net of customers who would have come anyway: a cannibalisation and sunk-cost question) and on a discount rate matching the *risk of those flows*, not the risk of any financing the firm happens to use.

**Question 2: how can the CAPM price a real investment?** The CAPM is usually shown for a stock. But it prices *any* asset by its systematic risk, so it prices the *project's* cash flows if we can find a beta for them. A real investment has no market price, so we borrow the beta from market-traded firms whose cash flows resemble it.

**Question 3: inputs.** (a) *The risk-free rate.* The rate should be one that matches the horizon of the cash flows (a long-lived investment calls for a long-dated government yield, a short-lived one for a short-dated yield), in the same currency and the same nominal terms as the cash flows. (b) *The market premium.* It is estimated, not observed: usually a long-run historical average of market returns over government bonds, tempered by judgement. State the number and defend it, and show sensitivity. These two points are the author's reasoning ("Beyond the course") applied to the case questions; the lecture itself lists the estimation of the premium as a practical issue without giving a number. (c) *The asset beta of a project.* In principle: regress project returns on market returns if they exist; otherwise estimate equity betas of comparables, unlever each, and average, as in Section 8.8.

**Question 4: which comparables?** Ameritrade had only a short trading history, so its own beta cannot be estimated reliably. The beta we want is that of the *investments being evaluated*, so we want firms whose cash flows have the same business risk. The criterion is similarity of the *business* (a pure-play online broker, rather than a firm whose cash flows mix retail brokerage with, say, commercial lending or asset management), and also of the *source of risk* (trading volume sensitive to market levels). A comparable that blends several businesses has a beta that blends their risks and is a weaker guide, unless its mix is close to the project's.

**Question 5: compute and choose.** Compute the asset betas from equity returns, with leverage taken from the capital structure; then decide which to use. Here is an author-built illustration, with made-up numbers, of how a mixed comparable can change the answer.

> **Worked example 8.10: three comparables for a broker (illustrative data, not the case's)**
>
> $r_f = 4.5\%$, market premium 5%, debt beta 0.2 throughout.
>
> - Firm X, an online broker with $E = 900$ and $D = 100$ and equity beta 1.6: $\beta_A = 0.1 \times 0.2 + 0.9 \times 1.6 = 0.02 + 1.44 = 1.46$.
> - Firm Z, another online broker with $E = 400$, $D = 100$, equity beta 1.9: $\beta_A = 0.2 \times 0.2 + 0.8 \times 1.9 = 0.04 + 1.52 = 1.56$.
> - Firm Y, a diversified bank with $E = 1200$, $D = 800$, equity beta 1.1: $\beta_A = 0.4 \times 0.2 + 0.6 \times 1.1 = 0.08 + 0.66 = 0.74$.
>
> The two pure plays average $(1.46 + 1.56)/2 = 1.51$, so $r_A = 4.5\% + 1.51 \times 5\% = 12.05\%$. Including the bank gives an average of $(1.46 + 1.56 + 0.74)/3 = 1.2533$ and $r_A = 4.5\% + 1.2533 \times 5\% = 10.77\%$.
>
> The difference is 1.28 percentage points of discount rate. Using the bank would make the advertising spend look more attractive than the pure plays warrant, because the bank's low beta describes a different business.

The memo's recommendation then states the beta, the discount rate, the range, and what would change the decision. As the lecture's closing slide says, one finds comparables of similar risk, estimates their asset betas and averages across them.

## 8.10 Exercises

1. **(Concept)** A bakery considers adding a delivery service. Classify each item as *count* or *ignore* in the incremental cash flows, and say why: (a) a \$5,000 feasibility study paid last year; (b) a new van costing \$30,000; (c) \$2,000 a year of head-office rent that accounting allocates to the new service, though the rent is paid regardless; (d) shop sales lost because some regular customers will order delivery instead of visiting, worth \$4,000 a year of pre-tax profit; (e) an empty garage the vans would use, which could otherwise be rented to a neighbour for \$3,000 a year.
2. **(Computation)** Project cash flows are $-50$ today, $+30$ in year 1 and $+30$ in year 2. Find the IRR exactly (it solves a quadratic) and the NPV at 10%. Does the IRR rule agree with the NPV rule at 10%?
3. **(Application)** A private company expects earnings of \$25 million next year. Two comparable listed firms trade at P/E ratios of 16 and 20. (a) Value the company using the average multiple. (b) What value of $r - g$ does that multiple imply? If $r = 9\%$, what growth rate? (c) If the private company's growth is one percentage point lower than the comparables' at the same $r$, what is its value?
4. **(Computation)** At a cost of capital of 12%, Project P1 has cash flows $(-30, +50)$ and Project P2 has $(-80, +115)$, and they are mutually exclusive. Compute the NPVs and IRRs, the incremental cash flows $P2 - P1$ with their IRR, and the crossover rate. Which project do you choose?
5. **(Computation and concept)** Cash flows are $(-100, +260, -168)$. (a) Find all IRRs. (b) Compute NPV at 10%, 30% and 50%. (c) For which costs of capital is the project worth doing? Why does "accept if IRR exceeds the cost of capital" fail here?
6. **(Computation)** A firm has sales of 2,000, cost of goods sold (excluding depreciation) of 1,300, depreciation of 100 and interest of 60, a tax rate of 30%, capital expenditure of 130 and an increase in net working capital of 25. Compute FCF in all three equivalent forms. Then compute the figure an analyst would get by also subtracting after-tax interest, and say what is wrong with it.
7. **(Proof)** Prove that $(1-\tau)\,\mathrm{EBITD} + \tau\,\mathrm{Dep} = (1-\tau)\,\mathrm{EBIT} + \mathrm{Dep}$, and that $\mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC} = -\Delta\mathrm{NA}$ when net assets are net fixed assets plus net working capital.
8. **(Computation and concept)** A project costs 200 today and pays 230 next year. The opportunity cost is 8% and there are no taxes. Half of the cost is financed by a loan at 6%. Compute the correct NPV, then the NPV of an analyst who deducts the interest from the cash flow and discounts at 8%. Explain the size of the discrepancy.
9. **(Application)** (Adapted from the Turbo Widgets example.) A firm considers a new product line. Equipment costs 12 million at time 0 and is depreciated straight line to zero over 4 years, which is also the project's life, with no salvage value. Revenue is 15 million a year and operating costs are 6 million. The line will take 2 million a year of pre-tax profit from the firm's existing products. It will use office space that could otherwise be rented for 0.5 million a year. Head-office overhead of 1.0 million a year is allocated to it by accounting but would be paid anyway, and a market study costing 0.8 million was completed last year. Working capital of 1.5 million is needed at time 0 and recovered at the end. The tax rate is 30% and the cost of capital is 10%. Find the cash flows and the NPV.
10. **(Computation)** An asset with a book value of 2 million is sold for 3 million; the tax rate is 35%. Find the after-tax cash. Repeat for a sale at 1 million. What happens at a sale at exactly book value?
11. **(Computation)** The nominal rate is 10% and expected inflation is 4%. (a) Find the real rate. (b) A project produces 50 per year for three years in *today's* dollars, inflating with prices. Find its PV by discounting nominal flows at the nominal rate, then by discounting the real flows at the real rate. (c) It also has a depreciation tax shield of 6 per year, fixed in nominal terms. Find its PV, and the error if it is inflated by 4% a year like the sales.
12. **(Computation)** A firm has $D = 300$ and $E = 700$ (market values), equity beta 1.4 and debt beta 0.2. (a) Find the asset beta. (b) With $r_f = 3.5\%$ and a market premium of 5.5%, find the required return on assets. (c) Repeat with a debt beta of 0. (d) Using the formula of Exercise 13, find the equity beta if the firm re-leveraged to $D/E = 1$, debt beta 0.2, asset beta unchanged.
13. **(Proof)** Starting from $\beta_A = \dfrac{D}{D+E}\beta_D + \dfrac{E}{D+E}\beta_E$, show that $\beta_E = \beta_A + \dfrac{D}{E}\,(\beta_A - \beta_D)$. Check it on the data of Exercise 12.
14. **(Application)** Three comparable firms have market values and betas as follows. P: $E = 700$, $D = 300$, equity beta 1.3, debt beta 0.1. Q: $E = 400$, $D = 600$, equity beta 2.0, debt beta 0.3. R: $E = 900$, $D = 100$, equity beta 1.1, debt beta 0.2. (a) Compute each asset beta and the average. (b) With $r_f = 3.5\%$ and a market premium of 5.5%, find the discount rate. (c) Repeat with all debt betas set to 0, and say which firm's estimate is most sensitive and why.
15. **(Application)** In the Turbo Widgets example suppose each TW needed 80% of the painting machine's capacity, so that the total use would be 110%. XYZ would then have to hire extra painting capacity costing 0.5 million a year before tax. Using the 12% rate assumed in this chapter, find the new NPV. Explain why the answer for the original 40% case did not include any such cost.
16. **(Concept)** True or false, with a reason: (a) A project whose IRR exceeds the cost of capital should always be accepted. (b) Free cash flow includes the tax saving from interest. (c) A higher P/E ratio always means higher expected growth. (d) Depreciation is a cash outflow. (e) Discounting nominal cash flows at a real rate overstates their value.
17. **(Application)** A firm has $E = 1000$, $D = 500$, equity beta 1.2 and debt beta 0.2; $r_f = 4\%$ and the market premium is 5%. It considers an all-equity-financed project in a different industry, a perpetuity of free cash flows of 12 a year for an outlay of 100. A pure-play comparable in that industry has an asset beta of 1.3. Compute the NPV (a) with the discount rate based on the firm's *asset* beta, (b) with the rate from the firm's *equity* beta, and (c) with the rate from the comparable's asset beta. Which is right, and why?

### Solutions

> **Solution 8.1**
>
> (a) Ignore: sunk, spent whether or not the service starts. (b) Count: a capital expenditure caused by the project. (c) Ignore: the rent is paid anyway, so charging it to the service is an accounting illusion. (d) Count, as a reduction of \$4,000 a year (pre-tax): cannibalisation is an opportunity cost, and would not occur without the service. (e) Count, as a \$3,000 a year (pre-tax) opportunity cost: using the garage forgoes the rent.

> **Solution 8.2**
>
> With $x = 1/(1+r)$ the IRR equation is $-50 + 30x + 30x^2 = 0$, that is $3x^2 + 3x - 5 = 0$. So $x = \frac{-3 + \sqrt{9 + 60}}{6} = \frac{-3 + 8.3066}{6} = 0.88444$ (the negative root would give $r < -1$ and is discarded). Then $1 + r = 1/0.88444 = 1.1307$, so $\mathrm{IRR} = 13.07\%$.
>
> NPV at 10%: $-50 + 30/1.1 + 30/1.21 = -50 + 27.27 + 24.79 = 2.07$.
>
> Both rules say accept: the IRR 13.07% exceeds 10%, and the NPV is positive. They must agree here because this is an ordinary project (one sign change).

> **Solution 8.3**
>
> (a) The average multiple is $(16 + 20)/2 = 18$, so value $= 18 \times 25 = 450$ million dollars.
>
> (b) $r - g = 1/18 = 5.56\%$. With $r = 9\%$, $g = 9\% - 5.56\% = 3.44\%$.
>
> (c) Lower growth by one point raises $r - g$ to $5.556\% + 1\% = 6.556\%$. The multiple is $1/0.06556 = 15.25$, and the value is $15.25 \times 25 = 381.4$ million dollars, about 69 million below the borrowed-multiple value of 450.

> **Solution 8.4**
>
> NPV of P1: $-30 + 50/1.12 = -30 + 44.64 = 14.64$. NPV of P2: $-80 + 115/1.12 = -80 + 102.68 = 22.68$. IRRs: P1 $50/30 - 1 = 66.7\%$, P2 $115/80 - 1 = 43.75\%$.
>
> Incremental cash flows $P2 - P1 = (-80 + 30,\ 115 - 50) = (-50, +65)$, with IRR $65/50 - 1 = 30\%$, which beats 12%. At the crossover rate the incremental NPV is zero, so the crossover rate is the incremental IRR, 30%. Check at 30%: P1 $-30 + 50/1.3 = 8.46$; P2 $-80 + 115/1.3 = 8.46$. Equal.
>
> Choose P2: it has the higher NPV (22.68 against 14.64) even though its IRR is lower; this agrees with the incremental IRR test. P2's NPV is higher by $22.68 - 14.64 = 8.04 = 65/1.12 - 50$, as it must be.

> **Solution 8.5**
>
> (a) With $x = 1/(1+r)$: $-100 + 260x - 168x^2 = 0$, or $168x^2 - 260x + 100 = 0$. Discriminant: $260^2 - 4 \cdot 168 \cdot 100 = 67600 - 67200 = 400$, root 20. So $x = (260 \pm 20)/336$, i.e. $x = 280/336 = 5/6$ and $x = 240/336 = 5/7$. Hence $r = 20\%$ and $r = 40\%$.
>
> (b) At 10%: $-100 + 236.36 - 138.84 = -2.48$. At 30%: $-100 + 200 - 99.41 = 0.59$. At 50%: $-100 + 173.33 - 74.67 = -1.33$.
>
> (c) The NPV is positive only between 20% and 40%; outside this range it is negative (at 10% and 50%, as computed). With two IRRs, 20% and 40%, the statement "IRR above the cost of capital" is ambiguous: at a cost of capital of 30%, one IRR is below it and the other above it, yet the project is worth doing. The cash flows change sign twice (out, in, out), which is what permits two roots.

> **Solution 8.6**
>
> $\mathrm{EBIT} = 2000 - 1300 - 100 = 600$. Tax on EBIT: $0.30 \times 600 = 180$.
>
> Form 1: $600(0.70) + 100 - 130 - 25 = 420 + 100 - 155 = 365$.
>
> Form 2: $\mathrm{EBITD} = 700$, so $0.70 \times 700 + 0.30 \times 100 - 155 = 490 + 30 - 155 = 365$.
>
> Form 3: $\Delta\mathrm{NA} = 130 - 100 + 25 = 55$, so $420 - 55 = 365$.
>
> Subtracting after-tax interest $60 \times 0.70 = 42$ gives $365 - 42 = 323$. That is roughly the flow to the *equity* holders (what is left after paying the lenders' interest, before any new borrowing or repayment of principal) and it has the tax saving of debt embedded in it. Discounting it at a rate that already pays the lenders counts the cost of debt twice, and mixes up the two steps of the plan of attack.

> **Solution 8.7**
>
> First identity. $(1-\tau)\mathrm{EBITD} + \tau\,\mathrm{Dep} = (1-\tau)(\mathrm{EBIT} + \mathrm{Dep}) + \tau\,\mathrm{Dep}$ since $\mathrm{EBITD} = \mathrm{EBIT} + \mathrm{Dep}$. Expand: $(1-\tau)\mathrm{EBIT} + (1-\tau)\mathrm{Dep} + \tau\,\mathrm{Dep} = (1-\tau)\mathrm{EBIT} + \mathrm{Dep}\,[(1-\tau) + \tau] = (1-\tau)\mathrm{EBIT} + \mathrm{Dep}$. ∎
>
> Second identity. Net assets are net fixed assets plus NWC. Net fixed assets at the end of the year equal those at the start, plus purchases CAPX, minus depreciation charged, so their change is $\mathrm{CAPX} - \mathrm{Dep}$. Adding the change in NWC, $\Delta\mathrm{NA} = \mathrm{CAPX} - \mathrm{Dep} + \Delta\mathrm{NWC}$. Multiply by $-1$: $-\Delta\mathrm{NA} = \mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC}$. ∎
>
> Numerical check: $\tau = 0.3$, $\mathrm{EBIT} = 600$, $\mathrm{Dep} = 100$: the left side of the first identity is $0.7 \times 700 + 30 = 520$, the right side is $0.7 \times 600 + 100 = 520$.

> **Solution 8.8**
>
> Correct: $-200 + 230/1.08 = -200 + 212.96 = 12.96$.
>
> The interest is $0.06 \times 100 = 6$. The analyst's cash flow is $230 - 6 = 224$, and $-200 + 224/1.08 = -200 + 207.41 = 7.41$.
>
> The discrepancy is $12.96 - 7.41 = 5.56 = 6/1.08$, the present value of the interest. The 8% rate is the return that *all* capital suppliers together require on the full 200; it already includes what the lender and the shareholders must earn. Deducting the interest as well charges the lender twice.

> **Solution 8.9**
>
> Counted: equipment 12 (year 0), revenue 15, operating costs 6, cannibalisation 2, forgone rent 0.5, working capital 1.5 out at 0 and back at year 4. Ignored: overhead of 1.0 (paid anyway) and the market study of 0.8 (sunk).
>
> Incremental pre-tax profit: $15 - 6 - 2 - 0.5 = 6.5$ per year. Depreciation: $12/4 = 3$. Tax: $0.30 \times (6.5 - 3) = 1.05$. Cash flow per year: $6.5 - 1.05 = 5.45$. Shortcut: $(1-\tau)\cdot 6.5 + \tau \cdot 3 = 4.55 + 0.90 = 5.45$. ✓.
>
> Cash flows: year 0: $-12 - 1.5 = -13.5$. Years 1 to 3: 5.45. Year 4: $5.45 + 1.5 = 6.95$.
>
> $\mathrm{NPV} = -13.5 + 5.45/1.1 + 5.45/1.21 + 5.45/1.331 + 6.95/1.4641 = -13.5 + 4.955 + 4.504 + 4.095 + 4.747 = 4.80$ million dollars. Accept.

> **Solution 8.10**
>
> Gain over book: $3 - 2 = 1$; tax $0.35 \times 1 = 0.35$; after-tax cash $3 - 0.35 = 2.65$. Check with the formula $\mathrm{SV}(1-\tau) + \tau\,\mathrm{BV} = 1.95 + 0.70 = 2.65$.
>
> Sale at 1: the loss of 1 below book saves tax of $0.35$, so cash is $1 + 0.35 = 1.35$. Formula: $0.65 + 0.70 = 1.35$.
>
> At exactly book (SV = BV = 2) there is no gain and no tax: cash 2.00 and formula $1.30 + 0.70 = 2.00$.

> **Solution 8.11**
>
> (a) $1 + r_{\text{real}} = 1.10/1.04 = 1.05769$, so $r_{\text{real}} = 5.77\%$ (not 6%).
>
> (b) Nominal flows: $50 \times 1.04 = 52.00$, $50 \times 1.04^2 = 54.08$, $50 \times 1.04^3 = 56.24$. PV at 10%: $47.27 + 44.69 + 42.26 = 134.22$. Real flows of 50 at 5.77%: $50/1.05769 + 50/1.05769^2 + 50/1.05769^3 = 47.27 + 44.69 + 42.26 = 134.22$. Same answer.
>
> (c) Fixed nominal shield at 10%: $6/1.1 + 6/1.21 + 6/1.331 = 5.45 + 4.96 + 4.51 = 14.92$. If inflated by 4% a year: $6 \times 1.04/1.1 + 6 \times 1.04^2/1.21 + 6 \times 1.04^3/1.331 = 5.67 + 5.36 + 5.07 = 16.11$. The error is $16.11 - 14.92 = 1.19$, an overstatement.

> **Solution 8.12**
>
> (a) $w_D = 0.3$, $w_E = 0.7$: $\beta_A = 0.3 \times 0.2 + 0.7 \times 1.4 = 0.06 + 0.98 = 1.04$.
>
> (b) $r_A = 3.5\% + 1.04 \times 5.5\% = 3.5\% + 5.72\% = 9.22\%$.
>
> (c) With $\beta_D = 0$: $\beta_A = 0.98$ and $r_A = 3.5\% + 5.39\% = 8.89\%$.
>
> (d) $\beta_E = 1.04 + 1 \times (1.04 - 0.2) = 1.88$.

> **Solution 8.13**
>
> Let $V = D + E$. Multiply $\beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E$ by $V/E$: $\frac{V}{E}\beta_A = \frac{D}{E}\beta_D + \beta_E$. So $\beta_E = \frac{V}{E}\beta_A - \frac{D}{E}\beta_D$. Since $V/E = (D + E)/E = 1 + D/E$, we get $\beta_E = \beta_A + \frac{D}{E}\beta_A - \frac{D}{E}\beta_D = \beta_A + \frac{D}{E}(\beta_A - \beta_D)$. ∎
>
> Check with Exercise 12: $D/E = 300/700 = 0.4286$, so $\beta_E = 1.04 + 0.4286 \times 0.84 = 1.04 + 0.36 = 1.40$, the equity beta we started from.

> **Solution 8.14**
>
> (a) P: $0.3 \times 0.1 + 0.7 \times 1.3 = 0.03 + 0.91 = 0.94$. Q: $0.6 \times 0.3 + 0.4 \times 2.0 = 0.18 + 0.80 = 0.98$. R: $0.1 \times 0.2 + 0.9 \times 1.1 = 0.02 + 0.99 = 1.01$. Average $= (0.94 + 0.98 + 1.01)/3 = 0.9767$.
>
> (b) $r_A = 3.5\% + 0.9767 \times 5.5\% = 3.5\% + 5.372\% = 8.87\%$.
>
> (c) With zero debt betas: P $0.91$, Q $0.80$, R $0.99$; average $0.90$; $r_A = 3.5\% + 0.90 \times 5.5\% = 8.45\%$. Firm Q changes by 0.18 (0.98 to 0.80) against 0.03 for P and 0.02 for R, because Q has 60% debt: the debt-beta assumption matters in proportion to the weight of debt, which is the lecture's caution about high leverage.

> **Solution 8.15**
>
> The extra cost enters as an incremental pre-tax cost of 0.5 each year, so incremental profit becomes $39.6 - 0.5 = 39.1$. Redoing the table with this profit (salvage 5 and working capital as before, depreciation 4 in years 1 to 5, tax 36%), the NPV at 12% is 126.26 million dollars. This is 1.81 below the original 128.06, since the after-tax cost of $0.5 \times 0.64 = 0.32$ a year for 10 years has present value $0.32 \times 5.6502 = 1.81$.
>
> In the original case the machine was used at 30% plus 40%, i.e. 70% of capacity, so nothing was displaced and there was no cost to charge. The $100,000 maintenance would be paid either way. The cost appears only once the project forces the firm to *spend more* or to *give up other output*.

> **Solution 8.16**
>
> (a) False. For mutually exclusive projects a higher IRR can be the smaller value-creator (Worked example 8.2); with several sign changes there may be several IRRs; for a loan-like pattern (money in first) the rule reverses.
>
> (b) False. FCF is defined as the cash flow of an all-equity firm and ignores the interest tax shield; the shield is added later by the WACC or APV method.
>
> (c) False. $P/E = 1/(r - g)$, so a high multiple can come from a higher $g$ or from a lower $r$ (less risk), or both.
>
> (d) False. Depreciation is an accounting charge. It is subtracted to get taxable income and then added back; the only cash effect is the tax shield $\tau\,\mathrm{Dep}$.
>
> (e) True for positive cash flows. A real rate is smaller than the nominal rate, so the discount factors are too large; for the lecture's 98.2 example it would give $106/1.0189 = 104.0$.

> **Solution 8.17**
>
> The firm's asset beta: $\frac{500}{1500}(0.2) + \frac{1000}{1500}(1.2) = 0.0667 + 0.8 = 0.8667$.
>
> (a) $r = 4\% + 0.8667 \times 5\% = 8.333\%$. PV of the perpetuity is $12/0.08333 = 144.0$, so $\mathrm{NPV} = 44.0$.
>
> (b) The equity beta gives $r = 4\% + 1.2 \times 5\% = 10\%$, $\mathrm{PV} = 120$, $\mathrm{NPV} = 20$.
>
> (c) The comparable's asset beta gives $r = 4\% + 1.3 \times 5\% = 10.5\%$, $\mathrm{PV} = 12/0.105 = 114.29$, $\mathrm{NPV} = 14.29$.
>
> (c) is right: the discount rate follows the risk of the *project's cash flows*, which is that of its industry, not that of the firm that happens to undertake it. (a) understates risk because the firm's business is less risky than the project's; (b) is closer by accident, since it adds the firm's leverage risk, but it is not the project's risk either, because the project is all-equity financed.

## 8.11 Summary

Capital budgeting in this course has one yardstick, NPV, which measures value created in dollars. IRR is a rate that coincides with NPV only in ordinary cases; it can mis-rank mutually exclusive projects, have several values, or reverse its rule. Comparables are quick and carry market information but assume equal risk and growth ($P/E = 1/(r-g)$).

The NPV needs two inputs. The first is **free cash flow**: after-tax, incremental, computed as if the project were all-equity financed. The second is a **discount rate** equal to the project's opportunity cost, which depends on asset risk alone.

- $\mathrm{FCF} = (1-\tau)\mathrm{EBIT} + \mathrm{Dep} - \mathrm{CAPX} - \Delta\mathrm{NWC}$, and the two equivalent forms.
- Ignore sunk costs, count opportunity costs and cannibalisation, ignore allocated overheads; include working capital and the after-tax salvage value.
- Never put interest in FCF: financing is accounted for once, later (WACC or APV).
- Nominal cash flows get nominal rates; fixed-nominal items such as depreciation do not inflate.
- $r_A = r_f + \beta_A(E[r_M] - r_f)$ with $\beta_A = \frac{D}{D+E}\beta_D + \frac{E}{D+E}\beta_E$, estimated from comparables whose business matches the project's, unlevered and averaged.

Chapter 9 takes the free cash flows and the asset rate built here and shows two ways to put the financing back in.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003, Lecture 12, "Valuation: Free Cash Flows" (slides and lecture notes), including the Turbo Widgets example, the free-cash-flow example, the inflation example and the appendix on asset betas. https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/
- MIT 15.402, Case 7 assignment, "Cost of Capital at Ameritrade" (the five memo questions; the case text and exhibits are not in the retained materials). Same course page.
- MIT 15.402, lectures on valuation with comparables and terminal values (the after-tax salvage value formula used in Section 8.6). Supplementary use.
- Brealey and Myers, *Principles of Corporate Finance*, Chapter 5, is cited by the lecture for further IRR pitfalls. I did not use its text; the multiple-IRR numbers in Worked example 8.3 and Exercise 8.5 are my own.
- Author-built material, marked in the text: the numbers of Worked examples 8.1, 8.3, 8.5, 8.8, 8.9 and 8.10, and all exercises. Exercises 8.4, 8.9 and 8.15 adapt the structure of the lecture's land and Turbo Widgets examples; Exercise 8.17 is original.
