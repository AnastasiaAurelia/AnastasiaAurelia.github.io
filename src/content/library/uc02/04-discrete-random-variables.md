## 4.1 A number for every outcome

A game-show host rolls two fair four-sided dice and pays you the *smaller* of the two numbers in dollars. A software team keeps rerunning a flaky test until it passes and wants to know how many runs to budget. A bus company wants the number of students on the bus that a randomly chosen student rides. In each case the experiment has a perfectly good sample space and probability law from Chapters 1 and 2, but the question being asked is about a *number* that depends on the outcome: the smaller die, the count of runs, the head count of a bus.

Chapters 1 and 2 let you compute the probability of any single event. Questions about numbers need more. You want to ask for the whole pattern of how likely each value is, for a typical value, for how spread out the values are, and for how two such numbers move together. This chapter builds exactly those tools, following Lectures 5, 6 and 7 of MIT 6.041SC (Tsitsiklis), together with their recitations, tutorials and problem sets.

The plan is in four steps. First we define a **random variable** as a function that attaches a number to each outcome, and the **probability mass function** (PMF) that records how likely each number is. Second we meet the standard families (Bernoulli, binomial, geometric, uniform, and the Poisson as a limit) that appear again and again. Third we summarise a PMF by two numbers, the **expectation** (its centre) and the **variance** (its spread), and learn the rules for computing them quickly. Fourth we study several random variables at once through **joint PMFs**, conditioning, and independence. Along the way we meet some of the most useful tricks in elementary probability: splitting a count into indicator variables, using memorylessness, and the surprising bias that comes from sampling people instead of buses.

Throughout, $\Omega$ is the sample space and $P$ the probability law of Chapter 1. Chapter 2 provides the language of conditioning and independence that we reuse here. Chapter 3 provides counting formulas, in particular the binomial coefficient $\binom{n}{k}$, the number of ways to choose $k$ items out of $n$.

## 4.2 Random variables are functions

### The idea

Suppose you roll a fair four-sided die twice. The sample space has 16 outcomes, written as pairs $(f, s)$ where $f$ is the first roll and $s$ the second. The outcome is the whole pair. But you might care only about the smaller of the two numbers, $\min(f, s)$. This rule takes the pair $(3, 1)$ to the number $1$, and the pair $(2, 4)$ to the number $2$. Each outcome gets exactly one number.

> **Definition: random variable**
>
> A **random variable** is a function $X$ from the sample space $\Omega$ to the real numbers: for each outcome $\omega$ in $\Omega$ it produces a number $X(\omega)$. It is **discrete** if it can take only finitely many values, or a countably infinite list of values (for example $1, 2, 3, \dots$).

Two points deserve attention, because the name is misleading. A random variable is *not* a variable in the algebra sense, and it is not itself random. It is a fixed rule. The randomness lives in the choice of outcome $\omega$, which the probability law $P$ governs. The lecture slides put it simply: a random variable is an assignment of a number to every possible outcome, and mathematically a function from $\Omega$ to the reals (Lecture 5).

**Notation.** We write random variables as capital letters ($X$, $Y$, $N$) and the numerical values they take as lowercase letters ($x$, $y$, $n$). The expression $X = x$ is therefore a statement that the random variable $X$ equals the particular number $x$.

### Events defined by random variables

The expression $\{X = x\}$ is an *event*, a subset of $\Omega$:

$$
\{X = x\} = \{\omega \in \Omega : X(\omega) = x\}.
$$

Read it as "the set of all outcomes that $X$ sends to the number $x$". Its probability is $P(X = x)$, which is shorthand for $P(\{\omega : X(\omega) = x\})$. Similarly $\{X \le 2\}$ is the set of outcomes for which $X(\omega) \le 2$.

> **Worked example 4.1: the smaller of two rolls**
>
> Let $F$ and $S$ be the results of the first and second roll of a fair four-sided die, and let $X = \min(F, S)$. The 16 outcomes $(f, s)$ are equally likely, each with probability $1/16$.
>
> The event $\{X = 1\}$ contains every outcome in which at least one die shows 1: $(1,1), (1,2), (1,3), (1,4), (2,1), (3,1), (4,1)$. That is 7 outcomes, so $P(X = 1) = 7/16$.
>
> The event $\{X = 2\}$ needs both dice at least 2 and at least one equal to 2: $(2,2), (2,3), (2,4), (3,2), (4,2)$. That is 5 outcomes, so $P(X = 2) = 5/16$.
>
> Continuing the same way, $\{X = 3\} = \{(3,3), (3,4), (4,3)\}$ has probability $3/16$ and $\{X = 4\} = \{(4,4)\}$ has probability $1/16$. A check: $7 + 5 + 3 + 1 = 16$, so the four events use up all 16 outcomes.

The picture below shows this computation as a $4 \times 4$ grid. Each square is one outcome, and the colour of a square is the value of $X$ there. Notice that the squares of one colour form an L-shaped band: the events $\{X = x\}$ cut the sample space into disjoint pieces, and every outcome lies in exactly one piece.

<!-- visual:f4-1 -->

### Many random variables on one sample space

Nothing stops you from defining several random variables on the same sample space. On the two-dice experiment we can also define $M = \max(F, S)$, the sum $T = F + S$, or the indicator that the dice agree. Each is a different function on the same 16 outcomes, and they are generally related to one another. That relationship is the subject of Sections 4.10 to 4.12.

One special random variable appears everywhere. For an event $A$, the **indicator** of $A$ is

$$
I_A(\omega) = \begin{cases} 1 & \text{if } \omega \in A,\\ 0 & \text{otherwise.}\end{cases}
$$

An indicator reports yes or no as the number 1 or 0. Sections 4.7 and 4.12 show how much power this innocent device has.

### Functions of random variables are random variables

If $X$ is a random variable and $g$ is an ordinary function of one real variable, then $Y = g(X)$ is also a random variable. The recipe is $\omega \mapsto X(\omega) \mapsto g(X(\omega))$, so $Y$ is again a function on $\Omega$. For instance $X^2$, $2X - 3$ and $\sqrt{X}$ are random variables whenever $X$ is. We study their distributions in Section 4.7.

## 4.3 The probability mass function

### What problem does it solve?

Listing every outcome of $\Omega$ and its probability is wasteful if you only care about $X$. For the minimum of two dice, the 16 outcomes collapse into four numbers with four probabilities. The **probability mass function** keeps exactly the information about $X$ and drops the rest.

> **Definition: PMF**
>
> The **probability mass function** of a discrete random variable $X$ is
>
> $\displaystyle p_X(x) = P(X = x) = P(\{\omega \in \Omega : X(\omega) = x\}),$
>
> defined for every real number $x$. It is also called the *probability law* or *distribution* of $X$.

**Notation.** The subscript $X$ in $p_X$ says which random variable we are describing; the argument $x$ is the value. So $p_X(2)$ is "the probability that $X$ equals 2". The name "mass" comes from physics: imagine a unit of sand distributed along the number line, with $p_X(x)$ the amount sitting at the point $x$. Values that $X$ cannot take simply get mass zero.

### How to compute a PMF

The recipe in the lecture slides has three steps. First, collect every outcome for which $X = x$. Second, add up their probabilities. Third, repeat for every value $x$. Worked example 4.1 is that recipe applied to $X = \min(F, S)$, and gives

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $p_X(x)$ | $7/16$ | $5/16$ | $3/16$ | $1/16$ |

The second recipe, for a sequential experiment, uses the multiplication rule of Chapter 2. Toss a coin repeatedly, independently, with probability $p > 0$ of heads, and let $X$ be the number of tosses until the first head. The event $\{X = k\}$ consists of the single sequence of $k - 1$ tails followed by a head, so

$$
p_X(k) = (1 - p)^{k - 1}\, p, \qquad k = 1, 2, 3, \dots
$$

This is called the **geometric PMF** (Lecture 5). Check it with $p = 1/2$: the probabilities are $1/2, 1/4, 1/8, \dots$, which add to 1.

### Properties of a PMF

Because a PMF is built from a probability law, it inherits the axioms. For every discrete random variable:

1. $p_X(x) \ge 0$ for all $x$.
2. $\sum_x p_X(x) = 1$.
3. For any set $S$ of real numbers, $P(X \in S) = \sum_{x \in S} p_X(x)$.

Why (2) holds: the events $\{X = x\}$, as $x$ ranges over the values $X$ takes, are disjoint (an outcome has only one value of $X$) and together they cover $\Omega$ (every outcome has some value). Additivity of $P$ then gives a total probability of $P(\Omega) = 1$. Property (3) follows in the same way: the event $\{X \in S\}$ is the disjoint union of the events $\{X = x\}$ with $x \in S$.

These properties are also a *test*: a table of numbers is a legitimate PMF if and only if every entry is non-negative and the entries add to 1. The Fall 2013 tutorial on the PMF of a function of a random variable begins with exactly this test. It gives $p_X(x) = x^2/a$ on the values $\pm 1, \pm 2, \pm 3$ and asks for the constant $a$. Since $2(1 + 4 + 9) = 28$, normalisation forces $a = 28$.

### What a PMF does not tell you

A PMF describes *one* random variable. Two different experiments, with different sample spaces, can give random variables with the same PMF, and so can two different random variables on the same sample space. The PMF forgets which outcomes produced each value. This is a feature (it is why a few numbers can describe a huge experiment) and a limitation: the PMFs of $X$ and $Y$ alone cannot tell you how $X$ and $Y$ are related. That is why joint PMFs appear in Section 4.10.

## 4.4 The standard families

A few PMFs occur so often that they have names. Each corresponds to a simple story, and knowing the story lets you write the PMF without recomputing it.

### Bernoulli: one trial

A **Bernoulli random variable** with parameter $p$ (where $0 \le p \le 1$) is the indicator of an event of probability $p$: it equals 1 ("success") with probability $p$ and 0 ("failure") with probability $1 - p$. Its PMF is $p_X(1) = p$, $p_X(0) = 1 - p$. It models one coin toss, one test that passes or fails, one customer who buys or does not.

### Binomial: counting successes in $n$ trials

Perform $n$ independent trials, each succeeding with probability $p$, and let $X$ be the number of successes. We want $p_X(k)$ for $k = 0, 1, \dots, n$.

*Small case.* Take $n = 4$ and $k = 2$. The event $\{X = 2\}$ is the union of the six sequences with exactly two successes: $SSFF$, $SFSF$, $SFFS$, $FSSF$, $FSFS$, $FFSS$. By independence each has probability $p^2(1 - p)^2$, and the six sequences are disjoint, so $P(X = 2) = 6\,p^2(1 - p)^2$. The number 6 is $\binom{4}{2}$.

*General case.* Any particular sequence with $k$ successes and $n - k$ failures has probability $p^k (1 - p)^{n - k}$, by independence. The number of such sequences is $\binom{n}{k}$, the number of ways to choose which $k$ of the $n$ trials succeed (Chapter 3). Hence

$$
p_X(k) = \binom{n}{k} p^k (1 - p)^{n - k}, \qquad k = 0, 1, \dots, n.
$$

This is the **binomial PMF** with parameters $n$ and $p$. It adds to 1 because of the binomial theorem: $\sum_{k=0}^{n} \binom{n}{k} p^k (1 - p)^{n - k} = (p + 1 - p)^n = 1$.

Numerical check with $n = 10$ and $p = 0.2$ (a marksman who hits with probability 0.2 on each of 10 independent shots): $P(X = 0) = 0.8^{10} = 0.1073741824$ and $P(X = 2) = 45 \cdot 0.04 \cdot 0.8^8 = 0.301989888$. The most likely number of hits is 2, which here happens to equal $np$ (in general the most likely value is within 1 of $np$ but need not equal it).

> **Where the story breaks.** The binomial formula needs *independent* trials with the *same* $p$. If trials influence each other, or $p$ changes from trial to trial, the formula is wrong even though each trial is still a success or a failure.

### Geometric: waiting for the first success

If independent trials with success probability $p$ are repeated until the first success, the number of trials $X$ has the geometric PMF found in Section 4.3: $p_X(k) = (1 - p)^{k - 1} p$ for $k = 1, 2, \dots$. The probabilities form a geometric series, which sums to $p \cdot \frac{1}{1 - (1 - p)} = 1$ for $0 < p \le 1$. Notice the shape: the mass at $k = 1$ is the largest, and every step to the right multiplies it by $1 - p$.

### Discrete uniform: all values equally likely

A **discrete uniform** random variable on the integers $a, a + 1, \dots, b$ gives each of the $b - a + 1$ values the same probability:

$$
p_X(k) = \frac{1}{b - a + 1}, \qquad k = a, a + 1, \dots, b.
$$

The lecture example is the uniform on $0, 1, \dots, n$, with mass $1/(n + 1)$ at each point. It is the discrete uniform law of Chapter 1 viewed through a random variable.

### Poisson: a limit of binomials

