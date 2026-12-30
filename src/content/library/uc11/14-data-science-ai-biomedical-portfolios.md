## 14.1 Why a good drug can fail to be financed

A research group has found a way to treat a rare genetic disease. The science is promising, the patients exist, and the people who would pay for the treatment would be glad to. Yet the project may never be funded. Andrew Lo, the guest lecturer in 18.642 Lecture 18, calls the gap in which such projects die the **valley of death**: the period between academic experiments in universities and medical centres and the first clinical trials in human beings. In that period, he says, it is hard to raise money, and he found that the reason is not a lack of good causes. It is the shape of the investment.

Lo lists three features of drug development that an investor has to accept together:

1. It costs a lot, "hundreds of millions to billions of dollars" for one approved drug.
2. It rarely succeeds: the probability of success is low.
3. It takes 10 to 15 years from beginning to end.

Compare that with writing a phone app, which costs far less, takes far less time and is not expected to fail 95 times in 100. A single drug project is a huge bet with a small chance of winning, and a long wait to find out. Very few people will put their savings into one such bet, however much they care about the patients.

This chapter follows the lecture's answer, which is mathematical. If one bet is unattractive, combine many bets so that their failures do not all happen together. The chapter does five things.

- It states the two quantities investors care about, expected return and risk, and combines them into the **Sharpe ratio** (Section 14.2).
- It builds a one-drug "investment" from the lecture's back-of-the-envelope numbers and computes its return and risk (Section 14.3).
- It proves what pooling many projects does to the Sharpe ratio, first when the projects are independent and then when they are correlated (Sections 14.4 and 14.5).
- It shows the role of data science: estimating the inputs, simulating the fund, and quantifying how wrong the inputs may be (Section 14.6).
- It asks how such a fund should be risk-managed, and what its hidden assumptions are (Section 14.7).

Two warnings about the source. First, the lecture is an *application* lecture given to a mathematics class, mostly in spoken form. Lo gives the key numbers, but not every modelling assumption; where this chapter has to choose a convention to reproduce his numbers, it says so. Second, the lecture's title in the course schedule mentions data science and artificial intelligence, but what the transcript actually contains is financial engineering, with Monte Carlo simulation calibrated to data as the computational tool. Artificial intelligence appears only at the very end, as a place where investors currently put money instead of biomedicine. Sections 14.6 and 14.7 therefore explain the data-science methods that fit the lecture's argument, and clearly mark what goes *beyond the course* as the author's own material.

> **Key idea: the question of the chapter**
>
> Lo's question is not "is this drug good?" but "can the way the drug is financed change the risk-reward trade-off?" His answer: yes, by pooling many projects whose successes and failures are not strongly linked. As he puts it, finance cannot turn a bad drug into a good one, but wrong financing can destroy a good one.

## 14.2 Risk, uncertainty and the Sharpe ratio

### Risk versus uncertainty

Lo separates two kinds of not-knowing. **Risk** is randomness whose probability law we can write down: a normal, gamma or chi-squared distribution with known parameters. **Uncertainty** is what economists call the unknown unknowns: things nobody has done before, with no data, so that we cannot even assign a probability. His claim is that biomedicine is becoming harder to finance because both are increasing as the science gets more sophisticated.

The distinction matters for everything below. A formula such as "variance of a sum" only applies once we have a probability model. In Section 14.6 you will see that an unknown success probability, which is uncertainty, behaves mathematically like *positive correlation between projects*, and so it quietly destroys diversification.

### The Sharpe ratio

Investors want high expected return and low risk. Lo points out that the name for this wish is the **Sharpe ratio**, after the economist William Sharpe, who observed that people care about the expected return above Treasury bills per unit of risk. In symbols, for an investment with return $R$, risk-free return $R_f$ (the Treasury-bill rate), expected value $\mathbb{E}[R]$ and standard deviation $\sigma$,

$$
S = \frac{\mathbb{E}[R] - R_f}{\sigma}.
$$

Here $\mathbb{E}[R] - R_f$ is the expected *excess* return, what you expect to earn for taking risk rather than holding cash, and $\sigma$ is the standard deviation of $R$, the lecture's measure of risk. (Chapter 11 introduced the Sharpe ratio as the slope of the capital allocation line; here we use it as a single scoreboard.) In this chapter we set $R_f = 0$ to follow the lecture's numbers, so $S = \mathbb{E}[R]/\sigma$ and the symbol $\mathbb{E}[R]$ means the expected annual return.

A ratio can be raised in two ways: increase the numerator or decrease the denominator (or both, as a student reminded Lo). Better science and better engineering try to do both. Lo's point is that one set of tools has hardly been used in biomedicine: new financing and business models, which can change the risk-reward trade-off through mathematics.

### The four-asset test, and why a high Sharpe ratio is not a guarantee

Lo opens with a test he gives MBA students. Four investments are shown without names, each turning one dollar into some final amount over an unspecified horizon. The lecture gives the four paths and what they turn out to be:

| Line | One dollar becomes about | Identity (revealed afterwards) |
|---|---|---|
| green | 2 dollars | Treasury bills |
| red | 5 dollars | the US stock market (the S&P 500) |
| blue | 8 dollars | one pharmaceutical company, Pfizer |
| black | between the others, smooth | the Fairfield Sentry fund, the feeder fund of Bernard Madoff's Ponzi scheme, stopped at 2008 |

The black line is the favourite, because it seems to give the best trade-off between risk and reward. The Sharpe ratios the lecture reports are about 0.33 for the S&P 500 and 0.34 for Pfizer, while on paper the Ponzi scheme's was "an order of magnitude higher". Lo states that this is how Madoff attracted investors, who gave him about 50 billion dollars.

What should you learn from this? That a Sharpe ratio is only as honest as the return series it is computed from. A fraud can manufacture a smooth, low-volatility series, and the ratio then looks wonderful. The ratio summarises a *model of the returns*; it does not audit the investment. We return to this in Section 14.7.

The lecture also says that the Sharpe ratio of biomedicine has been declining over several decades. The reason is not that the numerator (reward) is unattractive; it is that the denominator (risk and uncertainty) is growing even faster. So the task is to raise the ratio, and this is where the next sections go.

## 14.3 One drug as a financial instrument

### The real problem: put a price on a long shot

To use any Sharpe ratio we need the return and the risk of the *investment*. For a single anti-cancer drug project Lo uses round numbers, which he describes as back-of-the-envelope:

- The clinical trials cost about 200 million dollars, paid at the start.
- They take about 10 years.
- The historical success rate in oncology is a little under 5% (he quotes 3.4%) and he uses 5% as a round number.
- If the drug succeeds, it earns about 2 billion dollars of revenue in each of years 11 to 20. Year 11 is the first year in which the drug can sell, and year 20 is the end of the patent, after which others may copy the drug and profits fall.

