## 5.1 A theory that predicts the wrong reaction

Chapters 2 to 4 built a respectable theory of how much a firm should borrow. Debt shields income from corporate tax, so borrow. Debt also raises the chance and the cost of financial distress, so not too much. Weigh the two and each firm has a target debt ratio, higher for a stable cash cow and lower for a cyclical manufacturer. Lecture 8 of MIT 15.402 (Finance Theory II, taught by Dirk Jenter) starts by asking what this target view *predicts about behaviour*, and then checks the prediction against the facts.

The target view says three things. A firm whose leverage has drifted above its target should issue equity to get back. A firm whose leverage has drifted below the target should buy back stock or pay dividends. And since these are routine corrections, the stock market should react neutrally, or even positively, when a firm announces a securities issue.

Reality disagrees on all three counts. On average, stock prices drop when firms announce equity issues. Companies are reluctant to issue equity at all, and they seem to finance investment in a fixed order: first with internally generated funds, then with debt, and only finally with equity. This ranking is called the **pecking order**. The willingness to issue equity also moves with the calendar: firms issue a lot in some years and almost none in others. The lecture's verdict is short: "something is missing" from the target-leverage view.

The Modigliani-Miller (MM) benchmark of Chapter 2 gives a precise hint about what is missing. In MM's world, existing shareholders (represented by their managers) and new shareholders agree on how big the pie is, so selling a claim on the pie at its fair price is a zero-NPV transaction. The lecture lists three ways this agreement could fail: markets might be inefficient, managers might be irrational, or managers might simply know more than investors. This chapter develops the third, the most fruitful, and then a fourth ingredient that is also missing from MM: managers who do not always act in the interest of the people who own the firm.

The chapter has two halves.

- **Information** (Sections 5.2 to 5.7): why a manager who knows more than the market issues equity reluctantly, why the market reads an issue as bad news, why good projects can be abandoned, and what the pecking order says about leverage.
- **Incentives** (Sections 5.8 to 5.9): what happens when managers pursue their own goals, why a cash-rich firm with few good projects is dangerous, and why debt can be a discipline as well as a risk.

Section 5.10 then uses the tools on the MCI Communications (1983) assignment, and Section 5.11 has the exercises. Throughout, amounts are in millions of dollars unless said otherwise.

> **Key idea: what the target view gets wrong**
>
> If financing were just a choice of a target ratio, issuing equity would be a neutral rebalancing and the stock price would not fall. Because prices do fall and firms do rank their funding sources, financing choices must carry *information* or must be shaped by *incentives*. The rest of the chapter makes each of these ideas precise.

## 5.2 Managers who know more than the market

### The real problem: a price that is right on average and wrong for you

Suppose you run a firm and you privately know it is worth more than outsiders believe. You need money. If you sell new shares, you sell them at the price outsiders believe, which is too low from your point of view. Every new share handed over for that price carries a gift to the buyers, paid by your existing shareholders. Now suppose instead you know the firm is worth *less* than outsiders believe. Selling shares at the generous price is a bargain, and you would like to sell a lot.

Outsiders can think this through. They know that managers who think their stock is cheap will avoid issuing it, and managers who think it is dear will rush to. The act of issuing is therefore itself evidence. The lecture calls this the **lemons problem**, after Akerlof's market for used cars.

> **Analogy and where it breaks.** In the used-car market, a seller who knows her car is a lemon is happy to sell at the average price, and one who knows hers is excellent is not. Buyers anticipate this and discount every car. Equity issuance works the same way: a firm that issues is likelier to be one that thinks its shares are expensive. The analogy fails in two places. A firm that issues equity is usually also *investing*, so it may have a real reason beyond selling overvalued paper; and a car seller sells the car, while a firm only sells *part* of itself and its current owners keep the rest, so they suffer the discount on what they keep.

### The XYZ example: setting

The lecture builds the idea in a small numerical example. Set aside taxes and financial distress. XYZ is a firm whose *assets in place* (the business it already owns, before any new project) are worth one of two values, each with probability one half:

| State | Value of assets in place | Probability |
|---|---|---|
| Good | 150 | 0.5 |
| Bad | 50 | 0.5 |

Outside investors cannot tell the states apart, so they value the existing business at the expected value, $\bar A = 0.5\cdot 150 + 0.5\cdot 50 = 100$. The managers of XYZ, however, know which state they are in. Throughout the analysis we assume managers act in the interest of their *existing* shareholders, the owners before any new shares are sold. (Section 5.8 drops this assumption.)

XYZ also has a new investment project with these features:

- the discount rate is 10%;
- the outlay (the cost today) is $I = 12$;
- the payoff next year is a safe 22.

The present value of the payoff is $\text{PV} = 22/1.1 = 20$, so the net present value is

$$
\text{NPV} = -I + \text{PV} = -12 + 20 = 8 .
$$

A positive NPV says: undertake the project. The question the lecture asks is whether that answer survives when XYZ needs *outside* money.

### Case 1: managers know as much as investors

First the benchmark. If XYZ has 12 in cash, it simply invests, and existing shareholders capture the full NPV of 8.

If XYZ has no cash but can issue 12 of equity, the arithmetic is as follows. Once the project is funded, everyone values the firm at the old business plus the project, $100 + 20 = 120$. The new investors must receive shares worth 12 in exchange for their 12, and the firm is worth 120 after the issue, so they get a fraction $s$ with $s \cdot 120 = 12$, that is $s = 10\%$. Existing shareholders keep 90%, worth $0.9 \times 120 = 108$. Had the firm not invested at all, their stake would be worth 100. They gain $108 - 100 = 8$, again the full NPV.

With no information gap, managers are indifferent between internal and external financing. This is the MM message, and it is the benchmark that Case 2 will break.

### Case 2: managers know more than investors

Now let the true state be good. The managers know the business is worth 150, while the market still thinks 100. The market will price new shares using its own view of the post-issue value, 120, so the fraction sold is still $s = 12/120 = 10\%$. But the shares are really worth a share of the *true* post-issue value $150 + 20 = 170$.

- *Internal financing.* As before, the existing shareholders gain the full 8.
- *Equity financing.* Existing shareholders keep 90% of the true value: $0.9 \times 170 = 153$. Had they not invested, their stake would have been worth 150. They gain only $153 - 150 = 3$.

Where did the other 5 go? The new investors paid 12 for shares truly worth $0.1 \times 170 = 17$. That is a 5 transfer from old to new shareholders. So the gain from the project is reduced by the transfer:

$$
\text{gain to existing shareholders} = \underbrace{8}_{\text{NPV}} - \underbrace{5}_{\text{underpricing}} = 3 .
$$

The firm still wants to invest, but equity issuance has a cost. If the financing were internal it would not. Hence the lecture's conclusion: when equity is undervalued, managers prefer internal financing to selling shares.

### Debt does not have the problem

Suppose XYZ borrows 12 instead, and promises to repay $1.1 \times 12 = 13.2$ next year. The project pays a safe 22, so the debt is safe. The payoff left over for shareholders next year is $22 - 13.2 = 8.8$, worth $8.8/1.1 = 8$ today. Existing shareholders therefore hold the old business, which the managers know is worth 150, plus the full NPV:

$$
150 + \frac{22 - 13.2}{1.1} = 150 + 8 = 158 .
$$

This is exactly what internal financing gives (150 plus 8). Lenders of a safe promise are paid the same whatever XYZ's true state is, so their valuation does not depend on the managers' private information and nobody is cheated. The lecture's summary: when equity is undervalued, managers prefer debt to equity.

> **Worked example 5.1: the same project under three financing routes**
>
> Take the true state to be good (assets in place worth 150) and the project of Section 5.2 (outlay 12, safe payoff 22, discount rate 10%).
>
> Internal funds: shareholders hold $150 + 8 = 158$.
>
> Safe debt: shareholders hold $150 + (22 - 13.2)/1.1 = 158$.
>
> Equity at the market's price: the market values the post-issue firm at 120, so $s = 12/120 = 0.10$, and existing shareholders hold $(1 - 0.10)(150 + 20) = 153$.
>
> Sanity check on the transfer: $158 - 153 = 5$, which equals $s \times (170 - 120) = 0.1 \times 50 = 5$, the fraction sold times the gap between what the shares are truly worth (170) and what the market believes (120).
>
> Now check the bad state (assets 50). Equity would give $0.9 \times (50 + 20) = 63$, against 58 from internal funds ($50 + 8$): the bad firm *gains* 5 by selling shares at 120 when they are really worth 70. The good firm loses 5, the bad firm gains 5, and the market, which sees only a firm issuing equity, is paying the average.

The figure below lays out the three routes side by side, for the good state, and shows the 5 that is lost.

<!-- visual:f5-1 -->

Look at the three bars on the left. Internal funds and safe debt give the same 158. Equity gives 153, and the gap between them is the underpricing. The shaded part of the equity bar shows where the NPV of 8 goes: 3 stays with existing owners, 5 moves to the new investors.

### The general formula

Let us write down the pattern behind the numbers, because it is used in the rest of the chapter. Let $A$ be the true value of assets in place, $\bar A$ the market's belief, $\text{PV}$ the present value of the project's payoff, and $I$ its outlay. The firm needs $I$ from outside and the market values the post-issue firm at $\bar A + \text{PV}$.

