## 1.1 Counting under uncertainty

A help desk cannot know how many support tickets will arrive between 9:00 and 10:00 tomorrow. A regulator cannot know how many of twenty randomly chosen customers will turn out to use a smartphone. A factory cannot know how many of the next ten parts off the line will be faulty. Each of these is a *count*, and in each case the count is uncertain before it happens. Yet the manager still has to decide how many people to roster, how many interviews to schedule, how much spare stock to hold.

Uncertainty does not make decisions impossible. It makes them dependent on a **model**: a precise statement of which outcomes are possible and how likely each one is. 15.060 (*Data, Models, and Decisions*) is built on this idea. Its description says that management science rests on quantitative models, and its first lectures on probability, in the course's own summary, "lay the basic groundwork of probability distributions" and show how data can be characterised "as observed values of random variables" (15.060, Lecture 3 summary). This chapter builds that groundwork for counts, in three steps.

1. Describe an uncertain count completely with a **probability table**, and use the table to answer questions such as "what is the chance that the count is between 3 and 5?"
2. Summarise the table with three numbers: the **mean** (where the count sits on average), the **variance** and the **standard deviation** (how far it typically strays from that average).
3. Recognise the most important special case, repeated yes/no trials with a fixed chance of "yes", whose probability table has a closed formula: the **binomial distribution**.

Nothing here needs more than arithmetic, powers and one counting formula, and every step is shown. At the end, you will be able to take a question like Problem Set 1's "what is the probability that 7 of the 20 randomly chosen consumers are smartphone consumers?" and answer it, check the answer, and say precisely which assumptions the answer depends on.

> **Key idea: a model is a table plus a story**
>
> A probability model for a count has two parts: a list of the possible values with their probabilities (the table), and a story explaining why those probabilities are reasonable (for example, "twenty independent customers, each a smartphone user with chance 0.38"). The table lets you calculate. The story tells you whether to trust the calculation.

## 1.2 Random variables and probability tables

### The real problem

Suppose we record the number of support tickets arriving in one hour. Tomorrow's number is not known. We could describe our uncertainty in words ("probably two to four"), but words cannot be added up, compared or fed into a spreadsheet. We want an exact description that supports calculation.

### Definition

A **random variable** is a number whose value is determined by an uncertain outcome. We usually name it with a capital letter such as $X$: "let $X$ be the number of tickets arriving in tomorrow's 9:00 hour". A lower-case letter such as $x$ stands for a particular value that $X$ might take. The statement "$X = 3$" is then an *event*: the event that exactly three tickets arrive.

A random variable is **discrete** if it can take only separated values that can be listed, such as $0, 1, 2, 3, \ldots$. Counts are the typical example. (Chapter 3 treats continuous variables, which can take any value in an interval.)

The **probability distribution** of a discrete random variable lists each possible value $x_i$ together with its probability $p_i = P(X = x_i)$. Here $P(\,\cdot\,)$ means "the probability of the event in brackets". The course writes such a list as a two-column table with headings $x_i$ and $p_i$ (15.060, Homework 1, Question 1). Two rules make a table a legitimate probability distribution:

$$
0 \le p_i \le 1 \text{ for every } i, \qquad \sum_i p_i = 1 .
$$

The first rule says that a probability is never negative and never above certainty. The second says that, since the listed values cover everything that can happen and no two of them can happen together, the total probability must be 1. The symbol $\sum$ (capital sigma) means "add up", here over every row of the table.

### A first table

Here is an original example in the style of the course. A small online shop's help desk logs the number $X$ of support tickets that arrive between 9:00 and 10:00. After a long record, the probabilities are as in the table.

| Tickets $x_i$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Probability $p_i$ | 0.05 | 0.15 | 0.30 | 0.25 | 0.15 | 0.07 | 0.03 |

First check the rules. Every entry lies between 0 and 1. The sum is $0.05 + 0.15 + 0.30 + 0.25 + 0.15 + 0.07 + 0.03 = 1.00$. The table is legitimate. A count of 7 or more is treated as impossible in this model; a real model should say so honestly, and Section 1.7 shows a distribution where that is exactly true.

### Interval probabilities

To find the probability of an event described by several values, add the probabilities of those values. This is legal because distinct values of $X$ cannot happen at the same time, so the events "$X = 2$", "$X = 3$" and "$X = 4$" never overlap. For integers $a \le b$,

$$
P(a \le X \le b) = p_a + p_{a+1} + \cdots + p_b ,
$$

where any value not listed in the table counts as having probability 0.

Read the phrase carefully. "Between 2 and 4" in the course's problems includes both end values; 3 to 5 means 3, 4 and 5 (15.060, Homework 1, Question 1a). When the wording is ambiguous, say which convention you used.

> **Worked example 1.1: reading the help-desk table**
>
> What is the probability that between 2 and 4 tickets arrive (inclusive)? Add three rows: $P(2 \le X \le 4) = 0.30 + 0.25 + 0.15 = 0.70$.
>
> What is the probability of at least 5 tickets? Add the rows 5 and 6: $P(X \ge 5) = 0.07 + 0.03 = 0.10$.
>
> What is the probability of fewer than 2 tickets? Rows 0 and 1: $P(X < 2) = 0.05 + 0.15 = 0.20$.
>
> Check: the events "$X < 2$", "$2 \le X \le 4$" and "$X \ge 5$" cover all values exactly once, so their probabilities should add to 1: $0.20 + 0.70 + 0.10 = 1.00$. They do.

A bar chart is the natural picture of a table: one bar per value, with height equal to the probability. The figure below draws the help-desk table. Notice two things. The bars are tallest at 2 and 3, so those are the most likely counts. And the interval probability $P(2 \le X \le 4)$ is simply the total height of three adjacent bars, which is why it is shaded together.

<!-- visual:f1-1 -->

### Edge cases and common slips

- A table whose entries do not sum to 1 is not a distribution. If the sum is 0.97, you have lost 3% of the possibilities; if it is 1.04, you have counted something twice.
- $P(X \le 3)$ and $P(X < 3)$ differ by the row $X = 3$. For counts, "fewer than 3" means 0, 1 or 2.
- A probability of 0 for a value outside the table is a modelling claim ("seven or more tickets cannot happen"), not a fact. Be ready to defend it.

## 1.3 The mean: the average a table implies

### The problem

A table has seven numbers. A manager rostering staff wants *one* number for "how many tickets should we expect". The natural candidate is the long-run average.

### Intuition

Imagine watching the 9:00 hour on 10,000 days. If the model is right, about 5% of those days (500) have 0 tickets, about 15% (1,500) have 1 ticket, and so on. The total number of tickets over all those days is about $0 \cdot 500 + 1 \cdot 1500 + 2 \cdot 3000 + \cdots$, and dividing by 10,000 days turns each count into a probability: the average is $0 \cdot 0.05 + 1 \cdot 0.15 + 2 \cdot 0.30 + \cdots$. This is a probability-weighted average. The analogy has a limit: it describes what happens over very many repetitions, not what tomorrow will look like. The mean may even be a value that $X$ can never take.