The patent is worth a sentence. A patent gives you the exclusive right, for 20 years, to use the information it records. For a drug that information is essentially a chemical formula. Making the pills is cheap (the lecture says "a few pennies a pill"); the expensive part is the clinical trials needed to obtain regulatory approval. So while the patent lasts, the price can be high, and afterwards, as with aspirin, anyone can make the drug.

### Converting a stream of revenues into one payday

Lo says that 2 billion dollars a year for years 11 to 20 is equivalent to a single payday of 12.3 billion dollars in year 10. The lecture does not say which discount rate does this. We can find it. To move a payment of $c$ dollars received $k$ years after year 10 back to year 10, divide by $(1+r)^k$, where $r$ is the annual discount rate (Chapter 1). The present value at year 10 of ten annual payments of $c$ is therefore

$$
\mathrm{PV}_{10} = c \sum_{k=1}^{10} (1+r)^{-k} = c\,\frac{1 - (1+r)^{-10}}{r}.
$$

The last step is the geometric-series formula: if $q = (1+r)^{-1}$, then $\sum_{k=1}^{10} q^k = q\,\frac{1-q^{10}}{1-q}$, and $q/(1-q) = 1/r$. With $c = 2$ (billion dollars) and $r = 0.10$:

$$
\mathrm{PV}_{10} = 2 \cdot \frac{1 - 1.1^{-10}}{0.1} = 2 \cdot 6.14457 = 12.289 \text{ billion dollars}.
$$

That agrees with the lecture's 12.3 billion, so a 10% discount rate is consistent with what Lo says. This is a reconstruction: the transcript states the equivalence but not the rate. We use the exact value 12.289 in what follows and write it as "12.3 billion" in prose.

> **Worked example 14.1: the one-drug project as a lottery ticket**
>
> Cost: 0.2 billion dollars at time 0. Outcome at year 10: with probability $p = 0.05$ a payday of 12.289 billion dollars; with probability 0.95 nothing.
>
> The **gross return multiple** $X$ is the amount received at year 10 per dollar invested. On success $X = M$ with $M = 12.289/0.2 = 61.446$, and on failure $X = 0$. Its expectation is $\mathbb{E}[X] = pM = 0.05 \times 61.446 = 3.0723$. To get the variance, note that $X^2$ equals $M^2$ with probability $p$ and 0 otherwise, so $\mathbb{E}[X^2] = pM^2$ and $\operatorname{Var}(X) = pM^2 - (pM)^2 = M^2\,p(1-p)$.
>
> The standard deviation is $M\sqrt{p(1-p)} = 61.446 \times \sqrt{0.0475} = 13.392$.
>
> To express these per year we follow two conventions that reproduce the lecture's numbers. The annual expected return is the rate that compounds to $\mathbb{E}[X]$ over $T = 10$ years: $g = 3.0723^{1/10} - 1 = 0.1188$, about 11.9%. The annual risk is the total standard deviation divided by $\sqrt{T}$: $s = 13.392/\sqrt{10} = 4.2349$, that is 423.5%.
>
> The lecture reports "about 12%" expected return and a standard deviation of 423.5%, for a Sharpe ratio close to zero. Our numbers match, and $g/s = 0.1188/4.2349 = 0.0280$.

A standard deviation of more than four hundred percent a year looks absurd, and that is the point: the payoff is 0 or 61 times the stake, so a mean of about 12% hides an enormous spread. The scaling by $\sqrt{T}$ is a convention, justified only if returns in different years are independent and add up (variances of independent terms add); the lecture does not spell this out, and the real drug has a single binary outcome. The convention is nonetheless harmless for our purpose because we only compare Sharpe ratios computed the same way.

The figure below shows the cash flows of the single project. Look for two things: the long flat stretch of ten years with no income at all, and the fact that the whole value sits in one branch that has a 5% chance.

<!-- visual:f14-1 -->

> **Warning: what the 5% hides**
>
> The success probability is itself an estimate. Lo himself quotes both 3.4% (the historical figure he cites for oncology) and 5% (his round number). Because every result in this chapter depends on $p$, the sensitivity of the answers to it is a main topic of Sections 14.6 and 14.7.

## 14.4 Pooling independent projects: the square-root law

### Lo's proposal

What if, instead of one drug, the fund invests in 150 of them at the same time? That needs $150 \times 200 = 30{,}000$ million dollars, or 30 billion dollars. Lo asks us to assume for the moment that the money exists (we come back to where it could come from in Section 14.7), and that the 150 projects are statistically independent and identically distributed (IID). Then, he says, the expected return of the portfolio stays the same, but the risk falls by the square root of the number of projects.

### Derivation

Let $R_1, \dots, R_N$ be the annual returns of $N$ projects, each with mean $\mu$ and variance $\sigma^2$. The fund puts the same amount in each, so its return is the average

$$
R_p = \frac{1}{N}\sum_{i=1}^{N} R_i .
$$

Expectation is linear, so $\mathbb{E}[R_p] = \frac1N \cdot N\mu = \mu$: pooling does not change the expected return. For the variance we need the rule $\operatorname{Var}(aY) = a^2 \operatorname{Var}(Y)$ and the fact, which holds for *independent* random variables, that the variance of a sum is the sum of the variances. Then

$$
\operatorname{Var}(R_p) = \frac{1}{N^2}\sum_{i=1}^{N}\operatorname{Var}(R_i) = \frac{N\sigma^2}{N^2} = \frac{\sigma^2}{N},
\qquad
\sigma_p = \frac{\sigma}{\sqrt{N}} .
$$

Consequently, with $R_f = 0$, the Sharpe ratio of the pool is

$$
S_N = \frac{\mu}{\sigma/\sqrt{N}} = \sqrt{N}\; S_1 .
$$

> **Theorem 14.1 (square-root law of diversification)**
>
> If $R_1, \dots, R_N$ are independent with common mean $\mu$ and common standard deviation $\sigma > 0$, then the equal-weighted portfolio has mean $\mu$, standard deviation $\sigma/\sqrt{N}$ and (with $R_f = 0$, or more generally when the $R_i$ are excess returns) Sharpe ratio $\sqrt{N}$ times the Sharpe ratio of one project. The proof below only uses that the $R_i$ are uncorrelated, which is weaker than independent.

Independence matters in exactly one step: the variance of the sum equals the sum of the variances. For dependent variables the variance of a sum also contains all the covariances, which is the subject of the next section.

> **Worked example 14.2: Lo's 150-project fund**
>
> From Worked example 14.1, $g = 0.11878$ and $s = 4.2349$ per project. With $N = 150$ independent projects, $s_{150} = 4.2349/\sqrt{150} = 4.2349/12.2474 = 0.3458$, which is the 34.6% the lecture quotes. The Sharpe ratio becomes $0.11878/0.34577 = 0.3435$, which is $\sqrt{150} = 12.25$ times the single-project value 0.0280. That is why Lo says the Sharpe ratio is "an order of magnitude higher". Notice that 0.34 is about the same as the stock-market figure of 0.33 from Section 14.2: pooling has turned an uninvestable lottery ticket into something comparable with an index fund.

