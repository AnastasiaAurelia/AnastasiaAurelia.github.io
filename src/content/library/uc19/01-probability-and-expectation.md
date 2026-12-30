## 1.1 Why a course on causes starts with probability

Suppose a government pays employers a subsidy for hiring people who have been unemployed for a long time, and a year later 46 percent of the subsidised job seekers are working, against 41 percent of a comparison group. Did the subsidy cause those five extra points of employment? Or is the gap just luck, because the two groups happen to contain different people, or because any group of this size would show a gap like that by chance?

Econometrics is the discipline that answers questions of this kind with numbers. The course this book follows, MIT 14.32 *Econometrics* (Spring 2007), is built around studies like that one: social experiments with job vouchers, comparisons of men's and women's earnings, regressions of wages on schooling. Before any of them makes sense you need a precise language for three things.

- **Uncertainty about one quantity.** What does it mean to say "the chance of a job is 0.46"?
- **Relationships between quantities.** How do we describe wages and age, or race and employment, *together*, and how do we ask what wages look like *among people of a given age*?
- **Summaries.** A whole distribution is too much information to carry around. What single number best stands for "typical wage", and what number says how spread out wages are?

The course opens with exactly this review. Its outline lists the first topic as "Probability and distribution" and the second as "Expectation and moments", and its reading list points to the appendix on probability in Wooldridge's textbook, the course's main text. It also lists Goldberger, which the course describes as more advanced and optional, and DeGroot and Schervish, which it recommends for statistics review. The ungraded review problem set that opens the course has five parts, A to E. Part D asks for t-tests and confidence intervals on the Dayton wage-voucher experiment. Those need the sampling distributions of Chapter 2, so we take Part D up there. This chapter is organised around the other parts:

- tabulate a joint distribution of two variables (race and sex among people in the labor force), then derive the marginal distributions and a conditional distribution (employment status given race);
- graph a conditional expectation function (earnings given age group, separately for men and women);
- use Bayes' rule on a drug-test problem (90 percent of users test positive, 10 percent of non-users do, 20 percent of the population use drugs);
- compute the expected waiting time to a first success when the chance in each month is a constant 0.20;
- practise expectation and probability calculations from the textbook's appendices (Part E).

Everything later in the book, from sampling distributions in Chapter 2 to regression in Chapter 3, is built from the pieces below. So we take them slowly. We climb from tables of counts to the exact definitions, prove the facts that later chapters use, and check each calculation with real numbers.

> **A note on the data in this chapter.** The review problem set asks you to download current labour statistics from the Bureau of Labor Statistics. We cannot reproduce those tables here, and we do not want to invent official numbers. Every table below is therefore **invented for teaching** (the text says so each time). The tables have realistic shapes, and the methods are exactly the ones the problem set requires. You can repeat each calculation on the real tables once you have them.

## 1.2 Random variables and distributions

### The problem: describing an uncertain number

Pick one worker at random from a large group. Her weekly earnings are not known in advance, but they are not arbitrary either: some values are more likely than others. We want a mathematical object that records *which values are possible and how likely each is*. That object is a **distribution**.

### Definitions

A **random variable** is a number whose value is determined by a random process. We write random variables in capital letters, such as $X$ or $Y$, and the particular values they can take in lower case, such as $x$ or $y$. "Random" does not mean "uncontrollable" or "meaningless". It means only that before the draw we can describe the possible values and their chances, not the value itself.

A random variable is **discrete** if it takes a finite or countable list of values. Its distribution is the **probability mass function** (pmf)

$$
f_X(x) = P(X = x), \qquad f_X(x) \ge 0, \qquad \sum_x f_X(x) = 1 .
$$

Here $P(\cdot)$ means "the probability of the event in brackets", and the sum runs over every possible value $x$. The two conditions say that probabilities cannot be negative and that something must happen.

The **cumulative distribution function** (cdf) is $F_X(x) = P(X \le x)$. It works for every kind of random variable. It never decreases, starts at 0 on the far left and ends at 1 on the far right. Probabilities of intervals are differences: $P(a < X \le b) = F_X(b) - F_X(a)$.

A random variable is **continuous** if there is a **density** function $f_X(x) \ge 0$ with total area 1 under it, such that

$$
P(a \le X \le b) = \int_a^b f_X(x)\,dx .
$$

For a continuous variable the probability of any *single* value is zero, and only intervals have positive probability. This surprises most people the first time. The reason is that a single point has no width, so the area above it is zero. Think of the heights of people: the chance of being *exactly* 170.000000... cm tall is zero, but the chance of lying between 169.5 and 170.5 is not.

> **Worked example 1.1: a discrete and a continuous distribution**
>
> A discrete variable $X$ takes the values 0, 1, 2, 3 with probabilities $0.1, 0.3, 0.4, 0.2$. The probabilities add to $0.1 + 0.3 + 0.4 + 0.2 = 1$, so this is a valid pmf. Then $P(X \ge 2) = 0.4 + 0.2 = 0.6$, and the cdf is $F_X(0) = 0.1$, $F_X(1) = 0.4$, $F_X(2) = 0.8$, $F_X(3) = 1$.
>
> A continuous variable $U$ is *uniform on $[0, 2]$* if its density is the constant $f_U(u) = \tfrac12$ for $0 \le u \le 2$ and 0 elsewhere. The area under the density is a rectangle of width 2 and height $\tfrac12$, which is 1, as it must be. Then $P(U > 1.5) = \int_{1.5}^{2} \tfrac12\,du = \tfrac12 (2 - 1.5) = 0.25$.

The two descriptions are the same idea in two languages: discrete distributions *add* probabilities, continuous distributions *integrate* a density. Most of this chapter uses discrete variables, because the algebra shows through more clearly. Every formula below has a continuous twin obtained by replacing sums with integrals.

### Events, and the rule for "A or B"

An **event** is a statement about the outcome, such as "the worker is unemployed". Writing $A$ and $B$ for events, $P(A \cap B)$ is the probability that both happen ($\cap$ is read "and" or "intersect"), and $P(A \cup B)$ is the probability that at least one happens. Counting the overlap twice gives the rule

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$

If you add $P(A)$ and $P(B)$, the outcomes where both happen are counted twice, so we subtract them once. Check with numbers: if 30 percent of workers are in manufacturing, 20 percent are women, and 8 percent are women in manufacturing, then $0.30 + 0.20 - 0.08 = 0.42$ of workers are in manufacturing or are women.

## 1.3 Joint, marginal and conditional distributions

### The problem: two variables at once

Part A of the review problem set gives a concrete job. Take everyone in the labor force. Record each person's race and sex, find how often each *combination* occurs, then ask how often each race occurs overall, and how employment status is distributed *among people of a given race*. Those are three different questions. The language below keeps them from being confused.

### The joint distribution

For two discrete random variables $X$ and $Y$, the **joint distribution** gives the probability of every pair of values:

$$
f_{X,Y}(x, y) = P(X = x \text{ and } Y = y) .
$$

Notation: the comma means "and". The probabilities over all pairs add to 1. It is natural to lay them out in a table, with one row per value of one variable and one column per value of the other.

Here is an **invented** sample of 1000 people in the labor force, classified by race group and sex. The race groups are labelled White, Black and Other purely to follow the problem set's setup; the counts are not official statistics.

| Race group | Men | Women | Row total |
|---|---|---|---|
| White | 380 | 330 | 710 |
| Black | 55 | 65 | 120 |
| Other | 85 | 85 | 170 |
| Column total | 520 | 480 | 1000 |

Dividing every count by the grand total, 1000, converts counts into the joint probabilities of a person drawn at random from this group. For example $P(\text{White and man}) = 380/1000 = 0.38$ and $P(\text{Black and woman}) = 65/1000 = 0.065$.