### Definition and notation

The **mean** or **expected value** of a discrete random variable $X$ is

$$
\mu = E[X] = \sum_i x_i\, p_i .
$$

The letter $\mu$ (Greek "mu") is the usual name for the mean, and $E[\,\cdot\,]$ reads "the expected value of". Each term multiplies a value by its own probability, and the products are added. If the values were physical weights placed on a ruler at positions $x_i$ with masses $p_i$, the mean would be the balance point of the ruler. (The positions $x_i$ may be negative, which is fine for a ruler marked on both sides of zero; the masses $p_i$ are never negative.)

> **Worked example 1.2: the mean number of tickets**
>
> Multiply each value by its probability: $0(0.05) = 0$, $1(0.15) = 0.15$, $2(0.30) = 0.60$, $3(0.25) = 0.75$, $4(0.15) = 0.60$, $5(0.07) = 0.35$, $6(0.03) = 0.18$.
>
> Add: $\mu = 0 + 0.15 + 0.60 + 0.75 + 0.60 + 0.35 + 0.18 = 2.63$.
>
> So the model expects 2.63 tickets per hour. No hour ever has 2.63 tickets: the mean is an average over many hours, not a prediction for one.

Two more points. First, the mean need not be the most likely value (here the most likely value is 2, with probability 0.30) and it need not sit in the middle of the table. Second, the same recipe works for values that are negative, such as profits and losses, which matters in decision problems.

> **Worked example 1.3: a game with a loss**
>
> A game costs you 2 dollars if you lose (probability 0.5), pays a net 1 dollar with probability 0.3, and pays a net 5 dollars with probability 0.2. Let $G$ be your net gain. The values are $-2, 1, 5$ with probabilities $0.5, 0.3, 0.2$ (sum 1).
>
> $E[G] = (-2)(0.5) + (1)(0.3) + (5)(0.2) = -1.0 + 0.3 + 1.0 = 0.3$.
>
> On average you gain 0.30 dollars per play, even though half of all plays lose money. The mean says nothing about *how bad* a bad play is; that is the job of the next section.

## 1.4 Variance and standard deviation: how far from the mean?

### The problem

Two help desks can both average 2.63 tickets per hour. One might receive exactly 2 or 3 every hour; the other might alternate between 0 and 6. Staffing the second is much harder. We need a number that measures spread.

### Building it from deviations

The *deviation* of a value from the mean is $x_i - \mu$. We cannot simply average deviations: the positive and negative ones cancel exactly (try it with the table above; the result is always 0). The standard fix is to square each deviation, which makes everything non-negative and punishes large deviations more than small ones, and then take the probability-weighted average.

The **variance** of $X$ is

$$
\sigma^2 = \operatorname{Var}(X) = \sum_i (x_i - \mu)^2\, p_i ,
$$

and the **standard deviation** is its square root,

$$
\sigma = \sqrt{\sigma^2} .
$$

The symbol $\sigma$ (Greek "sigma") is the usual name for the standard deviation. Why take the square root? Because the variance is measured in *squared* units (tickets squared), which nobody can picture, while $\sigma$ is back in tickets, the same unit as $X$ and $\mu$. Roughly speaking, $\sigma$ is the typical distance of $X$ from $\mu$ (the typical distance is not exactly $\sigma$; squaring weights big deviations more).

### The shortcut formula, with proof

Computing deviations row by row is tedious. There is an equivalent formula that needs only $E[X]$ and $E[X^2]$, where $E[X^2] = \sum_i x_i^2 p_i$ is the probability-weighted average of the squared values.

> **Theorem 1.1 (shortcut for the variance)**
>
> For a discrete random variable with mean $\mu$, $\operatorname{Var}(X) = E[X^2] - \mu^2$.

**Proof.** Expand the square inside the definition: $(x_i - \mu)^2 = x_i^2 - 2\mu x_i + \mu^2$. Multiply by $p_i$ and add over $i$:

$$
\sum_i (x_i - \mu)^2 p_i = \sum_i x_i^2 p_i - 2\mu \sum_i x_i p_i + \mu^2 \sum_i p_i .
$$

The three sums on the right are $E[X^2]$, then $\mu$ (by the definition of the mean), then $1$ (the probabilities add to 1). The right-hand side is therefore $E[X^2] - 2\mu \cdot \mu + \mu^2 \cdot 1 = E[X^2] - \mu^2$. ∎

The factors $-2\mu$ and $\mu^2$ come outside the sums because they do not depend on $i$. Notice that the theorem also shows $E[X^2] \ge \mu^2$ always, since a variance cannot be negative.

> **Worked example 1.4: spread of the help-desk count**
>
> Squares of the values: $0, 1, 4, 9, 16, 25, 36$. Multiply by the probabilities: $0, 0.15, 1.20, 2.25, 2.40, 1.75, 1.08$. Add: $E[X^2] = 8.83$.
>
> With $\mu = 2.63$ we get $\mu^2 = 6.9169$, so $\sigma^2 = 8.83 - 6.9169 = 1.9131$ and $\sigma = \sqrt{1.9131} \approx 1.3831$ tickets.
>
> Check with the definition: the weighted squared deviations are $6.9169(0.05) = 0.3458$, $2.6569(0.15) = 0.3985$, $0.3969(0.30) = 0.1191$, $0.1369(0.25) = 0.0342$, $1.8769(0.15) = 0.2815$, $5.6169(0.07) = 0.3932$, $11.3569(0.03) = 0.3407$. Their sum is $1.9131$, the same number.
>
> Reading it: the hourly count typically strays about 1.4 tickets from 2.63. Staffing for exactly 2.63 would leave the desk underprepared for one hour in every few.

> **Worked example 1.5: spread of the game**
>
> For the game of Example 1.3: $E[G^2] = 4(0.5) + 1(0.3) + 25(0.2) = 2 + 0.3 + 5 = 7.3$ and $\mu^2 = 0.09$. So $\operatorname{Var}(G) = 7.21$ and $\sigma = \sqrt{7.21} \approx 2.685$ dollars. The standard deviation is almost nine times the mean: a positive average hides large swings, which is why a decision-maker reports both numbers.

The interactive below lets you build your own table. Drag the bars to change probabilities (the tool rescales them so they always add to 1), and watch the mean marker, the $\pm\sigma$ band and the three readouts react. Try putting all the weight on two extreme values, then on one value, and see what happens to $\sigma$.

<!-- visual:i1-1 -->

### Linear changes (used later)

If the cost of handling tickets is $Y = aX + b$, say a fixed 5 dollars plus 2 dollars per ticket, then $E[Y] = a\mu + b$ and $\operatorname{Var}(Y) = a^2\sigma^2$: adding a constant shifts the mean but not the spread, and scaling by $a$ scales the standard deviation by $|a|$. Exercise 1.4 asks you to prove this from the definitions.

