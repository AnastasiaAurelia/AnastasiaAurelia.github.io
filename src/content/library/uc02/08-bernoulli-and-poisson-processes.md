## 8.1 Random variables that keep on coming

A web server receives requests. A bank teller watches customers walk in. A Geiger counter clicks whenever an atom decays. A fisherman waits for a bite. In every one of these situations the experiment is not "draw two random variables and stop". The world keeps going, and new random quantities appear one after another, in time. The questions we want to answer are about that evolution: how many requests arrive in the next minute? How long until the tenth customer? If the counter has been silent for an hour, is a click "due"?

Lecture 13 of 6.041 opens the third unit of the course with exactly this point. Tsitsiklis observes that by now we know essentially all the basic tools for calculating distributions; what is new is the study of phenomena that evolve over time, called **random processes** or **stochastic processes**. This chapter studies the two simplest and most important ones, both of them models of *arrivals*:

- the **Bernoulli process**, in discrete time: time is cut into slots, and each slot independently contains an arrival or not;
- the **Poisson process**, its continuous-time counterpart: arrivals may occur at any instant, "completely at random".

Both processes share a property the lecture calls *memorylessness*: what happened in the past has no bearing on the future. Chapter 9 relaxes that assumption and studies Markov chains, where the past matters through a "state".

### What is a random process?

There are two ways to look at a random process, and both are useful.

**First view: a sequence of random variables.** A discrete-time process is a sequence $X_1, X_2, X_3, \ldots$ of random variables defined on one probability space. Here $X_t$ is the random quantity observed at time $t$. We are used to describing a single random variable by its PMF or PDF. For a process that is not enough. Knowing the distribution of each $X_t$ separately says nothing about how they relate; for example, it does not tell us the probability that $X_2 = X_5 = X_7 = 1$. A complete description of a process gives the joint distribution of every finite collection $(X_{t_1}, \ldots, X_{t_m})$. That sounds like an enormous amount of information. For the Bernoulli process it costs nothing, because the $X_t$ will be independent, so every joint PMF is the product of the marginal PMFs.

**Second view: one long experiment.** The whole process is a single experiment with infinitely many stages, as in Chapter 1. Its outcome is an entire infinite sequence, such as $0, 0, 1, 0, 1, 1, 0, \ldots$, and the sample space is the set of all such sequences. The random variable $X_t$ is the function that reads off the $t$-th entry of the outcome. This view lets us ask questions about the infinite future, which the first view cannot even phrase.

### A question about forever

Here is such a question, worked in Lecture 13. Flip a coin with probability $p$ of heads, $0 < p < 1$, forever. What is the probability that *every* flip is a head?

Let $A$ be the event "all flips are heads" and $A_k$ the event "the first $k$ flips are heads". If all flips are heads then certainly the first $k$ are, so $A \subseteq A_k$ and, by the monotonicity of probability, $P(A) \le P(A_k)$. The first $k$ flips are independent, so $P(A_k) = p^k$. Hence

$$
0 \le P(A) \le p^k \qquad \text{for every } k = 1, 2, 3, \ldots
$$

The left side does not depend on $k$, and $p^k \to 0$ as $k \to \infty$ because $0 < p < 1$. A fixed number that is at most every member of a sequence tending to zero must be at most zero. So $P(A) = 0$.

The same argument applies to *any* particular infinite sequence: its probability is at most $c^k$ for every $k$, where $c = \max(p, 1 - p) < 1$ (the first $k$ flips are independent and each flip of the sequence has probability $p$ or $1-p$, at most $c$). Since $c^k \to 0$, the probability is 0. (The bound by a fixed $c < 1$ matters: an infinite product of factors that are each below 1 need not be 0 if the factors creep up towards 1.) Every single outcome has probability zero, yet the outcomes together have probability one. That is exactly the situation of a continuous random variable (Chapter 5), and the lecture makes the analogy concrete: an infinite sequence of 0s and 1s is the binary expansion of a number between 0 and 1, so flipping a fair coin forever is like picking a real number at random. We will not push the analogy further, but it is a first sign that processes over an infinite horizon contain subtleties.

## 8.2 The Bernoulli process

### The model

> **Definition 8.1 (Bernoulli process)**
>
> A **Bernoulli process** with parameter $p$, where $0 < p < 1$, is a sequence $X_1, X_2, \ldots$ of independent random variables, each with $P(X_t = 1) = p$ and $P(X_t = 0) = 1 - p$.

We call $t$ the time, or the slot number. The event $X_t = 1$ is called a *success* at time $t$ or, in the language of the rest of this chapter, an **arrival** at time $t$. Each $X_t$ is a Bernoulli random variable, so (Chapter 4)

$$
E[X_t] = p, \qquad \operatorname{var}(X_t) = p(1 - p).
$$

The lecture's examples: a sequence of weekly lottery wins and losses; the ups and downs of a stock index from day to day (a crude model, but, as Tsitsiklis remarks, a surprisingly hard one to beat); arrivals of customers to a bank, recorded second by second; arrivals of jobs to a server, one slot at a time. The last two are the picture to keep in mind. Time is divided into slots, and in each slot something arrives or nothing does.

Two assumptions are built into the model, and both deserve suspicion in any application.

1. **Independence.** What happens in one slot tells us nothing about any other slot.
2. **Stationarity.** The probability $p$ is the same in every slot.

The lecture tests the second assumption on the bank. At 9:30 in the morning customers arrive at some rate; around noon they come more often. Over a whole day, then, $p$ is not constant. Over a short window, say 10:00 to 10:15, it may well be. A Bernoulli model is therefore a statement about a time window, not a law of nature.

### Two kinds of questions

For any arrival process there are two natural questions, and they are mirror images:

- fix the amount of time, and ask *how many* arrivals occur;
- fix the number of arrivals, and ask *how long* they take.

The first is easy for the Bernoulli process. Let $S$ be the number of arrivals in the first $n$ slots, $S = X_1 + \cdots + X_n$. This is the number of successes in $n$ independent trials with success probability $p$, so $S$ is **binomial** with parameters $n$ and $p$:

$$
p_S(k) = \binom{n}{k} p^k (1 - p)^{n - k}, \qquad k = 0, 1, \ldots, n,
$$

$$
E[S] = np, \qquad \operatorname{var}(S) = np(1 - p).
$$

The mean is the sum of the $n$ means $p$; the variance is the sum of the $n$ variances $p(1-p)$, which is legal because the $X_t$ are independent (Chapter 4). Nothing here is new. The second question, about times, is where the process view pays off. Sections 8.3 and 8.4 answer it.

## 8.3 Interarrival times, memorylessness and fresh starts

### The time of the first arrival

Let $T_1$ be the number of slots up to and including the first arrival. The event $\{T_1 = t\}$ means: slots $1, \ldots, t - 1$ are failures and slot $t$ is a success. By independence

$$
P(T_1 = t) = (1 - p)^{t - 1} p, \qquad t = 1, 2, \ldots
$$

This is the **geometric** PMF with parameter $p$ from Chapter 4, with

$$
E[T_1] = \frac{1}{p}, \qquad \operatorname{var}(T_1) = \frac{1 - p}{p^2}, \qquad P(T_1 > t) = (1 - p)^t .
$$

The tail formula is the probability that the first $t$ slots are all failures. The mean $1/p$ matches intuition: if one slot in five has an arrival, we wait five slots on average.

### Memorylessness at a fixed time

The geometric law is memoryless (Theorem 4.5): given $T_1 > s$, the remaining time $T_1 - s$ is again geometric with parameter $p$. For the process there is a stronger statement, and it is the heart of the chapter.

Suppose we start watching the process at a fixed time $n$, whatever has happened so far. What we see from then on is the sequence $X_{n+1}, X_{n+2}, \ldots$. These are independent Bernoulli($p$) variables, and they are independent of $X_1, \ldots, X_n$, because all the $X_t$ are independent. So the future after time $n$ is *itself a Bernoulli process*, independent of the past. Tsitsiklis's image: you flip coins until 12 o'clock; at 12 o'clock you start watching; whatever happened before is irrelevant to what you see.

### Memorylessness at a random time: the sister in the next room

Now a harder version, from the lecture. Your sister sits in the next room and watches the coin flips. At some moment of *her* choosing she calls you in, and you watch from then on. Is what you see still a Bernoulli process?

It depends on how she chooses the moment.

- She calls you in right after the first success. You then see fresh independent trials: the past (a run of failures and one success) carries no information about the future flips.
- She calls you in right after a run of a hundred successes, saying "something unusual is happening, come and see". You still see ordinary independent trials. Unusual pasts do not create unusual futures. A fair roulette wheel that has shown red three times is not more likely to show black.
- She has seen a recording of the flips, knows that the next ten are successes, and calls you in just before them. Now what you see is certainly not a Bernoulli process: the next ten values are known to be 1.

The difference is foresight. The future after the calling time is a fresh Bernoulli process, independent of the past, provided the decision to call you in at time $n$ depends only on $X_1, \ldots, X_n$, never on later flips. A random time with this property is called a *stopping time* in more advanced courses; the lecture describes it as a time chosen "in a causal way".

> **Theorem 8.1 (fresh start at the first arrival)**
>
> Let $T_1$ be the time of the first arrival of a Bernoulli process with parameter $p$. Then the process after $T_1$, that is $X_{T_1 + 1}, X_{T_1 + 2}, \ldots$, is a Bernoulli process with parameter $p$, and it is independent of $T_1$.

**Proof.** Fix a time $t$ and any pattern of $m$ values $b_1, \ldots, b_m$, each 0 or 1. Let $s = b_1 + \cdots + b_m$ be the number of ones in the pattern. The event

$$
\{T_1 = t\} \cap \{X_{t+1} = b_1, \ldots, X_{t+m} = b_m\}
$$

says that slots $1, \ldots, t-1$ are 0, slot $t$ is 1, and slots $t+1, \ldots, t+m$ follow the pattern. These conditions concern different slots, so by independence its probability is

$$
\big[(1 - p)^{t-1} p\big] \cdot \big[p^{s}(1 - p)^{m - s}\big] = P(T_1 = t) \cdot P(X_1 = b_1, \ldots, X_m = b_m).
$$

Dividing by $P(T_1 = t) > 0$ gives

$$
P(X_{T_1 + 1} = b_1, \ldots, X_{T_1 + m} = b_m \mid T_1 = t) = p^s (1 - p)^{m - s},
$$

which does not depend on $t$. So, whatever the value of $T_1$, the values after $T_1$ have exactly the joint PMF of the first $m$ slots of a Bernoulli process. Since this holds for every $m$ and every pattern, the post-$T_1$ sequence is a Bernoulli process with parameter $p$; and since the conditional distribution is the same for every $t$, it is independent of $T_1$. ∎

The proof used only one fact about $T_1$: the event $\{T_1 = t\}$ is decided by slots $1, \ldots, t$. Any calling rule with that property gives the same conclusion, by the same calculation. The "foresight" rule fails precisely because "call just before ten successes" at time $t$ is decided by slots $t+1, \ldots, t+10$.

### A trap: the first run of losing days

The lecture follows the theorem with an example designed to catch the unwary. You buy a lottery ticket every day; wins form a Bernoulli process with parameter $p$. Let $L$ be the length of the *first string of losing days*. For example, if the outcomes are W W L L L W ..., then the first losing string has length $L = 3$. What is the distribution of $L$?

A tempting argument: "start watching at the day before the losing string begins; from then on we wait for the first win, which is geometric; so $L + 1$ is geometric". This must be wrong, because a geometric variable can equal 1, while $L + 1 \ge 2$ (a losing string has at least one day). The flaw is the calling time. To call you in just before the first loss you must know that the *next* day is a loss: that is foresight.

The correct argument calls you in at the first loss itself. That decision uses only the days up to and including that loss, so it is causal, and from the next day on the days form a fresh Bernoulli process. The string continues until the first win, so $L - 1$ counts the further losing days before the first win in a fresh process. The number of trials up to and including that first win is geometric with parameter $p$, and it equals $(L - 1) + 1 = L$. Hence $L$ **is geometric with parameter** $p$, with mean $1/p$. With $p = 0.3$, say, the first losing streak lasts $1/0.3 \approx 3.33$ days on average. (When $p$ is small, wins are rare and losing streaks are long, as they should be.)

### All the interarrival times

Let $T_1$ be the time of the first arrival, $T_2$ the number of slots after the first arrival up to and including the second, and in general $T_k$ the $k$-th **interarrival time**, the number of slots from arrival $k - 1$ to arrival $k$. By Theorem 8.1, after the first arrival the process starts afresh, independently of $T_1$. So $T_2$, the first arrival time of that fresh process, is geometric with parameter $p$ and independent of $T_1$. Apply the same argument at the second arrival time (again a causal time): the process after it is fresh and independent of everything before it, including $(T_1, T_2)$, so $T_3$ is geometric and independent of $(T_1, T_2)$; and so on. Independence of each $T_k$ from all earlier ones gives joint independence:

