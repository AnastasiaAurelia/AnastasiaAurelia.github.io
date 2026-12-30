## 6.1 The biggest program, and why it seems to be going broke

Social Security is the largest program the United States government runs. Lecture 11 opens by noting that its annual spending is slightly larger than military spending, and that the two together dwarf everything else in the budget. It has existed since Franklin Roosevelt's New Deal in the 1930s, it worked for about seventy years, and it now appears to be heading for insolvency. Since 2000 the question of what to do about it has been part of every presidential campaign.

The public argument, as the lecture summarizes it, rests on three claims that everybody seems to repeat:

1. **"The return is terrible."** A young worker today can expect a return of less than 2 percent a year on her Social Security taxes. Any bond or stock offers more, so the program should be stopped or *privatized*: the taxes should go into personal accounts invested in the market. This was President George W. Bush's position.
2. **"It is the baby boomers' fault."** The system worked for decades; what changed is that the enormous post-war generation is about to retire, and there will not be enough young workers to support it.
3. **"Privatization is logically impossible."** The taxes of today's young workers are paid out immediately to today's retirees. If the young keep their taxes in private accounts, who pays the old? This was Al Gore's position, and Lecture 11 says later Democrats said similar things.

The lecturer's verdict is that all three contain some truth but are, on the whole, substantially wrong, and that the confusion disappears once you look at the program with the present value tools of the previous chapters. This chapter does exactly that, in three stages that follow Lectures 11, 12 and 13.

First, a piece of accounting. A pay-as-you-go pension scheme that was started generously must make later generations lose, and we can compute how much, without any economic model at all. Second, an economic model in which time goes on forever: the **overlapping generations model** of Allais and Samuelson, which the course augments with land. In it the interest rate is not given but determined in equilibrium, and Social Security itself moves it. At first sight the model requires solving infinitely many supply-equals-demand equations; we will see why, in the course's words, the whole analysis reduces to one equation. Third, the same model applied to demography: does a growing population rescue Social Security, and will the stock market fall when the baby boomers retire?

## 6.2 What Social Security does

### From a prefunded plan to pay-as-you-go

The Social Security Act was signed by Roosevelt in 1935 (a historical date supplied by the author, beyond the course). The course's Lecture 11 overview speaks of the system's creation in 1938 by Roosevelt and his Secretary of Labor, Frances Perkins, the first woman in a U.S. Cabinet, and its stylized example starts the system in 1938.

The original idea was **prefunding**. Many young people, the lecture explains, lacked the foresight to save for old age, and in the late 1930s the old were the most destitute Americans. So the young would be *forced* to save: their taxes would be invested in U.S. Treasury bonds, accumulate interest, and pay for their own retirement. A retiree with an average working history would receive, every year for the rest of her life, about 40 percent of the average wage of current workers.

In the first years, taxes came in and almost no one was retired, so a fund piled up. Perkins argued that this made no sense in the middle of the Depression, with destitute old people all around. Give the young workers' money to the old people now; when today's young are old, the next young generation will pay them. After resisting for a while, Roosevelt agreed, and the system became **pay-as-you-go**: the money coming in from current workers is paid directly to current retirees. That one decision is the key to everything that follows.

### Taxes

The program's formal name is Old Age, Survivors and Disability Insurance. At the time of the lecture the payroll tax was 12.4 percent of wages, of which something like 1.8 percentage points financed the disability part. The tax applied only up to a cap, then \$106,800 a year; above the cap no further Social Security tax was due. The lecture notes that 94 percent of workers earn below the cap, and that removing the cap would give high earners, who already face a high income-tax rate, a combined marginal rate above 50 percent.

### Benefits

The benefit rule is more interesting than the tax rule. For every year of your working life the administration records your **relative wage**, your wage divided by the economy-wide average wage in that year. It then averages your 35 best relative-wage years. When you reach the benefit age (historically 65, now being raised to 67), you are paid a *fraction of the average wage at that time*, and the fraction depends on your average relative wage through a concave function: its slope is 0.9 for the lowest earners, then drops to 0.32, then to 0.15, and beyond about twice the average wage it is flat. A lifetime-average worker (relative wage 1) receives about 44 percent of the current average wage. A worker whose relative wage averaged 0.1 receives about 9 percent of it.

After the first year of retirement the benefit is indexed to inflation, not to wages. Wages usually grow faster than prices, so an average retiree who starts at 44 percent of the current average wage is down to about 36 percent of it by age 85.

The lecture lists what this design insures you against:

- **Living too long.** The payments continue as long as you live. This is the main insurance in the program; a student in the lecture names it immediately.
- **Inflation.** Benefits are indexed to prices.
- **Falling behind.** The first benefit is a fraction of the *current* average wage. If the young prosper, the old share in it; if the young do badly, the old's benefits fall too. Every generation is "in it together".
- **Low lifetime earnings.** Because the benefit function is concave, low earners get a far better deal per dollar of tax than high earners. Social Security redistributes from the rich to the poor.

There are other rules. Retiring early reduces each payment by an actuarial adjustment intended to leave the average person with the same total. A spouse married for more than ten years may take either her own benefit or 50 percent of the spouse's, whichever is larger.

The longevity insurance is genuinely hard to buy privately. A private company selling you an annuity that pays until you die faces two problems, the lecture explains: you must trust that the company will still exist decades later, and the company fears *adverse selection*, that the customers most eager to buy are those whose families live to 100. So private annuities are priced as if everyone will live very long, and are bad deals for the average person.

### The size of the program

The lecture's figures for 2005: 157 million workers paying in, 48 million beneficiaries, contributions of \$593 billion a year, and a trust fund of roughly \$2 trillion. Administrative costs are less than 1 percent of benefits, so the system is, in the lecturer's words, perhaps the most efficiently run program the government has ever devised. Whatever is wrong with it, it is not that money is being wasted.

### The balance arithmetic

Nothing in the rules connects the tax to the benefit. The tax is 12.4 percent of the wage of each worker; the benefit is about 40 percent of the average wage for each retiree. In a pay-as-you-go system the books balance in a year only if

$$
\tau\, N_w\, \bar w = \beta\, N_r\, \bar w ,
$$

where $\tau$ is the tax rate, $\beta$ the benefit as a fraction of the average wage $\bar w$, $N_w$ the number of workers and $N_r$ the number of retirees. Cancelling $\bar w$, balance requires

$$
\tau = \frac{\beta}{N_w / N_r} .
$$

With three workers per retiree, $\tau = 0.4/3 \approx 13.3$ percent, close to the actual 12.4 percent; equivalently $3 \times 12.4 = 37.2$ percent, close to 40. Lecture 11 infers that the system "must have assumed" about three young workers for every old person. With two workers per retiree, balance would need $\tau = 0.4/2 = 20$ percent, while the actual tax raises only $2 \times 12.4 = 24.8$ percent of a wage per retiree against a promise of 40. The current surplus will therefore turn into a large deficit when the ratio falls, *provided the rules stay the same*.

So it is not surprising that the system can drift out of balance. But the lecture promises a much more fundamental reason for the low returns, which has nothing to do with the worker-to-retiree ratio. That is the subject of Section 6.3.

### Two views of the same program

Lecture 11 sets out the two political positions fairly.

The Democratic view: Social Security is the most successful program ever devised. It helps the poor, redistributes on the basis of lifetime earnings, shares risk between generations, protects against long life and inflation, and makes it impossible to blunder away your retirement money through bad investments.

The Republican view: the program is much less good than it sounds. There are **no property rights**: no one can say what they will receive, the benefits are a vague promise that Congress can cut, and they are not yours. There is **no transparency**: an ordinary person planning for retirement cannot find the *market value today* of her future benefits, which is the one number she needs to decide how much to save. The **redistribution is hidden**: a high earner cannot find out his effective tax rate, the fraction of his taxes that is a transfer to others. The **returns are low**, far below what the stock market offers. And there is **no choice** of investments.

Students in the lecture add another criticism: because benefits last for life, groups with shorter life expectancy get a worse deal. Men live about six years less than women; historically black men lived shorter lives still, so a black man with the same earnings as a white man received a worse deal.

Asked whether a market value for a lifetime benefit can even exist, the lecturer answers that it can: a security paying, say, 1 percent of all benefits that today's 70-year-olds will ever receive is perfectly well defined and could trade, and his own reform proposal (which this course presents in Lecture 24 and this textbook in Chapter 10) uses securities of that kind.

## 6.3 Where the low returns come from

### The parable of the mother's operation

Lecture 11 explains the low returns with a parable that has nothing to do with baby booms. An old mother needs a life-saving operation costing a large sum; call it 100. She has no money and asks her daughter. The daughter pays, but reasons: my mother made possible not only my life but my daughter's, my granddaughter's and so on, so why should I alone pay? When I am old, I will ask my daughter to do the same for me, and she can make the same argument to hers. Every generation agrees, forever.

Who paid for the operation? Each daughter gives 100 when young and receives 100 when old, so it looks as if no one lost anything. The catch, which a student points out in the lecture, is the *time* between giving and receiving. Suppose that over one generation (say 40 years) money invested at the real interest rate doubles. By the rule of 72, doubling in 40 years is a rate of about $72/40 = 1.8$ percent a year, a plausible real rate. Then each daughter, measured in present value at the moment she pays, gives 100 and receives something worth $100/2 = 50$. Her loss is 50.

Now measure every daughter's loss at the date of the operation. The first daughter's loss of 50 occurs at the operation date. The granddaughter's loss is also 50 in her own terms, but it happens one generation later, so at the operation date it is worth $50/2 = 25$. The next is worth $12.5$, then $6.25$, and so on:

$$
50 + 25 + 12.5 + 6.25 + \cdots = 50\cdot\frac{1}{1 - \tfrac12} = 100 .
$$

The operation was paid for in full, by all the descendants together, each making the same sacrifice in her own terms.

> **Theorem 6.1 (an inherited gift is paid for exactly by the generations that pass it on)**
>
> Let $R > 1$ be the gross interest factor per generation (one unit invested when young becomes $R$ units when old). Generation 0 receives a gift $B$. Every generation $k = 1, 2, 3, \ldots$ gives $B$ to its parent when young and receives $B$ from its child when old. Then each generation $k \ge 1$ loses $B(1 - 1/R)$ in present value at the date it pays, and the present values of all these losses, measured at the date of the original gift, add up to exactly $B$.

**Proof.** Generation $k$ pays $B$ now and receives $B$ one generation later, worth $B/R$ now; its loss is $B - B/R = B(1 - 1/R)$. Generation $k$ pays $k - 1$ generations after the original gift, so at the gift date its loss is worth $B(1 - 1/R)R^{-(k-1)}$. Because $R > 1$, the ratio $1/R$ lies strictly between 0 and 1 and the geometric series converges:

$$
\sum_{k=1}^{\infty} B\Big(1 - \frac1R\Big)R^{-(k-1)} = B\Big(1 - \frac1R\Big)\cdot\frac{1}{1 - 1/R} = B . \qquad\blacksquare
$$

With $R = 2$ and $B = 100$ the theorem gives the losses $50, 25, 12.5, \ldots$ of the parable.

> **Worked example 6.1: a smaller gift at a lower interest rate**
>
> Suppose the gift is $B = 60$ and money grows by half over a generation, $R = 1.5$. Each later generation pays 60 when young and gets back 60 when old, worth $60/1.5 = 40$ at the date it pays. Its loss in its own terms is $60 - 40 = 20$.
>
> At the date of the original gift the losses are worth $20$, $20/1.5 = 13.33$, $20/1.5^2 = 8.89$, $20/1.5^3 = 5.93$, and so on. Their sum is $20/(1 - 1/1.5) = 20/(1/3) = 60$, exactly the gift.
>
> Sanity check on the formula of Theorem 6.1: $B(1 - 1/R) = 60\cdot\tfrac13 = 20$.

Why can no generation simply stop? Suppose, the lecture says, that generation 10 has never heard of the original mother and sees no reason to keep paying for her long-ago operation. A student supplies the answer: generation 10 does not pay the original mother. It pays *its own* mother. Stopping does not undo the original gift; it simply makes the stopping generation's mother the one who gave and never got back. So nobody wants to be the generation that stops.

The parable is the Social Security story in miniature. The first retirees received benefits without having paid taxes. Every later generation loses in present value, and the losses are exactly the debt service on that original gift.

### Wage growth: the return equals the growth of wages

The parable gives every generation a return of zero: pay 100, get 100. Real wages grow, so let us make it more realistic. Each worker pays a fixed fraction $\tau$ of her wage. With a stable population (one worker per retiree), what she receives when old is what the next young worker pays, $\tau$ times the next generation's wage.

