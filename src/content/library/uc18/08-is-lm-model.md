## 8.1 Why the interest rate has to enter the model

In early 2009 President Obama's economic advisers had to say how much an 800-billion-dollar stimulus package would raise American output. Chapter 7 gave you one way to answer: multiply the extra government spending by $1/(1 - c_1)$, the Keynesian multiplier. Christina Romer, who chaired the Council of Economic Advisers, explained that her estimates rested on simulations with "the realistic assumption that monetary policy would remain loose", meaning low interest rates. One of the course's practice exams quotes her and asks the obvious question: why was that assumption needed? (14.02, Exam 1 F11, question 5.)

Model 1 cannot answer, because Model 1 has no interest rate. In Model 1 the only part of the private sector that reacts to policy or to news is consumption. The lecture notes ask what else could respond, and answer in two parts. Prices? Not in the short run: prices are slow to move, and the course keeps them fixed until the medium run (Chapter 10). Financial markets? Yes: the prices of financial assets react instantly to news. So the course extends the model by adding a financial sector. The result, Giavazzi's "Model 2", is the **IS-LM model**, the workhorse of short-run macroeconomics.

Here is the problem the new model solves, in one sentence. When the government spends more, output rises; when output rises, people need more money for their transactions; if the central bank does not supply that money, the interest rate rises; a higher interest rate makes firms invest less; and lower investment takes back part of the original expansion. Chapter 7's multiplier misses the last three links. To capture them we need three new ingredients:

- a theory of the **demand for money**, which explains how the interest rate is set in financial markets;
- an **investment function** in which firms invest less when borrowing is more expensive;
- a way to solve the goods market and the financial market *together*, because each depends on a variable the other one determines.

The goods market will give us a relation between output and the interest rate called the **IS curve** (for "investment equals saving"). The financial market will give us a second relation called the **LM curve** (for "liquidity preference equals money supply", historically "L = M"). Two equations in two unknowns, $Y$ and $i$: the model is solved where the curves cross.

> **Key idea: what changes from Model 1 to Model 2**
>
> Model 1 has one market (goods), one unknown ($Y$) and one equation ($Y = Z$). Model 2 adds a second market (money and bonds), a second unknown (the interest rate $i$) and a second equation (money demand equals money supply). Because investment depends on $i$ and money demand depends on $Y$, the two markets cannot be solved separately.

We follow the course's notation throughout: $c_0$ and $c_1$ for the consumption function, $d_1$ and $d_2$ for the investment function, $f_1$ and $f_2$ for the money-demand function. Problem Set 2 and the exams use other letters for the same objects; whenever we adapt one of those problems we translate it.

## 8.2 Financial assets: money versus bonds

### Many assets, ordered by liquidity

People hold their wealth in many forms. The lecture notes list them from the most liquid to the least liquid: cash, demand deposits (checking accounts), saving deposits, money market mutual funds, government bonds, corporate bonds, equity.

**Liquidity** is the ease with which an asset can be used to pay for something, or turned into something that can, quickly and without loss of value. Cash is perfectly liquid: a shop accepts it at face value. A checking account is almost as good, because you can pay by card. A government bond is not accepted at the supermarket; to spend it you must first sell it, which takes time and may happen at a bad price. Equity (shares) is least liquid in this list: its price can fall a lot between the day you decide to sell and the day you need the cash.

Why would anyone hold the less liquid assets? Because they pay a return. Cash pays nothing; a bond pays interest. Holding wealth is therefore a trade-off between **liquidity** (being able to pay) and **return** (earning interest).

### Two assets only

The notes start from the essentials and assume there are only two financial assets:

- **money** (cash and demand deposits), which can be used for transactions and pays no interest;
- **bonds**, which cannot be used for transactions and pay an interest rate $i$ per period.

The interest rate $i$ is a *nominal* rate: a bond bought for 100 today pays $100(1 + i)$ a year later. With prices fixed ($P = 1$, as in Chapter 7) nominal and real quantities are the same, so we will not need to distinguish them in this chapter. Chapter 11 brings inflation into the picture, and with it the difference between nominal and real interest rates.

> **Analogy: the wallet and the savings jar**
>
> Think of your wealth as split between a wallet (money) and a locked jar that slowly grows (bonds). Coins in the wallet can be spent at once; coins in the jar earn interest but must be taken out, at some cost in time, before they can be spent. If the jar grows fast you keep little in the wallet and visit the jar often. Where the analogy breaks: your jar never changes value, while a real bond's price moves every day with the interest rate, and in the economy as a whole the number of coins (money) is decided by the central bank, not by you.

### The household's allocation problem

Consider someone with a given amount of financial wealth $W$, to be divided between money and bonds. The notes put the trade-off this way: the higher the interest rate, the larger the fraction of $W$ you will want to keep in bonds, and therefore the more often you will need to go to the bank to sell bonds and get cash. A higher $i$ makes holding cash more expensive, because every euro or dollar in the wallet is a dollar not earning $i$. This forgone interest is the **opportunity cost** of holding money. The 2014 exam solutions put it in one line: higher nominal interest rates raise the "shadow cost" of holding money, so they raise the demand for bonds and reduce the demand for money (14.02, solutions to Exam 1 S12, true/false question 8).

> **Beyond the course: how the bond price and the interest rate move together**
>
> The lecture notes treat $i$ directly as the price that clears the financial market. It helps to know the mechanism behind it. A one-year bond that pays 100 in a year and costs $P_B$ today earns the interest rate $i$ defined by $P_B(1 + i) = 100$, so $P_B = 100/(1 + i)$. If $P_B = 96$, then $i = 100/96 - 1 \approx 4.17$ percent; if buyers bid the price up to 98, $i = 100/98 - 1 \approx 2.04$ percent. A higher bond price *is* a lower interest rate. So when people hold more money than they want, they try to buy bonds, bond prices rise and the interest rate falls; when they hold too little money they sell bonds, bond prices fall and $i$ rises. That is how the interest rate does its equilibrating job in the next sections.

## 8.3 Stocks and flows

Before writing equations for money we must notice that money is a different *kind* of variable from output. The notes make the distinction explicit.

- **Flow variables** are measured per unit of time. Output $Y$ and consumption $C$ are flows: $C$ is consumption *per period*, for instance per year. "Consumption is 980" is meaningless until you say "per year" (or per quarter).
- **Stock variables** are measured at a moment in time. Bonds $B$, wealth $W$ and money $M$ are stocks: they are amounts *held* at a given date. "Money holdings are 600" is a statement about a point in time, like the water in a bathtub at noon.

The bathtub picture is standard: the water level is a stock; the water flowing in from the tap and out through the drain are flows, measured in litres per minute. The stock changes over time *because of* the flows. In the same way, a household's wealth (stock) changes over a year by its saving (flow) during that year.

Why does the distinction matter here? Because the goods-market equation $Y = Z$ compares two flows (production per year and demand per year), while the financial-market equation will compare two stocks (the money people want to hold today and the money that exists today). An equation that set a stock equal to a flow would be a unit error, like setting litres equal to litres per minute. Notice also something subtle that we will use: money *demand* will depend on income, a flow. That is fine: the amount you choose to hold today (a stock) depends on how much you spend per period (a flow), just as the water you keep in a tank depends on how fast you use it.

> **Worked example 8.1: sorting stocks and flows**
>
> A household earns a salary of 4,000 per month (flow), spends 3,500 per month on consumption (flow) and therefore saves 500 per month (flow). On 1 March it has 2,000 in its checking account (stock: money) and 20,000 in government bonds (stock). Its financial wealth on 1 March is the stock $W = 2{,}000 + 20{,}000 = 22{,}000$. If it puts its whole month's saving into bonds, then on 1 April its bond holding is $20{,}500$ and its wealth is $22{,}500$ (assuming the checking balance is back at 2,000 and ignoring interest). The *change* in a stock over a period equals the net flow into it during the period: $22{,}500 - 22{,}000 = 500$.

## 8.4 The demand for money

### What money demand depends on

The amount of money people want to hold, $M^d$, depends on two things.

- **Income** $Y$. The more you earn and spend, the more transactions you make, and transactions need money. A country whose nominal income doubles needs roughly twice as much money to buy its goods. So $M^d$ rises with $Y$.
- **The interest rate** $i$. Money pays no interest; bonds pay $i$. The higher $i$, the more each unit of money held "costs" in forgone interest, and the more people economise on money by keeping wealth in bonds. So $M^d$ falls when $i$ rises.

The notes write money demand as a function $L$ (for *liquidity*):

$$
M^d = L(Y, i),
$$

increasing in $Y$ and decreasing in $i$, and then specialise it to a linear form:

$$
M^d = L(Y, i) = f_1 Y - f_2 i, \qquad f_1 > 0,\; f_2 > 0 .
$$

Here $f_1$ measures how much extra money people want to hold per unit of extra income, and $f_2$ measures how much less money they want to hold per unit rise in the interest rate. In this chapter we measure $i$ in percentage points, so $i = 4$ means 4 percent, and $f_2$ is "money demand lost per percentage point of interest". Money and income are in billions.

The linear form is a convenience, not a law. It even allows nonsense: for large enough $i$ it predicts negative money holdings. We will only use it in the range where $M^d > 0$, and Section 8.12 shows how it must be modified when the interest rate reaches zero.

### The demand for bonds

Given wealth $W$, whatever is not held as money is held as bonds. The demand for bonds is therefore

$$
B^d = W - M^d .
$$

The notes stress the consequence: given $W$, once you know $M^d$ you do not need a second equation to compute $B^d$. One equation describes the whole financial side of the economy. We return to this point in Section 8.5, where it explains why one equilibrium condition is enough.

> **Worked example 8.2: money and bond demand**
>
> Take $f_1 = 0.5$ and $f_2 = 50$, so $M^d = 0.5Y - 50i$. Let national income be $Y = 1600$ (billion per year) and financial wealth $W = 2000$ (billion).
>
> At $i = 4$: $M^d = 0.5(1600) - 50(4) = 800 - 200 = 600$, and $B^d = 2000 - 600 = 1400$.
>
> At $i = 6$: $M^d = 800 - 300 = 500$ and $B^d = 1500$. A higher interest rate moves 100 billion from money into bonds.
>
> If instead income rises to $Y = 1800$ at $i = 4$: $M^d = 900 - 200 = 700$ and $B^d = 1300$. More transactions require more money.
>
> Sanity check on units: $f_1$ is "billions of money held per billion of annual income", here one half, so money holdings are about six months' worth of income at $i = 0$. That is far more than a real economy holds as cash and checking deposits; the number is chosen only to make the arithmetic clean.

> **Beyond the course: why money demand rises with income and falls with the interest rate (the Baumol–Tobin model)**
>
> The notes' remark about "going to the bank more often" has a classic formalisation, not part of 14.02. Suppose you spend $Y$ evenly over a year, keep the rest in bonds, and make $n$ trips to the bank, each costing $c$ in time and fees (here $c$ is a trip cost, not a consumption parameter, and $i$ is written as a decimal fraction, $0.03$ for 3 percent). Each trip withdraws $Y/n$, which you spend down to zero, so your average money holding is $Y/(2n)$, and it costs you $i\,Y/(2n)$ in forgone interest. Total cost is $nc + iY/(2n)$. Setting the derivative with respect to $n$ to zero gives $c - iY/(2n^2) = 0$, so $n^\ast = \sqrt{iY/(2c)}$ and average money holdings are $M^d = Y/(2n^\ast) = \sqrt{cY/(2i)}$.
>
> With $Y = 60{,}000$, $c = 2$ and $i = 0.03$: $n^\ast = \sqrt{0.03 \cdot 60{,}000/4} = \sqrt{450} \approx 21.2$ trips a year, and $M^d = \sqrt{2 \cdot 60{,}000/0.06} = \sqrt{2{,}000{,}000} \approx 1414$. Money demand rises with $Y$ and falls with $i$, as the course assumes, though not linearly: doubling $i$ divides it by $\sqrt{2}$. The linear $f_1 Y - f_2 i$ is best read as an approximation of such a curve around the current situation.

