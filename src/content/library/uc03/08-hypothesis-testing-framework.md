## 8.1 Were the runners faster?

The Cherry Blossom Run is a ten-mile race held every year in Washington, D.C. In 2009 there were 14 974 participants, and their average running time was 103.5 minutes. A journalist wonders whether the runners were faster in 2012. Nobody is going to dig out all the 2012 finishing times. We pick $n$ runners from the 2012 race at random and record their times $X_1, \dots, X_n$. (This is the opening example of Lecture 5 in 18.650.)

Suppose the average of our sample comes out at 103.4 minutes. Is that evidence of a faster race? Probably not: a different random sample of runners could easily have averaged 104. What if it comes out at 100 minutes? That looks more convincing, but how much more? And how would the answer change if we had sampled 20 runners instead of 2000? Nothing in the data screams "yes" or "no". We need a rule that turns a sample into a decision, and we need to know how often the rule is wrong.

Chapter 4 faced a similar worry about an *estimate*, and answered it with a confidence interval, a range of plausible values. This chapter answers a different kind of question, a **yes-or-no question about the model**: is $\mathbb{E}[X_1] = 103.5$ or is $\mathbb{E}[X_1] < 103.5$? The tool is called a *statistical hypothesis test*. Hypothesis testing is the formal machinery behind phrases like "the drug works", "the coin is biased" and "the result is statistically significant". Its vocabulary is heavy: null and alternative, test statistic, rejection region, type I and type II errors, level, power, p-value. The course lecturer himself says that these are "a lot of definitions that you have to sink in", and that they are only simple probabilities with names attached. We will introduce them one at a time, each one answering a specific question, and then put them together in the *Neyman–Pearson paradigm*, the philosophy that makes the whole construction coherent.

The chapter relies on two tools from earlier in the book: the central limit theorem (Chapter 2, Section 2.6) and Slutsky's theorem (Section 2.9). It also reuses the Gaussian quantile $q_{\alpha/2}$ of Chapter 4: the number such that a standard Gaussian $Z$ satisfies $\mathbb{P}(Z > q_{\alpha/2}) = \alpha/2$. For $\alpha = 5\%$ it equals 1.96.

## 8.2 Null and alternative hypotheses

### From a question to a model

The runners question is vague as stated. "Were the runners faster?" could fail to be true in many ways: perhaps the mean time is the same but the spread is different; perhaps times are no longer Gaussian at all. The first step of every test is to decide *which* departures we care about and to fix the rest by modelling assumptions. The lecture does it like this. From past data, running times look Gaussian, and the variance in 2009 was 373 (minutes squared). We assume that the variance is the same in 2012 and that the times are Gaussian. The only unfixed quantity is the mean $\mu = \mathbb{E}[X_1]$, and the question becomes: is $\mu = 103.5$, or is $\mu < 103.5$?

That is a statistical model with a parameter, exactly as in Chapter 3. Let $X_1, \dots, X_n$ be i.i.d. observations, with a statistical model $(E, (\mathbb{P}_\theta)_{\theta \in \Theta})$ where $\Theta$ is the set of possible values of the parameter. Choose two *disjoint* subsets $\Theta_0$ and $\Theta_1$ of $\Theta$. The two competing statements are

$$
H_0 : \theta \in \Theta_0 \qquad \text{versus} \qquad H_1 : \theta \in \Theta_1 .
$$

$H_0$ is the **null hypothesis** and $H_1$ is the **alternative hypothesis**. We believe that the true $\theta$ is in $\Theta_0$ or in $\Theta_1$, and we want to decide whether the data contain evidence *against* $H_0$. In the runners example, $\theta = \mu$, $\Theta = \mathbb{R}$, $\Theta_0 = \{103.5\}$ and $\Theta_1 = (-\infty, 103.5)$.

### Simple and composite hypotheses

A hypothesis that pins the parameter to one value, such as $\Theta_0 = \{103.5\}$, is called **simple**. A hypothesis that allows several values, such as $\Theta_1 = (-\infty, 103.5)$, is called **composite**. Composite hypotheses matter because we usually do not know *how* the world differs from the null, only that it does. Later we shall see that this is what makes the quality of a test a *function* of $\theta$ and not a single number.

Two common shapes of alternatives deserve names, because they lead to different tests (Section 8.8):

- A **two-sided** alternative, for example $H_0: p = 1/2$ versus $H_1: p \neq 1/2$, allows departures on both sides of the null value.
- A **one-sided** alternative, for example $H_0: \mu = 103.5$ versus $H_1: \mu < 103.5$, allows departures in one direction only.

### The two hypotheses do not play symmetric roles

It is tempting to think of testing as a contest between two equally treated theories. It is not. $H_0$ is the **status quo**, the statement that we keep unless the data give good reason to abandon it. $H_1$ is what we would like to establish. The data are used only to try to *disprove* $H_0$. The lecturer's analogy is a court of law: the defendant is innocent until proven guilty, so $H_0$ is "innocent" and $H_1$ is "guilty". A verdict of "not guilty" does not say that the defendant is innocent; it says that the prosecution failed to provide enough evidence.

> **Key idea: the asymmetry of the hypotheses**
>
> We either **reject** $H_0$ (the data contain strong evidence against it) or **fail to reject** $H_0$ (they do not). Failing to reject is *not* a proof that $H_0$ is true. In the lecturer's words, if it is a close call you always side with $H_0$. Because of this, the choice of which statement is called $H_0$ matters: the statement that you want to *establish* belongs in $H_1$.

The analogy breaks down in one respect. A court worries about the guilt of one person; a test is a procedure applied to many data sets, and its quality is described by how often it errs over *repeated sampling*, not by the facts of one case. We will make that precise in Section 8.5.

## 8.3 Heuristic tests: how far is too far?

Before the definitions, let us see the idea in action on two coin examples from the lecture. We toss a coin $n$ times. The tosses are modelled as $X_1, \dots, X_n \overset{\text{iid}}{\sim} \mathrm{Ber}(p)$ with unknown $p$, and we ask whether the coin is unfair, that is, whether $p \neq 1/2$.

### The idea: reject when the data are implausible under $H_0$

Suppose for a moment that $p = 1/2$ really holds. The sample mean $\bar X_n$ should be close to $1/2$. How close? The central limit theorem says that, if $p = 1/2$,

$$
\sqrt{n}\,\frac{\bar X_n - 0.5}{\sqrt{0.5\,(1 - 0.5)}} \;\approx\; \mathcal{N}(0, 1),
$$

where $\approx$ means "has approximately the distribution". Here the denominator is simply the standard deviation $0.5$ of a fair-coin toss, known *under the hypothesis*; no estimate is needed, so Slutsky's theorem is not required here (it enters in Section 8.7 when the variance must be estimated). This standardized number is a *measuring stick*: we compute it from the data and ask whether it looks like a typical draw from a standard Gaussian. Call it $T$.

> **Worked example 8.1: two coins**
>
> **Coin 1.** $n = 80$ tosses, 54 heads. Then $\bar X_n = 54/80 = 0.675$ and
>
> $T = \sqrt{80}\,\frac{0.675 - 0.5}{0.5} = 8.944 \times 0.35 = 3.13$.
>
> A standard Gaussian exceeds 3.13 in absolute value only about 0.17% of the time. Seeing such a value would be a very rare accident if the coin were fair. It seems quite reasonable to reject $p = 1/2$.
>
> **Coin 2.** $n = 30$ tosses, 13 heads. Then $\bar X_n = 13/30 = 0.4333$ and
>
> $T = \sqrt{30}\,\frac{0.4333 - 0.5}{0.5} = 5.477 \times (-0.1333) = -0.73$.
>
> The value $-0.73$ is a perfectly ordinary draw from $\mathcal{N}(0, 1)$: the absolute value of a Gaussian exceeds 0.73 about 47% of the time. Our data do not suggest that the coin is unfair.
>
> A remark on numbers: the lecture slides round $\bar X_n$ to 0.68 and 0.43 before computing and therefore print 3.22 and $-0.77$; the lecture video speaks of 3.45 for the first coin. Unrounded, the values are 3.13 and $-0.73$. The conclusions are identical; do not round the sample mean before standardizing.

The word "reasonable" in "it seems quite reasonable to reject" is exactly what we need to quantify. How large must $|T|$ be before we call it too large? That is the question of choosing a threshold $C$, and it is the question of Sections 8.6 and 8.7. First, a picture of the situation.

<!-- visual:f8-1 -->

The figure shows the density of $\mathcal{N}(0, 1)$, which is how $T$ would be distributed if the coin were fair. The two observed values are marked on the horizontal axis. Notice that $T = 3.13$ falls far out in the tail, in a region where very little of the bell-shaped area remains, while $T = -0.73$ sits well inside the bulk of the curve. The shaded tails beyond $\pm 1.96$ together hold 5% of the area.

### The runners: a heuristic that accounts for fluctuation

Back to the race. The natural rule is "if $\bar X_n < 103.5$ then $\mu < 103.5$". The lecture points out that this can go badly wrong if, by bad luck, we happen to pick only fast runners. A better rule demands a margin: "if $\bar X_n < 103.5 - (\text{something that goes to 0 as } n \to \infty)$, then $\mu < 103.5$". The margin should be of the size of the random fluctuations of $\bar X_n$, which is what the central limit theorem measures: $\bar X_n$ fluctuates by about $\sigma/\sqrt{n}$ around $\mu$.

Under $H_0: \mu = 103.5$, with the model assumption $X_i \sim \mathcal{N}(\mu, 373)$, the quantity

$$
T_n = \sqrt{n}\,\frac{\bar X_n - 103.5}{\sqrt{373}}
$$