> **Key idea: interarrival times of the Bernoulli process**
>
> The interarrival times $T_1, T_2, T_3, \ldots$ of a Bernoulli process with parameter $p$ are independent, and each is geometric with parameter $p$. Conversely, if we start with independent geometric($p$) variables $T_1, T_2, \ldots$ and place arrivals at times $T_1$, $T_1 + T_2$, $T_1 + T_2 + T_3$, ..., we obtain a Bernoulli process with parameter $p$.

The converse holds because an independent geometric gap of $t$ slots is the same as $t - 1$ failures followed by a success, each with the right probabilities and independently. So a Bernoulli process can be described in two equivalent ways: slot by slot (independent coin flips) or gap by gap (independent geometric waits).

> **Worked example 8.1: one server, many questions**
>
> Jobs arrive at a server according to a Bernoulli process with $p = 0.2$ per slot.
>
> (a) Probability of exactly two arrivals in the first 10 slots: $\binom{10}{2}(0.2)^2(0.8)^8 = 45 \cdot 0.04 \cdot 0.16777 = 0.3020$.
>
> (b) Probability that the first arrival is in slot 3: $(0.8)^2(0.2) = 0.128$. Probability that the first five slots are empty: $P(T_1 > 5) = 0.8^5 = 0.3277$.
>
> (c) Given that slots 1 to 5 were empty, the probability that the first arrival is in slot 8: by memorylessness this equals $P(T_1 = 3) = 0.128$. Check directly: $P(T_1 = 8)/P(T_1 > 5) = 0.8^7 \cdot 0.2 / 0.8^5 = 0.8^2 \cdot 0.2 = 0.128$.
>
> (d) Given that the first arrival was in slot 4, the expected slot of the second arrival is $4 + E[T_2] = 4 + 1/0.2 = 9$, because $T_2$ is geometric and independent of $T_1$.

## 8.4 The time of the k-th arrival: the Pascal law

Let $Y_k$ be the slot of the $k$-th arrival. It is the sum of the first $k$ interarrival times,

$$
Y_k = T_1 + T_2 + \cdots + T_k ,
$$

a sum of $k$ independent geometric($p$) random variables. The mean and variance follow at once from the rules for sums of independent variables:

$$
E[Y_k] = \frac{k}{p}, \qquad \operatorname{var}(Y_k) = \frac{k(1 - p)}{p^2}.
$$

For the PMF one could convolve $k$ geometric PMFs, "definitely doable, and extremely tedious", as Lecture 13 puts it. A direct argument is much quicker.

### The PMF by a direct argument

The event $\{Y_k = t\}$ happens exactly when two things happen: slot $t$ has an arrival, and slots $1, \ldots, t - 1$ contain exactly $k - 1$ arrivals. These two events concern disjoint sets of slots, so they are independent. The first has probability $p$. The second is a binomial probability with $t - 1$ trials. Therefore

$$
p_{Y_k}(t) = \binom{t - 1}{k - 1} p^{k - 1}(1 - p)^{(t - 1) - (k - 1)} \cdot p = \binom{t - 1}{k - 1} p^{k}(1 - p)^{t - k}, \qquad t = k, k + 1, \ldots
$$

The range starts at $t = k$, because $k$ arrivals need at least $k$ slots. This is the **Pascal PMF of order** $k$ (also called the negative binomial). For $k = 1$ it reduces to $\binom{t - 1}{0}p(1-p)^{t-1}$, the geometric PMF, as it must.

*Numerical check.* Take $k = 2$ and $p = 0.3$. The formula gives $p_{Y_2}(2) = 1 \cdot 0.09 = 0.09$, $p_{Y_2}(3) = 2 \cdot 0.09 \cdot 0.7 = 0.126$, $p_{Y_2}(4) = 3 \cdot 0.09 \cdot 0.49 = 0.1323$, and $p_{Y_2}(5) = 4 \cdot 0.09 \cdot 0.343 = 0.12348$. So the most likely slot for the second arrival is 4. A convolution check of one value: $Y_2 = 3$ requires $(T_1, T_2) = (1, 2)$ or $(2, 1)$, each with probability $0.3 \cdot (0.7 \cdot 0.3) = 0.063$, total $0.126$. It agrees.

The figure shows Pascal PMFs for $p = 0.3$ and $k = 1, 2, 3, 5$. Notice three things. The PMF for $k = 1$ (geometric) is largest at $t = 1$ and decays; for larger $k$ the PMF becomes a hump that moves right, centred near $k/p$, and spreads out, since the standard deviation $\sqrt{k(1-p)}/p$ grows like $\sqrt{k}$.

<!-- visual:f8-1 -->

### Counting arrivals versus timing them

The two kinds of questions in Section 8.2 are linked by a simple identity. Let $N_t = X_1 + \cdots + X_t$ be the number of arrivals in the first $t$ slots. The $k$-th arrival happens by time $t$ exactly when at least $k$ arrivals have happened by time $t$:

$$
\{Y_k \le t\} = \{N_t \ge k\}, \qquad \text{equivalently} \qquad \{Y_k > t\} = \{N_t \le k - 1\}.
$$

So every Pascal tail probability is a binomial sum, and vice versa. Problem Set 7 asks, for example, for $P(\text{the } i\text{-th success comes before the } j\text{-th failure})$. The $i$-th success precedes the $j$-th failure exactly when the first $i + j - 1$ trials contain at least $i$ successes (if they contain at least $i$ successes they contain at most $j - 1$ failures, and conversely), so the answer is $P(N_{i+j-1} \ge i)$, a binomial sum (Exercise 4).

> **Worked example 8.2: three arrivals by slot 10**
>
> With $p = 0.2$, find the probability that the third arrival occurs exactly in slot 10, and the probability that it occurs after slot 10.
>
> Exactly in slot 10: $p_{Y_3}(10) = \binom{9}{2}(0.2)^3(0.8)^7 = 36 \cdot 0.008 \cdot 0.209715 = 0.0604$.
>
> After slot 10: $P(Y_3 > 10) = P(N_{10} \le 2) = 0.8^{10} + 10 \cdot 0.2 \cdot 0.8^9 + 45 \cdot 0.04 \cdot 0.8^8 = 0.10737 + 0.26844 + 0.30199 = 0.6778$.
>
> The mean of $Y_3$ is $3/0.2 = 15$ slots and its standard deviation is $\sqrt{3 \cdot 0.8}/0.2 = 7.75$ slots, so it is not surprising that waiting beyond slot 10 is more likely than not.

## 8.5 Splitting and merging Bernoulli processes

Arrival streams are often split (a dispatcher sends each job to one of two machines) or merged (a machine receives parts from two suppliers). Lecture 13 ends with these two operations; it asks the class to "digest these two pictures", because both return in continuous time.

### Splitting

Start with a Bernoulli process with parameter $p$. Whenever there is an arrival, flip an independent coin: with probability $q$ send the arrival to stream A, and with probability $1 - q$ to stream B. The routing coins are independent of each other and of the arrival process.

What does stream A look like? In any given slot it has an arrival exactly when the original process has an arrival *and* the routing coin says A. These are independent events, so the probability is $pq$. Is stream A a Bernoulli process? We also need the slots of stream A to be independent of each other. What happens in slot $t$ of stream A is a function of two random quantities belonging to slot $t$: the arrival indicator $X_t$ and the routing coin of slot $t$. All these quantities are independent across slots, and functions of independent random variables are independent. So the slots of stream A are independent, and

$$
\text{stream A is Bernoulli}(pq), \qquad \text{stream B is Bernoulli}\big(p(1 - q)\big).
$$

> **Warning: the two split streams are not independent of each other**
>
> In a single slot, streams A and B cannot both have an arrival, because the original slot holds at most one arrival. So $P(\text{A and B both arrive in slot } t) = 0$, while the product of the marginal probabilities is $pq \cdot p(1 - q) > 0$. Each stream is Bernoulli, but the pair is dependent. This remark is the author's; it matters because Section 8.8 shows that for the Poisson process the dependence disappears in the limit (Exercise 7 makes the comparison).

### Merging

Now start with two *independent* Bernoulli processes with parameters $p$ and $q$, for instance arrivals of men and of women, as in the lecture. The merged process records a 1 in a slot when at least one of the two processes has an arrival there. If both arrive in the same slot, the merged process records a single arrival: it marks *whether* something arrived, not how many things.

The merged slot is empty exactly when both original slots are empty, which by independence has probability $(1 - p)(1 - q)$. So the merged slot has an arrival with probability

$$
1 - (1 - p)(1 - q) = p + q - pq .
$$

The merged slots are independent of each other, by the same "functions of independent things" argument: merged slot $t$ depends only on slot $t$ of each original process. Hence the merged process is Bernoulli with parameter $p + q - pq$. The subtracted term $pq$ is the probability of a collision, an arrival in both processes in the same slot, which would otherwise be counted twice.

The figure shows both operations on a sample timeline. On the left, one stream is split by coin flips into two thinner streams; on the right, two streams are combined slot by slot, and the one collision slot is marked once.

<!-- visual:f8-2 -->

> **Worked example 8.3: a two-machine workshop**
>
> Parts arrive at a workshop according to a Bernoulli process with $p = 0.3$ per minute. Each part is sent to machine A with probability $0.4$ and to machine B with probability $0.6$, independently. Machine A also receives urgent parts from a separate, independent Bernoulli process with parameter $0.05$ per minute.
>
> Routine arrivals at machine A form a Bernoulli process with parameter $0.3 \cdot 0.4 = 0.12$; machine B sees Bernoulli($0.3 \cdot 0.6 = 0.18$).
>
> Machine A's total stream merges two independent Bernoulli processes, with parameters $0.12$ and $0.05$. A minute brings something to A with probability $0.12 + 0.05 - 0.12 \cdot 0.05 = 0.164$. The minutes between busy minutes at A are geometric with mean $1/0.164 = 6.10$ minutes.
>
> Given that a minute brings something to A, the probability that it brings both a routine and an urgent part is $0.006/0.164 = 0.0366$, and the probability that it brings a routine part (with or without an urgent one) is $0.12/0.164 = 0.7317$. These are conditional probabilities $P(B \mid E) = P(E \cap B)/P(E)$ from Chapter 2, with $E$ the event "something arrives at machine A" and $B$ the event in question (both parts, or a routine part).

## 8.6 From slots to continuous time: the Poisson process

### Why we need continuous time

Lecture 14 motivates the Poisson process with the person sitting at the door of the bank. For each one-second slot they mark whether a customer came in. The manager wants more accuracy and asks for millisecond slots. Then the person has a better idea: instead of filling in millions of mostly empty slots, simply write down the exact times at which customers arrive. Time is now continuous, and the record is a set of arrival times on the time axis.

We want a model for such a record that has the same flavour as the Bernoulli process: no slot is special, different stretches of time are independent, and arrivals are "completely random". The model should come with a single parameter, a rate, playing the role of $p$.

Why not keep tiny slots? Because the answer would then depend on the slot width we happened to choose, and we would have to recompute everything whenever the width changed. The limit as the width shrinks should give a clean model that does not mention slots at all. That is the Poisson process.

### The defining properties

Let $P(k, \tau)$ denote the probability of exactly $k$ arrivals in a time interval of length $\tau$. For fixed $\tau$ this is a PMF in $k$, so $\sum_{k=0}^{\infty} P(k, \tau) = 1$.

> **Definition 8.2 (Poisson process)**
>
> An arrival process in continuous time is a **Poisson process with rate** $\lambda > 0$ if:
>
> 1. *Time homogeneity.* The probability $P(k, \tau)$ of $k$ arrivals in an interval depends only on the length $\tau$ of the interval, not on where it lies.
> 2. *Independence.* The numbers of arrivals in disjoint time intervals are independent random variables.
> 3. *Small-interval probabilities.* For an interval of small length $\delta$, the probabilities $P(0, \delta)$, $P(1, \delta)$ and $P(k, \delta)$ for $k \ge 2$ are, up to terms negligible compared with $\delta$, equal to $1 - \lambda\delta$, $\lambda\delta$ and $0$, as displayed below.

In symbols, property 3 reads

$$
P(k, \delta) = \begin{cases} 1 - \lambda\delta + o(\delta), & k = 0,\\ \lambda\delta + o_1(\delta), & k = 1,\\ o_k(\delta), & k \ge 2, \end{cases}
$$

where each $o(\delta)$ term is negligible compared with $\delta$, meaning $o(\delta)/\delta \to 0$ as $\delta \to 0$.

Each assumption is the continuous-time version of a Bernoulli assumption. Time homogeneity replaces "the same $p$ in every slot": any interval of length $\tau$ looks, statistically, like any other. Independence of disjoint intervals replaces independence of slots. The third property says what happens in a very short interval: one arrival with probability approximately proportional to its length, two or more arrivals essentially never. The lecture writes it with approximate equalities, "up to terms of order $\delta^2$"; the $o(\delta)$ notation is the precise version. An equivalent exact statement is