1. The fraction sold is $s = I/(\bar A + \text{PV})$, because new investors pay $I$ for a fraction of a firm that the market values at $\bar A + \text{PV}$.
2. Existing shareholders keep $(1 - s)(A + \text{PV})$, and if they did not invest they would hold $A$. Their gain from issuing is therefore $G = (1 - s)(A + \text{PV}) - A = \text{PV} - s(A + \text{PV})$.
3. Because $I = s(\bar A + \text{PV})$, we can write $\text{PV} - s(A + \text{PV}) = (\text{PV} - I) + I - s(A + \text{PV})$, and $I - s(A + \text{PV}) = s(\bar A + \text{PV}) - s(A + \text{PV}) = -s(A - \bar A)$.

Combining,

$$
G = \underbrace{\text{PV} - I}_{\text{NPV}} \;-\; \underbrace{s\,(A - \bar A)}_{\text{underpricing cost } U} .
$$

The symbols: $G$ is the gain of existing shareholders from the project financed by equity; $s$ is the fraction of the firm sold; and $A - \bar A$ is how much the market *undervalues* the firm. The formula says the gain from the project equals its NPV minus a transfer proportional to the undervaluation. Check with the numbers: $A - \bar A = 150 - 100 = 50$, $s = 0.1$, $U = 5$, $G = 8 - 5 = 3$. The bad firm has $A - \bar A = -50$, so its "cost" is $-5$: a subsidy.

> **Key idea: undervalued firms pay, overvalued firms are paid**
>
> Issuing equity at the market's price costs the existing shareholders $s(A - \bar A)$. It is a cost for a firm whose managers think the shares are worth more than the market does, and a benefit for a firm whose managers think they are worth less. Only a firm with $A = \bar A$ is indifferent.

## 5.3 What the market infers, and what the data show

The managers of the good firm sometimes decline to issue, so the market has something to learn from the decision. We now follow that chain of reasoning.

### The chain of inference

The lecture states the chain as four steps: managers prefer to issue equity when it is overvalued; thus an equity issue signals that equity is overvalued; thus the price declines at an equity issue announcement; consequently managers avoid issuing equity, and in some cases forgo positive-NPV projects rather than issue.

The example makes the chain concrete. If your assets are worth 150, you will not want to issue equity if you have an alternative (cash or safe debt). If you do issue, investors know your assets must be worth 50. The stock price will fall on announcement. By how much? The lecture works it out for a case where the firm has no cash and cannot issue debt, so that the only way to invest is to issue equity. For the moment we take the outlay to be $I = 18$ rather than 12 (Section 5.4 explains why the outlay matters). In that case a good firm refuses to issue (Section 5.4 shows why), so only a bad firm issues. Once the issue is announced the market infers that assets are worth 50, and the firm's market value becomes $50 + 20 = 70$, against the market's earlier expectation of 100.

$$
\frac{70}{100} - 1 = -30\% .
$$

The lecture's slide states the new market value, 70, against the earlier 100. (A stricter comparison would count the project in the earlier value too, 120 against 70, a fall of about 42%. The lecture does not do that, and we keep its convention.)

Both figures are far larger than real announcement effects, and it is worth being explicit about why. The two-state example is deliberately extreme: in it, an issuer reveals its type completely. In practice, firms have many reasons to issue (they may be forced to, they may be short of cash for ordinary reasons) and outsiders can only partly guess which. The model predicts the *sign* of the reaction correctly when the good type stays out, and explains why the *magnitude* depends on how much the market suspects. One caution: if the outlay is small enough that both types issue (Section 5.4 finds the cutoff), the announcement reveals nothing about the type and the price does not fall for informational reasons. The negative reaction comes from the types that are driven out of the market; the more good types are deterred, the stronger the bad news.

### The evidence

The lecture reports evidence on announcement effects: how stock prices react on the days around an announcement of a security issue.

| Announcement | Average stock price reaction |
|---|---|
| Straight debt | little or no effect |
| Convertible debt | about minus 2% (the lecture notes this is 9% of proceeds) |
| Equity | about minus 3% (the lecture notes this is 25% of proceeds) |
| Stock repurchases | strongly positive |

Two comments on the table.

- The ordering matters more than the exact numbers: the more a security's value depends on the firm's private information, the worse the news. Convertible debt, which is a mixture of debt and equity, sits between them. This ordering is exactly what the lemons argument predicts. The slides give the loss in terms of "proceeds" in brackets; our reading is that it measures the price loss relative to the amount raised, but the slides do not spell this out, so we do not build on it.
- The lecture's two sets of slides disagree about repurchases. One set (the slide on announcement effects) shows an increase of 13%, the other (the empirical summary) says 4%. They also list an increase of about 2% for bank loans, which the lecturer marks with a "huh?", a reminder that the theory does not explain everything. We conclude only that repurchases are good news, and we do not rely on a specific size.

The lecture also shows a chart of average cumulative excess returns from 10 days before to 10 days after the announcement for 531 common stock offerings (Asquith and Mullins, 1986). The chart's data points do not survive text extraction, so we rely on the lecture's stated average of about minus 3%.

> **Key idea: financial policy conveys information**
>
> If managers know more than investors, then what a firm does with its financing carries a message. Issuing risky securities says "we think these are not undervalued"; repurchasing says the opposite. Stock prices move when the message is received. The lecture generalises: dividends, issues and other financial policy changes all convey information, a theme Chapter 7 returns to.

## 5.4 Underinvestment: good projects that die for lack of the right financing

The most striking consequence of the lemons problem is that a firm may refuse a project with positive NPV.

### The real problem

In MM's world, investment and financing are separate decisions: you choose the project by its NPV and then raise money in whatever way is convenient. The XYZ example shows this is false once managers have private information, because the *value of a project to the existing shareholders depends on how it is financed*. We saw this already: the same project, with the same NPV of 8, is worth 8 to the good firm financed internally or with safe debt, and only 3 if financed with equity.

### The example with a bigger outlay

Keep XYZ and the safe payoff of 22 (so $\text{PV} = 20$), but raise the outlay to $I = 18$. The NPV is

$$
\text{NPV} = -18 + \frac{22}{1.1} = -18 + 20 = 2 > 0 .
$$

If XYZ had the cash, it would invest. Suppose, though, that it has none and can only issue equity.

1. The market values the post-issue firm at $\bar A + \text{PV} = 100 + 20 = 120$.
2. To raise 18 the firm must sell the fraction $s = 18/120 = 15\%$ (after the issue).
3. In the good state, existing shareholders keep $0.85 \times (150 + 20) = 144.5$.
4. If they do not invest, they keep 150. They lose $150 - 144.5 = 5.5$.

The lecture's second way to see it: the loss from underpricing is $15\% \times (170 - 120) = 7.5$, and that exceeds the project's value, 2. By our formula, $G = \text{NPV} - U = 2 - 7.5 = -5.5$. The good firm will not issue equity to fund this project, even though the project is worth doing.

### How large can a project be before the good firm refuses?

The lecture shows one outlay (12: invest, 18: do not). We can find exactly where the switch happens, using the formula of Section 5.2. This derivation goes beyond the lecture slides: it is the author's extension of the same example.

The good firm issues equity when $G \ge 0$. With $s = I/(\bar A + \text{PV})$ and $G = \text{PV} - s(A_g + \text{PV})$, where $A_g = 150$ is the good-state value,

$$
\text{PV} \ge \frac{I}{\bar A + \text{PV}}\,(A_g + \text{PV})
\quad\Longleftrightarrow\quad
I \le I^{\ast} = \frac{\text{PV}\,(\bar A + \text{PV})}{A_g + \text{PV}} .
$$

Here $I^\ast$ ("I star") is the largest outlay the good firm will finance by selling shares at the pooled price. For XYZ,

$$
I^{\ast} = \frac{20 \times 120}{170} = 14.12 .
$$

Because $\bar A < A_g$, the ratio $(\bar A + \text{PV})/(A_g + \text{PV})$ is below 1, so $I^\ast$ is always below $\text{PV}$. Between $I^\ast$ and $\text{PV}$, the project has positive NPV and is nevertheless abandoned. For XYZ that is the interval from 14.12 to 20.

> **Worked example 5.2: scanning the outlay**
>
> For each outlay $I$, take $s = I/120$ and the good firm's gain $G = (20 - I) - s \times 50$.
>
> | Outlay $I$ | NPV | Fraction sold $s$ | Underpricing cost | Gain $G$ | Good firm issues? |
> |---|---|---|---|---|---|
> | 8 | 12 | 6.67% | 3.33 | 8.67 | yes |
> | 12 | 8 | 10.00% | 5.00 | 3.00 | yes |
> | 14 | 6 | 11.67% | 5.83 | 0.17 | yes |
> | 16 | 4 | 13.33% | 6.67 | minus 2.67 | no |
> | 18 | 2 | 15.00% | 7.50 | minus 5.50 | no |
> | 20 | 0 | 16.67% | 8.33 | minus 8.33 | no |
>
> The sign changes between 14 and 16, at $I^\ast = 14.12$. Check at the boundary: $s = 14.1176/120 = 0.11765$, $U = 0.11765 \times 50 = 5.882$, NPV $= 20 - 14.1176 = 5.882$, so $G = 0$.