## 1.5 Yes/no trials: the Bernoulli building block

### The problem

Many uncertain counts are really counts of "yeses" among several separate trials: how many of twelve visitors are students, how many of twenty customers use a smartphone, how many of ten parts are faulty. The simplest ingredient is a single trial with two outcomes.

### Definition

A **Bernoulli trial** has exactly two outcomes, called *success* and *failure*. Success is whichever outcome we choose to count, and it does not have to be good news: a faulty part can be the "success". Write $p$ for the probability of success and $q = 1 - p$ for the probability of failure. Let $B$ be the **indicator** of success: $B = 1$ if the trial succeeds, $B = 0$ if it fails. Its table has two rows:

| Value $b$ | 0 | 1 |
|---|---|---|
| Probability | $1 - p$ | $p$ |

### Its mean and variance

$$
E[B] = 0 \cdot (1-p) + 1 \cdot p = p, \qquad E[B^2] = 0^2 (1-p) + 1^2 p = p .
$$

Since $B$ only takes the values 0 and 1, $B^2 = B$, which is why $E[B^2] = p$. By Theorem 1.1,

$$
\operatorname{Var}(B) = E[B^2] - \mu^2 = p - p^2 = p(1-p) .
$$

Numerical check with $p = 0.3$: the table has values 0 and 1 with probabilities 0.7 and 0.3, mean $0.3$, and the deviations are $-0.3$ and $0.7$, so the variance by definition is $0.09(0.7) + 0.49(0.3) = 0.063 + 0.147 = 0.21 = 0.3 \times 0.7$. 

The variance $p(1-p)$ is zero when $p = 0$ or $p = 1$ (no uncertainty at all) and largest at $p = 1/2$, where it equals $1/4$. A fair coin flip is the most uncertain yes/no event. Exercise 1.11 asks you to prove this.

## 1.6 When is a count binomial?

### The problem

Counting successes in several trials is useful only if we can write down the probability table. That is possible when the trials follow a specific pattern. The course asks the question directly: "What assumptions need to be satisfied in order for $X$ to obey a binomial distribution?" (15.060, Homework 1, Question 2a).

### The four conditions

A count $X$ of successes follows a **binomial distribution** when:

1. **A fixed number of trials.** The number of trials $n$ is decided in advance; it does not depend on how the earlier trials turned out.
2. **Two outcomes per trial.** Each trial is a success or a failure, nothing else (or can be reduced to this by grouping outcomes).
3. **The same success probability.** Each trial has the same probability $p$ of success.
4. **Independence.** Knowing the results of some trials tells you nothing about the others.

Then we write $X \sim \text{Bin}(n, p)$, read "$X$ is binomially distributed with $n$ trials and success probability $p$". Identifying the two numbers $n$ and $p$ is the first step in every binomial problem. The count $n$ is the number of things you are examining; the probability $p$ is the chance that *one* of them is a success, under the definition of success you have chosen.

> **Worked example 1.6: naming n and p**
>
> A newsletter finds that 35% of subscribers open a given email. A random group of 9 subscribers is watched. Let $X$ be the number who open it. Then each subscriber is a trial, a success is "opens the email", $n = 9$ and $p = 0.35$. The failure probability is $q = 0.65$.
>
> Had the question been "how many of the 9 do not open it", the success would be "does not open", with $p = 0.65$: the model depends on the event you count, and you must name it.

### Where the assumptions fail

> **Warning: independence and constant p are modelling choices**
>
> The formulas of this chapter are only as good as the four conditions. Three common failures are:
>
> Dependent trials. Twelve members of one household catching the same flu are not independent; the first case makes the others more likely.
>
> A changing probability. If the defect rate of a machine rises as it warms up through the day, then $p$ is not constant across the ten parts.
>
> Sampling without replacement from a small group. Dealing five cards from a deck and counting aces: once an ace has been drawn, the chance of another ace falls. Section 1.11 shows when this matters and when it does not.

For the website visitors of Problem Set 1, where 70% of visitors are college students, the natural reading is: twelve visitors, each a student with probability 0.7, arriving independently of each other. Whether that is reasonable depends on facts the problem does not give (for instance, a class assignment that sends a whole course to the site at the same moment would break independence). Stating the assumption, as the problem asks, is part of the answer.

## 1.7 The binomial probabilities

### Deriving the formula

Take $n = 4$ trials with $p = 0.3$, and let $X$ count the successes. Write S for a success and F for a failure. Each outcome of the four trials is a string such as SFFS. Because the trials are independent, the probability of a string is the product of the probabilities of its letters:

$$
P(\text{SFFS}) = p \cdot q \cdot q \cdot p = p^2 q^2 = 0.3^2 \cdot 0.7^2 = 0.09 \times 0.49 = 0.0441 .
$$

Every string with exactly two S and two F has this same probability, because multiplication does not care about order. How many such strings are there? There are six: SSFF, SFSF, SFFS, FSSF, FSFS, FFSS. So

$$
P(X = 2) = 6 \times 0.0441 = 0.2646 .
$$

Here is the general version. For $n$ trials and $k$ successes, every string with $k$ successes and $n-k$ failures has probability $p^k q^{n-k}$. The number of such strings is the number of ways to choose which $k$ of the $n$ positions hold the successes, written

$$
\binom{n}{k} = \frac{n!}{k!\,(n-k)!},
$$

read "$n$ choose $k$". The factorial $n! = n(n-1)(n-2)\cdots 2 \cdot 1$ is the product of the whole numbers from $n$ down to 1, with $0! = 1$ by convention. (Why the formula counts correctly: number the positions $1, \ldots, n$. Writing them in some order and declaring the first $k$ written to be the successes can be done in $n!$ ways. But the same set of success positions arises from every reshuffling of the $k$ success positions among themselves ($k!$ ways) and of the $n-k$ failure positions among themselves ($(n-k)!$ ways), so each set is counted $k!\,(n-k)!$ times; dividing gives the number of distinct sets.) For $n = 4$, $k = 2$ we get $\binom{4}{2} = 24/(2 \cdot 2) = 6$, matching the list.

> **Binomial probability formula**
>
> If $X \sim \text{Bin}(n, p)$ and $q = 1 - p$, then for $k = 0, 1, \ldots, n$: $P(X = k) = \binom{n}{k}\, p^k\, q^{\,n-k}$.

Notice that $X$ can only take the values $0, 1, \ldots, n$. In particular, the "seven or more tickets cannot happen" assumption of the help-desk table is exactly true here: a count of successes among $n$ trials cannot exceed $n$.

