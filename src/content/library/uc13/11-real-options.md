## 11.1 A project worth more than its NPV

Suppose a toy company, Oz Toys, plans a new plant. The plan has two phases: a first plant built now, and an expansion about three years later that opens a new market. A careful analyst forecasts every cash flow, discounts at the firm's 12% cost of capital, and finds that the first phase has a net present value (NPV) of $-3.7$ million dollars, the second phase $-16.1$ million, and the whole program $-19.8$ million. Both phases lose money. The textbook rule says: reject.

Now ask what a sensible manager would actually do. She would build the first plant, wait three years, and look at the market. If the new market is booming, she would build the expansion. If it is dead, she would not spend the \$382 million. The DCF (discounted cash flow) forecast assumed she would spend that money in 2003 *whatever happened*. A forecast that commits in advance to a decision that nobody would really commit to is wrong, and it is wrong in a known direction: it undervalues the project.

This chapter, which follows Lectures 19a and 19b of MIT 15.402 (Finance Theory II, Spring 2003, Dirk Jenter), is about pricing that mistake. The course calls the right to adapt a decision after news arrives a **real option**, and the **real options approach** values the "managerial flexibility" that a fixed forecast leaves out. The plan of the chapter follows the lectures:

- First, a quick review of how financial options are priced, because real options borrow all their machinery from there (Sections 11.2 and 11.3).
- Second, how to *recognise* a real option inside a project: growth, abandonment, scale, timing and staged-investment options (Section 11.4).
- Third, how to *value* one with the Black-Scholes formula, using Oz Toys as the worked case (Sections 11.5 and 11.6).
- Fourth, what to do about the inputs you cannot look up, and why every real-option number deserves suspicion (Sections 11.7 and 11.8).
- Finally, how the same ideas structure the MW Petroleum case, in which an oil-and-gas acquisition is cut into assets-in-place and options (Section 11.9).

> **Key idea: flexibility has a price**
>
> A project is not only the cash flows you forecast. It is those cash flows plus the right to change course when news arrives. DCF on the forecast alone is a lower bound for the project's value. The real options approach tries to put a number on the gap.

The lecture is careful to say that this is not a rival to DCF. In its words, real options are "a particular form that DCF takes for certain types of investments". Options are used only because discounting becomes hard: once a decision can depend on news, the cash flows no longer have one risk, so one discount rate no longer fits. Section 11.2 shows exactly why.

## 11.2 Review: pricing an option by replication

A **call option** is the right, but not the obligation, to buy an asset at a fixed price (the **exercise price** or **strike**, written $X$) on or before a given date. A **put option** is the right to sell at a fixed price. The lecture's definition is general: the right to buy or sell an underlying asset at a price that may differ from the market price. Financial options are written on stocks, currencies, gold, wheat and so on. Real options are not traded on an exchange, and their underlying asset is something other than a security: a plant, a mine, a patent.

### One period, two states

Take the lecture's example. A stock costs $S_0 = 100$ today. In one period it will be either $S_1 = 120$ (up) or $S_1 = 80$ (down). A call option with strike $X = 110$ pays $\max(S_1 - X, 0)$: that is 10 if the stock goes up and 0 if it goes down. The one-period risk-free rate is $r = 4\%$. What is the call worth today?

The trick is **replication**. We try to build the option's payoffs from the stock and a bond, whose prices we already know. Buy $N$ shares and borrow an amount that grows to a repayment $B$ next period (so you borrow $B/(1+r)$ today). Choose $N$ and $B$ so that the portfolio pays what the option pays in both states:

$$
\begin{aligned}
N \cdot 120 - B &= 10 \quad &&\text{(up state)}\\
N \cdot 80 - B &= 0 \quad &&\text{(down state)}.
\end{aligned}
$$

Subtract the second equation from the first: $40N = 10$, so $N = 0.25$. Then $B = 0.25 \cdot 80 = 20$. The portfolio "buy a quarter of a share, borrow $20/1.04$ today" pays 10 or 0, exactly like the option.

Two assets with identical payoffs in every state must have the same price today, or someone could buy the cheap one, sell the expensive one and pocket a risk-free profit (an **arbitrage**). So

$$
\text{Option value} = N S_0 - \frac{B}{1+r} = 0.25 \cdot 100 - \frac{20}{1.04} = 25 - 19.2308 = 5.77 .
$$

Sanity check on the payoffs: with the stock at 120 the portfolio is worth $30 - 20 = 10$; at 80 it is worth $20 - 20 = 0$. ✓.

### Why ordinary DCF fails here

Try to value the option the way we value projects: take the expected payoff and discount at the required return of the stock. Suppose the probability of "up" is $p = 0.8$. The expected stock price is $0.8\cdot 120 + 0.2 \cdot 80 = 112$, a 12% expected return, which is consistent with the Capital Asset Pricing Model (CAPM) if the stock has beta 1, the risk-free rate is 4% and the market premium is 8% ($4\% + 1 \times 8\% = 12\%$). The expected option payoff is $0.8 \cdot 10 + 0.2 \cdot 0 = 8$, and discounting at 12%:

$$
\frac{8}{1.12} = 7.14 \neq 5.77 .
$$

The DCF answer is too high. The reason, in the lecture's words, is that the discount rate is too low: the option is riskier than the stock. It is a **levered position in the stock**, exactly like equity in a firm that has borrowed. The replicating portfolio is long $N S_0 = 25$ of stock and short a bond worth $19.23$, for a net investment of $5.77$. Its beta is the weighted average of the beta of the stock (1) and of the bond (0):

$$
\beta_{\text{option}} = \underbrace{\frac{25}{5.77}}_{\text{weight on stock}} \cdot 1 + \underbrace{\frac{-19.23}{5.77}}_{\text{weight on bond}} \cdot 0 = 4.33 .
$$

The required return on the option is then $4\% + 4.33 \times 8\% = 38.7\%$, and $8/1.3867 = 5.77$. The lecture rounds the rate to 38% and gets the same value up to rounding. The method works, but you must first know the replicating portfolio, which is the answer you were looking for.

> **Warning: the discount rate of an option is not the discount rate of its underlying**
>
> An option on an asset with beta 1 has a beta of about 4 in this example, and that beta changes with the price of the stock. The same is true of a project that contains an option. This is why we do not simply "add a real option to the DCF": the cash flows that depend on news need a different, changing, discount rate from the ones that do not.

### The risk-neutral shortcut

The replication argument can be compressed into a recipe that avoids computing betas. Write $S_{\text{up}}$ and $S_{\text{down}}$ for the two possible prices. Replication needs $S_{\text{up}} \neq S_{\text{down}}$, and no-arbitrage needs $S_{\text{down}} < (1+r)S_0 < S_{\text{up}}$ (otherwise one of the two assets, stock or bond, would beat the other in both states). Define the **risk-neutral probability** $q$ of the up move as the probability that makes the stock earn exactly the risk-free rate; the no-arbitrage condition is exactly the statement $0 < q < 1$:

$$
q = \frac{(1+r) S_0 - S_{\text{down}}}{S_{\text{up}} - S_{\text{down}}} .
$$

Here $q = (1.04 \cdot 100 - 80)/40 = 0.6$. Then the option value is the expected payoff under $q$, discounted at the *risk-free* rate: $(0.6 \cdot 10 + 0.4 \cdot 0)/1.04 = 5.77$. This is not a claim that investors are risk-neutral. It is an algebraic identity that follows from the replication equations: because the portfolio costs $N S_0 - B/(1+r)$ and $N = (C_u - C_d)/(S_u - S_d)$, substituting gives $C_0 = [q C_u + (1-q) C_d]/(1+r)$. (Exercise 9 asks for the algebra.) The real-world probability $p$ does not appear at all; only the possible prices and the interest rate do. That is why, once the current price $S_0$ is given, the option value does not depend on how optimistic anyone is about the odds, only on how widely value can move. (Optimism can still matter indirectly: for a project, $S_0$ is itself a DCF estimate built from expected cash flows.)

<!-- visual:f11-1 -->

