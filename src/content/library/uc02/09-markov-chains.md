## 9.1 When the past matters only through the present

Stand at a supermarket checkout and watch for a while. Customers arrive, join the line, and are served one at a time. Suppose it is 7:00 pm and you want to know how likely the line is to be empty at 7:10. The answer clearly depends on what the line looks like now: if eight people are waiting, an empty line ten minutes later is unlikely; if no one is waiting, it is likely. The Bernoulli and Poisson processes of Chapter 8 could not express this. In those processes the future is independent of the past, so knowing the present tells you nothing. Here the present tells you a great deal.

Lecture 16 of 6.041 opens the subject of Markov processes with exactly this checkout counter. Tsitsiklis describes the idea through an analogy with physics. In mechanics the new state of a system a moment later is a function of the old state. A Markov process has the same flavour, "except that there's also some randomness thrown inside the equation". The state jumps at each tick of a clock, and where it jumps is random, with probabilities that depend only on where it is now.

Here is a concrete version of the checkout counter, which we will keep returning to. Time is divided into slots $n = 0, 1, 2, \ldots$ (say, one slot is ten seconds). In each slot:

- a new customer arrives with probability $p = 0.25$, independently of everything else (Bernoulli arrivals, as in Chapter 8);
- if someone is being served, that service ends in this slot with probability $q = 0.5$, independently of everything else (geometric service times);
- the store holds at most 4 customers, so a customer who arrives when 4 are present is turned away.

Let $X_n$ be the number of customers present at time $n$. To predict $X_{n+1}$ you need $X_n$ and nothing else: arrivals and service completions in the next slot are fresh coin flips, and the only way the past enters is through how many people it left in the store. That single observation, "the future depends on the past only through the present", is the Markov property, and the rest of this chapter is about what it lets us compute.

We will answer four kinds of question, in the order of Lectures 16 to 18:

1. Where will the chain be after $n$ steps? (Section 9.4, the $n$-step transition probabilities.)
2. What is the structure of the chain: which states can be left forever, and which keep being revisited? (Sections 9.5 and 9.6.)
3. What does the chain do in the long run? (Sections 9.7 and 9.8, steady-state probabilities.)
4. If the chain can be trapped, where does it end up and how long does that take? (Sections 9.9 and 9.10, absorption probabilities and expected times.)

## 9.2 Markov chains: states, transition probabilities and the Markov property

### The ingredients

A **discrete-time, finite-state Markov chain** has three ingredients.

- A finite set of **states**, which we label $1, 2, \ldots, m$ (or $0, 1, \ldots, m$ when the states are counts, as in the checkout counter).
- A sequence of random variables $X_0, X_1, X_2, \ldots$, where $X_n$ is the state after $n$ transitions. The initial state $X_0$ is either given or random with a known distribution.
- **Transition probabilities** $p_{ij}$, one for each ordered pair of states $(i, j)$, read "p, i to j":

$$
p_{ij} = P(X_{n+1} = j \mid X_n = i).
$$

So $p_{ij}$ is the conditional probability that the next state is $j$ given that the current state is $i$. The index order matters: the first index is where you are, the second is where you go.

The defining assumption is the **Markov property**: given the current state, the rest of the past is irrelevant for the next step. In symbols, for every time $n$ and every possible history $i_0, i_1, \ldots, i_{n-1}$,

$$
P(X_{n+1} = j \mid X_n = i,\ X_{n-1} = i_{n-1},\ \ldots,\ X_0 = i_0) = P(X_{n+1} = j \mid X_n = i) = p_{ij}.
$$

Two separate claims are packed into this line. First, extra information about how you reached state $i$ does not change the probability of jumping to $j$; Tsitsiklis puts it as "no matter how you got there". Second, the number $p_{ij}$ does not depend on $n$: it is the same at every time. Lecture 17 calls this second property **time homogeneity**. All chains in this course are time homogeneous, and from now on "Markov chain" means a time-homogeneous, discrete-time, finite-state Markov chain.

The transition probabilities out of any state must add up to 1, because from state $i$ the chain must go somewhere (possibly back to $i$ itself, a **self-transition**):

$$
\sum_{j = 1}^{m} p_{ij} = \sum_{j = 1}^{m} P(X_{n+1} = j \mid X_n = i) = 1 \qquad\text{for every state } i .
$$

### The state must carry everything relevant

Whether a process is Markov depends on how you choose the state. Lecture 16 makes the point with a ball flying through the air. If the "state" is the ball's position alone, the past is useful: two earlier positions tell you which way the ball is moving. If the state is position *and* velocity, the past adds nothing, and you can predict the motion from the present alone. In the same way, the state of a random system must include every piece of accumulated information that matters for the future. Tsitsiklis calls choosing it "a certain art": there is no mechanical rule, but there is a test. Ask whether knowing more of the past could change your prediction of the next step. If it could, the state is too small.

The physics analogy has a limit worth stating. In mechanics the state determines the future exactly. In a Markov chain the state determines only the *probabilities* of the next step; two copies of the same chain started in the same state will usually follow different paths. What the present pins down is the distribution of the future, not the future itself.

### The transition matrix and the transition diagram

The $m^2$ numbers $p_{ij}$ are collected in the **transition probability matrix**

$$
P = \begin{bmatrix} p_{11} & p_{12} & \cdots & p_{1m}\\ p_{21} & p_{22} & \cdots & p_{2m}\\ \vdots & & \ddots & \vdots\\ p_{m1} & p_{m2} & \cdots & p_{mm} \end{bmatrix}.
$$

Row $i$ lists the probabilities of going from $i$ to each state, so every entry is between 0 and 1 and every row sums to 1. Such a matrix is called *stochastic*.

The same information can be drawn as a **transition diagram**: a node for each state and an arrow from $i$ to $j$, labelled $p_{ij}$, for each transition that is possible. The course's convention, stated in Lecture 17, is that arrows not drawn have probability zero and every arrow drawn has positive probability. The diagram shows at a glance which moves are possible; the matrix is what you compute with.

> **Worked example 9.1: the checkout counter as a matrix**
>
> Take the counter of Section 9.1 with $p = 0.25$, $q = 0.5$ and room for 4 customers, so the states are $0, 1, 2, 3, 4$. Arrivals and service completions are independent, so in each case we multiply probabilities.
>
> From state 0 nobody can leave. A customer arrives with probability $0.25$ (go to 1); otherwise nothing happens (stay at 0, probability $0.75$).
>
> From a middle state $i \in \{1, 2, 3\}$: the state goes up if there is an arrival and no departure, probability $p(1 - q) = 0.25 \cdot 0.5 = 0.125$. It goes down if there is a departure and no arrival, probability $q(1 - p) = 0.5 \cdot 0.75 = 0.375$. It stays put if both happen or neither happens: $pq + (1 - p)(1 - q) = 0.125 + 0.375 = 0.5$. Check: $0.125 + 0.375 + 0.5 = 1$.
>
> From state 4 an arrival is turned away, so only a departure matters: down with probability $0.5$, stay with probability $0.5$.
>
> With rows and columns in the order $0, 1, 2, 3, 4$: $P = \begin{bmatrix} 0.75 & 0.25 & 0 & 0 & 0\\ 0.375 & 0.5 & 0.125 & 0 & 0\\ 0 & 0.375 & 0.5 & 0.125 & 0\\ 0 & 0 & 0.375 & 0.5 & 0.125\\ 0 & 0 & 0 & 0.5 & 0.5 \end{bmatrix}$. Every row sums to 1. Most entries are zero because the queue can change by at most one customer per slot; Lecture 16 points out that its diagram has no arrow from state 2 to state 5 for exactly this reason.

### The probability of a whole trajectory

The Markov property makes the probability of any particular path easy to compute: multiply the transition probabilities along it.

> **Theorem 9.1 (probability of a trajectory)**
>
> For any states $i_0, i_1, \ldots, i_n$, $P(X_1 = i_1, X_2 = i_2, \ldots, X_n = i_n \mid X_0 = i_0) = p_{i_0 i_1}\, p_{i_1 i_2} \cdots p_{i_{n-1} i_n}$.

**Proof.** Use the multiplication rule of Chapter 2, adding one step at a time. Write $H_k$ for the event $\{X_0 = i_0, X_1 = i_1, \ldots, X_k = i_k\}$, the history up to time $k$. Then

$$
P(H_n) = P(H_{n-1})\, P(X_n = i_n \mid H_{n-1}).
$$

The conditioning event $H_{n-1}$ fixes the whole past up to time $n - 1$, with present state $i_{n-1}$, so by the Markov property the last factor is $p_{i_{n-1} i_n}$. Repeating the step for $P(H_{n-1})$, $P(H_{n-2})$, and so on down to $P(H_1) = P(X_0 = i_0)\, p_{i_0 i_1}$ gives $P(H_n) = P(X_0 = i_0)\, p_{i_0 i_1} \cdots p_{i_{n-1} i_n}$. Dividing by $P(X_0 = i_0)$ gives the theorem. (The conditioning on $X_0 = i_0$ only makes sense when $P(X_0 = i_0) > 0$, which we assume; likewise, in the Markov property every history that is conditioned on is assumed to have positive probability.) ∎

If the initial state is random, the formula simply gains the factor $P(X_0 = i_0)$ in front. So the initial distribution and the matrix $P$ together determine the probability of every event about the chain: they are a complete probabilistic model.

> **Worked example 9.2: one particular afternoon at the counter**
>
> The counter of Worked example 9.1 starts empty. What is the probability that the numbers of customers after the next three slots are 1, 2, 2?
>
> By Theorem 9.1 it is $p_{01}\, p_{12}\, p_{22} = 0.25 \cdot 0.125 \cdot 0.5 = 0.015625 = 1/64$.
>
> Sanity check by direct reasoning: slot 1 needs an arrival (0.25; no one is there to leave); slot 2 needs an arrival and no departure ($0.25 \cdot 0.5$); slot 3 needs both or neither ($0.5$). The product is the same.

## 9.3 Setting up a Markov chain

Lecture 16 summarises model building as three steps: identify the possible states, identify the possible transitions, and identify the transition probabilities. The first step is the hard one. Lecture 17 adds a claim worth remembering: "pretty much anything in the real world can be approximately modeled by a Markov chain provided that you set your states in the proper way". This section practises the three steps on examples from the course's recitations and problem sets.

### A lake of fish

The recitation video "Setting Up a Markov Chain" (from Recitation 18) considers a lake with $n$ fish, some green and the rest blue. Each day you catch one fish, every fish being equally likely, paint it blue if it is green, and throw it back. Let the state be the number $i$ of green fish.

Is this Markov? Tomorrow's count depends only on which fish you catch today, and the chance of catching a green one depends only on how many green fish there are now, not on how many there were last week. So yes. From state $i$ there are only two possibilities: you catch one of the $i$ green fish and the count drops to $i - 1$, or you catch one of the $n - i$ blue fish and nothing changes:

$$
p_{i,\,i-1} = \frac{i}{n}, \qquad p_{ii} = \frac{n - i}{n}, \qquad p_{ij} = 0 \text{ otherwise}.
$$

The boundary cases check out. In state $n$ every fish is green, so $p_{n,n-1} = n/n = 1$ and $p_{nn} = 0$. In state 0 every fish is blue, so $p_{00} = 1$: once all fish are blue, they stay blue forever. The recitation calls such a state, which the chain can never leave, **absorbing**. Exercise 3 asks how long it takes on average to get there.

> **Worked example 9.3: flu in a household of two (adapted from Problem Set 8)**
>
> Two people share a flat. At daybreak each is either infected or susceptible. During the day the two meet with probability $p = 0.3$; if one is infected and the other susceptible when they meet, the susceptible one catches the flu. Overnight, anyone who has been infected for at least a full day recovers with probability $q = 0.4$ and becomes susceptible again, independently of everything else. (A person infected during the day spends at least one night ill.) Let $X_n$ be the number of infected people at daybreak of day $n$. This is called an SIS (susceptible–infected–susceptible) model.
>
> *States:* 0, 1, 2. Nothing about the past matters beyond today's count, because meetings and recoveries are fresh independent events, and anyone infected at daybreak will have been ill for a full day by tonight.
>
> *From 0:* no one can catch the flu, so $p_{00} = 1$.
>
> *From 1:* if they meet (0.3), both are infected by evening; overnight the person who was already ill recovers with probability 0.4, while the newly infected one cannot recover yet. So the state becomes 1 with probability $0.3 \cdot 0.4 = 0.12$ and 2 with probability $0.3 \cdot 0.6 = 0.18$. If they do not meet (0.7), the ill person recovers (state 0, probability $0.7 \cdot 0.4 = 0.28$) or not (state 1, probability $0.7 \cdot 0.6 = 0.42$). Collecting: $p_{10} = 0.28$, $p_{11} = 0.12 + 0.42 = 0.54$, $p_{12} = 0.18$.
>
> *From 2:* both are ill and both have been ill for a day by tonight, so each recovers independently with probability 0.4: $p_{20} = 0.4^2 = 0.16$, $p_{21} = 2 \cdot 0.4 \cdot 0.6 = 0.48$, $p_{22} = 0.6^2 = 0.36$.
>
> Each row sums to 1: $0.28 + 0.54 + 0.18 = 1$ and $0.16 + 0.48 + 0.36 = 1$. State 0 is absorbing; Section 9.10 computes how long the flu survives.
>
> In a population of $N$ people with $k$ infected, suppose each infected–susceptible pair meets with probability $p$, independently across pairs. Then each susceptible person independently escapes all $k$ infected people with probability $(1 - p)^k$, so the number of new infections in a day is binomial with parameters $N - k$ and $1 - (1 - p)^k$. Problem Set 8 asks for exactly this distribution.

### When the obvious state is not enough

Problem Set 8 contains a cautionary example. Let $X_n$ be a symmetric random walk on $\{-m, \ldots, m\}$: from any inner state it moves one step left or right with probability $1/2$ each; at the barriers $\pm m$ it stays put with probability $1/2$ and moves inwards with probability $1/2$. This is a Markov chain by construction.

*The distance from the origin is Markov.* Let $Z_n = |X_n|$. Whatever the past, if $|X_n| = d$ with $0 < d < m$, the next value is $d + 1$ or $d - 1$ with probability $1/2$ each, whichever sign $X_n$ has; if $d = 0$ it is 1 with certainty; if $d = m$ it is $m$ or $m - 1$ with probability $1/2$ each. The conditional distribution of $Z_{n+1}$ depends on the past only through $Z_n$, which is precisely the Markov property. Folding the walk in half loses no relevant information.

*The largest distance so far is not Markov.* Let $Y_n = \max\{|X_1|, \ldots, |X_n|\}$ with $m = 3$ and $d = 2$. Compare two histories that both end with $Y_n = 2$.

- If $Y_{n-1} = 1$ and $Y_n = 2$, the maximum has just increased, so the walk is at distance 2 right now and goes to distance 3 next with probability $1/2$: then $P(Y_{n+1} = 3 \mid Y_n = 2, Y_{n-1} = 1) = 1/2$.
- If $Y_{n-2} = 1$, $Y_{n-1} = 2$ and $Y_n = 2$, the walk reached distance 2 at time $n - 1$ and then did not set a new record, so it stepped back to distance 1. From distance 1 it cannot reach distance 3 in one step: $P(Y_{n+1} = 3 \mid Y_n = 2, Y_{n-1} = 2, Y_{n-2} = 1) = 0$.

The same present value $Y_n = 2$ gives different predictions depending on the past, so $Y$ is not a Markov chain. The fix is the standard one: enlarge the state. The pair $(|X_n|, Y_n)$ *is* Markov, because it records both where the walk is and what the record is, and from these the next pair's distribution follows. The lesson is general. When a process fails to be Markov, ask what hidden information the past is carrying, and add it to the state.

## 9.4 Predicting $n$ steps ahead

### The $n$-step transition probabilities

Models exist to make predictions. If the chain starts at state $i$, where will it be after $n$ transitions? Lecture 16 introduces the **$n$-step transition probabilities**

$$
r_{ij}(n) = P(X_n = j \mid X_0 = i),
$$

the probability of being at $j$ after $n$ steps, starting from $i$. Again the indices read "from $i$ to $j$". Two cases are immediate: with zero steps you are where you started, so $r_{ij}(0)$ is 1 if $i = j$ and 0 otherwise; with one step, $r_{ij}(1) = p_{ij}$ by definition. By time homogeneity, $r_{ij}(n)$ is also $P(X_{s+n} = j \mid X_s = i)$ for any starting time $s$: only the number of steps matters.

### The key recursion

To reach $j$ at time $n$, the chain must be somewhere at time $n - 1$. Split according to where.

