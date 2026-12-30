## 3.1 What is a promise about the future worth today?

A bank offers you a contract. It costs some amount today. In six months it pays you \$15 if a certain stock has gone up to \$100, and nothing if the stock has fallen to \$70. What is a fair price for the contract?

Your first instinct may be to ask how likely the rise is. If the rise has probability 0.9, the contract pays \$13.50 on average; if the probability is 0.3, it pays \$4.50 on average. Two people with different opinions would then name very different prices, and there would be no single answer. Yet banks sell contracts like this every day at prices that do not depend on anybody's opinion about the stock. They can do it because of an idea that runs through the whole of mathematical finance: the contract can be built, exactly, out of the stock and a safe bond. Once you can build it, its price is the cost of the ingredients, and opinions about probabilities no longer matter. Any other price would let someone make money with no risk at all.

Lecture 2 of MIT 18.642 (Fall 2024) develops this idea in the simplest setting where it can be seen completely: an economy with a single period, a known present and an uncertain future with finitely many possible states. Peter Kempthorne's lecture notes "One-Period Financial Models" move in three steps. First an economy with one bond and one stock and two future states. Then a general economy with $n$ assets and $m$ states, where everything becomes a statement about a matrix. Finally a set of pictures, drawn in R with the package ggplot2, of the payoffs that portfolios can produce. This chapter follows the same order. It uses the linear algebra of Chapter 2 (dot products, column space, null space and rank) and the discounting of Chapter 1, and it ends with the equal-weighted stock portfolios that the course asks you to compute in R.

By the end you will be able to answer three questions for any one-period market, which the lecture notes pose explicitly. Can a given contract be built from the traded assets? If so, is the recipe unique? And does the market determine the contract's price today? The answers are, respectively, a column-space question, a null-space question, and the **Fundamental Theorem of Asset Pricing**, which we prove in full.

## 3.2 The one-period economy with two assets

### Two dates and two possible futures

The economy lives for one period. It starts at time $t = 0$, today, and ends at time $t = T$, for example $T = 0.5$ years. Trading happens only at these two dates: you buy at $t = 0$ and sell (or receive payments) at $t = T$. Nothing happens in between.

Two assets are traded.

The **bond** $B$ has price $B_0$ today and price $B_T$ at the end. Both are known today. The course models the bond as growing at a simple interest rate $r_f$ over the period:

$$
B_T = B_0\,(1 + r_f T).
$$

Because its final value is certain, the bond is called **risk-free**, and $r_f$ the **risk-free rate**. In the lecture Kempthorne adds a caution worth repeating: nothing in the world is truly risk-free, but the debt of a government that can print the money it owes comes close, which is why government bonds play this role in quantitative finance.

The **stock** $S$ has a known price $S_0$ today. Its price at time $T$ is uncertain. It depends on the state of the economy at time $T$, which we write $\omega$ (Greek omega). In the simplest model there are only two possible states,

$$
\omega \in \Omega_T = \{d, u\},
$$

where $u$ ("up") means the market improves and $d$ ("down") means it declines. The set $\Omega_T$ of possible states is called the **state space**. The stock's final price is

$$
S_T = \begin{cases} S_T^u & \text{if } \omega = u,\\ S_T^d & \text{if } \omega = d,\end{cases}
\qquad\text{with } S_T^d < S_T^u .
$$

The superscripts $u$ and $d$ are labels, not powers. Notice what the model does *not* say: it gives no probabilities for the two states. The notes are explicit that, for now, we know which states are possible but not how likely they are. That omission is deliberate, and Section 3.6 shows why it costs us nothing.

### Absolute and percentage returns

The gain on an asset over the period can be measured in money or as a fraction of what you paid. For the bond, the **absolute return** is

$$
R_B = B_T - B_0 = B_0(1 + r_f T) - B_0 = B_0\, r_f T ,
$$

and the **percentage return** divides by the starting price:

$$
r_B = \frac{R_B}{B_0} = \frac{B_0\, r_f T}{B_0} = r_f T .
$$

So $r_f T$ is the bond's return over the whole period. Turning this around gives the **simple rate of return**, the return per unit of time:

$$
r_f = \frac{1}{T}\,\frac{B_T - B_0}{B_0} = \frac{1}{T}\Big(\frac{B_T}{B_0} - 1\Big).
$$

The stock's returns are defined in the same way, $R_S = S_T - S_0$ and $r_S = S_T/S_0 - 1$, but they are random: each has one value in state $u$ and another in state $d$.

> **Worked example 3.1: the running example**
>
> Throughout this chapter we use a market with $T = 0.5$ years, a bond with $B_0 = 100$ and $B_T = 104$, and a stock with $S_0 = 80$, $S_T^u = 100$ and $S_T^d = 70$.
>
> Bond: $R_B = 104 - 100 = 4$ and $r_B = 4/100 = 0.04$, so the period return is 4%. The simple rate is $r_f = \frac{1}{0.5}(1.04 - 1) = 0.08$, that is 8% per year, and indeed $B_0(1 + r_f T) = 100(1 + 0.08 \times 0.5) = 104$.
>
> Stock: in state $u$, $R_S = 100 - 80 = 20$ and $r_S = 100/80 - 1 = 0.25$; in state $d$, $R_S = 70 - 80 = -10$ and $r_S = 70/80 - 1 = -0.125$. The stock gains 25% or loses 12.5%.
>
> We will write $1 + r_f T = 1.04$ often; it is the growth factor of money over one period.

### The assumptions behind the model

Before using the model, list what it takes for granted. The lecture notes name three assumptions that make the mathematics of the next sections possible, and the text adds a fourth:

- **Unlimited liquidity**: prices do not depend on the quantity traded. You can buy one share or a million at the same price $S_0$.
- **Divisibility**: you can hold fractions of an asset, such as 0.37 of a share.
- **Short selling**: you can hold negative quantities (Section 3.3 explains what that means in practice).
- **No transaction costs**: buying a portfolio costs exactly its market value, and selling it yields exactly its market value.

Each of these fails in real markets to some degree. Large orders move prices, shares are often traded in whole units, short selling can be restricted or expensive, and every trade pays a spread. The model is a first approximation that makes clean statements possible. Several of the application lectures later in the course deal with what these assumptions leave out; Chapter 9, for example, is about the margin that traders must post against their positions.

## 3.3 Portfolios: units, weights, long and short

### A portfolio is a vector

A **portfolio** is a choice of how much of each asset to hold. Suppose an investor holds $\pi_B$ units of the bond and $\pi_S$ shares of the stock, both chosen at $t = 0$. The lecture notes write this as a 2-vector,

$$
\vec{\pi} = \begin{bmatrix} \pi_B \\ \pi_S \end{bmatrix}.
$$

The entries are *units* (number of bonds, number of shares), not money. The **value** or **cost** of the portfolio today is

$$
V_0 = \pi_B B_0 + \pi_S S_0 ,
$$

and its **value** or **payoff** at time $T$ depends on the state:

$$
V_T = \begin{cases} \pi_B B_T + \pi_S S_T^u & \text{if } \omega = u,\\ \pi_B B_T + \pi_S S_T^d & \text{if } \omega = d.\end{cases}
$$

Two dot products are hiding here. Put the prices today in the row $\begin{bmatrix} B_0 & S_0\end{bmatrix}$ and the payoffs in a 2 by 2 matrix whose rows are states and whose columns are assets:

$$
A = \begin{bmatrix} B_T & S_T^d \\ B_T & S_T^u \end{bmatrix} \quad (\text{row 1: state } d,\ \text{row 2: state } u).
$$

Then $V_0 = \begin{bmatrix} B_0 & S_0\end{bmatrix}\vec{\pi}$ and the vector of payoffs, down state first, is $\vec{V}_T = A\vec{\pi}$. We list state $d$ first because the course's R code and figures do (the horizontal axis of its pictures is the down-state payoff). The *profit* of the portfolio in each state is $V_T - V_0$.

### Long, short and zero-cost

A positive entry is a **long** position: you own the asset and gain when its price rises. A negative entry is a **short** position. For a stock, as a student explains in the lecture, shorting means selling shares you do not own: your broker locates shares to borrow, you sell them now, and later you buy shares back to return them. Kempthorne points out the feature that makes shorting powerful: the sale *credits* your account with cash, which you can use to buy other assets, so a long-short investor can hold long positions worth more than 100% of their own money. A negative holding of the bond, $\pi_B < 0$, means borrowing at the risk-free rate: you receive $|\pi_B| B_0$ now and must repay $|\pi_B| B_T$ at time $T$.

A portfolio whose long and short positions exactly balance, so that $V_0 = 0$ while the holdings are not all zero, is a **zero-cost portfolio**. The lecture introduces it as the "important special case" of a long-short portfolio, because the first hope of any trader is a zero-cost portfolio that can only make money. Hold that thought until Section 3.6.

> **Worked example 3.2: three portfolios in the running market**
>
> Prices today $(B_0, S_0) = (100, 80)$; payoffs: bond 104 in both states, stock 100 (up) or 70 (down).
>
> A long portfolio $\vec{\pi} = (0.5, 2)$: cost $V_0 = 0.5(100) + 2(80) = 50 + 160 = 210$. Payoffs: up $0.5(104) + 2(100) = 52 + 200 = 252$; down $52 + 2(70) = 192$. Profits: $+42$ and $-18$.
>
> A portfolio short the stock, $\vec{\pi} = (3, -2)$: cost $300 - 160 = 140$. Payoffs: up $312 - 200 = 112$; down $312 - 140 = 172$. This portfolio does *better* when the stock falls.
>
> A zero-cost portfolio, $\vec{\pi} = (-0.8, 1)$: borrow \$80 by selling 0.8 bonds and buy one share. Cost $-80 + 80 = 0$. Payoffs: up $-0.8(104) + 100 = -83.2 + 100 = 16.8$; down $-83.2 + 70 = -13.2$. It costs nothing, but it can lose: not a free lunch.

### Units versus weights, and the return of a portfolio

Investors often describe a portfolio by **weights**: the fraction of today's value in each asset. If $V_0 \neq 0$, the weight of asset $j$ is its value share,

$$
w_B = \frac{\pi_B B_0}{V_0}, \qquad w_S = \frac{\pi_S S_0}{V_0}, \qquad w_B + w_S = \frac{\pi_B B_0 + \pi_S S_0}{V_0} = 1 .
$$

The lecture uses the word "weight" loosely for the entries of $\vec{\pi}$, and in the course's R example both assets cost 100 so the two notions are proportional. In general they differ, and it matters which one you mean: $\vec{\pi}$ counts units, $\vec{w}$ measures money shares.

Weights earn their keep through a simple fact.

> **Proposition 3.1 (portfolio return is the weighted average of asset returns)**
>
> If $V_0 \neq 0$, then in every state the percentage return of the portfolio is $r_V = w_B\, r_B + w_S\, r_S$.

**Proof.** In a given state, $V_T = \pi_B B_T + \pi_S S_T = \pi_B B_0(1 + r_B) + \pi_S S_0(1 + r_S)$, since $B_T = B_0(1 + r_B)$ and $S_T = S_0(1 + r_S)$ by the definition of percentage return. Expanding,

$$
V_T = (\pi_B B_0 + \pi_S S_0) + \pi_B B_0\, r_B + \pi_S S_0\, r_S = V_0 + \pi_B B_0\, r_B + \pi_S S_0\, r_S .
$$

Divide by $V_0$ and subtract 1: $r_V = V_T/V_0 - 1 = (\pi_B B_0/V_0)\, r_B + (\pi_S S_0/V_0)\, r_S = w_B r_B + w_S r_S$. ∎

Check it on the long portfolio of Worked example 3.2. There $w_B = 50/210$ and $w_S = 160/210$. In state $u$: $w_B(0.04) + w_S(0.25) = (2 + 40)/210 = 0.2$, and directly $252/210 - 1 = 0.2$. In state $d$: $(2 + 160 \times (-0.125))/210 = -18/210 \approx -0.0857$, and directly $192/210 - 1 \approx -0.0857$. The same argument works for any number of assets, which is why weights, not units, are the language of portfolio theory in Chapter 11. A zero-cost portfolio has no weights (you would divide by zero) and no percentage return; one describes it by its profit in money.

### Many assets, many days

Chapter 2 (Section 2.2) works through the many-asset version in detail; here is what carries over. The lecture's opening example (18.642, Lecture 2) is a portfolio of the 500 stocks of the S&P 500 index together with cash. Its holdings form a vector $\vec{q}$ of share counts, the closing prices form a vector $\vec{p}$ with positive entries, and the value of the portfolio is the dot product $\vec{q}\cdot\vec{p}$. Two practical points from that discussion carry over to everything that follows. First, the difference of two portfolios is again a portfolio, so long-short portfolios such as $\vec{q} - \vec{q}\,'$ (the difference of two share-count vectors) are as legitimate as long ones, and their profit is the difference of the two profits. Second, the holdings used over a day must be chosen with information available *before* that day; a backtest that lets today's portfolio depend on today's prices is cheating. In our one-period model this is built in: $\vec{\pi}$ is chosen at $t = 0$ and the state is revealed only at $t = T$.

## 3.4 Seeing portfolios as payoff vectors

### The payoff plane

Every portfolio produces two numbers at time $T$: its payoff in state $d$ and its payoff in state $u$. So every portfolio corresponds to a point (or an arrow from the origin) in a plane whose horizontal axis is the down-state payoff and whose vertical axis is the up-state payoff. The lecture draws exactly this on the board, and the notes' Section 3 draws it in R.

In the payoff plane the bond is the vector $(B_T, B_T)$, on the diagonal because it pays the same in both states. The stock is the vector $(S_T^d, S_T^u)$, above the diagonal because it pays more in the up state. A portfolio $\vec{\pi}$ has payoff vector

$$
\vec{V}_T = \pi_B \begin{bmatrix} B_T \\ B_T \end{bmatrix} + \pi_S \begin{bmatrix} S_T^d \\ S_T^u \end{bmatrix},
$$

a linear combination of the two asset vectors. This is the **column picture** of $A\vec{\pi}$ from Chapter 2: the payoff is a combination of the columns of $A$, with the units as coefficients.

The figure below shows the running market. The bond arrow points to $(104, 104)$ and the stock arrow to $(70, 100)$. The third arrow, to $(0, 15)$, is the payoff of the contract in Section 3.1: \$15 if up, \$0 if down. The dashed parallelogram shows that this arrow is a combination of the other two, $-0.3365$ bonds plus $0.5$ shares. Look at the sign: to reach $(0, 15)$ we must go *backwards* along the bond, which means borrowing. Section 3.5 derives these numbers.

<!-- visual:f3-1 -->

### Which payoffs can you reach?

What the investor can reach depends on which portfolios are allowed. The course's R code explores three sets of portfolios for its own example market (bond $100 \to 103$, stock $100 \to 130$ or $90$). Here are the same three experiments for our running market.