The figure shows the one-period tree above on the left and the replicating portfolio on the right. Notice that the same two final prices are used for the stock, the option and the portfolio, and that the up/down probability appears nowhere in the replication.

<!-- visual:i11-1 -->

In the interactive, move the up probability $p$ and watch the DCF value of the option change while the replication value stays at 5.77. Then change the beta of the stock and see how the required return of the option changes with it.

### Several periods and why we need Black-Scholes

For several periods, the same argument works one node at a time, starting from the last date and moving back. Take the lecture's two-period tree: the stock starts at 100 and moves by a factor 1.2 up or 0.8 down each period, so it can reach 144, 96 or 64. Let the interest rate be 4% per period and keep the strike $X = 110$. The risk-neutral probability stays $q = (1.04 - 0.8)/(1.2 - 0.8) = 0.6$ at every node. The call pays 34 at 144 and 0 elsewhere. One step back, at the up node (stock 120): $(0.6 \cdot 34 + 0.4 \cdot 0)/1.04 = 19.62$. At the down node (stock 80) the option is worthless. At the start: $(0.6 \cdot 19.62 + 0.4 \cdot 0)/1.04 = 11.32$.

> **Worked example 11.1: a two-period call**
>
> Stock tree: 100, then 120 or 80, then 144, 96 or 64 (each period multiplies by 1.2 or 0.8). Strike $X = 110$, $r = 4\%$ per period.
>
> Step 1, risk-neutral probability: $q = (1.04 \cdot 100 - 80)/(120 - 80) = 0.6$. The same $q$ works at every node because the factors are the same.
>
> Step 2, final payoffs: $144 - 110 = 34$, and 0 at 96 and at 64.
>
> Step 3, one period back: up node $= 0.6 \cdot 34/1.04 = 19.615$; down node $= 0$.
>
> Step 4, today: $0.6 \cdot 19.615/1.04 = 11.317$.
>
> Notice that the replicating portfolio is different at each node: at the up node it holds $N = 34/(144-96) = 0.708$ shares, at the root $N = 19.615/40 = 0.490$. The beta and the discount rate that "ordinary DCF" would need also change from node to node.

The lecture's conclusion is that this "can become quite tedious" and that is where the Black-Scholes model comes in. It takes the same logic to its limit, with trading at every instant.

The lecture lists three techniques and says which to use when. *Dynamic DCF* (decision trees) is an approximation, "not an exact answer because of problems with discounting", but it is useful to see how flexibility changes decisions. The *binomial model* is exact but needs more computation, and is helpful when Black-Scholes does not fit. *Black-Scholes* is the model the course focuses on. We use all three in what follows.

## 11.3 The Black-Scholes formula

### Statement

For a call option on an asset that pays no cash before the option expires, the Black-Scholes formula in the form used in the course is

$$
\text{Call value} = N(d_1)\, S - N(d_2)\, \mathrm{PV}(X), \qquad \mathrm{PV}(X) = \frac{X}{(1+r)^T},
$$

with

$$
d_1 = \frac{\ln\!\big[S/\mathrm{PV}(X)\big]}{\sigma\sqrt{T}} + \frac{\sigma\sqrt{T}}{2}, \qquad d_2 = d_1 - \sigma\sqrt{T}.
$$

Every symbol:

- $S$: the current price of the underlying asset (for a project, the present value of the cash flows you get by investing).
- $X$: the exercise price (the investment you must spend to acquire those cash flows).
- $r$: the risk-free interest rate, per year. The lecture discounts with $(1+r)^T$, so we do too; other textbooks use continuous compounding $e^{-rT}$ and a slightly different $r$.
- $T$: time to expiration in years.
- $\sigma$: the standard deviation (volatility) of the asset's return per year.
- $N(d)$: the cumulative standard normal distribution, the probability that a standard normal random variable is at most $d$. It always lies between 0 and 1.
- $\ln$: the natural logarithm.

Compare the formula with the one-period binomial result: $C = N S - B/(1+r)$. The structure is the same: **$N(d_1)$ plays the role of the number of shares in the replicating portfolio and $N(d_2)\,\mathrm{PV}(X)$ plays the role of the amount borrowed.** That is the lecture's point that Black-Scholes "relies on the same valuation principles as the binomial model (replicating portfolios, no arbitrage)". Both $N(d_1)$ and $N(d_2)$ are between 0 and 1, and $N(d_1) > N(d_2)$, so the portfolio is levered: the option is riskier than the asset, as in Section 11.2.

The formula assumes that the asset's value moves smoothly, with the log of the price changing by a constant volatility $\sigma$ per unit of time, that the asset (or a perfect substitute) can be traded continuously, and that the option can be exercised only at date $T$ (a European option). Section 11.8 returns to these assumptions. We do not derive the formula from continuous-time mathematics; the course does not either. What we can do is understand its inputs and check its behaviour in limits.

### Two numbers are enough

For project valuation it is convenient to divide by $S$. Define the **profitability index** $A$ and the **cumulative volatility** $B$:

$$
A = \frac{S}{\mathrm{PV}(X)} = \frac{S\,(1+r)^T}{X}, \qquad B = \sigma \sqrt{T}.
$$

Then $\ln[S/\mathrm{PV}(X)] = \ln A$, so $d_1 = \ln A / B + B/2$ and $d_2 = d_1 - B$. Dividing the formula by $S$ and using $\mathrm{PV}(X)/S = 1/A$,

$$
\frac{\text{Call value}}{S} = N(d_1) - \frac{N(d_2)}{A}, \qquad d_1 = \frac{\ln A}{B} + \frac{B}{2}, \quad d_2 = d_1 - B .
$$

So the value of a call as a fraction of $S$ depends on only two numbers. The lecture packages this in a look-up table: the columns are $A$, the rows are $B$, and the entries are the option value as a percentage of $S$. For example, the table gives 5.1% for $A = 0.60$ and $B = 0.50$, and 23.7% for $A = 0.80$ and $B = 0.80$. You can check the first: $d_1 = \ln 0.6/0.5 + 0.25 = -1.0217 + 0.25 = -0.7717$, $d_2 = -1.2717$, $N(d_1) = 0.2201$, $N(d_2) = 0.1017$, and $0.2201 - 0.1017/0.6 = 0.0506$, which is 5.1%.

What do the two numbers mean?

**$A$ is the project's profitability index.** $S$ is what the assets are worth; $\mathrm{PV}(X)$ is what they cost, both in today's money. $A > 1$ exactly when the plain NPV, $S - \mathrm{PV}(X)$, is positive. So $A$ summarises "how good is the project if the decision cannot be postponed". The option value increases with $A$ because a larger $A$ means the call is more in the money.

**$B$ is how much $S$ can change before you have to decide.** It grows with volatility and with the time available. The lecture says $B$ "captures the value of being able to delay the decision". If $B = 0$, either there is no time ($T = 0$) or no news ($\sigma = 0$), and the option is worth only $\max(\text{NPV}, 0)$: waiting adds nothing.

### Limits and sanity checks

Two limits show that the formula behaves sensibly.

- *No uncertainty ($B \to 0$).* Then the call is worth $\max(S - \mathrm{PV}(X), 0)$: the project is done if its NPV is positive and left alone otherwise. With $A < 1$ the option is worth 0; with $A > 1$ it is worth $S - \mathrm{PV}(X)$.
- *A lot of uncertainty ($B \to \infty$).* Then the call is worth nearly $S$: the right to buy the asset, paying a fixed price, is almost as good as owning the asset when the asset could become enormous. (Exercise 8 proves both limits.)

A third check: a call is never worth more than the underlying, and never worth less than $\max(S - \mathrm{PV}(X), 0)$. If your computed value violates these bounds, you have made an arithmetic mistake.

> **Worked example 11.2: an at-the-money call**
>
> $S = X = 100$, $r = 5\%$, $T = 1$, $\sigma = 20\%$. Then $\mathrm{PV}(X) = 100/1.05 = 95.238$, $A = 1.05$, $B = 0.2$.
>
> $d_1 = \ln(1.05)/0.2 + 0.1 = 0.2439 + 0.1 = 0.3439$ and $d_2 = 0.1439$.
>
> $N(d_1) = 0.6346$ and $N(d_2) = 0.5572$, so the call is worth $0.6346 \cdot 100 - 0.5572 \cdot 95.238 = 63.46 - 53.07 = 10.39$.
>
> Check against the bounds: the minimum is $\max(100 - 95.24, 0) = 4.76$ and the maximum is $S = 100$; $10.39$ lies between. The extra $10.39 - 4.76 = 5.63$ is the value of the freedom to wait and see.

