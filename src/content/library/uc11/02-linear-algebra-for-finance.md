## 2.1 A portfolio is a list of numbers

At the close of a trading day the S&P 500 index has 500 member stocks, and each one has a closing price. A fund that holds some of those stocks has a number of shares of each, plus some cash. Tomorrow every price moves. How much is the fund worth tonight, how much will it gain or lose tomorrow, and how can it trade without adding or withdrawing money? With two stocks you can answer by hand. With 500 stocks, many trading days and thousands of possible tomorrows, you need a language in which "all the prices", "all the holdings" and "all the scenarios" are single objects that can be added, multiplied and solved for. That language is linear algebra.

Peter Kempthorne opens the first mathematics lecture of 18.642 (Lecture 2) with exactly this example, and the rest of his linear algebra notes follow one thread: vectors describe prices and holdings, matrices describe how many assets pay off across many scenarios or how a system moves from one day to the next, and eigenvalues and eigenvectors describe what happens when the same matrix is applied again and again. Problem Set 1 then asks two classic questions in that language: where do the Fibonacci numbers come from, and where does a Markov chain of buy and sell orders settle down? This chapter builds the tools in the course's order and then works both problems completely.

Here is the first object. A **vector** in $\mathbb{R}^m$ is an ordered list of $m$ real numbers, written as a column:

$$
\mathbf{v} = \begin{bmatrix} v_1\\ v_2\\ \vdots\\ v_m \end{bmatrix} = (v_1, v_2, \ldots, v_m).
$$

The symbol $\mathbb{R}$ means the real numbers and $\mathbb{R}^m$ means all lists of $m$ of them. We print vectors in bold; the course slides put an arrow over the letter, $\vec v$, and the two notations mean the same thing. To save space we often write a column vector on one line in round brackets, as on the right. The numbers $v_j$ are the **components** (or entries) of $\mathbf{v}$. Two vectors get special names: the **zero vector** $\mathbf{0} = (0, \ldots, 0)$ and the **ones vector** $\mathbf{1} = (1, \ldots, 1)$.

A vector can be pictured in two ways, and the lecture uses both. It can be a *point* in $m$-dimensional space, or it can be an *arrow* (a directed segment) from the origin to that point. For $m = 2$ the point $(v_1, v_2)$ sits $v_1$ units to the right and $v_2$ units up. For $m = 500$ we cannot draw it, but every rule we prove with pictures in two dimensions is proved with algebra that does not care about $m$.

The financial examples from the lecture:

- The closing prices of all S&P 500 stocks on day $t$ form a vector $\mathbf{p}(t) = (p_1(t), \ldots, p_{500}(t))$. Prices are positive, so $\mathbf{p}(t)$ lies in $\mathbb{R}^{500}_{+}$, the vectors with positive entries.
- The numbers of shares a portfolio holds at the start of day $t$ form a vector $\mathbf{q}(t) = (q_1(t), \ldots, q_{500}(t))$.
- Cash is included as an extra asset, number 0, whose "price" is always one dollar: $p_0(t) = 1$, and $q_0(t)$ is the number of dollars held. With cash, prices and holdings are vectors in $\mathbb{R}^{501}$, indexed from 0 to 500.

The value of the portfolio at the end of day $t$ is shares times price, added over every asset:

$$
V_t = \sum_{j=0}^{500} q_j(t)\, p_j(t) = q_0(t)\cdot 1 + q_1(t)p_1(t) + \cdots + q_{500}(t)p_{500}(t).
$$

The symbol $\sum_{j=0}^{500}$ means "add the following expression for $j = 0, 1, \ldots, 500$". Section 2.2 will recognise this sum as the *dot product* of the holdings vector and the price vector.

### Rebalancing without adding money

At the end of day $t$ the manager may trade. Suppose she changes the holding of asset $j$ by $\Delta_j(t)$ shares (positive means buy, negative means sell). The new holdings, kept through day $t + 1$, are

$$
q_j(t + 1) = q_j(t) + \Delta_j(t), \qquad j = 0, 1, \ldots, 500.
$$

If no money is paid into or out of the account, the purchases must be paid for exactly by the sales (cash is one of the assets, so buying stock with cash is a trade with $\Delta_0 < 0$). Every trade happens at tonight's prices $p_j(t)$, so the condition is

$$
\sum_{j=0}^{500} \Delta_j(t)\, p_j(t) = 0 .
$$

The lecture calls this rebalancing "with no net contribution/distribution"; later chapters will call such trading *self-financing*. Its consequence is that tonight's value can be computed with either the old or the new holdings:

$$
\sum_{j} q_j(t+1)p_j(t) = \sum_j q_j(t)p_j(t) + \sum_j \Delta_j(t)p_j(t) = V_t + 0 = V_t .
$$

### Profit and loss

The **portfolio net gain**, or **PnL** (the lecturer remarks that the trading-desk abbreviation really stands for "profit and loss"), on day $t + 1$ is the change in value. The holdings during day $t+1$ are $\mathbf{q}(t+1)$, so

$$
\mathrm{PnL}(t + 1) = V_{t+1} - V_t = \sum_j q_j(t+1)p_j(t+1) - \sum_j q_j(t+1)p_j(t) = \sum_{j} q_j(t + 1)\,\big[p_j(t + 1) - p_j(t)\big].
$$

The middle step used the rebalancing identity above to replace $V_t$ by the value of the *new* holdings at tonight's prices. The result is easy to say in words: the day's gain is the shares you hold through the day times the price change of each share, summed.

> **Worked example 2.1: valuing, rebalancing and marking a small portfolio**
>
> Take cash and three stocks A, B, C. Tonight's prices (asset 0 is cash) are $\mathbf{p}(t) = (1, 50, 20, 100)$ and the holdings are $\mathbf{q}(t) = (200, 10, 30, 5)$: 200 dollars, 10 shares of A, 30 of B, 5 of C.
>
> Value tonight: $V_t = 200\cdot 1 + 10\cdot 50 + 30\cdot 20 + 5\cdot 100 = 200 + 500 + 600 + 500 = 1800$ dollars.
>
> Rebalance: sell 4 shares of C ($\Delta_3 = -4$) and buy 20 shares of B ($\Delta_2 = 20$), leaving A and cash alone. Check that this is self-financing: $\sum_j \Delta_j p_j = 0\cdot 1 + 0\cdot 50 + 20\cdot 20 + (-4)\cdot 100 = 400 - 400 = 0$. The new holdings are $\mathbf{q}(t+1) = (200, 10, 50, 1)$, worth $200 + 500 + 1000 + 100 = 1800$ at tonight's prices, as the identity promised.
>
> Tomorrow's prices are $\mathbf{p}(t+1) = (1, 52, 19, 104)$, so the price changes are $(0, 2, -1, 4)$. The PnL is $200\cdot 0 + 10\cdot 2 + 50\cdot(-1) + 1\cdot 4 = 20 - 50 + 4 = -26$ dollars.
>
> Sanity check by direct revaluation: $V_{t+1} = 200 + 10\cdot 52 + 50\cdot 19 + 1\cdot 104 = 200 + 520 + 950 + 104 = 1774 = 1800 - 26$.

A timing point the lecturer stresses: although $\mathbf{q}(t+1)$ is labelled by day $t + 1$, it is chosen at the end of day $t$, using only what is known then. A backtest that lets the holdings for day $t+1$ depend on day $t+1$ prices is cheating, because no real manager can see tomorrow's prices tonight.

## 2.2 Vector algebra: values, profits and long/short portfolios

Three operations do almost all the work.

**Scalar multiplication.** A *scalar* is a single real number. For a scalar $c$ and a vector $\mathbf{v} \in \mathbb{R}^m$, the vector $c\mathbf{v}$ multiplies every component by $c$: $c\mathbf{v} = (cv_1, \ldots, cv_m)$. Doubling every holding is $2\mathbf{q}$.

**Addition.** For two vectors of the same length, add component by component: $\mathbf{v} + \mathbf{w} = (v_1 + w_1, \ldots, v_m + w_m)$. Merging two accounts adds their holdings vectors. Vectors of different lengths cannot be added.

**The dot product (inner product).** For $\mathbf{v}, \mathbf{w} \in \mathbb{R}^m$,

$$
\mathbf{v}\cdot\mathbf{w} = v_1w_1 + v_2w_2 + \cdots + v_mw_m = \sum_{j=1}^{m} v_jw_j .
$$

The result is a scalar, not a vector. The course also writes it $\langle\langle \mathbf{v}, \mathbf{w}\rangle\rangle$. Three properties follow directly from the definition, because each holds for ordinary numbers in every component: the dot product is symmetric, $\mathbf{v}\cdot\mathbf{w} = \mathbf{w}\cdot\mathbf{v}$; it distributes over addition, $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w}) = \mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w}$; and scalars pull out, $(c\mathbf{v})\cdot\mathbf{w} = c(\mathbf{v}\cdot\mathbf{w})$.

With the dot product, the value of a portfolio is simply $V_t = \mathbf{q}(t)\cdot\mathbf{p}(t)$, the self-financing condition is $\boldsymbol{\Delta}(t)\cdot\mathbf{p}(t) = 0$, and the PnL is $\mathbf{q}(t + 1)\cdot[\mathbf{p}(t + 1) - \mathbf{p}(t)]$. One line each, whatever the number of assets.

### Beginning-of-day and end-of-day values

The lecture's notation labels values by when they are measured. Let $\mathbf{q}_t$ be the holdings during day $t$ (chosen at the end of day $t - 1$) and $\mathbf{p}_t$ the closing prices of day $t$. Then

$$
V^{BOD}(\mathbf{q}_t, t) = \mathbf{q}_t\cdot\mathbf{p}_{t-1}, \qquad V^{EOD}(\mathbf{q}_t, t) = \mathbf{q}_t\cdot\mathbf{p}_t, \qquad \mathrm{PnL}(\mathbf{q}_t, t) = V^{EOD} - V^{BOD} = \mathbf{q}_t\cdot[\mathbf{p}_t - \mathbf{p}_{t-1}] .
$$

BOD and EOD mean beginning and end of day; the beginning-of-day value uses last night's closing prices, because that is what the holdings cost.

### Long/short portfolios and zero cost

Nothing forces the entries of a holdings vector to be positive. A negative entry is a **short position**: you have sold shares you did not own. The class discussion in Lecture 2 explains the mechanics. A broker with a margin account locates shares to borrow; you sell them now and buy them back later to return them. The sale credits your account with cash, which can fund long positions worth more than your own capital.

Given two portfolios $\mathbf{q}_t$ and $\mathbf{w}_t$, their difference $\mathbf{d}_t = \mathbf{q}_t - \mathbf{w}_t$ is itself a portfolio: long the assets where $\mathbf{q}$ holds more, short where $\mathbf{w}$ holds more. Because the dot product distributes over subtraction,

$$
\mathrm{PnL}(\mathbf{d}_t, t) = \mathbf{d}_t\cdot\mathbf{p}_t - \mathbf{d}_t\cdot\mathbf{p}_{t-1} = (\mathbf{q}_t - \mathbf{w}_t)\cdot(\mathbf{p}_t - \mathbf{p}_{t-1}) = \mathrm{PnL}(\mathbf{q}_t, t) - \mathrm{PnL}(\mathbf{w}_t, t) .
$$

This is linearity at work: the profit of a difference is the difference of profits.

A **zero-cost portfolio** is a nonzero $\mathbf{d}_t$ whose beginning-of-day value is zero, $\mathbf{d}_t\cdot\mathbf{p}_{t-1} = 0$: the long positions are paid for exactly by the short ones. Geometrically (Section 2.3) the zero-cost portfolios are the vectors *perpendicular* to the price vector. A **zero-cost arbitrage portfolio** $\mathbf{d}^\ast_t$ would cost nothing and earn a positive profit, $\mathrm{PnL}(\mathbf{d}^\ast_t, t) > 0$.

> **Warning: tomorrow's prices are random**
>
> At the moment the portfolio is chosen (end of day $t - 1$), the prices $\mathbf{p}_t$ are not yet known; they are random. So the PnL of any zero-cost portfolio is random too, and "positive PnL" is not something you can check in advance. The lecture makes the point and notes the practical compromise: *statistical arbitrage* strategies choose zero-cost portfolios whose random PnL tends to be positive, without any guarantee. Chapter 3 defines arbitrage properly, scenario by scenario, and shows that in a model with no arbitrage no such free lunch exists.

> **Worked example 2.2: a zero-cost pair trade in three possible tomorrows**
>
> Use the prices of Worked example 2.1 as last night's closes, $\mathbf{p}_{t-1} = (1, 50, 20, 100)$. Go long 40 shares of A (cost $40\cdot 50 = 2000$) and short 20 shares of C (proceeds $20\cdot 100 = 2000$): $\mathbf{d}_t = (0, 40, 0, -20)$. The cost is $\mathbf{d}_t\cdot\mathbf{p}_{t-1} = 0 + 2000 + 0 - 2000 = 0$, so the portfolio is zero-cost.
>
> Now consider three possible closes for day $t$:
>
> - Scenario 1, $\mathbf{p}_t = (1, 52, 19, 104)$: the change is $(0, 2, -1, 4)$ and the PnL is $40\cdot 2 - 20\cdot 4 = 80 - 80 = 0$.
> - Scenario 2, $\mathbf{p}_t = (1, 51, 20, 99)$: change $(0, 1, 0, -1)$, PnL $= 40 + 20 = 60$.
> - Scenario 3, $\mathbf{p}_t = (1, 49, 21, 103)$: change $(0, -1, 1, 3)$, PnL $= -40 - 60 = -100$.
>
> The same zero-cost vector earns 0, 60 or loses 100 depending on what happens. It is not an arbitrage: it can lose money.

## 2.3 Length, angle and orthogonality

The dot product also measures geometry. The **norm** (length) of $\mathbf{v}$ is

$$
\|\mathbf{v}\| = \sqrt{\mathbf{v}\cdot\mathbf{v}} = \sqrt{v_1^2 + v_2^2 + \cdots + v_m^2}.
$$

In two dimensions this is Pythagoras' theorem for the arrow from $(0, 0)$ to $(v_1, v_2)$. A vector of norm 1 is a **unit vector**; dividing any nonzero vector by its norm, $\mathbf{v}/\|\mathbf{v}\|$, gives the unit vector in the same direction.

The course states the geometric meaning of the dot product:

$$
\mathbf{v}\cdot\mathbf{w} = \|\mathbf{v}\|\,\|\mathbf{w}\|\cos\theta,
$$

where $\theta$ is the angle between the two arrows. Here is why. Put the arrows $\mathbf{v}$ and $\mathbf{w}$ tail to tail; the third side of the triangle they form is $\mathbf{v} - \mathbf{w}$. Expanding with the rules of Section 2.2,

$$
\|\mathbf{v} - \mathbf{w}\|^2 = (\mathbf{v} - \mathbf{w})\cdot(\mathbf{v} - \mathbf{w}) = \mathbf{v}\cdot\mathbf{v} - 2\,\mathbf{v}\cdot\mathbf{w} + \mathbf{w}\cdot\mathbf{w} = \|\mathbf{v}\|^2 + \|\mathbf{w}\|^2 - 2\,\mathbf{v}\cdot\mathbf{w}.
$$

The law of cosines from school geometry says the same side satisfies $\|\mathbf{v} - \mathbf{w}\|^2 = \|\mathbf{v}\|^2 + \|\mathbf{w}\|^2 - 2\|\mathbf{v}\|\|\mathbf{w}\|\cos\theta$. Comparing the two lines gives the formula. In dimensions above 3 we have no pictures, so we turn the formula around and *define* the angle by $\cos\theta = \mathbf{v}\cdot\mathbf{w}/(\|\mathbf{v}\|\|\mathbf{w}\|)$. (This needs $\mathbf{v}$ and $\mathbf{w}$ nonzero.) That this is always between $-1$ and 1 is the **Cauchy–Schwarz inequality** $|\mathbf{v}\cdot\mathbf{w}| \le \|\mathbf{v}\|\|\mathbf{w}\|$. (Proof: if $\mathbf{w} = \mathbf{0}$ both sides are 0. Otherwise, for every real $s$, $0 \le \|\mathbf{v} - s\mathbf{w}\|^2 = \|\mathbf{v}\|^2 - 2s\,\mathbf{v}\cdot\mathbf{w} + s^2\|\mathbf{w}\|^2$; a quadratic in $s$ that is never negative has discriminant $\le 0$, which is $4(\mathbf{v}\cdot\mathbf{w})^2 - 4\|\mathbf{v}\|^2\|\mathbf{w}\|^2 \le 0$.)

The lecturer adds a picture: $\|\mathbf{v}\|\cos\theta$ is the length of the shadow of $\mathbf{v}$ on the line through $\mathbf{w}$, the point on that line closest to $\mathbf{v}$. That projection idea returns in the least-squares regression of Chapter 6.

Two vectors are **orthogonal** (perpendicular) when $\mathbf{v}\cdot\mathbf{w} = 0$, that is, $\cos\theta = 0$. In finance language, a zero-cost portfolio is a holdings vector orthogonal to the price vector.

> **Worked example 2.3: the angle between two return series is their correlation**
>
> Over four days, stock A has daily returns (in percent) $2, -1, 3, -4$ and stock B has $1, 0, 2, -3$. Both lists add up to zero, so they are already deviations from their average. Write $\mathbf{a} = (2, -1, 3, -4)$ and $\mathbf{b} = (1, 0, 2, -3)$.
>
> Dot product: $\mathbf{a}\cdot\mathbf{b} = 2 + 0 + 6 + 12 = 20$. Norms: $\|\mathbf{a}\| = \sqrt{4 + 1 + 9 + 16} = \sqrt{30}$ and $\|\mathbf{b}\| = \sqrt{1 + 0 + 4 + 9} = \sqrt{14}$.
>
> So $\cos\theta = 20/\sqrt{420} \approx 0.9759$, and $\theta \approx 12.6$ degrees: the two arrows point in nearly the same direction.
>
> For demeaned data, $\cos\theta$ is exactly the sample correlation coefficient, because the correlation is defined as the sum of products of deviations divided by the square roots of the sums of squared deviations, which is this ratio. Highly correlated returns are nearly parallel vectors; uncorrelated returns are orthogonal vectors.

## 2.4 Linear independence, vector spaces and bases

A **linear combination** of vectors $\mathbf{v}_1, \ldots, \mathbf{v}_p$ is any vector of the form $c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p$ with scalars $c_j$. Every portfolio payoff is a linear combination of the payoffs of the assets in it, with the holdings as coefficients, so this is the central operation of the chapter.

The question "can every vector be built from these?" leads to three definitions from the course.

**Linear independence.** Vectors $\mathbf{v}_1, \ldots, \mathbf{v}_p$ are *linearly independent* if the only combination that gives the zero vector is the trivial one:

$$
c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_p\mathbf{v}_p = \mathbf{0} \quad\text{only if}\quad c_1 = c_2 = \cdots = c_p = 0 .
$$

Otherwise they are *dependent*, and at least one of them is a combination of the others (if $c_k \ne 0$, solve for $\mathbf{v}_k$). For two vectors in the plane, independence means "not on the same line through the origin", as the lecturer says.

**Vector space.** A nonempty set $S$ of vectors in some $\mathbb{R}^m$ is a *vector space* (strictly, a subspace of $\mathbb{R}^m$) if it is closed under the two operations: for every $\mathbf{v}, \mathbf{w}$ in $S$ and every scalar $c$, both $c\mathbf{v}$ and $\mathbf{v} + \mathbf{w}$ are in $S$. Examples: all of $\mathbb{R}^m$; a line or plane through the origin; the set of all combinations of some given vectors (their *span*); the set of all zero-cost portfolios $\{\mathbf{d}: \mathbf{d}\cdot\mathbf{p} = 0\}$. A line *not* through the origin is not a vector space, since $0\cdot\mathbf{v} = \mathbf{0}$ must belong to every vector space.

**Basis and dimension.** Vectors $\mathbf{v}_1, \ldots, \mathbf{v}_p$ form a *basis* of $S$ if every $\mathbf{w} \in S$ can be written as $\mathbf{w} = c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p$ and the vectors are independent. Independence makes the coefficients *unique*: if $\mathbf{w}$ had two representations, subtracting them would give a nontrivial combination equal to $\mathbf{0}$. Every basis of $S$ has the same number of vectors; that number is the **dimension** $\dim S$. The standard basis of $\mathbb{R}^m$ is $\mathbf{e}_1 = (1, 0, \ldots, 0), \ldots, \mathbf{e}_m = (0, \ldots, 0, 1)$, so $\dim\mathbb{R}^m = m$.

Two consequences used later: in $\mathbb{R}^m$ any $m$ independent vectors form a basis, and any $m + 1$ vectors are dependent. For example the zero-cost portfolios in $\mathbb{R}^{501}$ form a space of dimension 500, one less than the whole space, because the single condition $\mathbf{d}\cdot\mathbf{p} = 0$ removes one direction.

The analogy that helps: a basis is a set of ingredients from which every dish in the space can be cooked in exactly one way. The analogy breaks down in one respect. Real ingredients come in nonnegative amounts, but coefficients can be negative; in finance that is the short position again.