### Marginal distributions

The **marginal distribution** of $X$ is the distribution of $X$ alone, ignoring $Y$. To obtain it, add the joint probabilities over all values of $Y$:

$$
f_X(x) = \sum_y f_{X,Y}(x, y), \qquad f_Y(y) = \sum_x f_{X,Y}(x, y) .
$$

The word *marginal* is literal: if the joint table is written out with totals, these are the numbers written in the **margins**. Why is the sum legal? The events "$X = x$ and $Y = y$" for different $y$ never overlap and together make up the event "$X = x$", so their probabilities add up to $P(X = x)$.

In our invented table the marginal distribution of sex is $P(\text{man}) = 520/1000 = 0.52$ and $P(\text{woman}) = 0.48$, and the marginal distribution of race group is $0.71$, $0.12$ and $0.17$ for White, Black and Other. The marginal distributions are the row and column totals, divided by 1000.

### Conditional distributions

Now ask a different question: among *Black* workers only, what fraction are women? We restrict attention to the subpopulation where the conditioning event happens and rescale so that probabilities again add to 1. The **conditional probability** of $A$ given $B$ is

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B) > 0 .
$$

The vertical bar is read "given". Dividing by $P(B)$ is the rescaling: among people for whom $B$ holds, the share who also satisfy $A$. For random variables this gives the **conditional distribution of $Y$ given $X = x$**:

$$
f_{Y \mid X}(y \mid x) = \frac{f_{X,Y}(x, y)}{f_X(x)} .
$$

For each fixed $x$, this is a proper distribution in $y$, because $\sum_y f_{X,Y}(x, y) = f_X(x)$, so the conditional probabilities add to 1. In the table, you obtain it by taking one *row* (or column) of counts and dividing by that row's own total:

| | Men | Women | Total |
|---|---|---|---|
| Given White | 380/710 = 0.535 | 330/710 = 0.465 | 1 |
| Given Black | 55/120 = 0.458 | 65/120 = 0.542 | 1 |
| Given Other | 85/170 = 0.5 | 85/170 = 0.5 | 1 |

The numbers have been rounded to three decimals; the exact fractions are shown. Notice how this differs from the joint table. The joint probability $P(\text{Black and woman}) = 0.065$ is small because Black workers are few in the sample. The conditional probability $P(\text{woman} \mid \text{Black}) = 0.542$ is large because we have *already restricted* to Black workers. Confusing the two is one of the most common errors in reading statistics.

<!-- visual:f1-1 -->

The figure draws the same 1000 workers as six rectangles. Look at how the *widths* show the race marginals and the *heights within each column* show the conditional distribution of sex given race: a joint distribution is a marginal times a conditional.

### The multiplication rule and the law of total probability

Rearranging the definition of conditional probability gives the **multiplication rule**:

$$
P(A \cap B) = P(A \mid B)\,P(B) .
$$

In words: the chance that both happen equals the chance that $B$ happens times the chance that $A$ happens once $B$ has. Check on the table: $P(\text{woman} \mid \text{Black})\,P(\text{Black}) = 0.5417 \times 0.12 = 0.065$, which is the joint probability.

Now suppose the events $B_1, \dots, B_k$ do not overlap and together cover every possibility (they **partition** the population), and each has $P(B_i) > 0$ so that the conditional probabilities exist. Then every event $A$ splits into the pieces $A \cap B_i$, and by the multiplication rule

$$
P(A) = \sum_{i=1}^{k} P(A \cap B_i) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i) .
$$

This is the **law of total probability**: an overall probability is a weighted average of the conditional probabilities, with the probabilities of the groups as weights.

> **Worked example 1.2: employment status conditional on race**
>
> Part A2 of the review set asks for the distribution of employment status conditional on race. In our invented sample, suppose that among the 710 White workers 35 are unemployed, among the 120 Black workers 12 are unemployed, and among the 170 Other workers 13 are unemployed. These counts are invented. The conditional probabilities of being unemployed are
>
> $P(\text{unemployed} \mid \text{White}) = \tfrac{35}{710} \approx 0.0493$, $P(\text{unemployed} \mid \text{Black}) = \tfrac{12}{120} = 0.10$, $P(\text{unemployed} \mid \text{Other}) = \tfrac{13}{170} \approx 0.0765$.
>
> The three conditional distributions of status each have two entries: employed with probability one minus the number above, and unemployed. The overall unemployment probability is the weighted average of the three, by the law of total probability:
>
> $P(\text{unemployed}) = 0.71 \cdot \tfrac{35}{710} + 0.12 \cdot 0.10 + 0.17 \cdot \tfrac{13}{170} = 0.035 + 0.012 + 0.013 = 0.060$.
>
> This equals $(35 + 12 + 13)/1000 = 0.06$ directly. The conditional distributions *differ* by race, in this invented sample, but that tells us only about association in the sample. Whether race *causes* a different chance of unemployment is a separate question that this whole course tries to treat carefully.

### Independence

Two random variables are **independent** if knowing one tells you nothing about the other: $f_{Y \mid X}(y \mid x) = f_Y(y)$ for all $y$ and every $x$ with $f_X(x) > 0$ (the conditional distribution exists only for values of $x$ that can occur). By the multiplication rule this is the same as saying the joint distribution is the product of the marginals:

$$
f_{X,Y}(x, y) = f_X(x)\,f_Y(y) \quad \text{for all } x, y .
$$

Check it on the table. If race group and sex were independent, $P(\text{White and man})$ would be $0.71 \times 0.52 = 0.3692$. The table says $0.38$, so they are not independent in this sample. Equivalently, the share of women among Black workers (0.542) differs from the share of women overall (0.48). The difference is small, which is typical: real populations are rarely *exactly* independent, and part of statistics is deciding whether an observed departure is big enough to matter.

Independence is also what makes a coin flip a good model for sequences of unrelated events. It is an assumption, and the later chapters repeatedly ask when it is plausible.

## 1.4 Bayes' rule

### The problem: reversing a conditional

Part B of the review set poses this question. A drug test is "fairly reliable": 90 percent of those using drugs test positive, while only 10 percent of those not using drugs test positive. Twenty percent of the population actually use drugs. You test positive. What is the probability that you really use drugs?

The test's reliability is stated as $P(\text{positive} \mid \text{user}) = 0.9$. You want the reverse conditional, $P(\text{user} \mid \text{positive})$. These two are *not* the same number, and the gap between them is large. Bayes' rule is the tool that converts one into the other.

### Intuition: count people

Imagine 1000 people from the population. Twenty percent, 200, use drugs; 800 do not. Of the 200 users, 90 percent, 180, test positive. Of the 800 non-users, 10 percent, 80, test positive. In total 260 people test positive, and 180 of them are users. So among those who test positive, the fraction of users is $180/260 = 9/13 \approx 0.692$. A positive result raises your chance of being a user from 20 percent to about 69 percent, which is large but far below the 90 percent that people often guess.

<!-- visual:i1-1 -->

The interactive lets you change the three inputs and watch the counts of the 1000 imagined people, split into the four groups. Notice what changes the answer most: lowering the base rate makes the false alarms among the many non-users outnumber the true positives among the few users.

### Definition and derivation

Write $D$ for "uses drugs" and $+$ for "tests positive". The multiplication rule gives the same joint probability two ways:

$$
P(D \cap +) = P(+ \mid D)\,P(D) = P(D \mid +)\,P(+) .
$$

Dividing by $P(+)$:

$$
P(D \mid +) = \frac{P(+ \mid D)\,P(D)}{P(+)} .
$$

The denominator is not given directly, but the law of total probability supplies it, using the partition "user" or "non-user":

