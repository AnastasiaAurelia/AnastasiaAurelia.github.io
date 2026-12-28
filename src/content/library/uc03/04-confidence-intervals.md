## 4.1 The number behind the plus-or-minus

A city council asks $n = 900$ randomly chosen residents whether they support a new bike lane, and 513 say yes. The natural estimate of the proportion $p$ of supporters in the whole city is $\hat p = 513/900 = 0.57$. A newspaper will print "57% support the bike lane, margin of error 3.3 points". Where does the 3.3 come from, and what exactly does it promise?

The estimate $0.57$ alone is a single draw from a random mechanism. A different set of 900 residents would have given a slightly different number. A responsible report must say how far from the truth the estimate could plausibly be, and it must say this *before anyone knows the truth*. The tool that does this is the **confidence interval**: a range of values, computed from the data alone, that is built so that it captures the unknown parameter with a prescribed high probability.

Chapter 2 met the first examples, for the kissing study, as a by-product of the central limit theorem, Hoeffding's inequality and Slutsky's theorem. This chapter treats confidence intervals as an object in their own right, following MIT 18.650 (Rigollet, Fall 2016): the confidence-interval slides at the end of the Chapter 1 and Chapter 2 lecture notes, the two lecture videos in which they are discussed, Problem 3 of Problem Set 1 and Problems 3 and 4 of Problem Set 2. We will:

- define precisely what an interval of level $1 - \alpha$ and of *asymptotic* level $1 - \alpha$ is, and what "95%" does and does not mean;
- turn the central limit theorem into a general recipe based on a *pivot*, a quantity whose distribution depends on nothing unknown;
- study in detail the three ways the course offers to remove the unknown $p$ from a Bernoulli interval, compare them numerically and with exact coverage computations, and use them to plan the size of a survey;
- carry the recipe over to Poisson counts and to the uniform model, where the Gaussian is replaced by an exponential limit and an interval of *exact* level becomes available.

Throughout, $\bar X_n = \frac1n\sum_{i=1}^n X_i$ is the sample average, $\Phi$ is the cumulative distribution function (cdf) of the standard Gaussian $\mathcal N(0, 1)$, and $Z$ always denotes a standard Gaussian random variable.

## 4.2 What a confidence interval is

### The problem with error bars

Suppose we decide to report "$\hat p \pm h$" for some half-width $h$. Two demands pull against each other. We want the interval to be *short*, because a short interval is informative: "between 0.537 and 0.603" says much more than "between 0 and 1". And we want it to be *right*, that is, to contain the true $p$. We cannot guarantee both with certainty: for any $h < 1$ there is some chance, however small, that the sample is so unrepresentative that $\hat p$ misses $p$ by more than $h$. So we settle for being right *with high probability*, and we let the user choose how high.

An analogy helps at first. Think of a fishing net thrown at a fish you cannot see. The fish (the parameter) stays still; the net (the interval) lands in a random place each time you throw it. A good net is small enough to be useful and lands on the fish most of the time. Where the analogy breaks: a fisherman can look into the water afterwards and see whether he caught the fish. A statistician never can. The parameter is never revealed, so the probability of success has to be a property of the *throwing procedure*, guaranteed in advance, not something we check afterwards.

### The definition

Fix a statistical model $\big(E, (\mathbb{P}_\theta)_{\theta \in \Theta}\big)$ for observations $X_1, \ldots, X_n$, as in Chapter 3: $E$ is the sample space of one observation, and $\mathbb{P}_\theta$ is the distribution of the data when the parameter equals $\theta$. Assume the parameter is one number, $\Theta \subseteq \mathbb{R}$; that is why we speak of intervals. (In the lecture Rigollet notes that for a parameter in $\mathbb{R}^2$ one would speak of a confidence *region*, of which an interval is the one-dimensional case.)

> **Definition 4.1 (confidence interval)**
>
> Let $\alpha \in (0, 1)$.
>
> (a) A **confidence interval of level $1 - \alpha$** for $\theta$ is a random interval $\mathcal I$, that is, an interval whose endpoints are functions of $X_1, \ldots, X_n$, whose endpoints do not depend on $\theta$, and such that $\mathbb{P}_\theta(\mathcal I \ni \theta) \ge 1 - \alpha$ for every $\theta \in \Theta$.
>
> (b) A **confidence interval of asymptotic level $1 - \alpha$** for $\theta$ is a random interval $\mathcal I$ (for each $n$) whose endpoints do not depend on $\theta$ and such that $\lim_{n \to \infty} \mathbb{P}_\theta(\mathcal I \ni \theta) \ge 1 - \alpha$ for every $\theta \in \Theta$.

Every symbol deserves a comment.

- **$\alpha$** is the error probability we are willing to tolerate, and $1 - \alpha$ is the **level**, sometimes called the **confidence level**. Typical choices are $\alpha = 0.05$ (a "95% interval"), $0.10$ and $0.01$. The closer the level is to 1, the more demanding the guarantee.
- **"Random interval".** The endpoints are statistics, such as $\bar X_n - 0.03$ and $\bar X_n + 0.03$. They change from sample to sample. This is the whole point: the randomness lives in $\mathcal I$, not in $\theta$.
- **"Endpoints do not depend on $\theta$".** This is what makes the interval computable. Rigollet compares it with the definition of an estimator: an "estimator" that requires knowledge of the unknown parameter is not an estimator, and an interval whose endpoints require the unknown parameter is not a confidence interval. Once the data are in, you must be able to write down two numbers.
- **The notation $\mathcal I \ni \theta$** is read "$\mathcal I$ contains $\theta$". It means exactly the same as $\theta \in \mathcal I$, but the lecture deliberately writes it this way round to stress that the random object is the interval.
- **"For every $\theta \in \Theta$".** We do not know which distribution generated the data, so the guarantee must hold whichever $\theta$ nature chose. The probability $\mathbb{P}_\theta(\mathcal I \ni \theta)$, as a function of $\theta$, is called the **coverage probability**; part (a) says that its smallest value over $\Theta$ is at least $1 - \alpha$.
- **"Asymptotic".** In (b) the guarantee is only promised in the limit of large samples. For any particular $n$ the coverage may fall short of $1 - \alpha$. Rigollet's rule of thumb in the lecture: an interval built from the central limit theorem has asymptotic level $1 - \alpha$; to get a guarantee for every $n$ one needs a tool that holds for every $n$, such as Hoeffding's inequality.

We will say that an interval has **exact level** $1 - \alpha$ when it satisfies (a), to contrast it with (b). (Some books reserve "exact" for coverage exactly equal to $1 - \alpha$; in this book it simply means "valid at every $n$".)

> **Warning: two ways the definition can mislead**
>
> First, the level alone does not make an interval good. The interval $\mathcal I = \Theta$, the whole parameter space, contains $\theta$ with probability 1, so it is a confidence interval of every level. It is also useless. Among intervals of a given level we always want the shortest, and much of this chapter is about the price, in length, of the various ways of guaranteeing the level.
>
> Second, the asymptotic definition is *pointwise in $\theta$*: for each fixed $\theta$ the coverage approaches at least $1 - \alpha$, but the sample size needed may depend on $\theta$ and may be enormous for some $\theta$. Exercise 16 shows that for one of the standard Bernoulli intervals the infimum of the coverage over all $p$ is 0 *at every sample size*, although its asymptotic level is 95%.

A small technical remark: the limit in (b) need not exist for every interval one might write down. When it does not, the correct requirement is $\liminf_{n \to \infty} \mathbb{P}_\theta(\mathcal I \ni \theta) \ge 1 - \alpha$ (the smallest limit point). All the intervals in this chapter have coverage probabilities that do converge, so the distinction will not matter here.

### An interval of exact level

The cleanest example is one where the distribution of the estimator is known exactly and does not involve unknowns after standardization.