has *exactly* the distribution $\mathcal{N}(0, 1)$ (the sum of Gaussians is Gaussian, so no limit theorem is needed here). It is small and negative when the sample is fast. The same idea works in the clinical-trial example of the lecture, where two means $\mu_{\text{drug}}$ and $\mu_{\text{control}}$ of Poisson counts are compared and the data are $\bar X_{\text{drug}} < \bar Y_{\text{control}} - (\text{margin})$. There, no reference number exists; the margin must account for the fluctuations of both averages.

> **Worked example 8.2: a sample of 100 runners**
>
> Take $n = 100$ runners from the 2012 race and suppose their average time is $\bar x = 100.1$ minutes. Then
>
> $T_n = \sqrt{100}\,\frac{100.1 - 103.5}{\sqrt{373}} = 10 \times \frac{-3.4}{19.313} = -1.76$.
>
> For a standard Gaussian $Z$, $\mathbb{P}(Z < -1.76) \approx 0.039$, so a value this small has a probability of under 4% under $H_0$. That is fairly strong evidence of faster runners, but whether it is "strong enough" depends on the threshold, as the next sections explain. With a sample of the same average but $n = 4$ we would get $T = 2 \times (-3.4)/19.313 = -0.35$, which is entirely unremarkable: sample size matters.

## 8.4 Tests, test statistics and rejection regions

### Definition

The heuristics have a common skeleton, and now we can write it down in general.

> **Definition 8.1 (test, rejection region)**
>
> A **test** is a statistic $\psi = \psi(X_1, \dots, X_n)$ taking values in $\{0, 1\}$.
>
> - If $\psi = 0$, $H_0$ is **not rejected**.
> - If $\psi = 1$, $H_0$ is **rejected**.
>
> The **rejection region** of $\psi$ is the set of samples for which it rejects,
>
> $R_\psi = \{ x \in E^n : \psi(x) = 1 \}$.

Notation: $E^n$ is the set of possible samples of size $n$ (each of the $n$ observations takes values in $E$), and $x = (x_1, \dots, x_n)$ is a possible sample. A *statistic* is a function of the data that does not depend on the unknown parameter, which is why you must be able to compute it from the sample alone. (Hence the test is allowed to use $\sigma^2 = 373$ in the runners example, which is a number, and the null value 0.5 in the coin example, but not the true unknown $p$.)

### The usual form: a test statistic and a threshold

Almost every test has the form

$$
\psi = \mathbb{1}\{ T_n > c \}
$$

for some statistic $T_n$ and some threshold $c \in \mathbb{R}$. The notation $\mathbb{1}\{A\}$ is the *indicator* of the event $A$: it equals 1 when $A$ holds and 0 otherwise. $T_n$ is called the **test statistic**, and the rejection region is $R_\psi = \{ T_n > c \}$. The test statistic is whatever number we build from the data and compare to a fixed value $c$. In our coin example, one test is

$$
\psi = \mathbb{1}\Big\{ \Big|\sqrt{n}\,\frac{\bar X_n - 0.5}{\sqrt{0.5(1 - 0.5)}}\Big| > C \Big\}, \qquad \text{for some } C > 0 .
$$

Writing this in the form $\mathbb{1}\{T_n > c\}$ is a matter of convention, and it covers more cases than it seems. A test that rejects when $T_n$ is *small*, $\mathbb{1}\{T_n < -c\}$, equals $\mathbb{1}\{-T_n > c\}$: take $-T_n$ as the test statistic. A two-sided test that rejects when $T_n$ is far from 0 on either side equals $\mathbb{1}\{|T_n| > c\}$: take $|T_n|$ as the test statistic. There is also nothing sacred about which function we call the test statistic. The only requirement is that it is computable from the data alone.

Everything about the test has now been reduced to two questions: *which statistic* $T_n$ (what to measure) and *which threshold* $c$ (how large is too large). The first is a matter of insight into the model; for the problems of this chapter $T_n$ is the standardized sample mean. The second needs a criterion, and the criterion is the probability of making mistakes.

## 8.5 Two ways to be wrong: type I and type II errors

A test makes a decision from a random sample, so it can be wrong, and there are exactly two ways to be wrong.

| | $H_0$ true | $H_1$ true |
|---|---|---|
| $\psi = 0$ (do not reject $H_0$) | correct | **type II error** |
| $\psi = 1$ (reject $H_0$) | **type I error** | correct |

Only the two off-diagonal cells are errors. The labels "I" and "II" were chosen in a fairly ad hoc way; you have to remember which is which.

- **Type I error**: rejecting $H_0$ when it is true. In the trial analogy, convicting an innocent person.
- **Type II error**: failing to reject $H_0$ when $H_1$ is true. Letting a guilty person go free.

Because both hypotheses may be composite, the probability of each error depends on which $\theta$ is the truth. We therefore record it as a *function of* $\theta$.

> **Definition 8.2 (error functions)**
>
> The **type I error** of a test $\psi$ is the function
>
> $\alpha_\psi : \Theta_0 \to \mathbb{R}, \qquad \theta \mapsto \mathbb{P}_\theta[\psi = 1]$.
>
> The **type II error** of $\psi$ is the function
>
> $\beta_\psi : \Theta_1 \to \mathbb{R}, \qquad \theta \mapsto \mathbb{P}_\theta[\psi = 0]$.

Here $\mathbb{P}_\theta$ is the probability computed *as if* the true parameter were $\theta$, as in Chapter 3. Notice that $\alpha_\psi$ is only defined on $\Theta_0$, and $\beta_\psi$ only on $\Theta_1$: a type I error is only a mistake when $H_0$ is true, so there is no meaning to "the probability of type I error at $\theta \in \Theta_1$". On $\Theta_1$ the probability $\mathbb{P}_\theta[\psi = 1]$ is not an error rate at all; it is a success rate. Section 8.6 gives it a name.

### The trade-off

The two errors pull in opposite directions, and the lecturer illustrates this with the jury. How could a jury make sure never to commit a type I error? By *always* letting the defendant go free, $\psi \equiv 0$. Then $\alpha_\psi(\theta) = 0$ for all $\theta$ in $\Theta_0$. But the type II error is then the worst possible: $\beta_\psi(\theta) = 1$ for all $\theta$ in $\Theta_1$, every guilty person goes free. Conversely, how could a jury make sure never to commit a type II error? By always convicting, $\psi \equiv 1$, which makes the type I error as large as possible.

In test language, the threshold $c$ moves both errors in opposite directions. Raising $c$ makes the rejection region smaller: fewer false alarms ($\alpha_\psi$ decreases) but more missed detections ($\beta_\psi$ increases). This is a genuine multi-objective problem: we want two numbers small at the same time, and no choice of $c$ makes both zero. Section 8.10 states the standard way out.

## 8.6 Level and power

### Level: a ceiling on false alarms

The type I error $\alpha_\psi(\theta)$ is a function on $\Theta_0$. To say in one sentence how often the test raises a false alarm, we take the worst case.

> **Definition 8.3 (level)**
>
> A test $\psi$ has **level** $\alpha$ if
>
> $\alpha_\psi(\theta) \le \alpha \qquad \text{for all } \theta \in \Theta_0$.
>
> Equivalently, $\max_{\theta \in \Theta_0} \alpha_\psi(\theta) \le \alpha$ (or the supremum, when the maximum is not attained).

Read it as a promise: *whatever* the true $\theta$ in the null, the probability of falsely rejecting is at most $\alpha$. Typical values are 1%, 5% and 10%. Notice that a level is an upper bound. A test of level 5% is also a test of level 10%, and of level 15%. The *smallest* such number, $\max_{\theta \in \Theta_0} \alpha_\psi(\theta)$, is the real worst-case error. If a regulator allows 5% and your test has a worst-case error of 4.5%, you are being more cautious than you are required to be, and as Section 8.5 showed, caution on one error is paid for on the other. So the usual recipe is: *you give me $\alpha$, and I choose the threshold $c = c(\alpha)$ so that the maximum type I error equals $\alpha$ exactly.*

### Power: the chance of detecting a real effect

On the alternative side we do not want the probability of the error to be large, we want the probability of *rejecting* to be large. On $\Theta_1$ the probability $\mathbb{P}_\theta[\psi = 1]$ equals $1 - \beta_\psi(\theta)$, the chance of correctly rejecting when $\theta$ is in $\Theta_1$.

> **Definition 8.4 (power function and power)**
>
> The **power function** of $\psi$ is $\theta \mapsto \mathbb{P}_\theta[\psi = 1]$, defined for every $\theta \in \Theta$. On $\Theta_0$ it equals the type I error $\alpha_\psi(\theta)$; on $\Theta_1$ it equals $1 - \beta_\psi(\theta)$.
>
> The **power** of $\psi$ is the worst case over the alternative,
>
> $\pi_\psi = \inf_{\theta \in \Theta_1} \big( 1 - \beta_\psi(\theta) \big)$.

The lecturer draws the power function as one curve over the whole parameter line, low over the null and rising over the alternative. A good test has a curve that is low over $\Theta_0$ and as *high as possible* over $\Theta_1$. A caution about words: in everyday language "power" would be a number; here the whole curve carries the information. For a composite alternative that approaches the null, such as $\Theta_1 = (-\infty, 103.5)$, the infimum $\pi_\psi$ is the limit of the curve at the boundary, which equals the level $\alpha$ (approached but not attained): the single number $\pi_\psi$ is then useless, and the curve is what you should look at. We compute the power at specific alternatives of interest.

Two tests can be compared by their power functions. If one curve lies above the other for every $\theta \in \Theta_1$, it is the *more powerful* test. This is not always possible: one test may be better for some alternatives and the other for others, and you must then make an "educated guess" about where $\theta$ lies. Tests that are uniformly more powerful than all others do exist in some classical cases (the lecture only studies several), but not in general.

### Deriving the power function of the runners' test