$$
P(+) = P(+ \mid D)\,P(D) + P(+ \mid D^c)\,P(D^c) ,
$$

where $D^c$ ("not $D$") is the complement of $D$, so $P(D^c) = 1 - P(D)$. Putting the two together gives **Bayes' rule**:

> **Key idea: Bayes' rule**
>
> $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B \mid A)\,P(A) + P(B \mid A^c)\,P(A^c)}$.
>
> The $P(A)$ is the **prior** (what you believed before the evidence), $P(B \mid A)$ is the **likelihood** (how probable the evidence is if $A$ is true), and $P(A \mid B)$ is the **posterior** (what you believe after seeing $B$).

> **Worked example 1.3: the drug test**
>
> The inputs are $P(D) = 0.2$, $P(+ \mid D) = 0.9$ (the *sensitivity*) and $P(+ \mid D^c) = 0.1$ (the *false-positive rate*). Then $P(D^c) = 0.8$ and
>
> $P(D \mid +) = \dfrac{0.9 \times 0.2}{0.9 \times 0.2 + 0.1 \times 0.8} = \dfrac{0.18}{0.18 + 0.08} = \dfrac{0.18}{0.26} = \dfrac{9}{13} \approx 0.692$.
>
> This agrees with the counting argument: $180/260$. The probability that you are truly "busted" is about 69 percent, so about 31 percent of positive results in this population are false alarms.
>
> Now change only the base rate to 2 percent. Then $P(+) = 0.9 \times 0.02 + 0.1 \times 0.98 = 0.018 + 0.098 = 0.116$, and $P(D \mid +) = 0.018/0.116 \approx 0.155$. The same test, with the same accuracy, now produces a posterior of only about 16 percent. Most positives are false alarms, because there are 49 non-users for every user.

### Where the intuition fails, and what Bayes' rule assumes

Two cautions belong beside the formula. First, the answer depends on the **base rate**, the prior $P(A)$. A test cannot be judged by its sensitivity alone. Second, the rule assumes that the quoted rates apply to *your* population: the problem says "in your age group", and a different group could have different rates. If you have additional information (a second independent test, symptoms), you should update again. Exercise 1.5 does exactly that, and shows that repeated updating needs the tests to be independent *given* your true status, which is itself an assumption.

Bayes' rule appears in econometrics less often by name than in spirit. Every time we ask what a sample result tells us about an unseen population quantity, we are reasoning from "how likely is this data given the truth" to "what is the truth given this data". Chapter 2 develops the classical way of doing that without priors; the logic of reversing conditionals is the same.

## 1.5 Expectation, variance and higher moments

### The problem: one number for a whole distribution

A distribution is a complete description, but it is hard to compare two of them by eye. When the Dayton job-voucher experiment compared treated and untreated job seekers, the comparison was between *averages*. We need a precise meaning for "the average of a random variable", and a measure of how far values typically stray from it.

### Expectation

The **expectation** (or *expected value*, or *mean*) of a discrete random variable $X$ is the probability-weighted average of its values:

$$
E[X] = \sum_x x\, f_X(x) .
$$

For a continuous variable, $E[X] = \int x f_X(x)\,dx$. We often write $\mu$ (Greek "mu") for $E[X]$. The intuition is a balance point: put a weight $f_X(x)$ at position $x$ on a ruler, and $E[X]$ is where the ruler balances. It is also the long-run average: if you could draw $X$ again and again, the average of your draws would settle near $E[X]$. (Do not read "expected" as "a value you expect to see": $E[X]$ need not be a value that $X$ can actually take. A fair die has $E[X] = 3.5$, a number no roll produces.)

When $X$ has infinitely many possible values, as the waiting times of Section 1.7 do, the sum is an infinite series. $E[X]$ is defined only when that series converges absolutely, that is, when $\sum_x |x| f_X(x)$ is finite. Every variable in this chapter passes this test.

For the variable of Worked Example 1.1, $E[X] = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0.3 + 0.8 + 0.6 = 1.7$.

For the uniform variable $U$ on $[0, 2]$: $E[U] = \int_0^2 u \cdot \tfrac12\,du = \tfrac12 \cdot \tfrac{u^2}{2}\Big|_0^2 = \tfrac12 \cdot 2 = 1$, the midpoint, as symmetry suggests.

**Expectation of a function.** If $g$ is a function, $g(X)$ is itself a random variable, and

$$
E[g(X)] = \sum_x g(x)\, f_X(x) .
$$

You do not need to work out the distribution of $g(X)$ first: weight each value $g(x)$ by the probability of the $x$ that produces it. One consequence deserves a warning. In general $E[g(X)] \ne g(E[X])$. Take $X$ equal to 1 or 3 with probability one half each. Then $E[X] = 2$ and $1/E[X] = 0.5$, but $E[1/X] = \tfrac12(1) + \tfrac12(\tfrac13) = \tfrac23 \approx 0.667$. The two differ. Only for *linear* functions does the expectation pass through, as we prove next.

The same rule works for a function of *two* random variables. Weight each value $g(x, y)$ by the joint probability of the pair that produces it:

$$
E[g(X, Y)] = \sum_x \sum_y g(x, y)\, f_{X,Y}(x, y) .
$$

For example, $E[XY] = \sum_x \sum_y xy\, f_{X,Y}(x, y)$. We use this rule in the next proof and throughout Section 1.8.

### Linearity

> **Theorem 1.1 (linearity of expectation)**
>
> For constants $a$ and $b$ and random variables $X$ and $Y$, $E[aX + b] = aE[X] + b$ and $E[X + Y] = E[X] + E[Y]$.

**Proof (discrete case; the continuous case replaces sums by integrals).** For the first claim, $E[aX + b] = \sum_x (ax + b) f_X(x) = a\sum_x x f_X(x) + b \sum_x f_X(x) = aE[X] + b \cdot 1$, using that probabilities add to 1. For the second, apply the two-variable rule with $g(x, y) = x + y$, split the sum into two pieces, and use $\sum_y f_{X,Y}(x, y) = f_X(x)$ and $\sum_x f_{X,Y}(x, y) = f_Y(y)$ from Section 1.3:

$$
E[X + Y] = \sum_x \sum_y (x + y) f_{X,Y}(x, y) = \sum_x x \sum_y f_{X,Y}(x, y) + \sum_y y \sum_x f_{X,Y}(x, y) = E[X] + E[Y] . \; ∎
$$

Notice that the proof does **not** assume independence. Expectation is linear even when $X$ and $Y$ are strongly related. This is one of the most used facts in the whole subject.

### Variance and standard deviation

Expectation says where the distribution is centred; **variance** says how widely it is spread. It is the expected squared distance from the mean:

$$
\operatorname{Var}(X) = E\big[(X - \mu)^2\big] = \sum_x (x - \mu)^2 f_X(x), \qquad \mu = E[X] .
$$

We square the deviations because plain deviations $X - \mu$ average to zero (positive and negative cancel), and squaring also keeps the algebra tractable. The units of variance are the squares of the units of $X$ (dollars squared). Its square root, $\sigma = \sqrt{\operatorname{Var}(X)}$, is the **standard deviation**, in the original units. The symbol $\sigma^2$ is common shorthand for the variance.

A shortcut formula saves arithmetic. Expand the square and use linearity:

$$
\begin{aligned}
\operatorname{Var}(X) &= E[X^2 - 2\mu X + \mu^2] \\
&= E[X^2] - 2\mu E[X] + \mu^2 \\
&= E[X^2] - 2\mu^2 + \mu^2 = E[X^2] - \mu^2 .
\end{aligned}
$$