$$
\lim_{\delta \to 0} \frac{P(1, \delta)}{\delta} = \lambda, \qquad \lim_{\delta \to 0}\frac{1 - P(0,\delta) - P(1,\delta)}{\delta} = 0 .
$$

**Why $\lambda$ is called the arrival rate.** The expected number of arrivals in a short interval is $0 \cdot P(0, \delta) + 1 \cdot P(1, \delta) + (\text{terms with } k \ge 2) \approx \lambda\delta$ (the $k \ge 2$ terms are negligible; for the Poisson law derived below one can check that the exact mean is $\lambda\delta$). Dividing by $\delta$: $\lambda$ is the expected number of arrivals *per unit time*. Doubling $\lambda$ doubles the chance that a short interval sees an arrival.

**Where it applies.** Tsitsiklis lists the classic cases: email arrivals within a fixed hour of the day, car accidents, photons emitted by a very weak light source, decays of atoms in a slowly decaying radioactive sample. The common thread is many independent potential sources, each rarely active, so arrivals come "at completely random times" without any additional structure.

> **Where the model fails**
>
> A Poisson model is wrong whenever arrivals interact or the rate changes. Buses on a timetable are too regular. Customers arriving in groups violate the "at most one arrival in a tiny interval" assumption. A shop whose traffic peaks at lunchtime violates time homogeneity over the day (though, as with the bank, a one-hour window may be fine). Aftershocks following an earthquake violate independence.

### Deriving the Poisson PMF

The definition specifies only tiny intervals. To find $P(k, \tau)$ for an interval of any length $\tau$, chop it into $n$ pieces of length $\delta = \tau/n$, with $n$ large.

In each piece there is one arrival with probability approximately $\lambda\delta$ and essentially never more than one. Different pieces are independent by property 2. So the number of pieces containing an arrival is, approximately, the number of successes in a Bernoulli process with $n$ trials and success probability

$$
p = \lambda\delta = \frac{\lambda\tau}{n} .
$$

Notice that $np = \lambda\tau$: the expected number of successes in the slotted approximation equals the expected number of arrivals, as it should. The approximation becomes exact as $n \to \infty$: each piece is wrong by $o(\delta) = o(\tau/n)$, so the $n$ pieces together are wrong by at most $n \cdot o(\tau/n) \to 0$. (This is a derivation at the level of rigour of the course, not a full proof.) So we take the binomial PMF with $p = \lambda\tau/n$ and let $n \to \infty$ with $k$ fixed. Write $\mu = \lambda\tau$ to shorten the formulas, and split the binomial probability into four factors:

$$
\binom{n}{k}\Big(\frac{\mu}{n}\Big)^{k}\Big(1 - \frac{\mu}{n}\Big)^{n - k}
= \underbrace{\frac{n(n-1)\cdots(n-k+1)}{n^k}}_{(\mathrm{i})} \cdot \underbrace{\frac{\mu^k}{k!}}_{(\mathrm{ii})} \cdot \underbrace{\Big(1 - \frac{\mu}{n}\Big)^{n}}_{(\mathrm{iii})} \cdot \underbrace{\Big(1 - \frac{\mu}{n}\Big)^{-k}}_{(\mathrm{iv})}.
$$

To get this, write $\binom{n}{k} = n(n-1)\cdots(n-k+1)/k!$ and $(\mu/n)^k = \mu^k/n^k$, then regroup the $n^k$ with the falling product; and split $(1 - \mu/n)^{n-k}$ as $(1 - \mu/n)^n (1-\mu/n)^{-k}$.

- Factor (i) is a product of $k$ fractions $\frac{n}{n}\cdot\frac{n-1}{n}\cdots\frac{n-k+1}{n}$. Since $k$ is fixed, each tends to 1, so (i) $\to 1$.
- Factor (ii) does not depend on $n$.
- Factor (iii) tends to $e^{-\mu}$, by the limit $(1 + x/n)^n \to e^{x}$ from calculus, with $x = -\mu$. The lecture highlights exactly this limit as the source of the exponential.
- Factor (iv) is a fixed power of a number tending to 1, so it tends to 1.

Multiplying the limits gives the **Poisson PMF**:

$$
P(k, \tau) = e^{-\lambda\tau}\frac{(\lambda\tau)^k}{k!}, \qquad k = 0, 1, 2, \ldots
$$

So $N_\tau$, the number of arrivals in an interval of length $\tau$, is a Poisson random variable with parameter $\lambda\tau$. Its probabilities add up to 1, because $\sum_k (\lambda\tau)^k/k! = e^{\lambda\tau}$ (the exponential series). Unlike the binomial, the Poisson PMF gives positive probability to every number $k$: an interval contains infinitely many potential mini-slots, so in principle any number of arrivals is possible, though large numbers are very unlikely.

**Mean and variance.** The slotted approximation suggests the answer: the binomial mean $np$ equals $\lambda\tau$ for every $n$, and the binomial variance $np(1 - p) = \lambda\tau(1 - \lambda\tau/n)$ tends to $\lambda\tau$. Indeed (Chapter 4 computed these from the PMF)

$$
E[N_\tau] = \lambda\tau, \qquad \operatorname{var}(N_\tau) = \lambda\tau .
$$

The mean grows in proportion to both the rate and the length of the interval. The equality of mean and variance is a peculiarity of the Poisson law; the lecture calls it an interesting coincidence.

*Beyond the course: a second derivation of $P(0, \tau)$.* The binomial limit is the course's route. Here is an independent check of the $k = 0$ case using only the three properties. Let $g(\tau) = P(0, \tau)$. No arrival in $[0, \tau + \delta]$ means no arrival in $[0, \tau]$ and none in the next $\delta$; by independence and homogeneity, $g(\tau + \delta) = g(\tau)\,(1 - \lambda\delta + o(\delta))$. Rearranged, $\big(g(\tau + \delta) - g(\tau)\big)/\delta = -\lambda g(\tau) + g(\tau)\,o(\delta)/\delta$, and letting $\delta \to 0$ gives $g'(\tau) = -\lambda g(\tau)$ with $g(0) = 1$. The solution is $g(\tau) = e^{-\lambda\tau}$, in agreement with the formula at $k = 0$.

> **Worked example 8.4: calls to a help desk**
>
> Calls arrive at a help desk as a Poisson process with rate $\lambda = 3$ per hour. Consider a 40-minute period. In hours, $\tau = 2/3$, so $\lambda\tau = 3 \cdot \tfrac{2}{3} = 2$ calls are expected. (The units must match: rate per hour times time in hours.)
>
> No calls: $P(0, \tau) = e^{-2} = 0.1353$. One call: $P(1, \tau) = 2e^{-2} = 0.2707$. Two calls: $P(2, \tau) = \tfrac{2^2}{2}e^{-2} = 0.2707$. Three or more: $1 - e^{-2}(1 + 2 + 2) = 1 - 5e^{-2} = 0.3233$.
>
> *How good is a slotted approximation?* Treat each of the 40 minutes as a Bernoulli trial with $p = 3/60 = 0.05$. Then $P(\text{no call}) \approx 0.95^{40} = 0.1285$ and $P(\text{two calls}) \approx \binom{40}{2}(0.05)^2(0.95)^{38} = 0.2777$, close to the Poisson values $0.1353$ and $0.2707$ but not equal. With one-second slots, $n = 2400$ and $p = 1/1200$, the Bernoulli answer for "no call" is $(1 - 1/1200)^{2400} = 0.13522$, within $0.00012$ of $e^{-2} = 0.13534$.

The interactive lets you carry out this refinement yourself. Choose the expected number $\lambda\tau$ of arrivals and the number $n$ of slots. The panel draws a sample path of the slotted process and compares the binomial PMF with the Poisson PMF. Start at $n = 10$ and increase $n$: the two PMFs merge, and the readout "probability that some slot would hold two or more Poisson arrivals" falls towards zero. That vanishing probability is the reason the slotted model, which allows at most one arrival per slot, converges to the Poisson model.

<!-- visual:i8-1 -->

### Sums of independent Poisson random variables

The process view gives a free proof of a fact that is tedious to prove by convolution. Lecture 14 takes a Poisson process with rate 1 and two adjacent intervals, $[0, 2]$ and $(2, 5]$. The counts in them are Poisson with means 2 and 3, and they are independent by property 2. Their sum is the number of arrivals in $[0, 5]$, which is Poisson with mean 5.

In general, if $N_1$ and $N_2$ are independent Poisson random variables with means $\mu_1$ and $\mu_2$, take a Poisson process of rate 1 and adjacent intervals of lengths $\mu_1$ and $\mu_2$. The counts in these intervals have exactly the joint distribution of $(N_1, N_2)$ (independent Poissons with these means), so $N_1 + N_2$ has the distribution of the count in an interval of length $\mu_1 + \mu_2$:

> **Theorem 8.2 (sums of independent Poisson variables)**
>
> If $N_1, \ldots, N_m$ are independent Poisson random variables with means $\mu_1, \ldots, \mu_m$, then $N_1 + \cdots + N_m$ is Poisson with mean $\mu_1 + \cdots + \mu_m$.

The argument quietly assumes that a Poisson process exists, which the construction from exponential gaps in Section 8.7 provides. A direct proof by convolution is also short. For two variables, $\sum_{j=0}^{k} e^{-\mu_1}\frac{\mu_1^j}{j!}e^{-\mu_2}\frac{\mu_2^{k-j}}{(k-j)!} = \frac{e^{-(\mu_1+\mu_2)}}{k!}\sum_{j}\binom{k}{j}\mu_1^j\mu_2^{k-j} = e^{-(\mu_1 + \mu_2)}\frac{(\mu_1 + \mu_2)^k}{k!}$ by the binomial theorem.

## 8.7 Interarrival times and the Erlang law

### The time of the k-th arrival

Let $Y_k$ be the time of the $k$-th arrival. Now $Y_k$ is a continuous random variable, so we look for its PDF. The lecture uses the interpretation of a density that has served us since Chapter 5: for small $\delta$,

$$
f_{Y_k}(y)\,\delta \approx P(y \le Y_k \le y + \delta).
$$

For the $k$-th arrival to fall in the short interval $[y, y + \delta]$ we need (up to negligible terms) exactly $k - 1$ arrivals in $[0, y]$ and exactly one arrival in $[y, y + \delta]$. The other possibility, two or more arrivals in the short interval, has probability $o(\delta)$ and does not matter in the limit. The two intervals are disjoint, so the two events are independent, and

$$
f_{Y_k}(y)\,\delta \approx P(k - 1, y) \cdot \lambda\delta = e^{-\lambda y}\frac{(\lambda y)^{k-1}}{(k-1)!}\cdot\lambda\delta .
$$

Cancel $\delta$ and let $\delta \to 0$:

> **Theorem 8.3 (Erlang law)**
>
> The time $Y_k$ of the $k$-th arrival of a Poisson process with rate $\lambda$ has the **Erlang PDF of order** $k$, namely $f_{Y_k}(y) = \lambda^k y^{k-1} e^{-\lambda y}/(k - 1)!$ for $y \ge 0$ (and 0 for $y < 0$).

Written as a display, the Erlang density is

$$
f_{Y_k}(y) = \frac{\lambda^k y^{k-1} e^{-\lambda y}}{(k - 1)!}, \qquad y \ge 0 .
$$

The same argument gave the Pascal PMF in Section 8.4: "$k - 1$ arrivals before, one arrival exactly now". The lecture stresses that the discrete and continuous closed forms come from the same idea.

### A second proof, through counting

The density argument above is heuristic (we cancelled approximations). Here is an exact derivation, which uses the same duality as in Section 8.4. The $k$-th arrival is at or before time $y$ exactly when there are at least $k$ arrivals in $[0, y]$:

$$
F_{Y_k}(y) = P(Y_k \le y) = P(N_y \ge k) = 1 - \sum_{j=0}^{k-1} e^{-\lambda y}\frac{(\lambda y)^j}{j!}, \qquad y \ge 0 .
$$

Differentiate term by term. By the product rule, the derivative of $e^{-\lambda y}(\lambda y)^j/j!$ is

$$
-\lambda e^{-\lambda y}\frac{(\lambda y)^j}{j!} + e^{-\lambda y}\frac{j\lambda(\lambda y)^{j-1}}{j!} = \lambda e^{-\lambda y}\Big[\frac{(\lambda y)^{j-1}}{(j-1)!} - \frac{(\lambda y)^j}{j!}\Big],
$$

where for $j = 0$ the first bracket term is absent (it is multiplied by $j = 0$). Summing over $j = 0, \ldots, k - 1$, the bracket telescopes: every term $(\lambda y)^{j}/j!$ appears once with a plus sign (from index $j+1$) and once with a minus sign (from index $j$), except the last minus term. So