We now compute everything for the runners. The model: $X_1, \dots, X_n \overset{\text{iid}}{\sim} \mathcal{N}(\mu, \sigma^2)$ with $\sigma^2 = 373$ known. We test $H_0: \mu \ge 103.5$ against $H_1: \mu < 103.5$. (We take a composite null "at least as slow as in 2009" because that is the real status quo; the boundary $\mu = 103.5$ will turn out to be the hardest case.) Take the test

$$
\psi = \mathbb{1}\{ T_n < -q_\alpha \}, \qquad T_n = \sqrt{n}\,\frac{\bar X_n - 103.5}{\sigma},
$$

where $q_\alpha$ is the number with $\mathbb{P}(Z > q_\alpha) = \alpha$ for $Z \sim \mathcal{N}(0, 1)$. For $\alpha = 5\%$, $q_{0.05} = 1.645$.

**Step 1: write $T_n$ in terms of a standard Gaussian.** When the true mean is $\mu$, we have $\bar X_n \sim \mathcal{N}(\mu, \sigma^2/n)$, so $Z = \sqrt{n}(\bar X_n - \mu)/\sigma$ is exactly $\mathcal{N}(0, 1)$. Add and subtract $\mu$:

$$
T_n = \sqrt{n}\,\frac{\bar X_n - \mu}{\sigma} + \sqrt{n}\,\frac{\mu - 103.5}{\sigma} = Z + \delta(\mu), \qquad \delta(\mu) = \sqrt{n}\,\frac{\mu - 103.5}{\sigma} .
$$

The number $\delta(\mu)$ is the *distance between the truth and the null*, measured in units of the standard error $\sigma/\sqrt{n}$.

**Step 2: the probability of rejecting.**

$$
\mathbb{P}_\mu[\psi = 1] = \mathbb{P}\big( Z + \delta(\mu) < -q_\alpha \big) = \mathbb{P}\big( Z < -q_\alpha - \delta(\mu) \big) = \Phi\big( -q_\alpha - \delta(\mu) \big),
$$

where $\Phi$ is the cumulative distribution function of $\mathcal{N}(0, 1)$. Substituting $\delta(\mu)$, the power function of the runners' test is

$$
\mathbb{P}_\mu[\psi = 1] = \Phi\Big( -q_\alpha + \sqrt{n}\,\frac{103.5 - \mu}{\sigma} \Big) .
$$

**Step 3: the level.** On the null, $\mu \ge 103.5$, so $\delta(\mu) \ge 0$ and $-q_\alpha - \delta(\mu) \le -q_\alpha$. The function $\Phi$ is increasing, so $\alpha_\psi(\mu) = \Phi(-q_\alpha - \delta(\mu)) \le \Phi(-q_\alpha) = \alpha$, with equality exactly at the boundary $\mu = 103.5$ (where $\delta = 0$). Hence the maximum type I error over the composite null is $\alpha$, attained at the boundary: $\psi$ has level $\alpha$, and no smaller number would do. This is the reason why, with a one-sided composite null, you may as well compute everything at the boundary value: it is the hardest case for the test to handle.

**Step 4: a sanity check.** At the boundary the formula gives $\Phi(-1.645) = 0.05$. Far into the alternative, $\mu \to -\infty$, the argument of $\Phi$ goes to $+\infty$, so the power goes to 1. Both behave as they should.

> **Worked example 8.3: the power of the runners' test**
>
> Take $\alpha = 5\%$, $\sigma = \sqrt{373} = 19.313$, $n = 100$. Then $\sqrt{n}/\sigma = 10/19.313 = 0.5178$ per minute, and the power function is $\Phi(-1.645 + 0.5178\,(103.5 - \mu))$.
>
> | true mean $\mu$ | 103.5 | 102 | 101 | 100 | 98 | 95 |
> |---|---|---|---|---|---|---|
> | $\mathbb{P}_\mu[\psi = 1]$ | 0.050 | 0.193 | 0.363 | 0.566 | 0.885 | 0.997 |
>
> At $\mu = 100$ (runners 3.5 minutes faster on average) the test detects the improvement only 56.6% of the time; the type II error there is $\beta_\psi(100) = 0.434$. Increase the sample size and the picture changes: at $\mu = 100$ the power is $0.230$ for $n = 25$, $0.566$ for $n = 100$ and $0.976$ for $n = 400$.
>
> **How many runners for 90% power at $\mu = 100$?** We need $-1.645 + \sqrt{n}\,(3.5/19.313) \ge z_{0.90} = 1.2816$, because $\Phi(1.2816) = 0.90$. So $\sqrt{n} \ge (1.645 + 1.2816) \times 19.313/3.5 = 16.15$ and $n \ge 260.8$, that is, $n = 261$ runners.
>
> **The decision on the sample of Example 8.2.** There $T_n = -1.76 < -1.645$, so $\psi = 1$: we reject $H_0$ at level 5%. At level 1% the threshold is $-q_{0.01} = -2.326$, and $-1.76 > -2.326$, so we do not reject.

<!-- visual:f8-2 -->

The figure draws the power function of this test for three sample sizes. Look at three things. At the boundary $\mu = 103.5$ all three curves pass through the same point, height 0.05: the level is fixed by us, whatever the sample size. As $\mu$ moves into the alternative, the curves rise, and the larger sample rises faster, which is the effect of $\sqrt{n}$ in $\delta(\mu)$. The vertical gap between a curve and 1 is the type II error at that $\mu$, and the gap is large for alternatives that are close to the null, whichever $n$ is chosen. A small effect needs a large sample: no test can reliably detect an improvement of 0.1 minutes with 100 runners.

The next interactive lets you move the level, the sample size and the true mean, and watch type I error, type II error and power change at once. Try to find a setting where both errors are small; then see what it costs.

<!-- visual:i8-1 -->

## 8.7 Asymptotic level and the central limit theorem

### The problem with exact levels

For the Gaussian model with known variance the level is exactly computable, as in the previous section. For most models it is not. The distribution of the test statistic under $H_0$ may be complicated (the lecture mentions a "weird binomial"), and the maximum over $\Theta_0$ of a complicated probability is hard to compute. What we *can* compute is a limit, thanks to the central limit theorem. That motivates a weaker notion.

> **Definition 8.5 (asymptotic level)**
>
> A test $\psi = \psi_n$ (which depends on the sample size $n$) has **asymptotic level** $\alpha$ if
>
> $\limsup_{n \to \infty} \alpha_{\psi_n}(\theta) \le \alpha \qquad \text{for all } \theta \in \Theta_0$.

As with asymptotic confidence intervals in Chapter 4, this is a statement for each fixed $\theta$ as $n \to \infty$; it does not say the level is controlled at any particular finite $n$, and it does not guarantee uniformity over $\theta$.

### The coin test

Let $X_1, \dots, X_n \overset{\text{iid}}{\sim} \mathrm{Ber}(p)$ for an unknown $p \in (0, 1)$. We test $H_0: p = 1/2$ against $H_1: p \neq 1/2$ with asymptotic level $\alpha$. Let $\hat p_n = \bar X_n$ (the maximum likelihood estimator) and

$$
T_n = \sqrt{n}\,\frac{|\hat p_n - 0.5|}{\sqrt{0.5\,(1 - 0.5)}} .
$$

**Claim.** If $H_0$ is true, then $\mathbb{P}[T_n > q_{\alpha/2}] \to \alpha$ as $n \to \infty$.

**Proof.** Under $H_0$ the variables are $\mathrm{Ber}(1/2)$ with mean $1/2$ and variance $1/4$. By the central limit theorem, $\sqrt{n}(\bar X_n - 0.5)/\sqrt{0.25}$ converges in distribution to $Z \sim \mathcal{N}(0, 1)$. The function $t \mapsto |t|$ is continuous, so by the continuous mapping theorem (Section 2.8) $T_n$ converges in distribution to $|Z|$. The distribution of $|Z|$ has a density, so its cumulative distribution function is continuous, and convergence in distribution gives $\mathbb{P}[T_n > c] \to \mathbb{P}[|Z| > c]$ for every fixed $c$. At $c = q_{\alpha/2}$ we get $\mathbb{P}[|Z| > q_{\alpha/2}] = 2 \cdot \alpha/2 = \alpha$, by the symmetry of the Gaussian. $\square$

So the test $\psi_\alpha = \mathbb{1}\{T_n > q_{\alpha/2}\}$ has asymptotic level $\alpha$. Applied to the two coins of Worked example 8.1 with $\alpha = 5\%$ and $q_{0.025} = 1.96$:

- Coin 1: $T_n = 3.13 > 1.96$, so $H_0$ is rejected at asymptotic level 5%.
- Coin 2: $T_n = 0.73 < 1.96$, so $H_0$ is not rejected at asymptotic level 5%.

### Where Slutsky's theorem enters

In the coin test the null fixes the variance: $p = 1/2$ implies $p(1-p) = 1/4$. In many problems it does not. Take the runners with an *unknown* variance. We cannot compute $T_n = \sqrt{n}(\bar X_n - 103.5)/\sigma$, but we have a consistent estimate: the sample variance $S_n = \frac{1}{n}\sum_{i=1}^n (X_i - \bar X_n)^2 \to \sigma^2$ in probability. Replace $\sigma$ with $\sqrt{S_n}$:

$$
\widetilde T_n = \sqrt{n}\,\frac{\bar X_n - 103.5}{\sqrt{S_n}} = \underbrace{\sqrt{n}\,\frac{\bar X_n - 103.5}{\sigma}}_{\to\ \mathcal{N}(0,1)\ \text{under}\ H_0 \text{ by the CLT}} \times \underbrace{\frac{\sigma}{\sqrt{S_n}}}_{\to\ 1 \text{ in probability}} .
$$