Suppose $n$ is huge, $p$ is tiny, and the product $\lambda = np$ is moderate. Think of customers arriving at a shop: in each of a million one-second slots a customer arrives with probability $3/10^6$, so about $\lambda = 3$ customers arrive per million slots. We want the binomial PMF without computing products with a million factors. Write $p = \lambda / n$ and expand:

$$
\binom{n}{k}\left(\frac{\lambda}{n}\right)^{k}\left(1 - \frac{\lambda}{n}\right)^{n - k}
= \frac{n(n-1)\cdots(n-k+1)}{n^{k}}\cdot\frac{\lambda^{k}}{k!}\cdot\left(1 - \frac{\lambda}{n}\right)^{n}\left(1 - \frac{\lambda}{n}\right)^{-k}.
$$

Hold $k$ and $\lambda$ fixed and let $n \to \infty$. The first fraction is a product of $k$ factors $\frac{n}{n}, \frac{n-1}{n}, \dots$, each tending to 1, so it tends to 1. The factor $(1 - \lambda/n)^n$ tends to $e^{-\lambda}$, a standard limit from calculus. The last factor tends to 1. The limit is

$$
p_X(k) = e^{-\lambda}\,\frac{\lambda^k}{k!}, \qquad k = 0, 1, 2, \dots
$$

the **Poisson PMF** with parameter $\lambda > 0$. The course introduces it here as a limit of binomials and returns to it later when it studies arrival processes. We use it now as a convenient approximation.

*Numerical check.* A binomial with $n = 100$ and $p = 0.03$ has $\lambda = 3$. Its exact value is $P(X = 2) = \binom{100}{2} 0.03^2\, 0.97^{98} \approx 0.2252$, and the Poisson formula gives $e^{-3}\, 9/2 \approx 0.2240$. They agree to two digits. The agreement is poorer when $p$ is not small: the approximation is only a statement about the limit $n \to \infty$ with $np$ fixed.

The first gallery below places the five families side by side. Look at three features: the binomial is a bell-like bump centred near $np$, the geometric decays by a constant factor, and the Poisson with $\lambda = np$ nearly overlaps the binomial when $p$ is small.

<!-- visual:f4-2 -->

The interactive below lets you change the parameters and watch each PMF, together with its mean and variance (which Sections 4.5 and 4.6 explain). Try the Poisson comparison with $n = 20$ and $p = 0.5$, then with $n = 400$ and $p = 0.025$, and notice that the gap between the two PMFs shrinks only in the second case, where $p$ is small.

<!-- visual:i4-1 -->

## 4.5 Expectation: the centre of a PMF

### The problem

A PMF is a whole table of numbers. You often need one number that says "where the values typically are". A fair way to build it is to weight each value by how likely it is. If you play the dice game of Section 4.2 many times, a payout of 1 dollar occurs about $7/16$ of the time, 2 dollars about $5/16$ of the time, and so on. The long-run average payout should then be $1\cdot\frac{7}{16} + 2\cdot\frac{5}{16} + 3\cdot\frac{3}{16} + 4\cdot\frac{1}{16}$.

> **Definition: expectation**
>
> The **expectation** (also *expected value* or *mean*) of a discrete random variable $X$ with PMF $p_X$ is
>
> $\displaystyle E[X] = \sum_x x\, p_X(x),$
>
> provided the sum converges absolutely (that is, $\sum_x |x|\, p_X(x)$ is finite).

**Notation.** $E[X]$ reads "the expected value of $X$". The sum runs over all values $x$ with $p_X(x) > 0$. For a random variable taking finitely many values the convergence condition is automatic. For an infinite list of values it can fail, as the St. Petersburg game in Exercise 6 shows.

### Two interpretations

The lecture offers two. The first is mechanical: $E[X]$ is the **centre of gravity** of the PMF. Put a mass $p_X(x)$ at each point $x$ of a weightless beam; the beam balances on a pivot placed at $E[X]$. The second is statistical: $E[X]$ is the average you get over a large number of repetitions of the experiment. The slides flag this second reading as something "to be substantiated later in the course", and it is: the laws of large numbers in a later chapter make it a theorem. For now treat it as the motivation of the definition.

*Where the physical picture helps.* If a PMF is symmetric about a point $c$, the pivot is at $c$. So the uniform PMF on $0, 1, \dots, n$ has mean $n/2$; the sum confirms it: $\sum_{k=0}^{n} \frac{k}{n+1} = \frac{n(n+1)/2}{n+1} = \frac{n}{2}$. Joint PMF drills later in the course use this trick repeatedly: when two points are equally likely, the mean is the midpoint.

> **Worked example 4.2: the mean of the smaller die**
>
> For $X = \min(F, S)$ in Worked example 4.1,
>
> $\displaystyle E[X] = 1\cdot\frac{7}{16} + 2\cdot\frac{5}{16} + 3\cdot\frac{3}{16} + 4\cdot\frac{1}{16} = \frac{7 + 10 + 9 + 4}{16} = \frac{30}{16} = \frac{15}{8} = 1.875.$
>
> The values 1 to 4 would have mean 2.5 if they were equally likely, so 1.875 is smaller, as it should be: the minimum of two dice leans towards low values, and the PMF has its heavy mass at 1. The beam picture agrees: the lever arms $(x - 15/8)\,p_X(x)$ add to zero.

### Means of the standard families

For a Bernoulli variable, $E[X] = 1\cdot p + 0\cdot(1 - p) = p$. For the discrete uniform on $a, \dots, b$ the PMF is symmetric about $(a + b)/2$, so $E[X] = (a+b)/2$. For the Poisson with parameter $\lambda$,

$$
E[X] = \sum_{k=0}^{\infty} k\, e^{-\lambda}\frac{\lambda^k}{k!} = \lambda e^{-\lambda}\sum_{k=1}^{\infty}\frac{\lambda^{k-1}}{(k-1)!} = \lambda e^{-\lambda} e^{\lambda} = \lambda.
$$

The step uses $k/k! = 1/(k-1)!$ and the series $e^\lambda = \sum_{j \ge 0} \lambda^j / j!$. This matches the picture of the Poisson as a binomial with mean $np = \lambda$. The binomial and geometric means, $np$ and $1/p$, are derived in Sections 4.12 and 4.9 by clever shortcuts rather than by brute force.

### The expected value rule

Suppose $Y = g(X)$ and you want $E[Y]$. The definition says: find the PMF $p_Y$ of $Y$, then sum $y\,p_Y(y)$. That is the hard route. The **expected value rule** says you may skip $p_Y$ entirely.

> **Theorem 4.1 (expected value rule)**
>
> For a discrete random variable $X$ and a function $g$,
>
> $\displaystyle E[g(X)] = \sum_x g(x)\, p_X(x),$
>
> provided the sum on the right converges absolutely (automatic when $X$ takes finitely many values).

**Proof.** Let $Y = g(X)$. Group the values $x$ by the value $y = g(x)$ they produce. The event $\{Y = y\}$ is the disjoint union of the events $\{X = x\}$ over all $x$ with $g(x) = y$, so $p_Y(y) = \sum_{x : g(x) = y} p_X(x)$. Then

$$
E[Y] = \sum_y y\, p_Y(y) = \sum_y y \sum_{x : g(x) = y} p_X(x) = \sum_y \sum_{x : g(x) = y} g(x)\, p_X(x) = \sum_x g(x)\, p_X(x).
$$

In the third equality we replaced $y$ by $g(x)$, which is legal because $y = g(x)$ for every term of the inner sum. In the last, the double sum visits each $x$ exactly once (each $x$ belongs to exactly one group), so it is just a sum over $x$. When $X$ takes finitely many values these are finite sums and any regrouping is allowed. For infinitely many values, regrouping the terms of a series is allowed because we assumed it converges absolutely; that assumption is exactly what the theorem needs. $\blacksquare$

**Sanity check.** Take $X$ uniform on $\{-1, 1\}$ and $g(x) = x^2$. The hard route: $Y = 1$ always, so $E[Y] = 1$. The rule: $(-1)^2\cdot\frac12 + 1^2\cdot\frac12 = 1$. They agree.

A common special case is the **second moment** $E[X^2] = \sum_x x^2 p_X(x)$, which we need for variance. In general $E[X^n]$ is called the $n$-th moment.

> **Warning: $E[g(X)]$ is not $g(E[X])$**
>
> The rule above weights $g(x)$ by $p_X(x)$. It does not say you may apply $g$ to the mean. For $g(x) = x^2$, the values $E[X^2]$ and $(E[X])^2$ differ unless $X$ is constant (Section 4.6 shows by exactly how much).

> **Worked example 4.3: average speed versus average time**
>
> A trip of 200 miles is made at a constant but random speed $V$ (in miles per hour): $V = 1$ with probability $1/2$ and $V = 200$ with probability $1/2$. This is the setting of the Lecture 6 slides. The travel time is $T = 200/V$ hours, so $T = 200$ hours or $T = 1$ hour, each with probability $1/2$.
>
> The mean speed is $E[V] = \frac12(1) + \frac12(200) = 100.5$ mph. By the expected value rule, $E[T] = \frac12\cdot 200 + \frac12\cdot 1 = 100.5$ hours (a coincidence of the numbers).
>
> Now compare. The naive guess $200/E[V] = 200/100.5 \approx 1.99$ hours is wildly different from $E[T] = 100.5$. Likewise, since $TV = 200$ always, $E[TV] = 200$, but $E[T]\,E[V] = 100.5^2 = 10100.25$.
>
> The mistake is to treat $E$ as if it passed through the nonlinear functions $v \mapsto 200/v$ and $(t, v) \mapsto tv$. Linear functions always pass through, as the next subsection shows; nonlinear ones in general do not (products pass through under independence, Section 4.11, but $T$ and $V$ here are completely dependent). The mean speed is not "the speed of an average trip". A driver who repeats the trip many times spends about $100.5$ hours per trip on average, a total time dominated by the occasional crawling trip.

### Linearity

For constants $\alpha$ and $\beta$,

$$
E[\alpha X + \beta] = \alpha E[X] + \beta.
$$

*Proof.* Apply the expected value rule with $g(x) = \alpha x + \beta$:

$$
E[\alpha X + \beta] = \sum_x (\alpha x + \beta)\, p_X(x) = \alpha \sum_x x\, p_X(x) + \beta \sum_x p_X(x) = \alpha E[X] + \beta\cdot 1. \qquad\blacksquare
$$

In particular $E[\beta] = \beta$ and $E[\alpha X] = \alpha E[X]$. *Numerical check:* with $X = \min(F, S)$ and $Y = 2X - 3$, the possible payouts are $-1, 1, 3, 5$ with probabilities $7/16, 5/16, 3/16, 1/16$, so $E[Y] = (-7 + 5 + 9 + 5)/16 = 12/16 = 3/4$, and $2\cdot\frac{15}{8} - 3 = \frac34$.

Linearity is also true for sums of several random variables, $E[X + Y] = E[X] + E[Y]$, even when $X$ and $Y$ are not independent. We prove that in Section 4.10 once we have joint PMFs, and it powers the indicator trick of Section 4.12.

The figure below shows the balance picture for the smaller-die PMF, and a second panel for the PMF of $X^2$. Notice in the right panel that the pivot of $X^2$ sits at $E[X^2] = 35/8 = 4.375$, to the right of the square $(E[X])^2 = 225/64 \approx 3.516$ of the first pivot; the horizontal gap between them is the variance introduced next.

<!-- visual:f4-3 -->

## 4.6 Variance: how spread out is the PMF?

### The problem

Two games can have the same mean payout and very different risk. A game that pays 50 dollars every time and a game that pays 0 or 100 dollars with equal chance both have mean 50. We want a number that distinguishes them.

A natural attempt is the average deviation from the mean, $E[X - E[X]]$. But this is always zero: by linearity, $E[X - E[X]] = E[X] - E[X] = 0$, because positive and negative deviations cancel. Squaring the deviations before averaging removes the cancellation.

> **Definition: variance and standard deviation**
>
> $\displaystyle \operatorname{var}(X) = E\big[(X - E[X])^2\big] = \sum_x (x - E[X])^2\, p_X(x), \qquad \sigma_X = \sqrt{\operatorname{var}(X)}.$

**Notation.** $\sigma_X$ (sigma) is the **standard deviation**. The variance is measured in squared units (dollars squared), and the standard deviation returns to the original units (dollars), which is why people often quote it. In the beam picture the variance is the *moment of inertia* about the pivot: it is large when the mass sits far from the centre.

Two immediate properties: $\operatorname{var}(X) \ge 0$ because it is an average of squares, and $\operatorname{var}(X) = 0$ exactly when $X$ equals its mean with probability 1 (a constant). For the two games above, the first has variance 0 and the second has $\frac12(50)^2 + \frac12(50)^2 = 2500$, so $\sigma = 50$.

### The computing formula

> **Theorem 4.2**
>
> $\operatorname{var}(X) = E[X^2] - (E[X])^2$.

**Proof.** Write $\mu = E[X]$, a constant. Expand the square inside the expectation, using linearity:

$$
E[(X - \mu)^2] = E[X^2 - 2\mu X + \mu^2] = E[X^2] - 2\mu E[X] + \mu^2 = E[X^2] - 2\mu^2 + \mu^2 = E[X^2] - \mu^2. \qquad\blacksquare
$$

The formula is nearly always the quickest way to compute a variance by hand. It also shows by how much $E[X^2]$ exceeds $(E[X])^2$: by exactly the variance, which is why the warning of Section 4.5 holds.

> **Worked example 4.4: variance of the smaller die**
>
> For $X = \min(F, S)$: $E[X^2] = 1\cdot\frac{7}{16} + 4\cdot\frac{5}{16} + 9\cdot\frac{3}{16} + 16\cdot\frac{1}{16} = \frac{7 + 20 + 27 + 16}{16} = \frac{70}{16} = \frac{35}{8}$.
>
> With $E[X] = 15/8$, $\operatorname{var}(X) = \frac{35}{8} - \frac{225}{64} = \frac{280 - 225}{64} = \frac{55}{64} \approx 0.859$, and $\sigma_X \approx 0.927$.
>
> *Cross-check with the definition:* $(1 - 1.875)^2\frac{7}{16} + (2 - 1.875)^2\frac{5}{16} + (3 - 1.875)^2\frac{3}{16} + (4 - 1.875)^2\frac{1}{16} = 0.3350 + 0.0049 + 0.2373 + 0.2822 = 0.8594$, which equals $55/64$.
>
> For the random speed of Worked example 4.3: $E[V^2] = \frac12(1 + 40000) = 20000.5$ and $\operatorname{var}(V) = 20000.5 - 100.5^2 = 9900.25$, so $\sigma_V = 99.5$ mph. A standard deviation almost as large as the mean tells you that the mean speed is anything but a typical speed.

### Affine changes

> **Theorem 4.3**
>
> For constants $\alpha$ and $\beta$, $\operatorname{var}(\alpha X + \beta) = \alpha^2 \operatorname{var}(X)$.

**Proof.** Let $Y = \alpha X + \beta$. By linearity $E[Y] = \alpha E[X] + \beta$, so $Y - E[Y] = \alpha (X - E[X])$. Therefore $\operatorname{var}(Y) = E[\alpha^2 (X - E[X])^2] = \alpha^2 \operatorname{var}(X)$. $\blacksquare$

Shifting by $\beta$ does not change the spread, and scaling by $\alpha$ scales the standard deviation by $|\alpha|$. For the payout $Y = 2X - 3$ above, $\operatorname{var}(Y) = 4\cdot\frac{55}{64} = \frac{55}{16}$.

### Variances of the standard families

*Bernoulli.* $X^2 = X$ because $X$ is 0 or 1, so $E[X^2] = p$ and $\operatorname{var}(X) = p - p^2 = p(1 - p)$. This is largest at $p = 1/2$, where the outcome is least predictable.

*Discrete uniform.* For the uniform on $0, 1, \dots, n$: $E[X^2] = \frac{1}{n+1}\sum_{k=0}^{n}k^2 = \frac{1}{n+1}\cdot\frac{n(n+1)(2n+1)}{6} = \frac{n(2n+1)}{6}$, so

$$
\operatorname{var}(X) = \frac{n(2n+1)}{6} - \frac{n^2}{4} = \frac{2n(2n+1) - 3n^2}{12} = \frac{n(n + 2)}{12}.
$$

For the uniform on $a, \dots, b$ the same shape is shifted by $a$, which does not change the variance (Theorem 4.3). With $m = b - a + 1$ values, $n = m - 1$, so $\operatorname{var}(X) = \frac{(m-1)(m+1)}{12} = \frac{m^2 - 1}{12}$. A fair six-sided die ($m = 6$) has variance $35/12 \approx 2.917$.

*Poisson.* We use $E[X(X - 1)]$ because it cancels factorials: $\sum_{k \ge 2} k(k-1)e^{-\lambda}\frac{\lambda^k}{k!} = \lambda^2 e^{-\lambda}\sum_{k \ge 2}\frac{\lambda^{k-2}}{(k-2)!} = \lambda^2$. So $E[X^2] = E[X(X-1)] + E[X] = \lambda^2 + \lambda$, and $\operatorname{var}(X) = \lambda^2 + \lambda - \lambda^2 = \lambda$. For a Poisson variable the mean and the variance are equal.

*Binomial and geometric.* Their variances, $np(1-p)$ and $(1-p)/p^2$, come from Sections 4.12 and 4.9.

## 4.7 The PMF of a function of a random variable

When $Y = g(X)$, the PMF of $Y$ follows from the PMF of $X$:

$$
p_Y(y) = \sum_{x\,:\,g(x) = y} p_X(x).
$$

This is the same idea as in the proof of Theorem 4.1: the event $\{Y = y\}$ is the disjoint union of the events $\{X = x\}$ for the values $x$ that $g$ sends to $y$. If $g$ is one-to-one the sum has one term and you simply relabel. If $g$ is many-to-one, probabilities of different values *merge*.

> **Worked example 4.5: the difference of two three-sided dice, and its square**
>
> Two fair three-sided dice (faces 1, 2, 3) are rolled, and $X$ is the first roll minus the second. The nine outcomes are equally likely, each with probability $1/9$.
>
> The difference $X = -2$ occurs only for $(1, 3)$. $X = -1$ occurs for $(1,2)$ and $(2,3)$. $X = 0$ occurs for $(1,1), (2,2), (3,3)$. By symmetry $X = 1$ has two outcomes and $X = 2$ has one. So $p_X(-2) = 1/9$, $p_X(-1) = 2/9$, $p_X(0) = 3/9$, $p_X(1) = 2/9$, $p_X(2) = 1/9$.
>
> This PMF is symmetric about 0, so $E[X] = 0$. Using the rule, $E[X^2] = \frac{4 + 2 + 0 + 2 + 4}{9} = \frac{12}{9} = \frac{4}{3}$, so $\operatorname{var}(X) = \frac43$.
>
> Now let $Z = X^2$. The function $x \mapsto x^2$ is two-to-one on the nonzero values, so $-2$ and $2$ merge into $Z = 4$, and $-1$ and $1$ merge into $Z = 1$:
>
> $\displaystyle p_Z(0) = \frac{3}{9}, \qquad p_Z(1) = \frac{2}{9} + \frac{2}{9} = \frac{4}{9}, \qquad p_Z(4) = \frac{1}{9} + \frac{1}{9} = \frac{2}{9}.$
>
> Check: $\frac{3 + 4 + 2}{9} = 1$. And $E[Z] = 0\cdot\frac39 + 1\cdot\frac49 + 4\cdot\frac29 = \frac{12}{9}$, the same $4/3$ as the rule gave without finding $p_Z$ at all.

This example adapts a problem from Problem Set 3. The point to notice is that the rule of Theorem 4.1 saves the work of merging when you only need an expectation; you merge only when you need the PMF itself.

## 4.8 Conditioning a random variable on an event

### The problem

Chapter 2 taught that new information changes probabilities. When you learn that an event $A$ occurred, the distribution of a random variable $X$ should change too. A hospital's waiting-time distribution given that the day is a holiday is not the same as the unconditional one.

> **Definition: conditional PMF given an event**
>
> If $P(A) > 0$, the **conditional PMF** of $X$ given $A$ is
>
> $\displaystyle p_{X \mid A}(x) = P(X = x \mid A) = \frac{P(\{X = x\} \cap A)}{P(A)}.$

This is Chapter 2's conditional probability applied to the events $\{X = x\}$. The conditional probability law is itself a probability law, so $p_{X\mid A}(x) \ge 0$ and $\sum_x p_{X\mid A}(x) = 1$. Concretely: delete the outcomes outside $A$, keep the values of $X$ on what remains, and renormalise by dividing by $P(A)$. The **conditional expectation** is the mean of this new PMF:

$$
E[X \mid A] = \sum_x x\, p_{X \mid A}(x).
$$

Everything proved for expectation (the expected value rule, linearity) still holds with $p_{X\mid A}$ in place of $p_X$. In the same way the **conditional variance** is the variance of the conditional PMF, $\operatorname{var}(X \mid A) = E\big[(X - E[X\mid A])^2 \mid A\big] = E[X^2 \mid A] - (E[X \mid A])^2$, where the second form follows from Theorem 4.2 applied to $p_{X\mid A}$.

> **Worked example 4.6: a three-sided die given that it is not 1**
>
> A three-sided die has $p_X(1) = 1/2$, $p_X(2) = 1/4$, $p_X(3) = 1/4$ (the loaded die of Problem Set 4). Let $A = \{X \ge 2\}$, so $P(A) = 1/2$.
>
> The conditional PMF keeps only the values 2 and 3 and divides by $1/2$: $p_{X\mid A}(2) = \frac{1/4}{1/2} = \frac12$ and $p_{X\mid A}(3) = \frac12$. Then $E[X\mid A] = 2\cdot\frac12 + 3\cdot\frac12 = \frac52$.
>
> Compare with the unconditional mean $E[X] = \frac12 + \frac24 + \frac34 = \frac74 = 1.75$. Knowing that the roll is not a 1 pushes the mean up from $1.75$ to $2.5$.

### The total expectation theorem

Chapter 2's total probability theorem splits the world into scenarios. Expectation does the same. Let $A_1, \dots, A_n$ be disjoint events that together cover $\Omega$, each with positive probability.

> **Theorem 4.4 (total expectation)**
>
> If $E[X]$ exists, then
>
> $\displaystyle E[X] = P(A_1)\,E[X \mid A_1] + \cdots + P(A_n)\,E[X \mid A_n].$

**Proof.** The total probability theorem gives $p_X(x) = \sum_{i} P(A_i)\, p_{X\mid A_i}(x)$ for every $x$. Multiply by $x$ and sum over $x$. The sum over $i$ has only $n$ terms, so it can be pulled outside the sum over $x$ (a sum of $n$ convergent series may be added term by term). Each inner series does converge absolutely: $P(A_i)\,p_{X\mid A_i}(x) \le p_X(x)$, so $\sum_x |x|\,P(A_i)\,p_{X\mid A_i}(x) \le \sum_x |x|\,p_X(x)$, which is finite. This matters because the sum over $x$ may be infinite, as it is for the geometric variable in Section 4.9:

$$
E[X] = \sum_x x \sum_i P(A_i)\,p_{X \mid A_i}(x) = \sum_i P(A_i) \sum_x x\, p_{X\mid A_i}(x) = \sum_i P(A_i)\,E[X\mid A_i]. \qquad\blacksquare
$$

*Check with Worked example 4.6.* Take $A_1 = \{X = 1\}$ and $A_2 = \{X \ge 2\}$. Then $E[X\mid A_1] = 1$, $E[X\mid A_2] = \frac52$, and $E[X] = \frac12\cdot 1 + \frac12\cdot\frac52 = \frac74$, matching the direct computation.

The theorem is a weighted average of scenario averages, a "divide and conquer" tool. An application: a four-sided die with faces $0, 1, 2, 3$ decides how many fair coins to flip (the setting of Recitation 6). Let $N$ be the die roll and $K$ the number of heads. Given $N = n$, $K$ is binomial with mean $n/2$, so $E[K] = \frac14\left(0 + \frac12 + 1 + \frac32\right) = \frac34$. We obtained a mean without ever computing the PMF of $K$.

## 4.9 The geometric random variable and memorylessness

### The idea

You flip a coin repeatedly until the first head. Suppose the first two flips were tails. How many *more* flips do you need? The coin has no memory: from this moment on, the process is a fresh sequence of independent flips. So the number of further flips should again be geometric with the same $p$. This is the **memoryless property**.

> **Theorem 4.5 (memorylessness of the geometric)**
>
> Let $X$ be geometric with parameter $p$, where $0 < p < 1$ (so that $P(X > m) > 0$ and the conditioning makes sense), and let $m \ge 1$ be an integer. Conditioned on $\{X > m\}$, the random variable $X - m$ is geometric with parameter $p$: $P(X - m = k \mid X > m) = (1-p)^{k-1}p$ for $k = 1, 2, \dots$.

**Proof.** The event $\{X > m\}$ means the first $m$ tosses were all tails, so $P(X > m) = (1-p)^m$. The event $\{X = m + k\}$ lies inside $\{X > m\}$ (for $k \ge 1$), so

$$
P(X = m + k \mid X > m) = \frac{P(X = m + k)}{P(X > m)} = \frac{(1-p)^{m+k-1}\,p}{(1-p)^m} = (1-p)^{k-1}p. \qquad\blacksquare
$$

The lecture slides show the same message with $m = 2$: the PMF of $X$ given $X > 2$, shifted two places left, is the original PMF.

> **Where the idea breaks.** Memorylessness is the opposite of the gambler's fallacy, the belief that after a run of tails a head is "due". It says that the past tails do not *change* the future chances: a head is no more and no less likely than before. It fails for any process with ageing: the lifetime of a machine part, or the number of cards drawn from a deck until the first ace, is not memoryless.

### The mean via memorylessness