## 8.5 Financial-market equilibrium and the LM curve

### Money supply

Money is supplied by the central bank. For the time being the notes assume it is a fixed quantity $M$, chosen by the central bank and exogenous to the model. (How the central bank actually controls money, through banks and reserves, is the business of Chapter 15. Problem Set 2 writes money supply and demand in real terms, $M/P$; with $P = 1$ this changes nothing.)

### One equilibrium condition is enough

Financial-market equilibrium requires that the demand for money equal the quantity the central bank has put in the economy:

$$
M^d = M, \qquad\text{that is}\qquad f_1 Y - f_2 i = M .
$$

What about bonds? The notes' argument is short: once we know $M$, given $W$, we know $B = W - M$. Let us spell it out. The economy's financial wealth $W$ consists of the money that exists and the bonds that exist, $W = M + B$, so the bonds available to be held are $B = W - M$. Bond demand is $B^d = W - M^d$. Subtracting,

$$
B^d - B = (W - M^d) - (W - M) = M - M^d .
$$

So the excess demand for bonds always equals the excess supply of money. If the money market clears ($M^d = M$), the right-hand side is zero and the bond market clears too. Writing a second equilibrium condition for bonds would add no information. This is why the model has *one* financial equation.

### How the market gets there

Suppose that at the current interest rate people want less money than exists: $M^d < M$. Then by the identity above, $B^d > B$: they want more bonds than exist. They try to buy bonds with their surplus money. Bond prices are bid up, which means the interest rate falls (Section 8.2). As $i$ falls, money becomes less costly to hold and $M^d$ rises, until $M^d = M$. If $M^d > M$, the opposite happens: people sell bonds to get money, bond prices fall, $i$ rises, $M^d$ falls. Because financial prices adjust very quickly, we treat the financial market as always in equilibrium.

### The interest rate for given income

For any given level of income $Y$ and money supply $M$, the equilibrium condition determines the interest rate. The notes say exactly this: the equation "determines the interest rate $i$ for any given level of $Y$ and $M$". Solving $f_1 Y - f_2 i = M$ for $i$:

$$
f_2 i = f_1 Y - M \quad\Longrightarrow\quad i = \frac{f_1 Y - M}{f_2} .
$$

Each step is legal because $f_2 > 0$, so we may divide by it.

> **Worked example 8.3: the money market at work**
>
> With $M^d = 0.5Y - 50i$ and money supply $M = 600$:
>
> At $Y = 1600$: $i = (0.5 \cdot 1600 - 600)/50 = 200/50 = 4$ percent.
>
> At $Y = 1800$: $i = (900 - 600)/50 = 6$ percent. Higher income raises money demand; with the money supply unchanged, the interest rate must rise until people are content to hold the same 600.
>
> At $Y = 1600$ with $M = 700$: $i = (800 - 700)/50 = 2$ percent. More money must be absorbed, so the interest rate must fall until people want to hold it.
>
> Check the first case: $M^d = 800 - 50 \cdot 4 = 600 = M$.

The figure shows these three situations in the money-market diagram: money on the horizontal axis, the interest rate on the vertical axis, a downward-sloping demand curve for each income level, and a vertical supply line at $M$, vertical because the central bank fixes the quantity whatever the interest rate. Notice the two separate movements: a rise in income shifts the *demand* curve right and raises $i$ along a fixed supply line; a rise in the money supply shifts the *supply* line right and lowers $i$ along a fixed demand curve.

<!-- visual:f8-1 -->

### The LM curve

Now read the equation $i = (f_1 Y - M)/f_2$ differently: as a curve in the plane with output $Y$ on the horizontal axis and the interest rate $i$ on the vertical axis. Every point on it is a pair $(Y, i)$ at which the financial market is in equilibrium. This is the **LM curve**, which the notes write as $i = i(Y)$:

$$
\text{LM:}\qquad i = \frac{f_1}{f_2}\,Y - \frac{M}{f_2} .
$$

Its properties follow straight from the formula.

- **Slope.** $di/dY = f_1/f_2 > 0$: the LM curve slopes upward. Higher income raises money demand; with $M$ fixed, the interest rate must rise to choke the extra demand back off. The slope is steep when $f_1$ is large (money demand reacts strongly to income) or $f_2$ is small (money demand hardly reacts to the interest rate, so a big rise in $i$ is needed).
- **Position.** A rise in $M$ lowers the intercept $-M/f_2$: the LM curve shifts *down* (equivalently, to the right). At every income level a lower interest rate is needed to make people hold the extra money. A fall in $M$ shifts it up.
- **What does not shift it.** Fiscal policy ($G$, $T$) and confidence ($c_0$, $\bar I$) do not appear in the LM equation. They will move the economy *along* the LM curve, not shift it.

With the numbers of Worked example 8.3 the LM curve is $i = 0.01Y - 12$: it passes through $(1600, 4)$ and $(1800, 6)$, and with $M = 700$ it becomes $i = 0.01Y - 14$, a parallel line 2 points lower.

<!-- visual:f8-2 -->

> **Warning: the LM curve is an equilibrium locus, not a behaviour**
>
> The LM curve does not say that "when income rises, the central bank raises interest rates". The central bank here does nothing: it holds $M$ fixed. The interest rate rises because *the market* needs a higher rate to make people hold an unchanged quantity of money when they would like more. Modern central banks usually announce an interest rate instead of a money quantity; we discuss what that does to the model in Section 8.10.

## 8.6 Investment and the interest rate

### Closing the model: how the interest rate reaches the goods market

The financial market now determines an interest rate. How does that rate affect production? The notes focus on one channel only: **investment**. Firms that buy new machines or build new plants usually borrow the money, so the interest rate is the cost of the funds they need. Even a firm that uses its own cash faces that cost as an opportunity cost: it could have lent the cash out at $i$ instead. A higher interest rate makes fewer projects worth doing, so investment falls.

The notes add a second determinant: the level of demand, $Y$. A firm whose sales are booming needs more capacity and has more internal funds; a firm whose sales are slumping has idle machines and no reason to buy new ones. So investment rises with output.

The notes' linear specification is

$$
I = I(i, Y) = d_1 Y - d_2 i, \qquad d_1 > 0,\; d_2 > 0 .
$$

Here $d_1$ is the extra investment per unit of extra output, and $d_2$ is the investment lost per percentage point of interest. The same notes still list $I$ among the exogenous variables of Model 2, which only makes sense if investment also has a part that depends on neither $Y$ nor $i$: business confidence, technology, expectations of the future. We make that part explicit, as Problem Set 2 does with its constant term, and write

$$
I = \bar I + d_1 Y - d_2 i ,
$$

where $\bar I$ is **autonomous investment**. A wave of optimism among firms raises $\bar I$; a collapse of confidence lowers it. (Problem Set 2 writes the same function as $I = b_0 + b_1 Y - b_2 i$, so $b_0 = \bar I$, $b_1 = d_1$, $b_2 = d_2$; Chapter 7 already met it in that form.)

### Goods-market equilibrium at a given interest rate

Combine the investment function with the rest of Model 1: $C = c_0 + c_1(Y - T)$, exogenous $G$ and $T$, and the equilibrium condition $Y = Z = C + I + G$:

$$
Y = c_0 + c_1(Y - T) + \bar I + d_1 Y - d_2 i + G .
$$

Collect the $Y$ terms on the left. Subtract $c_1 Y$ and $d_1 Y$ from both sides:

$$
Y - c_1 Y - d_1 Y = c_0 - c_1 T + \bar I + G - d_2 i ,
$$

$$
(1 - c_1 - d_1)\,Y = c_0 - c_1 T + \bar I + G - d_2 i .
$$

To keep the notation light, define **autonomous spending**

$$
A = c_0 - c_1 T + \bar I + G ,
$$

the part of demand that depends on neither $Y$ nor $i$. If $c_1 + d_1 < 1$ we may divide by the positive number $1 - c_1 - d_1$:

$$
Y = \frac{1}{1 - c_1 - d_1}\,\big(A - d_2 i\big) .
$$

We write $k = 1/(1 - c_1 - d_1)$ for the factor in front. The assumption $c_1 + d_1 < 1$ is essential: it says that one extra unit of income raises spending (on consumption plus investment) by less than one unit. If it failed, each round of extra spending would generate at least as much as itself, so the rounds would never shrink and the multiplier story would break down: for $c_1 + d_1 = 1$ there is no equilibrium at a given interest rate (or a continuum of them), and for $c_1 + d_1 > 1$ the formula below would give a negative multiplier, which is an algebraic artefact rather than an economy that settles down. The course's exam questions state this assumption explicitly ("$b_1 + c_1 < 1$").

### The multiplier when the interest rate is fixed

Suppose the interest rate does not move: perhaps the financial market is ignored, or the central bank pins the rate down. Then a change in $G$ changes $A$ one for one and

$$
\frac{dY}{dG}\bigg|_{i\ \text{fixed}} = \frac{1}{1 - c_1 - d_1} = k .
$$

This is Problem Set 2, part b. The solutions compare it with the Model 1 multiplier $1/(1 - c_1)$ and observe that it is bigger: because investment rises with output, every round of extra income now induces extra investment as well as extra consumption, an additional multiplier effect. Since $d_1 > 0$, the denominator $1 - c_1 - d_1$ is smaller than $1 - c_1$, so the fraction is larger.

> **Worked example 8.4: the fixed-interest-rate multiplier**
>
> Our baseline economy, used for the rest of the chapter, has $c_0 = 200$, $c_1 = 0.6$, $T = 300$, $G = 400$, $\bar I = 80$, $d_1 = 0.15$ and $d_2 = 25$ (billions; $i$ in percent).
>
> Autonomous spending: $A = 200 - 0.6 \cdot 300 + 80 + 400 = 200 - 180 + 480 = 500$.
>
> Multiplier at a fixed interest rate: $k = 1/(1 - 0.6 - 0.15) = 1/0.25 = 4$. Compare the Model 1 multiplier $1/(1 - 0.6) = 2.5$.
>
> If the interest rate is fixed at $i = 4$: $Y = 4(500 - 25 \cdot 4) = 4 \cdot 400 = 1600$. A rise of 50 in $G$ would raise output by $4 \cdot 50 = 200$, to 1800, provided the interest rate really stayed at 4. Section 8.10 shows that, with a fixed money supply, it does not.

## 8.7 The IS curve

### From the goods market to a curve

The equation $Y = k(A - d_2 i)$ says: *for each interest rate, here is the level of output at which the goods market is in equilibrium.* Plotted in the plane with $Y$ horizontally and $i$ vertically, it is the **IS curve**, written in the notes as $Y = Y(i)$:

$$
\text{IS:}\qquad Y = \frac{A - d_2 i}{1 - c_1 - d_1} .
$$

It is often convenient to solve it for $i$, so that both curves have $i$ on the left:

