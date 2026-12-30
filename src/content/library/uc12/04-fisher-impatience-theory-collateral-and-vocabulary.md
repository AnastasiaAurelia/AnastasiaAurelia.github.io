## 4.1 Why does anyone pay interest?

For roughly two thousand years the answer given in public was: they should not. In Lecture 6 of ECON 251, John Geanakoplos reminds the class that Aristotle called interest an unnatural act, even though people in Aristotle's own Greece lent at interest every day, and that three great religions treated a nominal interest rate of zero as the *just* price. (Chapter 3 recalled a different rival, Marx's theory, in which interest is the outcome of a struggle between capital and labor.) Irving Fisher, the Yale economist who builds the foundation for this whole course, argued that all of these views mistook what interest is.

Here is the puzzle in modern dress. A bank lends you \$100 today and you owe \$105 next year. Is that a fee, a punishment, a piece of cleverness by the lender? Or is it a price, like the price of bread, that is set by the same forces of supply and demand you studied in Chapter 2? If it is a price, then three questions follow, and they are the subject of this chapter.

1. *What exactly is being priced?* Not dollars, which are only a unit of account, but **goods today against goods next year**. Sections 4.2 and 4.3 show how Fisher strips away the money and the stock certificates to find that price, the *real rate of interest*, and how the *nominal* rate and inflation attach to it.
2. *What moves it?* Fisher gave three famous answers: the economy becomes more **impatient**, people become **optimistic** about future windfalls, or wealth is **redistributed** from the impatient to the patient. Section 4.5 derives all three with a closed formula that you can check by hand.
3. *What is missing?* Fisher assumed that every promise is kept. Lecture 7 opens with Shakespeare's *Merchant of Venice*, which, Geanakoplos argues, already contains Fisher's theory and then adds what Fisher left out: **collateral**. Section 4.6 reads the play as an economics lesson. Sections 4.7 and 4.8 then give you the working vocabulary of finance (zero-coupon prices, present value, the doubling rule, coupon bonds, perpetuities, annuities, mortgages), each defined by one idea: *present value*.

You will need the exchange economy of Chapter 2, where each agent chooses a bundle to maximize a utility subject to a budget, and an equilibrium price makes demand equal supply. You will need the idea from Chapter 3 that goods at different *dates* are different goods, so that a price ratio between today and tomorrow is a rate of interest. The one formula we import is Proposition 2.5 of Chapter 2: with logarithmic utilities $a_i\ln x + (1-a_i)\ln y$ the equilibrium price ratio is $p_x/p_y = \sum_i a_i e^i_y \big/ \sum_i (1-a_i)e^i_x$. Everything in Section 4.5 is that formula, read with "good $x$" meaning "the good today".

## 4.2 Fisher's reduction: from a financial economy to a general equilibrium

### The financial economy

Lecture 6 continues an example begun in the previous lecture. There are two dates, today (date 1) and next year (date 2), and one physical good, which we call apples. There are two people, $A$ and $B$, with logarithmic utilities

$$
u^A(x_1, x_2) = \ln x_1 + \tfrac12 \ln x_2, \qquad u^B(x_1, x_2) = \ln x_1 + 1\cdot \ln x_2 .
$$

Here $x_1$ and $x_2$ are apples eaten at dates 1 and 2. The number multiplying $\ln x_2$ is a **discount factor**, written $\gamma_i$ in this chapter: $\gamma_A = \tfrac12$ and $\gamma_B = 1$. A person with $\gamma < 1$ values an apple next year at less than an apple today; she is *impatient*. Person $B$, with $\gamma = 1$, treats the two dates alike. (The lecture credits Paul Samuelson with the discount factor; Fisher worked with a more general idea of impatience.)

Their *labor* endowments of apples are $(1, 1)$ for $A$ and $(1, 0)$ for $B$. Two stocks exist. Stock $\alpha$ pays a dividend of 1 apple at date 2 and stock $\beta$ pays 2 apples at date 2. Person $A$ owns all of $\alpha$ and half of $\beta$; person $B$ owns the other half of $\beta$. An equilibrium of this **financial economy** would be a list of prices for apples, prices for the two stocks, portfolios and consumptions. That is a long list of unknowns.

### Fisher's shortcut

Fisher's insight, in the lecture's words, is that people "look through the veil": they do not care who runs a company or what its business plan says, only what it will deliver. If they anticipate the dividends correctly, each stock is just a claim on date-2 apples, and you can fold the dividends into the endowments. Write $\hat e^i_2$ for person $i$'s *extended* date-2 endowment: her labor endowment plus her share of all dividends,

$$
\hat e^A_2 = 1 + 1\cdot 1 + \tfrac12\cdot 2 = 3, \qquad \hat e^B_2 = 0 + \tfrac12 \cdot 2 = 1 .
$$

The date-1 endowments are unchanged: $\hat e^A_1 = \hat e^B_1 = 1$. The result is an ordinary two-good exchange economy of the kind solved in Chapter 2, with total supply $2$ apples at date 1 and $4$ apples at date 2.

> **A note on the source.** The transcript writes $\hat e^B_2$ as "1 + a half of 2 = 2", but it also gives $B$'s date-2 labor endowment as 0, and the allocation the lecture reports (below) only adds up to the total of 4 apples if $\hat e^B_2 = 1$. This chapter uses $\hat e^B_2 = 1$, which is consistent with every other number the lecture states.

### Solving the reduced economy

Take date 2 as the numeraire, $p_2 = 1$, and write $p_1 = R$ (a letter whose meaning will become clear in a moment). With logarithmic utilities, person $i$ spends the share $a_i = 1/(1+\gamma_i)$ of her wealth on the date-1 apple and the share $1 - a_i = \gamma_i/(1+\gamma_i)$ on the date-2 apple. For $A$ this is $a_A = 2/3$; for $B$ it is $a_B = 1/2$. Wealth is $w^i = R\,\hat e^i_1 + \hat e^i_2$, so demands are

$$
x^i_1 = \frac{a_i\,w^i}{R}, \qquad x^i_2 = (1-a_i)\,w^i .
$$

Clearing the date-1 market, $x^A_1 + x^B_1 = 2$:

$$
\tfrac23\cdot\frac{R + 3}{R} + \tfrac12\cdot\frac{R + 1}{R} = 2
\;\Longrightarrow\; \tfrac23 R + 2 + \tfrac12 R + \tfrac12 = 2R
\;\Longrightarrow\; \tfrac56 R = \tfrac52 ,
$$

so $R = 3$. Therefore $p_1 = 3$, $p_2 = 1$, or after rescaling so that $p_1 = 1$, $p_2 = \tfrac13$, as in the lecture. Wealths are $w^A = 3 + 3 = 6$ and $w^B = 3 + 1 = 4$, hence

$$
x^A = \left(\tfrac23\cdot\tfrac63,\ \tfrac13\cdot 6\right) = \left(\tfrac43,\ 2\right), \qquad
x^B = \left(\tfrac12\cdot\tfrac43,\ \tfrac12\cdot 4\right) = \left(\tfrac23,\ 2\right).
$$

These are exactly the lecture's consumptions: $(4/3, 2)$ and $(2/3, 2)$. Sanity check: dates add up, $\tfrac43 + \tfrac23 = 2$ and $2 + 2 = 4$.

### Going back: pricing the stocks

Having solved the small problem, Fisher returns to the big one. A stock is a claim on date-2 apples, and a date-2 apple costs $p_2/p_1 = \tfrac13$ of a date-1 apple. So in date-1 apples

$$
\pi_\alpha = \tfrac13\cdot 1 = \tfrac13, \qquad \pi_\beta = \tfrac13\cdot 2 = \tfrac23 .
$$

Stock $\beta$ pays exactly twice what stock $\alpha$ pays in every circumstance, so *if the two prices were not in the ratio 2 to 1 there would be an arbitrage*: sell the expensive one, buy the cheap one in the right proportion, and keep the difference with no future liability. This is Fisher's first great principle, **no arbitrage**: two assets with identical payoffs must sell at the same price. It lets you deduce $\pi_\beta$ from $\pi_\alpha$ without knowing anyone's utility.

> **Worked example 4.1: the budget constraint does not care how wealth is held**
>
> Check that the financial economy and the reduced economy give each person the same wealth. At prices $p_1 = 1$, $p_2 = \tfrac13$, stock prices $\pi_\alpha = \tfrac13$ and $\pi_\beta = \tfrac23$:
>
> Person $A$ owns date-1 labor worth 1, date-2 labor worth $\tfrac13\cdot 1 = \tfrac13$, all of stock $\alpha$ (worth $\tfrac13$) and half of stock $\beta$ (worth $\tfrac12\cdot\tfrac23 = \tfrac13$). Counting the stocks at their market prices, her wealth is $1 + \tfrac13 + \tfrac13 + \tfrac13 = 2$. In the reduced economy she owns $\hat e^A = (1, 3)$, worth $1\cdot 1 + \tfrac13\cdot 3 = 2$. The two accounts agree. (Count either the stock or its dividends, never both.)
>
> Person $B$ owns date-1 labor worth 1, no date-2 labor, and half of stock $\beta$ (worth $\tfrac13$): wealth $1 + 0 + \tfrac13 = \tfrac43$. In the reduced economy $\hat e^B = (1, 1)$ is worth $1 + \tfrac13 = \tfrac43$. The two accounts agree again.
>
> They agree because a stock's price *is* the present value of its dividends. That is the content of the "veil".

The construction needs one hypothesis that we flag now and return to in Section 4.6: *everyone is sure that dividends will be paid and promises kept*, and there is no risk. Fisher, the lecture says, could not deal with risk. Later chapters of this textbook bring it in.

## 4.3 Real and nominal interest rates

### Real interest: apples today for apples tomorrow

The lecture defines the **real rate of interest** $r$ by

$$
1 + r = \frac{p_1}{p_2} = \frac{\text{price of a date-1 apple}}{\text{price of a date-2 apple}},
$$