## 2.5 Matrices: scenario prices and payoffs

An **m by n matrix** $A$ is a rectangular array of $mn$ numbers with $m$ rows and $n$ columns:

$$
A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n}\\ a_{21} & a_{22} & \cdots & a_{2n}\\ \vdots & \vdots & \ddots & \vdots\\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix} = \|a_{ij}\| .
$$

The entry $a_{ij}$ sits in row $i$ and column $j$ (row first, always). The notation $\|a_{ij}\|$ is the course's shorthand for "the matrix whose entries are $a_{ij}$". The most useful way to see a matrix, the lecturer insists, is as $n$ column vectors placed side by side: $A = [\,\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n\,]$ with $\mathbf{a}_j = (a_{1j}, \ldots, a_{mj}) \in \mathbb{R}^m$.

### A matrix of prices across scenarios

The course's main financial matrix is a *scenario price matrix*. In a single-period market, $n$ assets have known prices $A_0^j$ at time 0 and random prices $A_T^j$ at a later time $T$. Model the randomness by $m$ possible scenarios $\omega_1, \ldots, \omega_m$ at time $T$ (the Greek letter omega is traditional for "state of the world"). Collect the time-$T$ prices into the matrix

$$
A = \|a_{ij}\|, \qquad a_{ij} = A^j_T(\omega_i) = \text{price of asset } j \text{ in scenario } \omega_i .
$$

Row $i$ lists every asset's price in scenario $i$; column $j$ lists asset $j$'s price across all scenarios. Prices are positive, so this is a **positive matrix**, $a_{ij} > 0$; the lecture files it under "positive matrices (prices/costs)".

### Matrix times vector: two pictures

A portfolio holding $q_j$ units of asset $j$ costs $V_0 = \sum_j A^j_0 q_j = \mathbf{A}_0\cdot\mathbf{q}$ at time 0, where $\mathbf{A}_0$ is the vector of time-0 prices. In scenario $\omega_i$ it is worth $V_T(\omega_i) = \sum_{j} a_{ij}q_j$, the dot product of row $i$ with $\mathbf{q}$. Stacking all $m$ scenarios gives the payoff vector, and that stacking is the definition of a matrix times a vector.

**Definition.** For an $m$ by $n$ matrix $A$ and $\mathbf{v} \in \mathbb{R}^n$, the product $A\mathbf{v}$ is the vector in $\mathbb{R}^m$

$$
A\mathbf{v} = v_1\mathbf{a}_1 + v_2\mathbf{a}_2 + \cdots + v_n\mathbf{a}_n, \qquad\text{equivalently}\qquad (A\mathbf{v})_i = \sum_{j=1}^{n} a_{ij}v_j = (\text{row } i \text{ of } A)\cdot\mathbf{v}.
$$

The two descriptions give the same numbers: the $i$-th component of $v_1\mathbf{a}_1 + \cdots + v_n\mathbf{a}_n$ is $v_1a_{i1} + \cdots + v_na_{in}$, which is row $i$ dotted with $\mathbf{v}$. The lecturer calls the first, the **linear combination of columns**, the more useful one, and in finance it is the natural reading: the portfolio payoff is $q_1$ times asset 1's payoff vector plus $q_2$ times asset 2's, and so on. So

$$
\mathbf{V}_T = A\mathbf{q}.
$$

The number of columns of $A$ must equal the length of $\mathbf{v}$ (one coefficient per column).

> **Worked example 2.4: payoffs of a bond-and-stock portfolio in three scenarios**
>
> A bond costs 100 now and pays 102 in every scenario. A stock costs 100 now and is worth 130, 100 or 80 in scenarios $\omega_1, \omega_2, \omega_3$ (boom, flat, slump). With assets in the order (bond, stock), the scenario price matrix and the time-0 price vector are $A = \begin{bmatrix} 102 & 130\\ 102 & 100\\ 102 & 80 \end{bmatrix}$ and $\mathbf{A}_0 = (100, 100)$.
>
> Hold one bond and two shares, $\mathbf{q} = (1, 2)$. The cost is $\mathbf{A}_0\cdot\mathbf{q} = 100 + 200 = 300$.
>
> Column picture: $A\mathbf{q} = 1\cdot(102, 102, 102) + 2\cdot(130, 100, 80) = (362, 302, 262)$.
>
> Row picture, scenario by scenario: $102 + 260 = 362$, $102 + 200 = 302$, $102 + 160 = 262$. The two pictures agree, as they must.

## 2.6 Matrix multiplication, transposes and special matrices

### Multiplying two matrices

If $A$ is $m$ by $n$ and $B = [\,\mathbf{b}_1\ \cdots\ \mathbf{b}_p\,]$ is $n$ by $p$, the product $C = AB$ is the $m$ by $p$ matrix whose columns are $A$ times the columns of $B$:

$$
AB = A[\,\mathbf{b}_1\ \mathbf{b}_2\ \cdots\ \mathbf{b}_p\,] = [\,A\mathbf{b}_1\ A\mathbf{b}_2\ \cdots\ A\mathbf{b}_p\,], \qquad c_{ij} = \sum_{k=1}^{n} a_{ik}b_{kj} .
$$

The entry formula follows from the column definition: column $j$ of $C$ is $A\mathbf{b}_j$, whose $i$-th entry is row $i$ of $A$ dotted with $\mathbf{b}_j$. The matrices must be **conformal**: the number of columns of $A$ equals the number of rows of $B$. The lecturer recalls learning linear algebra with the double-sum formulas and finding the column picture far easier to reason with; both are correct.

A financial reading: if each column of $B$ is a different portfolio, then each column of $AB$ is that portfolio's payoff vector. One matrix product evaluates many portfolios at once.

### The laws of matrix algebra

The course lists the rules. For matrices of compatible sizes:

- Addition is entry by entry: $(A + B)_{ij} = a_{ij} + b_{ij}$, defined when $A$ and $B$ have the same shape.
- Scalar multiples: $cA = \|ca_{ij}\| = [\,c\mathbf{a}_1\ \cdots\ c\mathbf{a}_n\,]$.
- Associative law: $A(BC) = (AB)C$.
- Distributive law: $A(B + C) = AB + AC$.
- In general $AB \ne BA$: multiplication is *not commutative*.

The associative law has a one-line reason in the column picture: for any vector $\mathbf{x}$, $(AB)\mathbf{x}$ is a combination of the columns $A\mathbf{b}_j$ with coefficients $x_j$, which is $A$ applied to the combination $B\mathbf{x}$, so $(AB)\mathbf{x} = A(B\mathbf{x})$; applying this to each column of $C$ gives $(AB)C = A(BC)$. Non-commutativity needs only an example: with $A = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0\\ 1 & 0\end{bmatrix}$, $AB = \begin{bmatrix} 1 & 0\\ 0 & 0\end{bmatrix}$ but $BA = \begin{bmatrix} 0 & 0\\ 0 & 1\end{bmatrix}$. The order of operations matters, just as "rebalance, then mark to market" differs from "mark, then rebalance".

### The transpose

The **transpose** of an $m$ by $n$ matrix $A$ is the $n$ by $m$ matrix $A^{\top}$ obtained by turning rows into columns: $(A^{\top})_{ij} = a_{ji}$. (The course also writes $t(A)$, which is R's name for it.) The transpose of a column vector $\mathbf{a}_j$ is a row vector $\mathbf{a}_j^{\top} = [\,a_{1j}\ \cdots\ a_{mj}\,]$, and $A^{\top}$ is the stack of the rows $\mathbf{a}_1^{\top}, \ldots, \mathbf{a}_n^{\top}$. With the transpose, a dot product becomes a matrix product: $\mathbf{v}\cdot\mathbf{w} = \mathbf{v}^{\top}\mathbf{w}$, a 1 by $m$ matrix times an $m$ by 1 matrix.

Two rules: $(A + B)^{\top} = A^{\top} + B^{\top}$, and, the one the lecturer singles out as the only non-obvious law,

$$
(AB)^{\top} = B^{\top}A^{\top} \qquad\text{(the order reverses).}
$$

Proof, entry by entry: $\big((AB)^{\top}\big)_{ij} = (AB)_{ji} = \sum_k a_{jk}b_{ki}$, while $(B^{\top}A^{\top})_{ij} = \sum_k (B^{\top})_{ik}(A^{\top})_{kj} = \sum_k b_{ki}a_{jk}$. The two sums have the same terms. The sizes confirm the reversal: if $A$ is $m$ by $n$ and $B$ is $n$ by $p$, then $B^{\top}$ is $p$ by $n$ and $A^{\top}$ is $n$ by $m$, so $B^{\top}A^{\top}$ is defined and $p$ by $m$, while $A^{\top}B^{\top}$ usually is not even defined.

### Special matrices

The course names the ones that recur:

- **Symmetric**: $A^{\top} = A$, that is $a_{ij} = a_{ji}$ (only square matrices can be symmetric). Covariance matrices (Section 2.13) are the main financial example.
- **Zero matrix** $0_{m\times n}$: all entries zero.
- **Identity** $I_n$: ones on the diagonal, zeros elsewhere, $I_n = [\,\mathbf{e}_1\ \cdots\ \mathbf{e}_n\,]$. It satisfies $AI_n = A$ and $I_mA = A$.
- **Matrix of ones**, with every entry 1. It is an *outer product*: it equals $\mathbf{1}\mathbf{1}^{\top}$, a column times a row. (We give it no letter of its own, so that $J_2$ below can name the shear.)
- **Diagonal** $D = \mathrm{diag}(d_1, \ldots, d_n)$: zeros off the diagonal. Multiplying by a diagonal matrix is easy: $D\mathbf{x} = (d_1x_1, \ldots, d_nx_n)$ and $D^k = \mathrm{diag}(d_1^k, \ldots, d_n^k)$. Diagonalization (Section 2.9) is the art of making a matrix behave like this.
- **Stochastic** (Markov): square, entries $\ge 0$, each column summing to 1 (Section 2.12).
- **Positive**: all entries $> 0$, like the scenario price matrix (Section 2.14).

One more special matrix is the **inverse**. A square $n$ by $n$ matrix $A$ is *invertible* if there is a matrix $A^{-1}$ with $AA^{-1} = A^{-1}A = I_n$. When it exists it is unique (if $B$ and $C$ both work, $B = BI = B(AC) = (BA)C = IC = C$), and $(AB)^{-1} = B^{-1}A^{-1}$ for invertible $A$ and $B$, because $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$. Section 2.7 says when an inverse exists.

## 2.7 Linear systems, rank and replication

### The question a linear system asks

Suppose a client wants a contract that pays $c_1$ in scenario $\omega_1$, $c_2$ in $\omega_2$, and so on: a target payoff vector $\mathbf{c} \in \mathbb{R}^m$. Can we build it from the traded assets? We need holdings $\mathbf{q}$ with $A\mathbf{q} = \mathbf{c}$. If we can, the contract is *replicated*, and its fair price today should be the cost $\mathbf{A}_0\cdot\mathbf{q}$ of the replicating portfolio. The lecturer works this example on the board in Lecture 2. The mathematics underneath is the oldest problem in linear algebra.

A **system of linear equations** is $A\mathbf{x} = \mathbf{b}$, where the $m$ by $n$ matrix $A$ and the vector $\mathbf{b} \in \mathbb{R}^m$ are known and $\mathbf{x} \in \mathbb{R}^n$ is unknown: $m$ equations in $n$ unknowns. By the column picture, $A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n$, so the system asks: *is $\mathbf{b}$ a combination of the columns of $A$, and with which coefficients?*

### Column space, null space and rank

Two vector spaces answer the two halves of that question.

- The **column space** $C(A)$ is the span of the columns: all vectors $A\mathbf{x}$. The system has a solution exactly when $\mathbf{b} \in C(A)$.
- The **null space** $N(A)$ is the set of all $\mathbf{x}$ with $A\mathbf{x} = \mathbf{0}$. It is a vector space because $A(c\mathbf{x} + \mathbf{y}) = cA\mathbf{x} + A\mathbf{y}$.

If $\mathbf{x}_p$ is one solution of $A\mathbf{x} = \mathbf{b}$, then the solutions are exactly $\mathbf{x}_p + \mathbf{x}_n$ with $\mathbf{x}_n \in N(A)$. Indeed $A(\mathbf{x}_p + \mathbf{x}_n) = \mathbf{b} + \mathbf{0}$, and if $A\mathbf{y} = \mathbf{b}$ then $A(\mathbf{y} - \mathbf{x}_p) = \mathbf{0}$, so $\mathbf{y} - \mathbf{x}_p \in N(A)$. In particular the solution is *unique* exactly when $N(A) = \{\mathbf{0}\}$, which says the columns of $A$ are independent.

The **rank** of $A$, written $\mathrm{rank}(A)$ and usually $r$, is the dimension of its column space: the number of independent columns. A basic theorem of linear algebra (proved in any first course, for example by elimination) says that the number of independent rows is the same number $r$, so $r \le \min(m, n)$. A second basic theorem, the *rank–nullity theorem*, says $\dim N(A) = n - r$: every column beyond the $r$ independent ones creates one free direction in the null space.

### The cases the course lists

**Case 1: $m = n$ and $A$ has full rank $n$.** Then the columns are a basis of $\mathbb{R}^n$, so every $\mathbf{b}$ is a combination of them in exactly one way. The matrix is invertible (solve $A\mathbf{x}_j = \mathbf{e}_j$ for each $j$ and put the solutions $\mathbf{x}_j$ side by side as columns of $X$, so $AX = I$; then $A(XA - I) = AXA - A = 0$, so every column of $XA - I$ lies in $N(A) = \{\mathbf{0}\}$, and $XA = I$ too), its determinant $\det(A) = |A|$ is not zero (a standard fact we quote for $n \ge 3$), and the unique solution is

$$
\mathbf{x} = A^{-1}\mathbf{b}, \qquad\text{because}\qquad A(A^{-1}\mathbf{b}) = (AA^{-1})\mathbf{b} = I\mathbf{b} = \mathbf{b} .
$$

For a square matrix the following are all equivalent, and we will use them freely: the columns are independent; $\mathrm{rank}(A) = n$; $A\mathbf{x} = \mathbf{0}$ only for $\mathbf{x} = \mathbf{0}$; $A$ is invertible; $\det(A) \ne 0$. One direction is worth seeing now. If the columns are dependent, some $\mathbf{c} \ne \mathbf{0}$ has $A\mathbf{c} = \mathbf{0}$; if $A^{-1}$ existed we would get $\mathbf{c} = A^{-1}A\mathbf{c} = A^{-1}\mathbf{0} = \mathbf{0}$, a contradiction. So dependent columns rule out an inverse.

For 2 by 2 matrices everything is explicit. The **determinant** of $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$ is $\det A = ad - bc$, and when it is nonzero

$$
A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix} .
$$

Check by multiplying: $\begin{bmatrix} a & b\\ c & d\end{bmatrix}\begin{bmatrix} d & -b\\ -c & a\end{bmatrix} = \begin{bmatrix} ad - bc & -ab + ba\\ cd - dc & -cb + da\end{bmatrix} = (ad - bc)I$. When $ad - bc = 0$ the columns $(a, c)$ and $(b, d)$ are proportional, and no inverse exists. For larger matrices the determinant is defined by cofactor expansion; the one fact we need beyond the 2 by 2 case is that the determinant of a triangular matrix (zeros on one side of the diagonal) is the product of its diagonal entries.

**Other cases.** The course names three more.

- $m < n$, *under-determined*: fewer equations than unknowns. Then $r \le m < n$, so $\dim N(A) = n - r > 0$ and any solution comes with infinitely many others. In finance: more assets than scenarios, so the same payoff can be built in many ways.
- $m > n$, *over-determined*: more equations than unknowns. The $n$ columns span at most an $n$-dimensional part of $\mathbb{R}^m$, so most right-hand sides have no exact solution. Least-squares regression (Chapter 6) finds the best approximate one.
- $\mathrm{rank}(A) < \min(m, n)$, *rank deficient*: some columns repeat information. Then solutions, when they exist, are not unique, and some right-hand sides are unreachable.

> **Worked example 2.5: replicating a call option with a bond and a stock**
>
> One period, two scenarios: the market goes down (d) or up (u). A bond costs $B_0 = 100$ and pays $B_T = 102$ in both scenarios. A stock costs $S_0 = 100$ and pays $S^d_T = 90$ or $S^u_T = 120$. A call option with strike $K = 100$ pays $\max(S_T - K, 0)$: 0 in the down scenario and 20 in the up scenario.
>
> We want holdings $b$ (bonds) and $s$ (shares) whose payoff matches the call. With the down scenario first, the system is $102b + 90s = 0$ and $102b + 120s = 20$, that is $M\mathbf{x} = \mathbf{c}$ with $M = \begin{bmatrix} 102 & 90\\ 102 & 120\end{bmatrix}$, $\mathbf{x} = (b, s)$ and $\mathbf{c} = (0, 20)$.
>
> Determinant: $\det M = 102\cdot 120 - 90\cdot 102 = 102\cdot 30 = 3060 \ne 0$, so the solution is unique. By the 2 by 2 formula, $M^{-1} = \frac{1}{3060}\begin{bmatrix} 120 & -90\\ -102 & 102\end{bmatrix}$, and $\mathbf{x} = M^{-1}\mathbf{c} = \frac{1}{3060}(-1800, 2040)$, so $b = -10/17 \approx -0.5882$ and $s = 2/3$.
>
> Read it: buy two-thirds of a share and *borrow* by shorting $10/17$ of a bond. Check: down, $102(-10/17) + 90(2/3) = -60 + 60 = 0$; up, $-60 + 120(2/3) = -60 + 80 = 20$.
>
> Cost of the replicating portfolio: $C_0 = 100b + 100s = 100(2/3 - 10/17) = 100\cdot 4/51 = 400/51 \approx 7.84$. If the call traded at any other price, buying the cheaper of (call, replicating portfolio) and selling the dearer would lock in a riskless profit. Chapter 3 turns this observation into the theory of arbitrage-free prices.

The figure shows the same computation as geometry. The two axes are the payoff in the down scenario and in the up scenario. The bond is the arrow to $(102, 102)$, the stock the arrow to $(90, 120)$, and the call the point $(0, 20)$. Because the bond and stock arrows point in different directions, they form a basis of the plane, and the call is reached by going $-10/17$ of the way along the bond arrow and $2/3$ of the way along the stock arrow: a parallelogram whose far corner is the call.

<!-- visual:f2-1 -->

Notice what would go wrong if the stock paid, say, 102 in both scenarios. Its arrow would lie on top of the bond's, the determinant would be $102\cdot 102 - 102\cdot 102 = 0$, the rank would be 1, and only payoffs on that one line (equal in both scenarios) could be built. The call would be unreachable. Rank is the number of genuinely different payoff directions the market offers.

The three-scenario market of Worked example 2.4 shows the over-determined case. Its matrix has two independent columns in $\mathbb{R}^3$, so its rank is 2 and its column space is a plane in a three-dimensional space of payoffs. A call with strike 100 there pays $(30, 0, 0)$. To replicate it we would need $102b + 100s = 0$ and $102b + 80s = 0$ from the second and third scenarios; subtracting gives $20s = 0$, so $s = 0$ and then $b = 0$, which pays $(0, 0, 0)$ instead of $(30, 0, 0)$. No portfolio of the bond and the stock replicates this call. Chapter 3 calls such a market *incomplete*; Exercise 8 finds exactly which payoffs it can reach.

## 2.8 Eigenvalues and eigenvectors

### The problem: applying the same matrix again and again

Many models in this course move a state forward with the same matrix every period: $\mathbf{u}_t = A\mathbf{u}_{t-1}$. A vector of state probabilities in a Markov chain (Section 2.12), a pair of consecutive Fibonacci numbers (Section 2.11), the deterministic part of a Kalman filter's state equation, a linear model of an economy. After $t$ steps the state is $\mathbf{u}_t = A^t\mathbf{u}_0$. Multiplying 100 matrices together is slow and, worse, tells you nothing about *why* the result looks as it does. We want to know the long-run behaviour at a glance.

The key observation: for most matrices there are special directions that $A$ does not turn, only stretches. Along such a direction, applying $A$ a hundred times just multiplies by the stretch factor a hundred times. If we can split any starting vector into pieces along those directions, every piece evolves by itself.

### Definition

**Definition (course, Definition 1).** Let $A$ be an $n$ by $n$ matrix of real numbers. If a number $\lambda$ and a *nonzero* vector $\mathbf{v}$ (both allowed to be complex when necessary, as the rotation below will show) satisfy

$$
A\mathbf{v} = \lambda\mathbf{v},
$$

