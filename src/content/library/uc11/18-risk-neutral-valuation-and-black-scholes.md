## 18.1 What is an option worth before anyone knows the outcome?

A stock trades today at \$100. A bank offers you a contract: in six months you may, if you wish, buy one share from the bank at \$105. If the share then trades at \$120 you will use the right and gain \$15; if it trades at \$90 you will let the contract lapse and gain nothing. This contract is a **European call option**. What should you pay for it today?

The first answer most people give is "the expected gain, discounted". That answer needs a probability for every possible future price, and nobody agrees on those probabilities. An optimist and a pessimist would then quote different prices, and the option would have no well-defined value. Before 1973, as Vasily Strela reminds the class in Lecture 21 of MIT 18.642, it was not clear to market participants that an option had any other kind of price.

The surprise of this chapter is that it does. Given today's stock price and a model of how the stock can move, the option's price is *determined*, and it does not depend on anyone's beliefs about where the stock is likely to go. Strela's slide puts the three claims plainly: there is no uncertainty about the price of a derivative once the stock price and the dynamics are given; the price is defined by the price of the stock "and not by the risk preferences of the market participants"; and the mathematics gives both the price and its risks. The idea that makes this possible is **replication**: if a portfolio of the stock and a bank account produces exactly the same payoff as the option, the option must cost what the portfolio costs. Probabilities appear only afterwards, as a convenient *bookkeeping device*, the **risk-neutral measure**.

Here is the route. We start with the discounting that every price in the chapter uses: the yield curve, and the discount factors bootstrapped from it (Section 18.2). A two-horse race shows the replication idea with no mathematics at all (Section 18.3). Forward contracts and a one-step binomial tree turn it into formulas and produce risk-neutral probabilities (Sections 18.4 and 18.5). In continuous time the stock follows a geometric Brownian motion, Itô's formula lets us differentiate functions of it, and the same replication argument gives the **Black–Scholes equation** (Sections 18.6 to 18.8). Final and boundary conditions, a change of variables to the heat equation, and the risk-neutral expectation give the **Black–Scholes formula** (Sections 18.9 and 18.10). The remaining sections show what the formula is good for: hedging, put–call parity in real market data, digital options, and the numerical methods needed once the formula runs out.

We will answer the opening question exactly in Worked example 18.8. If the stock's volatility is 25% a year and the interest rate is 4%, the call is worth \$5.78. That figure will not depend on whether the stock's expected return is 4%, 12% or anything else.

## 18.2 Yield curves and discount factors

### One rate is a simplification

Every price in this chapter is a discounted amount, so we must first be clear about discounting. A dollar paid at a future time $t$ is worth less than a dollar today, because a dollar today can be lent out and earn interest. The **discount factor** $Z(t)$ is the price today of a riskless promise to pay one unit of currency at time $t$ (the notation of Chapter 7; Chapter 1 wrote $d(t)$). It satisfies $Z(0) = 1$, and with positive interest rates it decreases as $t$ grows.

Option pricing models usually assume one constant, continuously compounded rate $r$, so that $Z(t) = e^{-rt}$. The lecture opens with a reminder that this is a simplification. Its second slide, using US Treasury data, overlays the **yield curve** (the yield of government bonds plotted against their maturity) on several dates, from September 1992 to 15 November 2024, with maturities from 0 to 30 years. The slide's first bullet is the fact that matters here: bonds of different maturities may have different yields. This dependence of yield on maturity is the **term structure** of interest rates. The slide's second bullet is the remedy: discount factors for all times can be **bootstrapped** from the yield curve.

Strela compares the curve at the start of the semester with the curve at the date of the lecture. He notes that the Fed had moved rates by 75 basis points in between, and that the curve's shift was close to that at some maturities and nearer 50 basis points at others. He then compares the shapes with earlier dates. In his words this is "non-scientific prediction"; a proper analysis would use the principal component methods of Chapter 8. The point for us is the bullet itself: there is no single interest rate, but there is a single *function* $Z(t)$, and it can be extracted from bond prices.

### Continuous compounding

With continuous compounding at rate $z$, an amount $A$ invested now grows to $Ae^{zt}$ at time $t$. So the discount factor for a rate $z$ held for $t$ years is $e^{-zt}$. For each maturity $t$ we define the **continuously compounded zero rate** $z(t)$ by

$$
Z(t) = e^{-z(t)\,t}, \qquad\text{equivalently}\qquad z(t) = -\frac{\ln Z(t)}{t}.
$$

The zero rate is the single constant rate that, applied from today to $t$, reproduces the market's discount factor for $t$. The curve $t \mapsto z(t)$ is the *zero curve*. The constant-rate assumption of the Black–Scholes model says that this curve is flat, $z(t) = r$ for every $t$.

Two discount factors also define a rate *between* two future dates. Suppose that today you agree to invest one unit at time $t_1$ and receive $e^{f(t_2 - t_1)}$ at time $t_2$. The agreement costs nothing to enter, so at the fair rate $f$ its two cash flows have equal present values: $Z(t_1) = Z(t_2)\,e^{f(t_2 - t_1)}$. Solving,

$$
f(t_1, t_2) = \frac{\ln Z(t_1) - \ln Z(t_2)}{t_2 - t_1}.
$$

This is the continuously compounded **forward rate** for the period from $t_1$ to $t_2$. It is the same replication argument as Chapter 7's forward-rate formula, written with continuous compounding.

### Bootstrapping

Suppose the market quotes prices of coupon bonds, each paying annual coupons and 100 at maturity, with maturities 1, 2, 3 years. A bond paying coupon $c$ for $n$ years is a bundle of fixed payments, so its price must be the sum of those payments, each multiplied by the discount factor of its own date (otherwise buying the bond and selling its pieces, or the reverse, would be an arbitrage). For maturities 1, 2 and 3:

$$
\begin{aligned}
P_1 &= (100 + c_1)\,Z_1,\\
P_2 &= c_2\,Z_1 + (100 + c_2)\,Z_2,\\
P_3 &= c_3\,Z_1 + c_3\,Z_2 + (100 + c_3)\,Z_3,
\end{aligned}
$$

where $Z_k = Z(k)$. The system is *triangular*: the first equation contains only $Z_1$, the second only $Z_1$ and $Z_2$, and so on. Solve it from the top:

$$
Z_1 = \frac{P_1}{100 + c_1}, \qquad Z_n = \frac{P_n - c_n\sum_{k<n} Z_k}{100 + c_n}.
$$

Each step uses only discount factors already found. That is all "bootstrapping" means: you pull yourself up one maturity at a time.

> **Worked example 18.1: bootstrapping a three-year curve**
>
> Three bonds with face value 100 and annual coupons are quoted: 1 year, coupon 3, price 99.03; 2 years, coupon 4, price 99.62; 3 years, coupon 5, price 100.95.
>
> *Year 1.* $Z_1 = 99.03/103 = 0.961456$.
>
> *Year 2.* The 2-year bond pays 4 in one year and 104 in two years: $99.62 = 4(0.961456) + 104\,Z_2$. So $Z_2 = (99.62 - 3.845825)/104 = 95.774175/104 = 0.920906$.
>
> *Year 3.* $100.95 = 5(0.961456 + 0.920906) + 105\,Z_3 = 9.411809 + 105\,Z_3$, so $Z_3 = 91.538191/105 = 0.871792$.
>
> *Zero rates.* $z(1) = -\ln(0.961456) = 3.931\%$, $z(2) = -\tfrac12\ln(0.920906) = 4.120\%$, $z(3) = -\tfrac13\ln(0.871792) = 4.573\%$. The curve slopes upwards.
>
> *Forward rates.* $f(1, 2) = \ln(0.961456/0.920906) = 4.309\%$ and $f(2, 3) = \ln(0.920906/0.871792) = 5.481\%$. The forwards sit above the zero rates because the zero rate to year $n$ is an average of the one-year forwards up to year $n$, and here the curve rises, so each new forward must lie above the average of the earlier ones. The averaging identity: indeed $3(4.573\%) = 3.931\% + 4.309\% + 5.481\%$ (up to rounding), since $-\ln Z_3 = -\ln Z_1 + \ln(Z_1/Z_2) + \ln(Z_2/Z_3)$.
>
> *Using the curve.* Any other bond with annual payments up to year 3 is now priced. A 3-year bond with coupon 4.5 is worth $4.5(0.961456) + 4.5(0.920906) + 104.5(0.871792) = 99.5729$.

<!-- visual:f18-1 -->

The figure shows the result of Worked example 18.1. The bars are the discount factors $Z_1, Z_2, Z_3$, falling with maturity. The two lines are the zero rates and the forward rates: the zero curve rises gently, and the forward rates lie above it. Notice that a flat line at a single $r$ would misprice at least two of the three bonds. That is the content of the lecture's slide.

> **Warning: what the constant rate hides**
>
> From Section 18.4 onwards we follow the lecture and assume a constant rate $r$, so that $Z(t) = e^{-rt}$. For a European option with a single maturity $T$ this costs nothing: the option needs only one discount factor $Z(T)$, and one can simply set $r = z(T)$, the zero rate to the option's maturity. Products with cash flows at many dates need the whole curve. Interest-rate options need a model in which the curve itself moves, which is a different subject.

## 18.3 The bookie's lesson

The lecture's first example has no stocks in it. A bookmaker (a *bookie*) takes bets on a race between two horses, keeps a small commission, and must set the odds. Odds of "$a$ to 1" on a horse mean that a winning bettor receives $a$ dollars for each dollar staked, in addition to getting the stake back. The bookie pays the winners out of the money staked by the losers.

Strela's version: the bookie knows that one horse has a 20% chance and the other an 80% chance; the public has staked \$10,000 on the first horse and \$50,000 on the second. Setting the odds at 4 to 1 for the first horse, the odds that match the true probabilities, gives an expected profit of zero but a real risk: the bookie gains \$10,000 if the long shot wins and loses \$2,500 if the favourite wins. Setting the odds at 5 to 1, the ratio of the money staked, the bookie breaks even in *both* outcomes. Here is the same calculation with our own numbers.

> **Worked example 18.2: two ways to set the odds**
>
> The bookie believes horse 1 wins with probability 0.25 and horse 2 with probability 0.75. The public stakes \$12,000 on horse 1 and \$48,000 on horse 2.
>
> *Odds from the probabilities.* Fair odds on horse 1 are $(1 - 0.25)/0.25 = 3$ to 1, and on horse 2 they are 1 to 3 (a winner receives one third of the stake). If horse 1 wins, the bookie collects the \$48,000 staked on horse 2 and pays $3 \times 12{,}000 = 36{,}000$: profit $+12{,}000$. If horse 2 wins, the bookie collects \$12,000 and pays $48{,}000/3 = 16{,}000$: profit $-4{,}000$. The expected profit is $0.25(12{,}000) + 0.75(-4{,}000) = 0$, but in any single race the bookie either gains \$12,000 or loses \$4,000.
>
> *Odds from the money.* Set the odds at $48{,}000/12{,}000 = 4$ to 1 on horse 1 and 1 to 4 on horse 2. If horse 1 wins, the bookie collects \$48,000 and pays $4 \times 12{,}000 = 48{,}000$: profit 0. If horse 2 wins, the bookie collects \$12,000 and pays $48{,}000/4 = 12{,}000$: profit 0. The bookie keeps the commission whatever happens.
>
> *The implied probabilities.* Odds of 4 to 1 correspond to the probability $1/(1 + 4) = 0.2$ for horse 1 and $0.8$ for horse 2. These are not the bookie's beliefs. They are the probabilities *implied by the market* (here, by the amounts staked), and they are the ones that remove all risk.

The lesson is the one Strela draws: by setting the odds from what the market has done rather than from what he believes, the bookie has hedged himself and eliminated every uncertainty. His own forecasts became irrelevant. Option pricing works the same way. The price will be set from what the market allows us to *trade*, and the probabilities we use to compute it will be the ones implied by market prices, not by anybody's forecast.

> **Where the analogy breaks**
>
> The bookie removes risk by choosing the payout ratio after seeing the bets. An option dealer cannot choose the stock's moves; she removes risk by *trading the stock* alongside the option. And the bookie's implied probabilities come from the amounts staked, whereas the option's implied probabilities will come from the stock price and the interest rate. What carries over is the structure: a price that leaves no risk exists, it is unique, and it can be written as an expectation under probabilities that are not anyone's beliefs.

## 18.4 Forward contracts and the replication principle

### Derivatives and their payoffs

A **derivative** is a contract whose payoff is a function of the price of another asset, the **underlying**. The lecture works with three. In each, $S_T$ is the stock price at the maturity date $T$ and $K$ is a fixed number in the contract, the **strike**.

- A **forward contract** obliges its holder to buy the stock at time $T$ for $K$. Its payoff at $T$ is $S_T - K$, which may be negative.
- A **European call option** gives the right, not the obligation, to buy at $K$ at time $T$. Its payoff is $\max(S_T - K, 0)$, the "hockey stick" of Chapter 4.
- A **European put option** gives the right to sell at $K$ at time $T$. Its payoff is $\max(K - S_T, 0)$. Strela describes it as insurance against the stock falling below the strike.

The slides plot each payoff together with the contract's value today as a function of today's stock price, for $S(t) = 80$ and $T = 2$ years. The forward slide uses the strike $K = 88.41$; the option slides use $K = 80$. The aim of the lecture, and of this chapter, is to derive the curves of today's values from the payoffs.

A forward's strike is chosen so that entering the contract costs nothing today. What is that strike?

### The naive answer

Consider one short step of time $dt$, in which the stock moves from $S_0$ either to $S_1$ or to $S_2$. Suppose the "real-world" probability of $S_1$ is $p$. The naive approach sets the forward's value to its expected payoff and asks for that to be zero:

$$
p(S_1 - K) + (1 - p)(S_2 - K) = pS_1 + (1 - p)S_2 - K = 0 \quad\Longrightarrow\quad K_0 = pS_1 + (1 - p)S_2 .
$$

With $p = \tfrac12$ the strike would be the midpoint $(S_1 + S_2)/2$. The trouble is that $p$ is unknown, and different people would set different strikes. As Strela says, this is "not a good way to approach it".

### The replicating strategy

Here is a strategy available to anyone. At time 0:

1. Borrow $S_0$ dollars at the riskless continuously compounded rate $r$ and buy one share.
2. *Sell* a forward contract with strike $K$ (at zero cost): you are on the short side, obliged to deliver one share at time $dt$ and receive $K$ for it.