$$
\text{IS:}\qquad i = \frac{A}{d_2} - \frac{1 - c_1 - d_1}{d_2}\,Y .
$$

(From $Y(1 - c_1 - d_1) = A - d_2 i$ move $d_2 i$ to the left and $Y(1 - c_1 - d_1)$ to the right, then divide by $d_2 > 0$.)

### Why the IS curve slopes down

Follow a rise in the interest rate step by step. A higher $i$ lowers investment by $d_2$ per point. Lower investment lowers demand $Z$. Lower demand lowers production, which lowers income, which lowers consumption and (through $d_1$) investment again: the multiplier $k$ amplifies the first fall. So a higher interest rate goes with lower equilibrium output. In numbers: $dY/di = -k\,d_2$ along the IS curve, which is negative.

The figure builds the IS curve from Chapter 7's Keynesian cross. In the left panel, each interest rate gives a demand line $Z = (A - d_2 i) + (c_1 + d_1)Y$: a higher interest rate lowers its intercept, so the line crosses the 45-degree line further to the left. In the right panel, each crossing becomes one point of the IS curve. Read the panels together: three interest rates, three demand lines, three equilibrium outputs, three points on one downward-sloping line.

<!-- visual:f8-3 -->

> **Worked example 8.5: the baseline IS curve**
>
> With $A = 500$, $k = 4$, $d_2 = 25$, the IS curve is $Y = 4(500 - 25i) = 2000 - 100i$, equivalently $i = 20 - 0.01Y$.
>
> At $i = 2$: demand is $Z = 450 + 0.75Y$, and $Y = 0.75Y + 450$ gives $Y = 450/0.25 = 1800$.
>
> At $i = 4$: $Z = 400 + 0.75Y$ and $Y = 1600$.
>
> At $i = 6$: $Z = 350 + 0.75Y$ and $Y = 1400$.
>
> Each extra percentage point of interest lowers investment directly by $25$ and output by $4 \cdot 25 = 100$.

### Why "IS"

At any point on the IS curve the goods market is in equilibrium, and Chapter 7 showed that goods-market equilibrium is the same as investment equals saving: $I = S_{\text{Pr}} + (T - G)$, where $S_{\text{Pr}} = Y - T - C$ is private saving. Check it at $(Y, i) = (1600, 4)$: consumption is $C = 200 + 0.6(1600 - 300) = 980$, so private saving is $1600 - 300 - 980 = 320$ and public saving is $300 - 400 = -100$. Total saving is $220$. Investment is $I = 80 + 0.15 \cdot 1600 - 25 \cdot 4 = 80 + 240 - 100 = 220$. Investment equals saving, hence the name.

### What shifts the IS curve, and what tilts it

The IS curve is $Y = k(A - d_2 i)$. Anything in $A$ shifts it horizontally, by $k$ times the change in $A$, at every interest rate:

- a rise in $G$ or $\bar I$ or $c_0$ shifts it right by $k$ times the rise;
- a rise in $T$ shifts it left by $k c_1$ times the rise (taxes affect demand only through disposable income).

Parameter changes tilt it. If investment becomes more sensitive to the interest rate ($d_2$ rises), the IS curve becomes flatter in the $(Y, i)$ plane: a given change in $i$ now moves output more. If $c_1$ or $d_1$ rises, $k$ rises, and both the shift caused by a given change in $A$ and the response of $Y$ to $i$ grow. Monetary policy, $M$, does not appear: changes in $M$ move the economy *along* the IS curve.

## 8.8 The IS-LM model: structure and equilibrium

### Variables and equations

The notes summarise Model 2 as follows.

| | Model 1 | Model 2 (IS-LM) |
|---|---|---|
| Exogenous variables | $T$, $\bar I$, $G$ | $T$, $\bar I$, $G$, $M$ |
| Endogenous variables | $Y$ | $Y$, $i$ |
| Equilibrium conditions | goods market $Y = Z$ | goods market $Y = Z$ and financial market $M^d = M$ |
| Curves | Keynesian cross | IS: $Y = Y(i)$; LM: $i = i(Y)$ |

The parameters $c_0$, $c_1$, $d_1$, $d_2$, $f_1$, $f_2$ are also given from outside; shifts in $c_0$ and $\bar I$ represent changes in the confidence of consumers and firms. With two equations and two endogenous variables the model can be solved. Once $Y$ and $i$ are known, $C$, $I$, money demand and bond demand all follow.

What can move this economy away from an equilibrium? The notes list two kinds of disturbance:

- **policy**: shifts in $T$, $G$ (fiscal policy) and $M$ (monetary policy);
- **shocks**: shifts in the confidence of firms or consumers, that is, shifts in $\bar I$ or $c_0$.

### Why the two markets must be solved together

The goods market alone cannot give output, because output depends on the interest rate through investment. The financial market alone cannot give the interest rate, because the interest rate depends on output through money demand. The IS curve is the goods market's answer to "what is $Y$ if you tell me $i$?" and the LM curve is the financial market's answer to "what is $i$ if you tell me $Y$?" Only at the crossing point do the two answers agree.

### Solving the model

Substitute the LM curve $i = (f_1 Y - M)/f_2$ into the IS relation $(1 - c_1 - d_1)Y = A - d_2 i$:

$$
(1 - c_1 - d_1)\,Y = A - \frac{d_2}{f_2}\big(f_1 Y - M\big) = A - \frac{d_2 f_1}{f_2}\,Y + \frac{d_2}{f_2}\,M .
$$

Move the $Y$ term to the left:

$$
\Big[(1 - c_1 - d_1) + \frac{d_2 f_1}{f_2}\Big]\,Y = A + \frac{d_2}{f_2}\,M .
$$

Call the bracket

$$
D = (1 - c_1 - d_1) + \frac{d_2 f_1}{f_2} .
$$

It is positive whenever $c_1 + d_1 < 1$, because then both of its terms are positive. Divide by it:

$$
Y^\ast = \frac{A + (d_2/f_2)\,M}{D} = \frac{A + (d_2/f_2)\,M}{(1 - c_1 - d_1) + d_2 f_1/f_2} .
$$

The interest rate follows from the LM curve. Substituting and simplifying (multiply numerator and denominator by $f_2$ and cancel; Exercise 15 asks you to do it):

$$
i^\ast = \frac{f_1 Y^\ast - M}{f_2} = \frac{f_1 A - (1 - c_1 - d_1)\,M}{f_1 d_2 + f_2\,(1 - c_1 - d_1)} .
$$

The star marks equilibrium values. These two formulas are the whole model's answer: output rises with autonomous spending $A$ and with money $M$; the interest rate rises with $A$ and falls with $M$.

> **Worked example 8.6: the baseline equilibrium**
>
> Money demand is $M^d = 0.5Y - 50i$ ($f_1 = 0.5$, $f_2 = 50$) and money supply is $M = 600$. With Worked examples 8.3 to 8.5:
>
> IS: $i = 20 - 0.01Y$. LM: $i = 0.01Y - 12$.
>
> Setting them equal: $20 - 0.01Y = 0.01Y - 12$, so $0.02Y = 32$ and $Y^\ast = 1600$. Then $i^\ast = 0.01 \cdot 1600 - 12 = 4$.
>
> By the formulas: $D = 0.25 + 25 \cdot 0.5/50 = 0.25 + 0.25 = 0.5$ and $Y^\ast = (500 + 0.5 \cdot 600)/0.5 = 800/0.5 = 1600$; $i^\ast = (0.5 \cdot 500 - 0.25 \cdot 600)/(0.5 \cdot 25 + 50 \cdot 0.25) = (250 - 150)/25 = 4$.
>
> The rest of the economy: $C = 980$, $I = 220$, $G = 400$, with $C + I + G = 1600$. Money demand is $800 - 200 = 600 = M$. If financial wealth is $W = 2000$, bond holdings are $1400$.

The interactive below is the model itself. The IS line comes from the goods market and the LM line from the money market; their crossing is the equilibrium. Before using the sliders, predict: which curve moves when you raise $G$? Which when you raise $M$? Which variable, $Y$ or $i$, moves in the same direction under both policies, and which moves in opposite directions?

<!-- visual:i8-1 -->

## 8.9 Policy multipliers in the IS-LM model

### Differentiating the equilibrium

A **multiplier** is the change in equilibrium output per unit change in an exogenous variable, with everything else held fixed. In a linear model we can get all of them at once by writing the two equations in changes. Use $\Delta$ for "change in". The IS relation $(1 - c_1 - d_1)Y = c_0 - c_1 T + \bar I + G - d_2 i$ is linear, so its changes satisfy

$$
(1 - c_1 - d_1)\,\Delta Y = \Delta c_0 - c_1\,\Delta T + \Delta \bar I + \Delta G - d_2\,\Delta i .
$$

The LM relation $f_1 Y - f_2 i = M$ gives

$$
f_1\,\Delta Y - f_2\,\Delta i = \Delta M \quad\Longrightarrow\quad \Delta i = \frac{f_1\,\Delta Y - \Delta M}{f_2} .
$$

Substituting the second into the first and collecting $\Delta Y$ exactly as in Section 8.8:

$$
D\,\Delta Y = \Delta c_0 - c_1\,\Delta T + \Delta \bar I + \Delta G + \frac{d_2}{f_2}\,\Delta M, \qquad D = (1 - c_1 - d_1) + \frac{d_2 f_1}{f_2} .
$$

Reading off the coefficient of each change gives the multipliers.

### The three policy multipliers

$$
\frac{dY}{dG} = \frac{1}{(1 - c_1 - d_1) + d_2 \dfrac{f_1}{f_2}} > 0,
\qquad
\frac{dY}{dT} = \frac{-c_1}{(1 - c_1 - d_1) + d_2 \dfrac{f_1}{f_2}} < 0,
$$

$$
\frac{dY}{dM} = \frac{d_2/f_2}{(1 - c_1 - d_1) + d_2 \dfrac{f_1}{f_2}} = \frac{1}{(1 - c_1 - d_1)\dfrac{f_2}{d_2} + f_1} > 0 .
$$

These are the formulas on the last page of the notes' IS-LM section. The second form of $dY/dM$ is the notes' version: divide numerator and denominator of the first form by $d_2/f_2$, which is legal because $d_2/f_2 > 0$. All of these assume the equilibrium interest rate stays positive; at the zero lower bound of Section 8.12 the LM relation changes and so do the multipliers. Multipliers for confidence shocks are the same as for $G$: $dY/dc_0 = dY/d\bar I = dY/dG$, since all three enter only through $A$.

The interest-rate responses follow from $\Delta i = (f_1\Delta Y - \Delta M)/f_2$:

$$
\frac{di}{dG} = \frac{f_1}{f_2}\,\frac{dY}{dG} > 0, \qquad
\frac{di}{dM} = \frac{1}{f_2}\Big(f_1\frac{dY}{dM} - 1\Big) = -\frac{1 - c_1 - d_1}{f_2\,D} < 0 .
$$

For the last equality: $f_1\,dY/dM - 1 = (f_1 d_2/f_2 - D)/D = -(1 - c_1 - d_1)/D$.

> **Key idea: signs to remember**
>
> Fiscal expansion (higher $G$ or lower $T$) shifts IS right: $Y$ up, $i$ up. Monetary expansion (higher $M$) shifts LM down: $Y$ up, $i$ down. Both raise output; they move the interest rate in opposite directions, and therefore they have opposite effects on the interest-sensitive part of investment.

### Numbers for the baseline