1. **Fully invested, long only.** Spend exactly \$100 with no shorting: $100\pi_B + 80\pi_S = 100$ with $\pi_B, \pi_S \ge 0$. These portfolios run from all bond, $\vec{\pi} = (1, 0)$ with payoff $(104, 104)$, to all stock, $\vec{\pi} = (0, 1.25)$ with payoff $(87.5, 125)$. Their payoffs fill the straight segment between those two points, because the payoff depends linearly on the portfolio. (In the course's example both prices are 100, so these are the portfolios with $\pi_B = 1 - \pi_S$; the notes plot them as eleven arrows with $\pi_S = 0, 0.1, \ldots, 1$, then as eleven points.)
2. **Box constraints.** Allow $0 \le \pi_B \le 1$ and $0 \le \pi_S \le 1$ independently. The payoffs fill a parallelogram with corners $(0, 0)$, $(104, 104)$, $(70, 100)$ and $(174, 204)$. The notes colour each grid point by its cost $V_0$ and observe that the larger the payoffs, the higher the cost.
3. **Shorting allowed.** Let both units range over $[-2, 2]$. The parallelogram grows to cover a large region around the origin, including payoffs that are negative in one or both states. The notes colour points from red (negative cost: you are paid to take the position) through white (zero cost) to blue (positive cost).

<!-- visual:f3-2 -->

The third panel holds the most important observation of the lecture notes' Section 3. The white points, the zero-cost portfolios, lie on a straight line through the origin that passes through the second and fourth quadrants. None of them has a positive payoff in both states. In the notes' words, the zero-cost portfolios "do not admit positive payoffs in both states", and that is exactly the statement that this market has **no arbitrage**. Kempthorne adds in the lecture that if you could invest more than 100% long or short without limit, the reachable set would be the whole plane, so any contingent payoff could be produced. Sections 3.6 and 3.9 turn both remarks into theorems.

### Doing it in R

The notes build these pictures with a short, transparent workflow, which is worth knowing because the same pattern (a table of portfolios, computed attributes, a plot) recurs whenever you study a family of portfolios:

1. Store today's prices as a 1 by 2 matrix `A0` and the end-of-period prices as a 2 by 2 matrix `A`, rows labelled by state (down, up) and columns by asset (Bond, Stock).
2. Build a data frame with one row per portfolio, holding `pi_B` and `pi_S`: a sequence for the fully invested case, an 11 by 11 grid on $[0,1]^2$ (121 portfolios) for the box, and a 41 by 41 grid on $[-2,2]^2$ with step 0.1 (1681 portfolios) for shorting.
3. For each row compute `Value_0` $= A_0\vec{\pi}$, `Payoff_T_d` and `Payoff_T_u` (the two entries of $A\vec{\pi}$), and the profits `Profit_T_d`, `Profit_T_u` (payoff minus cost).
4. Plot with ggplot2: arrows from the origin with `geom_segment`, or points with `geom_point`, coloured by `pi_S` or by `Value_0`; a diverging colour scale (`scale_colour_gradient2`) makes zero cost white.

A compact version of steps 1 to 3 for our market follows. It is our own code, written for this book (**Beyond the course** in its details, though it follows the notes' workflow). R was not available where this book was prepared, so the code is untested by us; the numbers in the comments were computed independently in Python.

```r
A0 <- matrix(c(100, 80), nrow = 1, dimnames = list("Price_0", c("Bond", "Stock")))
A  <- matrix(c(104, 104, 70, 100), nrow = 2,
             dimnames = list(c("Payoff_T_d", "Payoff_T_u"), c("Bond", "Stock")))
grid <- expand.grid(pi_B = seq(-2, 2, 0.1), pi_S = seq(-2, 2, 0.1))
P <- as.matrix(grid)                      # 1681 portfolios, one per row
grid$Value_0    <- as.vector(P %*% t(A0))
grid$Payoff_T_d <- as.vector(P %*% A[1, ])
grid$Payoff_T_u <- as.vector(P %*% A[2, ])
# zero-cost rows, e.g. pi_B = -0.8, pi_S = 1: payoffs (-13.2, 16.8)
subset(grid, abs(Value_0) < 1e-9 & Payoff_T_d > 0 & Payoff_T_u > 0)   # no rows
```

One detail in the notes deserves a warning so that it does not confuse you. The displayed formula for the payoff space in their Section 3.1 (and in their Exercise 2) writes $\pi_B B_0 + \pi_S S_T^d$; the bond term should be $\pi_B B_T$, and the R code indeed uses $B_T = 103$ in the payoff matrix.


## 3.5 Contingent claims and replicating portfolios

### Contracts whose payoff depends on the state

A **contingent claim** $C$ is a contract with a price $C_0$ at time 0 and a payoff at time $T$ that depends on the state. In the two-state economy its payoff is a pair of known numbers, which the notes stack as a vector (down state first, as before):

$$
\vec{C}_T = \begin{bmatrix} C_T^d \\ C_T^u \end{bmatrix}.
$$

The word "contingent" means "depending on what happens". The payoffs are fixed in the contract; what is unknown today is only which state will occur. The price $C_0$ is the unknown we are after.

Two contingent claims appear throughout the course.

- A **call option** with strike price $K$ gives its holder the right, but not the obligation, to *buy* one share at price $K$ at time $T$. You use the right only if $S_T > K$, and then you gain $S_T - K$, so the payoff is $\max(S_T - K, 0)$.
- A **put option** with strike $K$ gives the right to *sell* one share at $K$ at time $T$. Its payoff is $\max(K - S_T, 0)$.

In the lecture Kempthorne takes a call with $S_T^d < K < S_T^u$, so that it pays $0$ in the down state and $S_T^u - K$ in the up state, and asks when its payoff vector can be written as a combination of the bond and stock vectors. The contract of Section 3.1 is exactly such a call: in the running market a call with $K = 85$ pays $\max(100 - 85, 0) = 15$ if up and $\max(70 - 85, 0) = 0$ if down.

### Replication is a 2 by 2 linear system

A portfolio $\vec{\pi} = (\pi_B, \pi_S)$ **replicates** the claim $C$ if it has the same payoff in every state:

$$
\begin{aligned}
\pi_B B_T + \pi_S S_T^d &= C_T^d\\
\pi_B B_T + \pi_S S_T^u &= C_T^u .
\end{aligned}
$$

In matrix form this is $A\vec{\pi} = \vec{C}_T$ with the payoff matrix $A$ of Section 3.3. The notes pose the natural questions: solve it, and decide when the solution is unique, when there are many, and when there is none. They call these linear algebra questions, and they are. Chapter 2 (Section 2.7) already solved one instance numerically; here we solve the system once and for all, with symbols.

Subtract the first equation from the second. The bond terms cancel, because the bond pays the same in both states:

$$
\pi_S\,(S_T^u - S_T^d) = C_T^u - C_T^d \quad\Longrightarrow\quad \pi_S = \frac{C_T^u - C_T^d}{S_T^u - S_T^d}.
$$

Substitute into the first equation, $\pi_B B_T = C_T^d - \pi_S S_T^d$, and put everything over the common denominator $S_T^u - S_T^d$:

$$
\pi_B B_T = \frac{C_T^d (S_T^u - S_T^d) - S_T^d (C_T^u - C_T^d)}{S_T^u - S_T^d} = \frac{C_T^d S_T^u - C_T^u S_T^d}{S_T^u - S_T^d},
$$

because the two terms $-C_T^d S_T^d$ and $+S_T^d C_T^d$ cancel. Therefore

$$
\pi_S = \frac{C_T^u - C_T^d}{S_T^u - S_T^d}, \qquad \pi_B = \frac{C_T^d S_T^u - C_T^u S_T^d}{B_T\,(S_T^u - S_T^d)} .
$$

The stock holding has a clear meaning: it is the change in the claim's payoff divided by the change in the stock's payoff between the two states. Traders call this ratio the **hedge ratio** or **delta** of the claim (the name is standard market usage, not the notes'). The bond holding then fixes the level.

When is the answer unique? The determinant of $A$ is

$$
\det A = B_T S_T^u - S_T^d B_T = B_T\,(S_T^u - S_T^d).
$$

The bond's final price $B_T$ is positive, so $\det A \neq 0$ exactly when $S_T^u \neq S_T^d$. That gives the three cases the notes ask about.

- **(i) Unique solution** if $S_T^u \neq S_T^d$: $A$ is invertible, and the formulas above are $\vec{\pi} = A^{-1}\vec{C}_T$. In the payoff plane, the bond and stock vectors point in different directions, so every point of the plane is a unique combination of them.
- **(ii) Infinitely many solutions** if $S_T^u = S_T^d$ and $C_T^u = C_T^d$: the stock is then just another riskless asset, both columns of $A$ lie on the diagonal, and a claim on the diagonal can be built in many ways.
- **(iii) No solution** if $S_T^u = S_T^d$ but $C_T^u \neq C_T^d$: no combination of two diagonal vectors leaves the diagonal.

Our model assumes $S_T^d < S_T^u$, so we are always in case (i): *in the two-state economy every contingent claim can be replicated, by exactly one portfolio*. That is only possible because $\pi_B$ and $\pi_S$ may be any real numbers, which is where the assumptions of Section 3.2 (divisibility, shorting, unlimited liquidity) enter, as the notes point out.

### From replication to price

Why should the claim cost the same as the replicating portfolio? Suppose the claim traded at a price $C_0$ above the portfolio's cost $V_0(\vec{\pi}) = \pi_B B_0 + \pi_S S_0$. Then you could sell the claim and buy the portfolio. Today you collect $C_0 - V_0(\vec{\pi}) > 0$. At time $T$, whatever the state, the portfolio pays exactly what you owe the claim's buyer, so your net payment is zero. You have made money today for certain and owe nothing later. If instead $C_0 < V_0(\vec{\pi})$, do the reverse: buy the claim, *short* the portfolio. Either way someone gets something for nothing. So in a market where such opportunities cannot exist the claim's price must be

$$
C_0 = \pi_B B_0 + \pi_S S_0 .
$$

This is Exercise 3(a) of the lecture notes, and it is the whole logic of derivative pricing in miniature. The next section names the "something for nothing" precisely.

> **Worked example 3.3: replicating and pricing the call**
>
> Running market: $B_0 = 100$, $B_T = 104$, $S_0 = 80$, $S_T^u = 100$, $S_T^d = 70$. Call with $K = 85$: $C_T^u = 15$, $C_T^d = 0$.
>
> Stock holding: $\pi_S = (15 - 0)/(100 - 70) = 15/30 = 0.5$ shares.
>
> Bond holding: $\pi_B = (0 \cdot 100 - 15 \cdot 70)/(104 \cdot 30) = -1050/3120 = -35/104 \approx -0.33654$ bonds. The minus sign means borrowing: you sell $35/104$ bonds and receive $\frac{35}{104} \times 100 \approx 33.654$ dollars today.
>
> Check the payoffs. Up: $-\frac{35}{104}(104) + 0.5(100) = -35 + 50 = 15$. Down: $-35 + 0.5(70) = -35 + 35 = 0$. Both match.
>
> Cost: $C_0 = -\frac{35}{104}(100) + 0.5(80) = -33.654 + 40 = 6.346$; exactly $C_0 = 165/26$.
>
> In words: buy half a share for \$40, financed partly by borrowing \$33.65 at 4%. In the up state the half share is worth \$50, you repay \$35, and \$15 is left. In the down state the half share is worth \$35, exactly enough to repay the loan. The contract of Section 3.1 is worth \$6.35, whatever anybody thinks the probability of the up state is.

## 3.6 Arbitrage in the two-state economy

### What counts as a free lunch

The lecture notes ask the central question of asset pricing directly: is it possible to implement a trading strategy that guarantees a profit? Their definition, stated for the general model of Section 3.7, reads as follows in our notation.

> **Definition (arbitrage portfolio, as in the notes)**
>
> A portfolio $\vec{\pi}$ is an **arbitrage portfolio** if its cost is not positive, $V_0(\vec{\pi}) \le 0$, its payoff is never negative, $V_T(\vec{\pi}; \omega) \ge 0$ in every state $\omega$, and its payoff is strictly positive in at least one state.

The notes call this a *weak* sense of guaranteed profit: the strategy never loses and makes money in at least one state. In the lecture Kempthorne describes it as risk-free in terms of downside: you never lose money, and in at least one state you make some. A negative cost means you are paid to take the position.

A market with no arbitrage portfolios is **arbitrage-free**. The lecture is careful about the real world: pure arbitrage does not survive in efficient markets, markets are never perfectly efficient, and traders look for portfolios that are close to arbitrage. *Statistical arbitrage* refers to strategies whose random profit has a distribution tilted towards gains, without the guarantee. In the models of this chapter we ask for the guarantee.

### The no-arbitrage band for the stock price

When can the stock price $S_0$ be consistent with no arbitrage? Compare the stock with the bond. Investing $S_0$ in bonds grows to $S_0(1 + r_f T)$ for certain. If even the stock's *best* outcome cannot beat that, everyone should short the stock and buy bonds; if even its *worst* outcome beats it, everyone should borrow and buy the stock. This intuition is Exercise 1 of the notes, and we prove it in both directions.

> **Theorem 3.2 (no arbitrage in the two-state economy)**
>
> Assume $B_0 > 0$, $B_T = B_0(1 + r_f T) > 0$ (so $\rho = 1 + r_f T > 0$) and $S_T^d < S_T^u$. The two-state economy is arbitrage-free if and only if
>
> $\dfrac{S_T^d}{1 + r_f T} < S_0 < \dfrac{S_T^u}{1 + r_f T}$, equivalently $S_T^d < S_0(1 + r_f T) < S_T^u$.

**Proof that arbitrage exists outside the band.** Write $\rho = 1 + r_f T$ for short, and note that $B_T/B_0 = \rho$.

Suppose first that $S_0\rho \ge S_T^u$. Take the portfolio "short one share and put the proceeds in bonds": $\pi_S = -1$ and $\pi_B = S_0/B_0$. Its cost is $V_0 = (S_0/B_0)B_0 - S_0 = 0$. Its payoff is $V_T = (S_0/B_0)B_T - S_T = S_0\rho - S_T$. In state $u$ this is $S_0\rho - S_T^u \ge 0$ by assumption. In state $d$ it is $S_0\rho - S_T^d$, and since $S_T^d < S_T^u \le S_0\rho$ it is strictly positive. Zero cost, never negative, positive in state $d$: an arbitrage.

Suppose instead that $S_0\rho \le S_T^d$. Reverse the trade: borrow $S_0$ and buy one share, $\pi_S = 1$ and $\pi_B = -S_0/B_0$. Cost $0$, payoff $S_T - S_0\rho$, which is $\ge 0$ in state $d$ and strictly positive in state $u$ because $S_T^u > S_T^d \ge S_0\rho$. Again an arbitrage.

So no arbitrage forces $S_T^d < S_0\rho < S_T^u$.

**Proof that there is no arbitrage inside the band.** Suppose $S_T^d < S_0\rho < S_T^u$, and define two numbers

$$
q^u = \frac{S_0\rho - S_T^d}{S_T^u - S_T^d}, \qquad q^d = \frac{S_T^u - S_0\rho}{S_T^u - S_T^d}.
$$

Both numerators are positive by the band condition, and the denominator is positive, so $q^u > 0$ and $q^d > 0$. Their sum is $(S_0\rho - S_T^d + S_T^u - S_0\rho)/(S_T^u - S_T^d) = 1$. The key computation is

$$
q^u S_T^u + q^d S_T^d = \frac{(S_0\rho - S_T^d)S_T^u + (S_T^u - S_0\rho)S_T^d}{S_T^u - S_T^d} = \frac{S_0\rho\,(S_T^u - S_T^d)}{S_T^u - S_T^d} = S_0\rho ,
$$

where the terms $-S_T^d S_T^u$ and $+S_T^u S_T^d$ cancelled. Now take *any* portfolio $\vec{\pi}$, with payoffs $V_T^u$ and $V_T^d$. Weighting them by $q^u$ and $q^d$:

$$
\begin{aligned}
q^u V_T^u + q^d V_T^d &= \pi_B B_T\,(q^u + q^d) + \pi_S\,(q^u S_T^u + q^d S_T^d)\\
&= \pi_B B_0\rho + \pi_S S_0\rho = \rho\, V_0 .
\end{aligned}
$$

If $V_T^u \ge 0$ and $V_T^d \ge 0$ with at least one strictly positive, the left side is strictly positive, because both weights are strictly positive. Then $V_0 = (q^u V_T^u + q^d V_T^d)/\rho > 0$. A portfolio that never loses must therefore cost something, and no arbitrage portfolio exists. ∎

The second half of the proof did more than we asked. It produced two positive numbers summing to 1 that turn every portfolio's payoffs into its price. That is the idea of the rest of the chapter.

> **Worked example 3.4: catching an arbitrage**
>
> Keep the running bond ($100 \to 104$, so $\rho = 1.04$) and the stock payoffs $100$ and $70$. The band is $70/1.04 \approx 67.31 < S_0 < 100/1.04 \approx 96.15$.
>
> Suppose the stock were quoted at $S_0 = 100$, above the band. Sell one share for \$100 and buy one bond with the proceeds. Cost: $0$. At time $T$ the bond pays 104 and you buy back the share: profit $104 - 100 = 4$ in state $u$ and $104 - 70 = 34$ in state $d$. A sure profit from nothing.
>
> Suppose instead $S_0 = 65$, below the band. Borrow \$65 by selling $0.65$ bonds and buy one share. Cost: $0$. At time $T$ you owe $0.65 \times 104 = 67.6$: profit $100 - 67.6 = 32.4$ in state $u$ and $70 - 67.6 = 2.4$ in state $d$.
>
> At the edge $S_0 = 100/1.04$ exactly, the first trade gives profit $0$ in state $u$ and $104 \cdot 100/104 - 70 = 30$ in state $d$. That still meets the definition, which is why the band has strict inequalities.

### Risk-neutral probabilities

Now return to the replication price and rewrite it. The notes do this in their Exercise 3. Start from $C_0 = \pi_B B_0 + \pi_S S_0$ with the formulas of Section 3.5, and use $B_0/B_T = 1/\rho$:

$$
C_0 = \frac{C_T^d S_T^u - C_T^u S_T^d}{\rho\,(S_T^u - S_T^d)} + S_0\,\frac{C_T^u - C_T^d}{S_T^u - S_T^d}.
$$

Collect the coefficient of $C_T^u$ and the coefficient of $C_T^d$:

$$
C_0 = \Big(\frac{S_0 - \rho^{-1}S_T^d}{S_T^u - S_T^d}\Big) C_T^u + \Big(\frac{\rho^{-1}S_T^u - S_0}{S_T^u - S_T^d}\Big) C_T^d .
$$

This is the form in part (b) of the notes' exercise. Factor out $\rho^{-1}$ from both coefficients:

$$
C_0 = \frac{1}{\rho}\Big[\frac{S_0\rho - S_T^d}{S_T^u - S_T^d}\, C_T^u + \frac{S_T^u - S_0\rho}{S_T^u - S_T^d}\, C_T^d\Big] = \frac{1}{1 + r_f T}\,\big[q^u C_T^u + q^d C_T^d\big].
$$

The weights are exactly the $q^u$ and $q^d$ of the proof of Theorem 3.2. The notes interpret them. Define a probability distribution $Q$ on the two states by $Q(u) = q^u$ and $Q(d) = q^d$. These are positive and sum to 1, so $Q$ is a genuine probability distribution, and the pricing formula says

$$
C_0 = \frac{1}{1 + r_f T}\, E_Q[C_T] = B_0\, E_Q\Big[\frac{C_T}{B_T}\Big],
$$

where $E_Q$ is the expected value computed with the probabilities of $Q$. (The second form uses $B_0/B_T = 1/(1 + r_f T)$; it is the notes' way of writing the same thing, and it generalises to Section 3.8.) The price of any claim is its expected payoff under $Q$, discounted at the risk-free rate. The notes call $Q$ the **pricing measure** and $q^u$, $q^d$ the **risk-neutral probabilities**.

Why "risk-neutral"? Apply the formula to the stock itself, whose payoff is $S_T$: we found $q^u S_T^u + q^d S_T^d = S_0\rho$, so

$$
\frac{E_Q[S_T]}{S_0} - 1 = \rho - 1 = r_f T .
$$

Under $Q$ the stock is expected to earn exactly the risk-free return, and so is every claim, as you can check from $E_Q[C_T] = \rho\, C_0$. In a world of investors who did not care about risk (who were "risk-neutral"), every asset would have the same expected return as the bond, since nobody would need extra compensation for bearing risk. $Q$ is the probability under which our market *looks* like such a world. It is a device for computing prices, not a forecast.

> **Worked example 3.5: risk-neutral pricing in the running market**
>
> $\rho = 1.04$, so $S_0\rho = 83.2$. Then $q^u = (83.2 - 70)/30 = 13.2/30 = 0.44$ and $q^d = (100 - 83.2)/30 = 16.8/30 = 0.56$; they sum to 1.
>
> Check the stock: $E_Q[S_T] = 0.44(100) + 0.56(70) = 44 + 39.2 = 83.2 = 80 \times 1.04$. Check the bond: $E_Q[B_T] = 104 = 100 \times 1.04$.
>
> Call ($K = 85$): $C_0 = (0.44 \times 15 + 0.56 \times 0)/1.04 = 6.6/1.04 \approx 6.3462$, the same as the replication price in Worked example 3.3.
>
> Put ($K = 85$): payoff $\max(85 - 100, 0) = 0$ if up and $\max(85 - 70, 0) = 15$ if down. Price $P_0 = (0.56 \times 15)/1.04 = 8.4/1.04 \approx 8.0769$.
>
> A consistency check (**Beyond the course**, but immediate from linearity): a long call and a short put with the same strike pay $\max(S_T - K, 0) - \max(K - S_T, 0) = S_T - K$ in every state. So their prices must satisfy $C_0 - P_0 = S_0 - K/\rho$, a relation called *put-call parity*. Here $6.3462 - 8.0769 = -1.7308$ and $80 - 85/1.04 = 80 - 81.7308 = -1.7308$.

### The probability you did not need

The real-world probability $p$ of the up state appeared nowhere. Suppose one analyst believes $p = 0.8$ and another $p = 0.3$. They disagree about the stock's expected return: $0.8(100) + 0.2(70) = 94$, an expected return of $94/80 - 1 = 17.5\%$, against $0.3(100) + 0.7(70) = 79$, an expected return of $-1.25\%$. Yet both must agree that the call costs \$6.35, because both can build it for \$6.35. Their beliefs are already reflected in the one number the formula does use, the market price $S_0$.

An analogy helps here, as long as we also say where it stops working. The price of a cake kit is the cost of the flour, eggs and sugar in it, no matter how much any one person likes cake. Replication is a recipe, and the bond and stock are the ingredients, priced by the market. The analogy breaks in one important place: the stock's price is *not* independent of tastes and beliefs. The market sets $S_0$ by weighing exactly those probabilities and attitudes to risk. Replication does not explain why $S_0 = 80$; it prices claims *relative* to $S_0$. That is why this theory is called *relative* pricing.

### The geometry of no arbitrage

The pictures of Section 3.4 show the same theorem. A zero-cost portfolio has $\pi_B B_0 = -\pi_S S_0$, so $\pi_B = -\pi_S S_0/B_0$ and its payoff is

$$
\vec{V}_T = \pi_S\Big(\begin{bmatrix} S_T^d \\ S_T^u\end{bmatrix} - \frac{S_0}{B_0}\begin{bmatrix} B_T \\ B_T\end{bmatrix}\Big) = \pi_S \begin{bmatrix} S_T^d - S_0\rho \\ S_T^u - S_0\rho \end{bmatrix} .
$$

As $\pi_S$ ranges over all real numbers, these payoffs fill a line through the origin with direction $\vec{z} = (S_T^d - S_0\rho,\ S_T^u - S_0\rho)$. In the running market $\vec{z} = (-13.2, 16.8)$; the zero-cost portfolio $(-0.8, 1)$ of Worked example 3.2 is the point $\pi_S = 1$. The band condition says precisely that the two entries of $\vec{z}$ have *opposite* signs. Then the line runs through the second and fourth quadrants and never touches the closed positive quadrant except at the origin: no zero-cost portfolio can win in both states, the observation in the notes. If $S_0\rho \ge S_T^u$, both entries are $\le 0$, the line meets the positive quadrant (take $\pi_S < 0$), and arbitrage appears.

There is one more thing to see. Divide the risk-neutral probabilities by $\rho$ to get $\psi^d = q^d/\rho$ and $\psi^u = q^u/\rho$; in the running market $(\psi^d, \psi^u) = (0.56, 0.44)/1.04 \approx (0.5385, 0.4231)$. Then $\psi^d z_1 + \psi^u z_2 = (0.56(-13.2) + 0.44(16.8))/1.04 = (-7.392 + 7.392)/1.04 = 0$. The vector $\vec{\psi}$ is *perpendicular* to the line of zero-cost payoffs, and it has positive entries, so it points into the positive quadrant. A line through the origin with a strictly positive normal vector cannot enter the positive quadrant. Section 3.8 shows that this picture is the whole proof of the Fundamental Theorem, in any number of dimensions.

<!-- visual:f3-3 -->

The interactive below lets you change the market and the claim. Move $S_0$ towards either edge of the band and watch one risk-neutral probability go to zero; push it past the edge and the readout switches from a price to an explicit arbitrage trade.

<!-- visual:i3-1 -->

> **Warning: what the two-state model leaves out**
>
> Two possible prices for a stock in six months is a caricature. The value of the model is that it is solvable by hand and that every idea in it (replication, arbitrage, risk-neutral probabilities) survives in realistic models. Chaining many short periods of this kind produces the binomial tree, and in the limit of very short periods the Black-Scholes model of Chapters 18 and 20. With three or more states and only two assets, replication can fail; Section 3.9 shows what remains true then.


## 3.7 The general single-period model

### n assets and m states

Two assets and two states taught us the ideas. Real markets have many assets, and a realistic model of the future needs many states. The notes' Section 2 extends everything to $n$ assets and $m$ states, and the extension is pure linear algebra.

The ingredients, in the notes' notation, are these.

- **One period** of length $T$, from $t = 0$ to $t = T$, with trading only at the two ends.
- **Assets** $j = 1, 2, \ldots, n$, with known prices today $P_0^j$, collected in the 1 by $n$ **initial price matrix** $A_0 = \begin{bmatrix} P_0^1 & P_0^2 & \cdots & P_0^n \end{bmatrix}$.
- **States** at the end of the period, $\Omega_T = \{\omega_1, \ldots, \omega_m\}$. Today we do not know which state will occur, but we know the list. The notes add that a full model could also give real-world probabilities of the states; for now, as in the two-state case, we use only the list.
- **Prices at the end**: $P_T^j(\omega_i)$ is the price of asset $j$ if state $\omega_i$ occurs. Seen from today, $P_T^j$ is a random variable that depends only on the state.

The end-of-period prices form the $m$ by $n$ **price matrix** (or payoff matrix)

$$
A = \begin{bmatrix} A_{1,1} & A_{1,2} & \cdots & A_{1,n}\\ A_{2,1} & A_{2,2} & \cdots & A_{2,n}\\ \vdots & \vdots & \ddots & \vdots\\ A_{m,1} & A_{m,2} & \cdots & A_{m,n}\end{bmatrix}, \qquad A_{i,j} = P_T^j(\omega_i).
$$

Rows are states and columns are assets. Column $j$, written $\vec{a}_j \in \mathbb{R}^m$, lists asset $j$'s price in every state. Row $i$, written $\vec{A}_i$, lists every asset's price in state $\omega_i$. The notes call the pair of the state space and the price processes the **single-period financial model** $\mathcal{M} = (\Omega_T, \mathcal{A})$, where $\mathcal{A}$ is the collection of price processes $\{P_t^j : t = 0, T\}$; concretely, the model is the pair of matrices $A_0$ and $A$.

The two-state economy is the case $n = m = 2$ with $A_0 = \begin{bmatrix} B_0 & S_0 \end{bmatrix}$ and $A = \begin{bmatrix} B_T & S_T^d\\ B_T & S_T^u\end{bmatrix}$.

### Portfolios: the row picture and the column picture

A portfolio is a vector $\vec{\pi} = (\pi_1, \ldots, \pi_n) \in \mathbb{R}^n$ of units. Following the notes, we identify a portfolio with its vector, buy it at $t = 0$, sell it at $t = T$, and assume no transaction costs. Then its cost is a dot product with the initial prices,

$$
V_0(\vec{\pi}) = \sum_{j=1}^n \pi_j P_0^j = A_0\vec{\pi},
$$

and its payoff is a vector in $\mathbb{R}^m$, one entry per state:

$$
\vec{V}_T(\vec{\pi}) = \begin{bmatrix} \sum_j \pi_j P_T^j(\omega_1)\\ \vdots\\ \sum_j \pi_j P_T^j(\omega_m)\end{bmatrix} = \sum_{j=1}^n \pi_j\,\vec{a}_j = A\vec{\pi} .
$$

The notes stress both ways of reading this product, which are the two pictures of a matrix-vector product from Chapter 2. In the **column picture**, the payoff vector is a combination of the assets' payoff vectors with the units as coefficients. In the **row picture**, the payoff in state $\omega_i$ is the dot product $\vec{A}_i\cdot\vec{\pi}$ of that state's price row with the portfolio. The column picture answers "what can I build?"; the row picture answers "what do I get if $\omega_i$ happens?".

### Contingent claims and the replication theorem

A contingent claim $C$ in this model has a price $C_0$ today and a payoff vector $\vec{C}_T = (C_T^1, \ldots, C_T^m) \in \mathbb{R}^m$, where $C_T^i$ is what the holder receives in state $\omega_i$. The notes call the key issue whether the claim "can be hedged", and ask three questions: can the claim be replicated by a portfolio of the $n$ assets; is the portfolio unique; and does the model determine $C_0$? A portfolio replicates $C$ when $\vec{V}_T(\vec{\pi}) = \vec{C}_T$, that is,

$$
A\vec{\pi} = \vec{C}_T .
$$

The first two questions are about this linear system, and Chapter 2 answers them.

> **Theorem 3.3 (replication)**
>
> Let $A$ be the $m$ by $n$ price matrix.
>
> (a) A claim with payoff $\vec{C}_T$ can be replicated if and only if $\vec{C}_T$ lies in the column space $C(A)$.
>
> (b) Every claim can be replicated if and only if $A$ has full row rank, $\operatorname{rank} A = m$. This requires at least as many assets as states, $n \ge m$.
>
> (c) A replicable claim has exactly one replicating portfolio if and only if the null space is $N(A) = \{\vec{0}\}$, that is, $\operatorname{rank} A = n$ (the asset payoff vectors are linearly independent).
>
> (d) Every claim has exactly one replicating portfolio if and only if $m = n$ and $A$ is invertible, and then $\vec{\pi} = A^{-1}\vec{C}_T$.

**Proof.** (a) $A\vec{\pi}$ ranges over all combinations of the columns of $A$ as $\vec{\pi}$ ranges over $\mathbb{R}^n$; that set is $C(A)$ by definition. (b) Every $\vec{C}_T \in \mathbb{R}^m$ is replicable exactly when $C(A) = \mathbb{R}^m$, which means the column space has dimension $m$, i.e. $\operatorname{rank} A = m$. The rank is at most the number of columns $n$, so this needs $n \ge m$. (c) If $A\vec{\pi} = A\vec{\pi}' = \vec{C}_T$ then $A(\vec{\pi} - \vec{\pi}') = \vec{0}$, so $\vec{\pi} - \vec{\pi}' \in N(A)$. Conversely, if $\vec{x} \in N(A)$ is nonzero, then $\vec{\pi} + \vec{x}$ replicates the same claim as $\vec{\pi}$. So the solution is unique exactly when $N(A) = \{\vec{0}\}$, which by the rank-nullity theorem means $\operatorname{rank} A = n$. (d) Combine (b) and (c): $\operatorname{rank} A = m$ and $\operatorname{rank} A = n$ force $m = n$ and $A$ square of full rank, hence invertible. ∎

The notes state (b) and (c) in this form: a replicating portfolio exists for every claim if and only if $A$ has full row rank $m$, and it is unique if the column rank is also $m$, so that the market has $m$ assets with linearly independent payoff vectors.

A nonzero portfolio $\vec{x}$ in $N(A)$ is worth a name: its payoff is zero in every state. If such a portfolio exists, some asset is **redundant**; its payoff can be built from the others. Redundant assets are common (an index fund is redundant given its component stocks), and they are exactly where the third question becomes interesting: what must a portfolio with zero payoff cost? Section 3.8 answers that it must cost zero, or there is an arbitrage.

### Arrow–Debreu securities

The simplest claims are the building blocks of all others. The notes define them as follows.

> **Definition (Arrow–Debreu security)**
>
> For a state $\omega_i$, the Arrow–Debreu security $E^{(i)}$ is the claim that pays \$1 if $\omega = \omega_i$ and \$0 otherwise. Its payoff vector is $\vec{e}_i$, the $i$th column of the $m$ by $m$ identity matrix.

Any claim is a combination of them, $\vec{C}_T = \sum_i C_T^i\,\vec{e}_i$: a claim "is" $C_T^1$ copies of $E^{(1)}$, plus $C_T^2$ copies of $E^{(2)}$, and so on. So the market is able to replicate every claim exactly when it can replicate each of the $m$ Arrow–Debreu securities. (The securities are named after the economists Kenneth Arrow and Gérard Debreu, who used them in the 1950s to study markets under uncertainty; this historical note is ours.)

> **Worked example 3.6: a three-state market with an option**
>
> Take $T = 1$ year and three states: up ($\omega_1$), middle ($\omega_2$), down ($\omega_3$). Three assets are traded: a bond with price 1 that pays 1.05 in every state (5% interest); a stock with price 20 that pays 26, 21 or 15; and a call option on the stock with strike 22, price 1.40, that pays $\max(26 - 22, 0) = 4$, $\max(21 - 22, 0) = 0$ or $\max(15 - 22, 0) = 0$. So
>
> $A_0 = \begin{bmatrix} 1 & 20 & 1.40\end{bmatrix}$ and $A = \begin{bmatrix} 1.05 & 26 & 4\\ 1.05 & 21 & 0\\ 1.05 & 15 & 0\end{bmatrix}$.
>
> Rank: expanding $\det A$ along the third column, only the entry 4 contributes, with cofactor $+\det\begin{bmatrix} 1.05 & 21\\ 1.05 & 15\end{bmatrix} = 15.75 - 22.05 = -6.3$. So $\det A = 4(-6.3) = -25.2 \neq 0$. The market is complete and every replicating portfolio is unique.
>
> Replicate a put with strike 22, payoff $(0, 1, 7)$. Solve $A\vec{\pi} = (0, 1, 7)$ for $\vec{\pi} = (\pi_B, \pi_S, \pi_C)$. Rows 2 and 3 do not involve the call: $1.05\pi_B + 21\pi_S = 1$ and $1.05\pi_B + 15\pi_S = 7$. Subtracting, $6\pi_S = -6$, so $\pi_S = -1$ and $1.05\pi_B = 1 + 21 = 22$, $\pi_B = 22/1.05 \approx 20.952$. Row 1: $22 - 26 + 4\pi_C = 0$, so $\pi_C = 1$.
>
> The put is "lend $22/1.05$, short one share, buy one call", which is put-call parity again. Its price must be $A_0\vec{\pi} = 20.952 - 20 + 1.40 = 2.352$ (exactly $22/1.05 - 18.6 \approx 2.352381$).

## 3.8 Arbitrage-free markets and pricing measures

### Arbitrage in general, and a subtlety

The notes' definition of an arbitrage portfolio in the general model is the one we met in Section 3.6: $V_0(\vec{\pi}) \le 0$, $\vec{V}_T(\vec{\pi}) \ge 0$ in every state, and $\vec{V}_T(\vec{\pi})$ strictly positive in at least one state. (For vectors, $\vec{v} \ge 0$ means every entry is $\ge 0$.)

There is a second kind of free lunch this definition does not mention: a portfolio that pays you today, $V_0 < 0$, and has payoff exactly zero in every state. Such a portfolio is obviously something for nothing, but the notes' definition does not count it, since its payoff is never *strictly* positive. In most markets the distinction disappears.

> **Lemma 3.4 (the two kinds of free lunch)**
>
> Suppose some portfolio $\vec{b}$ has strictly positive payoff in every state (a bond is an example). If there is a portfolio $\vec{\pi}$ with $V_0(\vec{\pi}) < 0$ and $\vec{V}_T(\vec{\pi}) = \vec{0}$, then there is an arbitrage portfolio in the sense of the notes.

**Proof.** Let $c = V_0(\vec{b})$. If $c \le 0$, then $\vec{b}$ itself costs nothing (or pays you) and has a strictly positive payoff: it is an arbitrage portfolio. If $c > 0$, choose $\varepsilon = -V_0(\vec{\pi})/c > 0$ and consider $\vec{\pi} + \varepsilon\vec{b}$. Its cost is $V_0(\vec{\pi}) + \varepsilon c = 0$ and its payoff is $\vec{0} + \varepsilon\vec{V}_T(\vec{b})$, strictly positive in every state. It is an arbitrage portfolio. ∎

In words: use the money you were paid to buy bonds. To state the main theorem without extra hypotheses we use the wider definition, which counts both kinds.

> **Definition (arbitrage in the wide sense)**
>
> A portfolio $\vec{\pi}$ is an arbitrage if $V_0(\vec{\pi}) \le 0$ and $\vec{V}_T(\vec{\pi}) \ge 0$, and at least one of these is strict somewhere: either $V_0(\vec{\pi}) < 0$ or some entry of $\vec{V}_T(\vec{\pi})$ is positive.

By Lemma 3.4, in a market with a bond (or any asset with positive payoff in every state) the two definitions describe the same markets as arbitrage-free. Every market in the course's examples has a bond.

### Pricing measures and state prices

The notes now define the object that decides everything.

> **Definition (pricing measure)**
>
> A probability measure $Q$ on $\Omega_T$, given by $Q(\omega_i) = q_i > 0$ for $i = 1, \ldots, m$ with $\sum_i q_i = 1$, is a **pricing measure** if there is a discount factor $\alpha > 0$, the same for every asset, such that every asset's price today is its discounted expected price at $T$:
>
> $P_0^j = \alpha\,E_Q[P_T^j] = \alpha \sum_{i=1}^m q_i\,P_T^j(\omega_i)$ for $j = 1, \ldots, n$.

All $n$ equations together say that row $A_0$ equals $\alpha$ times the row $\vec{q}^{\mathsf{T}} A$:

$$
A_0 = \alpha\,\vec{q}^{\mathsf{T}} A .
$$

Notice the requirement that *every* $q_i$ is strictly positive. The notes phrase it as a pricing measure "for which all scenarios are possible".

It is convenient to absorb $\alpha$ into $\vec{q}$. Put $\vec{\psi} = \alpha\vec{q}$, so $\psi_i = \alpha q_i$. Then the condition reads

$$
A_0 = \vec{\psi}^{\mathsf{T}} A, \qquad\text{equivalently}\qquad A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}} ,
$$

a system of $n$ linear equations in the $m$ unknowns $\psi_1, \ldots, \psi_m$. The two descriptions match exactly. If $(Q, \alpha)$ is a pricing measure, $\vec{\psi} = \alpha\vec{q}$ is a solution with all entries positive. Conversely, if $\vec{\psi}$ is a solution with all $\psi_i > 0$, the notes recover the pricing measure by normalising:

$$
\alpha = \sum_{k=1}^m \psi_k, \qquad q_i = \frac{\psi_i}{\sum_{k=1}^m \psi_k}.
$$

These $q_i$ are positive and sum to 1, $\alpha > 0$, and $\alpha q_i = \psi_i$, so $A_0 = \alpha\vec{q}^{\mathsf{T}}A$. The map between positive solutions $\vec{\psi}$ and pricing measures $(Q, \alpha)$ is one-to-one.

The numbers $\psi_i$ are called **state prices**, and the name explains itself. If the Arrow–Debreu security $E^{(i)}$ is replicated by $\vec{\pi}$, so that $A\vec{\pi} = \vec{e}_i$, its cost is

$$
V_0(\vec{\pi}) = A_0\vec{\pi} = \vec{\psi}^{\mathsf{T}} A\vec{\pi} = \vec{\psi}^{\mathsf{T}}\vec{e}_i = \psi_i .
$$

So $\psi_i$ is the price today of \$1 delivered in state $\omega_i$ only. The discount factor $\alpha = \sum_k \psi_k$ is then the price of \$1 delivered in *every* state, a riskless dollar (whenever that payoff can be replicated, for instance by a bond). If the market contains a bond with $B_T = B_0(1 + r_f T)$, the pricing equation for the bond gives $B_0 = \alpha E_Q[B_T] = \alpha B_T$, so

$$
\alpha = \frac{B_0}{B_T} = \frac{1}{1 + r_f T},
$$

the discount factor of Chapter 1. Every asset with $P_0^j > 0$ then has $E_Q[P_T^j]/P_0^j = 1/\alpha = 1 + r_f T$: as in Section 3.6, $Q$ is a risk-neutral measure.

### The Fundamental Theorem of Asset Pricing, Part 1

> **Theorem 3.5 (Fundamental Theorem of Asset Pricing, Part 1)**
>
> In a discrete single-period market in which every state of $\Omega_T$ is possible, there is no arbitrage (in the wide sense) if and only if there is a pricing measure. Equivalently: there is no arbitrage if and only if the system $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$ has a solution with every $\psi_i > 0$.

The notes state this theorem and refer to Albanese and Campolieti (2006, Section 1.1) for a proof, and Kempthorne remarks in the lecture that the proofs "can get a bit technical" while the ideas are accessible. We give a complete proof that uses only the matrix algebra of Chapter 2 (to build a perpendicular projection) and one fact from calculus. The hypothesis that every state is possible matters for the interpretation: a "state" that can never occur should simply be deleted from $\Omega_T$, since a portfolio that pays off only there is not a real profit.

**Proof that a pricing measure rules out arbitrage.** Let $\vec{\psi} > 0$ solve $A_0 = \vec{\psi}^{\mathsf{T}}A$. For any portfolio,

$$
V_0(\vec{\pi}) = A_0\vec{\pi} = \vec{\psi}^{\mathsf{T}}(A\vec{\pi}) = \sum_{i=1}^m \psi_i\,V_T(\vec{\pi}; \omega_i).
$$

Suppose $\vec{V}_T(\vec{\pi}) \ge 0$. Every term of the sum is $\ge 0$, so $V_0(\vec{\pi}) \ge 0$; and if some payoff is strictly positive, its term is strictly positive (because its $\psi_i > 0$), so $V_0(\vec{\pi}) > 0$. Hence a portfolio with $V_0 \le 0$ and $\vec{V}_T \ge 0$ must have $V_0 = 0$ and $\vec{V}_T = \vec{0}$: it is not an arbitrage. ∎

This half is the formula $\rho V_0 = q^u V_T^u + q^d V_T^d$ from the proof of Theorem 3.2, in $m$ dimensions. The other half needs a new idea: we must *produce* positive state prices from the mere absence of arbitrage. The slides of Lecture 2 point to it: analyse the set of all pairs (cost, payoff) of portfolios as a subset of $\mathbb{R}^{m+1}$.

**Setting up.** For a portfolio $\vec{\pi}$ define its **cash-flow vector**

$$
\vec{g}(\vec{\pi}) = \big(-V_0(\vec{\pi}),\ V_T(\vec{\pi}; \omega_1),\ \ldots,\ V_T(\vec{\pi}; \omega_m)\big) \in \mathbb{R}^{m+1} .
$$

Its first entry is the cash you *receive* today (minus the cost), and the others are what you receive at $T$. Since $\vec{g}$ depends linearly on $\vec{\pi}$, the set $G = \{\vec{g}(\vec{\pi}) : \vec{\pi} \in \mathbb{R}^n\}$ of all cash-flow vectors is a subspace of $\mathbb{R}^{m+1}$: it is the column space of the $(m+1)$ by $n$ matrix $\begin{bmatrix} -A_0\\ A\end{bmatrix}$.

A portfolio is an arbitrage in the wide sense exactly when its cash-flow vector has all entries $\ge 0$ and is not the zero vector. Let

$$
\Delta = \{\vec{x} \in \mathbb{R}^{m+1} : x_k \ge 0 \text{ for all } k,\ x_0 + x_1 + \cdots + x_m = 1\}
$$

(we number the coordinates $0, 1, \ldots, m$). This is the set of nonnegative vectors whose entries sum to 1; for $m + 1 = 3$ it is a triangle. Any nonzero vector $\vec{g}$ with entries $\ge 0$ can be scaled by the positive number $1/(g_0 + \cdots + g_m)$ to land in $\Delta$, and the scaled vector is still in the subspace $G$. Therefore:

$$
\text{no arbitrage} \iff G \cap \Delta = \varnothing .
$$

> **Lemma 3.6 (separating a subspace from the simplex)**
>
> If a subspace $G$ of $\mathbb{R}^{m+1}$ does not meet $\Delta$, there is a vector $\vec{d}$ with $\vec{d}\cdot\vec{g} = 0$ for every $\vec{g} \in G$ and $\vec{d}\cdot\vec{x} > 0$ for every $\vec{x} \in \Delta$.

**Proof.** *Step 1: a projection onto $G$.* We need a matrix $P$ with three properties: $P\vec{x} \in G$ for every $\vec{x}$; the leftover $\vec{x} - P\vec{x}$ is perpendicular to every vector of $G$; and $P$ is a matrix, so $\vec{x} \mapsto P\vec{x}$ is linear. If $G = \{\vec{0}\}$, take $P = 0$. Otherwise choose a basis of $G$ and put its vectors as the columns of a matrix $M$, so that $G = C(M)$ and $N(M) = \{\vec{0}\}$. The square matrix $M^{\mathsf{T}}M$ has the same null space as $M$ (Chapter 2, Section 2.14), namely $\{\vec{0}\}$, so it is invertible, and we may define

$$
P = M\,(M^{\mathsf{T}}M)^{-1}M^{\mathsf{T}} .
$$

Then $P\vec{x} = M\vec{y}$ with $\vec{y} = (M^{\mathsf{T}}M)^{-1}M^{\mathsf{T}}\vec{x}$, a combination of the columns of $M$, so $P\vec{x} \in G$. And

$$
M^{\mathsf{T}}(\vec{x} - P\vec{x}) = M^{\mathsf{T}}\vec{x} - (M^{\mathsf{T}}M)(M^{\mathsf{T}}M)^{-1}M^{\mathsf{T}}\vec{x} = M^{\mathsf{T}}\vec{x} - M^{\mathsf{T}}\vec{x} = \vec{0},
$$

which says that $\vec{x} - P\vec{x}$ has zero dot product with each column of $M$, hence with every combination of the columns, that is, with every vector of $G$. (This $P$ is the least-squares projection that Chapter 6 meets again in regression.)

*Step 2: the closest point of $\Delta$.* The distance function $f(\vec{x}) = \lVert\vec{x} - P\vec{x}\rVert$ is continuous, because each entry of $\vec{x} - P\vec{x}$ is a linear expression in the entries of $\vec{x}$, and $\Delta$ is closed and bounded. By the extreme value theorem of calculus, $f$ attains a minimum on $\Delta$ at some point $\vec{x}^\ast$. Set $\vec{d} = \vec{x}^\ast - P\vec{x}^\ast$. Because $\vec{x}^\ast \in \Delta$ is not in $G$, $\vec{d} \neq \vec{0}$ (if $\vec{d}$ were $\vec{0}$, then $\vec{x}^\ast = P\vec{x}^\ast$ would lie in $G$), and by construction $\vec{d}$ is perpendicular to every vector of $G$.

Take any $\vec{x} \in \Delta$. For $0 \le t \le 1$ the point $\vec{x}_t = \vec{x}^\ast + t(\vec{x} - \vec{x}^\ast)$ also lies in $\Delta$ (its entries are $\ge 0$ and still sum to 1). Since $I - P$ is linear, $\vec{x}_t - P\vec{x}_t = \vec{d} + t\,\vec{u}$ with $\vec{u} = (I - P)(\vec{x} - \vec{x}^\ast)$, and

$$
f(\vec{x}_t)^2 = \lVert\vec{d} + t\vec{u}\rVert^2 = \lVert\vec{d}\rVert^2 + 2t\,\vec{d}\cdot\vec{u} + t^2\lVert\vec{u}\rVert^2 .
$$

Minimality says $f(\vec{x}_t)^2 \ge \lVert\vec{d}\rVert^2$ for all small $t > 0$, so $2t\,\vec{d}\cdot\vec{u} + t^2\lVert\vec{u}\rVert^2 \ge 0$; divide by $t$ and let $t \to 0$ to get $\vec{d}\cdot\vec{u} \ge 0$. But $\vec{u} = (\vec{x} - \vec{x}^\ast) - P(\vec{x} - \vec{x}^\ast)$ and $\vec{d}$ is perpendicular to $P(\vec{x} - \vec{x}^\ast) \in G$, so $\vec{d}\cdot\vec{u} = \vec{d}\cdot(\vec{x} - \vec{x}^\ast) \ge 0$. Therefore

$$
\vec{d}\cdot\vec{x} \ge \vec{d}\cdot\vec{x}^\ast = \vec{d}\cdot(\vec{d} + P\vec{x}^\ast) = \lVert\vec{d}\rVert^2 + 0 > 0 . \qquad\blacksquare
$$

**Proof that no arbitrage gives a pricing measure.** Assume no arbitrage, so $G \cap \Delta = \varnothing$, and take $\vec{d} = (d_0, d_1, \ldots, d_m)$ from Lemma 3.6. Each standard basis vector of $\mathbb{R}^{m+1}$ lies in $\Delta$, so $d_k = \vec{d}\cdot\vec{e}_k > 0$ for every $k = 0, 1, \ldots, m$. Next, $\vec{d}$ is perpendicular to every cash-flow vector: for every portfolio,

$$
0 = \vec{d}\cdot\vec{g}(\vec{\pi}) = -d_0\,A_0\vec{\pi} + \sum_{i=1}^m d_i\,(A\vec{\pi})_i = \big(-d_0 A_0 + (d_1, \ldots, d_m)A\big)\vec{\pi}.
$$

A row vector whose product with every $\vec{\pi} \in \mathbb{R}^n$ is zero must be the zero row (take $\vec{\pi}$ to be each standard basis vector of $\mathbb{R}^n$ in turn; the product picks out one entry of the row). So $d_0 A_0 = (d_1, \ldots, d_m) A$. Dividing by $d_0 > 0$, the vector $\psi_i = d_i/d_0$ satisfies $A_0 = \vec{\psi}^{\mathsf{T}}A$ with every $\psi_i > 0$. Normalising as above gives the pricing measure $q_i = \psi_i/\sum_k\psi_k$ and discount factor $\alpha = \sum_k\psi_k$. ∎

Look back at Section 3.6 to see this proof in two dimensions. There the zero-cost portfolios formed the line of payoffs through the origin (the part of $G$ with cash-flow coordinate $-V_0 = 0$), the part of $\Delta$ in that same plane was the segment joining $(1, 0)$ and $(0, 1)$ in payoff coordinates, and $\vec{d}$ was, up to the first coordinate $d_0 = 1$, the positive normal vector $\vec{\psi}$: indeed $\vec{d} = (1, \psi^d, \psi^u)$ is perpendicular to every cash-flow vector $(-V_0, V_T^d, V_T^u)$ of the running market, because $V_0 = \psi^d V_T^d + \psi^u V_T^u$. Lemma 3.6 is the statement that a subspace missing the positive "corner" always has a positive normal. Mathematicians know this family of results as separating hyperplane theorems or Farkas' lemma.

### Testing a market, and building the arbitrage

The theorem turns "is there arbitrage?" into a linear algebra computation. The notes give the recipe.

1. Solve $A_0 = \vec{\psi}^{\mathsf{T}}A$, that is $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$.
2. If a solution with every $\psi_i > 0$ exists, define $q_i = \psi_i/\sum_k\psi_k$ and $\alpha = \sum_k\psi_k$. By Theorem 3.5 the market is arbitrage-free.
3. If the market is complete, the solution $\vec{\psi}$ is unique (Section 3.9). If some $\psi_i \le 0$, replicate the Arrow–Debreu security $E^{(i)}$: solve $A\vec{\pi} = \vec{e}_i$. Its cost is $A_0\vec{\pi} = \vec{\psi}^{\mathsf{T}}\vec{e}_i = \psi_i \le 0$ and its payoff is \$1 in state $\omega_i$, \$0 elsewhere: an arbitrage portfolio.

The notes' phrase is that every portfolio replicating an Arrow–Debreu security with zero or negative cost is an arbitrage opportunity. In an incomplete market, step 3 needs care: the system has many solutions, and one with a negative entry does not prove arbitrage if another solution is positive. Deciding whether *some* positive solution exists is then a linear programming problem (beyond this chapter).

> **Worked example 3.7: a mispriced option**
>
> Use the market of Worked example 3.6, but first at the call price 1.40. The equations $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$ are, one per asset:
>
> bond: $1.05(\psi_1 + \psi_2 + \psi_3) = 1$; stock: $26\psi_1 + 21\psi_2 + 15\psi_3 = 20$; call: $4\psi_1 = 1.40$.
>
> The call equation gives $\psi_1 = 0.35$. Then $\psi_2 + \psi_3 = 1/1.05 - 0.35 \approx 0.602381$ and $21\psi_2 + 15\psi_3 = 20 - 26(0.35) = 10.9$. Substituting $\psi_3 = 0.602381 - \psi_2$: $6\psi_2 = 10.9 - 15(0.602381) = 1.864286$, so $\psi_2 \approx 0.310714$ and $\psi_3 \approx 0.291667$. Exactly, $\vec{\psi} = (7/20,\ 87/280,\ 7/24)$. All positive: no arbitrage. The discount factor is $\alpha = 1/1.05$ and the risk-neutral probabilities are $\vec{q} = 1.05\,\vec{\psi} = (0.3675,\ 0.32625,\ 0.30625)$. The put of Worked example 3.6 costs $\vec{\psi}\cdot(0, 1, 7) = 0.310714 + 7(0.291667) = 2.352381$, the replication price found there.
>
> Now suppose the call is quoted at 2.50. Then $\psi_1 = 0.625$, $\psi_2 + \psi_3 = 0.327381$ and $21\psi_2 + 15\psi_3 = 20 - 16.25 = 3.75$, so $6\psi_2 = 3.75 - 15(0.327381) = -1.160714$: $\psi_2 \approx -0.193452 < 0$. The market is complete, so this is the only solution and there is an arbitrage. Replicate $E^{(2)}$: rows 2 and 3 of $A\vec{\pi} = (0, 1, 0)$ give $1.05\pi_B + 21\pi_S = 1$ and $1.05\pi_B + 15\pi_S = 0$, so $\pi_S = 1/6$ and $1.05\pi_B = -2.5$, $\pi_B = -50/21 \approx -2.381$; row 1 gives $-2.5 + 26/6 + 4\pi_C = 0$, so $\pi_C = -11/24 \approx -0.4583$.
>
> The trade: borrow by selling 2.381 bonds, buy 1/6 share, sell 0.4583 calls. Cost: $-2.381 + 20/6 - 2.50(0.4583) = -2.3810 + 3.3333 - 1.1458 = -0.1935$, which equals $\psi_2$. You receive 19 cents today and \$1 more if the middle state occurs, and never pay anything. The call is overpriced, and the arbitrage sells it.

### The law of one price

The third question of Section 3.7, whether the model determines a claim's price, now has its answer.

> **Corollary 3.7 (law of one price and risk-neutral pricing)**
>
> In an arbitrage-free market, any two portfolios with the same payoff have the same cost. Consequently a replicable claim $C$ has a unique arbitrage-free price,
>
> $C_0 = A_0\vec{\pi} = \vec{\psi}^{\mathsf{T}}\vec{C}_T = \alpha\,E_Q[C_T]$,
>
> for any replicating portfolio $\vec{\pi}$ and any pricing measure $(Q, \alpha)$.

**Proof.** By Theorem 3.5 there is a positive $\vec{\psi}$ with $A_0 = \vec{\psi}^{\mathsf{T}}A$. If $A\vec{\pi} = A\vec{\pi}'$, then $A_0\vec{\pi} = \vec{\psi}^{\mathsf{T}}A\vec{\pi} = \vec{\psi}^{\mathsf{T}}A\vec{\pi}' = A_0\vec{\pi}'$. For a claim replicated by $\vec{\pi}$, the argument of Section 3.5 shows that any price other than $A_0\vec{\pi}$ allows an arbitrage (sell the dearer of the claim and the portfolio, buy the cheaper). And $A_0\vec{\pi} = \vec{\psi}^{\mathsf{T}}A\vec{\pi} = \vec{\psi}^{\mathsf{T}}\vec{C}_T = \alpha\sum_i q_i C_T^i$. Since the left side does not depend on which $\vec{\psi}$ we chose, all pricing measures agree on replicable claims. ∎

In particular a redundant portfolio, one with zero payoff, must cost exactly zero. When the market has a bond, the formula is $C_0 = E_Q[C_T]/(1 + r_f T) = B_0 E_Q[C_T/B_T]$, the formula the notes announced at the end of their two-asset section.


## 3.9 Complete markets and the uniqueness of prices

### Completeness

> **Definition (complete market)**
>
> A single-period model is **complete** if every contingent claim can be replicated: for every $\vec{C}_T \in \mathbb{R}^m$ there is a portfolio $\vec{\pi} \in \mathbb{R}^n$ with $A\vec{\pi} = \vec{C}_T$.

By Theorem 3.3(b), completeness means $\operatorname{rank} A = m$. In the lecture Kempthorne phrases it as a spanning question: can portfolios of the underlying assets span the whole space of contingent payoffs? The two-state economy with $S_T^d < S_T^u$ is complete; the three-state market with bond, stock and call is complete; the same market without the call is not, because two columns cannot span $\mathbb{R}^3$.

In a complete arbitrage-free market, Corollary 3.7 prices *every* claim. In an incomplete market it prices only the replicable ones. The second part of the Fundamental Theorem says that completeness is visible in the pricing measures themselves.

> **Theorem 3.8 (Fundamental Theorem of Asset Pricing, Part 2)**
>
> In a discrete single-period market in which every state is possible, the market is complete and arbitrage-free if and only if there is exactly one pricing measure.

**Proof.** Recall that pricing measures $(Q, \alpha)$ correspond one-to-one to solutions $\vec{\psi}$ of $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$ with all entries positive. Call the set of such solutions $\Psi$. We show: the market is complete and arbitrage-free if and only if $\Psi$ has exactly one element.

Suppose the market is complete and arbitrage-free. By Theorem 3.5, $\Psi$ is not empty. Completeness means $\operatorname{rank} A = m$; the transpose has the same rank, so the $n$ by $m$ matrix $A^{\mathsf{T}}$ has rank $m$ and its null space is $N(A^{\mathsf{T}}) = \{\vec{0}\}$. If $\vec{\psi}$ and $\vec{\psi}'$ were both solutions, $A^{\mathsf{T}}(\vec{\psi} - \vec{\psi}') = \vec{0}$ would force $\vec{\psi} = \vec{\psi}'$. So $\Psi$ has exactly one element.

