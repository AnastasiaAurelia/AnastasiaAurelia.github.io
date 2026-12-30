## 11.1 How much of each?

Suppose someone hands you 10,000 dollars and a list of things you could buy: cash, government bonds, a stock index fund, a handful of individual stocks, perhaps a stake in a start-up. You have to write down a percentage next to each item. That is the exercise Jake Xia opened Lecture 13 of 18.642 with, and it contains the whole subject of this chapter. Choosing *what* to buy is only half of investing. The other half is deciding *how much*, and that half is what **portfolio management** is about. Xia's own one-line summary of the lecture is that portfolio management is about how to size each investment.

Before any mathematics you need to ask yourself questions that no formula answers. The lecture lists them: what return do you need, how much loss can you tolerate, what is your edge, how many investments will you hold, and how will you size each one? It also asks for a time horizon. The lecturer says he left the horizon off the piece of paper on purpose, to see whether students would notice that a portfolio held for a day, a year or a century is a different problem.

The chapter follows the lecture in three movements.

1. **The setting.** Who invests, with what goals and constraints (Section 11.2). The running example is a university endowment.
2. **The classical mathematics.** Modern portfolio theory for two assets: how correlation changes risk, what the special cases look like, what happens when a risk-free asset is added, why leverage and risk parity follow, and why a portfolio must be rebalanced (Sections 11.3 to 11.6).
3. **Where the classical mathematics breaks.** Unreliable inputs, unstable optimisation, volatility as a poor definition of risk, a gain-loss measure that links quality to size, crowd behaviour that makes history non-repeatable, and power laws (Sections 11.7 to 11.10). The lecture flags these sections as the lecturer's own research, so we present them as the lecture's proposals and mark clearly where we add standard mathematics of our own.

The mathematics assumes only things you have met already: weights and long and short positions from Chapter 3, and expectation, variance, covariance and correlation from Chapter 4.

> **Key idea: portfolio construction is a sizing problem**
>
> Deciding the percentage to put in each investment is the same problem as asset allocation (sizing at the level of asset classes) and, with extra constraints on concentration and liquidity, the same problem as risk management. Every method in this chapter is a way of answering "how much?".

## 11.2 Objectives, constraints and the endowment model

### Comparing investments on one picture

To compare investments you need a common currency. Xia's first picture puts return on the vertical axis and volatility (the standard deviation of returns) on the horizontal axis, and places each kind of asset on it: cash near the bottom left, bonds just above, real assets, index funds and stocks higher and further right, private equity and venture capital highest and furthest right. A coin flip with no edge sits far to the right at a low return: lots of uncertainty, no reward. The lecture says this picture is a first pass that uses volatility as the measure of risk; Section 11.8 explains why that choice is questionable. The lecture labels the positions only qualitatively, so the picture carries no numbers.

### Objectives and constraints

The lecture states the objective as maximising return relative to volatility, written $\max(R/\sigma)$, and then lists constraints that a formula for $R/\sigma$ cannot see:

- Liquidity and spending needs: money you must be able to take out.
- Loss tolerance: drawdown, volatility, and the question "if 10,000 dollars became 5,000, would I stop?".
- Inflation and relative purchasing power: wealth is what you can buy, compared with what others can buy.
- Absolute return versus relative return, that is, return measured against a benchmark. Return above the benchmark is called **alpha** (Section 11.5 makes this precise by first removing the part of the return explained by moving with the benchmark).
- Asset-liability matching and cash flow. The lecturer says 2008 taught many asset owners that when a portfolio has a drawdown, the liabilities dominate the balance sheet and spending must be cut.
- Time horizon, and with it peer pressure and career risk: investors are compared year by year, even quarter by quarter, although a long-term investor should care about long-term returns.
- Restrictions on the universe, for example excluding fossil fuels.

### The endowment arithmetic

A person earns and spends most in mid-career and less at the two ends of life; the lecture draws this on a curve of income and spending against age. An endowment is different, because it is meant to last for ever. The lecture's setup is: 5% of the portfolio is spent each year, inflation is expected to be 3%, so the nominal return target is 8%, over a horizon longer than 10 years. The slide also lists liquidity of 30 to 40% of the annual operating budget, and the lecturer adds that roughly 40% of the operating budget now comes from endowment spending, because research grants from agencies and industry have been falling.

Why do 5% and 3% add to 8%? Let $W$ be the portfolio value at the start of a year, $s$ the spending rate (a fraction of $W$), $r$ the nominal return and $\pi$ the inflation rate. If the spending is taken from the beginning-of-year value, the portfolio at the end of the year is

$$
W(1 + r) - sW = W(1 + r - s).
$$

To keep its purchasing power the portfolio must grow as fast as prices, so we need $1 + r - s = 1 + \pi$, which gives $r = s + \pi$ exactly. With $s = 0.05$ and $\pi = 0.03$ the required return is $r = 0.08$. The lecture's "8%" is therefore this identity, not an estimate.

The convention matters a little. If spending is instead taken after the year's growth, so that the end value is $W(1 + r)(1 - s)$, the condition becomes $(1+r)(1-s) = 1+\pi$, so $r = 1.03/0.95 - 1 = 0.0842$, about 8.42%. Either way the lesson is the same: the endowment cannot park its money in safe assets and forget it, because the spending needs keep growing with prices.

