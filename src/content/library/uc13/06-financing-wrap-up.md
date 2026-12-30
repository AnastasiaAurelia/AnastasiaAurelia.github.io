## 6.1 Five theories, one funding need

A finance director has just finished a forecast. Next year the firm needs 142.5 million of outside money. Five advisers walk in. The first says that the choice is irrelevant, because financial transactions are fair trades. The second says to borrow, because interest is tax deductible. The third says to issue shares, because the firm is already so indebted that a bad year would scare off customers. The fourth says to borrow, because issuing shares will signal that the stock is overpriced. The fifth says to borrow more, because the managers have too much free cash and need discipline.

Each adviser is quoting a real theorem or a real piece of evidence from Chapters 1 to 5. They cannot all be the whole truth, and they do not give the same answer. This chapter is the wrap-up lecture of the financing module of MIT 15.402 (Lecture 10), and its job is to turn the five pieces into one procedure that a manager can follow: which theory to trust, for which firm, in which situation, and by how much.

The wrap-up lecture itself is a set of slides, not a new model. It lists the tools, states when each applies, and finishes with a worked review of one firm, Apex Drugs. We follow that sequence. We also do something the slides leave informal: Section 6.6 builds one small model in which all the frictions appear together, so that the phrases "far from target, trade-off issues dominate; close to target, pecking-order issues dominate" become a statement you can compute. That model is our own construction, and we mark it as such.

### The map of the module

| Layer | Question it answers | Friction it relies on | Where |
|---|---|---|---|
| Forecasting | How much outside funding, and when? | None: arithmetic on the balance sheet | Chapter 1 |
| Modigliani–Miller (MM) | Does the mix of debt and equity matter at all? | None: it is the frictionless benchmark | Chapter 2 |
| Static trade-off | What is the best long-run debt level? | Taxes against expected distress costs | Chapters 3 and 4 |
| Pecking order | How should I raise money today? | Information asymmetry | Chapter 5 |
| Agency | Do managers behave differently under different capital structures? | Conflicts of interest | Chapter 5 |

Two things in this table are easy to miss. The first layer uses no theory of finance at all; it only tells you the size of the problem. The second layer is not a theory of what firms do; it is a filter that tells you which arguments deserve attention. The three remaining layers each switch on one family of frictions, and the lecture's central message is that you must know which friction your argument rests on.

The lecture states one more assumption at the start: throughout the financing module the firm's operations are taken as given. We will challenge that assumption in Section 6.7, because several of the frictions make the value of an investment depend on how it is financed.

> **Key idea: the structure of the wrap-up**
>
> Financing decisions are made in this order. First forecast the need for funds. Then filter every financing argument through MM: what makes it wrong in a frictionless world, and which friction rescues it? Then use the static trade-off theory to set a long-run target, the pecking order and agency considerations to refine how and when to move, and finally check that the financial plan supports the business strategy rather than the other way around.

<!-- visual:f6-1 -->

Figure 6.1 draws the procedure as a flow chart. Read it from left to right, and notice that the arrows between the boxes carry numbers: the forecast produces a funding need $F$, the trade-off layer produces a target debt $D^\ast$, and the information layer produces a tolerance around that target. Sections 6.2 to 6.6 define each of these numbers.

## 6.2 Layer 1: how big is the problem?

### The question and the tool

The first layer answers: given our operations and a forecast of them, will we need funding, and how much? Chapter 1 built the method. Forecast all assets, forecast the non-bank liabilities, forecast net income, hold net worth at last year's value plus retained earnings, and let the remaining balance-sheet gap be the bank loan, the "plug". The slides repeat the warning that all we want are rough approximations.

For a quick first look the course uses the sustainable growth rate. With $d$ the dividend payout ratio and $ROE$ net income divided by opening net worth,

$$
g^\ast = (1-d)\times ROE ,
$$

which is the rate at which assets can grow if the firm issues no equity and holds its leverage ratio $A/NW$ constant (Chapter 1 derives it). If planned growth $g$ is much below $g^\ast$ the firm is a **cash cow**; if it is much above, the firm is a **finance junkie**.

The lecture's four key points about $g^\ast$ matter for this chapter, so we restate them. It does not say whether growing is good (Key Point 0). It matters only when you cannot or will not issue equity and cannot let the debt-to-equity ratio rise (Key Point 1). It gives a first picture of the firm's general dynamics (Key Point 2). And financial and business strategy cannot be set independently (Key Point 3).

The last point is the bridge to the rest of the chapter. The funding need $F$ is produced by operations, but what you do about it depends on frictions that operations also influence.

### Two firms that will stay with us

To follow the integration through numbers we introduce two original firms, both fictional, with amounts in millions of dollars. **Ironvale** is a cyclical manufacturer with specialised plants. **Brightwater** is a stable consumer-products company with a lot of cash flow.

> **Worked example 6.1: the funding need of Ironvale and Brightwater**
>
> *Ironvale.* Opening balance sheet: assets $A_0 = 1000$, net worth $NW_0 = 500$, interest-bearing debt $D_0 = 250$, payables and other non-interest-bearing liabilities 250 (check: $500 + 250 + 250 = 1000$). Net income is 60 and the payout ratio is $d = 0.25$.
>
> Return on opening equity is $ROE = 60/500 = 12\%$. Sustainable growth is $g^\ast = (1 - 0.25)\times 12\% = 9\%$. Management plans to grow assets by $g = 25\%$, nearly three times $g^\ast$. Ironvale is a finance junkie.
>
> The funding need is the growth in assets minus the other sources that grow with it: $F = \Delta A - \text{retained earnings} - \Delta(\text{payables})$.
>
> Here $\Delta A = 0.25\times 1000 = 250$; retained earnings are $0.75 \times 60 = 45$; payables, assumed to grow with assets, rise by $0.25\times 250 = 62.5$. So $F = 250 - 45 - 62.5 = 142.5$.
>
> *Brightwater.* $A_0 = 4000$, $NW_0 = 2500$, $D_0 = 900$, payables 600 (check: $2500 + 900 + 600 = 4000$). Net income 500, payout $d = 0.6$. Then $ROE = 500/2500 = 20\%$ and $g^\ast = 0.4 \times 20\% = 8\%$. The plan is $g = 5\%$, below $g^\ast$: a cash cow. $\Delta A = 200$, retained earnings $= 0.4\times 500 = 200$, payables rise by $0.05\times 600 = 30$, so $F = 200 - 200 - 30 = -30$.
>
> A negative need is a surplus: Brightwater has 30 more than it needs.

The question that the rest of the chapter answers is what each firm should do with its number, $F = 142.5$ for Ironvale and $F = -30$ for Brightwater. If both simply followed the cheapest path, Ironvale would borrow or issue shares to cover the gap, and Brightwater would repay debt. We will see that one of those reflexes is wrong for each firm, and for opposite reasons.

A warning about the arithmetic. The formula $F = \Delta A - \text{retained earnings} - \Delta(\text{payables})$ assumes that net worth changes only by retained earnings (no new equity yet), and that payables grow in proportion to assets. Both are forecast assumptions, as in Chapter 1; change them and $F$ changes.

## 6.3 Layer 2: the Modigliani–Miller filter

### The benchmark in one line

The lecture's statement of the theorem is short: in frictionless markets financial policy is irrelevant, because financial transactions have zero net present value. The corollary list is long. Capital structure, the choice between long- and short-term debt, dividend policy and risk management are all irrelevant in that world.

You will not meet a frictionless world, so why keep this theorem in the toolkit? The lecture's answer is that MM tells you why capital structure matters when it does. It frames the question as one about the size of the pie. Any financial move that changes firm value has to increase the pie, not just cut it differently, and in a frictionless world nothing can do that.

### Two questions to ask of any financing argument

When someone argues for a financial move, the lecture asks you to put two questions to the argument.

1. Why is this argument wrong under MM? Many popular arguments rest on mechanical effects on accounting measures, such as earnings per share (EPS) or the weighted average cost of capital (WACC), that disappear once you count what happens to risk and price.
2. Which friction does the argument rely on? The candidates are taxes, costs of financial distress, information asymmetry and agency problems. If it relies on none, it is dubious. If it relies on one, you must estimate the size of the effect.

The second question is the more useful. It forces the proposer to name the mechanism, and each mechanism has a number attached: a tax rate, a probability of distress, an issuing discount, a waste percentage.