> **Worked example 4.1: filling bottles, known spread**
>
> A machine fills bottles. Long experience says the volume of one bottle is Gaussian with standard deviation $\sigma = 2$ ml, but the mean $\mu$ drifts and must be checked. We measure $n = 16$ bottles and find $\bar X_{16} = 501.3$ ml. The model is $X_1, \ldots, X_n$ i.i.d. $\mathcal N(\mu, \sigma^2)$ with $\sigma$ known and $\mu \in \mathbb{R}$ unknown.
>
> A sum of independent Gaussians is Gaussian, so $\bar X_n \sim \mathcal N(\mu, \sigma^2/n)$ *exactly*, for every $n$. Hence $Z_n = \sqrt n(\bar X_n - \mu)/\sigma$ is exactly $\mathcal N(0, 1)$, whatever $\mu$ is. With $q = 1.96$, $\mathbb{P}_\mu(|Z_n| \le 1.96) = 0.95$, and
>
> $|Z_n| \le 1.96 \iff |\bar X_n - \mu| \le 1.96\,\sigma/\sqrt n \iff \mu \in \big[\bar X_n - 1.96\,\sigma/\sqrt n,\ \bar X_n + 1.96\,\sigma/\sqrt n\big]$.
>
> So $\mathcal I = \bar X_n \pm 1.96\,\sigma/\sqrt n$ satisfies $\mathbb{P}_\mu(\mathcal I \ni \mu) = 0.95$ for every $\mu$ and every $n$. Its endpoints use $\sigma$, which is known, and not $\mu$. It is a confidence interval of exact level 95%.
>
> With the data: $1.96 \times 2/\sqrt{16} = 1.96 \times 0.5 = 0.98$, so $\mathcal I = [500.32, 502.28]$ ml.
>
> Two things made this work: the distribution of $Z_n$ was known exactly, and it did not depend on $\mu$. If $\sigma$ were unknown, the endpoints would contain an unknown and we would face exactly the problem that occupies Sections 4.5 to 4.7. (When $\sigma$ is unknown and the data are Gaussian, the exact answer uses Student's distribution, which this course meets with hypothesis tests in Chapter 9.)

## 4.3 What "95%" means

### The probability is about the procedure

Here is the most important and most misunderstood sentence about confidence intervals. In the lecture Rigollet takes the kissing data, plugs in the actual zeros and ones, and obtains a numerical interval. He then points out that for this *realized* interval, the probability that the true parameter belongs to it "is not 1 minus alpha. It's either 0 if it's not in there or it's 1 if it's in there."

Why? Before the data are collected, $\mathcal I$ is random and $\theta$ is a fixed number, so $\mathbb{P}_\theta(\mathcal I \ni \theta)$ is a genuine probability. After the data are collected, the endpoints are two fixed numbers, say $0.537$ and $0.603$, and $p$ is another fixed (unknown) number. The statement "$0.537 \le p \le 0.603$" is either true or false. There is nothing random left for a probability to describe.

So what does the 95% describe? Rigollet's answer, given in his lecture on Bayesian statistics where he contrasts the two schools, is the *frequentist* one, and the word comes from it. Imagine repeating the whole experiment: on Monday you collect a sample of size $n$ and compute an interval, on Tuesday a fresh sample and a fresh interval, and so on. The true $\theta$ stays in the same place; the intervals jump around it. Some of them miss. The level is the long-run *frequency* of intervals that contain $\theta$. In his words, it "assesses the confidence you have in the method that you're using", not in any one interval.

The interactive below lets you be nature and statistician at once: you choose the true $p$, and the computer draws many samples and their intervals.

<!-- visual:i4-1 -->

Start with $p = 0.3$, $n = 50$ and the plug-in interval of Section 4.7. Each horizontal segment is the interval from one sample; red segments miss the vertical line at the true $p$. Press "Draw 100 more" several times and watch the running fraction of hits settle near (but, at $n = 50$, a little below) 95%. Then switch to the conservative interval and see the hit rate rise above 95% while the segments get longer. Finally set $p = 0.03$ and $n = 20$: the plug-in segments frequently collapse to a single point at 0 and miss, a failure Section 4.7 explains.

### Common misreadings

Each of the following sentences about the bike-lane interval $[0.537, 0.603]$ is wrong, and it is worth seeing why.

- "There is a 95% probability that $p$ lies between 0.537 and 0.603." In the frequentist model $p$ is not random, so this probability is 0 or 1. (A Bayesian statistician *does* treat $p$ as random and computes such probabilities, but they come from a different construction with a prior distribution, which the course studies later. The course notes stress that a Bayesian confidence region and a confidence interval are two distinct notions.)
- "95% of residents' opinions lie in the interval." The interval is about one number, the population proportion $p$, not about individual people.
- "If we repeated the survey, 95% of the new estimates $\hat p$ would fall in $[0.537, 0.603]$." The guarantee is about new *intervals* covering the fixed $p$, not about new estimates landing in this particular interval. In fact the interval is centred at the current estimate, which is itself off by some unknown amount, so the fraction of future estimates landing in it is typically less than 95%.

The correct sentence is clumsier: "This interval was produced by a method that, in repeated sampling, captures the true proportion about 95% of the time."

### Many intervals at once

The frequentist reading has a sobering consequence that Rigollet illustrates with market research: a firm that runs 100,000 analyses a year at level 99% should expect about 1,000 of them to be wrong, and at 95%, about 5,000. Nobody can tell which ones.

> **Worked example 4.2: twenty intervals**
>
> A report contains 20 independent 95% confidence intervals for 20 different parameters. Each one covers its parameter with probability 0.95, independently. The number of intervals that miss is Binomial with $n = 20$ and success probability $0.05$, so its expectation is $20 \times 0.05 = 1$. The probability that *all twenty* cover is $0.95^{20} \approx 0.3585$, so the probability that at least one misses is about $0.6415$.
>
> Read the other way: if you want all 20 statements to be correct simultaneously with probability 95%, each one must be held to a stricter standard. Exercise 15 shows that level $1 - 0.05/20 = 0.9975$ for each interval suffices, whatever the dependence between them.

### Intervals and tests, briefly

In the same lecture Rigollet remarks that a confidence interval immediately gives a test: to decide whether $\theta$ equals a proposed value $\theta_0$, check whether $\theta_0$ lies in the interval. If the interval has level 95%, then when $\theta$ really equals $\theta_0$ the interval contains $\theta_0$ with probability at least 95%, so the test wrongly rejects at most 5% of the time. Chapters 8 and 9 develop this connection; for now it is a second reason to care about the guarantee "for every $\theta$": the test must behave well whichever value $\theta_0$ is being tested.

## 4.4 From the central limit theorem to an interval

### The pivot idea

Worked example 4.1 suggests the general strategy. Find a function of the data and the parameter,

$$
T_n = T_n(X_1, \ldots, X_n; \theta),
$$

whose distribution, exactly or in the limit, is a fixed known distribution that does not depend on $\theta$. Rigollet calls such a limiting distribution **pivotal**: "I don't need to know anything, and I can read it in a table." Then a statement of the form "$T_n$ lies between two quantiles" has a known probability, and if the inequality can be rearranged to isolate $\theta$, it becomes a confidence interval.

For an average, the central limit theorem (Theorem 2.5) supplies the pivot. If $X_1, X_2, \ldots$ are i.i.d. with mean $\mu$ and variance $\sigma^2 \in (0, \infty)$, then

$$
Z_n = \sqrt n\,\frac{\bar X_n - \mu}{\sigma} \xrightarrow[n \to \infty]{(d)} \mathcal N(0, 1) .
$$

The lecture stresses *why* we form this particular combination: subtracting $\mu$ removes the dependence of the mean on the parameter, and dividing by $\sigma/\sqrt n$ (the standard deviation of $\bar X_n$) removes the dependence of the spread. What remains in the limit, $\mathcal N(0, 1)$, contains no unknowns. Had we forgotten to centre or to scale, the limit would have been a Gaussian whose mean or variance involves the unknown parameter, and no table lists the quantiles of a distribution we do not know.

### Gaussian quantiles and the symmetric event

For $\alpha \in (0, 1)$ let $q_{\alpha/2}$ be the $(1 - \alpha/2)$-quantile of $\mathcal N(0, 1)$, that is, the number with $\Phi(q_{\alpha/2}) = 1 - \alpha/2$. Equivalently, $\mathbb{P}(Z > q_{\alpha/2}) = \alpha/2$: the area to the right of $q_{\alpha/2}$ under the bell curve is $\alpha/2$.

> **Lemma 4.1 (symmetric Gaussian probabilities)**
>
> For every $t > 0$, $\mathbb{P}(|Z| \le t) = 2\,\mathbb{P}(Z \le t) - 1 = 2\Phi(t) - 1$. In particular $\mathbb{P}(|Z| \le q_{\alpha/2}) = 1 - \alpha$.

**Proof.** The event $|Z| \le t$ is $-t \le Z \le t$, so $\mathbb{P}(|Z| \le t) = \mathbb{P}(Z \le t) - \mathbb{P}(Z < -t)$. The Gaussian has a density, so $\mathbb{P}(Z < -t) = \mathbb{P}(Z \le -t) = \Phi(-t)$. The standard Gaussian density $e^{-x^2/2}/\sqrt{2\pi}$ is an even function, so $-Z$ has the same distribution as $Z$ and $\Phi(-t) = \mathbb{P}(Z \le -t) = \mathbb{P}(-Z \ge t) = \mathbb{P}(Z \ge t) = 1 - \Phi(t)$. Hence $\mathbb{P}(|Z| \le t) = \Phi(t) - (1 - \Phi(t)) = 2\Phi(t) - 1$. With $t = q_{\alpha/2}$: $2(1 - \alpha/2) - 1 = 1 - \alpha$. ∎

This is Question 2 of Problem 3 in Problem Set 1 (and again of Problem 3 in Problem Set 2). The values used most often:

| Level $1 - \alpha$ | $\alpha$ | $q_{\alpha/2}$ |
|---|---|---|
| 90% | 0.10 | 1.645 |
| 95% | 0.05 | 1.960 |
| 99% | 0.01 | 2.576 |

More precisely $q_{0.025} = 1.959964\ldots$; we use 1.96 in calculations, as the problem sets do, and the verification script checks that the rounding never changes a reported digit.

<!-- visual:f4-1 -->

The figure shows the standard Gaussian density with the central region $[-q_{\alpha/2}, q_{\alpha/2}]$ shaded. Notice that the two tails each hold $\alpha/2$, so the central region holds $1 - \alpha$; as the level rises from 90% to 99%, the cut-off moves from 1.645 out to 2.576, and every interval built from it widens by the same factor.

### The Bernoulli interval with an unknown inside

Now specialize to the course's favourite model: $X_1, \ldots, X_n$ i.i.d. $\mathrm{Ber}(p)$ with unknown $p \in (0, 1)$. Here $\mu = p$ and $\sigma^2 = p(1 - p)$. Problem Set 1 (Problem 3) builds the interval in steps, and we follow them.

By the strong law of large numbers (Theorem 2.4), $\bar X_n \to p$ almost surely: the sample average is a strongly consistent estimator of $p$. By the CLT,

$$
Z_n = \sqrt n\,\frac{\bar X_n - p}{\sqrt{p(1 - p)}} \xrightarrow[n \to \infty]{(d)} Z \sim \mathcal N(0, 1) .
$$

For $t > 0$ define the interval

$$
\mathcal I_t = \Big[\bar X_n - \frac{t\sqrt{p(1 - p)}}{\sqrt n},\ \bar X_n + \frac{t\sqrt{p(1 - p)}}{\sqrt n}\Big] .
$$

> **Theorem 4.2 (coverage of the CLT interval)**
>
> For every $p \in (0, 1)$ and every $t > 0$, $\mathbb{P}_p(\mathcal I_t \ni p) \to 2\Phi(t) - 1$ as $n \to \infty$. In particular, with $t = q_{\alpha/2}$ the coverage tends to $1 - \alpha$.

**Proof.** First rewrite the event. $p \in \mathcal I_t$ means $\bar X_n - t\sqrt{p(1-p)/n} \le p \le \bar X_n + t\sqrt{p(1-p)/n}$. Subtracting $\bar X_n$ throughout and multiplying by $-1$ (which reverses both inequalities) gives $-t\sqrt{p(1-p)/n} \le \bar X_n - p \le t\sqrt{p(1-p)/n}$, that is $|\bar X_n - p| \le t\sqrt{p(1 - p)}/\sqrt n$. Multiplying by the positive number $\sqrt n/\sqrt{p(1-p)}$ gives $|Z_n| \le t$. So, for every sample, $p \in \mathcal I_t \iff |Z_n| \le t$, and

$$
\mathbb{P}_p(\mathcal I_t \ni p) = \mathbb{P}(|Z_n| \le t) = \mathbb{P}(Z_n \le t) - \mathbb{P}(Z_n < -t) .
$$

Let $F_n$ be the cdf of $Z_n$. Convergence in distribution says $F_n(x) \to \Phi(x)$ at every point where $\Phi$ is continuous, which is every $x$. So $\mathbb{P}(Z_n \le t) = F_n(t) \to \Phi(t)$. The second term has a strict inequality, which is not directly a value of $F_n$, so we squeeze it. For any $\delta > 0$,

$$
F_n(-t - \delta) \le \mathbb{P}(Z_n < -t) \le F_n(-t),
$$

because $Z_n \le -t - \delta$ implies $Z_n < -t$, which implies $Z_n \le -t$. Letting $n \to \infty$, every limit point of $\mathbb{P}(Z_n < -t)$ lies between $\Phi(-t - \delta)$ and $\Phi(-t)$. Since $\delta$ is arbitrary and $\Phi$ is continuous, $\mathbb{P}(Z_n < -t) \to \Phi(-t)$. Therefore $\mathbb{P}_p(\mathcal I_t \ni p) \to \Phi(t) - \Phi(-t) = 2\Phi(t) - 1$ by Lemma 4.1. With $t = q_{\alpha/2}$ the limit is $1 - \alpha$. ∎

The squeeze is needed because the Bernoulli average is discrete: $Z_n$ has atoms, and $\mathbb{P}(Z_n < -t)$ and $\mathbb{P}(Z_n \le -t)$ can differ at finite $n$. Only in the limit does the difference vanish.

Question 4 of the problem set asks for the $t$ that makes the limiting coverage 95%: $2\Phi(t) - 1 = 0.95$ means $\Phi(t) = 0.975$, so $t_0 = q_{0.025} \approx 1.96$.

Then the slides announce the catch in three words: "Problem: I depends on p!" The endpoints of $\mathcal I_{t_0}$ contain $\sqrt{p(1-p)}$, and $p$ is what we are trying to find. $\mathcal I_{t_0}$ is a perfectly good random set with the right asymptotic coverage, but it is not a confidence interval in the sense of Definition 4.1. The next three sections give the three remedies of the course, in the order of Problem Set 1: bound the unknown, solve for it, or estimate it.
## 4.5 First remedy: the conservative interval

### Bounding the unknown

The unknown enters $\mathcal I_{t_0}$ only through the half-width $q_{\alpha/2}\sqrt{p(1-p)}/\sqrt n$. Making the half-width *larger* can only make the interval more likely to contain $p$. So if we replace $p(1-p)$ by a number that is at least as large *for every possible $p$*, the coverage cannot go down. The lecture's phrase: every time you make the lower end smaller and the upper end larger, "I'm only going to increase the probability".

How large can $p(1 - p)$ be? Its graph is a downward parabola with roots at 0 and 1 and its peak in the middle.

> **Lemma 4.3 (the worst-case variance of a Bernoulli)**
>
> For every real $p$, $p(1 - p) \le \tfrac14$, with equality only at $p = \tfrac12$. On $[0, \tfrac12]$ the function $p(1 - p)$ is increasing.

**Proof.** $\tfrac14 - p(1 - p) = \tfrac14 - p + p^2 = (p - \tfrac12)^2 \ge 0$, with equality only at $p = \tfrac12$. The derivative of $p - p^2$ is $1 - 2p$, which is positive for $p < \tfrac12$. ∎

This is Question 5(a) of Problem 3. Replacing $\sqrt{p(1-p)}$ by its maximum $\tfrac12$ in $\mathcal I_{q_{\alpha/2}}$ gives the **conservative interval**

$$
\mathcal J_1 = \Big[\bar X_n - \frac{q_{\alpha/2}}{2\sqrt n},\ \bar X_n + \frac{q_{\alpha/2}}{2\sqrt n}\Big] .
$$

> **Theorem 4.4 (the conservative interval)**
>
> For every $p \in (0, 1)$, $\lim_{n \to \infty}\mathbb{P}_p(\mathcal J_1 \ni p) = 2\Phi\Big(\dfrac{q_{\alpha/2}}{2\sqrt{p(1 - p)}}\Big) - 1 \ge 1 - \alpha$, with equality only at $p = \tfrac12$. So $\mathcal J_1$ is a confidence interval of asymptotic level $1 - \alpha$.

**Proof.** Exactly as in the proof of Theorem 4.2, $p \in \mathcal J_1 \iff |\bar X_n - p| \le q_{\alpha/2}/(2\sqrt n) \iff |Z_n| \le t_p$, where $t_p = q_{\alpha/2}/(2\sqrt{p(1-p)})$ (divide both sides by the positive number $\sqrt{p(1-p)}/\sqrt n$). So $\mathcal J_1 = \mathcal I_{t_p}$, and Theorem 4.2 with $t = t_p$ gives the limit $2\Phi(t_p) - 1$. By Lemma 4.3, $2\sqrt{p(1-p)} \le 1$, so $t_p \ge q_{\alpha/2}$, and since $\Phi$ is increasing, $2\Phi(t_p) - 1 \ge 2\Phi(q_{\alpha/2}) - 1 = 1 - \alpha$. Equality needs $t_p = q_{\alpha/2}$, that is $p = \tfrac12$. Finally the endpoints $\bar X_n \pm q_{\alpha/2}/(2\sqrt n)$ involve only data and known constants. ∎

The proof tells us more than the slides claim: the conservative interval is not just "at least" $1 - \alpha$ in the limit, it is *strictly* more than $1 - \alpha$ unless $p = \tfrac12$. At the 95% level its limiting coverage is $2\Phi(1.96/(2\sqrt{0.21})) - 1 \approx 0.9675$ when $p = 0.3$, about $0.9857$ when $p = 0.2$ and about $0.9989$ when $p = 0.1$. The interval is honest everywhere and wastefully long when $p$ is far from one half.

> **Worked example 4.3: the bike-lane survey**
>
> With $n = 900$ and $\bar X_n = 0.57$ at level 95%: $\sqrt{900} = 30$, so the half-width is $1.96/(2 \times 30) = 1.96/60 \approx 0.0327$, and
>
> $\mathcal J_1 = [0.57 - 0.0327,\ 0.57 + 0.0327] = [0.537, 0.603]$.
>
> This is the "margin of error 3.3 points" of the newspaper. The interval does not contain 0.5, so the data are hard to reconcile with an evenly split city; Section 4.3 explains that this is a statement about a procedure that errs at most about 5% of the time.
>
> Sanity check by orders of magnitude: the standard deviation of $\bar X_n$ is at most $0.5/\sqrt{900} = 1/60 \approx 0.0167$, and a 95% interval extends about two standard deviations each way, about $0.033$. It matches.

### Using what you know: a priori bounds on p

Question 5(c) of the problem set asks: if it is known in advance that $p \le 0.3$, can we do better than $\mathcal J_1$? Yes. The worst case now only has to cover $p \in (0, 0.3]$. By Lemma 4.3 the function $p(1 - p)$ is increasing on $[0, \tfrac12]$, so on $(0, 0.3]$ its maximum is at $p = 0.3$:

$$
p(1 - p) \le 0.3 \times 0.7 = 0.21 \qquad \text{for all } p \le 0.3 .
$$

The interval $\bar X_n \pm q_{\alpha/2}\sqrt{0.21}/\sqrt n$ then has asymptotic level at least $1 - \alpha$ for every $p \in (0, 0.3]$, by the same proof (now $t_p = q_{\alpha/2}\sqrt{0.21}/\sqrt{p(1-p)} \ge q_{\alpha/2}$). Since $\sqrt{0.21} \approx 0.458 < 0.5$, it is about 8% shorter than $\mathcal J_1$.

For example, a pharmacist believes on solid grounds that at most 30% of prescriptions have a labelling error, and audits $n = 900$ prescriptions, finding 207 errors ($\bar X_n = 0.23$). The bounded interval has half-width $1.96 \times \sqrt{0.21}/30 \approx 0.0299$, against $0.0327$ for $\mathcal J_1$. The gain is real but modest, and it is bought with an assumption: if in fact $p > 0.3$, the guarantee is void. This is the trade the course keeps returning to: more assumptions, sharper statements.

### A guarantee for every n: the Hoeffding interval

All of this rests on the CLT, and Rigollet is blunt about what is lost: the coverage is only approximately right, and how good the approximation is at the given $n$ is not part of the guarantee. (He mentions the Berry–Esseen theorem, which bounds the error of the CLT approximation, but "the constants are terrible".) When a guarantee at every $n$ is needed, Hoeffding's inequality (Theorem 2.6) supplies one. Bernoulli variables lie in $[0, 1]$, so $b - a = 1$ and

$$
\mathbb{P}_p\big(|\bar X_n - p| \ge \varepsilon\big) \le 2e^{-2n\varepsilon^2} \qquad \text{for every } n \ge 1,\ \varepsilon > 0,\ p \in [0, 1].
$$

Following the lecture, set the right-hand side equal to $\alpha$ and solve for $\varepsilon$: $e^{-2n\varepsilon^2} = \alpha/2$, so $2n\varepsilon^2 = \log(2/\alpha)$ and $\varepsilon = \sqrt{\log(2/\alpha)/(2n)}$. Then the complement rule turns the bound on missing into a bound on hitting:

$$
\mathcal J_{\mathrm H} = \Big[\bar X_n - \sqrt{\frac{\log(2/\alpha)}{2n}},\ \bar X_n + \sqrt{\frac{\log(2/\alpha)}{2n}}\Big], \qquad \mathbb{P}_p(\mathcal J_{\mathrm H} \ni p) \ge 1 - \alpha \ \text{ for every } n \text{ and every } p .
$$

$\mathcal J_{\mathrm H}$ is a confidence interval of exact level $1 - \alpha$ in the sense of Definition 4.1(a). (The event $|\bar X_n - p| \ge \varepsilon$ has probability at most $\alpha$, and $\mathcal J_{\mathrm H}$ misses $p$ only on the smaller event $|\bar X_n - p| > \varepsilon$.)

How much longer is it? Writing the Hoeffding half-width as $c/(2\sqrt n)$ gives $c = \sqrt{2\log(2/\alpha)}$, which plays the role of $q_{\alpha/2}$, as the lecture observes. At $\alpha = 0.05$, $c = \sqrt{2\log 40} \approx 2.716$ against $1.96$: the Hoeffding interval is about 39% longer than the conservative CLT interval. For the bike-lane data the half-width is $\sqrt{\log 40/1800} \approx 0.0453$ instead of $0.0327$. In the lecture Rigollet asks the class whether the Hoeffding margin should be smaller or larger than the CLT one and concludes it must be larger, "because we just made a very conservative statement. We do not use anything."

> **Key idea: conservative intervals**
>
> Replacing an unknown in the half-width by its worst-case value gives an interval whose endpoints are computable and whose coverage can only rise. The CLT version $\bar X_n \pm q_{\alpha/2}/(2\sqrt n)$ has asymptotic level at least $1 - \alpha$; the Hoeffding version $\bar X_n \pm \sqrt{\log(2/\alpha)/(2n)}$ has level at least $1 - \alpha$ at every $n$, and is about 39% longer at the 95% level.

## 4.6 Second remedy: solving the quadratic inequality

### Turning the event inside out

The conservative interval throws information away: it pretends $p(1 - p) = \tfrac14$ even when the data say $p$ is near 0.15. The second remedy, Question 6 of Problem 3, loses nothing. In the lecture Rigollet asks "Has anyone attempted to solve the degree two equation for p in the homework?"; here is the full solution.

The idea is that the set $\mathcal I_{t_0}$ was never the real object. What the CLT controls is the *event* $|Z_n| \le q_{\alpha/2}$, and this event is a condition on $p$ given the data. If we can describe *all* values of $p$ that satisfy it, in terms of the data only, we have an interval with exactly the same coverage as $\mathcal I_{t_0}$.

Write $q = q_{\alpha/2}$ and introduce the shorthand

$$
c = \frac{q^2}{n} > 0 .
$$

Start from the event and transform it, checking at each step that the transformation is an equivalence:

$$
\begin{aligned}
p \in \mathcal I_{q}
&\iff |\bar X_n - p| \le q\,\frac{\sqrt{p(1-p)}}{\sqrt n} \\
&\iff (\bar X_n - p)^2 \le \frac{q^2}{n}\,p(1 - p) \\
&\iff \bar X_n^2 - 2\bar X_n p + p^2 \le c\,p - c\,p^2 \\
&\iff (1 + c)\,p^2 - (2\bar X_n + c)\,p + \bar X_n^2 \le 0 .
\end{aligned}
$$

The second line squares both sides; this is an equivalence because both sides of the first line are non-negative, and for non-negative numbers $u \le v \iff u^2 \le v^2$. The third line expands the square and multiplies out $c\,p(1-p)$. The fourth moves every term to the left and collects powers of $p$: $p^2 + cp^2 = (1 + c)p^2$ and $-2\bar X_n p - cp = -(2\bar X_n + c)p$. This proves Question 6(a): the statement "$p \in \mathcal I_{t_0}$" is a polynomial inequality of degree 2 in $p$.

### Solving it

Call the left-hand side $g(p) = (1 + c)p^2 - (2\bar X_n + c)p + \bar X_n^2$. Its leading coefficient $1 + c$ is positive, so its graph is an upward parabola, and $g(p) \le 0$ exactly between its two roots (if it has real roots). The discriminant is

$$
\begin{aligned}
\Delta &= (2\bar X_n + c)^2 - 4(1 + c)\bar X_n^2 \\
&= 4\bar X_n^2 + 4c\bar X_n + c^2 - 4\bar X_n^2 - 4c\bar X_n^2 \\
&= 4c\,\bar X_n(1 - \bar X_n) + c^2 .
\end{aligned}
$$

Since $0 \le \bar X_n \le 1$, both terms are non-negative and $c^2 > 0$, so $\Delta > 0$: there are always two distinct real roots. By the quadratic formula they are $\big((2\bar X_n + c) \pm \sqrt\Delta\big)/(2(1 + c))$. Dividing numerator and denominator by 2 and using $\sqrt\Delta/2 = \sqrt{c\bar X_n(1 - \bar X_n) + c^2/4}$:

$$
\mathcal J_2 = \left[\frac{\bar X_n + \frac c2 - \sqrt{c\,\bar X_n(1 - \bar X_n) + \frac{c^2}{4}}}{1 + c},\ \frac{\bar X_n + \frac c2 + \sqrt{c\,\bar X_n(1 - \bar X_n) + \frac{c^2}{4}}}{1 + c}\right], \qquad c = \frac{q_{\alpha/2}^2}{n} .
$$

> **Theorem 4.5 (the interval from solving for p)**
>
> For every sample and every $p \in [0, 1]$, $p \in \mathcal I_{q_{\alpha/2}} \iff p \in \mathcal J_2$ (and $\mathcal J_2 \subseteq [0, 1]$, shown below). Consequently $\mathbb{P}_p(\mathcal J_2 \ni p) = \mathbb{P}_p(\mathcal I_{q_{\alpha/2}} \ni p) \to 1 - \alpha$ for every $p \in (0, 1)$, and $\mathcal J_2$ is a confidence interval of asymptotic level $1 - \alpha$.

**Proof.** The chain of equivalences above shows $p \in \mathcal I_{q_{\alpha/2}} \iff g(p) \le 0$, and $g(p) \le 0$ holds exactly for $p$ between the two roots, which are the endpoints of $\mathcal J_2$. Two events that are equal have equal probabilities, at every $n$. The limit is Theorem 4.2 with $t = q_{\alpha/2}$. The endpoints of $\mathcal J_2$ involve only $\bar X_n$, $n$ and $q_{\alpha/2}$. ∎

Notice the logical structure, which is the heart of this method. We never claimed that $p$ is random. We showed that two descriptions of the same event, one in terms of the pivot $Z_n$ and one in terms of the computable endpoints of $\mathcal J_2$, coincide sample by sample. All of the asymptotic coverage of $\mathcal I_{t_0}$ is transferred to $\mathcal J_2$ without any loss. (This interval is widely known as the **Wilson score interval**, after E. B. Wilson, who proposed it in 1927; the name is not used in the course.)

### What the formula says

The formula looks forbidding, but four features make it readable.

**The centre is pulled toward one half.** The midpoint of $\mathcal J_2$ is

$$
\frac{\bar X_n + c/2}{1 + c} = \frac{1}{1 + c}\,\bar X_n + \frac{c}{1 + c}\cdot\frac12 ,
$$

a weighted average of $\bar X_n$ and $\tfrac12$ with weights $1/(1+c)$ and $c/(1+c)$, which add to 1. Multiplying numerator and denominator by $n$ gives another reading: the midpoint is $(n\bar X_n + q^2/2)/(n + q^2)$, the proportion of successes *after adding $q^2/2$ imaginary successes and $q^2/2$ imaginary failures*. At 95%, $q^2 \approx 3.84$, so it is roughly "add two successes and two failures". (Beyond the course: Agresti and Coull turned this observation into a simple interval of its own.)

**It never leaves $[0, 1]$.** The lower endpoint is $\ge 0$ if and only if $\bar X_n + c/2 \ge \sqrt{c\bar X_n(1 - \bar X_n) + c^2/4}$. Both sides are non-negative, so we may square: $\bar X_n^2 + c\bar X_n + c^2/4 \ge c\bar X_n - c\bar X_n^2 + c^2/4$, which simplifies to $(1 + c)\bar X_n^2 \ge 0$. True. The upper endpoint is $\le 1$ by the same computation applied to $1 - \bar X_n$ (the model is symmetric under swapping successes and failures). The conservative interval, by contrast, can stick out below 0 or above 1.

**It never collapses.** Even if $\bar X_n = 0$ (no successes at all), the square root equals $c/2$, and $\mathcal J_2 = [0, c/(1 + c)]$, an interval of positive length. Section 4.7 shows that the plug-in interval does collapse in this case.

**For large $n$ it looks like the plug-in interval.** As $n \to \infty$, $c = q^2/n \to 0$. Dropping the terms of order $c$ relative to the leading ones, the midpoint is $\approx \bar X_n$ and the half-width is $\approx \sqrt{c\bar X_n(1 - \bar X_n)} = q\sqrt{\bar X_n(1 - \bar X_n)/n}$, which is the half-width of the plug-in interval of Section 4.7. The two intervals differ only for small or moderate $n$, or when $\bar X_n$ is near 0 or 1.

> **Worked example 4.4: rare defects**
>
> A quality engineer inspects $n = 40$ items and finds 6 defective, so $\bar X_{40} = 0.15$. At 95%: $c = 1.96^2/40 = 3.8416/40 = 0.09604$.
>
> Midpoint: $(0.15 + 0.04802)/1.09604 = 0.19802/1.09604 \approx 0.1807$. As a check, $(6 + 1.9208)/(40 + 3.8416) = 7.9208/43.8416 \approx 0.1807$.
>
> Square root: $c\bar X_n(1 - \bar X_n) = 0.09604 \times 0.1275 = 0.012245$, and $c^2/4 = 0.002306$, so $\sqrt{0.014551} \approx 0.12063$, and the half-width is $0.12063/1.09604 \approx 0.1101$.
>
> So $\mathcal J_2 \approx [0.1807 - 0.1101,\ 0.1807 + 0.1101] = [0.0706, 0.2907]$.
>
> Check that the endpoints are roots of $g$: with $g(p) = 1.09604\,p^2 - 0.39604\,p + 0.0225$, $g(0.0706) \approx 0.00546 - 0.02796 + 0.0225 \approx 0$ and $g(0.2907) \approx 0.09262 - 0.11513 + 0.0225 \approx 0$, up to rounding.
>
> For comparison: the conservative interval is $0.15 \pm 1.96/(2\sqrt{40}) = 0.15 \pm 0.155 = [-0.005, 0.305]$, which pokes below 0 and is wider; the plug-in interval of Section 4.7 is $0.15 \pm 1.96\sqrt{0.1275/40} = 0.15 \pm 0.1107 = [0.0393, 0.2607]$. The interval from solving for $p$ is about as long as the plug-in one but shifted toward $\tfrac12$.

<!-- visual:f4-2 -->

The figure shows how $\mathcal J_2$ arises for these data. Plotted against $p$ are the squared distance $(\bar X_n - p)^2$, a parabola touching zero at $p = 0.15$, and the allowed squared error $c\,p(1 - p)$, an arch through 0 and 1. The interval is exactly the set of $p$ where the first curve lies below the second. Because the arch is higher on the side of $\tfrac12$, the region extends further to the right of $0.15$ than to the left: this is the asymmetry and the pull toward $\tfrac12$ seen in the formula.

## 4.7 Third remedy: plug in the estimate and invoke Slutsky

### The laziest fix, made legitimate

The third remedy is the one Rigollet calls "the laziest thing I can do": in the half-width, replace the unknown $p$ by its estimate $\bar X_n$. This gives the **plug-in interval**

$$
\mathcal J_3 = \Big[\bar X_n - q_{\alpha/2}\sqrt{\frac{\bar X_n(1 - \bar X_n)}{n}},\ \bar X_n + q_{\alpha/2}\sqrt{\frac{\bar X_n(1 - \bar X_n)}{n}}\Big] .
$$

Laziness needs a justification, because the pivot changes: the coverage of $\mathcal J_3$ is the probability that a *new* statistic, with an estimated denominator, is at most $q_{\alpha/2}$. The justification is Slutsky's theorem (Theorem 2.9): if $U_n \to U$ in distribution and $V_n \to v$ in probability, for a constant $v$, then $U_nV_n \to vU$ in distribution.

> **Theorem 4.6 (the plug-in interval)**
>
> Let $p \in (0, 1)$. Then $\mathbb{P}_p(\mathcal J_3 \ni p) \to 1 - \alpha$, so $\mathcal J_3$ is a confidence interval of asymptotic level $1 - \alpha$. This is Question 7 of Problem 3.

**Proof.** *Step 1: the studentized statistic.* On the event $A_n = \{0 < \bar X_n < 1\}$ define

$$
W_n = \sqrt n\,\frac{\bar X_n - p}{\sqrt{\bar X_n(1 - \bar X_n)}} = \underbrace{\sqrt n\,\frac{\bar X_n - p}{\sqrt{p(1 - p)}}}_{Z_n}\cdot\underbrace{\sqrt{\frac{p(1 - p)}{\bar X_n(1 - \bar X_n)}}}_{V_n},
$$

and off $A_n$ (where the square root in the denominator is zero) set $V_n = 1$ and $W_n = Z_nV_n = Z_n$. So $W_n = Z_nV_n$ for every sample, and $W_n$ is the studentized ratio on $A_n$. The factorization is the lecture's: the new statistic is "really the original one times" a correction ratio.

*Step 2: the correction tends to 1.* By the law of large numbers $\bar X_n \to p$ in probability. The function $h(x) = \sqrt{p(1 - p)/(x(1 - x))}$ is continuous at $x = p$ because $p(1 - p) > 0$, and $h(p) = 1$. The continuous mapping theorem (Theorem 2.7) gives $h(\bar X_n) \to 1$ in probability. Also $\mathbb{P}(A_n^c) = \mathbb{P}(\bar X_n = 0) + \mathbb{P}(\bar X_n = 1) = (1 - p)^n + p^n \to 0$, so $V_n$, which equals $h(\bar X_n)$ on $A_n$, also tends to 1 in probability.

*Step 3: Slutsky.* $Z_n \to \mathcal N(0, 1)$ in distribution by the CLT and $V_n \to 1$ in probability, so Slutsky's product form gives $W_n = Z_nV_n \to 1 \cdot Z = Z$ in distribution.

*Step 4: coverage.* On $A_n$, $p \in \mathcal J_3 \iff |\bar X_n - p| \le q_{\alpha/2}\sqrt{\bar X_n(1 - \bar X_n)/n} \iff |W_n| \le q_{\alpha/2}$, by the same rearrangement as in Theorem 4.2. Off $A_n$, $\mathcal J_3 = \{\bar X_n\} \subset \{0, 1\}$ does not contain $p \in (0, 1)$. Therefore

$$
\mathbb{P}(|W_n| \le q_{\alpha/2}) - \mathbb{P}(A_n^c) \le \mathbb{P}_p(\mathcal J_3 \ni p) \le \mathbb{P}(|W_n| \le q_{\alpha/2}) .
$$

The squeeze argument in the proof of Theorem 4.2 applies to any sequence converging in distribution to $Z$, so $\mathbb{P}(|W_n| \le q_{\alpha/2}) \to 1 - \alpha$, and $\mathbb{P}(A_n^c) \to 0$. Both bounds tend to $1 - \alpha$. ∎

The slides (Lecture 1, last page) make the point that the kissing example "used a problem dependent trick", the bound $p(1-p) \le 1/4$, and that Slutsky's theorem gives the plug-in interval instead. The trick works for Bernoulli data because $p$ lives in a bounded set. The Slutsky method is *systematic*: it works whenever the variance in the CLT is a continuous function of a consistently estimable parameter. "When we do plug in, Slutsky is going to be our friend." Sections 4.10 and 4.11 use it where no worst case exists.

### Where the plug-in interval is fragile

Three remarks qualify the theorem.

**It is never wider than the conservative interval.** Since $\bar X_n(1 - \bar X_n) \le \tfrac14$ for every sample (Lemma 4.3 applied to the number $\bar X_n$), the half-width of $\mathcal J_3$ is at most that of $\mathcal J_1$, so $\mathcal J_3 \subseteq \mathcal J_1$ always. The lecture says this directly: the conservative interval is "always wider".

**It collapses at the boundary.** If there are no successes, $\bar X_n = 0$, the half-width is 0 and $\mathcal J_3 = \{0\}$, which never contains a $p \in (0, 1)$. With $n = 20$ and $p = 0.03$ this happens with probability $0.97^{20} \approx 0.544$: more than half of all samples produce a useless interval. The asymptotic theorem is unaffected because $(1 - p)^n \to 0$ for each fixed $p$, but at a fixed $n$ the failure is severe for small $p$.

**Its accuracy depends on a derivative.** Asked in the lecture how large the error is at finite $n$, Rigollet points out that the plug-in step multiplies the pivot by a random factor $V_n$, and how much $V_n$ fluctuates depends on the slope of $x \mapsto 1/\sqrt{x(1-x)}$ near the true $p$. Near $p = \tfrac12$ that function is flat and small errors in $\bar X_n$ barely matter; near 0 or 1 it is steep, so small fluctuations of $\bar X_n$ cause large fluctuations of the half-width. This is the mechanism behind the poor small-$p$ coverage measured in Section 4.8.

> **Key idea: three remedies for an unknown in the half-width**
>
> (1) Bound it by its worst case: always valid in the limit, never narrower. (2) Solve the pivot inequality for the parameter: loses nothing, gives an interval with exactly the coverage of the pivot event. (3) Replace it by a consistent estimate and appeal to Slutsky: the simplest formula, and the most general method, but the most fragile in small samples.
## 4.8 Comparing the three intervals

### The election poll of Problem Set 1

Question 8(a) of Problem 3 asks for all three intervals in a large poll: $n = 10{,}000$ registered voters sampled at random with replacement, of whom a proportion $\hat p = 0.7341$ support one candidate.

> **Worked example 4.5: three intervals for one poll**
>
> Take $\alpha = 0.05$, $q = 1.96$, $n = 10{,}000$, so $\sqrt n = 100$ and $\bar X_n = 0.7341$.
>
> *Conservative.* Half-width $1.96/(2 \times 100) = 0.0098$. $\mathcal J_1 = [0.7243, 0.7439]$, length $0.0196$.
>
> *Plug-in.* $\bar X_n(1 - \bar X_n) = 0.7341 \times 0.2659 = 0.19520$, so $\sqrt{0.19520/10{,}000} = 0.0044181$ and the half-width is $1.96 \times 0.0044181 = 0.0086595$. $\mathcal J_3 = [0.72544, 0.74276]$, length $0.01732$.
>
> *Solving for $p$.* $c = 3.8416/10{,}000 = 0.00038416$. Midpoint $(0.7341 + 0.00019208)/1.00038416 \approx 0.73401$. Square root $\sqrt{0.00038416 \times 0.19520 + 0.00038416^2/4} = \sqrt{0.000075024} \approx 0.0086616$, divided by $1.00038416$: $0.0086583$. $\mathcal J_2 = [0.72535, 0.74267]$, length $0.01732$.
>
> With ten thousand observations, $\mathcal J_2$ and $\mathcal J_3$ agree to four decimals in length and differ in position only by about $0.0001$, the pull of $\mathcal J_2$'s centre toward $\tfrac12$. The conservative interval is longer by the factor $0.5/\sqrt{0.1952} \approx 1.13$, because $\hat p = 0.73$ is far enough from $\tfrac12$ for the bound $p(1 - p) \le \tfrac14$ to be loose. All three exclude 0.5 by a wide margin.

This is the message the lecture wants the problem set to deliver: Rigollet asks whether it makes "a huge difference numerically" to solve the quadratic, to bound $p(1 - p)$, or to plug in $\hat p$. For large $n$ the answer is no. The interesting differences appear when $n$ is small or $p$ is near 0 or 1, and to see them we must leave asymptotics behind.

### Exact coverage

For Bernoulli data the coverage at a finite $n$ can be computed exactly, with no simulation. The number of successes $K = n\bar X_n$ is Binomial$(n, p)$, taking the value $k$ with probability $\binom nk p^k(1 - p)^{n - k}$. Each of our intervals is a function of $K$ alone, say $\mathcal J(k)$ when $K = k$. Then

$$
\mathbb{P}_p(\mathcal J \ni p) = \sum_{k = 0}^{n} \binom nk p^k(1 - p)^{n - k}\,\mathbf 1\{p \in \mathcal J(k)\},
$$

where $\mathbf 1\{\cdot\}$ is 1 if the condition holds and 0 otherwise. As $p$ moves, the binomial weights move smoothly, but the set of $k$ whose intervals contain $p$ changes abruptly whenever $p$ crosses an endpoint of some $\mathcal J(k)$. The coverage is therefore a jagged, saw-tooth function of $p$.

Here is the exact coverage at $n = 40$, $\alpha = 0.05$, for the three asymptotic intervals and for the Hoeffding interval of Section 4.5.

| True $p$ | Conservative $\mathcal J_1$ | Solve for $p$, $\mathcal J_2$ | Plug-in $\mathcal J_3$ | Hoeffding $\mathcal J_{\mathrm H}$ |
|---|---|---|---|---|
| 0.05 | 0.9999 | 0.9520 | 0.8681 | 1.0000 |
| 0.10 | 0.9985 | 0.9433 | 0.9145 | 0.9999 |
| 0.15 | 0.9957 | 0.9580 | 0.9394 | 0.9996 |
| 0.20 | 0.9906 | 0.9283 | 0.9047 | 0.9990 |
| 0.30 | 0.9766 | 0.9443 | 0.9299 | 0.9970 |
| 0.50 | 0.9615 | 0.9615 | 0.9193 | 0.9936 |

(The "1.0000" for Hoeffding at $p = 0.05$ is a rounded value above 0.99995, not exactly 1.) Scanning $p$ over the grid $0.010, 0.011, \ldots, 0.990$ gives the worst cases at $n = 40$: about $0.9425$ for $\mathcal J_1$ (near $p = 0.5$), about $0.9047$ for $\mathcal J_2$ (at $p = 0.013$ and, by symmetry, $p = 0.987$), and about $0.331$ for $\mathcal J_3$ (at the ends of the grid, $p = 0.01$ and $p = 0.99$).

<!-- visual:f4-3 -->

The figure plots these coverage functions over all $p \in (0, 1)$ at $n = 40$, one panel per interval, with a horizontal line at 0.95. Look for three things. The conservative curve stays high, coming down to the 0.95 line (and, because of discreteness, slightly below it) only near $p = \tfrac12$, where the worst-case bound is tight. The curve for solving for $p$ oscillates around 0.95 across the whole range. The plug-in curve oscillates *below* 0.95 for most $p$ and plunges toward 0 near the edges, exactly where the plug-in interval often collapses to a point.

Several lessons follow.

- **Asymptotic level is not finite-sample level.** Even the conservative interval, whose asymptotic coverage is at least 95% for every $p$, dips slightly below 95% at $n = 40$ (to about 0.9425) because the binomial is discrete. Only the Hoeffding interval is guaranteed at every $n$, and the table shows it honouring the guarantee with plenty to spare.
- **Solving beats plugging in.** Both $\mathcal J_2$ and $\mathcal J_3$ are justified by the same CLT, but $\mathcal J_2$ uses the exact variance $p(1 - p)$ of the pivot at the candidate value of $p$, while $\mathcal J_3$ uses an estimate of it, adding a second source of error. The table shows the consequence: $\mathcal J_2$ oscillates around 95% (its worst value on the grid is about 0.905), while $\mathcal J_3$ is systematically lower, and far lower near the edges.
- **Edges are hard.** Every asymptotic method struggles when $np$ is small, because the binomial is then far from Gaussian (Chapter 2, interactive i2-2).

The interactive below lets you explore coverage for any $n$, $\alpha$ and method.

<!-- visual:i4-2 -->

Start at the defaults ($n = 40$, $\alpha = 0.05$, readout at $p = 0.2$) and confirm the table row: 0.9906, 0.9283, 0.9047 and 0.9990. Then raise $n$ to 400: the curves for solving and for plugging in tighten around 0.95 in the middle of the range (0.9476 and 0.9460 at $p = 0.2$), the plug-in curve still sags near the edges, and the conservative curve settles onto its limit $2\Phi(q_{\alpha/2}/(2\sqrt{p(1-p)})) - 1$ from Theorem 4.4 (0.9853 at $p = 0.2$, against the limit 0.9857), touching 0.95 only at $p = \tfrac12$. Finally switch on the length panel, which shows the average length of each interval: the price of the conservative and Hoeffding guarantees is visible as extra length, and it is largest relative to the other intervals when $p$ is near 0 or 1.

### Which interval should you use?

The lecture gives no universal answer ("of course, the short answer is no") but a way to think. The conservative interval loses only the CLT's approximation error and is "always wider" than the plug-in one. The plug-in interval adds a second asymptotic step through Slutsky and is a little narrower, so you "feel like you're a little more... you have a more precise answer". If you need to be "super-conservative", bound $p(1 - p)$; if even more, use Hoeffding and do not rely on asymptotics at all, at the price of a wider interval. The choice "depends on how comfortable and how critical it is for you to put valid error bars". The exact-coverage computations add one practical rule the lecture does not state: when $n$ is moderate and $p$ may be near 0 or 1, prefer solving for $p$ to plugging in.

## 4.9 How many observations?

Intervals can be planned before any data are collected. Question 8(b) of Problem 3 asks for the smallest sample size that guarantees an interval of length at most $0.05$, not depending on the unknown $p$, with approximate probability at least 95%.

Among the three CLT intervals only the conservative one has a length that does not depend on the data or on $p$ (the Hoeffding interval also has a fixed length, but it is not a CLT interval and is treated below): $\mathcal J_1$ has length $2 \times q_{\alpha/2}/(2\sqrt n) = q_{\alpha/2}/\sqrt n$. (The lengths of $\mathcal J_2$ and $\mathcal J_3$ depend on $\bar X_n$, so they cannot be guaranteed in advance; their worst case over $\bar X_n$ is, for $\mathcal J_3$, exactly the length of $\mathcal J_1$.)

> **Worked example 4.6: planning a survey**
>
> Requirement: length $q_{\alpha/2}/\sqrt n \le L$ with $L = 0.05$ and $q_{\alpha/2} = 1.96$. Rearranging, $\sqrt n \ge 1.96/0.05 = 39.2$, so $n \ge 39.2^2 = 1536.64$. Since $n$ is a whole number, the minimal sample size is $n = 1537$.
>
> With the precise quantile $1.959964$ the bound is $1536.58$, and the answer is still 1537.
>
> In terms of the margin of error $m = L/2$, the rule is $n \ge (q_{\alpha/2}/(2m))^2$. The familiar "margin of error 3 points at 95%" of opinion polls corresponds to $n \ge (1.96/0.06)^2 \approx 1067.1$, that is about 1,068 respondents, which is why so many national polls interview a little over a thousand people.

The table shows how the requirement scales. "Hoeffding" uses $\sqrt{\log(2/\alpha)/(2n)} \le m$, that is $n \ge \log(2/\alpha)/(2m^2)$, for a guarantee at every $n$.

| Margin $m$ (95%) | CLT, conservative: $n \ge (0.98/m)^2$ | Hoeffding: $n \ge \log(40)/(2m^2)$ |
|---|---|---|
| 0.05 | 385 | 738 |
| 0.03 | 1068 | 2050 |
| 0.025 | 1537 | 2952 |
| 0.01 | 9604 | 18445 |

Two features deserve emphasis. First, **halving the margin quadruples the sample**, because the length shrinks like $1/\sqrt n$. Going from three points to one point costs nine times as many interviews. Second, **the population size does not appear**. A poll of 1,068 people has the same margin of error in a town of 50,000 as in a country of 300 million. This follows from the model: sampling *with replacement* from the population gives exactly i.i.d. Bernoulli$(p)$ observations, whatever the population size. (Sampling without replacement from a small population changes the variance by a correction factor, which the course does not treat.)

A priori knowledge reduces the requirement as in Section 4.5: if $p \le 0.3$ is known, the length becomes $2q_{\alpha/2}\sqrt{0.21}/\sqrt n$, and $L = 0.05$ needs $n \ge 0.21\,(2 \times 1.96/0.05)^2 = 1290.78$, so 1291 instead of 1537.

> **Warning: what sample-size planning assumes**
>
> The calculation guarantees the *statistical* error of a random sample. It says nothing about non-response, people who answer untruthfully, or a sampling frame that misses part of the population. These *biases* do not shrink as $n$ grows, and in real polls they are often larger than the margin of error.

## 4.10 Poisson counts

### The model and the pivot

Problem 3 of Problem Set 2 carries the recipe to counts. Let $X_1, \ldots, X_n$ be i.i.d. Poisson with parameter $\lambda > 0$: $\mathbb{P}(X = k) = e^{-\lambda}\lambda^k/k!$ for $k = 0, 1, 2, \ldots$ Typical data are numbers of events in equal units of time or space: typing errors per page, emergency calls per hour, decays of a radioactive sample per second. For the Poisson distribution $\mathbb{E}[X] = \lambda$ and $\mathrm{Var}(X) = \lambda$ (the mean equals the variance), so the CLT reads

$$
\sqrt{\frac{n}{\lambda}}\,\big(\bar X_n - \lambda\big) \xrightarrow[n \to \infty]{(d)} \mathcal N(0, 1) .
$$

This answers Question 1 of the problem: the sequences $a_n = \sqrt{n/\lambda}$ and $b_n = \lambda$ make $a_n(\bar X_n - b_n)$ converge to a standard Gaussian. Exactly as in Theorem 4.2, the interval

$$
\mathcal I = \Big[\bar X_n - q_{\alpha/2}\sqrt{\frac{\lambda}{n}},\ \bar X_n + q_{\alpha/2}\sqrt{\frac{\lambda}{n}}\Big]
$$

satisfies $\mathbb{P}_\lambda(\mathcal I \ni \lambda) \to 1 - \alpha$, and with $q_{\alpha/2} = 1.96$ we get the limit $0.95$ of Question 3. Once again the endpoints contain the unknown.

### No worst case, two remedies

The conservative trick is unavailable. Rigollet makes the point in the lecture for the exponential model, and it applies equally here: the parameter "takes any value between 0 and infinity, so we didn't have such a trick", because $\lambda$, unlike $p(1-p)$, has no upper bound. (If an upper bound $\lambda \le \lambda_{\max}$ were known from outside the data, one could use it, as in Section 4.5.) The other two remedies work.

**Plug-in.** Replace $\lambda$ by $\bar X_n$ in the half-width:

$$
\mathcal J_{\mathrm{plug}} = \Big[\bar X_n - q_{\alpha/2}\sqrt{\frac{\bar X_n}{n}},\ \bar X_n + q_{\alpha/2}\sqrt{\frac{\bar X_n}{n}}\Big] .
$$

The proof is that of Theorem 4.6 with $V_n = \sqrt{\lambda/\bar X_n}$, which tends to 1 in probability by the LLN and the continuous mapping theorem, since $\lambda > 0$; the bad event $\bar X_n = 0$ has probability $e^{-n\lambda} \to 0$.

**Solve for $\lambda$.** Question 4 asks for an interval "not necessarily centered around $\bar X_n$", which is precisely what solving produces. With $c = q_{\alpha/2}^2/n$:

$$
\begin{aligned}
|\bar X_n - \lambda| \le q_{\alpha/2}\sqrt{\lambda/n}
&\iff (\bar X_n - \lambda)^2 \le c\,\lambda \\
&\iff \lambda^2 - (2\bar X_n + c)\,\lambda + \bar X_n^2 \le 0 .
\end{aligned}
$$

The discriminant is $(2\bar X_n + c)^2 - 4\bar X_n^2 = 4c\bar X_n + c^2 > 0$, and dividing the roots by 2 as before,

$$
\mathcal J_{\mathrm{solve}} = \Big[\bar X_n + \frac c2 - \sqrt{c\,\bar X_n + \frac{c^2}{4}},\ \bar X_n + \frac c2 + \sqrt{c\,\bar X_n + \frac{c^2}{4}}\Big] .
$$

The lower endpoint is non-negative: squaring the non-negative quantities, $(\bar X_n + c/2)^2 \ge c\bar X_n + c^2/4$ reduces to $\bar X_n^2 \ge 0$. The centre $\bar X_n + c/2$ is shifted *up*, and the interval is longer on the right than on the left of $\bar X_n$. This asymmetry is correct: a Poisson variable with larger $\lambda$ also has a larger spread, so large values of $\lambda$ are harder to rule out than small ones.

> **Worked example 4.7: typing errors**
>
> A proofreader counts the typing errors on $n = 50$ randomly chosen pages of a long manuscript and finds 110 errors in total, so $\bar X_{50} = 2.2$ errors per page. Model the counts as i.i.d. Poisson$(\lambda)$.
>
> *Plug-in.* $\sqrt{2.2/50} = \sqrt{0.044} \approx 0.20976$, half-width $1.96 \times 0.20976 \approx 0.4111$, so $\mathcal J_{\mathrm{plug}} = [1.789, 2.611]$.
>
> *Solve for $\lambda$.* $c = 3.8416/50 = 0.076832$, so the centre is $2.2 + 0.038416 = 2.238416$. Under the root: $0.076832 \times 2.2 + 0.076832^2/4 = 0.169030 + 0.001476 = 0.170506$, whose square root is $0.41292$. So $\mathcal J_{\mathrm{solve}} = [1.8255, 2.6513]$.
>
> Check: $\lambda = 1.8255$ gives $|2.2 - 1.8255| = 0.3745$ and $1.96\sqrt{1.8255/50} = 1.96 \times 0.19108 = 0.3745$, so the endpoint sits exactly on the boundary of the pivot inequality, as it must.
>
> The two intervals have almost the same length ($0.822$ and $0.826$); the solved one is shifted right by about $0.04$, roughly $c/2$.

Is the Poisson model sensible for typing errors? It requires the pages to be alike in length and difficulty, errors to occur independently, and the rate to be constant across the manuscript. A useful check, which the model itself suggests, is that the sample variance of the counts should be close to their mean, since for a Poisson the two coincide. If the variance is much larger, the counts are "overdispersed" and the Poisson interval will be too short.

## 4.11 The uniform model: an interval from the maximum

### A different kind of pivot

Problem 4 of Problem Set 2 leaves the Gaussian world altogether. Let $X_1, \ldots, X_n$ be i.i.d. uniform on $[0, \theta]$ with unknown $\theta > 0$, and let $M_n = \max_{i} X_i$ be the largest observation. Chapter 3 (Section 3.8) studied $M_n$ as an estimator: it can never exceed $\theta$, its cdf is

$$
\mathbb{P}_\theta(M_n \le m) = \Big(\frac m\theta\Big)^n \qquad \text{for } 0 \le m \le \theta,
$$

because $M_n \le m$ means every one of the $n$ independent observations is at most $m$, each with probability $m/\theta$. Its errors are of order $1/n$ rather than $1/\sqrt n$, and the CLT is not the right tool. We follow the four questions of the problem.

**Question 1: $M_n$ is consistent.** Let $0 < \varepsilon < \theta$. Since $M_n \le \theta$ always, $|M_n - \theta| > \varepsilon$ means $M_n < \theta - \varepsilon$, so

$$
\mathbb{P}_\theta(|M_n - \theta| > \varepsilon) = \Big(\frac{\theta - \varepsilon}{\theta}\Big)^n = \Big(1 - \frac\varepsilon\theta\Big)^n \xrightarrow[n \to \infty]{} 0,
$$

because $0 < 1 - \varepsilon/\theta < 1$. (For $\varepsilon \ge \theta$ the probability is already 0.) So $M_n \to \theta$ in probability.

**Question 2: the rescaled error has an exponential limit.** Let $Y_n = n(1 - M_n/\theta)$, the relative shortfall of the maximum, magnified by $n$. Since $0 \le M_n \le \theta$, $Y_n$ takes values in $[0, n]$. For $0 \le t \le n$,

$$
\begin{aligned}
\mathbb{P}_\theta(Y_n \le t) &= \mathbb{P}_\theta\Big(1 - \frac{M_n}{\theta} \le \frac tn\Big) = \mathbb{P}_\theta\Big(M_n \ge \theta\Big(1 - \frac tn\Big)\Big) \\
&= 1 - \Big(1 - \frac tn\Big)^n .
\end{aligned}
$$

The last step uses the cdf of $M_n$ at $m = \theta(1 - t/n) \in [0, \theta]$, and the fact that $M_n$ has a density, so $\mathbb{P}(M_n \ge m) = 1 - \mathbb{P}(M_n \le m)$. For $t > n$ the cdf is 1 and for $t < 0$ it is 0. Notice that the answer *does not involve $\theta$*: $Y_n$ is an exact pivot.

As $n \to \infty$ with $t \ge 0$ fixed, $(1 - t/n)^n \to e^{-t}$. (Take logarithms: $n\log(1 - t/n) = -t \cdot \frac{\log(1 - t/n)}{-t/n} \to -t$, since $\log(1 + x)/x \to 1$ as $x \to 0$.) Therefore

$$
\mathbb{P}_\theta(Y_n \le t) \xrightarrow[n \to \infty]{} 1 - e^{-t} \quad (t \ge 0), \qquad \text{that is,}\quad n\Big(1 - \frac{M_n}{\theta}\Big) \xrightarrow[n \to \infty]{(d)} \mathrm{Exp}(1) .
$$

This is the remark that opens the video of the lecture on the CLT and the delta method: had a limit theorem produced an exponential instead of a Gaussian, Rigollet says, we would simply have used the quantiles of the exponential distribution in the same way.

**Question 3: the interval.** The hint is "$\theta \ge M_n$", so the interval should start at $M_n$. For $0 < t < n$, rearrange the event $Y_n \le t$:

$$
Y_n \le t \iff 1 - \frac tn \le \frac{M_n}{\theta} \iff \theta \le \frac{M_n}{1 - t/n} .
$$

(Multiply by $\theta > 0$ and divide by the positive number $1 - t/n$.) Together with the sure fact $\theta \ge M_n$,

$$
\mathbb{P}_\theta\Big(\theta \in \Big[M_n,\ \frac{M_n}{1 - t/n}\Big]\Big) = \mathbb{P}_\theta(Y_n \le t) = 1 - \Big(1 - \frac tn\Big)^n \longrightarrow 1 - e^{-t} .
$$

To make the limit $0.95$, solve $e^{-t} = 0.05$: $t = \log 20 \approx 2.9957$. The interval in the form $[M_n, M_n + c]$ that the problem asks for has

$$
c = \frac{M_n}{1 - t/n} - M_n = M_n\,\frac{t/n}{1 - t/n} = \frac{M_n \log 20}{n - \log 20}, \qquad n \ge 3 .
$$

Note that $c$ is a statistic: it depends on the data through $M_n$, but not on $\theta$.

### Better than asymptotic: exact level

Because the cdf of $Y_n$ is known *exactly*, we need not take a limit at all. Two consequences, both beyond what the problem asks:

- **The asymptotic interval is in fact valid at every $n \ge 3$.** Since $\log(1 - x) \le -x$ for $0 \le x < 1$, we have $(1 - t/n)^n \le e^{-t}$, so the exact coverage $1 - (1 - t/n)^n$ is at least $1 - e^{-t} = 0.95$. The interval $[M_n, M_n/(1 - \log 20/n)]$ has *exact* level 95%. Its coverage is $0.9897$ at $n = 5$, $0.9716$ at $n = 10$, $0.9610$ at $n = 20$, decreasing to $0.95$.
- **An interval with coverage exactly $1 - \alpha$.** Choose $t_n$ with $(1 - t_n/n)^n = \alpha$, that is $1 - t_n/n = \alpha^{1/n}$. Then $M_n/(1 - t_n/n) = M_n\alpha^{-1/n}$ and

$$
\mathbb{P}_\theta\big(\theta \in [M_n,\ \alpha^{-1/n}M_n]\big) = 1 - \alpha \qquad \text{for every } n \ge 1 \text{ and every } \theta > 0 .
$$

It is shorter than the asymptotic interval: with $x = \log(1/\alpha)/n$, the two upper endpoints are $M_ne^{x}$ and $M_n/(1 - x)$, and $e^{x} \le 1/(1 - x)$ for $0 \le x < 1$ because $e^{-x} \ge 1 - x$.

**Question 4: $M_n$ is biased.** From Chapter 3, $\mathbb{E}_\theta[M_n] = n\theta/(n + 1) < \theta$, so the bias is $-\theta/(n + 1)$: $M_n$ systematically underestimates $\theta$. The interval reflects this: it lies entirely *above* $M_n$. A confidence interval need not be centred at an estimator, and here centring at $M_n$ would waste half of the interval on values that are impossible.

> **Worked example 4.8: the longest wait**
>
> A commuter believes that her waiting time for a bus is uniform on $[0, \theta]$ minutes, with $\theta$ the (unknown) longest possible wait. Over $n = 25$ independent mornings her longest wait was $M_{25} = 7.8$ minutes.
>
> *Asymptotic recipe.* $t = \log 20 = 2.9957$, so $1 - t/n = 1 - 0.11983 = 0.88017$ and the upper endpoint is $7.8/0.88017 \approx 8.862$. The interval is $[7.8, 8.862]$, that is $c \approx 1.062$ minutes. Its exact coverage at $n = 25$ is $1 - 0.88017^{25} \approx 0.9589$.
>
> *Exact recipe.* $20^{1/25} = e^{2.9957/25} = e^{0.11983} \approx 1.1273$, so the upper endpoint is $7.8 \times 1.1273 \approx 8.793$. The interval $[7.8, 8.793]$ has coverage exactly 0.95 and is about $0.07$ minutes shorter.
>
> The unbiased estimator of Chapter 3, $\frac{n + 1}{n}M_n = 1.04 \times 7.8 = 8.112$, lies inside both intervals. The length is about one minute after only 25 observations, much shorter than a CLT interval based on $2\bar X_n$ would be: the maximum carries far more information about the end of the support than the average does.

<!-- visual:f4-4 -->

The figure compares the exact cdf of $Y_n = n(1 - M_n/\theta)$, namely $1 - (1 - t/n)^n$ on $[0, n]$, for $n = 5$ and $n = 20$ with the limiting exponential cdf $1 - e^{-t}$. The vertical line is at $t = \log 20$. Notice that both finite-$n$ curves lie *above* the exponential curve, which is the picture of the inequality $(1 - t/n)^n \le e^{-t}$: the asymptotic interval over-covers at every $n$. The heights at $t = \log 20$ are about 0.990, 0.961 and 0.950.

## 4.12 The pattern behind every construction

Every interval in this chapter came from the same four moves.

1. **Pick an estimator** of the parameter: $\bar X_n$ for $p$ and $\lambda$, $M_n$ for $\theta$.
2. **Find a pivot**: a function of the estimator and the parameter whose distribution, exactly or in the limit, is known and free of unknowns. The CLT gives a Gaussian limit for averages after centring and scaling; the uniform maximum gives an exponential limit (or an exact distribution).
3. **Fix quantiles** of the pivot's distribution so that the event "pivot between the quantiles" has probability $1 - \alpha$, exactly or in the limit.
4. **Turn the event into a statement about the parameter** with data-only endpoints: rearrange directly if you can, bound the unknown by its worst case, solve the inequality, or plug in a consistent estimate and appeal to Slutsky.

| Model | Pivot | Its distribution | Interval (95%) | Level |
|---|---|---|---|---|
| $\mathcal N(\mu, \sigma^2)$, $\sigma$ known | $\sqrt n(\bar X_n - \mu)/\sigma$ | $\mathcal N(0, 1)$ exactly | $\bar X_n \pm 1.96\,\sigma/\sqrt n$ | exact |
| Bernoulli, worst case | $\sqrt n(\bar X_n - p)/\sqrt{p(1 - p)}$ | $\to \mathcal N(0, 1)$ | $\bar X_n \pm 0.98/\sqrt n$ | asymptotic, at least 95% |
| Bernoulli, solve | same | $\to \mathcal N(0, 1)$ | $\mathcal J_2$ of Section 4.6 | asymptotic |
| Bernoulli, plug-in | $\sqrt n(\bar X_n - p)/\sqrt{\bar X_n(1 - \bar X_n)}$ | $\to \mathcal N(0, 1)$ by Slutsky | $\bar X_n \pm 1.96\sqrt{\bar X_n(1 - \bar X_n)/n}$ | asymptotic |
| Bernoulli, Hoeffding | $\lvert\bar X_n - p\rvert$ | tail bound $2e^{-2n\varepsilon^2}$ | $\bar X_n \pm \sqrt{\log 40/(2n)}$ | exact, at least 95% |
| Poisson | $\sqrt{n/\lambda}\,(\bar X_n - \lambda)$ | $\to \mathcal N(0, 1)$ | plug-in or solve, Section 4.10 | asymptotic |
| Exponential (Chapter 2) | $\sqrt n(\hat\lambda - \lambda)/\lambda$ | $\to \mathcal N(0, 1)$ by the delta method | $\hat\lambda(1 \pm 1.96/\sqrt n)^{-1}$ or $\hat\lambda \pm 1.96\hat\lambda/\sqrt n$ | asymptotic |
| Uniform $[0, \theta]$ | $n(1 - M_n/\theta)$ | $\to \mathrm{Exp}(1)$; exact cdf $1 - (1 - t/n)^n$ | $[M_n, 20^{1/n}M_n]$ | exact |

In the exponential row, the first interval is the slides' "solve for $\lambda$" interval $[\hat\lambda(1 + q/\sqrt n)^{-1}, \hat\lambda(1 - q/\sqrt n)^{-1}]$ and the second is the Slutsky interval; Chapter 2 (Section 2.10) derives both. Later chapters supply new pivots: the maximum likelihood estimator is asymptotically Gaussian with a variance given by the Fisher information (Chapter 6), and plugging in an estimate of that variance, justified once more by Slutsky's theorem, gives intervals for essentially any regular parametric model.

> **Warning: what a confidence interval cannot do**
>
> Every guarantee in this chapter is conditional on the model. If the observations are not independent (a poll that interviews whole households), not identically distributed (typing errors concentrated in one chapter), or not from the assumed family (overdispersed counts treated as Poisson), the stated level can be badly wrong, and no amount of data repairs it. The interval quantifies sampling error within the model, nothing else.
## 4.13 Exercises

Unless stated otherwise, $\alpha = 0.05$ and $q_{\alpha/2} = 1.96$; $\mathcal J_1$, $\mathcal J_2$, $\mathcal J_3$ and $\mathcal J_{\mathrm H}$ are the conservative, solved, plug-in and Hoeffding intervals for a Bernoulli proportion.

1. **(Concept)** A survey of $n = 1000$ people produces the 95% plug-in interval $[0.41, 0.47]$ for the proportion $p$ who own a bicycle. True or false, with a reason: (a) $\mathbb{P}(0.41 \le p \le 0.47) = 0.95$. (b) If the survey were repeated many times, about 95% of the intervals produced would contain $p$. (c) Since 0.5 is not in the interval, $p < 0.5$ for certain. (d) A 99% interval computed from the same data, by the same method, is longer and contains $[0.41, 0.47]$. (e) The true $p$ varies from one survey to the next.
2. **(Concept)** For i.i.d. $\mathrm{Ber}(p)$ data, decide which of the following are confidence intervals of level 95% (exact or asymptotic), in the sense of Definition 4.1. (a) $[0, 1]$. (b) $\bar X_n \pm 1.96\sqrt{p(1 - p)/n}$. (c) $[\bar X_n - 0.5, \bar X_n + 0.5]$; for which $n$ does Hoeffding's inequality guarantee exact level 95%? (d) The single point $\{\bar X_n\}$.
3. **(Computation)** (a) Use Lemma 4.1 to compute $\mathbb{P}(|Z| \le 1)$, $\mathbb{P}(|Z| \le 2)$ and $\mathbb{P}(|Z| \le 1.645)$, given $\Phi(1) = 0.8413$, $\Phi(2) = 0.97725$ and $\Phi(1.645) = 0.95$. (b) By what factor does the half-width of $\mathcal J_1$ grow when the level is raised from 95% to 99%? From 90% to 95%?
4. **(Computation)** (Adapted from Problem Set 1.) In a poll of $n = 2500$ voters, 1150 support a proposal. Compute $\mathcal J_1$, $\mathcal J_2$, $\mathcal J_3$ and $\mathcal J_{\mathrm H}$ and their lengths. Does any of them contain 0.5?
5. **(Computation)** (Adapted from Problem Set 1.) It is known from past years that the pass rate $p$ of a driving test lies in $[0.6, 0.9]$. This year $n = 400$ candidates are sampled and $\bar X_n = 0.75$. (a) What is the smallest constant $v$ such that $p(1 - p) \le v$ for all $p$ in the known range? (b) Give the resulting interval and compare its half-width with that of $\mathcal J_1$. (c) What would $v$ be if the range were only known to be $[0.1, 0.9]$?
6. **(Computation)** An inspector examines $n = 20$ welds and finds no defects. Compute $\mathcal J_1$, $\mathcal J_2$, $\mathcal J_3$ and $\mathcal J_{\mathrm H}$. Which of them are sensible, and why may an interval that sticks out below 0 be cut at 0 without losing coverage?
7. **(Proof)** Prove, for every sample: (a) $\mathcal J_3 \subseteq \mathcal J_1$; (b) $\mathcal J_2 \subseteq [0, 1]$; (c) the midpoint of $\mathcal J_2$ lies between $\bar X_n$ and $\tfrac12$; (d) $\mathcal J_2$ computed with a larger quantile $q' > q$ contains $\mathcal J_2$ computed with $q$.
8. **(Computation)** Let $n = 20$ and $p = 0.1$. (a) List the plug-in intervals $\mathcal J_3$ for $k = 0, 1, \ldots, 7$ successes and decide which contain $0.1$. (b) Using the binomial probabilities, compute the exact coverage $\mathbb{P}_{0.1}(\mathcal J_3 \ni 0.1)$. (c) Repeat for $\mathcal J_2$. Comment.
9. **(Application)** (Adapted from Problem Set 1.) A pollster wants a 99% interval with margin of error at most $0.02$, whatever $p$. (a) How many respondents does the conservative interval require? (b) How many if it is known that $p \le 0.2$? (c) How many does the Hoeffding interval require, with no assumption on $p$?
10. **(Computation)** A road authority records the number of accidents per day on a stretch of motorway for $n = 40$ days and counts 92 accidents in total. Assuming i.i.d. Poisson$(\lambda)$ daily counts, give the 95% plug-in interval and the 95% interval obtained by solving for $\lambda$. Check one endpoint of the second interval against the pivot inequality.
11. **(Proof)** (Adapted from Problem Set 2.) Let $X_1, \ldots, X_n$ be i.i.d. Poisson$(\lambda)$, $\lambda > 0$. (a) Find sequences $a_n$, $b_n$ with $a_n(\bar X_n - b_n) \to \mathcal N(0, 1)$ in distribution. (b) Prove that the plug-in interval $\bar X_n \pm q_{\alpha/2}\sqrt{\bar X_n/n}$ has asymptotic level $1 - \alpha$. (c) Show that the interval obtained by solving for $\lambda$ always has a non-negative lower endpoint, and find it explicitly when $\bar X_n = 0$.
12. **(Computation)** Ten i.i.d. observations from the uniform distribution on $[0, \theta]$ have maximum $M_{10} = 4.6$. (a) Compute the 95% interval $[M_n, M_n/(1 - \log 20/n)]$ and its exact coverage. (b) Compute the exact-level interval $[M_n, 20^{1/n}M_n]$. (c) Give the unbiased estimate $\frac{n+1}{n}M_n$ and check that it lies in both intervals.
13. **(Proof)** (Adapted from Problem Set 2.) Let $X_1, \ldots, X_n$ be i.i.d. uniform on $[0, \theta]$ and $M_n = \max_i X_i$. (a) Show that $M_n/\theta$ has cdf $u^n$ on $[0, 1]$ whatever $\theta$ is. (b) For $0 < a < b \le 1$, show that $[M_n/b, M_n/a]$ contains $\theta$ with probability $b^n - a^n$. (c) Among such intervals with coverage exactly $1 - \alpha$, show that the shortest has $b = 1$, and identify it. (d) Is $M_n$ unbiased? Is it consistent?
14. **(Proof)** In the model of Worked example 4.1 ($\mathcal N(\mu, \sigma^2)$ with $\sigma$ known), consider intervals $[\bar X_n - a, \bar X_n + b]$ with $a, b$ constants and coverage exactly $1 - \alpha$. Prove that the shortest one is symmetric, $a = b = q_{\alpha/2}\sigma/\sqrt n$.
15. **(Application)** A survey of $n = 900$ residents estimates two proportions, support for the bike lane and support for a new park. (a) Show that if each of two intervals has level $1 - \alpha/2$, the probability that *both* contain their parameters is at least $1 - \alpha$, whatever the dependence between them. (b) Give the conservative half-width that makes both statements hold simultaneously with probability at least 95% (asymptotically), using $q_{0.0125} = 2.2414$. (c) Generalize to $m$ intervals.
16. **(Proof)** Show that for every fixed $n$, $\inf_{p \in (0, 1)}\mathbb{P}_p(\mathcal J_3 \ni p) = 0$, although $\mathcal J_3$ has asymptotic level 95%. Evaluate your bound at $n = 40$, $p = 0.01$. Contrast with $\mathcal J_{\mathrm H}$.
17. **(Application)** In a safety study, a rare side effect is observed in 0 of $n = 300$ patients. (a) Compute the upper endpoints of $\mathcal J_2$ and $\mathcal J_{\mathrm H}$. (b) Beyond the course: find the value $p_0$ such that observing no side effect has probability exactly 5% when $p = p_0$, and explain why values above $p_0$ are implausible. Compare $p_0$ with the "rule of three" $3/n$.

### Solutions

> **Solution 4.1**
>
> (a) False. After the data are in, $0.41$, $0.47$ and $p$ are fixed numbers; the statement is true or false, and its "probability" is 1 or 0. The 95% is a property of the procedure (Section 4.3).
>
> (b) True, approximately: this is the repeated-sampling meaning of the level. "Approximately" because the plug-in interval has *asymptotic* level 95%, so at $n = 1000$ the long-run frequency is close to, not exactly, 95%.
>
> (c) False. The procedure errs about 5% of the time, and we cannot know whether this is one of those times. The data are evidence against $p \ge 0.5$, not proof.
>
> (d) True. For the plug-in interval the half-width $q\sqrt{\bar X_n(1 - \bar X_n)/n}$ increases with $q$ and the centre does not move, so the 99% interval contains the 95% one. (The same holds for $\mathcal J_1$, and for $\mathcal J_2$ by Exercise 7(d).)
>
> (e) False. In the frequentist model $p$ is a fixed number; it is the interval that varies.

> **Solution 4.2**
>
> (a) Yes, of every level: $\mathbb{P}_p([0, 1] \ni p) = 1$ for all $p$, and its endpoints do not depend on $p$. It is a valid but useless confidence interval.
>
> (b) No. Its coverage tends to 95% (Theorem 4.2), but its endpoints contain the unknown $p$, so it cannot be computed. It fails the definition.
>
> (c) Yes, for $n$ large enough, and even with exact level. Hoeffding gives $\mathbb{P}_p(|\bar X_n - p| \ge 0.5) \le 2e^{-2n(0.5)^2} = 2e^{-n/2}$. This is at most $0.05$ when $e^{-n/2} \le 0.025$, that is $n \ge 2\log 40 \approx 7.38$. So for $n \ge 8$ the interval has exact level 95% (with no CLT approximation), though it is very long.
>
> (d) No, if $p \in (0, 1)$: $\bar X_n$ is a multiple of $1/n$, and $\mathbb{P}_p(\bar X_n = p) \le \max_k \binom nk p^k(1-p)^{n-k}$, which tends to 0 as $n$ grows (and is 0 when $np$ is not an integer). The coverage tends to 0, not to 95%.

> **Solution 4.3**
>
> (a) By Lemma 4.1, $\mathbb{P}(|Z| \le t) = 2\Phi(t) - 1$: $2(0.8413) - 1 = 0.6826$ (more precisely $0.6827$); $2(0.97725) - 1 = 0.9545$; $2(0.95) - 1 = 0.90$. So $\pm 1$ standard deviation holds about 68%, $\pm 2$ about 95.4%, and $\pm 1.645$ exactly 90%: $q_{0.05} = 1.645$ is the 90% quantile used for 90% intervals.
>
> (b) The half-width $q_{\alpha/2}/(2\sqrt n)$ is proportional to the quantile. From 95% to 99%: $2.576/1.960 \approx 1.314$, about 31% longer. From 90% to 95%: $1.960/1.645 \approx 1.191$, about 19% longer. Each extra "nine" of confidence costs length.

> **Solution 4.4**
>
> $\bar X_n = 1150/2500 = 0.46$, $\sqrt n = 50$.
>
> $\mathcal J_1$: half-width $1.96/100 = 0.0196$, interval $[0.4404, 0.4796]$, length $0.0392$.
>
> $\mathcal J_3$: $0.46 \times 0.54 = 0.2484$; $\sqrt{0.2484/2500} = \sqrt{0.00009936} = 0.0099679$; half-width $1.96 \times 0.0099679 = 0.019537$; interval $[0.4405, 0.4795]$, length $0.0391$.
>
> $\mathcal J_2$: $c = 3.8416/2500 = 0.00153664$. Midpoint $(0.46 + 0.00076832)/1.00153664 \approx 0.460061$. Root: $\sqrt{0.00153664 \times 0.2484 + 0.00153664^2/4} = \sqrt{0.00038170 + 0.00000059} \approx 0.019552$, divided by $1.00153664$: $0.019522$. Interval $[0.4405, 0.4796]$, length $0.0390$.
>
> $\mathcal J_{\mathrm H}$: $\sqrt{\log 40/5000} = \sqrt{0.00073778} \approx 0.02716$; interval $[0.4328, 0.4872]$, length $0.0543$.
>
> Because $\bar X_n = 0.46$ is close to $\tfrac12$, the three CLT intervals almost coincide: the bound $p(1-p) \le \tfrac14$ is nearly tight ($0.2484$ versus $0.25$). None of the four intervals contains 0.5; the Hoeffding interval comes closest, with upper end $0.4872$.

> **Solution 4.5**
>
> (a) On $[0.6, 0.9]$, all values are above $\tfrac12$, where $p(1 - p)$ is decreasing (its derivative $1 - 2p$ is negative). So the maximum is at the left end: $v = 0.6 \times 0.4 = 0.24$.
>
> (b) Half-width $1.96\sqrt{0.24}/\sqrt{400} = 1.96 \times 0.48990/20 \approx 0.04801$, interval $0.75 \pm 0.0480 = [0.7020, 0.7980]$. The conservative half-width is $1.96 \times 0.5/20 = 0.049$. The gain is only 2%, because $0.24$ is close to $0.25$.
>
> (c) $[0.1, 0.9]$ contains $\tfrac12$, so the maximum is $v = \tfrac14$ and nothing is gained. Prior knowledge helps only if it keeps $p$ away from $\tfrac12$.
>
> The asymptotic level of the interval in (b) is at least 95% for every $p$ in $[0.6, 0.9]$, by the proof of Theorem 4.4 with $\tfrac14$ replaced by $0.24$; nothing is guaranteed if the prior knowledge is wrong.

> **Solution 4.6**
>
> $\bar X_n = 0$, $n = 20$.
>
> $\mathcal J_1 = 0 \pm 1.96/(2\sqrt{20}) = 0 \pm 0.2191 = [-0.2191, 0.2191]$.
>
> $\mathcal J_2$: with $\bar X_n = 0$ the root is $\sqrt{c^2/4} = c/2$, so the interval is $[0, c/(1 + c)]$ with $c = 3.8416/20 = 0.19208$: $[0, 0.1611]$.
>
> $\mathcal J_3$: half-width $1.96\sqrt{0 \cdot 1/20} = 0$, so $\mathcal J_3 = \{0\}$.
>
> $\mathcal J_{\mathrm H} = 0 \pm \sqrt{\log 40/40} = 0 \pm 0.3037 = [-0.3037, 0.3037]$.
>
> $\mathcal J_3$ is not sensible: it claims certainty that $p = 0$ after only 20 welds, and it contains no $p \in (0, 1)$. $\mathcal J_2$, $\mathcal J_1$ and $\mathcal J_{\mathrm H}$ all give honest upper limits, the solved one being the shortest.
>
> Cutting at 0: since $p \in [0, 1]$ always, $p \in \mathcal J \iff p \in \mathcal J \cap [0, 1]$. The events are identical, so the coverage is identical, and the shorter interval $[0, 0.2191]$ (or $[0, 0.3037]$) is just as valid.

> **Solution 4.7**
>
> (a) Since $\bar X_n \in [0, 1]$, Lemma 4.3 gives $\bar X_n(1 - \bar X_n) \le \tfrac14$, so $q\sqrt{\bar X_n(1 - \bar X_n)/n} \le q/(2\sqrt n)$. Both intervals are centred at $\bar X_n$, and the one with the smaller half-width is contained in the other.
>
> (b) Shown in Section 4.6: the lower endpoint is $\ge 0$ iff $(\bar X_n + c/2)^2 \ge c\bar X_n(1 - \bar X_n) + c^2/4$ (both sides of the unsquared inequality are non-negative), iff $\bar X_n^2 + c\bar X_n \ge c\bar X_n - c\bar X_n^2$, iff $(1 + c)\bar X_n^2 \ge 0$. For the upper endpoint, put $Y = 1 - \bar X_n$; then $\bar X_n(1 - \bar X_n) = Y(1 - Y)$ and $1 - (\text{upper endpoint}) = \big(Y + c/2 - \sqrt{cY(1 - Y) + c^2/4}\big)/(1 + c)$, which is $\ge 0$ by the same computation with $Y$ in place of $\bar X_n$. Check: $(1 + c) - (\bar X_n + c/2) = Y + c/2$, so the identity holds.
>
> (c) The midpoint is $w\bar X_n + (1 - w)\tfrac12$ with $w = 1/(1 + c) \in (0, 1)$, a weighted average of $\bar X_n$ and $\tfrac12$, so it lies between them.
>
> (d) By Theorem 4.5, $p \in \mathcal J_2(q) \iff |\bar X_n - p| \le q\sqrt{p(1-p)/n}$. If $q < q'$, the right-hand side is at most $q'\sqrt{p(1-p)/n}$, so every $p$ in $\mathcal J_2(q)$ is in $\mathcal J_2(q')$.

> **Solution 4.8**
>
> (a) For $k$ successes, $\bar X_n = k/20$ and the half-width is $1.96\sqrt{(k/20)(1 - k/20)/20}$:
>
> | $k$ | $\mathcal J_3$ | contains 0.1? | $\mathcal J_2$ | contains 0.1? | $\mathbb{P}_{0.1}(K = k)$ |
> |---|---|---|---|---|---|
> | 0 | $\{0\}$ | no | $[0, 0.1611]$ | yes | 0.12158 |
> | 1 | $[-0.0455, 0.1455]$ | yes | $[0.0089, 0.2361]$ | yes | 0.27017 |
> | 2 | $[-0.0315, 0.2315]$ | yes | $[0.0279, 0.3010]$ | yes | 0.28518 |
> | 3 | $[-0.0065, 0.3065]$ | yes | $[0.0524, 0.3604]$ | yes | 0.19012 |
> | 4 | $[0.0247, 0.3753]$ | yes | $[0.0807, 0.4160]$ | yes | 0.08978 |
> | 5 | $[0.0602, 0.4398]$ | yes | $[0.1119, 0.4687]$ | no | 0.03192 |
> | 6 | $[0.0992, 0.5008]$ | yes | $[0.1455, 0.5190]$ | no | 0.00887 |
> | 7 | $[0.1410, 0.5590]$ | no | $[0.1812, 0.5671]$ | no | 0.00197 |
>
> For $k \ge 7$ (for $\mathcal J_3$) and $k \ge 5$ (for $\mathcal J_2$) the lower endpoints only increase further, so no larger $k$ covers $0.1$.
>
> (b) $\mathbb{P}_{0.1}(\mathcal J_3 \ni 0.1) = 0.27017 + 0.28518 + 0.19012 + 0.08978 + 0.03192 + 0.00887 \approx 0.8760$.
>
> (c) $\mathbb{P}_{0.1}(\mathcal J_2 \ni 0.1) = 0.12158 + 0.27017 + 0.28518 + 0.19012 + 0.08978 \approx 0.9568$.
>
> The plug-in interval falls well short of 95%, largely because of the 12% chance of zero successes, where it collapses. The solved interval covers in that case and reaches 95.7%.

> **Solution 4.9**
>
> At 99%, $q_{0.005} = 2.576$ (more precisely $2.5758$).
>
> (a) Margin $q/(2\sqrt n) \le 0.02$ requires $n \ge (2.5758/0.04)^2 \approx 4146.8$, so $n = 4147$.
>
> (b) For $p \le 0.2$, $p(1 - p) \le 0.16$ (the function increases on $[0, \tfrac12]$). The margin $q\sqrt{0.16/n} \le 0.02$ requires $n \ge 0.16\,(2.5758/0.02)^2 \approx 2654.0$; precisely $2653.96$, so $n = 2654$.
>
> (c) Hoeffding at $\alpha = 0.01$: $\sqrt{\log(200)/(2n)} \le 0.02$ requires $n \ge \log 200/(2 \times 0.0004) = 5.2983/0.0008 \approx 6622.9$, so $n = 6623$, valid at every $n$ without CLT approximation.

> **Solution 4.10**
>
> $\bar X_{40} = 92/40 = 2.3$.
>
> Plug-in: $\sqrt{2.3/40} = \sqrt{0.0575} \approx 0.23979$, half-width $1.96 \times 0.23979 \approx 0.4700$, interval $[1.830, 2.770]$.
>
> Solve: $c = 3.8416/40 = 0.09604$; centre $2.3 + 0.04802 = 2.34802$; root $\sqrt{0.09604 \times 2.3 + 0.09604^2/4} = \sqrt{0.220892 + 0.002306} = \sqrt{0.223198} \approx 0.47244$. Interval $[1.8756, 2.8205]$.
>
> Check at $\lambda = 2.8205$: $|2.3 - 2.8205| = 0.5205$ and $1.96\sqrt{2.8205/40} = 1.96 \times 0.26554 \approx 0.5205$. The endpoint satisfies the pivot inequality with equality.

> **Solution 4.11**
>
> (a) $\mathbb{E}[X] = \lambda$ and $\mathrm{Var}(X) = \lambda \in (0, \infty)$, so by the CLT $\sqrt n(\bar X_n - \lambda)/\sqrt\lambda \to \mathcal N(0, 1)$: take $a_n = \sqrt{n/\lambda}$, $b_n = \lambda$.
>
> (b) On $A_n = \{\bar X_n > 0\}$ write $W_n = \sqrt n(\bar X_n - \lambda)/\sqrt{\bar X_n} = Z_n V_n$ with $Z_n = \sqrt n(\bar X_n - \lambda)/\sqrt\lambda$ and $V_n = \sqrt{\lambda/\bar X_n}$; off $A_n$ put $V_n = 1$. The LLN gives $\bar X_n \to \lambda$ in probability; $x \mapsto \sqrt{\lambda/x}$ is continuous at $x = \lambda > 0$ with value 1, so by the continuous mapping theorem $V_n \to 1$ in probability (the event $A_n^c = \{\bar X_n = 0\}$ has probability $e^{-n\lambda} \to 0$). Slutsky: $W_n \to \mathcal N(0, 1)$. On $A_n$, $\lambda$ is in the plug-in interval iff $|W_n| \le q_{\alpha/2}$; off $A_n$ the interval is $\{0\}$, which misses $\lambda > 0$. So the coverage lies between $\mathbb{P}(|W_n| \le q_{\alpha/2}) - e^{-n\lambda}$ and $\mathbb{P}(|W_n| \le q_{\alpha/2})$, and both tend to $1 - \alpha$ by the squeeze argument of Theorem 4.2.
>
> (c) Lower endpoint $\bar X_n + c/2 - \sqrt{c\bar X_n + c^2/4}$. Both $\bar X_n + c/2$ and the root are non-negative, and $(\bar X_n + c/2)^2 - (c\bar X_n + c^2/4) = \bar X_n^2 \ge 0$, so the lower endpoint is $\ge 0$. If $\bar X_n = 0$, the interval is $[c/2 - c/2,\ c/2 + c/2] = [0, c] = [0, q_{\alpha/2}^2/n]$. For example with $n = 50$ days and no events, $[0, 0.0768]$.

> **Solution 4.12**
>
> (a) $\log 20 = 2.99573$, $1 - 2.99573/10 = 0.700427$, upper endpoint $4.6/0.700427 \approx 6.567$. Interval $[4.6, 6.567]$. Exact coverage $1 - 0.700427^{10} \approx 1 - 0.02842 = 0.9716$, above 95% as Section 4.11 predicts.
>
> (b) $20^{1/10} = e^{0.299573} \approx 1.34928$; upper endpoint $4.6 \times 1.34928 \approx 6.207$. Interval $[4.6, 6.207]$ with coverage exactly 95%, about $0.36$ shorter.
>
> (c) $\frac{11}{10} \times 4.6 = 5.06$, which lies in both intervals.

> **Solution 4.13**
>
> (a) For $0 \le u \le 1$, $\mathbb{P}_\theta(M_n/\theta \le u) = \mathbb{P}_\theta(M_n \le u\theta) = \prod_{i}\mathbb{P}_\theta(X_i \le u\theta) = u^n$, using independence and $\mathbb{P}(X_i \le u\theta) = u\theta/\theta = u$. The answer does not involve $\theta$, so $M_n/\theta$ is an exact pivot.
>
> (b) $\theta \in [M_n/b, M_n/a] \iff M_n/b \le \theta \le M_n/a \iff a \le M_n/\theta \le b$ (multiply by the positive numbers $a/\theta$ or $b/\theta$ and rearrange). By (a) and continuity, this has probability $b^n - a^n$.
>
> (c) The length is $M_n(1/a - 1/b)$; minimize $L = 1/a - 1/b$ subject to $b^n - a^n = 1 - \alpha$. The constraint defines $a = (b^n - (1 - \alpha))^{1/n}$ as a function of $b \in ((1 - \alpha)^{1/n}, 1]$, with $na^{n-1}a'(b) = nb^{n-1}$, so $a'(b) = b^{n-1}/a^{n-1}$. Then
>
> $\dfrac{dL}{db} = -\dfrac{a'(b)}{a^2} + \dfrac{1}{b^2} = -\dfrac{b^{n-1}}{a^{n+1}} + \dfrac{1}{b^2} = \dfrac{1}{b^2}\Big(1 - \Big(\dfrac ba\Big)^{n+1}\Big) < 0,$
>
> because $b > a$. So $L$ decreases in $b$ and the minimum is at $b = 1$, where $a = \alpha^{1/n}$: the shortest interval is $[M_n, \alpha^{-1/n}M_n]$, the exact interval of Section 4.11.
>
> (d) $\mathbb{E}_\theta[M_n] = \int_0^\theta m \cdot nm^{n-1}/\theta^n\,dm = n\theta/(n + 1) \ne \theta$: biased, with bias $-\theta/(n + 1)$. Consistent: $\mathbb{P}(|M_n - \theta| > \varepsilon) = (1 - \varepsilon/\theta)^n \to 0$ for $0 < \varepsilon < \theta$ (Section 4.11, Question 1).

> **Solution 4.14**
>
> Write $a = a'\sigma/\sqrt n$ and $b = b'\sigma/\sqrt n$. Then $\mu \in [\bar X_n - a, \bar X_n + b] \iff -b' \le Z_n \le a'$ with $Z_n = \sqrt n(\bar X_n - \mu)/\sigma \sim \mathcal N(0, 1)$, so the coverage is $\Phi(a') - \Phi(-b') = \Phi(a') + \Phi(b') - 1$ and we must minimize $a' + b'$ subject to $\Phi(a') + \Phi(b') = 2 - \alpha$.
>
> The constraint defines $b'$ as a decreasing function of $a'$, with $\varphi(b')\,db'/da' = -\varphi(a')$, where $\varphi$ is the standard Gaussian density. So $f(a') = a' + b'(a')$ has $f'(a') = 1 - \varphi(a')/\varphi(b')$.
>
> Since the coverage $1 - \alpha$ is positive, the interval $[-b', a']$ has positive length: $a' + b' > 0$. If $a' < b'$, then $-b' < a' < b'$, so $|a'| < b' = |b'|$, hence $\varphi(a') > \varphi(b')$ (the density decreases in $|x|$) and $f'(a') < 0$. If $a' > b'$, the same argument with roles swapped gives $f'(a') > 0$. So $f$ decreases until $a' = b'$ and increases afterwards; the minimum is at $a' = b'$, where $2\Phi(a') - 1 = 1 - \alpha$ gives $a' = q_{\alpha/2}$. Hence $a = b = q_{\alpha/2}\sigma/\sqrt n$.

> **Solution 4.15**
>
> (a) Let $A$ and $B$ be the events that the first and second intervals miss. Then $\mathbb{P}(A) \le \alpha/2$ and $\mathbb{P}(B) \le \alpha/2$, and the probability that at least one misses is $\mathbb{P}(A \cup B) \le \mathbb{P}(A) + \mathbb{P}(B) \le \alpha$ (the union bound, which needs no independence). So both cover with probability at least $1 - \alpha$. For asymptotic levels the same holds in the limit.
>
> (b) Each interval at level $97.5\%$ uses $q_{0.0125} = 2.2414$: half-width $2.2414/(2 \times 30) \approx 0.0374$ each, instead of $0.0327$.
>
> (c) For $m$ intervals, give each level $1 - \alpha/m$; the probability that all cover is at least $1 - m \cdot \alpha/m = 1 - \alpha$. This is the **Bonferroni correction**. For $m = 20$ and $\alpha = 0.05$ each interval needs level $0.9975$ (Worked example 4.2).

> **Solution 4.16**
>
> If there are no successes, $\mathcal J_3 = \{0\}$, which misses every $p \in (0, 1)$. So
>
> $\mathbb{P}_p(\mathcal J_3 \ni p) \le 1 - \mathbb{P}_p(\bar X_n = 0) = 1 - (1 - p)^n .$
>
> For fixed $n$, $(1 - p)^n \to 1$ as $p \to 0$, so the bound tends to 0 and $\inf_{p}\mathbb{P}_p(\mathcal J_3 \ni p) = 0$. At $n = 40$, $p = 0.01$: $1 - 0.99^{40} \approx 1 - 0.6690 = 0.3310$, and the exact coverage reported in Section 4.8 is $0.33098$, just below this bound: almost all the lost coverage comes from the samples with no successes.
>
> The asymptotic level is not contradicted: for each fixed $p$, $(1 - p)^n \to 0$, and the convergence of Theorem 4.6 takes over, but the $n$ needed grows without bound as $p \to 0$. By contrast, Hoeffding's bound holds for every $n$ and every $p$ simultaneously, so $\inf_p \mathbb{P}_p(\mathcal J_{\mathrm H} \ni p) \ge 1 - \alpha$ at every $n$.

> **Solution 4.17**
>
> (a) $c = 3.8416/300 = 0.012805$; with $\bar X_n = 0$, $\mathcal J_2 = [0, c/(1 + c)] = [0, 0.01264]$. $\mathcal J_{\mathrm H}$ has upper endpoint $\sqrt{\log 40/600} \approx 0.0784$.
>
> (b) $\mathbb{P}_p(\text{no side effect in 300}) = (1 - p)^{300}$. Setting it equal to $0.05$: $1 - p_0 = 0.05^{1/300} = e^{-2.99573/300} = e^{-0.0099858} \approx 0.990064$, so $p_0 \approx 0.00994$. For every $p > p_0$, the observed outcome (zero cases) would have probability below 5%, so such values are hard to reconcile with the data; the values $p \le p_0$ form a one-sided 95% upper bound computed from the exact binomial distribution rather than from the CLT. Since $\log 20 \approx 3$, $p_0 \approx 3/n = 0.01$: the "rule of three". The upper limit $0.0126$ of $\mathcal J_2$ is similar; the Hoeffding limit $0.078$ is about eight times $p_0$, the price of a guarantee that uses nothing but the boundedness of the data.

## 4.14 Summary

A confidence interval is a random interval, computed from the data alone, that contains the unknown parameter with probability at least $1 - \alpha$ for *every* value of the parameter, either at every sample size (exact level) or in the limit (asymptotic level). The probability describes the procedure under repeated sampling; a realized interval either contains the parameter or does not.

The construction always runs through a pivot. For averages the CLT provides one, $\sqrt n(\bar X_n - \mu)/\sigma \to \mathcal N(0, 1)$, and the event $|{\rm pivot}| \le q_{\alpha/2}$ has probability tending to $1 - \alpha$. The difficulty is that the variance usually involves the parameter. For Bernoulli data the course offers three remedies, and they behave differently in small samples.

- Definition 4.1: level $1 - \alpha$ means $\mathbb{P}_\theta(\mathcal I \ni \theta) \ge 1 - \alpha$ for all $\theta$; asymptotic level means this holds in the limit $n \to \infty$, pointwise in $\theta$; endpoints must not depend on $\theta$.
- Conservative: $\bar X_n \pm q_{\alpha/2}/(2\sqrt n)$, from $p(1 - p) \le \tfrac14$; limiting coverage $2\Phi(q_{\alpha/2}/(2\sqrt{p(1-p)})) - 1 \ge 1 - \alpha$. Hoeffding gives $\bar X_n \pm \sqrt{\log(2/\alpha)/(2n)}$, valid at every $n$ and about 39% longer at 95%.
- Solving the quadratic: $(1 + c)p^2 - (2\bar X_n + c)p + \bar X_n^2 \le 0$ with $c = q_{\alpha/2}^2/n$; same event as the pivot event, centre pulled toward $\tfrac12$, always inside $[0, 1]$, never degenerate.
- Plug-in: $\bar X_n \pm q_{\alpha/2}\sqrt{\bar X_n(1 - \bar X_n)/n}$, justified by the LLN, the continuous mapping theorem and Slutsky's theorem; the most general method, but it collapses when $\bar X_n \in \{0, 1\}$ and under-covers for small $np$.
- Sample size: a length $L$ guaranteed for every $p$ requires $n \ge (q_{\alpha/2}/L)^2$, for example 1537 for $L = 0.05$ at 95%; halving the margin quadruples $n$.
- Poisson: no worst case exists; plug in $\bar X_n$ for $\lambda$, or solve $(\bar X_n - \lambda)^2 \le c\lambda$.
- Uniform: $n(1 - M_n/\theta) \to \mathrm{Exp}(1)$, giving $[M_n, M_n/(1 - \log 20/n)]$; the exact distribution even gives the exact-level interval $[M_n, 20^{1/n}M_n]$, lying above the downward-biased $M_n$.

The next chapter turns from building intervals around given estimators to a principled way of finding estimators in the first place, maximum likelihood, and Chapter 6 will supply the asymptotic variance that turns any maximum likelihood estimator into a confidence interval by the same plug-in recipe.

## Sources

Primary course materials (MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Prof. Philippe Rigollet; [course page](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/)):

- Lecture slides "Chapter 2: Parametric inference", slides 9 to 11 ("Confidence intervals (1)" to "(3)"): Definition 4.1 (level and asymptotic level), the Bernoulli example with "Problem: I depends on p!", and the two solutions (replace $p(1-p)$ by $1/4$; replace $p$ by $\bar X_n$ and use Slutsky).
- Lecture slides "Chapter 1: Introduction", slides 25 to 27 and 39 to 43: the CLT interval and its conservative version for the kissing example, the Hoeffding interval, the "solve for $\lambda$" and Slutsky intervals for the exponential model, Slutsky's theorem and the closing remark on the "problem dependent trick".
- Lecture video transcript for the parametric-inference lecture (OCW static resource 7b67bd18…): the formal definition and its reading, rule of thumb CLT versus Hoeffding, the realized interval having probability 0 or 1, the two tricks, the comparison of methods (conservative, Slutsky, Hoeffding), Berry–Esseen and the slope remark.
- Lecture video transcript OCW C_W1adH-NVE (the CLT and delta-method lecture): exponential quantiles remark, pivotal distributions, the degree-two equation, the derivation of the Hoeffding interval and its comparison with the CLT, plug-in via Slutsky for the exponential model and the absence of a worst-case trick for $\lambda$.
- Lecture video transcript for the Bayesian statistics lecture (OCW static resource 603cda60…): the frequentist interpretation (Monday, Tuesday, …), the remark linking intervals and tests, and the 100,000-tests example; and slide 14 of "Lectures 17–18: Bayesian statistics" ("Bayesian confidence region" and "confidence interval" are distinct notions).
- Problem Set 1, Problem 3 ("A confidence interval for Bernoulli random variables"): followed question by question in Sections 4.4 to 4.9 (including the poll of Worked example 4.5 and the sample size of Worked example 4.6); adapted in Exercises 4, 5 and 9.
- Problem Set 2, Problems 3 and 4 ("A confidence interval for Poisson distributions", "… for uniform distributions"): followed in Sections 4.10 and 4.11; adapted in Exercises 11 and 13. No official solutions are in the course materials used; all solutions are the author's.

Author-created material: the proofs of Lemma 4.1, Theorems 4.2 and 4.4 to 4.6 and the uniform derivations are written for this chapter following the problem-set questions; the exact-coverage computations (Section 4.8, Exercises 8 and 16), the exact-level uniform interval and the observation that the asymptotic uniform interval over-covers at every $n$, Worked examples 4.1 to 4.4, 4.7 and 4.8, and Exercises 1 to 3, 6 to 8, 10, 12 and 14 to 17 are original.

Supplementary (beyond the course): E. B. Wilson, "Probable inference, the law of succession, and statistical inference", *Journal of the American Statistical Association* 22 (1927), for the name of the interval of Section 4.6; A. Agresti and B. A. Coull, "Approximate is better than 'exact' for interval estimation of binomial proportions", *The American Statistician* 52 (1998), for the "add two successes and two failures" reading; the Bonferroni correction and the rule of three (Exercises 15 and 17) are standard results.