Take $0 < p < 1$ (for $p = 1$ the answer $E[X] = 1$ is obvious). Apply the total expectation theorem with $A_1 = \{X = 1\}$ (first toss a head) and $A_2 = \{X > 1\}$ (first toss a tail). Then $E[X \mid A_1] = 1$. Given $A_2$, one toss has been used, and by memorylessness the number of remaining tosses $X - 1$ is geometric again, so $E[X \mid A_2] = 1 + E[X]$. Therefore

$$
E[X] = p\cdot 1 + (1 - p)\,\big(1 + E[X]\big) \quad\Longrightarrow\quad p\,E[X] = p + 1 - p = 1 \quad\Longrightarrow\quad E[X] = \frac{1}{p}.
$$

This assumes $E[X]$ is finite, which holds because the geometric terms $k(1-p)^{k-1}p$ decay geometrically. Sanity check: a fair coin ($p = 1/2$) needs 2 tosses on average, and a die ($p = 1/6$ for a six) needs 6 rolls on average. Both match everyday intuition.

### The variance

Use the same split on the second moment, which is again finite because $k^2(1-p)^{k-1}p$ still decays geometrically. Given $X = 1$, $X^2 = 1$. Given $X > 1$, write $X = 1 + X'$ with $X' = X - 1$; by memorylessness $X'$ has, conditionally on $X > 1$, the same geometric PMF as $X$, so $E[X^2 \mid A_2] = E[(1 + X')^2 \mid A_2] = 1 + 2E[X] + E[X^2]$ (expand the square and use linearity of conditional expectation). Hence

$$
E[X^2] = p + (1 - p)\big(1 + 2E[X] + E[X^2]\big),
$$

so $p\,E[X^2] = p + (1 - p) + 2(1-p)/p = 1 + 2(1-p)/p = (2 - p)/p$, giving $E[X^2] = (2 - p)/p^2$. Then

$$
\operatorname{var}(X) = \frac{2 - p}{p^2} - \frac{1}{p^2} = \frac{1 - p}{p^2}.
$$

Check: $p = 1$ gives variance 0 (success on the first try, always). For $p = 1/4$: mean 4, variance 12, standard deviation about 3.46, which is nearly as large as the mean. Waiting times are very unpredictable.

> **Worked example 4.7: two in a row**
>
> A coin with $P(\text{heads}) = p$ is tossed until the same face appears twice in a row. Find the expected number of tosses (adapted from Recitation 7).
>
> After the first toss, the process depends only on the last face. Let $a$ be the expected number of *additional* tosses given the last face is H, and $b$ the same given the last face is T. One more toss is always needed. From state H, with probability $1 - p$ the toss is T, we move to state T and continue (expected further $b$); with probability $p$ the toss is H and we stop. So
>
> $\displaystyle a = 1 + (1 - p)\,b, \qquad b = 1 + p\,a.$
>
> Substitute the second into the first: $a = 1 + (1-p)(1 + pa)$, so $a\,(1 - p + p^2) = 2 - p$ and $a = \frac{2 - p}{1 - p + p^2}$. Then $b = 1 + pa = \frac{1 + p}{1 - p + p^2}$.
>
> The first toss is H with probability $p$ and T with probability $1 - p$, so by total expectation the answer is
>
> $\displaystyle E = 1 + p\,a + (1 - p)\,b = \frac{2 + p - p^2}{1 - p + p^2}.$
>
> Check with a fair coin: $E = \frac{2 + 1/2 - 1/4}{1 - 1/2 + 1/4} = \frac{9/4}{3/4} = 3$. Direct reasoning agrees: after the first toss, each further toss ends the game with probability $1/2$, so the extra tosses are geometric with mean 2, plus the first toss.

## 4.10 Joint PMFs, marginals and conditional PMFs

### The problem

Two random variables defined on the same experiment, say the first roll and the sum of two dice, are related, and their separate PMFs cannot describe that relation. Knowing how likely each value of $X$ is, and how likely each value of $Y$ is, does not tell you whether large $X$ tends to come with large $Y$. We need the probabilities of *pairs*.

> **Definition: joint PMF**
>
> For random variables $X$ and $Y$ on the same sample space, the **joint PMF** is
>
> $\displaystyle p_{X,Y}(x, y) = P(X = x \text{ and } Y = y).$

It is a table with one entry for each pair $(x, y)$. The entries are non-negative and add to 1, for the same reason as in Section 4.3: the events $\{X = x, Y = y\}$ are disjoint and cover $\Omega$.