Slutsky's theorem (Section 2.9) says that a product of a sequence converging in distribution and a sequence converging in probability to a constant converges in distribution to the product of the limits. Hence $\widetilde T_n \to \mathcal{N}(0, 1)$ under $H_0$, and the test $\mathbb{1}\{\widetilde T_n < -q_\alpha\}$ has type I error tending to $\alpha$ at the boundary $\mu = 103.5$. For the rest of the composite null $\mu > 103.5$, write $\widetilde T_n = (\sigma/\sqrt{S_n})\,\big(Z_n + \sqrt{n}(\mu - 103.5)/\sigma\big)$ with $Z_n \to \mathcal{N}(0,1)$: the shift tends to $+\infty$, so $\mathbb{P}[\widetilde T_n < -q_\alpha] \to 0 \le \alpha$. Hence the test has asymptotic level $\alpha$ on the whole null. The variance has been *plugged in*, exactly as in the plug-in confidence interval of Chapter 4.

### How good is "asymptotic" at finite $n$?

Because the binomial distribution is discrete, we can compute the *exact* level of the coin test with $q_{0.025} = 1.96$, for it is just a sum of binomial probabilities. The test rejects when $|k - n/2| > 1.96\sqrt{n}/2$, where $k$ is the number of heads, and the type I error at $p = 1/2$ is $\sum \binom{n}{k} 2^{-n}$ over those $k$.

| $n$ | rejects when the number of heads $k$ is | exact type I error at $p = 1/2$ |
|---|---|---|
| 10 | $k \le 1$ or $k \ge 9$ | 0.0215 |
| 30 | $k \le 9$ or $k \ge 21$ | 0.0428 |
| 80 | $k \le 31$ or $k \ge 49$ | 0.0567 |

All three are near 5%, but none equals 5%: at $n = 10$ the test is much more cautious than advertised, and at $n = 80$ it is slightly *over*-confident; the stated 5% was an approximation. The asymptotic level tells you the limit, not the error at your $n$.

If you need a guarantee at every $n$, Hoeffding's inequality (Section 2.7) provides one, at a price. Since $\mathbb{P}(|\bar X_n - p| > t) \le 2 e^{-2nt^2}$, the test that rejects when $|\bar X_n - 0.5| > \sqrt{\ln(2/\alpha)/(2n)}$ has level at most $\alpha$ for every $n$. For $\alpha = 5\%$, $\ln 40 = 3.689$; with $n = 80$ the threshold is $\sqrt{3.689/160} = 0.152$, and Coin 1 has $|0.675 - 0.5| = 0.175 > 0.152$, so it still rejects. With $n = 30$ the threshold is $\sqrt{3.689/60} = 0.248$, and Coin 2 has deviation $0.067$: no rejection. The price is power: the Hoeffding threshold $0.152$ is wider than the CLT threshold $1.96 \times 0.5/\sqrt{80} = 0.110$, so there are samples it fails to reject that the CLT test rejects.

## 8.8 One-sided and two-sided alternatives

The form of $H_1$ decides the shape of the rejection region. Write $T_n$ for the standardized statistic, which has approximately a standard Gaussian distribution at the boundary of the null.

| Hypotheses | Reject $H_0$ when | Level-$\alpha$ threshold | Probability under $H_0$ |
|---|---|---|---|
| $H_1: \theta > \theta_0$ | $T_n > c$ | $c = q_\alpha$ | $\mathbb{P}(Z > q_\alpha) = \alpha$ |
| $H_1: \theta < \theta_0$ | $T_n < -c$ | $c = q_\alpha$ | $\mathbb{P}(Z < -q_\alpha) = \alpha$ |
| $H_1: \theta \neq \theta_0$ | $|T_n| > c$ | $c = q_{\alpha/2}$ | $\mathbb{P}(\lvert Z \rvert > q_{\alpha/2}) = \alpha$ |

For $\alpha = 5\%$: one-sided tests use 1.645 and the two-sided test uses 1.96.

Why does the two-sided test use the *larger* cut-off? It has to spread the allowance of $\alpha$ over two tails, $\alpha/2$ on each side. Rejecting for large $|T_n|$ takes into account fluctuations on both sides, and the lecturer notes that it costs "a factor of two somewhere". The consequence is power. The one-sided test is better at detecting departures *in the direction it was built for*, and useless in the other direction.

> **Worked example 8.4: one-sided versus two-sided for the runners**
>
> The same data, $n = 100$, $\sigma^2 = 373$, true mean $\mu = 100$, $\alpha = 5\%$. The standardized distance is $\delta = 10 \times 3.5/19.313 = 1.812$.
>
> - One-sided test $\mathbb{1}\{T_n < -1.645\}$: power $\Phi(-1.645 + 1.812) = \Phi(0.167) = 0.566$.
> - Two-sided test $\mathbb{1}\{|T_n| > 1.96\}$: when the true mean is 100, $T_n = Z - 1.812$ with $Z \sim \mathcal{N}(0, 1)$. The test rejects if $Z - 1.812 < -1.96$ or $Z - 1.812 > 1.96$, so the power is $\Phi(-1.96 + 1.812) + \Phi(-1.96 - 1.812) = \Phi(-0.148) + \Phi(-3.772) = 0.4412 + 0.0001 = 0.441$.
>
> The two-sided test is about 12.5 percentage points less powerful *at this alternative*, because it spends 2.5% of its false-alarm budget on the other tail where nothing happens. If the runners had instead been *slower* by 3.5 minutes, the one-sided test would reject with probability $\Phi(-1.645 - 1.812) \approx 0.0003$, far below its own 5% level, so it is useless in that direction, while the two-sided test would still detect the change with probability 0.441 by symmetry.

### Which one should you choose?

The choice should come from the scientific question, *before* looking at the data. The lecturer is blunt about the alternative: if you look at the data first, notice $\hat p = 0.43 < 0.5$, and *then* decide to test $H_1: p < 0.5$, or to test the point alternative $p = 0.43$, you are no longer using a test with the claimed level. To see how bad it is, take a fair coin and the rule "pick the direction of the alternative after seeing which side $\bar X_n$ falls, and then apply a one-sided test at level 5%". That is the same as rejecting when $|T_n| > 1.645$, and under $H_0$ this event has probability about $2 \times 5\% = 10\%$, double the advertised level.

The same logic exposes a more common abuse: running many tests and reporting only the one that "worked". If 20 independent tests are run at level 5% and every null hypothesis happens to be true, the probability of at least one rejection is $1 - 0.95^{20} = 0.642$. Random fluctuations will come out in your favour once in a while. A test controls its error rate only if the hypothesis, the statistic and the threshold are fixed *before* the data are examined.

## 8.9 The p-value

### The problem with "reject or not"

The decision "reject at level 5%" hides a lot. Coin 1 had $T_n = 3.13$ and was rejected at 5%; so was a hypothetical coin with $T_n = 2.0$. Intuitively Coin 1 contains far more evidence. A bare yes-or-no does not tell you how close to the line the data lay, and the reader of a report may want a level other than the one you picked. The p-value solves both problems with one number between 0 and 1.

### Definition: the tipping point

Fix the family of tests $\psi_\alpha$, one for each level $\alpha$, with rejection regions that *grow* as $\alpha$ grows (higher tolerance for false alarms, wider rejection region). For fixed data, lowering $\alpha$ shrinks the region until at some point the data fall out of it and the test stops rejecting. That point is the **p-value**.

> **Definition 8.6 (p-value)**
>
> The (asymptotic) **p-value** of a family of tests $\psi_\alpha$ is the smallest (asymptotic) level $\alpha$ at which $\psi_\alpha$ rejects $H_0$; precisely, the infimum of the levels at which it rejects. It is a *random variable*: it depends on the sample.

This gives the **golden rule**, up to the single boundary value $\alpha = \text{p-value}$ (with strict inequalities in the tests, $\psi_\alpha$ rejects exactly when $\alpha > \text{p-value}$; for a continuous statistic the boundary case has probability 0, and we adopt the convention that it counts as a rejection):

$$
\text{p-value} \le \alpha \iff H_0 \text{ is rejected by } \psi_\alpha \text{ at the (asymptotic) level } \alpha .
$$

The smaller the p-value, the more confidently one can reject $H_0$.

### Computing it

Take the coin test $\psi_\alpha = \mathbb{1}\{|T_n| > q_{\alpha/2}\}$ and the observed value $t = T_n(\text{data})$. The test rejects exactly when $q_{\alpha/2} < |t|$. As $\alpha$ decreases, $q_{\alpha/2}$ increases; it reaches $|t|$ at the tipping level $\alpha^\star$ defined by $q_{\alpha^\star/2} = |t|$, that is, by $\mathbb{P}(Z > |t|) = \alpha^\star/2$. So

$$
\text{p-value} = \alpha^\star = \mathbb{P}\big( |Z| > |t| \big) = 2\,\big( 1 - \Phi(|t|) \big), \qquad Z \sim \mathcal{N}(0, 1) .
$$

In words: *the p-value is the probability that a standard Gaussian is at least as extreme as the value you observed.* The picture of the rejection region with $q_{\alpha/2}$ replaced by the statistic $t$ itself shows it: the area in the two tails beyond $\pm |t|$ is the p-value.

<!-- visual:f8-3 -->

In the figure the same bell curve appears twice, once with the 5% rejection region and once with the tails beyond the observed statistic shaded. When the observed value moves outward, the shaded area (the p-value) shrinks, and it crosses 5% exactly when the observed value crosses 1.96. Notice that the p-value does not require you to remember which Gaussian quantile goes with which level: its scale is always the interval $[0, 1]$. If the limiting distribution were not Gaussian, only the function $\Phi$ would change.