$$
f_{Y_k}(y) = \frac{d}{dy}F_{Y_k}(y) = -\lambda e^{-\lambda y}\Big[-\frac{(\lambda y)^{k-1}}{(k-1)!}\Big] = \frac{\lambda^k y^{k-1}e^{-\lambda y}}{(k-1)!},
$$

exactly Theorem 8.3. As a sanity check, the CDF formula gives $F_{Y_k}(0) = 1 - 1 = 0$ and $F_{Y_k}(y) \to 1$ as $y \to \infty$, since each term $e^{-\lambda y}(\lambda y)^j/j!$ tends to 0.

### The first arrival, and all interarrival times

Set $k = 1$: the factor $y^{0}/0!$ is 1, and

$$
f_{Y_1}(y) = \lambda e^{-\lambda y}, \qquad y \ge 0 .
$$

The time of the first arrival is **exponential** with parameter $\lambda$, with mean $1/\lambda$. This is the continuous cousin of the geometric law: the geometric is the discrete version of the exponential, and as the slots shrink the geometric staircase $P(T_1 > t) = (1 - \lambda\delta)^{t/\delta}$ tends to the exponential tail $e^{-\lambda t}$ (Section 5.6 made exactly this passage).

What about the later gaps? The Poisson process inherits all the memorylessness of the Bernoulli process, and the lecture's argument is the limiting one: the Poisson process is a limit of Bernoulli processes, so qualitative properties that hold for every Bernoulli process persist. Concretely, start watching at any time, fixed or chosen causally (for example, at the first arrival). From then on, every short interval of length $\delta$ has probability $\lambda\delta$ of an arrival, independently of everything that has happened. The future is a fresh Poisson process with rate $\lambda$, independent of the past. So:

> **Key idea: interarrival times of the Poisson process**
>
> Let $T_1 = Y_1$ and $T_k = Y_k - Y_{k-1}$ for $k \ge 2$. The interarrival times $T_1, T_2, \ldots$ of a Poisson process with rate $\lambda$ are independent, and each is exponential with parameter $\lambda$. Hence $Y_k = T_1 + \cdots + T_k$ is a sum of $k$ independent exponentials, with $E[Y_k] = k/\lambda$ and $\operatorname{var}(Y_k) = k/\lambda^2$.

The mean and variance follow from the exponential's mean $1/\lambda$ and variance $1/\lambda^2$ (Chapter 5) and the rules for sums of independent variables. As a by-product we have found, without any convolution, the PDF of a sum of $k$ independent exponentials with the same parameter: it is Erlang of order $k$. Exercise 12 confirms this by convolution.

Lecture 15 phrases the memorylessness of each exponential gap as a statement about light bulbs: a used bulb that has not yet burned out is "exactly as good as a new one". If lifetimes are exponential, a bulb that has already burned for $t$ hours has the same distribution of remaining life as a fresh bulb. Section 5.8 proved this for one exponential; the process statement is that this fresh start happens at every arrival.

> **Where the idea breaks**
>
> Real light bulbs age, so their lifetimes are not exponential and a used bulb is worse than a new one. Memorylessness is a modelling assumption, appropriate for events that are triggered by independent outside causes (a power surge, a phone call) rather than by wear.

The converse of the key idea is also true, and it gives the best way to *simulate* a Poisson process, as the lecture points out. Breaking time into tiny slots and flipping a coin in each would need an enormous number of random draws. Instead, draw independent exponential($\lambda$) times $T_1, T_2, \ldots$ and place arrivals at $T_1$, $T_1 + T_2$, and so on. The resulting arrival times form a Poisson process with rate $\lambda$.

The figure shows Erlang densities for $\lambda = 1$ and $k = 1, 2, 3, 6$. The exponential ($k = 1$) is largest at $y = 0$. For $k \ge 2$ the density is zero at $y = 0$, rises to a peak at $y = (k-1)/\lambda$ (set the derivative of $y^{k-1}e^{-\lambda y}$ to zero), and moves right and spreads as $k$ grows. The time of the 100th arrival is, of course, expected to be much later than the time of the first.

<!-- visual:f8-3 -->

### The Bernoulli–Poisson dictionary

Lecture 14 summarises the analogy in a table. Nothing in it is new, but it is worth learning as a whole.

| | Bernoulli process | Poisson process |
|---|---|---|
| Time | discrete (slots) | continuous |
| Rate | $p$ per trial | $\lambda$ per unit time |
| Number of arrivals | binomial PMF | Poisson PMF |
| Interarrival time | geometric PMF | exponential PDF |
| Time of $k$-th arrival | Pascal PMF | Erlang PDF |
| Memorylessness and fresh start | yes | yes |

> **Worked example 8.5: the fourth call**
>
> Calls arrive at the help desk of Worked example 8.4 at rate $\lambda = 3$ per hour. Let $Y_4$ be the time of the fourth call.
>
> $E[Y_4] = 4/3$ hour, that is 80 minutes, and the standard deviation is $\sqrt{4}/3 = 2/3$ hour, 40 minutes.
>
> Probability that the fourth call arrives within the first hour: $P(Y_4 \le 1) = P(N_1 \ge 4) = 1 - e^{-3}\big(1 + 3 + \tfrac{9}{2} + \tfrac{27}{6}\big) = 1 - 13e^{-3} = 0.3528$.
>
> The density at $y = 1$ hour: $f_{Y_4}(1) = 3^4 \cdot 1^3 \cdot e^{-3}/3! = 13.5e^{-3} = 0.6721$ per hour. So the probability that the fourth call comes in the one-minute window just after the hour mark is about $0.6721 \cdot \tfrac{1}{60} = 0.0112$.

> **Worked example 8.6: Poisson goes fishing**
>
> Lecture 15 notes that *poisson* is French for fish. Suppose fish bite according to a Poisson process with rate $\lambda = 0.5$ per hour (the lecture uses $0.6$ and two hours; our numbers are new). You fish for 3 hours no matter what. If you have caught at least one fish by then, you go home at the 3-hour mark; otherwise you continue until the first catch and then go home.
>
> (a) *Fishing longer than 3 hours.* This happens exactly when no fish bites in the first 3 hours: $P(0, 3) = e^{-1.5} = 0.2231$. Equivalently, $P(T_1 > 3) = \int_3^\infty 0.5e^{-0.5t}\,dt = e^{-1.5}$.
>
> (b) *Fishing between 3 and 6 hours.* This happens exactly when the first bite falls in $(3, 6)$: $P(3 < T_1 < 6) = e^{-1.5} - e^{-3} = 0.1733$. Equivalently, no bite in $[0, 3]$ and at least one in $(3, 6]$: $e^{-1.5}(1 - e^{-1.5})$, the same number.
>
> (c) *Catching at least two fish.* Once the 3 hours are up you catch at most one more fish, and only if you caught none before. So two or more fish requires two or more bites in the first 3 hours: $1 - P(0, 3) - P(1, 3) = 1 - e^{-1.5}(1 + 1.5) = 0.4422$. Equivalently, $P(Y_2 \le 3)$.
>
> (d) *Expected number of fish.* Split into fish caught in $[0, 3]$ and fish caught afterwards. The first part has mean $\lambda \cdot 3 = 1.5$. Afterwards you catch exactly one fish if the first 3 hours were empty, and none otherwise, so the second part has mean $1 \cdot e^{-1.5}$. Total: $1.5 + e^{-1.5} = 1.7231$.
>
> (e) *Expected remaining time, given 4 hours without a catch.* By memorylessness the remaining time is exponential with mean $1/\lambda = 2$ hours. The 4 fruitless hours do not make a bite "due".
>
> (f) *Expected total fishing time.* You fish 3 hours for sure; with probability $e^{-1.5}$ you continue for an exponential time with mean 2. Total: $3 + 2e^{-1.5} = 3.4463$ hours.

## 8.8 Merging and splitting Poisson processes

### Merging

Lecture 14 tells the story with two light bulbs. A red bulb flashes at the times of a Poisson process with rate $\lambda_1$; an independent green bulb flashes at the times of a Poisson process with rate $\lambda_2$. You are colour-blind, so you see only *that* a flash happened. What kind of process do you observe?

Look at a short interval of length $\delta$. Four things can happen, and since the two processes are independent we multiply probabilities:

| | green flashes | green does not |
|---|---|---|
| red flashes | $\lambda_1\delta \cdot \lambda_2\delta$ | $\lambda_1\delta(1 - \lambda_2\delta)$ |
| red does not | $(1 - \lambda_1\delta)\lambda_2\delta$ | $(1 - \lambda_1\delta)(1 - \lambda_2\delta)$ |

Now keep terms of order $\delta$ and discard terms of order $\delta^2$, which are negligible for small $\delta$. The top-left entry, a simultaneous red and green flash, is of order $\delta^2$ and disappears. The top-right entry becomes $\lambda_1\delta$ and the bottom-left becomes $\lambda_2\delta$. So the merged process has, in a short interval,

$$
P(\text{one arrival}) \approx (\lambda_1 + \lambda_2)\delta, \qquad P(\text{two or more}) \approx 0 .
$$

The other two properties of Definition 8.2 also hold. Homogeneity is clear, since neither original process cares where an interval lies. For independence, the counts of the merged process in two disjoint intervals are functions of the original counts in those intervals, and the original counts in disjoint intervals are independent (within each process by property 2, and across processes because the processes are independent). So:

> **Theorem 8.4 (merging)**
>
> The merger of two independent Poisson processes with rates $\lambda_1$ and $\lambda_2$ is a Poisson process with rate $\lambda_1 + \lambda_2$. More generally, merging $m$ independent Poisson processes gives a Poisson process whose rate is the sum of the $m$ rates.

Compare the Bernoulli merger, with parameter $p + q - pq$. The $-pq$ term accounted for collisions. In continuous time collisions have probability of order $\delta^2$, so the rates simply add.

**Where did an arrival come from?** Suppose the merged process has an arrival at some time. Given that an arrival occurs in a short interval, the probability that it is red is the probability of "red only" divided by the probability of "an arrival":

$$
P(\text{red} \mid \text{arrival}) \approx \frac{\lambda_1\delta}{\lambda_1\delta + \lambda_2\delta} = \frac{\lambda_1}{\lambda_1 + \lambda_2}.
$$

The approximation becomes exact as $\delta \to 0$. If the rates are equal, the arrival is red or green with probability $1/2$ each; if red flashes are much more frequent, an arrival is much more likely to be red.

Lecture 15 adds the decisive remark: the *origins of different arrivals are independent*. What happens near one arrival time and near another concerns disjoint stretches of time, and these are independent. So we may picture the merged process as follows: a single Poisson process with rate $\lambda_1 + \lambda_2$ produces arrival times, and each arrival independently flips a coin that says "red" with probability $\lambda_1/(\lambda_1 + \lambda_2)$. In particular the first arrival of the merged process happens at an exponential time with rate $\lambda_1 + \lambda_2$, and which process it came from is independent of when it happened.

### Competing exponentials

This picture solves questions about independent exponential random variables without calculus. Any exponential random variable can be regarded as the first arrival time of a Poisson process. In Tsitsiklis's words, an exponential random variable is "the first act" of a Poisson movie.

Let $X$, $Y$, $Z$ be independent exponentials with parameters $\lambda$, $\mu$, $\nu$. The recitation video "Competing Exponentials" computes $P(X < Y < Z)$, the probability that the three "finish" in this order. View them as the first arrivals of three independent Poisson processes. Then:

- $X$ is the smallest exactly when the first arrival of the merged process (rate $\lambda + \mu + \nu$) comes from the $X$ process: probability $\lambda/(\lambda + \mu + \nu)$.
- After that first arrival, the processes start afresh. Given that the first arrival came from $X$, the order of $Y$ and $Z$ is decided by which of the $Y$ and $Z$ processes has the next arrival, and by the fresh-start property this has nothing to do with what happened before. The $Y$ process wins with probability $\mu/(\mu + \nu)$, by the same origin argument for the merger of the $Y$ and $Z$ processes.

The two events are independent, so

$$
P(X < Y < Z) = \frac{\lambda}{\lambda + \mu + \nu}\cdot\frac{\mu}{\mu + \nu}.
$$

*Sanity check.* If $\lambda = \mu = \nu$ the answer is $\tfrac13 \cdot \tfrac12 = \tfrac16$. By symmetry each of the $3! = 6$ finishing orders is equally likely, so $1/6$ is right. Section 5.9 obtained the same formula with a double integral.