> **Worked example 11.1: what a two-point shortfall does over a generation**
>
> Take the endowment above, spending 5% of the starting value each year, inflation 3%. In *real* terms (measured in today's purchasing power) the portfolio is multiplied each year by $(1 + r - s)/(1 + \pi)$.
>
> At the target $r = 0.08$ this is $1.03/1.03 = 1$: the real value never changes.
>
> Suppose the portfolio earns only $r = 0.06$. The yearly factor is $1.01/1.03 = 0.98058$, and after 30 years the real value is $0.98058^{30} = 0.5553$. A two-point shortfall, which feels small in any one year, cuts the real size of the fund by 44.5% over 30 years, and the spending, which is a fraction of a shrinking fund, shrinks with it.
>
> Now the 2008-style problem. Say the fund is 100 and the university is committed to spending 5. A 25% fall leaves 75, and the same 5 is now $5/75 = 6.67\%$ of the portfolio: the spending rate has risen without anyone deciding it. The lecture's point about asset-liability matching is that fixed liabilities do not shrink when assets do.

### The endowment model

The lecture then lists the markets an endowment can use: cash, government bonds, corporate bonds and credit products (whose issuers can default, so they pay more interest), macro and relative-value hedge funds, quantitative funds (trend-following CTAs and statistical arbitrage), long/short equity funds, multi-strategy platforms with many portfolio-manager teams, private equity (venture, growth, buyout), real estate and natural resources, and newer assets such as crypto, intellectual property and legal claims.

The lecturer describes the endowment model of today as a set of choices along several axes: external rather than internal managers (the lecturer says Harvard moved in this direction about seven years before the lecture), public and private markets, generalists and specialists, absolute and relative returns, mostly active with a minority of passive index holdings, and attention to peer comparison. Underneath sit the exposures that matter (equity beta, leverage, liquidity, downside protection) and the classification by asset class, region, strategy and sector. The process is **manager selection**, a bottom-up approach, and the slide poses its hardest question in four words: luck or skill?

The lecturer adds that endowments are tax-free, whereas a family office must plan capital gains and so tends to prefer long-term private equity to public equity.

> **Warning: a description, not a derivation**
>
> Nothing in this section is proved. It is a description of how one kind of institution frames the problem. Its value is to show that the "classic" optimisation problem that follows sits inside a much larger decision, with constraints that are not in the optimisation at all.

## 11.3 Two assets: return, variance and correlation

### The classic problem

The lecture states the classic portfolio construction problem in four lines. Assume you know your return objective and loss tolerance, and that you can predict each investment's return, volatility and correlation with the others. What percentage should go in each? The objective is to maximise portfolio return and minimise portfolio risk, where in the classic version risk means volatility.

The theory was developed in the 1950s, and the lecturer attributes it to Harry Markowitz, who received a Nobel Prize for it. We study it with two assets, as the lecture does, because everything can be drawn and every formula can be derived in a line or two.

### Notation

Asset 1 has expected return $R_1$ and volatility $\sigma_1$, asset 2 has $R_2$ and $\sigma_2$. The weights are $w_1$ and $w_2$ with $w_1 + w_2 = 1$ (Chapter 3: weights are fractions of the amount invested, and a negative weight is a short position). The correlation between the two returns is $\rho$, with $-1 \le \rho \le 1$. The portfolio's expected return is $R_p$ and its volatility is $\sigma_p$.

### The portfolio return and variance

The return of the portfolio is the weighted average of the returns, because the expectation of a sum is the sum of expectations (Chapter 4):

$$
R_p = w_1 R_1 + w_2 R_2 .
$$

For the variance we use the rule for the variance of a weighted sum, from Chapter 4. For random returns $X_1, X_2$,

$$
\operatorname{Var}(w_1 X_1 + w_2 X_2) = w_1^2 \operatorname{Var}(X_1) + w_2^2 \operatorname{Var}(X_2) + 2 w_1 w_2 \operatorname{Cov}(X_1, X_2),
$$

and by the definition of correlation, $\operatorname{Cov}(X_1, X_2) = \rho\,\sigma_1 \sigma_2$. Hence

$$
\sigma_p^2 = w_1^2 \sigma_1^2 + w_2^2 \sigma_2^2 + 2 w_1 w_2 \rho\, \sigma_1 \sigma_2 .
$$

The return is a plain average, but the risk is not: the cross term can be positive, zero or negative. That cross term is the entire mathematical content of diversification.

> **Worked example 11.2: two assets, one correlation**
>
> Asset 1 is a bond fund with $R_1 = 4\%$ and $\sigma_1 = 10\%$. Asset 2 is an equity fund with $R_2 = 10\%$ and $\sigma_2 = 20\%$. (These numbers are ours, chosen for easy arithmetic; the lecture gives no numerical values.) Take $\rho = 0.3$ and weights $w_1 = 0.6$, $w_2 = 0.4$.
>
> The return is $R_p = 0.6 \cdot 0.04 + 0.4 \cdot 0.10 = 0.024 + 0.040 = 0.064$, that is 6.4%.
>
> The variance has three terms. First, $w_1^2\sigma_1^2 = 0.36 \cdot 0.01 = 0.0036$. Second, $w_2^2\sigma_2^2 = 0.16 \cdot 0.04 = 0.0064$. Third, the cross term $2 w_1 w_2 \rho\sigma_1\sigma_2 = 2 \cdot 0.6 \cdot 0.4 \cdot 0.3 \cdot 0.10 \cdot 0.20 = 0.00288$.
>
> Their sum is $\sigma_p^2 = 0.01288$ and $\sigma_p = 0.11349$, about 11.35%.
>
> A sanity check: the weighted average of the two volatilities is $0.6 \cdot 10\% + 0.4 \cdot 20\% = 14\%$, and the portfolio volatility, 11.35%, is lower. Diversification has bought 2.65 percentage points of volatility at no cost in return.

## 11.4 The special cases and the efficient frontier

The lecture does not try to describe the whole curve at once. It looks first at the extreme correlations, because there the algebra collapses to straight lines.

### Perfect correlation, $\rho = 1$

If $\rho = 1$ the variance is a perfect square:

$$
\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\sigma_1\sigma_2 = (w_1\sigma_1 + w_2\sigma_2)^2 .
$$

When both weights are non-negative (no shorting), the square root is $\sigma_p = w_1\sigma_1 + w_2\sigma_2$: the volatility is the weighted average of the volatilities, just as the return is the weighted average of the returns. Using $w_1 = 1 - w_2$ and solving for the weight,

$$
\sigma_p = (1 - w_2)\sigma_1 + w_2\sigma_2 \quad\Longrightarrow\quad w_2 = \frac{\sigma_p - \sigma_1}{\sigma_2 - \sigma_1} \quad (\sigma_1 \ne \sigma_2).
$$

Substituting into the return gives $R_p = R_1 + (R_2 - R_1)\dfrac{\sigma_p - \sigma_1}{\sigma_2 - \sigma_1}$, a straight line in the $(\sigma_p, R_p)$ plane joining the two assets. No diversification is possible: you buy return and volatility at a fixed exchange rate. With our numbers, to get $\sigma_p = 14\%$ you need $w_2 = (0.14 - 0.10)/0.10 = 0.4$, and then $R_p = 0.04 + 0.4 \cdot 0.06 = 6.4\%$, which agrees with Worked example 11.2: the same weights at $\rho = 1$ give the full 14% instead of 11.35%.

### Perfect negative correlation, $\rho = -1$

If $\rho = -1$ the variance is again a perfect square, with a minus sign:

$$
\sigma_p^2 = (w_1\sigma_1 - w_2\sigma_2)^2, \qquad\text{so}\qquad \sigma_p = |w_1\sigma_1 - w_2\sigma_2| .
$$

The absolute value produces the two branches the lecturer mentions: one for $w_1\sigma_1 > w_2\sigma_2$ and one for $w_1\sigma_1 < w_2\sigma_2$. On each branch the return is still a straight function of $\sigma_p$. The two branches meet at the weight where the volatility is exactly zero, $w_1\sigma_1 = w_2\sigma_2$. With $w_2 = 1 - w_1$:

$$
w_1\sigma_1 = (1 - w_1)\sigma_2 \quad\Longrightarrow\quad w_1 = \frac{\sigma_2}{\sigma_1 + \sigma_2}, \qquad w_2 = \frac{\sigma_1}{\sigma_1 + \sigma_2}.
$$

With $\sigma_1 = 10\%$ and $\sigma_2 = 20\%$ this is $w_1 = 2/3$, $w_2 = 1/3$, and the portfolio return is $\tfrac23 \cdot 4\% + \tfrac13 \cdot 10\% = 6\%$ with *no risk at all*. Two risky assets have been combined into a riskless one. This is a feature of the algebra, not a realistic market: perfectly negatively correlated assets do not exist in practice, and a riskless 6% would be arbitraged against cash (Chapter 3). Its value is as a boundary: for weights between 0 and 1 (no shorting), $\sigma_p$ increases with $\rho$ because the cross term $2w_1w_2\rho\sigma_1\sigma_2$ does, so every real portfolio frontier lies between the $\rho = 1$ line and the $\rho = -1$ lines.

### Intermediate correlations, including $\rho = 0$

For $-1 < \rho < 1$ the frontier is a smooth curve bending to the left of the $\rho = 1$ line. At $\rho = 0$ the cross term vanishes and $\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2$. With our numbers and $w_1 = w_2 = 0.5$ we get $\sigma_p^2 = 0.25 \cdot 0.01 + 0.25 \cdot 0.04 = 0.0125$, $\sigma_p = 11.18\%$, again below the 15% average.

### The minimum-variance portfolio

Which weights give the smallest risk? Write $\sigma_p^2$ as a function of $w_1$ alone, using $w_2 = 1 - w_1$:

$$
\sigma_p^2(w_1) = w_1^2\sigma_1^2 + (1 - w_1)^2\sigma_2^2 + 2w_1(1 - w_1)\rho\sigma_1\sigma_2 .
$$

Differentiate and set the derivative to zero:

$$
2w_1\sigma_1^2 - 2(1 - w_1)\sigma_2^2 + 2(1 - 2w_1)\rho\sigma_1\sigma_2 = 0 .
$$

Collect the terms in $w_1$:

$$
w_1(\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2) = \sigma_2^2 - \rho\sigma_1\sigma_2 \quad\Longrightarrow\quad w_1^{\min} = \frac{\sigma_2^2 - \rho\sigma_1\sigma_2}{\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2}.
$$

The second derivative is $2(\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2)$. Since $\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2 \ge (\sigma_1 - \sigma_2)^2 \ge 0$ with equality only when $\rho = 1$ and $\sigma_1 = \sigma_2$, this is positive whenever the formula is defined, so the stationary point is a minimum.

Check with $\rho = 0$, $\sigma_1 = 10\%$, $\sigma_2 = 20\%$: $w_1^{\min} = 0.04/0.05 = 0.8$, and $\sigma_p = \sqrt{0.64 \cdot 0.01 + 0.04 \cdot 0.04} = \sqrt{0.008} = 8.94\%$, below the 10% volatility of the safer asset on its own. Check with $\rho = -1$: the formula gives $w_1 = \sigma_2(\sigma_2 + \sigma_1)/(\sigma_1 + \sigma_2)^2 = \sigma_2/(\sigma_1 + \sigma_2) = 2/3$, the zero-variance weight found above.

At $\rho = 0.3$ (Worked example 11.2) the formula gives $w_1^{\min} = (0.04 - 0.006)/(0.05 - 0.012) = 0.034/0.038 = 0.8947$, with $R_p = 4.63\%$ and $\sigma_p = 9.79\%$.

One more case deserves a warning. The numerator $\sigma_2^2 - \rho\sigma_1\sigma_2$ can exceed the denominator, in which case $w_1^{\min} > 1$ and the minimum-variance portfolio *shorts* asset 2. That happens exactly when $\rho > \sigma_1/\sigma_2$. With our numbers the threshold is $\rho = 0.5$: at $\rho = 0.6$, $w_1^{\min} = (0.04 - 0.012)/(0.05 - 0.024) = 1.0769$. The algebra is happy to recommend a short position; whether you can or should hold it is a constraint question, and Section 11.7 returns to it.

### The efficient frontier

As $w_1$ runs over its values, the points $(\sigma_p, R_p)$ trace a curve. The lecture calls the **upper part** of the curve, above the minimum-variance point, the **efficient frontier**: for the same risk you could get more return, so every point on the lower part is beaten by a point on the upper part. Any point on the efficient frontier is a candidate answer to the construction problem; which one you pick depends on your loss tolerance.

> **Key idea: correlation is the shape of the frontier**
>
> With fixed $R_1, R_2, \sigma_1, \sigma_2$, changing only $\rho$ changes only the cross term in $\sigma_p^2$. At $\rho = 1$ the frontier is a straight line (no diversification); as $\rho$ falls, it bows to the left; at $\rho = -1$ it reaches the vertical axis. The return line never moves: only the risk does.

The figure shows this for the numbers used above. The horizontal axis is volatility and the vertical axis is expected return; each curve is traced by letting the weight of the equity fund run from 0 to 1. Notice that all curves start and end at the same two points (the two assets alone), and that the more negative the correlation, the further left the curve bends.

<!-- visual:f11-1 -->

The interactive below lets you change the correlation, the weights and a risk-free rate and watch the portfolio move along the curve. Try to find the minimum-variance weight by eye, then compare it with the formula, and push the correlation above $\sigma_1/\sigma_2$ to see the minimum-variance weight leave the interval $[0, 1]$.

<!-- visual:i11-1 -->

## 11.5 A risk-free asset: the capital allocation line, leverage and risk parity

### Adding cash to a portfolio

So far both assets were risky. Now let asset 1 be a **risk-free asset** with return $R_f$ and volatility $\sigma_1 = 0$: think of cash or a short-term government bill. The lecture treats this as another special case. If $\sigma_1 = 0$ the cross term in the variance vanishes whatever the correlation is (it contains $\sigma_1$), and

$$
\sigma_p^2 = w_2^2\sigma_2^2 \quad\Longrightarrow\quad \sigma_p = w_2\sigma_2 \quad (w_2 \ge 0), \qquad w_2 = \frac{\sigma_p}{\sigma_2}.
$$

Substituting into $R_p = (1 - w_2)R_1 + w_2R_2$ gives $R_p = R_1 + (R_2 - R_1)\sigma_p/\sigma_2$: a straight line again, whose slope is the extra return per unit of volatility.

Apply this to a risky *portfolio* P that you have already constructed, with return $R_p$ and volatility $\sigma_p$, and mix it with cash. Put a fraction $x$ in P and $1 - x$ in cash. Then

$$
R = R_f + x(R_p - R_f), \qquad \sigma = x\,\sigma_p, \qquad\text{so}\qquad R = R_f + \sigma\,\frac{R_p - R_f}{\sigma_p}.
$$

This line through the points $(0, R_f)$ and $(\sigma_p, R_p)$ is the **capital allocation line**. Its slope is the **Sharpe ratio**,

$$
\mathrm{SR} = \frac{R_p - R_f}{\sigma_p},
$$

the excess return over cash per unit of volatility. On the capital allocation line, a larger Sharpe ratio means a steeper line, which means more return for the same risk, wherever you stand on it. The lecture's picture: draw the line from $R_f$ on the vertical axis so that it just touches the efficient frontier of risky assets. The point of contact is the risky portfolio with the highest Sharpe ratio, and the line then lies above the old frontier everywhere except at that point. Adding cash has improved the set of choices.

### Alpha and beta

When the portfolio is compared with a benchmark, such as an index, the lecture writes the excess return as

$$
R_p - R_f = \alpha + \beta\,(R_{BM} - R_f), \qquad \beta = \frac{\rho\,\sigma_p}{\sigma_{BM}},
$$

where $R_{BM}$ and $\sigma_{BM}$ are the benchmark's return and volatility and $\rho$ is the correlation between the portfolio and the benchmark. The term $\beta(R_{BM} - R_f)$ is the part of the excess return explained by simply moving with the benchmark; the leftover $\alpha$ is the return in excess of that, the lecture's "relative return" and a measure of skill. The same regression appears in Chapter 6 as the CAPM regression.

> **Worked example 11.3: cash, leverage and beta**
>
> Let $R_f = 2\%$, and let P have $R_p = 8\%$ and $\sigma_p = 10\%$. Then $\mathrm{SR} = (0.08 - 0.02)/0.10 = 0.6$.
>
> Hold 50% in P and 50% in cash ($x = 0.5$): $R = 0.02 + 0.5 \cdot 0.06 = 5\%$, $\sigma = 5\%$, and the slope is $(0.05 - 0.02)/0.05 = 0.6$.
>
> **Leverage.** Borrow 100% of your capital at the risk-free rate and put 200% in P, so $w_1 = -100\%$ for cash and $w_2 = 200\%$ for P, with $x = 2$. Then $\sigma = 2\sigma_p = 20\%$ and $R = 2R_p - R_f = 0.16 - 0.02 = 14\%$ (the borrowing pays $R_f$, so we subtract it once; as a check, $R_f + 2(R_p - R_f) = 0.02 + 0.12 = 14\%$). The Sharpe ratio is $(0.14 - 0.02)/0.20 = 0.6$, unchanged: leverage moves you along the line, not off it.
>
> **Beta.** Suppose the benchmark has $\sigma_{BM} = 16\%$ and $R_{BM} = 7\%$, and P has correlation $\rho = 0.8$ with it. Then $\beta = 0.8 \cdot 0.10/0.16 = 0.5$, and $\alpha = (R_p - R_f) - \beta(R_{BM} - R_f) = 0.06 - 0.5 \cdot 0.05 = 3.5\%$.

Two limitations hide in this example. Borrowing at the risk-free rate is an assumption: real borrowers pay more than $R_f$, which tilts the line downward beyond $x = 1$. And a leveraged portfolio multiplies losses as well as gains. The lecture states only the algebra (borrow 100%, hold 200%).

### Beyond the course: which risky portfolio does the line touch?

The lecture shows the tangent point on a picture and does not derive it. Here is the standard derivation. For two risky assets with expected returns $\mu = (R_1, R_2)^\top$, covariance matrix $\Sigma$ and weights $w$ summing to 1, maximise

$$
\mathrm{SR}(w) = \frac{w^\top(\mu - R_f\mathbf 1)}{\sqrt{w^\top\Sigma w}} .
$$

Write $m = \mu - R_f\mathbf 1$ for the vector of excess returns. Setting the gradient with respect to $w$ to zero gives $m/\sigma_p - (w^\top m)\,\Sigma w/\sigma_p^3 = 0$, so $\Sigma w$ is proportional to $m$. Therefore the tangent portfolio has weights proportional to $\Sigma^{-1}m$:

$$
w^{\text{tan}} = \frac{\Sigma^{-1}(\mu - R_f\mathbf 1)}{\mathbf 1^\top\Sigma^{-1}(\mu - R_f\mathbf 1)} .
$$

(Scaling $w$ does not change $\mathrm{SR}$, so the normalisation $\mathbf 1^\top w = 1$ can be imposed afterwards. This also requires $\mathbf 1^\top\Sigma^{-1}m \ne 0$ and positive excess return of the portfolio.) We need this formula in Section 11.7 to show how fragile the answer is.

### Risk parity

The lecture's two-asset examples are the 60/40 equity/bond reference portfolio and the **levered risk parity portfolio**: a levered bond allocation chosen so that equity and bonds contribute equal risk. Let us make "contribution to risk" precise. Since $\sigma_p^2 = w^\top\Sigma w = \sum_i w_i(\Sigma w)_i$, we can split the variance into pieces, and define asset $i$'s **risk contribution** as $\mathrm{RC}_i = w_i(\Sigma w)_i/\sigma_p$, so that $\sum_i \mathrm{RC}_i = \sigma_p$. (This is the standard definition, ours rather than the lecture's.) For two assets,

$$
\mathrm{RC}_1 = \frac{w_1(w_1\sigma_1^2 + w_2\rho\sigma_1\sigma_2)}{\sigma_p}, \qquad \mathrm{RC}_2 = \frac{w_2(w_2\sigma_2^2 + w_1\rho\sigma_1\sigma_2)}{\sigma_p}.
$$

Set $\mathrm{RC}_1 = \mathrm{RC}_2$ and multiply by $\sigma_p$. The cross terms $w_1w_2\rho\sigma_1\sigma_2$ are the same on both sides and cancel, leaving $w_1^2\sigma_1^2 = w_2^2\sigma_2^2$, that is $|w_1|\sigma_1 = |w_2|\sigma_2$. Taking both weights positive (a long position in each asset, which is what risk parity means),

$$
\frac{w_1}{w_2} = \frac{\sigma_2}{\sigma_1}.
$$

For two assets, equal risk contribution means weights inversely proportional to volatility, whatever the correlation. Bonds have lower volatility than equity, so a risk parity portfolio holds more bonds than equity, and because the bonds are less volatile it then needs leverage to reach a decent return. That is the lecture's remark that risk parity borrows to hold more bonds.

> **Worked example 11.4: 60/40 versus risk parity**
>
> Equity: $\sigma_e = 15\%$. Bonds: $\sigma_b = 6\%$. Correlation $\rho = 0.1$. (Illustrative numbers of ours.)
>
> **60/40.** Variance: $0.36 \cdot 0.0225 + 0.16 \cdot 0.0036 + 2 \cdot 0.6 \cdot 0.4 \cdot 0.1 \cdot 0.15 \cdot 0.06 = 0.0081 + 0.000576 + 0.000432 = 0.009108$, so $\sigma_p = 9.54\%$. The equity share of the variance is $w_e(\Sigma w)_e/\sigma_p^2 = 0.6\,(0.6 \cdot 0.0225 + 0.4 \cdot 0.1 \cdot 0.15 \cdot 0.06)/0.009108 = 0.008316/0.009108 = 91.3\%$. A "balanced" 60/40 portfolio takes about 91% of its risk from equity.
>
> **Risk parity.** The weights satisfy $w_e/w_b = 6/15$, so $w_e = 6/21 = 2/7 = 28.57\%$ and $w_b = 5/7 = 71.43\%$. The variance is $(2/7)^2 \cdot 0.0225 + (5/7)^2 \cdot 0.0036 + 2 \cdot (2/7)(5/7) \cdot 0.1 \cdot 0.15 \cdot 0.06 = 0.0018367 + 0.0018367 + 0.0003673 = 0.0040408$, so $\sigma_p = 6.357\%$. Each asset contributes exactly half: $\mathrm{RC}_e = \mathrm{RC}_b = 3.178\%$.
>
> To raise the volatility to 10% scale the whole portfolio by $0.10/0.06357 = 1.573$: 44.9% equity, 112.4% bonds, and $-57.3\%$ cash (a loan). That is the "levered bond allocation".

## 11.6 Rebalancing: the only free lunch

The lecture's most practical lesson is a small calculation. Take two assets and start with 50% in each. In year 1, asset 1 doubles ($+100\%$) and asset 2 halves ($-50\%$). In year 2 it is the other way round: asset 1 halves and asset 2 doubles. The two assets are as negatively correlated as they could be, and each ends exactly where it started.

**Without rebalancing.** Start with 1. Year 1: asset 1 is worth $0.5 \cdot 2 = 1.00$, asset 2 is worth $0.5 \cdot 0.5 = 0.25$. The portfolio is worth 1.25, a gain of $+25\%$. The weights have drifted to $1.00/1.25 = 80\%$ and $0.25/1.25 = 20\%$. In year 2 the 80% in asset 1 halves and the 20% in asset 2 doubles: $0.8 \cdot (-0.5) + 0.2 \cdot 1 = -0.2$, so the portfolio loses 20%, to $1.25 \cdot 0.8 = 1.00$. Over two years the return is exactly 0%.

**With rebalancing.** At the end of year 1, sell some of asset 1 and buy asset 2 to return to 50/50: 0.625 in each. In year 2 the portfolio earns $0.5 \cdot (-0.5) + 0.5 \cdot 1 = +25\%$ again, reaching $1.25 \cdot 1.25 = 1.5625$. The two-year return is $+56.25\%$, the lecture's "$+25\%$ two years in a row" compounded.

<!-- visual:f11-2 -->

The figure shows the portfolio value in the two cases, with the value of each asset sleeve. Notice that the lecture's drift to 80/20 is what ruins the second year: the portfolio is now concentrated in the asset that has just risen, exactly the one about to fall.

The lecturer raises the objection himself: isn't this a bet on mean reversion? If you think the assets are trending, you should not rebalance. The answer is about the *basis of the original sizing*. Equal weights mean you judged the two assets to have the same probability distribution of returns and the same risk. At the end of year 1 you must ask whether that judgement still holds. If it does, there is no reason to leave the weights at 80/20, and rebalancing back to equal is simply keeping to your own view. If you now believe asset 1 will keep outperforming, you may choose unequal weights, but that is a new view, not a failure to rebalance. The lecture's summary line is that diversification is the only free lunch, but you must rebalance to eat it.

> **Beyond the course: when rebalancing loses**
>
> Let asset 1 rise 50% in each of two years and asset 2 stay flat. Buy-and-hold from 50/50: asset 1 grows to $0.5 \cdot 1.5^2 = 1.125$, asset 2 stays at 0.5, for a total of 1.625, a return of 62.5%. Rebalancing to 50/50 after year 1: year 1 gives 1.25, year 2 gives $1.25 \cdot (0.5 \cdot 1.5 + 0.5) = 1.5625$, a return of 56.25%. Rebalancing cost 6.25 percentage points because it kept selling a trend. This is the lecturer's caveat in numbers: rebalancing is a position on the distribution of returns, not a law of nature. (We ignore trading costs and taxes in both cases; they only make frequent rebalancing less attractive.)

## 11.7 Limits of modern portfolio theory: the inputs and the optimiser

The lecturer then turns around and criticises what he has just taught. One slide lists the first difficulties: confidence in the inputs, and the instability of the optimisation. Two further issues, which he numbers 1 and 2, follow: volatility as a measure of risk (Section 11.8) and the prediction of the future from the past (the end of this section). (The slide's heading reads "Model Portfolio Theory", a typographical slip for "Modern"; the outline slide and the transcript say "modern".)

### Confidence in the capital market assumptions

The calculation needs the capital market assumptions: returns, volatilities, and the correlation matrix. For $n$ assets that is $n$ returns, $n$ volatilities and $n(n-1)/2$ correlations. For $n = 10$ asset classes this is $10 + 10 + 45 = 65$ numbers; for $n = 15$ it is $15 + 15 + 105 = 135$. The lecture says that with 10 to 15 asset classes the optimisation is very hard, so people reduce them to 3 to 5 big risk factors (equity, bonds, plus perhaps inflation, currency or credit), or, at a finer level, to 50 or even hundreds of factors; this is a way of grouping investments to make the optimisation easier (Chapter 8 develops one systematic way to do this, principal components).

### Instability of mean-variance optimisation

The lecture says that mean-variance optimisation often has an unlimited number of solutions, needs artificial constraints to bound them, and is very sensitive to small changes in the assumptions. We can see both effects with the tangent-portfolio formula of Section 11.5.

**Sensitivity.** Take two risky assets with $\sigma_1 = 15\%$, $\sigma_2 = 16\%$, $R_f = 2\%$, $R_1 = 6\%$, and let $R_2$ vary by a tiny amount. For a nearly redundant pair, $\rho = 0.9$, the tangent weights from $\Sigma^{-1}(\mu - R_f\mathbf 1)$ are:

| $R_2$ | weight of asset 1 | weight of asset 2 |
|---|---|---|
| 6.0% | 81.6% | 18.4% |
| 6.5% | 25.9% | 74.1% |
| 7.0% | −27.3% | 127.3% |

A half-percentage-point change in one forecast, well inside any forecasting error, moves the recommendation from "mostly asset 1" to "mostly asset 2", and a full point produces a short position of 27% in asset 1. With $\rho = 0$ and the same forecasts the weights change only from 53.2/46.8 to 50.3/49.7 to 47.7/52.3. The cause is the inverse covariance matrix: for two assets, $\det\Sigma = \sigma_1^2\sigma_2^2(1 - \rho^2)$, which goes to zero as $\rho \to 1$, so $\Sigma^{-1}$ is large and magnifies small differences in the forecasts. Highly correlated assets are exactly the assets whose forecast differences carry the least reliable information.

**Unlimited solutions.** Suppose a third asset has, in every state, exactly the average of the returns of assets 1 and 2 (a fund of the two). Weights $(1/3, 1/3, 1/3)$ and $(1/2, 1/2, 0)$ give identical portfolio returns in every state, hence identical mean and variance, and so does any weight vector $(1/3, 1/3, 1/3) + t\,(1, 1, -2)$, where the direction $(1, 1, -2)$ sums to zero and has zero return in every state. The optimiser has a whole line of equally good answers. Real data produce the same effect approximately: a sample covariance matrix built from fewer return observations than assets is singular, and a nearly singular one makes a nearly flat direction in which tiny noise picks the answer. The usual remedy is *artificial constraints*, such as no short selling or a cap of 30% on each position. These work, but then the answer is shaped by the constraints you chose and not by the data.

> **Worked example 11.5: how much does one forecast matter?**
>
> Use two assets with $\sigma_1 = \sigma_2 = 20\%$, correlation $\rho = 0.8$, $R_f = 1\%$, $R_1 = 5\%$.
>
> If $R_2 = 5\%$ as well, the two assets are indistinguishable and the weights are $50\%/50\%$ by symmetry.
>
> If $R_2 = 6\%$, the excess returns are $m = (0.04, 0.05)$ and $\Sigma = 0.04\begin{bmatrix}1 & 0.8\\0.8 & 1\end{bmatrix}$. Then $\Sigma^{-1}m$ is proportional to $\begin{bmatrix}1 & -0.8\\-0.8 & 1\end{bmatrix}\begin{bmatrix}0.04\\0.05\end{bmatrix} = \begin{bmatrix}0.04 - 0.04\\-0.032 + 0.05\end{bmatrix} = \begin{bmatrix}0\\0.018\end{bmatrix}$. The weights are $(0\%, 100\%)$.
>
> A one-percentage-point change in the forecast for asset 2 moved the optimal portfolio from half-and-half to everything in asset 2. At $\rho = 0.99$ with $R_2$ rising from 5.0% to 5.1% (a tenth of a percentage point) the weights go from 50/50 to $-72.8\%$ and $+172.8\%$.

### Can the past predict the future?

The lecture's MPT issue number 2 asks how return, volatility and correlation estimates can be formed from past data at all. The lecturer describes the usual thinking process: observe, collect measurable data, extract information or patterns, build a model with inputs, conditions and outputs, predict, repeat the observation, calibrate; and, once you are good enough, control the conditions to get the outcome you want. This works in physics and engineering. Finance adds human behaviour. Are historical patterns *stationary*, that is, do they repeat? Human beings crowd and adapt, so a pattern that is observed and exploited changes. The rest of the chapter makes this concrete.

> **Warning: what has and has not been shown**
>
> The lecture argues that capital market assumptions are unreliable and the optimiser is unstable; the numbers above show the second by calculation, but they do not show how large forecast errors are in practice. That is an empirical question the lecture only raises. It also does not claim MPT is useless: the lecturer presents the mathematics as a way to see what portfolio theory is about, and then says that a lot of it needs improving in practice.

## 11.8 Volatility is not risk: the gain-loss ratio and sizing

### The problem

Volatility is the standard deviation: the width of the spread of outcomes, up *and* down. It cannot tell a good surprise from a bad one. The lecturer's example is a long position in an out-of-the-money call option. If you own it, you want volatility to go up, because a bigger spread of the underlying price makes a big payoff more likely while your loss is capped at the premium. If you are *short* the option, you want volatility to go down. Higher volatility is a source of profit for one holder and a source of danger for the other, so "volatility = risk" cannot be right for both.

The Sharpe ratio divides excess return by volatility, so it inherits the problem. The Sortino ratio, mentioned in the lecture, separates upside from downside deviations and so recognises skew, but, the lecturer says, it still gives no sizing, and sizing is the question we must answer. The lecture lists three complaints: volatility is a poor measure of risk because it ignores skew; the Sharpe ratio suffers likewise; and sizing is not directly linked to the quality of the investment.

### Definition: expected gain and expected loss

The lecture's replacement compares investments through two positive numbers.

> **Definition (expected gain and expected loss)**
>
> Let $X$ be the profit-and-loss of an investment over the horizon (in return or in money), with density $f$, and let $\tau$ be a target, with $\tau = 0$ unless you specify otherwise. The **expected gain** and **expected loss** are $G = \int_{\tau}^{\infty} (x - \tau) f(x)\,dx = E[(X - \tau)^+]$ and $L = \int_{-\infty}^{\tau} (\tau - x) f(x)\,dx = E[(X - \tau)^-]$.
>
> Here $a^+ = \max(a, 0)$ and $a^- = \max(-a, 0)$. Both numbers are non-negative. For a discrete distribution replace the integrals by sums of probability times payoff.

The two numbers split the expected value: $G - L = E[X] - \tau$, the expected excess return. They also split the spread: $G + L = E|X - \tau|$, a measure of total movement. The lecture's measure of quality is

$$
\frac{G - L}{G + L} = 1 - \frac{2L}{G + L} .
$$

It is defined whenever $G + L > 0$, that is, unless $X = \tau$ with certainty (then there is no movement at all and the ratio is $0/0$). It is a number between $-1$ (all movement is loss) and $+1$ (no loss at all), it has no units, and it is unchanged if every payoff is multiplied by the same positive constant, since both $G$ and $L$ scale together. In the plane with $L$ on the horizontal axis and $G$ on the vertical axis, the line $G = L$ at 45 degrees is zero expected return; you never want an investment below it; and among investments above it, the ratio $(G - L)/(G + L)$ increases with the slope $G/L$ of the line from the origin. The lecture replaces "return versus volatility" by "gain versus loss" and asks us to maximise $G$ while minimising $L$.

### Why it is a sizing number

The lecturer says that this expression is exactly the sizing percentage in Kelly's criterion for binary betting. We can check this in the cleanest case, an even-money bet. A coin comes up winning with probability $p$ and losing with probability $q = 1 - p$, and you bet a fraction $f$ of your wealth, winning or losing that fraction. After one bet your wealth is multiplied by $1 + f$ or $1 - f$. Kelly's criterion maximises the expected logarithm of wealth:

$$
g(f) = p\ln(1 + f) + q\ln(1 - f), \qquad g'(f) = \frac{p}{1 + f} - \frac{q}{1 - f} = 0 \;\Longrightarrow\; p(1 - f) = q(1 + f) \;\Longrightarrow\; f = p - q .
$$

For a unit stake the expected gain is $G = p$ and the expected loss is $L = q$, so $(G - L)/(G + L) = (p - q)/1 = p - q$: the Kelly fraction. The ratio is bounded by $-1$ and $+1$, which is why it can be read directly as a position size: $+1$ is fully long, $-1$ is fully short.

> **Beyond the course: only the even-money case**
>
> If a win pays $b$ per unit staked and a loss costs 1, Kelly's fraction is $f = p - q/b$, but $G = pb$, $L = q$ gives $(G - L)/(G + L) = (pb - q)/(pb + q)$. For $p = 0.6$ and $b = 2$ these are $0.6 - 0.4/2 = 0.4$ and $(1.2 - 0.4)/(1.2 + 0.4) = 0.5$. They are different, so we read the lecture's statement as the even-money (symmetric payoff) case, and use the ratio as a bounded quality score that is *linked to* sizing, not as a general formula that replaces Kelly.

### Worked examples

> **Worked example 11.6: same Sharpe ratio, different quality**
>
> Investment X (think of a long out-of-the-money call, premium included in the result) loses 1 with probability 0.8 and gains 5 with probability 0.2. Investment Y has the mirror-image shape: it gains 1.4 with probability 0.8 and loses 4.6 with probability 0.2 (a short option position).
>
> Both have mean $0.2$. Deviations from the mean are $-1.2$ and $+4.8$ for X, and $+1.2$ and $-4.8$ for Y, so both have variance $0.8 \cdot 1.44 + 0.2 \cdot 23.04 = 1.152 + 4.608 = 5.76$ and standard deviation 2.4. The Sharpe ratio (with zero risk-free rate) is $0.2/2.4 = 0.0833$ for both. The Sharpe ratio cannot tell them apart.
>
> Now compute gain and loss. For X: $G = 0.2 \cdot 5 = 1.0$, $L = 0.8 \cdot 1 = 0.8$, so $(G - L)/(G + L) = 0.2/1.8 = 0.111$. For Y: $G = 0.8 \cdot 1.4 = 1.12$, $L = 0.2 \cdot 4.6 = 0.92$, so $(G - L)/(G + L) = 0.2/2.04 = 0.098$. Y has the same mean but more of its movement is loss. The ratio ranks X above Y, and the difference shows up directly in a sizing score: 0.111 against 0.098.
>
> **Higher volatility, better investment.** Compare X with investment C that loses 1 with probability 0.8 and gains *6* with probability 0.2. C loses exactly as much and as often as X and wins more, so it is better in every respect. Its mean is $0.4$, its variance is $0.8 \cdot 1.96 + 0.2 \cdot 31.36 = 7.84$, and its volatility is $2.8$, which is *higher* than the 2.4 of X. A rule that treated lower volatility as lower risk would call C riskier. The gain-loss numbers are $G = 1.2$, $L = 0.8$, ratio $0.4/2.0 = 0.2$, and the loss budget $L$ is unchanged: that is what the lecture means by saying that the expected loss is what you need to budget and control.
>
> (Beyond the course: the growth-optimal fractions $f$ that maximise $E\ln(1 + fX)$ are 0.040 for X and 0.031 for Y, ranking them in the same order. The two criteria are different, but they agree here.)

> **Worked example 11.7: a normal distribution, and what the new ratio adds**
>
> If the profit is normal, $X \sim N(\mu, \sigma^2)$ with $\tau = 0$, then with $d = \mu/\sigma$ and $\Phi$, $\varphi$ the standard normal CDF and density (Chapter 4), $G = \mu\,\Phi(d) + \sigma\,\varphi(d)$ and $L = -\mu\,\Phi(-d) + \sigma\,\varphi(d)$.
>
> These are the expected positive and negative parts of $X$, the same calculation as an expected call payoff (Chapter 4) with strike 0. Write $X = \mu + \sigma Z$ with $Z$ standard normal. Then $X > 0$ exactly when $Z > -d$, so $G = \int_{-d}^{\infty}(\mu + \sigma z)\varphi(z)\,dz = \mu\,P[Z > -d] + \sigma\int_{-d}^{\infty} z\varphi(z)\,dz$. The first probability is $\Phi(d)$ by symmetry, and since $\varphi'(z) = -z\varphi(z)$ the integral is $[-\varphi(z)]_{-d}^{\infty} = \varphi(-d) = \varphi(d)$. That gives $G$; then $L = G - E[X] = G - \mu = -\mu(1 - \Phi(d)) + \sigma\varphi(d) = -\mu\,\Phi(-d) + \sigma\varphi(d)$. Check: $G - L = \mu(\Phi(d) + \Phi(-d)) = \mu$. For $\mu = 0.02$, $\sigma = 0.10$ ($d = 0.2$): $G = 0.05069$, $L = 0.03069$, $G - L = 0.02$, and $(G - L)/(G + L) = 0.02/0.08138 = 0.2458$.
>
> The ratio equals $d/h(d)$ with $h(d) = d(2\Phi(d) - 1) + 2\varphi(d)$, a function of $d$ only, and it increases with $d$ (Exercise 14). Here $d = \mu/\sigma$ is the Sharpe ratio measured against the target (with target $\tau = R_f$ and $X$ the return, the same argument applies to $X - R_f$). So for normally distributed returns the new ratio ranks investments in the same order as the Sharpe ratio, and nothing new is learned. The difference is in skewed distributions like those of Worked example 11.6.

### Combining investments and measuring in practice

Both $G$ and $L$ are expectations of parts of a distribution, so the lecturer says they require no more work than return and standard deviation: you estimate the two halves of the distribution rather than the whole. With history of $n$ observations $x_1, \dots, x_n$, the sample versions are $\hat G = \frac1n\sum_i \max(x_i - \tau, 0)$ and $\hat L = \frac1n\sum_i \max(\tau - x_i, 0)$: the total of the gains and the total of the losses, each divided by the number of *all* observations, not by the number of winning or losing days. (Dividing by the number of winning days would give the average size of a win, which ignores how often you win.) In the ratio the $1/n$ cancels, so only the totals matter. For five days with profits $+120, -80, +50, -30, +10$ the totals are 180 gains and 110 losses, so $\hat G = 36$, $\hat L = 22$, and the ratio is $(180 - 110)/(180 + 110) = 0.2414$. (This is also how the lecture's investment game scores a student: add up daily gains and daily losses and compute $(G - L)/(G + L)$.)

The catch is combination. Return and variance of a portfolio follow from the two assets' means and covariance by the formulas of Section 11.3. $G$ and $L$ do not combine so simply: they depend on the *joint* distribution, and the portfolio's gain is not the weighted average of the assets' gains. Take two assets whose profits are exactly opposite, one earns $+1$ when the other loses 1, each with probability one half. Each has $G = L = 0.5$, but the 50/50 portfolio always earns 0, so $G = L = 0$, not 0.5 (and its ratio is $0/0$, undefined: a riskless, returnless position). The lecturer adds that the combined $G$ and $L$ are path dependent when investments are held together over time, so one usually has to simulate (Monte Carlo) the portfolio outcomes. That is not more work than estimating a covariance matrix, he says, but it is not a closed formula.

### Expected loss versus worst loss

In the questions at the end of the lecture, the lecturer says that risk measurement should focus on downside protection, and that expected loss is the better quantity for *sizing*, because a portfolio built entirely on the worst case would not do anything at all, while the worst case, which may be several standard deviations away, must still be known in case something happens. (Chapter 9 studies tail measures such as Value at Risk and Expected Shortfall; $L$ here is the expected shortfall below a target *weighted by the whole distribution*, not conditional on a tail event.) He also notes that stop-losses on trading platforms are set close, often closer than the expected loss, in order to give the manager an asymmetric payoff: small losses are cut, wins are let run. A manager paid a share of profit but not bearing losses holds, in his phrase, a free call option.

<!-- visual:f11-3 -->

The figure puts the examples on the gain-loss plane. Each point is an investment, its horizontal position is its expected loss and its vertical position is its expected gain. Notice that X and Y lie on different lines through the origin although the Sharpe ratio sees no difference between them, and that C lies above X at the same horizontal position: same loss budget, more gain.

## 11.9 Crowd behaviour: when the past stops repeating

### The problem

Section 11.7 raised the question whether historical patterns repeat. The lecturer's answer starts from the observation that markets are made of agents who watch each other. He shows a video of birds or bats that form group patterns without a leader: each animal watches its neighbours and adjusts, and the group displays a pattern. A market is similar, except that there is a *central observation* everyone can see, the price. He also recalls the Millennium Bridge in London, which swayed on its first day; people adjusted their steps to keep their balance, became synchronised, and made the sway larger. Panic feeding on panic or greed feeding on greed can form bubbles and crashes in the same way, independently of the fundamentals of the economy or of a company.

### The feedback loop

The lecture draws the interaction of agents, observation and an external force as a loop. Our reading of the slide and the transcript is the following model.

- $O$ is the observation (the price). Its change is the sum of the agents' actions, each weighted by the agent's **power** $A_i$: $\Delta O = \sum_i A_i\,\Delta S_i$.
- $S_i$ is agent $i$'s action. Its change responds to three things: the observation through the **reactive function** with coefficient $B_i$, an external force $E$ with response coefficient $C_i$, and a random noise term $\varepsilon_i$: $\Delta S_i = B_i\,\Delta O + C_i\,\Delta E + \varepsilon_i$.
- In a **rational state** an agent takes a low value from a set $\{B_L\}$ (little reaction to the observation). When the observation changes by a lot, agents move to the **reactive state** and take high values $\{B_H\}$. $N_H$ is the number of agents in the reactive state out of $N$.

(The extracted slide shows these formulas only as garbled symbols, so the signs and subscripts above are our reconstruction from the transcript's verbal description, not a transcription.)

### The feedback gain

Substitute the second equation into the first:

$$
\Delta O = \sum_i A_i\big(B_i\,\Delta O + C_i\,\Delta E + \varepsilon_i\big) = g\,\Delta O + \sum_i A_i\big(C_i\,\Delta E + \varepsilon_i\big), \qquad g = \sum_i A_iB_i .
$$

Collect the $\Delta O$ terms:

$$
(1 - g)\,\Delta O = \sum_i A_i\big(C_i\,\Delta E + \varepsilon_i\big) \quad\Longrightarrow\quad \Delta O = \frac{1}{1 - g}\sum_i A_i\big(C_i\,\Delta E + \varepsilon_i\big) \quad (g \ne 1).
$$

This says the same thing as a chain reaction: a shock $u$ moves the price, agents react to the move and add $g\,u$, they react to that and add $g^2u$, and so on. The total $u(1 + g + g^2 + \cdots)$ is finite and equals $u/(1-g)$ if $|g| < 1$, and grows without bound if $g \ge 1$. The factor $1/(1 - g)$ is the **amplification**, and it is meaningful only for $0 \le g < 1$ (the case of the examples below, where all the $A_i$ and $B_i$ are positive). For $g > 1$ the algebraic formula still produces a number, but a negative one, and it describes nothing that happens: the chain reaction never settles to that value, it runs away. The formula solves the balance equation; only the chain reaction tells us whether the balance is ever reached. The lecture marks a tipping point when the product of power and maximum reaction exceeds 1, which in our notation says the gain computed with every agent in the reactive state is above 1.

> **Worked example 11.8: how many reactive agents make a bubble?**
>
> Normalise the total power to $A = \sum A_i = 1$ and give all agents equal power. Let a rational agent have $B_L = 0.2$ and a reactive agent $B_H = 1.2$. If a fraction $\phi = N_H/N$ is reactive, the gain is $g(\phi) = 0.2(1 - \phi) + 1.2\phi = 0.2 + \phi$.
>
> - $\phi = 0$: $g = 0.2$, amplification $1/0.8 = 1.25$.
> - $\phi = 0.5$: $g = 0.7$, amplification $1/0.3 = 3.33$.
> - $\phi = 0.7$: $g = 0.9$, amplification $10$.
> - $\phi = 0.8$: $g = 1$: the tipping point, $\phi^\ast = (1 - B_L)/(B_H - B_L) = 0.8/1.0 = 0.8$.
> - $\phi = 0.9$: $g = 1.1 > 1$: unstable, the price runs away.
>
> The amplification grows very slowly and then explodes: from 50% to 70% reactive agents it triples, and between 70% and 80% it diverges. This is why the lecture's simulated bubble looks calm and then breaks. Moreover reactivity is *induced by the moves themselves* (large $\Delta O$ pushes agents into the reactive state), so $\phi$ rises as the price moves: the loop closes on itself.

### Synchronisation and the order parameter

To measure how much the crowd moves together, the lecture defines the **order parameter**

$$
R = \frac{\left|\sum_i \Delta S_i\right|}{\sum_i \left|\Delta S_i\right|} .
$$

(We keep the lecture's letter $R$; here it is not a return. It is defined when at least one agent acts, so that the denominator is positive.) By the triangle inequality $|\sum \Delta S_i| \le \sum |\Delta S_i|$, so $0 \le R \le 1$. It equals 1 exactly when all non-zero actions have the same sign (perfect synchronisation) and is near 0 when buying and selling cancel. For four agents with actions $+2, +3, -1, +4$: $R = |8|/10 = 0.8$. With $N$ independent symmetric random actions, $R$ is typically of order $1/\sqrt N$; the constant depends on the distribution of the actions. For $N = 100$ its average is about 0.08 if every action is $\pm1$ (then $E[R] \approx \sqrt{2/\pi}/\sqrt N$) and about 0.10 if the actions are normal (then $E[R] \approx 1/\sqrt N$). This is standard probability, not in the lecture.

The lecturer reports two simulation results, which we describe but do not reproduce. First, the order parameter rises towards 1 as the fraction of agents in the reactive state rises. Second, it falls as the random noise term grows: more noise makes synchronisation less likely, a behaviour he compares with circuit engineering. In a simulated bubble, an external force that ramps up and then falls makes the number of reactive agents peak and then drop, and the observation follows; but if the force stays high, all members of the crowd become reactive and the observation shoots through the roof. The system has become unstable, and the bubble bursts. The simulations use arbitrary units, so they illustrate the mechanism, not a calibrated market.

<!-- visual:i11-2 -->

The interactive is the gain calculation above: you set the power, the two reactivity values and the reactive fraction, and watch the gain, the amplification and the chain-reaction partial sums. Find the tipping fraction by moving the slider until the status flips to unstable, then check it against the formula.

> **Warning: a mechanism, not a forecast**
>
> This model explains why historical correlations and volatilities may stop being stable, because the quantity $g$ is not constant. It does not tell you when a bubble will happen, and it contains no data. For a portfolio manager the practical message in the lecture's words is that crowd behaviour can push markets to extremes, and that capital market assumptions are therefore not reliable.

## 11.10 Power laws and super-agents

### Winner takes all

The lecture asks why wealth, venture capital returns, city sizes and viral posts are so uneven: a small share of the participants takes most of the total. It names this the winner-take-all, 80-20 or Matthew effect, and contrasts it with the heights of people, which are centred around a typical value with no giants a hundred times the average.

### Definition and the scale-free property

> **Definition (power law)**
>
> A positive random variable $X$ has a **power-law** distribution if its density is $f(x) = C\,x^{-a}$ for $x \ge x_m > 0$, with $a > 1$ so that the total probability is finite.

The lecture states a property that characterises it: the distribution is **scale-free**, $p(bx) = g(b)\,p(x)$ for all scalings $b$, *if and only if* $p$ is a power law. We prove both directions.

> **Theorem 11.1 (scale-free means power law)**
>
> Let $p$ be a positive, continuous function on $(0, \infty)$. Then there is a function $g$ with $p(bx) = g(b)p(x)$ for all $b, x > 0$ if and only if $p(x) = p(1)\,x^{-a}$ for some constant $a$.

**Proof.** If $p(x) = Cx^{-a}$ then $p(bx) = Cb^{-a}x^{-a} = b^{-a}p(x)$, so $g(b) = b^{-a}$. Conversely, set $x = 1$ in the identity: $p(b) = g(b)p(1)$, so $g(b) = p(b)/p(1)$. Put $h(x) = p(x)/p(1)$, which is positive and continuous with $h(1) = 1$. The identity becomes $h(bx) = h(b)h(x)$. Let $u(s) = \ln h(e^s)$. Then

$$
u(s + t) = \ln h(e^se^t) = \ln h(e^s) + \ln h(e^t) = u(s) + u(t),
$$

and $u$ is continuous. A continuous function with $u(s + t) = u(s) + u(t)$ is linear, $u(s) = -a s$ for a constant $a = -u(1)$ (additivity gives $u(ns) = nu(s)$ and $u(s/n) = u(s)/n$, hence $u(qs) = qu(s)$ for rational $q$, and continuity extends this to every real number). So $h(x) = e^{u(\ln x)} = x^{-a}$ and $p(x) = p(1)x^{-a}$. ∎

The hypothesis of continuity matters; without it other solutions exist, but they are not usable densities. Notice also that the theorem is about functions on all of $(0, \infty)$, while a power-law *density* lives only on $x \ge x_m$: the function $x^{-a}$ cannot integrate to 1 over the whole of $(0, \infty)$, whatever $a$ is (near 0 it is too large if $a \ge 1$, far out too large if $a \le 1$). For a density, the scale-free identity is therefore used in the tail, for $x \ge x_m$ and $b \ge 1$, and there the Definition satisfies it with $g(b) = b^{-a}$.

The scale-free property is the self-similarity of the 80-20 rule. If 20% of the people hold 80% of the wealth, then among those top 20%, the top 20% again hold 80% of *their* share, and so on at every level. The people in the top $0.2 \cdot 0.2 = 4\%$ hold $0.8 \cdot 0.8 = 64\%$ of the total.

### Pareto's law, Zipf's law and the density

The lecturer separates three descriptions of the same thing, which are often confused.

- **Pareto's law** is about the tail probability: $P[X > x] \sim x^{-k}$.
- **Zipf's law** is about rank: the expected size of the $r$-th largest observation is $E[x] \sim r^{-b}$.
- The **density** is $f(x) = C\,x^{-a}$.

They are linked by $a = 1 + k = 1 + 1/b$. Here is why. For the exact Pareto law $P[X > x] = (x_m/x)^k$ for $x \ge x_m$, differentiate: $f(x) = -\tfrac{d}{dx}P[X > x] = k\,x_m^{k}\,x^{-(k+1)}$, so $a = k + 1$ and $C = kx_m^k$. For the rank law: among $N$ observations, the one of rank $r$ is the size $x$ that about $r$ of them exceed, so $r \approx N\,P[X > x] = N(x_m/x)^k$. Solving for $x$ gives $x = x_m(N/r)^{1/k}$, which decays like $r^{-b}$ with $b = 1/k$. This rank rule is a heuristic for the *typical* size at rank $r$, not its exact expectation. It gets the decay in $r$ right, but for the very top ranks of a heavy tail the expectation is noticeably larger. (Beyond the course: for $k > 1$ and large $N$ the exact expected size of the largest of $N$ observations is about $x_mN^{1/k}\,\Gamma(1 - 1/k)$, where $\Gamma$ is the gamma function. For $k = 1.5$ that is $\Gamma(1/3) = 2.68$ times the rank-rule value. The gap shrinks as the rank grows: for $k = 1.5$ the two differ by about 6% at $r = 10$, and by less at larger ranks.)

### The 80-20 rule from the exponent

Which exponent $k$ corresponds to "20% hold 80%"? Let $X$ be Pareto with $k > 1$ (so the mean is finite). The top fraction $q$ of the population lies above $x_q$, where $P[X > x_q] = q$, that is $x_q = x_mq^{-1/k}$. The total held by those above $x_q$ is $\int_{x_q}^{\infty} x f(x)\,dx = kx_m^k\int_{x_q}^\infty x^{-k}dx = \dfrac{k\,x_m^k}{k - 1}\,x_q^{1 - k}$, and the whole total is the same expression at $x_m$. The share is therefore

$$
\left(\frac{x_q}{x_m}\right)^{1 - k} = q^{(k - 1)/k} = q^{\,1 - 1/k}.
$$

Setting $q = 0.2$ and share $= 0.8$: $1 - 1/k = \ln 0.8/\ln 0.2 = 0.1386$, so $1/k = 0.8614$, $k = 1.161$, $a = 2.161$ and $b = 0.861$. Check the self-similarity: inside the top 20%, the top 20% (4% of the whole) hold $0.2^{0.1386} = 0.8$ of that 80%, a total of 64%, as above.

### How different from the bell curve

For a power law, doubling the threshold multiplies the tail probability by the same number whatever the threshold: $P[X > 2x]/P[X > x] = 2^{-k} = 2^{-1.161} = 0.447$. For a standard normal the corresponding ratio collapses: $P[Z > 2] = 0.02275$, $P[Z > 4] = 3.17 \times 10^{-5}$, a ratio of $1/718$. A power law makes giants plausible; a normal distribution makes them essentially impossible. The lecture uses this to separate natural phenomena such as height (Gaussian: no feedback once you are grown) from social phenomena such as wealth (power law).

<!-- visual:f11-4 -->

The figure compares the two tails on a logarithmic scale. Read the horizontal axis as "size relative to typical" and the vertical axis as the probability of exceeding it. The Gaussian tail falls off a cliff; the power-law tail is a straight line on log-log axes.

### Why this matters for portfolios, and where the lecture stops

The lecture's claim is that these power laws come from crowd interaction: agents have different powers $A_i(t)$ over the observation, and an agent whose bets match the direction of the observation gains power, so the rich get richer. The lecture names the results of this heterogeneous model (concentration of power, super-agents, system stability, entropy) and says the entropy discussion is beyond the scope of the lecture. We do not derive the mechanism here, since the lecture does not either. Its practical conclusion is: pay attention to powerful super-agents. When the lecturer asked a student who the most powerful agents in the market are, the answer was the Fed, and he added that nowadays it is definitely governments, where in the old days some hedge funds had more power.

Two standard facts (beyond the course) show why power laws also undermine the variance-based tools of Sections 11.3 to 11.5. For $f(x) = kx_m^kx^{-k-1}$, $E[X] = \int_{x_m}^\infty xf(x)\,dx$ is finite only if $k > 1$, and $E[X^2] = kx_m^k\int_{x_m}^\infty x^{1-k}\,dx$ is finite only if $k > 2$. For the 80-20 exponent $k = 1.161$ the mean exists but the variance is infinite. A "volatility" computed from data on such a quantity never settles down as the sample grows (it keeps jumping upward each time a new giant arrives), so the covariance matrix that MPT feeds into its optimiser is not a stable input. Gains from a few giants, as in venture capital, are exactly the situation in which $G$ dominates $L$ and a variance-based risk number is least informative.

## 11.11 Exercises

1. **(Concept)** An endowment spends 4% of its beginning-of-year value, expects 2.5% inflation, and wants constant real value. (a) What nominal return does it need? (b) What would it need if the spending were taken after the year's growth? (c) In one sentence, why is a 100% cash portfolio not "safe" for this endowment?
2. **(Computation)** Using the real-value factor $(1 + r - s)/(1 + \pi)$ with $s = 5\%$ and $\pi = 3\%$, find the real value of a fund after 20 years if it earns 6.5% each year.
3. **(Computation)** For $R_1 = 4\%$, $\sigma_1 = 10\%$, $R_2 = 10\%$, $\sigma_2 = 20\%$, find $R_p$ and $\sigma_p$ with $w_1 = 0.7$, $w_2 = 0.3$ and $\rho = -0.2$.
4. **(Proof)** Derive the minimum-variance weight for two assets, and compute it with $\rho = -0.5$ and the volatilities of Exercise 3, with the portfolio's return and volatility.
5. **(Proof)** For $\rho = -1$, show that $\sigma_p = |w_1\sigma_1 - w_2\sigma_2|$ and find the zero-volatility weights and return for $\sigma_1 = 12\%$, $\sigma_2 = 30\%$, $R_1 = 3\%$, $R_2 = 9\%$.
6. **(Computation)** Cash earns 3%. A risky portfolio has $R_p = 9\%$ and $\sigma_p = 12\%$. Find the Sharpe ratio, the mix that gives 18% volatility and its return, and the mix that gives a 12% return.
7. **(Computation)** A fund has $\sigma_p = 12\%$, correlation 0.75 with a benchmark of volatility 15% and return 8%, $R_f = 2\%$, and the fund returns 9%. Find $\beta$ and $\alpha$.
8. **(Proof and application)** Prove that two assets contribute equal risk exactly when $w_1/w_2 = \sigma_2/\sigma_1$. For equity volatility 20%, bond volatility 5%, correlation 0.2, find the risk parity weights, the portfolio volatility, and the leverage needed to reach 8% volatility.
9. **(Computation)** Asset 1 returns $+60\%$ then $-37.5\%$; asset 2 returns $-37.5\%$ then $+60\%$. Starting from 50/50, find the two-year return with and without rebalancing after year 1.
10. **(Concept)** Asset 1 returns $+20\%$ in each of two years, asset 2 returns 0%. Compare buy-and-hold and rebalancing from 50/50, and say which view of the future each embodies.
11. **(Computation)** For $\sigma_1 = \sigma_2 = 20\%$, $\rho = 0.8$, $R_f = 1\%$, $R_1 = 5\%$, find the tangent weights if $R_2 = 5.5\%$ and if $R_2 = 6\%$, and state the lesson.
12. **(Computation)** A bet wins 3 with probability 0.4 and loses 1 with probability 0.6. Find $G$, $L$, the mean and $(G - L)/(G + L)$, and show the ratio is unchanged if all payoffs are doubled.
13. **(Application)** Using Worked example 11.6, for investment Y' that gains 1 with probability 0.8 and loses 3 with probability 0.2, and for X' that loses 1 with probability 0.8 and gains 3 with probability 0.2, compute means, volatilities, Sharpe ratios and gain-loss ratios, and comment.
14. **(Proof)** For $X \sim N(\mu, \sigma^2)$ and target 0, show that $(G - L)/(G + L) = d/h(d)$ with $d = \mu/\sigma$ and $h(d) = d(2\Phi(d) - 1) + 2\varphi(d)$, and that it is increasing in $d$ for all real $d$.
15. **(Proof)** Show that $G$ and $L$ of a portfolio are not the weighted averages of the assets' $G$ and $L$: for two assets with exactly opposite profits $\pm1$ (equal probability), find $G$ and $L$ of each asset and of the 50/50 portfolio. Then find the weights that make the portfolio's expected loss smallest.
16. **(Computation)** In the crowd model with total power $A = 2$, $B_L = 0.1$, $B_H = 0.9$ and reactive fraction $\phi$, find the gain $g(\phi)$, the tipping fraction, and the amplification at $\phi = 0.25$. Then compute the order parameter for actions $(+2, +3, -1, +4)$ and for $(+5, -5, +1, -1)$.
17. **(Proof and computation)** For a Pareto distribution with exponent $k = 1.5$, find (a) the share of the total held by the top 1%, (b) the exponents $a$ and $b$, (c) the typical size given by the rank rule $r \approx N\,P[X > x]$ of the largest and tenth-largest among $N = 1000$ observations with $x_m = 1$, and (d) whether the variance is finite.

### Solutions

> **Solution 11.1**
>
> (a) From $1 + r - s = 1 + \pi$: $r = s + \pi = 0.04 + 0.025 = 6.5\%$.
>
> (b) From $(1 + r)(1 - s) = 1 + \pi$: $r = 1.025/0.96 - 1 = 0.06771$, about 6.77%.
>
> (c) Cash returns roughly the short-term interest rate, which is typically near or below inflation plus the spending rate, so the real value of the fund would fall steadily while spending continues to grow with prices.

> **Solution 11.2**
>
> The yearly factor is $(1 + 0.065 - 0.05)/1.03 = 1.015/1.03 = 0.985437$. After 20 years: $0.985437^{20} = 0.7457$. The fund keeps about 74.6% of its real value, a loss of about 25.4%.

> **Solution 11.3**
>
> $R_p = 0.7 \cdot 0.04 + 0.3 \cdot 0.10 = 0.028 + 0.030 = 0.058$.
>
> $\sigma_p^2 = 0.49 \cdot 0.01 + 0.09 \cdot 0.04 + 2 \cdot 0.7 \cdot 0.3 \cdot (-0.2) \cdot 0.10 \cdot 0.20 = 0.0049 + 0.0036 - 0.00168 = 0.00682$, so $\sigma_p = 0.08258$, about 8.26%.
>
> Check: the weighted average volatility is $0.7 \cdot 10 + 0.3 \cdot 20 = 13\%$, and the negative correlation brings it far below that.

> **Solution 11.4**
>
> Derivation: see Section 11.4. $w_1^{\min} = (\sigma_2^2 - \rho\sigma_1\sigma_2)/(\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2)$ with $\sigma_1\sigma_2 = 0.02$.
>
> With $\rho = -0.5$: numerator $0.04 + 0.5 \cdot 0.02 = 0.05$, denominator $0.01 + 0.04 + 0.02 = 0.07$. So $w_1 = 5/7 = 0.7143$, $w_2 = 2/7$.
>
> $R_p = (5/7)0.04 + (2/7)0.10 = 0.05714$. Variance: $(25/49)(0.01) + (4/49)(0.04) + 2(5/7)(2/7)(-0.5)(0.02) = 0.005102 + 0.003265 - 0.004082 = 0.004286$, so $\sigma_p = 0.06547$, about 6.55%. (Exactly $0.03/7$ for the variance.)

> **Solution 11.5**
>
> With $\rho = -1$, $\operatorname{Cov} = -\sigma_1\sigma_2$, so $\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 - 2w_1w_2\sigma_1\sigma_2 = (w_1\sigma_1 - w_2\sigma_2)^2$, and the square root is the absolute value.
>
> Zero volatility needs $w_1\sigma_1 = w_2\sigma_2$, so $w_1 = \sigma_2/(\sigma_1 + \sigma_2) = 0.30/0.42 = 5/7$ and $w_2 = 2/7$. The return is $(5/7)0.03 + (2/7)0.09 = 0.02143 + 0.02571 = 0.04714$, about 4.71%, with no risk.

> **Solution 11.6**
>
> $\mathrm{SR} = (0.09 - 0.03)/0.12 = 0.5$.
>
> For 18% volatility: $x = 0.18/0.12 = 1.5$, so 150% in the portfolio and $-50\%$ in cash. The return is $0.03 + 1.5 \cdot 0.06 = 12\%$ (check: $0.5 \cdot 0.18 + 0.03 = 0.12$).
>
> For a 12% return: $x = (0.12 - 0.03)/0.06 = 1.5$, the same mix. (The point 18% volatility with 12% return is the same point on the line.)

> **Solution 11.7**
>
> $\beta = 0.75 \cdot 0.12/0.15 = 0.6$. $\alpha = (0.09 - 0.02) - 0.6(0.08 - 0.02) = 0.07 - 0.036 = 0.034$, or 3.4%.

> **Solution 11.8**
>
> With $\rho$ arbitrary, $\mathrm{RC}_1 = \mathrm{RC}_2$ means $w_1(w_1\sigma_1^2 + w_2\rho\sigma_1\sigma_2) = w_2(w_2\sigma_2^2 + w_1\rho\sigma_1\sigma_2)$. The terms $w_1w_2\rho\sigma_1\sigma_2$ are equal on both sides and cancel, leaving $w_1^2\sigma_1^2 = w_2^2\sigma_2^2$, hence $w_1/w_2 = \sigma_2/\sigma_1$ for positive weights.
>
> Here $w_e/w_b = 5/20 = 1/4$, so $w_e = 0.2$, $w_b = 0.8$. Variance: $0.04 \cdot 0.04 + 0.64 \cdot 0.0025 + 2 \cdot 0.2 \cdot 0.8 \cdot 0.2 \cdot 0.20 \cdot 0.05 = 0.0016 + 0.0016 + 0.00064 = 0.00384$, so $\sigma_p = 6.197\%$. Leverage factor $0.08/0.06197 = 1.291$, giving 25.8% equity, 103.3% bonds and $-29.1\%$ cash.

> **Solution 11.9**
>
> Without rebalancing: asset 1 is $0.5 \cdot 1.6 = 0.8$, asset 2 is $0.5 \cdot 0.625 = 0.3125$; total 1.1125. In year 2, asset 1 becomes $0.8 \cdot 0.625 = 0.5$ and asset 2 becomes $0.3125 \cdot 1.6 = 0.5$: total $1.0$, a return of 0%.
>
> With rebalancing: after year 1 the portfolio is 1.1125, and the year-2 portfolio return at 50/50 is $0.5 \cdot (-0.375) + 0.5 \cdot 0.6 = 0.1125$, so the value is $1.1125^2 = 1.2377$, a return of 23.77%.

> **Solution 11.10**
>
> Buy and hold: asset 1 is $0.5 \cdot 1.2^2 = 0.72$, asset 2 stays 0.5; total 1.22, a return of 22%. Rebalancing: year 1 value $0.5 \cdot 1.2 + 0.5 = 1.1$; year 2 return at 50/50 is again 10%, so $1.1^2 = 1.21$, a return of 21%.
>
> Buy-and-hold is better by 1 percentage point because asset 1 trends. Rebalancing embodies the view that the two assets continue to have the same distribution; buy-and-hold lets a winner run, which fits a view that asset 1 keeps outperforming. The lecturer's test is whether your original equal sizing still reflects your belief at the end of year 1.

> **Solution 11.11**
>
> $\Sigma = 0.04\begin{bmatrix}1 & 0.8\\0.8 & 1\end{bmatrix}$, and $\begin{bmatrix}1 & 0.8\\0.8 & 1\end{bmatrix}^{-1} = \tfrac{1}{0.36}\begin{bmatrix}1 & -0.8\\-0.8 & 1\end{bmatrix}$, so the weights are proportional to $\begin{bmatrix}1 & -0.8\\-0.8 & 1\end{bmatrix}m$ with excess returns $m$.
>
> For $R_2 = 5.5\%$: $m = (0.04, 0.045)$ and the product is $(0.04 - 0.036,\ -0.032 + 0.045) = (0.004, 0.013)$. Normalising by the sum 0.017: $(23.5\%, 76.5\%)$.
>
> For $R_2 = 6\%$: $m = (0.04, 0.05)$ and the product is $(0, 0.018)$: weights $(0\%, 100\%)$.
>
> Lesson: a change of 0.5 percentage point in one forecast moves asset 2 from 50% (at $R_2 = 5\%$) to 76.5%, and 1 point moves it to 100%. Forecast errors of this size are normal, so the weights are mostly noise.

> **Solution 11.12**
>
> $G = 0.4 \cdot 3 = 1.2$, $L = 0.6 \cdot 1 = 0.6$. Mean $= G - L = 0.6$. Ratio: $0.6/1.8 = 1/3$.
>
> Doubling all payoffs gives $G = 2.4$, $L = 1.2$, ratio $1.2/3.6 = 1/3$: unchanged.

> **Solution 11.13**
>
> X': loses 1 (prob 0.8), gains 3 (prob 0.2). Mean $= -0.8 + 0.6 = -0.2$. That is a negative-mean investment. Y': gains 1 (0.8), loses 3 (0.2): mean $0.8 - 0.6 = 0.2$.
>
> X': variance $= 0.8(-1 + 0.2)^2 + 0.2(3 + 0.2)^2 = 0.8 \cdot 0.64 + 0.2 \cdot 10.24 = 0.512 + 2.048 = 2.56$, volatility 1.6, Sharpe $-0.125$. $G = 0.6$, $L = 0.8$, ratio $-0.2/1.4 = -0.1429$.
>
> Y': variance $= 0.8(0.8)^2 + 0.2(3.2)^2 = 2.56$, volatility 1.6, Sharpe $+0.125$. $G = 0.8$, $L = 0.6$, ratio $0.2/1.4 = 0.1429$.
>
> Here the two investments are exact mirror images (X' is the negative of Y'), so each measure gives them values of equal size and opposite sign, and both measures rank Y' above X'. Contrast Worked example 11.6, where the means were equal and only the new ratio separated the investments.

> **Solution 11.14**
>
> $G - L = \mu$ and $G + L = 2\sigma\varphi(d) + \mu(\Phi(d) - \Phi(-d)) = 2\sigma\varphi(d) + \mu(2\Phi(d) - 1) = \sigma\,[2\varphi(d) + d(2\Phi(d) - 1)] = \sigma h(d)$. Dividing, $(G - L)/(G + L) = \mu/(\sigma h(d)) = d/h(d)$.
>
> Monotonicity: $h'(d) = (2\Phi(d) - 1) + 2d\varphi(d) + 2\varphi'(d)$ and $\varphi'(d) = -d\varphi(d)$, so $h'(d) = 2\Phi(d) - 1$. Then with $r(d) = d/h(d)$: $r'(d) = (h - dh')/h^2$ and $h - dh' = d(2\Phi - 1) + 2\varphi - d(2\Phi - 1) = 2\varphi(d) > 0$. Also $h(d) > 0$ always (it is $E|X|/\sigma$). So $r' = 2\varphi(d)/h(d)^2 > 0$ for every $d$.
>
> Check at $d = 0.2$: $h = 0.2(2 \cdot 0.5793 - 1) + 2 \cdot 0.39104 = 0.0317 + 0.7821 = 0.8138$ and $r = 0.2458$, matching Worked example 11.7.

> **Solution 11.15**
>
> Asset 1 earns $+1$ or $-1$ with probability 0.5 each: $G = 0.5$, $L = 0.5$; the same for asset 2. If asset 2 is exactly the opposite of asset 1, a portfolio with weights $w$ and $1 - w$ earns $w(\pm1) + (1 - w)(\mp1) = \pm(2w - 1)$. So $G = L = 0.5\,|2w - 1|$. At $w = 0.5$ both are 0, although the weighted average of the assets' gains is 0.5. The expected loss is smallest, equal to 0, at $w = 0.5$; it is 0.5 at $w = 0$ or $1$. (At $w = 0.5$ the ratio $(G - L)/(G + L)$ is $0/0$ and undefined: the portfolio never moves.) $G$ and $L$ of a portfolio depend on the joint distribution, not on the individual $G$ and $L$.

> **Solution 11.16**
>
> $g(\phi) = 2\,[0.1(1 - \phi) + 0.9\phi] = 0.2 + 1.6\phi$. The tipping point is $g = 1$: $\phi^\ast = 0.8/1.6 = 0.5$. At $\phi = 0.25$: $g = 0.6$, amplification $1/(1 - 0.6) = 2.5$.
>
> Order parameter: for $(+2, +3, -1, +4)$, $R = 8/10 = 0.8$; for $(+5, -5, +1, -1)$, $R = 0/12 = 0$.

> **Solution 11.17**
>
> (a) Share of the top $q = 0.01$: $q^{1 - 1/k} = 0.01^{1/3} = 0.2154$, about 21.5%.
>
> (b) $a = 1 + k = 2.5$, $b = 1/k = 0.6667$.
>
> (c) $x_{(r)} \approx x_m(N/r)^{1/k}$: for $r = 1$, $1000^{2/3} = 100$; for $r = 10$, $100^{2/3} = 21.54$. (These are typical sizes. The exact expectations are about 268 for the largest, because one rare giant pulls the average up, and about 22.8 for the tenth-largest; see the remark after the Pareto-Zipf derivation.)
>
> (d) $E[X^2]$ is finite only for $k > 2$, so with $k = 1.5$ the variance is infinite (the mean is finite).

## 11.12 Summary

Portfolio management is the problem of sizing: how much of each investment, given your objective, your loss tolerance, your horizon and your constraints. The endowment is the model case: spending 5% and inflation 3% force an 8% nominal target, which cannot be met with safe assets alone.

For two assets the portfolio return is a weighted average and the portfolio variance has a cross term $2w_1w_2\rho\sigma_1\sigma_2$, so correlation shapes the frontier: a straight line at $\rho = 1$, a curve bowing left as $\rho$ falls, zero risk at $\rho = -1$. A risk-free asset turns the frontier into the capital allocation line whose slope is the Sharpe ratio; leverage slides along that line; risk parity sets weights inversely proportional to volatility; and rebalancing is the way to collect the benefit of diversification when your view of the assets has not changed.

The modern portfolio theory is fragile: its inputs are unreliable, its optimiser is unstable and can have unlimited solutions, volatility treats gains and losses alike, and history may not repeat because crowds feed back on prices. The lecturer's proposals are the gain-loss ratio $(G - L)/(G + L)$, which scores and sizes investments from the two halves of the distribution, and a crowd model in which feedback gain $g = \sum A_iB_i$ above 1 makes prices unstable. Power laws, which are scale-free and have heavy tails, arise where agents differ in power.

- $R_p = w_1R_1 + w_2R_2$; $\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2$.
- Minimum variance: $w_1 = (\sigma_2^2 - \rho\sigma_1\sigma_2)/(\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2)$.
- Capital allocation line: $R = R_f + \sigma\,\mathrm{SR}$, $\mathrm{SR} = (R_p - R_f)/\sigma_p$.
- Endowment: $r = s + \pi$ when spending is on the opening balance.
- Gain-loss ratio: $(G - L)/(G + L)$, equal to the Kelly fraction for even-money bets.
- Feedback gain: amplification $1/(1 - g)$, unstable at $g \ge 1$.
- Power law: $P[X > x] \sim x^{-k}$, density exponent $a = 1 + k$, Zipf exponent $b = 1/k$.

## Sources

Course materials, MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, [course site](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/):

- Lecture 13 slides, "Portfolio Management" (J. Xia, October 22, 2024): considerations and layers of decisions, return versus risk picture, objective and constraints, endowment setup and model, the classic construction problem, two-asset theory and special cases, capital allocation line, leverage, rebalancing, limitations of MPT, expected gain and loss, crowd behaviour modelling and order parameter, bubble simulation, power law distribution, Pareto, Zipf and density relations, and the lecture summary (Sections 11.1 to 11.10).
- Video transcript, Lecture 13 (J. Xia): the endowment discussion, special cases and the efficient frontier, alpha and beta, risk parity, the rebalancing example, the critique of MPT, the gain-loss ratio and its link to Kelly sizing, the crowd feedback loop, the scale-free property of power laws, and the questions on risk measures, stop-losses and super-agents (Sections 11.2 to 11.10).

The lecture lists as its own research: J. Xia, "How Much Should You Bet? A Sizing Method Based on Expected Gain and Loss" (working paper, 2010); J. Xia, "A Model of Synchronization for Self-organized Crowding Behavior" (2016, [arXiv:1612.01132](https://arxiv.org/abs/1612.01132)); J. Xia, "Emergence of Power Law Distribution from Crowd with Heterogeneous Agents" (working paper, 2014). We did not read these papers; the crowd and power-law sections rest on the slides and transcript only.

Supplementary material, beyond the course and marked as such in the text: the tangent-portfolio formula (Section 11.5), the risk contribution definition and the 91% equity share of a 60/40 portfolio (Section 11.5), the numerical instability tables and the three-asset degeneracy (Section 11.7), the trending counter-example to rebalancing (Section 11.6), the general-odds comparison with Kelly (Section 11.8), the proof of Theorem 11.1 and the 80-20 exponent derivation (Section 11.10), and the infinite-variance remark (Section 11.10). Numbers in all worked examples and exercises are our own illustrations; the only numbers taken from the course are the 5% spending, 3% inflation and 8% target, and the rebalancing example of doubling and halving. Exercises are original; none is adapted from a problem set. The lecture's investment game and the closing discussion of paths to becoming a fund manager are course administration and are not covered.