then $\lambda$ is an **eigenvalue** of $A$ and $\mathbf{v}$ is an **eigenvector** of $A$ corresponding to $\lambda$. (The German *eigen* means "own": the matrix's own values and vectors. $\lambda$ is the Greek letter lambda.)

The vector $\mathbf{v} = \mathbf{0}$ is excluded because $A\mathbf{0} = \lambda\mathbf{0}$ for every $\lambda$, which would make every number an eigenvalue. Any nonzero multiple $c\mathbf{v}$ of an eigenvector is again an eigenvector for the same $\lambda$, because $A(c\mathbf{v}) = cA\mathbf{v} = \lambda(c\mathbf{v})$. So an eigenvector is really a *direction*; software such as R's `eigen()` reports the multiple of length 1, with a sign chosen by the algorithm.

### How to find them: det(A - lambda I) = 0

Rewrite $A\mathbf{v} = \lambda\mathbf{v}$ as $A\mathbf{v} - \lambda I\mathbf{v} = \mathbf{0}$, that is

$$
(A - \lambda I)\mathbf{v} = \mathbf{0} .
$$

(We wrote $\lambda\mathbf{v} = \lambda I\mathbf{v}$ so that both terms are a matrix times $\mathbf{v}$; "$A - \lambda$" alone would subtract a number from a matrix, which is undefined.) For a fixed $\lambda$ this is a linear system in $\mathbf{v}$. It has a nonzero solution exactly when the null space of $A - \lambda I$ is not just $\{\mathbf{0}\}$, which by the list of equivalences in Section 2.7 happens exactly when $A - \lambda I$ is singular:

$$
\det(A - \lambda I) = |A - \lambda I| = 0 .
$$

The left side is a polynomial in $\lambda$ of degree $n$, the **characteristic polynomial**. So the recipe has two steps, as the course states it: find the roots $\lambda$ of the characteristic polynomial, then for each root solve the linear system $(A - \lambda I)\mathbf{v} = \mathbf{0}$ for the eigenvectors. A polynomial of degree $n$ has exactly $n$ roots when they are counted with multiplicity and complex roots are allowed (the fundamental theorem of algebra), so an $n$ by $n$ matrix has $n$ eigenvalues, which, as the slide warns, "may be real/complex/repeated".

### The 2 by 2 case in full

For $A = \begin{bmatrix} a & b\\ c & d\end{bmatrix}$,

$$
\det(A - \lambda I) = \det\begin{bmatrix} a - \lambda & b\\ c & d - \lambda\end{bmatrix} = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc) .
$$

The coefficient $a + d$ is the **trace** of $A$ (the sum of the diagonal entries), written $\mathrm{tr}(A)$, and the constant is $\det A$. If the roots are $\lambda_1$ and $\lambda_2$, the polynomial factors as $(\lambda - \lambda_1)(\lambda - \lambda_2) = \lambda^2 - (\lambda_1 + \lambda_2)\lambda + \lambda_1\lambda_2$. Matching coefficients gives two checks worth memorising:

$$
\lambda_1 + \lambda_2 = \mathrm{tr}(A), \qquad \lambda_1\lambda_2 = \det(A), \qquad \lambda_{1,2} = \frac{\mathrm{tr}(A) \pm \sqrt{\mathrm{tr}(A)^2 - 4\det(A)}}{2} .
$$

(Both identities hold for $n$ by $n$ matrices too: the eigenvalues add up to the trace and multiply to the determinant.)

> **Worked example 2.6: the eigenvalues of the buy/sell matrix of Problem Set 1**
>
> Problem Set 1 models the side of successive market orders with the matrix $A = \begin{bmatrix} 0.8 & 0.3\\ 0.2 & 0.7\end{bmatrix}$ (Section 2.12 explains the entries). Here $\mathrm{tr}(A) = 1.5$ and $\det(A) = 0.56 - 0.06 = 0.5$, so the characteristic polynomial is $\lambda^2 - 1.5\lambda + 0.5 = (\lambda - 1)(\lambda - 0.5)$. The eigenvalues are $\lambda_1 = 1$ and $\lambda_2 = 0.5$. Check: $1 + 0.5 = 1.5$ and $1\cdot 0.5 = 0.5$.
>
> For $\lambda_1 = 1$: $A - I = \begin{bmatrix} -0.2 & 0.3\\ 0.2 & -0.3\end{bmatrix}$. Both rows say $-0.2v_1 + 0.3v_2 = 0$, that is $2v_1 = 3v_2$, so $\mathbf{v}_1 = (3, 2)$. Check: $A(3, 2) = (2.4 + 0.6, 0.6 + 1.4) = (3, 2)$.
>
> For $\lambda_2 = 0.5$: $A - 0.5I = \begin{bmatrix} 0.3 & 0.3\\ 0.2 & 0.2\end{bmatrix}$, so $v_1 + v_2 = 0$ and $\mathbf{v}_2 = (1, -1)$. Check: $A(1, -1) = (0.5, -0.5) = 0.5\,(1, -1)$.
>
> The problem set prints R's output for the same matrix: values 1.0 and 0.5, and vectors $(0.8320503, 0.5547002)$ and $(-0.7071068, 0.7071068)$. These are our eigenvectors scaled to length 1: $(3, 2)/\sqrt{13} = (0.83205, 0.55470)$ and $-(1, -1)/\sqrt 2 = (-0.70711, 0.70711)$. Same directions, different (arbitrary) lengths and signs.

Two small examples show that eigenvalues need not be real and distinct.

- Rotation by 90 degrees, $R = \begin{bmatrix} 0 & -1\\ 1 & 0\end{bmatrix}$, turns every nonzero vector, so it has no real eigenvector. Indeed $\det(R - \lambda I) = \lambda^2 + 1$, with complex roots $\lambda = \pm i$.
- The shear $J_2 = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$ has $\det(J_2 - \lambda I) = (1 - \lambda)^2$: the eigenvalue 1 is repeated. But $J_2 - I = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$ forces $v_2 = 0$, so there is only one independent eigenvector, $(1, 0)$. Section 2.9 shows why that matters.

### How far can a matrix stretch a vector?

The course's slides state a theorem, with the proof marked "to come": the largest value of $\|A\mathbf{v}\|$ over unit vectors $\mathbf{v}$ equals the largest absolute eigenvalue of $A$. The lecturer repeats it in Lecture 2. This needs a hypothesis that the slide leaves out.

> **Theorem 2.1 (maximum stretch of a symmetric matrix)**
>
> If $A$ is a real symmetric $n$ by $n$ matrix with eigenvalues $\lambda_1, \ldots, \lambda_n$, then $\max_{\|\mathbf{v}\| = 1}\|A\mathbf{v}\| = \max_i|\lambda_i|$. For a general square matrix, $\max_{\|\mathbf{v}\| = 1}\|A\mathbf{v}\| \ge \max_i|\lambda_i|$, and the inequality can be strict.

**Proof.** The inequality is easy: if $A\mathbf{v} = \lambda\mathbf{v}$ with $\|\mathbf{v}\| = 1$ (for a complex $\lambda$ allow a complex $\mathbf{v} = \mathbf{x} + i\mathbf{y}$ and the complex length; this changes nothing: write $M$ for the largest stretch over real unit vectors, so $\|A\mathbf{x}\| \le M\|\mathbf{x}\|$ for every real $\mathbf{x}$; for a real matrix $\|A\mathbf{v}\|^2 = \|A\mathbf{x}\|^2 + \|A\mathbf{y}\|^2 \le M^2(\|\mathbf{x}\|^2 + \|\mathbf{y}\|^2) = M^2\|\mathbf{v}\|^2$), then $|\lambda| = |\lambda|\,\|\mathbf{v}\| = \|A\mathbf{v}\| \le M$, so the maximum is at least $|\lambda|$. For the symmetric case we borrow Theorem 2.6 of Section 2.13: a symmetric $A$ has an orthonormal basis of eigenvectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$. Write a unit vector as $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$; orthonormality gives $\|\mathbf{v}\|^2 = c_1^2 + \cdots + c_n^2 = 1$. Then $A\mathbf{v} = c_1\lambda_1\mathbf{v}_1 + \cdots + c_n\lambda_n\mathbf{v}_n$ and

$$
\|A\mathbf{v}\|^2 = c_1^2\lambda_1^2 + \cdots + c_n^2\lambda_n^2 \le \big(\max_i\lambda_i^2\big)(c_1^2 + \cdots + c_n^2) = \max_i\lambda_i^2 .
$$

Taking square roots, $\|A\mathbf{v}\| \le \max_i|\lambda_i|$, with equality for the eigenvector of the largest $|\lambda_i|$. ∎

Strictness for non-symmetric matrices: $N = \begin{bmatrix} 0 & 1\\ 0 & 0\end{bmatrix}$ has both eigenvalues 0 (it is triangular with zero diagonal), yet $N\mathbf{e}_2 = \mathbf{e}_1$ has length 1. The correct general statement uses the *largest singular value* $\sigma_1$ of Section 2.14: $\max_{\|\mathbf{v}\| = 1}\|A\mathbf{v}\| = \sigma_1$, the square root of the largest eigenvalue of the symmetric matrix $A^{\top}A$. Even the buy/sell matrix shows the gap: its largest eigenvalue is 1, but $A^{\top}A = \begin{bmatrix} 0.68 & 0.38\\ 0.38 & 0.58\end{bmatrix}$ has largest eigenvalue about 1.01328, so some unit vectors are stretched to length $\sigma_1 \approx 1.00662$. The difference matters in finance whenever a "worst-case amplification" is estimated from eigenvalues of a non-symmetric matrix.

The interactive below lets you see all of this. A unit vector $\mathbf{v}$ (the draggable arrow) and its image $A\mathbf{v}$ are drawn together; as $\mathbf{v}$ goes around the unit circle, $A\mathbf{v}$ traces an ellipse. The eigenvector directions are the ones where the two arrows line up. Start with the buy/sell matrix: drag $\mathbf{v}$ until $A\mathbf{v}$ lies along it, near 33.7 degrees (the direction of $(3, 2)$) and near 315 degrees (the direction of $(1, -1)$), and read off the stretch factors 1 and 0.5. Then find the direction near 41.3 degrees where the stretch is largest, about 1.0066, larger than any eigenvalue. Finally type in a symmetric matrix and watch the longest stretch fall exactly on an eigenvector.

<!-- visual:i2-1 -->

## 2.9 Diagonalization and matrix powers

### Putting the eigenvectors together

> **Theorem 2.2 (diagonalization)**
>
> Suppose the $n$ by $n$ matrix $A$ has $n$ linearly independent eigenvectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$, with $A\mathbf{v}_j = \lambda_j\mathbf{v}_j$. Let $S = [\,\mathbf{v}_1\ \mathbf{v}_2\ \cdots\ \mathbf{v}_n\,]$ and $\Lambda = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$. Then $AS = S\Lambda$, the inverse $S^{-1}$ exists, $A = S\Lambda S^{-1}$, and $S^{-1}AS = \Lambda$ ($A$ is *diagonalized* by $S$).

**Proof.** By the column picture of matrix multiplication, $AS = [\,A\mathbf{v}_1\ \cdots\ A\mathbf{v}_n\,] = [\,\lambda_1\mathbf{v}_1\ \cdots\ \lambda_n\mathbf{v}_n\,]$. Multiplying a matrix on the *right* by a diagonal matrix scales its columns: column $j$ of $S\Lambda$ is $S$ times column $j$ of $\Lambda$, which is $S(\lambda_j\mathbf{e}_j) = \lambda_j\mathbf{v}_j$. So $AS = S\Lambda$. The columns of $S$ are independent, so $S$ is invertible (Section 2.7). Multiplying $AS = S\Lambda$ on the right by $S^{-1}$ gives $A = S\Lambda S^{-1}$; multiplying on the left by $S^{-1}$ gives $S^{-1}AS = \Lambda$. ∎

(When some eigenvalues are complex, $S$ and $\Lambda$ have complex entries; every statement in this section and the next stays true, and "diagonalizable" means "has $n$ independent eigenvectors, real or complex".) The capital Greek lambda, $\Lambda$, is the course's (and Strang's) name for the diagonal matrix of eigenvalues. The order of the eigenvalues in $\Lambda$ must match the order of the eigenvectors in $S$.

When do $n$ independent eigenvectors exist? Not always: the shear $J_2$ of Section 2.8 has only one. But there is a simple sufficient condition.

> **Theorem 2.3 (distinct eigenvalues give independent eigenvectors)**
>
> Eigenvectors $\mathbf{v}_1, \ldots, \mathbf{v}_k$ corresponding to distinct eigenvalues $\lambda_1, \ldots, \lambda_k$ are linearly independent. In particular, an $n$ by $n$ matrix with $n$ distinct eigenvalues is diagonalizable.

**Proof.** Suppose not, and among all dependent sets of such eigenvectors pick one with the fewest vectors, say $\mathbf{v}_1, \ldots, \mathbf{v}_k$, with $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}$ and all $c_j \ne 0$ (a zero coefficient would give a smaller dependent set; and $k \ge 2$ because a single eigenvector is nonzero). Apply $A$: $c_1\lambda_1\mathbf{v}_1 + \cdots + c_k\lambda_k\mathbf{v}_k = \mathbf{0}$. Subtract $\lambda_k$ times the original relation: $c_1(\lambda_1 - \lambda_k)\mathbf{v}_1 + \cdots + c_{k-1}(\lambda_{k-1} - \lambda_k)\mathbf{v}_{k-1} = \mathbf{0}$. The coefficients $c_j(\lambda_j - \lambda_k)$ are nonzero because the eigenvalues are distinct, so $\mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$ is a smaller dependent set, a contradiction. ∎

Repeated eigenvalues are not automatically fatal: the identity matrix has the eigenvalue 1 repeated $n$ times and every vector is an eigenvector. The shear is the kind of matrix that fails.

### Powers become easy

Now the payoff. If $A = S\Lambda S^{-1}$, then

$$
A^2 = (S\Lambda S^{-1})(S\Lambda S^{-1}) = S\Lambda(S^{-1}S)\Lambda S^{-1} = S\Lambda^2S^{-1},
$$

because the inner $S^{-1}S$ is the identity (this is the associative law at work). Repeating the cancellation, or by induction ($A^{k+1} = A^kA = S\Lambda^kS^{-1}S\Lambda S^{-1} = S\Lambda^{k+1}S^{-1}$),

$$
A^k = S\Lambda^kS^{-1}, \qquad \Lambda^k = \mathrm{diag}(\lambda_1^k, \ldots, \lambda_n^k), \qquad k = 1, 2, \ldots
$$

As the slide puts it: the eigenvectors of $A^k$ are the columns of $S$, unchanged, and the eigenvalues are $\lambda_j(A^k) = \lambda_j^k$. You can also see this without $S$: $A^2\mathbf{v} = A(\lambda\mathbf{v}) = \lambda A\mathbf{v} = \lambda^2\mathbf{v}$. Computing $\Lambda^k$ costs $n$ scalar powers instead of $k - 1$ matrix multiplications.

### State equations

The course frames this with the **state equation** of a Kalman filter, in its deterministic form: a system has an $n$-dimensional state $\mathbf{u}_t$ at time $t$, starts from $\mathbf{u}_0$, and evolves by $\mathbf{u}_t = A\mathbf{u}_{t-1}$. The general solution is $\mathbf{u}_t = A^t\mathbf{u}_0 = S\Lambda^tS^{-1}\mathbf{u}_0$. (A full Kalman filter adds random shocks to the state and noisy observations of it; that is beyond this chapter.)

The formula has an illuminating reading. Since the eigenvectors are a basis, there are unique coefficients with $\mathbf{u}_0 = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$; in matrix form $\mathbf{u}_0 = S\mathbf{c}$, so $\mathbf{c} = S^{-1}\mathbf{u}_0$ is the starting state written in eigenvector coordinates. Each piece evolves on its own, because $A^t\mathbf{v}_j = \lambda_j^t\mathbf{v}_j$:

$$
\mathbf{u}_t = A^t\mathbf{u}_0 = S\Lambda^t\mathbf{c} = c_1\lambda_1^t\mathbf{v}_1 + c_2\lambda_2^t\mathbf{v}_2 + \cdots + c_n\lambda_n^t\mathbf{v}_n .
$$

Pieces with $|\lambda_j| < 1$ die away, pieces with $|\lambda_j| > 1$ explode, and pieces with $\lambda_j = 1$ stay put. The whole long-run story is in the eigenvalues.

> **Worked example 2.7: every power of the buy/sell matrix**
>
> From Worked example 2.6, $A = \begin{bmatrix} 0.8 & 0.3\\ 0.2 & 0.7\end{bmatrix}$ has $S = \begin{bmatrix} 3 & 1\\ 2 & -1\end{bmatrix}$ and $\Lambda = \mathrm{diag}(1, 0.5)$. Since $\det S = -3 - 2 = -5$, the 2 by 2 formula gives $S^{-1} = \frac{1}{-5}\begin{bmatrix} -1 & -1\\ -2 & 3\end{bmatrix} = \begin{bmatrix} 0.2 & 0.2\\ 0.4 & -0.6\end{bmatrix}$.
>
> Check $S\Lambda S^{-1}$: $S\Lambda = \begin{bmatrix} 3 & 0.5\\ 2 & -0.5\end{bmatrix}$, and $\begin{bmatrix} 3 & 0.5\\ 2 & -0.5\end{bmatrix}\begin{bmatrix} 0.2 & 0.2\\ 0.4 & -0.6\end{bmatrix} = \begin{bmatrix} 0.6 + 0.2 & 0.6 - 0.3\\ 0.4 - 0.2 & 0.4 + 0.3\end{bmatrix} = A$.
>
> Powers: with $h = 0.5^t$, $A^t = S\,\mathrm{diag}(1, h)\,S^{-1} = \begin{bmatrix} 0.6 + 0.4h & 0.6 - 0.6h\\ 0.4 - 0.4h & 0.4 + 0.6h\end{bmatrix}$. For $t = 1$ ($h = 0.5$) this is $A$ again, a good check.
>
> Start in state 1, $\mathbf{u}_0 = (1, 0)$. Then $\mathbf{c} = S^{-1}\mathbf{u}_0 = (0.2, 0.4)$ and $\mathbf{u}_t = 0.2\,(3, 2) + 0.4\,(0.5)^t(1, -1) = (0.6 + 0.4\cdot 0.5^t,\ 0.4 - 0.4\cdot 0.5^t)$. For $t = 1, \ldots, 5$ the first component is $0.8, 0.7, 0.65, 0.625, 0.6125$: exactly the numbers R prints in Problem Set 1. As $t \to \infty$, $\mathbf{u}_t \to (0.6, 0.4)$, and every column of $A^t$ tends to $(0.6, 0.4)$.

## 2.10 Where do powers go? The limit of A to the k

Problem Set 1 asks, for a diagonalizable $m$ by $m$ matrix $A = S\Lambda S^{-1}$: under what conditions does $\lim_{k\to\infty}A^k$ (a) fail to exist, (b) exist and equal the zero matrix, (c) exist and be a finite matrix that is not all zeros? The state-equation formula of Section 2.9 already suggests the answer. Here it is with a proof.

First, scalars. For a real or complex number $\lambda$:

- if $|\lambda| < 1$, then $|\lambda^k| = |\lambda|^k \to 0$, so $\lambda^k \to 0$;
- if $\lambda = 1$, then $\lambda^k = 1$ for every $k$;
- if $|\lambda| > 1$, then $|\lambda^k| = |\lambda|^k \to \infty$: no limit;
- if $|\lambda| = 1$ but $\lambda \ne 1$ (for example $\lambda = -1$, or $\lambda = \pm i$), then $|\lambda^{k+1} - \lambda^k| = |\lambda|^k|\lambda - 1| = |\lambda - 1| > 0$ for every $k$. Consecutive terms stay a fixed distance apart, so $\lambda^k$ does not converge; it travels around the unit circle forever.

> **Theorem 2.4 (limits of powers of a diagonalizable matrix)**
>
> Let $A = S\Lambda S^{-1}$ with eigenvalues $\lambda_1, \ldots, \lambda_m$. (a) The limit of $A^k$ fails to exist exactly when some eigenvalue has $|\lambda_i| > 1$, or $|\lambda_i| = 1$ with $\lambda_i \ne 1$. (b) $A^k \to 0$ exactly when every eigenvalue has $|\lambda_i| < 1$. (c) $A^k$ tends to a nonzero finite matrix exactly when every eigenvalue has $|\lambda_i| < 1$ or $\lambda_i = 1$, and at least one equals 1. The limit is then $P = S\,\mathrm{diag}(\delta_1, \ldots, \delta_m)\,S^{-1}$ with $\delta_i = 1$ if $\lambda_i = 1$ and $\delta_i = 0$ otherwise.

**Proof.** Because $A^k = S\Lambda^kS^{-1}$ and $\Lambda^k = S^{-1}A^kS$, each entry of $A^k$ is a fixed linear combination of the entries of $\Lambda^k$ and vice versa (the coefficients come from $S$ and $S^{-1}$, which do not depend on $k$). So $A^k$ converges if and only if $\Lambda^k$ converges, and then $\lim A^k = S(\lim\Lambda^k)S^{-1}$. The matrix $\Lambda^k$ is diagonal with entries $\lambda_i^k$, so it converges if and only if every $\lambda_i^k$ converges. By the scalar facts, that happens exactly when each $\lambda_i$ is either inside the unit circle or equal to 1, which proves (a). In the convergent case $\lim\Lambda^k = \mathrm{diag}(\delta_1, \ldots, \delta_m)$, so the limit is $P$. It is the zero matrix exactly when every $\delta_i = 0$ (because $S$ and $S^{-1}$ are invertible, $SDS^{-1} = 0$ forces $D = 0$), which proves (b), and it is nonzero exactly when some $\lambda_i = 1$, which proves (c). ∎