> **Worked example 8.7: three light bulbs**
>
> Three bulbs are switched on together. Their lifetimes are independent and exponential with mean 900 hours, so $\lambda = 1/900$ per hour. How long, on average, until the last bulb dies? (Lecture 15 poses this question with a general $\lambda$; the numbers are ours.)
>
> Picture each bulb's lifetime as the first act of its own Poisson process (as if a dead bulb were replaced on the spot, which does not affect the time of the first death). Split the waiting time into three stages.
>
> Stage 1: from the start to the first death. All three processes are running; the first death is the first arrival of their merger, which has rate $3\lambda$. Expected length: $1/(3\lambda) = 300$ hours.
>
> Stage 2: from the first death to the second. Two bulbs are still on. By memorylessness each is as good as new, so this stage is the first arrival of a merged process with rate $2\lambda$. Expected length: $1/(2\lambda) = 450$ hours.
>
> Stage 3: from the second death to the last. One bulb remains, again as good as new. Expected length: $1/\lambda = 900$ hours.
>
> Total: $E[\max] = \frac{1}{3\lambda} + \frac{1}{2\lambda} + \frac{1}{\lambda} = \frac{11}{6\lambda} = 1650$ hours. As the lecture says, the approach uses no integral at all: rephrase the question in Poisson terms, then use merging and memorylessness.

The figure shows the three stages on a timeline, with the merged process of the surviving bulbs drawn underneath and the rate of each stage marked.

<!-- visual:f8-4 -->

### Splitting

Now reverse the operation. Start with a Poisson process with rate $\lambda$. Each time an arrival occurs, flip an independent coin: with probability $p$ send the arrival to stream A, otherwise to stream B. Lecture 15's example is email traffic leaving a university server, each message routed to a domestic destination with probability $p$ and abroad with probability $1 - p$, independently.

A short interval of length $\delta$ has an arrival in stream A when the original process has an arrival there (probability $\approx \lambda\delta$) and the coin says A (probability $p$): probability $\approx \lambda p\,\delta$. The independence and homogeneity checks are the same as for the Bernoulli process (Section 8.5), using the independence of the coins. So stream A is a Poisson process with rate $\lambda p$, and stream B is a Poisson process with rate $\lambda(1 - p)$. Splitting is also called *thinning*: we keep some arrivals and throw the others away.

The lecture states that each output stream is Poisson. There is a further fact, which the lecture slides do not state and which we prove here for counts in one interval: the two streams are *independent*. This is a genuine difference from the Bernoulli case, where the split streams could not both have an arrival in the same slot.

> **Theorem 8.5 (split streams are independent Poisson)**
>
> Split a Poisson process of rate $\lambda$ by independent coin flips with probability $p$. For any interval of length $\tau$, the counts $N_A$ and $N_B$ of the two streams in that interval are independent Poisson random variables with means $\lambda p\tau$ and $\lambda(1 - p)\tau$.

**Proof.** Let $N = N_A + N_B$ be the total count, Poisson with mean $\lambda\tau$. Given $N = n$, each of the $n$ arrivals independently goes to A with probability $p$, so $N_A$ is binomial. For integers $a, b \ge 0$, with $n = a + b$,

$$
\begin{aligned}
P(N_A = a, N_B = b) &= P(N = a + b)\,P(N_A = a \mid N = a + b)\\
&= e^{-\lambda\tau}\frac{(\lambda\tau)^{a+b}}{(a+b)!}\cdot\frac{(a+b)!}{a!\,b!}p^a(1-p)^b\\
&= e^{-\lambda p\tau}\frac{(\lambda p\tau)^a}{a!}\cdot e^{-\lambda(1-p)\tau}\frac{(\lambda(1-p)\tau)^b}{b!}.
\end{aligned}
$$

In the last step we cancelled $(a+b)!$, split $(\lambda\tau)^{a+b} = (\lambda\tau)^a(\lambda\tau)^b$, and wrote $e^{-\lambda\tau} = e^{-\lambda p\tau}e^{-\lambda(1-p)\tau}$. The joint PMF factors into a Poisson($\lambda p\tau$) PMF in $a$ times a Poisson($\lambda(1-p)\tau$) PMF in $b$, which is exactly what independence with these marginals means. ∎

The theorem says that the information "stream A received 50 messages this hour" tells us nothing about stream B. That is surprising at first: one might think a busy A means a busy original process and therefore a busy B. The Poisson law is precisely balanced so that this effect is cancelled by the opposite one (given the total, more for A means less for B).

> **Worked example 8.8: a buffer fed by three streams**
>
> Items of types A, B and C arrive at a common buffer as independent Poisson processes with rates $a = 2$, $b = 1$ and $c = 1$ items per minute. The buffer is emptied as soon as it holds 6 items. (Tutorial 8 poses this with general rates and a buffer of 10; the numbers here are ours.)
>
> The merged arrival process is Poisson with rate $a + b + c = 4$ per minute, and each item independently has type A, B or C with probabilities $\tfrac{2}{4} = \tfrac12$, $\tfrac14$, $\tfrac14$.
>
> (a) *The first item is A, and exactly one of the next five is A.* The types are independent coin flips: $\tfrac12 \cdot \binom{5}{1}\big(\tfrac12\big)\big(\tfrac12\big)^4 = \tfrac{5}{64} = 0.0781$.
>
> (b) *A discharge contains twice as many A items as B items.* The counts $(n_A, n_B, n_C)$ of a batch of 6 follow the multinomial law (Chapter 3). We need $n_A = 2n_B$ and $n_A + n_B + n_C = 6$, so $(n_A, n_B, n_C)$ is $(0, 0, 6)$, $(2, 1, 3)$ or $(4, 2, 0)$ (we count the degenerate batch with no A and no B items, since $0 = 2 \cdot 0$). The probability is
>
> $\big(\tfrac14\big)^6 + \frac{6!}{2!\,1!\,3!}\big(\tfrac12\big)^2\big(\tfrac14\big)\big(\tfrac14\big)^3 + \frac{6!}{4!\,2!\,0!}\big(\tfrac12\big)^4\big(\tfrac14\big)^2 = \tfrac{1}{4096} + \tfrac{240}{4096} + \tfrac{240}{4096} = \tfrac{481}{4096} = 0.1174.$
>
> (c) *Time between discharges.* After a discharge the merged process starts afresh, and the next discharge happens at its 6th arrival. So the time is Erlang of order 6 with rate 4: density $4^6 t^5 e^{-4t}/5!$, mean $6/4 = 1.5$ minutes, variance $6/16 = 0.375$.
>
> (d) *Exactly one item of each type in a given minute.* The three counts are independent Poisson with means 2, 1 and 1, so the probability is $2e^{-2}\cdot e^{-1}\cdot e^{-1} = 2e^{-4} = 0.0366$.

## 8.9 Random incidence

### The bus paradox

The last topic of Lecture 15 is a "quite curious phenomenon". Buses on a busy avenue are said to arrive as a Poisson process with rate 6 per hour, so the expected time between buses is 10 minutes. (The lecture uses 4 per hour; our numbers are new.) Passengers complain. You go to the stop at some arbitrary time, ask how long ago the last bus left, wait for the next one, and record the length of the gap between the two buses that surround your arrival. Day after day, the gaps you record average about 20 minutes, not 10. Is the company lying?

It need not be. Let $t^\ast$ be your arrival time, and split the gap you observe into two pieces: $U$, from the previous bus to $t^\ast$, and $V$, from $t^\ast$ to the next bus.

- $V$ is the waiting time from a fixed time until the next arrival. By the fresh-start property it is exponential with parameter $\lambda$, mean 10 minutes.
- $U$ is the time back to the most recent arrival. A Poisson process run backwards in time is again a Poisson process: a movie of independent coin flips looks statistically the same when played backwards, and the Poisson process is a limit of such movies. So $U$ is the time to the first arrival of a Poisson process, exponential with parameter $\lambda$, mean 10 minutes. It is independent of $V$, because it depends on a disjoint stretch of time.

(We assume the process has been running "forever", so that there is always a previous bus. If it started at time 0, $U$ would be capped at $t^\ast$.)

So the observed gap $U + V$ is a sum of two independent exponentials: **Erlang of order 2**, with mean $2/\lambda = 20$ minutes. A typical gap between consecutive buses has mean 10; the gap *you happen to land in* has mean 20.

The two numbers answer different questions. "A typical gap" means: number the buses and pick bus number $j$ at random, with all buses equally likely; the gap after it is exponential with mean 10. "The gap containing my arrival" means: pick a *time* at random. Long gaps occupy more of the time axis, so a random time is more likely to fall in a long gap than in a short one. The selection is biased towards long intervals.

How large is the effect? The probability that a typical gap exceeds 30 minutes is $e^{-30/10} = e^{-3} = 0.0498$. The probability that the gap containing your arrival exceeds 30 minutes is, for an Erlang(2) variable, $P(Y_2 > 30) = P(N_{30} \le 1) = e^{-3}(1 + 3) = 4e^{-3} = 0.1991$: four times as large.

### Length-biased sampling for general interarrival times

The phenomenon has nothing specifically to do with the Poisson process. Lecture 15 introduces **renewal processes**: arrival processes whose interarrival times are independent and identically distributed, but not necessarily exponential. A Poisson process is the renewal process with exponential gaps; a Bernoulli process is the renewal process with geometric gaps.

The lecture's simple example: bus gaps are 5 or 10 minutes, equally likely. In the long run there are as many 5-minute gaps as 10-minute gaps, so the average gap is 7.5 minutes. But a 10-minute gap covers twice as much of the time axis. Over a long period with $m$ gaps of each kind, the 10-minute gaps cover $10m$ minutes and the 5-minute gaps cover $5m$. A random arrival time therefore lands in a 10-minute gap with probability $10m/(15m) = 2/3$ and in a 5-minute gap with probability $1/3$. The expected length of the gap containing your arrival is

$$
10\cdot\frac23 + 5\cdot\frac13 = \frac{25}{3} \approx 8.33 \text{ minutes} > 7.5 .
$$

The same argument works for any gap distribution. Suppose the gaps are independent copies of a random variable $T$ with mean $E[T]$. Among a large number $m$ of gaps, roughly $m\,P(T = \ell)$ have length $\ell$ (for a discrete $T$), covering $\ell \cdot m\,P(T = \ell)$ units of time, out of a total of about $m\,E[T]$. So the probability that a random time falls in a gap of length $\ell$ is

$$
\frac{\ell\,P(T = \ell)}{E[T]},
$$

and for a continuous $T$ with density $f_T$ the gap containing a random time has density $\ell f_T(\ell)/E[T]$. This *length-biased* distribution has mean

$$
E[\text{length of the gap containing a random time}] = \sum_\ell \ell\cdot\frac{\ell\,P(T = \ell)}{E[T]} = \frac{E[T^2]}{E[T]} .
$$

The step "roughly $m\,P(T = \ell)$ gaps have length $\ell$" is an appeal to long-run frequencies, made precise by the law of large numbers in Chapter 10; a full proof belongs to renewal theory, beyond this course. Problem Set 7's solutions state the formula $E[T^2]/E[T]$ in exactly this form.

Since $E[T^2] = \operatorname{var}(T) + (E[T])^2$,

$$
\frac{E[T^2]}{E[T]} = E[T] + \frac{\operatorname{var}(T)}{E[T]} \ge E[T],
$$

with equality only when $\operatorname{var}(T) = 0$, that is, when all gaps have the same length. Random incidence never shortens the interval, and it lengthens it more the more variable the gaps are.

*Checks.* For exponential gaps, $E[T] = 1/\lambda$ and $E[T^2] = 2/\lambda^2$, so the formula gives $2/\lambda$, the Erlang(2) mean found above. For the 5-or-10 buses, $E[T^2] = (25 + 100)/2 = 62.5$ and $62.5/7.5 = 8.33$, as computed directly.

**How long do you wait?** Given the gap you land in, your arrival time is uniformly spread over it (every instant of the gap is equally likely to be the one you picked), so on average you wait half of it:

$$
E[\text{wait}] = \frac{E[T^2]}{2E[T]} .
$$

For the 5-or-10 buses this is $62.5/15 = 4.17$ minutes, more than half of the average gap $7.5$. For Poisson buses it is $1/\lambda$, the full mean gap, in agreement with memorylessness.

The interactive below lets you watch the bias happen. Choose a gap distribution and its mean; the panel lays down a long run of gaps, drops random observers on the time axis, and highlights the gaps they land in. Compare the readout "mean gap" with "mean gap containing an observer" and with $E[T^2]/E[T]$. Switch from "fixed length" to "exponential" and notice that the bias grows from nothing to a factor of 2.

<!-- visual:i8-2 -->

### Sampling bias in everyday life

The lecture draws the moral: the word "random" means nothing until the random experiment is specified. Its examples are worth repeating.

- The average family has 4 members, yet the average *person* lives in a family of 6. No contradiction: picking a person at random favours large families, which contain more people.
- Are the buses in a city crowded? Ask the buses (pick a bus at random) and you may hear "mostly empty". Ask the passengers and nearly all say "crowded", because the crowded buses hold most of the passengers and the empty buses have no witnesses.
- Counting chocolate chips: interviewing cookies and interviewing chips give different answers about how many chips a cookie has.

