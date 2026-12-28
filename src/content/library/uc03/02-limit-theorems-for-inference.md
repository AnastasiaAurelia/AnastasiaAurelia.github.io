## 2.1 How far can an average wander?

In Chapter 1 the kissing study gave us a number. Of $n = 124$ couples, 80 turned their heads to the right, so the estimate of the unknown proportion $p$ was $\hat p = \bar R_{124} = 80/124 \approx 0.645$. The number on its own answers nothing. A biologist wants to know whether there is a genuine preference for the right, that is, whether $p > 0.5$. A sceptic says: "Perhaps $p$ is exactly one half and the 80 is luck." To reply, we have to know how far an average of 124 coin flips can wander from its mean by chance alone.

That question is about the *distribution* of a random variable. The estimator $\bar R_n = \frac1n(R_1 + \cdots + R_n)$ is a function of random observations, so it is random. If we knew its distribution exactly, for every $n$ and every $p$, we could compute the probability of any deviation. For a Bernoulli sample this is possible in principle, because $n\bar R_n$ is a binomial random variable. But the exact answer depends on the unknown $p$, is awkward to invert, and does not generalize: for exponential waiting times, for survey answers on a 1 to 5 scale, or for any estimator more complicated than an average, there is no such clean formula.

Statistics escapes this through *limit theorems*. When $n$ is large, averages behave in a way that hardly depends on the details of the distribution of a single observation. The **law of large numbers** says that the average settles down to the mean. The **central limit theorem** says that its fluctuations around the mean look Gaussian, with a size of order $1/\sqrt n$. **Hoeffding's inequality** gives a guarantee that holds for every $n$, not only in the limit. And three rules, the **continuous mapping theorem**, **Slutsky's theorem** and the **delta method**, let us carry these facts from averages to the estimators we actually use, such as $1/\bar T_n$ for an exponential rate, or a standardized average in which an unknown variance has been replaced by an estimate.

To state any of these results we need to say what it means for a *sequence of random variables* to converge. That is less obvious than it sounds, and the course spends a full slide sequence on it. We start with a small example that shows exactly where the difficulty lies.

> **Worked example 2.1: the exact distribution for three couples**
>
> Take $n = 3$ couples, i.i.d. $\mathrm{Ber}(p)$, and suppose for the sake of computation that $p = 0.6$. The average $\bar R_3$ can take only four values, $0, \tfrac13, \tfrac23, 1$, according to the number $K = R_1 + R_2 + R_3$ of right-turners. By independence, $P(K = 0) = P(R_1 = 0)P(R_2 = 0)P(R_3 = 0) = (1 - p)^3$. For $K = 1$ there are 3 choices of which couple turned right, each with probability $p(1-p)^2$. In general $K$ is binomial: $P(K = k) = \binom{3}{k} p^k (1-p)^{3-k}$ for $k = 0, 1, 2, 3$.
>
> With $p = 0.6$: $P(K = 0) = 0.4^3 = 0.064$, $P(K = 1) = 3(0.6)(0.16) = 0.288$, $P(K = 2) = 3(0.36)(0.4) = 0.432$, $P(K = 3) = 0.216$. The four probabilities add up to 1.
>
> Two lessons. First, the distribution of $\bar R_3$ depends on $p$, the very thing we do not know; with $p = 0$ the value 0 has probability 1, with $p = 1$ it has probability 0. Second, the distribution is far from any smooth bell curve: four spikes. Rigollet works this case in the lecture and stresses that for $n = 3$ the central limit theorem "would not be valid"; one must compute with the binomial directly.

For $n = 124$ the binomial still gives exact answers, but the general route goes through limits. The rest of the chapter builds that route carefully, proving what the course proves and explaining what it only states.

## 2.2 Random variables, outcomes and sequences

### What a random variable really is

To talk about two random variables being close, we need to say what a random variable *is*. In the lecture Rigollet uses a memorable picture. Put a snowball in the sun for a while and come back. Its shape is now unpredictable. But there are many things you can measure on it: its volume, its surface area, its inner temperature. The melted snowball itself is the random *outcome*, usually written $\omega$ (the Greek letter omega). Each measurement is a **random variable**: a function that assigns a number to every possible outcome.

Formally, there is a set $\Omega$ of all possible outcomes, and a probability $P$ that assigns a number in $[0, 1]$ to (suitable) sets of outcomes, called **events**. A random variable is a function $X : \Omega \to \mathbb R$. The probability that $X$ lies in a set $A$ is the probability of the event $\{\omega : X(\omega) \in A\}$. Measure theory (which this course does not require) explains which functions and which sets are allowed; the lecture mentions that the functions must be "measurable" and leaves it there. So shall we.

The analogy has limits. A snowball has one shape, and all measurements are taken on it at once; that part is right, and it is the crucial point: when we compare $X_n$ and $X$ we compare two measurements on *the same* outcome $\omega$. What the analogy hides is that $\Omega$ is usually never seen. In statistics we only observe the values of random variables, never $\omega$ itself. Different random variables built from the same data share the same $\omega$; that is what makes it meaningful to ask whether $|X_n(\omega) - X(\omega)|$ is small.

### Sequences and why "converges" needs a definition

For real numbers there is only one sensible notion of convergence: $x_n \to x$ means that $|x_n - x|$ eventually stays below any tolerance $\varepsilon > 0$. For functions you may already know two notions, pointwise and uniform. Random variables are functions on $\Omega$, so we expect more than one notion, and indeed there are four in common use. They differ in *how they treat rare outcomes*. Do we demand that $X_n(\omega) \to X(\omega)$ for practically every outcome? Or only that large deviations become improbable? Or only that probabilities computed from $X_n$ approach probabilities computed from $X$?

The lecture puts it this way: when something converges, "you're willing to tolerate low probability things happening", and the way you handle those creates the different types of convergence. It also gives the reason a statistician cares. The only convergence we really need for confidence intervals is the weakest one, convergence in distribution, because it is what the central limit theorem provides. But convergence in distribution is so weak that we cannot even add two convergent sequences. To combine results, we need the stronger notions as well.

Throughout, $(T_n)_{n \ge 1}$ is a sequence of random variables defined on the same $\Omega$, and $T$ is a random variable, possibly a constant.

## 2.3 Four ways a sequence of random variables can converge

### Almost sure convergence

> **Definition 2.1 (almost sure convergence)**
>
> $T_n$ converges to $T$ **almost surely**, written $T_n \xrightarrow{\text{a.s.}} T$, if $P\big(\{\omega : T_n(\omega) \to T(\omega) \text{ as } n \to \infty\}\big) = 1$.

Read the definition from the inside out. Fix an outcome $\omega$. Then $T_1(\omega), T_2(\omega), \ldots$ is an ordinary sequence of numbers, and $T(\omega)$ is a number. Either the numbers converge to $T(\omega)$ or they do not. Collect all outcomes for which they do; almost sure convergence says that this set has probability 1. There may be exceptional outcomes where convergence fails, but together they have probability zero. In Rigollet's words, this "essentially says randomness does not matter": once the outcome is drawn, convergence happens, apart from events you will never see.

### Convergence in probability

> **Definition 2.2 (convergence in probability)**
>
> $T_n$ converges to $T$ **in probability**, written $T_n \xrightarrow{P} T$, if for every $\varepsilon > 0$, $P\big(|T_n - T| \ge \varepsilon\big) \to 0$ as $n \to \infty$.

Here we fix a tolerance $\varepsilon$ first, and for each $n$ we look at the event "$T_n$ misses $T$ by at least $\varepsilon$". We do not require that this event be impossible for large $n$, only that its probability shrink to 0. The lecture's phrase: convergence in probability lets you "squeeze a little bit of probability under the rock". For each $n$ there may be some probability of a big miss; it just has to go away in the limit. Notice the difference in the order of operations: almost sure convergence looks at whole paths $n \mapsto T_n(\omega)$; convergence in probability looks at one $n$ at a time.

Convergence in probability is what statisticians mean by **consistency**: an estimator $\hat\theta_n$ of $\theta$ is consistent if $\hat\theta_n \xrightarrow{P} \theta$ (and *strongly* consistent if the convergence is almost sure). It is also usually much easier to check, because it involves only one probability per $n$.

### Convergence in $L^p$

> **Definition 2.3 (convergence in $L^p$)**
>
> Let $p \ge 1$. $T_n$ converges to $T$ **in $L^p$**, written $T_n \xrightarrow{L^p} T$, if $E\big[|T_n - T|^p\big] \to 0$ as $n \to \infty$.

The case $p = 2$ is the one to remember: $E[(T_n - T)^2] \to 0$, the **mean squared error** goes to zero. If $T = \theta$ is a constant and $T_n = \hat\theta_n$ is an estimator, then by the bias-variance decomposition of Chapter 1, $E[(\hat\theta_n - \theta)^2] = \mathrm{bias}^2 + \mathrm{variance}$, so $L^2$ convergence to $\theta$ means that both the bias and the variance go to 0. The lecture's picture: a Gaussian with mean 0 and a variance that shrinks to 0 collapses to a spike at 0; to have this convergence "all I had to tell you was that the variance was going to 0". The power $p$ can be any number at least 1, not only an integer, but integer $p$ (especially $p = 1$ and $p = 2$) is what we use.

### Convergence in distribution

> **Definition 2.4 (convergence in distribution)**
>
> $T_n$ converges to $T$ **in distribution**, written $T_n \xrightarrow{(d)} T$, if $P(T_n \le x) \to P(T \le x)$ as $n \to \infty$, for every $x \in \mathbb R$ at which the cumulative distribution function $F_T(x) = P(T \le x)$ is continuous.

This notion is entirely different in character. It does not compare $T_n(\omega)$ with $T(\omega)$ at all; it compares *probabilities*. The function $F_{T_n}(x) = P(T_n \le x)$ is the **cumulative distribution function** (cdf) of $T_n$, and the definition asks that these functions converge pointwise to the cdf of $T$, except possibly at the points where $F_T$ jumps. Knowing the cdf is enough to compute the probability of any interval, since $P(a < T_n \le b) = F_{T_n}(b) - F_{T_n}(a)$.

Two remarks explain the details.

Why exclude jump points? Take the deterministic sequence $T_n = 1/n$ and the constant $T = 0$. Any reasonable notion of convergence must say $T_n \to 0$. The cdf of $T_n$ is $0$ for $x < 1/n$ and $1$ for $x \ge 1/n$; the cdf of $T$ is $0$ for $x < 0$ and $1$ for $x \ge 0$. At $x = 0$ we have $F_{T_n}(0) = 0$ for every $n$, but $F_T(0) = 1$. The convergence fails exactly at the jump of $F_T$, and only there. Excluding the jump points is what lets this obvious example count as convergent.

Why is this the weakest notion? Because it ignores *which* outcome produced which value. The lecture's example: let $X$ be a standard Gaussian, $X \sim \mathcal N(0, 1)$, and consider the two constant sequences $X, X, X, \ldots$ and $-X, -X, -X, \ldots$. By symmetry of the Gaussian, $X$ and $-X$ have the same distribution, so the second sequence converges in distribution to $X$ (it already *has* the distribution of $X$). Yet on every outcome where $X(\omega) = 1.2$, the second sequence sits at $-1.2$. Nothing is getting close to anything; only the probabilities agree. Convergence in distribution, Rigollet says, "is really not a convergence of a random variable towards another random variable"; it tells you the limiting distribution, "which is enough for us".

For this reason we often write the limit as a distribution rather than a random variable, as in $T_n \xrightarrow{(d)} \mathcal N(0, 1)$. All four definitions extend to random vectors in $\mathbb R^d$ by replacing $|\cdot|$ with a norm, and for distributions by using one of the equivalent characterizations of Section 2.4 (a cdf of a vector is awkward to work with).

> **Worked example 2.2: one sequence, four answers**
>
> Let $U$ be uniform on $(0, 1)$ and define, for $n = 1, 2, \ldots$, the random variable $X_n = n \cdot \mathbf 1\{U \le 1/n\}$: it equals $n$ if $U \le 1/n$ and $0$ if $U > 1/n$.
>
> Here $\mathbf 1\{A\}$ is the **indicator** of the event $A$: 1 if $A$ happens and 0 otherwise. All $X_n$ are built from the same $U$, so they live on the same outcome.
>
> *One path.* Suppose the outcome gives $U = 0.23$. Then $X_1 = 1$, $X_2 = 2$, $X_3 = 3$, $X_4 = 4$ (since $1/4 = 0.25 \ge 0.23$), and for $n \ge 5$, $1/n \le 0.2 < 0.23$, so $X_n = 0$. The path is $1, 2, 3, 4, 0, 0, 0, \ldots$.
>
> *Almost surely.* The same happens for every outcome with $U > 0$: as soon as $n > 1/U$, $X_n = 0$. The only outcome where the sequence does not end in zeros is $U = 0$, which has probability 0. So $X_n \xrightarrow{\text{a.s.}} 0$.
>
> *In probability.* For any $\varepsilon \in (0, 1]$, $P(|X_n| \ge \varepsilon) = P(X_n = n) = P(U \le 1/n) = 1/n \to 0$. So $X_n \xrightarrow{P} 0$. (For $\varepsilon > 1$ the probability is $1/n$ when $n \ge \varepsilon$, and also tends to 0.)
>
> *In $L^1$.* $E|X_n - 0| = n \cdot P(U \le 1/n) = n \cdot \tfrac1n = 1$ for every $n$. It does not go to 0, so $X_n$ does **not** converge to 0 in $L^1$. In $L^2$ it is worse: $E[X_n^2] = n^2 \cdot \tfrac1n = n \to \infty$.
>
> *In distribution.* $P(X_n \le x) = 0$ for $x < 0$ and, for $0 \le x < n$, equals $P(X_n = 0) = 1 - 1/n \to 1$. So $F_{X_n}(x) \to \mathbf 1\{x \ge 0\}$, the cdf of the constant 0: $X_n \xrightarrow{(d)} 0$.
>
> The moral: a rare but huge value (probability $1/n$, size $n$) is invisible to almost sure convergence, convergence in probability and convergence in distribution, but it keeps the mean at 1. Moments see rare large values; probabilities do not.

The figure below summarizes the logic of the four definitions in the form the lecture recommends remembering, as a diagram of implications. Section 2.4 proves each arrow.

<!-- visual:f2-1 -->

Read the figure from left to right: each arrow means "implies". Notice what is *missing*: there is no arrow between almost sure convergence and $L^p$ convergence in either direction, and no arrow back from distribution to probability, except in the special case where the limit is a constant (the dashed arrow).