The largest absolute eigenvalue, $\rho(A) = \max_i|\lambda_i|$, is called the **spectral radius**. In that language, for a diagonalizable $A$: powers die out when $\rho(A) < 1$, settle down when $\rho(A) = 1$ and the only eigenvalue on the unit circle is 1 itself (all others being strictly inside), and otherwise fail to converge. The limit $P$ in case (c) is a *projection*: $P^2 = P$, and it maps every vector onto the eigenvectors with eigenvalue 1 (Exercise 13).

The figure places this theorem in the complex plane. Every eigenvalue of every matrix in this chapter is plotted as a point; the unit circle divides the plane into the region where powers die out (inside), the single point 1 where they stay, and everything else.

<!-- visual:f2-2 -->

> **Warning: the hypothesis "diagonalizable" matters**
>
> The shear $J_2 = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$ has only the eigenvalue 1, which by case (c) would suggest a finite limit. But $J_2^k = \begin{bmatrix} 1 & k\\ 0 & 1\end{bmatrix}$ (check $k = 2$: $\begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}^2 = \begin{bmatrix} 1 & 2\\ 0 & 1\end{bmatrix}$), whose top-right entry grows without bound. Theorem 2.4 does not apply because $J_2$ is not diagonalizable. For general matrices part (b) survives (powers tend to zero exactly when $\rho(A) < 1$, a theorem proved with the Jordan form, which we do not need), but parts (a) and (c) need the extra condition that every eigenvalue on the unit circle has a full set of eigenvectors.

Two worked cases follow. In the Fibonacci matrix one eigenvalue is outside the unit circle, so the powers explode, but in a perfectly regular way. In the buy/sell Markov matrix one eigenvalue equals 1 and the other is inside, so case (c) applies and the limit is the market's long-run mix of orders.

## 2.11 Worked case: the Fibonacci matrix

The Fibonacci numbers $0, 1, 1, 2, 3, 5, 8, 13, \ldots$ are defined by $F_0 = 0$, $F_1 = 1$ and the rule "each number is the sum of the two before it":

$$
F_{k+2} = F_{k+1} + F_k, \qquad k = 0, 1, 2, \ldots
$$

The rule tells you how to get $F_{100}$ in a hundred additions, but not what $F_{100}$ *is*, nor how fast the numbers grow. Problem Set 1 (Problem 1) answers both questions with the eigenvalue machinery, using the matrix that Strang calls the "Fibonacci matrix",

$$
A = \begin{bmatrix} 1 & 1\\ 1 & 0 \end{bmatrix} .
$$

We follow the problem's parts (a) to (i).

**(a) A second-order rule becomes a first-order matrix rule.** The trick is to carry two consecutive numbers in one vector, $\mathbf{u}_k = (F_{k+1}, F_k)$. Then

$$
A\mathbf{u}_k = \begin{bmatrix} 1 & 1\\ 1 & 0 \end{bmatrix}\begin{bmatrix} F_{k+1}\\ F_k \end{bmatrix} = \begin{bmatrix} F_{k+1} + F_k\\ F_{k+1} \end{bmatrix} = \begin{bmatrix} F_{k+2}\\ F_{k+1} \end{bmatrix} = \mathbf{u}_{k+1} .
$$

The first row applies the Fibonacci rule; the second row just shifts $F_{k+1}$ down into the second slot.

**(b) Powers.** By induction, $\mathbf{u}_k = A^k\mathbf{u}_0$ with $\mathbf{u}_0 = (F_1, F_0) = (1, 0)$: it holds for $k = 0$, and if $\mathbf{u}_k = A^k\mathbf{u}_0$ then $\mathbf{u}_{k+1} = A\mathbf{u}_k = A^{k+1}\mathbf{u}_0$. A bonus: the second column of $A^k$ is $A^k\mathbf{e}_2 = A^{k-1}(A\mathbf{e}_2) = A^{k-1}\mathbf{e}_1 = \mathbf{u}_{k-1}$ (for $k \ge 1$), and the first column is $A^k\mathbf{e}_1 = \mathbf{u}_k$, so

$$
A^k = \begin{bmatrix} F_{k+1} & F_k\\ F_k & F_{k-1} \end{bmatrix}, \qquad k \ge 1 .
$$

**(c) Eigenvalues.** $\det(A - \lambda I) = (1 - \lambda)(0 - \lambda) - 1\cdot 1 = \lambda^2 - \lambda - 1$. Its roots are

$$
\lambda_1 = \frac{1 - \sqrt5}{2} \approx -0.618034, \qquad \lambda_2 = \frac{1 + \sqrt5}{2} \approx 1.618034,
$$

labelled so that $\lambda_1 < \lambda_2$, as in the problem. Checks: $\lambda_1 + \lambda_2 = 1 = \mathrm{tr}(A)$ and $\lambda_1\lambda_2 = (1 - 5)/4 = -1 = \det(A)$. The larger root is the **golden ratio**, written $\varphi$ (phi); the smaller is $\psi = \lambda_1 = 1 - \varphi = -1/\varphi$.

**(d) Eigenvectors.** For either root, $\mathbf{s} = (\lambda, 1)$ is an eigenvector: $A\mathbf{s} = (\lambda + 1, \lambda)$ and $\lambda\mathbf{s} = (\lambda^2, \lambda)$, and these agree because $\lambda^2 = \lambda + 1$ is exactly the characteristic equation.

**(e) The matrix S and its inverse.** With $\mathbf{s}_1 = (\lambda_1, 1)$ and $\mathbf{s}_2 = (\lambda_2, 1)$, $S = \begin{bmatrix} \lambda_1 & \lambda_2\\ 1 & 1 \end{bmatrix}$ has $\det S = \lambda_1 - \lambda_2 = -\sqrt5$, so by the 2 by 2 formula

$$
S^{-1} = \frac{1}{\lambda_1 - \lambda_2}\begin{bmatrix} 1 & -\lambda_2\\ -1 & \lambda_1 \end{bmatrix} = -\frac{1}{\sqrt5}\begin{bmatrix} 1 & -\lambda_2\\ -1 & \lambda_1 \end{bmatrix} .
$$

**(f) Diagonalization.** The eigenvalues are distinct, so by Theorems 2.3 and 2.2, $A = S\Lambda S^{-1}$ with $\Lambda = \mathrm{diag}(\lambda_1, \lambda_2)$.

**(g) The starting vector in eigen-coordinates.** $\mathbf{c} = S^{-1}\mathbf{u}_0 = S^{-1}(1, 0) = -\frac{1}{\sqrt5}(1, -1)$. So $\mathbf{c} = a(1, -1)$ with $a = -1/\sqrt5$.

**(h) The closed form.** By Section 2.9, $\mathbf{u}_k = S\Lambda^k\mathbf{c} = c_1\lambda_1^k\mathbf{s}_1 + c_2\lambda_2^k\mathbf{s}_2 = a\big(\lambda_1^k\mathbf{s}_1 - \lambda_2^k\mathbf{s}_2\big)$. The second component of $\mathbf{u}_k$ is $F_k$, and the second components of $\mathbf{s}_1$ and $\mathbf{s}_2$ are both 1, so

$$
F_k = a\big(\lambda_1^k - \lambda_2^k\big) = \frac{1}{\sqrt5}\Big(\lambda_2^k - \lambda_1^k\Big) = \frac{\varphi^k - \psi^k}{\sqrt5} .
$$

This is often called Binet's formula. Every $F_k$ is an integer although $\sqrt5$ is irrational: the irrational parts of $\varphi^k$ and $\psi^k$ cancel.

**(i) The limiting ratio.** Divide top and bottom by $\varphi^k$, and write $r = \psi/\varphi$, so $|r| = 1/\varphi^2 \approx 0.382 < 1$:

$$
\frac{F_{k+1}}{F_k} = \frac{\varphi^{k+1} - \psi^{k+1}}{\varphi^k - \psi^k} = \varphi\,\frac{1 - r^{k+1}}{1 - r^k} \;\longrightarrow\; \varphi = \frac{1 + \sqrt5}{2} \approx 1.618034 .
$$

The error is very regular. Using $\varphi - \psi = \sqrt5$,

$$
F_{k+1} - \varphi F_k = \frac{\varphi^{k+1} - \psi^{k+1} - \varphi^{k+1} + \varphi\psi^k}{\sqrt5} = \psi^k\,\frac{\varphi - \psi}{\sqrt5} = \psi^k, \qquad\text{so}\qquad \frac{F_{k+1}}{F_k} - \varphi = \frac{\psi^k}{F_k} .
$$

The sign of $\psi^k$ alternates, so the ratios overshoot and undershoot $\varphi$ in turn, and the error shrinks by a factor of about $|\psi|/\varphi = 1/\varphi^2 \approx 0.382$ per step.

> **Worked example 2.8: checking the Fibonacci formulas with numbers**
>
> The ratios $F_{k+1}/F_k$ for $k = 1, \ldots, 9$ are $1, 2, 1.5, 1.6667, 1.6, 1.625, 1.6154, 1.6190, 1.6176$: alternately below and above $\varphi = 1.618034$. At $k = 9$ the identity predicts $55/34 - \varphi = \psi^9/34$; indeed $\psi^9 \approx -0.013156$ and $55 - 34\varphi \approx 55 - 55.013156 = -0.013156$.
>
> Binet at $k = 10$: $\varphi^{10} \approx 122.99187$ and $\psi^{10} \approx 0.00813$, so $(\varphi^{10} - \psi^{10})/\sqrt5 \approx 122.98374/2.2360680 = 55.0000$, which is $F_{10}$.
>
> Because $|\psi^k/\sqrt5| < 1/2$ for every $k \ge 0$, $F_k$ is simply $\varphi^k/\sqrt5$ rounded to the nearest integer. For $k = 20$, $\varphi^{20}/\sqrt5 \approx 6765.00003$, and $F_{20} = 6765$.
>
> The matrix identity: $A^5 = \begin{bmatrix} 8 & 5\\ 5 & 3 \end{bmatrix} = \begin{bmatrix} F_6 & F_5\\ F_5 & F_4 \end{bmatrix}$. Taking determinants, $\det(A^5) = (\det A)^5 = -1$, and indeed $8\cdot 3 - 5\cdot 5 = -1$.

What Theorem 2.4 says here: $\lambda_2 = \varphi > 1$, so $A^k$ has no limit; its entries grow without bound. But the growth is governed by a single number. Dividing by $\varphi^k$ removes it: $A^k/\varphi^k = S\,\mathrm{diag}((\psi/\varphi)^k, 1)\,S^{-1} \to S\,\mathrm{diag}(0, 1)\,S^{-1}$, a fixed matrix of rank one. The dominant eigenvalue sets the long-run growth rate and the dominant eigenvector sets the long-run *shape*, $(\varphi, 1)$, which is why consecutive ratios settle at $\varphi$. This is the same idea that makes the long-run growth rate of a linear economic model, or of a population model, its largest eigenvalue.

The figure shows both facts. The left panel plots the ratio $F_{k+1}/F_k$ against $k$, zig-zagging onto the line at $\varphi$. The right panel plots $\ln F_k$ against $k$; the points fall on a straight line of slope $\ln\varphi \approx 0.4812$, the signature of growth by a constant factor $\varphi$ per step.

<!-- visual:f2-3 -->

> **Warning: the golden ratio in technical analysis**
>
> Problem Set 1 remarks that this ratio "occurs widely in nature as well as in the technical analysis of asset prices (e.g., price retracements and target price moves)". Chartists draw "Fibonacci retracement" levels at fractions such as $1/\varphi \approx 0.618$ and $1/\varphi^2 = 1 - 1/\varphi \approx 0.382$ of a prior price move. The mathematics of this section explains where those numbers come from; it says nothing about whether prices respect them. That is an empirical claim, to be tested on data with the statistical tools of later chapters, not a consequence of linear algebra.

## 2.12 Worked case: Markov matrices and the side of the next order

### Stochastic matrices

A square matrix $A = \|a_{ij}\|$ is **stochastic** (or a *Markov matrix*) if all its entries are nonnegative, $a_{ij} \ge 0$, and every column sums to 1: $\sum_i a_{ij} = 1$ for each $j$. In matrix language the column condition is $\mathbf{1}^{\top}A = \mathbf{1}^{\top}$, or equivalently $A^{\top}\mathbf{1} = \mathbf{1}$. (Some books put the probabilities in rows instead; 18.642 uses columns, and so do we.)

### The Markov chain model

The course's model has $m$ possible states $s = 1, \ldots, m$ and a state $S_t$ at each time $t = 0, 1, 2, \ldots$ The **Markov property** says that, given the whole past, the distribution of the next state depends only on the present state: $P[S_{t+1} = i \mid S_t, S_{t-1}, \ldots, S_0] = P[S_{t+1} = i \mid S_t]$. The chain has **stationary transition probabilities** if these do not depend on $t$:

$$
a_{ij} = P(S_{t+1} = i \mid S_t = j) \qquad\text{for all } t .
$$

Column $j$ of $A$ is the distribution of tomorrow's state given that today's is $j$, which is why each column sums to 1. Let $\boldsymbol{\pi}(t)$ be the vector of state probabilities at time $t$, $\pi_j(t) = P(S_t = j)$.

**One step.** The law of total probability splits the event $\{S_{t+1} = i\}$ according to today's state:

$$
\pi_i(t + 1) = P(S_{t+1} = i) = \sum_{j=1}^{m} P(S_{t+1} = i \mid S_t = j)\,P(S_t = j) = \sum_{j=1}^{m} a_{ij}\,\pi_j(t),
$$

which is row $i$ of a matrix-vector product: $\boldsymbol{\pi}(t + 1) = A\boldsymbol{\pi}(t)$. (Problem Set 1, Problem 3(a), asks for exactly this proof, written with $\mathbf{u}_t$ for $\boldsymbol{\pi}(t)$.)

**Many steps.** Then $\boldsymbol{\pi}(t + 2) = A\boldsymbol{\pi}(t + 1) = A[A\boldsymbol{\pi}(t)] = A^2\boldsymbol{\pi}(t)$, and by induction $\boldsymbol{\pi}(t) = A^k\boldsymbol{\pi}(t - k)$ for $k = 1, \ldots, t$; in particular $\boldsymbol{\pi}(t) = A^t\boldsymbol{\pi}_0$, which is Problem 3(b).

**Probabilities stay probabilities.** If $\boldsymbol{\pi}(t)$ has nonnegative entries summing to 1, so does $A\boldsymbol{\pi}(t)$: the entries are sums of products of nonnegative numbers, and $\mathbf{1}^{\top}(A\boldsymbol{\pi}) = (\mathbf{1}^{\top}A)\boldsymbol{\pi} = \mathbf{1}^{\top}\boldsymbol{\pi} = 1$.

The question the lecture poses: does $\lim_{t\to\infty}\boldsymbol{\pi}(t) = \boldsymbol{\pi}^\ast$ exist? A student answers "the stationary distribution", and the lecturer adds "if it exists". A **stationary distribution** is a probability vector with $A\boldsymbol{\pi}^\ast = \boldsymbol{\pi}^\ast$: if the chain starts there it stays there forever. In eigen-language, $\boldsymbol{\pi}^\ast$ is an eigenvector for the eigenvalue 1, scaled so that its entries sum to 1. Another student points out when the limit fails: when the chain is *periodic*, the simplest case being two states that alternate.

> **Theorem 2.5 (eigenvalues of a stochastic matrix)**
>
> Let $A$ be an $m$ by $m$ stochastic matrix. Then (i) $\lambda = 1$ is an eigenvalue of $A$, and (ii) every eigenvalue satisfies $|\lambda| \le 1$.

**Proof of (i).** The column sums say $A^{\top}\mathbf{1} = \mathbf{1}$, so 1 is an eigenvalue of $A^{\top}$ with eigenvector $\mathbf{1}$. A matrix and its transpose have the same characteristic polynomial, since $\det(A^{\top} - \lambda I) = \det\big((A - \lambda I)^{\top}\big) = \det(A - \lambda I)$ (a determinant does not change under transposition). So 1 is also an eigenvalue of $A$. Part (ii) is Exercise 16 (try it first; the proof is in Solution 2.16, and it is a short argument with the largest entry of an eigenvector). ∎

Note that the eigenvector of $A^{\top}$ is the ones vector, but the eigenvector of $A$ for $\lambda = 1$ is something else, the stationary distribution, which we must compute.

### The buy/sell order chain of Problem Set 1

Problem Set 1 (Problems 3 and 4) models the side of successive market orders for one asset in a stationary market. State 1 is a buy order and state 2 a sell order. A buy is followed by a buy with probability 0.8 and by a sell with probability 0.2; a sell is followed by a buy with probability 0.3 and by a sell with probability 0.7. With $a_{ij} = P(X_t = i \mid X_{t-1} = j)$,

$$
A = \begin{bmatrix} 0.8 & 0.3\\ 0.2 & 0.7 \end{bmatrix} \qquad\text{(column 1: after a buy; column 2: after a sell).}
$$

> **Worked example 2.9: where the order flow settles**
>
> (c) Start from a buy, $\mathbf{u}_0 = (1, 0)$. Repeated multiplication gives $\mathbf{u}_1 = (0.8, 0.2)$, $\mathbf{u}_2 = A\mathbf{u}_1 = (0.64 + 0.06,\ 0.16 + 0.14) = (0.7, 0.3)$, then $(0.65, 0.35)$, $(0.625, 0.375)$, $(0.6125, 0.3875)$. These are the five vectors the R loop in the problem set prints. Worked example 2.7 gave the closed form $\mathbf{u}_t = (0.6 + 0.4\cdot 0.5^t,\ 0.4 - 0.4\cdot 0.5^t)$, so the distance from the limit halves every step. The problem asks when R's iteration "converges": the gap $0.4\cdot 0.5^t$ is below $10^{-6}$ from $t = 19$ on ($0.4\cdot 0.5^{18} \approx 1.53\times 10^{-6}$, $0.4\cdot 0.5^{19} \approx 7.6\times 10^{-7}$).
>
> (d) Start from a sell, $\mathbf{u}_0 = (0, 1)$. Then $\mathbf{c} = S^{-1}(0, 1) = (0.2, -0.6)$ and $\mathbf{u}_t = 0.2\,(3, 2) - 0.6\,(0.5)^t(1, -1) = (0.6 - 0.6\cdot 0.5^t,\ 0.4 + 0.6\cdot 0.5^t)$: the sequence $(0.3, 0.7), (0.45, 0.55), (0.525, 0.475), \ldots$ approaches the same limit $(0.6, 0.4)$ from below.
>
> (e) The limit is the stationary distribution. The eigenvector for $\lambda = 1$ is $(3, 2)$; scaled to sum 1 it is $\boldsymbol{\pi}^\ast = (3/5, 2/5) = (0.6, 0.4)$. In the long run 60% of orders are buys and 40% sells. R's `eigen()` returns the same direction scaled to length 1, $(0.8320503, 0.5547002)$; dividing by its sum $1.3867505$ gives $(0.6, 0.4)$ again. So the limit of the iteration, the eigenvector from `eigen()`, and the stationary distribution are one and the same direction, differing only in how they are scaled.
>
> Problem 4(b): the eigenvalues are 1 and 0.5 (Worked example 2.6), distinct, so $A$ is diagonalizable; one eigenvalue equals 1 and the other has modulus less than 1. That is case (c) of Theorem 2.4, and the limit is $A^\infty = \begin{bmatrix} 0.6 & 0.6\\ 0.4 & 0.4 \end{bmatrix} = \boldsymbol{\pi}^\ast\mathbf{1}^{\top}$. Every column is $\boldsymbol{\pi}^\ast$, so $A^\infty\mathbf{u}_0 = \boldsymbol{\pi}^\ast(\mathbf{1}^{\top}\mathbf{u}_0) = \boldsymbol{\pi}^\ast$ for every starting distribution: the chain forgets where it started.

The figure shows parts (c) and (d) together: the buy probability starting from a buy (falling from 1) and starting from a sell (rising from 0), both closing in on 0.6. The right panel plots the distance to 0.6 on a logarithmic scale; each starting point gives a straight line falling by a factor of 2 per step, the eigenvalue 0.5 made visible.

<!-- visual:f2-4 -->

### Every two-state chain

The same analysis works for any two-state chain. Write $a = P(\text{buy} \mid \text{buy})$ and $b = P(\text{buy} \mid \text{sell})$, so

$$
A = \begin{bmatrix} a & b\\ 1 - a & 1 - b \end{bmatrix}, \qquad \mathrm{tr}(A) = 1 + (a - b), \qquad \det(A) = a(1 - b) - b(1 - a) = a - b .
$$

