## 14.1 Borrowing today, taxing tomorrow

In 1815 Britain had just finished more than twenty years of war, and its government owed a sum larger than two years of the nation's income. Two centuries later, governments across the rich world borrowed heavily to fight the financial crisis of 2008 and the recession that followed it. Each time the same questions come back. Should a government pay for its spending with taxes now, or borrow now and tax later? Does the choice change how much households consume, and therefore output? And how much debt is too much?

A household that spent more than it earned every year would eventually be cut off by its bank. A government is different in one respect that the lecture notes put first: countries, and their governments, are in for the long term. A government does not need to balance its books year by year. It can spend more than it collects in taxes today, running up debt, provided it will be able to repay that debt later out of tax revenue in excess of spending. If investors did not believe that, they would not buy its bonds.

So fiscal policy has a time dimension, and to think about it clearly we need a way to compare money and goods that arrive at different dates. That tool is the **present value**. With it this chapter builds, step by step, the main results of the course's notes on fiscal policy:

- the *intertemporal budget constraints* of a government and of a household, which say that what is spent over time must be paid for over time;
- *Ricardian equivalence*, the striking theorem that, under stated assumptions, it does not matter whether a given path of government spending is financed with taxes or with debt;
- the *limits* of that theorem, when households have shorter horizons than the government, cannot borrow, or face uncertainty;
- *expansionary fiscal contractions*, where cutting government spending raised output, as in Denmark in the 1980s;
- the *law of motion of the debt-to-GDP ratio*, which shows why the gap between the interest rate and the growth rate decides whether debt is sustainable, and how investor panic can push a country over the edge;
- *tax smoothing*, the reason a war is better paid for with debt than with one enormous tax bill.

Chapters 7 and 8 treated taxes as a number $T$ that lowers this year's disposable income. This chapter shows when that is a good description and when it is badly wrong.

## 14.2 Present value: adding up goods that arrive at different dates

### Corn today and corn tomorrow

The notes start from a picture you can hold in your hand. Suppose the economy has a technology that turns goods today into goods tomorrow: one unit of corn planted as seed today yields $1 + r$ units of corn next year. If $y_t$ units are planted in period $t$, then

$$
y_{t+1} = (1 + r)\, y_t .
$$

Here $t$ counts periods (years, say), and $r$ is the **real interest rate**: real because it is measured in goods, not in money. Lending at rate $r$ is the financial version of the same technology. Hand someone one unit of goods today and you are repaid $1 + r$ units next year.

What is a unit of next year's corn worth in terms of today's corn? To obtain one unit next year you must plant $1/(1 + r)$ units today, because $(1 + r)\cdot \frac{1}{1+r} = 1$. So the price of one unit of period $t+1$ goods, measured in period $t$ goods, is

$$
\frac{\text{units of goods at time } t}{\text{units of goods at time } t + 1} = \frac{1}{1 + r} .
$$

This price is less than one whenever $r > 0$: goods in the future are cheaper than goods now, because goods now can be planted and grow. If you own $y_t$ units today and will receive $y_{t+1}$ units next year, the only sensible way to add the two amounts is to convert both into the same unit first. In units of today's goods your total is

$$
y_t + \frac{y_{t+1}}{1 + r} .
$$

Adding $y_t + y_{t+1}$ directly would be like adding dollars and euros without an exchange rate. The factor $1/(1+r)$ is exactly that exchange rate, between today and tomorrow.

The analogy has a limit. A currency exchange rate can move either way, but the "exchange rate between dates" is below one only because $r > 0$. If the real interest rate were negative, as it briefly was for some safe government bonds after 2010, future goods would be worth *more* than present goods. The finite-horizon formulas below still hold with $r < 0$, as long as $r > -1$. The perpetuity formula does not: its infinite sum converges only for $r > 0$ (with $r < 0$ the terms grow and the sum has no finite value), so the perpetuity and infinite-horizon results of this chapter assume $r > 0$.

### The present value of a stream

Two periods become many by repeating the argument. Goods that arrive two periods from now must be discounted twice: to have one unit at $t + 2$ you need $1/(1+r)$ units at $t + 1$, which need $1/(1+r)^2$ units at $t$. In general, one unit $i$ periods from now is worth $1/(1+r)^i$ units today. The number $1/(1+r)^i$ is called the **discount factor** for horizon $i$.

> **Definition (present value)**
>
> The present value (or present discounted value, PDV) at time $t$ of a stream of payments $x_t, x_{t+1}, \ldots, x_{t+N}$ is
>
> $\mathrm{PDV}_t = \displaystyle\sum_{i=0}^{N} \frac{x_{t+i}}{(1+r)^i} = x_t + \frac{x_{t+1}}{1+r} + \frac{x_{t+2}}{(1+r)^2} + \cdots + \frac{x_{t+N}}{(1+r)^N}$.

The present value is the amount of goods you would need *today*, invested at rate $r$, to reproduce the whole stream exactly. That interpretation is what makes it the right yardstick: two streams with the same present value can be converted into one another by borrowing and lending, so anyone who can borrow and lend at $r$ is indifferent between them.

Two special streams have closed-form present values, and we will use both.

**A perpetuity** pays $x$ in every period forever, starting next period. Its present value is

$$
P = \frac{x}{1+r} + \frac{x}{(1+r)^2} + \frac{x}{(1+r)^3} + \cdots .
$$

Write $q = 1/(1+r)$, which lies strictly between 0 and 1 when $r > 0$. Then $P = x(q + q^2 + q^3 + \cdots)$. The geometric series $q + q^2 + \cdots$ equals $q/(1 - q)$ for $|q| < 1$ (multiply the sum $S$ by $q$, subtract, and $S - qS = q$). Since $1 - q = r/(1+r)$, we get $q/(1-q) = \frac{1/(1+r)}{r/(1+r)} = 1/r$, so

$$
P_{\text{perpetuity}} = \frac{x}{r} .
$$

**An annuity** pays $x$ in each of the next $n$ periods, starting next period, and then stops. It is a perpetuity minus a second perpetuity that starts after period $n$. The second perpetuity is worth $x/r$ as of period $n$, hence $x/[r(1+r)^n]$ today, so

$$
P_{\text{annuity}} = \frac{x}{r} - \frac{x}{r(1+r)^n} = x\,\frac{1 - (1+r)^{-n}}{r} .
$$

The fraction $\big(1 - (1+r)^{-n}\big)/r$ is the **annuity factor**: the present value of one unit a period for $n$ periods.

> **Worked example 14.1: three streams at 4 or 5 percent**
>
> (a) You will receive 100 today, 100 in a year and 100 in two years, and $r = 5\%$. The present value is $100 + 100/1.05 + 100/1.05^2 = 100 + 95.24 + 90.70 = 285.94$. Not 300: the later payments are worth less today.
>
> (b) A perpetuity pays 6 a year from next year, at $r = 4\%$. Its value is $6/0.04 = 150$. Sanity check: 150 invested at 4% earns exactly 6 a year forever, without touching the principal.
>
> (c) An annuity pays 10 a year for 30 years at $r = 4\%$. Since $1.04^{-30} = 0.3083$, the annuity factor is $(1 - 0.3083)/0.04 = 17.29$, and the value is $172.92$. A perpetuity of 10 would be worth 250; the payments after year 30 account for the remaining 77.08.

The figure below plots the discount factor $1/(1+r)^i$ against the horizon $i$ for three interest rates, with the 30-year annuity of part (c) shaded under the 4% curve.

<!-- visual:f14-1 -->

Notice how quickly the curves separate. At 2% a payment 30 years away keeps 55% of its value; at 8% it keeps less than 10%. That sensitivity to $r$ will matter twice in this chapter: for how much households value their future income, and for how heavy a given stock of government debt is.

### Ricardo's war loan

The notes take their central example from David Ricardo, the British economist, who in his *Essay on the Funding System* (1820) asked whether it made any difference to finance a war costing £20 million with £20 million of taxes in one year, or with perpetual government bonds (*consols*) paying £1 million of interest a year forever, the interest being paid out of future taxes. At an interest rate of 5% Ricardo concluded that the modes were of the same value. In the notes' summary of his essay, 20 million in one payment, 1 million a year forever, or £1.2 million for 45 years were all equivalent.

> **Worked example 14.2: checking Ricardo's arithmetic**
>
> One payment of 20 today is worth 20.
>
> A perpetuity of 1 a year at $r = 5\%$ is worth $1/0.05 = 20$. Exactly equal.
>
> An annuity of 1.2 a year for 45 years: $1.05^{45} = 8.985$, so the annuity factor is $(1 - 1/8.985)/0.05 = 17.774$ and the value is $1.2 \times 17.774 = 21.33$. This is close to 20 but not equal. The payment that matches 20 exactly over 45 years at 5% is $20/17.774 = 1.125$ a year; equivalently, 1.2 a year for 45 years is worth exactly 20 at an interest rate of about 5.45%. The third option is a round approximation, but the principle survives: once streams are valued at the same interest rate, different time patterns can carry the same burden.

Ricardo's own doubts, which we meet in Section 14.8, use the same arithmetic: a perpetual payment of £50 a year at 5% is worth $50/0.05 = 1000$, the same as a single tax of £1000.

## 14.3 Consumption depends on wealth

### A better consumption function

Until now the course's consumption function has been $C = c_0 + c_1 Y_D$, consumption rising with current disposable income $Y_D = Y - T$ (Chapter 7). That is a reasonable first approximation for a household that spends what comes in. But a student who expects a well-paid job next year, or a retiree living off savings, does not tie spending to this year's income. The notes take a step beyond the old consumption function: consumption also depends on a household's **wealth**,

$$
C = C\big(Y^{\text{disp}},\ \text{Wealth}\big), \qquad \text{Wealth} = W^{\text{financial}} + W^{\text{housing}} + \mathrm{PDV}\big(Y^{\text{disp}}\big).
$$

The three components are:

- **Financial wealth** $W^{\text{financial}}$: stocks, bonds and bank deposits, net of debts.
- **Housing wealth** $W^{\text{housing}}$: the value of the family's house. The notes stress why it counts: the house can serve as *collateral* to borrow from a bank. (Chapter 5 showed how borrowing against collateral amplifies shocks; Chapter 16 returns to house prices in the crisis.)
- **Human wealth** $\mathrm{PDV}(Y^{\text{disp}})$: the present value of expected income net of taxes over a lifetime,

$$
\mathrm{PDV}\big(Y^{\text{disp}}\big) = \sum_{i=0}^{T} \frac{Y_{t+i} - T_{t+i}}{(1+r)^i} .
$$

Careful with notation: in this sum the capital $T$ above the summation sign is the household's horizon, while $T_{t+i}$ inside the sum is the tax paid in period $t+i$. The notes use the same letter for both; we will write $N$ for horizons from now on to avoid the clash.

The notes illustrate human wealth with a student at a business school who goes to a bank and asks for a loan, anticipating a job on Wall Street. If the bank lends, the student's consumption today can reflect income that has not yet arrived. If the bank refuses, it cannot. That refusal, a *liquidity constraint*, is one of the two assumptions on which the rest of the chapter turns (Section 14.8).

> **Worked example 14.3: a student's human wealth**
>
> A student earns 10 (thousand) after tax this year and next year while studying, then expects 50 a year after tax for three years, after which we stop counting. With $r = 5\%$,
>
> $\mathrm{PDV}(Y^{\text{disp}}) = 10 + \dfrac{10}{1.05} + \dfrac{50}{1.05^2} + \dfrac{50}{1.05^3} + \dfrac{50}{1.05^4} = 10 + 9.52 + 45.35 + 43.19 + 41.14 = 149.20$.
>
> If she also has 5 in savings and owns no house, her wealth is $5 + 0 + 149.20 = 154.20$. Current income, 10, is less than a fifteenth of it. A consumption function that looks only at current income would badly understate what she can afford, if she can borrow.

### Why wealth links fiscal policy to consumption

The dependence of consumption on wealth is what lets fiscal policy affect consumption, and through it output, in ways the multiplier of Chapter 7 misses. Human wealth is computed from income *net of taxes*, so anything that changes households' expectations of future taxes changes their wealth today, even if this year's taxes do not move. To see exactly how, we need the budget constraints of the government and of households over time.

## 14.4 Intertemporal budget constraints

### Two periods for the government

Following the notes, assume there are only two periods, 1 and 2. The government spends $G_1$ and $G_2$ and collects taxes $T_1$ and $T_2$ (all in units of goods). It starts with no debt and must end with none: no investor will hold its bonds after period 2, because there is no period 3 in which to be repaid.

In period 1, if spending exceeds taxes the government borrows the difference by selling bonds. Call the debt at the end of period 1 $B_1$:

$$
B_1 = G_1 - T_1 .
$$

(If $T_1 > G_1$ then $B_1 < 0$: the government has lent to the private sector.) In period 2 it must pay for $G_2$ and also repay the debt with interest, $(1 + r)B_1$, ending with zero debt:

$$
T_2 = G_2 + (1 + r) B_1 .
$$

Substitute the first equation into the second: $T_2 = G_2 + (1+r)(G_1 - T_1)$. Divide every term by $1 + r$, which is legal because $1 + r > 0$:

$$
\frac{T_2}{1+r} = \frac{G_2}{1+r} + G_1 - T_1 .
$$

Move $T_1$ to the left-hand side and we arrive at the **government's intertemporal budget constraint**:

$$
T_1 + \frac{T_2}{1+r} = G_1 + \frac{G_2}{1+r} .
$$

In words: *the present value of taxes equals the present value of spending*. The government can choose the timing of taxes freely, but not their present value; that is pinned down by its spending.

### Two periods for a household

