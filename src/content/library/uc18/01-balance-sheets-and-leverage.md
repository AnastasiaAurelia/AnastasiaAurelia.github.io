## 1.1 A small loss, a large failure

In the autumn of 2008 the world economy entered its deepest recession since the 1930s, and the trigger was not a war, a drought or a collapse in the demand for cars. It was a fall in the price of one class of assets, American subprime mortgages, that was small compared with the total wealth of the financial system. How can a loss that is small relative to the system's assets bring the whole system down? The answer is arithmetic about balance sheets, and the arithmetic is simple enough that you can do it with a pencil. This chapter does it.

MIT's 14.02 *Principles of Macroeconomics* (Spring 2014, Francesco Giavazzi) opens Part 1 with exactly this question: why did a failure of the financial system, of banks in particular, produce the largest recession since the Great Depression? The course's answer is that the financial system is the core of the economy. We cannot understand how shocks and policies reach households and firms unless we understand banks. The course builds that understanding from four small models: leverage (this chapter), moral hazard (Chapter 2), maturity mismatch (Chapter 3), and borrowing constraints that amplify shocks (Chapter 5). Part 2 of the course, covered in the later chapters of this book, then turns to the traditional macroeconomics of output, money, unemployment and policy.

The tools of this chapter are the ones the lecture notes list under the heading "Understanding banks": **balance sheets**, **leverage**, and **non-linearities**. A balance sheet is an inventory of what an institution owns and owes. Leverage measures how thin the cushion between those two lists is. Non-linearity is the surprise: a bank's fate is not proportional to the size of its losses. Lose 99 percent of your capital and you are weakened but alive; lose 101 percent and you are bankrupt, and the extra two percentage points change everything. By the end you will be able to:

- write the balance sheet of a household, a firm or a bank and read its solvency off it;
- compute leverage, the critical asset return below which a bank fails, and the probability of failure when the return is random;
- explain value at risk and why the leverage a bank can safely carry depends on market volatility;
- explain why a bank that responds to a loss by shrinking can turn its own loss into a loss for everybody, and compute how bad it gets under a transparent model.

Throughout, the numbers are in whatever unit the example states (thousands or billions of dollars). Interest payments are ignored unless an exercise says otherwise; that is the lecture's simplification too.

## 1.2 What a balance sheet is

### The real problem

You are starting a company. It needs 100 thousand dollars to begin. You have 10 thousand of your own. You borrow the other 90 thousand from a bank. You spend 95 thousand on the business itself, and you leave 5 thousand in the bank account as a cushion in case something small goes wrong. How risky is your position?

You cannot answer from the business plan alone. You need two lists: what you hold, and who has a claim on it. The lecture explains it "to your younger brother" in four phrases. The list of **assets** is "money working for you" (the 95 thousand in the business) plus "saving for a rainy day" (the 5 thousand cushion). The list of **liabilities** is "other people's money" (the 90 thousand borrowed) plus "your own skin in the game" (your 10 thousand).

### Definitions and notation

Accountants give these phrases names. **Debt** is other people's money that must be repaid, and we write $D$. **Equity**, also called **capital** or **net worth**, is your own skin in the game, and we write $K$. Reserves are the savings held for a rainy day (cash and other safe assets). The total size of the balance sheet we write $L$, because it is the total of the liabilities side:

$$
L = D + K .
$$

Since you can only own what has been paid for by someone, the assets side adds to the same number $L$. A balance sheet always balances, because **equity is defined as the difference**: $K = L - D$, assets minus debt. Equity is not a pot of money kept in a drawer. It is a residual, the part of the assets that belongs to the owner after the creditors' claims are honoured.

The central measure of this chapter is **leverage**, the number of dollars of assets held per dollar of own capital:

$$
\lambda = \frac{\text{Assets}}{\text{Equity}} = \frac{L}{K}.
$$

The symbol $\lambda$ is the Greek letter lambda. Two facts follow at once. First, if $K > 0$ (leverage is only meaningful for positive equity) then $\lambda \ge 1$ exactly when $D \ge 0$, and $\lambda = 1$ means no debt at all. Second, since $L = D + K$ we have $\lambda = 1 + D/K$: leverage is one plus the debt-to-equity ratio.

> **Worked example 1.1: the start-up**
>
> Assets: 95 invested in the company, 5 in the bank, total $L = 100$. Liabilities: $D = 90$, $K = 10$. Leverage: $\lambda = 100/10 = 10$.
>
> Your equity is the buffer against loss. If the business assets lose 4 (about 4.2 percent of the 95), the assets fall to 96, debt is still 90, and equity is $96 - 90 = 6$. If they lose 10, equity is exactly 0 and you have lost everything you put in. If they lose 12, equity is $-2$: the bank, not you, absorbs the last 2, and you are bankrupt.
>
> Notice the proportions: a loss of only 10.5 percent of the money working in the business ($10/95$) erases 100 percent of your capital. Leverage 10 means that each 1 percent change in the value of total assets moves equity by 10 percent.

The last sentence of the example is the heart of the matter. We prove it in general in Section 1.4. The lecture states the consequence in one line: the smaller the buffer, the smaller the losses you can withstand before going bankrupt.

### Where the analogy fails

"Skin in the game" suggests that equity is a fixed amount you put in at the start. In reality equity moves every day with the market value of the assets, which is why a balance sheet is a picture at one date, not a permanent fact. The analogy also hides the difference between a stock and a flow. A balance sheet records a **stock**: values at one instant. Income and loan repayments are **flows**. The next section shows a family that looks perfectly healthy by its flows and is bankrupt by its stock.

## 1.3 A household balance sheet, and why "broke" has two meanings

### The example from the lecture

The household is the simplest case to read. The lecture's family has bought a house financed by a mortgage. The balance sheet, in thousands of dollars:

| Assets | | Liabilities | |
|---|---|---|---|
| House | 1000 | Mortgage | 900 |
| Stocks | 50 | Net worth (equity) | 160 |
| Bank deposits | 10 | | |
| **Total** | **1060** | **Total** | **1060** |

The family put down 100 and borrowed 900. Its net worth is 160: the 100 of equity in the house plus 60 in stocks and deposits. Its leverage is $1060/160 = 6.625$.

### A fall in house prices

Suppose house prices fall by 30 percent. The house is now worth 700. The debt does not shrink, because a mortgage is a promise to repay a fixed sum. The assets fall by 300 and so does equity:

$$
\text{net worth} = 160 - 300 = -140 .
$$

You can check this against the balance sheet: assets $700 + 50 + 10 = 760$, liabilities $900$, so equity is $760 - 900 = -140$. The family is *broke* in the balance-sheet sense: if it sold everything it owns it could not repay the mortgage.

Here is the second lesson. If the interest rate on the mortgage has not changed, the family can still make every monthly payment. Looking only at flows (monthly income against monthly instalments) you would never have guessed it was in trouble. The problem is not cash flow but **too much debt relative to equity**. The lecture asks what would have happened if leverage had been 2 instead of 6.625. Take the same assets, 1060, but with debt of 530 and net worth of 530, so $\lambda = 2$. After the same 300 loss the net worth is $530 - 300 = 230$, still positive. The family would have needed the house to fall by $530/1000 = 53$ percent to be wiped out, instead of 16 percent ($160/1000$). Same shock, different leverage, completely different outcome.

### What "broke" means in practice: who absorbs the loss?

The family's negative net worth of $-140$ must fall on someone. The lecture follows the loss to the bank that made the loan. Suppose the bank's balance sheet is the mirror image of the household's mortgage: assets 900 (the mortgage), liabilities 760 of deposits and 140 of its own equity.