With $c_1 = 0.6$, $d_1 = 0.15$, $d_2 = 25$, $f_1 = 0.5$, $f_2 = 50$ we found $D = 0.5$. So

- $dY/dG = 1/0.5 = 2$ and $di/dG = 0.01 \cdot 2 = 0.02$ points per billion;
- $dY/dT = -0.6/0.5 = -1.2$;
- $dY/dM = 0.5/0.5 = 1$, or in the notes' form $1/(0.25 \cdot 50/25 + 0.5) = 1/(0.5 + 0.5) = 1$; and $di/dM = -0.25/(50 \cdot 0.5) = -0.01$ points per billion.

> **Worked example 8.7: a fiscal expansion**
>
> The government raises spending by $\Delta G = 50$ with taxes and money unchanged.
>
> Output: $\Delta Y = 2 \cdot 50 = 100$, so $Y$ goes from 1600 to 1700. Interest rate: $\Delta i = 0.02 \cdot 50 = 1$, from 4 to 5 percent.
>
> Check on the curves. The new IS curve is $Y = 4(550 - 25i) = 2200 - 100i$. At $Y = 1700$ it gives $i = (2200 - 1700)/100 = 5$, and the unchanged LM curve gives $i = 0.01 \cdot 1700 - 12 = 5$. Both agree.
>
> Components: $\Delta C = c_1 \Delta Y = 0.6 \cdot 100 = 60$; $\Delta I = d_1 \Delta Y - d_2 \Delta i = 15 - 25 = -10$; $\Delta G = 50$. Sum: $60 - 10 + 50 = 100 = \Delta Y$.
>
> Investment *falls*, from 220 to 210, even though output rose. The extra sales would raise it by 15, but the higher interest rate cuts it by 25.

> **Worked example 8.8: a monetary expansion**
>
> The central bank raises the money supply by $\Delta M = 100$, from 600 to 700, with fiscal policy unchanged.
>
> Output: $\Delta Y = 1 \cdot 100 = 100$, to 1700. Interest rate: $\Delta i = -0.01 \cdot 100 = -1$, to 3 percent.
>
> Check on the curves. The new LM curve is $i = 0.01Y - 14$; at $Y = 1700$ it gives $i = 3$, and the IS curve gives $i = 20 - 17 = 3$.
>
> Components: $\Delta C = 60$ and $\Delta I = 0.15 \cdot 100 - 25 \cdot (-1) = 15 + 25 = 40$; $\Delta G = 0$. Sum: 100.
>
> Same output gain as the fiscal expansion of Worked example 8.7, but here investment rises from 220 to 260. The composition of output differs, which matters for the future (Chapter 17 links investment to growth).

> **Worked example 8.9: a tax cut**
>
> Taxes fall by $\Delta T = -50$. Output: $\Delta Y = -1.2 \cdot (-50) = 60$. Interest rate: $\Delta i = 0.01 \cdot 60 = 0.6$ points. The tax cut raises output by less than the same-sized spending increase (60 against 100), for the reason Chapter 7 gave: households spend only the fraction $c_1 = 0.6$ of the tax cut in the first round, while the government spends every unit of $\Delta G$.

## 8.10 Crowding out

### Three multipliers for the same spending increase

We now have three answers to the question "how much does output rise per unit of extra government spending?", one for each version of the model. For the baseline parameters:

| Model | What is held fixed | Multiplier formula | Baseline value |
|---|---|---|---|
| Model 1 (Chapter 7) | investment $I$ | $\dfrac{1}{1 - c_1}$ | 2.5 |
| Goods market, fixed interest rate | interest rate $i$ | $\dfrac{1}{1 - c_1 - d_1}$ | 4 |
| IS-LM | money supply $M$ | $\dfrac{1}{(1 - c_1 - d_1) + d_2 f_1/f_2}$ | 2 |

Problem Set 2 walks through exactly this sequence (parts a, b and c) and asks whether the last multiplier is bigger or smaller than the second, with intuition. The answer is always smaller:

> **Proposition 8.1 (crowding out)**
>
> If $c_1 + d_1 < 1$ and $d_2$, $f_1$, $f_2$ are positive, the government-spending multiplier in the IS-LM model is strictly smaller than the multiplier at a fixed interest rate: $\dfrac{1}{(1 - c_1 - d_1) + d_2 f_1/f_2} < \dfrac{1}{1 - c_1 - d_1}$.

**Proof.** The two fractions have numerator 1 and positive denominators. The IS-LM denominator equals the fixed-rate denominator plus $d_2 f_1/f_2$, which is a product and quotient of positive numbers and so positive. A fraction with numerator 1 and a larger positive denominator is smaller. ∎

The economics behind the inequality is what the Problem Set 2 solutions call crowding out: part of the increase in government spending crowds out investment because of higher interest rates. Spelled out as a chain:

1. Higher $G$ raises demand and output, as in Model 1.
2. Higher output raises the demand for money by $f_1$ per unit.
3. The central bank holds $M$ fixed, so the interest rate must rise to bring money demand back to $M$.
4. The higher interest rate lowers investment by $d_2$ per point, and the multiplier amplifies that fall.

**Crowding out** is the reduction in private spending, here investment, caused by the rise in the interest rate that a fiscal expansion produces.

### Measuring how much is crowded out

Along the IS curve $Y = k(A - d_2 i)$, so in changes

$$
\Delta Y = k\,\Delta G - k\,d_2\,\Delta i .
$$

The first term is what output would have done at a fixed interest rate. The second term is the output lost because the interest rate rose. For the baseline fiscal expansion of Worked example 8.7, $\Delta G = 50$ and $\Delta i = 1$:

$$
\Delta Y = 4 \cdot 50 - 4 \cdot 25 \cdot 1 = 200 - 100 = 100 .
$$

Half of the fixed-rate expansion is crowded out. In general the crowded-out share is

$$
\frac{k\,\Delta G - \Delta Y}{k\,\Delta G} = 1 - \frac{1 - c_1 - d_1}{D} = \frac{d_2 f_1/f_2}{(1 - c_1 - d_1) + d_2 f_1/f_2},
$$

which for the baseline is $0.25/0.5 = 50$ percent.

The figure shows the decomposition. The IS curve shifts right by $k\,\Delta G = 200$ at every interest rate. If the interest rate stayed at 4, the economy would move horizontally from E to F. Instead it moves up along the LM curve to E': the interest rate rises to 5 and output only reaches 1700. The horizontal distance from E' to F is the crowded-out output.

<!-- visual:f8-4 -->

### Is the IS-LM multiplier smaller than Model 1's?

Not necessarily. Compared with Model 1, the IS-LM model adds two forces that pull in opposite directions: investment rises with output (the $d_1$ term, which enlarges the multiplier) and investment falls with the interest rate that rising output pushes up (the $d_2 f_1/f_2$ term, which shrinks it). The IS-LM denominator is $(1 - c_1) - d_1 + d_2 f_1/f_2$, so

$$
\frac{dY}{dG}\bigg|_{\text{IS-LM}} > \frac{1}{1 - c_1} \quad\Longleftrightarrow\quad d_1 > \frac{d_2 f_1}{f_2} .
$$

In the baseline $d_1 = 0.15 < 0.25 = d_2 f_1/f_2$, so the crowding-out force wins and 2 is below 2.5. Exercise 16 asks you to prove the equivalence.

### Limiting cases: the slopes decide

The multipliers depend on the slopes of the two curves. Letting a parameter go to an extreme shows why.

- **Vertical LM** ($f_2 \to 0$, money demand insensitive to the interest rate). Then $d_2 f_1/f_2 \to \infty$, so $dY/dG \to 0$: crowding out is complete. Output is pinned by $Y = M/f_1$, since money demand $f_1 Y$ must equal $M$ whatever $i$ is. Monetary policy is then very powerful: $dY/dM \to 1/f_1$.
- **Horizontal LM** ($f_2 \to \infty$, money demand extremely sensitive to the interest rate). Then $d_2 f_1/f_2 \to 0$ and $dY/dG \to 1/(1 - c_1 - d_1)$: no crowding out. But $dY/dM \to 0$: the extra money is absorbed with almost no fall in $i$. Section 8.12 shows this is what happens at the zero lower bound.
- **Investment insensitive to the interest rate** ($d_2 \to 0$). The IS curve becomes vertical. Fiscal policy has its full fixed-rate effect, and monetary policy cannot affect output at all, because a lower interest rate stimulates nothing.

> **Key idea: monetary accommodation turns IS-LM into the fixed-rate model**
>
> If the central bank raises $M$ by just enough to keep the interest rate unchanged, there is no crowding out, and the spending multiplier is the fixed-rate multiplier $1/(1 - c_1 - d_1)$. Keeping $i$ fixed requires $\Delta M = f_1\,\Delta Y$. In the baseline, $\Delta G = 50$ with accommodation gives $\Delta Y = 200$ and needs $\Delta M = 0.5 \cdot 200 = 100$. Check with the multipliers: $2 \cdot 50 + 1 \cdot 100 = 200$.

This answers the question of Section 8.1. Romer's multipliers assumed that "monetary policy would remain loose": that interest rates would not rise as the stimulus raised output. Without that assumption the IS-LM model predicts crowding out and a smaller multiplier; with it, the multiplier is the larger fixed-rate one. (In 2009 American short-term interest rates were already close to zero, which, as Section 8.12 shows, makes the assumption especially natural.)

The same logic describes how most central banks operate today. They announce a target for a short-term interest rate and supply whatever money is demanded at that rate. In the IS-LM diagram that makes the LM curve horizontal at the target rate. A spending increase then raises output by the fixed-rate multiplier unless the central bank decides to raise its target. The course's Model 2 keeps $M$ as the policy variable; the horizontal-LM reading is a standard reinterpretation, not something the 2014 notes derive.

The interactive lets you vary the slope parameters and watch both multipliers. Try to make fiscal policy powerful and monetary policy weak, then the reverse; notice that a single parameter does both at once.

<!-- visual:i8-2 -->

## 8.11 Comparative statics and the policy mix

**Comparative statics** compares two equilibria, before and after a change in one exogenous variable, without describing the path between them. The notes' list for Model 1 was: shifts in policy ($G$, $T$ or both) and shifts in confidence ($c_0$ for consumers, $\bar I$ for firms). Model 2 adds monetary policy, and the interest rate now responds too.

### Confidence shocks

A fall in business confidence that lowers autonomous investment by $\Delta \bar I = -40$ shifts the IS curve left by $4 \cdot 40 = 160$. The new equilibrium has

$$
\Delta Y = 2 \cdot (-40) = -80, \qquad \Delta i = 0.01 \cdot (-80) = -0.8 .
$$

Output falls by less than in a fixed-rate world ($-160$), because the falling interest rate cushions the fall: it is the mirror image of crowding out. Investment changes by $\Delta I = -40 + 0.15 \cdot (-80) - 25 \cdot (-0.8) = -40 - 12 + 20 = -32$. The fall in money demand that comes with lower income lowers the interest rate, and that "crowds in" 20 of investment.

### A change in the slope of investment: an exam example

The 2014 Exam 1 (question 3) models a drop in business confidence differently: as an *increase* in $d_2$, so that investment becomes more sensitive to the interest rate, and asks for fiscal and monetary responses. Its money demand is also unusual: money demand equals consumption, not output. We redo it with our own numbers.