Conversely, suppose $\Psi$ has exactly one element $\vec{\psi}$. A pricing measure exists, so by Theorem 3.5 there is no arbitrage. Suppose the market were incomplete, $\operatorname{rank} A < m$. Then $A^{\mathsf{T}}$ (which has $m$ columns) has rank less than $m$, so there is a nonzero $\vec{z}$ with $A^{\mathsf{T}}\vec{z} = \vec{0}$. For any number $\varepsilon$, $\vec{\psi} + \varepsilon\vec{z}$ also solves $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$. Every $\psi_i$ is positive, so if $|\varepsilon| < \min_i\psi_i / \max_i|z_i|$ then every entry of $\vec{\psi} + \varepsilon\vec{z}$ is still positive: $|\varepsilon z_i| \le |\varepsilon|\max_k|z_k| < \min_k\psi_k \le \psi_i$. This gives infinitely many elements of $\Psi$, a contradiction. So the market is complete. ∎

The notes add a remark about the size of the market. A unique solution needs $\operatorname{rank} A = m$, so at least $n = m$ assets. If there are more, $n > m$, then $m$ of them have linearly independent payoff vectors and every other asset's payoffs, and hence (by the law of one price) its cost, are combinations of those $m$. The extra assets are redundant. Real markets list thousands of derivatives on the same stock for exactly this reason: each one is redundant in a complete model, and it is their prices that tell us the state prices.