> **Theorem 9.2 (the key recursion)**
>
> For all states $i, j$ and all $n \geq 1$: $r_{ij}(n) = \sum_{k = 1}^{m} r_{ik}(n - 1)\, p_{kj}$.

**Proof.** The events $\{X_{n-1} = k\}$, $k = 1, \ldots, m$, partition the sample space. By the total probability theorem, applied in the conditional world where $X_0 = i$,

$$
P(X_n = j \mid X_0 = i) = \sum_{k = 1}^{m} P(X_{n-1} = k \mid X_0 = i)\; P(X_n = j \mid X_{n-1} = k,\ X_0 = i).
$$

The first factor is $r_{ik}(n - 1)$ by definition. For the second factor we need the Markov property, and there is a small point to check. The Markov property tells us that $P(X_n = j \mid \text{full history ending at } k) = p_{kj}$ for every complete history $(i_0, \ldots, i_{n-2}, k)$. The event $\{X_{n-1} = k, X_0 = i\}$ is the disjoint union of all full histories that start at $i$ and end at $k$. Each piece has conditional probability $p_{kj}$ of being followed by $j$, so the union does too: writing $A$ for the union and $h$ for its pieces,

$$
P(X_n = j \mid A) = \frac{\sum_h P(h)\, P(X_n = j \mid h)}{\sum_h P(h)} = \frac{\sum_h P(h)\, p_{kj}}{\sum_h P(h)} = p_{kj}.
$$

Substituting both factors gives the recursion. ∎

Tsitsiklis stresses the idea behind the formula rather than the formula: it is "divide and conquer", the total probability theorem applied to the state one step before the end. All the many paths from $i$ to $k$ in $n - 1$ steps are lumped together into the single number $r_{ik}(n - 1)$, and that lumping is legitimate precisely because, by the Markov property, the last step does not care which of those paths was taken. Without the Markov property you would have to track every path separately.

Conditioning instead on the state *after the first* step gives a second, equally valid recursion, which Lecture 16 also derives:

$$
r_{ij}(n) = \sum_{k = 1}^{m} p_{ik}\, r_{kj}(n - 1).
$$

The proof is the same with the partition $\{X_1 = k\}$: with probability $p_{ik}$ the first step goes to $k$, and from there the chain needs to get to $j$ in $n - 1$ steps.

### The recursion in matrix language

Put the numbers $r_{ij}(n)$ in a matrix $R(n)$. The key recursion says that entry $(i, j)$ of $R(n)$ is row $i$ of $R(n - 1)$ times column $j$ of $P$, which is the definition of a matrix product: $R(n) = R(n - 1)P$. Since $R(1) = P$, induction gives

$$
R(n) = P^n .
$$

The second recursion reads $R(n) = P\,R(n - 1)$, which is the same statement; matrix multiplication is associative, so both orders of building $P^n$ agree. More generally $P^{s+n} = P^s P^n$ says $r_{ij}(s + n) = \sum_k r_{ik}(s)\, r_{kj}(n)$: to go from $i$ to $j$ in $s + n$ steps, pass through some state $k$ at time $s$. (Beyond the course: this identity is usually called the Chapman–Kolmogorov equation.)

If the initial state is random, condition on it. With $P(X_0 = i)$ given for every $i$, the total probability theorem gives

$$
P(X_n = j) = \sum_{i = 1}^{m} P(X_0 = i)\, r_{ij}(n).
$$

In matrix form: if the row vector $\boldsymbol{\pi}^{(n)}$ holds the probabilities $P(X_n = 1), \ldots, P(X_n = m)$, then $\boldsymbol{\pi}^{(n)} = \boldsymbol{\pi}^{(0)} P^n$, and step by step $\boldsymbol{\pi}^{(n)} = \boldsymbol{\pi}^{(n-1)} P$.

### Why the recursion is the right way to compute

Lecture 17 compares the recursion with brute force. You could list every path of length $n$ from $i$ to $j$, compute each path's probability by Theorem 9.1, and add. But with $m$ states there can be up to $m^{n-1}$ such paths, a number that grows exponentially with $n$. The recursion organises the same sum so that each step costs a fixed amount of work: updating all $m^2$ entries of $R(n)$ from $R(n - 1)$ takes about $m^3$ multiplications, and $n$ steps take about $n m^3$, linear in the time horizon. For a single starting distribution, updating the row vector $\boldsymbol{\pi}^{(n)}$ costs only about $m^2$ per step.

> **Worked example 9.4: a two-state chain, step by step**
>
> A machine is either working (state 1) or under repair (state 2). A working machine breaks down during a day with probability $a = 0.4$; a machine under repair is fixed during a day with probability $b = 0.1$. So $p_{11} = 0.6$, $p_{12} = 0.4$, $p_{21} = 0.1$, $p_{22} = 0.9$.
>
> Since $r_{12}(n) = 1 - r_{11}(n)$ (the chain is in one of the two states), the key recursion for $r_{11}$ reads $r_{11}(n) = 0.6\, r_{11}(n - 1) + 0.1\,(1 - r_{11}(n - 1)) = 0.1 + 0.5\, r_{11}(n - 1)$.
>
> Starting from $r_{11}(0) = 1$: $r_{11}(1) = 0.1 + 0.5 = 0.6$, $r_{11}(2) = 0.1 + 0.3 = 0.4$, $r_{11}(3) = 0.1 + 0.2 = 0.3$, $r_{11}(4) = 0.25$, $r_{11}(5) = 0.225$.
>
> Starting from state 2, $r_{21}(n) = 0.1 + 0.5\, r_{21}(n - 1)$ with $r_{21}(0) = 0$: the values are $0, 0.1, 0.15, 0.175, 0.1875, 0.19375$.
>
> Both sequences approach $0.2$, one from above and one from below. A number $x$ that the recursion leaves unchanged must satisfy $x = 0.1 + 0.5x$, so $x = 0.2$. Subtracting $0.2$ from both sides of the recursion gives $r_{11}(n) - 0.2 = 0.5\,(r_{11}(n - 1) - 0.2)$: the distance to $0.2$ halves at every step. Hence the closed forms $r_{11}(n) = 0.2 + 0.8 \cdot 0.5^n$ and $r_{21}(n) = 0.2 - 0.2 \cdot 0.5^n$. Check at $n = 3$: $0.2 + 0.8/8 = 0.3$ and $0.2 - 0.2/8 = 0.175$, as computed.

The same argument works for any two-state chain with $p_{12} = a$ and $p_{21} = b$, as long as $a + b > 0$. The recursion is $r_{11}(n) = b + (1 - a - b)\, r_{11}(n - 1)$, the fixed point is $b/(a + b)$, and the distance to it is multiplied by $1 - a - b$ at each step. Exercise 10 asks you to finish the derivation and to look at the two cases where it breaks down.

The figure below plots the two sequences of Worked example 9.4 next to a chain where nothing settles. On the left, the curves for $r_{11}(n)$ and $r_{21}(n)$ start at 1 and 0 and close in on the same value $0.2$: after about seven steps you cannot tell where the machine started. On the right is a three-state chain that will reappear in Section 9.6: from the middle state 7 it moves to 6 or 8, and from either of those it always moves back to 7. Started at 7, it is certainly at 7 after an even number of steps and certainly not after an odd number, so $r_{77}(n)$ jumps between 1 and 0 forever.

<!-- visual:f9-1 -->

> **Worked example 9.5: two steps of a weather chain**
>
> Each day is rainy (R, state 1), dry (D, state 2) or snowy (S, state 3), with $P = \begin{bmatrix} 1/2 & 1/4 & 1/4\\ 1/2 & 0 & 1/2\\ 1/4 & 1/4 & 1/2 \end{bmatrix}$. (A dry day is never followed by another dry day.)
>
> Row 1 of $P^2$, by the key recursion with $i = 1$: $r_{11}(2) = \tfrac12\cdot\tfrac12 + \tfrac14\cdot\tfrac12 + \tfrac14\cdot\tfrac14 = \tfrac{8 + 4 + 2}{32} = \tfrac{7}{16}$; $r_{12}(2) = \tfrac12\cdot\tfrac14 + \tfrac14\cdot 0 + \tfrac14\cdot\tfrac14 = \tfrac{3}{16}$; $r_{13}(2) = \tfrac12\cdot\tfrac14 + \tfrac14\cdot\tfrac12 + \tfrac14\cdot\tfrac12 = \tfrac38$. Check: $\tfrac{7}{16} + \tfrac{3}{16} + \tfrac{6}{16} = 1$.
>
> The full square is $P^2 = \begin{bmatrix} 7/16 & 3/16 & 3/8\\ 3/8 & 1/4 & 3/8\\ 3/8 & 3/16 & 7/16 \end{bmatrix}$. Even though $p_{22} = 0$, the entry $r_{22}(2) = \tfrac12\cdot\tfrac14 + 0 + \tfrac12\cdot\tfrac14 = \tfrac14$ is positive: a dry day can come back two days later, via rain or snow.
>
> Now suppose today is rainy or dry with probability $\tfrac12$ each. Then $P(X_2 = S) = \tfrac12\, r_{13}(2) + \tfrac12\, r_{23}(2) = \tfrac12\cdot\tfrac38 + \tfrac12\cdot\tfrac38 = \tfrac38$, and similarly $P(X_2 = R) = \tfrac12\cdot\tfrac{7}{16} + \tfrac12\cdot\tfrac38 = \tfrac{13}{32}$ and $P(X_2 = D) = \tfrac12\cdot\tfrac{3}{16} + \tfrac12\cdot\tfrac14 = \tfrac{7}{32}$.

### Two questions about the long run

Worked example 9.4 showed two pleasant things: $r_{ij}(n)$ converged as $n \to \infty$, and the limit did not depend on the starting state $i$. Lecture 16 asks whether this always happens, and shows that each part can fail.

*Convergence can fail.* The right panel of the figure is the standard example: $r_{77}(n)$ is 1 for even $n$ and 0 for odd $n$, so it has no limit. The chain is perfectly random in where it goes from 7, but the *timing* of its visits to 7 is rigid.

*The limit can depend on the start.* Take states 1, 2, 3 with 1 and 3 absorbing ($p_{11} = p_{33} = 1$) and, from the middle, $p_{22} = 0.6$, $p_{21} = p_{23} = 0.2$. Then $r_{11}(n) = 1$ and $r_{31}(n) = 0$ for every $n$, so both converge, but to different limits. From state 2 the chain stays for a geometric number of days and then leaves to 1 or 3 with equal probability, so $r_{21}(n) = 0.2(1 + 0.6 + \cdots + 0.6^{n-1}) = 0.5\,(1 - 0.6^n) \to 1/2$. Three starting states, three different long-run answers.

The two failures have structural causes. The first comes from a cyclic pattern in the diagram, called *periodicity*; the second from the chain having more than one region in which it can be trapped. The next two sections make both ideas precise.

## 9.5 Recurrent and transient states

### Accessibility

The classification of states depends only on which transitions are possible, not on their exact probabilities, so it can be read off the transition diagram. We say that state $j$ is **accessible** from state $i$ if the chain, started at $i$, can reach $j$ with positive probability: $r_{ij}(n) > 0$ for some $n \geq 0$. In the diagram this means there is a path of arrows from $i$ to $j$ (every arrow drawn has positive probability, and a path's probability is the product of its arrows by Theorem 9.1). With $n = 0$ allowed, every state is accessible from itself. Write $A(i)$ for the set of states accessible from $i$.

Accessibility is *transitive*: if $j$ is accessible from $i$ and $k$ from $j$, then $k$ is accessible from $i$, because a path from $i$ to $j$ followed by a path from $j$ to $k$ is a path from $i$ to $k$. (Numerically, $r_{ik}(s + n) \geq r_{ij}(s)\, r_{jk}(n) > 0$ by the Chapman–Kolmogorov identity of Section 9.4.) We will use this repeatedly.

### Recurrent and transient

Lecture 16 defines the two kinds of state as follows. State $i$ is **recurrent** if, starting from $i$, wherever you can go, there is a way of returning to $i$. In symbols: for every $j \in A(i)$, also $i \in A(j)$. If a state is not recurrent it is **transient**: there is some state $j$ that you can reach from $i$ but from which $i$ cannot be reached. Once the chain gets to such a $j$, it has lost $i$ forever.

Read the definition carefully: it does not say that a recurrent state can reach *every* state, nor that a transient state is unlikely to be revisited soon. A transient state can be revisited many times before the chain leaves it for good; what makes it transient is that a point of no return exists. An absorbing state, such as 0 in the lake of fish, is recurrent: the only state accessible from it is itself.

### Recurrent classes

> **Theorem 9.3 (recurrent classes)**
>
> Let $i$ be recurrent. Then every state in $A(i)$ is recurrent, any two states of $A(i)$ are accessible from each other, and no state outside $A(i)$ is accessible from any state of $A(i)$. The set $A(i)$ is called the **recurrent class** of $i$; two recurrent states either have the same class or have disjoint classes.

**Proof.** Take $j, k \in A(i)$. Since $i$ is recurrent and $j \in A(i)$, we have $i \in A(j)$; then $k \in A(i)$ and transitivity give $k \in A(j)$. So any two states of $A(i)$ are mutually accessible. Next, anything accessible from $j \in A(i)$ is accessible from $i$ (transitivity again), so $A(j) \subseteq A(i)$, and since $i \in A(j)$ also $A(i) \subseteq A(j)$: $A(j) = A(i)$. This shows that no state outside $A(i)$ can be reached from $j$. It also shows $j$ is recurrent: if $k \in A(j) = A(i)$ then $j \in A(k)$ by the mutual accessibility just proved. Finally, if two recurrent states $i$ and $i'$ have classes that share a state $j$, then $A(i) = A(j) = A(i')$. ∎

Lecture 16 phrases the result as: a recurrent class is a collection of recurrent states that "communicate" with each other and with no other state. Once the chain enters a recurrent class it can never leave, and inside the class it can get from anywhere to anywhere.

### What happens to transient states

Lecture 16 argues informally that a transient state can be visited only finitely often: each visit offers a fresh chance to escape to a point of no return, and "if you have infinite chances to escape, eventually you will escape." Here is the argument made precise.

> **Theorem 9.4 (transient states are eventually left for good)**
>
> In a finite Markov chain: (a) from every state at least one recurrent state is accessible; (b) no transient state is accessible from a recurrent state; (c) whatever the initial state, with probability 1 the chain eventually enters a recurrent class, and for every transient state $i$, $P(X_n = i) \to 0$ as $n \to \infty$, and $i$ is visited only finitely many times.

**Proof.** (a) Start at a state $i_1$. If it is recurrent we are done. Otherwise there is a state $i_2 \in A(i_1)$ with $i_1 \notin A(i_2)$. If $i_2$ is recurrent we are done; otherwise there is $i_3 \in A(i_2)$ with $i_2 \notin A(i_3)$, and so on. These states are all different: if $i_c$ (with $c > b$) equalled an earlier $i_b$, then $i_b$ would be accessible from $i_{b+1}$ (via the path $i_{b+1} \to \cdots \to i_c = i_b$), contradicting the choice of $i_{b+1}$. A finite chain has only $m$ states, so the procedure stops, at a recurrent state accessible from $i_1$.

(b) Suppose $r$ is recurrent and $t \in A(r)$. By Theorem 9.3, $t$ belongs to the recurrent class $A(r)$, so $t$ is recurrent. Hence a transient state is never accessible from a recurrent one.

(c) Let $T$ be the set of transient states. By (a), from each $t \in T$ some recurrent state can be reached in some number of steps $n_t$, with probability $\varepsilon_t > 0$. Let $N = \max_t n_t$ and $\varepsilon = \min_t \varepsilon_t > 0$ (finitely many states). Since a recurrent class is never left, from any $t \in T$ the chain is in a recurrent state at time $N$ with probability at least $\varepsilon$. So, whatever the state at time $kN$, the probability of still being in $T$ at time $(k + 1)N$ is at most $1 - \varepsilon$, and by the Markov property and induction

$$
P(X_{kN} \in T) \leq (1 - \varepsilon)^k \longrightarrow 0 \quad (k \to \infty).
$$

Once out of $T$ the chain never returns, by (b), so $P(X_n \in T)$ is non-increasing in $n$ and tends to 0. The event "the chain stays in $T$ forever" is contained in every event $\{X_{kN} \in T\}$, so it has probability 0. After the chain enters a recurrent class no transient state is visited again, so each transient state is visited only finitely often. ∎

