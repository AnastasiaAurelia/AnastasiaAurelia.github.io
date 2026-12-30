## 7.1 From a world you can foresee to a world you can only price

Every model in the first six chapters assumed perfect foresight. Agents knew next year's endowments, next year's prices and next year's interest rate, and we still learned a lot: how prices clear markets, why interest rates exist, what a bond is worth. But a pension fund buying a share, a bank lending to a country, or a saver deciding whether to plant a tree that matures in 200 years all face the same fact: the future is not known. Lecture 14 of ECON 251 opens with exactly this move, from certainty to uncertainty, "where things get much more interesting and things can go wrong" (ECON 251, Lecture 14).

The first question is what *kind* of uncertainty to allow. Geanakoplos is explicit that the course does not model people who have "no idea what the chances are". Shiller's picture of waves of optimism and pessimism driven by stories is set aside as hard to quantify. The course assumes instead that many things can happen, that everybody knows the probability of each, and that even so a great deal can go wrong. This is the **rational expectations hypothesis**, and it is the subject of the second half of this chapter.

This chapter has two jobs. The first (Sections 7.2 to 7.5) is mathematical: put numbers on uncertainty with expectation, variance and covariance, show that these numbers explain *diversification*, and build the one computational tool, iterated expectations on a recombining tree, that the rest of the course uses to price bonds. The second (Sections 7.6 to 7.9) is economic: take the simplest theory of how uncertain payoffs are priced, use it to read prices as forecasts and as default probabilities, test it against evidence reported in the lecture, and then break it deliberately by making the *discount rate* uncertain, which produces the strange but empirically familiar shape called hyperbolic discounting.

> **Key idea: the plan of the chapter**
>
> Uncertainty is described by a list of states of the world with known probabilities. Three numbers summarize a random payoff: its expectation (how good), its standard deviation (how uncertain) and its covariance with other payoffs (how it moves with them). Under rational expectations, the price of an uncertain payoff is its expectation, discounted at the riskless rate. Uncertainty in the *discount rate* is a different matter: there it is the risk, not just the average, that changes the answer.

## 7.2 Expectation, variance and standard deviation

### The real problem: comparing payoffs that have several outcomes

Suppose an investment either pays you one dollar or costs you one dollar, each with probability one half. Another pays a small third of a dollar 90 percent of the time and loses three dollars 10 percent of the time. Which is better? "On average" they are the same, yet they feel different. To talk about this precisely we need a vocabulary.

### Definitions and notation