### An incomplete market

> **Worked example 3.8: three states, two assets**
>
> Remove the call from the market of Worked example 3.6. What is left is the bond (price 1, payoff 1.05 in each state) and the stock (price 20, payoffs 26, 21, 15). Now $\operatorname{rank} A = 2 < 3$: incomplete.
>
> Pricing measures. With $\alpha = 1/1.05$ forced by the bond, the stock's equation $20 = \alpha(26q_1 + 21q_2 + 15q_3)$ becomes $26q_1 + 21q_2 + 15q_3 = 21$, alongside $q_1 + q_2 + q_3 = 1$. Substitute $q_2 = 1 - q_1 - q_3$: $26q_1 + 21 - 21q_1 - 21q_3 + 15q_3 = 21$, so $5q_1 = 6q_3$. Writing $q_1 = t$ gives the whole family
>
> $q_1 = t$, $q_3 = \tfrac{5}{6}t$, $q_2 = 1 - \tfrac{11}{6}t$.
>
> All three are positive exactly when $0 < t < 6/11 \approx 0.5455$. There are infinitely many pricing measures, so by Theorem 3.5 the market is arbitrage-free, and by Theorem 3.8 it is incomplete, as we knew.
>
> Pricing the call with strike 22 (payoff $(4, 0, 0)$) under each measure gives $4t/1.05$, which ranges over the interval $(0,\ 160/77) \approx (0, 2.0779)$ as $t$ ranges over $(0, 6/11)$. The quoted price 1.40 of Worked example 3.7 corresponds to $t = 1.40 \times 1.05/4 = 0.3675$, inside the range; the price 2.50 corresponds to $t = 0.65625 > 6/11$, outside. That is why 2.50 created an arbitrage.
>
> The put with strike 22 (payoff $(0, 1, 7)$) gets $\alpha(q_2 + 7q_3) = (1 - \tfrac{11}{6}t + \tfrac{35}{6}t)/1.05 = (1 + 4t)/1.05$, which ranges over $(20/21,\ 100/33) \approx (0.9524, 3.0303)$.