At time $dt$, deliver the share in exchange for $K$, and repay the loan, which has grown to $S_0e^{r\,dt}$. Your net cash at $dt$ is $K - S_0e^{r\,dt}$, *in every state of the world*. You paid nothing at time 0.

- If $K > S_0e^{r\,dt}$, you have made a riskless profit from nothing: an arbitrage.
- If $K < S_0e^{r\,dt}$, the reverse strategy (short the share, lend the proceeds, *buy* a forward at $K$ to take delivery of a share and close the short) leaves net cash $S_0e^{r\,dt} - K > 0$ in every state: an arbitrage for whoever takes the long side.

In a market with no arbitrage neither can happen, so

$$
K_0 = S_0e^{r\,dt}.
$$

The probability $p$ has disappeared. So have $S_1$ and $S_2$: the forward strike does not depend on the model of the stock's moves at all. The same argument over any horizon $T$ gives the **forward price** $F_0 = S_0e^{rT}$.

The lecture's slide states the moral in a form worth memorising: the current price of a derivative claim is determined by the current price of a portfolio that exactly replicates the payoff of the derivative at maturity. This is the **replication principle**. It is the law of one price of Chapter 3 applied over time.

> **Worked example 18.3: forward price and the value of an existing forward**
>
> *The lecture's numbers.* The slide's forward has $S(t) = 80$, $K = 88.41$ and $T = 2$ years. The slide does not print the interest rate, but the numbers are consistent with a zero-cost forward at $r = 5\%$: $80e^{0.05 \times 2} = 80e^{0.1} = 88.4137$. (Solving $80e^{2r} = 88.41$ gives $r = 4.998\%$.)
>
> *A new contract.* A share trades at 50, and $r = 4\%$. The six-month forward price is $F_0 = 50e^{0.04 \times 0.5} = 50e^{0.02} = 51.0101$.
>
> *Three months later.* The share now trades at 53, and the old contract (strike 51.0101, three months left) is no longer worth zero. Its holder will receive $S_T - K$ at $T$. The share replicates $S_T$, and a zero-coupon deposit of $Ke^{-r(T - t)}$ replicates $K$, so the contract is worth $f_t = S_t - Ke^{-r(T - t)} = 53 - 51.0101\,e^{-0.04 \times 0.25} = 53 - 50.5025 = 2.4975$.
>
> A fresh three-month forward would have strike $53e^{0.01} = 53.5327$. The old contract lets its holder buy at 51.0101 instead, and the present value of the difference is $(53.5327 - 51.0101)e^{-0.01} = 2.4975$, the same number.

The formula $f_t = S_t - Ke^{-r(T - t)}$ is the curve labelled $F(t, S)$ on the lecture's forward slide: a straight line of slope 1, crossing zero at $S = Ke^{-r(T - t)}$. With the slide's numbers it crosses zero at $88.41e^{-0.1} = 79.997$, essentially at today's price 80, as it must for a contract that cost nothing to enter.

### Risk-neutral probability, first sighting

Now run the naive formula backwards. Is there a probability $p_{rn}$ that *would* have given the correct strike? We need $p_{rn}S_1 + (1 - p_{rn})S_2 = S_0e^{r\,dt}$, so

$$
p_{rn} = \frac{S_0e^{r\,dt} - S_2}{S_1 - S_2}.
$$

Under this probability the expected future stock price is $S_0e^{r\,dt}$: the stock is expected to grow exactly like money in the bank. In the transcript Strela calls it the risk-neutral probability, and he stresses that it is found from the condition that today's stock price is the (discounted) expected value of its future price. The next section shows that the same probability prices *every* claim.

## 18.5 The one-step binomial tree

### The economy

The lecture's next slide sets up the smallest economy in which an option is interesting. It contains three things: a stock $S$, a riskless money-market account $B$ that grows at the continuously compounded rate $r$, and a derivative claim $f$. Over one step of length $dt$ only two outcomes are possible:

$$
\begin{aligned}
&\text{state 1 (probability } p\text{):} && S_0 \to S_1, && B \to Be^{r\,dt}, && f_0 \to f_1,\\
&\text{state 2 (probability } 1 - p\text{):} && S_0 \to S_2, && B \to Be^{r\,dt}, && f_0 \to f_2 .
\end{aligned}
$$