> **Worked example 8.10: offsetting a confidence shock with fiscal or monetary policy (adapted from Exam 1, question 3)**
>
> Let $C = c_0 + c_1(Y - T) - c_2 i$ (consumption falls with the interest rate), $I = b_0 + b_1 Y - b_2 i$, and money demand $M^d = C$, with $P = 1$. Take $c_0 = 100$, $c_1 = 0.5$, $c_2 = 10$, $b_0 = 150$, $b_1 = 0.2$, $b_2 = 20$, $G = 300$, $T = 200$, $M = 570$.
>
> IS: $Y = 100 + 0.5(Y - 200) - 10i + 150 + 0.2Y - 20i + 300$, so $0.3Y = 450 - 30i$ and $Y = 1500 - 100i$.
>
> LM: $100 + 0.5(Y - 200) - 10i = 570$, so $0.5Y - 10i = 570$ and $Y = 1140 + 20i$.
>
> Equilibrium: $1500 - 100i = 1140 + 20i$ gives $120i = 360$, so $i_0 = 3$ and $Y_0 = 1200$. Then $C = 100 + 500 - 30 = 570$ (equal to $M$, as the LM condition requires) and $I = 150 + 240 - 60 = 330$; $C + I + G = 1200$.
>
> **The shock.** $b_2$ rises from 20 to 50. The IS curve becomes $0.3Y = 450 - 60i$, that is $Y = 1500 - 200i$: same output at $i = 0$, but output falls twice as fast with $i$. In the $(Y, i)$ diagram the curve rotates downward around its point on the horizontal axis, with a less negative slope (in $i = 7.5 - 0.005Y$ form, compared with $i = 15 - 0.01Y$ before). With no policy response, $1500 - 200i = 1140 + 20i$ gives $i = 360/220 = 18/11 \approx 1.64$ and $Y = 1140 + 20 \cdot 18/11 = 12900/11 \approx 1172.7$.
>
> **Fiscal response.** To restore $(Y_0, i_0) = (1200, 3)$, the IS curve must pass through that point again. The extra $\Delta b_2 = 30$ removes $30 \cdot 3 = 90$ of investment at $i = 3$, so $G$ must rise by $\Delta G = (b_2' - b_2)\,i_0 = 90$. Check: $0.3Y = 540 - 60 \cdot 3 = 360$, so $Y = 1200$. The LM curve is untouched and the interest rate stays at 3.
>
> **Monetary response.** Now keep $G = 300$ and choose $M$ to restore $Y_0 = 1200$. On the new IS curve, $1200 = 1500 - 200i'$ gives $i' = 1.5$. On the LM curve, $M' = 0.5 \cdot 1200 - 10 \cdot 1.5 = 585$, so $\Delta M = 15$. The exam solution's formula agrees: $\Delta M = \frac{c_2}{c_2 + b_2'}(b_2' - b_2)\,i_0 = \frac{10}{60} \cdot 90 = 15$.
>
> **Composition.** Under the fiscal response, $i = 3$ and $I = 150 + 240 - 50 \cdot 3 = 240$. Under the monetary response, $i = 1.5$, $I = 150 + 240 - 75 = 315$ and $C = 100 + 500 - 15 = 585$. Output is 1200 in both cases ($570 + 240 + 390$ and $585 + 315 + 300$), but the monetary response gives more investment and a lower interest rate, the fiscal one a higher interest rate and more public spending. That is the exam's conclusion. Investment falls from 330 in both cases, because the shock itself makes every unit of interest rate more costly to firms.

### The policy mix

Fiscal and monetary policy each move $Y$ and $i$. Using both, a government and central bank can choose output and the interest rate separately: two instruments for two targets. A combination of the two is called a **policy mix**. The most common use is to change the *composition* of output while keeping its level.

> **Worked example 8.11: fiscal consolidation with monetary offset**
>
> In the baseline economy the government wants to cut spending by 50 without lowering output. What must the central bank do?
>
> Output: $\Delta Y = 2\,\Delta G + 1\,\Delta M = 2(-50) + \Delta M$. For $\Delta Y = 0$ we need $\Delta M = 100$.
>
> Interest rate: $\Delta i = (f_1 \Delta Y - \Delta M)/f_2 = (0 - 100)/50 = -2$, so $i$ falls from 4 to 2.
>
> Components: $\Delta C = 0.6 \cdot 0 = 0$ and $\Delta I = 0.15 \cdot 0 - 25 \cdot (-2) = 50$. Investment rises from 220 to 270 and exactly replaces the 50 of public spending: $980 + 270 + 350 = 1600$. Check the LM condition: $0.5 \cdot 1600 - 50 \cdot 2 = 700 = M$.

Exercise 9 asks for the opposite trick: raising output while keeping investment constant.

## 8.12 The zero lower bound and the liquidity trap

### A floor under the interest rate

The linear LM curve $i = (f_1 Y - M)/f_2$ goes below zero when output is low or money is plentiful. That cannot happen with the assets of our model. If bonds paid a negative interest rate, nobody would hold them: cash pays exactly zero and is just as safe, so everyone would sell bonds and hold money instead. The nominal interest rate on bonds cannot fall below zero. This floor is called the **zero lower bound**.

At $i = 0$ money and bonds pay the same, so people are indifferent between them and willing to hold *any* amount of money above what they need for transactions. Money demand stops being the line $f_1 Y - f_2 i$ and becomes flat at $i = 0$. The financial-market equilibrium is then

$$
i = \max\Big(0,\; \frac{f_1 Y - M}{f_2}\Big) .
$$

The LM curve is horizontal at $i = 0$ for all outputs $Y \le M/f_1$, and is the usual upward-sloping line to the right of that point. Raising $M$ moves the kink to the right but cannot lower the flat part. In the language of the previous section, the flat part of LM is the $f_2 \to \infty$ limit, where monetary policy has no effect on output.

> **Warning: a modelling step beyond the linear formula**
>
> The course's linear money demand does not contain the kink: it has to be added. The crisis lecture draws the floor in the IS-LM diagram and calls it the zero lower bound, or "liquidity trap", and the 2014 Exam 2 asks students to argue that monetary policy stops working when the interest rate reaches its lower bound. Our $\max(0, \cdot)$ formula is the simplest way to write that idea. Real economies have several interest rates and some central banks have set policy rates slightly below zero (Denmark from 2012, the euro area from 2014), because holding large amounts of cash has storage and security costs. The bound is therefore "near zero" rather than exactly zero, which does not change the argument.

### The course's sequence of events

The crisis lecture ("The Crisis: Where Are We?") tells the story of 2008–09 in IS-LM terms in four steps. A spending shock shifts IS to the left. Monetary policy responds by shifting LM down. The interest rate hits the zero lower bound. The central bank then buys assets and prints money (quantitative easing), and the slide shows the IS curve shifting back up. We work through the same sequence with numbers.

> **Worked example 8.12: a liquidity trap in the baseline economy**
>
> **The shock.** Consumer confidence collapses: $c_0$ falls by 150, from 200 to 50. Autonomous spending falls from 500 to 350 and the IS curve becomes $Y = 4(350 - 25i) = 1400 - 100i$, or $i = 14 - 0.01Y$.
>
> **No policy response** ($M = 600$, LM: $i = 0.01Y - 12$). Then $14 - 0.01Y = 0.01Y - 12$ gives $Y = 1300$ and $i = 1$. Output has fallen by 300, which is $2 \cdot 150$: the IS-LM multiplier for $c_0$ is the same as for $G$.
>
> **Monetary response.** The central bank raises $M$ to 700. The LM curve becomes $i = 0.01Y - 14$, and $14 - 0.01Y = 0.01Y - 14$ gives $Y = 1400$, $i = 0$. The interest rate has reached the floor. Note $M/f_1 = 700/0.5 = 1400$: the kink of the LM curve is exactly at the new equilibrium.
>
> **More money does nothing.** Suppose the central bank raises $M$ further, to 900. The unconstrained formula would give $i = 0.01Y - 18$ and $Y = 1600$, $i = -2$, which is impossible. The actual equilibrium stays at $Y = 1400$, $i = 0$: on the IS curve at $i = 0$, output is $1400$, and money demand there is $0.5 \cdot 1400 = 700$. The other 200 of money is simply held, idle, at a zero interest rate. Output is still 200 below its pre-shock level.
>
> **Fiscal policy at the floor.** With $M = 900$, raise $G$ by 50. As long as output stays below $M/f_1 = 1800$, the interest rate remains zero, so there is no crowding out and the multiplier is the fixed-rate one, 4. Output becomes $4(400 - 0) = 1600$, back to where it started. The same 50 of spending raised output by only 100 in the normal economy of Worked example 8.7.

The figure shows the three LM curves of the example, each with its horizontal segment at $i = 0$, and the IS curves before and after the shock. Notice where the post-shock IS curve meets the horizontal axis: at $Y = 1400$. No LM curve can bring the economy to the right of that point, because none can push the interest rate below zero.

<!-- visual:f8-5 -->

### Why output can stay low for years

The 2014 Exam 2 extends this logic to the medium run of Chapter 10. After a huge fall in consumption drives the interest rate to near zero, output fails to return to its natural level for years. The exam solution's answer is the liquidity trap: the adjustment that normally brings output back works by lowering the interest rate, and at zero it cannot. Chapter 10 explains the mechanism with the aggregate supply curve; the IS-LM part is exactly Worked example 8.12.

### Quantitative easing in the diagram

The crisis slide draws quantitative easing as a shift of the IS curve, not of the LM curve. The next slide of the same lecture explains why, using the Holmström–Tirole model of Chapter 2. Firms do not borrow at the central bank's rate $i$ but at a higher rate

$$
\rho = i + x ,
$$

where the spread $x$ depends on the capital of banks and the own resources of entrepreneurs, and investment depends on $\rho$. The crisis destroyed bank capital, so $x$ rose and, for a given $i$, investment fell. Quantitative easing raises banks' capital, so $x$ falls and, for a given $i$, investment rises.

Put this into our investment function: $I = \bar I + d_1 Y - d_2(i + x)$. The IS curve becomes $Y = k(A - d_2 x - d_2 i)$, so a change $\Delta x$ in the spread shifts the IS curve horizontally by $-k\,d_2\,\Delta x$ at every policy rate $i$. In Worked example 8.12, a fall of the spread by 2 percentage points shifts IS right by $4 \cdot 25 \cdot 2 = 200$ and, with $i$ stuck at zero, restores output to 1600, exactly as $\Delta G = 50$ did. The policy rate does not need to move: quantitative easing works on the rate firms pay, which is still above the floor. Chapter 16 returns to the crisis with all the course's models.

## 8.13 Assumptions, edge cases and what IS-LM leaves out

IS-LM is a short-run model with strong assumptions. The course itself relaxes most of them in later chapters.

- **Fixed prices.** The price level is constant ($P = 1$), so the model describes the short run. When prices adjust, a fall in $P$ raises the real money supply $M/P$ and shifts LM; Chapter 10 builds aggregate demand from exactly this.
- **One interest rate.** The model has one rate for both the central bank's money market and firms' borrowing. In the crisis the two separated, as spreads and risk premia rose; Chapter 16 discusses why that matters.
- **Nominal versus real.** Investment should depend on the real interest rate, the nominal rate minus expected inflation, while money demand depends on the nominal rate. With constant prices the two coincide. Chapter 11 introduces expected inflation.
- **Closed economy.** No trade and no capital flows. In an open economy a higher interest rate also appreciates the currency; Chapters 12 and 13 develop the open-economy version, where crowding out works partly through net exports.
- **Money as the policy instrument.** The central bank fixes $M$. If it instead fixes $i$, the LM curve is horizontal and the multipliers change as in Section 8.10.
- **Static and linear.** The model compares equilibria and says nothing about how long the adjustment takes. Linear functions are approximations, valid near the starting point; for example the linear money demand predicts negative money holdings at high enough interest rates.
- **Positivity conditions.** All results need $c_1 + d_1 < 1$, so that the IS curve slopes down and $D > 0$. If $c_1 + d_1 \ge 1$, demand rises at least one for one with output at a fixed interest rate; the IS curve is then flat or upward sloping and the comparative statics above can change sign or break down. Equilibrium output and money demand must also be positive.
- **Current income only.** Consumption and investment depend on current income and the current interest rate. Expectations of future income and future rates matter in reality; Chapter 14 shows how they change the effect of fiscal policy.

## 8.14 Exercises

Unless stated otherwise, the "baseline economy" is the one of Sections 8.6 to 8.9: $c_0 = 200$, $c_1 = 0.6$, $T = 300$, $G = 400$, $\bar I = 80$, $d_1 = 0.15$, $d_2 = 25$, $f_1 = 0.5$, $f_2 = 50$, $M = 600$, with $i$ in percentage points. Its equilibrium is $Y = 1600$, $i = 4$.

1. **(Concept)** Classify each as a stock or a flow, and give its time unit if it is a flow: (a) a country's GDP in 2025; (b) the quantity of money on 31 December; (c) a monthly salary; (d) the balance of a savings account; (e) the government budget deficit in 2025; (f) government debt; (g) investment; (h) the number of machines in a factory.
2. **(Concept)** True or false? Give a reason. (a) Higher nominal interest rates increase the demand for cash. (b) A rise in income shifts the LM curve. (c) An increase in government spending shifts the LM curve up. (d) In the model of this chapter a central bank that holds $M$ fixed lets the interest rate rise when output rises.
3. **(Concept and computation)** Financial wealth is $W = 2000$ and the money supply is $M = 600$, so the stock of bonds is 1400. Money demand is $M^d = 0.5Y - 50i$ and $Y = 1600$. (a) At $i = 3$, find money demand, bond demand, the excess demand for money and the excess demand for bonds. (b) Prove that for any $W$, $M$, $Y$ and $i$ the excess demand for bonds equals minus the excess demand for money. (c) Explain why the IS-LM model has only one financial-market equation, and describe how the market moves from $i = 3$ to equilibrium.
4. **(Computation)** Money demand is $M^d = 0.4Y - 80i$ and the money supply is $M = 560$. (a) Find the equilibrium interest rate when $Y = 2000$. (b) With wealth $W = 3000$, find bond demand at that point. (c) Find $i$ when $Y = 2200$. (d) What money supply would keep $i$ at its value in (a) when $Y = 2200$? (e) Write the LM curve and give its slope.
5. **(Computation)** An economy has $C = 150 + 0.5(Y - T)$, $I = 100 + 0.1Y - 20i$, $G = 250$, $T = 200$. (a) Find autonomous spending, the fixed-interest-rate multiplier and the IS curve in both the forms $Y = \ldots$ and $i = \ldots$. (b) Find output at $i = 2$ and at $i = 6$. (c) At $i = 2$, check that investment equals private plus public saving. (d) By how much does the IS curve shift if $G$ rises by 40? If instead $T$ rises by 40?
6. **(Computation)** (Adapted from Exam 1 S12, long question 1.) Let $C = a + b(Y - T)$, $I = cY - di + e$, $M^d = fY - gi$, $G = \bar G$, $M^s = \bar M$, $P = 1$, with $a = 100$, $b = 0.5$, $c = 0.1$, $d = 40$, $e = 200$, $f = 0.25$, $g = 50$, $\bar G = 300$, $T = 200$, $\bar M = 125$. (a) Derive the IS and LM curves and say what each represents. (b) Find equilibrium $Y$ and $i$ and private saving. (c) Keeping $T$ fixed, find the effect of $\Delta G = 30$ on output, the interest rate and private saving. (d) Find the effect of $\Delta \bar M = 15$ on output, the interest rate and investment.
7. **(Computation)** (Adapted from Problem Set 2, question 1.) Use the problem set's letters: $C = C_0 + C_1(Y - T)$ with $C_1 = 0.5$; investment $I = b_0 + b_1 Y - b_2 i$ with $b_1 = 0.2$, $b_2 = 30$; real money demand $M/P = d_1 Y - d_2 i$ with $d_1 = 0.5$, $d_2 = 60$. (a) Find the government-spending multiplier when investment is fixed (part a of the problem set). (b) Find it when investment depends on $Y$ and $i$ but $i$ is fixed (part b). (c) Find it in the full model with the money market (part c). (d) Rank the three and give the intuition. (e) What share of the fixed-rate expansion is crowded out?
8. **(Computation and concept)** In the baseline economy, the government raises spending and taxes by 50 each. (a) Find the changes in output, the interest rate, consumption and investment. (b) A true/false question in the solutions to Exam 1 S12 says that a spending program fully paid for by taxes has no effect on investment, and marks it true. Under what assumption is that right, and why does it fail in the IS-LM model?
9. **(Computation)** In the baseline economy, the government and central bank want to raise output by 100 while leaving investment unchanged. Find the required $\Delta G$, $\Delta M$ and $\Delta i$, and check that $\Delta C + \Delta I + \Delta G = \Delta Y$.
10. **(Computation)** (In the spirit of Exam 1, question 3.) In the baseline economy, business confidence falls in the form of a rise of $d_2$ from 25 to 35. (a) Write the new IS curve and describe how it moves in the $(Y, i)$ diagram. (b) Find the new equilibrium without policy. (c) Find the rise in $G$ that restores $(Y, i) = (1600, 4)$. (d) Find the money supply that restores $Y = 1600$ with $G = 400$, and the interest rate that results. (e) Compare investment under (c) and (d).
11. **(Concept and computation)** Keep the baseline values except $f_2$. (a) Compute $dY/dG$ and $dY/dM$ for $f_2 = 50$ and $f_2 = 500$. (b) Find the limits of both multipliers as $f_2 \to 0$ and as $f_2 \to \infty$. (c) Interpret each limit in terms of the slope of the LM curve.
12. **(Application)** The paradox of saving in IS-LM. In the baseline economy households become more thrifty: $c_0$ falls by 100. (a) Find the changes in output, the interest rate, investment and private saving. (b) Show that in general $\Delta I = (d_1 - d_2 f_1/f_2)\,\Delta Y$ for a shift in $c_0$. (c) Compare with Chapter 7's paradox of saving: under what condition on the parameters does an attempt to save more actually raise saving in IS-LM?
13. **(Computation)** In the baseline economy, autonomous investment collapses: $\bar I$ falls by 120. (a) Find the new equilibrium with $M = 600$. (b) Find the smallest money supply that brings the interest rate to zero, and output there. (c) What is output if the central bank sets $M = 1000$? (d) With $M$ held at the value found in (b), the government raises $G$ by 20. Find output and the interest rate. (e) Find the rise in $G$ that restores $Y = 1600$ if $M$ stays at the value in (b), and the rise needed if the central bank keeps $i = 0$.
14. **(Application)** (In the spirit of Exam 1 F11, question 5.) An economy has $c_1 = 0.5$, $d_1 = 0.1$, $d_2 = 30$, $f_1 = 0.3$, $f_2 = 40$. (a) Find the spending multiplier and the tax multiplier in IS-LM with a fixed money supply. (b) Find both when monetary policy "remains loose", in the sense that the interest rate is held constant. (c) How much must $M$ rise per unit of extra $G$ to keep the interest rate constant? (d) Use your answers to explain why Romer needed an assumption about monetary policy, and why a tax cut has a smaller multiplier than a spending increase.
15. **(Proof)** (a) From the IS relation $(1 - c_1 - d_1)Y = A - d_2 i$ and the LM relation $f_1 Y - f_2 i = M$, derive $Y^\ast$ and show that $i^\ast = \dfrac{f_1 A - (1 - c_1 - d_1)M}{f_1 d_2 + f_2(1 - c_1 - d_1)}$. (b) Show that the two forms of $dY/dM$ in Section 8.9 are equal. (c) Prove that, if $c_1 + d_1 < 1$, a rise in $G$ raises $i$ and a rise in $M$ lowers $i$.
16. **(Proof)** Prove that the IS-LM spending multiplier exceeds the Model 1 multiplier $1/(1 - c_1)$ if and only if $d_1 > d_2 f_1/f_2$. Check the result on the baseline economy and on Exercise 7, and relate it to Exercise 12.
17. **(Derivation, beyond the course)** In the Baumol–Tobin model of Section 8.4, a person spends $Y$ per year, makes $n$ trips to the bank each costing $c$, and holds on average $Y/(2n)$ in money. (a) Show that the cost $nc + iY/(2n)$ is minimised at $n^\ast = \sqrt{iY/(2c)}$ and check the second-order condition. (b) For $Y = 48{,}000$, $c = 3$ and $i = 0.04$, compute $n^\ast$ and average money holdings. (c) Recompute money holdings at $i = 0.08$. (d) By what factor does money demand change when $i$ doubles, and when $Y$ doubles? Compare with the linear form $f_1 Y - f_2 i$.

### Solutions

> **Solution 8.1**
>
> (a) Flow, per year. (b) Stock. (c) Flow, per month. (d) Stock. (e) Flow, per year: the deficit is spending minus revenue over the year. (f) Stock: debt is the accumulation of past deficits. (g) Flow, per period: spending on new capital goods during the period. (h) Stock: the capital stock, which investment (a flow) adds to.

> **Solution 8.2**
>
> (a) False. Money pays no interest, so a higher interest rate raises the opportunity cost of holding it; people shift towards bonds and the demand for money falls. This is the exam's answer.
>
> (b) False. The LM curve already has $Y$ on its horizontal axis; a rise in income is a movement *along* it. (In the money-market diagram, with money on the horizontal axis, higher income does shift the money-demand curve.)
>
> (c) False. $G$ does not appear in $f_1 Y - f_2 i = M$. A rise in $G$ shifts the IS curve and moves the economy up along an unchanged LM curve.
>
> (d) True. Higher output raises money demand; with $M$ fixed, the interest rate must rise to restore $M^d = M$. The central bank does not act; the market does it.

> **Solution 8.3**
>
> (a) $M^d = 0.5 \cdot 1600 - 50 \cdot 3 = 800 - 150 = 650$. Bond demand $B^d = W - M^d = 2000 - 650 = 1350$. Excess demand for money: $650 - 600 = 50$. Excess demand for bonds: $1350 - 1400 = -50$, an excess supply.
>
> (b) Wealth consists of the money and bonds that exist: $W = M + B$, so $B = W - M$. Bond demand is $B^d = W - M^d$. Hence $B^d - B = (W - M^d) - (W - M) = -(M^d - M)$.
>
> (c) Because of (b), if the money market clears the bond market clears; a second equation would be implied by the first. At $i = 3$, people want 50 more money than exists, so they try to sell 50 of bonds. Bond prices fall, so the interest rate rises. As $i$ rises, money demand falls by 50 per point; at $i = 4$, $M^d = 600$ and both markets clear.

> **Solution 8.4**
>
> (a) $0.4 \cdot 2000 - 80i = 560$, so $80i = 800 - 560 = 240$ and $i = 3$.
>
> (b) $M^d = 560$, so $B^d = 3000 - 560 = 2440$.
>
> (c) $80i = 880 - 560 = 320$, so $i = 4$.
>
> (d) $M = 0.4 \cdot 2200 - 80 \cdot 3 = 880 - 240 = 640$, an increase of 80.
>
> (e) $i = (0.4Y - 560)/80 = 0.005Y - 7$; slope $f_1/f_2 = 0.4/80 = 0.005$ points per billion. Check: at $Y = 2000$, $i = 10 - 7 = 3$.

> **Solution 8.5**
>
> (a) $A = 150 - 0.5 \cdot 200 + 100 + 250 = 400$; $k = 1/(1 - 0.5 - 0.1) = 1/0.4 = 2.5$. IS: $Y = 2.5(400 - 20i) = 1000 - 50i$, or $i = 20 - 0.02Y$.
>
> (b) $i = 2$: $Y = 1000 - 100 = 900$. $i = 6$: $Y = 1000 - 300 = 700$.
>
> (c) At $Y = 900$, $i = 2$: $C = 150 + 0.5 \cdot 700 = 500$, $I = 100 + 90 - 40 = 150$. Private saving $900 - 200 - 500 = 200$, public saving $200 - 250 = -50$, total 150 = $I$.
>
> (d) $\Delta G = 40$: right by $k \cdot 40 = 100$ at every $i$. $\Delta T = 40$: left by $k c_1 \cdot 40 = 2.5 \cdot 0.5 \cdot 40 = 50$.

> **Solution 8.6**
>
> (a) IS (goods-market equilibrium): $Y = 100 + 0.5(Y - 200) + 0.1Y - 40i + 200 + 300$, so $0.4Y = 500 - 40i$, $Y = 1250 - 100i$. In the exam's letters, $Y = \frac{a - bT + e + \bar G}{1 - b - c} - \frac{d}{1 - b - c}i$. LM (financial-market equilibrium): $0.25Y - 50i = 125$, so $Y = 500 + 200i$, or $i = (fY - \bar M)/g = 0.005Y - 2.5$.
>
> (b) $1250 - 100i = 500 + 200i$ gives $300i = 750$, $i = 2.5$, $Y = 1000$. By the exam's formula, $Y = \frac{a - bT + e + \bar G + (d/g)\bar M}{1 - b - c + df/g} = \frac{500 + 0.8 \cdot 125}{0.4 + 0.2} = 600/0.6 = 1000$. Consumption $C = 100 + 0.5 \cdot 800 = 500$, investment $I = 100 - 100 + 200 = 200$. Private saving $S_{\text{Pr}} = Y - T - C = 1000 - 200 - 500 = 300$. Check: $S_{\text{Pr}} + (T - G) = 300 - 100 = 200 = I$. (The exam solution writes private saving as $S = Y - C = (1 - b)Y - a + bT$, which here is 500. That quantity includes the taxes households pay; with Chapter 7's definition $S_{\text{Pr}} = Y - T - C$ the answer is 300. Since $T$ is fixed below, both definitions give the same *changes*.)
>
> (c) Multiplier $1/0.6 = 5/3$; $\Delta Y = 30 \cdot 5/3 = 50$. $\Delta i = (f/g)\Delta Y = 0.005 \cdot 50 = 0.25$. $\Delta S_{\text{Pr}} = \Delta Y - \Delta C = (1 - b)\Delta Y = 25$, which is the exam's $\frac{1 - b}{1 - b - c + df/g}\Delta G = \frac{0.5}{0.6} \cdot 30 = 25$. In the diagram, IS shifts right, $Y$ and $i$ both rise.
>
> (d) $dY/d\bar M = (d/g)/0.6 = 0.8/0.6 = 4/3$, so $\Delta Y = 20$. $\Delta i = (f \Delta Y - \Delta \bar M)/g = (5 - 15)/50 = -0.2$. $\Delta I = c\,\Delta Y - d\,\Delta i = 2 + 8 = 10 > 0$, as the exam solution states: LM shifts right, $Y$ up, $i$ down, investment up.