In an incomplete market, the model alone does not fix the price of a claim it cannot replicate. What it does fix is a range, by the following consequence of Theorem 3.5 (**Beyond the course**: the notes define completeness but do not develop price ranges).

> **Proposition 3.9 (arbitrage-free prices of a new claim)**
>
> Let a market be arbitrage-free and let $C$ be a claim not yet traded. Adding $C$ to the market at price $c$ keeps the market arbitrage-free if and only if $c = \vec{\psi}^{\mathsf{T}}\vec{C}_T$ for some positive state-price vector $\vec{\psi}$ of the original market. The set of such $c$ is an interval, and it is a single point if $C$ is replicable.

**Proof.** The enlarged market has price row $\begin{bmatrix} A_0 & c\end{bmatrix}$ and price matrix $\begin{bmatrix} A & \vec{C}_T\end{bmatrix}$. By Theorem 3.5 it is arbitrage-free iff some $\vec{\psi} > 0$ satisfies $\vec{\psi}^{\mathsf{T}}A = A_0$ and $\vec{\psi}^{\mathsf{T}}\vec{C}_T = c$, which is the first statement. The set of positive state-price vectors is convex (if $\vec{\psi}$ and $\vec{\psi}'$ are in it, so is $\lambda\vec{\psi} + (1 - \lambda)\vec{\psi}'$ for $0 \le \lambda \le 1$, as Exercise 13 asks you to check), and $\vec{\psi} \mapsto \vec{\psi}^{\mathsf{T}}\vec{C}_T$ is linear, so the set of prices is convex: an interval. For a replicable claim Corollary 3.7 gives a single value. ∎