So the general picture, which Lecture 17 draws as a collection of transient states feeding into several "lumps", is this. The state space splits into the transient states and one or more disjoint recurrent classes. Started anywhere, the chain wanders among transient states for a random but finite time, then falls into one recurrent class and circulates inside it forever, visiting every state of that class over and over. If there are two or more recurrent classes, which one captures the chain is random and depends on the start, and then, as Lecture 17 puts it, "the initial conditions do make a difference."

### A chain to classify

The diagram in the next figure is the running example for Sections 9.5, 9.6 and 9.9. It has eight states with these transitions:

| from | to (probability) |
|---|---|
| 1 | 1 (0.3), 2 (0.7) |
| 2 | 1 (0.5), 3 (0.3), 6 (0.2) |
| 3 | 4 (1) |
| 4 | 3 (0.6), 5 (0.4) |
| 5 | 3 (1) |
| 6 | 7 (1) |
| 7 | 6 (0.5), 8 (0.5) |
| 8 | 7 (1) |

<!-- visual:f9-2 -->

The figure shades the three groups that the classification produces: the transient states 1 and 2 on the left, and two recurrent classes to the right. Notice that the only arrows between groups point out of the transient states; there is no arrow back.

> **Worked example 9.6: classifying the eight-state chain**
>
> *State 3.* From 3 the chain can reach 4, and from 4 it can reach 3 and 5, and from 5 only 3. So $A(3) = \{3, 4, 5\}$. From each of 4 and 5 there is a path back to 3 (directly from 5; via $4 \to 3$ from 4). So 3 is recurrent, and by Theorem 9.3 its class is $\{3, 4, 5\}$.
>
> *State 7.* $A(7) = \{6, 7, 8\}$, and both 6 and 8 lead straight back to 7. So $\{6, 7, 8\}$ is a second recurrent class. The two classes are disjoint and there is no arrow between them.
>
> *States 1 and 2.* From 2 the chain can go to 3, and from 3 it can never return to 2 (the class $\{3, 4, 5\}$ is closed). So 2 is transient. From 1 the chain can reach 2 and hence 3, from which 1 is unreachable; so 1 is transient too.
>
> *What this predicts.* Started at 1 or 2, the chain moves between 1 and 2 for a while (each visit to 2 offers a $0.3 + 0.2 = 0.5$ chance of escaping), then is captured by $\{3, 4, 5\}$ or by $\{6, 7, 8\}$, and stays there. Section 9.9 computes the probability of each outcome.

The course's own examples follow the same pattern. In the lake of fish, every state $i \geq 1$ is transient (the count of green fish can only go down) and 0 is the single recurrent, absorbing state. In the flu chain of Worked example 9.3, 0 is the only recurrent state; Problem Set 8 also finds that in the variant where recovered people become immune, every state with no infected person is recurrent.

## 9.6 Periodicity

### Definition

The second obstacle to convergence is a rigid timing pattern. Lecture 17 gives the definition the course uses, chosen because it needs the "least amount of mathematical symbols": a recurrent class is **periodic** if its states can be grouped into $d > 1$ disjoint groups $S_1, S_2, \ldots, S_d$ so that every transition from a state in $S_1$ leads to a state in $S_2$, every transition from $S_2$ leads to $S_3$, and so on, with transitions from $S_d$ leading back to $S_1$. A recurrent class that is not periodic is **aperiodic**. The chain may still be random inside this pattern; what is forced is *which group* it is in at each time.

If a class is periodic with $d$ groups and the chain starts in $S_1$, then at times $1, 2, \ldots$ it is in $S_2, S_3, \ldots$, cycling through the groups in order, and it is back in $S_1$ exactly at the times that are multiples of $d$. So for a state $i \in S_1$, $r_{ii}(n) = 0$ whenever $n$ is not a multiple of $d$. Hence $r_{ii}(n)$ cannot converge to a positive number. Could it converge to 0? Not for every state at once. Suppose every $r_{ij}(n)$ converged to some $\pi_j$. For $j \in S_1$ we have $r_{ij}(n) = 0$ at every $n$ that is not a multiple of $d$, so $\pi_j = 0$; for $j \in S_2$ we have $r_{ij}(n) = 0$ at every multiple of $d$, so $\pi_j = 0$; and likewise for every group. Then all $m$ limits would be 0, yet $\sum_j r_{ij}(n) = 1$ for every $n$ and the sum has finitely many terms, so the limits must add to 1. This contradiction shows that, from a state in a periodic class, the probabilities $r_{ij}(n)$ cannot all converge. Lecture 17 describes the probabilities as going "0, positive, 0, positive", oscillating rather than converging.

### Two tests

Lecture 17 notes that you can often decide periodicity "by eyeballing", but also that eyeballing can fool you: its in-class example turned out to be periodic once the states were coloured red and white, with every arrow going from red to white or white to red. Two tests help.

*The self-loop test.* If some state of the class has a self-transition, $p_{ii} > 0$, the class is aperiodic. Indeed, a periodic grouping requires every transition to change group, and a self-transition does not.

*The cycle-length test.* A **cycle** is a path of arrows that returns to its starting state.

> **Theorem 9.5 (cycle lengths in a periodic class)**
>
> If a recurrent class is periodic with $d$ groups, every cycle in it has length divisible by $d$. Consequently, if the class contains two cycles whose lengths have no common factor greater than 1, the class is aperiodic.

**Proof.** Along any path each arrow moves the chain from its group to the next one, cyclically. A path of length $\ell$ starting in $S_a$ ends in the group $\ell$ places further on, counting cyclically. A cycle ends where it began, so $\ell$ must be a multiple of $d$. If cycles of lengths $\ell_1$ and $\ell_2$ exist, any admissible $d$ divides both; when their only common divisor is 1, no $d > 1$ is possible. ∎

A self-loop is a cycle of length 1, so the self-loop test is a special case. (Beyond the course: the converse also holds. The **period** of a recurrent class can be defined as the greatest common divisor of all its cycle lengths, and the class admits a grouping into $d$ groups exactly when $d$ divides that number. We will not need this.)

> **Worked example 9.7: periods in the eight-state chain**
>
> *Class $\{3, 4, 5\}$.* No state has a self-loop, so the quick test says nothing. But $3 \to 4 \to 3$ is a cycle of length 2 and $3 \to 4 \to 5 \to 3$ is a cycle of length 3. The only common divisor of 2 and 3 is 1, so by Theorem 9.5 the class is aperiodic. This is a case where the class looks as if it might cycle, yet it does not: starting at 3, the chain is back at 3 after 2 steps with probability $0.6$ and after 3 steps with probability $0.4$, and these two delays combine to fill in all large times.
>
> *Class $\{6, 7, 8\}$.* Group $S_1 = \{7\}$ and $S_2 = \{6, 8\}$. Every arrow out of 7 goes to 6 or 8, and every arrow out of 6 or 8 goes to 7. So the class is periodic with $d = 2$, which is why $r_{77}(n)$ alternated between 1 and 0 in the right panel of the first figure.

Periodicity is about recurrent classes. The transient states 1 and 2 also have a cycle of length 2 ($1 \to 2 \to 1$) and one of length 1 (the self-loop at 1), but since the chain leaves them for good, they do not affect the long-run behaviour.

## 9.7 Steady-state probabilities

### The steady-state convergence theorem

We now know two ways in which the long-run behaviour can depend on the start or on the exact time: several recurrent classes, or a periodic class. Lecture 17 states that, apart from these, everything works.

> **Theorem 9.6 (steady-state convergence theorem)**
>
> Consider a Markov chain whose recurrent states form a single class, and suppose this class is aperiodic (transient states are allowed). Then for every state $j$ there is a number $\pi_j$ such that $\lim_{n \to \infty} r_{ij}(n) = \pi_j$ for every initial state $i$. The numbers $\pi_1, \ldots, \pi_m$ are the unique solution of the **balance equations** $\pi_j = \sum_{k = 1}^{m} \pi_k\, p_{kj}$ for $j = 1, \ldots, m$, together with the normalisation equation $\sum_{j = 1}^{m} \pi_j = 1$. Moreover $\pi_j = 0$ for every transient state and $\pi_j > 0$ for every recurrent state.

The $\pi_j$ are called the **steady-state probabilities** (also *stationary* probabilities). The theorem contains two statements, and Lecture 18 emphasises both: the limit exists, and it does not depend on $i$. Since $\lim_n P(X_n = j \mid X_0 = i)$ is the same for every $i$, averaging over a random initial state gives the same limit for the unconditional $P(X_n = j)$. Conditional and unconditional probabilities agreeing is the signature of independence, so Lecture 18 reads the theorem as saying that $X_n$ and $X_0$ become independent as $n \to \infty$: after a long time, knowing where the chain started tells you nothing about where it is.

Lecture 17 also warns against a misreading. Steady state does not mean that the *state* stops moving. The chain keeps jumping forever. What settles down is the *probability* of finding it at each state: "it's convergence of probabilities, not convergence of the process itself."

### Where the balance equations come from

Lecture 17 derives the balance equations by assuming that the limits exist and taking limits in the key recursion. Start from

$$
r_{ij}(n) = \sum_{k = 1}^{m} r_{ik}(n - 1)\, p_{kj}.
$$

As $n \to \infty$, the left side tends to $\pi_j$. On the right, $n - 1 \to \infty$ too, so each $r_{ik}(n - 1)$ tends to $\pi_k$; the sum has finitely many terms, so the limit of the sum is the sum of the limits. Hence $\pi_j = \sum_k \pi_k\, p_{kj}$ for every $j$. In matrix form, with $\boldsymbol{\pi}$ the row vector $(\pi_1, \ldots, \pi_m)$, the balance equations say $\boldsymbol{\pi} = \boldsymbol{\pi} P$: a distribution that one step of the chain leaves unchanged.

These are $m$ linear equations in $m$ unknowns, but Lecture 17 points out that they cannot determine the solution by themselves: $\pi_j = 0$ for all $j$ satisfies them, and so does any multiple of a solution. In fact the $m$ equations are linearly dependent. Adding all of them gives $\sum_j \pi_j = \sum_k \pi_k \sum_j p_{kj} = \sum_k \pi_k$, which is true for any vector at all, so any one balance equation follows from the other $m - 1$. The normalisation $\sum_j \pi_j = 1$ supplies the missing equation. In practice: write down the balance equations, drop any one of them, add normalisation, and solve.

Uniqueness is easy to prove once convergence is known. Suppose $x_1, \ldots, x_m$ is any probability vector with $x_j = \sum_k x_k\, p_{kj}$ for all $j$. Applying the equation twice, $x_j = \sum_k x_k\, r_{kj}(2)$, and by induction $x_j = \sum_k x_k\, r_{kj}(n)$ for every $n$. (In matrix form: $\mathbf{x} = \mathbf{x}P = \mathbf{x}P^2 = \cdots = \mathbf{x}P^n$.) Let $n \to \infty$: each $r_{kj}(n) \to \pi_j$, so $x_j = \sum_k x_k\, \pi_j = \pi_j$. Any normalised solution equals the limit.

The same identity has an important interpretation. If the chain *starts* with $P(X_0 = j) = \pi_j$ for every $j$, then $P(X_n = j) = \sum_k \pi_k\, r_{kj}(n) = \pi_j$ for every $n$: started in its steady-state distribution, the chain stays in it forever. This is why $\boldsymbol{\pi}$ is called stationary.

### A proof of convergence

Lecture 17 does not prove Theorem 9.6; Tsitsiklis says that the end-of-chapter exercises of the textbook walk through a proof, but that it is "probably a little too much" for the class. He offers an intuition instead: run two copies of the chain from different initial states. With a single recurrent class and no periodicity there is enough randomness that the two trajectories eventually *collide*, occupying the same state at the same time, and from then on they have the same probabilistic future; the initial conditions have stopped mattering.

*Beyond the course.* The following short proof captures that idea. It needs one hypothesis.

**Condition (C).** There are a number of steps $k \geq 1$, a state $s$ and a number $\delta > 0$ such that $r_{is}(k) \geq \delta$ for every state $i$. In words: from every starting point, the chain is at $s$ after $k$ steps with probability at least $\delta$.

For example, in the weather chain of Worked example 9.5 the first column of $P$ is $(1/2, 1/2, 1/4)$, so (C) holds with $k = 1$, $s = 1$ and $\delta = 1/4$. It is a known fact, which we state without proof, that every chain satisfying the hypotheses of Theorem 9.6 satisfies (C) for any recurrent $s$ (the proof uses a little number theory about the lengths of return paths). Under (C) the theorem can be proved completely.

**Proof of convergence under (C).** Fix a target state $j$, and let $M_n = \max_i r_{ij}(n)$ and $m_n = \min_i r_{ij}(n)$ be the largest and smallest probabilities of being at $j$ after $n$ steps, over all starting states.

*Step 1: the range shrinks.* By the second recursion of Section 9.4, $r_{ij}(n + 1) = \sum_l p_{il}\, r_{lj}(n)$ is a weighted average of the numbers $r_{lj}(n)$, with weights $p_{il}$ that are non-negative and sum to 1. An average lies between the smallest and largest of the numbers averaged, so $m_n \leq r_{ij}(n + 1) \leq M_n$ for every $i$. Hence $m_n \leq m_{n+1} \leq M_{n+1} \leq M_n$: the maximum never increases and the minimum never decreases.

*Step 2: every $k$ steps the gap shrinks by a fixed factor.* Take any two starting states $i$ and $i'$. By the Chapman–Kolmogorov identity,

$$
r_{ij}(n + k) - r_{i'j}(n + k) = \sum_{l} c_l\, r_{lj}(n), \qquad c_l = r_{il}(k) - r_{i'l}(k).
$$

The numbers $c_l$ sum to $1 - 1 = 0$. Let $S$ be the sum of the positive $c_l$; then the negative ones sum to $-S$. Bound each $r_{lj}(n)$ by $M_n$ where $c_l > 0$ and by $m_n$ where $c_l < 0$:

$$
\sum_l c_l\, r_{lj}(n) \leq S\, M_n - S\, m_n = S\,(M_n - m_n).
$$