> **Proposition 6.2 (the return on pay-as-you-go)**
>
> In a balanced pay-as-you-go system with a constant tax rate, suppose wages grow by the factor $G$ per generation and the number of workers grows by the factor $N$ per generation (the number of retirees in each period equals the previous period's number of workers). Then each generation's gross return on its contributions, per generation, is $GN$: the growth factor of the total wage bill.

**Proof.** A generation of $L$ workers earning wage $w$ pays $\tau w L$ in total. One generation later, the workers number $NL$ and earn $Gw$, and their taxes $\tau\, Gw\, NL$ are all paid to the $L$ retirees. The ratio of what the generation receives to what it paid is $\tau G w N L/(\tau w L) = GN$. $\blacksquare$

With a stable population ($N = 1$), the return is the growth rate of wages. Lecture 11 puts historical real wage growth at 1 to 2 percent a year, which is exactly where the forecast "less than 2 percent" return comes from. It is low compared with the interest rate, and *that* is why every generation is losing.

For a numerical check, take real wage growth of 1.5 percent a year and 30 years between paying and receiving. Then $G = 1.015^{30} = 1.5631$, so a contribution of 12 returns $12 \times 1.5631 = 18.76$. At a real interest rate of 3 percent a year the same 12 would have grown to $12 \times 1.03^{30} = 29.13$.

### Did the baby boom cause the problem?

Lecture 11 then asks whether the baby boom makes things worse. Return to the parable with one person per generation, each paying 1 when young and needing 1 when old. Suddenly a generation of two daughters is born. When they are young, each pays 1, so they pay 2 while their single mother needs only 1. If the extra 1 is invested at the interest rate (in the parable, it doubles over a generation), it is worth 2 when the boomers retire. They then need 2. The next generation is small again and pays 1. The system has $1 + 2 = 3$ available against obligations of 2. It runs a *surplus*, not a deficit.

The boomers were young before they were old, and while young they paid in more than was needed. That is the current trust-fund surplus. Far from causing the problem, the lecturer argues, the baby boom *postponed* it. (The argument assumes the surplus really is invested and earns interest. If it is spent on something else, the 2 is not there.)

What else delayed the reckoning? Historically there were three, four or five workers per retiree, not two. One reason: women surged into the labor force, while their mothers, who had not worked, drew only half their husbands' benefits; working daughters will draw full benefits of their own. People also live longer now. The stable state the economy is converging to, with about two workers per retiree, is much less favorable.

### A decade-by-decade model, and who gained

Lecture 11 then builds a model the problem set asks students to work through with realistic numbers. Here is a version, with the lecture's parameters. People are economically active from age 20 to 80, in six decades. In each of the four working decades (their 20s to 50s) they pay a tax of 12. In each of the two retired decades (their 60s and 70s) they receive a benefit of 24. Every cohort is the same size. The books balance every decade: four working cohorts pay $4 \times 12 = 48$ and two retired cohorts receive $2 \times 24 = 48$.

Suppose the system starts in 1940 and is pay-as-you-go from the start. Label each cohort by the decade in which it was born. In the 1940s the cohort born in the 1870s is in its 70s and the one born in the 1880s is in its 60s; both collect benefits without ever having paid. The cohort born in the 1890s is in its 50s, pays once, then collects twice. Here are the undiscounted totals each cohort pays and receives:

| birth decade | taxes paid | benefits received | net (no discounting) |
|---|---|---|---|
| 1870 | 0 | 24 | 24 |
| 1880 | 0 | 48 | 48 |
| 1890 | 12 | 48 | 36 |
| 1900 | 24 | 48 | 24 |
| 1910 | 36 | 48 | 12 |
| 1920 and later | 48 | 48 | 0 |

At a zero interest rate every cohort from the 1920s on breaks even, and the early cohorts receive pure gifts. With a positive interest rate, the later cohorts lose. The lecture takes a rate of 15 percent per *decade* (about 1.4 percent a year) and measures everything from age 10. A full-contribution cohort pays 12 one, two, three and four decades after age 10, and receives 24 five and six decades after:

$$
\begin{aligned}
\text{PV of taxes} &= \frac{12}{1.15} + \frac{12}{1.15^2} + \frac{12}{1.15^3} + \frac{12}{1.15^4} = 34.26,\\
\text{PV of benefits} &= \frac{24}{1.15^5} + \frac{24}{1.15^6} = 22.31 .
\end{aligned}
$$

The cohort loses $34.26 - 22.31 = 11.95$, about 35 percent of what it pays in. The lecture rounds this to 11 out of 34, a loss of roughly a third, and reports that the same computation with realistic numbers for the U.S. economy gives a loss of around 25 percent. Between a quarter and a third of each generation's Social Security taxes, in other words, are not lost through waste but used to pay off the original gift.

The early cohorts' accounts, also at age 10 and 15 percent per decade, are:

| birth decade | net present value at age 10 |
|---|---|
| 1870 | +10.38 |
| 1880 | +22.31 |
| 1890 | +15.45 |
| 1900 | +7.56 |
| 1910 | −1.52 |
| 1920 and later | −11.95 |

For example, the 1890 cohort pays 12 in its 50s (four decades after age 10) and receives 24 in its 60s and 70s, so its account is $-12/1.15^4 + 24/1.15^5 + 24/1.15^6 = -6.86 + 11.93 + 10.38 = 15.45$.

<!-- visual:f6-1 -->

The figure shows these cohort accounts as bars, positive for the first four cohorts and negative ever after. Notice that the sum of all bars must be zero, in a sense the next theorem makes precise. That is the lecturer's "distributive law of arithmetic": write the transfers in a table with cohorts as rows and dates as columns. Every column sums to zero because the system balances each decade. So the rows, which are the generations' accounts, must also sum to zero. Because the first few rows are hugely positive, all the later rows must be negative.

> **Theorem 6.3 (generational accounts sum to zero)**
>
> Let $x_{c,d}$ be the net payment (benefit minus tax) to cohort $c$ at date $d$, discounted to a common date. Suppose the system balances at every date, $\sum_c x_{c,d} = 0$ for each $d$, and suppose the double series converges absolutely, $\sum_{c}\sum_{d} |x_{c,d}| < \infty$. Then the present values of the cohorts' accounts sum to zero: $\sum_c \big(\sum_d x_{c,d}\big) = 0$.

**Proof.** For an absolutely convergent double series, the sum does not depend on the order of summation. (This is the discrete form of Fubini's theorem. Split each term into its positive part and its negative part. Each of the two resulting double series has nonnegative terms and a finite total, and a double series of nonnegative terms has the same total whichever way it is added up, rows first or columns first. Subtracting the two totals then gives the same answer in either order.) Summing by columns gives $\sum_d \sum_c x_{c,d} = \sum_d 0 = 0$, so summing by rows gives 0 as well. $\blacksquare$

When is the series absolutely convergent? In the decade model at most six cohorts are active at any date, each paying or receiving at most 24. Discounted to 1940 at 15 percent per decade, the entries at date $d$ (counted in decades after 1940) are at most $24/1.15^{d}$ in size, so $\sum_c\sum_d|x_{c,d}| \le 6\cdot 24\sum_{d\ge 0} 1.15^{-d} < \infty$. A positive interest rate is what makes the accounting work.

Check it numerically. Discounted to 1940 rather than to each cohort's own age 10, the early cohorts' accounts are $24.00$ (1870), $44.87$ (1880), $27.02$ (1890), $11.49$ (1900) and $-2.01$ (1910), totalling $105.37$. Every cohort from 1920 on loses 11.95 at its own age 10; the 1920 cohort turns 10 in 1930, one decade before 1940, and each later cohort a decade later than the one before. At 1940 their losses are worth

$$
11.95\times 1.15\times\Big(1 + \frac{1}{1.15} + \frac{1}{1.15^2} + \cdots\Big) = 11.95\times 1.15\times\frac{1.15}{0.15} = 105.37 ,
$$

the same total. (Lecture 11 quotes the total loss of all the steady-state generations as $79.68 = 11.95/0.15$, the perpetuity value one decade before the 1920 cohort's age-10 date; $79.68\times 1.15^2 = 105.37$.)

> **Warning: what happens at a zero interest rate**
>
> At $R = 1$ the table of undiscounted payments has every column summing to zero, yet the rows give the early cohorts $24 + 48 + 36 + 24 + 12 = 144$ and every later cohort exactly 0. Rows and columns disagree. There is no contradiction with Theorem 6.3: with no discounting the double series is not absolutely convergent, so it may not be rearranged. This is the first appearance of the "paradoxes of infinity" that Section 6.5 meets again, and that land will remove.

How big was the original gift in the real economy? The lecture asks the class to guess, then reveals the lecturer's own computation: about \$17 trillion in today's dollars, more than a year's entire national output (then about \$14 trillion). The generation that benefited most was not the very first, because few people were then in the system, but that of the lecturer's father and of James Tobin, Yale's famous economist; we meet Tobin again in Section 6.10. The lecturer calls this account uncontroversial: few people understand it, but everyone who understands it agrees.

### The obvious fixes

Lecture 11 names two "parametric" fixes. One is to raise the tax, for example from 12 to 18 percent, an astronomical increase that Congress is loath to make. The other is to raise the age at which benefits start (65 has already become 67), which shortens the benefit period, say from 20 years to 18 in the stylized model. But people are retiring earlier, not later, so the gap between retirement and the first benefit cannot be widened much. The lecturer concludes that a fundamental reform is needed.

## 6.4 Privatization: what it is and what it is not

Lecture 11 describes privatization, as President Bush proposed it, through three cornerstones:

1. **Individual accounts**: the money is in your name; nobody can take it away.
2. **Prefunding**: your own money pays your own benefits.
3. **Diversification**: you may invest in stocks, not only in government bonds.

The concrete proposal: of the 12 percent payroll tax, 4 percentage points could go into a private stock market account. Gore's reply was that only 8 would then be left for the old, so the old would be cheated, and privatization was impossible.

Bush's advisers had of course thought of this. The government would *borrow* the missing 4 and pay it to the old, who would lose nothing. Using the lecture's round numbers, suppose that over the 30 years until retirement the bond interest rate doubles money (a 100 percent return over 30 years, about 2.3 percent a year). Then the government owes 8 when the worker retires. Who repays it? The worker who opted in: the deal is that the 8 comes out of her private account. If the 4 she invested in stocks has grown to 20, she repays 8 and keeps $20 - 8 = 12$ more than under the old system. If stocks did no better than bonds, the 4 grew to 8, she repays 8, and she has exactly the benefit she would have had anyway. If stocks did worse, say 4 became 6, she owes 8, and the government recovers the missing 2 by reducing her Social Security benefit by 2.

> **Key idea: what the carve-out really is**
>
> Opting into the Bush plan is equivalent to keeping the old system unchanged *and* borrowing 4 at the bond rate to invest in stocks. The net gain is the excess of the stock return over the bond return on the borrowed amount. Privatization in this form is a bet that stocks beat bonds.

Now the three claims of Section 6.1 can be assessed.

| claim | what present value analysis shows |
|---|---|
| The return is low because the program is badly run, so privatize | The return is low because every generation is servicing the debt from the gift to the first retirees (Theorem 6.1, Section 6.3). Privatization does not cancel that debt. The extra stock return is pay for bearing stock risk, not a free gain. |
| The baby boomers caused the crisis | The low returns would exist with no baby boom at all. The boom generation paid in more than was needed while young and so postponed the crisis. |
| Privatization is impossible without hurting today's retirees | Not logically impossible: the government borrows the carve-out and the opting-in worker repays it with interest. |

Whether a higher *average* return on stocks is worth their extra risk is a question this chapter cannot answer, because so far there is no uncertainty in our models. The course returns to it with the Capital Asset Pricing Model in Lecture 24 (Chapter 10 of this textbook), where it also asks whether Democrats and Republicans can be reconciled.

## 6.5 Why a pay-as-you-go system needs a world without end

Lecture 12 starts from a logical observation. Suppose everyone knew the world would end after some final generation. That last young generation would refuse to give anything to the old, since no one would repay them. Knowing this, the second-to-last generation would refuse too, since they would get nothing when old. Working backwards, if everyone is rational and the end is common knowledge, *no one* ever participates. This is backward induction, the same reasoning that runs through the dynamic present value calculations of Chapter 5. For Perkins's pay-as-you-go scheme to make sense, people must believe the world may last forever, or at least not worry about its end.

The **overlapping generations model** takes that idea seriously. The French economist Maurice Allais introduced it in the 1940s (around 1947, the lecture says, writing in French), and Paul Samuelson rediscovered it in 1958. People live for two periods, young and old, but time itself has no end. The young are productive and rich; the old are retired and poor. Samuelson asked what the old could possibly trade with the young, and concluded that it would be very helpful if each young generation gave something to the old, expecting the next young generation to do the same for them.

Samuelson called Social Security the only truly beneficial Ponzi scheme. In an ordinary Ponzi scheme (the lecture mentions the then-recent Madoff case), early investors are paid with later investors' money until new money cannot be found fast enough and the scheme collapses. If the world never ends, Samuelson argued, the scheme never has to collapse. He added that money is the same kind of thing: paper with no intrinsic value that the young accept because the next young generation will accept it from them.

At a zero interest rate the parable of Section 6.3 has exactly this flavour: the first generation gets something, and every later generation gets back what it paid. The warning at the end of Section 6.3 showed that such free lunches come with infinity paradoxes. Lecture 12 deliberately sets the paradoxes aside and instead adds an asset Samuelson did not consider: **land**, which produces output forever. The lecturer argues that this is more realistic, that with land the paradoxes disappear, and that the resulting model reviews nearly everything in the course so far. We now build it.

## 6.6 The overlapping generations economy with land

### People, land and time

Time runs $t = 1, 2, 3, \ldots$ without end. There is one consumption good, apples. In every period one generation is young and one is old, and each generation lives for exactly two periods. Think of a period as about 30 years: "young" is working life and "old" is retirement.

- **Generation $t$** ($t \ge 1$) is born at date $t$, is young at $t$ and old at $t+1$. Its endowment is 3 apples when young and 1 apple when old: rich when working, poor when retired. Its utility is $u^t = \ln x^t_t + \ln x^t_{t+1}$, where $x^t_s$ is the number of apples generation $t$ eats at date $s$.
- **Generation 0** is already old at date 1. It has 1 apple at date 1 and cares only about what it eats then; any increasing function such as $\ln x^0_1$ represents its preferences. It also owns all the land.
- **Land.** There is one acre of land. It produces 1 apple of output (its *dividend*) at every date forever.

Each generation could be a single person or a million identical people; nothing changes. People care only about their own consumption, not about their children's, so nobody holds land beyond death. The lecture's utility $\ln x_t + \ln x_{t+1}$ is twice $\tfrac12\ln x_t + \tfrac12\ln x_{t+1}$, which represents the same preferences; Lecture 13 uses the halves, and so will we when we generalize.

<!-- visual:f6-2 -->

The figure is the diagram of Lecture 12: time runs to the right, each generation is a row that spans two dates, and the bottom row is the land with its dividend of 1 at every date. Read it down a column to see who is alive at a date: at every date $t \ge 2$ there are $1 + 3 + 1 = 5$ apples, the old generation's 1, the young generation's 3 and the land's 1. Read it along a row to see a life. The arrows show what happens to the land: the young buy it from the old, and sell it to the next young when they are old.

### Why anyone trades

The young have 3 apples and will have only 1 when old; they would like to save. But they cannot save by lending to the old (the old will be dead before repaying), and apples do not keep. The only way to carry wealth into old age is to **buy land**. A young person spends part of her 3 apples on land, collects the land's dividend when old, and sells the land to the next young generation.

That is what makes the model look hard. The young today buy land because of what they expect to sell it for tomorrow. Tomorrow's price depends on what tomorrow's young will pay, which depends on what *they* expect to sell it for the day after, and so on forever. Each generation must anticipate the next generation's anticipation of the generation after. The lecturer warns that this model is, for students, the hardest thing in the course; he also promises that it turns out to be very simple.

### Financial equilibrium

Let $q_t$ be the price of an apple at date $t$ and $\pi_t$ the price of the acre of land at date $t$, both paid at date $t$ (*contemporaneous* prices). We need a convention on dividends, which a student's question in Lecture 12 brings out. The convention, as in real markets, is that a buyer at date $t$ does not receive the date-$t$ dividend; she starts receiving dividends at $t + 1$. (In real markets settlement takes some days, so there is always a gap between purchase and the first dividend.) So $\pi_t$ is the price **ex-dividend**, and the date-1 dividend goes to generation 0.

Generation $t \ge 1$ chooses young consumption $Y$, old consumption $Z$ and a land holding $\theta$ subject to two budget constraints (capital letters are consumptions throughout; the lower-case $y$ and $o$ of Theorem 6.4 will be endowments):

$$
\begin{aligned}
q_t\, Y + \pi_t\, \theta &\le q_t\cdot 3 \qquad &&\text{(young: eat or buy land)}\\
q_{t+1}\, Z &\le q_{t+1}\cdot 1 + \big(\pi_{t+1} + q_{t+1}\cdot 1\big)\theta \qquad &&\text{(old: endowment, resale, dividend)} .
\end{aligned}
$$

When old, she receives her apple, resells her $\theta$ acres at $\pi_{t+1}$, and collects the dividend of 1 apple per acre, worth $q_{t+1}$ each. Generation 0 sells the acre and eats:

$$
q_1\, Z \le q_1\cdot 1 + q_1\cdot 1 + \pi_1\cdot 1 \qquad \text{(endowment, date-1 dividend, sale of the land)} .
$$

A **financial equilibrium** is a list of prices $(q_t, \pi_t)_{t \ge 1}$, choices $(Y^t, Z^t, \theta^t)$ for every generation $t \ge 1$ and $Z^0$ for generation 0, such that every generation's choice is best in its budget set and every market clears:

$$
Z^{t-1} + Y^t = 1 + 3 + 1 = 5 \quad\text{for every } t \ge 1, \qquad \theta^t = 1 \quad\text{for every } t \ge 1 ,
$$

with $Z^0$ playing the role of $Z^{t-1}$ at $t = 1$. That is infinitely many unknowns and infinitely many equations.

## 6.7 From infinitely many equations to one

### Fisher's two lessons

Irving Fisher never imagined time going on forever, the lecture remarks, but his lessons from Chapters 3 and 4 all still apply.

**Normalize.** Every budget constraint above is homogeneous in that period's prices; the $q$'s appear on both sides. With no money in the model there is no theory of inflation, so we lose nothing by setting $q_t = 1$ at every date and measuring $\pi_t$ in apples. The old budget constraint becomes $Z \le 1 + (\pi_{t+1} + 1)\theta$.

**Look through the veil of the asset.** Fisher's first lesson: if everyone foresees the dividends, get rid of the asset by putting its dividends into the endowment of the person who owns it first. Here that is generation 0, who owns all future dividends because she can sell them along with the land. Her extended endowment is

$$
\hat e^0 = (2, 1, 1, 1, \ldots),
$$

her own apple plus the date-1 dividend at date 1, then the land's dividends at every later date. Lecture 13 stresses the subtlety: generation 0 does not live forever, but she owns endowments that occur after her death, and she sells them by selling the land. Everyone else's endowment is unchanged.

Fisher's second lesson: **use present value prices.** Let $p_t$ be the price, in apples at date 1, of an apple delivered at date $t$. In the resulting general equilibrium economy (no land), generation $t$ faces one lifetime budget constraint,

$$
p_t\, Y + p_{t+1}\, Z \le 3p_t + 1\cdot p_{t+1} .
$$

Why may we drop the land? Because buying land when young and selling it when old is, for a generation that starts and ends without land, only a means of moving apples from youth to old age. The rate at which land converts young apples into old apples is the return $(\pi_{t+1} + 1)/\pi_t$, and in equilibrium that return must equal $p_t/p_{t+1}$, the rate at which present value prices trade the two dates. (If the land's return were higher, everyone would want to borrow to buy land; if lower, nobody would hold it. This is the no-arbitrage reasoning of Chapter 3.) A trading opportunity that is already priced into $p_t$ and $p_{t+1}$ gives the generation nothing more than the lifetime budget constraint.

Notice another subtlety Lecture 13 points out. Fisher's formula says an asset's price is the present value of its dividends, and it is tempting to justify this by imagining someone who buys the asset and holds it forever. Here *nobody* holds the land for more than one period, yet its price will still be the present value of all its dividends. The holding period never mattered.

### The demands

With utility $\tfrac12\ln Y + \tfrac12\ln Z$, Chapter 2's rule for logarithmic utility says each generation spends half its wealth on each good. Its wealth, in date-1 apples, is $3p_t + p_{t+1}$, so

$$
Y^t = \frac{\tfrac12\,(3p_t + p_{t+1})}{p_t}, \qquad Z^t = \frac{\tfrac12\,(3p_t + p_{t+1})}{p_{t+1}} .
$$

At any date $t \ge 2$ the old are generation $t - 1$ and the young are generation $t$, so the apple market clears when

$$
\frac{\tfrac12\,(3p_{t-1} + p_t)}{p_t} + \frac{\tfrac12\,(3p_t + p_{t+1})}{p_t} = 5 \qquad (t = 2, 3, 4, \ldots).
$$

This is the general, non-symmetric form written in Lecture 13: one equation for each date, each linking three consecutive prices. There are infinitely many.

### The symmetry guess

Only *ratios* of prices appear in each generation's problem. Dividing the numerators and denominators by $p_{t-1}$ or $p_t$ and writing $\rho_t = p_t/p_{t-1}$ for the ratio of consecutive prices, the equation becomes

$$
\tfrac12\Big(\frac{3}{\rho_t} + 1\Big) + \tfrac12\big(3 + \rho_{t+1}\big) = 5 .
$$

Every generation has the same endowments and the same utility, so the economy looks the same from every date $t \ge 2$. The lecture therefore guesses that the present value prices decline geometrically: $\rho_t = p$ for every $t$, so that

$$
p_1 = 1,\quad p_2 = p,\quad p_3 = p^2,\quad p_4 = p^3,\ \ldots
$$

With that guess every one of the infinitely many equations becomes the *same* equation in the single unknown $p$:

$$
\frac{\tfrac12\,(3 + p)}{p} + \frac{\tfrac12\,(3 + p)}{1} = 5 .
$$

The first term is the old generation's consumption: wealth $3 + p$ measured in its youth's apples, half of it spent on old-age apples whose relative price is $p$. The second term is the young generation's consumption: the same wealth, half spent on young apples whose relative price is 1. As the lecturer puts it, if you can solve it once, you can solve it an infinite number of times.

### Solving the one equation

Multiply both sides by $2p$:

$$
(3 + p) + p(3 + p) = 10p \;\Longrightarrow\; 3 + 4p + p^2 = 10p \;\Longrightarrow\; p^2 - 6p + 3 = 0 .
$$

By the quadratic formula,

$$
p = \frac{6 \pm \sqrt{36 - 12}}{2} = 3 \pm \sqrt6 .
$$

The two roots are $3 - \sqrt6 = 0.5505$ and $3 + \sqrt6 = 5.4495$. The second makes an apple 30 years from now worth more than five apples today, and Section 6.8 shows it cannot be an equilibrium: it would make the land infinitely valuable. So

$$
p = 3 - \sqrt6 \approx 0.5505 .
$$

This is the lecture's $p \approx .55$. The real interest rate per period is

$$
1 + r = \frac1p = \frac{1}{3 - \sqrt6} = \frac{3 + \sqrt6}{(3 - \sqrt6)(3 + \sqrt6)} = \frac{3 + \sqrt6}{3}, \qquad r = \frac{\sqrt6}{3} \approx 0.8165 ,
$$

an 81.65 percent return over a 30-year period, which is $1.8165^{1/30} - 1 \approx 2.0$ percent a year (the lecture's annualized figure).

**Consumptions.** Each generation consumes when young $Y = \tfrac12(3 + p) = \tfrac12(6 - \sqrt6) \approx 1.7753$ and when old $Z = Y/p \approx 3.2247$. Exactly, $Z = \tfrac12(4 + \sqrt6)$. Sanity check: $Y + Z = \tfrac12(6 - \sqrt6 + 4 + \sqrt6) = 5$, so the market at each date $t \ge 2$ clears. Rich young people eat less than their endowment of 3, and poor old people eat more than their endowment of 1.

<!-- visual:f6-3 -->

The figure plots the total demand for apples at a typical date as a function of $p$, $T(p) = 1.5/p + 2 + 0.5p$ (expand the left side of the one equation), against the supply of 5. The curve crosses the supply line twice, at $0.5505$ and at $5.4495$; the shaded region $p \ge 1$ is ruled out because there the land's value would be infinite. The second curve, for the Social Security economy of Section 6.9, sits higher at small $p$ and crosses further to the left. Notice how a lower $p$, meaning a higher interest rate, is the way the market makes the young willing to give up more of today's apples.

### Back to the financial equilibrium: the price of land

Fisher's method is to solve the general equilibrium, then go back and price the assets. The land pays 1 apple at each date from $t + 1$ on. Its price at date $t$, in date-$t$ apples, is the present value of those dividends:

$$
\pi = p + p^2 + p^3 + \cdots = \frac{p}{1 - p} = \frac{1}{1/p - 1} = \frac1r ,
$$

the perpetuity formula of Chapter 4. With $p = 3 - \sqrt6$,

$$
\pi = \frac{3}{\sqrt6} = \frac{\sqrt6}{2} \approx 1.2247 ,
$$

the same at every date. The lecture's student found it another way: the young have 3 apples, eat $Y \approx 1.7753$, and must spend the rest, $3 - Y = \tfrac12\sqrt6 \approx 1.2247$, on land. The two methods agree, and their agreement is not luck: it says the young buy exactly $\theta = 1$ acre, so the land market clears too. As the lecturer says, Fisher knew that was going to happen; Theorem 6.4 below proves it in general.

**Check the return.** A young person who buys the acre at $1.2247$ gets, when old, its resale price $1.2247$ plus the dividend 1:

$$
\frac{\pi + 1}{\pi} = 1 + \frac{2}{\sqrt6} \approx 1.8165 = \frac1p .
$$

The land earns exactly the 81.65 percent interest rate, so holding it is precisely the saving the young want at that rate.

**The first date.** At date 1 the market looks different, because generation 0 is the only old generation and it has land. It eats its apple, the date-1 dividend, and the proceeds of selling the land: $1 + 1 + 1.2247 = 3.2247$. The young of generation 1 eat $1.7753$. Total: $5$. The lecture appeals to Walras's law (Chapter 2) to say the date-1 market must clear once all the others do. In an economy with infinitely many dates Walras's law needs care (Section 6.8 shows what can go wrong without land), so it is reassuring that here we can check it directly; Theorem 6.4 does so in general.

### The general stationary equilibrium

Every experiment in the rest of the chapter is a small change of this model, so we now solve it once in general. The extra letter $n$ is the number of young people per old person, which Section 6.10 uses to study population growth; for now, $n = 1$.

> **Theorem 6.4 (stationary equilibrium of the overlapping generations economy with land)**
>
> Each generation has utility $a\ln Y + (1 - a)\ln Z$ with $0 < a < 1$ and endowment $y > 0$ when young and $o > 0$ when old. Each generation is $n > 0$ times as large as the one before. The land's dividend at each date is $\delta > 0$ per young person alive. Let $S = o + ny + n\delta$ be the apples available at each date per old person, and let $g(p) = (y + op)\big[(1 - a) + nap\big] - Sp$.
>
> Then (i) $g$ has exactly one root $p^\ast$ in the interval $0 < p < 1/n$; (ii) with present value prices $p_t = (p^\ast)^{t-1}$, the consumptions $Y = a(y + op^\ast)$ and $Z = (1 - a)(y + op^\ast)/p^\ast$ per person, the land price per old person $\pi = n\delta\, np^\ast/(1 - np^\ast)$, and the young buying all the land, every market clears at every date including date 1; (iii) the land earns the return $1/p^\ast$, and $1 + r = 1/p^\ast > n$.

**Proof.** *The equation.* At prices $1$ (young) and $p$ (old), a person's wealth in young apples is $W = y + op$. With weights $a$ and $1 - a$ she spends $aW$ on young apples and $(1-a)W$ on old ones, so $Y = aW$ and $Z = (1-a)W/p$. At a date $t \ge 2$, per old person there are $n$ young people, so demand is $Z + nY$ and supply is $o + ny + n\delta = S$. Multiplying $Z + nY = S$ by $p$ gives $(1-a)W + napW = Sp$, which is $g(p) = 0$.

*Exactly one root below $1/n$.* At $p = 0$, $g(0) = (1 - a)y > 0$. At $p = 1/n$,

$$
g(1/n) = \Big(y + \frac{o}{n}\Big)\big[(1 - a) + a\big] - \frac{o + ny + n\delta}{n} = y + \frac{o}{n} - \frac{o}{n} - y - \delta = -\delta < 0 .
$$

By the intermediate value theorem $g$ has a root in $(0, 1/n)$. It is a quadratic with leading coefficient $nao > 0$, so it tends to $+\infty$ as $p \to \infty$ and has a second root beyond $1/n$. A quadratic has at most two roots, so the root in $(0, 1/n)$ is unique.

*The land price.* Write $d_s$ for the total dividend at date $s$; it is $\delta$ times the number of young, which grows by the factor $n$ each date. The land price at date $t$ is the present value of $d_{t+1}, d_{t+2}, \ldots$. At every date the dividend per old person alive is $n\delta$ (there are $n$ young people per old person, each bringing $\delta$). There are $n^{k}$ times as many old people at date $t + k$ as at date $t$, so the dividend $k$ dates ahead is $n\delta\, n^k$ per old person of date $t$, and it is discounted by $p^k$. Summing the geometric series, which converges because $np^\ast < 1$,

$$
\pi = \sum_{k \ge 1} n\delta\,(np^\ast)^k = n\delta\,\frac{np^\ast}{1 - np^\ast} .
$$

*The land market clears.* Rearrange $g(p^\ast) = 0$. Using $(1-a)W = W - aW$, it reads $W - aW + napW = op + nyp + n\delta p$. Write $W = y + op$ on the left and note $-aW + napW = -aW(1 - np)$; the term $op$ then cancels on both sides, leaving $y - aW(1 - np) = nyp + n\delta p$. Moving $nyp$ across gives $y(1 - np) - aW(1 - np) = n\delta p$, that is $(y - aW)(1 - np) = n\delta p$. Multiplying by $n/(1 - np)$:

$$
n\,(y - Y) = n\delta\,\frac{np^\ast}{1 - np^\ast} = \pi .
$$

The young's total saving, per old person, is exactly the value of the land: they buy all of it.

*Date 1.* Generation 0 (one old person per unit) eats $o$, the date-1 dividend $n\delta$, and the land's sale price: $o + n\delta + \pi = o + n\delta + n(y - Y)$. With the young's $nY$ the total is $o + ny + n\delta = S$. The date-1 market clears.

*The return.* Per old person at date $t$, the land costs $\pi$. At $t + 1$ the economy is $n$ times larger, so the land sells for $n\pi$ per old person of date $t$ and pays a dividend of $n\cdot n\delta$. The gross return is $n(\pi + n\delta)/\pi = n\big(1 + n\delta/\pi\big) = n\big(1 + (1 - np^\ast)/(np^\ast)\big) = n/(np^\ast) = 1/p^\ast$. Finally $p^\ast < 1/n$ gives $1/p^\ast > n$. $\blacksquare$

With $a = \tfrac12$, $y = 3$, $o = 1$, $n = 1$, $\delta = 1$ we have $S = 5$ and $g(p) = (3 + p)\big(\tfrac12 + \tfrac12 p\big) - 5p = \tfrac12(p^2 - 6p + 3)$, the equation we solved; the theorem picks the root $3 - \sqrt6$, below $1/n = 1$.

> **Worked example 6.2: more productive land, more impatient people**
>
> Lecture 13 suggests two experiments with the base economy and says Fisher would predict a higher interest rate in each. Here are the numbers.
>
> *(a) Land twice as productive* ($\delta = 2$, everything else as before). Now $S = 1 + 3 + 2 = 6$ and $g(p) = \tfrac12(3 + p)(1 + p) - 6p$. Setting it to zero and multiplying by 2: $3 + 4p + p^2 = 12p$, so $p^2 - 8p + 3 = 0$ and $p = 4 - \sqrt{13} \approx 0.3944$ (the other root, $7.61$, exceeds 1). The interest rate is $1/p - 1 \approx 1.5352$, or 153.5 percent per period, up from 81.65. Young consumption is $Y = \tfrac12(3 + p) \approx 1.6972$ and the land price is $3 - Y \approx 1.3028$; check with the present value formula, $2p/(1 - p) = 0.7889/0.6056 \approx 1.3028$. The land's dividend doubled, but its price rose only from $1.2247$ to $1.3028$, because the dividends are now discounted at a much higher rate.
>
> *(b) More impatient people* ($a = \tfrac23$: two thirds of the weight on youth). Now $g(p) = (3 + p)\big(\tfrac13 + \tfrac23 p\big) - 5p$. Multiply by 3: $(3 + p)(1 + 2p) = 15p$, so $2p^2 + 7p + 3 = 15p$, $2p^2 - 8p + 3 = 0$, and $p = (8 - \sqrt{40})/4 = 2 - \tfrac12\sqrt{10} \approx 0.4189$. The interest rate is about 138.7 percent. The young eat $Y = \tfrac23(3 + p) \approx 2.2792$, the old $Z = 5 - Y \approx 2.7208$, and the land is worth $3 - Y \approx 0.7208 = p/(1 - p)$.
>
> Both experiments raise the interest rate, as Fisher's theory of Chapter 4 predicts: more apples in the future relative to today in (a), more impatience in (b).

## 6.8 Land forces a positive interest rate

### The argument

Look again at the land price, $\pi = p + p^2 + p^3 + \cdots$ in the stationary economy with $n = 1$. If $p \ge 1$, the series diverges and the land would be worth infinitely many apples. That cannot happen in equilibrium: generation 0 would sell the land and demand more apples than exist in the world. So the equilibrium must have $p < 1$, that is

$$
r = \frac1p - 1 > 0 .
$$

Lecture 12 calls this a new argument for a positive real rate of interest, one Fisher never made. In Fisher's impatience theory (Chapter 4) the real rate can be negative, for instance if people are very patient or if there will be fewer goods next period. But *if there is an asset that pays a constant dividend forever and the interest rate is constant, the rate must be positive*, or the asset's value is infinite. Land, the lecturer argues, will probably pay something as long as the world lasts. With a growing economy (Theorem 6.4 with $n > 1$) the conclusion becomes $1 + r > n$: the interest rate exceeds the growth rate.

The consequence for Social Security is immediate. A pay-as-you-go system in a stable population gives each generation back what it put in, a return of zero; with land, the interest rate is positive, so every generation loses in present value. Samuelson's free lunch is gone.

### Is the symmetric guess the only equilibrium?

The reduction to one equation rested on a guess: present value prices that decline at a constant rate. Lecture 13 is explicit that without symmetry there is one equation for each date with infinitely many prices, and that the symmetric guess turns them into a single equation repeated forever. Could there be other, non-symmetric equilibria in which, say, the land price wanders? The rest of this subsection is the author's analysis, beyond the course: it turns the infinite system into a difference equation and shows that, in this economy, the answer is no.

Write $\rho_t = p_t/p_{t-1}$. In the general economy of Theorem 6.4 the market-clearing equation at date $t \ge 2$ is

$$
\frac{(1 - a)(y + o\rho_t)}{\rho_t} + na\,(y + o\rho_{t+1}) = S .
$$

Solve for $\rho_{t+1}$:

$$
\rho_{t+1} = h(\rho_t), \qquad h(\rho) = A - \frac{B}{\rho}, \qquad A = \frac{S - nay - (1 - a)o}{nao}, \quad B = \frac{(1 - a)y}{nao} .
$$

The infinitely many market-clearing equations say exactly that the sequence of price ratios obeys this **first-order difference equation**. A constant sequence $\rho_t = p$ solves it precisely when $p = A - B/p$, that is $p^2 - Ap + B = 0$; multiplying by $nao$ shows this is $g(p) = 0$. So the fixed points of $h$ are the two roots $p^\ast < 1/n < p^{\ast\ast}$ of Theorem 6.4.

For the base economy, $A = (5 - 1.5 - 0.5)/0.5 = 6$ and $B = 1.5/0.5 = 3$, so

$$
h(\rho) = 6 - \frac{3}{\rho}, \qquad \text{fixed points } 3 - \sqrt6 \approx 0.5505 \text{ and } 3 + \sqrt6 \approx 5.4495 .
$$

> **Theorem 6.5 (the stationary equilibrium is the only equilibrium)**
>
> In the economy of Theorem 6.4, every equilibrium with positive prices and a finite land price has $\rho_t = p^\ast$ for every $t \ge 2$. (Here "equilibrium" means a financial equilibrium reduced as in Section 6.7: present value prices $p_t$ clear the apple market at every date $t \ge 2$, and the land price is the present value of its dividends.)

**Proof.** The function $h$ is increasing (its derivative is $B/\rho^2 > 0$), and

$$
h(\rho) - \rho = -\frac{\rho^2 - A\rho + B}{\rho} = -\frac{(\rho - p^\ast)(\rho - p^{\ast\ast})}{\rho} ,
$$

which is positive strictly between the two fixed points and negative outside them. The equilibrium is determined by the first ratio $\rho_2$, since then $\rho_3 = h(\rho_2)$, $\rho_4 = h(\rho_3)$, and so on. Consider the three possibilities for $\rho_2 \ne p^\ast$.

*Case $\rho_2 < p^\ast$.* Then $h(\rho_2) < \rho_2$, and because $h$ is increasing and $h(p^\ast) = p^\ast$, the sequence stays below $p^\ast$ and keeps decreasing. A decreasing sequence of positive numbers converges to a limit $L \ge 0$. If $L > 0$, continuity gives $h(L) = L$, so $L$ would be a fixed point below $p^\ast$, and there is none. If $L = 0$, then $h(\rho_t) = A - B/\rho_t \to -\infty$. Either way some $\rho_t$ becomes zero or negative: a price would be nonpositive, which is impossible.

*Case $p^\ast < \rho_2 < p^{\ast\ast}$.* Now $h(\rho) > \rho$, so the sequence increases, stays below $p^{\ast\ast}$ (again because $h$ is increasing), and converges to a fixed point, which can only be $p^{\ast\ast}$.

*Case $\rho_2 \ge p^{\ast\ast}$.* The sequence decreases (or stays) towards $p^{\ast\ast}$ and never goes below it.

In the last two cases $\rho_t \to p^{\ast\ast} > 1/n$, so from some date on $n\rho_t > c$ for a constant $c > 1$. The present value of the land's dividends from that date on, per old person, contains the terms $n\delta\, n^k\rho_{t+1}\cdots\rho_{t+k} \ge n\delta\, c^k$, which do not even tend to zero. The land price would be infinite, contradicting the hypothesis. Only $\rho_2 = p^\ast$ remains, and then $\rho_t = p^\ast$ forever. $\blacksquare$

<!-- visual:f6-4 -->

The figure is a cobweb diagram of $h(\rho) = 6 - 3/\rho$ for the base economy. A path is drawn by going up to the curve, across to the 45-degree line, up to the curve again. Start a hair above the low fixed point, at $\rho_2 = 0.56$, and the path runs away: $0.643$, $1.333$, $3.750$, $5.200$, climbing towards $5.4495$, where land would be infinitely valuable. Start a hair below, at $0.54$, and the next ratio is $0.444$ and the one after is negative. Only the low fixed point itself survives. This is why the guess of symmetry is not an extra assumption in this model: rational expectations together with a finite land price force it.

### What changes without land

Delete the land ($\delta = 0$) and the argument collapses. Then $g(1/n) = -\delta = 0$, so $p = 1/n$ itself is a root, and in the base economy $g(p) = \tfrac12(3 + p)(1 + p) - 4p = \tfrac12(p^2 - 4p + 3)$ has roots $p = 1$ and $p = 3$. The root $p = 3$ is *autarky*: at a relative price of 3, each generation is happy to eat its own endowment $(3, 1)$ and nobody trades, with a negative real interest rate. The root $p = 1$ is a zero interest rate at which the young would happily hand apples to the old in exchange for something that pays no dividend at all, such as Samuelson's paper money or a pay-as-you-go promise. These are the equilibria in which the paradoxes of infinity live (Exercise 10). With land there is no room for them: Theorem 6.4 pins the interest rate above the growth rate, and Theorem 6.5 rules out every other path.

## 6.9 Social Security inside the model

### Changing two numbers

Section 6.3 treated Social Security as a pure transfer that leaves the interest rate alone. Lecture 12 points out that this cannot be right for a program whose original gift exceeded a year's national output: a transfer that large must move the interest rate. The model lets us compute by how much.

Pay-as-you-go Social Security in the model means that every young person gives 1 apple to the old person alive at the same time, from date 1 on. The only change is to the endowments: every generation now has $(2, 2)$ instead of $(3, 1)$, and generation 0 has an extra apple at date 1. The total number of apples at each date is still $2 + 2 + 1 = 5$. Re-solve:

$$
\frac{\tfrac12\,(2 + 2p)}{p} + \frac{\tfrac12\,(2 + 2p)}{1} = 5
\;\Longrightarrow\; \frac{1 + p}{p} + (1 + p) = 5 .
$$

Multiply by $p$: $1 + p + p + p^2 = 5p$, so

$$
p^2 - 3p + 1 = 0, \qquad p = \frac{3 - \sqrt5}{2} \approx 0.3820 .
$$

(The other root, $2.618$, exceeds 1.) The interest rate is

$$
1 + r = \frac1p = \frac{2}{3 - \sqrt5} = \frac{2(3 + \sqrt5)}{9 - 5} = \frac{3 + \sqrt5}{2} \approx 2.618, \qquad r = \frac{1 + \sqrt5}{2} \approx 1.618 .
$$

The interest rate per period rises from 81.65 to 161.8 percent: annualized over 30 years, from about 2.0 to about 3.26 percent. Lecture 12 reports exactly this jump, from 81 to 161 percent, and Lecture 13 its annualized form, "3.2 percent". (A curiosity: the new $r$ is the golden ratio $(1 + \sqrt5)/2$.)

**Consumption and land.** Each generation now eats $Y = \tfrac12(2 + 2p) = 1 + p \approx 1.3820$ when young and $Z = (1 + p)/p \approx 3.6180$ when old; $Y + Z = 5$. The young save $2 - Y = 1 - p \approx 0.6180$, so the price of land is $0.6180$, which matches the present value formula $p/(1 - p) = 1/r \approx 0.6180$. Social Security cuts the value of land, which plays the role of the stock market here, roughly in half, from $1.2247$ to $0.6180$: when the old are supported by transfers, the young need to buy less land to provide for retirement.

**Who wins and who loses.** Measure utility as the lecture does in its spreadsheet, by the positive number $e^{u} = Y^{1/2}Z^{1/2}$ (a monotonic transformation, Chapter 2, so it ranks bundles exactly as $u$ does). Without Social Security it is $\sqrt{1.7753\times 3.2247} = \sqrt{(9 + \sqrt6)/2} \approx 2.3926$. With Social Security it is $\sqrt{1.3820\times 3.6180} = \sqrt5 \approx 2.2361$ (exactly $\sqrt5$, since $(1 + p)^2 = 5p$ when $p^2 - 3p + 1 = 0$). Every generation $t \ge 1$ is worse off. Generation 0 eats its apple, the transfer, the dividend and the land's sale price, $1 + 1 + 1 + 0.6180 = 3.6180$, up from $3.2247$: it gains. (Lecture 12 quotes the welfare drop from memory as "something like 2.7 to 2.3"; the exact values in this measure are 2.39 and 2.24.)

In present value terms, a generation gives 1 when young and gets 1 when old, worth $-1 + p$. At the old interest rate that is $-1 + 0.5505 = -0.4495$; at the new, higher rate it is $-1 + 0.3820 = -0.6180$. The lecture's conclusion: once Social Security is in place and everybody anticipates it, it looks even worse in present value than it did at the original interest rate.

### The general result

The lecture shows these effects numerically. They hold in general in the model.

> **Theorem 6.6 (Social Security in the overlapping generations economy with land)**
>
> In the economy of Theorem 6.4, introduce a pay-as-you-go transfer of $b$ apples to each old person, financed by a tax of $b/n$ on each young person, with $0 < b < ny$. Then in the new stationary equilibrium: (i) the present value price falls, $p_b < p^\ast$, so the interest rate rises; (ii) each generation $t \ge 1$ has strictly lower utility than before; (iii) generation 0 eats strictly more; (iv) evaluated at the new prices, the scheme's present value to each generation $t \ge 1$ is $(b/n)(np_b - 1) < 0$.

**Proof.** (i) The transfer changes endowments to $y - b/n$ and $o + b$, but not the supply per old person, $S = (o + b) + n(y - b/n) + n\delta = o + ny + n\delta$. So the new function is

$$
g_b(p) = \Big(y - \frac bn + (o + b)p\Big)\big[(1 - a) + nap\big] - Sp = g(p) + b\Big(p - \frac1n\Big)\big[(1 - a) + nap\big] .
$$

Theorem 6.4 applies to the new endowments (both positive because $b < ny$), so $g_b$ has a unique root $p_b$ in $(0, 1/n)$. At the old root, $g(p^\ast) = 0$ and $p^\ast < 1/n$, so $g_b(p^\ast) = b(p^\ast - 1/n)[(1-a) + nap^\ast] < 0$. Since $g_b(0) = (1 - a)(y - b/n) > 0$, $g_b$ has a root in $(0, p^\ast)$, which must be $p_b$. Hence $p_b < p^\ast$.

(ii) In any stationary equilibrium, feasibility at a date $t \ge 2$ says $nY + Z = S$, the same line whatever $b$ is. Optimality says the price ratio equals the marginal rate of substitution: $p = \big((1 - a)/Z\big)/\big(a/Y\big) = (1 - a)Y/(aZ)$. Along the line $Z = S - nY$ this ratio is strictly increasing in $Y$ (numerator up, denominator down), so a lower $p$ means a lower $Y$ and a higher $Z$. Now consider stationary utility along the line, $U(Y) = a\ln Y + (1 - a)\ln(S - nY)$. Its derivative is

$$
U'(Y) = \frac aY - \frac{n(1 - a)}{S - nY} = \frac aY\Big(1 - n\,\frac{(1 - a)Y}{aZ}\Big) = \frac aY\,(1 - np) ,
$$

where $p$ is the price ratio associated with $Y$ by the optimality condition. Between the old and new allocations every $p$ lies between $p_b$ and $p^\ast$, hence below $1/n$, so $U' > 0$ there. The new allocation has the smaller $Y$, so it has strictly lower utility.

(iii) Date-1 market clearing (Theorem 6.4) gives generation 0 the consumption $S - nY$, which is exactly $Z$; a smaller $Y$ means a larger $Z$.

(iv) A young person pays $b/n$ and receives $b$ one period later, worth $bp_b$ in young apples: $-b/n + bp_b = (b/n)(np_b - 1)$, negative because $p_b < 1/n$. $\blacksquare$

The utility computation in (ii) also shows where the best *stationary* allocation would be: at $p = 1/n$, where $U'(Y) = 0$. That is the interest rate equal to the growth rate, the "golden rule" of growth theory. With land the equilibrium can never get there, because $1 + r > n$.

### Experiment yourself

<!-- visual:i6-1 -->

The interactive solves the stationary equilibrium of Theorem 6.4 for any parameters. Start at the defaults (the lecture's economy) and confirm $p = 0.5505$ and a land price of $1.2247$. Then raise the Social Security transfer $b$ from 0 to 1 and watch the interest rate climb to 161.8 percent, the land price fall to $0.618$, and the utility of a typical generation fall while generation 0's consumption rises. Try other experiments: make land more productive, change the patience weight, or set the growth factor $n$ to 2 for the next section. Notice what never happens: however you move the sliders, the interest-rate factor $1 + r$ stays above $n$.

## 6.10 Tobin: can more children save Social Security?

### The claim

The lecturer tells the story in Lecture 13. When he pointed out to James Tobin that Tobin's own generation had been the biggest beneficiary of Social Security, and that later generations would pay for it, Tobin answered that the fault was not his but the lecturer's: his generation had not had enough children.

The idea behind Tobin's reply is Proposition 6.2. If every family has two children for each adult, each generation is twice the size of the one before, so with a 30-year period the population doubles every 30 years, not an extreme growth rate. Then each young person needs to give only half an apple for every old person to receive a whole apple, and when the young are old the next, doubled, generation pays them a whole apple each. The pay-as-you-go return is 100 percent per generation. Surely, then, nobody loses?

The lecturer's answer: you cannot know until you solve the model, because faster population growth raises the interest rate. The present value of Social Security to a young person is no longer $-1 + 1/(1 + r)$ but $-\tfrac12 + 1/(1 + r)$, and the question is whether the new, larger $r$ is large enough to keep this negative.

### Solving the growing economy

Lecture 13 adds one more assumption: with twice as many people working the land, its dividend also doubles each generation. In the notation of Theorem 6.4 the land produces $\delta = 1$ apple per young person and $n = 2$. Lecture 13 sets up the date-$t$ market-clearing equation with powers of $(1 + g)$ for the sizes of the old and young generations and the dividend, and divides through by $(1 + g)^{t-1}$, the size of the old generation. What is left is Theorem 6.4's equation, with the apples per old person

$$
S = 1 + 2\cdot 3 + 2\cdot 1 = 9 .
$$

Now $g(p) = (3 + p)\big(\tfrac12 + p\big) - 9p = p^2 - 5.5p + 1.5$, whose roots are

$$
p = \frac{5.5 \pm \sqrt{30.25 - 6}}{2} = \frac{11 \pm \sqrt{97}}{4} .
$$

Theorem 6.4 picks the root below $1/n = \tfrac12$: $p = (11 - \sqrt{97})/4 \approx 0.2878$. The interest rate is $1/p - 1 \approx 2.4748$, that is **247.5 percent** per generation, or about 4.24 percent a year; Lecture 13's spreadsheet reports 247 percent. Each person eats $Y = \tfrac12(3 + p) \approx 1.6439$ when young and $Z = Y/p \approx 5.7122$ when old, and the land is worth $n\delta\, np/(1 - np) \approx 2.7122$ apples per old person, exactly the young's saving $2(3 - Y)$. Utility, $\sqrt{YZ} \approx 3.0644$, is higher than in the stable economy (2.3926): more children working more land means more for everybody, as the lecture observes.

### Adding Social Security to the growing economy

Each old person receives 1 apple; each young person pays $\tfrac12$. Endowments become $(2.5, 2)$ and $S$ is still 9:

$$
g_1(p) = (2.5 + 2p)\big(\tfrac12 + p\big) - 9p = 2p^2 - 5.5p + 1.25 .
$$

Multiplying by 4, $8p^2 - 22p + 5 = 0$, with discriminant $484 - 160 = 324 = 18^2$, so $p = (22 - 18)/16 = \tfrac14$. The interest rate is exactly **300 percent** per generation, about 4.73 percent a year, the lecture's figures. Consumptions are $Y = \tfrac12(2.5 + 0.5) = 1.5$ and $Z = 1.5/0.25 = 6$, and utility falls from $3.0644$ to $\sqrt{1.5\times 6} = 3$, the lecture's "3.06 to 3".

> **Worked example 6.3: how big is the loss, with and without children?**
>
> In the stable economy Social Security costs each generation, in present value at its youth and at the new prices, $-1 + 0.3820 = -0.6180$ apples, and lowers utility from $2.3926$ to $2.2361$, a fall of $6.5$ percent.
>
> In the doubling economy each young person pays $\tfrac12$ and receives 1, worth $\tfrac14$ at $p = \tfrac14$: the present value is $-\tfrac12 + \tfrac14 = -\tfrac14$. Utility falls from $3.0644$ to $3$, about $2.1$ percent.
>
> So more children make Social Security a much smaller burden, but still a burden. Theorem 6.6(iv) says it must be: the present value is $(b/n)(np - 1)$, and land forces $np < 1$. Here $np = 2\times\tfrac14 = \tfrac12$.

The lecturer's verdict is that Tobin was 90 percent right. More children do not solve the Social Security problem, because they raise the interest rate; every generation would still complain of a bad deal, but a much less bad one. In the lecture's words, having more children makes the problem better, but you can never make it go away, because the interest rate is always higher than the growth rate of the economy. That sentence is Theorem 6.4(iii), $1 + r > n$.

Lecture 13 mentions that whether the dividend grows like the old generation or like the young generation (a power $t - 1$ or $t$ in its equation) does not change the conclusion much. As a check (an author computation, not in the lecture): if the land's dividend is 1 per *old* person instead of 1 per young person ($\delta = \tfrac12$ with $n = 2$), the interest rate is $175.8$ percent instead of $247.5$, still far above the growth rate of 100 percent.

## 6.11 Demography and the stock market

### The puzzle

The course has shown, since its first lecture, the inflation-adjusted U.S. stock market moving in long waves: prices rise for years, then fall, then rise again. Lecture 13 counts five big waves. Why should that happen?

In a 2005 paper the lecturer gave an explanation that many newspapers were also giving: the baby boomers. They are getting old, they will sell their stocks, and the market will fall. He showed that U.S. live births since 1910 move in the same kind of waves: a baby boom and a bust, then the famous post-war boom, another bust, then an echo boom as the boomers had children. He reports that the waves in births match the waves in the stock market.

Economists criticized the newspapers, and him. Their argument: if everybody knows the stock market will fall when the boomers retire, it should fall *now*. Anyone holding stocks would sell before the predictable decline, pushing the price down immediately, so a predictable fall cannot exist. The lecturer's reply has two parts. First, the critics implicitly assumed that the rate of interest stays the same; if it does not, there is no reason for asset prices to stay the same. Second, the critics seem to have overlooked a small problem with the advice to buy and sell at the right time: you cannot, because you will be dead. The young have no choice but to save, and the old no choice but to dissave. A picture of two matching curves is not an argument, the lecturer says; you have to write down a model and solve it.

### Alternating generations

Take the base economy and let generations alternate in size. A *small* generation is one person with endowment $(3, 1)$; a *big* generation is two such people, $(6, 2)$ in total. The land still produces 1 apple at every date (Lecture 13 keeps the dividend constant). Utilities are $\tfrac12\ln Y + \tfrac12\ln Z$.

Each generation cares only about the relative price between its own youth and its own old age. The relative price spanning the small generation's life affects nobody else, and the same is true of the big generation. So the natural guess, which the lecture makes, is that there are just two price ratios, repeating forever: $p_s$ across a small generation's life and $p_b$ across a big generation's life. Write $p_s = 1/(1 + r_s)$ and $p_b = 1/(1 + r_b)$.

There are two kinds of dates, so there are two market-clearing equations.

*When the small generation is young*, the big generation is old. Supply: the two old people's 1 apple each, the young person's 3, and the land's 1, a total of 6. Demand: each old person spends half of her lifetime wealth $3 + p_b$ on old-age apples at relative price $p_b$; the young person spends half of $3 + p_s$ on young apples at relative price 1:

$$
2\cdot\frac{\tfrac12\,(3 + p_b)}{p_b} + \frac{\tfrac12\,(3 + p_s)}{1} = 6 .
$$

*When the big generation is young*, the small generation is old. Supply: $1 + 2\cdot 3 + 1 = 8$. Demand:

$$
\frac{\tfrac12\,(3 + p_s)}{p_s} + 2\cdot\frac{\tfrac12\,(3 + p_b)}{1} = 8 .
$$

Two equations, two unknowns. (We look for this periodic equilibrium only; as in Section 6.8 one could ask whether non-periodic equilibria exist, but we do not pursue it here.) The second gives $\tfrac12 + \tfrac{3}{2p_s} + 3 + p_b = 8$, so

$$
p_b = 4.5 - \frac{1.5}{p_s} .
$$

The first gives $\tfrac{3}{p_b} + 1 + 1.5 + \tfrac12 p_s = 6$, so $3/p_b = 3.5 - \tfrac12 p_s$, that is

$$
p_b = \frac{6}{7 - p_s} .
$$

Setting the two expressions equal and multiplying by $p_s(7 - p_s)$: $6p_s = (4.5p_s - 1.5)(7 - p_s) = 33p_s - 10.5 - 4.5p_s^2$, so $4.5p_s^2 - 27p_s + 10.5 = 0$, or, multiplying by $\tfrac23$,

$$
3p_s^2 - 18p_s + 7 = 0, \qquad p_s = \frac{18 - \sqrt{240}}{6} = 3 - \frac{2\sqrt{15}}{3} \approx 0.4180 .
$$

Then $p_b = 6/(7 - p_s) = (18 - 3\sqrt{15})/7 \approx 0.9116$. (The other root, $p_s \approx 5.58$ with $p_b \approx 4.23$, makes the land infinitely valuable, as we check below.)

So the interest rate is **high when the small generation is young**, $r_s = 1/p_s - 1 \approx 139.2$ percent per period (about 2.95 percent a year), and **low when the big generation is young**, $r_b \approx 9.7$ percent per period (about 0.31 percent a year). A big generation in its peak earning years floods the market with saving and drives the interest rate down.

### The price of land

The land's dividends are now discounted at alternating rates. Just after the date's dividend is paid, at a date when the small generation is young, the next dividend is discounted once by $p_s$, the one after by $p_s p_b$, the next by $p_s p_b p_s$, and so on:

$$
\pi_S = p_s + p_s p_b + p_s p_b p_s + \cdots .
$$

At a date when the big generation is young the pattern starts with $p_b$:

$$
\pi_B = p_b + p_b p_s + p_b p_s p_b + \cdots .
$$

The two formulas differ, so the two prices differ unless $p_s = p_b$. Each sum is geometric in pairs: $\pi_S = (p_s + p_s p_b)(1 + p_s p_b + (p_s p_b)^2 + \cdots) = (p_s + p_s p_b)/(1 - p_s p_b)$, which is finite precisely when $p_s p_b < 1$. Here $p_s p_b \approx 0.381$, while the rejected root has $p_s p_b \approx 23.6$. More simply, the sums satisfy

$$
\pi_S = p_s\,(1 + \pi_B), \qquad \pi_B = p_b\,(1 + \pi_S) ,
$$

because buying land when the small generation is young gives next period's dividend 1 plus the land's resale value $\pi_B$, discounted by $p_s$.

Numerically, $\pi_S = (3 - p_s)/2 = \sqrt{15}/3 \approx 1.2910$ and $\pi_B = 3 - p_b = (3 + 3\sqrt{15})/7 \approx 2.0884$, the lecture's 1.29 and 2.08. The short formulas are the young's savings: the small young generation saves $3 - Y_s = 3 - \tfrac12(3 + p_s)$, and the two big young people save $2\big(3 - \tfrac12(3 + p_b)\big) = 3 - p_b$. Check the recursion: $p_s(1 + \pi_B) = 0.4180\times 3.0884 \approx 1.2910$ and $p_b(1 + \pi_S) = 0.9116\times 2.2910 \approx 2.0884$.

<!-- visual:i6-2 -->

The interactive plots the land price and the interest rate over twelve dates for alternating generations. At the default (a big generation twice the size of a small one) the land price saws up and down between $1.2910$ and $2.0884$, and the interest rate between $139.2$ and $9.7$ percent. Set the size ratio to 1 and the economy is the base economy, with a flat price of $1.2247$. Raise it to 3 and watch the interest rate during the big generation's youth become *negative*, while the land price stays finite.

### Why the critics were wrong

Everybody in the model is rational and anticipates everything, and yet the land price rises when the big generation is young and falls, predictably, when it retires and sells to a small generation. There is no arbitrage. Holding land from a small-young date to a big-young date returns

$$
\frac{\pi_B + 1}{\pi_S} = \frac{1}{p_s} \approx 2.3923 ,
$$

and from a big-young date to a small-young date

$$
\frac{\pi_S + 1}{\pi_B} = \frac{1}{p_b} \approx 1.0970 .
$$

In each period the land earns exactly the interest rate of that period. The fall in the land price when the big generation retires is a low return in a period when every other way of saving also returns little. Nobody can profit from foreseeing it. Selling the land a period early only means holding no savings during that period, which is worse, not better, and the big generation has no way to move its saving outside its own lifetime. The old must sell to whoever is young, and when the young are few they buy only at a low price.

> **Key idea: predictable price changes and no arbitrage**
>
> No arbitrage says each asset must earn the going interest rate, $\pi_t = \dfrac{p_{t+1}}{p_t}\,(\pi_{t+1} + d_{t+1})$. With a constant dividend and a constant interest rate the only bounded solution is a constant price. When the interest rate moves, predictably, so does the price. The critics' argument silently assumed a constant interest rate.

### Who is better off?

A student in the lecture guesses correctly: the small generation. Per person, the small generation eats $Y_s = \tfrac12(3 + p_s) \approx 1.7090$ and $Z_s = Y_s/p_s \approx 4.0884$, utility $\sqrt{Y_sZ_s} \approx 2.6433$. The big generation eats $Y_b \approx 1.9558$ and $Z_b \approx 2.1455$, utility $\approx 2.0484$. Members of a small generation save at a high interest rate; members of a big generation, the lecturer among them, get a very bad return on their savings because so many of them are pouring money into the same assets. Other writers, the lecture notes, made the same point about housing: big generations squeeze into the same houses, and small generations inherit plenty.

The lecturer is careful about what this proves. The matching of births and stock prices could be a coincidence. What the model shows is that demography *can* have a large effect on equilibrium interest rates and asset prices with fully rational people, and that a controversy with plausible arguments on both sides cannot be settled until someone writes down a model, which, he stresses, can be simple enough for an undergraduate to solve.

## 6.12 Exercises

1. **(Concept)** Suppose everyone knows the world ends after generation 100: there will be no generation 101. (a) Explain why no generation participates in a voluntary pay-as-you-go scheme. (b) In the parable of Section 6.3, generation 10 also wants to stop paying, yet it cannot stop without hurting someone. Why is that situation different from (a)?
2. **(Computation)** In the parable of the mother's operation, let the gift be $B = 100$ and suppose money triples over a generation ($R = 3$). Find each later generation's loss in its own present value terms, the present values at the operation date of the first four generations' losses, and the sum of all the losses.
3. **(Computation)** In a pay-as-you-go system, real wages grow at 1.5 percent a year, the number of workers grows at 1 percent a year, and 30 years pass between paying the tax and receiving the benefit. (a) Using Proposition 6.2, find the annual rate of return on contributions. (b) If the real interest rate is 3 percent a year, what fraction of a contribution's present value is lost? (c) Repeat (b) for a stable population.
4. **(Computation)** In the baby boom parable, every young person pays 1 and every old person needs 1. Cohort sizes are $1, 1, 2, 1, 1, \ldots$, and any surplus is invested at the interest factor $R$ per generation. (a) With $R = 1.5$, find the trust fund after the boom generation's youth, the money available when the boom generation is old, and the surplus or deficit then. (b) Repeat with $R = 1$. What does the comparison say about the claim that the baby boom caused the crisis?
5. **(Application)** A stylized benefit rule (an author-built schematic with the slopes quoted in Lecture 11, not the official formula) pays a retiree with average relative wage $x$ the fraction $f(x)$ of the current average wage, where $f$ has slope 0.9 up to $x = 0.2$, slope 0.32 from 0.2 to 1.25, slope 0.15 from 1.25 to 2, and is flat beyond 2, with $f(0) = 0$. Compute $f(x)$ and the replacement ratio $f(x)/x$ for $x = 0.1, 0.5, 1, 2, 4$, and explain how the rule redistributes.
6. **(Computation)** Redo the decade model of Section 6.3 (taxes of 12 in each of four working decades, benefits of 24 in each of two retired decades, everything measured from age 10) with an interest rate of 10 percent per decade. Find the present values of taxes and benefits for a full-contribution cohort, its loss as a fraction of its taxes, and the perpetuity value $L/r$ of the losses of all steady-state cohorts.
7. **(Application)** In a privatization plan, 3 of a worker's 12 in taxes go into a personal stock account; the government borrows the missing 3 to pay current retirees, and the worker must repay the loan with interest at retirement, 30 years later. Over those 30 years bonds grow by the factor 2.5. (a) What annual bond rate is that? (b) How much does the worker owe at retirement? (c) Find her net gain or loss relative to the old system if the stock account grows by a factor of 3, or by a factor of 2. (d) Restate the plan as a single financial transaction.
8. **(Computation)** In the overlapping generations economy with land, let each generation have endowment $(4, 1)$ and utility $\tfrac12\ln Y + \tfrac12\ln Z$, with land producing 1 apple per date and generation 0 owning the land. Find the stationary present value price $p$, the interest rate, $Y$, $Z$, and the price of land computed two ways. Check that the market at date 1 clears.
9. **(Computation)** In the economy of Exercise 8, introduce Social Security: each young person gives 1 apple to the old. Find the new $p$, interest rate, consumptions and land price. Compare the utility $\sqrt{YZ}$ of a typical generation and the consumption of generation 0 with Exercise 8, and find the present value of the scheme to a typical generation at the new prices.
10. **(Proof)** In Theorem 6.4, suppose the old have no endowment, $o = 0$. (The theorem assumed $o > 0$ only to make $g$ quadratic; here you verify the conclusions directly.) (a) Show that $g$ is linear and that $p^\ast = (1 - a)y/\big(n(1 - a)y + n\delta\big)$. (b) Prove that $1 + r = n\big(1 + \delta/((1 - a)y)\big)$, and interpret the formula. (c) Evaluate it for $a = \tfrac12$, $y = 3$, $\delta = 1$, $n = 1$, and check by solving $g(p) = 0$ directly.
11. **(Proof)** In the economy of Theorem 6.4 with cohort $t$ of size $n^t$, each old person receives $b$ and each young person pays $b/n$. (a) Show that the present value at date 1, at prices $p_t = p^{t-1}$, of cohort $t$'s net receipts is $b(np)^{t-1}(np - 1)$ for $t \ge 1$. (b) Prove that when $np < 1$ these values sum to $-b$, exactly offsetting generation 0's gain. (c) What happens when $np = 1$, and how does it relate to the warning at the end of Section 6.3?
12. **(Concept and computation)** Remove the land from the base economy. (a) Show that the stationary equation has roots $p = 1$ and $p = 3$. (b) Show that $p = 3$ is autarky. (c) At $p = 1$, find each generation's consumption and saving, and explain what object could carry that saving. (d) Compare utilities $\sqrt{YZ}$ at the two equilibria, and explain why the land of Section 6.6 rules both out.
13. **(Computation and proof)** For the economy of Exercise 8, (a) find the difference equation $\rho_{t+1} = h(\rho_t)$ of Section 6.8 and its fixed points; (b) iterate it from $\rho_2 = 0.60$ and from $\rho_2 = 0.65$ until the outcome is clear; (c) explain why neither path is an equilibrium.
14. **(Computation)** Tobin's economy with slower growth: each generation is 1.5 times as large as the one before, each person has endowment $(3, 1)$, utility weights $\tfrac12$, and the land produces 1 apple per young person. (a) Find $p$, the interest rate per period and per year (30-year periods), and the utility $\sqrt{YZ}$. (b) Add Social Security with 1 apple per old person, financed by the young. Find the new $p$, the interest rate per period and per year, utility, and the present value of the scheme to a young person. Check that $1 + r > n$ in both cases.
15. **(Computation)** Alternating generations with a bigger boom: small generations are one $(3, 1)$ person, big generations are three such people, and land produces 1 apple per date. (a) Write the two market-clearing equations and solve them exactly for $p_s$ and $p_b$. (b) Find both interest rates and both land prices. (c) Which generation is better off? (d) One interest rate is negative. Why does that not contradict Section 6.8?
16. **(Concept)** A columnist writes: "Everybody knows the stock market will fall when the big generation retires. Smart investors will sell now, so the fall will happen today, and then prices will stay flat." Using the alternating-generations economy of Section 6.11, explain precisely what is wrong. Compute the return on land over a period in which its price falls from 2.0884 to 1.2910, and compare it with that period's interest rate.
17. **(Proof)** (a) Suppose $\pi_t = p\,(\pi_{t+1} + 1)$ for all $t \ge 1$, with $0 < p < 1$, and that the sequence $\pi_t$ is bounded. Prove that $\pi_t = p/(1 - p)$ for every $t$. (b) Show that without boundedness there are other solutions, and describe them. (c) In the alternating economy, show that $\pi_S = p_s(1 + \pi_B)$ and $\pi_B = p_b(1 + \pi_S)$ have the unique solution $\pi_S = (p_s + p_sp_b)/(1 - p_sp_b)$, $\pi_B = (p_b + p_bp_s)/(1 - p_sp_b)$ when $p_sp_b \ne 1$.

### Solutions

> **Solution 6.1**
>
> (a) Generation 100, when young, knows that nobody will pay it anything when it is old, so giving to the old is a pure loss and it refuses. Generation 99 knows generation 100 will refuse, so it would get nothing back when old; it refuses too. Repeating the argument backwards, every generation refuses: backward induction unravels the scheme from the end.
>
> (b) In (a) the last generation's refusal costs it nothing in the future, because there is no future. In the parable there is no last generation, and the scheme is already running: generation 10's mother has already paid her own mother. If generation 10 stops, it does not undo the original gift; it simply leaves its own mother as the one who paid and never got back. Stopping is a transfer away from one's own parent, which nobody wants to make.

> **Solution 6.2**
>
> Each later generation pays 100 and receives 100 one generation later, worth $100/3$ at the time it pays, so its loss is $100 - 100/3 = 66.67$, that is $B(1 - 1/R) = 100\cdot\tfrac23$.
>
> At the operation date the losses are $66.67$, $66.67/3 = 22.22$, $22.22/3 = 7.41$ and $7.41/3 = 2.47$ for the first four generations.
>
> The sum is the geometric series $66.67\cdot(1 + \tfrac13 + \tfrac19 + \cdots) = 66.67\cdot\tfrac{1}{1 - 1/3} = 66.67\cdot 1.5 = 100$, exactly the gift, as Theorem 6.1 says. The higher the interest rate, the more of the burden falls on the first payers.

> **Solution 6.3**
>
> (a) The wage bill grows by the factor $1.015\times 1.01 = 1.02515$ a year, so by Proposition 6.2 the return on contributions is 2.515 percent a year.
>
> (b) One unit contributed returns $1.02515^{30} = 2.1069$ units after 30 years, while at 3 percent it could have become $1.03^{30} = 2.4273$. The present value of the return is $2.1069/2.4273 = 0.868$ per unit contributed, a loss of $13.2$ percent.
>
> (c) With a stable population the return is $1.015^{30} = 1.5631$, worth $1.5631/2.4273 = 0.644$: a loss of $35.6$ percent. Population growth helps a lot, but as long as the wage bill grows more slowly than the interest rate, every generation loses.

> **Solution 6.4**
>
> (a) During the boom's youth two young people pay 2 and the one old person needs 1, so 1 goes into the trust fund. One generation later it is worth $1\times 1.5 = 1.5$. The two boomers now need 2; the one young person pays 1. Available: $1 + 1.5 = 2.5$, so there is a surplus of $0.5$.
>
> (b) With $R = 1$ the fund is still 1 when the boomers retire, so $1 + 1 = 2$ exactly covers the 2 needed: no surplus and no deficit.
>
> The boom never creates a deficit: a large generation pays in before it draws out. With a positive interest rate it even leaves a surplus. Blaming the boomers confuses the timing; the low returns come from the original gift, and the boom, if its surplus is invested, postpones the reckoning.

> **Solution 6.5**
>
> The function's values at the bend points are $f(0.2) = 0.9\times 0.2 = 0.18$, $f(1.25) = 0.18 + 0.32\times 1.05 = 0.516$, and $f(2) = 0.516 + 0.15\times 0.75 = 0.6285$.
>
> $x = 0.1$: $f = 0.09$, ratio $0.9$. $x = 0.5$: $f = 0.18 + 0.32\times 0.3 = 0.276$, ratio $0.552$. $x = 1$: $f = 0.18 + 0.32\times 0.8 = 0.436$, ratio $0.436$. $x = 2$: $f = 0.6285$, ratio $0.314$. $x = 4$: $f = 0.6285$ (flat beyond 2), ratio $0.157$.
>
> The values reproduce the lecture's two data points approximately: 9 percent for a relative wage of 0.1 and about 44 percent for the average worker. Because $f$ is concave, the replacement ratio falls steadily with lifetime earnings: a low earner receives 90 cents of benefit per unit of relative wage, an earner at four times the average receives under 16 cents. Since taxes are proportional to wages (up to the cap), low earners get much more per dollar of tax: the rule redistributes from rich to poor.

> **Solution 6.6**
>
> Taxes: $12/1.1 + 12/1.1^2 + 12/1.1^3 + 12/1.1^4 = 10.909 + 9.917 + 9.016 + 8.196 = 38.04$.
>
> Benefits: $24/1.1^5 + 24/1.1^6 = 14.902 + 13.547 = 28.45$.
>
> Loss: $38.04 - 28.45 = 9.59$, which is $9.59/38.04 = 25.2$ percent of taxes, close to the lecturer's estimate of about 25 percent for the real economy. The perpetuity value of all steady-state cohorts' losses, one decade before the first loss, is $9.59/0.10 = 95.89$. At the lower interest rate each generation loses less in its own terms, but the losses are discounted less too, so their total value is larger.

> **Solution 6.7**
>
> (a) $2.5^{1/30} - 1 = 0.0310$, about 3.1 percent a year.
>
> (b) She owes $3\times 2.5 = 7.5$.
>
> (c) If stocks triple, the account holds 9; after repaying 7.5 she has $1.5$ more than under the old system, whose benefits she still receives in full. If stocks double, the account holds 6; she is $1.5$ short, and under the plan her benefit is cut by $1.5$.
>
> (d) Opting in equals keeping the old system unchanged and, in addition, borrowing 3 at the bond rate and investing it in stocks: a leveraged bet that stocks beat bonds. The old are paid in full; Gore's objection fails. But the gain is not free: in the bad outcome she loses.

> **Solution 6.8**
>
> Supply at each date is $1 + 4 + 1 = 6$. The stationary equation is $\tfrac12(4 + p)/p + \tfrac12(4 + p) = 6$. Multiply by $2p$: $(4 + p) + p(4 + p) = 12p$, so $p^2 + 5p + 4 = 12p$ and $p^2 - 7p + 4 = 0$. The roots are $(7 \pm \sqrt{33})/2$, that is $0.6277$ and $6.3723$; Theorem 6.4 picks $p = (7 - \sqrt{33})/2 \approx 0.6277$.
>
> Interest rate: $1/p - 1 \approx 0.5931$, or 59.3 percent per period. Consumptions: $Y = \tfrac12(4 + p) \approx 2.3139$ and $Z = Y/p \approx 3.6861$; $Y + Z = 6$.
>
> Land, way 1: the young save $4 - Y \approx 1.6861$. Way 2: $p/(1 - p) = 0.6277/0.3723 \approx 1.6861$. They agree, so the young buy exactly the one acre.
>
> Date 1: generation 0 eats $1 + 1 + 1.6861 = 3.6861$ and the young eat $2.3139$, total $6$. The market clears.

> **Solution 6.9**
>
> Endowments become $(3, 2)$, supply is still 6. The equation $\tfrac12(3 + 2p)/p + \tfrac12(3 + 2p) = 6$, multiplied by $2p$, gives $(3 + 2p)(1 + p) = 12p$, so $2p^2 + 5p + 3 = 12p$ and $2p^2 - 7p + 3 = 0$, with roots $(7 \pm 5)/4$, that is $\tfrac12$ and $3$. So $p = \tfrac12$ and the interest rate is exactly 100 percent, up from 59.3 percent.
>
> Consumptions: $Y = \tfrac12(3 + 1) = 2$ and $Z = 2/\tfrac12 = 4$. Land: the young save $3 - 2 = 1$, and $p/(1 - p) = 1$. The land price falls from $1.6861$ to $1$.
>
> Utility of a typical generation falls from $\sqrt{2.3139\times 3.6861} \approx 2.9205$ to $\sqrt{2\times 4} = 2\sqrt2 \approx 2.8284$. Generation 0 eats $1 + 1 + 1 + 1 = 4$ instead of $3.6861$: it gains.
>
> Present value of the scheme to a typical generation: $-1 + p = -0.5$ apples in young apples, worse than the $-1 + 0.6277 = -0.3723$ suggested by the old interest rate. All of this matches Theorem 6.6.

> **Solution 6.10**
>
> (a) With $o = 0$, $g(p) = y[(1 - a) + nap] - Sp = (1 - a)y + (nay - S)p$, which is linear. Here $S = ny + n\delta$, so $nay - S = -\big(n(1 - a)y + n\delta\big)$ and the root is $p^\ast = (1 - a)y/\big(n(1 - a)y + n\delta\big)$. It is positive and less than $1/n$ because $\delta > 0$.
>
> (b) $1 + r = 1/p^\ast = n\big((1 - a)y + \delta\big)/\big((1 - a)y\big) = n\big(1 + \delta/((1 - a)y)\big)$. The interest factor is the growth factor $n$ marked up by the ratio of the land's output per young person, $\delta$, to the saving of a young person, $(1 - a)y$ (with $o = 0$, a young person spends $ay$ and saves $(1 - a)y$). The more productive the land relative to what the young want to save, the higher the interest rate must be for the young to absorb the land.
>
> (c) $1 + r = 1\cdot(1 + 1/1.5) = 5/3$, so $p^\ast = 0.6$. Directly: $g(p) = 3(\tfrac12 + \tfrac12 p) - 4p = 1.5 - 2.5p$, which vanishes at $p = 0.6$.

> **Solution 6.11**
>
> (a) Cohort $t$ has $n^t$ members, each paying $b/n$ at date $t$: total $bn^{t-1}$, at price $p^{t-1}$. When old, at date $t + 1$, they receive $b$ each, $bn^t$ in total, at price $p^t$. Net: $-bn^{t-1}p^{t-1} + bn^tp^t = b(np)^{t-1}(np - 1)$.
>
> (b) The partial sums telescope: $\sum_{t=1}^{T} \big(b(np)^t - b(np)^{t-1}\big) = b(np)^T - b$. If $np < 1$, $(np)^T \to 0$, so the sum is $-b$. Generation 0 receives $b$ at date 1 for nothing. The total over all generations is 0: Theorem 6.3 in the model.
>
> (c) If $np = 1$, every cohort $t \ge 1$ has net value $b\cdot 1\cdot 0 = 0$, yet generation 0 gained $b$. Summing by generations gives $b + 0 + 0 + \cdots = b$, while summing by dates gives 0, because at every date the old receive exactly what the young pay. The two orders disagree because the payments, each of present value $b$ at every date, do not form an absolutely convergent series, so Theorem 6.3 does not apply. This is the zero-interest paradox of Section 6.3, and it can only occur when the interest rate equals the growth rate, which land rules out.

> **Solution 6.12**
>
> (a) Supply is $1 + 3 = 4$, so $\tfrac12(3 + p)/p + \tfrac12(3 + p) = 4$. Multiply by $2p$: $3 + 4p + p^2 = 8p$, so $p^2 - 4p + 3 = (p - 1)(p - 3) = 0$.
>
> (b) At $p = 3$ wealth is $3 + 3 = 6$, so $Y = 3$ and $Z = 3/3 = 1$: each generation eats its endowment. No trade happens. The interest rate is $1/3 - 1 = -2/3$, a negative real rate of about $-67$ percent per period.
>
> (c) At $p = 1$ wealth is 4, $Y = Z = 2$. The young save 1 apple and receive 1 apple when old. Without land there is no real asset to carry this saving; it could only be carried by something with no dividend that each young generation accepts because the next will accept it: Samuelson's money, or a pay-as-you-go promise. Its value is 1 apple at every date, and generation 0, who starts holding it, gains.
>
> (d) Utility is $\sqrt{3\times 1} \approx 1.7321$ in autarky and $\sqrt{2\times 2} = 2$ at $p = 1$. With land, Theorem 6.4 forces $p < 1/n = 1$, so $p = 1$ is excluded, and $p = 3$ would make land infinitely valuable. The land's positive dividend removes both of the paradoxical equilibria.

> **Solution 6.13**
>
> (a) Here $a = \tfrac12$, $y = 4$, $o = 1$, $n = 1$, $S = 6$. $A = (6 - 2 - 0.5)/0.5 = 7$ and $B = (0.5\times 4)/0.5 = 4$, so $h(\rho) = 7 - 4/\rho$. The fixed points solve $\rho^2 - 7\rho + 4 = 0$: $0.6277$ and $6.3723$, the two roots of Exercise 8.
>
> (b) From $0.60$: $h(0.60) = 7 - 6.6667 = 0.3333$, then $h(0.3333) = 7 - 12 = -5$. A negative price ratio is impossible. From $0.65$: $0.8462$, $2.2727$, $5.2400$, $6.2366$, and the sequence keeps rising towards $6.3723$.
>
> (c) The first path produces a negative price, which no equilibrium can have. On the second path the ratios approach $6.37 > 1$, so the present value prices eventually grow by more than a factor 6 each period and the land's present value is infinite, which no equilibrium can have either. Only $\rho_2 = 0.6277$ survives (Theorem 6.5).

> **Solution 6.14**
>
> (a) $S = 1 + 1.5\times 3 + 1.5\times 1 = 7$. Then $g(p) = (3 + p)(\tfrac12 + 0.75p) - 7p = 0.75p^2 - 4.25p + 1.5$. Multiplying by 4: $3p^2 - 17p + 6 = 0$, so $p = (17 - \sqrt{217})/6 \approx 0.3782$ (the other root exceeds $1/n = 0.667$). The interest rate is $1/p - 1 \approx 1.6442$, or 164.4 percent per period, $2.6442^{1/30} - 1 \approx 3.29$ percent a year. $Y = \tfrac12(3 + p) \approx 1.6891$, $Z = Y/p \approx 4.4664$, utility $\sqrt{YZ} \approx 2.7467$. Check: $1 + r \approx 2.644 > 1.5$.
>
> (b) Each young person pays $1/1.5 = \tfrac23$, so endowments are $(\tfrac73, 2)$. $g_1(p) = (\tfrac73 + 2p)(\tfrac12 + 0.75p) - 7p = 1.5p^2 - 4.25p + \tfrac76$. Multiplying by 12: $18p^2 - 51p + 14 = 0$, so $p = (51 - \sqrt{1593})/36 = (17 - \sqrt{177})/12 \approx 0.3080$. The interest rate is $\approx 2.2469$, or 224.7 percent per period, about 4.00 percent a year. $Y = \tfrac12(\tfrac73 + 2p) \approx 1.4747$, $Z = Y/p \approx 4.7880$, utility $\approx 2.6572$, down from $2.7467$. The scheme's present value to a young person is $-\tfrac23 + 0.3080 \approx -0.3587$. Check: $1 + r \approx 3.247 > 1.5$, so $np \approx 0.462 < 1$.

> **Solution 6.15**
>
> (a) When the small generation is young: supply $3 + 3 + 1 = 7$ and $3\cdot\tfrac12(3 + p_b)/p_b + \tfrac12(3 + p_s) = 7$. When the big generation is young: supply $1 + 9 + 1 = 11$ and $\tfrac12(3 + p_s)/p_s + 3\cdot\tfrac12(3 + p_b) = 11$.
>
> The second equation is $\tfrac12 + 1.5/p_s + 4.5 + 1.5p_b = 11$, so $p_b = 4 - 1/p_s$. The first is $4.5/p_b + 1.5 + 1.5 + 0.5p_s = 7$, so $p_b = 9/(8 - p_s)$. Equating and multiplying by $p_s(8 - p_s)$: $9p_s = (4p_s - 1)(8 - p_s) = 33p_s - 4p_s^2 - 8$, so $4p_s^2 - 24p_s + 8 = 0$, $p_s^2 - 6p_s + 2 = 0$, $p_s = 3 - \sqrt7 \approx 0.3542$. Then $p_b = 4 - 1/(3 - \sqrt7) = 4 - (3 + \sqrt7)/2 = (5 - \sqrt7)/2 \approx 1.1771$.
>
> (b) $r_s = 1/p_s - 1 \approx 1.8229$ (182.3 percent); $r_b = 1/p_b - 1 = (\sqrt7 - 4)/9 \approx -0.1505$ ($-15.0$ percent). Land when the small generation is young: its saving $(3 - p_s)/2 = \sqrt7/2 \approx 1.3229$. When the big generation is young: $3\big(3 - \tfrac12(3 + p_b)\big) = \tfrac32(3 - p_b) = \tfrac34(1 + \sqrt7) \approx 2.7343$. Check: $p_s(1 + 2.7343) \approx 1.3229$ and $p_b(1 + 1.3229) \approx 2.7343$.
>
> (c) Small: $Y_s = \tfrac12(3 + p_s) \approx 1.6771$, $Z_s \approx 4.7343$, utility $\approx 2.8178$. Big: $Y_b \approx 2.0886$, $Z_b \approx 1.7743$, utility $\approx 1.9250$. The small generation is much better off.
>
> (d) Section 6.8's argument requires the land's present value to be finite. With alternating rates that needs $p_sp_b < 1$, not each $p < 1$: the discount over a full two-period cycle must be less than 1. Here $p_sp_b = 11 - 4\sqrt7 \approx 0.4170$. The big generation, desperate to save, accepts a negative return for one period because the land's value is held up by the high return in the following period.

> **Solution 6.16**
>
> The columnist assumes that a predictable price fall is a profit opportunity. In the model the land price falls from $2.0884$ to $1.2910$ when the big generation retires, yet the return to anyone holding land over that period is $(1.2910 + 1)/2.0884 = 1.0970$, exactly $1/p_b$, the interest rate of that period. No other way of saving does better, so there is nothing to arbitrage.
>
> "Selling now" is not available either: whoever sells must sell to the young of that date, and the land must be held by someone. The big generation must save during its youth and must dissave in old age; it cannot move its saving outside its lifetime. The price falls because, after the big generation retires, the next young generation is small, so the interest rate applying to the following period is high ($r_s \approx 139$ percent) and discounts the land's future dividends heavily. Prices stay flat only if interest rates stay constant, which is exactly what demography prevents.

> **Solution 6.17**
>
> (a) Let $\pi^\ast = p/(1 - p)$; it satisfies $\pi^\ast = p(\pi^\ast + 1)$. Subtracting, $e_t = \pi_t - \pi^\ast$ satisfies $e_t = pe_{t+1}$, and repeating $k$ times, $e_t = p^ke_{t+k}$. If $|\pi_t| \le M$ for all $t$, then $|e_{t+k}| \le M + \pi^\ast$, so $|e_t| \le p^k(M + \pi^\ast)$ for every $k$. Since $0 < p < 1$, $p^k \to 0$, so $e_t = 0$: $\pi_t = \pi^\ast$ for every $t$.
>
> (b) Any $\pi_t = \pi^\ast + Cp^{-t}$ with a constant $C$ solves the recursion: $p(\pi_{t+1} + 1) = p\pi^\ast + p + Cp^{-t} = \pi^\ast + Cp^{-t}$. For $C > 0$ the price explodes (a bubble); for $C < 0$ it eventually turns negative. Neither can be an equilibrium in our economy: a negative price is impossible, and an exploding price would exceed the young's savings, which are bounded by their endowment.
>
> (c) Substitute the second equation into the first: $\pi_S = p_s + p_sp_b(1 + \pi_S)$, so $\pi_S(1 - p_sp_b) = p_s + p_sp_b$. When $p_sp_b \ne 1$ this has the unique solution $\pi_S = (p_s + p_sp_b)/(1 - p_sp_b)$, and then $\pi_B = p_b(1 + \pi_S) = p_b(1 + p_s)/(1 - p_sp_b) = (p_b + p_bp_s)/(1 - p_sp_b)$. With the numbers of Section 6.11, $\pi_S = (0.4180 + 0.3810)/(1 - 0.3810) = 1.2910$.

## 6.13 Summary

Social Security looks bankrupt for a reason that has little to do with waste, baby booms or bad investments. When the system switched from prefunding to pay-as-you-go, the first retirees received benefits they never paid for, about \$17 trillion in today's dollars by the lecturer's estimate. In a pay-as-you-go system every later generation earns only the growth rate of the wage bill, below the interest rate, and the present value of all those shortfalls is exactly the original gift. No generation can stop without hurting its own parents. Privatization in the Bush form is not impossible, but it is equivalent to borrowing at the bond rate to buy stocks; it does not erase the inherited debt.

To see how Social Security affects the interest rate itself, the course turns to the overlapping generations model, augmented with land. It looks like an infinite system of equations with expectations of expectations, but Fisher's two lessons (put the land's dividends into the original owner's endowment; use present value prices) and the symmetry of the economy reduce it to one quadratic equation. Land, a perpetual source of dividends, must have a finite price, so the interest rate must exceed the growth rate; this removes Samuelson's paradoxes, and in this model it also forces the stationary equilibrium to be the only one. Inside the model, Social Security raises the interest rate and lowers every later generation's welfare; population growth softens the loss but cannot eliminate it; and alternating generation sizes produce predictable swings in interest rates and land prices with fully rational people.

- Pay-as-you-go returns the growth rate of the wage bill (Proposition 6.2); the gift to the first retirees is paid for exactly by all later generations' losses (Theorems 6.1 and 6.3), provided the interest rate is positive.
- The baby boom postponed the crisis; it did not cause it.
- In the overlapping generations economy with land, the stationary equation $(y + op)[(1 - a) + nap] = Sp$ has exactly one admissible root, $p^\ast < 1/n$; land's price is the present value of its dividends even though nobody holds it for more than one period (Theorem 6.4).
- Base economy: $p = 3 - \sqrt6 \approx 0.55$, $r \approx 81.6$ percent per generation, land price $\sqrt6/2 \approx 1.22$. With Social Security, $r \approx 161.8$ percent.
- Land forces $1 + r > n$, so Social Security has negative present value for every generation after the first (Theorem 6.6), and Tobin's "more children" helps but cannot make the loss disappear.
- Alternating generations: interest rates are low and asset prices high when a big generation is young; predictable price changes are not arbitrage opportunities when interest rates change.
- The lecture's general lesson: a public controversy with plausible arguments on both sides is settled only by writing down a model and solving it.

## Sources

- Yale ECON 251 Financial Theory (John Geanakoplos), Open Yale Courses, [course page](https://oyc.yale.edu/economics/econ-251).
- Lecture 11, "Social Security": the program's history and rules, the political debate, the mother's-operation parable, wage growth, the baby boom, the decade model and its 15-percent example, the \$17 trillion estimate, privatization. [Lecture 11](https://oyc.yale.edu/economics/econ-251/lecture-11).
- Lecture 12, "Overlapping Generations Models of the Economy": backward induction and the need for an infinite horizon, Allais and Samuelson, the model with land, financial equilibrium and the dividend convention, Fisher's reduction to one equation, the price of land, the positive interest rate, Social Security in the model. [Lecture 12](https://oyc.yale.edu/economics/econ-251/lecture-12).
- Lecture 13, "Demography and Asset Pricing: Will the Stock Market Decline when the Baby Boomers Retire?": the general non-symmetric equations, Fisher's reduction revisited, comparative statics, Tobin and population growth, births and the stock market, alternating generations. [Lecture 13](https://oyc.yale.edu/economics/econ-251/lecture-13).
- Forward references: Lecture 24, "Risk, Return, and Social Security" (Chapter 10 of this textbook), for risk and the lecturer's reform plan; Lecture 1 for the stock market chart.
- Exercise 6 is modelled on the problem-set computation Lecture 11 describes; the problem set itself is not among the retained course materials. All other exercises are original.
- Author material beyond the course, marked as such in the text: the date of the Social Security Act (1935); the general Theorem 6.4 with growth and an arbitrary patience weight; the uniqueness argument of Theorem 6.5 (Section 6.8); the general welfare proof of Theorem 6.6; the alternative dividend convention in Section 6.10; the stylized benefit schematic of Exercise 5.
- Supplementary references (not part of the course materials): M. Allais, *Économie et intérêt* (Paris, 1947); P. A. Samuelson, "An Exact Consumption-Loan Model of Interest with or without the Social Contrivance of Money", *Journal of Political Economy* 66 (1958).