### What the square-root law cannot do

Pooling helps slowly. Because $S_N = \sqrt{N}\, S_1$, to reach a target Sharpe ratio $S^\ast$ with independent projects you need $N = (S^\ast/S_1)^2$ projects. With $S_1 = 0.0280$ and a target of 1, that is $N = (1/0.0280)^2 \approx 1271$ projects, far beyond any fund. This is an observation of this chapter, not of the lecture, and it shows that in the single-lottery-ticket model *diversification alone* does not produce the Sharpe ratio above 1 that the lecture later reports for rare diseases. Lo's rare-disease numbers rest on a Monte Carlo simulation with industry-specific parameters (discussed in Section 14.6), where each project is cheaper and more likely to succeed than the oncology illustration.

The next figure plots the relationship, for independent and for positively correlated projects, so you can see both the square-root growth and the ceiling that correlation imposes.

<!-- visual:f14-2 -->

Before moving on, here is a numerical sanity check of Theorem 14.1 with $N = 2$: two independent coin-like returns, each equal to $+1$ or $-1$ with probability one half, have mean 0 and variance 1. Their average takes the values $+1$, $0$, $0$, $-1$ with probabilities $1/4, 1/4, 1/4, 1/4$, so it has variance $(1 + 0 + 0 + 1)/4 = 1/2 = \sigma^2/N$, as the theorem says.

## 14.5 Correlation: where the risk reduction actually comes from

### The variance of a sum, in general

Lo asks the class for the formula for the variance of a sum of random variables, and the class answers that it is the sum of the variances plus the covariances. With $\sigma_{ij} = \operatorname{Cov}(R_i, R_j)$,

$$
\operatorname{Var}\!\Big(\sum_{i=1}^N R_i\Big) = \sum_{i=1}^{N}\operatorname{Var}(R_i) + \sum_{i \neq j}\sigma_{ij}.
$$

The second sum has $N(N-1)$ ordered pairs, a lot of terms, and in typical investments almost all of them are positive. Lo's key sentence is that risk reduction comes from the covariances being absent. For rare diseases that is plausible because the diseases are so different from each other that the successes and failures of different programmes are barely correlated; he says he wrote the paper that pointed out one should develop such diseases together in one portfolio.

### The equicorrelated model

To see the effect numerically, assume every project has variance $\sigma^2$ and every pair has correlation $\rho$, so $\sigma_{ij} = \rho\sigma^2$ for $i \ne j$. Then, for the average $R_p = \frac1N\sum R_i$,

$$
\operatorname{Var}(R_p) = \frac{1}{N^2}\Big(N\sigma^2 + N(N-1)\rho\sigma^2\Big) = \sigma^2\Big(\frac{1}{N} + \Big(1 - \frac1N\Big)\rho\Big).
$$

Write $f(N,\rho) = \frac1N + (1-\frac1N)\rho$. The Sharpe ratio of the pool is

$$
S_N = \frac{S_1}{\sqrt{f(N,\rho)}}.
$$

Two limits are the whole story. If $\rho = 0$, then $f = 1/N$ and we recover Theorem 14.1. If $\rho > 0$, then as $N \to \infty$ we have $f \to \rho$, so $\sigma_p \to \sigma\sqrt{\rho}$ and

$$
S_N \;\longrightarrow\; \frac{S_1}{\sqrt{\rho}}.
$$

> **Key idea: the correlation ceiling**
>
> With positive average correlation $\rho$, adding more projects never reduces risk below $\sigma\sqrt{\rho}$. The Sharpe ratio rises with $N$ but is bounded by $S_1/\sqrt{\rho}$. The part of the risk that remains is the common part, and you cannot diversify it away.

Why does $S_N$ increase with $N$? Because $f(N,\rho) = \rho + (1-\rho)/N$ decreases as $N$ grows, whenever $\rho < 1$. (Exercise 13 asks you to prove the bound and the monotonicity in detail.)

> **Worked example 14.3: a small correlation and a big difference**
>
> Use $S_1 = 0.02805$ from the oncology illustration, and a pairwise correlation $\rho = 1/21 = 0.0476$ (Section 14.6 shows where that value can come from). For $N = 150$, $f = 1/150 + (149/150)(1/21) = 0.006667 + 0.047302 = 0.053968$, so $\sigma_p = 4.2349 \times \sqrt{0.053968} = 0.9838$ and $S_{150} = 0.11878/0.9838 = 0.1207$. Compare with 0.3435 for independent projects. A correlation of less than five percent has cut the Sharpe ratio to roughly a third. The ceiling is $S_1/\sqrt{\rho} = 0.02805 \times \sqrt{21} = 0.1285$, so even a thousand projects would barely do better.

Why does a small correlation hurt so much? Because there are so many pairs: with 150 projects there are $150 \times 149 = 22{,}350$ ordered pairs against only 150 variance terms, so the covariance terms outweigh the variance terms as soon as $149\rho > 1$, that is $\rho > 0.0067$; at $\rho = 1/21$ they are about $149/21 \approx 7.1$ times as large. (The correlation of the success indicators equals that of the returns, because returns are the indicators multiplied by a constant.)

The interactive below lets you vary the number of projects, the pairwise correlation and the project's economics. Start at the defaults, which reproduce Worked examples 14.2 and 14.5 (150 projects, correlation 0). Raise the correlation slowly and watch two readouts: the Sharpe ratio, which falls towards its ceiling, and the probability that the fund does not return its capital, which rises sharply even for correlations of a few percent.

<!-- visual:i14-1 -->

### Where independence is plausible, and where it is not

An audience member asked Lo whether the technologies in his fusion portfolio, discussed next, would not be highly correlated. Lo's answer was nuanced: complete fusion reactors from different companies will be correlated, though not perfectly if they use different methods (magnetic versus inertial confinement). More importantly, the components that make up a reactor, such as plasma heating systems, advanced vacuum systems and magnetic confinement technologies, have "nothing to do with each other" technically, and some of them have value in other industries (a vacuum system also helps in drug development). In his words, that is where the diversification comes from.

The lesson is general: independence is not a property of an asset class, it is a claim about *how* the projects' successes depend on common causes (same biology, same regulator, same funding market, same discount rate). We test it with data in the next section.

## 14.6 The role of data science: simulate, calibrate, and measure what you do not know

### What the lecture says