A **state of the world** (Leibniz's "state of nature", which the lecturer credits for the idea) is one complete way the uncertainty can resolve. Take a finite list of states $s = 1, \ldots, S$, with probabilities $\pi_s \ge 0$ that add to 1. A **random variable** $X$ is a number $X(s)$ attached to each state, for example the profit of an investment in state $s$.

The **expectation** (mean) of $X$ is the probability-weighted average of its outcomes:

$$
E[X] = \sum_{s=1}^{S} \pi_s\, X(s).
$$

We also write $\bar X$ for $E[X]$. The **variance** is the expected squared distance from the mean, and the **standard deviation** is its square root:

$$
\operatorname{Var}(X) = E\big[(X - \bar X)^2\big] = \sum_{s} \pi_s \,\big(X(s) - \bar X\big)^2, \qquad \sigma_X = \sqrt{\operatorname{Var}(X)}.
$$

We square the distances so that gains and losses relative to the mean do not cancel. We then take a square root so that $\sigma_X$ is measured in the same units as $X$ (dollars, not dollars squared). The lecturer's summary is worth remembering: the expectation is "how good the thing is", and the standard deviation is "how uncertain it is". Soon we will see that people like the first and dislike the second.

### Why the standard deviation rather than the variance

Rescaling a payoff happens constantly: putting twice as much money into the same investment doubles every outcome. The next proposition says what happens to the three numbers.

> **Proposition 7.1 (shifting and scaling)**
>
> For constants $a$ and $b$: $E[aX + b] = a\,E[X] + b$, $\ \operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$, and $\sigma_{aX+b} = |a|\,\sigma_X$. Moreover, for two random variables $X$ and $Y$ defined on the same states, $E[aX + bY] = a\,E[X] + b\,E[Y]$ (**linearity of expectation**).

**Proof.** The first claim follows because $\sum_s \pi_s (aX(s) + b) = a\sum_s \pi_s X(s) + b\sum_s \pi_s = a\bar X + b$, using $\sum_s \pi_s = 1$. For the second, the new mean is $a\bar X + b$, so the deviation of the new variable in state $s$ is $(aX(s) + b) - (a\bar X + b) = a\,(X(s) - \bar X)$. Squaring gives $a^2 (X(s) - \bar X)^2$, and the weighted sum is $a^2 \operatorname{Var}(X)$. The third claim is the square root of the second, using $\sqrt{a^2} = |a|$. The last claim is the same one-line computation: $\sum_s \pi_s\big(aX(s) + bY(s)\big) = a\sum_s \pi_s X(s) + b\sum_s \pi_s Y(s)$. ∎

So doubling an investment doubles its mean and its standard deviation, but multiplies its variance by 4, the point the lecturer makes. Adding a constant moves the mean and leaves the variance alone. The standard deviation scales the same way as the payoff, which is why graphs of "mean against standard deviation" behave well, and this is the quantity the course uses from now on.

> **Worked example 7.1: same mean, same standard deviation, different risk**
>
> Let $X$ equal $+1$ or $-1$ with probability $\tfrac12$ each. Let $Y$ equal $\tfrac13$ with probability $0.9$ and $-3$ with probability $0.1$.
>
> Means: $E[X] = \tfrac12(1) + \tfrac12(-1) = 0$. $E[Y] = 0.9\cdot\tfrac13 + 0.1\cdot(-3) = 0.3 - 0.3 = 0$.
>
> Variances: $\operatorname{Var}(X) = \tfrac12(1-0)^2 + \tfrac12(-1-0)^2 = 1$. $\operatorname{Var}(Y) = 0.9\cdot\big(\tfrac13\big)^2 + 0.1\cdot(-3)^2 = 0.9\cdot\tfrac19 + 0.1\cdot 9 = 0.1 + 0.9 = 1$.
>
> So $\sigma_X = \sigma_Y = 1$ and $E[X] = E[Y] = 0$. Yet $X$ loses half the time by at most 1, while $Y$ loses only 10 percent of the time but then loses 3.
>
> **Lesson:** the pair (mean, standard deviation) does not describe a random variable completely. Two different bets can look identical in these two numbers. The lecturer uses this pair of variables for the rest of the lecture.

A stock whose price tomorrow is 104 or 98, each with probability $\tfrac12$, has $E = \tfrac12(104) + \tfrac12(98) = 101$ and variance $\tfrac12(3)^2 + \tfrac12(3)^2 = 9$, so $\sigma = 3$. We will price this stock in Section 7.6.

## 7.3 Joint distributions, covariance and independence

### The real problem: two risks together

What matters for a portfolio is not just how risky each asset is, but whether they tend to do well or badly *at the same time*. Knowing $X$ alone and $Y$ alone does not tell you that. The lecturer stresses a fact that is easy to forget: knowing the probabilities of each variable by itself (the **marginal distributions**) does not determine the probabilities of the outcomes together (the **joint distribution**).

For our $X$ and $Y$ there are four joint outcomes. Write $p(x, y)$ for the probability that $X = x$ and $Y = y$ simultaneously. For the marginals to be right, each row and column must add up: $p(1, \tfrac13) + p(1, -3) = 0.5$, $p(-1, \tfrac13) + p(-1,-3) = 0.5$, $p(1,\tfrac13) + p(-1,\tfrac13) = 0.9$, $p(1,-3) + p(-1,-3) = 0.1$. Many tables satisfy this. Here are three.

| Joint distribution | $p(1, \tfrac13)$ | $p(-1, \tfrac13)$ | $p(1, -3)$ | $p(-1, -3)$ | Relationship |
|---|---|---|---|---|---|
| A: positively linked | 0.50 | 0.40 | 0.00 | 0.10 | $X$ high tends to go with $Y$ high |
| B: independent | 0.45 | 0.45 | 0.05 | 0.05 | no link at all |
| C: negatively linked | 0.40 | 0.50 | 0.10 | 0.00 | $X$ high tends to go with $Y$ low |

<!-- visual:f7-1 -->

The figure draws the four cells for A and B, with each cell's area proportional to its probability. Look at the "long diagonal" (both variables above their means, or both below) against the "off diagonal" (one above, one below). Table A puts 60 percent of the probability on the long diagonal; table B puts 50 percent there; table C puts only 40 percent.

### Covariance

The **covariance** of $X$ and $Y$ is the expected product of their deviations from their means:

$$
\operatorname{Cov}(X, Y) = E\big[(X - \bar X)(Y - \bar Y)\big] = \sum_{x, y} p(x, y)\,(x - \bar X)(y - \bar Y).
$$

Why does this detect "moving together"? On the long diagonal, both deviations have the same sign, so their product is positive; off the diagonal the deviations have opposite signs, so the product is negative. A joint distribution that loads probability on the long diagonal produces a positive covariance and one that loads the off diagonal produces a negative one. Covariance does not require the variables to be in the same units, and its sign is the signal.

**The correlation** rescales covariance to remove units: $\rho_{XY} = \operatorname{Cov}(X, Y)/(\sigma_X \sigma_Y)$, which always lies between $-1$ and $1$ (a consequence of the Cauchy–Schwarz inequality, which we do not prove here). (The lecture uses correlation later, in a market test, and describes it as covariance "normalized".) For our $X, Y$ with $\sigma_X = \sigma_Y = 1$, correlation and covariance coincide.

> **Worked example 7.2: three covariances**
>
> Since $\bar X = \bar Y = 0$, each term is $p(x,y)\cdot x\cdot y$.
>
> Table A: $0.5\cdot(1)(\tfrac13) + 0.4\cdot(-1)(\tfrac13) + 0\cdot(1)(-3) + 0.1\cdot(-1)(-3) = \tfrac16 - \tfrac{2}{15} + 0 + \tfrac{3}{10} = \tfrac{5 - 4 + 9}{30} = \tfrac13$.
>
> Table B: $0.45\cdot\tfrac13 - 0.45\cdot\tfrac13 + 0.05\cdot(-3) + 0.05\cdot 3 = 0.15 - 0.15 - 0.15 + 0.15 = 0$.
>
> Table C: $0.4\cdot\tfrac13 - 0.5\cdot\tfrac13 + 0.1\cdot(-3) + 0 = -\tfrac1{30} - \tfrac{9}{30} = -\tfrac13$. (Here $0.4/3 - 0.5/3 = -0.1/3 = -\tfrac1{30}$ and $0.1\cdot(-3) = -0.3 = -\tfrac{9}{30}$.)
>
> So $\operatorname{Cov}_A = +\tfrac13$, $\operatorname{Cov}_B = 0$, $\operatorname{Cov}_C = -\tfrac13$, and the correlations are $\tfrac13, 0, -\tfrac13$. Notice that the three tables share exactly the same $X$ alone and $Y$ alone.

An equivalent formula is often faster by hand. Expanding the product and using linearity of expectation (the constants $\bar X$, $\bar Y$ come out of the expectation), $E[(X - \bar X)(Y - \bar Y)] = E[XY] - \bar X\,E[Y] - \bar Y\,E[X] + \bar X \bar Y = E[XY] - \bar X \bar Y - \bar X \bar Y + \bar X \bar Y = E[XY] - \bar X \bar Y$, because $E[X]=\bar X$ and $E[Y]=\bar Y$.

### Rules the lecturer uses

> **Proposition 7.2 (properties of covariance)**
>
> (a) $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$. (b) Covariance is linear in each argument: $\operatorname{Cov}(aX + bZ, Y) = a\operatorname{Cov}(X, Y) + b\operatorname{Cov}(Z, Y)$, and the same in the second slot. (c) $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$. (d) $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.

**Proof.** (a) The formula is symmetric in $x$ and $y$. (b) Replacing $X$ by $aX + bZ$ replaces each deviation $X - \bar X$ by $a(X - \bar X) + b(Z - \bar Z)$, so the sum splits into an $a$-part and a $b$-part. (c) Put $Y = X$ in the definition and compare with the definition of variance. (d) By (c), $\operatorname{Var}(X+Y) = \operatorname{Cov}(X+Y, X+Y)$. By linearity in the first slot this is $\operatorname{Cov}(X, X+Y) + \operatorname{Cov}(Y, X+Y)$, and by linearity in the second slot it expands into $\operatorname{Cov}(X,X) + \operatorname{Cov}(X,Y) + \operatorname{Cov}(Y,X) + \operatorname{Cov}(Y,Y)$. With (a) and (c) this is the claimed formula. ∎

Applying (d) to $aX$ and $bY$, then Proposition 7.1 to the two variance terms and (b) to the covariance term ($\operatorname{Cov}(aX, bY) = ab\operatorname{Cov}(X,Y)$), gives the general rule for two weights $a, b$:

$$
\operatorname{Var}(aX + bY) = a^2\operatorname{Var}(X) + b^2\operatorname{Var}(Y) + 2ab\operatorname{Cov}(X, Y).
$$

### Independence

Two random variables are **independent** if $p(x, y) = P(X = x)\,P(Y = y)$ for every pair: the joint table is the product of the marginals. Table B is that product: $0.45 = 0.5 \times 0.9$ and $0.05 = 0.5\times 0.1$. In the lecturer's words, knowing that $Y$ had a good outcome tells you nothing about $X$. In Table A, by contrast, knowing $X = 1$ forces $Y = \tfrac13$, so $X$ carries a great deal of information about $Y$.

> **Proposition 7.3 (independence implies zero covariance)**
>
> If $X$ and $Y$ are independent then $\operatorname{Cov}(X, Y) = 0$.

**Proof.** Using $\operatorname{Cov}(X,Y) = E[XY] - \bar X \bar Y$ and independence, $E[XY] = \sum_{x,y} x\,y\,P(X=x)P(Y=y) = \big(\sum_x x P(X=x)\big)\big(\sum_y y P(Y=y)\big) = \bar X \bar Y$. Hence the covariance is zero. ∎

The converse is false. Exercise 4 gives a pair that is completely dependent and yet has zero covariance. Covariance only measures *linear* co-movement; independence is the stronger statement.

## 7.4 Diversification

### The real problem: does splitting your money help?

Suppose $X$ and $Y$ each have mean 0 and standard deviation 1. Putting half your money in each looks like a waste: each alone has the same risk. The lecturer calls the result "shocking", and it is the central mathematical fact of the first half of this chapter.

### Two assets

Let the portfolio $P = \tfrac12 X + \tfrac12 Y$, half the payoff of each. By linearity of expectation (Proposition 7.1) its mean is $\tfrac12\bar X + \tfrac12\bar Y = 0$: the expectation has not moved. Its variance, by the two-weight rule with $a = b = \tfrac12$ and $\sigma_X = \sigma_Y = 1$, is

$$
\operatorname{Var}(P) = \tfrac14\operatorname{Var}(X) + \tfrac14\operatorname{Var}(Y) + 2\cdot\tfrac14\operatorname{Cov}(X, Y) = \tfrac12 + \tfrac12\operatorname{Cov}(X,Y).
$$

> **Worked example 7.3: half and half under three joint distributions**
>
> Independent (Table B): $\operatorname{Var}(P) = \tfrac12$, so $\sigma_P = 1/\sqrt2 \approx 0.7071$.
>
> Positively linked (Table A): $\operatorname{Var}(P) = \tfrac12 + \tfrac12\cdot\tfrac13 = \tfrac23$, so $\sigma_P \approx 0.8165$.
>
> Negatively linked (Table C): $\operatorname{Var}(P) = \tfrac12 - \tfrac16 = \tfrac13$, so $\sigma_P \approx 0.5774$.
>
> In every case the expectation is still 0 and the standard deviation has fallen below 1. In general, with equal standard deviations $\sigma$ and correlation $\rho$, $\operatorname{Var}(P) = \sigma^2(1 + \rho)/2$, which is below $\sigma^2$ unless $\rho = 1$ (perfect positive correlation). For these particular $X$ and $Y$ that can never happen: every joint table with the right marginals has the form $p(1,-3) = t$, $p(-1,-3) = 0.1 - t$, $p(1,\tfrac13) = 0.5 - t$, $p(-1,\tfrac13) = 0.4 + t$ with $0 \le t \le 0.1$, and its covariance is $\tfrac13 - \tfrac{20}{3}t$. So the covariance can only range from $-\tfrac13$ (Table C, $t = 0.1$) to $+\tfrac13$ (Table A, $t = 0$), and the half-and-half portfolio always has a standard deviation of at most $0.8165$.

Why does this happen? Off the long diagonal, one asset is doing well while the other does badly, so the two outcomes partly cancel and the portfolio's outcome is closer to its mean. The more probability lies off the diagonal, the more cancellation. The lecturer's historical illustration is Antonio's ships in Shakespeare: ships on different oceans have (he assumes) independent dangers, so the expected cargo is unchanged and the variance is much smaller.

### Many independent assets

> **Theorem 7.4 (diversification of independent risks)**
>
> Let $X_1, \ldots, X_N$ be independent random variables with the same mean $\mu$ and the same variance $\sigma^2$. Put $1/N$ of your money in each, getting $P_N = \tfrac1N(X_1 + \cdots + X_N)$. Then $E[P_N] = \mu$, $\ \operatorname{Var}(P_N) = \sigma^2/N$ and $\sigma_{P_N} = \sigma/\sqrt N$.

**Proof.** The mean is $\tfrac1N\cdot N\mu = \mu$ by linearity. For the variance, write $\operatorname{Var}(P_N) = \operatorname{Cov}(P_N, P_N)$ (Proposition 7.2(c)) and expand both slots by linearity (Proposition 7.2(b)), exactly as in the proof of (d) but with $N$ terms in each slot. This gives $\operatorname{Var}(\sum_i \tfrac1N X_i) = \sum_i \tfrac1{N^2}\sigma^2 + \sum_{i\ne j}\tfrac1{N^2}\operatorname{Cov}(X_i, X_j)$, and every covariance in the second sum is 0 by Proposition 7.3. The first sum is $N\cdot\sigma^2/N^2 = \sigma^2/N$. Taking the square root gives the last claim. ∎

The lecturer's own wording of the proof: each investment has $1/N$ of the money, hence variance $\tfrac1{N^2}\sigma^2$, and there are $N$ of them, hence $\tfrac1N\sigma^2$. Notice the rate. Ten independent assets cut the standard deviation to about 32 percent of its original value. To halve the standard deviation you need four assets; to cut it by a factor of ten you need a hundred.

| Number of independent assets $N$ | 1 | 2 | 5 | 10 | 20 | 50 | 100 |
|---|---|---|---|---|---|---|---|
| Standard deviation, with $\sigma = 1$ | 1.0000 | 0.7071 | 0.4472 | 0.3162 | 0.2236 | 0.1414 | 0.1000 |

A spreadsheet reproduces this table with one formula copied down a column: put $N$ in column A and `=1/SQRT(A2)` in column B. Sanity check by hand for $N = 2$: $1/\sqrt2 = 0.7071$, matching Worked example 7.3.

### Beyond the course: when the risks are not independent

*Beyond the course.* Real assets are rarely independent. Suppose all $N$ assets have variance $\sigma^2$ and every pair has the same correlation $\rho$. Using the same expansion as in the proof above, there are $N$ variance terms of size $\sigma^2/N^2$ and $N(N-1)$ covariance terms of size $\rho\sigma^2/N^2$, so

$$
\operatorname{Var}(P_N) = \sigma^2\left(\frac1N + \Big(1 - \frac1N\Big)\rho\right) \xrightarrow{N\to\infty} \rho\,\sigma^2.
$$

The variance never falls below $\rho\sigma^2$. Diversification removes the part of the risk the assets do *not* share, and leaves the common part untouched. This is exactly the lecturer's qualification, "it's not all diversification. It's diversification of independent risks", which Lecture 23 returns to when it derives the covariance pricing theorem (ECON 251, Lecture 23). The interactive below lets you see the floor.

<!-- visual:f7-2 -->

<!-- visual:i7-1 -->

### Sums, the bell curve, and thin tails

One more background fact from Lecture 14. When you add many independent random variables of the kind above, the sum is approximately **normally distributed**: the bell curve, which is completely described by its mean and standard deviation. (This is the central limit theorem. The lecturer does not prove it and says he does not want to speak too precisely about it; we do not prove it either.) The surprising part is how different the pieces can be. Each $X$ takes only the values $\pm1$, each $Y$ only $\tfrac13$ and $-3$, yet a sum of thirty of either can take many values and, once rescaled, both begin to resemble the same bell curve. (The lopsided $Y$ gets there more slowly: a sum of thirty copies is still visibly skewed towards its rare large losses.)

The bell curve has **thin tails**: the probability of a value far from the mean falls to zero extremely fast, so giant outliers are essentially impossible. The lecturer points out that much of classical economics is built on normal distributions for this reason, but real markets show many more outliers than a normal distribution allows. So "things seem independent, hence normal" must fail somewhere, and the failure matters for risk. This chapter's tools (mean, standard deviation, covariance) are therefore best seen as a first approximation.

> **Warning: what diversification does not do**
>
> It does not reduce risk that all assets share, it does not change the expectation, and it is a statement about variance, not about the worst case. In Table A, the half-half portfolio still has a 10 percent chance of the combined outcome $\tfrac12(-1) + \tfrac12(-3) = -2$.

## 7.5 Conditional and iterated expectations: a computing tool

### The real problem: valuing something that unfolds over time

If a payoff depends on a long sequence of events, such as a baseball series, a bond that pays only if a company survives for five years, or an interest rate that moves every year, listing all possible histories is hopeless: the number of histories doubles with every step. The lecturer's solution is one idea used over and over for the rest of the course: **work backwards from the end, averaging opinions**. The idea rests on conditional expectation and the law of iterated expectations.

### Conditional expectation

A **conditional expectation** is simply an expectation recomputed with probabilities updated to reflect new information. If you learn that event $B$ happened, delete all outcomes outside $B$ and rescale the remaining probabilities so that they again add to 1. In Table A of Section 7.3, suppose you learn that $Y = \tfrac13$. The two surviving cells have probabilities 0.5 (for $X=1$) and 0.4 (for $X=-1$), which add to 0.9, so the new probabilities are $0.5/0.9 = \tfrac59$ and $0.4/0.9 = \tfrac49$. The lecture reaches the same number: given the good outcome of $Y$, the chance that $X$ also had its good outcome is $\tfrac59$. Hence

$$
E[X \mid Y = \tfrac13] = \tfrac59(1) + \tfrac49(-1) = \tfrac19, \qquad E[X \mid Y = -3] = \frac{0\cdot 1 + 0.1\cdot(-1)}{0.1} = -1.
$$

Before you knew anything about $Y$, your expectation of $X$ was 0. After you learn $Y$, it is $\tfrac19$ or $-1$, and you cannot know in advance which. But the *average* of your two possible updated opinions must return to where you started: $0.9\cdot\tfrac19 + 0.1\cdot(-1) = 0.1 - 0.1 = 0 = E[X]$.

> **Theorem 7.5 (law of iterated expectations)**
>
> The expectation of $X$ equals the expectation, over the possible pieces of information $y$, of the conditional expectation: $E[X] = \sum_y P(Y = y)\, E[X \mid Y = y]$.

**Proof.** With a joint table $p(x, y)$ and marginal $q_y = P(Y=y)$, the conditional expectation is $E[X\mid Y=y] = \sum_x x\,p(x,y)/q_y$. Therefore $\sum_y q_y E[X\mid Y=y] = \sum_y\sum_x x\,p(x,y) = E[X]$. ∎

**The same law when you already know something.** The proof never used anything special about the starting probabilities, so it holds just as well if every probability has already been updated on some earlier information. In the many-period setting of Section 7.6 this reads as follows. Write $E_t$ for the expectation given everything known at date $t$, and suppose that what is known at date $t+1$ includes everything known at date $t$ (nothing is forgotten). Then

$$
E_t\big[\,E_{t+1}[X]\,\big] = E_t[X]:
$$

today's expectation of tomorrow's expectation is today's expectation. (Apply Theorem 7.5 with the probabilities conditioned on date-$t$ information and with $Y$ standing for what is learnt between $t$ and $t+1$.) This is the version used for trees and for prices over time.

The lecturer states it as common sense: "your average opinion has to always stay the same as" what you started with. If you believe the Yankees have a 70 percent chance of winning a series, and you think that a first-game win would raise your belief to 80 percent while a loss would lower it to 65 percent, those cannot be arbitrary numbers. The probability $q$ of a first-game win must satisfy $0.8q + 0.65(1 - q) = 0.7$, which gives $q = \tfrac13$. If it did not, your present belief of 70 percent would be inconsistent with how you expect to revise it.

### The World Series: brute force against a tree

Suppose the Yankees win each game with probability 0.6, independently of everything that has happened, and the series goes to the first team with two wins (a best-of-three; Exercise 8 does a best-of-five). The lecturer deliberately excludes the idea that a pitcher's performance changes the odds. The assumption is not realistic; it is what makes the tree simple.

**Brute force.** List the $2^3 = 8$ sequences of three games (played out in full, even if the series would have ended early). The Yankees win the series on the sequences with at least two wins, which have probability $0.6^3 + 3\cdot 0.6^2\cdot 0.4 = 0.216 + 0.432 = 0.648$.

**Iterated expectations.** Notice that only the *score* matters, not the order of wins and losses. A win followed by a loss leaves the series at 1–1, just as a loss followed by a win does. So the tree **recombines**: nodes that reflect the same information are merged. Instead of 1, 2, 4, 8 nodes per level the tree has 1, 2, 3, 4, growing linearly, not exponentially. Write $V(a, b)$ for your probability that the Yankees win the series when they have $a$ wins and the Dodgers have $b$. At the end, $V(2, b) = 1$ and $V(a, 2) = 0$. Working backwards, at each interior node your opinion is the average of what it will be next period, as weighted by the probabilities of the two possible next games:

$$
V(a, b) = 0.6\,V(a+1, b) + 0.4\,V(a, b+1).
$$

<!-- visual:f7-3 -->

> **Worked example 7.4: the best-of-three by backward induction**
>
> Level 2 (one game left, 1–1): $V(1,1) = 0.6\cdot 1 + 0.4\cdot 0 = 0.6$.
>
> Level 1: $V(1, 0) = 0.6\cdot V(2,0) + 0.4\cdot V(1,1) = 0.6 + 0.4\cdot 0.6 = 0.84$. $V(0, 1) = 0.6\cdot V(1,1) + 0.4\cdot V(0,2) = 0.36 + 0 = 0.36$.
>
> Level 0: $V(0, 0) = 0.6\cdot 0.84 + 0.4\cdot 0.36 = 0.504 + 0.144 = 0.648$.
>
> The answer agrees with the brute-force 0.648. We also got something extra for free: after a first-game win your belief is 84 percent, after a loss 36 percent.

The same recursion handles a best-of-seven: run it on a grid and read off the answer, $0.7102$ (rounded). The better team's chance rises with the length of the series, from 0.6 for one game to 0.648 to 0.710. The lecture does this in a spreadsheet: copy one formula, "average of the cell above and the cell below, weighted by 0.6 and 0.4", across a block of cells and put 1s where the Yankees have already clinched. Every cell is a copy of the same formula, which is why it is instantaneous.

```
for each score (a, b) from the end of the series back to (0, 0):
    if a == wins_needed:  V[a][b] = 1
    elif b == wins_needed: V[a][b] = 0
    else:                  V[a][b] = p * V[a+1][b] + (1 - p) * V[a][b+1]
```

Here is how much work this saves. A series of up to $n$ games has $2^n$ histories; for $n = 30$ that is about a billion. The recombining tree has only a few hundred nodes. This is the method the course uses for bonds: "you do it by backward induction because of the law of iterated expectations". Chapter 5 used backward induction without uncertainty to value dynamic claims; Chapter 8 will make it the central tool. Its price is an assumption: the future must look the same from two histories that reach the same node (here: same score), which is the only reason the nodes can be merged.

## 7.6 The rational expectations hypothesis

### The real problem: what is an uncertain payoff worth today?

Take a stock that will be worth 104 or 98 tomorrow, each with probability $\tfrac12$. Everyone knows these numbers. What would the market pay for it today? Under certainty we know the answer: the present value of the payoff (Chapter 3). With uncertainty we need a rule that replaces the uncertain outcome by a certain number.

### Definition

> **Definition: rational expectations hypothesis (Lecture 15)**
>
> Traders know the probabilities of future events and value an uncertain future payoff by discounting its *expected* value at the riskless rate of interest. If a claim pays $X$ next period and the riskless one-period interest rate is $r$, its price today is $\;P = \dfrac{E[X]}{1 + r}.$

Behind this is a simple model of behavior: each person maximizes their payoff this period plus the discounted *expected* payoff next period. Everything uncertain is replaced by its mean, and then it is discounted as in the earlier chapters. The lecturer calls this "the expectation theory of pricing". He says outright that the assumption will be dropped later, but wants first to take it literally and see what follows.

> **Worked example 7.5: pricing the 104/98 stock**
>
> Expected payoff: $E[X] = \tfrac12(104) + \tfrac12(98) = 101$. With no discounting the price is 101. With a discount factor $100/101$ (that is, $r = 1\%$) the price is $101\cdot\tfrac{100}{101} = 100$.
>
> Now change the payoffs to 106 or 96, each with probability $\tfrac12$. The mean is $\tfrac12(106) + \tfrac12(96) = 101$ again, so the price is still 100 even though the standard deviation has risen from 3 to 5.
>
> **Lesson:** under this hypothesis the variance of the payoff plays no role in the price. Only the expectation matters.

This is a strong claim, and it is worth pausing on where it is uncomfortable. In Section 7.2 we said that people dislike standard deviation; here the price ignores it. The lecturer does not resolve this in Lectures 14 and 15. He flags it, and what follows in the course (the covariance pricing theorem of Lecture 23, whose conclusion he calls "shocking") changes the pricing rule so that risk shows up as a covariance with the market. For now we study what the simple rule implies.

### What the hypothesis predicts: prices are forecasts

If the price today equals the discounted expectation of tomorrow's payoff, we can run the argument backwards. An uninformed outsider who does not know the firm can learn its expected value by reading its price: $E[\text{tomorrow's payoff}] = (1 + r)\cdot P$. As the lecturer says, "instead of learning about the stocks, you can learn all you need to learn, perhaps, by looking at the price." The market has absorbed the work of studying the firm, the product and the managers.

