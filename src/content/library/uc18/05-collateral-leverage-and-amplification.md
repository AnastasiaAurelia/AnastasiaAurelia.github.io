## 5.1 Why a small shock can become a large recession

In 2006 American house prices stopped rising. By the standard of the whole economy the first losses were modest: some borrowers defaulted on some mortgages. Within two years the United States and much of Europe were in the deepest recession since the 1930s. Something turned a small loss into a large and long-lasting fall in spending, lending and output.

Chapter 1 found one piece of the answer inside banks. A bank with leverage $\lambda$ loses $\lambda$ percent of its equity when its assets lose 1 percent, and a fire sale can spread the loss to other banks. This chapter finds the same force *outside* banks, in every household and firm that borrows against an asset. The model is due to Nobuhiro Kiyotaki and John Moore ("Credit Cycles", *Journal of Political Economy*, 1997). It is the last model in the 14.02 notes on macroeconomics and the financial crisis, and the notes open it with three questions:

- Through which channels can financial markets amplify a shock that hits the real economy, for instance a fall in productivity?
- Why does leverage arise, and how does it amplify shocks?
- Why do shocks not die out at once? Why are they *persistent*?

The answer rests on one idea. Lenders lend against **collateral**, an asset they can seize if the borrower fails to pay. How much a firm can borrow then depends on the value of what it owns, and the value of what it owns depends on asset prices. That creates a loop:

1. A shock lowers the wealth (net worth) of borrowers.
2. Because they borrow against their assets, they must cut their asset holdings by a *multiple* of the wealth they lost. That multiple is leverage.
3. When borrowers sell, the asset price falls. The fall lowers the value of the assets they already hold, so their net worth falls again, and step 2 repeats.
4. Borrowers enter the next period poorer, so they hold fewer assets next period too. A one-period shock casts a shadow over many periods.

Steps 2 and 3 are **amplification**. Step 4 is **persistence**. By the end of the chapter you will be able to compute both exactly. In the running example a one-period loss of 1 percent of the borrowers' output cuts their asset holdings by about 3 percent, and the effect is still more than half its original size three periods later.

Chapter 2 already showed that net worth matters: in the Holmström–Tirole model an entrepreneur with too little of her own money could not raise funds at all. Kiyotaki and Moore add two things. Net worth now changes over time, and it depends on an asset price that is itself determined in the model. That is what turns a static constraint into a mechanism for business cycles.

## 5.2 The economy: land, entrepreneurs and landlords

### Land and two technologies

The economy has a fixed quantity of **land**, written $\bar k$ ("k bar"). Land is used to grow fruit. Fruit is the only good. It is eaten or used to pay for things, so all prices and debts are measured in fruit. Land cannot be produced or destroyed. Think of it as any durable asset that firms use in production and can pledge to a lender: land, buildings, machines, or houses.

Two groups of people farm the land.

**Entrepreneurs** (E) have an efficient technology with constant returns to scale. Every unit of land an entrepreneur farms yields $a$ units of fruit, however much land she farms. The number $a$ measures the entrepreneurs' productivity. The notes describe it as "relatively high". The catch is that entrepreneurs own no land to begin with, and their own resources are not enough to buy all they would like. They must buy land from landlords, and to do so they must borrow.

**Landlords** (L) have a more traditional technology with *decreasing returns*. If a landlord farms $k^L$ units of land, she harvests $f(k^L)$ units of fruit, where

$$
f'(k^L) > 0, \qquad f''(k^L) < 0 .
$$

The first condition says more land gives more fruit. The second says each additional unit of land adds less than the one before: the **marginal product** $f'(k^L)$ falls as $k^L$ rises. (Picture a farmer with a fixed amount of time and equipment who is given more and more fields. Each extra field gets less attention.) For our purposes decreasing returns have one consequence. The more land landlords sell to entrepreneurs, the less they farm and the *more* productive their last unit of land becomes. Beyond some point they will not sell another unit unless the price is attractive.

All land is farmed by one group or the other:

$$
k^L_t + k^E_t = \bar k ,
$$

where $k^E_t$ is the land held by entrepreneurs at date $t$ and $k^L_t$ the land held by landlords. A subscript $t$ always names a date: $t = 0, 1, 2, \ldots$ The model treats each group as if it were a single person. "The entrepreneur" means the entrepreneurs taken together.

### Timing: it takes one period to grow fruit

Land held at date $t - 1$ produces fruit at date $t$. So the entrepreneurs' harvest at date $t$ is

$$
y^E_t = a\,k^E_{t-1},
$$

and the landlords' harvest is $y^L_t = f(k^L_{t-1})$. Read $k^E_{t-1}$ as "the land entrepreneurs carried from date $t - 1$ into date $t$". At date $t$ they collect its fruit, settle old debts, and choose how much land $k^E_t$ to carry into date $t + 1$.

### Loans and the interest rate

Landlords not only sell land to entrepreneurs. They also lend them the money to buy it. Let $q_t$ be the price of one unit of land at date $t$, measured in fruit, and let $b_t$ be the amount entrepreneurs borrow at date $t$. Loans last one period. The **gross interest rate** is $R > 1$: borrowing $b_t$ at date $t$ obliges you to repay $Rb_t$ at date $t + 1$, principal plus interest. If the interest rate is 10 percent, then $R = 1.1$. The notes take $R$ as **exogenous**: it is fixed outside the model and does not respond to anything that happens in it.

<!-- visual:f5-1 -->

The figure shows one period of the economy. Land and loans flow from landlords to entrepreneurs at date $t$. Fruit and debt repayments flow back at date $t + 1$. Notice the two arrows labelled with prices: land changes hands at $q_t$ today, and the collateral is valued at $q_{t+1}$ tomorrow. Both prices will matter.

### The running example

To make every formula concrete we use one set of numbers throughout the chapter. Every claim about these numbers is checked by the chapter's verification script.

> **The running example**
>
> Land: $\bar k = 100$. Entrepreneurs' productivity: $a = 1$. Gross interest rate: $R = 1.1$. Landlords' marginal product: $f'(k^L) = 1.375 - 0.0055\,k^L$ for $0 \le k^L \le 100$, which comes from $f(k^L) = 1.375\,k^L - 0.00275\,(k^L)^2$.
>
> Check the assumptions: $f'(k^L) > 0$ on the whole range, since $f'(100) = 1.375 - 0.55 = 0.825 > 0$, and $f''(k^L) = -0.0055 < 0$. Notice also that $f'(100) = 0.825 < a = 1$: if landlords farmed all the land, their last unit would produce less than an entrepreneur could get from it. This is exactly the assumption Problem Set 2 makes, and it is what makes trade in land worthwhile.

## 5.3 The entrepreneurs' budget constraint

### Sources and uses of funds

At date $t$ the entrepreneurs have three sources of fruit and two uses for it.

Sources: the harvest from last period's land, $a k^E_{t-1}$; the land they already own, which they could sell at today's price, worth $q_t k^E_{t-1}$; and new borrowing, $b_t$.

Uses: repaying last period's loan with interest, $Rb_{t-1}$; and buying the land they will hold into next period, $q_t k^E_t$.

Uses cannot exceed sources. The notes write the **budget constraint** as

$$
a k^E_{t-1} + q_t k^E_{t-1} + b_t \;\ge\; R b_{t-1} + q_t k^E_t .
$$

It is convenient to treat it as an equality. Entrepreneurs have a productive technology and nothing better to do with fruit than invest it in land, so they spend everything. (The original paper lets entrepreneurs consume part of their output. Section 5.7 explains what that adds; the course leaves it out.) Moving the land terms to one side,

$$
q_t\left(k^E_t - k^E_{t-1}\right) = a k^E_{t-1} + \left(b_t - R b_{t-1}\right).
$$

This is the form in the notes. The left side is the entrepreneurs' **net purchase of land**, the new land they buy at today's price. The right side is what pays for it: the harvest $a k^E_{t-1}$ plus **net borrowing**, the new loan minus the repayment of the old one. If the right side is negative, entrepreneurs must sell land.

### Net worth

Rearrange the budget constraint once more, putting everything that is already fixed at the start of date $t$ on the right:

$$
q_t k^E_t - b_t = \underbrace{(a + q_t)\,k^E_{t-1} - R b_{t-1}}_{n_t} .
$$

The right-hand side is the entrepreneurs' **net worth** at date $t$, which we call $n_t$. It is what they own (the harvest plus the market value of their land) minus what they owe. It is the same idea as equity in a balance sheet (Chapter 1): assets minus liabilities. The left-hand side says how net worth is used. Entrepreneurs buy land worth $q_t k^E_t$, borrow $b_t$, and put up the difference from their own net worth.

Look closely at what $n_t$ depends on. Last period's land $k^E_{t-1}$ and debt $Rb_{t-1}$ were chosen yesterday and cannot change. But $n_t$ also contains *today's* land price $q_t$ and *today's* harvest $a k^E_{t-1}$. If either turns out lower than expected, net worth is lower. This is where shocks will enter.

> **Worked example 5.1: one date of the entrepreneurs' accounts**
>
> In the running example suppose entrepreneurs carried $k^E_{t-1} = 50$ units of land into date $t$, owe $Rb_{t-1} = 550$, and the land price is $q_t = 11$.
>
> Harvest: $a k^E_{t-1} = 1 \times 50 = 50$. Market value of their land: $11 \times 50 = 550$. Net worth: $n_t = 50 + 550 - 550 = 50$.
>
> Suppose they keep $k^E_t = 50$ and borrow $b_t = 500$. Uses: repay 550 and buy land worth $11 \times 50 = 550$, total 1100. Sources: harvest 50, land 550 and new loan 500, total 1100. The budget balances. In the net-purchase form: $q_t(k^E_t - k^E_{t-1}) = 0$ and $a k^E_{t-1} + (b_t - Rb_{t-1}) = 50 + (500 - 550) = 0$.
>
> The harvest of 50 is used entirely to pay the interest: they borrowed 500 last period, owe 550 now, and roll over 500. We will see in Section 5.7 that these numbers are the steady state of the running example.

## 5.4 The collateral constraint

### Why lenders want collateral

Why should a landlord lend at all? The entrepreneur might simply not repay. In Chapter 2 the reason borrowers could not raise more money was moral hazard: they might shirk. Here the reason is cruder. An entrepreneur's skill is her own, and a lender cannot seize it. What a lender *can* seize is land. So the notes assume that landlords lend only if the loan is guaranteed by enough collateral, and the collateral is land: if the entrepreneur fails to repay, the landlord keeps the land.

When is the guarantee "enough"? The loan $b_t$ made at date $t$ must be repaid at date $t + 1$, in the amount $Rb_t$. At that date the land pledged as collateral is worth $q_{t+1}k^E_t$. If the debt were larger than the land, the entrepreneur would rather hand over the land than pay. So the lender insists that the debt never exceeds the value of the collateral at repayment:

$$
R b_t \;\le\; q_{t+1} k^E_t .
$$

This is the **collateral constraint**, the central equation of the model. In words: what you will owe tomorrow cannot exceed what your land will be worth tomorrow.

### Tomorrow's price, not today's

Two features of the constraint deserve a careful look.

First, the collateral is valued at $q_{t+1}$, the price *when the loan is repaid*, not at $q_t$, the price when it is made. The lender cares about what she can recover if she has to take the land, and she would take it at date $t + 1$. Throughout the chapter we assume that everyone forecasts $q_{t+1}$ correctly, except at the moment of a surprise shock. (This is called **perfect foresight**.) A higher expected future land price therefore loosens the constraint and lets entrepreneurs borrow more. A higher price *today* does not: it only makes land dearer to buy. A higher interest rate tightens the constraint, because the same collateral now supports a smaller loan $b_t \le q_{t+1}k^E_t/R$. Exam 1 of the course tests exactly this point.