The eigenvalues add to $1 + (a - b)$ and multiply to $a - b$, so they are $1$ and $\lambda_2 = a - b$. The stationary distribution solves $(A - I)\boldsymbol{\pi} = \mathbf{0}$ with $\pi_1 + \pi_2 = 1$; the first row gives $(a - 1)\pi_1 + b(1 - \pi_1) = 0$, so

$$
\pi_1^\ast = \frac{b}{1 - a + b}, \qquad \pi_2^\ast = \frac{1 - a}{1 - a + b}, \qquad \pi_1(t) = \pi_1^\ast + \big(\pi_1(0) - \pi_1^\ast\big)(a - b)^t .
$$

The last formula follows from Section 2.9, because the other eigenvector is $(1, -1)$ and so the deviation from $\boldsymbol{\pi}^\ast$ is multiplied by $\lambda_2 = a - b$ every step. For Problem Set 1, $a = 0.8$ and $b = 0.3$ give $\lambda_2 = 0.5$ and $\pi_1^\ast = 0.3/0.5 = 0.6$, as before.

The formula shows exactly when things go wrong, matching the class discussion.

- If $a = 1$ and $b = 0$, then $A = I$: the chain never leaves its starting state, $\lambda_2 = 1$ is a repeated eigenvalue, every distribution is stationary, and the limit depends on the start. The formula's denominator $1 - a + b$ is 0, signalling this.
- If $a = 0$ and $b = 1$, the chain alternates deterministically: $\lambda_2 = -1$, and $\pi_1(t)$ flips between two values forever (unless it starts at the stationary distribution $(1/2, 1/2)$, which it then never leaves). This is the periodic case; it is case (a) of Theorem 2.4.
- In every other case $|a - b| < 1$, the deviation dies away geometrically, and the chain converges to $\boldsymbol{\pi}^\ast$ from any start. In particular this holds whenever every entry of $A$ is positive, the condition the lecturer mentions; Section 2.14 explains it in general.

Try it in the interactive: set the two transition probabilities and the starting buy probability, and watch the trajectory, the eigenvalue $a - b$ and the stationary distribution update together. Push $a$ toward 0 and $b$ toward 1 to see the oscillation slow its decay; then set them exactly to 0 and 1 and the convergence disappears.

<!-- visual:i2-2 -->

Applications go far beyond order flow: credit-rating migration matrices, regime-switching models of volatility, and the random walks of Chapter 5 are all Markov chains, and Chapter 5 develops the probability theory (n-step transition probabilities, classification of states) that this section only touches.

## 2.13 Symmetric matrices, quadratic forms and covariance

### The problem: the risk of a portfolio

Let $X_1, \ldots, X_n$ be the random returns of $n$ assets over some horizon, collected in the random vector $\mathbf{X}$, and hold weights $\mathbf{w} = (w_1, \ldots, w_n)$. The portfolio return is $Y = w_1X_1 + \cdots + w_nX_n = \mathbf{w}^{\top}\mathbf{X}$. Its variance, the usual first measure of risk, depends not only on how much each asset varies but on how they vary *together*. Linear algebra packages all of that into one symmetric matrix, and the eigenvalues of that matrix reveal the riskiest and safest directions in which a portfolio can point.

### The key theorem for symmetric matrices

The course's slides call the following the "Key Theorem".

> **Theorem 2.6 (real symmetric matrices)**
>
> Let $A$ be a real symmetric $n$ by $n$ matrix. Then (i) all eigenvalues of $A$ are real; (ii) eigenvectors for distinct eigenvalues are orthogonal; (iii) $A$ is orthonormally diagonalizable: $A = Q\Lambda Q^{\top}$, where $\Lambda = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$ and the columns $\mathbf{q}_1, \ldots, \mathbf{q}_n$ of $Q$ are eigenvectors with $\mathbf{q}_i^{\top}\mathbf{q}_j = \delta_{ij}$ (1 if $i = j$, 0 otherwise), so $Q^{\top}Q = I$ and $Q^{-1} = Q^{\top}$.

The course writes $S$ for $Q$ and states $S^{\top} = S^{-1}$; we use $Q$ to flag the extra property. A square matrix with $Q^{\top}Q = I$ is called **orthogonal**. It preserves lengths, $\|Q\mathbf{x}\|^2 = \mathbf{x}^{\top}Q^{\top}Q\mathbf{x} = \|\mathbf{x}\|^2$: it rotates (or reflects) without stretching.

**Proof of (i).** Let $A\mathbf{z} = \lambda\mathbf{z}$ with $\mathbf{z} \ne \mathbf{0}$, allowing complex $\lambda$ and $\mathbf{z}$, and let a bar denote complex conjugation. Because $A$ is real, conjugating gives $A\bar{\mathbf{z}} = \bar\lambda\bar{\mathbf{z}}$. Compute the number $\bar{\mathbf{z}}^{\top}A\mathbf{z}$ in two ways. First, $\bar{\mathbf{z}}^{\top}(A\mathbf{z}) = \lambda\,\bar{\mathbf{z}}^{\top}\mathbf{z}$. Second, using $A^{\top} = A$, $\bar{\mathbf{z}}^{\top}A\mathbf{z} = (A^{\top}\bar{\mathbf{z}})^{\top}\mathbf{z} = (A\bar{\mathbf{z}})^{\top}\mathbf{z} = \bar\lambda\,\bar{\mathbf{z}}^{\top}\mathbf{z}$. Now $\bar{\mathbf{z}}^{\top}\mathbf{z} = |z_1|^2 + \cdots + |z_n|^2 > 0$, so $\lambda = \bar\lambda$: $\lambda$ is real. ∎

**Proof of (ii).** Let $A\mathbf{v}_1 = \lambda_1\mathbf{v}_1$ and $A\mathbf{v}_2 = \lambda_2\mathbf{v}_2$ with $\lambda_1 \ne \lambda_2$. Then $\lambda_1(\mathbf{v}_1\cdot\mathbf{v}_2) = (A\mathbf{v}_1)^{\top}\mathbf{v}_2 = \mathbf{v}_1^{\top}A^{\top}\mathbf{v}_2 = \mathbf{v}_1^{\top}A\mathbf{v}_2 = \lambda_2(\mathbf{v}_1\cdot\mathbf{v}_2)$. So $(\lambda_1 - \lambda_2)(\mathbf{v}_1\cdot\mathbf{v}_2) = 0$, and since $\lambda_1 \ne \lambda_2$, $\mathbf{v}_1\cdot\mathbf{v}_2 = 0$. ∎

**About (iii).** If the eigenvalues are distinct, (ii) gives $n$ mutually orthogonal eigenvectors, and dividing each by its length makes them orthonormal, so (iii) follows. When eigenvalues repeat, one must still show that each repeated eigenvalue has as many independent eigenvectors as its multiplicity; that is true for symmetric matrices (it is the *spectral theorem*, proved by induction on $n$ in any linear algebra text), but neither the course slides nor this chapter prove it.

Writing $Q\Lambda Q^{\top}$ column by column gives the **spectral decomposition**, a sum of rank-one pieces, one per eigenvalue:

$$
A = \lambda_1\mathbf{q}_1\mathbf{q}_1^{\top} + \lambda_2\mathbf{q}_2\mathbf{q}_2^{\top} + \cdots + \lambda_n\mathbf{q}_n\mathbf{q}_n^{\top} .
$$

### Quadratic forms and definiteness

For a symmetric $A$, the function $\mathbf{x} \mapsto \mathbf{x}^{\top}A\mathbf{x} = \sum_i\sum_j a_{ij}x_ix_j$ is a **quadratic form**: every term has degree two. In two variables, $\begin{bmatrix} x_1 & x_2\end{bmatrix}\begin{bmatrix} a & b\\ b & c\end{bmatrix}\begin{bmatrix} x_1\\ x_2\end{bmatrix} = ax_1^2 + 2bx_1x_2 + cx_2^2$.

**Definitions.** A symmetric matrix $A$ is **positive definite** if $\mathbf{x}^{\top}A\mathbf{x} > 0$ for every $\mathbf{x} \ne \mathbf{0}$, and **positive semidefinite** if $\mathbf{x}^{\top}A\mathbf{x} \ge 0$ for every $\mathbf{x}$.

> **Theorem 2.7 (definiteness from eigenvalues)**
>
> A real symmetric matrix is positive definite exactly when all its eigenvalues are positive, and positive semidefinite exactly when all are nonnegative. Moreover, for every $\mathbf{x} \ne \mathbf{0}$, $\lambda_{\min} \le \mathbf{x}^{\top}A\mathbf{x}/\mathbf{x}^{\top}\mathbf{x} \le \lambda_{\max}$, with equality at the corresponding eigenvectors.

**Proof.** Write $A = Q\Lambda Q^{\top}$ and change coordinates with $\mathbf{y} = Q^{\top}\mathbf{x}$; since $Q$ is orthogonal, $\mathbf{x} = Q\mathbf{y}$, $\|\mathbf{y}\| = \|\mathbf{x}\|$, and $\mathbf{y} = \mathbf{0}$ only when $\mathbf{x} = \mathbf{0}$. Then

$$
\mathbf{x}^{\top}A\mathbf{x} = \mathbf{x}^{\top}Q\Lambda Q^{\top}\mathbf{x} = \mathbf{y}^{\top}\Lambda\mathbf{y} = \lambda_1y_1^2 + \lambda_2y_2^2 + \cdots + \lambda_ny_n^2 .
$$

If every $\lambda_i > 0$, this is positive whenever $\mathbf{y} \ne \mathbf{0}$. Conversely, taking $\mathbf{x} = \mathbf{q}_i$ gives $\mathbf{x}^{\top}A\mathbf{x} = \lambda_i$, which must then be positive. The semidefinite case is identical with $\ge$. For the bounds, $\lambda_{\min}(y_1^2 + \cdots + y_n^2) \le \sum\lambda_iy_i^2 \le \lambda_{\max}(y_1^2 + \cdots + y_n^2)$, and $y_1^2 + \cdots + y_n^2 = \mathbf{x}^{\top}\mathbf{x}$. ∎

For 2 by 2 matrices there is a quick test: $\begin{bmatrix} a & b\\ b & c\end{bmatrix}$ is positive definite exactly when $a > 0$ and $ac - b^2 > 0$. (If both hold, then $c > 0$ too, so the eigenvalues have positive product $ac - b^2$ and positive sum $a + c$, and both are positive. Conversely, positive eigenvalues give $\det > 0$, and $a = \mathbf{e}_1^{\top}A\mathbf{e}_1 > 0$.)

The geometry: when $A$ is positive definite, each level set $\mathbf{x}^{\top}A\mathbf{x} = c$ (with $c > 0$) is an ellipse (an ellipsoid in higher dimensions) whose axes point along the eigenvectors, with semi-axis length $\sqrt{c/\lambda_i}$ along $\mathbf{q}_i$. A large eigenvalue means a short axis: the form grows fast in that direction.

### The covariance matrix is symmetric and positive semidefinite

For a random vector $\mathbf{X}$ with mean vector $\boldsymbol{\mu} = E[\mathbf{X}]$, the **covariance matrix** is

$$
\Sigma = E\big[(\mathbf{X} - \boldsymbol{\mu})(\mathbf{X} - \boldsymbol{\mu})^{\top}\big], \qquad \Sigma_{ij} = \sigma_{ij} = E[(X_i - \mu_i)(X_j - \mu_j)] = \mathrm{Cov}(X_i, X_j) .
$$

Here $(\mathbf{X} - \boldsymbol{\mu})$ is $n$ by 1 and its transpose is 1 by $n$, so their product is $n$ by $n$, and the expectation is taken entry by entry, as the lecturer explains in Lecture 4. The diagonal entries are the variances $\sigma_{ii} = \mathrm{Var}(X_i)$, and $\Sigma$ is symmetric because $\mathrm{Cov}(X_i, X_j) = \mathrm{Cov}(X_j, X_i)$. Chapter 4 develops expectation, variance and covariance; here we need only that expectation is linear, so constants can be moved outside it.

For the portfolio $Y = \mathbf{w}^{\top}\mathbf{X}$: $E[Y] = \mathbf{w}^{\top}\boldsymbol{\mu}$, and, pulling the constant vectors out of the expectation on both sides,

$$
\mathrm{Var}(Y) = E\big[(\mathbf{w}^{\top}\mathbf{X} - \mathbf{w}^{\top}\boldsymbol{\mu})^2\big] = E\big[\mathbf{w}^{\top}(\mathbf{X} - \boldsymbol{\mu})(\mathbf{X} - \boldsymbol{\mu})^{\top}\mathbf{w}\big] = \mathbf{w}^{\top}\Sigma\,\mathbf{w} = \sum_{i=1}^{n}\sum_{j=1}^{n} w_iw_j\sigma_{ij} .
$$

The middle step writes the square of the number $\mathbf{w}^{\top}(\mathbf{X} - \boldsymbol{\mu})$ as that number times its own transpose, $(\mathbf{X} - \boldsymbol{\mu})^{\top}\mathbf{w}$. Since a variance is never negative, $\mathbf{w}^{\top}\Sigma\mathbf{w} \ge 0$ for every $\mathbf{w}$: **every covariance matrix is positive semidefinite**, and by Theorem 2.7 its eigenvalues are real and nonnegative. This is the argument the lecturer gives in Lecture 4, and Problem Set 2 (Problem 3) asks for it as an exercise; Chapter 8 builds principal component analysis on it. The same holds for a *sample* covariance matrix computed from data, $\frac{1}{T-1}X_c^{\top}X_c$ with $X_c$ the $T$ by $n$ matrix of demeaned returns, because $\mathbf{w}^{\top}X_c^{\top}X_c\mathbf{w} = \|X_c\mathbf{w}\|^2 \ge 0$; the Lecture 9 slides call it "symmetric, real, and positive semi-definite by construction".

$\Sigma$ is positive definite unless some nonzero portfolio has zero variance, that is, unless some combination of the assets is riskless (for example, when one asset is an exact copy of a combination of the others).

**Diversification.** The lecturer works the simplest case in Lecture 4. If the $n$ assets are uncorrelated ($\sigma_{ij} = 0$ for $i \ne j$) with a common variance $\sigma^2$, and $w_i = 1/n$, then only the diagonal terms survive: $\mathrm{Var}(Y) = \sum_i (1/n)^2\sigma^2 = n\cdot\sigma^2/n^2 = \sigma^2/n$. Equal weighting over uncorrelated assets divides the variance by $n$.

> **Worked example 2.10: the risk geometry of two assets**
>
> Two assets have annual return variances 0.05 and 0.08 and covariance 0.02, so $\Sigma = \begin{bmatrix} 0.05 & 0.02\\ 0.02 & 0.08\end{bmatrix}$. Their volatilities (standard deviations) are $\sqrt{0.05} \approx 22.36\%$ and $\sqrt{0.08} \approx 28.28\%$, and their correlation is $0.02/\sqrt{0.05\cdot 0.08} = 0.02/\sqrt{0.004} \approx 0.3162$.
>
> Positive definite? $0.05 > 0$ and $\det\Sigma = 0.004 - 0.0004 = 0.0036 > 0$: yes.
>
> Equal weights $\mathbf{w} = (0.5, 0.5)$: $\mathbf{w}^{\top}\Sigma\mathbf{w} = 0.25\cdot 0.05 + 2\cdot 0.25\cdot 0.02 + 0.25\cdot 0.08 = 0.0125 + 0.01 + 0.02 = 0.0425$, a volatility of $\sqrt{0.0425} \approx 20.62\%$, below that of either asset alone.
>
> Eigenvalues: trace 0.13 and determinant 0.0036 give $\lambda^2 - 0.13\lambda + 0.0036 = 0$, so $\lambda = (0.13 \pm \sqrt{0.0169 - 0.0144})/2 = (0.13 \pm 0.05)/2$: $\lambda_1 = 0.09$ and $\lambda_2 = 0.04$. Eigenvectors: for 0.09, $\Sigma - 0.09I = \begin{bmatrix} -0.04 & 0.02\\ 0.02 & -0.01\end{bmatrix}$ gives $\mathbf{q}_1 = (1, 2)/\sqrt5$; for 0.04, $\Sigma - 0.04I = \begin{bmatrix} 0.01 & 0.02\\ 0.02 & 0.04\end{bmatrix}$ gives $\mathbf{q}_2 = (2, -1)/\sqrt5$. They are orthogonal: $2 - 2 = 0$, as Theorem 2.6 promises.
>
> Spectral decomposition check: $0.09\cdot\frac15\begin{bmatrix} 1 & 2\\ 2 & 4\end{bmatrix} + 0.04\cdot\frac15\begin{bmatrix} 4 & -2\\ -2 & 1\end{bmatrix} = \begin{bmatrix} 0.018 + 0.032 & 0.036 - 0.016\\ 0.036 - 0.016 & 0.072 + 0.008\end{bmatrix} = \Sigma$.
>
> Interpretation: among weight vectors of length 1, the riskiest is $\mathbf{q}_1$, long both assets with twice as much of the second (variance 0.09), and the least risky is $\mathbf{q}_2$, long the first and short the second (variance 0.04), a hedge. The equal-weight vector $(0.5, 0.5)$ has length $1/\sqrt2$, and its variance 0.0425 lies between $0.04/2$ and $0.09/2$, as Theorem 2.7 requires.

The figure draws the level curves $\mathbf{w}^{\top}\Sigma\mathbf{w} = c$ in the plane of weights $(w_1, w_2)$: nested ellipses whose long axes lie along $\mathbf{q}_2$ (the safe direction, where variance grows slowly) and short axes along $\mathbf{q}_1$. The dashed line $w_1 + w_2 = 1$ is the set of fully invested portfolios. It touches the ellipse $c = 0.04$ at $(2/3, 1/3)$, which is therefore the fully invested portfolio of least variance (Exercise 17 confirms this with calculus). The value 0.04 happens to equal $\lambda_2$ for these particular numbers; that is a coincidence, and the minimizing weights $(2/3, 1/3)$ are not an eigenvector. Chapter 11 takes up portfolio optimization properly.

<!-- visual:f2-5 -->

Not every symmetric matrix can be a covariance matrix. Exercise 17 shows a symmetric matrix with a negative eigenvalue; it would assign a negative variance to some portfolio, so no random vector has it as its covariance. When covariance matrices are estimated or adjusted by hand, checking that the eigenvalues are nonnegative is a basic sanity test.

## 2.14 The singular value decomposition and the Perron–Frobenius theorem

The course's linear algebra notes end with two theorems. The first extends diagonalization to every matrix, square or not; the second explains why positive matrices, and the Markov chains built from them, behave so well.

### The singular value decomposition

> **Theorem 2.8 (singular value decomposition, SVD)**
>
> Every real $m$ by $n$ matrix $A$ can be written $A = U\Sigma V^{\top}$, where $U$ is an $m$ by $m$ orthogonal matrix, $V$ is an $n$ by $n$ orthogonal matrix, and $\Sigma$ is an $m$ by $n$ matrix that is zero off its main diagonal, with diagonal entries $\sigma_1 \ge \sigma_2 \ge \cdots \ge 0$.