The same logic extends over several periods, and this is where the law of iterated expectations (Theorem 7.5) enters. Let $p_t$ be the price at date $t$ of a claim that pays no dividend, and let $E_t$ mean "expectation given everything known at date $t$". The rule says $p_t = E_t[p_{t+1}]/(1+r)$ at every date. Apply it twice:

$$
p_t = \frac{E_t[p_{t+1}]}{1+r} = \frac{E_t\big[\,E_{t+1}[p_{t+2}]/(1+r)\,\big]}{1+r} = \frac{E_t[p_{t+2}]}{(1+r)^2}.
$$

The middle step pulls the constant $1/(1+r)$ out of the expectation (linearity). The last step is the law of iterated expectations in its conditional form (stated after Theorem 7.5): the expectation today of your expectation tomorrow is your expectation today. By induction (Exercise 11) $E_t[p_{t+k}] = (1+r)^k p_t$. Hence the best forecast of the future price, at any horizon, is today's price grown at the riskless rate. This is the sense in which the lecture says that "the best predictor of a firm's valuation in the future is its stock price today". Numerically, with $p_t = 100$ and $r = 4\%$ a year, the two-year forecast is $100\cdot 1.04^2 = 108.16$.

> **Warning: what the formula assumes**
>
> Prices here are those of claims that pay nothing in between, and the discount is the *riskless* rate, assumed constant, with no premium for risk. With dividends the formula $E_t[p_{t+k}] = (1+r)^k p_t$ must be corrected for the expected dividends paid along the way; with a risk premium the pricing rule itself changes. These simplifications are the lecturer's, and the second one is the reason the course returns to the subject.