We take $S_1 > S_2$. The payoffs $f_1$ and $f_2$ are known (they are the contract's terms); the price $f_0$ is what we want.

### Replication

Form a portfolio of $a$ shares and an amount $B$ in the money-market account. We want it to be worth exactly $f_1$ in state 1 and $f_2$ in state 2:

$$
\begin{aligned}
f_1 &= aS_1 + Be^{r\,dt},\\
f_2 &= aS_2 + Be^{r\,dt}.
\end{aligned}
$$

This is two linear equations in the two unknowns $a$ and $B$. Subtract the second from the first; the cash terms cancel because cash grows by the same factor in both states:

$$
f_1 - f_2 = a(S_1 - S_2) \quad\Longrightarrow\quad a = \frac{f_1 - f_2}{S_1 - S_2}.
$$

Then $Be^{r\,dt} = f_1 - aS_1$. Put both terms over the common denominator $S_1 - S_2$:

$$
f_1 - \frac{(f_1 - f_2)S_1}{S_1 - S_2} = \frac{f_1S_1 - f_1S_2 - f_1S_1 + f_2S_1}{S_1 - S_2} = \frac{f_2S_1 - f_1S_2}{S_1 - S_2},
\qquad\text{so}\qquad
B = e^{-r\,dt}\,\frac{f_2S_1 - f_1S_2}{S_1 - S_2}.
$$

These are the slide's formulas. The portfolio pays exactly what the claim pays in every state, so by the replication principle the claim costs what the portfolio costs, $f_0 = aS_0 + B$. Writing it out,

$$
f_0 = e^{-r\,dt}\left(S_0e^{r\,dt}\,\frac{f_1 - f_2}{S_1 - S_2} + \frac{S_1f_2 - S_2f_1}{S_1 - S_2}\right).
$$

The number $a$ has a name of its own. It is the change in the claim's value per unit change in the stock, $(f_1 - f_2)/(S_1 - S_2)$, the discrete version of the **delta** we meet in Section 18.8.

### Rearranging: the risk-neutral probability

Strela's next slide regroups the same expression by $f_1$ and $f_2$ instead of by $S_0$:

$$
f_0 = e^{-r\,dt}\left(f_1\,\frac{S_0e^{r\,dt} - S_2}{S_1 - S_2} + f_2\,\frac{S_1 - S_0e^{r\,dt}}{S_1 - S_2}\right).
$$

(To check the regrouping, collect the coefficient of $f_1$ in the previous display: $S_0e^{r\,dt}/(S_1 - S_2) - S_2/(S_1 - S_2)$, as claimed; similarly for $f_2$.) The two coefficients add up to $(S_1 - S_2)/(S_1 - S_2) = 1$. Call the first one $p_{rn}$:

$$
p_{rn} = \frac{S_0e^{r\,dt} - S_2}{S_1 - S_2}, \qquad f_0 = e^{-r\,dt}\big(p_{rn}f_1 + (1 - p_{rn})f_2\big).
$$

It is the same $p_{rn}$ that gave the forward strike in Section 18.4. Two facts make it deserve the name "probability":

- It is strictly between 0 and 1 when the market has no arbitrage (Theorem 18.1 below).
- Under it the stock grows at the riskless rate: $S_1p_{rn} + S_2(1 - p_{rn}) = e^{r\,dt}S_0$, the slide's "moreover". (Check: $S_2 + p_{rn}(S_1 - S_2) = S_2 + S_0e^{r\,dt} - S_2$.)

So every claim, the stock included, is priced as its expected payoff under $p_{rn}$, discounted at the riskless rate. The real-world probability $p$ appears nowhere. This is **risk-neutral valuation** in its simplest form, and it matches what Chapter 3 found with the notation $q^u$, $q^d$ and simple interest (Lecture 2 of the course).

> **Theorem 18.1 (no arbitrage in the one-step tree)**
>
> Suppose $S_1 > S_2$. The market of stock and money-market account admits no arbitrage if and only if $S_2 < S_0e^{r\,dt} < S_1$, that is, if and only if $0 < p_{rn} < 1$. In that case every claim has the unique arbitrage-free price $f_0 = e^{-r\,dt}\big(p_{rn}f_1 + (1 - p_{rn})f_2\big)$.

**Proof.** *If the condition fails, there is an arbitrage.* Suppose $S_0e^{r\,dt} \le S_2$. Borrow $S_0$ and buy one share. At time $dt$ you hold a share worth $S_1$ or $S_2$ and owe $S_0e^{r\,dt}$. Your net position is $S_1 - S_0e^{r\,dt} > 0$ in state 1 and $S_2 - S_0e^{r\,dt} \ge 0$ in state 2. You paid nothing, never lose and sometimes gain: an arbitrage. If instead $S_0e^{r\,dt} \ge S_1$, the reverse trade (short one share, lend $S_0$) is an arbitrage by the same argument.

*If the condition holds, there is none.* Take any portfolio of $a$ shares and $B$ in cash with zero cost, $aS_0 + B = 0$. Its values at $dt$ are $V_i = aS_i + Be^{r\,dt}$ for $i = 1, 2$. Compute the risk-neutral average:

$$
p_{rn}V_1 + (1 - p_{rn})V_2 = a\big(p_{rn}S_1 + (1 - p_{rn})S_2\big) + Be^{r\,dt} = aS_0e^{r\,dt} + Be^{r\,dt} = e^{r\,dt}(aS_0 + B) = 0 .
$$

Both weights are strictly positive, so a weighted average of $V_1$ and $V_2$ equal to zero forces either both to be zero or one to be negative. A zero-cost portfolio can therefore never be nonnegative in both states and positive in one: there is no arbitrage.

*Uniqueness of the price.* If the claim traded at a price other than $aS_0 + B$, buying the cheaper of claim and replicating portfolio and selling the dearer would lock in the difference today and leave a zero net payoff in both states, an arbitrage. Hence $f_0 = aS_0 + B$, which we showed equals the risk-neutral formula. ∎

> **Worked example 18.4: pricing a call and a put on a one-step tree**
>
> Take $S_0 = 100$, $S_1 = 115$, $S_2 = 90$, $r = 5\%$ and $dt = 0.25$ (three months). The growth factor of cash is $e^{r\,dt} = e^{0.0125} = 1.012578$, and $90 < 101.2578 < 115$, so by Theorem 18.1 there is no arbitrage.
>
> *Call with $K = 100$.* Payoffs $f_1 = 15$, $f_2 = 0$. Shares: $a = (15 - 0)/(115 - 90) = 0.6$. Cash: $B = e^{-0.0125}(0 \cdot 115 - 15 \cdot 90)/25 = -54e^{-0.0125} = -53.3292$. The negative sign means the replicating portfolio *borrows*. Price: $f_0 = 0.6(100) - 53.3292 = 6.6708$.
>
> Check the replication: in state 1 the portfolio is worth $0.6(115) - 54 = 15$; in state 2, $0.6(90) - 54 = 0$. (The debt of 53.3292 has grown to 54.)
>
> *The risk-neutral route.* $p_{rn} = (101.2578 - 90)/25 = 0.450314$. Then $e^{-0.0125}(0.450314 \times 15 + 0.549686 \times 0) = e^{-0.0125}(6.75471) = 6.6708$, the same price with far less work.
>
> *Put with $K = 100$.* Payoffs $f_1 = 0$, $f_2 = 10$. Shares $a = (0 - 10)/25 = -0.4$ (a short position), cash $B = e^{-0.0125}(10 \times 115 - 0)/25 = 46e^{-0.0125} = 45.4286$, price $-0.4(100) + 45.4286 = 5.4286$. Risk-neutral: $e^{-0.0125}(0.549686 \times 10) = 5.4286$.
>
> *Consistency.* A call minus a put with the same strike pays $S - K$, a forward. So $C_0 - P_0$ must equal $S_0 - Ke^{-r\,dt} = 100 - 98.7578 = 1.2422$, and indeed $6.6708 - 5.4286 = 1.2422$.
>
> *Arbitrage at a wrong price.* Suppose the market quotes this call at 7.00. It is too expensive relative to its replicating portfolio, so sell one call at 7.00 and buy the portfolio (0.6 shares, borrowing 53.3292) for 6.6708. You pocket $0.3292$ today, and at $dt$ the portfolio pays exactly what you owe on the call, in both states.
>
> *What $p$ would have said.* An investor who thinks the up-move has probability $p = 0.8$ and prices by discounted expectation would quote $e^{-0.0125}(0.8 \times 15) = 11.8509$. Selling him calls at that price and replicating each for 6.6708 is an arbitrage. His belief may even be correct; it simply does not enter the price.

The last paragraph is the heart of the matter. The real-world probability $p$ determines the *expected return* of the stock and of the option, but not their *prices relative to each other*. Once the stock is priced, the option is too.

<!-- visual:i18-1 -->

Use the interactive tree to test this. The defaults are the numbers of Worked example 18.4. Move the slider for the real-world probability $p$ and watch the naive expected-value price change while the replication price, the shares $a$ and the cash $B$ stay fixed. Then move $S_0e^{r\,dt}$ outside the interval from $S_2$ to $S_1$ (by raising $r$ or lowering $S_1$) and watch $p_{rn}$ leave $(0, 1)$ and the readout switch to an explicit arbitrage.

### The riskless-portfolio point of view

Strela adds a remark that becomes the key to the continuous-time derivation. Instead of saying "$aS + B$ replicates $f$", rearrange it as

$$
B = f - aS .
$$

The left side is cash, so the right side is a *riskless* portfolio: hold the claim and short $a$ shares, and the stock's randomness cancels. In Worked example 18.4, being long one call and short 0.6 shares is worth $15 - 0.6(115) = -54$ in state 1 and $0 - 0.6(90) = -54$ in state 2. A riskless portfolio must grow at the riskless rate, which is exactly the condition that fixed $f_0$. In continuous time we will not be able to list the states, but we will still be able to choose $a$ so that $f - aS$ has no random part, and that will be enough.

## 18.6 From one step to continuous time

### Many steps: backward induction

One step with two outcomes is a caricature of a stock. The way to make it realistic is to chain many short steps. At each node of the resulting *binomial tree* the one-step argument applies unchanged: the claim's value at a node is the discounted risk-neutral average of its values at the two following nodes. Starting from the payoff at maturity and working backwards gives today's price. Along the way the replicating portfolio must be *rebalanced* at each node, because the ratio $a$ changes from node to node.

> **Worked example 18.5: a two-step tree**
>
> Let $S_0 = 100$. In each three-month step ($dt = 0.25$) the stock is multiplied by $u = 1.1$ or by $d = 0.95$, and $r = 4\%$, so cash grows by $e^{0.01} = 1.010050$ per step. Then $p_{rn} = (1.010050 - 0.95)/(1.1 - 0.95) = 0.400334$ at every node. Price a call with strike 100 maturing after two steps.
>
> *Maturity.* The three final prices are $S_{uu} = 121$, $S_{ud} = 104.5$, $S_{dd} = 90.25$, with call payoffs 21, 4.5 and 0.
>
> *One step back.* At the up node ($S = 110$): $C_u = (0.400334 \times 21 + 0.599666 \times 4.5)/1.010050 = 11.105518/1.010050 = 10.9950$. At the down node ($S = 95$): $C_d = (0.400334 \times 4.5)/1.010050 = 1.7836$.
>
> *Today.* $C_0 = (0.400334 \times 10.9950 + 0.599666 \times 1.7836)/1.010050 = 5.4168$.
>
> *The hedge.* Today the replicating portfolio holds $a_0 = (10.9950 - 1.7836)/(110 - 95) = 0.6141$ shares and borrows $5.4168 - 61.4096 = -55.9928$, that is, owes 55.9928. After an up-move it must hold $a_u = (21 - 4.5)/(121 - 104.5) = 1$ share; after a down-move only $a_d = (4.5 - 0)/(104.5 - 90.25) = 0.3158$. The hedge is *dynamic*: buy shares when the stock rises, sell when it falls. Each rebalancing is self-financing (it uses only the money already in the portfolio), which is why the price today covers the whole strategy.

As the steps become shorter and more numerous, with the up and down factors chosen to match a given volatility, the tree prices converge to the Black–Scholes prices of Section 18.10. The lecture's numerical-methods slide lists tree methods among the tools for harder problems and notes that they are equivalent to an explicit finite-difference scheme (Section 18.14). To pass to the limit properly, we need a model for the stock in continuous time.

### Brownian motion, and why its steps are of size $\sqrt{dt}$

The lecture's continuous-time model is driven by a Brownian motion $W$ (Chapter 12 wrote $B$; we follow the lecture and keep $B$ for the bank account). Its increment $dW$ over a short time $dt$ has mean 0 and standard deviation $\sqrt{dt}$; the extracted slide text reads "standard deviation dt", the square-root sign evidently lost in extraction, and the transcript says square root of $dt$ explicitly. Strela gives a short, admittedly hand-waving reason why the standard deviation must be $\sqrt{dt}$, and it is worth repeating because it explains everything that follows.

Take a random walk that, in each step, moves up or down by the same amount $\delta$ with probability $\tfrac12$ each, with independent steps. After $n$ steps its mean is 0, because each step has mean 0. Its variance is the sum of the step variances, because the steps are uncorrelated, and each step has variance $\tfrac12\delta^2 + \tfrac12\delta^2 = \delta^2$. So the variance after $n$ steps is $n\delta^2$.

Now fit these $n$ steps into a fixed time interval of length $T$, so that each step takes $\Delta t = T/n$. The variance at time $T$ is

$$
n\delta^2 = \frac{T}{\Delta t}\,\delta^2 .
$$

Let the steps become finer, $\Delta t \to 0$. If the step size $\delta$ stays fixed, the variance blows up. If $\delta$ shrinks in proportion to $\Delta t$, the variance $T\Delta t$ goes to zero and the walk freezes. The only way to keep a finite, nonzero variance is $\delta^2 \propto \Delta t$, that is, $\delta = \sigma\sqrt{\Delta t}$, which gives variance $\sigma^2T$. With numbers: for $T = 1$ and $\delta = 0.1$ fixed, the variance is 0.1, 1 and 10 for $n = 10$, 100 and 1000 steps; with $\delta = \sqrt{\Delta t}$ it is 1 every time. In Strela's words, otherwise we either have zero variance or an exploding process. Chapter 12 makes this limit rigorous.

The consequence is a mismatch of sizes. Over a short interval $dt$, a drift contributes a change of order $dt$, but the random part contributes a change of order $\sqrt{dt}$, which is much larger when $dt$ is small. Squaring the random part brings it down to order $dt$, the same order as the drift. This is why ordinary calculus is not enough, as Section 18.7 explains.

### Geometric Brownian motion

The lecture assumes that the stock has **lognormal dynamics**:

$$
dS = \mu S\,dt + \sigma S\,dW .
$$

Read it as a recipe for a short time step: the stock's return $dS/S$ over $dt$ is a deterministic part $\mu\,dt$ plus a random part $\sigma\,dW$ with mean 0 and standard deviation $\sigma\sqrt{dt}$. The constant $\mu$ is the **drift** (the expected rate of return, as investors experience it) and $\sigma$ is the **volatility** (the standard deviation of the return per unit of square-root time), estimated as in Chapter 15. The process is **geometric Brownian motion**. Strela notes that lognormal dynamics is "not absolutely crucial": it is one convenient example of a model to which the method applies.

Taking expectations of both sides gives a quick fact used below. Since $E[dW] = 0$, we get $dE[S] = \mu E[S]\,dt$, an ordinary differential equation for the mean. Its solution is

$$
E[S_t] = S_0e^{\mu t}.
$$

### The risk-neutral measure in continuous time

In the one-step tree we found a probability under which the stock grows, on average, at the riskless rate, and under which every claim is priced as its discounted expected payoff. The lecture's slide on the continuous case states the same two properties:

> **Risk-neutral valuation (continuous time)**
>
> There is a probability measure $Q$, the **risk-neutral** or **martingale measure**, such that the price at time $t$ of a claim paying $f_T$ at time $T$ is $f_t = e^{-r(T - t)}\,E_Q[f_T]$, the expectation being taken given the information at time $t$. In particular, applied to the stock itself, $S_t = e^{-r(T - t)}\,E_Q[S_T]$.

The second line says that the discounted stock price $e^{-rt}S_t$ is a **martingale** under $Q$, a fair game in the sense of Chapter 5: its expected future value, given the present, is its present value. Every discounted price is a $Q$-martingale. That is why $Q$ is also called the martingale measure.

Which $Q$ is it in the lognormal model? Strela's argument is short. Under the real-world probability, $E[S_t] = S_0e^{\mu t}$. Under $Q$ the stock must satisfy $E_Q[S_t] = S_0e^{rt}$. The model keeps its form, so under $Q$ the drift must be replaced by $r$:

$$
dS = rS\,dt + \sigma S\,dW^{Q},
$$

where $W^{Q}$ is a Brownian motion under $Q$. This is the dynamics on the lecture's slide "Black–Scholes: Risk Neutral Valuation". Only the drift changes; the volatility $\sigma$ is the same under both measures.

> **Beyond the course: what is being swept under the rug**
>
> The argument above *identifies* the right drift but does not prove that such a $Q$ exists or that the pricing formula holds. The rigorous statement is that changing measure can change the drift of a Brownian motion but never its volatility (Girsanov's theorem), and that the expectation formula and the Black–Scholes equation of Section 18.8 give the same answer (the Feynman–Kac theorem). Both need the Itô calculus of Chapter 20. In this chapter we derive the equation by replication, compute the expectation, and then *verify directly* that the result solves the equation (Theorem 18.4), which closes the loop without either theorem (up to the standard fact that the Black–Scholes final-value problem has only one solution of moderate growth, which we quote rather than prove).

## 18.7 Itô's formula, the quick version

### Why Taylor's formula needs an extra term

The option's value is a function $f(S, t)$ of the stock price and time. To replicate it we must know how $f$ changes when $S$ changes randomly. In ordinary calculus, Taylor's formula to second order for a function of two variables reads

$$
df = \frac{\partial f}{\partial t}\,dt + \frac{\partial f}{\partial S}\,dS + \frac12\,\frac{\partial^2 f}{\partial t^2}\,(dt)^2 + \frac{\partial^2 f}{\partial t\,\partial S}\,dt\,dS + \frac12\,\frac{\partial^2 f}{\partial S^2}\,(dS)^2 + \cdots
$$

For smooth deterministic changes, $dS$ is of order $dt$ and every second-order term is negligible. But now $dS = \mu S\,dt + \sigma S\,dW$ contains a part of order $\sqrt{dt}$. Strela's procedure is to keep every term up to order $dt$ and drop everything smaller:

- $\frac{\partial f}{\partial t}\,dt$ and $\frac{\partial f}{\partial S}\,dS$ are of order $dt$ or larger: keep.
- $(dt)^2$ is of order $dt^2$: drop.
- $dt\,dS$ is of order $dt^{3/2}$: drop.
- $(dS)^2 = \mu^2S^2(dt)^2 + 2\mu\sigma S^2\,dt\,dW + \sigma^2S^2(dW)^2$. The first two pieces are of orders $dt^2$ and $dt^{3/2}$: drop. The last is of order $dt$: keep it, with $(dW)^2$ replaced by $dt$.

So $(dS)^2 = \sigma^2S^2\,dt$ to the order that matters, and the expansion becomes **Itô's formula**, as on the lecture slide:

$$
df(S, t) = \frac{\partial f}{\partial t}\,dt + \frac{\partial f}{\partial S}\,dS + \frac12\,\frac{\partial^2 f}{\partial S^2}\,(dS)^2, \qquad (dS)^2 = \sigma^2S^2\,dt .
$$

The slide calls it "analogous to first order Taylor expansion, up to dt term". Substituting $dS$ and collecting the $dt$ and $dW$ parts:

$$
df = \Big(\frac{\partial f}{\partial t} + \mu S\,\frac{\partial f}{\partial S} + \frac12\sigma^2S^2\,\frac{\partial^2 f}{\partial S^2}\Big)\,dt + \sigma S\,\frac{\partial f}{\partial S}\,dW .
$$

The term $\tfrac12\sigma^2S^2f_{SS}\,dt$ is the new one. It has no counterpart in ordinary calculus, and it is the source of everything distinctive about option prices.

### Why may we replace $(dW)^2$ by $dt$?

A student in the lecture asks exactly this: $dW$ is random, so how can its square be the deterministic $dt$? Strela concedes that the notation is not rigorous, and the course's professor adds the precise reason: the *quadratic variation* of Brownian motion. Chapter 13 (Theorem 13.7) proves that if $[0, T]$ is cut into $n$ pieces of length $\Delta t$, the sum of the squared increments $\sum(\Delta W_i)^2$ converges to $T$. Each $(\Delta W_i)^2$ is random, with mean $\Delta t$ and variance $2(\Delta t)^2$. The sum of $n$ independent such terms has mean $n\Delta t = T$ and variance $2n(\Delta t)^2 = 2T^2/n$, which goes to zero. For $T = 1$ and $n = 10{,}000$ steps the standard deviation of the sum is $\sqrt{2/10{,}000} = 0.0141$, already tiny compared with its mean 1. Added up over many steps, the squares behave like $dt$ exactly. The individual randomness averages out; this is what "$(dW)^2 = dt$" abbreviates.

> **Worked example 18.6: Itô's formula for the logarithm of the price**
>
> Take $f(S) = \ln S$. Then $f_t = 0$, $f_S = 1/S$ and $f_{SS} = -1/S^2$. Itô's formula gives $d(\ln S) = \frac{1}{S}\,dS - \frac{1}{2S^2}\,\sigma^2S^2\,dt = (\mu\,dt + \sigma\,dW) - \tfrac12\sigma^2\,dt = (\mu - \tfrac12\sigma^2)\,dt + \sigma\,dW$.
>
> The right side has constant coefficients, so $\ln S$ is a Brownian motion with drift $\mu - \tfrac12\sigma^2$ and volatility $\sigma$. Integrating from 0 to $T$: $\ln S_T = \ln S_0 + (\mu - \tfrac12\sigma^2)T + \sigma W_T$, so $S_T = S_0\exp\big((\mu - \tfrac12\sigma^2)T + \sigma W_T\big)$. Since $W_T \sim N(0, T)$, the price $S_T$ is lognormal, which is why the model is called lognormal.
>
> *Sanity check.* With Chapter 4's lognormal mean $E[e^{m + vZ}] = e^{m + v^2/2}$ for $Z \sim N(0, 1)$, take $m = \ln S_0 + (\mu - \tfrac12\sigma^2)T$ and $v = \sigma\sqrt{T}$: $E[S_T] = S_0e^{(\mu - \sigma^2/2)T + \sigma^2T/2} = S_0e^{\mu T}$, in agreement with Section 18.6. The $-\tfrac12\sigma^2$ in the exponent is exactly what is needed to make the mean grow at $\mu$; ordinary calculus would have missed it. Under $Q$ the same calculation with $\mu$ replaced by $r$ gives $E_Q[S_T] = S_0e^{rT}$, the martingale property.

## 18.8 Deriving the Black–Scholes equation

### The replicating portfolio in continuous time

Now replicate a claim $f(S, t)$ in continuous time. As in the tree, the portfolio holds $a$ shares and an amount $B$ in the money-market account, and over each instant it must change exactly as the claim does:

$$
df = a\,dS + dB, \qquad dB = rB\,dt .
$$

The cash grows at the riskless rate and has no random part. The holding $a = a(S, t)$ may change over time; we treat it as fixed over each instant $dt$, and the strategy is required to be self-financing, as in Worked example 18.5.

Substitute Itô's formula on the left, the dynamics of $S$ on the right, and $B = f - aS$:

$$
\Big(\frac{\partial f}{\partial t} + \mu S\,\frac{\partial f}{\partial S} + \frac12\sigma^2S^2\,\frac{\partial^2 f}{\partial S^2}\Big)\,dt + \sigma S\,\frac{\partial f}{\partial S}\,dW = a\mu S\,dt + a\sigma S\,dW + r(f - aS)\,dt .
$$

Two expressions of the form (something)$\,dt$ + (something)$\,dW$ can be equal for every realisation of $dW$ only if the coefficients of $dW$ agree and the coefficients of $dt$ agree. That is the slide's instruction "compare terms".

*The $dW$ terms.* $\sigma S\,\partial f/\partial S = a\sigma S$, so

$$
a = \frac{\partial f}{\partial S}.
$$

The number of shares in the replicating portfolio is the slope of the option's value as a function of the stock price: the continuous version of $(f_1 - f_2)/(S_1 - S_2)$. It is called the option's **delta**.

*The $dt$ terms.* With $a = \partial f/\partial S$, the drift terms $\mu S\,\partial f/\partial S$ on the left and $a\mu S$ on the right are identical and cancel. What remains is

$$
\frac{\partial f}{\partial t} + \frac12\sigma^2S^2\,\frac{\partial^2 f}{\partial S^2} = r\Big(f - S\,\frac{\partial f}{\partial S}\Big) = rB .
$$

This is the second relation on the slide, $rB = \partial f/\partial t + \tfrac12\sigma^2S^2\,\partial^2 f/\partial S^2$. Moving everything to one side gives the equation.

> **Theorem 18.2 (the Black–Scholes equation)**
>
> Suppose the stock pays no dividends and follows $dS = \mu S\,dt + \sigma S\,dW$ with constants $\mu$ and $\sigma > 0$, the riskless rate $r$ is constant, and trading is continuous and frictionless. Then the value $f(S, t)$ of any tradable derivative on the stock whose value is a smooth function of $S$ and $t$ satisfies
>
> $\dfrac{\partial f}{\partial t} + \dfrac12\sigma^2S^2\,\dfrac{\partial^2 f}{\partial S^2} + rS\,\dfrac{\partial f}{\partial S} - rf = 0$,
>
> and it is replicated by holding $a = \partial f/\partial S$ shares and $f - S\,\partial f/\partial S$ in cash.

The slide credits the equation to the 1973 paper of Fischer Black and Myron Scholes, and records the 1997 Nobel Prize awarded to Myron Scholes and Robert Merton. (Black had died in 1995; the prize is not awarded posthumously.) Strela adds that the result was controversial at first and that all three are associated with MIT.

### The same derivation, from the riskless portfolio

The transcript runs the argument the other way round, from the riskless-portfolio remark at the end of Section 18.5. Hold the claim and short $a$ shares. Choose $a$ so that the combination $f - aS$ is riskless; a riskless portfolio must earn the riskless rate (otherwise one could borrow to buy it, or short it and lend, and profit with certainty), so

$$
d(f - aS) = r(f - aS)\,dt .
$$

Expand the left side with Itô's formula: the $dW$ part is $(\partial f/\partial S - a)\sigma S\,dW$, and it must vanish because the right side is deterministic. This forces $a = \partial f/\partial S$, and equating the $dt$ parts gives Theorem 18.2 again. In Strela's phrasing, the uncertainty disappears by construction, because $a$ was chosen to make the portfolio riskless.

### Four observations from the slide

The lecture lists what the equation tells us.

1. **Any tradable derivative satisfies the equation.** Nothing in the derivation used the payoff. Calls, puts, forwards and exotic claims all obey the same equation; they differ only in their final and boundary conditions (Section 18.9).
2. **There is no dependence on the actual drift $\mu$.** It cancelled. Two investors who disagree about the stock's expected return but agree on its volatility will agree on the option's price. This is the continuous version of "the real-world $p$ does not matter", and it is why risk-neutral valuation works: we may as well compute as if $\mu = r$.
3. **We have a hedging strategy.** The derivation produced a replicating portfolio, so it also tells a dealer who has sold the option how to remove its risk: hold $\partial f/\partial S$ shares. Strela calls this a very important practical conclusion; Section 18.11 tests it.
4. **By a change of variables the equation becomes the heat equation** $\partial u/\partial \theta = \partial^2 u/\partial x^2$. This is the bridge to a closed-form solution (Section 18.9). Chapter 12 already noted that the Brownian density solves a diffusion equation; the Black–Scholes equation is that diffusion equation in disguise.

What the equation *does* depend on is the volatility $\sigma$ and the rate $r$. Strela notes that Black–Scholes theory assumes $\sigma$ constant, but that it could be a function of $S$ and $t$, or itself random; the equations then become harder to solve but are derived in the same way.

> **Worked example 18.7: three claims you can price without solving anything**
>
> Check that three simple claims satisfy the equation. Write $\tau = T - t$ for the time to maturity, so that $\partial/\partial t = -\partial/\partial\tau$.
>
> *The stock, $f = S$.* $f_t = 0$, $f_S = 1$, $f_{SS} = 0$: the left side is $0 + 0 + rS - rS = 0$.
>
> *A zero-coupon bond paying 1 at $T$, $f = e^{-r(T - t)}$.* $f_t = re^{-r(T - t)}$, $f_S = f_{SS} = 0$: the left side is $re^{-r(T - t)} - re^{-r(T - t)} = 0$.
>
> *A forward with strike $K$, $f = S - Ke^{-r(T - t)}$.* By linearity (the equation is linear in $f$, so a difference of solutions is a solution), the forward value of Worked example 18.3 is a solution. Directly: $f_t = -rKe^{-r(T - t)}$, $f_S = 1$, $f_{SS} = 0$, so the left side is $-rKe^{-r(T - t)} + rS - rS + rKe^{-r(T - t)} = 0$.
>
> *Numerical check.* With $S = 53$, $K = 51.0101$, $r = 4\%$ and $T - t = 0.25$ from Worked example 18.3: $f_t = -0.04 \times 50.5025 = -2.0201$, $rSf_S = 2.12$ and $-rf = -0.04 \times 2.4975 = -0.0999$. The sum is $-2.0201 + 2.12 - 0.0999 = 0.0000$.
>
> *A claim that fails.* $f = S^2$ is not the value of anything tradable: $f_t = 0$, $\tfrac12\sigma^2S^2 \cdot 2 = \sigma^2S^2$, $rS \cdot 2S = 2rS^2$ and $-rS^2$ add up to $(\sigma^2 + r)S^2 \ne 0$. Exercise 9 finds the correct price of a claim paying $S_T^2$.

## 18.9 Final conditions, boundary conditions and the heat equation

### What singles out one derivative

A partial differential equation has many solutions; Worked example 18.7 found three. To pin down the value of a particular contract we need its **final condition**, the value at maturity, which is the payoff, and **boundary conditions** describing the value at extreme stock prices. The lecture's slide gives them for the two standard options.

*European call.* Final condition $C(S, T) = \max(S - K, 0)$. At $S = 0$ the call is worthless at every time, $C(0, t) = 0$: under geometric Brownian motion a stock that reaches zero stays there, so the call can never pay. For very large $S$ the call is almost certain to be exercised and behaves like a forward: as Strela says, it approaches $S - K$; more precisely $C(S, t) \approx S - Ke^{-r(T - t)}$ as $S \to \infty$, the value of the forward of Worked example 18.3.

*European put.* Final condition $P(S, T) = \max(K - S, 0)$. At $S = 0$ the put will certainly pay $K$ at $T$, so $P(0, t) = Ke^{-r(T - t)}$. For very large $S$ the put will certainly expire worthless, $P(\infty, t) = 0$.

Notice that the conditions are imposed at the *end* and the equation is solved *backwards* in time, just as the tree of Worked example 18.5 was. The equation is a backward diffusion: the payoff at $T$ "diffuses" backwards into today's price.

### The change of variables

The heat equation $\partial u/\partial\theta = \partial^2 u/\partial x^2$ has constant coefficients and runs forward in time. The Black–Scholes equation has coefficients $S^2$ and $S$, a zero-order term $-rf$, and runs backwards. Strela leaves finding the change of variables as a good technical exercise. Here it is, in three steps, each removing one of the differences.

*Step 1: log price and forward time.* Put

$$
S = Ke^{x}, \qquad t = T - \frac{2\theta}{\sigma^2}, \qquad f(S, t) = K\,v(x, \theta).
$$

(The variance-scaled time is called $\theta$ to keep the letter $\tau = T - t$, used from Section 18.10 on, for plain time to maturity.) So $x = \ln(S/K)$ measures the stock in log units relative to the strike, and $\theta = \tfrac12\sigma^2(T - t)$ is time to maturity in units scaled by the variance. Compute the derivatives with the chain rule, using $\partial x/\partial S = 1/S$ and $\partial\theta/\partial t = -\sigma^2/2$:

$$
\frac{\partial f}{\partial t} = -\frac{\sigma^2}{2}K\,v_\theta, \qquad \frac{\partial f}{\partial S} = \frac{K}{S}\,v_x, \qquad \frac{\partial^2 f}{\partial S^2} = \frac{K}{S^2}\,(v_{xx} - v_x).
$$

The last one comes from differentiating $\frac{K}{S}v_x$ once more: the product rule gives $-\frac{K}{S^2}v_x + \frac{K}{S}\cdot\frac{1}{S}v_{xx}$. Substitute into the equation; the factors $S^2$ and $S$ cancel exactly, which is the purpose of the logarithm:

$$
-\frac{\sigma^2}{2}Kv_\theta + \frac{\sigma^2}{2}K(v_{xx} - v_x) + rKv_x - rKv = 0 .
$$

Divide by $\tfrac12\sigma^2K$ and write $k = 2r/\sigma^2$, the single dimensionless parameter that survives:

$$
v_\theta = v_{xx} + (k - 1)\,v_x - k\,v .
$$

The equation now runs forward in $\theta$ and has constant coefficients. Two unwanted terms remain, $(k - 1)v_x$ and $-kv$.

*Step 2: remove them with an exponential factor.* Try $v = e^{\alpha x + \beta\theta}u(x, \theta)$ with constants $\alpha$ and $\beta$ to be chosen. Then

$$
v_\theta = e^{\alpha x + \beta\theta}(\beta u + u_\theta), \quad v_x = e^{\alpha x + \beta\theta}(\alpha u + u_x), \quad v_{xx} = e^{\alpha x + \beta\theta}(\alpha^2u + 2\alpha u_x + u_{xx}).
$$

Substitute and cancel the common exponential factor:

$$
\beta u + u_\theta = \alpha^2u + 2\alpha u_x + u_{xx} + (k - 1)(\alpha u + u_x) - ku .
$$

The $u_x$ terms have total coefficient $2\alpha + (k - 1)$; choose $\alpha = -\tfrac12(k - 1)$ to make it zero. The $u$ terms then require $\beta = \alpha^2 + (k - 1)\alpha - k = \tfrac14(k - 1)^2 - \tfrac12(k - 1)^2 - k = -\tfrac14(k - 1)^2 - k = -\tfrac14(k + 1)^2$. What remains is

$$
u_\theta = u_{xx},
$$

the heat equation of the lecture's slide.

*Step 3: the final condition becomes an initial condition.* At $t = T$ we have $\theta = 0$, and the call's payoff $f = \max(S - K, 0) = K\max(e^x - 1, 0)$ gives $v(x, 0) = \max(e^x - 1, 0)$, hence

$$
u(x, 0) = e^{-\alpha x}\max(e^{x} - 1, 0) = \max\big(e^{(k + 1)x/2} - e^{(k - 1)x/2},\ 0\big).
$$

### Solving the heat equation

The heat equation on the whole line with initial data $u_0(x)$ has the solution

$$
u(x, \theta) = \frac{1}{2\sqrt{\pi\theta}}\int_{-\infty}^{\infty} u_0(y)\,e^{-(x - y)^2/(4\theta)}\,dy ,
$$

a Gaussian average of the initial data with variance $2\theta$: exactly the Brownian density of Chapter 12, which solves the diffusion equation. Undoing the substitutions gives the option value. For the call, evaluating the integral (split it at $y = 0$, complete the square in each exponent) produces the formula of the next section. Instead of doing that algebra here, Section 18.10 reaches the same formula by the shorter risk-neutral route, and Exercise 10 asks you to confirm the transformation.

As a numerical check, take the option of Worked example 18.8 below ($S = 100$, $K = 105$, $r = 4\%$, $\sigma = 25\%$, $T - t = 0.5$). Then $k = 2(0.04)/0.0625 = 1.28$, $\alpha = -0.14$, $\beta = -1.2996$, $x = \ln(100/105) = -0.048790$ and $\theta = \tfrac12(0.0625)(0.5) = 0.015625$. Computing the heat-kernel integral numerically and setting $C = Ke^{\alpha x + \beta\theta}u(x, \theta)$ gives $C = 5.779936$, agreeing with the closed formula to all six decimals.

Strela's remark on the transcript is that the resulting formulas are "analytical or semi-analytical": they are expressed through the error function, which has to be tabulated (or computed numerically). For more complicated dynamics no such formula exists and the equation must be solved numerically.

## 18.10 The Black–Scholes formula

### The statement

The lecture's slide states the solution for European calls and puts in a form that keeps the discount factor visible. Write $\tau = T - t$ for the time to maturity and $N$ for the standard normal cumulative distribution function (Chapter 4's $\Phi$):

$$
N(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{x} e^{-u^2/2}\,du = \frac12\Big(1 + \operatorname{erf}\big(x/\sqrt2\big)\Big).
$$

> **Theorem 18.3 (the Black–Scholes formula)**
>
> Under the assumptions of Theorem 18.2, the values at time $t$ of a European call and a European put with strike $K$ and maturity $T$, when the stock price is $S$, are
>
> $C_t = e^{-r\tau}\big(e^{r\tau}S\,N(d_1) - K\,N(d_2)\big)$ and $P_t = e^{-r\tau}\big(K\,N(-d_2) - e^{r\tau}S\,N(-d_1)\big)$,
>
> where $d_1 = \dfrac{\ln(S/K) + (r + \sigma^2/2)\tau}{\sigma\sqrt{\tau}}$ and $d_2 = \dfrac{\ln(S/K) + (r - \sigma^2/2)\tau}{\sigma\sqrt{\tau}} = d_1 - \sigma\sqrt{\tau}$.

Multiplying out the brackets gives the more familiar $C = SN(d_1) - Ke^{-r\tau}N(d_2)$. The slide's form is worth keeping because it reads as a sentence: *the call is the discounted value of an expected payoff, in which the forward price $Se^{r\tau}$ is weighted by $N(d_1)$ and the strike by $N(d_2)$.* We now derive it from risk-neutral valuation.

### Derivation by risk-neutral valuation

The slide "Black–Scholes: Risk Neutral Valuation" contains the whole recipe: price as $f_t = e^{-r\tau}E_Q[f_T]$, with the stock following $dS = rS\,dt + \sigma S\,dW$ under $Q$, and integrate the payoff against the resulting density. Strela's comment in the transcript is that instead of solving the Black–Scholes equation for each claim, "we could just take our payoff and integrate it against this PDF".

*Step 1: the risk-neutral distribution of $S_T$.* By Worked example 18.6 with $\mu$ replaced by $r$, given $S_t = S$,

$$
\ln S_T \sim N\big(m,\ v^2\big), \qquad m = \ln S + \big(r - \tfrac12\sigma^2\big)\tau, \qquad v = \sigma\sqrt{\tau}.
$$

Equivalently $S_T$ has the lognormal density (the formula on the slide)

$$
q(s) = \frac{1}{s\,\sigma\sqrt{2\pi\tau}}\,\exp\!\left(-\frac{\big(\ln(s/S) - (r - \sigma^2/2)\tau\big)^2}{2\sigma^2\tau}\right), \qquad s > 0 .
$$

*Step 2: the expected payoff.* Chapter 4's Corollary 4.5 computed exactly this expectation: if $\ln X \sim N(m, v^2)$ then $E[(X - K)^+] = e^{m + v^2/2}\,N\big((m - \ln K)/v + v\big) - K\,N\big((m - \ln K)/v\big)$. (Its proof completes the square in the Gaussian integral.)

*Step 3: identify the pieces.* First, $e^{m + v^2/2} = \exp\big(\ln S + r\tau - \tfrac12\sigma^2\tau + \tfrac12\sigma^2\tau\big) = Se^{r\tau}$, the forward price: under $Q$ the expected stock price is the forward. Second,

$$
\frac{m - \ln K}{v} = \frac{\ln(S/K) + (r - \tfrac12\sigma^2)\tau}{\sigma\sqrt{\tau}} = d_2, \qquad \frac{m - \ln K}{v} + v = d_2 + \sigma\sqrt{\tau} = d_1 .
$$

So $E_Q[(S_T - K)^+] = Se^{r\tau}N(d_1) - KN(d_2)$, and discounting gives $C_t$. 

*The put.* The put's payoff satisfies $\max(K - S_T, 0) = \max(S_T - K, 0) - (S_T - K)$ for every value of $S_T$ (check the two cases $S_T \ge K$ and $S_T < K$). Taking discounted $Q$-expectations and using $e^{-r\tau}E_Q[S_T] = S$:

$$
P_t = C_t - S + Ke^{-r\tau} = e^{-r\tau}\big(e^{r\tau}SN(d_1) - KN(d_2)\big) - S + Ke^{-r\tau}.
$$

With $1 - N(x) = N(-x)$ (the normal density is symmetric) the right side becomes $Ke^{-r\tau}N(-d_2) - SN(-d_1)$, the slide's put formula.

The two weights have meanings. Under $Q$ the probability that the call finishes in the money is $Q(S_T > K) = Q(\ln S_T > \ln K) = N\big((m - \ln K)/v\big) = N(d_2)$. And $N(d_1)$, as we prove next, is the delta $\partial C/\partial S$, the number of shares in the replicating portfolio. So the formula also *is* the replicating portfolio: hold $N(d_1)$ shares and borrow $Ke^{-r\tau}N(d_2)$.

### The formula solves the equation

The derivation above used the risk-neutral expectation, whose justification in continuous time we only sketched. We can close the gap by checking directly that the formula satisfies the Black–Scholes equation and its final condition.

> **Theorem 18.4 (the formula solves the Black–Scholes problem)**
>
> The function $C(S, t) = SN(d_1) - Ke^{-r\tau}N(d_2)$ satisfies $C_t + \tfrac12\sigma^2S^2C_{SS} + rSC_S - rC = 0$ for $S > 0$ and $t < T$, and $C(S, t) \to \max(S - K, 0)$ as $t \to T$. Its derivatives are $C_S = N(d_1)$, $C_{SS} = \varphi(d_1)/(S\sigma\sqrt{\tau})$ and $C_t = -S\varphi(d_1)\sigma/(2\sqrt{\tau}) - rKe^{-r\tau}N(d_2)$, where $\varphi(x) = e^{-x^2/2}/\sqrt{2\pi}$ is the standard normal density.

**Proof.** *A key identity.* $S\varphi(d_1) = Ke^{-r\tau}\varphi(d_2)$. Indeed $\varphi(d_2)/\varphi(d_1) = \exp\big(\tfrac12(d_1^2 - d_2^2)\big)$, and $d_1^2 - d_2^2 = (d_1 - d_2)(d_1 + d_2) = \sigma\sqrt{\tau}\cdot\dfrac{2\ln(S/K) + 2r\tau}{\sigma\sqrt{\tau}} = 2\ln(S/K) + 2r\tau$. So $\varphi(d_2)/\varphi(d_1) = (S/K)e^{r\tau}$, which rearranges to the identity.

*Delta.* By the product and chain rules, $C_S = N(d_1) + S\varphi(d_1)\,\partial d_1/\partial S - Ke^{-r\tau}\varphi(d_2)\,\partial d_2/\partial S$. Since $d_1 - d_2 = \sigma\sqrt\tau$ does not depend on $S$, the two partial derivatives are equal (both $1/(S\sigma\sqrt\tau)$), and by the identity the last two terms cancel. So $C_S = N(d_1)$.

*Gamma.* $C_{SS} = \varphi(d_1)\,\partial d_1/\partial S = \varphi(d_1)/(S\sigma\sqrt{\tau})$.

*Theta.* Differentiate with respect to $\tau$: $C_\tau = S\varphi(d_1)\,\partial d_1/\partial\tau - Ke^{-r\tau}\varphi(d_2)\,\partial d_2/\partial\tau + rKe^{-r\tau}N(d_2)$. By the identity the first two terms combine into $S\varphi(d_1)\,\partial(d_1 - d_2)/\partial\tau = S\varphi(d_1)\,\sigma/(2\sqrt{\tau})$. Since $t = T - \tau$, $C_t = -C_\tau$, giving the stated $C_t$.

*The equation.* Substitute:

$$
-\frac{S\varphi(d_1)\sigma}{2\sqrt{\tau}} - rKe^{-r\tau}N(d_2) + \frac12\sigma^2S^2\,\frac{\varphi(d_1)}{S\sigma\sqrt{\tau}} + rSN(d_1) - r\big(SN(d_1) - Ke^{-r\tau}N(d_2)\big) = 0 .
$$

The first and third terms cancel, the $rSN(d_1)$ terms cancel, and the $rKe^{-r\tau}N(d_2)$ terms cancel.

*The final condition.* As $\tau \to 0$, the numerators of $d_1$ and $d_2$ tend to $\ln(S/K)$ and the denominators to 0. If $S > K$ both tend to $+\infty$, so $N(d_1), N(d_2) \to 1$ and $C \to S - K$. If $S < K$ both tend to $-\infty$ and $C \to 0$. (At $S = K$ both tend to 0, $N \to \tfrac12$, and $C \to 0$.) ∎

Theorem 18.4 shows that the risk-neutral price solves the problem; that it is *the* solution uses the standard uniqueness theorem for the heat equation (in the variables of Section 18.9, among solutions that do not grow faster than $e^{cx^2}$ for some constant $c$), which we quote without proof. Together with the replication argument of Section 18.8 this identifies the call price.

The put is $P = C - S + Ke^{-r\tau}$, a combination of three solutions (Worked example 18.7), so it solves the equation too, with $P_S = N(d_1) - 1$ (Exercise 16).

> **Worked example 18.8: the opening question answered**
>
> Price the six-month call of Section 18.1: $S = 100$, $K = 105$, $\tau = 0.5$, $r = 4\%$, $\sigma = 25\%$.
>
> *Ingredients.* $\sigma\sqrt{\tau} = 0.25\sqrt{0.5} = 0.176777$; $\ln(S/K) = \ln(100/105) = -0.048790$; $(r + \sigma^2/2)\tau = (0.04 + 0.03125)(0.5) = 0.035625$.
>
> *The $d$'s.* $d_1 = (-0.048790 + 0.035625)/0.176777 = -0.074473$ and $d_2 = d_1 - 0.176777 = -0.251250$.
>
> *Normal probabilities.* $N(d_1) = 0.470317$ and $N(d_2) = 0.400810$.
>
> *Discounted strike.* $Ke^{-r\tau} = 105e^{-0.02} = 102.920861$.
>
> *Call.* $C = 100(0.470317) - 102.920861(0.400810) = 47.031685 - 41.251748 = 5.779936$, about \$5.78. In the slide's form: $e^{-0.02}\big(100e^{0.02}(0.470317) - 105(0.400810)\big) = e^{-0.02}(5.896699) = 5.779936$.
>
> *Put.* $P = 102.920861\,N(0.251250) - 100\,N(0.074473) = 102.920861(0.599190) - 100(0.529683) = 8.700797$.
>
> *Check by parity.* $C - P = -2.920861 = S - Ke^{-r\tau} = 100 - 102.920861$.
>
> *Reading the answer.* The replicating portfolio holds 0.4703 shares (costing 47.03) and borrows 41.25. Under $Q$ the call ends in the money with probability 0.4008. The expected stock return $\mu$ was never needed.

<!-- visual:f18-2 -->

The figure makes the last point visible for this option. It draws two densities of the price $S_T$ in six months: the real-world density for an expected return $\mu = 12\%$, and the risk-neutral density, which is the same lognormal shape with $\mu$ replaced by $r = 4\%$. Both have the same width, because changing measure changes the drift but not the volatility. The shaded areas to the right of the strike are the probabilities of exercise, 0.4900 in the real world and 0.4008 under $Q$. If you priced the call by discounting its *real-world* expected payoff at $r$, you would get $e^{-0.02}(8.0438) = 7.8845$, which is not the price: at 7.88, selling the call and running the replicating strategy would be a riskless profit. Only the risk-neutral density gives 5.7799.

<!-- visual:f18-3 -->

The next figure reproduces the shape of the lecture's call and put slides with author-chosen parameters ($K = 80$, $r = 5\%$, $\sigma = 30\%$; the slides do not print $\sigma$). Each panel shows the payoff at maturity and today's value for 2 years, 1 year and 3 months to maturity. Notice three things. The value always lies above the payoff for the call; time value shrinks as maturity approaches, and the curves converge onto the hockey stick. Far to the right the call is parallel to the payoff, shifted up by about $K - Ke^{-r\tau}$, which is the boundary condition of Section 18.9. And the put can lie *below* its payoff when it is deep in the money, because the money $K$ is received only at $T$: at $S = 40$ and two years the put is worth 33.2144, less than its payoff 40, but more than $Ke^{-r\tau} - S = 72.3870 - 40 = 32.3870$.

<!-- visual:i18-2 -->

Use the Black–Scholes explorer to build intuition. Its defaults are the numbers of Worked example 18.8. Things to try: raise $\sigma$ and watch both call and put increase (more volatility makes the hockey stick's convexity more valuable); shrink $\tau$ towards zero and watch the curve collapse onto the payoff; set $\sigma$ very small and check that the call tends to $\max(S - Ke^{-r\tau}, 0)$; and confirm that the put–call parity residual is always zero, whatever you do.

## 18.11 Hedging: delta, gamma and one day of profit and loss

### The hedge ratio

Theorem 18.2 promised more than a price: holding $a = \partial f/\partial S$ shares replicates the claim. A dealer who has *sold* a call can therefore neutralise it by buying $\Delta = N(d_1)$ shares and adjusting that number continuously. Strela stresses that the replicating strategy is also a hedging strategy: by holding the option against that amount of stock, the portfolio becomes riskless.

In practice nobody trades continuously. The derivative's sensitivities, the **Greeks**, measure what is left over when the hedge is adjusted only at discrete times. For the call:

- **Delta** $\Delta = C_S = N(d_1)$: the change in value per unit change in $S$, between 0 and 1.
- **Gamma** $\Gamma = C_{SS} = \varphi(d_1)/(S\sigma\sqrt\tau) > 0$: how fast delta changes; the curvature of the price curve in Figure f18-3.
- **Theta** $\Theta = C_t$: the change in value per unit of time with $S$ fixed, normally negative.

The Black–Scholes equation is a relation among them: $\Theta + \tfrac12\sigma^2S^2\Gamma + rS\Delta - rC = 0$.

### What a delta-hedged position earns

(In this section $\Delta$ on its own is the delta of the call, while $\Delta t$, $\Delta S$, $\Delta C$ and $\Delta\Pi$ are small changes, and $\Delta\cdot\Delta S$ is delta times a stock move.) Hold one call, short $\Delta$ shares, and deposit the balance $\Delta\cdot S - C$ in the money-market account (positive here: the short sale brings in more cash than the call costs). The portfolio is worth zero. Over a short time $\Delta t$ the stock moves by $\Delta S$ and the position earns

$$
\Delta\Pi = \Delta C - \Delta\cdot\Delta S - r(C - \Delta\cdot S)\,\Delta t .
$$

Expand $\Delta C$ by Taylor's formula to the orders that matter, $\Delta C \approx \Theta\,\Delta t + \Delta\cdot\Delta S + \tfrac12\Gamma(\Delta S)^2$. The delta terms cancel, which is the purpose of the hedge. Then use the Black–Scholes equation to replace $\Theta - rC + rS\Delta$ by $-\tfrac12\sigma^2S^2\Gamma$:

$$
\Delta\Pi \approx \frac12\Gamma\Big((\Delta S)^2 - \sigma^2S^2\,\Delta t\Big).
$$

This formula is the practical meaning of the equation. The hedged position does not care about the *direction* of the move, only its *size*. It gains when the realised squared move exceeds $\sigma^2S^2\Delta t$, the variance the price assumed, and loses otherwise. Over many small steps the gains and losses average to zero precisely because the quadratic variation of Section 18.7 makes $\sum(\Delta S)^2 \approx \sum\sigma^2S^2\Delta t$. The break-even daily move is $\sigma S\sqrt{\Delta t}$.

> **Worked example 18.9: one trading day of a delta hedge**
>
> Continue with the call of Worked example 18.8 ($S = 100$, $K = 105$, $\tau = 0.5$, $r = 4\%$, $\sigma = 25\%$, $C = 5.779936$). Take one trading day, $\Delta t = 1/252$.
>
> *Greeks today.* $\Delta = 0.470317$. $\varphi(d_1) = \varphi(-0.074473) = 0.397837$, so $\Gamma = 0.397837/(100 \times 0.176777) = 0.022505$. $\Theta = -100(0.397837)(0.25)/(2\sqrt{0.5}) - 0.04(102.920861)(0.400810) = -7.032840 - 1.650070 = -8.682910$ per year.
>
> *The position.* Buy the call (5.779936), short 0.470317 shares (receiving 47.031685), and deposit the balance 41.251748.
>
> *The day.* The stock rises to 102. The call, now with $\tau = 0.5 - 1/252$, is worth 6.729516, a gain of 0.949580. The short shares lose $0.470317 \times 2 = 0.940634$. The deposit earns $0.04 \times 41.251748/252 = 0.006548$. Total: $0.949580 - 0.940634 + 0.006548 = 0.015494$.
>
> *The formula.* $\tfrac12(0.022505)\big(2^2 - 0.0625 \times 100^2/252\big) = 0.011253 \times (4 - 2.480159) = 0.011253 \times 1.519841 = 0.017102$. The approximation is close (the gap comes from higher-order terms of a 2% move). The break-even move is $0.25 \times 100/\sqrt{252} = 1.5749$: today's move of 2 exceeded it, so the long-gamma position made money.
>
> *Without the hedge.* The unhedged call gained 0.949580 on the day, sixty times more than the hedged position. The hedge removed almost all of the exposure to the direction of the stock.

> **Warning: the hedge is only as good as its assumptions**
>
> The formula $\tfrac12\Gamma\big((\Delta S)^2 - \sigma^2S^2\Delta t\big)$ shows exactly how hedging fails. If the stock's true volatility differs from the $\sigma$ used to price and hedge, the errors no longer average out. If the stock *jumps*, a single $(\Delta S)^2$ can be enormous. Transaction costs make continuous rebalancing impossible. These are the reasons the market does not quote one volatility for all options, as the next section shows.

## 18.12 Put–call parity and what market prices reveal

### A relation that needs no model

The lecture's last examples step back from the model. Buy a call and sell a put with the same strike $K$ and maturity $T$. At maturity the portfolio pays $\max(S_T - K, 0) - \max(K - S_T, 0)$. If $S_T \ge K$ this is $(S_T - K) - 0$; if $S_T < K$ it is $0 - (K - S_T)$. Either way it equals $S_T - K$: the portfolio *is* a forward contract. The forward is replicated by one share and a loan of $Ke^{-r(T - t)}$ (Section 18.4), so at every earlier time

$$
C(t) - P(t) = S(t) - e^{-r(T - t)}K .
$$

This is **put–call parity**, the relation printed on the lecture's last two data slides. Strela emphasises the point that makes it powerful: it requires *no assumptions at all* about the stock's dynamics. Lognormal, jumping, stochastic volatility: it does not matter, because the replication is *static* (set up once, never adjusted). If the relation fails at any moment there is an arbitrage.

<!-- visual:f18-4 -->

The figure shows the lecture's diagram: the long call, the short put (the put's payoff flipped upside down), and their sum, a straight line of slope 1 through $S_T = K$. That straight line is the forward.

> **Worked example 18.10: catching a parity violation**
>
> A stock trades at 60. One-year European options with strike 60 are quoted at 6.20 (call) and 4.10 (put); $r = 3\%$.
>
> *What parity requires.* $S - Ke^{-rT} = 60 - 60e^{-0.03} = 60 - 58.226732 = 1.773268$.
>
> *What the market shows.* $C - P = 6.20 - 4.10 = 2.10$. The call is too expensive relative to the put by $2.10 - 1.773268 = 0.326732$.
>
> *The arbitrage.* Sell the call (+6.20), buy the put (−4.10), buy the share (−60) and borrow 58.226732 (+58.226732). The net cash today is $6.20 - 4.10 - 60 + 58.226732 = 0.326732$. At maturity the share plus the long put minus the short call is worth exactly 60 whatever $S_T$ is (by the case analysis above), which repays the loan $58.226732e^{0.03} = 60$. The profit 0.3267 per option is locked in today, and no model was used.

### The evidence in market data

Strela downloaded real mid prices for calls and puts on Apple stock from Bloomberg, across many strikes, subtracted them, and plotted the difference against the strike. It is a straight line, exactly as parity requires. He repeated the exercise for IBM with the same result. In his words there is no surprise: if the line were not straight there would be an arbitrage, people would jump on it immediately, and they check for it all the time.

The same slide shows something less comfortable. Black–Scholes prices depend on one unknown, $\sigma$. Given a market price $C_{\text{mkt}}$, the **implied volatility** is the $\sigma$ for which the formula reproduces it. It is well defined: the call price increases strictly with $\sigma$ (its derivative with respect to $\sigma$, the *vega*, is $S\varphi(d_1)\sqrt\tau > 0$), so there is at most one solution. For example, if the call of Worked example 18.8 were quoted at 6.50 instead of 5.78, its implied volatility would be 27.56%: the vega there is 28.13 per unit of $\sigma$, and a linear estimate $25\% + (6.50 - 5.78)/28.13 = 27.56\%$ is already accurate. If the stock really followed geometric Brownian motion, all options on it would share one implied volatility, and the plot of implied volatility against strike would be a flat line. On Strela's Apple slide it is not. His conclusion: the real dynamics are not lognormal, Black–Scholes is "a nice example", and practice needs richer models such as stochastic volatility. He adds that jump diffusions (Chapter 17) are tricky, because with jumps the martingale and replication arguments no longer work as neatly: a single stock cannot hedge a jump of random size.

There is no contradiction between the straight parity line and the curved volatility line. Parity is model-free and must hold. The volatility curve is a statement about one particular model, and it shows where that model is wrong.

## 18.13 Digital options and the call spread

The lecture ends with a challenge. A **digital** (or all-or-nothing) option pays 1 if $S_T > K$ and 0 otherwise. Its Black–Scholes price follows at once from risk-neutral valuation:

$$
D_t = e^{-r\tau}E_Q\big[\mathbf{1}\{S_T > K\}\big] = e^{-r\tau}\,Q(S_T > K) = e^{-r\tau}N(d_2).
$$

The lecture's slide plots this curve for $S(t) = K = 80$ and $T = 2$ years, next to a *call spread* built from market data (a different stock, at 113.54, with 81 days to maturity), which, Strela notes, looks very close to it. His challenge: find a replicating portfolio for a digital without needing any model of the stock. He claims it can be replicated "practically exactly", and adds that this is how people actually hedge digitals.

### The answer: a tight call spread

Take a small width $h > 0$. Buy $1/(2h)$ calls with strike $K - h$ and sell $1/(2h)$ calls with strike $K + h$. At maturity the payoff is

$$
\frac{\max(S_T - K + h, 0) - \max(S_T - K - h, 0)}{2h} =
\begin{cases}
0, & S_T \le K - h,\\
\dfrac{S_T - K + h}{2h}, & K - h < S_T < K + h,\\
1, & S_T \ge K + h .
\end{cases}
$$

It is a ramp that rises from 0 to 1 over the interval of width $2h$ around the strike, and it agrees with the digital except on that interval. As $h \to 0$ it converges to the digital's payoff (with value $\tfrac12$ exactly at $S_T = K$, a single point of zero probability). Its price is the difference quotient $\big(C(K - h) - C(K + h)\big)/(2h)$, which converges to $-\partial C/\partial K$. In the Black–Scholes model,

$$
-\frac{\partial C}{\partial K} = -S\varphi(d_1)\frac{\partial d_1}{\partial K} + e^{-r\tau}N(d_2) + Ke^{-r\tau}\varphi(d_2)\frac{\partial d_2}{\partial K} = e^{-r\tau}N(d_2),
$$

because $\partial d_1/\partial K = \partial d_2/\partial K$ and $S\varphi(d_1) = Ke^{-r\tau}\varphi(d_2)$ (Theorem 18.4). The call spread and the digital agree, as they must. But the replication itself used only call prices, which are observed in the market: it does not depend on the model at all. If market calls show a volatility smile, the market price of a digital is $-\partial C_{\text{mkt}}/\partial K$, not the Black–Scholes $e^{-r\tau}N(d_2)$ at any single volatility.

> **Worked example 18.11: a digital and its call spreads**
>
> Take $S = K = 80$, $\tau = 2$ years (the slide's setting), with author-chosen $r = 5\%$ and $\sigma = 30\%$.
>
> *The digital.* $\sigma\sqrt\tau = 0.424264$, $d_2 = (0 + (0.05 - 0.045)(2))/0.424264 = 0.01/0.424264 = 0.023570$, $N(d_2) = 0.509402$, so $D = e^{-0.1}(0.509402) = 0.460926$.
>
> *Call spreads.* With $h = 5$, the spread $(C(75) - C(85))/10$ costs 0.461446; with $h = 1$, $(C(79) - C(81))/2$ costs 0.460947; with $h = 0.1$, 0.460926. The prices converge to the digital's.
>
> *Notionals.* A spread with $h = 1$ uses $1/(2h) = 0.5$ calls of each strike per unit of digital. To replicate a digital paying \$1 million, buy 500,000 calls at 79 and sell 500,000 at 81. The narrower the spread, the closer the replication and the larger the number of calls.

<!-- visual:f18-5 -->

The figure shows the digital's payoff (a step), the three ramp payoffs, and, in a second panel, their prices today as functions of $S$ alongside the digital's value $e^{-r\tau}N(d_2)$. Notice that the ramps are continuous where the step is not. That is why a dealer prefers to hedge a digital with a call spread rather than with delta: near maturity and near the strike the digital's delta becomes enormous, while the call spread's hedge is fixed once and never adjusted.

> **Beyond the course: overhedging**
>
> In practice a dealer who sells a digital often buys the call spread with strikes $K - 2h$ and $K$ (instead of $K \pm h$). Its payoff is at least the digital's in every state, so the dealer is never short; the cost of the extra protection is part of the price charged. This is a standard desk practice, not something the lecture discusses.

## 18.14 When there is no formula: numerical methods and assumptions

### Three numerical methods

The closed formula exists for European calls and puts in the lognormal model. The lecture's slide lists what is needed "for more complicated options or more general assumptions":

- **Finite-difference methods.** Replace the derivatives in the Black–Scholes equation by difference quotients on a grid of $S$ and $t$ values and step backwards from the payoff. Boundary conditions such as those of Section 18.9 close the grid.
- **Tree methods**, which the slide notes are equivalent to an explicit finite-difference scheme. A tree is a grid on which each value is computed from two values one step later, exactly as an explicit scheme computes each value from neighbouring values one time step later. Worked example 18.5 was a two-step tree. With the standard choice of up and down factors $u = e^{\sigma\sqrt{\Delta t}}$ and $d = 1/u$ (an author's choice; the lecture does not specify one), the call of Worked example 18.8 is priced at 5.9401 with 10 steps, 5.7943 with 100 steps and 5.7813 with 1,000 steps, approaching the exact 5.7799.
- **Monte Carlo simulation.** Simulate many paths of the stock under $Q$ (Chapter 17 showed how), average the discounted payoffs, and use the law of large numbers. For the same call, the discounted payoff has standard deviation 10.4998 under $Q$, so the standard error of a Monte Carlo estimate is $10.4998/\sqrt{n}$: about 0.105 with 10,000 paths and 0.0105 with 1,000,000. Accuracy improves only like $1/\sqrt{n}$, but the method works in any dimension and for any payoff.

### The assumptions, listed honestly

Every result from Section 18.6 on rests on assumptions:

1. The stock follows geometric Brownian motion with constant volatility $\sigma$. The volatility smile of Section 18.12 shows this is false in practice.
2. The riskless rate is constant. Section 18.2 showed it is not, but for a single-maturity European option the rate $z(T)$ is adequate.
3. Trading is continuous and frictionless: no transaction costs, no bid–ask spreads, unlimited short selling and borrowing at $r$. Real hedges are discrete (Section 18.11).
4. The stock pays no dividends during the option's life. (Dividends lower the forward price; the formulas adapt, but the chapter does not treat them.)
5. The options are European: exercise only at $T$. American options, which can be exercised early, generally need the numerical methods above.

The model-free results do not depend on any of these beyond the absence of arbitrage and the existence of a riskless rate: the forward price (Section 18.4), put–call parity (Section 18.12) and the call-spread replication of digitals (Section 18.13). The one-step tree results depend only on the two-state assumption.

The lecture's concluding slide is a list of the tools that the modern financial services business uses: partial differential equations, numerical methods, stochastic calculus, simulations, statistics, "and much, much more". This chapter has used every one of them.

## 18.15 Exercises

1. **(Concept)** A bookie believes horse 1 wins with probability 0.4 and horse 2 with probability 0.6. The public stakes \$20,000 on horse 1 and \$40,000 on horse 2. (a) Compute the bookie's profit in each outcome if the odds are set from the probabilities. (b) Find the odds that make the bookie break even in both outcomes, and the probabilities they imply. (c) Which features of the option-pricing argument does this example share, and which does it lack?
2. **(Computation)** Three bonds with face value 100 and annual coupons are quoted: 1 year, coupon 2, price 98.50; 2 years, coupon 3, price 98.20; 3 years, coupon 4, price 99.10. Bootstrap $Z_1$, $Z_2$, $Z_3$, find the continuously compounded zero rates, and find the forward rates $f(1, 2)$ and $f(2, 3)$.
3. **(Computation)** A share trades at 40 and $r = 3\%$. (a) Find the nine-month forward price. (b) Three months later the share trades at 38. What is the value of the forward contract entered in (a), and who would have to pay to get out of it?
4. **(Computation)** On a one-step tree with $S_0 = 50$, $S_1 = 60$, $S_2 = 42$, $r = 6\%$ and $dt = 0.5$: (a) check that there is no arbitrage; (b) price a put with strike 52 by replication, giving $a$ and $B$; (c) price it again with $p_{rn}$; (d) price the call with strike 52 and verify put–call parity.
5. **(Proof)** In the one-step tree with $0 < p_{rn} < 1$, let $\pi(f)$ denote the arbitrage-free price of the claim with payoffs $(f_1, f_2)$. Prove that (a) $\pi$ is linear: $\pi(\lambda f + \nu g) = \lambda\pi(f) + \nu\pi(g)$; (b) $\pi$ is monotone: if $f_1 \ge g_1$ and $f_2 \ge g_2$ then $\pi(f) \ge \pi(g)$, with strict inequality if either inequality is strict; (c) the claim paying 1 in both states costs $e^{-r\,dt}$. Explain why (b) fails if $p_{rn} = 0$.
6. **(Computation)** A two-step tree has $S_0 = 50$, $u = 1.2$, $d = 0.9$, $r = 4\%$ and steps of $dt = 0.5$. Price the call with strike 50 maturing after two steps, and give the replicating portfolio (shares and cash) at each of the three nodes before maturity.
7. **(Concept)** In Worked example 18.4, investor A believes the up-move has probability 0.3 and investor B believes 0.9. Compute the price each would quote by discounting the expected payoff under his own probability. Explain why neither price can be a market price, and why A and B can nevertheless both trade the call at 6.6708 without either thinking the other a fool.
8. **(Derivation)** Let $dS = \mu S\,dt + \sigma S\,dW$. (a) Use Itô's formula to find $d(e^{-rt}S_t)$ and conclude that the discounted price has zero drift exactly when $\mu = r$. (b) Find $d(S^2)$ and deduce, by taking expectations, that $E[S_t^2] = S_0^2e^{(2\mu + \sigma^2)t}$.
9. **(Proof and computation)** A claim pays $S_T^2$ at time $T$. (a) Look for a solution of the Black–Scholes equation of the form $f(S, t) = S^2g(t)$ with $g(T) = 1$, and find $g$. (b) Confirm the answer by risk-neutral valuation using Exercise 8(b) with $\mu = r$. (c) Evaluate the price for $S = 100$, $r = 4\%$, $\sigma = 25\%$, $T - t = 0.5$.
10. **(Derivation)** For the change of variables of Section 18.9: (a) compute $k$, $\alpha$ and $\beta$ when $r = 5\%$ and $\sigma = 20\%$; (b) find the initial condition $u(x, 0)$ for a put; (c) check that the stock itself, $f = S$, becomes a function $u$ that solves the heat equation.
11. **(Computation)** Price a European call and put with $S = 40$, $K = 42$, $r = 3\%$, $\sigma = 30\%$ and nine months to maturity. Give $d_1$, $d_2$, the four normal probabilities and verify put–call parity.
12. **(Computation)** Show that the call's sensitivity to volatility is $\partial C/\partial\sigma = S\varphi(d_1)\sqrt{\tau}$, using the identity of Theorem 18.4. Evaluate it for Worked example 18.8, use it to estimate the call price at $\sigma = 26\%$, and compare with the exact price 6.061349.
13. **(Concept)** For the call of Worked example 18.8, find the limit of $C$ as $\sigma \to 0$ for $S = 100$ and for $S = 110$, and explain the answer by replication. Then show that $C - (S - Ke^{-r\tau}) \to 0$ as $S \to \infty$, the boundary condition of Section 18.9.
14. **(Application)** (Adapted from Problem Set 2, Problem 2.) A stock at $S_0 = 100$ has, under the real-world probability, a one-year price $S_0X$ with $\ln X \sim N\big(\ln 1.15, (\ln 1.3)^2\big)$. (a) Compute the real-world expected payoff of a one-year call with strike 100, and its value discounted at $r = 4\%$. (b) Compute the Black–Scholes price with $\sigma = \ln 1.3$ and $r = 4\%$. (c) Explain the difference.
15. **(Application)** A stock trades at 120. Six-month European options with strike 115 are quoted at 12.40 (call) and 4.30 (put), and $r = 4\%$. Is put–call parity satisfied? If not, construct an arbitrage and compute its profit.
16. **(Proof)** Use put–call parity and Theorem 18.4 to show that the European put satisfies the Black–Scholes equation, that $P_S = N(d_1) - 1$ and $P_{SS} = C_{SS}$, and that $P \to Ke^{-r\tau}$ as $S \to 0$.
17. **(Application)** A digital option pays \$1 if $S_T > 55$, with $S = 50$, $r = 3\%$, $\sigma = 35\%$, $\tau = 1$. (a) Price it. (b) Price the call spread with $h = 0.5$ and say how many calls of each strike replicate a digital paying \$1 million. (c) Why is a static call spread a better hedge near maturity than delta hedging the digital?
18. **(Application)** You hold a delta-hedged long call with $S = 50$, $K = 50$, $r = 5\%$, $\sigma = 20\%$ and three months to maturity. Over one trading day the stock falls to 49.20. Compute the position's profit exactly (by repricing) and with the gamma approximation of Section 18.11, and compare the move with the break-even move.

### Solutions

> **Solution 18.1**
>
> (a) Probability odds are $(1 - 0.4)/0.4 = 1.5$ to 1 on horse 1 and $1$ to $1.5$ on horse 2. If horse 1 wins the bookie collects \$40,000 and pays $1.5 \times 20{,}000 = 30{,}000$: profit $+10{,}000$. If horse 2 wins he collects \$20,000 and pays $40{,}000/1.5 = 26{,}666.67$: profit $-6{,}666.67$. Expected profit $0.4(10{,}000) + 0.6(-6{,}666.67) = 0$, but the outcome is risky.
>
> (b) Odds of $40{,}000/20{,}000 = 2$ to 1 on horse 1 and 1 to 2 on horse 2: if horse 1 wins he collects 40,000 and pays 40,000; if horse 2 wins he collects 20,000 and pays 20,000. The implied probabilities are $1/3$ and $2/3$.
>
> (c) Shared: there is a price (odds) that removes all risk, it is fixed by market quantities rather than beliefs, and it can be read as an expectation under implied probabilities. Lacking: there is no trading of an underlying asset and no interest rate; the bookie hedges by choosing payouts after seeing the bets, whereas the option dealer hedges by holding the stock.

> **Solution 18.2**
>
> $Z_1 = 98.50/102 = 0.965686$. $Z_2 = (98.20 - 3 \times 0.965686)/103 = (98.20 - 2.897059)/103 = 0.925271$. $Z_3 = (99.10 - 4(0.965686 + 0.925271))/104 = (99.10 - 7.563830)/104 = 0.880155$.
>
> Zero rates: $z(1) = -\ln 0.965686 = 3.4916\%$, $z(2) = -\tfrac12\ln 0.925271 = 3.8834\%$, $z(3) = -\tfrac13\ln 0.880155 = 4.2552\%$.
>
> Forwards: $f(1, 2) = \ln(0.965686/0.925271) = 4.2752\%$ and $f(2, 3) = \ln(0.925271/0.880155) = 4.9988\%$. Check: $3.4916\% + 4.2752\% + 4.9988\% = 12.7656\%$, which equals $3 \times 4.2552\% = 12.7657\%$ up to rounding; exactly, both equal $-\ln Z_3$.

> **Solution 18.3**
>
> (a) $F_0 = 40e^{0.03 \times 0.75} = 40e^{0.0225} = 40.9102$.
>
> (b) Six months remain. The contract is worth $S_t - Ke^{-r(T - t)} = 38 - 40.9102\,e^{-0.015} = 38 - 40.3011 = -2.3011$ to its holder (the buyer). Equivalently, a fresh forward would have strike $38e^{0.015} = 38.5743$, below the 40.9102 the holder has agreed to pay, and $(38.5743 - 40.9102)e^{-0.015} = -2.3011$. The buyer would have to pay 2.3011 to the seller to cancel the contract.

> **Solution 18.4**
>
> (a) $e^{r\,dt} = e^{0.03} = 1.030455$, so $S_0e^{r\,dt} = 51.5227$, which lies strictly between 42 and 60: no arbitrage. $p_{rn} = (51.5227 - 42)/18 = 0.529040$.
>
> (b) Put payoffs: $f_1 = \max(52 - 60, 0) = 0$, $f_2 = 52 - 42 = 10$. $a = (0 - 10)/18 = -0.5556$ (short 0.5556 shares). $B = e^{-0.03}(10 \times 60 - 0 \times 42)/18 = 33.3333/1.030455 = 32.3482$. Price $-0.5556(50) + 32.3482 = -27.7778 + 32.3482 = 4.5704$. Check: in state 1, $-0.5556(60) + 33.3333 = 0$; in state 2, $-0.5556(42) + 33.3333 = 10$.
>
> (c) $e^{-0.03}(0.470960 \times 10) = 4.709596/1.030455 = 4.5704$.
>
> (d) The call pays 8 and 0, so $C_0 = e^{-0.03}(0.529040 \times 8) = 4.1072$. Parity: $C_0 - P_0 = 4.1072 - 4.5704 = -0.4632$ and $S_0 - Ke^{-r\,dt} = 50 - 52e^{-0.03} = 50 - 50.4632 = -0.4632$.

> **Solution 18.5**
>
> By Theorem 18.1, $\pi(f) = e^{-r\,dt}\big(p_{rn}f_1 + (1 - p_{rn})f_2\big)$.
>
> (a) $\pi(\lambda f + \nu g) = e^{-r\,dt}\big(p_{rn}(\lambda f_1 + \nu g_1) + (1 - p_{rn})(\lambda f_2 + \nu g_2)\big) = \lambda\pi(f) + \nu\pi(g)$, by expanding and regrouping.
>
> (b) $\pi(f) - \pi(g) = e^{-r\,dt}\big(p_{rn}(f_1 - g_1) + (1 - p_{rn})(f_2 - g_2)\big)$. Both weights $p_{rn}$, $1 - p_{rn}$ and the factor $e^{-r\,dt}$ are strictly positive and both differences are nonnegative, so the difference is nonnegative; it is strictly positive if either difference is strictly positive.
>
> (c) $\pi(1, 1) = e^{-r\,dt}(p_{rn} + 1 - p_{rn}) = e^{-r\,dt}$: the price of a riskless unit, as it must be.
>
> If $p_{rn} = 0$, the claim paying $(1, 0)$ has price 0 although it pays 1 in state 1 and never pays less than 0: buying it is an arbitrage, and the strict monotonicity in (b) fails. This is the edge case $S_0e^{r\,dt} = S_2$ excluded by Theorem 18.1.

> **Solution 18.6**
>
> Per step $e^{r\,dt} = e^{0.02} = 1.020201$ and $p_{rn} = (1.020201 - 0.9)/(1.2 - 0.9) = 0.400671$.
>
> Final prices: $S_{uu} = 72$, $S_{ud} = 54$, $S_{dd} = 40.5$; payoffs 22, 4, 0.
>
> Up node ($S = 60$): $C_u = (0.400671 \times 22 + 0.599329 \times 4)/1.020201 = 10.9901$. Replication: $a_u = (22 - 4)/(72 - 54) = 1$ share and cash $10.9901 - 60 = -49.0099$.
>
> Down node ($S = 45$): $C_d = 0.400671 \times 4/1.020201 = 1.5709$. Replication: $a_d = (4 - 0)/(54 - 40.5) = 0.2963$ share and cash $1.5709 - 0.2963 \times 45 = 1.5709 - 13.3333 = -11.7624$.
>
> Today: $C_0 = (0.400671 \times 10.9901 + 0.599329 \times 1.5709)/1.020201 = 5.2391$. Replication: $a_0 = (10.9901 - 1.5709)/(60 - 45) = 0.6279$ and cash $5.2391 - 31.3971 = -26.1580$.
>
> Self-financing check at the up node: the portfolio from time 0 is worth $0.6279(60) - 26.1580e^{0.02} = 37.6765 - 26.6864 = 10.9901 = C_u$, exactly enough to set up the new hedge.

> **Solution 18.7**
>
> A quotes $e^{-0.0125}(0.3 \times 15) = 4.4441$; B quotes $e^{-0.0125}(0.9 \times 15) = 13.3323$. Against A's price one can buy calls at 4.4441 and sell the replicating portfolio for 6.6708 (short 0.6 shares, lend 53.3292), locking in 2.2267 per call. Against B's one can sell calls at 13.3323 and buy the replicating portfolio. Neither price survives.
>
> At 6.6708 both are content: A thinks the call is expensive *and* that the stock is a bad investment (expected return below what the stock's price implies), B thinks the opposite of both. Each investor's view of the call is consistent with his view of the stock, because the call is equivalent to a leveraged stock position. Their disagreement is about the stock's drift, which affects expected returns, not about the relative price of the call and the stock.

> **Solution 18.8**
>
> (a) $f(S, t) = e^{-rt}S$: $f_t = -re^{-rt}S$, $f_S = e^{-rt}$, $f_{SS} = 0$. Itô: $d(e^{-rt}S) = -re^{-rt}S\,dt + e^{-rt}(\mu S\,dt + \sigma S\,dW) = (\mu - r)e^{-rt}S\,dt + \sigma e^{-rt}S\,dW$. The drift vanishes if and only if $\mu = r$, which is the martingale property of Section 18.6.
>
> (b) $f = S^2$: $f_S = 2S$, $f_{SS} = 2$. $d(S^2) = 2S\,dS + \tfrac12 \cdot 2\,\sigma^2S^2\,dt = (2\mu + \sigma^2)S^2\,dt + 2\sigma S^2\,dW$. Taking expectations, $dE[S^2] = (2\mu + \sigma^2)E[S^2]\,dt$, so $E[S_t^2] = S_0^2e^{(2\mu + \sigma^2)t}$. (Check with the lognormal moment: $S_t^2 = S_0^2e^{2(\mu - \sigma^2/2)t + 2\sigma W_t}$ has mean $S_0^2e^{(2\mu - \sigma^2)t + 2\sigma^2t}$, the same.)

> **Solution 18.9**
>
> (a) $f = S^2g(t)$: $f_t = S^2g'$, $f_S = 2Sg$, $f_{SS} = 2g$. The equation gives $S^2g' + \sigma^2S^2g + 2rS^2g - rS^2g = S^2\big(g' + (r + \sigma^2)g\big) = 0$, so $g' = -(r + \sigma^2)g$ with $g(T) = 1$: $g(t) = e^{(r + \sigma^2)(T - t)}$, and $f = S^2e^{(r + \sigma^2)(T - t)}$.
>
> (b) Under $Q$, Exercise 8(b) with $\mu = r$ gives $E_Q[S_T^2] = S^2e^{(2r + \sigma^2)\tau}$, so the price is $e^{-r\tau}S^2e^{(2r + \sigma^2)\tau} = S^2e^{(r + \sigma^2)\tau}$, the same.
>
> (c) $10{,}000\,e^{(0.04 + 0.0625)(0.5)} = 10{,}000\,e^{0.05125} = 10{,}525.86$.

> **Solution 18.10**
>
> (a) $k = 2(0.05)/0.04 = 2.5$, $\alpha = -\tfrac12(2.5 - 1) = -0.75$, $\beta = -\tfrac14(3.5)^2 = -3.0625$.
>
> (b) The put payoff $\max(K - S, 0) = K\max(1 - e^x, 0)$ gives $v(x, 0) = \max(1 - e^x, 0)$ and $u(x, 0) = e^{-\alpha x}v(x, 0) = \max\big(e^{(k - 1)x/2} - e^{(k + 1)x/2},\ 0\big)$.
>
> (c) $f = S = Ke^x$ gives $v = e^x$ and $u = e^{-\alpha x - \beta\theta}e^x = e^{(1 - \alpha)x - \beta\theta}$. Then $u_\theta = -\beta u$ and $u_{xx} = (1 - \alpha)^2u$. Since $1 - \alpha = (k + 1)/2$, $(1 - \alpha)^2 = (k + 1)^2/4 = -\beta$, so $u_\theta = u_{xx}$. With the numbers of (a): $(1.75)^2 = 3.0625$.

> **Solution 18.11**
>
> $\tau = 0.75$, $\sigma\sqrt\tau = 0.259808$, $\ln(40/42) = -0.048790$, $(r + \sigma^2/2)\tau = 0.075 \times 0.75 = 0.05625$.
>
> $d_1 = 0.007460/0.259808 = 0.028713$, $d_2 = -0.231095$. $N(d_1) = 0.511453$, $N(d_2) = 0.408621$, $N(-d_1) = 0.488547$, $N(-d_2) = 0.591379$. $Ke^{-r\tau} = 42e^{-0.0225} = 41.065552$.
>
> $C = 40(0.511453) - 41.065552(0.408621) = 20.458129 - 16.780231 = 3.677898$.
>
> $P = 41.065552(0.591379) - 40(0.488547) = 4.743450$.
>
> Parity: $C - P = -1.065552 = 40 - 41.065552$.

> **Solution 18.12**
>
> $\partial C/\partial\sigma = S\varphi(d_1)\,\partial d_1/\partial\sigma - Ke^{-r\tau}\varphi(d_2)\,\partial d_2/\partial\sigma$. By the identity $S\varphi(d_1) = Ke^{-r\tau}\varphi(d_2)$ this is $S\varphi(d_1)\,\partial(d_1 - d_2)/\partial\sigma = S\varphi(d_1)\sqrt\tau$, since $d_1 - d_2 = \sigma\sqrt\tau$. It is positive, so the call price increases with volatility.
>
> For Worked example 18.8: $\varphi(-0.074473) = 0.397837$, so vega $= 100(0.397837)\sqrt{0.5} = 28.1314$ per unit of $\sigma$, or 0.2813 per volatility point. Estimate at 26%: $5.779936 + 0.01 \times 28.1314 = 6.0612$. The exact price is 6.061349: the linear estimate is off by about 0.0001.

> **Solution 18.13**
>
> As $\sigma \to 0$, $d_1$ and $d_2$ both tend to $+\infty$ if $\ln(S/K) + r\tau > 0$, i.e. $S > Ke^{-r\tau}$, and to $-\infty$ if $S < Ke^{-r\tau}$. So $C \to \max(S - Ke^{-r\tau}, 0)$. With $Ke^{-r\tau} = 102.9209$: for $S = 100$ the limit is 0, for $S = 110$ it is $7.0791$.
>
> Replication: with no volatility the stock grows deterministically to $Se^{r\tau}$. If that exceeds $K$ the call surely pays $Se^{r\tau} - K$, worth $S - Ke^{-r\tau}$ today; otherwise it surely pays nothing.
>
> As $S \to \infty$ with $\sigma > 0$ fixed, $d_1, d_2 \to +\infty$, so $N(d_1), N(d_2) \to 1$. Then $C - (S - Ke^{-r\tau}) = -S\big(1 - N(d_1)\big) + Ke^{-r\tau}\big(1 - N(d_2)\big) = -SN(-d_1) + Ke^{-r\tau}N(-d_2)$, which is the put price $P$; it lies between 0 and $Ke^{-r\tau}N(-d_2)$, which tends to 0. (Numerically, at $S = 300$ the difference is $3.5 \times 10^{-9}$.)

> **Solution 18.14**
>
> (a) $\ln S_T \sim N(m, v^2)$ with $m = \ln 100 + \ln 1.15$ and $v = \ln 1.3 = 0.262364$. By Corollary 4.5, $E[(S_T - 100)^+] = e^{m + v^2/2}N\big((m - \ln 100)/v + v\big) - 100\,N\big((m - \ln 100)/v\big)$. Here $e^{m + v^2/2} = 115e^{0.034418} = 119.0269$ and $(m - \ln 100)/v = 0.139762/0.262364 = 0.532702$. The result is 23.3520, and discounted at 4% it is $23.3520e^{-0.04} = 22.4363$.
>
> (b) $d_1 = (0 + (0.04 + 0.034418))/0.262364 = 0.283642$, $d_2 = 0.021278$, $C = 100(0.611658) - 100e^{-0.04}(0.508488) = 12.3108$.
>
> (c) The real-world calculation uses the stock's expected growth of about 19% a year ($119.03/100$), the risk-neutral one only 4%. The higher expected payoff is compensation for the stock's risk, and it is already reflected in the stock's price; the option, being replicable by the stock, inherits that price. Anyone selling the call at 22.44 could replicate it for 12.31.

> **Solution 18.15**
>
> Parity requires $C - P = 120 - 115e^{-0.02} = 120 - 112.722847 = 7.277153$; the quotes give $12.40 - 4.30 = 8.10$. The call is rich relative to the put by 0.822847.
>
> Arbitrage: sell the call (+12.40), buy the put (−4.30), buy the share (−120), borrow 112.722847. Net cash today: $12.40 - 4.30 - 120 + 112.722847 = 0.822847$. At maturity, share plus put minus call is worth exactly 115 in every state, which repays the loan $112.722847e^{0.02} = 115$.

> **Solution 18.16**
>
> Parity gives $P = C - S + Ke^{-r\tau}$. Each of $C$, $S$ and $Ke^{-r\tau}$ solves the Black–Scholes equation (Theorem 18.4 and Worked example 18.7), and the equation is linear, so $P$ solves it. Differentiating parity: $P_S = C_S - 1 = N(d_1) - 1 = -N(-d_1)$, and $P_{SS} = C_{SS}$. As $S \to 0$, $d_1, d_2 \to -\infty$, so $N(-d_2) \to 1$ and $SN(-d_1) \le S \to 0$; hence $P = Ke^{-r\tau}N(-d_2) - SN(-d_1) \to Ke^{-r\tau}$, the boundary condition of Section 18.9.

> **Solution 18.17**
>
> (a) $\ln(50/55) = -0.095310$, $(r + \sigma^2/2)\tau = 0.09125$, so $d_1 = -0.004060/0.35 = -0.011601$ and $d_2 = -0.361601$. $N(d_2) = 0.358825$ and $D = e^{-0.03}(0.358825) = 0.348220$.
>
> (b) With $h = 0.5$, $1/(2h) = 1$: one call at 54.5 (price 5.792966) minus one call at 55.5 (price 5.444717) costs 0.348249 per unit. For a \$1 million digital: buy 1,000,000 calls struck at 54.5 and sell 1,000,000 struck at 55.5, at a cost of about \$348,249 against the digital's \$348,220.
>
> (c) Near maturity the digital's value jumps from 0 to $e^{-r\tau}$ across the strike within a tiny range of $S$, so its delta $e^{-r\tau}\varphi(d_2)/(S\sigma\sqrt\tau)$ becomes huge near the strike and collapses to almost zero a little away from it; delta hedging would require trading very large share amounts on small moves. The call spread is set up once and needs no adjustment, and it does not depend on the model.

> **Solution 18.18**
>
> $\tau = 0.25$, $\sigma\sqrt\tau = 0.1$, $d_1 = (0 + (0.05 + 0.02)(0.25))/0.1 = 0.175$, $d_2 = 0.075$. $C_0 = 2.307499$, $\Delta = N(0.175) = 0.569460$, $\Gamma = \varphi(0.175)/(50 \times 0.1) = 0.392880/5 = 0.078576$.
>
> Position: long the call, short 0.569460 shares (28.473009), deposit $28.473009 - 2.307499 = 26.165511$.
>
> Exact: after one day ($\tau = 0.25 - 1/252$) at $S = 49.20$ the call is worth 1.857196, a change of $-0.450302$. The short shares gain $0.569460 \times 0.80 = 0.455568$. Interest is $0.05 \times 26.165511/252 = 0.005192$. Total $-0.450302 + 0.455568 + 0.005192 = 0.010457$.
>
> Approximation: $\tfrac12(0.078576)\big(0.64 - 0.04 \times 2500/252\big) = 0.039288 \times (0.64 - 0.396825) = 0.039288 \times 0.243175 = 0.009554$.
>
> The break-even move is $0.2 \times 50/\sqrt{252} = 0.6299$. The actual move of 0.80 (down, but direction does not matter) exceeded it, so the long-gamma position gained.

## 18.16 Summary

Option pricing rests on one principle: a claim that can be replicated by trading costs what the replicating portfolio costs. Applied to a forward, it gives the forward price $Se^{rT}$ with no model at all. Applied to a one-step tree, it gives a unique price for every claim, and that price can be written as a discounted expectation under the risk-neutral probability $p_{rn} = (S_0e^{r\,dt} - S_2)/(S_1 - S_2)$, under which the stock earns the riskless rate. The real-world probability, like the bookie's beliefs, does not enter.

In continuous time, with geometric Brownian motion and Itô's formula, the same argument gives the Black–Scholes equation. Its derivation removes the random term by holding $\partial f/\partial S$ shares, and the drift $\mu$ cancels. Every tradable derivative satisfies the equation; its final and boundary conditions select the contract; a change of variables turns it into the heat equation. Risk-neutral valuation, with the drift replaced by $r$, solves it for calls and puts in closed form.

- Discount factors $Z(t) = e^{-z(t)t}$ are bootstrapped from bond prices one maturity at a time; the constant $r$ of the model is a simplification of the yield curve.
- Replication principle: price = cost of the replicating portfolio. One step: $a = (f_1 - f_2)/(S_1 - S_2)$, $f_0 = e^{-r\,dt}\big(p_{rn}f_1 + (1 - p_{rn})f_2\big)$, and no arbitrage holds iff $0 < p_{rn} < 1$.
- Risk-neutral valuation: $f_t = e^{-r(T - t)}E_Q[f_T]$; under $Q$, $dS = rS\,dt + \sigma S\,dW$.
- Itô's formula: $df = f_t\,dt + f_S\,dS + \tfrac12f_{SS}\sigma^2S^2\,dt$, because $(dW)^2$ adds up like $dt$.
- Black–Scholes equation: $f_t + \tfrac12\sigma^2S^2f_{SS} + rSf_S - rf = 0$; the hedge is $a = f_S$; no dependence on $\mu$.
- Black–Scholes formula: $C = SN(d_1) - Ke^{-r\tau}N(d_2)$, $P = Ke^{-r\tau}N(-d_2) - SN(-d_1)$, with $d_{1,2} = \big(\ln(S/K) + (r \pm \sigma^2/2)\tau\big)/(\sigma\sqrt\tau)$; delta $N(d_1)$, exercise probability under $Q$ $N(d_2)$.
- A delta-hedged position earns about $\tfrac12\Gamma\big((\Delta S)^2 - \sigma^2S^2\Delta t\big)$: it bets on the size of moves, not their direction.
- Put–call parity $C - P = S - Ke^{-r\tau}$ is model-free and holds in market data; implied volatilities are not flat, so the lognormal model is only an approximation.
- A digital is worth $e^{-r\tau}N(d_2)$ in the model, and is replicated without any model by a tight call spread, whose price tends to $-\partial C/\partial K$.
- Beyond closed forms: finite differences, trees (an explicit scheme) and Monte Carlo.

Chapter 20 returns to the stochastic calculus used here and makes Itô's formula and stochastic differential equations rigorous.

## Sources

- MIT OpenCourseWare, *18.642 Topics in Mathematics with Applications in Finance*, Fall 2024, [course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).
- Lecture 21 slides: Vasily Strela, "Risk Neutral Valuation, Black-Scholes Equation" (18.642, Fall 2024). Used throughout: the yield-curve slide (Section 18.2), the two-horse race (18.3), forward, call and put payoffs and the replicating-portfolio slides (18.4), the one-step binomial tree and risk-neutral probability (18.5), the continuous-case risk-neutral valuation (18.6), lognormal dynamics and Itô's formula (18.6, 18.7), the derivation and properties of the Black–Scholes equation (18.8), boundary conditions and the heat equation (18.9), the call and put formulas and the risk-neutral density (18.10), numerical methods and conclusions (18.14), put–call parity with market data (18.12), and the digital option and call spread (18.13).
- Lecture 21 video transcript (Vasily Strela), 18.642 Fall 2024: the discussion of the yield curve's recent moves, the horse-race and forward replication arguments, the call-option replication with zero rates, the heuristic for the $\sqrt{dt}$ scaling, the "quick and dirty" derivation of Itô's formula and the student's question about $(dW)^2$, the riskless-portfolio derivation, the determination of the risk-neutral drift, the Apple and IBM parity plots and implied volatility, and the digital-option challenge.
- 18.642 Problem Set 2, Problem 2 (lognormal distribution and the expected call payoff): the formula used in Section 18.10 (proved in Chapter 4 as Corollary 4.5); Exercise 14 is adapted from part (e).
- Earlier chapters of this book used here: Chapter 1 (yield curve), Chapter 3 (one-period models and risk-neutral probabilities), Chapter 4 (lognormal expected payoff), Chapter 5 (martingales), Chapter 7 (discount factors and bootstrapping), Chapters 12 and 13 (Brownian motion and quadratic variation), Chapter 15 (volatility), Chapter 17 (simulation and jumps).
- Supplementary (author's additions, beyond the lecture): the bootstrapping algebra and worked numbers of Section 18.2; the two-step tree; the explicit change of variables and heat-kernel check of Section 18.9; Theorem 18.4 and its proof; the delta-hedging profit formula and Worked example 18.9; implied-volatility and vega calculations; the call-spread limit computation and overhedging remark of Section 18.13; the tree-convergence and Monte Carlo figures of Section 18.14; the remarks on Girsanov's and the Feynman–Kac theorems. The original paper is F. Black and M. Scholes, "The pricing of options and corporate liabilities", *Journal of Political Economy* 81 (1973), 637–654; R. C. Merton, "Theory of rational option pricing", *Bell Journal of Economics and Management Science* 4 (1973), 141–183.