Second, the lender's own cost of lending does not appear. The constraint is not "lend if it is profitable". It is "lend only up to the collateral". Landlords are happy to lend at $R$ to anyone who is fully secured; they simply refuse to lend more.

### Borrowing to the limit

Entrepreneurs have a very productive technology, so the notes assume they borrow as much as the constraint allows. With the constraint binding,

$$
b_t = \frac{q_{t+1}k^E_t}{R} .
$$

Substitute this into the net worth equation $q_t k^E_t - b_t = n_t$:

$$
q_t k^E_t - \frac{q_{t+1}}{R}k^E_t = n_t
\quad\Longleftrightarrow\quad
\left(q_t - \frac{q_{t+1}}{R}\right)k^E_t = n_t .
$$

The bracket has a natural meaning. A unit of land costs $q_t$ today. Against that unit of land you can borrow $q_{t+1}/R$. What you must find from your own pocket is the difference,

$$
u_t = q_t - \frac{q_{t+1}}{R},
$$

the **downpayment** per unit of land. (The letter $u$ will acquire a second meaning in Section 5.6, the *user cost*. The double meaning is one of the key points of the model.) Entrepreneurs buy land until their whole net worth is used up in downpayments:

$$
\boxed{\;k^E_t = \frac{n_t}{u_t} = \frac{n_t}{q_t - q_{t+1}/R}\;}
$$

This answers Question 2(b) of Problem Set 2. The problem calls the entrepreneur's wealth $W_t$ instead of $n_t$, and its answer is the same formula, $k_t = W_t/(q_t - q_{t+1}/R)$.

The formula makes sense only when the downpayment is positive, $q_t > q_{t+1}/R$. If tomorrow's price, discounted, were as high as today's, land would pay for itself through borrowing and entrepreneurs could buy without limit. In every equilibrium below the downpayment is positive, because, as Section 5.6 shows, it equals the landlords' discounted marginal product.

When the constraint binds and everyone forecasts correctly, net worth takes a simple form. Yesterday's binding constraint says $Rb_{t-1} = q_t k^E_{t-1}$: the debt exactly equals the land's value today. Substituting into the definition of $n_t$,

$$
n_t = (a + q_t)k^E_{t-1} - q_t k^E_{t-1} = a\,k^E_{t-1}.
$$

The land pays off the debt exactly, so net worth is just the harvest. This is the formula the notes use, $(q_t - q_{t+1}/R)\,k^E_t = a k^E_{t-1}$. Keep in mind *why* it holds: the debt was fixed yesterday at the then-expected value of the land. If today's price turns out lower than expected, the land no longer covers the debt, and net worth is less than the harvest. Section 5.9 is built on this.

### Leverage

The notes call the ratio in the boxed formula leverage: entrepreneurs "leverage" their net worth by borrowing. Since $k^E_t = (1/u_t)\,n_t$, every unit of net worth buys $1/u_t$ units of land. The smaller the downpayment, the more land a given net worth buys.

There is a second way to measure leverage, and it connects directly to Chapter 1. There, leverage was assets divided by equity, $\lambda = \text{Assets}/\text{Equity}$. For the entrepreneurs, assets are the land they hold, worth $q_t k^E_t$, and equity is their net worth $n_t = u_t k^E_t$. So

$$
\lambda_t = \frac{q_t k^E_t}{n_t} = \frac{q_t}{u_t} = \frac{q_t}{q_t - q_{t+1}/R} .
$$

The two measures differ only by the price $q_t$: one counts land in units, the other in fruit. We use $\lambda_t$, because it is a pure number and it has the balance-sheet meaning of Chapter 1. It also answers Problem Set 2 Question 2(c) directly. If net worth falls by $\Delta W$ and prices do not move, land holdings fall by $\Delta W/u_t$ units, worth $(q_t/u_t)\Delta W = \lambda_t\,\Delta W$. A loss of net worth reduces the value of land held by $\lambda_t$ times as much.

Because the downpayment is smaller than the price ($q_{t+1} > 0$ means $u_t < q_t$), leverage is always greater than 1. Debt as a share of assets is $1 - 1/\lambda_t$.

<!-- visual:f5-2 -->

The figure splits the price of one unit of land into the part that is borrowed ($q_{t+1}/R$) and the part paid from net worth ($u_t$). Look at how thin the downpayment slice is in the running example: 1 out of 11. That thin slice is what makes leverage 11.

> **Worked example 5.2: how much land can entrepreneurs buy?**
>
> In the running example, suppose today's land price is $q_t = 11$, tomorrow's is expected to be $q_{t+1} = 11$, and $R = 1.1$. Entrepreneurs have net worth $n_t = 50$.
>
> Borrowing per unit of land: $q_{t+1}/R = 11/1.1 = 10$. Downpayment per unit: $u_t = 11 - 10 = 1$.
>
> Land bought: $k^E_t = 50/1 = 50$. Loan: $b_t = 10 \times 50 = 500$, to be repaid as $Rb_t = 550 = q_{t+1}k^E_t$: the constraint holds with equality.
>
> Leverage: $\lambda_t = 11/1 = 11$. Assets $11 \times 50 = 550$, equity 50, debt 500. Debt is $10/11$, about 91 percent, of assets.
>
> Now suppose the market expects land to be cheaper tomorrow, $q_{t+1} = 10.89$, with $q_t$ still 11. Borrowing per unit falls to $10.89/1.1 = 9.9$, the downpayment rises to $1.1$, and the same net worth buys only $50/1.1 = 45.45$ units. A 1 percent fall in the *expected* price cut land purchases by 9 percent. That is the sensitivity a collateral constraint creates.

The interactive below lets you repeat this calculation for any net worth, prices and interest rate. It also includes a "loan-to-value" setting $\theta$, used in Exercise 16, which lets lenders accept only a fraction $\theta$ of tomorrow's land value as collateral. Keep $\theta = 1$ for the course's model.

<!-- visual:i5-2 -->

Try lowering $q_{t+1}$ with $q_t$ fixed and watch leverage fall and land purchases collapse. Then raise $R$: each unit of land supports a smaller loan, so the downpayment rises.

## 5.5 The frictionless benchmark

Before studying what collateral does, we need to know what happens without it. Problem Set 2 asks for this benchmark first: suppose entrepreneurs face no collateral constraint and can borrow any amount at the rate $R$. What is the equilibrium price of land?

### The arbitrage argument

Consider an entrepreneur deciding whether to borrow 1 unit of fruit at date $t$ and use it to buy land. One unit of fruit buys $1/q_t$ units of land. At date $t + 1$ that land yields fruit $a/q_t$ and can be sold for $q_{t+1}/q_t$. She must repay $R$. Her gain per unit borrowed is

$$
\frac{a + q_{t+1}}{q_t} - R .
$$

If this is positive, every unit borrowed makes a profit, so an unconstrained entrepreneur would borrow and buy without limit. That cannot be an equilibrium, because there is only $\bar k$ land. If it is negative, she would buy no land at all, and could even do better by selling land and lending the proceeds. In an equilibrium where entrepreneurs hold some land, the gain must be exactly zero:

$$
a + q_{t+1} = R\,q_t .
$$

The same argument works if she uses her own fruit instead of borrowing: then $R$ is her **opportunity cost**, what she gives up by not lending the fruit. In a **stationary** equilibrium the price is the same every period, $q_t = q_{t+1} = q$, so $a + q = Rq$ and

$$
\boxed{\;q = \frac{a}{R - 1}\;}
$$

This is the answer to Problem Set 2 Question 2(a). It is a familiar formula: the price of an asset that pays $a$ forever, starting next period, discounted at the net interest rate $R - 1$. (Check: $\sum_{s \ge 1} a/R^s = a \cdot \frac{1/R}{1 - 1/R} = a/(R-1)$.)

### Where the land goes

What do landlords do at this price? A landlord who farms one more unit of land gives up selling it. Section 5.6 will show that she farms until $f'(k^L)/R = q_t - q_{t+1}/R$. With the stationary price $q = a/(R-1)$, the right side is $q(1 - 1/R) = q\,(R-1)/R = a/R$. So the landlords' condition is

$$
f'(k^L) = a .
$$

Land is shared so that its last unit produces the same in both technologies. Nothing is wasted: no unit of land could be moved from one group to the other to raise total output. The assumption $f'(\bar k) < a$ guarantees that landlords do not keep all the land, because the marginal product of their last unit, if they farmed everything, would be below $a$.

> **Worked example 5.3: the benchmark in numbers**
>
> In the running example $a = 1$ and $R = 1.1$, so the frictionless price is $q = 1/0.1 = 10$.
>
> Check the arbitrage: buying land at 10 and holding it one period yields $1 + 10 = 11 = 1.1 \times 10$. At a price of 9.5 the return would be $10.5/9.5 = 1.105 > 1.1$, and entrepreneurs would demand unlimited land. At 10.5 it would be $11.5/10.5 = 1.095 < 1.1$, and they would demand none.
>
> Landlords farm until $1.375 - 0.0055\,k^L = 1$, that is $k^L = 0.375/0.0055 = 68.18$ units, leaving entrepreneurs $100 - 68.18 = 31.82$.

Keep these numbers in mind. In Section 5.7 we will compare them with what happens when the collateral constraint binds, and the comparison will hold a surprise.

## 5.6 Landlords and the user cost of land

### Farm it, or sell it and buy it back?

Entrepreneurs' land demand depends on prices. To close the model we need the other side of the market: how much land do landlords want to keep at given prices?

Consider a landlord with $k^L_t$ units of land at date $t$, thinking about one more unit. She has two options.

- **Farm it.** At date $t + 1$ the unit yields $f'(k^L_t)$ extra fruit, and she still owns the land. Measured at date $t$, the fruit is worth $f'(k^L_t)/R$, because fruit at $t + 1$ is worth $1/R$ of fruit today (that is what she could get by lending at $R$).
- **Sell it today and buy it back tomorrow.** She receives $q_t$ now and pays $q_{t+1}$ at date $t + 1$, which is worth $q_{t+1}/R$ today. Net gain today: $q_t - q_{t+1}/R$. At date $t + 1$ she again owns the land, exactly as under the first option.

Both options end with the landlord owning the land at $t + 1$, so they differ only by what they earn in between. The second option's earnings, $q_t - q_{t+1}/R$, are what farming the unit *costs* her: the income she gives up. Economists call this the **opportunity cost** or **user cost** of land, and write it $u_t$, the same letter as the downpayment:

$$
u_t = q_t - \frac{q_{t+1}}{R} .
$$

The landlord farms another unit as long as farming earns more than the user cost. Because her marginal product falls as she farms more, she keeps expanding until the two are equal. That gives the condition in the notes:

$$
\frac{1}{R}\,f'(k^L_t) = q_t - \frac{q_{t+1}}{R} = u_t .
$$

The left side is the landlord's discounted return on her last unit of land. The right side is what she would earn by selling that unit for one period instead.

### The dual role of the user cost

The notes stress that $u_t$ plays two roles at once:

- for **landlords** it is the opportunity cost of farming a unit of land;
- for **entrepreneurs** it is the downpayment they must put up per unit of land they buy.

It is the same number because it is the same transaction seen from two sides. A landlord sells a unit to an entrepreneur for $q_t$ and lends her $q_{t+1}/R$ of that price. Because the constraint binds, the debt due tomorrow is exactly $q_{t+1}$, the value of the unit tomorrow (whether it is repaid in fruit or by handing the land back). So the landlord has in effect sold the unit today and bought it back tomorrow at $q_{t+1}$: she receives $q_t - q_{t+1}/R$ in cash today. The entrepreneur pays exactly that much in cash today.