> **Worked example 1.7: the full table for four trials**
>
> $n = 4$, $p = 0.3$, $q = 0.7$. The binomial coefficients are $\binom{4}{0} = 1$, $\binom{4}{1} = 4$, $\binom{4}{2} = 6$, $\binom{4}{3} = 4$, $\binom{4}{4} = 1$.
>
> $P(X=0) = 0.7^4 = 0.2401$.
>
> $P(X=1) = 4(0.3)(0.7^3) = 4(0.3)(0.343) = 0.4116$.
>
> $P(X=2) = 6(0.09)(0.49) = 0.2646$.
>
> $P(X=3) = 4(0.027)(0.7) = 0.0756$.
>
> $P(X=4) = 0.3^4 = 0.0081$.
>
> Check: $0.2401 + 0.4116 + 0.2646 + 0.0756 + 0.0081 = 1.0000$. The probabilities of all the strings, grouped by their number of successes, account for everything.

The figure shows all sixteen strings as small squares, grouped by their number of successes, next to the bar chart they produce. Notice that the group with two successes contains six strings of the *same* height, and that this single fact (a multiplicity times a common probability) is the whole formula.

<!-- visual:f1-2 -->

### Does the table always sum to 1?

The binomial theorem states that $(p + q)^n = \sum_{k=0}^{n} \binom{n}{k} p^k q^{n-k}$. Since $p + q = 1$, the sum of the binomial probabilities is $1^n = 1$. So the formula always gives a legitimate distribution; Exercise 1.10 asks for details.

## 1.8 Ranges, "or fewer" and complements

### Questions beyond "exactly k"

Real questions are rarely about a single value. The Problem Set asks for the probability that "between 12 and 14" of twenty consumers are of one type, and that "3 or fewer" are of another (15.060, Homework 1, Question 3b and 3c). Each is a sum of binomial probabilities, using the same rule as in Section 1.2: add the probabilities of the values included. Three phrasings recur:

- "Exactly $k$": $P(X = k)$, one term.
- "Between $a$ and $b$" (inclusive): $P(a \le X \le b) = \sum_{k=a}^{b} P(X = k)$, so $b - a + 1$ terms.
- "$k$ or fewer" or "at most $k$": $P(X \le k) = \sum_{j=0}^{k} P(X = j)$, called the **cumulative probability**. "At least $k$" is $P(X \ge k)$, the sum from $k$ up to $n$.

### Complements save work

The **complement** of an event is the event that it does not happen. Since an event and its complement cover every possibility exactly once, $P(\text{event}) = 1 - P(\text{complement})$. In terms of $X$: $P(X \ge k) = 1 - P(X \le k - 1)$. Choose whichever side has fewer terms. For example, "at least one faulty part among ten" would need ten terms directly, but the complement "no faulty parts" is a single term.

> **Worked example 1.8: a batch of ten parts**
>
> A machine makes a faulty part with probability $p = 0.2$ each time, independently. Let $X$ be the number of faulty parts among the next $n = 10$, so $X \sim \text{Bin}(10, 0.2)$, $q = 0.8$.
>
> The first terms: $P(X = 0) = 0.8^{10} = 0.1074$. $P(X = 1) = 10(0.2)(0.8^9) = 2(0.134218) = 0.2684$. $P(X = 2) = 45(0.04)(0.8^8) = 1.8(0.167772) = 0.3020$.
>
> At most two faulty: $P(X \le 2) = 0.1074 + 0.2684 + 0.3020 = 0.6778$.
>
> At least three faulty, by complement: $P(X \ge 3) = 1 - 0.6778 = 0.3222$. Doing it directly would need eight terms.
>
> Between 2 and 4 faulty: we also need $P(X = 3) = 120(0.008)(0.8^7) = 0.96(0.209715) = 0.2013$ and $P(X = 4) = 210(0.0016)(0.8^6) = 0.336(0.262144) = 0.0881$. Then $P(2 \le X \le 4) = 0.3020 + 0.2013 + 0.0881 = 0.5914$.
>
> At least one faulty: $P(X \ge 1) = 1 - P(X = 0) = 1 - 0.1074 = 0.8926$.

Ranges also reveal the *shape* of a binomial distribution. For $n = 10$ and $p = 0.2$ the probabilities rise to a peak at 2 and then fall away, with a long right tail, because successes are rare. When $p$ is near 0.5 the shape is symmetric; when $p$ is large the tail goes the other way. The interactive below shows this. Move $n$ and $p$, choose a range with the two range controls, and watch the shaded bars and the probability readout. Try $n = 20$, $p = 0.38$ and the range 7 to 7, then widen it, then set $p = 0.5$ and see the symmetry.

<!-- visual:i1-2 -->

> **Warning: the direction of "at most" and the endpoints**
>
> $P(X \le 3)$ includes the value 3; $P(X < 3)$ does not. In a table of cumulative probabilities (or a spreadsheet function) check whether the function returns "up to and including $k$". A spreadsheet's binomial function typically offers both the single-value and cumulative versions, selected by a flag. Check that the numbers match your hand calculation for a small case before trusting a large one.

## 1.9 The mean and standard deviation of a binomial count

### The problem

Using the table of Section 1.2 for a binomial would need up to $n + 1$ rows and a long sum, yet the course asks for "the expected number of visitors (of the twelve) who are college students" and the standard deviation (15.060, Homework 1, Question 2d). There is a short formula.

### The result

> **Theorem 1.2 (mean and variance of a binomial)**
>
> If $X \sim \text{Bin}(n, p)$ then $E[X] = np$ and $\operatorname{Var}(X) = np(1-p)$, so the standard deviation is $\sigma = \sqrt{np(1-p)}$.

### Why it is true

Define one indicator $B_i$ for each trial: $B_i = 1$ if trial $i$ is a success and $0$ otherwise. The count is the sum of the indicators,

$$
X = B_1 + B_2 + \cdots + B_n ,
$$

because every success contributes exactly one to the total. Each $B_i$ is a Bernoulli variable with mean $p$ and variance $p(1-p)$ (Section 1.5).

*The mean.* The expected value of a sum is the sum of the expected values. (For a sum of two variables this follows by writing $E[B_1 + B_2]$ as a double sum over a joint table and splitting it into two parts, each of which reduces to a single-variable sum. The same argument works for any number of terms and does not need independence.) Hence $E[X] = p + p + \cdots + p = np$.

*The variance.* Write $d_i = B_i - p$ for the deviation of trial $i$. Then $X - np = d_1 + \cdots + d_n$ and, squaring,

$$
(X - np)^2 = \sum_i d_i^2 + \sum_{i \ne j} d_i d_j .
$$

Take expected values. $E[d_i^2] = \operatorname{Var}(B_i) = p(1-p)$. For two different trials, independence means that the joint probability of any pair of outcomes is the product of the separate probabilities, so $E[d_i d_j] = E[d_i]\,E[d_j] = 0 \cdot 0 = 0$ (each deviation has mean $E[B_i] - p = 0$). Only the diagonal terms survive and $\operatorname{Var}(X) = n\,p(1-p)$. ∎