<!-- visual:f5-2 -->

The figure plots the NPV line and the equity-financed gain for the good firm as the outlay grows. The gap between the lines is the underpricing cost. Notice that the gain line crosses zero well before the NPV line does, and that the gap widens with the outlay, because a bigger outlay means selling a bigger fraction of an underpriced firm.

### What happens to the bad firm?

The bad firm (assets in place worth 50) behaves differently. At the pooled price its gain from issuing equity is $G_b = \text{NPV} - s(A_b - \bar A) = \text{NPV} + s \times 50$, which exceeds the NPV: it gains from the overpricing. When the good firm drops out (outlay above $I^\ast$), the market knows that an issuer is bad, and prices the shares at $A_b + \text{PV} = 70$. The bad firm then sells a fraction $s = I/70$ and gets exactly its NPV: for $I = 18$, $G_b = (1 - 18/70)\times 70 - 50 = 52 - 50 = 2$. So the bad firm invests and the good firm does not. (A modelling choice sits behind this. For some outlays below $I^\ast$ one could also imagine the market expecting that only bad firms issue, and the good firm then staying out because the shares would be priced at 70. We select the outcome in which the good firm issues whenever it gains from issuing at the pooled price, since the good firm prefers that outcome; for $I = 12$ it earns 153 against 150.) The announcement tells the market it is the bad firm, so the value falls to 70, as computed in Section 5.3.

### Experiment: move the pieces yourself

The explorer lets you change the two asset values, their probability, the project's present value and the outlay, and shows who issues, what the market infers and what the cutoff $I^\ast$ is.

<!-- visual:i5-1 -->