the number of date-2 apples you can get by giving up one date-1 apple. In our example $p_1/p_2 = 3$, so $1 + r = 3$ and $r = 200\%$. That is why we named the price $R = 1 + r$ above. One date-2 apple is worth $1/(1+r)$ date-1 apples, and in general a stock paying $D$ apples at date 2 is worth

$$
\pi = \frac{D}{1 + r}
$$

date-1 apples, Fisher's "famous equation": *the value of a stock is its real dividends discounted at the real rate*.

The number 200% is enormous. The rate is large because the example is a stylized two-period economy with a "year" in which apple supply doubles (2 apples today, 4 tomorrow) and people are impatient; it is not a prediction. What matters is the logic.

### Nominal interest and inflation

Introduce money. Let $q_1$ and $q_2$ be the dollar prices of an apple at dates 1 and 2, and let the **inflation factor** be $1 + g = q_2/q_1$. A **nominal bond** pays \$1 at date 2 and costs $1/(1+i)$ dollars at date 1; $i$ is the **nominal interest rate**. Now run the following round trip with one apple:

1. Sell the date-1 apple for $q_1$ dollars.
2. Lend those dollars: at date 2 you hold $q_1(1+i)$ dollars.
3. Spend them on date-2 apples at price $q_2$: you get $q_1(1+i)/q_2$ apples.

The apple-to-apple growth factor of this round trip is $(1+i)\,q_1/q_2 = (1+i)/(1+g)$. It must equal $1 + r$, because the real rate is by definition the price of apples today in apples tomorrow. Otherwise one could borrow in apples and lend in dollars (or the reverse) for a free profit. Therefore:

> **Key idea: the Fisher equation**
>
> $1 + r = \dfrac{1 + i}{1 + g}$, equivalently $1 + i = (1 + r)(1 + g)$.
>
> Real rate = nominal rate divided by inflation, in factors. Expanding the second form, $i = r + g + rg$. When $r$ and $g$ are small, the cross term $rg$ is tiny and $r \approx i - g$.

The lecture checks this with the same economy but with money prices $q_1 = 1$, $q_2 = 2$ (100% inflation). Nothing real has changed, so the real rate is still 200%. What happens to the nominal rate?

> **Worked example 4.2: the same real economy with 100% inflation**
>
> Let $q_1 = 1$ and $q_2 = 2$. The real economy is unchanged, so $\pi_\alpha = \tfrac13$ date-1 apples, which at $q_1 = 1$ is \$1/3 per share. A dollar buys 3 shares. Each share pays 1 apple at date 2, so 3 shares pay 3 apples, which sell for $3 \times \$2 = \$6$. One dollar has turned into six: $1 + i = 6$, so $i = 500\%$.
>
> Fisher equation check: $(1 + r)(1 + g) = 3 \times 2 = 6$ ✓. Equivalently $1 + r = 6/2 = 3$ ✓.
>
> Now price the stock in two ways. In real terms: $\tfrac{1}{1+r}\times 1 = \tfrac13$ apples, which is \$1/3 at $q_1 = 1$. In nominal terms: the dividend is 1 apple at \$2, that is \$2, discounted at the *nominal* rate: \$2/6 = \$1/3 ✓.
>
> Someone who guessed "the stock now pays \$2, so it must cost \$2" confused the cash flow with its present value. With inflation the dividend in dollars doubles, but so does the nominal interest factor, and the two exactly offset.

In general, the real route gives price (in dollars) $q_1 D/(1+r)$ and the nominal route gives $q_2 D/(1+i)$. They are equal exactly when $1 + i = (1+r)\,q_2/q_1$, the Fisher equation. The lecture calls this pair of equivalent valuations the **Fundamental Theorem of Asset Pricing** (in its simplest, no-risk form): *the value of an asset is the discounted real dividends at the real rate, or equivalently the discounted nominal cash flows at the nominal rate*. We meet the theorem in its general form in a later chapter.

### Why this matters

Fisher draws three lessons, which the lecture states plainly.

- **A typical person thinks inflation raises stock prices** because it raises tomorrow's dollar dividends. Fisher says no: if inflation is higher, the nominal interest rate will be higher too, and the stock price in real terms stays the same.
- **The nominal rate can be anything; it is not the price that matters.** Fisher has no theory of money, inflation or the nominal rate (the lecture says it is "controlled" by the central bank and leaves it to macroeconomics). He theorises the *real* rate.
- **The real rate can be negative.** The lecture gives a numerical illustration from the time it was recorded: with inflation about 2% ($1+g = 1.02$) and a nominal rate of about 1%, $1 + r \approx 1.01/1.02 \approx 0.99$, so $r \approx -1\%$. A negative real rate means that an apple put in the bank returns *less* than an apple. Those rates were illustrative figures from the lecture's own period; check current data before using them.

A last example from the lecture: in the economy with $q_1 = q_2$ the nominal rate is 200%. If a foreign lender offered dollar loans at 0%, everyone would rush to borrow from it, and the equilibrium would be very different. An outside source of credit far below the domestic rate is not a small perturbation.

## 4.4 Technology and the profit test

The lecture's fourth section asks whether a new technology can help everyone. Suppose an inventor can turn 1 apple today into 2 apples tomorrow. Would anybody use it? Would using it make everybody better off?

The prices already tell us: 1 apple today is worth $p_1 = 1$ (in units where $p_1 = 1$) and 2 apples tomorrow are worth $2p_2 = \tfrac23$. The technology **loses money** at equilibrium prices, so no profit-seeking inventor would use it. The lecture claims more: nobody could use it to make everyone better off. That claim is a theorem, and its proof is the "simplest and most important argument in all of economics", as Geanakoplos says, citing Kenneth Arrow and Gérard Debreu.

Formalise. A **technology** is a *net output vector* $y = (y_1, y_2)$: the extra apples it delivers at each date, where a negative entry is an input. The one in the lecture is $y = k(-1, 2)$ for any scale $k \ge 0$. Its **profit** at prices $p$ is $p\cdot y = p_1y_1 + p_2y_2$.

> **Theorem 4.1 (no money-losing technology can make everyone better off)**
>
> Let $x^{\ast i}$ be the equilibrium consumption of agent $i$ at prices $p \ge 0$, where each agent maximizes utility over her budget set $\{x : p\cdot x \le p\cdot \hat e^i\}$. If a technology has $p\cdot y \le 0$, then there is no feasible allocation $\tilde x$ of the aggregate resources $\sum_i \hat e^i + y$ with $u^i(\tilde x^i) > u^i(x^{\ast i})$ for every agent $i$.

**Proof.** Suppose such an allocation $\tilde x$ existed. Fix agent $i$. If $\tilde x^i$ cost no more than her wealth, $p\cdot\tilde x^i \le p\cdot\hat e^i$, she could have afforded it and, since it gives higher utility, she would have chosen it instead of $x^{\ast i}$. That contradicts optimization. Hence $p\cdot \tilde x^i > p\cdot\hat e^i$ for every agent. Summing over agents,

$$
p\cdot\sum_i \tilde x^i \;>\; p\cdot \sum_i \hat e^i .
$$

But feasibility says $\sum_i \tilde x^i \le \sum_i \hat e^i + y$ (we cannot eat more than the endowments plus the net output). Taking the value at prices $p \ge 0$,

$$
p\cdot\sum_i \tilde x^i \;\le\; p\cdot\sum_i \hat e^i + p\cdot y \;\le\; p\cdot\sum_i \hat e^i ,
$$

because $p\cdot y \le 0$. The two displays contradict each other. ∎

The proof meets the objection that a student raised in the lecture: "after the technology is introduced, prices change, so why use the old prices?" The answer, the lecturer says, is that the proof does not need to know what the new prices are. It asks a *hypothetical* question: could agent $i$ have afforded the new allocation at the *old* prices? If so she would have chosen it already. So the new allocation is too expensive at old prices, for everyone, and there is simply not enough aggregate value to go round.