> **Worked example 6.2: an EPS argument fails the filter**
>
> A firm has 100 shares trading at 20, so market value is 2000. Earnings are 200, hence EPS $= 200/100 = 2.00$. Management wants to build a low-risk plant costing 1000, which will earn 60 a year forever. The proposal: issue 50 new shares at 20 to raise the 1000. "We cannot do it," says a director. "Issuing equity dilutes EPS and hurts current shareholders."
>
> After the issue there are 150 shares and earnings are $200 + 60 = 260$. New EPS is $260/150 = 1.733$, down 13.3%. The director's arithmetic is right.
>
> Now apply question 1. The plant is low-risk, and suppose investors require 6% on a project of that risk. Its present value is $60/0.06 = 1000$, equal to its cost, so its NPV is zero. After the announcement the firm is worth $2000 + 1000 = 3000$, and the price per share is $3000/150 = 20$, unchanged. Existing shareholders lose nothing and gain nothing.
>
> EPS fell because the new money earns 6% (a low-risk return) while the old assets earn 10% on their value (a riskier return). Mixing the two lowers the average earnings yield, but not the price. The accounting measure reacted to a change in the composition of risk, not to a change in value.

The lecture lists four statements for you to evaluate in this way. Here is how each one comes out.

- "Issuing equity dilutes EPS and thus hurts current shareholders." Wrong under MM, as the example shows. It could be right only if the shares are sold below their true value, which is an information friction (Chapter 5).
- "Equity in a levered firm is riskier than equity in an unlevered, otherwise identical firm." True, and compatible with MM: the extra risk is exactly what raises the required return on equity (Chapter 2). It does not follow that leverage is good or bad for value.
- "Currently, interest rates are high, so it is better to issue equity than debt." Wrong under MM. When interest rates rise, the required return on equity rises too. With $k_E = r_f + \beta\times$(market risk premium), $\beta = 1.2$ and a premium of 5%, moving the risk-free rate from 3% to 7% moves the equity cost from 9% to 13%, the same four points as the debt cost. Neither source becomes relatively cheaper.
- "Currently, short-term interest rates are lower than long-term rates, so it is better to issue long-term than short-term debt." Under MM maturity is irrelevant. A real argument must name a friction, such as refinancing risk in a downturn, which belongs to the distress-cost layer.

None of this says that financing never matters. It says that the burden of proof is on the friction, and that the frictions are exactly the next three layers.

## 6.4 Layer 3: the static trade-off theory and its extensions

### The target

The static trade-off theory says that the optimal target capital structure balances two forces. The first is the tax shield of debt: interest is deductible, so debt cuts the corporate tax bill, and personal taxes tend to reduce but not offset that effect. The second is the expected cost of financial distress, the probability of distress times the cost if distress occurs. The slides put the shield's value, for a constant debt level $D$ and marginal tax rate $t$, at about $tD$, and the lecture adds a remark: a move that raises firm value raises equity value.

Chapters 3 and 4 developed the picture, and we reuse the stylised version of Chapter 4. Let $V_U$ be the value of the firm with no debt. Then the value with debt $D$ is

$$
V(D) = V_U + t\,D - \theta D^2 ,
$$

where $\theta$ (theta) is a firm-specific constant that measures how quickly expected distress costs grow with debt. The quadratic form is our simplification, not a result from the course. A small $\theta$ describes stable cash flows and redeployable assets, a large $\theta$ the opposite.

To find the best $D$, set the derivative to zero: $t - 2\theta D = 0$, which gives $D^\ast = t/(2\theta)$. The second derivative is $-2\theta<0$, so this is a maximum. As in Chapter 4, a debt level $D$ loses exactly $\theta\,(D^\ast - D)^2$ relative to the peak: the loss is the same whether the firm is above or below the target, and grows with the square of the distance. The lecture adds an important caution: the theory does not give a precise target, only a range, an order of magnitude. The flat top of the parabola is the mathematical form of that statement. Small mistakes cost little.

### Agency belongs on the same hill

The wrap-up lecture treats agency problems as a separate topic, but they fit the same picture, in two ways.

Leverage can help against certain agency problems. In a firm with a lot of free cash flow and few good projects, debt commits the cash to interest and principal rather than to pet projects and empire building. In a stable firm facing little competition, high leverage pressures complacent managers to perform. Both effects add value for each dollar of debt, much as the tax shield does. We capture that with a per-dollar discipline benefit $a \ge 0$ added to the tax rate:

$$
V(D) = V_U + m\,D - \theta D^2, \qquad m = t + a, \qquad D^\ast = \frac{m}{2\theta}.
$$

The symbol $m$ is the *marginal benefit of a dollar of debt*, tax shield plus discipline. For a firm with no free-cash-flow problem, $a = 0$ and we are back to Chapter 4.

Excessive leverage creates other agency problems: looting the firm before bankruptcy, delaying liquidation that would be efficient, diluting existing creditors by borrowing more, and risk shifting after borrowing. The lecture's takeaway is that these tend to appear in actual financial distress, so they should be regarded as additional costs of distress; and clever use of covenants can remove many of them. In our picture they raise $\theta$ (creditors anticipate them, which raises the cost of borrowing), and covenants lower it again.

> **Key idea: where each friction enters**
>
> Taxes and the discipline of debt raise the slope $m$ of the hill. Distress costs, including the creditor-shareholder conflicts that appear in distress, raise its curvature $\theta$. Together they set the target $D^\ast = m/(2\theta)$. The information friction does not move the target; it changes how costly it is to move toward it, which is the subject of the next section.

> **Worked example 6.3: reading Ironvale and Brightwater off the hill**
>
> Take $t = 0.30$ for both firms and set $a = 0$. Ironvale is cyclical with specialised assets; suppose its analysts conclude that its target debt is $D^\ast = 300$. Then $\theta = t/(2D^\ast) = 0.30/600 = 0.0005$. Brightwater's cash flows are steady, and suppose its target is $D^\ast = 1200$; then $\theta = 0.30/2400 = 0.000125$. (These targets are our assumptions, chosen to illustrate; in practice they would come from the checklist of Section 6.9.)
>
> Values above $V_U$ at the target: Ironvale $0.30\times 300 - 0.0005\times 300^2 = 90 - 45 = 45$; Brightwater $0.30\times 1200 - 0.000125\times 1200^2 = 360 - 180 = 180$. Ironvale's current debt is 250 and Brightwater's is 900, so both sit below their targets. The loss from the current position is $\theta(D^\ast - D_0)^2$: Ironvale $0.0005 \times 50^2 = 1.25$, Brightwater $0.000125\times 300^2 = 11.25$.

Hold on to the two $\theta$ values. A factor of four separates them, and that factor will control the width of the zone in which the pecking order matters.
## 6.5 Layer 4: the pecking order as a price on new equity

### What the theory says

The static trade-off theory describes where a firm should end up. The pecking order theory describes how it behaves when it needs money, and why. The lecture's version: with information asymmetry between the firm and the market, external finance is more costly than internal funds, and debt is less costly than equity because its value is less sensitive to what insiders know. Firms therefore use retained earnings first, then borrow, and issue equity only as a last resort.

Chapter 5 derived this with a numerical example. Managers who know the firm is worth more than the market believes will sell shares below their true value, and the underpricing is a transfer from existing to new shareholders. The theory has two further implications that the wrap-up lecture lists separately.

**Implications for investment.** The value of a project depends on how it is financed. The lecture summarises: value equals the project's NPV minus the loss from financing. Some projects are undertaken only if funded internally or with relatively safe debt, but not if financed with risky debt or equity. Companies with less cash and more leverage are more prone to underinvest, which is the rationale for hoarding cash.

**Implications for capital structure.** If a firm follows the pecking order, its leverage ratio is the result of a series of incremental decisions, not an attempt to reach a target. High cash flow lowers the leverage ratio; low cash flow raises it. There may be good and bad times to issue equity depending on the degree of information asymmetry, and there is a rationale for hybrid instruments.

### A price tag for the friction

To place the pecking order on the same page as the trade-off theory we need a number for the cost of new equity. Define $c$ as the extra cost, per dollar of new equity raised, relative to borrowing the same dollar. It is the value transferred to new shareholders when the market misprices the shares, plus any other loss from the market's reaction to the issue.

Chapter 5's example gives one way to compute it. Assets in place are worth $A = 150$ if the firm is good, but the market, pooling good and bad types, values them at $\bar A = 100$. The project needs $I = 12$ and has present value 20. Shares worth $s(\bar A + PV)$ with $s = 12/120 = 0.10$ are sold, and the good firm's old shareholders lose $s(A - \bar A) = 0.10\times 50 = 5$ to the new ones. The cost per dollar raised is

