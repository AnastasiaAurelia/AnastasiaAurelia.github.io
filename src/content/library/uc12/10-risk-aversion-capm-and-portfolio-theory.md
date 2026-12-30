## 10.1 Everybody wants to hedge, and nobody can

The lectures just before this one (Chapter 9) were about hedging: firms such as mortgage hedge funds trying to keep their payoffs steady so that their investors would not see wild swings. That raises a question the course has so far avoided. If *everybody* tries to hedge, can everybody succeed?

Not if the economy itself is risky. Geanakoplos puts it bluntly at the start of Lecture 22: some states of the world are simply bad for the whole economy compared with others (maybe "we'll run out of oil"), and in such a world it is impossible for everyone to consume the same amount in every state. Somebody has to hold the risk that cannot be hedged away. Something in the theory has to give.

What gives, the lecture says, is something Shakespeare already knew. In *The Merchant of Venice*, Antonio is not worried about his business because each of his ships is on a different ocean: he is **diversified**. And the suitors who choose among Portia's caskets sign a contract that makes the choice a terrible gamble; they accept only because the prize is so large. That is **risk and return**: a risky venture must offer a higher expected return, which means it must sell for less than its discounted expected payoff. Shakespeare had both ideas. What he did not have, and what this chapter supplies, is a *definition of risk* and a way to *measure* how much a risky payoff should be marked down. The definition turns out to be surprising.

Until now our pricing rule, from Chapter 7, has been that the price of an uncertain payoff is its expectation, discounted at the riskless rate. That rule ignores risk aversion. It cannot explain why, as the lecturer reports, stocks have historically earned far more than bonds (he quotes "something like 9 percent a year compared to 2 and 1 half percent" since 1926). Nor can it answer two puzzles posed in Lecture 1:

- A Yale scientist's start-up has expected profits equal to those of all of General Electric. If the cure works it makes a fortune; if not, it pays nothing. Which is worth more, the start-up or General Electric?
- The Yale endowment earned about 15 percent a year over fifteen years, an unnamed hedge fund about 11 percent. Even granting that Yale's returns were less volatile, does that show that Yale's manager is better?

The course's answer to both comes out of the **Capital Asset Pricing Model** (CAPM), which Lecture 22 calls "in some points the high point of the class" and, once, the high point of finance. The model was built largely by Markowitz, Tobin, Sharpe and Lintner, much of it, the lecturer notes, at the Cowles Foundation, which moved to Yale in 1955. It rests on three steps, and the chapter follows them in order.