Now a household with (pre-tax) income $Y_1, Y_2$, paying taxes $T_1, T_2$ and consuming $C_1, C_2$. As in the notes, assume for the moment that financial and housing wealth are zero, so that the only wealth is human wealth. In period 1 the household saves $S_1 = (Y_1 - T_1) - C_1$; if $S_1 < 0$ it borrows. It can borrow or lend at the same rate $r$ as the government. In period 2 it consumes its disposable income plus its savings with interest, leaving nothing:

$$
C_2 = (Y_2 - T_2) + (1+r)S_1 = (Y_2 - T_2) + (1+r)\big[(Y_1 - T_1) - C_1\big].
$$

Divide by $1 + r$ and collect consumption on the left. The **household's intertemporal budget constraint** is

$$
C_1 + \frac{C_2}{1+r} = (Y_1 - T_1) + \frac{Y_2 - T_2}{1+r} .
$$

The present value of consumption equals the present value of disposable income, that is, human wealth. The household picks *any* pair $(C_1, C_2)$ satisfying this equation; which pair depends on its preferences. Throughout the chapter we use the simplest preference the notes use: households like a smooth consumption path, and with $r$ equal to their rate of time preference they choose $C_1 = C_2$. Many results, including Ricardian equivalence itself, do not depend on that choice; we say so where it matters.

### The budget line

In a diagram with $C_1$ on the horizontal axis and $C_2$ on the vertical axis, the household's constraint is a straight line. Solving for $C_2$:

$$
C_2 = (1+r)\Big[(Y_1 - T_1) + \frac{Y_2 - T_2}{1+r}\Big] - (1+r)\,C_1 .
$$

Its slope is $-(1+r)$: giving up one unit of consumption today buys $1 + r$ units tomorrow. It crosses the horizontal axis at human wealth $H = (Y_1 - T_1) + (Y_2 - T_2)/(1+r)$ (everything consumed today) and passes through the **endowment point** $(Y_1 - T_1,\ Y_2 - T_2)$, where the household neither borrows nor lends. Points to the right of the endowment point along the line involve borrowing in period 1; points to the left involve saving.

> **Worked example 14.4: one government, three tax plans**
>
> The government will spend $G_1 = 50$ and $G_2 = 63$; the real interest rate is $r = 5\%$. The present value of spending is $\mathrm{PDV}(G) = 50 + 63/1.05 = 50 + 60 = 110$.
>
> Plan A, balanced each period: $T_1 = 50$, $T_2 = 63$. Present value of taxes: $50 + 60 = 110$.
>
> Plan B, a tax cut today: $T_1 = 30$. The government borrows $B_1 = 50 - 30 = 20$ and must collect $T_2 = 63 + 1.05 \times 20 = 84$. Present value: $30 + 84/1.05 = 30 + 80 = 110$.
>
> Plan C, a surplus today: $T_1 = 70$. The government lends 20 (so $B_1 = -20$) and needs only $T_2 = 63 - 21 = 42$. Present value: $70 + 40 = 110$.
>
> A household with $Y_1 = 200$ and $Y_2 = 210$ has pre-tax human wealth $200 + 210/1.05 = 400$. Under every plan its after-tax human wealth is $400 - 110 = 290$, because it is pre-tax wealth minus the present value of taxes, and that present value is 110 in all three plans. Its endowment point moves, from $(150, 147)$ under A to $(170, 126)$ under B and $(130, 168)$ under C, but all three points lie on the same budget line $C_1 + C_2/1.05 = 290$.

The next figure draws that line and the three endowment points.

<!-- visual:f14-2 -->

Look at what moves and what does not. A change in the timing of taxes slides the endowment point *along* the budget line: down and to the right for a tax cut today paid for by higher taxes tomorrow. The line itself does not shift, because its position is set by after-tax human wealth, and the government's budget constraint has fixed the present value of taxes. That observation is the whole of Ricardian equivalence; the next section states it as a theorem.

## 14.5 Ricardian equivalence

### Statement

> **Theorem 14.1 (Ricardian equivalence)**
>
> Suppose (i) households' horizon is the same as the government's, so that they expect to pay all the taxes the government will levy to repay its debt; (ii) households can borrow and lend freely at the same real interest rate $r$ as the government; (iii) taxes are lump-sum (they do not depend on what households do), and the path of government spending is given. Then the household's set of affordable consumption plans, and therefore its chosen consumption, depends on government spending only through $\mathrm{PDV}(G)$, and not at all on how that spending is divided between taxes and debt.

The notes reach this conclusion in two steps. They first assume households realise that the government is subject to an intertemporal budget constraint, and then compare two ways of financing the same spending.

### Proof

**Case 1: a balanced budget in each period**, $T_1 = G_1$ and $T_2 = G_2$. Substituting into the household constraint,

$$
C_1 + \frac{C_2}{1+r} = (Y_1 - T_1) + \frac{Y_2 - T_2}{1+r} = (Y_1 - G_1) + \frac{Y_2 - G_2}{1+r} .
$$

**Case 2: debt finance.** No taxes in period 1, $T_1 = 0$, so all of $G_1$ is borrowed, $B_1 = G_1$; in period 2 taxes pay for $G_2$ and repay the debt, $T_2 = G_2 + (1+r)B_1 = G_2 + (1+r)G_1$. Substituting,

$$
\begin{aligned}
C_1 + \frac{C_2}{1+r} &= (Y_1 - 0) + \frac{Y_2 - G_2 - (1+r)G_1}{1+r}\\
&= Y_1 + \frac{Y_2 - G_2}{1+r} - G_1\\
&= (Y_1 - G_1) + \frac{Y_2 - G_2}{1+r} .
\end{aligned}
$$

The middle step splits the fraction and uses $(1+r)G_1/(1+r) = G_1$. The right-hand side is identical to Case 1.

**Any financing plan.** The two cases are instances of a general argument. For any taxes satisfying the government's constraint, rearrange it as $T_1 + T_2/(1+r) = G_1 + G_2/(1+r)$ and subtract it from the household's right-hand side:

$$
(Y_1 - T_1) + \frac{Y_2 - T_2}{1+r} = Y_1 + \frac{Y_2}{1+r} - \Big(T_1 + \frac{T_2}{1+r}\Big) = Y_1 + \frac{Y_2}{1+r} - \Big(G_1 + \frac{G_2}{1+r}\Big).
$$

The right-hand side contains $G_1$ and $G_2$ but no taxes. So the household's budget line, and the set of plans it can afford, is the same for every tax plan that pays for the given spending. Whatever plan the household chose under one tax schedule, it can still afford and will still choose under any other. ∎

Notice where each assumption was used. Assumption (i) let us put $T_2$, *including the repayment of debt*, into the household's own budget. Assumption (ii) let us write the household's constraint as a single present-value equation at the government's interest rate: without borrowing, the household also faces $C_1 \le Y_1 - T_1$, and that extra inequality depends on the timing of taxes. Assumption (iii) ensures that the timing of taxes does not change $Y_1$ or $Y_2$. Preferences were never used: Ricardian equivalence holds whatever consumption path the household likes.

As the notes put it, the way the government finances a given level of spending makes no difference; all that matters is

$$
\mathrm{PDV}(G) = G_1 + \frac{G_2}{1+r} .
$$

### What households do with a tax cut

If consumption does not change when taxes are cut today, where does the extra disposable income go? Into saving. In Plan B of Worked example 14.4 the household receives 20 more in period 1. It knows that the government will need $1.05 \times 20 = 21$ more in taxes in period 2. So it saves the 20, buys the government's new bonds, and uses the 21 of principal and interest to pay the higher taxes. Private saving rises by exactly the amount public saving falls, and national saving is unchanged.

> **Worked example 14.5: the three plans in consumption and saving**
>
> Continue Worked example 14.4. With a preference for equal consumption, $C_1 = C_2 = C$ and $C(1 + 1/1.05) = 290$, so $C = 290 \times 1.05/2.05 = 148.54$ in every plan.
>
> Private saving in period 1, $S_1 = Y_1 - T_1 - C$, is $150 - 148.54 = 1.46$ under Plan A, $170 - 148.54 = 21.46$ under Plan B and $130 - 148.54 = -18.54$ under Plan C (the household borrows). The differences are exactly $\pm 20$, the government's deficit or surplus.
>
> Check period 2 under Plan B: $C_2 = (Y_2 - T_2) + 1.05\,S_1 = (210 - 84) + 1.05 \times 21.46 = 126 + 22.54 = 148.54$. Under Plan C: $(210 - 42) + 1.05 \times(-18.54) = 168 - 19.46 = 148.54$.

The interactive below lets you choose the period-1 tax yourself. The government's budget constraint computes $T_2$, the household's endowment point slides along a fixed budget line, and the chosen consumption stays put. A toggle removes the household's ability to borrow; we return to it in Section 14.8.

<!-- visual:i14-1 -->

Try three things. Move $T_1$ from 50 down to 0: saving rises one for one and consumption does not budge. Raise $G_1$ instead: the whole budget line shifts in, and consumption falls in both periods. Then switch on the borrowing constraint and raise $T_1$ above about 51.5: now the timing of taxes suddenly matters.

### Ricardo's conclusion, stated precisely

A popular summary of the theorem is that *government bonds are not net wealth*. A household that holds a government bond owns a claim to future interest and principal, but as a taxpayer it also owes the future taxes that will pay that interest and principal. Under the three assumptions the asset and the liability have the same present value and cancel. Exercise 5 asks you to prove this when households start out holding government debt.

The theorem is also called the *Ricardo-Barro proposition*, after Robert Barro, who revived it in 1974. (This attribution is supplementary; the course notes name only Ricardo.) The Exam 3 of Fall 2011 asks students to define it "showing that you have understood", and a good two-sentence definition is: *with lump-sum taxes, households that can borrow freely and expect to pay all future taxes react only to the present value of their taxes, which the government's budget constraint ties to the present value of its spending; so replacing taxes by debt, or debt by taxes, leaves consumption unchanged.*

## 14.6 Government spending and private consumption

### Spending, not financing, is what households feel

Ricardian equivalence says that the *financing* of government spending does not matter. It does not say that government spending does not matter. On the contrary: once taxes are out of the picture, spending is the only fiscal variable left in the household's budget, and it enters with a minus sign.

The notes make the point with a thought experiment. Let period-1 spending rise from $G_1$ to some $G_1' > G_1$, while $G_2$ does not change. Before the change, the household's budget constraint is

$$
C_1 + \frac{C_2}{1+r} = (Y_1 - G_1) + \frac{Y_2 - G_2}{1+r} ,
$$

and after it the same equation holds with $G_1'$ in place of $G_1$. Since $G_1' > G_1$, the right-hand side is smaller: the present value of consumption must fall. Differentiating the right-hand side with respect to $G_1$ (holding $Y_1$, $Y_2$, $G_2$ and $r$ fixed),

$$
\frac{d}{dG_1}\Big(C_1 + \frac{C_2}{1+r}\Big) = -1 < 0 .
$$

Every extra unit the government spends today removes one unit from the present value of what households can consume. It makes no difference whether the extra unit is taxed today or borrowed and taxed tomorrow; by Theorem 14.1 only $\mathrm{PDV}(G)$ counts.

The notes stress that this sign is *the opposite* of what the course found in Chapters 7 and 8. There, a rise in $G$ raised output, which raised disposable income, which raised consumption: $C$ went up with $G$ through the multiplier. Here, with output held fixed, a rise in $G$ lowers the consumption households can afford over their lifetime.

### How the fall in consumption is spread over time

How much does consumption fall *today*? That depends on preferences, and here we need the smoothing assumption of Section 14.4. If the household chooses $C_1 = C_2 = C$, its budget constraint reads $C\big(1 + \frac{1}{1+r}\big) = H$, where $H$ is after-tax human wealth. Since $1 + \frac{1}{1+r} = \frac{2+r}{1+r}$,

$$
C = \frac{1+r}{2+r}\, H .
$$

A one-unit rise in $G_1$ lowers $H$ by one unit, so

$$
\frac{dC_1}{dG_1} = -\frac{1+r}{2+r} ,
$$

which is a little more than $-\tfrac12$ when $r$ is small. The household spreads the burden of the extra spending across both periods, cutting each period's consumption by about half of it.

Now suppose the rise in spending is **permanent**: $G_1$ and $G_2$ both rise by $\Delta G$. Then $\mathrm{PDV}(G)$ rises by $\Delta G\big(1 + \frac{1}{1+r}\big) = \Delta G\,\frac{2+r}{1+r}$, so $H$ falls by that amount, and

$$
\Delta C = \frac{1+r}{2+r}\cdot\Big(-\Delta G\,\frac{2+r}{1+r}\Big) = -\Delta G .
$$

A permanent rise in government spending is matched one for one by a permanent fall in private consumption. Total demand $C + G$ in period 1 does not change at all.

> **Worked example 14.6: temporary and permanent spending increases**
>
> Return to the economy of Worked example 14.4: $Y_1 = 200$, $Y_2 = 210$, $G_1 = 50$, $G_2 = 63$, $r = 5\%$, so $H = 290$ and $C = 148.54$.
>
> *Temporary increase.* $G_1$ rises by 10, to 60, financed in any way at all. Then $\mathrm{PDV}(G) = 60 + 60 = 120$, $H = 400 - 120 = 280$ and $C = 280 \times 1.05/2.05 = 143.41$. Consumption falls by $148.54 - 143.41 = 5.12$ in each period, which is $10 \times 1.05/2.05 = 5.12$, as the formula says. Period-1 demand $C_1 + G_1$ rises from $198.54$ to $203.41$, by $4.88$: less than the 10 the government added.
>
> *Permanent increase.* $G_1$ rises to 60 and $G_2$ to 73. Now $\mathrm{PDV}(G) = 60 + 73/1.05 = 129.52$, $H = 270.48$ and $C = 270.48 \times 1.05/2.05 = 138.54$: exactly 10 below the original 148.54. Period-1 demand is $138.54 + 60 = 198.54$, unchanged.