> **Worked example 4.8: a joint table**
>
> Let $X \in \{1, 2, 3\}$ and $Y \in \{1, 2, 3\}$ have the joint PMF below, with every entry a multiple of $1/20$ (an author-made illustration in the style of the course's drills). The table lists $20\,p_{X,Y}(x, y)$.

| $20\,p_{X,Y}$ | $x = 1$ | $x = 2$ | $x = 3$ |
|---|---|---|---|
| $y = 3$ | 2 | 1 | 1 |
| $y = 2$ | 1 | 3 | 2 |
| $y = 1$ | 3 | 2 | 5 |

The entries add to $4 + 6 + 10 = 20$, so the table is a valid PMF. The next paragraphs read different questions off this one table (the rows are summed, the columns are summed, and single rows are rescaled). The figure below draws it.

<!-- visual:f4-4 -->

### Marginals: recover the individual PMFs

The event $\{X = x\}$ is the disjoint union, over all $y$, of the events $\{X = x, Y = y\}$. Hence

$$
p_X(x) = \sum_y p_{X,Y}(x, y), \qquad p_Y(y) = \sum_x p_{X,Y}(x, y).
$$

These are the **marginal PMFs**, so named because they are written in the margins of the table: sum each column to get $p_X$ and each row to get $p_Y$. For the table above, the column sums are $6, 6, 8$ (out of 20) and the row sums are $10, 6, 4$:

$$
p_X = \left(\tfrac{3}{10}, \tfrac{3}{10}, \tfrac{2}{5}\right), \qquad p_Y(1) = \tfrac12,\; p_Y(2) = \tfrac{3}{10},\; p_Y(3) = \tfrac15.
$$

The reverse is *not* possible: many different joint tables share the same marginals. The joint table contains strictly more information.

### Conditional PMFs

Given that $Y = y$ (with $p_Y(y) > 0$), the conditional PMF of $X$ is

$$
p_{X \mid Y}(x \mid y) = P(X = x \mid Y = y) = \frac{p_{X,Y}(x, y)}{p_Y(y)}.
$$

This is Section 4.8 with $A = \{Y = y\}$. It means: take the row of the table at that value of $Y$ and rescale it to add to 1 (for $p_{Y\mid X}$, take a column instead). For fixed $y$, $\sum_x p_{X\mid Y}(x\mid y) = 1$. Rearranging gives the **multiplication rule** for PMFs:

$$
p_{X,Y}(x, y) = p_Y(y)\,p_{X \mid Y}(x \mid y) = p_X(x)\,p_{Y \mid X}(y \mid x),
$$

and for three variables, $p_{X,Y,Z}(x,y,z) = p_X(x)\,p_{Y\mid X}(y\mid x)\,p_{Z\mid X,Y}(z\mid x,y)$, the PMF version of the multiplication rule of Chapter 2.

*From the table.* Given $X = 3$ (the last column, with total 8): $p_{Y\mid X}(y\mid 3) = \frac{5}{8}, \frac{2}{8}, \frac{1}{8}$ for $y = 1, 2, 3$. So $E[Y \mid X = 3] = \frac{5 + 4 + 3}{8} = \frac32$. Given $Y = 2$ (the middle row, total 6): $p_{X\mid Y}(x\mid 2) = \frac16, \frac36, \frac26$, so $E[X\mid Y = 2] = \frac{1 + 6 + 6}{6} = \frac{13}{6}$.

A useful habit from the course's PMF drills: when the conditional universe has equally likely points, the conditional mean is the centre of mass, the midpoint for two points.

### Functions of two random variables

If $Z = g(X, Y)$ then $Z$ is a random variable, and

$$
p_Z(z) = \sum_{(x, y)\,:\,g(x,y) = z} p_{X,Y}(x, y), \qquad E[g(X, Y)] = \sum_x \sum_y g(x, y)\, p_{X,Y}(x, y).
$$

The second formula is Theorem 4.1 in two variables, with the same proof (group the pairs by the value of $g$).

*From the table.* For $Z = X + Y$: $z = 2$ comes only from $(1,1)$ with $3/20$. $z = 3$ comes from $(2,1)$ and $(1,2)$ with $(2 + 1)/20$. $z = 4$ from $(3,1), (2,2), (1,3)$ with $(5 + 3 + 2)/20$. $z = 5$ from $(3,2), (2,3)$ with $(2 + 1)/20$, and $z = 6$ from $(3,3)$ with $1/20$. So $p_Z = \frac{3}{20}, \frac{3}{20}, \frac{10}{20}, \frac{3}{20}, \frac{1}{20}$ for $z = 2, \dots, 6$, and $E[Z] = \frac{6 + 9 + 40 + 15 + 6}{20} = \frac{76}{20} = 3.8$.

### Linearity for sums

> **Theorem 4.6 (linearity for several variables)**
>
> For any random variables $X$ and $Y$ (independent or not) and constants $a$, $b$: $E[aX + bY] = aE[X] + bE[Y]$.

**Proof.** By the two-variable rule,

$$
E[aX + bY] = \sum_x\sum_y (ax + by)\,p_{X,Y}(x,y) = a\sum_x x \underbrace{\sum_y p_{X,Y}(x,y)}_{p_X(x)} + b\sum_y y \underbrace{\sum_x p_{X,Y}(x,y)}_{p_Y(y)} = aE[X] + bE[Y]. \qquad\blacksquare
$$

By repeating it, $E[X_1 + \cdots + X_n] = E[X_1] + \cdots + E[X_n]$. *Check from the table:* $E[X] = \frac{6 + 12 + 24}{20} = 2.1$ and $E[Y] = \frac{10 + 12 + 12}{20} = 1.7$, and $2.1 + 1.7 = 3.8 = E[X + Y]$, as found above.

The proof never used any relation between $X$ and $Y$. That is the power of linearity, and Section 4.12 puts it to work.

### Products

In general $E[XY] \ne E[X]E[Y]$ (Worked example 4.3 was the extreme case $E[TV] = 200$ versus $10100.25$). For the table, $E[XY] = \frac{22 + 2\cdot 13 + 3\cdot 7}{20} = \frac{69}{20} = 3.45$ (row $y = 1$ contributes $1\cdot 22$, row $y = 2$ contributes $2 \cdot 13$, row $y = 3$ contributes $3\cdot 7$ in units of $1/20$), while $E[X]E[Y] = 2.1\cdot 1.7 = 3.57$.

## 4.11 Independence of random variables

### Definition

Two events are independent when knowing one does not change the other's probability. For random variables, the same idea must hold for *every* pair of values.

> **Definition: independent random variables**
>
> $X$ and $Y$ are **independent** if $p_{X,Y}(x, y) = p_X(x)\,p_Y(y)$ for all $x$ and $y$. Random variables $X, Y, Z$ are independent if $p_{X,Y,Z}(x,y,z) = p_X(x)\,p_Y(y)\,p_Z(z)$ for all $x, y, z$.

Equivalently, $p_{X\mid Y}(x\mid y) = p_X(x)$ whenever $p_Y(y) > 0$: "telling you the value of $Y$ does not change your beliefs about $X$". Independence of the *table* means every entry is the product of its two margins, so one row is a rescaled copy of every other row.

*Test on the table of Worked example 4.8.* The entry at $(1, 2)$ is $1/20 = 0.05$, but $p_X(1)\,p_Y(2) = 0.3\cdot 0.3 = 0.09$. One failed entry is enough: $X$ and $Y$ are **not** independent. Also $E[XY] = 3.45 \ne 3.57 = E[X]E[Y]$.

### Consequences

> **Theorem 4.7 (products and sums of independent variables)**
>
> If $X$ and $Y$ are independent then, for any functions $g$ and $h$:
>
> 1. $E[g(X)\,h(Y)] = E[g(X)]\;E[h(Y)]$; in particular $E[XY] = E[X]\,E[Y]$.
> 2. $\operatorname{var}(X + Y) = \operatorname{var}(X) + \operatorname{var}(Y)$.

**Proof of 1.** The joint PMF factors, so the double sum factors:

$$
E[g(X)h(Y)] = \sum_x\sum_y g(x)h(y)\,p_X(x)\,p_Y(y) = \Big(\sum_x g(x)p_X(x)\Big)\Big(\sum_y h(y)p_Y(y)\Big). \qquad\blacksquare
$$

**Proof of 2.** Let $\tilde X = X - E[X]$ and $\tilde Y = Y - E[Y]$, which have mean zero. Then $X + Y - E[X+Y] = \tilde X + \tilde Y$, and

$$
\operatorname{var}(X+Y) = E[(\tilde X + \tilde Y)^2] = E[\tilde X^2] + 2E[\tilde X\tilde Y] + E[\tilde Y^2].
$$

So far nothing used independence. Expanding $\tilde X\tilde Y = XY - E[Y]\,X - E[X]\,Y + E[X]E[Y]$ and taking expectations gives $E[\tilde X\tilde Y] = E[XY] - E[X]E[Y]$, so for *any* $X$ and $Y$,

$$
\operatorname{var}(X+Y) = \operatorname{var}(X) + \operatorname{var}(Y) + 2\big(E[XY] - E[X]E[Y]\big).
$$

Now use independence: part 1 with $g(x) = x - E[X]$ and $h(y) = y - E[Y]$ gives $E[\tilde X\tilde Y] = E[\tilde X]\,E[\tilde Y] = 0 \cdot 0 = 0$. What remains is $\operatorname{var}(X) + \operatorname{var}(Y)$. $\blacksquare$

The displayed identity is worth remembering on its own: the correction term $E[XY] - E[X]E[Y]$ (called the *covariance* in a later chapter) is what you must add when $X$ and $Y$ are dependent. Exercise 7(e) uses it. The same argument extends to any number of independent variables: expanding the square of a sum of $n$ centred variables produces cross terms $2E[\tilde X_i\tilde X_j]$, and each vanishes by part 1 applied to the pair $X_i, X_j$. Combined with Theorem 4.3: if $X$ and $Y$ are independent, $\operatorname{var}(\alpha X + \beta Y) = \alpha^2\operatorname{var}(X) + \beta^2\operatorname{var}(Y)$. Note the plus sign even for a *difference*: $\operatorname{var}(X - Y) = \operatorname{var}(X) + \operatorname{var}(Y)$, because subtracting an independent quantity adds to the uncertainty.

> **Worked example 4.9: when independence is missing**
>
> Take any $X$ with $\operatorname{var}(X) = v$ and compare three sums.
>
> If $Y = X$ (completely dependent), then $X + Y = 2X$ and $\operatorname{var}(X+Y) = 4v$, not $2v$.
>
> If $Y = -X$, then $X + Y = 0$ and $\operatorname{var}(X+Y) = 0$.
>
> If $X$ and $Y$ are independent with variances $v$ and $w$, and $Z = X - 3Y$, then $\operatorname{var}(Z) = v + 9w$.
>
> These match the examples of Lecture 7. The additivity of variance is therefore a property of independence, not a general law. Check with two fair six-sided dice, independent, each with variance $35/12$: the sum has variance $35/6 \approx 5.83$, which equals the variance computed from the PMF of the sum (it ranges over $2, \dots, 12$ with the familiar triangle of probabilities).

> **Warning: uncorrelated is not independent**
>
> Random variables with $E[XY] = E[X]E[Y]$ are called **uncorrelated**. Independence implies uncorrelated, but the converse is false. Let $X$ be uniform on $\{-1, 0, 1\}$ and $Y = X^2$. Then $E[X] = 0$ and $E[XY] = E[X^3] = 0$, so $E[XY] = E[X]E[Y]$. Yet $Y$ is a function of $X$: $p_{X,Y}(0, 0) = 1/3$ but $p_X(0)p_Y(0) = \frac13\cdot\frac13 = \frac19$. Equality of $E[XY]$ and $E[X]E[Y]$ is only a necessary condition.

### Independence within a conditional universe

Independence can be introduced or destroyed by conditioning, exactly as with events in Chapter 2. We say $X$ and $Y$ are *independent given $A$* if $p_{X,Y\mid A}(x,y) = p_{X\mid A}(x)\,p_{Y\mid A}(y)$ for all $x, y$.

> **Worked example 4.10: independent inside a subset, not outside**
>
> Let $(X, Y)$ take five values with probabilities $p(1,1) = 0.1$, $p(2,1) = 0.2$, $p(1,2) = 0.2$, $p(2,2) = 0.4$, $p(3,3) = 0.1$ (an author-made table modelled on the course's conditional-independence questions). The marginals are $p_X = (0.3, 0.6, 0.1)$ and $p_Y = (0.3, 0.6, 0.1)$.
>
> *Unconditionally dependent:* $p(3,3) = 0.1$ but $p_X(3)p_Y(3) = 0.01$.
>
> *Condition on $B = \{X \le 2, Y \le 2\}$*, which has probability $0.1 + 0.2 + 0.2 + 0.4 = 0.9$. The conditional table is $1/9, 2/9, 2/9, 4/9$ at the four points, with conditional marginals $p_{X\mid B} = (1/3, 2/3)$ and $p_{Y\mid B} = (1/3, 2/3)$. Every entry is the product: $\frac13\cdot\frac13 = \frac19$, $\frac13\cdot\frac23 = \frac29$, $\frac23\cdot\frac23 = \frac49$. So $X$ and $Y$ are independent given $B$.
>
> So conditional independence does not imply independence. The reverse fails too: let $X$ and $Y$ be independent fair 0-or-1 variables and $A = \{X + Y = 1\}$. Given $A$, the only possibilities are $(1, 0)$ and $(0, 1)$, each with conditional probability $\frac12$, so $p_{X,Y\mid A}(1, 1) = 0$ while $p_{X\mid A}(1)\,p_{Y\mid A}(1) = \frac12\cdot\frac12 = \frac14$. Independence does not imply conditional independence. Always state *which* universe you are in.

## 4.12 Counting with indicators: the mean and variance of sums

### The idea

Many counts are awkward to describe by their PMF but easy to write as a sum of indicators. The binomial is the number of successes in $n$ trials; the hat problem is the number of people who get their own hat. Linearity (Theorem 4.6) needs *no independence* to give the mean of a sum, so it often turns a hard problem into a one-line answer.

### Binomial mean and variance

Let $X$ be binomial with parameters $n$ and $p$. Define $X_i = 1$ if trial $i$ is a success and $0$ otherwise. Then $X = X_1 + \cdots + X_n$, and each $X_i$ is Bernoulli with $E[X_i] = p$ and $\operatorname{var}(X_i) = p(1-p)$. By linearity,

$$
E[X] = np.
$$

Because the trials are independent, so are $X_1, \dots, X_n$, and Theorem 4.7 gives

$$
\operatorname{var}(X) = np(1-p).
$$

This replaces the unpleasant sum $\sum_k k\binom{n}{k}p^k(1-p)^{n-k}$ in the lecture slides. *Check* for the marksman of Section 4.4 ($n = 10$, $p = 0.2$): the mean is $2$ and the variance is $10\cdot 0.2\cdot 0.8 = 1.6$, and a direct sum over the PMF gives the same two numbers.

### The hat problem

$n$ people throw their hats into a box and each picks one at random. Let $X$ be the number who get their own hat. Let $X_i = 1$ if person $i$ gets their own hat, and 0 otherwise, so $X = X_1 + \cdots + X_n$. Each person is equally likely to receive any of the $n$ hats, so $P(X_i = 1) = 1/n$ and $E[X_i] = 1/n$.

The $X_i$ are *not* independent: if the first $n - 1$ people all have their own hats, the last person must too. But linearity does not care:

$$
E[X] = n\cdot\frac{1}{n} = 1.
$$

On average one person gets their own hat, whether $n = 3$ or $n = 3000$. The answer does not grow with $n$ because each person's chance shrinks as the number of people rises.

For the variance we cannot add variances. Use $\operatorname{var}(X) = E[X^2] - 1$ and expand the square of the sum:

$$
X^2 = \sum_i X_i^2 + \sum_{i \ne j} X_i X_j.
$$

Since $X_i \in \{0, 1\}$, $X_i^2 = X_i$ and $E[X_i^2] = 1/n$. For $i \ne j$, $X_iX_j = 1$ only if both people get their own hats, so by the multiplication rule $P(X_iX_j = 1) = P(X_i = 1)\,P(X_j = 1\mid X_i = 1) = \frac{1}{n}\cdot\frac{1}{n-1}$. There are $n(n-1)$ ordered pairs $(i, j)$ with $i \neq j$. Therefore (for $n \ge 2$)

$$
E[X^2] = n\cdot\frac1n + n(n-1)\cdot\frac{1}{n(n-1)} = 1 + 1 = 2, \qquad \operatorname{var}(X) = 2 - 1 = 1.
$$

> **Worked example 4.11: three hats, checked by listing**
>
> With $n = 3$ there are $3! = 6$ equally likely assignments. Label hats $1, 2, 3$ and the assignment as the list of hats received by persons $1, 2, 3$. The assignment $(1,2,3)$ gives $X = 3$. The three assignments that swap exactly two people ($(2,1,3)$, $(3,2,1)$, $(1,3,2)$) give $X = 1$. The remaining two assignments ($(2,3,1)$ and $(3,1,2)$) give $X = 0$.
>
> So $p_X(0) = \frac26$, $p_X(1) = \frac36$, $p_X(3) = \frac16$, $p_X(2) = 0$. Then $E[X] = \frac{3}{6} + \frac{3}{6} = 1$, $E[X^2] = \frac36 + \frac96 = 2$, and $\operatorname{var}(X) = 1$, as the indicator method predicted. (Note $p_X(2) = 0$: if two people have their own hats, the third does too.)

The indicator method works whenever a count is a sum of yes/no variables, whatever their dependence: expected number of fixed points of a shuffle, expected number of distinct coupons in a handful of draws, expected number of pairs of friends with the same birthday in a class.

## 4.13 A tail-sum formula for the mean

For a random variable $X$ taking values $0, 1, 2, \dots$, there is another way to compute the mean, from its *tail probabilities* $P(X \ge k)$.

> **Theorem 4.8 (tail-sum formula)**
>
> If $X$ takes only non-negative integer values, then $E[X] = \sum_{k=1}^{\infty} P(X \ge k)$.

**Proof.** Write $P(X \ge k) = \sum_{x \ge k} p_X(x)$, so that

$$
\sum_{k=1}^{\infty} P(X \ge k) = \sum_{k=1}^{\infty}\ \sum_{x = k}^{\infty} p_X(x).
$$

This sums $p_X(x)$ over all pairs $(k, x)$ with $1 \le k \le x$. Interchanging the order (legal because every term is non-negative), the value $x$ occurs once for each $k = 1, \dots, x$, that is $x$ times:

$$
\sum_{x = 1}^{\infty}\ \sum_{k = 1}^{x} p_X(x) = \sum_{x=1}^{\infty} x\,p_X(x) = E[X]. \qquad\blacksquare
$$

(The term $x = 0$ contributes nothing to either side.) This is a Problem Set 3 exercise.

*Geometric.* $P(X \ge k) = (1-p)^{k-1}$, since the first $k - 1$ tosses must be tails. The sum $\sum_{k \ge 1}(1-p)^{k-1} = 1/p$ gives the mean at once.

*Discrete uniform on $a, \dots, b$.* Let $Y$ be discrete uniform on the integers $a, \dots, b$, where $0 \le a \le b$ so that $Y$ takes only non-negative values, as Theorem 4.8 requires. For $1 \le k \le a$, $P(Y \ge k) = 1$ ($a$ such terms). For $a < k \le b$, $P(Y \ge k) = \frac{b - k + 1}{b - a + 1}$. Adding the second group, with $j = b - k + 1$ running from $1$ to $b - a$:

$$
E[Y] = a + \frac{1}{b - a + 1}\sum_{j=1}^{b-a} j = a + \frac{(b-a)(b-a+1)/2}{b-a+1} = a + \frac{b-a}{2} = \frac{a+b}{2},
$$

in agreement with the symmetry argument of Section 4.5. *Check* with $a = 2$, $b = 5$ (four values, each with probability $1/4$): $P(Y \ge 1) = P(Y \ge 2) = 1$, $P(Y \ge 3) = 3/4$, $P(Y \ge 4) = 2/4$, $P(Y \ge 5) = 1/4$, and the sum is $2 + 1.5 = 3.5 = (2 + 5)/2$.

## 4.14 The coupon collector problem

### The problem

A cereal box contains one of $K$ equally likely toys, independently from box to box. How many boxes should you expect to buy to collect all $K$? The Fall 2013 tutorial states the same problem for $K = 6$ grades revealed one at a time, and Tutorial 3 reproduces it as a text problem.

### Breaking it into geometric waits

Say you currently own $i$ distinct toys (with $i = 0, 1, \dots, K - 1$). Let $W_i$ be the number of further boxes needed to get a *new* toy. Each box is new with probability $\frac{K - i}{K}$, independently of earlier boxes, so $W_i$ is geometric with parameter $\frac{K-i}{K}$ and (Section 4.9) $E[W_i] = \frac{K}{K - i}$. The total number of boxes is $T = W_0 + W_1 + \cdots + W_{K-1}$. By linearity,

$$
E[T] = \sum_{i=0}^{K-1}\frac{K}{K - i} = K\left(\frac1K + \frac1{K-1} + \cdots + \frac11\right) = K\,H_K, \qquad H_K = \sum_{j=1}^{K}\frac{1}{j}.
$$

$H_K$ is the **$K$-th harmonic number**. Notice that no independence of the $W_i$ was needed for the mean.

> **Worked example 4.12: six grades**
>
> For $K = 6$: $H_6 = 1 + \frac12 + \frac13 + \frac14 + \frac15 + \frac16 = \frac{49}{20} = 2.45$, so $E[T] = 6\cdot 2.45 = 14.7$. This is the value announced in the tutorial. The first grade is free (it is always new), the next costs $6/5 = 1.2$ boxes on average, then $1.5$, $2$, $3$, and finally $6$ boxes just for the last missing grade. The last two grades alone take $3 + 6 = 9$ of the 14.7 boxes: the final waits dominate.
>
> For 10 types $E[T] = 10 H_{10} \approx 29.29$, and for 8 types $E[T] = \frac{761}{35} \approx 21.74$.

For large $K$ the harmonic number grows like $\ln K$, so $E[T] \approx K\ln K$ (more precisely $K\ln K + 0.577K$ plus a small correction). Collecting 100 toys takes about $519$ boxes, five times the number of toys. The interactive below simulates the process and compares the empirical average with $K H_K$.

<!-- visual:i4-2 -->

## 4.15 Sampling people on buses

### The problem

Four buses carry 40, 33, 25 and 50 job-seeking students, 148 in all. Two experiments are performed. In the first, one *student* is chosen uniformly at random, and $X$ is the number of students on that student's bus. In the second, one *bus driver* is chosen uniformly at random, and $Y$ is the number of students on that driver's bus. Which of $E[X]$ and $E[Y]$ is larger? (This is the recitation problem on sampling people on buses.)

### Intuition first

Take it to the extreme, as the recitation does: one bus with 1 student and one with 1000. Choosing a random student almost always lands on the big bus, so $X = 1000$ with probability $1000/1001$ and $E[X] \approx 999$. Choosing a random driver is a coin flip, so $Y$ is 1 or 1000 with equal chances and $E[Y] = 500.5$. Choosing people favours big groups, because big groups contain more people.

### The PMFs

For a student: $p_X(40) = \frac{40}{148}$, $p_X(33) = \frac{33}{148}$, $p_X(25) = \frac{25}{148}$ and $p_X(50) = \frac{50}{148}$, since a bus of size $b$ holds $b$ of the 148 students. For a driver: each bus has probability $1/4$, so $p_Y = \frac14$ at each of 40, 33, 25, 50. Then

$$
E[Y] = \frac{40 + 33 + 25 + 50}{4} = \frac{148}{4} = 37, \qquad E[X] = \frac{40^2 + 33^2 + 25^2 + 50^2}{148} = \frac{5814}{148} = \frac{2907}{74} \approx 39.28.
$$

<!-- visual:f4-5 -->

The bars on the left (students) rise with bus size, those on the right (drivers) are flat. The student-sampling mean sits to the right.

### Why, in general

Let there be $m$ buses with sizes $b_1, \dots, b_m$ and $N = \sum_j b_j$ students. Then $E[Y] = N/m$, $E[Y^2] = \frac1m\sum_j b_j^2$, and $E[X] = \frac1N\sum_j b_j^2$. Dividing,

$$
E[X] = \frac{E[Y^2]}{E[Y]} = E[Y] + \frac{\operatorname{var}(Y)}{E[Y]} \ \ge\ E[Y],
$$

with equality only when all buses have the same size ($\operatorname{var}(Y) = 0$). Check: $E[Y^2] = \frac{5814}{4} = 1453.5$, $\operatorname{var}(Y) = 1453.5 - 37^2 = 84.5$, and $37 + 84.5/37 = 39.28$.

*Beyond the course:* this "size-biased sampling" effect explains why the average student in a university reports a larger class size than the registrar's average, and why, on average, people's friends have more friends than they do (a person shows up as somebody's friend in proportion to how many friends that person has, so picking "a friend" is sampling people with a size bias). The assumption that matters is *how* you sample: the choice of sampling unit changes the distribution.

## 4.16 Unit I in one page

Chapters 1 to 4 form the first unit of the course; the Quiz 1 review slides summarise it as a chain of definitions, each built on the previous one.

| Layer | Objects | Key formulas |
|---|---|---|
| Probability model | sample space, events, axioms | $P(A)\ge 0$, $P(\Omega)=1$, additivity |
| Conditioning | $P(A\mid B)$, total probability, Bayes, independence | $P(A\cap B)=P(B)P(A\mid B)$ |
| Random variable | $X:\Omega\to\mathbb R$, PMF | $p_X(x)=P(X=x)$, $\sum_x p_X(x)=1$ |
| Summaries | mean, variance | $E[g(X)]=\sum_x g(x)p_X(x)$, $\operatorname{var}(X)=E[X^2]-(E[X])^2$ |
| Two variables | joint, marginal, conditional | $p_X(x)=\sum_y p_{X,Y}(x,y)$, $p_{X\mid Y}=p_{X,Y}/p_Y$ |
| Independence | factorisation | $E[XY]=E[X]E[Y]$, $\operatorname{var}(X+Y)=\operatorname{var}(X)+\operatorname{var}(Y)$ |

The review slides add one more rule that we used implicitly: for $Z = g(X, Y)$, the PMF is $p_Z(z) = \sum_{g(x,y)=z}p_{X,Y}(x,y)$ and linearity holds for $g = aX + bY + c$.

A checklist of the errors that appear most often, each of which this chapter met:

- Applying a nonlinear $g$ to the mean: $E[g(X)] \ne g(E[X])$ (Worked example 4.3).
- Adding variances without independence (Worked example 4.9).
- Forgetting to renormalise after conditioning (Worked example 4.6).
- Treating uncorrelated as independent (Section 4.11).
- Sampling the wrong unit: a random person versus a random group (Section 4.15).
- Using the binomial formula when trials are dependent or $p$ varies (Section 4.4).

A Quiz 1 problem rarely tests one layer of the table alone; it chains several. A reliable routine is: (1) name the sample space or the random variables and say which quantity is wanted; (2) write down what is given as a conditional PMF or a probability of an event; (3) combine with the multiplication rule, total probability or Bayes to get a joint or marginal PMF; (4) only then compute means and variances from that PMF; (5) check that the PMF sums to 1 and that the answer has the right units and range. The next example follows this routine through the whole unit.

> **Worked example 4.13: a Unit I problem from start to finish**
>
> A box holds 3 fair coins and 1 two-headed coin. One coin is chosen at random and tossed 3 times; $X$ is the number of heads. (This problem is ours, built to touch every layer of the table.)
>
> *(a) PMF of $X$ (conditioning, total probability).* Given a fair coin, $X$ is binomial with $n = 3$, $p = \frac12$, with probabilities $\frac18, \frac38, \frac38, \frac18$ for $k = 0,1,2,3$. Given the two-headed coin, $X = 3$ for certain. With $P(\text{fair}) = \frac34$:
>
> $p_X(0) = \frac{3}{32}$, $p_X(1) = \frac{9}{32}$, $p_X(2) = \frac{9}{32}$, $p_X(3) = \frac34\cdot\frac18 + \frac14 = \frac{11}{32}$. They sum to $1$.
>
> *(b) Bayes.* $P(\text{fair}\mid X = 3) = \dfrac{\frac34\cdot\frac18}{\frac{11}{32}} = \dfrac{3}{11}$. Three heads in a row make the two-headed coin much more likely than its prior $\frac14$: its posterior is $\frac{8}{11}$.
>
> *(c) Mean and variance (random variable summaries).* $E[X] = \frac{9 + 18 + 33}{32} = \frac{15}{8}$ and $E[X^2] = \frac{9 + 36 + 99}{32} = \frac92$, so $\operatorname{var}(X) = \frac92 - \frac{225}{64} = \frac{63}{64}$. As a check by conditioning (Theorem 4.4), $E[X] = \frac34\cdot\frac32 + \frac14\cdot 3 = \frac{15}{8}$.
>
> *(d) Independence.* Let $H_i$ be "toss $i$ is heads". Then $P(H_1) = P(H_2) = \frac34\cdot\frac12 + \frac14 = \frac58$ and $P(H_1\cap H_2) = \frac34\cdot\frac14 + \frac14 = \frac{7}{16}$, so $P(H_2\mid H_1) = \frac{7}{10} \ne \frac58$. The tosses are **not** independent. They are independent *given the coin* (conditional independence, Section 4.11): the first head is evidence about which coin was drawn.
>
> The slip to avoid in (d) is to multiply $\frac58\cdot\frac58$; the same slip with variances is the second bullet of the checklist above.

The next chapter replaces sums by integrals, so that a random variable can take any value in an interval, and replaces the PMF by the density.

## 4.17 Exercises

1. **(Concept)** Toss a fair coin twice, so $\Omega = \{HH, HT, TH, TT\}$ with probability $1/4$ each. Let $X$ be the number of heads, $Y$ the indicator that the first toss is heads, and $W = X - Y$. (a) Tabulate $X(\omega)$, $Y(\omega)$, $W(\omega)$ for each outcome. (b) Find the PMFs of $X$, $Y$ and $W$. (c) $Y$ and $W$ have the same PMF. Are they the same random variable?
2. **(Computation)** Two fair four-sided dice are rolled and $M$ is the larger of the two results. Find the PMF, mean and variance of $M$, and compare with the smaller die $X$ of Worked examples 4.2 and 4.4.
3. **(Computation)** (Adapted from Recitation 5.) A marksman takes 10 independent shots, each hitting with probability 0.2, and $X$ is the number of hits. (a) What is the probability of no hits? (b) What is the probability of more hits than misses? (c) Find $E[X]$ and $\operatorname{var}(X)$. (d) The marksman pays 3 dollars to enter and receives 2 dollars per hit; the profit is $Y = 2X - 3$. Find $E[Y]$ and $\operatorname{var}(Y)$. (e) If instead he enters free and receives $X^2$ dollars, find the expected payout.
4. **(Proof)** For a random variable $X$ with mean $\mu$ and any constant $c$, show that $E[(X - c)^2] = \operatorname{var}(X) + (\mu - c)^2$. Conclude that $c = \mu$ minimises the mean squared deviation, and give the minimum.
5. **(Computation)** A binomial random variable has $n = 100$ and $p = 0.03$. Compare the exact values of $P(X = 0)$ and $P(X = 2)$ with the Poisson approximation of parameter $\lambda = np$, and compare the exact variance with the variance of the Poisson.
6. **(Application)** (Adapted from Recitation 5, the St. Petersburg paradox.) A fair coin is tossed until the first tail appears. If that happens on toss $n$ you receive $2^n$ dollars. (a) Show that the expectation of the payout does not exist (the sum diverges). (b) A casino stops the game after at most 40 tosses: if the first tail comes at toss $n \le 40$ you receive $2^n$ dollars, and if all 40 tosses are heads you receive $2^{40}$ dollars. What is the expected payout? (c) What is the probability that the payout is at most 8 dollars?
7. **(Computation)** (Adapted from Problem Set 4.) The joint PMF of $X$ and $Y$ is $p_{X,Y}(x, y) = c\,(x^2 + y^2)$ for $x \in \{1, 2, 4\}$ and $y \in \{1, 3\}$, and zero otherwise. (a) Find $c$. (b) Find $P(Y < X)$, $P(Y > X)$, $P(Y = X)$ and $P(Y = 3)$. (c) Find the marginal PMFs. (d) Find $E[X]$, $E[Y]$, $E[XY]$. (e) Find $\operatorname{var}(X)$, $\operatorname{var}(Y)$, $\operatorname{var}(X + Y)$. (f) For $A = \{X \ge Y\}$, find $E[X \mid A]$ and $\operatorname{var}(X \mid A)$.
8. **(Computation)** (Adapted from Problem Set 4.) A three-sided die has $p_X(1) = 1/2$, $p_X(2) = 1/4$, $p_X(3) = 1/4$. It is rolled 6 times, independently. (a) What is the probability that exactly three of the rolls are 3? (b) What is the probability that the first roll is 1, given that exactly two of the six rolls are 1? (c) Given that exactly three rolls are 1 and exactly three are 2, what is the probability that the sequence is 121212? (d) Given that at least one roll is 3, find the conditional PMF of the number of 3's.
9. **(Proof)** (Adapted from Problem Set 4.) $X$ and $Y$ are independent geometric random variables with the same parameter $p$, where $0 < p < 1$. For an integer $n \ge 2$, show that $P(X = i \mid X + Y = n) = \frac{1}{n-1}$ for $i = 1, \dots, n - 1$, and explain in one sentence why the answer does not depend on $p$.
10. **(Computation)** (Adapted from Tutorial 3.) $X$ and $Y$ take values in $\{1, 2, 3\}$ with $p_{X,Y}(x, y)$ equal to $c, c, 2c$ at $x = 1, 2, 3$ for $y = 3$; to $2c, 0, 4c$ for $y = 2$; and to $3c, c, 6c$ for $y = 1$. (a) Find $c$. (b) Find $p_Y(2)$. (c) Let $Z = Y X^2$; find $E[Z \mid Y = 2]$. (d) Conditioned on $X \ne 2$, are $X$ and $Y$ independent? Give a one-line justification. (e) Find the conditional variance of $Y$ given $X = 2$.
11. **(Computation)** Let $X$ be binomial with $n = 10$ and $p = 0.3$ and let $Y$ be geometric with parameter $0.25$, independent of $X$. Let $Z = 2X - 3Y$. Find $E[Z]$ and $\operatorname{var}(Z)$. What would $\operatorname{var}(2X - 3X)$ be?
12. **(Concept)** True or false? Give a reason or a counterexample. (a) $E[1/X] = 1/E[X]$ for $X$ uniform on $\{1, 2\}$. (b) If $X$ and $Y$ are independent, $\operatorname{var}(X - Y) = \operatorname{var}(X) - \operatorname{var}(Y)$. (c) If $X$ and $Y$ are independent, so are $X^2$ and $Y^3$. (d) Two random variables with the same PMF are the same random variable. (e) If $E[XY] = E[X]E[Y]$ then $X$ and $Y$ are independent.
13. **(Computation)** (Adapted from Recitation 6.) A fair die with faces $0, 1, 2, 3$ is thrown once to give $N$; then a fair coin is flipped $N$ times and $K$ is the number of heads. (a) Find $p_N$. (b) Tabulate $p_{N,K}(n, k)$. (c) Find $p_{K\mid N}(k \mid 2)$. (d) Find the PMF of $K$. (e) Find $p_{N\mid K}(n \mid 2)$ and $E[N \mid K = 2]$.
14. **(Application)** Boxes of a cereal each contain one of 8 toys, equally likely and independent. (a) What is the expected number of boxes to collect all 8? (b) What is the expected number of boxes until you own 5 different toys? (c) Starting from 5 different toys, how many more boxes do you expect to need to finish the set?
15. **(Computation)** Four people throw their hats into a box and pick at random. By counting assignments, find the PMF of the number $X$ who get their own hat. Verify $E[X] = 1$ and $\operatorname{var}(X) = 1$ from the PMF.
16. **(Proof)** $X$ and $Y$ are independent geometric random variables with the same parameter $p$, and $M = \min(X, Y)$. (a) Find $P(M \ge k)$. (b) Use the tail-sum formula to find $E[M]$. (c) Evaluate for $p = 1/2$.
17. **(Application)** A school has four classes of 10, 10, 10 and 70 students. A student is chosen at random and $X$ is the size of that student's class; a class is chosen at random and $Y$ is its size. Compute $E[X]$ and $E[Y]$, and verify the identity $E[X] = E[Y] + \operatorname{var}(Y)/E[Y]$.
18. **(Application)** A delivery of 120 km is driven at a constant speed $V$ that is 40 km/h or 60 km/h with probability $1/2$ each. Let $T = 120/V$ be the time. (a) Find $E[V]$, $E[T]$, $\operatorname{var}(V)$. (b) Compare $E[T]$ with $120/E[V]$ and $E[TV]$ with $E[T]E[V]$. (c) If the trip is repeated many times, what is the long-run average speed measured as total distance divided by total time?

### Solutions

> **Solution 4.1**
>
> (a) For $HH$: $X = 2$, $Y = 1$, $W = 1$. For $HT$: $X = 1$, $Y = 1$, $W = 0$. For $TH$: $X = 1$, $Y = 0$, $W = 1$. For $TT$: $X = 0$, $Y = 0$, $W = 0$.
>
> (b) $p_X(0) = \frac14$, $p_X(1) = \frac12$, $p_X(2) = \frac14$. $Y = 1$ on $\{HH, HT\}$, so $p_Y(1) = p_Y(0) = \frac12$. $W = 1$ on $\{HH, TH\}$, so $p_W(1) = p_W(0) = \frac12$ ($W$ is the indicator that the *second* toss is heads).
>
> (c) $Y$ and $W$ have identical PMFs, but they are different functions on $\Omega$: at $HT$, $Y = 1$ and $W = 0$. Having the same PMF means "equally distributed", not "equal".

> **Solution 4.2**
>
> $\{M = 1\} = \{(1,1)\}$, $\{M = 2\} = \{(1,2), (2,1), (2,2)\}$, $\{M = 3\}$ has 5 outcomes, $\{M = 4\}$ has 7. So $p_M = \frac{1}{16}, \frac{3}{16}, \frac{5}{16}, \frac{7}{16}$ for $m = 1, 2, 3, 4$.
>
> $E[M] = \frac{1 + 6 + 15 + 28}{16} = \frac{50}{16} = \frac{25}{8}$. $E[M^2] = \frac{1 + 12 + 45 + 112}{16} = \frac{170}{16} = \frac{85}{8}$. $\operatorname{var}(M) = \frac{85}{8} - \frac{625}{64} = \frac{680 - 625}{64} = \frac{55}{64}$.
>
> Comparison: $M = 5 - \min(5 - F, 5 - S)$, and $5 - F$, $5 - S$ are again fair four-sided dice, so $M$ has the same law as $5 - X$. By Theorem 4.3, $\operatorname{var}(M) = \operatorname{var}(X) = 55/64$, and $E[M] = 5 - 15/8 = 25/8$.

> **Solution 4.3**
>
> (a) $P(X = 0) = 0.8^{10} = 0.1073741824$.
>
> (b) More hits than misses means $X \ge 6$: $P(X \ge 6) = \sum_{k=6}^{10}\binom{10}{k}0.2^k 0.8^{10-k}$. The terms are $0.0055050$ for $k = 6$, $0.0007864$, $0.0000737$, $0.0000041$, $0.0000001$, giving $P \approx 0.006369$ (exactly $62201/9765625$).
>
> (c) $E[X] = np = 2$ and $\operatorname{var}(X) = np(1-p) = 1.6$.
>
> (d) $E[Y] = 2\cdot 2 - 3 = 1$ dollar and $\operatorname{var}(Y) = 4\cdot 1.6 = 6.4$.
>
> (e) $E[X^2] = \operatorname{var}(X) + (E[X])^2 = 1.6 + 4 = 5.6$ dollars. Note $5.6 \ne 2^2$, the warning of Section 4.5.

> **Solution 4.4**
>
> Expand: $E[(X-c)^2] = E[X^2] - 2cE[X] + c^2 = E[X^2] - 2c\mu + c^2$. Add and subtract $\mu^2$: $= (E[X^2] - \mu^2) + (\mu^2 - 2c\mu + c^2) = \operatorname{var}(X) + (\mu - c)^2$.
>
> The second term is non-negative and equals zero only for $c = \mu$. So the mean squared deviation is smallest at $c = \mu$, where it equals $\operatorname{var}(X)$. (This is the sense in which the mean is the best single-number guess under squared error.)

> **Solution 4.5**
>
> Exact: $P(X = 0) = 0.97^{100} \approx 0.047553$ and $P(X = 2) = \binom{100}{2}0.03^2 0.97^{98} \approx 0.225153$. Poisson with $\lambda = 3$: $e^{-3} \approx 0.049787$ and $e^{-3}\cdot 9/2 \approx 0.224042$.
>
> The relative errors are about $4.7\%$ for $k = 0$ and $0.5\%$ for $k = 2$. Variances: binomial $np(1-p) = 100\cdot 0.03\cdot 0.97 = 2.91$, Poisson $\lambda = 3$. The Poisson variance exceeds the binomial's by the factor $1/(1-p)$, which tends to 1 as $p \to 0$.

> **Solution 4.6**
>
> (a) $P(\text{first tail on toss } n) = (1/2)^n$, so the payout $2^n$ has $E = \sum_{n=1}^{\infty}2^n\cdot 2^{-n} = \sum_{n=1}^{\infty}1 = \infty$. The sum does not converge, so the expectation does not exist.
>
> (b) Tosses $n = 1, \dots, 40$ each contribute $2^n\cdot 2^{-n} = 1$ when the first tail occurs at toss $n$; the remaining outcome (40 heads, probability $2^{-40}$) pays $2^{40}$ dollars and contributes $2^{40}\cdot 2^{-40} = 1$. Hence $E = 40 + 1 = 41$ dollars. Each additional toss allowed adds one dollar to the expectation, so the expected value grows only logarithmically in the largest possible payout.
>
> (c) Payout at most 8 dollars means $n \le 3$: $\frac12 + \frac14 + \frac18 = \frac78$. So with probability $7/8$ you win 8 dollars or less. The infinite mean comes from rare enormous payouts, which is why the Recitation 5 handout's simulations of the game show modest observed averages (it reports about 19.2 dollars for 20 plays and 11.2 dollars for 200 plays) despite the infinite mean.

> **Solution 4.7**
>
> (a) $\sum(x^2 + y^2)$ over the six pairs: for each $x$ the $y$-sum is $2x^2 + 1 + 9 = 2x^2 + 10$, so the total is $(2 + 10) + (8 + 10) + (32 + 10) = 12 + 18 + 42 = 72$. So $c = 1/72$.
>
> (b) Pairs with $y < x$: $(2,1), (4,1), (4,3)$ with weights $5, 17, 25$: $P = 47/72$. Pairs with $y > x$: $(1,3), (2,3)$ with weights $10, 13$: $23/72$. $y = x$: $(1,1)$ with weight 2: $2/72 = 1/36$. Total $72/72$. $P(Y = 3) = (10 + 13 + 25)/72 = 48/72 = 2/3$.
>
> (c) $p_X(1) = 12/72 = 1/6$, $p_X(2) = 18/72 = 1/4$, $p_X(4) = 42/72 = 7/12$. $p_Y(1) = (2 + 5 + 17)/72 = 1/3$, $p_Y(3) = 2/3$.
>
> (d) $E[X] = \frac16 + \frac12 + \frac{28}{12} = 3$. $E[Y] = \frac13 + 2 = \frac73$. $E[XY] = \frac{1\cdot 2 + 3\cdot 10 + 2\cdot 5 + 6\cdot 13 + 4\cdot 17 + 12\cdot 25}{72} = \frac{488}{72} = \frac{61}{9}$.
>
> (e) $E[X^2] = \frac16 + 1 + \frac{112}{12} = \frac{21}{2}$, so $\operatorname{var}(X) = \frac{21}{2} - 9 = \frac32$. $E[Y^2] = \frac13 + 6 = \frac{19}{3}$, so $\operatorname{var}(Y) = \frac{19}{3} - \frac{49}{9} = \frac89$. $X$ and $Y$ are dependent ($E[XY] = 61/9 \approx 6.78 \ne 7 = E[X]E[Y]$), so we use the general identity from the proof of Theorem 4.7, $\operatorname{var}(X + Y) = \operatorname{var}(X) + \operatorname{var}(Y) + 2(E[XY] - E[X]E[Y]) = \frac32 + \frac89 + 2\left(-\frac29\right) = \frac{35}{18}$.
>
> (f) $A = \{(1,1), (2,1), (4,1), (4,3)\}$ with weights $2, 5, 17, 25$, $P(A) = 49/72$. $E[X\mid A] = \frac{1\cdot 2 + 2\cdot 5 + 4\cdot 17 + 4\cdot 25}{49} = \frac{180}{49}$. $E[X^2\mid A] = \frac{2 + 20 + 272 + 400}{49} = \frac{694}{49}$, so $\operatorname{var}(X\mid A) = \frac{694}{49} - \frac{32400}{2401} = \frac{1606}{2401} \approx 0.669$.

> **Solution 4.8**
>
> (a) The number of 3's is binomial with $n = 6$, $p = 1/4$: $\binom{6}{3}\left(\frac14\right)^3\left(\frac34\right)^3 = \frac{20\cdot 27}{4096} = \frac{135}{1024}$.
>
> (b) Given exactly two 1's, the pair of positions of the 1's is equally likely to be any of the $\binom62 = 15$ pairs (every such position set has the same probability). Of these, $5$ contain position 1, so the answer is $5/15 = 1/3$.
>
> (c) Given three 1's and three 2's, all $\binom63 = 20$ arrangements are equally likely, so $P(121212) = 1/20$.
>
> (d) Let $K$ be the number of 3's. $P(K \ge 1) = 1 - (3/4)^6 = 3367/4096$. For $k = 1, \dots, 6$, $p_{K\mid K\ge1}(k) = \frac{\binom6k(1/4)^k(3/4)^{6-k}}{3367/4096}$. For example $k = 1$: $\frac{1458/4096}{3367/4096} = \frac{1458}{3367} \approx 0.433$. The numerators for $k = 1, \dots, 6$ are $1458, 1215, 540, 135, 18, 1$ (over 4096), which add to $3367$.

> **Solution 4.9**
>
> By independence, for $1 \le i \le n - 1$: $P(X = i, Y = n - i) = (1-p)^{i-1}p\cdot(1-p)^{n-i-1}p = (1-p)^{n-2}p^2$. This does not depend on $i$. The events $\{X = i, Y = n - i\}$ for $i = 1, \dots, n - 1$ are disjoint and their union is $\{X + Y = n\}$ (both variables are at least 1). So these $n - 1$ events share the probability of $\{X + Y = n\}$ equally, and each has conditional probability $1/(n-1)$.
>
> The factor $(1-p)^{n-2}p^2$ is the same for every split of $n$, so it cancels in the ratio. In words: run the two waits back to back as one sequence of trials, so that $X + Y = n$ says the second success happens at trial $n$; every pattern with exactly one earlier success has the same probability, so the first success (the value of $X$) is equally likely to be at any of the trials $1, \dots, n - 1$.

> **Solution 4.10**
>
> (a) The entries add to $(3 + 1 + 6) + (2 + 0 + 4) + (1 + 1 + 2) = 10 + 6 + 4 = 20$ times $c$, so $c = 1/20$.
>
> (b) $p_Y(2) = 6c = 6/20 = 3/10$.
>
> (c) Given $Y = 2$, the possible $x$ values are 1 and 3 (the entry at $x = 2$ is 0) with conditional probabilities $2/6$ and $4/6$. $Z = 2x^2$ equals $2$ or $18$, so $E[Z\mid Y = 2] = 2\cdot\frac13 + 18\cdot\frac23 = \frac{38}{3}$.
>
> (d) Yes. Let $B = \{X \ne 2\}$ and remove the column $x = 2$. In every remaining row the entry at $x = 3$ is twice the entry at $x = 1$ ($3c, 6c$ for $y = 1$; $2c, 4c$ for $y = 2$; $c, 2c$ for $y = 3$), so each row is proportional to $(1, 2)$ and the conditional joint PMF factors as $p_{X\mid B}(1) = 1/3$, $p_{X\mid B}(3) = 2/3$ times the conditional PMF of $Y$.
>
> (e) Given $X = 2$ the column is $c, 0, c$ for $y = 3, 2, 1$ (the entry at $y = 2$ is 0), so $Y$ is 1 or 3 with probability $1/2$ each. Mean 2, $E[Y^2] = 5$, variance $5 - 4 = 1$.

> **Solution 4.11**
>
> $E[X] = 3$, $\operatorname{var}(X) = 10\cdot 0.3\cdot 0.7 = 2.1$. For $Y$: $E[Y] = 1/0.25 = 4$, $\operatorname{var}(Y) = 0.75/0.0625 = 12$.
>
> By linearity $E[Z] = 2\cdot 3 - 3\cdot 4 = -6$. By independence, $\operatorname{var}(Z) = 4\cdot 2.1 + 9\cdot 12 = 8.4 + 108 = 116.4$.
>
> For $2X - 3X = -X$ the variables are completely dependent, and $\operatorname{var}(-X) = (-1)^2\operatorname{var}(X) = 2.1$. Adding the variances (the independent formula) would wrongly give $4\cdot 2.1 + 9\cdot 2.1 = 27.3$.

> **Solution 4.12**
>
> (a) False. $E[1/X] = \frac12(1) + \frac12\cdot\frac12 = \frac34$ but $1/E[X] = 1/1.5 = 2/3$.
>
> (b) False. The variances add: $\operatorname{var}(X - Y) = \operatorname{var}(X) + \operatorname{var}(Y)$. For independent fair Bernoulli variables, $\operatorname{var}(X - Y) = \frac14 + \frac14 = \frac12$, but the difference of variances is $0$.
>
> (c) True. $P(X^2 = a, Y^3 = b) = \sum_{x : x^2 = a}\sum_{y : y^3 = b}p_X(x)p_Y(y) = \Big(\sum_{x : x^2 = a}p_X(x)\Big)\Big(\sum_{y : y^3 = b}p_Y(y)\Big) = P(X^2 = a)P(Y^3 = b)$.
>
> (d) False. Exercise 1: $Y$ and $W$ have the same PMF but $Y(HT) = 1 \ne 0 = W(HT)$.
>
> (e) False. $X$ uniform on $\{-1, 0, 1\}$ and $Y = X^2$ have $E[XY] = 0 = E[X]E[Y]$ but $Y$ is determined by $X$ (Section 4.11).

> **Solution 4.13**
>
> (a) $p_N(n) = 1/4$ for $n = 0, 1, 2, 3$.
>
> (b) $p_{N,K}(n, k) = \frac14\binom{n}{k}2^{-n}$ for $0 \le k \le n$. The non-zero entries, in units of $\frac{1}{32}$: $n = 0$: $k = 0$: 8. $n = 1$: $k = 0, 1$: 4, 4. $n = 2$: $k = 0, 1, 2$: 2, 4, 2. $n = 3$: $k = 0, 1, 2, 3$: 1, 3, 3, 1. These add to $8 + 8 + 8 + 8 = 32$.
>
> (c) Given $N = 2$, $K$ is binomial$(2, 1/2)$: $p_{K\mid N}(k\mid 2) = \frac14, \frac12, \frac14$ for $k = 0, 1, 2$.
>
> (d) Add the entries of (b) with the same $k$: $p_K(0) = \frac{8 + 4 + 2 + 1}{32} = \frac{15}{32}$, $p_K(1) = \frac{4 + 4 + 3}{32} = \frac{11}{32}$, $p_K(2) = \frac{2 + 3}{32} = \frac{5}{32}$, $p_K(3) = \frac{1}{32}$. They add to $1$, and $E[K] = \frac{11 + 10 + 3}{32} = \frac34$, matching Section 4.8.
>
> (e) $p_{N\mid K}(n\mid 2) = \frac{p_{N,K}(n, 2)}{p_K(2)}$ is nonzero for $n = 2, 3$: $\frac{2/32}{5/32} = \frac25$ and $\frac{3/32}{5/32} = \frac35$. So $E[N\mid K = 2] = 2\cdot\frac25 + 3\cdot\frac35 = \frac{13}{5} = 2.6$. Seeing 2 heads makes the larger roll more likely than before, even though each $N$ had probability $1/4$.

> **Solution 4.14**
>
> (a) $E = 8H_8 = 8\left(1 + \frac12 + \frac13 + \frac14 + \frac15 + \frac16 + \frac17 + \frac18\right) = \frac{761}{35} \approx 21.74$ boxes.
>
> (b) Waiting for the $(i+1)$-th distinct toy after owning $i$ takes $8/(8 - i)$ boxes on average, for $i = 0, \dots, 4$: $E = 8\left(\frac18 + \frac17 + \frac16 + \frac15 + \frac14\right) = \frac{743}{105} \approx 7.08$ boxes.
>
> (c) By linearity, $21.74 - 7.08 \approx 14.67$ boxes, exactly $\frac83 + \frac82 + \frac81 = \frac{44}{3}$. About two thirds of the whole collecting effort is spent on the last three toys.

> **Solution 4.15**
>
> The number of assignments with exactly $k$ people having their own hat is $\binom4k D_{4-k}$, where $D_m$ is the number of arrangements of $m$ hats with nobody correct: $D_0 = 1$, $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$. So the counts for $k = 0, 1, 2, 3, 4$ are $9, 8, 6, 0, 1$ (total 24), and $p_X = \frac{9}{24}, \frac{8}{24}, \frac{6}{24}, 0, \frac{1}{24}$.
>
> $E[X] = \frac{8 + 12 + 4}{24} = 1$. $E[X^2] = \frac{8 + 24 + 16}{24} = 2$. $\operatorname{var}(X) = 2 - 1 = 1$, as the indicator method of Section 4.12 predicts.

> **Solution 4.16**
>
> (a) $\{M \ge k\} = \{X \ge k\}\cap\{Y \ge k\}$. By independence, $P(M \ge k) = (1-p)^{k-1}(1-p)^{k-1} = \big((1-p)^2\big)^{k-1}$.
>
> (b) This is the tail of a geometric variable with parameter $q = 1 - (1-p)^2 = p(2 - p)$, so $E[M] = \sum_{k\ge1}\big((1-p)^2\big)^{k-1} = \frac{1}{1 - (1-p)^2} = \frac{1}{p(2-p)}$.
>
> (c) For $p = 1/2$: $E[M] = \frac{1}{(1/2)(3/2)} = \frac43$. Check: $M$ is geometric with parameter $3/4$, whose mean is $4/3$. Intuitively, two people trying in parallel each succeed with probability $1/2$ per round; at least one succeeds with probability $3/4$.

> **Solution 4.17**
>
> $E[Y] = \frac{10 + 10 + 10 + 70}{4} = 25$. For a student, $p_X(10) = \frac{30}{100}$ and $p_X(70) = \frac{70}{100}$, so $E[X] = 10\cdot 0.3 + 70\cdot 0.7 = 52$.
>
> $E[Y^2] = \frac{300 + 4900}{4} = 1300$, $\operatorname{var}(Y) = 1300 - 625 = 675$, and $E[Y] + \operatorname{var}(Y)/E[Y] = 25 + 27 = 52$. The average student sits in a class more than twice as large as the average class. A single big class dominates the student's experience while contributing only one entry to the class average.

> **Solution 4.18**
>
> (a) $E[V] = 50$. $T = 3$ or $2$ hours with probability $1/2$ each, so $E[T] = 2.5$. $\operatorname{var}(V) = \frac{1600 + 3600}{2} - 2500 = 100$.
>
> (b) $120/E[V] = 2.4 \ne 2.5 = E[T]$. And $TV = 120$ always, so $E[TV] = 120$ while $E[T]E[V] = 125$.
>
> (c) Over $N$ trips, the total time is about $2.5N$ hours (the average time per trip is $2.5$), and the total distance is $120N$ km. So the long-run average speed is $120/2.5 = 48$ km/h, which is less than $E[V] = 50$ km/h. Slower trips last longer and so weigh more in the total time.

## 4.18 Summary

A random variable is a function on the sample space, and the PMF $p_X(x) = P(X = x)$ is the part of the model that one random variable needs. The Bernoulli, binomial, geometric, uniform and Poisson families cover most of the simple models you meet, and each comes with a story. The expectation $E[X] = \sum_x x\,p_X(x)$ is the centre of the PMF, and the expected value rule $E[g(X)] = \sum_x g(x)p_X(x)$ computes the mean of a function without finding its PMF. The variance $E[X^2] - (E[X])^2$ measures the spread. Conditioning produces conditional PMFs, and the total expectation theorem averages conditional means. Joint PMFs hold everything about several variables at once, and independence means the table factors.

What to remember:

- $E[aX + b] = aE[X] + b$ and $\operatorname{var}(aX + b) = a^2\operatorname{var}(X)$; but $E[g(X)] \ne g(E[X])$ in general.
- $E[X + Y] = E[X] + E[Y]$ always. $E[XY] = E[X]E[Y]$ and $\operatorname{var}(X + Y) = \operatorname{var}(X) + \operatorname{var}(Y)$ need independence.
- Binomial: mean $np$, variance $np(1-p)$. Geometric: mean $1/p$, variance $(1-p)/p^2$, memoryless. Poisson: mean and variance both $\lambda$.
- Write a count as a sum of indicators; linearity needs no independence.
- The sampling unit matters: choosing people favours big groups.

## Sources

- MIT OpenCourseWare, 6.041SC Probabilistic Systems Analysis and Applied Probability, Fall 2013 (https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/). Lecture 5 (discrete random variables, PMFs, expectation, variance), Lecture 6 (conditional PMFs, geometric, total expectation, joint PMFs) and Lecture 7 (multiple random variables, independence, binomial revisited, the hat problem): slides (Tsitsiklis) and video transcripts. The Fall 2011 caption transcripts of the same lectures were consulted as an alternate delivery.
- Problem Set 3 and Problem Set 4, with solutions (Exercises 7, 8, 9 and the tail-sum formula of Section 4.13 and the three-sided dice of Worked example 4.5 are adapted from them). Recitation 5 (marksman, expected value rule, buses, St. Petersburg: Exercises 3 and 6), Recitation 6 (die-then-coin: Exercise 13; variance of the geometric: Section 4.9), Recitation 7 (two in a row: Worked example 4.7). Tutorial 3 (Exercises 10 and 14).
- Recitation and tutorial videos: PMF of a Function of a Random Variable (Section 4.3), Joint PMF Drill 1 and Drill 2 (centre-of-mass reasoning, Section 4.10), Sampling People on Buses (Section 4.15), The Coupon Collector Problem (Section 4.14).
- Quiz 1 review slides (the summary table and error checklist of Section 4.16). The past Quiz 1 problems linked from the review were not reproduced; Worked example 4.13 is an original problem written to exercise every layer of the unit.
- Textbook referred to by the course: D. P. Bertsekas and J. N. Tsitsiklis, Introduction to Probability, Sections 2.1 to 2.7 (supplementary; the prose, numbers and exercises here are original except where stated).
- Author-created beyond the course: the joint table of Worked example 4.8, the conditional-independence table of Worked example 4.10, the size-biased sampling remark in Section 4.15, the unit-review routine and Worked example 4.13 in Section 4.16, and the numbers of Exercises 1, 2, 4, 5, 11, 12, 16, 17 and 18.