(The letter $\Sigma$ here is the course's notation for the diagonal factor; it is not a covariance matrix. Context always tells which is meant.) The numbers $\sigma_j$ are the **singular values** of $A$: by definition, the square roots of the eigenvalues of $A^{\top}A$. The number of positive ones is the rank $r$.

**Proof (following the course, for $m \ge n$).** The matrix $A^{\top}A$ is $n$ by $n$ and symmetric, since $(A^{\top}A)^{\top} = A^{\top}A^{\top\top} = A^{\top}A$. It is positive semidefinite: $\mathbf{x}^{\top}A^{\top}A\mathbf{x} = \|A\mathbf{x}\|^2 \ge 0$. The same identity shows that $A^{\top}A\mathbf{x} = \mathbf{0}$ forces $A\mathbf{x} = \mathbf{0}$, so $A^{\top}A$ and $A$ have the same null space and hence the same rank $r$. By Theorem 2.6 choose orthonormal eigenvectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$ of $A^{\top}A$, with eigenvalues $\sigma_1^2 \ge \cdots \ge \sigma_r^2 > 0$ for the first $r$ and 0 for the rest. For $j \le r$ define $\mathbf{u}_j = A\mathbf{v}_j/\sigma_j$. These are orthonormal:

$$
\mathbf{u}_i^{\top}\mathbf{u}_j = \frac{1}{\sigma_i\sigma_j}\mathbf{v}_i^{\top}A^{\top}A\mathbf{v}_j = \frac{1}{\sigma_i\sigma_j}\mathbf{v}_i^{\top}(\sigma_j^2\mathbf{v}_j) = \frac{\sigma_j}{\sigma_i}\,\mathbf{v}_i^{\top}\mathbf{v}_j = \delta_{ij} .
$$

For $j > r$, $\|A\mathbf{v}_j\|^2 = \mathbf{v}_j^{\top}A^{\top}A\mathbf{v}_j = 0$, so $A\mathbf{v}_j = \mathbf{0}$. Complete $\mathbf{u}_1, \ldots, \mathbf{u}_r$ to an orthonormal basis $\mathbf{u}_1, \ldots, \mathbf{u}_m$ of $\mathbb{R}^m$ and set $U = [\,\mathbf{u}_1\ \cdots\ \mathbf{u}_m\,]$, $V = [\,\mathbf{v}_1\ \cdots\ \mathbf{v}_n\,]$. Column $j$ of $AV$ is $A\mathbf{v}_j$, which is $\sigma_j\mathbf{u}_j$ for $j \le r$ and $\mathbf{0}$ otherwise, and $U^{\top}\mathbf{u}_j = \mathbf{e}_j$ by orthonormality. So $U^{\top}AV$ has $\sigma_j$ in position $(j, j)$ for $j \le r$ and zeros elsewhere: it is $\Sigma$. Finally $A = (UU^{\top})A(VV^{\top}) = U(U^{\top}AV)V^{\top} = U\Sigma V^{\top}$. ∎

Multiplying out, only the first $r$ columns of $U$ and $V$ matter:

$$
A = \sigma_1\mathbf{u}_1\mathbf{v}_1^{\top} + \sigma_2\mathbf{u}_2\mathbf{v}_2^{\top} + \cdots + \sigma_r\mathbf{u}_r\mathbf{v}_r^{\top},
$$

a sum of $r$ rank-one matrices, the decomposition the lecturer highlights in Lecture 4. Keeping only the first few terms gives the best low-rank approximation of a data matrix, which is the engine of dimension reduction: if the variation in a matrix of returns is concentrated in a subspace of dimension 2 or 3, the SVD finds that subspace. The lecturer's geometric reading: $V^{\top}$ rotates the coordinate axes, $\Sigma$ stretches or squeezes along them, and $U$ places the result in the output space. That is also why $\max_{\|\mathbf{v}\| = 1}\|A\mathbf{v}\| = \sigma_1$, as claimed in Section 2.8: $\|A\mathbf{v}\|^2 = \mathbf{v}^{\top}A^{\top}A\mathbf{v}$ is at most the largest eigenvalue $\sigma_1^2$ of $A^{\top}A$, by Theorem 2.7.

> **Worked example 2.11: the SVD of a 2 by 2 matrix, and the stretch that eigenvalues miss**
>
> Let $A = \begin{bmatrix} 3 & 0\\ 4 & 5\end{bmatrix}$. Then $A^{\top}A = \begin{bmatrix} 3 & 4\\ 0 & 5\end{bmatrix}\begin{bmatrix} 3 & 0\\ 4 & 5\end{bmatrix} = \begin{bmatrix} 25 & 20\\ 20 & 25\end{bmatrix}$, with eigenvalues $45$ (eigenvector $\mathbf{v}_1 = (1, 1)/\sqrt2$) and $5$ (eigenvector $\mathbf{v}_2 = (1, -1)/\sqrt2$). So $\sigma_1 = \sqrt{45} = 3\sqrt5 \approx 6.7082$ and $\sigma_2 = \sqrt5 \approx 2.2361$.
>
> Left vectors: $\mathbf{u}_1 = A\mathbf{v}_1/\sigma_1 = (3, 9)/(\sqrt2\cdot 3\sqrt5) = (1, 3)/\sqrt{10}$ and $\mathbf{u}_2 = A\mathbf{v}_2/\sigma_2 = (3, -1)/(\sqrt2\cdot\sqrt5) = (3, -1)/\sqrt{10}$. They are orthonormal: $3 - 3 = 0$ and each has length 1.
>
> Rank-one pieces: $\sigma_1\mathbf{u}_1\mathbf{v}_1^{\top} = \frac{3\sqrt5}{\sqrt{20}}\begin{bmatrix} 1 & 1\\ 3 & 3\end{bmatrix} = \begin{bmatrix} 1.5 & 1.5\\ 4.5 & 4.5\end{bmatrix}$ and $\sigma_2\mathbf{u}_2\mathbf{v}_2^{\top} = \frac{\sqrt5}{\sqrt{20}}\begin{bmatrix} 3 & -3\\ -1 & 1\end{bmatrix} = \begin{bmatrix} 1.5 & -1.5\\ -0.5 & 0.5\end{bmatrix}$. Their sum is $\begin{bmatrix} 3 & 0\\ 4 & 5\end{bmatrix} = A$.
>
> Checks: $\sigma_1\sigma_2 = 3\sqrt5\cdot\sqrt5 = 15 = |\det A|$. The eigenvalues of $A$ (triangular) are 3 and 5, but the maximum stretch is $\sigma_1 \approx 6.708$, attained at $\mathbf{v}_1$: $\|A(1, 1)/\sqrt2\| = \|(3, 9)\|/\sqrt2 = \sqrt{90}/\sqrt2 = \sqrt{45}$.

### The Perron–Frobenius theorem

A **positive matrix** has every entry strictly positive. Scenario price matrices are positive, and a Markov matrix in which every transition is possible is positive. Such matrices have a dominant eigenvalue with a positive eigenvector, and this is the reason Markov chains with all transitions possible converge. Write $\mathbf{x} \ge \mathbf{0}$ when every entry of $\mathbf{x}$ is $\ge 0$, $\mathbf{x} > \mathbf{0}$ when every entry is $> 0$, and $|\mathbf{z}|$ for the vector of absolute values $(|z_1|, \ldots, |z_n|)$.

> **Theorem 2.9 (Perron–Frobenius, for positive matrices)**
>
> Let $A$ be an $n$ by $n$ matrix with every $a_{ij} > 0$. Then there is a real eigenvalue $\lambda_0 > 0$ such that (i) it has an eigenvector $\mathbf{x} > \mathbf{0}$; (ii) every other eigenvalue $\lambda$ (real or complex) satisfies $|\lambda| < \lambda_0$; (iii) $\lambda_0$ has only one independent eigenvector: every eigenvector for $\lambda_0$ is a multiple of $\mathbf{x}$.

**Proof.** We follow the structure of the course's proof and fill two steps it leaves brief.

*Step 0: the candidate.* Let $T$ be the set of numbers $t \ge 0$ for which some nonzero $\mathbf{x} \ge \mathbf{0}$ satisfies $A\mathbf{x} \ge t\mathbf{x}$ (entry by entry). As the course notes, $t = \min_j a_{jj}$ is in $T$ for every such $\mathbf{x}$, because $(A\mathbf{x})_i = \sum_j a_{ij}x_j \ge a_{ii}x_i \ge (\min_j a_{jj})x_i$. And $T$ is bounded: if $A\mathbf{x} \ge t\mathbf{x}$ and $x_i$ is the largest entry of $\mathbf{x}$ (so $x_i > 0$), then $tx_i \le (A\mathbf{x})_i \le (\sum_j a_{ij})x_i$, so $t$ is at most the largest row sum. Let $t_{\max} = \sup T > 0$. The supremum is attained: choose $t_k \in T$ with $t_k \to t_{\max}$ and vectors $\mathbf{x}_k \ge \mathbf{0}$, scaled to have entries summing to 1, with $A\mathbf{x}_k \ge t_k\mathbf{x}_k$. These vectors lie in a closed bounded set, so some subsequence converges to a vector $\mathbf{x} \ge \mathbf{0}$ whose entries sum to 1 (so $\mathbf{x} \ne \mathbf{0}$), and passing to the limit in the inequality gives $A\mathbf{x} \ge t_{\max}\mathbf{x}$ (the Bolzano–Weierstrass theorem; the course omits this step).

*Step 1: $t_{\max}$ is an eigenvalue with a positive eigenvector.* Take $\mathbf{x} \ge \mathbf{0}$, nonzero, with $A\mathbf{x} \ge t_{\max}\mathbf{x}$, and suppose equality fails, so $\mathbf{y} = A\mathbf{x} - t_{\max}\mathbf{x}$ is $\ge \mathbf{0}$ and nonzero. Because every entry of $A$ is positive, $A\mathbf{y} > \mathbf{0}$ strictly, which reads $A(A\mathbf{x}) > t_{\max}(A\mathbf{x})$. A strict inequality in finitely many entries leaves room: for some small $\varepsilon > 0$, $A(A\mathbf{x}) \ge (t_{\max} + \varepsilon)(A\mathbf{x})$, so $t_{\max} + \varepsilon \in T$ (using the vector $A\mathbf{x} \ge \mathbf{0}$), contradicting the definition of $t_{\max}$. Hence $A\mathbf{x} = t_{\max}\mathbf{x}$. Moreover $\mathbf{x} = A\mathbf{x}/t_{\max} > \mathbf{0}$, since $A\mathbf{x} > \mathbf{0}$ for any nonzero $\mathbf{x} \ge \mathbf{0}$. Set $\lambda_0 = t_{\max}$.

*Step 2: no eigenvalue is larger in modulus.* Let $A\mathbf{z} = \lambda\mathbf{z}$, with $\lambda$ and $\mathbf{z}$ possibly complex. By the triangle inequality, $|\lambda||z_i| = |\sum_j a_{ij}z_j| \le \sum_j a_{ij}|z_j|$ for each $i$, that is, $A|\mathbf{z}| \ge |\lambda||\mathbf{z}|$. So $|\lambda| \in T$ and $|\lambda| \le \lambda_0$. For the *strict* inequality the course's slides stop here; here is the missing step. If $|\lambda| = \lambda_0$, then $|\mathbf{z}|$ attains the supremum, and Step 1 applied to it gives $A|\mathbf{z}| = \lambda_0|\mathbf{z}|$, so every triangle inequality above is an equality. With all $a_{ij} > 0$, $|\sum_j a_{ij}z_j| = \sum_j a_{ij}|z_j|$ forces all the complex numbers $z_j$ to point in the same direction: $\mathbf{z} = e^{i\theta}|\mathbf{z}|$ for one angle $\theta$. Then $\lambda\mathbf{z} = A\mathbf{z} = e^{i\theta}A|\mathbf{z}| = e^{i\theta}\lambda_0|\mathbf{z}| = \lambda_0\mathbf{z}$, so $\lambda = \lambda_0$. Every *other* eigenvalue therefore has $|\lambda| < \lambda_0$.

*Step 3: only one independent eigenvector.* Suppose $\mathbf{y}$ is a real eigenvector for $\lambda_0$ that is not a multiple of the positive eigenvector $\mathbf{x}$. (A complex eigenvector has real and imaginary parts that are real eigenvectors, so real ones suffice.) Replacing $\mathbf{y}$ by $-\mathbf{y}$ if needed, some entry $y_i > 0$. Let $c = \min\{x_i/y_i : y_i > 0\}$ and $\mathbf{w} = \mathbf{x} - c\mathbf{y}$. Then $\mathbf{w}$ is an eigenvector for $\lambda_0$ or zero; it is $\ge \mathbf{0}$ by the choice of $c$; it has a zero entry (where the minimum is attained); and it is not zero, because $\mathbf{y}$ is not a multiple of $\mathbf{x}$. But then $\mathbf{w} = A\mathbf{w}/\lambda_0 > \mathbf{0}$, contradicting the zero entry. So every eigenvector for $\lambda_0$ is a multiple of $\mathbf{x}$. (The course argues the same point with the difference of two unit eigenvectors. The stronger statement that $\lambda_0$ is a simple root of the characteristic polynomial is also true, but needs more work and is not proved here. For the chapter's applications it is not needed: our $2$ by $2$ examples have two distinct eigenvalues, and for a symmetric matrix the two notions of multiplicity agree.) ∎

A quick example: $A = \begin{bmatrix} 1 & 2\\ 3 & 2\end{bmatrix}$ has trace 3 and determinant $-4$, so its eigenvalues are 4 and $-1$. The dominant one, $\lambda_0 = 4$, has eigenvector $(2, 3) > \mathbf{0}$ (check: $A(2, 3) = (8, 12)$), and the other has $|-1| < 4$.

### Back to the Markov chain

Problem Set 1 (Problem 4(c)) asks how the stationary distribution of the buy/sell chain connects to this theorem. Every entry of $A = \begin{bmatrix} 0.8 & 0.3\\ 0.2 & 0.7\end{bmatrix}$ is positive, so Perron–Frobenius applies. By Theorem 2.5, 1 is an eigenvalue and no eigenvalue exceeds 1 in modulus, so the dominant eigenvalue is $\lambda_0 = 1$. The theorem then says three things at once: the eigenvector for 1 can be chosen positive, so it can be scaled into a genuine probability vector, the stationary distribution $(0.6, 0.4)$; it is unique, because the eigenvalue 1 has only one independent eigenvector; and every other eigenvalue (here 0.5) is strictly inside the unit circle; since the two eigenvalues 1 and 0.5 are distinct, $A$ is diagonalizable (Theorem 2.3), so by Theorem 2.4 the chain converges to that distribution from every starting point.

The lecturer's remark in Lecture 2 extends this. It is enough that *some power* $A^k$ has all entries positive (such chains are called *regular*): apply the theorem to $A^k$, whose eigenvalues are the $\lambda^k$. The alternating chain $\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ fails this test, since its powers alternate between itself and $I$ and always contain zeros; that is exactly why it never settles down. The same theorem reappears in Chapter 8: a covariance matrix whose entries are all positive has a largest eigenvalue with a single independent eigenvector, which is positive, a "market factor" in which every asset moves the same way (Problem Set 2, Problem 3).

## 2.15 Exercises

The exercises run from routine computation to proofs. Several are adapted from Problem Sets 1 and 2 of the course; the Sources section lists which. Exercises 8, 13, 16 and 17 complete arguments that the chapter left open.

1. **(Computation and concept)** A portfolio holds cash and two stocks. Tonight's prices are $\mathbf{p}(t) = (1, 40, 25)$ (asset 0 is cash) and the holdings are $\mathbf{q}(t) = (100, 5, 8)$. (a) Find the value $V_t$. (b) The manager sells 3 shares of stock 1 and spends exactly the proceeds on stock 2. Write the trade vector $\boldsymbol{\Delta}(t)$, check that it is self-financing, and give $\mathbf{q}(t + 1)$. (c) Tomorrow's prices are $\mathbf{p}(t + 1) = (1, 42, 24)$. Compute the PnL with the new holdings, check it by revaluing the portfolio, and compare with the PnL the old holdings would have earned. (d) Explain why a backtest may not choose $\mathbf{q}(t + 1)$ after looking at $\mathbf{p}(t + 1)$.
2. **(Computation)** Two demeaned return series over four days are $\mathbf{a} = (1, -2, 3, -2)$ and $\mathbf{b} = (2, -1, -1, 0)$. (a) Compute $\mathbf{a}\cdot\mathbf{b}$, both norms, the correlation $\cos\theta$ and the angle $\theta$. (b) Let $\mathbf{c} = \mathbf{b} - \frac{\mathbf{a}\cdot\mathbf{b}}{\mathbf{a}\cdot\mathbf{a}}\,\mathbf{a}$. Compute $\mathbf{c}$ and verify that it is orthogonal to $\mathbf{a}$. What does this subtraction remove from $\mathbf{b}$?
3. **(Concept)** (a) Are $\mathbf{v}_1 = (1, 1, 1)$, $\mathbf{v}_2 = (1, 2, 3)$ and $\mathbf{v}_3 = (2, 3, 4)$ linearly independent? What is the dimension of their span? (b) With prices $\mathbf{p} = (1, 50, 20)$ for cash and two stocks, find a basis for the vector space of zero-cost portfolios $\{\mathbf{d}: \mathbf{d}\cdot\mathbf{p} = 0\}$, state its dimension, and write the pair trade $\mathbf{d} = (0, 2, -5)$ in that basis.
4. **(Computation)** Let $A = \begin{bmatrix} 2 & 1\\ 1 & 3\\ 0 & -1\end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 & 2\\ -1 & 1 & 1\end{bmatrix}$. (a) Compute $AB$ and $BA$ and state their sizes. (b) Verify $(AB)^{\top} = B^{\top}A^{\top}$ directly. (c) Compare the traces of $AB$ and $BA$.
5. **(Application)** One period, two scenarios (down, up). A bond costs 100 and pays 105 in both scenarios; a stock costs 50 and is worth 40 (down) or 65 (up). (a) Find the portfolio of bonds and shares that replicates a put option with strike 55, which pays $\max(55 - S_T, 0)$, and its cost. (b) Do the same for a call with strike 55. (c) Verify that call price minus put price equals $S_0 - 55\cdot 100/105$, and explain this identity using linearity.
6. **(Computation and concept)** Let $A = \begin{bmatrix} 1 & 2 & 1\\ 2 & 4 & 0\\ 3 & 6 & 1\end{bmatrix}$. (a) Find the rank of $A$ and a basis of its null space, and check the rank–nullity theorem. (b) Solve $A\mathbf{x} = (2, 4, 6)$ completely. (c) Show that $A\mathbf{x} = (1, 0, 0)$ has no solution, and find the condition on $(b_1, b_2, b_3)$ for $A\mathbf{x} = \mathbf{b}$ to be solvable. (d) Confirm that $\det A = 0$.
7. **(Computation)** (a) Find the eigenvalues and eigenvectors of $B = \begin{bmatrix} 4 & 1\\ 2 & 3\end{bmatrix}$, and check them with the trace and determinant. (b) Find the eigenvalues and an eigenvector for each eigenvalue of the triangular matrix $C = \begin{bmatrix} 2 & 1 & 0\\ 0 & 3 & 1\\ 0 & 0 & -1\end{bmatrix}$.
8. **(Application)** In the three-scenario market of Worked example 2.4 (bond paying 102 in every scenario, stock paying 130, 100, 80), find a single linear equation in $(c_1, c_2, c_3)$ that a payoff vector must satisfy to be replicable. Use it to show again that the call paying $(30, 0, 0)$ cannot be replicated, and replicate the payoff $(50, 20, 0)$, giving its cost.
9. **(Computation)** For $B = \begin{bmatrix} 4 & 1\\ 2 & 3\end{bmatrix}$ of Exercise 7: (a) write $B = S\Lambda S^{-1}$ and compute $S^{-1}$; (b) find a formula for every entry of $B^k$; (c) use it to get $B^3$ and check by multiplying matrices; (d) find $\lim_{k\to\infty} B^k/5^k$.
10. **(Proof)** (a) Prove that $\mathrm{tr}(XY) = \mathrm{tr}(YX)$ for $n$ by $n$ matrices $X$ and $Y$. (b) Using (a) and the product rule $\det(XY) = \det X\det Y$, prove that a diagonalizable matrix $A = S\Lambda S^{-1}$ has trace equal to the sum of its eigenvalues and determinant equal to their product. (c) Check both statements on the matrices $B$ and $C$ of Exercise 7.
11. **(Computation)** (Adapted from Problem Set 1, Problem 2.) For each matrix decide whether $\lim_{k\to\infty}A^k$ fails to exist, is the zero matrix, or is a nonzero matrix, and find the limit when it exists: (a) $\begin{bmatrix} 0.5 & 0.25\\ 0.25 & 0.5\end{bmatrix}$; (b) $\begin{bmatrix} 1 & 0\\ 0.5 & 0.5\end{bmatrix}$; (c) $\begin{bmatrix} 0.6 & 0.8\\ 0.8 & -0.6\end{bmatrix}$; (d) $\begin{bmatrix} 2 & 1\\ 1 & 2\end{bmatrix}$.
12. **(Computation and proof)** (Adapted from Problem Set 1, Problem 1.) The Lucas numbers satisfy the Fibonacci rule $L_{k+2} = L_{k+1} + L_k$ but start from $L_0 = 2$, $L_1 = 1$. (a) With $\mathbf{u}_k = (L_{k+1}, L_k)$ and the matrices $S$, $S^{-1}$ of Section 2.11, compute $\mathbf{c} = S^{-1}\mathbf{u}_0$ and prove $L_k = \varphi^k + \psi^k$. (b) List $L_0, \ldots, L_{10}$ and check the formula at $k = 10$. (c) Prove that $F_{2k} = F_kL_k$, and check it for $k = 5$. (d) What is $\lim L_{k+1}/L_k$?
13. **(Proof)** Let $A = S\Lambda S^{-1}$ satisfy the hypotheses of Theorem 2.4(c), and let $P = S\,\mathrm{diag}(\delta_1, \ldots, \delta_m)\,S^{-1}$ be the limit of $A^k$. (a) Prove $P^2 = P$ and $AP = PA = P$. (b) Prove that for every vector $\mathbf{x}$, $P\mathbf{x}$ is a combination of the eigenvectors with eigenvalue 1 (or is $\mathbf{0}$). (c) Verify $P^2 = P$ and $AP = P$ for the buy/sell matrix, where $P = \begin{bmatrix} 0.6 & 0.6\\ 0.4 & 0.4\end{bmatrix}$.
14. **(Application)** *Beyond the course: credit-rating migration.* A bond is investment grade (state 1), high yield (state 2) or in default (state 3). In one year, investment grade stays so with probability 0.90, falls to high yield with probability 0.08 and defaults with probability 0.02; high yield is upgraded with probability 0.10, stays with probability 0.80 and defaults with probability 0.10; default is permanent. (a) Write the column-stochastic matrix $A$ and find the rating distribution after two years for a bond that starts investment grade. (b) Find the eigenvalues of $A$. (c) Find $\lim_{k\to\infty}A^k$ and interpret it. (d) Does the Perron–Frobenius theorem apply? Which features of the model are unrealistic?
15. **(Computation and concept)** (Related to Problem Set 2, Problem 3.) Two assets have covariance matrix $\Sigma = \begin{bmatrix} 0.09 & 0.03\\ 0.03 & 0.01\end{bmatrix}$. (a) Find the volatilities and the correlation. (b) Is $\Sigma$ positive definite, positive semidefinite, or neither? (c) Find its eigenvalues and orthonormal eigenvectors and its spectral decomposition. (d) Find a portfolio with zero variance and explain what it means.
16. **(Proof)** Complete the proof of Theorem 2.5. (a) Prove that every eigenvalue $\lambda$ (real or complex) of a stochastic matrix satisfies $|\lambda| \le 1$. Hint: work with $A^{\top}$, which has the same eigenvalues, and look at the largest entry of $|\mathbf{z}|$ for an eigenvector $\mathbf{z}$. (b) Show by an example that $|\lambda| = 1$ with $\lambda \ne 1$ can occur.
17. **(Derivation)** (a) For the covariance matrix $\Sigma = \begin{bmatrix} 0.05 & 0.02\\ 0.02 & 0.08\end{bmatrix}$ of Worked example 2.10, minimize $\mathbf{w}^{\top}\Sigma\mathbf{w}$ over fully invested portfolios $w_1 + w_2 = 1$ by calculus, and find the minimum variance. (b) Derive the general two-asset formula for the minimizing $w_1$ in terms of $\sigma_{11}$, $\sigma_{12}$, $\sigma_{22}$. (c) Show that the symmetric matrix $M = \begin{bmatrix} 0.04 & 0.05\\ 0.05 & 0.04\end{bmatrix}$ cannot be a covariance matrix, in two ways: by its eigenvalues, and by the correlation it would imply.
18. **(Computation)** Find the singular values of the shear $J_2 = \begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix}$, compare them with its eigenvalues, find the unit vector that $J_2$ stretches the most, and check that $\sigma_1\sigma_2 = |\det J_2|$. Which number from Section 2.11 appears?

### Solutions

> **Solution 2.1**
>
> (a) $V_t = 100\cdot 1 + 5\cdot 40 + 8\cdot 25 = 100 + 200 + 200 = 500$.
>
> (b) Selling 3 shares of stock 1 raises $3\cdot 40 = 120$, which buys $120/25 = 4.8$ shares of stock 2. So $\boldsymbol{\Delta}(t) = (0, -3, 4.8)$ and $\boldsymbol{\Delta}(t)\cdot\mathbf{p}(t) = 0 - 120 + 120 = 0$: self-financing. The new holdings are $\mathbf{q}(t + 1) = (100, 2, 12.8)$, still worth $100 + 80 + 320 = 500$ tonight.
>
> (c) The price changes are $\mathbf{p}(t + 1) - \mathbf{p}(t) = (0, 2, -1)$, so $\mathrm{PnL} = 100\cdot 0 + 2\cdot 2 + 12.8\cdot(-1) = 4 - 12.8 = -8.8$. Revaluation: $V_{t+1} = 100 + 2\cdot 42 + 12.8\cdot 24 = 100 + 84 + 307.2 = 491.2 = 500 - 8.8$. The old holdings would have earned $5\cdot 2 + 8\cdot(-1) = 2$; the rebalance moved money into the stock that fell.
>
> (d) The holdings for day $t + 1$ are chosen at the end of day $t$, when $\mathbf{p}(t + 1)$ is unknown. A backtest that uses $\mathbf{p}(t + 1)$ to choose them uses information no trader could have had, so its profits are fictitious (this error is called look-ahead bias).

> **Solution 2.2**
>
> (a) $\mathbf{a}\cdot\mathbf{b} = 2 + 2 - 3 + 0 = 1$. $\|\mathbf{a}\| = \sqrt{1 + 4 + 9 + 4} = \sqrt{18}$ and $\|\mathbf{b}\| = \sqrt{4 + 1 + 1 + 0} = \sqrt6$. So $\cos\theta = 1/\sqrt{108} \approx 0.0962$ and $\theta \approx 84.5$ degrees: the two series are almost uncorrelated, almost orthogonal.
>
> (b) $\frac{\mathbf{a}\cdot\mathbf{b}}{\mathbf{a}\cdot\mathbf{a}} = \frac{1}{18}$, so $\mathbf{c} = (2, -1, -1, 0) - \frac{1}{18}(1, -2, 3, -2) = \frac{1}{18}(35, -16, -21, 2)$. Then $\mathbf{c}\cdot\mathbf{a} = \frac{1}{18}(35 + 32 - 63 - 4) = 0$. The subtraction removes the projection of $\mathbf{b}$ onto the line through $\mathbf{a}$ (Section 2.3), the part of $\mathbf{b}$ that moves with $\mathbf{a}$. What is left is uncorrelated with $\mathbf{a}$; this is a least-squares regression of $\mathbf{b}$ on $\mathbf{a}$ without intercept, and $\mathbf{c}$ is its residual (Chapter 6).

> **Solution 2.3**
>
> (a) $\mathbf{v}_1 + \mathbf{v}_2 = (2, 3, 4) = \mathbf{v}_3$, so $\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}$ is a nontrivial combination equal to zero: the vectors are dependent. $\mathbf{v}_1$ and $\mathbf{v}_2$ are independent (neither is a multiple of the other, since the first entries would force the multiple to be 1, and then the second entries disagree), and $\mathbf{v}_3$ adds nothing new, so the span is a plane through the origin, of dimension 2.
>
> (b) The condition is $d_0 + 50d_1 + 20d_2 = 0$, so $d_0 = -50d_1 - 20d_2$ while $d_1$, $d_2$ are free. Hence $\mathbf{d} = d_1(-50, 1, 0) + d_2(-20, 0, 1)$. The vectors $(-50, 1, 0)$ and $(-20, 0, 1)$ span the space, and they are independent because their last two entries are $(1, 0)$ and $(0, 1)$. So they form a basis and the dimension is 2 (one less than 3, as Section 2.4 predicts). Each basis vector buys one share of a stock with borrowed cash. For the pair trade, $d_1 = 2$, $d_2 = -5$: $2(-50, 1, 0) - 5(-20, 0, 1) = (-100 + 100, 2, -5) = (0, 2, -5)$, and indeed its cost is $100 - 100 = 0$.