> **Worked example 8.5: p-values of the two coins**
>
> Coin 1: $T_n = 3.13$. Then p-value $= 2(1 - \Phi(3.13)) = 0.0017$. The data would be rejected even at the 1% level, and at 0.5%.
>
> Coin 2: $T_n = -0.73$. Then p-value $= 2(1 - \Phi(0.73)) = 0.465$. The test fails to reject at any reasonable level: you would have to accept a false-alarm rate of nearly 47% before rejecting.
>
> The lecture rounds the statistics to 3.22 and 0.77 and finds the p-values $\ll 0.01$ and $\approx 0.44$. The question the lecturer asks is the one we just answered: for what level $\alpha$ would $\psi_\alpha$ *not* reject in Example 1 (any $\alpha < 0.0017$), and at which level would it reject in Example 2 (any $\alpha$ above 0.465).
>
> For the one-sided runners' test of Example 8.2, only one tail counts: p-value $= \mathbb{P}(Z < T_n) = \Phi(-1.76) = 0.039$, consistent with the rejection at 5% and the non-rejection at 1%.

### What the p-value is not

The lecturer warns that he is "pretty sure that at least 50% of people who are using p-values out there think that the p-value is the probability of making an error". The warning is worth taking seriously, so let us be careful. Here is a correct and an incorrect reading of "p-value $= 0.0017$":

- Correct: if $H_0$ were true, a sample at least as extreme as ours would occur with probability 0.0017. Equivalently, 0.0017 is the smallest level at which the test of this form rejects our sample.
- Incorrect: "the probability that $H_0$ is true is 0.0017." The p-value is computed *assuming* $H_0$, and in this frequentist framework $H_0$ is not a random event: it is either true or false. Converting a p-value into a probability of the hypothesis needs a prior distribution, which is the subject of the Bayesian chapters of this course.

Also, a p-value is not the size of the effect. With a huge sample, a trivially small difference gives a tiny p-value; with a small sample, a large difference can give a large one. The p-value measures the strength of the evidence against $H_0$, not how much the truth differs from $H_0$.

### The p-value of a continuous statistic is uniform under $H_0$

Here is a fact the lecture does not state but which explains why p-values sit on a universal scale, and which the next interactive shows. Suppose $H_0$ is simple and the test statistic $T$ has, under $H_0$, a continuous strictly increasing cumulative distribution function $F_0$, and the test rejects for large $T$, so that the p-value is $P = 1 - F_0(T)$. Then for each $u \in (0, 1)$,

$$
\mathbb{P}_{H_0}(P \le u) = \mathbb{P}\big( 1 - F_0(T) \le u \big) = \mathbb{P}\big( F_0(T) \ge 1 - u \big) = \mathbb{P}\big( T \ge F_0^{-1}(1 - u) \big) = 1 - F_0\big( F_0^{-1}(1 - u) \big) = u .
$$

So under $H_0$ the p-value is *uniformly distributed on $[0, 1]$*, and the test that rejects when $P \le \alpha$ has false-alarm probability exactly $\alpha$, for every $\alpha$ at once. Under an alternative, $P$ tends to be small. The interactive below generates many data sets and plots the histogram of their p-values.

<!-- visual:i8-2 -->

## 8.10 The Neyman–Pearson paradigm

### Why no test can make both errors small

We have two error functions to control and a trade-off between them. The lecture explains that there is no canonical way to optimize two competing objectives. You might minimize $\alpha + \beta$, or $\frac{1}{3}\alpha + \frac{2}{3}\beta$, or $\alpha + \beta^2$, and none of these is more justified than the others. For statistical hypothesis testing there is one well-justified resolution, named after Jerzy Neyman and Egon Pearson.

> **Key idea: the Neyman–Pearson paradigm**
>
> *Lock in the type I error below a level $\alpha$ that you deem acceptable, and then minimize the type II error under this constraint* (equivalently, among all tests of level $\alpha$ or asymptotic level $\alpha$, look for the one with maximal power).

The reason this is natural for hypothesis testing is the asymmetry of Section 8.2. The type I error is the one you cannot tolerate (convicting an innocent person); the type II error is the price of caution. The lecturer's court analogy: "I want to convict at most 5% of innocent people", and under that constraint, convict as many guilty people as possible.

### The trivial test

Why must the constraint be paired with maximal power? Because the level alone is very easy to satisfy. The test $\psi \equiv 0$, which never rejects $H_0$, has type I error $\alpha_\psi(\theta) = 0$ for all $\theta \in \Theta_0$: a perfect level. Its power is $\pi_\psi = 0$: it never detects anything. In the courtroom, everybody goes home free. A level guarantee alone therefore says nothing about whether a test is useful; usefulness is measured by power.

> **Worked example 8.6: moving along the trade-off**
>
> Consider the simplest possible problem: one observation $X \sim \mathcal{N}(\theta, 1)$ and the simple hypotheses $H_0: \theta = 0$ versus $H_1: \theta = 2$. Reject when $X > c$. Then
>
> $\alpha(c) = \mathbb{P}_0(X > c) = 1 - \Phi(c), \qquad \beta(c) = \mathbb{P}_2(X \le c) = \Phi(c - 2)$.
>
> - $c = 1$: $\alpha = 0.1587$, $\beta = \Phi(-1) = 0.1587$.
> - $c = 1.645$: $\alpha = 0.0500$, $\beta = \Phi(-0.355) = 0.3613$, power $0.6387$.
> - $c = 2.326$: $\alpha = 0.0100$, $\beta = \Phi(0.326) = 0.6278$, power $0.3722$.
>
> Tightening the level from 16% to 5% to 1% pushes the power from 84% to 64% to 37%. The Neyman–Pearson recipe says: pick $\alpha$ first (say 5%), accept $c = 1.645$, and then look for the best test at that level. Every test of level 5% lies at or below the curve of best achievable power.

<!-- visual:f8-4 -->

The figure plots the type II error $\beta$ against the type I error $\alpha$ as $c$ moves, for several separations between the two hypotheses. Notice that every curve slopes downward: you cannot reduce one error without increasing the other. The curve for a wider separation lies closer to the corner at the origin, where both errors are small. The only way to get closer to that corner for a fixed separation is to increase the sample size, which in effect increases the separation.

### What the course proves and what it does not

The Neyman–Pearson *theory* provides the most powerful tests of a given level in various settings (a theorem known as the Neyman–Pearson lemma shows that, for two simple hypotheses, a test based on the likelihood ratio is the most powerful of its level). In 18.650 the lecturer says that the course studies only "several cases", namely the Gaussian, Bernoulli and similar tests built from the central limit theorem in this chapter and the next, and that is the spirit in which this chapter should be read: the paradigm tells you *what is being optimized*; the theorems on optimality are not proved here.

The paradigm is a *choice*, not a law of nature. The lecturer contrasts it with problems where it does not apply. In spam filtering, one may well say "keep the fraction of important emails thrown away as small as possible, and under this constraint remove as much spam as possible", an asymmetric aim like Neyman–Pearson. In labelling cats versus dogs, nobody cares whether the error comes from cats or dogs, so one simply minimizes the *sum* of the two error rates with equal weight. Hypothesis testing uses the asymmetric version because $H_0$ is the status quo.

## 8.11 Tests and confidence intervals

A confidence interval for $\theta$ (Chapter 4) and a test of $H_0: \theta = \theta_0$ are two faces of one construction. The lecture observes that you can build a test of "$\theta = \theta_0$ or $\theta \neq \theta_0$" by checking whether $\theta_0$ lies in a confidence interval for $\theta$.

> **Theorem 8.1 (duality, Gaussian mean with known variance)**
>
> Let $X_1, \dots, X_n \overset{\text{iid}}{\sim} \mathcal{N}(\mu, \sigma^2)$ with $\sigma$ known, and let $I = [\bar X_n - q_{\alpha/2}\sigma/\sqrt{n},\ \bar X_n + q_{\alpha/2}\sigma/\sqrt{n}]$ be the confidence interval of level $1 - \alpha$. The test $\psi = \mathbb{1}\{\mu_0 \notin I\}$ is exactly the two-sided test $\mathbb{1}\{|T_n| > q_{\alpha/2}\}$ with $T_n = \sqrt{n}(\bar X_n - \mu_0)/\sigma$, and it has level $\alpha$ for $H_0: \mu = \mu_0$.

**Proof.** The point $\mu_0$ is outside $I$ when $|\bar X_n - \mu_0| > q_{\alpha/2}\sigma/\sqrt{n}$. Multiply both sides by $\sqrt{n}/\sigma > 0$: this is $|T_n| > q_{\alpha/2}$. When $\mu = \mu_0$, $T_n \sim \mathcal{N}(0, 1)$ exactly, so $\mathbb{P}_{\mu_0}[\psi = 1] = \mathbb{P}(|Z| > q_{\alpha/2}) = \alpha$. $\square$

So a level $1 - \alpha$ interval and a level-$\alpha$ two-sided test carry the same information: "reject $\mu_0$" means "$\mu_0$ is not among the plausible values". The same relation holds for the asymptotic intervals and tests of this course, where it explains the correspondence between $q_{\alpha/2}$ in the interval and in the test. There are two things the interval gives that the p-value does not: a range of values compatible with the data, and a sense of the *size* of the effect. And one thing the test gives that the interval does not: a quantitative statement about the strength of the evidence, through the p-value.

> **Worked example 8.7: the same decision twice**
>
> Let $\sigma = 4$, $n = 64$, $\bar X_n = 51.3$, $\mu_0 = 50$. The standard error is $4/8 = 0.5$. The 95% interval is $51.3 \pm 1.96 \times 0.5 = [50.32, 52.28]$. The point 50 is outside it, so the test rejects. Directly, $T_n = (51.3 - 50)/0.5 = 2.6$, which exceeds 1.96. Same decision. The p-value is $2(1 - \Phi(2.6)) = 0.0093$.

## 8.12 A complete test from start to finish: exponential waiting times