The ends of the interval have a trading meaning. For the put of Worked example 3.8, lending $(182/11)/1.05$ and shorting $7/11$ of a share costs $100/33 \approx 3.0303$ and pays $(0, 35/11, 7)$, at least as much as the put in every state: a **super-replicating** portfolio. Lending $22/1.05$ and shorting one share costs $20/21 \approx 0.9524$ and pays $(-4, 1, 7)$, never more than the put: a **sub-replicating** portfolio. A put priced at or above the first, or at or below the second, could be arbitraged against them (at the endpoint the two payoffs still differ in some state, so the arbitrage is strict there); strictly inside, the model is silent and the price depends on preferences and beliefs. That silence is the defining feature of incomplete markets, and much of modern quantitative finance (for example, models with jumps, Chapter 17) lives with it.

The interactive below shows the pricing measures of this market as points of the probability triangle. Without the call they form a segment; adding the call at a price picks one point of the segment, or, if the price is out of range, none, in which case the readout shows the Arrow–Debreu arbitrage.

<!-- visual:i3-2 -->

## 3.10 Equal-weighted portfolios in R

### The course's computing exercise

Alongside the lecture notes, Lecture 2 distributed two R Markdown programs and a page of instructions for running them in RStudio Cloud (the cloud version of RStudio introduced in the Lecture 1 R guide, which also recommends the package tidyquant for collecting prices from Yahoo Finance and FRED). According to the instructions:

- `Script_SP500.Rmd` collects daily prices for the stocks currently in the S&P 500 index from 1 January 2019 to 31 August 2024, using the libraries tidyverse, tidyquant and broom, and saves two workspaces: one with all stocks and one, `SP500_data_subset.RData`, with only the stocks that have no missing data over the whole period.
- `Equal_Weighted_Portfolios.Rmd` loads the subset, forms an equal-weighted portfolio of all its stocks and an equal-weighted portfolio of Apple, Amazon, Netflix and Google, and plots how the investments grow.

In Lecture 4 Kempthorne walked through the output: \$1,000 invested at the start of 2019, split equally across the stocks, and in the four-stock version \$250 in each. He drew three lessons. A good stock picker can beat the broad equal-weighted portfolio by far; a four-stock portfolio is much riskier, with deep drops along the way; and as one stock (Apple, in that sample) outgrows the others, the portfolio becomes concentrated and less diversified, which raises the question of rebalancing. Asked whether rebalancing every day would be wise, he answered that rebalancing too often keeps taking funds from the winners and giving them to the losers, so it cannot benefit from short-term trends; one reasonable alternative is to rebalance periodically to hold the portfolio's risk at a target level. We do not reproduce his figures or numbers here; run the programs to see them.

### The mathematics of an equal-weighted portfolio

Put an amount $W$ into $N$ stocks, $W/N$ in each, at prices $P_0^1, \ldots, P_0^N$. The portfolio holds $\pi_j = (W/N)/P_0^j$ shares of stock $j$: equal weights, *unequal* units. If it is never traded again (**buy and hold**), its value at a later date $t$ is

$$
V_t = \sum_{j=1}^N \pi_j P_t^j = \frac{W}{N}\sum_{j=1}^N \frac{P_t^j}{P_0^j} = W \cdot \frac{1}{N}\sum_{j=1}^N G_j(t),
$$

where $G_j(t) = P_t^j/P_0^j$ is stock $j$'s growth factor since the start. The portfolio grows by the *average* of the growth factors. Its weights do not stay equal:

$$
w_j(t) = \frac{\pi_j P_t^j}{V_t} = \frac{G_j(t)}{\sum_{k=1}^N G_k(t)} ,
$$

so the winners' weights grow. That is the concentration Kempthorne pointed to.

A **rebalanced** equal-weighted portfolio trades back to weights $1/N$ at the end of each period. In period $s$ its value is multiplied by the average of that period's growth factors $g_j(s) = P_s^j/P_{s-1}^j$, so after $k$ periods

$$
V_k = W\prod_{s=1}^k\Big(\frac{1}{N}\sum_{j=1}^N g_j(s)\Big).
$$

The two strategies agree over one period and differ afterwards.

> **Worked example 3.9: buy and hold versus rebalancing**
>
> \$1,000 goes into four hypothetical stocks, \$250 each. In period 1 their growth factors are $1.5,\ 1.0,\ 0.8,\ 1.1$; in period 2 they are $0.8,\ 1.2,\ 1.25,\ 1.0$. (These numbers are invented for the illustration.)
>
> After period 1 both strategies hold $375,\ 250,\ 200,\ 275$, a total of \$1,100. The buy-and-hold weights have drifted to $375/1100 \approx 0.341$, $0.227$, $0.182$ and $0.25$.
>
> Buy and hold, period 2: $375(0.8) = 300$, $250(1.2) = 300$, $200(1.25) = 250$, $275(1.0) = 275$, a total of \$1,125. Check with the formula: the growth factors since the start are $1.2,\ 1.2,\ 1.0,\ 1.1$, with average $4.5/4 = 1.125$.
>
> Rebalanced: at the end of period 1 sell some of the first stock and buy the others, to hold \$275 in each. Period 2 multiplies the value by the average factor $(0.8 + 1.2 + 1.25 + 1.0)/4 = 1.0625$: $1100 \times 1.0625 = \$1,168.75$.
>
> Rebalancing won here because the period 1 winner lost in period 2 and the losers recovered: rebalancing sells after rises and buys after falls. If winners keep winning, buy and hold does better (Exercise 16).

<!-- visual:f3-4 -->

### A sketch in R

The course's own program is distributed with the lecture materials. The following sketch (**Beyond the course**, our code, untested because R was not available where this book was prepared; the commented values were checked in Python) computes both strategies from a matrix of prices with one row per date and one column per stock, here filled with the prices implied by Worked example 3.9 when every stock starts at 100.

```r
prices <- rbind(c(100, 100, 100, 100),   # date 0
                c(150, 100,  80, 110),   # date 1
                c(120, 120, 100, 110))   # date 2
W <- 1000; N <- ncol(prices)
units <- (W / N) / prices[1, ]                 # equal weights, unequal units
bh <- as.vector(prices %*% units)              # 1000 1100 1125
g  <- prices[-1, ] / prices[-nrow(prices), ]   # per-period growth factors
rb <- W * cumprod(c(1, rowMeans(g)))           # 1000 1100 1168.75
```

> **Warning: what a backtest on today's index members can and cannot show**
>
> The course's data contain the stocks *currently* in the S&P 500 with no missing data since 2019. A company that shrank, failed or left the index during the period is not in the sample, while today's members are partly there because they did well. A backtest on such a sample overstates what an investor in 2019 could have earned; the bias is called *survivorship bias*. This is our caution, not a claim from the lecture, and it does not affect the programs' purpose, which is to practise computing portfolio values from price data. Frequent rebalancing has a second hidden cost: every trade pays transaction costs, which the one-period model of this chapter assumed away.

## 3.11 Exercises

