## 4.1 One theory, two opposite mistakes

Chapter 3 ended with a theory: a firm should borrow until the next dollar of debt adds as much expected distress cost as it adds tax shield. That sentence is easy to agree with and hard to use. A manager does not have a curve labelled "tax shield" and another labelled "distress cost". She has a balance sheet, an income statement and a board that wants a recommendation on Monday.

Lecture 8b of 15.402 (Katharina Lewellen, Finance Theory II) turns the theory into a procedure it calls the *target capital structure approach*, and the course then makes you practise the procedure on two cases that sit at opposite ends of the leverage spectrum:

- **UST Inc.** has a long history of conservative debt policy and is considering a \$1 billion recapitalization: borrow, and use the money to buy back shares. The question is whether it should have borrowed long ago.
- **Massey-Ferguson in 1980** is in a financial crisis after years of heavy borrowing. The question is how it got there and what refinancing plan could get it out.

The two problems are mirror images. UST (in the course's own phrase from the concluding lecture) is a "cash cow" that ends up with too little leverage. Massey is the opposite, a firm that "ends up with too much leverage". The course points out an asymmetry between them that this chapter keeps returning to: for the cash cow it is "never too late to lever up", while for the over-levered firm "it can be too late to unlever".

**What is and is not in the course materials.** The retained materials for these two cases are the assignment questions, not the Harvard Business School case texts or their exhibits (the course lists them as Mark Mitchell's *Debt Policy at UST, Inc.* and the Baldwin, Mason and Hughes Massey-Ferguson case). So this chapter does not quote or rely on the cases' financial statements. It does two other things. It follows the questions the course asks, in the course's order, using only the course's tools: the tax-shield formula, the 38% tax rate and the January 1, 1999 date given in the UST assignment, the checklist and the expected-distress-cost identity from the lectures. And it carries the numbers on two **fictional firms built to have the same profiles**: *Sable Brands*, a high-margin, debt-averse cash cow in the position of UST, and *Cyclo Machinery*, a cyclical, over-levered manufacturer in the position of Massey. Every Sable and Cyclo number is invented by the author. When you read the real cases you can drop their exhibits into exactly the same calculations.

The approach in one sentence: *start from Modigliani–Miller, add taxes and expected distress costs, find where the two balance, and compare the firm's actual debt with that point.* Before we use it, we need to state it precisely.

## 4.2 The target capital structure approach as a procedure

### The three steps

The lecture states the approach as three steps.

1. Start with M-M irrelevance: with no frictions, financing does not change firm value (Chapter 2).
2. Add two ingredients that change the size of the pie: **taxes** and **expected distress costs** (Chapter 3).
3. Trading the two off gives the **static optimum** capital structure. "Static" because the view suggests that a company should keep its debt relatively stable over time.

Write $V_U$ for the value of the firm financed entirely by equity and $V_L$ for its value with debt $D$. With a perpetual debt level the tax ingredient is $t\,D$ (Chapter 3), where $t$ is the corporate tax rate. The distress ingredient is the expected cost, which the course writes as a product:

$$
\text{Expected distress costs} = (\text{probability of distress}) \times (\text{costs if actually in distress}).
$$

Putting them together,

$$
V_L(D) = V_U + t\,D - \text{PV}\big[\text{expected distress costs at debt level } D\big].
$$

The first correction rises in a straight line with $D$. The second starts near zero and accelerates, because both the probability of distress and (as Chapter 3 showed) the damage done by distress grow with debt. The sum is a hill. The top of the hill is the target. The course draws four curves in one picture: $V_U$ (flat), $V_L$ according to M-M (flat), $V_L$ with tax shields but no distress (a rising line), and $V_L$ with tax shields *and* distress (a hill whose peak is the optimal capital structure).

### Two implications the course draws

If the target is a stable number, a firm that drifts away from it should correct course. The lecture lists the consequences:

- Issue equity when leverage rises above the target level.
- Buy back stock (or pay dividends) when leverage falls below the target.
- The stock market should react positively, or at least neutrally, to announcements of security issues.

The first two will matter for the cases: UST is *below* its target, so buying back stock is the correction; Massey is *above* it, so issuing equity is the correction. The third is a testable prediction, and the lecture says it fails. On average stock prices *drop* at announcements of equity issues (the lecture shows average cumulative excess returns around the announcements for 531 common-stock offerings, from Asquith and Mullins, 1986). Firms are reluctant to issue equity, and they appear to finance in a "pecking order": internally generated funds first, then debt, and finally equity. The lecture's verdict is that "something is missing from the target-leverage view".

Chapter 5 builds the missing piece, asymmetric information. For this chapter the point is narrower: the target approach is a *prescriptive* tool, a statement of what a firm should aim at, and it is most useful when used together with an honest view of why real firms drift away from the target.

### The checklist

To use the theory without drawing curves, the course reduces it to a checklist. A firm's target debt level is high when the tax benefit is large and expected distress costs are small.

| Question | If the answer is yes, the target is |
|---|---|
| Is the firm profitable and a taxpayer, with no tax credits that already shield its income? | Higher (tax shield is usable) |
| Are its cash flows volatile (cyclical industry, technology change, macro shocks, start-up)? | Lower (distress more likely) |
| Does it need external funds for investment, capital expenditure or market share? | Lower (distress would force it to cut investment) |
| Would competitors exploit it if it were pinched for cash? | Lower |
| Do customers or suppliers care about its financial health (warranties, specific investments)? | Lower |
| Are its assets hard to redeploy (few buyers, specialised or intangible)? | Lower |
| Is its debt structure hard to renegotiate? | Lower (the course's note: Massey's complex debt structure) |

The first row is the tax side; the other six are the distress side. Two of the rows deserve a comment because they are easy to misread.

*Probability versus cost.* Rows 2 and 3 mostly change how *likely* distress is, while rows 4 to 7 mostly change how *costly* it is once it happens. A firm can be low on one and high on the other, and expected cost is their product. A utility has stable cash flows but also assets that are hard to redeploy; the net effect is not obvious without numbers. The lecture's industry table makes the same point at a coarse level: electric and gas utilities borrow about 43% of capital and software firms about 3.5%, so the checklist explains broad differences, but it is "probably not so good at explaining small differences", such as food production at 22.9% versus manufacturing equipment at 19.1%.

*Practice example from the course.* A practice-midterm solution in the course walks through a firm called Apex that is the template for UST. Apex had a debt-to-equity ratio below 1%, a net margin of about 15%, a sustainable growth rate of 13.5% that exceeded its actual growth of about 12%, and so had never needed outside financing. The solution reads its conservatism as deliberate management policy rather than necessity. It concludes that Apex is profitable and pays taxes, so it could use tax shields, and that its expected distress costs are low (low cash-flow volatility, little need for external funds, assets that can be sold) while one item, a competitive threat if pinched for cash, applies. The recommendation is to raise debt and buy back shares, with repurchases preferred over a higher dividend because they are tax efficient and because investors see repurchases as one-time events but expect dividends to be maintained. The solution then changes the facts: with a riskier business, high capital expenditure and growth above its sustainable rate, the same firm should have *little* debt. The checklist reverses its answer when the inputs change, which is exactly what a good checklist should do.

### A stylised way to see two firms at once

To compare firms in one picture, we make the hill concrete with the simplest curve that has the right shape. Let the PV of expected distress costs be $\theta D^2$ for a firm-specific constant $\theta$ (theta). Then

$$
V_L(D) = V_U + t\,D - \theta D^2 .
$$

This is the author's illustration, not a model from the course (Chapter 3 used the same quadratic for the same purpose). The constant $\theta$ is the checklist in one number: a firm with stable cash flows and redeployable assets has a small $\theta$; a cyclical firm with specialised assets has a large one.

**Where is the top?** Differentiate with respect to $D$ and set the slope to zero:

$$
\frac{dV_L}{dD} = t - 2\theta D = 0 \quad\Longrightarrow\quad D^{\ast} = \frac{t}{2\theta}.
$$

The second derivative is $-2\theta < 0$, so this is a maximum. At the optimum the marginal tax shield per dollar, $t$, equals the marginal distress cost per dollar, $2\theta D^{\ast}$.

**What does a mistake cost?** Substitute $\theta = t/(2D^{\ast})$ and expand:

$$
\begin{aligned}
V_L(D^{\ast}) - V_L(D) &= t(D^{\ast} - D) - \theta\big(D^{\ast 2} - D^2\big) \\
&= 2\theta D^{\ast}(D^{\ast} - D) - \theta\big(D^{\ast 2} - D^2\big) \\
&= \theta\big(2D^{\ast 2} - 2D^{\ast}D - D^{\ast 2} + D^2\big) \\
&= \theta\,(D^{\ast} - D)^2 .
\end{aligned}
$$

In the second line we replaced $t$ by $2\theta D^{\ast}$. The result is worth remembering: **the value lost by being at the wrong debt level is proportional to the square of the distance from the target**, and it is the same for an error on either side. Being 500 above the target costs exactly as much as being 500 below it. That symmetry is the reason the same theory can condemn UST for borrowing too little and Massey for borrowing too much.

Two parameter sets will be used for the rest of the chapter.

| | Sable Brands (cash cow) | Cyclo Machinery (cyclical) |
|---|---|---|
| Unlevered value $V_U$ | 3,000 | 1,800 |
| Tax rate $t$ | 38% | 35% |
| Target debt $D^{\ast}$ (author's assumption) | 2,000 | 500 |
| $\theta = t/(2D^{\ast})$ | 0.000095 | 0.00035 |
| Value at optimum | 3,380 | 1,887.5 |

All amounts are in \$ millions. Sable's target comes from $0.38/(2 \times 2000)$, Cyclo's from $0.35/(2 \times 500)$. Check Sable at the optimum: $V_L = 3000 + 0.38(2000) - 0.000095(2000)^2 = 3000 + 760 - 380 = 3380$. Check Cyclo: $1800 + 0.35(500) - 0.00035(500)^2 = 1800 + 175 - 87.5 = 1887.5$.

<!-- visual:f4-1 -->

Figure 4.1 draws both hills on one set of axes against debt. Notice three things: Sable's peak is far to the right of Cyclo's, because its distress cost curve is much flatter; each curve drops below its own peak by a distance-squared penalty, so each hill is a parabola symmetric around its own peak; and Cyclo's actual position (debt of 1,200, marked on the curve) lies well past its peak, on the downhill side, where Sable's actual position (no debt) lies far to the left of its own peak.

## 4.3 Sable Brands, part 1: what a bond buyer would want to know

The UST assignment opens with an unusual question for a stock-oriented course: *suppose you are considering purchasing UST's bonds; describe the attributes and business risks you would find of interest.* The question forces you to see the firm from the lender's side before you see it from the shareholders'.

A lender's payoff is capped. A bondholder receives interest and principal if the firm can pay, and the firm's assets if it cannot. It never shares in upside. So a bondholder's whole analysis is a downside analysis, and the course's checklist is the right organiser for it, turned into questions about *the firm's ability to meet fixed charges in bad years*:

- **How large and how stable are operating cash flows relative to interest?** A high operating margin and a stable customer base mean EBIT (earnings before interest and taxes) varies little from year to year. The measure is **interest coverage**, EBIT divided by interest expense. A firm earning 400 a year on 68 of interest has coverage of about 5.9. It can lose most of its earnings before missing a payment.
- **Does the business need heavy reinvestment?** A firm that must spend its cash flow on plant, research or market share has less left for creditors in a downturn. A high-margin brand business that grows more slowly than its sustainable growth rate (the Apex pattern above) generates cash in excess of its needs.
- **What are the assets worth if the story fails?** Brands, patents and stores can be sold; a one-product plant cannot. Redeployable assets raise recovery in default.
- **What threats could change the cash-flow picture altogether?** The course's checklist words these as industry change and technology change. The assignment asks for "business risks" and a bond buyer would look at demand trends, regulation and litigation. Beyond the course: for a firm in any heavily regulated, litigated product line (tobacco is the obvious example behind the UST case) the relevant danger is a *tail event* such as a legal judgement, a large, sudden cash outflow that normal cash-flow statistics do not predict. A bond buyer would ask how much cash such an event could cost and whether the firm could pay it from retained resources. We return to this as a limitation of every calculation below.
- **How much debt does the firm already have, and how is it structured?** At the start of the course's analysis UST borrows little; a lender buying bonds early in a leveraging programme must also ask how much *more* the firm may borrow later, because new debt competes with old debt for the same assets.

The bond buyer's view is not a detour. It is the same calculation the firm must make about itself: *the interest rate on the new debt, and therefore the cost of the recapitalization, depends on how a lender sees these attributes after the recapitalization.* That is why the assignment later asks for a credit rating and interest rate.

## 4.4 Sable Brands, part 2: why would a conservative firm borrow?

The second question: UST has a long history of conservative debt policy, so why is it considering issuing debt and repurchasing equity?

The checklist answers directly. Look at the profile of a firm with Apex's pattern.

- **Tax side.** The firm is highly profitable, so it pays a lot of tax and each dollar of interest saves \$0.38 of it. Chapter 3's formula says the shield on a perpetual debt of $D$ is worth $t\,D$.
- **Distress side.** Cash flows are stable; the firm needs little outside money; assets (brands, distribution) can be sold; customers are not afraid of its balance sheet. Every distress row of the checklist points low.
- **Why it has not borrowed already.** A profitable firm whose sustainable growth exceeds its actual growth accumulates cash. It never *needs* to issue debt, so under the pecking order of Lecture 8b it never does. The course's concluding lecture says exactly this about UST: a firm that follows the pecking order blindly and ignores the trade-off "will end up with too little leverage".

So the recapitalization is the correction of a drift, not a change of strategy. The firm moves from far below its target toward it. The reason to prefer a *repurchase* to a higher dividend, from the Apex solution, is that investors take a repurchase as a one-off and a dividend as a promise: raising the dividend with borrowed money and then cutting it when the target is reached sends a bad signal.

Now to the number the assignment asks for.

## 4.5 Sable Brands, part 3: what happens to the share price?

Question 3 asks: should UST undertake the \$1 billion recapitalization? Calculate the effect on the stock price, assuming the whole recapitalization is done at once, with a 38% tax rate, and with "all equity bought back at a price that reflects the added value of the tax shield".

### The real problem

If the firm borrows $D$ and spends it all on buying shares, no cash leaves the firm for anyone but the sellers, and the assets are unchanged. Chapter 2 showed that without taxes, the share price would not change. With corporate tax something *does* change: the government's slice of the pie shrinks. The question is how much, and who gets it.

### The calculation

Let $N_0$ be the number of shares before the recapitalization, $P_0$ the price per share, and $E_0 = N_0 P_0$ the equity value. Assume the firm has no debt, so $E_0 = V_U$. Three steps.

**Step 1: the value created.** By Chapter 3, issuing debt $D$ (permanent) raises firm value by $t\,D$. The market recognises this on the announcement, so the equity value becomes

$$
E_0 + t\,D .
$$

**Step 2: the price at which shares are bought.** The assignment's assumption (ii) says the repurchase price already includes the shield. Call that price $P_1$. Before any shares are bought there are still $N_0$ shares, so

$$
P_1 = \frac{E_0 + t\,D}{N_0} = P_0 + \frac{t\,D}{N_0}.
$$

**Step 3: complete the transaction and check it.** The firm spends $D$ at price $P_1$ and retires $D/P_1$ shares. The shares left are $N_1 = N_0 - D/P_1$. The equity left is the old equity plus the shield minus the cash paid out: $E_0 + t\,D - D$. The price after the transaction is that value divided by $N_1$. Does it equal $P_1$? Substitute:

$$
N_1 P_1 = N_0 P_1 - D = (E_0 + t\,D) - D \quad\checkmark
$$

so $E_1/N_1 = P_1$. The price after the buyback equals the buyback price: *no one gains or loses by selling or by not selling*. This is why assumption (ii) is in the assignment. The next subsection shows what goes wrong without it.

> **Key idea: the price effect of a leveraged buyback**
>
> With corporate tax rate $t$, no existing debt, permanent new debt $D$ and a repurchase at the post-announcement price, the share price rises by $t\,D/N_0$ and the percentage gain in equity value is $t\,D/E_0$. Every shareholder, tendering or not, gets the same gain per share.

> **Worked example 4.1: Sable's recapitalization**
>
> Sable has $N_0 = 100$ million shares at $P_0 = \$30$, so $E_0 = 3{,}000$ (millions of dollars), and no debt. It will borrow $D = 1{,}000$ and buy back stock. The tax rate is 38%.
>
> *Value created:* $t\,D = 0.38 \times 1000 = 380$. That is 12.67% of the original equity value, since $380/3000 = 0.12667$.
>
> *Price:* $P_1 = 30 + 380/100 = \$33.80$, a gain of \$3.80 per share.
>
> *Shares retired:* $1000/33.80 = 29.586$ million. Shares left: $N_1 = 100 - 29.586 = 70.414$ million.
>
> *Check:* equity value after is $70.414 \times 33.80 = 2{,}380 = 3000 + 380 - 1000$. Firm value is $2380 + 1000 = 3{,}380 = V_U + t\,D$. The price after the buyback is \$33.80, the price at which shares were bought.

### What goes wrong without assumption (ii)?

Suppose the firm buys back at the *old* price, \$30, before the market has recognised the tax shield. It retires $1000/30 = 33.333$ million shares and has $100 - 33.333 = 66.667$ million left. Equity value after is the same 2,380, so the price is $2380/66.667 = \$35.70$, not \$33.80. Shareholders who kept their shares earn \$5.70 per share while the ones who sold at \$30 earn nothing. The extra \$1.90 per remaining share (35.70 minus 33.80) is exactly what the sellers lost: 33.333 million shares sold \$3.80 too cheap each, which is 126.7 million, and 66.667 million remaining shares each gained \$1.90, also 126.7 million. The total gain is still 380 (the sellers just receive \$30 instead of \$33.80), but who gets it changed. For a buyback to be fair and for a single calculation to give "the" price effect, the buying price must reflect the value created.

<!-- visual:f4-2 -->

Figure 4.2 follows one shareholder's \$30 through the transaction as a waterfall: the old price, plus the tax-shield gain of \$3.80 per share, equals the new price \$33.80. The second panel shows the shares retired and left, so you can see the arithmetic of "who owns what" in the same picture. Notice that the gain appears *before* any share is bought: the market reprices on the announcement, and the buyback merely converts the news into cash.

### Honest limits of this calculation

The number 380 is the *tax* ingredient alone. It ignores the distress side of the trade-off, the risk that the added debt makes the firm worse off in a bad year, which we price in Section 4.7. It also assumes the debt is permanent and that interest is fully deductible every year, and that the market believes the firm will keep the debt (Chapter 3's discussion of what the shield is "really worth" applies). The assignment's instruction to use a single tax rate of 38% is a simplification: a firm's actual marginal rate may be lower after state, personal and loss-carry considerations.

## 4.6 Sable Brands, part 4: can it pay the interest? Pro forma and rating

Question 3b asks for a **pro forma statement** to check whether UST can make the interest payments, using a rating table (the course's Exhibit 8) to find the credit rating and interest rate, with stated assumptions.

### The idea

A pro forma statement is an income statement written *as if* the transaction had already happened. Its purpose is not accuracy to the cent but an answer to one question: **is EBIT comfortably larger than interest?** The circular part is that the interest rate depends on the rating and the rating depends on how much debt there is. In the assignment the rating exhibit breaks the circle. Since we do not have that exhibit, we use an author-created stand-in that maps leverage to rating and rate. It is a made-up table, valid only for this chapter:

| Debt to EBIT | Rating | Interest rate |
|---|---|---|
| below 1.5 | AA | 6.0% |
| 1.5 to below 3 | A | 6.8% |
| 3 to below 4.5 | BBB | 7.6% |
| 4.5 to below 6 | BB | 9.0% |
| 6 and above | B | 11.0% |

Real ratings depend on many things beyond one ratio (business risk, size, cash flow after reinvestment), and ratings can be partly self-fulfilling, because a rating sets the rate, the rate sets coverage, and coverage feeds back to the rating. A table keyed to leverage rather than coverage keeps our version free of that circle.

### The calculation

> **Worked example 4.2: Sable's pro forma statement**
>
> Sable earns EBIT of 400 a year (we assume this is steady and unchanged by the recapitalization). With \$1,000 of new debt, debt to EBIT is $1000/400 = 2.5$, which falls in the A band, so the rate is 6.8% and interest is $0.068 \times 1000 = 68$.
>
> | | Before | After |
> |---|---|---|
> | EBIT | 400 | 400 |
> | Interest | 0 | 68 |
> | Pre-tax income | 400 | 332 |
> | Tax at 38% | 152 | 126.16 |
> | Net income | 248 | 205.84 |
> | Shares (millions) | 100 | 70.414 |
> | Earnings per share | \$2.48 | \$2.923 |
> | Price | \$30.00 | \$33.80 |
> | Price to earnings | 12.10 | 11.56 |
>
> *Coverage:* $400/68 = 5.88$. EBIT would have to fall by $(400 - 68)/400 = 83\%$ before interest went unpaid. At a 40% fall to EBIT of 240 coverage is 3.53, still comfortable, and at a 50% fall it is $200/68 = 2.94$.
>
> *Where the tax saving shows up:* taxes fall from 152 to 126.16, a saving of 25.84. That equals $t \times \text{interest} = 0.38 \times 68$. Valued as a perpetuity at the borrowing rate, $25.84 / 0.068 = 380 = t\,D$, which is the value created in Worked example 4.1.
>
> *Repayment capacity:* net income of 205.84 is available each year. If all of it went to principal, \$1,000 would be repaid in $1000/205.84 = 4.9$ years. At a 50% payout it would take 9.7 years.

Notice that **earnings per share rise 17.9%** (from \$2.48 to \$2.923), more than the 12.7% rise in the share price. Chapter 2's EPS fallacy applies: EPS rises mechanically when fewer shares share a similar earnings stream, but price to earnings *falls* (from 12.10 to 11.56) because the remaining earnings are riskier. The only true gain is the tax shield. In the pro forma the real gain shows up in the total paid to investors: net income plus interest is 273.84, which is the 248 an unlevered Sable pays plus the 25.84 shield.

The assignment says "state your assumptions clearly" and the list for this example is short but essential: EBIT constant at 400; no existing debt; a perpetual debt level; the rating table above; full deductibility of interest; no change in operating cash flow from the recapitalization; no transaction costs.

### Try it yourself

The next interactive lets you vary the size of the recapitalization and see every number in Worked example 4.2 move together.

<!-- visual:i4-1 -->

Drag the debt slider and watch where the rating jumps. Between 1,000 and 1,500 the rating falls from A to BBB and the interest rate rises from 6.8% to 7.6%, so interest does not move smoothly with debt. That step is the practical content of "debt capacity": at some size the new lenders demand a higher price for *all* of the debt, not only the last dollar. The gain from the tax shield, $t\,D$, keeps rising in a straight line, but the cushion between EBIT and interest shrinks steadily.

## 4.7 Sable Brands, part 5: the distress side, and the verdict

Worked example 4.1 gave the *gross* benefit of the recapitalization, 380. The target approach says to subtract the expected cost of the distress that extra debt makes more likely. Two estimates of that cost, one blunt and one detailed, tell the same story.

### The blunt estimate: the stylised curve

Sable's parameters from Section 4.2 are $V_U = 3000$, $t = 0.38$ and $\theta = 0.000095$. The distress cost of a debt level $D$ is $\theta D^2$, and $V_L(D) = 3000 + 0.38 D - 0.000095 D^2$.

| Debt $D$ | Tax shield $0.38D$ | Distress cost $\theta D^2$ | Firm value $V_L$ | Gain over no debt |
|---|---|---|---|---|
| 0 | 0 | 0 | 3,000 | 0 |
| 1,000 | 380 | 95 | 3,285 | 285 |
| 1,500 | 570 | 213.75 | 3,356.25 | 356.25 |
| 2,000 | 760 | 380 | 3,380 | 380 |
| 3,000 | 1,140 | 855 | 3,285 | 285 |

Read this table the way a board would. The proposed \$1,000 recapitalization captures 285 of the available 380, or three quarters of the possible gain, while using half of the optimal debt. Borrowing 3,000 is exactly as bad as borrowing 1,000, by the symmetry of Section 4.2: both are 1,000 away from the target. The cost of Sable's old conservatism, sitting at zero debt, is $\theta D^{\ast 2} = 380$ against the optimum.

### The detailed estimate: how likely is distress at all?

The stylised curve charges 95 of distress cost at a debt of 1,000. Is that plausible? Treat annual EBIT as roughly normal with mean 400 and standard deviation 100 (an author's assumption standing in for the cash-flow history in the real case). Distress, in the narrow sense of EBIT below interest, requires EBIT below 68. That is $(68 - 400)/100 = -3.32$ standard deviations from the mean, which has probability about $0.00045$, or 0.05%. If distress would then cost half the firm's value, 1,500, the expected cost is

$$
0.00045 \times 1500 \approx 0.68 .
$$

That is under one million dollars against a gain of 380 million. To wipe out the gain, the probability of distress would have to be $380/1500 = 25.3\%$. So the 95 in the stylised curve is deliberately generous to the case *against* borrowing. The verdict survives the harsher assumption.

### What could invalidate the verdict

The normal distribution has thin tails. Real cash-flow shocks, a legal judgement, a ban, a collapse in demand for a single product, have fat tails: they are rare, but when they happen they are not three standard deviations; they are a different regime. For a firm in a heavily litigated or regulated business this is the main danger. The right response is not to abandon the calculation but to ask of each tail event: *how large could it be, how fast would it come, and would the firm have the cash or the borrowing room to survive it?* If one such event could cost, say, 1,500 and could occur in a single year with a probability of a few percent, expected distress cost would be tens of millions, and the optimal debt would be lower than 2,000. The target approach tells you which parameter to estimate, but does not supply it.

### The verdict, and the asymmetry that helps

Putting the pieces together:

- *Tax*: gain of 380, certain if the firm stays profitable (it does by a wide margin: EBIT would have to fall 83% to stop covering interest).
- *Distress*: small on either estimate, with fat-tail risk the one thing to check.
- *Rating*: A at 2.5 times EBIT, with coverage of 5.9.
- *Signal*: a repurchase financed by debt tells the market that management expects stable cash flows. The lecture's list of "what really happens" is about *equity issues* being bad news; the reverse transaction is not.

So a firm with Sable's profile should do the recapitalization. The course adds a useful decision-theoretic point: for a cash cow "it is never too late to lever up". If a first tranche of, say, 500 turns out to be too small, a second can follow; if the first turns out too large (a surprise in cash flow), the firm can stop. That is the opposite of the situation of the over-levered firm, to which we now turn.

> **Key idea: evaluating a leveraged recapitalization**
>
> Compare four things. (1) The tax gain, $t\,D$ for permanent debt. (2) Coverage: can EBIT, in a bad but plausible year, cover interest at the rate that the new rating implies? (3) Expected distress cost: probability times cost, including tail events. (4) What a credit committee and the stock market will think. A recapitalization is attractive when (1) clearly exceeds (3), (2) leaves room, and (4) does not introduce a surprise.

## 4.8 Cyclo Machinery, part 1: how a firm gets into trouble

The Massey assignment starts from the end of the story ("your group has been brought in to sort out the crisis") and asks you to reconstruct how it happened. Its first three questions are diagnostic: assess the product-market strategy through 1976 and compare with competitors; describe the 1976 capital structure and say whether it was a good one for Massey; and say what went wrong after 1976, how Massey and its competitors responded and what the consequences were. Questions 4 and 5 are about the cure.

This section sets up the diagnosis with Cyclo Machinery, using the course's checklist, on the understanding that the real case's facts are not part of the retained materials and are for you to fill in from the case.

### The diagnosis as a checklist

| Checklist row | Cyclo Machinery |
|---|---|
| Tax shield usable? | Only in profitable years: in a recession, EBIT does not cover interest and the shield is partly wasted (computed below) |
| Cash-flow volatility | High: a cyclical capital-goods business |
| Need for external funds | High: plants, product development, the working capital of a growing business |
| Competitive threat if pinched | High: financially stronger rivals can cut prices or take dealers |
| Customers care | High: buyers of long-lived machinery want parts and service for a decade (implicit warranty) |
| Assets hard to redeploy | High: specialised plants |
| Debt structure hard to renegotiate | Yes: many lenders, currencies and maturities |

Every distress row points the same way. The checklist target for Cyclo is *low*. Compare Sable, where every distress row pointed toward a *high* target. This is the structural difference between the two cases: the theory is the same and the inputs are opposite.

The course's fast-growth key points explain how such a firm ends up far above its target anyway. Its growth is above what retained earnings can fund, and managers are reluctant to issue equity, so each year's gap is filled with debt. No single borrowing decision looks reckless, because each is small; the course's phrase is that fast-growing firms reluctant to issue equity "end up with debt ratios greater than the target implied by the checklist". The firm does not decide to become over-levered; it *drifts* there, one incremental decision at a time. This is the pecking order at work (Chapter 5).

### The numbers

Cyclo's unlevered value is 1,800 and its tax rate is 35%. It has debt of 1,200 at 12%, so interest is $0.12 \times 1200 = 144$ a year. Its EBIT depends on the state of the economy:

| State | Probability | EBIT |
|---|---|---|
| Boom | 0.3 | 300 |
| Normal | 0.4 | 180 |
| Recession | 0.3 | 40 |

The mean is $0.3(300) + 0.4(180) + 0.3(40) = 90 + 72 + 12 = 174$. The variance is the probability-weighted squared deviation: $0.3(126)^2 + 0.4(6)^2 + 0.3(-134)^2 = 4762.8 + 14.4 + 5386.8 = 10164$, so the standard deviation is 100.8. Compare this with Sable's mean of 400 and standard deviation of 100: Cyclo's relative volatility is more than twice as high (100.8/174 = 0.58 against 100/400 = 0.25).

Coverage in the three states is $300/144 = 2.08$, $180/144 = 1.25$ and $40/144 = 0.28$. In a recession the firm earns 40 and owes 144 in interest, a cash shortfall of 104 *before any principal is repaid*.

<!-- visual:f4-3 -->

Figure 4.4 puts the three EBIT bars next to horizontal lines at the interest bill for three possible debt levels. At the actual debt (interest 144), the recession bar sits far below the line and the normal bar is only just above it. At 800 of debt (interest 72) the recession bar still falls short, by 32. At 400 of debt (interest 28) every bar clears the line. The lesson is that debt capacity for a cyclical firm is set by the *worst plausible year*, not the average.

### The tax shield is worth less than it looks

The nominal shield on 1,200 of debt is $0.35 \times 1200 = 420$. But a shield is only worth something in a year when the firm has taxable income to shelter.

> **Worked example 4.3: the effective tax shield of Cyclo**
>
> In each state, taxable income is EBIT minus interest, and the shield is the tax saved on the part of interest the firm can actually deduct. Ignoring loss carry-forwards (Chapter 3 discusses them), the deductible part is at most EBIT, so the yearly shield is $t \times \min(\text{interest}, \text{EBIT})$.
>
> Boom: $0.35 \times \min(144, 300) = 50.4$. Normal: $0.35 \times \min(144, 180) = 50.4$. Recession: $0.35 \times \min(144, 40) = 14$ (the firm pays no tax at all).
>
> Expected yearly shield: $0.3(50.4) + 0.4(50.4) + 0.3(14) = 15.12 + 20.16 + 4.2 = 39.48$.
>
> Valued as a perpetuity at 12%: $39.48/0.12 = 329$, against the nominal 420. Cyclo gets only 78% of the shield it thinks it has.
>
> With debt of 800 at 9% (interest 72): shields are 25.2, 25.2 and 14, expected 21.84, PV $21.84/0.09 = 242.7$ against nominal 280, so 86.7% is retained. With debt of 400 at 7% (interest 28): every state covers the interest, the shield is 9.8 in each state, PV $= 9.8/0.07 = 140$, and 100% is retained.

So the tax benefit *itself* shrinks as the debt grows past the capacity of EBIT, before one counts any bankruptcy cost. The stylised curve folds all this into $\theta D^2$: at Cyclo's current 1,200 it charges $0.00035 \times 1200^2 = 504$ against a nominal shield of 420, so $V_L(1200) = 1800 + 420 - 504 = 1716$, which is below the unlevered value of 1,800. At the target of 500 the value is 1,887.5. Being 700 above the target costs $0.00035 \times 700^2 = 171.5$, which is the difference $1887.5 - 1716$.

## 4.9 Debt capacity: how volatility limits borrowing

Both cases rest on an idea that the course uses without defining sharply: **debt capacity**, the amount a firm can borrow before expected distress costs outweigh the tax benefit. The lecture's industry evidence, "industries with more volatile cash flows tend to have lower leverage", is the empirical statement. This section gives it a formula.

*The following model is the author's illustration, not the course's.*

### The problem

Lenders decide how much to lend by asking how often the firm would fail to pay interest. Suppose annual EBIT is normally distributed with mean $\mu$ (mu) and standard deviation $\sigma$ (sigma), and that debt $D$ carries interest at rate $r$, so interest is $rD$. Lenders will accept a probability $\alpha$ (alpha) that EBIT falls short of interest, say 1% or 5%. The largest acceptable debt is the **debt capacity** $D_{\max}$.

### The derivation

Because $P(\text{EBIT} < rD)$ rises steadily as $D$ rises, the largest acceptable debt is the one at which the probability just equals $\alpha$: $P(\text{EBIT} < rD) = \alpha$. Standardise: $P(Z < (rD - \mu)/\sigma) = \alpha$ where $Z$ is a standard normal variable. Let $z_\alpha = \Phi^{-1}(\alpha)$ be the point below which a standard normal falls with probability $\alpha$; for $\alpha < 0.5$ it is negative ($z_{0.10} = -1.2816$, $z_{0.05} = -1.6449$, $z_{0.025} = -1.9600$, $z_{0.01} = -2.3263$). Then

$$
\frac{rD - \mu}{\sigma} = z_\alpha \quad\Longrightarrow\quad D_{\max} = \frac{\mu + z_\alpha\,\sigma}{r} = \frac{\mu - |z_\alpha|\,\sigma}{r}, \quad\text{and } D_{\max} = 0 \text{ if the numerator is negative.}
$$

Interpretation: the firm may commit interest up to "mean EBIT minus $|z_\alpha|$ standard deviations", its bad-year cash flow. Capacity falls by $|z_\alpha|/r$ for each unit of extra volatility.

> **Worked example 4.4: capacity for a cash cow and for a cyclical firm**
>
> *Cash cow:* $\mu = 400$, $\sigma = 100$, $\alpha = 1\%$, $r = 7\%$. The numerator is $400 - 2.3263(100) = 167.37$, so $D_{\max} = 167.37/0.07 = 2{,}391$. Interest at capacity is 167.4, coverage at the mean is $400/167.4 = 2.39$, and the tax shield at 38% would be $0.38 \times 2391 = 908.6$. The recapitalization of 1,000 uses about 42% of capacity. With $\sigma = 150$ the capacity falls to 729; with $\sigma = 200$ the numerator is $400 - 465.3 < 0$, so capacity is zero at the 1% standard.
>
> *Cyclical firm:* use Cyclo's scenario mean and standard deviation ($\mu = 174$, $\sigma = 100.8$) and its 12% borrowing rate. At $\alpha = 10\%$: $(174 - 1.2816 \times 100.8)/0.12 = 373$. At $\alpha = 5\%$: 68. At $\alpha = 1\%$: the numerator is negative, so zero.

Cyclo's actual debt of 1,200 exceeds even its 10% capacity of 373 more than threefold. In the normal approximation the probability that EBIT is below its interest of 144 is $\Phi((144 - 174)/100.8) = 38\%$. (The three-state table gives a probability of 30%, since only the recession state falls below 144; the normal curve is a rough fit to three points. The conclusion is the same.)

<!-- visual:i4-2 -->

The interactive lets you move $\mu$, $\sigma$, $\alpha$ and $r$. Start from the default and double $\sigma$: capacity does not halve, it vanishes. The reason is that the numerator $\mu - |z_\alpha|\sigma$ is a difference: the volatility term grows with $\sigma$ while the mean stays put, so once $|z_\alpha|\sigma$ reaches $\mu$ nothing is left. That is what makes cyclical firms so much more fragile than their average earnings suggest.

### Asset type and capacity

The lecture's second driver of distress cost is *what the assets are worth in distress*. This enters the model through $\alpha$: lenders accept a higher chance of default when recovery is high. A firm whose assets can be sold to many buyers (brands, stores) faces a more generous $\alpha$ than a firm with a single specialised plant, even at the same $\mu$ and $\sigma$. The model above does not compute that trade-off, but the course's checklist item "assets easy to redeploy" is a statement about it.

### Limits of the model

- **Normality.** Real EBIT is skewed and fat-tailed.
- **One year.** Distress is a multi-year phenomenon; a firm can survive a bad year and fail in the second.
- **Interest only.** Principal repayments and refinancing risk are ignored.
- **Fixed $r$.** In practice $r$ rises with debt (the rating steps of Section 4.6), which lowers capacity.

## 4.10 Cyclo Machinery, part 2: the options and the refinancing plan

Questions 4 and 5 ask what the options are and what plan to propose, "giving particular attention to the various interested parties: shareholders, lenders, employees, governments and management".

### The options

| Option | What it does | Main obstacle |
|---|---|---|
| Issue new equity and repay debt | Moves leverage toward target (the static trade-off prescription) | Stock price falls on the announcement; debt overhang (below) |
| Roll over with short-term debt | Buys time | The course: "temporary relief but worsens things in fine" |
| Sell assets | Raises cash without new claims | Fire-sale prices if assets are hard to redeploy and buyers are cash constrained |
| Cut investment and dividends | Retains cash | Weakens competitive position; signals trouble |
| Restructure: debt-for-equity exchange, extensions, covenant waivers | Cuts fixed charges | A complex debt structure makes it hard to get all lenders to agree |
| Support from governments, employees | Contributions in subsidies, guarantees or wage concessions | Needs a credible plan that makes each party better off |

Why does short-term debt make things worse? Short-term debt matures first, and in a downturn it must be rolled over exactly when lenders are least willing. It can also end up ranking ahead in practice: when the firm cannot repay everything, the claims that fall due soonest tend to be paid first, leaving less for the long-term lenders and for equity (Exercise 13 puts numbers on this). Each rollover raises the fixed claims the next recession must meet. It postpones the crisis and makes it larger.

### Why the textbook cure is hard: debt overhang

The static trade-off theory's prescription for an over-levered firm is simple: issue equity and pay down debt. But, as Chapter 3 showed, a firm in distress is also a firm in which shareholders and lenders disagree about whether doing so is attractive. The next example shows the mechanism with numbers.

> **Worked example 4.5: an equity issue that shareholders will not make**
>
> Cyclo's assets one year ahead are worth 2,500 (boom, probability 0.3), 1,800 (normal, 0.4) or 1,000 (recession, 0.3). The expected asset value is $0.3(2500) + 0.4(1800) + 0.3(1000) = 1770$. Treat values as already risk-adjusted so that no discounting is needed. Debt has face value 1,200. In a recession, distress destroys one quarter of asset value, 250, so lenders recover $1000 - 250 = 750$.
>
> *Debt value:* $0.3(1200) + 0.4(1200) + 0.3(750) = 360 + 480 + 225 = 1065$.
>
> *Equity value:* boom $2500 - 1200 = 1300$, normal $1800 - 1200 = 600$, recession 0. So $0.3(1300) + 0.4(600) + 0 = 390 + 240 = 630$.
>
> Firm value is $1065 + 630 = 1695$, which is 75 below the 1,770 expected asset value. That 75 is the expected distress cost, $0.3 \times 250$.
>
> *Now raise 300 of new equity and repay 300 of debt* (face value falls to 900). In a recession assets of 1,000 exceed 900, so there is no distress. Debt is worth 900 in every state. Equity is $0.3(1600) + 0.4(900) + 0.3(100) = 480 + 360 + 30 = 870$. Firm value is $900 + 870 = 1770$, up by 75.
>
> *Who gains?* The new investors paid 300 and hold equity worth a fair share of 870, so they break even. The old shareholders hold $870 - 300 = 570$ instead of 630: a **loss of 60**. The lenders received 300 in cash and hold debt worth 900, a total of 1,200 against 1,065 before: a **gain of 135**. The net is $135 - 60 = 75$, the value created.
>
> So a transaction that raises firm value by 75 *lowers* the wealth of the people who must approve it by 60. They will not do it voluntarily.

This is **debt overhang**: the benefit of removing distress risk accrues mostly to the lenders, who are paid more reliably after the transaction, while the shareholders bear the cost of putting money in. It explains the course's remark that for the over-levered firm "it can be too late to unlever".

A smaller equity issue achieves nothing. Raise only 100 (face 1,100): recession assets of 1,000 are still below 1,100, so distress remains. Debt is worth $0.7(1100) + 0.3(750) = 995$, equity $0.3(1400) + 0.4(700) = 700$, firm 1,695, unchanged. Old shareholders hold $700 - 100 = 600$, a loss of 30; lenders gain $100 + 995 - 1065 = 30$. Firm value did not change at all, and 30 simply moved from shareholders to lenders. A partial paydown that does not remove distress is a pure transfer.

### What a workable plan looks like

The overhang example also shows what a plan must do: *the lenders must be part of it*, because they are the main beneficiaries. A debt-for-equity exchange can make the gain available to everyone.

Suppose lenders convert 400 of face value (taking 1,200 to 800) in exchange for a fraction $s$ of the equity. After the exchange there is no distress: debt is worth 800, equity 970, firm value 1,770. Old shareholders need $(1-s)\,970 \ge 630$, so $s \le 35.05\%$. Lenders need $800 + 970\,s \ge 1065$, so $s \ge 27.32\%$. Any $s$ between about 27.3% and 35.1% makes everyone at least as well off as before, and the range is worth exactly the 75 of value created. Where in that range the deal lands is a matter of bargaining, and the course's reminder about *Massey's complex debt structure* shows why bargaining is hard: when there are many lenders with different priorities, every one has an incentive to hold out for a better split.

For the five parties named in the assignment, the plan must give each a reason to say yes.

| Party | What they are asked to give | What they get |
|---|---|---|
| Shareholders | A share of the firm to lenders, possible dilution | A firm that survives; their residual claim has value only if it does |
| Lenders | Lower face value or equity instead of debt | Higher recovery than liquidation, a share of future recovery |
| Employees | Wage or hours concessions | Jobs that exist only if the firm survives |
| Governments | Guarantees, subsidies, tax relief | Employment and the regional economy |
| Management | Accept changed control and accountability | A viable firm to manage |

The principle is that a restructuring is only possible if the value it saves (75 in the example, here a toy number) exceeds the sum of what each party must concede, so that all can be compensated. The real case supplies the actual size of that surplus.

## 4.11 When two theories disagree

Both assignments end where Lecture 8b ended: with a financing theory that does not describe what firms do. The course's concluding lectures bring the static trade-off theory and the pecking order theory together and note that they sometimes give opposite advice. On Massey the course is explicit: the static trade-off theory says *issue equity*, while the pecking order theory says *issue debt* (because equity issue signals overvaluation and debt is less sensitive to what insiders know). Chapter 5 develops the pecking order. Here is how to use the two theories with the two cases.

| | Static trade-off | Pecking order, used blindly |
|---|---|---|
| UST-like cash cow | Borrow, buy back stock (below target) | Never borrows: internal funds suffice, so leverage keeps falling |
| Massey-like manufacturer | Issue equity (above target) | Borrow again whenever funds are needed |

The course frames the question as prescriptive: if a firm follows the pecking order and ignores the trade-off, what does it do wrong, and can it be undone? The answers differ:

- **Cash cows end up with too little leverage.** This costs value every year (380 for Sable) but it can be fixed at any time. "Never too late to lever up."
- **Over-levered firms end up with too much leverage.** This cost can become permanent: the overhang of Worked example 4.5 stops equity from being issued, and short-term debt only delays the problem.

The asymmetry is the main practical conclusion of the two cases. When uncertain which side of the target you are on, the cheap error is to be too conservative, because the correction is available. The expensive error is irreversible. That is not a reason for every firm to borrow little (Sable's conservatism cost 380 against the optimum), but it is a reason to approach the target from below and to build slack, in cash, covenants and lender relationships, before borrowing near capacity.

## 4.12 Exercises

Amounts are in \$ millions unless stated. Sable Brands and Cyclo Machinery are the fictional firms of this chapter; the rating table is the one in Section 4.6.

1. **(Concept)** Starting from Sable's profile, say whether each change raises or lowers its checklist target debt level, and why. (a) It launches a research-heavy product line that must be funded from cash flow. (b) It has accumulated tax losses that will shelter its income for the next ten years. (c) Its customers begin to treat its products as long-lived goods needing service for years. (d) It sells off a specialised plant and moves to assets with many potential buyers.
2. **(Computation)** Sable (100 million shares at \$30, no debt, tax rate 38%) borrows \$1,500 permanently and buys back stock at the post-announcement price. Find the value created, the new price, the percentage gain in equity value, the shares retired and the shares left, and check that equity value after the buyback equals old equity plus the shield minus the cash paid out.
3. **(Computation)** In Exercise 2, suppose instead that the firm buys back at the old price of \$30 before the market recognises the shield. Find the number of shares retired, the price afterwards, how much more a shareholder who kept her shares gains than the fair gain of Exercise 2, and the total transfer from the sellers.
4. **(Computation)** Using the rating table of Section 4.6 and EBIT of 400, find the rating, interest rate, interest and coverage for debt of 500, 2,000 and 3,000, and the percentage fall in EBIT that would reduce EBIT to the interest bill for 2,000 and 3,000.
5. **(Computation)** Build the pro forma for the \$1,500 recapitalization of Exercise 2: debt-to-EBIT, rating, interest, pre-tax income, tax, net income, earnings per share, and the percentage change in EPS compared with the original \$2.48. Why is the EPS gain not a reason to prefer the larger recapitalization?
6. **(Computation and concept)** For the \$1,000 recapitalization of Worked example 4.1, suppose the firm repurchases at \$33.00, between the old price and the fair price. Find the shares retired, the price after the transaction, and the gain or loss per share for a seller and for a shareholder who keeps her shares. Compare the total gained by the second group with the total lost by the first.
7. **(Proof)** Let a firm with $N_0$ shares and equity value $E_0$ borrow $D$ permanently and repurchase shares at an arbitrary price $p$. Using that equity value after the transaction is $E_0 + t\,D - D$, prove that the share price afterwards equals $p$ only if $p = (E_0 + t\,D)/N_0$.
8. **(Derivation and application)** A firm has $V_U = 2000$, tax rate 30% and distress cost $\theta D^2$. Its checklist target is $D^{\ast} = 800$. Find $\theta$, the value gained at the optimum over no debt, and the value lost by borrowing 1,200 and by borrowing 400. Explain the equality of the two losses.
9. **(Computation)** Cyclo's EBIT is 300, 180 or 40 with probabilities 0.3, 0.4, 0.3, and its tax rate is 35%. Suppose it has debt of 1,000 at 10%. Find the interest, the coverage in each state, the cash shortfall in a recession, the shield in each state, the expected shield, its present value as a perpetuity at 10%, and the share of the nominal shield $0.35 \times 1000$ that is retained.
10. **(Application)** A firm has mean EBIT of 300 and standard deviation 80, borrows at 8%, and its lenders accept a 2.5% chance that EBIT falls below interest. Find its debt capacity. What happens to capacity if volatility doubles to 160? At what standard deviation does capacity reach zero?
11. **(Computation)** In the one-period model of Worked example 4.5, what is the smallest equity issue (used to repay debt) that removes distress in the recession state? For that issue find the change in wealth of the old shareholders and of the lenders.
12. **(Application)** In the same model, lenders convert 400 of face value into a fraction $s$ of equity, leaving 800 of debt. Find the range of $s$ that leaves both old shareholders and lenders at least as well off as before. Show that the width of the range, in money, equals the value created. Find each party's gain if $s = 30\%$.
13. **(Application)** In Worked example 4.5, suppose Cyclo raises 150 of new senior short-term debt that must be repaid before the existing 1,200 of long-term debt, and spends the money on operating costs (wages and suppliers) that keep the business running, so that asset values and the distress cost are unchanged and no cash reaches the existing lenders. Find the value of the long-term debt now, the loss to the existing lenders, and explain why this makes the next round of borrowing more expensive.
14. **(Application)** (Adapted from the practice midterm.) A profitable firm has a net margin of 15%, sustainable growth of 13.5%, actual growth of 12%, and a debt-to-equity ratio below 1%. Management says it keeps debt low on purpose. Use the checklist to say whether the firm should borrow, what it should do with the proceeds and why, and which two changes to the facts would reverse your answer.

### Solutions

> **Solution 4.1**
>
> (a) *Lower.* A firm that must fund research from internal cash flow needs external funds if cash flow falls; the checklist treats "need for external funds for investment" as a distress cost driver, and cutting research under pressure is a cost of distress.
>
> (b) *Lower.* The tax shield is only valuable if the firm would otherwise pay tax. Losses already shelter income, so extra interest deductions save little tax now (Chapter 3 on loss carry-forwards). The benefit side shrinks while the cost side is unchanged.
>
> (c) *Lower.* Customers who care about the firm's survival raise the cost of distress: the lecture's example is implicit warranties and specific investments.
>
> (d) *Higher.* Redeployable assets raise recovery in distress and so lower its cost, which moves the optimum up.

> **Solution 4.2**
>
> Value created: $0.38 \times 1500 = 570$. Price: $30 + 570/100 = \$35.70$. Percentage gain in equity value: $570/3000 = 19\%$ (and $35.70/30 = 1.19$).
>
> Shares retired: $1500/35.70 = 42.017$ million. Shares left: $100 - 42.017 = 57.983$ million.
>
> Check: $57.983 \times 35.70 = 2{,}070$, and $3000 + 570 - 1500 = 2070$. The price after, $2070/57.983 = 35.70$, equals the buyback price.

> **Solution 4.3**
>
> Shares retired at \$30: $1500/30 = 50$ million, so 50 million remain. Equity value after is 2,070, so the price is $2070/50 = \$41.40$.
>
> The fair price is \$35.70, so a shareholder who kept her shares gains $41.40 - 35.70 = \$5.70$ more per share than in Exercise 2. Sellers received \$30 for shares worth \$35.70 after the news: each lost \$5.70. Total transfer: $50 \times 5.70 = 285$ from the 50 million shares sold to the 50 million shares retained. The total created is still 570 ($50 \times 11.40 = 570$ for the stayers, who gain $41.40 - 30$ each).

> **Solution 4.4**
>
> Debt of 500: debt-to-EBIT 1.25, below 1.5, so AA at 6.0%. Interest $0.06 \times 500 = 30$, coverage $400/30 = 13.33$.
>
> Debt of 2,000: ratio 5.0, so BB at 9.0%. Interest $0.09 \times 2000 = 180$, coverage $400/180 = 2.22$. EBIT can fall $(400 - 180)/400 = 55\%$ before it equals interest.
>
> Debt of 3,000: ratio 7.5, so B at 11.0%. Interest $0.11 \times 3000 = 330$, coverage $400/330 = 1.21$. EBIT can fall only $(400 - 330)/400 = 17.5\%$.
>
> Note that interest at 2,000 (180) is not 2 times the interest at 1,000 (68): the rate rose from 6.8% to 9.0%, so interest is 2.65 times as large. The rating step magnifies the cost of borrowing.

> **Solution 4.5**
>
> Debt-to-EBIT: $1500/400 = 3.75$, in the 3 to 4.5 band, so BBB at 7.6%. Interest: $0.076 \times 1500 = 114$. Pre-tax income: $400 - 114 = 286$. Tax: $0.38 \times 286 = 108.68$. Net income: $286 - 108.68 = 177.32$. Shares left: 57.983 million (Exercise 2). EPS: $177.32/57.983 = \$3.058$. Change against \$2.48: $3.058/2.48 - 1 = 23.3\%$. Coverage: $400/114 = 3.51$.
>
> EPS rises more than for the \$1,000 plan (17.9%), but EPS is not value. The price gain per share is \$5.70 for the \$1,500 plan against \$3.80 for the \$1,000 plan, which is the gross tax gain only. Section 4.7's table shows the net gain is *larger* for 1,500 (356.25 against 285) in the stylised model, but the margin of safety is thinner (coverage 3.5 against 5.9 and the rating one step lower), and EPS does not measure the extra risk, which is borne by the shareholders. The decision should rest on the tax gain net of expected distress cost, not on EPS.

> **Solution 4.6**
>
> Shares retired: $1000/33 = 30.303$ million. Shares left: $100 - 30.303 = 69.697$ million. Equity value after: 2,380. Price after: $2380/69.697 = \$34.15$.
>
> A seller received \$33.00 for a share worth \$33.80 on the fair calculation: a loss of \$0.80. A shareholder who keeps her shares holds a share worth \$34.15, a gain of \$0.35 over \$33.80. Totals: sellers lose $30.303 \times 0.80 = 24.24$; the others gain $69.697 \times 0.348 \approx 24.2$. The transfer between the two groups is the same amount, so an unfair buyback price only redistributes; it does not create or destroy value.

> **Solution 4.7**
>
> After the transaction there are $N_0 - D/p$ shares and equity is worth $E_0 + t\,D - D$, so the price is $(E_0 + t\,D - D)/(N_0 - D/p)$.
>
> Set it equal to $p$ and multiply both sides by $N_0 - D/p$: $E_0 + t\,D - D = p\,N_0 - p\,(D/p) = p\,N_0 - D$.
>
> The $-D$ on both sides cancels, leaving $E_0 + t\,D = p\,N_0$, that is $p = (E_0 + t\,D)/N_0$. ∎
>
> So only the buyback at the price that already reflects the shield leaves sellers and stayers equally well off. At any other price one group gains at the other's expense (Exercises 3 and 6). Check: for Worked example 4.1, $(3000 + 380)/100 = 33.80$.

> **Solution 4.8**
>
> The slope of $V_L = V_U + 0.30\,D - \theta D^2$ is $0.30 - 2\theta D$, zero at $D^{\ast} = 0.30/(2\theta)$. With $D^{\ast} = 800$: $\theta = 0.30/1600 = 0.0001875$. The second derivative $-2\theta < 0$ confirms a maximum.
>
> Gain at the optimum over no debt: $0.30(800) - 0.0001875(800)^2 = 240 - 120 = 120$.
>
> Loss by borrowing 1,200: $\theta(D^{\ast} - D)^2 = 0.0001875 \times 400^2 = 30$. Check directly: $V_L(1200) = 2000 + 360 - 0.0001875(1{,}440{,}000) = 2000 + 360 - 270 = 2090$; $V_L(800) = 2120$; difference 30. Loss by borrowing 400: $0.0001875 \times (-400)^2 = 30$.
>
> The two losses are equal because the loss formula depends on the *square* of the distance from the target; 1,200 and 400 are each 400 away.

> **Solution 4.9**
>
> Interest: $0.10 \times 1000 = 100$. Coverage: boom $300/100 = 3$, normal $180/100 = 1.8$, recession $40/100 = 0.4$. Recession shortfall: $100 - 40 = 60$.
>
> Shield by state: $0.35 \times \min(100, \text{EBIT})$ gives $35$, $35$ and $14$. Expected: $0.7(35) + 0.3(14) = 24.5 + 4.2 = 28.7$. PV at 10%: $28.7/0.10 = 287$. Nominal: $0.35 \times 1000 = 350$. Share retained: $287/350 = 82\%$.
>
> Compare Worked example 4.3: 78% at 1,200 and 86.7% at 800. The retained share falls steadily as debt rises.

> **Solution 4.10**
>
> For $\alpha = 2.5\%$, $z_\alpha = -1.9600$. Numerator: $300 - 1.96(80) = 300 - 156.8 = 143.2$. Capacity: $143.2/0.08 = 1{,}790$.
>
> With $\sigma = 160$: $300 - 1.96(160) = 300 - 313.6 = -13.6 < 0$, so capacity is zero. Doubling volatility removes *all* of the capacity, not half of it.
>
> Capacity reaches zero when $\mu = |z_\alpha|\sigma$, that is $\sigma = 300/1.96 = 153.06$. At that point the lenders' bad-year cash flow (mean minus 1.96 standard deviations) is zero.

> **Solution 4.11**
>
> Distress occurs in the recession state if face value exceeds assets of 1,000. So the face value must fall to 1,000, an equity issue of $1200 - 1000 = 200$. At face 1,000, debt is worth 1,000 in every state (in the recession state assets exactly equal the face value). Equity: boom $2500 - 1000 = 1500$, normal $1800 - 1000 = 800$, recession 0, so equity is $0.3(1500) + 0.4(800) = 450 + 320 = 770$. Firm value $1000 + 770 = 1770$, up 75 from 1,695.
>
> Old shareholders hold $770 - 200 = 570$ against 630 before, so lose 60. Lenders receive 200 and hold debt worth 1,000, a total of 1,200 against 1,065, so gain 135. Net 75. The result is the same as for the 300 issue of the text, and it would be the same for any larger issue: once distress is gone the debt is riskless, firm value stays 1,770, new investors break even, the old shareholders keep 570 and the lenders keep their gain of 135. A bigger issue only gives the new investors a larger fraction of the equity; the old shareholders' stake stays worth 570.

> **Solution 4.12**
>
> After the exchange, face value is 800, which is below the recession asset value of 1,000, so there is no distress: debt is worth 800 and equity is $0.3(1700) + 0.4(1000) + 0.3(200) = 510 + 400 + 60 = 970$ (firm 1,770).
>
> Old shareholders keep $1 - s$ of the equity and need $(1-s)\,970 \ge 630$, so $s \le 1 - 630/970 = 0.3505$. Lenders hold 800 of debt plus $s$ of the equity and need $800 + 970\,s \ge 1065$, so $s \ge 265/970 = 0.2732$.
>
> Range: from 27.32% to 35.05%. Width in money: $(0.3505 - 0.2732) \times 970 = 75$, the value created.
>
> At $s = 30\%$: lenders hold $0.30 \times 970 = 291$ of equity, total $800 + 291 = 1091$, a gain of $26$ over 1,065. Old shareholders hold $0.70 \times 970 = 679$, a gain of $49$ over 630. Total $26 + 49 = 75$. At $s = 35\%$ lenders would take almost all the surplus; at $s = 27.3\%$ shareholders would. Bargaining decides which.

> **Solution 4.13**
>
> In a recession the firm has 750 to distribute after distress costs. The new senior lender takes 150 first, leaving 600 for the 1,200 of long-term debt. In the boom and normal states the long-term debt is paid in full.
>
> Value of the long-term debt: $0.7(1200) + 0.3(600) = 840 + 180 = 1020$. Before: 1,065. Loss: 45, which is $0.3 \times 150$.
>
> The new lender is repaid in full in every state (and so is willing to lend 150 at no interest in this no-discounting model). The 150 is spent, so the existing lenders receive nothing, yet their expected recovery falls by 45; shareholders lose the other 105 ($0.7 \times 150$, paid in the boom and normal states). The 45 is a pure dilution of the existing lenders by a creditor who ranks ahead of them. Lenders anticipate such moves: in future they will charge a higher rate, demand security or covenants, or refuse to roll over. Short-term senior debt also leaves equity with nothing in a recession, so shareholders have an even stronger reason to avoid putting more money in. The relief is real this year but each rollover raises the next year's fixed claims and lowers what others can recover, which is why the course says it "worsens things in fine".

> **Solution 4.14**
>
> *Tax side:* a 15% net margin means large taxable profit, so interest would save tax. *Distress side:* the firm grows more slowly than its sustainable growth rate (12% against 13.5%), so retained earnings more than fund investment and it needs no external capital; its debt is near zero and it has cash. These point to low expected distress costs. The one item that stays on the list is a competitive threat if the firm is ever pinched for cash.
>
> *Recommendation:* raise debt and use it to repurchase shares. A repurchase is preferred to a higher dividend because it is tax efficient and because investors treat it as a one-time event, while a dividend raised now and cut when the target is reached would be read as bad news.
>
> *What would reverse the answer:* (1) The business becomes riskier, so cash-flow volatility rises and the firm has heavy capital expenditure to fund. (2) Growth rises above the sustainable rate, perhaps through research spending or acquisitions, so retained earnings no longer cover investment and the firm would need external funds, which debt already issued would make expensive. In either case the course's solution concludes the firm should hold little debt, because equity issues and dividend cuts would send negative signals.

## 4.13 Summary

The target capital structure approach is a procedure: start from M-M, add the tax shield and expected distress costs, and compare the firm's actual debt with the point where the two balance. The checklist of Lecture 8b makes it usable. A firm that pays tax and has stable cash flows, little need for outside money and redeployable assets should hold a lot of debt; a firm with volatile cash flows, heavy investment needs, specialised assets or a hard-to-renegotiate debt structure should hold little.

Two cases show the theory working in both directions. On UST, an all-equity, high-margin cash cow, the checklist says to borrow: a \$1 billion leveraged buyback with a 38% tax rate creates $t\,D$ of value, raises the price by $t\,D/N_0$ when shares are bought at the post-announcement price, and can be tested with a pro forma statement that checks interest coverage and a rating. On Massey-Ferguson, a cyclical, over-levered firm, the same checklist says to hold little debt; debt is above target because growth outran internal funds, the effective tax shield is smaller than the nominal one, and the textbook cure of an equity issue runs into debt overhang, so a workable plan must bring the lenders in.

> **Key ideas to remember**
>
> - $V_L(D) = V_U + t\,D - \text{PV(expected distress costs)}$; target debt is where marginal shield equals marginal distress cost.
> - In the quadratic illustration the cost of missing the target is $\theta(D^{\ast} - D)^2$, equal on both sides.
> - A leveraged buyback at the fair post-announcement price raises the price by $t\,D/N_0$ and treats sellers and stayers equally.
> - EPS can rise while value does not; judge a recapitalization by the shield net of expected distress cost and by coverage in a bad year.
> - Debt capacity falls with volatility: $D_{\max} = (\mu - |z_\alpha|\sigma)/r$ in the normal illustration.
> - Tax shields are worth less when EBIT may not cover interest.
> - For the over-levered firm, equity issue helps lenders more than shareholders, so recovery needs lenders at the table. It is never too late to lever up, but it can be too late to unlever.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003, Dirk Jenter and Katharina Lewellen: course home page, [https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).
- 15.402 Assignment 3, "Debt Policy at UST Inc.": the questions on the bond buyer's view, the reasons for a recapitalization, the price effect at a 38% tax rate with repurchase at a price reflecting the shield, and the pro forma statement with a credit rating. The case text and exhibits (Mark Mitchell, Harvard Business School Case 9-200-069) were not part of the retained materials.
- 15.402 Assignment 4, "Massey-Ferguson, 1980": the questions on product-market strategy, the 1976 capital structure, what went wrong, the alternatives and the refinancing plan. The case text and exhibits (Baldwin, Mason and Hughes, Harvard Business School) were not part of the retained materials.
- 15.402 Lecture 8b, "Capital Structure: Informational and Dynamic Considerations" (Katharina Lewellen, March 5, 2003): the target capital structure approach and its implications, and the evidence on equity issue announcements and the pecking order.
- 15.402 lecture notes LN05, "Capital Structure 2" (Dirk Jenter): the tax shield, the leveraged recapitalization, expected distress costs, the drivers of distress costs and the target-setting checklist; the industry debt-ratio table and the key points on growth and deviations from target.
- 15.402 practice midterm solutions (David Scharfstein, used with permission): the Apex capital-structure analysis, adapted in Exercise 14.
- 15.402 wrap-up lectures on capital structure: the two theories applied to Massey-Ferguson and the prescriptive asymmetry between UST and Massey.
- Sable Brands and Cyclo Machinery, the rating table, the stylised quadratic cost curve, the normal-model debt-capacity formula and the one-period overhang model are the author's illustrations (labelled "Beyond the course" where they extend the lectures). Exercises 1 to 13 are original; Exercise 14 is adapted from the practice midterm.
- Supplementary (beyond the course): Stewart C. Myers, "The Capital Structure Puzzle", *Journal of Finance* 39 (1984); Stewart C. Myers, "Determinants of Corporate Borrowing", *Journal of Financial Economics* 5 (1977), on debt overhang.