> **Solution 8.7**
>
> (a) $1/(1 - C_1) = 1/0.5 = 2$.
>
> (b) $1/(1 - C_1 - b_1) = 1/0.3 = 10/3 \approx 3.33$.
>
> (c) The problem set's solution writes $Y = A' - B'i$ with $A' = (b_0 + C_0 - C_1 T + G)/(1 - C_1 - b_1)$ and $B' = b_2/(1 - C_1 - b_1)$, and the LM curve $M/P = d_1 Y - d_2 i$. Eliminating $i$ gives $\frac{dY}{dG} = \frac{1}{(1 - C_1 - b_1) + b_2 d_1/d_2} = \frac{1}{0.3 + 30 \cdot 0.5/60} = \frac{1}{0.3 + 0.25} = \frac{1}{0.55} = \frac{20}{11} \approx 1.82$. (This is our $D$ with the problem set's letters: $b_2$ plays the role of our $d_2$, and $d_1$, $d_2$ play the roles of our $f_1$, $f_2$.)
>
> (d) $20/11 < 2 < 10/3$. Investment that rises with output enlarges the multiplier from (a) to (b). Adding the money market brings the interest-rate response: higher output raises money demand, $i$ rises and investment is crowded out, so (c) is below (b). Here crowding out is strong enough to take it below (a) as well.
>
> (e) Share crowded out: $1 - \frac{20/11}{10/3} = 1 - \frac{60}{110} = \frac{5}{11} \approx 45.5$ percent, equal to $\frac{0.25}{0.55}$.