The lecture's computational content is short and concrete. After showing that rare-disease programmes are weakly correlated, Lo says he published a paper with a **Monte Carlo simulation** using relevant industry numbers, which gave a rate of return of around 22% per year and a Sharpe ratio greater than 1. Then a former student, by then a biotechnology venture capitalist, asked him to rerun the simulations with *his own* parameters, taken from hard data on his own investments instead of industry averages. The results looked better. A few tweaks later, over about six months, they ran 35 versions of the model. The student founded a company that was named BridgeBio Pharma.

The lecture also says that with weakly correlated rare-disease projects you need only about 400 to 500 million dollars and 10 to 20 projects rather than 30 billion and 150. In the lecture's account, the company actually raised roughly that amount (a first round of about 40 million dollars, then 135 million, then 300 million) and had about 15 projects "just like the simulations", before an initial public offering raised a further 750 million. These are the lecturer's statements about a company he invested in and was personally involved with; we report them as the lecture's account, not as independent evidence that the method works. One success story is not a test of a method.

### What Monte Carlo does

A **Monte Carlo simulation** replaces a probability calculation by repeated random sampling. For this fund the procedure, in pseudo-code, is:

```
repeat n times:
    draw the model parameters (optional: p from a prior)
    for each project i = 1..N:
        draw success_i ~ Bernoulli(p)
    fund_value = (number of successes) * payday
    record fund_value / total_cost
estimate the mean, standard deviation, Sharpe ratio and P(loss) from the n records
```

Two facts about the method follow from earlier material. First, the sample average of $n$ independent draws has standard error $\sigma/\sqrt{n}$, which is the square-root law of Theorem 14.1 applied to the simulation itself; the accuracy of a Monte Carlo estimate improves only like $1/\sqrt{n}$. Second, a simulation is only as good as the model inside it. Rerunning with a practitioner's parameters does not make the model more true, but it shows how sensitive the conclusion is to its inputs, which is exactly what 35 versions can teach.

### Beyond the course: turning the success probability into a probability distribution

Everything so far treated $p = 0.05$ as a known number. The lecture's own vocabulary suggests that this is the "uncertainty" part: Lo says historical oncology success is 3.4%, while he uses 5%. A data scientist would not choose one number; they would describe what the data say about $p$ and how unsure they are. The standard tool is the beta distribution.

**The beta distribution.** A random variable $p$ on $[0,1]$ has the $\mathrm{Beta}(a,b)$ distribution if its density is proportional to $p^{a-1}(1-p)^{b-1}$. Its mean is $\mu = a/(a+b)$ and its variance is $\mu(1-\mu)/(a+b+1)$. Think of $a$ as pseudo-successes and $b$ as pseudo-failures.

**Updating on data.** Suppose the prior is $\mathrm{Beta}(a,b)$ and we observe $s$ successes and $f$ failures among comparable past projects. Multiplying the prior density by the likelihood $p^s(1-p)^f$ gives a density proportional to $p^{a+s-1}(1-p)^{b+f-1}$, so the posterior is $\mathrm{Beta}(a+s,\,b+f)$.

> **Worked example 14.4: learning the success rate**
>
> Prior $\mathrm{Beta}(1,19)$: mean $1/20 = 0.05$, the lecture's round number, but worth only 20 pseudo-observations. Suppose that among 30 comparable programmes there were 2 successes and 28 failures. This data is invented for illustration. The posterior is $\mathrm{Beta}(3,47)$ with mean $3/50 = 0.06$. A 90% credible interval for $p$ is roughly 0.017 to 0.123, while the prior's interval is 0.003 to 0.146. The data have moved the mean and narrowed the interval only slightly: with two successes, nobody can know $p$ well. That honesty is the point.

### Beyond the course: unknown $p$ means correlated projects

Suppose now that all $N$ projects share the *same* unknown $p \sim \mathrm{Beta}(a,b)$, and that given $p$ the outcomes $X_1, \dots, X_N \in \{0,1\}$ are independent Bernoulli($p$). Unconditionally the $X_i$ are *not* independent: if the first ten projects all fail, you learn that $p$ is probably low. Quantitatively, with $\mu = a/(a+b)$,

$$
\operatorname{Cov}(X_i, X_j) = \mathbb{E}[X_iX_j] - \mathbb{E}[X_i]\mathbb{E}[X_j] = \mathbb{E}[p^2] - \mu^2 = \operatorname{Var}(p), \qquad i \ne j,
$$

because given $p$ the two outcomes are independent, so $\mathbb{E}[X_iX_j \mid p] = p^2$. Each $X_i$ is Bernoulli($\mu$) overall, so $\operatorname{Var}(X_i) = \mu(1-\mu)$. Using $\operatorname{Var}(p) = \mu(1-\mu)/(a+b+1)$, the correlation between any two projects' outcomes is

$$
\rho = \frac{\operatorname{Var}(p)}{\mu(1-\mu)} = \frac{1}{a+b+1}.
$$

For $\mathrm{Beta}(1,19)$, $\rho = 1/21$, the value used in Worked example 14.3. So an honest statement of ignorance about $p$, worth just 20 pseudo-observations, is mathematically the same as a pairwise correlation of about 4.8%, and Section 14.5 showed what that does to the Sharpe ratio. This is the precise sense in which *uncertainty* defeats diversification, and it is why Lo flags the independence assumption: "I'll come back to that assumption later."

### The number of successes: independent versus unknown $p$

Let $K = X_1 + \dots + X_N$ be the number of successes among $N = 150$. If $p = 0.05$ is known, $K$ is binomial with mean $150 \times 0.05 = 7.5$ and standard deviation $\sqrt{150 \times 0.05 \times 0.95} = 2.669$. If instead $p \sim \mathrm{Beta}(1,19)$, $K$ has the beta-binomial distribution. It has the same mean 7.5, but its standard deviation is 7.595, almost three times larger. The probability that *no* project succeeds, $\mathbb{P}(K=0)$, is $0.95^{150} = 0.00046$ in the binomial model. In the beta-binomial case with $a = 1$ it equals

$$
\mathbb{P}(K = 0) = \int_0^1 (1-p)^{150}\,19\,(1-p)^{18}\,dp = \frac{19}{19 + 150} = 0.1124,
$$

about 250 times larger. The next figure compares the two distributions of $K$.

<!-- visual:f14-3 -->

The two bar charts have the same centre and are very different in the tails: the unknown-$p$ distribution is wide and has a heavy left tail, which is where the fund loses money.

### What "AI" can and cannot add

The word "artificial intelligence" appears in the transcript only in the closing remarks: Lo warns that since COVID-19 became less alarming, people would rather put money into AI companies than into vaccines, and the valley of death returned. Nothing in the lecture describes a machine-learning model for portfolio construction, so this chapter does not claim that it does. Beyond the course, the roles that data-driven models can play fit the structure above:

- **Inputs.** Models trained on past trial data can estimate the success probability of a candidate programme. The statistically honest output is a *distribution* for $p$ (as in Worked example 14.4), not a single number, and the sample is typically small, so the posterior stays wide.
- **Dependence.** Estimating how programmes co-move (shared biology, shared regulatory risk) from a few dozen programmes is hard; shrinkage and sensitivity analysis matter more than sophistication.
- **Simulation.** Monte Carlo explores combinations (how many projects, which mix of stages) quickly, but each version of the model multiplies the chance of finding something that looks good by accident (Exercise 14).
- **Monitoring.** Updating $p$ as each result arrives, as the beta-binomial update does, is the simplest form of an adaptive portfolio.

None of these removes the "unknown unknowns" that Lo describes: a model cannot assign a probability to something absent from its data.

## 14.7 Risk management of a biomedical portfolio

### The hazards, in order of the lecture

Lo's chain of reasoning makes several hazards visible. They are collected here, with the mathematics that each one needs.

**Concentration.** A single project is a lottery ticket (Worked example 14.1). The cure is the pooling of Section 14.4, whose benefit is limited by correlation (Section 14.5).

**Shared-cause risk.** Even if projects look independent, they share regulators, funding markets and, as Section 14.6 showed, uncertainty about base rates. Positive average correlation $\rho$ bounds the achievable Sharpe ratio by $S_1/\sqrt{\rho}$. Stress tests should therefore ask "what if the success probability is lower for every project at once?", not only "what if one project fails?".

**Illiquidity and horizon.** The investment pays nothing for ten years and cannot be marked to market in the meantime. A Sharpe ratio built from a smooth interim valuation can mislead, as the Madoff example shows. Judge the fund by its distribution of final outcomes, not by its interim volatility.

**Fraud and model risk.** A high Sharpe ratio is a statement about numbers someone reported. It needs independent verification, and low volatility is not the same as low risk. Chapter 11 made the related remark that volatility is not risk.

**Funding risk.** The valley of death is a risk of its own, the risk that the next round of funding is unavailable. The lecture's COVID example shows both sides: the government, philanthropy and prior investment removed the valley and cut the time from sequencing the virus to the first human injection to 63 days, against the 3 to 5 years the lecture says a vaccine usually takes. Once the emergency passed, the valley returned.

### The probability of losing money

For the fund of Section 14.4, each success pays $V = 12.289$ billion dollars (the year-10 value) and the fund costs $30$ billion. The fund returns at least its cost if $K \cdot 12.289 \ge 30$, that is $K \ge 2.44$, so it needs $K \ge 3$ successes. (This yardstick compares a year-10 amount with a cost paid at year 0, so it ignores the time value of money. At the 10% rate used in Section 14.3 each success is worth $12.289/1.1^{10} = 4.738$ billion dollars today, and a present-value break-even would need $K \ge 30/4.738 = 6.33$, that is $K \ge 7$ successes. We use "returns its capital" in nominal terms as a simple yardstick, and the loss probabilities below are therefore optimistic.)

> **Worked example 14.5: how often does the 150-project fund lose capital?**
>
> Independent, known $p = 0.05$: $K \sim \mathrm{Bin}(150, 0.05)$. The probability of 0, 1 or 2 successes is $0.00046 + 0.00360 + 0.01410 = 0.01815$. The fund loses capital about 1.8% of the time.
>
> Unknown $p \sim \mathrm{Beta}(1,19)$: $K$ is beta-binomial and $\mathbb{P}(K \le 2) = 0.1124 + 0.1004 + 0.0896 = 0.3024$. The fund loses capital about 30% of the time.
>
> Both models agree on the *average* number of successes, 7.5. The only difference is that the second admits we do not know $p$. The risk number differs by a factor of more than 16.

This is the practical meaning of Lo's remark that mathematics will tell you whether the fund is feasible. If the second figure is the honest one, the 150-project fund is much riskier than the 1.8% suggests. It also explains why correlated risk is handled in practice with structure (staged commitments, diversification across *stages* and *mechanisms*) and with sizing, topics that go beyond the lecture and beyond the model of this chapter.

### Beyond the course: checking the computation by simulation

You can check the table above without trusting the formulas: draw $p$ from the prior, draw $K$ given $p$, and count how often $K \le 2$. With $n$ simulated funds the estimate has standard error $\sqrt{q(1-q)/n}$ for true probability $q$; to get within 10% of $q = 0.0182$ you need over five thousand simulated funds (Exercise 15). This is the Monte Carlo accuracy law of Section 14.6 in action.

### Where the money could come from

Lo's argument that 30 billion dollars is reachable uses a retail-investor calculation: with 130 million households, if 3% of them put in a one-time 1,500 dollars, the total is "more than 30 billion". Check the arithmetic yourself. Three percent of 130 million households is 3.9 million households, and $3.9 \times 10^6 \times 1500 = 5.85 \times 10^9$, which is 5.85 billion dollars, not 30. To reach 30 billion with 3% participation each household would have to give about 7,692 dollars; with 1,500 dollars each, about 15.4% of households would have to take part. Either the transcript contains a slip or the lecture used a different participation figure; the transcript does not tell us, so we only report that the stated inputs do not give the stated total (Exercise 10). It does not change the main point, that raising capital is a question about how appealing the portfolio is, but it is a good example of why every number deserves a second look.

### Beyond biomedicine

Lo applies the same method to fusion energy. He breaks "a power plant that puts electricity on the grid" into component technologies (a sustained high-temperature plasma, advanced vacuum systems, magnetic confinement and more), each of which is a long shot but each of which has value on its own, and proposes a diversified portfolio of about 150 of them, financed by a "mega fund". The same four steps apply: price each component, estimate correlations (Section 14.5), pool, and then ask what the fund-level distribution looks like. The same warnings apply too: the success probabilities of the components are even less well known than those of oncology drugs, so the uncertainty-induced correlation of Section 14.6 is probably larger.

### Limitations, collected

- All numbers in Sections 14.3 to 14.5 come from one back-of-the-envelope oncology illustration. The lecture's rare-disease results (about 22% a year, Sharpe ratio above 1) come from a simulation whose parameters the transcript does not give, so they cannot be reproduced here.
- The annualisation conventions (geometric mean for $g$, division by $\sqrt{T}$ for $s$) are a reconstruction that matches the quoted figures.
- Equal weights, a common success probability, a single binary outcome per project and a 10% discount rate are all simplifications. In real portfolios the projects have stages, costs differ, and funding can be withdrawn.
- The beta-binomial calculations of Section 14.6 and the loss probabilities of this section are the author's illustration, with invented data; they are not estimates of any real fund.

## 14.8 Exercises

Unless stated otherwise, use the model of Sections 14.3 to 14.6: cost 0.2 billion dollars, a 10-year trial, success probability $p = 0.05$ and a year-10 value of 12.289 billion dollars on success; annual quantities are $g = \mathbb{E}[X]^{1/T} - 1$ and $s = \sqrt{\operatorname{Var}(X)}/\sqrt{T}$, and the risk-free rate is 0.