Problem Set 6 of the course puts all of the above to work on the exponential model. We follow it step by step with our own numbers where the problem leaves a free choice.

Let $X_1, \dots, X_n \overset{\text{iid}}{\sim} \mathrm{Exp}(\lambda)$ with unknown $\lambda > 0$, and let $\lambda_0 > 0$ be a fixed known number. Recall that $\mathbb{E}[X_1] = 1/\lambda$ and $\mathrm{var}(X_1) = 1/\lambda^2$.

### The two-sided test

Test $H_0: \lambda = \lambda_0$ against $H_1: \lambda \neq \lambda_0$. By the central limit theorem, $\sqrt{n}(\bar X_n - 1/\lambda)\cdot\lambda \to \mathcal{N}(0, 1)$ because the standard deviation is $1/\lambda$. Under $H_0$ we may use $\lambda_0$ in the standardization, since the variance is determined by the parameter and the parameter has been fixed by the null (no Slutsky argument needed):

$$
T_n = \sqrt{n}\,\big( \lambda_0 \bar X_n - 1 \big) \xrightarrow[n\to\infty]{(d)} \mathcal{N}(0, 1) \quad \text{under } H_0 .
$$

The test $\psi = \mathbb{1}\{|T_n| > q_{\alpha/2}\}$ has asymptotic level $\alpha$.

### The one-sided test

Test $H_0: \lambda \le \lambda_0$ against $H_1: \lambda > \lambda_0$. Since $\mathbb{E}[X_1] = 1/\lambda$, a *larger* rate means a *smaller* average waiting time. So we reject when $\bar X_n$ is small: with $T_n = \sqrt{n}(1 - \lambda_0 \bar X_n)$, the test is $\psi = \mathbb{1}\{T_n > q_\alpha\}$.

*Asymptotic level.* Let $\lambda \le \lambda_0$ be any parameter in the null. By the central limit theorem, $\sqrt{n}\lambda (\bar X_n - 1/\lambda) \to Z$. Rewrite
$$
T_n = \sqrt{n}\big( 1 - \lambda_0 \bar X_n \big) = -\frac{\lambda_0}{\lambda}\,\sqrt{n}\,\lambda\Big( \bar X_n - \frac{1}{\lambda} \Big) + \sqrt{n}\Big( 1 - \frac{\lambda_0}{\lambda} \Big) .
$$
The first term converges in distribution to $-(\lambda_0/\lambda) Z$ with $Z \sim \mathcal{N}(0, 1)$. The second is a constant, and it is $\le 0$ because $\lambda \le \lambda_0$. If $\lambda = \lambda_0$, it is 0 and $\mathbb{P}[T_n > q_\alpha] \to \mathbb{P}[-Z > q_\alpha] = \alpha$. If $\lambda < \lambda_0$, the constant is negative and grows in magnitude like $\sqrt{n}$, so $T_n \to -\infty$ in probability and $\mathbb{P}[T_n > q_\alpha] \to 0 \le \alpha$. So the limit of the type I error is at most $\alpha$ on the whole null, with equality at the boundary: asymptotic level $\alpha$.

> **Worked example 8.8: the call centre (Problem Set 6, Problem 1)**
>
> The times between calls at a call centre are modelled as i.i.d. exponential with unknown rate $\lambda$ (per minute). The employer will hire more staff if $\lambda \ge 1$. Observing $n = 50$ consecutive gaps, the average is $\bar x = 0.98$. Test $H_0: \lambda \le 1$ against $H_1: \lambda > 1$.
>
> **(a) Decision.** The statistic is $T_n = \sqrt{50}\,(1 - 1 \times 0.98) = 7.071 \times 0.02 = 0.141$. At level 5% the threshold is $q_{0.05} = 1.645$, and $0.141 < 1.645$: we do **not** reject $H_0$. (For any level up to about 44% the answer would be the same.)
>
> **(b) p-value.** The smallest level at which $\psi_\alpha$ rejects is the one for which $q_\alpha = 0.141$, that is, p-value $= \mathbb{P}(Z > 0.141) = 1 - \Phi(0.141) = 0.444$.
>
> **Interpretation.** An average of 0.98 minutes is slightly below 1, in the direction of $H_1$, but with only 50 observations the fluctuations of an exponential average are about $1/\sqrt{50} = 0.14$, so the observed shortfall of $0.02$ is a seventh of a standard error. If $\lambda$ were exactly 1, we would see an average this low or lower with probability about 44%. No evidence that the rate exceeds 1. And remember the asymmetry: this is a failure to reject, not a demonstration that $\lambda \le 1$.

## 8.13 Exercises

1. **(Concept)** A smoke detector tests $H_0$: "no fire" against $H_1$: "fire". (a) Describe the type I and type II errors in words. (b) Which is more costly? Does the Neyman–Pearson paradigm, applied with $H_0$ = "no fire", reflect that? (c) Explain what changes if the designers instead take $H_0$ = "fire".
2. **(Computation)** $X_1, \dots, X_{36} \overset{\text{iid}}{\sim} \mathcal{N}(\mu, 9)$ with $\sigma = 3$ known and $\bar X_{36} = 19.1$. Test $H_0: \mu = 20$ against $H_1: \mu \neq 20$. Compute the test statistic and the p-value, and say whether $H_0$ is rejected at levels 5% and 10%.
3. **(Computation)** $X_1, \dots, X_{25} \overset{\text{iid}}{\sim} \mathcal{N}(\mu, 25)$. Test $H_0: \mu \le 20$ against $H_1: \mu > 20$ with $\psi = \mathbb{1}\{\bar X_{25} > c\}$ at level 5%. (a) Find $c$. (b) Compute the power at $\mu = 22$ and the type II error there. (c) How many observations are needed for power 90% at $\mu = 22$?
4. **(Proof)** For the one-sided family $\psi_\alpha = \mathbb{1}\{T_n > q_\alpha\}$, where $q_\alpha$ is the $(1-\alpha)$-quantile of $\mathcal{N}(0, 1)$, show that the p-value of an observed value $t$ is $1 - \Phi(t)$ and prove the golden rule: $\psi_\alpha = 1$ if and only if $\alpha > \text{p-value}$ (so "p-value $\le \alpha$" is equivalent to rejection up to the single boundary value $\alpha = \text{p-value}$).
5. **(Computation)** A coin is tossed 200 times and shows 112 heads. Compute the statistic of Section 8.7 and the asymptotic p-value for $H_0: p = 1/2$ against $H_1: p \neq 1/2$. Is $H_0$ rejected at 5%? At 10%?
6. **(Concept)** True or false, with a reason. (a) A p-value of 0.03 means that $H_0$ is true with probability 3%. (b) A test of level 5% is also a test of level 10%. (c) If we fail to reject $H_0$, the data prove that $H_0$ is true. (d) For a fixed sample, the p-value of a two-sided Gaussian test is larger than the one-sided p-value in the direction of the data. (e) The test $\psi \equiv 0$ has level 0.
7. **(Computation)** $X_1, \dots, X_{40} \overset{\text{iid}}{\sim} \mathrm{Exp}(\lambda)$ with $\bar X_{40} = 0.58$. Using the test of Section 8.12, test $H_0: \lambda = 2$ against $H_1: \lambda \neq 2$ and give the p-value.
8. **(Proof)** For the two-sided Gaussian test $\mathbb{1}\{|T_n| > q\}$ of $H_0: \mu = \mu_0$ with known $\sigma$, the power function is $\mathbb{P}_\mu[\psi = 1] = \Phi(-q + \delta) + \Phi(-q - \delta)$ with $\delta = \sqrt{n}(\mu - \mu_0)/\sigma$. (a) Derive this formula. (b) Show it is even in $\delta$ and strictly increasing in $|\delta|$. (c) What are its value at $\delta = 0$ and its limit as $|\delta| \to \infty$?
9. **(Computation)** In the runners' problem ($H_0: \mu \ge 103.5$ against $H_1: \mu < 103.5$) suppose $\sigma^2$ is unknown. A sample of $n = 100$ has $\bar X_n = 100.1$ and $S_n = 420.25$ (that is, $\sqrt{S_n} = 20.5$). Compute $\widetilde T_n$ and the asymptotic p-value, and compare with the known-variance p-value of Example 8.2. Explain which theorems justify the test.
10. **(Computation)** $X_1, \dots, X_4 \overset{\text{iid}}{\sim} \mathcal{N}(\theta, 1)$. Test $H_0: \theta = 0$ against $H_1: \theta = 1$ with $\mathbb{1}\{\bar X_4 > c\}$. (a) Find $c$ for level 5% and the power of this test. (b) Find $c$ making the two error probabilities equal, and their common value.
11. **(Computation and concept)** $\sigma = 10$, $n = 100$, $\bar X_n = 48.5$, $H_0: \mu = 50$. (a) Build the 95% confidence interval and use it to decide the two-sided test at 5%. (b) Compute the p-value. (c) Find the largest confidence level for which the interval would *exclude* 50, and relate it to the p-value.
12. **(Computation)** (a) Find the exact type I error at $p = 1/2$ of the coin test $\mathbb{1}\{|T_n| > 1.96\}$ for $n = 20$. (b) For $\alpha = 5\%$, compare the CLT threshold and the Hoeffding threshold for $|\bar X_n - 0.5|$ at $n = 20$.
13. **(Application)** A researcher runs 20 independent tests, each at level 5%, and in every case $H_0$ is actually true. (a) What is the probability that at least one test rejects? (b) How many rejections are expected? (c) If each test is instead run at level $0.05/20 = 0.0025$, what is the probability of at least one rejection?
14. **(Derivation)** For the two-sided Gaussian test with known $\sigma$ at level $\alpha$, the power at $\mu = \mu_0 + \Delta$ ($\Delta > 0$) is approximately $\Phi(-q_{\alpha/2} + \sqrt{n}\Delta/\sigma)$, because the other tail is negligible. (a) Derive the sample-size formula that gives power at least $1 - \beta$. (b) Apply it with $\sigma = 5$, $\Delta = 2$, $\alpha = 5\%$, $1 - \beta = 90\%$, and check the answer against the exact two-sided power.
15. **(Application)** A website's old page converts 10% of its visitors. A new page is shown to 500 visitors and 62 of them convert. Treat conversions as $\mathrm{Ber}(p)$. (a) State the hypotheses for "the new page is better". (b) Compute the test statistic (using the null value to standardize) and the p-value. (c) Is the result significant at 5%? What changes if the two-sided alternative is used?
16. **(Concept and computation)** A scientist looks at coin data, sees $\bar X_n < 0.5$, and then runs the one-sided test $\mathbb{1}\{T_n < -1.645\}$ "at level 5%". (a) Explain why the procedure's real false-alarm probability under $H_0$ is about 10%. (b) Compute it more precisely. (c) Which choice of procedure restores 5%?