1. Quantify risk aversion: people maximize *expected utility* with a *concave* utility function (Sections 10.2 and 10.3). Choosing a quadratic utility makes the expected utility depend only on the mean and the variance of what you consume (Section 10.4).
2. Put such people into a general equilibrium with aggregate risk and solve it with the tools of Chapter 2 (carried out in Section 10.5 below). Two astonishing regularities appear in the solution.
3. Explain the regularities as theorems: the **Mutual Fund Theorem** (everybody holds the same basket of risky assets, the market, plus money in the bank; Sections 10.6 to 10.8) and the **covariance pricing theorem** (an asset's price is its discounted expectation *minus* a multiple of its covariance with the market; Section 10.9).

Then we use the theory: to test it (10.10), to judge fund managers (10.11), and to think about whether Social Security should hold stocks (10.12).

> **Key idea: what this chapter adds**
>
> Diversification and "nothing ventured, nothing gained" are old ideas. The CAPM makes them precise. Diversification becomes the advice to hold every risky asset in proportion to its market value. Risk becomes covariance with the market, not variance. Both conclusions follow from one assumption that the course has made since Chapter 2: diminishing marginal utility.

## 10.2 The St. Petersburg paradox and expected utility

### A game with an infinite expected payoff

The first people to propose a mathematical treatment of risk, the lecture says, were two Bernoulli brothers, from the famous family of mathematicians. As the lecturer tells the story, one brother went to St. Petersburg, where he died shortly afterwards, and noticed the puzzle; the other, Daniel, proposed the solution. The puzzle is now called the **St. Petersburg paradox**.

A fair coin is flipped until it comes up tails. If the first tails occurs on flip $n$, you are paid $2^n$ dollars. So tails at once (probability $\tfrac12$) pays 2 dollars; heads then tails (probability $\tfrac14$) pays 4 dollars; heads, heads, tails (probability $\tfrac18$) pays 8 dollars; and so on. How much would you pay to play?

The probability that the first tails is on flip $n$ is $(\tfrac12)^{n-1}\cdot\tfrac12 = 1/2^n$: $n - 1$ heads followed by one tails. The expected payoff is therefore

$$
E[\text{payoff}] = \sum_{n=1}^{\infty} \frac{1}{2^n}\, 2^n = \sum_{n=1}^{\infty} 1 = 1 + 1 + 1 + \cdots = \infty .
$$

Every possible outcome contributes exactly one dollar to the expectation, and there are infinitely many outcomes. If the price of an uncertain payoff were its expectation, a person should give up any amount of money, however large, to play. Yet, as the lecture reports, when the game was offered to people, they were willing to pay only about 4 dollars on average. (In class a student offered 1 dollar fifty; the lecturer pointed out that the game pays at least 2 dollars whatever happens, so that offer is "almost ridiculous".)

The lecturer mentions one possible explanation, that people may not have believed they would actually be paid, and then sets it aside to take the puzzle seriously.

### Bernoulli's answer: expected utility

Bernoulli's resolution was that people do not care about the dollar payoff itself but about the **utility** of the payoff, and that additional dollars add less and less utility. If $u(x)$ is the utility of $x$ dollars, the value of a gamble that pays $x_s$ with probability $\gamma_s$ is its **expected utility**

$$
E[u(X)] = \sum_{s} \gamma_s\, u(x_s) .
$$

Notation for the whole chapter: we follow Lecture 22 and write $\gamma_s$ for the probability of state $s$. (Chapter 7 wrote these probabilities as $\pi_s$; in this chapter the letter $\pi$ is reserved for *prices*, as in Lecture 23.)

Bernoulli chose the natural logarithm, $u(x) = \ln x$. Because $\ln 2^n = n\ln 2$, the expected utility of the St. Petersburg game is

$$
E[\ln X] = \sum_{n=1}^{\infty} \frac{1}{2^n} \ln 2^n = \ln 2 \sum_{n=1}^{\infty} \frac{n}{2^n} .
$$

We need the sum $\sum n/2^n$. The lecture says that "the same trick" that sums $1/2^n$ sums this one too, and that the answer is 2. Here is the trick in full. Let $T = \sum_{n=1}^{\infty} n/2^n$. (The series converges by the ratio test: the ratio of consecutive terms is $\tfrac{n+1}{2n} \to \tfrac12 < 1$, so we may manipulate it term by term.) Halve it, which shifts every term one place:

$$
\begin{aligned}
T &= \tfrac12 + \tfrac24 + \tfrac38 + \tfrac4{16} + \cdots\\
\tfrac12 T &= \phantom{\tfrac12 +{}} \tfrac14 + \tfrac28 + \tfrac3{16} + \cdots
\end{aligned}
$$

Subtracting the second line from the first, term by term (legal because both series converge absolutely), leaves

$$
T - \tfrac12 T = \tfrac12 + \tfrac14 + \tfrac18 + \tfrac1{16} + \cdots = 1 ,
$$

so $\tfrac12 T = 1$ and $T = 2$. Therefore

$$
E[\ln X] = 2\ln 2 = \ln 4 .
$$

The game gives the same utility as **4 dollars for certain**. Bernoulli's log investor would pay at most 4 dollars, which is the average the lecture reports. As the lecturer says, Bernoulli thought he had brilliantly explained his paradox.

> **Worked example 10.1: how the infinite expectation builds up**
>
> Stop the game after a maximum of $N$ flips: if no tails occurs in $N$ flips, the payoff is $2^N$ anyway. The expected payoff is $\sum_{n=1}^{N} 1 + \tfrac{1}{2^N}\cdot 2^N = N + 1$, which grows without limit as $N$ grows: 11 dollars for $N = 10$, 31 dollars for $N = 30$.
>
> The expected log utility is $\ln 2\,\big(\sum_{n=1}^{N} n/2^n + N/2^N\big)$. Using the finite sum $\sum_{n=1}^{N} n/2^n = 2 - (N + 2)/2^N$ (Exercise 3 proves it), this is $\ln 2\,(2 - 2/2^N)$. For $N = 10$ it is $\ln 2\,(2 - 2/1024) = 1.38494$, the utility of $e^{1.38494} = 3.9946$ dollars for certain. For $N = 30$ the certain equivalent is $3.99999999$ dollars.
>
> So almost all of the infinite expected value comes from fantastically unlikely outcomes. Flip 30 has probability below one in a billion. The log investor nearly ignores them, because the utility of $2^{30}$ dollars is only 30 times the utility of 2 dollars. Check: $\ln 2^{30} = 30\ln 2 = 20.79$.

### Bernoulli did not quite solve the problem

The lecture points out a flaw. Suppose the game paid $2^{(2^n)}$ dollars instead of $2^n$. Then $\ln 2^{(2^n)} = 2^n \ln 2$, and the expected log utility is $\sum_n \tfrac{1}{2^n}\cdot 2^n \ln 2 = \ln 2 + \ln 2 + \cdots = \infty$. The paradox returns, now with logarithms. Any utility function that grows without bound can be defeated this way, by making the payoffs grow fast enough. So, the lecturer concludes, Bernoulli should have said that people care about a concave function of payoff that is also **bounded**, unlike the logarithm. For the rest of the course the important part is the concavity; we "leave that aside", as he does, and keep the logarithm and the quadratic as working examples.

## 10.3 Risk aversion is concavity

### The definition

A person is **risk averse** if she always prefers receiving the expected value of a gamble for certain to facing the gamble itself:

$$
u\big(E[X]\big) \ \ge\ E\big[u(X)\big] \qquad\text{for every gamble } X .
$$

The lecture's picture explains why a concave utility produces this preference. Take a 50/50 gamble between $x_A$ and $x_B$, with $x_A < x_B$. Its expected utility, $\tfrac12 u(x_A) + \tfrac12 u(x_B)$, is the height of the midpoint of the chord joining $(x_A, u(x_A))$ and $(x_B, u(x_B))$. Receiving the average $\tfrac12(x_A + x_B)$ for certain gives the height of the curve at the same horizontal position. A function is **concave** exactly when its graph lies on or above every chord, so the certain average wins.

In words, as the lecture puts it: winning the bet adds some dollars, but the curve is flattening, so the gain in utility is small; losing the bet removes the same number of dollars, and that loss in utility is larger. Equal gains and losses in dollars are unequal in utility.

<!-- visual:f10-1 -->

The figure shows $u(x) = \ln x$ with a 50/50 gamble between 50 and 150 dollars (Worked example 10.2). Notice three things. The chord lies below the curve. The expected utility (the chord's midpoint) is the same height as the curve at about 86.60, the gamble's *certainty equivalent*. And the horizontal gap between 86.60 and the expected value 100 is the *risk premium*: what this person would give up to replace the gamble with a sure thing.

### Concavity, marginal utility and Jensen's inequality

If $u$ is twice differentiable, concavity means $u''(x) \le 0$: marginal utility $u'(x)$ falls as $x$ grows. The lecture notes this for Bernoulli's logarithm, whose second derivative $-1/x^2$ is negative. It is also, the lecturer stresses, the very assumption we have made since the first lectures, diminishing marginal utility of consumption. "So it's incredibly fortunate that we don't actually have to change any of our mathematics and we've explained a new phenomenon." The same concavity that made people want to smooth consumption *over time* in Chapters 3 and 4 makes them want to smooth it *across states*.

> **Theorem 10.1 (Jensen's inequality)**
>
> If $u$ is concave and differentiable on an open interval, then for every random payoff $X$ with finitely many outcomes, all in that interval, $E[u(X)] \le u(E[X])$. If $u$ is strictly concave, equality holds only when $X$ is certain.

**Proof.** Let $m = E[X]$. A differentiable concave function lies below each of its tangent lines: $u(x) \le u(m) + u'(m)(x - m)$ for every $x$. (The slope of the chord from $m$ to $x$ is at most $u'(m)$ when $x > m$ and at least $u'(m)$ when $x < m$, because slopes fall as we move right. Multiplying by $x - m$, which is positive in the first case and negative in the second, gives the inequality in both cases.) Apply this at each outcome $x_s$, multiply by $\gamma_s \ge 0$ and add:

$$
\sum_s \gamma_s u(x_s) \ \le\ u(m)\sum_s \gamma_s + u'(m)\Big(\sum_s \gamma_s x_s - m\sum_s\gamma_s\Big) = u(m) + u'(m)(m - m) = u(m) .
$$

For strict concavity the tangent inequality is strict for $x \neq m$, so any outcome with positive probability away from $m$ makes the sum strictly smaller. ∎

### Certainty equivalent and risk premium

Concavity alone says that the gamble is worse than its average. To *quantify* how much worse, which the lecture calls the step that turns "a vague theory into something quantifiable", define:

- The **certainty equivalent** $CE$ of a gamble $X$ is the sure amount with the same utility: $u(CE) = E[u(X)]$.
- The **risk premium** is $E[X] - CE$, the expected value a person would give up to make the gamble safe.

For the St. Petersburg game with log utility, $CE = 4$ dollars and the risk premium is infinite.

> **Worked example 10.2: certainty equivalent with log utility**
>
> A log investor faces a 50/50 gamble between 50 and 150 dollars. Expected value: $E[X] = 100$. Expected utility: $\tfrac12\ln 50 + \tfrac12\ln 150 = \tfrac12\ln(50\cdot 150) = \ln\sqrt{7500}$.
>
> So $CE = \sqrt{7500} = 86.603$ dollars, the *geometric* mean of the two outcomes. The risk premium is $100 - 86.603 = 13.397$ dollars.
>
> Check with numbers: $\ln 50 = 3.91202$, $\ln 150 = 5.01064$, average $4.46133$, and $e^{4.46133} = 86.603$. Doubling every amount (100 or 300 dollars) doubles the certainty equivalent to $173.21$ dollars, so the log investor's risk premium is always the same *fraction* (13.4 percent) of the stake.

### The analogy, and where it breaks

A good analogy for concave utility is water to a thirsty walker. The first glass is precious, the fifth much less so. A 50/50 chance of no glasses or ten glasses is worse than five glasses for sure, because the walker suffers more from having none than she gains from the extra five.

The analogy breaks in two places. First, utility is not a physical quantity like the walker's thirst; only the *ranking* of gambles that $u$ produces matters, so $u$ and $a + b\,u$ (with $b > 0$) describe the same person. The lecture uses this freedom in Section 10.4. Second, concavity is a *modelling choice*. Real people also buy lottery tickets, which a strictly concave utility cannot explain on its own. The CAPM assumes risk aversion throughout, and its predictions stand or fall with that assumption.

## 10.4 Quadratic utility: only the mean and the variance matter

### Why quadratic

The logarithm is concave, but the expected log of a portfolio depends on every outcome in a complicated way. The lecture chooses the simplest concave function there is, the quadratic. A general quadratic $a + bx - cx^2$ with $b, c > 0$ can be simplified twice: adding a constant changes no choices, and dividing by the positive constant $b$ changes no choices. So without loss of generality,

$$
u(x) = x - \tfrac12\alpha x^2, \qquad \alpha > 0 .
$$

Here $\alpha$ is a single number measuring how much the person dislikes risk. Its marginal utility is $u'(x) = 1 - \alpha x$, which falls with $x$: diminishing marginal utility, so $u$ is concave ($u'' = -\alpha < 0$).

### The derivation

Suppose $X$ pays $x_s$ in state $s$ with probability $\gamma_s$, $s = 1, \ldots, S$. Then

$$
E[u(X)] = \sum_{s=1}^{S}\gamma_s\big(x_s - \tfrac12\alpha x_s^2\big) = \sum_s \gamma_s x_s - \tfrac12\alpha\sum_s\gamma_s x_s^2 = E[X] - \tfrac12\alpha\,E[X^2] .
$$

The first term is already the expectation. For the second we need $E[X^2]$ in terms of the mean and the variance. Write $\bar X = E[X]$ and expand the definition of variance:

$$
\begin{aligned}
\operatorname{Var}(X) &= \sum_s \gamma_s (x_s - \bar X)^2 = \sum_s\gamma_s x_s^2 - 2\bar X\sum_s\gamma_s x_s + \bar X^2\sum_s\gamma_s\\
&= E[X^2] - 2\bar X\cdot\bar X + \bar X^2\cdot 1 = E[X^2] - \bar X^2 .
\end{aligned}
$$

The middle step pulls the constant $\bar X$ out of each sum, then uses $\sum_s\gamma_s x_s = \bar X$ and $\sum_s\gamma_s = 1$. So $E[X^2] = \operatorname{Var}(X) + \bar X^2$, and substituting,

$$
E[u(X)] = \bar X - \tfrac12\alpha\,\bar X^2 - \tfrac12\alpha\operatorname{Var}(X) = u(\bar X) - \tfrac12\alpha\operatorname{Var}(X) .
$$

> **Theorem 10.2 (quadratic utility is mean–variance utility)**
>
> With $u(x) = x - \tfrac12\alpha x^2$, the expected utility of any payoff $X$ depends only on its mean and variance: $E[u(X)] = F(\bar X, \operatorname{Var}X)$ with $F(m, v) = m - \tfrac12\alpha m^2 - \tfrac12\alpha v$. $F$ increases with $m$ as long as $\alpha m < 1$, and always decreases with $v$.

This is the simplification on which the whole CAPM rests. An economy might have millions of states and thousands of securities, yet each investor needs only two numbers about her final portfolio: its expectation, which she likes, and its variance, which she dislikes. The second form of the formula also measures risk aversion exactly: the utility lost by bearing risk is $\tfrac12\alpha\operatorname{Var}(X)$.

Sanity check with a two-outcome gamble, 0 or 2 with probability one half each, and $\alpha = \tfrac12$. Directly: $\tfrac12(0 - 0) + \tfrac12(2 - \tfrac14\cdot 4) = \tfrac12$. By the formula: mean 1, variance 1, so $1 - \tfrac14 - \tfrac14 = \tfrac12$. They agree.

> **Worked example 10.3: the lecture's investor Alpha**
>
> In Lecture 22 one investor (called Alpha) has state utility $x - \tfrac1{400}x^2$, so $\tfrac12\alpha = \tfrac1{400}$ and $\alpha = \tfrac1{200}$. Three states have probabilities $\gamma = (\tfrac14, \tfrac14, \tfrac12)$. Compare holding firm A, which pays $(50, 100, 75)$, with receiving 75 for certain.
>
> Firm A has mean $\tfrac14 50 + \tfrac14 100 + \tfrac12 75 = 75$, the same as the sure payoff, and $E[A^2] = \tfrac14 2500 + \tfrac14 10000 + \tfrac12 5625 = 5937.5$. So $\operatorname{Var}(A) = 5937.5 - 5625 = 312.5$.
>
> Expected utility: $75 - \tfrac1{400}(5625) - \tfrac1{400}(312.5) = 75 - 14.0625 - 0.78125 = 60.15625$, against $u(75) = 60.9375$ for the sure 75. Holding A alone costs Alpha $\tfrac1{400}\cdot 312.5 = 0.78125$ utils, exactly the variance penalty. Exercise 4 converts this into a risk premium in dollars.

### Limitations of quadratic utility

Quadratic utility has a defect the lecture does not dwell on but which you should know. Marginal utility $1 - \alpha x$ becomes *negative* above $x = 1/\alpha$, the **bliss point**: beyond it the person would rather have less. The model is sensible only when consumption stays below $1/\alpha$; in Lecture 22's example, Alpha's bliss point is 200, and her equilibrium date-1 consumption (175 in the first economy of Section 10.5, at most 160 in the second) stays below it. A second defect is that a richer quadratic investor becomes *more* averse to a given dollar risk, which is implausible. Economists accept these flaws because the mean–variance form makes the theory solvable. The lecture also notes that other concave utilities, such as the log, $-e^{-ax}$ or $x^r$, are possible; with them the theory "would have to be more complicated", because expected utility no longer reduces to mean and variance.

## 10.5 Risk in general equilibrium: Arrow's state-contingent prices

### An economy with risky firms

Lecture 22 now puts risk-averse people into an economy and asks what prices must be. There are two dates: today (date 0) and the end of the year (date 1). At date 1 one of three states occurs, with probabilities $\gamma_1 = \tfrac14$, $\gamma_2 = \tfrac14$, $\gamma_3 = \tfrac12$. Three firms pay dividends (in apples, the single consumption good) that depend on the state:

| State $s$ | Probability $\gamma_s$ | Firm A | Firm B | Firm C | A + B + C |
|---|---|---|---|---|---|
| 1 | 1/4 | 50 | 150 | 300 | 500 |
| 2 | 1/4 | 100 | 180 | 220 | 500 |
| 3 | 1/2 | 75 | 365 | 60 | 500 |

There are two kinds of investor; the lecture imagines a million of each, so that everyone takes prices as given. We call them Alpha and Beta (the lecture's names) and use superscripts $a$ and $b$ for their quantities, keeping the Greek letter $\alpha$ for a risk-aversion coefficient and $\beta$ for a quantity we meet in Section 10.9.

- **Alpha** owns firm A and 133.5 apples today. Her utility is $U^a = \tfrac12 x_0 + \sum_{s=1}^{3}\gamma_s\big(x_s - \tfrac1{400}x_s^2\big)$.
- **Beta** owns firms B and C and 66.5 apples today. His utility is $U^b = \tfrac34 x_0 + \sum_{s=1}^{3}\gamma_s\big(x_s - \tfrac1{800}x_s^2\big)$.

Here $x_0$ is consumption today and $x_s$ consumption at date 1 in state $s$. (The lecturer admits that the coefficients $\tfrac12$ and $\tfrac34$ on today's consumption were "a poor choice of numbers", since they make people care more about the future than the present, impatience "the wrong way". It does not matter for anything about risk.) Each investor is an expected-utility maximizer with a quadratic utility in each state. A student asked in class where $\tfrac1{400}$ and $\tfrac1{800}$ came from; the answer is that they are made up, two arbitrary people. Since $\tfrac1{400} > \tfrac1{800}$, **Alpha is more risk averse**: she punishes variance twice as hard.

Before risk aversion, our answer to "what is firm A worth?" would have been its expected dividend, discounted: $\tfrac14 50 + \tfrac14 100 + \tfrac12 75 = 75$, divided by $1 + r$. The question now is whether risk changes that.

### Arrow's idea: trade apples state by state

Arrow (in 1951, the lecture says) applied what this course calls the Fisher trick. Fisher taught us that an apple today and an apple next year are different commodities with different prices. Arrow added that an apple *in state 1* next year and an apple *in state 3* next year are also different commodities. So:

1. Treat each firm's dividends as part of its owner's endowment: Alpha is endowed with $(50, 100, 75)$ in the three states, plus 133.5 today.
2. Find the general equilibrium in the four goods (apples today, apples in states 1, 2 and 3), whose present-value prices we write $P_0$, $P_1$, $P_2$, $P_3$. These are **Arrow–Debreu state-contingent prices**: $P_s$ is what you pay today for one apple delivered next year if and only if state $s$ occurs. Normalize $P_0 = 1$.
3. Go back and value each firm by adding up what its dividends are worth: $\pi_A = P_1\cdot 50 + P_2\cdot 100 + P_3\cdot 75$.

The securities that deliver one unit in a single state are **Arrow securities**. We have met them implicitly already: a bookie who pays one dollar if the Yankees win, in exchange for 60 cents today, is selling an Arrow security whose price need not equal the true probability. Asked in class what an Arrow security looks like in real life, the lecturer said the closest thing is a credit default swap, which pays when a particular bond defaults. But a swap is *event*-contingent, not *state*-contingent: a true state specifies everything that happens in the economy at once, so real markets will never have all the Arrow securities. The theory assumes they exist; the lecturer comes back to what goes wrong with that assumption at the end of the course.

### Each investor's demand

With utilities that are linear in $x_0$, the equilibrium is easy to compute, as on the first day of class: at an optimum, every good gives the same marginal utility per unit of money spent on it,

$$
\frac{\partial U/\partial x_0}{P_0} = \frac{\partial U/\partial x_s}{P_s} \qquad\text{for } s = 1, 2, 3 .
$$

(If one good gave more utility per apple's worth of spending than another, moving a little spending from the second to the first would raise utility, so the person was not at an optimum.) For Alpha, $\partial U^a/\partial x_0 = \tfrac12$ and $\partial U^a/\partial x_s = \gamma_s\big(1 - \tfrac{2}{400}x_s\big) = \gamma_s\big(1 - \tfrac{x_s}{200}\big)$. With $P_0 = 1$:

$$
\frac12 = \frac{\gamma_s\big(1 - x^a_s/200\big)}{P_s} .
$$

It is convenient to name the ratio of price to probability, $\psi_s = P_s/\gamma_s$, the **state price per unit of probability**. (If prices were just discounted probabilities, $\psi_s$ would be the same number, $1/(1 + r)$, in every state.) Multiply both sides by $\psi_s$, then by 200, and solve:

$$
\tfrac12\psi_s = 1 - \frac{x^a_s}{200} \quad\Longrightarrow\quad x^a_s = 200 - 100\,\psi_s .
$$

For Beta, $\partial U^b/\partial x_0 = \tfrac34$ and $\partial U^b/\partial x_s = \gamma_s\big(1 - \tfrac{x_s}{400}\big)$, so $\tfrac34\psi_s = 1 - x^b_s/400$, that is,

$$
x^b_s = 400 - 300\,\psi_s .
$$

These formulas say a lot already. Each person consumes *less* in a state the more expensive that state is relative to its probability. And the only thing about state $s$ that enters the demand is the single number $\psi_s$.

### Case 1: no aggregate risk

In equilibrium, demand equals supply in every state. The supply of apples in state $s$ is the total dividend of all firms, $e_s$, the **aggregate endowment** (the payoff of the whole market). With all three firms, the lecturer picked the numbers so that $e_s = 500$ in every state. So

$$
(200 - 100\psi_s) + (400 - 300\psi_s) = 500 \quad\Longrightarrow\quad 600 - 400\psi_s = 500 \quad\Longrightarrow\quad \psi_s = \tfrac14 \ \text{ for every } s .
$$

State prices are exactly proportional to probabilities. Firm A is worth $\tfrac14\cdot 75 = 18.75$. The riskless bond, which pays 1 in every state, costs $\sum_s P_s = \tfrac14(\gamma_1 + \gamma_2 + \gamma_3) = \tfrac14$, so $1 + r = 4$ and the interest rate is 300 percent. And firm A's price is its expectation discounted at the riskless rate: *the old pricing rule is exactly right*.

Why did risk play no role? Look at consumption: $x^a_s = 200 - 100\cdot\tfrac14 = 175$ and $x^b_s = 400 - 75 = 325$, the same in every state. Each investor is perfectly hedged. Alpha has not sat "stupidly" holding her risky firm A, in the lecturer's word. She traded part of A for parts of B and C. Because A + B + C pays 500 in every state, a fraction of the whole market pays a constant. Whether you call that diversifying or hedging, the result is that nobody bears risk, so nobody needs compensation for it. When everybody *can* hedge, prices are discounted expectations. That is the case all the earlier chapters were implicitly in.

(Budgets close too. Alpha's wealth is $133.5 + 18.75 = 152.25$; her future consumption costs $175\cdot\tfrac14 = 43.75$; so she eats $x^a_0 = 108.5$ today. Beta's wealth is $66.5 + \tfrac14(265 + 160) = 172.75$ and he eats $172.75 - 325\cdot\tfrac14 = 91.5$. Together $108.5 + 91.5 = 200 = 133.5 + 66.5$.)

### Case 2: aggregate risk

Now delete firm C. Beta owns only B, and the aggregate endowment becomes $e = A + B = (200, 280, 440)$. State 1 is a disaster for the economy; state 3 is a boom. Nobody can be perfectly hedged now, because there are simply not enough apples in state 1 for everyone to eat as much as in state 3. In class a student predicted, correctly, what must happen: the price of state 1 relative to its probability rises above that of state 3. Everyone is trying to buy apples for state 1, so they become expensive.

> **Worked example 10.4: the Arrow–Debreu equilibrium with aggregate risk**
>
> *Prices.* Demands are unchanged, so market clearing in state $s$ is $600 - 400\psi_s = e_s$, giving $\psi_s = (600 - e_s)/400$:
>
> $\psi_1 = \tfrac{400}{400} = 1$, $\quad\psi_2 = \tfrac{320}{400} = \tfrac45$, $\quad\psi_3 = \tfrac{160}{400} = \tfrac25$.
>
> State prices are $P_s = \gamma_s\psi_s$: $P_1 = \tfrac14$, $P_2 = \tfrac14\cdot\tfrac45 = \tfrac15$, $P_3 = \tfrac12\cdot\tfrac25 = \tfrac15$.
>
> *Interest rate.* The bond costs $P_1 + P_2 + P_3 = \tfrac14 + \tfrac15 + \tfrac15 = \tfrac{5 + 4 + 4}{20} = \tfrac{13}{20} = 0.65$. So $1 + r = \tfrac{20}{13}$ and $r = \tfrac7{13} \approx 53.8$ percent. (On the board in Lecture 22 the sum is written as $\tfrac7{10}$, giving about 40 percent; the correct sum is $\tfrac{13}{20}$. The lecturer's point is unaffected: the rate falls a long way from 300 percent, because the future is poorer, exactly as Fisher would predict.)
>
> *Firm values.* $\pi_A = \tfrac14\cdot 50 + \tfrac15\cdot 100 + \tfrac15\cdot 75 = 12.5 + 20 + 15 = 47.5$ (the lecture's figure). The naive price is $0.65\cdot 75 = 48.75$, so A sells at a discount of $1.25$. For B: $\pi_B = \tfrac14\cdot 150 + \tfrac15\cdot 180 + \tfrac15\cdot 365 = 37.5 + 36 + 73 = 146.5$, against a naive $0.65\cdot 265 = 172.25$, a discount of $25.75$.
>
> *Consumption.* Alpha: $200 - 100\psi_s = (100, 120, 160)$. Beta: $400 - 300\psi_s = (100, 160, 280)$. The columns add to $(200, 280, 440)$, so markets clear. (The lecture's first attempt at these numbers was corrected by students in class; these are the corrected values.)
>
> *Today.* Alpha's wealth is $133.5 + 47.5 = 181$; her date-1 plan costs $\tfrac14\cdot 100 + \tfrac15\cdot 120 + \tfrac15\cdot 160 = 25 + 24 + 32 = 81$; she eats 100 today. Beta's wealth is $66.5 + 146.5 = 213$; his plan costs $25 + 32 + 56 = 113$; he eats 100. Total $200$, as it must be.

Two things changed, and the lecture separates them. First, *all* the $\psi_s$ are higher than the $\tfrac14$ of Case 1, because half the future endowment disappeared; poorer in the future, people pay more for future apples, so the interest rate falls. That is Fisher's old lesson. Second, and new, the $\psi_s$ are **no longer equal**: 1 in the bad state, $\tfrac25$ in the good one. Prices are no longer discounted probabilities. They are probabilities tilted towards the states in which the economy is poor.

Neither investor is hedged any more, but they do not share the risk equally. Alpha, who hates risk more, ends with consumption ranging from 100 to 160; Beta's ranges from 100 to 280. "Beta will end up bearing more of the risk than alpha", as the lecture predicted before computing.

### The first surprise: everyone holds the market and a bond

The lecturer saves the astonishing observation for the end of Lecture 22. Compare each person's consumption with the aggregate endowment $e = (200, 280, 440)$:

$$
\begin{aligned}
x^a &= (100, 120, 160) = 50\cdot(1, 1, 1) + \tfrac14\,(200, 280, 440),\\
x^b &= (100, 160, 280) = -50\cdot(1, 1, 1) + \tfrac34\,(200, 280, 440).
\end{aligned}
$$

Check the first: $50 + 50 = 100$, $50 + 70 = 120$, $50 + 110 = 160$. Alpha holds 50 riskless bonds and one quarter of *every* firm in the economy. Beta holds three quarters of every firm and has *borrowed* 50 from Alpha. Neither does anything cleverer. There could be "a million stocks to choose from and thousands of states", and still each person would hold the bond plus a fraction of the whole market. The pattern is not a coincidence of these numbers. *Beyond the course:* the lecture shows it in the example and proves it the next day by the route of Sections 10.6 and 10.7; the following direct proof for any number of quadratic investors is the author's.

> **Theorem 10.3 (Mutual Fund Theorem, Arrow–Debreu form)**
>
> Suppose investors $i = 1, \ldots, I$ have utilities $U^i = c_i x_0 + \sum_s\gamma_s\big(x_s - \tfrac12\alpha_i x_s^2\big)$ with $c_i > 0$ and $\alpha_i > 0$, all Arrow securities trade, and the equilibrium is interior (every $x^i_0 > 0$). Let $B = \sum_i 1/\alpha_i$ and $K = \sum_i c_i/\alpha_i$, and assume $e_s < B$ in every state. Then $\psi_s = (B - e_s)/K$, and every investor's date-1 consumption is a riskless amount plus a fixed share of the aggregate endowment: $x^i_s = b_i + \theta_i e_s$, where $\theta_i = (c_i/\alpha_i)/K$ and $b_i = 1/\alpha_i - \theta_i B$. The shares satisfy $\sum_i\theta_i = 1$ and the bond holdings $\sum_i b_i = 0$.

**Proof.** As above, investor $i$'s optimum requires $c_i = \gamma_s(1 - \alpha_i x^i_s)/P_s$, that is $c_i\psi_s = 1 - \alpha_i x^i_s$, so

$$
x^i_s = \frac{1}{\alpha_i} - \frac{c_i}{\alpha_i}\,\psi_s .
$$

Adding over investors and imposing market clearing $\sum_i x^i_s = e_s$ gives $B - K\psi_s = e_s$, hence $\psi_s = (B - e_s)/K$, which is positive because $e_s < B$. Substituting back,

$$
x^i_s = \frac{1}{\alpha_i} - \frac{c_i}{\alpha_i}\cdot\frac{B - e_s}{K} = \Big(\frac{1}{\alpha_i} - \theta_i B\Big) + \theta_i\, e_s .
$$

The shares add to $\sum_i (c_i/\alpha_i)/K = K/K = 1$, and the bond holdings add to $\sum_i 1/\alpha_i - B\sum_i\theta_i = B - B = 0$: the bonds are borrowed and lent among the investors. ∎

Check with the lecture's numbers: $\alpha_a = \tfrac1{200}$, $c_a = \tfrac12$, $\alpha_b = \tfrac1{400}$, $c_b = \tfrac34$. So $B = 200 + 400 = 600$, $K = 100 + 300 = 400$, $\theta_a = \tfrac{100}{400} = \tfrac14$, $\theta_b = \tfrac34$, $b_a = 200 - \tfrac14\cdot 600 = 50$ and $b_b = 400 - 450 = -50$. Exactly what we found.

The reason is visible in the proof. Every investor's consumption is a linear function of the single number $\psi_s$, and in equilibrium $\psi_s$ is itself a linear function of the aggregate endowment $e_s$. So every investor's consumption is a linear function of $e_s$: some bonds plus some of the market. The share $\theta_i$ is larger for an investor with a smaller $\alpha_i$ (less risk averse). In this model it also rises with $c_i$: the demand $x^i_s = 1/\alpha_i - (c_i/\alpha_i)\psi_s$ falls by $c_i/\alpha_i$ for every unit rise in the state price, so an investor who values today's apples highly (large $c_i$) cuts consumption more in the expensive bad states, relative to the cheap boom states. Consumption that swings more with the state price is consumption that swings more with the market, which is what holding more of the market means. In the lecture's numbers both effects point the same way, towards Beta.

### The second surprise: prices depend on covariance with the market

The same algebra prices *any* payoff $Y = (y_1, \ldots, y_S)$, not just the firms: a payoff can always be built out of Arrow securities, so it costs $\pi(Y) = \sum_s P_s y_s$. Now use $P_s = \gamma_s\psi_s$:

$$
\pi(Y) = \sum_s \gamma_s\psi_s y_s = E[\psi Y] = E[\psi]\,E[Y] + \operatorname{Cov}(\psi, Y) .
$$

The last step is the identity $E[XY] = E[X]E[Y] + \operatorname{Cov}(X, Y)$ from Chapter 7. Two substitutions finish the job. First, $E[\psi] = \sum_s\gamma_s\psi_s = \sum_s P_s$ is the price of the riskless bond, $1/(1 + r)$. Second, $\psi = (B - e)/K$, so $\operatorname{Cov}(\psi, Y) = -\tfrac1K\operatorname{Cov}(e, Y)$ (a constant shift does not change a covariance, and the factor $-\tfrac1K$ comes out by linearity).

> **Theorem 10.4 (covariance pricing in the quadratic Arrow–Debreu economy)**
>
> Under the hypotheses of Theorem 10.3, every payoff $Y$ has price $\pi(Y) = E[Y]/(1 + r) - \operatorname{Cov}(Y, M)/K$, where $M = e$ is the payoff of the market (all firms together). A payoff that moves with the market sells *below* its discounted expectation; one that moves against it sells *above*; one uncorrelated with the market sells at exactly its discounted expectation, however large its variance.

Check with the numbers of Worked example 10.4, where $K = 400$ and $\tfrac1{1+r} = 0.65$. The market has $E[M] = \tfrac14 200 + \tfrac14 280 + \tfrac12 440 = 340$. For firm A, $E[AM] = \tfrac14(50\cdot 200) + \tfrac14(100\cdot 280) + \tfrac12(75\cdot 440) = 2500 + 7000 + 16500 = 26000$, so $\operatorname{Cov}(A, M) = 26000 - 75\cdot 340 = 500$, and the formula gives $0.65\cdot 75 - 500/400 = 48.75 - 1.25 = 47.5$. For firm B, $E[BM] = 7500 + 12600 + 80300 = 100400$, $\operatorname{Cov}(B, M) = 100400 - 265\cdot 340 = 10300$, and $0.65\cdot 265 - 10300/400 = 172.25 - 25.75 = 146.5$. Both agree with the direct computation. B is discounted far more heavily than A, not because B is risky in itself but because B *is* most of the market: when B pays well, the whole economy is rich and an extra apple is worth little.

Lecture 22 stops at the first surprise and promises to explain both next time. Lecture 23 explains them without Arrow securities, using only the mean–variance preferences of Section 10.4. We follow it now. The proof is different, but you should keep this exact example in mind: everything below is true in it.

## 10.6 Mixing risky assets: diversification and the Markowitz problem

### Returns per dollar

From now on we describe each asset by what one dollar invested in it pays. If asset $j$ pays $A_j$ (a random amount) and costs $\pi_j$, its **return per dollar** is $R_j = A_j/\pi_j$. The lecture works with three numbers that anyone can compute from the payoffs and the probabilities: the expectation $\bar R_j = E[R_j]$, the variance $\sigma_j^2 = \operatorname{Var}(R_j)$ and the covariances $\operatorname{Cov}(R_j, R_k)$. We picture each asset as a point in a plane with the **standard deviation** $\sigma$ on the horizontal axis and the **expectation** on the vertical axis. Using $\sigma$ rather than $\sigma^2$ changes nothing about preferences (disliking one is disliking the other) but, the lecturer says, "it makes the diagrams much prettier". A mean–variance investor likes to move *up* and to the *left*, so her indifference curves slope upwards.

### Two assets

Put the fraction $t$ of a dollar into $X$ and $1 - t$ into $Y$. The expectation is linear: $E[tX + (1 - t)Y] = t\bar X + (1 - t)\bar Y$. The variance is not. By the bilinearity of covariance (Chapter 7, Proposition 7.2),

$$
\operatorname{Var}\big(tX + (1 - t)Y\big) = t^2\operatorname{Var}(X) + 2t(1 - t)\operatorname{Cov}(X, Y) + (1 - t)^2\operatorname{Var}(Y) .
$$

**Independent assets.** If $X$ and $Y$ are independent, the covariance is 0. With equal variances and $t = \tfrac12$ the variance is $\tfrac14\operatorname{Var}(X) + \tfrac14\operatorname{Var}(Y) = \tfrac12\operatorname{Var}(X)$: the same expectation for half the variance, a standard deviation divided by $\sqrt2$. The lecture's illustration is a pair of dice: pay 100 dollars and receive 100 plus the number of dots showing. One die gives an average of 103.5 dollars; 50 dollars on each of two independent dice gives the same average with half the variance.

**Even a much riskier asset helps.** Now drop the equal variances: suppose $X$ is far riskier than $Y$, perhaps with a higher mean. Should a cautious investor keep everything in $Y$? Differentiate the variance (with $\operatorname{Cov} = 0$) with respect to $t$:

$$
\frac{d}{dt}\Big[t^2\operatorname{Var}(X) + (1 - t)^2\operatorname{Var}(Y)\Big] = 2t\operatorname{Var}(X) - 2(1 - t)\operatorname{Var}(Y) ,
$$

which at $t = 0$ equals $-2\operatorname{Var}(Y) < 0$. Moving a little money from $Y$ into $X$ *lowers* the variance, however risky $X$ is, while raising the expectation if $\bar X > \bar Y$. "So there's why diversification is such a good idea", the lecturer concludes, adding the qualification: "It's diversification of independent risks."

### Correlation and the bowed-out curve

What if the assets are correlated? Write $\operatorname{Cov}(X, Y) = \rho\,\sigma_X\sigma_Y$ with correlation $-1 \le \rho \le 1$. The lecture states, and says it is proved in the notes with the Cauchy–Schwarz inequality, that the curve traced by $t \in [0, 1]$ always bows to the left of the straight line joining the two assets, except when $\rho = 1$. Here is the short argument.

> **Proposition 10.5 (diversification never hurts the standard deviation)**
>
> For $0 \le t \le 1$, $\ \sigma\big(tX + (1 - t)Y\big) \le t\sigma_X + (1 - t)\sigma_Y$, with equality for $0 < t < 1$ only if $\rho = 1$ (when both $\sigma$'s are positive).

**Proof.** Both sides are nonnegative, so compare squares. The square of the right side is $t^2\sigma_X^2 + 2t(1 - t)\sigma_X\sigma_Y + (1 - t)^2\sigma_Y^2$. The left side squared is the variance formula with $\operatorname{Cov} = \rho\sigma_X\sigma_Y$. Their difference is

$$
(\text{right})^2 - (\text{left})^2 = 2t(1 - t)\,\sigma_X\sigma_Y\,(1 - \rho) \ \ge\ 0 ,
$$

because $t(1 - t) \ge 0$ and $\rho \le 1$ (the fact that correlations never exceed 1 is the Cauchy–Schwarz inequality, quoted in Chapter 7). The difference is zero for $0 < t < 1$ only if $\rho = 1$. ∎

<!-- visual:f10-2 -->

The figure draws the curves for a safe asset $Y$ (expected return 6 percent, standard deviation 10 percent) and a risky asset $X$ (12 percent, 30 percent) for five correlations. Along each curve $t$ runs from 0 (all in $Y$, the lower-left point) to 1 (all in $X$). Notice that the straight segment is the case $\rho = 1$, where there is no gain from mixing; every other curve lies to its left, and the further left, the lower the correlation. At $\rho = -1$ the curve touches the vertical axis: a mix of the two with *no risk at all* (Exercise 5). For independent assets ($\rho = 0$) the curve first moves *left* as $t$ rises from 0, as the derivative said it must.

### The Markowitz problem

With many assets the investor can mix mixtures. Each pair of attainable points can be joined by a curve bowing to the left of their chord, so the set of all attainable (standard deviation, expectation) pairs is a region whose left edge, the **efficient frontier**, is bowed outwards like the curves in the figure. This is **the Markowitz problem**, posed by Harry Markowitz as a student at the Cowles Foundation under Koopmans: given the assets, which portfolio should an investor hold? Markowitz's answer was the point where the investor's indifference curve is tangent to the frontier.

That answer "doesn't seem to have gotten us very far", the lecturer says. Investors with flatter indifference curves (who need little extra expectation to accept more standard deviation) choose points high up the frontier; very risk-averse investors choose points low down. Everybody holds a *different* mixture of risky assets. There is no simple rule. The rule comes from adding one more asset.

## 10.7 Tobin's riskless asset and the Mutual Fund Theorem

### A straight line from the bank

James Tobin's contribution was to say that everything becomes simpler with a **riskless asset**: a bond (money in the bank) that pays a sure return $R_0 = 1 + r$ per dollar, ignoring inflation. It sits on the vertical axis of the diagram, at standard deviation 0.

Mix the bond with any risky portfolio $X$: put $t$ in $X$ and $1 - t$ in the bank. A constant has zero variance and zero covariance with anything, so the variance formula collapses to $t^2\operatorname{Var}(X)$ and the standard deviation is $t\,\sigma_X$ (for $t \ge 0$). The expectation is $R_0 + t(\bar X - R_0)$. Both are linear in $t$: the mixtures lie on the **straight line** from the bond through $X$. With $t > 1$ you borrow $t - 1$ from the bank and invest $t$ in $X$, which the lecture calls **leveraging**: that continues the line beyond $X$. The riskless asset turns every bow into a straight line.

### The theorem

Now look for the line from the bond that rises most steeply while still touching the attainable region. It is the line through $R_0$ **tangent** to the efficient frontier. Call the tangency point $T$. Every portfolio an investor can form consists of some risky mixture (a point in the region) plus some bank money, so it lies on a line from $R_0$ through a point of the region, and all such lines lie on or below the tangent line. So, whatever her preferences, an investor does best somewhere on the tangent line: a cautious investor near the bank, a bold one beyond $T$, borrowing to hold more of it.

> **Theorem 10.6 (Tobin's Mutual Fund Theorem)**
>
> If a riskless asset exists, borrowing and lending at its rate are unrestricted, its return $R_0$ is below the expected return of the minimum-variance risky portfolio (otherwise the line from the bank touches the lower, inefficient branch of the frontier instead), the tangency portfolio is unique, all investors agree on the expected returns and covariances, and every investor cares only about the mean and variance of her return (preferring more mean and less variance), then every investor holds the *same* portfolio $T$ of risky assets, combined with a positive or negative amount of the riskless asset. Only the split between $T$ and the bank depends on her risk aversion.

The line from $R_0$ through $T$ is called the **capital market line**. The name of the theorem says what it means in practice: $T$ is one mutual fund that everybody should hold.

### An algebraic proof in a special case

The lecture proves the theorem algebraically in a special case, "just to illustrate the flavor of it". An investor has $I$ dollars to divide among the bank (amount $\omega_0$) and risky assets $j = 1, \ldots, J$ (amounts $\omega_j$), with $\omega_0 + \omega_1 + \cdots + \omega_J = I$. Her utility is the expectation minus $\alpha$ times the variance of what her portfolio pays, and, to keep the algebra short, the risky returns are independent with variances $\sigma_j^2$. (Quadratic utility gives a slightly different function of mean and variance, Theorem 10.2; the lecturer notes that "the argument would be just the same".) She maximizes

$$
\omega_0 R_0 + \sum_{j=1}^{J}\omega_j\bar R_j - \alpha\sum_{j=1}^{J}\omega_j^2\sigma_j^2 .
$$

The variance has no bank term, because the bank's variance is zero, and no cross terms, because of independence. The budget constraint is a nuisance, so use it to eliminate $\omega_0 = I - \sum_j\omega_j$:

$$
I R_0 + \sum_{j=1}^{J}\omega_j\big(\bar R_j - R_0\big) - \alpha\sum_{j=1}^{J}\omega_j^2\sigma_j^2 .
$$

This is now unconstrained, and it separates into one term for each asset. Set the derivative with respect to $\omega_j$ equal to 0: $\bar R_j - R_0 - 2\alpha\,\omega_j\sigma_j^2 = 0$, so

$$
\omega_j = \frac{\bar R_j - R_0}{2\alpha\,\sigma_j^2} .
$$

(The second derivative, $-2\alpha\sigma_j^2$, is negative, so this is a maximum.) Different investors, with different $\alpha$, put different amounts into each asset. But the **ratio** between any two risky holdings is

$$
\frac{\omega_i}{\omega_j} = \frac{(\bar R_i - R_0)/\sigma_i^2}{(\bar R_j - R_0)/\sigma_j^2} ,
$$

in which $\alpha$ and the 2 have cancelled. Everybody holds the risky assets in the same proportions. That is the Mutual Fund Theorem in this special case. Each asset's weight is proportional to its expected *excess* return over the bank divided by its variance.

The lecture draws a concrete lesson. Two independent stocks with the same expected return, one with three times the standard deviation of the other: since the numerators are equal and the variances differ by a factor $3^2 = 9$, hold nine times as much of the safer stock, 90 percent and 10 percent of the risky money. In class a student gave this answer at once. Notice that the riskier stock still gets 10 percent, not zero: an independent risk always earns a place.

### The general case

The lecture mentions that a graduate class would give a general proof which is "much faster", but which needs a little linear algebra. Here it is. *Beyond the lecture's proof.* With correlated assets, let $\mathbf{w}$ be the vector of amounts in the risky assets, $\boldsymbol{\mu}$ the vector of expected excess returns $\bar R_j - R_0$, and $\Sigma$ the covariance matrix, whose entry $(j, k)$ is $\operatorname{Cov}(R_j, R_k)$. The investor maximizes $I R_0 + \mathbf{w}^{\mathsf T}\boldsymbol{\mu} - \alpha\,\mathbf{w}^{\mathsf T}\Sigma\mathbf{w}$. Setting the gradient to zero gives $\boldsymbol{\mu} = 2\alpha\Sigma\mathbf{w}$, so, if $\Sigma$ is invertible,

$$
\mathbf{w} = \frac{1}{2\alpha}\,\Sigma^{-1}\boldsymbol{\mu} .
$$

The direction $\Sigma^{-1}\boldsymbol{\mu}$ is the same for everyone; $\alpha$ only scales its length. Dividing by the sum of its entries gives the tangency portfolio $T$ (the sum is positive exactly when $R_0$ is below the expected return of the minimum-variance portfolio, the hypothesis of Theorem 10.6). When $\Sigma$ is diagonal this is the lecture's formula.

> **Worked example 10.5: the mutual fund for two correlated assets**
>
> Asset 1 has expected return 8 percent and standard deviation 15 percent; asset 2 has 14 percent and 30 percent; their correlation is 0.2; the bank pays 3 percent. Excess returns: $\boldsymbol{\mu} = (0.05, 0.11)$. Covariance: $0.2\cdot 0.15\cdot 0.30 = 0.009$, so $\Sigma = \begin{bmatrix} 0.0225 & 0.009\\ 0.009 & 0.09\end{bmatrix}$ with determinant $0.0225\cdot 0.09 - 0.009^2 = 0.001944$.
>
> $\Sigma^{-1}\boldsymbol{\mu} = \tfrac{1}{0.001944}\big(0.09\cdot 0.05 - 0.009\cdot 0.11,\ -0.009\cdot 0.05 + 0.0225\cdot 0.11\big) = \tfrac{1}{0.001944}(0.00351, 0.002025)$. The ratio $3510 : 2025$ simplifies (divide by 135) to $26 : 15$, so the fund is $T = (\tfrac{26}{41}, \tfrac{15}{41}) = (63.41\%, 36.59\%)$.
>
> The fund's expected return is $(26\cdot 8 + 15\cdot 14)/41 = 418/41 = 10.195$ percent; its variance is $\mathbf{w}^{\mathsf T}\Sigma\mathbf{w} = 0.025271$, a standard deviation of 15.897 percent.
>
> An investor with $\alpha = 2$ puts the fraction $t = (0.10195 - 0.03)/(2\cdot 2\cdot 0.025271) = 0.7118$ of her money into the fund and $0.2882$ in the bank: $0.7118\cdot\tfrac{26}{41} = 0.4514$ in asset 1 and $0.2604$ in asset 2. Her expected return is $3 + 0.7118\cdot 7.195 = 8.12$ percent with standard deviation $0.7118\cdot 15.897 = 11.32$ percent. An investor with $\alpha = 1$ doubles $t$ to $1.4236$, borrowing $0.4236$ per dollar, and holds *the same fund*.

<!-- visual:i10-1 -->

In the interactive, the curve is the two-asset frontier, the dot on the vertical axis is the bank, and the straight line is the capital market line through the tangency fund. Move the risk-aversion slider and watch: the investor's chosen point slides along the line, but the fund's composition (the readout of weights) does not move. Move the correlation slider and the frontier bows more or less, carrying the fund with it. Drag the riskless rate up and the tangency point moves up the frontier towards the riskier asset.

### From "a fund" to "the market"

There is one more step, and the lecturer says he almost forgot to say it. If every investor holds the same mixture $T$ of risky assets, then the total demand for risky assets is a multiple of $T$. In equilibrium total demand equals total supply, which is the market: every share of every firm. So **$T$ must be the market portfolio**, each asset in proportion to its total market value. This is what we saw in Section 10.5, where both investors held a fraction of A + B.

The advice is very concrete, and the lecture states it as such: do not pick individual stocks; hold every stock in proportion to its value in the economy, an index such as the S&P 500; if you are cautious put more in the bank, if you are bold take money out of the bank, and if you are bolder still borrow ("leverage") to buy *more of the index*, not riskier stocks. "Don't put your money in Microsoft. Just leverage the hell out of the S&P 500", in the lecturer's words. The theory, Lecture 23 says, launched the index fund industry: firms like Vanguard sold investors the whole market at almost no commission, which is what "economic science recommended". Swensen's first piece of advice to ordinary investors, according to the lecture, is the same: put your money in an index.

His second piece of advice follows from the theory as well: the index should be the index of *everything*, not just American stocks, because every new independent risk improves the frontier. Yale, the lecture says, has long looked globally for independent risks.
## 10.8 The Sharpe ratio

### The slope of the line

The capital market line is the steepest line from the bank, and its steepness has a name. For any portfolio $X$, its **Sharpe ratio** is

$$
S(X) = \frac{E[R_X] - R_0}{\sigma(R_X)} ,
$$

the expected **excess return** over the bank per unit of standard deviation. Geometrically it is the slope of the line from the bank's point $(0, R_0)$ to the point $(\sigma(R_X), E[R_X])$. The lecturer remarks that it should be called the Tobin ratio, since the line is Tobin's, but "this other guy at Stanford", William Sharpe, gave his name to it (and also won a Nobel prize).

> **Proposition 10.7 (leverage does not change the Sharpe ratio; the best investor maximizes it)**
>
> (a) If you put $t > 0$ dollars in a risky portfolio $X$ and $1 - t$ in the bank, the result has the same Sharpe ratio as $X$. (b) Among all portfolios with a given standard deviation, the one with the highest expectation is a combination of the bank and the risky mixture with the highest Sharpe ratio. Hence a mean–variance investor who manages *all* her money should hold the risky mixture with the highest Sharpe ratio: the tangency portfolio, which in equilibrium is the market.

**Proof.** (a) The excess return is $t(E[R_X] - R_0)$ and the standard deviation $t\,\sigma(R_X)$; the ratio is unchanged. (b) Any portfolio is $t$ dollars in some risky mixture $P$ plus the rest in the bank. With $\sigma = t\sigma_P$ fixed, its expectation is $R_0 + t(E[R_P] - R_0) = R_0 + S(P)\,\sigma$, which is largest when $S(P)$ is largest. An investor who likes expectation and dislikes standard deviation therefore picks the highest $S(P)$, whatever $\sigma$ she wants. ∎

So the Sharpe ratio is also a measuring stick. Every point on the capital market line has the market's Sharpe ratio; anything below it, for instance an investor who held only American stocks when the right index was global, has a lower one. "You could even judge people, how they're doing, by looking at their Sharpe ratio", the lecture says. Section 10.11 makes that precise, with an important qualification.

> **Worked example 10.6: the Sharpe ratio of one die and of two**
>
> The lecture's die pays $100 + k$ dollars, where $k$ is the number of dots, for an investment of 100 dollars; the bank pays 3 percent. Per dollar, the return is $1 + k/100$. Its mean is $1 + 3.5/100 = 1.035$, an excess return of $1.035 - 1.03 = 0.005$.
>
> The variance of the number of dots is $\tfrac16\big[(2.5)^2 + (1.5)^2 + (0.5)^2 + (0.5)^2 + (1.5)^2 + (2.5)^2\big] = \tfrac16\cdot 17.5 = \tfrac{35}{12} = 2.9167$, so the return's standard deviation is $\sqrt{35/12}/100 = 0.017078$. The Sharpe ratio is $0.005/0.017078 = 0.293$, the lecture's "about .3".
>
> With half the money on each of two independent dice, the mean is unchanged and the variance halves: the standard deviation is $0.017078/\sqrt2 = 0.012076$ (the lecture's .012) and the Sharpe ratio $0.005/0.012076 = 0.414$. The worst outcome, 101 dollars, now needs a 1 on *both* dice, probability $\tfrac1{36}$ instead of $\tfrac16$.
>
> In general $n$ independent dice give $0.293\sqrt n$. To reach a Sharpe ratio of 1 you need $\sqrt n \ge 1/0.29277$, that is $n \ge 11.67$: twelve dice.

The lecture compares the die with the stock market. With rough figures (it stresses that they depend on the period chosen), an expected return of about 9 percent, an interest rate of about 4 percent and a standard deviation of about 16 percent give $5/16 \approx 0.3$: "shockingly low", and the same as one die. Finding a second independent risk would raise it to 0.4.

That is the strategy the lecture attributes to Swensen at Yale and to Harvard: look worldwide for independent risks "that the rest of the market is too stupid to see", which raises the Sharpe ratio, and then, if you wish, leverage up to the market's standard deviation. Say the market has Sharpe ratio 0.3 and standard deviation 16 percent, so an excess return of 4.8 percent. A portfolio with Sharpe ratio 0.4, leveraged to the same 16 percent, earns an excess return of 6.4 percent. Same risk, higher return.

## 10.9 The covariance pricing theorem and the security market line

### The marginal contribution of a stock

The second half of Shakespeare's wisdom is the pricing of risk. It seems obvious that a stock with more variance should be worth less. The lecture calls this "completely wrong", and the reason is the oldest idea in economics: price equals *marginal* utility, not total utility. Adam Smith wondered why water, which is essential, is cheap while diamonds are dear. The answer is that we already have so much water that one more drop adds little.

By the Mutual Fund Theorem, every investor already holds the market $M$ (plus some bonds, which add no variance). Ask what one extra small amount $t$ of stock $X$ adds. To the expectation it adds $t\,E[X]$. To the variance:

$$
\operatorname{Var}(M + tX) = \operatorname{Var}(M) + 2t\operatorname{Cov}(X, M) + t^2\operatorname{Var}(X) ,
\qquad
\frac{d}{dt}\operatorname{Var}(M + tX)\Big|_{t=0} = 2\operatorname{Cov}(X, M) .
$$

The derivative of $t^2\operatorname{Var}(X)$ is $2t\operatorname{Var}(X)$, which is zero at $t = 0$. So **at the margin, a stock's own variance does not matter at all**; what it adds to your risk is its covariance with what you already hold. "X itself might be very dangerous, but if it's independent of all the other stuff, M, that you're holding, in fact, you're only adding a drop of it, it won't change your variance hardly at all."

Each investor therefore values a little of any asset by a *linear* rule: (marginal utility of expectation) times its expectation, minus (marginal disutility of variance) times twice its covariance with the market. Both marginal utilities are numbers fixed at the investor's chosen consumption, exactly as for apples and oranges in the first lectures.

### The theorem

> **Theorem 10.8 (covariance pricing theorem)**
>
> Suppose every investor has differentiable preferences $V^i(\text{mean}, \text{variance})$ over her final payoff, increasing in the mean and decreasing in the variance, all agree on probabilities, and all hold a positive multiple $k_i > 0$ of the market plus bonds (and $\operatorname{Var}(M) > 0$). Then there is one number $b > 0$ such that every asset $Y$ has price $\pi(Y) = E[Y]/(1 + r) - b\operatorname{Cov}(Y, M)$.

**Proof.** Investor $i$ chooses numbers of units $n_j$ of each asset, paying $\sum_j n_j\pi_j = W$, to receive $c = \sum_j n_j A_j$. At her optimum, the derivative of $V^i(E[c], \operatorname{Var}(c))$ with respect to each $n_j$ equals $\lambda_i\pi_j$, where $\lambda_i > 0$ is her marginal utility of money. Since $\partial E[c]/\partial n_j = E[A_j]$ and $\partial\operatorname{Var}(c)/\partial n_j = 2\operatorname{Cov}(A_j, c)$ (by the computation above),

$$
V^i_m\,E[A_j] + V^i_v\cdot 2\operatorname{Cov}(A_j, c) = \lambda_i\,\pi_j ,
$$

where $V^i_m > 0$ and $V^i_v < 0$ are the partial derivatives. Her payoff is $c = k_i M + (\text{bonds})$ for some $k_i > 0$, so $\operatorname{Cov}(A_j, c) = k_i\operatorname{Cov}(A_j, M)$. Dividing by $\lambda_i$:

$$
\pi_j = \frac{V^i_m}{\lambda_i}\,E[A_j] - \frac{2k_i\,|V^i_v|}{\lambda_i}\operatorname{Cov}(A_j, M) .
$$

Apply this to the riskless bond, which pays 1, costs $1/(1 + r)$ and has zero covariance with everything: $V^i_m/\lambda_i = 1/(1 + r)$. Call the second coefficient $b_i > 0$. Now the price of the market itself, which has $\operatorname{Cov}(M, M) = \operatorname{Var}(M) > 0$, satisfies $\pi_M = E[M]/(1 + r) - b_i\operatorname{Var}(M)$ for every investor $i$. Prices are the same for everyone, so $b_i = \big(E[M]/(1 + r) - \pi_M\big)/\operatorname{Var}(M)$ is the same number $b$ for all investors. ∎

The last step is the practical recipe in Lecture 24: you need to observe two prices, the bond's (which gives $r$) and one risky asset's, such as the market's (which gives $b$); then you can price everything. Check it in the economy of Section 10.5: $b = (0.65\cdot 340 - 194)/10800 = 27/10800 = \tfrac1{400}$, which is exactly $1/K$ from Theorem 10.4. The two proofs agree.

### Per dollar: the security market line

Divide the formula by $\pi(Y)$. Because $E[Y]/\pi(Y) = E[R_Y]$ and $\operatorname{Cov}(Y, M)/\pi(Y) = \operatorname{Cov}(R_Y, M)$,

$$
1 = \frac{E[R_Y]}{1 + r} - b\operatorname{Cov}(R_Y, M)
\quad\Longrightarrow\quad
E[R_Y] = (1 + r) + (1 + r)\,b\,\operatorname{Cov}(R_Y, M) .
$$

Among securities that all cost one dollar, expected return is a *linear* function of covariance with the market, increasing with slope $(1 + r)b > 0$. Plotted with covariance across and expected return up, every asset lies on a straight line through the bond at covariance 0. This is the **security market line**. It is a different diagram from Tobin's: there the horizontal axis was standard deviation and only efficient portfolios lay on the line; here the horizontal axis is covariance with the market and *every* asset lies on the line.

*Beyond the lecture's notation: beta.* Textbooks usually write the same line with a rescaled covariance. Apply the per-dollar formula to the market itself and divide. Since $\operatorname{Cov}(R_Y, M) = \pi_M\operatorname{Cov}(R_Y, R_M)$,

$$
\frac{E[R_Y] - R_0}{E[R_M] - R_0} = \frac{\operatorname{Cov}(R_Y, R_M)}{\operatorname{Var}(R_M)} =: \beta_Y ,
\qquad\text{so}\qquad
E[R_Y] - R_0 = \beta_Y\big(E[R_M] - R_0\big) .
$$

An asset's **beta** is its covariance with the market return measured in units of the market's variance. The market has $\beta = 1$, the bond $\beta = 0$. In the economy of Section 10.5, $R_0 = \tfrac{20}{13} = 1.53846$ and $E[R_M] = 340/194 = 1.75258$, a market excess return of $0.21412$. Firm A has $E[R_A] = 75/47.5 = 1.57895$ and $\beta_A = 0.18908$; indeed $0.18908\cdot 0.21412 = 0.04049 = 1.57895 - 1.53846$. Firm B has $\beta_B = 1.26293$ and excess return $1.26293\cdot 0.21412 = 0.27041$. Only covariance earns a premium.

### The puzzle of the start-up and General Electric

> **Worked example 10.7: a risky start-up and a solid industrial firm**
>
> Stay in the economy of Section 10.5 (state prices $\tfrac14, \tfrac15, \tfrac15$; market $M = (200, 280, 440)$; $E[M] = 340$). Consider two small new payoffs, too small to change the equilibrium:
>
> - The "start-up" $Z = (0, 100, 30)$: it pays nothing in the disaster state, a lot in state 2 and a little in the boom. Mean $\tfrac14\cdot 100 + \tfrac12\cdot 30 = 40$; $E[Z^2] = 2500 + 450 = 2950$, so $\operatorname{Var}(Z) = 2950 - 1600 = 1350$.
> - The "industrial firm" $G = (30, 40, 45)$: steady, but higher when the economy is richer. Mean $7.5 + 10 + 22.5 = 40$; $E[G^2] = 225 + 400 + 1012.5 = 1637.5$, so $\operatorname{Var}(G) = 37.5$.
>
> Same expected payoff; the start-up's variance is 36 times larger. Covariances with the market: $E[ZM] = \tfrac14(100\cdot 280) + \tfrac12(30\cdot 440) = 7000 + 6600 = 13600 = 40\cdot 340$, so $\operatorname{Cov}(Z, M) = 0$. And $E[GM] = 1500 + 2800 + 9900 = 14200$, so $\operatorname{Cov}(G, M) = 14200 - 13600 = 600$.
>
> Prices from the covariance formula: $\pi(Z) = 0.65\cdot 40 - 0 = 26$ and $\pi(G) = 26 - 600/400 = 24.5$. Directly from state prices: $\pi(Z) = \tfrac15\cdot 100 + \tfrac15\cdot 30 = 26$ and $\pi(G) = 7.5 + 8 + 9 = 24.5$. **The risky start-up is worth more.**
>
> Expected returns: $E[R_Z] = 40/26 = 1.53846 = R_0$, exactly the riskless rate ($\beta_Z = 0$), while $E[R_G] = 40/24.5 = 1.63265$, with $\beta_G = 0.43991$.

This is the answer to the first puzzle of Lecture 1, which Lecture 23 resolves in class. A student first answered General Electric, "because of the variability". That, said the lecturer, is what you should have said at the beginning of the course, not at the end. Whether a cure for AIDS works has nothing to do with whether the economy booms; General Electric sells more refrigerators and engines when people are rich. So General Electric is the asset with the high *risk* in the CAPM sense, its price is marked down, and its expected *return* is higher. Shakespeare's "nothing ventured, nothing gained" is right, but what counts as venturing is covariance with the market. "Shakespeare couldn't possibly have figured this out."

(In a three-state world a payoff with zero covariance is the best we can do. A genuinely independent start-up needs more states, one for each combination of economy and cure. The pricing formula is the same: independence implies zero covariance.)

<!-- visual:f10-3 -->

The figure plots, for every payoff we have priced in this economy, the covariance of its per-dollar return with the market return (in units of the market's variance, that is, its beta) against its expected return. Notice that all the points lie on one straight line through the bond, including the start-up $Z$ sitting on the bond's own point, General Electric's stand-in $G$ above it, the market at $\beta = 1$, and an insurance-like payoff with negative beta *below* the riskless rate (Exercise 13). Variance plays no role in where a point sits: $Z$ has the largest standard deviation of return of all the payoffs yet earns only the riskless rate, while $G$, with a far smaller standard deviation, earns more.

### The same result through Arrow prices

Lecture 24 restates the conclusion in terms of Arrow prices. Take two equally likely states, one in which everybody is rich and one in which everybody is poor. The Arrow security for the poor state must cost much more than the one for the rich state, because buying it hedges what you already hold, while buying the rich-state security adds to your risk. In our economy this is the tilt $\psi = (1, \tfrac45, \tfrac25)$: per unit of probability, an apple in the disaster state costs two and a half times an apple in the boom. A payoff concentrated in poor states (high in state 1, low in state 3) has negative covariance with the market and sells above its discounted expectation, as insurance does.

### Assumptions behind the theorem

The covariance pricing theorem uses mean–variance preferences (from quadratic utility or a similar assumption), common probabilities, a single period, and investors who all hold the market. Section 10.5 showed one complete, consistent economy in which all of these hold. Whether the real world is close enough to that economy is an empirical question, which is where Lecture 24 turns next.

## 10.10 Testing the CAPM

The theory makes two sharp predictions, and Lecture 24 describes how each was tested.

**Test 1: nobody should beat the market's Sharpe ratio.** If everyone is rational, the market is the best risky portfolio, so no manager should lie above the capital market line except by luck. One can test every fund in history, or invent mechanical strategies and test them. The lecturer recommends Malkiel's *A Random Walk Down Wall Street*, which surveys such tests. Many people beat the market for short periods and then collapse; a few beat it for twenty years and retire; but there are so few of them that "just by random dumb luck you could get almost those people". On the other hand, someone like Warren Buffett, who seems to have beaten the market for forty or fifty years, is hard to explain as luck.

How much luck is "random dumb luck"? *Beyond the course*, a back-of-envelope calculation: if each of 1024 managers has an independent 50 percent chance each year of beating the market, the chance that a given manager beats it ten years running is $1/2^{10} = 1/1024$, so we expect one such manager by pure chance. Exercise 14 asks what happens with 2000 managers.

**Test 2: every asset on the security market line.** Take each stock's covariance with the market estimated in one year, and its average return in the next; average over many stocks and many years so that the noise in individual stocks washes out; and see whether the points lie close to a straight line. According to the lecture, Sharpe did this in 1967 and found a fit "incredibly close to a straight line". It was called "the greatest triumph in the history of the social sciences": huge amounts of data, a shocking and shockingly precise theory, and a close fit. Nobel prizes followed for Sharpe, Markowitz and Tobin (Lintner, the lecturer notes, died before he could receive one).

Then the fit deteriorated. Tested again every year since, the theory "performed more and more poorly"; the points no longer seem to lie on a line. Researchers also found simple strategies that beat the market, such as buying the stocks that have just entered the S&P 500, or only the biggest 10 percent of stocks.

**The standard defence**, as the lecture reports it, is that the tests used the wrong $M$. The theory says the market is *everything*: all assets of every kind, worldwide. Early tests used American stocks, and the world portfolio is very hard to measure. The lecturer doubts this rescue will work. His own diagnosis, previewed here and developed in the final lectures (Chapter 11), is that the theory ignores something basic: when people leverage, they borrow, and lenders must be persuaded that they will be repaid. Forcing borrowers to put up collateral "is going to change the theory in a critical way".

> **Warning: what a test can and cannot show**
>
> The CAPM is a joint hypothesis: mean–variance investors *and* agreed probabilities *and* a correctly measured market *and* frictionless borrowing. A failed test rejects the package, not any single part of it. A passed test over one period, as in 1967, does not guarantee success in the next.

## 10.11 Judging fund managers: Sharpe ratio or marginal Sharpe ratio?

Return to the second puzzle of Lecture 1: Yale's endowment earned about 15 percent a year over fifteen years, a hedge fund about 11 percent. Is Yale's manager better? Raw returns cannot answer, because a higher return may simply be a reward for more risk. Even lower volatility does not settle it, the lecture insists, because the right criterion depends on *how the money is used*.

- **Swensen** (Yale's chief investment officer) manages Yale's *entire* portfolio. Yale holds exactly what he holds. He should be judged by the **Sharpe ratio** of that portfolio.
- **A hedge fund** (the lecturer, speaking on camera, calls it "hedge fund E" rather than name his own firm) is one ingredient among many in its investors' portfolios: "you'd be crazy to put all your money in a hedge fund". It should be judged by its **marginal Sharpe ratio**: how much adding it to the portfolio its investors already hold (in theory, the market) raises *their* Sharpe ratio.

The lecture states the criterion without a formula. *Beyond the course*, here is one. Let the market have expected excess return $\mu_M$ and standard deviation $\sigma_M$, so $S_M = \mu_M/\sigma_M$. Let a fund $H$ have excess return $\mu_H$, standard deviation $\sigma_H$, Sharpe ratio $S_H = \mu_H/\sigma_H$ and correlation $\rho$ with the market. An investor holding one dollar of the market adds $w$ dollars of the fund, financed by the bank. Her excess return is $\mu_M + w\mu_H$ with variance $\sigma_M^2 + 2w\rho\sigma_M\sigma_H + w^2\sigma_H^2$, so her Sharpe ratio is

$$
S(w) = \frac{\mu_M + w\mu_H}{\sqrt{\sigma_M^2 + 2w\rho\sigma_M\sigma_H + w^2\sigma_H^2}} .
$$

Differentiate at $w = 0$ with the quotient rule. The numerator's derivative is $\mu_H$; the denominator's is $\rho\sigma_M\sigma_H/\sigma_M = \rho\sigma_H$ at $w = 0$; so

$$
S'(0) = \frac{\mu_H\,\sigma_M - \mu_M\,\rho\sigma_H}{\sigma_M^2} = \frac{\mu_H - \rho\,\sigma_H S_M}{\sigma_M} = \frac{\sigma_H}{\sigma_M}\big(S_H - \rho\,S_M\big) .
$$

> **Proposition 10.9 (when does a fund improve a portfolio?)**
>
> Adding a small amount of fund $H$ to the market raises the investor's Sharpe ratio if and only if $S_H > \rho\,S_M$. If $|\rho| < 1$, the best combination of market and fund, with holdings of either allowed to be negative, has Sharpe ratio $S^\ast$ with $(S^\ast)^2 = \big(S_M^2 + S_H^2 - 2\rho S_M S_H\big)/(1 - \rho^2)$.

The first claim is the sign of $S'(0)$. For the second, Section 10.7 showed that the tangency portfolio of two assets is in the direction $\Sigma^{-1}\boldsymbol{\mu}$, and for $\mathbf{w} = \Sigma^{-1}\boldsymbol{\mu}$ both the excess return $\mathbf{w}^{\mathsf T}\boldsymbol{\mu}$ and the variance $\mathbf{w}^{\mathsf T}\Sigma\mathbf{w}$ equal $\boldsymbol{\mu}^{\mathsf T}\Sigma^{-1}\boldsymbol{\mu}$, so $(S^\ast)^2 = \boldsymbol{\mu}^{\mathsf T}\Sigma^{-1}\boldsymbol{\mu}$. (This direction maximizes the Sharpe ratio over *all* holdings of the two assets. It keeps a positive holding of the market only if $S_M > \rho S_H$; otherwise the best mix sells the market short, and an investor who insists on holding one dollar of it cannot reach $S^\ast$, only approach the fund's own $S_H$ by adding more and more of it.) With $\Sigma = \begin{bmatrix}\sigma_M^2 & \rho\sigma_M\sigma_H\\ \rho\sigma_M\sigma_H & \sigma_H^2\end{bmatrix}$, whose determinant is $\sigma_M^2\sigma_H^2(1 - \rho^2)$, multiplying out gives

$$
\boldsymbol{\mu}^{\mathsf T}\Sigma^{-1}\boldsymbol{\mu} = \frac{\mu_M^2\sigma_H^2 - 2\rho\mu_M\mu_H\sigma_M\sigma_H + \mu_H^2\sigma_M^2}{\sigma_M^2\sigma_H^2(1 - \rho^2)} = \frac{S_M^2 - 2\rho S_M S_H + S_H^2}{1 - \rho^2} .
$$

The criterion $S_H > \rho S_M$ is striking. A fund *uncorrelated* with the market ($\rho = 0$) improves the portfolio as long as its expected excess return is positive, however low its own Sharpe ratio. A fund highly correlated with the market must beat the market's Sharpe ratio nearly one for one.

> **Worked example 10.8: an endowment and a hedge fund (hypothetical numbers)**
>
> The numbers are invented for illustration. The market has excess return 5 percent and standard deviation 16 percent: $S_M = 0.3125$.
>
> An endowment manager whose whole portfolio earns an excess return of 10 percent with standard deviation 25 percent has Sharpe ratio $0.4 > 0.3125$. As the manager of all of the university's money, she has beaten the market.
>
> A hedge fund earns an excess return of only 3 percent, with standard deviation 15 percent and correlation 0.1 with the market. On its own, $S_H = 0.2$, worse than the market. But $\rho S_M = 0.03125 < 0.2$, so it *helps*: $S'(0) = (0.03 - 0.1\cdot 0.15\cdot 0.3125)/0.16 = 0.02531/0.16 = 0.1582$. The best mix holds $0.615$ dollars of the fund per dollar of market and reaches $(S^\ast)^2 = (0.09766 + 0.04 - 0.0125)/0.99 = 0.12642$, so $S^\ast = 0.3556$. A fund with a lower return and a lower Sharpe ratio than the market is a valuable addition, because its risks are nearly independent of everything else.

<!-- visual:i10-2 -->

The interactive draws $S(w)$ as you vary the amount $w$ of fund added per dollar of market. Watch the slope at $w = 0$: it is positive exactly when the fund's Sharpe ratio exceeds the dashed threshold $\rho S_M$. Slide the correlation towards 1 and the threshold rises to the market's own Sharpe ratio; slide it to 0 and almost any fund with a positive excess return helps.

So the lecture's answer to the Yale question is: compare Yale's Sharpe ratio with the market's; compare the hedge fund's *marginal* Sharpe ratio with zero. The two managers are doing different jobs, and their raw returns, 15 and 11 percent, decide nothing.

## 10.12 Risk, return and Social Security

### The question

Chapter 6 explained why Social Security pays a low return: the first generations received benefits far larger than their contributions, and every later generation pays for that gift. That chapter left one argument open. Reformers (the lecture mentions President George W. Bush) wanted to put Social Security money into stocks, and stocks earn more than bonds. Does the CAPM support privatizing into the stock market? To answer, Lecture 24 adds risk to the overlapping generations model, solves it, and draws the lesson.

### An overlapping generations economy with risky land

Each generation lives two periods, young and old. There is one acre of land. Its dividend follows a random walk: from a value $d$ today, next period it is $2d$ or $\tfrac12 d$, each with probability $\tfrac12$, and so on forever (the lecture admits that halving is unrealistically extreme, but keeps it to make a point). Only the young work, and wages move with dividends ("neutral technical change"): the wage is always $3d$. Starting from $d = 1$: wages 3 and dividend 1 today; wages 6 and dividend 2 after an up move, or wages $\tfrac32$ and dividend $\tfrac12$ after a down move.

A person born at a node with dividend $d$ consumes $y$ when young and $z_u$ or $z_d$ when old, depending on the next move, with utility

$$
\tfrac12\ln y + \tfrac14\ln z_u + \tfrac14\ln z_d ,
$$

no discounting, and objective probabilities $\tfrac12$ (the lecture writes it with weights $\tfrac12, \tfrac14, \tfrac14$ after multiplying through by $\tfrac12$). She can buy the up and down Arrow securities, at prices $P_u$ and $P_d$ in units of today's apples, and the land, which she buys young and sells old, ex-dividend.

### Solving by guessing

The tree grows without end, and every node has its own generation. The lecturer solves it with a guess that exploits the self-similarity, then verifies the guess: (1) the Arrow prices $P_u, P_d$ are the same at every node; (2) the price of land is proportional to the current dividend, $p\cdot d$.

*Demands.* The young person's budget is $y + P_u z_u + P_d z_d = 3d$. With log utility and weights $\tfrac12, \tfrac14, \tfrac14$ (Cobb–Douglas, Chapter 2), she spends those fractions of her income on each good:

$$
y = \tfrac32 d, \qquad z_u = \frac{\tfrac34 d}{P_u}, \qquad z_d = \frac{\tfrac34 d}{P_d} .
$$

*Clearing after an up move.* Apples available: wages $6d$ plus dividend $2d$, total $8d$. The new young eat half their wage, $3d$. So the old must eat $5d$: $\tfrac34 d/P_u = 5d$, giving $P_u = \tfrac{3}{20}$.

*Clearing after a down move.* Available: $\tfrac32 d + \tfrac12 d = 2d$. The new young eat $\tfrac34 d$, the old $\tfrac54 d$: $\tfrac34 d/P_d = \tfrac54 d$, giving $P_d = \tfrac35$.

The $d$'s cancel, so the prices are indeed the same at every node: guess (1) is verified.

*The interest rate.* A bond paying 1 in both states costs $P_u + P_d = \tfrac3{20} + \tfrac{12}{20} = \tfrac34$, so $1 + r = \tfrac43$ and $r = 33\tfrac13$ percent per period.

*The land.* Buying land at $p\,d$ entitles you, after an up move, to the dividend $2d$ plus resale at $p\cdot 2d$, and after a down move to $\tfrac12 d$ plus $p\cdot\tfrac12 d$. Valuing with Arrow prices:

$$
p\,d = \tfrac{3}{20}(2d + 2p\,d) + \tfrac35\big(\tfrac12 d + \tfrac12 p\,d\big) = \tfrac{3}{10}d + \tfrac{3}{10}p\,d + \tfrac{3}{10}d + \tfrac{3}{10}p\,d .
$$

Dividing by $d$: $p = 0.6 + 0.6p$, so $0.4p = 0.6$ and $p = \tfrac32$. Guess (2) is verified, and at the start the land costs $\tfrac32$.

*Consistency.* The young person saves $3d - \tfrac32 d = \tfrac32 d$, exactly enough to buy the acre. When old she receives, after an up move, $2d + \tfrac32\cdot 2d = 5d$, and after a down move $\tfrac12 d + \tfrac34 d = \tfrac54 d$: precisely her planned $z_u$ and $z_d$. Every market clears at every node.

<!-- visual:f10-4 -->

The figure shows two periods of the tree from $d = 1$. At each node it lists the dividend, the wage, the land price and what the old and young eat; on each branch it shows the probability $\tfrac12$ beside the Arrow price, $\tfrac3{20}$ up and $\tfrac35$ down. Notice how lopsided the prices are compared with the equal probabilities: per unit of probability, a bad-state apple costs $\tfrac35/\tfrac12 = 1.2$ and a good-state apple $0.3$, four times less.

### The equity premium in the model

Per dollar, land returns $5/\tfrac32 = \tfrac{10}{3}$ after an up move and $\tfrac54/\tfrac32 = \tfrac56$ after a down move. Its expected gross return is $\tfrac12\cdot\tfrac{10}{3} + \tfrac12\cdot\tfrac56 = \tfrac{25}{12} = 2.083$, more than doubling your money on average, against $\tfrac43$ from the bond. The **equity premium**, the expected excess return of the risky asset over the bond, is $\tfrac{25}{12} - \tfrac{16}{12} = \tfrac34$ per period.

That premium is the covariance pricing theorem at work. Land pays well exactly when the whole economy is rich, so, as the lecture says, "on the margin it's a very risky thing to do. It just adds to this inequality in your consumption." Its price is low and its return high. The same logic gives the real-world fact we started with, stocks outperforming bonds since 1926: the market has the highest possible covariance with the market.

### Does the higher return justify putting Social Security into stocks?

Lecture 24 lists the arguments of both sides. **Democrats**: Social Security redistributes towards those who did poorly; it shares risk across generations (if the young's wages fall, the old's benefits fall with them, and vice versa); it is protected against inflation once you retire; and you cannot lose your pension in a stock market crash, because benefits follow the wages of the next generation, which move much more slowly than stocks. **Republicans**: nobody knows what their property rights in Social Security are; promised benefits can be cut whenever the system is rebalanced; people should own a transparent account and see how much they are redistributing; they should get "equity like returns"; and choice is good even if people make mistakes.

The lecturer's own observations come first:

1. The legacy debt from the first generations is still there, wherever the money is invested; higher returns on new contributions do not repay it.
2. Stocks earn more than bonds *because* they are riskier. The higher return is not free; it is the price of bearing market risk.
3. Even bonds beat the return that Social Security pays, because Social Security's return includes the tax that pays for the original gift.
4. In the long run, stock returns and wages are correlated. If America's stock market booms for 30 or 40 years, wages will be higher; if it collapses, wages will fall. So benefits tied to future wages already have "equity like returns", with one advantage: wages move slowly, so a person retiring just after a crash (the lecture contrasts retiring in 2007 with retiring in 2008, when stocks lost about half their value) is not ruined.

The model makes point 4 exact. *An author's calculation within the lecture's model:* a security that pays the next period's wage, $6d$ after an up move and $\tfrac32 d$ after a down move, costs $\tfrac3{20}\cdot 6d + \tfrac35\cdot\tfrac32 d = 0.9d + 0.9d = 1.8d$. Its returns per dollar are $6/1.8 = \tfrac{10}{3}$ and $1.5/1.8 = \tfrac56$, **identical** to the land's. In this economy, a wage-indexed claim *is* equity. The real-world difference is the short-run smoothness of wages, which the model, with its large jumps, leaves out.

### The lecturer's proposal: personal accounts of wage securities

The lecturer then presents his own plan, saying that the diagnosis is scientific but the plan is controversial and "even people who do know as much as me might disagree with me".

- A **legacy tax** on all income, not only wages, to pay off the debt created by the gifts to the first generations; he estimates it at about 1 percent (he had written 2 to 3 percent but thinks it is closer to 1).
- **Progressive Personal Accounts**: the Social Security tax a worker pays (say 12 percent of wages) is hers, and is used to buy her own benefits, so the system is transparent and balanced by construction.
- The benefits are a new security, **PAAWS** (Personal Annuitized Average Wage Securities), each paying a fixed fraction of the average national wage in the year its holder retires: equity-like in the long run, smoother in the short run.
- Progressivity: high earners see part of their contribution (for example 1 of their 12 percentage points) taken away; low earners receive a government top-up.
- Workers must hold PAAWS, but sell 10 percent of them into the market, using the proceeds for stocks or anything else, so that the market *prices* PAAWS. That price tells everyone the value of claims on future wages, which would also help any pension plan indexed to wages.

The plan combines the Republican wishes (ownership, transparency, market values, balance) with the Democratic ones (risk sharing with the next generation through wages, protection from short-run crashes, redistribution through the progressive top-up). Exercise 17 asks you to price PAAWS in a variant of the model.

### Postscript: Black–Scholes and fat tails

Lecture 24 ends with the other "high water mark" of standard finance. In a paper the lecture dates to 1972, Fischer Black and Myron Scholes modelled stock prices as a geometric random walk, moving up or down by a fixed percentage each step, the kind of tree this course has used for interest rates. Daily S&P 500 returns, binned into a histogram, looked almost exactly normally distributed, and with that assumption option prices can be computed quickly by backward induction on the tree (Chapter 8's method) or by a closed-form formula. Repeating the binning on recent years, the lecturer finds **fat tails**: more very small moves than the normal distribution predicts, but also more very large ones, including large crashes. The CAPM's story repeats: a precise theory that fitted the data for decades, then fitted less well. That gap is the subject of the course's final lectures.
## 10.13 Exercises

1. **(Concept)** A person has utility $u(x) = \sqrt x$ and faces a 50/50 gamble between 36 and 100 dollars. (a) Is she risk averse? Justify with the second derivative. (b) Find the expected value, the expected utility, the certainty equivalent and the risk premium. (c) What is the certainty equivalent for a risk-neutral person, $u(x) = x$?
2. **(Computation)** A casino offers the St. Petersburg game but stops after at most 20 flips: if the first tails is on flip $n \le 20$ it pays $2^n$; if all 20 flips are heads it pays $2^{20}$. Find the expected payoff and, using the formula of Exercise 3, the certainty equivalent for a log investor.
3. **(Proof)** (a) Prove by induction that $\sum_{n=1}^{N} n/2^n = 2 - (N + 2)/2^N$ for every $N \ge 1$, and deduce that $\sum_{n=1}^{\infty} n/2^n = 2$. (b) Show that the game paying $2^{(2^n)}$ has infinite expected log utility. (c) Show that with $u(x) = \sqrt x$ the original St. Petersburg game has finite expected utility, and find its certainty equivalent.
4. **(Computation)** Firm A pays $(50, 100, 75)$ with probabilities $(\tfrac14, \tfrac14, \tfrac12)$. Find the certainty equivalent and the risk premium of holding A alone for Alpha, $u(x) = x - x^2/400$, and for Beta, $u(x) = x - x^2/800$. Is Beta's premium exactly half of Alpha's? Explain.
5. **(Proof)** Two risky assets have perfectly negative correlation, $\rho = -1$, and standard deviations $\sigma_X, \sigma_Y > 0$. (a) Show that putting $t = \sigma_Y/(\sigma_X + \sigma_Y)$ in $X$ and the rest in $Y$ gives a riskless portfolio. (b) For $X$ with mean 12 percent and standard deviation 30 percent and $Y$ with 6 percent and 10 percent, find this portfolio and its return. (c) Explain why, if both assets can be traded freely, the bank cannot pay any rate other than this return.
6. **(Computation)** $X$ has mean 12 percent and standard deviation 30 percent; $Y$ has mean 6 percent and standard deviation 10 percent. (a) If they are independent, find the fraction $t$ in $X$ that minimizes the variance, and the resulting mean and standard deviation. (b) Now let the correlation be $\rho$. Show that moving a little money from $Y$ into $X$ lowers the variance if and only if $\rho < \sigma_Y/\sigma_X$. What happens at $\rho = 0.5$?
7. **(Computation)** Keep Alpha and Beta of Section 10.5, but let the firms be D $= (100, 100, 300)$ and F $= (200, 300, 200)$, with probabilities $(\tfrac14, \tfrac14, \tfrac12)$ (assume each investor's endowment of today's apples is large enough that today's consumption stays positive). (a) Find $\psi_s$, the state prices, the bond price and the interest rate. (b) Find each investor's consumption and write it as bonds plus a share of the market. (c) Price D and F directly and with the covariance formula. Which firm sells above its discounted expectation, and why?
8. **(Concept)** In Worked example 10.4: (a) compute the variance of each investor's date-1 consumption and show that it equals $\theta_i^2\operatorname{Var}(e)$; (b) compute each investor's marginal utility of date-1 consumption in each state, $1 - x_s/200$ for Alpha and $1 - x_s/400$ for Beta, and show that the two are proportional across states. What does that proportionality say about the risk sharing?
9. **(Computation)** An investor with 2 dollars and utility $E - 2\operatorname{Var}$ of her final payoff can use a bank and three independent risky assets with expected excess returns 4, 6 and 9 percent and standard deviations 10, 20 and 30 percent. (a) Find her holdings $\omega_1, \omega_2, \omega_3$ and her bank deposit. (b) Repeat for a more risk-averse investor with $E - 4\operatorname{Var}$. (c) Show that both hold the same fund, give its composition, and show that its Sharpe ratio is $\sqrt{S_1^2 + S_2^2 + S_3^2}$.
10. **(Computation)** Use the die of Worked example 10.6 (bank at 3 percent). (a) Find the standard deviation and Sharpe ratio when the money is split equally over three independent dice. (b) An investor borrows one dollar per dollar of her own and puts it all on one die. Show that her Sharpe ratio is unchanged. (c) How many dice give a Sharpe ratio of at least 1?
11. **(Computation)** The bank pays 4 percent; the market portfolio has expected return 10 percent and standard deviation 20 percent. (a) An investor wants a standard deviation of 30 percent. How should she invest, and what is her expected return? (b) Another investor maximizes $E - 1.5\operatorname{Var}$ of her return. Find her fraction in the market, her expected return and her standard deviation. (c) Compare the two investors' Sharpe ratios.
12. **(Proof)** Starting from the covariance pricing theorem, $\pi(Y) = E[Y]/(1 + r) - b\operatorname{Cov}(Y, M)$, (a) derive $E[R_Y] - R_0 = \beta_Y(E[R_M] - R_0)$ with $\beta_Y = \operatorname{Cov}(R_Y, R_M)/\operatorname{Var}(R_M)$; (b) show that the market has $\beta = 1$ and the bond $\beta = 0$; (c) show that the beta of a portfolio holding fractions $w_j$ of assets $j$ (with $\sum_j w_j = 1$) is $\sum_j w_j\beta_j$.
13. **(Computation)** In the economy of Worked example 10.4, price the payoff $H = (100, 50, 0)$ directly from the state prices and with the covariance formula. Find its expected return and beta, check that it lies on the security market line, and explain why its expected return is below the riskless rate.
14. **(Application)** There are 2000 fund managers, and each year each one independently beats the market with probability one half, by luck alone. (a) How many do you expect to beat the market ten years in a row? (b) What is the probability that at least one does? (c) What is the chance that a given lucky manager beats the market 40 years in a row? What does this suggest about a 40-year record, and which assumption of the calculation would you question?
15. **(Application)** The market has Sharpe ratio $S_M = 0.3$. Using Proposition 10.9, decide for each fund whether adding a little of it raises an investor's Sharpe ratio, and find the best combined Sharpe ratio $S^\ast$: (a) $S_H = 0.15$, $\rho = 0$; (b) $S_H = 0.4$, $\rho = 0.9$; (c) $S_H = 0.25$, $\rho = 0.9$. In (c), interpret $S^\ast$ carefully. (d) An endowment earns an excess return of 8 percent with standard deviation 32 percent while the market earns 4.8 percent with 16 percent. Has the endowment manager beaten the market?
16. **(Application)** Redo the risky overlapping generations model of Section 10.12 with wages equal to twice the dividend (instead of three times), all else unchanged. Find the Arrow prices, the interest rate, the land price, the land's expected return and the equity premium, and verify that the young can afford the land and that the old consume what they planned.
17. **(Application)** (a) In the economy of Exercise 16, price a PAAWS-like security paying 1 percent of next period's wage, and show that its returns per dollar are the same as the land's. (b) Prove that in the model of Section 10.12, for *any* wage-to-dividend ratio, a claim to next period's wage has exactly the land's returns. (c) Give one reason, from the lecture, why real PAAWS would still differ from stocks as a retirement investment.

### Solutions

> **Solution 10.1**
>
> (a) $u'(x) = \tfrac12 x^{-1/2}$ and $u''(x) = -\tfrac14 x^{-3/2} < 0$ for $x > 0$, so $u$ is strictly concave and she is risk averse (Theorem 10.1).
>
> (b) $E[X] = \tfrac12(36 + 100) = 68$. $E[u] = \tfrac12\cdot 6 + \tfrac12\cdot 10 = 8$. The certainty equivalent solves $\sqrt{CE} = 8$, so $CE = 64$, and the risk premium is $68 - 64 = 4$ dollars.
>
> (c) For $u(x) = x$, $E[u] = 68$, so $CE = 68$ and the risk premium is 0.

> **Solution 10.2**
>
> The outcome "first tails on flip $n$" has probability $1/2^n$ for $n \le 20$, and "20 heads" has probability $1/2^{20}$. Expected payoff: $\sum_{n=1}^{20} \tfrac{1}{2^n}2^n + \tfrac1{2^{20}}2^{20} = 20 + 1 = 21$ dollars.
>
> Expected log: $\ln 2\big(\sum_{n=1}^{20} n/2^n + 20/2^{20}\big)$. By Exercise 3, $\sum_{n=1}^{20} n/2^n = 2 - 22/2^{20}$, so the bracket is $2 - 22/2^{20} + 20/2^{20} = 2 - 2/2^{20} = 2 - 2^{-19}$.
>
> So $\ln CE = (2 - 2^{-19})\ln 2$ and $CE = 2^{2 - 2^{-19}} = 3.9999947$ dollars. The expected payoff is 21 dollars, but the log investor values the game at just under 4 dollars.

> **Solution 10.3**
>
> (a) For $N = 1$: left side $\tfrac12$, right side $2 - 3/2 = \tfrac12$. Suppose the formula holds for $N$. Then
>
> $\sum_{n=1}^{N+1} n/2^n = 2 - \frac{N + 2}{2^N} + \frac{N + 1}{2^{N+1}} = 2 - \frac{2N + 4 - N - 1}{2^{N+1}} = 2 - \frac{N + 3}{2^{N+1}}$,
>
> which is the formula for $N + 1$. Since $(N + 2)/2^N \to 0$ (exponentials beat linear growth), the infinite sum is 2.
>
> (b) Outcome $n$ has probability $1/2^n$ and log utility $\ln 2^{(2^n)} = 2^n\ln 2$. Each term of the expected utility is $\tfrac1{2^n}\cdot 2^n\ln 2 = \ln 2$, and a sum of infinitely many copies of $\ln 2 > 0$ diverges.
>
> (c) $E[\sqrt X] = \sum_n \tfrac1{2^n}2^{n/2} = \sum_n (1/\sqrt2)^n$, a geometric series with ratio $1/\sqrt2 < 1$, equal to $\frac{1/\sqrt2}{1 - 1/\sqrt2} = \frac{1}{\sqrt2 - 1} = \sqrt2 + 1 = 2.41421$. So $CE = (\sqrt2 + 1)^2 = 3 + 2\sqrt2 = 5.8284$ dollars.

> **Solution 10.4**
>
> From Worked example 10.3, $E[A] = 75$ and $\operatorname{Var}(A) = 312.5$, so $E[A^2] = 5937.5$.
>
> Alpha: $E[u] = 75 - 5937.5/400 = 60.15625$. The certainty equivalent solves $c - c^2/400 = 60.15625$, that is $c^2 - 400c + 24062.5 = 0$. The root below the bliss point is $c = 200 - \sqrt{40000 - 24062.5} = 200 - \sqrt{15937.5} = 200 - 126.2438 = 73.7562$. Risk premium: $75 - 73.7562 = 1.2438$.
>
> Beta: $E[u] = 75 - 5937.5/800 = 67.578125$. Solve $c^2 - 800c + 54062.5 = 0$: $c = 400 - \sqrt{160000 - 54062.5} = 400 - \sqrt{105937.5} = 400 - 325.4804 = 74.5196$. Risk premium $0.4804$.
>
> The ratio is $1.2438/0.4804 = 2.59$, not 2. A quadratic investor's aversion to a small risk at consumption $x$ depends on $u''(x)/u'(x)$, which for $u = x - \tfrac12\alpha x^2$ is $\alpha/(1 - \alpha x)$, and that grows as $x$ approaches the bliss point. At $x = 75$ it is $\tfrac{1/200}{1 - 0.375} = 0.008$ for Alpha and $\tfrac{1/400}{1 - 0.1875} = 0.003077$ for Beta, a ratio of 2.6. (A check: $\tfrac12\cdot 0.008\cdot 312.5 = 1.25$ and $\tfrac12\cdot 0.003077\cdot 312.5 = 0.481$ approximate the two premiums well.) This is the quadratic defect noted in Section 10.4: the closer to bliss, the more risk averse.

> **Solution 10.5**
>
> (a) With $\operatorname{Cov}(X, Y) = -\sigma_X\sigma_Y$, the variance is $t^2\sigma_X^2 - 2t(1 - t)\sigma_X\sigma_Y + (1 - t)^2\sigma_Y^2 = \big(t\sigma_X - (1 - t)\sigma_Y\big)^2$. This is zero when $t\sigma_X = (1 - t)\sigma_Y$, that is $t = \sigma_Y/(\sigma_X + \sigma_Y)$, which lies between 0 and 1.
>
> (b) $t = 0.10/(0.30 + 0.10) = 0.25$. Return: $0.25\cdot 12 + 0.75\cdot 6 = 3 + 4.5 = 7.5$ percent, with no risk. Check: $0.25\cdot 0.30 = 0.075 = 0.75\cdot 0.10$.
>
> (c) The portfolio is a second riskless asset. If the bank paid less than 7.5 percent, you could borrow from the bank and buy the portfolio, earning the difference for sure on no money of your own; if the bank paid more, you could sell the portfolio short and deposit the proceeds. Either is an arbitrage, so with free trading the bank rate must be 7.5 percent.

> **Solution 10.6**
>
> (a) $V(t) = 0.09t^2 + 0.01(1 - t)^2$. $V'(t) = 0.18t - 0.02(1 - t) = 0$ gives $0.20t = 0.02$, $t = 0.1$. Then $V = 0.09\cdot 0.01 + 0.01\cdot 0.81 = 0.0009 + 0.0081 = 0.009$, a standard deviation of $9.487$ percent, and the mean is $0.1\cdot 12 + 0.9\cdot 6 = 6.6$ percent. Compared with all in $Y$ (6 percent, 10 percent), both numbers improve.
>
> (b) With correlation, $V(t) = t^2\sigma_X^2 + 2t(1 - t)\rho\sigma_X\sigma_Y + (1 - t)^2\sigma_Y^2$ and $V'(0) = 2\rho\sigma_X\sigma_Y - 2\sigma_Y^2 = 2\sigma_Y(\rho\sigma_X - \sigma_Y)$, which is negative if and only if $\rho < \sigma_Y/\sigma_X$. Here $\sigma_Y/\sigma_X = \tfrac13$. At $\rho = 0.5 > \tfrac13$, $V'(0) = 2\cdot 0.1(0.15 - 0.1) = 0.01 > 0$: any long position in $X$ raises the variance. The variance-minimizing $t$ is $(\sigma_Y^2 - \rho\sigma_X\sigma_Y)/(\sigma_X^2 + \sigma_Y^2 - 2\rho\sigma_X\sigma_Y) = (0.01 - 0.015)/0.07 = -0.0714$, a *short* position in $X$. Diversification of *independent* risks always helps; diversification into a strongly correlated, much riskier asset need not.

> **Solution 10.7**
>
> (a) Aggregate endowment $e = D + F = (300, 400, 500)$. Demands are as in Section 10.5, so $\psi_s = (600 - e_s)/400 = (0.75, 0.5, 0.25)$. State prices $P_s = \gamma_s\psi_s = (0.1875, 0.125, 0.125)$. Bond: $0.4375$, so $1 + r = 1/0.4375 = 16/7 = 2.2857$ and $r = 128.6$ percent.
>
> (b) Alpha: $200 - 100\psi_s = (125, 150, 175) = 50 + \tfrac14(300, 400, 500)$. Beta: $400 - 300\psi_s = (175, 250, 325) = -50 + \tfrac34(300, 400, 500)$. Same shares and bonds as before, as Theorem 10.3 predicts: $\theta_i$ and $b_i$ do not depend on $e$.
>
> (c) Directly: $\pi_D = 0.1875\cdot 100 + 0.125\cdot 100 + 0.125\cdot 300 = 18.75 + 12.5 + 37.5 = 68.75$ and $\pi_F = 37.5 + 37.5 + 25 = 100$.
>
> Covariance formula: $E[e] = 75 + 100 + 250 = 425$. $E[D] = 25 + 25 + 150 = 200$ and $E[De] = 7500 + 10000 + 75000 = 92500$, so $\operatorname{Cov}(D, e) = 92500 - 85000 = 7500$ and $\pi_D = 0.4375\cdot 200 - 7500/400 = 87.5 - 18.75 = 68.75$. $E[F] = 50 + 75 + 100 = 225$ and $E[Fe] = 15000 + 30000 + 50000 = 95000$, so $\operatorname{Cov}(F, e) = 95000 - 95625 = -625$ and $\pi_F = 0.4375\cdot 225 + 625/400 = 98.4375 + 1.5625 = 100$.
>
> F has negative covariance with the market (it pays most in the middle state 2 and only 200 in the boom state 3, while D pays most in the boom), so it hedges and sells *above* its discounted expectation of $98.4375$.

> **Solution 10.8**
>
> (a) Alpha's consumption $(100, 120, 160)$ has mean $25 + 30 + 80 = 135$ and variance $\tfrac14 35^2 + \tfrac14 15^2 + \tfrac12 25^2 = 306.25 + 56.25 + 312.5 = 675$. Beta's $(100, 160, 280)$ has mean $25 + 40 + 140 = 205$ and variance $\tfrac14 105^2 + \tfrac14 45^2 + \tfrac12 75^2 = 2756.25 + 506.25 + 2812.5 = 6075$. The market has $E[e^2] = 126400$ and $\operatorname{Var}(e) = 126400 - 340^2 = 10800$. Indeed $675 = \tfrac1{16}\cdot 10800$ and $6075 = \tfrac9{16}\cdot 10800$, since a bond adds no variance and $\operatorname{Var}(\theta e) = \theta^2\operatorname{Var}(e)$. Beta bears nine times Alpha's variance.
>
> (b) Alpha: $1 - x_s/200 = (0.5, 0.4, 0.2)$. Beta: $1 - x_s/400 = (0.75, 0.6, 0.3)$. Each of Beta's numbers is $\tfrac32$ of Alpha's. Both are proportional to $\psi = (1, 0.8, 0.4)$, as the first-order conditions require. Proportional marginal utilities mean no trade between states can make both better off: if one valued state-1 apples relative to state-3 apples more than the other, they would trade. The risk is shared efficiently, consistent with the welfare theorem of Chapter 3.

> **Solution 10.9**
>
> (a) $\omega_j = (\bar R_j - R_0)/(2\alpha\sigma_j^2)$ with $\alpha = 2$: $\omega_1 = 0.04/(4\cdot 0.01) = 1$, $\omega_2 = 0.06/(4\cdot 0.04) = 0.375$, $\omega_3 = 0.09/(4\cdot 0.09) = 0.25$. Total risky: $1.625$; bank: $2 - 1.625 = 0.375$.
>
> (b) With $\alpha = 4$ every $\omega_j$ halves: $0.5$, $0.1875$, $0.125$, total $0.8125$; bank $1.1875$.
>
> (c) In both cases the ratios are $1 : 0.375 : 0.25 = 8 : 3 : 2$, so the fund is $(\tfrac8{13}, \tfrac3{13}, \tfrac2{13}) = (61.5\%, 23.1\%, 15.4\%)$. Its excess return is $(8\cdot 4 + 3\cdot 6 + 2\cdot 9)/13 = 68/13 = 5.231$ percent; its variance is $(64\cdot 0.01 + 9\cdot 0.04 + 4\cdot 0.09)/169 = 1.36/169$, a standard deviation of $\sqrt{1.36}/13 = 8.971$ percent. Sharpe ratio: $0.05231/0.08971 = 0.5831$.
>
> In general, with independent assets the fund weights are proportional to $\mu_j/\sigma_j^2$, so the fund's excess return is $\sum_j \mu_j^2/\sigma_j^2 = \sum_j S_j^2$ divided by the sum of the weights, and its variance is $\sum_j(\mu_j/\sigma_j^2)^2\sigma_j^2 = \sum_j S_j^2$ divided by the square of that sum. The ratio is $\sqrt{\sum_j S_j^2}$. Here $\sqrt{0.4^2 + 0.3^2 + 0.3^2} = \sqrt{0.34} = 0.5831$.

> **Solution 10.10**
>
> (a) Three independent dice with a third each: variance $\tfrac13$ of one die's, so $\sigma = 0.017078/\sqrt3 = 0.009860$ and $S = 0.005/0.009860 = 0.5071$ ($= 0.29277\sqrt3$).
>
> (b) With 2 dollars on the die per dollar of her own, and 1 dollar owed to the bank at 3 percent, her return per own dollar is $2(1 + k/100) - 1.03$. Mean $2\cdot 1.035 - 1.03 = 1.04$, an excess of $0.01$; standard deviation $2\cdot 0.0170783 = 0.034157$. Sharpe ratio $0.01/0.034157 = 0.2928$, unchanged (Proposition 10.7).
>
> (c) $0.29277\sqrt n \ge 1$ requires $n \ge 11.67$, so 12 dice (Worked example 10.6). Check: $0.29277\sqrt{12} = 1.0142$ and $0.29277\sqrt{11} = 0.9710$.

> **Solution 10.11**
>
> (a) On the capital market line the standard deviation is $t\cdot 20$ percent, so $t = 1.5$: invest 1.5 dollars in the market per dollar, borrowing 0.5 from the bank. Expected return: $4 + 1.5\cdot 6 = 13$ percent.
>
> (b) She maximizes $4\% + t\cdot 6\% - 1.5\,t^2(0.2)^2$, so $0.06 = 2\cdot 1.5\cdot 0.04\,t$ and $t = 0.5$. Expected return $4 + 3 = 7$ percent, standard deviation 10 percent; she keeps half her money in the bank.
>
> (c) Both have Sharpe ratio $(13 - 4)/30 = (7 - 4)/10 = 0.3$, the market's $6/20$. They hold the same fund in different amounts.

> **Solution 10.12**
>
> (a) Dividing by $\pi(Y)$: $1 = E[R_Y]/R_0 - b\operatorname{Cov}(R_Y, M)$, where $R_0 = 1 + r$, so $E[R_Y] - R_0 = R_0 b\operatorname{Cov}(R_Y, M) = R_0 b\pi_M\operatorname{Cov}(R_Y, R_M)$, using $M = \pi_M R_M$. For $Y = M$: $E[R_M] - R_0 = R_0 b\pi_M\operatorname{Var}(R_M)$. If $E[R_M] \ne R_0$, divide the first equation by the second: $\frac{E[R_Y] - R_0}{E[R_M] - R_0} = \frac{\operatorname{Cov}(R_Y, R_M)}{\operatorname{Var}(R_M)} = \beta_Y$.
>
> (b) $\beta_M = \operatorname{Var}(R_M)/\operatorname{Var}(R_M) = 1$. The bond's return is a constant, whose covariance with anything is 0, so $\beta = 0$.
>
> (c) The portfolio return is $R_p = \sum_j w_j R_j$. By linearity of covariance, $\operatorname{Cov}(R_p, R_M) = \sum_j w_j\operatorname{Cov}(R_j, R_M)$; divide by $\operatorname{Var}(R_M)$.

> **Solution 10.13**
>
> Directly: $\pi(H) = \tfrac14\cdot 100 + \tfrac15\cdot 50 + \tfrac15\cdot 0 = 25 + 10 = 35$.
>
> Covariance formula: $E[H] = 25 + 12.5 + 0 = 37.5$; $E[HM] = \tfrac14(100\cdot 200) + \tfrac14(50\cdot 280) = 5000 + 3500 = 8500$; $\operatorname{Cov}(H, M) = 8500 - 37.5\cdot 340 = -4250$. So $\pi(H) = 0.65\cdot 37.5 + 4250/400 = 24.375 + 10.625 = 35$.
>
> Expected return: $37.5/35 = 1.07143$, below $R_0 = 1.53846$. Beta: $\beta_H = \operatorname{Cov}(R_H, R_M)/\operatorname{Var}(R_M) = \frac{-4250/(35\cdot 194)}{10800/194^2} = \frac{-4250\cdot 194}{35\cdot 10800} = -2.18122$. SML: $1.53846 - 2.18122\cdot 0.21412 = 1.53846 - 0.46704 = 1.07142$, matching (up to rounding).
>
> $H$ pays most in the disaster and nothing in the boom. Like insurance, it reduces the risk of anyone who holds the market, so people are willing to pay more than its discounted expectation, and accept an expected return far below the riskless rate.

> **Solution 10.14**
>
> (a) A given manager beats the market ten years running with probability $(1/2)^{10} = 1/1024$. Expected number: $2000/1024 = 1.953$.
>
> (b) $1 - (1 - 1/1024)^{2000} = 1 - 0.14169 = 0.8583$. Ten-year records are *likely* to appear by chance.
>
> (c) $(1/2)^{40} = 9.09\times 10^{-13}$; even among 2000 managers the expected number is $1.8\times 10^{-9}$. A 40-year record like the one the lecture attributes to Buffett is very hard to explain by luck *under these assumptions*. The assumption to question is that each year is an independent fair coin: if the definition of "beating the market" has been chosen after the fact, or if a strategy's success years are correlated (for instance because it bears a risk that happened not to strike), the calculation overstates how surprising the record is.

> **Solution 10.15**
>
> Proposition 10.9: a little of the fund helps if and only if $S_H > \rho S_M$, and $(S^\ast)^2 = (S_M^2 + S_H^2 - 2\rho S_M S_H)/(1 - \rho^2)$.
>
> (a) $\rho S_M = 0 < 0.15$: it helps. $(S^\ast)^2 = 0.09 + 0.0225 = 0.1125$, $S^\ast = 0.3354$. A fund with half the market's Sharpe ratio is valuable because it is uncorrelated.
>
> (b) $\rho S_M = 0.27 < 0.4$: it helps. $(S^\ast)^2 = (0.09 + 0.16 - 0.216)/0.19 = 0.034/0.19 = 0.17895$, $S^\ast = 0.4230$.
>
> (c) $\rho S_M = 0.27 > 0.25$: adding a little *lowers* the Sharpe ratio. The formula still gives $(S^\ast)^2 = (0.09 + 0.0625 - 0.135)/0.19 = 0.0175/0.19 = 0.09211$, $S^\ast = 0.3035 > 0.3$, but the optimal weight on the fund is *negative*: the improvement comes from selling the fund short to hedge part of the market's risk. (In (b), by contrast, $S_M = 0.3 < \rho S_H = 0.36$, so the best mix sells the *market* short and holds the fund; $S^\ast = 0.4230$ is the best over all holdings, not what an investor keeping a long position in the market can reach.) If you cannot short a hedge fund, which is the usual situation, this fund is of no use to you.
>
> (d) Endowment: $S = 8/32 = 0.25$. Market: $4.8/16 = 0.3$. The endowment's raw return is higher, but because it manages the whole portfolio it must be judged by its Sharpe ratio, and by that measure it did worse than simply holding the market leveraged to 32 percent standard deviation, which would have earned $0.3\cdot 32 = 9.6$ percent excess.

> **Solution 10.16**
>
> At a node with dividend $d$ the wage is $2d$. Cobb–Douglas demands: $y = d$, $z_u = \tfrac14\cdot 2d/P_u = d/(2P_u)$, $z_d = d/(2P_d)$.
>
> Up: apples $4d + 2d = 6d$; new young eat $2d$; old eat $4d = d/(2P_u)$, so $P_u = \tfrac18$. Down: apples $d + \tfrac12 d = \tfrac32 d$; new young eat $\tfrac12 d$; old eat $d = d/(2P_d)$, so $P_d = \tfrac12$. Bond: $\tfrac18 + \tfrac12 = \tfrac58$, so $1 + r = \tfrac85$, $r = 60$ percent.
>
> Land at $p\,d$: $p = \tfrac18(2 + 2p) + \tfrac12(\tfrac12 + \tfrac12 p) = \tfrac14 + \tfrac14 p + \tfrac14 + \tfrac14 p$, so $\tfrac12 p = \tfrac12$ and $p = 1$.
>
> Returns per dollar: up $(2 + 2)/1 = 4$, down $(\tfrac12 + \tfrac12)/1 = 1$; expected $2.5$. Equity premium $2.5 - 1.6 = 0.9$.
>
> Checks: the young save $2d - d = d$, exactly the land price $1\cdot d$. Old consumption is $2d + 2d = 4d$ after an up move and $\tfrac12 d + \tfrac12 d = d$ after a down move, matching $d/(2P_u) = 4d$ and $d/(2P_d) = d$.

> **Solution 10.17**
>
> (a) Next period's wage is $4d$ (up) or $d$ (down). One percent of it costs $0.01(\tfrac18\cdot 4d + \tfrac12\cdot d) = 0.01d$. Returns per dollar: $0.04d/0.01d = 4$ and $0.01d/0.01d = 1$, the land's returns.
>
> (b) Let the wage be $w\,d$. Next period's dividend is $d' \in \{2d, \tfrac12 d\}$. The land pays $d' + p\,d' = (1 + p)d'$ and the wage claim pays $w\,d'$. Both payoffs are fixed multiples of $d'$, so their prices are the same multiples of $\sum_s P_s d'_s$, and each return per dollar equals $d'_s/\sum_s P_s d'_s$ in state $s$. The returns are identical.
>
> (c) In the model wages and dividends move together exactly, period by period. The lecture's point is that in reality they are correlated in the long run but wages move much more slowly in the short run, so a retiree paid by average wages is not exposed to a sudden crash (retiring in 2008 rather than 2007), while one who must sell stocks at retirement is.

## 10.14 Summary

The CAPM answers a question that earlier chapters could avoid: what happens to prices when everyone wants to hedge but the economy has risk that nobody can hedge away. Its answer starts from Bernoulli's idea that people maximize expected utility with a concave utility function, so that a sure amount is preferred to a gamble with the same mean. Concavity is the same diminishing marginal utility the course has used all along. Choosing a quadratic utility reduces each investor's concern to two numbers, the mean and the variance of what she consumes.

In general equilibrium with complete Arrow securities and quadratic utilities, two regularities appear. Every investor holds riskless bonds plus a fixed share of the whole market. And every asset's price is its discounted expectation minus a multiple of its covariance with the market. Markowitz's frontier, Tobin's riskless asset and the marginal argument of Lecture 23 explain both without Arrow securities. The practical results are index investing, the Sharpe ratio as the criterion for a whole portfolio, the marginal Sharpe ratio as the criterion for a fund that is one ingredient among many, and an explanation of the equity premium. In the overlapping generations model the same logic prices risky land and shows that claims on future wages are equity in disguise. Tested, the theory looked like a triumph in 1967 and has fitted less well since.

- Risk aversion means $u(E[X]) \ge E[u(X)]$; it holds for concave $u$ (Jensen). The certainty equivalent and risk premium measure it in dollars.
- With $u(x) = x - \tfrac12\alpha x^2$: $E[u(X)] = u(\bar X) - \tfrac12\alpha\operatorname{Var}(X)$.
- Without aggregate risk everyone hedges fully and prices are discounted expectations. With aggregate risk, state prices per unit of probability are highest in the states where the economy is poorest.
- Mutual Fund Theorem: everyone holds the market plus a (positive or negative) amount of the riskless asset; risk aversion only changes the split.
- The Sharpe ratio $(E[R] - R_0)/\sigma$ is unchanged by leverage; the market has the highest one.
- Covariance pricing: $\pi(Y) = E[Y]/(1 + r) - b\operatorname{Cov}(Y, M)$; per dollar, $E[R_Y] - R_0 = \beta_Y(E[R_M] - R_0)$. Variance alone earns no premium.
- Judge an endowment by its Sharpe ratio and a hedge fund by its marginal Sharpe ratio (in the author's formula, a fund helps if and only if $S_H > \rho S_M$).
- Stocks earn more than bonds because they are risk in the covariance sense. That does not make them a free improvement for Social Security, where the legacy debt remains and wage-indexed benefits are already equity-like.

## Sources

Course materials (Yale ECON 251, Financial Theory, Professor John Geanakoplos, Open Yale Courses, [course page](https://oyc.yale.edu/economics/econ-251)):

- Lecture 22, "Risk Aversion and the Capital Asset Pricing Theorem" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-22)): Shakespeare's diversification and risk-and-return, the St. Petersburg paradox, Bernoulli's log utility and its flaw, concavity, quadratic utility as mean–variance, the three-state economy with firms A, B, C and investors Alpha and Beta, Arrow–Debreu state prices, the cases with and without aggregate risk, the CDS remark, the first statement of the Mutual Fund Theorem, and the stock and bond return figures quoted in Section 10.1. Sections 10.1 to 10.5.
- Lecture 23, "The Mutual Fund Theorem and Covariance Pricing Theorems" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-23)): history of Markowitz, Koopmans, Tobin and the Cowles Foundation, diversification of independent risks, the two-dice example, the Markowitz frontier, Tobin's riskless asset, the special-case algebraic proof, the 90/10 example, index funds, Vanguard and Swensen's advice, the Sharpe ratio and the dice Sharpe ratios, the marginal-variance argument, the security market line, and the General Electric versus start-up puzzle. Sections 10.6 to 10.9.
- Lecture 24, "Risk, Return, and Social Security" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-24)): the two CAPM pictures, how to price everything from two prices, tests of the CAPM, Sharpe's 1967 test, later failures and the "wrong market portfolio" defence, judging Swensen by the Sharpe ratio and a hedge fund by the marginal Sharpe ratio, the risky overlapping generations model, the Democratic and Republican arguments, the lecturer's plan with the legacy tax and PAAWS, and the Black–Scholes postscript. Sections 10.9 to 10.12.
- Lecture 1, "Why Finance?" ([transcript](https://oyc.yale.edu/economics/econ-251/lecture-1)): the start-up versus General Electric puzzle and the Yale endowment versus hedge fund puzzle.
- Background from earlier chapters: covariance, correlation and diversification (Chapter 7, from Lectures 14 and 15); the overlapping generations model and Social Security (Chapter 6, from Lectures 11 to 13); equilibrium with quadratic and Cobb–Douglas utilities (Chapter 2).

All worked examples except those taken from the lectures (the St. Petersburg game, the three-state economy, the dice and the Social Security model, whose numbers are the lecturer's) use original numbers. All exercises are original; the corpus used for this textbook contains no problem sets for these lectures. Author-created material that goes beyond the course is marked "Beyond the course" in the text: the general linear-algebra proof of the Mutual Fund Theorem and the general Arrow–Debreu proofs of Theorems 10.3 and 10.4 (the lecture shows the result in its numerical example), the beta form of the security market line, the formula for the marginal Sharpe ratio (Proposition 10.9), the luck calculation in Section 10.10, and the wage-claim calculation in Section 10.12.

Readings assigned on the course pages but not used in writing this chapter: Ross, *Corporate Finance*, pp. 208–228 and chapter 10; Sharpe, *Investments*, pp. 139–171 and 227–250; Bodie, *Finance*, pp. 255–282 and 343–356; Taggart, *Quantitative Analysis for Investment Management*, pp. 189–200 and the pages listed for Lecture 23. Malkiel, *A Random Walk Down Wall Street*, is recommended in Lecture 24 and was not consulted.