Now $S = \sum_l \max(c_l, 0) = \sum_l \big(r_{il}(k) - \min(r_{il}(k), r_{i'l}(k))\big) = 1 - \sum_l \min(r_{il}(k), r_{i'l}(k))$. The term $l = s$ alone contributes at least $\delta$ to the last sum, by (C), so $S \leq 1 - \delta$. Since $i$ and $i'$ were arbitrary, choosing them to attain the maximum and minimum at time $n + k$ gives

$$
M_{n+k} - m_{n+k} \leq (1 - \delta)\,(M_n - m_n).
$$

*Step 3: conclusion.* Repeating Step 2, $M_{tk} - m_{tk} \leq (1 - \delta)^t (M_0 - m_0) \leq (1 - \delta)^t$, which tends to 0; with Step 1 the whole gap $M_n - m_n$ tends to 0. A non-increasing sequence $M_n$ and a non-decreasing sequence $m_n$ whose difference tends to 0 converge to a common limit; call it $\pi_j$. Every $r_{ij}(n)$ lies between $m_n$ and $M_n$, so it converges to $\pi_j$ too, whatever $i$ is. ∎

The rest of Theorem 9.6 follows from what we already have. The limits satisfy the balance equations (by the limit argument above) and sum to 1 (because $\sum_j r_{ij}(n) = 1$ for every $n$); the solution is unique (by the uniqueness argument). For a transient $j$, $\pi_j = \lim P(X_n = j \mid X_0 = i) = 0$ by Theorem 9.4. For a recurrent $j$: the $\pi$'s sum to 1 and vanish on transient states, so some recurrent $l$ has $\pi_l > 0$; $j$ and $l$ are in the single recurrent class, so $r_{lj}(n) > 0$ for some $n$; and then $\pi_j = \sum_i \pi_i\, r_{ij}(n) \geq \pi_l\, r_{lj}(n) > 0$.

The proof also gives a speed: the dependence on the initial state dies out at least as fast as $(1 - \delta)^{n/k}$, geometrically. For the weather chain, $(3/4)^n$ is a guaranteed rate; the actual rate turns out to be $(1/4)^n$, as the next worked example shows.

### Computing steady-state probabilities

> **Worked example 9.8: the machine of Worked example 9.4**
>
> The balance equations are $\pi_1 = 0.6\,\pi_1 + 0.1\,\pi_2$ and $\pi_2 = 0.4\,\pi_1 + 0.9\,\pi_2$. Both say the same thing, $0.4\,\pi_1 = 0.1\,\pi_2$, illustrating the dependence noted above. With $\pi_1 + \pi_2 = 1$: $\pi_2 = 4\pi_1$, so $5\pi_1 = 1$, $\pi_1 = 0.2$, $\pi_2 = 0.8$. This matches the limit $0.2$ found by iterating in Worked example 9.4.
>
> Why is state 2 so much more likely? A repair takes on average $1/0.1 = 10$ days, a working spell only $1/0.4 = 2.5$ days. The long-run probabilities are in the ratio $2.5 : 10 = 1 : 4$. Lecture 16 makes the same observation for its own two-state example (where the answer is $2/7$ and $5/7$): the "stickier" state gets the larger share.

> **Worked example 9.9: steady state of the weather chain**
>
> The chain of Worked example 9.5 has one recurrent class (every state can reach every other) with self-loops, so Theorem 9.6 applies. The balance equations for R and S are $\pi_1 = \tfrac12\pi_1 + \tfrac12\pi_2 + \tfrac14\pi_3$ and $\pi_3 = \tfrac14\pi_1 + \tfrac12\pi_2 + \tfrac12\pi_3$; we drop the one for D.
>
> Multiply the first by 4: $2\pi_1 = 2\pi_2 + \pi_3$. Multiply the second by 4: $2\pi_3 = \pi_1 + 2\pi_2$. Subtracting, $2\pi_1 - 2\pi_3 = \pi_3 - \pi_1$, so $3\pi_1 = 3\pi_3$ and $\pi_1 = \pi_3$. Then the first equation gives $2\pi_1 = 2\pi_2 + \pi_1$, so $\pi_2 = \pi_1/2$. Normalising, $\pi_1 + \pi_1/2 + \pi_1 = 1$, so $\pi_1 = 2/5$: $\boldsymbol{\pi} = (2/5,\ 1/5,\ 2/5)$.
>
> Check the dropped equation: $\pi_2 = \tfrac14\pi_1 + 0\cdot\pi_2 + \tfrac14\pi_3 = \tfrac14\cdot\tfrac25 + \tfrac14\cdot\tfrac25 = \tfrac15$. Correct.
>
> Compare with iteration from a rainy day: the distribution of $X_n$ is $(1/2, 1/4, 1/4)$ at $n = 1$, $(7/16, 3/16, 3/8)$ at $n = 2$, $(13/32, 13/64, 25/64)$ at $n = 3$, and $(205/512, 205/1024, 409/1024) \approx (0.4004, 0.2002, 0.3994)$ at $n = 5$. The largest error $|P(X_n = j) - \pi_j|$ is $0.15$, $0.0375$, $0.009375$ at $n = 1, 2, 3$: it shrinks by a factor of 4 each step.

### Probabilities as frequencies

Lecture 17 gives the balance equations a second meaning. Run the chain for a very long time and count. The steady-state probability $\pi_j$ is then also the long-run **fraction of time** that the chain spends in state $j$. Similarly, consider the transitions from $j$ to $k$. If $q_{jk}(n)$ is the expected number of such transitions among the first $n$, then, for a chain with a single aperiodic recurrent class and whatever the initial state, the Lecture 17 slides state

$$
\lim_{n \to \infty} \frac{q_{jk}(n)}{n} = \pi_j\, p_{jk}.
$$

The reasoning: the chain is at $j$ a fraction $\pi_j$ of the time, and a fraction $p_{jk}$ of the departures from $j$ go to $k$. (The slides add that stronger statements hold with probability 1 for a single long trajectory; the law of large numbers of Chapter 10 is the tool behind such statements.)

With this reading, the balance equation $\pi_j = \sum_k \pi_k\, p_{kj}$ is a piece of bookkeeping. You are at $j$ at a given time exactly when the last transition was *into* $j$ (counting a self-transition $j \to j$). So the frequency of being at $j$ equals the total frequency of transitions into $j$, summed over the state $k$ they come from. Lecture 18 calls it a conservation of probability flow: "what comes in must get out". Exercise 9 turns this into a statement about any set of states: in steady state the flow of probability out of a set equals the flow into it.

### Using steady-state probabilities

Lecture 18 shows how the theorem is used to approximate probabilities of events far in the future. Take the machine chain, started working ($X_0 = 1$).

- $P(X_1 = 1, X_{100} = 1) = p_{11}\, r_{11}(99)$ by the Markov property, and $r_{11}(99) \approx \pi_1$, so the answer is about $0.6 \cdot 0.2 = 0.12$.
- $P(X_{100} = 1, X_{101} = 2) = r_{11}(100)\, p_{12} \approx \pi_1\, p_{12} = 0.2 \cdot 0.4 = 0.08$, the frequency of $1 \to 2$ transitions.
- $P(X_{100} = 1, X_{200} = 1) = r_{11}(100)\, r_{11}(100) \approx \pi_1^2 = 0.04$.

Here the approximations are excellent: by Worked example 9.4 the exact value of $r_{11}(99)$ is $0.2 + 0.8 \cdot 0.5^{99}$, which differs from $0.2$ by about $1.3 \times 10^{-30}$.

How large must $n$ be? Lecture 18 ties this to the *time scale* of the chain, how long it takes for the initial state to be forgotten. In a two-state chain with $p_{12} = a$ and $p_{21} = b$, the distance to steady state is multiplied by $1 - a - b$ at each step. If $a$ and $b$ are small, the chain stays put for long stretches (on average $1/a$ steps in state 1), the factor $1 - a - b$ is close to 1, and convergence is slow. Lecture 18's example has self-transition probabilities 0.999 and 0.998, so that leaving state 1 takes about a thousand steps on average; Tsitsiklis estimates that $n$ might then need to be "as large as, let's say, 10,000" before the approximation can be trusted. Exercise 17 quantifies this for a similar chain. (Beyond the course: the study of how fast chains forget their start is the theory of *mixing times*.)

### When the hypotheses fail

*Several recurrent classes.* Lecture 18 explains what happens. If the chain is captured by a class $C$, from then on it behaves like the chain restricted to $C$, so its long-run probabilities are the steady-state probabilities of $C$ regarded in isolation: solve the balance equations for $C$ alone. Which class captures the chain is random; Section 9.9 computes those probabilities and combines the two pieces.

*A periodic class.* Then $r_{ij}(n)$ does not converge. But if there is a single recurrent class, the balance equations with normalisation still have a unique solution. *Beyond the course:* that solution still gives the long-run *fraction of time* in each state, even though the probability at a fixed time oscillates. For the periodic class $\{6, 7, 8\}$ on its own, the balance equations are $\pi_6 = 0.5\,\pi_7$, $\pi_8 = 0.5\,\pi_7$, $\pi_7 = \pi_6 + \pi_8$, with solution $(1/4, 1/2, 1/4)$; and indeed, started at 7, the chain is at 7 at every even time and never at an odd time, half of the time in the long run.

The interactive below lets you explore all three situations on three-state chains. Each bar chart shows the distribution of $X_n$; the slider moves $n$, and you can edit the transition probabilities or pick a preset.

<!-- visual:i9-1 -->

With the default weather chain, try several initial distributions: the bars converge to $(0.4, 0.2, 0.4)$ from every start, and the readout of the largest error drops by about a factor of 4 per step. Choose the periodic preset and the bars flip back and forth forever. Choose the two-class preset and the bars do converge, but to limits that change when you change the starting state.

## 9.8 Birth–death chains

### The structure

For a chain with 100 states a computer solves the balance equations in an instant, but, as Lecture 17 observes, you usually get no closed-form formula and so little insight. The course therefore studies a special class where the equations can be solved by hand. A **birth–death chain** has states $0, 1, \ldots, m$ arranged in a line, and from each state the chain can only move one step up, one step down, or stay. Following Lecture 17, write

$$
p_i = P(X_{n+1} = i + 1 \mid X_n = i), \qquad q_i = P(X_{n+1} = i - 1 \mid X_n = i),
$$

so that the self-transition probability at $i$ is $1 - p_i - q_i$, with $q_0 = 0$ and $p_m = 0$ at the ends. Think of a population in which one individual is born, one dies, or nothing happens in each time step ("we're not accounting for twins here", as the lecture puts it). The checkout counter is a birth–death chain; so are a buffer of jobs waiting for a server, the number of phone calls in progress, the number of people with flu (with $p_i$ increasing in $i$, since infection spreads faster when more people are ill), and the shoe-counting chain of Exercise 4. We assume all $p_i$ for $i < m$ and all $q_i$ for $i > 0$ are positive, so every state can reach every other and there is a single recurrent class. If in addition at least one state has a self-transition ($p_i + q_i < 1$ for some $i$), the class is aperiodic and Theorem 9.6 applies; without any self-transition the chain is periodic with $d = 2$, and the $\pi_i$ below are then long-run fractions of time rather than limits of $r_{ij}(n)$.

### Local balance

Lecture 17 derives a shortcut from the frequency interpretation. Draw a line between states $i$ and $i + 1$. Every time the chain crosses the line upwards it must cross it downwards before it can cross upwards again. So over a long run the number of upward crossings and the number of downward crossings differ by at most one: "you cannot go up 100 times and go down only 50 times." Upward crossings happen with frequency $\pi_i\, p_i$ (be at $i$, then go up) and downward ones with frequency $\pi_{i+1}\, q_{i+1}$, so these must be equal. Here is the same conclusion derived directly from the balance equations.

> **Theorem 9.7 (local balance for birth–death chains)**
>
> For a birth–death chain, a probability vector $\boldsymbol{\pi}$ satisfies the balance equations if and only if it satisfies the **local balance equations** $\pi_i\, p_i = \pi_{i+1}\, q_{i+1}$ for $i = 0, 1, \ldots, m - 1$.

**Proof.** In a birth–death chain only states $i - 1$, $i$ and $i + 1$ lead to $i$, so the balance equation at $i$ reads

$$
\pi_i = \pi_{i-1}\, p_{i-1} + \pi_i\,(1 - p_i - q_i) + \pi_{i+1}\, q_{i+1},
$$

which rearranges to $\pi_i\, p_i - \pi_{i+1}\, q_{i+1} = \pi_{i-1}\, p_{i-1} - \pi_i\, q_i$ (at $i = 0$ the terms with index $-1$ are absent, and at $i = m$ those with index $m + 1$ are absent). Write $F_i = \pi_i\, p_i - \pi_{i+1}\, q_{i+1}$ for the net upward flow across the line between $i$ and $i + 1$. The balance equation at $i$ says exactly $F_i = F_{i-1}$ for $1 \leq i \leq m - 1$, while the one at state 0 says $\pi_0 = \pi_0(1 - p_0) + \pi_1 q_1$, that is, $F_0 = 0$. So if the balance equations hold, then $F_0 = 0$ and by induction $F_i = 0$ for every $i$: local balance. Conversely, if every $F_i = 0$, each balance equation $F_i = F_{i-1}$ holds (and the one at $m$, which reads $F_{m-1} = 0$, holds too). ∎

Local balance turns $m$ coupled equations into a chain of one-step relations, which can be solved one after another: $\pi_{i+1} = \pi_i\, p_i / q_{i+1}$, so

$$
\pi_i = \pi_0\, \frac{p_0\, p_1 \cdots p_{i-1}}{q_1\, q_2 \cdots q_i}, \qquad i = 1, \ldots, m,
$$

and $\pi_0$ is fixed by normalisation. Lecture 17's recipe is exactly this: keep $\pi_0$ as a symbol, express everything in terms of it, then use $\sum_i \pi_i = 1$.

### Constant birth and death probabilities

Lecture 17 works out the special case $p_i = p$ for $i < m$ and $q_i = q$ for $i > 0$. Let $\rho = p/q$, which the lecture calls the **load factor**: the ratio of the tendency to go up to the tendency to go down. Then $\pi_{i+1} = \rho\, \pi_i$, so

$$
\pi_i = \pi_0\, \rho^i, \qquad \pi_0 = \frac{1}{\sum_{i = 0}^{m} \rho^i}, \qquad i = 0, 1, \ldots, m.
$$

Three cases are worth knowing.

- $\rho = 1$ ($p = q$): every $\pi_i = 1/(m + 1)$. Lecture 17 calls this the symmetric random walk, "a very popular model for modeling people who are drunk": in the long run the walker is equally likely to be anywhere.
- $\rho < 1$: the probabilities decrease geometrically; the chain hugs the bottom. In a queue, customers are served faster than they arrive.
- $\rho > 1$: the probabilities increase geometrically; the chain hugs the top, and in a queue the buffer tends to be full.

If $\rho < 1$ and $m$ is very large, the sum $\sum_{i = 0}^{m} \rho^i$ approaches the geometric series $1/(1 - \rho)$, and in the limit $m \to \infty$

$$
\pi_i = (1 - \rho)\, \rho^i, \qquad i = 0, 1, 2, \ldots
$$

This is a geometric distribution shifted to start at 0. Its mean is the expected number of customers in steady state:

$$
E[X_n] = \sum_{i = 0}^{\infty} i\,(1 - \rho)\,\rho^i = (1 - \rho)\,\rho \sum_{i = 1}^{\infty} i\,\rho^{i - 1} = (1 - \rho)\,\rho\, \frac{1}{(1 - \rho)^2} = \frac{\rho}{1 - \rho},
$$

using the series $\sum_{i \geq 1} i\, x^{i-1} = 1/(1 - x)^2$ for $|x| < 1$ (the derivative of the geometric series). For $\rho = 0.5$ this is 1 customer on average; for $\rho = 0.9$ it is 9; for $\rho = 0.99$ it is 99. Lecture 17 draws the moral: the queue stays finite on average as long as $\rho < 1$, but a load factor near 1 means long queues. This is, in the lecture's words, "a mini introduction into queuing theory".

<!-- visual:f9-4 -->

The figure shows the three cases for a chain with $m = 10$. For $\rho = 0.5$ the bars fall by half at each step, starting at $\pi_0 \approx 0.50$; for $\rho = 1$ they are flat at $1/11$; for $\rho = 1.5$ they rise by half at each step, and the top state alone has probability about $0.34$.

> **Worked example 9.10: steady state at the checkout counter**
>
> The counter of Worked example 9.1 is a birth–death chain, but its probabilities are not constant at the ends: $p_0 = 0.25$, $p_1 = p_2 = p_3 = 0.125$, $q_1 = q_2 = q_3 = 0.375$ and $q_4 = 0.5$.
>
> Local balance, step by step: $\pi_1 = \pi_0 \cdot 0.25/0.375 = \tfrac23\pi_0$; $\pi_2 = \pi_1 \cdot 0.125/0.375 = \tfrac13\pi_1 = \tfrac29\pi_0$; $\pi_3 = \tfrac13\pi_2 = \tfrac{2}{27}\pi_0$; $\pi_4 = \pi_3 \cdot 0.125/0.5 = \tfrac14\pi_3 = \tfrac{1}{54}\pi_0$.
>
> Normalisation: $\pi_0\,(1 + \tfrac23 + \tfrac29 + \tfrac{2}{27} + \tfrac{1}{54}) = \pi_0 \cdot \tfrac{54 + 36 + 12 + 4 + 1}{54} = \pi_0 \cdot \tfrac{107}{54} = 1$, so $\pi_0 = 54/107$ and $\boldsymbol{\pi} = (54, 36, 12, 4, 1)/107 \approx (0.505, 0.336, 0.112, 0.037, 0.009)$.
>
> The counter is empty about half the time. The mean number of customers is $(0 \cdot 54 + 1 \cdot 36 + 2 \cdot 12 + 3 \cdot 4 + 4 \cdot 1)/107 = 76/107 \approx 0.71$. An arrival in a slot is independent of how many customers were present at the start of the slot, so the long-run fraction of arriving customers who find the store full and are turned away is $\pi_4 = 1/107 \approx 0.9\%$.
>
> Check one balance equation directly, at state 2: $\pi_1 p_1 + \pi_2(1 - p_2 - q_2) + \pi_3 q_3 = (36 \cdot 0.125 + 12 \cdot 0.5 + 4 \cdot 0.375)/107 = (4.5 + 6 + 1.5)/107 = 12/107 = \pi_2$.

### The phone company problem

Lecture 18 presents "about as practical as it gets": the problem the Danish engineer A. K. Erlang solved over a century ago, when telephones were new. A village is to be connected to the outside world by $B$ lines. Lines are expensive, so $B$ should be small, but if more than $B$ people want to call at once, the extra callers get a busy signal. How large must $B$ be?

*Model.* Calls are attempted as a Poisson process with rate $\lambda$ (people decide independently and at random times), and each call lasts an exponential time with parameter $\mu$, so the mean duration is $1/\mu$. Lecture 18 notes that the exponential assumption is only roughly realistic (very short calls are rarer than it predicts, and dial-up internet sessions broke it completely), but it is a reasonable start. The state is the number of busy lines, $0, 1, \ldots, B$.

*Discretise time.* The theory so far is for discrete time, so cut time into mini-slots of small length $\delta$, as in Chapter 8. In one slot a new call arrives with probability about $\lambda\delta$. If $i$ calls are in progress, each ends in the slot with probability about $\mu\delta$; together they act like $i$ independent Poisson processes merged into one of rate $i\mu$, so some call ends with probability about $i\mu\delta$. Two events in one slot have probability of order $\delta^2$, which we neglect. So the chain is birth–death with $p_{i-1} = \lambda\delta$ and $q_i = i\mu\delta$; an attempted call when all $B$ lines are busy is lost.

*Solve.* Local balance across the line between $i - 1$ and $i$ gives $\pi_{i-1}\,\lambda\delta = \pi_i\, i\mu\delta$; the $\delta$ cancels, leaving $\lambda\,\pi_{i-1} = i\mu\,\pi_i$. Hence

$$
\pi_i = \pi_0\, \frac{(\lambda/\mu)^i}{i!}, \qquad \pi_0 = \left(\sum_{i = 0}^{B} \frac{(\lambda/\mu)^i}{i!}\right)^{-1}, \qquad i = 0, \ldots, B.
$$

The steady-state distribution depends only on the ratio $a = \lambda/\mu$, the mean number of calls that would be in progress if there were unlimited lines (the **offered load**). It is a Poisson PMF with parameter $a$, truncated to $\{0, \ldots, B\}$ and renormalised. A new call "drops out of the sky", independently of the current state, so it finds all lines busy with probability $\pi_B$, the **blocking probability**. (Beyond the course: this formula for $\pi_B$ is known as the *Erlang B formula*.)

*The lecture's numbers.* With $\lambda = 30$ calls per minute and a mean call length of 3 minutes, $a = 90$. Thinking only in averages, you might install 90 lines. But the number of calls wanting to be active fluctuates around 90, and with $B = 90$ many callers would be blocked. Tsitsiklis reports that a blocking probability of roughly 1% requires $B$ to be "something like 106". Our own computation agrees: with $B = 106$ the formula gives $\pi_B \approx 1.06\%$, and $B = 107$ brings it to $0.88\%$.

> **Worked example 9.11: how many lines?**
>
> *A case small enough to do by hand.* Take $a = \lambda/\mu = 2$ and $B = 3$. The unnormalised weights $a^i/i!$ are $1, 2, 2, 4/3$, which add to $19/3$. So $\boldsymbol{\pi} = (3, 6, 6, 4)/19$ and the blocking probability is $\pi_3 = 4/19 \approx 0.21$: about one call in five is lost.
>
> *A design question.* An office generates $\lambda = 2$ calls per minute with mean length 4 minutes, so $a = 8$. With $B = 8$ lines the blocking probability is about $0.236$; with $B = 10$ it is $0.122$; with $B = 14$ it is $0.0172$; with $B = 15$ it is $0.0091$. So 15 lines are needed for blocking below 1%, nearly twice the average load.
>
> *Sanity check.* The mean number of busy lines is $a(1 - \pi_B)$, the offered load times the fraction of calls admitted (Exercise 15 asks you to derive this). For $B = 15$ it is $8 \cdot 0.9909 \approx 7.93$, just below the unconstrained mean of 8, as it should be.

To compute $\pi_B$ for many values of $B$ there is a convenient recursion (beyond the course): with $E_0 = 1$ and $E_k = a E_{k-1}/(k + a E_{k-1})$, the blocking probability with $B$ lines is $E_B$. It follows from dividing the formula for $B$ lines by the one for $B - 1$ lines, and avoids the huge factorials of the direct formula. The interactive below uses it.

<!-- visual:i9-2 -->

Set the call rate and the mean duration, and the interactive shows the steady-state distribution of busy lines and the blocking probability for your choice of $B$, together with the smallest $B$ that meets a blocking target. Notice how the margin above the offered load that you need grows only like a multiple of $\sqrt{a}$, the standard deviation of a Poisson count: a load of 8 needs 7 extra lines for 1% blocking, while the lecture's load of 90 needs about 16.

## 9.9 Absorption probabilities

### Where does the chain end up?

When a chain has several recurrent classes, Lecture 18 says, the long-run behaviour depends on which class captures the chain, and that is random. We now compute the probabilities. Begin with the simplest case, where each recurrent class is a single absorbing state. Fix an absorbing state $s$ and define, for each state $i$,

$$
a_i = P(\text{the chain is eventually absorbed at } s \mid X_0 = i).
$$

Some values are immediate: $a_s = 1$ (you start there and never leave), and $a_i = 0$ for every other absorbing state $i$ (you start there and never leave either). For a transient state $i$, condition on the first step, as Lecture 18 does with a tree of possibilities.

> **Theorem 9.8 (absorption probabilities)**
>
> In a finite chain whose recurrent states are all absorbing, the absorption probabilities $a_i$ into a fixed absorbing state $s$ are the unique solution of $a_s = 1$, $a_i = 0$ for every absorbing $i \neq s$, and $a_i = \sum_{j = 1}^{m} p_{ij}\, a_j$ for every transient $i$.

**Proof.** *The equations hold.* Let $A$ be the event of eventual absorption at $s$. For transient $i$, by the total probability theorem over the value of $X_1$, $P(A \mid X_0 = i) = \sum_j P(X_1 = j \mid X_0 = i)\, P(A \mid X_0 = i, X_1 = j)$. The first factor is $p_{ij}$. Whether absorption at $s$ eventually happens depends only on the path from time 1 onwards, and by the Markov property and time homogeneity, given $X_1 = j$ that path behaves like the chain started at $j$, whatever $X_0$ was. So the second factor is $a_j$.

*The solution is unique.* Let $a$ and $a'$ both solve the equations, and set $d_i = a_i - a'_i$. Then $d_i = 0$ at absorbing states and $d_i = \sum_j p_{ij}\, d_j$ at transient states. The last relation also holds at absorbing states, since there $p_{ii} = 1$ and $d_i = 0$. So $\mathbf{d} = P\mathbf{d}$ as column vectors, and therefore $\mathbf{d} = P^n \mathbf{d}$ for every $n$, that is, $d_i = \sum_j r_{ij}(n)\, d_j = \sum_{j \in T} r_{ij}(n)\, d_j$, where $T$ is the set of transient states (the other terms vanish). By Theorem 9.4, $r_{ij}(n) \to 0$ for transient $j$, so $d_i = 0$. ∎

This is a system with one unknown per transient state, and Lecture 18 stresses that "it turns out to have a unique solution". If a recurrent class contains several states, nothing changes: Lecture 18 suggests lumping the class into a single absorbing state, replacing all arrows from a transient state into the class by one arrow carrying their total probability. Only *whether* the chain enters the class matters, not where inside it.

### Combining absorption with steady state

Once the chain is captured by a recurrent class $C$, it behaves like the chain restricted to $C$. So if $C$ is aperiodic, the long-run probability of a state $j \in C$, starting from $i$, is

$$
\lim_{n \to \infty} r_{ij}(n) = a_i(C)\, \pi_j^{C},
$$

where $a_i(C)$ is the probability of absorption into $C$ and $\pi_j^{C}$ is the steady-state probability of $j$ in the chain restricted to $C$. Problem Set 8's solutions compute long-run probabilities in exactly this way, weighting each class's steady-state probabilities by its absorption probability.

> **Worked example 9.12: the fate of the eight-state chain**
>
> Return to the chain of Worked example 9.6 and lump $\{3, 4, 5\}$ into one absorbing state $L$ and $\{6, 7, 8\}$ into another, $L'$. Let $a_i$ be the probability of absorption into $L$. Then $a_L = 1$, $a_{L'} = 0$, and for the transient states $a_1 = 0.3\,a_1 + 0.7\,a_2$ and $a_2 = 0.5\,a_1 + 0.3 \cdot 1 + 0.2 \cdot 0$.
>
> The first equation gives $0.7\,a_1 = 0.7\,a_2$, so $a_1 = a_2$. Substituting into the second, $a_2 = 0.5\,a_2 + 0.3$, so $a_2 = 0.6$. Hence $a_1 = a_2 = 0.6$, and absorption into $\{6, 7, 8\}$ has probability $0.4$ from either state.
>
> The answer is the same from 1 and 2 because state 1 can only lead to state 2, and every exit from the transient set happens from state 2. From 2 the chain leaves at a given step with probability $0.5$, and the exit goes to $\{3, 4, 5\}$ with conditional probability $0.3/0.5 = 0.6$.
>
> *Long run.* Inside $\{3, 4, 5\}$ the balance equations are $\pi_3 = 0.6\,\pi_4 + \pi_5$, $\pi_4 = \pi_3$, $\pi_5 = 0.4\,\pi_4$, giving $\pi^{C}_3 = \pi^{C}_4 = 5/12$ and $\pi^{C}_5 = 1/6$. This class is aperiodic, so starting from state 1: $r_{13}(n) \to 0.6 \cdot 5/12 = 1/4$, $r_{14}(n) \to 1/4$, $r_{15}(n) \to 0.6 \cdot 1/6 = 1/10$, and $r_{11}(n), r_{12}(n) \to 0$. The class $\{6, 7, 8\}$ is periodic, so $r_{17}(n)$ has no limit; but the long-run fractions of time spent at 6, 7, 8 are $0.4 \cdot (1/4, 1/2, 1/4) = (0.1, 0.2, 0.1)$. Together with $1/4 + 1/4 + 1/10 = 0.6$ these fractions add to 1.