Independence is used for the variance, and only there. If the trials were positively dependent (as in the household flu example) the cross terms would be positive and the spread would be larger than $np(1-p)$.

### A numerical check

For $n = 4$, $p = 0.3$ (Worked example 1.7) the formula says $\mu = 1.2$. From the table directly: $0(0.2401) + 1(0.4116) + 2(0.2646) + 3(0.0756) + 4(0.0081) = 0.4116 + 0.5292 + 0.2268 + 0.0324 = 1.2$. For the variance, $E[X^2] = 0.4116 + 4(0.2646) + 9(0.0756) + 16(0.0081) = 0.4116 + 1.0584 + 0.6804 + 0.1296 = 2.28$, so $\sigma^2 = 2.28 - 1.44 = 0.84$, and the formula gives $4(0.3)(0.7) = 0.84$.

> **Worked example 1.9: mean and standard deviation for a large count**
>
> A route planner expects each of 40 deliveries to be late with probability $p = 0.25$, independently. Let $X$ be the number of late deliveries, $X \sim \text{Bin}(40, 0.25)$.
>
> $E[X] = 40 \times 0.25 = 10$. $\operatorname{Var}(X) = 40 \times 0.25 \times 0.75 = 7.5$, so $\sigma = \sqrt{7.5} \approx 2.739$.
>
> Interpretation: on a typical day about 10 deliveries are late, give or take about 3. A day with 16 late deliveries would be more than two standard deviations above the mean ($10 + 2 \times 2.739 = 15.48$), unusual enough to deserve a look at whether the assumptions still hold.

Note that the mean grows in proportion to $n$ but the standard deviation grows only like $\sqrt{n}$. Relative to its mean, the count becomes steadier as $n$ grows: $\sigma/\mu = \sqrt{(1-p)/(np)}$. Exercise 1.16 gives numbers; this effect is why large samples are informative.

## 1.10 Complements and recasting a segment

### The problem

Consumers are split into two segments, "smartphone" and "desktop", and the regulator draws a random sample (15.060, Homework 1, Question 3). One question asks about the smartphone count, another about the desktop count. These are two descriptions of the same sample, so there should be a precise link between them.

### Recasting

If a fraction $p$ of the population is in one segment, the remaining $1 - p$ is in the other, because every consumer is in exactly one segment. Choose a sample of $n$. Let $S$ be the number in the first segment and $D$ the number in the second. Every sampled person is in one or the other, so

$$
D = n - S .
$$

If the draws satisfy the binomial conditions, $S \sim \text{Bin}(n, p)$ and also $D \sim \text{Bin}(n, 1-p)$: the same trials, with the other outcome called "success". The probabilities match through

$$
P(D = k) = P(S = n - k) .
$$

You can check this algebraically. $P(D = k) = \binom{n}{k} (1-p)^k p^{\,n-k}$, and $P(S = n-k) = \binom{n}{n-k} p^{\,n-k} (1-p)^{k}$. The two expressions agree because $\binom{n}{k} = \binom{n}{n-k}$: choosing which $k$ people are in the second segment is the same as choosing which $n-k$ are in the first. The same relation turns ranges into ranges: "between 12 and 14 desktop consumers among 20" is the same event as "between 6 and 8 smartphone consumers".

> **Worked example 1.10: mobile and desktop visitors**
>
> A site finds that 45% of its sessions are mobile and 55% desktop. Take 15 sessions at random; $S$ is the number of mobile sessions, so $S \sim \text{Bin}(15, 0.45)$, and $D = 15 - S \sim \text{Bin}(15, 0.55)$.
>
> Probability that exactly 6 are mobile: $P(S = 6) = \binom{15}{6}(0.45)^6(0.55)^9 = 5005 \times 0.0083038 \times 0.004605 \approx 0.1914$ (the three factors are 5005, $0.45^6 \approx 0.00830377$ and $0.55^9 \approx 0.004605$; the product is $0.1914$).
>
> The same event is "exactly 9 are desktop": $P(D = 9) = \binom{15}{9}(0.55)^9(0.45)^6$. Since $\binom{15}{9} = \binom{15}{6} = 5005$, it has the very same factors, hence the same value 0.1914.
>
> Means: $E[S] = 15(0.45) = 6.75$ and $E[D] = 15(0.55) = 8.25$, adding to 15. Standard deviations: $\sqrt{15(0.45)(0.55)}$ for both, because $p(1-p)$ is the same whichever segment is called "success". Both are $\approx 1.927$.

<!-- visual:f1-3 -->

The figure draws the two distributions on one axis, $S$ for $k = 0, \ldots, 15$ and $D$ for the same $k$. Each is the mirror image of the other about $k = 7.5$ (half of $n$). Notice that the tall bar at $k = 6$ in $S$ is matched by an equally tall bar at $k = 9$ in $D$.

> **Key idea: you may count either segment**
>
> When a question is about "$k$ or fewer of one type", you may count the other type instead. The question "3 or fewer desktop consumers out of 20" at the 62% desktop share is a statement about a rare event (at most 3 of 20 when you expect about 12), and counting smartphone consumers instead makes it "17 or more smartphone consumers", with the same value. It does not make the arithmetic easier by itself, but it shows quickly whether the answer should be tiny.

## 1.11 Application: sampling customers for an investigation

### The real problem

The regulator in Problem Set 1 chooses a random sample of 20 customers from the retailer's customer base, of whom 38% are smartphone consumers, and the sample is to represent the whole base. The questions of Section 1.8 then become the answer to a practical question: how many smartphone consumers should the investigators expect among the 20, and how far from that figure is it normal to be? The binomial model gives $\mu = 20 \times 0.38 = 7.6$ and $\sigma = \sqrt{20 \times 0.38 \times 0.62} \approx 2.171$. So the sample will typically contain between roughly 5 and 10 smartphone consumers, and seeing 7 is entirely unremarkable. Applying the formula: $P(S = 7) = \binom{20}{7}(0.38)^7(0.62)^{13} \approx 0.1774$.

Why is the binomial model justified here? A sample of 20 is a fixed number of trials; each customer is in one segment or the other; the probability of being a smartphone consumer is 0.38 for a customer picked at random; and the customers are *approximately* independent, because the base is huge compared with the sample. The word "approximately" matters.

### Beyond the course: when sampling without replacement matters

Picking 20 different customers means that once someone is chosen, they cannot be chosen again. This is sampling **without replacement**, and strictly it is not binomial: if the customer base had only 50 people, 19 of them smartphone consumers, then after drawing a smartphone consumer the chance that the next person is one drops to $18/49$. The exact distribution for this situation is the *hypergeometric*, which is not needed in the course. We use it here only to see how large the error of the binomial model is.

With a base of 50 (19 smartphone) and a sample of 20, the exact probability of exactly 7 smartphone consumers is