## 7.7 Testing the hypothesis: stock prices and orange juice

### A test the lecturer ran

Because the hypothesis predicts that today's price is a good forecast of tomorrow's, it can be tested. One run of the experiment proves nothing, since prices will go up or down, so the test must average over many days. The lecture reports a back-test done at the lecturer's hedge fund: invest 100 dollars every day from 1 January 1980 in the 500 stocks of the S&P 500 and record the change in value by the next day. Over roughly 30 years of 250 trading days (about 7,500 days), the cumulative gain was only a few hundred dollars in total, so the average one-day gain was a tiny fraction of a percent. The lecturer does not claim to remember the exact figure and neither do we. Compared with knowing nothing about tomorrow's price, which could be 3 or 500 or 75 per share, today's price is accurate to within a fraction of a percent.

The lecturer immediately notes a refinement: the gain should be compared with the discount. At 4 percent a year the one-day discount is about $4\%/250 = 0.016\%$ per day, which pulls the observed gain even closer to zero, though "it doesn't come exactly equal to 0". A small positive gap remains, and "we're going to see that we need something else to make up the difference".

### Trying to beat the forecast

If prices are good forecasts, can clever selection do better? The lecture reports three variations:

- Invest only in stocks that went up yesterday (momentum), and sell short those that went down. The result was no better, "closer to 0 now".
- Compute the correlation between a stock's move on a day and its move $k$ days earlier, for $k$ up to about 27. Almost none of these correlations is statistically significant.
- Buy the stocks with the best twelve-month record and short the worst; the cumulative return "gets almost exactly back to 0".

*Beyond the course.* What does "statistically significant" mean for the correlation bars? If there were no true correlation, the sample correlation from $n$ days would typically fall within about $\pm 1.96/\sqrt n$ of zero. For $n = 7{,}500$ this band is $\pm 0.0226$. A measured correlation of 0.01 would therefore be indistinguishable from zero, while 0.05 would not. This is my calculation of the standard rule, which the lecture describes only as a "blue band" of insignificance.

### Richard Roll's oranges

The most striking test described in the lecture is due to Richard Roll. About 97 percent of the oranges used for concentrated orange juice grow near Orlando, Florida, so one weather pattern governs the supply. Four hours of freezing temperatures start to kill trees, so weather moves the price. The US Weather Bureau spent about 250 million dollars building forecasting units. Roll asked two questions of the data:

1. Does a weather forecast, added to today's orange juice price, improve the forecast of tomorrow's price? The answer: no. Statistically, "the weather + prices does not improve price forecast".
2. Does a surprise change in the price improve the forecast of the weather? The answer: yes. When the price jumped unexpectedly, the actual weather turned out worse than the official forecast, as if the traders had learnt something about the weather that the forecasters had not.

The explanation is the hypothesis itself. People buying and selling juice read the weather reports too, and "billions of dollars" ride on it, so the information is already in the price (the first finding). They also have better weather forecasting than the government, so the price reveals information that the official forecast lacks (the second). The lecturer calls it "a stunning confirmation", and describes the "rational expectations school", whose leaders included Fama, as believing that this pricing was "the best-documented truth in all of the social sciences". The lecture dates the high-water mark of the theory to about 1983.

> **What the evidence does and does not show**
>
> The tests show that prices are hard to forecast with public information, so they are consistent with a world where prices already contain it. They do not show that prices equal fundamental value, that people are rational, or that the simple rule $P = E[X]/(1+r)$ holds exactly. The lecturer says so himself: the data support the advice that if you know nothing and want to know something about the future, you should look at today's prices, but he warns that the fit will turn out less precise than Roll's results suggest. A small positive average gain remains unexplained by the simple rule.

## 7.8 Default probabilities hidden in bond prices

### The real problem: how likely is a borrower to fail?

The next most important uncertainty, after the payoff of a business, is whether a borrower pays at all. You could study the country or the company. The rational expectations hypothesis offers a shortcut: if prices already contain expectations, then the probability of default can be *read off* the prices. The lecture states that "you can infer more about the odds of corporate or sovereign bonds defaulting by looking at their prices than by reading about the financial condition of their issuers".

### One period