### A shortcut for a single transient state

The observation in Worked example 9.12 is a useful shortcut, used throughout Recitation 18 and Problem Set 8. If, from a transient state $i$, the only way to stay transient is the self-loop at $i$, then the chain stays at $i$ for a geometric number of steps and then leaves, and the state it leaves to is $j$ with probability

$$
P(\text{next state is } j \mid \text{the state changes}) = \frac{p_{ij}}{1 - p_{ii}}, \qquad j \neq i.
$$

The recitation video "Markov Chain Practice 1" uses this to find the probability of never entering a particular state "by inspection", and Exercise 11 uses it too.

### The deuce game

> **Worked example 9.13: who wins from deuce?**
>
> *Beyond the course (an author-chosen application).* In tennis, a game at deuce continues until one player is two points ahead. Suppose the server wins each point independently with probability $p = 0.6$, and let $q = 1 - p = 0.4$. The states are D (deuce), A (advantage server), B (advantage receiver), and two absorbing states, W (server wins) and L (server loses). From D the chain moves to A with probability $p$ and to B with probability $q$; from A to W with probability $p$ and back to D with probability $q$; from B to D with probability $p$ and to L with probability $q$.
>
> Let $a_i$ be the probability that the server eventually wins: $a_W = 1$, $a_L = 0$, and $a_D = p\,a_A + q\,a_B$, $a_A = p + q\,a_D$, $a_B = p\,a_D$.
>
> Substitute the last two into the first: $a_D = p(p + q\,a_D) + q\,p\,a_D = p^2 + 2pq\,a_D$. So $a_D = \dfrac{p^2}{1 - 2pq} = \dfrac{0.36}{1 - 0.48} = \dfrac{0.36}{0.52} = \dfrac{9}{13} \approx 0.692$.
>
> Then $a_A = 0.6 + 0.4 \cdot \tfrac{9}{13} = \tfrac{7.8 + 3.6}{13} = \tfrac{57}{65} \approx 0.877$ and $a_B = 0.6 \cdot \tfrac{9}{13} = \tfrac{27}{65} \approx 0.415$.
>
> *Check by a different route.* Starting from deuce, consider two points at a time. The server wins both with probability $p^2 = 0.36$, loses both with probability $q^2 = 0.16$, and otherwise ($2pq = 0.48$) the game is back at deuce. So the game ends in a server win with probability $0.36/(0.36 + 0.16) = 9/13$, the same answer. A 60% edge per point becomes a 69% edge per deuce game.

The figure below shows the deuce chain with each state labelled by its absorption probability $a_i$ and, from Section 9.10, by its expected remaining number of points.

<!-- visual:f9-3 -->

### Conditioning on where the chain ends up

Sometimes we learn, or want to assume, that the chain ends in a particular class: for example, given that the server wins, what does the game look like? Recitation 19 shows how to build the chain *conditioned* on the event $A$ of absorption at $s$. For transient $i$ with $a_i > 0$, by Bayes' rule and the Markov property,

$$
P(X_{n+1} = j \mid X_n = i,\ A) = \frac{P(X_{n+1} = j \mid X_n = i)\; P(A \mid X_{n+1} = j)}{P(A \mid X_n = i)} = \frac{p_{ij}\, a_j}{a_i}.
$$

These conditional transition probabilities add to 1 over $j$, because $\sum_j p_{ij}\, a_j = a_i$ by Theorem 9.8. Three features are worth noticing. Transitions into states with $a_j = 0$ get probability 0, as they must. Self-loops keep their probability, since $p_{ii}\, a_i / a_i = p_{ii}$. And the other probabilities are *not* simply rescaled by a common factor; the Problem Set 8 solutions warn that "it is necessary to rescale the transition probabilities of the new chain, coming out of ALL the transient states." The conditioned chain is again a Markov chain, and expected times computed in it are conditional expected times. Exercise 12 uses it.

## 9.10 Expected time to absorption, first passage and recurrence times

### Expected time to absorption

How long does it take until the chain is absorbed? Consider a chain in which every recurrent state is absorbing, and let $\mu_i$ be the expected number of transitions until the chain first reaches an absorbing state, starting from $i$. If there are several absorbing states, Lecture 18 suggests lumping them into "one bad state", since only the time to reach *some* absorbing state matters. Then $\mu_i = 0$ at absorbing states, and for transient $i$ the first transition takes one step and leads to $j$ with probability $p_{ij}$, after which the expected remaining time is $\mu_j$. By the total expectation theorem:

$$
\mu_i = 1 + \sum_{j = 1}^{m} p_{ij}\, \mu_j \qquad \text{for every transient } i.
$$

The "1" is the step just taken; forgetting it is the most common mistake. As with absorption probabilities, Lecture 18 notes that this system "always has a unique solution". (Two facts are needed: the expected times are finite, which follows from the geometric bound in the proof of Theorem 9.4, since the time to absorption exceeds $kN$ with probability at most $(1 - \varepsilon)^k$; and uniqueness, which follows as in Theorem 9.8, because the difference of two solutions satisfies $d_i = \sum_j p_{ij}\, d_j$ on transient states and vanishes elsewhere.)

> **Worked example 9.14: how long does a deuce game last?**
>
> Continue Worked example 9.13 with $p = 0.6$. Let $\mu_i$ be the expected number of further points; $\mu_W = \mu_L = 0$ and
>
> $\mu_D = 1 + p\,\mu_A + q\,\mu_B$, $\quad\mu_A = 1 + q\,\mu_D$, $\quad\mu_B = 1 + p\,\mu_D$.
>
> Substitute: $\mu_D = 1 + p(1 + q\,\mu_D) + q(1 + p\,\mu_D) = 1 + (p + q) + 2pq\,\mu_D = 2 + 2pq\,\mu_D$. So $\mu_D = \dfrac{2}{1 - 2pq} = \dfrac{2}{0.52} = \dfrac{50}{13} \approx 3.85$ points.
>
> Then $\mu_A = 1 + 0.4 \cdot \tfrac{50}{13} = \tfrac{33}{13} \approx 2.54$ and $\mu_B = 1 + 0.6 \cdot \tfrac{50}{13} = \tfrac{43}{13} \approx 3.31$.
>
> *Check.* In pairs of points, each pair ends the game with probability $0.52$, so the number of pairs is geometric with mean $1/0.52$, and the number of points is twice that: $2/0.52 = 50/13$. When the players are evenly matched ($p = 1/2$), $\mu_D = 2/(1 - 1/2) = 4$, the longest possible average.

> **Worked example 9.15: how long does the household flu last?**
>
> In the flu chain of Worked example 9.3 ($p = 0.3$, $q = 0.4$), state 0 is the only absorbing state. Let $\mu_i$ be the expected number of days until no one is ill. Then $\mu_0 = 0$ and
>
> $\mu_1 = 1 + 0.54\,\mu_1 + 0.18\,\mu_2$, $\quad\mu_2 = 1 + 0.48\,\mu_1 + 0.36\,\mu_2$.
>
> From the second equation, $0.64\,\mu_2 = 1 + 0.48\,\mu_1$, so $\mu_2 = (1 + 0.48\,\mu_1)/0.64$. Substitute into the first equation, written as $0.46\,\mu_1 = 1 + 0.18\,\mu_2$, and multiply by $0.64$: $0.2944\,\mu_1 = 0.64 + 0.18 + 0.0864\,\mu_1$. So $0.208\,\mu_1 = 0.82$ and $\mu_1 = 0.82/0.208 = 205/52 \approx 3.94$ days. Then $\mu_2 = (1 + 0.48 \cdot 205/52)/0.64 = 235/52 \approx 4.52$ days.
>
> Check the first equation: $1 + 0.54 \cdot \tfrac{205}{52} + 0.18 \cdot \tfrac{235}{52} = \tfrac{52 + 110.7 + 42.3}{52} = \tfrac{205}{52}$. Correct.
>
> Starting with both ill only adds about half a day, because from state 2 the most likely next state (probability 0.48) is 1.