1. **(Concept)** Classify each as *risk* or *uncertainty* in Lo's sense and explain: (a) the number of heads in 10 tosses of a fair coin; (b) whether a first-ever gene therapy for a newly discovered disease will work; (c) the success rate of oncology programmes, estimated from 30 years of trial records.
2. **(Computation)** Asset A has expected return 9% and standard deviation 18%; asset B has expected return 7% and standard deviation 4%; the risk-free rate is 3%. Compute both Sharpe ratios. Which would you prefer, and what would you want to check before investing in B? If B could be levered (borrowed against at 3%) to a standard deviation of 18%, what expected return would it offer?
3. **(Computation)** A different drug project costs 0.3 billion dollars, takes $T = 8$ years, succeeds with probability $p = 0.08$, and then earns 1.2 billion dollars a year for ten years (years 9 to 18). Use a discount rate of 8%. Find the year-8 present value of the revenues, the multiple $M$, $\mathbb{E}[X]$, the standard deviation of $X$, $g$, $s$ and the single-project Sharpe ratio. What is the Sharpe ratio of 100 independent copies?
4. **(Proof)** (a) For independent random variables $Y_1, Y_2$ show $\operatorname{Var}(Y_1+Y_2) = \operatorname{Var}(Y_1)+\operatorname{Var}(Y_2)$ and extend to $N$ variables. (b) Hence prove Theorem 14.1. (c) If weights $w_1,\dots,w_N$ are non-negative and sum to 1, show that the variance of $\sum w_iR_i$ for independent, identically distributed $R_i$ is $\sigma^2\sum w_i^2$, and that equal weights minimise it.
5. **(Computation)** For $N = 20$ projects with $\sigma = 1$ and pairwise correlation $\rho = 0.1$, compute the variance and standard deviation of the average return. Compare with $\rho = 0$ and with the $N \to \infty$ limit.
6. **(Proof)** Let $p \sim \mathrm{Beta}(a,b)$ and, given $p$, let $X_1, X_2$ be independent Bernoulli($p$). Prove that the correlation of $X_1$ and $X_2$ is $1/(a+b+1)$. Evaluate for $\mathrm{Beta}(2,38)$ and say what happens to the correlation as the prior becomes more informative.
7. **(Computation)** With $S_1 = 0.02805$ and $\rho = 0.1$, find the ceiling on $S_N$ and the smallest $N$ for which $S_N$ reaches 90% of the ceiling. Explain in a sentence why further projects are of little use.
8. **(Computation)** Prior $\mathrm{Beta}(2,38)$ for the success probability. Among 25 comparable programmes, 1 succeeded (invented data). Give the posterior, its mean and its standard deviation, and compare with the prior mean.
9. **(Application)** How many independent projects, each with success probability $p$, give at least a 90% chance of at least one success, for $p = 0.15$ and for $p = 0.05$? Why does this not tell you whether the portfolio is profitable?
10. **(Computation)** Lo suggests that 130 million households each investing a one-time 1,500 dollars could fund a 30 billion dollar fund if 3% take part. Compute the total raised. What participation rate, or what investment per household, would reach 30 billion?
11. **(Application)** A fund holds $N = 20$ projects, each costing 1 unit and paying 8 units on success; $p = 0.15$. (a) How many successes are needed to recover the 20 units? (b) Find the probability of failing to recover capital if $p$ is known. (c) Repeat when $p \sim \mathrm{Beta}(2.85, 16.15)$, which has the same mean 0.15; give the standard deviation of the number of successes in both cases.
12. **(Concept)** True or false, with a reason: (a) pooling independent projects raises the expected return of the fund; (b) with $\rho > 0$, enough projects drive the risk of the fund to zero; (c) a high Sharpe ratio shows an investment is safe; (d) not knowing $p$ makes the projects' outcomes positively correlated.
13. **(Proof)** For $0 \le \rho < 1$ and $N \ge 1$ define $f(N,\rho) = \rho + (1-\rho)/N$ and $S_N = S_1/\sqrt{f(N,\rho)}$. Prove that $S_N$ is increasing in $N$ and that $S_N \le S_1/\sqrt{\rho}$ for $\rho > 0$, with the bound approached as $N \to \infty$.
14. **(Concept and computation)** A team runs 35 versions of a simulation model and reports the best. If each version independently has a 5% chance of looking "significant" purely by chance, what is the probability that at least one does? What is the expected number? What per-version threshold keeps the chance of any false positive at most 5%? Why is "independent" optimistic for versions of one model?
15. **(Computation)** To estimate the probability $q = \mathbb{P}(K \le 2) = 0.018154$ of Worked example 14.5 by simulation, how many independent simulated funds are needed so that the standard error is at most 10% of $q$? What is the standard error with 10,000 funds?
16. **(Application)** Suppose the patent effectively protects revenue only for years 11 to 15 (five years instead of ten). Recompute $M$, $g$, $s$ and the single-project Sharpe ratio. What success probability would restore the original $g = 0.11878$?

### Solutions

> **Solution 14.1**
>
> (a) Risk: the probability law is known (binomial with $n = 10$, $p = 1/2$). (b) Uncertainty: nobody has done it before, so there are no data from which to assign a probability. (c) Mostly risk, but with estimation error: there are data and a probability law can be proposed, yet the estimate itself is imprecise (Lo quotes 3.4% and uses 5%). Section 14.6 treats this by giving the success probability a distribution, which is the way risk and uncertainty meet.

> **Solution 14.2**
>
> $S_A = (0.09 - 0.03)/0.18 = 1/3$ and $S_B = (0.07 - 0.03)/0.04 = 1$. B has three times the Sharpe ratio. Before investing, check where B's low volatility comes from: a smooth reported series is exactly what a fraud can produce (the lecture's Madoff example, where the paper Sharpe ratio was an order of magnitude above the S&P 500's). Ask for independent verification of the returns and what the strategy does in bad markets.
>
> Levering B to a standard deviation of 18% means a position of $18/4 = 4.5$ times capital. The excess return scales the same way: $4.5 \times 4\% = 18\%$, so the expected return is $3\% + 18\% = 21\%$, against 9% for A at the same risk. The Sharpe ratio, 1, is unchanged by leverage.

> **Solution 14.3**
>
> Annuity factor for 10 years at 8%: $(1 - 1.08^{-10})/0.08 = 6.71008$. The year-8 value is $1.2 \times 6.71008 = 8.0521$ billion dollars. Then $M = 8.0521/0.3 = 26.840$, $\mathbb{E}[X] = 0.08 \times 26.840 = 2.1472$, and the standard deviation is $M\sqrt{p(1-p)} = 26.840\sqrt{0.0736} = 7.2816$.
>
> $g = 2.1472^{1/8} - 1 = 0.10023$ and $s = 7.2816/\sqrt{8} = 2.5744$. Single-project Sharpe ratio $= 0.10023/2.5744 = 0.03893$. For 100 independent copies the Sharpe ratio is $\sqrt{100} \times 0.03893 = 0.3893$.