For the variable of Worked Example 1.1: $E[X^2] = 0(0.1) + 1(0.3) + 4(0.4) + 9(0.2) = 0.3 + 1.6 + 1.8 = 3.7$, so $\operatorname{Var}(X) = 3.7 - 1.7^2 = 3.7 - 2.89 = 0.81$ and $\sigma = 0.9$. Check from the definition: $(0 - 1.7)^2(0.1) + (1 - 1.7)^2(0.3) + (2 - 1.7)^2(0.4) + (3 - 1.7)^2(0.2) = 0.289 + 0.147 + 0.036 + 0.338 = 0.81$.

> **Theorem 1.2 (variance of a linear function)**
>
> $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$.

**Proof.** The mean of $aX + b$ is $a\mu + b$ by Theorem 1.1, so $(aX + b) - (a\mu + b) = a(X - \mu)$. Squaring and taking expectations, $\operatorname{Var}(aX + b) = E[a^2 (X - \mu)^2] = a^2 \operatorname{Var}(X)$. ∎

Adding a constant shifts the distribution without changing its spread, and multiplying by $a$ scales the standard deviation by $|a|$. If earnings are measured in dollars and $\sigma = 200$, then measured in hundreds of dollars ($a = 1/100$) the standard deviation is $2$.

A useful special case: a **Bernoulli** variable $D$ equals 1 with probability $p$ and 0 with probability $1 - p$ (a yes/no indicator, such as "is employed"). Then $E[D] = p$, $E[D^2] = p$ because $D^2 = D$, and so $\operatorname{Var}(D) = p - p^2 = p(1 - p)$. In econometrics, averages of indicators are *proportions*, so this is the variance behind every employment rate.

### Higher moments

The **$k$-th moment** of $X$ is $E[X^k]$, and the **$k$-th central moment** is $E[(X - \mu)^k]$. The mean is the first moment and the variance is the second central moment. The third and fourth central moments, divided by the appropriate power of $\sigma$, measure the shape: **skewness** $E[(X - \mu)^3]/\sigma^3$ is zero for a symmetric distribution and is typically positive when there is a long right tail (earnings distributions typically have one), and **kurtosis** $E[(X - \mu)^4]/\sigma^4$ is typically large when extreme values are common. These are rules of thumb, not theorems: an asymmetric distribution can have skewness exactly zero, so a zero skewness does not prove symmetry. (For example, the values $-2, -1, 1, 3$ with probabilities $0.2, 0.25, 0.5, 0.05$ have mean $0$ and third central moment $-1.6 - 0.25 + 0.5 + 1.35 = 0$.) The course's second lecture is titled "Expectation and moments", and these definitions are what that title refers to. We will use the first two moments constantly and the higher ones occasionally.

> **Worked example 1.4: all the moments of a small distribution**
>
> Let $Y$ take the values $-1, 0, 2$ with probabilities $0.25, 0.5, 0.25$. The mean is $-0.25 + 0 + 0.5 = 0.25$. The second moment is $0.25 + 0 + 1 = 1.25$, so $\operatorname{Var}(Y) = 1.25 - 0.0625 = 1.1875$. The third central moment is
>
> $(-1.25)^3(0.25) + (-0.25)^3(0.5) + (1.75)^3(0.25) = -0.488281 - 0.0078125 + 1.339844 = 0.84375$,
>
> positive, matching the long right tail at the value 2 (more distant from the mean than the left value). The skewness is $0.84375/1.1875^{3/2} \approx 0.652$.

## 1.6 Conditional expectation and the conditional expectation function

### The problem: averages within groups

Part A3 of the review set asks you to "graph the conditional expectation function of earnings given age group, by sex". That sentence contains the single most important object in the course. Earnings vary enormously between people, but one can ask a sharper question: what is the *average* earnings among 25 to 34 year-old women? among 45 to 54 year-old men? The collection of those group averages, viewed as a function of the group, is the conditional expectation function.

### Definition

Given the conditional distribution of $Y$ given $X = x$ from Section 1.3, the **conditional expectation** of $Y$ given $X = x$ is its mean:

$$
E[Y \mid X = x] = \sum_y y\, f_{Y \mid X}(y \mid x) .
$$

It is defined for every $x$ with $f_X(x) > 0$, because the conditional distribution needs that. For each such value $x$ this is just a number: the average of $Y$ among the part of the population with $X = x$. The **conditional expectation function** (CEF) is the rule $x \mapsto E[Y \mid X = x]$. We write it $E[Y \mid X]$ when we want to think of it as a function of the random variable $X$, in which case it is itself random, because $X$ is. The CEF answers the question "if I know $X$, what is my best summary guess of $Y$?", and Chapter 3 shows that regression is a way of estimating it.

Here is a small **invented** population, to build the graph the problem set describes. Workers are classified by sex and by five age groups; the table gives the share of each sex in each age group and the mean weekly earnings (in dollars) of each cell. Women are 48 percent and men 52 percent of this invented population.

| Age group | Share of men | Mean earnings, men | Share of women | Mean earnings, women |
|---|---|---|---|---|
| 20 to 24 | 0.10 | 520 | 0.11 | 480 |
| 25 to 34 | 0.28 | 850 | 0.29 | 740 |
| 35 to 44 | 0.26 | 1020 | 0.27 | 840 |
| 45 to 54 | 0.22 | 1060 | 0.22 | 820 |
| 55 to 64 | 0.14 | 990 | 0.11 | 770 |

The mean earnings columns are the values of the CEF: $E[\text{earnings} \mid \text{age group, man}]$ and $E[\text{earnings} \mid \text{age group, woman}]$. Plotting them against age group, one line per sex, is the graph that Part A3 asks for.

<!-- visual:f1-2 -->

Look at three features. Both curves rise steeply from the early twenties, flatten, and then turn down: the men's curve peaks at 45 to 54 (1060) and the women's earlier, at 35 to 44 (840). The men's curve lies above the women's at every age. And the vertical gap between the curves *widens* through the prime working years in this invented table, from 40 at ages 20 to 24 to 240 at 45 to 54, before narrowing slightly to 220 in the oldest group. A single overall male-female average would hide that pattern, which is why economists plot the CEF rather than one number.

### Averaging over a different conditioning variable

The CEF given sex and age group lets us compute the CEF given a coarser variable by *averaging*. This is the rule behind it.

> **Theorem 1.3 (law of iterated expectations)**
>
> $E[Y] = E\big[\,E[Y \mid X]\,\big]$. More generally, $E[Y \mid Z] = E\big[\,E[Y \mid X, Z] \mid Z\big]$.

**Proof (discrete case, first form).** Using $f_{Y \mid X}(y \mid x) f_X(x) = f_{X,Y}(x, y)$ from the multiplication rule:

$$
E\big[E[Y \mid X]\big] = \sum_x E[Y \mid X = x] f_X(x) = \sum_x \sum_y y\, f_{Y \mid X}(y \mid x) f_X(x) = \sum_y y \sum_x f_{X,Y}(x, y) = \sum_y y\, f_Y(y) = E[Y] . \; ∎
$$

The third equality swaps the order of the two sums, which is allowed because the sum converges absolutely when $E[Y]$ exists. In words: the overall mean is the average of the group means, weighted by the size of each group. It is the law of total probability applied to means.

The general form is proved by the same calculation, with every probability also conditioned on $Z = z$. It says: to get the mean of $Y$ within a group defined by $Z$, average the finer means $E[Y \mid X = x, Z = z]$ using the conditional probabilities $P(X = x \mid Z = z)$ as weights. The second part of the next example uses exactly this, with $Z$ the age group and $X$ sex.