### What this means for output

In the notes' two-period model, incomes $Y_1$ and $Y_2$ are taken as given; fiscal policy cannot change them. The notes say plainly what that means: we are looking at the medium run, where output is at its natural level $y_n$ and does not depend on $M$, $G$ or $T$. If output cannot move, private demand *must* fall when $G$ rises, and the only question is which component gives way.

The answer differs between models. In the AS-AD model of Chapter 10, a rise in $G$ raises the price level, real money $M/P$ falls, the interest rate rises and *investment* falls to make room for $G$. In the model of this chapter it is *consumption* that falls, and the fall has nothing to do with the interest rate: it comes from households expecting higher taxes. The notes draw the consequence. When crowding out works through the interest rate, $G$ affects output while prices are fixed, and the effect fades as prices adjust. When crowding out works through consumption and anticipated taxes, the effect of $G$ on output can be zero *even with fixed prices*. Worked example 14.6 shows the extreme case: a permanent rise in $G$ leaves period-1 demand exactly unchanged, so there is nothing for the multiplier to multiply.

Can government spending raise natural output itself? The notes give a careful answer. The natural level of output depends on firms' markups and on how generous unemployment benefits are (Chapter 9), and $G$ can do nothing about those. But output also depends on the production function $Y = AN$. If $G$ is spent on public infrastructure that makes private firms more efficient, it raises $A$, so it raises $Y$ for any amount of labour $N$, and natural output rises with it. Whether a particular spending programme does that is an empirical question, not a theorem.

## 14.7 Expansionary fiscal contractions

### Denmark, 1983 to 1986

If a rise in $G$ lowers consumption, perhaps a *cut* in $G$ raises it. The notes present a striking episode. Denmark tightened fiscal policy sharply in 1983. The table reproduces the figures in the course notes, which come from a 1990 study by Giavazzi and Pagano, "Can Severe Fiscal Contractions Be Expansionary?". The numbers are average yearly growth rates over each period (the notes label them so; the rows for the deficit and the debt are as printed there).

| | 1979 to 1982 | 1983 to 1986 |
|---|---|---|
| Government spending $G$ | +4.0 | 0.0 |
| Taxes $T$ | -0.03 | +1.3 |
| Deficit $G - T$ | +1.8 | -1.8 |
| Change in debt | +10.2 | 0.0 |
| Disposable income | +2.6 | -0.3 |
| Consumption $C$ | -0.8 | +3.7 |
| Investment $I$ | -2.9 | +12.7 |
| GDP | +1.3 | +3.2 |

The figure below shows the same numbers as paired bars, one pair per variable.

<!-- visual:f14-3 -->

Read the second column slowly. Spending stopped growing, taxes rose, the deficit turned around and debt stopped growing. Disposable income *fell*, by 0.3 percent a year. A Keynesian consumption function $C = c_0 + c_1(Y - T)$ predicts that consumption should have fallen too. Instead consumption grew 3.7 percent a year, investment 12.7 percent a year, and GDP accelerated from 1.3 to 3.2 percent. The notes draw the conclusion: a fiscal contraction can be expansionary if consumption rises enough to more than make up for the cut in $G$. Fiscal contractions can be good news for the economy.

### How can this be possible?

The notes answer with the result of Section 14.6. If Ricardian equivalence holds, a fall in government spending *raises* the present value of private consumption. Ignoring investment for a moment, output demanded is $Y = C + G$, so

$$
\frac{dY_1}{dG_1} = 1 + \frac{dC_1}{dG_1} ,
$$

and the sign is no longer obvious: the direct effect, $+1$, is offset by a consumption response that is negative. The notes then add that the same argument can be made for investment: if $dI/dG < 0$ too, then a negative $dY_1/dG_1$, a contraction that is expansionary, is even more likely.

But the two-period example already tells us that a purely temporary cut cannot do it, because $dC_1/dG_1 = -\frac{1+r}{2+r}$ is smaller than 1 in size. Even a permanent cut only leaves demand unchanged. For consumption to rise by *more* than $G$ falls, households must expect the government to save them more in the future than it is saving today. That is what a credible programme of consolidation can signal: a cut today announces that future spending, and hence future taxes, will be lower than previously feared. The Spring 2012 Exam 3 puts the idea in one line, as a true-or-false statement: an implication of Ricardian equivalence is that *expected* reductions of future government spending can increase output today. The answer is true: lower expected future spending lowers the present value of expected taxes, households feel richer and consume more today. (The open-economy version of the same exam question is worked through in Chapter 13, Section 13.11.)

> **Worked example 14.7: when does a cut raise demand?**
>
> Take an infinitely lived household that can borrow and lend at $r = 4\%$ and wants the same consumption $C$ every period from now on. Its budget constraint is $C\big(1 + \frac{1}{1.04} + \frac{1}{1.04^2} + \cdots\big) = H$. The bracket is a geometric series with ratio $1/1.04$, which sums to $\frac{1}{1 - 1/1.04} = \frac{1.04}{0.04} = 26$, so $C = H/26 = \frac{0.04}{1.04}H$. Every unit of extra wealth raises consumption by $0.04/1.04 = 0.0385$ a period: the household consumes the interest on its extra wealth, measured at the start of the period.
>
> (a) *A one-off cut.* $G$ falls by 1 this period only. Future taxes fall by 1 in present value, so $H$ rises by 1 and $C$ rises by 0.0385. Demand $C + G$ changes by $-1 + 0.0385 = -0.96$. The cut is contractionary, almost one for one.
>
> (b) *A permanent cut.* $G$ falls by 1 this period and every future period. The present value of the cuts is $1 + 1/0.04 = 26$ (one now, plus a perpetuity of 1 from next period). $C$ rises by $26 \times 0.0385 = 1$. Demand is unchanged.
>
> (c) *A cut that signals more to come.* $G$ falls by 1 this period, and households now expect future spending to be 1.5 lower in every later period. The present value is $1 + 1.5/0.04 = 38.5$, so $C$ rises by $38.5 \times 0.04/1.04 = 1.48$. Demand *rises* by $0.48$. The contraction is expansionary.

The example makes clear what the Danish episode needed: households had to believe that the cuts were the start of a lasting change. A cut that is expected to be reversed next year is contractionary, just as the multiplier says.

> **Warning: one episode, several explanations**
>
> The Danish numbers are consistent with the expectations channel, but a table of growth rates cannot prove a mechanism. Other things happened at the same time; the investment boom, for example, may also reflect falling interest rates and confidence about the end of a period of rising debt, which is the notes' remark that the argument can also be made for investment. The episode shows that a fiscal contraction *can* go with expansion. It does not show that every contraction will.

## 14.8 The limits of Ricardian equivalence

### Ricardo's own doubts

Ricardo did not believe his theorem described real behaviour. In the same essay he wrote that the people who pay the taxes "never so estimate them, and therefore do not manage their private affairs accordingly". He gave an example. It would be hard, he said, to convince a man owning £20,000 that "a perpetual payment of £50 per annum was equally burdensome with a single tax of £1000". At 5 percent the two have exactly the same present value, $50/0.05 = 1000$, as Section 14.2 showed. Ricardo's point was that people do not think in present values. In the notes' words, only if people had rational expectations would they be indifferent as to when they pay taxes.

The notes then isolate the two assumptions on which the theorem rests:

1. **The horizon of households is the same as that of the government.** People expect to pay all the taxes the government will eventually levy; they do not expect to leave debts, in the form of future taxes, to their children.
2. **People can borrow freely** against their expected future income.

We now drop each in turn, following the notes, and then consider a third complication that the course's problem set raises: uncertainty about future income.

### Failure 1: households' horizon is shorter than the government's

Let the government live for three periods and a household for two. In period 1 the government spends $G_1 = B$, levies no taxes and borrows $B$; there is no spending afterwards, $G_2 = 0$.

If the government repays in period 2, it sets $T_2 = B(1+r)$. Then the household's constraint is

$$
C_1 + \frac{C_2}{1+r} = Y_1 + \frac{Y_2 - B(1+r)}{1+r} = (Y_1 - G_1) + \frac{Y_2 - G_2}{1+r} ,
$$

using $G_1 = B$ and $G_2 = 0$: the Ricardian result.

Now suppose households anticipate that the government will wait until period 3 to balance its books: $T_2 = 0$ and $T_3 = B(1+r)^2$, the debt plus two years of interest. Our household does not expect to be around in period 3. Its constraint contains no taxes at all:

$$
C_1 + \frac{C_2}{1+r} = Y_1 + \frac{Y_2}{1+r} .
$$

In this case

$$
\frac{d}{dG_1}\Big(C_1 + \frac{C_2}{1+r}\Big) = 0, \qquad \text{not } {<}\,0 .
$$

Debt-financed spending no longer reduces the household's consumption, because the bill is passed to the next generation. For *this* household, a tax cut financed by debt to be repaid after its lifetime is a genuine gift.

> **Worked example 14.8: passing the bill to the children**
>
> A household lives in periods 1 and 2 with $Y_1 = Y_2 = 100$, and $r = 5\%$. The government spends $G_1 = 20$ in period 1, borrowed in full ($T_1 = 0$), and nothing afterwards.
>
> If the debt is repaid in period 2, $T_2 = 20 \times 1.05 = 21$ and $H = 100 + (100 - 21)/1.05 = 100 + 75.24 = 175.24$, which is $195.24 - 20$: pre-tax wealth $100 + 100/1.05 = 195.24$ minus $\mathrm{PDV}(G) = 20$. Smoothing gives $C = 175.24 \times 1.05/2.05 = 89.76$.
>
> If repayment waits until period 3, $T_3 = 20 \times 1.05^2 = 22.05$, paid by the next generation. Our household's wealth is $H = 195.24$ and it consumes $C = 195.24 \times 1.05/2.05 = 100$ in both periods. The present value of the bill it escapes is $22.05/1.05^2 = 20$, exactly the spending; that burden now falls on its children.