> **Solution 14.4**
>
> (a) $\operatorname{Var}(Y_1+Y_2) = \operatorname{Var}(Y_1)+\operatorname{Var}(Y_2)+2\operatorname{Cov}(Y_1,Y_2)$, by expanding $\mathbb{E}[(Y_1+Y_2-\mu_1-\mu_2)^2]$. For independent variables $\mathbb{E}[(Y_1-\mu_1)(Y_2-\mu_2)] = \mathbb{E}[Y_1-\mu_1]\,\mathbb{E}[Y_2-\mu_2] = 0$, so the covariance is zero. For $N$ variables apply this to $Y_1+\dots+Y_{N-1}$ and $Y_N$ (they are independent) and use induction.
>
> (b) With $R_p = \frac1N\sum R_i$ we have $\operatorname{Var}(R_p) = \frac{1}{N^2}\cdot N\sigma^2 = \sigma^2/N$, the mean is $\mu$, and so the Sharpe ratio is $\mu/(\sigma/\sqrt{N}) = \sqrt{N}\,\mu/\sigma$.
>
> (c) $\operatorname{Var}(\sum w_iR_i) = \sum w_i^2\sigma^2$. By the Cauchy-Schwarz inequality, $1 = (\sum w_i \cdot 1)^2 \le (\sum w_i^2)(\sum 1^2) = N\sum w_i^2$, so $\sum w_i^2 \ge 1/N$, with equality exactly when all $w_i$ are equal. Check with $N = 2$, $w = (0.7, 0.3)$: $0.49 + 0.09 = 0.58 > 0.5$.

> **Solution 14.5**
>
> $f(20, 0.1) = 1/20 + (19/20)(0.1) = 0.05 + 0.095 = 0.145$. The variance is 0.145 and the standard deviation is $\sqrt{0.145} = 0.3808$. For $\rho = 0$: variance $0.05$, standard deviation $0.2236$. For $N \to \infty$: variance $\rho = 0.1$, standard deviation $0.3162$. Most of the risk of the 20-project average (0.145 of the total) is the common part, $0.095$ of it coming from correlation and only $0.05$ from the individual variances.

> **Solution 14.6**
>
> Given $p$, independence gives $\mathbb{E}[X_1X_2 \mid p] = p^2$, so $\mathbb{E}[X_1X_2] = \mathbb{E}[p^2]$. Each $X_i$ has $\mathbb{E}[X_i] = \mathbb{E}[p] = \mu = a/(a+b)$, so $\operatorname{Cov}(X_1,X_2) = \mathbb{E}[p^2]-\mu^2 = \operatorname{Var}(p) = \mu(1-\mu)/(a+b+1)$. Each $X_i$ is Bernoulli($\mu$) overall (since $\mathbb{P}(X_i = 1) = \mathbb{E}[p] = \mu$), so $\operatorname{Var}(X_i) = \mu(1-\mu)$. Dividing, the correlation is $1/(a+b+1)$.
>
> For $\mathrm{Beta}(2,38)$: $1/41 = 0.0244$. A more informative prior (larger $a+b$) gives a smaller correlation: if $p$ is almost known, the outcomes are almost independent. As $a+b \to \infty$ the correlation goes to 0.

> **Solution 14.7**
>
> The ceiling is $S_1/\sqrt{\rho} = 0.02805/\sqrt{0.1} = 0.08870$. We need $S_N = 0.9 \times$ ceiling, that is $f(N,\rho) = \rho/0.81$. With $f = \rho + (1-\rho)/N$ this gives $(1-\rho)/N = \rho(1/0.81 - 1) = 0.1 \times 0.234568 = 0.0234568$, so $N = 0.9/0.0234568 = 38.37$. The smallest integer is $N = 39$. Check: $f(39, 0.1) = 0.1 + 0.9/39 = 0.123077$ and $S_{39} = 0.02805/\sqrt{0.123077} = 0.07995$, which is 90.1% of 0.08870. Beyond about 40 projects the common risk dominates and each extra project adds very little.

> **Solution 14.8**
>
> Posterior: $\mathrm{Beta}(2+1,\ 38+24) = \mathrm{Beta}(3,62)$. Its mean is $3/65 = 0.04615$, against the prior mean $2/40 = 0.05$. Its variance is $\mu(1-\mu)/(a+b+1) = 0.046154 \times 0.953846/66 = 0.000667$, so the standard deviation is 0.0258. The single success in 25 trials was slightly below the prior expectation of 1.25, so the mean drops a little; the large standard deviation relative to the mean shows how little 25 observations settle.

> **Solution 14.9**
>
> The chance of at least one success among $n$ independent projects is $1 - (1-p)^n \ge 0.9$, i.e. $n \ge \ln 0.1/\ln(1-p)$. For $p = 0.15$: $n \ge 14.17$, so $n = 15$; check $1 - 0.85^{15} = 0.9126$. For $p = 0.05$: $n \ge 44.89$, so $n = 45$; check $1 - 0.95^{45} = 0.9006$ (and $n = 44$ gives only 0.8953). One success is not profit: the fund also has to cover the cost of all $n$ projects, which is why Section 14.7 asks for the number of successes needed to return capital, here about 3 of 150.

> **Solution 14.10**
>
> $3\% \times 130\text{ million} = 3.9$ million households. Raised: $3.9 \times 10^6 \times 1500 = 5.85 \times 10^9$, i.e. 5.85 billion dollars. To reach $30 \times 10^9$ with 3.9 million households each would need to give $30 \times 10^9 / 3.9 \times 10^6 = 7{,}692$ dollars. With 1,500 dollars each one needs $30 \times 10^9/1500 = 20$ million households, which is $20/130 = 15.4\%$ of them. The transcript's "more than 30 billion" does not follow from the stated inputs.

> **Solution 14.11**
>
> (a) Need $8K \ge 20$, so $K \ge 2.5$, hence $K \ge 3$. (b) With $p = 0.15$ known, $K \sim \mathrm{Bin}(20, 0.15)$ and $\mathbb{P}(K \le 2) = 0.0388 + 0.1368 + 0.2293 = 0.4049$. (The three terms are the probabilities of 0, 1, 2 successes.) The mean of $K$ is $3$. (c) With $p \sim \mathrm{Beta}(2.85, 16.15)$, $a + b = 19$, so the correlation is $1/20 = 0.05$, the mean is still 3 and $\mathbb{P}(K \le 2) = 0.4772$ for the beta-binomial. The standard deviations are $\sqrt{20 \times 0.15 \times 0.85} = 1.597$ in case (b) and 2.230 in case (c). The expected multiple $0.15 \times 8 = 1.2$ is the same in both, but not knowing $p$ makes the loss more likely and the spread larger.