The figure illustrates the 5-or-10 bus example: a timeline of gaps, the share of the axis covered by each kind, and the two averages, "per bus" and "per instant".

<!-- visual:f8-5 -->

### Random incidence under Erlang arrivals

The recitation video "Random Incidence Under Erlang Arrivals" (Problem 6.27 of the text, used in Recitation 17) asks: if the interarrival times are independent Erlang random variables of order 2 with mean $2/\lambda$, what is the distribution of the gap containing a given time $t^\ast$, for a process that has been running for a long time?

The trick is to see the Erlang process inside a Poisson process. An Erlang(2) gap is the sum of two independent exponential($\lambda$) gaps. So take a Poisson process with rate $\lambda$ and keep only every second arrival (the even-numbered ones): the kept arrivals form exactly the Erlang process. The time $t^\ast$ falls in some gap of the Poisson process, and by Poisson random incidence that gap is Erlang of order 2. The gap of the Erlang process containing $t^\ast$ consists of this Poisson gap plus one more Poisson gap, either the one just before it or the one just after it, depending on whether $t^\ast$ falls in the first or the second half of the Erlang gap. In either case we add one independent exponential, so the answer is

$$
\text{gap containing } t^\ast \sim \text{Erlang of order 3}, \qquad \text{mean } \frac{3}{\lambda} .
$$

*Check with the general formula.* An Erlang(2) gap has $E[T] = 2/\lambda$ and $\operatorname{var}(T) = 2/\lambda^2$, so $E[T^2] = 2/\lambda^2 + 4/\lambda^2 = 6/\lambda^2$ and $E[T^2]/E[T] = 3/\lambda$. The two methods agree.

## 8.10 Where memory enters: the checkout counter

Every process in this chapter is memoryless: the future is independent of the past. Lecture 16 shows, with a supermarket checkout counter, how quickly memory appears once arrivals interact with a service mechanism, and this example opens Chapter 9.

Time is slotted. Customers arrive according to a Bernoulli process with parameter $p$, so interarrival times are geometric. When a customer is being served, the clerk in effect flips a coin each slot: with probability $q$ the service ends in that slot, so service times are geometric with parameter $q$. All these coin flips are independent. The arrival process is memoryless; so is the service mechanism. But the *queue length* is not. Will a customer leave at 7:00 PM? If the queue is empty, certainly not; if it is not, with probability $q$. Will the queue be empty at 7:10? That depends very much on whether it was long at 7:00. The past matters through one number, the current queue length, which the lecture calls the *state*.

In one slot, a queue of $i \ge 1$ customers goes up by one if there is an arrival and no service completion (probability $p(1 - q)$), goes down by one if there is a completion and no arrival (probability $q(1 - p)$), and otherwise stays the same (probability $1 - p(1-q) - q(1-p)$, which includes the case of an arrival and a completion in the same slot). From the empty state the queue goes up with probability $p$ and stays at 0 with probability $1 - p$. The lecture caps the store at 10 customers; at the cap, arrivals are turned away and the queue can only go down (probability $q$) or stay.

For example, with $p = 0.3$ and $q = 0.5$, a queue of 2 customers becomes 3 with probability $0.3 \cdot 0.5 = 0.15$, becomes 1 with probability $0.5 \cdot 0.7 = 0.35$, and stays at 2 with probability $0.5$. These transition probabilities are the same for every state between 1 and 9. Chapter 9 develops the theory of such *Markov chains*: models in which the future depends on the past only through the present state.

## 8.11 Exercises

1. **(Concept)** Which of the following are Bernoulli processes? Give a reason in each case. (a) $X_t = 1$ if it rains in your city on day $t$. (b) $X_t = 1$ if a customer enters a bank during second $t$ of the working day, 9:00 to 17:00. (c) A fair die is rolled every minute and $X_t = 1$ if roll $t$ shows a six. (d) $Z_t = X_t X_{t+1}$, where $X_1, X_2, \ldots$ is a Bernoulli process with $p = 1/2$; compute $P(Z_1 = 1, Z_2 = 1)$ and compare with $P(Z_1 = 1)P(Z_2 = 1)$. (e) The values $X_{S+1}, X_{S+2}, \ldots$ of a Bernoulli process, where $S$ is the time at which three successes in a row are first completed.
2. **(Computation)** A Bernoulli process has $p = 0.2$. (a) Find $P(T_1 = 4)$, $E[T_1]$ and $\operatorname{var}(T_1)$. (b) Find the probability of exactly 3 arrivals in the first 10 slots. (c) Find $P(Y_2 = 6)$, $E[Y_2]$ and $\operatorname{var}(Y_2)$.
3. **(Computation)** (Adapted from Problem Set 7.) A salesperson hands out free samples door to door, but only when the door is answered (probability $3/5$) and the resident accepts (probability $2/3$, independent of the door). Calls are independent. (a) Find the probability that the first sample is given on the 4th call. (b) Given that exactly 3 samples were given in the first 7 calls, find the probability that the 4th sample is given on the 10th call. (c) Find the probability that the 2nd sample is given on the 6th call. (d) Given that the 2nd sample was *not* given on the 2nd call, find the conditional probability that it is given on the 6th call. (e) Starting with 2 samples, find the probability that the supply lasts at least 5 calls, that is, the last sample is given on call 5 or later. (f) Starting with $m$ samples, find the mean and variance of the number of calls until the supply runs out.
4. **(Computation)** (Adapted from Problem Set 7.) (a) For a Bernoulli process with parameter $p$, find integers $a$ and $b$ such that $P(Y_5 > 20) = \sum_{x=0}^{a}\binom{b}{x}p^x(1-p)^{b-x}$, and explain why. (b) A fair coin is flipped repeatedly. Find the probability that the 3rd head comes before the 4th tail.
5. **(Proof)** (a) Let $S$ be the first time at which two consecutive successes have been completed (so $X_{S-1} = X_S = 1$ and no earlier pair of consecutive successes exists). Prove that $X_{S+1}, X_{S+2}, \ldots$ is a Bernoulli process with parameter $p$, independent of $S$. (b) Let $R = T_1 - 1$, the slot just before the first success. Show that $X_{R+1}, X_{R+2}, \ldots$ is *not* a Bernoulli process, and explain which step of your proof in (a) fails.
6. **(Computation)** (Adapted from Recitation 14.) Each second, a mosquito lands on you with probability $0.4$ and then bites with probability $0.25$; independently, a tick lands with probability $0.2$ and then bites with probability $0.5$. All events in different seconds are independent. (a) Find the mean and variance of the time between successive bites of any kind. (b) Given that you are bitten in a particular second, find the probability that a mosquito bit you, and the probability that both insects did.
7. **(Concept)** (a) A Bernoulli process with $p = 0.5$ is split by fair coin flips into streams A and B. Compute $P(\text{A and B both arrive in slot 1})$ and $P(\text{A arrives in slot 1})\,P(\text{B arrives in slot 1})$. Are the streams independent? (b) A Poisson process with rate $\lambda$ is split by fair coin flips. Using Theorem 8.5, find $P(N_A = 1, N_B = 1)$ for an interval of length $\tau$ and compare with $P(N_A = 1)P(N_B = 1)$. (c) Explain in words why the answers to (a) and (b) differ.
8. **(Proof)** (Adapted from Tutorial 7, text Problem 6.6.) Let $X_1, X_2, \ldots$ be independent geometric random variables with parameter $p$, and $N$ an independent geometric random variable with parameter $q$. Show that $Y = X_1 + \cdots + X_N$ is geometric with parameter $pq$, by interpreting the variables in a split Bernoulli process. Check that $E[Y]$ agrees with the random-sum formula $E[Y] = E[N]E[X]$ of Chapter 7.
9. **(Computation)** (Adapted from Tutorial 7.) Trains cross a bridge as a Poisson process with rate $1$ per day. (a) A train crossed on day 0. Find the probability that no train crosses on days 1, 2 and 3. (b) Find the probability that no train crosses in the first 2 days and exactly 3 trains cross on day 4. (c) Find the probability that it takes more than 2 days for the 5th train to cross, and the expected time of the 5th train.
10. **(Computation)** (Adapted from Problem Set 7.) In a Poisson process with rate $\lambda$, let $N$ be the number of arrivals in $(0, t]$ and $M$ the number in $(0, t + s]$. (a) Find $p_{M \mid N}(m \mid n)$. (b) Find $p_{N \mid M}(n \mid m)$ and interpret it. (c) Find $E[NM]$. (d) With $\lambda = 2$, $t = 1$, $s = 3$: evaluate $P(N = 1 \mid M = 4)$, $E[NM]$ and $\operatorname{cov}(N, M)$.
11. **(Computation)** (Adapted from Recitation 15.) Jobs of type A and B arrive at a station as independent Poisson processes with rates $2$ and $3$ per minute. (a) Give the PMF, mean and variance of the total number of jobs in a 4-minute interval. (b) Exactly 8 jobs arrived during some interval. Find the probability that exactly 2 of them are of type A. (c) Find the PMF and mean of the number of type B jobs that arrive before the first type A job (counting from time 0).
12. **(Proof)** (a) Show by convolution that the sum of two independent exponential random variables with parameter $\lambda$ has the Erlang PDF of order 2. (b) Show by induction that the sum of $k$ such variables has the Erlang PDF of order $k$. (c) Show that the Erlang PDF of order $k$ integrates to 1, using $\int_0^\infty y^{k-1}e^{-\lambda y}\,dy = (k-1)!/\lambda^k$.
13. **(Application)** (Adapted from Problem Set 7.) A job passes through two stages whose durations $T_1$, $T_2$ are independent exponentials with rate $\lambda$; independently, the machine fails after an exponential time $S$ with rate $\mu$. Find $E[\min\{T_1 + T_2, S\}]$, the expected time until the job finishes or the machine fails, whichever is first. Evaluate it for $\lambda = 2$, $\mu = 1$.
14. **(Application)** (Adapted from Recitation 17.) A patrol officer drives between intersections in independent exponential times with rate $\lambda = 12$ per hour, and at each intersection reports an accident with probability $p = 1/4$, independently. Independently, brief radio calls arrive as a Poisson process with rate $\mu = 1$ per hour. (a) Find the PMF and mean of the number of intersections visited up to and including the first reported accident. (b) Find the PDF of the time between accident reports. (c) Find the probability of exactly 6 reports in 2 hours. (d) Find the PMF of the number of reports between two successive radio calls. (e) Observing at a random time long after the shift began, find the PDF and mean of the time from the last radio call to the next.
15. **(Application)** (Adapted from Problem Set 7.) A dot is marked somewhere on a very long thread, which is then cut into pieces with independent lengths, each distributed like $T$. Let $R$ be the length of the piece containing the dot. Find $E[R]$ when (a) $T$ is exponential with mean 2 metres; (b) $T$ is Erlang of order 3 with mean 2 metres; (c) $T$ is uniform on $[0, 4]$ metres; (d) $T$ equals 2 metres exactly. Explain why (b) and (c) give the same answer.
16. **(Computation)** (Adapted from Problem Set 7.) Cars pass a checkpoint as a Poisson process with rate 3 per minute. The interarrival times are recorded on cards, 4 entries per card, and a full card is immediately replaced. (a) Find the mean and third moment of an interarrival time. (b) Given that no car passed in the last 5 minutes, find the PMF of the number of cars in the next 2 minutes. (c) Find the PDF and mean of the time needed to fill the first 10 cards. (d) Find the mean and variance of the service time of a card chosen at random from a pile of completed cards, and of the card in use at a randomly chosen time.
17. **(Proof)** (Adapted from Problem Set 7.) (a) For a Poisson process with rate $\lambda$, show that given exactly one arrival in $[0, \tau]$, the arrival time is uniform on $[0, \tau]$. (b) Let $G_1, \ldots, G_n$ be disjoint intervals with lengths $c_1, \ldots, c_n$, union $G$ and total length $c$. Show that given $N(G) = k$, the counts $(N(G_1), \ldots, N(G_n))$ have the multinomial distribution with $k$ trials and probabilities $c_i/c$. (c) Evaluate for lengths $1, 2, 3$ and $k = 3$ the probability that each interval contains exactly one arrival.

### Solutions

> **Solution 8.1**
>
> (a) No, in general. Rain on consecutive days is dependent (weather systems last several days) and the probability changes with the season.
>
> (b) Not over the whole day: the arrival probability per second is higher around noon than at 9:00, so $p$ is not constant. Over a short window, say 15 minutes, a Bernoulli model may be a reasonable approximation.
>
> (c) Yes: the rolls are independent and each shows a six with probability $1/6$, so this is a Bernoulli process with $p = 1/6$.
>
> (d) No. Each $Z_t$ is Bernoulli with $P(Z_t = 1) = P(X_t = 1, X_{t+1} = 1) = 1/4$, but $Z_1$ and $Z_2$ share $X_2$. $P(Z_1 = 1, Z_2 = 1) = P(X_1 = X_2 = X_3 = 1) = 1/8$, while $P(Z_1 = 1)P(Z_2 = 1) = 1/16$. The values are dependent.
>
> (e) Yes. Whether three successes in a row have been completed at time $t$ is decided by $X_1, \ldots, X_t$, so $S$ is a causal calling time, and by the argument of Theorem 8.1 the process after $S$ is a fresh Bernoulli process with the same $p$ (Exercise 5 gives the proof for two in a row).