<!-- visual:f11-2 -->

The figure plots the call value as a function of $S$ for fixed $X$, $r$ and $T$ at several volatilities, together with the straight line "NPV, if you must decide now". Notice that the option curve lies above the NPV line everywhere (the gap equals the put value $P$, by Exercise 17); that it also lies above the kinked payoff line $\max(\text{NPV}, 0)$, with the gap largest near $A = 1$, where the decision is hardest to call; and that a higher volatility raises the whole curve.

## 11.4 Step 1: identifying real options

The lectures divide real-options analysis into two steps: **identification** (is there an option inside this project, of what type, and does it matter?) and **valuation** (how much is it worth?). Identification comes first and is the harder skill. In the lecture's words, there are options embedded in all but the most trivial projects. The art lies in finding the *significant* ones and ignoring the rest.

### The two conditions

A project contains a real option when both of these hold:

1. News will possibly arrive in the future.
2. When it arrives, the news may change a decision.

If nothing will be learned, waiting is pointless, so there is nothing to value. If something will be learned but you would do the same thing anyway, the information is worthless. To find the option, ask three questions: what is the main thing managers will learn over time, how will they exploit it, and which decisions will change as a result.

For Oz Toys, management might learn about demand for current and new products and about rivals entering the market (condition 1). That information could change whether to undertake phase 1 at all, whether to go ahead with phase 2, and which new product to push (condition 2).

### Clues in the data

The lecture offers two practical tests. First, read the description of the project for words such as "phases", "strategic investment" or "scenarios". Second, look at the pattern of cash flows. Large expenditures are likely to be discretionary: nobody is forced to spend them. In the Oz Toys plan, capital expenditure and working capital jump in 2003 (capital expenditure of \$307.0 million against about \$10 million in neighbouring years). A spike like this is "most likely an embedded growth option", in the lecture's phrase.

### A taxonomy, and which financial option each one resembles

| Real option | What management can do | Financial analogue | Typical industries |
|---|---|---|---|
| Growth option | Make a follow-on investment later, depending on news | Call (right to pay a cost and receive an asset) | R&D, pharmaceuticals, computers, movie sequels |
| Abandonment option | Shut down for good and sell equipment and other assets | Put (right to give up the asset for a payment) | Capital-intensive industries, new products in uncertain markets |
| Option to expand or contract scale | Raise or cut output; halt temporarily | Combination of call and put | Mining, fashion, real estate, consumer goods |
| Timing option (defer) | Choose when to invest, possibly never | American call (exercisable at any time) | Natural resources, real estate, farming, patents |
| Staged investment (time to build) | Spend in stages and stop midstream if news is bad | Compound option (a call on a call) | R&D, power plants, start-ups |
| Option to switch | Change inputs, outputs or processes | Exchange option | Volatile markets, energy companies |

The table follows the lecture's own classification; the lecture names the analogues for growth, abandonment and timing options and calls staged investment a compound option, while the labels "combination of call and put" and "exchange option" are the author's. Four items deserve a comment.

**Growth options.** The right to make a follow-on investment is a call: you pay a cost (the investment) and receive something (the value of the new operations). Such investments are often defended as having "strategic value", which is a way of saying that they are worth more than their NPV. The lecture notes that growth options can be nested, as in a film series where each sequel is an option created by the previous film, and that they may account for over half of the market value in some industries.

**Abandonment options.** If the resale value of the assets in a secondhand market exceeds what the operating business is worth, shutting down is better. This is a put: the right to hand over the project's assets and receive the liquidation value. The lecture warns that abandonment options are sometimes hidden inside average forecasts. On average it may be best to continue, even though in some scenarios it would be better to stop. A single "expected" cash flow line cannot show that.

**Timing options.** The right to wait, possibly forever, is an American call: you can buy at any time before expiry by paying a cost. A patent is the lecture's example; when you buy it you buy the right to use it whenever you want during its life. The lecture adds an essential caveat: only timing problems in which relevant information is *likely to arrive* contain option value. Waiting for nothing is just delay.

**Staged investment.** Spending in a series of outlays gives the right to stop midstream if the news is bad. Each stage is a call option on the value of the later stages, so the whole is a compound option. This is why long-development projects in pharmaceuticals or power generation are rarely a single decision.

Projects usually contain several of these together, and the lecture observes that the value of **multiple interacting options** can differ from the sum of the separate values. For example, once you have abandoned a project you can no longer expand it, so the options compete.

> **Key idea: classify before you calculate**
>
> Write down (1) what will be learned, (2) which decision depends on it, (3) whether the decision is a "buy" (call) or "get rid of" (put). Only then pick a pricing model.

## 11.5 Step 2: valuing the option, beginning with DCF

### Start with the DCF benchmark

The lecture's recipe for valuation has a definite order. First value the project **as if there were no option**, as if all decisions had to be taken immediately. This benchmark is a lower bound on the project's value. Second, introduce flexibility. Two consequences are drawn from the combination:

- A negative NPV does not mean you will never want to make the investment.
- A positive NPV does not mean you should invest immediately, nor that you will definitely invest later.

### Oz Toys: disentangling the phases

To value the expansion option you must separate the cash flows of the two phases. That requires judgement about which expenses are discretionary (decisions that can wait for news) and which cash flows belong to each phase. The lecture notes that sometimes you can simply go back to the disaggregated spreadsheet that produced the summary.

The combined plan is, in millions of dollars:

| | 2000 | 2001 | 2002 | 2003 | 2004 | 2005 | 2006 |
|---|---|---|---|---|---|---|---|
| Free cash flow (combined) | -145.0 | 9.0 | 10.0 | -371.0 | 34.7 | 37.5 | 40.7 |

The terminal value at the end of 2006 is 610.5, a perpetuity growing at 5%, and the discount rate is the firm's 12% WACC (weighted average cost of capital). (The lecture's 2004 total, 34.7, is 0.1 below the sum of the phase figures below, 11.6 + 23.2 = 34.8: a rounding difference in the source, immaterial here. 2003 is $11.0 - 382.0 = -371.0$.) Separating the two phases:

| | Investment | Cash flows | Terminal value (2006) | NPV at 12% |
|---|---|---|---|---|
| Phase 1 (new plant) | 145.0 in 2000 | 9.0, 10.0, 11.0, 11.6, 12.1, 12.7 in 2001 to 2006 | 191.0 | -3.7 |
| Phase 2 (expansion) | 382.0 in 2003 | 23.2, 25.4, 28.0 in 2004 to 2006 | 419.5 | -16.1 |
| Total | | | 610.5 | -19.8 |

Phase 2's value today is the present value of its cash flows at 12%: $S = 23.2/1.12^4 + 25.4/1.12^5 + (28.0 + 419.5)/1.12^6$. The exact sum is 255.87; the lecture rounds this to \$255.8 million, and we follow the lecture in using 255.8 below. The investment of 382 is spent three years from now, so its present value at 12% is $382/1.12^3 = 271.9$, giving $\mathrm{NPV}_2 = 255.8 - 271.9 = -16.1$.

### Why the 12% is wrong for the investment

The lecture points out that this phase-2 NPV is probably *overstated* (too high, so the cost of committing is understated): it discounts the \$382 million at 12%, a rate meant for risky operating cash flows. But the investment is a commitment of known size, less risky than the cash flows it buys, and a firm that has decided to make it has in effect promised to pay it. The lecture suggests using the three-year risk-free rate, 5.5%. The present value of the investment then rises to $382/1.055^3 = 325.3$ and the phase-2 NPV becomes $255.8 - 325.3 = -69.5$.