> **Solution 2.4**
>
> (a) $A$ is 3 by 2 and $B$ is 2 by 3, so $AB$ is 3 by 3 and $BA$ is 2 by 2. Row $i$ of $A$ dotted with column $j$ of $B$: $AB = \begin{bmatrix} 2 - 1 & 0 + 1 & 4 + 1\\ 1 - 3 & 0 + 3 & 2 + 3\\ 0 + 1 & 0 - 1 & 0 - 1\end{bmatrix} = \begin{bmatrix} 1 & 1 & 5\\ -2 & 3 & 5\\ 1 & -1 & -1\end{bmatrix}$. In the other order, $BA = \begin{bmatrix} 2 + 0 + 0 & 1 + 0 - 2\\ -2 + 1 + 0 & -1 + 3 - 1\end{bmatrix} = \begin{bmatrix} 2 & -1\\ -1 & 1\end{bmatrix}$.
>
> (b) $(AB)^{\top} = \begin{bmatrix} 1 & -2 & 1\\ 1 & 3 & -1\\ 5 & 5 & -1\end{bmatrix}$. With $B^{\top} = \begin{bmatrix} 1 & -1\\ 0 & 1\\ 2 & 1\end{bmatrix}$ and $A^{\top} = \begin{bmatrix} 2 & 1 & 0\\ 1 & 3 & -1\end{bmatrix}$: row 1 of $B^{\top}A^{\top}$ is $1\cdot(2, 1, 0) - 1\cdot(1, 3, -1) = (1, -2, 1)$; row 2 is $(1, 3, -1)$; row 3 is $2(2, 1, 0) + (1, 3, -1) = (5, 5, -1)$. They agree.
>
> (c) $\mathrm{tr}(AB) = 1 + 3 - 1 = 3$ and $\mathrm{tr}(BA) = 2 + 1 = 3$. The products differ in size, but their traces agree; Exercise 10 shows why for square matrices, and the same argument works here.

> **Solution 2.5**
>
> The payoff matrix (rows: down, up; columns: bond, stock) is $M = \begin{bmatrix} 105 & 40\\ 105 & 65\end{bmatrix}$, with $\det M = 105\cdot 65 - 40\cdot 105 = 105\cdot 25 = 2625 \ne 0$, so every payoff is replicable in exactly one way, and $M^{-1} = \frac{1}{2625}\begin{bmatrix} 65 & -40\\ -105 & 105\end{bmatrix}$.
>
> (a) The put pays $(15, 0)$. Then $(b, s) = M^{-1}(15, 0) = \frac{1}{2625}(975, -1575) = (13/35, -3/5)$: buy $13/35 \approx 0.3714$ bonds and short 0.6 shares. Check: down, $105\cdot\frac{13}{35} + 40(-0.6) = 39 - 24 = 15$; up, $39 + 65(-0.6) = 39 - 39 = 0$. Cost: $P_0 = 100\cdot\frac{13}{35} + 50(-0.6) = \frac{260}{7} - 30 = \frac{50}{7} \approx 7.1429$.
>
> (b) The call pays $(0, 10)$. Subtracting the equations $105b + 40s = 0$ and $105b + 65s = 10$ gives $25s = 10$, so $s = 0.4$ and $b = -40(0.4)/105 = -16/105 \approx -0.1524$. Cost: $C_0 = 100(-16/105) + 50(0.4) = -\frac{320}{21} + 20 = \frac{100}{21} \approx 4.7619$.
>
> (c) $C_0 - P_0 = \frac{100}{21} - \frac{150}{21} = -\frac{50}{21} \approx -2.381$, and $S_0 - 55\cdot\frac{100}{105} = 50 - \frac{1100}{21} = -\frac{50}{21}$. The reason: the call payoff minus the put payoff is $(0, 10) - (15, 0) = (-15, 10) = (40 - 55, 65 - 55)$, the stock minus 55 units of cash at $T$. That difference is replicated by one share and $-55/105$ bonds. Because the replicating holdings $M^{-1}\mathbf{c}$ depend linearly on the payoff $\mathbf{c}$, and the cost $\mathbf{A}_0\cdot\mathbf{q}$ depends linearly on the holdings, the price of (call minus put) is the price of the call minus the price of the put. This is put–call parity in a one-period model.

> **Solution 2.6**
>
> (a) Column 2 is twice column 1, and columns 1 and 3, $(1, 2, 3)$ and $(1, 0, 1)$, are not multiples of each other. So there are exactly two independent columns and $\mathrm{rank}(A) = 2$. For the null space, $A\mathbf{x} = \mathbf{0}$ reads $x + 2y + z = 0$, $2x + 4y = 0$, $3x + 6y + z = 0$. The second gives $x = -2y$; then the first gives $z = -x - 2y = 0$, and the third holds. So $\mathbf{x} = y(-2, 1, 0)$: the null space is the line spanned by $(-2, 1, 0)$, of dimension $1 = 3 - 2$, as rank–nullity requires.
>
> (b) $(2, 4, 6)$ is twice column 1, so $\mathbf{x}_p = (2, 0, 0)$ is one solution, and by Section 2.7 the complete solution is $\mathbf{x} = (2, 0, 0) + t(-2, 1, 0)$ for any real $t$.
>
> (c) Every column satisfies "third entry = first + second": $3 = 1 + 2$, $6 = 2 + 4$, $1 = 1 + 0$. Combinations of the columns inherit this, so every $\mathbf{b} \in C(A)$ has $b_3 = b_1 + b_2$. The vector $(1, 0, 0)$ fails it ($0 \ne 1$), so there is no solution. Conversely, $C(A)$ is a plane (dimension 2) lying inside the plane $\{b_3 = b_1 + b_2\}$, which also has dimension 2, so the two planes are equal: $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $b_3 = b_1 + b_2$. (Equivalently, row 3 of $A$ is row 1 plus row 2.)
>
> (d) Expanding along the first row, $\det A = 1(4\cdot 1 - 0\cdot 6) - 2(2\cdot 1 - 0\cdot 3) + 1(2\cdot 6 - 4\cdot 3) = 4 - 4 + 0 = 0$, consistent with dependent columns.

> **Solution 2.7**
>
> (a) $\mathrm{tr}(B) = 7$ and $\det B = 12 - 2 = 10$, so $\lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0$: $\lambda_1 = 5$, $\lambda_2 = 2$. For 5, $B - 5I = \begin{bmatrix} -1 & 1\\ 2 & -2\end{bmatrix}$ gives $v_1 = v_2$, so $\mathbf{v}_1 = (1, 1)$; check $B(1, 1) = (5, 5)$. For 2, $B - 2I = \begin{bmatrix} 2 & 1\\ 2 & 1\end{bmatrix}$ gives $v_2 = -2v_1$, so $\mathbf{v}_2 = (1, -2)$; check $B(1, -2) = (2, -4) = 2(1, -2)$. Trace check $5 + 2 = 7$, determinant check $5\cdot 2 = 10$.
>
> (b) $C - \lambda I$ is triangular, so its determinant is the product of its diagonal entries, $(2 - \lambda)(3 - \lambda)(-1 - \lambda)$: the eigenvalues are 2, 3 and $-1$, the diagonal entries. For $\lambda = 2$: $C - 2I = \begin{bmatrix} 0 & 1 & 0\\ 0 & 1 & 1\\ 0 & 0 & -3\end{bmatrix}$ forces $v_3 = 0$, then $v_2 = 0$, so $(1, 0, 0)$. For $\lambda = 3$: $C - 3I = \begin{bmatrix} -1 & 1 & 0\\ 0 & 0 & 1\\ 0 & 0 & -4\end{bmatrix}$ forces $v_3 = 0$ and $v_2 = v_1$, so $(1, 1, 0)$; check $C(1, 1, 0) = (3, 3, 0)$. For $\lambda = -1$: $C + I = \begin{bmatrix} 3 & 1 & 0\\ 0 & 4 & 1\\ 0 & 0 & 0\end{bmatrix}$; take $v_3 = 12$, then $4v_2 = -12$ gives $v_2 = -3$ and $3v_1 = 3$ gives $v_1 = 1$: $(1, -3, 12)$. Check: $C(1, -3, 12) = (2 - 3, -9 + 12, -12) = (-1, 3, -12)$. Trace check: $2 + 3 - 1 = 4 = 2 + 3 + (-1)$.

> **Solution 2.8**
>
> The bond column is $102(1, 1, 1)$, so the column space is the plane spanned by $(1, 1, 1)$ and $(130, 100, 80)$. A normal vector $\mathbf{n}$ to it must satisfy $n_1 + n_2 + n_3 = 0$ and $130n_1 + 100n_2 + 80n_3 = 0$. Substituting $n_3 = -n_1 - n_2$ in the second gives $50n_1 + 20n_2 = 0$, so take $n_1 = 2$, $n_2 = -5$, $n_3 = 3$: $\mathbf{n} = (2, -5, 3)$. Check: $2 - 5 + 3 = 0$ and $260 - 500 + 240 = 0$.
>
> The set $\{\mathbf{c}: \mathbf{n}\cdot\mathbf{c} = 0\}$ is a vector space of dimension 2 (one condition in $\mathbb{R}^3$) that contains both columns, hence contains their span, which also has dimension 2; so the two coincide. Therefore a payoff is replicable exactly when $2c_1 - 5c_2 + 3c_3 = 0$.
>
> The call: $2\cdot 30 - 0 + 0 = 60 \ne 0$, not replicable. The payoff $(50, 20, 0)$: $100 - 100 + 0 = 0$, replicable. Solve $102b + 130s = 50$, $102b + 100s = 20$, $102b + 80s = 0$: subtracting the second from the first, $30s = 30$, so $s = 1$; then $102b = -80$, $b = -40/51$. The third equation checks: $-80 + 80 = 0$. Cost: $100(-40/51) + 100(1) = 100\cdot 11/51 = 1100/51 \approx 21.57$.

> **Solution 2.9**
>
> (a) From Exercise 7, $S = \begin{bmatrix} 1 & 1\\ 1 & -2\end{bmatrix}$ and $\Lambda = \mathrm{diag}(5, 2)$. $\det S = -2 - 1 = -3$, so $S^{-1} = -\frac13\begin{bmatrix} -2 & -1\\ -1 & 1\end{bmatrix} = \frac13\begin{bmatrix} 2 & 1\\ 1 & -1\end{bmatrix}$.
>
> (b) $S\Lambda^k = \begin{bmatrix} 5^k & 2^k\\ 5^k & -2\cdot 2^k\end{bmatrix}$, and multiplying by $S^{-1}$: $B^k = \frac13\begin{bmatrix} 2\cdot 5^k + 2^k & 5^k - 2^k\\ 2\cdot 5^k - 2\cdot 2^k & 5^k + 2\cdot 2^k\end{bmatrix}$. At $k = 1$: $\frac13\begin{bmatrix} 12 & 3\\ 6 & 9\end{bmatrix} = B$.
>
> (c) At $k = 3$: $\frac13\begin{bmatrix} 258 & 117\\ 234 & 141\end{bmatrix} = \begin{bmatrix} 86 & 39\\ 78 & 47\end{bmatrix}$. Directly: $B^2 = \begin{bmatrix} 18 & 7\\ 14 & 11\end{bmatrix}$ and $B^3 = B^2B = \begin{bmatrix} 72 + 14 & 18 + 21\\ 56 + 22 & 14 + 33\end{bmatrix} = \begin{bmatrix} 86 & 39\\ 78 & 47\end{bmatrix}$.
>
> (d) $B^k/5^k = S\,\mathrm{diag}(1, (2/5)^k)\,S^{-1} \to S\,\mathrm{diag}(1, 0)\,S^{-1} = \frac13\begin{bmatrix} 2 & 1\\ 2 & 1\end{bmatrix}$, the column $(1, 1)$ times the first row of $S^{-1}$: a rank-one matrix along the dominant eigenvector, just as for the Fibonacci matrix.

> **Solution 2.10**
>
> (a) $\mathrm{tr}(XY) = \sum_i (XY)_{ii} = \sum_i\sum_k x_{ik}y_{ki}$ and $\mathrm{tr}(YX) = \sum_k (YX)_{kk} = \sum_k\sum_i y_{ki}x_{ik}$. Both are the sum of $x_{ik}y_{ki}$ over all pairs $(i, k)$, so they are equal.
>
> (b) Trace: apply (a) with $X = S$ and $Y = \Lambda S^{-1}$: $\mathrm{tr}(A) = \mathrm{tr}(S(\Lambda S^{-1})) = \mathrm{tr}((\Lambda S^{-1})S) = \mathrm{tr}(\Lambda) = \lambda_1 + \cdots + \lambda_n$. Determinant: $\det A = \det S\,\det\Lambda\,\det S^{-1}$, and $\det S\,\det S^{-1} = \det(SS^{-1}) = \det I = 1$, so $\det A = \det\Lambda = \lambda_1\lambda_2\cdots\lambda_n$ (a diagonal matrix is triangular). Both facts are true for every square matrix, diagonalizable or not, if eigenvalues are counted with multiplicity, but this proof needs $S$.
>
> (c) $B$: $\mathrm{tr} = 7 = 5 + 2$, $\det = 10 = 5\cdot 2$. $C$: $\mathrm{tr} = 4 = 2 + 3 - 1$, $\det = 2\cdot 3\cdot(-1) = -6$, the product of the eigenvalues.

> **Solution 2.11**
>
> All four matrices have distinct eigenvalues, so all are diagonalizable and Theorem 2.4 applies.
>
> (a) Trace 1, determinant $0.25 - 0.0625 = 0.1875$, so $\lambda = (1 \pm \sqrt{1 - 0.75})/2 = (1 \pm 0.5)/2$: $0.75$ and $0.25$. Both are inside the unit circle: $A^k \to 0$.
>
> (b) Triangular, so the eigenvalues are 1 and 0.5: case (c), a nonzero limit. Eigenvectors: for 1, $A - I = \begin{bmatrix} 0 & 0\\ 0.5 & -0.5\end{bmatrix}$ gives $(1, 1)$; for 0.5, $A - 0.5I = \begin{bmatrix} 0.5 & 0\\ 0.5 & 0\end{bmatrix}$ gives $(0, 1)$. So $S = \begin{bmatrix} 1 & 0\\ 1 & 1\end{bmatrix}$, $S^{-1} = \begin{bmatrix} 1 & 0\\ -1 & 1\end{bmatrix}$ and $\lim A^k = S\,\mathrm{diag}(1, 0)\,S^{-1} = \begin{bmatrix} 1 & 0\\ 1 & 0\end{bmatrix}$. Directly, $A^k = \begin{bmatrix} 1 & 0\\ 1 - 0.5^k & 0.5^k\end{bmatrix}$, with the same limit.
>
> (c) Trace 0 and determinant $-0.36 - 0.64 = -1$, so $\lambda^2 - 1 = 0$: eigenvalues $1$ and $-1$. The eigenvalue $-1$ lies on the unit circle and is not 1: case (a), no limit. Indeed $A^2 = \begin{bmatrix} 0.36 + 0.64 & 0.48 - 0.48\\ 0.48 - 0.48 & 0.64 + 0.36\end{bmatrix} = I$ (the matrix is a reflection), so the powers alternate between $A$ and $I$ forever.
>
> (d) Trace 4 and determinant 3 give eigenvalues 3 and 1. Having 1 as an eigenvalue does not help: $3 > 1$, case (a), and the entries grow like $3^k$. Explicitly $A^k = \frac12\begin{bmatrix} 3^k + 1 & 3^k - 1\\ 3^k - 1 & 3^k + 1\end{bmatrix}$ (the eigenvectors are $(1, 1)$ for 3 and $(1, -1)$ for 1).