### Solutions

> **Solution 8.1**
>
> (a) A type I error is a false alarm (the detector sounds when there is no fire). A type II error is a missed detection (a fire and no alarm).
>
> (b) Missing a fire is far more costly than a false alarm. With $H_0$ = "no fire" the paradigm *caps the false-alarm rate* at $\alpha$ and then maximizes the detection probability. That is not the same as saying that the missed detection is tolerated: it is minimized subject to the cap, and a sensible designer picks a relatively *large* $\alpha$ (accepting more false alarms) to push the power up.
>
> (c) With $H_0$ = "fire" the roles swap: the paradigm would cap the probability of *wrongly declaring there is no fire* at $\alpha$, and the missed fire becomes the type I error. That puts the guarantee on the costly error. The lesson from Section 8.2: the asymmetry of the roles is built into the guarantee, so the hypothesis whose false rejection is most serious should be $H_0$.

> **Solution 8.2**
>
> The standard error is $3/\sqrt{36} = 0.5$, so $T_n = (19.1 - 20)/0.5 = -1.8$. The p-value is $2(1 - \Phi(1.8)) = 2 \times 0.0359 = 0.0719$.
>
> At 5%: $0.0719 > 0.05$, so $H_0$ is not rejected ($|T_n| = 1.8 < 1.96$). At 10%: $0.0719 \le 0.10$, so $H_0$ is rejected ($1.8 > 1.645$).

> **Solution 8.3**
>
> (a) $\sqrt{25}(\bar X - 20)/5 = \bar X - 20 > 1.645$ is the level-5% test, so $c = 21.645$. Check: at $\mu = 20$, $\bar X_{25} \sim \mathcal{N}(20, 1)$ and $\mathbb{P}(\bar X > 21.645) = \mathbb{P}(Z > 1.645) = 0.05$. At any $\mu < 20$ the probability is smaller, so the level is 5%.
>
> (b) At $\mu = 22$, $\bar X_{25} \sim \mathcal{N}(22, 1)$, so the power is $\mathbb{P}(\bar X > 21.645) = \mathbb{P}(Z > -0.355) = \Phi(0.355) = 0.6387$, and the type II error is $0.3613$.
>
> (c) With $n$ observations the standard error is $5/\sqrt{n}$ and the power is $\Phi(-1.645 + 2\sqrt{n}/5)$. We need $-1.645 + 0.4\sqrt{n} \ge 1.2816$, so $\sqrt{n} \ge 2.9266/0.4 = 7.316$ and $n \ge 53.5$. Hence $n = 54$.

> **Solution 8.4**
>
> The test rejects the observed value $t$ at level $\alpha$ when $t > q_\alpha$. By definition $1 - \Phi(q_\alpha) = \alpha$, and $1 - \Phi$ is continuous and strictly decreasing, so $q_\alpha$ is a strictly decreasing function of $\alpha$ (smaller level, larger threshold). Applying the decreasing function $1 - \Phi$ to the inequality $q_\alpha < t$ reverses it: $\alpha = 1 - \Phi(q_\alpha) > 1 - \Phi(t)$. Conversely, $\alpha > 1 - \Phi(t)$ gives $q_\alpha < t$. So the levels at which the test rejects are exactly those with $\alpha > 1 - \Phi(t)$, and the tipping point (the infimum of this set) is $1 - \Phi(t)$. That is the p-value.
>
> Golden rule: $\psi_\alpha = 1$ iff $t > q_\alpha$ iff $\alpha > 1 - \Phi(t)$ = p-value, as just shown. Thus rejection is equivalent to "p-value $< \alpha$"; the case p-value $= \alpha$ means $t = q_\alpha$ exactly, a probability-0 event for a continuous statistic, which the convention of Section 8.9 counts as a rejection (that is the version "p-value $\le \alpha$"). $\square$

> **Solution 8.5**
>
> $\bar X = 112/200 = 0.56$. $T_n = \sqrt{200}\,(0.06)/0.5 = 14.142 \times 0.12 = 1.697$. The p-value is $2(1 - \Phi(1.697)) = 2 \times 0.0448 = 0.0897$.
>
> At 5%, $1.697 < 1.96$ and $0.0897 > 0.05$: not rejected. At 10%, $1.697 > 1.645$ and $0.0897 < 0.10$: rejected. The data are suggestive but not conclusive.

> **Solution 8.6**
>
> (a) False. The p-value is computed assuming $H_0$ is true; it is the probability of data at least as extreme *under* $H_0$. It is not the probability of $H_0$.
>
> (b) True. A level-5% test satisfies $\alpha_\psi(\theta) \le 0.05 \le 0.10$ for all $\theta \in \Theta_0$.
>
> (c) False. Failing to reject means a lack of evidence against $H_0$. The test may simply have low power. (Section 8.2.)
>
> (d) True for the two-sided p-value of the Gaussian test: it equals $2(1 - \Phi(|t|))$, twice the one-sided tail $1 - \Phi(|t|)$ in the direction of the data.
>
> (e) True. $\psi \equiv 0$ never rejects, so $\alpha_\psi \equiv 0 \le \alpha$ for all $\alpha \ge 0$. It is, however, powerless.

> **Solution 8.7**
>
> $T_n = \sqrt{40}\,(\lambda_0 \bar X_n - 1) = 6.3246 \times (2 \times 0.58 - 1) = 6.3246 \times 0.16 = 1.012$. The p-value is $2(1 - \Phi(1.012)) = 2 \times 0.1558 = 0.3115$. There is no evidence against $\lambda = 2$: the null is not rejected at any level below 31%.

> **Solution 8.8**
>
> (a) If the true mean is $\mu$, then $T_n = Z + \delta$ with $Z \sim \mathcal{N}(0, 1)$, as in Section 8.6. The test rejects if $Z + \delta > q$ or $Z + \delta < -q$. The first has probability $\mathbb{P}(Z > q - \delta) = \Phi(-q + \delta)$ because $\mathbb{P}(Z > a) = \Phi(-a)$ by symmetry. The second has probability $\mathbb{P}(Z < -q - \delta) = \Phi(-q - \delta)$. The two events are disjoint, so the probabilities add.
>
> (b) Replacing $\delta$ by $-\delta$ swaps the two terms, so the function is even. For $\delta > 0$, differentiate, using $\Phi' = \varphi$ (the standard Gaussian density, which is even and decreasing in $|x|$): $\frac{d}{d\delta}\big[\Phi(\delta - q) + \Phi(-\delta - q)\big] = \varphi(\delta - q) - \varphi(\delta + q)$. For $\delta > 0$ and $q > 0$ we have $|\delta - q| < \delta + q$, so $\varphi(\delta - q) > \varphi(\delta + q)$ and the derivative is positive.
>
> (c) At $\delta = 0$ the value is $2\Phi(-q) = \alpha$ when $q = q_{\alpha/2}$: the level. As $\delta \to \infty$, $\Phi(-q + \delta) \to 1$ and $\Phi(-q - \delta) \to 0$, so the power tends to 1.

> **Solution 8.9**
>
> $\widetilde T_n = \sqrt{100}\,(100.1 - 103.5)/20.5 = 10 \times (-3.4)/20.5 = -1.6585$. The p-value (one-sided, left tail) is $\Phi(-1.6585) = 0.0486$, against 0.039 for the known-variance test of Example 8.2, where $T_n = -1.76$. The estimated standard deviation $20.5$ is slightly larger than $19.313$, so the evidence looks a bit weaker. Both reject at 5% but not at 1%, though the unknown-variance one only just rejects at 5%.
>
> Justification: by the central limit theorem $\sqrt{n}(\bar X_n - \mu)/\sigma \to \mathcal{N}(0, 1)$; by the law of large numbers $S_n \to \sigma^2$ in probability, and by the continuous mapping theorem $\sigma/\sqrt{S_n} \to 1$; Slutsky's theorem gives that the product $\widetilde T_n$ converges to $\mathcal{N}(0, 1)$ under the boundary null. The resulting test has asymptotic level 5%, not exact level.

> **Solution 8.10**
>
> $\bar X_4 \sim \mathcal{N}(\theta, 1/4)$, standard deviation $0.5$.
>
> (a) Under $H_0$, level 5% needs $\mathbb{P}(\bar X_4 > c) = \mathbb{P}(Z > 2c) = 0.05$, so $2c = 1.645$ and $c = 0.8224$. Power: $\mathbb{P}_1(\bar X_4 > 0.8224) = \mathbb{P}(Z > 2(0.8224 - 1)) = \mathbb{P}(Z > -0.355) = \Phi(0.355) = 0.6387$.
>
> (b) $\alpha(c) = 1 - \Phi(2c)$ and $\beta(c) = \Phi(2(c - 1))$. They are equal when $2c = 2(1 - c)$ (by symmetry $1 - \Phi(a) = \Phi(-a)$, so we need $-2c = 2(c-1)$), that is, $c = 1/2$. The common value is $1 - \Phi(1) = 0.1587$. This is the midpoint between 0 and 1, as symmetry suggests; the Neyman–Pearson 5% test is *not* the one that treats the errors equally, and that is the point.