This is the same observation as in Section 11.2, from the other side. Value-dependent cash flows (what you receive) and fixed payments (what you pay) have different risks, so they must be discounted at different rates. Black-Scholes does that automatically: $S$ is already a present value at a risky rate, and $X$ is discounted at the risk-free rate.

> **Warning: the real "NPV" of the expansion looks even worse once discounting is fixed**
>
> At 5.5% the expansion's NPV is $-69.5$, not $-16.1$. If the investment were truly obligatory, this is the right number, and it makes a rejection look unavoidable. The option approach shows why it is not: the company will only spend the 382 if the project turns out to be worth it.

### Mapping the project to a call option

Phase 2 will only be undertaken if it has positive NPV at the time the decision is taken. That is exactly a call option: pay $X$ to receive an asset worth $S$ if (and only if) $S > X$. The lecture's mapping dictionary:

| Project | Symbol | Call option |
|---|---|---|
| Expenditure required to acquire the assets | $X$ | Exercise price |
| Value of the operating assets to be acquired | $S$ | Stock price |
| Length of time the decision can be deferred | $T$ | Time to expiration |
| Riskiness of the operating assets | $\sigma^2$ | Variance of the stock return |
| Time value of money | $r$ | Risk-free rate |

For Oz Toys the five inputs are:

| Input | Meaning | Value |
|---|---|---|
| $X$ | Investment needed in 2003 to obtain the phase-2 assets | \$382 million |
| $S$ | Present value of phase-2 cash flows (at 12%) | \$255.8 million |
| $T$ | Time the decision can be deferred | 3 years |
| $r$ | Three-year risk-free rate (from the yield curve) | 5.5% |
| $\sigma$ | Volatility of the phase-2 assets | 0.40 (an assumption) |

The lecture's slide labels the last item "variance per year ... say 40%", but the arithmetic on the next slide uses $B = 0.4\sqrt{3} = 0.693$, which treats 0.40 as the *standard deviation* $\sigma$. We follow the arithmetic, and read the input as a volatility of 40% per year. The slide also stresses that this number "can't get it from [the] DCF spreadsheet"; Section 11.7 discusses where it can come from. The same slide says "check with managers" for the assumption that phase 2 can be deferred three years.

### The valuation

$$
A = \frac{S(1+r)^T}{X} = \frac{255.8 \cdot 1.055^3}{382} = \frac{300.4}{382} = 0.786, \qquad B = \sigma\sqrt{T} = 0.4\sqrt{3} = 0.693 .
$$

Reading the lecture's table at $A = 0.786$ and $B = 0.693$ (between the rows $B = 0.65$ and $0.70$ and between the columns $A = 0.75$ and $0.80$) gives roughly 19% of $S$. So phase 2 is worth about $0.19 \times 255.8 = 48.6$ million dollars, and the whole program is worth $V_1 + V_2 = -3.7 + 48.6 = 44.9$ million. From a project that DCF rejects by \$19.8 million we have moved to one worth \$44.9 million, a swing of about \$65 million, all from the flexibility not to expand if the news is bad.

Computing the formula exactly instead of reading the table:

$$
\begin{aligned}
d_1 &= \frac{\ln 0.786}{0.693} + \frac{0.693}{2} = -0.0006, \qquad d_2 = d_1 - 0.693 = -0.6934,\\
N(d_1) &= 0.4998, \qquad N(d_2) = 0.2440,\\
\mathrm{PV}(X) &= \frac{382}{1.055^3} = 325.3,\\
V_2 &= 0.4998 \cdot 255.8 - 0.2440 \cdot 325.3 = 127.84 - 79.38 = 48.5 .
\end{aligned}
$$

That is 18.9% of $S$. The table interpolation (19%) and the exact calculation (18.9%) agree to within rounding, and the program value is $-3.7 + 48.5 = 44.8$ million, against the lecture's 44.9.

> **Worked example 11.3: Oz Toys expansion, end to end**
>
> Inputs: $S = 255.8$, $X = 382$, $r = 5.5\%$, $T = 3$, $\sigma = 0.40$.
>
> Static answer: $S - X/1.12^3 = -16.1$ (if the investment is discounted at 12%) or $-69.5$ (at 5.5%). Both say "do not expand".
>
> Option answer: $A = 0.786 < 1$, so the expansion is out of the money today ($S$ is less than $\mathrm{PV}(X) = 325.3$); but $B = 0.693$ is large, so there is a good chance that in three years $S$ will exceed 382 and the call will be exercised. Value of the call $= 48.5$.
>
> Program value: $V_1 + V_2 = -3.7 + 48.5 = 44.8$. The program is worth doing, mainly because of its option content: more than 100% of its value comes from phase 2, since phase 1 alone is worth $-3.7$.

Notice the interpretation of $N(d_1) \approx 0.50$: the replicating portfolio holds about half a share of the "phase-2 asset", financed by borrowing 79 million dollars. And $N(d_2) \approx 0.24$ is, under the risk-neutral probabilities, the chance that phase 2 will actually be built (that is, that $S$ will exceed $X$ at date $T$). So the model implies roughly a one-in-four chance that the expansion happens *in the risk-neutral world*, where $S$ is assumed to grow at the risk-free rate. The real-world chance is higher, because the phase-2 assets are risky and are expected to earn more than 5.5%: if their expected return is the 12% used to compute $S$, the same calculation with 12% growth in place of 5.5% gives $N\big(\ln(S\cdot 1.12^3/X)/B - B/2\big) \approx 0.33$, about one in three. Either number is a useful reasonableness check: do the managers believe that the new market has a 25% to 33% chance of being worth entering?

<!-- visual:f11-3 -->

The figure shows the Oz Toys value on a two-axis chart: the static NPV and the option value of phase 2 as functions of volatility, with the lecture's point ($\sigma = 0.4$) marked. Look at how the option value starts at essentially zero for very low volatility, where the project is simply bad, and rises steeply.

### Interactive: the real option explorer

<!-- visual:i11-2 -->

Start with the Oz Toys defaults, then move $\sigma$, $T$ and $X$ one at a time. You should find three things: more volatility always raises the option; more time raises it too (holding $S$ and $X$ fixed); a higher investment cost lowers it. Then push $S$ up until $A$ exceeds 1: the option value never falls below the plain NPV.

## 11.6 Dynamic DCF: decision trees

Before option pricing, the course used **decision trees**, which it calls "dynamic" DCF: draw the possible news, decide at each branch what management would do, then discount back. The lecture revisits the "Handheld PC" example. Model B is launched only if Model A's results are good. Following the lecture's numbers: if A succeeds, B has a value of 16,557 at year 3; if A fails, B would have a value of $-21,148$ and will be dropped. Each outcome has probability one half, and the discount rate is 12%.

| Treatment of Model B | Calculation | Value at $t = 0$ |
|---|---|---|
| Static NPV (commit now, whatever happens) | $[(16{,}557 - 21{,}148)/2]/1.12^3$ | $-1{,}634$ |
| Dynamic NPV (drop B if news is bad) | $[(16{,}557 + 0)/2]/1.12^3$ | 5,892 |

The dynamic value replaces the bad outcome by 0, because management can drop the project. The gap between $-1{,}634$ and $5{,}892$, which is 7,526, is the value of flexibility according to a decision tree.

The lecture's own critique is that the decision tree is "not an exact answer because of problems with discounting". The last row of its table is left as "option pricing, with ??? as the discount rate" for exactly that reason. By dropping the bad branch, the project becomes a levered bet on Model A's success, and its risk is no longer the 12% of the underlying assets. In the one-period call example of Section 11.2, the same procedure (expected payoff divided by $1.12$) gave 7.14 instead of 5.77.

What are decision trees good for, then?

- They force you to write down the news, the decisions and the payoffs in each case.
- They give a quick approximate value, and a bound on how much the option can matter.
- They are the right framework for complex problems that do not fit a simple formula: the lecture's third approach to checking a model is to "simulate the project as a complex decision tree and solve by brute force with a computer".

If you build a tree, you can fix the discounting problem by the risk-neutral recipe from Section 11.2 instead of discounting expected values at a single rate.

## 11.7 Where do the inputs come from?