> **Solution 8.2**
>
> (a) $P(T_1 = 4) = 0.8^3 \cdot 0.2 = 0.1024$; $E[T_1] = 1/0.2 = 5$; $\operatorname{var}(T_1) = 0.8/0.04 = 20$.
>
> (b) $\binom{10}{3}(0.2)^3(0.8)^7 = 120 \cdot 0.008 \cdot 0.2097152 = 0.2013$.
>
> (c) By the Pascal formula with $k = 2$: $P(Y_2 = 6) = \binom{5}{1}(0.2)^2(0.8)^4 = 5 \cdot 0.04 \cdot 0.4096 = 0.08192$. As a sum of two independent geometrics, $E[Y_2] = 2/0.2 = 10$ and $\operatorname{var}(Y_2) = 2 \cdot 0.8/0.04 = 40$.

> **Solution 8.3**
>
> A call succeeds with probability $p = \tfrac35 \cdot \tfrac23 = \tfrac25 = 0.4$, independently, so successful calls form a Bernoulli process with $p = 0.4$.
>
> (a) Three failures then a success: $0.6^3 \cdot 0.4 = 0.0864$.
>
> (b) After call 7 the process starts afresh, whatever happened in calls 1 to 7. The 4th sample is on call 10 exactly when calls 8 and 9 fail and call 10 succeeds: $0.6^2 \cdot 0.4 = 0.144$.
>
> (c) $P(Y_2 = 6) = \binom{5}{1}p^2(1-p)^4 = 5 \cdot 0.16 \cdot 0.1296 = 0.10368$.
>
> (d) $P(Y_2 = 2) = p^2 = 0.16$, so $P(Y_2 \ne 2) = 0.84$. Since $\{Y_2 = 6\} \subseteq \{Y_2 \ne 2\}$, the conditional probability is $0.10368/0.84 = 108/875 = 0.1234$.
>
> (e) The supply runs out at the call that gives the 2nd sample, so we need $Y_2 \ge 5$: $1 - \sum_{t=2}^{4}(t-1)p^2(1-p)^{t-2} = 1 - 0.16(1 + 2 \cdot 0.6 + 3 \cdot 0.36) = 1 - 0.16 \cdot 3.28 = 0.4752$.
>
> (f) The number of calls is $Y_m$, Pascal of order $m$: $E[Y_m] = m/p = 2.5m$ and $\operatorname{var}(Y_m) = m(1-p)/p^2 = 3.75m$.

> **Solution 8.4**
>
> (a) $Y_5 > 20$ means that fewer than 5 arrivals occurred in the first 20 slots: $P(Y_5 > 20) = P(N_{20} \le 4) = \sum_{x=0}^{4}\binom{20}{x}p^x(1-p)^{20-x}$. So $a = 4$ and $b = 20$.
>
> (b) The 3rd head precedes the 4th tail exactly when the first $3 + 4 - 1 = 6$ flips contain at least 3 heads. (If they contain at least 3 heads they contain at most 3 tails, so the 3rd head comes first; if they contain at most 2 heads they contain at least 4 tails, so the 4th tail comes first.) Hence the probability is $P(N_6 \ge 3) = \big[\binom63 + \binom64 + \binom65 + \binom66\big]/64 = (20 + 15 + 6 + 1)/64 = 21/32 = 0.65625$.

> **Solution 8.5**
>
> (a) For any $t$, the event $\{S = t\}$ is determined by $X_1, \ldots, X_t$: it says that the first pair of consecutive successes ends at slot $t$. So $\{S = t\} = \{(X_1, \ldots, X_t) \in B_t\}$ for some set $B_t$ of 0-1 strings of length $t$. Fix a pattern $b_1, \ldots, b_m$ with $s$ ones. Then $\{S = t\} \cap \{X_{t+1} = b_1, \ldots, X_{t+m} = b_m\}$ involves the disjoint groups of slots $1, \ldots, t$ and $t + 1, \ldots, t + m$, which are independent, so its probability is $P(S = t)\,p^s(1-p)^{m-s}$. Dividing by $P(S = t)$, the conditional probability of the pattern given $S = t$ is $p^s(1-p)^{m-s}$ for every $t$ (with $P(S = t) > 0$; also $S$ is finite with probability 1, since pairs of successes keep having a positive chance of appearing in each new block of two slots). As in Theorem 8.1, the process after $S$ therefore has the joint PMFs of a Bernoulli process, and its distribution does not depend on the value of $S$, so it is independent of $S$.
>
> (b) By definition $X_{R+1} = X_{T_1} = 1$ with probability 1, whereas in a Bernoulli process the first value is 1 only with probability $p < 1$. The proof fails at the first step: $\{R = t\} = \{T_1 = t + 1\}$ depends on $X_{t+1}$, which is in the "future" of time $t$. The two groups of slots are no longer disjoint, and the factorisation breaks. This is the sister with foresight.

> **Solution 8.6**
>
> (a) Mosquito bites form a Bernoulli process with $p = 0.4 \cdot 0.25 = 0.1$, tick bites an independent one with $q = 0.2 \cdot 0.5 = 0.1$. A second with some bite has probability $r = p + q - pq = 0.19$, and bitten seconds form a Bernoulli process with parameter $0.19$. The time between bites is geometric: mean $1/0.19 = 5.263$ seconds, variance $(1 - 0.19)/0.19^2 = 0.81/0.0361 = 22.44$.
>
> (b) $P(\text{mosquito} \mid \text{bite}) = P(\text{mosquito bite})/P(\text{bite}) = 0.1/0.19 = 0.5263$. $P(\text{both} \mid \text{bite}) = pq/r = 0.01/0.19 = 0.0526$.

> **Solution 8.7**
>
> (a) Slot 1 holds at most one arrival, so $P(\text{A and B in slot 1}) = 0$. But $P(\text{A in slot 1}) = P(\text{B in slot 1}) = 0.5 \cdot 0.5 = 0.25$, with product $0.0625$. The streams are dependent.
>
> (b) By Theorem 8.5, $N_A$ and $N_B$ are independent Poisson with mean $\lambda\tau/2$ each, so $P(N_A = 1, N_B = 1) = P(N_A = 1)P(N_B = 1) = \big(\tfrac{\lambda\tau}{2}\big)^2 e^{-\lambda\tau}$. As a check, compute it directly: two original arrivals, one routed each way, $P(N = 2)\binom21\tfrac14 = e^{-\lambda\tau}\tfrac{(\lambda\tau)^2}{2}\cdot\tfrac12 = \tfrac{(\lambda\tau)^2}{4}e^{-\lambda\tau}$. They agree.
>
> (c) In the Bernoulli process the routing coin of a slot makes A and B compete for a single possible arrival, so information about A in a slot is information about B. In the Poisson process, two arrivals in the same instant have probability zero, and within any interval the Poisson law of the total exactly offsets the competition (Theorem 8.5). The discrete dependence is a collision effect of order $p^2$ per slot, and it disappears in the continuous-time limit.

> **Solution 8.8**
>
> Take a Bernoulli process with parameter $p$. Its interarrival times $X_1, X_2, \ldots$ are independent geometric($p$). Split it: each arrival is kept with probability $q$, by independent coins. Let $N$ be the index of the first kept arrival. The coins are independent Bernoulli($q$) trials, independent of the arrival process, so $N$ is geometric($q$) and independent of the $X_i$; thus $(N, X_1, X_2, \ldots)$ has exactly the joint distribution in the problem. The time of the first kept arrival is $X_1 + \cdots + X_N = Y$. But the kept arrivals form a Bernoulli process with parameter $pq$ (Section 8.5), so the time of its first arrival is geometric($pq$). Hence $Y$ is geometric with parameter $pq$.
>
> Check: $E[N]E[X] = \tfrac1q \cdot \tfrac1p = \tfrac{1}{pq} = E[Y]$. For example, with $p = 0.5$ and $q = 0.4$ both equal 5.

> **Solution 8.9**
>
> (a) Days 1, 2, 3 form an interval of length 3 disjoint from day 0, so the train on day 0 is irrelevant: $P(0, 3) = e^{-3} = 0.0498$.
>
> (b) The intervals "days 0 to 2" and "day 4" are disjoint, so the probability is $P(0, 2)\,P(3, 1) = e^{-2}\cdot\tfrac{e^{-1}}{3!} = \tfrac{e^{-3}}{6} = 0.0083$.
>
> (c) $Y_5 > 2$ exactly when at most 4 trains cross in 2 days, where the count is Poisson with mean 2: $e^{-2}\big(1 + 2 + \tfrac{4}{2} + \tfrac{8}{6} + \tfrac{16}{24}\big) = e^{-2}(1 + 2 + 2 + \tfrac43 + \tfrac23) = 7e^{-2} = 0.9473$. The 5th train comes at an Erlang(5) time with mean $5/1 = 5$ days.

> **Solution 8.10**
>
> (a) Given $N = n$, $M - N$ is the count in $(t, t+s]$, which is independent of $N$ and Poisson with mean $\lambda s$: $p_{M \mid N}(m \mid n) = e^{-\lambda s}\frac{(\lambda s)^{m-n}}{(m-n)!}$ for $m \ge n$.
>
> (b) The joint PMF is $p_{N,M}(n, m) = p_N(n)\,p_{M\mid N}(m \mid n) = e^{-\lambda(t+s)}\frac{\lambda^m t^n s^{m-n}}{n!\,(m-n)!}$. Dividing by $p_M(m) = e^{-\lambda(t+s)}\lambda^m(t+s)^m/m!$ gives $p_{N\mid M}(n \mid m) = \binom{m}{n}\big(\tfrac{t}{t+s}\big)^n\big(\tfrac{s}{t+s}\big)^{m-n}$, $0 \le n \le m$. Interpretation: given $m$ arrivals in $(0, t+s]$, each of them independently falls in $(0, t]$ with probability equal to the fraction of the interval it occupies (compare Exercise 17).
>
> (c) Write $M = N + (M - N)$ with $N$ and $M - N$ independent: $E[NM] = E[N^2] + E[N]E[M - N] = (\lambda t + \lambda^2t^2) + \lambda t \cdot \lambda s$.
>
> (d) Here $t/(t+s) = 1/4$: $P(N = 1 \mid M = 4) = \binom41\tfrac14\big(\tfrac34\big)^3 = \tfrac{27}{64} = 0.4219$. $E[NM] = 2 + 4 + 2 \cdot 6 = 18$. $\operatorname{cov}(N, M) = E[NM] - E[N]E[M] = 18 - 2 \cdot 8 = 2$, which equals $\operatorname{var}(N) = \lambda t$, as it should, because $\operatorname{cov}(N, N + (M - N)) = \operatorname{var}(N) + 0$.

> **Solution 8.11**
>
> (a) The merged process is Poisson with rate $5$ per minute, so the count in 4 minutes is Poisson with mean and variance $20$: $p(n) = e^{-20}20^n/n!$.
>
> (b) Each arrival is type A with probability $2/5$, independently of the others and of the total, so the number of type A among 8 is binomial: $\binom82(0.4)^2(0.6)^6 = 28 \cdot 0.16 \cdot 0.046656 = 0.2090$.
>
> (c) The successive types are independent coin flips with $P(\text{A}) = 0.4$. The number of B jobs before the first A is the number of failures before the first success: $P(K = k) = 0.6^k \cdot 0.4$ for $k = 0, 1, 2, \ldots$, a geometric shifted to start at 0, with mean $1/0.4 - 1 = 1.5$.

> **Solution 8.12**
>
> (a) For $y \ge 0$, $f_{Y_2}(y) = \int_0^y \lambda e^{-\lambda x}\,\lambda e^{-\lambda(y - x)}\,dx = \lambda^2 e^{-\lambda y}\int_0^y dx = \lambda^2 y e^{-\lambda y}$. (The integrand is zero unless $0 \le x \le y$, because both variables are non-negative; the exponents add to $-\lambda y$.) This is the Erlang PDF with $k = 2$.
>
> (b) Suppose $Y_k = T_1 + \cdots + T_k$ has the Erlang PDF of order $k$. Then $Y_{k+1} = Y_k + T_{k+1}$ with $T_{k+1}$ independent of $Y_k$, and for $y \ge 0$
>
> $f_{Y_{k+1}}(y) = \int_0^y \frac{\lambda^k x^{k-1}e^{-\lambda x}}{(k-1)!}\,\lambda e^{-\lambda(y - x)}\,dx = \frac{\lambda^{k+1}e^{-\lambda y}}{(k-1)!}\int_0^y x^{k-1}\,dx = \frac{\lambda^{k+1}e^{-\lambda y}}{(k-1)!}\cdot\frac{y^k}{k} = \frac{\lambda^{k+1}y^k e^{-\lambda y}}{k!}.$
>
> This is the Erlang PDF of order $k + 1$; with (a) as the base case, induction completes the proof.
>
> (c) $\int_0^\infty \frac{\lambda^k y^{k-1}e^{-\lambda y}}{(k-1)!}\,dy = \frac{\lambda^k}{(k-1)!}\cdot\frac{(k-1)!}{\lambda^k} = 1$. (The given integral follows from $k - 1$ integrations by parts, or from substituting $u = \lambda y$ in $\int_0^\infty u^{k-1}e^{-u}\,du = (k-1)!$.)