$$
\frac{\binom{19}{7}\binom{31}{13}}{\binom{50}{20}} \approx 0.2205,
$$

against the binomial value 0.1774: the binomial answer is about 20% too small. With a base of 5000 (1900 smartphone) and the same sample, the exact value is about 0.1777, and the binomial value 0.1774 is off by less than 0.2%.

> **Rule of thumb (not a theorem)**
>
> If the sample is a small fraction of the population (many practitioners use "under about 5 to 10 percent"), treating the draws as independent with a constant $p$ is a good approximation. For a sample that is a large fraction of a small group, use the exact hypergeometric formula.

<!-- visual:f1-4 -->

The figure compares the three distributions for $P(S = k)$ across $k$: the binomial and the two exact versions. Notice that the small-population version is visibly narrower (because drawing a large part of a small group leaves less room to vary), while the large-population version lies on top of the binomial.

> **Worked example 1.11: how unusual is a surprising sample?**
>
> Suppose an investigator draws 20 customers from a large base with 38% smartphone consumers and finds none who use a smartphone. Under the model, $P(S = 0) = 0.62^{20}$. Taking logarithms, $20 \ln 0.62 = 20(-0.4780) = -9.560$, so the probability is $e^{-9.560} \approx 7.0 \times 10^{-5}$. That is about 1 chance in 14,000. Either something unusual happened or the 38% figure, or the randomness of the sample, is wrong. This reasoning, comparing an observation with what a model says is plausible, is the idea behind statistical inference, which later chapters use again.

## 1.12 Exercises

1. **(Concept)** Which of these are valid probability tables? (A) values 0, 1, 2 with probabilities 0.5, 0.3, 0.3. (B) values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. (C) values 0, 1, 2 with probabilities 0.6, $-0.1$, 0.5. (D) values 1, 2, 3 with probabilities 0.25, 0.25, 0.25. Say which rule each invalid table breaks.
2. **(Computation)** (Adapted from Problem Set 1, Question 1.) The number $X$ of items in a customer's basket has the table: 1 item 0.10, 2 items 0.25, 3 items 0.30, 4 items 0.20, 5 items 0.10, 6 items 0.05. (a) Find $P(2 \le X \le 4)$, $P(X \ge 5)$ and $P(X > 3)$. (b) Find the mean, variance and standard deviation.
3. **(Computation)** An investment returns a net $-3$ (thousand dollars) with probability 0.2, 0 with probability 0.5 and $+4$ with probability 0.3. Find the mean, variance and standard deviation of the return. Explain in a sentence why the mean alone would be a poor summary.
4. **(Proof and application)** (a) Prove that if $Y = aX + b$ then $E[Y] = a\mu + b$ and $\operatorname{Var}(Y) = a^2\sigma^2$. (b) Handling a basket costs 2 dollars per item plus a fixed 5 dollars, so $Y = 2X + 5$ for the $X$ of Exercise 2. Find the mean and standard deviation of $Y$.
5. **(Concept)** Decide whether a binomial model is reasonable, and if not, which condition fails. (a) The number of heads in 20 tosses of a fair coin. (b) The number of aces in a hand of 5 cards dealt from one shuffled deck. (c) The number of defective parts among 50 produced by a machine whose defect rate rises steadily through the day. (d) The number of 10 members of one household who catch a flu that spreads inside the home. (e) The number of tosses of a fair coin needed before the first head.
6. **(Computation)** Write the full probability table for $X \sim \text{Bin}(6, 0.5)$ using the formula, check that it sums to 1, and find $P(X \ge 5)$, the mean and the standard deviation.
7. **(Computation)** A part is faulty with probability 0.15, independently. Among 10 parts, find the probability of no faulty parts, of at most 2 faulty parts, and of at least 1 faulty part.
8. **(Computation)** (Adapted from Problem Set 1, Question 2.) 60% of the visitors to a site are students. Twelve is replaced here by fifteen visitors. (a) State the assumptions and the values of $n$ and $p$. (b) Find the probability that exactly 9 are students. (c) Find the probability that between 8 and 10 inclusive are students. (d) Find the mean and standard deviation of the number of students.
9. **(Application)** (Adapted from Problem Set 1, Question 3.) 41% of a company's subscribers are on the annual plan and 59% are on the monthly plan. Sample 25 subscribers at random. (a) Find the probability that exactly 10 are on the annual plan. (b) Find the probability that between 14 and 16 inclusive are on the monthly plan, by using the annual count. (c) Find the mean and standard deviation of the number of monthly subscribers.
10. **(Proof)** (a) Use the binomial theorem to show that the probabilities of $\text{Bin}(n, p)$ add to 1. (b) Prove $E[X] = np$ directly from the definition $E[X] = \sum k \binom{n}{k} p^k q^{n-k}$, using $k\binom{n}{k} = n\binom{n-1}{k-1}$. Check with $n = 4$, $p = 0.3$.
11. **(Proof)** Show that $p(1-p) = \tfrac14 - (p - \tfrac12)^2$, conclude that the Bernoulli variance is largest at $p = \tfrac12$, and find the largest possible standard deviation of a $\text{Bin}(100, p)$ count.
12. **(Application)** A buyer accepts a lot of 20 items when at most 1 item is faulty. Find the probability of acceptance if each item is faulty independently with probability (a) 0.05 and (b) 0.15. Comment on what the two numbers say about this inspection rule.
13. **(Application)** (Adapted from Problem Set 1, Question 3.) A base has 50 customers, 19 of them smartphone consumers (38%). A sample of 20 is drawn without replacement. (a) Write the exact probability that exactly 7 are smartphone consumers. (b) Compare with the binomial value for $\text{Bin}(20, 0.38)$ and explain the difference. (c) Which condition of Section 1.6 does the exact situation violate?
14. **(Concept and derivation)** Show that for $X \sim \text{Bin}(n, p)$ the ratio $P(X = k)/P(X = k-1) = \dfrac{(n-k+1)\,p}{k\,q}$, and use it to find the most likely value of $X$ for $n = 20$, $p = 0.38$. Compare with the mean.
15. **(Application)** An airline sells 12 tickets for 11 seats; each passenger independently turns up with probability 0.9. (a) Find the probability that somebody is left without a seat. (b) Find the mean and standard deviation of the number who turn up. (c) Repeat (a) if 13 tickets are sold.
16. **(Concept)** For $p = 0.3$ compute $\sigma/\mu$ for $n = 10$ and $n = 1000$. By what factor does it change, and why?

### Solutions

> **Solution 1.1**
>
> (A) fails the sum rule: $0.5 + 0.3 + 0.3 = 1.1 > 1$. (B) is valid: entries in $[0, 1]$ and $0.2 + 0.5 + 0.3 = 1$. (C) fails the first rule: $-0.1$ is negative (the sum, $0.6 - 0.1 + 0.5 = 1$, is fine, which shows that the sum rule alone is not enough). (D) sums to $0.75$: a quarter of the probability is missing.

