## 11.1 The question the standard theory cannot ask

Through most of ECON 251 the price of an asset has been a *fundamental value*: take the cash flows the asset will pay, discount them, adjust for risk, and the result is the price. In that world a loan is a trivial object. Everyone who promises to repay does repay, so the only thing to negotiate is the interest rate, and supply and demand for loans set it. Geanakoplos opens Lecture 25 by saying that this left finance "woefully unprepared" for the crisis of 2007-09, and he names what was missing: in the majority of real loans the borrower must agree on an interest rate *and* on how much collateral he will put up to guarantee repayment, and the textbooks ignore the second term.

Here is the puzzle that makes the omission serious. In 2000 a buyer of a non-government-backed mortgaged house in the United States put down about 14 percent of the price. In 2006 the average down payment was below 3 percent. In 2007 lenders demanded 25 percent. The houses were physically the same houses. Yet house prices roughly doubled between 2000 and 2006 and then fell. A theory in which price equals discounted cash flow has no variable that corresponds to "how much cash you must put down", so it cannot even state this fact, let alone explain it.

This chapter builds the theory of the last two lectures of the course, the **Leverage Cycle**. The plan is:

1. Define collateral, loan-to-value, margin and leverage precisely, and show how a loan secured only by an asset delivers *less* than was promised when the asset is worth little (Section 11.2).
2. Show how securitisation turned risky loans into apparently safe bonds, and why the safety depended on an assumption about how much a foreclosed house sells for (Section 11.3).
3. Resolve an apparent mathematical contradiction: how can "supply equals demand" determine both an interest rate and a leverage? (Section 11.4).
4. Solve the lecturer's two-period model completely, with a theorem on why only one kind of loan is traded (Section 11.5).
5. Solve the three-period model, in which a small piece of bad news produces a crash far larger than anyone's own revision of beliefs justifies (Section 11.6).
6. Compare the model with what happened in 2006-09, and with the policy proposals of the lecturer (Sections 11.7 and 11.8).

The lecturer says plainly that this material was not examined: "nothing of what I say these last two days you should feel is going to be on the exam." Treat it as the course's capstone. It uses only the tools you already have, expected values, budget constraints and indifference conditions, and it shows what happens to them when promises can be broken.

## 11.2 Promises, collateral and the language of leverage

### The real problem

A promise to pay tomorrow is worth only as much as the chance that it is kept. A lender has two ways to protect himself. He can investigate the borrower: income, other debts, honesty. That is expensive, and for a loan that will be sold on to thousands of investors it is impossible. Or he can ask for **collateral**: an asset that the lender may seize if the promise is broken. Houses are the best collateral in the economy because they are durable, cannot be hidden and have a market price. Geanakoplos argues that this is why the most sophisticated part of the financial system turned out to be the mortgage market and not the stock market.

### Definitions and notation