$$
c = \frac{s\,(A - \bar A)}{I} = \frac{A - \bar A}{\bar A + PV} = \frac{50}{120} = \frac{5}{12} \approx 41.7\% .
$$

That is the cost for a good firm facing a deeply sceptical market, a large number because the example was built to make a point. In practice the price discount on seasoned equity issues is far smaller, and a firm's $c$ is whatever the true economic cost of the price hit is. The lecture insists that this be estimated: what is the real cost of the price hit versus a foregone investment or a higher expected cost of distress? In our examples we use values of 3% to 5%, an author's choice, so that the numbers are readable.

Two simplifications deserve a warning. We treat $c$ as a constant per dollar, whereas in reality it rises with the amount issued and with the quality of the firm. And we charge nothing for debt, though risky debt has a milder version of the same problem. Neither simplification changes the logic of the next section, only the numbers.

## 6.6 When two theories disagree: a model with both frictions

### The conflict

The lecture asks what to do with two theories. Sometimes both give the same recommendation. Sometimes they differ: for Massey-Ferguson, the static trade-off theory says to issue equity, and the pecking order says to issue debt. Two questions follow. Which theory better describes what firms do? Which better tells them what they should do?

The lecture's answer to the second is an integrative approach, and it is worth quoting in outline, because we are about to turn it into mathematics:

- Each theory states what is the first-order issue. For the trade-off theory it is the tax shield and distress costs; for the pecking order it is information, which affects the price of the claims you issue.
- The theories need not be incompatible: use each where it emphasises the right issues.
- When far away from the target, trade-off issues dominate. When reasonably close to the target, pecking-order issues dominate.

"Far away" and "reasonably close" are vague. The model that follows says how far is far.

### The model

> **Beyond the course: one decision, two frictions**
>
> This model is the author's construction. It is not in the lecture notes, and its numbers are illustrative.

A firm has current debt $D_0$ and a funding need $F$ (negative if it has a surplus). Define

$$
X = D_0 + F ,
$$

the debt the firm would reach if it covered the whole need by borrowing. It chooses a final debt level $D_1 \ge 0$. If $D_1 < X$ the shortfall is raised by selling equity, so the equity issue is $E = \max(0,\; X - D_1)$. If $D_1 > X$ the extra borrowing is paid out to shareholders; under MM that is costless. The value of the firm above $V_U$ is

$$
W(D_1) = \underbrace{m\,D_1 - \theta D_1^2}_{\text{trade-off hill}} \;-\; c\,E , \qquad E = \max(0,\,X - D_1).
$$

The first part is the hill of Section 6.4 (with $m = t + a$). The second is the price of new equity from Section 6.5. Write $D^\ast = m/(2\theta)$ for the peak of the hill and

$$
\delta = \frac{c}{2\theta}
$$

for a distance we call the **pecking-order band**. It grows with the cost of new equity and shrinks with the steepness of the distress cost. As a benchmark, call $V(D^\ast)$ the value that the firm could reach if equity were free, and define the **financing loss** $L = V(D^\ast) - \max_{D_1} W(D_1)$, the value that the frictions cost the firm.

> **Theorem 6.1 (the integrated financing policy)**
>
> Let $\theta > 0$, $m > 0$, $c \ge 0$ and $X$ be given (so $D^\ast = m/(2\theta) > 0$ and the constraint $D_1 \ge 0$ never binds). The value-maximising final debt $D_1^\ast$, the equity issue $E^\ast$ and the financing loss $L$ are:
>
> (i) If $X \le D^\ast$: $D_1^\ast = D^\ast$, $E^\ast = 0$, $L = 0$.
>
> (ii) If $D^\ast < X \le D^\ast + \delta$: $D_1^\ast = X$, $E^\ast = 0$, $L = \theta\,(X - D^\ast)^2$.
>
> (iii) If $X > D^\ast + \delta$: $D_1^\ast = D^\ast + \delta$, $E^\ast = X - D^\ast - \delta$, $L = \theta\delta^2 + c\,E^\ast$.

**Proof.** First, $W$ is continuous and concave: the hill $mD_1 - \theta D_1^2$ is concave, and $-c\max(0, X - D_1)$ is concave because the maximum of two linear functions is convex. A concave function is maximised where its slope changes from positive to negative, so we only have to find that point. The slope is different on the two sides of $X$.

For $D_1 > X$ there is no equity and $W'(D_1) = m - 2\theta D_1 = 2\theta (D^\ast - D_1)$.

For $D_1 < X$ we have $E = X - D_1$ and $W(D_1) = mD_1 - \theta D_1^2 - c(X - D_1)$, so
$$
W'(D_1) = m - 2\theta D_1 + c = 2\theta\,(D^\ast + \delta - D_1).
$$
In the last step we used $m = 2\theta D^\ast$ and $c = 2\theta\delta$.

*Case (i), $X \le D^\ast$.* To the left of $X$ the slope is $2\theta(D^\ast + \delta - D_1) > 0$, because $D_1 < X \le D^\ast$. To the right of $X$ the slope is $2\theta(D^\ast - D_1)$, positive until $D_1 = D^\ast$ and negative afterwards. So the peak is at $D^\ast$, which lies on the right side. No equity is issued and $L = V(D^\ast) - V(D^\ast) = 0$.

*Case (ii), $D^\ast < X \le D^\ast + \delta$.* Just left of $X$ the slope is $2\theta(D^\ast + \delta - X) \ge 0$. Just right of $X$ the slope is $2\theta(D^\ast - X) < 0$. The slope switches from non-negative to negative at $X$, so $X$ is the maximiser (a kink). Since $V(D) = V(D^\ast) - \theta(D - D^\ast)^2$ (the expansion proved in Chapter 4), $L = V(D^\ast) - V(X) = \theta(X - D^\ast)^2$.

*Case (iii), $X > D^\ast + \delta$.* Just left of $X$ the slope is $2\theta(D^\ast + \delta - X) < 0$, so the peak is in the region $D_1 < X$, where the slope vanishes at $D_1 = D^\ast + \delta$. This point is to the left of $X$, so it is consistent. Then $E^\ast = X - D^\ast - \delta$ and
$$
L = V(D^\ast) - \big[V(D^\ast + \delta) - cE^\ast\big] = \theta\delta^2 + cE^\ast ,
$$
using $V(D^\ast + \delta) = V(D^\ast) - \theta\delta^2$. ∎

*Sanity check.* The cases fit together. At $X = D^\ast + \delta$, case (ii) gives $L = \theta\delta^2$ and case (iii) gives $\theta\delta^2 + c\cdot 0$. At $X = D^\ast$, case (i) gives 0 and case (ii) gives 0. So $L$ never jumps.

### What the theorem says in words

The theorem is the lecture's integrative approach, made exact.

- **Far below the target** (case i): the trade-off theory is in charge. The firm should borrow all it needs, and keep borrowing up to the target, paying the surplus out. A pecking-order reflex of repaying debt with spare cash would be a mistake, costing $\theta$ times the squared distance to target.
- **Near the target** (case ii): the pecking order is in charge. The firm finances the whole need with debt, even though that takes it past the target, because moving back by issuing equity costs more than the small loss from being slightly too levered. The band's width $\delta$ is the exact limit of "slightly".
- **Far above the target** (case iii): the trade-off theory is back in charge. The firm borrows only up to $D^\ast + \delta$ and covers the rest with equity, because the distress cost has become steep enough to outweigh the price of new equity.

Both theories are limiting cases. If $c = 0$ then $\delta = 0$ and region (ii) disappears: the firm goes to $D^\ast$ whenever it can, and issues equity above it. If $c$ is very large, or $\theta$ very small, then $\delta$ is huge and the firm effectively never issues equity: pure pecking order.

Because $\delta = c/(2\theta)$, the band tells you which firms are pecking-order firms. Ironvale has a large $\theta$ and a narrow band; Brightwater has a small $\theta$ and a wide one (at the same $c$). That suggests that stable, cash-rich firms behave like pecking-order firms over a wide range, and fragile ones are pushed to trade-off behaviour quickly. This prediction is a consequence of our model, not a claim of the lecture.