### Mean first passage times

Now consider a chain with a single recurrent class and no absorbing states, and a special recurrent state $s$. The chain keeps circulating and will reach $s$ eventually; how long does it take? Lecture 18 defines the **mean first passage time** from $i$ to $s$,

$$
t_i = E\big[\min\{n \geq 0 : X_n = s\} \mid X_0 = i\big].
$$

The lecture's trick: only the time to reach $s$ matters, not what happens afterwards, so we may replace the transitions out of $s$ by a self-loop, making $s$ absorbing. The answer does not change, and the question becomes an expected time to absorption. Hence $t_1, \ldots, t_m$ are the unique solution of

$$
t_s = 0, \qquad t_i = 1 + \sum_{j = 1}^{m} p_{ij}\, t_j \quad \text{for all } i \neq s.
$$

### Mean recurrence time

A related question: start *at* $s$; how long until the chain comes back? The **mean recurrence time** of $s$ is

$$
t_s^\ast = E\big[\min\{n \geq 1 : X_n = s\} \mid X_0 = s\big].
$$

The only change is $n \geq 1$ instead of $n \geq 0$: we insist on at least one transition, so $t_s^\ast$ is not 0. Conditioning on the first step,

$$
t_s^\ast = 1 + \sum_{j = 1}^{m} p_{sj}\, t_j .
$$

Lecture 18 closes with advice that applies to all the formulas of Sections 9.9 and 9.10: they look alike but differ in details, so rather than memorising them, remember the idea, "use the total probability or total expectation theorem and condition on the first transition."

> **Worked example 9.16: first passage and recurrence in the weather chain**
>
> In the weather chain, how many days on average until the next dry day? Take $s = 2$ (D). Then $t_2 = 0$ and
>
> $t_1 = 1 + \tfrac12 t_1 + \tfrac14 \cdot 0 + \tfrac14 t_3$, $\quad t_3 = 1 + \tfrac14 t_1 + \tfrac14 \cdot 0 + \tfrac12 t_3$.
>
> The two equations are symmetric under exchanging 1 and 3, and the solution is unique, so $t_1 = t_3 = t$, with $t = 1 + \tfrac12 t + \tfrac14 t$, so $\tfrac14 t = 1$ and $t = 4$. From a rainy or snowy day, the next dry day is on average 4 days away. (Each day there is a $1/4$ chance of a dry day tomorrow, so this is the mean of a geometric random variable with parameter $1/4$.)
>
> From a dry day, the mean time to the next dry day is $t_2^\ast = 1 + \tfrac12 t_1 + 0 \cdot t_2 + \tfrac12 t_3 = 1 + 2 + 2 = 5$. Compare with Worked example 9.9: $\pi_2 = 1/5$, and $t_2^\ast = 5 = 1/\pi_2$.
>
> The same happens in the machine chain. Starting under repair, the mean time until the machine works is $t_2 = 1 + 0.9\,t_2$, so $t_2 = 10$; and the mean recurrence time of the working state is $t_1^\ast = 1 + 0.6 \cdot 0 + 0.4 \cdot 10 = 5 = 1/\pi_1$. The course tutorial "Mean First Passage and Recurrence Times" works through the same calculation on its own two-state chain.

The coincidence is not an accident.

> **Theorem 9.9 (mean recurrence time)**
>
> In a chain with a single recurrent class, let $\boldsymbol{\pi}$ be the solution of the balance equations with normalisation. For every recurrent state $s$, the mean recurrence time is $t_s^\ast = 1/\pi_s$.

**Proof.** *Beyond the course* (Recitation 19's solutions state the result and refer to the textbook's Problem 7.34). The mean first passage times $t_j$ to $s$ are finite, by the argument used for expected absorption times. The first-step equations say that for every state $i$,

$$
1 + \sum_{j} p_{ij}\, t_j = \begin{cases} t_i & \text{if } i \neq s,\\ t_s^\ast & \text{if } i = s. \end{cases}
$$

Multiply the equation for state $i$ by $\pi_i$ and add over all $i$. The left side becomes

$$
\sum_i \pi_i + \sum_j \Big(\sum_i \pi_i\, p_{ij}\Big) t_j = 1 + \sum_j \pi_j\, t_j = 1 + \sum_{j \neq s} \pi_j\, t_j,
$$

using normalisation, then the balance equations $\sum_i \pi_i\, p_{ij} = \pi_j$, then $t_s = 0$. The right side is $\sum_{i \neq s} \pi_i\, t_i + \pi_s\, t_s^\ast$. The sums over $j \neq s$ and $i \neq s$ are the same finite number, so they cancel, leaving $1 = \pi_s\, t_s^\ast$. ∎

The frequency interpretation makes the theorem natural. If the chain spends a fraction $\pi_s$ of its time at $s$, visits to $s$ occur on average once every $1/\pi_s$ steps. Recitation 19 uses exactly this to find a mean recurrence time of $265/61$ days from steady-state probabilities, as a check on a first-step calculation.

## 9.11 Exercises

1. **(Concept)** A fair die is rolled repeatedly; $D_n$ is the result of roll $n$. Decide whether each process is a Markov chain, and justify your answer. (a) $H_n$, the number of sixes among the first $n$ rolls. (b) $M_n = \max(D_1, \ldots, D_n)$. (c) $Z_n = D_{n-1} + D_n$, the sum of the last two rolls ($n \geq 2$). For (c), compute $P(Z_{n+1} = 12 \mid Z_n = 7)$ and $P(Z_{n+1} = 12 \mid Z_n = 7, Z_{n-1} = 12)$, and suggest a state that is Markov.
2. **(Computation)** A chain has $P = \begin{bmatrix} 0.6 & 0.3 & 0.1\\ 0.2 & 0.6 & 0.2\\ 0.1 & 0.4 & 0.5 \end{bmatrix}$. (a) Find $P(X_1 = 2, X_2 = 2, X_3 = 3 \mid X_0 = 1)$. (b) Find $r_{13}(2)$ and $r_{13}(3)$ using the key recursion. (c) If $X_0$ is 1 or 2 with probability $1/2$ each, find $P(X_2 = 3)$.
3. **(Modelling)** (Adapted from Recitation 18.) A lake contains 4 fish. Each day one fish is caught, all fish being equally likely; a green fish is painted blue, and the fish is returned. (a) Write the transition matrix of the number of green fish. (b) Classify the states. (c) Starting with 3 green fish, find the expected number of days until all fish are blue.
4. **(Modelling)** (Adapted from Problem Set 8.) Oscar owns 3 pairs of running shoes. Each morning he leaves for a run by the front or back door with probability $1/2$ each, independently, and returns by the front or back door with probability $1/2$ each, independently; he takes his shoes off at the door he returns to. If there are no shoes at the door he leaves from, he runs barefoot. (a) Set this up as a Markov chain. (b) Find the long-run fraction of runs that are barefoot. (c) What is the answer with $k$ pairs?
5. **(Modelling)** (Adapted from Tutorial 9.) The times between successive arrivals at a facility are independent with PMF $P(T = 1) = 0.5$, $P(T = 2) = 0.3$, $P(T = 4) = 0.2$. Construct a four-state Markov chain in which one state corresponds to the times at which an arrival occurs. Find the long-run fraction of time steps at which an arrival occurs and compare it with $1/E[T]$.
6. **(Concept)** A chain on states $1, \ldots, 6$ has transitions $p_{12} = 1$; $p_{21} = p_{23} = 0.5$; $p_{34} = 1$; $p_{45} = 1$; $p_{53} = p_{56} = 0.5$; $p_{64} = 1$. (a) Classify the states as recurrent or transient and find the recurrent classes. (b) Is the recurrent class periodic? If so, find the groups. (c) For which $n$ is $r_{33}(n) > 0$? Does $r_{13}(n)$ converge? (d) Find the long-run fraction of time spent in each state.
7. **(Computation)** For the chain of Exercise 2: (a) find the steady-state probabilities; (b) find the long-run frequency of transitions from 2 to 3; (c) check that, in steady state, the frequency of transitions out of state 1 equals the frequency of transitions into state 1; (d) approximate $P(X_{100} = 3, X_{101} = 3 \mid X_0 = 1)$.
8. **(Computation)** (Adapted from Tutorial 9.) A birth–death chain on $\{1, 2, 3\}$ has $p_{11} = 0.5$, $p_{12} = 0.5$; $p_{21} = 0.25$, $p_{22} = 0.25$, $p_{23} = 0.5$; $p_{32} = 0.4$, $p_{33} = 0.6$. Call a transition to a higher state a birth. The chain is already in steady state when we start watching. Find: (a) the probability of each state; (b) the probability that the first transition we observe is a birth; (c) the probability that the first change of state we observe is a birth; (d) the conditional probability that the chain was in state 2 before the first transition, given that this transition was a birth; (e) the conditional probability that the chain was in state 2 just before the first change of state, given that this change was a birth.
9. **(Proof)** (a) Let $\boldsymbol{\pi}$ satisfy the balance equations of a chain, and let $S$ be any set of states. Prove that $\sum_{i \in S}\sum_{j \notin S} \pi_i\, p_{ij} = \sum_{i \notin S}\sum_{j \in S} \pi_i\, p_{ij}$: the steady-state flow out of $S$ equals the flow into $S$. (b) Deduce the local balance equations of a birth–death chain from (a).
10. **(Proof)** A two-state chain has $p_{12} = a$ and $p_{21} = b$ with $0 \leq a, b \leq 1$. (a) If $a + b > 0$, prove that $r_{11}(n) = \frac{b}{a+b} + \frac{a}{a+b}(1 - a - b)^n$ and $r_{21}(n) = \frac{b}{a+b} - \frac{b}{a+b}(1 - a - b)^n$. (b) Check the formula against Worked example 9.4. (c) What happens when $a = b = 1$, and when $a = b = 0$? Relate each case to the hypotheses of Theorem 9.6.
11. **(Computation)** (Adapted from Problem Set 8.) A chain starts in state 3 and has transitions $p_{12} = 1$; $p_{21} = 0.4$, $p_{22} = 0.6$; $p_{33} = 0.5$, $p_{32} = 0.2$, $p_{34} = 0.2$, $p_{35} = 0.1$; $p_{44} = 1$; $p_{55} = 0.5$, $p_{56} = 0.5$; $p_{65} = 0.25$, $p_{66} = 0.75$. (a) Let $J$ be the number of transitions up to and including the one on which the chain leaves state 3. Find $E[J]$ and $\operatorname{var}(J)$. (b) Let $K$ be the number of transitions until the chain first enters state 4. Find $E[K]$ and comment. (c) Find $\lim_{n \to \infty} P(X_n = i)$ for $i = 1, \ldots, 6$. (d) Repeat (c) given that the chain never enters state 4.
12. **(Application)** *Beyond the course.* A shopper on a website is browsing (B), has items in the cart (C) or is at checkout (K), and each minute moves as follows: from B, stays with probability 0.5, goes to C with 0.3, leaves the site with 0.2; from C, goes to B with 0.2, stays with 0.2, goes to K with 0.4, leaves with 0.2; from K, goes back to C with 0.1, buys with 0.8, leaves with 0.1. Buying and leaving end the visit. Starting from B, find (a) the probability that the shopper buys; (b) the expected length of the visit in minutes; (c) the expected length of the visit given that the shopper buys.
13. **(Proof)** Gambler's ruin. A gambler with $i$ units bets one unit at a time, winning each bet with probability $p$ and losing with probability $q = 1 - p$, until she has $N$ units or none. Let $a_i$ be the probability of reaching $N$. (a) Write the absorption equations and show that $a_{i+1} - a_i = r\,(a_i - a_{i-1})$ with $r = q/p$. (b) Deduce $a_i = (1 - r^i)/(1 - r^N)$ if $p \neq 1/2$ and $a_i = i/N$ if $p = 1/2$. (c) Evaluate $a_2$ for $N = 4$ and $p = 1/3$. (d) For $p = 1/2$, verify that $\mu_i = i(N - i)$ solves the expected-duration equations, and evaluate it for $N = 4$, $i = 2$.
14. **(Computation)** For the chain of Exercise 2, find the mean first passage times $t_1$, $t_2$ to state 3 and the mean recurrence time $t_3^\ast$. Check Theorem 9.9 against Exercise 7.
15. **(Application)** Calls arrive at a small call centre as a Poisson process with rate 1.5 per minute and last an exponential time with mean 4 minutes. (a) Find the blocking probability with 6 lines. (b) Find the smallest number of lines for which the blocking probability is at most 2%. (c) Prove that in steady state the mean number of busy lines is $a(1 - \pi_B)$, where $a = \lambda/\mu$, and evaluate it for your answer to (b).
16. **(Proof)** (Adapted from Problem Set 8.) Whenever the chain is in state $i$ it earns a reward $g(i)$. Let $R_k = g(X_0) + g(X_1) + \cdots + g(X_k)$, $m_k(i) = E[R_k \mid X_0 = i]$ and $v_k(i) = \operatorname{var}(R_k \mid X_0 = i)$. (a) Prove that $m_{k+1}(i) = g(i) + \sum_j p_{ij}\, m_k(j)$. (b) Using the law of total variance, prove that $v_{k+1}(i) = \sum_j p_{ij}\, v_k(j) + \sum_j p_{ij}\, m_k(j)^2 - \big(\sum_j p_{ij}\, m_k(j)\big)^2$. (c) For the machine chain of Worked example 9.4 with $g(1) = 1$ and $g(2) = 0$, compute $m_1$, $m_2$, $v_1$ and $v_2(1)$, and interpret $m_k(1)$.
17. **(Concept)** (a) For the machine chain ($a = 0.4$, $b = 0.1$), find the smallest $n$ with $|r_{11}(n) - \pi_1| \leq 0.01$. (b) Repeat for a slow chain with $a = 0.004$ and $b = 0.001$. (c) Explain the difference using the mean times spent in each state. (d) For the slow chain, compute $r_{11}(1000)$ and compare with $\pi_1$.

### Solutions

> **Solution 9.1**
>
> (a) Markov. $H_{n+1} = H_n + 1$ if roll $n + 1$ is a six and $H_{n+1} = H_n$ otherwise, and roll $n + 1$ is independent of all earlier rolls. So $P(H_{n+1} = h + 1 \mid H_n = h, \text{any past}) = 1/6$ and $P(H_{n+1} = h \mid \ldots) = 5/6$, depending only on $h$.
>
> (b) Markov. Given $M_n = i$ and any earlier history, $M_{n+1} = \max(i, D_{n+1})$, and $D_{n+1}$ is independent of the past. So $P(M_{n+1} = i \mid M_n = i, \ldots) = i/6$ (roll at most $i$) and $P(M_{n+1} = j \mid M_n = i, \ldots) = 1/6$ for each $j > i$. These depend only on $i$.
>
> (c) Not Markov. Given $Z_n = D_{n-1} + D_n = 7$, the pair $(D_{n-1}, D_n)$ is one of the 6 equally likely pairs $(1, 6), (2, 5), \ldots, (6, 1)$, so $D_n = 6$ with probability $1/6$. Then $Z_{n+1} = 12$ needs $D_n = 6$ and $D_{n+1} = 6$: $P(Z_{n+1} = 12 \mid Z_n = 7) = \tfrac16 \cdot \tfrac16 = \tfrac{1}{36}$. But $Z_{n-1} = 12$ forces $D_{n-1} = 6$, and then $Z_n = 7$ forces $D_n = 1$, so $Z_{n+1} = 1 + D_{n+1} \leq 7$: $P(Z_{n+1} = 12 \mid Z_n = 7, Z_{n-1} = 12) = 0$. The extra past information changes the prediction. The pair $(D_{n-1}, D_n)$ is Markov: the next pair is $(D_n, D_{n+1})$, whose distribution given the present pair depends only on $D_n$, and $Z_n$ is a function of the pair.