> **Worked example 1.5: from the CEF given sex and age to the CEF given sex, and given age alone**
>
> *Given sex.* Men: $0.10(520) + 0.28(850) + 0.26(1020) + 0.22(1060) + 0.14(990) = 52 + 238 + 265.2 + 233.2 + 138.6 = 927.0$. Women: $0.11(480) + 0.29(740) + 0.27(840) + 0.22(820) + 0.11(770) = 52.8 + 214.6 + 226.8 + 180.4 + 84.7 = 759.3$. Then the overall mean is $0.52(927.0) + 0.48(759.3) = 482.04 + 364.464 = 846.504$.
>
> *Given age alone (25 to 34).* The share of this group made up of men is not 0.52. By Bayes' rule, $P(\text{man} \mid \text{25 to 34}) = \dfrac{0.52 \times 0.28}{0.52 \times 0.28 + 0.48 \times 0.29} = \dfrac{0.1456}{0.2848} \approx 0.5112$. The CEF given age alone is the average of the two sex-specific means with these weights: $0.5112 \times 850 + 0.4888 \times 740 \approx 796.24$. It lies between 740 and 850, closer to the men's figure because slightly more than half the group is male.
>
> The age-only CEF is *not* a weighted average with the population weights 0.52 and 0.48, which would give $0.52 \times 850 + 0.48 \times 740 = 797.2$. Conditioning on age changes the sex composition.

### Why we care: the CEF as the best predictor

Among all functions $h(X)$ you might use to predict $Y$, the CEF makes the average squared prediction error, $E[(Y - h(X))^2]$, as small as possible. We state this as motivation and will prove it in Chapter 3, where it justifies regression as a method for approximating the CEF.

### The binary case

When $D$ is a dummy variable ($D = 1$ with probability $p$ and 0 otherwise, with $0 < p < 1$ so that both groups exist), the CEF has only two values, $\mu_0 = E[Y \mid D = 0]$ and $\mu_1 = E[Y \mid D = 1]$. Any function of a two-valued variable is a line through two points, so we can write

$$
E[Y \mid D] = \mu_0 + (\mu_1 - \mu_0) D .
$$

Check: when $D = 0$ the right side is $\mu_0$; when $D = 1$ it is $\mu_1$. This tiny identity is why comparing two group means is the same as fitting a line to a dummy, and it returns in force in Chapters 2 and 3. In a job-voucher experiment, let $D$ indicate the treatment and let $Y$ be the 0/1 indicator of being employed. Then $\mu_1$ and $\mu_0$ are the employment rates of the two groups, and $\mu_1 - \mu_0$ is the difference in employment rates.

## 1.7 Waiting times: the geometric distribution

### The problem: how long until it happens?

Part C of the review set: the probability of conception in any given month among sexually active couples not practising birth control is a constant $0.20$ per month, independent of how many months have already passed. What is the expected waiting time to the first birth? The same structure describes how long a job seeker waits for an offer if each week brings an offer with a fixed chance, how long until a machine's first failure, or how many coin flips until the first head. It is a standard first test of the definition of expectation.

### The model

Each month is a *trial* with the same success probability $p$ (here $p = 0.2$), and trials are independent. Let $T$ be the number of the month in which the first success occurs, so $T \in \{1, 2, 3, \dots\}$. For $T$ to equal $t$ you need $t - 1$ failures followed by one success. Failures have probability $q = 1 - p$ each and trials are independent, so probabilities multiply:

$$
P(T = t) = q^{\,t-1}\,p, \qquad t = 1, 2, 3, \dots
$$

This is the **geometric distribution**. The probabilities form a geometric series, and they sum to 1: $\sum_{t \ge 1} q^{t-1} p = p/(1 - q) = p/p = 1$. For $p = 0.2$ the first probabilities are $0.2$, $0.16$, $0.128$, $0.1024$, $0.08192$: each is 0.8 times the one before.

A short formula for the tail is also useful. The wait exceeds $t$ months exactly when the first $t$ trials all fail:

$$
P(T > t) = q^{\,t}, \qquad P(T \le t) = 1 - q^{\,t} .
$$

<!-- visual:f1-3 -->

The bars in the figure fall by the same factor each month, so the most likely single value is $t = 1$, but the distribution has a long right tail. The marked mean, 5, lies well to the right of the tallest bar. Notice that "expected" and "most likely" are different things.

### The expected waiting time

> **Theorem 1.4 (mean and variance of the geometric distribution)**
>
> If $P(T = t) = q^{t-1}p$ for $t = 1, 2, \dots$ with $0 < p \le 1$ and $q = 1 - p$, then $E[T] = 1/p$ and $\operatorname{Var}(T) = q/p^2$.

**Proof of the mean (by conditioning on the first trial).** After the first month, one of two things has happened. With probability $p$ the first trial succeeded and the wait is 1. With probability $q$ it failed; then one month has been used up and, because the trials are independent and identical, the *remaining* wait is a fresh copy of $T$. By the law of iterated expectations,

$$
E[T] = p \cdot 1 + q\,(1 + E[T]) .
$$

Solve for $E[T]$ (it is finite; see the next proof): $E[T] - qE[T] = p + q = 1$, so $pE[T] = 1$ and $E[T] = 1/p$. ∎

**Second proof (by summing).** $E[T] = \sum_{t \ge 1} t\,q^{t-1} p$. For $|q| < 1$, $\sum_{t \ge 0} q^t = 1/(1-q)$, and differentiating both sides with respect to $q$ (legal term by term for a power series inside its radius of convergence) gives $\sum_{t \ge 1} t\,q^{t-1} = 1/(1-q)^2$. Hence $E[T] = p \cdot 1/(1-q)^2 = p/p^2 = 1/p$. ∎

> **Worked example 1.6: the waiting time of the review set**
>
> With $p = 0.2$: $E[T] = 1/0.2 = 5$ months. Variance: $q/p^2 = 0.8/0.04 = 20$, so $\sigma = \sqrt{20} \approx 4.47$ months. The spread is nearly as large as the mean, so five months is a poor prediction for any individual couple.
>
> Two conventions are hidden in "5 months". First, $T$ counts the month in which conception happens, so the expected number of *unsuccessful* months before it is $E[T - 1] = 4$. Second, the problem set asks for the waiting time to first *birth*, while the model describes the wait to *conception*. If every conception leads to a birth about nine months later, the expected wait to the first birth is roughly $5 + 9 = 14$ months from the start. State which quantity you are reporting.
>
> Probabilities: the chance of having to wait more than 3 months is $0.8^3 = 0.512$, so $P(T \le 3) = 0.488$. The chance of conception within 5 months is $1 - 0.8^5 = 1 - 0.32768 = 0.67232$. The *median* is the smallest $t$ with $P(T \le t) \ge 0.5$: $P(T \le 3) = 0.488 < 0.5$ and $P(T \le 4) = 1 - 0.4096 = 0.5904$, so the median is 4 months, less than the mean of 5. Again: the long tail drags the mean above the median.

Try other success probabilities in the interactive below. Notice that when $p$ is halved, the mean doubles, but the standard deviation (which is $\sqrt{q}/p$) grows by *more* than a factor of two, because $q$ rises too. For $p = 0.2 \to 0.1$ the factor is $2\sqrt{0.9/0.8} \approx 2.12$; for large $p$ it is much bigger (for $p = 0.8 \to 0.4$ it is $2\sqrt{0.6/0.2} \approx 3.46$).

<!-- visual:i1-2 -->

### Memorylessness, and its limits

The geometric distribution has a striking property. Given that the wait has already exceeded $s$ months, the chance it exceeds a further $t$ months is the same as at the start:

$$
P(T > s + t \mid T > s) = \frac{P(T > s + t)}{P(T > s)} = \frac{q^{s+t}}{q^{s}} = q^{t} = P(T > t) .
$$