A natural objection is that people care about their children. If parents leave bequests and fully offset the extra taxes their children will face, the family behaves like a single household with an infinite horizon, and equivalence returns. (Beyond the course: this is Robert Barro's 1974 argument. It needs parents to be leaving positive bequests in the first place, and to adjust them precisely.)

### Failure 2: liquidity constraints

The second assumption fails when people cannot borrow on the expectation of higher future income: the business-school student of Section 14.3 whose bank says no. The notes keep the algebra simple with

$$
G_1 = G_2 = G, \qquad Y_1 = Y_2 = Y, \qquad r = 0 ,
$$

and a household that likes a flat path, $C_1 = C_2 = C$. With $r = 0$ the most it can consume over two periods is

$$
C_1 + \frac{C_2}{1+r} = 2C = 2Y - 2G ,
$$

so the optimal path is $C_1 = C_2 = C = Y - G$.

Now let the government levy all taxes in period 1, $T_1 = 2G$ and $T_2 = 0$. This satisfies its budget constraint, $T_1 + T_2 = G_1 + G_2$ at $r = 0$. In period 1, disposable income is $Y_1^{\text{disp}} = Y - 2G$, while optimal consumption is $C = Y - G$; so $C > Y_1^{\text{disp}}$ and the household needs to borrow $G$. In period 2, disposable income is $Y$, more than $C = Y - G$, and the household repays. If the household cannot borrow in period 1, the optimal path cannot be reached. The best it can do is $C_1 = Y - 2G$ and $C_2 = Y$.

In the language of the budget-line figure of Section 14.4, a liquidity constraint adds a vertical wall at $C_1 = Y_1 - T_1$: the household may move left from its endowment point (saving) but not right (borrowing). A change in the timing of taxes moves the endowment point, and with it the wall. So tax timing matters again.

> **Worked example 14.9: when the timing of taxes bites**
>
> (a) Use the notes' setting with $Y = 100$, $G = 20$, $r = 0$. The optimal plan is $C_1 = C_2 = 80$. With taxes front-loaded, $T_1 = 40$ and $T_2 = 0$, disposable incomes are 60 and 100. A household that cannot borrow consumes 60 and then 100. With balanced taxes, $T_1 = T_2 = 20$, it consumes 80 and 80. Moving 20 of taxes from period 1 to period 2 raises period-1 consumption by 20.
>
> (b) Reverse the timing: $T_1 = 0$, $T_2 = 40$. Disposable incomes are 100 and 60. The household wants 80 in each period, which requires *saving* 20 in period 1, and nothing stops it from saving. It consumes 80 and 80. The constraint does not bind, and equivalence holds for this tax change.
>
> (c) A student has $Y_1 = 60$, $Y_2 = 140$, with $G = 20$ in each period and $r = 0$. Her wealth is $(60 - 20) + (140 - 20) = 160$, so she would like 80 in each period. Under balanced taxes her disposable income in period 1 is 40, and if she cannot borrow she consumes 40. A debt-financed tax cut of 20 in period 1 (repaid by 20 of extra taxes in period 2) raises her period-1 disposable income to 60, and she consumes all of it: consumption rises one for one with the tax cut. Her period-2 consumption is $140 - 40 = 100$.

Part (c) is the key fact for policy. For a household whose borrowing constraint binds, the marginal propensity to consume out of a current tax cut is 1, regardless of what the cut implies for future taxes, for as long as the constraint still binds after the cut (Exercise 7(c) shows what happens once it stops binding). The constraint is asymmetric: it matters only when taxes fall due before the income needed to pay them arrives. The same logic answers part (c) of the Fall 2011 exam question on tax timing (Exercise 3) and part (4) of the Spring 2012 question discussed in Chapter 13: without access to credit, a cut in *current* taxes raises consumption today by more than an equal-present-value cut in *future* taxes.

### Failure 3: uncertain income and a minimum standard of living

Problem Set 5 adds a different reason why current resources matter: uncertainty. A household that does not know its future income, and that wants to be sure of some minimum level of consumption, must plan for the bad outcome. It saves more, or borrows less, than a household that plans with expected income.

> **Worked example 14.10: planning for the worst case**
>
> A consumer lives three periods: youth, middle age, old age. She earns 24 (thousand) when young; in middle age she earns 36 or 120, each with probability one half; when old she earns nothing and lives on savings. The real interest rate and inflation are zero, and we ignore taxes.
>
> (a) *Planning with the expected value.* Expected middle-age income is $0.5 \times 36 + 0.5 \times 120 = 78$. With $r = 0$ discounting changes nothing, so the present value of expected lifetime earnings is $24 + 78 + 0 = 102$. Constant expected consumption is $102/3 = 34$ per period. When young she borrows $34 - 24 = 10$.
>
> (b) *Guaranteeing at least 20 in every period.* In the worst case her lifetime earnings are $24 + 36 = 60$, just enough for 20 in each of three periods. To keep that guarantee she can consume at most 20 when young: if she consumed $C_1$, middle and old age would have $24 - C_1 + 36$ to share, and this is at least $2 \times 20 = 40$ only if $C_1 \le 20$. So she consumes 20 and *saves* 4. Compared with part (a), consumption in youth is 14 lower, and borrowing of 10 has become saving of 4.
>
> (c) *If the good outcome arrives.* In middle age she has $4 + 120 = 124$ for two periods and splits it evenly: 62 in middle age and 62 in old age. In the bad outcome she has $4 + 36 = 40$, that is 20 and 20. Consumption is not constant over her life: 20 when young, then 62 or 20.

The lesson for fiscal policy is indirect but important. A household that plans for the worst case ties its consumption more closely to the resources it already has. It reacts more like the liquidity-constrained household of Worked example 14.9 than like the Ricardian household of Section 14.5. If households are uncertain about their future income, about the future taxes they will pay, or about who will pay them, a current tax cut is likely to be partly spent rather than fully saved.

The interactive of Section 14.5 has a second toggle for the short-horizon case: with it on, the government postpones repayment until period 3 and the household ignores the deferred taxes. Try a tax cut with each toggle on, and compare the consumption readouts with the Ricardian baseline.

## 14.9 Fiscal policy in IS-LM, with and without Ricardian equivalence

### The problem-set question

Problem Set 5 asks how the short-run effect of a rise in government spending depends on financing and on whether Ricardian equivalence holds. It compares four cases:

- (a) no Ricardian equivalence, spending financed by debt (taxes unchanged);
- (b) no Ricardian equivalence, spending financed by an equal rise in taxes (a balanced-budget expansion);
- (c) Ricardian equivalence, debt finance;
- (d) Ricardian equivalence, tax finance.

The course's answers are qualitative. In (a) the IS curve shifts right by the full multiplier effect of $\Delta G$. In (b) it shifts right by less, because the tax rise lowers consumption; in the simple Keynesian cross the balanced-budget multiplier is exactly one (Chapter 7). In (c) households anticipate higher future taxes, consume less and save more, so output rises by less than in (a). It rises by *more* than in (b): forward-looking households spread the cut in consumption over all future periods, so the cut today, $\Delta G/N$, is smaller than $c_1$ times the tax increase, provided $1/N < c_1$ (true for $N = 2$ and $c_1 = 0.6$). And (d) is the same as (c), because under equivalence financing does not matter. The ranking is

$$
\Delta Y_{(a)} > \Delta Y_{(c)} = \Delta Y_{(d)} > \Delta Y_{(b)} .
$$

### A numerical version

To see the ranking with numbers, use the IS-LM model of Chapter 8 with consumption $C = c_0 + c_1(Y - T)$, investment $I = \bar I + d_1 Y - d_2 i$ and the LM relation $M/P = f_1 Y - f_2 i$ with $P = 1$. Substituting $i = (f_1 Y - M)/f_2$ into the goods-market equilibrium $Y = C + I + G$ and collecting the terms in $Y$:

$$
Y\Big(1 - c_1 - d_1 + \frac{d_2 f_1}{f_2}\Big) = c_0 - c_1 T + \bar I + G + \frac{d_2}{f_2} M .
$$

Call the bracket $D$. Equilibrium output is $Y = A/D$, where $A$ is the right-hand side, so any change in autonomous demand $\Delta A$ changes output by $\Delta A/D$.

Take $c_0 = 100$, $c_1 = 0.6$, $T = 100$, $\bar I = 100$, $d_1 = 0.1$, $d_2 = 1000$, $G = 200$, $f_1 = 0.2$, $f_2 = 1000$ and $M = 160$, with the interest rate as a decimal. Then $D = 1 - 0.6 - 0.1 + 1000 \times 0.2/1000 = 0.5$ and $A = 100 - 60 + 100 + 200 + 160 = 500$, so $Y = 1000$ and $i = (200 - 160)/1000 = 0.04$, that is 4 percent.

Now we need to model the Ricardian household inside IS-LM. We keep the course's approach: the IS slope is unchanged, and Ricardian behaviour shows up as a change in autonomous consumption. A household that knows it will pay $\Delta G$ more in taxes, in present value, and smooths the burden over $N$ periods (with $r \approx 0$) lowers consumption today by $\Delta G/N$ at any given current income. With $N = 2$, as in the two-period model, the cut is $\tfrac12 \Delta G$.

> **Worked example 14.11: four ways to spend 10 more**
>
> In each case $G$ rises from 200 to 210.
>
> (a) Debt finance, no equivalence: $\Delta A = 10$, so $\Delta Y = 10/0.5 = 20$. Output is 1020 and $i = (204 - 160)/1000 = 4.4\%$.
>
> (b) Tax finance, no equivalence: $T$ also rises by 10, so $\Delta A = 10 - 0.6 \times 10 = 4$ and $\Delta Y = 8$. Output is 1008 and $i = 4.16\%$.
>
> (c) Debt finance with equivalence: households cut consumption by $\tfrac12 \times 10 = 5$ at given income, so $\Delta A = 10 - 5 = 5$ and $\Delta Y = 10$. Output is 1010 and $i = 4.2\%$.
>
> (d) Tax finance with equivalence: the present value of taxes rises by 10 exactly as in (c), so the effect is the same, $\Delta Y = 10$. (Here we are treating a Ricardian household's consumption as depending on taxes only through their present value, so the fact that this year's tax bill is paid now rather than later adds nothing, in particular no extra $c_1 \times 10$ cut.)
>
> The ranking is $20 > 10 = 10 > 8$, as the problem set says. With a longer horizon, $N = 4$, the consumption cut in (c) is 2.5, $\Delta A = 7.5$ and $\Delta Y = 15$: the longer households' horizon, the more they spread the tax burden and the smaller the immediate cut in demand.

All four cases move the IS curve to the right along the same LM curve; they differ only in how far. In each case the interest rate rises with output, by $\Delta i = f_1 \Delta Y / f_2 = 0.0002\,\Delta Y$, which crowds out some investment.

> **Warning: the ranking depends on how the IS curve is modelled (beyond the course)**
>
> The comparison of (c) with (b) treats the Ricardian household's response to the tax burden as smoothed, but its response to extra *current income* as still governed by $c_1$. A fully forward-looking household would also smooth extra current income, so its marginal propensity to consume out of a temporary rise in income would also be about $1/N$, not $c_1$, and the IS curve would be steeper. In the goods-market model of Chapter 7 (fixed interest rate, no investment response) the effect is then $\Delta Y = (\Delta G - \Delta G/N)/(1 - 1/N) = \Delta G$: exactly the balanced-budget result (b). So "(c) is larger than (b)" holds when current income affects consumption more strongly than the present value of future taxes does, for example because some households are liquidity-constrained. It is not a theorem of the fully Ricardian model.

### The medium run

All of these are short-run effects with a fixed price level. In the medium run output returns to its natural level whatever the financing. What differs is the composition of demand: under equivalence, consumption rather than investment absorbs the extra government spending (Section 14.6), so the capital stock, and future output, suffer less from crowding out. Section 14.6 also showed the extreme case of a permanent rise in $G$, which households offset entirely, so that even the short-run effect is zero.

## 14.10 The government's budget: real and nominal deficits

### From goods to dollars

Sections 14.4 and 14.5 lived in a two-period world. Real governments run budgets year after year with a stock of debt that never disappears. To follow that debt we need precise accounting, and first a word about interest rates, because government bonds promise dollars, not corn.

The notes extend the corn technology to money. One dollar in period $t$ buys $1/P_t$ goods, where $P_t$ is the price level. Planted, those goods become $(1+r)/P_t$ goods in period $t+1$, which sell for $\big[(1+r)/P_t\big]P_{t+1}$ dollars. So a dollar today becomes $(1+r)P_{t+1}/P_t$ dollars tomorrow, and that is what a nominal bond must pay:

$$
1 + i = (1+r)\,\frac{P_{t+1}}{P_t} = (1+r)\Big(1 + \frac{P_{t+1} - P_t}{P_t}\Big) = (1+r)(1+\pi) ,
$$

where $i$ is the **nominal interest rate** and $\pi$ the inflation rate. Multiplying out, $i = r + \pi + r\pi$; when $r$ and $\pi$ are a few percent, the product $r\pi$ is tiny and $r \approx i - \pi$, the approximation the course's exams use.

### Definitions

Let $B_t$ be the **real government debt** at the end of period $t$, measured in goods. In period $t$ the government pays real interest $rB_{t-1}$ on the debt it inherited and runs a **primary deficit** $G_t - T_t$: spending other than interest, minus taxes. The **real budget deficit** is the sum, and it is financed by issuing new debt:

$$
(\text{real deficit})_t = rB_{t-1} + G_t - T_t = B_t - B_{t-1} .
$$

The notes also define the deficit as it appears in the government's accounts, in current dollars. Writing a dollar sign in front of variables measured in dollars (so $\$B_t = P_t B_t$),

$$
(\text{nominal deficit})_t = i\,\$B_{t-1} + \$G_t - \$T_t = \$B_t - \$B_{t-1} .
$$

The nominal deficit includes interest at the *nominal* rate, and part of nominal interest is not a real cost at all: it only compensates bondholders for inflation, which erodes the real value of their bonds. The notes state the correction as

$$
(\text{nominal deficit})_t - \pi\,B_{t-1} = (\text{real deficit})_t ,
$$

with both deficits expressed in the same units. It is worth deriving this exactly, to see what the approximation hides. Divide the nominal law of motion $\$B_t = (1+i)\$B_{t-1} + \$G_t - \$T_t$ by $P_t$ and use $\$B_{t-1}/P_t = B_{t-1}P_{t-1}/P_t = B_{t-1}/(1+\pi)$:

$$
B_t = \frac{1+i}{1+\pi}\,B_{t-1} + G_t - T_t = (1+r)B_{t-1} + G_t - T_t .
$$

So the real accounting is exact. The nominal deficit deflated by $P_t$ is $\big(iB_{t-1}\big)/(1+\pi) + G_t - T_t$. Subtract the real deficit $rB_{t-1} + G_t - T_t$ and use $i - r - r\pi = \pi$ (from $i = r + \pi + r\pi$): the difference is exactly $\pi B_{t-1}/(1+\pi)$, the inflation erosion of the inherited debt. When $\pi$ is small, $1 + \pi \approx 1$ and we recover the notes' formula.

> **Worked example 14.12: a nominal deficit of 70 that is really 29**
>
> At the end of last year the government owed 1000 dollars, and the price level was $P_{t-1} = 1$, so real debt was $B_{t-1} = 1000$. The nominal interest rate is 6% and inflation is 4%, so $P_t = 1.04$ and the real rate is $r = 1.06/1.04 - 1 = 1.923\%$ (the approximation $i - \pi$ gives 2%). The real primary deficit is 10, which is $10.4$ in this year's dollars.
>
> Nominal accounts: interest $0.06 \times 1000 = 60$, so the nominal deficit is $60 + 10.4 = 70.4$ and nominal debt rises to $1070.4$.
>
> Real accounts: real debt is $1070.4/1.04 = 1029.23$, so the real deficit is $29.23$. Check with the definition: $rB_{t-1} + G_t - T_t = 0.01923 \times 1000 + 10 = 19.23 + 10 = 29.23$.
>
> Reconcile: the nominal deficit in today's goods is $70.4/1.04 = 67.69$; inflation erosion is $\pi B_{t-1}/(1+\pi) = 40/1.04 = 38.46$; and $67.69 - 38.46 = 29.23$. The notes' shortcut, $70.4 - 0.04 \times 1000 = 30.4$, is close.

With 4 percent inflation, more than half of the headline deficit is compensation for inflation. Ignoring the correction would make fiscal policy look far looser than it is.

### Money finance: seigniorage

A government that controls its central bank has one more source of revenue: printing money. The notes add it to the budget. New money $\Delta M_t$ buys $\Delta M_t/P_t$ goods, which reduce the debt the government needs to issue:

$$
B_t = (1+r)B_{t-1} + G_t - T_t - \frac{\Delta M_t}{P_t} .
$$

This revenue is called **seigniorage**. (In the notes' slide the term is added on the right of the debt equation; it enters with a minus sign here because money creation pays for part of the deficit.) As a share of output,

$$
\frac{\Delta M_t/P_t}{Y_t} = \frac{\Delta M_t}{M_t}\cdot\frac{M_t/P_t}{Y_t} = \frac{\Delta M_t}{M_t}\, L\big(r + \pi^e\big) ,
$$

where $L(i)$ is money demand per unit of real income, a decreasing function of the nominal interest rate $i = r + \pi^e$ (Chapter 8). In the medium run, with output at its natural level and not growing, money growth equals inflation, which equals expected inflation. (If output grew at rate $g$, money growth would be $\pi + g$.) Seigniorage is then

$$
\frac{\Delta M/P}{Y_n} = \pi\, L(r + \pi) .
$$

This is a tax with rate $\pi$ on a base $L(r + \pi)$, and the base shrinks as the rate rises, because people hold less money when inflation is high. The notes record the consequence: seigniorage rises with inflation up to some rate $\pi^\ast$, and falls beyond it. (That single-peaked shape needs the base to shrink fast enough; it holds for the money demand used in Worked example 14.13, but is not implied by "decreasing" alone.) The same shape, revenue first rising and then falling with the tax rate, returns in Section 14.14.

> **Worked example 14.13: the inflation rate that maximises seigniorage**
>
> Beyond the course's notation, take a specific money demand $L(i) = 0.4\,e^{-5i}$ and $r = 2\%$. Seigniorage is $s(\pi) = 0.4\,\pi\,e^{-5(0.02 + \pi)}$.
>
> Differentiate with the product rule: $s'(\pi) = 0.4\,e^{-5(0.02+\pi)}\,(1 - 5\pi)$. The exponential is positive, so $s' > 0$ for $\pi < 0.2$ and $s' < 0$ for $\pi > 0.2$: revenue peaks at $\pi^\ast = 20\%$.
>
> The peak is $s(0.2) = 0.4 \times 0.2 \times e^{-1.1} = 0.08 \times 0.3329 = 0.0266$, about 2.7 percent of GDP. At 5 percent inflation seigniorage is $0.4 \times 0.05 \times e^{-0.35} = 0.0141$; at 50 percent it is $0.4 \times 0.5 \times e^{-2.6} = 0.0149$. Going from 5 to 50 percent inflation buys almost nothing, at a very large cost.

## 14.11 The dynamics of the debt-to-GDP ratio

### Why divide by GDP?

A debt of 1000 billion is crushing for a small economy and trivial for a large one. What matters for the government's ability to pay is debt relative to the tax base, and the tax base grows with the economy. So the notes study the **debt-to-GDP ratio** $b_t = B_t/Y_t$.

### Deriving the law of motion

Start from the real budget identity $B_t = (1+r)B_{t-1} + G_t - T_t$ and divide every term by $Y_t$:

$$
\frac{B_t}{Y_t} = (1+r)\,\frac{B_{t-1}}{Y_t} + \frac{G_t - T_t}{Y_t} .
$$

The first term on the right has last period's debt over this period's output. To turn it into last period's ratio, multiply and divide by $Y_{t-1}$, and write the growth of real output as $Y_t = (1+g)Y_{t-1}$:

$$
\frac{B_{t-1}}{Y_t} = \frac{B_{t-1}}{Y_{t-1}}\cdot\frac{Y_{t-1}}{Y_t} = \frac{b_{t-1}}{1+g} .
$$

Writing $d_t = (G_t - T_t)/Y_t$ for the **primary deficit ratio**, the exact law of motion is

$$
b_t = \frac{1+r}{1+g}\, b_{t-1} + d_t .
$$

The notes then use the approximation $\frac{1+r}{1+g} \approx 1 + r - g$, valid when $r$ and $g$ are small. Exactly, $\frac{1+r}{1+g} = 1 + \frac{r - g}{1+g}$, so the approximation simply sets $1 + g \approx 1$ in the denominator. Subtracting $b_{t-1}$ from both sides gives the form the notes emphasise:

$$
b_t - b_{t-1} = (r - g)\, b_{t-1} + d_t \qquad \Big(\text{exactly: } \frac{r-g}{1+g}\,b_{t-1} + d_t\Big).
$$

The notes label the three terms: the change in the debt-to-GDP ratio equals the real interest rate minus the growth rate, times the debt stock, plus the primary deficit.

Each term has a clear meaning. Interest makes the debt grow at rate $r$ even if the budget is otherwise balanced. Output growth makes the ratio shrink at rate $g$, because the denominator grows. The primary deficit adds new debt. So a government with a primary *surplus* can still see its ratio rise if $r$ exceeds $g$ by enough, and a government with a primary *deficit* can see its ratio fall if $g$ exceeds $r$ by enough.

> **Worked example 14.14: one year of debt dynamics**
>
> Debt is 90% of GDP, the primary deficit is 2% of GDP, the real interest rate is 4% and growth is 5%.
>
> With the notes' approximation: $b_1 = (1 + 0.04 - 0.05)(0.9) + 0.02 = 0.891 + 0.02 = 0.911$. The ratio rises by 1.1 points: growth erodes $(g - r)b = 0.9$ points, but the deficit adds 2.
>
> Exactly: $b_1 = (1.04/1.05)(0.9) + 0.02 = 0.8914 + 0.02 = 0.9114$. The difference is in the fourth decimal.

### Sustainability: stabilising the ratio

The notes define debt as **sustainable** in the simplest sense: the ratio stays constant, $b_t = b_{t-1} = b$ for all $t$. Setting the change to zero in the approximate law of motion,

$$
0 = (r - g)\,b + d \quad\Longrightarrow\quad \frac{T - G}{Y} = (r - g)\, b .
$$

To hold the ratio constant, the government must run a **primary surplus** equal to $(r - g)$ times the debt ratio. If $r > g$ the required surplus is positive, and larger the larger the debt. If $r < g$ the government can run a primary deficit forever and still keep the ratio constant. (Exactly, the required surplus is $(r-g)b/(1+g)$.) In Worked example 14.14, with $r - g = -1\%$, stabilising the ratio at 90% allows a permanent primary deficit of $0.01 \times 0.9 = 0.9\%$ of GDP; the actual deficit of 2% is too large, which is why the ratio rose.

What happens if the deficit is held fixed at some $d$ and the ratio is left to move? The exact law $b_t = a\,b_{t-1} + d$ with $a = (1+r)/(1+g)$ is a linear difference equation, and it can be solved completely.

> **Theorem 14.2 (the path of the debt ratio)**
>
> Let $b_t = a\,b_{t-1} + d$ with constant $a > 0$ and $d$. If $a \ne 1$, let $b^\ast = d/(1 - a)$. Then for every $t \ge 0$, $b_t = b^\ast + a^t\,(b_0 - b^\ast)$. If $a = 1$, $b_t = b_0 + t\,d$. Consequently: if $r < g$ (so $a < 1$), $b_t$ converges to $b^\ast = d(1+g)/(g - r)$ from any starting point; if $r > g$ (so $a > 1$), $b_t$ moves away from $b^\ast$ without bound unless $b_0 = b^\ast$ exactly.

**Proof.** The number $b^\ast$ satisfies $b^\ast = a\,b^\ast + d$, because $b^\ast(1 - a) = d$. Subtract this from $b_t = a\,b_{t-1} + d$: the $d$'s cancel and $b_t - b^\ast = a\,(b_{t-1} - b^\ast)$. The gap from $b^\ast$ is multiplied by $a$ each period, so after $t$ periods it is $a^t(b_0 - b^\ast)$. If $a = 1$ the equation reads $b_t = b_{t-1} + d$, and adding $d$ for $t$ periods gives $b_0 + td$. If $0 < a < 1$, $a^t \to 0$ and $b_t \to b^\ast$. If $a > 1$, $a^t \to \infty$, so $|b_t - b^\ast|$ grows without bound unless $b_0 - b^\ast = 0$. Finally $a < 1$ exactly when $1 + r < 1 + g$, that is $r < g$, and $b^\ast = d/(1 - a) = d(1+g)/\big((1+g) - (1+r)\big) = d(1+g)/(g - r)$. ∎

With the notes' approximation the steady state is $d/(g - r)$; the exact value is larger by the factor $1 + g$. In Worked example 14.14, $d = 0.02$ and $g - r = 0.01$, so the approximate steady state is $200\%$ of GDP and the exact one is $210\%$. That is a reminder that the approximation, harmless for one year, can be noticeable for a limit that compounds many years of growth.

The figure below shows the theorem geometrically, for two illustrative economies. The top row plots $b_t$ against $b_{t-1}$: the law of motion is a straight line of slope $a$, the 45-degree line marks $b_t = b_{t-1}$, and the steady state is where they cross. The bottom row shows the resulting paths over 60 years from two starting points.

<!-- visual:f14-4 -->

In the left column, $r = 2\%$, $g = 6\%$ and a primary deficit of 3% of GDP: the line is flatter than the 45-degree line, and both paths approach the steady state $0.03 \times 1.06/0.04 = 79.5\%$, one from below and one from above. In the right column, $r = 6\%$, $g = 2\%$ and a primary *surplus* of 3%: the line is steeper, the crossing at $76.5\%$ is a tipping point, and a path starting just above it climbs away while a path starting just below it falls. A country to the right of the tipping point must raise its primary surplus to get back.

### The historical record

The course notes show a chart of United States public debt as a percentage of GDP from 1790 to 2014 (a public-domain figure that we do not reproduce). The chart's message fits the law of motion. Debt rises sharply in wars, when $G$ jumps and is largely borrowed, and then falls in peacetime as primary surpluses and growth above the interest rate shrink the ratio. (Beyond the course: the highest point on the chart came at the end of the Second World War, when federal debt held by the public slightly exceeded one year's GDP.) Section 14.14 explains why borrowing in wars is good policy, not a failure of discipline.

## 14.12 Simulating debt paths

### The spreadsheet exercise

Problem Set 5 asks students to use "your favorite spreadsheet software" to project the debt ratio ten years ahead. The solution's instructions are worth copying: use $B_t = (1+r)B_{t-1} + \text{primary deficit}$, and since only the ratio matters, set GDP in year 0 equal to 1. In a spreadsheet, column A is the year, column B is GDP, $Y_t = (1+g)Y_{t-1}$; column C is the primary deficit $d\,Y_t$; column D is debt, $B_t = (1+r)B_{t-1} + dY_t$; column E is the ratio $B_t/Y_t$. Dividing column D by column B is exactly the exact law of motion of Section 14.11, so a single column with $b_t = \frac{1+r}{1+g}b_{t-1} + d$ gives the same numbers.

> **Worked example 14.15: ten years at 3 percent interest and 2 percent growth**
>
> Debt starts at 80% of GDP, the primary deficit stays at 3% of GDP, the real interest rate is 3% and growth is 2%. Then $a = 1.03/1.02 = 1.0098$.
>
> Year by year, $b_t = 1.0098\,b_{t-1} + 0.03$: 0.8000, 0.8378, 0.8761, 0.9146, 0.9536, 0.9930, 1.0327, 1.0728, 1.1133, 1.1543, 1.1956. After ten years the ratio is 119.6% of GDP.
>
> Check with Theorem 14.2. Here $a > 1$, so $b^\ast = 0.03/(1 - 1.0098) = -3.06$, a negative number: with a deficit and $r > g$ there is no positive steady state, and the ratio rises forever. The formula gives $b_{10} = b^\ast + a^{10}(0.8 - b^\ast) = -3.06 + 1.1025 \times 3.86 = 1.1956$, agreeing with the table.
>
> To stabilise the ratio at 80% instead, the government would need a primary surplus of $(r - g)b/(1+g) = 0.01 \times 0.8/1.02 = 0.78\%$ of GDP: a swing of 3.78 points from the current deficit.

The interactive below runs the same calculation for any inputs you choose and draws the whole path.

<!-- visual:i14-2 -->

Three experiments are worth doing. First, set $r = g$: the path becomes a straight line, rising by exactly $d$ each year, as Theorem 14.2 predicts for $a = 1$. Second, raise $r$ by two points and then, starting again, lower $g$ by two points: the results are almost, but not exactly, the same, because the exact law depends on $(1+r)/(1+g)$ and not only on $r - g$. Third, find the primary balance that keeps the ratio flat; the readout gives it, and you can check that setting $d$ to that value produces a flat line.

## 14.13 When investors lose confidence

### Interest rates respond to debt

So far $r$ has been a fixed number. But the interest rate a government pays depends on what investors expect. If they start to fear that the government will not repay, or will repay in a devalued currency, they demand a higher rate. A higher rate raises $r - g$, which makes the debt ratio rise faster, which can seem to confirm the fear.

The Spring 2011 Exam 2 builds this feedback with the tools of Chapter 12. Consider an open economy with a fixed exchange rate. Under uncovered interest parity, $1 + i_t = (1 + i^\ast_t)\,E_t/E^e_{t+1}$, where $E_t$ is the price of domestic currency in foreign currency. While investors believe the peg, $E^e_{t+1} = E_t$ and $i_t = i^\ast_t$. If they come to expect a devaluation, $E^e_{t+1} < E_t$, the domestic interest rate must rise for them to keep holding domestic bonds.

> **Worked example 14.16: a devaluation scare**
>
> Continue Worked example 14.14 (debt 90% of GDP, primary deficit 2%, growth 5%), and suppose the economy has a fixed exchange rate with the foreign nominal rate $i^\ast = 6\%$ and domestic inflation 2%. Before the scare, $i = 6\%$ and $r \approx 4\%$, and the debt ratio rose from 0.900 to 0.911.
>
> Investors now expect an 8% devaluation: $E^e_{t+1} = 0.92\,E_t$. Uncovered interest parity requires $1 + i = 1.06/0.92 = 1.1522$, so $i = 15.22\%$ and $r \approx 15.22 - 2 = 13.22\%$.
>
> With the notes' approximation, next year's ratio is $b_1 = (1 + 0.1322 - 0.05)(0.9) + 0.02 = 0.9740 + 0.02 = 0.9940$, a jump of 9.4 points instead of 1.1.
>
> To hold the ratio at 90%, the government would now need a primary surplus of $(r - g)b = (0.1322 - 0.05)(0.9) = 7.40\%$ of GDP, against the 0.9% *deficit* it could afford before. The scare has raised the required fiscal effort by more than 8 points of GDP.

The exam draws the conclusion: under the new interest rate the debt ratio is rising, so investors should be even more worried. Their fear raised the interest rate, and the higher interest rate made the fear more reasonable. Beyond the course: this is why economists speak of possible *self-fulfilling* debt crises, in which the same country can be safe if investors are calm and insolvent if they panic. Chapter 16 returns to the euro-area crisis, where exactly this question arose.

## 14.14 Tax smoothing: why a war should be financed with debt

### The cost of delay

If Ricardian equivalence held exactly, the timing of taxes would not matter, and there would be nothing more to say about it. The notes now ask a different question: if the government delays paying for spending, what happens to taxes? Suppose it spends $G_1 = B$ in period 1, borrowed in full. Delaying payment by one period means $T_1 = 0$ and $T_2 = G_1(1+r)$. Delaying by $t - 1$ periods means $T_1 = T_2 = \cdots = T_{t-1} = 0$ and

$$
T_t = G_1(1+r)^{t-1} .
$$

The tax bill grows with every year of delay. Its present value does not: $T_t/(1+r)^{t-1} = G_1$, whatever $t$ is. For example, with $G_1 = 30$ and $r = 5\%$, paying a year later costs 31.50, and paying three years later costs $30 \times 1.05^3 = 34.73$; each is worth 30 today. Delay, by itself, is not costly in present value. What makes the timing of taxes matter is that taxes themselves have costs, and those costs depend on how high the tax *rate* is.

### Distorting taxes

The notes assume that taxes distort the economy and that the distortion is **nonlinear**: as the marginal tax rate $\tau$ on labour income rises, people work less, so output falls, and the loss grows faster than the rate. Specifically, labour supply is

$$
L^s = L\,(1 - \tau)^{1/2} ,
$$

where $L$ is the labour that would be supplied with no tax. Output equals labour supplied (one unit of output per unit of labour, as in $Y = AN$ with $A = 1$), and tax revenue is $T = \tau L^s = \tau L(1 - \tau)^{1/2}$. The government must spend $G_1 > 0$ in period 1 and nothing in period 2, and, as in the notes, take $r = 0$. It compares two plans:

- pay at once: $T_1 = \tau_1 L_1 = G_1$ and $T_2 = 0$;
- smooth: $T_1 = T_2 = \tfrac12 G_1$, borrowing half of $G_1$ in period 1 and repaying it in period 2.

Which loses less output?

> **Worked example 14.17: financing a war of 30**
>
> Let $L = 100$ and $G_1 = 30$.
>
> *Pay at once.* We need $\tau(1 - \tau)^{1/2} = 0.30$. There is no closed form, but the left side is increasing on $0 \le \tau \le 2/3$ (shown below), so we can solve numerically: $\tau_1 = 0.3814$. Check: $0.3814 \times \sqrt{0.6186} = 0.3814 \times 0.7865 = 0.300$. Output in period 1 is $100\sqrt{0.6186} = 78.65$, a loss of 21.35. In period 2 there is no tax and no loss. Total loss: 21.35.
>
> *Smooth.* Each period needs revenue 15, so $\tau(1-\tau)^{1/2} = 0.15$, giving $\tau = 0.1641$. Output is $100\sqrt{0.8359} = 91.43$ in each period, a loss of 8.57 per period and 17.14 in total.
>
> Smoothing loses 4.21 less output, although it raises exactly the same revenue. A tax rate of 38% for one year does more damage than a rate of 16% for two years.

### Why smoothing wins: convexity

The example is not a coincidence of the numbers. Measure everything per unit of $L$ (set $L = 1$). As the tax rate rises from 0, revenue $R(\tau) = \tau(1-\tau)^{1/2}$ and the output loss $\ell(\tau) = 1 - (1 - \tau)^{1/2}$ both change. Their derivatives are

$$
\ell'(\tau) = \frac{1}{2(1-\tau)^{1/2}}, \qquad R'(\tau) = (1-\tau)^{1/2} - \frac{\tau}{2(1-\tau)^{1/2}} = \frac{2(1-\tau) - \tau}{2(1-\tau)^{1/2}} = \frac{2 - 3\tau}{2(1-\tau)^{1/2}} .
$$

(For $R'$, the product rule, then a common denominator.) Revenue rises with $\tau$ only while $\tau < 2/3$. Beyond that, a higher rate shrinks the tax base so much that revenue falls, the same "Laffer" shape as seigniorage in Section 14.10. The largest revenue that can be raised in one period is $R(2/3) = \tfrac23\sqrt{1/3} = 0.385$, so with $L = 100$ no single-period tax can raise more than 38.49.

On the rising part, divide the two derivatives to get the extra output lost per extra unit of revenue:

$$
\frac{d\ell}{dR} = \frac{\ell'(\tau)}{R'(\tau)} = \frac{1}{2 - 3\tau} .
$$

This **marginal cost of revenue** rises with the tax rate: it is $0.5$ at $\tau = 0$, $0.66$ at the smoothing rate $0.1641$ and $1.17$ at the one-period rate $0.3814$. Because $\tau$ rises with $R$ on this branch, the loss as a function of revenue, $\ell(R)$, has an increasing derivative: it is a **convex** function.

> **Proposition 14.3 (tax smoothing)**
>
> If the output loss $\ell(R)$ is a strictly convex function of the revenue raised in a period, then with $r = 0$ raising a total $G$ over two periods as $\tfrac12 G$ in each period loses strictly less output than raising $G$ in one period and $0$ in the other.

**Proof.** Strict convexity means that the graph of $\ell$ lies strictly below each of its chords: for $0 \le R_1 < R_2$ (within the range of revenues the tax can raise) and $0 < \lambda < 1$, $\ell(\lambda R_1 + (1-\lambda)R_2) < \lambda\ell(R_1) + (1-\lambda)\ell(R_2)$. Apply this with $R_1 = 0$, $R_2 = G$ and $\lambda = \tfrac12$: $\ell(\tfrac12 G) < \tfrac12\ell(0) + \tfrac12\ell(G)$. Multiply by 2: $\ell(\tfrac12 G) + \ell(\tfrac12 G) < \ell(0) + \ell(G)$. The left side is the loss of the smoothed plan and the right side the loss of paying at once. ∎

The figure below plots the loss against revenue for the notes' labour-supply function, with the two plans of Worked example 14.17 marked.

<!-- visual:f14-5 -->

The smoothing plan sits at the midpoint of the chord from the origin to the one-period point; the curve passes below that chord, and the vertical gap at revenue 15 is exactly half the saving. The more strongly curved the loss function, the more smoothing is worth.

### War finance

This is why the notes title their last slide "Why financing a war with debt might be the right thing to do". A war is a large, temporary rise in $G$. Paying for it out of current taxes would require very high tax rates for a few years, and with convex distortions the damage would be far larger than that of a modest rise in rates spread over many years. Borrowing during the war and repaying slowly afterwards spreads the tax rates out. The rising and falling debt in the historical record of Section 14.11 is what tax smoothing looks like. With $r > 0$, and output losses discounted at the same rate, the same logic says to keep the tax *rate* equal in both periods, so revenue $R$ is the same in each and satisfies $R\big(1 + \frac{1}{1+r}\big) = G_1$; Exercise 17 asks you to work it out.

Notice how this argument sits beside Ricardian equivalence. Ricardian equivalence assumes lump-sum taxes, which do not distort, and concludes that the timing of taxes does not matter for consumption. Tax smoothing assumes distorting taxes and concludes that timing matters a great deal for output. Both use the government's intertemporal budget constraint; they differ in what taxes do.

## 14.15 Assumptions, edge cases and limitations

The chapter's results rest on assumptions that are easy to forget once the algebra is done.

- **Ricardian equivalence** needs households with the government's horizon, free borrowing at the government's interest rate, lump-sum taxes and a given path of spending. Section 14.8 showed what each failure does; a world with liquidity-constrained households, finite lives, uncertainty and distorting taxes is one in which equivalence holds at best partially.
- **The smoothing preference** $C_1 = C_2$ is a convenience. Ricardian equivalence itself does not use it (Theorem 14.1), but the size of the consumption response to $G$ (Section 14.6) and the IS-LM comparison (Section 14.9) do.
- **Fixed output.** The two-period model takes $Y_1$, $Y_2$ as given, which the notes interpret as the medium run. Mixing it with the short-run IS-LM model, as in Section 14.9, requires an extra modelling choice, and the warning in that section shows that the answer can depend on it.
- **The debt law of motion** is exact when written with $(1+r)/(1+g)$. The notes' version with $1 + r - g$ is an approximation that is excellent for one year and can drift over long horizons and steady states (Section 14.11). It also takes $r$ and $g$ as independent of debt, whereas Section 14.13 showed that $r$ can respond to debt itself.
- **Edge cases.** If $r = g$ the ratio changes by exactly $d$ each year and has no steady state unless $d = 0$. If $r > g$ and $d > 0$, the "steady state" $d(1+g)/(g-r)$ is negative and meaningless: the ratio rises forever. Revenue functions with a Laffer shape put an upper limit on what any one period's taxes, or inflation, can raise.

## 14.16 Exercises

1. **(Concept)** (a) Define Ricardian equivalence in at most two sentences, showing that you understand it rather than reciting it. (b) True, false or uncertain, with a one-line reason: (i) an implication of Ricardian equivalence is that expected reductions of future government spending can increase output today; (ii) under Ricardian equivalence, a debt-financed tax cut raises national saving; (iii) if the real interest rate is below the growth rate, a government can run a primary deficit forever with a constant debt-to-GDP ratio; (iv) a household that cannot borrow is unaffected by a tax cut today that is matched by an equal-present-value tax rise tomorrow.
2. **(Computation)** (a) Ricardo compared a single tax of £1000 with a perpetual payment of £50 a year. Verify that they have the same present value at 5%. At what interest rate would the perpetuity be worth only £800? (b) What constant payment for 10 years, starting next year, has a present value of 20 at 5%? (c) Show that the annuity formula $x\big(1 - (1+r)^{-n}\big)/r$ tends to the perpetuity value $x/r$ as $n \to \infty$, for $r > 0$.
3. **(Computation)** (Adapted from Exam 3, Fall 2011.) The government spends 20 today and 11 next year, in real terms, and the real interest rate is 10%. Under plan (a) your taxes are 20 today; under plan (b) they are 10 today. (a) Compute the present value of government spending and your taxes next year under each plan. (b) Is the present value of your taxes different under the two plans? If you can borrow and lend freely, how does moving from plan (a) to plan (b) change your spending? (c) Now suppose your income today is low relative to your expected future income and you cannot borrow against it. Does the move from (a) to (b) affect your spending?
4. **(Derivation)** A government lives for three periods, starts with no debt and must end period 3 with no debt. (a) From the period-by-period budget identities $B_1 = G_1 - T_1$, $B_2 = (1+r)B_1 + G_2 - T_2$ and $B_3 = (1+r)B_2 + G_3 - T_3 = 0$, derive its intertemporal budget constraint. (b) With $G_1 = G_2 = G_3 = 30$, $r = 10\%$, $T_1 = 0$ and $T_2 = 30$, find $T_3$ and check the constraint numerically.
5. **(Proof)** Government bonds are not net wealth. In period 1 a household holds government bonds that pay it $(1+r)B_0$ (principal plus interest), and the government owes exactly that amount. (a) Write the government's and the household's two-period budget constraints including $(1+r)B_0$. (b) Prove that the household's consumption possibilities do not depend on $B_0$ or on the timing of taxes. (c) Check with the economy of Worked example 14.4 and $B_0 = 20$.
6. **(Computation and proof)** In the economy of Worked example 14.4 ($Y_1 = 200$, $Y_2 = 210$, $G_1 = 50$, $G_2 = 63$, $r = 5\%$, smoothing households): (a) government spending in period 2 only rises by 21; find the new level of consumption. (b) Prove that for a smoothing household with two periods, a permanent rise $\Delta G$ in spending lowers consumption by exactly $\Delta G$, for any $r$. (c) With $r = 0$ and a three-period household, what is $dC_1/dG_1$ for a rise in $G_1$ alone?
7. **(Computation)** A household has $Y_1 = 50$, $Y_2 = 150$, $r = 0$, faces $G_1 = G_2 = 30$ with balanced taxes, wants a flat consumption path, and cannot borrow. (a) Find its desired and its actual consumption. (b) The government cuts $T_1$ to 0 and raises $T_2$ to 60. Find consumption. (c) It cuts further, to a transfer $T_1 = -30$, with $T_2 = 90$. Find consumption, and explain why consumption rises by less than the second tax cut.
8. **(Computation)** A household lives in periods 1 and 2 with $Y_1 = Y_2 = 80$ and $r = 0$. The government spends $G_1 = 20$, borrowed in full, and nothing afterwards. (a) Find the household's consumption if the debt is repaid in period 2. (b) Find it if repayment waits until period 3, after the household's life. (c) With $r = 10\%$ instead, what tax does the period-3 generation pay, and what is its present value in period 1?
9. **(Computation)** (Adapted from Problem Set 5.) A consumer lives three periods. She earns 20 (thousand) when young; in middle age she earns 40 or 100 with equal probability; in old age nothing. Inflation and the real interest rate are zero; ignore taxes. (a) Find expected middle-age income, the present value of expected lifetime earnings, constant expected consumption, and her saving in youth and (in expectation) in middle age. (b) She wants at least 20 in every period. How much can she consume when young? (c) If middle-age income turns out to be 100, what does she consume in each period?
10. **(Application)** (Adapted from Problem Set 5.) Use the IS-LM economy of Section 14.9 ($D = 0.5$, $Y = 1000$, $i = 4\%$) and let $G$ rise by 20. Ricardian households spread the tax burden over $N = 5$ periods. (a) Find the output change in each of the four cases (a) to (d) of Section 14.9 and rank them. (b) Find the change in the interest rate in each case. (c) In the goods-market model of Chapter 7 (fixed interest rate, no investment), suppose Ricardian households' marginal propensity to consume out of *current income* is also $1/N$. Show that the effect of a debt-financed rise in $G$ of 20 is then exactly 20.
11. **(Application)** An infinitely lived household that can borrow and lend at rate $r > 0$ keeps consumption constant. The government cuts spending by 1 this period, and households come to expect spending to be lower by $\varphi$ in every future period. (a) Show that period-1 demand $C + G$ changes by $(\varphi - 1)/(1+r)$, so the contraction is expansionary if and only if $\varphi > 1$. (b) Evaluate for $r = 4\%$ with $\varphi = 0.5$ and $\varphi = 1.5$. (c) In the Danish data, disposable income fell by 0.3% a year while consumption grew by 3.7%. Explain why a consumption function $C = c_0 + c_1(Y - T)$ cannot produce this, and which variable in this chapter's consumption function can.
12. **(Computation)** Last year's nominal debt was 500 dollars with $P_{t-1} = 1$. The nominal interest rate is 10% and inflation is 8%. The government runs a real primary *surplus* of 5. (a) Compute the exact real interest rate. (b) Compute the nominal deficit and the new nominal debt. (c) Compute real debt and the real deficit, and check the real deficit against $rB_{t-1} + G_t - T_t$. (d) Compare with the notes' shortcut, nominal deficit minus $\pi B_{t-1}$.
13. **(Computation)** Money demand per unit of income is $L(i) = 0.3\,e^{-4i}$, and $r = 3\%$. (a) Find the inflation rate that maximises medium-run seigniorage $\pi L(r + \pi)$, and the maximum. (b) Show that seigniorage of 2% of GDP can be raised at two inflation rates, and find them numerically. Which would a sensible government choose?
14. **(Computation)** (Adapted from Problem Set 5.) The debt-to-GDP ratio is 40%, the primary deficit is 4% of GDP, the growth rate is 3% and the real interest rate is 3%, with no inflation. Compute the debt ratio after 10 years: (a) as stated; (b) if the real interest rate rises to 5%; (c) if instead growth falls to 1%, and compare with (b); (d) under the assumptions of (a) but with the primary deficit cut to 1% immediately, verifying that the ratio reaches 50%. Use the exact law of motion, and say how the approximate law changes (b) and (c).
15. **(Computation)** (Adapted from Exam 2, Spring 2011.) A closed economy has real debt $B_0 = 100$, real GDP $Y_0 = 100$, real spending $G_0 = 20$ and real taxes $T_0 = 17$. The nominal interest rate is 5% and inflation 3%. (a) Find the primary deficit ratio. (b) With this ratio kept constant and growth of 6% a year, find the debt ratio in year 1 (use $r \approx i - \pi$ and the approximate law). (c) Will the ratio rise or fall over time? (d) Find its long-run value. (e) Now the economy is open with a fixed exchange rate, $i^\ast = 5\%$ and $E_0 = 1$, and investors suddenly expect a 10% devaluation. What happens to the domestic nominal interest rate? (f) With that rate, find the debt ratio in year 1. Should investors be more worried?
16. **(Proof)** (a) Show that the coefficient error of the approximation, $\frac{1+r}{1+g} - (1 + r - g)$, equals $\frac{g(g - r)}{1+g}$, and evaluate it for $r = 4\%$, $g = 5\%$. (b) With no primary deficit and $r > g$, show that the debt ratio doubles in $\ln 2/\ln\frac{1+r}{1+g}$ years, and evaluate for $r = 4\%$, $g = 1\%$. (c) Prove that if $r < g$ and $b_0 < b^\ast$, the ratio rises monotonically towards $b^\ast$.
17. **(Proof and computation)** Use the labour supply $L^s = L(1 - \tau)^{1/2}$ of Section 14.14 with $L = 100$. (a) A war costs $G_1 = 20$. With $r = 0$, compare the output lost by paying at once with that of smoothing over two periods. (b) With $r = 10\%$, the government raises equal revenue $R$ in both periods. Find $R$, the tax rate, and the present value of the output lost, and compare with paying at once. (c) What is the largest war that can be financed by taxes in a single period, and in two equal periods with $r = 0$? (d) Show that if the output loss is a convex function of revenue and losses are discounted at the rate $r$, minimising $\ell(R_1) + \ell(R_2)/(1+r)$ subject to $R_1 + R_2/(1+r) = G$ gives $R_1 = R_2$.

### Solutions

> **Solution 14.1**
>
> (a) If taxes are lump-sum, households can borrow freely and expect to pay all future taxes, they respond only to the present value of their taxes, which the government's budget constraint ties to the present value of its spending. So replacing taxes by debt, or debt by taxes, changes private saving one for one but leaves consumption unchanged.
>
> (b)(i) True. Lower expected future spending lowers the present value of future taxes, raises human wealth and raises consumption today (Worked example 14.7). (ii) False. Private saving rises by exactly the tax cut while public saving falls by the same amount, so national saving is unchanged (Section 14.5). (iii) True. The constant-ratio condition is $d = (g - r)b/(1+g)$ (approximately $(g - r)b$), which is positive when $r < g$ and $b > 0$. (iv) Uncertain: it depends on whether the borrowing constraint binds. If it binds, the tax cut raises current disposable income and the household consumes it (Worked example 14.9(c)), so the statement is false; if it does not bind, the statement is true.

> **Solution 14.2**
>
> (a) The perpetuity is worth $50/0.05 = 1000$, the same as the single tax. It is worth 800 when $50/r = 800$, that is $r = 50/800 = 6.25\%$.
>
> (b) The annuity factor is $(1 - 1.05^{-10})/0.05$. Since $1.05^{10} = 1.6289$, $1.05^{-10} = 0.6139$ and the factor is $0.3861/0.05 = 7.7217$. The payment is $20/7.7217 = 2.590$ a year.
>
> (c) For $r > 0$, $1 + r > 1$, so $(1+r)^n \to \infty$ and $(1+r)^{-n} \to 0$ as $n \to \infty$. Hence $x\big(1 - (1+r)^{-n}\big)/r \to x(1 - 0)/r = x/r$.

> **Solution 14.3**
>
> (a) $\mathrm{PDV}(G) = 20 + 11/1.1 = 20 + 10 = 30$. The government's constraint requires $T_1 + T_2/1.1 = 30$. Plan (a): $T_2 = 1.1 \times (30 - 20) = 11$. Plan (b): $T_2 = 1.1 \times (30 - 10) = 22$.
>
> (b) Plan (a): $20 + 11/1.1 = 30$. Plan (b): $10 + 22/1.1 = 30$. The present values are the same. If you can borrow and lend freely, your spending does not change: you save the extra 10 you keep today, earn 10% on it, and use the resulting 11 to pay the extra 11 of taxes next year. This is Ricardian equivalence.
>
> (c) Yes. If you would like to borrow but cannot, your consumption today equals your disposable income today. Plan (b) leaves you 10 more today, so your spending today rises (by up to 10, and by the full 10 if the constraint still binds after the change). Your spending next year falls correspondingly.

> **Solution 14.4**
>
> (a) Substitute $B_1$ into $B_2$: $B_2 = (1+r)(G_1 - T_1) + G_2 - T_2$. Then $0 = B_3 = (1+r)^2(G_1 - T_1) + (1+r)(G_2 - T_2) + G_3 - T_3$. Divide by $(1+r)^2 > 0$: $0 = (G_1 - T_1) + \frac{G_2 - T_2}{1+r} + \frac{G_3 - T_3}{(1+r)^2}$. Rearranging, $T_1 + \frac{T_2}{1+r} + \frac{T_3}{(1+r)^2} = G_1 + \frac{G_2}{1+r} + \frac{G_3}{(1+r)^2}$.
>
> (b) $B_1 = 30 - 0 = 30$. $B_2 = 1.1 \times 30 + 30 - 30 = 33$. $B_3 = 0$ requires $T_3 = 1.1 \times 33 + 30 = 66.3$. Check: taxes $0 + 30/1.1 + 66.3/1.21 = 27.27 + 54.79 = 82.07$; spending $30 + 27.27 + 24.79 = 82.07$.

> **Solution 14.5**
>
> (a) The government must repay $(1+r)B_0$ and pay for its spending: $T_1 + \frac{T_2}{1+r} = (1+r)B_0 + G_1 + \frac{G_2}{1+r}$. The household receives $(1+r)B_0$ as well as its disposable income: $C_1 + \frac{C_2}{1+r} = (1+r)B_0 + (Y_1 - T_1) + \frac{Y_2 - T_2}{1+r}$.
>
> (b) The household's right-hand side is $(1+r)B_0 + Y_1 + \frac{Y_2}{1+r} - \big(T_1 + \frac{T_2}{1+r}\big)$. Substitute the government's constraint for the bracket: $(1+r)B_0 + Y_1 + \frac{Y_2}{1+r} - (1+r)B_0 - G_1 - \frac{G_2}{1+r} = (Y_1 - G_1) + \frac{Y_2 - G_2}{1+r}$. The terms in $B_0$ cancel, and no tax appears. The bonds are an asset to the household, but the taxes that service them are a liability of exactly the same present value.
>
> (c) With $r = 5\%$ and $B_0 = 20$, the bonds pay 21. The present value of taxes is $21 + 110 = 131$; the household's wealth is $21 + 400 - 131 = 290$, exactly as without the bonds, so $C = 290 \times 1.05/2.05 = 148.54$.

> **Solution 14.6**
>
> (a) $\mathrm{PDV}(G)$ rises by $21/1.05 = 20$, to 130, so $H = 400 - 130 = 270$ and $C = 270 \times 1.05/2.05 = 138.29$. Consumption falls by 10.24 in *both* periods, although the extra spending happens only in period 2.
>
> (b) $C = \frac{1+r}{2+r}H$. A permanent rise changes $H$ by $-\Delta G - \frac{\Delta G}{1+r} = -\Delta G\,\frac{2+r}{1+r}$, so $\Delta C = \frac{1+r}{2+r}\cdot\big(-\Delta G\,\frac{2+r}{1+r}\big) = -\Delta G$.
>
> (c) With $r = 0$ and three periods, $3C = H$, so $C = H/3$. A rise in $G_1$ lowers $H$ one for one, so $dC_1/dG_1 = -1/3$.

> **Solution 14.7**
>
> (a) Disposable incomes are $50 - 30 = 20$ and $150 - 30 = 120$. Wealth is $20 + 120 = 140$, so the desired path is 70 and 70. Reaching it requires borrowing 50 in period 1, which is not allowed, so actual consumption is $C_1 = 20$ and $C_2 = 120$.
>
> (b) Disposable incomes are 50 and 90 (the government's constraint holds: $0 + 60 = 30 + 30$). The desired path is still 70 and 70, which needs borrowing 20. Actual consumption is 50 and 90: period-1 consumption rises by 30, one for one with the tax cut.
>
> (c) Disposable incomes are 80 and 60, and the constraint holds: $-30 + 90 = 60$. Now the desired path 70 and 70 requires *saving* 10, which is allowed. Consumption is 70 and 70. Compared with part (b), period-1 consumption rises by only 20 for the further tax cut of 30, because after the first 20 the borrowing constraint stops binding. From that point on the household behaves in a Ricardian way and saves the rest.

> **Solution 14.8**
>
> (a) $T_2 = 20$, so $H = 80 + 60 = 140$ and $C = 70$ in both periods.
>
> (b) The household pays no taxes during its life: $H = 160$ and $C = 80$. Consumption is 10 higher in each period.
>
> (c) $T_3 = 20 \times 1.1^2 = 24.2$. Its present value in period 1 is $24.2/1.21 = 20$: the next generation bears the full cost of the spending.

> **Solution 14.9**
>
> (a) Expected middle-age income is $0.5 \times 40 + 0.5 \times 100 = 70$. With $r = 0$ the present value of expected lifetime earnings is $20 + 70 = 90$, and constant expected consumption is 30 per period. In youth she saves $20 - 30 = -10$, that is, she borrows 10. In middle age she expects to save $70 - 30 = 40$: 10 repays the loan and 30 finances old age.
>
> (b) The worst case gives lifetime earnings $20 + 40 = 60$, exactly 20 per period. If she consumed $C_1$ in youth, middle and old age would share $20 - C_1 + 40$, which covers 40 only if $C_1 \le 20$. So she consumes 20 in youth, 10 less than in (a), and saves nothing.
>
> (c) She enters middle age with no savings and earns 100. She splits it evenly: 50 in middle age and 50 in old age. Consumption is 20, 50, 50: not constant.

> **Solution 14.10**
>
> (a) Case (a): $\Delta A = 20$, $\Delta Y = 20/0.5 = 40$. Case (b): $\Delta A = 20 - 0.6 \times 20 = 8$, $\Delta Y = 16$. Cases (c) and (d): households cut consumption by $20/5 = 4$, so $\Delta A = 16$ and $\Delta Y = 32$. Ranking: $40 > 32 = 32 > 16$.
>
> (b) $\Delta i = f_1\Delta Y/f_2 = 0.0002\,\Delta Y$: 0.8 percentage points in (a), 0.64 in (c) and (d), 0.32 in (b).
>
> (c) Goods-market equilibrium is $Y = c_0' + \frac1N(Y - T) - \frac1N\,\Delta\mathrm{PDV}(T) + \bar I + G$, where the term in $\Delta\mathrm{PDV}(T) = \Delta G$ is the smoothed response to the future tax burden. Changes: $\Delta Y = \frac15\Delta Y - \frac15 \times 20 + 20$, so $\frac45\Delta Y = 16$ and $\Delta Y = 20$. The effect equals $\Delta G$, the balanced-budget result, as the warning in Section 14.9 says.

> **Solution 14.11**
>
> (a) With constant consumption the budget constraint is $C(1 + q + q^2 + \cdots) = H$ with $q = 1/(1+r)$; the sum is $(1+r)/r$, so $C = \frac{r}{1+r}H$. The present value of the spending cuts, and hence of the tax cuts, is $1 + \varphi/r$ (one now plus a perpetuity of $\varphi$ from next period). So $\Delta C = \frac{r}{1+r}\big(1 + \frac{\varphi}{r}\big) = \frac{r + \varphi}{1+r}$. Demand changes by $\Delta C - 1 = \frac{r + \varphi - 1 - r}{1+r} = \frac{\varphi - 1}{1+r}$, which is positive exactly when $\varphi > 1$.
>
> (b) $\varphi = 0.5$: $-0.5/1.04 = -0.48$. $\varphi = 1.5$: $0.5/1.04 = 0.48$, as in Worked example 14.7(c).
>
> (c) With $C = c_0 + c_1(Y - T)$ and $c_1 > 0$, a fall in disposable income lowers consumption unless $c_0$ rises, and the model has nothing to make $c_0$ rise. In $C = C(Y^{\text{disp}}, \text{Wealth})$, human wealth includes expected *future* disposable income, which rises if households expect lower future taxes. A rise in wealth can outweigh a small fall in current disposable income.

> **Solution 14.12**
>
> (a) $r = 1.10/1.08 - 1 = 1.852\%$.
>
> (b) Interest is $0.10 \times 500 = 50$; the nominal primary balance is $-5 \times 1.08 = -5.4$. The nominal deficit is $50 - 5.4 = 44.6$, and nominal debt is $544.6$.
>
> (c) Real debt is $544.6/1.08 = 504.26$, so the real deficit is $4.26$. Check: $rB_{t-1} + G - T = 0.01852 \times 500 - 5 = 9.26 - 5 = 4.26$.
>
> (d) Shortcut: $44.6 - 0.08 \times 500 = 4.6$. Exactly, the nominal deficit in today's goods is $44.6/1.08 = 41.30$ and inflation erosion is $40/1.08 = 37.04$, giving 4.26. A headline deficit of 44.6 corresponds to a real deficit of under 5.

> **Solution 14.13**
>
> (a) $s(\pi) = 0.3\,\pi\,e^{-4(0.03 + \pi)}$, so $s'(\pi) = 0.3\,e^{-4(0.03+\pi)}(1 - 4\pi)$, which is zero at $\pi^\ast = 0.25$, positive below and negative above. The maximum is $s(0.25) = 0.3 \times 0.25 \times e^{-1.12} = 0.075 \times 0.3263 = 0.0245$, about 2.45% of GDP.
>
> (b) Since $s(0) = 0$, $s$ rises to $0.0245$ at $\pi = 0.25$, and $s \to 0$ as $\pi \to \infty$, the continuous function $s$ takes the value $0.02$ once on each side of the peak. Solving numerically: $\pi = 12.3\%$ and $\pi = 44.4\%$. A sensible government chooses the lower rate: same revenue, far less inflation and a larger money base.

> **Solution 14.14**
>
> Use $b_t = \frac{1+r}{1+g}b_{t-1} + d$ and Theorem 14.2.
>
> (a) $r = g$ gives $a = 1$, so $b_{10} = 0.40 + 10 \times 0.04 = 0.80$: 80%.
>
> (b) $a = 1.05/1.03 = 1.01942$. Iterating ten times (or using the theorem) gives $b_{10} = 0.9216$: 92.2%.
>
> (c) $a = 1.03/1.01 = 1.01980$, slightly larger than in (b), and $b_{10} = 0.9242$: 92.4%. Both have $r - g = 2\%$, but the exact factor $(1+r)/(1+g)$ is a little larger when both rates are lower, so (c) ends slightly higher. With the approximate law both cases use the factor 1.02 and give the same answer, $0.9256$.
>
> (d) $a = 1$ again, so $b_{10} = 0.40 + 10 \times 0.01 = 0.50$: exactly 50%.

> **Solution 14.15**
>
> (a) $(G_0 - T_0)/Y_0 = (20 - 17)/100 = 3\%$.
>
> (b) $r \approx 5\% - 3\% = 2\%$, so $b_1 = (1 + 0.02 - 0.06) \times 1 + 0.03 = 0.96 + 0.03 = 0.99$.
>
> (c) Falling: $r < g$, so the ratio converges to its steady state, and that steady state is below 1.
>
> (d) Setting $b_t = b_{t-1} = b$: $b = (1 + r - g)b + d$, so $b = d/(g - r) = 0.03/0.04 = 0.75$, that is 75%. (With the exact law and exact $r = 1.05/1.03 - 1 = 1.94\%$, $b_1 = 0.9917$; the answers above follow the exam's approximation.)
>
> (e) Uncovered interest parity: $1 + i_0 = (1 + i^\ast)E_0/E^e_1 = 1.05/0.9 = 1.1667$, so the domestic rate jumps from 5% to $16.7\%$ (the exam rounds to 16%). Investors must be compensated for the expected 10% loss on domestic assets.
>
> (f) $r \approx 16.7\% - 3\% = 13.7\%$, so $b_1 = (1 + 0.1667 - 0.03 - 0.06) + 0.03 = 1.1067$ (with the exam's 16%, $1.10$). The ratio now *rises*, by about 10 points, and with $r > g$ it will keep rising unless the government runs a primary surplus. Investors should be even more worried.

> **Solution 14.16**
>
> (a) $\frac{1+r}{1+g} - (1 + r - g) = \frac{(1+r) - (1 + r - g)(1+g)}{1+g}$. The numerator is $1 + r - (1 + g + r + rg - g - g^2) = -rg + g^2 = g(g - r)$. For $r = 4\%$, $g = 5\%$: $0.05 \times 0.01/1.05 = 0.00048$.
>
> (b) With $d = 0$, $b_t = a^t b_0$ where $a = (1+r)/(1+g)$. Doubling means $a^t = 2$, so $t = \ln 2/\ln a$. For $r = 4\%$, $g = 1\%$: $a = 1.0297$, $\ln a = 0.02927$ and $t = 0.6931/0.02927 = 23.7$ years.
>
> (c) If $r < g$, then $0 < a < 1$. By Theorem 14.2, $b_t - b^\ast = a^t(b_0 - b^\ast)$. Since $a^t > 0$ and $b_0 - b^\ast < 0$, every $b_t$ is below $b^\ast$. Moreover $b_{t+1} - b_t = (b_{t+1} - b^\ast) - (b_t - b^\ast) = (a - 1)a^t(b_0 - b^\ast)$, a product of a negative number $a - 1$, a positive $a^t$ and a negative $b_0 - b^\ast$, hence positive. So the ratio rises every year, stays below $b^\ast$, and converges to it because $a^t \to 0$.

> **Solution 14.17**
>
> (a) Paying at once: $\tau(1-\tau)^{1/2} = 0.2$ gives $\tau = 0.2276$ and a loss of $100\big(1 - \sqrt{0.7724}\big) = 12.11$. Smoothing: $\tau(1-\tau)^{1/2} = 0.1$ gives $\tau = 0.1057$ and a loss of $100\big(1 - \sqrt{0.8943}\big) = 5.44$ per period, $10.87$ in total. Smoothing saves 1.24.
>
> (b) $R(1 + 1/1.1) = 20$ gives $R = 20 \times 1.1/2.1 = 10.476$. Solving $\tau(1-\tau)^{1/2} = 0.10476$ gives $\tau = 0.1111$ and a loss of 5.72 per period. The present value of losses is $5.72 + 5.72/1.1 = 10.92$, less than the 12.11 lost by paying at once.
>
> (c) Revenue per period is at most $100 \times \tfrac23\sqrt{1/3} = 38.49$, reached at $\tau = 2/3$. So no war costing more than 38.49 can be financed in one period by this tax, and with two equal periods at $r = 0$ the limit doubles to 76.98.
>
> (d) Substitute $R_2 = (1+r)(G - R_1)$ and minimise $F(R_1) = \ell(R_1) + \ell\big((1+r)(G - R_1)\big)/(1+r)$. The derivative is $F'(R_1) = \ell'(R_1) - \ell'(R_2)$, using the chain rule ($dR_2/dR_1 = -(1+r)$, which cancels the $1/(1+r)$). At a minimum $F' = 0$, so $\ell'(R_1) = \ell'(R_2)$. Because $\ell$ is strictly convex, $\ell'$ is strictly increasing, so $R_1 = R_2$. And $F$ is convex in $R_1$ (a sum of convex functions of linear functions of $R_1$), so this stationary point is the minimum.

## 14.17 Summary

Governments are in for the long term, so fiscal policy has to be judged over time, and the tool for that is the present value. A unit of goods $i$ periods from now is worth $1/(1+r)^i$ today. With it, a government's spending and taxes and a household's income and consumption each obey an *intertemporal budget constraint*: present values on both sides must match.

Putting the two constraints together gives Ricardian equivalence. If households have the government's horizon, can borrow freely and face lump-sum taxes, only the present value of government spending enters their budget; the split between taxes and debt does not. A debt-financed tax cut is saved, not spent. Spending itself still matters: a temporary rise lowers consumption by about half as much, a permanent rise one for one. A credible cut that signals more cuts to come can raise demand, which is one account of Denmark's expansionary contraction of 1983 to 1986.

The theorem's limits are as important as the theorem. Households with shorter horizons treat deferred taxes as someone else's bill. Liquidity-constrained households spend current tax cuts in full. Uncertain incomes make households cautious and tie consumption to current resources.

Debt itself follows a simple law of motion, which divides responsibility between the interest rate, the growth rate and the primary deficit. When $r < g$ the ratio converges; when $r > g$ it explodes unless the government runs a primary surplus of $(r - g)b$. Investors' fears can raise $r$ and make themselves come true. Finally, because distortions from taxes grow faster than the tax rate, it pays to smooth tax rates over time and finance temporary spending such as wars with debt.

- Present value: $\sum_i x_{t+i}/(1+r)^i$; perpetuity $x/r$; annuity $x\big(1 - (1+r)^{-n}\big)/r$.
- Government constraint: $T_1 + T_2/(1+r) = G_1 + G_2/(1+r)$; household: $C_1 + C_2/(1+r) = (Y_1 - T_1) + (Y_2 - T_2)/(1+r)$.
- Ricardian equivalence: with free borrowing, a common horizon and lump-sum taxes, only $\mathrm{PDV}(G)$ matters; private saving offsets public dissaving.
- Limits: shorter horizons, liquidity constraints (MPC of 1 out of current tax cuts), uncertainty, distorting taxes.
- Real deficit $rB_{t-1} + G_t - T_t$; nominal deficit minus inflation erosion $\approx$ real deficit; $1 + i = (1+r)(1+\pi)$.
- Debt ratio: $b_t = \frac{1+r}{1+g}b_{t-1} + d_t \approx (1 + r - g)b_{t-1} + d_t$; stabilising surplus $(r - g)b$.
- Tax smoothing: convex distortions make equal tax rates over time cheaper than a single large tax.

## Sources

Course materials, MIT OpenCourseWare 14.02 Principles of Macroeconomics, Spring 2014, taught by Francesco Giavazzi ([course page](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/)):

- Francesco Giavazzi, "Notes on Fiscal Policy - 14.02" (lecture slides, April 2014): the intertemporal dimension of fiscal policy; present value and the corn technology; consumption and wealth; government and household intertemporal budget constraints; the irrelevance of financial policy and Ricardian equivalence, with Ricardo's 1820 war-loan example and his doubts; private consumption and government spending; expansionary fiscal contractions in Denmark, 1983 to 1986; the limits of Ricardian equivalence (horizon, liquidity constraints); discussion of crowding out and natural output; nominal and real interest rates; real and nominal deficits; the dynamics of the debt-to-GDP ratio; seigniorage; the cost of delaying payment; debt sustainability; the chart of US public debt, 1790 to 2014; why financing a war with debt may be right.
- Problem Set 5 and its solutions (Spring 2014): question 1 (consumption and saving with uncertain income), question 2 (Ricardian equivalence and fiscal policy in IS-LM), question 3 (debt and deficit, spreadsheet simulation). Worked example 14.10 and Exercises 9, 10 and 14 are adapted from it; the numerical answers to question 3 are our own, because the solution's spreadsheet tables are not part of the retained text.
- Exam 2, Spring 2011 (included in the Spring 2014 course materials), short long question on debt: adapted in Exercise 15 and used for Section 14.13.
- Exam 3, Spring 2012: true/false question on Ricardian equivalence and future spending cuts (Section 14.7), and question 3 on Ricardian equivalence in the Mundell–Fleming model (treated in Chapter 13).
- Exam 3, Fall 2011: question 1 (definition of Ricardian equivalence) and question 5 (present value of government spending and tax timing), adapted in Exercises 1 and 3.

External references (supplementary):

- F. Giavazzi and M. Pagano (1990), "Can Severe Fiscal Contractions Be Expansionary? Tales of Two Small European Countries", *NBER Macroeconomics Annual* 5: the source of the Danish data reproduced in the course notes.
- D. Ricardo (1820), "Essay on the Funding System", the origin of the war-loan comparison and of the quotations in Section 14.8, as cited in the course notes.
- R. J. Barro (1974), "Are Government Bonds Net Wealth?", *Journal of Political Economy* 82(6): the bequest argument mentioned in Section 14.8.

Author-created material beyond the course: all numerical examples and exercises (other than those marked as adapted), the exact forms of the real-deficit and debt-ratio identities, Theorem 14.2 and its proof, the specific money-demand function of Worked example 14.13, the convexity argument and Proposition 14.3 on tax smoothing, the consistency warning in Section 14.9, and the historical remarks marked "beyond the course".