> **Solution 9.2**
>
> (a) By Theorem 9.1, $p_{12}\, p_{22}\, p_{23} = 0.3 \cdot 0.6 \cdot 0.2 = 0.036$.
>
> (b) $r_{13}(2) = \sum_k p_{1k}\, p_{k3} = 0.6 \cdot 0.1 + 0.3 \cdot 0.2 + 0.1 \cdot 0.5 = 0.06 + 0.06 + 0.05 = 0.17$. For $r_{13}(3) = \sum_k r_{1k}(2)\, p_{k3}$ we need the rest of row 1 of $P^2$: $r_{11}(2) = 0.36 + 0.06 + 0.01 = 0.43$ and $r_{12}(2) = 0.18 + 0.18 + 0.04 = 0.40$ (check: $0.43 + 0.40 + 0.17 = 1$). Then $r_{13}(3) = 0.43 \cdot 0.1 + 0.40 \cdot 0.2 + 0.17 \cdot 0.5 = 0.043 + 0.08 + 0.085 = 0.208$.
>
> (c) Row 2 of $P^2$ in column 3: $r_{23}(2) = 0.2 \cdot 0.1 + 0.6 \cdot 0.2 + 0.2 \cdot 0.5 = 0.02 + 0.12 + 0.10 = 0.24$. So $P(X_2 = 3) = \tfrac12 \cdot 0.17 + \tfrac12 \cdot 0.24 = 0.205$.

> **Solution 9.3**
>
> (a) With $n = 4$ and states $0, \ldots, 4$ (green fish), $p_{i,i-1} = i/4$ and $p_{ii} = (4 - i)/4$: $P = \begin{bmatrix} 1 & 0 & 0 & 0 & 0\\ 1/4 & 3/4 & 0 & 0 & 0\\ 0 & 1/2 & 1/2 & 0 & 0\\ 0 & 0 & 3/4 & 1/4 & 0\\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}$.
>
> (b) The count can only decrease, so from any $i \geq 1$ the chain can reach $i - 1$, from which $i$ is unreachable: states 1 to 4 are transient. State 0 is absorbing, hence recurrent, and it is the only recurrent class.
>
> (c) Let $\mu_i$ be the expected days to reach 0. Then $\mu_0 = 0$ and $\mu_i = 1 + \tfrac{i}{4}\mu_{i-1} + \tfrac{4-i}{4}\mu_i$, so $\tfrac{i}{4}\mu_i = 1 + \tfrac{i}{4}\mu_{i-1}$, that is, $\mu_i = \mu_{i-1} + 4/i$. Hence $\mu_1 = 4$, $\mu_2 = 4 + 2 = 6$, $\mu_3 = 6 + 4/3 = 22/3 \approx 7.33$ days. Interpretation: with $i$ green fish, the wait for the next green catch is geometric with parameter $i/4$, mean $4/i$, and the waits add up.

> **Solution 9.4**
>
> (a) Let the state be the number of pairs at the front door in the morning, $0, 1, 2, 3$. With probability $1/2$ he returns by the door he left from and the state is unchanged. With probability $1/4$ he leaves by the front and returns by the back, moving a pair from front to back if there is one (state $i \to i - 1$, or $0 \to 0$). With probability $1/4$ he leaves by the back and returns by the front ($i \to i + 1$, or $3 \to 3$). So from states 1 and 2: up $1/4$, down $1/4$, stay $1/2$; from 0: up $1/4$, stay $3/4$; from 3: down $1/4$, stay $3/4$.
>
> (b) This is a birth–death chain with all up and down probabilities equal to $1/4$, so local balance gives $\pi_i \cdot \tfrac14 = \pi_{i+1} \cdot \tfrac14$: all $\pi_i$ equal, $\pi_i = 1/4$. It is a single recurrent class with self-loops, hence aperiodic, so these are the long-run probabilities. He runs barefoot when the front door is empty and he leaves by the front (state 0, probability $1/2$) or the back door is empty and he leaves by the back (state 3, probability $1/2$): $\tfrac12\pi_0 + \tfrac12\pi_3 = \tfrac14$.
>
> (c) With $k$ pairs the same argument gives $\pi_i = 1/(k + 1)$ and a barefoot fraction $\tfrac12 \cdot \tfrac{2}{k+1} = \tfrac{1}{k+1}$; for $k = 5$ this is the course's answer $1/6$.

> **Solution 9.5**
>
> Let the state be the number of time steps since the last arrival, $0, 1, 2, 3$; state 0 means an arrival occurs now. From state $s$, an arrival occurs next step with the conditional probability that $T = s + 1$ given $T > s$; otherwise the state becomes $s + 1$. Since $P(T > 0) = 1$, $P(T > 1) = 0.5$, $P(T > 2) = 0.2$, $P(T > 3) = 0.2$: from 0, to 0 with probability $0.5$ and to 1 with $0.5$; from 1, to 0 with $0.3/0.5 = 0.6$ and to 2 with $0.4$; from 2, to 0 with $0/0.2 = 0$, so to 3 with probability 1; from 3, to 0 with $0.2/0.2 = 1$.
>
> Balance: $\pi_1 = 0.5\,\pi_0$, $\pi_2 = 0.4\,\pi_1 = 0.2\,\pi_0$, $\pi_3 = \pi_2 = 0.2\,\pi_0$. Normalising, $\pi_0 (1 + 0.5 + 0.2 + 0.2) = 1.9\,\pi_0 = 1$, so $\pi_0 = 10/19 \approx 0.526$. (The chain is a single class with a self-loop at 0, so aperiodic.) And $E[T] = 0.5 + 0.6 + 0.8 = 1.9$, so $\pi_0 = 1/E[T]$: arrivals occur on average once every $E[T]$ steps.

> **Solution 9.6**
>
> (a) From 2 the chain can go to 3, and from $\{3, 4, 5, 6\}$ the arrows stay inside: $3 \to 4 \to 5 \to \{3, 6\}$, $6 \to 4$. So 1 and 2 are transient, and $\{3, 4, 5, 6\}$, in which every state reaches every other, is the single recurrent class.
>
> (b) Periodic with $d = 3$: $S_1 = \{3, 6\}$, $S_2 = \{4\}$, $S_3 = \{5\}$. Every arrow from 3 or 6 goes to 4, from 4 to 5, and from 5 to 3 or 6.
>
> (c) Started at 3 (in $S_1$), the chain is back in $S_1$ only at multiples of 3, so $r_{33}(n) = 0$ unless $n$ is a multiple of 3. For $n = 3k$ the path $3 \to 4 \to 5 \to 3$ repeated $k$ times has probability $0.5^k > 0$, so $r_{33}(n) > 0$ exactly when $n$ is a multiple of 3. Hence $r_{33}(n)$ does not converge. Neither does $r_{13}(n)$, but the reason needs care, because the chain starts outside the class and enters it at a random time $T$, so the phase of the cycle is blurred. Here the chain can enter the class only by the arrow $2 \to 3$, and it reaches 2 at the odd times $1, 3, 5, \ldots$, so $T = 2j$ with probability $2^{-j}$ ($j = 1, 2, \ldots$). Adding these up by the residue of $T$ modulo 3 gives $P(T \equiv 0) = 1/7$, $P(T \equiv 2) = 4/7$ and $P(T \equiv 1) = 2/7$, which is not uniform. At time $n$ the chain is at 3 only if $n - T$ is a multiple of 3, and then with long-run probability $\pi_3/(1/3) = 1/2$ given the phase, so $r_{13}(n)$ approaches $1/14$, $1/7$, $2/7$ along $n \equiv 0, 1, 2 \pmod 3$ respectively, and has no limit. (Had the entry phases been uniform, these three values would coincide and the blurring would hide the periodicity.)
>
> (d) Balance within the class: $\pi_3 = 0.5\,\pi_5$, $\pi_4 = \pi_3 + \pi_6$, $\pi_5 = \pi_4$, $\pi_6 = 0.5\,\pi_5$. With $\pi_4 = \pi_5 = x$, $\pi_3 = \pi_6 = x/2$; normalising, $3x = 1$. Long-run fractions: 0 for states 1 and 2, and $(1/6, 1/3, 1/3, 1/6)$ for states 3, 4, 5, 6. Each of 4 and 5 gets a third of the time, as it must: the chain passes through $S_2$ and $S_3$ once every three steps.

> **Solution 9.7**
>
> (a) One class with self-loops, so Theorem 9.6 applies. Balance for states 1 and 3: $0.4\,\pi_1 = 0.2\,\pi_2 + 0.1\,\pi_3$ and $0.5\,\pi_3 = 0.1\,\pi_1 + 0.2\,\pi_2$. From the second, $\pi_3 = 0.2\,\pi_1 + 0.4\,\pi_2$; substituting into the first, $0.4\,\pi_1 = 0.2\,\pi_2 + 0.02\,\pi_1 + 0.04\,\pi_2$, so $0.38\,\pi_1 = 0.24\,\pi_2$ and $\pi_2 = \tfrac{19}{12}\pi_1$. Then $\pi_3 = 0.2\,\pi_1 + \tfrac{0.4 \cdot 19}{12}\pi_1 = \tfrac{2.4 + 7.6}{12}\pi_1 = \tfrac{10}{12}\pi_1$. Normalising, $\pi_1 \cdot \tfrac{12 + 19 + 10}{12} = 1$: $\boldsymbol{\pi} = (12/41, 19/41, 10/41) \approx (0.293, 0.463, 0.244)$. Check state 2: $0.3 \cdot 12 + 0.6 \cdot 19 + 0.4 \cdot 10 = 3.6 + 11.4 + 4 = 19$.
>
> (b) $\pi_2\, p_{23} = \tfrac{19}{41} \cdot 0.2 = \tfrac{19}{205} \approx 0.093$.
>
> (c) Out of 1: $\pi_1 (p_{12} + p_{13}) = \tfrac{12}{41} \cdot 0.4 = \tfrac{4.8}{41}$. Into 1: $\pi_2\, p_{21} + \pi_3\, p_{31} = \tfrac{19 \cdot 0.2 + 10 \cdot 0.1}{41} = \tfrac{4.8}{41}$. Equal.
>
> (d) $r_{13}(100)\, p_{33} \approx \pi_3\, p_{33} = \tfrac{10}{41} \cdot 0.5 = \tfrac{5}{41} \approx 0.122$.

> **Solution 9.8**
>
> (a) Local balance: $0.5\,\pi_1 = 0.25\,\pi_2$, so $\pi_2 = 2\pi_1$; $0.5\,\pi_2 = 0.4\,\pi_3$, so $\pi_3 = 1.25\,\pi_2 = 2.5\,\pi_1$. Normalising, $5.5\,\pi_1 = 1$: $\boldsymbol{\pi} = (2/11, 4/11, 5/11)$.
>
> (b) A birth happens from 1 (probability $0.5$) or 2 ($0.5$): $\tfrac{2}{11} \cdot 0.5 + \tfrac{4}{11} \cdot 0.5 = \tfrac{3}{11}$.
>
> (c) Self-transitions do not change the state, so the first change of state happens from the initial state $X_0$. From 1 every change is a birth; from 2 a change is a birth with probability $0.5/(0.25 + 0.5) = 2/3$; from 3 never. So the answer is $\tfrac{2}{11} \cdot 1 + \tfrac{4}{11} \cdot \tfrac23 = \tfrac{6 + 8}{33} = \tfrac{14}{33}$.
>
> (d) $P(X_0 = 2 \mid \text{birth}) = \dfrac{\pi_2 \cdot 0.5}{3/11} = \dfrac{2/11}{3/11} = \dfrac23$.
>
> (e) $P(X_0 = 2 \mid \text{first change is a birth}) = \dfrac{\pi_2 \cdot (2/3)}{14/33} = \dfrac{8/33}{14/33} = \dfrac47$.

> **Solution 9.9**
>
> (a) Add the balance equations $\pi_j = \sum_i \pi_i\, p_{ij}$ over $j \in S$: $\sum_{j \in S}\pi_j = \sum_{i}\sum_{j \in S}\pi_i\, p_{ij}$. Split the right side by whether $i \in S$: it is $\sum_{i \in S}\sum_{j \in S}\pi_i\, p_{ij} + \sum_{i \notin S}\sum_{j \in S}\pi_i\, p_{ij}$. On the left, write $\pi_i = \pi_i \sum_j p_{ij} = \sum_{j \in S}\pi_i\, p_{ij} + \sum_{j \notin S}\pi_i\, p_{ij}$ for each $i \in S$. The double sums over $i \in S, j \in S$ appear on both sides and cancel, leaving the claimed identity.
>
> (b) Take $S = \{0, 1, \ldots, i\}$ in a birth–death chain. The only transition from $S$ to outside is $i \to i + 1$ and the only one from outside into $S$ is $i + 1 \to i$. So (a) reads $\pi_i\, p_i = \pi_{i+1}\, q_{i+1}$.

> **Solution 9.10**
>
> (a) Since $r_{12}(n) = 1 - r_{11}(n)$, the key recursion gives $r_{11}(n) = (1 - a)\,r_{11}(n - 1) + b\,(1 - r_{11}(n - 1)) = b + (1 - a - b)\,r_{11}(n - 1)$. Let $c = b/(a + b)$; it satisfies $c = b + (1 - a - b)c$, because $(a + b)c = b$. Subtract: $r_{11}(n) - c = (1 - a - b)(r_{11}(n - 1) - c)$, so $r_{11}(n) - c = (1 - a - b)^n (1 - c)$, and $1 - c = a/(a + b)$. The same recursion holds for $r_{21}$ (the last step into 1 comes from 1 or from 2) with $r_{21}(0) = 0$, so $r_{21}(n) - c = (1 - a - b)^n(0 - c)$.
>
> (b) With $a = 0.4$, $b = 0.1$: $c = 0.2$, $1 - a - b = 0.5$, so $r_{11}(n) = 0.2 + 0.8 \cdot 0.5^n$ and $r_{21}(n) = 0.2 - 0.2 \cdot 0.5^n$, as found in Worked example 9.4.
>
> (c) If $a = b = 1$, then $1 - a - b = -1$ and $r_{11}(n) = \tfrac12 + \tfrac12(-1)^n$, alternating between 1 and 0: the chain alternates deterministically between the states. It has a single recurrent class, but it is periodic with $d = 2$, violating the aperiodicity hypothesis. If $a = b = 0$, the formula does not apply; each state is absorbing, $r_{11}(n) = 1$ and $r_{21}(n) = 0$ for all $n$. There are two recurrent classes, violating the single-class hypothesis. In every other case $|1 - a - b| < 1$ and both formulas converge to $b/(a + b)$.

> **Solution 9.11**
>
> (a) At each step the chain leaves 3 with probability $1 - 0.5 = 0.5$, and once it leaves it never returns (no arrow leads back to 3). So $J$ is geometric with parameter $0.5$: $E[J] = 1/0.5 = 2$ and $\operatorname{var}(J) = (1 - 0.5)/0.5^2 = 2$.
>
> (b) With positive probability the chain never enters 4 (for instance it may go to 2 first), so $P(K = \infty) > 0$ and $E[K] = \infty$. An expected value can be infinite even though $K$ is finite with probability $2/5$ (see (c)); this is the "unusual result" the problem set asks you to notice.
>
> (c) Recurrent classes: $\{1, 2\}$, $\{4\}$, $\{5, 6\}$; state 3 is transient. By the shortcut of Section 9.9, the first change of state from 3 goes to 2 with probability $0.2/0.5 = 2/5$, to 4 with $2/5$, to 5 with $1/5$; these are the absorption probabilities. Within $\{1, 2\}$, $\pi_1 = 0.4\,\pi_2$ and $\pi_1 + \pi_2 = 1$ give $(2/7, 5/7)$; within $\{5, 6\}$, $0.5\,\pi_5 = 0.25\,\pi_6$ gives $(1/3, 2/3)$. Both classes have self-loops, so they are aperiodic. Weighting: $\lim P(X_n = 1) = \tfrac25 \cdot \tfrac27 = \tfrac{4}{35}$, $\lim P(X_n = 2) = \tfrac25 \cdot \tfrac57 = \tfrac27$, $\lim P(X_n = 3) = 0$, $\lim P(X_n = 4) = \tfrac25$, $\lim P(X_n = 5) = \tfrac15 \cdot \tfrac13 = \tfrac{1}{15}$, $\lim P(X_n = 6) = \tfrac{2}{15}$. Check: $\tfrac{12 + 30 + 42 + 7 + 14}{105} = 1$.
>
> (d) Let $A$ be the event of never entering 4; $P(A \mid X_0 = 3) = 3/5$. By Section 9.9 the conditioned chain has, from 3, $q_{33} = p_{33} = 0.5$, $q_{32} = 0.2 \cdot 1/(3/5) = 1/3$, $q_{35} = 0.1 \cdot 1/(3/5) = 1/6$, and the recurrent classes are unchanged. Absorption into $\{1, 2\}$ now has probability $(1/3)/(1/2) = 2/3$ and into $\{5, 6\}$ probability $1/3$. So the limits are $\tfrac23 \cdot \tfrac27 = \tfrac{4}{21}$, $\tfrac23 \cdot \tfrac57 = \tfrac{10}{21}$, 0, 0, $\tfrac13 \cdot \tfrac13 = \tfrac19$, $\tfrac13 \cdot \tfrac23 = \tfrac29$ for states 1 to 6.