> **Worked example 6.4: Ironvale chooses how to fund 142.5**
>
> From Worked examples 6.1 and 6.3: $D_0 = 250$, $F = 142.5$, $t = 0.30$, $a = 0$, $\theta = 0.0005$, $D^\ast = 300$. Suppose $c = 0.05$. Then $\delta = c/(2\theta) = 0.05/0.001 = 50$ and the band's top is $D^\ast + \delta = 350$.
>
> $X = D_0 + F = 250 + 142.5 = 392.5$, which is above 350: case (iii). The policy is $D_1^\ast = 350$ and $E^\ast = 392.5 - 350 = 42.5$: borrow 100 and issue 42.5 of equity.
>
> *Check by direct comparison.* The value above $V_U$ of each route is $m D_1 - \theta D_1^2 - cE$.
>
> | Route | Final debt | New equity | Value above $V_U$ |
> |---|---|---|---|
> | All debt (pure pecking order) | 392.5 | 0 | 117.75 - 77.03 = 40.72 |
> | Issue equity to reach the target | 300 | 92.5 | 45 - 4.625 = 40.375 |
> | Theorem 6.1 | 350 | 42.5 | 43.75 - 2.125 = 41.625 |
> | All equity | 250 | 142.5 | 43.75 - 7.125 = 36.625 |
>
> For all debt: $0.30\times 392.5 = 117.75$ and $0.0005\times 392.5^2 = 0.0005\times 154{,}056.25 = 77.03$. For the theorem's route: $0.30\times 350 - 0.0005\times 350^2 = 105 - 61.25 = 43.75$.
>
> The benchmark is $V(D^\ast) = 45$, so the financing loss is $45 - 41.625 = 3.375$. Check with the formula: $\theta\delta^2 + cE^\ast = 0.0005\times 2500 + 0.05\times 42.5 = 1.25 + 2.125 = 3.375$.
>
> Neither pure theory wins. The pecking-order route (all debt) loses 0.9 against the best, and the trade-off route (equity to the target) loses 1.25. The best policy is a mixture. It stops borrowing at the point where the marginal net benefit of debt, the tax shield minus the marginal distress cost, has fallen to minus the price of equity: beyond it, one more dollar of debt (in place of a dollar of new shares) loses more than $c$ in net tax-shield benefit, which is more than the extra cost $c$ of the dollar of shares it saves.

<!-- visual:f6-2 -->

Figure 6.2 shows Ironvale's hill and why the mixture wins. The curve is the value of each debt level; the dashed line below it subtracts the cost of the equity needed to end at that debt level, given a need of $X = 392.5$. The dashed line peaks at 350, to the right of the hill's own peak at 300, and the gap between them is the band $\delta = 50$. Notice that the two lines coincide to the right of 392.5, where no equity is needed.

> **Worked example 6.5: Brightwater, and why a cash cow's mistake is cheap**
>
> $D_0 = 900$, $\theta = 0.000125$, $D^\ast = 1200$, $c = 0.05$, so $\delta = 0.05/0.00025 = 200$ and the band is $[1200, 1400]$. The loss for each funding need $F$:
>
> | $F$ | $X = 900 + F$ | Case | Final debt | New equity | $L$ |
> |---|---|---|---|---|---|
> | -30 | 870 | (i) | 1200 | 0 | 0 |
> | 300 | 1200 | (i) | 1200 | 0 | 0 |
> | 400 | 1300 | (ii) | 1300 | 0 | 0.000125 × 100² = 1.25 |
> | 500 | 1400 | (ii) | 1400 | 0 | 0.000125 × 200² = 5 |
> | 700 | 1600 | (iii) | 1400 | 200 | 5 + 0.05 × 200 = 15 |
>
> With $F = -30$ Brightwater has a surplus. The theorem tells it to borrow 300 more and pay out $30 + 300 = 330$ in total. A firm that instead follows the pecking-order reflex, using the 30 to repay debt, stays at 870 and loses $\theta(1200 - 870)^2 = 0.000125\times 108{,}900 = 13.6125$ of value, a 7.6% shortfall against the peak of 180.
>
> The mirror comparison is Ironvale at the same distance above its target. Ironvale at $X = 492.5$, 142.5 beyond the band's top, has loss $1.25 + 0.05\times 142.5 = 8.375$ on a peak of only 45, or 18.6% of the value it could reach.

The numbers carry the lecture's prescriptive message. If firms follow the pecking order blindly and ignore the trade-off, cash cows end up with too little leverage and finance junkies with too much. The first mistake is a standing cost, but it can be fixed at any time: it is never too late to lever up. The second can be irreversible. Once debt is high, new equity is hard to sell, because the benefits of the new money go partly to existing creditors; this is the debt overhang of Chapter 3 and 4. Short-term debt is temporary relief that makes matters worse in the end. Our model does not contain an overhang, so its loss figure for Ironvale understates the second mistake. The asymmetry of the stakes, not the size of the numbers, is the message.

### When does each theory apply?

| Situation of the firm | Which friction dominates | What to do |
|---|---|---|
| Well below target, with spare cash flow (cash cow) | Trade-off: tax shield and discipline | Lever up and pay out; do not let cash pile up or repay debt out of habit |
| Within the band above target | Pecking order: price of new equity | Finance with retained earnings and debt; do not issue equity just to hit the target |
| Beyond the band | Trade-off: distress costs | Issue equity, cut the need, or sell assets; delay makes it harder |
| Very high information asymmetry (large $c$) | Pecking order, wide band | Wait for better times to issue, give information, consider hybrids |
| Heavy free-cash-flow or complacency problem | Agency: larger $m$ | Raise the target; use debt as discipline |
| Steep distress costs (volatile cash flows, specialised assets) | Trade-off with large $\theta$ | Lower target, narrow band; keep slack |

The next figure draws the policy for both firms: final debt as a function of $X$.

<!-- visual:f6-3 -->

In figure 6.3, each firm's line follows the target while $X$ is small, then runs along the 45-degree line (borrow everything) through the band, and finally goes flat at the band's top. Notice how much longer Brightwater's sloped segment is: 200 compared with 50.

### Experiment with the policy

The interactive lets you change the tax rate, the discipline benefit, the distress curvature, the price of new equity, the starting debt and the funding need. It reports the target, the band, the regime, and the final debt and equity issue, and compares them with the pure pecking-order and pure trade-off routes.

<!-- visual:i6-1 -->

Try the following. Set $c$ to zero and watch the band close: you have the trade-off theory. Raise $c$ and watch the band widen until a large issue becomes unnecessary. Then raise $\theta$ with $c$ fixed and watch the band narrow and the target fall together.

## 6.7 Investment depends on financing

### The assumption MM makes

Section 6.1 mentioned that the financing module takes operations as given. MM assumes the same: it holds the firm's real investment policy fixed when the capital structure changes. Under that assumption you can value a project by its NPV and then choose the financing separately. The lecture lists the opposite as one consequence of the pecking order: the value of a project depends on how it is financed, and

$$
\text{value of the project} = \text{NPV} - \text{loss from financing}.
$$

Agency problems say the same thing from another side: managers' incentives, and hence their investment behaviour, may change with the capital structure.

### The loss as a function of the funding level

In Theorem 6.1 the loss $L$ depends on the firm's debt, cash and need only through the single number $X$. Writing $L(X)$ makes that explicit:

$$
L(X) = \begin{cases} 0 & X \le D^\ast \\ \theta\,(X - D^\ast)^2 & D^\ast < X \le D^\ast + \delta \\ \theta\delta^2 + c\,(X - D^\ast - \delta) & X > D^\ast + \delta . \end{cases}
$$

Three features matter. $L$ is zero up to the target, then rises quadratically, then rises linearly with slope $c$. It is *continuous and has a continuous slope*: the slope on the quadratic piece at $X = D^\ast + \delta$ is $2\theta\delta = c$, the slope of the next piece. And it is *convex*: each extra dollar of need costs at least as much as the last. Exercise 6.16 proves these properties.

Because only $X = D_0 + F$ matters, a dollar of existing debt is as harmful as a dollar of new need, and a dollar of cash held on the balance sheet reduces $X$ by one (if the firm holds cash $S$, $X = D_0 + F - S$, ignoring the carrying cost of cash, which we do not model). That is the lecture's rationale for hoarding cash, derived.

### The accept/reject rule

A project with outlay $I$ and NPV $N$ is added to a base need $X_0$. The financing loss it causes is $L(X_0 + I) - L(X_0)$, and the value of the project to existing shareholders is

$$
N - \big[L(X_0 + I) - L(X_0)\big].
$$