> **Solution 8.8**
>
> (a) $\Delta Y = \frac{\Delta G - c_1 \Delta T}{D} = \frac{50 - 30}{0.5} = 40$. $\Delta i = 0.01 \cdot 40 = 0.4$. $\Delta C = c_1(\Delta Y - \Delta T) = 0.6(40 - 50) = -6$. $\Delta I = 0.15 \cdot 40 - 25 \cdot 0.4 = 6 - 10 = -4$. Check: $-6 - 4 + 50 = 40$. The balanced-budget multiplier is $0.8$, below Chapter 7's value of 1.
>
> (b) The statement is right in Model 1, where investment is exogenous: there $\Delta Y = \Delta G$, so disposable income and consumption do not change and $I = Y - C - G$ cannot change either. In IS-LM, investment depends on $Y$ and $i$: the expansion raises output and money demand, the interest rate rises by 0.4 and investment falls by 4 on net. The exam's "true" relies on Model 1.

> **Solution 8.9**
>
> Investment is unchanged when $d_1 \Delta Y = d_2 \Delta i$, so $\Delta i = 0.15 \cdot 100/25 = 0.6$. From the LM relation, $\Delta M = f_1 \Delta Y - f_2 \Delta i = 50 - 30 = 20$. From the multipliers, $\Delta Y = 2\Delta G + 1 \cdot \Delta M$, so $100 = 2\Delta G + 20$ and $\Delta G = 40$.
>
> Check on the IS relation: $0.25 \cdot 100 = 40 - 25 \cdot 0.6$, that is $25 = 25$. Components: $\Delta C = 0.6 \cdot 100 = 60$, $\Delta I = 15 - 15 = 0$, $\Delta G = 40$, total 100.

