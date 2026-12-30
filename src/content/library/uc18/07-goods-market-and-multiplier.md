## 7.1 Who decides how much is produced?

A shop owner finds that fewer customers walked in this month. Her shelves are fuller than she wanted. She does not respond by cutting prices at once; she orders less from her suppliers. The suppliers sell less, so they pay their workers less, so those workers, who are other shops' customers, spend less. A small fall in demand has travelled through the economy and come back to hit her again.

Chapter 6 taught you how to measure output, $Y$. This chapter asks what *determines* it. The first model of the MIT 14.02 course (Giavazzi's "Model 1") gives the simplest possible answer: in the short run, **demand decides**. Firms charge a fixed price and produce whatever is bought. Output then has to satisfy one equation, "production equals demand", and that single equation already explains four things that matter for policy:

- why a one-dollar rise in government spending can raise output by more than one dollar (the *Keynesian multiplier*);
- why a one-dollar tax cut raises output by less than a one-dollar spending increase;
- why a government that raises spending and taxes by the same amount still raises output, by exactly that amount (the *balanced-budget multiplier*);
- why a population that decides to save more may end up saving *no more at all*, while the economy shrinks (the *paradox of saving*).

We will derive each result with every step of algebra, check it on numbers, and then use it on the 2009 American stimulus package, where the course asks how big the effect could have been. The chapter ends by confronting the model with the multipliers that President Obama's economic advisers actually used, which the model cannot fully reproduce. That honest failure is instructive, and the course uses it deliberately.

> **Key idea: the question of this chapter**
>
> If prices are fixed, producers supply whatever is demanded. Total demand depends on income, and income *is* output. So output must solve an equation in which it appears on both sides. Solving that equation, and asking how its solution moves when $G$, $T$, $I$ or consumer confidence changes, is the whole subject.

## 7.2 The set-up of Model 1

### The market and the supply side

Model 1 has one market, the market for goods and services, and one unknown, the level of output $Y$ (GDP, as in Chapter 6). One equilibrium condition determines it:

$$
\text{supply of } Y = \text{demand for } Y .
$$

Two simplifying assumptions describe the supply side. First, the economy is **closed**: nothing is imported or exported, so every unit of demand is demand for domestically produced goods. Chapter 13 relaxes this. Second, the price of output is **fixed**; the course normalises it to $P = 1$, so that nominal and real quantities coincide. Writing $Y^s$ for the quantity supplied, the notes' supply side is therefore

$$
Y^s = Y \quad\text{at the fixed price } P = 1 .
$$

In words: at the fixed price, firms are willing to produce any amount that is demanded. The notes put it this way: output is *determined by demand*. This is a deliberately extreme assumption. Nobody believes firms can supply unlimited output at an unchanged price for ever; Chapters 9 and 10 build the supply side properly. Model 1 is a description of the *short run*, when prices have not yet had time to move. Chapter 10 reports the evidence the course gives that this can last several quarters.

### The demand side

Total demand for goods, which we write $Z$, has three components, because the economy is closed:

$$
Z = C + I + G .
$$

Here $C$ is **consumption** by households, $I$ is **investment** by firms (spending on machines and buildings), and $G$ is **government spending** on goods and services. Transfer payments such as pensions are not part of $G$ in this model; they would appear as negative taxes.

The notes make the following assumptions about the three components.

- Consumption depends on *disposable income*, which is income net of taxes. We specify it in Section 7.3.
- Taxes, investment and government spending are **exogenous**: they are set from outside the model. We write $T = \bar T$, $I = \bar I$, $G = \bar G$, where the bar means "fixed at this value". We will usually drop the bars.

### Which variables are determined where

Variables whose values the model takes as given are called **exogenous**. Variables whose values the model computes are **endogenous**. Model 1 has three exogenous variables ($T$, $I$, $G$), one endogenous variable ($Y$), and one equation, $Y = Z$. Once $Y$ is known, consumption follows from the consumption function, so $C$ is determined too. One equation in one unknown can be solved, which is what we do in Section 7.4.

What can move the economy away from an equilibrium? The notes distinguish two kinds of disturbance:

- **policy**: changes in taxes $T$ or government spending $G$;
- **shocks**: changes in the confidence of firms (which shifts $I$) or of consumers (which shifts $c_0$, defined next).

### Output versus sales: where inventories come in

Chapter 6 showed that output equals final sales plus the change in inventories, $\text{Output} = \text{Final sales} + \Delta\text{Inventories}$. The lecture notes recall this identity at this point, for a reason worth spelling out. Demand $Z = C + I + G$ is a demand for *final sales*. Inventory investment is not part of demand: it is the part of output nobody bought.

Suppose, in some year, firms produce $Y = 1000$ but households, firms and the government together demand only $Z = 960$. The 40 units of unsold goods are added to stocks. Output exceeds demand, $\Delta\text{Inventories} = Y - Z = 40$, and no one chose this: firms did not plan to pile up goods. If instead demand were $Z = 1030$, firms would sell 30 units out of stock, so $\Delta\text{Inventories} = -30$.

> **Warning: a reading of the model, not a quotation of the notes**
>
> The notes define the equilibrium as $Y = Z$ and define inventory investment as output minus final sales. They do not model the adjustment process. The usual interpretation, which we adopt, is: if $Y > Z$ unplanned stock builds up and firms cut production next period; if $Y < Z$ stocks run down and firms raise production. Equilibrium is the output at which this pressure vanishes, so unplanned inventory change is zero. Whether and how fast the economy reaches it depends on details the model leaves out.

## 7.3 The consumption function

### The problem it solves

Total demand depends on consumption, which is the largest component of GDP. We need a simple rule that says how much households spend. The obvious fact is that people who have more income, after taxes, spend more, though not by the full amount of the increase.

### Definition and notation

**Disposable income** is the income households can actually spend: income $Y$ minus taxes $T$. Write $Y_D = Y - T$. The course assumes a *linear* consumption function

$$
C = c_0 + c_1 Y_D = c_0 + c_1 (Y - T), \qquad c_0 > 0, \quad 0 < c_1 < 1 .
$$

Each symbol:

- $c_0$ is **autonomous consumption**, the amount households would consume even with zero disposable income. It is positive: people live off savings or borrow. It also stands for everything other than current income that moves spending, such as confidence about the future. A fall in consumer confidence is modelled as a fall in $c_0$.
- $c_1$ is the **marginal propensity to consume** (MPC): the amount by which consumption rises when disposable income rises by one dollar. The course restricts it to $0 < c_1 < 1$. Spending part of each extra dollar and saving the rest is the realistic case; the upper bound $c_1 < 1$ will turn out to be what makes the model work at all (Section 7.4).
- $T$ is taxes, treated as a lump sum that does not depend on income.

> **Worked example 7.1: a consumption function with numbers**
>
> Take $c_0 = 200$ and $c_1 = 0.6$, in billions of dollars, with taxes $T = 300$.
>
> If $Y = 1500$, disposable income is $1500 - 300 = 1200$, so $C = 200 + 0.6 \cdot 1200 = 920$.
>
> If $Y = 1600$, disposable income is $1300$ and $C = 200 + 0.6 \cdot 1300 = 980$.
>
> The extra 100 of income raised consumption by $980 - 920 = 60 = c_1 \cdot 100$. That is what "marginal propensity to consume of 0.6" means: 60 cents of each extra dollar are spent. The other 40 cents are saved, a number we will meet again as $1 - c_1$.

### The analogy and where it breaks

Think of $c_1$ as a leak in a bucket brigade: each person who receives money passes on a fraction $c_1$ of it and keeps the rest. The analogy captures the chain of spending that produces the multiplier. It breaks because real households do not follow a fixed fraction: the habit-formation model of Section 7.11 lets the spending response build up over time, and a permanent versus temporary income change would be treated differently by forward-looking households (Chapter 14).

### Saving, the other side of the same function

**Private saving** is disposable income not consumed: $S_{\text{Pr}} = Y_D - C$. Substituting the consumption function:

$$
S_{\text{Pr}} = (Y - T) - c_0 - c_1 (Y - T) = -c_0 + (1 - c_1)(Y - T) .
$$

So saving rises with income at rate $1 - c_1$, the **marginal propensity to save**, and equals $-c_0$ (negative saving: dissaving) when disposable income is zero. In Example 7.1, at $Y = 1500$: $S_{\text{Pr}} = -200 + 0.4 \cdot 1200 = 280$, and indeed $1200 - 920 = 280$.

## 7.4 Equilibrium output

### Setting up the equation

Equilibrium means supply equals demand: $Y = Z$. Substituting $Z = C + I + G$ and the consumption function:

$$
Y = c_0 + c_1 (Y - T) + I + G .
$$

$Y$ appears on both sides because income and spending feed each other: spending creates the income that is then partly spent. We solve this for $Y$ step by step.

### Solving it

Multiply out the bracket:

$$
Y = c_0 + c_1 Y - c_1 T + I + G .
$$

Move every term containing $Y$ to the left:

$$
Y - c_1 Y = c_0 - c_1 T + I + G .
$$

Factor $Y$ out of the left-hand side:

$$
(1 - c_1)\, Y = c_0 + I + G - c_1 T .
$$

Because $0 < c_1 < 1$, the number $1 - c_1$ is positive, so we may divide by it without reversing anything:

$$
\boxed{\,Y = \frac{1}{1 - c_1}\,\big( c_0 + I + G - c_1 T \big)\,}
$$

This is the equilibrium output of Model 1. The same derivation appears as the first part of Problem Set 2.

Two sanity checks. If $c_1 = 0$ (a limiting case just outside the assumed range $0 < c_1 < 1$), households ignore their income, there is no feedback, and the formula gives $Y = c_0 + I + G$, plain addition of the three demands. If $c_1$ is close to 1, the factor $1/(1 - c_1)$ is huge, which suggests very large effects of small changes. We examine that next.

### Autonomous spending and the multiplier

The bracket $c_0 + I + G - c_1 T$ is called **autonomous spending**, written $A$: the part of demand that does not depend on $Y$. In the notes: spending that does not depend on output. Observe how each piece enters:

- $c_0$, $I$ and $G$ enter with a plus sign, one for one;
- $T$ enters with the factor $-c_1$, because a dollar of taxes lowers *disposable income* by a dollar, but lowers *spending* only by the fraction $c_1$ that households would have spent.

The factor in front is the **Keynesian multiplier**:

$$
k = \frac{1}{1 - c_1} > 1 .
$$

Then $Y = k A$. The multiplier $k$ is greater than 1 because $0 < c_1 < 1$ makes the denominator $1 - c_1$ a positive number smaller than 1.

> **Worked example 7.2: equilibrium output**
>
> Use the economy of Example 7.1, with in addition $I = 300$ and $G = 400$. All numbers are billions of dollars. So $c_0 = 200$, $c_1 = 0.6$, $T = 300$, $I = 300$, $G = 400$.
>
> Autonomous spending: $A = 200 + 300 + 400 - 0.6 \cdot 300 = 900 - 180 = 720$.
>
> Multiplier: $k = 1/(1 - 0.6) = 1/0.4 = 2.5$.
>
> Output: $Y = 2.5 \cdot 720 = 1800$.
>
> Check by computing demand at $Y = 1800$. Disposable income is $1800 - 300 = 1500$, so $C = 200 + 0.6 \cdot 1500 = 200 + 900 = 1100$. Then $Z = C + I + G = 1100 + 300 + 400 = 1800 = Y$. Supply equals demand, so this is the equilibrium. We will call this the **baseline economy** and reuse it.
>
> What if output were 2000 instead? Then $C = 200 + 0.6 \cdot 1700 = 1220$ and $Z = 1220 + 700 = 1920$. Demand is 80 short of output, so $\Delta\text{Inventories} = 2000 - 1920 = +80$: unsold goods pile up and firms cut output. At $Y = 1500$ instead, $C = 200 + 0.6 \cdot 1200 = 920$ and $Z = 1620 > 1500$: stocks fall by 120 and firms expand.

### The picture: the Keynesian cross

Plot demand $Z$ against income $Y$. Demand is a straight line, $Z = A + c_1 Y$, with intercept $A$ and slope $c_1 < 1$. Supply is the 45-degree line $Y = Z$, because supply equals whatever output we choose on the horizontal axis. Equilibrium is where the two lines cross. This diagram is known as the Keynesian cross; the solution to the course's Spring 2014 Exam 1 refers students to their textbook for it.

<!-- visual:f7-1 -->

In the figure, look at the vertical gap between the demand line and the 45-degree line. To the left of the crossing demand exceeds output: stocks fall and firms expand, moving right. To the right of the crossing, demand is below output: stocks pile up and firms cut back, moving left. The crossing is the only output at which production and demand agree.

### Why the multiplier exceeds one: the series behind the formula

Why should a dollar of extra spending produce more than a dollar of output? Follow the money. Suppose government spending rises by 100. Producers receive 100 of extra sales, so output and income rise by 100. Households, who earn that income, raise consumption by $c_1 \cdot 100 = 60$ (using $c_1 = 0.6$). That 60 is new demand, so producers sell 60 more, output rises by another 60, and households spend 60% of *that*: 36. The rounds continue:

| Round | Extra demand in this round | Cumulative rise in $Y$ |
|---|---|---|
| 0 (government) | 100 | 100 |
| 1 | $0.6 \cdot 100 = 60$ | 160 |
| 2 | $0.6^2 \cdot 100 = 36$ | 196 |
| 3 | $0.6^3 \cdot 100 = 21.6$ | 217.6 |
| 4 | $0.6^4 \cdot 100 = 12.96$ | 230.56 |
| 5 | $0.6^5 \cdot 100 = 7.776$ | 238.336 |

The total is the geometric series $\Delta Y = 100 (1 + c_1 + c_1^2 + c_1^3 + \cdots)$. For $|c_1| < 1$ its sum is $1/(1 - c_1)$. To see why, call the sum $s$ and note

$$
s = 1 + c_1 (1 + c_1 + c_1^2 + \cdots) = 1 + c_1 s \quad\Longrightarrow\quad s (1 - c_1) = 1 \quad\Longrightarrow\quad s = \frac{1}{1 - c_1} .
$$

This shortcut quietly assumes that $s$ is a finite number. (For $c_1 = 2$ the same manipulation would "prove" that $1 + 2 + 4 + \cdots = -1$.) That the sum really is finite when $0 \le c_1 < 1$ follows from the formula for the partial sums, $1 + c_1 + \cdots + c_1^N = (1 - c_1^{N+1})/(1 - c_1)$, whose proof is Exercise 5: as $N$ grows, $c_1^{N+1}$ shrinks to 0.

With $c_1 = 0.6$: $s = 2.5$, so $\Delta Y = 250$, and the table converges towards it. After six terms (rounds 0 to 5) the total is 238.336, and the remaining gap is $250 - 238.336 = 11.664 = 0.6^6 \cdot 250$. The two methods, series and direct algebra, agree, which is the numerical check promised above.

The series also shows *why* the condition $c_1 < 1$ is necessary. If households spent a full dollar or more of each extra dollar, each round would be at least as big as the last and the series would never settle. The algebra fails in two different ways. If $c_1 = 1$, the equation $(1 - c_1) Y = A$ reads $0 \cdot Y = A$, so with $A > 0$ no output at all satisfies $Y = Z$. If $c_1 > 1$, the equation does have a solution, $Y = A/(1 - c_1)$, but it is *negative* when $A > 0$ and its "multiplier" $1/(1 - c_1)$ is negative, saying that more spending lowers output. That is economically meaningless, and the inventory adjustment story would push output away from such a point rather than towards it (demand would exceed output to its right). So only $c_1 < 1$ gives a usable model.

<!-- visual:f7-2 -->

The bars in the figure are the rounds; the stack of bars is the total effect. Notice that the first bar, the government's own 100, is only 40% of the final total, and that the later rounds shrink geometrically. A higher $c_1$ makes the bars decay more slowly and the total larger.

The next interactive lets you move policy and shock variables yourself and watch the cross, the rounds, and the equilibrium change.

<!-- visual:i7-1 -->

> **Warning: limitations of the equilibrium formula**
>
> The formula requires $c_1 < 1$, fixed prices, a closed economy, spare productive capacity (firms *can* produce more) and exogenous $I$, $G$, $T$. It does not say how long the adjustment takes, and it ignores the interest rate: Chapter 8 lets investment depend on it. If the economy is already at full employment, extra demand cannot raise output and will raise prices instead, the subject of Chapter 10.

## 7.5 Fiscal multipliers: government spending and taxes

### The problem

A government wants to raise output. It has two basic tools: spend more, or cut taxes. How much does each raise output per dollar? The equilibrium formula answers this directly, because a *multiplier* is nothing but the change in equilibrium output per unit change in an exogenous variable.

### Definition

The **multiplier** of a variable is the derivative, or the change, of equilibrium output per unit of change in that variable, with the others held fixed. From $Y = \frac{1}{1-c_1}(c_0 + I + G - c_1 T)$, $Y$ is a linear function of each exogenous variable, so

$$
\frac{dY}{dG} = \frac{1}{1 - c_1}, \qquad \frac{dY}{dT} = -\frac{c_1}{1 - c_1}, \qquad \frac{dY}{dI} = \frac{dY}{dc_0} = \frac{1}{1 - c_1} .
$$

Because the relation is exactly linear, for finite changes $\Delta Y = \frac{1}{1-c_1}\,\Delta G$ and $\Delta Y = -\frac{c_1}{1-c_1}\,\Delta T$ hold exactly, not just approximately.

### Reasoning: why taxes have the smaller multiplier

Compare the first round of each policy, with $c_1 = 0.6$ and a policy of size 100:

- A spending increase of 100 is itself a demand of 100. The first-round increase in demand is 100.
- A tax cut of 100 puts 100 in households' pockets, but they spend only $0.6 \cdot 100 = 60$. The first-round increase in demand is 60; the rest is saved.

After the first round both policies have identical chains, each round being $c_1$ times the previous, so the tax cut gives exactly $c_1$ times the effect of the spending increase. That is just what the formulas say: $\left|\frac{dY}{dT}\right| = c_1 \cdot \frac{dY}{dG}$, and $c_1 < 1$.

> **Worked example 7.3: spending against tax cuts**
>
> In the baseline economy ($c_1 = 0.6$, $k = 2.5$, $Y = 1800$):
>
> Raise $G$ by 100: $\Delta Y = 2.5 \cdot 100 = +250$, new output 2050.
>
> Cut $T$ by 100: $\Delta Y = -\frac{0.6}{0.4}(-100) = 1.5 \cdot 100 = +150$, new output 1950.
>
> Check the tax case directly. New $T = 200$, so $A = 200 + 300 + 400 - 0.6 \cdot 200 = 780$ and $Y = 2.5 \cdot 780 = 1950$. ✓.
>
> Check the spending case: new $G = 500$, $A = 820$, $Y = 2.5 \cdot 820 = 2050$. ✓.
>
> Tax multiplier and spending multiplier differ by exactly the factor $c_1 = 0.6$: $1.5 = 0.6 \cdot 2.5$.

The lecture tabulates the same two multipliers for two values of $c_1$. With $c_1 = 0.3$: $1/(1 - 0.3) = 1.43$ and $0.3/(1 - 0.3) = 0.43$ (printed in the lecture as 1.4 and 0.4). With $c_1 = 0.6$: 2.5 and 1.5. We use these in Section 7.10.

### When investment responds to output

Problem Set 2 asks what happens if investment is not fixed but rises with output. Suppose $I = b_0 + b_1 Y - b_2 i$, where $b_0$ is autonomous investment, $b_1 > 0$ measures how much investment rises per unit of output, and $b_2 i$ is the part that depends on the interest rate $i$. For now the interest rate is held fixed (Chapter 8 lets it move). Equilibrium:

$$
Y = c_0 + c_1 (Y - T) + b_0 + b_1 Y - b_2 i + G .
$$

Collect the $Y$ terms: $(1 - c_1 - b_1) Y = c_0 - c_1 T + b_0 - b_2 i + G$. So

$$
Y = \frac{1}{1 - c_1 - b_1}\,\big( c_0 + b_0 - c_1 T - b_2 i + G \big), \qquad \frac{dY}{dG} = \frac{1}{1 - c_1 - b_1} .
$$

The condition for a finite, positive multiplier is now $c_1 + b_1 < 1$ (the course's Spring 2014 Exam 1 states exactly this assumption, $b_1 + c_1 < 1$, for the same equation). The multiplier is larger than $1/(1 - c_1)$, because higher output now also induces extra investment: another channel in the chain. For $c_1 = 0.6$ and $b_1 = 0.1$: $1/0.3 = 3.33$, compared with 2.5. This is the problem-set result that the fixed-interest-rate multiplier exceeds the one with fixed investment. Chapter 8 shows that when the interest rate is allowed to respond, the multiplier falls back (crowding out).

## 7.6 The balanced-budget multiplier

### The problem

Governments often face a constraint: they cannot run a deficit. Can spending still raise output if it must be paid for by taxes? Intuition says the extra taxes should cancel the extra spending. The surprise is that they cancel only partly.

### Derivation

Raise $G$ by $\Delta G$ and raise $T$ by the same amount, $\Delta T = \Delta G$. Write the equilibrium condition $Y = c_0 + c_1(Y - T) + I + G$ once for the old values and once for the new values, and subtract the first from the second. Every term that did not change cancels; because $c_0$ and $I$ are fixed, what remains is the equilibrium condition in changes:

$$
\Delta Y = c_1 (\Delta Y - \Delta T) + \Delta G .
$$

Substitute $\Delta T = \Delta G$:

$$
\Delta Y = c_1 \Delta Y - c_1 \Delta G + \Delta G .
$$

Move the $Y$ terms to the left and factor:

$$
\Delta Y (1 - c_1) = \Delta G (1 - c_1) .
$$

Since $1 - c_1 \neq 0$, divide both sides by it:

$$
\boxed{\,\Delta Y = \Delta G = \Delta T\,}
$$

The **balanced-budget multiplier** is exactly 1. Alternatively, add the two separate multipliers: $\frac{1}{1-c_1} - \frac{c_1}{1-c_1} = \frac{1 - c_1}{1 - c_1} = 1$.

### Interpretation

Disposable income is $Y - T$. Output rises by $\Delta G$ and taxes rise by the same amount, so disposable income does not change: $\Delta Y - \Delta T = 0$. Hence consumption does not move, $\Delta C = c_1 \cdot 0 = 0$. The only change in demand is the government's own extra spending. The notes put it as: the private sector does not move, so there is no multiplier effect. The effect is positive but not larger than 1.

> **Worked example 7.4: the balanced budget**
>
> Baseline economy. The government raises both $G$ and $T$ by 100: $G = 500$, $T = 400$.
>
> $A = 200 + 300 + 500 - 0.6 \cdot 400 = 1000 - 240 = 760$ and $Y = 2.5 \cdot 760 = 1900$. Output rose by $1900 - 1800 = 100$.
>
> Consumption: $C = 200 + 0.6 \cdot (1900 - 400) = 200 + 900 = 1100$, unchanged. Demand: $1100 + 300 + 500 = 1900$ ✓.

### Limits

The result needs lump-sum taxes (a tax that depends on income changes the algebra: see Problem Set 4 in Chapter 13 for a balanced-budget *rule* $G = T = tY$), fixed prices, fixed investment, and a constant $c_1$. Unemployment benefit or Ricardian reasoning (Chapter 14) can change the reaction of households, so do not read "multiplier equals one" as a law of nature.

## 7.7 Shocks: confidence as a shift in $c_0$ and $I$

The notes list two shocks: consumers' confidence moves $c_0$; firms' confidence moves $I$. In the formula they enter exactly like $G$:

$$
\frac{dY}{dc_0} = \frac{dY}{dI} = \frac{1}{1 - c_1} .
$$

So a fall of 50 in desired autonomous consumption lowers output by $50 \cdot 2.5 = 125$ in the baseline economy. A government that wants to offset the shock can do so with extra spending of 50, or with a tax cut of $50 (1 - c_1)/c_1 = 33.3$, since $\frac{c_1}{1 - c_1}\cdot 33.3 = 50$. The model therefore treats policy and confidence in one language, a shift in autonomous spending, and the differences are only in the size of the multiplier.

> **Worked example 7.5: a confidence shock and its offset**
>
> Baseline: $Y = 1800$. Firms become pessimistic and cut investment by 60: $I = 240$. Then $\Delta Y = 2.5 \cdot (-60) = -150$, so $Y = 1650$.
>
> To restore $Y = 1800$ the government can raise $G$ by 60, since $2.5 \cdot 60 = 150$; or cut $T$ by $150/1.5 = 100$, since the tax multiplier is 1.5. The tax cut must be more than the spending increase, because only 60% of it is spent first-round.

## 7.8 Investment equals saving

### The problem and an alternative route

There is another way to see goods-market equilibrium, through saving. It is useful because it ties the model to Chapter 6's accounting and sets up the paradox of saving.

### Derivation

Start from private saving $S_{\text{Pr}} = Y - T - C$. Government saving is the budget surplus, taxes minus spending: $S_{\text{Pu}} = T - G$. (If $G > T$ the government is dissaving: it runs a deficit.) Total saving:

$$
S = S_{\text{Pr}} + S_{\text{Pu}} = (Y - T - C) + (T - G) = Y - C - G .
$$

Taxes cancel. Now use the equilibrium condition $Y = C + I + G$, which gives $Y - C - G = I$. Therefore

$$
\boxed{\,I = S_{\text{Pr}} + S_{\text{Pu}} = S\,}
$$

In equilibrium, investment equals total saving, private plus public. Notice what is and is not claimed. Here $I$ is the investment firms *demand* (planned investment), which excludes unplanned inventory change. With that meaning the equation is an *equilibrium condition* of this model, not an accounting identity that holds at any output: out of equilibrium, saving differs from planned investment by exactly the unplanned inventory change $Y - Z$. (If $I$ is redefined to include all inventory change, as in national accounting, then $I = S$ holds at every output; that is the identity version.)

> **Worked example 7.6: checking $I = S$**
>
> Baseline economy at $Y = 1800$. Private saving: $1800 - 300 - 1100 = 400$. Using the saving function: $-200 + 0.4 \cdot 1500 = 400$ ✓.
>
> Public saving: $T - G = 300 - 400 = -100$ (a deficit of 100).
>
> Total saving: $400 - 100 = 300 = I$ ✓.
>
> The government borrows 100, and private saving of 400 finances both that deficit and the 300 of investment.

A useful rewriting is $S_{\text{Pr}} = I - (T - G)$: private saving equals investment plus the government's deficit.

## 7.9 The paradox of saving

### The problem

Suppose households, worried about the future, decide to save more at every level of income. This is a fall in $c_0$. Each household acts sensibly. What happens to the economy's saving?

### The argument

From Section 7.3, $S_{\text{Pr}} = -c_0 + (1 - c_1)(Y - T)$. A fall in $c_0$ raises saving *at a given income*: that is the households' intention. But the fall in $c_0$ lowers demand, so output changes by $\Delta Y = \Delta c_0/(1 - c_1)$, a fall because $\Delta c_0 < 0$, and that lowers saving through the second term. Adding the two effects, with $T$ fixed,

$$
\Delta S_{\text{Pr}} = -\Delta c_0 + (1 - c_1)\,\Delta Y = -\Delta c_0 + (1 - c_1)\,\frac{\Delta c_0}{1 - c_1} = -\Delta c_0 + \Delta c_0 = 0 .
$$

The equilibrium condition gives the same answer more directly, and shows where it comes from. Equilibrium requires $S_{\text{Pr}} = I - (T - G)$. Neither $I$, $T$ nor $G$ is changed by the shock, so

$$
\Delta S_{\text{Pr}} = 0 .
$$

Private saving cannot change. The notes' conclusion: the net effect is zero. Households try to save more, and the attempt makes output fall until they are saving exactly what they saved before. That is the **paradox of saving**: a virtue for each household is no virtue for all together.

> **Worked example 7.7: the paradox with numbers**
>
> Baseline economy; consumers cut $c_0$ from 200 to 150.
>
> At the old output $Y = 1800$, saving would have been $-150 + 0.4 \cdot 1500 = 450$, an increase of 50. That is what households *intended*.
>
> But output falls by $2.5 \cdot 50 = 125$ to $Y = 1675$. Check: $A = 150 + 300 + 400 - 180 = 670$, $Y = 2.5 \cdot 670 = 1675$ ✓.
>
> Consumption: $C = 150 + 0.6 (1675 - 300) = 150 + 825 = 975$, down by 125.
>
> Private saving: $1675 - 300 - 975 = 400$. Unchanged. Total saving $400 - 100 = 300 = I$ ✓.
>
> Everyone consumes less, income is lower by 125, and nobody ends up saving more.

<!-- visual:f7-3 -->

The figure draws saving against output. Private saving plus public saving is an upward-sloping line; investment is a horizontal line. Equilibrium is where they cross. The shock shifts the saving line *up* (more saving at each income), yet the crossing slides left along the unchanged investment line, to a lower income and the *same* saving. Notice that the outcome is a lower income, not more saving.

### Edge case: when investment responds to income

The conclusion that saving cannot change depends on $I$ being exogenous. If investment rises with output, $I = b_0 + b_1 Y$, then output's fall also lowers investment, and equilibrium saving, equal to $I - (T - G)$, falls. A Problem Set 3 solution makes a related remark: once investment is endogenous, the effect on investment and private saving is ambiguous in the full IS-LM model, because output and the interest rate both fall and their effects on investment go in opposite directions (lower output reduces investment, a lower interest rate raises it). In the pure goods-market case with only $b_1$:

$$
\Delta Y = \frac{\Delta c_0}{1 - c_1 - b_1}, \qquad \Delta S_{\text{Pr}} = \Delta I = b_1 \Delta Y = \frac{b_1 \Delta c_0}{1 - c_1 - b_1} .
$$

A fall in $c_0$ therefore *reduces* total saving. With $c_1 = 0.6$, $b_1 = 0.1$, baseline $I = 120 + 0.1 \cdot 1800 = 300$ and $\Delta c_0 = -50$: $\Delta Y = -50/0.3 = -166.7$, $\Delta S = -16.7$. The attempt to save more has reduced saving.

<!-- visual:i7-2 -->

Try the experiment: with $b_1 = 0$ the saving readout never moves, whatever you do to $c_0$; with $b_1 > 0$ it falls. In both cases, output falls.

> **Warning: the paradox is a short-run statement**
>
> The paradox relies on fixed prices and output below capacity. The course returns to it in AS-AD: in the medium run output goes back to its natural level, and total saving does rise, so the paradox disappears (Chapter 10). Do not conclude that saving is bad in general.

## 7.10 Application: the 2009 stimulus package

### The numbers in the notes

The lecture applies Model 1 to President Obama's 2009 stimulus programme. The package was \$800 billion in total, 5.7% of 2008 GDP. Its composition: two thirds, \$533 billion, an increase in government spending ($\Delta G > 0$), and one third, \$266 billion, a cut in taxes ($\Delta T < 0$; the notes write -266). (The two pieces as printed sum to \$799 billion because of rounding; two thirds of 800 is 533.33.)

Model 1 predicts the effect once $c_1$ is known. The notes tabulate two values:

| $c_1$ | $dY/dG = 1/(1-c_1)$ | $dY/dT = -c_1/(1-c_1)$ in absolute value |
|---|---|---|
| 0.3 | 1.4 | 0.4 |
| 0.6 | 2.5 | 1.5 |

(The notes round the multipliers: the exact values for $c_1 = 0.3$ are $1.4286$ and $0.4286$.)

### The calculation

The tax cut raises output by (tax multiplier) times the size of the cut, so total effect = (spending multiplier)(spending increase) + (tax multiplier size)(tax cut):

- $c_1 = 0.3$: $1.4 \cdot 533 + 0.4 \cdot 266 = 746.2 + 106.4 = 852.6 \approx 852$ billion dollars, or 6.1% of GDP.
- $c_1 = 0.6$: $2.5 \cdot 533 + 1.5 \cdot 266 = 1332.5 + 399 = 1731.5 \approx 1731$ billion dollars, or 12.3% of GDP.

The percentages use the GDP implied by the notes' own figures, $800/0.057 \approx 14{,}035$ billion; then $852/14035 = 6.07\%$ and $1731/14035 = 12.33\%$.

> **Worked example 7.8: the same calculation with exact multipliers**
>
> For $c_1 = 0.3$ the unrounded multipliers are $10/7 = 1.42857$ and $3/7 = 0.42857$. The effect is $\frac{10}{7}\cdot 533 + \frac{3}{7}\cdot 266 = 761.4 + 114.0 = 875.4$ billion, a bit over 6.2% of 2008 GDP. The slide's 852 is lower only because of the rounding of the multipliers to one decimal. (For $c_1 = 0.6$ the multipliers 2.5 and 1.5 are exact, so 1731.5 stands.)
>
> The difference between the two $c_1$ cases is the point of the exercise: the answer is about twice as large when $c_1 = 0.6$ (with exact multipliers $1731.5/875.4 = 1.98$; with the slide's rounded ones $1731.5/852.6 = 2.03$). The model does not tell us $c_1$; a number we cannot know in advance changes the verdict about the policy by a factor of about two.

### How to read the result

Three cautions. First, the model assumes lump-sum taxes and a *constant* marginal propensity to consume, whereas Chapter 14 shows that whether households treat a tax cut as permanent changes the spending response. Second, the calculation holds the interest rate out of the picture: in the full IS-LM model (Chapter 8) monetary policy matters, and the 2011 exam in the course asks why an assumption that monetary policy stays loose was necessary for the multipliers Romer quoted. Third, the package was spread over time while the model is a one-shot comparison of equilibria.

## 7.11 What multipliers did the advisers use? The Romer numbers

### The data

Christina Romer, then chair of President Obama's Council of Economic Advisers, used multipliers from conventional models. The notes tabulate the effect on output of one extra dollar of $G$, or one dollar less $T$, in period 0, quarter by quarter:

| Quarter | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $G$ | 1.05 | 1.24 | 1.35 | 1.44 | 1.51 | 1.53 |
| $T$ | 0.00 | 0.49 | 0.58 | 0.66 | 0.75 | 0.84 |

| Quarter | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|
| $G$ | 1.54 | 1.57 | 1.57 | 1.57 | 1.57 | 1.55 |
| $T$ | 0.93 | 0.99 | 0.99 | 0.99 | 0.99 | 0.98 |

(The printed table labels quarter 10 as "20", an evident typo for 10. The slide leaves the reader the task of reverse-engineering these numbers.) A 2011 exam quotes Romer: a tax cut has a multiplier of "roughly 1.0 after about a year and a half, and spending has a multiplier of about 1.6", assuming loose monetary policy and that people treat the tax cut as permanent. The table is broadly consistent with this: at quarter 6 (a year and a half) the tax multiplier is 0.84, it reaches 0.99 in quarters 8 to 11, and spending settles near 1.57.

### Can Model 1 reproduce them?

Test the static model. Its multipliers are constants: $1/(1 - c_1)$ for spending, $c_1/(1 - c_1)$ for taxes. The Romer numbers *change* with the quarter, so a single $c_1$ cannot fit. Moreover, even the long-run values are inconsistent with each other:

- the spending multiplier of 1.57 implies $c_1 = 1 - 1/1.57 = 0.363$;
- the tax multiplier of 0.99 implies $c_1 = 0.99/(1 + 0.99) = 0.497$;
- their ratio $0.99/1.57 = 0.631$ should equal $c_1$ in the model, a third value.

Three different values of $c_1$ cannot all be right. The accompanying note, "Explaining C. Romer numbers", concludes: the pattern is *inconsistent* with Model 1's constant multiplier, which means either $c_1$ changes across quarters or the numbers come from a different model.

### An alternative: habit formation

The note proposes a different consumption rule: consumption adjusts only part of the way to its target each period. Let $C^\star_t = c_0 + c_1 Y_t$ be target consumption. Actual consumption obeys

$$
C_t - C_{t-1} = a\,(C^\star_t - C_{t-1}), \qquad 0 < a \le 1 .
$$

For $a = 1$ consumption jumps to its target at once and we recover Model 1. For $a < 1$ it moves gradually, as habits form. With no taxes and $Y_t = C_t + G_t$, solve for output. Substitute: $C_t = (1 - a) C_{t-1} + a c_0 + a c_1 Y_t$ and $Y_t = C_t + G_t$, so $Y_t = (1 - a) C_{t-1} + a c_0 + a c_1 Y_t + G_t$ and

$$
Y_t = \frac{a c_0 + (1 - a) C_{t-1} + G_t}{1 - a c_1} .
$$

(The slide's printed formula is garbled in our copy, so this is our own derivation from the stated assumptions.) Consider a permanent rise of one unit in $G$, starting at $t = 0$ from an economy at rest. Here, unlike in the habit equation above, $\Delta$ does *not* mean "change from last quarter": write $x_t$ for the amount by which $C_t$ is above the level it would have had without the policy, and $\Delta Y_t$ likewise for output. Subtracting the no-policy path from the policy path in $C_t = (1 - a) C_{t-1} + a c_0 + a c_1 Y_t$ gives $x_t = (1 - a) x_{t-1} + a c_1 \Delta Y_t$, and $Y_t = C_t + G_t$ gives $\Delta Y_t = x_t + 1$. Substituting the second into the first and solving for $x_t$:

$$
x_t = \frac{(1 - a)\, x_{t-1} + a c_1}{1 - a c_1}, \qquad x_{-1} = 0 .
$$

> **Worked example 7.9: the habit-formation response**
>
> Take $c_1 = 0.3$ and $a = 0.5$, so $a c_1 = 0.15$ and $1 - a c_1 = 0.85$.
>
> Impact: $x_0 = 0.15/0.85 = 0.1765$, so $\Delta Y_0 = 1.1765$.
>
> Next quarter: $x_1 = (0.5 \cdot 0.1765 + 0.15)/0.85 = 0.2803$, so $\Delta Y_1 = 1.2803$.
>
> Then $x_2 = (0.5 \cdot 0.2803 + 0.15)/0.85 = 0.3413$, $\Delta Y_2 = 1.3413$.
>
> The path converges to the fixed point $x = (0.5 x + 0.15)/0.85$, that is $0.85 x = 0.5 x + 0.15$, so $x = 0.4286$ and $\Delta Y = 1.4286 = 1/(1 - c_1)$, the static multiplier.

<!-- visual:f7-4 -->

The figure compares the static response (a flat line at 1.43) with the gradually rising habit-formation response. What to notice is that habit formation delivers a *rising* path like the Romer spending numbers; what it does not deliver is their level (the model's long-run value 1.43 is below 1.57, and its impact value 1.18 is above Romer's 1.05). So the habit model fixes the *shape* but not the numbers. We do not claim more. The notes themselves offer it as a possible alternative, not as the Romer model.

## 7.12 Assumptions, edge cases and what the multiplier leaves out

- **Fixed prices and spare capacity.** At full employment, more demand cannot raise output (Chapter 10).
- **Constant $c_1$, lump-sum $T$.** Real tax systems collect more when income rises, which weakens the multiplier.
- **Exogenous investment.** Chapter 8 lets $I$ depend on the interest rate; the multiplier then shrinks because higher output raises interest rates and crowds out investment.
- **Closed economy.** Imports are a leakage; the open-economy multiplier is smaller (Chapter 13).
- **Perfectly foresighted households** would see future taxes behind a deficit (Ricardian equivalence, Chapter 14).
- **Dynamics are not modelled**: Model 1 compares two equilibria and says nothing about timing, beyond the stylised rounds of Section 7.4.

## 7.13 Exercises

1. **(Concept)** Define autonomous spending in Model 1. Which of $c_0$, $c_1$, $I$, $G$, $T$ belong in it, and with what sign or factor? Explain in words why $T$ enters with the factor $c_1$.
2. **(Computation)** An economy has $c_0 = 100$, $c_1 = 0.8$, $I = 150$, $G = 200$, $T = 150$ (billions). Find the multiplier, equilibrium output, consumption, and verify $Y = Z$.
3. **(Computation)** For the economy of Exercise 2 find the change in $Y$ if (a) $G$ rises by 40, (b) $T$ falls by 40, (c) $I$ falls by 30.
4. **(Computation)** With $c_1 = 0.75$ and a rise of 80 in $G$, compute the first four rounds of the spending chain, their running total, the limit, and the number of rounds needed to reach 99% of the limit.
5. **(Proof)** (a) Prove that $\sum_{n=0}^{\infty} c_1^n = 1/(1 - c_1)$ for $0 \le c_1 < 1$ by showing the partial sums satisfy $s_N = (1 - c_1^{N+1})/(1 - c_1)$. (b) Explain what goes wrong for $c_1 = 1$ and for $c_1 > 1$, both in the series and in the algebraic solution.
6. **(Computation)** With $c_1 = 0.5$ write down the spending multiplier, the tax multiplier and the balanced-budget multiplier. Government raises $G$ and $T$ by 60 together: find $\Delta Y$, $\Delta C$.
7. **(Proof)** Suppose the government raises taxes by $\Delta T = \lambda\,\Delta G$ for a constant $\lambda \ge 0$. Show that $\Delta Y = \dfrac{1 - c_1 \lambda}{1 - c_1}\,\Delta G$. Check the cases $\lambda = 0$ and $\lambda = 1$. For which $\lambda$ is $\Delta Y = 0$?
8. **(Application)** A package of \$600 billion consists of three quarters spending and one quarter tax cuts. Find the total effect on output with $c_1 = 0.5$ and with $c_1 = 0.75$.
9. **(Concept)** In 3 sentences, explain why a tax cut has a smaller multiplier than a spending increase of the same size. Then compute, for $c_1 = 0.6$ and a policy of 100, the first-round demand and the total effect of each.
10. **(Computation)** For the economy of Exercise 2, find private saving, public saving and total saving at equilibrium and verify that total saving equals investment.
11. **(Computation)** In the economy of Exercise 2, consumers cut $c_0$ from 100 to 60. Find new output and private saving and show that saving is unchanged. By how much would saving have risen at the old output?
12. **(Proof)** Let $I = b_0 + b_1 Y$ with $c_1 + b_1 < 1$. Show that a change $\Delta c_0$ changes private saving by $\dfrac{b_1 \Delta c_0}{1 - c_1 - b_1}$. Evaluate it for $c_1 = 0.8$, $b_1 = 0.1$, $\Delta c_0 = -10$.
13. **(Concept)** True or false, with reason: (a) if $c_1 = 0$ the tax multiplier is zero; (b) in a balanced-budget expansion consumption rises; (c) after a fall in $c_0$ in Model 1, total consumption falls even though private saving does not change.
14. **(Computation)** With $c_1 = 0.6$ and $b_1 = 0.1$ (interest rate fixed), what is the spending multiplier? By how much does $Y$ rise for $\Delta G = 100$, and how much of that is induced investment? What happens if $b_1 = 0.4$?
15. **(Application)** Using the Romer table: for quarter 3 compute the $c_1$ implied by the spending multiplier and by the tax multiplier separately. Comment.
16. **(Computation)** In the habit-formation model with $a = 0.5$ and $c_1 = 0.3$, find $\Delta Y$ for the first three quarters after a permanent unit rise in $G$ using exact fractions, and the limit. What happens for $a = 1$?
17. **(Application)** Firms' confidence falls so that $I$ drops by 60 in an economy with $c_1 = 0.6$. How big a spending increase offsets it? How big a tax cut? Why are the sizes different?

### Solutions

> **Solution 7.1**
>
> Autonomous spending is the part of demand that does not depend on $Y$: $A = c_0 + I + G - c_1 T$. The parameters $c_0$, $I$, $G$ enter with coefficient 1. $T$ enters with coefficient $-c_1$. The marginal propensity $c_1$ itself is not a spending item but the slope of the demand line.
>
> A dollar of taxes reduces disposable income by a dollar, but households would have spent only the fraction $c_1$ of it, so demand falls only by $c_1$; the remaining $1 - c_1$ comes out of saving.

> **Solution 7.2**
>
> $k = 1/(1 - 0.8) = 5$. Autonomous spending: $A = 100 + 150 + 200 - 0.8 \cdot 150 = 450 - 120 = 330$. So $Y = 5 \cdot 330 = 1650$.
>
> Consumption: $C = 100 + 0.8 (1650 - 150) = 100 + 1200 = 1300$.
>
> Check: $Z = 1300 + 150 + 200 = 1650 = Y$ ✓.

> **Solution 7.3**
>
> (a) $\Delta Y = 5 \cdot 40 = 200$.
>
> (b) Tax multiplier magnitude $0.8/0.2 = 4$, so a cut of 40 gives $\Delta Y = 4 \cdot 40 = 160$.
>
> (c) $\Delta Y = 5 \cdot (-30) = -150$.
>
> Check (b) directly: $T = 110$, $A = 100 + 150 + 200 - 88 = 362$, $Y = 1810 = 1650 + 160$ ✓.

> **Solution 7.4**
>
> The rounds are $80$, $0.75 \cdot 80 = 60$, $0.75 \cdot 60 = 45$, $0.75 \cdot 45 = 33.75$. Running totals: 80, 140, 185, 218.75.
>
> The limit is $80/(1 - 0.75) = 320$. After $n$ rounds (counting the initial 80 as the first) the total is $320 (1 - 0.75^n)$. For 99%: $0.75^n \le 0.01$. Since $0.75^{16} = 0.01002 > 0.01$ and $0.75^{17} = 0.00752 < 0.01$, we need 17 rounds.
>
> Check: after 17 rounds the total is $320 \cdot (1 - 0.00752) = 317.6 \ge 316.8$ ✓.

> **Solution 7.5**
>
> (a) Let $s_N = 1 + c_1 + \cdots + c_1^N$. Then $c_1 s_N = c_1 + \cdots + c_1^{N+1}$, and subtracting, $(1 - c_1) s_N = 1 - c_1^{N+1}$, which for $c_1 \ne 1$ gives $s_N = (1 - c_1^{N+1})/(1 - c_1)$. For $0 \le c_1 < 1$, $c_1^{N+1} \to 0$ as $N \to \infty$, so $s_N \to 1/(1 - c_1)$.
>
> (b) For $c_1 = 1$ every term equals 1 and $s_N = N + 1 \to \infty$: each round is as large as the last. In the algebra, $(1 - c_1) Y = A$ becomes $0 \cdot Y = A$, which has no solution unless $A = 0$. For $c_1 > 1$, $c_1^{N+1}$ grows without bound and the series diverges; the algebra would give a negative multiplier, which is meaningless because it would say that more spending lowers output. Consistent with this, the model assumes $c_1 < 1$.

> **Solution 7.6**
>
> Spending multiplier $1/(1 - 0.5) = 2$; tax multiplier $-0.5/0.5 = -1$; balanced budget $2 - 1 = 1$.
>
> $\Delta Y = 2 \cdot 60 - 1 \cdot 60 = 60$. Disposable income change: $\Delta Y - \Delta T = 60 - 60 = 0$, so $\Delta C = 0$.

> **Solution 7.7**
>
> In changes, $\Delta Y = c_1(\Delta Y - \Delta T) + \Delta G$ with $\Delta T = \lambda \Delta G$. Then $\Delta Y (1 - c_1) = \Delta G - c_1 \lambda \Delta G = (1 - c_1 \lambda) \Delta G$. Divide by $1 - c_1 > 0$:
> $\Delta Y = \frac{1 - c_1 \lambda}{1 - c_1} \Delta G$.
>
> For $\lambda = 0$ (no tax): $\frac{1}{1 - c_1}$, the pure spending multiplier. For $\lambda = 1$: $\frac{1 - c_1}{1 - c_1} = 1$, the balanced-budget multiplier.
>
> $\Delta Y = 0$ when $1 - c_1 \lambda = 0$, that is $\lambda = 1/c_1$. For example with $c_1 = 0.5$, taxes would have to rise by twice the spending increase.

> **Solution 7.8**
>
> Spending part: $450$; tax part: $150$.
>
> With $c_1 = 0.5$: $2 \cdot 450 + 1 \cdot 150 = 900 + 150 = 1050$ billion.
>
> With $c_1 = 0.75$: spending multiplier 4, tax multiplier $0.75/0.25 = 3$. Total $4 \cdot 450 + 3 \cdot 150 = 1800 + 450 = 2250$ billion.
>
> Raising $c_1$ from 0.5 to 0.75 more than doubles the answer, repeating the lesson of the 2009 example.

> **Solution 7.9**
>
> A spending increase is itself a purchase; a tax cut only hands households money, which they spend only in the proportion $c_1$ and save the rest. After the first round both chains continue identically with ratio $c_1$, so the tax cut has $c_1$ times the total effect.
>
> With $c_1 = 0.6$ and policy size 100: spending first round 100, total $250$; tax cut first round $0.6 \cdot 100 = 60$, total $60 \cdot 2.5 = 150$.

> **Solution 7.10**
>
> $Y = 1650$, $C = 1300$, $T = 150$, $G = 200$, $I = 150$.
>
> $S_{\text{Pr}} = 1650 - 150 - 1300 = 200$. Check with the saving function: $-100 + 0.2 \cdot 1500 = 200$ ✓.
>
> $S_{\text{Pu}} = 150 - 200 = -50$.
>
> Total $S = 200 - 50 = 150 = I$ ✓.

> **Solution 7.11**
>
> New $A = 60 + 150 + 200 - 120 = 290$, $Y = 5 \cdot 290 = 1450$, a fall of 200 $= 5 \cdot 40$.
>
> $C = 60 + 0.8 (1450 - 150) = 60 + 1040 = 1100$.
>
> $S_{\text{Pr}} = 1450 - 150 - 1100 = 200$, unchanged. This follows from $S_{\text{Pr}} = I - (T - G) = 150 + 50 = 200$.
>
> At the old output 1650: $S_{\text{Pr}} = -60 + 0.2 \cdot 1500 = 240$, so saving would have been 40 higher. Households intended +40 and ended up with 0.

> **Solution 7.12**
>
> Equilibrium: $S_{\text{Pr}} = I - (T - G)$ with $T$, $G$ fixed. So $\Delta S_{\text{Pr}} = \Delta I = b_1 \Delta Y$. From $(1 - c_1 - b_1) Y = c_0 + b_0 - c_1 T + G$, $\Delta Y = \Delta c_0/(1 - c_1 - b_1)$. Therefore $\Delta S_{\text{Pr}} = b_1 \Delta c_0/(1 - c_1 - b_1)$.
>
> Numbers: $1 - 0.8 - 0.1 = 0.1$, so $\Delta Y = -10/0.1 = -100$ and $\Delta S_{\text{Pr}} = 0.1 \cdot (-100) = -10$.

> **Solution 7.13**
>
> (a) True. The tax multiplier is $-c_1/(1 - c_1) = 0$ if $c_1 = 0$: households spend nothing out of income, so taxes change nothing.
>
> (b) False. Disposable income, $\Delta Y - \Delta T = 0$, is unchanged, so consumption is unchanged.
>
> (c) True. $\Delta C = \Delta c_0 + c_1 \Delta Y$ is negative because both terms are. Since $Y = C + I + G$ with $I, G$ fixed, $\Delta C = \Delta Y$; for $c_0$ falling by 50 in the baseline, $\Delta C = -125$. Saving does not change because $I - (T - G)$ does not change.

> **Solution 7.14**
>
> Multiplier $1/(1 - 0.6 - 0.1) = 1/0.3 = 3.333$. $\Delta Y = 333.3$. Induced investment: $b_1 \Delta Y = 33.3$. Check: $\Delta C = 0.6 \cdot 333.3 = 200$ and $200 + 33.3 + 100 = 333.3$ ✓.
>
> With $b_1 = 0.4$: $c_1 + b_1 = 1$, so $1 - c_1 - b_1 = 0$ and no finite equilibrium exists: each round of output creates another round as large. The model is not usable there.

> **Solution 7.15**
>
> Quarter 3: spending multiplier 1.35, so $c_1 = 1 - 1/1.35 = 0.2593$. Tax multiplier 0.58, so $c_1 = 0.58/1.58 = 0.3671$.
>
> The two values disagree (0.26 against 0.37), and both differ from the later-quarter values (0.36 and 0.50). So no single constant $c_1$ in Model 1 explains the numbers.

> **Solution 7.16**
>
> $a c_1 = 3/20$, $1 - a c_1 = 17/20$. $x_0 = (3/20)/(17/20) = 3/17$, so $\Delta Y_0 = 20/17 = 1.1765$.
>
> $x_1 = \big(\tfrac12 \cdot \tfrac{3}{17} + \tfrac{3}{20}\big) \cdot \tfrac{20}{17} = \tfrac{3}{34} \cdot \tfrac{20}{17} + \tfrac{3}{17} = \tfrac{30}{289} + \tfrac{51}{289} = \tfrac{81}{289}$, so $\Delta Y_1 = 370/289 = 1.2803$.
>
> $x_2 = \big(\tfrac12 \cdot \tfrac{81}{289} + \tfrac{3}{20}\big)\cdot\tfrac{20}{17} = \tfrac{810}{4913} + \tfrac{3}{17} = \tfrac{810 + 867}{4913} = \tfrac{1677}{4913} = 0.3413$, $\Delta Y_2 = 1.3413$.
>
> The limit is $x = 3/7$, $\Delta Y = 10/7 = 1.4286$. For $a = 1$: $x_0 = c_1/(1 - c_1) = 3/7$ immediately: the static multiplier at once.

> **Solution 7.17**
>
> The loss is $-60 \cdot 2.5 = -150$. A spending increase of $\Delta G$ gives $2.5\,\Delta G$, so $\Delta G = 60$ offsets it exactly (the multipliers of $I$ and $G$ are identical).
>
> A tax cut $\Delta T < 0$ gives $1.5\,|\Delta T| = 150$, so $|\Delta T| = 100$.
>
> The tax cut must be larger because only 60% of it is spent in the first round; spending is counted in full.

## 7.14 Summary

When prices are fixed and the economy is closed, output is whatever is demanded: $Y = Z = C + I + G$. With the linear consumption function $C = c_0 + c_1(Y - T)$ the solution is $Y = \frac{1}{1-c_1}(c_0 + I + G - c_1 T)$, a multiple of autonomous spending. The multiplier $1/(1-c_1)$ is the sum of the rounds of spending that follow an initial shock, and exists only because $c_1 < 1$.

Remember:

- The spending multiplier is $1/(1 - c_1)$; the tax multiplier is $-c_1/(1 - c_1)$, smaller in size by the factor $c_1$.
- Raising $G$ and $T$ together by the same amount raises $Y$ by exactly that amount, because disposable income and consumption do not move.
- Shifts in confidence ($c_0$, $I$) act exactly like shifts in $G$.
- In equilibrium $I = S_{\text{Pr}} + (T - G)$. With exogenous $I$, $T$, $G$, a rise in the desire to save lowers output but leaves saving unchanged: the paradox of saving.
- The 2009 stimulus estimate depends strongly on $c_1$ (about \$850 billion to \$1.7 trillion in the course's two cases), and the Romer multipliers, which rise over quarters, show that a constant $c_1$ is too simple.

## Sources

Main source: MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014 (Prof. Francesco Giavazzi), https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/

- Lecture notes, Introduction and the IS-LM Model, Model 1: the goods market (supply and demand, consumption function, equilibrium and multiplier, inventories, comparative statics, the 2009 stimulus, Romer's multipliers, balanced-budget multiplier, investment equals saving, the paradox of saving).
- Explaining C. Romer Numbers (short note with the habit-formation alternative).
- Exam 1, question 5 (Romer's excerpt on multipliers and loose monetary policy; the F11 version).
- Problem Set 2, question 1 parts a and b, and its solutions (the fixed-investment and induced-investment multipliers); exercises 2 to 3 and 14 are adapted from it.
- Problem Set 3 solutions (remark on the paradox of saving with endogenous investment), supplementary.

Author-created material beyond the course: the numerical baseline economy, Exercise 1, Exercises 4 to 13 and 15 to 17, the partial-financing generalisation $\Delta T = \lambda\,\Delta G$ of Exercise 7, and the exact-multiplier recomputation in Worked example 7.8.