A project with $0 < N$ smaller than the incremental loss is a good project that dies because of how it would have to be funded.

> **Worked example 6.6: the same project, three balance sheets**
>
> Ironvale's growth programme has outlay $I = 142.5$ and suppose its NPV is $N = 5$. Parameters as in Worked example 6.4: $D^\ast = 300$, $\theta = 0.0005$, $c = 0.05$, $\delta = 50$. Consider three versions of the firm with different opening debt and no cash, and no other need, so $X_0 = D_0$.
>
> | Opening debt $D_0$ | $X_0$ | $X_0 + I$ | $L(X_0)$ | $L(X_0 + I)$ | Loss from financing | Value of project |
> |---|---|---|---|---|---|---|
> | 100 | 100 | 242.5 | 0 | 0 | 0 | 5 |
> | 250 | 250 | 392.5 | 0 | 3.375 | 3.375 | 1.625 |
> | 350 | 350 | 492.5 | 1.25 | 8.375 | 7.125 | -2.125 |
>
> For the third row, $L(350) = 0.0005\times 50^2 = 1.25$ and $L(492.5) = 1.25 + 0.05\times(492.5 - 350) = 1.25 + 7.125 = 8.375$; the incremental loss is $8.375 - 1.25 = 7.125 = c\times I$: the firm is at the top of the band and every dollar must come from equity.
>
> The same project has value 5, 1.625 and $-2.125$. A positive-NPV project is accepted by the low-debt firm, accepted by the middle firm, and rejected by the highly levered one. Now give the third firm cash $S$, held before the project and spent on it. Cash lowers $X$ both without and with the project: $X_0 = D_0 - S$ and $X = D_0 + I - S$. With $S = 142.5$, $X_0 = 207.5$ (no loss) and $X = 350$, so the incremental loss is $L(350) - L(207.5) = 1.25$ and the project is worth $5 - 1.25 = 3.75$ instead of $-2.125$. With $S = 192.5$, $X_0 = 157.5$ and $X = 300 = D^\ast$, so the incremental loss is $0$ and the project is worth its full NPV of 5.