The first equality is the definition of conditional probability (the event $T > s + t$ is inside $T > s$), the second uses the tail formula. Since this holds for every $t$, the *remaining* wait $T - s$, given $T > s$, has exactly the same distribution as $T$ itself. So after five fruitless months the expected remaining wait is still 5 months. The model has no memory.

That is the main thing the model assumes, and it is the thing to doubt in applications. The problem statement says explicitly that the probability is "independent of the number of months the couple has been active". Real couples differ, and those with lower fertility are over-represented among those who have waited long. A job seeker's chances may fall with unemployment duration. Whenever the chance per period changes with time or differs across people, a geometric model is only a first approximation, and the formula $1/p$ for the expected wait no longer applies.

## 1.8 Two variables together: covariance and the variance of a sum

### The problem: spread when quantities move together

Section 1.5 gave the variance of one variable. Two questions arise constantly in econometrics. Do two variables tend to move together, as schooling and wages do? And how uncertain is a *sum* or *average* of several variables, such as the sample mean that Chapter 2 builds on? Both are answered by the covariance.

### Definition

The **covariance** of $X$ and $Y$ is the expected product of their deviations from their means:

$$
\operatorname{Cov}(X, Y) = E\big[(X - \mu_X)(Y - \mu_Y)\big] = E[XY] - \mu_X \mu_Y .
$$

The second form follows by expanding the product and using linearity, exactly as for the variance shortcut. Covariance is positive if $X$ tends to be above its mean when $Y$ is, negative if the opposite, and $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$. Because it depends on units, it is often rescaled to the **correlation** $\rho_{XY} = \operatorname{Cov}(X, Y)/(\sigma_X \sigma_Y)$, defined when both standard deviations are positive. The correlation has no units and always lies between $-1$ and $1$. We state this bound without proof; it follows from the Cauchy–Schwarz inequality, and it is $\pm 1$ exactly when $Y$ is a linear function of $X$.

> **Worked example 1.7: covariance from a joint table**
>
> Let $X$ and $Y$ be 0/1 variables with joint probabilities $f_{X,Y}(0, 0) = 0.4$, $f_{X,Y}(0, 1) = 0.1$, $f_{X,Y}(1, 0) = 0.2$, $f_{X,Y}(1, 1) = 0.3$. The marginals give $E[X] = 0.2 + 0.3 = 0.5$ and $E[Y] = 0.1 + 0.3 = 0.4$. The only pair with $XY \ne 0$ is $(1, 1)$, so $E[XY] = 0.3$. Hence $\operatorname{Cov}(X, Y) = 0.3 - 0.5 \times 0.4 = 0.1$.
>
> The variances are $\operatorname{Var}(X) = 0.5 \times 0.5 = 0.25$ and $\operatorname{Var}(Y) = 0.4 \times 0.6 = 0.24$, so $\rho = 0.1/\sqrt{0.25 \times 0.24} = 0.1/\sqrt{0.06} \approx 0.408$.

### Variance of a sum

> **Theorem 1.5**
>
> $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.

**Proof.** The mean of $X + Y$ is $\mu_X + \mu_Y$, so $(X + Y) - (\mu_X + \mu_Y) = (X - \mu_X) + (Y - \mu_Y)$. Squaring gives $(X - \mu_X)^2 + (Y - \mu_Y)^2 + 2(X - \mu_X)(Y - \mu_Y)$, and taking expectations term by term gives the claim. ∎

Check on Worked Example 1.7: the formula gives $0.25 + 0.24 + 2(0.1) = 0.69$. Directly, $X + Y$ equals 0, 1, 2 with probabilities $0.4$, $0.3$, $0.3$, so its mean is $0.9$, $E[(X+Y)^2] = 0.3 + 1.2 = 1.5$, and the variance is $1.5 - 0.81 = 0.69$. They agree.

### Independence and covariance

If $X$ and $Y$ are independent then $f_{X,Y} = f_X f_Y$, so $E[XY] = \sum_x \sum_y xy\,f_X(x)f_Y(y) = \big(\sum_x x f_X(x)\big)\big(\sum_y y f_Y(y)\big) = E[X]E[Y]$, and the covariance is zero. The converse is **false**: zero covariance (the variables are *uncorrelated*) does not imply independence. Let $X$ be $-1, 0, 1$ with probability $\tfrac13$ each and $Y = X^2$. Then $Y$ is completely determined by $X$, yet $E[XY] = E[X^3] = 0$ and $E[X] = 0$, so $\operatorname{Cov}(X, Y) = 0$. Covariance detects only *linear* association, a limitation that matters when we turn to regression.

### The sample mean: a first payoff

> **Theorem 1.6 (mean and variance of a sample mean)**
>
> Let $X_1, \dots, X_n$ be independent draws, each with mean $\mu$ and variance $\sigma^2$, and let $\bar X = \tfrac1n \sum_i X_i$. Then $E[\bar X] = \mu$ and $\operatorname{Var}(\bar X) = \sigma^2/n$.

**Proof.** By linearity, $E[\bar X] = \tfrac1n \sum_i E[X_i] = \tfrac1n \cdot n\mu = \mu$. For the variance, Theorem 1.2 gives $\operatorname{Var}(\bar X) = \tfrac{1}{n^2} \operatorname{Var}\big(\sum_i X_i\big)$. Extending Theorem 1.5 to $n$ terms: the deviation of the sum from its mean is $\sum_i (X_i - \mu)$, and squaring a sum of $n$ terms gives the $n$ squares plus twice every cross product $(X_i - \mu)(X_j - \mu)$ with $i < j$. Taking expectations, the variance of the sum is the sum of all variances plus twice all pairwise covariances. Independence makes every covariance zero (shown below Theorem 1.5), leaving $n\sigma^2$. So $\operatorname{Var}(\bar X) = n\sigma^2/n^2 = \sigma^2/n$. ∎

The average is centred on the truth, and its spread shrinks like $1/\sqrt{n}$ as the sample grows. With $\sigma^2 = 16$ and $n = 64$, $\operatorname{Var}(\bar X) = 0.25$ and the standard deviation is $0.5$. This is why large samples give precise comparisons, the idea Chapter 2 develops into confidence intervals and tests.

## 1.9 Exercises