1. **(Computation)** A bond costs 250 and pays 257.50 in nine months ($T = 0.75$). Find its absolute return, percentage return and simple annual rate $r_f$. A stock costs 40 and will be worth 46 or 35. (a) Find its two percentage returns. (b) Is the two-state market formed by this bond and stock arbitrage-free? (c) Find the risk-neutral probabilities.
2. **(Computation)** In the running market (bond $100 \to 104$, stock $80 \to 100$ or $70$), take the portfolio $\vec{\pi} = (-1.5, 4)$. Find its cost, payoffs and profits, its weights $w_B$, $w_S$, and its percentage returns in both states. Verify Proposition 3.1 and explain in words why the portfolio's returns are more extreme than the stock's.
3. **(Concept)** Worked example 3.3 replicates the call with $0.5$ shares and $-35/104$ bonds. For each of the four assumptions of Section 3.2 (liquidity, divisibility, short selling, no transaction costs), explain what part of this trade becomes impossible or costly if the assumption fails, and whether the price argument of Section 3.5 still produces a single price.
4. **(Proof)** (Adapted from Exercise 1 of the lecture notes.) Theorem 3.2 assumed $S_T^d < S_T^u$. Suppose instead $S_T^d = S_T^u = s > 0$. Prove that the market is arbitrage-free if and only if $S_0 = s/(1 + r_f T)$. Show that in that case every $q \in (0, 1)$ defines a pricing measure, and identify which claims can be replicated.
5. **(Computation)** (Adapted from Exercise 2 of the lecture notes.) The notes' market has $B_0 = 100$, $B_T = 103$, $S_0 = 100$, $S_T^u = 130$, $S_T^d = 90$. For the put with strike $K = 100$: (a) find the replicating portfolio $\vec{\pi}^\ast = (\pi_B^\ast, \pi_S^\ast)$; (b) find its cost; (c) decide whether this is an arbitrage-free price.
6. **(Derivation)** (Adapted from Exercise 3 of the lecture notes.) In a general two-state market satisfying the band of Theorem 3.2, show that the replication price $C_0$ is a linear function of $(C_T^d, C_T^u)$ with positive coefficients, and identify the coefficients as the prices of the two Arrow–Debreu securities. For the market of Exercise 5, compute these two state prices and check that they add up to $B_0/B_T$.
7. **(Computation)** In the market of Exercise 5, price the call with strike $100$ in two ways, by replication and by risk-neutral expectation, and verify put-call parity with your answer to Exercise 5.
8. **(Concept and computation)** In the running market, analyst P believes the up state has probability $0.8$ and analyst R believes $0.3$. (a) Compute each analyst's expected return for the stock and for the call of Worked example 3.3, and the expected returns under $Q$. (b) Show that, for every real-world probability $p$, the call's expected excess return over $r_f T$ is $\pi_S S_0/C_0 \approx 6.30$ times the stock's. (c) Explain why this does not contradict the call's price being independent of $p$.
9. **(Computation)** A three-state market has a bond with price 0.95 paying 1 in every state, a stock with price 1.9 paying $(3, 2, 1)$, and a third asset with price 1.2 paying $(0, 1, 4)$. (a) Show the market is complete. (b) Find the state prices and the pricing measure, and conclude that there is no arbitrage. (c) Replicate the claim with payoff $(2, 0, 1)$ and check that its cost equals $\vec{\psi}\cdot\vec{C}_T$.
10. **(Concept and computation)** Add to the market of Exercise 9 a fourth asset paying $(4, 3, 2)$. (a) Show that the market's rank is still 3 and find a nonzero portfolio with zero payoff. (b) What must the fourth asset cost if there is no arbitrage? (c) If it trades at 2.80, construct an arbitrage portfolio in the sense of the notes (not only in the wide sense).
11. **(Computation)** A market with three states has a bond with price 1 paying 1 in each state, a stock with price 10 paying $(14, 10, 8)$, and an option with price 2 paying $(4, 0, 0)$. (a) Solve for the state prices and decide whether there is arbitrage. (b) If there is, construct an arbitrage portfolio from an Arrow–Debreu security and compute its cost. (c) For which option prices would the market be arbitrage-free?
12. **(Proof)** In an arbitrage-free market, prove: (a) if portfolio $\vec{\pi}$'s payoff is at least portfolio $\vec{\pi}'$'s in every state and strictly greater in some state, then $V_0(\vec{\pi}) > V_0(\vec{\pi}')$; (b) every claim whose payoff is $\ge 0$ and not identically zero has a positive price; (c) in the running market, the call with any strike $K > 0$ costs less than the stock.
13. **(Proof)** Let $\vec{\psi}$ and $\vec{\psi}'$ be two positive state-price vectors of the same market. (a) Show that $\lambda\vec{\psi} + (1 - \lambda)\vec{\psi}'$ is one too, for $0 \le \lambda \le 1$. (b) Show that $\vec{\psi} - \vec{\psi}' \in N(A^{\mathsf{T}})$, and use the orthogonality of $N(A^{\mathsf{T}})$ and $C(A)$ to prove directly that both give the same price to every replicable claim.
14. **(Application)** (**Beyond the course.**) In the incomplete market of Worked example 3.8, find the interval of arbitrage-free prices for (a) the digital claim paying \$1 in the up state only, payoff $(1, 0, 0)$; (b) the claim paying \$1 unless the down state occurs, payoff $(1, 1, 0)$. (c) Explain why the two intervals touch.
15. **(Application)** A forward contract obliges you to buy one share at time $T$ for a price $F$ fixed today, at no cost today. Its payoff is $S_T - F$. (a) Show by replication that in any market with a bond and the stock, arbitrage-free or complete or not, the only arbitrage-free forward price is $F = S_0(1 + r_f T)$. (b) Compute $F$ for the running market and for the three-state market of Worked example 3.6. (c) Relate the running market's forward to the zero-cost line of Section 3.6.
16. **(Application)** (a) \$1,000 is invested equally in four stocks whose growth factors over one year are $1.80$, $1.10$, $0.70$ and $1.20$. Find the final value and the final weights. (b) Over two periods, stock 1 grows by the factor $1.5$ in each period and the other three stay flat. Compare buy and hold with rebalancing to equal weights after period 1.
17. **(Concept)** True or false? Give a reason or a counterexample. (a) A market with more assets than states is complete. (b) Risk-neutral probabilities are the market's forecasts of the states. (c) In a complete arbitrage-free market every claim has exactly one arbitrage-free price. (d) In the two-state economy, if some $p \in (0, 1)$ satisfies $S_0 = (pS_T^u + (1 - p)S_T^d)/(1 + r_f T)$, the market is arbitrage-free. (e) If $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$ has a solution with a negative entry, the market has an arbitrage.

### Solutions

> **Solution 3.1**
>
> Bond: $R_B = 257.50 - 250 = 7.50$; $r_B = 7.5/250 = 0.03$; $r_f = 0.03/0.75 = 0.04$, i.e. 4% per year. Check: $250(1 + 0.04 \times 0.75) = 250 \times 1.03 = 257.50$.
>
> (a) Stock: $46/40 - 1 = 0.15$ (up 15%) and $35/40 - 1 = -0.125$ (down 12.5%).
>
> (b) $\rho = 1 + r_f T = 1.03$ and $S_0\rho = 41.2$. Since $35 < 41.2 < 46$, the band of Theorem 3.2 holds: arbitrage-free.
>
> (c) $q^u = (41.2 - 35)/(46 - 35) = 6.2/11 \approx 0.5636$ and $q^d = (46 - 41.2)/11 = 4.8/11 \approx 0.4364$. Check: $(0.5636 \times 46 + 0.4364 \times 35)/1.03 = (25.927 + 15.273)/1.03 = 41.2/1.03 = 40$.

> **Solution 3.2**
>
> Cost: $V_0 = -1.5(100) + 4(80) = -150 + 320 = 170$. Payoffs: up $-1.5(104) + 4(100) = -156 + 400 = 244$; down $-156 + 280 = 124$. Profits: $+74$ and $-46$.
>
> Weights: $w_B = -150/170 \approx -0.8824$ and $w_S = 320/170 \approx 1.8824$; they sum to 1.
>
> Returns directly: $244/170 - 1 \approx 0.4353$ and $124/170 - 1 \approx -0.2706$. By Proposition 3.1: up $-0.8824(0.04) + 1.8824(0.25) = -0.0353 + 0.4706 = 0.4353$; down $-0.0353 + 1.8824(-0.125) = -0.0353 - 0.2353 = -0.2706$. They agree.
>
> The investor borrowed \$150 to hold \$320 of stock with only \$170 of their own money: a stock weight of 188%. That is **leverage**. Each 1% move in the stock moves the portfolio by about 1.88%, minus the interest on the loan, so the gains and losses are larger than the stock's.

> **Solution 3.3**
>
> Liquidity: the trade buys half a share and borrows \$33.65. If prices moved against large orders, a bank replicating many calls would pay more for the shares than $S_0$, so the cost of replication would depend on the size of the trade, and there would be no single price per call.
>
> Divisibility: half a share is not tradable on every exchange, but a bank selling 1,000 calls needs 500 shares, which is fine. Fractions matter mostly for small positions; at scale the argument survives with small rounding errors.
>
> Short selling: the bond leg is a short position (borrowing). If borrowing were impossible, the call could not be replicated, and one could only say that its price is at most the cost of portfolios that dominate it. If borrowing were possible at a higher rate than lending, the "sell the claim, buy the portfolio" and "buy the claim, short the portfolio" arguments would use different rates and produce two different bounds.
>
> Transaction costs: buying at the ask and selling at the bid makes replicating a long claim cost more than replicating a short one. Again one gets a price *interval* instead of a point. In all four cases the logic of replication still works, but a single price becomes a band, wider when the friction is larger.

> **Solution 3.4**
>
> Write $\rho = 1 + r_f T$. The stock pays $s$ for certain, so it is a second bond.
>
> If $S_0\rho > s$: sell one share and buy $S_0/B_0$ bonds. Cost $0$; payoff $S_0\rho - s > 0$ in both states. Arbitrage.
>
> If $S_0\rho < s$: borrow $S_0$ and buy one share. Cost $0$; payoff $s - S_0\rho > 0$ in both states. Arbitrage.
>
> If $S_0\rho = s$: for any $q \in (0, 1)$ put $q^u = q$, $q^d = 1 - q$ and $\alpha = 1/\rho$. The bond gives $\alpha(qB_T + (1 - q)B_T) = B_T/\rho = B_0$ and the stock $\alpha(qs + (1 - q)s) = s/\rho = S_0$. So every such $q$ is a pricing measure, and Theorem 3.5 says there is no arbitrage. (Directly: every portfolio pays the same amount $x$ in both states and costs $x/\rho$, so a nonnegative payoff that is positive somewhere is positive everywhere and costs a positive amount.)
>
> Both columns of $A$ are multiples of $(1, 1)$, so $\operatorname{rank} A = 1$: only claims with $C_T^u = C_T^d$ can be replicated, case (ii) of Section 3.5. The market is incomplete, matching Theorem 3.8: the pricing measure is not unique.

> **Solution 3.5**
>
> Here $\rho = 1.03$ and the put pays $\max(100 - 130, 0) = 0$ if up and $\max(100 - 90, 0) = 10$ if down.
>
> (a) $\pi_S^\ast = (0 - 10)/(130 - 90) = -0.25$. Then $103\pi_B^\ast + (-0.25)(90) = 10$, so $103\pi_B^\ast = 32.5$ and $\pi_B^\ast = 32.5/103 \approx 0.315534$. Check up: $32.5 - 0.25(130) = 32.5 - 32.5 = 0$.
>
> (b) $P_0 = 0.315534(100) - 0.25(100) = 31.5534 - 25 = 6.5534$; exactly $675/103$.
>
> (c) The band holds: $90 < 100 \times 1.03 = 103 < 130$. So the market is arbitrage-free, and by the argument of Section 3.5 any put price other than 6.5534 would create an arbitrage; 6.5534 is the arbitrage-free price. As a check, $q^u = (103 - 90)/40 = 0.325$, $q^d = 0.675$, and $0.675 \times 10/1.03 = 6.5534$.

> **Solution 3.6**
>
> From Section 3.6, $C_0 = \psi^u C_T^u + \psi^d C_T^d$ with $\psi^u = q^u/\rho$ and $\psi^d = q^d/\rho$, where $q^u = (S_0\rho - S_T^d)/(S_T^u - S_T^d)$ and $q^d = (S_T^u - S_0\rho)/(S_T^u - S_T^d)$. This is linear in the payoffs, and both coefficients are positive exactly when $S_T^d < S_0\rho < S_T^u$, the band.
>
> The Arrow–Debreu security for $u$ has payoff $(C_T^d, C_T^u) = (0, 1)$, so its price is $\psi^u$; the one for $d$ costs $\psi^d$. So the coefficients are the state prices.
>
> For Exercise 5's market: $\psi^u = 0.325/1.03 \approx 0.315534$ and $\psi^d = 0.675/1.03 \approx 0.655340$. Their sum is $1/1.03 \approx 0.970874 = 100/103 = B_0/B_T$, the price of a sure dollar, as it must be since the two Arrow–Debreu securities together pay \$1 in every state.

> **Solution 3.7**
>
> The call pays $130 - 100 = 30$ if up and $0$ if down.
>
> Replication: $\pi_S = 30/40 = 0.75$; $\pi_B = (0 \cdot 130 - 30 \cdot 90)/(103 \cdot 40) = -2700/4120 \approx -0.655340$. Cost: $-65.5340 + 75 = 9.4660$.
>
> Risk-neutral: $C_0 = 0.325 \times 30/1.03 = 9.75/1.03 \approx 9.4660$. Same.
>
> Parity: $C_0 - P_0 = 9.4660 - 6.5534 = 2.9126$, and $S_0 - K/\rho = 100 - 100/1.03 = 100 - 97.0874 = 2.9126$. Verified.

> **Solution 3.8**
>
> (a) The call costs $C_0 = 165/26 \approx 6.3462$ and pays 15 or 0.
>
> Analyst P ($p = 0.8$): stock $E[S_T] = 80 + 14 = 94$, return $17.5\%$; call $E[C_T] = 12$, return $12/6.3462 - 1 \approx 89.09\%$.
>
> Analyst R ($p = 0.3$): stock $E[S_T] = 30 + 49 = 79$, return $-1.25\%$; call $E[C_T] = 4.5$, return $4.5/6.3462 - 1 \approx -29.09\%$.
>
> Under $Q$ ($q^u = 0.44$): stock $83.2/80 - 1 = 4\%$; call $6.6/6.3462 - 1 = 4\%$. Both earn the risk-free return, as they must under $Q$.
>
> (b) For a general $p$, the stock's expected gross return is $(70 + 30p)/80$; at $p = q^u = 0.44$ it is $1.04$, so its excess return is $(70 + 30p)/80 - 1.04 = \tfrac{30}{80}(p - 0.44) = 0.375(p - 0.44)$. The call's expected gross return is $15p/C_0 = 15p \cdot 1.04/(0.44 \times 15) = 1.04\,p/0.44$, so its excess return is $1.04(p - 0.44)/0.44 \approx 2.3636(p - 0.44)$. The ratio is $2.3636/0.375 \approx 6.3030$ for every $p \neq 0.44$. And $\pi_S S_0/C_0 = 0.5 \times 80/6.3462 = 40/6.3462 \approx 6.3030$. The call behaves like a position in the stock levered 6.3 times, which is exactly what its replicating portfolio is: \$40 of stock bought with \$6.35 of one's own money.
>
> (c) The price depends only on the cost of the replicating portfolio. Different values of $p$ change both the stock's and the call's expected returns, in a fixed proportion, but not today's prices. Beliefs about $p$ act on $S_0$ through the market; given $S_0$, they have no further influence.