Take one unit of an asset, whose market price is $p$. Suppose it is pledged as collateral for a loan that delivers $L$ units of cash to the borrower today. Throughout this chapter the loan is **non-recourse**: if the borrower fails to pay, the lender may take the collateral and nothing else. (In some United States states this is the law; in others, the lecturer notes, lenders in practice take the house and do not pursue the borrower's income.) Define:

- **Loan to value**: $\mathrm{LTV} = L/p$, the fraction of the price that is borrowed.
- **Margin** (or haircut, or down payment rate): $m = (p - L)/p = 1 - \mathrm{LTV}$, the fraction of the price the buyer must pay in cash.
- **Leverage**: $\Lambda = p/(p - L) = 1/m$, the value of the asset held per unit of own cash.
- **Collateral rate**: $p/L = 1/\mathrm{LTV}$, the value of the collateral per unit borrowed.

These four numbers are the same information in different clothes. Knowing one gives the other three. The lecturer says he prefers leverage; practitioners often quote the margin; regulators quote LTV.

> **Worked example 11.1: one house, four numbers**
>
> A house worth \$100 protects a loan of \$80. Then $\mathrm{LTV} = 80/100 = 0.80$, the margin is $m = 20/100 = 0.20$, the leverage is $\Lambda = 100/20 = 5$ and the collateral rate is $100/80 = 1.25$, that is 125 percent. This is the example the lecturer works at the board.
>
> Two figures from the same lecture show how far real leverage went. A bank buying a triple-A security under capital rules had to put down only 1.6 percent in cash, so $\Lambda = 1/0.016 = 62.5$, which the lecturer rounds to "60 to 1". A household buying a house in 2006 with a down payment of 3 percent had $\Lambda = 1/0.03 \approx 33$; the lecturer's own figure in Lecture 26 is "33 or 35 to 1". With a 14 percent down payment, as in 2000, $\Lambda = 1/0.14 \approx 7.1$, "7 to 1" in the lecture. A fall of the down payment from 14 percent to 3 percent therefore multiplies the house that a fixed amount of cash can control by more than four.

### Collateral changes what is delivered

Leverage matters because a collateralised promise does not always deliver what it says. Suppose the collateral will be worth $y_s$ in state $s$ and the borrower has promised to pay $j$ in every state. Because the lender can take only the collateral, in each state the borrower either pays the promise or hands over the collateral, whichever costs him less. So

$$
\text{delivery in state } s = \min\{\, j,\; y_s \,\}.
$$

A borrower with a house worth \$100 who owes \$160 does the arithmetic the lecturer describes: "why should they pay 160,000 when the house is only worth 100,000?" He walks away, and the lender receives \$100 (less costs), not \$160. The borrower's own payoff is $\max\{y_s - j, 0\}$: a call-option-like payoff that never goes negative. This is the only departure from the standard theory in the whole model, and it is enough to change everything. When $j \le \min_s y_s$ the promise is **riskless**: it is delivered in full in every state. When $j$ exceeds the collateral's worst value, the promise is partly **defaulted** in the bad state.

The price of a promise therefore depends on both the promise and the collateral behind it, not on the promise alone. The "interest rate" is read off the price: if a promise of $j$ sells for $\pi$, the borrower receives $\pi$ today and promises $j$, so the promised gross interest rate is $j/\pi$.

> **Key idea: a loan is a pair**
>
> A contract is a pair (promise, collateral). Its delivery is $\min\{j, y_s\}$ state by state, and its market price reflects that delivery. Different pairs are different securities with different prices. The textbook "interest rate" is the special case in which the collateral is always sufficient.

### Why people disagree about value

The lecturer's second ingredient is that buyers differ in how much an asset is worth to them. He gives four reasons for the disagreement: some buyers are more risk tolerant, some are more optimistic about the good outcome, some simply enjoy the asset (a family that will live in a house versus a New York lender who treats it as an income stream), and some have more expertise in reading the loan-level data. When valuations differ, the price is set by the marginal buyer, the person indifferent between buying and selling, exactly as in the football-ticket example of Lecture 1. If the people with the highest valuations are rich, or can borrow a lot, then few of them are needed to buy the whole supply, the marginal buyer is a high-valuing person, and the price is high. If they cannot borrow, many buyers with lower valuations must be recruited and the price is low. The price moves even though the cash flows have not changed. The remainder of the chapter turns this paragraph into mathematics.

## 11.3 Securitisation and the apparent creation of safety

### How the safe bond was made

Section 11.2 argued that collateral makes promises believable. Securitisation, discussed in the lecture "at one of those special classes" before Lecture 25, pushes the same idea one level up. A bank pools a large number of mortgages and cuts the pool's cash flow into slices called **tranches**. Losses fall on the lowest slice first (the residual and the lowest-rated bonds) and move up only when the slices below are exhausted. The top slice, rated triple-A, is hit only when the pool as a whole loses more than the thickness of everything under it. The lecturer's definition of triple-A is a bond with a 1-in-100 chance of losing any principal in ten years; the lecture says it was applied to a pool of roughly \$1 trillion of subprime loans, about 81 percent of which was sold as triple-A.

Let us build a small version with original numbers. A pool of 1000 equal loans has total principal \$1000 million. The slices, from the bottom, have these thicknesses as shares of principal:

| Tranche | Thickness | Attaches at pool loss | Detaches at |
|---|---|---|---|
| Residual | 5% | 0% | 5% |
| BBB | 4% | 5% | 9% |
| A | 5% | 9% | 14% |
| AA | 5% | 14% | 19% |
| AAA | 81% | 19% | 100% |

If the pool loses a fraction $\ell$ of its principal, the loss rate of a tranche that attaches at $a_k$ and detaches at $d_k$ is

$$
\mathrm{loss}_k(\ell) = \frac{\min\{\max\{\ell - a_k,\, 0\},\; d_k - a_k\}}{d_k - a_k}.
$$

The pool loss $\ell$ itself is the product of two numbers: the fraction $f$ of loans that default, and the **severity** $s$, the fraction of a defaulted loan that is lost after the house is sold. So $\ell = f s$. This product is where the safety of the AAA bond was supposedly decided.

> **Worked example 11.2: how many defaults reach the triple-A bond?**
>
> The AAA tranche is touched when $\ell > 0.19$, that is when $f s > 0.19$, so $f > 0.19/s$.
>
> - Severity $s = 0.20$: the house sold for 80 percent of the loan, as the lecturer says investors once assumed "it could never be less than 80 percent". Then $f > 0.19/0.20 = 0.95$. Ninety-five percent of all borrowers must default before the AAA bond loses a cent.
> - Severity $s = 0.50$: $f > 0.38$.
> - Severity $s = 0.75$: the house sells for a quarter of the loan, which the lecturer reports as the average subprime recovery by 2009. Then $f > 0.19/0.75 = 0.2533$. One borrower in four is enough.
>
> Now take a scenario with $f = 30\%$ and $s = 60\%$. The pool loss is $\ell = 0.18$. The residual loses all, BBB loses all, A loses all, and AA loses $(0.18 - 0.14)/0.05 = 0.80$, that is 80 percent of its principal. AAA loses nothing. Thus a pool in which almost a third of the borrowers walk away can still leave the top bond untouched, but it destroys the middle ones.
>
> The structure is only as safe as the severity assumption. A change in $s$ from 0.20 to 0.75 divides the number of defaults that the AAA bond can survive by almost four.

The following figure plots the default fraction $f$ needed to touch the AAA tranche against severity, and marks the three cases above. Notice how steeply the curve falls on the left: the assumption that houses never sell for much less than their loans is doing most of the work.

<!-- visual:f11-1 -->

### Insurance on the slices, and why it was collateral-free

Some investors worried about the middle slices and bought insurance, a **credit default swap** (CDS), which pays the insured party the principal lost on a named bond. The lecturer stresses two features. First, the insurance was not limited to the amount of the bond: the lecture describes insurers writing about five times as much cover as the amount of dangerous bonds outstanding. Insurance that exceeds the thing insured is a bet, and the contract becomes close to an Arrow security paying in the single state "this pool goes bad". Second, the insurers' promises were themselves promises that should have been collateralised, but because the seller (AIG is the example he names) had a triple-A rating, buyers did not demand it.

An illustration with our pool: suppose the BBB tranche, \$40 million, loses 40 percent, which is \$16 million. A holder of \$40 million of cover collects \$16 million, which exactly offsets the loss. A speculator holding \$200 million of cover on the same tranche collects \$80 million. If insurers sold five times the bonds' value, a 40 percent loss on the bonds produces claims of 200 percent of the bonds' principal, and the insurers, who had no collateral behind their promises, are far worse off than the owners of the bonds. This is the sense in which the insurers lose a huge amount on top of the bondholders: the cover was about five times the dangerous bonds, so their losses are about five times the bondholders' losses.

### The market read the future before anyone lost money

The lecture reports that an index built from triple-B and triple-A subprime bonds of many pools, set at 100 at the start of 2006, collapsed in January to April 2007, with many of the triple-B bonds falling from about 100 to about 60. At that moment the stock market was still rising; it did not peak until 31 October 2007. The housing price index of Shiller had peaked in the third quarter of 2006. So the order of events was: housing prices turned, then the subprime bonds collapsed, then about ten months later the stock market followed. The lecturer shows data on loans issued in 2003 to 2007 by one lender. The cumulative losses on each new vintage, measured at the same age, were higher than on the vintage before. Realised losses were still tiny (around 1 percent), but the market extrapolated the worsening trend and priced the BBB bonds as if they would lose about 40 percent. Since the BBB slice was protected by only about 6 to 8 percent below it, the lecturer reasons that a 40 percent loss on it implies a pool loss of roughly 10 to 15 percent, which at 50 percent severity ($f = \ell/s$) means that 20 to 30 percent of borrowers lose their homes; he rounds this to about 30 percent. (The exact pool loss depends on how thick the BBB slice is: with the thicknesses of our table it would be $0.05 + 0.4 \times 0.04 = 6.6$ percent. The lecturer's figures are rough.) The lecturer's point is that "traders have already figured out" that things were bad, long before a delinquency became a foreclosure.

Prepayment shows the same fragility from a different angle. A subprime loan typically had a two-year locked period and a jump in interest in year three. A borrower who paid on time for two years could refinance into a cheaper loan, and about 70 percent of the 2003 loans did so between years two and three. The lender thereby got most of its money back early, and a hedge fund could think that its loss was capped at 30 percent. By 2007 the refinancing had vanished. It vanished, the lecturer says, not because interest rates rose but because lenders now asked for much more cash down, 25 percent instead of 3 percent, which borrowers did not have. The cap on losses disappeared. This is the first clear sign that it is the collateral demanded, not the interest charged, that matters.

## 11.4 One equation, two unknowns?

### The apparent contradiction

In the Fisher model of the course, supply of loans equals demand for loans, and that single equation determines a single number, the interest rate. If we add collateral we seem to have two unknowns, the interest rate and the leverage, and still one market. The lecturer says this is why economists ignored leverage: they "just didn't see any way to fit two variables with one equation". His resolution is that the question is badly posed.

### Many securities, many markets

Do not think of one loan with two attributes. Think of a *different security* for each pair (promise, collateral). Each security has its own market, and each market has its own supply-equals-demand equation producing its own price. In the lecturer's example the collateral is one unit of a risky asset $Y$ that is worth 1 in the good state and 0.2 in the bad state. A promise of $(0.2, 0.2)$, 0.2 in each state, is a security. A promise of $(0.3, 0.3)$ is another. So is $(0.5, 0.5)$. Each has a price. The "interest rate" and the "leverage" are then two different things read from the whole menu of prices, not two unknowns of one equation.

> **Worked example 11.3: delivery and price of two promises**
>
> Collateral: one unit of $Y$, worth 1 in state Up and 0.2 in state Down. No discounting, and gold today is worth the same as gold tomorrow to everyone.
>
> Promise $(0.2, 0.2)$. Delivery is $(\min\{0.2, 1\}, \min\{0.2, 0.2\}) = (0.2, 0.2)$. The lender gets 0.2 for sure. Because lenders do not discount and their gold is plentiful, competition drives the price to 0.2. The borrower receives 0.2 today and owes 0.2: gross interest rate $0.2/0.2 = 1$, an interest rate of zero.
>
> Promise $(0.3, 0.3)$. Delivery is $(\min\{0.3, 1\}, \min\{0.3, 0.2\}) = (0.3, 0.2)$. The borrower defaults by 0.1 in the Down state. A lender whose probability of Up is $g$ values the delivery at $0.3g + 0.2(1 - g) = 0.2 + 0.1g$. In the model of Section 11.5 the relevant lender has $g = a = 0.686$, so the price is $0.2 + 0.0686 = 0.2686$. (The lecture quotes "say .261" as an illustration; it does not derive it.) The promised gross interest rate in the Up state is $0.3/0.2686 = 1.117$, about 11.7 percent, although the actual expected return of the lender, who believes in Up with probability $g$, is lower because he sometimes receives 0.2 instead of 0.3.
>
> The risky promise is expensive for the borrower, the lender is paid 0.1 less in the bad state, and the two securities coexist in the price list at different "interest rates". There was no contradiction in determining both a price and a collateral level: there are several prices, one for each contract.

### Which contract is traded?

The menu of contracts leaves a question: of all contracts available, which are actually used? The lecturer's answer is the surprise of Lecture 26. In his model with heterogeneous optimism, "the economy as a whole" uses a single leverage: only the largest promise that can never default is traded. The next section proves this for the two-period example, and explains why the optimist who would so like to borrow more does not do so.

## 11.5 The two-period model: equilibrium leverage and price

### The economy

The lecturer's first model has two dates, 0 and 1. There are two assets.

- **Gold** ($X$): perfectly durable and storable. Gold held today is gold tomorrow, in every state.
- **The risky asset** ($Y$): think of a mortgage security, a house or an oil well. At date 1 it pays 1 unit of gold in state Up and $d$ units in state Down, with $0 < d < 1$. The lecturer uses $d = 0.2$.

There is a continuum of agents indexed by $h \in [0, 1]$, spread uniformly, so the population has total mass 1. Every agent starts with one unit of $Y$ and one unit of gold. Agent $h$ believes that state Up has probability $h$. He is risk neutral and does not discount: he wants to maximize gold consumed at date 0 plus expected gold consumed at date 1. Because a unit of gold today and a unit of gold tomorrow are worth the same to him, holding gold earns a gross return of exactly 1.

**Valuation.** Agent $h$ values one unit of $Y$ at

$$
v(h) = h\cdot 1 + (1 - h)\, d = d + (1 - d)\,h .
$$

For $d = 0.2$, $v(h) = 0.2 + 0.8h$: the most pessimistic agent ($h = 0$) values $Y$ at 0.2 and the most optimistic ($h = 1$) at 1. Valuations differ across agents only because beliefs differ. This is the heterogeneity of Section 11.2, in its simplest possible form.

**Borrowing.** Borrowing is possible only with collateral and without recourse (Section 11.2). If $L$ is the amount of gold that can be raised today against one unit of $Y$ pledged, $L$ is the cash raised per unit of collateral. We will find, in Theorem 11.1, that $L = d$, the worst-case value of $Y$. Take this as given for the next few paragraphs.

### The equilibrium without leverage, as a benchmark

Suppose first that no borrowing is allowed ($L = 0$). Agents with high $h$ buy $Y$, agents with low $h$ sell, and there is a **marginal agent** $a$: everyone above $a$ buys as much as possible, everyone below sells everything. The price must make $a$ indifferent, so $p = v(a) = d + (1 - d)\,a$. The buyers are the agents in $[a, 1]$, of mass $1 - a$, and each owns one unit of gold, so their total spending is $1 - a$. They must buy the units the sellers offer, mass $a$ of them. Market clearing for $Y$:

$$
p\,a = 1 - a .
$$

Substituting $p = d + (1-d)a$ gives $(1 - d)a^2 + (1 + d) a - 1 = 0$. For $d = 0.2$: $0.8a^2 + 1.2a - 1 = 0$, so $a = (-1.2 + \sqrt{1.44 + 3.2})/1.6 = 0.5963$ and $p = 0.2 + 0.8(0.5963) = 0.6770$.

### The equilibrium with leverage

Now let the buyers borrow $L$ against each unit of $Y$ they own at the end. After trading, the buyers own all the $Y$ in the economy, one unit in total (mass 1 of the asset), so they can raise $L \cdot 1 = L$. Their spending money is therefore their own gold plus the loan, $(1 - a) + L$:

$$
p\,a = (1 - a) + L .
$$

This is the heart of the lecture. The loans come from the sellers, who hold a total of $a$ units of gold plus the sale proceeds and do not mind lending: gold lent comes back with certainty, so they are indifferent.

Substituting $p = d + (1 - d)a$:

$$
(1 - d)\,a^2 + (1 + d)\,a - (1 + L) = 0 .
$$

This quadratic has exactly one positive root,

$$
a = \frac{-(1 + d) + \sqrt{(1 + d)^2 + 4(1 - d)(1 + L)}}{2(1 - d)} ,
$$

and one checks that it lies in $(0, 1)$ because the left side is negative at $a = 0$ (it equals $-(1+L)$) and positive at $a = 1$ (it equals $1 - L > 0$ when $L < 1$). The leverage of a buyer is $\Lambda = p/(p - L)$.

> **Worked example 11.4: the lecture's numbers, solved exactly**
>
> Take $d = 0.2$ and $L = d = 0.2$. The quadratic is $0.8a^2 + 1.2a - 1.2 = 0$, that is $a^2 + 1.5a - 1.5 = 0$.
>
> The discriminant is $1.5^2 + 4(1.5) = 8.25$, so $a = (-1.5 + \sqrt{8.25})/2 = (-1.5 + 2.8723)/2 = 0.6861$.
>
> The price is $p = 0.2 + 0.8(0.6861) = 0.7489$. Check the market-clearing equation: $p a = 0.7489 \times 0.6861 = 0.5138$ and $(1 - a) + L = 0.3139 + 0.2 = 0.5139$ (the small difference is rounding).
>
> The buyer puts down $p - L = 0.5489$ and holds a unit worth 0.7489, so the leverage is $\Lambda = 0.7489/0.5489 = 1.364$. The lecturer rounds $a$ to 0.69 and $p$ to 0.75, and quotes the leverage as roughly 1.35 to 1.38.
>
> Compare with the no-borrowing benchmark: $p = 0.6770$. Leverage raises the price of the same asset, with the same payoffs and the same beliefs, from 0.6770 to 0.7489, an increase of $0.7489/0.6770 - 1 = 10.6$ percent.
>
> Finally, the buyers' return. An agent $h$ who borrows to the limit buys $1/(p - d)$ units per unit of own gold. Each unit pays $1 - d$ net of the repayment in state Up and 0 in state Down. His expected gross return is $R(h) = h(1 - d)/(p - d) = h/a$, because $p - d = (1-d)a$.
>
> The marginal agent $h = a$ has $R = 1$, the return on gold, and so is indifferent. Every agent above $a$ has $R > 1$ and strictly wants to buy. At $h = 1$, $R = 1/0.6861 = 1.457$.

The next figure shows what the equilibrium looks like. The sloping line is the valuation $v(h)$. The agents above $a$ buy, those below sell, and the price is the height of the line at $a$. The shaded rectangle on the right is the spending power of the buyers, equal to their own gold plus the loan.

<!-- visual:f11-2 -->

The interactive below lets you change the amount that can be borrowed, $L$, and the bad-state payoff $d$ (a stand-in for how scary the worst case is), and watch the marginal buyer, the price and the leverage respond. Start at the default, then drag $L$ to zero: the price falls although nothing about the asset or the beliefs has changed.

<!-- visual:i11-1 -->

> **Proposition 11.1 (leverage raises the price)**
>
> In the two-period model with borrowing limit $L \in [0, d]$, the marginal buyer $a$ and the price $p$ are strictly increasing in $L$. Specifically $da/dL = 1/(2(1 - d)a + 1 + d) > 0$ and $dp/dL = (1 - d)\,da/dL > 0$.

**Proof.** Define $F(a, L) = (1 - d)a^2 + (1 + d)a - (1 + L)$. The equilibrium satisfies $F(a, L) = 0$. Differentiate with respect to $L$: $\partial F/\partial a \cdot da/dL + \partial F/\partial L = 0$. Here $\partial F/\partial a = 2(1-d)a + (1+d) > 0$ and $\partial F/\partial L = -1$, so $da/dL = 1/(2(1-d)a + 1 + d) > 0$ (the implicit function theorem applies because $\partial F/\partial a \neq 0$). Since $p = d + (1-d)a$, $dp/dL = (1-d)\,da/dL$. ∎

Numerical sanity check. At $d = 0.2$, $L = 0.2$, $a = 0.6861$: $da/dL = 1/(1.6 \times 0.6861 + 1.2) = 1/2.2978 = 0.4352$, and $dp/dL = 0.8 \times 0.4352 = 0.3482$. A finite difference between $L = 0.1$ ($p = 0.7136$) and $L = 0.2$ ($p = 0.7489$) gives $0.0353/0.1 = 0.353$. The two agree.

This is "leverage means high prices" in its cleanest form. In the fundamental-value theory the price depends on cash flows, beliefs and discount rates. None of these changes with $L$. What changes is *who can afford to buy*.

### Why only one contract is traded

An obvious question remains. The most optimistic agent ($h = 1$) is sure that state Up will occur. He would like to borrow more than $d$. Suppose he promises $j > d$ against one unit of $Y$. In the Down state the collateral is worth only $d$, so he will deliver $\min\{j, d\} = d$ there, and in Up he pays $j$. The market has the contract $(j, j)$ available at some price $\pi_j$. Why does he not use it? The answer is a theorem.

> **Theorem 11.1 (the riskless contract is the only one traded)**
>
> In the two-period economy, consider the equilibrium in which agents above $a$ borrow $d$ per unit of $Y$ ($L = d$) and buy as much as they can, with $p = d + (1 - d)a$. Take a promise $j \in (d, 1)$ and put $k = j - d$. Suppose the lender who prices the promise has belief $g \le a$, so that the promise is worth $\pi_j = d + kg$ to him. Then every borrower's expected return from selling the contract $j$ at the price $\pi_j$ is below his return from the riskless contract $d$ if $g < a$, and equals it if $g = a$. Moreover no lender with $g > a$ would buy the promise at any price a borrower would accept. So no trade in the risky promise is profitable for either side: given the prices of the $L = d$ equilibrium, nobody wants to deviate to $j$.
>
> (This is a no-profitable-deviation check on the equilibrium with $L = d$. It is not a proof that no other equilibrium exists, and it does not treat $j = 1$, where a lender with $g = a$ would leave the buyer with a zero down payment.)

**Proof.** A borrower of belief $h$ with one unit of own gold buys $1/(p - \pi_j)$ units of $Y$ (the cash needed per unit is the price minus the loan raised, $p - \pi_j$). In state Up each unit is worth 1 and he owes $j$, giving $1 - j$. In state Down each unit is worth $d$ and he owes the delivery $d$, giving $0$. So the expected gross return is
$$
R_j(h) = \frac{h(1 - j)}{p - \pi_j} .
$$
For $j = d$ we have $\pi_d = d$ (the riskless promise is paid in full, so its price equals its face value) and $R_d(h) = h(1 - d)/(p - d)$. Compare, for any $h > 0$:

$$
R_j(h) < R_d(h) \iff \frac{1 - j}{p - \pi_j} < \frac{1 - d}{p - d}
\iff (1 - d - k)(p - d) < (1 - d)(p - d - kg) .
$$

The second step cross-multiplies, which is legitimate because both denominators are positive: $p - d = (1-d)a > 0$, and $p - \pi_j = (1-d)a - kg \ge (1-d)a - ka = (1 - j)a > 0$ when $g \le a$ and $j < 1$. It also uses $1 - j = 1 - d - k$ and $\pi_j = d + kg$. Expanding both sides, the terms $(1-d)(p-d)$ cancel and the inequality becomes $-k(p - d) < -(1 - d)kg$. Divide by $-k < 0$, which reverses it: $p - d > (1 - d)g$. Since $p - d = (1-d)a$ this is $a > g$. The factor $h$ cancelled at the first step, so the conclusion does not depend on the borrower. Equality holds exactly when $g = a$.

It remains to say which lenders exist. A borrower is willing to sell the promise only at a price $\pi \ge d + ka$ (the price at which he is indifferent, by the equality case, and the same for every $h$; a higher price only raises his return, since it shrinks his down payment $p - \pi$). A lender with belief $g$ who pays $\pi \ge d + ka$ earns at most $(d + kg)/(d + ka)$ per unit of gold. If $g \le a$ this is at most 1, the return on gold, so he is not better off (and strictly worse if $g < a$). If $g > a$ his alternative is to buy $Y$ with the maximal loan, with return $R_d(g) = g/a$ (Worked example 11.4); and $g/a > (d + kg)/(d + ka)$ because cross-multiplying gives $g(d + ka) > a(d + kg)$, that is $gd > ad$. So he too prefers not to lend. ∎

The market for the promise $j$ can therefore be in equilibrium with no trade at the price $\pi_j = d + ka$: at this price the buyers of the promise (lenders with $g < a$) would not pay it, and the sellers (borrowers) are exactly indifferent. This price is also what Worked example 11.3 used: $0.2 + 0.1 \times 0.6861 = 0.2686$.

Intuition for the theorem, in the lecturer's words: when the optimist borrows more by defaulting in the Down state, he is "actually paying more only in the state that they think is going to occur", while the lender is "getting money only in the state they think won't occur". Both think it is a worse deal than the safe loan. Beliefs differ, and that is exactly what makes the risky loan unattractive to both sides. An analogy: two people who disagree about the weather will not trade an umbrella-contract on bad terms for both of them. The analogy fails in one respect: in real mortgage markets borrowers also value the house itself, and for them default on a high-leverage loan can be attractive. The lecturer says explicitly that this makes mortgages "a different case which I won't have time to cover". In *repo* markets, where an asset is pledged overnight and optimism is the only difference, he notes that there are "almost zero defaults" even in the crisis, which is what the theorem predicts.

> **Key idea: leverage is the riskless promise**
>
> With differences of opinion about probabilities alone, equilibrium leverage is set by the **worst-case value of the collateral**: the loan equals the lowest payoff that the collateral can have next period. Volatility, as the lowest value of $Y$ tomorrow, therefore determines leverage. A scarier worst case ($d$ smaller) means a smaller loan.

## 11.6 The three-period model: crashes

### What the second model adds

In the two-period model nothing ever goes wrong, because the single outcome is revealed at the same time as the end. The lecturer's second model gives bad news *in the middle*, and the interesting thing is how everyone responds to it. The market has three dates, 0, 1 and 2, with two successive coin flips. The event tree has five nodes:

- Node 0 (date 0): the start.
- Node U (date 1): after an up move. Then $Y$ pays 1 at date 2, for sure.
- Node D (date 1): after a down move. A second move follows.
- Node DU (date 2): $Y$ pays 1.
- Node DD (date 2): $Y$ pays $d = 0.2$.

So $Y$ is worth 0.2 only after *two* down moves in a row. Everyone starts with one unit of $Y$ and one unit of gold, there is no discounting, preferences are risk neutral. Agent $h$ believes each move is up with probability $h$, independently, and keeps the same $h$ at every node. (The lecturer remarks that this is a strong assumption, that those who start optimistic stay optimistic; he defends it by his experience of what hedge fund managers said in 1998 and in 2008.)

<!-- visual:f11-3 -->

### What each agent thinks the asset is worth

At node D, agent $h$ is in the position of the two-period model: $v_D(h) = d + (1 - d)h = 0.2 + 0.8h$. At node 0, he reaches payoff $d$ only with probability $(1-h)^2$, so

$$
v_0(h) = 1 - (1 - d)(1 - h)^2 .
$$

For $h = 0.87$: $(1 - h)^2 = 0.0169$, $v_0 = 1 - 0.8 \times 0.0169 = 0.9865$, and $v_D = 0.2 + 0.8 \times 0.87 = 0.896$. The lecturer says that "his valuation is over 98" at the start.

How much does anyone revise their valuation after the first piece of bad news? Subtract:

$$
v_0(h) - v_D(h) = (1 - d)\big[\,1 - (1 - h)^2 - h\,\big] = (1 - d)\,h(1 - h) .
$$

(The bracket equals $(1-h) - (1-h)^2 = (1-h)h$.) This is a parabola in $h$, zero for the extreme optimist and the extreme pessimist, and largest at $h = 1/2$, where it equals $(1 - d)/4 = 0.2$. So **no agent's valuation falls by more than 0.2 points when news arrives.** For $h = 0.87$ the revision is $0.8 \times 0.87 \times 0.13 = 0.0905$. Remember this number: it is the benchmark against which the price drop below will be judged.

The first down move also raises uncertainty and disagreement. The variance of the final payoff of $Y$, as seen by agent $h$, is $(1-d)^2 q(1-q)$ where $q$ is the probability of the high payoff. At node 0 the low payoff has probability $(1-h)^2$, so for $h = 0.87$ the variance is $0.64 \times 0.0169 \times 0.9831 = 0.0106$. At node D it is $0.64 \times 0.87 \times 0.13 = 0.0724$, almost seven times larger. Disagreement likewise grows: agents $h = 0.9$ and $h = 0.8$ differ in valuation at node 0 by $v_0(0.9) - v_0(0.8) = 0.992 - 0.968 = 0.024$, but at node D by $0.92 - 0.84 = 0.08$. This is what the lecturer means by "scary bad news": it is bad news, it makes the future more volatile and it widens the gap between the optimists and the pessimists.

### The rules of lending

The same lending principle as in Theorem 11.1 is applied one period at a time (we assume it, following the lecture, rather than reprove it). At each node the loan is the largest promise that the collateral can always meet next period:

- At node D, next period $Y$ is worth 1 or $d$, so the loan is $d = 0.2$ per unit.
- At node U, $Y$ is worth 1 for sure and the loan can be 1.
- At node 0, next period $Y$ will be worth $1$ (node U) or $p_D$, the equilibrium price at node D. The worst is $p_D$. So the loan at node 0 is $p_D$, interest free.

The lecturer puts it as: a long loan is dangerous because "a lot can go wrong", so lenders make short loans, which is why repo markets are overnight. In the model, the loan promised at node 0 is *one period only*, and what it is worth depends on the price the asset will have in the bad node.

### Solving backwards

**Node D, given the survivors.** Suppose that at date 0 the agents above a threshold $b$ bought $Y$ with the maximum loan $p_D$ per unit, putting all their own gold into the purchase. At node D the value of their collateral is $p_D$ and they owe $p_D$; their equity is exactly zero. They are **wiped out**. The survivors are the agents in $[0, b]$, of mass $b$. At date 0 each survivor sold his $Y$ and lent; the lenders then took over the collateral, so in total the survivors own the whole stock of gold, 1, and the whole stock of $Y$, 1. We assume, as the lecture does, that these holdings are spread evenly over the survivors, so each holds $1/b$ of $Y$ and $1/b$ of gold.

At node D the situation is that of the two-period model with a smaller population. A marginal buyer $c < b$ is indifferent: $p_D = v_D(c) = d + (1 - d)c$. Buyers $[c, b]$, of mass $b - c$, have total gold $(b - c)/b$ and can borrow $d$ against the single unit of $Y$ that they end up holding. Sellers $[0, c]$ offer $c/b$ units. Market clearing is

$$
p_D\,\frac{c}{b} = \frac{b - c}{b} + d \quad\Longrightarrow\quad p_D\,c = b - c + d\,b .
$$

Substituting $p_D = d + (1-d)c$ yields

$$
(1 - d)\,c^2 + (1 + d)\,c - (1 + d)\,b = 0 .
$$

Setting $b = 1$ recovers the two-period quadratic with $L = d$: no wipe-out means the original equilibrium.

**Node 0.** The buyers are the agents in $[b, 1]$ with total gold $1 - b$. They pledge the whole unit of $Y$ and borrow $p_D$. The sellers offer mass $b$ of $Y$:

$$
p_0\,b = (1 - b) + p_D .
$$

**The marginal buyer $b$.** What makes agent $b$ indifferent? Compare, per unit of gold, the alternatives available at node 0.

- *Buy now with maximal leverage.* One unit of gold buys $1/(p_0 - p_D)$ units of $Y$. In node U each unit is worth 1 and the loan is $p_D$, so the payoff is $1 - p_D$. In node D the collateral exactly covers the loan, so the payoff is 0. The expected return is
$$
B(h) = \frac{h\,(1 - p_D)}{p_0 - p_D} .
$$
- *Wait with gold, and buy in the crash.* In node U (probability $h$) he simply keeps his gold: return 1. In node D (probability $1 - h$) he buys with the loan $d$ at price $p_D$: one gold buys $1/(p_D - d)$ units, each paying $1 - d$ net in DU (probability $h$) and 0 in DD. The expected return is
$$
W(h) = h + (1 - h)\,\frac{h\,(1 - d)}{p_D - d} .
$$

Agent $b$ is the one who has $B(b) = W(b)$. (Two more alternatives are available: simply hold gold, return 1, and buy $Y$ without borrowing, return $v_0(h)/p_0$. They are never best, as the table below shows.)

The equations for $c(b)$, $p_D(b)$, $p_0(b)$ and the indifference condition $B(b) = W(b)$ form a system of one equation in one unknown $b$, which has no closed-form solution in radicals worth displaying. It is solved by bisection or Newton's method. For $d = 0.2$ it gives $b = 0.8699$.

> **Worked example 11.5: the equilibrium of the lecture's three-period economy**
>
> From $b = 0.8699$:
>
> - Node D: $c^2 + 1.5c - 1.5 \times 0.8699 = 0$, so $c = (-1.5 + \sqrt{2.25 + 5.2194})/2 = 0.6165$ and $p_D = 0.2 + 0.8 \times 0.6165 = 0.6932$.
> - Node 0: $p_0 = (1 - 0.8699 + 0.6932)/0.8699 = 0.9465$.
> - Leverage at node 0: the buyer pays $p_0 - p_D = 0.2533$ in cash for a unit worth 0.9465, so $\Lambda_0 = 0.9465/0.2533 = 3.74$. At node D the buyer pays $0.6932 - 0.2 = 0.4932$ for a unit worth 0.6932: $\Lambda_D = 1.41$.
> - The price drop is $0.9465 - 0.6932 = 0.2533$, that is 26.8 percent of the starting price.
> - The fraction wiped out is $1 - b = 13.0$ percent of the population.
>
> The lecturer reports 0.87, 0.95, 0.69, a drop of "26 percent", leverage of about 3.6 falling to 1.4: our exact solution reproduces his rounded numbers.
>
> The returns confirm that $b$ is the marginal buyer. At $h = 0.8699$: $B = 0.8699 \times 0.3068/0.2533 = 1.0535$ and $W = 0.8699 + 0.1301 \times 0.8 \times 0.8699/0.4932 = 1.0535$.
>
> The table after this example gives the expected gross returns of the four strategies for several agents.

| Agent $h$ | Hold gold | Unlevered $Y$ | Buy now, levered ($B$) | Wait for the crash ($W$) | Best |
|---|---|---|---|---|---|
| 0.50 | 1.000 | 0.845 | 0.606 | 0.906 | gold |
| 0.60 | 1.000 | 0.921 | 0.727 | 0.989 | gold |
| 0.80 | 1.000 | 1.023 | 0.969 | 1.060 | wait |
| 0.86 | 1.000 | 1.040 | 1.042 | 1.055 | wait |
| 0.87 | 1.000 | 1.042 | 1.053 | 1.053 | tie |
| 0.90 | 1.000 | 1.048 | 1.090 | 1.046 | buy now |
| 1.00 | 1.000 | 1.057 | 1.211 | 1.000 | buy now |

The three groups of agents deserve names.

- **Leveraged optimists** ($h > b = 0.87$), 13 percent of the population: they buy at node 0 with leverage 3.7. In the lecture's words, they "borrowed everything they could to the hilt".
- **Cautious optimists** ($c \le h < b$, here $0.62 \le h < 0.87$): they do not buy at date 0 but wait for the crash, because the expected return $W$ from buying cheaply at 0.6932 in the bad node beats everything else. Those among them with $h > 0.741$ even think $Y$ is worth more than the date-0 price: the condition $v_0(h) = 0.9465$ gives $(1-h)^2 = 0.0669$, so $h = 0.741$, which is the 0.74 the lecturer quotes without deriving it. (For $h = 0.86$, $v_0 = 0.984 > 0.9465$ and yet he waits.) The lecturer calls them the Warren Buffett type, and notes that their waiting softens the crash because they do eventually buy.
- **Pessimists** ($h < c = 0.62$): they sell and lend at date 0, and in the crash they are sellers again.

The lower edge of the waiting group in our model is $c = 0.6165$, the agent for whom $W(h) = 1$ (equivalently, the marginal buyer at node D), a little below the 0.74 above, which is the lower edge of those who think the asset is a bargain.

### Why the crash is larger than the news

Compare the drop in price, 0.2533, with what any individual thinks the news is worth. No agent revises the valuation by more than 0.2; the pivotal agent $b = 0.87$ revises by 0.0905. The market price falls by more than the largest revision anyone has. This is the lecturer's central claim: "Nobody thinks the price drop from 95 to 69 is justified."

There are three reasons, which together are the three things that "always" happen in the lecturer's cycle.

1. **Scary bad news.** The news is bad for everyone, and it increases volatility. Lenders reduce the loan from 0.6932 to 0.2: the worst case is now 0.2 for one period and not 0.6932.
2. **Leverage collapses.** The leverage of buyers falls from 3.74 to 1.41.
3. **The optimists are crushed.** The top 13 percent have lost everything, and the buying power is now held by agents with lower valuations: the marginal buyer falls from 0.87 to 0.62.

An accounting of these steps is possible if we are careful about its status. It is not in the lecture, and the answer depends on the order of the steps; it is an illustration, not a unique decomposition.

> **Beyond the course: accounting for the 25-point drop in three steps**
>
> Use the node-D market equation for general borrowing limit $L$ and top agent $b$: $p\,c = b - c + L\,b$ with $p = d + (1 - d)c$.
>
> - *News only, leverage and optimists intact* ($b = 1$, $L = p_D = 0.6932$, as though lenders did not change their lending): $0.8c^2 + 1.2c - 1.6932 = 0$, so $c = 0.8868$ and $p = 0.9094$. The price falls by $0.9465 - 0.9094 = 0.0371$.
> - *Leverage collapses* ($L = 0.2$, still $b = 1$): $c = 0.6861$ and $p = 0.7489$. This is the two-period equilibrium. The further fall is $0.9094 - 0.7489 = 0.1605$.
> - *Optimists wiped out* ($b = 0.8699$, $L = 0.2$): $p = 0.6932$. The further fall is $0.7489 - 0.6932 = 0.0557$.
>
> The three steps sum to $0.0371 + 0.1605 + 0.0557 = 0.2533$. In this order, the collapse of leverage accounts for about 63 percent of the fall. With a different order the shares change (we have not worked out the other orders). What the numbers do show is that, in the order used here, the news alone moves the price by less than 4 points, while the later steps move it by more than 20.

The following figure draws the three steps as a waterfall.

<!-- visual:f11-5 -->

### Run the crash yourself

The second interactive solves the whole three-period equilibrium for any bad-state payoff $d$. Lower $d$ means a more frightening worst case. Watch what happens to the price drop, the leverage ratio and the size of the wipe-out as you move the slider.

<!-- visual:i11-2 -->

### Rational, and still a crash

A student asks the lecturer whether people should have anticipated all this (a Lucas critique). His answer is that in the model everybody does: "everyone anticipated perfectly what would happen". The optimists know that the price will be 0.6932 in the bad node. They still buy at 0.9465, because they think the bad node is unlikely ($h = 0.87$ gives it a 13 percent probability) and because their return from buying now, 1.0535, is as good as waiting. He compares it to a prisoners' dilemma: each buyer who stays out loses profit, and each who joins adds to the fragility. You cannot lecture them about irrational exuberance, he says, because "they know what's going to happen and they still want to do it". This is the argument for regulation in the next two sections. He is careful not to claim that irrational exuberance plays no role: he concedes that there is something to what Shiller says.

The model also has no explanation of how the crash feeds back on itself over many dates, a spiral in which falling prices reduce leverage, which lowers prices, which bankrupts more optimists. The lecturer describes this feedback in the questions, but the three-period model compresses it into one step.

## 11.7 The subprime crisis seen through the model

The models of Section 11.5 and 11.6 are far simpler than a housing market. Their value is that they isolate a mechanism, and the mechanism can be checked against the facts the lecturer reports. This section puts model and facts side by side, and is explicit about where the match is close and where it is not.

### A dictionary

| In the model | In 2000-09, as described in Lectures 25 and 26 |
|---|---|
| Asset $Y$ | Houses, and the subprime and other mortgage securities backed by them |
| Optimists ($h$ near 1) | Banks and hedge funds that bought the mortgage securities and the households that bought houses with tiny down payments |
| Pessimists and lenders | Investors who sold out, or who lent through repo and wholesale markets |
| Maximal riskless loan $L$ | The margin or down payment: 14 percent in 2000, under 3 percent in 2006, 25 percent in 2007 |
| Worst-case value $d$ | The lowest price the collateral might reach, which depends on perceived volatility and, for houses, on how much a foreclosed house fetches |
| Scary bad news | Rising delinquencies on each new vintage of loans; surprise at the average recovery on foreclosed houses |
| Wipe-out of optimists | Failure or forced sale by leveraged banks and funds, and loss of homes by leveraged owners |

### What the lecturer measured: leverage fell before prices did

The lecture's evidence is that leverage is a leading variable. For housing, the lecturer went through every non-government loan, divided the amount borrowed by the price, and obtained the down payment: about 14 percent in 2000 (leverage 7 to 1), falling to under 3 percent in 2006 (30 to 1 or more), and then a jump to 25 percent down (leverage 4). The Shiller index of United States house prices, set to 100 in 2000, rose to about 190 by 2006, that is 90 percent in six years. For the mortgage securities (about \$2.5 trillion of "toxic" securities, in his rough estimate) the average leverage was 16 to 1, which means about \$150 billion of cash and \$2.35 trillion of borrowed money; he notes that two individuals, Bill Gates and Warren Buffett, had about that much cash between them in 2006. The set of natural buyers who could afford the entire market was small, which is exactly the situation of the model: the marginal buyer sits very high on the valuation line.

The lecturer's hedge fund also kept the margins that lenders offered it on securities it traded. In 1998 the typical down payment was 10 percent, jumped to 40 percent for a few months, and returned to 10 percent. Then for some years it fell to 5 percent (20 to 1) before collapsing again. The collapse came *ahead* of the price fall, and leverage and prices have moved together since. Remember that these are the offers made to one fund on assets it traded: the lecturer himself says that this is "not the greatest data", and that the Fed never collected the numbers.

The figure below plots the points quoted for the housing market. It uses only the values quoted in the lecture, joined by straight lines, and it should be read as a summary of reported numbers, not as a data series.

<!-- visual:f11-4 -->

### Why leverage was higher than ever before

The lecturer gives four reasons.

1. **Low volatility for a long time.** In the model, leverage is the worst-case value of the collateral. When prices have been calm for years, the worst case that lenders can imagine moves up, and so does the loan.
2. **Securitisation.** A single subprime loan would have required a down payment of perhaps 50 percent, but a triple-A slice made of the best parts of many loans looked safe, and lenders would finance a large part of its price. Safe-looking collateral supports larger loans.
3. **A double leverage cycle.** Leverage rose in the securities market and in the housing market as well, with feedback between the two. The lecturer's example is the collapse of refinancing in 2007. It happened because lenders demanded 25 percent down in place of 3 percent, not because interest rates rose.
4. **Credit default swaps.** Pessimists had never had a way to act on their view, except to drop out of the market. From about 2005 the CDS market let them bet against it. The lecturer's account of the start of the descent is that falling prices of mortgage securities made new securitisations unprofitable, since the money lent to homeowners comes from selling the bonds; to sell the bonds for more, the originators demanded more collateral from homeowners, who then could not refinance, and lenders on securities in turn cut leverage.

### The cycle in three steps

At the bottom of the cycle, the lecturer says, the same three bad things always happen.

1. Scary bad news increases uncertainty and disagreement. In the subprime market the expected loss moved from about 4 percent, "with a range of 1 to 5 percent", to 30 percent with as much as 80 percent not ruled out.
2. Lenders, facing volatility, ask for much more collateral. Margins rise.
3. The leveraged optimists cannot afford their positions, must sell and are crushed, since they were betting on rises.

Compare these with the three steps of Section 11.6. They are the same three steps.

### Why a leverage cycle is costly

The lecturer lists the damage beyond the transfer of wealth from borrowers to lenders.

- **A few people control the price.** If a small group of optimists can borrow enough, they set the price of a whole asset class. Their opinions need not be right. Builders respond to the high price by building more, using real resources for projects that are costly to reverse.
- **Inequality.** Leveraged bets multiply gains as well as losses, and those who are lucky in the up phase become very rich.
- **Promises cannot be sold.** When old mortgage promises sell for 65, nobody will buy a new one at 100. New car loans, mortgages and business bonds cannot be sold, and real activity collapses.
- **Failure of big banks.** They did not internalise the loss to workers and others when they failed.
- **Debt overhang.** Households with more debt than their house is worth, and banks and firms in the same position, become "zombies": they do not repair the house, lend or invest, since gains would go to creditors.
- **Costly foreclosure.** In subprime, it takes about 18 months to evict a borrower, during which the taxes are unpaid and the house is damaged. The average recovery was about a quarter of the house value, not the 80 percent that was once assumed.

### Underwater loans and the logic of a principal write-down

The lecturer's housing data say that default is driven by the ratio of the loan to the current value of the house. In subprime pools, the monthly rate of serious delinquency was above 6 percent at a combined loan-to-value ratio of 140 percent and 8 percent at 160 percent. He draws the conclusion that borrowers are not defaulting only because they lost their jobs: it is "not worth it for them to pay". This is the non-recourse payoff $\max\{y - j, 0\}$ of Section 11.2.

> **Worked example 11.6: should the lender write down the loan?**
>
> A house is now worth \$100 thousand and carries a loan of \$160 thousand. The borrower is underwater by \$60 thousand.
>
> *Foreclose.* If the lender evicts and sells, it recovers about a quarter of the former value, here 25 percent of \$100 thousand, that is \$25 thousand (the lecturer's figure for the average subprime recovery).
>
> *Write down.* Suppose the lender cuts the loan to \$80 thousand. The borrower now has equity of $100 - 80 = 20$ thousand. He has a reason to stay, to maintain the house and to pay, or to sell it for \$100 thousand and repay \$80 thousand. We assume that he does one of these, so that the lender receives \$80 thousand (the lecturer's assumption).
>
> The lender is better off writing down whenever its foreclosure recovery rate $r$ times \$100 thousand is below \$80 thousand, that is whenever $r < 0.8$. At $r = 0.25$ the write-down gives \$55 thousand more. This is the lecturer's "win-win".
>
> *Why it did not happen.* The loans sit in pools, with a servicer between the borrowers and the bondholders. A servicer is paid about 0.5 percent of principal, which is \$800 a year on \$160 thousand, \$400 on the written-down loan and nothing once the house is sold. The servicer's incentive is not to write down.
>
> A caution on the hazard rate. If 8 percent of the loans that are still performing become seriously delinquent each month (a constant monthly rate, assumed independent across months), then after one year the fraction that has defaulted is $1 - 0.92^{12} = 63.2$ percent, which is large but not "all gone", as the lecturer says loosely in the lecture.

The principal write-down reduces the loan-to-value ratio, that is, the leverage of the homeowner. This is why he calls it the housing counterpart of the policy of restoring leverage.

## 11.8 The theory against fundamental value, and what to do

### Fundamental value and the leverage cycle

The lecture chapter "Contrasts between the Leverage Cycle and CAPM" can be summarized in a table.

| | Fundamental-value theory (Fisher, CAPM) | Leverage cycle |
|---|---|---|
| Loans | Everyone repays; only the interest rate is negotiated | Promise and collateral are negotiated; default occurs |
| What fixes the price | Discounted, risk-adjusted cash flows | The valuation of the marginal buyer, who is limited by wealth and by what can be borrowed |
| Does leverage change the price? | No, since people may borrow as much as they like at the interest rate | Yes: more leverage means fewer buyers are needed, so the marginal buyer is more optimistic |
| Role of disagreement | Usually absent; agents share probabilities | Essential: optimists, risk-tolerant buyers, owners and experts differ from pessimists |
| Typical dynamic | Prices move when cash flows or discount rates move | Booms with too much leverage and busts with too little, "recurring" cycles |
| Policy lever | The interest rate | The margin (collateral rate) |

An important consequence is that in the leverage-cycle theory there is no single "fundamental value" with which to compare the price: "it all depends on the different opinions of the different people". The price in the boom is not equal to anyone's cost-free valuation, and the lecturer's phrase is that in good times there is "too much leverage and therefore too high asset prices", and in bad times too little. Our three-period equilibrium gives a precise version: at node 0 the price (0.9465) is *below* what the leveraged optimists think the asset is worth (about 0.99 for $h = 0.9$), yet far above the price at node D.

### What should be done

The lecturer's list follows the three bad things, in reverse.

1. **Contain the bad news, and so reduce volatility.** The bad news cannot be removed but its uncertainty can be reduced, for example by resolving who will fail and who will not. For housing, this means writing down principal.
2. **Restore leverage.** In the crisis, margins on many assets were close to 1 to 1. The central bank should lend against collateral with lower margins directly, going around banks that will not do it. He criticizes cutting the interest rate to zero as a stimulus: it mainly lowers the banks' cost of paying depositors.
3. **Replace the buying power of the destroyed optimists,** temporarily, with government buying, as in the public-private programs of the time.

In the long run, the lecturer wants regulation to stop leverage reaching high levels in the first place. His proposals are concrete.

- **Monitor and publish.** The Fed should collect the margins that lenders charge on each class of security and for housing, and publish the averages, not the individual terms. At the time, the lecturer's own fund seemed to be among the few that kept the history. A bank would not publish its terms alone, since it would reveal private information, so only the government can obtain them.
- **Set margins by asset class.** Higher margins for complicated derivatives, lower for Treasuries, a minimum (the lecture's example is at least 20 percent) for prime mortgages supported by the government-sponsored lenders, and no mortgage with 3 percent down.
- **Limit the speed of tightening.** A rule that margins cannot be doubled in less than a few months (the lecture mentions four or six) forces lenders to anticipate trouble and ask for more margin in advance, which also keeps leverage from collapsing so fast.
- **Use the authority that already exists.** The Fed sets margin on stocks and, according to the lecturer, told lenders to leave their margins unchanged after 11 September 2001, which they did.

He gives the answer to the question of "the right leverage": we do not know exactly, but we do not know the right interest rate exactly either, and the Fed became better at setting that over 70 or 80 years. Starting from data, a number above 3 percent would have been better than nothing.

> **Key idea: what the exercises of this chapter will test**
>
> (i) Leverage is the inverse of the margin, and it multiplies both gains and losses. (ii) In the model, equilibrium leverage is the worst-case value of the collateral. (iii) Prices are higher when more leverage is allowed, even if beliefs and cash flows are unchanged. (iv) A crash is larger than the news because leverage falls and the most optimistic buyers are wiped out.

### Limits of the theory

It is only fair to list what the models do not do.

- **Stylised assumptions.** Risk neutrality, no discounting, a continuum of agents who differ in a single parameter, beliefs that never change rank ("high $h$ stays high $h$"), one risky asset and gold. The conclusion about riskless loans depends on disagreement being the only difference between agents. For houses, where owners value living in them, the lecturer says the story is different and does not work it out.
- **Lending rule taken from the lecture.** We proved Theorem 11.1 in the two-period case and used the same rule at each node of the three-period tree without re-proving it.
- **The equilibrium conditions are approximate for a real market.** The numbers (0.87, 0.95, 0.69, leverage 3.6 and 1.4) are properties of the example, not estimates for the United States.
- **Rational anticipation, with an admitted gap.** The model has everyone anticipating the crash exactly, yet in the real crisis the lecturer concedes that his own fund lost money, since "we just underestimated all the feedbacks", and he does not claim the whole of the crisis was leverage: there is a part of the story, he says, that is Shiller's irrational exuberance.
- **Evidence.** The leverage series quoted in the lecture are the lecturer's own estimates from loan data and from the offers made to one hedge fund. They support the claim that leverage moved before prices, but they do not prove the causal direction.

## 11.9 Exercises

1. **(Concept and computation)** A house is worth \$400 thousand and the loan secured on it is \$380 thousand. Compute the LTV, the margin, the leverage and the collateral rate. Then suppose the house price falls by 5 percent and by 10 percent. For each case state the buyer's equity and what the lender receives if the loan is non-recourse and the buyer defaults when he is under water.
2. **(Computation)** In the two-state economy of Section 11.4 ($Y$ pays 1 or 0.2), a borrower pledges one unit of $Y$ and promises $j = 0.6$ in both states. Find the delivery in each state. A lender believes Up has probability $g = 0.5$ and is risk neutral without discounting: what is the most he will pay for the promise? What is the promised gross interest rate at that price, and the shortfall in the Down state?
3. **(Computation)** A pool of \$800 million has the tranches of Section 11.3. Forty percent of the loans default, and the severity is 50 percent. Find the pool loss, the loss rate of each tranche and the dollar loss of the AAA tranche.
4. **(Computation)** Using the same tranches, find the default fractions $f$ at which the BBB tranche starts to lose money and at which it is completely wiped out, for severities 0.20, 0.50 and 0.75.
5. **(Computation)** Solve the two-period model with $d = 0.4$: find $a$, $p$ and the leverage with borrowing limit $L = d = 0.4$, and compare the price with the no-borrowing price ($L = 0$). By what percentage does leverage raise the price?
6. **(Application)** Repeat the computation of Exercise 5 for $d = 0.05$ and $L = d$. Compare the price and the leverage with the case $d = 0.2$ of Worked example 11.4, and explain in one sentence what the comparison says about volatility and leverage.
7. **(Proof)** In the two-period model with $L = d$, show that the expected gross return of an agent $h$ who borrows to the limit and buys $Y$ is $R(h) = h/a$. Conclude that exactly the agents above $a$ prefer this to holding gold.
8. **(Proof and computation)** For $d = 0.2$, $p = 0.7489$ and $a = 0.6861$, consider the promise $j = 0.5$. Compute $R_j(1)$ for lender beliefs $g = 0.5$ and $g = a$, and compare with $R_d(1)$. Then prove, for a general $j \in (d, 1)$, that $R_j(h) \le R_d(h)$ for all $h$ whenever $g \le a$.
9. **(Proof)** Show that in the three-period model $v_0(h) - v_D(h) = (1 - d)h(1 - h)$. Find the agent whose valuation falls most and the size of the fall, for $d = 0.2$ and for $d = 0.4$.
10. **(Computation)** In the three-period model with $d = 0.2$, suppose the surviving population at node D is $[0, b]$ with $b = 0.8$. Find $c$, $p_D$ and the leverage at node D. Compare $p_D$ with its value at $b = 0.8699$.
11. **(Computation)** For $d = 0.4$ the equilibrium of the three-period model has $b = 0.9201$. Compute $c$, $p_D$, $p_0$, the leverages at nodes 0 and D and the price fall. Verify that $B(b) = W(b)$. Compare the ratio of the price fall to the largest valuation revision with the same ratio for $d = 0.2$.
12. **(Application)** In the two-period model with $d = 0.2$ compute the price and leverage for $L = 0, 0.1, 0.2$. By what percentage is the price lower under a regulation that caps borrowing at $L = 0.1$ instead of $0.2$? Explain what the regulator accepts in exchange.
13. **(Proof)** In the three-period model show that $p_D$ is increasing in $b$ and compute $dp_D/db$ at $d = 0.2$, $b = 0.8699$. Interpret the result: what does it say about how many optimists survive?
14. **(Application)** A buyer holds an asset with leverage $\Lambda$. (a) By what percentage must the price fall to wipe out his equity? (b) Evaluate for $\Lambda = 33.3$ (3 percent down) and for $\Lambda = 4$ (25 percent down). (c) For the lender with margin $m$ on a non-recourse loan, what price fall makes the collateral just equal to the loan?
15. **(Application)** A house is worth \$250 thousand and carries a loan of \$300 thousand. A lender could foreclose and expect a recovery of 40 percent of the current value, or write the loan down to \$220 thousand. Which is better for the lender, and at what recovery rate would he be indifferent? What is the leverage of the borrower after the write-down?
16. **(Application)** In 2003-era subprime loans, 70 percent of the principal was repaid early through refinancing, between years two and three. On a pool of \$500 million, what is the largest loss the lender can suffer if 70 percent is prepaid at par, and if only 10 percent is? Then explain, using the leverage cycle, why the prepayment rate collapsed in 2007 though interest rates had not risen.
17. **(Concept)** True or false, with a reason. (a) In the model, if borrowing limits are relaxed, the price rises even when no agent's belief changes. (b) Every agent who thinks the asset is worth more than its date-0 price buys at date 0. (c) The price fall at the crash is never larger than the largest revision of any single agent's valuation. (d) The Fed can influence asset prices only through the interest rate.

### Solutions

> **Solution 11.1**
>
> $\mathrm{LTV} = 380/400 = 0.95$. The margin is $1 - 0.95 = 0.05$. The leverage is $1/0.05 = 20$. The collateral rate is $400/380 = 1.0526$.
>
> A 5 percent fall gives a house worth \$380 thousand: the buyer's equity, $380 - 380 = 0$, is wiped out, and the lender receives \$380 thousand, the full loan. A 10 percent fall gives a house worth \$360 thousand. The buyer owes \$380 thousand and would pay \$20 thousand more than the house is worth, so he defaults: his payoff is $\max\{360 - 380, 0\} = 0$, and the lender receives only \$360 thousand, losing \$20 thousand.

> **Solution 11.2**
>
> Delivery in Up is $\min\{0.6, 1\} = 0.6$, in Down $\min\{0.6, 0.2\} = 0.2$. The lender values the delivery at $0.5 \times 0.6 + 0.5 \times 0.2 = 0.4$, which is the highest price he will pay. The promised gross interest rate is $0.6/0.4 = 1.5$, that is 50 percent. The shortfall in Down is $0.6 - 0.2 = 0.4$.

> **Solution 11.3**
>
> The pool loss is $\ell = 0.4 \times 0.5 = 0.20$. The residual (0 to 5 percent), BBB (5 to 9), A (9 to 14) and AA (14 to 19) are wiped out: loss rate 1 each. The AAA tranche attaches at 0.19, so its loss rate is $(0.20 - 0.19)/0.81 = 0.012346$, that is 1.23 percent. Its principal is $0.81 \times 800 = 648$ million dollars, and the loss is $0.012346 \times 648 = 8$ million dollars (equivalently, $0.01 \times 800$).

> **Solution 11.4**
>
> The BBB tranche starts to lose when $fs = 0.05$, so $f = 0.05/s$, and is wiped out when $fs = 0.09$, so $f = 0.09/s$.
>
> | Severity $s$ | $f$ at first loss | $f$ at wipe-out |
> |---|---|---|
> | 0.20 | 0.25 | 0.45 |
> | 0.50 | 0.10 | 0.18 |
> | 0.75 | 0.0667 | 0.12 |
>
> At severity 0.75, only one borrower in fifteen defaulting begins to hurt the BBB, and 12 percent (about one in eight) wipes it out.

> **Solution 11.5**
>
> Leverage case: $0.6a^2 + 1.4a - 1.4 = 0$, so $a = (-1.4 + \sqrt{1.96 + 3.36})/1.2 = (-1.4 + 2.3065)/1.2 = 0.7554$. Then $p = 0.4 + 0.6 \times 0.7554 = 0.8533$ and the leverage is $0.8533/(0.8533 - 0.4) = 1.883$.
>
> No borrowing: $0.6a^2 + 1.4a - 1 = 0$ gives $a = (-1.4 + \sqrt{1.96 + 2.4})/1.2 = (-1.4 + 2.0881)/1.2 = 0.5734$ and $p = 0.4 + 0.6 \times 0.5734 = 0.7440$. The price rises by $0.8533/0.7440 - 1 = 14.7$ percent.

> **Solution 11.6**
>
> With $d = 0.05$ and $L = 0.05$: $0.95a^2 + 1.05a - 1.05 = 0$, so $a = (-1.05 + \sqrt{1.1025 + 3.99})/1.9 = (-1.05 + 2.2567)/1.9 = 0.6351$. The price is $0.05 + 0.95 \times 0.6351 = 0.6533$ and the leverage is $0.6533/(0.6533 - 0.05) = 1.083$.
>
> With $d = 0.2$ we had $p = 0.7489$ and $\Lambda = 1.364$. A scarier worst case lowers the loan, which lowers the leverage and the price: the lecturer's statement that volatility is the main determinant of leverage.

> **Solution 11.7**
>
> With $L = d$ the agent puts down $p - d$ per unit and gets $1 - d$ in Up and $0$ in Down: $R(h) = h(1 - d)/(p - d)$. Since the marginal agent is indifferent, $p = d + (1 - d)a$ and so $p - d = (1 - d)a$. Then $R(h) = h(1 - d)/((1 - d)a) = h/a$. This exceeds 1 exactly when $h > a$. (Check: $d = 0.2$, $h = 1$: $1/0.6861 = 1.457$ and $0.8/0.5489 = 1.457$.)

> **Solution 11.8**
>
> $d = 0.2$, $k = j - d = 0.3$, $p = 0.7489$. For $g = 0.5$: $\pi_j = 0.2 + 0.3 \times 0.5 = 0.35$ and $R_j(1) = 1 \times 0.5/(0.7489 - 0.35) = 0.5/0.3989 = 1.2534$. For $g = a$: $\pi_j = 0.2 + 0.3 \times 0.6861 = 0.4058$ and $R_j(1) = 0.5/0.3431 = 1.4574$. The riskless contract gives $R_d(1) = 0.8/0.5489 = 1.4574$. So $R_j < R_d$ for $g = 0.5$ and equal for $g = a$.
>
> General proof. $R_j(h) = h(1-j)/(p - \pi_j)$ with $\pi_j = d + kg$, $k = j - d$, and $R_d(h) = h(1-d)/(p-d)$. Both denominators are positive (for $g \le a$ and $j < 1$, $p - \pi_j \ge (1-j)a > 0$). Then $R_j \le R_d$ is equivalent to $(1 - d - k)(p - d) \le (1 - d)(p - d - kg)$. After expansion this is $-k(p - d) \le -(1-d)kg$, that is $p - d \ge (1-d)g$ (dividing by $-k < 0$). Since $p - d = (1 - d)a$, this holds exactly when $g \le a$, for every $h$.

> **Solution 11.9**
>
> $v_0 - v_D = [1 - (1-d)(1-h)^2] - [d + (1-d)h] = (1 - d)[1 - (1-h)^2 - h] = (1-d)[(1-h) - (1-h)^2] = (1-d)(1-h)h$. The parabola $h(1-h)$ is largest at $h = 1/2$, with value $1/4$, so the largest fall is $(1-d)/4$: for $d = 0.2$ it is 0.2, and for $d = 0.4$ it is 0.15.

> **Solution 11.10**
>
> $c^2 + 1.5c - 1.5 \times 0.8 = 0$, so $c^2 + 1.5c - 1.2 = 0$ and $c = (-1.5 + \sqrt{2.25 + 4.8})/2 = (-1.5 + 2.6552)/2 = 0.5776$. Then $p_D = 0.2 + 0.8 \times 0.5776 = 0.6621$. The leverage is $0.6621/(0.6621 - 0.2) = 1.433$. At $b = 0.8699$ the price was $0.6932$: the larger the part of the population that survives, the higher the price at the bottom.

> **Solution 11.11**
>
> $c$ solves $0.6c^2 + 1.4c - 1.4 \times 0.9201 = 0$, so $c = (-1.4 + \sqrt{1.96 + 4 \times 0.6 \times 1.2881})/1.2 = (-1.4 + \sqrt{5.0514})/1.2 = (-1.4 + 2.2476)/1.2 = 0.7063$, and $p_D = 0.4 + 0.6 \times 0.7063 = 0.8238$. Then $p_0 = (1 - 0.9201 + 0.8238)/0.9201 = 0.9821$. Leverage at node 0: $0.9821/(0.9821 - 0.8238) = 6.20$. At node D: $0.8238/(0.8238 - 0.4) = 1.944$. The price falls by $0.9821 - 0.8238 = 0.1583$.
>
> Indifference: $B = 0.9201 \times (1 - 0.8238)/0.1583 = 1.0242$. $W = 0.9201 + 0.0799 \times 0.9201 \times 0.6/0.4238 = 1.0242$. Equal.
>
> The largest revision is $0.15$ for $d = 0.4$ and $0.2$ for $d = 0.2$. The ratios of price fall to largest revision are $0.1583/0.15 = 1.055$ and $0.2533/0.2 = 1.267$. The scarier the worst case, the larger the overshoot.

> **Solution 11.12**
>
> $L = 0$: $p = 0.6770$, $\Lambda = 1$. $L = 0.1$: $0.8a^2 + 1.2a - 1.1 = 0$, $a = (-1.2 + \sqrt{1.44 + 3.52})/1.6 = 0.6419$, $p = 0.2 + 0.8 \times 0.6419 = 0.7136$, $\Lambda = 0.7136/0.6136 = 1.163$. $L = 0.2$: $p = 0.7489$, $\Lambda = 1.364$.
>
> The cap lowers the boom price by $1 - 0.7136/0.7489 = 4.7$ percent. In exchange the buyers' leverage is lower (1.163 instead of 1.364), so a given fall in the price takes a smaller fraction of their equity (Exercise 14), and the loan stays well inside the collateral value. (In this two-period model there is no default at either limit, so a benefit of the cap beyond lower leverage would have to show up in the three-period economy; we have not solved that economy with a cap, so the size of any such benefit is not computed here.)

> **Solution 11.13**
>
> From $(1-d)c^2 + (1+d)c - (1+d)b = 0$, differentiate in $b$: $[2(1-d)c + (1+d)]\,dc/db = 1 + d$, so $dc/db = (1+d)/(2(1-d)c + 1 + d) > 0$. Since $p_D = d + (1-d)c$, $dp_D/db = (1-d)\,dc/db > 0$.
>
> At $d = 0.2$, $c = 0.6165$: $dc/db = 1.2/(1.6 \times 0.6165 + 1.2) = 1.2/2.1864 = 0.5488$ and $dp_D/db = 0.8 \times 0.5488 = 0.4390$. Finite-difference check between $b = 0.8$ and $b = 0.8699$: $(0.6932 - 0.6621)/0.0699 = 0.445$. Each extra point of surviving population raises the bottom price by about 0.44 points: the more of the top of the population is wiped out (the smaller $b$), the lower the price at the bottom.

> **Solution 11.14**
>
> (a) Equity is $p - L$ and a fall of $x$ in the price reduces the asset by $xp$, so the loss of equity is $xp/(p - L) = x\Lambda$ of equity. Equity is wiped out when $x\Lambda = 1$, that is $x = 1/\Lambda = m$, the margin.
>
> (b) $\Lambda = 33.3$ gives $x = 3.0$ percent, and $\Lambda = 4$ gives $x = 25$ percent.
>
> (c) The collateral equals the loan when $p(1 - x) = L = p(1 - m)$, that is $x = m$. The lender is safe against falls smaller than the margin.

> **Solution 11.15**
>
> Foreclosure yields $0.4 \times 250 = 100$ thousand. The write-down to \$220 thousand leaves the borrower with the house worth \$250 thousand and a loan of \$220 thousand (equity \$30 thousand, positive, so he has an incentive to pay), and the lender can expect about \$220 thousand. The write-down is better. Indifference occurs when $r \times 250 = 220$, that is $r = 0.88$. The borrower's leverage after the write-down is $250/(250 - 220) = 8.33$ (before it the equity was negative, $250 - 300 = -50$).

> **Solution 11.16**
>
> If 70 percent of \$500 million, \$350 million, is repaid at par, at most the remaining \$150 million can be lost: 30 percent. With 10 percent prepaid, \$50 million is repaid and up to \$450 million, 90 percent, can be lost. The lecturer's figures are the same: "you can't lose more than 30 percent", against a possible loss of 90 percent.
>
> Prepayment needs a new loan from a lender: the borrower refinances and a lender provides the cash. In 2007 lenders required a much larger down payment, 25 percent in place of 3 percent, so the borrowers could not raise the cash. The change was in the collateral required, not in the interest rate.

> **Solution 11.17**
>
> (a) True. In Proposition 11.1 the price rises with $L$ although beliefs and payoffs are fixed. (b) False. Cautious optimists with $h$ between 0.741 and 0.87 think the asset is worth more than 0.9465 and wait for the crash, because $W(h) > B(h)$. (c) False. The price falls by 0.2533 and the largest revision is 0.2. (d) False in the lecturer's view: the Fed has authority over margins, used it after 11 September 2001, and he argues it should use it as an instrument alongside the interest rate.

## 11.10 Summary

Standard asset pricing assumes that every promise is kept, so that borrowing is limited only by an interest rate. In practice a loan is a promise together with collateral, and a lender who accepts only collateral receives $\min\{j, y\}$, not the promise. The Leverage Cycle theory adds this one feature to a model with heterogeneous beliefs, and three things follow. Many contracts are traded and priced, so one market does not have to determine two numbers. In equilibrium the loan is the worst-case value of the collateral, so volatility controls leverage. The price is determined by the marginal buyer, and the marginal buyer depends on how much the optimists can borrow, so more leverage means higher prices. In a model with two stages of news, a bad first move leads to collapsing leverage, the ruin of the most leveraged optimists and a fall of the marginal buyer, and the price falls by more than any single person's view of the news.

What to remember:

- Margin $m$, loan to value, leverage $\Lambda = 1/m$ and collateral rate carry the same information. Leverage multiplies gains and losses, and a fall of the price by the margin wipes out the buyer.
- Delivery on a collateralised promise is $\min\{j, y_s\}$ in each state. Contracts with different promises or collateral are different securities with different prices.
- In the two-period model the marginal buyer solves $(1-d)a^2 + (1+d)a - (1+L) = 0$ and the price is $p = d + (1-d)a$, increasing in $L$. Only the riskless promise $L = d$ is traded (Theorem 11.1).
- In the three-period model with $d = 0.2$: $b = 0.870$, $p_0 = 0.947$, $p_D = 0.693$, leverage $3.74 \to 1.41$, a fall of 0.253 against a largest revision of 0.2.
- Subprime evidence: down payments of 14, under 3 and 25 percent, subprime tranches that were safe only if foreclosed houses sold for about 80 percent, uninsured insurance written on a large scale, and a recovery of about 25 percent in practice.
- Remedies: monitor and publish leverage, regulate margins by class and slow their tightening, contain uncertainty, restore lending against collateral, write down principal.
- Limits: stylized, with one lever of disagreement, and the lecturer himself does not hold that irrational exuberance played no part.

## Sources

- ECON 251 (Financial Theory), Yale Open Courses, Professor John Geanakoplos. Lecture 25, "The Leverage Cycle and the Subprime Mortgage Crisis", and Lecture 26, "The Leverage Cycle and Crashes", https://oyc.yale.edu/economics/econ-251. Lecture 25 supplies the facts of Sections 11.3 and 11.7 and the definitions of Section 11.2; Lecture 26 supplies the two models of Sections 11.4 to 11.6 and the policy discussion of Section 11.8.
- Course page https://oyc.yale.edu/economics/econ-251 and lecture pages https://oyc.yale.edu/economics/econ-251/lecture-25 and https://oyc.yale.edu/economics/econ-251/lecture-26.
- Author-created: the tranche table and Worked examples 11.2, 11.3 (price 0.2686), 11.4 and 11.5 (exact solutions of the lecture's models), the proofs of Theorem 11.1 and Proposition 11.1, the three-step accounting of the crash (marked as beyond the course), the write-down example 11.6 with original numbers, and all exercises. No exercise is adapted from a problem set; the lecturer states that this material is not examined.
- Supplementary and not used for numbers: the lecture's assigned reading list (Sharpe, Bodie, Taggart) was not consulted.