1. **(Computation)** In an invented group of 200 workers, 100 are men and 100 are women. Among the men, 90 are employed and 10 unemployed; among the women, 85 are employed and 15 unemployed. Find the joint probability of "woman and unemployed", the marginal probability of unemployment, $P(\text{unemployed} \mid \text{woman})$ and $P(\text{woman} \mid \text{unemployed})$.
2. **(Concept)** Using the 1000-worker table of Section 1.3, compute $P(\text{Black} \mid \text{man})$ and $P(\text{Black} \mid \text{woman})$ and compare each with $P(\text{Black})$. What does the comparison say about independence of race group and sex? Then compare $P(\text{Other and woman})$ with $P(\text{Other})P(\text{woman})$.
3. **(Computation)** Using the earnings table of Section 1.6, find $E[\text{earnings} \mid \text{age group 55 to 64}]$ for the whole population, with the sex composition of that age group computed by Bayes' rule.
4. **(Computation)** A medical screening test has sensitivity 0.95 and false-positive rate 0.02, and 5 percent of the population has the condition. What is the probability of the condition given a positive result?
5. **(Computation)** In the drug-test problem of Section 1.4 (prior 0.2, sensitivity 0.9, false-positive rate 0.1), you take a second, independent test and it is also positive. Assuming the two results are independent *given* your true status, what is the posterior probability? State clearly where the assumption is used.
6. **(Computation)** The chance of success in each period is $p = 0.25$, independently. Find $E[T]$, $\operatorname{Var}(T)$, $P(T \le 3)$, $P(T > 6)$, and $P(T > 10 \mid T > 4)$.
7. **(Computation)** A continuous variable $X$ has density $f(x) = 3x^2$ on $[0, 1]$ and 0 elsewhere. Verify that it is a density and find $E[X]$, $\operatorname{Var}(X)$ and $P(X \le 0.5)$.
8. **(Application)** A job seeker finds an acceptable offer in any week with probability $0.08$, independently across weeks. Find the expected number of weeks until an offer, the probability that she is still searching after 26 weeks, and the probability that she finds an offer within 12 weeks. Name one reason the constant-probability model could be wrong.
9. **(Concept)** True or false, with a reason or counterexample. (a) $P(A \mid B) = P(B \mid A)$. (b) $E[XY] = E[X]E[Y]$ for all $X$, $Y$. (c) $E[1/X] = 1/E[X]$. (d) If $\operatorname{Cov}(X, Y) = 0$ then $X$ and $Y$ are independent. (e) $E[X + Y] = E[X] + E[Y]$ only if $X$ and $Y$ are independent.
10. **(Proof)** Prove that the mean of the geometric distribution is $1/p$ by the conditioning argument, and that the variance is $q/p^2$, by first showing $E[T^2] = (1 + q)/p^2$. (Hint: condition on the first trial: $E[T^2] = p(1) + q\,E[(1 + T)^2]$.)
11. **(Proof)** Show that $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) - 2\operatorname{Cov}(X, Y)$, and use Worked Example 1.7 to evaluate it.
12. **(Proof)** For a dummy variable $D$ with $P(D = 1) = p$, and any $Y$ with $\mu_1 = E[Y \mid D = 1]$ and $\mu_0 = E[Y \mid D = 0]$, prove that $\operatorname{Cov}(D, Y) = p(1 - p)(\mu_1 - \mu_0)$. Evaluate it for $p = 0.3$, $\mu_1 = 12$, $\mu_0 = 9$.
13. **(Concept)** Let $X$ be $-1, 0, 1$ with probability $\tfrac13$ each and $Y = X^2$. Show that the covariance is zero but $X$ and $Y$ are not independent, by exhibiting a pair of values where $f_{X,Y} \ne f_X f_Y$.
14. **(Proof)** Let $X_1, \dots, X_n$ be independent with common variance $\sigma^2$. Prove that $\operatorname{Var}(\bar X) = \sigma^2/n$. How large must $n$ be for the standard deviation of $\bar X$ to be 0.1 when $\sigma^2 = 16$?
15. **(Proof)** Prove the **law of total variance** for a binary $D$: $\operatorname{Var}(Y) = E[\operatorname{Var}(Y \mid D)] + \operatorname{Var}(E[Y \mid D])$. Check it for $p = 0.5$, with $\mu_0 = 10$, $\operatorname{Var}(Y \mid D = 0) = 4$, $\mu_1 = 14$ and $\operatorname{Var}(Y \mid D = 1) = 9$. Here $\operatorname{Var}(Y \mid D = d)$ means the variance of the conditional distribution of $Y$ given $D = d$, and $\operatorname{Var}(Y \mid D)$ is the random variable that takes that value when $D = d$.

### Solutions

> **Solution 1.1**
>
> The joint probability is $15/200 = 0.075$. The marginal is $(10 + 15)/200 = 0.125$. Conditional on being a woman, $P(\text{unemployed} \mid \text{woman}) = 15/100 = 0.15$. By the definition of conditional probability, $P(\text{woman} \mid \text{unemployed}) = 0.075/0.125 = 0.6$ (that is, $15/25$). Check with total probability: $0.5(0.10) + 0.5(0.15) = 0.125$.

> **Solution 1.2**
>
> $P(\text{Black} \mid \text{man}) = 55/520 \approx 0.1058$ and $P(\text{Black} \mid \text{woman}) = 65/480 \approx 0.1354$, while $P(\text{Black}) = 0.12$. If race group and sex were independent, both conditionals would equal 0.12. They do not, so the variables are not independent in this table. Also $P(\text{Other and woman}) = 85/1000 = 0.085$, against $0.17 \times 0.48 = 0.0816$; again unequal.

> **Solution 1.3**
>
> Joint shares in the age group: men $0.52 \times 0.14 = 0.0728$, women $0.48 \times 0.11 = 0.0528$; the group has probability $0.1256$. So $P(\text{man} \mid \text{55 to 64}) = 0.0728/0.1256 = 91/157 \approx 0.5796$, and the share of women is $0.4204$. The CEF is $0.5796 \times 990 + 0.4204 \times 770 \approx 573.8 + 323.7 = 897.5$ dollars per week. It is between the two sex-specific means, nearer the men's.

> **Solution 1.4**
>
> $P(+) = 0.95 \times 0.05 + 0.02 \times 0.95 = 0.0475 + 0.019 = 0.0665$. Then $P(\text{condition} \mid +) = 0.0475/0.0665 = 5/7 \approx 0.714$. Even with a very accurate test, about 29 percent of positives are false alarms because the condition is rare.

> **Solution 1.5**
>
> Given status, the two tests are independent, so the likelihood of two positives is the product. For users, $0.9^2 = 0.81$; for non-users $0.1^2 = 0.01$. The posterior is $\dfrac{0.2 \times 0.81}{0.2 \times 0.81 + 0.8 \times 0.01} = \dfrac{0.162}{0.170} \approx 0.953$. The assumption is used to multiply the two likelihoods. If a person who tests positive once for a reason other than drug use (for instance a medication that triggers the kit) would do so again, the false-positive events are not independent, and 0.953 would be too high.

> **Solution 1.6**
>
> $E[T] = 1/0.25 = 4$. $\operatorname{Var}(T) = 0.75/0.25^2 = 12$. $P(T \le 3) = 1 - 0.75^3 = 1 - 0.421875 = 0.578125$. $P(T > 6) = 0.75^6 \approx 0.178$. By memorylessness, $P(T > 10 \mid T > 4) = P(T > 6) = 0.75^6 \approx 0.178$: the tail formula gives $0.75^{10}/0.75^{4} = 0.75^6$.

> **Solution 1.7**
>
> $\int_0^1 3x^2\,dx = x^3 \big|_0^1 = 1$ and $f \ge 0$, so it is a density. $E[X] = \int_0^1 3x^3\,dx = \tfrac34$. $E[X^2] = \int_0^1 3x^4\,dx = \tfrac35$, so $\operatorname{Var}(X) = \tfrac35 - \tfrac{9}{16} = \tfrac{48 - 45}{80} = \tfrac{3}{80} = 0.0375$. $P(X \le 0.5) = \int_0^{0.5} 3x^2\,dx = 0.5^3 = 0.125$.

> **Solution 1.8**
>
> $E[T] = 1/0.08 = 12.5$ weeks. $P(T > 26) = 0.92^{26} \approx 0.114$. $P(T \le 12) = 1 - 0.92^{12} \approx 1 - 0.368 = 0.632$. The model may be wrong because the weekly chance of an acceptable offer can change with the duration of unemployment, which breaks memorylessness. It may fall, if employers read a long spell as a bad sign, or rise, if savings run out and she accepts offers she would earlier have refused.

> **Solution 1.9**
>
> (a) False. In the drug test $P(+ \mid D) = 0.9$ but $P(D \mid +) = 9/13 \approx 0.692$. (b) False. Let $X = Y$ be Bernoulli with $p = 0.5$: $E[XY] = E[X] = 0.5$ but $E[X]E[Y] = 0.25$. (c) False. For $X$ equal to 1 or 3 with probability one half, $E[1/X] = 2/3$ but $1/E[X] = 1/2$. (d) False. See Exercise 13. (e) False. The linearity proof of Theorem 1.1 uses no independence.