> **Worked example 4.3: the lecture's technology, and its profitable cousin**
>
> In the economy of Section 4.2, take $p = (1, \tfrac13)$ and a technology $y = (-1, \theta)$ per unit. Profit is $-1 + \theta/3$. For $\theta = 2$ (the lecture's technology) profit is $-\tfrac13 < 0$; for $\theta = 3$ it is exactly 0 (the rate of return equals $1 + r = 3$); for $\theta = 4$ it is $+\tfrac13 > 0$.
>
> *The money-losing case.* Theorem 4.1 applies for every $\theta \le 3$: no allocation can make both agents strictly better off, whatever the scale.
>
> *The profitable case, $\theta = 4$.* Run the technology at scale $k = 0.06$: it uses 0.06 apples today and delivers $4 \times 0.06 = 0.24$ apples tomorrow. Take 0.03 of today's apples from each person and give each 0.12 extra apples tomorrow. At the old prices each person's wealth changes by $-0.03 + \tfrac13(0.12) = +0.01 > 0$. Utilities:
>
> $A$: $\ln\!\left(\tfrac43 - 0.03\right) + \tfrac12\ln(2.12) - \left[\ln\tfrac43 + \tfrac12\ln 2\right] \approx +0.00638$.
>
> $B$: $\ln\!\left(\tfrac23 - 0.03\right) + \ln(2.12) - \left[\ln\tfrac23 + \ln 2\right] \approx +0.01222$.
>
> Both are better off. Why does this work for *small* scale? Near an optimum, utility changes by a multiple of the *value* of the change: $du^i \approx \lambda_i\, p\cdot\Delta x^i$ with $\lambda_i > 0$ (the marginal utility of a dollar of wealth). So any small enough change that increases wealth at the equilibrium prices increases utility. That is the converse direction of the profit test: **a technology can be used to make everyone better off if and only if it makes a profit at equilibrium prices** (in the lecture's phrasing, "if and only if it makes a profit"). The "only if" part is Theorem 4.1 and needs no calculus. The "if" part, as shown here, needs more: the technology must be usable at a small scale, the profit must be split so that every person's wealth rises, and utilities must be differentiable at an interior optimum, so that the first-order approximation is accurate for small changes.

The message the lecturer draws is the laissez-faire argument: in a free market, inventors and their financiers do exactly this profit calculation, so they adopt a technology precisely when it helps. He contrasts it with the Soviet planning story he attributes to Leonid Kantorovich (who shared the Nobel Prize with the Yale economist Tjalling Koopmans): one bureau chose allocations and a separate bureau chose prices, so allocation decisions were made without knowing whether they would make a profit. A second lesson is that firm owners should maximize the *market value* of their firms, which is the present value of their output.

Be careful about what the theorem does *not* say. It takes prices as given and assumes complete, riskless markets and that everybody has the same, correct beliefs. The lecture itself says later parts of the course change "a little bit" of this picture; it is the benchmark that later chapters bend.

## 4.5 The impatience theory of interest

### The price of time

Why is the real rate typically positive? Fisher's answer, in the lecture's summary, is **impatience**: a person values an apple today more than the same apple a year from now. He gave reasons: a poverty of imagination (the apple in your hand is vivid, the apple next year is abstract), the possibility of dying before next year (a future apple is "not a sure thing"), and several others, including self-control. The interest rate is "impatience crystallised into a market rate" (the lecture's phrase). In our model impatience is the discount factor $\gamma_i < 1$.

One more remark before the mathematics. In the lecture Fisher's views on the *origins* of patience among nations and "races" are presented with a warning, and rightly: the passage is a prejudiced and unsupported claim about groups of people, and nothing in this chapter depends on it. The mathematics concerns individuals' discount factors only, whatever causes them.

### The equilibrium real rate in closed form

Take $n$ people with utilities $u^i = \ln x_1 + \gamma_i\ln x_2$, extended endowments $(e^i_1, e^i_2)$, and put $a_i = 1/(1+\gamma_i)$ (the weight on today's apple after normalizing the weights to add to one). This is Chapter 2's Cobb–Douglas economy, and Proposition 2.5 gives, with $p_2 = 1$:

> **Proposition 4.1 (the real rate in a logarithmic economy)**
>
> $1 + r = R = \dfrac{p_1}{p_2} = \dfrac{\sum_i a_i\, e^i_2}{\sum_i (1 - a_i)\, e^i_1}$, where $a_i = \dfrac{1}{1+\gamma_i}$ and $1 - a_i = \dfrac{\gamma_i}{1+\gamma_i}$.

Derivation, so that no step is hidden. Agent $i$'s wealth is $w^i = R e^i_1 + e^i_2$ and she demands $x^i_1 = a_i w^i/R = a_i\big(e^i_1 + e^i_2/R\big)$ of today's apple. The date-1 market clears when $\sum_i x^i_1 = \sum_i e^i_1$:

$$
\sum_i a_i e^i_1 + \frac1R\sum_i a_i e^i_2 = \sum_i e^i_1
\;\Longrightarrow\;
\frac1R\sum_i a_i e^i_2 = \sum_i (1 - a_i)e^i_1 ,
$$

which rearranges into the claim. We assume, as Proposition 2.5 does, that every $\gamma_i > 0$ (so $0 < a_i < 1$) and that both dates have a positive total endowment. Then the denominator is positive because someone has a date-1 endowment and every $1 - a_i > 0$, and the numerator is positive because someone has something tomorrow and every $a_i > 0$. The clearing equation is linear in $1/R$, so it has exactly one solution, and that solution is positive. (Equal clearing of the date-2 market follows from Walras's law, Chapter 2.)

> **Worked example 4.4: the formula on the lecture's economy**
>
> $a_A = \tfrac23$, $a_B = \tfrac12$; $\hat e^A = (1, 3)$, $\hat e^B = (1, 1)$. Numerator: $\tfrac23\cdot 3 + \tfrac12\cdot 1 = \tfrac52$. Denominator: $\tfrac13\cdot 1 + \tfrac12\cdot 1 = \tfrac56$. So $R = \tfrac52\big/\tfrac56 = 3$ ✓, the value found by clearing the market in Section 4.2.

### Three comparative statics

Now we can do Fisher's three famous thought experiments. In each, one parameter of the economy changes and everything else stays fixed (this is **comparative statics**, Chapter 2); we ask which way $R$ moves.

**1. People become more impatient.** Lower $\gamma_i$ for some person $i$ (say from $\tfrac12$ to $\tfrac13$). Then $a_i = 1/(1+\gamma_i)$ rises. In Proposition 4.1 that raises the numerator ($a_i e^i_2$ grows) and lowers the denominator ($(1-a_i)e^i_1$ shrinks), so $R$ **rises**.

The lecture's own argument, which does not need the closed form and so generalizes, goes like this. At the old prices, the more impatient person wants *more* of today's apple (demand $x^i_1 = a_i(e^i_1 + e^i_2/R)$ is increasing in $a_i$), while supply of today's apple has not changed. The date-1 market now has excess demand, and the only way to clear it is to make today's apple more expensive relative to tomorrow's: $p_1/p_2 = R$ rises. In words: if people care less about tomorrow, you must pay them more to save.

**2. People become optimistic about the future.** Raise some $e^i_2$, the date-2 endowment, while $e^i_1$ stays. The numerator of Proposition 4.1 rises, so $R$ **rises**. This surprised a student in the lecture, who said the rate would fall, then reversed. The lecturer's explanation: if you will be richer tomorrow, you want to consume more today too, by borrowing against tomorrow's wealth. Supply today has not changed, so today's apple becomes more expensive relative to tomorrow's. "You have to get them to want to eat all that extra stuff tomorrow", he says: there is now a lot of extra produce tomorrow, and the price of tomorrow's apple relative to today's has to fall to make people hold it, which means a *higher* interest rate.

**3. Wealth is redistributed from the impatient to the patient.** Fisher's most famous example. We need an extra assumption (the lecture says so explicitly): **the rich are the patient** (they became rich because they waited and lent), so "from poor to rich" means "from high $a_i$ to low $a_i$". Move $\varepsilon$ units of today's apple from person $i$ to person $j$ (with $a_i > a_j$). Only the denominator changes, by

$$
-(1-a_i)\varepsilon + (1 - a_j)\varepsilon = (a_i - a_j)\varepsilon > 0 .
$$

A larger denominator means a smaller $R$: the real rate **falls**. Intuitively the impatient person was the one trying to eat today, and she can no longer afford to; the patient person is happy to wait; demand for today's apple falls and today's apple gets cheaper relative to tomorrow's. For a transfer of date-2 apples the numerator changes by $(a_j - a_i)\varepsilon < 0$, and again $R$ falls. If instead wealth moves from the patient to the impatient, every sign reverses and $R$ rises.

> **Theorem 4.2 (Fisher's three comparative statics, logarithmic case)**
>
> In the economy above, with every $\gamma_i > 0$, $e^j_1 > 0$ for at least one person and $e^k_2 > 0$ for at least one person (so that the numerator and denominator of Proposition 4.1 are both positive, before and after the change):
>
> 1. Lowering any $\gamma_i$ (with $e^i_1 + e^i_2 > 0$) strictly raises $R$.
> 2. Raising any date-2 endowment $e^i_2$ strictly raises $R$ (if $a_i > 0$, which always holds).
> 3. Transferring a positive amount of either date's endowment from a person with larger $a$ (more impatient) to a person with smaller $a$ (more patient) strictly lowers $R$; the reverse transfer raises it.

*Proof.* Each statement is one line of Proposition 4.1. Item 1: $\partial R/\partial a_i$ has the sign of $e^i_2 \cdot\text{Den} + e^i_1\cdot \text{Num} > 0$, because $R = \text{Num}/\text{Den}$, $\partial\text{Num}/\partial a_i = e^i_2$ and $\partial\text{Den}/\partial a_i = -e^i_1$; the derivative of the ratio is $(e^i_2\text{Den} + e^i_1\text{Num})/\text{Den}^2$. And $a_i = 1/(1+\gamma_i)$ is decreasing in $\gamma_i$. Item 2: $\partial \text{Num}/\partial e^i_2 = a_i > 0$ with Den unchanged. Item 3: shown above. ∎

> **Worked example 4.5: three experiments on one economy**
>
> Base economy: $a_A = \tfrac23$, $a_B = \tfrac12$, $\hat e^A = (1,3)$, $\hat e^B = (1,1)$; $R = 3$, $\pi_\alpha = 1/R = \tfrac13$.
>
> *More impatient.* $\gamma_A$ falls from $\tfrac12$ to $\tfrac13$, so $a_A = \tfrac34$. Numerator: $\tfrac34\cdot 3 + \tfrac12\cdot 1 = \tfrac{11}{4}$. Denominator: $\tfrac14\cdot 1 + \tfrac12\cdot 1 = \tfrac34$. $R = \tfrac{11}{3} \approx 3.667 > 3$ ✓. Stock $\alpha$ now sells for $1/R = \tfrac{3}{11} \approx 0.273 < 0.333$.
>
> *Windfall.* $A$'s date-2 endowment rises from 3 to 4. Numerator: $\tfrac23\cdot 4 + \tfrac12 = \tfrac{19}{6}$; denominator unchanged at $\tfrac56$. $R = \tfrac{19}{5} = 3.8 > 3$ ✓.
>
> *Redistribution.* Move $\tfrac12$ apple of date-1 endowment from impatient $A$ to patient $B$: $\hat e^A = (\tfrac12, 3)$, $\hat e^B = (\tfrac32, 1)$. Numerator unchanged, $\tfrac52$. Denominator: $\tfrac13\cdot\tfrac12 + \tfrac12\cdot\tfrac32 = \tfrac16 + \tfrac34 = \tfrac{11}{12}$. $R = \tfrac52\cdot\tfrac{12}{11} = \tfrac{30}{11}\approx 2.727 < 3$ ✓. Stock $\alpha$: $\tfrac{11}{30} \approx 0.367 > 0.333$.
>
> *Reversed redistribution* (from patient $B$ to impatient $A$, same size): $\hat e^A = (\tfrac32, 3)$, $\hat e^B = (\tfrac12, 1)$. Denominator: $\tfrac13\cdot\tfrac32 + \tfrac12\cdot\tfrac12 = \tfrac34$; $R = \tfrac52\cdot\tfrac43 = \tfrac{10}{3} > 3$.
>
> Check of one case by direct clearing: in the "more impatient" economy with $p_1 = \tfrac{11}{3}$, $p_2 = 1$, $A$'s wealth is $\tfrac{11}{3} + 3 = \tfrac{20}{3}$ and $B$'s is $\tfrac{11}{3} + 1 = \tfrac{14}{3}$, so $x^A_1 = \tfrac34\cdot\tfrac{20}{3}\cdot\tfrac{3}{11} = \tfrac{15}{11}$ and $x^B_1 = \tfrac12\cdot\tfrac{14}{3}\cdot\tfrac{3}{11} = \tfrac{7}{11}$, which sum to $2$ ✓.

The figure shows what the three experiments do. The curve is *demand for today's apple* as a function of $R$, $D(R) = \sum_i a_i\big(e^i_1 + e^i_2/R\big)$, which falls as $R$ rises. The horizontal line at 2 is the supply of today's apple. The equilibrium rate is where they cross. Watch how each experiment moves the curve and so moves the crossing.

<!-- visual:f4-1 -->

The interactive below lets you perform your own versions of these experiments, and also add inflation, so you can see the real rate respond to taste and endowment while the *nominal* rate moves with inflation. Try: raise $\gamma_A$ toward 1 and watch $R$ fall; then make both people equally patient and note that redistribution has no effect on $R$ when $a_i = a_j$.

<!-- visual:i4-1 -->

### What happens to the stock market

The lecture draws a financial moral. The price of a stock with real dividend $D$ is $D/R$. If dividends are unchanged:

- more impatience raises $R$ and *lowers* stock prices (example 4.5: $\tfrac13 \to \tfrac3{11}$);
- redistribution toward the patient lowers $R$ and *raises* stock prices ($\tfrac13 \to \tfrac{11}{30}$);
- optimism about *personal* endowments raises $R$ and lowers stock prices, but optimism about the dividends themselves raises $D$ as well, and the lecture calls the net effect ambiguous. (In this chapter's logarithmic economy the stock's own price still rises: $D/R = D\cdot\text{Den}/\text{Num}$, and the numerator grows less than in proportion to $D$ as long as people have date-2 income other than this dividend. With more sharply curved utilities the rise in $R$ can outweigh the rise in $D$, which is why, in general, the sign is ambiguous.)

The lecturer ties the redistribution result (the second item) to the previous two decades of rising inequality, falling interest rates and rising stock markets ("just as Fisher would have said"). Treat that as the lecturer's interpretive remark about the period, not as something the model proves: real-world rates and stock prices depend on much more than a two-person logarithmic economy.

### Assumptions and limits

- **Logarithmic utility.** The closed form, and the unconditional signs in Theorem 4.2, use $\ln$ utilities. For general utilities each result follows the same two-step pattern, but each step becomes an assumption: (i) the change must create excess demand for today's good *at the old prices* (for the windfall, today's good must be normal; for redistribution, the giver must spend a larger share of an extra unit of wealth on today's good than the receiver, which is what "more impatient" has to mean; for more impatience, the changed tastes must shift demand toward today); and (ii) aggregate excess demand for today's good must fall as $R$ rises, so that a higher $R$ is the way to clear the market. With logarithmic utilities both steps hold automatically.
- **Patience of the rich** is an *assumption* (Fisher's), not a theorem. Item 3 of Theorem 4.2 is stated in terms of patience and always holds; its "from poor to rich" reading reverses if the rich are the impatient (Exercise 1 shows this happens in the base economy).
- **No risk, no default.** Everyone keeps every promise. This is the gap Shakespeare points to next.

## 4.6 Shakespeare, interest and collateral

### The problem Fisher left open

Everything so far assumed that a promise to pay is a payment. Real borrowers do not always repay. A lender who understands this will not simply read the interest rate off a market; she will ask *what happens if you do not pay me?* The answer is usually **collateral**: an asset that the lender may seize if the borrower defaults. The lecture says that economists "didn't have a good theory of interest until Irving Fisher came along, and didn't understand the role of collateral until even later", and then makes a bold claim, that Shakespeare understood both about 300 years before Fisher. The lecturer reads *The Merchant of Venice* as an essay in economics. This section follows his reading. You do not need to agree with it to learn the economics, and it is a reading: literary scholars read the play differently, and the lecturer himself says that it is both a love story and a commentary on antisemitism (Shylock, the lender, is Jewish, and the religious prohibitions on lending at interest are part of the play's background). His point is that it is *also* about contracts.

### The three contracts

**The loan.** Bassanio needs 3,000 ducats to woo Portia and has no collateral of his own. He asks his friend Antonio, a merchant whose wealth is in ships, to borrow on his behalf. Shylock lends, and so large a sum that he in turn borrows from another lender, Tubal. The two sides argue about interest. Antonio accuses Shylock of charging interest, which good Christians never do, "but to supply the ripe wants of my friend I'll break a custom" (the lecture's quotation). The lecturer reads this as Fisher's theory in a nutshell: Bassanio is *impatient* (the "ripe wants": Portia may marry someone else if he waits) and is willing to pay a high rate; Shylock is *patient*. Shylock tells the story of Jacob and the spotted lambs to defend profit from lending; Antonio replies that Jacob's gain was a reward for bearing *risk*, not interest. In the end the stated interest rate is zero ("no doit of usance"), and the real bargaining is over something else: if Antonio fails to pay on time, "let the forfeit be an equal pound of your fair flesh". That is the collateral.

Two features matter. First, the collateral is posted by *Antonio*, not by Bassanio, because Antonio's collateral is worth more. Shylock wants a promise he can believe. Second, the interest rate and the collateral are *substitutes* in the bargain: the zero rate is only acceptable because the collateral is so harsh. This is the idea Fisher never had. The lecturer's summary: Shakespeare "understood the impatience theory of interest" and then asked the next question: how do we know the borrower will keep his promise?

**The caskets.** Portia's father has arranged that a suitor chooses one of three caskets (gold, silver, lead); only one holds her portrait, and a suitor who chooses wrongly must swear never to marry. The lecturer reads this as a contract with a very high risk, which draws only suitors who really want the prize, and as a device for Shakespeare to discuss risk and return: a higher risk is accepted only for a higher expected reward. We return to risk in later chapters.

**The ring.** Portia gives Bassanio a ring, which he swears never to part with. When he later gives it to the disguised "judge", it is another broken promise, a small default, and Antonio again "steps in" to stand guarantor for his future conduct.

### The trial: change the collateral, not the rate

Calamity strikes: Antonio's ships appear lost, and Shylock demands his forfeit. Portia, now enormously rich (she offers 6,000, then 12,000 and finally 36,000 ducats against a debt of 3,000), pays in vain: Shylock insists on the contract, and argues that Venice, a commercial city, cannot survive if it does not enforce contracts. Portia, disguised as the judge, asks "Who is the merchant here and which is the Jew?" The lecturer notes that the question is *economic*: she asks who is the borrower and who is the lender.

Her ruling is the part the lecturer finds most striking. Contracts must be enforced, she says, but she does not reduce the interest rate and does not forgive part of the principal. She holds that the *collateral* was wrongly specified: the forfeit is a pound of flesh, but "not a drop of blood". The state intervenes to change neither the rate nor the principal, only the **collateral** (in the lecturer's words, "the leverage was wrong").

This is the lesson that the lecturer promises will occupy most of the rest of the course: that the financial crisis he was teaching in the shadow of was, in his analysis, a mistake about *how much collateral to demand*, and that a central bank should monitor collateral and not only the interest rate. That is a thesis of the course and of the lecturer (Chapter 1 discussed the leverage critique); this chapter only introduces it.

### A small model of collateral (Beyond the course)

Here is the simplest arithmetic version, which the lecture does not give but which makes the idea concrete. It is *author-created* and rests on an assumption, risk neutrality, that the course introduces only later.

A borrower promises to pay $F$ at date 2. His collateral will be worth $V$ at date 2, an uncertain amount. If $V \ge F$ the lender is paid in full; if $V < F$ the borrower defaults and the lender seizes the collateral, worth $V$. So the lender receives

$$
\min(F, V).
$$

Suppose the lender is **risk neutral** (cares only about the expected payoff) and the safe interest rate is $i$; then the loan's value today is $E[\min(F, V)]/(1 + i)$.

> **Worked example 4.6: the same promise with two different collaterals**
>
> $F = 100$, $i = 5\%$. The collateral is worth either $V_{\text{up}}$ or $V_{\text{down}}$, each with probability $\tfrac12$.
>
> *Unsecured but certain.* If the promise is perfectly safe, the price is $100/1.05 = 95.24$ and the interest rate implied by paying 95.24 now for 100 later is 5%.
>
> *Collateral 130 or 70.* The lender collects $\min(100, 130) = 100$ or $\min(100, 70) = 70$. Expected payoff $\tfrac12(100 + 70) = 85$. Value today $85/1.05 = 80.95$. The *implied interest rate* on the promise is $100/80.95 - 1 = 23.5\%$.
>
> *Collateral 120 or 40.* Payoffs are $100$ and $40$, expected payoff $70$, value $70/1.05 = 66.67$, implied rate $100/66.67 - 1 = 50\%$.
>
> The *same promise* of 100, to the same lender at the same safe rate, is worth 95.24, 80.95 or 66.67 depending only on the collateral. Equivalently, the borrower must accept an "interest rate" of 5%, 23.5% or 50%. Quoting a rate without describing the collateral says almost nothing.

This is an **assumption-laden illustration**: probabilities, risk neutrality and a single default rule are all inventions of the example. What it shows is the mechanism Shakespeare dramatised: collateral and the price of credit move together, and a change in collateral can change the effective price of a loan as much as a change in the stated interest rate.

The lecture also flags where this bites the formula you are about to meet. The no-arbitrage price of a bond in Section 4.7 holds "as long as nobody's doubting the other people keeping their promises" (the lecture's words, and, he adds, "something Shakespeare would have been suspicious of").

## 4.7 Present value and the vocabulary of finance

The second half of Lecture 7 turns Fisher's idea into a small set of working definitions. Each one is a present-value statement. Remember where you are: an economy has solved its general equilibrium, and in it you can buy a promise of \$1 at each future date.

### Zero-coupon prices and present value

Write $\pi_t$ for the number of dollars you pay today to receive exactly one dollar at date $t$. Such a claim is called a **zero-coupon bond**, or a **zero**, because there is no coupon in between. Everyone in the market knows these prices (the lecture says every hedge fund and bank "knows what $\pi_t$ is at the beginning of each day"). Fisher's *real* counterpart is $p_t$: the price today, in apples, of one apple at date $t$.

If the market has a constant interest rate $i$ per period, a dollar today becomes $(1+i)$ next year and $(1+i)^t$ in $t$ years. Turning this around gives

$$
\pi_t = \frac{1}{(1+i)^t}.
$$

Many expressions in finance assume this constant-rate form, but the general $\pi_t$ is what the market actually quotes.

> **Theorem 4.3 (present-value pricing by no arbitrage)**
>
> An asset paying $m_t$ dollars at each date $t = 1, \ldots, T$ must be priced at
>
> $\text{PV} = \sum_{t=1}^{T} \pi_t\, m_t$,
>
> provided everyone can buy and sell zeros at the prices $\pi_t$ and all promises are kept. With a constant rate $i$ this is $\text{PV} = \sum_{t=1}^{T} m_t/(1+i)^t$.

*Proof.* Suppose the asset's market price $P$ is below $\sum_t \pi_t m_t$. Buy the asset and, at the same time, sell $m_t$ zeros maturing at each date $t$. The asset pays you $m_t$ at date $t$, exactly what you owe on the zeros, so you have no obligations left in the future. Today you receive $\sum_t \pi_t m_t - P > 0$ with nothing to pay later: an arbitrage. If instead $P > \sum_t\pi_t m_t$, sell the asset and buy the zeros $m_t$ for each date; the zeros pay what you owe on the asset, and again you keep the positive difference. Prices can persist only if $P = \sum_t \pi_t m_t$. ∎

Notice what the proof needs: that the *same* dollar at date $t$ has the same price whether it comes from the asset or from a zero. That is the one-price principle of Fisher's no-arbitrage; it does not need anyone's utility function.

### The doubling rule

How long does money take to double at an interest rate $i$ per year? We need $n$ such that $(1+i)^n = 2$. Taking natural logs, $n\ln(1+i) = \ln 2$, so

$$
n = \frac{\ln 2}{\ln(1+i)} .
$$

With $\ln 2 \approx 0.693$ and the second-order Taylor approximation $\ln(1+i) \approx i - i^2/2$ (the derivative of $\ln x$ is $1/x$, which is 1 at $x = 1$, and the second derivative is $-1/x^2 = -1$ there), this gives $n \approx 0.693/(i - i^2/2)$. For tiny $i$ the square is negligible and $n \approx 0.693/i$, i.e. $69.3/(\text{rate in percent})$ years. For rates around 6–10% the missing $i^2/2$ matters: at $i = 0.07$ the denominator is $0.07 - 0.00245 = 0.06755$ and $n \approx 10.26$, close to $72/7 = 10.29$. That is why the lecture recommends dividing by 72 rather than 69 for the common range 4–10%.

> **Key idea: the rule of 72**
>
> At $i$ percent per year, money doubles in about $72/i$ years. Examples from the lecture: at 6%, 12 years; at 8%, 9 years; at 10%, a little over 7 years.

The table compares the rule with the exact answer $\ln 2/\ln(1+i)$ (computed with a calculator).

| Rate $i$ | Exact doubling time (years) | $72/i$ | $69.3/i$ |
|---|---|---|---|
| 1% | 69.66 | 72.00 | 69.30 |
| 2% | 35.00 | 36.00 | 34.65 |
| 3% | 23.45 | 24.00 | 23.10 |
| 6% | 11.90 | 12.00 | 11.55 |
| 8% | 9.01 | 9.00 | 8.66 |
| 10% | 7.27 | 7.20 | 6.93 |
| 12% | 6.12 | 6.00 | 5.78 |
| 20% | 3.80 | 3.60 | 3.47 |

Notice that 72 is best near 8%, and that a still better mental rule is $69.3/i + 0.35$ years (it comes from $\ln 2/(i - i^2/2) \approx (\ln 2/i)(1 + i/2)$). The figure plots the three curves.

<!-- visual:f4-2 -->

> **Worked example 4.7: Manhattan for 24 dollars, and the price of a one-percent fee**
>
> The lecture's story: Manhattan was reportedly sold for \$24 in 1646. How much is \$24 worth 360 years later, in 2006, at 6%?
>
> Rule of 72: doubling takes 12 years, so $360/12 = 30$ doublings, and $2^{30} \approx 1.07\times 10^9$. The result is $24 \times 1.07\times 10^9 \approx \$25.8$ billion (the lecturer rounds $2^{30}$ to a billion and says about \$24 billion). Exact: $24\times 1.06^{360} = \$30.9$ billion.
>
> At 7%: the rule gives a doubling every $72/7$ years, so $360\big/(72/7) = 35$ doublings; $2^{35}\approx 3.44\times 10^{10}$, so \$24 grows to about \$825 billion (the lecturer's rounded figure is \$768 billion). Exact: $24 \times 1.07^{360} = \$908.6$ billion.
>
> The moral the lecturer draws: one percentage point is worth a fortune over a long time. Over a shorter, more human horizon of 36 years: \$24 at 6% grows to $24\times 1.06^{36} = \$195.53$; at 7% to \$274.17. The ratio of the two is $1.07^{36}/1.06^{36} = 1.402$, so the 6% saver ends with only $1/1.402 = 71.3\%$ of what the 7% saver has: **28.7% of the final wealth is lost** (the lecture's figure is 28.6%). A fund that charges 1% a year takes about that share of your money over 36 years, because it takes 1% *of a balance that keeps growing*.

### Coupon bonds

A **coupon bond** with face value $F$ (usually 100 or 1,000), coupon rate $c$ and maturity $T$ pays a fixed coupon $C = cF$ at the end of each of the years $1, \ldots, T$, and in addition returns the **principal** $F$ at the end of year $T$. A "6% bond" with $F = 100$ and $T = 5$ pays $6, 6, 6, 6, 106$. By Theorem 4.3 its price is

$$
P = \sum_{t=1}^{T}\frac{C}{(1+i)^t} + \frac{F}{(1+i)^T}.
$$

> **Proposition 4.2 (a bond whose coupon rate equals the interest rate is worth its face value)**
>
> If $c = i$, then $P = F$ for every maturity $T$.

*Proof by replication (the lecture's argument).* Put $F$ dollars in a bank at rate $i$. After a year you hold $F(1+i) = F + C$. Withdraw $C$ and spend it; $F$ stays in the bank. Repeat each year; in year $T$ you withdraw $F + C$. That is exactly the cash flow of the bond: $C, C, \ldots, C, F + C$. Two ways to get the same cash flow must cost the same, so the bond is worth $F$. ∎

*Proof by algebra, after Proposition 4.3 below:* the coupons form an annuity of $C = iF$, worth $F\big[1 - (1+i)^{-T}\big]$, and the principal is worth $F(1+i)^{-T}$; the two add to $F$.

> **Worked example 4.8: a 6% five-year bond when the market rate is 8%**
>
> Cash flows $6, 6, 6, 6, 106$; $i = 8\%$.
>
> $\dfrac{6}{1.08} + \dfrac{6}{1.08^2} + \dfrac{6}{1.08^3} + \dfrac{6}{1.08^4} + \dfrac{106}{1.08^5} = 5.556 + 5.144 + 4.763 + 4.410 + 72.142 = 92.01$.
>
> The bond sells *below* its face value of 100 because its coupon is less than the market rate. A zero-coupon bond with the same face and maturity sells for $100/1.08^5 = 68.06$. At $i = 6\%$ the same bond is worth exactly 100 (Proposition 4.2).

### Perpetuities and annuities

A **perpetuity** pays $C$ every year forever. Its value is

$$
\text{PV}_{\text{perp}} = \sum_{t=1}^{\infty}\frac{C}{(1+i)^t} = \frac{C}{i} .
$$

Reasoning in the lecture's way: if you have $C/i$ in the bank at rate $i$, you can spend the interest $C$ every year and the principal never shrinks, which reproduces the perpetuity. Algebraically, it is a geometric series with first term $C/(1+i)$ and ratio $1/(1+i) < 1$, whose sum is $\dfrac{C/(1+i)}{1 - 1/(1+i)} = \dfrac{C}{i}$. Example from the lecture: at 6%, a perpetuity of 12 a year is worth $12/0.06 = 200$.

An **annuity** pays $C$ every year for a fixed number $T$ of years and then stops; there is no principal. (An annuity may also be indexed to inflation, or last as long as the holder lives; the lecture says the most important annuity in the economy is Social Security.) The idea for its value: an annuity that stops after $T$ years is a perpetuity *minus* a perpetuity that starts at date $T$. The second perpetuity pays $C$ at dates $T + 1, T + 2, \ldots$, so at date $T$ it is worth $C/i$, and today it is worth $\dfrac{C/i}{(1+i)^T}$.

> **Proposition 4.3 (value of an annuity)**
>
> $\text{PV}_{\text{ann}}(C, i, T) = \dfrac{C}{i}\left[1 - \dfrac{1}{(1+i)^T}\right]$.
>
> Equivalently, to deliver a present value $V$ over $T$ years you need the payment $C = V\, i\big/\big[1 - (1+i)^{-T}\big]$.

*Proof by subtraction.* The cash flows (C at each of the years $1, \ldots, T$) equal (C at each of $1, 2, \ldots$) minus (C at each of $T+1, T+2, \ldots$). Present values add: $\frac Ci - \frac{C}{i}(1+i)^{-T}$. ∎ *Proof by geometric sum.* $\sum_{t=1}^{T} C v^t$ with $v = 1/(1+i)$ equals $C v (1 - v^T)/(1 - v)$ and $1 - v = i/(1+i)$, so this is $C(1 - v^T)/i$ ✓. ∎

The figure shows the subtraction as bars on a timeline.

<!-- visual:f4-3 -->

> **Worked example 4.9: the lecture's two annuity calculations**
>
> *(a) Value from the rule of 72.* An annuity pays 12 a year for 24 years at 6%. The perpetuity would be worth 200. At 6% the money doubles every 12 years, so in 24 years it quadruples, and the far-off perpetuity is worth $\tfrac14$ of itself today. The annuity is worth $200\,(1 - \tfrac14) = 150$. Exact: $1.06^{24} = 4.049$, so $200\,(1 - 1/4.049) = 150.60$.
>
> *(b) Payment from value.* You hand an insurance company 100,000 and want a 30-year annuity at 8%. A perpetuity would pay $8{,}000$. By the rule of 72 the money doubles every 9 years, so in 27 years it doubles three times to $8\times$; with three more years at 8%, say $1.08^{30} \approx 10$. The far-off part is worth $\tfrac1{10}$, so the annuity is worth $\tfrac9{10}$ of the perpetuity. To deliver 100,000 you need $\tfrac{10}{9}\times 8{,}000 = 8{,}888.89$ a year (the lecture's 8,888). Exact: $1.08^{30} = 10.063$ and $C = 100{,}000\times 0.08\big/(1 - 1/10.063) = 8{,}882.74$.
>
> The mental shortcuts land within half a percent of the exact answers (150 against 150.60 is 0.4% low; 8,888.89 against 8,882.74 is 0.07% high).

### Mortgages

A **fixed-rate mortgage** is an annuity in the borrower's hands. It is defined by a **principal** $V$ (the amount borrowed, the "face value"), a quoted annual **coupon rate** $i$, and a **maturity**, usually 30 years (sometimes 15). The borrower's payments are the annuity payment whose present value, at the mortgage rate, equals the principal. With annual payments, a 100,000 mortgage at 8% over 30 years requires $8{,}882.74$ a year, from Example 4.9(b).

In practice payments are monthly, and the monthly rate is the **quoted annual rate divided by 12** (the lecture's remark: instead of quoting the monthly rate, the market quotes it times 12). So the monthly rate is $m = i/12$, there are $12T = 360$ payments, and

$$
C_{\text{month}} = V\,\frac{m}{1 - (1+m)^{-360}} .
$$

> **Worked example 4.10: a monthly mortgage and its first payment**
>
> $V = 100{,}000$, quoted $i = 8\%$, so $m = 0.08/12 = 0.006667$ and $360$ payments. $(1 + m)^{360} = 10.9357$ so $(1+m)^{-360} = 0.09144$ and
>
> $C_{\text{month}} = 100{,}000\times 0.006667/(1 - 0.09144) = \$733.76$.
>
> First month: interest $= 100{,}000\times 0.006667 = 666.67$, so principal repaid is $733.76 - 666.67 = 67.10$ and the new balance is $99{,}932.90$. The payments total $360\times 733.76 = \$264{,}155$, so the borrower pays about 164,000 in interest over the life of the loan.
>
> The monthly quote hides a compounding effect: 8% compounded monthly is an effective annual rate of $(1.006667)^{12} - 1 = 8.30\%$.

A caution about the source. The lecture says the monthly payment would be "slightly more than 8,888 divided by 12", and writes the monthly factor as "1.067". Both look like slips: the monthly factor is $1.00667$, and the exact monthly payment (733.76) is *less* than $8{,}882.74/12 = 740.23$, because paying monthly means repaying principal earlier, which saves interest. We use the computed figures.

The mortgage appears again in the lecture's closing remark that "everybody on Wall Street knows what a perpetuity is" and how to value it, and an annuity is almost the same; the only twist for a mortgage is monthly compounding. The interactive lets you vary principal, rate and maturity and watch the balance fall.

<!-- visual:i4-2 -->

## 4.8 Applications: Fisher's recipe at work

Both of the lecture's closing applications use the same Fisherian recipe: *work in real terms with the real rate, and treat a stream of equal payments as an annuity*.

### A professor's lifetime budget

A university professor earns 115,000 a year (the figure the lecturer used when he wrote the notes), with raises that exactly match 3% inflation. She will work for 30 years and live 30 more, and wants *level real consumption* for all 60 years. How much can she spend each year (in today's money)?

Fisher's advice is to ignore the year-by-year mess of nominal deposits, raises and inflation, and to look through to real quantities. The nominal rate is 5.3% and inflation 3%:

$$
1 + r = \frac{1.053}{1.03} = 1.0223, \qquad r \approx 2.23\% \quad(\text{the lecture rounds to } 2.3\%).
$$

Her real income is a constant 115,000 for 30 years, an annuity, whose present value is

$$
\text{PV} = \frac{115{,}000}{r}\Big[1 - (1+r)^{-30}\Big] = \$2{,}494{,}949 .
$$

(The lecture's mental version: $115{,}000/0.023 \approx 5$ million for the perpetuity, halved because $1.023^{30}\approx 2$; result about 2.5 million.) In the language of the budget set (Section 2.5, with goods at different dates), this is the right-hand side $p_1 e_1 + p_2 e_2 + \cdots + p_{30} e_{30}$ with $p_t = (1+r)^{-t}$, and consumption of $C$ for 60 years costs $\sum_{t=1}^{60} p_t C$ on the left. A level consumption stream is an annuity of 60 years:

$$
\frac{C}{r}\Big[1 - (1+r)^{-60}\Big] = \text{PV}
\quad\Longrightarrow\quad
C = \text{PV}\cdot\frac{r}{1 - (1+r)^{-60}} = \$75{,}880 \text{ per year (real)}.
$$

With the lecture's rounding ($1.023^{60}\approx 4$, so the factor is $\tfrac34$): $C = 2.5\text{ million}\times 0.023/0.75 \approx 76{,}700$, which the lecture states as "about 76,000". The nominal amount grows 3% a year with prices.

Two assumptions are doing real work here: she can borrow and lend at the real rate of 2.23%, and she is sure of her income and her lifespan.

### Deferred maintenance at a university

The lecture's last example: a university president announces that buildings have been neglected and need 100 million a year for 10 years, a "huge expense" that, he proposes, should be met by cutting 15% of the faculty. A faculty committee has to respond, and the lecturer was on it. How would you analyze it?

His method is a three-step present-value argument.

1. A one-time catch-up cost is a 10-year annuity of 100 million. Compute its present value at the endowment's real return (the lecture says the university uses 5%).
2. A university lasts forever, and the catch-up repairs benefit all future generations, so the *present* generation should not bear them alone. Spread the cost over all time: find the perpetuity $C$ whose present value equals the annuity's.
3. Compare that perpetual yearly cost with the budget.

> **Worked example 4.11: the cost of the catch-up spread forever**
>
> At $r = 5\%$: $\text{PV} = 100\times\dfrac{1 - 1.05^{-10}}{0.05} = 772.17$ million. The perpetuity with the same present value has $C = 0.05\times 772.17 = 38.6$ million a year, about 3.9% of a 1-billion-dollar budget (the lecture says the whole budget is about a billion). That is far below the 100 million a year (10% of the budget) that the president's plan would charge for 10 years, and it is not the 15% cut in faculty.
>
> A caution about the source: the lecturer ends the class by saying the answer "comes to 32 million a year", with the calculation deferred to the next class. At 5% we obtain 38.6 million. The 32 million figure corresponds to a discount rate of about 3.9% (at 4% the same method gives 32.4 million), so the number quoted in the transcript either uses a different rate than the 5% he mentions or is a figure not derived in this lecture. We have not relied on it.

The structure of the argument is the point: *turn a lump of future cash flows into a perpetuity with the same present value, and then ask whether the perpetuity is affordable*. Students in the lecture suggested two alternatives that you can now evaluate: ask donors to hand over the present value up front (about 772 million at 5%, "three quarters of a billion" in the lecturer's words), or short an annuity, borrowing against the future.

## 4.9 Exercises

Unless stated otherwise, "the base economy" is the economy of Section 4.2: $u^A = \ln x_1 + \tfrac12\ln x_2$, $u^B = \ln x_1 + \ln x_2$, extended endowments $\hat e^A = (1, 3)$ and $\hat e^B = (1, 1)$, with $R = 3$.

1. **(Concept)** For each change in the base economy, state whether the real rate and the price of a stock with a fixed real dividend rise or fall, and give a one-sentence reason: (a) both people become more impatient; (b) both people learn they will be richer next year; (c) wealth moves from the impatient person to the patient one; (d) wealth moves from the patient person to the impatient one. Fisher stated (c) as "wealth moves from the poor to the rich". What extra assumption turns (c) into that statement, and does it hold in the base economy? (Compare the two people's wealths at the equilibrium prices.)
2. **(Computation)** Use the Fisher equation. (a) With a nominal rate of 5.3% and inflation of 3%, find the exact real rate and the approximation $i - g$. (b) With a real rate of 2% and inflation of 4%, find the nominal rate. (c) With a nominal rate of 1% and inflation of 2%, find the real rate.
3. **(Computation)** In the base economy let money prices be $q_1 = 1$ and $q_2 = 3$ (200% inflation). Find the nominal rate $i$, the price of a nominal bond that pays 1 dollar at date 2, and confirm that the nominal and real valuations of stock $\alpha$ agree.
4. **(Computation)** In the base economy, person $A$'s discount factor falls from $\tfrac12$ to $\tfrac14$. Find the new $R$ and the new price of stock $\alpha$, and compare with the case $\gamma_A = \tfrac13$ of Worked example 4.5.
5. **(Computation)** In the base economy, person $B$'s discount factor falls from 1 to $\tfrac12$. Find $R$ and both people's date-1 consumption, and verify that the date-1 market clears.
6. **(Computation)** In the base economy suppose a windfall of 2 extra apples at date 2 arrives (a) to person $B$, or (b) to person $A$. Find $R$ in each case and explain why they differ even though the aggregate windfall is the same.
7. **(Computation)** In the base economy, move one half of an apple of *date-2* endowment from person $A$ to person $B$. Find the new $R$ and say what happens to the price of stock $\alpha$.
8. **(Proof)** Prove that if all agents in a logarithmic economy have the same discount factor, then any redistribution of date-1 or date-2 endowments among them leaves $R$ unchanged. Compute $R$ for $\gamma = \tfrac12$ for everyone when the total endowments are $(E_1, E_2) = (2, 4)$.
9. **(Application)** In the base economy a technology turns $1$ apple today into $\theta$ apples tomorrow. (a) Compute its profit at the equilibrium prices $(1, \tfrac13)$ and find the break-even $\theta$. (b) For $\theta = 3.6$ run it at scale $0.1$ and split the output equally: each person gives up half of the input and receives half of the output. Compute the change in each person's wealth and utility.
10. **(Computation)** Price a 5-year coupon bond with face 100 and a 6% annual coupon if the market rate is (a) 6% and (b) 8%. For (b) also price a 5-year zero with face 100.
11. **(Computation)** (a) How many years does it take to double money at 9%? Compare with the rule of 72. (b) How long to triple at 5%? Find a "rule of $x$" for tripling, in the style of the rule of 72, from $\ln 3$.
12. **(Computation)** Find the present value of a 20-year annuity of 5,000 a year at 4%. What perpetuity-based shortcut gives a rough check?
13. **(Computation)** A 200,000 mortgage has a quoted 6% rate, 30-year maturity and monthly payments. Find the monthly payment, the interest and principal portions of the first payment, the balance after it, and the effective annual rate.
14. **(Proof)** Show that a coupon bond with coupon $C$, face $F$, maturity $T$ and market rate $i$ has price $F + (C - iF)\,\dfrac{1 - (1+i)^{-T}}{i}$. Deduce Proposition 4.2 and use the formula to price an 8% coupon, 5-year bond with face 100 at a market rate of 6%.
15. **(Application)** A worker earns 60,000 a year in real terms for 40 years and then lives on savings for 25 years. At a real rate of 3%, what level real consumption can she afford for all 65 years?
16. **(Application)** Redo the deferred-maintenance calculation of Worked example 4.11 at discount rates of 4% and 6%. How does the perpetuity-equivalent yearly cost change with the rate, and why?
17. **(Concept and computation)** A borrower promises 100 at date 2. His collateral is worth 150 or $V_d$ with probability $\tfrac12$ each; the lender is risk neutral and the safe rate is 5%. (a) For $V_d = 60$ find the loan's value and the implied interest rate on the promise. (b) What $V_d$ makes the loan worth 90? (c) In a sentence, how does this connect to Portia's ruling?

### Solutions

> **Solution 4.1**
>
> (a) More impatience: $a_i$ rises for both, so $R$ rises (demand for today's apple at old prices rises). Stock prices $D/R$ fall.
>
> (b) Richer tomorrow: numerators rise, so $R$ rises; stock prices (with *dividends* unchanged) fall. The people want to consume more now, and today's apple must become dearer relative to tomorrow's.
>
> (c) Wealth from the impatient to the patient: the date-1 demand falls, $R$ falls and stock prices rise.
>
> (d) The reverse: $R$ rises and stock prices fall.
>
> Conclusions (c) and (d), stated in terms of patience, follow from the model alone: for a transfer from $i$ to $j$ the change in $R$ has the sign of $a_j - a_i$. To restate (c) as "from the poor to the rich" you need Fisher's extra assumption that the rich are the patient. It fails in the base economy: at $p = (3, 1)$, $A$'s wealth is $6$ and $B$'s is $4$, so the *richer* person $A$ is the *impatient* one ($a_A = \tfrac23 > a_B = \tfrac12$). Here a transfer from the poorer $B$ to the richer $A$ *raises* $R$.

> **Solution 4.2**
>
> (a) $1 + r = 1.053/1.03 = 1.022330$, so $r = 2.233\%$. The approximation $i - g = 2.3\%$ is off by 0.067 percentage points because it ignores the cross term $rg$.
>
> (b) $1 + i = (1.02)(1.04) = 1.0608$, so $i = 6.08\%$.
>
> (c) $1 + r = 1.01/1.02 = 0.990196$, so $r = -0.98\%$, about $-1\%$ as in the lecture.

> **Solution 4.3**
>
> Real economy unchanged: $\pi_\alpha = \tfrac13$ apples, i.e. \$1/3 at $q_1 = 1$. One dollar buys 3 shares, which pay 3 apples at date 2, worth $3 \times 3 = 9$ dollars. So $1 + i = 9$, $i = 800\%$, and the Fisher equation checks: $(1+r)(1+g) = 3\times 3 = 9$.
>
> The bond pays 1 dollar at date 2, so it costs $1/(1+i) = 1/9$ dollars.
>
> Nominal valuation of the stock: the dividend is 1 apple at $q_2 = 3$, that is 3 dollars; discounted at the nominal rate, $3/9 = 1/3$ dollar. This equals the real valuation $q_1\cdot\tfrac13 = \tfrac13$. ✓

> **Solution 4.4**
>
> $\gamma_A = \tfrac14$ gives $a_A = 1/(1 + \tfrac14) = \tfrac45$. Numerator: $\tfrac45\cdot 3 + \tfrac12\cdot 1 = \tfrac{12}{5}+\tfrac12 = \tfrac{29}{10}$. Denominator: $\tfrac15\cdot 1 + \tfrac12\cdot 1 = \tfrac7{10}$. $R = \tfrac{29}{10}\cdot\tfrac{10}{7} = \tfrac{29}{7} \approx 4.143$.
>
> Stock $\alpha$: $1/R = \tfrac{7}{29}\approx 0.241$. With $\gamma_A = \tfrac13$ we had $R = 3.667$ and a price of $0.273$; with $\gamma_A = \tfrac12$, $R = 3$ and price $0.333$. As impatience grows ($\gamma_A$: $\tfrac12\to\tfrac13\to\tfrac14$) the rate rises ($3\to 3.67\to 4.14$) and the stock falls.

> **Solution 4.5**
>
> $\gamma_B = \tfrac12$ gives $a_B = \tfrac23$. Numerator: $\tfrac23\cdot 3 + \tfrac23\cdot 1 = \tfrac83$. Denominator: $\tfrac13\cdot 1 + \tfrac13\cdot 1 = \tfrac23$. $R = 4$.
>
> Wealths (with $p_2 = 1$, $p_1 = 4$): $w^A = 4\cdot 1 + 3 = 7$, $w^B = 4\cdot 1 + 1 = 5$. Date-1 consumption: $x^A_1 = \tfrac23\cdot 7/4 = \tfrac76$ and $x^B_1 = \tfrac23\cdot 5/4 = \tfrac56$. Sum $= 2$, the date-1 supply. ✓

> **Solution 4.6**
>
> (a) $e^B_2$ rises from 1 to 3. Numerator: $\tfrac23\cdot 3 + \tfrac12\cdot 3 = \tfrac72$; denominator $\tfrac56$. $R = \tfrac72\cdot\tfrac65 = \tfrac{21}{5} = 4.2$.
>
> (b) $e^A_2$ rises from 3 to 5. Numerator: $\tfrac23\cdot 5 + \tfrac12\cdot 1 = \tfrac{23}{6}$; $R = \tfrac{23}{6}\cdot\tfrac65 = \tfrac{23}{5} = 4.6$.
>
> The aggregate windfall is the same (2 apples), but the windfall goes to person $A$ in (b), who is more impatient: she spends a larger fraction of any extra wealth on today's apple ($a_A = \tfrac23$ against $a_B = \tfrac12$), so demand for today's apple rises more and $R$ must rise more. In the formula the numerator increases by $a_i\times 2$.

> **Solution 4.7**
>
> $\hat e^A = (1, \tfrac52)$, $\hat e^B = (1, \tfrac32)$. Numerator: $\tfrac23\cdot\tfrac52 + \tfrac12\cdot\tfrac32 = \tfrac53 + \tfrac34 = \tfrac{29}{12}$. Denominator unchanged, $\tfrac56$. $R = \tfrac{29}{12}\cdot\tfrac65 = \tfrac{29}{10} = 2.9 < 3$. Stock $\alpha$ rises from $0.333$ to $1/2.9 = 0.345$.

> **Solution 4.8**
>
> If $a_i = a$ for all $i$, Proposition 4.1 gives
>
> $R = \dfrac{a\sum_i e^i_2}{(1-a)\sum_i e^i_1} = \dfrac{a}{1-a}\cdot\dfrac{E_2}{E_1}$,
>
> where $E_t$ is the total endowment at date $t$. Only the totals appear, so moving endowments from one person to another leaves them, and $R$, unchanged. (This is why Fisher's redistribution result needs people to *differ* in patience.)
>
> For $\gamma = \tfrac12$, $a = \tfrac23$, so $a/(1-a) = 2$ and $R = 2\cdot 4/2 = 4$.

> **Solution 4.9**
>
> (a) Profit per unit $= p\cdot y = -1\cdot 1 + \theta\cdot\tfrac13 = \theta/3 - 1$, zero when $\theta = 3 = 1 + r$.
>
> (b) At scale 0.1 and $\theta = 3.6$ the technology uses 0.1 apples today and makes $0.36$ apples tomorrow. Each person gives up $0.05$ today and receives $0.18$ tomorrow. Wealth change at the old prices: $-0.05 + \tfrac13\cdot 0.18 = -0.05 + 0.06 = +0.01$ for each.
>
> Utility change for $A$: $\ln(\tfrac43 - 0.05) + \tfrac12\ln(2.18) - \ln\tfrac43 - \tfrac12\ln 2 \approx +0.00487$. For $B$: $\ln(\tfrac23 - 0.05) + \ln 2.18 - \ln\tfrac23 - \ln 2 \approx +0.00822$. Both positive: the profitable technology improves both people.

> **Solution 4.10**
>
> (a) At $i = 6\% = c$, the price is 100 by Proposition 4.2. (Check: $6\times 4.212364 + 100/1.338226 = 25.274 + 74.726 = 100.000$.)
>
> (b) At $i = 8\%$: $92.01$ (Worked example 4.8). The zero with face 100 costs $100/1.08^5 = 100/1.469328 = 68.06$.

> **Solution 4.11**
>
> (a) $n = \ln 2/\ln 1.09 = 0.693147/0.086178 = 8.04$ years; $72/9 = 8$, an error of 0.04 years.
>
> (b) Tripling at 5%: $\ln 3/\ln 1.05 = 1.098612/0.048790 = 22.52$ years. Since $\ln 3 \approx 1.1$, the analogue of the rule of 69.3 is "110 over the rate in percent": $110/5 = 22$ years. Like the rule of 69.3, it understates the time, more so at higher rates. The analogue of the rule of 72 calibrates the numerator at a typical rate such as 8%: the exact tripling time there is $\ln 3/\ln 1.08 = 14.27$ years, and $8\times 14.27 \approx 114$, giving a "rule of 114". At 5% it gives $114/5 = 22.8$ years, closer to the exact 22.52 than the 22 from the rule of 110.

> **Solution 4.12**
>
> $1.04^{20} = 2.191123$, so $1 - 1/2.191123 = 0.543613$. Value $= \dfrac{5{,}000}{0.04}\times 0.543613 = 125{,}000\times 0.543613 = 67{,}951.63$.
>
> Rough check: the perpetuity is worth $125{,}000$. At 4% money doubles in 18 years, so in 20 years it grows a little more than twofold ($2.19$) and the far-off tail of the perpetuity is worth a little less than half of it. The annuity is then a little more than half of 125,000, which is consistent with $67{,}951.63$.

> **Solution 4.13**
>
> Monthly rate $m = 0.06/12 = 0.005$, $n = 360$. $(1.005)^{360} = 6.022575$, so $(1.005)^{-360} = 0.166042$. Payment: $200{,}000\times 0.005/(1 - 0.166042) = 1000/0.833958 = \$1{,}199.10$.
>
> First payment: interest $= 200{,}000\times 0.005 = 1{,}000.00$; principal $= 1{,}199.10 - 1{,}000.00 = 199.10$; balance $= 200{,}000 - 199.10 = 199{,}800.90$.
>
> Effective annual rate: $1.005^{12} - 1 = 0.061678$, about $6.17\%$. Total paid: $360\times 1{,}199.10 = 431{,}676$.

> **Solution 4.14**
>
> Split the bond's cash flows into the coupons $C$ for $T$ years (an annuity) and the face $F$ at $T$:
>
> $P = C\,\dfrac{1 - (1+i)^{-T}}{i} + F(1+i)^{-T}$.
>
> Add and subtract $F$ in the form $F\big[1 - (1+i)^{-T}\big] + F(1+i)^{-T} = F$ and note that $F\big[1 - (1+i)^{-T}\big] = iF\cdot\dfrac{1 - (1+i)^{-T}}{i}$:
>
> $P = F + (C - iF)\,\dfrac{1 - (1+i)^{-T}}{i}$.
>
> If $C = iF$ (coupon rate equals the market rate) the second term vanishes, so $P = F$: Proposition 4.2.
>
> Re-pricing: $F = 100$, $C = 8$, $i = 6\%$, $T = 5$. $C - iF = 8 - 6 = 2$ and the annuity factor is $(1 - 1.06^{-5})/0.06 = 4.212364$. $P = 100 + 2\times 4.212364 = 108.42$, a **premium** because the coupon exceeds the market rate. Direct check: $8\times 4.212364 + 100/1.338226 = 33.699 + 74.726 = 108.425$. ✓

> **Solution 4.15**
>
> Present value of earnings: $60{,}000\times\dfrac{1 - 1.03^{-40}}{0.03} = 60{,}000\times 23.1148 = 1{,}386{,}886$.
>
> Level consumption over 65 years is a 65-year annuity: $C\times\dfrac{1 - 1.03^{-65}}{0.03} = C\times 28.4529$. Setting this equal to the present value: $C = 1{,}386{,}886/28.4529 = 48{,}743$ per year in real terms.
>
> She earns 60,000 but consumes 48,743 throughout: she saves about 11,257 a year while working and lives on the savings (together with accumulated interest) in retirement.

> **Solution 4.16**
>
> The annuity factor $(1 - (1+r)^{-10})/r$ is 8.1109 at 4% and 7.3601 at 6%. The present value of 10 years of 100 million is therefore 811.1 million at 4% and 736.0 million at 6%. Multiplying by the rate gives the equivalent perpetuity: $0.04\times 811.1 = 32.4$ million at 4%, and $0.06\times 736.0 = 44.2$ million at 6% (and 38.6 million at 5%).
>
> The yearly equivalent *rises* with the rate even though the present value falls. A perpetuity's value is $C/r$, so to match a given present value you need $C = r\cdot\text{PV}$, and here $r\cdot\text{PV} = r\cdot 100\,\dfrac{1 - (1+r)^{-10}}{r} = 100\big[1 - (1+r)^{-10}\big]$, which increases with $r$ because $(1+r)^{-10}$ decreases. Economically: a high discount rate makes future years nearly worthless, so spreading a cost over "all the future" saves little.

> **Solution 4.17**
>
> (a) Payoffs: $\min(100, 150) = 100$ and $\min(100, 60) = 60$. Expected payoff $= \tfrac12(100 + 60) = 80$, so the value today is $80/1.05 = 76.19$. The implied interest rate on the promise is $100/76.19 - 1 = 31.25\%$.
>
> (b) Value $90$ needs expected payoff $90\times 1.05 = 94.5$, so $\tfrac12(100 + V_d) = 94.5$ and $V_d = 89$.
>
> (c) Portia changes neither the rate nor the principal ($F = 100$ is the same in every case), but the collateral $V_d$ moves the *price* of the loan from 76.19 to 90 as $V_d$ rises from 60 to 89. The quoted rate on the promise is determined jointly by the collateral and by the patience of the lender; this is the sense in which Shakespeare "went a step further" than Fisher.

## 4.10 Summary

Fisher's insight was that a complicated financial economy can be reduced to an ordinary general-equilibrium economy by folding dividends into endowments. In it, the real rate of interest is a relative price: the price of a date-1 apple in date-2 apples, $1 + r = p_1/p_2$. The nominal rate attaches to it through inflation by the Fisher equation, $1 + i = (1+r)(1+g)$, so assets can be valued either way (real dividends at the real rate, or nominal cash flows at the nominal rate). A technology that loses money at equilibrium prices cannot make everyone better off; one that makes a profit can.

In the logarithmic economy the equilibrium real rate has the closed form $1 + r = \sum_i a_i e^i_2\big/\sum_i (1-a_i)e^i_1$ with $a_i = 1/(1+\gamma_i)$. Reading it gives Fisher's three results: more impatience raises $r$; optimism about future endowments raises $r$; and wealth redistributed from the impatient to the patient lowers $r$ (reading this as "from poor to rich" needs Fisher's extra assumption that the rich are the patient). With dividends fixed, stock prices move the opposite way from $r$.

Shakespeare, in the lecturer's reading, anticipated Fisher (an impatient borrower and a patient lender) and added the missing piece, collateral: a promise is only as good as what stands behind it, and the courts' remedy in the play changes the collateral, not the rate or the principal.

The vocabulary of finance is all present value:

- a zero-coupon bond paying 1 at date $t$ costs $\pi_t$, and any cash flow is worth $\sum_t \pi_t m_t$ by no arbitrage;
- money doubles in about $72/i$ years at $i$ percent;
- a coupon bond is worth its face value when its coupon rate equals the market rate; in general its price is $F + (C - iF)\,[1 - (1+i)^{-T}]/i$;
- a perpetuity is worth $C/i$, and a $T$-year annuity is worth $\frac Ci\big[1 - (1+i)^{-T}\big]$;
- a mortgage is an annuity whose payment is set so that its present value equals the principal, usually with monthly payments at $i/12$.

Limits to remember: no risk, no default, a single good, logarithmic utilities, borrowing and lending at one rate, and Fisher's patience-of-the-rich assumption.

## Sources

- ECON 251, Financial Theory (Yale, Professor John Geanakoplos), Lecture 6, "Irving Fisher's Impatience Theory of Interest" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-6)): the reduction from financial to general equilibrium, no arbitrage, real and nominal rates and the Fisher equation, technology and the profit test, the impatience theory with its three comparative statics, and the effects on stock prices. Sections 4.2 to 4.5.
- ECON 251, Lecture 7, "Shakespeare's Merchant of Venice and Collateral, Present Value and the Vocabulary of Finance" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-7)): the three contracts of the play and the collateral reading, the doubling rule, coupon bonds, annuities, perpetuities, mortgages, and the two applications of Section 4.8. Sections 4.6 to 4.8.
- ECON 251 course page ([https://oyc.yale.edu/economics/econ-251](https://oyc.yale.edu/economics/econ-251)).
- Author-created material beyond the course: the collateral valuation model and Worked example 4.6, the closed form of Proposition 4.1 with its exercises (a restatement of Proposition 2.5), the technology example 4.3 with explicit utilities, and all numerical exercises. Corrections to the transcript (the value of $\hat e^B_2$, the monthly mortgage factor, the monthly payment, and the 32 million figure) were made by recomputing and are flagged in the text.
- Supplementary reading assigned in the course for Lecture 7: Ross, *Corporate Finance*, chapters 4 and 7; Sharpe, *Investments*, pp. 108–119; Bodie, *Finance*, pp. 101–142 (listed on the lecture page; not used directly here).