The cash in the last step is the "rationale for hoarding": it protects investment, not returns. Its cost, which the model ignores, is the return forgone on idle money and the temptation it creates for managers (Chapter 5's free cash flow problem). The two sides of the lecture are therefore consistent: hoarding cash helps against the information problem and hurts against the agency problem, and the right amount depends on which is larger for the firm.

<!-- visual:f6-4 -->

Figure 6.5 plots $L(X)$ for Ironvale. The horizontal line at the project's NPV of 5 shows where a project of that size is wiped out for a firm that starts at or below its target ($L(X_0)=0$): the loss $L(X_0 + I)$ reaches 5 at $X_0 + I = 425$. For a firm that starts higher, compare the *increment* $L(X_0+I) - L(X_0)$ with 5.

## 6.8 Agency problems inside the framework

The lecture ends its agency discussion with a two-sided takeaway, and Section 6.4 showed where each side enters the model. The remaining task is to see the numbers.

> **Worked example 6.7: the cost of ignoring the discipline benefit**
>
> Brightwater's analysts set $a = 0$ and get $D^\ast = 1200$. Suppose, however, that Brightwater has a real free-cash-flow problem: managers have spent poorly on acquisitions, and debt service would stop it. Suppose each dollar of debt is worth an extra $a = 0.04$ of discipline. Then $m = 0.30 + 0.04 = 0.34$ and $D^\ast = 0.34/(2\times 0.000125) = 1360$.
>
> The value at the true peak is $0.34\times 1360 - 0.000125\times 1360^2 = 462.4 - 231.2 = 231.2$. At the old target the value is $0.34\times 1200 - 0.000125\times 1200^2 = 408 - 180 = 228$. The loss from using the wrong target is $231.2 - 228 = 3.2$, which agrees with $\theta(1360 - 1200)^2 = 0.000125\times 25{,}600 = 3.2$.

A second, opposite lesson comes from the creditor-shareholder conflicts that appear when leverage is high. They are anticipated by creditors, who charge more, and so they raise $\theta$. Exercise 6.8 gives an example in which failure to account for them overstates the target by 112.5. The lecture's practical advice is that covenants can eliminate many of these problems, which in the model brings $\theta$ back down.

Finally, the lecture warns that these agency costs usually arrive in actual distress, so they are best treated as additional costs of distress rather than a separate effect. That is why we fold them into $\theta$.

## 6.9 The extended checklist and the decision recipe

### The checklist

The lecture ends its capital-structure discussion with an extended checklist. We reproduce it as a table that also says which parameter of our model each question moves, so that you can see the checklist as a way of setting $m$, $\theta$, $c$ and the need $X$.

| Question | Friction | Parameter it moves |
|---|---|---|
| Does the company benefit from the debt tax shield? Is it profitable? Does it have tax credits? | Taxes | $t$ in $m$: lower if the firm pays little tax |
| Do outside investors understand the funding needs of the firm? Would an equity issue be read as bad news? | Information | $c$ and hence the band $\delta$ |
| Does the firm have a free cash flow problem? Do managers need additional motivation and monitoring? | Agency | $a$ in $m$ |
| What is the probability of distress (volatility of cash flow)? | Distress | $\theta$ |
| What are the costs of distress: need for external funds for investment, competitive threat if pinched for cash, customers who care, assets hard to redeploy? | Distress | $\theta$, and the need $X$ |
| Is there managerial misbehaviour in distress? | Agency in distress | $\theta$ (covenants lower it) |

The lecture adds a note to the distress rows: a debt structure that is hard to renegotiate increases distress costs. It recalls Massey-Ferguson's complex debt structure. In the model this is a larger $\theta$ for the same business risk.

### A recipe

Here is the procedure the lecture describes, in the order it describes it.

1. **Forecast** the funding need $F$ and compare planned growth with sustainable growth, to see whether you are a cash cow or a finance junkie.
2. **Establish a long-run target**: run the checklist and settle on a range for $D^\ast$. It is a range, not a point.
3. **Evaluate the true economic cost of issuing equity.** What is the real size of the price hit, compared with the investment you would forego or the increase in expected distress cost if you did not issue?
4. **If you are still reluctant to issue equity**, ask whether you can reduce the cost (give information), whether it will be lower if you issue later, and whether hybrids or packages can get you there. The lecture adds a caution on the last point: MCI might have been left with too much debt.
5. **If you stray from the target, be systematic** about it. Are the benefits plausibly large relative to the costs? Beware excessive leverage: business strategy should drive financial strategy, not the other way around.

Steps 2 to 4 are what Theorem 6.1 computes. Step 3 is where $c$ comes from, step 2 is $D^\ast$, and the band $\delta$ is the exact answer to "is straying from the target worth it?".

### Rules of thumb to distrust

The lecture closes with a warning against slogans such as "never issue in a down market" or "don't knock props out from under the stock". These may make sense in some circumstances but not in all. In our model a down market raises $c$, because the price discount for issuing is larger. That widens the band $\delta = c/(2\theta)$, so the slogan is right at the margin: you will issue less equity. But "never" is wrong whenever the need is large enough to push $X$ beyond the widened band, where the distress cost outweighs the price discount. Exercise 6.10 puts numbers on this.

## 6.10 Capstone: Apex Drugs through the whole framework

The lecture finishes with a review problem about Apex Drugs and Products, using the five-year record from 1988 to 1992. The questions, in the order they are asked: describe Apex's capital structure; what factors led to it; is it optimal, using the checklist; what will its capital structure be in 1993; and what is its target in the long run? Chapter 1 treated the forecasting parts. Here we follow the whole chain.

### Describe it

Different measures of leverage should give a similar picture. In millions of dollars, Apex's cash, debt and net worth in the first and last year are:

| | 1988 | 1992 |
|---|---|---|
| Cash | 358.8 | 593.3 |
| Total assets | 1,510.9 | 2,370.3 |
| Debt (short plus long term) | 7.8 | 13.9 |
| Net worth | 991.5 | 1,472.8 |
| Debt / (Debt + Net worth) | 0.78% | 0.93% |
| Debt / Total assets | 0.52% | 0.59% |
| (Debt - Cash) / Total assets | -23.2% | -24.4% |

> **Worked example 6.8: Apex's leverage in three ways**
>
> For 1992: $13.9/(13.9 + 1472.8) = 13.9/1486.7 = 0.0093$, so 0.93%. $13.9/2370.3 = 0.0059$, so 0.59%. Net of cash, $(13.9 - 593.3)/2370.3 = -579.4/2370.3 = -0.2444$, or $-24.4\%$. Cash is $593.3/13.9 = 42.7$ times debt.
>
> All three measures say the same thing: Apex has almost no debt, and net of cash it has a negative net debt of about a quarter of its assets. The slides round the first two to 1% and the third to $-24\%$ in 1992.

### What led to it

Chapter 1 showed that in most years assets grew more slowly than the sustainable rate (about 13% to 14%), so retained earnings more than covered the investment needs. Apex never had to raise outside funds: a classic cash cow. A high $g^\ast$ came from high margins and asset turnover that offset the mechanical effect of low leverage and a high payout (about 60%). And management has made no attempt to raise leverage voluntarily.

In the language of this chapter: Apex's $X = D_0 + F$ has been far below any reasonable target for years, because its needs $F$ were negative. By Theorem 6.1, case (i), the trade-off theory is in charge: the pecking order explains why Apex has so little debt (it never needed any), but it cannot justify staying there.

### Is it optimal?

The lecture answers with the checklist. We add the effect each answer has on the target.

| Checklist question for Apex | Answer on the slide | Effect on the target |
|---|---|---|
| Would Apex benefit from tax shields? Is it profitable? | Yes | Keeps $t$ high: a shield is worth having |
| Does it have tax deductions or credits? | Not likely | Shield not already used up, so $t$ stays effective |
| Are cash flows volatile? | No | Low $\theta$ |
| Need for external funds for investment? | Not much | Low distress cost, small $X$ |
| Competitive threat if pinched for cash? | Yes | Raises $\theta$ somewhat |
| Customers and suppliers care about distress? | Not much | Low $\theta$ |
| Are assets hard to redeploy? | Not really | Low $\theta$ |

Six of the seven answers point to a high target and one points the other way. Apex is almost certainly under-levered. This is the same conclusion that Chapter 4 reached for UST. We stop at the direction; unlike our fictional firms, we have no data to put a number on $\theta$.

### 1993 and the long run

The one-year forecast of Chapter 1 assumes sales growth of 11% and a fall in the profit margin to 7%, and finds a bank plug of about $-6$ against 14 the year before: external funding needs of about $-20$, so Apex would have about 20 of excess internal funds even in a year of squeezed profits. That confirms the cash cow reading.

For the long run the slides give four reasons to expect a *lower* target leverage:

- more uncertainty (potential regulation, technological change);
- more competitive pressure (regulation may favour generic drugs);
- a need to invest more (advances in biotechnology require more R&D);
- less internally generated cash (patents expire).

In our parameters, the first two raise $\theta$ and so lower $D^\ast$. The last two raise the expected need $F$, and so $X$, which pushes the firm toward cases (ii) and (iii) where equity may have to be issued. Both point to carrying less debt. This reading of the slides in terms of $\theta$ and $X$ is ours. The slide's own conclusion is only "Lower target leverage", and Exercise 6.14 puts stylised numbers on the logic.

Notice what the chain has done. Apex looks, on the surface, like a firm that "should" borrow, since it has plenty of capacity today. The framework shows both that this is right for today's business and that the business is changing so that the capacity will shrink. That second step is a business judgement, not a financial one, which leads to the lecture's conclusion.

## 6.11 What the module adds up to

The lecture's conclusion has four sentences, and each can now be checked against numbers.

**"The bulk of the value is created on the left-hand side by making good investment decisions."** In our Ironvale example, suppose the unlevered value of the business is $V_U = 2000$ (an illustrative figure; Section 6.4 only fixed the gain above $V_U$). The best capital structure adds 45 to it, which is 2.25%. A shortfall of only 5% in the operating value of the business would cost $0.05\times 2000 = 100$, more than twice the whole gain from optimising the capital structure. Financing is worth getting right, but it is a second-order lever compared with the assets.

**"You can destroy much value by mismanaging your right-hand side."** Ironvale's financing loss of 3.375 is small, but a project of low NPV can be killed by it (Worked example 6.6), and our model contains no debt overhang, which can be far worse. The right-hand side cannot create the value, but it can block the left side from doing so.

**"You cannot make sound financial decisions without knowing the implications for the business."** Every parameter in the model is a fact about the business: $\theta$ about its cash-flow volatility and assets, $a$ about its management, $F$ about its growth plan, $c$ about how well outsiders understand it.

**"Finance is too serious to leave it to finance people."** The theory gives you the structure of the argument; the inputs must come from people who know the operations.

> **Key idea: the integrated view**
>
> No single theory is the framework. Use the MM filter to find out which friction an argument depends on. Use the trade-off theory (with agency effects) to set the target. Use the pecking order to decide how tolerant to be near the target. Use the forecast to size the problem, and put the business first.

## 6.12 Exercises

1. **(Concept)** For each argument, state what makes it wrong or incomplete under MM and which friction, if any, could rescue it. (a) "Our debt costs 5% and our equity 12%, so borrowing more lowers our cost of capital." (b) "Borrowing more lets us deduct more interest." (c) "Our shares have run up, so we should issue equity now." (d) "Take on debt so that managers cannot waste the cash." (e) "Buying back shares with borrowed money will raise EPS."
2. **(Computation)** A firm has 80 shares at 25 each and earnings of 200. It issues 40 shares at 25 to build a low-risk plant earning 70 a year forever. (a) Find EPS before and after. (b) If the plant's required return is 7%, show that the share price stays at 25. (c) If its required return is 5%, find the new share price.
3. **(Computation)** A firm has assets 800, net worth 400, debt 200 and payables 200. Net income is 48 and payout is 50%. (a) Find $g^\ast$. (b) The firm plans 15% asset growth, with payables growing in proportion. Find the funding need $F$ and the ratio $g/g^\ast$. (c) Show that at $g = g^\ast$ the need is exactly the new debt that keeps $A/NW$ constant.
4. **(Computation)** Compute Apex's three leverage measures for 1990 (debt 13.7, net worth 1,178.0, assets 1,862.2, cash 436.6). Compare the cash-to-debt multiple with 1992.
5. **(Computation)** A firm has $t = 0.25$, $a = 0$, $\theta = 0.0004$, $c = 0.04$ and debt $D_0 = 200$. Find $D^\ast$ and $\delta$, and apply Theorem 6.1 to needs $F = 80$, 150 and 250: give the case, final debt, equity issue and loss in each.
6. **(Concept)** Starting from the firm of Exercise 6.5, find $D^\ast$ and $\delta$ if (a) $\theta$ doubles to 0.0008; (b) $t$ falls to 0.15; (c) $c$ doubles to 0.08. Which of these changes the band but not the target?
7. **(Computation)** For the firm of Exercise 6.5, suppose a free-cash-flow problem adds $a = 0.05$. Find the new target and the loss from ignoring $a$.
8. **(Computation)** Ironvale ($t = 0.30$, $\theta = 0.0005$, so $D^\ast = 300$) learns that, without covenants, creditor-shareholder conflicts raise $\theta$ to 0.0008. Find the new target, the value above $V_U$ at 300 and at the new target, and the loss from staying at 300. How does $\delta$ change if $c = 0.05$?
9. **(Application)** The firm of Exercise 6.5 considers a project with outlay $I = 250$ and NPV $N = 3$. Find its value to shareholders if (a) $D_0 = 200$ and no cash; (b) $D_0 = 200$ and cash of 250; (c) $D_0 = 100$ and no cash.
10. **(Concept)** In the firm of Exercise 6.5 a down market raises $c$ from 0.04 to 0.10. Find the equity issue for needs giving $X = 400$ and $X = 450$ before and after, and the loss at $X = 450$ with $c = 0.10$. Is "never issue equity in a down market" a good rule?
11. **(Application)** Kelder is a cash cow with $t = 0.30$, $\theta = 0.0002$, $c = 0.03$, $D_0 = 300$ and a surplus of 40 ($F = -40$). Write the recommended policy, and the loss if it follows the pecking-order reflex of repaying debt. Then find the policy and loss if instead it has a need $F = 700$.
12. **(Concept)** A regulated electricity utility and an early-stage biotech company each need to raise money. Using the checklist of Section 6.9, say which has the higher target leverage and which has the wider pecking-order band, and why.
13. **(Computation)** For Ironvale with $X = 392.5$, find the policy and loss if (a) $c = 0$; (b) $c = 1$. What do the two answers say about the two pure theories?
14. **(Application)** A drug company has $t = 0.30$, target $D^\ast = 400$ and $c = 0.05$. It has $D_0 = 100$ and expects a need $F = 300$. New regulation and generic competition double its distress curvature $\theta$. Compare the loss before and after. What happens to the loss if it had started with $D_0 = 0$?
15. **(Derivation)** For the firm of Exercise 6.5 with $X = 450$, compute $W$ directly at $D_1 = 362.5$, at 350 and at 375, and verify that the loss agrees with $\theta\delta^2 + cE^\ast$. Then show that for any $\varepsilon$ with $D^\ast + \delta + \varepsilon \le X$, moving the final debt from the optimum by $\varepsilon$ in case (iii) costs exactly $\theta\varepsilon^2$.
16. **(Proof)** Prove that $L(X)$ is continuous, has a continuous derivative, is convex, and is non-decreasing. Deduce that a dollar of extra existing debt cannot cost less than a dollar of extra funding need.

### Solutions

> **Solution 6.1**
>
> (a) Under MM debt is not cheaper, because cheap debt makes equity riskier and the required return on equity rises (Chapter 2); the cost of capital is unchanged. It could be rescued by a tax shield or by agency discipline, with a size to estimate. (b) The deduction is real but not free: MM with corporate taxes adds $tD$ of value, but expected distress costs rise with $D$, so the argument needs the trade-off. Friction: taxes, offset by distress. (c) Under MM the price is fair, so timing does not matter. The argument works only if managers know more than the market, an information friction, and then the cost of the discount must be compared with the alternatives. (d) Wrong under MM, since managers are assumed to act for shareholders. It relies on the agency friction (free cash flow); its size depends on how much is wasted. (e) The EPS fallacy: EPS rises mechanically but the earnings are riskier, so the price does not rise. A friction, such as a tax shield, would be needed to create value.

> **Solution 6.2**
>
> (a) Before: $200/80 = 2.50$. After: earnings are $200 + 70 = 270$ and shares 120, so EPS $= 270/120 = 2.25$, down 10%.
>
> (b) At 7% the plant is worth $70/0.07 = 1000$, equal to its cost. Value after the issue is $80\times 25 + 1000 = 3000$, and $3000/120 = 25$.
>
> (c) At 5% the plant is worth $70/0.05 = 1400$ with NPV $400$. Value is $2000 + 1400 = 3400$, price $3400/120 = 28.33$, up 13.3%, even though EPS still falls to 2.25.

> **Solution 6.3**
>
> (a) $ROE = 48/400 = 12\%$; $g^\ast = 0.5\times 12\% = 6\%$.
>
> (b) $\Delta A = 0.15\times 800 = 120$. Retained earnings $= 0.5\times 48 = 24$. Payables rise by $0.15\times 200 = 30$. $F = 120 - 24 - 30 = 66$. The ratio $g/g^\ast = 15/6 = 2.5$: a finance junkie.
>
> (c) At $g = 6\%$: $\Delta A = 48$, retained 24, payables +12, so $F = 48 - 24 - 12 = 12$. New debt of 12 is 6% of 200. Then debt 212, payables 212, net worth 424, assets 848: $A/NW = 848/424 = 2 = 800/400$.

> **Solution 6.4**
>
> For 1990: $13.7/(13.7 + 1178.0) = 13.7/1191.7 = 1.15\%$; $13.7/1862.2 = 0.74\%$; $(13.7 - 436.6)/1862.2 = -422.9/1862.2 = -22.7\%$. Cash over debt is $436.6/13.7 = 31.9$ in 1990, against 42.7 in 1992: the cash cushion relative to debt grew.

> **Solution 6.5**
>
> $D^\ast = t/(2\theta) = 0.25/0.0008 = 312.5$. $\delta = c/(2\theta) = 0.04/0.0008 = 50$. The band's top is 362.5. $V(D) = 0.25D - 0.0004D^2$, so $V(D^\ast) = 78.125 - 39.0625 = 39.0625$.
>
> $F = 80$: $X = 280\le 312.5$, case (i). Final debt 312.5 (borrow 112.5, which covers the need of 80 and leaves 32.5 to pay out). No equity, $L = 0$.
>
> $F = 150$: $X = 350$, case (ii). Final debt 350, no equity, $L = 0.0004\times 37.5^2 = 0.5625$. Check: $V(350) = 87.5 - 49 = 38.5$ and $39.0625 - 38.5 = 0.5625$.
>
> $F = 250$: $X = 450 > 362.5$, case (iii). Final debt 362.5, equity $450 - 362.5 = 87.5$, $L = 0.0004\times 2500 + 0.04\times 87.5 = 1 + 3.5 = 4.5$.

> **Solution 6.6**
>
> (a) $D^\ast = 0.25/0.0016 = 156.25$ and $\delta = 0.04/0.0016 = 25$: both halve. (b) $D^\ast = 0.15/0.0008 = 187.5$; $\delta = 50$ unchanged. (c) $D^\ast = 312.5$ unchanged; $\delta = 0.08/0.0008 = 100$. A change in $c$ alters the band but not the target. Since $\delta = c/(2\theta)$ does not contain $t$, a change in $t$ alters the target but not the band.

> **Solution 6.7**
>
> $m = 0.25 + 0.05 = 0.30$, so $D^\ast = 0.30/0.0008 = 375$. $V(375) = 0.30\times 375 - 0.0004\times 375^2 = 112.5 - 56.25 = 56.25$. At the old target, $V(312.5) = 0.30\times 312.5 - 0.0004\times 312.5^2 = 93.75 - 39.0625 = 54.6875$. The loss is $56.25 - 54.6875 = 1.5625$, which agrees with $\theta(375 - 312.5)^2 = 0.0004\times 3906.25 = 1.5625$.

> **Solution 6.8**
>
> New target $D^\ast = 0.30/0.0016 = 187.5$. $V(300) = 0.30\times 300 - 0.0008\times 300^2 = 90 - 72 = 18$. $V(187.5) = 56.25 - 0.0008\times 35{,}156.25 = 56.25 - 28.125 = 28.125$. Loss $= 10.125$, which equals $\theta(300 - 187.5)^2 = 0.0008\times 12{,}656.25 = 10.125$. The old target overstates the new one by $300 - 187.5 = 112.5$. The band changes from $0.05/0.001 = 50$ to $0.05/0.0016 = 31.25$. Covenants that bring $\theta$ back to 0.0005 restore the target 300.

> **Solution 6.9**
>
> The firm has $D^\ast = 312.5$, $\delta = 50$, $\theta = 0.0004$, $c = 0.04$.
>
> (a) $X_0 = 200$, $X = 450$. $L(200) = 0$ (below the target). $L(450) = 4.5$ (Solution 6.5). The loss from financing is 4.5, so the value is $3 - 4.5 = -1.5$: reject, although NPV is positive.
>
> (b) With cash 250 held beforehand, $X_0 = 200 - 250 = -50$ and $X = 200 + 250 - 250 = 200$. Both are below the target, so $L(-50) = L(200) = 0$, the incremental loss is 0 and the value is 3: accept.
>
> (c) $X_0 = 100$, $X = 350$. $L(100) = 0$ and $L(350) = 0.5625$. Value $= 3 - 0.5625 = 2.4375$: accept.

> **Solution 6.10**
>
> With $c = 0.10$, $\delta = 0.10/0.0008 = 125$ and the top of the band is $312.5 + 125 = 437.5$.
>
> $X = 400$: with $c = 0.04$ the top is 362.5, so debt 362.5 and equity $37.5$. With $c = 0.10$, $400\le 437.5$ so the firm borrows everything: debt 400, equity 0.
>
> $X = 450$: with $c = 0.04$, equity is $87.5$. With $c = 0.10$ the final debt is 437.5 and equity $12.5$. The loss is $\theta\delta^2 + cE = 0.0004\times 15{,}625 + 0.10\times 12.5 = 6.25 + 1.25 = 7.5$.
>
> The rule is right in direction: a costlier market means less equity (37.5 down to 0, and 87.5 down to 12.5). It is wrong as "never": at $X = 450$ some equity is still issued, and for needs beyond 437.5 the issue grows one-for-one.

> **Solution 6.11**
>
> $D^\ast = 0.30/0.0004 = 750$, $\delta = 0.03/0.0004 = 75$, band top 825. $F = -40$ gives $X = 260\le 750$: case (i). Final debt 750: borrow 450 more and pay out $40 + 450 = 490$. Loss 0.
>
> The reflex of repaying 40 of debt leaves debt at 260. $V(750) = 225 - 112.5 = 112.5$ and $V(260) = 78 - 13.52 = 64.48$, a loss of 48.02, which equals $\theta(750 - 260)^2 = 0.0002\times 240{,}100 = 48.02$.
>
> For $F = 700$: $X = 1000 > 825$, case (iii). Final debt 825, equity 175, $L = 0.0002\times 75^2 + 0.03\times 175 = 1.125 + 5.25 = 6.375$.

> **Solution 6.12**
>
> The utility: stable, regulated cash flows (low volatility), large taxable profits (tax shield useful), tangible and redeployable assets, little information asymmetry about a standardised business. Low $\theta$, high $t$: high target. Low $c$, but because $\theta$ is small the ratio $\delta = c/(2\theta)$ is large: a wide band.
>
> The biotech: no profits yet (the shield cannot be used), volatile or binary cash flows, assets that are mostly knowledge and worth little if the firm fails, large investment needs, and high information asymmetry. High $\theta$ and low $t$: low target, near zero. High $c$ widens the band and high $\theta$ narrows it; and because the need $X$ is large relative to the small target it can carry, $X$ is likely to lie beyond the band, so it will issue equity.
>
> Strictly, the band width of the biotech depends on the ratio of its $c$ to its $\theta$, and we only know that both are large. The conclusion on the target is firm; the conclusion on the band is a judgement.

> **Solution 6.13**
>
> $\theta = 0.0005$, $D^\ast = 300$, $X = 392.5$.
>
> (a) $c = 0$ gives $\delta = 0$. Case (iii): final debt $D^\ast = 300$, equity $92.5$, $L = \theta\cdot 0 + 0\times 92.5 = 0$. Pure trade-off theory: go to the target, issue equity for the rest, and the issue is costless.
>
> (b) $c = 1$ gives $\delta = 1/0.001 = 1000$, and the band top is 1300, above 392.5. Case (ii): final debt 392.5, no equity, $L = 0.0005\times 92.5^2 = 0.0005\times 8556.25 = 4.278$. Pure pecking order: borrow everything, accept the overshoot of 92.5.
>
> The two pure theories are the two ends of the same formula. The static trade-off theory is the limit of a free equity market; the pecking order is the limit of one so costly that equity is never issued unless the need is huge.

> **Solution 6.14**
>
> Before: $\theta = 0.30/800 = 0.000375$, $\delta = 0.05/0.00075 = 66.67$, and $X = 100 + 300 = 400 = D^\ast$, the boundary of case (i) (also the left end of case (ii)), so $L = 0$.
>
> After: $\theta = 0.00075$, $D^\ast = 0.30/0.0015 = 200$, $\delta = 0.05/0.0015 = 33.33$, band top 233.33. $X = 400$ is far above, case (iii): equity $= 400 - 233.33 = 166.67$ and $L = 0.00075\times 33.33^2 + 0.05\times 166.67 = 0.833 + 8.333 = 9.167$.
>
> With $D_0 = 0$: $X = 300$, equity $66.67$, $L = 0.833 + 3.333 = 4.167$. Starting with no debt would have cut the loss by about 5. That is the lecture's message about companies with less cash and more leverage: the lower the debt carried into a period of high need, the lower the cost of financing it.

> **Solution 6.15**
>
> $V(D) = 0.25D - 0.0004D^2$ and $c = 0.04$, $X = 450$.
>
> $D_1 = 362.5$: $V = 90.625 - 52.5625 = 38.0625$; $E = 87.5$; $W = 38.0625 - 3.5 = 34.5625$. The benchmark is $39.0625$, so $L = 4.5 = \theta\delta^2 + cE^\ast = 1 + 3.5$.
>
> $D_1 = 350$: $V = 38.5$, $E = 100$, $W = 38.5 - 4 = 34.5$. $D_1 = 375$: $V = 93.75 - 56.25 = 37.5$, $E = 75$, $W = 37.5 - 3 = 34.5$. Both are lower than 34.5625 by 0.0625 $= \theta\times 12.5^2$.
>
> In general, for $D_1 < X$ we have $W(D_1) = V(D_1) - c(X - D_1)$. Write $D_1 = D^\ast + \delta + u$. Then $W$ is a quadratic in $u$ with leading coefficient $-\theta$ and slope $0$ at $u = 0$ (by the slope formula in the proof), so $W(D^\ast + \delta + u) = W(D^\ast + \delta) - \theta u^2$. Moving by $\varepsilon$ costs $\theta\varepsilon^2$ (valid while $D_1 \le X$).

> **Solution 6.16**
>
> The three pieces of $L$ are $0$, $\theta(X - D^\ast)^2$ and $\theta\delta^2 + c(X - D^\ast - \delta)$.
>
> *Continuity.* At $X = D^\ast$: $0$ and $\theta\cdot 0 = 0$ agree. At $X = D^\ast + \delta$: $\theta\delta^2$ and $\theta\delta^2 + c\cdot 0$ agree.
>
> *Continuous derivative.* The slopes of the pieces are $0$, $2\theta(X - D^\ast)$ and $c$. At $X = D^\ast$ the first two are $0$ and $0$. At $X = D^\ast + \delta$ they are $2\theta\delta = c$ and $c$. They match, because $\delta = c/(2\theta)$.
>
> *Convexity and monotonicity.* The slope is $0$ on the first piece, rises linearly from $0$ to $c$ on the second, and is constant at $c$ on the third. It is never negative and never decreasing, so $L$ is non-decreasing and convex.
>
> *Consequence.* $L$ depends on $D_0$ and $F$ only through $X = D_0 + F$, and the slope in either is $L'(X) \ge 0$. A dollar added to $D_0$ moves $X$ by exactly as much as a dollar added to $F$, so the cost is identical.

## 6.13 Summary

The financing module has five ingredients, and the wrap-up lecture's contribution is to tell you which to use when. Forecasting sizes the need. MM is a filter: ask why an argument fails in a frictionless world and which friction rescues it. The static trade-off theory, with agency effects, sets a target range. The pecking order explains how costly it is to move toward the target by issuing equity. Agency considerations shift the target and the cost of distress.

Our integrated model makes the lecture's phrase "far from target, trade-off issues dominate; close to target, pecking-order issues dominate" exact. With target $D^\ast = m/(2\theta)$ and band $\delta = c/(2\theta)$, a firm whose all-debt level is $X$ borrows to the target if $X \le D^\ast$, borrows everything if $X$ is within the band, and otherwise stops at $D^\ast + \delta$ and issues equity. The financing loss depends only on $X$, so existing debt, new need and cash all enter on the same footing, and a project's value is its NPV minus the incremental loss. The model is the author's construction, with quadratic distress costs and a constant equity-issue cost, and it contains neither debt overhang nor adverse-selection dynamics.

What to remember:

- MM is a tool for finding the frictions behind an argument, not a claim that financing is irrelevant.
- The target is a range, and being off by a distance $d$ costs $\theta d^2$.
- A cash cow that follows the pecking order blindly ends up under-levered, which is fixable; a finance junkie that follows it ends up over-levered, which may not be.
- The band is wide for stable firms, narrow for fragile ones.
- Hoarding cash protects investment from the cost of finance, at the price of free-cash-flow agency problems.
- The bulk of value is created on the left-hand side, and financial policy should support the business strategy.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003: [course page](https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/).
- Lecture 10, "Wrap-Up of the Financing Module" (Dirk Jenter): overview of financing, general dynamics, MM, trade-off theory, pecking order, agency problems, extended checklist and conclusion.
- Lecture 10 slides, "Wrap-up of Financing" (Katharina Lewellen, March 11, 2003): the financial-forecasting approach, the four statements to evaluate, the integrative approach, and the Apex Drugs and Products review (leverage measures, sustainable growth, the 1993 forecast and the long-run target).
- Earlier lectures of the same course, for results used here and developed in Chapters 1 to 5 of this book: capital structure lectures 1 to 3 and the UST, Massey-Ferguson and MCI case handouts.
- The Higgins reading "Don't Talk to Deere & Company About Market Signaling" is cited on a slide but is not part of the retained course materials and was not used.
- Beyond the course: the integrated model of Section 6.6 (Theorem 6.1), the financing loss function of Section 6.7, the firms Ironvale, Brightwater and Kelder and all their numbers, the exercises on them, and the parameter mapping of the checklist are the author's constructions. The exercises on Apex use figures from the lecture slides.