For the Oz Toys call, $X$, $T$ and $r$ can be read from the plan, the managers and the yield curve. $S$ comes from DCF. Volatility is the hard one: it cannot be looked up in a table or newspaper. The lecture suggests three sources, and stresses that even a rough estimate is useful, for example to decide whether the option is worth bothering about at all.

**1. An informed guess.** Systematic and total risk are correlated: high-beta projects tend to have a higher $\sigma$. The volatility of a diversified portfolio in the same asset class is a lower bound, because the single project has all that risk plus its own. The lecture adds that 20 to 30% per year is "not remarkably high" for a single project.

**2. Data.** For some industries there are historical data on returns to investment. Implied volatilities can be computed from the quoted prices of traded options on stocks. These data need adjusting: equity is levered, so equity returns are more volatile than the returns of the underlying assets.

**3. Simulation.** Build a simplified spreadsheet model of the project's cash flows and how they depend on a few drivers (commodity prices, interest rates, exchange rates). Then run a Monte Carlo simulation to generate a probability distribution of the project's return and infer $\sigma$ from it.

### Why the inputs matter: a sensitivity table

Because $\sigma$ is uncertain, the right response is a sensitivity table. For the Oz Toys phase-2 call (with $S = 255.8$, $X = 382$, $r = 5.5\%$, $T = 3$):

| $\sigma$ | $B = \sigma\sqrt{3}$ | Phase-2 value | Program value $V_1 + V_2$ |
|---|---|---|---|
| 0.10 | 0.173 | 1.9 | -1.8 |
| 0.20 | 0.346 | 14.3 | 10.6 |
| 0.30 | 0.520 | 30.9 | 27.2 |
| 0.40 | 0.693 | 48.5 | 44.8 |
| 0.50 | 0.866 | 66.1 | 62.4 |
| 0.60 | 1.039 | 83.3 | 79.6 |

Two things stand out. First, the answer is highly sensitive to $\sigma$: moving from 0.30 to 0.40 changes the value by 17.6 million dollars. Second, the *decision* is much less sensitive. The program is worth doing for any $\sigma$ above about 0.12 (Exercise 14). If the managers believe the volatility of this market is at least 12% per year, the conclusion survives, and the exact value matters only for ranking the project against others. This is what the lecture means by using the model to "identify the main levers of the project, and where you need to gather more data".

## 11.8 Limits: simplification, bounds and interpretation

### Real options are more complex than financial options

The lecture is blunt about the problem: "real options are much more complex than financial options". The tools of financial option pricing can help, but the project must be squeezed into the shape of a simple option, and that shape is a simplification. The aim, it says, is the same as in DCF: numerical techniques to "keep score" and assist decisions, "not to replace sound business sense".

Real projects, especially long-horizon ones, combine assets-in-place and options, and the options are nested and interact. The lecture lists the reasons for simplifying (to allow technical analysis, to keep the model flexible, and to keep it understandable to the other people in the decision) and the method: cut the project into pieces that correspond to simple options, and search for the main uncertainty that managers face.

### Simplified models as bounds

A useful way to make a simplification honest is to arrange that it errs in a known direction. The lecture's rule: a simplified model that *dominates* the project gives an upper bound; one that is *dominated by* the project gives a lower bound. Examples:

- Using a European option (exercise only at one date) instead of an American option (exercise any time) ignores some flexibility, so it tends to give a lower bound. (Caution: for a call on an asset that pays out nothing while you wait, the American and European values are equal in the model, because exercising early only gives up the interest on $X$ and the insurance value of the option. The two differ when waiting costs something, such as lost cash flows, which the Black-Scholes inputs here do not capture.)
- Ignoring some of the options gives a lower bound.
- Ignoring some of the adverse effects of waiting (such as a competitor moving in, or losing the cash flows you would have received) gives an upper bound.

Oz Toys is an example. We assumed phase 2 is undertaken in 2003 "or never" and valued it as a European call with a fixed volatility. We ignored the possibility of expanding at other dates (pushing the value up) but also ignored the possibility that waiting could invite rivals into the market (pushing the value down). We cannot say which is bigger without more analysis. The honest summary is that the 48.5 is an estimate, not a bound.

### Checking the model and interpreting it

Formal option models make distributional assumptions: Black-Scholes assumes the log of the value moves smoothly, with constant volatility. The lecture gives three ways to check this. Find a model closer to your idea of the true distribution; work out the direction in which the model biases the answer and use it as a bound; or simulate the project as a complex decision tree.

Finally, the results are to be "taken with a grain of salt and interpreted". Put the complexity back through sensitivity analysis and through qualifying the conclusions. The process is iterative, and its value is in showing where more data are needed.

> **Warning: five ways the Oz Toys number can mislead**
>
> (1) $\sigma$ is a guess. (2) $S$ is a DCF value which itself rests on forecasts and a 12% rate. (3) The option is treated as European with a fixed date. (4) Other options (phase 1 timing, product choice) are ignored. (5) Black-Scholes is derived for a freely traded asset that can be continuously traded; a project's value is not traded, so the replication argument is an approximation. None of these makes the exercise useless, but they mean that "44.8" should be read as "somewhere clearly positive", not as a price.

## 11.9 MW Petroleum: a case in embedded options

The last case of the real-options block is MW Petroleum Corporation. The assignment sheet that accompanies it (Case 10) puts you in the position of a financial adviser who has to present Apache's board of directors with a formal evaluation of the MW oil and gas properties that Apache is considering acquiring. The sheet says to pay particular attention to "identifying and valuing the several options that are imbedded in MW's assets". It then asks four questions:

1. Estimate the value of all the MW reserves using APV (adjusted present value). Is the estimate more likely to be biased high or low, and what is the main source of the bias?
2. Structure a simplified analysis of MW as a portfolio of assets-in-place and a number of significant embedded options. Which parts are assets-in-place and which are options?
3. Carry out the analysis, starting with the assets-in-place. For each option you value, estimate $S$, $X$, $r$, $T$ and $\sigma$, discuss the estimates, compute the option value and compare it with the APV value.
4. Decide: what is your estimate of the value of the properties?

> **Warning: what the course materials contain and what they do not**
>
> The case text itself (the description of MW's reserves, prices, costs and development plans) is not among the retained materials of this course; only the assignment questions above are. This chapter therefore does not report MW's numbers. It explains how the four questions are answered with the tools of the chapter, and then works a *hypothetical* oil property, labelled as such. Treat every number in the next subsection as invented for teaching.

### How the framework answers the four questions

**Question 1: the direction of the APV bias.** An APV (or any DCF) valuation fixes a single development and production plan and discounts its expected cash flows. Section 11.5 says that such a valuation treats all decisions as taken today. That gives a lower bound on the value of an enterprise that can adapt. So the lecture's logic implies that the APV is more likely to be biased low, and that the main source of the bias is the flexibility it leaves out: the ability to delay or accelerate development, to expand, to cut back and to shut down if prices fall. (The case's own discussion may identify the bias differently, for example through the discount rate; we are inferring only from the chapter.)

**Question 2: assets-in-place and options.** The standard separation is this:

- *Assets-in-place* are the cash flows that will occur under the current plan with no further decisions: production from wells already drilled. They can be valued by DCF, with a discount rate appropriate to the risk of oil and gas cash flows.
- *Options* are the decisions that can wait for news: develop undeveloped reserves, expand output, slow production or shut in when prices are low, abandon a field. Each is mapped to a call or a put (Section 11.4).

The lecture's guidance on simplification (Section 11.8) applies: look for the *main uncertainty* (for an oil and gas business, the price of oil and gas) and cut the properties into pieces that look like single options on it.