> **Solution 1.2**
>
> (a) $P(2 \le X \le 4) = 0.25 + 0.30 + 0.20 = 0.75$. $P(X \ge 5) = 0.10 + 0.05 = 0.15$. $P(X > 3) = P(4) + P(5) + P(6) = 0.20 + 0.10 + 0.05 = 0.35$.
>
> (b) $\mu = 1(0.10) + 2(0.25) + 3(0.30) + 4(0.20) + 5(0.10) + 6(0.05) = 0.1 + 0.5 + 0.9 + 0.8 + 0.5 + 0.3 = 3.1$. $E[X^2] = 1(0.10) + 4(0.25) + 9(0.30) + 16(0.20) + 25(0.10) + 36(0.05) = 0.1 + 1 + 2.7 + 3.2 + 2.5 + 1.8 = 11.3$. $\sigma^2 = 11.3 - 3.1^2 = 11.3 - 9.61 = 1.69$ and $\sigma = 1.3$.

> **Solution 1.3**
>
> $\mu = (-3)(0.2) + 0(0.5) + 4(0.3) = -0.6 + 0 + 1.2 = 0.6$. $E[R^2] = 9(0.2) + 0 + 16(0.3) = 1.8 + 4.8 = 6.6$. $\sigma^2 = 6.6 - 0.36 = 6.24$, $\sigma = \sqrt{6.24} \approx 2.498$.
>
> The mean is a gain of 600 dollars, but the standard deviation is about 2,498 dollars: the return may well be a loss (probability 0.2 of losing 3,000). The mean ignores that risk.

> **Solution 1.4**
>
> (a) $E[aX + b] = \sum (a x_i + b) p_i = a\sum x_i p_i + b\sum p_i = a\mu + b$. The deviation of $Y$ from its mean is $(ax_i + b) - (a\mu + b) = a(x_i - \mu)$, so $\operatorname{Var}(Y) = \sum a^2 (x_i - \mu)^2 p_i = a^2 \sigma^2$.
>
> (b) $E[Y] = 2(3.1) + 5 = 11.2$ dollars. $\operatorname{Var}(Y) = 4(1.69) = 6.76$, so the standard deviation is $2 \times 1.3 = 2.6$ dollars.

> **Solution 1.5**
>
> (a) Binomial: $n = 20$, $p = 0.5$, independent tosses. (b) Not binomial: dealing without replacement, so the draws are dependent: the chance that the next card is an ace depends on which cards have already been dealt (condition 4; the conditional $p$ is not constant either). (c) Not binomial: $p$ is not constant (condition 3). (d) Not binomial: the members are dependent (condition 4). (e) Not binomial: the number of trials is not fixed in advance (condition 1); this count follows a different (geometric) pattern.

> **Solution 1.6**
>
> The coefficients $\binom{6}{k}$ are $1, 6, 15, 20, 15, 6, 1$ and $p^k q^{6-k} = 0.5^6 = 1/64$ for all $k$. So $P(X = k) = 1/64, 6/64, 15/64, 20/64, 15/64, 6/64, 1/64$, which sum to $64/64 = 1$.
>
> $P(X \ge 5) = 6/64 + 1/64 = 7/64 \approx 0.1094$. Mean $= 6(0.5) = 3$, variance $= 6(0.5)(0.5) = 1.5$, $\sigma = \sqrt{1.5} \approx 1.2247$.

> **Solution 1.7**
>
> $X \sim \text{Bin}(10, 0.15)$, $q = 0.85$. $P(X = 0) = 0.85^{10} \approx 0.1969$. $P(X = 1) = 10(0.15)(0.85^9) = 1.5(0.231617) \approx 0.3474$. $P(X = 2) = 45(0.0225)(0.85^8) = 1.0125(0.272491) \approx 0.2759$.
>
> At most 2: $0.1969 + 0.3474 + 0.2759 = 0.8202$. At least 1: $1 - 0.1969 = 0.8031$.

> **Solution 1.8**
>
> (a) Fifteen visitors (fixed $n$), each a student or not, each a student with the same probability, and arriving independently of each other (no group of classmates visiting together). $n = 15$, $p = 0.6$, $q = 0.4$.
>
> (b) $P(X = 9) = \binom{15}{9}(0.6)^9(0.4)^6 = 5005 \times 0.010078 \times 0.004096 \approx 0.2066$.
>
> (c) $P(X = 8) = 6435(0.6^8)(0.4^7) = 6435(0.016796)(0.0016384) \approx 0.1771$ and $P(X = 10) = 3003(0.6^{10})(0.4^5) = 3003(0.0060466)(0.01024) \approx 0.1859$. The sum is $0.1771 + 0.2066 + 0.1859 = 0.5696$.
>
> (d) $\mu = 15(0.6) = 9$ and $\sigma = \sqrt{15(0.6)(0.4)} = \sqrt{3.6} \approx 1.897$.

> **Solution 1.9**
>
> Let $A$ be the number on the annual plan, $A \sim \text{Bin}(25, 0.41)$, and $M = 25 - A \sim \text{Bin}(25, 0.59)$.
>
> (a) $P(A = 10) = \binom{25}{10}(0.41)^{10}(0.59)^{15} = 3{,}268{,}760 \times (0.41)^{10} \times (0.59)^{15} \approx 0.1603$.
>
> (b) $14 \le M \le 16$ is the same event as $9 \le A \le 11$ (since $A = 25 - M$). $P(9) + P(10) + P(11)$ computed from the formula is $\approx 0.4564$. Computing the three monthly terms $P(M = 14) + P(M = 15) + P(M = 16)$ gives the same total, as it must.
>
> (c) $E[M] = 25(0.59) = 14.75$. $\sigma = \sqrt{25(0.59)(0.41)} = \sqrt{6.0475} \approx 2.459$.

> **Solution 1.10**
>
> (a) By the binomial theorem $(p + q)^n = \sum_{k=0}^n \binom{n}{k} p^k q^{n-k}$. The left side is $1^n = 1$, and the right side is the sum of all the binomial probabilities.
>
> (b) For $k \ge 1$, $k\binom{n}{k} = k\,\dfrac{n!}{k!(n-k)!} = \dfrac{n!}{(k-1)!(n-k)!} = n\binom{n-1}{k-1}$. The $k = 0$ term of $E[X]$ is zero. Therefore
>
> $E[X] = \sum_{k=1}^{n} n \binom{n-1}{k-1} p^k q^{n-k} = np \sum_{k=1}^{n} \binom{n-1}{k-1} p^{k-1} q^{(n-1)-(k-1)}$.
>
> Putting $j = k - 1$, the sum becomes $\sum_{j=0}^{n-1} \binom{n-1}{j} p^j q^{n-1-j} = (p+q)^{n-1} = 1$. So $E[X] = np$.
>
> Check, $n = 4$, $p = 0.3$: $E[X] = 1.2$ both from the table (Section 1.9) and from $np = 1.2$.