> **Solution 3.9**
>
> Here $A = \begin{bmatrix} 1 & 3 & 0\\ 1 & 2 & 1\\ 1 & 1 & 4\end{bmatrix}$ (columns: bond, stock, asset 3) and $A_0 = \begin{bmatrix} 0.95 & 1.9 & 1.2\end{bmatrix}$.
>
> (a) $\det A = 1(2 \cdot 4 - 1 \cdot 1) - 3(1 \cdot 4 - 1 \cdot 1) + 0 = 7 - 9 = -2 \neq 0$, so $\operatorname{rank} A = 3$: complete.
>
> (b) $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$: $\psi_1 + \psi_2 + \psi_3 = 0.95$, $3\psi_1 + 2\psi_2 + \psi_3 = 1.9$, $\psi_2 + 4\psi_3 = 1.2$. Subtracting the first from the second: $2\psi_1 + \psi_2 = 0.95$. Put $\psi_3 = t$: $\psi_2 = 1.2 - 4t$, $\psi_1 = (0.95 - 1.2 + 4t)/2 = 2t - 0.125$. The first equation: $(2t - 0.125) + (1.2 - 4t) + t = 0.95$, so $1.075 - t = 0.95$ and $t = 0.125$. So $\vec{\psi} = (0.125, 0.7, 0.125)$, all positive: no arbitrage. $\alpha = 0.95$ (the bond's price, since the bond pays 1), and $\vec{q} = \vec{\psi}/0.95 \approx (0.1316, 0.7368, 0.1316)$.
>
> (c) Solve $\pi_B + 3\pi_S = 2$, $\pi_B + 2\pi_S + \pi_3 = 0$, $\pi_B + \pi_S + 4\pi_3 = 1$. From the first, $\pi_B = 2 - 3\pi_S$; the second becomes $2 - \pi_S + \pi_3 = 0$, so $\pi_3 = \pi_S - 2$; the third becomes $2 - 2\pi_S + 4\pi_S - 8 = 1$, so $\pi_S = 3.5$, $\pi_B = -8.5$, $\pi_3 = 1.5$. Cost: $-8.5(0.95) + 3.5(1.9) + 1.5(1.2) = -8.075 + 6.65 + 1.8 = 0.375$. And $\vec{\psi}\cdot(2, 0, 1) = 0.25 + 0 + 0.125 = 0.375$. They agree.

> **Solution 3.10**
>
> (a) $(4, 3, 2) = (1, 1, 1) + (3, 2, 1)$: the new column is bond plus stock. Adding a column that is a combination of existing ones does not change the rank, which stays 3. The portfolio $\vec{x} = (1, 1, 0, -1)$ (one bond, one share, short one unit of asset 4) has payoff $\vec{0}$.
>
> (b) By the law of one price $\vec{x}$ must cost 0: $0.95 + 1.9 - P_0^4 = 0$, so $P_0^4 = 2.85$. Equivalently $\vec{\psi}\cdot(4, 3, 2) = 0.5 + 2.1 + 0.25 = 2.85$.
>
> (c) At 2.80, asset 4 is cheap. Buy it and sell its ingredients: $\vec{\pi} = (-1, -1, 0, 1)$ costs $-0.95 - 1.9 + 2.80 = -0.05$ and pays $\vec{0}$. That is an arbitrage in the wide sense only. Follow Lemma 3.4 and spend the \$0.05 on bonds: add $0.05/0.95 \approx 0.052632$ bonds. The portfolio $(-1 + 0.052632,\ -1,\ 0,\ 1) = (-0.947368, -1, 0, 1)$ costs $0$ and pays $0.052632$ in every state: an arbitrage in the sense of the notes.

> **Solution 3.11**
>
> (a) The equations are $\psi_1 + \psi_2 + \psi_3 = 1$, $14\psi_1 + 10\psi_2 + 8\psi_3 = 10$, $4\psi_1 = 2$. So $\psi_1 = 0.5$, $\psi_2 + \psi_3 = 0.5$, and $10\psi_2 + 8(0.5 - \psi_2) = 10 - 7 = 3$, giving $2\psi_2 = -1$: $\psi_2 = -0.5$, $\psi_3 = 1$. The matrix $A = \begin{bmatrix} 1 & 14 & 4\\ 1 & 10 & 0\\ 1 & 8 & 0\end{bmatrix}$ has $\det A = 4(1 \cdot 8 - 10 \cdot 1) = -8 \neq 0$, so this is the only solution. It has a negative entry: there is an arbitrage.
>
> (b) Replicate $E^{(2)}$: $\pi_B + 14\pi_S + 4\pi_O = 0$, $\pi_B + 10\pi_S = 1$, $\pi_B + 8\pi_S = 0$. The last two give $2\pi_S = 1$, $\pi_S = 0.5$, $\pi_B = -4$; then $-4 + 7 + 4\pi_O = 0$, $\pi_O = -0.75$. Cost: $-4 + 0.5(10) - 0.75(2) = -4 + 5 - 1.5 = -0.5 = \psi_2$. You receive \$0.50 today and \$1 in state 2. (The option is overpriced, and the portfolio sells it.)
>
> (c) With option price $c$: $\psi_1 = c/4$, $\psi_2 + \psi_3 = 1 - c/4$, and $3.5c + 10\psi_2 + 8(1 - c/4 - \psi_2) = 10$, so $1.5c + 2\psi_2 = 2$: $\psi_2 = 1 - 0.75c$ and $\psi_3 = 0.5c$. All positive iff $0 < c < 4/3$. At $c = 2$, $\psi_2 = -0.5$, as found.

> **Solution 3.12**
>
> Take a positive $\vec{\psi}$ with $A_0 = \vec{\psi}^{\mathsf{T}}A$ (Theorem 3.5).
>
> (a) $V_0(\vec{\pi}) - V_0(\vec{\pi}') = \vec{\psi}\cdot(\vec{V}_T(\vec{\pi}) - \vec{V}_T(\vec{\pi}'))$. The difference vector is $\ge 0$ with a positive entry, and $\vec{\psi} > 0$, so the dot product is positive.
>
> (b) Apply (a) to the claim (or its replicating portfolio) and the empty portfolio $\vec{0}$; for a non-replicable claim traded in the market, apply Theorem 3.5 to the enlarged market, where its price is $\vec{\psi}\cdot\vec{C}_T > 0$.
>
> (c) The stock pays $S_T$ and the call $\max(S_T - K, 0)$. In each state, $S_T - \max(S_T - K, 0) = \min(S_T, K) > 0$ when $S_T > 0$ and $K > 0$. So the stock's payoff is strictly greater in every state and by (a) $S_0 > C_0$. For $K = 85$: $80 > 6.35$.

> **Solution 3.13**
>
> (a) Both satisfy $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$, so $A^{\mathsf{T}}(\lambda\vec{\psi} + (1 - \lambda)\vec{\psi}') = \lambda A_0^{\mathsf{T}} + (1 - \lambda)A_0^{\mathsf{T}} = A_0^{\mathsf{T}}$. Each entry $\lambda\psi_i + (1 - \lambda)\psi_i'$ is a weighted average of two positive numbers with nonnegative weights summing to 1, so it is positive.
>
> (b) $A^{\mathsf{T}}(\vec{\psi} - \vec{\psi}') = A_0^{\mathsf{T}} - A_0^{\mathsf{T}} = \vec{0}$, so $\vec{z} = \vec{\psi} - \vec{\psi}' \in N(A^{\mathsf{T}})$. If $C$ is replicable, $\vec{C}_T = A\vec{\pi}$, and $\vec{z}\cdot\vec{C}_T = \vec{z}^{\mathsf{T}}A\vec{\pi} = (A^{\mathsf{T}}\vec{z})^{\mathsf{T}}\vec{\pi} = 0$. So $\vec{\psi}\cdot\vec{C}_T = \vec{\psi}'\cdot\vec{C}_T$. The middle step is worth remembering on its own: it shows that every vector of $N(A^{\mathsf{T}})$ (often called the *left null space* of $A$) is perpendicular to every vector of the column space $C(A)$.

> **Solution 3.14**
>
> Use the family $q_1 = t$, $q_2 = 1 - \tfrac{11}{6}t$, $q_3 = \tfrac56 t$, $0 < t < 6/11$, and $\alpha = 1/1.05$.
>
> (a) Price $\alpha q_1 = t/1.05$, ranging over $(0,\ (6/11)/1.05) = (0,\ 40/77) \approx (0, 0.5195)$.
>
> (b) Price $\alpha(q_1 + q_2) = \alpha(1 - \tfrac56 t)$, which decreases in $t$ from $\alpha = 20/21 \approx 0.9524$ (at $t \to 0$) to $\alpha(1 - \tfrac{5}{11}) = \tfrac{6}{11}\alpha = 40/77 \approx 0.5195$ (at $t \to 6/11$). Interval $(40/77,\ 20/21)$.
>
> (c) The upper end of (a) and the lower end of (b) come from the same limiting measure $t = 6/11$, where $q_2 = 0$ and all the weight sits on states 1 and 3. The two claims differ only in state 2 (claim (b) pays \$1 there, claim (a) nothing), so a measure that ignores state 2 gives them the same price, $40/77$. Neither endpoint is attained, because $t = 6/11$ is not a pricing measure (it gives state 2 probability zero).

> **Solution 3.15**
>
> (a) Buy one share and borrow $S_0$ (sell $S_0/B_0$ bonds). Cost $0$. Payoff $S_T - S_0\rho$ with $\rho = 1 + r_f T$. This replicates the forward with $F = S_0\rho$, at zero cost, using only the stock and the bond, so the argument does not depend on the number of states or on completeness. If the forward price were $F \neq S_0\rho$, a forward plus this portfolio's opposite would pay $S_0\rho - F$ for certain at zero cost: an arbitrage of one sign or the other. Under any pricing measure, $0 = \alpha E_Q[S_T - F] = S_0 - F/\rho$, the same answer.
>
> (b) Running market: $F = 80 \times 1.04 = 83.2$. Three-state market: $F = 20 \times 1.05 = 21$.
>
> (c) The forward's payoff in the running market is $(70 - 83.2,\ 100 - 83.2) = (-13.2, 16.8)$, exactly the direction $\vec{z}$ of the zero-cost line of Section 3.6. A long forward is the zero-cost portfolio $(-0.8, 1)$.

> **Solution 3.16**
>
> (a) Final values $250 \times (1.80, 1.10, 0.70, 1.20) = (450, 275, 175, 300)$, total \$1,200 (the average factor is $4.8/4 = 1.2$). Final weights $450/1200 = 0.375$, $275/1200 \approx 0.2292$, $175/1200 \approx 0.1458$, $300/1200 = 0.25$.
>
> (b) Buy and hold: stock 1 grows to $250 \times 1.5^2 = 562.5$, the others stay at 250 each: total \$1,312.50. Rebalanced: after period 1 the value is $1000 \times (1.5 + 1 + 1 + 1)/4 = 1125$, split as 281.25 each; period 2 multiplies by $1.125$ again: $1125 \times 1.125 = \$1,265.625$. Buy and hold wins by \$46.875, because rebalancing sold the winner before its second rise.

> **Solution 3.17**
>
> (a) False. Completeness needs rank $m$, not $n > m$. Example: three states, a bond and three other assets that are all multiples of the bond: rank 1.
>
> (b) False. They are weights that reproduce today's prices. They absorb attitudes to risk as well as beliefs; Solution 3.8 shows two very different forecasts consistent with the same $q^u = 0.44$.
>
> (c) True: every claim is replicable (completeness) and Corollary 3.7 gives it the single price $\vec{\psi}\cdot\vec{C}_T$ (here $\vec{\psi}$ is unique too, by Theorem 3.8).
>
> (d) True. Then $q^u = p$, $q^d = 1 - p$ is a pricing measure with $\alpha = 1/(1 + r_f T)$ (the bond's equation holds automatically), and Theorem 3.5 applies. Equivalently, $S_0\rho$ is then a weighted average of $S_T^d$ and $S_T^u$ with positive weights, so it lies strictly between them.
>
> (e) False in general. In an incomplete market the system has many solutions, and a negative one says nothing if a positive one exists. In Worked example 3.8, $t = 0.6$ gives the solution $q = (0.6, -0.1, 0.5)$ of the bond and stock equations, yet the market is arbitrage-free. The statement is true when the market is complete, because then the solution is unique.

## 3.12 Summary

A one-period market is two matrices. The row $A_0$ lists today's prices of $n$ assets, and the $m$ by $n$ matrix $A$ lists their prices in each of $m$ possible states at the end of the period. A portfolio is a vector $\vec{\pi}$ of units; it costs $A_0\vec{\pi}$ and pays $A\vec{\pi}$. A contingent claim is a payoff vector $\vec{C}_T$, and replicating it means solving $A\vec{\pi} = \vec{C}_T$. Whether you can do that is a column-space question, and whether the answer is unique is a null-space question.

An arbitrage is a portfolio that never loses and sometimes wins at no cost. The Fundamental Theorem says that a market has none exactly when there are positive state prices $\vec{\psi}$ with $A_0 = \vec{\psi}^{\mathsf{T}}A$, equivalently a pricing measure $Q$ with all probabilities positive and a discount factor $\alpha$ making every price a discounted expectation. With a bond, $\alpha = 1/(1 + r_f T)$, and under $Q$ every asset earns the risk-free return. Then every replicable claim has a single price, $\alpha E_Q[C_T]$, whatever the real-world probabilities are. The pricing measure is unique exactly when the market is also complete. In an incomplete market a non-replicable claim has a whole interval of arbitrage-free prices.

- Two-state economy: no arbitrage iff $S_T^d < S_0(1 + r_f T) < S_T^u$; then $q^u = (S_0(1 + r_f T) - S_T^d)/(S_T^u - S_T^d)$ and $C_0 = (q^u C_T^u + q^d C_T^d)/(1 + r_f T)$.
- Replication: $\pi_S = (C_T^u - C_T^d)/(S_T^u - S_T^d)$, and the bond position fixes the level; the claim's price is the portfolio's cost.
- Replication theorem: replicable iff $\vec{C}_T \in C(A)$; complete iff $\operatorname{rank} A = m$; unique portfolio iff $\operatorname{rank} A = n$.
- FTAP Part 1: no arbitrage iff $A^{\mathsf{T}}\vec{\psi} = A_0^{\mathsf{T}}$ has a strictly positive solution; $q_i = \psi_i/\sum\psi_k$, $\alpha = \sum\psi_k$.
- FTAP Part 2: complete and arbitrage-free iff the pricing measure is unique.
- In a complete market, a solution with some $\psi_i \le 0$ means the Arrow–Debreu security for state $i$ costs $\psi_i \le 0$: an explicit arbitrage.
- Weights are value shares; a portfolio's return is the weighted average of asset returns; buy-and-hold weights drift towards winners, and rebalancing resets them.

The probability device $Q$ introduced here returns in every pricing chapter that follows, and in Chapter 18 it becomes the risk-neutral valuation behind the Black-Scholes formula.

## Sources

- MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, [course site](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).
- Peter J. Kempthorne, "One-Period Financial Models", 18.642 Lecture 02_2 notes: Sections 1.1 to 1.3 (prices, returns, portfolios, contingent claims, replication, Exercises 1 to 3), Section 2 (general model, portfolios, contingent claims, the replication theorem, arbitrage, pricing measures, both parts of the Fundamental Theorem, completeness, Arrow–Debreu securities) and Section 3 (ggplot2 visualisation of two-asset portfolios, constrained portfolios and shorting). Exercises 4, 5 and 6 of this chapter are adapted from the notes' Exercises 1, 2 and 3.
- 18.642 Lecture 2 video transcript (Peter Kempthorne): portfolio vectors and profit and loss, short selling, zero-cost and arbitrage portfolios, statistical arbitrage, the single-period market model on the board, completeness and pricing measures.
- 18.642 Lecture 02_1 slides "Linear algebra": the single-period market model slide (space of cost and payoff tuples, market completeness, pricing measure on scenarios).
- 18.642 Lecture 02_3, "Instructions for Running Equal Weighted Portfolios.Rmd" (the S&P 500 data collection and equal-weighted portfolio programs).
- 18.642 Lecture 4 video transcript (Peter Kempthorne): discussion of the equal-weighted portfolio output and rebalancing.
- 18.642 Lecture 01_2 slides, "Using R/RStudio to Analyze Financial Time Series" (RStudio Cloud, R Markdown, tidyquant).
- Claudio Albanese and Giuseppe Campolieti, *Advanced Derivatives Pricing and Risk Management*, Elsevier Academic Press, 2006, Section 1.1 (the reference the notes give for the proof of the Fundamental Theorem; not consulted for this chapter, whose proof is the author's).
- Supplementary, author-written: Lemma 3.4, the proof of Lemma 3.6 and of the Fundamental Theorem, Proposition 3.9 and the super- and sub-replication discussion, put-call parity, the R sketches, the survivorship-bias warning, and all numerical examples except the notes' own market in Exercises 5 to 7.