> **Solution 2.12**
>
> (a) $\mathbf{u}_0 = (L_1, L_0) = (1, 2)$. With $S^{-1} = -\frac{1}{\sqrt5}\begin{bmatrix} 1 & -\lambda_2\\ -1 & \lambda_1\end{bmatrix}$, $\mathbf{c} = -\frac{1}{\sqrt5}(1 - 2\lambda_2,\ -1 + 2\lambda_1)$. Now $2\lambda_2 = 1 + \sqrt5$ and $2\lambda_1 = 1 - \sqrt5$, so $1 - 2\lambda_2 = -\sqrt5$ and $-1 + 2\lambda_1 = -\sqrt5$. Hence $\mathbf{c} = (1, 1)$. As in Section 2.11, $\mathbf{u}_k = c_1\lambda_1^k\mathbf{s}_1 + c_2\lambda_2^k\mathbf{s}_2$, and the second entries of $\mathbf{s}_1$, $\mathbf{s}_2$ are 1, so $L_k = \lambda_1^k + \lambda_2^k = \psi^k + \varphi^k$. (Check $k = 0$: $1 + 1 = 2$; $k = 1$: $\varphi + \psi = 1$.)
>
> (b) $2, 1, 3, 4, 7, 11, 18, 29, 47, 76, 123$. At $k = 10$: $\varphi^{10} \approx 122.99187$ and $\psi^{10} \approx 0.00813$, which add to $123.0000$.
>
> (c) $F_kL_k = \frac{\varphi^k - \psi^k}{\sqrt5}(\varphi^k + \psi^k) = \frac{\varphi^{2k} - \psi^{2k}}{\sqrt5} = F_{2k}$, by the difference of two squares. For $k = 5$: $F_5L_5 = 5\cdot 11 = 55 = F_{10}$.
>
> (d) Exactly as for Fibonacci, $L_{k+1}/L_k = \varphi\frac{1 + r^{k+1}}{1 + r^k} \to \varphi$ with $r = \psi/\varphi$: the starting vector changes the coefficients $c_1$, $c_2$, but as long as $c_2 \ne 0$ the dominant eigenvalue wins.

> **Solution 2.13**
>
> Write $D = \mathrm{diag}(\delta_1, \ldots, \delta_m)$, with each $\delta_i \in \{0, 1\}$.
>
> (a) $D^2 = D$ because $\delta_i^2 = \delta_i$ for $\delta_i \in \{0, 1\}$. So $P^2 = SDS^{-1}SDS^{-1} = SD^2S^{-1} = SDS^{-1} = P$. Next, $\Lambda D = D\Lambda = D$: the $i$-th diagonal entry is $\lambda_i\delta_i$, which is $1$ when $\lambda_i = 1$ (then $\delta_i = 1$) and $0$ otherwise (then $\delta_i = 0$). Hence $AP = S\Lambda S^{-1}SDS^{-1} = S\Lambda DS^{-1} = SDS^{-1} = P$, and in the same way $PA = SD\Lambda S^{-1} = P$.
>
> (b) Let $\mathbf{c} = S^{-1}\mathbf{x}$. Then $P\mathbf{x} = SD\mathbf{c} = \sum_i \delta_ic_i\mathbf{v}_i$, a combination of exactly those eigenvectors $\mathbf{v}_i$ with $\lambda_i = 1$. (Equivalently, $A(P\mathbf{x}) = P\mathbf{x}$ by (a), so $P\mathbf{x}$ is either $\mathbf{0}$ or an eigenvector for 1.) For a Markov matrix this says: wherever the chain starts, its limit is a stationary vector.
>
> (c) $P^2 = \begin{bmatrix} 0.36 + 0.24 & 0.36 + 0.24\\ 0.24 + 0.16 & 0.24 + 0.16\end{bmatrix} = P$, and $AP = \begin{bmatrix} 0.48 + 0.12 & 0.48 + 0.12\\ 0.12 + 0.28 & 0.12 + 0.28\end{bmatrix} = P$.

> **Solution 2.14**
>
> (a) Column $j$ is the distribution of next year's rating given rating $j$ today: $A = \begin{bmatrix} 0.90 & 0.10 & 0\\ 0.08 & 0.80 & 0\\ 0.02 & 0.10 & 1\end{bmatrix}$. Every column sums to 1. Starting from $\mathbf{u}_0 = (1, 0, 0)$: $\mathbf{u}_1 = (0.90, 0.08, 0.02)$ and $\mathbf{u}_2 = A\mathbf{u}_1 = (0.81 + 0.008,\ 0.072 + 0.064,\ 0.018 + 0.008 + 0.02) = (0.818, 0.136, 0.046)$. The two-year default probability is 4.6%.
>
> (b) Expand $\det(A - \lambda I)$ along the third column, which has a single nonzero entry $1 - \lambda$: $\det(A - \lambda I) = (1 - \lambda)\big[(0.9 - \lambda)(0.8 - \lambda) - 0.008\big] = (1 - \lambda)(\lambda^2 - 1.7\lambda + 0.712)$. So $\lambda = 1$ or $\lambda = (1.7 \pm \sqrt{2.89 - 2.848})/2 = (1.7 \pm \sqrt{0.042})/2$, that is $\lambda \approx 0.95247$ and $\lambda \approx 0.74753$.
>
> (c) The eigenvalues are distinct, one equals 1 and the others are inside the unit circle: case (c) of Theorem 2.4, so $P = \lim A^k$ exists. Since $A\mathbf{e}_3 = \mathbf{e}_3$ and the eigenvalue 1 is simple, every eigenvector for 1 is a multiple of $\mathbf{e}_3 = (0, 0, 1)$. By Exercise 13 each column of $P$ is such a multiple, and each column of every $A^k$ is a probability vector, so each column of $P$ sums to 1. Hence $P = \begin{bmatrix} 0 & 0 & 0\\ 0 & 0 & 0\\ 1 & 1 & 1\end{bmatrix} = \mathbf{e}_3\mathbf{1}^{\top}$: in this model every bond eventually defaults, whatever its rating today. The approach is slow, governed by the next eigenvalue: survival probabilities decay roughly like $0.95247^t$.
>
> (d) No: $A$ has zero entries (default is never left), and no power of $A$ is positive, since the first two entries of column 3 stay zero. The stationary distribution is still unique here, but for a different reason (default is reachable from everywhere and absorbing). Unrealistic features include constant transition probabilities over decades, no recovery or re-rating after default, and only three ratings; real migration matrices are estimated from data, have many more states, and change with the business cycle.

> **Solution 2.15**
>
> (a) Volatilities $\sqrt{0.09} = 0.30$ and $\sqrt{0.01} = 0.10$, so 30% and 10%. Correlation $0.03/(0.30\cdot 0.10) = 1$: perfectly correlated.
>
> (b) $\det\Sigma = 0.0009 - 0.0009 = 0$, so the 2 by 2 test for positive definiteness fails ($ac - b^2$ is not $> 0$). The trace is $0.10$, so the eigenvalues are $0.10$ and $0$, both nonnegative: $\Sigma$ is positive semidefinite but not positive definite (Theorem 2.7).
>
> (c) For $0.10$: $\Sigma - 0.10I = \begin{bmatrix} -0.01 & 0.03\\ 0.03 & -0.09\end{bmatrix}$ gives $v_1 = 3v_2$, so $\mathbf{q}_1 = (3, 1)/\sqrt{10}$. For $0$: $0.09v_1 + 0.03v_2 = 0$ gives $\mathbf{q}_2 = (1, -3)/\sqrt{10}$. They are orthogonal ($3 - 3 = 0$). The spectral decomposition has a single nonzero term: $0.10\,\mathbf{q}_1\mathbf{q}_1^{\top} = 0.10\cdot\frac{1}{10}\begin{bmatrix} 9 & 3\\ 3 & 1\end{bmatrix} = \Sigma$. So $\Sigma$ has rank 1.
>
> (d) The eigenvector for 0, $\mathbf{w} = (1, -3)$: $\mathbf{w}^{\top}\Sigma\mathbf{w} = 0.09 - 2\cdot 3\cdot 0.03 + 9\cdot 0.01 = 0.09 - 0.18 + 0.09 = 0$. Long one unit of asset 1 and short three units of asset 2 has a return with zero variance: asset 1's deviation from its mean is always exactly three times asset 2's. In a market without arbitrage such a riskless combination must earn the riskless rate (Chapter 3). In practice an estimated covariance matrix with an eigenvalue near zero signals a near-redundant asset, and dividing by that small eigenvalue (as optimizers effectively do) is numerically dangerous.

> **Solution 2.16**
>
> (a) By the proof of Theorem 2.5(i), $A$ and $A^{\top}$ have the same characteristic polynomial, hence the same eigenvalues. Let $A^{\top}\mathbf{z} = \lambda\mathbf{z}$ with $\mathbf{z} \ne \mathbf{0}$ (possibly complex), and pick an index $i$ with $|z_i| = \max_j|z_j| > 0$. The $(i, j)$ entry of $A^{\top}$ is $a_{ji}$, so row $i$ of the eigen-equation reads $\lambda z_i = \sum_j a_{ji}z_j$. By the triangle inequality and $a_{ji} \ge 0$, $|\lambda||z_i| \le \sum_j a_{ji}|z_j| \le \big(\sum_j a_{ji}\big)|z_i| = |z_i|$, because $\sum_j a_{ji}$ is the sum of column $i$ of $A$, which is 1. Dividing by $|z_i| > 0$ gives $|\lambda| \le 1$. ∎
>
> (b) The alternating chain $\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}$ is stochastic and has eigenvalue $-1$ with eigenvector $(1, -1)$: $\begin{bmatrix} 0 & 1\\ 1 & 0\end{bmatrix}(1, -1) = (-1, 1)$. So the bound $|\lambda| \le 1$ cannot be improved to "$|\lambda| < 1$ for $\lambda \ne 1$" without extra hypotheses such as positivity.

> **Solution 2.17**
>
> (a) Put $w_2 = 1 - w_1$. Then $f(w_1) = 0.05w_1^2 + 2(0.02)w_1(1 - w_1) + 0.08(1 - w_1)^2$. Differentiating, $f'(w_1) = 0.10w_1 + 0.04(1 - 2w_1) - 0.16(1 - w_1) = 0.18w_1 - 0.12$, which is zero at $w_1 = 2/3$; $f''(w_1) = 0.18 > 0$, so it is a minimum. The weights are $(2/3, 1/3)$ and the minimum variance is $0.05\cdot\frac49 + 0.04\cdot\frac23\cdot\frac13 + 0.08\cdot\frac19 = \frac{0.20 + 0.08 + 0.08}{9} = 0.04$, a volatility of 20%, as Section 2.13 claimed.
>
> (b) In general $f(w_1) = \sigma_{11}w_1^2 + 2\sigma_{12}w_1(1 - w_1) + \sigma_{22}(1 - w_1)^2$ and $f'(w_1) = 2\sigma_{11}w_1 + 2\sigma_{12}(1 - 2w_1) - 2\sigma_{22}(1 - w_1) = 2(\sigma_{11} + \sigma_{22} - 2\sigma_{12})w_1 - 2(\sigma_{22} - \sigma_{12})$. Setting it to zero, $w_1^\ast = \frac{\sigma_{22} - \sigma_{12}}{\sigma_{11} + \sigma_{22} - 2\sigma_{12}}$. The denominator is $(1, -1)^{\top}\Sigma(1, -1)$, the variance of a long/short portfolio, which is positive when $\Sigma$ is positive definite; then $f'' > 0$ and this is the minimum. Check: $(0.08 - 0.02)/(0.13 - 0.04) = 0.06/0.09 = 2/3$.
>
> (c) Eigenvalues of $M$: trace 0.08, determinant $0.0016 - 0.0025 = -0.0009 < 0$, so $\lambda = (0.08 \pm \sqrt{0.0064 + 0.0036})/2 = (0.08 \pm 0.1)/2$, giving $0.09$ and $-0.01$. A negative eigenvalue means a negative variance for the portfolio along its eigenvector $(1, -1)$: indeed $(1, -1)^{\top}M(1, -1) = 0.04 - 0.10 + 0.04 = -0.02$. Correlation: $M$ would give both assets variance 0.04 and covariance 0.05, a correlation $0.05/0.04 = 1.25$, impossible since a correlation is a cosine (Section 2.3) and lies in $[-1, 1]$. Both tests say the same thing: no random vector has covariance matrix $M$.

> **Solution 2.18**
>
> $J_2^{\top}J_2 = \begin{bmatrix} 1 & 0\\ 1 & 1\end{bmatrix}\begin{bmatrix} 1 & 1\\ 0 & 1\end{bmatrix} = \begin{bmatrix} 1 & 1\\ 1 & 2\end{bmatrix}$, with trace 3 and determinant 1, so its eigenvalues are $(3 \pm \sqrt5)/2 \approx 2.618034$ and $0.381966$. These are $\varphi^2$ and $\psi^2$, because $\varphi^2 = \varphi + 1 = (3 + \sqrt5)/2$ and likewise for $\psi$. The singular values are their square roots: $\sigma_1 = \varphi \approx 1.618034$ and $\sigma_2 = |\psi| = 1/\varphi \approx 0.618034$. The golden ratio appears.
>
> The eigenvalues of $J_2$ are both 1, yet some unit vector is stretched by $\varphi$: the strict inequality of Theorem 2.1 again. The most-stretched direction is the eigenvector of $J_2^{\top}J_2$ for $\varphi^2$: $(1 - \varphi^2)v_1 + v_2 = 0$ gives $v_2 = (\varphi^2 - 1)v_1 = \varphi v_1$, so $\mathbf{v}_1 = (1, \varphi)/\sqrt{1 + \varphi^2}$, at about 58.3 degrees. Check: $J_2(1, \varphi) = (1 + \varphi, \varphi) = (\varphi^2, \varphi) = \varphi(\varphi, 1)$, and $(\varphi, 1)$ has the same length as $(1, \varphi)$, so the stretch is exactly $\varphi$. Finally $\sigma_1\sigma_2 = \varphi\cdot(1/\varphi) = 1 = |\det J_2|$.

## 2.16 Summary

Linear algebra gives finance a way to treat a whole market as one object. A portfolio is a vector of holdings, prices are a vector, and value, cost and profit are dot products. The scenario price matrix turns a portfolio into its payoff vector, $\mathbf{V}_T = A\mathbf{q}$, best read as a combination of the columns. Asking whether a payoff can be built from traded assets is the linear system $A\mathbf{q} = \mathbf{c}$: it is solvable when $\mathbf{c}$ lies in the column space, the solution is unique when the null space is trivial, and the rank counts the genuinely different payoff directions the market offers.

When the same matrix is applied period after period, as in a Markov chain, a Fibonacci recursion or the deterministic state equation of a Kalman filter, eigenvalues and eigenvectors take over. If $A$ has $n$ independent eigenvectors, $A = S\Lambda S^{-1}$ and $A^k = S\Lambda^kS^{-1}$, so each eigen-direction evolves on its own and the long run is read off the eigenvalues: powers die out inside the unit circle, stay put at 1, and otherwise fail to converge. The Fibonacci matrix has the dominant eigenvalue $\varphi$, the golden ratio, which sets both the growth rate and the limiting ratio of consecutive terms. The buy/sell Markov matrix has the eigenvalues 1 and 0.5; its eigenvector for 1 is the stationary distribution $(0.6, 0.4)$, reached from every start, as Perron–Frobenius guarantees for positive matrices.

Symmetric matrices are the other half of the story. Their eigenvalues are real, their eigenvectors orthogonal, and $A = Q\Lambda Q^{\top}$. Every covariance matrix is symmetric and positive semidefinite, because $\mathbf{w}^{\top}\Sigma\mathbf{w}$ is the variance of the portfolio $\mathbf{w}$, so its eigenvectors are the riskiest and safest directions a portfolio can point. The singular value decomposition extends all of this to rectangular matrices.

- Value, cost and PnL are dot products: $V = \mathbf{q}\cdot\mathbf{p}$; zero-cost portfolios are orthogonal to the price vector.
- $A\mathbf{x}$ is a combination of the columns of $A$; $(AB)^{\top} = B^{\top}A^{\top}$; usually $AB \ne BA$.
- $A\mathbf{x} = \mathbf{b}$ is solvable iff $\mathbf{b} \in C(A)$; solutions are $\mathbf{x}_p + N(A)$; square $A$ is invertible iff $\det A \ne 0$ iff rank $n$.
- Eigenvalues solve $\det(A - \lambda I) = 0$; their sum is the trace and their product the determinant.
- With $n$ independent eigenvectors, $A^k = S\Lambda^kS^{-1}$ and $\mathbf{u}_t = c_1\lambda_1^t\mathbf{v}_1 + \cdots + c_n\lambda_n^t\mathbf{v}_n$.
- For diagonalizable $A$: $A^k \to 0$ iff all $|\lambda_i| < 1$; a nonzero limit exists iff every eigenvalue is 1 or inside the unit circle, with at least one equal to 1.
- Fibonacci: $F_k = (\varphi^k - \psi^k)/\sqrt5$ and $F_{k+1}/F_k \to \varphi = (1 + \sqrt5)/2$.
- A stochastic matrix has eigenvalue 1 and all $|\lambda| \le 1$; the stationary distribution is the eigenvector for 1 scaled to sum 1.
- Symmetric: real eigenvalues, orthonormal eigenvectors, $A = Q\Lambda Q^{\top}$; positive (semi)definite iff all eigenvalues $> 0$ ($\ge 0$); $\mathrm{Var}(\mathbf{w}^{\top}\mathbf{X}) = \mathbf{w}^{\top}\Sigma\mathbf{w}$.
- The largest stretch $\max_{\|\mathbf{v}\| = 1}\|A\mathbf{v}\|$ is the largest singular value; it equals the largest absolute eigenvalue for symmetric $A$, but can exceed it otherwise.

## Sources

Course materials, from MIT OpenCourseWare, 18.642 Topics in Mathematics with Applications in Finance, Fall 2024, Peter Kempthorne ([course page](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/)):

- Lecture 02_1 slides, "Linear algebra": vectors of prices and holdings, rebalancing with no net contribution, BOD/EOD values and PnL, long/short and zero-cost portfolios, vector spaces and bases, matrix operations and special matrices, stochastic and positive matrices in applications, systems of linear equations, Definition 1 of eigenvalues, the diagonalization theorem and powers, state equations in Kalman filters, the Key Theorem on real symmetric matrices, the singular value decomposition with proof, and the Perron–Frobenius theorem with proof (Sections 2.1–2.14).
- Video transcript of Lecture 2: the S&P 500 example, short selling through a margin account, statistical arbitrage, the column picture of matrix products, the class discussion of stationary distributions and periodic chains, the remark that some power of $A$ having all positive entries suffices, the replication of a call option with a bond and a stock, and the maximum-stretch theorem (Sections 2.1, 2.2, 2.6–2.8, 2.12, 2.14).
- Video transcript of Lecture 4 (linear algebra continued; probability): the SVD as a sum of rank-one terms, the variance of a portfolio $\mathbf{w}^{\top}\Sigma\mathbf{w}$, diversification by equal weighting, and positive semidefiniteness of covariance matrices (Sections 2.13–2.14).
- Lecture 09 slides, "Principal Component Analysis": the description of the covariance matrix as symmetric, real and positive semidefinite by construction (Section 2.13).
- Problem Set 1, Problems 1–4: the Fibonacci matrix (Section 2.11), limits of matrix powers (Section 2.10), the two-state buy/sell Markov chain with its R output (Sections 2.8, 2.9, 2.12) and its connection to Perron–Frobenius (Section 2.14). Exercise 11 is adapted from Problem 2 and Exercise 12 from Problem 1.
- Problem Set 2, Problem 3: portfolio variance, positive semidefiniteness of $\Sigma$, and the Perron–Frobenius property of a covariance matrix with positive entries (Section 2.13). Exercises 15 and 17 are related to it.

External references:

- Gilbert Strang (2006), cited in Problem Set 1 as the source of the name "Fibonacci matrix". The proof of Theorem 2.3, the completion of the strict-inequality, attainment-of-supremum and single-eigenvector steps of Perron–Frobenius, the correction of the maximum-stretch theorem in Section 2.8, and Exercises 14 and 18 are the author's own supplements, standard in linear algebra texts.