> **Solution 1.10**
>
> *Mean.* $E[T] = p + q(1 + E[T])$ gives $E[T] = 1/p$ (Section 1.7). *Second moment.* With probability $p$ the wait is 1, so $T^2 = 1$; with probability $q$ the wait is $1 + T'$ where $T'$ is a fresh copy, so $E[T^2] = p + q\,E[(1 + T)^2] = p + q\,(1 + 2E[T] + E[T^2])$. ($E[T^2]$ is finite, because the series $\sum_t t^2 q^{t-1} p$ converges for $q < 1$, so we may solve for it.) Substitute $E[T] = 1/p$ and collect: $(1 - q)E[T^2] = p + q + 2q/p$, that is $p\,E[T^2] = 1 + 2q/p = (p + 2q)/p = (1 + q)/p$, so $E[T^2] = (1 + q)/p^2$. Then $\operatorname{Var}(T) = (1 + q)/p^2 - 1/p^2 = q/p^2$. Numerical check with $p = 0.2$: $(1.8)/0.04 = 45$ and $45 - 25 = 20$.

> **Solution 1.11**
>
> $X - Y = X + (-1)Y$. Applying Theorem 1.5 to $X$ and $-Y$ gives $\operatorname{Var}(X) + \operatorname{Var}(-Y) + 2\operatorname{Cov}(X, -Y)$. Theorem 1.2 gives $\operatorname{Var}(-Y) = \operatorname{Var}(Y)$, and $\operatorname{Cov}(X, -Y) = -\operatorname{Cov}(X, Y)$ by linearity of expectation. For Example 1.7: $0.25 + 0.24 - 0.2 = 0.29$. Check: $X - Y$ takes the values $0, -1, 1, 0$ with probabilities $0.4, 0.1, 0.2, 0.3$, so the mean is $0.1$, the second moment $0.3$, and the variance $0.3 - 0.01 = 0.29$.

> **Solution 1.12**
>
> $E[Y] = p\mu_1 + (1 - p)\mu_0$ by the law of iterated expectations, and $E[DY] = p \cdot E[Y \mid D = 1] = p\mu_1$ because $DY = 0$ when $D = 0$. So $\operatorname{Cov}(D, Y) = p\mu_1 - p\,\big(p\mu_1 + (1-p)\mu_0\big) = p\mu_1(1 - p) - p(1-p)\mu_0 = p(1-p)(\mu_1 - \mu_0)$. Numerically: $E[Y] = 0.3(12) + 0.7(9) = 9.9$, $E[DY] = 3.6$, and $3.6 - 0.3 \times 9.9 = 0.63$, which is $0.21 \times 3$.

> **Solution 1.13**
>
> $E[X] = 0$, $E[XY] = E[X^3] = \tfrac13(-1 + 0 + 1) = 0$, so $\operatorname{Cov} = 0$. Independence would require $f_{X,Y}(0, 1) = f_X(0)f_Y(1)$. But $Y = X^2 = 1$ only if $X = \pm 1$, so $f_{X,Y}(0, 1) = 0$, while $f_X(0) = \tfrac13$ and $f_Y(1) = \tfrac23$ give $\tfrac29 \ne 0$. Knowing $X = 0$ tells you $Y = 0$ for certain, so the variables are plainly dependent; the relationship is simply not linear.

> **Solution 1.14**
>
> This is Theorem 1.6. By Theorem 1.2, $\operatorname{Var}(\bar X) = n^{-2}\operatorname{Var}(\sum_i X_i)$; by independence the covariances vanish and the variance of the sum is $n\sigma^2$, so $\operatorname{Var}(\bar X) = \sigma^2/n$. Requiring a standard deviation of 0.1 means $\sigma^2/n = 0.01$, so $n = 16/0.01 = 1600$. Halving the standard deviation needs four times the sample.

> **Solution 1.15**
>
> Write $\mu_d = E[Y \mid D = d]$ and $\sigma_d^2 = \operatorname{Var}(Y \mid D = d)$. First, $E[Y^2 \mid D = d] = \sigma_d^2 + \mu_d^2$. Iterating expectations, $E[Y^2] = p(\sigma_1^2 + \mu_1^2) + (1-p)(\sigma_0^2 + \mu_0^2)$ and $E[Y] = p\mu_1 + (1-p)\mu_0 =: \mu$. So $\operatorname{Var}(Y) = \big[p\sigma_1^2 + (1-p)\sigma_0^2\big] + \big[p\mu_1^2 + (1-p)\mu_0^2 - \mu^2\big]$. The first bracket is $E[\operatorname{Var}(Y \mid D)]$; the second is $\operatorname{Var}(E[Y \mid D])$, the variance of a variable taking values $\mu_1, \mu_0$ with probabilities $p, 1-p$. Numerically: $E[\operatorname{Var}(Y \mid D)] = 0.5(9) + 0.5(4) = 6.5$ and $\operatorname{Var}(E[Y \mid D]) = 0.5(196) + 0.5(100) - 12^2 = 148 - 144 = 4$, total $10.5$. Direct: $E[Y^2] = 0.5(9 + 196) + 0.5(4 + 100) = 102.5 + 52 = 154.5$, and $154.5 - 144 = 10.5$.

## 1.10 Summary

A random variable is described by its distribution. For two variables the joint distribution contains everything; marginals come from summing it, conditionals from dividing a slice of it by that slice's total, and the multiplication rule $P(A \cap B) = P(A \mid B)P(B)$ links them. Bayes' rule reverses a conditional, and its answer depends on the base rate. Expectation is a probability-weighted average, linear without any independence assumption; variance measures spread, and covariance measures linear co-movement. The conditional expectation function, the average of $Y$ within each value of $X$, is the central object of the course, and the law of iterated expectations ties group averages to the overall average.

- Joint, marginal, conditional: the table, its margins, and its rows divided by their totals.
- Bayes' rule: posterior $= \dfrac{\text{likelihood} \times \text{prior}}{\text{total probability of the evidence}}$; check with counts of people.
- Geometric waiting time: $P(T = t) = q^{t-1}p$, $E[T] = 1/p$, $\operatorname{Var}(T) = q/p^2$, memoryless.
- $E[aX + b] = aE[X] + b$; $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$; $\operatorname{Var}(X) = E[X^2] - E[X]^2$.
- $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$; independence implies zero covariance, not conversely.
- Law of iterated expectations: $E[Y] = E\big[E[Y \mid X]\big]$; the sample mean has variance $\sigma^2/n$.

## Sources

- MIT OpenCourseWare, 14.32 Econometrics, Spring 2007 (Joshua Angrist, James Berry and Emre Kocatulum): https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/
- 14.32 Review Problem Set (ungraded): Parts A, B and C (joint, marginal and conditional distributions, the conditional expectation function, Bayes' rule with a drug test, expected waiting time) are the starting problems of Sections 1.3, 1.4, 1.6 and 1.7; the numbers in all tables and worked examples are original or invented. Part D (tests on the Dayton voucher experiment) is deferred to Chapter 2. Part E refers to Wooldridge exercises B.3, B.5, B.6, B.10 and C.1 (Appendices B and C), which we did not have and did not adapt.
- 14.32 Syllabus and Readings pages: course outline (Part I, A: "Probability and distribution", "Expectation and moments") and reading list (Lecture notes 1 and 2; Wooldridge, Appendix B; Goldberger, Chapters 1 to 7; DeGroot and Schervish, Chapters 1 to 5). The lecture notes themselves were not part of the materials available when writing this chapter, so definitions and proofs here are standard, written independently.
- Beyond the course: the law of total variance (Exercise 15), the uncorrelated-but-dependent example (Exercise 13) and the invented labour-market tables are author-created illustrations.