> **Solution 8.11**
>
> (a) The standard error is $10/\sqrt{100} = 1$, so the interval is $48.5 \pm 1.96 = [46.54, 50.46]$. It contains 50, so the test does not reject at 5% (Theorem 8.1).
>
> (b) $T_n = (48.5 - 50)/1 = -1.5$ and the p-value is $2(1 - \Phi(1.5)) = 2 \times 0.0668 = 0.1336$.
>
> (c) The interval $48.5 \pm q_{\alpha/2}$ excludes 50 exactly when $q_{\alpha/2} < 1.5$, that is, when $\alpha/2 > 1 - \Phi(1.5) = 0.0668$, so $\alpha > 0.1336$. That is the p-value. Lower confidence means a narrower interval, so the interval excludes 50 for every confidence level below $1 - 0.1336 = 86.64\%$ and contains it above. The largest level at which it excludes 50 is therefore $86.64\%$ (a supremum, not attained): the p-value is the tipping $\alpha$ at which the $(1 - \alpha)$ interval just reaches the null value $\mu_0$ (the tipping point of Section 8.9, seen from the interval side).

> **Solution 8.12**
>
> (a) With $k$ heads, $T_n = \sqrt{20}\,|k/20 - 0.5|/0.5 = |k - 10|\cdot\sqrt{20}/10 = 0.4472\,|k - 10|$. $T_n > 1.96$ iff $|k - 10| > 4.383$, i.e. $|k - 10| \ge 5$, so $k \le 5$ or $k \ge 15$. By symmetry the type I error is $2\,\mathbb{P}(\mathrm{Bin}(20, 1/2) \le 5) = 2 \times 0.02069 = 0.0414$. So the real level is about 4.1%, below the nominal 5%.
>
> (b) CLT: $1.96 \times 0.5/\sqrt{20} = 0.2191$. Hoeffding: $\sqrt{\ln(40)/(2 \times 20)} = \sqrt{3.689/40} = 0.3037$. The guaranteed-level test requires a deviation about 39% larger, hence less power.

> **Solution 8.13**
>
> (a) By independence, $\mathbb{P}(\text{no rejection}) = 0.95^{20} = 0.3585$, so $\mathbb{P}(\text{at least one}) = 1 - 0.3585 = 0.6415$.
>
> (b) Each test rejects with probability 0.05, so the expected number of false rejections is $20 \times 0.05 = 1$.
>
> (c) $1 - (1 - 0.0025)^{20} = 1 - 0.9512 = 0.0488$. Running each test at the smaller level keeps the overall chance of any false alarm near 5%, at the cost of power for each test (this is the simplest correction, the Bonferroni correction; it is beyond the course).

> **Solution 8.14**
>
> (a) The power is $\Phi(-q_{\alpha/2} + \sqrt{n}\Delta/\sigma) \ge 1 - \beta$ iff $-q_{\alpha/2} + \sqrt{n}\Delta/\sigma \ge z_{1-\beta}$ where $z_{1-\beta} = \Phi^{-1}(1 - \beta)$. Solving, $\sqrt{n} \ge (q_{\alpha/2} + z_{1-\beta})\,\sigma/\Delta$, i.e.
>
> $n \ge \frac{\sigma^2 (q_{\alpha/2} + z_{1-\beta})^2}{\Delta^2}$.
>
> (b) $q_{0.025} = 1.96$ and $z_{0.90} = 1.2816$, so $n \ge (5/2)^2 (3.2416)^2 = 6.25 \times 10.508 = 65.7$, hence $n = 66$. Exact two-sided power at $n = 66$: $\delta = \sqrt{66} \times 2/5 = 3.2496$ and the power is $\Phi(1.2896) + \Phi(-5.21) = 0.9014 + 0.0000 = 0.9014 \ge 0.90$. At $n = 65$, $\delta = 3.2249$ and the power is $\Phi(1.2649) = 0.8971 < 0.90$. So 66 is exactly the smallest sufficient $n$.

> **Solution 8.15**
>
> (a) $H_0: p \le 0.10$ versus $H_1: p > 0.10$. The new page is "better" only if its conversion rate is higher, and the status quo is "no improvement".
>
> (b) $\hat p = 62/500 = 0.124$. At the boundary $p_0 = 0.10$ the standard deviation of one visitor is $\sqrt{0.1 \times 0.9} = 0.3$. $T_n = \sqrt{500}\,(0.124 - 0.10)/0.3 = 22.361 \times 0.08 = 1.789$. One-sided p-value: $1 - \Phi(1.789) = 0.0368$.
>
> (c) $1.789 > 1.645$ and $0.0368 < 0.05$: significant at 5% (but not at 1%). With a two-sided alternative the p-value doubles to $0.0736$, which is not significant at 5%. The choice must be made before the data, because it changes the conclusion; in a business setting the one-sided choice is justified only if a *worse* page would be handled in the same way as "no change" (we would just keep the old page).

> **Solution 8.16**
>
> (a) The rule "look at the sign of $T_n$, then apply the one-sided test in that direction" rejects whenever $T_n < -1.645$ (data below 0.5) or $T_n > 1.645$ (data above 0.5), that is, whenever $|T_n| > 1.645$. Under $H_0$ each tail has probability 5%, and the two events are disjoint, so the total is about 10%.
>
> (b) $\mathbb{P}(|Z| > 1.645) = 2(1 - \Phi(1.645)) = 2 \times 0.05 = 0.1000$.
>
> (c) Choose the direction of the alternative before seeing the data (a genuine one-sided problem), or use the two-sided test with threshold 1.96, which has level 5%.

## 8.14 Summary

A hypothesis test is a decision rule $\psi \in \{0, 1\}$ built from a test statistic $T_n$ and a threshold. It compares a status-quo hypothesis $H_0$ with an alternative $H_1$, and it is allowed to do one thing only: reject $H_0$ when the data are too unlikely under it. Failing to reject is not a proof of $H_0$. Its quality is measured by two functions: the type I error $\alpha_\psi(\theta) = \mathbb{P}_\theta[\psi = 1]$ on $\Theta_0$ and the type II error $\beta_\psi(\theta) = \mathbb{P}_\theta[\psi = 0]$ on $\Theta_1$. They pull in opposite directions, so the Neyman–Pearson paradigm fixes the *level* (the worst-case type I error) and then looks for the largest *power*. When exact distributions are out of reach, the central limit theorem (with Slutsky's theorem to plug in estimated variances) gives the *asymptotic level*. The p-value is the smallest level at which the test rejects: it turns a yes-or-no into a number in $[0, 1]$, and p-value $\le \alpha$ if and only if the test rejects at level $\alpha$.

- Test: $\psi = \mathbb{1}\{T_n > c\}$; rejection region $R_\psi = \{\psi = 1\}$.
- Errors: $\alpha_\psi(\theta) = \mathbb{P}_\theta[\psi = 1]$ for $\theta \in \Theta_0$; $\beta_\psi(\theta) = \mathbb{P}_\theta[\psi = 0]$ for $\theta \in \Theta_1$.
- Level $\alpha$: $\max_{\theta \in \Theta_0} \alpha_\psi(\theta) \le \alpha$. Asymptotic level: the limit as $n \to \infty$ is at most $\alpha$.
- Power function: $\theta \mapsto \mathbb{P}_\theta[\psi = 1]$; for the Gaussian one-sided test it is $\Phi(-q_\alpha + \sqrt{n}\,(\text{distance})/\sigma)$.
- Thresholds: $q_\alpha$ for one-sided tests, $q_{\alpha/2}$ for two-sided tests; choose the side before looking at the data.
- p-value: for a Gaussian-limit two-sided test, $2(1 - \Phi(|t|))$; uniform on $[0, 1]$ under $H_0$ for a continuous statistic; not the probability that $H_0$ is true.
- Two-sided test at level $\alpha$ $=$ "does the $(1-\alpha)$ confidence interval exclude $\theta_0$?"

## Sources

Official course page: [MIT OpenCourseWare, 18.650 Statistics for Applications, Fall 2016, Prof. Philippe Rigollet](https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/).

- Lecture 5 slides and notes, "Parametric hypothesis testing" (Cherry Blossom run, clinical trials, the two coin examples, statistical formulation, level, p-value, Neyman–Pearson paradigm). Basis of Sections 8.1 to 8.10.
- Lecture video transcripts for the hypothesis-testing lectures: setting up a test, hypotheses and evidence against $H_0$, and the lecture on type I and type II errors, level, power, p-values and the Neyman–Pearson paradigm (the court analogy, the power-function picture, the "tipping point", the warnings about choosing the alternative after seeing the data and about multiple tests, the spam and cats-versus-dogs contrast). Basis of Sections 8.2 to 8.10.
- Problem Set 6, Problem 1 "Hypotheses testing - Basics" (exponential model, one- and two-sided tests, call-centre example with $n = 50$ and average 0.98). Exercises and Section 8.12 are adapted from it; Exercise 7 is a variant with our own numbers.
- Author additions beyond the course: the exact binomial levels of Section 8.7, the Hoeffding test comparison, the uniformity of the p-value under $H_0$, the Bonferroni remark, the sample-size formula of Exercise 14, and all numerical exercises other than the ones adapted above.

Earlier chapters of this book used here: Chapter 2 (central limit theorem, Slutsky's theorem, Hoeffding's inequality), Chapter 4 (Gaussian quantiles $q_{\alpha/2}$, confidence intervals).