> **Solution 9.12**
>
> (a) Let $a_i$ be the probability of buying. Then $a_B = 0.5\,a_B + 0.3\,a_C$, $a_C = 0.2\,a_B + 0.2\,a_C + 0.4\,a_K$, $a_K = 0.1\,a_C + 0.8$. The first gives $a_B = 0.6\,a_C$. Substitute into the second: $0.8\,a_C = 0.12\,a_C + 0.4\,a_K$, so $a_K = 1.7\,a_C$. The third: $1.7\,a_C = 0.1\,a_C + 0.8$, so $a_C = 0.5$, $a_K = 0.85$, $a_B = 0.3$.
>
> (b) With $\mu_i$ the expected minutes until the visit ends: $\mu_B = 1 + 0.5\,\mu_B + 0.3\,\mu_C$, $\mu_C = 1 + 0.2\,\mu_B + 0.2\,\mu_C + 0.4\,\mu_K$, $\mu_K = 1 + 0.1\,\mu_C$. The first gives $\mu_B = 2 + 0.6\,\mu_C$. Substitute into the second with the third: $0.8\,\mu_C = 1 + 0.4 + 0.12\,\mu_C + 0.4 + 0.04\,\mu_C$, so $0.64\,\mu_C = 1.8$ and $\mu_C = 45/16 = 2.8125$. Then $\mu_B = 2 + 0.6 \cdot 2.8125 = 59/16 \approx 3.69$ minutes, and $\mu_K = 1.28125$.
>
> (c) Condition on buying: $\tilde p_{ij} = p_{ij}\, a_j / a_i$. From B: to B $0.5$, to C $0.3 \cdot 0.5/0.3 = 0.5$. From C: to B $0.2 \cdot 0.3/0.5 = 0.12$, to C $0.2$, to K $0.4 \cdot 0.85/0.5 = 0.68$. From K: to C $0.1 \cdot 0.5/0.85 = 1/17$, buy $0.8/0.85 = 16/17$. Each row sums to 1. The expected times $\tilde\mu$ satisfy $\tilde\mu_B = 1 + 0.5\,\tilde\mu_B + 0.5\,\tilde\mu_C$, $\tilde\mu_C = 1 + 0.12\,\tilde\mu_B + 0.2\,\tilde\mu_C + 0.68\,\tilde\mu_K$, $\tilde\mu_K = 1 + \tfrac{1}{17}\tilde\mu_C$. The first gives $\tilde\mu_B = 2 + \tilde\mu_C$. Then $0.8\,\tilde\mu_C = 1 + 0.24 + 0.12\,\tilde\mu_C + 0.68 + 0.04\,\tilde\mu_C$, so $0.64\,\tilde\mu_C = 1.92$, $\tilde\mu_C = 3$, $\tilde\mu_B = 5$ minutes. Buyers stay longer than the average visitor, since short visits mostly end in leaving.

> **Solution 9.13**
>
> (a) $a_0 = 0$, $a_N = 1$, and for $0 < i < N$, $a_i = p\,a_{i+1} + q\,a_{i-1}$. Since $a_i = (p + q)a_i$, this is $p\,(a_{i+1} - a_i) = q\,(a_i - a_{i-1})$, so $a_{i+1} - a_i = r\,(a_i - a_{i-1})$.
>
> (b) Let $\Delta = a_1 - a_0 = a_1$. Then $a_{k+1} - a_k = r^k \Delta$ and, adding, $a_i = \Delta\,(1 + r + \cdots + r^{i-1})$. If $r \neq 1$ this is $\Delta (1 - r^i)/(1 - r)$; $a_N = 1$ fixes $\Delta = (1 - r)/(1 - r^N)$, so $a_i = (1 - r^i)/(1 - r^N)$. If $p = 1/2$ then $r = 1$, $a_i = i\Delta$, and $a_N = 1$ gives $a_i = i/N$. By Theorem 9.8 this is the only solution.
>
> (c) $r = (2/3)/(1/3) = 2$: $a_2 = (1 - 4)/(1 - 16) = 3/15 = 1/5$. With fair bets she would reach 4 with probability $1/2$.
>
> (d) The equations are $\mu_0 = \mu_N = 0$ and $\mu_i = 1 + \tfrac12\mu_{i+1} + \tfrac12\mu_{i-1}$. With $\mu_i = i(N - i)$: $\tfrac12\big[(i + 1)(N - i - 1) + (i - 1)(N - i + 1)\big] = \tfrac12\big[2i(N - i) - 2\big] = i(N - i) - 1$, so the right side is $1 + i(N - i) - 1 = i(N - i)$. The boundary values vanish. For $N = 4$, $i = 2$: $\mu_2 = 4$ bets.

> **Solution 9.14**
>
> With $t_3 = 0$: $t_1 = 1 + 0.6\,t_1 + 0.3\,t_2$ and $t_2 = 1 + 0.2\,t_1 + 0.6\,t_2$. The second gives $0.4\,t_2 = 1 + 0.2\,t_1$, so $t_2 = 2.5 + 0.5\,t_1$. The first, $0.4\,t_1 = 1 + 0.3\,t_2 = 1 + 0.75 + 0.15\,t_1$, gives $0.25\,t_1 = 1.75$, so $t_1 = 7$ and $t_2 = 6$. Then $t_3^\ast = 1 + 0.1 \cdot 7 + 0.4 \cdot 6 + 0.5 \cdot 0 = 1 + 0.7 + 2.4 = 4.1$. By Exercise 7, $\pi_3 = 10/41$, and $1/\pi_3 = 4.1$, as Theorem 9.9 predicts.

> **Solution 9.15**
>
> (a) $a = \lambda/\mu = 1.5 \cdot 4 = 6$. With $B = 6$: $\pi_6 = \dfrac{6^6/6!}{\sum_{i=0}^{6} 6^i/i!} = \dfrac{64.8}{1 + 6 + 18 + 36 + 54 + 64.8 + 64.8} = \dfrac{64.8}{244.6} \approx 0.265$.
>
> (b) Using the recursion $E_k = a E_{k-1}/(k + a E_{k-1})$ from $E_6 \approx 0.2649$: $E_7 \approx 0.1851$, $E_8 \approx 0.1219$, $E_9 \approx 0.0751$, $E_{10} \approx 0.0431$, $E_{11} \approx 0.0230$, $E_{12} \approx 0.0114$. So 12 lines are needed; 11 give $2.3\%$.
>
> (c) $E[X] = \sum_{i=1}^{B} i\,\pi_0\, a^i/i! = a \sum_{i=1}^{B} \pi_0\, a^{i-1}/(i - 1)! = a \sum_{k=0}^{B-1} \pi_k = a(1 - \pi_B)$. For $B = 12$: $6(1 - 0.0114) \approx 5.93$ busy lines on average. This is Little's-law reasoning in disguise: admitted calls arrive at rate $\lambda(1 - \pi_B)$ and each occupies a line for $1/\mu$ on average.

> **Solution 9.16**
>
> (a) $R_{k+1} = g(X_0) + \big(g(X_1) + \cdots + g(X_{k+1})\big)$. Given $X_0 = i$ and $X_1 = j$, the bracket is distributed like $R_k$ for a chain started at $j$ (Markov property and time homogeneity), so its conditional mean is $m_k(j)$. By total expectation over $X_1$: $m_{k+1}(i) = g(i) + \sum_j p_{ij}\, m_k(j)$.
>
> (b) Given $X_0 = i$, $g(X_0) = g(i)$ is a constant, so $v_{k+1}(i)$ is the conditional variance of the bracket. By the law of total variance, conditioning on $X_1$: it equals $E[\operatorname{var}(\cdot \mid X_1)] + \operatorname{var}(E[\cdot \mid X_1])$. The conditional variance given $X_1 = j$ is $v_k(j)$, and the conditional mean is $m_k(j)$, so this is $\sum_j p_{ij}\, v_k(j) + \sum_j p_{ij}\, m_k(j)^2 - \big(\sum_j p_{ij}\, m_k(j)\big)^2$.
>
> (c) $m_0 = (1, 0)$ and $v_0 = (0, 0)$. Then $m_1(1) = 1 + 0.6 \cdot 1 = 1.6$, $m_1(2) = 0 + 0.1 \cdot 1 = 0.1$; $m_2(1) = 1 + 0.6 \cdot 1.6 + 0.4 \cdot 0.1 = 2.0$, $m_2(2) = 0.1 \cdot 1.6 + 0.9 \cdot 0.1 = 0.25$. Next, $v_1(1) = 0 + 0.6 \cdot 1 - 0.6^2 = 0.24$ and $v_1(2) = 0.1 - 0.01 = 0.09$. Finally $v_2(1) = 0.6 \cdot 0.24 + 0.4 \cdot 0.09 + (0.6 \cdot 2.56 + 0.4 \cdot 0.01) - (0.96 + 0.04)^2 = 0.18 + 1.54 - 1 = 0.72$. Here $m_k(1)$ is the expected number of working days among days $0, \ldots, k$, starting from a working day; indeed $m_2(1) = r_{11}(0) + r_{11}(1) + r_{11}(2) = 1 + 0.6 + 0.4 = 2.0$.

> **Solution 9.17**
>
> (a) $r_{11}(n) - 0.2 = 0.8 \cdot 0.5^n \leq 0.01$ requires $0.5^n \leq 0.0125$, that is, $n \geq \ln 0.0125 / \ln 0.5 \approx 6.32$, so $n = 7$.
>
> (b) Here $b/(a + b) = 0.001/0.005 = 0.2$ again and $1 - a - b = 0.995$, so $r_{11}(n) - 0.2 = 0.8 \cdot 0.995^n$. We need $n \geq \ln 0.0125 / \ln 0.995 \approx 874.2$, so $n = 875$.
>
> (c) Both chains have the same steady state, but the slow one stays in state 1 for $1/0.004 = 250$ steps on average and in state 2 for $1000$ steps, against $2.5$ and $10$ for the fast chain. The initial state is forgotten only after a few switches have occurred, so the slow chain needs a hundred times longer.
>
> (d) $0.995^{1000} = e^{1000 \ln 0.995} \approx e^{-5.0125} \approx 0.00665$, so $r_{11}(1000) \approx 0.2 + 0.8 \cdot 0.00665 \approx 0.2053$, still noticeably above $\pi_1 = 0.2$ after a thousand steps.

## 9.12 Summary

A Markov chain is a random process whose future depends on its past only through its present state. Choosing the state is the modelling step: it must carry everything about the past that matters for the next move, and if a natural process is not Markov, enlarging the state usually repairs it. Once the state is chosen, the chain is described by its transition probabilities $p_{ij}$, collected in a stochastic matrix $P$, and the initial distribution.

Every computation in this chapter came from one idea, which Lecture 18 names explicitly: condition on one transition (the last, for $n$-step probabilities; the first, for absorption and expected times) and use the total probability or total expectation theorem. The Markov property is what makes the conditioning collapse to a single number.

Long-run behaviour is decided by the structure of the diagram. Transient states are eventually left for good; the chain ends in a recurrent class. With a single aperiodic recurrent class, the probabilities $r_{ij}(n)$ converge to steady-state probabilities that do not depend on the start and solve the balance equations; they are also long-run frequencies. With several classes, the long run is a mixture weighted by absorption probabilities; with a periodic class, probabilities oscillate though time averages settle.

- Markov property: $P(X_{n+1} = j \mid X_n = i, \text{past}) = p_{ij}$; trajectory probabilities are products of $p_{ij}$'s.
- Key recursion: $r_{ij}(n) = \sum_k r_{ik}(n - 1)\, p_{kj}$, so $R(n) = P^n$ and $P(X_n = j) = \sum_i P(X_0 = i)\, r_{ij}(n)$.
- Recurrent: wherever you can go, you can return. Recurrent classes are closed; transient states are visited finitely often.
- Periodic class: states split into $d > 1$ groups visited cyclically; a self-loop, or two cycles of coprime lengths, rules it out.
- Steady state (single aperiodic recurrent class): $\pi_j = \lim r_{ij}(n)$, the unique solution of $\pi_j = \sum_k \pi_k\, p_{kj}$, $\sum_j \pi_j = 1$; $\pi_j\, p_{jk}$ is the frequency of $j \to k$ transitions.
- Birth–death chains: local balance $\pi_i\, p_i = \pi_{i+1}\, q_{i+1}$; constant probabilities give $\pi_i \propto \rho^i$; the phone system gives a truncated Poisson distribution and the blocking probability $\pi_B$.
- Absorption: $a_i = \sum_j p_{ij}\, a_j$ with boundary values 1 and 0; expected time $\mu_i = 1 + \sum_j p_{ij}\, \mu_j$; first passage $t_i = 1 + \sum_j p_{ij}\, t_j$ with $t_s = 0$; mean recurrence $t_s^\ast = 1 + \sum_j p_{sj}\, t_j = 1/\pi_s$.

## Sources

Course: MIT OpenCourseWare, 6.041SC *Probabilistic Systems Analysis and Applied Probability*, Fall 2013, taught by John Tsitsiklis: [course home page](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/). Materials used for this chapter:

- Lecture 16 slides and video transcript, "Markov Processes I": the checkout counter model, the state and the Markov property, the ball (position and velocity) example, model specification, $n$-step transition probabilities and the key recursion in both forms, the two-state example converging to $2/7$, the generic convergence questions with the periodic and multiple-class examples, recurrent and transient states and recurrent classes (Sections 9.1 to 9.5).
- Lecture 17 slides and video transcript, "Markov Processes II": review, trajectory probabilities by the multiplication rule and the cost of brute force, the general structure of chains, periodicity and the self-loop test, the steady-state convergence theorem, the coupling intuition, the balance equations and their singularity, the frequency interpretation and the expected frequency of transitions, birth–death processes, the cut argument, the load factor and the geometric steady state (Sections 9.2, 9.4 to 9.8).
- Lecture 18 slides and video transcript, "Markov Processes III": the review of steady state and asymptotic independence, approximations by steady-state probabilities and the time scale of a chain, the phone company problem (Erlang), absorption probabilities, lumping recurrent classes, expected time to absorption, mean first passage and recurrence times (Sections 9.7 to 9.10).
- The Fall 2011 captions of Lectures 16 to 18 were consulted as alternate deliveries of the same lectures; all quotations are from the Fall 2013 transcripts.
- Problem Set 8 and solutions: the household flu chain of Worked example 9.3 and the random walk with barriers of Section 9.3 are adapted from its problems 3 and 2; Exercises 4, 11 and 16 are adapted from its problems 1, 4 and G1 (new numbers).
- Recitation 18 problems and solutions, and the recitation videos "Setting Up a Markov Chain" and "Markov Chain Practice 1": the lake of fish (Section 9.3, Exercise 3) and the "change of state" shortcut (Section 9.9).
- Recitation 19 problems and solutions: the conditioned chain $p_{ij} a_j / a_i$ (Section 9.9) and the mean recurrence time as $1/\pi$ (Theorem 9.9) follow its solution; Exercise 12 is modelled on its structure with a new chain.
- Tutorial 9 problems and solutions: Exercises 5, 6 and 8 are adapted from its problems 1, 2 and 3 (new numbers).
- Tutorial video "Mean First Passage and Recurrence Times": the first-step equations for $t_i$ and $t_i^\ast$ (Worked example 9.16).

All worked examples and exercises use new numbers. The course textbook is D. P. Bertsekas and J. N. Tsitsiklis, *Introduction to Probability*, 2nd edition, Athena Scientific, Chapter 7 (Sections 7.1 to 7.4); it was not consulted beyond the passages reproduced on the course slides and handouts. Supplementary, author-added material: the proofs of Theorems 9.3, 9.4 and 9.5, the proof of convergence under condition (C) (a standard contraction argument), the uniqueness proof for absorption probabilities, the proof of Theorem 9.9, the gcd characterisation of the period, the remark on time averages in periodic chains, the Erlang B recursion, the deuce game, the online-shopper chain and the gambler's ruin. The weather matrix of Worked example 9.5 is the "Land of Oz" chain of J. G. Kemeny, J. L. Snell and G. L. Thompson, *Introduction to Finite Mathematics* (supplementary).