> **Solution 1.11**
>
> Expand: $\tfrac14 - (p - \tfrac12)^2 = \tfrac14 - p^2 + p - \tfrac14 = p - p^2 = p(1-p)$. A square is never negative, so $p(1-p) \le \tfrac14$, with equality only when $p = \tfrac12$.
>
> For $\text{Bin}(100, p)$ the variance is $100\,p(1-p) \le 25$, so $\sigma \le 5$, attained at $p = 0.5$.

> **Solution 1.12**
>
> $X \sim \text{Bin}(20, p)$ and acceptance means $X \le 1$, so $P(\text{accept}) = (1-p)^{20} + 20p(1-p)^{19}$.
>
> (a) $p = 0.05$: $0.95^{20} = 0.3585$, $20(0.05)(0.95^{19}) = 0.3774$. Sum $\approx 0.7358$.
>
> (b) $p = 0.15$: $0.85^{20} = 0.0388$, $20(0.15)(0.85^{19}) = 3(0.0456) = 0.1368$. Sum $\approx 0.1756$.
>
> The rule accepts a good lot (5% faulty) only about 74% of the time, so it rejects a good lot more than a quarter of the time, and it still accepts a poor lot (15% faulty) about 18% of the time. A small sample cannot separate the two cases cleanly.

> **Solution 1.13**
>
> (a) Choose 7 of the 19 smartphone consumers and 13 of the 31 others, out of all ways to choose 20 of 50: $\dfrac{\binom{19}{7}\binom{31}{13}}{\binom{50}{20}} \approx 0.2205$.
>
> (b) The binomial value is $\binom{20}{7}(0.38)^7(0.62)^{13} \approx 0.1774$. The exact value is larger because the sample is a large part (40%) of a small group. Once smartphone consumers are drawn, fewer remain to be drawn, which makes the count cluster more tightly around its mean, so the central values (near 7.6) get more probability. The standard deviations show it: exact $\approx 1.698$, binomial $\approx 2.171$.
>
> (c) Independence and constant $p$: after each draw the composition of the remaining customers changes.

> **Solution 1.14**
>
> $\dfrac{P(k)}{P(k-1)} = \dfrac{\binom{n}{k}p^k q^{n-k}}{\binom{n}{k-1}p^{k-1}q^{n-k+1}} = \dfrac{\binom{n}{k}}{\binom{n}{k-1}}\cdot\dfrac{p}{q}$, and $\dbinom{n}{k}\Big/\dbinom{n}{k-1} = \dfrac{(k-1)!(n-k+1)!}{k!(n-k)!} = \dfrac{n-k+1}{k}$. This gives the stated ratio.
>
> The probabilities rise while the ratio exceeds 1 and fall once it is below 1. For $n = 20$, $p = 0.38$, $q = 0.62$: at $k = 7$ the ratio is $14(0.38)/(7 \times 0.62) = 5.32/4.34 \approx 1.226 > 1$, so $P(7) > P(6)$; at $k = 8$ it is $13(0.38)/(8 \times 0.62) = 4.94/4.96 \approx 0.996 < 1$, so $P(8) < P(7)$. The most likely value is 7 ($P(7) \approx 0.1774$ against $P(8) \approx 0.1767$ and $P(6) \approx 0.1447$). The mean is 7.6: the most likely value is near, but not equal to, the mean.

> **Solution 1.15**
>
> (a) Somebody is left without a seat when all 12 turn up: $0.9^{12} \approx 0.2824$.
>
> (b) $E = 12(0.9) = 10.8$ and $\sigma = \sqrt{12(0.9)(0.1)} = \sqrt{1.08} \approx 1.039$.
>
> (c) With 13 tickets, more than 11 show up when 12 or 13 do: $P(12) = 13(0.9^{12})(0.1) = 13(0.28243)(0.1) \approx 0.3672$ and $P(13) = 0.9^{13} \approx 0.2542$, total $\approx 0.6213$.

> **Solution 1.16**
>
> $\mu = np$ and $\sigma = \sqrt{np(1-p)}$, so $\sigma/\mu = \sqrt{(1-p)/(np)} = \sqrt{0.7/(0.3n)}$. For $n = 10$: $\sqrt{0.7/3} \approx 0.4830$. For $n = 1000$: $\sqrt{0.7/300} \approx 0.04830$. The ratio falls by a factor of 10, because $n$ grew by a factor of 100 and the ratio depends on $1/\sqrt{n}$. The count is proportionally much steadier when it is built from many trials.

## 1.13 Summary

A discrete random variable is described completely by a probability table: possible values $x_i$ with probabilities $p_i \ge 0$ that sum to 1. Probabilities of ranges are sums of rows, and a complement can save work. The mean $\mu = \sum x_i p_i$ locates the distribution; the variance $\sigma^2 = \sum (x_i - \mu)^2 p_i = E[X^2] - \mu^2$ and its square root $\sigma$ measure spread in the original units. A count of successes in $n$ independent trials with a common probability $p$ is binomial, with $P(X = k) = \binom{n}{k}p^k q^{n-k}$, mean $np$ and standard deviation $\sqrt{np(1-p)}$. The binomial model is a statement about the world: check the four conditions before using it, because the arithmetic will not.

- A table is valid when entries are in $[0, 1]$ and sum to 1.
- $P(a \le X \le b)$ is a sum of rows; $P(X \ge k) = 1 - P(X \le k-1)$.
- $\operatorname{Var}(X) = E[X^2] - \mu^2$; $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$.
- Binomial: fixed $n$, two outcomes, constant $p$, independence. Name $n$ and $p$ first.
- $P(D = k) = P(S = n - k)$ when $D = n - S$ counts the other segment.
- Sampling without replacement from a small group breaks independence; the binomial is a good approximation only when the sample is a small share of the population.

## Sources

- MIT OpenCourseWare, 15.060 Data, Models, and Decisions, Fall 2014. Course page: [15.060 on MIT OpenCourseWare](https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/)
- 15.060 Homework 1 (Problem Set 1), Questions 1 to 3: probability table for website hits, binomial modelling of website visitors, and a smartphone/desktop sample. The framing, the questions and the structure of Sections 1.2, 1.6 to 1.11 follow these; all numbers in worked examples are original. Exercises 2, 8, 9 and 13 are adapted from Problem Set 1, with changed numbers or settings.
- 15.060 lecture summary for Session 3, Discrete Probability Distributions (course lecture-summaries page), for the course's statement of aims.
- Beyond the course (author-created, clearly marked): the hypergeometric comparison in Section 1.11, the proofs in Section 1.9 and Exercises 1.10, 1.11 and 1.14, and the application exercises 1.12, 1.15 and 1.16.