> **Solution 8.13**
>
> View $T_1$ and $T_2$ as the first two interarrival times of a Poisson process P1 with rate $\lambda$, and $S$ as the first arrival of an independent Poisson process P2 with rate $\mu$. We want the time $Z$ until P1 has had two arrivals or P2 has had one. Merge them: rate $\lambda + \mu$.
>
> The first merged arrival comes after an expected $1/(\lambda + \mu)$. With probability $\mu/(\lambda + \mu)$ it is from P2, and we stop. With probability $\lambda/(\lambda + \mu)$ it is P1's first arrival; then the processes start afresh, and we wait for the next merged arrival (either kind stops us), an extra expected $1/(\lambda + \mu)$. So
>
> $E[Z] = \frac{1}{\lambda + \mu} + \frac{\lambda}{\lambda + \mu}\cdot\frac{1}{\lambda + \mu}.$
>
> With $\lambda = 2$, $\mu = 1$: $E[Z] = \tfrac13 + \tfrac23\cdot\tfrac13 = \tfrac59 = 0.5556$.

> **Solution 8.14**
>
> (a) Each intersection is an independent trial with success (report) probability $1/4$, so the number $N$ of intersections up to the first report is geometric: $p_N(n) = (3/4)^{n-1}(1/4)$, $n \ge 1$, mean 4.
>
> (b) The intersection visits form a Poisson process with rate 12 per hour (exponential gaps), and reports are a split of it with probability $1/4$: a Poisson process with rate 3 per hour. The time between reports has PDF $3e^{-3q}$, $q \ge 0$ (mean 20 minutes).
>
> (c) The count in 2 hours is Poisson with mean 6: $e^{-6}6^6/6! = 0.1606$.
>
> (d) Merge reports (rate 3) and radio calls (rate 1). Starting at a radio call, each subsequent merged arrival is a report with probability $3/4$ and a call with probability $1/4$, independently. The number of reports before the next call is $P(K = k) = (3/4)^k(1/4)$, $k \ge 0$, with mean 3.
>
> (e) Random incidence in the radio-call process: the gap containing a random time is Erlang of order 2 with rate 1, PDF $w e^{-w}$ for $w \ge 0$, mean 2 hours (twice the typical gap of 1 hour).

> **Solution 8.15**
>
> Use $E[R] = E[T^2]/E[T]$ with $E[T] = 2$ in each case; only $E[T^2] = \operatorname{var}(T) + 4$ changes.
>
> (a) Exponential with mean 2: $\operatorname{var}(T) = 4$, $E[T^2] = 8$, $E[R] = 4$ metres (the Erlang(2) mean $2/\lambda$ with $\lambda = 1/2$).
>
> (b) Erlang of order 3 with mean $3/\lambda = 2$, so $\lambda = 1.5$ and $\operatorname{var}(T) = 3/\lambda^2 = 4/3$: $E[T^2] = 16/3$, $E[R] = 8/3 = 2.667$ metres. (Equivalently, by the method of Section 8.9, the dot falls in one of the three exponential sub-pieces, which by Poisson random incidence has mean $2/\lambda$; the other two have mean $1/\lambda$ each; total $4/\lambda = 8/3$.)
>
> (c) Uniform on $[0, 4]$: $E[T^2] = \int_0^4 \ell^2\tfrac14\,d\ell = \tfrac{16}{3}$, so $E[R] = 8/3$ metres.
>
> (d) Constant length: $E[R] = 4/2 = 2$ metres; there is no bias.
>
> (b) and (c) agree because the formula $E[T^2]/E[T] = E[T] + \operatorname{var}(T)/E[T]$ depends only on the mean and the variance, and both distributions have mean 2 and variance $4/3$.

> **Solution 8.16**
>
> (a) $E[T] = 1/3$ minute. $E[T^3] = \int_0^\infty t^3\,3e^{-3t}\,dt = 3!/3^3 = 6/27 = 2/9$ (use $\int_0^\infty t^n e^{-\lambda t}dt = n!/\lambda^{n+1}$).
>
> (b) By memorylessness the past 5 minutes are irrelevant, so the count in the next 2 minutes is Poisson with mean $3 \cdot 2 = 6$: $p_K(k) = e^{-6}6^k/k!$, $k \ge 0$.
>
> (c) Ten cards hold 40 interarrival times, so they are full at the 40th car: Erlang of order 40 with rate 3, PDF $3^{40}d^{39}e^{-3d}/39!$, mean $40/3 = 13.33$ minutes.
>
> (d) A card chosen from the completed pile holds 4 ordinary gaps: Erlang of order 4, mean $4/3$ minutes, variance $4/9$. The card in use at a random time holds 3 ordinary gaps and the gap containing the random time, which is Erlang of order 2 by random incidence: Erlang of order 5, mean $5/3$ minutes, variance $5/9$. The random time favours cards that are in service longer.

> **Solution 8.17**
>
> (a) For $0 \le s \le \tau$, the event $\{T_1 \le s, N_\tau = 1\}$ means one arrival in $[0, s]$ and none in $(s, \tau]$. By independence of disjoint intervals,
>
> $P(T_1 \le s \mid N_\tau = 1) = \frac{\lambda s e^{-\lambda s}\cdot e^{-\lambda(\tau - s)}}{\lambda\tau e^{-\lambda\tau}} = \frac{s}{\tau},$
>
> the CDF of the uniform distribution on $[0, \tau]$.
>
> (b) Write $N_i = N(G_i)$; then $N(G) = N_1 + \cdots + N_n$, so the event $\{N_1 = k_1, \ldots, N_n = k_n\}$ with $\sum k_i = k$ is contained in $\{N(G) = k\}$. The $N_i$ are independent Poisson with means $\lambda c_i$, and $N(G)$ is Poisson with mean $\lambda c$. Hence
>
> $P(N_1 = k_1, \ldots, N_n = k_n \mid N(G) = k) = \frac{\prod_i e^{-\lambda c_i}(\lambda c_i)^{k_i}/k_i!}{e^{-\lambda c}(\lambda c)^k/k!} = \frac{k!}{k_1!\cdots k_n!}\prod_i\Big(\frac{c_i}{c}\Big)^{k_i},$
>
> because the exponentials cancel ($\sum c_i = c$) and $\lambda^k$ cancels. This is the multinomial PMF: given the total, the arrivals are scattered independently and uniformly over $G$.
>
> (c) $\frac{3!}{1!\,1!\,1!}\cdot\frac16\cdot\frac26\cdot\frac36 = 6 \cdot \frac{6}{216} = \frac16$.

## 8.12 Summary

A random process is a single experiment that unfolds in time, described either as a sequence of random variables or as one outcome drawn from a space of whole trajectories. The Bernoulli and Poisson processes are the two basic models of arrivals, one in slotted time and one in continuous time, and their defining feature is independence across time. Independence gives memorylessness, and memorylessness gives the fresh-start property: from any fixed time, or any time chosen without peeking into the future, the process starts over and is independent of the past. Almost every calculation in this chapter is a fresh start in disguise.

The two processes are linked by a limit. Cut continuous time into slots of width $\delta$, give each slot probability $\lambda\delta$ of an arrival, and let $\delta \to 0$: binomial counts become Poisson counts, geometric waits become exponential waits, and Pascal arrival times become Erlang arrival times. Splitting and merging preserve both processes. In discrete time a merged slot has probability $p + q - pq$ and split streams are dependent; in continuous time rates simply add, each arrival's origin is an independent coin flip with odds proportional to the rates, and split streams are independent Poisson processes. Many questions about independent exponentials become easy when they are restated as races between Poisson processes.

Finally, "random" must always be qualified by "random according to which experiment". An observer arriving at an arbitrary time lands in a length-biased interval, of mean $E[T^2]/E[T]$, which for Poisson arrivals is twice the typical gap.

- Bernoulli($p$): counts binomial$(n, p)$; interarrival times independent geometric($p$); $Y_k$ Pascal, $p_{Y_k}(t) = \binom{t-1}{k-1}p^k(1-p)^{t-k}$, mean $k/p$, variance $k(1-p)/p^2$.
- Fresh start: after any causally chosen time the process is a new, independent copy; foresight breaks it.
- Bernoulli merging: $p + q - pq$; splitting: $pq$ and $p(1 - q)$, each Bernoulli but jointly dependent.
- Poisson($\lambda$): homogeneity, independent disjoint intervals, $P(1, \delta) \approx \lambda\delta$; counts $P(k, \tau) = e^{-\lambda\tau}(\lambda\tau)^k/k!$ with mean and variance $\lambda\tau$.
- Interarrival times independent exponential($\lambda$); $Y_k$ Erlang, $f_{Y_k}(y) = \lambda^k y^{k-1}e^{-\lambda y}/(k-1)!$, mean $k/\lambda$, variance $k/\lambda^2$; $P(Y_k \le y) = P(N_y \ge k)$.
- Poisson merging: rate $\lambda_1 + \lambda_2$, origin probability $\lambda_1/(\lambda_1 + \lambda_2)$, origins independent; splitting: independent Poisson streams with rates $\lambda p$ and $\lambda(1-p)$.
- Random incidence: the interval containing an arbitrary time has mean $E[T^2]/E[T] \ge E[T]$; Poisson gives Erlang(2), Erlang(2) gaps give Erlang(3).
- Memory enters with state: a queue fed by a Bernoulli process and served with geometric times is a Markov chain (Chapter 9).

## Sources

Course: MIT OpenCourseWare, 6.041SC *Probabilistic Systems Analysis and Applied Probability*, Fall 2013, taught by John Tsitsiklis: [course home page](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/). Materials used for this chapter:

- Lecture 13 slides and video transcript, "The Bernoulli process": random processes and their two views, the probability of all ones, binomial counts, geometric interarrival times, memorylessness and the sister-in-the-next-room argument, the first string of losing days, the Pascal PMF, splitting and merging (Sections 8.1 to 8.5).
- Lecture 14 slides and video transcript, "The Poisson process": the bank-door motivation, the definition, the Poisson PMF as a binomial limit, the email example, the Erlang PDF by the small-interval argument, exponential interarrivals and simulation, the Bernoulli/Poisson table, sums of Poisson variables, merging and the origin of an arrival (Sections 8.6 to 8.8).
- Lecture 15 slides and video transcript, "Poisson process II": review, Poisson fishing, the "used is as good as new" light bulb, independence of arrival origins, the three-light-bulb problem, splitting of Poisson processes (email routing), random incidence, renewal processes, the 5-or-10-minute bus example and sampling-bias examples (Sections 8.7 to 8.9).
- Lecture 16 slides and video transcript, the checkout counter model (Section 8.10).
- Problem Set 7 and solutions: Exercises 3, 4, 10, 13, 15, 16 and 17 are adapted from its problems, with new numbers.
- Recitation 14 problems and solutions, and the recitation video "Bernoulli Process Practice": Exercise 6 is adapted (new numbers).
- Recitation 15 problems and solutions: Exercise 11 is adapted; its problem 3 is the competing-exponentials computation of Section 8.8.
- Recitation 17 problems and solutions: Exercise 14 is adapted; its problem 3 is the Erlang random-incidence question of Section 8.9.
- Tutorial 7 problems and solutions: Exercises 8 and 9 are adapted.
- Tutorial 8 problems and solutions: Worked example 8.8 is adapted from its buffer problem (new rates and buffer size).
- Recitation videos "Random Incidence Under Erlang Arrivals" and "Competing Exponentials" (Sections 8.8 and 8.9).

All worked examples use new numbers; the course's versions use different parameters. The course textbook is D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability*, 2nd edition, Athena Scientific, Chapter 6; its problems 6.6, 6.14, 6.15, 6.24 and 6.27 appear in the recitation and tutorial handouts quoted above. The textbook itself was not consulted for this chapter beyond the passages reproduced on the course slides. Supplementary, author-added material: the differential-equation check of $P(0, \tau)$, the counting proof of the Erlang law, the proof of Theorem 8.5, the warning about dependence of split Bernoulli streams, and the general length-biasing derivation of Section 8.9.