**Non-recourse loan.** Suppose the contract is *non-recourse*: if the borrower defaults, the bank has the right to take the house and nothing else. The family can hand over the keys and walk away (the lecture's name for it is the "you walk away" solution). The family keeps its stocks and deposits, so its net worth becomes 60. The bank gets a house worth 700 in place of a mortgage book worth 900: it has lost 200. Its equity was only 140, so

$$
\text{bank equity} = 140 - 200 = -60 :
$$

its assets, 700, are below its deposits, 760. The bank is insolvent. The household's loss was capped at what the house was worth, and the rest of the loss was moved to the bank and, through the bank, to its depositors.

**Recourse loan.** Suppose instead the contract lets the bank claim all of the family's assets. The bank seizes the house (700) and the remaining 60 of stocks and deposits, so its assets are 760, equal to its deposits. Its equity is exactly 0: it survives, barely. The household's net worth is 0.

> **Worked example 1.2: the same price fall, two contracts**
>
> House 1000, mortgage 900, other household assets 60, bank equity 140, bank deposits 760. House price falls 30 percent.
>
> Non-recourse: bank recovers 700, equity $= 700 - 760 = -60$; household keeps 60.
>
> Recourse: bank recovers $700 + 60 = 760$, equity $= 0$; household keeps 0.
>
> In both cases the same 300 of house value has disappeared; the contract only decides who bears how much of it. Together the family and the bank began with net worth $160 + 140 = 300$. Non-recourse, they end with $60 + (-60) = 0$. Recourse, they end with $0 + 0 = 0$. The totals agree. Under non-recourse the bank's share of the loss is 200, more than its 140 of equity, so the excess 60 falls on its depositors.

The general principle: a balance sheet shows who is *first* in line to lose. Equity is first; creditors are next. A loss only reaches the creditors when it exceeds the equity beneath them. The bank of the example was a creditor of the family, and the bank's own depositors are creditors of the bank. A chain of balance sheets passes losses along until some equity buffer is large enough to absorb them.

### Amplification through household leverage

Leverage also magnifies *gains*, and the lecture notes (the later "Crisis: Where Are We?" slides) show the effect with house prices. A household has a house worth 100, debt 90, equity 10: leverage 10. House prices rise by 1, so the house is worth 101 and equity is 11. Leverage has dropped to $101/11 \approx 9.18$. The household feels richer and wants to return to leverage 10. Equity is 11, so target assets are $10 \times 11 = 110$: it borrows 9 more and spends them. Debt becomes 99, and the balance sheet shows the house 101 plus 9 of cash against debt 99 and equity 11.

A 1 dollar rise in the house price has led to 9 dollars of extra spending, because leverage is 10 and $10 - 1 = 9$. That is the household version of amplification, and it explains how a house-price boom can fuel consumption (Chapter 16 returns to household debt). Reverse the arrows and a price fall forces cuts in spending. Section 1.9 develops the reverse process for banks.

> **Warning: limits of the household story.** The numbers above treat the house price as the only thing that changes, interest as zero and the target leverage of 10 as a fixed habit. The 9-for-1 multiplier shows how large the effect can be under those assumptions. It is an illustration of arithmetic, not a measured spending propensity. Chapter 14 studies how actual consumption depends on wealth.

## 1.4 The balance sheet of a bank, and why leverage amplifies

### Setting up the bank

Now the bank. A bank has debt $D$, mostly deposits, and equity $K$ (also called its capital). Its liabilities total $L = D + K$, and its assets total the same $L$. It holds two kinds of assets: loans and other investments, which are risky and "work for it", and reserves, which are safe and sit in the vault for a rainy day.

Let $\alpha$ be the fraction of total assets invested in the risky asset. Then $\alpha L$ is risky and $(1-\alpha)L$ is reserves. For each dollar invested today the bank receives $p$ dollars tomorrow, where $p$ is a random variable. We assume $p \ge 0$ (you cannot lose more than the whole investment) and $E(p) \ge 1$, so on average investing does not lose money, but with some probability $p < 1$. Throughout, $K > 0$, $L > 0$ and $0 < \alpha \le 1$ today. Reserves return exactly what was put in. Today's balance sheet and the expected shape of tomorrow's are:

| Today: assets | | Today: liabilities | |
|---|---|---|---|
| Reserves | $(1-\alpha)L$ | Debt (deposits) | $D$ |
| Risky investments | $\alpha L$ | Capital | $K$ |

| Tomorrow: assets | | Tomorrow: liabilities | |
|---|---|---|---|
| Reserves | $(1-\alpha)L$ | Debt (deposits) | $D$ |
| Risky investments | $p\,\alpha L$ | Capital | $K + (p-1)\alpha L$ |

Why is tomorrow's capital $K + (p-1)\alpha L$? Debt is a fixed promise, so it stays at $D$. Total assets tomorrow are $(1-\alpha)L + p\alpha L$. Capital is the residual:

$$
\begin{aligned}
K_{\text{tomorrow}} &= (1-\alpha)L + p\alpha L - D \\
&= (1-\alpha)L + p\alpha L - (L - K) \\
&= K + p\alpha L - \alpha L \\
&= K + (p-1)\alpha L .
\end{aligned}
$$

This is the equation behind the lecture's remark that banks hold capital to absorb losses or gains on their assets. Tomorrow's capital equals today's capital plus the realised gain $(p-1)\alpha L$, which is a *loss* when $p < 1$. (Sanity check with the start-up: $K = 10$, $\alpha L = 95$, if $p = 0.9$ then $K_{\text{tomorrow}} = 10 + (-0.1)(95) = 0.5$. Directly: assets $0.9 \times 95 + 5 = 90.5$, minus debt 90 gives 0.5. They agree.)

### Leverage as a multiplier

The bank's **leverage ratio** is $\lambda = L/K$, total assets divided by capital, as for the household. Dividing the change in capital by capital gives the **return on equity**:

$$
\frac{K_{\text{tomorrow}} - K}{K} = \frac{(p-1)\alpha L}{K} = (p-1)\,\alpha\lambda .
$$

The return on the risky asset, $p - 1$, is multiplied by $\alpha\lambda$: the amount of risky assets per dollar of capital. In the special case $\alpha = 1$ (everything risky) the multiplier is just $\lambda$, which proves the claim from Worked example 1.1: each 1 percent move in total assets moves equity by $\lambda$ percent.

This product $\alpha\lambda = \alpha L/K$ will appear again and again. We call it the **risk exposure** per unit of capital and give it its own letter, $e = \alpha\lambda$. It is not a name used in the lecture notes, it is a convenient abbreviation for the combination the lecture's formulas keep producing.

> **Worked example 1.3: a two percent gain at leverage 5**
>
> An exam question (14.02 Exam 1, true/false) asks whether a bank with capital 10 and leverage 5, paying no interest on its debt, earns a 10 percent return on capital when asset prices rise 2 percent.
>
> Total assets $L = 5 \times 10 = 50$, debt $D = 40$. Assets rise 2 percent to 51, debt is still 40, capital is 11. The return on capital is $(11-10)/10 = 10$ percent. By the formula: $(p - 1)\alpha\lambda = 0.02 \times 1 \times 5 = 0.10$. The statement is true.
>
> The same arithmetic with a 2 percent *fall* gives $-10$ percent: a bank at leverage 5 turns a 2 percent asset loss into a 10 percent capital loss.

### The trade-off that makes capital expensive

Return on equity is $(p-1)\alpha\lambda$, so for a given asset return a higher $\lambda$ gives a larger return on equity when $p > 1$. This is why banks like leverage: with a risky asset that earns 3 percent on average, a bank with $\lambda = 20$ and $\alpha = 1$ earns 60 percent on its capital, while at $\lambda = 5$ it earns 15 percent. The lecture states the trade-off in words: the more equity a bank holds, the larger its buffer and the less likely it is to go bankrupt, but the more equity a bank has, the lower its profitability, which explains why raising equity is difficult. How much equity a bank should hold is, in the lecture's words, the central question in the debate about reforming the financial system.

> **Key idea: leverage multiplies both ways**
>
> Capital changes by $(p-1)\alpha L$. Dividing by $K$, the percentage change in capital is the percentage change in risky assets times $\alpha\lambda$. Leverage magnifies gains, which is why banks seek it, and losses, which is why banks fail.

## 1.5 When is a bank insolvent? The critical return

### The real problem

Regulators, depositors and the bank's own managers all want one yes-or-no answer: after tomorrow's returns are known, can the bank still pay everything it owes? And a sharper question: how bad does the return on the risky assets have to be before the answer flips to no?

### The condition

A bank is **insolvent** (the lecture says "broke") when its capital is negative:

$$
K + (p-1)\alpha L < 0 .
$$

The lecture rewrites this condition as a statement about assets and debt. Each line below follows from the one before by adding or subtracting the same quantity on both sides, which never reverses an inequality:

$$
\begin{aligned}
K + p\alpha L - \alpha L &< 0 \\
K + p\alpha L &< \alpha L &&\text{(add } \alpha L \text{ to both sides)}\\
K + p\alpha L + (1-\alpha)L &< \alpha L + (1-\alpha)L = L &&\text{(add } (1-\alpha)L\text{)}\\
p\alpha L + (1-\alpha)L &< L - K = D &&\text{(subtract } K\text{, use } L = D + K\text{)}.
\end{aligned}
$$

The left side of the last line is the value of the bank's assets tomorrow: the risky part is worth $p\alpha L$ and the reserves $(1-\alpha)L$. So

$$
K_{\text{tomorrow}} < 0 \iff p\alpha L + (1-\alpha)L < D .
$$

**The bank is insolvent exactly when the value of its assets is not enough to repay its debt.** This is the whole content of the lecture's chain of inequalities, and it is the same condition we used for the household: assets below liabilities.

The word "non-linearity" now becomes concrete. If capital stays above zero the bank pays its depositors in full and the owners keep what is left, so the owners' payoff is $K_{\text{tomorrow}}$. If capital would be negative the owners cannot lose more than they put in (they are not obliged to top up), and the depositors absorb the shortfall. The relation between asset value and what each party receives has a kink at the point where assets equal debt. Below the kink, losses stop landing on equity and start landing on creditors.

### The critical return

Solve $K + (p-1)\alpha L = 0$ for $p$. First $(p-1)\alpha L = -K$, then $p - 1 = -K/(\alpha L)$, so the **critical return** is

$$
p^{\ast} = 1 - \frac{K}{\alpha L} = 1 - \frac{1}{\alpha\lambda} = 1 - \frac{1}{e} .
$$

The bank is insolvent if and only if $p < p^{\ast}$. The last two forms use $\lambda = L/K$, so $K/(\alpha L) = 1/(\alpha\lambda)$, and the exposure $e = \alpha\lambda$ introduced in Section 1.4.

Read the formula as a statement about the **size of the loss the bank can absorb**: the risky assets can lose a fraction $1/e$ of their value before capital is gone. At $\alpha = 1$ and leverage 10, a 10 percent fall in asset prices ends the bank. At leverage 20 it takes only 5 percent. The more leveraged a bank, the smaller the shock that destroys it.

**Edge case.** If $e \le 1$, then $\alpha L \le K$: the risky assets are fully funded by capital. Since $p \ge 0$ (you cannot lose more than the whole investment), the largest possible loss is $\alpha L \le K$, so $p^{\ast} \le 0$ and the bank cannot fail, however high its leverage. This is how the lecture can say that a bank "may have a high $\lambda$ and still be safe by keeping $\alpha$ low". We return to it in Section 1.8.

> **Key idea: the critical return**
>
> A bank with capital $K$, total assets $L$, and a fraction $\alpha$ in risky assets fails when the gross return $p$ on those assets falls below $p^{\ast} = 1 - K/(\alpha L) = 1 - 1/(\alpha\lambda)$. Equivalently, it fails when the asset value is below its debt.

### A worked example from Problem Set 1

> **Worked example 1.4: an American bank before the crisis (Problem Set 1, Question 1)**
>
> A bank has capital 10 and deposits 150, in billions of dollars. Ten percent of its assets are subprime mortgages; the rest are safe and do not change in value.
>
> (a) Total assets $L = 150 + 10 = 160$. Leverage $\lambda = 160/10 = 16$.
>
> (b) The subprime holdings are $0.10 \times 160 = 16$. They lose half their value, a loss of 8. Capital falls to $10 - 8 = 2$. It is still positive, so the bank is solvent. New assets are $160 - 8 = 152$, so the new leverage is $\lambda' = 152/2 = 76$.
>
> (c) The problem set takes the Basel III rule as a maximum leverage of $100/3 \approx 33.3$, meaning capital of at least 3 percent of assets. Since $76 > 100/3$, the bank must recapitalise. Let $x$ be new capital raised and held as assets. Then assets become $152 + x$ and capital $2 + x$, and we need $(152 + x)/(2 + x) \le 100/3$. Multiplying both sides by the positive number $3(2+x)$ gives $3(152 + x) \le 100(2 + x)$, so $456 + 3x \le 200 + 100x$, so $256 \le 97x$, so $x \ge 256/97 \approx 2.64$. The bank must raise about 2.64 billion dollars. Check: $(152 + 2.639)/(2 + 2.639) = 154.639/4.639 = 33.33$.
>
> (d) Critical fall. The subprime loans can lose a fraction $K/(\alpha L) = 10/16 = 62.5$ percent of their value before the bank fails, and the exposure is $e = 0.10 \times 16 = 1.6$, so $1/e = 0.625$ agrees.

The figure below shows the bank before the shock, after it, and after recapitalisation as three stacked columns.

<!-- visual:f1-1 -->

In the figure, notice that the left-hand and middle columns have the *same* deposits (150). The whole loss of 8 comes out of the thin slice of capital at the top, which shrinks from 10 to 2. The loss is only 5 percent of the 160 of total assets, yet it destroys 80 percent of the capital. In the right column the new capital sits on top of the same deposits.

### Recapitalising: raise capital or shrink?

The recapitalisation arithmetic in part (c) assumed the bank holds the new money as extra assets. There are three routes back to a leverage ratio of at most $\lambda^{\ast}$ (here 100/3), and they differ in what happens to the rest of the economy:

1. **Raise equity and hold the cash.** Assets rise by $x$, capital rises by $x$. This is the route computed above: $x \ge 2.64$.
2. **Raise equity and repay debt.** Assets stay at 152, debt falls by $x$, capital rises by $x$. We need $152/(2 + x) \le 100/3$, so $456 \le 200 + 100x$, so $x \ge 2.56$. Less is needed because the debt shrinks.
3. **Shrink.** Keep capital at 2, sell assets and repay debt. We need $L' \le 2 \times 100/3 = 66.7$, so the bank must reduce its assets from 152 to 66.7, selling 85.3.

Route 3 needs no outside investor, and it is the one banks take when raising capital is slow or too costly, but selling 85.3 of assets in a falling market is exactly the danger of Section 1.9. Compare the sizes: route 1 asks shareholders for 2.64; route 3 asks the economy to absorb an asset sale of 85.3.

## 1.6 The probability of default

### From threshold to probability

The critical return $p^{\ast}$ is a threshold. The return $p$ is random, so the chance that the bank fails is the chance that $p$ falls below the threshold:

$$
\Pr(\text{default}) = \Pr(p < p^{\ast}) = \Pr\!\left(p < 1 - \frac{K}{\alpha L}\right).
$$

(We write $\Pr(\cdot)$ for probability. For a continuous $p$ the probability that $p$ equals $p^{\ast}$ exactly is zero, so it makes no difference whether we write $<$ or $\le$.) The lecture draws the first conclusion: the threshold $1 - K/(\alpha L)$ increases with $\alpha$, so **for a given capital, the larger the fraction of assets invested in the risky asset, the higher the probability that the bank goes broke**. More generally the threshold $1 - 1/e$ increases with the exposure $e = \alpha\lambda$, and a larger threshold means a larger set of bad returns that sink the bank. For any distribution of $p$ the probability of default therefore never falls when the exposure rises (it strictly rises whenever the extra returns between the two thresholds have positive probability, as for the uniform and Normal cases below).

The lecture's next step is how banks choose $\alpha$: they choose it so that the probability of going broke is no more than some tolerance, say 5 percent. For given $K$, the inequality $\Pr(p < 1 - K/(\alpha L)) \le 0.05$ determines the largest $\alpha$.

### Uniform returns

To compute a probability we must choose a distribution. Problem Set 1 uses the simplest: $\theta$, the return on one dollar invested, is **uniformly distributed** on the interval from 0 to 2. ("Uniform" means every value in the interval is equally likely, so the probability of an interval is its length divided by the length of the whole support, here 2.) The problem set uses $\theta$ in place of the lecture's $p$; they are the same object.

For a uniform return on $[a, b]$ and a threshold $p^{\ast}$ inside the interval,

$$
\Pr(p < p^{\ast}) = \frac{p^{\ast} - a}{b - a},
$$

and the probability is 0 if $p^{\ast} \le a$ and 1 if $p^{\ast} \ge b$.

> **Worked example 1.5: a bank that invests a third of its money (Problem Set 1, Question 2)**
>
> The bank's debt $D$ is five times its capital: $D = 5K$, so $K = D/5$. A third of the bank's money is invested in the risky asset, with return $\theta$ uniform on $[0, 2]$.
>
> **Balance sheet today.** Total $L = D + K = D + D/5 = \tfrac{6}{5}D$. Risky assets are $\tfrac13 L = \tfrac{2}{5}D$, safe assets $\tfrac23 L = \tfrac{4}{5}D$. Liabilities: debt $D$ and capital $\tfrac15 D$. Check: $\tfrac25 + \tfrac45 = \tfrac65 = 1 + \tfrac15$.
>
> **Balance sheet tomorrow, if solvent.** Risky assets are worth $\theta \cdot \tfrac25 D$, safe assets are still $\tfrac45 D$, debt is still $D$, so capital is $\tfrac25\theta D + \tfrac45 D - D = \tfrac15 D + \tfrac25(\theta - 1)D$. This is the formula $K + (\theta - 1)\alpha L$ with $K = \tfrac15D$ and $\alpha L = \tfrac25D$.
>
> **Critical return.** Capital is non-negative when $\tfrac15D + \tfrac25(\theta - 1)D \ge 0$. Divide by $D/5 > 0$: $1 + 2(\theta - 1) \ge 0$, that is $2\theta - 1 \ge 0$, so $\theta \ge \tfrac12$. The exposure is $e = \alpha L / K = (2/5)/(1/5) = 2$ and $p^{\ast} = 1 - 1/2 = \tfrac12$, as it should.
>
> **Probability.** $\Pr(\theta < \tfrac12) = (\tfrac12 - 0)/2 = 25$ percent. The bank is solvent with probability 75 percent.
>
> **Solvent 90 percent of the time.** The bank wants $\Pr(\theta < p^{\ast}) \le 0.10$, which for the uniform distribution on $[0, 2]$ means $p^{\ast} \le 0.2$, since $\Pr(\theta < 0.2) = 0.2/2 = 0.10$. With $p^{\ast} = 1 - 1/e$ this requires $1/e \ge 0.8$, so $e \le 1.25$. The bank's exposure today is 2, so it must cut exposure per unit of capital from 2 to at most 1.25. Two ways:
>
> - *Reduce risky assets.* Keep $K = \tfrac15D$ and shrink the risky holding $R$ until $R/K \le 1.25$: $R \le 0.25D$. As a fraction $\alpha$ of the total $\tfrac65D$, that is $\alpha \le 0.25/1.2 = 5/24 \approx 20.8$ percent instead of 33.3 percent. The risky position falls from $0.4D$ to $0.25D$.
> - *Raise capital.* Keep the risky holding $R = 0.4D$ and raise capital to $K' $ with $R/K' \le 1.25$: $K' \ge 0.32D$. Extra capital $\Delta K \ge 0.12D$, a 60 percent increase from $0.2D$.
>
> Check the second route: the new exposure is $e' = R/K' = 0.4/0.32 = 1.25$, so $p^{\ast} = 1 - 1/1.25 = 1 - 0.8 = 0.2$, and $\Pr(\theta < 0.2) = 0.10$. In the first route the exposure is $0.25/0.2 = 1.25$ as well.

The figure shows the probability as an area under the density of $\theta$.

<!-- visual:f1-2 -->

The density of a uniform return on $[0, 2]$ is a flat bar of height $1/2$. The shaded area to the left of the threshold is the default probability. Notice how the threshold moves to the left as the bank reduces its exposure, and the shaded area shrinks in proportion: this is the exact sense in which taking less risk or holding more capital lowers the probability of failure.

> **Warning: what the uniform model leaves out.** A uniform return on $[0, 2]$ has mean 1 and treats a total loss of the investment as exactly as likely as a 5 percent gain; real return distributions concentrate near their mean and have fat tails. The uniform assumption is a teaching device that makes the probability a one-line calculation. Treat the numbers (25 percent, 10 percent) as properties of this model, not as empirical estimates of any real bank.

## 1.7 Value at risk, and why safe leverage depends on volatility

### The question the risk manager asks

A risk manager does not want a probability for one particular threshold, she wants to answer: "how large a loss should my capital be able to absorb?" The accepted way to put the question is to fix a small probability, say 5 percent, and ask for the loss that is exceeded only with that probability.

### Definition

The lecture defines the **value at risk** (VaR) of the bank's risky position as the loss $|(1 - p)\alpha L|$ that occurs with a probability of 5 percent, and says that capital $K$ should be large enough to absorb it. Let us make this precise. We assume $p$ has a continuous distribution whose cumulative distribution function is strictly increasing around the relevant point (true for the uniform and Normal cases used here). Let $q$ be the 5 percent quantile of $p$, the unique number such that $\Pr(p < q) = 0.05$. The loss on the risky assets when $p = q$ is $(1 - q)\alpha L$, and

$$
\text{VaR}_{5\%} = (1 - q)\,\alpha L .
$$

With probability 95 percent the loss is smaller. The rule "capital must absorb the value at risk" says $K \ge (1-q)\alpha L$. This is the same as the default-probability rule of Section 1.6, which is why the lecture presents them together:

$$
K \ge (1-q)\alpha L \iff 1 - \frac{K}{\alpha L} \le q \iff p^{\ast} \le q \iff \Pr(p < p^{\ast}) \le \Pr(p < q) = 0.05 .
$$

The first step divides by $\alpha L > 0$ and rearranges; the second is the definition of $p^{\ast}$; the last holds because $\Pr(p < t)$ is strictly increasing in $t$ near $q$ (so $\Pr(p < p^{\ast}) \le \Pr(p < q)$ exactly when $p^{\ast} \le q$), and the equality is the definition of $q$. Without strict monotonicity only the forward implication holds.

### Leverage and volatility

Using $\lambda = L/K$, the capital rule becomes $1/(\alpha\lambda) \ge 1 - q$, that is

$$
\alpha\lambda \le \frac{1}{1 - q} .
$$

So **the exposure a bank may safely carry is limited by how bad the 5 percent tail is**. If returns are Normal with mean 1 and standard deviation $\sigma$, then $q = 1 - z\sigma$ with $z = 1.645$ (the 95th percentile of the standard Normal distribution), $1 - q = 1.645\sigma$ (a Normal return can in principle be negative, which the model ignores; for the small $\sigma$ used here that has negligible probability), and

$$
\alpha\lambda \le \frac{1}{1.645\,\sigma} .
$$

The maximum safe exposure is *inversely proportional* to volatility. This is the lecture's statement that, for given $\alpha$, the leverage at which the failure probability equals 5 percent is decreasing in the variance of $p$; its own footnote adds that this is strictly true if the distribution of $p$ is Normal and not for every distribution. Here is the table for $\alpha = 1$:

| Volatility $\sigma$ | Largest safe $\lambda$ |
|---|---|
| 2 percent | 30.4 |
| 4 percent | 15.2 |
| 8 percent | 7.6 |

Doubling volatility halves the safe leverage. The lecture draws exactly this conclusion about the years before the crisis.

> **Worked example 1.6: when volatility triples**
>
> A bank has $\alpha = 0.5$ and $\lambda = 20$, so $e = 10$ and $p^{\ast} = 0.9$: it fails if the risky assets lose more than 10 percent. Suppose returns are Normal with mean 1.
>
> If $\sigma = 3$ percent, the threshold is $(0.9 - 1)/0.03 = -3.33$ standard deviations below the mean, a probability of about 0.04 percent. The bank looks very safe.
>
> If $\sigma$ doubles to 6 percent, the threshold is $-1.67$ standard deviations: a probability of about 4.8 percent.
>
> If $\sigma$ triples to 9 percent, it is $-1.11$ standard deviations: a probability of about 13.3 percent.
>
> The bank has not changed at all. Its balance sheet is identical in all three cases. Only the volatility of the world changed, and its chance of failure rose by a factor of more than 300.

Why does the lecture dwell on this? In the years before the crisis macroeconomic volatility was low, so $\text{Var}(p)$ was low. Low variance meant banks could afford a high $\lambda$ for a given $\alpha$, or a larger $\alpha$ for a given $\lambda$. At the start of the crisis volatility jumped, and the safe level of both fell. But, as the lecture points out, banks cannot adjust at once. Raising capital and reshuffling assets takes time, and reducing $\alpha$ is itself dangerous, which is the subject of Section 1.9.

### Two ways to cut leverage

The bank has two choices to make, $\alpha$ and $K$. The lecture lists two ways to reduce $\lambda = L/K$: keep $L$ constant and finance it with less debt and more equity (recall $L = K + D$), or keep $K$ constant and reduce $L$, for example by lending less to firms and households, which reduces $D$. The first costs the bank profitability; the second costs the economy credit.

The interactive below lets you set $\lambda$, $\alpha$ and the volatility of the return and read off the critical return, the default probability, and the VaR.

<!-- visual:i1-1 -->

Try the default setting first (leverage 10, half the assets risky, volatility 8 percent). Then raise $\sigma$ without changing anything else and watch the default probability climb. Then restore safety two ways, once by lowering leverage and once by lowering the risky share, and notice that only the product $\alpha\lambda$ matters for the default probability.

## 1.8 High leverage is not the same as high risk: European banks

### What the lecture's table shows

The lecture compares the leverage of large banks before the crisis (as the ratio of total assets to capital):

| US banks | $\lambda$ | European banks | $\lambda$ |
|---|---|---|---|
| Citigroup | 19.2 | UBS | 53.4 |
| JPMorgan | 12.7 | Credit Suisse | 22.7 |
| Wells Fargo | 12.0 | Fortis | 25.5 |
| Bank of America | 11.7 | Dexia | 36.8 |
| | | BNP Paribas | 28.5 |
| | | Barclays | 37.8 |
| | | Royal Bank of Scotland | 21.7 |
| | | Deutsche Bank | 52.0 |

Deutsche Bank's leverage is $52.0/19.2 \approx 2.7$ times Citigroup's: "almost three times". Yet it was considered safe. Why?

### The role of $\alpha$

Section 1.5 gave the answer: failure depends on the exposure $e = \alpha\lambda$, not on $\lambda$ alone. A bank can have a very high $\lambda$ and be safe if $\alpha$ is low, that is, if most of its assets are "safe". The lecture's explanation is that European banks owned lots of government bonds, which were thought to be safe. A true/false question on the course's first exam states the same: it is false that higher leverage of European banks compared to US banks means a higher probability of bankruptcy, because the probability depends on both leverage and exposure to risky assets.

> **Worked example 1.7: the same exposure, very different leverage**
>
> The following $\alpha$ values are invented for illustration; the lecture gives only the leverage figures. Compare a US-style bank with $\lambda = 19.2$ and $\alpha = 0.9$ with a European-style bank with $\lambda = 52$ and $\alpha = 1/3$, the remaining two thirds being government bonds treated as riskless.
>
> Exposures: $e_{US} = 0.9 \times 19.2 = 17.28$ and $e_{EU} = 52/3 \approx 17.33$. Almost identical. Both have a critical return on risky assets of $p^{\ast} = 1 - 1/e \approx 0.942$: they fail if the risky assets lose more than about 5.8 percent. So long as government bonds are truly riskless, the probabilities of default are almost identical (the thresholds differ in the fourth decimal). The European bank is about 2.7 times as leveraged and no more fragile.
>
> Now suppose the "safe" bonds are not safe. The European-style bank holds government bonds worth $\tfrac23 \times 52 K = 34.67K$. A fall of only $x$ in their value costs $34.67Kx$. Capital $K$ is gone when $x = 1/34.67 \approx 2.9$ percent. A 3 percent fall costs $1.04K$: the bank is insolvent on the bonds alone. The US-style bank has only $0.1 \times 19.2 = 1.92K$ in such bonds, and the same 3 percent fall costs it $0.058K$.

This is the lecture's description of what happened in the euro area. High leverage was not a problem so long as $\alpha$ was low, because government bonds were considered safe. When that assumption failed, European banks found they had far too little capital. And because investors assumed that governments would bail out banks that went bankrupt, doubt about the banks made government debt itself riskier. Banks weakened governments, and weaker governments weakened the banks that held their bonds. (Chapter 16 returns to the euro crisis; Chapter 14 studies government debt.)

The figure draws the idea as a map: each curve is a set of bank policies $(\lambda, \alpha)$ that have the same exposure and therefore the same default probability.

<!-- visual:f1-3 -->

In the figure, every point on one curve has the same critical return. Two banks far apart horizontally, one at leverage 19.2 and one at 52, can sit on the same curve. The danger shows in the vertical direction: the picture assumes the vertical axis, the fraction of assets that are risky, is measured honestly. If assets labelled safe are quietly reclassified as risky, the bank moves up the page, onto a curve that implies a much higher failure probability, without any change in its balance sheet.

> **Warning.** The map is a model with one source of risk, the return $p$ on a single risky asset. It cannot see risks in the "safe" asset, correlated losses across banks, or the liquidity problems of Chapter 3. Its message is limited and precise: leverage alone is not a measure of risk, but $\alpha\lambda$ is only as good as the classification of assets behind $\alpha$.

## 1.9 Leverage cycles and fire sales

### The real problem

So far a loss was something that happened to a bank and was absorbed or not. But a bank is not passive. After a loss its leverage has risen: capital is smaller and the debt has not changed. Regulators, creditors and its own risk managers want leverage back down. How the bank gets there decides whether the loss stays a private matter.

### The lecture's example

Take $\alpha = 1$ for simplicity (all assets risky). The bank's initial balance sheet has assets 110, deposits 99 and capital 11: leverage $110/11 = 10$. Asset prices fall slightly and assets are now worth 109. Debt is unchanged at 99 and capital drops to 10, so leverage is $109/10 = 10.9$.

The bank wants to return to leverage 10. It can do this in two ways.

**Sell assets and repay deposits.** Selling 9 of assets and using the proceeds to repay 9 of deposits leaves assets 100, deposits 90, capital 10, and leverage 10. Capital has not changed; the balance sheet has shrunk by 9.

**Raise capital.** Issue shares worth 1 and hold the proceeds as assets: assets 110, deposits 99, capital 11. Leverage is 10 again, and no asset has been sold.

The lecture calls the first route a **fire sale**: the bank sells assets precisely when asset prices are falling. Notice the asymmetry in size. A loss of 1 forced a sale of 9. The sale is not proportional to the loss; it is the loss times $\lambda - 1$.

> **Theorem 1.1 (the size of a forced sale)**
>
> A bank has leverage $\lambda > 1$, capital $K > 0$, and holds all its assets at price 1. A fall in asset values of $\ell$, with $0 < \ell < K$ (the bank stays solvent), reduces assets and capital by $\ell$. To restore leverage $\lambda$ by selling assets and repaying debt, it must sell $S = (\lambda - 1)\ell$. To restore it by raising capital instead it must raise $\ell$.

**Proof.** Before the loss, assets are $L = \lambda K$ and debt $D = L - K = (\lambda - 1)K$. After the loss, assets are $L - \ell$ and capital is $K - \ell$. Suppose the bank sells value $S$ of assets and uses it to repay debt. Assets become $L - \ell - S$ and debt $D - S$, so capital is still $K - \ell$ (selling at the going price and repaying debt leaves capital unchanged). Leverage is restored when

$$
L - \ell - S = \lambda(K - \ell).
$$

Substituting $L = \lambda K$ gives $\lambda K - \ell - S = \lambda K - \lambda\ell$, so $S = \lambda\ell - \ell = (\lambda - 1)\ell$. For raising capital, new capital $x$ gives assets $L - \ell + x$ and capital $K - \ell + x$; leverage $\lambda$ requires $L - \ell + x = \lambda(K - \ell + x)$, so $\lambda K - \ell + x = \lambda K - \lambda\ell + \lambda x$, which gives $(\lambda - 1)\ell = (\lambda - 1)x$, hence $x = \ell$. (This needs $\lambda \neq 1$.) The sale is feasible because $S = (\lambda - 1)\ell \le L - \ell$ is equivalent to $\ell \le K$. ∎

Check with the lecture's numbers: $\lambda = 10$, $\ell = 1$ gives $S = 9$ and $x = 1$. ✓.

> **Worked example 1.8: the lecture's second picture**
>
> The later "Crisis" slides show the same logic with a bigger shock. A bank has assets 100, liabilities 90 and capital 10 (leverage 10). Asset values fall 5 percent: assets 95, capital 5, leverage $95/5 = 19$. To return to leverage 10 it needs assets of $10 \times 5 = 50$, so it must sell 45 of its 95 and repay 45 of debt: assets 50, liabilities 45, capital 5. By the theorem, $S = (10-1) \times 5 = 45$ ✓.
>
> A fall of 5 percent in asset values leads the bank to sell 47 percent of its assets.

Now ask who buys. If many banks are in the same position and sell the same kind of assets at the same time, buyers are not waiting; prices fall further. The lecture's slide notes that after a fall in asset values banks sell assets, so "the demand function slopes the wrong way": a lower price makes banks sell *more*, not less. The price fall from the sales reduces everyone's capital again, which forces another round of sales. The lecture also notes that cutting $\alpha$ by lending less to firms means investment falls, and selling shares pushes down share prices when the market is already falling. The result is a **negative leverage cycle**. In the good years the same logic works in reverse: rising asset prices raise capital, allow more borrowing and more purchases, and push prices up (that is the household amplification of Section 1.3).

Raising capital avoids the spiral, but it costs profitability and takes time, and doing it in a crisis, when everyone needs capital at once, is hard. This is why the lecture's account of 2007 to 2008 has a first phase of bank write-downs followed by recapitalisations. (The lecture illustrates it with third-party charts of write-downs and capital raised that the course materials mark as not reusable; the arithmetic above is the mechanism behind them.)

<!-- visual:f1-4 -->

The figure draws the lecture's three balance sheets as stacked columns: the starting bank, the bank after the price fall, and the two ways back to leverage 10. In the figure, notice that the two repairs end with the same capital ratio but different consequences for everyone else: the sale route removes 9 of assets from the market, the capital route removes none.

### Beyond the course: how bad can the spiral get?

The lecture shows one round. To see why a fire sale can be catastrophic rather than merely unpleasant, we need a rule for how sales move prices. The following model is an author-built illustration, not part of the course.

**Setup.** Banks are identical and hold $n$ units of one asset at price $q$, with debt $D$ and target leverage $\lambda$. Assets are $A = nq$ and capital $K = A - D$. In each round every bank sells enough to restore the target: value $S = A - \lambda K$ if positive. It repays debt with the proceeds. The units sold, $s = S/q$, are a fraction $f = s/n$ of its holdings. We assume the price falls by the proportion $\kappa f$ (the **price-impact coefficient** $\kappa \ge 0$): selling a fraction $f$ of the market lowers the price by $\kappa f$ in proportion. Then the next round starts at the new price.

With $\kappa = 0$ there is no price impact and the process stops after one round with $S = 9$ in our example. With $\kappa > 0$ each round's sale creates the next round's loss.

**The recursion.** After a round the bank is at the target leverage, so $A - S = \lambda K$. The price fall costs it $(A - S)\kappa f = (A - S)\kappa S / A$ in capital, the loss $\ell_{t+1}$ in the next round. By Theorem 1.1 the next sale is $(\lambda - 1)\ell_{t+1}$:

$$
S_{t+1} = (\lambda - 1)\,\kappa\,\Bigl(1 - \frac{S_t}{A_t}\Bigr) S_t .
$$

When sales are small relative to assets, $S_t/A_t \approx 0$ and each sale is a fixed fraction $r = (\lambda - 1)\kappa$ of the previous one: a geometric sequence. If $r < 1$ the total of the sales is roughly $S_0/(1 - r)$ (an overestimate, because the factor $1 - S_t/A_t$ makes the true ratio smaller, and a poor one when $r$ is close to 1) and the process settles. If $r \ge 1$ the approximate sales do not shrink; in the exact recursion, simulation shows the bank selling essentially all its assets and exhausting its capital, whatever the size of the initial shock. The critical price impact is $\kappa^{\ast} = 1/(\lambda - 1)$. At leverage 10 this is $1/9 \approx 0.111$: in a market in which selling 1 percent of holdings lowers the price by more than about 0.11 percent, the model predicts a runaway. (This is a property of the model as simulated, not a proved theorem about the exact recursion.) **Leverage amplifies the feedback** in the same way it amplifies the loss: the higher $\lambda$, the smaller the price impact that can destroy the system.

> **Worked example 1.9: the spiral with $\kappa = 0.05$**
>
> Start from the lecture's bank (assets 110, debt 99, capital 11, $\lambda = 10$) and a price fall that costs it 1. Round 0 is the lecture's sale of $S_0 = 9$. In round 1 the price falls by $\kappa f = 0.05 \times 9/109 = 0.41$ percent, which costs the bank a further 0.413 of capital and forces $S_1 = 9 \times 0.05 \times 9 \times (1 - 9/109) = 3.72$. The ratio $S_1/S_0 = 0.413$ is close to $r = 9 \times 0.05 = 0.45$. The sequence continues 1.61, 0.71, 0.32, ... and it dies out after twelve sales (we stop counting once a sale is below 0.001).
>
> At the end the bank has assets 92.65, debt 83.39 and capital 9.27. It has sold in total 15.6, against 9 in the model without price impact, and it has lost 1.73 of capital in total, against 1 from the original shock. Spiral-loss multiplier: 1.73 times.
>
> With $\kappa = 0.10$ the ratio is $r = 0.9$ and the process still settles, but only after 79 sales rounds and with total sales of about 61.6: the bank shrinks from assets of 110 to about 41.5. With $\kappa = 0.12$, above the threshold 0.111, the capital is exhausted after 23 rounds. The only difference between those two banks is a change from 10 percent to 12 percent in how much the market moves when they sell.

The interactive lets you explore this model.

<!-- visual:i1-2 -->

Try $\kappa$ = 0.05, then increase it slowly toward 0.11 and notice how a small change near the threshold turns a modest loss into a large one. Then lower the target leverage (a better-capitalised bank) and see that the threshold $1/(\lambda - 1)$ moves out.

> **Warning: what the spiral model assumes.** All banks are identical and hold one asset. The price impact is linear and permanent. Nobody buys because the price has become attractive. Interest is zero and debt can be repaid instantly at par. Real fire sales are shaped by who the buyers are and how fast they can raise funds. Read the model as showing that a feedback loop with gain $(\lambda - 1)\kappa$ exists and that leverage drives its size, not as predicting any real market's price impact. Chapter 5 studies the amplification of shocks through asset prices in a proper equilibrium model, and Chapter 16 returns to bank deleveraging and its effects on lending.

### What regulators can do

Section 1.5 showed that a rule of the form "leverage at most $100/3$" turns a loss of 8 into a demand for 2.64 of new capital, or into asset sales of 85.3. A requirement is only as stabilising as the way banks choose to meet it. A requirement that binds in a downturn forces exactly the sales that the leverage cycle feeds on. That is the reason the lecture frames the amount of equity a bank should hold as the central question of financial reform.

## 1.10 Exercises

1. **(Computation)** A household owns a house worth 400, savings worth 30, and has a mortgage of 320 (all in thousands of dollars). (a) Write its balance sheet and find its net worth and leverage. (b) House prices fall 20 percent. Find the new net worth and leverage. (c) By what percentage must the house price fall to make net worth zero?
2. **(Computation)** A bank has total assets 200 and debt 180. (a) Find its capital and leverage. (b) By how much does its return on capital change if asset values rise 1.5 percent? (c) What fall in asset values makes it insolvent? (d) After a 4 percent fall, find capital, leverage and the percentage change in capital.
3. **(Concept)** A bank has capital 10, debt 40 and pays 2 percent interest on its debt. (a) Find its return on capital if asset values rise 2 percent. (b) Derive the general formula for the return on capital when the return on assets is $r$ and the interest rate on debt is $i$, in terms of leverage $\lambda$. (c) At what asset return is the return on capital zero? (d) Which step of the chapter's formula $(p-1)\alpha\lambda$ needs $i = 0$?
4. **(Computation)** (Adapted from Problem Set 1, Question 1.) A bank has capital 8 and deposits 112, in billions of dollars. A quarter of its assets are risky loans. The rest are safe. (a) Find leverage. (b) The risky loans lose 20 percent of their value. Is the bank solvent? Find its new leverage. (c) With a maximum leverage of $100/3$, how much new capital, held as extra assets, must it raise? (d) Instead of raising capital, how much must it sell if it keeps its capital fixed and repays debt with the proceeds? (e) What fall in the loans' value would make it insolvent?
5. **(Proof)** Let a bank have capital $K$, total assets $L$ and risky share $\alpha$, with gross return $p \ge 0$ on risky assets. (a) Prove that capital tomorrow is negative if and only if the value of assets tomorrow is smaller than debt. (b) Prove that the bank fails if and only if $p < 1 - 1/(\alpha\lambda)$. (c) Prove that if $\alpha\lambda \le 1$ the bank can never fail. (d) Check (b) numerically for $K = 10$, $L = 100$, $\alpha = 0.8$.
6. **(Computation)** (Adapted from Problem Set 1, Question 2.) A bank's debt is four times its capital. Half of its money is invested in a risky asset whose gross return $\theta$ is uniform on $[0, 2]$. (a) Write the balance sheets today and tomorrow in terms of the capital $K$. (b) Find the critical value of $\theta$ and the probability of failure. (c) The bank wants to fail with probability at most 5 percent. By how much must it reduce its risky share, or alternatively by what fraction must it raise capital?
7. **(Application)** Returns on a bank's risky assets are Normal with mean 1 and standard deviation $\sigma$. The bank invests 80 percent of its assets in them and wants a default probability of at most 5 percent. (a) Find the maximum leverage for $\sigma = 5$ percent. (b) The same for $\sigma = 10$ percent. (c) If total assets stay fixed, what happens to the capital the bank needs?
8. **(Concept)** (Adapted from an exam true/false question.) "A bank with higher leverage has a higher probability of failure." Decide whether this is true. As evidence compare Bank X with $\lambda = 40$ and $\alpha = 0.25$ with Bank Y with $\lambda = 15$ and $\alpha = 0.8$, whose returns are Normal with mean 1 and standard deviation 5 percent. Then suppose that the other 75 percent of Bank X's assets are government bonds. How far can the bonds' value fall before Bank X is insolvent?
9. **(Computation)** A bank has assets 220, deposits 198 and capital 22. Asset values fall 2 percent. (a) Find capital and leverage after the fall. (b) How much must it sell to return to leverage 10? (c) How much equity must it raise to avoid selling? (d) What fraction of its assets does the sale represent?
10. **(Proof)** A bank with total assets $L$ and capital $K$ (so leverage $\lambda_0 = L/K$) suffers a loss $\ell$ and wants leverage at most $\lambda^{\ast}$. (a) Show that the sale needed to reach $\lambda^{\ast}$ by repaying debt is $S = (\lambda_0 - \lambda^{\ast})K + (\lambda^{\ast} - 1)\ell$. (b) Show that this reduces to Theorem 1.1 when $\lambda_0 = \lambda^{\ast}$. (c) For $K = 10$, $\lambda_0 = 8$, $\lambda^{\ast} = 10$, $\ell = 2$, find $S$ and interpret its sign.
11. **(Computation)** A bank has assets 100, liabilities 90 and capital 10, and targets leverage 10. Asset values fall 5 percent. (a) How much does it sell? (b) The sales push the price of the remaining assets down a further 3 percent. Find the new capital, the new leverage and the second sale. (c) Compute the total sold and the total loss of capital.
12. **(Derivation)** In the spiral model of Section 1.9, $S_{t+1} = (\lambda - 1)\kappa(1 - S_t/A_t)S_t$. (a) For $\lambda = 10$, $\kappa = 0.05$, $S_0 = 9$, $A_0 = 109$, find $S_1$. (b) Estimate the total of all sales using the geometric approximation. (c) Find the critical $\kappa$ for $\lambda = 10$ and for $\lambda = 20$. (d) Explain why a more highly leveraged banking system is more exposed to price impact.
13. **(Application)** A household has a house worth 200 and debt 180. (a) The house price rises 1 percent and the household borrows to return to its original leverage and spends the proceeds. How much does it spend? (b) Repeat for a household with the same house and debt 160. (c) Compare with the formula spending $= (\lambda - 1) \times$ price gain.
14. **(Concept)** A house is worth 600 and carries a mortgage of 540. The household has other assets of 40. The bank holds the mortgage as its only asset and has deposits of 460. The house price falls 25 percent and the household defaults. Find the bank's equity and the household's net worth if the loan is (a) non-recourse and (b) recourse. (c) Explain in one sentence why the household's choice looks rational in (a).
15. **(Derivation)** The gross return $p$ is uniform on $[0.5, 1.5]$. (a) For exposure $e = \alpha\lambda = 4$, find the default probability. (b) Find the 5 percent quantile and the 5 percent VaR per dollar of risky assets. (c) Find the largest exposure that keeps the default probability at most 5 percent. (d) For a uniform return on $[a, b]$, show that the largest such exposure is $1/(1 - a - 0.05(b - a))$.
16. **(Application)** (Beyond the course.) Use the spiral model with price-impact coefficient $\kappa = 0.05$ and an initial shock of 1 to a bank with capital 11. Compare three banks with $\lambda = 5$, $\lambda = 10$ and $\lambda = 20$. For each give the first sale, the ratio $r = (\lambda - 1)\kappa$, and the final assets, total sales and capital as given by a simulation of the exact model (stop when a sale is below 0.001). What does the comparison say about regulation?

### Solutions

> **Solution 1.1**
>
> (a) Assets: house 400 plus savings 30, total 430. Liabilities: mortgage 320 and net worth $430 - 320 = 110$. Leverage $430/110 \approx 3.91$.
>
> (b) The house is worth $0.8 \times 400 = 320$. Assets are $350$, the mortgage is still 320, net worth is $30$, and leverage is $350/30 \approx 11.67$.
>
> (c) Net worth is zero when assets fall by 110, and all of it comes from the house: $110/400 = 27.5$ percent.

> **Solution 1.2**
>
> (a) Capital $K = 200 - 180 = 20$, leverage $\lambda = 200/20 = 10$.
>
> (b) A 1.5 percent rise adds $0.015 \times 200 = 3$ to assets and so to capital, which rises from 20 to 23: a 15 percent return, $= 1.5\% \times 10$.
>
> (c) The bank is insolvent when assets fall by more than 20, that is $20/200 = 10$ percent: one over the leverage.
>
> (d) A 4 percent fall removes 8: assets 192, capital 12, leverage $192/12 = 16$. Capital changes by $-8/20 = -40$ percent, which equals $-4\% \times 10$.

> **Solution 1.3**
>
> (a) Assets $= 50$. A 2 percent rise adds 1. Interest is $0.02 \times 40 = 0.8$. Capital grows by $1 - 0.8 = 0.2$, a return of $0.2/10 = 2$ percent.
>
> (b) Assets $L = \lambda K$ and debt $(\lambda - 1)K$. The gain is $rL = r\lambda K$ and the interest paid is $i(\lambda - 1)K$. Dividing by $K$: return on capital $= r\lambda - i(\lambda - 1)$. Check with (a): $0.02 \times 5 - 0.02 \times 4 = 0.02$. ✓
>
> (c) Setting $r\lambda = i(\lambda - 1)$ gives $r = i(\lambda - 1)/\lambda = 0.02 \times 0.8 = 1.6$ percent: assets must earn at least the interest on the borrowed part.
>
> (d) With $i = 0$ the second term vanishes and the formula reduces to $r\lambda$. The chapter's formula, which ignores interest, is the case $i = 0$.

> **Solution 1.4**
>
> (a) $L = 112 + 8 = 120$, $\lambda = 120/8 = 15$.
>
> (b) Risky loans are $0.25 \times 120 = 30$. A 20 percent loss is 6. Capital becomes $8 - 6 = 2 > 0$, so the bank is solvent. Assets are $114$, leverage $114/2 = 57$.
>
> (c) With new capital $x$ held as assets: $(114 + x)/(2 + x) \le 100/3$. Multiply by $3(2 + x) > 0$: $342 + 3x \le 200 + 100x$, so $142 \le 97x$ and $x \ge 142/97 \approx 1.46$ billion. Check: $(114 + 1.4639)/(2 + 1.4639) = 115.4639/3.4639 = 33.33$.
>
> (d) With capital fixed at 2, assets must be at most $2 \times 100/3 = 66.67$, so it must sell $114 - 66.67 = 47.33$ and repay that much debt.
>
> (e) The loans can lose $K/(\alpha L) = 8/30 = 26.7$ percent. A 20 percent fall is inside this margin.

> **Solution 1.5**
>
> (a) Capital tomorrow is assets tomorrow minus debt $D$, so it is negative if and only if assets tomorrow, $p\alpha L + (1 - \alpha)L$, are smaller than $D$.
>
> (b) Capital tomorrow is $K + (p - 1)\alpha L$ (Section 1.4). It is negative iff $(p - 1)\alpha L < -K$. Dividing by $\alpha L > 0$ keeps the direction: $p - 1 < -K/(\alpha L)$, so $p < 1 - K/(\alpha L)$. Since $K/(\alpha L) = 1/(\alpha\lambda)$, the condition is $p < 1 - 1/(\alpha\lambda)$.
>
> (c) If $\alpha\lambda \le 1$, then $1/(\alpha\lambda) \ge 1$ and the threshold $1 - 1/(\alpha\lambda) \le 0$. Since $p \ge 0$, the inequality $p < $ threshold is never satisfied.
>
> (d) $\lambda = 100/10 = 10$, $\alpha\lambda = 8$, threshold $= 1 - 1/8 = 0.875$. At $p = 0.875$ risky assets are worth $0.875 \times 80 = 70$, the loss is 10, and capital is $10 - 10 = 0$. For $p = 0.8$ the loss is 16 and capital is $-6 < 0$.

> **Solution 1.6**
>
> (a) Debt $D = 4K$, so $L = 5K$. Today: risky assets $2.5K$, safe assets $2.5K$, debt $4K$, capital $K$. Tomorrow: risky $2.5K\theta$, safe $2.5K$, debt $4K$, capital $2.5K\theta + 2.5K - 4K = K + 2.5K(\theta - 1)$.
>
> (b) Capital is non-negative iff $1 + 2.5(\theta - 1) \ge 0$, so $\theta \ge 1 - 0.4 = 0.6$. The exposure is $e = 2.5$ and $1 - 1/e = 0.6$ ✓. The probability of failure is $0.6/2 = 30$ percent.
>
> (c) Failure probability $\le 5$ percent needs $\Pr(\theta < p^{\ast}) = p^{\ast}/2 \le 0.05$, so $p^{\ast} \le 0.1$ and $1/e \ge 0.9$, $e \le 1.111$. Reducing risk: the risky holding must fall from $2.5K$ to $1.111K$, a risky share of $1.111/5 = 2/9 \approx 22.2$ percent instead of 50 percent. Raising capital: with the risky holding at $2.5K$ we need $K' \ge 2.5K/1.111 = 2.25K$, an increase of $1.25K$, which is 125 percent. Check: $2.5/2.25 = 1.111$ ✓.

> **Solution 1.7**
>
> (a) The 5 percent tail is $1.645\sigma$ below the mean. The capital rule is $K \ge 1.645\sigma\alpha L$, i.e. $\alpha\lambda \le 1/(1.645\sigma)$. With $\sigma = 0.05$: $\alpha\lambda \le 12.16$. With $\alpha = 0.8$: $\lambda \le 12.16/0.8 \approx 15.2$.
>
> (b) With $\sigma = 0.10$: $\alpha\lambda \le 6.08$, so $\lambda \le 7.6$.
>
> (c) Since $K = L/\lambda$, halving the maximum leverage doubles the required capital for the same $L$: from $L/15.2$ to $L/7.6$. Doubling volatility doubles the capital the bank needs.

> **Solution 1.8**
>
> False in general. Failure depends on $e = \alpha\lambda$ and the return distribution.
>
> Bank X: $e = 0.25 \times 40 = 10$, threshold $0.9$. Bank Y: $e = 0.8 \times 15 = 12$, threshold $1 - 1/12 = 0.9167$. With $\sigma = 0.05$: Bank X is $(0.9 - 1)/0.05 = -2$ standard deviations below the mean, probability 2.3 percent. Bank Y is $(0.9167 - 1)/0.05 = -1.67$ standard deviations below, probability 4.8 percent. The more leveraged bank is the safer one.
>
> Government bonds are $0.75 \times 40K = 30K$. They must lose $1/30 = 3.33$ percent of their value to eliminate capital. The "safe" asset is the weak spot: a fall of this size is not caught by a model that sets its return to exactly 1.

> **Solution 1.9**
>
> (a) Assets fall by $0.02 \times 220 = 4.4$ to 215.6. Debt is unchanged at 198, so capital is $17.6$ and leverage $215.6/17.6 = 12.25$.
>
> (b) Target assets: $10 \times 17.6 = 176$. It must sell $215.6 - 176 = 39.6$, which equals $(10 - 1) \times 4.4$ ✓.
>
> (c) New equity of 4.4: assets 220, capital 22, leverage 10 ✓.
>
> (d) $39.6/215.6 = 18.4$ percent of its assets, for a 2 percent loss of value.

> **Solution 1.10**
>
> (a) After the loss, assets are $L - \ell$ and capital is $K - \ell$. After selling $S$ and repaying debt, assets are $L - \ell - S$ and capital is still $K - \ell$. We need $L - \ell - S = \lambda^{\ast}(K - \ell)$. Using $L = \lambda_0 K$: $S = \lambda_0K - \ell - \lambda^{\ast}K + \lambda^{\ast}\ell = (\lambda_0 - \lambda^{\ast})K + (\lambda^{\ast} - 1)\ell$.
>
> (b) If $\lambda_0 = \lambda^{\ast}$ the first term vanishes and $S = (\lambda^{\ast} - 1)\ell$.
>
> (c) $S = (8 - 10) \times 10 + 9 \times 2 = -20 + 18 = -2$. A negative number means no sale is needed: assets are $80 - 2 = 78$ and capital $8$, so leverage $= 9.75 < 10$. The bank had slack of 2 units of sale, that is, it could even have bought 2 more assets with new debt before hitting leverage 10.

> **Solution 1.11**
>
> (a) After the fall, assets are 95, capital 5. Target assets are $50$, so it sells 45 and repays 45 of debt: assets 50, debt 45, capital 5.
>
> (b) A further 3 percent fall on 50 is a loss of 1.5. Assets $48.5$, debt 45, capital $3.5$, leverage $48.5/3.5 = 13.86$. Target assets are $35$, so the second sale is $13.5 = (10 - 1) \times 1.5$ ✓.
>
> (c) Total sold: $45 + 13.5 = 58.5$. Capital fell from 10 to 3.5: a total loss of 6.5, of which 5 was the original shock and 1.5 the feedback.

> **Solution 1.12**
>
> (a) $S_1 = 9 \times 0.05 \times (1 - 9/109) \times 9 = 4.05 \times 0.9174 = 3.716$.
>
> (b) The ratio is $r = 9 \times 0.05 = 0.45$, so the total is about $9/(1 - 0.45) = 16.36$. The exact simulation gives 15.61: the factor $(1 - S/A)$ makes the true ratio a little smaller.
>
> (c) $\kappa^{\ast} = 1/(\lambda - 1)$: $1/9 = 0.111$ for $\lambda = 10$; $1/19 = 0.0526$ for $\lambda = 20$.
>
> (d) A capital loss of one unit forces a sale of $\lambda - 1$ units (Theorem 1.1). The sale moves the price, and the price move is the next round's capital loss. The loop gain $r = (\lambda - 1)\kappa$ therefore grows with $\lambda$, and the critical $\kappa^{\ast} = 1/(\lambda - 1)$ falls: a more leveraged system tolerates less price impact.

> **Solution 1.13**
>
> (a) Gain 2: house 202, debt 180, equity 22. The household wants leverage 10, so assets 220. It borrows 18 more, has cash 18 and spends it: spending $= 18$.
>
> (b) Equity is 40, house 200. Gain 2: house 202, debt 160, equity 42, leverage $4.81$. Target leverage is 5, so target assets are 210: borrow 8 and spend it.
>
> (c) $\lambda = 10$: $(10 - 1) \times 2 = 18$ ✓. $\lambda = 5$: $(5 - 1) \times 2 = 8$ ✓. The less leveraged household amplifies less.

> **Solution 1.14**
>
> House falls to $0.75 \times 600 = 450$.
>
> (a) Non-recourse: the bank takes the house, worth 450, and nothing else. Its assets are 450 against deposits 460, so equity $= -10$. The household walks away with its 40 of other assets: net worth 40 (it was $640 - 540 = 100$).
>
> (b) Recourse: the bank also seizes 40: assets $490$, equity $490 - 460 = 30$. The household has nothing: net worth 0.
>
> (c) The mortgage (540) exceeds the house (450), so handing over the house cancels a debt larger than the asset, and the household keeps its other 40.

> **Solution 1.15**
>
> (a) $p^{\ast} = 1 - 1/4 = 0.75$. Uniform on $[0.5, 1.5]$ has length 1, so $\Pr(p < 0.75) = 0.25$.
>
> (b) The quantile satisfies $(q - 0.5)/1 = 0.05$, so $q = 0.55$. VaR per dollar of risky assets is $1 - q = 0.45$.
>
> (c) The rule is $e \le 1/(1 - q) = 1/0.45 = 2.22$. Check: $p^{\ast} = 1 - 0.45 = 0.55 = q$, probability $0.05$ ✓.
>
> (d) The 5 percent quantile is $q = a + 0.05(b - a)$. By Section 1.7 the rule is $e \le 1/(1 - q) = 1/(1 - a - 0.05(b - a))$. For $a = 0.5$, $b = 1.5$ this is $1/(1 - 0.5 - 0.05) = 1/0.45$ ✓.

> **Solution 1.16**
>
> Start with $K_0 = 11$ and assets $11\lambda$, shock 1. First sale $(\lambda - 1) \times 1$: 4, 9, 19. Ratios $r = (\lambda - 1) \times 0.05$: 0.20, 0.45, 0.95.
>
> Simulation results (sales stop when below 0.001): $\lambda = 5$ settles after 6 sales with total sales 4.92, final assets 48.85 (from 55) and final capital 9.77. $\lambda = 10$ settles after 12 sales with total sales 15.61, assets 92.65 (from 110) and capital 9.27. $\lambda = 20$ settles after 156 sales with total sales 179.3, assets 31.3 (from 220) and capital 1.56.
>
> The same shock and the same market produce an ordinary adjustment at leverage 5, a significant one at 10, and an almost complete collapse of the balance sheet at 20, because the feedback gain $r$ approaches 1. Regulators who cap leverage lower $r$ and hence the chance that a small shock grows into a fire sale.

## 1.11 Summary

A balance sheet lists assets on one side and liabilities (debt plus equity) on the other, and equity is what is left after the debt. Leverage is assets over equity: it tells you how many dollars of assets sit on each dollar of own money. A household, firm or bank is solvent if its assets cover its debts, and losses first hit equity, then creditors. Leverage multiplies returns on equity both ways, so an asset loss of $1/\lambda$ of assets wipes out equity.

For a bank with capital $K$, total assets $L$ and risky fraction $\alpha$, the critical return is $p^{\ast} = 1 - 1/(\alpha\lambda)$, and the probability of default is the probability that the return falls below it. Value at risk expresses the same rule as "capital must cover the loss that occurs with 5 percent probability", which for Normal returns limits $\alpha\lambda$ to $1/(1.645\sigma)$. Safe leverage falls when volatility rises. High leverage with a low risky share can be safe; the European bank example shows that it is only as safe as the assets called safe.

A leveraged bank hit by a loss $\ell$ must sell $(\lambda - 1)\ell$ of assets to restore leverage, or raise $\ell$ of capital. If many banks sell together prices fall further and the loop can run away; in the author's simple model it does so once the price-impact coefficient passes $1/(\lambda - 1)$.

- A balance sheet balances because equity is the residual: $L = D + K$, $\lambda = L/K$.
- Capital tomorrow is $K + (p - 1)\alpha L$; the return on capital is $(p - 1)\alpha\lambda$.
- A bank fails when assets are below debt, that is when $p < p^{\ast} = 1 - 1/(\alpha\lambda)$.
- For uniform $p$ on $[a, b]$, the default probability is $(p^{\ast} - a)/(b - a)$.
- The 5 percent VaR rule is the same as a default probability of at most 5 percent; for Normal returns the largest exposure is $1/(1.645\sigma)$.
- Restoring leverage after a loss $\ell$ requires selling $(\lambda - 1)\ell$ or raising $\ell$ in capital.
- Fire sales feed on themselves; the loop gain in the author's model is $(\lambda - 1)\kappa$.

Chapter 2 asks why banks exist at all, given how fragile they are, and Chapter 5 returns to the amplification of shocks through asset prices in an equilibrium model.

## Sources

- MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014, Francesco Giavazzi: [course page](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/).
- Lecture notes for the first sessions, "Macroeconomics and the Financial Crisis": the outline, balance sheets (household and bank), leverage and fragility, leverage and the probability of default, value at risk, leverage of US and European banks, leverage cycles and fire sales.
- Problem Set 1 and its solutions, Questions 1 and 2 (leverage and solvency of a bank; uniformly distributed returns), adapted for Worked examples 1.4 and 1.5 and Exercises 4 and 6.
- Lecture slides on the financial crisis (house prices and household debt, asset prices and banks' leverage), used for the household amplification example and Worked example 1.8.
- Exam 1 true/false questions on bank leverage and on European versus US banks, used for Worked example 1.3 and Exercise 8.
- Beyond the course: the fire-sale spiral model of Section 1.9 (Worked example 1.9, Exercises 12 and 16, and the second interactive), the risk-exposure notation $e = \alpha\lambda$, and the hypothetical risky shares in Worked example 1.7 are the author's own constructions. Third-party figures in the lecture notes (write-down charts) are not reproduced.