## 2.4 How the four modes are related

### Two inequalities that do most of the work

Most of the arrows, and the weak law of large numbers, follow from one short inequality.

> **Theorem 2.1 (Markov's and Chebyshev's inequalities)**
>
> (a) If $Y \ge 0$ is a random variable and $a > 0$, then $P(Y \ge a) \le E[Y]/a$.
>
> (b) If $X$ has finite mean $\mu$ and variance $\sigma^2$, then for every $\varepsilon > 0$, $P(|X - \mu| \ge \varepsilon) \le \sigma^2/\varepsilon^2$.

**Proof.** (a) On the event $\{Y \ge a\}$ we have $Y \ge a$, and everywhere $Y \ge 0$. So the random variable $Y$ is at least the random variable $a\,\mathbf 1\{Y \ge a\}$, outcome by outcome: where the indicator is 1, $Y \ge a = a \cdot 1$; where it is 0, $Y \ge 0 = a \cdot 0$. Taking expectations preserves the inequality, and $E[a\,\mathbf 1\{Y \ge a\}] = a\,P(Y \ge a)$. Hence $E[Y] \ge a\,P(Y \ge a)$; divide by $a > 0$.

(b) The events $\{|X - \mu| \ge \varepsilon\}$ and $\{(X - \mu)^2 \ge \varepsilon^2\}$ are the same, because both sides are non-negative and squaring is increasing on $[0, \infty)$. Apply (a) with $Y = (X - \mu)^2$ and $a = \varepsilon^2$: $P(|X - \mu| \ge \varepsilon) \le E[(X - \mu)^2]/\varepsilon^2 = \sigma^2/\varepsilon^2$. ∎

A sanity check: for a fair coin flip ($\mu = 0.5$, $\sigma^2 = 0.25$) and $\varepsilon = 0.5$, Chebyshev gives $P(|X - 0.5| \ge 0.5) \le 0.25/0.25 = 1$. The true probability is 1 (the flip is always exactly 0.5 away from its mean), so the bound is attained. Chebyshev cannot be improved in general, although for specific distributions it is often very loose, as Section 2.7 will show.

### The implications

> **Theorem 2.2 (relations between modes of convergence)**
>
> Let $(T_n)$ be random variables and $T$ a random variable.
>
> 1. If $T_n \xrightarrow{\text{a.s.}} T$, then $T_n \xrightarrow{P} T$.
> 2. If $T_n \xrightarrow{L^p} T$ for some $p \ge 1$, then $T_n \xrightarrow{L^q} T$ for every $1 \le q \le p$, and $T_n \xrightarrow{P} T$.
> 3. If $T_n \xrightarrow{P} T$, then $T_n \xrightarrow{(d)} T$.
> 4. If $T_n \xrightarrow{(d)} c$ where $c$ is a constant, then $T_n \xrightarrow{P} c$.
>
> In items 1 and 2, if a sequence converges in two of these senses, the two limits are equal almost surely.

The slides of the course list items 1 to 3; item 4 is a standard complement that we need for Slutsky's theorem. We prove all four. The proofs are short, and each one shows *why* an arrow exists.

**Proof of 1.** Fix $\varepsilon > 0$ and let $A_n = \{\omega : |T_m(\omega) - T(\omega)| \ge \varepsilon \text{ for some } m \ge n\}$, the event "a miss of size $\varepsilon$ still happens at time $n$ or later". These events shrink as $n$ grows: $A_1 \supseteq A_2 \supseteq \cdots$. An outcome that lies in every $A_n$ has misses of size $\varepsilon$ infinitely often, so for it $T_n(\omega) \not\to T(\omega)$; by almost sure convergence, the set of such outcomes has probability 0. The probability of a decreasing sequence of events converges to the probability of their intersection (this is the continuity of probability, a basic axiom-level fact), so $P(A_n) \to 0$. Finally $\{|T_n - T| \ge \varepsilon\} \subseteq A_n$, so $P(|T_n - T| \ge \varepsilon) \le P(A_n) \to 0$. ∎

**Proof of 2.** The probability part is Markov's inequality applied to $Y = |T_n - T|^p$ and $a = \varepsilon^p$:

$$
P(|T_n - T| \ge \varepsilon) = P\big(|T_n - T|^p \ge \varepsilon^p\big) \le \frac{E\big[|T_n - T|^p\big]}{\varepsilon^p} \longrightarrow 0 .
$$

For $L^q$ with $q \le p$, use **Jensen's inequality**: for a convex function $\varphi$, $\varphi(E[Y]) \le E[\varphi(Y)]$. The function $\varphi(y) = y^{p/q}$ is convex on $[0, \infty)$ because $p/q \ge 1$. With $Y = |T_n - T|^q$,

$$
\Big(E\big[|T_n - T|^q\big]\Big)^{p/q} \le E\big[|T_n - T|^p\big] \longrightarrow 0 ,
$$

so $E[|T_n - T|^q] \to 0$ too. (Numerical check: if $E[Y^2] = 0.01$ then $E[Y] \le \sqrt{0.01} = 0.1$.) ∎

**Proof of 3.** Let $x$ be a continuity point of $F_T$ and fix $\varepsilon > 0$. If $T_n \le x$, then either $T \le x + \varepsilon$, or $T > x + \varepsilon$ while $T_n \le x$, in which case $|T_n - T| > \varepsilon$. Hence

$$
F_{T_n}(x) = P(T_n \le x) \le P(T \le x + \varepsilon) + P(|T_n - T| \ge \varepsilon) .
$$

The same argument with the roles reversed (if $T \le x - \varepsilon$ then either $T_n \le x$ or $|T_n - T| > \varepsilon$) gives

$$
F_T(x - \varepsilon) \le F_{T_n}(x) + P(|T_n - T| \ge \varepsilon) .
$$

Let $n \to \infty$; the last probabilities vanish, so

$$
F_T(x - \varepsilon) \le \liminf_{n} F_{T_n}(x) \le \limsup_{n} F_{T_n}(x) \le F_T(x + \varepsilon) .
$$

(The $\liminf$ and $\limsup$ are the smallest and largest limiting values of the sequence $F_{T_n}(x)$; we use them because we do not yet know that the limit exists.) Now let $\varepsilon \to 0$. Because $F_T$ is continuous at $x$, both ends tend to $F_T(x)$, so the limit exists and equals $F_T(x)$. ∎

**Proof of 4.** The limit $T = c$ has cdf $F(x) = 0$ for $x < c$ and $1$ for $x \ge c$, continuous everywhere except at $c$. For $\varepsilon > 0$,

$$
P(|T_n - c| \ge \varepsilon) \le P(T_n \le c - \varepsilon) + P(T_n > c + \tfrac{\varepsilon}{2}) = F_{T_n}(c - \varepsilon) + 1 - F_{T_n}(c + \tfrac{\varepsilon}{2}) .
$$

(We used $c + \varepsilon/2$ rather than $c + \varepsilon$ only so that the event $T_n \ge c + \varepsilon$ is inside $T_n > c + \varepsilon/2$.) Both $c - \varepsilon$ and $c + \varepsilon/2$ are continuity points of $F$, so $F_{T_n}(c - \varepsilon) \to 0$ and $F_{T_n}(c + \varepsilon/2) \to 1$, and the right side tends to $0 + 1 - 1 = 0$. ∎

The "limits are equal" remark follows because both limits are also limits in probability, and a limit in probability is unique up to an event of probability 0 (Exercise 6). For convergence in distribution, by contrast, the limit is not unique as a random variable: by the $X$ and $-X$ example, both $X$ and $-X$ are limits. That is why the slides do not add "and the limits are equal" to item 3.

### The arrows that are missing

Each missing arrow has a counterexample.

- **Probability does not imply almost sure.** Let $X_1, X_2, \ldots$ be independent with $P(X_n = 1) = 1/n$ and $P(X_n = 0) = 1 - 1/n$. Then $P(|X_n| \ge \varepsilon) \le 1/n \to 0$, so $X_n \xrightarrow{P} 0$. But since $\sum 1/n = \infty$ and the $X_n$ are independent, the second Borel–Cantelli lemma (a probability fact beyond this course) shows that infinitely many $X_n$ equal 1 with probability 1, so the paths do not converge.
- **Almost sure (or probability) does not imply $L^p$.** Worked example 2.2: $X_n \to 0$ almost surely, but $E|X_n| = 1$.
- **$L^p$ does not imply almost sure.** The independent sequence of the first bullet also has $E|X_n|^p = 1/n \to 0$, so it converges in every $L^p$, yet not almost surely.
- **Distribution does not imply probability.** $X_n = -X$ for all $n$, with $X$ standard Gaussian: $X_n \xrightarrow{(d)} X$, but $|X_n - X| = 2|X|$, and $P(2|X| \ge \varepsilon)$ does not depend on $n$ and is not 0.

> **Warning: the direction of the arrows**
>
> When you are asked to prove convergence in probability, it is often easiest to prove $L^2$ convergence (compute a mean squared error) and invoke Theorem 2.2. When you are told only that something converges in distribution, you may conclude nothing about probability or almost sure convergence, unless the limit is a constant.

### Characterizations of convergence in distribution

The cdf definition is convenient for one-dimensional random variables, but there are two equivalent formulations that are more flexible. The course states them without proof.

> **Theorem 2.3 (equivalent forms of convergence in distribution)**
>
> The following are equivalent:
>
> (i) $T_n \xrightarrow{(d)} T$;
>
> (ii) $E[f(T_n)] \to E[f(T)]$ for every continuous and bounded function $f : \mathbb R \to \mathbb R$;
>
> (iii) $E[e^{itT_n}] \to E[e^{itT}]$ for every $t \in \mathbb R$, where $i$ is the imaginary unit.

Form (ii) says that every "smooth, bounded measurement" of $T_n$ has an average close to that of $T$. It explains why the definition is about probabilities: the indicator of $(-\infty, x]$ is a bounded function, just not a continuous one, and that is precisely why jump points need care. Form (ii) also works unchanged for random vectors, where cdfs are clumsy. The function $\phi_T(t) = E[e^{itT}]$ in (iii) is the **characteristic function** of $T$. Instead of testing all bounded continuous functions, (iii) tests a much smaller family, the complex exponentials $u \mapsto e^{itu}$, and the theorem (Lévy's continuity theorem) says this family is enough. The standard proof of the central limit theorem, sketched in Section 2.6, uses (iii).

*A partial proof of (ii) implies (i).* Fix a continuity point $x$ of $F_T$ and $\delta > 0$. Let $f_\delta$ be the continuous function that equals 1 on $(-\infty, x]$, equals 0 on $[x + \delta, \infty)$, and is linear in between. Then $\mathbf 1\{t \le x\} \le f_\delta(t) \le \mathbf 1\{t \le x + \delta\}$ for every $t$, so $F_{T_n}(x) \le E[f_\delta(T_n)] \to E[f_\delta(T)] \le F_T(x + \delta)$. A similar function sitting below the indicator gives the reverse bound $\liminf F_{T_n}(x) \ge F_T(x - \delta)$, and continuity at $x$ finishes the argument as in the proof of Theorem 2.2(3). The direction (i) implies (ii) and the equivalence with (iii) need more machinery and are not part of the course.
## 2.5 The law of large numbers

### The statement

The course's slide titled "Two important tools: LLN & CLT" sets the scene for the rest of the chapter. Let $X, X_1, X_2, \ldots$ be i.i.d. random variables (independent, all with the same distribution as $X$), with mean $\mu = E[X]$ and variance $\sigma^2 = \mathrm{Var}(X)$. Write

$$
\bar X_n = \frac1n \sum_{i=1}^n X_i
$$

for the average of the first $n$ of them, the **sample mean**.

> **Theorem 2.4 (laws of large numbers)**
>
> If $X_1, X_2, \ldots$ are i.i.d. with finite mean $\mu$, then $\bar X_n \to \mu$ both in probability (the **weak law**) and almost surely (the **strong law**).

The weak law follows from the strong one by Theorem 2.2, but it is much easier to prove, and when the variance is finite the proof is three lines. We give it; the strong law is stated in the course without proof and its proof is beyond our scope.

### Proof of the weak law when the variance is finite

The sample mean has

$$
E[\bar X_n] = \frac1n \sum_{i=1}^n E[X_i] = \frac1n \cdot n\mu = \mu ,
$$

by linearity of expectation, and

$$
\mathrm{Var}(\bar X_n) = \frac{1}{n^2}\,\mathrm{Var}\Big(\sum_{i=1}^n X_i\Big) = \frac{1}{n^2} \sum_{i=1}^n \mathrm{Var}(X_i) = \frac{1}{n^2}\cdot n\sigma^2 = \frac{\sigma^2}{n} .
$$

Two facts were used: $\mathrm{Var}(cY) = c^2\,\mathrm{Var}(Y)$ for a constant $c$ (here $c = 1/n$), and the variance of a sum of *independent* random variables is the sum of their variances. Now apply Chebyshev's inequality (Theorem 2.1(b)) to $\bar X_n$:

$$
P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\mathrm{Var}(\bar X_n)}{\varepsilon^2} = \frac{\sigma^2}{n\varepsilon^2} \longrightarrow 0 . \qquad ∎
$$

In fact we proved more: $E[(\bar X_n - \mu)^2] = \sigma^2/n \to 0$, so $\bar X_n \to \mu$ in $L^2$. Problem Set 1 asks for exactly this in the Bernoulli case (Exercise 3).

The bound $\sigma^2/(n\varepsilon^2)$ is not only a proof device; it is a usable, if crude, guarantee that holds for every $n$. For the kissing model with $p = 0.5$, $\sigma^2 = 0.25$, $n = 124$ and $\varepsilon = 0.1$, it gives $P(|\bar R_{124} - 0.5| \ge 0.1) \le 0.25/(124 \times 0.01) \approx 0.2016$. Section 2.7 compares this with sharper answers.

### What the law of large numbers buys a statistician

Rigollet's slogan in the lecture is that "99% of statistics is replacing expectations by averages". The law of large numbers is the reason this is sensible: whenever a parameter is an expectation, the corresponding average converges to it. In the kissing study $p = E[R_i]$, so $\bar R_n \to p$ almost surely and in probability, and the slides conclude that for a large experiment $\bar R_n$ is a "consistent" estimator of $p$.