> **Solution 14.12**
>
> (a) False. The expected return of an equal-weighted average is the average of the expected returns; only the risk falls (Section 14.4). (b) False. The risk tends to $\sigma\sqrt{\rho}$, not to zero. (c) False. The Sharpe ratio is computed from reported numbers, and smooth fabricated returns can give a very high one (Madoff); it also ignores skewness and the possibility of total loss. (d) True, in the exchangeable model of Section 14.6: a shared unknown $p$ gives pairwise correlation $1/(a+b+1) > 0$.

> **Solution 14.13**
>
> Since $\rho$ is constant, $f(N,\rho) = \rho + (1-\rho)/N$. For $0 \le \rho < 1$, $1-\rho > 0$ and $1/N$ strictly decreases with $N$, so $f$ strictly decreases and $S_N = S_1/\sqrt{f}$ strictly increases. For $\rho > 0$, $f(N,\rho) > \rho$ for all finite $N$ because $(1-\rho)/N > 0$, so $\sqrt{f} > \sqrt{\rho}$ and $S_N < S_1/\sqrt{\rho}$. As $N \to \infty$, $(1-\rho)/N \to 0$ so $f \to \rho$ and $S_N \to S_1/\sqrt{\rho}$. Numerical check with $S_1 = 0.02805$, $\rho = 0.1$: $S_1 = 0.02805$, $S_{10} = 0.0643$, $S_{150} = 0.0862$, ceiling $0.0887$.

> **Solution 14.14**
>
> The chance that none of 35 versions looks significant is $0.95^{35} = 0.1661$, so at least one does with probability $1 - 0.1661 = 0.8339$, about 83%. The expected number is $35 \times 0.05 = 1.75$. To keep the family-wise chance at most 5% the simple Bonferroni rule uses a per-version threshold of $0.05/35 = 0.00143$ (this bounds the probability by the union bound, whether or not the versions are independent). Versions of one model reuse the same data and nearly the same assumptions, so their outcomes are strongly dependent: the true chance is usually lower than 83% (positively dependent versions tend to succeed or fail together) but the selection effect is real, and the right remedy is to fix the evaluation method before looking at results.

> **Solution 14.15**
>
> The standard error of the estimated proportion is $\sqrt{q(1-q)/n}$. We want $\sqrt{q(1-q)/n} \le 0.1q$, i.e. $n \ge q(1-q)/(0.01q^2) = (1-q)/(0.01q) = 0.981846/(0.00018154) = 5408.4$, so $n = 5409$. With $n = 10{,}000$: $\sqrt{0.018154 \times 0.981846/10000} = 0.001335$, about 7.4% of $q$. Accuracy improves only as $1/\sqrt{n}$, so halving the error costs four times the runs.

> **Solution 14.16**
>
> $\mathrm{PV}_{10} = 2 \times (1 - 1.1^{-5})/0.1 = 2 \times 3.79079 = 7.5816$. Then $M = 7.5816/0.2 = 37.908$, $\mathbb{E}[X] = 0.05 \times 37.908 = 1.8954$, standard deviation $37.908\sqrt{0.0475} = 8.2618$. $g = 1.8954^{0.1} - 1 = 0.06603$ and $s = 8.2618/\sqrt{10} = 2.6126$, so the single-project Sharpe ratio is $0.06603/2.6126 = 0.02527$, down from 0.02805. To restore $\mathbb{E}[X] = 3.0723$ we need $p \times 37.908 = 3.0723$, so $p = 0.08105$: the shorter protection must be compensated by a success probability about 62% higher.

## 14.9 Summary

Biomedical development is hard to finance because a single project is expensive, slow and very likely to fail: in Lo's oncology illustration, 0.2 billion dollars buys a 5% chance of a payday worth 12.3 billion dollars ten years later, a mean of about 12% a year with an annual standard deviation above 400%, and a Sharpe ratio near zero. Pooling many projects with independent outcomes lowers the standard deviation by $\sqrt{N}$ and raises the Sharpe ratio by the same factor, to about 0.34 for 150 projects. Correlation limits the gain: with average correlation $\rho$ the Sharpe ratio cannot exceed $S_1/\sqrt{\rho}$. Rare diseases are attractive because their successes and failures depend on very different biology, so the correlation is low. The lecture's computational tool is Monte Carlo simulation, calibrated first to industry data and then to a practitioner's data.

What to remember:

- Sharpe ratio $S = (\mathbb{E}[R]-R_f)/\sigma$; a high value is only as trustworthy as the data behind it.
- Independent pooling: mean unchanged, risk $\sigma/\sqrt{N}$, Sharpe $\sqrt{N}\,S_1$.
- Equicorrelated pooling: variance $\sigma^2(1/N + (1-1/N)\rho)$; Sharpe ceiling $S_1/\sqrt{\rho}$.
- Beyond the course: an unknown success probability with prior $\mathrm{Beta}(a,b)$ acts like a correlation $1/(a+b+1)$, which can multiply the loss probability of a fund by more than ten.
- Check the lecture's inputs, not just its conclusions: the 30 billion dollar household calculation does not follow from the stated figures.
- Finance cannot turn a bad drug into a good one; it can only avoid destroying a good one.

## Sources

Official course page: [MIT 18.642, Topics in Mathematics with Applications in Finance, Fall 2024](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/).

- MIT OpenCourseWare, 18.642, Lecture 18 (applications lecture, Andrew W. Lo), video transcript. All figures attributed to the lecture, including the four-asset test, the oncology drug numbers, the 150-project fund, the rare-disease and BridgeBio account, the fusion portfolio and the 63-day vaccine timeline, come from this transcript and are reported as the lecturer's statements.
- The lecture refers to published papers by the lecturer and colleagues, to a 2016 paper on "convergence", and to the course 15.482 and its Open Learning Library version; these were not consulted. Course-schedule text describing the lecture's title was used only to identify the topic.
- Supplementary (not from the course): standard facts about the beta and beta-binomial distributions (mean, variance, conjugate update), the geometric-series formula for annuity values, and the Bonferroni inequality. The discount rate of 10% and the annualisation conventions in Section 14.3 are the author's reconstruction. Sections 14.6 and 14.7 marked "Beyond the course", Worked examples 14.4 and 14.5, and Exercises 6 to 9, 11 and 13 to 16 are author-created; Exercises 1 to 5, 10 and 12 follow the lecture's own numbers and claims.
- Cross-references: Chapter 1 (present value), Chapter 4 (expectation, variance, covariance), Chapter 11 (Sharpe ratio, diversification).