**Question 3: the five inputs.** For each option: $S$ is the present value of the cash flows you would get by exercising (for example, the value of producing developed reserves); $X$ is the investment needed to exercise (the development cost, or the salvage value for an abandonment); $T$ is how long the decision can wait (a lease term, a development deadline); $r$ is the risk-free rate for that horizon; and $\sigma$ is the volatility of the value of the developed asset, which for oil reserves will be tied to the volatility of oil and gas prices (the lecture's "informed guess, data, simulation" list in Section 11.7). Then compare the result with what the APV assigned to the same pieces.

**Question 4: the decision.** The value of the properties is the value of the assets-in-place plus the values of the options, and the board needs to see how robust that sum is to the inputs, using the sensitivity analysis of Section 11.7.

### Beyond the course: a hypothetical property

Beyond the course: the numbers below are not from MW. Call the target *Ridgeline Oil*. Assume a risk-free rate of 4% per year.

**Assets-in-place.** The producing wells are worth \$150 million today by DCF.

**Option 1: develop the undeveloped acreage (a call).** Developing it would cost $X = 100$ million, which can be postponed up to $T = 2$ years. The producing value of the developed acreage today is $S = 80$ million, and the volatility of that value (driven by oil prices) is assumed to be $\sigma = 0.30$. The static NPV of developing right away is $80 - 100/1.04^2 = -12.46$ million, so a DCF analysis would never develop. The call value is, with $\mathrm{PV}(X) = 100/1.04^2 = 92.46$:

$$
\begin{aligned}
d_1 &= \frac{\ln(80/92.46)}{0.30\sqrt{2}} + \frac{0.30\sqrt{2}}{2} = -0.3402 + 0.2121 = -0.1289, \qquad d_2 = -0.5532,\\
C &= N(d_1)\cdot 80 - N(d_2)\cdot 92.46 = 0.4487 \cdot 80 - 0.2901 \cdot 92.46 = 9.08 .
\end{aligned}
$$

So an acreage with negative NPV is nonetheless worth about \$9.1 million, because the owner can wait two years and develop only if prices turn favourable.

**Option 2: abandon the producing wells (a put).** Suppose the field could be sold or shut down at the end of one year for a salvage and clean-up-adjusted value of $X = 130$ million, with $\sigma = 0.30$ on the \$150 million value of the producing assets. By put-call parity (Exercise 17), $P = C - S + \mathrm{PV}(X)$. First the call with $S = 150$, $X = 130$, $T = 1$: $\mathrm{PV}(X) = 130/1.04 = 125.00$, $d_1 = \ln(150/125)/0.30 + 0.15 = 0.6077 + 0.15 = 0.7577$, $d_2 = 0.4577$, $N(d_1) = 0.7757$, $N(d_2) = 0.6764$, so $C = 0.7757 \cdot 150 - 0.6764 \cdot 125.00 = 31.80$. Then

$$
P = 31.80 - 150 + 125.00 = 6.80 .
$$

**Putting it together.**

| Piece | Type | Value (\$ million) |
|---|---|---|
| Producing wells | Assets-in-place (DCF) | 150.0 |
| Undeveloped acreage | Call (develop) | 9.1 |
| Right to abandon | Put | 6.8 |
| Sum | | 165.9 |

Compare with the static views. If the acreage is left out because its NPV is negative, the DCF value is 150. If the plan commits to developing it regardless of news, the DCF value is $150 - 12.46 = 137.5$. The option-based value is \$165.9 million: \$28 million above the committed view, and \$16 million above the "leave it out" view. (Of that \$16 million, 9.1 comes from the acreage call and 6.8 from the abandonment put; both static views also leave out the put.) A bidder who used only DCF could bid too low, and lose, or could bid by using the wrong plan and mistake which assets matter.

Two cautions follow from Section 11.8. First, simply adding the values assumes the options are independent. They are not exactly: the put is written on the whole producing value, and the call on the acreage competes for the same capital and the same price risk, so the lecture's "multiple interacting options" warning applies and the sum is an approximation. Second, every output here is driven by $\sigma = 0.30$, which is an assumption. A responsible presentation to the board would show the sum for several $\sigma$, as in Section 11.7.

<!-- visual:f11-4 -->

The figure is a stacked bar: it shows the static DCF value, the committed-development value, and the option-based value of Ridgeline, splitting the last into assets-in-place and the two options. Read it to see which block of value DCF cannot see.

## 11.10 Exercises

1. **(Concept)** Which of these projects contains a real option, and what type? (a) A firm must build a plant today under a fixed-price contract whose output has a guaranteed buyer for ten years. (b) A drug company pays for a first-stage trial and decides on a second stage only if the first succeeds. (c) A retailer signs a lease with the right to cancel after one year at a known fee. (d) A landowner may build apartments now or at any time within five years, and rents and construction costs are both uncertain.
2. **(Computation)** A stock is at 50 and will be 60 or 40 next period. A call with strike 55 expires then; the risk-free rate is 5%. Find the replicating portfolio and the option value, then confirm it with the risk-neutral probability.
3. **(Computation)** In Exercise 2, suppose the probability of the up move is 0.7, the risk-free rate is 5% and the market premium is 6%. Find the beta of the stock, then the beta and required return of the option, and show that discounting the expected payoff at that rate gives the same value as Exercise 2. What does discounting at the stock's required return give?
4. **(Computation)** Redo the Oz Toys phase-2 valuation (Section 11.5) with $\sigma = 0.30$ instead of 0.40. Give $A$, $B$, $d_1$, $d_2$, the call value, the program value, and the percentage of $S$.
5. **(Computation)** A project worth $S = 60$ today can be shut down in one year for a salvage value of 50. With $r = 4\%$ and $\sigma = 0.35$, value the abandonment option as a put by first computing the call with the same strike.
6. **(Concept)** In the Black-Scholes mapping, why is $S$ the DCF value at the project's discount rate while $X$ is discounted at the risk-free rate? Use the Oz Toys numbers to show how much the choice matters for the static NPV of phase 2.
7. **(Computation)** Hold $S = 255.8$, $X = 382$, $r = 5.5\%$ and $\sigma = 0.40$ fixed and compute the Oz Toys call for $T = 1, 2, 3, 5$. Why would it be wrong to conclude that the firm should always wait longer?
8. **(Proof)** Show that, as $B \to 0$, the value of the call divided by $S$ tends to $1 - 1/A$ if $A > 1$ and to $0$ if $A < 1$, and that as $B \to \infty$ it tends to 1.
9. **(Proof)** In the one-period binomial model with up price $S_u$, down price $S_d$, option payoffs $C_u$ and $C_d$, show that the replicating-portfolio value equals $[qC_u + (1-q)C_d]/(1+r)$ with $q = [(1+r)S_0 - S_d]/(S_u - S_d)$. Check it on the example of Section 11.2.
10. **(Computation)** A stock starts at 40 and moves by a factor 1.25 or 0.8 each period, with $r = 5\%$ per period. Value a two-period call with strike 40, and give the number of shares in the replicating portfolio at the first node.
11. **(Application)** A project is worth $S = 120$ million. Management can sell its equipment in two years for \$100 million. Volatility is 30% per year, $r = 4\%$. Value the abandonment option, and explain why it is far smaller than the \$100 million salvage value.
12. **(Application)** A patent will give profits whose present value is $S = 30$ million if the product is launched, at a launch cost of $X = 40$ million, and may be launched at any time in the next 4 years. With $r = 4\%$ and $\sigma = 0.35$, give the static NPV, then value the patent as a European call. In which direction does the European simplification err, and what does the lecture's warning about timing options say about the answer?
13. **(Concept)** For each simplification, say whether it tends to give an upper or a lower bound on the project's value, and why: (a) valuing an American-type timing option as a European option; (b) ignoring the option to abandon; (c) ignoring that rivals may enter the market while you wait.
14. **(Computation)** Find the volatility at which the Oz Toys expansion program has exactly zero value (that is, $V_2 = 3.7$). Interpret the answer.
15. **(Application)** An oil company owns (i) producing wells, (ii) undeveloped acreage it may drill within three years, (iii) the right to idle a field when prices fall, and (iv) a pipeline contract that binds it to ship a fixed volume. Classify each item as assets-in-place or as a type of option, name the financial analogue, and say which source of uncertainty drives each.
16. **(Application)** Another hypothetical property: undeveloped reserves with $S = 200$ million, development cost $X = 230$ million, deferrable $T = 3$ years, $r = 3\%$, $\sigma = 0.25$. Compute the static NPV and the call value. If a seller asks \$15 million for the lease, is it worth buying?
17. **(Proof)** Prove put-call parity for European options on an asset that pays no cash before expiry, $C + \mathrm{PV}(X) = P + S$, and use it with the call value of Exercise 5 to confirm the put.

### Solutions

> **Solution 1**
>
> (a) No option: nothing will be learned that could change the decision, and everything is fixed by contract. (b) Staged investment and a growth option: the second stage is a call on the value created by the first; each stage is a compound option. (c) An abandonment option (a put): the cancellation right lets the retailer walk away for a known fee if the store does badly. (d) A timing option (an American call): news about rents and costs may arrive, and the owner may choose any date or never.

> **Solution 2**
>
> Payoffs: $60 - 55 = 5$ and 0. Solve $60N - B = 5$ and $40N - B = 0$. Subtracting, $20N = 5$, so $N = 0.25$; then $B = 0.25 \cdot 40 = 10$.
>
> Value: $N S_0 - B/(1+r) = 12.5 - 10/1.05 = 12.5 - 9.5238 = 2.9762$.
>
> Risk-neutral check: $q = (1.05 \cdot 50 - 40)/20 = 0.625$, and $(0.625 \cdot 5 + 0.375 \cdot 0)/1.05 = 3.125/1.05 = 2.9762$. ✓

> **Solution 3**
>
> Expected price $= 0.7 \cdot 60 + 0.3 \cdot 40 = 54$, an expected return of 8%. CAPM: $8\% = 5\% + \beta \cdot 6\%$ gives $\beta = 0.5$.
>
> The replicating portfolio holds stock worth $12.5$ and a bond worth $-9.5238$, for a total of $2.9762$. Weight on stock $= 12.5/2.9762 = 4.2$, so $\beta_{\text{option}} = 4.2 \cdot 0.5 = 2.1$ and the required return is $5\% + 2.1 \cdot 6\% = 17.6\%$.
>
> Expected payoff $= 0.7 \cdot 5 = 3.5$ and $3.5/1.176 = 2.9762$. ✓ Discounting at the stock's own 8% would give $3.5/1.08 = 3.2407$, which overstates the value by about 0.26.

> **Solution 4**
>
> $A = 255.8 \cdot 1.055^3/382 = 0.7863$ as before; $B = 0.30\sqrt{3} = 0.5196$.
>
> $d_1 = \ln(0.7863)/0.5196 + 0.5196/2 = -0.4625 + 0.2598 = -0.2027$ and $d_2 = -0.7223$.
>
> $N(d_1) = 0.4197$, $N(d_2) = 0.2351$, $\mathrm{PV}(X) = 325.3$. Call $= 0.4197 \cdot 255.8 - 0.2351 \cdot 325.3 = 107.36 - 76.48 = 30.9$, which is 12.1% of $S$.
>
> Program value: $-3.7 + 30.9 = 27.2$. Still clearly positive, though 17.6 below the $\sigma = 0.40$ result.

> **Solution 5**
>
> Call with $S = 60$, $X = 50$, $T = 1$, $r = 4\%$, $\sigma = 0.35$: $\mathrm{PV}(X) = 50/1.04 = 48.077$. $d_1 = \ln(60/48.077)/0.35 + 0.175 = 0.6328 + 0.175 = 0.8080$, $d_2 = 0.4580$. $N(d_1) = 0.7905$ and $N(d_2) = 0.6765$, so $C = 0.7905 \cdot 60 - 0.6765 \cdot 48.077 = 14.90$.
>
> Put: $P = C - S + \mathrm{PV}(X) = 14.90 - 60 + 48.08 = 2.98$.
>
> The option is out of the money (the project is worth more than the salvage), but it still has a value of about 3, the price of the insurance against a collapse.

> **Solution 6**
>
> $S$ is the value of an uncertain stream of cash flows, so its discount rate must reflect its risk (12% for Oz Toys). $X$ is an amount the firm chooses to pay on a known date: if it decides to invest, the payment is certain, so its present value is found at the risk-free rate. In the replication argument of Section 11.2, $X$ is the bond (the borrowing in the replicating portfolio), which earns the risk-free rate.
>
> With the Oz Toys numbers, $382/1.12^3 = 271.9$ against $382/1.055^3 = 325.3$. The phase-2 NPV is $255.8 - 271.9 = -16.1$ in the first case and $255.8 - 325.3 = -69.5$ in the second, a difference of 53.4. So the usual DCF understates the cost of a committed investment, and the project looks less bad than it is when forced; but the option value is then the thing that rescues it.

> **Solution 7**
>
> The values are 12.79 ($T = 1$), 31.49 ($T = 2$), 48.45 ($T = 3$) and 77.36 ($T = 5$), all rising with $T$ (each step uses $A = S(1+r)^T/X$ and $B = 0.4\sqrt{T}$; for example at $T = 1$, $A = 255.8 \cdot 1.055/382 = 0.7065$ and $B = 0.4$).
>
> It does not follow that the firm should always wait. The calculation keeps $S$ fixed, which means it assumes that waiting costs nothing. In reality delay means giving up the cash flows of the project in the meantime, and may let rivals in. The lecture lists "ignoring some adverse effects of waiting" as a source of upper bounds for exactly this reason. The longer-$T$ numbers are valid only if phase 2's value really would not erode.

> **Solution 8**
>
> We use $\text{Call}/S = N(d_1) - N(d_2)/A$ with $d_1 = \ln A/B + B/2$ and $d_2 = \ln A/B - B/2$.
>
> As $B \to 0$ with $A > 1$: $\ln A > 0$, so $\ln A/B \to +\infty$ while $B/2 \to 0$; both $d_1$ and $d_2$ tend to $+\infty$, both $N$'s tend to 1, and the ratio tends to $1 - 1/A$. Multiplying by $S$ gives $S - S/A = S - \mathrm{PV}(X)$, the plain NPV. With $A < 1$: $\ln A < 0$, both $d$'s tend to $-\infty$, both $N$'s tend to 0, and the value tends to 0.
>
> As $B \to \infty$: $\ln A/B \to 0$ and $B/2 \to \infty$, so $d_1 \to +\infty$ and $d_2 = \ln A/B - B/2 \to -\infty$. Then $N(d_1) \to 1$, $N(d_2) \to 0$ and the ratio tends to 1.
>
> Numerical check with $A = 1.05$: at $B = 0.01$, $d_1 = 4.879 + 0.005 = 4.884$ and $d_2 = 4.874$, giving a ratio of $1 - 1/1.05 = 0.0476$ to four digits.

> **Solution 9**
>
> From the replication equations $N S_u - B = C_u$ and $N S_d - B = C_d$ we get $N = (C_u - C_d)/(S_u - S_d)$ and $B = N S_d - C_d$. The value is
>
> $C_0 = N S_0 - (N S_d - C_d)/(1+r) = \{N\,[(1+r)S_0 - S_d] + C_d\}/(1+r)$.
>
> Substituting $N$ and using $q = [(1+r)S_0 - S_d]/(S_u - S_d)$ turns the first term into $q\,(C_u - C_d)$. Hence $C_0 = [q(C_u - C_d) + C_d]/(1+r) = [qC_u + (1-q)C_d]/(1+r)$.
>
> Check: $q = (104 - 80)/40 = 0.6$, so $C_0 = (0.6 \cdot 10 + 0.4 \cdot 0)/1.04 = 5.77$, as in Section 11.2. ✓

> **Solution 10**
>
> Prices: 40, then 50 or 32, then 62.5, 40 or 25.6. Payoffs: $62.5 - 40 = 22.5$, 0, 0.
>
> $q = (1.05 - 0.8)/(1.25 - 0.8) = 0.25/0.45 = 0.5556$.
>
> Up node (price 50): $(0.5556 \cdot 22.5 + 0.4444 \cdot 0)/1.05 = 11.905$. Down node: 0.
>
> Root: $0.5556 \cdot 11.905/1.05 = 6.299$.
>
> Shares at the root: $N = (C_u - C_d)/(S_u - S_d) = (11.905 - 0)/(50 - 32) = 0.661$.

> **Solution 11**
>
> $\mathrm{PV}(X) = 100/1.04^2 = 92.456$. The call with strike 100: $d_1 = \ln(120/92.456)/(0.3\sqrt{2}) + 0.2121 = 0.6146 + 0.2121 = 0.8268$ and $d_2 = 0.4025$; $N(d_1) = 0.7958$, $N(d_2) = 0.6563$; $C = 0.7958 \cdot 120 - 0.6563 \cdot 92.456 = 34.82$.
>
> Put: $P = 34.82 - 120 + 92.46 = 7.27$ million.
>
> The salvage value of 100 is far below the project's value of 120, so abandonment pays only in states where the value falls by more than about 17%. The put is the expected, probability-weighted gain from those states, which is why it is a small fraction of the 100.

> **Solution 12**
>
> Static NPV: $30 - 40/1.04^4 = 30 - 34.19 = -4.19$ million. The patent looks worthless if the launch must be committed today.
>
> As a call: $\mathrm{PV}(X) = 34.19$, $d_1 = \ln(30/34.19)/(0.35\cdot 2) + 0.35 = -0.1869 + 0.35 = 0.1631$ and $d_2 = -0.5369$. $N(d_1) = 0.5648$, $N(d_2) = 0.2957$. $C = 0.5648 \cdot 30 - 0.2957 \cdot 34.19 = 6.83$ million.
>
> The European simplification forces a launch date at year 4 or never, so in principle the American right to launch earlier can only add value and 6.83 is a lower bound in that respect. But in this calculation $S$ pays nothing while we wait, and for such a call early exercise is never better, so the American value would be the same 6.83 here; the American right matters only if waiting costs something, which leads to the next point. The lecture warns that only timing problems where relevant news is likely to arrive have option value, and that waiting has costs (profits lost, competitors). Here the calculation holds $S$ fixed and ignores both, which pushes the other way (an upper-bound effect). The 6.83 is therefore an estimate and not a bound.

> **Solution 13**
>
> (a) A European option can only be exercised at the end, while the American one can be exercised at any time, so the European option is worth at most as much: a lower bound (the project dominates the simplified model). The bound is strict only when waiting has a cost (lost cash flows); for a payout-free asset the two values coincide. (b) Ignoring the abandonment option removes a non-negative amount of value: a lower bound. (c) Ignoring that rivals may enter while you wait means the model assumes that waiting is free; the true project is worth less than the model says: an upper bound.

> **Solution 14**
>
> We need $V_2(\sigma) = 3.7$, since $V_1 = -3.7$. At $\sigma = 0.10$: $V_2 = 1.88$. At $\sigma = 0.12$: 3.66. At $\sigma = 0.13$: 4.73. Between 0.12 and 0.13, linear interpolation gives $0.12 + 0.01 \cdot (3.70 - 3.66)/(4.73 - 3.66) = 0.1204$. A numerical root-finder gives 0.1204.
>
> Interpretation: if the volatility of phase 2's value is above about 12% per year, the option content more than offsets the \$3.7 million loss on phase 1, and the program is worth doing. Since a 20 to 30% volatility is "not remarkably high" for a single project, the conclusion is robust.

> **Solution 15**
>
> (i) Producing wells: assets-in-place, valued by DCF; the main uncertainty is the oil and gas price and the production profile. (ii) Undeveloped acreage: a growth option, a call (possibly with timing); $S$ is the value of the developed reserves, $X$ the drilling and development cost, $T$ the three years, driven by oil-price volatility. (iii) The right to idle a field: an option to contract scale or temporarily halt, similar to a put on the operating value, with the avoided operating cost as strike; driven by prices relative to operating cost. (iv) The pipeline contract: a fixed commitment, a liability that must be paid whatever happens and so part of the assets-in-place (a negative item); it has no option content and may even reduce the value of (iii), since the firm cannot idle volumes it must ship.

> **Solution 16**
>
> Static NPV: $200 - 230/1.03^3 = 200 - 210.48 = -10.48$ million.
>
> Call: $\mathrm{PV}(X) = 210.48$, $B = 0.25\sqrt{3} = 0.4330$, $d_1 = \ln(200/210.48)/0.4330 + 0.2165 = -0.1180 + 0.2165 = 0.0985$ and $d_2 = -0.3345$. $N(d_1) = 0.5392$ and $N(d_2) = 0.3690$. $C = 0.5392 \cdot 200 - 0.3690 \cdot 210.48 = 30.18$ million.
>
> At an asking price of 15, the lease is worth buying: it costs 15 and is worth about 30.2, a net gain of about 15.2. It would be a mistake to value it at $-10.48$, and also a mistake to take 30.2 as precise: at a volatility of 0.10 the same call is worth only 9.5, below the price. The break-even volatility, found numerically as in Exercise 14, is 0.14: the purchase pays only if you believe the volatility of the reserves' value exceeds about 14% per year.

> **Solution 17**
>
> Compare two portfolios today: (1) a European call plus cash of $\mathrm{PV}(X)$ invested at the risk-free rate; (2) a European put plus one unit of the asset. At expiry, portfolio 1 is worth $\max(S_T - X, 0) + X = \max(S_T, X)$. Portfolio 2 is worth $\max(X - S_T, 0) + S_T = \max(X, S_T)$. If $S_T \ge X$ both equal $S_T$; if $S_T < X$ both equal $X$. They have equal payoffs in every state, so equal values today (otherwise arbitrage), which gives $C + \mathrm{PV}(X) = P + S$. We assumed the asset pays nothing before expiry and that the options cannot be exercised early.
>
> Using Exercise 5: $14.90 + 48.08 = 62.98$ and $P + 60$ gives $P = 2.98$. ✓

## 11.11 Summary

Static DCF forces a firm to commit today to decisions that it would, in fact, take later and only if the news were good. It therefore gives a lower bound on a project's value. The real options approach prices the flexibility. The idea is borrowed from financial options: replicate the payoff with a stock and a bond, and value the option as the cost of the replicating portfolio. An option is a levered position, riskier than the asset it is written on, which is why discounting expected payoffs at the project's rate fails, and why Black-Scholes is used instead.

In practice you (1) identify the news, the decision it can change, and whether the option is a call or a put; (2) value the project without the option as a benchmark; (3) map the option onto the five inputs; (4) estimate volatility by informed guess, data or simulation; (5) compute and then test how the answer depends on assumptions.

- A real option exists only if news may arrive and may change a decision.
- Growth, timing and staged options are calls; abandonment is a put; scale and switching options combine the two.
- Black-Scholes in project form: call value over $S$ equals $N(d_1) - N(d_2)/A$, with $A = S(1+r)^T/X$ and $B = \sigma\sqrt{T}$.
- Discount $S$ at the project's risk-adjusted rate and $X$ at the risk-free rate.
- Oz Toys: a program with DCF value $-19.8$ million was worth about $+44.8$ million once the right not to expand was priced (volatility 40%), and it stays positive for any volatility above about 12%.
- Simplified models give bounds only if you can say which way they err; always run sensitivity analysis.
- For MW Petroleum, assets-in-place plus embedded options is the structure; the course's questions ask for each option's $S$, $X$, $r$, $T$ and $\sigma$.

## Sources

- MIT OpenCourseWare, 15.402 Finance Theory II, Spring 2003 (Dirk Jenter; Katharina Lewellen), https://ocw.mit.edu/courses/15-402-finance-theory-ii-spring-2003/
- Lecture 19a, Real Options (lecture notes slides): taxonomy of real options, the Oz Toys expansion program, the Black-Scholes mapping and table, the volatility discussion, simplification and interpretation.
- Lecture 19b, Real Options (full slides): review of option pricing by replication, the failure of DCF for options, the Handheld PC example, the comparison of decision trees, binomial pricing and Black-Scholes, checking the model.
- Case 10 assignment sheet: MW Petroleum (the four questions on identifying and valuing embedded options). The case text is not among the retained materials.
- Lecture 24 wrap-up slides (supplementary): summary of embedded options and their valuation.
- Author-created material beyond the course: the Ridgeline Oil property, Exercises 2, 3, 10 to 12, 16, and the put-call parity proof; all numbers in them are invented for teaching. Exercises 4, 7 and 14 are variations on the lecture's Oz Toys data.