The analogy most people carry around is a coin that "evens out". It is useful for the conclusion but wrong about the mechanism. The coin does not compensate for a run of heads by producing tails later; independence forbids any memory. What happens is *dilution*: after 10 heads in a row, the next 990 flips will contain about 495 heads, and the proportion becomes about $505/1000 = 0.505$. The surplus of 10 heads never disappears from the count. It only becomes negligible relative to $n$. In terms of the sum $S_n = n\bar X_n$, the deviation $S_n - n\mu$ typically *grows*, like $\sqrt n$; it is only its ratio to $n$ that shrinks. The central limit theorem makes this precise.

The interactive below lets you watch the dilution happen.

<!-- visual:i2-1 -->

Each line is the running average $\bar X_k$, $k = 1, \ldots, n$, of one simulated sequence of Bernoulli observations. Watch three things. Early on, the paths swing wildly; the shaded band $\mu \pm \varepsilon$ is crossed often. As $k$ grows, all paths are squeezed into the band, and the funnel $\mu \pm 2\sigma/\sqrt k$ shows the typical width shrinking like $1/\sqrt k$. And at any fixed $k$, the fraction of paths outside the band is an estimate of $P(|\bar X_k - \mu| \ge \varepsilon)$, which the readouts compare with Chebyshev's bound, Hoeffding's bound and the CLT approximation.

### Assumptions and limits

- **A finite mean is required.** *Beyond the course:* for the Cauchy distribution (the ratio of two independent standard Gaussians) the mean does not exist, and the average of $n$ i.i.d. Cauchy variables has exactly the same Cauchy distribution as a single one. Averaging does not help at all.
- **Independence matters, at least approximately.** If every observation were a copy of the first ($X_i = X_1$ for all $i$), the average would be $X_1$ forever. Weaker forms of dependence are allowed by more advanced theorems, but some decay of dependence is always needed.
- **The law says nothing about speed.** It is a statement about $n \to \infty$. How large $n$ must be for a given accuracy is the business of Chebyshev's inequality (crude), the central limit theorem (approximate) and Hoeffding's inequality (guaranteed, for bounded variables).

## 2.6 The central limit theorem

### The statement

> **Theorem 2.5 (central limit theorem)**
>
> Let $X_1, X_2, \ldots$ be i.i.d. with mean $\mu$ and finite variance $\sigma^2 > 0$. Then $\sqrt n\,(\bar X_n - \mu)/\sigma \xrightarrow{(d)} \mathcal N(0, 1)$. Equivalently, $\sqrt n\,(\bar X_n - \mu) \xrightarrow{(d)} \mathcal N(0, \sigma^2)$.

Here $\mathcal N(0, 1)$ is the standard Gaussian (normal) distribution, with density $\frac{1}{\sqrt{2\pi}}e^{-x^2/2}$ and cdf written $\Phi(x)$. In the cdf language of Definition 2.4, and since $\Phi$ is continuous everywhere, the theorem says that for every real $x$,

$$
P\Big(\sqrt n\,\frac{\bar X_n - \mu}{\sigma} \le x\Big) \longrightarrow \Phi(x) .
$$

### Where the $\sqrt n$ comes from

The standardized quantity $Z_n = \sqrt n\,(\bar X_n - \mu)/\sigma$ looks strange at first. In the lecture Rigollet suggests reading it differently, as

$$
Z_n = \frac{\bar X_n - \mu}{\sigma/\sqrt n} ,
$$

that is, the average minus its mean, divided by its standard deviation $\sqrt{\mathrm{Var}(\bar X_n)} = \sigma/\sqrt n$ (computed in Section 2.5). With this reading, two facts are true for every $n$, with no limit at all:

$$
E[Z_n] = \frac{E[\bar X_n] - \mu}{\sigma/\sqrt n} = 0, \qquad \mathrm{Var}(Z_n) = \frac{\mathrm{Var}(\bar X_n)}{\sigma^2/n} = \frac{\sigma^2/n}{\sigma^2/n} = 1 .
$$

So standardization alone fixes the centre and the spread. The surprising content of the theorem is about the *shape*: whatever the distribution of a single $X_i$ (a coin flip, an exponential waiting time, a die roll), the distribution of $Z_n$ approaches the same bell curve.

The scale $\sqrt n$ is also forced. If we multiplied $\bar X_n - \mu$ by $n^{0.4}$ instead, the variance would be $n^{0.8}\sigma^2/n = \sigma^2 n^{-0.2} \to 0$ and the limit would be the constant 0, which carries no information. With $n^{0.6}$ the variance $\sigma^2 n^{0.2}$ would blow up. Only $n^{1/2}$ gives a non-trivial limit.

### Why the Gaussian? A sketch of the standard proof

The course does not prove the CLT, but the lecture points to the canonical proof through characteristic functions, form (iii) of Theorem 2.3, and to the reason the Gaussian appears: its characteristic function is $e^{-x^2/2}$, and that $x^2/2$ is "just the second order Taylor expansion". Here is the sketch, which is worth knowing.

Let $Y_i = (X_i - \mu)/\sigma$, so the $Y_i$ are i.i.d. with $E[Y_i] = 0$ and $E[Y_i^2] = 1$, and $Z_n = \frac{1}{\sqrt n}\sum_{i=1}^n Y_i$. Let $\phi(t) = E[e^{itY_1}]$. Because the $Y_i$ are independent, the expectation of a product of functions of them is the product of the expectations, so

$$
\phi_{Z_n}(t) = E\Big[\prod_{i=1}^n e^{itY_i/\sqrt n}\Big] = \prod_{i=1}^n E\big[e^{itY_i/\sqrt n}\big] = \phi\Big(\frac{t}{\sqrt n}\Big)^n .
$$

A Taylor expansion of $e^{iu}$ to second order, $e^{iu} = 1 + iu - u^2/2 + (\text{smaller})$, together with $E[Y_1] = 0$ and $E[Y_1^2] = 1$, gives $\phi(s) = 1 - s^2/2 + r(s)$ with $r(s)/s^2 \to 0$ as $s \to 0$ (this step needs only the finite variance). Therefore

$$
\phi_{Z_n}(t) = \Big(1 - \frac{t^2}{2n} + r\big(t/\sqrt n\big)\Big)^n \longrightarrow e^{-t^2/2} ,
$$

using the calculus fact that $(1 + a_n/n)^n \to e^a$ whenever $a_n \to a$; here $a_n = -t^2/2 + n\,r(t/\sqrt n) \to -t^2/2$. The limit $e^{-t^2/2}$ is the characteristic function of $\mathcal N(0, 1)$, and Theorem 2.3 converts this into convergence in distribution. The mean disappears because it was subtracted, the variance survives as the $t^2$ term, and every higher-order feature of the original distribution (skewness, the number of possible values, the shape of the tails) is pushed into the remainder that vanishes. That is the universality of the Gaussian.

### Quantiles and the probability of a deviation

To use the theorem we need Gaussian quantiles. For $\alpha \in (0, 1)$, let $q_{\alpha/2}$ be the $(1 - \alpha/2)$-quantile of $\mathcal N(0, 1)$: the number with $P(Z > q_{\alpha/2}) = \alpha/2$ for $Z \sim \mathcal N(0, 1)$. By symmetry $P(Z < -q_{\alpha/2}) = \alpha/2$ as well, so

$$
P\big(|Z| > q_{\alpha/2}\big) = \alpha .
$$

The values used constantly are $q_{0.05} \approx 1.645$ (for $\alpha = 0.1$), $q_{0.025} \approx 1.960$ (for $\alpha = 0.05$) and $q_{0.005} \approx 2.576$ (for $\alpha = 0.01$).

The slides turn the CLT into an approximation for the probability that $\bar X_n$ misses $\mu$ by at least $\varepsilon$. Divide both sides of $|\bar X_n - \mu| \ge \varepsilon$ by $\sigma/\sqrt n$:

$$
P\big(|\bar X_n - \mu| \ge \varepsilon\big) = P\Big(|Z_n| \ge \frac{\varepsilon\sqrt n}{\sigma}\Big) \approx P\Big(|Z| \ge \frac{\varepsilon\sqrt n}{\sigma}\Big) = 2\Big(1 - \Phi\Big(\frac{\varepsilon\sqrt n}{\sigma}\Big)\Big) .
$$

The "$\approx$" is the CLT: the cdf of $Z_n$ is close to $\Phi$ at the two points $\pm\varepsilon\sqrt n/\sigma$. For the kissing model with $p = 0.5$, $n = 124$, $\varepsilon = 0.1$: $\varepsilon\sqrt n/\sigma = 0.1\sqrt{124}/0.5 \approx 2.227$, and $2(1 - \Phi(2.227)) \approx 0.0259$. Chebyshev's bound for the same event was 0.2016, almost eight times larger. The exact binomial probability, computed in Section 2.7, is 0.0244, so the CLT approximation is very good here.

> **Worked example 2.3: was the kissing result luck?**
>
> Suppose the sceptic is right and $p = 0.5$. How likely is it that 124 couples produce a sample proportion at least as far from 0.5 as the observed $80/124 \approx 0.6452$?
>
> The observed deviation is $\varepsilon = 80/124 - 0.5 = 18/124 \approx 0.14516$. Under $p = 0.5$, $\sigma = \sqrt{0.5 \cdot 0.5} = 0.5$, so the standardized deviation is $\varepsilon\sqrt n/\sigma = 0.14516 \times \sqrt{124}/0.5 \approx 3.233$.
>
> CLT approximation: $P(|\bar R_{124} - 0.5| \ge 0.14516) \approx 2(1 - \Phi(3.233)) \approx 0.00123$.
>
> Exact check: $|\bar R_{124} - 0.5| \ge 18/124$ means $|K - 62| \ge 18$, that is $K \le 44$ or $K \ge 80$ for $K \sim \mathrm{Bin}(124, 0.5)$. Summing binomial probabilities gives $0.00156$.
>
> Chebyshev for comparison: $0.25/(124 \times 0.14516^2) \approx 0.0957$.
>
> Under the sceptic's hypothesis, a result this extreme happens about once in 640 to 820 repetitions of the study (the CLT and exact answers), so the 80 right-turners are hard to explain as luck. The CLT answer is off by about 20% in relative terms in this far tail, yet it is of the right order, while Chebyshev, which knows nothing about the shape of the distribution, cannot rule out a 10% chance. This kind of computation is the core of hypothesis testing, the subject of Chapters 8 and 9.

### From the CLT to a confidence interval

The CLT also runs backwards, from the observed average to a range for the unknown mean; this is the first confidence interval of the course, treated fully in Chapter 4. For Bernoulli observations, $\sigma^2 = p(1-p)$, and the CLT gives, for large $n$,

$$
P\Big(|\bar R_n - p| \le \frac{q_{\alpha/2}\sqrt{p(1-p)}}{\sqrt n}\Big) \approx 1 - \alpha .
$$

So, with probability about $1 - \alpha$, the unknown $p$ lies in $\bar R_n \pm q_{\alpha/2}\sqrt{p(1-p)}/\sqrt n$. This is not yet usable, because the half-width contains $p$ itself. The lecture stresses why the CLT nevertheless works: the limit $\mathcal N(0, 1)$ "does not depend on anything that I don't know". A limiting distribution with that property is called **pivotal**: its quantiles can be read from a table. The trouble is only in the conversion back to an interval, and there are three ways out.

1. **Worst case.** For every $p \in [0, 1]$, $p(1-p) \le 1/4$, because $\tfrac14 - p + p^2 = (p - \tfrac12)^2 \ge 0$. Replacing $\sqrt{p(1-p)}$ by $1/2$ can only widen the interval, giving $\bar R_n \pm q_{\alpha/2}/(2\sqrt n)$. For the kissing data this is $0.6452 \pm 1.96/(2\sqrt{124}) = 0.6452 \pm 0.0880$, the interval $[0.557, 0.733]$, which the slides round to $[0.56, 0.73]$.
2. **Solve for $p$.** The event $|\bar R_n - p| \le q_{\alpha/2}\sqrt{p(1-p)/n}$ is a quadratic inequality in $p$; solving it gives an interval with no unknowns (Problem Set 1 asks for this; see Chapter 4).
3. **Plug in an estimate.** Replace $p(1-p)$ by $\bar R_n(1 - \bar R_n)$. This is what everyone does in practice, and Section 2.9 proves, with Slutsky's theorem, that it is legitimate.

For three couples the worst-case recipe gives $\tfrac23 \pm 1.96/(2\sqrt3) = [0.10, 1.23]$, as Chapter 1 reported: an upper end above 1 is the visible symptom that $n = 3$ is far too small for the approximation.

### How large is "large"?

The figure below shows the convergence that the theorem asserts, for Bernoulli observations with $p = 0.3$. Each panel plots the cdf of $Z_n$ as a staircase, with $\Phi$ drawn smoothly on top.

<!-- visual:f2-2 -->

For $n = 3$ the staircase has four steps and misses $\Phi$ by as much as 0.234 in the vertical direction. For $n = 30$ the largest vertical gap is 0.089, and for $n = 300$ it is 0.028. Notice that the staircase never becomes smooth; the gaps shrink because the steps become small and numerous. The approximation is about probabilities of intervals that are not too narrow, not about individual values.

The lecture mentions the common rule of thumb that $n$ should be larger than about 30 for the CLT "to kick in". Treat this as a rough guide. What matters is how far the distribution of a single observation is from the Gaussian. With $p = 0.3$ and $n = 30$, the exact probability $P(|Z_n| \le 1.96)$ is 0.930 instead of 0.95. For exponential observations, which are continuous but strongly skewed, $P(|Z_n| \le 1.96)$ is already 0.952 at $n = 30$ and the largest cdf gap is 0.024. For a coin with $p = 0.05$, thirty flips produce on average only 1.5 heads, and no bell curve can describe that. *Beyond the course:* the Berry–Esseen theorem bounds the largest cdf gap by a constant times $E|X - \mu|^3/(\sigma^3\sqrt n)$, which makes "how far from Gaussian" precise.

Explore this yourself in the interactive below.

<!-- visual:i2-2 -->

Choose a distribution for a single observation and a sample size. The interactive draws the exact distribution of $Z_n$ (binomial for Bernoulli, Gamma for exponential) against the standard Gaussian, and reports the largest cdf gap and the exact probability that $|Z_n| \le 1.96$. Try a Bernoulli with $p = 0.05$ and increase $n$ until the probability is within 0.01 of 0.95.

### Assumptions and limits of the CLT