> **Solution 8.10**
>
> (a) $Y = 4(500 - 35i) = 2000 - 140i$, or $i = 100/7 - Y/140 \approx 14.29 - 0.00714Y$. At $i = 0$ output is still 2000, but the intercept on the interest-rate axis falls from 20 to $100/7$ and the slope becomes less negative: the curve rotates down around $(2000, 0)$.
>
> (b) LM: $Y = 1200 + 100i$. $2000 - 140i = 1200 + 100i$ gives $240i = 800$, $i = 10/3 \approx 3.33$, and $Y = 1200 + 1000/3 = 4600/3 \approx 1533.3$. Check on IS: $2000 - 140 \cdot 10/3 = 2000 - 1400/3 = 4600/3$.
>
> (c) At $i = 4$ the shock removes $10 \cdot 4 = 40$ of investment, so $\Delta G = 40$. Check: $4(540 - 140) = 1600$.
>
> (d) On the new IS curve with $G = 400$: $1600 = 4(500 - 35i')$ gives $35i' = 100$, $i' = 20/7 \approx 2.86$. On the LM curve, $M' = 0.5 \cdot 1600 - 50 \cdot 20/7 = 800 - 1000/7 = 4600/7 \approx 657.1$, so $\Delta M = 400/7 \approx 57.1$.
>
> (e) Under (c): $I = 80 + 240 - 35 \cdot 4 = 180$. Under (d): $I = 80 + 240 - 35 \cdot 20/7 = 320 - 100 = 220$. In both cases $Y = 1600$ and $C = 980$, so $I = 1600 - 980 - G$: 180 with $G = 440$ and 220 with $G = 400$. Monetary policy restores investment fully here, because in the baseline consumption does not depend on the interest rate (unlike Worked example 8.10).

> **Solution 8.11**
>
> (a) $D = 0.25 + 12.5/f_2$. For $f_2 = 50$: $D = 0.5$, $dY/dG = 2$, $dY/dM = (25/50)/0.5 = 1$. For $f_2 = 500$: $D = 0.275$, $dY/dG = 1/0.275 = 40/11 \approx 3.64$, $dY/dM = (25/500)/0.275 = 0.05/0.275 = 2/11 \approx 0.18$.
>
> (b) As $f_2 \to 0$: $dY/dG = 1/(0.25 + 12.5/f_2) \to 0$ and, using the notes' form, $dY/dM = 1/(0.25 f_2/25 + 0.5) \to 1/0.5 = 2 = 1/f_1$. As $f_2 \to \infty$: $dY/dG \to 1/0.25 = 4$ and $dY/dM \to 0$.
>
> (c) Small $f_2$ means a steep (in the limit vertical) LM curve: money demand barely responds to $i$, so output is tied to the money supply, fiscal policy only raises $i$ (complete crowding out), and monetary policy is strong. Large $f_2$ means a flat LM curve: the interest rate barely moves, so there is no crowding out, but extra money is absorbed without lowering $i$, so monetary policy is weak. This is the liquidity-trap case.

> **Solution 8.12**
>
> (a) $\Delta Y = 2 \cdot (-100) = -200$; $\Delta i = 0.01 \cdot (-200) = -2$. $\Delta I = 0.15(-200) - 25(-2) = -30 + 50 = 20$. Private saving: $\Delta S_{\text{Pr}} = \Delta Y - \Delta C = -200 - (-100 + 0.6 \cdot (-200)) = -200 + 220 = 20$. Since $T$ and $G$ are fixed, the change in total saving equals the change in private saving, and it equals $\Delta I$, as goods-market equilibrium requires.
>
> (b) $\Delta I = d_1 \Delta Y - d_2 \Delta i$ and, with $M$ fixed, $\Delta i = (f_1/f_2)\Delta Y$. Substituting: $\Delta I = (d_1 - d_2 f_1/f_2)\Delta Y$.
>
> (c) In Chapter 7, with investment fixed, total saving could not change. Here $\Delta Y < 0$, so saving rises exactly when $d_1 - d_2 f_1/f_2 < 0$, that is $d_2 f_1/f_2 > d_1$: the fall in the interest rate stimulates investment more than the fall in output depresses it. In the baseline $0.25 > 0.15$, so saving rises by 20 even as output falls by 200. If $d_1 > d_2 f_1/f_2$ saving falls: the paradox is worse than in Model 1.

> **Solution 8.13**
>
> (a) $A = 380$ and IS: $Y = 4(380 - 25i) = 1520 - 100i$, or $i = 15.2 - 0.01Y$. With LM $i = 0.01Y - 12$: $0.02Y = 27.2$, $Y = 1360$, $i = 1.6$.
>
> (b) At $i = 0$ the IS curve gives $Y = 1520$, and the LM condition $0.5 \cdot 1520 - 0 = M$ gives $M = 760$.
>
> (c) Still $Y = 1520$ and $i = 0$. The unconstrained formula would give a negative interest rate; at the floor money demand is $0.5 \cdot 1520 = 760$ and the remaining 240 is held idle.
>
> (d) IS becomes $Y = 4(400 - 25i) = 1600 - 100i$; LM with $M = 760$ is $i = 0.01Y - 15.2$. Then $16 - 0.01Y = 0.01Y - 15.2$, $0.02Y = 31.2$, $Y = 1560$, $i = 0.4$. Because the economy sat at the kink, the extra spending moves it up the sloped part of LM and the multiplier is 2, not 4: $\Delta Y = 40$.
>
> (e) With $M = 760$, at $Y = 1600$ the LM curve needs $i = 16 - 15.2 = 0.8$, and the IS relation $1600 = 4(380 + \Delta G - 25 \cdot 0.8)$ gives $400 = 360 + \Delta G$, so $\Delta G = 40$. If the central bank keeps $i = 0$ (any $M \ge 800$), then $1600 = 4(380 + \Delta G)$ gives $\Delta G = 20$. Accommodation halves the fiscal effort needed.

> **Solution 8.14**
>
> (a) $D = (1 - 0.5 - 0.1) + 30 \cdot 0.3/40 = 0.4 + 0.225 = 0.625$. Spending multiplier $1/0.625 = 1.6$; tax multiplier $-0.5/0.625 = -0.8$.
>
> (b) With $i$ constant, $D$ is replaced by $0.4$: spending multiplier $2.5$, tax multiplier $-0.5/0.4 = -1.25$.
>
> (c) Holding $i$ fixed requires $\Delta M = f_1 \Delta Y = 0.3 \cdot 2.5\,\Delta G = 0.75\,\Delta G$.
>
> (d) In IS-LM, the multiplier depends on what the central bank does. If it lets interest rates rise as output rises, investment is crowded out and the multiplier is smaller (here 1.6 instead of 2.5; $0.225/0.625 = 36$ percent of the fixed-rate effect is crowded out). An estimate based on "loose" monetary policy assumes no such crowding out, so it must say so. A tax cut has a smaller multiplier because households spend only the fraction $c_1$ of the extra disposable income in the first round, while government purchases are spending in full: the two multipliers differ by the factor $c_1$, in both versions of the model.

> **Solution 8.15**
>
> (a) From LM, $i = (f_1 Y - M)/f_2$. Substituting into IS: $(1 - c_1 - d_1)Y = A - (d_2/f_2)(f_1 Y - M)$, so $D\,Y = A + (d_2/f_2)M$ with $D = (1 - c_1 - d_1) + d_2 f_1/f_2 > 0$, and $Y^\ast = (A + (d_2/f_2)M)/D$. Then $f_1 Y^\ast - M = \big(f_1 A + (f_1 d_2/f_2)M - D\,M\big)/D = \big(f_1 A - (1 - c_1 - d_1)M\big)/D$, because $f_1 d_2/f_2 - D = -(1 - c_1 - d_1)$. Dividing by $f_2$ and using $f_2 D = f_2(1 - c_1 - d_1) + f_1 d_2$ gives the stated $i^\ast$. Check with the baseline: $(250 - 150)/(12.5 + 12.5) = 4$.
>
> (b) Multiply the numerator and denominator of $\frac{d_2/f_2}{(1 - c_1 - d_1) + d_2 f_1/f_2}$ by $f_2/d_2 > 0$: the numerator becomes 1 and the denominator $(1 - c_1 - d_1)f_2/d_2 + f_1$.
>
> (c) $A$ contains $G$ with coefficient 1, so $di^\ast/dG = f_1/(f_1 d_2 + f_2(1 - c_1 - d_1)) > 0$, since $f_1 > 0$ and the denominator is positive when $c_1 + d_1 < 1$. And $di^\ast/dM = -(1 - c_1 - d_1)/(f_1 d_2 + f_2(1 - c_1 - d_1)) < 0$ because $1 - c_1 - d_1 > 0$. (If $c_1 + d_1 = 1$ the interest rate would not respond to $M$ at all; the hypothesis matters.)

> **Solution 8.16**
>
> Both multipliers have numerator 1 and positive denominators, so the IS-LM multiplier is larger exactly when its denominator is smaller: $(1 - c_1 - d_1) + d_2 f_1/f_2 < 1 - c_1$. Subtract $1 - c_1$ from both sides: $-d_1 + d_2 f_1/f_2 < 0$, that is $d_1 > d_2 f_1/f_2$. Each step is reversible, so the equivalence holds both ways. ∎
>
> Baseline: $d_1 = 0.15 < 0.25$, and indeed $2 < 2.5$. Exercise 7: $b_1 = 0.2 < 0.25$, and $20/11 < 2$. The same quantity $d_1 - d_2 f_1/f_2$ decided the sign of the saving response in Exercise 12: it measures the net effect on investment of one more unit of output once the induced interest-rate rise is taken into account.

> **Solution 8.17**
>
> (a) $\frac{d}{dn}\big(nc + \frac{iY}{2n}\big) = c - \frac{iY}{2n^2} = 0$ gives $n^2 = iY/(2c)$, so $n^\ast = \sqrt{iY/(2c)}$. The second derivative is $iY/n^3 > 0$ for $n > 0$, so this is a minimum.
>
> (b) $n^\ast = \sqrt{0.04 \cdot 48{,}000/6} = \sqrt{320} \approx 17.89$ trips. Money holdings $Y/(2n^\ast) = \sqrt{cY/(2i)} = \sqrt{3 \cdot 48{,}000/0.08} = \sqrt{1{,}800{,}000} \approx 1341.6$.
>
> (c) $\sqrt{3 \cdot 48{,}000/0.16} = \sqrt{900{,}000} \approx 948.7$.
>
> (d) Money demand is proportional to $\sqrt{Y/i}$: doubling $i$ divides it by $\sqrt 2 \approx 1.414$ ($1341.6/948.7 \approx 1.414$) and doubling $Y$ multiplies it by $\sqrt 2$. The signs agree with $f_1 Y - f_2 i$, but the linear form changes by a fixed amount per unit of $i$ or $Y$ rather than by a fixed proportion. Near a given point the two can be matched by choosing $f_1$ and $f_2$ as the slopes of the square-root curve there.

## 8.15 Summary

Model 1 left out the one market that reacts fastest to news. Adding it requires a theory of how people split their wealth between money, which is liquid but pays nothing, and bonds, which pay interest. Money demand $M^d = f_1 Y - f_2 i$ rises with income (transactions) and falls with the interest rate (the opportunity cost of holding money). Because money and bonds exhaust financial wealth, one equation, money demand equals money supply, describes the whole financial market. For given output it determines the interest rate; as a relation between $Y$ and $i$ it is the upward-sloping LM curve.

Letting investment fall with the interest rate, $I = \bar I + d_1 Y - d_2 i$, turns goods-market equilibrium into a relation between $Y$ and $i$: the downward-sloping IS curve. The two curves together determine output and the interest rate. Fiscal policy shifts IS and moves $Y$ and $i$ in the same direction; monetary policy shifts LM and moves them in opposite directions. Because a fiscal expansion raises the interest rate, it crowds out investment, and the IS-LM spending multiplier is smaller than the fixed-interest-rate multiplier. How much smaller depends on the slopes: steep LM curves mean strong crowding out and powerful monetary policy, flat ones the reverse. At the zero lower bound the LM curve is flat, monetary expansion stops raising output, and fiscal policy (or policies that shift IS, such as quantitative easing through lower lending spreads) works with no crowding out.

- Money is a stock, income a flow; money demand compares a stock with a stock, but depends on a flow.
- LM: $i = (f_1 Y - M)/f_2$, slope $f_1/f_2 > 0$; more money shifts it down.
- IS: $Y = (A - d_2 i)/(1 - c_1 - d_1)$ with $A = c_0 - c_1 T + \bar I + G$; needs $c_1 + d_1 < 1$.
- Equilibrium: $Y^\ast = \frac{A + (d_2/f_2)M}{(1 - c_1 - d_1) + d_2 f_1/f_2}$.
- Multipliers: $dY/dG = 1/D$, $dY/dT = -c_1/D$, $dY/dM = (d_2/f_2)/D$, with $D = (1 - c_1 - d_1) + d_2 f_1/f_2$.
- Crowding out: $1/D < 1/(1 - c_1 - d_1)$; monetary accommodation ($\Delta M = f_1 \Delta Y$) removes it.
- Liquidity trap: $i \ge 0$, so LM is flat at zero for $Y \le M/f_1$; extra money is held idle, and the fiscal multiplier rises to $1/(1 - c_1 - d_1)$.

## Sources

Main source: MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014 (Prof. Francesco Giavazzi), https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/

- Lecture notes, Introduction and the IS-LM Model, Model 2 (the IS-LM model): what else could respond besides consumption, financial assets ordered by liquidity, money and bonds, money demand $L(Y, i) = f_1 Y - f_2 i$, bond demand, stock and flow variables, financial-market equilibrium, the investment function $d_1 Y - d_2 i$, the structure of Model 2, the IS and LM curves, and the multipliers in the IS-LM model. Comparative statics list and the stimulus example from the Model 1 part of the same notes.
- Lecture slides, The Crisis: Where Are We? (zero lower bound and the liquidity trap in IS-LM; quantitative easing and the Holmström–Tirole model with the lending spread $\rho = i + x$).
- Course calendar: lectures 9 to 11 cover the IS-LM model, lecture 11 with the liquidity trap.
- Problem Set 2, question 1 (parts a to c) and its solutions: fixed-investment, fixed-interest-rate and IS-LM spending multipliers, and crowding out. Exercise 7 is adapted from it.
- Exam 1 (Spring 2014), question 3 and its solution: IS-LM with money demand equal to consumption, a confidence shock modelled as a rise in the interest sensitivity of investment, and fiscal versus monetary offsets. Worked example 8.10 is adapted from it, and Exercise 10 follows its structure. (Question 1 of the same exam, the multiple-choice part, concerns banking models and is used in earlier chapters.)
- Exam 1 S12, long question 1, and its solutions (linear IS-LM model, private saving, effects of $G$ and $M$), and true/false questions 7 and 8 of those solutions. Exercise 6 is adapted from the long question; Exercises 2 and 8 use the true/false questions.
- Exam 1 F11, question 5 (Romer's quote on multipliers and loose monetary policy). Exercise 14 is in its spirit.
- Exam 2 (Spring 2014), long question part g and its solution (liquidity trap: monetary policy ineffective at the lower bound), supplementary.

Author-created material beyond the course: the numerical baseline economy and all numbers in worked examples; the bond-price illustration and the Baumol–Tobin model (Section 8.4 and Exercise 17), which are standard textbook material not covered in 14.02; the explicit $\max(0, \cdot)$ form of the LM curve at the zero lower bound; the horizontal-LM interpretation of interest-rate targeting; Exercises 1, 3 to 5, 9, 11 to 13, 15 and 16; and the IS-LM version of the paradox of saving in Exercise 12.