This double role is what links the two sides of the market. The more land entrepreneurs hold, the less landlords farm, the higher the landlords' marginal product, and therefore the higher the user cost:

$$
u_t = u(k^E_t), \qquad u(k^E) = \frac{1}{R}f'\!\left(\bar k - k^E\right).
$$

Since $f''< 0$, $u$ is an *increasing* function of $k^E$: land becomes dearer to rent, and dearer to buy with a downpayment, as entrepreneurs take more of it. For later use we measure how fast it rises by the **elasticity** of the user cost at a point $k^E$,

$$
\eta = \frac{u'(k^E)\,k^E}{u(k^E)} ,
$$

the percentage rise in the user cost when entrepreneurs' land rises by 1 percent. (The Greek letter $\eta$ is "eta".) A large $\eta$ means landlords are reluctant to give up land: their marginal product climbs steeply as they farm less.

> **Worked example 5.4: the user-cost schedule of the running example**
>
> With $f'(k^L) = 1.375 - 0.0055\,k^L$, $\bar k = 100$ and $R = 1.1$,
>
> $u(k^E) = \dfrac{1.375 - 0.0055(100 - k^E)}{1.1} = \dfrac{0.825 + 0.0055\,k^E}{1.1} = 0.75 + 0.005\,k^E .$
>
> At $k^E = 50$: $u = 0.75 + 0.25 = 1$, slope $u' = 0.005$, so $\eta = 0.005 \times 50 / 1 = 0.25$. A 1 percent rise in entrepreneurs' land (from 50 to 50.5) raises the user cost from 1 to 1.0025, by 0.25 percent.
>
> At $k^E = 0$ (landlords farm everything) the user cost would be 0.75, which is $f'(100)/R = 0.825/1.1$. At $k^E = 100$ it would be 1.25, which is $f'(0)/R = 1.375/1.1$.

### The land price is the present value of user costs

The user cost equation can be read the other way round, as an equation for the price. Rearranged, $q_t = u_t + q_{t+1}/R$. Today's price is today's user cost plus the discounted price tomorrow. Apply the same equation to $q_{t+1}$, then to $q_{t+2}$, and so on:

$$
\begin{aligned}
q_t &= u_t + \frac{q_{t+1}}{R}\\
&= u_t + \frac{1}{R}\left(u_{t+1} + \frac{q_{t+2}}{R}\right) = u_t + \frac{u_{t+1}}{R} + \frac{q_{t+2}}{R^2}\\
&\;\;\vdots\\
&= \sum_{s=0}^{T-1}\frac{u_{t+s}}{R^s} + \frac{q_{t+T}}{R^T} .
\end{aligned}
$$

Each line substitutes the equation once more; nothing is approximated. Now let $T$ grow. If the land price does not grow as fast as $R^T$ forever, the last term shrinks to zero. We assume this **no-bubble condition**: no one pays for land only because they expect someone else to pay ever more for it later. (Exercise 6 shows that without it the price equation alone does not pin down $q_t$.) Then

$$
\boxed{\;q_t = \sum_{s=0}^{\infty}\frac{u_{t+s}}{R^s} = \sum_{s=0}^{\infty}\frac{f'(k^L_{t+s})}{R^{s+1}}\;}
$$

The price of land is the present value of all future user costs. Equivalently, it is the present value of the marginal fruit the land would produce in the hands of *landlords*. That is a striking conclusion. Entrepreneurs are the more productive users, but it is the less productive landlords, who are always willing to buy or sell at the margin, who set the price. And because the price looks forward, anything that is expected to lower entrepreneurs' landholdings in the future lowers the price *today*. This forward-looking price is the channel through which a shock today feeds back into net worth today.

As a check, if the user cost is constant at $u$, the sum is a geometric series: $q = u(1 + 1/R + 1/R^2 + \cdots) = u \cdot \frac{1}{1 - 1/R} = \frac{uR}{R - 1}$. With $u = 1$ and $R = 1.1$, $q = 11$.

## 5.7 The steady state

### Deriving it

The economy is in a **steady state** when nothing changes over time: $q_t = q_{t-1} = q^\ast$ and $k^E_t = k^E_{t-1} = k^{E\ast}$. (The star marks a steady-state value.) We have three equations:

$$
\begin{aligned}
&\text{entrepreneurs:} && \left(q_t - \frac{q_{t+1}}{R}\right)k^E_t = a\,k^E_{t-1},\\
&\text{landlords:} && \frac{1}{R}f'\!\left(\bar k - k^E_t\right) = q_t - \frac{q_{t+1}}{R} = u_t,\\
&\text{collateral:} && b_t = \frac{q_{t+1}k^E_t}{R}.
\end{aligned}
$$

In the entrepreneurs' equation set $k^E_t = k^E_{t-1} = k^{E\ast}$ and divide both sides by $k^{E\ast}$ (positive, because entrepreneurs hold some land). This gives $u^\ast = q^\ast - q^\ast/R = a$. Solving for the price,

$$
q^\ast\,\frac{R - 1}{R} = u^\ast = a
\qquad\Longrightarrow\qquad
q^\ast = \frac{R}{R - 1}\,a .
$$

The steady-state user cost equals the entrepreneurs' productivity. The reason is pure accounting. In a steady state, the net worth from each unit of land, $a$, must pay exactly the downpayment to hold that unit again, $u^\ast$.

The landlords' condition then fixes the allocation of land: $k^{E\ast}$ solves

$$
f'\!\left(\bar k - k^{E\ast}\right) = R\,a .
$$

Since $f'$ is decreasing there is at most one solution, and it lies strictly between $0$ and $\bar k$ exactly when $f'(\bar k) < Ra < f'(0)$ (the running example has $0.825 < 1.1 < 1.375$). Finally, the collateral constraint gives the steady-state debt,

$$
b^\ast = \frac{q^\ast k^{E\ast}}{R} = \frac{a}{R - 1}\,k^{E\ast},
$$

and leverage is

$$
\lambda^\ast = \frac{q^\ast}{u^\ast} = \frac{R}{R - 1} .
$$

The debt formula says $(R - 1)b^\ast = a k^{E\ast}$: in the steady state the whole harvest goes to pay interest, and the principal is rolled over for ever. These are the steady-state formulas of the notes.

> **Worked example 5.5: the steady state of the running example**
>
> With $a = 1$ and $R = 1.1$: $u^\ast = 1$, $q^\ast = 1.1/0.1 = 11$, and $\lambda^\ast = 11$.
>
> Land: $1.375 - 0.0055\,k^L = 1.1$ gives $k^L = 0.275/0.0055 = 50$, so $k^{E\ast} = 50$. Equivalently, $u(k^{E\ast}) = 0.75 + 0.005\,k^{E\ast} = 1$ gives $k^{E\ast} = 50$.
>
> Debt: $b^\ast = 1 \times 50/0.1 = 500$; check $q^\ast k^{E\ast}/R = 550/1.1 = 500$. Interest: $0.1 \times 500 = 50 = a k^{E\ast}$.
>
> Balance sheet of the entrepreneurs at the start of each period, after the harvest: land worth 550 plus harvest 50; debt to repay 550; net worth 50. After rolling over: land 550, new debt 500, equity 50. Leverage $550/50 = 11$. These are the numbers of Worked example 5.1.
>
> The price is also the present value of user costs: $\sum_{s \ge 0} 1/1.1^s = 11$.

### A puzzle, and what the original paper adds

Now compare with the frictionless benchmark of Worked example 5.3. Without the constraint the land price was 10 and entrepreneurs held 31.82 units. With the constraint the price is 11 and entrepreneurs hold 50. The constraint seems to have *raised* both the price and the entrepreneurs' land. That is the opposite of what a borrowing limit should do.

The puzzle points to a gap in the course's stripped-down model, and it is worth understanding. In the constrained steady state an entrepreneur puts down $u^\ast = a$ per unit of land and gets back $a$ in fruit next period (the land itself just repays the loan). Her gross return on her own money is $a/u^\ast = 1$, *less* than the $R = 1.1$ she could earn by lending. In this version of the model she would not want to borrow to the limit at all. The course simply assumes she does, because her technology is "very efficient".

> **Beyond the course: the non-tradable output**
>
> Kiyotaki and Moore close this gap by giving entrepreneurs' land a second output. Each unit of land yields $a$ units of fruit that can be sold, *plus* $c$ units that cannot be sold or pledged and that the entrepreneurs consume themselves. (The paper also makes entrepreneurs more impatient than lenders.) Since only $a$ can be sold or pledged, the budget constraint, the collateral constraint, net worth, and the whole steady state above are unchanged: $q^\ast = aR/(R-1)$, $f'(\bar k - k^{E\ast}) = Ra$.
>
> Two things change. First, the entrepreneur's true return on her downpayment is $(a + c)/a$, which exceeds $R$ exactly when $c > (R - 1)a$. Second, the frictionless benchmark now prices land at $(a + c)/(R - 1)$ and gives landlords land until $f'(k^L) = a + c$.
>
> Under the *same* condition $c > (R-1)a$, which says $a + c > Ra$, the frictionless price exceeds $q^\ast$, and since $f'$ is decreasing landlords farm less land in the benchmark than in the steady state. So whenever entrepreneurs really want to borrow to the limit, the collateral constraint lowers the land price and leaves too much land with the less productive landlords. In the steady state the last unit of land produces $Ra$ for landlords but would produce $a + c$ for entrepreneurs.
>
> In the running example take $c = 0.2$, so $c > 0.1$. The benchmark price is $1.2/0.1 = 12$, landlords farm until $1.375 - 0.0055\,k^L = 1.2$, that is $k^L = 31.82$, and entrepreneurs hold 68.18. The constrained steady state still has $q^\ast = 11$ and $k^{E\ast} = 50$: the price is lower, and 18.18 units of land sit with landlords that would be more productive with entrepreneurs. Each such unit loses $1.2 - 1.1 = 0.1$ fruit per period at the margin.

None of the amplification results below depend on $c$, because $c$ never enters net worth. We use $c$ again only in Section 5.10, to say what amplification does to total output.

## 5.8 Leverage amplifies a shock to net worth

We can now answer Problem Set 2 Question 2(c): what happens to the entrepreneurs' land if their wealth falls by $\Delta W$?

### With prices held fixed

Take prices $q_t$ and $q_{t+1}$ as given for the moment. Land holdings are $k^E_t = n_t/u_t$, so a change $\Delta n$ in net worth changes land holdings by

$$
\Delta k^E_t = \frac{\Delta n}{u_t}
$$

units, and changes the *value* of land held by

$$
q_t\,\Delta k^E_t = \frac{q_t}{u_t}\,\Delta n = \lambda_t\,\Delta n .
$$

Since $\lambda_t > 1$, the value of land held falls by more than net worth. This is the problem set's answer: the reduction in investment is larger than the decrease in wealth "because entrepreneur is leveraging". Each unit of lost net worth was supporting a downpayment, and each downpayment was supporting a loan $\lambda_t - 1$ times its size. When the downpayment goes, the loan goes too.

> **Worked example 5.6: a 1 percent loss with prices fixed**
>
> Start from the steady state of the running example: $n = 50$, $u = 1$, $q = 11$, $\lambda = 11$. Suppose a bad harvest destroys 1 percent of the entrepreneurs' fruit, so net worth falls by $\Delta n = -0.5$ to 49.5.
>
> With prices fixed, land holdings fall by $0.5/1 = 0.5$ units, from 50 to 49.5. The value of land held falls by $11 \times 0.5 = 5.5$, which is $\lambda\,\Delta n$ in absolute size. Borrowing falls by $10 \times 0.5 = 5$: the loss of 0.5 of net worth removes 5 of credit.
>
> Notice the proportions: net worth fell by 1 percent, and land holdings fell by $0.5/50 = 1$ percent as well. At fixed prices, leverage multiplies the shock in *amounts* (a loss of 0.5 removes 5.5 of land value) but not in *percentages*. The percentage amplification comes from prices, next.

### Prices do not stay fixed

The solution to the problem set adds one sentence: a fall in $W$ also lowers both $q_t$ and $q_{t+1}$, and this amplifies the shock. The notes say the same thing in another way: leverage itself changes when productivity falls, because the land price falls and produces a capital loss on the land entrepreneurs already own.

The formula $k^E_t = n_t/u_t$ shows the two places where prices enter.

- **Net worth.** $n_t = (a + q_t)k^E_{t-1} - Rb_{t-1}$ contains today's price $q_t$, multiplied by all the land the entrepreneurs carried in, while the debt $Rb_{t-1}$ was fixed yesterday. A lower $q_t$ is a *capital loss*: it lowers net worth one for one with the value of land held. Because net worth is a thin slice of the balance sheet, a 1 percent fall in $q_t$ removes $\lambda$ percent of net worth. This always amplifies.
- **The downpayment.** $u_t = q_t - q_{t+1}/R$ can move either way. If tomorrow's price falls by more than today's, the downpayment rises and leverage falls, which deepens the cut in land (Exercise 5 has an example). If today's price falls by more, the downpayment falls, land becomes cheaper to hold, and the cut is cushioned.

Which way the downpayment moves is not a matter of opinion. In equilibrium it is fixed by the landlords' condition $u_t = u(k^E_t)$. When entrepreneurs sell land, landlords farm more, their marginal product falls, and the user cost falls. So in the equilibrium of the next section the downpayment channel *cushions* the shock, while the capital loss *amplifies* it. The question is which is stronger.

## 5.9 Prices amplify again: the equilibrium multiplier

### The experiment

The notes describe the experiment in words: suppose that, around the steady state, entrepreneurs suffer a shock to their net worth, for instance because their productivity falls. We make it precise.

- Up to date 0 the economy is in its steady state. Entrepreneurs carry $k^{E\ast}$ units of land into date 0 and owe $Rb_{-1} = q^\ast k^{E\ast}$, a debt contracted when everyone expected the price at date 0 to be $q^\ast$.
- At date 0, by surprise, the harvest is only $a(1 - \Delta)\,k^{E\ast}$: a fraction $\Delta$ of the fruit is lost. This happens once. From then on productivity is back to $a$, and everyone foresees the future correctly.

The shock is to a single harvest, which is the cleanest way to see persistence: anything that lasts beyond date 0 is created by the model, not by the shock. (The notes' version, a fall in $a$ that lasts, is discussed at the end of the section.)

### Three equations

**Date 0.** Entrepreneurs' net worth is

$$
n_0 = \left[a(1 - \Delta) + q_0\right]k^{E\ast} - q^\ast k^{E\ast} = \left[a(1 - \Delta) + q_0 - q^\ast\right]k^{E\ast} .
$$

Read it carefully. Besides the smaller harvest, it contains the gap between the land price that actually prevails, $q_0$, and the price $q^\ast$ the debt was based on. If the price falls, the land carried into date 0 no longer covers the debt, and the difference comes out of net worth: a **capital loss**. Entrepreneurs spend this net worth on downpayments, and the downpayment equals the landlords' user cost, so

$$
u(k^E_0)\,k^E_0 = \left[a(1 - \Delta) + q_0 - q^\ast\right]k^{E\ast} . \tag{A}
$$

**Dates after 0.** From date 1 on there are no surprises. The debt taken at date $t - 1$ was based on the price that actually occurs at date $t$, so it is exactly covered by the land, and net worth is just the harvest, $n_t = a k^E_{t-1}$ (Section 5.4). Hence

$$
u(k^E_t)\,k^E_t = a\,k^E_{t-1}, \qquad t = 1, 2, 3, \ldots \tag{B}
$$

**Prices.** At every date the price is the present value of user costs (Section 5.6):

$$
q_t = \sum_{s=0}^{\infty}\frac{u(k^E_{t+s})}{R^s} . \tag{C}
$$

Now see the loop. Equation (A) says how much land entrepreneurs can hold at date 0, given $q_0$. Equation (B) says how that land holding shapes the whole future path $k^E_1, k^E_2, \ldots$. Equation (C) says what that future path implies for the price $q_0$. And $q_0$ appears back in (A). The equilibrium is a value of $k^E_0$ that is consistent with itself all the way round the loop.

### Linearising around the steady state

For a small shock we can solve the loop by hand. Measure every variable by its percentage deviation from the steady state:

$$
x_t = \frac{k^E_t - k^{E\ast}}{k^{E\ast}}, \qquad \hat q_t = \frac{q_t - q^\ast}{q^\ast}, \qquad \hat n_0 = \frac{n_0 - n^\ast}{n^\ast},
$$

where $n^\ast = a k^{E\ast}$ is steady-state net worth. A hat means "percentage deviation". When the shock is small all these deviations are small, and we use two approximations, each dropping only terms that are products of two small numbers.

First, the user cost. A first-order Taylor expansion around $k^{E\ast}$ gives $u(k^{E\ast}(1 + x)) \approx u^\ast + u'(k^{E\ast})\,k^{E\ast}x = u^\ast(1 + \eta x)$, using the definition of the elasticity $\eta$ at the steady state.

Second, the downpayment bill. Multiplying, $u(k^E_t)\,k^E_t \approx u^\ast(1 + \eta x_t)\,k^{E\ast}(1 + x_t) = u^\ast k^{E\ast}\left(1 + (1 + \eta)x_t + \eta x_t^2\right)$, and we drop the tiny $\eta x_t^2$. Recall that $u^\ast = a$. So

$$
u(k^E_t)\,k^E_t \approx a k^{E\ast}\left(1 + (1 + \eta)\,x_t\right).
$$

A sanity check with the running example: at $k^E = 49$, $x = -0.02$, the exact bill is $(0.75 + 0.245) \times 49 = 48.755$, and the approximation gives $50(1 - 1.25 \times 0.02) = 48.75$.

### After date 0: the law of motion

Put the approximation into (B) and divide both sides by $a k^{E\ast}$:

$$
1 + (1 + \eta)\,x_t = 1 + x_{t-1}
\qquad\Longrightarrow\qquad
x_t = \rho\,x_{t-1}, \qquad \rho = \frac{1}{1 + \eta} .
$$

Every period the deviation shrinks by the factor $\rho$, which lies between 0 and 1 because $\eta > 0$. Repeating, $x_t = \rho^t x_0$. Hold on to this; it is the persistence result of Section 5.10.

### The price, given the path

Put $u(k^E_{t+s}) \approx a(1 + \eta x_{t+s})$ into (C). The steady-state part of the sum is $\sum_s a/R^s = q^\ast$, so the deviation is

$$
q_t - q^\ast \approx \sum_{s=0}^{\infty}\frac{a\eta\,x_{t+s}}{R^s} = a\eta\,x_t\sum_{s=0}^{\infty}\left(\frac{\rho}{R}\right)^s = a\eta\,x_t\,\frac{R}{R - \rho},
$$

using $x_{t+s} = \rho^s x_t$ and the geometric series (it converges because $\rho/R < 1$). Dividing by $q^\ast = aR/(R - 1)$,

$$
\hat q_t = \frac{\eta(R - 1)}{R - \rho}\,x_t .
$$

The price falls when entrepreneurs' land falls, and in proportion to it.

### Date 0: closing the loop

Now put everything into (A). Divide (A) by $a k^{E\ast}$. The left side is $1 + (1 + \eta)x_0$. On the right, $q_0 - q^\ast = a\eta x_0 R/(R - \rho)$, so the right side is $1 - \Delta + \eta R x_0/(R - \rho)$. Hence

$$
\left[(1 + \eta) - \frac{\eta R}{R - \rho}\right]x_0 = -\Delta .
$$

The bracket simplifies. Since $R - \rho = R - \frac{1}{1 + \eta} = \frac{R(1 + \eta) - 1}{1 + \eta}$,

$$
(1 + \eta) - \frac{\eta R(1 + \eta)}{R(1 + \eta) - 1}
= (1 + \eta)\,\frac{R(1 + \eta) - 1 - \eta R}{R(1 + \eta) - 1}
= \frac{(1 + \eta)(R - 1)}{R(1 + \eta) - 1} .
$$

Therefore

$$
x_0 = -\Delta\,\frac{R(1 + \eta) - 1}{(1 + \eta)(R - 1)} .
$$

One last rewriting makes the economics visible. The numerator is $(R - 1) + R\eta$, and dividing it by $R - 1$ gives $1 + \eta R/(R - 1) = 1 + \lambda^\ast\eta$, where $\lambda^\ast = R/(R - 1)$ is steady-state leverage. We have proved the central result of the chapter.

> **Theorem 5.1 (the amplification multiplier)**
>
> Suppose the economy is in its steady state and at date 0 entrepreneurs unexpectedly lose a fraction $\Delta$ of their harvest, for that date only. Let $\eta$ be the elasticity of the user cost at the steady state, $\lambda^\ast = R/(R-1)$ steady-state leverage, and $\rho = 1/(1 + \eta)$. To first order in $\Delta$:
>
> (i) entrepreneurs' land at date 0 falls by $x_0 = -M\Delta$, with multiplier $M = \dfrac{1 + \lambda^\ast\eta}{1 + \eta}$;
>
> (ii) their net worth at date 0 falls by $\hat n_0 = -(1 + \lambda^\ast\eta)\,\Delta$;
>
> (iii) the land price at date 0 falls by $\hat q_0 = -\eta\Delta$;
>
> (iv) afterwards $x_t = \rho^t x_0$ and $\hat q_t = \dfrac{\eta(R - 1)}{R - \rho}\,x_t$ for every $t \ge 0$.

*Hypotheses, stated plainly.* $f'' < 0$ makes $u$ increasing, so $\eta > 0$; for a general $f$, $\eta = -f''(k^{L\ast})\,k^{E\ast}/f'(k^{L\ast})$ (in the running example $0.0055 \times 50/1.1 = 0.25$). We also assume that an equilibrium exists near the steady state and that the price path has no bubble. Both can fail for large shocks (see the warning below).

**Proof.** Part (i) and part (iv) were derived above. For (iii), put $x_0$ into the price formula: $\hat q_0 = \frac{\eta(R-1)}{R - \rho}x_0 = \frac{\eta(R - 1)(1 + \eta)}{R(1 + \eta) - 1}\cdot\left(-\Delta\,\frac{R(1 + \eta) - 1}{(1 + \eta)(R - 1)}\right) = -\eta\Delta$, since everything else cancels. For (ii), $n_0 - n^\ast = (-a\Delta + q_0 - q^\ast)k^{E\ast}$. Dividing by $n^\ast = a k^{E\ast}$ gives $\hat n_0 = -\Delta + (q_0 - q^\ast)/a = -\Delta + \hat q_0\,q^\ast/a = -\Delta + \lambda^\ast\hat q_0$, because $q^\ast/a = q^\ast/u^\ast = \lambda^\ast$. With (iii), $\hat n_0 = -\Delta - \lambda^\ast\eta\Delta$. ∎

### Reading the multiplier

Each piece of $M = (1 + \lambda^\ast\eta)/(1 + \eta)$ is one of the channels we met in Section 5.8.

- **Numerator: net worth.** Net worth falls by $\Delta$ because of the lost fruit, *plus* $\lambda^\ast\eta\Delta$ because of the capital loss. The land price falls by the fraction $\eta\Delta$ (that is, $100\,\eta\Delta$ percent), and a price fall hits net worth $\lambda^\ast$ times as hard in proportion, because net worth is only $1/\lambda^\ast$ of the land's value. This is Chapter 1's arithmetic of leverage again, now applied to a falling asset price.
- **Denominator: the cheaper downpayment.** As entrepreneurs sell land, the user cost falls, so each unit of net worth buys more land. To first order, land falls by $\hat n_0/(1 + \eta)$ rather than by $\hat n_0$.

The capital loss always wins. Since leverage is above one, $1 + \lambda^\ast\eta > 1 + \eta$, so $M > 1$: in equilibrium the entrepreneurs' land falls by a *larger percentage* than the harvest they lost. With prices held fixed (Section 5.8) the percentages were equal. The extra is created by the land market.

Two limits show how the parts fit. If $\eta = 0$, landlords will absorb or release any quantity of land at the same user cost, the price never moves, and $M = 1$: leverage alone, no price amplification. As $R$ approaches 1, steady-state leverage $\lambda^\ast = R/(R - 1)$ grows without bound, and so does $M$. Cheap credit means high leverage, and high leverage means strong amplification (Exercise 13).

> **Worked example 5.7: the multiplier in the running example**
>
> Parameters: $R = 1.1$, so $\lambda^\ast = 11$; $\eta = 0.25$, so $\rho = 0.8$. The shock: $\Delta = 0.01$, a loss of 1 percent of one harvest, which is 0.5 units of fruit.
>
> Multiplier: $M = (1 + 11 \times 0.25)/(1 + 0.25) = 3.75/1.25 = 3$. So $x_0 = -3$ percent: land falls from 50 to about 48.5.
>
> Net worth: $\hat n_0 = -3.75$ percent, from 50 to about 48.125. Split it: the lost fruit is $0.5$. The price falls by $\eta\Delta = 0.25$ percent, from 11 to about 10.9725, a fall of 0.0275 per unit of land. On 50 units that is a capital loss of $1.375$. Total $0.5 + 1.375 = 1.875 = 3.75$ percent of 50. The capital loss is almost three times the original loss.
>
> Check the price formula of part (iv): $\eta(R - 1)/(R - \rho) = 0.025/0.3 = 1/12$, and $(1/12) \times (-3\%) = -0.25\%$.
>
> Compare with Worked example 5.6, which held prices fixed: there land fell by 0.5 units, 1 percent. In equilibrium it falls by about 1.5 units, three times as much.
>
> The exact equilibrium, found by solving equations (A), (B) and (C) numerically without approximation, gives $k^E_0 = 48.424$, $q_0 = 10.9708$ and $n_0 = 48.042$, so land falls by 3.15 percent and the price by 0.27 percent. The linear answer is accurate to about a twentieth of the effect. As a check on the exact numbers, the downpayment bill $u(48.424) \times 48.424 = 0.99212 \times 48.424 = 48.042$ equals net worth.

### The geometry of amplification

Why does a small loss move the equilibrium so far? Draw both sides of equation (A) as functions of $k^E_0$. The left side, $u(k^E_0)k^E_0$, is the net worth *needed* to hold $k^E_0$ units of land. The right side is the net worth *available*. It also rises with $k^E_0$, because the more land entrepreneurs hold at date 0, the higher the path of future user costs, the higher $q_0$, and the smaller the capital loss.

<!-- visual:f5-3 -->

In the figure the two curves cross at $k^E_0 = 50$ before the shock. The shock lowers the "available" curve by 0.5 at every point. The new crossing is about 1.5 units to the left, because the two curves are nearly parallel. At the steady state the "needed" curve has slope $u^\ast + u'(k^{E\ast})k^{E\ast} = a(1 + \eta) = 1.25$. The "available" curve has slope $k^{E\ast}\,dq_0/dk^E_0 = a\eta R/(R - \rho) = 0.25 \times 1.1/0.3 = 0.917$. A vertical shift of 0.5 between lines whose slopes differ by $1.25 - 0.917 = 0.333$ moves their crossing by $0.5/0.333 = 1.5$ units. Amplification is strong whenever a fall in land holdings destroys almost as much net worth (through the price) as it frees up (through smaller downpayments).

> **Warning: how far the linear answer can be trusted**
>
> Theorem 5.1 is a first-order approximation, as in Kiyotaki and Moore's own analysis. It is accurate only for small shocks, and "small" shrinks as the multiplier grows. The following checks are the author's, computed with the exact equations (A), (B), (C) and a user cost that is linear in $k^E$ with elasticity $\eta$ at the steady state. In the running example ($M = 3$) an equilibrium close to the steady state exists for harvest losses up to somewhere between 4 and 5 percent; at a 4 percent loss the exact fall in land is 16.2 percent against a linear 12 percent. With $R = 1.05$ and $\eta = 1$ ($\lambda^\ast = 21$, $M = 11$) the threshold falls to between 0.15 and 0.2 percent. Beyond the threshold the two curves of the figure no longer cross near the steady state: the capital losses are too large to be absorbed.
>
> The exact model has a second, very different solution too. If everyone expects entrepreneurs to be wiped out, landlords farm all the land, the user cost stays at $u(0)$, and the land price is $u(0)R/(R-1)$, which is $8.25$ in the running example. At that price the entrepreneurs' land does not cover their debt of 550 (their net worth is $(1 + 8.25 - 11) \times 50 = -87.5$ even with no shock), so they are indeed wiped out. The expectation fulfils itself. The course, like the paper, studies the solution near the steady state, and so do we.

### A fall in productivity that lasts

The notes add one more remark: in the steady state $q^\ast = aR/(R - 1)$, so if productivity $a$ itself falls, the land price falls with it. A lasting fall in $a$ therefore produces a capital loss even before entrepreneurs sell any land: in the running example, a permanent 1 percent fall in $a$ lowers the steady-state price by 1 percent, from 11 to 10.89. On 50 units of land that is a loss of 5.5, eleven percent of net worth, on top of the 1 percent of lost fruit. This is why the notes conclude that the fall in $q$ "further amplifies the shock to $a$". How large the full effect is depends on the transition path to the new steady state, which this chapter does not solve; the multiplier of Theorem 5.1 applies only to the one-period shock. A one-period loss of fruit is a mild shock, and even it is amplified threefold.

## 5.10 Persistence

### The shock outlives itself

The notes' last point about the model is the simplest. Because productivity fell at date 0, entrepreneurs enter date 1 with less land, and therefore with less net worth: $n_1 = a k^E_0 < a k^{E\ast}$. With less net worth they hold less land at date 1, so they enter date 2 with less net worth, and so on. The shock does not die out immediately; it propagates to the following periods.

Equation (B) is the exact statement, $u(k^E_t)k^E_t = a k^E_{t-1}$, and Theorem 5.1(iv) is its solution to first order:

$$
x_t = \rho^t x_0, \qquad \rho = \frac{1}{1 + \eta} .
$$

Why does the deviation shrink at all, rather than staying for ever? Because land is cheap while entrepreneurs hold little of it. With $k^E_t$ below $k^{E\ast}$, landlords farm more land, their marginal product is low, and so is the downpayment. Dividing (B) by $u(k^E_t)\,k^E_{t-1}$ gives $k^E_t/k^E_{t-1} = a/u(k^E_t)$, which exceeds 1 whenever $u(k^E_t) < a$, that is, whenever $k^E_t < k^{E\ast}$: each unit of land carried in yields a harvest that pays the downpayment on more than one unit next period. Entrepreneurs rebuild their land holdings a little each period. The more sensitive the user cost (larger $\eta$), the cheaper land gets when they are short of it, and the faster they recover.

Two summaries of persistence are useful.

- The **half-life** $h$ is the number of periods for the deviation to halve: $\rho^h = 1/2$, so $h = \ln 2/\ln(1 + \eta)$.
- The **cumulative deviation** adds the percentage shortfall over all periods: $\sum_{t \ge 0} x_t = x_0/(1 - \rho) = x_0(1 + \eta)/\eta$.

The price follows the same path, since $\hat q_t$ is proportional to $x_t$.

> **Worked example 5.8: the path after a 1 percent loss**
>
> Running example, $\Delta = 0.01$, $\rho = 0.8$. Linear: $x_t = -3\% \times 0.8^t$, so $k^E_t = 50(1 + x_t)$, and $\hat q_t = x_t/12$, so $q_t = 11(1 + \hat q_t)$.
>
> Exact: equation (B) with $u(k) = 0.75 + 0.005k$ reads $0.005\,(k^E_t)^2 + 0.75\,k^E_t - k^E_{t-1} = 0$, a quadratic in $k^E_t$. Its positive root is $k^E_t = \left(\sqrt{0.5625 + 0.02\,k^E_{t-1}} - 0.75\right)/0.01$. Starting from $k^E_0 = 48.424$: $0.02 \times 48.424 = 0.96848$, $\sqrt{1.53098} = 1.23733$, so $k^E_1 = 48.733$.
>
> | date $t$ | linear $k^E_t$ | exact $k^E_t$ | linear $q_t$ | exact $q_t$ |
> |---|---|---|---|---|
> | 0 | 48.500 | 48.424 | 10.9725 | 10.9708 |
> | 1 | 48.800 | 48.733 | 10.9780 | 10.9766 |
> | 2 | 49.040 | 48.982 | 10.9824 | 10.9812 |
> | 3 | 49.232 | 49.183 | 10.9859 | 10.9850 |
> | 4 | 49.386 | 49.345 | 10.9887 | 10.9879 |
> | 5 | 49.508 | 49.475 | 10.9910 | 10.9903 |
>
> Half-life: $\ln 2/\ln 1.25 = 0.6931/0.2231 = 3.11$ periods. Cumulative shortfall: $-3\% \times 1.25/0.25 = -15$ percent, that is, the 1 percent loss of one harvest costs the entrepreneurs the equivalent of 15 percent of their land for one period, spread over many periods.
>
> In the exact path the ratio of successive deviations, for example $(50 - 48.733)/(50 - 48.424) = 0.804$, is close to $\rho = 0.8$.

<!-- visual:f5-4 -->

The figure plots the paths of Worked example 5.8 together with two comparisons. The flat line is what happens if all prices, including the user cost, are held fixed: land falls by 1 percent and never recovers, because nothing makes land cheaper for the entrepreneurs. The shallowest curve is what happens if the user cost adjusts but the capital loss is switched off, that is, if the debt had been written so as to absorb the fall in $q_0$: land falls by $\Delta/(1 + \eta) = 0.8$ percent and recovers at rate $\rho$. The full equilibrium combines both: the capital loss makes the dip three times deeper than with fixed prices, and the falling user cost pulls it back.

The interactive lets you change the shock, the elasticity and the interest rate. It shows the multiplier, the split of the net-worth loss into lost fruit and capital loss, and the exact and linear paths side by side.

<!-- visual:i5-1 -->

Try three things. Lower $R$ towards 1.02 and watch leverage and the multiplier climb, and the exact solution disappear for quite small shocks. Raise $\eta$ and notice a trade-off: the impact gets larger but the recovery faster. Set $\eta$ close to 0.05 and see the multiplier shrink towards 1 (price amplification nearly vanishes) while persistence becomes very long.

### What it does to output

Exam 1 of the course describes the Kiyotaki-Moore mechanism as one in which temporary shocks to technology or net worth generate large, persistent fluctuations in output and asset prices. We have seen the asset prices. Output needs the non-tradable output $c$ of Section 5.7, because only then is moving land from entrepreneurs to landlords costly.

> **Beyond the course: the output cost of misallocation**
>
> Total output from land held at date $t$ is $Y_{t+1} = (a + c)\,k^E_t + f(\bar k - k^E_t)$. Moving a small amount of land $dk$ from entrepreneurs to landlords changes it by $\left[(a + c) - f'(k^L)\right]dk$. Near the steady state $f'(k^L) = Ra$, so each unit moved costs $a + c - Ra$, positive exactly when $c > (R - 1)a$.
>
> In the running example with $c = 0.2$ the cost is $1.2 - 1.1 = 0.1$ per unit per period. To first order, the 1.5 units moved at date 0 cost 0.15 of output at date 1, then $0.15 \times 0.8 = 0.12$ at date 2, and so on, $0.15/(1 - 0.8) = 0.75$ in total. That exceeds the original loss of 0.5 units of fruit, and it arrives *after* the shock is over. (Exercise 15 shows that its present value at date 0 is exactly 0.5.)

## 5.11 Assumptions, limits and the crisis

The model is deliberately small, so it is worth listing what it assumes and what each assumption buys.

- **Debt is fixed in fruit.** The repayment $Rb_{-1}$ does not fall when land prices fall. This is what turns a price fall into a capital loss for the borrower. If repayments were instead indexed to the land price, the lender would bear the capital loss, and only the cushioned response $\Delta/(1 + \eta)$ would remain (Exercise 14).
- **Entrepreneurs borrow to the limit.** The course assumes it; the original paper justifies it with the non-tradable output $c$ and impatient entrepreneurs (Section 5.7).
- **The interest rate is exogenous.** Lenders have deep pockets at the rate $R$. In a fuller model the interest rate would respond to the shock, and monetary policy could lean against it; Part 2 of the course studies such policy in other models.
- **Perfect foresight after a single surprise.** Everyone knows the future from date 0 on. With repeated shocks, lenders would price the risk of further falls, and the collateral constraint itself would become tighter in bad times. (Chapter 1's value-at-risk rule, which lowers leverage when volatility rises, is a version of that.)
- **Local results.** Theorem 5.1 is a linear approximation that is accurate only for small shocks, and for high leverage only very small shocks (the warning in Section 5.9).

What survives all these simplifications is the logic of the exam item: a temporary shock to net worth, passed through a collateral constraint and a forward-looking asset price, produces a fall in land holdings and land prices that is larger than the shock, and that lasts.

> **Beyond the course: houses as collateral**
>
> Replace "land" by "houses" and "entrepreneurs" by "households with mortgages", and the model describes a mechanism much discussed after 2007. Mortgages are collateralised loans; a fall in house prices reduces the equity of every leveraged homeowner; lower equity limits new borrowing; and forced or discouraged purchases depress prices further. Chapter 1 met the same loop in banks' balance sheets, as fire sales. The Kiyotaki-Moore model shows that the loop needs neither banks nor panic, only collateral, leverage and a forward-looking price. Many countries now regulate the *loan-to-value ratio* of mortgages, the fraction $\theta$ of a house's value that may be borrowed; Exercise 16 shows how a lower $\theta$ reduces leverage in the model. These remarks are the author's, not claims made in the course.

## 5.12 Exercises

Unless an exercise says otherwise, "the running example" means $\bar k = 100$, $a = 1$, $R = 1.1$, $f'(k^L) = 1.375 - 0.0055\,k^L$, so that $u(k^E) = 0.75 + 0.005\,k^E$, with steady state $q^\ast = 11$, $k^{E\ast} = 50$, $b^\ast = 500$, $\eta = 0.25$.

1. **(Concept)** (Adapted from Exam 1.) (a) Explain why the collateral constraint values the land at $q_{t+1}$ rather than $q_t$. (b) For a given amount of land $k^E_t$, which of the following increases the most an entrepreneur can borrow: a higher interest rate, a higher price of land tomorrow, a higher price of land today? (c) For a given net worth $n_t$, does a higher price of land *today* (with $q_{t+1}$ unchanged) raise or lower the land she can buy?
2. **(Computation)** Entrepreneurs carry $k^E_{t-1} = 40$ units of land into date $t$ and owe $Rb_{t-1} = 410$. Productivity is $a = 1$, $R = 1.1$, and $q_t = q_{t+1} = 11$. Find their net worth, the downpayment per unit of land, the land they buy, the new loan, their assets and their leverage. Check the budget constraint in its net-purchase form.
3. **(Computation)** (Adapted from Problem Set 2.) In an economy without collateral constraints, $a = 0.9$ and $R = 1.06$. (a) Find the stationary equilibrium price of land. (b) Show that at a price of 14 entrepreneurs would demand unlimited land, and at 16 none. (c) Landlords have $f'(k^L) = 1.5 - 0.01\,k^L$ and $\bar k = 100$. Check the assumption $f'(\bar k) < a$ and find how the land is shared. (d) Verify that the price equals the present value of $a$ received every period from the next one on.
4. **(Computation)** (Adapted from Problem Set 2.) An entrepreneur with wealth $W_t = 30$ faces $q_t = 25$, $q_{t+1} = 26$ and $R = 1.1$, and borrows to the limit. Find the downpayment per unit of land, the maximum land she can buy, her loan, her assets and her leverage. Check that the collateral constraint holds with equality.
5. **(Computation)** (Adapted from Problem Set 2.) Continue Exercise 4. (a) Her wealth falls by 3, prices unchanged. By how much do her land holdings fall, in units and in value? Express the value as a multiple of the loss. (b) Suppose instead that, with wealth 27, prices also fall to $q_t = 24$ and $q_{t+1} = 24.75$. Find her land and leverage, and explain why leverage fell. (c) Repeat (b) with $q_t = 24$ and $q_{t+1} = 25.3$. What is different?
6. **(Derivation)** (a) Starting from $u_t = q_t - q_{t+1}/R$, show by repeated substitution that $q_0 = \sum_{s=0}^{T-1} u_s/R^s + q_T/R^T$. (b) With $R = 1.1$, the user cost is 1 at dates 0, 1, 2 and 0.9 at every date from 3 on. Assuming no bubble, find $q_3$ and $q_0$. (c) Show that $q_t = 11 + B\cdot 1.1^t$ satisfies $q_t - q_{t+1}/1.1 = 1$ for every constant $B$. For $B = 0.5$, find $q_0$ and $q_{10}$, and explain which condition rules this path out.
7. **(Derivation)** An economy has $\bar k = 100$, $a = 0.8$, $R = 1.05$ and $f'(k^L) = 2.1 - 0.021\,k^L$. (a) Find $u^\ast$, $q^\ast$, $k^{E\ast}$, $b^\ast$ and $\lambda^\ast$, and check that the interest on the debt equals the harvest. (b) Find the user-cost schedule $u(k^E)$ and its elasticity at the steady state. (c) Compute the multiplier $M$ of Theorem 5.1. What does the warning in Section 5.9 say about using it here?
8. **(Concept)** (Adapted from Exam 1.) Which statement best describes the amplification mechanism of Kiyotaki and Moore? (a) Temporary shocks to asset prices can generate large, persistent fluctuations in output. (b) Temporary shocks to technology or net worth can generate large, persistent fluctuations in output and asset prices. (c) The borrowing constraint limits the amount of debt and therefore makes amplification less severe. (d) None of the above. Explain what is wrong with each statement you reject.
9. **(Computation)** In an economy like the running example but with $\eta = 0.5$ (and $R = 1.1$), entrepreneurs lose 2 percent of one harvest. Use Theorem 5.1 to find $M$, $x_0$, $\hat n_0$, $\hat q_0$, $\rho$, $x_1$, $x_2$, and the half-life. Compare $x_0$ with the running example's response to the same shock.
10. **(Proof)** Prove that for every $R > 1$ and $\eta > 0$ the multiplier $M = (1 + \lambda^\ast\eta)/(1 + \eta)$ satisfies $1 < M < \lambda^\ast$, that it increases with $\eta$, and that it decreases with $R$. What are its limits as $\eta \to 0$ and as $\eta \to \infty$?
11. **(Proof)** Suppose the user cost has constant elasticity, $u(k^E) = a\,(k^E/k^{E\ast})^{\eta}$. Show that after date 0 the log-deviation $\ln(k^E_t/k^{E\ast})$ shrinks by exactly the factor $\rho = 1/(1 + \eta)$ each period, with no approximation. Is the running example's user cost of this form?
12. **(Computation)** In the running example the exact equilibrium after a 1 percent loss has $k^E_0 = 48.424$. (a) Use the quadratic law of motion to compute $k^E_1$, $k^E_2$ and $k^E_3$. (b) Compute the ratios of successive deviations from 50. (c) Show that the derivative of the law of motion at $k^E = 50$ is exactly 0.8, and explain why the ratios approach it.
13. **(Application)** Keep $\eta = 0.25$ and compare $R = 1.05$, $R = 1.1$ and $R = 1.25$. For each find $\lambda^\ast$, $M$, $\hat q_0$ per unit of $\Delta$ and $\rho$. Which of these depend on $R$? What does the comparison suggest about periods of very low interest rates?
14. **(Concept)** (a) What happens to $M$, $\hat q_0$ and $\rho$ as $\eta \to 0$? Interpret: why is there no price amplification, and why does the shock never die out? (b) Suppose the debt due at date 0 were indexed to the land price, so that entrepreneurs owe $q_0 k^{E\ast}$ instead of $q^\ast k^{E\ast}$. Redo the date-0 equation and find $x_0$ to first order. Compute it for the running example with $\Delta = 0.01$. (c) Which single assumption is responsible for amplification beyond the cushioned response?
15. **(Application)** (Beyond the course.) Add the non-tradable output $c = 0.2$ to the running example. (a) Check that entrepreneurs want to borrow to the limit. (b) Find the output cost per period of each unit of land moved from entrepreneurs to landlords near the steady state. (c) Using the linear response to a 1 percent harvest loss, find the output loss at dates 1, 2 and 3, and the total over all dates. (d) Show that the present value at date 0 of these losses, discounting at $R$, equals 0.5.
16. **(Application)** (Beyond the course.) Suppose lenders accept only a fraction $\theta$ of tomorrow's land value: $Rb_t \le \theta q_{t+1}k^E_t$, with $0 < \theta \le 1$. (a) Find the downpayment per unit of land and show that, with the constraint binding at $t - 1$ and correct foresight, net worth is $n_t = a k^E_{t-1} + (1 - \theta)q_t k^E_{t-1}$. (b) Derive the steady-state price and leverage $\lambda^\ast = R/(R - \theta)$. (c) With $a = 1$, $R = 1.1$ and $\theta = 0.8$, compute $q^\ast$, the downpayment and $\lambda^\ast$. (d) With prices fixed, how much land value is lost per unit of net worth lost? Compare with $\theta = 1$.
17. **(Derivation)** (a) Derive the half-life $h = \ln 2/\ln(1 + \eta)$ and the cumulative deviation $\sum_{t \ge 0}x_t = x_0(1 + \eta)/\eta$. (b) Show that the cumulative deviation equals $-\Delta(1 + \lambda^\ast\eta)/\eta$ and that its size falls as $\eta$ rises, even though the impact $|x_0|$ rises. (c) Compute $h$ and the cumulative deviation for $\Delta = 0.01$, $R = 1.1$, and $\eta = 0.25$ and $\eta = 0.5$.

### Solutions

> **Solution 5.1**
>
> (a) The loan is repaid at date $t + 1$. If the entrepreneur does not repay, the lender takes the land *then*, and it is worth $q_{t+1}$ per unit then. What the land was worth when the loan was made is irrelevant to what the lender can recover.
>
> (b) The maximum loan is $b_t = q_{t+1}k^E_t/R$. It rises with $q_{t+1}$, falls with $R$, and does not depend on $q_t$. Only a higher price of land tomorrow increases it, which is the answer in the exam.
>
> (c) Land bought is $k^E_t = n_t/(q_t - q_{t+1}/R)$. A higher $q_t$ with $q_{t+1}$ fixed raises the downpayment, so she buys *less* land. Today's price makes land dearer; it only helps through net worth, if she already owns land.

> **Solution 5.2**
>
> Net worth: $n_t = (a + q_t)k^E_{t-1} - Rb_{t-1} = 12 \times 40 - 410 = 480 - 410 = 70$.
>
> Downpayment: $u_t = 11 - 11/1.1 = 11 - 10 = 1$. Land bought: $k^E_t = 70/1 = 70$. New loan: $b_t = q_{t+1}k^E_t/R = 10 \times 70 = 700$. Assets: $11 \times 70 = 770$. Leverage: $770/70 = 11$, which is also $q_t/u_t$.
>
> Check: net purchase $q_t(k^E_t - k^E_{t-1}) = 11 \times 30 = 330$; harvest plus net borrowing $40 + (700 - 410) = 40 + 290 = 330$. ✓ The entrepreneurs started this date with less debt than their land could support ($410 < 11 \times 40 = 440$), which is why their net worth exceeds the harvest by 30 and they expand.

> **Solution 5.3**
>
> (a) Stationary arbitrage: $a + q = Rq$, so $q = a/(R - 1) = 0.9/0.06 = 15$.
>
> (b) At $q = 14$ the gross return on land is $(0.9 + 14)/14 = 14.9/14 = 1.0643 > 1.06$: every unit borrowed at 1.06 earns a profit, so demand is unlimited. At $q = 16$ it is $16.9/16 = 1.05625 < 1.06$: lending beats buying land, so demand is zero. (Here tomorrow's price is taken equal to today's, as in a stationary equilibrium.)
>
> (c) $f'(100) = 1.5 - 1 = 0.5 < 0.9$. ✓ Landlords farm until $f'(k^L) = a$: $1.5 - 0.01\,k^L = 0.9$, so $k^L = 60$ and entrepreneurs hold 40.
>
> (d) $\sum_{s \ge 1} 0.9/1.06^s = 0.9 \cdot \frac{1/1.06}{1 - 1/1.06} = \frac{0.9}{0.06} = 15$. ✓

> **Solution 5.4**
>
> Borrowing per unit: $q_{t+1}/R = 26/1.1 = 23.636$. Downpayment: $u_t = 25 - 26/1.1 = (27.5 - 26)/1.1 = 15/11 \approx 1.364$.
>
> Maximum land: $k_t = W_t/u_t = 30 \times 11/15 = 22$. Loan: $b_t = 26 \times 22/1.1 = 520$. Assets: $25 \times 22 = 550$. Leverage: $550/30 = 18.33$, equal to $q_t/u_t = 25 \times 11/15 = 55/3$.
>
> Collateral: $Rb_t = 1.1 \times 520 = 572 = q_{t+1}k_t = 26 \times 22$. ✓ Equivalently (the problem set's route), she can buy land worth $W_t + q_{t+1}k_t/R$, so $q_t k_t = W_t + q_{t+1}k_t/R$, which rearranges to the same $k_t = W_t/(q_t - q_{t+1}/R)$.

> **Solution 5.5**
>
> (a) $\Delta k = -3/u_t = -3 \times 11/15 = -2.2$ units, from 22 to 19.8. Value: $25 \times 2.2 = 55 = (55/3) \times 3$, that is, leverage times the loss. A loss of 3 removes land worth 55.
>
> (b) Downpayment: $24 - 24.75/1.1 = 24 - 22.5 = 1.5$. Land: $27/1.5 = 18$, a fall of 4 units from 22, almost twice the 2.2 of part (a). Leverage: $24/1.5 = 16$, down from 18.33. Tomorrow's price fell by $1.25/26 = 4.8$ percent, today's by $1/25 = 4$ percent. Because collateral is valued at tomorrow's price, borrowing per unit fell more than the purchase price, so the downpayment rose from 1.364 to 1.5.
>
> (c) Downpayment: $24 - 25.3/1.1 = 24 - 23 = 1$. Land: $27/1 = 27$, *more* than the original 22. Leverage: $24/1 = 24$. Now today's price fell more than tomorrow's, the downpayment fell, and the price change cushioned the loss of wealth. Which case occurs is settled in equilibrium by the landlords' user cost (Section 5.8). Note that here $W$ is taken as given; in the model, a fall in $q_t$ would also reduce the wealth of an entrepreneur who already owns land.

> **Solution 5.6**
>
> (a) From $u_t = q_t - q_{t+1}/R$, $q_t = u_t + q_{t+1}/R$. Apply it at $t = 0$: $q_0 = u_0 + q_1/R$. Apply it at $t = 1$ inside: $q_0 = u_0 + (u_1 + q_2/R)/R = u_0 + u_1/R + q_2/R^2$. Each substitution adds one discounted user cost and pushes the price one period further; after $T$ steps $q_0 = \sum_{s=0}^{T-1}u_s/R^s + q_T/R^T$. (Formally, by induction on $T$.)
>
> (b) From date 3 on the user cost is constant at 0.9, so $q_3 = 0.9 \times 1.1/0.1 = 9.9$. Then $q_0 = 1 + 1/1.1 + 1/1.21 + q_3/1.331 = 1 + 0.909091 + 0.826446 + 7.438017 = 10.173554$.
>
> (c) $q_t - q_{t+1}/1.1 = 11 + B\cdot 1.1^t - 10 - B\cdot 1.1^{t+1}/1.1 = 1$. ✓ For $B = 0.5$: $q_0 = 11.5$ and $q_{10} = 11 + 0.5 \times 1.1^{10} = 11 + 0.5 \times 2.59374 = 12.2969$. Here $q_T/R^T = 11/1.1^T + 0.5 \to 0.5 \ne 0$: the no-bubble condition fails. The extra 0.5 is paid only because the buyer expects to resell at a price that grows at the interest rate for ever; nothing in the land's fruit justifies it.

> **Solution 5.7**
>
> (a) $u^\ast = a = 0.8$. $q^\ast = aR/(R - 1) = 0.8 \times 1.05/0.05 = 16.8$. Landlords: $f'(k^L) = Ra = 0.84$, so $2.1 - 0.021\,k^L = 0.84$ and $k^L = 1.26/0.021 = 60$, $k^{E\ast} = 40$. Debt: $b^\ast = a k^{E\ast}/(R - 1) = 32/0.05 = 640$; check $q^\ast k^{E\ast}/R = 672/1.05 = 640$. Leverage: $\lambda^\ast = 1.05/0.05 = 21$. Interest: $0.05 \times 640 = 32 = a k^{E\ast}$. ✓
>
> (b) $u(k^E) = f'(100 - k^E)/1.05 = (2.1 - 2.1 + 0.021\,k^E)/1.05 = 0.02\,k^E$. At 40 it equals 0.8 ✓. Since $u$ is proportional to $k^E$, its elasticity is $\eta = 0.02 \times 40/0.8 = 1$.
>
> (c) $M = (1 + 21 \times 1)/(1 + 1) = 11$. In proportional terms this economy is the one in the warning of Section 5.9, rescaled ($u/a = k^E/k^{E\ast}$ in both). The warning found that an equilibrium near the steady state exists there only for harvest losses below about 0.15 to 0.2 percent. So the multiplier 11 describes only very small shocks; for larger ones the linear formula is not reliable.

> **Solution 5.8**
>
> The answer is (b). In the model the initial disturbance is a shock to productivity or to entrepreneurs' net worth. The collateral constraint turns it into a larger fall in land holdings, the land price falls with them, and the effects last because net worth is rebuilt only slowly.
>
> (a) is wrong because the asset price is not the source of the shock: it responds to the shock to net worth, and it is the *combination* of price and net-worth movements that matters. (c) is wrong because the borrowing constraint is the very source of amplification. Without it (the frictionless benchmark of Section 5.5) the land price is set by arbitrage and a loss of entrepreneurs' wealth would not force them to sell land. (d) is wrong because (b) is right.

> **Solution 5.9**
>
> $\lambda^\ast = 11$. $M = (1 + 11 \times 0.5)/(1 + 0.5) = 6.5/1.5 = 4.333$. With $\Delta = 0.02$: $x_0 = -4.333 \times 2\% = -8.667\%$.
>
> $\hat n_0 = -(1 + 5.5) \times 2\% = -13\%$, and indeed $-13\%/1.5 = -8.667\%$. $\hat q_0 = -0.5 \times 2\% = -1\%$.
>
> $\rho = 1/1.5 = 2/3$. $x_1 = -8.667\% \times 2/3 = -5.778\%$, $x_2 = -3.852\%$. Half-life: $\ln 2/\ln 1.5 = 0.6931/0.4055 = 1.71$ periods.
>
> Running example with the same shock: $x_0 = -3 \times 2\% = -6\%$. The more elastic user cost gives a larger impact (the price falls more, so the capital loss is larger) but a faster recovery.

> **Solution 5.10**
>
> Write $\lambda = \lambda^\ast = R/(R - 1) > 1$.
>
> $M > 1$: $M - 1 = \frac{1 + \lambda\eta - 1 - \eta}{1 + \eta} = \frac{(\lambda - 1)\eta}{1 + \eta} > 0$.
>
> $M < \lambda$: $\lambda - M = \frac{\lambda + \lambda\eta - 1 - \lambda\eta}{1 + \eta} = \frac{\lambda - 1}{1 + \eta} > 0$.
>
> Increasing in $\eta$: by the quotient rule $\frac{dM}{d\eta} = \frac{\lambda(1 + \eta) - (1 + \lambda\eta)}{(1 + \eta)^2} = \frac{\lambda - 1}{(1 + \eta)^2} > 0$.
>
> Decreasing in $R$: $M$ increases with $\lambda$ (its numerator does, for $\eta > 0$), and $\lambda = R/(R - 1) = 1 + 1/(R - 1)$ decreases as $R$ rises.
>
> Limits: as $\eta \to 0$, $M \to 1$; as $\eta \to \infty$, $M = (1/\eta + \lambda)/(1/\eta + 1) \to \lambda$. So the multiplier lies between "no price amplification" (1) and "full leverage" ($\lambda^\ast$).

> **Solution 5.11**
>
> Equation (B) becomes $a\,(k^E_t/k^{E\ast})^{\eta}\,k^E_t = a\,k^E_{t-1}$. Divide by $a k^{E\ast}$: $(k^E_t/k^{E\ast})^{1 + \eta} = k^E_{t-1}/k^{E\ast}$. Take logarithms: $(1 + \eta)\ln(k^E_t/k^{E\ast}) = \ln(k^E_{t-1}/k^{E\ast})$, so $\ln(k^E_t/k^{E\ast}) = \rho\,\ln(k^E_{t-1}/k^{E\ast})$ exactly. No step drops any term.
>
> The running example has $u(k^E) = 0.75 + 0.005\,k^E$, which is not a power of $k^E$, so its path is only approximately geometric (Exercise 12). With $\eta = 1$, the constant-elasticity form is $u = a\,k^E/k^{E\ast}$, which is the linear schedule of Exercise 7: that economy's path is exactly geometric in logs.

> **Solution 5.12**
>
> (a) The law of motion is $k^E_t = \left(\sqrt{0.5625 + 0.02\,k^E_{t-1}} - 0.75\right)/0.01$.
>
> $k^E_1$: $0.5625 + 0.96848 = 1.53098$, square root $1.237328$, so $k^E_1 = 48.7328$.
>
> $k^E_2$: $0.5625 + 0.974656 = 1.537156$, square root $1.239821$, so $k^E_2 = 48.9821$.
>
> $k^E_3$: $0.5625 + 0.979642 = 1.542142$, square root $1.241830$, so $k^E_3 = 49.1830$.
>
> (b) Deviations from 50: 1.5760, 1.2672, 1.0179, 0.8170. Ratios: $1.2672/1.5760 = 0.804$, $1.0179/1.2672 = 0.803$, $0.8170/1.0179 = 0.803$.
>
> (c) Differentiate: $\frac{dk^E_t}{dk^E_{t-1}} = \frac{1}{0.01}\cdot\frac{0.02}{2\sqrt{0.5625 + 0.02\,k^E_{t-1}}} = \frac{1}{\sqrt{0.5625 + 0.02\,k^E_{t-1}}}$. At 50 this is $1/\sqrt{1.5625} = 1/1.25 = 0.8$. Near the steady state the map is close to its tangent line, so successive deviations shrink by close to 0.8. Since the ratio is slightly above 0.8 for $k^E < 50$ (the square root is smaller there), the exact path recovers slightly more slowly than the linear one.

> **Solution 5.13**
>
> | $R$ | $\lambda^\ast = R/(R-1)$ | $M = (1 + 0.25\lambda^\ast)/1.25$ | $\hat q_0/\Delta$ | $\rho$ |
> |---|---|---|---|---|
> | 1.05 | 21 | 5 | $-0.25$ | 0.8 |
> | 1.10 | 11 | 3 | $-0.25$ | 0.8 |
> | 1.25 | 5 | 1.8 | $-0.25$ | 0.8 |
>
> For example at $R = 1.05$: $M = (1 + 5.25)/1.25 = 5$. Only leverage and the multiplier depend on $R$; the percentage price fall $-\eta\Delta$ and the persistence $\rho = 1/(1 + \eta)$ do not. The same price fall does more damage when leverage is high, because net worth is a thinner slice of the land's value.
>
> The comparison suggests that when interest rates are low, steady-state leverage in this model is high and a given shock to net worth is amplified more (author's interpretation, beyond the course; the model takes $R$ as fixed and does not describe how leverage builds up over time).

> **Solution 5.14**
>
> (a) As $\eta \to 0$: $M \to 1$, $\hat q_0 = -\eta\Delta \to 0$, and $\rho \to 1$. A zero elasticity means landlords will take or give up any amount of land at the same user cost, so the price never moves and there is no capital loss: only the fixed-price effect $x_0 = -\Delta$ remains. But nothing makes land cheaper when entrepreneurs are short of it, so they never rebuild: $k^E_t/k^E_{t-1} = a/u = 1$. The shock is permanent.
>
> (b) Date-0 net worth becomes $n_0 = [a(1 - \Delta) + q_0]k^{E\ast} - q_0 k^{E\ast} = a(1 - \Delta)k^{E\ast}$: the price no longer appears. Linearising the left side as before, $1 + (1 + \eta)x_0 = 1 - \Delta$, so $x_0 = -\Delta/(1 + \eta)$. Running example: $-1\%/1.25 = -0.8\%$, against $-3\%$ with debt fixed in fruit.
>
> (c) The capital loss exists because the debt is fixed in fruit while the collateral's value moves. Remove that and the response is cushioned rather than amplified.

> **Solution 5.15**
>
> (a) Entrepreneurs' return on their downpayment is $(a + c)/a = 1.2 > R = 1.1$; equivalently $c = 0.2 > (R - 1)a = 0.1$. ✓
>
> (b) Near the steady state $f'(k^L) = Ra = 1.1$, so each unit moved costs $(a + c) - Ra = 1.2 - 1.1 = 0.1$ per period.
>
> (c) Linear response: $k^E_t - 50 = -1.5 \times 0.8^t$. Output from land held at date $t$ is harvested at $t + 1$, so the losses are $0.1 \times 1.5 = 0.15$ at date 1, $0.12$ at date 2, $0.096$ at date 3. Total: $0.15/(1 - 0.8) = 0.75$.
>
> (d) Present value at date 0: $\sum_{t \ge 0} \frac{0.15 \times 0.8^t}{1.1^{t+1}} = \frac{0.15}{1.1}\cdot\frac{1}{1 - 0.8/1.1} = \frac{0.15}{1.1 - 0.8} = \frac{0.15}{0.3} = 0.5$. So the output lost through misallocation, valued at date 0, equals the fruit lost in the original shock. (That the two are equal is a coincidence of these numbers, not a general result.)

> **Solution 5.16**
>
> (a) Borrowing per unit is $\theta q_{t+1}/R$, so the downpayment is $q_t - \theta q_{t+1}/R$. If the constraint bound at $t - 1$ with correct foresight, $Rb_{t-1} = \theta q_t k^E_{t-1}$, and $n_t = (a + q_t)k^E_{t-1} - \theta q_t k^E_{t-1} = a k^E_{t-1} + (1 - \theta)q_t k^E_{t-1}$. The part of the land that could not be pledged is now the entrepreneurs' own.
>
> (b) Steady state: $(q - \theta q/R)k = ak + (1 - \theta)qk$. Divide by $k$ and collect the $q$ terms: $q(1 - \theta/R - 1 + \theta) = a$, that is $q\,\theta(1 - 1/R) = a$, so $q^\ast = aR/(\theta(R - 1))$. Leverage: $\lambda^\ast = q^\ast/(q^\ast - \theta q^\ast/R) = 1/(1 - \theta/R) = R/(R - \theta)$.
>
> (c) $q^\ast = 1.1/(0.8 \times 0.1) = 13.75$. Downpayment: $13.75 \times (1 - 0.8/1.1) = 13.75 \times 0.272727 = 3.75$. Leverage: $13.75/3.75 = 3.667 = 1.1/0.3$. Check (b): $3.75 = 1 + 0.2 \times 13.75$. ✓
>
> (d) With prices fixed, each unit of net worth lost removes land worth $\lambda^\ast = 3.667$, against 11 when $\theta = 1$. A lower loan-to-value ratio makes balance sheets less sensitive to net-worth losses. (The landlords' side, and therefore the steady-state allocation of land, also changes with $\theta$; this exercise does not use the running example's landlord schedule.)

> **Solution 5.17**
>
> (a) $x_h = \rho^h x_0 = x_0/2$ requires $(1 + \eta)^{-h} = 1/2$, so $h\ln(1 + \eta) = \ln 2$. Cumulative: $\sum_{t \ge 0}\rho^t x_0 = x_0/(1 - \rho)$, and $1 - \rho = \eta/(1 + \eta)$, so the sum is $x_0(1 + \eta)/\eta$.
>
> (b) Substituting $x_0 = -\Delta(1 + \lambda^\ast\eta)/(1 + \eta)$: the sum is $-\Delta(1 + \lambda^\ast\eta)/\eta = -\Delta(1/\eta + \lambda^\ast)$, whose size falls as $\eta$ rises. Meanwhile $|x_0| = M\Delta$ rises with $\eta$ (Exercise 10). A steeper user cost deepens the first-period fall but speeds the recovery by more.
>
> (c) $\eta = 0.25$: $h = 0.6931/0.2231 = 3.11$; cumulative $-1\% \times (4 + 11) = -15\%$. $\eta = 0.5$: $h = 0.6931/0.4055 = 1.71$; cumulative $-1\% \times (2 + 11) = -13\%$.

## 5.13 Summary

Kiyotaki and Moore's economy has one durable asset, land, and two kinds of user. Productive entrepreneurs must borrow to buy land, and lenders lend only against the land's value when the loan falls due: $Rb_t \le q_{t+1}k^E_t$. Borrowing to the limit, entrepreneurs spend their whole net worth on downpayments $u_t = q_t - q_{t+1}/R$, so their land holdings are $k^E_t = n_t/u_t$ and their leverage is $\lambda_t = q_t/u_t$. With prices fixed, a loss of net worth reduces the value of land held by $\lambda_t$ times the loss (Problem Set 2).

Landlords farm until their discounted marginal product equals the user cost, which is the same number as the entrepreneurs' downpayment. The land price is the present value of future user costs, so it looks forward. In the steady state $u^\ast = a$, $q^\ast = aR/(R-1)$ and $\lambda^\ast = R/(R-1)$; without collateral constraints the price would be set by arbitrage, $q = a/(R - 1)$ in the course's version.

A one-period loss of a fraction $\Delta$ of entrepreneurs' fruit lowers the land price, and because debts were fixed before the price fell, entrepreneurs suffer a capital loss that hits their net worth $\lambda^\ast$ times as hard. To first order land holdings fall by $M\Delta$ with $M = (1 + \lambda^\ast\eta)/(1 + \eta) > 1$, and the deviation then shrinks by $\rho = 1/(1 + \eta)$ per period, because entrepreneurs start each period with net worth equal to last period's harvest. In the running example a 1 percent loss cuts land by 3 percent, with a half-life of about three periods.

- The collateral constraint makes net worth the binding limit on investment: $k^E_t = n_t/(q_t - q_{t+1}/R)$.
- Leverage multiplies wealth losses into larger losses of assets; with prices fixed, by $\lambda_t = q_t/u_t$.
- The land price is the present value of user costs, so a lower expected path of land holdings lowers it today.
- Capital losses on land already held amplify the shock: $\hat n_0 = -(1 + \lambda^\ast\eta)\Delta$ and $x_0 = -M\Delta$.
- Lower net worth today means less land tomorrow: the shock persists, decaying at rate $\rho = 1/(1 + \eta)$.
- The results are local: the higher the leverage, the smaller the shocks the linear formulas can describe.

## Sources

- MIT OpenCourseWare, 14.02 Principles of Macroeconomics, Spring 2014: [course page](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/).
- Lecture notes for sessions 1 to 7, "Macroeconomics and the Financial Crisis": the section "Borrowing with collateral, leverage and the amplification and persistence of real shocks" (a model of entrepreneurs and landlords, the entrepreneurs' budget and collateral constraints, borrowing and leverage, landlords and the user cost, the steady state, leverage and amplification of shocks, persistence). The notes cite N. Kiyotaki and J. Moore, "Credit Cycles", *Journal of Political Economy*, 1997. The household balance-sheet example earlier in the same notes underlies the leverage definition recalled from Chapter 1.
- 14.02 Spring 2014 Problem Set 2, Question 2 "The Amplification Mechanism", and its solutions: the frictionless benchmark price (Section 5.5), the maximum land purchase given wealth (Section 5.4), and the effect of a fall in wealth (Section 5.8). Exercises 3, 4 and 5 are adapted from it.
- 14.02 Spring 2014 Exam 1, the two multiple-choice items on Kiyotaki and Moore (1997): Exercises 1 and 8 are adapted from them, and Section 5.10 paraphrases the exam's description of the mechanism.
- Supplementary: N. Kiyotaki and J. Moore, "Credit Cycles", *Journal of Political Economy* 105(2), 1997, 211–248, for the non-tradable output, impatient entrepreneurs and first-order analysis mentioned in Sections 5.7 and 5.9.
- Beyond the course (author-built): the running example and all its numbers; the linearised derivation of Theorem 5.1 in the course's notation and the decomposition of the multiplier; the exact (nonlinear) solutions, the existence thresholds and the self-fulfilling collapse in the warning of Section 5.9; the output cost of misallocation; the loan-to-value extension; and Exercises 2, 6, 7 and 9 to 17.