- **Finite variance is needed.** Without it the standardization does not exist, and for some heavy-tailed distributions sums converge to non-Gaussian limits (*beyond the course*).
- **It is a limit statement.** For finite $n$ the CLT gives an approximation with no explicit error bound. Every interval built from it holds "if $n$ is large enough!", as the slides put it with an exclamation mark.
- **The variance is usually unknown.** The pivotal quantity contains $\sigma$. Removing it needs Slutsky's theorem (Section 2.9).
- **It is about averages.** An estimator such as $1/\bar T_n$ is not an average. Extending the CLT to smooth functions of averages is the job of the delta method (Section 2.10).

## 2.7 Hoeffding's inequality: a guarantee for every n

### What if $n$ is not so large?

The slide that introduces Hoeffding's inequality opens with exactly this question. The CLT is an approximation whose quality is unknown for a given $n$; Chebyshev's inequality is a guarantee, but a weak one. For *bounded* random variables there is a guarantee that decays as fast as a Gaussian tail.

> **Theorem 2.6 (Hoeffding's inequality, i.i.d. case)**
>
> Let $n$ be a positive integer and $X, X_1, \ldots, X_n$ i.i.d. random variables with $X \in [a, b]$ almost surely, where $a < b$ are given numbers, and let $\mu = E[X]$. Then for every $\varepsilon > 0$, $P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le 2\exp\big(-2n\varepsilon^2/(b - a)^2\big)$.

Compare the shapes. Chebyshev's bound $\sigma^2/(n\varepsilon^2)$ decays like $1/\varepsilon^2$. The Gaussian tail $2(1 - \Phi(\varepsilon\sqrt n/\sigma))$ decays roughly like $e^{-n\varepsilon^2/(2\sigma^2)}$. Hoeffding's bound has the Gaussian form, with $\sigma^2$ replaced by $(b - a)^2/4$, the largest variance a variable in $[a, b]$ can have. In the lecture Rigollet's picture is that the distribution of the average of bounded variables may be "really rugged", not smooth like a Gaussian, but its tails always stay below those of a Gaussian. And unlike the CLT, the bound holds for *every* $n$: "This is valid for any n. I don't need to actually go to infinity."

### Proof

The course states the inequality without proof. The proof is short and uses two ideas, so we give it in full. It is *beyond the slides* and can be skipped on a first reading.

**Step 1: Hoeffding's lemma.** If $Y \in [a, b]$ almost surely and $E[Y] = 0$, then for every real $s$, $E[e^{sY}] \le e^{s^2(b - a)^2/8}$.

Let $\psi(s) = \log E[e^{sY}]$. Then $\psi(0) = \log 1 = 0$ and, differentiating under the expectation, $\psi'(s) = E[Ye^{sY}]/E[e^{sY}]$, so $\psi'(0) = E[Y] = 0$. Differentiating once more,

$$
\psi''(s) = \frac{E[Y^2e^{sY}]}{E[e^{sY}]} - \Big(\frac{E[Ye^{sY}]}{E[e^{sY}]}\Big)^2 .
$$

This has a clean meaning. Define a new probability, under which an event $A$ has probability $E[\mathbf 1_A e^{sY}]/E[e^{sY}]$ (the old probabilities reweighted by $e^{sY}$; the weights are positive and average to 1). Then $\psi''(s)$ is exactly the variance of $Y$ under the new probability. Under any probability, a variable confined to $[a, b]$ has variance at most $(b - a)^2/4$: indeed, with $m = (a + b)/2$ the midpoint, the variance is the smallest mean squared distance to a constant, so it is at most $E[(Y - m)^2] \le ((b - a)/2)^2$, since $|Y - m| \le (b - a)/2$. Hence $\psi''(s) \le (b - a)^2/4$ for all $s$. Taylor's theorem with remainder gives, for some $\xi$ between 0 and $s$,

$$
\psi(s) = \psi(0) + s\,\psi'(0) + \frac{s^2}{2}\psi''(\xi) \le 0 + 0 + \frac{s^2}{2}\cdot\frac{(b - a)^2}{4} = \frac{s^2(b - a)^2}{8} .
$$

Exponentiate to get the lemma.

**Step 2: the exponential Markov trick (Chernoff's method).** For any $s > 0$, the function $y \mapsto e^{sy}$ is increasing, so $\{\bar X_n - \mu \ge \varepsilon\} = \{e^{s\sum(X_i - \mu)} \ge e^{sn\varepsilon}\}$. Markov's inequality and independence give

$$
P(\bar X_n - \mu \ge \varepsilon) \le e^{-sn\varepsilon}\,E\Big[\prod_{i=1}^n e^{s(X_i - \mu)}\Big] = e^{-sn\varepsilon}\prod_{i=1}^n E\big[e^{s(X_i - \mu)}\big] \le \exp\Big(-sn\varepsilon + \frac{ns^2(b - a)^2}{8}\Big),
$$

where the last step is Step 1 applied to $Y = X_i - \mu$, which has mean 0 and lies in an interval of the same length $b - a$. The bound holds for every $s > 0$, so choose the best one. The exponent is a quadratic in $s$, minimized where its derivative $-n\varepsilon + ns(b - a)^2/4$ vanishes, at $s = 4\varepsilon/(b - a)^2$. Substituting:

$$
-\frac{4n\varepsilon^2}{(b - a)^2} + \frac{n}{8}\cdot\frac{16\varepsilon^2}{(b - a)^4}(b - a)^2 = -\frac{4n\varepsilon^2}{(b - a)^2} + \frac{2n\varepsilon^2}{(b - a)^2} = -\frac{2n\varepsilon^2}{(b - a)^2} .
$$

So $P(\bar X_n - \mu \ge \varepsilon) \le e^{-2n\varepsilon^2/(b - a)^2}$. The same argument applied to $-X_i$ bounds the lower tail $P(\bar X_n - \mu \le -\varepsilon)$ by the same number, and adding the two gives the factor 2. ∎

### An interval that holds for every $n$

Set the bound equal to a chosen error level $\alpha$ and solve for $\varepsilon$, as the lecture does on the board for Bernoulli variables, where $a = 0$ and $b = 1$:

$$
2e^{-2n\varepsilon^2} = \alpha \iff -2n\varepsilon^2 = \log\frac{\alpha}{2} \iff \varepsilon = \sqrt{\frac{\log(2/\alpha)}{2n}} .
$$

(Here $\log$ is the natural logarithm.) The event $|\bar R_n - p| < \varepsilon$ is the event that $p$ lies strictly inside $\bar R_n \pm \varepsilon$, so its probability is at least $1 - \alpha$:

$$
P\Big(\bar R_n - \sqrt{\frac{\log(2/\alpha)}{2n}} < p < \bar R_n + \sqrt{\frac{\log(2/\alpha)}{2n}}\Big) \ge 1 - \alpha .
$$

The slides add the remark that matters: this "holds even for small sample sizes $n$". For a general bounded variable in $[a, b]$ the half-width is $(b - a)\sqrt{\log(2/\alpha)/(2n)}$.

Why is $b - a = 1$ for Bernoulli variables? A student asks this in the lecture, and the answer is worth remembering: any interval containing all the values would do, but we want the smallest, and a Bernoulli variable takes the values 0 and 1, so $[0, 1]$ is the sharpest choice. Rigollet adds that this is "the worst possible case for the Hoeffding inequality", since a variable spread over the two end points of its range has the largest possible variance.

> **Worked example 2.4: the kissing interval by Hoeffding**
>
> With $n = 124$ and $\alpha = 0.05$: $\log(2/0.05) = \log 40 \approx 3.689$, so the half-width is $\sqrt{3.689/248} \approx 0.1220$. The Hoeffding interval is $0.6452 \pm 0.1220 = [0.523, 0.767]$.
>
> The worst-case CLT interval of Section 2.6 had half-width $1.96/(2\sqrt{124}) \approx 0.0880$. To compare the two recipes directly, write Hoeffding's half-width as $c/(2\sqrt n)$; then $c = \sqrt{2\log(2/\alpha)} = \sqrt{2 \times 3.689} \approx 2.716$ plays the role of $q_{\alpha/2} = 1.96$. The Hoeffding interval is about 39% wider.
>
> Both intervals lie above 0.5, so both support a right-turning preference, but only the Hoeffding statement is a *guarantee* at this sample size; the CLT statement is an approximation that we believe because $n = 124$ is reasonably large.

The lecture asks the class to guess, before computing, whether Hoeffding's margin is smaller or larger than the CLT's, and the answer is "larger", "because we just made a very conservative statement". Assumptions buy precision. Rigollet's warning about the other side of this trade is blunt: there is "junk science" because people "make too much assumptions for their own good". A sharper interval is only as trustworthy as the assumptions behind it.

### Three bounds against the truth

How do the tools compare? For the kissing model with $p = 0.5$ and $n = 124$, here is $P(|\bar R_{124} - 0.5| \ge \varepsilon)$ for several $\varepsilon$, computed four ways. "Exact" sums binomial probabilities over all $k$ with $|k/124 - 0.5| \ge \varepsilon$.

| $\varepsilon$ | Chebyshev $\frac{1}{4n\varepsilon^2}$ | Hoeffding $2e^{-2n\varepsilon^2}$ | CLT $2(1 - \Phi(2\varepsilon\sqrt n))$ | Exact |
|---|---|---|---|---|
| 0.05 | 0.806 | 1.076 | 0.2655 | 0.2429 |
| 0.10 | 0.202 | 0.1675 | 0.0259 | 0.0244 |
| 0.15 | 0.0896 | 0.00755 | 0.000836 | 0.000820 |
| 0.20 | 0.0504 | 0.0000984 | 0.0000084 | 0.0000083 |

Several lessons are visible. The CLT approximation is excellent in every row. Both bounds are true (never below the exact value), but both are conservative. For small $\varepsilon$, Hoeffding can even exceed 1 and say nothing, and it is then worse than Chebyshev. For larger $\varepsilon$, Hoeffding's exponential decay wins by orders of magnitude: at $\varepsilon = 0.2$ it is 500 times smaller than Chebyshev's bound. The figure shows the same comparison as continuous curves on a logarithmic scale.

<!-- visual:f2-3 -->

Read the vertical axis as "probability of a miss of at least $\varepsilon$", on a log scale, so that each gridline is a factor of 10; the horizontal axis is linear in $\varepsilon$. On these axes the Chebyshev curve flattens out, because it decays only like $1/\varepsilon^2$, while the other three curves bend downward more and more steeply: a function $e^{-c\varepsilon^2}$ is a downward parabola on a log scale. The exact curve is a staircase because the binomial takes discrete values; the CLT curve threads through it.

### How many observations do I need?

Turned around, the three tools answer the planning question "how large must $n$ be so that $P(|\bar R_n - p| \ge \varepsilon) \le \alpha$, whatever $p$ is?". Take $\varepsilon = 0.05$ and $\alpha = 0.05$, and use the worst case $p(1-p) \le 1/4$ wherever $p$ appears.

- Chebyshev: $1/(4n\varepsilon^2) \le \alpha$ requires $n \ge 1/(4\alpha\varepsilon^2) = 1/(4 \times 0.05 \times 0.0025) = 2000$.
- Hoeffding: $2e^{-2n\varepsilon^2} \le \alpha$ requires $n \ge \log(2/\alpha)/(2\varepsilon^2) = 3.689/0.005 \approx 737.8$, so $n = 738$.
- CLT: $q_{\alpha/2}/(2\sqrt n) \le \varepsilon$ requires $n \ge (q_{\alpha/2}/(2\varepsilon))^2 = (1.96/0.1)^2 \approx 384.1$, so $n = 385$.

This is why opinion polls with a "margin of error of 5 points" typically interview a few hundred people (CLT), and why a researcher who needs a guarantee rather than an approximation must pay roughly twice as many observations (Hoeffding). Chebyshev's 2000 is the price of knowing nothing about the distribution except its variance.

### Assumptions and limits

- **Boundedness is essential.** For exponential waiting times there is no finite $b$, and Hoeffding does not apply.
- **The bound ignores the variance.** It uses only the range. When $p$ is close to 0 or 1, the true variance $p(1-p)$ is much smaller than the worst case $1/4$, and Hoeffding's interval is much wider than necessary.
- **Independence is used** in Step 2, where the expectation of the product splits into a product of expectations.
## 2.8 Limits and operations, and the continuous mapping theorem

### Why we need rules for combining limits

For sequences of numbers you never think twice: if $x_n \to x$ and $y_n \to y$ then $x_n + y_n \to x + y$, $x_ny_n \to xy$, and $x_n/y_n \to x/y$ when $y \ne 0$. Every estimator in this course is built by such operations from averages. The pivotal quantity of Section 2.6, for example, is a difference of averages multiplied by a function of an estimate. So we need to know which modes of convergence respect which operations. In the lecture Rigollet's summary is that for almost sure convergence "everything is true", for convergence in probability you can at least add and multiply, and for convergence in distribution you cannot do anything without extra information.

### Continuous functions preserve convergence

> **Theorem 2.7 (continuous mapping theorem)**
>
> Let $f$ be a continuous function. If $T_n \to T$ almost surely, in probability, or in distribution, then $f(T_n) \to f(T)$ in the same sense. The same holds for random vectors and continuous $f : \mathbb R^d \to \mathbb R^k$.

The theorem says you may "do what you feel like you want to do", in the lecture's phrase, as long as the function is continuous. Note what is *not* in the list: $L^p$ convergence is not preserved.

**Proof for almost sure convergence.** On every outcome $\omega$ with $T_n(\omega) \to T(\omega)$, continuity of $f$ gives $f(T_n(\omega)) \to f(T(\omega))$; this is the definition of continuity for sequences of numbers. Those outcomes have probability 1. ∎

**Proof for convergence in distribution.** Use form (ii) of Theorem 2.3. Let $h$ be any bounded continuous function. The composition $h \circ f$, which maps $t$ to $h(f(t))$, is also bounded and continuous. Because $T_n \xrightarrow{(d)} T$, form (ii) gives $E[h(f(T_n))] \to E[h(f(T))]$. Since $h$ was arbitrary, form (ii) again says $f(T_n) \xrightarrow{(d)} f(T)$. ∎

This two-line proof is a good illustration of why the characterization (ii) is so useful: with the cdf definition the same statement would be awkward, because $P(f(T_n) \le x)$ is not obviously related to the cdf of $T_n$.

**Proof for convergence in probability, when the limit is a constant.** Let $T = c$ and fix $\varepsilon > 0$. Continuity of $f$ at $c$ gives a $\delta > 0$ such that $|t - c| < \delta$ implies $|f(t) - f(c)| < \varepsilon$. Read in reverse: if $|f(T_n) - f(c)| \ge \varepsilon$ then $|T_n - c| \ge \delta$. So $P(|f(T_n) - f(c)| \ge \varepsilon) \le P(|T_n - c| \ge \delta) \to 0$. ∎ The general case with a random limit $T$ needs one more step (the limit is bounded with high probability, and a continuous function is uniformly continuous on a bounded closed interval); we omit it, as the course does. In this course the limit in probability is almost always a constant, namely the parameter.

Both hypotheses matter.

- **Continuity.** Let $f(x) = \mathbf 1\{x > 0\}$, which jumps at 0, and $T_n = 1/n \to 0$. Then $f(T_n) = 1$ for every $n$, while $f(0) = 0$. The convergence is lost exactly at the discontinuity. (*Beyond the course:* it is enough that $f$ be continuous on a set that contains $T$ with probability 1.)
- **$L^p$ is not preserved.** Let $U$ be uniform on $(0, 1)$ and $T_n = \sqrt n\,\mathbf 1\{U \le 1/n\}$. Then $E|T_n| = \sqrt n/n = 1/\sqrt n \to 0$, so $T_n \to 0$ in $L^1$, but $f(T_n) = T_n^2 = n\,\mathbf 1\{U \le 1/n\}$ has $E|T_n^2| = 1$ for every $n$. Squaring a rare value $\sqrt n$ turns it into a rare value $n$, and the mean no longer vanishes.

### Sums, products and ratios

> **Theorem 2.8 (limits and operations)**
>
> Suppose $U_n \to U$ and $V_n \to V$, both almost surely or both in probability. Then, in the same sense, $U_n + V_n \to U + V$ and $U_nV_n \to UV$, and if $V \ne 0$ almost surely, $U_n/V_n \to U/V$.

The cleanest route, which the lecture indicates for the ratio, is the continuous mapping theorem for vectors. If $U_n \to U$ and $V_n \to V$ almost surely or in probability, then the pair $(U_n, V_n)$ converges to $(U, V)$ in the same sense; for probability this is because $|(U_n, V_n) - (U, V)| \ge \varepsilon$ forces $|U_n - U| \ge \varepsilon/2$ or $|V_n - V| \ge \varepsilon/2$, whose probabilities both vanish. Then apply the continuous functions $(x, y) \mapsto x + y$, $(x, y) \mapsto xy$ and, away from $y = 0$, $(x, y) \mapsto x/y$. It is also instructive to see the sum directly:

$$
\big\{|U_n + V_n - U - V| \ge \varepsilon\big\} \subseteq \big\{|U_n - U| \ge \tfrac{\varepsilon}{2}\big\} \cup \big\{|V_n - V| \ge \tfrac{\varepsilon}{2}\big\} ,
$$

because by the triangle inequality $|U_n + V_n - U - V| \le |U_n - U| + |V_n - V|$, and if both terms on the right were below $\varepsilon/2$ the sum would be below $\varepsilon$. The probability of a union is at most the sum of the probabilities, and both go to 0. (For products and ratios the route through the vector continuous mapping theorem needs that theorem for a random limit $(U, V)$ in probability, which this chapter does not prove; in this course the limits are almost always constants, where the constant-limit proof of Theorem 2.7 applies directly. For a ratio, $U_n/V_n$ is only defined where $V_n \ne 0$; since $V_n \to V \ne 0$, this holds with probability tending to 1, and what happens elsewhere does not affect the limit.)

### The rule that fails: convergence in distribution

> **Warning: limits in distribution cannot be added**
>
> If $X_n \xrightarrow{(d)} X$ and $Y_n \xrightarrow{(d)} Y$, it does **not** follow that $X_n + Y_n \xrightarrow{(d)} X + Y$, unless the pair $(X_n, Y_n)$ converges in distribution to the pair $(X, Y)$.

The lecture's example: let $Z \sim \mathcal N(0, 1)$, $X_n = Z$ and $Y_n = -Z$. Both sequences converge in distribution to $\mathcal N(0, 1)$. But $X_n + Y_n = 0$ for every $n$, while the sum of two *independent* standard Gaussians would be $\mathcal N(0, 2)$. The trouble is that "$X$" and "$Y$" in a limit in distribution are only distributions; the marginal limits say nothing about how $X_n$ and $Y_n$ are related. To add, you need the joint behaviour. Problem Set 1 asks for exactly this kind of counterexample (Exercise 5).

> **Worked example 2.5: the exponential rate, consistently**
>
> Chapter 1 estimated the rate of exponential waiting times by $\hat\lambda = 1/\bar T_n$, and from eight gaps with $\bar T_8 = 1.8$ minutes it found $\hat\lambda \approx 0.556$ per minute. Is $\hat\lambda$ consistent?
>
> Step 1, the LLN. The $T_i$ are i.i.d. $\mathrm{Exp}(\lambda)$ with $E[T_i] = 1/\lambda$, so $\bar T_n \to 1/\lambda$ almost surely and in probability.
>
> Step 2, the continuous mapping theorem. The function $f(x) = 1/x$ is continuous on $(0, \infty)$, and the limit $1/\lambda$ is positive. (Strictly, $f$ is defined only for $x \ne 0$; since $T_i > 0$, $\bar T_n > 0$ always, and $f$ is continuous at the limit, which is all the proof for constant limits uses.) Hence $\hat\lambda = f(\bar T_n) \to f(1/\lambda) = \lambda$, almost surely and in probability.
>
> In the lecture this is exactly the answer given by the audience when Rigollet asks what justifies the word "hence": "continuous mapping theorem". The same two steps show that $\hat\lambda^2 \to \lambda^2$ and $e^{-3\hat\lambda} \to e^{-3\lambda}$, so the fitted probability that a gap exceeds 3 minutes, $e^{-3\hat\lambda} \approx 0.189$ in Chapter 1's data, is also a consistent estimate.
>
> The theorem also transforms limits in distribution. By the CLT, $Z_n = \sqrt n(\bar T_n - 1/\lambda)/(1/\lambda) \xrightarrow{(d)} \mathcal N(0, 1)$, and the function $x \mapsto x^2$ is continuous, so $Z_n^2 \xrightarrow{(d)} Z^2$, the square of a standard Gaussian (the chi-squared distribution with one degree of freedom, which reappears in Chapters 9 and 10). For instance $P(Z_n^2 \le 1.96^2) \to P(|Z| \le 1.96) = 0.95$.

What the continuous mapping theorem does *not* give is a central limit theorem for $\hat\lambda$: it transports the limit of $Z_n$, a standardized $\bar T_n$, not a standardized $\hat\lambda$. That is the job of the delta method. But first we need a way to combine a limit in distribution with a limit in probability.

## 2.9 Slutsky's theorem

### The problem: an unknown in the denominator

The pivotal quantity for Bernoulli data is $\sqrt n(\bar R_n - p)/\sqrt{p(1-p)}$. The natural move is to replace the unknown $\sqrt{p(1-p)}$ by its estimate $\sqrt{\bar R_n(1 - \bar R_n)}$. The new quantity is a product: the old pivot, which converges in distribution, times the correction factor $\sqrt{p(1-p)}/\sqrt{\bar R_n(1-\bar R_n)}$, which converges in probability to 1. Theorem 2.8 cannot be used, because one factor converges only in distribution; and the warning above says that in general such combinations are forbidden. Slutsky's theorem identifies the exception that saves us: when the second limit is a *constant*.

> **Theorem 2.9 (Slutsky's theorem)**
>
> Let $(X_n)$ and $(Y_n)$ be sequences of random variables with $X_n \xrightarrow{(d)} X$ and $Y_n \xrightarrow{P} c$, where $X$ is a random variable and $c$ is a given real number. Then $(X_n, Y_n) \xrightarrow{(d)} (X, c)$. In particular $X_n + Y_n \xrightarrow{(d)} X + c$, $X_nY_n \xrightarrow{(d)} cX$, and, if $c \ne 0$, $X_n/Y_n \xrightarrow{(d)} X/c$.

The pair statement is the strong form, and the special cases follow from it by the continuous mapping theorem with $(x, y) \mapsto x + y$, $xy$, $x/y$. Why does a constant limit make the difference? A constant is the same on every outcome, so there is no question of how $Y$ is "coupled" with $X$: the joint limit is determined by the distribution of $X$ alone. A random limit would leave the joint behaviour undetermined, exactly as in the $Z$ and $-Z$ example.

### Proof of the sum and product forms

We prove the two forms used in this course directly, with the sandwich technique of Theorem 2.2(3). One fact about cdfs is needed: a cdf is non-decreasing, so it has at most countably many jumps, and every interval contains continuity points.

**Sum.** Let $x$ be a point where the cdf of $X + c$ is continuous; equivalently, $x - c$ is a continuity point of $F_X$. Choose $\varepsilon > 0$ such that $x - c \pm \varepsilon$ are also continuity points of $F_X$. If $X_n + Y_n \le x$, then either $X_n \le x - c + \varepsilon$, or $Y_n < c - \varepsilon$, in which case $|Y_n - c| \ge \varepsilon$. Hence

$$
P(X_n + Y_n \le x) \le P(X_n \le x - c + \varepsilon) + P(|Y_n - c| \ge \varepsilon) .
$$

Similarly, if $X_n \le x - c - \varepsilon$ then either $X_n + Y_n \le x$ or $Y_n > c + \varepsilon$, so

$$
P(X_n \le x - c - \varepsilon) \le P(X_n + Y_n \le x) + P(|Y_n - c| \ge \varepsilon) .
$$

As $n \to \infty$, $P(|Y_n - c| \ge \varepsilon) \to 0$ and $P(X_n \le x - c \pm \varepsilon) \to F_X(x - c \pm \varepsilon)$, so all the limiting values of $P(X_n + Y_n \le x)$ lie between $F_X(x - c - \varepsilon)$ and $F_X(x - c + \varepsilon)$. Letting $\varepsilon \to 0$ through continuity points, both ends tend to $F_X(x - c) = P(X + c \le x)$. ∎

**Product.** Write $X_nY_n = cX_n + (Y_n - c)X_n$. The first term converges in distribution to $cX$ by the continuous mapping theorem. We show that the second term converges in probability to 0; then the sum form (with constant 0) finishes the proof. Fix $\varepsilon > 0$ and $\eta > 0$. Choose $M > 0$ such that $\pm M$ are continuity points of $F_X$ and $P(|X| \ge M) < \eta$ (possible because $P(|X| \ge M) \to 0$ as $M \to \infty$). If $|Y_n - c|\,|X_n| \ge \varepsilon$, then either $|X_n| > M$ or $|Y_n - c| \ge \varepsilon/M$. Therefore

$$
P\big(|(Y_n - c)X_n| \ge \varepsilon\big) \le P(|X_n| > M) + P(|Y_n - c| \ge \varepsilon/M) .
$$

The last term goes to 0. The first converges to $P(|X| > M) < \eta$, by convergence in distribution at the continuity points $\pm M$. So the limiting values of the left side are at most $\eta$, for every $\eta > 0$: the left side tends to 0. ∎

The product proof shows the role of the constant again: we needed $Y_n - c$ to be small with high probability, *uniformly* across outcomes, while $X_n$ stayed bounded with high probability.

### Plug-in, justified

> **Worked example 2.6: the plug-in interval for the kissing study**
>
> Write $\hat p = \bar R_n$ and assume $0 < p < 1$. Decompose the plug-in pivot as $\frac{\sqrt n(\hat p - p)}{\sqrt{\hat p(1 - \hat p)}} = \frac{\sqrt n(\hat p - p)}{\sqrt{p(1 - p)}} \cdot \sqrt{\frac{p(1 - p)}{\hat p(1 - \hat p)}}$.
>
> The first factor converges in distribution to $\mathcal N(0, 1)$ by the CLT. For the second, $\hat p \to p$ in probability by the LLN, and $g(x) = \sqrt{p(1-p)/(x(1-x))}$ is continuous at $x = p$ because $p(1 - p) > 0$; so by the continuous mapping theorem the second factor converges in probability to $g(p) = 1$, a constant. (The factor is undefined when $\hat p \in \{0, 1\}$; because $\hat p \to p \in (0,1)$ in probability, this happens with probability tending to 0 and does not affect the limit, as in the proof of the delta method.) Slutsky's theorem (product form, $c = 1$) gives convergence in distribution to $1 \cdot \mathcal N(0, 1)$.
>
> Hence $P(|\hat p - p| \le q_{\alpha/2}\sqrt{\hat p(1-\hat p)/n}) \to 1 - \alpha$, and the interval is $\hat p \pm q_{\alpha/2}\sqrt{\hat p(1 - \hat p)/n}$. With $\hat p = 80/124$: $\hat p(1 - \hat p) = (80 \times 44)/124^2 \approx 0.2289$, so the half-width is $1.96\sqrt{0.2289/124} \approx 0.0842$ and the interval is $[0.561, 0.729]$.
>
> This is slightly narrower than the worst-case interval $[0.557, 0.733]$, because $0.2289 < 0.25$. The slides make precisely this remark: the kissing example used a "problem dependent trick", $p(1-p) \le 1/4$, and Slutsky's theorem gives the plug-in interval instead.

Rigollet's rule of thumb from the lecture deserves to be memorized in its statistical form: every time you replace $p$ by $\hat p$, as long as their ratio goes to 1, which the law of large numbers guarantees, "you're actually going to be fine". He also warns against using the name loosely; some students write "by Slutsky" under any arithmetic, and his request is to "write Slutsky when you're actually using Slutsky". A useful test: Slutsky is being used if and only if a limit in distribution is being combined with a limit in probability to a constant.

## 2.10 The delta method

### A central limit theorem for a function of an average

Return to the exponential waiting times. The CLT applies to the average $\bar T_n$. The variance of a single $T_i$ is $1/\lambda^2$: from $E[T^2] = \int_0^\infty t^2\lambda e^{-\lambda t}\,dt = 2/\lambda^2$ (integrate by parts twice) we get $\mathrm{Var}(T) = 2/\lambda^2 - 1/\lambda^2 = 1/\lambda^2$. So, as on the slides,

$$
\sqrt n\Big(\bar T_n - \frac1\lambda\Big) \xrightarrow{(d)} \mathcal N\Big(0, \frac{1}{\lambda^2}\Big) .
$$

But our estimator is $\hat\lambda = 1/\bar T_n$, and "central limit theorems are about averages, and 1 over an average is not an average", as Rigollet puts it. How does the CLT transfer to $\hat\lambda$?

The idea is linearization. Near the point $\theta = 1/\lambda$, a smooth function $g$ looks like its tangent line: $g(z) \approx g(\theta) + g'(\theta)(z - \theta)$. Since $\bar T_n$ is within about $1/\sqrt n$ of $\theta$, the error of this approximation is of order $1/n$, negligible compared with the fluctuations of order $1/\sqrt n$. So $g(\bar T_n) - g(\theta)$ should behave like $g'(\theta)(\bar T_n - \theta)$, a constant multiple of something we understand.

<!-- visual:f2-4 -->

The figure makes this visible for $g(x) = 1/x$ with $\lambda = 0.25$ (so $\theta = 4$ minutes) and $n = 64$. The horizontal bell is the approximate distribution of $\bar T_n$, centred at 4 with standard deviation $4/\sqrt{64} = 0.5$. Each value is mapped up to the curve and across to the vertical axis. Notice that within the bell, the curve is nearly straight, so the image is nearly a bell too, centred at $g(4) = 0.25$ with standard deviation $|g'(4)| \times 0.5 = \tfrac{1}{16} \times 0.5 = 0.03125$. Notice also the slight asymmetry: $1/3.5 - 0.25 \approx 0.036$ but $0.25 - 1/4.5 \approx 0.028$. Curvature is a second-order effect that disappears as $n$ grows.

> **Theorem 2.10 (the delta method)**
>
> Let $(Z_n)$ be a sequence of random variables with $\sqrt n(Z_n - \theta) \xrightarrow{(d)} \mathcal N(0, \sigma^2)$ for some $\theta \in \mathbb R$ and $\sigma^2 > 0$ (the sequence is **asymptotically normal** around $\theta$). Let $g : \mathbb R \to \mathbb R$ be continuously differentiable at $\theta$. Then $g(Z_n)$ is also asymptotically normal: $\sqrt n\big(g(Z_n) - g(\theta)\big) \xrightarrow{(d)} \mathcal N\big(0, g'(\theta)^2\sigma^2\big)$.

"Continuously differentiable at $\theta$" means that $g$ is differentiable on an interval around $\theta$ and that $g'$ is continuous at $\theta$.

### Proof

The lecture proves the theorem on the board with a first-order Taylor expansion, and every theorem of this chapter appears in the argument.

**Step 1: $Z_n \to \theta$ in probability.** Write $Z_n - \theta = \frac{1}{\sqrt n}\cdot\sqrt n(Z_n - \theta)$. The second factor converges in distribution to $\mathcal N(0, \sigma^2)$, and $1/\sqrt n \to 0$ is a (deterministic, hence in-probability) sequence with constant limit 0. By Slutsky's product form, $Z_n - \theta \xrightarrow{(d)} 0 \cdot \mathcal N(0, \sigma^2) = 0$. A limit in distribution that is a constant is also a limit in probability (Theorem 2.2(4)). In the lecture's application $Z_n$ is an average and this step is simply the law of large numbers.

**Step 2: Taylor expansion with the mean value theorem.** On the event that $Z_n$ lies in the interval around $\theta$ where $g$ is differentiable (an event whose probability tends to 1 by Step 1), the mean value theorem gives a point $\bar\theta_n$ between $Z_n$ and $\theta$ with

$$
g(Z_n) - g(\theta) = g'(\bar\theta_n)\,(Z_n - \theta) .
$$

Multiply by $\sqrt n$:

$$
\sqrt n\big(g(Z_n) - g(\theta)\big) = g'(\bar\theta_n)\cdot\sqrt n(Z_n - \theta) .
$$

**Step 3: the derivative factor converges to a constant.** Since $\bar\theta_n$ lies between $Z_n$ and $\theta$, $|\bar\theta_n - \theta| \le |Z_n - \theta|$, so $\bar\theta_n \to \theta$ in probability; Rigollet calls this "the sandwich theorem". Because $g'$ is continuous at $\theta$, the continuous mapping theorem (constant-limit case) gives $g'(\bar\theta_n) \to g'(\theta)$ in probability.

**Step 4: Slutsky.** The second factor in Step 2 converges in distribution to $\mathcal N(0, \sigma^2)$; the first converges in probability to the constant $g'(\theta)$. This is exactly the situation the lecture flags: "I don't have a slide that tells me I'm allowed to take the product" of the two kinds of limit. Slutsky's theorem is that slide. The product converges in distribution to $g'(\theta)\,W$ with $W \sim \mathcal N(0, \sigma^2)$, and a constant times a centred Gaussian is a centred Gaussian with variance multiplied by the square of the constant: $g'(\theta)W \sim \mathcal N(0, g'(\theta)^2\sigma^2)$. (On the event, of probability tending to 0, where the expansion was not available, set $g'(\bar\theta_n) := g'(\theta)$ and let the identity of Step 2 be off by an amount that is nonzero only there. The difference is a random variable equal to 0 outside an event whose probability tends to 0, so it converges to 0 in probability, and Slutsky's sum form shows it does not change the limit.) ∎

A numerical sanity check of the variance formula with a linear function: if $g(x) = 3x + 1$, then $g'(\theta) = 3$, and indeed $\sqrt n(g(Z_n) - g(\theta)) = 3\sqrt n(Z_n - \theta)$ exactly, whose limit has variance $9\sigma^2 = g'(\theta)^2\sigma^2$. For linear $g$ the delta method is exact; it is the curvature of non-linear $g$ that makes it an approximation.

### The exponential rate

Apply the theorem with $Z_n = \bar T_n$, $\theta = 1/\lambda$, $\sigma^2 = 1/\lambda^2$ and $g(x) = 1/x$, which is continuously differentiable on $(0, \infty)$ with $g'(x) = -1/x^2$. At $\theta$:

$$
g'(\theta) = -\frac{1}{(1/\lambda)^2} = -\lambda^2, \qquad g'(\theta)^2\sigma^2 = \lambda^4 \cdot \frac{1}{\lambda^2} = \lambda^2 .
$$

The negative sign of $g'$ (the function is decreasing) disappears in the square, "which is nice", as the lecture remarks, since a negative variance would be annoying. Therefore

$$
\sqrt n\big(\hat\lambda - \lambda\big) \xrightarrow{(d)} \mathcal N(0, \lambda^2), \qquad\text{equivalently}\qquad \sqrt n\,\frac{\hat\lambda - \lambda}{\lambda} \xrightarrow{(d)} \mathcal N(0, 1) .
$$

### From the delta method to an interval: three routes

The limit gives, with probability about $1 - \alpha$ for large $n$, $|\hat\lambda - \lambda| \le q_{\alpha/2}\lambda/\sqrt n$. Can $\hat\lambda \pm q_{\alpha/2}\lambda/\sqrt n$ be used as an interval? The slides answer: "No! It depends on $\lambda$". Write $r = q_{\alpha/2}/\sqrt n$ for brevity and assume $r < 1$.

**Route 1: solve for $\lambda$.** The inequality $|\hat\lambda - \lambda| \le r\lambda$ means $\lambda(1 - r) \le \hat\lambda \le \lambda(1 + r)$. Dividing the left inequality by $1 - r > 0$ and the right one by $1 + r$:

$$
\frac{\hat\lambda}{1 + r} \le \lambda \le \frac{\hat\lambda}{1 - r} .
$$

**Route 2: Slutsky.** By the LLN and the continuous mapping theorem, $\hat\lambda \to \lambda$ in probability, so $\lambda/\hat\lambda \to 1$. Then $\sqrt n(\hat\lambda - \lambda)/\hat\lambda = [\sqrt n(\hat\lambda - \lambda)/\lambda]\cdot[\lambda/\hat\lambda] \xrightarrow{(d)} \mathcal N(0, 1)$ by Slutsky, which gives the interval $\hat\lambda(1 - r) \le \lambda \le \hat\lambda(1 + r)$.

**Route 3: the CLT for $\bar T_n$ directly.** In the lecture, before the delta method appears, Rigollet derives an interval from the CLT for $\bar T_n$ alone: multiplying $|\sqrt n(\bar T_n - 1/\lambda)| \le q_{\alpha/2}/\lambda$ by $\lambda$ gives $|\lambda\bar T_n - 1| \le r$, that is $(1 - r)/\bar T_n \le \lambda \le (1 + r)/\bar T_n$. Since $1/\bar T_n = \hat\lambda$, this is *exactly* the Slutsky interval of Route 2, a coincidence the lecture points out ("your solution is actually giving us exactly this guy").

> **Worked example 2.7: a rate from 64 waiting times**
>
> A help desk logs $n = 64$ gaps between calls, with average $\bar T_{64} = 4$ minutes. Then $\hat\lambda = 1/4 = 0.25$ calls per minute. For $\alpha = 0.05$: $r = 1.96/\sqrt{64} = 1.96/8 = 0.245$.
>
> Routes 2 and 3 (Slutsky, or the CLT for $\bar T_n$): $0.25 \times (1 \mp 0.245)$, the interval $[0.189, 0.311]$.
>
> Route 1 (solve for $\lambda$): $[0.25/1.245,\ 0.25/0.755] = [0.201, 0.331]$.
>
> The two intervals have nearly the same width (0.1225 and 0.1303), but Route 1 is shifted to the right and is not symmetric about $\hat\lambda$: it extends 0.049 below 0.25 and 0.081 above. The asymmetry is the curvature of $1/x$ seen in Figure f2-4. Both intervals are asymptotically valid; they differ at second order, since $1/(1 + r) = 1 - r + r^2 - \cdots$ and $1/(1 - r) = 1 + r + r^2 + \cdots$ agree with $1 \mp r$ up to the term $r^2 \approx 0.06$. Which one is closer to 95% at $n = 64$ is a question for simulation, not for asymptotic theory.

*Evidence note.* The exponential model, the slides' delta method example and the three routes follow the course; the help-desk numbers are the author's.

### Assumptions and limits

- **The derivative must not vanish.** If $g'(\theta) = 0$ the theorem gives the degenerate limit $\mathcal N(0, 0)$, a point mass at 0. That is true but uninformative: the fluctuations of $g(Z_n)$ are then of smaller order than $1/\sqrt n$, and a second-order expansion is needed (Exercise 15).
- **Smoothness at $\theta$ is needed.** For $g(x) = |x|$ at $\theta = 0$, $\sqrt n|Z_n|$ converges to $|W|$, which is not Gaussian.
- **Everything is asymptotic.** The delta method is a first-order approximation on top of the CLT, itself an approximation. For small $n$ and strongly curved $g$, both errors compound.
- **The univariate case suffices for now.** The lecture later uses a multivariate delta method, but also says that homework and exams stick to univariate questions.

## 2.11 Putting the tools together

The kissing study can now be revisited with every tool of the chapter. Each recipe gives an interval of the form $\hat p \pm h$ with $\hat p = 80/124 \approx 0.645$ and $n = 124$, $\alpha = 0.05$.

| Method | Half-width $h$ | Interval | What justifies it |
|---|---|---|---|
| Chebyshev, worst case | $\frac{1}{2\sqrt{n\alpha}} = 0.2008$ | $[0.444, 0.846]$ | Theorem 2.1, $p(1-p) \le \frac14$; valid for all $n$ |
| Hoeffding | $\sqrt{\frac{\log(2/\alpha)}{2n}} = 0.1220$ | $[0.523, 0.767]$ | Theorem 2.6; valid for all $n$ |
| CLT, worst case | $\frac{q_{\alpha/2}}{2\sqrt n} = 0.0880$ | $[0.557, 0.733]$ | CLT and $p(1-p) \le \frac14$; asymptotic |
| CLT, plug-in | $q_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}} = 0.0842$ | $[0.561, 0.729]$ | CLT, LLN, CMT, Slutsky; asymptotic |

Only the Chebyshev interval contains 0.5. The two guaranteed intervals pay for their guarantee with width; the two asymptotic ones are narrower but rest on "$n$ large enough".

How honest are the labels "at least 95%" and "about 95%"? For Bernoulli data the exact probability that each interval contains the true $p$ can be computed by summing binomial probabilities over the values of $K$ for which it does. Here are three cases.

| True $p$, $n$ | Chebyshev | Hoeffding | CLT worst case | CLT plug-in |
|---|---|---|---|---|
| $p = 0.5$, $n = 124$ | 1.0000 | 0.9948 | 0.9411 | 0.9411 |
| $p = 0.2$, $n = 30$ | 1.0000 | 0.9991 | 0.9893 | 0.9463 |
| $p = 0.1$, $n = 10$ | 1.0000 | 0.9999 | 0.9984 | 0.6497 |

(The Chebyshev entries are above 0.99999 but not exactly 1.) The guarantees hold in every row, with plenty to spare. The asymptotic intervals are close to 95% when $n$ is large and $p$ is not extreme, and a little below it at $n = 124$ because the binomial is discrete. The last row is a warning: with 10 observations and $p = 0.1$, about 35% of samples contain no successes at all ($0.9^{10} \approx 0.349$), and then $\hat p = 0$ and the plug-in interval collapses to the single point $\{0\}$, which does not contain $p$. The plug-in interval's coverage falls to 65%. Slutsky's theorem is a statement about the limit; it does not protect small samples from such failures. Chapter 4 studies confidence intervals systematically, including the precise meaning of "with probability $1 - \alpha$".
## 2.12 Exercises

1. **(Concept)** Let $X \sim \mathcal N(0, 1)$. (a) Define $X_n = (-1)^nX$. In which of the four senses does $X_n$ converge, and to what? (b) Define $W_n = (1 + \tfrac1n)X$. Show that $W_n \to X$ almost surely and in $L^2$.
2. **(Computation)** (Adapted from Problem Set 1.) For $n \ge 1$ let $X_n$ take the value $1/n$ with probability $1 - 1/n^2$ and the value $n$ with probability $1/n^2$. (a) Does $X_n$ converge in probability? (b) In $L^2$? (c) In $L^1$? (d) Evaluate $E[X_n^2]$ and $E|X_n|$ for $n = 10$.
3. **(Computation and proof)** (Adapted from Problem Set 1.) Let $X_1, X_2, \ldots$ be i.i.d. $\mathrm{Ber}(p)$ with $p \in [0, 1]$. (a) What is the distribution of $n\bar X_n$? (b) Prove that $\bar X_n \to p$ in $L^2$. (c) Compute $E[(\bar X_n - p)^2]$ for $p = 0.3$, $n = 50$. (d) Find the smallest $n$ for which $E[(\bar X_n - p)^2] \le 0.001$ for every $p$.
4. **(Proof)** (Adapted from Problem Set 1.) Let $X_n \sim \mathrm{Poisson}(1/n)$. (a) Prove that $X_n \xrightarrow{P} 0$. (b) Prove that $nX_n \xrightarrow{P} 0$. (c) Does $nX_n \to 0$ in $L^1$? (d) Evaluate $P(X_n \ge 1)$ for $n = 10$.
5. **(Concept)** (Adapted from Problem Set 1.) True or false? Give a proof or a counterexample. (a) If $X_n \xrightarrow{\text{a.s.}} X$ and $Y_n \xrightarrow{\text{a.s.}} Y$, then $X_n + Y_n \xrightarrow{\text{a.s.}} X + Y$. (b) The same with convergence in probability. (c) The same with convergence in distribution. (d) A coin is tossed 100 times and shows heads 43 times. "The unknown probability of heads lies in $[0.33, 0.53]$ with probability 95%."
6. **(Proof)** Prove that limits in probability are unique: if $T_n \xrightarrow{P} T$ and $T_n \xrightarrow{P} T'$, then $P(T = T') = 1$.
7. **(Computation)** A pollster wants $P(|\hat p - p| \ge 0.01) \le 0.05$ whatever the true proportion $p$. How many respondents are needed according to Chebyshev's inequality, Hoeffding's inequality and the CLT (each with the worst case $p(1-p) \le 1/4$ where needed)?
8. **(Computation)** Let $X_1, \ldots, X_{48}$ be i.i.d. uniform on $[0, 1]$. Estimate $P(|\bar X_{48} - \tfrac12| \ge 0.05)$ with the CLT, and compute the Chebyshev and Hoeffding bounds for the same probability. Comment.
9. **(Application)** An app shows the average of $n = 400$ ratings, each an integer from 1 to 5; the average is 3.9. (a) Give a 95% interval for the mean rating that is valid for every $n$, using Hoeffding's inequality. (b) The sample standard deviation of the ratings is 0.9. Give the asymptotic plug-in interval $\bar X_n \pm 1.96\,\hat\sigma/\sqrt n$. (c) Why are the two so different?
10. **(Proof)** Let $X_1, X_2, \ldots$ be i.i.d. with mean $\mu$ and finite variance $\sigma^2$ (so that $E[X^2] = \sigma^2 + \mu^2$ is finite). Using only the LLN, Theorem 2.8 and the continuous mapping theorem, prove that $\hat\sigma^2 = \frac1n\sum_{i=1}^n X_i^2 - \bar X_n^2$ converges to $\sigma^2$ in probability and that $\hat\sigma \to \sigma$.
11. **(Computation)** Let $T_1, \ldots, T_{100}$ be i.i.d. $\mathrm{Exp}(\lambda)$. (a) Use the CLT to approximate $P(0.9 \le \lambda\bar T_{100} \le 1.1)$. (b) The sum $\lambda\sum T_i$ has the Gamma distribution with shape 100 and scale 1; the exact value is 0.6835. How good was the approximation? (c) Use the continuous mapping theorem to find the limit of $P\big(100(\lambda\bar T_{100} - 1)^2 \le 3.841\big)$.
12. **(Proof)** (a) Show by an example that Slutsky's conclusion $X_n + Y_n \xrightarrow{(d)} X + Y$ can fail if $Y_n$ converges in probability to a non-constant random variable $Y$ and $X_n \xrightarrow{(d)} X$. (b) Explain why the hypothesis $Y_n \xrightarrow{P} c$ in Slutsky's theorem may be replaced by $Y_n \xrightarrow{(d)} c$.
13. **(Computation)** Calls to a switchboard per minute are i.i.d. $\mathrm{Poisson}(\lambda)$. The probability of a silent minute is $\theta = e^{-\lambda}$, estimated by $\hat\theta = e^{-\bar X_n}$. (a) Use the delta method to find the limit of $\sqrt n(\hat\theta - \theta)$. (b) With $n = 100$ minutes and $\bar X_{100} = 2.5$, give the plug-in 95% interval for $\theta$.
14. **(Application)** The **odds** of turning right are $p/(1 - p)$. (a) Find the asymptotic distribution of $\sqrt n(\hat o - o)$ for $\hat o = \hat p/(1 - \hat p)$. (b) Give a 95% plug-in interval for the odds in the kissing study ($n = 124$, 80 right). Does it exclude 1?
15. **(Proof)** Let $X_1, X_2, \ldots$ be i.i.d. with mean $0$ and variance $\sigma^2 > 0$, and $g(x) = x^2$. (a) What does the delta method say about $\sqrt n(g(\bar X_n) - g(0))$? (b) Prove that $n\bar X_n^2/\sigma^2 \xrightarrow{(d)} Z^2$ with $Z \sim \mathcal N(0, 1)$. (c) What does this say about the correct scaling when $g'(\theta) = 0$?
16. **(Computation)** For $n = 100$ exponential waiting times with $\bar T_{100} = 2.5$, compute the Slutsky interval and the "solve for $\lambda$" interval of Section 2.10 for $\alpha = 0.05$.
17. **(Proof)** A **variance-stabilizing transformation** for Bernoulli data. (a) Find a function $g$ with $g'(p)^2\,p(1-p) = 1$ on $(0, 1)$ and show that $g(p) = 2\arcsin\sqrt p$ works. (b) Deduce that $\sqrt n\big(g(\hat p) - g(p)\big) \xrightarrow{(d)} \mathcal N(0, 1)$, a pivot whose limit does not involve $p$ at all. (c) Build the 95% interval for $g(p)$ and transform it back into an interval for $p$, for the kissing data.

### Solutions

> **Solution 2.1**
>
> (a) Since $-X \sim \mathcal N(0, 1)$ by symmetry, every $X_n$ has the same distribution $\mathcal N(0, 1)$, so $P(X_n \le x) = \Phi(x)$ for all $n$ and $X_n \xrightarrow{(d)} \mathcal N(0, 1)$ (equivalently to $X$, or to $-X$). It does not converge in probability to any random variable $T$: if it did, the subsequences of even and odd indices would converge in probability to $T$ as well, so $X = T$ and $-X = T$ almost surely (Exercise 6), which forces $X = 0$ almost surely, false. Since convergence a.s. and in $L^p$ each imply convergence in probability, it converges in neither of those senses either.
>
> (b) For every outcome, $W_n(\omega) = (1 + 1/n)X(\omega) \to X(\omega)$, so the convergence is almost sure (even sure). And $E[(W_n - X)^2] = E[X^2]/n^2 = 1/n^2 \to 0$, so it is also in $L^2$.

> **Solution 2.2**
>
> (a) Yes, to 0. Fix $\varepsilon > 0$. For $n > 1/\varepsilon$, the value $1/n$ is below $\varepsilon$, so $|X_n| \ge \varepsilon$ only if $X_n = n$: $P(|X_n| \ge \varepsilon) \le 1/n^2 \to 0$.
>
> (b) No. $E[X_n^2] = \frac{1}{n^2}(1 - \frac{1}{n^2}) + n^2 \cdot \frac{1}{n^2} = 1 + \frac{1}{n^2} - \frac{1}{n^4} \to 1$, so $E[(X_n - 0)^2] \not\to 0$. Could $X_n$ converge in $L^2$ to something else? An $L^2$ limit is also a limit in probability (Theorem 2.2), which must be 0 by (a) and uniqueness, and we just saw that the $L^2$ distance to 0 does not vanish.
>
> (c) Yes: $E|X_n| = \frac1n(1 - \frac{1}{n^2}) + n \cdot \frac{1}{n^2} = \frac2n - \frac{1}{n^3} \to 0$. The rare value $n$ has probability $1/n^2$, small enough for the mean but not for the mean square.
>
> (d) For $n = 10$: $E[X_{10}^2] = 0.01 \times 0.99 + 1 = 1.0099$ and $E|X_{10}| = 0.1 \times 0.99 + 0.1 = 0.199$.

> **Solution 2.3**
>
> (a) $n\bar X_n = X_1 + \cdots + X_n$ counts the successes in $n$ independent trials with success probability $p$, so it is $\mathrm{Bin}(n, p)$.
>
> (b) $E[\bar X_n] = p$, so $E[(\bar X_n - p)^2] = \mathrm{Var}(\bar X_n) = \mathrm{Var}(n\bar X_n)/n^2 = np(1-p)/n^2 = p(1-p)/n \to 0$.
>
> (c) $0.3 \times 0.7/50 = 0.21/50 = 0.0042$.
>
> (d) The maximum of $p(1-p)$ is $1/4$, at $p = 1/2$. We need $1/(4n) \le 0.001$, that is $n \ge 250$. The smallest such $n$ is 250.

> **Solution 2.4**
>
> (a) $X_n$ takes values in $\{0, 1, 2, \ldots\}$. For $0 < \varepsilon \le 1$, $|X_n| \ge \varepsilon$ means $X_n \ge 1$, and $P(X_n \ge 1) = 1 - P(X_n = 0) = 1 - e^{-1/n} \to 1 - 1 = 0$. For $\varepsilon > 1$, $P(|X_n| \ge \varepsilon) \le P(X_n \ge 1)$ also tends to 0.
>
> (b) $nX_n$ takes values in $\{0, n, 2n, \ldots\}$, and it is non-zero exactly when $X_n \ge 1$. So for any $\varepsilon > 0$ and $n \ge \varepsilon$, $P(|nX_n| \ge \varepsilon) = P(X_n \ge 1) = 1 - e^{-1/n} \to 0$. (For smaller $n$ the probability is at most 1, which does not matter for a limit.) Multiplying by $n$ makes the non-zero values huge but does not make them more probable.
>
> (c) No. $E[nX_n] = n \cdot \frac1n = 1$ for all $n$. This is the same phenomenon as Worked example 2.2: convergence in probability without convergence of the mean.
>
> (d) $1 - e^{-0.1} \approx 0.0952$.

> **Solution 2.5**
>
> (a) True. Let $A$ be the set of outcomes where $X_n \to X$ and $B$ the set where $Y_n \to Y$. Both have probability 1, so $P(A \cap B) = 1 - P(A^c \cup B^c) \ge 1 - P(A^c) - P(B^c) = 1$. On $A \cap B$, the sum of two convergent sequences of numbers converges to the sum of the limits.
>
> (b) True. This is Theorem 2.8; the proof is the $\varepsilon/2$ inclusion of Section 2.8.
>
> (c) False. $Z \sim \mathcal N(0, 1)$, $X_n = Z$, $Y_n = -Z$. Both converge in distribution to $\mathcal N(0, 1)$, and we may take $X$ and $Y$ to be independent $\mathcal N(0, 1)$ variables (the statement allows any random variables with those distributions); then $X + Y \sim \mathcal N(0, 2)$, but $X_n + Y_n = 0$.
>
> (d) False as stated. The number $0.43 \pm 1.96\sqrt{0.43 \times 0.57/100} = 0.43 \pm 0.097$ gives the interval $[0.333, 0.527]$, essentially $[0.33, 0.53]$. But $p$ is a fixed unknown number, not a random variable; after the data are in, either $p$ lies in $[0.33, 0.53]$ or it does not, and no probability is left. The correct statement is about the *procedure*: before the tosses, the random interval $\hat p \pm 1.96\sqrt{\hat p(1-\hat p)/n}$ contains $p$ with probability approximately 95% (asymptotically, by Slutsky). Chapter 4 makes this precise.

> **Solution 2.6**
>
> For any $\varepsilon > 0$, by the triangle inequality $|T - T'| \le |T - T_n| + |T_n - T'|$, so $\{|T - T'| \ge \varepsilon\} \subseteq \{|T_n - T| \ge \varepsilon/2\} \cup \{|T_n - T'| \ge \varepsilon/2\}$ for every $n$. Hence $P(|T - T'| \ge \varepsilon) \le P(|T_n - T| \ge \varepsilon/2) + P(|T_n - T'| \ge \varepsilon/2)$. The left side does not depend on $n$, and the right side tends to 0, so $P(|T - T'| \ge \varepsilon) = 0$. Finally, $\{T \ne T'\}$ is the union of the events $\{|T - T'| \ge 1/k\}$ for $k = 1, 2, \ldots$, each of probability 0, and a countable union of events of probability 0 has probability 0. So $P(T = T') = 1$.

> **Solution 2.7**
>
> With $\varepsilon = 0.01$ and $\alpha = 0.05$:
>
> Chebyshev: $\frac{1}{4n\varepsilon^2} \le \alpha$ iff $n \ge \frac{1}{4\alpha\varepsilon^2} = \frac{1}{4 \times 0.05 \times 0.0001} = 50{,}000$.
>
> Hoeffding: $2e^{-2n\varepsilon^2} \le \alpha$ iff $n \ge \frac{\log(2/\alpha)}{2\varepsilon^2} = \frac{3.6889}{0.0002} \approx 18{,}444.4$, so $n = 18{,}445$.
>
> CLT: $\frac{q_{\alpha/2}}{2\sqrt n} \le \varepsilon$ iff $n \ge \big(\frac{1.95996}{0.02}\big)^2 \approx 9603.6$, so $n = 9604$.
>
> Compared with $\varepsilon = 0.05$ in Section 2.7, all three numbers are multiplied by 25, because each depends on $\varepsilon$ through $1/\varepsilon^2$. One more decimal of accuracy costs a hundred times more data.

> **Solution 2.8**
>
> For the uniform distribution, $\mu = 1/2$ and $\sigma^2 = \int_0^1 (x - \tfrac12)^2\,dx = \tfrac{1}{12}$, so $\sigma \approx 0.2887$.
>
> CLT: $\varepsilon\sqrt n/\sigma = 0.05\sqrt{48}\,\sqrt{12} = 0.05\sqrt{576} = 0.05 \times 24 = 1.2$, and $2(1 - \Phi(1.2)) \approx 0.2301$.
>
> Chebyshev: $\sigma^2/(n\varepsilon^2) = (1/12)/(48 \times 0.0025) = (1/12)/0.12 \approx 0.6944$.
>
> Hoeffding with $[a, b] = [0, 1]$: $2e^{-2 \times 48 \times 0.0025} = 2e^{-0.24} \approx 1.573$, larger than 1, so it says nothing.
>
> Comment: Hoeffding uses only the range, whose worst-case variance $1/4$ is three times the actual variance $1/12$ of the uniform. When the deviation is small compared with the natural fluctuation, both bounds are useless and only the CLT gives a meaningful number. (The uniform is symmetric and smooth, so the CLT is very accurate here even for $n = 48$.)

> **Solution 2.9**
>
> (a) The ratings lie in $[a, b] = [1, 5]$, so $b - a = 4$. The half-width is $(b - a)\sqrt{\log(2/\alpha)/(2n)} = 4\sqrt{3.6889/800} = 4 \times 0.06791 \approx 0.2716$, and the interval is $[3.628, 4.172]$.
>
> (b) $1.96 \times 0.9/\sqrt{400} = 1.96 \times 0.9/20 = 0.0882$; the interval is $[3.812, 3.988]$.
>
> (c) Hoeffding assumes the worst variance compatible with the range, $(b - a)^2/4 = 4$ (standard deviation 2: half the ratings 1 and half 5). The observed spread is far smaller, standard deviation 0.9. The CLT interval uses that information, through Slutsky's plug-in, at the price of being only asymptotically valid. With $n = 400$ the asymptotic interval is the sensible report; Hoeffding's is the safe one.

> **Solution 2.10**
>
> By the LLN applied to the i.i.d. variables $X_i$ and, separately, to the i.i.d. variables $X_i^2$ (which have finite mean $E[X^2]$), $\bar X_n \xrightarrow{P} \mu$ and $\frac1n\sum X_i^2 \xrightarrow{P} E[X^2]$. By Theorem 2.8 (products), $\bar X_n^2 = \bar X_n \cdot \bar X_n \xrightarrow{P} \mu^2$. By Theorem 2.8 (sums, with the second sequence multiplied by $-1$), $\hat\sigma^2 \xrightarrow{P} E[X^2] - \mu^2 = \sigma^2$. Finally, $x \mapsto \sqrt{\max(x, 0)}$ is continuous, and $\hat\sigma^2 \ge 0$ always (it is the average squared distance to $\bar X_n$), so by the continuous mapping theorem $\hat\sigma \xrightarrow{P} \sigma$. This is the consistency that the plug-in intervals of Exercise 9 and Section 2.9 rely on.

> **Solution 2.11**
>
> (a) $E[\lambda T] = 1$ and $\mathrm{Var}(\lambda T) = \lambda^2/\lambda^2 = 1$, so the CLT says $\sqrt{100}(\lambda\bar T_{100} - 1) = 10(\lambda\bar T_{100} - 1)$ is approximately $\mathcal N(0, 1)$. The event $0.9 \le \lambda\bar T_{100} \le 1.1$ is $|10(\lambda\bar T_{100} - 1)| \le 1$, with approximate probability $2\Phi(1) - 1 \approx 0.6827$.
>
> (b) The exact value 0.6835 differs by 0.0008: excellent, despite the skewness of the exponential distribution.
>
> (c) The function $x \mapsto x^2$ is continuous, so by the continuous mapping theorem $Z_n^2 = n(\lambda\bar T_n - 1)^2 \xrightarrow{(d)} Z^2$. Since $3.841$ is $q_{0.025}^2 = 1.95996^2 \approx 3.8415$ rounded to three decimals, the limit probability is $P(Z^2 \le q_{0.025}^2) = P(|Z| \le q_{0.025}) = 0.95$, up to that rounding. (The cdf of $Z^2$ is continuous, so the cdf definition applies at every point.) The exact value for $n = 100$ is 0.9506.

> **Solution 2.12**
>
> (a) Let $Z \sim \mathcal N(0, 1)$ and $X_n = Z$, $Y_n = -Z$ for all $n$. Then $Y_n \xrightarrow{P} Y = -Z$, a non-constant limit, and $X_n \xrightarrow{(d)} X$ for any $X \sim \mathcal N(0, 1)$; choose $X$ independent of $Z$. Then $X + Y \sim \mathcal N(0, 2)$, while $X_n + Y_n = 0$ converges to the constant 0. The marginal limits do not determine how $X$ and $Y$ are coupled, so "$X + Y$" is not determined.
>
> (b) By Theorem 2.2(4), if $Y_n$ converges in distribution to a constant $c$, it converges in probability to $c$. So the two hypotheses are equivalent when the limit is a constant, and Slutsky's theorem is often stated with "$Y_n \xrightarrow{(d)} c$".

> **Solution 2.13**
>
> (a) For Poisson data $E[X] = \mathrm{Var}(X) = \lambda$, so by the CLT $\sqrt n(\bar X_n - \lambda) \xrightarrow{(d)} \mathcal N(0, \lambda)$. With $g(x) = e^{-x}$, $g'(x) = -e^{-x}$ is continuous, and $g'(\lambda)^2\lambda = \lambda e^{-2\lambda}$. By the delta method, $\sqrt n(\hat\theta - \theta) \xrightarrow{(d)} \mathcal N(0, \lambda e^{-2\lambda})$.
>
> (b) Plug in $\bar X_{100} = 2.5$ (justified by Slutsky, since $\sqrt{\bar X_n}e^{-\bar X_n} \to \sqrt\lambda e^{-\lambda} > 0$ in probability). $\hat\theta = e^{-2.5} \approx 0.08208$, and the estimated standard deviation of $\hat\theta$ is $\sqrt{2.5}\,e^{-2.5}/\sqrt{100} \approx 1.5811 \times 0.08208/10 \approx 0.01298$. The interval is $0.08208 \pm 1.96 \times 0.01298 = [0.0566, 0.1075]$: between about 6% and 11% of minutes are silent.

> **Solution 2.14**
>
> (a) $g(p) = p/(1 - p)$ has $g'(p) = \frac{(1 - p) + p}{(1 - p)^2} = \frac{1}{(1 - p)^2}$, continuous on $(0, 1)$. The CLT gives variance $p(1 - p)$ for $\sqrt n(\hat p - p)$, so the delta method gives $\sqrt n(\hat o - o) \xrightarrow{(d)} \mathcal N\big(0, \frac{p(1-p)}{(1-p)^4}\big) = \mathcal N\big(0, \frac{p}{(1-p)^3}\big)$.
>
> (b) $\hat p = 80/124$, $\hat o = 80/44 \approx 1.818$. Plug-in standard deviation: $\sqrt{\hat p/((1 - \hat p)^3 \cdot 124)} \approx 0.3413$. Interval: $1.818 \pm 1.96 \times 0.3413 = [1.149, 2.487]$. It excludes 1 (even odds), consistent with the conclusion that $p > 0.5$, since $o > 1$ exactly when $p > 1/2$.

> **Solution 2.15**
>
> (a) $g'(0) = 0$, so the delta method gives $\sqrt n\,\bar X_n^2 \xrightarrow{(d)} \mathcal N(0, 0)$, the point mass at 0. Directly: $\sqrt n\,\bar X_n^2 = \frac{1}{\sqrt n}\big(\sqrt n\,\bar X_n\big)^2$; the square converges in distribution (CMT) and $1/\sqrt n \to 0$, so by Slutsky the product converges in distribution, hence in probability, to 0.
>
> (b) By the CLT, $\sqrt n\,\bar X_n/\sigma \xrightarrow{(d)} Z$. The function $x \mapsto x^2$ is continuous, so by the continuous mapping theorem $(\sqrt n\,\bar X_n/\sigma)^2 = n\bar X_n^2/\sigma^2 \xrightarrow{(d)} Z^2$.
>
> (c) When $g'(\theta) = 0$, $g(Z_n) - g(\theta)$ fluctuates at the scale $1/n$, not $1/\sqrt n$, and the limit is not Gaussian; here it is $\sigma^2$ times a chi-squared variable with one degree of freedom. In general a second-order Taylor expansion gives $n(g(Z_n) - g(\theta)) \xrightarrow{(d)} \tfrac12 g''(\theta)\sigma^2 Z^2$ when $g''$ is continuous at $\theta$ (*beyond the course*); with $g(x) = x^2$, $g'' = 2$, this matches (b).

> **Solution 2.16**
>
> $\hat\lambda = 1/2.5 = 0.4$ and $r = 1.96/\sqrt{100} = 0.196$. Slutsky (and the direct CLT route): $0.4(1 \mp 0.196) = [0.3216, 0.4784]$. Solve for $\lambda$: $[0.4/1.196,\ 0.4/0.804] = [0.3344, 0.4975]$. Again the second interval is shifted upward, by about 0.013 at the left end and 0.019 at the right.

> **Solution 2.17**
>
> (a) We need $g'(p) = 1/\sqrt{p(1 - p)}$ (taking the positive root). Check $g(p) = 2\arcsin\sqrt p$ by the chain rule: $\frac{d}{dp}\arcsin(u) = \frac{1}{\sqrt{1 - u^2}}\frac{du}{dp}$ with $u = \sqrt p$ and $\frac{du}{dp} = \frac{1}{2\sqrt p}$. So $g'(p) = 2 \cdot \frac{1}{\sqrt{1 - p}} \cdot \frac{1}{2\sqrt p} = \frac{1}{\sqrt{p(1-p)}}$, continuous on $(0, 1)$, and $g'(p)^2 p(1 - p) = 1$.
>
> (b) The CLT gives $\sqrt n(\hat p - p) \xrightarrow{(d)} \mathcal N(0, p(1 - p))$; the delta method gives variance $g'(p)^2p(1 - p) = 1$. No plug-in is needed: the limit is pivotal by construction.
>
> (c) $g(\hat p) = 2\arcsin\sqrt{0.64516} \approx 1.8654$, and $1.96/\sqrt{124} \approx 0.1760$, so $g(p) \in [1.6894, 2.0414]$ with asymptotic probability 0.95. The inverse is $p = \sin^2(x/2)$, which is increasing for $x \in [0, \pi]$, so the interval maps to $[\sin^2(0.8447), \sin^2(1.0207)] \approx [0.559, 0.727]$. This is close to the plug-in interval $[0.561, 0.729]$, slightly asymmetric about $\hat p$, and always inside $[0, 1]$, unlike the small-sample worst-case interval of Section 2.6.

## 2.13 Summary

A sequence of random variables can converge in four ways. Almost sure convergence asks that the sequence of numbers converge for practically every outcome. Convergence in probability asks only that a miss of any fixed size become improbable. Convergence in $L^p$ asks that the average $p$-th power of the miss vanish, and so is sensitive to rare large values. Convergence in distribution compares only probabilities and ignores which outcome produced which value. Almost sure and $L^p$ convergence each imply convergence in probability, which implies convergence in distribution; the reverse arrows fail, except that convergence in distribution to a constant is convergence in probability. Markov's and Chebyshev's inequalities prove most of these facts and the weak law of large numbers.

The law of large numbers makes averages consistent estimators of expectations. The central limit theorem says that the standardized average $\sqrt n(\bar X_n - \mu)/\sigma$ converges in distribution to $\mathcal N(0, 1)$; this pivotal limit turns into approximate probabilities and confidence intervals. Hoeffding's inequality gives the same Gaussian-type decay as a guarantee for every $n$, at the price of using only the range of bounded variables. To pass from averages to the estimators we actually use, the continuous mapping theorem transports limits through continuous functions, sums and products work for almost sure and in-probability limits, Slutsky's theorem allows a limit in distribution to be combined with a limit in probability *to a constant* (which justifies plug-in), and the delta method gives $\sqrt n(g(Z_n) - g(\theta)) \to \mathcal N(0, g'(\theta)^2\sigma^2)$ by linearization.

- Implications: a.s. $\Rightarrow$ P; $L^p \Rightarrow L^q$ ($q \le p$) $\Rightarrow$ P; P $\Rightarrow$ (d); (d) to a constant $\Rightarrow$ P.
- Chebyshev: $P(|\bar X_n - \mu| \ge \varepsilon) \le \sigma^2/(n\varepsilon^2)$; this proves the weak LLN.
- CLT: $P(|\bar X_n - \mu| \ge \varepsilon) \approx 2(1 - \Phi(\varepsilon\sqrt n/\sigma))$ for large $n$.
- Hoeffding, for $X \in [a, b]$: $P(|\bar X_n - \mu| \ge \varepsilon) \le 2e^{-2n\varepsilon^2/(b - a)^2}$ for every $n$.
- The CMT holds for a.s., P and (d) limits, not for $L^p$; sums of (d) limits are not allowed in general.
- Slutsky: $X_n \to X$ in distribution and $Y_n \to c$ in probability give $X_n + Y_n \to X + c$ and $X_nY_n \to cX$.
- Delta method: the asymptotic variance of $g(Z_n)$ is $g'(\theta)^2\sigma^2$; for $\hat\lambda = 1/\bar T_n$ it is $\lambda^2$.
- Kissing study, 95%: Hoeffding $[0.523, 0.767]$, worst-case CLT $[0.557, 0.733]$, plug-in $[0.561, 0.729]$.
- Next: Chapter 3 formalizes statistical models and the quality of estimators; Chapter 4 builds confidence intervals systematically from the tools of this chapter.

## Sources

Primary course materials (MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Prof. Philippe Rigollet; [course page](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/)):

- Lecture slides "Chapter 1: Introduction", slides 22 to 43: the LLN and CLT ("Two important tools"), their consequences for the kissing example including the interval $[0.56, 0.73]$ and the remark that the CLT is not valid for $n = 3$; Hoeffding's inequality and its interval; the review of the four types of convergence, the characterizations of convergence in distribution, the implications between modes and the continuous mapping property; limits and operations with the warning about convergence in distribution; the exponential inter-arrival example; the delta method and its consequences; Slutsky's theorem and the plug-in remark.
- Lecture video transcript for the lecture that completes these slides (OCW video C_W1adH-NVE; the course outline lists this material under Lectures 1 and 2): the exact computation for three couples, pivotal distributions, the derivation of the Hoeffding interval and its comparison with the CLT, the snowball picture of $\omega$, the $X$ and $-X$ example, the implication diagram, the characteristic-function remark on the proof of the CLT, the exponential example with the continuous mapping theorem, the board proof of the delta method, and the use of Slutsky's theorem for plug-in. Quotations in the chapter are from this transcript.
- Problem Set 1, Problems 1 and 2 (convergence of random variables; true or false): adapted in Exercises 2, 3, 4 and 5. No official solutions are in the course materials used; all solutions are the author's.

Author-created material: the proofs of Theorem 2.2, of Hoeffding's inequality (Hoeffding's lemma and Chernoff's method), of the continuous mapping theorem in the cases given, and of the sum and product forms of Slutsky's theorem are standard arguments written for this chapter; the course states these results without proof (except the delta method, which follows the lecture's board proof). Worked examples 2.2, 2.5 (numbers from Chapter 1), 2.7 and the comparisons of Sections 2.7 and 2.11, including the exact coverage table, are author-built illustrations. Exercises 1, 6 to 17 and all solutions are original. Beyond-the-course remarks (Cauchy distribution, Borel–Cantelli, Berry–Esseen, second-order delta method) are supplementary and marked as such.