Try these three experiments. First, keep the defaults (outlay 12) and increase the outlay until the regime flips; the flip should happen at 14.12. Second, return to an outlay of 18 and shrink the gap between the two states while keeping the expected value at 100: lower the good-state value and raise the bad-state value by the same amount (bad state $= 200 - A_g$, with probability 0.5). The cutoff $I^\ast$ rises, and at $A_g = 113.3$, $A_b = 86.7$ an outlay of 18 is financed again. (Moving only the good-state value would also move the market's pooled value $\bar A$ and give a different cutoff; the figure 113.3 is exact for the symmetric case. Exercise 5.9 asks you to derive it.) Third, raise the probability of the good state: the market's belief moves up, the underpricing falls, and the cutoff rises.

> **Key idea: investment depends on financing**
>
> Because of the lemons problem, some projects are undertaken only if funded internally or with relatively safe debt, and not if funded with equity or with risky debt. Information asymmetries can lead companies to forgo good projects. Firms with less cash and more leverage are more prone to this underinvestment, because issuing safe debt gets harder at high leverage and borrowing too much may lead to financial distress.

This is the mirror image of the debt overhang of Chapter 3. There, existing risky debt makes shareholders reject good projects because the creditors capture some of the gain. Here, outside equity makes *good-state* shareholders reject good projects because the new shareholders capture some of the gain. In both cases investment is distorted by financing, which is exactly what MM's separation of the two decisions would deny.

## 5.5 Why debt beats equity: information sensitivity

Section 5.2 showed that debt avoided the underpricing problem in the XYZ example, but only because the debt was safe. The lecture asks: why is *safe* debt better than equity, and what about risky debt? The answer is a single idea: how much the value of a claim depends on the information the managers hold.

### The real problem

A claim is cheap to sell when buyers and sellers agree on its value. Safe debt has a value that is independent of the information: managers and the market give it the same value, so safe debt is fairly priced and there is no lemons problem. Equity is the opposite extreme, because it is whatever is left after everyone else is paid, and so it absorbs all the uncertainty. Risky debt lies somewhere between safe debt and equity. The lecture adds that there is some lemons problem with risky debt, but less severe than with equity, and that for high leverage the costs of financial distress must also be considered, in which case equity can win.

We can make this ordering precise in the XYZ example.

### Definition and notation

Express everything as payoffs next year. The assets in place are worth 150 or 50 today, which at the 10% rate means 165 or 55 next year. The project adds a safe 22. So the whole firm pays $187$ in the good state and $77$ in the bad state, each with probability one half. Today's values are $187/1.1 = 170$ and $77/1.1 = 70$, and the market's pooled value is $(170 + 70)/2 = 120$, as before.

A **claim** on the firm is described by what it pays in each state: $c_g$ in the good state and $c_b$ in the bad state. The managers of the good firm know that the true state is good, so to them the claim is worth $c_g/1.1$. The market, which does not know, values it at $(c_g + c_b)/(2 \times 1.1)$. Define the **underpricing** of a claim, from the viewpoint of a good-state seller, as the difference:

$$
U_{\text{claim}} = \frac{c_g}{1.1} - \frac{c_g + c_b}{2 \times 1.1} = \frac{c_g - c_b}{2 \times 1.1} .
$$

The algebra: put both terms over the common denominator $2 \times 1.1$, so the numerator is $2c_g - (c_g + c_b) = c_g - c_b$. The conclusion:

> **Key idea: information sensitivity**
>
> A good-state seller is underpaid by half the *difference between the claim's two payoffs*, discounted. A claim that pays the same in both states ($c_g = c_b$) has zero underpricing. The more a claim's payoff varies with the state, the more the seller loses by selling it at the pooled price.

### Three claims compared

Suppose the firm wants to raise a given amount $M$ and chooses between debt with face value $F$ (promised payment next year) and equity.

- *Safe debt.* If $F \le 77$, the firm can pay in both states, so $c_g = c_b = F$ and $U = 0$. The largest safe promise is $F = 77$, which raises $M = 77/1.1 = 70$. This 70 is the firm's **safe debt capacity** (with the project in place): the most it can borrow without ever defaulting.
- *Risky debt.* If $77 < F \le 187$ (187 is the most the firm can pay in the good state), the lenders receive $F$ in the good state but only 77 in the bad state, since that is all the firm has. So $c_g = F$, $c_b = 77$, and $U = (F - 77)/(2.2)$.
- *Equity.* To raise $M$ the firm sells the fraction $s = M/120$. The claim pays $s \times 187$ in the good state and $s \times 77$ in the bad state, so $U = s \times 110/2.2 = 50 s$. This agrees with the formula $s(A_g - \bar A) = 50 s$ of Section 5.2.

> **Worked example 5.3: raising the same money three ways**
>
> Consider borrowing with face value $F = 100$. Since $100 > 77$, the debt is risky. The market's expected payoff is $0.5 \times 100 + 0.5 \times 77 = 88.5$, so the market pays $M = 88.5/1.1 = 80.4545$ for the promise. To the good-state managers the promise costs $100/1.1 = 90.9091$. Underpricing $= 90.9091 - 80.4545 = 10.4545$, or as the formula gives: $(100 - 77)/2.2 = 10.4545$.
>
> To raise the same 80.4545 with equity, the firm must sell $s = 80.4545/120 = 0.67045$ of itself. Underpricing $= 50 \times 0.67045 = 33.52$.
>
> So the good firm loses about 10.45 using risky debt and about 33.52 using equity to raise the same money. With safe debt, it loses nothing. Here is the full ladder for three debt sizes, compared with an equity issue raising the same amount:
>
> | Face value $F$ | Money raised $M$ | Debt underpricing | Equity underpricing for the same $M$ |
> |---|---|---|---|
> | 77 (safe) | 70.00 | 0.00 | 29.17 |
> | 100 (risky) | 80.45 | 10.45 | 33.52 |
> | 140 (risky) | 98.64 | 28.64 | 41.10 |

<!-- visual:f5-3 -->

The figure draws the ladder. Read it from the left: as the debt becomes riskier, its underpricing grows, but at every level it stays below the equity bar for the same amount raised. This is the formal content of the sentence "risky debt is somewhere between safe debt and equity."

Two limits of this calculation need stating. First, we have put financial distress aside (the lecture's example does too). With distress costs, which grow quickly at high leverage, the ranking can flip, and the lecture's note says equity "might dominate debt" for highly levered firms. Second, we assumed only two states. Real claims have more states and more complicated payoffs, but the principle survives: the more a claim's value moves with the managers' private information, the more it costs to sell it to people who lack that information.

## 5.6 The pecking order theory

### Definition

The three ingredients we have built give the **pecking order theory of capital structure**. Its starting point is the desire to minimise the losses from asymmetric information. When funding an investment project, a firm will:

1. first use retained earnings (internal funds), which involve no outside investor and so no underpricing;
2. then borrow in debt markets, unless it is already highly leveraged, because safe or nearly safe debt has little or no underpricing;
3. as a last resort, issue equity, which has the highest information sensitivity.

The lecture adds that firms with more information asymmetries are more reluctant to issue equity, and try to preserve their borrowing capacity. In terms of Section 5.5, a firm whose value is hard for outsiders to judge has a larger gap between its managers' view and the market's, so the underpricing per dollar of equity raised is greater.

### What is explained, and what is not

The reasoning explains two empirical facts of Section 5.1: internal funds are preferred to equity, and debt is preferred to equity. It also explains why the market reacts to equity issues with a price decline, and why some projects are never started (Section 5.4). It does not explain everything. The lecture points out that firms' willingness to issue equity fluctuates over time, which Section 5.7 takes up, and, as noted in Section 5.3, announcement effects for bank loans do not fit neatly.

### Implications for leverage

The most important consequence is about *how leverage is determined*. The lecture's statement is: if the pecking order holds, a company's leverage ratio results not from an attempt to approach a target ratio, but from a series of incremental financing decisions. Contrary to the target approach of Chapter 4, the pecking order implies that capital structure can move around a lot.

The mechanism is simple. A firm that earns more cash than it needs for its investments has no need to raise debt, and can even repay some, so its leverage ratio decreases. A firm with low cash flow relative to its investment needs to raise debt, is reluctant to issue equity, and so its leverage ratio rises. Hence the leverage of a pecking-order firm moves *against* its cash-flow surplus: it falls in years of surplus and rises in years of deficit, with no pull towards a particular level. Across firms, the more profitable ones accumulate retained earnings and borrow less, so they tend to have lower leverage, the opposite of what a trade-off reading (profitable firms can carry more debt) would predict.

> **Worked example 5.4: a pecking-order firm and its leverage path**
>
> A firm starts with assets of 100, financed by debt of 40 and equity of 60, so debt to assets is 40%. It pays no dividends and follows the pecking order strictly (internal funds first, then debt, never equity).
>
> Year 1: profits are 15 and investment needs are 10. The 15 of retained profit covers the 10 of investment and leaves a surplus of 5, which repays debt. Equity rises to $60 + 15 = 75$, debt falls to $40 - 5 = 35$, and assets rise to $100 + 10 = 110$. Check: $35 + 75 = 110$. Debt to assets: $35/110 = 31.82\%$.
>
> Year 2: profits are 5 and investment needs are 30. The 5 of retained profit leaves a gap of 25, which is borrowed. Equity rises to $75 + 5 = 80$, debt rises to $35 + 25 = 60$, and assets rise to $110 + 30 = 140$. Check: $60 + 80 = 140$. Debt to assets: $60/140 = 42.86\%$.
>
> The ratio went from 40% to 31.82% to 42.86%. At no point did the firm aim at a ratio. A firm chasing a 40% target would instead have borrowed 9 more than it needed in year 1 ($0.4 \times 110 = 44$ against 35) and paid the money to shareholders.

<!-- visual:f5-4 -->

In the figure, the dashed line is the target ratio of 40% and the bars are the actual ratio at the end of each year. The pecking-order firm moves away from the target in both directions, and only returns by accident.

The lecture also shows time series of industry leverage and industry return on assets for airlines, to compare how the two move together over 1980 to 1995. The chart does not survive text extraction, so we draw no conclusion from it here.

### The target view and the pecking order side by side

| Question | Target capital structure | Pecking order |
|---|---|---|
| What drives financing choices? | Tax shield against distress costs | Minimising losses from asymmetric information |
| Is there a target leverage? | Yes, and firms move back to it | No, leverage is the outcome of financing needs |
| High cash flow | Leverage drifts down; the firm moves back up to target | Leverage decreases and is left there |
| Equity issue announcement | Neutral or positive | Negative |
| Investment | Independent of financing | Depends on financing; some projects are dropped |

Both theories are useful. Which applies where is a question the next chapter takes up; in the lecture's own words, the target view is a statement about where a firm should end up, and the pecking order is a statement about the path it follows.

## 5.7 Financial slack and the timing of equity issues

### Financial slack

If a firm expects to need money in the future, and equity is costly, it makes sense to arrange funding *before* the need arises, or to keep the ability to borrow cheaply. The lecture's version: the pecking order theory implies that profitable firms will lower their leverage ratios to build up **financial slack**. The idea is to avoid future equity issues in case unexpected funding needs arise. In our model, financial slack is cash on hand plus unused safe borrowing capacity.

The next calculation shows how valuable slack can be. It is the author's application of the XYZ model to the project of Section 5.4 (outlay 18, NPV of 2); it does not appear in the lecture.

> **Worked example 5.5: how much slack does the 18-outlay project need?**
>
> We saw that with equity alone the good firm refuses the project. Now suppose it has slack of $d$ (in present value) and uses it first, borrowing safely, and raises the remainder $18 - d$ with equity.
>
> After the financing the market values the equity at $120 - d$ (the pooled firm value 120, less the safe debt of present value $d$). The good firm's equity is truly worth $170 - d$. To raise $18 - d$ the firm sells the fraction $s = (18 - d)/(120 - d)$. The underpricing cost is $s \times [(170 - d) - (120 - d)] = 50 s$; note that the safe debt cancels out of the gap, so it only matters through making $s$ smaller.
>
> The firm invests if NPV is at least the cost: $2 \ge 50(18 - d)/(120 - d)$. Multiply both sides by $120 - d$ (positive): $240 - 2d \ge 900 - 50d$, so $48d \ge 660$, so $d \ge 13.75$.
>
> Sanity checks. At $d = 0$: $s = 15\%$, cost $7.5$, as in Section 5.4. At $d = 10$: $s = 8/110 = 7.27\%$, cost $3.64 > 2$, the firm still refuses. At $d = 14$: $s = 4/106 = 3.77\%$, cost $1.89 < 2$, the firm invests. At $d = 13.75$: $s = 4.25/106.25 = 4\%$, cost $= 2$, indifferent.
>
> (Here the slack is unused safe borrowing capacity. If it were cash on hand instead, the market value after investing would stay at 120, so $s = (18 - d)/120$ and the condition $2 \ge 50(18 - d)/120$ gives $d \ge 13.2$. The threshold depends on the form of slack, but the lesson does not.)
>
> A firm with at least 13.75 of slack can do the project. A firm with less cannot. Because the safe debt capacity is 70, the whole project could be financed by safe debt (cost 0) if the capacity had not been used up earlier.

The comparison reveals the cost of using up borrowing capacity or cash on lower-value uses: a firm in the pecking order world holds back some capacity as an option on future investment.

### The timing of equity issues

The lecture's key point on timing is that there may be good and bad times to issue stock. It is best not to issue when there is a lot of information asymmetry, so firms should issue when the price impact is lowest. The evidence: firms issue more equity in booms and less in busts. One explanation is that investment opportunities have higher NPVs in booms, so firms are willing to bear the cost of issuing. A second is that when many firms issue, the price impact of an issue is low. The lecture also shows the number of initial public offerings (IPOs) in each month from 1960 to 1999 to illustrate the fluctuation in issuance.

The model gives a precise version of a related idea: issuance should cluster when the information gap is small. The underpricing cost of selling the fraction $s$ is $s(A_g - \bar A)$ and, with probability $p$ on the good state, $A_g - \bar A = (1 - p)(A_g - A_b)$. The more spread between good and bad outcomes, the larger the cost, and the lower the cutoff $I^\ast$ of Section 5.4. When information is more symmetric, the cutoff rises. For the symmetric case ($p = 0.5$, $A_b = 200 - A_g$, so that $\bar A = 100$ and $\text{PV} = 20$):

| Good-state value $A_g$ | Bad-state value $A_b$ | Cutoff $I^\ast = 2400/(A_g + 20)$ |
|---|---|---|
| 150 | 50 | 14.12 |
| 130 | 70 | 16.00 |
| 120 | 80 | 17.14 |
| 113.33 | 86.67 | 18.00 |
| 100 | 100 | 20.00 |

At $A_g = 100$ there is no information gap and the cutoff equals the project's present value, so every positive-NPV project is financed (MM again). The outlay of 18 is financed once $A_g$ falls to 113.33, which is the number found in the explorer of Section 5.4.

The lecture ends the topic with a caveat, which we repeat. Is the pattern in issuance because information problems are lower in booms, or because stock markets are inefficient and systematically misprice equity in booms, so that firms sell when prices are too high? The data alone cannot distinguish the two, and the theory of this chapter handles only the first.

## 5.8 Agency problems: when managers and owners want different things

### The real problem

Everything so far assumed that managers act in the interest of the existing shareholders. But managers are not the owners. The lecture calls the people who own the firm the **principals** (the shareholders) and the people who run it on their behalf the **agents** (the managers). Agents do not always do their job, and this costs the principals. These costs are called **agency costs**, and they are reflected in a lower share price. A conflict of interest between managers and shareholders is an **agency problem**.

The lecture lists typical problems:

- *shirking*: reduced effort, a quiet life;
- *empire building*: running a bigger firm because it brings status and pay, even when growth destroys value;
- *perks*: the private jet and other consumption paid for by the firm;
- *risk avoidance*: turning down risky but valuable projects because the manager's job and wealth are tied to the firm.

The analogy is a house-sitter: you hand over the keys because you cannot be home, and the sitter's interests overlap with yours only partly. Where it fails: a house-sitter can be inspected on your return, while shareholders of a large firm can only observe results, which are noisy, and cannot see what the managers would have done otherwise.

### Mechanisms for avoiding agency costs

The lecture lists the standard remedies:

- *compensation policy*, which ties managers' pay to value;
- *monitoring* of managers' actions, by independent directors on the board, by banks as lenders and by large block holders (shareholders with a big stake and so a big incentive to watch);
- the *market for corporate control*, that is, takeovers, since a poorly run firm can be bought and restructured;
- and, the question that links this section to capital structure, whether *leverage* itself can help.

The wrap-up lecture adds one more remark about leverage: the clever use of covenants (contract clauses restricting what borrowers may do) can eliminate many of the problems that excessive leverage creates. We return to this at the end of this section.

### Two directions: leverage can cure agency problems and can create them

The lecture's wrap-up asks two questions. *Can leverage help to avoid agency costs?* That is, can it give managers incentives to make value-maximising decisions? And *can leverage create agency costs?* Section 5.9 answers the first. Here is the second.

Excessive leverage creates conflicts between equity holders (acting through managers) and creditors. The lecture lists four:

- *looting the firm in financial distress*: paying out assets to insiders before bankruptcy (the lecture's example is that Drexel paid \$350 million in bonuses three weeks before filing for Chapter 11);
- *delayed liquidation*: liquidation usually helps only creditors, not shareholders or managers, so they have an incentive to delay it even when immediate liquidation is efficient;
- *claim dilution*: surprising existing creditors by borrowing more;
- *risk shifting* (also called asset substitution): increasing the risk of the firm after borrowing.

The lecture notes that all these costs are anticipated by creditors, and hence raise the cost of borrowing. They tend to appear in actual financial distress, so they can be regarded as additional costs of distress, of the kind you met in Chapter 3.

Risk shifting is the easiest to quantify, and the next example shows why it happens.

> **Worked example 5.6: risk shifting**
>
> A firm owes creditors a face value of 100, due next year. (To keep the arithmetic plain, ignore discounting.) The manager, acting for shareholders, can choose between two projects, and the firm's total payoff next year is:
>
> - Safe project: 90 for sure. Expected payoff 90.
> - Risky project: 200 with probability 0.3, 20 with probability 0.7. Expected payoff $0.3 \times 200 + 0.7 \times 20 = 60 + 14 = 74$.
>
> Equity is what remains after creditors are paid, $\max(\text{payoff} - 100, 0)$.
>
> Under the safe project equity gets $\max(90 - 100, 0) = 0$ for certain, and creditors get 90.
>
> Under the risky project, equity gets $200 - 100 = 100$ with probability 0.3 and nothing otherwise, for an expected $0.3 \times 100 = 30$. Creditors get 100 with probability 0.3 and 20 with probability 0.7, for an expected $0.3 \times 100 + 0.7 \times 20 = 30 + 14 = 44$.
>
> Check: $30 + 44 = 74$, the expected payoff of the risky project.
>
> Shareholders prefer the risky project (30 against 0) even though it destroys value ($74 < 90$, a loss of 16). The creditors lose 46 (from 90 to 44), shareholders gain 30, and the net loss is 16.
>
> Creditors who foresee this lend less or demand a higher rate: they would pay only 44 for the debt, rather than the 90 they would pay if they trusted the manager to choose the safe project. The cost of this distrust falls back on the shareholders, which is why even shareholders gain from covenants that forbid the switch.

The example shows why covenants matter. A covenant that restricts changes in the type of business, caps additional borrowing or restricts payouts closes the door on the manager's gamble and so lowers the rate the firm pays. The lecture's takeaway: leverage can help to overcome certain agency problems, but excessive leverage can create others, and the clever use of covenants can eliminate many of these.

## 5.9 The free cash flow problem: debt as a discipline

### The real problem

Consider a firm that earns a lot of cash and has few good places to invest it. A fully loyal manager would return the cash to shareholders, who could then use it elsewhere. But a manager who likes running a big firm may prefer to keep the cash. The lecture defines **free cash flow** (FCF) here as cash flow in excess of what is needed to fund all positive-NPV projects. The **free cash flow problem** is that managers may be reluctant to pay out FCF: they may build empires through unprofitable acquisitions, or spend on pet projects, prestige investments and perks. The problem is more severe for cash cows, meaning firms with lots of cash (profitable firms) and few good investment opportunities.

(The name overlaps with the free cash flow used in valuation, which Chapter 8 defines as the after-tax cash flow of an all-equity firm. The two are related but not identical: here the emphasis is on what remains *after* the good projects are funded.)

### Evidence from the oil industry

The lecture illustrates with the oil industry, following Jensen (1986). Between 1973 and 1979 crude oil prices rose tenfold. The industry expanded and oil consumption fell. By the end of the 1970s the industry had a lot of excess capacity, and a lot of cash because of the high prices. According to the lecture, managers did not pay out the cash to shareholders. They continued spending on exploration and development, and the stock prices of oil companies reacted negatively to announcements of increases in that spending during 1975 to 1981. They also invested outside the industry: Mobil bought Marcor (retail), and Exxon bought Reliance Electric (manufacturing) and Vydec (office equipment). These acquisitions turned out to be among the least successful of the decade.

### How debt disciplines

A debt contract is a commitment to distribute cash in the future. If managers cannot keep the promise to pay interest and principal, bondholders can force the firm to shut down or restructure, so debt reduces the free cash flow that managers control, and leaves fewer opportunities to waste cash. The lecture also considers dividends. A dividend also takes cash away from managers, but a commitment to pay dividends cannot be enforced, whereas a debt payment can. (Chapter 7 returns to this point.)

The lecture's wrap-up adds a second use of leverage, aimed at *lazy managers*: managers in stable firms with lots of free cash flow and little product-market competition may become complacent, and raising leverage a lot puts pressure on them to perform.

The following illustration puts numbers on the idea. It is the author's construction, not an example from the course (Beyond the course).

> **Worked example 5.7: how much does debt-induced discipline gain?**
>
> A cash cow earns a steady free cash flow of 20 per year forever, and the discount rate is 10%. There are no good projects, so the ideal policy is to pay out everything and the firm would be worth $20/0.10 = 200$.
>
> Assume the manager wastes a share $w = 40\%$ of whatever cash he controls, in empire-building investments that return nothing. With no debt, he controls all 20. He wastes $0.4 \times 20 = 8$ and shareholders receive 12 a year, worth $12/0.10 = 120$. The agency cost is $200 - 120 = 80$.
>
> Now the firm borrows 100 at 10% and pays the money out to shareholders as a special payout. The debt is safe, because the interest of $0.10 \times 100 = 10$ per year is covered by the cash flow of 20. The manager now controls only $20 - 10 = 10$ after interest, and wastes $0.4 \times 10 = 4$, leaving 6 a year for shareholders, worth $6/0.10 = 60$.
>
> Shareholders as a group hold the 100 special payout, plus equity worth 60, total 160, against 120 before. The gain is 40.
>
> The general formula is: total value to shareholders $= D + (1 - w)(200 - D)$. Expand: $D + 200 - D - 200w + wD = 200(1 - w) + wD$. Each dollar of debt removes $w$ dollars of waste, which makes the gain $wD$, and with $D = 100$ and $w = 0.4$ this is 40, as found.
>
> The limits: the formula holds only while the debt is safe, here $D \le 200$ (when interest equals the whole 20 of cash flow). Beyond that the firm cannot pay, and the costs of financial distress of Chapter 3 begin, which the model ignores.

<!-- visual:f5-5 -->

The bars show the three values (ideal 200, no-debt 120, with 100 of debt 160). Notice that debt does not create value out of nothing: it recovers some of the 80 that the manager's habits would have destroyed. The recovery is partial, because the manager still controls 10 of cash.

You can vary the waste share and the debt level yourself.

<!-- visual:i5-2 -->

Notice in particular what happens when the waste share is zero (a loyal manager): debt gives no gain at all in this model. The discipline argument is therefore an argument about *firms with agency problems*, not about all firms. In the lecture's words, the free cash flow problem calls for leverage in cash cows with bad investment opportunities, which is also where the target-capital-structure checklist of Chapter 4 would put a high debt ratio.

### Leveraged buyouts as evidence

A **leveraged buyout** (LBO) is a going-private transaction: typically incumbent managers acquire all publicly traded shares, financed largely with debt. Debt-to-equity ratios of 10 are not uncommon. The lecture cites Kaplan (1989, *Journal of Financial Economics*), who studied 76 LBOs:

- debt to value went from 18.8% to 87.8%;
- shareholders were paid a 42% premium to go private;
- in the three years after the buyout, operating income divided by total assets rose by 15% and operating income divided by sales rose by 19%;
- net cash flow increased and capital expenditures decreased.

Debt-to-value ratios are not the same as debt-to-equity ratios. A debt-to-value ratio of $0.188$ means debt is 18.8% of value and equity is 81.2%, so debt to equity is $0.188/0.812 = 0.2315$. After the buyout, $0.878/0.122 = 7.197$. The lecture's question, "Do LBOs improve efficiency through the control function of debt?", fits Example 5.7: after the buyout, less cash is available to waste, and efficiency measures improve. The slides do not claim a final answer, and it is only suggestive evidence: other changes (concentrated ownership by managers, tax advantages of debt) come with an LBO, so the improvement cannot be attributed to the discipline of debt alone.

## 5.10 Case study: MCI Communications (1983)

The course's fifth assignment applies the ideas of this chapter to a growth company, MCI Communications in 1983. The retained materials contain only the assignment handout (the questions and a few additional facts), not the full Harvard case text. We therefore cannot say anything about MCI's balance sheet, its share price or its actual decisions. What we can do is use the handout's own numbers, and show how this chapter's tools organise the answer. We will not invent case facts, and the numerical illustrations below are labelled as hypothetical.

### The questions

The assignment asks for a memo that addresses:

1. the likely level of MCI's external financing needs over the next several years, how much they might vary, and why;
2. MCI's past financial strategy, paying attention to the types of securities issued, and why MCI financed itself in this manner;
3. a recommended capital structure policy given the competitive and regulatory nature of the industry, defended against plausible alternatives;
4. the choice among three alternatives available to the CFO in April 1983, and a broad outline of the financing steps over the following years.

The three alternatives are: (a) \$500 million of 12.5% 20-year subordinated debentures; (b) \$400 million of common stock; (c) \$1 billion of 7.5% 10-year convertible subordinated debentures, with a conversion price of \$55 per share (each \$1,000 bond converts into 18.18 shares) and callable by the company at any time after three years.

An additional fact in the handout is about the market: the Federal Communications Commission (FCC) would run "elections" city by city from 1984 to 1987, in which customers choose a long-distance carrier by ballot. Only 15% to 30% of customers are expected to return ballots, and non-voters are allocated in proportion to the votes. MCI's future would be determined by its success in this process.

### Tool 1: the funding need and its variance (question 1)

Chapter 1 gave the method for forecasting external funding needs. The election fact matters for the *variation*: market share, and hence revenue and cash flow, will be uncertain until the elections conclude. A firm whose funding need is both large and uncertain is exactly the firm that needs financial slack (Section 5.7), because a surprise shortfall might have to be met by issuing equity at a bad time. It also has high cash-flow volatility, which the checklist of Chapter 4 associates with a lower target debt ratio.

### Tool 2: past financing and the pecking order (question 2)

Question 2 asks which securities MCI has issued and why. The materials do not contain the answer, but the framework tells you what to look for. If MCI followed the pecking order, you would expect it to have used internal funds first, then debt, and equity only reluctantly, or to have used securities (such as convertibles) that are less information-sensitive than straight equity. A growth company with large investment needs and little internal cash is the typical candidate for being pushed down the pecking order, and a high-growth company in a regulated, uncertain industry is a firm on which outsiders have a hard time judging value, which raises the cost of equity.

### Tool 3: comparing the three alternatives (question 4)

Here the handout's numbers support exact arithmetic.

> **Worked example 5.8: the cost and dilution of the three alternatives**
>
> Annual interest: alternative (a) costs $0.125 \times 500 = 62.5$ million per year. Alternative (c) costs $0.075 \times 1{,}000 = 75$ million per year. (Alternative (b) has no interest, but equity holders expect a return.)
>
> Shares on conversion: each \$1,000 bond converts into $1000/55 = 18.18$ shares, so the whole issue converts into $1{,}000{,}000{,}000/55 = 18.18$ million shares. If converted, the company will have received \$1 billion for 18.18 million shares, an average of \$55 per share. By comparison, the \$400 million of stock in (b) would have to be sold at whatever the market price $P$ is, issuing $400/P$ million shares. For example (hypothetical prices), at \$45, 8.89 million shares; at \$55, 7.27 million; at \$65, 6.15 million.
>
> The coupon discount: a straight 10-year bond with the same 7.5% coupon would, if the market yield were 12.5% (the rate the handout gives for the 20-year debenture; the 10-year rate may be different), be worth $75 \times 5.536 + 1000/1.125^{10} = 415.2 + 307.9 = 723.2$ per \$1,000 face. If the convertible sells at par, the conversion option is "paid for" by the difference, about \$276.8 per bond. In effect the buyers accept a coupon 5 percentage points lower in exchange for the right to buy shares at \$55.

The principle of Section 5.5 helps to rank them. Straight debt is the least information-sensitive claim, but it is also the one that takes on the heaviest fixed charge in a business with uncertain cash flows (distress costs). Equity is the most information-sensitive, so it is likely to suffer the largest announcement effect (about minus 3%, Section 5.3), and the market may infer that managers consider the shares overvalued. The convertible is in between: it has a lower cash burden than straight debt, a smaller announcement effect (about minus 2%) than equity, and it can be thought of as equity sold later at a premium (\$55) if the firm does well. The call feature lets the company force conversion once the share price is comfortably above \$55, so that debt turns into equity without a new issue.

What a good memo would say depends on facts that the retained material does not give: the current share price against the \$55 conversion price, the size of earnings against interest, and the volatility of funding needs. A sensible memo would treat the choice as a sequence, using the cheapest and least information-sensitive funding first while preserving capacity for the years when the FCC elections are decided, and it would state clearly what it assumes where the data are missing.

> **Warning: limits of the case treatment**
>
> We did not read the case itself, so nothing in this section is a claim about what MCI actually did or what the right answer is. The numbers in Worked example 5.8 come from the assignment handout, apart from the hypothetical share prices and the assumed 12.5% yield on 10-year debt, which are flagged as assumptions.

## 5.11 Exercises

1. **(Concept)** In Case 1 of the XYZ example managers are indifferent between internal and external financing; in Case 2 they are not. State precisely which assumption changes between the cases, and explain in words why the existing shareholders of a firm worth more than the market thinks lose from an equity issue even though the new investors pay a price the market considers fair.
2. **(Computation)** A firm's assets in place are worth 130 or 70 with equal probability, so the market values them at 100, and the managers know the true state is 130. A project costs 15 and pays a safe 33 next year; the discount rate is 10%. Compute the NPV and the gain to existing shareholders under (a) internal funds, (b) safe debt, and (c) equity issued at the market's valuation. Decompose the equity gain into NPV minus underpricing.
3. **(Computation)** For the firm of Exercise 2, find the cutoff outlay $I^\ast$ above which the good-state firm will not issue equity. Then take an outlay of 26 and show that the project has positive NPV but is not undertaken.
4. **(Application)** A firm's assets in place are worth 140 or 60 with equal probability. A project costs 18 and pays a safe 22 next year; the discount rate is 10%. The firm has no cash and cannot borrow. (a) Show that the good-state firm will not issue equity. (b) What does the market conclude if it sees the firm issue equity, and what happens to the firm's value relative to the expected 100? (c) What does the bad-state firm gain?
5. **(Computation)** In the model of Section 5.5 (firm payoffs next year of 187 and 77), the firm raises money with debt of face value 90. Compute the amount raised, the good-state underpricing of the debt, and the underpricing if the same amount were raised with equity.
6. **(Computation)** In the XYZ model, a project has outlay 17 and a safe payoff of 22 next year. What is the least amount of financial slack $d$ (cash, or safe debt) that lets the good-state firm finance it, with the rest raised by equity?
7. **(Proof)** Let a claim pay $c_g$ in the good state and $c_b$ in the bad state, with probability $p$ on the good state and a discount rate $r$. (a) Show that the underpricing from a good-state seller's viewpoint is $(1 - p)(c_g - c_b)/(1 + r)$. (b) In the model of Section 5.5, show that for any amount $M$ above the safe capacity of 70 and up to the maximum that debt can raise, the equity needed to raise $M$ has a larger payoff difference than the debt needed to raise $M$.
8. **(Computation)** A firm starts with assets 200, debt 100 and equity 100, pays no dividends, and follows the pecking order strictly. Year 1: profit 24, investment 14. Year 2: profit 6, investment 36. Year 3: profit 40, investment 10. Surpluses repay debt and gaps are borrowed. Compute the debt-to-assets ratio at the end of each year, and say what a target-ratio firm with a 50% target would have done differently in year 3.
9. **(Proof)** (a) Derive the cutoff formula $I^\ast = \text{PV}(\bar A + \text{PV})/(A_g + \text{PV})$ and prove that $I^\ast < \text{PV}$ whenever $A_g > \bar A$. (b) For $\bar A = 100$, $\text{PV} = 20$, $p = 0.5$ and $A_b = 200 - A_g$, find the largest $A_g$ for which a project with outlay 18 is financed by equity.
10. **(Computation)** A firm has debt of face value 80 due next year. The manager can choose a safe project paying 70 for sure, or a risky project paying 150 with probability 0.4 and 10 with probability 0.6 (ignore discounting). Compute the expected payoffs to equity and to creditors under each, and decide which project shareholders prefer. How much would creditors pay for the debt if they expected the risky choice?
11. **(Application)** A cash cow earns a free cash flow of 30 per year forever; the discount rate is 10% and there are no good projects. The manager wastes half of whatever cash he controls. (a) Value the firm with no debt and compare with the ideal. (b) The firm borrows 150 at 10% and pays it out. Find the total value to shareholders. (c) Show that borrowing 300 would eliminate the agency cost in this model, and explain why that is not a recommendation.
12. **(Application)** A public firm has equity worth 800 and debt of 200. Management proposes a buyout in which shareholders receive a 40% premium and the old debt is refinanced. (a) Find the price paid for the equity and the total funding needed. (b) If insiders put in 10% of the total and the rest is debt, compute debt to value and debt to equity afterwards. (c) What annual gain, as a perpetuity at 10%, would justify the premium? State what the calculation ignores.
13. **(Computation)** A convertible bond has face value \$1,000, a 6% annual coupon, 8 years to maturity and a conversion price of \$40. Straight bonds of the same risk yield 10%. (a) How many shares does one bond convert into? (b) Value the bond as a straight bond. (c) If it sells at par, what is the implied value of the conversion option? (d) Find the conversion value at share prices of \$30 and \$50.
14. **(Application)** (Adapted from Assignment 5.) Use the terms of MCI's three alternatives. (a) Compute the annual interest of alternatives (a) and (c), and of both together. (b) Suppose the share price on the day the convertible is called is \$80, and the call price is par (an assumption; the handout does not give it). Compute the shares issued on conversion and compare with the shares that a \$1 billion equity issue at \$80 would have required. What is the extra dilution worth at \$80? (c) In two or three sentences, explain what this says about when a convertible is cheaper than equity.
15. **(Concept)** Which theory (target capital structure, pecking order, or free cash flow discipline) best explains each observation, and why? (a) A firm repays debt after a very profitable year. (b) A firm issues equity after a long run-up in its stock price. (c) A cash-rich firm with no growth projects borrows to repurchase shares. (d) A firm's stock falls when it announces an equity issue.
16. **(Concept)** True or false, with a reason. (a) If managers know as much as investors, the way a project is financed does not change its value to existing shareholders. (b) Issuing safe debt always causes underpricing, because debt is a claim on the firm. (c) Under the pecking order, within an industry the more profitable firms tend to have higher leverage. (d) More debt always reduces agency costs.
17. **(Application)** A firm with equity worth 5,000 announces an equity issue of 500 and its stock falls 3%. (a) What is the dollar loss to its shareholders, and what percentage of the proceeds is that? (b) If the lecture's figure of "25% of proceeds" is read as the price loss measured as a fraction of the proceeds, what issue size relative to market value corresponds to a 3% fall? (c) Why would the two-state model predict a much bigger fall?

### Solutions

> **Solution 5.1**
>
> The assumption that changes is the information of the managers. In Case 1 managers and investors agree on the value of the firm, so shares sold at the market value are fairly priced and the transaction has zero NPV. In Case 2 the managers know the value is higher than the market believes.
>
> The market prices the new shares at its own (lower) valuation, so the new investors receive a larger fraction of the true value than the money they pay would justify. In the example, new investors pay 12 for shares truly worth 17. The 5 difference is paid by existing shareholders. "Fair" is judged by the market's information, which is not the information that matters to the existing owners.

> **Solution 5.2**
>
> $\text{PV} = 33/1.1 = 30$, so $\text{NPV} = 30 - 15 = 15$.
>
> (a) Internal funds: the existing shareholders keep $130 + 15 = 145$, a gain of 15.
>
> (b) Safe debt: borrow 15 and repay $1.1 \times 15 = 16.5$. Shareholders hold $130 + (33 - 16.5)/1.1 = 130 + 15 = 145$, a gain of 15.
>
> (c) Equity: the market values the post-issue firm at $100 + 30 = 130$, so $s = 15/130 = 0.11538$. The true post-issue value is $130 + 30 = 160$. Shareholders keep $(1 - 0.11538) \times 160 = 141.54$, a gain of $141.54 - 130 = 11.54$.
>
> Decomposition: the underpricing is $s(A - \bar A) = 0.11538 \times 30 = 3.46$, and $15 - 3.46 = 11.54$, which agrees.

> **Solution 5.3**
>
> $I^\ast = \text{PV}(\bar A + \text{PV})/(A_g + \text{PV}) = 30 \times 130/160 = 24.375$.
>
> For an outlay of 26: $\text{NPV} = 30 - 26 = 4 > 0$. The fraction sold is $s = 26/130 = 0.2$, the underpricing is $0.2 \times 30 = 6$, and the gain is $4 - 6 = -2 < 0$. Since $26 > 24.375$ the good-state firm refuses even though the NPV is positive.

> **Solution 5.4**
>
> $\text{PV} = 22/1.1 = 20$, $\text{NPV} = 2$.
>
> (a) The pooled value is $\bar A = 100$, so the market values the post-issue firm at 120 and $s = 18/120 = 0.15$. The underpricing cost for the good state is $0.15 \times (140 - 100) = 6 > 2$. The gain is $2 - 6 = -4$, so the good-state firm refuses. (Equivalently $I^\ast = 20 \times 120/160 = 15 < 18$.)
>
> (b) Only the bad state issues, so the market concludes the assets are worth 60 and values the firm at $60 + 20 = 80$, against the earlier expectation of 100: a fall of 20%.
>
> (c) At the new price the bad firm sells $s = 18/80 = 0.225$ and keeps $0.775 \times 80 = 62$. It would have 60 without the project, so it gains 2, exactly the NPV.

> **Solution 5.5**
>
> The debt is risky because $90 > 77$. The market's expected payoff is $0.5 \times 90 + 0.5 \times 77 = 83.5$, so the amount raised is $M = 83.5/1.1 = 75.909$.
>
> The good-state managers value the promise at $90/1.1 = 81.818$, so the underpricing is $81.818 - 75.909 = 5.909$. By formula: $(90 - 77)/2.2 = 5.909$.
>
> Equity raising the same $M$: $s = 75.909/120 = 0.63258$, and the underpricing is $50 s = 31.63$. So equity costs about 31.63 against 5.91 for the debt.

> **Solution 5.6**
>
> $\text{NPV} = 20 - 17 = 3$. With slack $d$ the fraction sold is $s = (17 - d)/(120 - d)$ and the cost is $50 s$. The firm invests if $3 \ge 50(17 - d)/(120 - d)$.
>
> Multiply by $120 - d > 0$: $360 - 3d \ge 850 - 50d$, so $47 d \ge 490$, so $d \ge 10.43$ (exactly $490/47 = 10.4255$).
>
> Check at $d = 10.4255$: $s = 6.5745/109.5745 = 0.06$ and $50 s = 3$, equal to the NPV. At $d = 0$ the cost is $50 \times 17/120 = 7.08 > 3$, so with no slack the firm refuses.

> **Solution 5.7**
>
> (a) The good-state seller values the claim at $c_g/(1 + r)$. The market values it at $(p c_g + (1 - p) c_b)/(1 + r)$. The difference is $[c_g - p c_g - (1 - p) c_b]/(1 + r) = (1 - p)(c_g - c_b)/(1 + r)$.
>
> (b) With $p = 0.5$, raising $M$ means the claim's expected payoff is $1.1 M$. For equity, the fraction is $s = M/120$, payoffs $187 s$ and $77 s$, whose difference is $110 s$. For debt with face $F \ge 77$, payoffs are $F$ and 77, and the expected payoff $0.5(F + 77) = 1.1 M = 132 s$, so $F + 77 = 264 s$ and the difference is $F - 77 = 264 s - 154$.
>
> The excess of equity's difference over debt's is $110 s - (264 s - 154) = 154 - 154 s = 154(1 - s)$, which is positive because $s < 1$. The same discount factor and probability apply to both, so by (a) equity has the larger underpricing. For $M \le 70$ debt can be made safe and has no underpricing at all.
>
> Numerical check at $M = 80.4545$: $s = 0.67045$, debt difference $264 \times 0.67045 - 154 = 23.0$ (that is $100 - 77$) and equity difference $110 \times 0.67045 = 73.75$.

> **Solution 5.8**
>
> Year 1: profit 24, investment 14, surplus 10 repays debt. Debt $90$, equity $124$, assets $214$; ratio $90/214 = 42.06\%$.
>
> Year 2: profit 6, investment 36, gap 30 is borrowed. Debt $120$, equity $130$, assets $250$; ratio $120/250 = 48.00\%$.
>
> Year 3: profit 40, investment 10, surplus 30 repays debt. Debt $90$, equity $170$, assets $260$; ratio $90/260 = 34.62\%$.
>
> The path 50%, 42.06%, 48.00%, 34.62% follows cash flow. A firm with a 50% target would in year 3 have kept leverage near 50%: with assets of 260 it would want debt of 130, so it would have borrowed 10 more than it started the year with, and paid the proceeds and the surplus to shareholders as dividends or buybacks, rather than using the surplus to repay debt.

> **Solution 5.9**
>
> (a) The good-state firm issues if $G = \text{PV} - s(A_g + \text{PV}) \ge 0$ with $s = I/(\bar A + \text{PV})$. Substituting, $\text{PV}(\bar A + \text{PV}) \ge I (A_g + \text{PV})$, and dividing by $A_g + \text{PV} > 0$ gives $I \le I^\ast$.
>
> Since $A_g > \bar A$ we have $\bar A + \text{PV} < A_g + \text{PV}$, so $(\bar A + \text{PV})/(A_g + \text{PV}) < 1$ and therefore $I^\ast < \text{PV}$.
>
> (b) With $\bar A = 100$ and $\text{PV} = 20$, $I^\ast = 2400/(A_g + 20)$. The condition $I^\ast \ge 18$ means $A_g + 20 \le 2400/18 = 133.33$, so $A_g \le 113.33$. Check at $A_g = 113.33$: $I^\ast = 2400/133.33 = 18$. At $A_g = 120$ (bad state 80): $I^\ast = 17.14 < 18$, so the project is not financed.

> **Solution 5.10**
>
> Safe project: equity gets $\max(70 - 80, 0) = 0$ and creditors get 70 (the whole payoff, less than the face value 80).
>
> Risky project: payoffs 150 (probability 0.4) and 10 (probability 0.6). Expected payoff $60 + 6 = 66$. Equity gets $150 - 80 = 70$ with probability 0.4 and 0 otherwise: expected $28$. Creditors get 80 with probability 0.4 and 10 with probability 0.6: expected $32 + 6 = 38$. Check: $28 + 38 = 66$.
>
> Shareholders prefer the risky project (28 against 0) although it lowers total expected value from 70 to 66 (a loss of 4). If creditors expect the risky choice, they would pay only 38 for the debt, rather than 70.

> **Solution 5.11**
>
> (a) Ideal value: $30/0.10 = 300$. With no debt the manager controls 30 and wastes 15, so shareholders get 15 a year, worth $15/0.10 = 150$. The agency cost is $300 - 150 = 150$.
>
> (b) Borrow 150: interest is $0.10 \times 150 = 15$ per year, covered by 30. The manager controls $30 - 15 = 15$ and wastes 7.5, leaving 7.5 for shareholders, worth 75. Total to shareholders: $150 + 75 = 225$. Check with the formula $D + (1 - w)(300 - D) = 150 + 0.5 \times 150 = 225$, or $300(1 - w) + wD = 150 + 75 = 225$.
>
> (c) With $D = 300$: $300 \times 0.5 + 0.5 \times 300 = 300$, the ideal value. The interest, $0.10 \times 300 = 30$, takes all of the free cash flow, so the manager controls nothing. But the debt is then exactly as large as the firm can service in the model, with no cushion: any shortfall means default, and the costs of financial distress that the model ignores would be paid. The right level is lower, set by weighing the discipline gain against distress costs.

> **Solution 5.12**
>
> (a) Equity price paid: $1.4 \times 800 = 1{,}120$. Adding the old debt of 200, total funding is $1{,}320$.
>
> (b) Insiders contribute $0.1 \times 1320 = 132$, so debt is $1320 - 132 = 1188$. Debt to value is $1188/1320 = 90\%$ and debt to equity is $1188/132 = 9$.
>
> (c) The premium over the old equity value is $1120 - 800 = 320$. As a perpetuity at 10% this is $320 \times 0.10 = 32$ per year. The buyers need improvements of at least 32 a year in cash flow (net of other effects) to break even on the premium. The calculation ignores the tax shield on the new debt, the added distress risk, transaction costs and the fact that the gain would itself be uncertain.

> **Solution 5.13**
>
> (a) $1000/40 = 25$ shares.
>
> (b) The annuity factor at 10% for 8 years is $(1 - 1.1^{-8})/0.1 = 5.3349$. Straight value $= 60 \times 5.3349 + 1000/1.1^8 = 320.10 + 466.51 = 786.60$.
>
> (c) If it sells at par, the option is worth $1000 - 786.60 = 213.40$.
>
> (d) At \$30 the conversion value is $25 \times 30 = 750$; at \$50 it is $25 \times 50 = 1250$. At \$30 the holder would not convert (the bond is worth at least its straight value, 786.60, more than 750); at \$50 conversion is far more valuable than the straight bond.

> **Solution 5.14**
>
> (a) Alternative (a): $0.125 \times 500 = 62.5$ million per year. Alternative (c): $0.075 \times 1000 = 75$ million per year. Both: $137.5$ million per year.
>
> (b) Conversion at \$80: each bond is worth $18.1818 \times 80 = 1454.5$, more than par, so holders convert instead of accepting the call. The shares issued are $1000/55 = 18.18$ million. A \$1 billion equity issue at \$80 would need $1000/80 = 12.5$ million shares. The extra shares are $18.18 - 12.5 = 5.68$ million, worth $5.68 \times 80 = 454.5$ million at \$80.
>
> (c) The convertible is a cheap source of funds (a low coupon, a small announcement effect) only if the share price stays low. If the stock rises well above the conversion price, the company in effect sells shares at \$55 that are worth \$80, and the low coupon of earlier years turns out to have been paid for with a valuable option. So convertibles are cheaper than equity when the firm's future is less bright than the market's price implies, and dearer when it is brighter. That is the information-sensitivity of Section 5.5 again: the convertible is less sensitive than equity, not insensitive.

> **Solution 5.15**
>
> (a) Pecking order: the surplus after investment goes to repay debt, and leverage falls without any target. (A target-ratio firm would also reduce debt if it was above target, so this alone does not separate the theories; the pecking order predicts the pattern in all years, not just when above target.)
>
> (b) Timing and information: after a price run-up the price impact of an issue is low or the market may overvalue the stock. The target view has no role for price run-ups, so this fits Section 5.7, not the target view.
>
> (c) Free cash flow discipline (with the tax shield of the target view as a second reason): the borrowing commits the cash that managers might waste.
>
> (d) Pecking order (lemons): an issue signals that managers think equity is not undervalued. The target view predicts a neutral or positive reaction.

> **Solution 5.16**
>
> (a) True. In Case 1 the shares are fairly priced, so the gain is the full NPV whatever the financing.
>
> (b) False. A safe claim pays the same in every state, so the market and the managers value it equally and the underpricing is zero (Section 5.5). Only claims whose value depends on private information are underpriced.
>
> (c) False. A profitable firm generates internal funds and so borrows less, giving lower leverage. The target (trade-off) view would predict the opposite, since profitable firms face lower distress risk.
>
> (d) False. Debt reduces the free cash flow problem but creates conflicts between shareholders and creditors (looting, risk shifting, dilution, delayed liquidation) and, in the extreme, distress costs.

> **Solution 5.17**
>
> (a) The loss is $0.03 \times 5000 = 150$. As a share of the proceeds, $150/500 = 30\%$.
>
> (b) If the loss is 25% of the proceeds and the loss is 3% of market value, the proceeds are $3\%/25\% = 12\%$ of market value. (This reading is ours; the slides do not define the bracket.) For equity worth 5,000 that is an issue of 600.
>
> (c) The two-state model assumes an issue reveals the firm's type completely, so the price falls from the pooled value to the bad value, 30% in the XYZ example. In practice, issuers differ in many ways and many have non-informational reasons, so the market updates by a small amount, and the observed fall is a tenth of the model's.

## 5.12 Summary

The target view of Chapter 4 says that financing is a choice of ratio and that issuing equity to restore the ratio should be a non-event. The data say otherwise, and this chapter explained the gap with two missing ingredients.

Information: managers know more than outside investors. An equity issue then transfers value from existing shareholders to new ones when the shares are undervalued, by the amount $s(A - \bar A)$, so undervalued firms prefer internal funds or safe debt. Issuing signals overvaluation, which explains the negative announcement effect, and the fear of that effect can cause good projects to be abandoned (underinvestment). Debt is better than equity because safe debt does not depend on the managers' information; risky debt lies between. The resulting pecking order (internal funds, debt, equity) implies leverage that follows cash-flow needs, financial slack, and issuance timed for periods when price impact is lowest.

Incentives: managers do not always act for shareholders. Free cash flow in the hands of managers invites empire building. Debt is a commitment to pay out cash and so disciplines managers, as the oil-industry and LBO evidence suggests, but too much debt creates conflicts with creditors that covenants can limit.

- A project's value to existing shareholders depends on how it is financed: internal funds and safe debt give the full NPV, and equity gives NPV minus $s(A - \bar A)$.
- The good-state firm finances by equity only up to $I^\ast = \text{PV}(\bar A + \text{PV})/(A_g + \text{PV})$, which is below PV, so some positive-NPV projects are not done.
- Underpricing of a claim is proportional to the spread between its payoffs in the good and bad states: safe debt zero, risky debt in between, equity most.
- Announcement effects: debt close to zero, convertibles about minus 2%, equity about minus 3%.
- Pecking-order leverage is the result of incremental financing decisions, not a target.
- Debt adds value in the free cash flow model by $wD$ while it remains safe, and excess leverage creates creditor-shareholder conflicts such as risk shifting.
- The case of MCI Communications shows these tools at work on a growth company with uncertain funding needs, but we can do only what the handout allows.

Chapter 6 puts the trade-off, pecking order and agency theories side by side and asks which applies to which firm.

## Sources

Official course page: [MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).

- Lecture 8, "Capital Structure 3" (shortened slides, Dirk Jenter): the lemons problem, the XYZ example, safe debt, underinvestment, announcement effects and the pecking order.
- Lecture 8b, "Capital Structure: Informational and Dynamic Considerations": the target-leverage implications, timing of issues, agency problems, the free cash flow problem, the oil-industry and LBO evidence and the extended checklist.
- Assignment 5, "MCI Communications (1983)": the memo questions and additional facts used in Section 5.10 and Exercise 14 (adapted).
- Supplementary: the wrap-up lecture on financing (slides on agency problems, creditor-shareholder conflicts and covenants), used in Section 5.8.
- Research cited in the lecture slides and not read directly: Asquith and Mullins (1986) on equity announcements; Jensen (1986) on free cash flow and the oil industry; Kaplan (1989, Journal of Financial Economics) on leveraged buyouts.

Author-built material beyond the course: the cutoff formula for the outlay, the safe-debt-capacity and risky-debt ladder, the slack calculation, the risk-shifting numbers, the free-cash-flow valuation model and Exercises 2 to 13, 15 to 17 (numbers original). The full MCI case text and its solutions are not in the course materials, so the case discussion is limited to the handout.