Take two one-year bonds, each promising 100. The American bond pays 100 for sure and trades at 95. The Argentine bond pays 100 if there is no default, which has probability $1 - d$, and pays 0 if there is a default, probability $d$. Its price is 80. (The lecture's example is deliberately stylized; we adopt zero payment after default for now.)

The American bond tells us the market discount: 100 for sure is worth 95, so the discount factor is $0.95$ and the riskless rate is $100/95 - 1 \approx 5.26\%$. The rational expectations rule says the Argentine price is the expected payoff, discounted:

$$
80 = 0.95\,\big[(1 - d)\cdot 100 + d\cdot 0\big] = 95\,(1 - d).
$$

Hence $1 - d = 80/95 \approx 0.8421$ and $d = 15/95 = 3/19 \approx 0.1579$. The lecturer rounds to "something like 15 percent... maybe 16 percent". Check: $95\,(1 - 0.1579) = 80$.

There is a faster way to see it. The Argentine bond pays 100 only in the survival state. The American bond pays 100 in *all* states. So the ratio of the prices is simply the probability of the state where the Argentine bond pays: $80/95$. "The chance of Argentina paying divided by the chance of America paying" must equal that ratio.

### Credit default swaps

A **credit default swap** (CDS) pays 1 dollar for every dollar of principal if the bond defaults within a period; with partial recovery it pays the loss. Under our assumptions its price is the discounted expected payment: $0.95\cdot d\cdot 100 = 15$ per 100 of principal. Observe $80 + 15 = 95$: holding the Argentine bond *and* the swap pays 100 in every state, exactly what the American bond pays, and costs the same. So the swap and the bond-price method give the same default probability, which is why the lecturer calls the swap "sort of overkill", "another way" to get the same number. (The lecturer also warns that the sheer size of such swaps would be one of the causes of the crisis, a theme for later chapters.)

### Two periods

Now use zero-coupon bonds, which pay a single amount at maturity. Let the one-year and two-year American bonds, paying 1 dollar, cost $0.9$ and $0.72$. The Argentine one-year and two-year bonds cost $0.54$ and $0.216$. Let $d_1$ be the probability of default in year one and $d_2$ the probability of default in year two *given survival through year one*. If Argentina defaults in the first year it will not pay the two-year bond either.

<!-- visual:f7-4 -->

> **Worked example 7.6: reading $d_1$, $d_2$ and a two-year swap from prices**
>
> One-year Argentine bond: pays 1 only if there is no default in year one, so $0.54 = 0.9\,(1 - d_1)$. Thus $1 - d_1 = 0.54/0.9 = 0.6$ and $d_1 = 0.4$.
>
> Two-year Argentine bond: pays 1 only if there is no default in either year, with probability $(1 - d_1)(1 - d_2)$, discounted by the American two-year price: $0.216 = 0.72\,(1 - d_1)(1 - d_2)$. So $(1-d_1)(1-d_2) = 0.216/0.72 = 0.3$, and $1 - d_2 = 0.3/0.6 = 0.5$, so $d_2 = 0.5$.
>
> The market therefore sees a 40 percent chance of default in year one, and, if the country survives that, a 50 percent chance in year two. The chance of surviving both years is $0.3$, so the chance of default within two years is $0.7$.
>
> A two-year swap pays 1 at the date of default. It pays in year one with probability $d_1 = 0.4$ (worth $0.9\cdot 0.4 = 0.36$) and in year two with probability $(1 - d_1)d_2 = 0.6\cdot0.5 = 0.3$ (worth $0.72\cdot0.3 = 0.216$). Its price is $0.36 + 0.216 = 0.576$.

The lecturer wonders aloud whether $d_2$ is "cumulative" default. In his tree $d_2$ multiplies $(1-d_1)$, so it is the conditional probability described above. This is the kind of reading you should double check before using a number from a calculation.

If recovery is zero there is a shortcut: the price of a zero-coupon Argentine bond divided by the price of the corresponding American bond is the survival probability to that date: $0.54/0.9 = 0.6$ and $0.216/0.72 = 0.3$. Dividing the second by the first gives the conditional survival probability for year two, $1 - d_2 = 0.3/0.6 = 0.5$.

### What recovery changes

Often a defaulting borrower pays part of what it owes. If the bond pays $R$ (rather than 0) in default, the price is $0.95\,[(1 - d)\cdot 100 + d\cdot R]$, which you solve for $d$. A swap then pays only the loss $100 - R$, so its price is $0.95\,d\,(100 - R)$. Exercise 14 works an example. Recovery makes the inference weaker: from a single price you cannot separate a high chance of a small loss from a small chance of a large loss.

### Limits of reading default risk off prices

The lecture reports charts of market-implied default probabilities of about 1.5 percent within one year and 10 percent within ten years for JP Morgan, and about 25 percent within ten years for Citibank, calling these "shockingly high". Those figures come from the lecturer's presentation and we do not independently verify them here.

*Beyond the course.* A caution on what these numbers mean. Under the strict rational expectations rule, the number extracted from prices is the true default probability. If investors also dislike default risk, a bond sells for *less* than the expectation rule predicts, and the implied $d$ overstates the real chance of default. The lecture opens this section by saying that one *could* be a rational expectations believer for whom default "is just no big deal", and promises that default "changes a lot of things". So read implied probabilities as what the simplest theory says the market believes, not as direct measurement.

## 7.9 Uncertain discount rates and hyperbolic discounting

### The real problem: the interest rate itself is uncertain

Sections 7.6 to 7.8 let the *payoff* be uncertain and kept the discount fixed. The lecture's last theme is the reverse. Irving Fisher's impatience, and the interest rate that expresses it, is "the key to finding out the value of everything" (Lecture 14), so the natural next step is to make that uncertain. Doing so changes the answer even though the average rate does not change, which contrasts with Section 7.6 where only the mean payoff mattered.

### The discount function

Let $D(t)$ be the price today of one dollar for sure at time $t$. With a constant interest rate $r$, $D(t) = (1+r)^{-t}$, which declines **exponentially**, as in Chapters 3 and 5. A constant 5 percent rate makes $D(100) = 1.05^{-100} \approx 0.0076$, so the lecture's point is that a year in the distant future is nearly weightless. Environmental reports, he notes, devote half of their pages to the right discount rate for exactly this reason.

### Uncertain rates: a tree

Let the rate today be 100 percent. Next year it is 200 percent or 50 percent, with probability $\tfrac12$ each; the year after it is 400, 100 or 25 percent, and so on. At each step the rate is multiplied or divided by 2, a **geometric random walk**. This is a deliberately extreme example, chosen so that the arithmetic is easy. The standard finance model of this type, which the lecture calls "the basic model of finance", starts at a realistic rate such as 4 percent and moves up or down by a factor of about 1.16 each year.

The discount at a node with rate $r$ is $\delta = 1/(1 + r)$. A dollar paid at time $t$ is valued by backward induction: at time $t$ it is worth 1, and at each earlier node its value is $\delta$ times the average of its values at the two successors. This is exactly the procedure of Section 7.5, applied to a discount tree.

> **Worked example 7.7: $D(1)$, $D(2)$, $D(3)$**
>
> $D(1) = 1/(1 + 100\%) = \tfrac12$.
>
> $D(2)$: at the two nodes of year 1 the discounts are $\tfrac13$ (rate 200%) and $\tfrac23$ (rate 50%), so the value of the dollar one year from now is $\tfrac12\cdot\tfrac13 + \tfrac12\cdot\tfrac23 = \tfrac12$. Discounted a further year at 100 percent: $D(2) = \tfrac12\cdot\tfrac12 = \tfrac14$.
>
> $D(3)$: at the three nodes of year 2 the rates are 400, 100 and 25 percent, so the discounts are $0.2$, $0.5$ and $0.8$. At the upper year-1 node (rate 200%): $\tfrac13\cdot\tfrac12(0.2 + 0.5) = \tfrac13\cdot0.35 = 0.11667$. At the lower year-1 node (rate 50%): $\tfrac23\cdot\tfrac12(0.5 + 0.8) = \tfrac23\cdot0.65 = 0.43333$. Today: $D(3) = \tfrac12\cdot\tfrac12(0.11667 + 0.43333) = \tfrac12\cdot0.275 = 0.1375$.
>
> Compare a constant 100 percent: $D(3) = \tfrac18 = 0.125$. The uncertain rate gives a *larger* value, $0.1375$. By the same method $D(4) = 0.08495$ against $0.0625$.

Why is $D(3)$ larger than $0.125$? Write $D(3) = \delta_0\,E[\delta_1\delta_2]$, where $\delta_k$ is the random discount for year $k$ (so $\delta_0 = \tfrac12$ is known). Here $E[\delta_1] = \tfrac12$ and $E[\delta_2] = \tfrac14(0.2) + \tfrac12(0.5) + \tfrac14(0.8) = \tfrac12$. If the two were uncorrelated, $E[\delta_1\delta_2]$ would be $\tfrac14$ and $D(3)$ would equal $0.125$. But rates persist: a low rate this year tends to be followed by a low rate next year, so the discount factors move together. Here $E[\delta_1\delta_2] = \tfrac12\cdot\tfrac13\cdot0.35 + \tfrac12\cdot\tfrac23\cdot0.65 = 0.275$ (the average of the two year-1 node values $0.11667$ and $0.43333$ of Worked example 7.7). Their covariance is $E[\delta_1\delta_2] - E[\delta_1]E[\delta_2] = 0.275 - 0.25 = 0.025 > 0$, and by the formula $\operatorname{Cov}(X,Y) = E[XY] - \bar X\bar Y$ of Section 7.3, rewritten as $E[\delta_1\delta_2] = E[\delta_1]E[\delta_2] + \operatorname{Cov}(\delta_1,\delta_2)$, this covariance is the entire difference: $D(3) = \tfrac12(0.25 + 0.025) = 0.1375$. Here is where the chapter's mathematics pays off.

*Careful.* Uncertainty does not always raise $D$ in the short run. Exercise 16 starts from a 50 percent rate, and there $D(2)$ and $D(3)$ come out *below* the constant-rate values. The robust claim is about the *long* run.

### The lecture's experiment: how people actually discount

Richard Thaler's classroom experiment, as described in Lecture 15, asks: what amount, paid in a month, in a year or in ten years, would you accept instead of 15 dollars today? Answers of about 20, 50 and 100 dollars are reported as the averages (and as close to what the students shouted out). Convert each to a per-month discount factor, the number $\delta$ with $15 = \delta^{m}\cdot(\text{amount})$ after $m$ months:

| Horizon | Amount equivalent to 15 now | Months $m$ | Per-month factor $(15/\text{amount})^{1/m}$ | Per-month rate $1/\delta - 1$ |
|---|---|---|---|---|
| 1 month | 20 | 1 | 0.7500 | 33.3% |
| 1 year | 50 | 12 | 0.9045 | 10.6% |
| 10 years | 100 | 120 | 0.9843 | 1.6% |

(The lecture states these as "33 percent... 10 percent... 2 percent".) The discount rate *falls* quickly as the horizon lengthens. Constant exponential discounting cannot produce this. If the true monthly rate were 33.3 percent, then 15 dollars today would be as good as $15\cdot(4/3)^{12} \approx 474$ dollars in a year. Nobody asks for that; the answers imply that the same person weights the gap between "today" and "next month" far more heavily than the gap between month 120 and month 121. The lecturer tells the story of asking his son to clean his room: a big difference between today and tomorrow, hardly any between 365 days and 366 days. Experiments on animals, he says, give similar results.

An explanation based on "my discount rate will fall as I mature" does not work: next year you would give the same answers to the same questions. If anything, the lecturer says, a rational person closer to death should discount *more*. This is "a big puzzle in economics". The pattern is called **hyperbolic discounting**, and the lecture's technical definition is that $D(t)$ falls like a power of $t$ (a polynomial), such as $a\,t^{-1/2}$, much more slowly than any exponential $\delta^t$. The lecturer adds that "Thaler's numbers fit $t$ to the $-\tfrac12$, if you do the right starting point"; with only three data points this is a loose fit, not a measurement of the exponent.

### The lecture's theorem, and what the numbers say

Geanakoplos offers a theory, saying "I'm not saying this is the right theory": uncertainty in the interest rate alone produces hyperbolic discounting. His claim, proved with a co-author, is that for the geometric random walk, whatever the starting rate and the volatility, $D(t)$ is eventually of the form $a\,t^{-1/2}$. Everyone had stopped computing at 30 years, because bonds do not last longer, so nobody noticed.

We can test the claim with a computer, as the lecture suggests. Take the realistic version: start at 4 percent, each year multiply or divide the rate by 1.16 with equal probabilities. Computing $D(t)$ by the backward induction above gives:

| Year $t$ | $D(t)$, uncertain rate | $1.04^{-t}$, constant 4% | Ratio | Effective yearly rate $D(t)^{-1/t} - 1$ |
|---|---|---|---|---|
| 1 | 0.96154 | 0.96154 | 1.000 | 4.00% |
| 10 | 0.66646 | 0.67556 | 0.987 | 4.14% |
| 20 | 0.44145 | 0.45639 | 0.967 | 4.17% |
| 30 | 0.30051 | 0.30832 | 0.975 | 4.09% |
| 50 | 0.15897 | 0.14071 | 1.130 | 3.75% |
| 100 | 0.05925 | 0.01980 | 2.99 | 2.87% |
| 200 | 0.02406 | 0.00039 | 61.4 | 1.88% |
| 500 | 0.009639 | $3.04\times10^{-9}$ | about 3.2 million | 0.93% |

<!-- visual:f7-5 -->

Read the table from top to bottom. Through 30 years the two functions are within 3.5 percent of each other (the largest gap, at year 23, is a ratio of 0.966), and the effective rate even rises slightly above 4 percent before falling. That is what the lecture describes as the yield curve that "goes up and then starts coming back down", and it is why traders who stopped at 30 years never saw a problem. By year 100 the uncertain-rate value is three times the constant-rate value; by year 500, one dollar is worth about one cent today, "1 percent as important as now", instead of three billionths of a dollar.

*What I checked, and what I did not.* The lecture's theorem is an asymptotic statement ($t \to \infty$), which this chapter does not prove. I computed the local log-log slope of $D(t)$ numerically for this tree. Between years 200 and 500 it is about $-1.0$, much steeper than $-\tfrac12$. It reaches $-0.76$ between years 500 and 1000, $-0.57$ between 2000 and 5000, and $-0.51$ between 10,000 and 20,000. So the $t^{-1/2}$ shape is the correct long-run limit, but with a volatility of only 16 percent a year it takes thousands of years to reach it, and the table above (out to 500 years) is in the transition. The conclusion that matters, that $D(500)$ is millions of times larger than the exponential value, does not depend on the limit.

### The intuition: low rates dominate the average

Why does uncertainty keep $D(t)$ high? The lecture's explanation has two parts. First, the arithmetic average of a rate that is doubled or halved is above its geometric average: the average of 200 percent and 50 percent is 125 percent, above 100 percent. This is the lecture's explanation of why the effective rate first rises slightly. It needs one qualification, because what is averaged is the discount factor $1/(1+r)$, not the rate, and averaging the factor pulls the other way. For a one-step move from rate $r$ to $rf$ or $r/f$ ($f > 1$), the average factor $\tfrac12\big[\tfrac{1}{1+rf} + \tfrac{1}{1+r/f}\big]$ is below $\tfrac1{1+r}$ exactly when $r < 1$; the difference has the sign of $(f + 1/f - 2)(r - 1)$, which you can check by clearing denominators. So for realistic rates, such as 4 percent (or the 50 percent start of Exercise 16), the higher average rate wins and the effective rate rises at first. At exactly 100 percent, as in Worked example 7.7, the two effects cancel ($E[\delta_1] = \tfrac12$), and the effective rate there never rises: it is 100 percent for $t = 1, 2$ and then falls (93.7 percent at $t = 3$). Second, over long horizons the value is an *average over paths*, and low-rate paths contribute enormously more than high-rate ones.

A two-case version makes this concrete. Suppose that with probability $\tfrac12$ the discount factor is $\tfrac12$ every year forever (rate 100 percent), and with probability $\tfrac12$ it is $\tfrac23$ every year forever (rate 50 percent). Then

$$
D(t) = \tfrac12\Big[\big(\tfrac12\big)^t + \big(\tfrac23\big)^t\Big].
$$

The first term shrinks much faster than the second, so for large $t$, $D(t) \approx \tfrac12\,(\tfrac23)^t$. The high-rate world is negligible and the low-rate world sets the answer, with a factor $\tfrac12$ in front, "an $a$ times". The effective yearly rate $D(t)^{-1/t} - 1$ falls from 71.4% at $t=1$ to 59.9% at $t=10$, 53.5% at $t=30$, 51.0% at $t=100$, and tends to 50 percent, the *lowest* rate in the mix. In the random walk the paths that end with a low rate also tended to have low rates along the way, which is why they count so heavily. The lecture links this to an argument of Weitzman that for the environment one should use the lowest plausible interest rate.

### Applications and limits

For long-lived projects such as climate mitigation, using the constant 4 percent discount puts a 500-year benefit at essentially zero, while the uncertain-rate discount values it at about 1 percent of an immediate benefit, and the lecture concludes that such expenditures can then be justified. The lecturer says plainly that "I personally think that we should do something about the environment", which is his view, not a mathematical result. Remember what the calculation assumes: the rate follows a geometric random walk with no limit on how low or high it can go, forever. A rate that is pulled back to a typical level would behave differently, and the lecture does not claim that this is the explanation of hyperbolic discounting, only that it is "pretty interesting".

<!-- visual:i7-2 -->

## 7.10 Exercises

1. **(Computation)** A payoff $Z$ equals 12 with probability 0.25, 4 with probability 0.5 and $-8$ with probability 0.25. Find $E[Z]$, $\operatorname{Var}(Z)$ and $\sigma_Z$. Then find the mean and standard deviation of $2Z + 1$.
2. **(Concept)** With $X$ as in Worked example 7.1 (equal chances of $+1$ and $-1$), find the mean, variance and standard deviation of $3X - 2$. If the payoff is reported in cents instead of dollars, by what factors do the mean, variance and standard deviation change?
3. **(Proof)** Prove that $\operatorname{Var}(X) = E[X^2] - (E[X])^2$ and use it to recompute $\operatorname{Var}(Z)$ in Exercise 1.
4. **(Proof)** Prove that the converse of Proposition 7.3 fails. Let $X$ take the values $-1, 0, 1$ with probability $\tfrac13$ each and let $Y = X^2$. Show that $\operatorname{Cov}(X, Y) = 0$ although $Y$ is completely determined by $X$.
5. **(Computation)** For Table C of Section 7.3, check that the marginals are those of $X$ and $Y$, compute $\operatorname{Cov}(X, Y)$ and the correlation, the variance of $\tfrac12 X + \tfrac12 Y$, the variance of $X - Y$, and the conditional probability $P(X = 1 \mid Y = \tfrac13)$.
6. **(Derivation)** Two independent payoffs have the same mean and standard deviations 3 and 4. A fraction $w$ of the money goes to the first and $1 - w$ to the second. Find the $w$ that minimizes the variance, and the resulting standard deviation. Is it lower than both 3 and 4?
7. **(Application)** Each of $N$ assets has expected return 8 percent and standard deviation 20 percent. (a) If the assets are independent, how large must $N$ be for an equal-weighted portfolio to have a standard deviation of at most 2 percent? (b) *Beyond the course.* If instead every pair has correlation 0.3, compute the standard deviation for $N = 10$ and $N = 100$ and the limit as $N \to \infty$. Can 2 percent be reached?
8. **(Computation)** The Yankees win each game with probability 0.6, independently. Find the probability that they win a best-of-five series (first to three wins) by backward induction on the recombining tree. Give the table of $V(a, b)$ values.
9. **(Concept)** You believe a team has a 70 percent chance of winning a series. (a) If you think that after a first-game win your belief would be 80 percent and after a loss 65 percent, what probability are you assigning to a first-game win? (b) If you assign probability 0.6 to a first-game win and 80 percent to the winning update, what must your belief after a loss be? (c) Why is it incoherent to hold prior 70 percent, win-update 80 percent, loss-update 60 percent, and win-probability 0.6?
10. **(Computation)** A stock will be worth 120 or 90 tomorrow with probability $\tfrac12$ each, and the riskless rate is 5 percent. Find its price under rational expectations. What if the payoffs become 130 or 80? What if the payoffs are 130 or 80 with probabilities 0.6 and 0.4?
11. **(Derivation)** A non-dividend-paying claim satisfies $p_t = E_t[p_{t+1}]/(1+r)$ at every date. (a) Prove by induction on $k$ that $E_t[p_{t+k}] = (1+r)^k p_t$. (b) Define the forecast error $\varepsilon_{t+1} = p_{t+1} - (1+r)p_t$ and prove $E[\varepsilon_{t+1}] = 0$. (c) Compute the three-year forecast for $p_t = 100$, $r = 4\%$.
12. **(Concept)** Explain, in your own words, why Roll's two findings (weather forecasts do not improve the prediction of orange prices; price changes do improve the prediction of weather) are both consistent with rational expectations. What would it mean for the hypothesis if weather forecasts *did* improve price prediction? Does Roll's result show the orange price is "correct"?
13. **(Application)** Under the null hypothesis of zero true correlation, a sample correlation based on $n$ independent observations has standard deviation about $1/\sqrt n$. Find the 95 percent band $\pm 1.96/\sqrt n$ for $n = 7{,}500$ and $n = 1{,}000$ and decide whether a measured correlation of 0.05 is significant in each case.
14. **(Computation)** A one-year American bond promising 100 trades at 92. An Argentine bond promising 100 trades at 70. (a) Under rational expectations with zero recovery, find the implied default probability and the price of a swap paying 100 on default. (b) Now suppose the Argentine bond pays 40 in default. Find the implied default probability and the swap price (the swap pays the loss, 60).
15. **(Computation)** American zero-coupon bonds paying 1 sell for 0.95 (one year) and 0.88 (two years). Argentine zeros sell for 0.76 and 0.55. Assume zero recovery and that a default in year one also wipes out the two-year bond. Find $d_1$, $d_2$ (conditional on survival), the probability of surviving both years and the price of a two-year swap paying 1 on default.
16. **(Computation)** Start with an interest rate of 50 percent, and each year multiply or divide it by 2 with probability $\tfrac12$ each. Compute $D(1)$, $D(2)$ and $D(3)$ and compare with the constant-rate values $(2/3)^t$. Use the covariance decomposition for $D(3)$.
17. **(Computation)** A subject says that 10 dollars today is as good as 12.5 dollars in a month, 25 dollars in a year and 80 dollars in ten years. Compute the per-month discount factor for each horizon, and say what 10 dollars today would have to be worth in a year if the one-month rate of 25 percent applied every month.
18. **(Proof)** In the two-case model, with probability $\tfrac12$ the yearly discount factor is $a$ forever and with probability $\tfrac12$ it is $b$ forever, $0 < a < b < 1$, so $D(t) = \tfrac12(a^t + b^t)$. Prove $\tfrac12 b^t \le D(t) \le b^t$, deduce that $D(t)^{-1/t} - 1 \to 1/b - 1$, and evaluate for $a = \tfrac12$, $b = \tfrac23$ at $t = 10$.
19. **(Application)** Use the table of Section 7.9 (start 4 percent, factor 1.16) to compare the value today of a benefit of 1,000,000 dollars due in 500 years under a constant 4 percent rate and under the uncertain rate. State two limitations of the comparison.

### Solutions

> **Solution 7.1**
>
> $E[Z] = 0.25\cdot 12 + 0.5\cdot 4 + 0.25\cdot(-8) = 3 + 2 - 2 = 3$.
>
> $\operatorname{Var}(Z) = 0.25(12-3)^2 + 0.5(4-3)^2 + 0.25(-8-3)^2 = 0.25\cdot 81 + 0.5\cdot 1 + 0.25\cdot 121 = 20.25 + 0.5 + 30.25 = 51$, so $\sigma_Z = \sqrt{51} \approx 7.1414$.
>
> For $2Z + 1$: mean $2\cdot 3 + 1 = 7$, variance $4\cdot 51 = 204$, standard deviation $2\sqrt{51} \approx 14.2829$.

> **Solution 7.2**
>
> $E[X] = 0$ and $\operatorname{Var}(X) = 1$. By Proposition 7.1: $E[3X - 2] = -2$, $\operatorname{Var}(3X-2) = 9$, $\sigma = 3$. Check directly: the outcomes are $1$ and $-5$, with mean $-2$ and deviations $\pm 3$, so the variance is 9.
>
> In cents the payoff is $100X$: the mean is multiplied by 100, the variance by $100^2 = 10{,}000$, the standard deviation by 100. The standard deviation, like the mean, is in the same units as the payoff; the variance is in squared units.

> **Solution 7.3**
>
> Expand the square: $E[(X-\bar X)^2] = E[X^2] - 2\bar X E[X] + \bar X^2 = E[X^2] - 2\bar X^2 + \bar X^2 = E[X^2] - \bar X^2$, using linearity and $E[X] = \bar X$.
>
> For $Z$: $E[Z^2] = 0.25\cdot 144 + 0.5\cdot 16 + 0.25\cdot 64 = 36 + 8 + 16 = 60$, and $\operatorname{Var}(Z) = 60 - 3^2 = 51$, in agreement with Exercise 1.

> **Solution 7.4**
>
> $E[X] = 0$. $Y = X^2$ takes the values 1, 0, 1, so $E[Y] = \tfrac23$ and $E[XY] = E[X^3] = \tfrac13(-1) + \tfrac13(0) + \tfrac13(1) = 0$. Hence $\operatorname{Cov}(X, Y) = E[XY] - E[X]E[Y] = 0 - 0\cdot\tfrac23 = 0$.
>
> They are not independent: $P(X = 1, Y = 0) = 0$ but $P(X=1)P(Y=0) = \tfrac13\cdot\tfrac13 = \tfrac19$. So zero covariance does not imply independence; covariance only detects linear co-movement, and here the dependence is quadratic.

> **Solution 7.5**
>
> Marginals: $P(X=1) = 0.4 + 0.1 = 0.5$, $P(X=-1) = 0.5 + 0 = 0.5$, $P(Y=\tfrac13) = 0.4 + 0.5 = 0.9$, $P(Y=-3) = 0.1 + 0 = 0.1$. They match.
>
> $\operatorname{Cov} = 0.4\cdot\tfrac13 - 0.5\cdot\tfrac13 + 0.1\cdot(-3) + 0 = -\tfrac1{30} - \tfrac{9}{30} = -\tfrac13$ (the means are 0), so the correlation is $-\tfrac13$.
>
> $\operatorname{Var}(\tfrac12X + \tfrac12Y) = \tfrac12 + \tfrac12\operatorname{Cov} = \tfrac12 - \tfrac16 = \tfrac13$. $\operatorname{Var}(X - Y) = 1 + 1 - 2\operatorname{Cov} = 2 + \tfrac23 = \tfrac83$. $P(X=1\mid Y=\tfrac13) = 0.4/0.9 = \tfrac49$.

> **Solution 7.6**
>
> $f(w) = 9w^2 + 16(1-w)^2$ (the covariance term is zero). $f'(w) = 18w - 32(1 - w) = 50w - 32$, zero at $w = 0.64$, and $f'' = 50 > 0$ so it is a minimum.
>
> $f(0.64) = 9\cdot 0.4096 + 16\cdot 0.1296 = 3.6864 + 2.0736 = 5.76$, so $\sigma = 2.4$. This is below both 3 and 4 and, notably, the minimum-variance portfolio puts more weight on the *less* risky asset but still holds some of the riskier one.

> **Solution 7.7**
>
> (a) $20\%/\sqrt N \le 2\%$ requires $\sqrt N \ge 10$, so $N \ge 100$. (For $N = 25$ the standard deviation is 4 percent.) The expected return stays 8 percent.
>
> (b) $\operatorname{Var} = 0.04\,(1/N + (1 - 1/N)\cdot 0.3)$. For $N = 10$: $0.04(0.1 + 0.27) = 0.0148$, so $\sigma \approx 12.17\%$. For $N = 100$: $0.04(0.01 + 0.297) = 0.01228$, so $\sigma \approx 11.08\%$. The limit is $0.2\sqrt{0.3} \approx 10.95\%$. Two percent can never be reached: the common component of risk cannot be diversified away.

> **Solution 7.8**
>
> With $V(a,b) = 0.6V(a+1,b) + 0.4V(a,b+1)$, $V(3,b) = 1$, $V(a,3) = 0$:
>
> $V(2,2) = 0.6$. $V(2,1) = 0.6 + 0.4\cdot0.6 = 0.84$. $V(1,2) = 0.6\cdot0.6 = 0.36$. $V(2,0) = 0.6 + 0.4\cdot0.84 = 0.936$. $V(1,1) = 0.6\cdot0.84 + 0.4\cdot0.36 = 0.648$. $V(0,2) = 0.6\cdot0.36 = 0.216$. $V(1,0) = 0.6\cdot0.936 + 0.4\cdot0.648 = 0.8208$. $V(0,1) = 0.6\cdot0.648 + 0.4\cdot0.216 = 0.4752$.
>
> $V(0,0) = 0.6\cdot0.8208 + 0.4\cdot0.4752 = 0.49248 + 0.19008 = 0.68256$.
>
> Check by counting: $P = \sum_{j=3}^{5}\binom5j 0.6^j0.4^{5-j} = 0.3456 + 0.2592 + 0.07776 = 0.68256$. The table has 9 interior nodes against $2^5 = 32$ histories.

> **Solution 7.9**
>
> (a) $0.8q + 0.65(1-q) = 0.7$ gives $0.15q = 0.05$, so $q = \tfrac13$.
>
> (b) $0.6\cdot0.8 + 0.4x = 0.7$ gives $0.4x = 0.22$, so $x = 0.55$.
>
> (c) The average of the updates is $0.6\cdot 0.8 + 0.4\cdot0.6 = 0.72 \ne 0.7$. By the law of iterated expectations the average of your future opinions must equal your present opinion; these numbers violate it, so they cannot all be right.

> **Solution 7.10**
>
> Expected payoff $\tfrac12(120+90) = 105$, price $105/1.05 = 100$. For 130 and 80: mean 105 again, so the price is still 100, even though the standard deviation rose from 15 to 25. With probabilities 0.6 and 0.4: $0.6\cdot130 + 0.4\cdot80 = 78 + 32 = 110$, so the price is $110/1.05 \approx 104.76$. Only the expectation matters.

> **Solution 7.11**
>
> (a) For $k = 1$ it is the pricing rule: $E_t[p_{t+1}] = (1+r)p_t$. Suppose it holds for $k$ at every date. Then $E_t[p_{t+k+1}] = E_t\big[E_{t+1}[p_{t+k+1}]\big] = E_t\big[(1+r)^k p_{t+1}\big] = (1+r)^k E_t[p_{t+1}] = (1+r)^{k+1}p_t$. The first equality is the law of iterated expectations, the second is the induction hypothesis applied at date $t+1$.
>
> (b) $E_t[\varepsilon_{t+1}] = E_t[p_{t+1}] - (1+r)p_t = 0$ by the rule. Taking expectations (iterated expectations once more) gives $E[\varepsilon_{t+1}] = 0$: the forecasts are right on average.
>
> (c) $100\cdot 1.04^3 = 112.4864$.

> **Solution 7.12**
>
> If forecasters and traders read the same public information, and traders are rational, the price already reflects that information, so forecasts add nothing for predicting the price (first finding). If the traders also have *better* information about the weather than the official forecasters, because billions depend on it, then price movements reveal something that the forecast lacks, so prices improve the forecast of weather (second finding). Both findings point the same way: the market aggregates, and processes, information.
>
> If weather forecasts did improve price prediction, public information would not yet be in the price, which contradicts the hypothesis (at least in that market).
>
> It does not show the price is "correct" in any deeper sense. It shows that the price is hard to beat using the information tested. The lecture itself says the evidence is not as precise as the oranges suggest.

> **Solution 7.13**
>
> $n = 7{,}500$: $1.96/\sqrt{7500} = 1.96/86.60 = 0.0226$. $n = 1{,}000$: $1.96/31.62 = 0.0620$. A correlation of 0.05 exceeds 0.0226 and so is significant in the first case; it is below 0.0620, so it is *not* significant in the second. The same size of effect is evidence in a long sample and noise in a short one.

> **Solution 7.14**
>
> (a) The discount factor is $0.92$. $70 = 0.92\cdot 100(1-d) = 92(1-d)$, so $1 - d = 70/92$ and $d = 22/92 = 11/46 \approx 0.2391$. The swap price is $0.92\cdot100\cdot d = 92 \cdot 0.2391 = 22$. As in the chapter, bond plus swap costs $70 + 22 = 92$, the price of the riskless bond.
>
> (b) $70 = 0.92\,[100(1-d) + 40d] = 0.92\,(100 - 60d)$, so $100 - 60d = 70/0.92 = 76.087$ and $d = 23.913/60 \approx 0.3986$. The swap pays the loss 60: price $0.92\cdot 0.3986\cdot 60 = 22.0$. Bond plus swap again costs $92$. With recovery the same price implies a higher default probability (39.9 percent against 23.9 percent), because each default costs less.

> **Solution 7.15**
>
> $0.76 = 0.95(1 - d_1)$ gives $1 - d_1 = 0.8$, so $d_1 = 0.2$. Survival through both years: $0.55/0.88 = 0.625$. So $(1 - d_1)(1 - d_2) = 0.625$, which gives $1 - d_2 = 0.625/0.8 = 0.78125$ and $d_2 = 0.21875$. The chance of default within two years is $1 - 0.625 = 0.375$.
>
> Swap: pays 1 in year one with probability $0.2$, worth $0.95\cdot0.2 = 0.19$; pays in year two with probability $0.8\cdot0.21875 = 0.175$, worth $0.88\cdot 0.175 = 0.154$. Total $0.19 + 0.154 = 0.344$.

> **Solution 7.16**
>
> The rate starts at 50 percent. $D(1) = 1/1.5 = 0.66667$.
>
> Year-1 nodes: rate 100 percent ($\delta = \tfrac12$) and 25 percent ($\delta = 0.8$). $D(2) = \tfrac23\cdot\tfrac12(0.5 + 0.8) = \tfrac23\cdot0.65 = 0.43333$, against $(2/3)^2 = 0.44444$: smaller.
>
> Year-2 nodes: rates 200, 50, 12.5 percent, so $\delta = \tfrac13, \tfrac23, \tfrac89$. Upper year-1 node: $0.5\cdot\tfrac12(\tfrac13 + \tfrac23) = 0.25$. Lower: $0.8\cdot\tfrac12(\tfrac23 + \tfrac89) = 0.8\cdot\tfrac79 = 0.62222$. $D(3) = \tfrac23\cdot\tfrac12(0.25 + 0.62222) = 0.29074$, against $(2/3)^3 = 0.29630$.
>
> Covariance check: $E[\delta_1] = \tfrac12(0.5 + 0.8) = 0.65$ and $E[\delta_2] = \tfrac14\cdot\tfrac13 + \tfrac12\cdot\tfrac23 + \tfrac14\cdot\tfrac89 = 0.08333 + 0.33333 + 0.22222 = 0.63889$. Also $E[\delta_1\delta_2] = \tfrac12(0.25) + \tfrac12(0.62222) = 0.43611$, so $\operatorname{Cov}(\delta_1, \delta_2) = 0.43611 - 0.65\cdot0.63889 = 0.02083 > 0$. Then $D(3) = \tfrac23\,(0.65\cdot0.63889 + 0.02083) = \tfrac23\cdot0.43611 = 0.29074$, as before.
>
> So in this example the uncertain rate gives a *lower* $D$ than the constant 50 percent for $t = 2$ and $t = 3$. The positive covariance helps, but the average discount factors $0.65$ and $0.639$ are below the constant-rate value $\tfrac23 = 0.667$, which outweighs it. The lecture's claim is about the long run, not about every horizon.

> **Solution 7.17**
>
> Factors $(10/\text{amount})^{1/m}$: one month $10/12.5 = 0.8$ (25 percent a month); one year $(10/25)^{1/12} = 0.4^{1/12} = 0.9265$ (7.9 percent a month); ten years $(10/80)^{1/120} = 0.125^{1/120} = 0.9828$ (1.7 percent a month). The factor rises with the horizon: the implied discount rate falls from 25 to 7.9 to 1.7 percent per month.
>
> With 25 percent a month for twelve months: $10\cdot1.25^{12} = 10\cdot 14.55 = 145.5$. The subject asks for only 25, so a constant rate cannot describe the answers.

> **Solution 7.18**
>
> Since $a < b$, $a^t < b^t$, hence $D(t) = \tfrac12(a^t + b^t) \le \tfrac12(b^t + b^t) = b^t$. Also $a^t \ge 0$ gives $D(t) \ge \tfrac12 b^t$.
>
> Taking the $t$-th root: $b\,2^{-1/t} \le D(t)^{1/t} \le b$. As $t \to \infty$, $2^{-1/t} \to 1$, so $D(t)^{1/t} \to b$ by the squeeze, and $D(t)^{-1/t} - 1 \to 1/b - 1$, the *lowest* rate in the mix.
>
> For $a = \tfrac12$, $b = \tfrac23$, $t = 10$: $D(10) = \tfrac12(0.5^{10} + (2/3)^{10}) = \tfrac12(0.000977 + 0.017342) = 0.009159$, and $D^{-1/10} - 1 \approx 59.9\%$, already approaching the limit 50 percent.

> **Solution 7.19**
>
> Constant 4 percent: $1{,}000{,}000\cdot 3.04\times10^{-9} \approx 0.003$ dollars, three tenths of a cent. Uncertain rate: $1{,}000{,}000 \cdot 0.009639 = 9{,}639$ dollars. The ratio is about 3.2 million.
>
> Limitations: (i) the uncertain-rate figure comes from a geometric random walk with no bounds and no tendency to return to a typical level, so the result depends on that model; (ii) the lecture presents the random-walk idea as an interesting possible explanation, not established fact; and the comparison treats the benefit as certain, ignoring whether a distant benefit can really be delivered.

## 7.11 Summary

Uncertainty enters the course through states of the world with known probabilities. A random payoff is summarized by its expectation, which is its goodness, and its standard deviation, which is its uncertainty. The covariance measures whether two payoffs move together. Because variance of a sum contains a covariance term, splitting money between independent assets leaves the expectation unchanged and shrinks the standard deviation by $1/\sqrt N$. Correlated assets share a risk that no amount of splitting removes.

Conditional expectation and the law of iterated expectations let you value a payoff by working backwards on a recombining tree, in a number of steps that grows linearly instead of exponentially. Under the rational expectations hypothesis the price of an uncertain payoff is its expectation discounted at the riskless rate; its consequences are that prices are forecasts (today's price, grown at the riskless rate, is the best forecast of any later price) and that default probabilities can be read from bond prices. The evidence the lecture cites, from stock prices and from orange juice, supports this at the level of "prices are hard to beat", though not exactly.

Making the *discount rate* uncertain breaks the "only the mean matters" logic, because the value of a distant dollar is an average of products of random discounts. The result is a discount function that falls far more slowly than an exponential at long horizons, the hyperbolic shape found in experiments.

- $E[X] = \sum_s \pi_s X(s)$, $\operatorname{Var}(X) = E[(X-\bar X)^2]$, $\operatorname{Cov}(X,Y) = E[XY] - \bar X\bar Y$.
- $\operatorname{Var}(aX + bY) = a^2\operatorname{Var}(X) + b^2\operatorname{Var}(Y) + 2ab\operatorname{Cov}(X,Y)$.
- $N$ independent equal investments: standard deviation $\sigma/\sqrt N$, mean unchanged.
- Law of iterated expectations: $E[X] = E\big[E[X\mid\text{information}]\big]$; recombining trees solve in linear time.
- Rational expectations: $P = E[X]/(1+r)$; $E_t[p_{t+k}] = (1+r)^k p_t$.
- Zero recovery: survival probability $= $ risky zero price $/$ riskless zero price.
- Uncertain discount rates give a $D(t)$ that falls much more slowly than $(1+r)^{-t}$.

## Sources

- ECON 251, Financial Theory, Lecture 14 "Quantifying Uncertainty and Risk" (expectation, variance, covariance, diversification, iterated expectations and the World Series, uncertainty in interest rates). Open Yale Courses, https://oyc.yale.edu/economics/econ-251/lecture-14.
- ECON 251, Lecture 15 "Uncertainty and the Rational Expectations Hypothesis: Applications to Predicting Stock Prices, Default Probabilities, and Hyperbolic Discounting" (the hypothesis, the S&P 500 back-test, Roll's orange juice study, Thaler's experiment, default probabilities and credit default swaps, hyperbolic discounting). https://oyc.yale.edu/economics/econ-251/lecture-15.
- ECON 251, Lecture 23, a passage on diversification of independent risks (cited once, for a forward reference). https://oyc.yale.edu/economics/econ-251/lecture-23.
- Exercises 1 to 19 are original; Exercises 8, 14 and 15 follow the types of calculation shown in Lectures 14 and 15 with new numbers, and Exercise 17 changes the numbers of the Thaler experiment.
- Author-created material beyond the course, marked in the text: the equal-correlation diversification formula (Section 7.4), the statistical band for correlations (Section 7.7), the caution on implied default probabilities (Section 7.8), the numerical study of the discount function for a 4 percent start with factor 1.16 (Section 7.9).
- Supplementary and not verified here: the figures quoted by the lecturer for JP Morgan and Citibank default probabilities, the S&P 500 back-test, Roll's and Thaler's results, which are reported as the lecturer described them.
